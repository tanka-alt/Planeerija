// tools.js – Planeerija tööriistad: mudel kutsub neid, et saada numbreid ja reeglikihi soovitusi. Kõik arvutused tulevad
// äpi failidest src/arvutused/ (samad funktsioonid mis äpis, seega on numbrid samad). Planeerija ise ei arvuta.
// kokkuvote = front-endi koondnumbrid: { tana, palgapaev, paevi, sissetulek, pysivSissetulek, pysikulud, kulutatud,
//   lisatulud: [{ tehingId, summa }] (suunamata lisatulu), kategooriad: [{ id, nimi, limiit, kulutatud, kaitstud }],
//   eesmargid: [{ id, nimi, sihtsumma, kogutud, tahtaeg, plaanitudKuus, liikmeid, peatatudKuni, ajutineLisa, ajutineVahendus }],
//   soovitused: [{ id, reegel, tekst }] (reeglikihi aktiivsed soovitused R1–R7, front-endis arvutatud),
//   plaanid: [{ id, tyyp, nimi, kirjeldus, (ost: eesmarkId, eesmark, kuud, kuus, ootele) }] (plaanide ajalugu) }
// Muudatusi pakub vestlus ainult reeglikihi tüüpidena: paku_soovitust (R1, R3, R4, R7), kas_saan_osta ja muuda_ostu_plaani (R8)
// ning paku_tagasivotmist (plaan tagasi)
import { vabaRaha, allesPerioodis, paevarytm, ulePlaani } from "../../src/arvutused/eelarve.js";
import { eesmargiStaatus, kuidTahtajani, vajalikSissemakse, puudu, plaanitudKokku } from "../../src/arvutused/eesmargid.js";
import { ost } from "../../src/arvutused/planeerija.js";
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
    description: "Reegel R8 (ost): ostust saab eesmärk, mille kuumakse mahub püsivasse vabasse rahasse (suunamata lisatulu läheb kohe sinna). Tulemus eesmark / kohe (kasutaja näeb kaarti Kinnita) / kogu_vaba (suur ost võtaks kogu vaba raha: kaarti pole, nupp avab Auto voo) / kusi_prioriteeti (küsi, mida ootele panna) / ei_jatku_ajaga / pole_vaba / vale_summa ning valmis lause ja nupud.",
    parameters: {
      type: "object",
      properties: {
        summa: { type: "number", description: "Ostu summa eurodes, nt 300" },
        nimi: { type: "string", description: "Mida ostetakse, üks-kaks sõna suure algustähega, nt \"Telefon\" (kui ei öeldud, jäta tühjaks)" },
        kuud: { type: "number", description: "Mitme kuuga kasutaja tahab osta (ainult kui ta seda ütles või valis nupust)" },
        ootele: { type: "array", items: { type: "string" }, description: "Eesmärkide nimed, mida kasutaja lubas ootele panna (vähem tähtis ees)" },
      },
      required: ["summa"],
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
      limiit: kategooria.limiit,
      kulutatud: kategooria.kulutatud,
      puutumata: Math.max(umarda(kategooria.limiit - kategooria.kulutatud), 0),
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

// Nupud pärast eesmärgi pakkumist (kaardil on Kinnita juba olemas, seega järgmised küsimused)
const EDASI_NUPUD = ["Kuidas mu eesmärgid graafikus on?", "Palju ma päevas kulutada võin?"];

// Suure ostu ("kogu_vaba") nupp: front-end avab sellega Auto voo ostu summaga (muudatus tyyp "voog")
const AUTO_NUPP = "Tee sellest eesmärk";

// Kui vabaks jääb vähe (vahaVaba): nupp avab Eelarve, kus limiite muuta
const LIMIIDID_NUPP = "Vaata limiite";

// R8 vastuse lause ja nupud (PlaneerijaReeglid.md mallid), et numbrid ja nende järjekord oleksid alati täpsed.
// muudetav = muudetava plaani { kuus } (muuda_ostu_plaani) või null (uus ost)
function ostuLause(nimi, r, muudetav) {
  const s = euro;
  const ootel = r.ootele.map(rida => rida.uus === 0
    ? "eesmärgi " + rida.nimi + " sissemaksed ootel"
    : "eesmärgi " + rida.nimi + " sissemakse " + s(rida.uus) + " kuus (praegu " + s(rida.praegu) + ")");
  const ootelLause = ootel.length > 0 ? " Kuni selleni on " + ootel.join(" ja ") + "." : "";
  const pysiv = r.vahaVaba
    ? " Kuumakse mahub sinu püsivasse vabasse rahasse (" + s(r.kasutamata) + " kuus), aga vabaks jääks ainult " + s(r.vabaJaab)
      + " kuus. Kas tahad mõnda limiiti vähendada või koguda pikema ajaga?"
    : " Kuumakse mahub sinu püsivasse vabasse rahasse" + (r.ootele.length === 0 ? " (" + s(r.kasutamata) + " kuus)" : "")
      + ", nii jõuad seda ka järgmistel kuudel maksta.";
  const kohe = r.kohe > 0 ? "Lisatulust läheb kohe " + s(r.kohe) + ". " : "";

  if (r.tulemus === "vale_summa") {
    return { lause: "Palun kirjuta ostu summa positiivse arvuna, näiteks 300 €.", nupud: ["Kas saan lubada 300 € ostu?"] };
  }
  if (r.tulemus === "kohe") {
    return { lause: "Lisatulust saadud raha katab kogu ostu: teen eesmärgi „" + nimi + "“ ja kannan sinna kohe " + s(r.kohe) + ". Igakuist makset pole vaja.", nupud: EDASI_NUPUD };
  }
  const koguVaba = r.tulemus === "kogu_vaba" ? " Siis ei jääks midagi teistele eesmärkidele." : "";
  if ((r.tulemus === "eesmark" || r.tulemus === "kogu_vaba") && muudetav) {
    return { lause: "Muudame plaani: eesmärgi „" + nimi + "“ ülejäänud " + s(r.jaak) + " kogud " + r.kuud + " kuuga, " + s(r.kuus) + " kuus (praegu "
      + s(muudetav.kuus) + "), nii on raha koos " + kuuks(r.tahtaeg) + "." + ootelLause + koguVaba + pysiv, nupud: EDASI_NUPUD };
  }
  if (r.tulemus === "kogu_vaba") {
    return { lause: kohe + (r.kohe > 0 ? "Ülejäänud " : "") + s(r.jaak) + " kogud " + r.kuud + " kuuga, " + s(r.kuus) + " kuus, nii on raha koos "
      + kuuks(r.tahtaeg) + "." + koguVaba, nupud: [AUTO_NUPP, EDASI_NUPUD[0]] };
  }
  if (r.tulemus === "eesmark") {
    return { lause: "Teen sellest eesmärgi „" + nimi + "“ (" + s(r.summa) + "). " + kohe + (r.kohe > 0 ? "Ülejäänud " : "") + s(r.jaak) + " kogud "
      + r.kuud + " kuuga, " + s(r.kuus) + " kuus, nii on raha koos " + kuuks(r.tahtaeg) + "." + ootelLause + pysiv,
      nupud: r.vahaVaba ? [LIMIIDID_NUPP, (r.kuud + 1) + " kuuga", EDASI_NUPUD[0]] : EDASI_NUPUD };
  }
  const ilmaOoteta = r.kiireim ? [r.kiireim + " kuuga, ilma ooteta"] : [];
  if (r.tulemus === "kusi_prioriteeti") {
    const algus = r.kuud > 0 && r.kasutamata > 0
      ? kohe + (r.kohe > 0 ? "Ülejäänud " : "") + s(r.jaak) + " " + r.kuud + " kuuga tähendaks " + s(r.kuus) + " kuus, aga püsivast vabast rahast jääb " + s(r.kasutamata) + " kuus."
      : kohe + "Püsivast vabast rahast ei jää praegu iga kuu midagi üle.";
    return {
      lause: algus + " Kas mõne eesmärgi võiks selleks ajaks ootele panna?" + (r.kiireim ? " Ilma selleta kulub " + r.kiireim + " kuud." : ""),
      nupud: r.kandidaadid.slice(0, 2).map(k => k.nimi).concat(ilmaOoteta.length > 0 ? ilmaOoteta : ["Ei ühtegi"])
    };
  }
  if (r.tulemus === "ei_jatku_ajaga") {
    const ootega = r.kiireimOotega ? [r.kiireimOotega + " kuuga, eesmärgid ootel"] : [];
    const algus = r.kiireimOotega
      ? "Ka siis jääks " + r.kuud + " kuuga puudu " + s(r.puudu) + " kuus. Nende eesmärkide ootele panemisega kulub " + r.kiireimOotega + " kuud."
      : s(r.jaak) + " " + r.kuud + " kuuga tähendaks " + s(r.kuus) + " kuus, aga püsivast vabast rahast jääb " + s(Math.max(r.kasutamata, 0)) + " kuus.";
    return { lause: algus + (r.kiireim ? " Ilma ootele panemata kulub " + r.kiireim + " kuud." : ""), nupud: ootega.concat(ilmaOoteta) };
  }
  return {
    lause: "Praegu ei jää sul püsivast vabast rahast iga kuu midagi üle ja eesmärkidel pole sissemakseid, mida ootele panna. Vaata enne eelarve kategooriad üle: kui mõnest limiidist jääb raha üle, saame ostu planeerida.",
    nupud: EDASI_NUPUD
  };
}

// Seis ostu arvutuseks: püsiv vaba raha (ainult ette arvestatud tulu − püsikulud), kategooriad, eesmärgid, suunamata lisatulud
function ostuSeis(kokkuvote, eesmargid, lisatulud) {
  const sissetulek = kokkuvote.pysivSissetulek ?? kokkuvote.sissetulek;
  return { vabaRaha: vabaRaha(sissetulek, kokkuvote.pysikulud), kategooriad: kokkuvote.kategooriad, eesmargid, lisatulud, tana: kokkuvote.tana };
}

// Front-endi muudatus: kaart Kinnita ("eesmark", "kohe"; plaani muutmisel ka "kogu_vaba") või suure ostu korral
// ainult Auto voo nupp ("kogu_vaba": { tyyp: "voog", lingid }, kaarti pole). lingid = [{ nupp, aadress, state }]: need
// kiirvastuse nupud avavad front-endis aadressi (teised nupud saadavad teksti)
function ostuMuudatus(nimi, r, lisa) {
  if (r.tulemus === "kogu_vaba" && !lisa.plaanId) {
    return { tyyp: "voog", lingid: [{ nupp: AUTO_NUPP, aadress: "/planeeri/auto/1", state: { summa: r.summa } }] };
  }
  if (r.tulemus !== "eesmark" && r.tulemus !== "kohe" && r.tulemus !== "kogu_vaba") {
    return null;
  }
  return { tyyp: "ost", tulemus: r.tulemus, nimi, summa: r.summa, kohe: r.kohe, kohetehingud: r.kohetehingud, kuud: r.kuud, kuus: r.kuus,
    tahtaeg: r.tahtaeg, ootele: r.ootele, kasutamata: r.kasutamata, vabaJaab: r.vahaVaba ? r.vabaJaab : null,
    lingid: r.vahaVaba && !lisa.plaanId ? [{ nupp: LIMIIDID_NUPP, aadress: "/eelarve" }] : [], ...lisa };
}

// R8: ost() failist arvutused/planeerija.js. lause = valmis vastus (mudel kasutab seda sõna-sõnalt), nupud = NUPUD rida
function kas_saan_osta(args, kokkuvote, lisad) {
  const summa = Number(args.summa);
  const nimi = (args.nimi || "").trim() || "Ost " + euro(summa);
  const r = ost({ summa, kuud: Number(args.kuud) || 0, ootele: args.ootele || [] },
    ostuSeis(kokkuvote, kokkuvote.eesmargid, kokkuvote.lisatulud || []));
  const muudatus = ostuMuudatus(nimi, r, {});
  if (muudatus) {
    lisad.muudatus = muudatus;
  }
  return { ...ostuLause(nimi, r, null), tulemus: r.tulemus, nimi, kuud: r.kuud, kuus: r.kuus, kiireim: r.kiireim, puudu: r.puudu,
    kandidaadid: (r.kandidaadid || []).map(k => k.nimi) };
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
  const r = ost({ summa: jaak, kuud: Number(args.kuud) || 0, ootele: args.ootele || [] }, ostuSeis(kokkuvote, eesmargid, []));
  const muudatus = ostuMuudatus(eesmark.nimi, r, { plaanId: plaan.id, praeguKuus: plaan.kuus });
  if (muudatus) {
    lisad.muudatus = muudatus;
  }
  return { ...ostuLause(eesmark.nimi, r, plaan), tulemus: r.tulemus, kuud: r.kuud, kuus: r.kuus, kiireim: r.kiireim };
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

const tooriistadeFunktsioonid = { vaata_eelarvet, vaata_eesmarke, vaata_soovitusi, paku_soovitust, kas_saan_osta, vaata_plaane, muuda_ostu_plaani, paku_tagasivotmist };

// Käivitab tööriista nime järgi; lisad = { muudatus } vastusega front-endi
export function kaivitaTooriist(nimi, args, kokkuvote, lisad) {
  const funktsioon = tooriistadeFunktsioonid[nimi];
  if (!funktsioon) {
    throw new Error("Tundmatu tööriist: " + nimi);
  }
  return funktsioon(args ?? {}, kokkuvote, lisad);
}
