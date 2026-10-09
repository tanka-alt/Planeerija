// PaevaTulbad.jsx – viimase 7 päeva kulud tulpadena (Kulude leht /tehingud): iga päev üks ümarate otstega roosa tulp,
// kõrgus suurima päeva järgi, summa helehallis kastis tulba kohal ja nädalapäev all; tänane tulp tumedam.
// Tulpade taga väga helehallid abijooned (lihtsam võrrelda). Kolm rida (summad, tulbad, nimed), veerud joonduvad üksteise all.
// Teistsugune kui joongraafikud. paevad = [{ kuupaev, summa }] vanem ees (viimasedPaevad() annab täna ees, leht pöörab ümber)
import { useTranslation } from "react-i18next";
import { vormindaSumma } from "../arvutused/yldine";

function PaevaTulbad({ paevad, tana, silt }) {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const suurim = Math.max(0, ...paevad.map(paev => paev.summa));
  const klass = paev => paev.kuupaev === tana ? "tana" : undefined;

  return (
    <figure className="tulbad id-roosa" aria-label={silt}>
      {/* Summad helehallides kastides */}
      <div className="tulbad-rida">
        {paevad.map(paev => <span key={paev.kuupaev} className={klass(paev)}><span className="tulp-summa">{vormindaSumma(Math.round(paev.summa), keel)}</span></span>)}
      </div>

      {/* Tulbad abijoonte ees; kuludeta päeval väike kriips, et päev oleks näha */}
      <div className="tulbad-rida tulbad-ala">
        {paevad.map(paev =>
          <span key={paev.kuupaev} className={klass(paev)}>
            <span className="tulp-taide" style={{ height: suurim > 0 ? Math.max(paev.summa / suurim * 100, 3) + "%" : "3%" }}></span>
          </span>
        )}
      </div>

      {/* Nädalapäevad (täna: "Täna") */}
      <div className="tulbad-rida">
        {paevad.map(paev =>
          <span key={paev.kuupaev} className={klass(paev)}>
            <span className="tulp-nimi">{paev.kuupaev === tana ? t("yldine.tana") : new Date(paev.kuupaev).toLocaleDateString(keel, { weekday: "short" })}</span>
          </span>
        )}
      </div>
    </figure>
  )
}

export default PaevaTulbad
