// server.js – Planeerija server (Express): /health ja POST /planeerija (vestlus). Alus: vinylhub-agent
import "dotenv/config";
import express from "express";
import cors from "cors";
import { kaivitaAgent, unustaVestlus } from "./agent.js";

const app = express();
app.use(express.json());

// CORS: serverit tohivad kutsuda ainult lubatud aadressid (ALLOWED_ORIGINS, komaga eraldatud)
const lubatud = (process.env.ALLOWED_ORIGINS || "")
  .split(",")
  .map(aadress => aadress.trim())
  .filter(Boolean);
app.use(cors({ origin: lubatud }));

// Kas server on üleval (UptimeRobot kontrollib seda K6b-s)
app.get("/health", (_req, res) => res.json({ ok: true }));

// Vestlus: { sessionId, sonum, kokkuvote } → { vastus, kiirvastused, muudatus }. Iga vea korral (Gemini limiit 429,
// võrguviga, tühi vastus) saab front-end ainult ühtse lühikese teate, toorest errorit ei saadeta (see läheb serveri logisse).
// kokkuvote = koondnumbrid front-endist (kategooriate summad, eesmärkide seis, palgapäev), tehinguid ega märkmeid pole
app.post("/planeerija", async (req, res) => {
  const { sessionId, sonum, kokkuvote } = req.body ?? {};
  if (!sessionId || typeof sonum !== "string" || sonum.trim() === "" || !kokkuvote) {
    return res.status(400).json({ viga: "sessionId, sonum ja kokkuvote on vajalikud" });
  }
  try {
    const vastus = await kaivitaAgent(sessionId, sonum.trim(), kokkuvote);
    res.json(vastus);
  } catch (viga) {
    console.error("Agendi viga:", viga?.status || "", viga?.message || viga);
    res.status(503).json({ viga: "Planeerija ei saanud praegu vastata." });
  }
});

// Testimiseks: unustab ühe vestluse mälu ilma serverit taaskäivitamata
app.post("/planeerija/unusta", (req, res) => {
  const { sessionId } = req.body ?? {};
  if (!sessionId) {
    return res.status(400).json({ viga: "sessionId on vajalik" });
  }
  unustaVestlus(sessionId);
  res.json({ ok: true });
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
