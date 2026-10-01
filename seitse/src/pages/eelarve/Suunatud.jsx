// Suunatud.jsx – lisatulu suunamise kinnitus (disain 3d): täpiring eesmärgi värvis, uus seis, "Tagasi tuludesse", "Võta tagasi"
import { useContext } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import { protsent, vormindaSumma } from "../../arvutused/yldine";
import Taepiring from "../../components/Taepiring";
import Edenemisriba from "../../components/Edenemisriba";
import Nupp from "../../components/Nupp";
import Ikoon from "../../components/Ikoon";

function Suunatud() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const navigate = useNavigate();
  const { id } = useParams();
  const { tehingud, eesmargid, suunaTulu } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);

  // Tulu ja eesmärk, kuhu see suunati
  const tehing = tehingud.find(el => el.id === Number(id));
  const eesmark = tehing ? eesmargid.find(el => el.id === tehing.eesmark) : null;

  // Kui tulu pole eesmärgile suunatud (vale aadress või tagasi võetud), siis tagasi tuludesse
  if (!eesmark) {
    return <Navigate to="/eelarve?vaade=tulud" replace />
  }

  const kohal = Math.round(protsent(eesmark.kogutud, eesmark.sihtsumma));

  // "Võta tagasi": tulu on jälle suunamata, raha läheb eesmärgilt kontole tagasi
  function votaTagasi() {
    suunaTulu(tehing, eesmark.id, true);
    naitaTeadet(t("teade.suunamine_tagasi"));
    navigate("/eelarve?vaade=tulud");
  }

  return (
    <div className="leht suunatud">
      <div className="suunatud-pais">
        <Nupp variant="ikoon" silt={t("yldine.sulge")} to="/eelarve?vaade=tulud"><Ikoon nimi="sulge" suurus={18} /></Nupp>
      </div>

      {/* Täpiring: eesmärgi ikoon ja täituvus */}
      <div className="suunatud-keskel" role="status">
        <Taepiring suurus={200} varv={eesmark.varv} ikoon={eesmark.ikoon} ring="protsent" taidetud={kohal / 100} />
        <h1>{t("tulud.liikus", { summa: vormindaSumma(tehing.summa, keel), eesmark: eesmark.nimi })}</h1>
      </div>

      {/* Uus seis */}
      <section className={"aken suunatud-seis id-" + eesmark.varv}>
        <div className="suunatud-seis-rida">
          <span>{t("tulud.nyyd_kohal", { protsent: kohal })}</span>
          <span>{kohal}%</span>
        </div>
        <Edenemisriba protsent={kohal} variant="tume" />
        <p className="vaike">{vormindaSumma(eesmark.kogutud, keel) + " / " + vormindaSumma(eesmark.sihtsumma, keel)}</p>
      </section>

      <div className="suunatud-nupud">
        <Nupp variant="pohi" to="/eelarve?vaade=tulud">{t("tulud.tagasi_tuludesse")}</Nupp>
        <Nupp variant="teisene" onClick={votaTagasi}><Ikoon nimi="vota_tagasi" suurus={18} />{t("teade.vota_tagasi")}</Nupp>
      </div>
    </div>
  )
}

export default Suunatud
