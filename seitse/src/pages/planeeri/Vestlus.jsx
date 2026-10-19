// Vestlus.jsx – vestlus Planeerijaga /planeeri/vestlus (disain 4i–4m, K6a): kasutaja küsimused paremal, Planeerija vastused
// logoga vasakul, kiirvastuse nupud, muudatuse ettepanek SoovitusKaardina (eelvaade → Kinnita), all sisestusväli.
// Muudatused on ainult reeglikihi tüübid: reeglikihi soovitus (R1, R3, R4, R7) id järgi, R8 ost (uus või muudetud eesmärk)
// või plaani tagasivõtmine; kinnitamine käib sama rakendaSoovitus() kaudu nagu Planeeri lehel (plaanide ajalugu, "Võta tagasi").
// Algus: Planeerija tervitus ja kiirvastuse nupud (ei lähe serverisse ega ajalukku; soovituse kastist tulles tervitust pole). Olekud: mõtleb (hall Taepiring, tumedad täpid ringiratast),
// AI-paus (server ei vastanud: pehme teade, äpp töötab nagu AI väljas, järgmine küsimus proovib uuesti), internetita – ainult siis, kui need päriselt juhtuvad.
// Küsimus ja koondnumbrid lähevad serverisse (api/planeerija.js).
// sessionStorage'is on vestluse mälu (võti "planeerijaVestlus"): id, viimased sõnumid serverile, viimane ost ja ootel eelarve kategooria.
// Iga avamine algab ekraanil puhtalt, aga mälu läheb iga küsimusega serverisse (server ise ei mäleta); brauseri sulgemisel algab uus vestlus.
// Sõnum ise on VestluseSonum.jsx
// Planeeri "Küsi Planeerijalt" väljalt ja plaanide ajaloo "Muuda" nupust tullakse küsimusega (location.state.kusimus), see saadetakse kohe.
// Soovituse kasti (PlaneerijaSoovitusKast) vihjereast tullakse soovitusega (location.state.soovitus = id): Planeerija jätkab
// selle teemaga (sõnum põhjendusega ja kaart Kinnita / Hiljem), serverit selleks vaja pole
import { useContext, useEffect, useRef, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import { planeerijaKokkuvote, kysiPlaneerijalt } from "../../api/planeerija";
import { vormindaSumma, vormindaKuupaev } from "../../arvutused/yldine";
import { vabaRaha, sissetulek, pysikuludKokku } from "../../arvutused/eelarve";
import { uueKategooriaMoju } from "../../arvutused/planeerija";
import { soovituseTekst, kinnituseTeade, eelvaateRead } from "../../components/soovitus";
import { plaaniNimi, plaaniKirjeldus } from "../../components/plaan";
import { ostuKaart } from "../../components/ostuPlaan";
import { kategooriaNimi } from "../../components/kategooriaNimi";
import { PLANEERIJA_MALU } from "../../seaded";
import Pais from "../../components/Pais";
import VestluseSonum from "../../components/VestluseSonum";
import SoovitusKaart from "../../components/SoovitusKaart";
import Ikoon from "../../components/Ikoon";
import Nupp from "../../components/Nupp";
import AlumineLeht from "../../components/AlumineLeht";
import KategooriaVorm from "../../components/KategooriaVorm";
import NimekirjaRida from "../../components/NimekirjaRida";
import Silt from "../../components/Silt";
import Taepiring from "../../components/Taepiring";

// Uue sõnumi id: suurim olemasolev + 1 (salvestamata veateated võivad järjekorda vahele jätta)
function uusId(sonumid) {
  return Math.max(0, ...sonumid.map(sonum => sonum.id)) + 1;
}

// Salvestab vestluse mälu (ekraani sõnumeid ei salvestata: järgmine avamine algab puhtalt)
function salvesta(vestlus) {
  const { sessionId, ajalugu, ost, eelarve } = vestlus;
  sessionStorage.setItem("planeerijaVestlus", JSON.stringify({ sessionId, ajalugu, ost, eelarve }));
}

function Vestlus() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const navigate = useNavigate();
  const { state } = useLocation();
  const andmed = useContext(EelarveContext);
  const { tana, kasutaja, kategooriad, eesmargid, tuluallikad, pysikulud, plaanid, aktiivsedSoovitused, peidaSoovitus, rakendaSoovitus, votaPlaanTagasi, planeerijaSeaded, setAiPuhkab } = andmed;
  const { naitaTeadet } = useContext(TeadeContext);

  // Planeeri lehelt kaasa toodud küsimus (saadetakse kohe) või soovitus soovituse kastist
  const ootel = state && state.kusimus ? state.kusimus : null;
  const ootelSoovitus = state && state.soovitus ? aktiivsedSoovitused.find(soovitus => soovitus.id === state.soovitus) || null : null;

  // Kategooria nimi id järgi ja soovituse tekst (sama mis Planeeri lehel)
  function nimiIdJargi(id) {
    const kategooria = kategooriad.find(k => k.id === id);
    return kategooria ? kategooriaNimi(kategooria, t) : id;
  }
  function tekst(osa) {
    return soovituseTekst(osa, t, vormindaSumma, keel, nimiIdJargi);
  }

  // Planeerija sõnum soovituse kohta (lingist "Planeerijal on ettepanek" või halli kasti "Vaatame koos"): ainult soovituse kaart,
  // põhjendus on kaardi "Miks?" all kohe lahti (lahtiMiks). Kinnitatav muudatus: read ja Kinnita; muidu soovituse enda nupud
  function soovituseSonum(soovitus) {
    return {
      kes: "planeerija",
      tekst: "",
      kiirvastused: [],
      muudatus: { tyyp: "soovitus", id: soovitus.id },
      muudatuseOlek: "eelvaade",
      lahtiMiks: true
    };
  }

  // Vestlus: { sessionId, ajalugu: [{ kes, tekst }], ost, eelarve, sonumid: [{ id, kes: "kasutaja" | "planeerija", tekst, kiirvastused, muudatus, muudatuseOlek, olek }] }.
  // Iga avamine algab puhtalt (vanu sõnumeid ei näidata), mälu (ajalugu, ost, eelarve) jääb sessionStorage'isse ja läheb serverile kaasa.
  // Vana võti "vestlus" kustutatakse; varem salvestatud mälu ilma uute väljadeta saab tühjad väärtused
  const [vestlus, setVestlus] = useState(() => {
    sessionStorage.removeItem("vestlus");
    const salvestatud = JSON.parse(sessionStorage.getItem("planeerijaVestlus")) || {};
    const vana = { sessionId: salvestatud.sessionId || crypto.randomUUID(), ajalugu: salvestatud.ajalugu || [], ost: salvestatud.ost || null, eelarve: salvestatud.eelarve || null };
    let sonumid = [];
    if (ootel) {
      sonumid = sonumid.concat({ id: uusId(sonumid), kes: "kasutaja", tekst: ootel });
    }
    if (ootelSoovitus) {
      sonumid = sonumid.concat({ ...soovituseSonum(ootelSoovitus), id: uusId(sonumid) });
    }
    return { ...vana, sonumid };
  });
  const [motleb, setMotleb] = useState(Boolean(ootel));
  // Soovituse kastist tulles tervitust ja üldisi nuppe pole: esimene sõnum on kohe see soovitus
  // (olekus, sest aadressi state tühjendatakse pärast esimest korda)
  const [tervituseta] = useState(Boolean(ootelSoovitus));

  // Planeeri tabist (tervitusega) avades: üleval hall kast "Planeerija soovitab" ühe ettepanekuga (R1–R4, R7; R5 ja R6 mitte),
  // valitakse avamisel juhuslikult (iga avamine võib näidata teist). Kinnitatud või peidetud soovitus kaob kastist ise;
  // "Vaatame koos" viib soovituse vestlusesse kaardina ja kast kaob (kastPeidus)
  const [kastiId] = useState(() => {
    const ettepanekud = ootelSoovitus ? [] : aktiivsedSoovitused.filter(soovitus => soovitus.reegel !== "R5" && soovitus.reegel !== "R6");
    return ettepanekud.length > 0 ? ettepanekud[Math.floor(Math.random() * ettepanekud.length)].id : null;
  });
  const [kastPeidus, setKastPeidus] = useState(false);
  const kastiSoovitus = kastPeidus ? null : aktiivsedSoovitused.find(soovitus => soovitus.id === kastiId) || null;
  const [menyyAvatud, setMenyyAvatud] = useState(false);
  // Uue eelarve kategooria kaardi "Muuda": sõnum, mille kategooriat muudetakse (null = paneel kinni)
  const [muudetav, setMuudetav] = useState(null);
  const sisendRef = useRef();
  const lopuRef = useRef();
  const alustatud = useRef(false);

  // Uus sõnum lõppu; salvestatakse sessionStorage'isse
  function lisaSonum(sonum) {
    setVestlus(vana => {
      const uus = { ...vana, sonumid: vana.sonumid.concat({ ...sonum, id: uusId(vana.sonumid) }) };
      salvesta(uus);
      return uus;
    });
  }

  // Sõnumi muutmine (muudatuse olek)
  function muudaSonumit(id, muutused) {
    setVestlus(vana => {
      const sonumid = vana.sonumid.map(sonum => sonum.id === id ? { ...sonum, ...muutused } : sonum);
      const uus = { ...vana, sonumid };
      salvesta(uus);
      return uus;
    });
  }

  // Sõnumi muudatusest soovitus: reeglikihi soovitus id järgi (null, kui see pole enam aktiivne), R8 ost serveri arvutusest
  // (vanem kuju ilma allikateta jääb kaardita) või tagasivõetav plaan (null, kui seda enam pole)
  function muudatuseSoovitus(muudatus) {
    if (muudatus.tyyp === "ost") {
      return muudatus.allikad === undefined ? null : { id: "r8-" + muudatus.summa, reegel: "R8", muudatused: muudatus };
    }
    if (muudatus.tyyp === "eelarve") {
      return { id: "eelarve-" + muudatus.nimi, reegel: "eelarve", muudatused: muudatus };
    }
    if (muudatus.tyyp === "tagasi") {
      const plaan = plaanid.find(el => el.id === muudatus.plaanId);
      return plaan ? { id: "tagasi-" + plaan.id, reegel: "tagasi", plaan } : null;
    }
    // Reeglikihi aktiivne soovitus (null, kui see on vahepeal kinnitatud, peidetud või kadunud)
    return aktiivsedSoovitused.find(el => el.id === muudatus.id) || null;
  }

  // Küsimus serverile: kui vestluses on soovituse kaart (lingist), saab Planeerija teada, millise ettepaneku kohta küsitakse
  // (ainult serverile, ekraanil on kasutaja enda tekst)
  function kontekstiga(kusimus) {
    const kaardiga = vestlus.sonumid.filter(sonum => sonum.muudatus && sonum.muudatus.tyyp === "soovitus").pop();
    const soovitus = kaardiga ? aktiivsedSoovitused.find(el => el.id === kaardiga.muudatus.id) : null;
    if (soovitus) {
      return "(Kasutaja küsib selle Planeerija ettepaneku kohta: „" + tekst(soovitus.tekst) + "“, soovitus " + soovitus.id + ".)\n" + kusimus;
    }
    // Planeeri tabis on üleval hall kast: küsimus võib käia selle kohta, aga ei pruugi
    if (kastiSoovitus) {
      return "(Ekraani ülaosas on Planeerija ettepanek: „" + tekst(kastiSoovitus.tekst) + "“, soovitus " + kastiSoovitus.id + ".)\n" + kusimus;
    }
    return kusimus;
  }

  // Halli kasti nupp (soovituse esimene tegevus, mis pole peitmine): eelvaade (R1, R7) → soovitus vestlusesse kaardina (read, Kinnita)
  // ja kast kaob; kinnita (R3, R4, "Tee limiteerimata") → kohe, Teade + "Võta tagasi"; teisele lehele ("Vaata kategooriat")
  function kastiTegevus(soovitus, valik) {
    if (valik.tyyp === "eelvaade") {
      lisaSonum(soovituseSonum(soovitus));
      setKastPeidus(true);
    } else if (valik.tyyp === "kinnita") {
      const plaan = rakendaSoovitus(soovitus);
      naitaTeadet(kinnituseTeade(soovitus, plaan, t, vormindaSumma, vormindaKuupaev, keel), () => votaPlaanTagasi(plaan));
    } else if (valik.peidaKuni) {
      peidaSoovitus(soovitus.id, valik.peidaKuni);
    } else if (valik.aadress) {
      navigate(valik.aadress);
    }
  }
  const kastiValik = kastiSoovitus ? kastiSoovitus.tegevused.find(valik => !valik.peidaKuni) : null;

  // Soovituse enda nupp (muudatuseta soovitus): peitmine ("Selge", "Hiljem") või teisele lehele ("Vaata kategooriat")
  function tegevus(sonum, soovitus, valik) {
    if (valik.peidaKuni) {
      peidaSoovitus(soovitus.id, valik.peidaKuni);
      muudaSonumit(sonum.id, { muudatuseOlek: "peidetud" });
    } else if (valik.aadress) {
      navigate(valik.aadress);
    }
  }

  // Plaani nimi ja kirjeldus (plaanide ajalugu, koondnumbrid serverile)
  function plaaniTekst(plaan) {
    return { nimi: plaaniNimi(plaan, t, keel, nimiIdJargi), kirjeldus: plaaniKirjeldus(plaan, t, keel, nimiIdJargi) };
  }

  // AI-paus (server ei vastanud): äpp läheb AI väljas olekusse ja vestlusesse tuleb üks pehme teade (vana pausi teade
  // kustutatakse, et neid poleks mitu järjest)
  function aiPaus() {
    setAiPuhkab(true);
    setVestlus(vana => ({ ...vana, sonumid: vana.sonumid.filter(sonum => sonum.olek !== "paus") }));
    lisaSonum({ kes: "planeerija", olek: "paus" });
  }

  // Mälu pärast vastust: saadetud küsimus ja vastus ajalukku (viimased PLANEERIJA_MALU sõnumit), serveri uuendatud ost ja eelarve.
  // Salvestatakse kohe, mitte setVestlus sees: uue ostu korral vahetub leht plaani aknaks enne järgmist renderit
  function jataMeelde(saadetud, vastus) {
    const malu = {
      ajalugu: vestlus.ajalugu.concat({ kes: "kasutaja", tekst: saadetud }, { kes: "planeerija", tekst: vastus.vastus }).slice(-PLANEERIJA_MALU),
      ost: vastus.ost || null,
      eelarve: vastus.eelarve || null
    };
    salvesta({ ...vestlus, ...malu });
    setVestlus(vana => ({ ...vana, ...malu }));
  }

  // Küsib serverilt (koos mäluga); vastus, AI-paus või internetita olek tuleb Planeerija sõnumina. Vastus tuli → AI on jälle sees
  function kysi(kusimus) {
    const kokkuvote = planeerijaKokkuvote(andmed, kategooria => kategooriaNimi(kategooria, t), soovitus => tekst(soovitus.tekst), plaaniTekst);
    const saadetud = kontekstiga(kusimus);
    kysiPlaneerijalt(saadetud, kokkuvote, vestlus)
      .then(vastus => {
        setAiPuhkab(false);
        jataMeelde(saadetud, vastus);
        lisaSonum({ kes: "planeerija", tekst: vastus.vastus, kiirvastused: vastus.kiirvastused || [], muudatus: vastus.muudatus || null, muudatuseOlek: "eelvaade" });
        // Uus ost on arvutatud (Planeerijal on piisavalt infot): vestlus vahetub plaani aknaks (2r → plaan → kinnitus)
        const m = vastus.muudatus;
        if (m && m.tyyp === "ost" && m.soov && !m.plaanId) {
          navigate("/planeeri/plaan", { state: { muudatus: m } });
        }
      })
      .catch(viga => viga.internetita ? lisaSonum({ kes: "planeerija", olek: "internetita" }) : aiPaus())
      .finally(() => setMotleb(false));
  }

  // Kasutaja küsimus (väljalt või kiirvastuse nupust)
  function saada(tekst) {
    const kusimus = tekst.trim();
    if (kusimus === "" || motleb) {
      return;
    }
    lisaSonum({ kes: "kasutaja", tekst: kusimus });
    setMotleb(true);
    kysi(kusimus);
  }

  // Kiirvastuse nupp: muudatuse lingid avavad aadressi (R8: "Tee sellest eesmärk" → Auto voog ostu summaga, "Vaata limiite" → Eelarve),
  // muu nupp saadab teksti
  function valiNupp(sonum, valik) {
    const link = sonum.muudatus && sonum.muudatus.lingid ? sonum.muudatus.lingid.find(el => el.nupp === valik) : null;
    if (link) {
      navigate(link.aadress, { state: link.state || null });
    } else {
      saada(valik);
    }
  }

  // Väljalt saatmine
  function saadaVorm(e) {
    e.preventDefault();
    saada(sisendRef.current.value);
    sisendRef.current.value = "";
  }

  // Kinnitamine: sama rakendaSoovitus() nagu Planeeri lehel; Teade + "Võta tagasi" (votaPlaanTagasi, kaart tagasi eelvaateks)
  // Loodud eesmärgi (R8) või eelarve kategooria (R9) aadress jääb sõnumile (kinnitatud kaardil „Ava eesmärk“ / „Vaata eelarvet“)
  function kinnita(sonum, soovitus) {
    const plaan = rakendaSoovitus(soovitus);
    const link = soovitus.reegel === "R8" ? { aadress: plaan.aadress, silt: "vestlus.ava_eesmark" }
      : soovitus.reegel === "eelarve" ? { aadress: plaan.aadress, silt: "vestlus.vaata_eelarvet" } : null;
    muudaSonumit(sonum.id, { muudatuseOlek: "kinnitatud", link });
    naitaTeadet(kinnituseTeade(soovitus, plaan, t, vormindaSumma, vormindaKuupaev, keel), () => {
      votaPlaanTagasi(plaan);
      muudaSonumit(sonum.id, { muudatuseOlek: "eelvaade" });
    });
  }

  // Uue eelarve kategooria "Muuda" salvestatud: kaardil uus nimi, ikoon ja limiit, mõju arvutatakse uuesti (sama arvutus mis serveris)
  function salvestaMuudetud(uus) {
    const vaba = vabaRaha(sissetulek(tuluallikad), pysikuludKokku(pysikulud));
    const moju = uueKategooriaMoju(vaba, kategooriad, eesmargid, tana, uus.limiit);
    muudaSonumit(muudetav.id, { muudatus: { ...muudetav.muudatus, nimi: uus.nimi, ikoon: uus.ikoon, limiit: uus.limiit, ...moju } });
    setMuudetav(null);
  }

  // Plaani tagasivõtmine vestlusest ("Muuda" → Planeerija pakub tagasivõtmist): Teade, kaart kinnitatuks
  function votaTagasi(sonum, plaan) {
    votaPlaanTagasi(plaan);
    muudaSonumit(sonum.id, { muudatuseOlek: "kinnitatud" });
    naitaTeadet(t("planeerija.taastatud"));
  }

  // Muudatuse kaart: eelvaade (tekst, read, R8 kokkuvõte) Kinnita / Hiljem; plaani tagasivõtmine; kinnitatud kaart; soovitust pole enam → midagi
  function muudatuseKaart(sonum) {
    if (sonum.muudatuseOlek === "kinnitatud") {
      return (
        <SoovitusKaart
          olek="kinnitatud"
          tekst={t("vestlus.kinnitatud")}
          pohi={sonum.link ? { silt: t(sonum.link.silt), onClick: () => navigate(sonum.link.aadress) } : null}
        />
      )
    }
    const soovitus = sonum.muudatuseOlek === "eelvaade" ? muudatuseSoovitus(sonum.muudatus) : null;
    if (!soovitus) {
      return null;
    }
    const hiljem = { silt: t("soovitus.hiljem"), onClick: () => muudaSonumit(sonum.id, { muudatuseOlek: "peidetud" }) };
    if (soovitus.reegel === "tagasi") {
      return (
        <SoovitusKaart
          tekst={t("vestlus.tagasi_kaart", { plaan: plaaniNimi(soovitus.plaan, t, keel, nimiIdJargi) })}
          pohi={{ silt: t("teade.vota_tagasi"), onClick: () => votaTagasi(sonum, soovitus.plaan) }}
          teine={hiljem}
        />
      )
    }
    // R9: uus eelarve kategooria (nimi, limiit või limiteerimata, kasutamata raha enne → pärast, hoiatus); Kinnita või Muuda (eeltäidetud vorm)
    if (soovitus.reegel === "eelarve") {
      const m = soovitus.muudatused;
      const hoiatus = m.uleVaba ? "vestlus.eelarve_ule_vaba" : m.eesmarkidest ? "vestlus.eelarve_eesmargid" : null;
      return (
        <SoovitusKaart
          seis={hoiatus ? { variant: "hoiatus", ikoon: "hyyumark", tekst: t(hoiatus) } : null}
          tekst={t("vestlus.eelarve_kaart", { nimi: m.nimi })}
          summad={[
            { silt: t("kategooriad_leht.limiit"), summa: m.limiit === null ? t("kategooriad_leht.limiteerimata") : t("yldine.kuus", { summa: vormindaSumma(m.limiit, keel) }) },
            { silt: t("soovitus.kasutamata_raha"), summa: vormindaSumma(m.kasutamata.praegu, keel) + " → " + vormindaSumma(m.kasutamata.uus, keel), paks: true }
          ]}
          pohi={{ silt: t("soovitus.kinnita"), onClick: () => kinnita(sonum, soovitus) }}
          teine={{ silt: t("planeerija.muuda"), onClick: () => setMuudetav(sonum) }}
        />
      )
    }
    // R8: kaart on vaade; Kinnita (kärbete korral „Kärbi“) teeb kõik muudatused, „ei jõua“ kaarti kinnitada ei saa
    if (soovitus.reegel === "R8") {
      const m = soovitus.muudatused;
      const kaart = ostuKaart(m, t, keel);
      return (
        <SoovitusKaart
          seis={kaart.seis}
          tekst={kaart.tekst}
          summad={kaart.summad}
          kokkuvote={kaart.kokkuvote}
          pohi={m.olek === "ei" ? null : { silt: t(m.karped.length > 0 ? "vestlus.r8_karbi" : "soovitus.kinnita"), onClick: () => kinnita(sonum, soovitus) }}
          teine={hiljem}
        />
      )
    }
    // Muudatuseta soovitus (R2): soovituse enda nupud (Planeeri lehe kaardiga sama)
    if (!soovitus.muudatused) {
      const nupp = valik => valik ? { silt: tekst({ voti: valik.voti, muutujad: valik.muutujad || {} }), onClick: () => tegevus(sonum, soovitus, valik) } : null;
      return (
        <SoovitusKaart tekst={tekst(soovitus.tekst)} miks={tekst(soovitus.pohjendus)} algMiksAvatud={Boolean(sonum.lahtiMiks)}
          pohi={nupp(soovitus.tegevused[0])} teine={nupp(soovitus.tegevused[1])} />
      )
    }
    const kaart = { tekst: tekst(soovitus.tekst), read: eelvaateRead(soovitus, nimiIdJargi, eesmargid), kokkuvote: null };
    return (
      <SoovitusKaart
        olek={kaart.read.length > 0 ? "eelvaade" : "soovitus"}
        tekst={kaart.tekst}
        miks={tekst(soovitus.pohjendus)}
        algMiksAvatud={Boolean(sonum.lahtiMiks)}
        read={kaart.read}
        kokkuvote={kaart.kokkuvote}
        pohi={{ silt: t("soovitus.kinnita"), onClick: () => kinnita(sonum, soovitus) }}
        teine={hiljem}
      />
    )
  }

  // Planeeri lehelt tulnud küsimus saadetakse üks kord; soovitusega tulles salvestatakse Planeerija sõnum
  // (aadressi olek tühjendatakse, et värskendamine ei lisaks sama asja uuesti)
  useEffect(() => {
    if ((ootel || ootelSoovitus) && !alustatud.current) {
      alustatud.current = true;
      navigate("/planeeri/vestlus", { replace: true, state: null });
      if (ootel) {
        kysi(ootel);
      } else {
        salvesta(vestlus);
      }
    }
    // Ainult avamisel
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Tervitus vestluse alguses: ainult ekraanil (ei lähe serverisse ega sessionStorage'isse)
  const tervitus = {
    kes: "planeerija",
    tekst: t("vestlus.tervitus", { nimi: kasutaja.nimi.split(" ")[0] }),
    kiirvastused: [t("vestlus.nupp_ost"), t("vestlus.nupp_eesmargid"), t("vestlus.nupp_lisatulu")]
  };

  // Uus sõnum või mõtlemine: keri lehe lõppu (sisestuskasti alla), et viimane sõnum jääks tervikuna kasti kohale
  useEffect(() => {
    lopuRef.current.scrollIntoView({ block: "end" });
  }, [vestlus.sonumid.length, motleb]);

  // Seadetes "AI sõnastus ja vestlus" väljas: vestlust pole
  if (planeerijaSeaded.ai === false) {
    return <Navigate to="/planeeri" replace />
  }

  return (
    <div className="leht vestlus">
      <Pais
        pealkiri={t("vestlus.pealkiri")}
        parem={<Nupp variant="ikoon" silt={t("yldine.menyy")} onClick={() => setMenyyAvatud(true)}><Ikoon nimi="menyy" suurus={20} /></Nupp>}
      />

      {/* Uue eelarve kategooria muutmine (R9 kaardi "Muuda"): sama vorm mis Eelarve lehel, eeltäidetud kaardi andmetega */}
      <AlumineLeht avatud={muudetav !== null} sulge={() => setMuudetav(null)} pealkiri={t("kategooriad_leht.lisa")}>
        {muudetav &&
          <KategooriaVorm
            kategooria={{ nimi: muudetav.muudatus.nimi, ikoon: muudetav.muudatus.ikoon, limiit: muudetav.muudatus.limiit }}
            salvesta={salvestaMuudetud}
          />
        }
      </AlumineLeht>

      {/* Päise menüü: vestluste ajalugu (tulekul) */}
      <AlumineLeht avatud={menyyAvatud} sulge={() => setMenyyAvatud(false)} pealkiri={t("vestlus.pealkiri")}>
        <div className="eesmargi-menyy">
          <NimekirjaRida ikoon="mutrivoti" nimi={t("planeerija.seaded")} to="/planeeri/seaded" nool />
          <NimekirjaRida ikoon="aeg" nimi={t("vestlus.ajalugu")} alltekst={t("vestlus.ajalugu_tekst")}>
            <Silt variant="tulekul">{t("yldine.tulekul")}</Silt>
          </NimekirjaRida>
        </div>
      </AlumineLeht>

      <div className="vestlus-sonumid" aria-live="polite">
        {/* Tervitus ja nupud, siis sõnumid; muudatuse ettepanek (reeglikihi soovitus või R8) kaardina sõnumi all */}
        {/* Planeeri tabist: kompaktne hall kast "Planeerija soovitab": valges kaardis tekst ja paremal üks hall nupp (peitmise nuppe
            ega "Miks?" pole, need on lingi vaates), selle all algab vestlus */}
        {kastiSoovitus &&
          <section className="vestlus-soovitus" aria-label={t("soovitus.assistent_soovitab")}>
            <p className="vestlus-soovitus-pais"><Taepiring suurus={20} />{t("soovitus.assistent_soovitab")}</p>
            <div className="vestlus-soovitus-kaart">
              <p>{tekst(kastiSoovitus.tekst)}</p>
              {kastiValik &&
                <Nupp variant="teisene" onClick={() => kastiTegevus(kastiSoovitus, kastiValik)}>
                  {tekst({ voti: kastiValik.voti, muutujad: kastiValik.muutujad || {} })}
                </Nupp>
              }
            </div>
          </section>
        }
        {!tervituseta && <VestluseSonum sonum={tervitus} vali={saada} />}
        {vestlus.sonumid.map(sonum =>
          <VestluseSonum key={sonum.id} sonum={sonum} vali={valik => valiNupp(sonum, valik)}>
            {sonum.muudatus && muudatuseKaart(sonum)}
          </VestluseSonum>
        )}

        {/* Mõtleb (ainult päringu ajal) */}
        {motleb && <VestluseSonum sonum={{ kes: "planeerija", olek: "motleb" }} />}
      </div>

      {/* Sisestusväli ja saatmisnupp ekraani allservas */}
      <form className="vestlus-sisend" onSubmit={saadaVorm}>
        <label className="peidetud" htmlFor="vestlus-sisend">{t("vestlus.kirjuta")}</label>
        <input id="vestlus-sisend" ref={sisendRef} type="text" autoComplete="off" placeholder={t("vestlus.kirjuta")} />
        <Nupp variant="ikoon" type="submit" silt={t("vestlus.saada")}><Ikoon nimi="kanna" suurus={20} /></Nupp>
      </form>
      <div ref={lopuRef}></div>
    </div>
  )
}

export default Vestlus
