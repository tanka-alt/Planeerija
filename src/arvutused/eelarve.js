// eelarve.js – eelarve arvutused: periood, vaba raha, kulutatud summa, päevarütm, limiidi ületus, tulud (Reacti koodi pole)
import { umarda } from "./yldine.js";

// Palgapäev antud kuus (kuu 1–12): lühemas kuus kuu viimane päev. Date.UTC(aasta, kuu, 0) = kuu viimane päev
// Kontroll: 2026, 9, palgapaev 31 → 30; 2027, 2, palgapaev 30 → 28; palgapaev 10 → 10
function palgapaevKuus(aasta, kuu, palgapaev) {
  return Math.min(palgapaev, new Date(Date.UTC(aasta, kuu, 0)).getUTCDate());
}

// Palgaperiood, kuhu tänane päev kuulub: palgapäevast järgmise palgapäeva eelse päevani
// Kontroll: tana "2026-09-23", palgapaev 10 → { algus: "2026-09-10", lopp: "2026-10-09" }
// Kontroll: tana "2026-09-05", palgapaev 10 → { algus: "2026-08-10", lopp: "2026-09-09" }
// Kontroll: tana "2026-09-23", palgapaev 31 → { algus: "2026-08-31", lopp: "2026-09-29" } (septembris on palgapäev 30.)
export function periood(tana, palgapaev) {
  const [aasta, kuu, paev] = tana.split("-").map(Number);

  // Kui selle kuu palgapäev pole veel käes, algas periood eelmisel kuul (Date.UTC kuud on 0–11 ja oskab üle aasta piiri)
  const algusKuu = paev >= palgapaevKuus(aasta, kuu, palgapaev) ? kuu : kuu - 1;
  const algus = new Date(Date.UTC(aasta, algusKuu - 1, palgapaevKuus(aasta, algusKuu, palgapaev)));
  const lopp = new Date(Date.UTC(aasta, algusKuu, palgapaevKuus(aasta, algusKuu + 1, palgapaev) - 1));

  return { algus: algus.toISOString().slice(0, 10), lopp: lopp.toISOString().slice(0, 10) };
}

// Päevi järgmise palgapäevani (perioodi lõpupäevale järgnev päev)
// Kontroll: tana "2026-09-23", palgapaev 10 → järgmine palgapäev 2026-10-10 → 17
export function paeviPalgapaevani(tana, palgapaev) {
  const lopp = periood(tana, palgapaev).lopp;
  const paevMs = 24 * 60 * 60 * 1000;
  const tanaMs = Date.parse(tana + "T00:00:00Z");
  const jargmineMs = Date.parse(lopp + "T00:00:00Z") + paevMs;
  return Math.round((jargmineMs - tanaMs) / paevMs);
}

// Kuine sissetulek: ette arvestatud tuluallikad kokku
// Kontroll näidisandmetest: Palk 2100 (arvestaEtte), Lisatöö ja Tulumaksu tagastus mitte → 2100
export function sissetulek(tuluallikad) {
  let kokku = 0;
  (tuluallikad || []).forEach(allikas => {
    if (allikas.arvestaEtte) {
      kokku = kokku + (allikas.summa || 0);
    }
  });
  return umarda(kokku);
}

// Püsikulud kokku kuus
// Kontroll näidisandmetest: 650 + 120 + 35 + 30 → 835
export function pysikuludKokku(pysikulud) {
  let kokku = 0;
  (pysikulud || []).forEach(pysikulu => {
    kokku = kokku + (pysikulu.summa || 0);
  });
  return umarda(kokku);
}

// Vaba raha perioodis = sissetulek − püsikulud
// Kontroll: vabaRaha(2100, 835) → 1265
export function vabaRaha(sissetulek, pysikulud) {
  return umarda((sissetulek || 0) - (pysikulud || 0));
}

