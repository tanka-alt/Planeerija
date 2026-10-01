// Konto.jsx – profiil ja seaded (disain 2u): pilt, nimi ja e-post, keele valik, kategooriad, püsikulud, logi välja; ülejäänud read on "Tulekul" (etapp 3)
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { pysikuludKokku } from "../../arvutused/eelarve";
import { vormindaSumma } from "../../arvutused/yldine";
import Pais from "../../components/Pais";
import Nupp from "../../components/Nupp";
import Silt from "../../components/Silt";
import Ikoon from "../../components/Ikoon";
import NimekirjaRida from "../../components/NimekirjaRida";
import AlumineLeht from "../../components/AlumineLeht";
import KinnitusDialoog from "../../components/KinnitusDialoog";

// Keeled, mida saab valida (nimi alati oma keeles)
const keeled = [
  { kood: "et", nimi: "Eesti" },
  { kood: "en", nimi: "English" }
];

function Konto() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { kasutaja, kategooriad, pysikulud, logiValja } = useContext(EelarveContext);

  // Keele valiku paneel ja väljalogimise kinnitus
  const [keelAvatud, setKeelAvatud] = useState(false);
  const [valjaAvatud, setValjaAvatud] = useState(false);

  const praeguneKeel = keeled.find(keel => keel.kood === i18n.language) || keeled[0];

  // Vahetab kogu äpi keele kohe ja jätab valiku meelde (i18n.js loeb selle käivitamisel)
  function valiKeel(kood) {
    i18n.changeLanguage(kood);
    localStorage.setItem("keel", kood);
    setKeelAvatud(false);
  }

  // Logib välja ja viib sisselogimise lehele
  function logiValjaJaSuuna() {
    logiValja();
    navigate("/sisselogimine");
  }

  // Rida, mis tuleb etapis 3: ainult nimi ja silt "Tulekul"
  function tulekul(ikoon, nimi, alltekst) {
    return (
      <NimekirjaRida ikoon={ikoon} nimi={nimi} alltekst={alltekst}>
        <Silt variant="tulekul">{t("yldine.tulekul")}</Silt>
      </NimekirjaRida>
    )
  }

  return (
    <div className="leht konto">
      <Pais
        pealkiri={t("konto.pealkiri")}
        parem={<Nupp variant="ikoon" silt={t("yldine.menyy")}><Ikoon nimi="menyy" suurus={20} /></Nupp>}
      />

      {/* Profiil: bänner, pilt, nimi ja e-post; muutmise nupud tulevad etapis 3 */}
      <section className="konto-profiil">
        <div className="konto-banner">
          <img src="/pildid/ulevaade-banner.jpg" alt="" />
          <span className="konto-muuda"><Nupp variant="ikoon" silt={t("konto.muuda_bannerit")} keelatud><Ikoon nimi="pliiats" suurus={16} /></Nupp></span>
        </div>
        <div className="konto-pilt">
          {kasutaja.pilt
            ? <img src={"/pildid/" + kasutaja.pilt} alt="" />
            : <span className={"konto-taht id-" + kasutaja.varv} aria-hidden="true">{kasutaja.nimi.slice(0, 1)}</span>
          }
          <span className="konto-muuda"><Nupp variant="ikoon" silt={t("konto.muuda_pilti")} keelatud><Ikoon nimi="pliiats" suurus={16} /></Nupp></span>
        </div>
        <h2>{kasutaja.nimi}</h2>
        <p className="konto-epost">{kasutaja.epost}</p>
      </section>

      <h3 className="konto-ruhm">{t("konto.ruhm_konto")}</h3>
      <div className="konto-read">
        {tulekul("konto", t("konto.profiil"))}
        {tulekul("lukk", t("konto.turvalisus"))}
      </div>

      <h3 className="konto-ruhm">{t("konto.ruhm_vahendid")}</h3>
      <div className="konto-read">
        {tulekul("kaart", t("konto.kontod"))}
        <NimekirjaRida ikoon="silt" nimi={t("konto.kategooriad")} nool to="/kategooriad">
          <span className="konto-vaartus">{kategooriad.length}</span>
        </NimekirjaRida>
        <NimekirjaRida ikoon="tellimused" nimi={t("konto.pysikulud")} nool to="/pysikulud">
          <span className="konto-vaartus">{vormindaSumma(pysikuludKokku(pysikulud), i18n.language)}</span>
        </NimekirjaRida>
        {tulekul("raha", t("konto.sissetulek"))}
        {tulekul("kasutajad", t("konto.jagamine"))}
      </div>

      {/* Rakendus: keel töötab, privaatsusrežiim ja teavitused tulevad etapis 3 */}
      <h3 className="konto-ruhm">{t("konto.ruhm_rakendus")}</h3>
      <div className="konto-read">
        {tulekul("silm_kinni", t("konto.privaatsusreziim"), t("konto.peidab_summad"))}
        <NimekirjaRida ikoon="gloobus" nimi={t("konto.keel")} nool onClick={() => setKeelAvatud(true)}>
          <span className="konto-vaartus">{praeguneKeel.nimi}</span>
        </NimekirjaRida>
        {tulekul("kell", t("konto.teavitused"))}
      </div>

      <h3 className="konto-ruhm">{t("konto.ruhm_satted")}</h3>
      <div className="konto-read">
        {tulekul("kilp_linnuke", t("konto.privaatsus"))}
        {tulekul("lae_alla", t("konto.ekspordi"))}
      </div>

      <div className="konto-read">
        <NimekirjaRida ikoon="logi_valja" nimi={t("yldine.logi_valja")} onClick={() => setValjaAvatud(true)} />
      </div>

      {/* Keele valik: valitud keel linnukesega */}
      <AlumineLeht avatud={keelAvatud} sulge={() => setKeelAvatud(false)} pealkiri={t("konto.keel")}>
        <div className="konto-read">
          {keeled.map(keel =>
            <button
              key={keel.kood}
              type="button"
              lang={keel.kood}
              className="konto-keel"
              aria-pressed={keel.kood === praeguneKeel.kood}
              onClick={() => valiKeel(keel.kood)}
            >
              {keel.nimi}
              {keel.kood === praeguneKeel.kood && <Ikoon nimi="linnuke" suurus={18} />}
            </button>
          )}
        </div>
      </AlumineLeht>

      {/* Väljalogimise kinnitus (4a) */}
      <KinnitusDialoog
        avatud={valjaAvatud}
        sulge={() => setValjaAvatud(false)}
        pealkiri={t("konto.valja_pealkiri")}
        tekst={t("konto.valja_tekst")}
        kinnitaSilt={t("yldine.logi_valja")}
        kinnita={logiValjaJaSuuna}
      />
    </div>
  )
}

export default Konto
