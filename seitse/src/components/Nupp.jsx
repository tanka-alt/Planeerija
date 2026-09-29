// Nupp.jsx – nupp viies variandis: pohi, teisene, tekst, ikoon, lisa
import { Link } from "react-router-dom";
import Ikoon from "./Ikoon";

function Nupp({ variant = "pohi", to, onClick, type = "button", silt, children }) {
  const klass = "nupp nupp-" + variant;

  // Lisa-nupul on teksti ees "+" märk
  const sisu = (
    <>
      {variant === "lisa" && <Ikoon nimi="pluss" suurus={18} />}
      {children}
    </>
  );

  // Kui on "to", viib nupp teisele lehele
  if (to) {
    return (
      <Link to={to} className={klass} aria-label={silt}>{sisu}</Link>
    )
  }

  return (
    <button type={type} className={klass} onClick={onClick} aria-label={silt}>{sisu}</button>
  )
}

export default Nupp
