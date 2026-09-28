// Nupp.jsx – nupp viies variandis: pohi, teisene, tekst, ikoon, lisa
import { Link } from "react-router-dom";

function Nupp({ variant = "pohi", to, onClick, type = "button", silt, children }) {
  const klass = "nupp nupp-" + variant;

  // Lisa-nupul on teksti ees "+" märk
  const sisu = (
    <>
      {variant === "lisa" &&
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M5 12h14M12 5v14" />
        </svg>
      }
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
