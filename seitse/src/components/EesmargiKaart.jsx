// EesmargiKaart.jsx – eesmärgi kaart nimekirjas (bänner, ikoon, nimi, tähtaeg või liikmed, protsent, riba, kokkuvõte)
// või kompaktne rida Ülevaates
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { vormindaSumma } from "../arvutused/yldine";
import Banner from "./Banner";
import Ikoon from "./Ikoon";
import Edenemisriba from "./Edenemisriba";
import LiikmeMull from "./LiikmeMull";

function EesmargiKaart({ id, nimi, ikoon, varv, pilt, asetus, kogutud, sihtsumma, protsent, tahtaeg, staatus, liikmed, variant = "kaart" }) {
  const { t, i18n } = useTranslation();
  const yhine = liikmed.length > 0;

  // Tähtaeg: isiklikul "Tähtaeg juuni 2027", ühisel liikmete kõrval "1. mai 2027", tähtajata "Ilma tähtajata"
  let tahtaegTekst = t("eesmark.ilma_tahtajata");
  if (tahtaeg && yhine) {
    tahtaegTekst = new Date(tahtaeg).toLocaleDateString(i18n.language, { day: "numeric", month: "long", year: "numeric" });
  }
  if (tahtaeg && !yhine) {
    tahtaegTekst = t("eesmark.tahtaeg", { kuupaev: new Date(tahtaeg).toLocaleDateString(i18n.language, { month: "long", year: "numeric" }) });
  }

  // Kokkuvõte: "1 560 € / 3 000 € · ühine · veidi maas"
  const osad = [vormindaSumma(kogutud, i18n.language) + " / " + vormindaSumma(sihtsumma, i18n.language)];
  if (yhine) {
    osad.push(t("eesmark.yhine"));
  }
  if (staatus) {
    osad.push(t("eesmark.staatus_" + staatus));
  }

  // Rida (Ülevaade 1a): ikoon värvilises ruudus, nimi ja protsendi pill, tume riba, kokkuvõte
  if (variant === "rida") {
    return (
      <Link to={"/eesmargid/" + id} className={"eesmargi-rida id-" + varv}>
        <span className="eesmargi-rida-ikoon">
          <Ikoon tyyp="illustratsioon" nimi={ikoon} suurus={24} />
        </span>
        <span className="eesmargi-rida-sisu">
          <span className="eesmargi-rida-ylal">
            <span className="eesmargi-rida-nimi">{nimi}</span>
            <span className="eesmargi-pill">{Math.round(protsent)}%</span>
          </span>
          <Edenemisriba protsent={protsent} variant="tume" />
          <span className="eesmargi-kokkuvote">{osad.join(" · ")}</span>
        </span>
      </Link>
    )
  }

  return (
    <Link to={"/eesmargid/" + id} className={"eesmargi-kaart id-" + varv}>
      <Banner pilt={pilt} asetus={asetus} varv={varv} seeme={id} />

      <span className="eesmargi-sisu">
        {/* Ikoon, nimi, tähtaeg või liikmed, paremal protsent */}
        <span className="eesmargi-pais">
          <span className="eesmargi-ikoon">
            <Ikoon tyyp="illustratsioon" nimi={ikoon} suurus={26} />
          </span>
          <span className="eesmargi-tekst">
            <span className="eesmargi-nimi">{nimi}</span>
            <span className="eesmargi-tahtaeg">
              {yhine &&
                <span className="liikmed">
                  {liikmed.map(liige => <LiikmeMull key={liige.nimi} nimi={liige.nimi} varv={liige.varv} />)}
                </span>
              }
              {tahtaegTekst}
            </span>
          </span>
          <span className="eesmargi-protsent">{Math.round(protsent)}%</span>
        </span>

        <Edenemisriba protsent={protsent} hele />

        <span className="eesmargi-kokkuvote">{osad.join(" · ")}</span>

        {/* Jalus: link detailile (kogu kaart on link) */}
        <span className="eesmargi-jalus">
          {t("eesmark.vaata")}
          <Ikoon nimi="nool" suurus={16} />
        </span>
      </span>
    </Link>
  )
}

export default EesmargiKaart
