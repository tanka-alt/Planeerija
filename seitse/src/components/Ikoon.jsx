// Ikoon.jsx – ikoon kahes tüübis: joon (kasutajaliides) ja illustratsioon (sisu, identiteedivärviga)
import { jooned, illustratsioonid } from "../assets/ikoonid";

function Ikoon({ nimi, tyyp = "joon", suurus = 24 }) {
  // Illustratsioon: tume ja hele osa värvitakse ümbritseva .id-... klassi järgi
  if (tyyp === "illustratsioon") {
    return (
      <svg className="ikoon" width={suurus} height={suurus} viewBox="0 0 32 32" aria-hidden="true">
        <path className="ikoon-tume" fillRule="evenodd" d={illustratsioonid[nimi].tume} />
        <path className="ikoon-hele" fillRule="evenodd" d={illustratsioonid[nimi].hele} />
      </svg>
    )
  }

  // Joonikoon: värv tuleb ümbritsevast CSS color'ist
  return (
    <svg className="ikoon" width={suurus} height={suurus} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={jooned[nimi]} />
    </svg>
  )
}

export default Ikoon
