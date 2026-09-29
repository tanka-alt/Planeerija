// FookusAken.jsx – esiletõstetud hall aken ekraani kõige olulisema info jaoks (max 1 ekraanil)
import Aken from "./Aken";
import Ikoon from "./Ikoon";

function FookusAken({ silt, children }) {
  return (
    <Aken fookus>
      {/* Valikuline väike silt üleval, näiteks "Soovitus" */}
      {silt &&
        <p className="fookus-silt">
          <Ikoon nimi="planeeri" suurus={16} />
          {silt}
        </p>
      }

      {children}
    </Aken>
  )
}

export default FookusAken
