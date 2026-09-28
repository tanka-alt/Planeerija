// Kategooria.jsx – ühe kategooria limiit, kulutatud summa ja tehingud
import { useTranslation } from "react-i18next";

function Kategooria() {
  const { t } = useTranslation();

  return (
    <div className="leht">
      <h1>{t("kategooria.pealkiri")}</h1>
    </div>
  )
}

export default Kategooria
