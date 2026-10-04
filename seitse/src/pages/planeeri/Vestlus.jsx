// Vestlus.jsx – vestlus Planeerijaga /planeeri/vestlus (disain 4i–4m, K6a): kasutaja küsimused paremal, Planeerija vastused
// logoga vasakul, kiirvastuse nupud, muudatuse ettepanek SoovitusKaardina (eelvaade → Kinnita), all sisestusväli.
// Muudatused on ainult reeglikihi tüübid: reeglikihi soovitus (R1, R3, R4, R7) id järgi, R8 ost (uus või muudetud eesmärk)
// või plaani tagasivõtmine; kinnitamine käib sama rakendaSoovitus() kaudu nagu Planeeri lehel (plaanide ajalugu, "Võta tagasi").
// Algus: Planeerija tervitus ja kiirvastuse nupud (ei lähe serverisse ega ajalukku). Olekud: mõtleb (hall Taepiring, tumedad täpid ringiratast), viga
// ("Proovi uuesti"), internetita – ainult siis, kui need päriselt juhtuvad. Küsimus ja koondnumbrid lähevad serverisse (api/planeerija.js).
// sessionStorage'is on ainult vestluse id (võti "planeerijaVestlus"): iga avamine algab puhtalt, aga server mäletab sama id järgi
// varasemat vestlust; brauseri sulgemisel algab uus vestlus. Sõnum ise on VestluseSonum.jsx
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
import { soovituseTekst, kinnituseTeade, eelvaateRead } from "../../components/soovitus";
import { plaaniNimi, plaaniKirjeldus } from "../../components/plaan";
import { kategooriaNimi } from "../../components/kategooriaNimi";
import Pais from "../../components/Pais";
import VestluseSonum from "../../components/VestluseSonum";
import SoovitusKaart from "../../components/SoovitusKaart";
import Ikoon from "../../components/Ikoon";
import Nupp from "../../components/Nupp";
import AlumineLeht from "../../components/AlumineLeht";
import NimekirjaRida from "../../components/NimekirjaRida";
import Silt from "../../components/Silt";

// Reeglid, millel on kinnitatav muudatus (R2 on ainult info)
const MUUDATUSEGA = ["R1", "R3", "R4", "R7"];

// Uue sõnumi id: suurim olemasolev + 1 (salvestamata veateated võivad järjekorda vahele jätta)
function uusId(sonumid) {
  return Math.max(0, ...sonumid.map(sonum => sonum.id)) + 1;
}

// Salvestab ainult vestluse id (sõnumeid ei salvestata: järgmine avamine algab puhtalt, mälu on serveris)
function salvesta(vestlus) {
  sessionStorage.setItem("planeerijaVestlus", JSON.stringify({ sessionId: vestlus.sessionId }));
}

