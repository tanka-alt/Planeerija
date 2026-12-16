// tools.js – Planeerija tööriistad: mudel kutsub neid, et saada numbreid ja reeglikihi soovitusi. Kõik arvutused tulevad
// äpi failidest src/arvutused/ (samad funktsioonid mis äpis, seega on numbrid samad). Planeerija ise ei arvuta.
// kokkuvote = front-endi koondnumbrid: { tana, palgapaev, paevi, sissetulek, pysivSissetulek, pysikulud, kulutatud,
//   lisatulud: [{ tehingId, summa }] (suunamata lisatulu), kategooriad: [{ id, nimi, limiit, kulutatud, kaitstud }],
//   eesmargid: [{ id, nimi, sihtsumma, kogutud, tahtaeg, plaanitudKuus, liikmeid, peatatudKuni, ajutineLisa, ajutineVahendus }],
//   saastud: { kontoId, nimi, jaak } (säästukonto, R8 vaba sääst; võib puududa),
//   soovitused: [{ id, reegel, tekst }] (reeglikihi aktiivsed soovitused R1–R7, front-endis arvutatud),
//   plaanid: [{ id, tyyp, nimi, kirjeldus, (ost: eesmarkId, eesmark, kuud, kuus, ootele) }] (plaanide ajalugu) }
// Muudatusi pakub vestlus ainult reeglikihi tüüpidena: paku_soovitust (R1, R3, R4, R7), kas_saan_osta ja muuda_ostu_plaani (R8),
// loo_eelarve (R9, uus eelarve kategooria) ning paku_tagasivotmist (plaan tagasi)
import { vabaRaha, allesPerioodis, paevarytm, ulePlaani } from "../../src/arvutused/eelarve.js";
import { eesmargiStaatus, kuidTahtajani, vajalikSissemakse, puudu, plaanitudKokku } from "../../src/arvutused/eesmargid.js";
import { ost, ostuSeis, uueKategooriaMoju } from "../../src/arvutused/planeerija.js";
import { kategooriaIkoonid } from "../../src/assets/ikoonid.js";
import { umarda, protsent, vormindaSumma } from "../../src/arvutused/yldine.js";

// Reeglid, millel on muudatus (Kinnita): ülejäänud (R2, R5, R6) on ainult info
const MUUDATUSEGA = ["R1", "R3", "R4", "R7"];

