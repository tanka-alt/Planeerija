// Vestlus.jsx – vestlus Planeerijaga /planeeri/vestlus (disain 4i–4m, K6a): kasutaja küsimused paremal, Planeerija vastused
// logoga vasakul, kiirvastuse nupud, muudatuse ettepanek SoovitusKaardina (eelvaade → Kinnita), all sisestusväli.
// Muudatused on ainult reeglikihi tüübid: reeglikihi soovitus (R1, R3, R4, R7) id järgi või R8 ost (kärbete eelvaade);
// kinnitamine käib sama rakendaSoovitus() kaudu nagu Planeeri lehel ("Minu plaanid", "Võta tagasi").
// Olekud: mõtleb (Taepiring chat), viga ("Proovi uuesti"), internetita. Küsimus ja koondnumbrid lähevad serverisse (api/planeerija.js).
// Vestlus on sessionStorage'is (võti "vestlus"): lehelt lahkudes ja tagasi tulles on see alles, brauseri sulgemisel kaob.
// Planeeri "Küsi Planeerijalt" väljalt tullakse küsimusega (location.state.kusimus), see saadetakse kohe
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
import Taepiring from "../../components/Taepiring";
import SoovitusKaart from "../../components/SoovitusKaart";
import Ikoon from "../../components/Ikoon";
import Nupp from "../../components/Nupp";

function Vestlus() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const navigate = useNavigate();
  const { state } = useLocation();
  const andmed = useContext(EelarveContext);
  const { kategooriad, eesmargid, aktiivsedSoovitused, rakendaSoovitus, votaPlaanTagasi, planeerijaSeaded } = andmed;
  const { naitaTeadet } = useContext(TeadeContext);

  // Planeeri lehelt kaasa toodud küsimus (saadetakse kohe)
  const ootel = state && state.kusimus ? state.kusimus : null;

  // Vestlus: { sessionId, sonumid: [{ id, kes: "kasutaja" | "planeerija", tekst, kiirvastused, muudatus, muudatuseOlek, olek, kusimus }] }
  const [vestlus, setVestlus] = useState(() => {
    const vana = JSON.parse(sessionStorage.getItem("vestlus")) || { sessionId: crypto.randomUUID(), sonumid: [] };
    return ootel ? { ...vana, sonumid: vana.sonumid.concat({ id: vana.sonumid.length + 1, kes: "kasutaja", tekst: ootel }) } : vana;
  });
  const [motleb, setMotleb] = useState(Boolean(ootel));
  const sisendRef = useRef();
  const lopuRef = useRef();
  const alustatud = useRef(false);

  // Uus sõnum lõppu (id = järjekorranumber); salvestatakse sessionStorage'isse
  function lisaSonum(sonum) {
    setVestlus(vana => {
      const uus = { ...vana, sonumid: vana.sonumid.concat({ ...sonum, id: vana.sonumid.length + 1 }) };
      sessionStorage.setItem("vestlus", JSON.stringify(uus));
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
      sessionStorage.setItem("vestlus", JSON.stringify(uus));
      return uus;
    });
  }

  // Kategooria nimi id järgi ja soovituse tekst (sama mis Planeeri lehel)
  function nimiIdJargi(id) {
    const kategooria = kategooriad.find(k => k.id === id);
    return kategooria ? kategooriaNimi(kategooria, t) : id;
  }
  function tekst(osa) {
    return soovituseTekst(osa, t, vormindaSumma, keel, nimiIdJargi);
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

  // Planeeri lehelt tulnud küsimus saadetakse üks kord (aadressi olek tühjendatakse, et värskendamine ei saadaks uuesti)
  useEffect(() => {
    if (ootel && !alustatud.current) {
      alustatud.current = true;
      navigate("/planeeri/vestlus", { replace: true, state: null });
      kysi(ootel);
    }
    // Ainult avamisel
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
        {vestlus.sonumid.length === 0 && !motleb && <p className="vaike vestlus-tyhi">{t("vestlus.tyhi")}</p>}

        {vestlus.sonumid.map(sonum => sonum.kes === "kasutaja"
          ? <p key={sonum.id} className="vestlus-kasutaja">{sonum.tekst}</p>
          : <div key={sonum.id} className="vestlus-planeerija">
              <Taepiring suurus={28} />
              <div className="vestlus-planeerija-sisu">
                {/* Vastus, viga (koos "Proovi uuesti") või internetita */}
                {!sonum.olek && <p className="vestlus-mull">{sonum.tekst}</p>}
                {sonum.olek === "viga" &&
                  <>
                    <p className="vestlus-mull">{t("vestlus.viga")}</p>
                    <div className="vestlus-kiirvastused">
                      <button type="button" onClick={() => proovi(sonum)}>{t("vestlus.proovi")}</button>
                    </div>
                  </>
                }
                {sonum.olek === "internetita" && <p className="vestlus-mull">{t("vestlus.internetita")}</p>}

                {/* Kiirvastused (Planeerija pakutud järgmised sammud) */}
                {sonum.kiirvastused && sonum.kiirvastused.length > 0 &&
                  <div className="vestlus-kiirvastused">
                    {sonum.kiirvastused.map(valik => <button key={valik} type="button" onClick={() => saada(valik)}>{valik}</button>)}
                  </div>
                }

                {/* Muudatuse ettepanek (reeglikihi soovitus või R8): eelvaade ja Kinnita; pärast kinnitamist kinnitatud kaart */}
                {sonum.muudatus && muudatuseKaart(sonum)}
              </div>
            </div>
        )}

        {/* Mõtleb: Taepiring chat ikooniga */}
        {motleb &&
          <div className="vestlus-planeerija" role="status">
            <Taepiring suurus={28} ikoon="chat" ring="motleb" />
            <p className="vestlus-mull vestlus-motleb">{t("soovitus.motlen")}</p>
          </div>
        }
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
