// KutsutuVorm.jsx – kutsutu lisamine eesmärgi vormis (disain 2k "+"), pannakse AlumineLehe sisse ainult avatud ajal:
// valges aknas Nimi ja E-post, "Lisa"; all tekstinupp "Vali kontaktidest" (sama paneel vahetub kontaktide valikuks, 2w).
// kutsutud = juba kutsutud (sama e-posti teist korda lisada ei saa); lisa({ nimi, epost }); kontaktidest = funktsioon
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { epostOnOige } from "../arvutused/yldine";
import Aken from "./Aken";
import Sisend from "./Sisend";
import VormiViga from "./VormiViga";
import { kerVeani } from "./kerVeani";
import Nupp from "./Nupp";
import Ikoon from "./Ikoon";

function KutsutuVorm({ kutsutud, lisa, kontaktidest }) {
  const { t } = useTranslation();
  const nimiRef = useRef();
  const epostRef = useRef();
  const [nimiViga, setNimiViga] = useState("");
  const [epostViga, setEpostViga] = useState("");

  // Kontrollib välju ja annab kutsutu vormile (vorm ise saadab kutse, kui eesmärk on loodud)
  function kinnita(e) {
    e.preventDefault();
    kerVeani(e);
    setNimiViga("");
    setEpostViga("");

    const nimi = nimiRef.current.value.trim();
    const epost = epostRef.current.value.trim();
    if (nimi === "") {
      setNimiViga(t("vead.nimi_tyhi"));
      return;
    }
    if (epost === "") {
      setEpostViga(t("vead.epost_tyhi"));
      return;
    }
    if (!epostOnOige(epost)) {
      setEpostViga(t("vead.epost_vale"));
      return;
    }
    if (kutsutud.some(kutsutu => kutsutu.epost === epost)) {
      setEpostViga(t("vead.juba_kutsutud"));
      return;
    }

    lisa({ nimi, epost });
  }

  return (
    <form className="kutsutu-vorm" onSubmit={kinnita} noValidate>
      <Aken>
        <Sisend ref={nimiRef} silt={t("vorm.nimi")} kohatait={t("eesmargivorm.kutsutu_nimi_naide")} viga={nimiViga} kohustuslik />
        <Sisend ref={epostRef} silt={t("eesmargivorm.epost")} tyyp="email" klaviatuur="email" ikoon="ymbrik" kohatait={t("kutse.epost_naide")} viga={epostViga} kohustuslik />
      </Aken>
      <VormiViga viga={nimiViga || epostViga} />
      <Nupp variant="pohi" type="submit">{t("eesmargivorm.lisa_kutsutu")}</Nupp>
      <Nupp variant="tekst" onClick={kontaktidest}><Ikoon nimi="kontaktid" suurus={18} />{t("eesmargivorm.vali_kontaktidest")}</Nupp>
    </form>
  )
}

export default KutsutuVorm
