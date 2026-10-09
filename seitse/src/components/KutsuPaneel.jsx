// KutsuPaneel.jsx – liikmete kutsumine ühisele eesmärgile (disain 2l): AlumineLeht "Kutsu koguma" jagatava lingiga
// (kopeerimise nupp, kontaktide nupp) ja e-posti väljaga. Kontaktide nupp vahetab sisu kontaktide valikuks (2w, "Kutsu äpist", tagasi-nupuga).
// Backendi pole: kutse lisab inimesed eesmärgi "kutsutud" nimekirja, Teade + "Võta tagasi". Propsid avatud, sulge, eesmark
import { useContext, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../context/EelarveContext";
import { TeadeContext } from "../context/TeadeContext";
import { vabaVarv } from "../arvutused/eesmargid";
import { epostOnOige, nimekiri } from "../arvutused/yldine";
import AlumineLeht from "./AlumineLeht";
import KontaktiValik from "./KontaktiValik";
import Aken from "./Aken";
import Sisend from "./Sisend";
import VormiViga from "./VormiViga";
import { kerVeani } from "./kerVeani";
import Nupp from "./Nupp";
import Ikoon from "./Ikoon";

function KutsuPaneel({ avatud, sulge, eesmark }) {
  const { t } = useTranslation();
  const { kutsed, kasutaja, muudaEesmarki } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);

  // Kontaktide valik lahti või kinni; e-posti väli useRef abil
  const [kontaktidAvatud, setKontaktidAvatud] = useState(false);
  const epostRef = useRef();
  const [epostViga, setEpostViga] = useState("");

  const kutsutud = eesmark.kutsutud || [];

  // Kutse link: näidiskutse kood (näiteks "lissabon") või eesmärgi id; ekraanil ilma "http://" osata
  const kutse = kutsed.find(k => k.eesmark === eesmark.id);
  const tee = "/kutse/" + (kutse ? kutse.kood : eesmark.id);
  const link = window.location.origin + tee;

  // Paneel kinni: järgmisel avamisel jälle lingi vaade ja ilma veata
  function kinni() {
    setKontaktidAvatud(false);
    setEpostViga("");
    sulge();
  }

  // Kutsutud eesmärgile juurde, paneel sulgub, Teade + "Võta tagasi" (endine nimekiri tagasi)
  function lisaKutsutud(uued, nimed) {
    muudaEesmarki(eesmark.id, { kutsutud: kutsutud.concat(uued) });
    kinni();
    naitaTeadet(t("kutse.saadetud", { nimed: nimekiri(nimed, t("yldine.ja")) }), () => muudaEesmarki(eesmark.id, { kutsutud }));
  }

  // Link lõikelauale: navigator.clipboard.writeText annab Promise'i, Teade alles siis, kui kopeerimine õnnestus
  function kopeeri() {
    navigator.clipboard.writeText(link).then(
      () => naitaTeadet(t("kutse.kopeeritud")),
      () => naitaTeadet(t("kutse.kopeerimine_viga"))
    );
  }

  // E-posti kutse: kontroll, siis kutsutute hulka (mull järgmises vabas värvis)
  function saadaEpost(e) {
    e.preventDefault();
    kerVeani(e);
    setEpostViga("");

    const epost = epostRef.current.value.trim();
    if (epost === "") {
      setEpostViga(t("vead.epost_tyhi"));
      return;
    }
    if (!epostOnOige(epost)) {
      setEpostViga(t("vead.epost_vale"));
      return;
    }
    if (kutsutud.some(kutsutu => kutsutu.nimi === epost)) {
      setEpostViga(t("vead.juba_kutsutud"));
      return;
    }

    lisaKutsutud([{ nimi: epost, varv: vabaVarv([{ varv: kasutaja.varv }].concat(eesmark.liikmed, kutsutud)) }], [epost]);
  }

  // Kontaktidest valitud: kutsutute hulka täisnimega, teates eesnimed
  function kutsuKontaktid(kontaktid) {
    lisaKutsutud(
      kontaktid.map(kontakt => ({ nimi: kontakt.nimi, varv: kontakt.varv })),
      kontaktid.map(kontakt => kontakt.nimi.split(" ")[0])
    );
  }

  return (
    <AlumineLeht
      avatud={avatud}
      sulge={kinni}
      pealkiri={kontaktidAvatud ? t("kutse.apist") : t("kutse.kutsu_koguma")}
      tagasi={kontaktidAvatud ? () => setKontaktidAvatud(false) : undefined}
    >
      {/* Kontaktide valik (2w): liikmed ja juba kutsutud on lukus */}
      {avatud && kontaktidAvatud &&
        <KontaktiValik liikmed={eesmark.liikmed.map(liige => liige.nimi)} kutsutud={kutsutud.map(kutsutu => kutsutu.nimi)} kinnita={kutsuKontaktid} />
      }

      {/* Link, e-post, selgitus ja "Saada kutse" (2l) */}
      {avatud && !kontaktidAvatud &&
        <form className="kutsu-vorm" onSubmit={saadaEpost} noValidate>
          <Aken>
            <span className="sisend-silt">{t("kutse.jaga_linki")}</span>
            <div className="kutsu-link-rida">
              <span className="kutsu-link">
                <Ikoon nimi="link" suurus={18} />
                <span>{window.location.host + tee}</span>
              </span>
              <button type="button" className="kutsu-nupp kopeeri" aria-label={t("kutse.kopeeri")} onClick={kopeeri}>
                <Ikoon nimi="kopeeri" suurus={20} />
              </button>
              <button type="button" className="kutsu-nupp" aria-label={t("kutse.apist")} onClick={() => setKontaktidAvatud(true)}>
                <Ikoon nimi="kontaktid" suurus={20} />
              </button>
            </div>
          </Aken>

          <Aken>
            <Sisend ref={epostRef} silt={t("kutse.epostiga")} tyyp="email" klaviatuur="email" kohatait={t("kutse.epost_naide")} ikoon="ymbrik" viga={epostViga} kohustuslik />
          </Aken>

          <p className="kutsu-info">
            <span className="kutsu-info-ikoon id-mauve"><Ikoon nimi="silm" suurus={18} /></span>
            {t("kutse.info")}
          </p>

          <VormiViga viga={epostViga} />
          <Nupp variant="pohi" type="submit">{t("kutse.saada")}</Nupp>
        </form>
      }
    </AlumineLeht>
  )
}

export default KutsuPaneel
