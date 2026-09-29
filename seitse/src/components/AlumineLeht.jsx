// AlumineLeht.jsx – alt avanev paneel (veebis dialoog keskel): tõmbesang, pealkiri, sulgemisnupp, sisu children kaudu
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import Nupp from "./Nupp";
import Ikoon from "./Ikoon";

function AlumineLeht({ avatud, sulge, pealkiri, children }) {
  const { t } = useTranslation();
  const dialogRef = useRef();

  // Avamine ja sulgemine, kui "avatud" muutub. showModal() teeb taga oleva lehe passiivseks, fookus läheb paneelile
  // endale (Tab viib sealt sulgemisnupule); close() viib fookuse tagasi nupule, mis paneeli avas. Avatud ajal ei saa lehte kerida
  useEffect(() => {
    const dialog = dialogRef.current;
    if (avatud && !dialog.open) {
      dialog.showModal();
      dialog.focus();
      document.body.style.overflow = "hidden";
    }
    if (!avatud && dialog.open) {
      dialog.close();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [avatud]);

  // Escape: brauser tahab dialoogi ise sulgeda, aga sulgemise otsustab leht (sulge)
  function escape(e) {
    e.preventDefault();
    sulge();
  }

  // Klõps tumedale taustale: taust on dialoogi enda ala, sisu on selle sees
  function taustaKlops(e) {
    if (e.target === dialogRef.current) {
      sulge();
    }
  }

  return (
    <dialog ref={dialogRef} className="alumine-leht" tabIndex={-1} aria-label={pealkiri} onCancel={escape} onClick={taustaKlops}>
      <div className="alumine-leht-sisu">
        <span className="alumine-leht-sang" aria-hidden="true"></span>

        {/* Päis: pealkiri ja sulgemisnupp */}
        <div className="alumine-leht-pais">
          <h2 className="alumine-leht-pealkiri">{pealkiri}</h2>
          <Nupp variant="ikoon" silt={t("yldine.sulge")} onClick={sulge}>
            <Ikoon nimi="sulge" suurus={18} />
          </Nupp>
        </div>

        {children}
      </div>
    </dialog>
  )
}

export default AlumineLeht