function Vestlus() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const navigate = useNavigate();
  const { state } = useLocation();
  const andmed = useContext(EelarveContext);
  const { kasutaja, kategooriad, eesmargid, plaanid, aktiivsedSoovitused, rakendaSoovitus, votaPlaanTagasi, planeerijaSeaded } = andmed;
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

  // Planeerija sõnum soovituse kohta: põhjendus (või soovituse tekst) ja kinnitatava muudatuse korral kaart
  function soovituseSonum(soovitus) {
    const muudatusega = MUUDATUSEGA.includes(soovitus.reegel);
    return {
      kes: "planeerija",
      tekst: (muudatusega && tekst(soovitus.pohjendus)) || tekst(soovitus.tekst),
      kiirvastused: [],
      muudatus: muudatusega ? { tyyp: "soovitus", id: soovitus.id } : null,
      muudatuseOlek: "eelvaade"
    };
  }

  // Vestlus: { sessionId, sonumid: [{ id, kes: "kasutaja" | "planeerija", tekst, kiirvastused, muudatus, muudatuseOlek, olek, kusimus }] }.
  // Iga avamine algab puhtalt (vanu sõnumeid ei näidata), sessionId jääb samaks: server mäletab varasemat vestlust ja ostu.
  // Vana võti "vestlus" kustutatakse
  const [vestlus, setVestlus] = useState(() => {
    sessionStorage.removeItem("vestlus");
    const vana = JSON.parse(sessionStorage.getItem("planeerijaVestlus")) || { sessionId: crypto.randomUUID() };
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
  const [menyyAvatud, setMenyyAvatud] = useState(false);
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

  // Sõnumi muutmine (muudatuse olek) või kustutamine (muutused = null, nt vea sõnum enne uut katset)
  function muudaSonumit(id, muutused) {
    setVestlus(vana => {
      const sonumid = muutused === null
        ? vana.sonumid.filter(sonum => sonum.id !== id)
        : vana.sonumid.map(sonum => sonum.id === id ? { ...sonum, ...muutused } : sonum);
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
    if (muudatus.tyyp === "tagasi") {
      const plaan = plaanid.find(el => el.id === muudatus.plaanId);
      return plaan ? { id: "tagasi-" + plaan.id, reegel: "tagasi", plaan } : null;
    }
    return aktiivsedSoovitused.find(soovitus => soovitus.id === muudatus.id) || null;
  }

  // Plaani nimi ja kirjeldus (plaanide ajalugu, koondnumbrid serverile)
  function plaaniTekst(plaan) {
    return { nimi: plaaniNimi(plaan, t, keel, nimiIdJargi), kirjeldus: plaaniKirjeldus(plaan, t, keel, nimiIdJargi) };
  }

  // Küsib serverilt; vastus, viga või internetita olek tuleb Planeerija sõnumina
  function kysi(kusimus) {
    const kokkuvote = planeerijaKokkuvote(andmed, kategooria => kategooriaNimi(kategooria, t), soovitus => tekst(soovitus.tekst), plaaniTekst);
    kysiPlaneerijalt(vestlus.sessionId, kusimus, kokkuvote)
      .then(vastus => lisaSonum({ kes: "planeerija", tekst: vastus.vastus, kiirvastused: vastus.kiirvastused || [], muudatus: vastus.muudatus || null, muudatuseOlek: "eelvaade" }))
      .catch(viga => lisaSonum({ kes: "planeerija", olek: viga.internetita ? "internetita" : "viga", kusimus }))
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

  // "Proovi uuesti": vea sõnum ära ja sama küsimus uuesti
  function proovi(sonum) {
    muudaSonumit(sonum.id, null);
    setMotleb(true);
    kysi(sonum.kusimus);
  }

  // Kinnitamine: sama rakendaSoovitus() nagu Planeeri lehel; Teade + "Võta tagasi" (votaPlaanTagasi, kaart tagasi eelvaateks)
  // R8 loodud eesmärgi aadress jääb sõnumile (kinnitatud kaardil nupp „Ava eesmärk“)
  function kinnita(sonum, soovitus) {
    const plaan = rakendaSoovitus(soovitus);
    muudaSonumit(sonum.id, { muudatuseOlek: "kinnitatud", eesmargiAadress: soovitus.reegel === "R8" ? plaan.aadress : null });
    naitaTeadet(kinnituseTeade(soovitus, plaan, t, vormindaSumma, vormindaKuupaev, keel), () => {
      votaPlaanTagasi(plaan);
      muudaSonumit(sonum.id, { muudatuseOlek: "eelvaade" });
    });
  }

  // Plaani tagasivõtmine vestlusest ("Muuda" → Planeerija pakub tagasivõtmist): Teade, kaart kinnitatuks
  function votaTagasi(sonum, plaan) {
    votaPlaanTagasi(plaan);
    muudaSonumit(sonum.id, { muudatuseOlek: "kinnitatud" });
    naitaTeadet(t("planeerija.taastatud"));
  }

  // R8 kaart: olekusilt (jõuad / jõuad, kui … / ei jõua), tekst ja read silt | summa: vaja, kust raha tuleb (lisatulu, säästukonto,
  // eesmärgid nihkega, selle kuu ülejääk), kärped, kuumakse, ootel eesmärgid, puudu; all vaba raha hoiatus või kiireim aeg
  function ostuKaart(m) {
    const s = summa => vormindaSumma(summa, keel);
    const kuupaev = m.tahtaeg ? new Date(m.tahtaeg).toLocaleDateString(keel, { month: "long", year: "numeric" }) : "";
    const kui = m.karped.length > 0 ? "r8_kui_karbe" : m.ootele.length > 0 ? "r8_kui_ootel" : "r8_kui_eesmark";
    const seis = m.olek === "jouad" ? { variant: "edu", ikoon: "linnuke", tekst: t("vestlus.r8_jouad") }
      : m.olek === "kui" ? { variant: "hoiatus", ikoon: "hyyumark", tekst: t("vestlus." + kui) }
        : { variant: "hall", ikoon: "sulge", tekst: t("vestlus.r8_ei_jouad") };
    const tekst = m.plaanId ? t("vestlus.r8_kaart_muuda", { nimi: m.nimi, kuus: s(m.kuus), kuupaev })
      : m.olek === "ei" ? t("vestlus.r8_kaart_ei", { nimi: m.nimi, summa: s(m.summa) })
        : m.kuus > 0 ? t("vestlus.r8_kaart", { nimi: m.nimi, summa: s(m.summa), kuupaev })
          : t("vestlus.r8_kaart_kohe", { nimi: m.nimi, summa: s(m.summa) });
    const summad = [{ silt: t("vestlus.r8_vaja"), summa: s(m.summa), paks: true }]
      .concat(m.kohe > 0 ? [{ silt: t("vestlus.r8_lisatulust"), summa: s(m.kohe) }] : [])
      .concat(m.allikad.map(rida => ({
        silt: rida.tyyp === "saastud" ? t("vestlus.r8_kontolt", { konto: rida.nimi })
          : rida.tyyp === "ylejaak" ? t("vestlus.r8_ylejaak")
            : rida.nihe === null ? t("vestlus.r8_eesmargist_ohus", { eesmark: rida.nimi })
              : rida.nihe > 0 ? t("vestlus.r8_eesmargist_nihe", { eesmark: rida.nimi, count: rida.nihe })
                : t("vestlus.r8_eesmargist", { eesmark: rida.nimi }),
        summa: s(rida.summa)
      })))
      .concat(m.karped.map(rida => ({ silt: t("vestlus.r8_karbe", { kategooria: rida.nimi }), summa: "−" + s(rida.praegu - rida.uus) })))
      .concat(m.kuus > 0 ? [{ silt: t("vestlus.r8_kuumakse", { count: m.kuud }), summa: s(m.kuus) }] : [])
      .concat(m.ootele.map(rida => ({ silt: t("vestlus.r8_ootel", { eesmark: rida.nimi }), summa: s(rida.praegu) + " → " + s(rida.uus) })))
      .concat([{ silt: t("vestlus.r8_puudu"), summa: s(m.puudu || 0), paks: true }]);
    const kokkuvote = m.vabaJaab > 0 ? t("vestlus.r8_vaba_jaab", { summa: s(m.vabaJaab) })
      : m.olek === "ei" && m.kiireim ? t("vestlus.r8_kiireim", { count: m.kiireim }) : null;
    return { seis, tekst, summad, kokkuvote };
  }

  // Muudatuse kaart: eelvaade (tekst, read, R8 kokkuvõte) Kinnita / Hiljem; plaani tagasivõtmine; kinnitatud kaart; soovitust pole enam → midagi
  function muudatuseKaart(sonum) {
    if (sonum.muudatuseOlek === "kinnitatud") {
      return (
        <SoovitusKaart
          olek="kinnitatud"
          tekst={t("vestlus.kinnitatud")}
          pohi={sonum.eesmargiAadress ? { silt: t("vestlus.ava_eesmark"), onClick: () => navigate(sonum.eesmargiAadress) } : null}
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
    // R8: kaart on vaade; Kinnita (kärbete korral „Kärbi“) teeb kõik muudatused, „ei jõua“ kaarti kinnitada ei saa
    if (soovitus.reegel === "R8") {
      const m = soovitus.muudatused;
      const kaart = ostuKaart(m);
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
    const kaart = { tekst: tekst(soovitus.tekst), read: eelvaateRead(soovitus, nimiIdJargi, eesmargid), kokkuvote: null };
    return (
      <SoovitusKaart
        olek={kaart.read.length > 0 ? "eelvaade" : "soovitus"}
        tekst={kaart.tekst}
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

  // Uus sõnum või mõtlemine: keri lõppu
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

      {/* Päise menüü: vestluste ajalugu (tulekul) */}
      <AlumineLeht avatud={menyyAvatud} sulge={() => setMenyyAvatud(false)} pealkiri={t("vestlus.pealkiri")}>
        <div className="eesmargi-menyy">
          <NimekirjaRida ikoon="aeg" nimi={t("vestlus.ajalugu")} alltekst={t("vestlus.ajalugu_tekst")}>
            <Silt variant="tulekul">{t("yldine.tulekul")}</Silt>
          </NimekirjaRida>
        </div>
      </AlumineLeht>

      <div className="vestlus-sonumid" aria-live="polite">
        {/* Tervitus ja nupud, siis sõnumid; muudatuse ettepanek (reeglikihi soovitus või R8) kaardina sõnumi all */}
        <VestluseSonum sonum={tervitus} vali={saada} />
        {vestlus.sonumid.map(sonum =>
          <VestluseSonum key={sonum.id} sonum={sonum} vali={valik => valiNupp(sonum, valik)} proovi={() => proovi(sonum)}>
            {sonum.muudatus && muudatuseKaart(sonum)}
          </VestluseSonum>
        )}

        {/* Mõtleb (ainult päringu ajal) */}
        {motleb && <VestluseSonum sonum={{ kes: "planeerija", olek: "motleb" }} />}
        <div ref={lopuRef}></div>
      </div>

      {/* Sisestusväli ja saatmisnupp ekraani allservas */}
      <form className="vestlus-sisend" onSubmit={saadaVorm}>
        <label className="peidetud" htmlFor="vestlus-sisend">{t("vestlus.kirjuta")}</label>
        <input id="vestlus-sisend" ref={sisendRef} type="text" autoComplete="off" placeholder={t("vestlus.kirjuta")} />
        <Nupp variant="ikoon" type="submit" silt={t("vestlus.saada")}><Ikoon nimi="kanna" suurus={20} /></Nupp>
      </form>
    </div>
  )
}

export default Vestlus
