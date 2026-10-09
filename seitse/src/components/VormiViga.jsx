// VormiViga.jsx – lühike veateade vormi nupu juures, kui mõni väli on täitmata või vigane (väli ise võib olla ekraanilt väljas)
// viga: mõne välja veateade (tühi = teadet pole)
import { useTranslation } from "react-i18next";
import Ikoon from "./Ikoon";

function VormiViga({ viga }) {
  const { t } = useTranslation();

  if (!viga) {
    return null;
  }
  return (
    <p className="vormi-viga">
      <Ikoon nimi="viga" suurus={16} />
      {t("vead.vormis")}
    </p>
  )
}

export default VormiViga
