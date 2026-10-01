// VihjeRida.jsx – vihje teistel ekraanidel (disain B): väike assistendi tunnus ja "Assistendil on ettepanek →"
// soovitus: soovituse id (nt "r1"), siis viib link Planeeri lehel otse selle kaardi juurde (/planeeri#soovitus-r1)
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Taepiring from "./Taepiring";

function VihjeRida({ soovitus }) {
  const { t } = useTranslation();

  return (
    <Link to={soovitus ? "/planeeri#soovitus-" + soovitus : "/planeeri"} className="vihje-rida">
      <Taepiring suurus={20} />
      {t("soovitus.ettepanek")}
    </Link>
  )
}

export default VihjeRida