// Tööriistade kirjeldused Geminile (nimed, mida nad teevad, parameetrid)
export const tooriistad = [
  {
    name: "vaata_eelarvet",
    description: "Selle perioodi eelarve: vaba raha, kulutatud, alles, päevi palgapäevani, päevarütm (€ päevas) ja kategooriad (limiit, kulutatud, puutumata, üle plaani).",
    parameters: { type: "object", properties: {} },
  },
  {
    name: "vaata_eesmarke",
    description: "Säästueesmärkide seis: kogutud, sihtsumma, protsent, puudu, tähtaeg, kuid tähtajani, vajalik kuus (kokku), plaanis kuus (kasutaja osa ja kokku) ja staatus (graafikus / veidi_maas / maas / peatatud).",
    parameters: { type: "object", properties: {} },
  },
  {
    name: "vaata_soovitusi",
    description: "Reeglikihi praegused soovitused (R1 limiit ületatud, R2 limiit läheneb, R3 eesmärk graafikust maas, R4 lisatulu suunamata, R5 kõik korras, R6 liiga vähe andmeid, R7 eesmärgi ajutine peatamine): id, reegel ja tekst.",
    parameters: { type: "object", properties: {} },
  },
  {
    name: "paku_soovitust",
    description: "Näita kasutajale ühte reeglikihi soovitust (R1, R3, R4 või R7) eelvaatena Kinnita / Hiljem nuppudega. Kasuta ainult id-d, mille vaata_soovitusi andis.",
    parameters: {
      type: "object",
      properties: { id: { type: "string", description: "Soovituse id, nt \"r1-valjas_soomine\"" } },
      required: ["id"],
    },
  },
  {
    name: "kas_saan_osta",
    description: "Reegel R8 (ost või kogumine millegi jaoks, nt korteri sissemakse): kust tuleb raha ostuks. Kohe vaja: vaba sääst (lisatulu, säästukonto) → tähtajata eesmärgid → isiklikud tähtajaga eesmärgid → selle kuu ülejääk → limiitide kärbe. Plaanin N kuuga: vaba sääst → kuine ülejääk × kuud → eesmärgid. Tulemus kohe / eesmark (kaart Kinnita) / puudu / pikem_aeg (kaart, kinnitada ei saa) / kusi_aega (küsi, millal vaja) / vale_summa ning valmis lause ja nupud. Puuduvad väärtused (summa, nimi, kuud, kohe) võetakse sama vestluse eelmisest ostust.",
    parameters: {
      type: "object",
      properties: {
        summa: { type: "number", description: "Ostu summa eurodes, nt 479 (kui kasutaja seda nüüd ei korranud, jäta tühjaks)" },
        nimi: { type: "string", description: "Mida ostetakse, üks-kaks sõna suure algustähega nimetavas käändes, nt \"Pesumasin\", \"Telefon\". Anna alati, kui kasutaja asja nimetas." },
        kohe: { type: "boolean", description: "true, kui asi on vaja kohe (\"kohe\", \"täna\", \"katki\", \"läks rikki\", \"ei saa oodata\" jms)" },
        kuud: { type: "number", description: "Mitme kuu pärast / mitme kuuga kasutaja tahab osta (ainult kui ta seda ütles või valis nupust)" },
        ootele: { type: "array", items: { type: "string" }, description: "Eesmärkide nimed, mille sissemaksed kasutaja lubas ootele panna (külmutada), vähem tähtis ees" },
        valista: { type: "array", items: { type: "string" }, description: "Eesmärkide nimed, millest kasutaja ei taha raha võtta (\"ära puutu Puhvrifondi\")" },
        eesmarkideta: { type: "boolean", description: "true, kui kasutaja ei taha ühestki eesmärgist raha võtta" },
      },
    },
  },
  {
    name: "loo_eelarve",
    description: "Reegel R9: uus eelarve kategooria (kulude liik, nt Ravi, Trenn) kasutaja soovil („tee eelarve ravile, 200 € kuus“, „lisa kategooria trenn“). Kasutaja näeb kaarti: nimi, limiit või limiteerimata, kasutamata raha enne ja pärast, hoiatus, kui limiidid läheksid üle vaba raha; ta kinnitab või muudab kaardil. Tulemus annab valmis lause ja nupud. Kui limiiti pole öeldud, küsib tööriist seda ise.",
    parameters: {
      type: "object",
      properties: {
        nimi: { type: "string", description: "Kategooria nimi kasutaja sõnadest, üks-kaks sõna suure algustähega nimetavas käändes. Jäta tühjaks, kui kasutaja vastab ainult limiidiga (tööriist mäletab nime) või nime pole öeldud. Ära mõtle nime välja." },
        limiit: { type: "number", description: "Limiit eurodes kuus (perioodis), kui kasutaja selle ütles" },
        limiteerimata: { type: "boolean", description: "true, kui kasutaja ei taha limiiti („ilma limiidita“, „lihtsalt jälgimiseks“)" },
        ikoon: { type: "string", description: "Sobivaim ikoon nimekirjast: " + kategooriaIkoonid.join(", ") + ". Nt ravi, apteek → tervis; trenn, jõusaal → sport; koer, kass, lemmikloom → lemmikloomad; kool, kursus → haridus; kingid → kingitus. Kui ükski ei sobi: kviitung." },
      },
      required: ["ikoon"],
    },
  },
  {
    name: "vaata_plaane",
    description: "Kasutaja kinnitatud plaanid (plaanide ajalugu): id, tüüp, nimi, kirjeldus; ostu-eesmärgi plaanil (tyyp ost) ka kuud, kuumakse ja nupud muutmiseks.",
    parameters: { type: "object", properties: {} },
  },
  {
    name: "muuda_ostu_plaani",
    description: "Muuda ostu-eesmärgi plaani (tyyp ost): uus kuude arv ja/või eesmärgid, mida ootele panna. Kasutaja näeb kaarti Kinnita. Tulemus nagu kas_saan_osta.",
    parameters: {
      type: "object",
      properties: {
        plaanId: { type: "number", description: "Plaani id vaata_plaane tulemusest" },
        kuud: { type: "number", description: "Uus kuude arv" },
        ootele: { type: "array", items: { type: "string" }, description: "Eesmärkide nimed, mida kasutaja lubas ootele panna (vähem tähtis ees)" },
      },
      required: ["plaanId", "kuud"],
    },
  },
  {
    name: "paku_tagasivotmist",
    description: "Näita kasutajale kaarti, millega ta saab plaani tagasi võtta (endised summad taastatakse). Kasuta plaanide puhul, mida muuda_ostu_plaani ei muuda, või kui kasutaja tahab plaani tagasi võtta.",
    parameters: {
      type: "object",
      properties: { plaanId: { type: "number", description: "Plaani id vaata_plaane tulemusest" } },
      required: ["plaanId"],
    },
  },
];

