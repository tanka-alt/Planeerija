// agent.js – Gemini agent tööriistade tsükliga (sama mis vinylhub-agent): mudel küsib tööriista, server käivitab selle
// (tools.js → arvutused), mudel saab tulemuse ja vastab. Iga vestluse mälu hoitakse serveris (ainult nähtav tekst)
import { GoogleGenerativeAI } from "@google/generative-ai";
import { SYSTEM_PROMPT } from "./systemPrompt.js";
import { tooriistad, kaivitaTooriist } from "./tools.js";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const MUDEL = process.env.GEMINI_MODEL || "gemini-3.1-flash-lite";
const MALU = Number(process.env.MEMORY_WINDOW || 10); // mitu sõnumit (mitte vahetust) meeles

// sessionId → [{ role: "user", parts: [{ text }] }, { role: "model", parts: [{ text }] }, ...]
// Meeles on ainult iga käigu nähtav tekst, mitte tööriistade väljakutsed: siis ei saa mälu kärpimine
// lõigata pooleli jäänud tööriista paari (Gemini lükkaks selle tagasi)
const vestlused = new Map();

// sessionId → viimane ost { summa, nimi, kohe, kuud, ootele }: mälus on ainult tekst, seega jätkuküsimus ("Ei, mul on kohe vaja")
// saab summa ja nime siit (kas_saan_osta, tools.js)
const ostud = new Map();

// sessionId → kategooria nimi, mille limiiti loo_eelarve küsis (R9): järgmine vastus ("200 €", "Ilma limiidita") saab nime siit
const eelarved = new Map();

function ajalugu(sessionId) {
  return vestlused.get(sessionId) ?? [];
}

function lisaKaik(sessionId, kasutajaTekst, mudeliTekst) {
  const koik = ajalugu(sessionId);
  koik.push({ role: "user", parts: [{ text: kasutajaTekst }] });
  koik.push({ role: "model", parts: [{ text: mudeliTekst }] });
  vestlused.set(sessionId, koik.slice(-MALU));
}

// Mudeli vastuse tekstiosad (ilma tööriistade väljakutseteta)
function tekstiOsad(vastus) {
  const osad = vastus.candidates?.[0]?.content?.parts || [];
  return osad.filter(osa => typeof osa.text === "string").map(osa => osa.text).join("").trim();
}

// Vastuse lõpu rida "NUPUD: a | b | c" → kiirvastused; rida ise ja markdowni tärnid tekstist ära
function eraldaNupud(tekst) {
  const read = tekst.split("\n");
  const indeks = read.findIndex(rida => /^\s*NUPUD\s*:/i.test(rida));
  let nupud = [];
  if (indeks >= 0) {
    // Kinnitamise nupud ("Kinnita …") eemaldatakse: kinnitada saab ainult kaardil, nupp saadaks lihtsalt teksti
    nupud = read[indeks].replace(/^\s*NUPUD\s*:/i, "").split("|").map(nupp => nupp.trim()).filter(nupp => nupp && !/^kinnita/i.test(nupp)).slice(0, 3);
    read.splice(indeks);
  }
  return { tekst: read.join("\n").replace(/\*/g, "").trim(), nupud };
}

// Üks küsimus: tagastab { vastus, kiirvastused, muudatus }. kokkuvote antakse tööriistadele (front-endi koondnumbrid)
export async function kaivitaAgent(sessionId, sonum, kokkuvote) {
  const mudel = genAI.getGenerativeModel({
    model: MUDEL,
    systemInstruction: SYSTEM_PROMPT,
    tools: [{ functionDeclarations: tooriistad }],
    generationConfig: { temperature: 0.3 },
  });

  // NB! SDK muudab talle antud massiivi, seega anname koopia (muidu satuks tööriistade osa meie mällu)
  const vestlus = mudel.startChat({ history: [...ajalugu(sessionId)] });

  // Tööriistad kirjutavad siia muudatuse ettepaneku (kui mudel seda pakub)
  const lisad = { muudatus: null, viimaneOst: ostud.get(sessionId) || null, ost: null, viimaneEelarve: eelarved.get(sessionId) || null, eelarve: null };

  let tulemus = await vestlus.sendMessage(sonum);
  let vastus = tulemus.response;
  const tekstid = [tekstiOsad(vastus)];

  // Mudel võib kutsuda tööriista, lugeda tulemust ja kutsuda järgmist, kuni tal on vastuseks piisavalt (kuni 6 käiku)
  let kordi = 0;
  while (true) {
    const kutsed = vastus.functionCalls();
    if (!kutsed || kutsed.length === 0) {
      break;
    }
    kordi = kordi + 1;
    if (kordi > 6) {
      break;
    }
    console.log("[agent] tööriistad: " + kutsed.map(kutse => kutse.name).join(", "));

    const vastused = kutsed.map(kutse => {
      let valjund;
      try {
        valjund = kaivitaTooriist(kutse.name, kutse.args, kokkuvote, lisad);
      } catch (viga) {
        valjund = { viga: String(viga?.message || viga) };
      }
      return { functionResponse: { name: kutse.name, response: { tulemus: valjund } } };
    });

    tulemus = await vestlus.sendMessage(vastused);
    vastus = tulemus.response;
    tekstid.push(tekstiOsad(vastus));
  }

  // Vastus = viimane tekstiga käik (vahekäikude tekst kordaks sama juttu). Tühi vastus on viga
  // (server.js näitab kasutajale ühtset teadet, mitte toorest errorit)
  const viimane = tekstid.filter(Boolean).pop() || "";
  const { tekst, nupud } = eraldaNupud(viimane);
  if (tekst === "") {
    throw new Error("Gemini vastus oli tühi.");
  }
  lisaKaik(sessionId, sonum, tekst);
  if (lisad.ost) {
    ostud.set(sessionId, lisad.ost);
  }
  // loo_eelarve: nimi meelde (küsis limiiti) või "" = kaart tehtud, unusta
  if (lisad.eelarve) {
    eelarved.set(sessionId, lisad.eelarve);
  } else if (lisad.eelarve === "") {
    eelarved.delete(sessionId);
  }
  return { vastus: tekst, kiirvastused: nupud, muudatus: lisad.muudatus };
}

export function unustaVestlus(sessionId) {
  vestlused.delete(sessionId);
  ostud.delete(sessionId);
  eelarved.delete(sessionId);
}
