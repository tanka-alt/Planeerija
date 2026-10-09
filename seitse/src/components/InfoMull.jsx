// InfoMull.jsx – heleroosa hüüumärgiga mull sektsiooni pealkirja juures: hiir peale, klõps või fookus näitab lühikest selgitust,
// milleks see osa on (nt eelarve kategooriad, püsikulud). Selgitus on ekraanilugejale nupu kirjeldus (aria-describedby).
// tekst = selgitus
import { useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

function InfoMull({ tekst }) {
  const { t } = useTranslation();
  const id = useId();
  const nuppRef = useRef();
  const [avatud, setAvatud] = useState(false);
  const [nihe, setNihe] = useState(0);

  // Avab selgituse: kast mahub alati ekraanile (16px servast); nihe = kasti vasak serv mulli suhtes
  function ava() {
    const mull = nuppRef.current.getBoundingClientRect();
    const laius = Math.min(280, window.innerWidth - 32);
    const vasak = Math.min(Math.max(16, mull.left + mull.width / 2 - laius / 2), window.innerWidth - 16 - laius);
    setNihe(vasak - mull.left);
    setAvatud(true);
  }

  // Klõps (ka puudutus) ainult avab, sulgeb fookuse kadumine, Escape või hiire lahkumine
  return (
    <span className="info-mull id-roosa" onMouseEnter={ava} onMouseLeave={() => setAvatud(false)}>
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
        !
      </button>
      <span id={id} role="tooltip" className={avatud ? "info-mull-tekst avatud" : "info-mull-tekst"} style={{ left: nihe }}>{tekst}</span>
    </span>
  )
}

export default InfoMull