// Perioodi numbrid koondnumbritest (äpi valemid: vaba raha = sissetulek − püsikulud, alles = vaba raha − kulutatud)
function perioodiNumbrid(kokkuvote) {
  const vaba = vabaRaha(kokkuvote.sissetulek, kokkuvote.pysikulud);
  const alles = allesPerioodis(vaba, kokkuvote.kulutatud);
  return { vaba, alles, paevi: kokkuvote.paevi };
}

function vaata_eelarvet(_args, kokkuvote) {
  const { vaba, alles, paevi } = perioodiNumbrid(kokkuvote);
  return {
    palgapaev: kokkuvote.palgapaev,
    vabaRaha: vaba,
    kulutatud: kokkuvote.kulutatud,
    alles,
    paeviPalgapaevani: paevi,
    euroPaevas: Math.round(paevarytm(alles, paevi)),
    kategooriad: kokkuvote.kategooriad.map(kategooria => ({
      nimi: kategooria.nimi,
      limiit: typeof kategooria.limiit === "number" ? kategooria.limiit : "limiteerimata",
      kulutatud: kategooria.kulutatud,
      puutumata: typeof kategooria.limiit === "number" ? Math.max(umarda(kategooria.limiit - kategooria.kulutatud), 0) : null,
      ulePlaani: ulePlaani(kategooria.kulutatud, kategooria.limiit),
      kaitstud: kategooria.kaitstud,
    })),
  };
}

function vaata_eesmarke(_args, kokkuvote) {
  return kokkuvote.eesmargid.map(eesmark => {
    // Staatuse arvutus vajab liikmete nimekirja ainult pikkuse jaoks (nimesid serverisse ei saadeta)
    const taielik = { ...eesmark, liikmed: new Array(eesmark.liikmeid || 0).fill({}) };
    const kuid = eesmark.tahtaeg ? kuidTahtajani(kokkuvote.tana, eesmark.tahtaeg) : null;
    return {
      nimi: eesmark.nimi,
      kogutud: eesmark.kogutud,
      sihtsumma: eesmark.sihtsumma,
      protsent: Math.round(protsent(eesmark.kogutud, eesmark.sihtsumma)),
      puudu: puudu(eesmark.sihtsumma, eesmark.kogutud),
      tahtaeg: eesmark.tahtaeg,
      kuidTahtajani: kuid,
      vajalikKuus: eesmark.tahtaeg ? Math.ceil(vajalikSissemakse(eesmark.sihtsumma, eesmark.kogutud, kuid)) : null,
      plaanisKuusSinuOsa: eesmark.plaanitudKuus,
      plaanisKuusKokku: plaanitudKokku(taielik, kokkuvote.tana),
      liikmeid: eesmark.liikmeid,
      staatus: eesmargiStaatus(taielik, kokkuvote.tana),
    };
  });
}

function vaata_soovitusi(_args, kokkuvote) {
  return (kokkuvote.soovitused || []).map(soovitus => ({ ...soovitus, saabKinnitada: MUUDATUSEGA.includes(soovitus.reegel) }));
}

