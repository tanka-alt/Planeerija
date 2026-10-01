// yldine.js – üldised abifunktsioonid kõigile arvutustele (Reacti koodi pole)

// Ümardab raha sentideni
// Kontroll: 833.3333 → 833.33, 0.1 + 0.2 → 0.3
export function umarda(summa) {
  return Math.round(summa * 100) / 100;
}

// Summa tekstina valitud keeles: eesti "1 265,50 €", inglise "€1,265.50"
// Täisarv ilma sentideta ("725 €"), muidu 2 kohta; sentidega = true näitab alati 2 kohta (tehingud: "42,00 €")
// Tuhandete eraldaja alati, ka 4-kohalisel arvul (eesti keele vaikereegel seda ei tee)
// Kontroll: (1265.5, "et") → "1 265,50 €", (1265.5, "en") → "€1,265.50", (1200, "et") → "1 200 €", (42, "et", true) → "42,00 €"
export function vormindaSumma(summa, keel, sentidega = false) {
  const arv = umarda(summa || 0);
  const kohti = sentidega || !Number.isInteger(arv) ? 2 : 0;
  return arv.toLocaleString(keel, {
    style: "currency",
    currency: "EUR",
    useGrouping: "always",
    minimumFractionDigits: kohti,
    maximumFractionDigits: kohti
  });
}

// Mitu protsenti osa on tervikust
// Kontroll: protsent(210, 350) → 60, protsent(190, 150) → 126.67, protsent(50, 0) → 0 (nulliga ei jaga)
// Kontroll eesmärkidest: diivan protsent(1560, 3000) → 52, Lissabon protsent(960, 2400) → 40
export function protsent(osa, tervik) {
  if (!(tervik > 0)) {
    return 0;
  }
  return umarda((osa || 0) / tervik * 100);
}

// Loeb kasutaja sisestatud summa numbriks: koma või punkt, tühikud lubatud
// Kontroll: "24,50" → 24.5, "1 200" → 1200, "10" → 10, "" → null, "abc" → null
export function loeSumma(tekst) {
  const puhas = String(tekst || "").replace(/\s/g, "").replace(",", ".");
  if (puhas === "") {
    return null;
  }
  const arv = Number(puhas);
  return Number.isFinite(arv) ? umarda(arv) : null;
}

// Kas e-post on õige kujuga: @ on täpselt üks, selle ees on tekst ja järel punktiga domeen (nimi@naide.ee)
// Kontroll: "kertu@naide.ee" → true, "kertu@naide" → false, "@naide.ee" → false, "kertu @naide.ee" → false
export function epostOnOige(epost) {
  const osad = epost.split("@");
  return osad.length === 2 && osad[0] !== "" && osad[1].includes(".") && !osad[1].endsWith(".") && !epost.includes(" ");
}

// Nimed üheks tekstiks: "Sandra", "Sandra ja Jaan", "Sandra, Jaan ja Liis" (sidesõna tuleb tõlkest: "ja" / "and")
// Kontroll: ["Sandra"] → "Sandra", ["Sandra", "Jaan"] → "Sandra ja Jaan", ["Sandra", "Jaan", "Liis"] → "Sandra, Jaan ja Liis", [] → ""
export function nimekiri(nimed, ja) {
  if (nimed.length < 2) {
    return nimed.join("");
  }
  return nimed.slice(0, -1).join(", ") + " " + ja + " " + nimed[nimed.length - 1];
}
