// Vestlus.jsx – vestlus Planeerijaga /planeeri/vestlus (disain 4i–4m, K6a): kasutaja küsimused paremal, Planeerija vastused
// logoga vasakul, kiirvastuse nupud, muudatuse ettepanek SoovitusKaardina (eelvaade → Kinnita), all sisestusväli.
// Olekud: mõtleb (Taepiring chat), viga ("Proovi uuesti"), internetita. Küsimus ja koondnumbrid lähevad serverisse (api/planeerija.js).
// Vestlus on sessionStorage'is (võti "vestlus"): lehelt lahkudes ja tagasi tulles on see alles, brauseri sulgemisel kaob.
// Planeeri "Küsi Planeerijalt" väljalt tullakse küsimusega (location.state.kusimus), see saadetakse kohe
import { useContext, useEffect, useRef, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import { planeerijaKokkuvote, kysiPlaneerijalt } from "../../api/planeerija";
import { vormindaSumma } from "../../arvutused/yldine";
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
  const { kategooriad, muudaKategooriat, planeerijaSeaded } = andmed;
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

  // Küsib serverilt; vastus, viga või internetita olek tuleb Planeerija sõnumina
  function kysi(kusimus) {
    const kokkuvote = planeerijaKokkuvote(andmed, kategooria => kategooriaNimi(kategooria, t));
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

  // Muudatuse kinnitamine (kategooria limiit), Teade + "Võta tagasi"
  function kinnita(sonum) {
    const kategooria = kategooriad.find(k => k.id === sonum.muudatus.kategooriaId);
    if (!kategooria) {
      return;
    }
    const vanaLimiit = kategooria.limiit;
    muudaKategooriat(kategooria.id, { limiit: sonum.muudatus.uusLimiit });
    muudaSonumit(sonum.id, { muudatuseOlek: "kinnitatud" });
    naitaTeadet(t("vestlus.limiit_muudetud", { kategooria: kategooriaNimi(kategooria, t), summa: vormindaSumma(sonum.muudatus.uusLimiit, keel) }), () => {
      muudaKategooriat(kategooria.id, { limiit: vanaLimiit });
      muudaSonumit(sonum.id, { muudatuseOlek: "eelvaade" });
    });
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

                {/* Muudatuse ettepanek: eelvaade ja Kinnita; pärast kinnitamist kinnitatud kaart */}
                {sonum.muudatus && sonum.muudatuseOlek === "eelvaade" &&
                  <SoovitusKaart
                    olek="eelvaade"
                    tekst={sonum.muudatus.pealkiri}
                    read={sonum.muudatus.read}
                    pohi={{ silt: t("soovitus.kinnita"), onClick: () => kinnita(sonum) }}
                    teine={{ silt: t("soovitus.hiljem"), onClick: () => muudaSonumit(sonum.id, { muudatuseOlek: "peidetud" }) }}
                  />
                }
                {sonum.muudatus && sonum.muudatuseOlek === "kinnitatud" &&
                  <SoovitusKaart olek="kinnitatud" tekst={t("vestlus.kinnitatud")} />
                }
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
