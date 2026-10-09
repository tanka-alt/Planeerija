// KontoVorm.jsx – konto lisamine (disain „Lisa konto“, K3), AlumineLehe sisse ainult avatud ajal: nimi, tüüp (pangakonto / käsitsi),
// pangakontol pank ja viimased 4 numbrit, algjääk, identiteedivärv (vaikimisi järgmine vaba), lüliti „Põhikonto“.
// Kontroll: nimi, täpselt 4 numbrit, jääk arvuna (tühi = 0). salvesta({ nimi, pank, numbrid, jaak, varv, pohikonto })
import { useContext, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../context/EelarveContext";
import { loeSumma } from "../arvutused/yldine";
import { vabaVarv } from "../arvutused/eesmargid";
import Aken from "./Aken";
import Sisend from "./Sisend";
import VormiViga from "./VormiViga";
import { kerVeani } from "./kerVeani";
import Lulitus from "./Lulitus";
import Luliti from "./Luliti";
import Ikoon from "./Ikoon";
import Nupp from "./Nupp";

// Pangad valikus ja identiteedivärvid (sama järjekord nagu eesmärkidel)
const PANGAD = ["Swedbank", "SEB", "LHV", "Luminor", "Coop Pank", "Citadele"];
const VARVID = ["eukalypt", "roosa", "mauve", "sinine", "lilla", "roheline", "kollane"];

function KontoVorm({ salvesta }) {
  const { t } = useTranslation();
  const { kontod } = useContext(EelarveContext);
  const nimiRef = useRef();
  const pankRef = useRef();
  const numbridRef = useRef();
  const jaakRef = useRef();

  // Tüüp, värv ja põhikonto olekus (vorm muutub nende järgi); väljade vead
  const [tyyp, setTyyp] = useState("pank");
  const [varv, setVarv] = useState(vabaVarv(kontod));
  const [pohikonto, setPohikonto] = useState(false);
  const [vead, setVead] = useState({});
  const praegune = kontod.find(konto => konto.pohikonto);

  // Kontrollib välju ja annab konto lehele
  function lisa(e) {
    e.preventDefault();
    kerVeani(e);
    const nimi = nimiRef.current.value.trim();
    const jaakTekst = jaakRef.current.value.trim();
    const jaak = jaakTekst === "" ? 0 : loeSumma(jaakTekst);
    setVead({});
    if (nimi === "") {
      setVead({ nimi: t("vead.nimi_tyhi") });
      return;
    }
    if (tyyp === "pank" && !/^[0-9]{4}$/.test(numbridRef.current.value.trim())) {
      setVead({ numbrid: t("vead.neli_numbrit") });
      return;
    }
    if (jaak === null) {
      setVead({ jaak: t("vead.summa_arv") });
      return;
    }
    salvesta({
      nimi,
      pank: tyyp === "pank" ? pankRef.current.value : null,
      numbrid: tyyp === "pank" ? numbridRef.current.value.trim() : null,
      jaak,
      varv,
      pohikonto
    });
  }

  return (
    <form className="konto-vorm" onSubmit={lisa} noValidate>
      <Aken>
        <div className="profiil-valjad">
          <Sisend silt={t("vorm.nimi")} ref={nimiRef} kohatait={t("kontod.nimi_naide")} viga={vead.nimi} kohustuslik />

          {/* Tüüp: pangakonto (pank ja numbrid) või käsitsi (näiteks sularaha) */}
          <div className="sisend">
            <span className="sisend-silt">{t("kontod.tyyp")}</span>
            <Lulitus silt={t("kontod.tyyp")} valitud={tyyp} muuda={setTyyp}
              valikud={[{ vaartus: "pank", silt: t("kontod.pangakonto") }, { vaartus: "kasitsi", silt: t("kontod.kasitsi_valik") }]} />
          </div>

          {tyyp === "pank" &&
            <div className="profiil-telefon kontod-pank">
              <label className="sisend">
                <span className="sisend-silt">{t("kontod.pank")}</span>
                <span className="sisend-vali">
                  <select ref={pankRef} defaultValue={PANGAD[0]}>
                    {PANGAD.map(pank => <option key={pank} value={pank}>{pank}</option>)}
                  </select>
                  <span className="sisend-lopp"><Ikoon nimi="alla" suurus={18} /></span>
                </span>
              </label>
              <Sisend silt={t("kontod.numbrid")} ref={numbridRef} klaviatuur="numeric" kohatait="2210" viga={vead.numbrid} kohustuslik />
            </div>
          }

          <Sisend silt={t("kontod.algjaak")} ref={jaakRef} klaviatuur="decimal" kohatait="0" lopp="€" viga={vead.jaak} />

          {/* Identiteedivärv: kõik 7 alati valitavad */}
          <div className="sisend">
            <span className="sisend-silt">{t("kontod.varv")}</span>
            <div className="vorm-varvid" role="group" aria-label={t("kontod.varv")}>
              {VARVID.map(nimi =>
                <button key={nimi} type="button" className={"vorm-varv id-" + nimi + (nimi === varv ? " valitud" : "")} aria-pressed={nimi === varv}
                  aria-label={t("eesmargivorm.varvid." + nimi)} onClick={() => setVarv(nimi)}>
                </button>
              )}
            </div>
          </div>

          {/* Põhikonto: uus põhikonto võtab märke endiselt ära (põhikonto on ainult üks) */}
          <div className="seaded-rida">
            <span className="rida-tekst">
              <span className="rida-nimi">{t("kontod.pohikonto")}</span>
              {praegune && <span className="rida-alltekst">{t("kontod.praegu_pohikonto", { nimi: praegune.nimi })}</span>}
            </span>
            <Luliti sees={pohikonto} muuda={setPohikonto} silt={t("kontod.pohikonto")} />
          </div>
        </div>
      </Aken>

      <VormiViga viga={vead.nimi || vead.numbrid || vead.jaak} />
      <Nupp variant="pohi" type="submit">{t("kontod.lisa_konto")}</Nupp>
    </form>
  )
}

export default KontoVorm
