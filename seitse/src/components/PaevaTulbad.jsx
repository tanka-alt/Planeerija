// PaevaTulbad.jsx – viimase 7 päeva kulud tulpadena (Kulude leht /tehingud): iga päev üks ümarate otstega roosa tulp,
// kõrgus suurima päeva järgi, summa tulba kohal ja nädalapäev all; tänane tulp tumedam. Teistsugune kui joongraafikud.
// paevad = [{ kuupaev, summa }] vanem ees (viimasedPaevad() annab täna ees, leht pöörab ümber), tana = tänane kuupäev
import { useTranslation } from "react-i18next";
import { vormindaSumma } from "../arvutused/yldine";

function PaevaTulbad({ paevad, tana, silt }) {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const suurim = Math.max(0, ...paevad.map(paev => paev.summa));

  return (
    <figure className="tulbad id-roosa" aria-label={silt}>
      {paevad.map(paev => {
        const nimi = paev.kuupaev === tana ? t("yldine.tana") : new Date(paev.kuupaev).toLocaleDateString(keel, { weekday: "short" });
        return (
          <div key={paev.kuupaev} className={paev.kuupaev === tana ? "tulp tana" : "tulp"}>
            <span className="tulp-summa">{vormindaSumma(Math.round(paev.summa), keel)}</span>
            <span className="tulp-rada">
              {/* Kuludeta päeval väike kriips, et päev oleks näha */}
              <span className="tulp-taide" style={{ height: suurim > 0 ? Math.max(paev.summa / suurim * 100, 3) + "%" : "3%" }}></span>
            </span>
            <span className="tulp-nimi">{nimi}</span>
          </div>
        )
      })}
    </figure>
  )
}

export default PaevaTulbad
