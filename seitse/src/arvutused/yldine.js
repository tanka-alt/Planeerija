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

// Kas telefoninumber on õige kujuga: valikuline + alguses, siis ainult numbrid ja tühikud, numbreid 7–15
// Kontroll: "+372 5123 4567" → true, "51234567" → true, "5123" → false, "+372 5123 abc" → false
export function telefonOnOige(telefon) {
  const numbrid = telefon.replace(/^\+/, "").replace(/ /g, "");
  return /^[0-9]{7,15}$/.test(numbrid);
}

// Nimed üheks tekstiks: "Sandra", "Sandra ja Jaan", "Sandra, Jaan ja Liis" (sidesõna tuleb tõlkest: "ja" / "and")
// Kontroll: ["Sandra"] → "Sandra", ["Sandra", "Jaan"] → "Sandra ja Jaan", ["Sandra", "Jaan", "Liis"] → "Sandra, Jaan ja Liis", [] → ""
export function nimekiri(nimed, ja) {
  if (nimed.length < 2) {
    return nimed.join("");
  }
  return nimed.slice(0, -1).join(", ") + " " + ja + " " + nimed[nimed.length - 1];
}

// Kuupäev tekstist → "aaaa-kk-pp". Sobib pp.kk.aaaa, ka "/" või "-" eraldajaga, 1–2-kohaline päev ja kuu, või 8 numbrit järjest (ppkkaaaa).
// Vale kuju või olematu kuupäev → null
// Kontroll: "30.06.2027" → "2027-06-30", "3.6.2027" → "2027-06-03", "30/06/2027" → "2027-06-30", "30062027" → "2027-06-30"
// Kontroll: "31.06.2027" → null, "29.02.2028" → "2028-02-29", "29.02.2027" → null, "30.06" → null, "30.06.27" → null, "aa.bb.cccc" → null
export function loeKuupaev(tekst) {
  const puhas = tekst.trim();
  let osad = puhas.split("/").join(".").split("-").join(".").split(".");
  if (osad.length === 1 && puhas.length === 8) {
    osad = [puhas.slice(0, 2), puhas.slice(2, 4), puhas.slice(4)];
  }
  if (osad.length !== 3 || osad[2].length !== 4) {
    return null;
  }
  const paev = Number(osad[0]);
  const kuu = Number(osad[1]);
  const aasta = Number(osad[2]);
  if (!Number.isInteger(paev) || !Number.isInteger(kuu) || !Number.isInteger(aasta) || kuu < 1 || kuu > 12) {
    return null;
  }
  const liigaasta = (aasta % 4 === 0 && aasta % 100 !== 0) || aasta % 400 === 0;
  const paevi = [31, liigaasta ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][kuu - 1];
  if (paev < 1 || paev > paevi) {
    return null;
  }
  return isoKuupaev(aasta, kuu, paev);
}

// Aasta, kuu (1–12) ja päev → "aaaa-kk-pp" (kuu ja päev kahekohalised)
// Kontroll: (2027, 6, 3) → "2027-06-03", (2026, 12, 23) → "2026-12-23"
export function isoKuupaev(aasta, kuu, paev) {
  return aasta + "-" + String(kuu).padStart(2, "0") + "-" + String(paev).padStart(2, "0");
}

// Kuupäev ekraanile: eesti keeles "30.06.2027", inglise keeles "30/06/2027" (päev enne kuud, nagu Euroopas)
// Kontroll: ("2027-06-30", "et") → "30.06.2027", ("2027-06-30", "en") → "30/06/2027"
export function vormindaKuupaev(iso, keel) {
  const [aasta, kuu, paev] = iso.split("-");
  return keel === "en" ? paev + "/" + kuu + "/" + aasta : paev + "." + kuu + "." + aasta;
}

// Kuupäev N kalendrikuud hiljem (eesmärgi peatus): päev jääb samaks, aga mitte üle 28 (igas kuus olemas)
// Kontroll: ("2026-09-23", 3) → "2026-12-23", ("2026-11-30", 3) → "2027-02-28", ("2026-09-23", 0) → "2026-09-23"
export function lisaKuid(kuupaev, kuid) {
  const [aasta, kuu, paev] = kuupaev.split("-").map(Number);
  const koos = aasta * 12 + (kuu - 1) + kuid;
  const uusKuu = koos % 12 + 1;
  const uusPaev = Math.min(paev, 28);
  return Math.floor(koos / 12) + "-" + (uusKuu < 10 ? "0" : "") + uusKuu + "-" + (uusPaev < 10 ? "0" : "") + uusPaev;
}
