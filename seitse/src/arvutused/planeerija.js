// planeerija.js – planeerija (Auto) arvutused: kasutamata raha, kuine summa, kärbete jaotus, variandid (Reacti koodi pole)
// Reeglid on kirjas ka failis Claude/ASSISTENT.md ("Planeerija · Auto")
import { umarda } from "./yldine.js";
import { limiididKokku } from "./eelarve.js";
import { kuinePlaan } from "./eesmargid.js";

// Variandid: kuud ja nimi (tõlkevõti planeerija.variant_kiire jne)
export const VARIANDID = [
  { nimi: "kiire", kuud: 6 },
  { nimi: "tasakaalus", kuud: 9 },
  { nimi: "mugav", kuud: 12 }
];

// Ükski kategooria ei lange alla 40% algsest limiidist (kärbe kuni 60%)
export const MIN_OSA = 0.4;

// Auto voo vaikevalik küsimuses 3/5 ("Millest oleksid nõus vähem kulutama?")
export const VAIKEVALIK = ["valjas_soomine", "meelelahutus", "riided"];

// Säästudest võetav summa, kui kasutaja vastab küsimusele 5/5 "Jah"
export const SAASTUDEST = 500;

// Kasutamata raha kuus = vaba raha − kategooriate limiidid − kasutaja enda plaanitud sissemaksed (PlaneerijaReeglid.md, „Mõisted“).
// Ühisel eesmärgil on plaanitudKuus kasutaja osa (teised liikmed maksavad oma eelarvest), seega mitte × liikmete arv.
// Peatatud eesmärk annab 0, ajutine lisa (R7) tuleb juurde (kuinePlaan)
// Kontroll: 1265 − 940 − (100 + 60 + 0) = 165; demo R7 (Toit 445, Puhvrifond 50): 1265 − 1035 − (100 + 60 + 50) = 20
export function kasutamataRaha(vabaRaha, kategooriad, eesmargid, tana) {
  let plaanitud = 0;
  eesmargid.forEach(eesmark => {
    plaanitud = plaanitud + kuinePlaan(eesmark, tana);
  });
  return umarda((vabaRaha || 0) - limiididKokku(kategooriad) - plaanitud);
}

// Kuine summa = vajalik summa / kuud, ümardatud ÜLES täiseuroni, et eesmärk kindlasti täituks
// Kontroll: 3000 / 6 = 500, 3000 / 9 = 333,33 → 334 (334 × 9 = 3006 ≥ 3000), 3000 / 12 = 250, 2500 / 9 = 277,8 → 278
export function kuuSumma(summa, kuud) {
  if (!(kuud > 0) || !(summa > 0)) {
    return 0;
  }
  return Math.ceil(umarda(summa / kuud));
}

// Kärbete jaotus valitud kategooriate vahel: igast sama protsent (kärbe = kärped kokku × limiit / valitud limiidid kokku),
// täiseurodeks: kõigepealt allapoole, ülejäänud eurod ükshaaval suurima murdosaga kategooriatele (summa klapib täpselt).
// Lubatud ainult siis, kui iga uus limiit ≥ 40% algsest (MIN_OSA). Toitu ja püsikulusid siin pole (neid ei saa valida).
// Tagastab { read: [{ id, limiit, uus, vahe }], lubatud }; kärped 0 või vähem → ridu pole, lubatud
// Kontroll: valitud 150/120/100 (370), kärped 169 → vahe 68/55/46, uued 82/65/54, lubatud
// Kontroll: valitud 150/120/120/100/100 (590), kärped 335 (56,8%) → vahe 85/68/68/57/57, uued 65/52/52/43/43, lubatud
// Kontroll: valitud 150/120/100 (370), kärped 335 (90,5%) → keelatud (uus limiit alla 40%)
export function jaotaKarped(kategooriad, karped) {
  const kokku = limiididKokku(kategooriad);
  if (!(karped > 0)) {
    return { read: [], lubatud: true };
  }
  if (!(kokku > 0)) {
    return { read: [], lubatud: false };
  }

  // Täpne osa, allapoole ümardatud osa ja murdosa
  const read = kategooriad.map(kategooria => {
    const tapne = karped * kategooria.limiit / kokku;
    return { id: kategooria.id, limiit: kategooria.limiit, vahe: Math.floor(tapne), murd: tapne - Math.floor(tapne) };
  });

  // Puuduolevad eurod suurima murdosaga kategooriatele (sort muudab koopiat, mitte ridade järjekorda)
  let jaanud = Math.round(karped);
  read.forEach(rida => {
    jaanud = jaanud - rida.vahe;
  });
  const jarjekord = read.slice().sort((a, b) => b.murd - a.murd);
  for (let i = 0; jaanud > 0 && i < jarjekord.length; i++) {
    jarjekord[i].vahe = jarjekord[i].vahe + 1;
    jaanud = jaanud - 1;
  }

  const valmis = read.map(rida => ({ id: rida.id, limiit: rida.limiit, uus: rida.limiit - rida.vahe, vahe: rida.vahe }));
  const lubatud = valmis.every(rida => rida.uus >= rida.limiit * MIN_OSA);
  return { read: valmis, lubatud };
}

