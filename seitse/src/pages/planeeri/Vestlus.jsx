// Vestlus.jsx – vestlus Planeerijaga /planeeri/vestlus (disain 4i–4m, K6a): kasutaja küsimused paremal, Planeerija vastused
// logoga vasakul, kiirvastuse nupud, muudatuse ettepanek SoovitusKaardina (eelvaade → Kinnita), all sisestusväli.
// Muudatused on ainult reeglikihi tüübid: reeglikihi soovitus (R1, R3, R4, R7) id järgi või R8 ost (kärbete eelvaade);
// kinnitamine käib sama rakendaSoovitus() kaudu nagu Planeeri lehel ("Minu plaanid", "Võta tagasi").
// Algus: Planeerija tervitus ja kiirvastuse nupud (ei lähe serverisse ega ajalukku). Olekud: mõtleb (hall Taepiring, tumedad täpid ringiratast), viga
// ("Proovi uuesti"), internetita – ainult siis, kui need päriselt juhtuvad. Küsimus ja koondnumbrid lähevad serverisse (api/planeerija.js).
// Vestlus on sessionStorage'is (võti "planeerijaVestlus", ainult küsimused ja vastused, mitte vea- ega internetita teated):
// lehelt lahkudes ja tagasi tulles on see alles, brauseri sulgemisel kaob. Sõnum ise on VestluseSonum.jsx
// Planeeri "Küsi Planeerijalt" väljalt tullakse küsimusega (location.state.kusimus), see saadetakse kohe.
// Soovituse kasti (PlaneerijaSoovitusKast) vihjereast tullakse soovitusega (location.state.soovitus = id): Planeerija jätkab
// selle teemaga (sõnum põhjendusega ja kaart Kinnita / Hiljem), serverit selleks vaja pole
import { useContext, useEffect, useRef, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import { planeerijaKokkuvote, kysiPlaneerijalt } from "../../api/planeerija";
import { vormindaSumma, vormindaKuupaev } from "../../arvutused/yldine";
import { limiididKokku } from "../../arvutused/eelarve";
import { soovituseTekst, kinnituseTeade, eelvaateRead } from "../../components/soovitus";
import { kategooriaNimi } from "../../components/kategooriaNimi";
import Pais from "../../components/Pais";
import VestluseSonum from "../../components/VestluseSonum";
import SoovitusKaart from "../../components/SoovitusKaart";
import Ikoon from "../../components/Ikoon";
import Nupp from "../../components/Nupp";

// Reeglid, millel on kinnitatav muudatus (R2 on ainult info)
const MUUDATUSEGA = ["R1", "R3", "R4", "R7"];

// Uue sõnumi id: suurim olemasolev + 1 (salvestamata veateated võivad järjekorda vahele jätta)
function uusId(sonumid) {
  return Math.max(0, ...sonumid.map(sonum => sonum.id)) + 1;
}

// Salvestab ainult küsimused ja vastused (vea- ja internetita teated ei lähe sessionStorage'isse)
function salvesta(vestlus) {
  sessionStorage.setItem("planeerijaVestlus", JSON.stringify({ ...vestlus, sonumid: vestlus.sonumid.filter(sonum => !sonum.olek) }));
}

function Vestlus() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const navigate = useNavigate();
  const { state } = useLocation();
  const andmed = useContext(EelarveContext);
  const { kasutaja, kategooriad, eesmargid, aktiivsedSoovitused, rakendaSoovitus, votaPlaanTagasi, planeerijaSeaded } = andmed;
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
  // Vana võti "vestlus" (koos varasemate veateadetega) kustutatakse
  const [vestlus, setVestlus] = useState(() => {
    sessionStorage.removeItem("vestlus");
    const vana = JSON.parse(sessionStorage.getItem("planeerijaVestlus")) || { sessionId: crypto.randomUUID(), sonumid: [] };
    let sonumid = vana.sonumid;
    if (ootel) {
      sonumid = sonumid.concat({ id: uusId(sonumid), kes: "kasutaja", tekst: ootel });
    }
    if (ootelSoovitus) {
      sonumid = sonumid.concat({ ...soovituseSonum(ootelSoovitus), id: uusId(sonumid) });
    }
    return { ...vana, sonumid };
  });
  const [motleb, setMotleb] = useState(Boolean(ootel));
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

  // Sõnumi muudatusest soovitus: reeglikihi soovitus id järgi (null, kui see pole enam aktiivne) või R8 ost serveri kärbetest
  function muudatuseSoovitus(muudatus) {
    if (muudatus.tyyp === "ost") {
      return { id: "r8-" + muudatus.summa, reegel: "R8", muudatused: { kategooriad: muudatus.read, summa: muudatus.summa, puudu: muudatus.puudu } };
    }
    return aktiivsedSoovitused.find(soovitus => soovitus.id === muudatus.id) || null;
  }

  // Küsib serverilt; vastus, viga või internetita olek tuleb Planeerija sõnumina
  function kysi(kusimus) {
    const kokkuvote = planeerijaKokkuvote(andmed, kategooria => kategooriaNimi(kategooria, t), soovitus => tekst(soovitus.tekst));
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
  function kinnita(sonum, soovitus) {
    const plaan = rakendaSoovitus(soovitus);
    muudaSonumit(sonum.id, { muudatuseOlek: "kinnitatud" });
    naitaTeadet(kinnituseTeade(soovitus, plaan, t, vormindaSumma, vormindaKuupaev, keel), () => {
      votaPlaanTagasi(plaan);
      muudaSonumit(sonum.id, { muudatuseOlek: "eelvaade" });
    });
  }

  // Muudatuse kaart: eelvaade (tekst, read, R8 kokkuvõte) Kinnita / Hiljem; kinnitatud kaart; soovitust pole enam → midagi
  function muudatuseKaart(sonum) {
    if (sonum.muudatuseOlek === "kinnitatud") {
      return <SoovitusKaart olek="kinnitatud" tekst={t("vestlus.kinnitatud")} />
    }
    const soovitus = sonum.muudatuseOlek === "eelvaade" ? muudatuseSoovitus(sonum.muudatus) : null;
    if (!soovitus) {
      return null;
    }
    const read = eelvaateRead(soovitus, nimiIdJargi, eesmargid);
    const r8 = soovitus.reegel === "R8";
    const limiidid = limiididKokku(kategooriad);
    return (
      <SoovitusKaart
        olek={read.length > 0 ? "eelvaade" : "soovitus"}
        tekst={r8 ? t("vestlus.r8_kaart", { puudu: vormindaSumma(sonum.muudatus.puudu, keel), summa: vormindaSumma(sonum.muudatus.summa, keel) }) : tekst(soovitus.tekst)}
        read={read}
        kokkuvote={r8 ? t("vestlus.r8_kokkuvote", { vana: vormindaSumma(limiidid, keel), uus: vormindaSumma(limiidid - sonum.muudatus.puudu, keel) }) : null}
        pohi={{ silt: t("soovitus.kinnita"), onClick: () => kinnita(sonum, soovitus) }}
        teine={{ silt: t("soovitus.hiljem"), onClick: () => muudaSonumit(sonum.id, { muudatuseOlek: "peidetud" }) }}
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
      <Pais pealkiri={t("vestlus.pealkiri")} />

      <div className="vestlus-sonumid" aria-live="polite">
        {/* Tervitus ja nupud, siis sõnumid; muudatuse ettepanek (reeglikihi soovitus või R8) kaardina sõnumi all */}
        <VestluseSonum sonum={tervitus} vali={saada} />
        {vestlus.sonumid.map(sonum =>
          <VestluseSonum key={sonum.id} sonum={sonum} vali={saada} proovi={() => proovi(sonum)}>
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
