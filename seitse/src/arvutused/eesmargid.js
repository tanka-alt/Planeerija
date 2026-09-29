// eesmargid.js – eesmärkide arvutused (Reacti koodi pole)
import { umarda } from "./yldine.js";

// Mitu veerandit sihtsummast on koos ja mis on järgmine vahepunkt
// Valem: veerandeid = täisosa(kogutud / sihtsumma * 4), 0–4; järgmine = sihtsumma * (veerandeid + 1) / 4
// Kontroll: sihtsumma 2400, kogutud 960 → 960 / 2400 * 4 = 1,6 → 1 veerand, järgmine 2400 * 2 / 4 = 1200
// Erijuhud: sihtsumma 0 või puudu → 0 veerandit, järgmist pole; täis eesmärk (4 veerandit) → järgmist pole
export function vahepunkt(sihtsumma, kogutud) {
  if (!(sihtsumma > 0)) {
    return { veerandeid: 0, jargmine: null };
  }

  const veerandeid = Math.min(Math.max(Math.floor((kogutud || 0) / sihtsumma * 4), 0), 4);
  const jargmine = veerandeid < 4 ? umarda(sihtsumma * (veerandeid + 1) / 4) : null;

  return { veerandeid, jargmine };
}
