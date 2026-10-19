// agent.js – Gemini agent tööriistade tsükliga (sama mis vinylhub-agent): mudel küsib tööriista, server käivitab selle
// (tools.js → arvutused), mudel saab tulemuse ja vastab. Agent ei mäleta ise midagi: vestluse mälu hoitakse brauseris
// (sessionStorage) ja see tuleb iga päringuga kaasa, nii et Vercel'i funktsioon ja lokaalne Express töötavad ühtmoodi
import { GoogleGenerativeAI } from "@google/generative-ai";
import { SYSTEM_PROMPT } from "./systemPrompt.js";
import { tooriistad, kaivitaTooriist } from "./tools.js";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const MUDEL = process.env.GEMINI_MODEL || "gemini-3.1-flash-lite";
const MALU = Number(process.env.MEMORY_WINDOW || 10); // mitu sõnumit (mitte vahetust) meeles

// Brauseri ajalugu [{ kes: "kasutaja" | "planeerija", tekst }] → Gemini ajalugu [{ role: "user" | "model", parts: [{ text }] }].
// Meeles on ainult iga käigu nähtav tekst, mitte tööriistade väljakutseid: siis ei saa mälu kärpimine lõigata pooleli jäänud
// tööriista paari (Gemini lükkaks selle tagasi). Brauserit ei usaldata: vigased kirjed jäetakse välja, alles jääb viimased MALU
// sõnumit ja ajalugu algab kasutaja sõnumiga (Gemini nõue)
function geminiAjalugu(ajalugu) {
  const kirjed = (Array.isArray(ajalugu) ? ajalugu : [])
    .filter(kirje => kirje && (kirje.kes === "kasutaja" || kirje.kes === "planeerija") && typeof kirje.tekst === "string" && kirje.tekst !== "")
    .slice(-MALU);
  if (kirjed.length > 0 && kirjed[0].kes === "planeerija") {
    kirjed.shift();
  }
  return kirjed.map(kirje => ({ role: kirje.kes === "kasutaja" ? "user" : "model", parts: [{ text: kirje.tekst }] }));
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

// Üks küsimus: tagastab { vastus, kiirvastused, muudatus, ost, eelarve }. kokkuvote antakse tööriistadele (front-endi koondnumbrid).
// Mälu brauserist: ajalugu (viimased sõnumid), ost = viimane ost { summa, nimi, kohe, kuud, ootele, … } (mälus on ainult tekst, seega
// jätkuküsimus "Ei, mul on kohe vaja" saab summa ja nime siit, kas_saan_osta tools.js), eelarve = kategooria nimi, mille limiiti
// loo_eelarve küsis (R9: järgmine vastus "200 €", "Ilma limiidita" saab nime siit). Tagastatud ost ja eelarve salvestab front-end
export async function kaivitaAgent(sonum, kokkuvote, ajalugu, ost, eelarve) {
  const mudel = genAI.getGenerativeModel({
    model: MUDEL,
    systemInstruction: SYSTEM_PROMPT,
    tools: [{ functionDeclarations: tooriistad }],
    generationConfig: { temperature: 0.3 },
  });
  const vestlus = mudel.startChat({ history: geminiAjalugu(ajalugu) });

  // Tööriistad kirjutavad siia muudatuse ettepaneku (kui mudel seda pakub) ja uue ostu / eelarve mälu
  const lisad = { muudatus: null, viimaneOst: ost || null, ost: null, viimaneEelarve: eelarve || null, eelarve: null };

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
  // (vastaParingule näitab kasutajale ühtset teadet, mitte toorest errorit)
  const viimane = tekstid.filter(Boolean).pop() || "";
  const { tekst, nupud } = eraldaNupud(viimane);
  if (tekst === "") {
    throw new Error("Gemini vastus oli tühi.");
  }
  // Uus ost asendab eelmise; loo_eelarve: nimi meelde (küsis limiiti) või "" = kaart tehtud, unusta
  return {
    vastus: tekst,
    kiirvastused: nupud,
    muudatus: lisad.muudatus,
    ost: lisad.ost || lisad.viimaneOst,
    eelarve: lisad.eelarve === "" ? null : lisad.eelarve || lisad.viimaneEelarve
  };
}

// POST /planeerija (Express server.js ja Vercel'i api/planeerija.js): kontrollib sisendi ja kutsub agenti → { staatus, andmed }.
// keha = { sonum, kokkuvote, ajalugu, ost, eelarve } (sessionId võib olla, aga seda pole vaja). Iga agendi vea korral (Gemini limiit 429,
// võrguviga, tühi vastus) saab front-end ainult ühtse lühikese teate, toorest errorit ei saadeta (see läheb serveri logisse).
// kokkuvote = koondnumbrid front-endist (kategooriate summad, eesmärkide seis, palgapäev), tehinguid ega märkmeid pole
export async function vastaParingule(keha) {
  const { sonum, kokkuvote, ajalugu, ost, eelarve } = keha ?? {};
  if (typeof sonum !== "string" || sonum.trim() === "" || !kokkuvote) {
    return { staatus: 400, andmed: { viga: "sonum ja kokkuvote on vajalikud" } };
  }
  try {
    const andmed = await kaivitaAgent(sonum.trim(), kokkuvote, ajalugu,
      ost && typeof ost === "object" && !Array.isArray(ost) ? ost : null,
      typeof eelarve === "string" && eelarve !== "" ? eelarve : null);
    return { staatus: 200, andmed };
  } catch (viga) {
    console.error("Agendi viga:", viga?.status || "", viga?.message || viga);
    return { staatus: 503, andmed: { viga: "Planeerija ei saanud praegu vastata." } };
  }
}
