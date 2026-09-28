// Ylevaade.jsx – avaleht: vaba raha, kategooriad ja eesmärgid
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import Aken from "../../components/Aken";

function Ylevaade() {
  const { t } = useTranslation();

  return (
    <div className="leht">
      <h1>{t("ylevaade.pealkiri")}</h1>

      {/* Ajutine näide: sakiga aken ja selle all seotud aken */}
      <Aken pealkiri={t("ylevaade.sel_perioodil")} sakk>
        <p className="vaike">{t("ylevaade.alusta_kulust")}</p>
      </Aken>
      <Aken pealkiri={t("ylevaade.eesmargid")} tegevus={<Link to="/eesmargid">{t("yldine.vaata_koiki")}</Link>}>
        <p className="vaike">{t("ylevaade.eesmargid_tyhi")}</p>
      </Aken>
    </div>
  )
}

export default Ylevaade
