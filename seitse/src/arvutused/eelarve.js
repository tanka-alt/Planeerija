// eelarve.js – eelarve arvutused: periood, kulutatud summa, limiidi ületus (Reacti koodi pole)
import { umarda } from "./yldine.js";

// Palgaperiood, kuhu tänane päev kuulub: palgapäevast järgmise palgapäeva eelse päevani
// Kontroll: tana "2026-09-23", palgapaev 10 → { algus: "2026-09-10", lopp: "2026-10-09" }
// Kontroll: tana "2026-09-05", palgapaev 10 → { algus: "2026-08-10", lopp: "2026-09-09" }
export function periood(tana, palgapaev) {
  const [aasta, kuu, paev] = tana.split("-").map(Number);

  // Kui selle kuu palgapäev pole veel käes, algas periood eelmisel kuul (Date.UTC kuud on 0–11)
  const algus = new Date(Date.UTC(aasta, paev >= palgapaev ? kuu - 1 : kuu - 2, palgapaev));
  const lopp = new Date(Date.UTC(algus.getUTCFullYear(), algus.getUTCMonth() + 1, palgapaev - 1));

  return { algus: algus.toISOString().slice(0, 10), lopp: lopp.toISOString().slice(0, 10) };
}

// Kui palju on kategoorias perioodi jooksul kulutatud (ainult kulud, algus- ja lõppkuupäev kaasa arvatud)
// Kuupäevad on kujul "AAAA-KK-PP", neid saab võrrelda nagu teksti
// Kontroll näidisandmetest (10.09–09.10): toit → 210, valjas_soomine → 190, riided → 0
export function kulutatudKategoorias(tehingud, kategooriaId, perioodiAlgus, perioodiLopp) {
  let kokku = 0;
  (tehingud || []).forEach(tehing => {
    if (tehing.tyyp === "kulu" && tehing.kategooria === kategooriaId && tehing.kuupaev >= perioodiAlgus && tehing.kuupaev <= perioodiLopp) {
      kokku = kokku + (tehing.summa || 0);
    }
  });
  return umarda(kokku);
}

// Kui palju on kulutatud üle limiidi; 0, kui limiiti pole ületatud
// Kontroll: ulePlaani(190, 150) → 40, ulePlaani(210, 350) → 0, ulePlaani(0, 100) → 0
export function ulePlaani(kulutatud, limiit) {
  return umarda(Math.max((kulutatud || 0) - (limiit || 0), 0));
}