// Reeglikihi soovitus vestlusesse: front-end leiab selle id järgi oma aktiivsetest soovitustest ja näitab eelvaadet
function paku_soovitust(args, kokkuvote, lisad) {
  const soovitus = (kokkuvote.soovitused || []).find(el => el.id === args.id);
  if (!soovitus) {
    return { viga: "Sellist soovitust praegu pole." };
  }
  if (!MUUDATUSEGA.includes(soovitus.reegel)) {
    return { viga: "Sellel soovitusel pole muudatust, mida kinnitada." };
  }
  lisad.muudatus = { tyyp: "soovitus", id: soovitus.id };
  return { ok: true, markus: "Kasutaja näeb soovituse kaarti koos tekstiga ja Kinnita nupuga. Ära korda soovituse teksti, kirjuta üks lühike lause." };
}

// Kuu nimi tähtajast: "2026-10-01" → "oktoobriks 2026"
const KUUD = ["jaanuariks", "veebruariks", "märtsiks", "aprilliks", "maiks", "juuniks", "juuliks", "augustiks", "septembriks", "oktoobriks",
  "novembriks", "detsembriks"];
function kuuks(tahtaeg) {
  return KUUD[Number(tahtaeg.slice(5, 7)) - 1] + " " + tahtaeg.slice(0, 4);
}

// Summa eesti kujul ("300 €")
function euro(arv) {
  return vormindaSumma(arv, "et");
}

// Kui vabaks jääb vähe või raha jääb puudu: nupp avab Eelarve, kus limiite muuta
const LIMIIDID_NUPP = "Vaata limiite";

// "1 kuu" / "7 kuud"
function kuud(arv) {
  return arv + (arv === 1 ? " kuu" : " kuud");
}

// Loetelu: "a", "a ja b", "a, b ja c"
function loetelu(osad) {
  return osad.length > 1 ? osad.slice(0, -1).join(", ") + " ja " + osad[osad.length - 1] : osad[0] || "";
}

// Kust raha tuleb: "lisatulust 180 €, kontolt Säästukonto 299 € ja eesmärgist Uus diivan 620 € (Uus diivan lükkub +7 kuud)"
function allikadLause(r) {
  const s = euro;
  const osad = r.kohe > 0 ? ["lisatulust " + s(r.kohe)] : [];
  r.allikad.forEach(rida => {
    if (rida.tyyp === "saastud") {
      osad.push("kontolt " + rida.nimi + " " + s(rida.summa));
    } else if (rida.tyyp === "ylejaak") {
      osad.push("selle kuu ülejäägist " + s(rida.summa));
    } else {
      osad.push("eesmärgist " + rida.nimi + " " + s(rida.summa)
        + (rida.nihe ? " (" + rida.nimi + " lükkub +" + kuud(rida.nihe) + ")" : rida.nihe === null ? " (selle tähtaeg on ohus)" : ""));
    }
  });
  if (r.karped.length > 0) {
    osad.push("selle perioodi limiitide kärpest " + loetelu(r.karped.map(rida => rida.nimi + " " + s(rida.praegu - rida.uus))));
  }
  return loetelu(osad);
}

