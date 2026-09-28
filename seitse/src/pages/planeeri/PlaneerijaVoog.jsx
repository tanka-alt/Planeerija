// PlaneerijaVoog.jsx – planeerija küsimused, mõtlemine, tulemus ja kinnitus (Auto teema)
import { useTranslation } from "react-i18next";

function PlaneerijaVoog() {
  const { t } = useTranslation();

  return (
    <div className="leht">
      <h1>{t("planeerija.pealkiri")}</h1>
    </div>
  )
}

export default PlaneerijaVoog
