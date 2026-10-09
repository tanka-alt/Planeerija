// TuluSuunamine.jsx – Tulude lehe suunamata lisatulu aken. Lisatulu on juba vabas rahas (lisatuluVabaRahas()), aken küsib,
// kas osa suunata eesmärgile: kui palju (40% või käsitsi "Muu") ja millisele (eesmärk, mis pole veel täis). Ülejäänu jääb vabaks rahaks.
// "Jätan vabaks rahaks" paneb akna kinni (tulu on otsustatud, järgmine suunamata tulu tuleb ette).
// tehing = suunatav tulu (uusim suunamata). Tulud.jsx annab key={tehing.id}, nii et järgmise tuluga algab aken algusest
import { useContext, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import { soovitatudSuunamine, SUUNA_OSA } from "../../arvutused/eelarve";
import { puudu } from "../../arvutused/eesmargid";
import { vormindaSumma, loeSumma, umarda } from "../../arvutused/yldine";
import Aken from "../../components/Aken";
import Sisend from "../../components/Sisend";
import Ikoon from "../../components/Ikoon";
import Nupp from "../../components/Nupp";
import { kerVeani } from "../../components/kerVeani";

function TuluSuunamine({ tehing }) {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const navigate = useNavigate();
  const { eesmargid, suunaTulu } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);

  // Kui palju suunata: "soovitus" (40%) või "muu" (summa kirjutatakse ise)
  const [valik, setValik] = useState("soovitus");
  const [viga, setViga] = useState("");
  const muuRef = useRef();
  const soovitus = soovitatudSuunamine(tehing.summa);

  // Suunatav summa: 40% või kirjutatud summa (> 0 ja mitte üle tulu summa); vea korral null
  function suunatavSumma() {
    if (valik === "soovitus") {
      return soovitus;
    }
    const kirjutatud = loeSumma(muuRef.current.value);
    if (kirjutatud === null || kirjutatud <= 0) {
      setViga(t("vead.summa_positiivne"));
      return null;
    }
    if (kirjutatud > tehing.summa) {
      setViga(t("tulud.liiga_suur", { summa: vormindaSumma(tehing.summa, keel) }));
      return null;
    }
    return kirjutatud;
  }

  // Suunamine eesmärgile → kinnituse leht (3d)
  function suuna(eesmark, e) {
    kerVeani(e);
    setViga("");
    const osa = suunatavSumma();
    if (osa === null) {
      return;
    }
    suunaTulu(tehing, eesmark.id, false, osa);
    navigate("/eelarve/suunatud/" + tehing.id);
    window.scrollTo(0, 0);
  }

  // "Jätan vabaks rahaks": kogu tulu jääb vabaks rahaks (suunatud, eesmärgita), aken kaob; teade ja "Võta tagasi"
  function jataVabaks() {
    suunaTulu(tehing, null, false);
    naitaTeadet(t("teade.vaba_rahale", { summa: vormindaSumma(tehing.summa, keel) }), () => suunaTulu(tehing, null, true));
  }

  // Eesmärgid, millele saab suunata (pole veel täis)
  const valikud = eesmargid.filter(eesmark => puudu(eesmark.sihtsumma, eesmark.kogutud) > 0);

  return (
    <Aken>
      <h2 className="tulud-suuna-pealkiri">{t("tulud.kuhu_suunata", { summa: vormindaSumma(tehing.summa, keel) })}</h2>
      <p className="vaike">{t("tulud.juba_vabas_rahas")}</p>

      {/* Kui palju: 40% lisatulust või "Muu" (summa käsitsi); ainult siis, kui on eesmärke, millele suunata */}
      {valikud.length > 0 &&
        <div className="tulud-suuna-osa">
          <span className="kanne-silt">{t("tulud.kui_palju")}</span>
          <div className="kanne-kiirvalikud">
            <button type="button" className={valik === "soovitus" ? "kanne-kiirvalik valitud" : "kanne-kiirvalik"} aria-pressed={valik === "soovitus"} onClick={() => { setValik("soovitus"); setViga(""); }}>
              <span className="kanne-kiirvalik-summa">{vormindaSumma(soovitus, keel)}</span>
              <span className="kanne-kiirvalik-silt">{SUUNA_OSA * 100 + "%"}</span>
            </button>
            <button type="button" className={valik === "muu" ? "kanne-kiirvalik valitud" : "kanne-kiirvalik"} aria-pressed={valik === "muu"} onClick={() => setValik("muu")}>
              <span className="kanne-kiirvalik-summa">{t("tulud.muu")}</span>
              <span className="kanne-kiirvalik-silt">{t("tulud.sisesta_ise")}</span>
            </button>
          </div>
          {valik === "muu" && <Sisend ref={muuRef} silt={t("vorm.summa")} klaviatuur="decimal" kohatait="0,00" lopp="€" viga={viga} kohustuslik />}
          <p className="vaike">
            {valik === "soovitus"
              ? t("tulud.ylejaanu_summa", { summa: vormindaSumma(umarda(tehing.summa - soovitus), keel) })
              : t("tulud.ylejaanu")}
          </p>
        </div>
      }

      {/* Millisele eesmärgile (need, mis pole veel täis) */}
      {valikud.length > 0 &&
        <div className="tulud-suuna-valikud">
          {valikud.map(eesmark =>
            <button key={eesmark.id} type="button" className="tulud-suuna-valik" onClick={e => suuna(eesmark, e)}>
              <span className={"tulud-suuna-ikoon id-" + eesmark.varv}><Ikoon tyyp="illustratsioon" nimi={eesmark.ikoon} suurus={16} /></span>
              <span className="tulud-suuna-nimi">{eesmark.nimi}</span>
            </button>
          )}
        </div>
      }
      <Nupp variant="tekst" onClick={jataVabaks}>{t("tulud.jatan_vabaks")}</Nupp>
    </Aken>
  )
}

export default TuluSuunamine
