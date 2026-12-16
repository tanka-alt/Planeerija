// Tehingud.jsx – kõik kulud päevade kaupa (Eelarve "Viimased 7 päeva" lingist, aadress /tehingud): iga päev oma aknas,
// päeva summa ja tehingud (kategooria ikoon, märge, kategooria, summa), uuemad ees. "Vaata veel" näitab järgmised 10 tehingut.
// Üleval viimase 7 päeva kulud tulpadena (PaevaTulbad)
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { kuludPaevaKaupa, viimasedPaevad } from "../../arvutused/eelarve";
import { vormindaSumma } from "../../arvutused/yldine";
import Pais from "../../components/Pais";
import Aken from "../../components/Aken";
import Nupp from "../../components/Nupp";
import NimekirjaRida from "../../components/NimekirjaRida";
import PaevaTulbad from "../../components/PaevaTulbad";
import { kategooriaNimi } from "../../components/kategooriaNimi";

// Mitu tehingut korraga juurde tuleb
const SAMM = 10;

function Tehingud() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const { tana, tehingud, kategooriad, arhiiv } = useContext(EelarveContext);

  // Mitu tehingut on näha (alguses 10, "Vaata veel" lisab 10)
  const [arv, setArv] = useState(SAMM);
  const { paevad, kokku } = kuludPaevaKaupa(tehingud, arv);

  // Viimased 7 päeva tulpadeks: vanem ees (viimasedPaevad annab täna ees)
  const nadal = viimasedPaevad(tehingud, tana, 7);

  // Päeva pealkiri: "Täna, 23. september" või "teisipäev, 22. september"
  function paevaNimi(kuupaev) {
    if (kuupaev === tana) {
      return t("yldine.tana") + ", " + new Date(kuupaev).toLocaleDateString(keel, { day: "numeric", month: "long" });
    }
    return new Date(kuupaev).toLocaleDateString(keel, { weekday: "long", day: "numeric", month: "long" });
  }

  return (
    <div className="leht">
      <Pais pealkiri={t("tehingud.pealkiri")} />

      {/* Viimase 7 päeva kulud tulpadena (alati 7 päeva tänaseni) */}
      <Aken pealkiri={t("eelarve.viimased_paevad", { count: 7 })} alapealkiri={t("eelarve.kokku", { summa: vormindaSumma(Math.round(nadal.kokku), keel) })}>
        <PaevaTulbad paevad={nadal.paevad.slice().reverse()} tana={tana} silt={t("graafik.nadal_silt")} />
      </Aken>

      {paevad.length === 0 && <p className="vaike">{t("tehingud.tyhi")}</p>}

      {/* Päevad: päeva nimi ja kulud kokku, all tehingud */}
      {paevad.map(paev =>
        <Aken key={paev.kuupaev}>
          <div className="paeva-pais">
            <span className="paeva-nimi">{paevaNimi(paev.kuupaev)}</span>
            <span>{vormindaSumma(paev.kokku, keel, true)}</span>
          </div>
          {/* Kategooria otsitakse ka kustutatute seast (arhiiv), et vanadel kuludel oleks nimi */}
          {paev.tehingud.map(tehing => {
            const kategooria = kategooriad.concat(arhiiv).find(k => k.id === tehing.kategooria);
            const nimi = kategooria ? kategooriaNimi(kategooria, t) : "";
            return (
              <NimekirjaRida
                key={tehing.id}
                ikoon={kategooria ? kategooria.ikoon : "muu"}
                nimi={tehing.marge || nimi}
                alltekst={tehing.marge ? nimi : ""}
                summa={tehing.summa}
                tyyp={tehing.tyyp}
              />
            )
          })}
        </Aken>
      )}

      {/* Järgmised 10 tehingut, kui neid on */}
      {arv < kokku && <Nupp variant="teisene" onClick={() => setArv(arv + SAMM)}>{t("tehingud.vaata_veel")}</Nupp>}
    </div>
  )
}

export default Tehingud
