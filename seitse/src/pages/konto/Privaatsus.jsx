// Privaatsus.jsx – privaatsus ja andmed /konto/privaatsus (disain „Privaatsus ja andmed“, K4): andmete eksport (→ /konto/eksport),
// kes andmeid näeb, ja „Kustuta konto“ (Tulekul, seda ei tehta)
import { useTranslation } from "react-i18next";
import Pais from "../../components/Pais";
import Aken from "../../components/Aken";
import NimekirjaRida from "../../components/NimekirjaRida";
import Silt from "../../components/Silt";
import Ikoon from "../../components/Ikoon";

function Privaatsus() {
  const { t } = useTranslation();

  return (
    <div className="leht privaatsus">
      <Pais pealkiri={t("konto.privaatsus")} />

      <div className="konto-read">
        <NimekirjaRida ikoon="lae_alla" nimi={t("konto.ekspordi")} alltekst={t("privaatsus.ekspordi_tekst")} nool to="/konto/eksport" />
      </div>

      {/* Kes andmeid näeb */}
      <Aken>
        <p className="privaatsus-info">
          <Ikoon nimi="kilp_linnuke" suurus={20} />
          {t("privaatsus.info")}
        </p>
      </Aken>

      <div className="konto-read">
        <NimekirjaRida ikoon="kustuta" nimi={t("privaatsus.kustuta")}>
          <Silt variant="tulekul">{t("yldine.tulekul")}</Silt>
        </NimekirjaRida>
      </div>
    </div>
  )
}

export default Privaatsus
