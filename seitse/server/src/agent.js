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

function ajalugu(sessionId) {
  return vestlused.get(sessionId) ?? [];
}

function lisaKaik(sessionId, kasutajaTekst, mudeliTekst) {
  const koik = ajalugu(sessionId);
  koik.push({ role: "user", parts: [{ text: kasutajaTekst }] });
  koik.push({ role: "model", parts: [{ text: mudeliTekst }] });
  vestlused.set(sessionId, koik.slice(-MALU));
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

  // Tööriistad kirjutavad siia kiirvastused ja muudatuse ettepaneku (kui mudel neid pakub)
  const lisad = { kiirvastused: [], muudatus: null };

  let tulemus = await vestlus.sendMessage(sonum);
  let vastus = tulemus.response;

  // Mudel võib kutsuda tööriista, lugeda tulemust ja kutsuda järgmist, kuni tal on vastuseks piisavalt
  let kordi = 0;
  while (true) {
    const kutsed = vastus.functionCalls();
    if (!kutsed || kutsed.length === 0) {
      break;
    }
    kordi = kordi + 1;
    if (kordi > 6) {
      throw new Error("Liiga palju tööriistade väljakutseid järjest.");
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
  }

  const tekst = vastus.text();
  lisaKaik(sessionId, sonum, tekst);
  return { vastus: tekst, kiirvastused: lisad.kiirvastused, muudatus: lisad.muudatus };
}

export function unustaVestlus(sessionId) {
  vestlused.delete(sessionId);
}
