// planeerija.js – vestlus Planeerija serveriga (server/, K6a): koondnumbrid ja küsimus serverisse, vastus tagasi
import { PLANEERIJA_URL } from "../seaded";
import { saastuKonto } from "../arvutused/planeerija";
import { periood, paeviPalgapaevani, sissetulek, suunatudVabaRahasse, pysikuludKokku, kulutatudPerioodis, kulutatudKategoorias, suunamataTulud } from "../arvutused/eelarve";

// Koondnumbrid serverile: perioodi summad, püsiv sissetulek (ainult ette arvestatud tuluallikad, R8), suunamata lisatulude summad,
// säästukonto jääk (R8 vaba sääst), kategooriate summad, eesmärkide seis, palgapäev, reeglikihi aktiivsed soovitused (id, reegel, tekst) ja plaanide ajalugu.
// Tehinguid, märkmeid ega liikmete nimesid ei saadeta.
// andmed = Provideri andmed, nimi(kategooria) = kategooria nimi ekraanil, tekst(soovitus) = soovituse tekst ekraanil,
// plaaniTekst(plaan) = { nimi, kirjeldus } ekraanil
export function planeerijaKokkuvote(andmed, nimi, tekst, plaaniTekst) {
  const { tana, kasutaja, kategooriad, tehingud, tuluallikad, pysikulud, eesmargid, kontod, aktiivsedSoovitused, plaanid } = andmed;
  const { algus, lopp } = periood(tana, kasutaja.palgapaev);
  const saastukonto = saastuKonto(kontod);
  return {
    tana,
    palgapaev: kasutaja.palgapaev,
    paevi: paeviPalgapaevani(tana, kasutaja.palgapaev),
    sissetulek: sissetulek(tuluallikad) + suunatudVabaRahasse(tehingud, algus, lopp),
    pysivSissetulek: sissetulek(tuluallikad),
    lisatulud: suunamataTulud(tehingud).map(tehing => ({ tehingId: tehing.id, summa: tehing.summa })),
    saastud: saastukonto ? { kontoId: saastukonto.id, nimi: saastukonto.nimi, jaak: saastukonto.jaak } : null,
    pysikulud: pysikuludKokku(pysikulud),
    kulutatud: kulutatudPerioodis(tehingud, algus, lopp),
    kategooriad: kategooriad.map(kategooria => ({
      id: kategooria.id,
      nimi: nimi(kategooria),
      limiit: kategooria.limiit,
      kulutatud: kulutatudKategoorias(tehingud, kategooria.id, algus, lopp),
      kaitstud: kategooria.kaitstud
    })),
    eesmargid: eesmargid.map(eesmark => ({
      id: eesmark.id,
      nimi: eesmark.nimi,
      sihtsumma: eesmark.sihtsumma,
      kogutud: eesmark.kogutud,
      tahtaeg: eesmark.tahtaeg,
      plaanitudKuus: eesmark.plaanitudKuus,
      liikmeid: eesmark.liikmed.length,
      peatatudKuni: eesmark.peatatudKuni || null,
      ajutineLisa: eesmark.ajutineLisa || null,
      ajutineVahendus: eesmark.ajutineVahendus || null
    })),
    soovitused: aktiivsedSoovitused.map(soovitus => ({ id: soovitus.id, reegel: soovitus.reegel, tekst: tekst(soovitus) })),
    plaanid: plaanid.map(plaan => ({
      id: plaan.id,
      tyyp: plaan.tyyp,
      ...plaaniTekst(plaan),
      ...(plaan.tyyp === "ost" ? { eesmarkId: plaan.eesmarkId, eesmark: plaan.nimi, kuud: plaan.kuud, kuus: plaan.kuus,
        ootele: plaan.ootele.map(rida => ({ eesmarkId: rida.eesmarkId, nimi: rida.nimi })) } : {})
    }))
  };
}

// Küsimus serverile: { vastus, kiirvastused, muudatus }. Internetita viga on eraldi (viga.internetita), et leht saaks
// näidata õiget teadet; kõik muu (server ei vasta, 429, 20 s aegumine, vigane vastus) on üks ja sama viga
export async function kysiPlaneerijalt(sessionId, sonum, kokkuvote) {
  if (!navigator.onLine) {
    const viga = new Error("Internetti pole");
    viga.internetita = true;
    throw viga;
  }
  const katkestaja = new AbortController();
  const taimer = setTimeout(() => katkestaja.abort(), 20000);
  try {
    const vastus = await fetch(PLANEERIJA_URL + "/planeerija", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId, sonum, kokkuvote }),
      signal: katkestaja.signal
    });
    if (!vastus.ok) {
      throw new Error("Planeerija viga " + vastus.status);
    }
    const andmed = await vastus.json();
    if (!andmed || typeof andmed.vastus !== "string") {
      throw new Error("Planeerija vastus oli vigane");
    }
    return andmed;
  } finally {
    clearTimeout(taimer);
  }
}