// Kui palju on perioodis kõikidest kategooriatest kokku kulutatud
// Kontroll näidisandmetest (10.09–09.10): 210 + 190 + 65 + 40 + 0 + 35 → 540
export function kulutatudPerioodis(tehingud, perioodiAlgus, perioodiLopp) {
  let kokku = 0;
  (tehingud || []).forEach(tehing => {
    if (tehing.tyyp === "kulu" && tehing.kuupaev >= perioodiAlgus && tehing.kuupaev <= perioodiLopp) {
      kokku = kokku + (tehing.summa || 0);
    }
  });
  return umarda(kokku);
}

// Kui palju vaba raha on perioodis alles = vaba raha − kulutatud
// Kontroll: allesPerioodis(1265, 540) → 725
export function allesPerioodis(vabaRaha, kulutatud) {
  return umarda((vabaRaha || 0) - (kulutatud || 0));
}

// Päevarütm: kui palju võib päevas kulutada, et palgapäevani jätkuks = alles / päevi
// Kontroll: paevarytm(725, 17) → 42.65 (kuvamisel ≈ 43 €); päevi 0 → kogu alles
export function paevarytm(alles, paevi) {
  if (!(paevi > 0)) {
    return umarda(alles || 0);
  }
  return umarda((alles || 0) / paevi);
}

// Kui palju on kategoorias perioodi jooksul kulutatud (ainult kulud, algus- ja lõppkuupäev kaasa arvatud)
// Kuupäevad on kujul "AAAA-KK-PP", neid saab võrrelda nagu teksti
// Kontroll näidisandmetest (10.09–09.10): toit → 210, valjas_soomine → 190, riided → 0
export function kulutatudKategoorias(tehingud, kategooriaId, perioodiAlgus, perioodiLopp) {
  let kokku = 0;
  (tehingud || []).forEach(tehing => {
    if (tehing.tyyp === "kulu" && tehing.kategooria === kategooriaId && tehing.kuupaev >= perioodiAlgus && tehing.kuupaev <= perioodiLopp) {
      kokku = kokku + (tehing.summa || 0);
    }
  });
  return umarda(kokku);
}

// Kas kategoorial on limiit (limiteerimata kategoorial limiit: null, see on ainult kulude jälgimiseks)
// Kontroll: { limiit: 150 } → true, { limiit: 0 } → true, { limiit: null } → false
export function onLimiit(kategooria) {
  return typeof kategooria.limiit === "number";
}

// Kui palju on kulutatud üle limiidi; 0, kui limiiti pole ületatud või limiiti pole (null)
// Kontroll: ulePlaani(190, 150) → 40, ulePlaani(210, 350) → 0, ulePlaani(0, 100) → 0, ulePlaani(250, null) → 0
export function ulePlaani(kulutatud, limiit) {
  if (typeof limiit !== "number") {
    return 0;
  }
  return umarda(Math.max((kulutatud || 0) - limiit, 0));
}

// Tehingute järjekord (sort): uuem päev ees, sama päeva sees hiljem lisatud (suurem id) ees
// Kontroll: [{ id: 2, kuupaev: "2026-09-10" }, { id: 5, kuupaev: "2026-09-18" }, { id: 7, kuupaev: "2026-09-18" }] → id 7, 5, 2
export function uuemEnne(a, b) {
  if (a.kuupaev !== b.kuupaev) {
    return a.kuupaev < b.kuupaev ? 1 : -1;
  }
  return b.id - a.id;
}

