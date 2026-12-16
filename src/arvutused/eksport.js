// eksport.js – tehingute eksport CSV-failiks (K4): ekspordi algus valitud perioodi järgi ja CSV tekst (Reacti koodi pole)
import { periood } from "./eelarve.js";
import { lisaKuid } from "./yldine.js";

// Ekspordi alguskuupäev: "periood" = selle perioodi algus (palgapäev), "3kuud" = täna − 3 kuud, "koik" = null (kõik tehingud)
// Kontroll (tana 23.09.2026, palgapäev 10): "periood" → "2026-09-10", "3kuud" → "2026-06-23", "koik" → null
export function ekspordiAlgus(valik, tana, palgapaev) {
  if (valik === "periood") {
    return periood(tana, palgapaev).algus;
  }
  if (valik === "3kuud") {
    return lisaKuid(tana, -3);
  }
  return null;
}

// Ekspordi tehingud: alates algusest (null = kõik) kuni tänaseni, uuem ees
// Kontroll: algus "2026-09-10" → ainult selle perioodi tehingud; null → kõik kuni tänaseni
export function ekspordiTehingud(tehingud, algus, tana) {
  return tehingud
    .filter(tehing => (algus === null || tehing.kuupaev >= algus) && tehing.kuupaev <= tana)
    .sort((a, b) => b.kuupaev.localeCompare(a.kuupaev));
}

// CSV tekst: päis ja read, tekstid jutumärkides (jutumärk tekstis kahekordseks). Eesti keeles eraldaja semikoolon ja
// koma kümnendmärgina (nii avab Excel eesti keeles veerud õigesti), inglise keeles koma ja punkt.
// read = [[kuupäev, summa, tüüp, kategooria, märge]]
// Kontroll: et, ["23.09.2026", 12.5, "kulu", "Toit", "Selver"] → "23.09.2026";12,50;"kulu";"Toit";"Selver"
export function csvTekst(pais, read, keel) {
  const eraldaja = keel === "et" ? ";" : ",";
  const tekst = vaartus => "\"" + String(vaartus).split("\"").join("\"\"") + "\"";
  const rida = osad => osad.map(osa => typeof osa === "number"
    ? (keel === "et" ? osa.toFixed(2).replace(".", ",") : osa.toFixed(2))
    : tekst(osa)).join(eraldaja);
  return [pais.map(tekst).join(eraldaja)].concat(read.map(rida)).join("\r\n");
}
