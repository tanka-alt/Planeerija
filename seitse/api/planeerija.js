// planeerija.js – Vercel'i funktsioon POST /api/planeerija: Planeerija vestlus (sama mis lokaalse Express serveri POST /planeerija).
// { sonum, kokkuvote, ajalugu, ost, eelarve } → { vastus, kiirvastused, muudatus, ost, eelarve }. Kontroll, veakoodid ja agent on
// server/src/agent.js failis (vastaParingule), mälu tuleb brauserist. CORS-i pole vaja: front-end ja funktsioon on samal aadressil.
// Pikim kestus 60 s on vercel.json-is (functions → maxDuration): kontrolli projekti seadetest, kas plaan seda lubab
import { vastaParingule } from "../server/src/agent.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ viga: "Planeerija ei saanud praegu vastata." });
  }
  // Vigane päring (näiteks katkine JSON): Vercel viskab req.body lugemisel vea; ühtne vastus, toorest errorit ei saadeta
  let keha;
  try {
    keha = req.body;
  } catch (viga) {
    console.error("Päringu viga:", viga?.message || viga);
    return res.status(400).json({ viga: "Planeerija ei saanud praegu vastata." });
  }
  const { staatus, andmed } = await vastaParingule(keha);
  res.status(staatus).json(andmed);
}
