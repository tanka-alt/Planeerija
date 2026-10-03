// VihjeRida.jsx – vihje teistel ekraanidel (disain B): väike Planeerija logo ja "Planeerijal on ettepanek →"
// soovitus: soovituse id (nt "r1-valjas_soomine"), siis viib link Planeeri lehel otse selle kaardi juurde (/planeeri#soovitus-…).
// vestlusesse: link avab vestluse, kus Planeerija jätkab selle soovitusega (kui AI on seadetes sees; muidu Planeeri leht)
import { useContext } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../context/EelarveContext";
import Taepiring from "./Taepiring";

function VihjeRida({ soovitus, vestlusesse }) {
  const { t } = useTranslation();
  const { planeerijaSeaded } = useContext(EelarveContext);

  if (vestlusesse && soovitus && planeerijaSeaded.ai) {
    return (
      <Link to="/planeeri/vestlus" state={{ soovitus }} className="vihje-rida">
        <Taepiring suurus={20} />
        {t("soovitus.ettepanek")}
      </Link>
    )
  }

  return (
    <Link to={soovitus ? "/planeeri#soovitus-" + soovitus : "/planeeri"} className="vihje-rida">
      <Taepiring suurus={20} />
      {t("soovitus.ettepanek")}
    </Link>
  )
}

export default VihjeRida
