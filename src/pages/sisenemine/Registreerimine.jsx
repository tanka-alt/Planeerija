// Registreerimine.jsx – konto loomine: nimi, e-post, parool, tingimustega nõustumine (näidis: päris kontot ei looda)
// Pärast "Loo konto" on uus tühi kasutaja sisse logitud ja alustab onboardingust (/alustamine/1)
import { useContext, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { epostOnOige } from "../../arvutused/yldine";
import Sisend from "../../components/Sisend";
import Nupp from "../../components/Nupp";
import Ikoon from "../../components/Ikoon";
import VormiViga from "../../components/VormiViga";
import { kerVeani } from "../../components/kerVeani";
import KeeleValik from "../../components/KeeleValik";

function Registreerimine() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { looKonto } = useContext(EelarveContext);

  // Väljad loetakse useRef abil; vead, parooli nähtavus ja nõustumine on olekus
  const nimiRef = useRef();
  const epostRef = useRef();
  const paroolRef = useRef();
  const [nimiViga, setNimiViga] = useState("");
  const [epostViga, setEpostViga] = useState("");
  const [paroolViga, setParoolViga] = useState("");
  const [noustunViga, setNoustunViga] = useState("");
  const [paroolNaha, setParoolNaha] = useState(false);
  const [noustun, setNoustun] = useState(false);

  // Kontrollib välju järjest; õnnestumisel loob tühja kasutaja ja viib alustamisele
  function loo(e) {
    e.preventDefault();
    kerVeani(e);
    setNimiViga("");
    setEpostViga("");
    setParoolViga("");
    setNoustunViga("");

    const nimi = nimiRef.current.value.trim();
    const epost = epostRef.current.value.trim();
    const parool = paroolRef.current.value;

    if (nimi === "") {
      setNimiViga(t("vead.nimi_tyhi"));
      return;
    }
    if (epost === "") {
      setEpostViga(t("vead.epost_tyhi"));
      return;
    }
    if (!epostOnOige(epost)) {
      setEpostViga(t("vead.epost_vale"));
      return;
    }
    if (parool === "") {
      setParoolViga(t("vead.parool_tyhi"));
      return;
    }
    // Parool: vähemalt 8 märki ja vähemalt üks number (märk "0"–"9")
    if (parool.length < 8 || !parool.split("").some(mark => mark >= "0" && mark <= "9")) {
      setParoolViga(t("vead.parool_nork"));
      return;
    }
    if (!noustun) {
      setNoustunViga(t("vead.tingimused"));
      return;
    }

    looKonto(nimi, epost);
    navigate("/alustamine/1");
  }

  return (
    <div className="leht alustamine registreerimine">
      <KeeleValik />

      {/* Veebis vasakul pilt, mobiilis peidus */}
      <div className="sisselogimine-pilt alustamine-pilt" aria-hidden="true"></div>

      <form className="alustamine-sisu" onSubmit={loo} noValidate>
        {/* Mobiilis tagasi sisselogimisele */}
        <div className="alustamine-pais">
          <Nupp variant="ikoon" silt={t("yldine.tagasi")} to="/sisselogimine"><Ikoon nimi="tagasi" suurus={20} /></Nupp>
        </div>

        <div className="alustamine-pealkiri">
          <h1>{t("registreerimine.pealkiri")}</h1>
          <p>{t("registreerimine.tekst")}</p>
        </div>

        <div className="registreerimine-vorm">
          <Sisend ref={nimiRef} silt={t("vorm.nimi")} viga={nimiViga} kohustuslik />
          <Sisend ref={epostRef} silt={t("sisselogimine.epost")} tyyp="email" viga={epostViga} kohustuslik />

          {/* Parool silma nupuga ja nõuded */}
          <div className="registreerimine-parool">
            <Sisend
              ref={paroolRef}
              silt={t("sisselogimine.parool")}
              tyyp={paroolNaha ? "text" : "password"}
              viga={paroolViga}
              kohustuslik
              lopp={
                <button type="button" className="parooli-nupp" aria-label={t("sisselogimine.naita_parooli")} aria-pressed={paroolNaha} onClick={() => setParoolNaha(!paroolNaha)}>
                  <Ikoon nimi="silm" suurus={20} />
                </button>
              }
            />
            <p className="registreerimine-noue"><Ikoon nimi="linnuke" suurus={16} />{t("registreerimine.noue_pikkus")}</p>
            <p className="registreerimine-noue"><Ikoon nimi="linnuke" suurus={16} />{t("registreerimine.noue_number")}</p>
          </div>
        </div>

        {/* Nõustumine: peidetud päris linnuke, nähtav ruut */}
        <label className="registreerimine-noustun">
          <input type="checkbox" className="peidetud" checked={noustun} onChange={() => setNoustun(!noustun)} aria-invalid={noustunViga ? "true" : "false"} aria-required="true" />
          <span className="registreerimine-ruut" aria-hidden="true">{noustun && <Ikoon nimi="linnuke" suurus={14} />}</span>
          <span>
            {t("registreerimine.noustun")} <b>{t("registreerimine.tingimused")}</b> {t("registreerimine.ja")} <b>{t("registreerimine.privaatsus")}</b>
            <span className="kohustuslik" aria-hidden="true"> *</span>
          </span>
        </label>
        {noustunViga && <p className="sisend-viga" role="alert"><Ikoon nimi="viga" suurus={16} />{noustunViga}</p>}

        <div className="alustamine-vahe"></div>
        <div className="alustamine-nupud">
          <VormiViga viga={nimiViga || epostViga || paroolViga || noustunViga} />
          <Nupp variant="pohi" type="submit">{t("sisselogimine.loo_konto")}</Nupp>
          <Nupp variant="tekst" to="/sisselogimine">{t("registreerimine.on_konto")}</Nupp>
        </div>
      </form>
    </div>
  )
}

export default Registreerimine
