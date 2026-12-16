// Suunatud.jsx – lisatulu suunamise kinnitus (disain 3d) aadressil /eelarve/suunatud/:id (tulu tehingu id): KandeKinnitus,
// „Tagasi tuludesse“, „Võta tagasi“ (tulu on jälle suunamata, raha läheb eesmärgilt kontole tagasi)
import { useContext } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import KandeKinnitus from "../../components/KandeKinnitus";

function Suunatud() {
  const { t } = useTranslation();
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

  // "Võta tagasi": tulu on jälle suunamata, raha läheb eesmärgilt kontole tagasi
  function votaTagasi() {
    suunaTulu(tehing, eesmark.id, true);
    naitaTeadet(t("teade.suunamine_tagasi"));
    navigate("/eelarve?vaade=tulud");
  }

  return (
    <KandeKinnitus
      eesmark={eesmark}
      summa={tehing.summa}
      tagasiSilt={t("tulud.tagasi_tuludesse")}
      tagasi={() => navigate("/eelarve?vaade=tulud")}
      votaTagasi={votaTagasi}
    />
  )
}

export default Suunatud