// Kategooria tehingud perioodis päevade kaupa, uusim päev ees; igal päeval ka päeva summa
// Kontroll näidisandmetest (valjas_soomine, 10.09–09.10): 7 päeva, 8 tehingut;
// esimene päev 2026-09-23 (2 tehingut, kokku 18.7), viimane 2026-09-10 (kokku 12.5)
export function tehingudPaevaKaupa(tehingud, kategooriaId, perioodiAlgus, perioodiLopp) {
  const paevad = [];
  (tehingud || [])
    .filter(tehing => tehing.kategooria === kategooriaId && tehing.kuupaev >= perioodiAlgus && tehing.kuupaev <= perioodiLopp)
    .sort(uuemEnne)
    .forEach(tehing => {
      // Kui selle päeva rühma veel pole, tee see
      let paev = paevad.find(p => p.kuupaev === tehing.kuupaev);
      if (!paev) {
        paev = { kuupaev: tehing.kuupaev, kokku: 0, tehingud: [] };
        paevad.push(paev);
      }
      paev.tehingud.push(tehing);
      paev.kokku = umarda(paev.kokku + (tehing.summa || 0));
    });
  return paevad;
}

// Kõik kulud päevade kaupa, uuem ees: esimesed "arv" kulu päevadesse rühmitatuna; päeva summa on selle päeva kõik kulud
// (ka need, mis pole veel näha). kokku = kulusid kokku (kas "Vaata veel" on vaja)
// Kontroll näidisandmetest, arv 10: päevad 23.09 (27), 22.09 (22), 21.09 (41), 20.09 (17), 19.09 (67), 18.09 (55, näha 1 tehing 2-st); kokku 24
export function kuludPaevaKaupa(tehingud, arv) {
  const kulud = (tehingud || []).filter(tehing => tehing.tyyp === "kulu").sort(uuemEnne);
  const paevad = [];
  kulud.slice(0, arv).forEach(tehing => {
    let paev = paevad.find(p => p.kuupaev === tehing.kuupaev);
    if (!paev) {
      const kokku = kulud.filter(k => k.kuupaev === tehing.kuupaev).reduce((summa, k) => summa + (k.summa || 0), 0);
      paev = { kuupaev: tehing.kuupaev, kokku: umarda(kokku), tehingud: [] };
      paevad.push(paev);
    }
    paev.tehingud.push(tehing);
  });
  return { paevad, kokku: kulud.length };
}

// Kategooriate limiidid kokku ("Plaanis 940 € kuus"); limiteerimata (null) annab 0
// Kontroll näidisandmetest: 350 + 150 + 120 + 120 + 100 + 100 → 940; lisaks limiteerimata Ravi → ikka 940
export function limiididKokku(kategooriad) {
  let kokku = 0;
  (kategooriad || []).forEach(kategooria => {
    kokku = kokku + (kategooria.limiit || 0);
  });
  return umarda(kokku);
}

// Mitu limiidiga kategooriat on perioodis limiidi piires (kulutatud ≤ limiit); limiteerimata ei loeta
// Kontroll näidisandmetest: 6 kategooriast ainult Väljas söömine (190 / 150) on üle → 5
export function kategooriadPiires(kategooriad, tehingud, perioodiAlgus, perioodiLopp) {
  let piires = 0;
  (kategooriad || []).filter(onLimiit).forEach(kategooria => {
    if (kulutatudKategoorias(tehingud, kategooria.id, perioodiAlgus, perioodiLopp) <= kategooria.limiit) {
      piires = piires + 1;
    }
  });
  return piires;
}

// Viimaste päevade kulud päevade kaupa (täna ees), ka päevad ilma kuludeta; kokku ja suurim päev riba jaoks
// Kontroll näidisandmetest (tana 2026-09-23, 7 päeva): 27, 22, 41, 17, 67, 55, 34 → kokku 263, suurim 67
export function viimasedPaevad(tehingud, tana, paevi) {
  const paevMs = 24 * 60 * 60 * 1000;
  const tanaMs = Date.parse(tana + "T00:00:00Z");
  const paevad = [];
  let kokku = 0;
  let suurim = 0;
  for (let i = 0; i < paevi; i++) {
    const kuupaev = new Date(tanaMs - i * paevMs).toISOString().slice(0, 10);
    let summa = 0;
    (tehingud || []).forEach(tehing => {
      if (tehing.tyyp === "kulu" && tehing.kuupaev === kuupaev) {
        summa = summa + (tehing.summa || 0);
      }
    });
    summa = umarda(summa);
    paevad.push({ kuupaev, summa });
    kokku = kokku + summa;
    suurim = Math.max(suurim, summa);
  }
  return { paevad, kokku: umarda(kokku), suurim };
}

