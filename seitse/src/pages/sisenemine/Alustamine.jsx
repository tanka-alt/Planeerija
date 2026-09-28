// Alustamine.jsx – onboarding 4 sammus: sissetulek, püsikulud, eesmärk, kokkuvõte
import { useTranslation } from "react-i18next";

function Alustamine() {
  const { t } = useTranslation();

  return (
    <div className="leht">
      <h1>{t("alustamine.pealkiri")}</h1>
    </div>
  )
}

export default Alustamine
