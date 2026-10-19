// planeerija.js – vestlus Planeerija serveriga (lokaalselt server/, Vercel'is api/): koondnumbrid, küsimus ja vestluse mälu serverisse, vastus tagasi
import { PLANEERIJA_URL } from "../seaded";
import { saastuKonto } from "../arvutused/planeerija";
import { periood, paeviPalgapaevani, sissetulek, lisatuluVabaRahas, pysikuludKokku, kulutatudPerioodis, kulutatudKategoorias, suunamataTulud } from "../arvutused/eelarve";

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
    sissetulek: sissetulek(tuluallikad) + lisatuluVabaRahas(tehingud, algus, lopp),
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

// Ühine päring Planeerija serverile: aegumine (aeg ms, AbortController), vastus peab olema ok ja JSON.
// Kõik vead (server ei vasta, 429/503, aegumine, aadress puudub) lähevad catch'i ja vestlus läheb AI-pausile
function planeerijaParing(tee, valikud, aeg) {
  const katkestaja = new AbortController();
  const taimer = setTimeout(() => katkestaja.abort(), aeg);
  return fetch(PLANEERIJA_URL + tee, { ...valikud, signal: katkestaja.signal })
    .then(vastus => {
      if (!vastus.ok) {
        throw new Error("Planeerija viga " + vastus.status);
      }
      return vastus.json();
    })
    .finally(() => clearTimeout(taimer));
}

// Kas server vastab (GET /health → { ok: true }, 10 s piir): true / false, viga ei visata.
// Enne igat küsimust ja AI-pausi ajal taustal
export function planeerijaVastab() {
  return planeerijaParing("/health", {}, 10000)
    .then(andmed => Boolean(andmed && andmed.ok))
    .catch(() => false);
}

// Küsimus serverile: { vastus, kiirvastused, muudatus, ost, eelarve }. malu = brauseris hoitav mälu { sessionId, ajalugu, ost, eelarve }
// (server ise ei mäleta midagi, Vestlus.jsx salvestab vastuse ost ja eelarve). Internetita viga on eraldi (viga.internetita), et leht saaks
// näidata õiget teadet. Kõigepealt kiire kontroll (server ei vasta 10 s jooksul → kohe viga); siis Gemini vastus 60 s piiriga
// (vastus võtab tavaliselt 1–19 s). Kõik vead (server ei vasta, 429, aegumine, vigane vastus) on üks ja sama viga (AI-paus)
export function kysiPlaneerijalt(sonum, kokkuvote, malu) {
  if (!navigator.onLine) {
    const viga = new Error("Internetti pole");
    viga.internetita = true;
    return Promise.reject(viga);
  }
  return planeerijaVastab()
    .then(vastab => {
      if (!vastab) {
        throw new Error("Planeerija server ei vasta");
      }
      return planeerijaParing("/planeerija", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId: malu.sessionId, sonum, kokkuvote, ajalugu: malu.ajalugu, ost: malu.ost, eelarve: malu.eelarve })
      }, 60000);
    })
    .then(andmed => {
      if (!andmed || typeof andmed.vastus !== "string") {
        throw new Error("Planeerija vastus oli vigane");
      }
      return andmed;
    });
}
