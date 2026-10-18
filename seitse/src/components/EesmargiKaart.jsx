// EesmargiKaart.jsx – eesmärgi kaart nimekirjas (bänner, ikoon, nimi, tähtaeg või liikmed, protsent, riba, kokkuvõte)
// või kompaktne rida. Kaardil on kokkuvõtte kõrval "+" (kandmise paneel) ja nool (detaili leht), kogu kaart viib detailile.
// Rida: ilma "kanna" propsita on kogu rida link detailile (Ülevaade); "kanna" funktsiooniga on real "+" ja nool
// (kandmise paneeli nimekiri: "+" ja kogu rida vahetavad sama paneeli sisu, nool viib detailile).
// Peatatud eesmärk (peatatudKuni, R7): hall riba ja protsent, kaardil silt pausi ikooniga "Peatatud kuni 23.12.2026"
import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { vormindaSumma, vormindaKuupaev } from "../arvutused/yldine";
import { onYhine } from "../arvutused/eesmargid";
import Banner from "./Banner";
import Ikoon from "./Ikoon";
import Edenemisriba from "./Edenemisriba";
import LiikmeMull from "./LiikmeMull";
import Silt from "./Silt";
import AlumineLeht from "./AlumineLeht";
import EesmargiPopup from "./EesmargiPopup";

// kutseid = ootel kutsete arv (kaardil silt "2 kutset ootel"); peatatudKuni = kuupäev, kui sissemaksed on praegu peatatud, muidu null
function EesmargiKaart({ id, nimi, ikoon, varv, pilt, asetus, kogutud, sihtsumma, protsent, tahtaeg, staatus, liikmed, kutseid, peatatudKuni, variant = "kaart", kanna }) {
  const { t, i18n } = useTranslation();
  const yhine = onYhine({ liikmed });
  const klass = "id-" + varv + (peatatudKuni ? " peatatud" : "");

  // Kaardi enda kandmise paneel avatud või kinni
  const [kanneAvatud, setKanneAvatud] = useState(false);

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

  // Kokkuvõte ja paremal kaks väikest ümarat nuppu: "+" kandmiseks, nool viib detailile
  const kokkuvote = (
    <span className="eesmargi-kokkuvote-rida">
      <span className="eesmargi-kokkuvote">{osad.join(" · ")}</span>
      <span className="eesmargi-nupud">
        <button type="button" className="eesmargi-nupp eesmargi-kanna" aria-label={t("eesmark.kanna") + " " + nimi} onClick={kanna || (() => setKanneAvatud(true))}>
          <span className="eesmargi-nupp-ring"><Ikoon nimi="pluss" suurus={16} /></span>
        </button>
        <Link to={"/eesmargid/" + id} className="eesmargi-nupp eesmargi-link" aria-label={t("eesmark.vaata") + " " + nimi}>
          <span className="eesmargi-nupp-ring"><Ikoon nimi="nool" suurus={16} /></span>
        </Link>
      </span>
    </span>
  );

  // Rida: ikoon värvilises ruudus, nimi ja protsendi pill, tume riba, kokkuvõte
  if (variant === "rida") {
    const sisu = (
      <>
        <span className="eesmargi-rida-ikoon">
          <Ikoon tyyp="illustratsioon" nimi={ikoon} suurus={24} />
        </span>
        <span className="eesmargi-rida-sisu">
          <span className="eesmargi-rida-ylal">
            <span className="eesmargi-rida-nimi">{nimi}</span>
            <span className="eesmargi-pill">
              {peatatudKuni && <Ikoon nimi="paus" suurus={12} />}
              {Math.round(protsent)}%
            </span>
          </span>
          <Edenemisriba protsent={protsent} variant="tume" />
          {kanna ? kokkuvote : <span className="eesmargi-kokkuvote">{osad.join(" · ")}</span>}
        </span>
      </>
    );

    // Kandmise paneeli nimekirjas: nupud "+" ja nool; "+" katab CSS-iga (::after) kogu rea, nii on kogu rida klikitav
    if (kanna) {
      return <div className={"eesmargi-rida valik " + klass}>{sisu}</div>
    }

    // Ülevaates: kogu rida on link detailile
    return <Link to={"/eesmargid/" + id} className={"eesmargi-rida " + klass}>{sisu}</Link>
  }

  // Kaart: noolelink katab CSS-iga (::after) kogu kaardi, nii on kogu kaart klikitav ja "+" nupp pole lingi sees
  return (
    <article className={"eesmargi-kaart " + klass}>
      <Banner pilt={pilt} asetus={asetus} varv={varv} seeme={ikoon} />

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
            {kutseid > 0 && <Silt variant="hall" ikoon="aeg">{t("eesmark.kutset_ootel", { count: kutseid })}</Silt>}
            {peatatudKuni && <Silt variant="hall" ikoon="paus">{t("eesmark.peatatud_kuni", { kuupaev: vormindaKuupaev(peatatudKuni, i18n.language) })}</Silt>}
          </span>
          <span className="eesmargi-protsent">{Math.round(protsent)}%</span>
        </span>

        <Edenemisriba protsent={protsent} variant="tume" />

        {kokkuvote}
      </span>

      {/* Kandmise paneel: sisu on olemas ainult avatud ajal, et väljad oleksid igal avamisel algseisus */}
      <AlumineLeht avatud={kanneAvatud} sulge={() => setKanneAvatud(false)} pealkiri={t("eesmark.kanna")}>
        {kanneAvatud && <EesmargiPopup eesmarkId={id} sulge={() => setKanneAvatud(false)} />}
      </AlumineLeht>
    </article>
  )
}

export default EesmargiKaart
