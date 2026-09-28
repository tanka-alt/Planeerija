// Eesmargid.jsx – kõikide eesmärkide nimekiri (Kõik / Minu / Ühised)
import { useTranslation } from "react-i18next";

function Eesmargid() {
  const { t } = useTranslation();

  return (
    <div className="leht">
      <h1>{t("eesmargid.pealkiri")}</h1>
    </div>
  )
}

export default Eesmargid
