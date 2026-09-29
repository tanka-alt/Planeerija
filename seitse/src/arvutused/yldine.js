// yldine.js – üldised abifunktsioonid kõigile arvutustele (Reacti koodi pole)

// Ümardab raha sentideni
// Kontroll: 833.3333 → 833.33, 0.1 + 0.2 → 0.3
export function umarda(summa) {
  return Math.round(summa * 100) / 100;
}

// Summa tekstina valitud keeles, tuhandete eraldaja alati (ka 4-kohalisel arvul)
// Kontroll: raha(1200, "et") → "1 200 €", raha(1234.5, "et") → "1 234,5 €", raha(960, "en") → "960 €"
export function raha(summa, keel) {
  return umarda(summa || 0).toLocaleString(keel, { useGrouping: "always", maximumFractionDigits: 2 }) + " €";
}

// Mitu protsenti osa on tervikust
// Kontroll: protsent(210, 350) → 60, protsent(190, 150) → 126.67, protsent(50, 0) → 0 (nulliga ei jaga)
export function protsent(osa, tervik) {
  if (!(tervik > 0)) {
    return 0;
  }
  return umarda((osa || 0) / tervik * 100);
}
