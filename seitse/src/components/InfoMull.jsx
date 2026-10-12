// InfoMull.jsx – helehall küsimärgiga mull sektsiooni pealkirja juures: hiir peale, klõps või fookus näitab lühikest selgitust,
// milleks see osa on (nt eelarve kategooriad, püsikulud). Selgitus on ekraanilugejale nupu kirjeldus (aria-describedby).
// tekst = selgitus
import { useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

function InfoMull({ tekst }) {
  const { t } = useTranslation();
  const id = useId();
  const nuppRef = useRef();
  const [avatud, setAvatud] = useState(false);
  const [asukoht, setAsukoht] = useState({ left: 0 });

  // Avab selgituse: kast mahub alati ekraanile või paneeli (AlumineLeht) sisse (16px servast); asukoht = kasti vasak serv mulli suhtes ja laius
  function ava() {
    const mull = nuppRef.current.getBoundingClientRect();
    const paneel = nuppRef.current.closest("dialog");
    const ala = paneel ? paneel.getBoundingClientRect() : { left: 0, right: window.innerWidth };
    const laius = Math.min(280, ala.right - ala.left - 32);
    const vasak = Math.min(Math.max(ala.left + 16, mull.left + mull.width / 2 - laius / 2), ala.right - 16 - laius);
    setAsukoht({ left: vasak - mull.left, width: laius });
    setAvatud(true);
  }

  // Klõps (ka puudutus) ainult avab, sulgeb fookuse kadumine, Escape või hiire lahkumine
  return (
    <span className="info-mull"onMouseEnter={ava} onMouseLeave={() => setAvatud(false)}>
      <button
        ref={nuppRef}
        type="button"
        className="info-mull-nupp"
        aria-label={t("info.silt")}
        aria-describedby={id}
        aria-expanded={avatud}
        onClick={ava}
        onFocus={ava}
        onBlur={() => setAvatud(false)}
        onKeyDown={e => e.key === "Escape" && setAvatud(false)}
      >
        ?
      </button>
      <span id={id} role="tooltip" className={avatud ? "info-mull-tekst avatud" : "info-mull-tekst"} style={asukoht}>{tekst}</span>
    </span>
  )
}

export default InfoMull
