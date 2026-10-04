// Profiil.jsx – profiili muutmine /konto/profiil (disain „Muuda profiili“, K2): pilt pliiatsiga, nimi, e-post ja Ülevaate bänner
// (pilt või muster kasutaja värvis). „Salvesta“ → muudaProfiili() (uus eesnimi ka ühiste eesmärkide liikmetesse ja kannetesse),
// Konto leht ja Teade „Võta tagasi“
import { useContext, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import { epostOnOige } from "../../arvutused/yldine";
import { pildiAadress } from "../../components/pildiAadress";
import Pais from "../../components/Pais";
import Aken from "../../components/Aken";
import Sisend from "../../components/Sisend";
import Banner from "../../components/Banner";
import PildiNupp from "../../components/PildiNupp";
import Ikoon from "../../components/Ikoon";
import Nupp from "../../components/Nupp";

function Profiil() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { kasutaja, muudaProfiili } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);
  const nimiRef = useRef();
  const epostRef = useRef();

  // Pilt ja bänner muutuvad eelvaates kohe, salvestatakse alles „Salvesta“ nupuga; väljade vead
  const [pilt, setPilt] = useState(kasutaja.pilt);
  const [banner, setBanner] = useState(kasutaja.banner);
  const [nimiViga, setNimiViga] = useState("");
  const [epostViga, setEpostViga] = useState("");

  // Kontrollib välju ja salvestab; Teade „Võta tagasi“ taastab endised väärtused
  function salvesta(e) {
    e.preventDefault();
    const nimi = nimiRef.current.value.trim();
    const epost = epostRef.current.value.trim();
    setNimiViga("");
    setEpostViga("");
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
    const endised = muudaProfiili({ nimi, epost, pilt, banner });
    navigate("/konto");
    naitaTeadet(t("profiil.salvestatud"), () => muudaProfiili(endised));
  }

  return (
    <form className="leht profiil" onSubmit={salvesta} noValidate>
      <Pais pealkiri={t("profiil.pealkiri")} />

      {/* Profiilipilt (või esitäht), pliiats valib uue pildi */}
      <div className="profiil-pilt">
        {pilt
          ? <img src={pildiAadress(pilt)} alt="" />
          : <span className={"konto-taht id-" + kasutaja.varv} aria-hidden="true">{kasutaja.nimi.slice(0, 1)}</span>
        }
        <PildiNupp muuda={setPilt} silt={t("konto.muuda_pilti")}><Ikoon nimi="pliiats" suurus={16} /></PildiNupp>
      </div>

      {/* Nimi ja e-post */}
      <Aken>
        <div className="profiil-valjad">
          <Sisend silt={t("vorm.nimi")} ref={nimiRef} vaartus={kasutaja.nimi} viga={nimiViga} />
          <Sisend silt={t("sisselogimine.epost")} ref={epostRef} tyyp="email" vaartus={kasutaja.epost} viga={epostViga} />
        </div>
      </Aken>

      {/* Ülevaate bänner: eelvaade nagu Ülevaates, „Lisa pilt“ / „Vaheta pilt“ ja „Eemalda“ (toob mustri kasutaja värvis) */}
      <Aken pealkiri={t("profiil.banner")} alapealkiri={t("profiil.banner_tekst")}>
        <div className="vorm-banner">
          <Banner pilt={banner} asetus="center 58%" varv={kasutaja.varv} seeme="kasutaja" />
          <div className="vorm-banner-nupud">
            <PildiNupp muuda={setBanner} silt={banner ? t("eesmargivorm.vaheta_pilt") : t("eesmargivorm.lisa_pilt")}>
              <Ikoon nimi="pilt" suurus={16} />
              {banner ? t("eesmargivorm.vaheta_pilt") : t("eesmargivorm.lisa_pilt")}
            </PildiNupp>
            {banner &&
              <button type="button" className="nupp pildi-nupp" onClick={() => setBanner(null)}>
                <Ikoon nimi="sulge" suurus={16} />
                {t("eesmargivorm.eemalda")}
              </button>
            }
          </div>
        </div>
      </Aken>

      <Nupp variant="pohi" type="submit">{t("yldine.salvesta")}</Nupp>
    </form>
  )
}

export default Profiil
