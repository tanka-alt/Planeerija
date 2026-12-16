// PalgapaevaValik.jsx – palgapäeva valik: kõrvale keritav rida päevadest 1–31 (lühemas kuus on palgapäev kuu viimane päev, vt periood()),
// valitud päev roosal; rea otstes nooled kerimiseks (rea alguses / lõpus on vastav nool keelatud).
// Avamisel keritakse valitud päev nähtavale. Onboardingu samm 1 ja Eelarve "Tulud ja palgapäev"
// valitud = päev, muuda(paev), silt = rühma nimi ekraanilugejale
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import Ikoon from "./Ikoon";

const paevad = [];
for (let i = 1; i <= 31; i++) {
  paevad.push(i);
}

function PalgapaevaValik({ valitud, muuda, silt }) {
  const { t } = useTranslation();
  const paevadRef = useRef();

  // Kas rida on alguses / lõpus (siis on vastav nool keelatud)
  const [alguses, setAlguses] = useState(true);
  const [lopus, setLopus] = useState(false);

  // Kerimise asukoht: alguses, kui vasakul pole midagi peidus; lõpus, kui paremal pole
  function uuendaOtsi() {
    const rida = paevadRef.current;
    setAlguses(rida.scrollLeft <= 1);
    setLopus(rida.scrollLeft + rida.clientWidth >= rida.scrollWidth - 1);
  }

  // Valitud päev nähtavale (ainult avamisel). requestAnimationFrame: AlumineLehes on aken alles pärast seda avatud ja nähtav
  useEffect(() => {
    requestAnimationFrame(() => {
      const valitudPaev = paevadRef.current && paevadRef.current.querySelector(".valitud");
      if (valitudPaev) {
        valitudPaev.scrollIntoView({ block: "nearest", inline: "center" });
      }
    });
  }, []);

  // Noolega kerimine: umbes rida päevi korraga (rea laius miinus üks päev)
  function keri(suund) {
    const rida = paevadRef.current;
    rida.scrollBy({ left: suund * (rida.clientWidth - 56), behavior: "smooth" });
  }

  return (
    <div className="palgapaevad-valik">
      <button type="button" className="palgapaevad-nool" aria-label={t("palgapaev.eelmised")} disabled={alguses} onClick={() => keri(-1)}>
        <Ikoon nimi="tagasi" suurus={18} />
      </button>
      <div className="palgapaevad" ref={paevadRef} role="group" aria-label={silt} onScroll={uuendaOtsi}>
        {paevad.map(paev =>
          <button key={paev} type="button" className={paev === valitud ? "palgapaev valitud" : "palgapaev"} aria-pressed={paev === valitud} onClick={() => muuda(paev)}>
            {paev}
          </button>
        )}
      </div>
      <button type="button" className="palgapaevad-nool" aria-label={t("palgapaev.jargmised")} disabled={lopus} onClick={() => keri(1)}>
        <Ikoon nimi="edasi" suurus={18} />
      </button>
    </div>
  )
}

export default PalgapaevaValik
