// AlumineLeht.jsx – alt avanev paneel (veebis dialoog keskel): tõmbesang, pealkiri, sulgemisnupp, sisu children kaudu
// tagasi: valikuline funktsioon, siis on pealkirja ees tagasi-nupp (näiteks nimekirjast valitud eesmärgilt nimekirja)
// keskel: väike aken ekraani keskel ka mobiilis (näiteks "Kas palk laekus?"), ilma sanga ja päiseta, päis tuleb sisuga
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import Nupp from "./Nupp";
import Ikoon from "./Ikoon";

function AlumineLeht({ avatud, sulge, pealkiri, tagasi, keskel, children }) {
  const { t } = useTranslation();
  const dialogRef = useRef();

  // Avamine ja sulgemine, kui "avatud" muutub. showModal() teeb taga oleva lehe passiivseks, fookus läheb paneelile
  // endale (Tab viib sealt sulgemisnupule); close() viib fookuse tagasi nupule, mis paneeli avas. Avatud ajal ei saa lehte kerida.
  // Paneel võib avaneda teise paneeli peal (näiteks kalender tehingu paneelis): kerimine tuleb tagasi alles siis, kui ükski pole avatud
  useEffect(() => {
    const dialog = dialogRef.current;
    if (avatud && !dialog.open) {
      dialog.showModal();
      dialog.focus();
      document.body.style.overflow = "hidden";
    }
    return () => {
      if (dialog.open) {
        dialog.close();
      }
      if (!document.querySelector("dialog[open]")) {
        document.body.style.overflow = "";
      }
    };
  }, [avatud]);

  // Escape: brauser tahab dialoogi ise sulgeda, aga sulgemise otsustab leht (sulge)
  // stopPropagation: Escape sulgeb ainult pealmise paneeli, mitte ka selle all olevat
  function escape(e) {
    e.preventDefault();
    e.stopPropagation();
    sulge();
  }

  // Klõps tumedale taustale: taust on dialoogi enda ala, sisu on selle sees
  function taustaKlops(e) {
    if (e.target === dialogRef.current) {
      sulge();
    }
  }

  return (
    <dialog ref={dialogRef} className={keskel ? "alumine-leht keskel" : "alumine-leht"} tabIndex={-1} aria-label={pealkiri} onCancel={escape} onClick={taustaKlops}>
      <div className="alumine-leht-sisu">
        {/* Sang ja päis: valikuline tagasi-nupp (sisu eelmine samm), pealkiri ja sulgemisnupp (keskel aknal pole) */}
        {!keskel &&
          <>
            <span className="alumine-leht-sang" aria-hidden="true"></span>
            <div className="alumine-leht-pais">
              {tagasi &&
                <Nupp variant="ikoon" silt={t("yldine.tagasi")} onClick={tagasi}>
                  <Ikoon nimi="tagasi" suurus={18} />
                </Nupp>
              }
              <h2 className="alumine-leht-pealkiri">{pealkiri}</h2>
              <Nupp variant="ikoon" silt={t("yldine.sulge")} onClick={sulge}>
                <Ikoon nimi="sulge" suurus={18} />
              </Nupp>
            </div>
          </>
        }

        {children}
      </div>
    </dialog>
  )
}

export default AlumineLeht
