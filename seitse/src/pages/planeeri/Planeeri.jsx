// Planeeri.jsx – Planeeri algusvaade (2n): etapis 1 ainult "Mida soovid saavutada?" valikud (Auto töötab, teised tulekul)
// Assistendi soovitused, vaba tekst (vestlus) ja "Minu plaanid" tulevad hiljem (HILJEM.md)
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Aken from "../../components/Aken";
import Ikoon from "../../components/Ikoon";
import Silt from "../../components/Silt";

function Planeeri() {
  const { t } = useTranslation();

  return (
    <div className="leht planeeri">
      <h1 className="planeeri-pealkiri">{t("menyy.planeeri")}</h1>

      {/* Küsi assistendilt: teemad; Auto käivitab planeerija voo */}
      <Aken pealkiri={t("planeerija.kysi")}>
        <p className="vaike">{t("planeerija.mida_saavutada")}</p>
        <div className="planeeri-teemad">
          <Link to="/planeeri/auto/1" className="planeeri-teema">{t("valik.auto")}</Link>
          {["reis", "kodu", "muu"].map(teema =>
            <span key={teema} className="planeeri-teema keelatud" aria-disabled="true">
              {t("valik." + teema)}
              <Silt variant="tulekul">{t("yldine.tulekul")}</Silt>
            </span>
          )}
        </div>
        <p className="planeeri-privaatsus"><Ikoon nimi="lukk" suurus={16} />{t("planeerija.andmed_kontol")}</p>
      </Aken>
    </div>
  )
}

export default Planeeri
