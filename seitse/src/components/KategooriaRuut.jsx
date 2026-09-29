// KategooriaRuut.jsx – kategooria väike aken: ikoon, nimi, kulutatud / limiit ja riba; üle limiidi pehme hoiatus
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { raha } from "../arvutused/yldine";
import Ikoon from "./Ikoon";
import Edenemisriba from "./Edenemisriba";

function KategooriaRuut({ id, ikoon, nimi, kulutatud, limiit, protsent, ule }) {
  const { t, i18n } = useTranslation();

  return (
    <Link to={"/eelarve/" + id} className={ule > 0 ? "kategooria-ruut yle" : "kategooria-ruut"}>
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

      {/* Nimi ja summa: "210 € / 350 €" või "40 € üle plaani" */}
      <span className="kategooria-ruut-tekst">
        <span className="kategooria-nimi">{nimi}</span>
        <span className="kategooria-summa">
          {ule > 0
            ? t("eelarve.ule_plaani", { summa: raha(ule, i18n.language) })
            : raha(kulutatud, i18n.language) + " / " + raha(limiit, i18n.language)
          }
        </span>
      </span>

      <Edenemisriba protsent={protsent} hoiatus={ule > 0} />
    </Link>
  )
}

export default KategooriaRuut
