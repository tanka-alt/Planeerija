// VestluseSonum.jsx – üks vestluse sõnum (disain 4i–4l): kasutaja küsimus paremal või Planeerija sõnum vasakul logoga
// (vastus, tervitus, "Mõtlen…", viga koos "Proovi uuesti", internetita või AI-paus), all kiirvastuse nupud ja valikuline kaart.
// Kasutavad vestluse leht ja /naidised (näidisvestlus ilma serverita).
// sonum = { kes: "kasutaja" | "planeerija", tekst, olek: "motleb" | "viga" | "internetita" | "paus", kiirvastused };
// vali(valik) = kiirvastuse nupp, proovi() = "Proovi uuesti", children = kaart (nt SoovitusKaart)
import { useTranslation } from "react-i18next";
import Taepiring from "./Taepiring";

function VestluseSonum({ sonum, vali, proovi, children }) {
  const { t } = useTranslation();

  if (sonum.kes === "kasutaja") {
    return <p className="vestlus-kasutaja">{sonum.tekst}</p>
  }

  // Mõtleb: hall Taepiring, ümber käivad tumedad täpid (ikoonita, 28px juures jääks ikoon täpiks)
  if (sonum.olek === "motleb") {
    return (
      <div className="vestlus-planeerija" role="status">
        <Taepiring suurus={28} ring="motleb" />
        <p className="vestlus-mull vestlus-motleb">{t("soovitus.motlen")}</p>
      </div>
    )
  }

  return (
    <div className="vestlus-planeerija">
      <Taepiring suurus={28} />
      <div className="vestlus-planeerija-sisu">
        {/* Vastus (või tervitus), viga koos "Proovi uuesti" või internetita */}
        {!sonum.olek && sonum.tekst && <p className="vestlus-mull">{sonum.tekst}</p>}
        {sonum.olek === "viga" &&
          <>
            <p className="vestlus-mull">{t("vestlus.viga")}</p>
            <div className="vestlus-kiirvastused">
              <button type="button" onClick={proovi}>{t("vestlus.proovi")}</button>
            </div>
          </>
        }
        {sonum.olek === "internetita" && <p className="vestlus-mull">{t("vestlus.internetita")}</p>}
        {sonum.olek === "paus" && <p className="vestlus-mull">{t("vestlus.ai_paus")}</p>}

        {/* Kiirvastused (Planeerija pakutud järgmised sammud) */}
        {sonum.kiirvastused && sonum.kiirvastused.length > 0 &&
          <div className="vestlus-kiirvastused">
            {sonum.kiirvastused.map(valik => <button key={valik} type="button" onClick={() => vali(valik)}>{valik}</button>)}
          </div>
        }

        {children}
      </div>
    </div>
  )
}

export default VestluseSonum