// Kuu, mil eesmärk on valmis (tänane kuu + kuud), kuupäevana "AAAA-KK-01"
// Kontroll: "2026-09-23" + 6 → "2027-03-01", + 9 → "2027-06-01", + 12 → "2027-09-01"
export function valmisKuu(tana, kuud) {
  const [aasta, kuu] = tana.split("-").map(Number);
  const kuid = (kuu - 1) + kuud;
  const uusAasta = aasta + Math.floor(kuid / 12);
  const uusKuu = (kuid % 12) + 1;
  return uusAasta + "-" + (uusKuu < 10 ? "0" : "") + uusKuu + "-01";
}

// Kolm varianti: vajalik summa = sihtsumma − säästudest võetud summa; kuus = kuuSumma(); kärped = kuus − kasutamata raha;
// kärped jagatakse valitud kategooriate vahel (jaotaKarped). "Seni jaotamata raha" = kasutamata raha, aga mitte üle kuusumma.
// protsent = kärped / valitud limiidid kokku ("Miks just nii?" tekst). Kontroll: 169 / 370 = 45,7 → 46
// Kontroll (Kertu, valitud Väljas söömine, Meelelahutus, Riided, säästud ei):
//   Kiire 6 kuud 500 €, kärped 335 → keelatud; Tasakaalus 9 kuud 334 €, kärped 169 → lubatud; Mugav 12 kuud 250 €, kärped 85 → lubatud
// Kontroll säästudega (2500): Tasakaalus 278 €, kärped 113
export function variandid(sihtsumma, saastud, kasutamata, valitudKategooriad, tana) {
  const vajalik = Math.max((sihtsumma || 0) - (saastud || 0), 0);
  return VARIANDID.map(variant => {
    const kuus = kuuSumma(vajalik, variant.kuud);
    const karped = Math.max(kuus - Math.max(kasutamata, 0), 0);
    const jaotus = jaotaKarped(valitudKategooriad, karped);
    return {
      nimi: variant.nimi,
      kuud: variant.kuud,
      kuus,
      karped,
      protsent: limiididKokku(valitudKategooriad) > 0 ? Math.round(karped / limiididKokku(valitudKategooriad) * 100) : 0,
      jaotamata: Math.min(Math.max(kasutamata, 0), kuus),
      read: jaotus.read,
      lubatud: jaotus.lubatud,
      valmis: valmisKuu(tana, variant.kuud)
    };
  });
}

// Soovitatud variant: see, mille aja kasutaja valis (6/9/12), kui see on lubatud;
// "paindlik" või keelatud valiku korral Tasakaalus, siis Mugav, siis Kiire (esimene lubatud); ükski lubatud pole → null
// Kontroll: valitud 9 → "tasakaalus"; valitud 6, Kiire keelatud → "tasakaalus"; "paindlik" → "tasakaalus"
export function soovitatud(koikVariandid, valitudKuud) {
  const valitud = koikVariandid.find(variant => variant.kuud === valitudKuud && variant.lubatud);
  if (valitud) {
    return valitud.nimi;
  }
  const jarjekord = ["tasakaalus", "mugav", "kiire"];
  const esimene = jarjekord.find(nimi => koikVariandid.some(variant => variant.nimi === nimi && variant.lubatud));
  return esimene || null;
}

// Vaba raha pärast ostu = vaba raha − auto igakuised kulud (kui kasutaja arvestab need sisse)
// Kontroll: 1265 − (220 + 90 + 35) = 920; kulusid ei arvestata → 1265
export function parastOstu(vabaRaha, autoKulud, arvesta) {
  if (!arvesta) {
    return umarda(vabaRaha || 0);
  }
  let kokku = 0;
  autoKulud.forEach(kulu => {
    kokku = kokku + (kulu.summa || 0);
  });
  return umarda((vabaRaha || 0) - kokku);
}

