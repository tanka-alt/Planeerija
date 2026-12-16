// Teavitused.jsx – teavituste seaded /konto/teavitused (disain „Teavitused“, K4): viis lülitit, salvestatakse kohe (Provider, localStorage).
// Ainult seadistus: päris teavitusi ei saadeta
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import Pais from "../../components/Pais";
import Aken from "../../components/Aken";
import Luliti from "../../components/Luliti";

// Lülitid: seade võti (Provideri teavitused) ja tõlkevõti (nimi, nimi + "_tekst" = alltekst)
const LULITID = [
  { voti: "limiit", nimi: "teavitused.limiit" },
  { voti: "palgapaev", nimi: "teavitused.palgapaev" },
  { voti: "edusammud", nimi: "teavitused.edusammud" },
  { voti: "yhised", nimi: "teavitused.yhised" },
  { voti: "vaikneAeg", nimi: "teavitused.vaikne" }
];

function Teavitused() {
  const { t } = useTranslation();
  const { teavitused, muudaTeavitusi } = useContext(EelarveContext);

  // Ühe lüliti muutmine, nt { limiit: false }
  function muuda(voti, uus) {
    const muutus = {};
    muutus[voti] = uus;
    muudaTeavitusi(muutus);
  }

  return (
    <div className="leht teavitused">
      <Pais pealkiri={t("konto.teavitused")} />

      {/* Iga rida: nimi, selgitus ja lüliti */}
      <Aken>
        <div className="seaded-read">
          {LULITID.map(luliti =>
            <div key={luliti.voti} className="seaded-rida">
              <span className="rida-tekst">
                <span className="rida-nimi">{t(luliti.nimi)}</span>
                <span className="rida-alltekst">{t(luliti.nimi + "_tekst")}</span>
              </span>
              <Luliti sees={teavitused[luliti.voti]} muuda={uus => muuda(luliti.voti, uus)} silt={t(luliti.nimi)} />
            </div>
          )}
        </div>
      </Aken>
    </div>
  )
}

export default Teavitused
