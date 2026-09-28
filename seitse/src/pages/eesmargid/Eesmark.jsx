// Eesmark.jsx – ühe eesmärgi detailvaade: kogutud summa, liikmed, sissemakse
import { useTranslation } from "react-i18next";

function Eesmark() {
  const { t } = useTranslation();

  return (
    <div className="leht">
      <h1>{t("eesmark.pealkiri")}</h1>
    </div>
  )
}

export default Eesmark
