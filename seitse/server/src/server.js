// server.js – Planeerija server (Express) lokaalseks arenduseks: /health ja POST /planeerija (vestlus). Alus: vinylhub-agent.
// Internetis on samad aadressid Vercel'i funktsioonid (api/health.js, api/planeerija.js), mis kasutavad sama agenti
import "dotenv/config";
import express from "express";
import cors from "cors";
import { vastaParingule } from "./agent.js";

const app = express();
app.use(express.json());

// CORS: serverit tohivad kutsuda ainult lubatud aadressid (ALLOWED_ORIGINS, komaga eraldatud)
const lubatud = (process.env.ALLOWED_ORIGINS || "")
  .split(",")
  .map(aadress => aadress.trim())
  .filter(Boolean);
app.use(cors({ origin: lubatud }));

// Kas server on üleval (front-end kontrollib enne igat küsimust ja AI-pausi ajal)
app.get("/health", (_req, res) => res.json({ ok: true }));

// Vestlus: { sonum, kokkuvote, ajalugu, ost, eelarve } → { vastus, kiirvastused, muudatus, ost, eelarve }.
// Sama kontroll ja samad vead mis Vercel'is (vastaParingule, agent.js); mälu tuleb brauserist, server ei mäleta midagi
app.post("/planeerija", async (req, res) => {
  const { staatus, andmed } = await vastaParingule(req.body);
  res.status(staatus).json(andmed);
});

// Vigane päring (näiteks katkine JSON): ühtne vastus, toorest errorit ega Expressi veakirjeldust ei saadeta
// (Express tunneb veakäsitleja ära 4 parameetri järgi, seega next peab olema, kuigi seda ei kasutata)
// eslint-disable-next-line no-unused-vars
app.use((viga, _req, res, _next) => {
  console.error("Päringu viga:", viga?.message || viga);
  res.status(400).json({ viga: "Planeerija ei saanud praegu vastata." });
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => {
  console.log("Planeerija server töötab pordil " + port);
});
