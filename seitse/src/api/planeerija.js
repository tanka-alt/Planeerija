// planeerija.js – vestlus Planeerija serveriga (server/, K6a): koondnumbrid ja küsimus serverisse, vastus tagasi
import { PLANEERIJA_URL } from "../seaded";
import { periood, paeviPalgapaevani, sissetulek, suunatudVabaRahasse, pysikuludKokku, kulutatudPerioodis, kulutatudKategoorias } from "../arvutused/eelarve";

// Koondnumbrid serverile: perioodi summad, kategooriate summad, eesmärkide seis, palgapäev ja reeglikihi aktiivsed soovitused
// (id, reegel, tekst). Tehinguid, märkmeid ega liikmete nimesid ei saadeta.
// andmed = Provideri andmed, nimi(kategooria) = kategooria nimi ekraanil, tekst(soovitus) = soovituse tekst ekraanil
export function planeerijaKokkuvote(andmed, nimi, tekst) {
  const { tana, kasutaja, kategooriad, tehingud, tuluallikad, pysikulud, eesmargid, aktiivsedSoovitused } = andmed;
  const { algus, lopp } = periood(tana, kasutaja.palgapaev);
  return {
    tana,
    palgapaev: kasutaja.palgapaev,
    paevi: paeviPalgapaevani(tana, kasutaja.palgapaev),
    sissetulek: sissetulek(tuluallikad) + suunatudVabaRahasse(tehingud, algus, lopp),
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
      nimi: eesmark.nimi,
      sihtsumma: eesmark.sihtsumma,
      kogutud: eesmark.kogutud,
      tahtaeg: eesmark.tahtaeg,
      plaanitudKuus: eesmark.plaanitudKuus,
      liikmeid: eesmark.liikmed.length,
      peatatudKuni: eesmark.peatatudKuni || null
    })),
    soovitused: aktiivsedSoovitused.map(soovitus => ({ id: soovitus.id, reegel: soovitus.reegel, tekst: tekst(soovitus) }))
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
