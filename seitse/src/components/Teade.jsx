// Teade.jsx – lühike kinnitusteade ekraani allosas (mobiilis TabRiba kohal), valikuliselt "Võta tagasi"
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { TeadeContext } from "../context/TeadeContext";
import Ikoon from "./Ikoon";
import Nupp from "./Nupp";

function Teade() {
  const { t } = useTranslation();
  const { teade, peidaTeade, setPeatatud } = useContext(TeadeContext);

  // Võta tagasi: peida teade ja tee tagasivõtmine (see võib näidata uue teate)
  function votaTagasi() {
    const tagasi = teade.tagasi;
    peidaTeade();
    tagasi();
  }

  // Ala on alati olemas, et ekraanilugeja loeks uue teate ette (aria-live)
  return (
    <div className="teade-ala" role="status" aria-live="polite">
      {teade &&
        <div className="teade" onMouseEnter={() => setPeatatud(true)} onMouseLeave={() => setPeatatud(false)}
          onFocus={() => setPeatatud(true)} onBlur={() => setPeatatud(false)}>
          <span className="teade-ikoon"><Ikoon nimi="linnuke" suurus={18} /></span>
          <p className="teade-tekst">{teade.tekst}</p>
          {teade.tagasi && <Nupp variant="tekst" onClick={votaTagasi}>{t("teade.vota_tagasi")}</Nupp>}
        </div>
      }
    </div>
  )
}

export default Teade
