// PlaneerijaSeaded.jsx – Planeerija seaded /planeeri/seaded (disain 4n, Planeeri päise mutrivõtmest): "Näita soovitusi" (lüliti),
// "AI sõnastus ja vestlus" (lüliti: väljas = vestlust pole, K6a), "Plaanide ajalugu" (→ /planeeri/plaanid), "Mida Planeerija näeb",
// "Lähtesta peidetud soovitused".
// Seaded salvestab Provider localStorage'isse (võti "planeerijaSeaded")
import { useContext } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import Pais from "../../components/Pais";
import Aken from "../../components/Aken";
import Nupp from "../../components/Nupp";
import Ikoon from "../../components/Ikoon";
import Luliti from "../../components/Luliti";

function PlaneerijaSeaded() {
  const { t } = useTranslation();
  const { planeerijaSeaded, muudaPlaneerijaSeadeid, lahtestaPeidetud, plaanid } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);

  // "Hiljem" alla peidetud soovitused tagasi, Teade
  function lahtesta() {
    lahtestaPeidetud();
    naitaTeadet(t("seaded.lahtestatud"));
  }

  return (
    <div className="leht planeerija-seaded">
      <Pais pealkiri={t("seaded.pealkiri")} />

      {/* Lülitid: soovitused sees/väljas; AI sõnastus ja vestlus sees/väljas (väljas olekus vestlust pole) */}
      <Aken>
        <div className="seaded-read">
          <div className="seaded-rida">
            <span className="rida-tekst">
              <span className="rida-nimi">{t("seaded.naita_soovitusi")}</span>
            </span>
            <Luliti sees={planeerijaSeaded.naitaSoovitusi} muuda={uus => muudaPlaneerijaSeadeid({ naitaSoovitusi: uus })} silt={t("seaded.naita_soovitusi")} />
          </div>
          <div className="seaded-rida">
            <span className="rida-tekst">
              <span className="rida-nimi">{t("seaded.ai")}</span>
              <span className="rida-alltekst">{t("seaded.ai_tekst")}</span>
            </span>
            <Luliti sees={planeerijaSeaded.ai} muuda={uus => muudaPlaneerijaSeadeid({ ai: uus })} silt={t("seaded.ai")} />
          </div>
        </div>
      </Aken>

      {/* Plaanide ajalugu: kinnitatud plaanid, neid saab vaadata, muuta ja tagasi võtta */}
      <Aken>
        <div className="seaded-read">
          <Link to="/planeeri/plaanid" className="seaded-rida seaded-link">
            <span className="rida-tekst">
              <span className="rida-nimi">{t("planeerija.ajalugu")}</span>
              <span className="rida-alltekst">{t("seaded.ajalugu_tekst", { count: plaanid.length })}</span>
            </span>
            <Ikoon nimi="nool" suurus={20} />
          </Link>
        </div>
      </Aken>

      {/* Mida Planeerija näeb: ainult koondnumbrid */}
      <Aken>
        <div className="seaded-naeb">
          <Ikoon nimi="silm" suurus={20} />
          <h3>{t("seaded.naeb_pealkiri")}</h3>
        </div>
        <p className="seaded-naeb-tekst">{t("seaded.naeb_tekst")}</p>
      </Aken>

      {/* "Hiljem" alla peidetud soovitused tagasi */}
      <Nupp variant="tekst" onClick={lahtesta}>{t("seaded.lahtesta")}</Nupp>
    </div>
  )
}

export default PlaneerijaSeaded
