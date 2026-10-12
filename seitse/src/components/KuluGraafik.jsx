// KuluGraafik.jsx – kulude joongraafik (disain „Graafiku näidis“): roosa sujuv joon, y-teljel €, x-teljel perioodi päevad.
// variant "ala" (Eelarve leht): üks joon ja selle all roosa ala, valitud päeval valge marker ja tumeroosa mull summa ja kuupäevaga
//   (hiir või puudutus graafikul, klaviatuuril nooled; alguses suurim päev).
// variant "jooned" (Ülevaade): iga kategooria oma joonena roosa eri heledustes, all legend (nimi ja summa); legendi vajutus tõstab joone esile.
// kuupaevad = x-telje päevad (Ülevaade: kogu periood; Eelarve: algusest tänaseni), jooned = [{ id, nimi, vaartused }] (väärtused tänaseni, seega võivad olla lühemad)
// Joon ja ala on SVG-s (viewBox 0–100, venib kasti järgi), sildid, marker ja mull on HTML-is (tekst ei veni)
import { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { graafikuSkaala } from "../arvutused/eelarve";
import { vormindaSumma } from "../arvutused/yldine";
import Lulitus from "./Lulitus";
import Silt from "./Silt";

function KuluGraafik({ kuupaevad, jooned, variant = "ala", silt }) {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const gradiendiId = "graafik" + useId().replace(/[^a-zA-Z0-9]/g, "");

  // Skaala: suurim väärtus kõigist joontest, 3 sammu (arvutused/eelarve.js)
  const suurim = Math.max(0, ...jooned.map(joon => Math.max(0, ...joon.vaartused)));
  const { samm, max } = graafikuSkaala(suurim);
  const viimane = kuupaevad.length - 1;
  const x = indeks => viimane > 0 ? indeks / viimane * 100 : 50;
  const y = vaartus => 100 - vaartus / max * 100;

  // Sujuv joon: iga lõigu kontrollpunktid on lõigu keskel eelmise ja järgmise punkti kõrgusel (nagu disainis)
  function tee(vaartused) {
    return vaartused.map((vaartus, i) => {
      if (i === 0) {
        return "M" + x(0) + " " + y(vaartus);
      }
      const kesk = (x(i - 1) + x(i)) / 2;
      return "C" + kesk + " " + y(vaartused[i - 1]) + " " + kesk + " " + y(vaartus) + " " + x(i) + " " + y(vaartus);
    }).join(" ");
  }

  // "ala": valitud päev (marker ja mull); alguses suurim päev (kuludeta perioodil viimane)
  const ala = jooned[0] ? jooned[0].vaartused : [];
  const [valitud, setValitud] = useState(() => {
    const suurimPaev = ala.indexOf(Math.max(...ala));
    return suurimPaev >= 0 && ala[suurimPaev] > 0 ? suurimPaev : ala.length - 1;
  });

  // Valitud päev ei lähe üle viimase väärtusega päeva (andmed võivad vahepeal muutuda)
  const indeks = Math.min(valitud, ala.length - 1);

  // "jooned": legendist esile tõstetud kategooria (null = kõik ühtmoodi); iga järgmine joon heledam, kõige heledam 30%
  const [esile, setEsile] = useState(null);
  const toon = i => Math.max(1 - i * 0.12, 0.3);

  // Hiir või puudutus: lähim päev (ainult tänaseni, kus on väärtus)
  function valiKohast(e) {
    const kast = e.currentTarget.getBoundingClientRect();
    const indeks = Math.round((e.clientX - kast.left) / kast.width * viimane);
    setValitud(Math.min(Math.max(indeks, 0), ala.length - 1));
  }

  // Klaviatuur: nooled liigutavad valitud päeva
  function klahv(e) {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      setValitud(Math.min(Math.max(indeks + (e.key === "ArrowRight" ? 1 : -1), 0), ala.length - 1));
    }
  }

  // x-telje sildid: iga 5. päev ja viimane (kui see pole eelmisele liiga lähedal); päeva number kuust
  const sildid = kuupaevad.map((kuupaev, i) => ({ i, tekst: Number(kuupaev.slice(8)) }))
    .filter(silt => silt.i % 5 === 0 || (silt.i === viimane && viimane % 5 >= 3));

  const valitudPaev = variant === "ala" && ala.length > 0 ? { x: x(indeks), y: y(ala[indeks]), summa: ala[indeks], kuupaev: kuupaevad[indeks] } : null;

  return (
    <figure className={"graafik id-roosa graafik-" + variant} aria-label={silt}>
      {/* Vaade: jooksev periood (vaikimisi); aasta vaade on tulekul (HILJEM.md) */}
      <Lulitus
        silt={t("graafik.vaade")}
        valitud="periood"
        muuda={() => {}}
        valikud={[
          { vaartus: "periood", silt: t("graafik.periood") },
          { vaartus: "aasta", silt: <>{t("graafik.aasta")} <Silt variant="tulekul">{t("yldine.tulekul")}</Silt></>, keelatud: true }
        ]}
      />
      <div className="graafik-sisu">
        {/* y-telg: 0 … max kolme sammuga */}
        <div className="graafik-y" aria-hidden="true">
          {[3, 2, 1, 0].map(kordaja =>
            <span key={kordaja} style={{ top: (100 - kordaja * 33.333) + "%" }}>{vormindaSumma(samm * kordaja, keel)}</span>
          )}
        </div>

        {/* Joonis: abijooned, ala ja jooned; "ala" variandis vali päev hiire, puudutuse või nooltega */}
        <div
          className="graafik-joonis"
          tabIndex={variant === "ala" ? 0 : undefined}
          role={variant === "ala" ? "slider" : undefined}
          aria-label={variant === "ala" ? t("graafik.vali_paev") : undefined}
          aria-valuemin={variant === "ala" ? 0 : undefined}
          aria-valuemax={variant === "ala" ? ala.length - 1 : undefined}
          aria-valuenow={variant === "ala" ? indeks : undefined}
          aria-valuetext={valitudPaev ? vormindaSumma(valitudPaev.summa, keel) + ", " + new Date(valitudPaev.kuupaev).toLocaleDateString(keel, { day: "numeric", month: "long" }) : undefined}
          onPointerMove={variant === "ala" ? valiKohast : undefined}
          onPointerDown={variant === "ala" ? valiKohast : undefined}
          onKeyDown={variant === "ala" ? klahv : undefined}
        >
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id={gradiendiId + "joon"} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" style={{ stopColor: "var(--id-tume)" }} />
                <stop offset="1" style={{ stopColor: "var(--id-joon)" }} />
              </linearGradient>
              <linearGradient id={gradiendiId + "ala"} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" style={{ stopColor: "var(--id-pind)" }} />
                <stop offset="1" style={{ stopColor: "var(--id-rida)", stopOpacity: 0.4 }} />
              </linearGradient>
            </defs>
            {[0, 33.333, 66.667].map(rida => <line key={rida} className="graafik-abijoon" x1="0" y1={rida} x2="100" y2={rida} />)}
            <line className="graafik-alus" x1="0" y1="100" x2="100" y2="100" />

            {variant === "ala" && ala.length > 0 &&
              <>
                <path d={tee(ala) + " L" + x(ala.length - 1) + " 100 L0 100 Z"} fill={"url(#" + gradiendiId + "ala)"} />
                <path className="graafik-joon" d={tee(ala)} stroke={"url(#" + gradiendiId + "joon)"} />
              </>
            }

            {/* Kategooriate jooned: iga järgmine heledam; esile tõstetud tume ja paksem, teised kahvatud */}
            {variant === "jooned" && jooned.map((joon, i) =>
              <path
                key={joon.id}
                className={esile === joon.id ? "graafik-joon esile" : "graafik-joon"}
                d={tee(joon.vaartused)}
                style={{ strokeOpacity: esile === null ? toon(i) : esile === joon.id ? 1 : 0.15 }}
              />
            )}
          </svg>

          {/* Valitud päev: püstjoon alla, valge marker ja tumeroosa mull noolega (ülal olles mull markeri all).
              Nool on markeri kohal eraldi, sest mull nihkub servas sissepoole */}
          {valitudPaev &&
            <>
              <span className="graafik-viide" style={{ left: valitudPaev.x + "%", top: valitudPaev.y + "%" }}></span>
              <span className="graafik-marker" style={{ left: valitudPaev.x + "%", top: valitudPaev.y + "%" }}></span>
              <span className={valitudPaev.y < 35 ? "graafik-nool all" : "graafik-nool"} style={{ left: valitudPaev.x + "%", top: valitudPaev.y + "%" }}></span>
              <span
                className={valitudPaev.y < 35 ? "graafik-mull all" : "graafik-mull"}
                style={{ left: Math.min(Math.max(valitudPaev.x, 12), 88) + "%", top: valitudPaev.y + "%" }}
                aria-hidden="true"
              >
                <strong>{vormindaSumma(valitudPaev.summa, keel)}</strong>
                {new Date(valitudPaev.kuupaev).toLocaleDateString(keel, { day: "numeric", month: "long" })}
              </span>
            </>
          }
        </div>
      </div>

      {/* x-telg: päeva numbrid */}
      <div className="graafik-x" aria-hidden="true">
        {sildid.map(silt => <span key={silt.i} style={{ left: x(silt.i) + "%" }}>{silt.tekst}</span>)}
      </div>

      {/* "jooned": legend (joone toon, nimi, summa tänaseni); vajutus tõstab joone esile, uuesti vajutus võtab maha */}
      {variant === "jooned" &&
        <figcaption className="graafik-legend">
          {jooned.map((joon, i) =>
            <button key={joon.id} type="button" aria-pressed={esile === joon.id} onClick={() => setEsile(esile === joon.id ? null : joon.id)}>
              <span className="graafik-legend-toon" style={{ opacity: toon(i) }}></span>
              {joon.nimi}
              <strong>{vormindaSumma(joon.vaartused[joon.vaartused.length - 1] || 0, keel)}</strong>
            </button>
          )}
        </figcaption>
      }
    </figure>
  )
}

export default KuluGraafik
