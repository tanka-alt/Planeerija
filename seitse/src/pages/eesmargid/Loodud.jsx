// Loodud.jsx – uue eesmärgi kinnitus /eesmargid/:id/loodud: avaneb eesmärgi vormi „Loo eesmärk“ nupust (location.state = { loodud: true }).
// Animatsioon nagu 2t „Plaan on paigas“ (täpiring täitub üks kord 100%-ni, siis kera hingab), värv ja ikoon nagu 3d (eesmärgi omad).
// „Vaata eesmärki“ (eesmärgi lehele), „Võta tagasi“ (eesmärk kustutatakse, Teade + „Võta tagasi“). Otse avatuna eesmärgi lehele
import { useContext } from "react";
import { Navigate, useLocation, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import { nimekiri, vormindaSumma } from "../../arvutused/yldine";
import Taepiring from "../../components/Taepiring";
import Nupp from "../../components/Nupp";
import Ikoon from "../../components/Ikoon";

function Loodud() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const navigate = useNavigate();
  const { id } = useParams();
  const { state } = useLocation();
  const { eesmargid, kustutaEesmark, taastaEesmark } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);
  const eesmark = eesmargid.find(el => el.id === Number(id));

  // Ilma loomiseta (otse avatud aadress) või kustutatud eesmärk
  if (!eesmark || !state || !state.loodud) {
    return <Navigate to={eesmark ? "/eesmargid/" + eesmark.id : "/eesmargid"} replace />
  }

  // Soovituslik sissemakse (tähtajata eesmärgil 0) ja kutsutute eesnimed
  let tekst = t("eesmargivorm.loodud_tahtajata", { nimi: eesmark.nimi });
  if (eesmark.plaanitudKuus > 0) {
    tekst = t("eesmargivorm.loodud_kuus", { nimi: eesmark.nimi, summa: vormindaSumma(eesmark.plaanitudKuus, keel) });
  }
  const kutsutud = eesmark.kutsutud || [];
  const kutsutudNimed = nimekiri(kutsutud.map(kutsutu => kutsutu.nimi.split(" ")[0]), t("yldine.ja"));

  // "Võta tagasi": eesmärk kustutatakse (kogutud on 0), eesmärkide lehele; Teade + "Võta tagasi" taastab
  function votaTagasi() {
    const tagasi = kustutaEesmark(eesmark);
    navigate("/eesmargid", { replace: true });
    naitaTeadet(t("eesmark.kustutatud", { nimi: eesmark.nimi }), () => taastaEesmark(tagasi));
  }

  return (
    <div className="leht suunatud">
      <div className="suunatud-pais">
        <Nupp variant="ikoon" silt={t("yldine.sulge")} onClick={() => navigate("/eesmargid", { replace: true })}><Ikoon nimi="sulge" suurus={18} /></Nupp>
      </div>

      {/* Täpiring: eesmärgi värv ja ikoon, kõik täpid täituvad */}
      <div className="suunatud-keskel" role="status">
        <Taepiring suurus={200} varv={eesmark.varv} ikoon={eesmark.ikoon} ring="tais" />
        <h1>{t("eesmargivorm.paigas")}</h1>
        <p>{tekst}</p>
        {kutsutud.length > 0 && <p>{t("eesmargivorm.kutse_saadetud", { nimed: kutsutudNimed, count: kutsutud.length })}</p>}
      </div>

      <div className="suunatud-nupud">
        <Nupp variant="pohi" onClick={() => navigate("/eesmargid/" + eesmark.id, { replace: true })}>{t("eesmark.vaata")}</Nupp>
        <Nupp variant="teisene" onClick={votaTagasi}><Ikoon nimi="vota_tagasi" suurus={18} />{t("teade.vota_tagasi")}</Nupp>
      </div>
    </div>
  )
}

export default Loodud
