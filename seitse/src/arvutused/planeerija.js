// planeerija.js – planeerija (Auto) arvutused: kasutamata raha, kuine summa, kärbete jaotus, variandid (Reacti koodi pole)
// Reeglid on kirjas ka failis Claude/ASSISTENT.md ("Planeerija · Auto")
import { umarda } from "./yldine.js";
import { limiididKokku, paevarytm } from "./eelarve.js";
import { kuinePlaan } from "./eesmargid.js";

// Variandid: kuud ja nimi (tõlkevõti planeerija.variant_kiire jne)
export const VARIANDID = [
  { nimi: "kiire", kuud: 6 },
  { nimi: "tasakaalus", kuud: 9 },
  { nimi: "mugav", kuud: 12 }
];

// Ükski kategooria ei lange alla 40% algsest limiidist (kärbe kuni 60%)
export const MIN_OSA = 0.4;

// Auto voo vaikevalik küsimuses 3/5 ("Millest oleksid nõus vähem kulutama?"); sama valikust kärbib ka R8 (ost)
export const VAIKEVALIK = ["valjas_soomine", "meelelahutus", "riided"];

// Säästudest võetav summa, kui kasutaja vastab küsimusele 5/5 "Jah"
export const SAASTUDEST = 500;

// Kasutamata raha kuus = vaba raha − kategooriate limiidid − kasutaja enda plaanitud sissemaksed (ASSISTENT.md).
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

// R8 · Ost (vestluses, ASSISTENT.md): kas kasutaja saab lubada ostu X €.
// alles = vaba raha − kulutatud (nagu Ülevaates); kategooriad = [{ id, nimi, limiit, kulutatud, kaitstud }].
// Puutumata = limiit − kulutatud (mitte alla 0); mõistlik = pärast ostu jätkub raha kõigi kategooriate plaanitud kulutusteks.
// Tulemus: "vale_summa" (X ≤ 0), "ei_jatku" (X > alles), "jah" (alles − X ≥ puutumata kokku), "karbetega" (puudu kärbitakse
// Auto voo reegliga jaotaKarped() vaikevalikust, ainult puutumata osast, max 60%), "ei_soovita" (kärbe üle 60% või pole kärbitavat).
// Kontroll (alles 725, 17 päeva, puutumata kokku 440, kärbitav Meelelahutus 80 + Riided 100):
//   300 → "karbetega", pärast 425, ≈ 25 € päevas (praegu 43), puudu 15: Meelelahutus 120 → 113, Riided 100 → 92
//   100 → "jah" (625); 350 → "karbetega" (puudu 65: 91 / 64); 400 → "ei_soovita" (puudu 115 = 64%); 800 → "ei_jatku"
export function ost(summa, alles, paevi, kategooriad) {
  const allesParast = umarda((alles || 0) - (summa || 0));
  const puutumata = kategooria => Math.max(umarda(kategooria.limiit - kategooria.kulutatud), 0);
  let puutumataKokku = 0;
  kategooriad.forEach(kategooria => {
    puutumataKokku = puutumataKokku + puutumata(kategooria);
  });
  const tulemus = {
    tulemus: "jah",
    allesParast,
    paevasPraegu: Math.round(paevarytm(alles, paevi)),
    paevasParast: Math.round(paevarytm(allesParast, paevi)),
    puutumataKokku: umarda(puutumataKokku),
    puudu: 0,
    read: []
  };
  if (!(summa > 0)) {
    return { ...tulemus, tulemus: "vale_summa" };
  }
  if (summa > alles) {
    return { ...tulemus, tulemus: "ei_jatku" };
  }
  if (allesParast >= puutumataKokku) {
    return tulemus;
  }

  // Puudu kärbitakse vaikevalikust, ainult puutumata osast (ületatud kategooria jääb välja)
  const puudu = Math.ceil(umarda(puutumataKokku - allesParast));
  const karbitavad = kategooriad.filter(kategooria => VAIKEVALIK.includes(kategooria.id) && !kategooria.kaitstud && puutumata(kategooria) > 0);
  const jaotus = jaotaKarped(karbitavad.map(kategooria => ({ id: kategooria.id, limiit: puutumata(kategooria) })), puudu);
  if (karbitavad.length === 0 || !jaotus.lubatud) {
    return { ...tulemus, tulemus: "ei_soovita", puudu };
  }
  const read = jaotus.read.map(rida => {
    const kategooria = kategooriad.find(k => k.id === rida.id);
    return { id: kategooria.id, nimi: kategooria.nimi, praegu: kategooria.limiit, uus: umarda(kategooria.limiit - rida.vahe) };
  });
  return { ...tulemus, tulemus: "karbetega", puudu, read };
}
