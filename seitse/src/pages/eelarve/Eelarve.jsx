// Eelarve.jsx – perioodi kulud ja tulud, kategooriad
import { useTranslation } from "react-i18next";

function Eelarve() {
  const { t } = useTranslation();

  return (
    <div className="leht">
      <h1>{t("eelarve.pealkiri")}</h1>
    </div>
  )
}

export default Eelarve
