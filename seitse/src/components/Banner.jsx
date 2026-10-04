// Banner.jsx – ainult visuaal: kasutaja pilt või eesmärgi värvis ringimuster. Bänneril ei ole teksti
// pilt: faili nimi kaustas public/pildid või üleslaaditud pilt (data URL, algab "data:"); seeme: pildita mustri jaoks (eesmärgil ikooni nimi)
import RingiMuster from "./RingiMuster";
import { pildiAadress } from "./pildiAadress";

function Banner({ pilt, asetus, varv, seeme }) {
  return (
    <div className={pilt ? "banner" : "banner banner-muster id-" + varv} aria-hidden="true">
      {/* Pilt (asetus näiteks "center 58%") või pildita eesmärgi muster */}
      {pilt
        ? <img className="banner-pilt" src={pildiAadress(pilt)} alt="" style={{ objectPosition: asetus }} />
        : <RingiMuster variant="banner" seeme={seeme} />
      }
    </div>
  )
}

export default Banner
