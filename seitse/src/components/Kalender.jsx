// Kalender.jsx – oma kuukalender (asendab brauseri kuupäevavalija): kuu nimi nooltega, nädal algab esmaspäevast, päevad ümarate nuppudena
// valitud = "aaaa-kk-pp" või ""; vali(iso) kutsutakse päeva vajutamisel. Ilma valitud kuupäevata avaneb tänane kuu (Providerist)
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../context/EelarveContext";
import Nupp from "./Nupp";
import Ikoon from "./Ikoon";

// Kuupäev tekstiks "aaaa-kk-pp" (kuu 0–11 nagu Date objektis)
function iso(aasta, kuu, paev) {
  return aasta + "-" + String(kuu + 1).padStart(2, "0") + "-" + String(paev).padStart(2, "0");
}

function Kalender({ valitud, vali }) {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const { tana } = useContext(EelarveContext);

  // Näidatav kuu: valitud kuupäeva või tänase kuu esimene päev
  const algus = valitud || tana;
  const [kuu, setKuu] = useState(new Date(Number(algus.slice(0, 4)), Number(algus.slice(5, 7)) - 1, 1));
  const aasta = kuu.getFullYear();
  const kuuNr = kuu.getMonth();

  // Nädalapäevade tähed esmaspäevast: 1.1.2024 oli esmaspäev (E T K N R L P / M T W T F S S)
  const nadalapaevad = [0, 1, 2, 3, 4, 5, 6].map(i => new Date(2024, 0, 1 + i).toLocaleDateString(keel, { weekday: "narrow" }));

  // Lahtrid: tühjad kuni kuu esimese nädalapäevani (getDay: pühapäev 0 → esmaspäevast lugedes 6), siis kuu päevad
  const lahtrid = [];
  for (let i = 0; i < (kuu.getDay() + 6) % 7; i++) {
    lahtrid.push(null);
  }
  const paevi = new Date(aasta, kuuNr + 1, 0).getDate();
  for (let paev = 1; paev <= paevi; paev++) {
    lahtrid.push(paev);
  }

  return (
    <div className="kalender id-roosa">
      {/* Kuu nimi ja nooled eelmisele / järgmisele kuule */}
      <div className="kalender-pais">
        <Nupp variant="ikoon" silt={t("kuupaev.eelmine_kuu")} onClick={() => setKuu(new Date(aasta, kuuNr - 1, 1))}>
          <Ikoon nimi="tagasi" suurus={20} />
        </Nupp>
        <span className="kalender-kuu" aria-live="polite">{kuu.toLocaleDateString(keel, { month: "long", year: "numeric" })}</span>
        <Nupp variant="ikoon" silt={t("kuupaev.jargmine_kuu")} onClick={() => setKuu(new Date(aasta, kuuNr + 1, 1))}>
          <Ikoon nimi="edasi" suurus={20} />
        </Nupp>
      </div>

      {/* Nädalapäevad (ekraanilugeja saab päeva nime iga päeva nupust) */}
      <div className="kalender-ruudustik kalender-nadal" aria-hidden="true">
        {nadalapaevad.map((nimi, i) => <span key={i}>{nimi}</span>)}
      </div>

      {/* Päevad: valitud tumeroosa, tänane paksus kirjas */}
      <div className="kalender-ruudustik">
        {lahtrid.map((paev, i) => {
          if (paev === null) {
            return <span key={"t" + i} />;
          }
          const kuupaev = iso(aasta, kuuNr, paev);
          return (
            <button
              key={kuupaev}
              type="button"
              className={kuupaev === valitud ? "kalender-paev valitud" : "kalender-paev"}
              aria-pressed={kuupaev === valitud}
              aria-current={kuupaev === tana ? "date" : undefined}
              aria-label={new Date(aasta, kuuNr, paev).toLocaleDateString(keel, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
              onClick={() => vali(kuupaev)}
            >
              {paev}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default Kalender