// Kategooriate limiidid vaba raha järgi: kui vaba raha on väiksem kui limiidid kokku, vähendatakse kõiki limiite
// samas proportsioonis (limiit × vaba raha / limiidid kokku, allapoole täiseuroni, et kokku ei ületaks vaba raha)
// Kontroll: vaba 1265, limiidid 940 → muutusi pole (350, 150, 120, 120, 100, 100)
// Kontroll: vaba 800, limiidid 940 → 297, 127, 102, 102, 85, 85 (kokku 798 ≤ 800); vaba 0 või vähem → kõik 0; limiteerimata jääb null
export function jaotaLimiidid(kategooriad, vabaRaha) {
  const kokku = limiididKokku(kategooriad);
  if (vabaRaha >= kokku) {
    return kategooriad.map(kategooria => ({ ...kategooria }));
  }
  const osa = vabaRaha > 0 ? vabaRaha / kokku : 0;
  return kategooriad.map(kategooria => onLimiit(kategooria) ? { ...kategooria, limiit: Math.floor(kategooria.limiit * osa) } : { ...kategooria });
}

// Kui palju jääb vabast rahast pärast kategooriate limiite eesmärkidele (mitte alla 0)
// Kontroll: vaba 1265, limiidid 940 → 325; vaba 800, limiidid 798 → 2; vaba 500, limiidid 940 → 0
export function jaabEesmarkidele(vabaRaha, kategooriad) {
  return umarda(Math.max((vabaRaha || 0) - limiididKokku(kategooriad), 0));
}

// Järgmise palgapäeva kuupäev (perioodi lõpupäevale järgnev päev)
// Kontroll: tana "2026-09-23", palgapaev 10 → "2026-10-10"
export function jargminePalgapaev(tana, palgapaev) {
  const lopp = periood(tana, palgapaev).lopp;
  const jargmine = new Date(Date.parse(lopp + "T00:00:00Z") + 24 * 60 * 60 * 1000);
  return jargmine.toISOString().slice(0, 10);
}

// Mitmes päev perioodis täna on ja mitu päeva periood kokku kestab ("päev 14/30")
// Kontroll: tana "2026-09-23", palgapaev 10 → periood 10.09–09.10 → { paev: 14, kokku: 30 }
export function paevPerioodis(tana, palgapaev) {
  const { algus, lopp } = periood(tana, palgapaev);
  const paevMs = 24 * 60 * 60 * 1000;
  const algusMs = Date.parse(algus + "T00:00:00Z");
  return {
    paev: Math.round((Date.parse(tana + "T00:00:00Z") - algusMs) / paevMs) + 1,
    kokku: Math.round((Date.parse(lopp + "T00:00:00Z") - algusMs) / paevMs) + 1
  };
}

// Perioodis laekunud tulud: kokku, püsivad (palk) ja lisatulu (ebaregulaarsed või tundmatu allikaga)
// Kontroll näidisandmetest (10.09–09.10): palk 2100 + lisatöö 180 → { kokku: 2280, pysiv: 2100, lisatulu: 180 }
export function laekunudTulud(tehingud, tuluallikad, perioodiAlgus, perioodiLopp) {
  let pysiv = 0;
  let lisatulu = 0;
  (tehingud || []).forEach(tehing => {
    if (tehing.tyyp === "tulu" && tehing.kuupaev >= perioodiAlgus && tehing.kuupaev <= perioodiLopp) {
      const allikas = (tuluallikad || []).find(a => a.id === tehing.tuluallikas);
      if (allikas && allikas.tyyp === "pysiv") {
        pysiv = pysiv + (tehing.summa || 0);
      } else {
        lisatulu = lisatulu + (tehing.summa || 0);
      }
    }
  });
  return { kokku: umarda(pysiv + lisatulu), pysiv: umarda(pysiv), lisatulu: umarda(lisatulu) };
}

