// KinnitusDialoog.jsx – kinnitus enne pöördumatut tegevust (disain 4a, 3z): pealkiri, tekst, põhinupp ja "Tühista"
// Väike aken ekraani keskel (AlumineLeht keskel, brauseri <dialog>). hoiatus: hoiatusikoon pealkirja kohal (nt kustutamine)
import { useTranslation } from "react-i18next";
import AlumineLeht from "./AlumineLeht";
import Nupp from "./Nupp";
import Ikoon from "./Ikoon";

function KinnitusDialoog({ avatud, sulge, pealkiri, tekst, kinnitaSilt, kinnita, hoiatus }) {
  const { t } = useTranslation();

  return (
    <AlumineLeht keskel avatud={avatud} sulge={sulge} pealkiri={pealkiri}>
      <div className="kinnitus-dialoog">
        <div className="kinnitus-dialoog-tekst">
          {hoiatus && <span className="hoiatus-teade-ikoon"><Ikoon nimi="hyyumark" suurus={18} /></span>}
          <h2>{pealkiri}</h2>
          <p>{tekst}</p>
        </div>
        <Nupp variant="pohi" onClick={kinnita}>{kinnitaSilt}</Nupp>
        <Nupp variant="teisene" onClick={sulge}>{t("yldine.tyhista")}</Nupp>
      </div>
    </AlumineLeht>
  )
}

export default KinnitusDialoog
