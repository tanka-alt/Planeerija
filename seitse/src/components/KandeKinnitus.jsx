// KandeKinnitus.jsx – raha eesmärgile liikumise kinnitus (disain 3d): sulgemisnupp, täpiring eesmärgi värvis ja ikooniga
// (täitub üks kord eesmärgi uue protsendini, siis kera hingab), „180 € liikus eesmärgile …“, uus seis ja nupud.
// Kasutavad lisatulu suunamine (Suunatud.jsx) ja kanne eesmärgile (Kantud.jsx).
// Propsid: eesmark, summa, tagasiSilt ja tagasi() (põhinupp ja sulgemine), votaTagasi()
import { useTranslation } from "react-i18next";
import { protsent, vormindaSumma } from "../arvutused/yldine";
import Taepiring from "./Taepiring";
import Edenemisriba from "./Edenemisriba";
import Nupp from "./Nupp";
import Ikoon from "./Ikoon";

function KandeKinnitus({ eesmark, summa, tagasiSilt, tagasi, votaTagasi }) {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const kohal = Math.round(protsent(eesmark.kogutud, eesmark.sihtsumma));

  return (
    <div className="leht suunatud">
      <div className="suunatud-pais">
        <Nupp variant="ikoon" silt={t("yldine.sulge")} onClick={tagasi}><Ikoon nimi="sulge" suurus={18} /></Nupp>
      </div>

      {/* Täpiring: eesmärgi ikoon ja täituvus pärast seda kannet */}
      <div className="suunatud-keskel" role="status">
        <Taepiring suurus={200} varv={eesmark.varv} ikoon={eesmark.ikoon} ring="protsent" taidetud={kohal / 100} />
        <h1>{t("tulud.liikus", { summa: vormindaSumma(summa, keel), eesmark: eesmark.nimi })}</h1>
      </div>

      {/* Uus seis */}
      <section className={"aken suunatud-seis id-" + eesmark.varv}>
        <div className="suunatud-seis-rida">
          <span>{t("tulud.nyyd_kohal", { protsent: kohal })}</span>
          <span>{kohal}%</span>
        </div>
        <Edenemisriba protsent={kohal} variant="tume" />
        <p className="vaike">{vormindaSumma(eesmark.kogutud, keel) + " / " + vormindaSumma(eesmark.sihtsumma, keel)}</p>
      </section>

      <div className="suunatud-nupud">
        <Nupp variant="pohi" onClick={tagasi}>{tagasiSilt}</Nupp>
        <Nupp variant="teisene" onClick={votaTagasi}><Ikoon nimi="vota_tagasi" suurus={18} />{t("teade.vota_tagasi")}</Nupp>
      </div>
    </div>
  )
}

export default KandeKinnitus
