// KeeleValik.jsx – kompaktne keele lüliti (ET | EN) sisselogimise ja registreerimise lehe paremas ülanurgas,
// et keele saaks valida enne kontot (sama valik mis Konto → Keel)
import { useTranslation } from "react-i18next";
import Lulitus from "./Lulitus";
import { keeled, vahetaKeel } from "./keeled";

function KeeleValik() {
  const { t, i18n } = useTranslation();

  return (
    <div className="keele-valik">
      <Lulitus
        silt={t("konto.keel")}
        valikud={keeled.map(keel => ({ vaartus: keel.kood, silt: keel.lyhend }))}
        valitud={keeled.some(keel => keel.kood === i18n.language) ? i18n.language : keeled[0].kood}
        muuda={kood => vahetaKeel(i18n, kood)}
      />
    </div>
  )
}

export default KeeleValik
