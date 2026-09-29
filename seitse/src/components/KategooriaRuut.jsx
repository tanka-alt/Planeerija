// KategooriaRuut.jsx – kategooria väike aken (Eelarve) või rida (Ülevaade): ikoon, nimi, kulutatud / limiit ja riba;
// üle limiidi pehme hoiatus
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { vormindaSumma } from "../arvutused/yldine";
import Ikoon from "./Ikoon";
import Edenemisriba from "./Edenemisriba";

function KategooriaRuut({ id, ikoon, nimi, kulutatud, limiit, protsent, ule, variant = "ruut" }) {
  const { t, i18n } = useTranslation();

  // Rida (Ülevaade 1a): ikoon vasakul; nimi ja summa ühel real, all riba ja üle limiidi hoiatusrida
  if (variant === "rida") {
    return (
      <Link to={"/eelarve/" + id} className={ule > 0 ? "kategooria-rida yle" : "kategooria-rida"}>
        <span className="kategooria-ikoon">
          <Ikoon nimi={ikoon} suurus={20} />
        </span>
        <span className="kategooria-rida-sisu">
          <span className="kategooria-rida-ylal">
            <span className="kategooria-nimi">{nimi}</span>
            <span className="kategooria-summa">{vormindaSumma(kulutatud, i18n.language) + " / " + vormindaSumma(limiit, i18n.language)}</span>
          </span>
          <Edenemisriba protsent={protsent} hoiatus={ule > 0} />
          {ule > 0 &&
            <span className="kategooria-rida-hoiatus">
              <span className="kategooria-hoiatus"><Ikoon nimi="hyyumark" suurus={12} /></span>
              {t("eelarve.ule_plaani", { summa: vormindaSumma(ule, i18n.language) })}
            </span>
          }
        </span>
      </Link>
    )
  }

  return (
    <Link to={"/eelarve/" + id} className="kategooria-ruut">
      {/* Ikoon, üle limiidi korral paremal hoiatusmull */}
      <span className="kategooria-ruut-pais">
        <span className="kategooria-ikoon">
          <Ikoon nimi={ikoon} suurus={20} />
        </span>
        {ule > 0 &&
          <span className="kategooria-hoiatus">
            <Ikoon nimi="hyyumark" suurus={14} />
          </span>
        }
      </span>

      {/* Nimi ja summa "210 € / 350 €" (alati) */}
      <span className="kategooria-ruut-tekst">
        <span className="kategooria-nimi">{nimi}</span>

        {/* Summa ja hoiatussilt kõrvuti; kui ruumi pole, läheb silt summa alla. Kitsas ruudus lühike tekst ("+40 €") */}
        <span className="kategooria-summa-rida">
          <span className="kategooria-summa">{vormindaSumma(kulutatud, i18n.language) + " / " + vormindaSumma(limiit, i18n.language)}</span>
          {ule > 0 &&
            <span className="kategooria-silt">
              <Ikoon nimi="hyyumark" suurus={12} />
              <span className="silt-pikk">{t("eelarve.ule_plaani", { summa: vormindaSumma(ule, i18n.language) })}</span>
              <span className="silt-luhike">{t("eelarve.ule_plaani_luhike", { summa: vormindaSumma(ule, i18n.language) })}</span>
            </span>
          }
        </span>
      </span>

      <Edenemisriba protsent={protsent} hoiatus={ule > 0} />
    </Link>
  )
}

export default KategooriaRuut
