// ValikKaart.jsx – valitavad kaardid: ruudud (onboarding), read (planeerija), mullid (tehingu kategooria) või kiibid (tulu sagedus), üks või mitu valikut, lukus valikud
import { useTranslation } from "react-i18next";
import { illustratsioonid } from "../assets/ikoonid";
import Ikoon from "./Ikoon";

// valikud: [{ vaartus, silt, alltekst, ikoon, varv, lukus }]
// valitud: ühe valiku korral väärtus, mitme valiku korral massiiv
// children: lisasisu valikute ruudustiku lõpus (näiteks onboardingu "Lisa" ruut)
function ValikKaart({ nimi, silt, valikud, valitud, muuda, mitu, variant = "ruut", children }) {
  const { t } = useTranslation();

  // Kas valik on valitud
  function onValitud(vaartus) {
    return mitu ? valitud.includes(vaartus) : valitud === vaartus;
  }

  // Valiku muutmine: ühe valiku korral asenda, mitme korral lisa või eemalda (uus massiiv, vana ei muudeta)
  function vali(vaartus) {
    if (!mitu) {
      muuda(vaartus);
      return;
    }
    if (valitud.includes(vaartus)) {
      muuda(valitud.filter(v => v !== vaartus));
    } else {
      muuda(valitud.concat(vaartus));
    }
  }

  const vabad = valikud.filter(valik => !valik.lukus);
  const lukus = valikud.filter(valik => valik.lukus);

  return (
    <fieldset className={"valikud valikud-" + variant + (mitu ? " mitu" : "")}>
      <legend className="peidetud">{silt}</legend>

      {/* Valitavad: iga valik on label, mille sees peidetud raadionupp või linnuke (klaviatuur ja ekraanilugeja) */}
      <div className="valikud-vabad">
        {vabad.map(valik =>
          <label key={valik.vaartus} className={"valik-kaart" + (onValitud(valik.vaartus) ? " valitud" : "") + (valik.varv ? " id-" + valik.varv : "")}>
            <input
              type={mitu ? "checkbox" : "radio"}
              name={nimi}
              value={valik.vaartus}
              checked={onValitud(valik.vaartus)}
              onChange={() => vali(valik.vaartus)}
              className="peidetud"
            />

            {/* Ruudul ja mullil ikoon (ruudul kastis, mullil ümaras nupus), real ring või ruut vasakul, kiibil ainult tekst */}
            {(variant === "ruut" || variant === "mull") &&
              <span className="valik-ikoon">
                <Ikoon tyyp={illustratsioonid[valik.ikoon] ? "illustratsioon" : "joon"} nimi={valik.ikoon} suurus={variant === "mull" ? 20 : 28} />
              </span>
            }
            {variant === "rida" &&
              <span className="valik-margis" aria-hidden="true">
                {mitu && onValitud(valik.vaartus) && <Ikoon nimi="linnuke" suurus={16} />}
              </span>
            }
            {variant === "ruut" && onValitud(valik.vaartus) &&
              <span className="valik-mark" aria-hidden="true"><Ikoon nimi="linnuke" suurus={16} /></span>
            }

            <span className="valik-silt">{valik.silt}</span>
            {valik.alltekst && <span className="valik-alltekst">{valik.alltekst}</span>}
          </label>
        )}
        {children}
      </div>

      {/* Lukus valikud eraldi hallis plokis: neid ei saa valida */}
      {lukus.length > 0 &&
        <>
          <p className="valikud-lukus-pealkiri">
            <Ikoon nimi="lukk" suurus={16} />
            {t("valik.kaitstud")}
          </p>
          <div className="valikud-lukus">
            {lukus.map(valik =>
              <label key={valik.vaartus} className="valik-kaart lukus">
                <input type={mitu ? "checkbox" : "radio"} name={nimi} value={valik.vaartus} disabled className="peidetud" />
                <span className="valik-margis" aria-hidden="true"><Ikoon nimi="lukk" suurus={18} /></span>
                <span className="valik-silt">{valik.silt}</span>
                {valik.alltekst && <span className="valik-alltekst">{valik.alltekst}</span>}
              </label>
            )}
          </div>
        </>
      }
    </fieldset>
  )
}

export default ValikKaart
