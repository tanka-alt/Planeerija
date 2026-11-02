// VarvidJaFondid.jsx – /naidised lehe disainisüsteemi plokk: fondid, põhivärvid, olekute värvid ja identiteedivärvid
// Värvid tulevad muutujad.css-ist (taust var(--…), hex loetakse samast muutujast), nii et näide muutub koos äpiga
import { useTranslation } from "react-i18next";
import Aken from "../../components/Aken";

const POHIVARVID = [
  { muutuja: "--katkendjoon", silt: "varv_hall" },
  { muutuja: "--teisene-nupp", silt: "varv_roosa" },
  { muutuja: "--tekst-tumedaim", silt: "varv_tume" }
];

const OLEKUD = [
  { muutuja: "--edu", silt: "edu" },
  { muutuja: "--edu-silt", silt: "edu_toon" },
  { muutuja: "--hoiatus", silt: "hoiatus" },
  { muutuja: "--hoiatus-silt", silt: "hoiatus_toon" },
  { muutuja: "--viga", silt: "viga" }
];

// Identiteedivärvid selles järjekorras, nagu eesmärgid, inimesed ja kontod need saavad
const IDENTITEET = ["eukalypt", "roosa", "mauve", "sinine", "lilla", "roheline", "kollane"];

// Loeb CSS-muutuja väärtuse; identiteedivärvid on klassi sees (nt .id-roosa), seepärast ajutine element
function loeVarv(muutuja, klass) {
  const element = document.createElement("div");
  if (klass) {
    element.className = klass;
  }
  document.body.appendChild(element);
  const vaartus = getComputedStyle(element).getPropertyValue(muutuja).trim().toUpperCase();
  element.remove();
  return vaartus;
}

function VarvidJaFondid() {
  const { t } = useTranslation();

  return (
    <>
      <Aken>
        <div className="naidis-fondid">
          <div className="naidis-font">
            <span className="naidis-font-aa naidis-font-pealkiri">Aa</span>
            <div>
              <p className="naidis-font-nimi naidis-font-pealkiri">Manrope</p>
              <p className="vaike">{t("naidised.font_pealkiri")}</p>
            </div>
          </div>
          <div className="naidis-font">
            <span className="naidis-font-aa">Aa</span>
            <div>
              <p className="naidis-font-nimi">Figtree</p>
              <p className="vaike">{t("naidised.font_tekst")}</p>
            </div>
          </div>
        </div>
      </Aken>

      <Aken>
        <div className="naidis-varvid">
          <div className="naidis-varvigrupp">
            <p className="naidis-varvigrupi-nimi">{t("naidised.pohivarvid")}</p>
            <p className="vaike">{t("naidised.pohivarvid_tekst")}</p>
            <div className="naidis-pohivarvid">
              {POHIVARVID.map(varv =>
                <div key={varv.muutuja}>
                  <div className="naidis-proov" style={{ background: "var(" + varv.muutuja + ")" }}></div>
                  <p className="naidis-varvi-nimi">{t("naidised." + varv.silt)}</p>
                  <p className="vaike">{loeVarv(varv.muutuja)}</p>
                </div>
              )}
            </div>
          </div>

          <div className="naidis-varvigrupp">
            <p className="naidis-varvigrupi-nimi">{t("naidised.olekud")}</p>
            <p className="vaike">{t("naidised.olekud_tekst")}</p>
            <div className="naidis-olekud">
              {OLEKUD.map(varv =>
                <div key={varv.muutuja} className="naidis-olek">
                  <div className="naidis-olek-proov" style={{ background: "var(" + varv.muutuja + ")" }}></div>
                  <span>{t("naidised." + varv.silt)}</span>
                  <span className="vaike">{loeVarv(varv.muutuja)}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="naidis-varvigrupp">
          <p className="naidis-varvigrupi-nimi">{t("naidised.identiteet")}</p>
          <p className="vaike">{t("naidised.identiteet_tekst")}</p>
          <div className="naidis-identiteet">
            {IDENTITEET.map(nimi =>
              <div key={nimi} className={"naidis-id-kaart id-" + nimi}>
                <div className="naidis-id-pind"></div>
                <div className="naidis-id-toonid">
                  <span style={{ background: "var(--id-hele)" }}></span>
                  <span style={{ background: "var(--id-joon)" }}></span>
                  <span style={{ background: "var(--id-tume)" }}></span>
                </div>
                <p className="naidis-varvi-nimi">{t("eesmargivorm.varvid." + nimi)}</p>
                <p className="vaike">{loeVarv("--id-pind", "id-" + nimi)}</p>
                <p className="naidis-id-hex">
                  {loeVarv("--id-hele", "id-" + nimi)} {loeVarv("--id-joon", "id-" + nimi)} {loeVarv("--id-tume", "id-" + nimi)}
                </p>
              </div>
            )}
          </div>
        </div>
      </Aken>
    </>
  )
}

export default VarvidJaFondid
