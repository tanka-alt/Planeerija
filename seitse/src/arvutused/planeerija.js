// planeerija.js – planeerija (Auto) arvutused: kasutamata raha, kuine summa, kärbete jaotus, variandid (Reacti koodi pole)
// Reeglid on kirjas ka failis Claude/ASSISTENT.md ("Planeerija · Auto")
import { umarda } from "./yldine.js";
import { limiididKokku, vabaRaha, onLimiit, kulutatudKategoorias, limiidiMoju } from "./eelarve.js";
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

// Uue eelarve kategooria mõju (R9: vestluse kaart ja selle "Muuda"): kasutamata raha enne ja pärast; hoiatus, kui limiidid kokku
// läheksid üle vaba raha (uleVaba) või kasutamata raha läheks alla 0 (eesmarkidest: eesmärkide sissemakseteks ei jätku kogu raha)
// Kontroll (Kertu, vaba 1265): 200 → { kasutamata: { praegu: 165, uus: −35 }, uleVaba: false, eesmarkidest: true }; 100 → 65, hoiatuseta;
//   400 → −235, uleVaba: true; null (limiteerimata) → 165 → 165, hoiatuseta
export function uueKategooriaMoju(vabaRaha, kategooriad, eesmargid, tana, limiit) {
  const praegu = kasutamataRaha(vabaRaha, kategooriad, eesmargid, tana);
  const moju = limiidiMoju(vabaRaha, kategooriad, praegu, null, limiit);
  return { kasutamata: { praegu, uus: moju.parast }, uleVaba: moju.uleVaba, eesmarkidest: !moju.uleVaba && moju.parast < 0 };
}