// Säästukonto: suurima jäägiga konto, mis pole põhikonto (sealt võetakse säästud)
// Kontroll näidisandmetest: Palgakonto (põhikonto), Sularaha 60, Säästukonto 2400 → Säästukonto
export function saastuKonto(kontod) {
  let parim = null;
  kontod.forEach(konto => {
    if (!konto.pohikonto && (parim === null || konto.jaak > parim.jaak)) {
      parim = konto;
    }
  });
  return parim;
}

// R8: kui ostu kuumakse võtab vähemalt 90% püsivast kasutamata rahast, hoiatab Planeerija, et vabaks jääb vähe
export const VABA_HOIATUS = 0.9;

// Püsiv kasutamata raha kuus (R8): vaba raha ainult püsivast tulust − kategooriad − eesmärkide sissemaksed.
// Kategooria, mis on juba üle limiidi, läheb arvesse tegeliku kuluga (nii palju kulub päriselt). Ühekordne lisatulu siia ei lähe
// Kontroll (Kertu): 1265 − (940 + 40 Väljas söömise ületus) − (100 + 60 + 0) = 125
export function pysivKasutamata(vabaRaha, kategooriad, eesmargid, tana) {
  let kategooriadKokku = 0;
  kategooriad.forEach(kategooria => {
    kategooriadKokku = kategooriadKokku + Math.max(kategooria.limiit || 0, kategooria.kulutatud || 0);
  });
  let sissemaksed = 0;
  eesmargid.forEach(eesmark => {
    sissemaksed = sissemaksed + kuinePlaan(eesmark, tana);
  });
  return umarda((vabaRaha || 0) - kategooriadKokku - sissemaksed);
}

