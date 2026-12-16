// Taepiring.jsx – brändi olekuring: keskel kera (valikuliselt ikooniga), ümber täpiring, nurgas valikuline märk
import { useId } from "react";
import Ikoon from "./Ikoon";
import { illustratsioonid } from "../assets/ikoonid";

// Täppide asukohad ringil: n täppi, raadius r, keskpunkt (k, k); esimene täpp üleval, edasi päripäeva
// Kontroll: 16 täppi, r 14, k 18 → täpp 0 = (18, 4), täpp 4 = (32, 18)
function tapid(n, r, k) {
  const tulemus = [];
  for (let i = 0; i < n; i++) {
    const nurk = i / n * 2 * Math.PI - Math.PI / 2;
    tulemus.push({ x: k + r * Math.cos(nurk), y: k + r * Math.sin(nurk) });
  }
  return tulemus;
}

// Vaikimisi on Taepiring logo: väike, hall, 2/3 täidetud, ikoonita
// ring: "puudub" | "oota" | "tyhi" (kõik täpid heledad: sisu pole, nt "ei leitud") | "motleb" | "protsent" | "tais"; ikoonid: valikuliselt 3 ikooni, mis vahetuvad kera sees (tühi olek 2j)
// teavitus: väikesel ringil üks täpp (üleval paremal) roosa, nt lugemata soovitused Planeeri mullis
function Taepiring({ suurus = 36, ikoon, ikoonid, varv = "hall", ring = "protsent", taidetud = 2 / 3, marge, teavitus }) {
  // Väike ring (nagu logo): 16 suuremat täppi, suur ring: 40 väikest täppi. Alla 72px, et ka veebi Planeeri mull (68px) oleks logo
  const vaike = suurus < 72;
  const vaade = vaike ? 36 : 200;
  const n = vaike ? 16 : 40;

  // Mitu täppi on tumedad, ülevalt päripäeva
  // Kontroll: 16 täppi, "protsent" 2/3 → 16 * 2/3 = 10,67 → 11; "oota" 3/8 → 6; "tais" → 16; "tyhi" → 0
  let osa = 0;
  if (ring === "oota") {
    osa = 3 / 8;
  }
  if (ring === "protsent") {
    osa = Math.min(Math.max(taidetud || 0, 0), 1);
  }
  if (ring === "tais") {
    osa = 1;
  }
  const tumedaid = Math.round(n * osa);

  // Kera on ilma ringita kogu suurus, väikesel ringil 44%, suurel 60%; ikoon umbes pool kerast
  const keraOsa = ring === "puudub" ? 1 : vaike ? .44 : .6;

  // Animatsioonid (disain jdot, pfill, plead, tdotin, tchk): "motleb" – tume täpp käib ringiratast (tume kiht heledate peal, iga täpp
  // süttib ja kustub veidi hiljem kui eelmine). Suurel ringil üks kord avamisel: "protsent" – suurem tume juhtiv täpp ilmub üles ja
  // liigub kiirendades ja aeglustades protsendini (jääb sinna), tumedad täpid paljastuvad selle taga (mask); "tais" täitub ilma juhita
  // ja + linnuke joonistab linnukese; kera hingab; "oota" täpid ilmuvad ükshaaval. Väike ring (logo) on muidu paigal
  const taitub = !vaike && (ring === "protsent" || ring === "tais");
  const raadius = vaike ? 14 : 84;
  const k = vaade / 2;
  const punktid = tapid(n, raadius, k);

  // Igal ringil oma id maskile ja gradiendile: url(#id) võtab dokumendist esimese sama id-ga elemendi ja kui see on peidetud
  // (nt veebipäise logo mobiilis, display: none), jäävad teiste ringide täpid nähtamatuks. useId → ainult tähed ja numbrid
  const unikaalne = useId().replace(/[^a-zA-Z0-9]/g, "");

  // Täitumise mask: ringi pikkus (84 → 527,8) ja maski id
  const ymber = 2 * Math.PI * raadius;
  const maskId = "taepiring-mask-" + unikaalne;

  // Logo (väike ring, mõtlemata): kõik täpid ühes diagonaalses gradiendis, ülal paremal hele → all vasakul tume.
  // Gradient on ringi koordinaatides (userSpaceOnUse), nii et iga täpp saab oma kohale vastava tooni
  const gradient = vaike && ring !== "motleb";
  const gradientId = "taepiring-gradient-" + unikaalne;
  const nurgas = raadius * Math.SQRT1_2;

  // Klassid: identiteedivärv, väike ring, ilma ringita, mõtleb, täitub, ilmub, linnuke
  const klass = "taepiring id-" + varv
    + (vaike ? " taepiring-vaike" : "")
    + (ring === "puudub" ? " taepiring-ilma-ringita" : "")
    + (ring === "motleb" ? " taepiring-motleb" : "")
    + (taitub ? " taepiring-taitub" : "")
    + (taitub && ring === "tais" ? " taepiring-tais" : "")
    + (!vaike && (ring === "oota" || ring === "tyhi") ? " taepiring-ilmub" : "")
    + (!vaike && ring === "tais" && ikoon === "linnuke" ? " taepiring-linnuke" : "");


  return (
    <span className={klass} style={{ width: suurus, height: suurus }} aria-hidden="true">
      {/* Täpiring: heledad (ja tumedad) täpid; ilmumisel iga täpp veidi hiljem. Mõtlemisel tume kiht heledate peal */}
      {ring !== "puudub" &&
        <svg width={suurus} height={suurus} viewBox={"0 0 " + vaade + " " + vaade}>
          {gradient &&
            <defs>
              <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1={k + nurgas} y1={k - nurgas} x2={k - nurgas} y2={k + nurgas}>
                <stop offset="0" className="taepiring-gradient-hele" />
                <stop offset="1" className="taepiring-gradient-tume" />
              </linearGradient>
            </defs>
          }
          {punktid.map((tapp, i) =>
            <circle
              key={i}
              className={teavitus && vaike && i === 2 ? "taepiring-teavitus" : gradient ? undefined : !taitub && ring !== "motleb" && i < tumedaid ? "taepiring-tume" : "taepiring-hele"}
              fill={gradient && !(teavitus && vaike && i === 2) ? "url(#" + gradientId + ")" : undefined}
              cx={tapp.x}
              cy={tapp.y}
              r={vaike ? 1.6 : 3}
              style={!vaike && ring === "oota" ? { animationDelay: (i / n * 1.4) + "s" } : undefined}
            />
          )}
          {ring === "motleb" &&
            <g className="taepiring-kiht">
              {punktid.map((tapp, i) =>
                <circle key={i} className="taepiring-tume" cx={tapp.x} cy={tapp.y} r={vaike ? 1.6 : 3} style={{ animationDelay: (i / n * 3.2 - 3.2) + "s" }} />
              )}
            </g>
          }
          {taitub &&
            <>
              {/* Mask: paks kaar, mis joonistub ülevalt päripäeva kuni protsendini (valge = nähtav); tumedad täpid on näha ainult selle all.
                  CSS muutujad annavad animatsioonile algus- ja lõpunihke */}
              <mask id={maskId}>
                <circle className="taepiring-mask" cx={k} cy={k} r={raadius} strokeWidth="12" fill="none" strokeDasharray={ymber + " " + ymber}
                  transform={"rotate(-95 " + k + " " + k + ")"} style={{ "--algus": ymber, "--lopp": ymber * (1 - osa) }} />
              </mask>
              <g mask={"url(#" + maskId + ")"}>
                {punktid.slice(0, tumedaid).map((tapp, i) =>
                  <circle key={i} className="taepiring-tume" cx={tapp.x} cy={tapp.y} r={3} />
                )}
              </g>
              {/* Juhtiv täpp (protsent): suurem tume täpp ülal, pöördub ringi keskpunkti ümber protsendini (--nurk) */}
              {ring === "protsent" &&
                <g className="taepiring-juht" style={{ "--nurk": osa * 360 + "deg" }}>
                  <circle className="taepiring-tume" cx={k} cy={k - raadius} r={5.5} />
                </g>
              }
            </>
          }
        </svg>
      }

      {/* Keskel kera, valikuliselt ikooniga (illustratsioon või joonikoon); ikoonid vahetuvad iga 2,4 s järel (kasvab sisse, tõmbub välja) */}
      <span className="taepiring-kera">
        {ikoon && !ikoonid &&
          <Ikoon
            tyyp={illustratsioonid[ikoon] ? "illustratsioon" : "joon"}
            nimi={ikoon}
            suurus={Math.round(suurus * keraOsa * .45)}
          />
        }
        {ikoonid && ikoonid.map((nimi, i) =>
          <span key={nimi} className="taepiring-vahetuv" style={{ animationDelay: (i * 2.4) + "s" }}>
            <Ikoon tyyp={illustratsioonid[nimi] ? "illustratsioon" : "joon"} nimi={nimi} suurus={Math.round(suurus * keraOsa * .45)} />
          </span>
        )}
      </span>

      {/* Märk nurgas, näiteks linnuke */}
      {marge &&
        <span className="taepiring-marge">
          <Ikoon nimi={marge} suurus={Math.round(suurus * .14)} />
        </span>
      }
    </span>
  )
}

export default Taepiring
