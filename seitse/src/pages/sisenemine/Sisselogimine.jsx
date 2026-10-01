// Sisselogimine.jsx – e-posti ja parooliga sisselogimine (näidis: backendi pole, kontrollitakse ainult välju, laetakse Kertu andmed)
import { useContext, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { epostOnOige } from "../../arvutused/yldine";
import Sisend from "../../components/Sisend";
import Nupp from "../../components/Nupp";
import Silt from "../../components/Silt";
import Ikoon from "../../components/Ikoon";

function Sisselogimine() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { kasutaja, logiSisse } = useContext(EelarveContext);

  // Väljad loetakse useRef abil, vead ja parooli nähtavus on olekus
  const epostRef = useRef();
  const paroolRef = useRef();
  const [epostViga, setEpostViga] = useState("");
  const [paroolViga, setParoolViga] = useState("");
  const [paroolNaha, setParoolNaha] = useState(false);

  // Kontrollib välju; õnnestumisel logib sisse (Kertu andmed) ja suunab Ülevaatele
  function logi(e) {
    e.preventDefault();
    setEpostViga("");
    setParoolViga("");

    const epost = epostRef.current.value.trim();
    if (epost === "") {
      setEpostViga(t("vead.epost_tyhi"));
      return;
    }
    if (!epostOnOige(epost)) {
      setEpostViga(t("vead.epost_vale"));
      return;
    }
    if (paroolRef.current.value === "") {
      setParoolViga(t("vead.parool_tyhi"));
      return;
    }

    logiSisse();
    navigate("/");
  }

  return (
    <div className="leht sisselogimine">
      {/* Pilt: mobiilis üleval (hajub alt taustaks), veebis vasak pool */}
      <div className="sisselogimine-pilt" aria-hidden="true"></div>

      <div className="sisselogimine-sisu">
        <form className="sisselogimine-vorm" onSubmit={logi} noValidate>
          <div className="sisselogimine-pealkiri">
            <h1>{t("sisselogimine.pealkiri")}</h1>
            <p className="sisselogimine-tekst">{t("sisselogimine.tekst")}</p>
          </div>

          <Sisend ref={epostRef} silt={t("sisselogimine.epost")} tyyp="email" vaartus={kasutaja.epost} viga={epostViga} />

          {/* Parool: silma nupp näitab või peidab parooli */}
          <Sisend
            ref={paroolRef}
            silt={t("sisselogimine.parool")}
            tyyp={paroolNaha ? "text" : "password"}
            viga={paroolViga}
            lopp={
              <button type="button" className="parooli-nupp" aria-label={t("sisselogimine.naita_parooli")} aria-pressed={paroolNaha} onClick={() => setParoolNaha(!paroolNaha)}>
                <Ikoon nimi="silm" suurus={20} />
              </button>
            }
          />

          {/* Parooli taastamine tuleb etapis 3 */}
          <div className="sisselogimine-unustasid">
            <Nupp variant="tekst" keelatud>
              {t("sisselogimine.unustasid")}
              <Silt variant="tulekul">{t("yldine.tulekul")}</Silt>
            </Nupp>
          </div>

          <Nupp variant="pohi" type="submit">{t("sisselogimine.logi_sisse")}</Nupp>
        </form>

        {/* Konto loomine: registreerimise leht */}
        <div className="sisselogimine-loo">
          {t("sisselogimine.pole_kontot")}
          <Nupp variant="tekst" to="/registreerimine">{t("sisselogimine.loo_konto")}</Nupp>
        </div>
      </div>
    </div>
  )
}

export default Sisselogimine
