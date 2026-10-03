// planeerija.js – vestlus Planeerija serveriga (server/, K6a): koondnumbrid ja küsimus serverisse, vastus tagasi
import { PLANEERIJA_URL } from "../seaded";
import { periood, paeviPalgapaevani, sissetulek, suunatudVabaRahasse, pysikuludKokku, kulutatudPerioodis, kulutatudKategoorias } from "../arvutused/eelarve";

// Koondnumbrid serverile: perioodi summad, kategooriate summad, eesmärkide seis ja palgapäev.
// Tehinguid, märkmeid ega liikmete nimesid ei saadeta. andmed = Provideri andmed, nimi(kategooria) = kategooria nimi ekraanil
export function planeerijaKokkuvote(andmed, nimi) {
  const { tana, kasutaja, kategooriad, tehingud, tuluallikad, pysikulud, eesmargid } = andmed;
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
    }))
  };
}

// Küsimus serverile: { vastus, kiirvastused, muudatus }. Internetita viga on eraldi (viga.internetita), et leht saaks
// näidata õiget teadet. 30 sekundi pärast katkestatakse (Gemini vastus võib võtta mõne sekundi)
export async function kysiPlaneerijalt(sessionId, sonum, kokkuvote) {
  if (!navigator.onLine) {
    const viga = new Error("Internetti pole");
    viga.internetita = true;
    throw viga;
  }
  const katkestaja = new AbortController();
  const taimer = setTimeout(() => katkestaja.abort(), 30000);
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
    return await vastus.json();
  } finally {
    clearTimeout(taimer);
  }
}
