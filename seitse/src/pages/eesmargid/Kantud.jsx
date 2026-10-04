// Kantud.jsx – kande kinnitus /eesmargid/:id/kantud (disain 3d nagu lisatulu suunamisel): avaneb kandmise paneeli „Kanna“ nupust
// (EesmargiPopup, location.state = { summa, konto }). KandeKinnitus, „Valmis“ (tagasi lehele, kust kanti), „Võta tagasi“
// (summa eesmärgilt kontole tagasi). Otse avatuna (state puudub) eesmärgi lehele
import { useContext } from "react";
import { Navigate, useLocation, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import KandeKinnitus from "../../components/KandeKinnitus";

function Kantud() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams();
  const { state } = useLocation();
  const { eesmargid, kanna } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);
  const eesmark = eesmargid.find(el => el.id === Number(id));

  // Ilma kandeta (otse avatud aadress) või kustutatud eesmärk
  if (!eesmark || !state || !state.summa) {
    return <Navigate to={eesmark ? "/eesmargid/" + eesmark.id : "/eesmargid"} replace />
  }

  // "Võta tagasi": summa eesmärgilt kontole tagasi (sama kanne vastupidi kustutab viimase kande), tagasi eelmisele lehele
  function votaTagasi() {
    kanna(eesmark.id, state.konto, -state.summa);
    naitaTeadet(t("teade.kanne_tagasi"));
    navigate(-1);
  }

  return (
    <KandeKinnitus
      eesmark={eesmark}
      summa={state.summa}
      tagasiSilt={t("teade.valmis")}
      tagasi={() => navigate(-1)}
      votaTagasi={votaTagasi}
    />
  )
}

export default Kantud
