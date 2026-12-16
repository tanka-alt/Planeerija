// PlaneerijaSoovitusKast.jsx – reeglikihi soovitus oma tabis (Eelarve ja kategooria: R1, R2; eesmärgid ja eesmärk: R3, R7):
// aknas helehall Silt "Soovitus", kollase hüüumärgiga soovituse tekst (HoiatusTeade) ja vihjerida "Planeerijal on ettepanek →",
// mis avab vestluse, kus Planeerija jätkab selle soovitusega (AI väljas: Planeeri leht selle soovituse kaardi juures).
// Tulu (R4) jääb Tuludesse tavalise VihjeRida'ga
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../context/EelarveContext";
import { vormindaSumma } from "../arvutused/yldine";
import { soovituseTekst } from "./soovitus";
import { kategooriaNimi } from "./kategooriaNimi";
import Aken from "./Aken";
import Silt from "./Silt";
import HoiatusTeade from "./HoiatusTeade";
import VihjeRida from "./VihjeRida";

function PlaneerijaSoovitusKast({ soovitus }) {
  const { t, i18n } = useTranslation();
  const { kategooriad } = useContext(EelarveContext);

  // Soovituse tekst (sama mis Planeeri lehel): kategooriad tõlgitud nimega
  function nimiIdJargi(id) {
    const kategooria = kategooriad.find(k => k.id === id);
    return kategooria ? kategooriaNimi(kategooria, t) : id;
  }
  const tekst = soovituseTekst(soovitus.tekst, t, vormindaSumma, i18n.language, nimiIdJargi);

  return (
    <Aken>
      <div className="planeerija-soovitus">
        <Silt variant="soovitus">{t("soovitus.silt")}</Silt>
        <HoiatusTeade>{tekst}</HoiatusTeade>
        <VihjeRida soovitus={soovitus.id} vestlusesse />
      </div>
    </Aken>
  )
}

export default PlaneerijaSoovitusKast