// R8 vastuse lause ja nupud (PlaneerijaReeglid.md mallid), et numbrid ja nende järjekord oleksid alati täpsed.
// muudetav = muudetava plaani { kuus } (muuda_ostu_plaani) või null (uus ost)
function ostuLause(nimi, r, muudetav) {
  const s = euro;
  if (r.tulemus === "vale_summa") {
    return { lause: "Palun kirjuta ostu summa positiivse arvuna, näiteks 300 €.", nupud: [] };
  }
  if (r.tulemus === "kusi_aega") {
    return { lause: "Millal sul seda vaja on: kohe või saad mõne kuu oodata?", nupud: ["Kohe", "3 kuu pärast", "6 kuu pärast"] };
  }
  // Kulud ületavad püsivat tulu: suurimad kulukategooriad
  const suurimad = r.suurimad.length > 0
    ? " Sinu kulud ja sissemaksed on praegu suuremad kui püsiv tulu. Suurimad kulud: " + loetelu(r.suurimad.map(k => k.nimi + " " + s(k.summa))) + "."
    : "";
  // Alternatiivid, kui pakkumine võtab eesmärkidest: kogumine ainult vabast säästust ja kuisest ülejäägist või esimene eesmärk välja
  const eesmargist = r.allikad.find(rida => rida.tyyp === "eesmark");
  const puutumata = (r.olek === "kui" && r.kuustKiireim && r.kuustKiireim !== r.kuud ? [r.kuustKiireim + " kuuga, eesmärke puutumata"] : [])
    .concat(eesmargist ? ["Ära võta eesmärgist " + eesmargist.nimi] : []);
  if (r.tulemus === "kohe") {
    return { lause: "Saad selle kohe osta: raha tuleb " + allikadLause(r) + ". Teen eesmärgi „" + nimi + "“ ja kannan raha sinna kohe." + suurimad,
      nupud: puutumata };
  }
  // "Alustame": kõike kohe või soovitud ajaga kokku ei saa – eesmärk tehakse ikka, ausalt kui palju oleks vaja, lisatulu võimalus
  if (r.tulemus === "alusta") {
    const algus = r.soovitud
      ? r.soovitud + " kuuga ei jõua: selleks oleks vaja " + s(r.vajalikKuus) + " kuus, aga püsivast vabast rahast jääb " + s(Math.max(r.kasutamata, 0)) + " kuus."
      : "Kogu summat kohe kokku ei saa.";
    const kohe = allikadLause(r);
    const jaak = umarda(r.summa - r.kohe - r.allikad.reduce((summa, rida) => summa + rida.summa, 0));
    const edasi = r.kuus > 0
      ? (kohe ? " Ülejäänud " : " ") + s(jaak) + " kogud " + r.kuud + " kuuga, " + s(r.kuus) + " kuus, nii on raha koos " + kuuks(r.tahtaeg) + "."
      : (kohe ? " Ülejäänud " : " ") + s(jaak) + " täitub lisatuluga.";
    return { lause: algus + " Alustame: teen eesmärgi „" + nimi + "“ (" + s(r.summa) + ")." + (kohe ? " Kohe läheb sinna " + kohe + "." : "") + edasi
        + " Kui saad lisatulu, suuna see eesmärgile, siis jõuad kiiremini. Tuletan seda meelde, kui lisatulu laekub." + suurimad,
      nupud: [LIMIIDID_NUPP] };
  }
  // "eesmark": kohe minev raha, ülejäänu kuumaksetega, ootel eesmärgid, kuumakse ja püsiv vaba raha
  const ootel = r.ootele.map(rida => rida.uus === 0
    ? "eesmärgi " + rida.nimi + " sissemaksed ootel"
    : "eesmärgi " + rida.nimi + " sissemakse " + s(rida.uus) + " kuus (praegu " + s(rida.praegu) + ")");
  const ootelLause = ootel.length > 0 ? " Kuni selleni on " + loetelu(ootel) + "." : "";
  const pysiv = r.koguVaba
    ? " Kuumakse võtab kogu sinu püsiva vaba raha (" + s(r.kasutamata) + " kuus), teistele eesmärkidele ei jääks midagi."
    : r.vahaVaba
      ? " Kuumakse mahub sinu püsivasse vabasse rahasse (" + s(r.kasutamata) + " kuus), aga vabaks jääks ainult " + s(r.vabaJaab)
        + " kuus. Kas tahad mõnda limiiti vähendada või koguda pikema ajaga?"
      : " Kuumakse mahub sinu püsivasse vabasse rahasse" + (r.ootele.length === 0 ? " (" + s(r.kasutamata) + " kuus)" : "")
        + ", nii jõuad seda ka järgmistel kuudel maksta.";
  const kohe = allikadLause(r);
  const kuust = umarda(r.summa - r.kohe - r.allikad.reduce((summa, rida) => summa + rida.summa, 0));
  if (muudetav) {
    return { lause: "Muudame plaani: eesmärgi „" + nimi + "“ ülejäänud " + s(kuust) + " kogud " + r.kuud + " kuuga, " + s(r.kuus) + " kuus (praegu "
      + s(muudetav.kuus) + "), nii on raha koos " + kuuks(r.tahtaeg) + "." + ootelLause + pysiv, nupud: [] };
  }
  return { lause: "Teen sellest eesmärgi „" + nimi + "“ (" + s(r.summa) + ")." + (kohe ? " Kohe läheb sinna " + kohe + "." : "")
      + (kohe ? " Ülejäänud " : " ") + s(kuust) + " kogud " + r.kuud + " kuuga, " + s(r.kuus) + " kuus, nii on raha koos " + kuuks(r.tahtaeg) + "."
      + ootelLause + pysiv + suurimad,
    nupud: puutumata.concat(r.vahaVaba || r.koguVaba ? [(r.kuud + 1) + " kuuga", LIMIIDID_NUPP] : []).slice(0, 3) };
}

