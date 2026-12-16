// FookusAken.jsx – esiletõstetud hall aken ekraani kõige olulisema info jaoks (max 1 ekraanil)
import Aken from "./Aken";
import Taepiring from "./Taepiring";
import RingiMuster from "./RingiMuster";

function FookusAken({ silt, seeme, children }) {
  return (
    <Aken fookus>
      {/* Ringide muster taustal, pool jääb aknast välja */}
      <RingiMuster variant="fookus" seeme={seeme} />

      {/* Valikuline väike silt üleval, näiteks "Soovitus", koos assistendi tunnusega (väike logo) */}
      {silt &&
        <p className="fookus-silt">
          <Taepiring suurus={16} />
          {silt}
        </p>
      }

      {children}
    </Aken>
  )
}

export default FookusAken
