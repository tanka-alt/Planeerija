// Parool.jsx – parooli taastamine /parool (disain „Parooli taastamine“ ja „Link saadetud“, K5), menüüta ja ka sisse logimata:
// e-post (eeltäidetud), „Saada link“; teine olek: Taepiring ümbrikuga, „Saatsime lingi aadressile …“, „Saada uuesti“.
// Backendi pole: e-kirja päriselt ei saadeta, demorežiimis ütleb seda väike tekst
import { useContext, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import { epostOnOige } from "../../arvutused/yldine";
import { DEMOREZIIM } from "../../seaded";
import Sisend from "../../components/Sisend";
import Nupp from "../../components/Nupp";
import { kerVeani } from "../../components/kerVeani";
import Ikoon from "../../components/Ikoon";
import Taepiring from "../../components/Taepiring";

function Parool() {
  const { t } = useTranslation();
  const { kasutaja } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);
  const epostRef = useRef();

  // Viga ja aadress, kuhu link saadeti ("" = veel saatmata)
  const [viga, setViga] = useState("");
  const [saadetud, setSaadetud] = useState("");

  // Kontrollib e-posti ja „saadab“ lingi
  function saada(e) {
    e.preventDefault();
    kerVeani(e);
    const epost = epostRef.current.value.trim();
    if (epost === "") {
      setViga(t("vead.epost_tyhi"));
      return;
    }
    if (!epostOnOige(epost)) {
      setViga(t("vead.epost_vale"));
      return;
    }
    setSaadetud(epost);
  }

  return (
    <div className="leht alustamine registreerimine parool">
      {/* Veebis vasakul pilt, mobiilis peidus */}
      <div className="sisselogimine-pilt alustamine-pilt" aria-hidden="true"></div>

      <div className="alustamine-sisu">
        <div className="alustamine-pais">
          <Nupp variant="ikoon" silt={t("yldine.tagasi")} to="/sisselogimine"><Ikoon nimi="tagasi" suurus={20} /></Nupp>
        </div>

        {saadetud === ""
          ? <form className="parool-vorm" onSubmit={saada} noValidate>
              <div className="alustamine-pealkiri">
                <h1>{t("parool.pealkiri")}</h1>
                <p>{t("parool.tekst")}</p>
              </div>
              <div className="registreerimine-vorm">
                <Sisend ref={epostRef} silt={t("sisselogimine.epost")} tyyp="email" vaartus={kasutaja.epost} viga={viga} kohustuslik />
              </div>
              <div className="alustamine-vahe"></div>
              <Nupp variant="pohi" type="submit">{t("parool.saada")}</Nupp>
              <Nupp variant="tekst" to="/sisselogimine">{t("parool.tagasi")}</Nupp>
            </form>
          : <div className="parool-saadetud" role="status">
              <Taepiring suurus={128} ikoon="ymbrik" ring="puudub" />
              <h1>{t("parool.postkast")}</h1>
              <p>{t("parool.saatsime")} <strong>{saadetud}</strong></p>
              <div className="alustamine-vahe"></div>
              <Nupp variant="pohi" to="/sisselogimine">{t("parool.tagasi")}</Nupp>
              <Nupp variant="tekst" onClick={() => naitaTeadet(t("parool.uuesti_saadetud"))}>{t("parool.uuesti")}</Nupp>
            </div>
        }

        {DEMOREZIIM && <p className="vaike demo-markus">{t("parool.demo")}</p>}
      </div>
    </div>
  )
}

export default Parool
