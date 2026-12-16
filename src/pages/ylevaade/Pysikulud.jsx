// Pysikulud.jsx – püsikulude leht /pysikulud (disain 3j): kokku kuus ja nimekiri koos lisamise ja muutmisega (PysikuludNimekiri)
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { pysikuludKokku } from "../../arvutused/eelarve";
import { vormindaSumma } from "../../arvutused/yldine";
import Pais from "../../components/Pais";
import FookusAken from "../../components/FookusAken";
import PysikuludNimekiri from "../../components/PysikuludNimekiri";

function Pysikulud() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const { pysikulud } = useContext(EelarveContext);

  return (
    <div className="leht pysikulud">
      <Pais pealkiri={t("pysikulud.pealkiri")} />

      {/* Kokku kuus ja mitu püsikulu on vaba raha sisse arvestatud */}
      <FookusAken seeme={3}>
        <div className="pysikulud-kokku">
          <div>
            <p className="fookus-silt">{t("pysikulud.kokku_kuus")}</p>
            <p className="pysikulud-summa">{vormindaSumma(pysikuludKokku(pysikulud), keel)}</p>
          </div>
          <p className="pysikulud-arv">
            {t("pysikulud.arv", { count: pysikulud.length })}<br />
            {t("pysikulud.arvestatud")}
          </p>
        </div>
      </FookusAken>

      {/* Nimekiri, "+ Lisa püsikulu" ja lisamise / muutmise paneel */}
      <PysikuludNimekiri />
    </div>
  )
}

export default Pysikulud