// Laekunud, aga veel suunamata lisatulud (suunatud: false), vanem ees
// Kontroll näidisandmetest: [Lisatöö 180 € (id 15)]
export function suunamataTulud(tehingud) {
  return (tehingud || [])
    .filter(tehing => tehing.tyyp === "tulu" && tehing.suunatud === false)
    .sort((a, b) => a.kuupaev < b.kuupaev ? -1 : 1);
}

// Suunamise soovitus: 40% lisatulust (SUUNA_OSA). Ülejäänu jääb suunamata, kuni kasutaja selle ka suunab
// Kontroll: 700 → 280, 180 → 72, 50 → 20, 0 → 0
export const SUUNA_OSA = 0.4;
export function soovitatudSuunamine(summa) {
  return umarda((summa || 0) * SUUNA_OSA);
}

// Tuluallika laekumised perioodis, uuem ees (sama päeva sees hiljem lisatud ees); allikaId null = tuluallikaga sidumata "Muu tulu"
// Kontroll näidisandmetest (10.09–09.10): Palk (1) → [2100 € 10.09], Lisatöö (2) → [180 € 18.09], null → []
export function laekumisedPerioodis(tehingud, allikaId, perioodiAlgus, perioodiLopp) {
  return (tehingud || [])
    .filter(tehing => tehing.tyyp === "tulu" && (tehing.tuluallikas || null) === allikaId
      && tehing.kuupaev >= perioodiAlgus && tehing.kuupaev <= perioodiLopp)
    .sort(uuemEnne);
}

// Perioodis laekunud lisatulu, mis on vaba raha: suunamata (suunatud: false) või vaba raha alla suunatud (suunatud: true, eesmärgita).
// See lisandub selle perioodi vabale rahale; eesmärgile suunatud lisatulu mitte (suunamine võtab selle vabast rahast maha).
// Ette arvestatud tulul (palk) suunatud välja pole, see on juba sissetulek()-is.
// Kontroll: näidisandmetes Lisatöö 180 (suunamata) → 180 (vaba raha 1265 + 180 = 1445, alles 1445 − 540 = 905); Lisatöö suunatud diivanile → 0
export function lisatuluVabaRahas(tehingud, perioodiAlgus, perioodiLopp) {
  let kokku = 0;
  (tehingud || []).forEach(tehing => {
    const vabaRahas = tehing.suunatud === false || (tehing.suunatud === true && !tehing.eesmark);
    if (tehing.tyyp === "tulu" && vabaRahas && tehing.kuupaev >= perioodiAlgus && tehing.kuupaev <= perioodiLopp) {
      kokku = kokku + (tehing.summa || 0);
    }
  });
  return umarda(kokku);
}