// Front-endi muudatus: R8 kaart (olek, read, Kinnita / Kärbi; "alusta" samuti kinnitatav). lingid = [{ nupp, aadress }]:
// need kiirvastuse nupud avavad front-endis aadressi (teised nupud saadavad teksti)
function ostuMuudatus(nimi, r, lisa) {
  if (r.tulemus === "vale_summa" || r.tulemus === "kusi_aega") {
    return null;
  }
  return { tyyp: "ost", tulemus: r.tulemus, olek: r.olek, nimi, summa: r.summa, kohe: r.kohe, kohetehingud: r.kohetehingud, allikad: r.allikad,
    karped: r.karped, kuud: r.kuud, kuus: r.kuus, tahtaeg: r.tahtaeg, ootele: r.ootele, kasutamata: r.kasutamata, puudu: r.puudu, kiireim: r.kiireim, soovitud: r.soovitud || null, vajalikKuus: r.vajalikKuus || null,
    vabaJaab: r.vahaVaba ? r.vabaJaab : null, lingid: [{ nupp: LIMIIDID_NUPP, aadress: "/eelarve" }], ...lisa };
}

// R8: ost() failist arvutused/planeerija.js. lause = valmis vastus (mudel kasutab seda sõna-sõnalt), nupud = NUPUD rida.
// Mida mudel seekord ei andnud (summa, nimi, aeg, ootele, välja jäetud eesmärgid), võetakse sama vestluse eelmisest ostust
// (lisad.viimaneOst, agent.js): "Ei, mul on kohe vaja" või "Ära puutu Puhvrifondi" jätkab sama ostuga
function kas_saan_osta(args, kokkuvote, lisad) {
  // Teine asi (uus nimi) ei võta eelmise ostu summat ega aega
  const viimane = lisad.viimaneOst || {};
  const uusAsi = Boolean(args.nimi && viimane.nimi && args.nimi.trim().toLowerCase() !== viimane.nimi.toLowerCase());
  const eelmine = uusAsi ? {} : viimane;
  const summa = Number(args.summa) || eelmine.summa || 0;
  const sama = !eelmine.summa || eelmine.summa === summa;
  const kohe = args.kohe === true || (!args.kuud && args.kohe !== false && sama && eelmine.kohe === true);
  const valista = args.eesmarkideta ? kokkuvote.eesmargid.map(eesmark => eesmark.nimi)
    : (sama ? eelmine.valista || [] : []).concat(args.valista || []);
  const soov = { summa, kohe, kuud: kohe ? 0 : Number(args.kuud) || (sama ? eelmine.kuud : 0),
    ootele: args.ootele || (sama ? eelmine.ootele || [] : []), valista };
  const nimi = (args.nimi || "").trim() || (sama && eelmine.nimi) || "Ost " + euro(summa);
  lisad.ost = { ...soov, nimi: (args.nimi || "").trim() || (sama && eelmine.nimi) || "" };
  // Summat pole veel öeldud: täpsustav küsimus (nimi ja kiirus jäävad meelde)
  if (!summa) {
    return { lause: "Kui suur summa sul selleks vaja on? Kirjuta see eurodes, näiteks 479 €.", nupud: [], tulemus: "kusi_summat" };
  }
  const r = ost(soov, ostuSeis(kokkuvote, kokkuvote.eesmargid, kokkuvote.lisatulud || [], kokkuvote.saastud));
  const vastus = ostuLause(nimi, r, null);

  // Sama pakkumist kaks korda järjest ei saadeta: selgitus ja teised valikud (kaart on juba ekraanil)
  lisad.ost.voti = JSON.stringify([r.tulemus, r.allikad, r.karped, r.kuud, r.kuus, r.ootele]);
  if (sama && eelmine.voti === lisad.ost.voti) {
    const lyhem = !kohe && r.kuud > 1 ? [(r.kuud - 1) + " kuuga"] : [];
    const valikud = lyhem.concat(vastus.nupud);
    const lause = kohe && args.ootele
      ? "Külmutamine aitab ainult siis, kui kogud raha kuude jooksul: kohe ostuks see raha juurde ei too."
      : args.ootele
        ? "Külmutamist pole vaja: kuumakse mahub juba sinu püsivasse vabasse rahasse. Külmutamine aitab, kui tahad raha kiiremini koos."
        : "Nende valikutega jääb pakkumine samaks.";
    return { lause: lause + (valikud.length > 0 ? " Vali allpool teine võimalus." : ""), nupud: valikud.length > 0 ? valikud : ["3 kuu pärast", "6 kuu pärast"],
      tulemus: "sama_pakkumine" };
  }
  // soov läheb kaasa, et äpi plaani leht saaks teisi variante arvutada
  const muudatus = ostuMuudatus(nimi, r, { soov: { ...soov, nimi } });
  if (muudatus) {
    lisad.muudatus = muudatus;
  }
  return { ...vastus, tulemus: r.tulemus, olek: r.olek, nimi, kohe, kuud: r.kuud, kuus: r.kuus, puudu: r.puudu, kiireim: r.kiireim };
}

