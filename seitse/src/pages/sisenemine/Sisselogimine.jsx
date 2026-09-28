// Sisselogimine.jsx – e-posti ja parooliga sisselogimine
import { useTranslation } from "react-i18next";

function Sisselogimine() {
  const { t } = useTranslation();

  return (
    <div className="leht">
      <h1>{t("sisselogimine.pealkiri")}</h1>
    </div>
  )
}

export default Sisselogimine
