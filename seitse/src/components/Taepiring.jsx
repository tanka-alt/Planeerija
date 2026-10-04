// Taepiring.jsx – brändi olekuring: keskel kera (valikuliselt ikooniga), ümber täpiring, nurgas valikuline märk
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
// ring: "puudub" | "oota" | "motleb" | "protsent" | "tais"
function Taepiring({ suurus = 36, ikoon, varv = "hall", ring = "protsent", taidetud = 2 / 3, marge }) {
  // Väike ring (nagu logo): 16 suuremat täppi, suur ring: 40 väikest täppi
  const vaike = suurus < 64;
  const vaade = vaike ? 36 : 200;
  const n = vaike ? 16 : 40;

  // Mitu täppi on tumedad, ülevalt päripäeva
  // Kontroll: 16 täppi, "protsent" 2/3 → 16 * 2/3 = 10,67 → 11; "oota" 3/8 → 6; "tais" → 16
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

  // Animatsioonid (disain jdot, pfill, tdotin, tchk): "motleb" – tume täpp käib ringiratast (tume kiht heledate peal, iga täpp
  // süttib ja kustub veidi hiljem kui eelmine); suurel ringil üks kord avamisel: "protsent" ja "tais" täituvad ülevalt päripäeva
  // (tume kiht) ja kera hingab siis edasi, "tais" + linnuke joonistab linnukese, "oota" täpid ilmuvad ükshaaval. Väike ring (logo)
  // on muidu paigal
  const taitub = !vaike && (ring === "protsent" || ring === "tais");
  const kiht = ring === "motleb" || taitub;
  const punktid = tapid(n, vaike ? 14 : 84, vaade / 2);

  // Klassid: identiteedivärv, väike ring, ilma ringita, mõtleb, täitub, ilmub, linnuke
  const klass = "taepiring id-" + varv
    + (vaike ? " taepiring-vaike" : "")
    + (ring === "puudub" ? " taepiring-ilma-ringita" : "")
    + (ring === "motleb" ? " taepiring-motleb" : "")
    + (taitub ? " taepiring-taitub" : "")
    + (!vaike && ring === "oota" ? " taepiring-ilmub" : "")
    + (!vaike && ring === "tais" && ikoon === "linnuke" ? " taepiring-linnuke" : "");

  // Tume kiht: mõtlemisel kõik täpid (ringiratast, viivitus kogu ringi peale), täitumisel tumedad täpid järjest (1,2 s kogu ring)
  function kihiViivitus(i) {
    return ring === "motleb" ? (i / n * 3.2 - 3.2) + "s" : (i / n * 1.2) + "s";
  }

  return (
    <span className={klass} style={{ width: suurus, height: suurus }} aria-hidden="true">
      {/* Täpiring: heledad (ja tumedad) täpid; ilmumisel iga täpp veidi hiljem. Tume kiht heledate peal (mõtleb, täitub) */}
      {ring !== "puudub" &&
        <svg width={suurus} height={suurus} viewBox={"0 0 " + vaade + " " + vaade}>
          {punktid.map((tapp, i) =>
            <circle
              key={i}
              className={!kiht && i < tumedaid ? "taepiring-tume" : "taepiring-hele"}
              cx={tapp.x}
              cy={tapp.y}
              r={vaike ? 1.6 : 3}
              style={!vaike && ring === "oota" ? { animationDelay: (i / n * 1.4) + "s" } : undefined}
            />
          )}
          {kiht &&
            <g className="taepiring-kiht">
              {punktid.slice(0, ring === "motleb" ? n : tumedaid).map((tapp, i) =>
                <circle key={i} className="taepiring-tume" cx={tapp.x} cy={tapp.y} r={vaike ? 1.6 : 3} style={{ animationDelay: kihiViivitus(i) }} />
              )}
            </g>
          }
        </svg>
      }

      {/* Keskel kera, valikuliselt ikooniga (illustratsioon või joonikoon) */}
      <span className="taepiring-kera">
        {ikoon &&
          <Ikoon
            tyyp={illustratsioonid[ikoon] ? "illustratsioon" : "joon"}
            nimi={ikoon}
            suurus={Math.round(suurus * keraOsa * .45)}
          />
        }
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