// Limiteerimata kategooriate varjatud piir (kasutaja seda ei näe, Planeerija arvestab): kasutamata raha (perioodi vaba raha −
// limiidid − eesmärkide sissemaksed) − selle perioodi kulud kõigis limiteerimata kategooriates, mitte alla 0. Suurem kulu limiteerimata
// kategooriasse on keelatud (see võtaks raha teiste kategooriate limiitidest või eesmärkidest).
// Kontroll (Kertu, perioodi vaba raha 1445 koos Lisatööga): 1445 − 940 − 160 = 345, limiteerimata kulusid pole → 345;
//   Ravi (limiteerimata) 120 € kulutatud → 225; vaba raha 0 → 0
export function vabaLimiteerimatale(vabaRaha, kategooriad, eesmargid, tehingud, algus, lopp, tana) {
  let kulutatud = 0;
  kategooriad.filter(kategooria => !onLimiit(kategooria)).forEach(kategooria => {
    kulutatud = kulutatud + kulutatudKategoorias(tehingud, kategooria.id, algus, lopp);
  });
  return umarda(Math.max(kasutamataRaha(vabaRaha, kategooriad, eesmargid, tana) - kulutatud, 0));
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
// Lubatud ainult siis, kui iga uus limiit ≥ 40% algsest (MIN_OSA). Toitu, püsikulusid ja limiteerimata kategooriaid siin pole (neid ei saa valida).
// Tagastab { read: [{ id, limiit, uus, vahe }], lubatud }; kärped 0 või vähem → ridu pole, lubatud
// Kontroll: valitud 150/120/100 (370), kärped 169 → vahe 68/55/46, uued 82/65/54, lubatud
// Kontroll: valitud 150/120/120/100/100 (590), kärped 335 (56,8%) → vahe 85/68/68/57/57, uued 65/52/52/43/43, lubatud
// Kontroll: valitud 150/120/100 (370), kärped 335 (90,5%) → keelatud (uus limiit alla 40%)
export function jaotaKarped(valitud, karped) {
  const kategooriad = valitud.filter(onLimiit);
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
// Kategooria, mis on juba üle limiidi, läheb arvesse tegeliku kuluga (nii palju kulub päriselt); limiteerimata kategooria samuti
// tegeliku kuluga (raha kulub, kuigi piiri pole). Ühekordne lisatulu siia ei lähe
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

// R8 seis koondnumbritest (serveri tööriist ja äpi plaani leht): püsiv vaba raha (ainult ette arvestatud tulu − püsikulud),
// kategooriad, eesmärgid, suunamata lisatulud, säästukonto. Kontroll (Kertu): vabaRaha 2100 − 835 = 1265
export function ostuSeis(kokkuvote, eesmargid, lisatulud, saastud) {
  const sissetulek = kokkuvote.pysivSissetulek ?? kokkuvote.sissetulek;
  return { vabaRaha: vabaRaha(sissetulek, kokkuvote.pysikulud), kategooriad: kokkuvote.kategooriad, eesmargid, lisatulud, saastud, tana: kokkuvote.tana };
}

// R8 teised variandid (plaani leht „Vaata teisi variante“), samad mis vestluse nupud: eesmärke puutumata (kogumine kuisest
// ülejäägist), ilma esimese eesmärgita, millest raha võeti, kuu võrra pikem aeg.
// Tagastab soovid (ost() arvutab need). Kontroll: 479 kohe, Puhvrifond 299 → [3 kuuga eesmärke puutumata, ilma Puhvrifondita]
export function ostuAlternatiivid(soov, r, eesmargid) {
  const tulemus = [];
  const eesmargist = (r.allikad || []).find(rida => rida.tyyp === "eesmark");
  if (eesmargist && r.kuustKiireim) {
    tulemus.push({ ...soov, kohe: false, kuud: r.kuustKiireim, valista: eesmargid.map(eesmark => eesmark.nimi) });
  }
  if (eesmargist) {
    tulemus.push({ ...soov, valista: (soov.valista || []).concat(eesmargist.nimi) });
  }
  if (!soov.kohe && soov.kuud > 0) {
    tulemus.push({ ...soov, kuud: soov.kuud + 1 });
  }
  return tulemus;
}

// R8 plaanimisel võetakse tähtajata eesmärgist (puhvrist) kõige rohkem pool kogutud summast; kohe vaja korral kõik
export const PUHVRIST_OSA = 0.5;

// Ühine eesmärk (R8 ei võta sealt kunagi): serveris on liikmete arv (liikmeid), äpis liikmete nimekiri (liikmed)
function onYhineOst(eesmark) {
  return (eesmark.liikmed ? eesmark.liikmed.length : eesmark.liikmeid || 0) > 1;
}

// R8 eesmärkidest võetav raha: ainult isiklikud, kus on raha; tähtajata (puhver) ees, siis tähtajaga (kaugem tähtaeg ees).
// kohe = kogu kogutud summa, plaanimisel tähtajatust kuni PUHVRIST_OSA. nihe = mitu kuud tähtajaga eesmärk edasi lükkub
// (kuumakset pole → null: tähtaeg on ohus); valista = eesmärkide nimed, mida kasutaja ei taha puutuda.
// Kontroll: vaja 1000, kohe → Puhvrifond 800 (nihe 0), Uus diivan 200 (nihe 2); valista ["Puhvrifond"] → Uus diivan 1000 (nihe 10)
export function eesmarkidestOstuks(eesmargid, tana, vaja, kohe, valista) {
  const isiklikud = eesmargid.filter(eesmark => !onYhineOst(eesmark) && eesmark.kogutud > 0 && !(valista || []).includes(eesmark.nimi));
  const jarjest = isiklikud.filter(eesmark => !eesmark.tahtaeg)
    .concat(isiklikud.filter(eesmark => eesmark.tahtaeg).sort((a, b) => b.tahtaeg.localeCompare(a.tahtaeg)));
  const read = [];
  let jaanud = vaja;
  jarjest.forEach(eesmark => {
    const summa = Math.min(eesmark.tahtaeg || kohe ? eesmark.kogutud : Math.floor(eesmark.kogutud * PUHVRIST_OSA), jaanud);
    if (summa > 0) {
      const kuus = kuinePlaan(eesmark, tana);
      read.push({ tyyp: "eesmark", eesmarkId: eesmark.id, nimi: eesmark.nimi, summa: umarda(summa),
        nihe: !eesmark.tahtaeg ? 0 : kuus > 0 ? Math.ceil(umarda(summa / kuus)) : null });
      jaanud = umarda(jaanud - summa);
    }
  });
  return read;
}

// R8 kärbe (kohe vaja, kui muust jääb puudu): selle perioodi puutumata limiidid, mitte kaitstud ega limiteerimata, suurim puutumata ees.
// Kontroll (Kertu): vaja 150 → Riided 100 → 0, Meelelahutus 120 → 70
export function ostuKarped(kategooriad, vaja) {
  const read = [];
  let jaanud = vaja;
  kategooriad
    .filter(kategooria => onLimiit(kategooria) && !kategooria.kaitstud && kategooria.limiit > kategooria.kulutatud)
    .sort((a, b) => (b.limiit - b.kulutatud) - (a.limiit - a.kulutatud))
    .forEach(kategooria => {
      const summa = Math.min(umarda(kategooria.limiit - kategooria.kulutatud), jaanud);
      if (summa > 0) {
        read.push({ id: kategooria.id, nimi: kategooria.nimi, praegu: kategooria.limiit, uus: umarda(kategooria.limiit - summa) });
        jaanud = umarda(jaanud - summa);
      }
    });
  return read;
}

// Suurimad kulukategooriad (kui püsiv tulu ei kata kulusid): limiit või tegelik kulu, kumb on suurem; 3 suurimat
// Kontroll (Kertu): Toit 350, Väljas söömine 190, Transport 120
export function suurimadKulud(kategooriad) {
  return kategooriad
    .map(kategooria => ({ nimi: kategooria.nimi, summa: Math.max(kategooria.limiit || 0, kategooria.kulutatud || 0) }))
    .sort((a, b) => b.summa - a.summa)
    .slice(0, 3);
}

// R8 · Ost (vestluses, PlaneerijaReeglid.md). soov = { summa, kohe (vaja kohe), kuud (plaanin N kuuga), ootele (eesmärkide nimed,
// mille sissemakse võib selleks ajaks peatada), valista (eesmärkide nimed, millest raha ei võeta), ilmaAllikateta (plaani muutmine: eesmärkidest ei võeta) };
// seis = { vabaRaha (püsiv tulu − püsikulud), kategooriad [{ id, nimi, limiit, kulutatud, kaitstud }], eesmargid,
// lisatulud [{ tehingId, summa }] (suunamata), saastud { kontoId, nimi, jaak } (säästukonto, võib puududa), tana }.
// Ahel (iga puuduv allikas = 0, minnakse edasi):
//   kohe:    vaba sääst (lisatulu, säästukonto) → eesmärgid (tähtajata, siis isiklikud tähtajaga) → selle kuu ülejääk → kärbe → "Alustame"
//   plaanin: vaba sääst → kuine ülejääk × kuud → eesmärgid (tähtajata kuni pool, siis isiklikud tähtajaga; ainult kui nendega jõuab) → "Alustame"
// Tulemus: "vale_summa", "kusi_aega" (pole kohe ega kuid), "kohe" (raha olemas, eesmärk täidetakse kohe), "eesmark" (kuumaksega),
// "alusta" (kõike kohe või soovitud ajaga kokku ei saa: eesmärk tehakse ikka, vaba sääst kohe, ülejäänu kuisest ülejäägist kiireima
// ajaga või ülejäägita lisatuluga; soovitud, vajalikKuus). olek: "jouad", "kui" (eesmärgist, kärbe, ootel), "alustame". Keelavat olekut pole.
// kiireim = lühim kuude arv plaanimise ahelaga; kuustKiireim = ainult vabast säästust ja kuisest ülejäägist (eesmärke puutumata)
// Kontroll (Kertu: püsiv kasutamata 125, lisatulu 180, säästukonto 2 400, Puhvrifond 800, Uus diivan 1 560):
//   479 kohe → "kohe", "jouad": lisatulu 180, säästukonto 299
//   4 000 kohe → "kohe", "kui": 180, 2 400, Puhvrifond 800, Uus diivan 620 (nihe 7)
//   6 000 kohe → ka kõigi allikate ja kärbetega ei piisa → "alusta": 180 + 2 400 kohe, 3 420 / 125 → 28 kuud, 123 € kuus (eesmärke ei puudutata)
//   3 000, 4 kuuga → "eesmark", "jouad": 180 + 2 400, ülejäänud 420 → 105 € kuus; 3 000, 2 kuuga → "kui": 250 kuudest (125 € kuus),
//     Puhvrifond 170; 4 000, 6 kuuga → "kui": 180 + 2 400, 750 kuudest (125 € kuus), Puhvrifond 400, Uus diivan 270 (nihe 3)
//   479, 2 kuuga, ilma säästukontota, eesmärgid tühjad → 2 kuuga ei jõua: "alusta", soovitud 2, 3 kuuga 100 € kuus (vaja oleks 150);
//     + ootele Lissabon → 2 kuuga 150 € kuus, Lissabon 60 → 35
//   15 000, 12 kuuga → eesmärkidest ei piisa: "alusta", 180 + 2 400 kohe, 12 420 / 125 → 100 kuud, soovitud 12 (vaja 1 035 € kuus);
//     kuist ülejääki pole → "alusta" kuumakseta, puudu = täitub lisatuluga
//   479 kohe, ilma säästukontota → Puhvrifond 299; valista Puhvrifond → Uus diivan 299 (nihe 3); valista mõlemad → ülejääk 125 + kärbe 174
//   479 ilma ajata → "kusi_aega"; 0 → "vale_summa"
export function ost(soov, seis) {
  const summa = umarda(soov.summa || 0);
  if (!(summa > 0)) {
    return { tulemus: "vale_summa", summa };
  }
  if (!soov.kohe && !(soov.kuud > 0)) {
    return { tulemus: "kusi_aega", summa };
  }
  const kasutamata = pysivKasutamata(seis.vabaRaha, seis.kategooriad, seis.eesmargid, seis.tana);
  const kuuJaak = Math.max(kasutamata, 0);

  // Vaba sääst kuni summani "vaja": suunamata lisatulud järjest (viimasest ainult vajalik osa), siis säästukonto
  const vabaSaast = vaja => {
    const tehingud = [];
    let lisatulust = 0;
    (seis.lisatulud || []).forEach(tulu => {
      const osa = Math.min(tulu.summa, vaja - lisatulust);
      if (osa > 0) {
        tehingud.push({ tehingId: tulu.tehingId, summa: umarda(osa) });
        lisatulust = umarda(lisatulust + osa);
      }
    });
    const kontolt = seis.saastud ? Math.min(Math.max(seis.saastud.jaak, 0), umarda(vaja - lisatulust)) : 0;
    const read = kontolt > 0 ? [{ tyyp: "saastud", kontoId: seis.saastud.kontoId, nimi: seis.saastud.nimi, summa: umarda(kontolt) }] : [];
    return { kohetehingud: tehingud, kohe: lisatulust, allikad: read, vaba: umarda(lisatulust + kontolt) };
  };

  // 1. Vaba sääst kogu summa ulatuses (kohe vaja, "Alustame" ja lühim aeg)
  const { kohetehingud, kohe, allikad, vaba } = vabaSaast(summa);

  // Lühim aeg plaanimise ahelaga ja ainult kuisest ülejäägist (kuuJaak 0 → null)
  const eesmarkideMax = soov.ilmaAllikateta ? 0
    : eesmarkidestOstuks(seis.eesmargid, seis.tana, summa, false, soov.valista).reduce((kokku, rida) => kokku + rida.summa, 0);
  const kuid = jaak => kuuJaak > 0 ? Math.max(Math.ceil(umarda(Math.max(jaak, 0) / kuuJaak)), 1) : null;
  const tulemus = { summa, kohe, kohetehingud, allikad, karped: [], kasutamata, kuud: 0, kuus: 0, tahtaeg: null, ootele: [], puudu: 0,
    kiireim: kuid(summa - vaba - eesmarkideMax), kuustKiireim: kuid(summa - vaba), suurimad: kasutamata <= 0 ? suurimadKulud(seis.kategooriad) : [] };
  const olek = (read, ootele) => read.some(rida => rida.tyyp === "eesmark") || tulemus.karped.length > 0 || ootele.length > 0 ? "kui" : "jouad";

  // "Alustame": kõike kohe või soovitud ajaga kokku ei saa, eesmärk tehakse ikka. Kohe läheb vaba sääst (lisatulu, säästukonto),
  // ülejäänu kuisest ülejäägist kiireima ajaga; ülejääki pole → kuumakseta (puudu = täitub lisatuluga). Teisi eesmärke ega limiite
  // ei puudutata (sellest ei piisaks). soovitud = soovitud kuud (kogumisel), vajalikKuus = mis oleks selle ajaga vaja
  const alustame = (kuuRaha, soovitud) => {
    const jaak = umarda(summa - vaba);
    const kuud = kuuRaha > 0 ? Math.max(Math.ceil(umarda(jaak / kuuRaha)), 1) : 0;
    return { ...tulemus, allikad: allikad.filter(rida => rida.tyyp === "saastud"), karped: [], tulemus: "alusta", olek: "alustame",
      kuud, kuus: kuud > 0 ? kuuSumma(jaak, kuud) : 0, tahtaeg: kuud > 0 ? valmisKuu(seis.tana, kuud) : null, puudu: kuud > 0 ? 0 : jaak,
      soovitud: soovitud || null, vajalikKuus: soovitud ? kuuSumma(jaak, soovitud) : null };
  };

  // 2. Kohe vaja: eesmärgid, selle kuu ülejääk, kärbe; ikka puudu → "Alustame"
  if (soov.kohe) {
    let jaanud = umarda(summa - vaba);
    eesmarkidestOstuks(seis.eesmargid, seis.tana, jaanud, true, soov.valista).forEach(rida => {
      allikad.push(rida);
      jaanud = umarda(jaanud - rida.summa);
    });
    const ylejaak = Math.min(kuuJaak, jaanud);
    if (ylejaak > 0) {
      allikad.push({ tyyp: "ylejaak", summa: umarda(ylejaak) });
      jaanud = umarda(jaanud - ylejaak);
    }
    tulemus.karped = ostuKarped(seis.kategooriad, jaanud);
    jaanud = umarda(jaanud - tulemus.karped.reduce((kokku, rida) => kokku + rida.praegu - rida.uus, 0));
    return jaanud > 0 ? alustame(kuuJaak, null) : { ...tulemus, tulemus: "kohe", olek: olek(allikad, []) };
  }

  // 3. Plaanin (kogumine): kõigepealt kuine ülejääk × kuud, siis vaba sääst (lisatulu, säästukonto), siis ootele pandud eesmärkide
  // sissemaksed × kuud, siis eesmärgid – kes tahab koguda, see kogub kuude kaupa ja säästu ei tühjendata, kui kuudest piisab.
  // Eesmärgid ainult siis, kui nendega jõuab soovitud ajaga; ei jõua → "Alustame" (pikema ajaga või lisatuluga)
  // Kontroll: 300 € 3 kuuga → kuine ülejääk 125 ≥ 100 → 100 € kuus, lisatulu ja Säästukonto puutumata;
  // 500 € 3 kuuga → 125 × 3 = 375 kuudest, 125 lisatulust; 479 € 2 kuuga (säästukonto 0, Lissabon ootele) → 250 kuudest, 180 lisatulust,
  // 49 Lissaboni sissemaksetest → 150 € kuus, Lissabon 60 → 35
  const kuud = Math.round(soov.kuud);
  const ootel = (soov.ootele || [])
    .map(nimi => seis.eesmargid.find(eesmark => eesmark.nimi === nimi && kuinePlaan(eesmark, seis.tana) > 0))
    .filter(Boolean);
  const ootelKuus = ootel.reduce((kokku, eesmark) => kokku + kuinePlaan(eesmark, seis.tana), 0);
  const kuuRaha = kuuJaak + ootelKuus;
  const omastKuudest = Math.min(summa, umarda(kuuJaak * kuud));
  const saast = vabaSaast(umarda(summa - omastKuudest));
  const ootelEesmarkidest = Math.min(umarda(summa - omastKuudest - saast.vaba), umarda(ootelKuus * kuud));
  const kuust = umarda(omastKuudest + ootelEesmarkidest);
  const jaanud = umarda(summa - kuust - saast.vaba);
  const eesmargist = soov.ilmaAllikateta ? [] : eesmarkidestOstuks(seis.eesmargid, seis.tana, jaanud, false, soov.valista);
  if (jaanud > 0 && eesmargist.reduce((kokku, rida) => kokku + rida.summa, 0) < jaanud) {
    return alustame(kuuRaha, kuud);
  }
  const plaaniAllikad = saast.allikad.concat(jaanud > 0 ? eesmargist : []);
  const plaan = { ...tulemus, kohe: saast.kohe, kohetehingud: saast.kohetehingud, allikad: plaaniAllikad };
  if (kuust === 0) {
    return { ...plaan, tulemus: "kohe", olek: olek(plaaniAllikad, []) };
  }

  // Kuumakse; püsivast ülejäägist puudu jääv osa tuleb ootele pandud eesmärkidest (vähem tähtis ees, viimane ainult vajaliku võrra)
  const kuus = kuuSumma(kuust, kuud);
  const tahtaeg = valmisKuu(seis.tana, kuud);
  let ootelt = Math.max(umarda(kuus - kuuJaak), 0);
  const ootele = [];
  ootel.forEach(eesmark => {
    const praegu = kuinePlaan(eesmark, seis.tana);
    const vahem = Math.min(praegu, ootelt);
    if (vahem > 0) {
      ootele.push({ eesmarkId: eesmark.id, nimi: eesmark.nimi, praegu, uus: umarda(praegu - vahem), kuni: tahtaeg });
      ootelt = umarda(ootelt - vahem);
    }
  });
  const vabaJaab = umarda(kasutamata - kuus);
  return { ...plaan, tulemus: "eesmark", olek: olek(plaaniAllikad, ootele), kuud, kuus, tahtaeg, ootele, vabaJaab,
    koguVaba: ootele.length === 0 && kuus >= kasutamata, vahaVaba: ootele.length === 0 && vabaJaab > 0 && kuus >= kasutamata * VABA_HOIATUS };
}
