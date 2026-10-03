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

// Vestlus: { sessionId, sonum, kokkuvote } → { vastus, kiirvastused, muudatus }.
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
    console.error("Agendi viga:", viga);
    res.status(500).json({ viga: "Vastust ei õnnestunud koostada." });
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

const port = Number(process.env.PORT || 3000);
app.listen(port, () => {
  console.log("Planeerija server töötab pordil " + port);
});
