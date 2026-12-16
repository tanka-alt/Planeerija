// ostuPlaan.js – R8 ostu tekstid ühes kohas (vestluse kaart ja plaani leht): kaardi olek ja read, põhjendus „Miks just nii?“,
// vaba raha pärast ostu ja kinnitatud plaani muudatused. m = ost() tulemus + nimi (vestluses serverist, plaani lehel äpis arvutatud)
import { umarda, vormindaSumma } from "../arvutused/yldine";

// Kaardi olek (jõuad / jõuad, kui … / ei jõua), tekst ja read silt | summa: vaja, kust raha tuleb (lisatulu, säästukonto,
// eesmärgid nihkega, selle kuu ülejääk), kärped, kuumakse, ootel eesmärgid, puudu; all vaba raha hoiatus või kiireim aeg
export function ostuKaart(m, t, keel) {
  const s = summa => vormindaSumma(summa, keel);
  const kuupaev = m.tahtaeg ? new Date(m.tahtaeg).toLocaleDateString(keel, { month: "long", year: "numeric" }) : "";
  const kui = m.karped.length > 0 ? "r8_kui_karbe" : m.ootele.length > 0 ? "r8_kui_ootel" : "r8_kui_eesmark";
  // Olek: jõuad (roheline), jõuad, kui … (kollane), Alustame (roosa: eesmärk tehakse, ülejäänu kogutakse edasi; keelavat olekut pole)
  const seis = m.olek === "jouad" ? { variant: "edu", ikoon: "linnuke", tekst: t("vestlus.r8_jouad") }
    : m.olek === "kui" ? { variant: "hoiatus", ikoon: "hyyumark", tekst: t("vestlus." + kui) }
      : { variant: "soovitame", ikoon: "nool", tekst: t("vestlus.r8_alustame") };
  const tekst = m.plaanId ? t("vestlus.r8_kaart_muuda", { nimi: m.nimi, kuus: s(m.kuus), kuupaev })
    : m.tulemus === "alusta" && m.kuus === 0 ? t("vestlus.r8_kaart_lisatuluga", { nimi: m.nimi, summa: s(m.summa) })
      : m.kuus > 0 ? t("vestlus.r8_kaart", { nimi: m.nimi, summa: s(m.summa), kuupaev })
        : t("vestlus.r8_kaart_kohe", { nimi: m.nimi, summa: s(m.summa) });
  const summad = [{ silt: t("vestlus.r8_vaja"), summa: s(m.summa), paks: true }]
    .concat(m.kohe > 0 ? [{ silt: t("vestlus.r8_lisatulust"), summa: s(m.kohe) }] : [])
    .concat(m.allikad.map(rida => ({ silt: allikaSilt(rida, t), summa: s(rida.summa) })))
    .concat(m.karped.map(rida => ({ silt: t("vestlus.r8_karbe", { kategooria: rida.nimi }), summa: "−" + s(rida.praegu - rida.uus) })))
    .concat(m.kuus > 0 ? [{ silt: t("vestlus.r8_kuumakse", { count: m.kuud }), summa: s(m.kuus) }] : [])
    .concat(m.ootele.map(rida => ({ silt: t("vestlus.r8_ootel", { eesmark: rida.nimi }), summa: s(rida.praegu) + " → " + s(rida.uus) })))
    .concat([m.tulemus === "alusta" && m.puudu > 0
      ? { silt: t("vestlus.r8_lisatuluga"), summa: s(m.puudu), paks: true }
      : { silt: t("vestlus.r8_puudu"), summa: s(m.puudu || 0), paks: true }]);
  const kokkuvote = m.tulemus === "alusta" ? t("plaan.lisatulu_vihje")
    : m.vabaJaab > 0 ? t("vestlus.r8_vaba_jaab", { summa: s(m.vabaJaab) }) : null;
  return { seis, tekst, summad, kokkuvote };
}

// Allika silt: „Kontolt Säästukonto“, „Selle kuu ülejäägist“, „Eesmärgist Uus diivan (lükkub +3 kuud)“
function allikaSilt(rida, t) {
  if (rida.tyyp === "saastud") {
    return t("vestlus.r8_kontolt", { konto: rida.nimi });
  }
  if (rida.tyyp === "ylejaak") {
    return t("vestlus.r8_ylejaak");
  }
  if (rida.nihe === null) {
    return t("vestlus.r8_eesmargist_ohus", { eesmark: rida.nimi });
  }
  return rida.nihe > 0 ? t("vestlus.r8_eesmargist_nihe", { eesmark: rida.nimi, count: rida.nihe }) : t("vestlus.r8_eesmargist", { eesmark: rida.nimi });
}

