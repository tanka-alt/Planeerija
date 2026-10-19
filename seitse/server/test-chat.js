// test-chat.js – lihtne test: saadab serverile küsimuse koos näidisandmete koondnumbritega (Kertu, 23.09.2026).
// Kasutus (teises terminalis, kui server töötab): node test-chat.js "Kas saan endale lubada 300 € telefoni?"
// Server ei mäleta midagi: vestluse mälu (ajalugu, ost, eelarve) hoiab see skript nagu brauser, failis arvuti ajutises kaustas.
// Sama vestluse jätkamiseks: SESSIOON=nimi (vaikimisi test1); uus vestlus: UUS=1; säästukonto jääk: SAASTUD=0 (vaikimisi 2400);
// plaanide ajalugu: PLAANID='[{ "id": 1, "tyyp": "ost", … }]'
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const sonum = process.argv.slice(2).join(" ") || "Kas saan endale lubada 300 € telefoni?";

const kokkuvote = {
  tana: "2026-09-23", palgapaev: 10, paevi: 17, sissetulek: 2100, pysivSissetulek: 2100, pysikulud: 835, kulutatud: 540,
  lisatulud: [{ tehingId: 15, summa: 180 }],
  saastud: { kontoId: "saastukonto", nimi: "Säästukonto", jaak: Number(process.env.SAASTUD ?? 2400) },
  kategooriad: [
    { id: "toit", nimi: "Toit", limiit: 350, kulutatud: 210, kaitstud: true },
    { id: "valjas_soomine", nimi: "Väljas söömine", limiit: 150, kulutatud: 190, kaitstud: false },
    { id: "transport", nimi: "Transport", limiit: 120, kulutatud: 65, kaitstud: false },
    { id: "meelelahutus", nimi: "Meelelahutus", limiit: 120, kulutatud: 40, kaitstud: false },
    { id: "riided", nimi: "Riided", limiit: 100, kulutatud: 0, kaitstud: false },
    { id: "muu", nimi: "Muu", limiit: 100, kulutatud: 35, kaitstud: false }
  ],
  eesmargid: [
    { id: 1, nimi: "Uus diivan", sihtsumma: 3000, kogutud: 1560, tahtaeg: "2027-06-01", plaanitudKuus: 100, liikmeid: 0, peatatudKuni: null },
    { id: 2, nimi: "Lissaboni reis", sihtsumma: 2400, kogutud: 960, tahtaeg: "2027-05-01", plaanitudKuus: 60, liikmeid: 3, peatatudKuni: null },
    { id: 3, nimi: "Puhvrifond", sihtsumma: 2000, kogutud: 800, tahtaeg: null, plaanitudKuus: 0, liikmeid: 0, peatatudKuni: null }
  ],
  soovitused: [{ id: "r1-valjas_soomine", reegel: "R1", tekst: "Väljas söömine läks plaanist üle 40 € võrra. Riided jäi sel perioodil 100 € puutumata. Tõstame 40 € ümber?" }],
  plaanid: JSON.parse(process.env.PLAANID || "[]")
};

// Vestluse mälu (nagu sessionStorage brauseris): MEMORY_WINDOW viimast sõnumit, viimane ost, ootel eelarve kategooria
const sessioon = process.env.SESSIOON || "test1";
const maluFail = join(tmpdir(), "planeerija-test-" + sessioon + ".json");
const aken = Number(process.env.MEMORY_WINDOW || 10);
if (process.env.UUS) {
  rmSync(maluFail, { force: true });
}
let malu = { ajalugu: [], ost: null, eelarve: null };
try {
  malu = JSON.parse(readFileSync(maluFail, "utf8"));
} catch {
  // faili pole: uus vestlus
}

console.log("Saadan: \"" + sonum + "\" (mälus " + malu.ajalugu.length + " sõnumit)\n");
try {
  const vastus = await fetch("http://localhost:" + (process.env.PORT || 3000) + "/planeerija", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sonum, kokkuvote, ...malu })
  });
  const andmed = await vastus.json();
  console.log("HTTP " + vastus.status);
  console.log(JSON.stringify(andmed, null, 2));
  // Vastus tuli: küsimus ja vastus ajalukku, uus ost ja eelarve meelde (nagu Vestlus.jsx)
  if (vastus.ok) {
    malu = {
      ajalugu: malu.ajalugu.concat({ kes: "kasutaja", tekst: sonum }, { kes: "planeerija", tekst: andmed.vastus }).slice(-aken),
      ost: andmed.ost || null,
      eelarve: andmed.eelarve || null
    };
    writeFileSync(maluFail, JSON.stringify(malu));
  }
} catch (viga) {
  console.error("Päring ebaõnnestus. Kas server töötab (cd server, npm run dev)?");
  console.error(viga);
}
