// Kutse.jsx – kutse vastuvõtmine (disain 2m, kutsutu vaade) ja liitumise kinnitus (4c), aadress /kutse/:kood.
// Backendi pole: kood on näidiskutse (/kutse/lissabon = Sandra vaade) või ühise eesmärgi id (kutsutu on uus inimene).
// "Liitu" näitab kinnitust, andmed ei muutu: liitumine toimuks kutsutu kontol (vt HILJEM.md)
import { useContext, useState } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { kutseOsa, muudetudPanus } from "../../arvutused/eesmargid";
import { protsent, vormindaSumma } from "../../arvutused/yldine";
import Aken from "../../components/Aken";
import Banner from "../../components/Banner";
import { pildiAadress } from "../../components/pildiAadress";
import Edenemisriba from "../../components/Edenemisriba";
import FookusAken from "../../components/FookusAken";
import Taepiring from "../../components/Taepiring";
import TuhiOlek from "../../components/TuhiOlek";
import Nupp from "../../components/Nupp";
import Ikoon from "../../components/Ikoon";

function Kutse() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const { kood } = useParams();
  const { tana, kasutaja, eesmargid, kutsed } = useContext(EelarveContext);

  // Kutse ja eesmärk: näidiskutse koodi järgi, muidu eesmärgi id järgi (kutsuda saab ka isiklikule eesmärgile, siis on kutsuja teine liige)
  const kutse = kutsed.find(k => k.kood === kood);
  const eesmark = eesmargid.find(e => kutse ? e.id === kutse.eesmark : String(e.id) === kood);
  const kutsuja = kasutaja.nimi.split(" ")[0];

  // Kutsutu osa ja kuine panus (arvutused/eesmargid.js); panust saab − / + nuppudega muuta
  const arvutus = eesmark ? kutseOsa(eesmark, tana, kutse ? kutse.kutsutu : null, kutsuja) : null;
  // Tähtajata eesmärgil (kuus 0) algab panus 10 eurost, nagu nuppude miinimum
  const [panus, setPanus] = useState(arvutus ? Math.max(arvutus.kuus, 10) : 0);
  const [liitunud, setLiitunud] = useState(false);

  // Sulgemine: X üleval viib avalehele
  const sulge = (
    <div className="kutse-pais">
      <Nupp variant="ikoon" silt={t("yldine.sulge")} to="/"><Ikoon nimi="sulge" suurus={18} /></Nupp>
    </div>
  );

  // Vale kood
  if (!eesmark) {
    return (
      <div className="leht kutse">
        {sulge}
        <TuhiOlek ikoon="viga" ring="tyhi" pealkiri={t("kutse.ei_leitud")} tekst={t("kutse.ei_leitud_tekst")} />
        <Nupp variant="teisene" to="/">{t("kutse.avalehele")}</Nupp>
      </div>
    )
  }

  // Kutsuja on eesmärgi looja (kasutaja); tähtaeg "1. mai 2027"
  let tahtaegTekst = t("eesmark.ilma_tahtajata");
  if (eesmark.tahtaeg) {
    tahtaegTekst = new Date(eesmark.tahtaeg).toLocaleDateString(keel, { day: "numeric", month: "long", year: "numeric" });
  }
  const kohal = Math.round(protsent(eesmark.kogutud, eesmark.sihtsumma));

  // Liitumine: kinnituse vaade lehe algusest
  function liitu() {
    setLiitunud(true);
    window.scrollTo(0, 0);
  }

  // Liitumise kinnitus (4c): kera eesmärgi värvis ja ikooniga; nurgas kasvab sisse roheline nupuke ja sinna joonistub linnuke
  if (liitunud) {
    return (
      <div className="leht kutse">
        {sulge}
        <div className="kutse-kinnitus" role="status">
          <Taepiring suurus={128} varv={eesmark.varv} ikoon={eesmark.ikoon} ring="puudub" marge="linnuke" />
          <h1>{t("kutse.liitusid", { nimi: eesmark.nimi })}</h1>
          <p>{t("kutse.lisati", { summa: vormindaSumma(panus, keel) })}</p>
        </div>
        <div className="kutse-nupud">
          <Nupp variant="pohi" to={"/eesmargid/" + eesmark.id}>{t("kutse.vaata")}</Nupp>
        </div>
      </div>
    )
  }

  return (
    <div className="leht kutse">
      {sulge}

      {/* Bänner ja kutsuja silt */}
      <div className="kutse-banner">
        <Banner pilt={eesmark.pilt} varv={eesmark.varv} seeme={eesmark.ikoon} />
        <span className="kutse-kutsuja">
          {kasutaja.pilt && <img src={pildiAadress(kasutaja.pilt)} alt="" />}
          {t("kutse.kutsus", { nimi: kutsuja })}
        </span>
      </div>

      <h1 className="kutse-nimi">{eesmark.nimi}</h1>

      {/* Seis: kogutud / siht, protsent, riba, tähtaeg ja liikmed */}
      <Aken>
        <div className="kutse-seis">
          <span>{vormindaSumma(eesmark.kogutud, keel) + " / " + vormindaSumma(eesmark.sihtsumma, keel)}</span>
          <span>{kohal}%</span>
        </div>
        <Edenemisriba protsent={kohal} variant="tume" />
        <div className="kutse-ruudud">
          <div className="kutse-ruut">
            <span className="kutse-ruut-silt">{t("kutse.tahtaeg")}</span>
            <span>{tahtaegTekst}</span>
          </div>
          <div className="kutse-ruut">
            <span className="kutse-ruut-silt">{t("kutse.liikmed")}</span>
            <span>{arvutus.teised.concat(t("kutse.sina")).join(", ")}</span>
          </div>
        </div>
      </Aken>

      {/* Sinu osa ja kuine panus (− / +, samm 10 €) */}
      <FookusAken seeme={eesmark.id}>
        <div className="kutse-osa">
          <p className="fookus-silt">{t("kutse.sinu_osa")}</p>
          <p className="kutse-osa-summa">{vormindaSumma(arvutus.osa, keel)}</p>
          {arvutus.kuus > 0 && <p>{t("kutse.ehk", { summa: vormindaSumma(arvutus.kuus, keel) })}</p>}
        </div>
        <div className="kutse-samm">
          <button type="button" className="kutse-samm-nupp id-roosa" aria-label={t("kutse.vahem")} onClick={() => setPanus(muudetudPanus(panus, -10, arvutus.osa))}>
            <Ikoon nimi="miinus" suurus={18} />
          </button>
          <p className="kutse-samm-keskel" aria-live="polite">
            <span className="kutse-samm-summa">{t("yldine.kuus", { summa: vormindaSumma(panus, keel) })}</span>
            <span className="kutse-samm-silt">{t("kutse.saad_muuta")}</span>
          </p>
          <button type="button" className="kutse-samm-nupp id-roosa" aria-label={t("kutse.rohkem")} onClick={() => setPanus(muudetudPanus(panus, 10, arvutus.osa))}>
            <Ikoon nimi="pluss" suurus={18} />
          </button>
        </div>
      </FookusAken>

      <p className="kutse-info">
        <Ikoon nimi="info" suurus={16} />
        {t("kutse.info_eelarve", { nimi: kutsuja })}
      </p>

      <div className="kutse-nupud">
        <Nupp variant="pohi" onClick={liitu}>{t("kutse.liitu")}</Nupp>
        <Nupp variant="tekst" to="/">{t("kutse.mitte_praegu")}</Nupp>
      </div>
    </div>
  )
}

export default Kutse
