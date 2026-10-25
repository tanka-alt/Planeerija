// EelarveContextProvider.jsx – hoiab kõiki eelarve andmeid ühes kohas ja jagab neid lehtedele
import { useContext, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "./EelarveContext";
import { TeadeContext } from "./TeadeContext";
import { laeKulud, laeTulud, teisendaTehingud } from "../api/andmed";
import { planeerijaVastab } from "../api/planeerija";
import naidisandmed from "../andmed/naidisandmed";
import { parastKannet, parastValjakannet, onYhine, uuedKanded, jaotaKanneteks, vabaVarv } from "../arvutused/eesmargid";
import { umarda, isoKuupaev } from "../arvutused/yldine";
import { jargminePalgapaev } from "../arvutused/eelarve";
import { soovitused } from "../arvutused/assistent";
import { eesmargiNimi } from "../components/eesmargiNimi";
import { DEMOREZIIM } from "../seaded";

// Kategooriate järjekord: vaikekategooria "Muu" on alati olemas ja viimane, teised oma järjekorras (uus kategooria läheb "Muu" ette).
// Puuduv "Muu" (uus kasutaja, onboarding) lisatakse limiteerimatana; Eelarves ja Ülevaates on see näha alles siis, kui sinna on kulu lisatud
const MUU = { id: "muu", nimi: "Muu", ikoon: "muu", limiit: null, kaitstud: false };
function muuLopus(kategooriad) {
  const muu = kategooriad.find(kategooria => kategooria.id === "muu") || MUU;
  return kategooriad.filter(kategooria => kategooria.id !== "muu").concat(muu);
}

function EelarveContextProvider({ children }) {
  const { t } = useTranslation();
  const { naitaTeadet } = useContext(TeadeContext);

  // Tänane kuupäev kogu äpile (ka uue tehingu ja tulu kuupäev). Demorežiimis külmutatud näidisandmete päev (23.09.2026),
  // et esitluse numbrid klapiksid alati disainiga; muidu päris tänane kuupäev arvuti kella järgi
  const nyyd = new Date();
  const tana = DEMOREZIIM ? naidisandmed.tana : isoKuupaev(nyyd.getFullYear(), nyyd.getMonth() + 1, nyyd.getDate());

  // Andmed localStorage'ist, kui neid seal pole, siis Kertu näidisandmed
  // Varem salvestatud kasutajal pole bänneri välja: siis näidisandmete bänner (null = muster)
  const [kasutaja, setKasutaja] = useState({ banner: naidisandmed.kasutaja.banner, ...(JSON.parse(localStorage.getItem("kasutaja")) || naidisandmed.kasutaja) });
  // Kategooriad: "Muu" alati viimane (ka varem salvestatud andmetes, kus lisatud kategooria võis olla selle järel)
  const [kategooriad, setKategooriad] = useState(muuLopus(JSON.parse(localStorage.getItem("kategooriad")) || naidisandmed.kategooriad));
  // Kustutatud kategooriad (arhiiv): andmetes jäävad alles (vanade kulude nimi), Eelarve menüüs näidatakse ainult selle perioodi omi
  const [arhiiv, setArhiiv] = useState(JSON.parse(localStorage.getItem("kustutatudKategooriad")) || []);
  const [pysikulud, setPysikulud] = useState(JSON.parse(localStorage.getItem("pysikulud")) || naidisandmed.pysikulud);
  const [tuluallikad, setTuluallikad] = useState(JSON.parse(localStorage.getItem("tuluallikad")) || naidisandmed.tuluallikad);
  const [kontod, setKontod] = useState(JSON.parse(localStorage.getItem("kontod")) || naidisandmed.kontod);
  const [kaardid, setKaardid] = useState(JSON.parse(localStorage.getItem("kaardid")) || naidisandmed.kaardid);
  // Eesmärgid; kui varem salvestatud eesmärgil kandeid pole, tehakse need kogutud summast (jaotaKanneteks)
  const [eesmargid, setEesmargid] = useState((JSON.parse(localStorage.getItem("eesmargid")) || naidisandmed.eesmargid)
    .map(eesmark => eesmark.kanded ? eesmark : { ...eesmark, kanded: jaotaKanneteks(eesmark, tana, kasutaja.nimi.split(" ")[0]) }));
  const [tehingud, setTehingud] = useState(JSON.parse(localStorage.getItem("tehingud")) || naidisandmed.tehingud);

  // Kulud ja tulud tulevad mockAPI-st (src/api/andmed.js): esimesel avamisel, kui salvestatud tehinguid pole, ja
  // "Taasta näidisandmed" juures. laeb = laadija ekraanil. Seni ja vea korral on tehingud kohalikest näidisandmetest
  const [laeb, setLaeb] = useState(localStorage.getItem("tehingud") === null);
  const apiAlustatud = useRef(false);

  // Mõlemad päringud korraga, teisendus äpi tehinguteks ja salvestamine; vea korral teade ja kohalikud näidisandmed.
  // alus = andmed, mille järgi teisendatakse (kategooriad, tuluallikad, kontod, kasutaja)
  function laeApist(alus) {
    Promise.all([laeKulud(), laeTulud()])
      .then(([kulud, tulud]) => {
        const pohikonto = alus.kontod.find(konto => konto.pohikonto) || alus.kontod[0];
        const uued = teisendaTehingud(kulud, tulud, {
          kategooriad: alus.kategooriad, tuluallikad: alus.tuluallikad, kontoId: pohikonto ? pohikonto.id : null, tana, palgapaev: alus.kasutaja.palgapaev
        });
        setTehingud(uued);
        localStorage.setItem("tehingud", JSON.stringify(uued));
      })
      .catch(viga => {
        console.warn("Andmeid ei õnnestunud API-st laadida:", viga);
        setTehingud(naidisandmed.tehingud);
        naitaTeadet(t("api.viga"));
      })
      .finally(() => setLaeb(false));
  }

  // Esimene avamine: kui salvestatud tehinguid pole, laetakse need API-st (ainult üks kord, ka StrictMode'i topeltkäivitusel)
  useEffect(() => {
    if (laeb && !apiAlustatud.current) {
      apiAlustatud.current = true;
      laeApist({ kategooriad, tuluallikad, kontod, kasutaja });
    }
    // Ainult avamisel: hilisemad muudatused ei tohi uut laadimist käivitada
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Kas kasutaja on sisse logitud (näidis: backendi veel pole, hoitakse localStorage'is)
  const [sisselogitud, setSisselogitud] = useState(JSON.parse(localStorage.getItem("sisselogitud")) || false);

  // Peidetud soovitused ("Hiljem", "Selge", sulgemine): { soovituse id: kuupäev, milleni see on peidetud }
  const [peidetudSoovitused, setPeidetudSoovitused] = useState(JSON.parse(localStorage.getItem("peidetudSoovitused")) || {});

  // Peidab soovituse kuni antud kuupäevani (arvutused/assistent.js annab kuupäeva tegevuse juures: peidaKuni)
  function peidaSoovitus(id, kuni) {
    setPeidetudSoovitused(vanad => {
      const uued = { ...vanad };
      uued[id] = kuni;
      localStorage.setItem("peidetudSoovitused", JSON.stringify(uued));
      return uued;
    });
  }

  // "Hiljem" alla peidetud soovitused tagasi (Planeerija seaded)
  function lahtestaPeidetud() {
    setPeidetudSoovitused({});
    localStorage.removeItem("peidetudSoovitused");
  }

  // Planeerija seaded (K1, K6a): { naitaSoovitusi, ai } (ai = AI sõnastus ja vestlus); localStorage võti "planeerijaSeaded"
  const [planeerijaSeaded, setPlaneerijaSeaded] = useState({ naitaSoovitusi: true, ai: true, ...JSON.parse(localStorage.getItem("planeerijaSeaded")) });
  function muudaPlaneerijaSeadeid(muutused) {
    setPlaneerijaSeaded(vanad => {
      const uued = { ...vanad, ...muutused };
      localStorage.setItem("planeerijaSeaded", JSON.stringify(uued));
      return uued;
    });
  }

  // AI-paus: server ei vastanud (vestlus paneb aiPuhkab = true). Ei salvestata: seadete lüliti jääb samaks, aga senikaua
  // töötab äpp nagu AI väljas (aiSees = false). Pausi ajal kontrollitakse iga 30 s, kas server vastab; vastab → AI tagasi
  const [aiPuhkab, setAiPuhkab] = useState(false);
  const aiSees = planeerijaSeaded.ai !== false && !aiPuhkab;
  useEffect(() => {
    if (!aiPuhkab) {
      return;
    }
    const taimer = setInterval(() => {
      planeerijaVastab().then(vastab => {
        if (vastab) {
          setAiPuhkab(false);
        }
      });
    }, 30000);
    return () => {
      clearInterval(taimer);
    };
  }, [aiPuhkab]);

  // Teavituste seaded (K4, ainult seadistus, päris teavitusi ei saadeta): localStorage võti "teavitused"; puuduv väli = disaini algolek
  const [teavitused, setTeavitused] = useState({ limiit: true, palgapaev: true, edusammud: true, yhised: true, vaikneAeg: false,
    ...JSON.parse(localStorage.getItem("teavitused")) });
  function muudaTeavitusi(muutused) {
    setTeavitused(vanad => {
      const uued = { ...vanad, ...muutused };
      localStorage.setItem("teavitused", JSON.stringify(uued));
      return uued;
    });
  }

  // PIN-kood või biomeetria (K5, ainult seadistus): localStorage võti "pinKood" (true / false)
  const [pinKood, setPinKood] = useState(JSON.parse(localStorage.getItem("pinKood")) || false);
  function muudaPinKoodi(uus) {
    setPinKood(uus);
    localStorage.setItem("pinKood", JSON.stringify(uus));
  }

  // Eesmärgid valitud keeles: näidisandmete eesmärkide vaikenimed tõlgitud (eesmargiNimi.js). Lehed, soovitused ja Planeerija
  // saavad need (Provideri väärtus "eesmargid"); salvestatakse alati "eesmargid" olek, nii et nimi jääb keelest sõltumatuks
  const eesmargidKeeles = eesmargid.map(eesmark => ({ ...eesmark, nimi: eesmargiNimi(eesmark, t) }));

  // Aktiivsed soovitused (arvutused/assistent.js), arvutatakse iga kord, kui andmed muutuvad. Kui soovitused on seadetes
  // välja lülitatud, on nimekiri tühi: Planeeri soovituste aken, vihjeread ja mulli täpp kaovad (staatused jäävad)
  const aktiivsedSoovitused = planeerijaSeaded.naitaSoovitusi
    ? soovitused({ kasutaja, kategooriad, tehingud, eesmargid: eesmargidKeeles, tuluallikad, pysikulud }, tana, peidetudSoovitused)
    : [];

  // Nähtud soovitused: kui mõnda aktiivset soovitust pole Planeeri lehel veel nähtud, on Planeeri mullil täpp (R6 ei loe)
  const [nahtudSoovitused, setNahtudSoovitused] = useState(JSON.parse(localStorage.getItem("nahtudSoovitused")) || []);
  const lugemata = aktiivsedSoovitused.some(soovitus => soovitus.reegel !== "R6" && !nahtudSoovitused.includes(soovitus.id));

  // Märgib praegused soovitused nähtuks (Planeeri lehel); midagi ei muuda, kui uusi pole
  function margiSoovitusedNahtuks() {
    const uued = aktiivsedSoovitused.map(soovitus => soovitus.id).filter(id => !nahtudSoovitused.includes(id));
    if (uued.length > 0) {
      const koik = nahtudSoovitused.concat(uued);
      setNahtudSoovitused(koik);
      localStorage.setItem("nahtudSoovitused", JSON.stringify(koik));
    }
  }

  // Plaanide ajalugu: kinnitatud soovitused ja planeerija plaanid (uuem ees), igaühel andmed "Võta tagasi" jaoks
  const [plaanid, setPlaanid] = useState(JSON.parse(localStorage.getItem("plaanid")) || []);

  // Lisab plaani nimekirja algusesse; tagastab plaani koos id ja kuupäevaga ("Võta tagasi" kasutab ainult seda objekti)
  function lisaPlaan(plaan) {
    const uus = { ...plaan, id: Math.max(0, ...plaanid.map(olemasolev => olemasolev.id)) + 1, kuupaev: tana };
    setPlaanid(vanad => {
      const uued = [uus].concat(vanad);
      localStorage.setItem("plaanid", JSON.stringify(uued));
      return uued;
    });
    return uus;
  }

  // Asendab plaani sama id-ga (R8 plaani muutmine ja selle tagasivõtmine); tagastab plaani
  function asendaPlaan(plaan) {
    setPlaanid(vanad => {
      const uued = vanad.map(vana => vana.id === plaan.id ? plaan : vana);
      localStorage.setItem("plaanid", JSON.stringify(uued));
      return uued;
    });
    return plaan;
  }

  // R8 kärbe kehtib palgapäevani: uues perioodis saavad kärbitud limiidid kärbitud summa tagasi (avamisel; plaan jätab meelde)
  useEffect(() => {
    plaanid.filter(plaan => plaan.karped && plaan.karped.length > 0 && !plaan.karpedTaastatud && plaan.karped[0].kuni <= tana)
      .forEach(plaan => {
        muudaLimiite(plaan.karped.map(rida => {
          const kategooria = kategooriad.find(k => k.id === rida.id);
          return { id: rida.id, limiit: umarda((kategooria ? kategooria.limiit : rida.uus) + rida.praegu - rida.uus) };
        }));
        asendaPlaan({ ...plaan, karpedTaastatud: true });
      });
    // Ainult avamisel
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Muudab kategooriate limiite: [{ id, limiit }]
  function muudaLimiite(muutused) {
    setKategooriad(vanad => {
      const uued = vanad.map(kategooria => {
        const muutus = muutused.find(m => m.id === kategooria.id);
        return muutus ? { ...kategooria, limiit: muutus.limiit } : kategooria;
      });
      localStorage.setItem("kategooriad", JSON.stringify(uued));
      return uued;
    });
  }

  // Muudab eesmärgi plaanitud kuist sissemakset
  function muudaSissemakset(eesmarkId, summa) {
    setEesmargid(vanad => {
      const uued = vanad.map(eesmark => eesmark.id === eesmarkId ? { ...eesmark, plaanitudKuus: summa } : eesmark);
      localStorage.setItem("eesmargid", JSON.stringify(uued));
      return uued;
    });
  }

  // Peatab eesmärgi sissemaksed kuni kuupäevani (R7 või käsitsi). saaja = { eesmarkId, summa }: see eesmärk saab sama ajani
  // ajutise lisa (ajutineLisa), või null (käsitsi peatamine, vabanev raha jääb kasutamata rahaks). Peatus lõpeb ise (kuupäev)
  function peataEesmark(eesmarkId, kuni, saaja) {
    setEesmargid(vanad => {
      const uued = vanad.map(eesmark => {
        if (eesmark.id === eesmarkId) {
          return { ...eesmark, peatatudKuni: kuni };
        }
        if (saaja && eesmark.id === saaja.eesmarkId) {
          return { ...eesmark, ajutineLisa: { summa: saaja.summa, kuni, doonor: eesmarkId } };
        }
        return eesmark;
      });
      localStorage.setItem("eesmargid", JSON.stringify(uued));
      return uued;
    });
  }

  // Lõpetab peatuse kohe ("Jätka sissemakseid", "Võta tagasi"): peatus ja selle eesmärgi antud ajutine lisa kaovad,
  // samuti peatuse plaan plaanide ajaloost
  function jatkaEesmarki(eesmarkId) {
    setEesmargid(vanad => {
      const uued = vanad.map(eesmark => {
        if (eesmark.id === eesmarkId) {
          return { ...eesmark, peatatudKuni: null };
        }
        if (eesmark.ajutineLisa && eesmark.ajutineLisa.doonor === eesmarkId) {
          return { ...eesmark, ajutineLisa: null };
        }
        return eesmark;
      });
      localStorage.setItem("eesmargid", JSON.stringify(uued));
      return uued;
    });
    setPlaanid(vanad => {
      const uued = vanad.filter(plaan => !(plaan.tyyp === "peatamine" && plaan.eesmarkId === eesmarkId));
      localStorage.setItem("plaanid", JSON.stringify(uued));
      return uued;
    });
  }

  // R8 ost: eesmärgid ootele või ootelt tagasi. read = [{ eesmarkId, praegu, uus, kuni }]: uus 0 → peatus kuni kuupäevani,
  // muidu ajutine vähendus (praegu − uus) kuni kuupäevani; tagasi = true eemaldab need
  function panOotele(read, tagasi) {
    if (read.length === 0) {
      return;
    }
    setEesmargid(vanad => {
      const uued = vanad.map(eesmark => {
        const rida = read.find(r => r.eesmarkId === eesmark.id);
        if (!rida) {
          return eesmark;
        }
        if (tagasi) {
          return { ...eesmark, peatatudKuni: rida.uus === 0 ? null : eesmark.peatatudKuni, ajutineVahendus: null };
        }
        return rida.uus === 0
          ? { ...eesmark, peatatudKuni: rida.kuni }
          : { ...eesmark, ajutineVahendus: { summa: umarda(rida.praegu - rida.uus), kuni: rida.kuni } };
      });
      localStorage.setItem("eesmargid", JSON.stringify(uued));
      return uued;
    });
  }

  // R8 ost (vestlusest, PlaneerijaReeglid.md): uus eesmärk (sihtsumma = ostu summa, kuumakse, tähtaeg = valmimise kuu),
  // suunamata lisatulu ja teised allikad (säästukonto, eesmärgid väljakandega, selle kuu ülejääk, kärbitud limiidid) kohe sinna,
  // vajadusel teised eesmärgid ootele; kärbe kehtib palgapäevani. Plaani muutmisel (m.plaanId): sama eesmärgi uus kuumakse
  // ja tähtaeg, endised ootele pandud tagasi ja uued ootele; plaan jätab eelmise kuju meelde ("Võta tagasi" taastab selle)
  function rakendaOst(m) {
    const vana = m.plaanId ? plaanid.find(plaan => plaan.id === m.plaanId) : null;
    if (vana) {
      panOotele(vana.ootele, true);
      muudaEesmarki(vana.eesmarkId, { plaanitudKuus: m.kuus, tahtaeg: m.tahtaeg });
      panOotele(m.ootele, false);
      return asendaPlaan({ ...vana, kuus: m.kuus, kuud: m.kuud, tahtaeg: m.tahtaeg, ootele: m.ootele, eelmine: vana });
    }
    const id = lisaEesmark({ nimi: m.nimi, ikoon: "buy", varv: vabaVarv(eesmargid), pilt: null, sihtsumma: m.summa, kogutud: 0,
      tahtaeg: m.tahtaeg, plaanitudKuus: m.kuus, liikmed: [] });
    const kohe = [];
    m.kohetehingud.forEach(rida => {
      const tehing = tehingud.find(el => el.id === rida.tehingId && !el.suunatud);
      if (tehing) {
        suunaTulu(tehing, id, false, rida.summa);
        kohe.push({ tehingId: tehing.id, konto: tehing.konto, summa: rida.summa });
      }
    });
    const pohikonto = (kontod.find(konto => konto.pohikonto) || kontod[0]).id;
    const karbe = umarda((m.karped || []).reduce((kokku, rida) => kokku + rida.praegu - rida.uus, 0));
    const allikad = (m.allikad || []).concat(karbe > 0 ? [{ tyyp: "karbe", summa: karbe }] : [])
      .map(rida => ({ ...rida, kontoId: rida.kontoId || pohikonto }));
    allikad.forEach(rida => {
      if (rida.tyyp === "eesmark") {
        kanna(rida.eesmarkId, rida.kontoId, -rida.summa);
      }
      kanna(id, rida.kontoId, rida.summa);
    });
    const karped = (m.karped || []).map(rida => ({ ...rida, kuni: jargminePalgapaev(tana, kasutaja.palgapaev) }));
    muudaLimiite(karped.map(rida => ({ id: rida.id, limiit: rida.uus })));
    panOotele(m.ootele, false);
    return lisaPlaan({ tyyp: "ost", eesmarkId: id, nimi: m.nimi, summa: m.summa, tehingud: kohe, allikad, karped, kuus: m.kuus, kuud: m.kuud,
      tahtaeg: m.tahtaeg, ootele: m.ootele, aadress: "/eesmargid/" + id });
  }

  // Kinnitab soovituse ja lisab selle plaanide ajalukku: R1 uued limiidid, R3 suurem sissemakse, R4 lisatulu suunamine,
  // R7 eesmärgi peatamine koos ajutise lisaga teisele eesmärgile, R8 (vestluse ost) uus eesmärk, R9 uus eelarve kategooria. Tagastab plaani ("Võta tagasi" jaoks)
  function rakendaSoovitus(soovitus) {
    const muudatused = soovitus.muudatused;
    // R9 (vestlus): uus eelarve kategooria; plaanis kategooria id ("Võta tagasi" eemaldab selle)
    if (soovitus.reegel === "eelarve") {
      const id = lisaKategooria({ nimi: muudatused.nimi, ikoon: muudatused.ikoon, limiit: muudatused.limiit });
      return lisaPlaan({ tyyp: "eelarve", kategooriaId: id, nimi: muudatused.nimi, limiit: muudatused.limiit, aadress: "/eelarve/" + id });
    }
    if (soovitus.reegel === "R7") {
      const { peata, saaja, kuni } = muudatused;
      peataEesmark(peata.eesmarkId, kuni, { eesmarkId: saaja.eesmarkId, summa: saaja.lisa.summa });
      return lisaPlaan({ tyyp: "peatamine", eesmarkId: peata.eesmarkId, nimi: peata.nimi, kuni, saajaId: saaja.eesmarkId,
        saajaNimi: saaja.nimi, summa: saaja.lisa.summa, aadress: "/eesmargid/" + peata.eesmarkId });
    }
    if (soovitus.reegel === "R8") {
      return rakendaOst(muudatused);
    }
    if (soovitus.reegel === "R1") {
      muudaLimiite(muudatused.kategooriad.map(k => ({ id: k.id, limiit: k.uus })));
      return lisaPlaan({ tyyp: "limiidid", kategooriad: muudatused.kategooriad, aadress: "/eelarve" });
    }
    if (soovitus.reegel === "R3") {
      const muutus = muudatused.eesmargid[0];
      const eesmark = eesmargidKeeles.find(el => el.id === muutus.id);
      muudaSissemakset(muutus.id, muutus.plaanitudKuus.uus);
      return lisaPlaan({ tyyp: "sissemakse", eesmarkId: muutus.id, nimi: eesmark.nimi, praegu: muutus.plaanitudKuus.praegu,
        uus: muutus.plaanitudKuus.uus, aadress: "/eesmargid/" + muutus.id });
    }
    const tehing = tehingud.find(el => el.id === muudatused.suuna.tehingId);
    const eesmark = eesmargidKeeles.find(el => el.id === muudatused.suuna.eesmarkId);
    suunaTulu(tehing, muudatused.suuna.eesmarkId);
    return lisaPlaan({ tyyp: "suunamine", tehingId: tehing.id, konto: tehing.konto, summa: tehing.summa, marge: tehing.marge,
      eesmarkId: eesmark ? eesmark.id : null, nimi: eesmark ? eesmark.nimi : null,
      aadress: eesmark ? "/eesmargid/" + eesmark.id : "/eelarve?vaade=tulud" });
  }

  // Võtab plaani tagasi (endised summad) ja eemaldab selle plaanide ajaloost.
  // Muudetud R8 plaan (eelmine olemas) läheb tagasi eelmisele kujule; muidu R8: lisatulu tagasi suunamata, ootel eesmärgid tagasi, eesmärk ära
  function votaPlaanTagasi(plaan) {
    // Uus eelarve kategooria tagasi: kuludeta kustutatakse jäljetult, kuludega läheb arhiivi (kulud jäävad selle nime alla)
    if (plaan.tyyp === "eelarve") {
      if (tehingud.some(tehing => tehing.kategooria === plaan.kategooriaId)) {
        arhiveeriKategooria(plaan.kategooriaId);
      } else {
        kustutaKategooria(plaan.kategooriaId);
      }
    }
    if (plaan.tyyp === "ost" && plaan.eelmine) {
      panOotele(plaan.ootele, true);
      muudaEesmarki(plaan.eesmarkId, { plaanitudKuus: plaan.eelmine.kuus, tahtaeg: plaan.eelmine.tahtaeg });
      panOotele(plaan.eelmine.ootele, false);
      asendaPlaan(plaan.eelmine);
      return;
    }
    if (plaan.tyyp === "ost") {
      plaan.tehingud.forEach(rida => suunaTulu({ id: rida.tehingId, konto: rida.konto, summa: rida.summa }, plaan.eesmarkId, true));
      (plaan.allikad || []).forEach(rida => {
        kanna(plaan.eesmarkId, rida.kontoId, -rida.summa);
        if (rida.tyyp === "eesmark") {
          kanna(rida.eesmarkId, rida.kontoId, rida.summa);
        }
      });
      if (!plaan.karpedTaastatud) {
        muudaLimiite((plaan.karped || []).map(rida => ({ id: rida.id, limiit: rida.praegu })));
      }
      panOotele(plaan.ootele, true);
    }
    if (plaan.tyyp === "limiidid" || plaan.tyyp === "auto") {
      muudaLimiite(plaan.kategooriad.map(k => ({ id: k.id, limiit: k.praegu })));
    }
    if (plaan.tyyp === "sissemakse") {
      muudaSissemakset(plaan.eesmarkId, plaan.praegu);
    }
    if (plaan.tyyp === "suunamine") {
      suunaTulu({ id: plaan.tehingId, konto: plaan.konto, summa: plaan.summa }, plaan.eesmarkId, true);
    }
    if (plaan.tyyp === "peatamine") {
      jatkaEesmarki(plaan.eesmarkId);
    }
    // Planeerija plaan ja R8 ost: loodud eesmärk ära; Auto: säästudest võetud summa tagasi säästukontole
    if (plaan.tyyp === "auto" || plaan.tyyp === "ost") {
      setEesmargid(vanad => {
        const uued = vanad.filter(eesmark => eesmark.id !== plaan.eesmarkId);
        localStorage.setItem("eesmargid", JSON.stringify(uued));
        return uued;
      });
      if (plaan.saastud > 0) {
        setKontod(vanad => {
          const uued = vanad.map(konto => konto.id === plaan.kontoId ? { ...konto, jaak: umarda(konto.jaak + plaan.saastud) } : konto);
          localStorage.setItem("kontod", JSON.stringify(uued));
          return uued;
        });
      }
    }
    setPlaanid(vanad => {
      const uued = vanad.filter(el => el.id !== plaan.id);
      localStorage.setItem("plaanid", JSON.stringify(uued));
      return uued;
    });
  }

  // Sisselogimine (näidis): laeb Kertu andmed. Väljalogimisel andmed jäävad alles
  function logiSisse() {
    lahtestaNaidisandmed();
    setSisselogitud(true);
    localStorage.setItem("sisselogitud", JSON.stringify(true));
  }

  function logiValja() {
    setSisselogitud(false);
    localStorage.removeItem("sisselogitud");
  }

  // Registreerimine (näidis, päris kontot ei looda): uus tühi kasutaja ilma Kertu andmeteta, sisse logitud.
  // Palgapäev 10 ja Palgakonto on vaikimisi, et lehed töötaksid; alustamine määrab palgapäeva, tulud, püsikulud ja limiidid
  function looKonto(nimi, epost) {
    const andmed = {
      kasutaja: { nimi, epost, telefon: "", palgapaev: 10, varv: "roosa", pilt: null, banner: null, alustatud: false },
      kategooriad: [],
      pysikulud: [],
      tuluallikad: [],
      kontod: [{ id: "palgakonto", nimi: "Palgakonto", pank: null, numbrid: null, pohikonto: true, jaak: 0, varv: "eukalypt" }],
      kaardid: [],
      eesmargid: [],
      tehingud: []
    };
    setKasutaja(andmed.kasutaja);
    setKategooriad(muuLopus(andmed.kategooriad));
    setArhiiv([]);
    localStorage.removeItem("kustutatudKategooriad");
    setPysikulud(andmed.pysikulud);
    setTuluallikad(andmed.tuluallikad);
    setKontod(andmed.kontod);
    setKaardid(andmed.kaardid);
    setEesmargid(andmed.eesmargid);
    setTehingud(andmed.tehingud);
    tyhjendaAssistent();
    ["kasutaja", "kategooriad", "pysikulud", "tuluallikad", "kontod", "kaardid", "eesmargid", "tehingud"].forEach(voti => {
      localStorage.setItem(voti, JSON.stringify(andmed[voti]));
    });
    setSisselogitud(true);
    localStorage.setItem("sisselogitud", JSON.stringify(true));
  }

  // Lisab tehingu ja salvestab; tagastab uue tehingu id (näiteks "Võta tagasi" jaoks)
  function lisaTehing(tehing) {
    const id = Math.max(0, ...tehingud.map(olemasolev => olemasolev.id)) + 1;
    const uued = tehingud.concat({ ...tehing, id });
    setTehingud(uued);
    localStorage.setItem("tehingud", JSON.stringify(uued));
    // Konto jääk muutub tehingu summa võrra (tulu +, kulu −)
    muudaKontoJaaki(tehing.konto, tehing.tyyp === "tulu" ? tehing.summa : -tehing.summa);
    return id;
  }

  // Kustutab tehingu ("Võta tagasi") ja võtab konto jäägi muutuse tagasi. Tehing antakse kaasa tervikuna (id, summa, tyyp, konto),
  // sest teate nupust kutsudes ei pruugi lehe tehingute nimekirjas uut tehingut veel olla. setTehingud(vanad => ...) saab alati
  // kõige värskemad tehingud
  function kustutaTehing(tehing) {
    setTehingud(vanad => {
      const alles = vanad.filter(olemasolev => olemasolev.id !== tehing.id);
      localStorage.setItem("tehingud", JSON.stringify(alles));
      return alles;
    });
    muudaKontoJaaki(tehing.konto, tehing.tyyp === "tulu" ? -tehing.summa : tehing.summa);
  }

  // Profiili muutmine (K2): nimi, e-post, telefon, pilt, värv (pildita esitähe taust), bänner. Eesmärkidel on kasutaja eesnimi ja värv
  // (liikmed, kanded), seega uus eesnimi ja värv lähevad ka sinna. Tagastab endised väärtused ("Võta tagasi" = muudaProfiili(endised))
  function muudaProfiili(muutused) {
    const endised = { nimi: kasutaja.nimi, epost: kasutaja.epost, telefon: kasutaja.telefon || "", pilt: kasutaja.pilt, varv: kasutaja.varv,
      banner: kasutaja.banner };
    const vana = kasutaja.nimi.split(" ")[0];
    const uus = muutused.nimi.split(" ")[0];
    setKasutaja(vanaKasutaja => {
      const uusKasutaja = { ...vanaKasutaja, ...muutused };
      localStorage.setItem("kasutaja", JSON.stringify(uusKasutaja));
      return uusKasutaja;
    });
    if (vana !== uus || muutused.varv !== kasutaja.varv) {
      setEesmargid(vanad => {
        const uued = vanad.map(eesmark => ({
          ...eesmark,
          liikmed: eesmark.liikmed.map(liige => liige.nimi === vana ? { ...liige, nimi: uus, varv: muutused.varv } : liige),
          kanded: (eesmark.kanded || []).map(kanne => kanne.liige === vana ? { ...kanne, liige: uus } : kanne)
        }));
        localStorage.setItem("eesmargid", JSON.stringify(uued));
        return uued;
      });
    }
    return endised;
  }

  // Kannab summa kontolt eesmärgile: eesmärgi kogutud (ühisel eesmärgil ka kasutaja panus) suureneb, konto jääk väheneb.
  // Negatiivne summa võtab kande tagasi ("Võta tagasi") või kannab raha eesmärgilt kontole (väljakanne), setX(vanad => ...) nagu kustutaTehing juures.
  // Kanne läheb ka eesmärgi kannete nimekirja (uuedKanded: "Võta tagasi" kustutab viimase kande).
  // Väljakanne (negatiivne summa) võtab kõigepealt kasutaja panusest, ülejäänu teiste panustest (parastValjakannet)
  function kanna(eesmarkId, kontoId, summa) {
    const kandja = kasutaja.nimi.split(" ")[0];
    setEesmargid(vanad => {
      const uued = vanad.map(eesmark => eesmark.id === eesmarkId
        ? { ...(summa < 0 ? parastValjakannet(eesmark, -summa, kandja) : parastKannet(eesmark, summa, kandja)), kanded: uuedKanded(eesmark.kanded, summa, kandja, tana) }
        : eesmark);
      localStorage.setItem("eesmargid", JSON.stringify(uued));
      return uued;
    });
    setKontod(vanad => {
      const uued = vanad.map(konto => konto.id === kontoId ? { ...konto, jaak: umarda(konto.jaak - summa) } : konto);
      localStorage.setItem("kontod", JSON.stringify(uued));
      return uued;
    });
  }

  // Lisab konto (K3; kontod on eraldiseisvad, arvutusi ei muuda); id on "konto-1", "konto-2" … Uus põhikonto võtab teistelt
  // põhikonto märke ära (põhikonto on ainult üks). Tagastab { id, endinePohikonto } "Võta tagasi" jaoks
  function lisaKonto(konto) {
    let n = 1;
    while (kontod.some(k => k.id === "konto-" + n)) {
      n++;
    }
    const id = "konto-" + n;
    const endine = kontod.find(k => k.pohikonto);
    setKontod(vanad => {
      const uued = vanad.map(k => konto.pohikonto ? { ...k, pohikonto: false } : k).concat({ ...konto, id });
      localStorage.setItem("kontod", JSON.stringify(uued));
      return uued;
    });
    return { id, endinePohikonto: konto.pohikonto && endine ? endine.id : null };
  }

  // Kustutab konto ("Võta tagasi" uuele kontole); endinePohikonto saab põhikonto märke tagasi
  function kustutaKonto(id, endinePohikonto) {
    setKontod(vanad => {
      const uued = vanad.filter(k => k.id !== id).map(k => k.id === endinePohikonto ? { ...k, pohikonto: true } : k);
      localStorage.setItem("kontod", JSON.stringify(uued));
      return uued;
    });
  }

  // Kustutab konto koos sellega seotud kaartidega (viimast kontot lehel kustutada ei saa). Põhikonto kustutamisel saab põhikontoks
  // nimekirjas esimene teine konto. Tagastab { konto, indeks, kaardid } "Võta tagasi" jaoks. Tehingud ja tuluallikad jäävad
  // (konto nimi jääb neil tühjaks)
  function eemaldaKonto(id) {
    const tagasi = { konto: kontod.find(k => k.id === id), indeks: kontod.findIndex(k => k.id === id), kaardid: kaardid.filter(k => k.konto === id) };
    const jargmine = kontod.find(k => k.id !== id);
    kustutaKonto(id, tagasi.konto.pohikonto && jargmine ? jargmine.id : null);
    setKaardid(vanad => {
      const uued = vanad.filter(k => k.konto !== id);
      localStorage.setItem("kaardid", JSON.stringify(uued));
      return uued;
    });
    return tagasi;
  }

  // Taastab kustutatud konto samale kohale ja selle kaardid (kaardid id järjekorras); põhikonto saab märke tagasi
  function taastaKonto(tagasi) {
    setKontod(vanad => {
      const uued = vanad.map(k => tagasi.konto.pohikonto ? { ...k, pohikonto: false } : k);
      uued.splice(tagasi.indeks, 0, tagasi.konto);
      localStorage.setItem("kontod", JSON.stringify(uued));
      return uued;
    });
    tagasi.kaardid.forEach(taastaKaart);
  }

  // Taastab kustutatud kaardi (id järjekorras)
  function taastaKaart(kaart) {
    setKaardid(vanad => {
      const uued = vanad.concat(kaart).sort((a, b) => a.id - b.id);
      localStorage.setItem("kaardid", JSON.stringify(uued));
      return uued;
    });
  }

  // Lisab pangakaardi (K3), id = suurim + 1; tagastab id. kustutaKaart(id) = "Võta tagasi"
  function lisaKaart(kaart) {
    const id = Math.max(0, ...kaardid.map(k => k.id)) + 1;
    setKaardid(vanad => {
      const uued = vanad.concat({ ...kaart, id });
      localStorage.setItem("kaardid", JSON.stringify(uued));
      return uued;
    });
    return id;
  }

  function kustutaKaart(id) {
    setKaardid(vanad => {
      const uued = vanad.filter(k => k.id !== id);
      localStorage.setItem("kaardid", JSON.stringify(uued));
      return uued;
    });
  }

  // Lisab kategooria ja salvestab; id on "oma-1", "oma-2" … (vaikimisi kategooriate id-d on tõlkevõtmed, nt "toit"). Tagastab id
  function lisaKategooria(kategooria) {
    // Arhiivis olevate id-sid ei kasutata uuesti (nende kulud viitavad neile)
    let n = 1;
    while (kategooriad.concat(arhiiv).some(k => k.id === "oma-" + n)) {
      n++;
    }
    const id = "oma-" + n;
    setKategooriad(vanad => {
      const uued = muuLopus(vanad.concat({ ...kategooria, id, kaitstud: false }));
      localStorage.setItem("kategooriad", JSON.stringify(uued));
      return uued;
    });
    return id;
  }

  // Muudab kategooria välju (nimi, ikoon, limiit)
  function muudaKategooriat(id, muutused) {
    setKategooriad(vanad => {
      const uued = vanad.map(kategooria => kategooria.id === id ? { ...kategooria, ...muutused } : kategooria);
      localStorage.setItem("kategooriad", JSON.stringify(uued));
      return uued;
    });
  }

  // Kustutab kategooria jäljetult ("Võta tagasi" uuele kategooriale)
  function kustutaKategooria(id) {
    setKategooriad(vanad => {
      const uued = vanad.filter(kategooria => kategooria.id !== id);
      localStorage.setItem("kategooriad", JSON.stringify(uued));
      return uued;
    });
  }

  // Kustutab kategooria arhiivi: limiit kaob kohe, kulud jäävad selle kategooria alla (perioodi kulutatud summas sees).
  // Arhiivis on kustutamise päev ja koht nimekirjas, et taastamine paneks selle samale kohale. Tagastab arhiivi kirje ("Võta tagasi" jaoks)
  function arhiveeriKategooria(id) {
    const indeks = kategooriad.findIndex(kategooria => kategooria.id === id);
    const kirje = { ...kategooriad[indeks], kustutatud: tana, indeks };
    setKategooriad(vanad => {
      const uued = vanad.filter(olemasolev => olemasolev.id !== id);
      localStorage.setItem("kategooriad", JSON.stringify(uued));
      return uued;
    });
    setArhiiv(vanad => {
      const uued = vanad.filter(olemasolev => olemasolev.id !== id).concat(kirje);
      localStorage.setItem("kustutatudKategooriad", JSON.stringify(uued));
      return uued;
    });
    return kirje;
  }

  // Taastab arhiivi kirje samale kohale sama limiidiga (Eelarve menüü "Kustutatud eelarved" ja "Võta tagasi" kustutamisele)
  function taastaKategooria(kirje) {
    const kategooria = { ...kirje };
    const indeks = kategooria.indeks;
    delete kategooria.kustutatud;
    delete kategooria.indeks;
    setArhiiv(vanad => {
      const uued = vanad.filter(olemasolev => olemasolev.id !== kirje.id);
      localStorage.setItem("kustutatudKategooriad", JSON.stringify(uued));
      return uued;
    });
    setKategooriad(vanad => {
      const uued = vanad.filter(olemasolev => olemasolev.id !== kirje.id);
      uued.splice(indeks, 0, kategooria);
      const jarjestatud = muuLopus(uued);
      localStorage.setItem("kategooriad", JSON.stringify(jarjestatud));
      return jarjestatud;
    });
  }

    // Lisab püsikulu ja salvestab; tagastab uue püsikulu id. Püsikulude muutmine muudab vaba raha kõikjal (kõik lehed loevad sama olekut)
  function lisaPysikulu(pysikulu) {
    const id = Math.max(0, ...pysikulud.map(olemasolev => olemasolev.id)) + 1;
    setPysikulud(vanad => {
      const uued = vanad.concat({ ...pysikulu, id });
      localStorage.setItem("pysikulud", JSON.stringify(uued));
      return uued;
    });
    return id;
  }

  // Muudab püsikulu välju (nimi, summa, maksepäev)
  function muudaPysikulu(id, muutused) {
    setPysikulud(vanad => {
      const uued = vanad.map(pysikulu => pysikulu.id === id ? { ...pysikulu, ...muutused } : pysikulu);
      localStorage.setItem("pysikulud", JSON.stringify(uued));
      return uued;
    });
  }

  // Kustutab püsikulu; tagastab selle ja koha nimekirjas "Võta tagasi" jaoks
  function kustutaPysikulu(pysikulu) {
    const tagasi = { pysikulu, indeks: pysikulud.findIndex(p => p.id === pysikulu.id) };
    setPysikulud(vanad => {
      const uued = vanad.filter(p => p.id !== pysikulu.id);
      localStorage.setItem("pysikulud", JSON.stringify(uued));
      return uued;
    });
    return tagasi;
  }

  // "Võta tagasi" kustutamisele: püsikulu samale kohale tagasi
  function taastaPysikulu(tagasi) {
    setPysikulud(vanad => {
      const uued = vanad.slice();
      uued.splice(tagasi.indeks, 0, tagasi.pysikulu);
      localStorage.setItem("pysikulud", JSON.stringify(uued));
      return uued;
    });
  }

  // Muudab tuluallika välju (nimi, tüüp, summa, sagedus, päev / kuu / kuupäev, konto, arvesta ette)
  function muudaTuluallikat(id, muutused) {
    setTuluallikad(vanad => {
      const uued = vanad.map(allikas => allikas.id === id ? { ...allikas, ...muutused } : allikas);
      localStorage.setItem("tuluallikad", JSON.stringify(uued));
      return uued;
    });
  }

  // Muudab palgapäeva vanalt uuele (periood muutub kõikjal). Igakuised püsivad tuluallikad (palk), mis laekusid vanal
  // palgapäeval, saavad uue päeva. "Võta tagasi" = muudaPalgapaeva(vana, uus)
  function muudaPalgapaeva(uus, vana) {
    setKasutaja(vanaKasutaja => {
      const uusKasutaja = { ...vanaKasutaja, palgapaev: uus };
      localStorage.setItem("kasutaja", JSON.stringify(uusKasutaja));
      return uusKasutaja;
    });
    setTuluallikad(vanad => {
      const uued = vanad.map(allikas => allikas.tyyp === "pysiv" && allikas.sagedus === "kuu" && allikas.paev === vana ? { ...allikas, paev: uus } : allikas);
      localStorage.setItem("tuluallikad", JSON.stringify(uued));
      return uued;
    });
  }

  // Lisab tuluallika ja salvestab; tagastab uue tuluallika id (laekunud tulu tehingu jaoks)
  function lisaTuluallikas(allikas) {
    const id = Math.max(0, ...tuluallikad.map(olemasolev => olemasolev.id)) + 1;
    const uued = tuluallikad.concat({ ...allikas, id });
    setTuluallikad(uued);
    localStorage.setItem("tuluallikad", JSON.stringify(uued));
    return id;
  }

  // Kustutab tuluallika. Juba laekunud raha jääb: selle allika tehingud lähevad "Muu tulu" alla (tuluallikas: null), kontod ei muutu.
  // Tagastab andmed "Võta tagasi" jaoks: allikas, selle koht nimekirjas ja tehingud, mis olid selle allikaga
  function kustutaTuluallikas(allikas) {
    const indeks = tuluallikad.findIndex(olemasolev => olemasolev.id === allikas.id);
    const tehinguIdd = tehingud.filter(tehing => tehing.tuluallikas === allikas.id).map(tehing => tehing.id);
    setTuluallikad(vanad => {
      const uued = vanad.filter(olemasolev => olemasolev.id !== allikas.id);
      localStorage.setItem("tuluallikad", JSON.stringify(uued));
      return uued;
    });
    setTehingud(vanad => {
      const uued = vanad.map(tehing => tehinguIdd.includes(tehing.id) ? { ...tehing, tuluallikas: null } : tehing);
      localStorage.setItem("tehingud", JSON.stringify(uued));
      return uued;
    });
    return { allikas, indeks, tehinguIdd };
  }

  // "Võta tagasi": tuluallikas tagasi samale kohale ja tema tehingud jälle selle allika alla
  function taastaTuluallikas(tagasi) {
    setTuluallikad(vanad => {
      const uued = vanad.slice();
      uued.splice(tagasi.indeks, 0, tagasi.allikas);
      localStorage.setItem("tuluallikad", JSON.stringify(uued));
      return uued;
    });
    setTehingud(vanad => {
      const uued = vanad.map(tehing => tagasi.tehinguIdd.includes(tehing.id) ? { ...tehing, tuluallikas: tagasi.allikas.id } : tehing);
      localStorage.setItem("tehingud", JSON.stringify(uued));
      return uued;
    });
  }

  // Suunab laekunud lisatulu: eesmarkId = eesmärk (summa kantakse tulu kontolt eesmärgile) või null (vaba raha).
  // osa = valikuline summa (näiteks 40%): siis jagatakse tulu kaheks, suunatud osa jääb sellele tehingule ja
  // ülejäänu tuleb uue suunamata tehinguna (sama allikas, konto, kuupäev ja märge).
  // tagasi = true võtab suunamise tagasi: tulu on jälle suunamata ja kanne eesmärgilt läheb tagasi kontole
  function suunaTulu(tehing, eesmarkId, tagasi, osa) {
    const summa = osa || tehing.summa;
    setTehingud(vanad => {
      let uued = vanad.map(vana => vana.id === tehing.id ? { ...vana, summa: tagasi ? vana.summa : summa, suunatud: !tagasi, eesmark: tagasi ? null : eesmarkId } : vana);
      if (!tagasi && summa < tehing.summa) {
        const id = Math.max(0, ...vanad.map(vana => vana.id)) + 1;
        uued = uued.concat({ ...tehing, id, summa: umarda(tehing.summa - summa), suunatud: false, eesmark: null });
      }
      localStorage.setItem("tehingud", JSON.stringify(uued));
      return uued;
    });
    if (eesmarkId) {
      kanna(eesmarkId, tehing.konto, tagasi ? -summa : summa);
    }
  }

  // Lisab uue eesmärgi ja salvestab; tagastab uue eesmärgi id
  function lisaEesmark(eesmark) {
    const id = Math.max(0, ...eesmargid.map(olemasolev => olemasolev.id)) + 1;
    setEesmargid(vanad => {
      const uued = vanad.concat({ kanded: [], ...eesmark, id });
      localStorage.setItem("eesmargid", JSON.stringify(uued));
      return uued;
    });
    return id;
  }

  // Muudab eesmärgi välju (nimi, ikoon, värv, pilt, sihtsumma, tähtaeg …)
  function muudaEesmarki(id, muutused) {
    setEesmargid(vanad => {
      const uued = vanad.map(eesmark => eesmark.id === id ? { ...eesmark, ...muutused } : eesmark);
      localStorage.setItem("eesmargid", JSON.stringify(uued));
      return uued;
    });
  }

  // Kustutab eesmärgi. Isiklik: kogutud summa läheb põhikonto jäägile tagasi. Ühine (kasutaja panus on juba 0):
  // eesmärk kaob kasutaja nimekirjast, kogutud raha jääb teistele liikmetele, kontod ei muutu.
  // Tagastab andmed "Võta tagasi" jaoks: eesmärk, selle koht nimekirjas, konto ja summa
  function kustutaEesmark(eesmark) {
    const pohikonto = kontod.find(konto => konto.pohikonto);
    const summa = onYhine(eesmark) ? 0 : eesmark.kogutud;
    const tagasi = { eesmark, indeks: eesmargid.findIndex(e => e.id === eesmark.id), kontoId: pohikonto ? pohikonto.id : null, summa };
    setEesmargid(vanad => {
      const uued = vanad.filter(e => e.id !== eesmark.id);
      localStorage.setItem("eesmargid", JSON.stringify(uued));
      return uued;
    });
    muudaKontoJaaki(tagasi.kontoId, tagasi.summa);
    return tagasi;
  }

  // "Võta tagasi" kustutamisele: eesmärk samale kohale tagasi, summa kontolt tagasi eesmärgile
  function taastaEesmark(tagasi) {
    setEesmargid(vanad => {
      const uued = vanad.slice();
      uued.splice(tagasi.indeks, 0, tagasi.eesmark);
      localStorage.setItem("eesmargid", JSON.stringify(uued));
      return uued;
    });
    muudaKontoJaaki(tagasi.kontoId, -tagasi.summa);
  }

  // Ühise eesmärgi väljakande taotlus, mis ootab liikmete nõusolekut: taotlus = { summa, konto, kuupaev } või null (tühistamine)
  function taotleValjakannet(eesmarkId, taotlus) {
    muudaEesmarki(eesmarkId, { valjakanne: taotlus });
  }

  // Liikmed nõustusid (demo): taotluse summa läheb valitud kontole (kanne vastupidises suunas), taotlus kustub.
  // Tagastab taotluse "Võta tagasi" jaoks
  function kinnitaValjakanne(eesmark) {
    const taotlus = eesmark.valjakanne;
    kanna(eesmark.id, taotlus.konto, -taotlus.summa);
    muudaEesmarki(eesmark.id, { valjakanne: null });
    return taotlus;
  }

  // Muudab konto jääki (positiivne summa juurde, negatiivne maha)
  function muudaKontoJaaki(kontoId, summa) {
    if (!kontoId || !summa) {
      return;
    }
    setKontod(vanad => {
      const uued = vanad.map(konto => konto.id === kontoId ? { ...konto, jaak: umarda(konto.jaak + summa) } : konto);
      localStorage.setItem("kontod", JSON.stringify(uued));
      return uued;
    });
  }

  // Salvestab planeerija plaani (uued limiidid, eesmärk, konto jääk) või taastab endise seisu ("Võta tagasi")
  function salvestaPlaan(andmed) {
    setKategooriad(andmed.kategooriad);
    setEesmargid(andmed.eesmargid);
    setKontod(andmed.kontod);
    localStorage.setItem("kategooriad", JSON.stringify(andmed.kategooriad));
    localStorage.setItem("eesmargid", JSON.stringify(andmed.eesmargid));
    localStorage.setItem("kontod", JSON.stringify(andmed.kontod));
  }

  // Salvestab alustamise (onboarding) tulemuse: kasutaja (palgapäev, alustatud), tulud, püsikulud, limiidid, eesmärgid
  function alusta(andmed) {
    setKasutaja(andmed.kasutaja);
    setTuluallikad(andmed.tuluallikad);
    setPysikulud(andmed.pysikulud);
    setKategooriad(muuLopus(andmed.kategooriad));
    setEesmargid(andmed.eesmargid);
    localStorage.setItem("kasutaja", JSON.stringify(andmed.kasutaja));
    localStorage.setItem("tuluallikad", JSON.stringify(andmed.tuluallikad));
    localStorage.setItem("pysikulud", JSON.stringify(andmed.pysikulud));
    localStorage.setItem("kategooriad", JSON.stringify(muuLopus(andmed.kategooriad)));
    localStorage.setItem("eesmargid", JSON.stringify(andmed.eesmargid));
  }

  // Kustutab salvestatud andmed ja paneb Kertu kohalikud näidisandmed (keele valik jääb alles); sisselogimisel
  function lahtestaNaidisandmed() {
    ["kasutaja", "kategooriad", "kustutatudKategooriad", "pysikulud", "tuluallikad", "kontod", "kaardid", "eesmargid", "tehingud"].forEach(voti => {
      localStorage.removeItem(voti);
    });
    setKasutaja(naidisandmed.kasutaja);
    setKategooriad(naidisandmed.kategooriad);
    setArhiiv([]);
    setPysikulud(naidisandmed.pysikulud);
    setTuluallikad(naidisandmed.tuluallikad);
    setKontod(naidisandmed.kontod);
    setKaardid(naidisandmed.kaardid);
    setEesmargid(naidisandmed.eesmargid);
    setTehingud(naidisandmed.tehingud);
    tyhjendaAssistent();
  }

  // "Taasta näidisandmed" (/naidised): kohalikud näidisandmed ja kulud ning tulud uuesti API-st
  function taastaNaidisandmed() {
    lahtestaNaidisandmed();
    setLaeb(true);
    laeApist(naidisandmed);
  }

  // Assistendi seis algusesse: peidetud ja nähtud soovitused, plaanide ajalugu ja vestluse mälu (näidisandmete taastamine, uus konto)
  function tyhjendaAssistent() {
    ["peidetudSoovitused", "nahtudSoovitused", "plaanid"].forEach(voti => {
      localStorage.removeItem(voti);
    });
    sessionStorage.removeItem("planeerijaVestlus");
    setPeidetudSoovitused({});
    setNahtudSoovitused([]);
    setPlaanid([]);
  }

  return (
    <EelarveContext.Provider value={{
      tana,
      taastaNaidisandmed,
      laeb,
      sisselogitud,
      logiSisse,
      logiValja,
      looKonto,
      muudaProfiili,
      lisaKonto,
      kustutaKonto,
      lisaKaart,
      kustutaKaart,
      eemaldaKonto,
      taastaKonto,
      taastaKaart,
      lisaTehing,
      kustutaTehing,
      kanna,
      lisaTuluallikas,
      kustutaTuluallikas,
      taastaTuluallikas,
      muudaTuluallikat,
      muudaPalgapaeva,
      lisaKategooria,
      muudaKategooriat,
      kustutaKategooria,
      arhiiv,
      arhiveeriKategooria,
      taastaKategooria,
      lisaPysikulu,
      muudaPysikulu,
      kustutaPysikulu,
      taastaPysikulu,
      suunaTulu,
      lisaEesmark,
      muudaEesmarki,
      kustutaEesmark,
      taastaEesmark,
      taotleValjakannet,
      kinnitaValjakanne,
      peataEesmark,
      jatkaEesmarki,
      alusta,
      salvestaPlaan,
      kasutaja, setKasutaja,
      kategooriad, setKategooriad,
      pysikulud, setPysikulud,
      tuluallikad, setTuluallikad,
      kontod, setKontod,
      kaardid, setKaardid,
      eesmargid: eesmargidKeeles, setEesmargid,
      tehingud, setTehingud,
      peidetudSoovitused,
      peidaSoovitus,
      lahtestaPeidetud,
      planeerijaSeaded,
      muudaPlaneerijaSeadeid,
      aiPuhkab,
      setAiPuhkab,
      aiSees,
      teavitused,
      muudaTeavitusi,
      pinKood,
      muudaPinKoodi,
      aktiivsedSoovitused,
      lugemata,
      margiSoovitusedNahtuks,
      plaanid,
      lisaPlaan,
      rakendaSoovitus,
      votaPlaanTagasi,
      kontaktid: naidisandmed.kontaktid,
      kutsed: naidisandmed.kutsed
    }}>
      {children}
    </EelarveContext.Provider>
  )
}

export default EelarveContextProvider
