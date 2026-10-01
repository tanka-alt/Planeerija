// Silt.jsx – väike märgis: "Tulekul", "Soovitus", "Soovitame", "Laekunud 10.09" jne
// variant: "tulekul" (10px hall), "soovitus" (assistendi kaardil), "soovitame" (roosa), "edu" (roheline), "hoiatus" (nt "Ootel"), "hall"; ikoon on valikuline
import Ikoon from "./Ikoon";

function Silt({ variant = "hall", ikoon, children }) {
  return (
    <span className={"silt-" + variant}>
      {ikoon && <Ikoon nimi={ikoon} suurus={12} />}
      {children}
    </span>
  )
}

export default Silt
