// Banner.jsx – ainult visuaal: kasutaja pilt või eesmärgi värvis ringimuster. Bänneril ei ole teksti
import RingiMuster from "./RingiMuster";

function Banner({ pilt, asetus, varv, seeme }) {
  return (
    <div className={pilt ? "banner" : "banner banner-muster id-" + varv} aria-hidden="true">
      {/* Pilt (asetus näiteks "center 58%") või pildita eesmärgi muster */}
      {pilt
        ? <img className="banner-pilt" src={"/pildid/" + pilt} alt="" style={{ objectPosition: asetus }} />
        : <RingiMuster variant="banner" seeme={seeme} />
      }
    </div>
  )
}

export default Banner