// Tuluallika olek perioodis:
// "laekunud" – selle allika tulu on perioodis laekunud (ühekordsel: üldse laekunud), viimase laekumise kuupäev ja summa;
// "kord_aastas" – kord aastas laekuv tulu, mis pole perioodis laekunud;
// "oodatud" – muidu; kuupäev on perioodi päev tuluallika päeva järgi (ühekordsel laekumise kuupäev), puudumisel null
// Kontroll näidisandmetest (10.09–09.10): Palk → laekunud "2026-09-10" 2100, Lisatöö → laekunud "2026-09-18" 180, Tulumaksu tagastus → kord_aastas
// Kontroll: uus ühekordne allikas 200 €, kuupaev "2026-09-30", tulu pole → { olek: "oodatud", kuupaev: "2026-09-30", summa: 200 }
// Kontroll: igakuine allikas paev 5, tulu pole → oodatud "2026-10-05" (5 < 10, seega perioodi teine kuu)
export function tuluallikaOlek(allikas, tehingud, perioodiAlgus, perioodiLopp) {
  const laekumised = (tehingud || [])
    .filter(tehing => tehing.tyyp === "tulu" && tehing.tuluallikas === allikas.id
      && (allikas.sagedus === "yhekordne" || (tehing.kuupaev >= perioodiAlgus && tehing.kuupaev <= perioodiLopp)))
    .sort((a, b) => a.kuupaev < b.kuupaev ? 1 : -1);
  if (laekumised.length > 0) {
    return { olek: "laekunud", kuupaev: laekumised[0].kuupaev, summa: laekumised[0].summa };
  }
  if (allikas.sagedus === "aasta") {
    return { olek: "kord_aastas", kuupaev: null, summa: allikas.summa };
  }
  if (allikas.sagedus === "yhekordne") {
    return { olek: "oodatud", kuupaev: allikas.kuupaev || null, summa: allikas.summa };
  }
  if (!allikas.paev) {
    return { olek: "oodatud", kuupaev: null, summa: allikas.summa };
  }
  // Päev perioodi esimeses kuus (kui see pole enne perioodi algust), muidu teises kuus
  // (lühemas kuus kuu viimane päev, nt paev 31 → 30.09)
  const kuu = allikas.paev >= Number(perioodiAlgus.slice(8)) ? perioodiAlgus.slice(0, 7) : perioodiLopp.slice(0, 7);
  const paev = palgapaevKuus(Number(kuu.slice(0, 4)), Number(kuu.slice(5)), allikas.paev);
  return { olek: "oodatud", kuupaev: kuu + "-" + (paev < 10 ? "0" : "") + paev, summa: allikas.summa };
}

// Tulud kalendrikuude kaupa (praegune kuu ees): kokku ja püsivad tulud (palk)
// Kontroll näidisandmetest (tana 2026-09-23, 6 kuud): sept 2280, aug 2160, juuli 2100, juuni 2250, mai 2100, apr 2410; püsiv igal kuul 2100
export function tuludKuudeKaupa(tehingud, tuluallikad, tana, kuid) {
  const [aasta, kuu] = tana.split("-").map(Number);
  const kuud = [];
  for (let i = 0; i < kuid; i++) {
    // Date.UTC oskab ka negatiivse kuuga: 2026, kuu -1 → detsember 2025
    const voti = new Date(Date.UTC(aasta, kuu - 1 - i, 1)).toISOString().slice(0, 7);
    let summa = 0;
    let pysiv = 0;
    (tehingud || []).forEach(tehing => {
      if (tehing.tyyp === "tulu" && tehing.kuupaev.slice(0, 7) === voti) {
        summa = summa + (tehing.summa || 0);
        const allikas = (tuluallikad || []).find(a => a.id === tehing.tuluallikas);
        if (allikas && allikas.tyyp === "pysiv") {
          pysiv = pysiv + (tehing.summa || 0);
        }
      }
    });
    kuud.push({ kuu: voti, summa: umarda(summa), pysiv: umarda(pysiv) });
  }
  return kuud;
}

// Põhitulu on stabiilne: vähemalt 3 kuul on püsiv tulu laekunud ja see on igal kuul sama suur
// Kontroll: näidisandmed (6 × 2100) → true; püsivad 2100, 2300, 2100 → false; ainult 2 kuud → false
export function pohituluStabiilne(kuud) {
  const summad = kuud.map(kuu => kuu.pysiv).filter(summa => summa > 0);
  return summad.length >= 3 && Math.max(...summad) === Math.min(...summad);
}

