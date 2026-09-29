// Kategooria.jsx – ühe kategooria limiit, kulutatud summa ja tehingud
import { useContext } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { periood, tehingudPaevaKaupa } from "../../arvutused/eelarve";
import { vormindaSumma } from "../../arvutused/yldine";
import Pais from "../../components/Pais";
import Aken from "../../components/Aken";
import NimekirjaRida from "../../components/NimekirjaRida";

function Kategooria() {
  const { t, i18n } = useTranslation();
  const { kategooria: kategooriaId } = useParams();
  const { tana, kasutaja, kategooriad, kontod, tehingud } = useContext(EelarveContext);

  // Kategooria aadressist ja tema tehingud selles perioodis päevade kaupa
  const kategooria = kategooriad.find(k => k.id === kategooriaId);
  const { algus, lopp } = periood(tana, kasutaja.palgapaev);
  const paevad = tehingudPaevaKaupa(tehingud, kategooriaId, algus, lopp);

  // Päeva pealkiri: "Täna, 23. september" või "pühapäev, 21. september" (esimese tähe teeb suureks CSS)
  function paevaNimi(kuupaev) {
    if (kuupaev === tana) {
      return t("yldine.tana") + ", " + new Date(kuupaev).toLocaleDateString(i18n.language, { day: "numeric", month: "long" });
    }
    return new Date(kuupaev).toLocaleDateString(i18n.language, { weekday: "long", day: "numeric", month: "long" });
  }

  // Konto nimi tehingu alltekstiks
  function kontoNimi(kontoId) {
    const konto = kontod.find(k => k.id === kontoId);
    return konto ? konto.nimi : "";
  }

  // Vale aadress: sellist kategooriat pole
  if (!kategooria) {
    return (
      <div className="leht">
        <Pais pealkiri={t("kategooria.pealkiri")} />
        <p>{t("kategooria.ei_leitud")}</p>
      </div>
    )
  }

  return (
    <div className="leht">
      <Pais pealkiri={t("kategooriad." + kategooria.id, kategooria.nimi)} />

      <h3>{t("kategooria.tehingud")}</h3>

      {/* Tehingud päevade kaupa, iga päev oma aknas; uusim päev üleval */}
      {paevad.length === 0 && <p className="vaike">{t("kategooria.tehinguid_pole")}</p>}
      {paevad.map(paev =>
        <Aken key={paev.kuupaev}>
          <div className="paeva-pais">
            <span className="paeva-nimi">{paevaNimi(paev.kuupaev)}</span>
            <span>{vormindaSumma(paev.kokku, i18n.language, true)}</span>
          </div>
          {paev.tehingud.map(tehing =>
            <NimekirjaRida
              key={tehing.id}
              ikoon={kategooria.ikoon}
              nimi={tehing.marge}
              alltekst={kontoNimi(tehing.konto)}
              summa={tehing.summa}
              tyyp={tehing.tyyp}
            />
          )}
        </Aken>
      )}
    </div>
  )
}

export default Kategooria
