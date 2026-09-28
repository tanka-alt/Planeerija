// Ylevaade.jsx – avaleht: vaba raha, kategooriad ja eesmärgid
import { useTranslation } from "react-i18next";

function Ylevaade() {
  const { t } = useTranslation();

  return (
    <div className="leht">
      <h1>{t("ylevaade.pealkiri")}</h1>
    </div>
  )
}

export default Ylevaade