// Limiidi muutmise või uue kategooria mõju: kasutamata raha pärast muutust ja kas limiidid kokku läheksid üle vaba raha.
// kategooriaId = muudetav kategooria (uuel null, siis endine limiit 0); kasutamata = praegune kasutamata raha (planeerija.js kasutamataRaha)
// Kontroll (vaba 1265, limiidid 940, kasutamata 165): toit 350 → 400 → { parast: 115, uleVaba: false } (limiidid 990)
// Kontroll: uus kategooria 400 → { parast: −235, uleVaba: true } (limiidid 1340 > 1265); toit 350 → 300 → { parast: 215, uleVaba: false }
// Kontroll: uus limiteerimata (null) → { parast: 165, uleVaba: false }; toit 350 → null → { parast: 515, uleVaba: false }
export function limiidiMoju(vabaRaha, kategooriad, kasutamata, kategooriaId, uusLimiit) {
  const kategooria = kategooriad.find(k => k.id === kategooriaId);
  const vahe = (uusLimiit || 0) - ((kategooria && kategooria.limiit) || 0);
  return {
    parast: umarda(kasutamata - vahe),
    uleVaba: limiididKokku(kategooriad) + vahe > vabaRaha
  };
}

// Graafik: kulud iga päeva kohta perioodi algusest kuni "kuni" päevani (k.a), ka kuludeta päevad (0); kategooriaId puudub = kõik kulud.
// Uuem lõpus (vasakult paremale). Kontroll näidisandmetest (algus 2026-09-10, kuni 2026-09-23): 14 päeva, kokku 540;
//   viimased 7 (17.–23.09): 34, 55, 67, 17, 41, 22, 27 (nagu viimasedPaevad, aga vastupidi)
export function paevaKulud(tehingud, algus, kuni, kategooriaId) {
  const paevMs = 24 * 60 * 60 * 1000;
  const algusMs = Date.parse(algus + "T00:00:00Z");
  const paevi = Math.round((Date.parse(kuni + "T00:00:00Z") - algusMs) / paevMs) + 1;
  const paevad = [];
  for (let i = 0; i < paevi; i++) {
    const kuupaev = new Date(algusMs + i * paevMs).toISOString().slice(0, 10);
    let summa = 0;
    (tehingud || []).forEach(tehing => {
      if (tehing.tyyp === "kulu" && tehing.kuupaev === kuupaev && (!kategooriaId || tehing.kategooria === kategooriaId)) {
        summa = summa + (tehing.summa || 0);
      }
    });
    paevad.push({ kuupaev, summa: umarda(summa) });
  }
  return paevad;
}

// Kogunev summa päevade kaupa (iga päev = see päev + kõik eelmised): kategooria joon Ülevaate graafikul
// Kontroll: [10, 0, 25, 5] → [10, 10, 35, 40]; [] → []
export function kogunev(summad) {
  let kokku = 0;
  return summad.map(summa => {
    kokku = umarda(kokku + summa);
    return kokku;
  });
}

// Graafiku y-telg: 3 võrdset sammu, samm on "ilus" täisarv (1, 2, 5 × 10ⁿ, alates kümnetest ka 2,5 × 10ⁿ, nt 25, 250), et kõrgeim punkt
// mahuks (max = samm × 3). Kontroll: 67 → { samm: 25, max: 75 }; 2350 → { samm: 1000, max: 3000 }; 190 → { samm: 100, max: 300 };
//   7 → { samm: 5, max: 15 }; 0 → { samm: 10, max: 30 }
export function graafikuSkaala(suurim) {
  if (!(suurim > 0)) {
    return { samm: 10, max: 30 };
  }
  const tase = Math.max(Math.pow(10, Math.floor(Math.log10(suurim / 3))), 1);
  const kordajad = tase >= 10 ? [1, 2, 2.5, 5, 10] : [1, 2, 5, 10];
  const samm = kordajad.map(kordaja => kordaja * tase).find(voimalik => voimalik * 3 >= suurim);
  return { samm, max: samm * 3 };
}
