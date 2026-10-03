// tools.js – Planeerija tööriistad: mudel kutsub neid, et saada numbreid. Kõik arvutused tulevad äpi failidest
// src/arvutused/ (samad funktsioonid mis äpis, seega on numbrid samad). Planeerija ise ei arvuta.
// kokkuvote = front-endi koondnumbrid: { tana, palgapaev, paevi, sissetulek, pysikulud, kulutatud,
//   kategooriad: [{ id, nimi, limiit, kulutatud, kaitstud }], eesmargid: [{ nimi, sihtsumma, kogutud, tahtaeg, plaanitudKuus, liikmeid, peatatudKuni }] }
import { vabaRaha, allesPerioodis, paevarytm, ulePlaani } from "../../src/arvutused/eelarve.js";
import { eesmargiStaatus, kuidTahtajani, vajalikSissemakse, puudu, plaanitudKokku } from "../../src/arvutused/eesmargid.js";
import { umarda, protsent } from "../../src/arvutused/yldine.js";

// Tööriistade kirjeldused Geminile (nimed, mida nad teevad, parameetrid)
export const tooriistad = [
  {
    name: "vaata_eelarvet",
    description: "Selle perioodi eelarve: vaba raha, kulutatud, alles, päevi palgapäevani, päevarütm (€ päevas) ja kategooriad (limiit, kulutatud, puutumata, üle plaani).",
    parameters: { type: "object", properties: {} },
  },
  {
    name: "vaata_eesmarke",
    description: "Säästueesmärkide seis: kogutud, sihtsumma, protsent, puudu, tähtaeg, kuid tähtajani, vajalik kuus (kokku), plaanis kuus (kasutaja osa ja kokku) ja staatus (graafikus / veidi maas / maas / peatatud).",
    parameters: { type: "object", properties: {} },
  },
  {
    name: "simuleeri_ostu",
    description: "Mis juhtub, kui kasutaja ostab nüüd midagi: alles enne ja pärast ostu, päevi palgapäevani, € päevas enne ja pärast ning kategooriad, kus on raha puutumata.",
    parameters: {
      type: "object",
      properties: { summa: { type: "number", description: "Ostu summa eurodes, nt 300" } },
      required: ["summa"],
    },
  },
  {
    name: "paku_limiidi_muutust",
    description: "Ettepanek võtta osa kategooria puutumata limiidist (näiteks ostu jaoks). Kasutaja näeb eelvaadet ja kinnitab ise. Kaitstud kategooriat (Toit) ei saa.",
    parameters: {
      type: "object",
      properties: {
        kategooria: { type: "string", description: "Kategooria nimi või id, nt \"Muu\"" },
        summa: { type: "number", description: "Mitu eurot limiidist võtta (kuni puutumata summani)" },
        ostu_summa: { type: "number", description: "Ostu summa, mille jaoks raha võetakse (0, kui ostu pole)" },
      },
      required: ["kategooria", "summa"],
    },
  },
  {
    name: "pakkumise_nupud",
    description: "Kiirvastuse nupud vastuse alla: 1–2 lühikest järgmist sammu kasutaja sõnadega (kuni 30 tähemärki).",
    parameters: {
      type: "object",
      properties: { valikud: { type: "array", items: { type: "string" }, description: "Nuppude tekstid" } },
      required: ["valikud"],
    },
  },
];

// Perioodi numbrid koondnumbritest (äpi valemid: vaba raha = sissetulek − püsikulud, alles = vaba raha − kulutatud)
function perioodiNumbrid(kokkuvote) {
  const vaba = vabaRaha(kokkuvote.sissetulek, kokkuvote.pysikulud);
  const alles = allesPerioodis(vaba, kokkuvote.kulutatud);
  return { vaba, alles, paevi: kokkuvote.paevi };
}

// Kategooria puutumata osa: limiit − kulutatud (mitte alla 0)
function puutumata(kategooria) {
  return Math.max(umarda(kategooria.limiit - kategooria.kulutatud), 0);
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
      puutumata: puutumata(kategooria),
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

function simuleeri_ostu(args, kokkuvote) {
  const summa = Number(args.summa) || 0;
  const { alles, paevi } = perioodiNumbrid(kokkuvote);
  const parast = allesPerioodis(alles, summa);
  return {
    alles,
    paeviPalgapaevani: paevi,
    ostuSumma: summa,
    allesParastOstu: parast,
    euroPaevasPraegu: Math.round(paevarytm(alles, paevi)),
    euroPaevasParast: Math.round(paevarytm(parast, paevi)),
    rahaJatkub: parast >= 0,
    puutumataKategooriad: kokkuvote.kategooriad
      .filter(kategooria => !kategooria.kaitstud && puutumata(kategooria) > 0)
      .map(kategooria => ({ nimi: kategooria.nimi, puutumata: puutumata(kategooria) })),
  };
}

// Ettepanek: kategooria limiit väiksemaks, vabanev raha ostu jaoks. Eelvaade läheb front-endi (lisad.muudatus)
function paku_limiidi_muutust(args, kokkuvote, lisad) {
  const otsitav = String(args.kategooria || "").toLowerCase();
  const kategooria = kokkuvote.kategooriad.find(k => k.id === otsitav || k.nimi.toLowerCase() === otsitav);
  if (!kategooria) {
    return { viga: "Sellist kategooriat pole." };
  }
  if (kategooria.kaitstud) {
    return { viga: "Kaitstud kategooriat ei muudeta." };
  }
  const summa = Math.min(Math.round(Number(args.summa) || 0), Math.floor(puutumata(kategooria)));
  if (!(summa > 0)) {
    return { viga: "Selles kategoorias pole puutumata raha." };
  }
  const { alles, paevi } = perioodiNumbrid(kokkuvote);
  const parastOstu = allesPerioodis(alles, Number(args.ostu_summa) || 0);
  const uusAlles = umarda(parastOstu + summa);
  const muudatus = {
    tyyp: "limiit",
    kategooriaId: kategooria.id,
    uusLimiit: umarda(kategooria.limiit - summa),
    pealkiri: "Võta " + summa + " € kategooriast " + kategooria.nimi,
    read: [
      { nimi: kategooria.nimi, praegu: kategooria.limiit, uus: umarda(kategooria.limiit - summa) },
      { nimi: "Vaba raha pärast ostu", praegu: parastOstu, uus: uusAlles },
      { nimi: "Päevas", praegu: Math.round(paevarytm(parastOstu, paevi)), uus: Math.round(paevarytm(uusAlles, paevi)) },
    ],
  };
  lisad.muudatus = muudatus;
  return muudatus;
}

function pakkumise_nupud(args, _kokkuvote, lisad) {
  lisad.kiirvastused = (args.valikud || []).map(String).slice(0, 2);
  return { ok: true };
}

const tooriistadeFunktsioonid = { vaata_eelarvet, vaata_eesmarke, simuleeri_ostu, paku_limiidi_muutust, pakkumise_nupud };

// Käivitab tööriista nime järgi; lisad = { kiirvastused, muudatus } vastusega front-endi
export function kaivitaTooriist(nimi, args, kokkuvote, lisad) {
  const funktsioon = tooriistadeFunktsioonid[nimi];
  if (!funktsioon) {
    throw new Error("Tundmatu tööriist: " + nimi);
  }
  return funktsioon(args ?? {}, kokkuvote, lisad);
}