// „Miks just nii?“: lause iga allika ja sammu kohta ahela järjekorras (kohe: vaba sääst, eesmärgid, ülejääk, kärbe;
// kogumine: kuud, vaba sääst, eesmärgid, ootel; "Alustame": vaba sääst, kuumakse)
export function ostuPohjendus(m, t, keel) {
  const s = summa => vormindaSumma(summa, keel);
  const laused = [];
  if (m.tulemus === "alusta") {
    laused.push(m.soovitud
      ? t("plaan.miks_pikendatud", { count: m.soovitud, vajalik: s(m.vajalikKuus), kasutamata: s(Math.max(m.kasutamata, 0)) })
      : t("plaan.miks_alustame"));
  }
  // Kogumine ("eesmark"): kõigepealt kuude kaupa igakuisest vabast rahast, vaba sääst alles siis, kui kuudest ei piisa
  const kogumine = m.tulemus === "eesmark";
  if (kogumine) {
    laused.push(t("plaan.miks_kuud", { count: m.kuud, kuus: s(m.kuus) }));
  }
  if (m.kohe > 0 || m.allikad.some(rida => rida.tyyp === "saastud")) {
    laused.push(t(kogumine ? "plaan.miks_vaba_lisaks" : "plaan.miks_vaba"));
  }
  const eesmargist = m.allikad.filter(rida => rida.tyyp === "eesmark");
  if (eesmargist.length > 0) {
    laused.push(t("plaan.miks_eesmargid"));
    eesmargist.filter(rida => rida.nihe > 0).forEach(rida => laused.push(t("plaan.miks_nihe", { eesmark: rida.nimi, count: rida.nihe })));
  }
  const ylejaak = m.allikad.find(rida => rida.tyyp === "ylejaak");
  if (ylejaak) {
    laused.push(t("plaan.miks_ylejaak", { summa: s(ylejaak.summa) }));
  }
  if (m.karped.length > 0) {
    laused.push(t("plaan.miks_karbe"));
  }
  if (m.kuus > 0 && !kogumine) {
    laused.push(t("plaan.miks_kuumakse", { count: m.kuud, kuus: s(m.kuus) }));
  }
  if (m.ootele.length > 0) {
    laused.push(t("plaan.miks_ootel"));
  }
  if (m.tulemus === "alusta") {
    laused.push(t(m.kuus > 0 ? "plaan.miks_kiiremini" : "plaan.miks_lisatuluga"));
  }
  return laused.join(" ");
}

// Vaba raha kuus pärast ostu: püsiv kasutamata raha − kuumakse (kohe ostul kuumakset pole). Alla 100 € on hoiatus
// Kontroll (Kertu): 479 kohe → 125; 479 2 kuuga (150 kuus) → −25 (hoiatus)
export function vabaParastOstu(m) {
  return umarda((m.kasutamata || 0) - (m.kuus || 0));
}

// Kinnitatud plaani muudatused 2t jaoks: [{ nimi, alltekst }] – eesmärk, kust raha tuli, kärped, kuumakse, ootel eesmärgid
export function ostuMuudatused(m, t, keel) {
  const s = summa => vormindaSumma(summa, keel);
  const kuupaev = m.tahtaeg ? new Date(m.tahtaeg).toLocaleDateString(keel, { month: "long", year: "numeric" }) : "";
  const read = [{ nimi: t("plaan.eesmark_loodud", { nimi: m.nimi }), alltekst: s(m.summa) + " · " + (m.kuus > 0 ? kuupaev : t("plaan.kohe_tais")) }];
  if (m.kohe > 0) {
    read.push({ nimi: t("vestlus.r8_lisatulust") + " " + s(m.kohe), alltekst: t("plaan.kantud_eesmargile") });
  }
  m.allikad.forEach(rida => read.push({ nimi: allikaSilt(rida, t) + " " + s(rida.summa), alltekst: t("plaan.kantud_eesmargile") }));
  if (m.karped.length > 0) {
    read.push({ nimi: t("plaan.limiidid_karbitud"),
      alltekst: m.karped.map(rida => rida.nimi + " −" + s(rida.praegu - rida.uus)).join(", ") + " · " + t("plaan.palgapaevani") });
  }
  if (m.kuus > 0) {
    read.push({ nimi: t("plaan.kuumakse", { summa: s(m.kuus) }), alltekst: t("vestlus.r8_kuumakse", { count: m.kuud }) });
  }
  m.ootele.forEach(rida => read.push({ nimi: t("vestlus.r8_ootel", { eesmark: rida.nimi }), alltekst: s(rida.praegu) + " → " + s(rida.uus) }));
  if (m.tulemus === "alusta" && m.puudu > 0) {
    read.push({ nimi: t("plaan.lisatuluga_rida", { summa: s(m.puudu) }), alltekst: t("plaan.tuletan_meelde") });
  }
  return read;
}