// R8 · Ost (vestluses, PlaneerijaReeglid.md): ostust saab eesmärk, mille kuumakse mahub püsivasse vabasse rahasse.
// soov = { summa, kuud (soovitud aeg, võib puududa), ootele (eesmärkide nimed, mida võib ootele panna, vähem tähtis ees) };
// seis = { vabaRaha (ainult püsiv tulu − püsikulud), kategooriad [{ limiit, kulutatud }], eesmargid, lisatulud [{ tehingId, summa }], tana }.
// Suunamata lisatulu läheb eesmärgile kohe (ühe korra), ülejäänu (jääk) kogutakse kuumaksetega.
// Tulemus: "vale_summa"; "kohe" (lisatulu katab kogu ostu); "eesmark" (kuumakse mahub, vajadusel eesmärgid ootel);
// "kogu_vaba" (kuumakse mahub, aga võtab kogu püsiva kasutamata raha: teistele eesmärkidele ei jääks midagi);
// "kusi_prioriteeti" (soovitud ajaga ei mahu, küsi, mida ootele panna); "ei_jatku_ajaga" (ka ootele panemisega ei mahu);
// "pole_vaba" (püsivat vaba raha ega sissemakseid, mida ootele panna, pole).
// vabaJaab = püsiv kasutamata − kuumakse; vahaVaba = "eesmark" ilma ooteta, mille kuumakse on vähemalt 90% kasutamata rahast (VABA_HOIATUS).
// Ootele: vähem tähtis eesmärk ootele terve sissemaksega (peatus), viimane ainult puuduva summa võrra (ajutine vähendus); kuni = valmimise kuu.
// Kontroll (Kertu: püsiv kasutamata 125, lisatulu 180):
//   300 → "eesmark": kohe 180, jääk 120, 1 kuu, 120 € kuus, valmis 2026-10-01; vabaks jääb 5 € (120 ≥ 112,5) → vahaVaba
//   1000 → "eesmark": kohe 180, jääk 820, 7 kuud, 118 € kuus, valmis 2027-04-01; vabaks jääb 7 € → vahaVaba
//   300, 2 kuud → "eesmark": 60 € kuus, vabaks jääb 65 € (hoiatust pole)
//   1000, 3 kuud → "kusi_prioriteeti": 274 € kuus, puudu 149, kiireim 7 kuud
//   1000, 3 kuud, ootele ["Uus diivan", "Lissaboni reis"] → "eesmark": diivan 100 → 0, Lissabon 60 → 11, kuni 2026-12-01
//   1000, 3 kuud, ootele ["Uus diivan"] → "ei_jatku_ajaga": puudu 49, kiireim ootega 4 kuud
//   10 000 auto → "kogu_vaba": kohe 180, jääk 9 820, 79 kuud, 125 € kuus (= kogu kasutamata), valmis 2033-04-01
//   150 → "kohe" (lisatulust 150); 0 → "vale_summa"
export function ost(soov, seis) {
  const summa = umarda(soov.summa || 0);
  if (!(summa > 0)) {
    return { tulemus: "vale_summa", summa };
  }
  const kasutamata = pysivKasutamata(seis.vabaRaha, seis.kategooriad, seis.eesmargid, seis.tana);

  // Lisatulu kohe: suunamata tulud järjest, viimasest ainult nii palju, kui vaja
  const kohetehingud = [];
  let kohe = 0;
  (seis.lisatulud || []).forEach(tulu => {
    const osa = Math.min(tulu.summa, summa - kohe);
    if (osa > 0) {
      kohetehingud.push({ tehingId: tulu.tehingId, summa: umarda(osa) });
      kohe = umarda(kohe + osa);
    }
  });
  const jaak = umarda(summa - kohe);
  const tulemus = { summa, kohe, kohetehingud, jaak, kasutamata, kuud: 0, kuus: 0, tahtaeg: null, ootele: [], puudu: 0, kiireim: null, kandidaadid: [] };
  if (jaak === 0) {
    return { ...tulemus, tulemus: "kohe" };
  }

  // Eesmärgid, mille sissemakset saab ootele panna (kasutaja osa üle 0)
  const kandidaadid = seis.eesmargid
    .filter(eesmark => kuinePlaan(eesmark, seis.tana) > 0)
    .map(eesmark => ({ eesmarkId: eesmark.id, nimi: eesmark.nimi, kuus: kuinePlaan(eesmark, seis.tana) }));
  const kiireim = kasutamata > 0 ? Math.ceil(umarda(jaak / kasutamata)) : null;
  const ootele = (soov.ootele || []).map(nimi => kandidaadid.find(k => k.nimi === nimi)).filter(Boolean);
  let vabaneb = 0;
  ootele.forEach(k => {
    vabaneb = vabaneb + k.kuus;
  });

  // Aeg: soovitud kuud; muidu kiireim püsivast rahast; püsivat raha pole → ootele pandud eesmärkidest vabanevaga
  let kuud = soov.kuud > 0 ? Math.round(soov.kuud) : kiireim;
  if (!kuud && ootele.length > 0 && Math.max(kasutamata, 0) + vabaneb > 0) {
    kuud = Math.ceil(umarda(jaak / (Math.max(kasutamata, 0) + vabaneb)));
  }
  if (!kuud) {
    return kandidaadid.length > 0 ? { ...tulemus, tulemus: "kusi_prioriteeti", kandidaadid } : { ...tulemus, tulemus: "pole_vaba" };
  }
  const kuus = kuuSumma(jaak, kuud);
  const tahtaeg = valmisKuu(seis.tana, kuud);
  const puudu = Math.max(umarda(kuus - Math.max(kasutamata, 0)), 0);
  const valmis = { ...tulemus, kuud, kuus, tahtaeg, kiireim, kandidaadid };
  if (puudu === 0) {
    const vabaJaab = umarda(kasutamata - kuus);
    return { ...valmis, tulemus: kuus >= kasutamata ? "kogu_vaba" : "eesmark", vabaJaab, vahaVaba: vabaJaab > 0 && kuus >= kasutamata * VABA_HOIATUS };
  }
  if (ootele.length === 0) {
    return { ...valmis, tulemus: kandidaadid.length > 0 ? "kusi_prioriteeti" : "ei_jatku_ajaga", puudu };
  }

  // Ootele: järjest, kuni puudu on kaetud (viimane ainult puuduva summa võrra)
  let jaanud = puudu;
  const read = [];
  ootele.forEach(k => {
    if (jaanud > 0) {
      const vahem = Math.min(k.kuus, jaanud);
      read.push({ eesmarkId: k.eesmarkId, nimi: k.nimi, praegu: k.kuus, uus: umarda(k.kuus - vahem), kuni: tahtaeg });
      jaanud = umarda(jaanud - vahem);
    }
  });
  if (jaanud > 0) {
    return { ...valmis, tulemus: "ei_jatku_ajaga", puudu: jaanud, kiireimOotega: Math.ceil(umarda(jaak / (Math.max(kasutamata, 0) + vabaneb))) };
  }
  return { ...valmis, tulemus: "eesmark", puudu, ootele: read };
}
