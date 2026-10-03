// tools.js – Planeerija tööriistad: mudel kutsub neid, et saada numbreid ja reeglikihi soovitusi. Kõik arvutused tulevad
// äpi failidest src/arvutused/ (samad funktsioonid mis äpis, seega on numbrid samad). Planeerija ise ei arvuta.
// kokkuvote = front-endi koondnumbrid: { tana, palgapaev, paevi, sissetulek, pysikulud, kulutatud,
//   kategooriad: [{ id, nimi, limiit, kulutatud, kaitstud }], eesmargid: [{ nimi, sihtsumma, kogutud, tahtaeg, plaanitudKuus, liikmeid, peatatudKuni }],
//   soovitused: [{ id, reegel, tekst }] (reeglikihi aktiivsed soovitused R1–R7, front-endis arvutatud) }
// Muudatusi pakub vestlus ainult reeglikihi tüüpidena: paku_soovitust (R1, R3, R4, R7) ja kas_saan_osta (R8)
import { vabaRaha, allesPerioodis, paevarytm, ulePlaani, jargminePalgapaev } from "../../src/arvutused/eelarve.js";
import { eesmargiStaatus, kuidTahtajani, vajalikSissemakse, puudu, plaanitudKokku } from "../../src/arvutused/eesmargid.js";
import { ost } from "../../src/arvutused/planeerija.js";
import { umarda, protsent, vormindaSumma, vormindaKuupaev } from "../../src/arvutused/yldine.js";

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
    description: "Reegel R8 (ost): kas kasutaja saab lubada ostu. Tulemus jah / karbetega (kasutaja näeb kärbete eelvaadet) / ei_soovita / ei_jatku / vale_summa ning alles, € päevas enne ja pärast, puudu.",
    parameters: {
      type: "object",
      properties: { summa: { type: "number", description: "Ostu summa eurodes, nt 300" } },
      required: ["summa"],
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

// R8 vastuse lause (ASSISTENT.md mallid), et numbrid ja nende järjekord oleksid alati täpsed
function ostuLause(summa, alles, paevi, tulemus, palgapaevaKuupaev) {
  const s = arv => vormindaSumma(arv, "et");
  const algus = "sul on alles " + s(alles) + " ja palgapäevani " + paevi + " päeva. Pärast " + s(summa) + " ostu jääb " + s(tulemus.allesParast)
    + ", ehk umbes " + s(tulemus.paevasParast) + " päevas praeguse " + s(tulemus.paevasPraegu) + " asemel.";
  if (tulemus.tulemus === "vale_summa") {
    return "Palun kirjuta ostu summa positiivse arvuna, näiteks 300 €.";
  }
  if (tulemus.tulemus === "jah") {
    return "Jah, " + algus;
  }
  if (tulemus.tulemus === "karbetega") {
    return "Saad küll: " + algus + " Plaanitud kulutusteks jääks siis " + s(tulemus.puudu) + " puudu, seega soovitan neid veidi kärpida.";
  }
  if (tulemus.tulemus === "ei_jatku") {
    return "Praegu see ost eelarvesse ei mahu: sul on alles " + s(alles) + " ja palgapäevani " + paevi + " päeva. Mugavam oleks osta pärast palgapäeva (" + palgapaevaKuupaev + ").";
  }
  return "Praegu see ost eelarvesse ei mahu: pärast " + s(summa) + " ostu jääks " + s(tulemus.allesParast) + " (" + s(tulemus.paevasParast)
    + " päevas). Mugavam oleks osta pärast palgapäeva (" + palgapaevaKuupaev + ").";
}

// R8: ost() failist arvutused/planeerija.js. "karbetega" korral läheb kärbete eelvaade front-endi (lisad.muudatus).
// lause = valmis vastuse algus (mudel kasutab seda sõna-sõnalt)
function kas_saan_osta(args, kokkuvote, lisad) {
  const summa = Number(args.summa);
  const { alles, paevi } = perioodiNumbrid(kokkuvote);
  const tulemus = ost(summa, alles, paevi, kokkuvote.kategooriad);
  if (tulemus.tulemus === "karbetega") {
    lisad.muudatus = { tyyp: "ost", summa, puudu: tulemus.puudu, read: tulemus.read };
  }
  const palgapaevaKuupaev = vormindaKuupaev(jargminePalgapaev(kokkuvote.tana, kokkuvote.palgapaev), "et");
  return { lause: ostuLause(summa, alles, paevi, tulemus, palgapaevaKuupaev), ostuSumma: summa, alles, paeviPalgapaevani: paevi, ...tulemus };
}

const tooriistadeFunktsioonid = { vaata_eelarvet, vaata_eesmarke, vaata_soovitusi, paku_soovitust, kas_saan_osta };

// Käivitab tööriista nime järgi; lisad = { muudatus } vastusega front-endi
export function kaivitaTooriist(nimi, args, kokkuvote, lisad) {
  const funktsioon = tooriistadeFunktsioonid[nimi];
  if (!funktsioon) {
    throw new Error("Tundmatu tööriist: " + nimi);
  }
  return funktsioon(args ?? {}, kokkuvote, lisad);
}