// Plaanide ajalugu; ostu-eesmärgi plaanil nupud muutmiseks (kuu võrra kiiremini / aeglasemalt, tagasi)
function vaata_plaane(_args, kokkuvote) {
  return (kokkuvote.plaanid || []).map(plaan => {
    if (plaan.tyyp !== "ost") {
      return { ...plaan, muudetav: false, juhis: "Seda plaani ümber ei arvutata. Kui kasutaja tahab seda muuta, kutsu kohe paku_tagasivotmist selle id-ga." };
    }
    const nupud = plaan.kuud > 1 ? [(plaan.kuud - 1) + " kuuga"] : [];
    return { ...plaan, muudetav: plaan.kuud > 0, nupud: plaan.kuud > 0 ? nupud.concat((plaan.kuud + 1) + " kuuga", "Võta plaan tagasi") : ["Võta plaan tagasi"] };
  });
}

// R8 plaani muutmine: sama eesmärgi ülejäänud summa (sihtsumma − kogutud) uue ajaga. Arvutuses pole selle eesmärgi enda kuumakset
// ega plaani ootele pandud eesmärkide ootel olekut (need taastatakse ja pannakse uuesti ootele), lisatulu enam ei kasutata
function muuda_ostu_plaani(args, kokkuvote, lisad) {
  const plaan = (kokkuvote.plaanid || []).find(el => el.id === Number(args.plaanId) && el.tyyp === "ost");
  const eesmark = plaan ? kokkuvote.eesmargid.find(el => el.id === plaan.eesmarkId) : null;
  if (!plaan || !eesmark) {
    return { viga: "Sellist ostu-eesmärgi plaani pole. Teiste plaanide puhul paku tagasivõtmist (paku_tagasivotmist)." };
  }
  const ootel = plaan.ootele.map(rida => rida.eesmarkId);
  const eesmargid = kokkuvote.eesmargid
    .filter(el => el.id !== eesmark.id)
    .map(el => ootel.includes(el.id) ? { ...el, peatatudKuni: null, ajutineVahendus: null } : el);
  const jaak = umarda(eesmark.sihtsumma - eesmark.kogutud);
  const r = ost({ summa: jaak, kuud: Number(args.kuud) || 0, ootele: args.ootele || [], ilmaAllikateta: true }, ostuSeis(kokkuvote, eesmargid, [], null));
  const muudatus = ostuMuudatus(eesmark.nimi, r, { plaanId: plaan.id, praeguKuus: plaan.kuus });
  if (muudatus) {
    lisad.muudatus = muudatus;
  }
  return { ...ostuLause(eesmark.nimi, r, plaan), tulemus: r.tulemus, olek: r.olek, kuud: r.kuud, kuus: r.kuus, kiireim: r.kiireim };
}

// Plaani tagasivõtmise kaart vestlusesse (front-end leiab plaani id järgi)
function paku_tagasivotmist(args, kokkuvote, lisad) {
  const plaan = (kokkuvote.plaanid || []).find(el => el.id === Number(args.plaanId));
  if (!plaan) {
    return { viga: "Sellist plaani pole." };
  }
  lisad.muudatus = { tyyp: "tagasi", plaanId: plaan.id };
  return { ok: true, markus: "Kasutaja näeb kaarti „Võta tagasi“. Kirjuta üks lühike lause." };
}

