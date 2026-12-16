// NimekirjaRida.jsx – nimekirja rida: ümar ikoon, nimi ja alltekst, paremal summa, nool või muu (children)
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { vormindaSumma } from "../arvutused/yldine";
import Ikoon from "./Ikoon";

function NimekirjaRida({ ikoon, nimi, alltekst, summa, tyyp, nool, to, onClick, children }) {
  const { i18n } = useTranslation();

  // Rea sisu: ikoon, tekstid ja parem osa
  const sisu = (
    <>
      <span className="rida-ikoon">
        <Ikoon nimi={ikoon} suurus={20} />
      </span>

      <span className="rida-tekst">
        <span className="rida-nimi">{nimi}</span>
        {alltekst && <span className="rida-alltekst">{alltekst}</span>}
      </span>

      {/* Parem osa: summa (tulu "+" märgi ja edu tooniga), children (nt silt) ja/või nool */}
      {(summa !== undefined || children || nool) &&
        <span className="rida-parem">
          {summa !== undefined &&
            <span className={tyyp === "tulu" ? "rida-summa tulu" : "rida-summa"}>
              {(tyyp === "tulu" ? "+" : "") + vormindaSumma(summa, i18n.language, true)}
            </span>
          }
          {children}
          {nool && <span className="rida-nool"><Ikoon nimi="edasi" suurus={18} /></span>}
        </span>
      }
    </>
  );

  // Link või nupp: kogu rida on vajutatav
  if (to) {
    return <Link to={to} className="nimekirja-rida vajutatav">{sisu}</Link>
  }
  if (onClick) {
    return <button type="button" className="nimekirja-rida vajutatav" onClick={onClick}>{sisu}</button>
  }

  return <div className="nimekirja-rida">{sisu}</div>
}

export default NimekirjaRida
