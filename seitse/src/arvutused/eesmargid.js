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

// Kalendrikuude vahe praegusest kuust tähtaja kuuni (päevi ei arvestata); tähtajata eesmärgil null
// Kontroll: "2026-09-23" → "2027-06-01" = 9, → "2027-05-01" = 8, tähtaeg null → null
export function kuidTahtajani(tana, tahtaeg) {
  if (!tahtaeg) {
    return null;
  }
  const [aasta, kuu] = tana.split("-").map(Number);
  const [tAasta, tKuu] = tahtaeg.split("-").map(Number);
  return (tAasta - aasta) * 12 + (tKuu - kuu);
}

// Kui palju peab kuus kõrvale panema, et tähtajaks jõuda: (sihtsumma − kogutud) / kuid
// Kontroll: diivan (3000 − 1560) / 9 = 160, Lissabon (2400 − 960) / 8 = 180
// Erijuhud: eesmärk täis → 0; tähtaeg sel kuul või möödas (kuid ≤ 0) → kogu puuduolev summa
export function vajalikSissemakse(sihtsumma, kogutud, kuid) {
  const puudu = Math.max((sihtsumma || 0) - (kogutud || 0), 0);
  if (!(kuid > 0)) {
    return umarda(puudu);
  }
  return umarda(puudu / kuid);
}

// Plaanitud kuine sissemakse kokku: ühisel eesmärgil iga liikme osa korda liikmete arv
// Kontroll: diivan (isiklik) 100 → 100, Lissabon 60 × 3 liiget → 180, Puhvrifond 0 → 0
export function plaanitudKokku(eesmark) {
  const liikmeid = (eesmark.liikmed || []).length;
  return umarda((eesmark.plaanitudKuus || 0) * (liikmeid > 0 ? liikmeid : 1));
}

// Eesmärgi staatus tänase päeva järgi (ühendab kuidTahtajani, vajalikSissemakse, plaanitudKokku ja staatus)
// Kontroll näidisandmetest (tana 2026-09-23): diivan → "veidi_maas", Lissabon → "graafikus", Puhvrifond (tähtajata) → null
export function eesmargiStaatus(eesmark, tana) {
  if (!eesmark.tahtaeg) {
    return null;
  }
  const kuid = kuidTahtajani(tana, eesmark.tahtaeg);
  return staatus(plaanitudKokku(eesmark), vajalikSissemakse(eesmark.sihtsumma, eesmark.kogutud, kuid));
}

// Eesmärgi staatus: plaanitud ≥ 100% vajalikust "graafikus", 50–99% "veidi_maas", alla 50% "maas" (ASSISTENT.md R3)
// Kontroll: diivan 100 / 160 = 62,5% → "veidi_maas", Lissabon 180 / 180 → "graafikus", 40 / 160 → "maas"
// Erijuht: vajalik 0 (eesmärk täis) → "graafikus"
export function staatus(plaanitud, vajalik) {
  if (!(vajalik > 0)) {
    return "graafikus";
  }
  const osa = (plaanitud || 0) / vajalik;
  if (osa >= 1) {
    return "graafikus";
  }
  if (osa >= .5) {
    return "veidi_maas";
  }
  return "maas";
}