// R9 uus eelarve kategooria vestlusest: mõju kasutamata rahale püsivast tulust (uueKategooriaMoju, sama arvutus vestluse "Muuda" järel).
// Sama nimega kategooria on juba olemas → ainult lause; limiit puudub → küsib limiiti (või limiteerimata) ja jätab nime meelde
// (lisad.eelarve, agent.js), järgmine vastus saab nime sealt. Nimi puudub ka mälus → küsib nime (mudel ei mõtle seda välja). Muidu kaart
// Kontroll (Kertu): Ravi 200 € → kasutamata 165 → −35, hoiatus eesmärkide kohta; Ravi 400 € → −235, üle vaba raha;
//   Ravi 100 € → 65, hoiatust pole; limiteerimata → kasutamata jääb 165
function loo_eelarve(args, kokkuvote, lisad) {
  const nimi = String(args.nimi || lisad.viimaneEelarve || "").trim();
  if (nimi === "") {
    return { lause: "Mis nimega eelarve kategooria teen?", nupud: [] };
  }
  const olemas = kokkuvote.kategooriad.find(kategooria => kategooria.nimi.toLowerCase() === nimi.toLowerCase());
  if (olemas) {
    const limiidiTekst = typeof olemas.limiit === "number" ? " (limiit " + euro(olemas.limiit) + ")" : " (limiteerimata)";
    return { lause: "Eelarve kategooria " + olemas.nimi + " on juba olemas" + limiidiTekst + ". Selle limiiti saad muuta kategooria lehel.", nupud: [] };
  }
  const limiit = args.limiteerimata ? null : Number(args.limiit) > 0 ? umarda(Number(args.limiit)) : undefined;
  if (limiit === undefined) {
    lisad.eelarve = nimi;
    return { lause: "Kui suur limiit kuus tuleb kategooriale " + nimi + "? Võid jätta ka limiteerimata, siis jälgid ainult kulusid.", nupud: ["Ilma limiidita"] };
  }

  const vaba = vabaRaha(kokkuvote.pysivSissetulek, kokkuvote.pysikulud);
  const moju = uueKategooriaMoju(vaba, kokkuvote.kategooriad, kokkuvote.eesmargid, kokkuvote.tana, limiit);
  const ikoon = kategooriaIkoonid.includes(args.ikoon) ? args.ikoon : "kviitung";
  lisad.eelarve = "";
  lisad.muudatus = { tyyp: "eelarve", nimi, ikoon, limiit, ...moju };

  const lause = limiit === null
    ? "Teen eelarve kategooria " + nimi + " ilma limiidita: kulud on näha, aga limiiti pole. Kasutamata raha jääb " + euro(moju.kasutamata.praegu) + "."
    : "Teen eelarve kategooria " + nimi + " limiidiga " + euro(limiit) + " kuus. Kasutamata raha muutub " + euro(moju.kasutamata.praegu) + " → "
      + euro(moju.kasutamata.uus) + "."
      + (moju.uleVaba ? " Limiidid kokku läheksid üle vaba raha, seega tuleks hiljem mõnest kategooriast kärpida." : "")
      + (moju.eesmarkidest ? " Siis ei jätku kogu raha eesmärkide kuisteks sissemakseteks." : "");
  return { lause, nupud: [], markus: "Kasutaja näeb kaarti (Kinnita / Muuda). Vastus on täpselt see lause." };
}

const tooriistadeFunktsioonid = { vaata_eelarvet, vaata_eesmarke, vaata_soovitusi, paku_soovitust, kas_saan_osta, loo_eelarve, vaata_plaane, muuda_ostu_plaani, paku_tagasivotmist };

// Käivitab tööriista nime järgi; lisad = { muudatus } vastusega front-endi
export function kaivitaTooriist(nimi, args, kokkuvote, lisad) {
  const funktsioon = tooriistadeFunktsioonid[nimi];
  if (!funktsioon) {
    throw new Error("Tundmatu tööriist: " + nimi);
  }
  return funktsioon(args ?? {}, kokkuvote, lisad);
}
