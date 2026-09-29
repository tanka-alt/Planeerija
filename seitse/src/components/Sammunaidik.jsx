// Sammunaidik.jsx – mitmes samm käib: lõigud (onboarding) või pidev riba (planeerija küsimused)
import { useTranslation } from "react-i18next";
import { protsent } from "../arvutused/yldine";
import Edenemisriba from "./Edenemisriba";

function Sammunaidik({ samm, kokku, variant = "loigud" }) {
  const { t } = useTranslation();

  // Iga sammu jaoks üks lõik: läbitud ja praegune tumedad, ülejäänud heledad
  const loigud = [];
  for (let i = 1; i <= kokku; i++) {
    loigud.push(i);
  }

  // Ekraanilugejale üks edenemisriba tekstiga "Samm 2 / 4", pilt ise on varjatud
  return (
    <div
      className={"sammunaidik sammunaidik-" + variant}
      role="progressbar"
      aria-valuemin="1"
      aria-valuemax={kokku}
      aria-valuenow={samm}
      aria-valuetext={t("yldine.samm", { samm, kokku })}
    >
      {variant === "riba"
        ? <span aria-hidden="true"><Edenemisriba protsent={protsent(samm, kokku)} /></span>
        : loigud.map(loik =>
            <span key={loik} className={loik <= samm ? "sammunaidik-loik tehtud" : "sammunaidik-loik"} aria-hidden="true"></span>
          )
      }
    </div>
  )
}

export default Sammunaidik
