// KontaktiValik.jsx – kontaktide valik kutsumiseks (disain 2w): otsing, valitud kiibid, "Sinu kontaktid äpis", SMS info ja nupp.
// Pannakse AlumineLehe sisse ainult avatud ajal. liikmed = eesnimed, kes on juba liikmed (silt "Liige", valida ei saa);
// kutsutud = juba kutsutud nimed (silt "Kutsutud"); algus = alguses valitud nimed; vorm = eesmärgi vormis (nupp "Vali", valiku saab ka tühjaks teha).
// kinnita(kontaktid) saab valitud kontaktid
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../context/EelarveContext";
import Nupp from "./Nupp";
import Ikoon from "./Ikoon";
import Silt from "./Silt";

function KontaktiValik({ liikmed = [], kutsutud = [], algus = [], vorm, kinnita }) {
  const { t } = useTranslation();
  const { kontaktid } = useContext(EelarveContext);

  // Otsingu tekst ja valitud kontaktide nimed
  const [otsing, setOtsing] = useState("");
  const [valitud, setValitud] = useState(algus);

  // Otsing nime või telefoninumbri järgi (tühikuteta, suur- ja väiketähed ühtemoodi)
  const otsitav = otsing.toLowerCase().split(" ").join("");
  const nahtavad = kontaktid.filter(kontakt =>
    kontakt.nimi.toLowerCase().split(" ").join("").includes(otsitav) || kontakt.telefon.split(" ").join("").includes(otsitav)
  );
  const valitudKontaktid = kontaktid.filter(kontakt => valitud.includes(kontakt.nimi));

  // Juba liige või kutsutud: silt ja valida ei saa
  function lukus(kontakt) {
    if (liikmed.includes(kontakt.nimi.split(" ")[0])) {
      return t("kutse.liige");
    }
    if (kutsutud.includes(kontakt.nimi)) {
      return t("kutse.kutsutud");
    }
    return null;
  }

  // Kontakt valikusse või valikust välja
  function vaheta(nimi) {
    setValitud(vanad => vanad.includes(nimi) ? vanad.filter(vana => vana !== nimi) : vanad.concat(nimi));
  }

  // Nupu tekst: vormis "Vali (2)" / "Valmis", lehel "Saada kutse (2)"
  let nupuTekst = valitud.length > 0 ? t("kutse.saada_arv", { count: valitud.length }) : t("kutse.saada");
  if (vorm) {
    nupuTekst = valitud.length > 0 ? t("kutse.vali", { count: valitud.length }) : t("kutse.valmis");
  }

  return (
    <div className="kontaktid">
      {/* Otsing */}
      <label className="kontaktid-otsing">
        <Ikoon nimi="otsi" suurus={20} />
        <input type="search" defaultValue="" placeholder={t("kutse.otsi")} aria-label={t("kutse.otsi")} onChange={e => setOtsing(e.target.value)} />
      </label>

      {/* Valitud kontaktid kiipidena, × eemaldab */}
      {valitudKontaktid.length > 0 &&
        <div className="kontaktid-kiibid">
          {valitudKontaktid.map(kontakt =>
            <span key={kontakt.nimi} className={"kontakti-kiip id-" + kontakt.varv}>
              <span className="kontakti-kiip-taht" aria-hidden="true">{kontakt.nimi.charAt(0)}</span>
              {kontakt.nimi.split(" ")[0]}
              <button type="button" aria-label={t("kutse.eemalda", { nimi: kontakt.nimi })} onClick={() => vaheta(kontakt.nimi)}>
                <Ikoon nimi="sulge" suurus={14} />
              </button>
            </span>
          )}
        </div>
      }

      {/* Kontaktid äpis: pilt liikme värvis, nimi ja number, paremal valikuring või silt */}
      <p className="kontaktid-silt">{t("kutse.kontaktid_apis")}</p>
      {nahtavad.length > 0
        ? <ul className="kontaktid-nimekiri">
            {nahtavad.map(kontakt =>
              <li key={kontakt.nimi}>
                <button type="button" className="kontakt" aria-pressed={valitud.includes(kontakt.nimi)} disabled={lukus(kontakt) !== null}
                  onClick={() => vaheta(kontakt.nimi)}>
                  <span className={"liikme-pilt id-" + kontakt.varv}>{kontakt.nimi.charAt(0)}</span>
                  <span className="rida-tekst">
                    <span className="rida-nimi">{kontakt.nimi}</span>
                    <span className="rida-alltekst">{kontakt.telefon}</span>
                  </span>
                  {lukus(kontakt)
                    ? <Silt variant="hall">{lukus(kontakt)}</Silt>
                    : <span className={valitud.includes(kontakt.nimi) ? "kontakt-ring valitud" : "kontakt-ring"}>
                        {valitud.includes(kontakt.nimi) && <Ikoon nimi="linnuke" suurus={14} />}
                      </span>
                  }
                </button>
              </li>
            )}
          </ul>
        : <p className="vaike">{t("kutse.kontakti_pole")}</p>
      }

      {/* SMS kutse: praegu ainult info (backend hiljem) */}
      <p className="kontaktid-sms">
        <span className="kontaktid-sms-ikoon id-roosa"><Ikoon nimi="kone" suurus={16} /></span>
        {t("kutse.sms")}
      </p>

      <Nupp variant="pohi" keelatud={!vorm && valitud.length === 0} onClick={() => kinnita(valitudKontaktid)}>{nupuTekst}</Nupp>
    </div>
  )
}

export default KontaktiValik
