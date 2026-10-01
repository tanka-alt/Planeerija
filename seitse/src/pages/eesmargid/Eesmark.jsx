// Eesmark.jsx – ühe eesmärgi detailvaade: bänner, nimi ja sildid, kogutud summa, liikmed, soovituslik sissemakse; menüü ja kandmine
import { useContext, useState } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { kuidTahtajani, vajalikSissemakse, plaanitudKokku, eesmargiStaatus, vahepunkt, puudu, liikmeOsa } from "../../arvutused/eesmargid";
import { protsent, vormindaSumma } from "../../arvutused/yldine";
import Pais from "../../components/Pais";
import Aken from "../../components/Aken";
import Nupp from "../../components/Nupp";
import VihjeRida from "../../components/VihjeRida";
import Silt from "../../components/Silt";
import Ikoon from "../../components/Ikoon";
import Banner from "../../components/Banner";
import FookusAken from "../../components/FookusAken";
import Edenemisriba from "../../components/Edenemisriba";
import NimekirjaRida from "../../components/NimekirjaRida";
import AlumineLeht from "../../components/AlumineLeht";
import TuhiOlek from "../../components/TuhiOlek";
import EesmargiPopup from "../../components/EesmargiPopup";

function Eesmark() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const { id } = useParams();
  const { tana, kasutaja, eesmargid, aktiivsedSoovitused } = useContext(EelarveContext);

  // Menüü ja kandmise paneel avatud või kinni
  const [menyyAvatud, setMenyyAvatud] = useState(false);
  const [kanneAvatud, setKanneAvatud] = useState(false);

  // Eesmärk aadressist (id on aadressis tekst, andmetes number)
  const eesmark = eesmargid.find(e => String(e.id) === id);

  // Vale aadress: sellist eesmärki pole
  if (!eesmark) {
    return (
      <div className="leht">
        <Pais pealkiri={t("eesmark.pealkiri")} />
        <TuhiOlek ikoon="viga" pealkiri={t("eesmark.ei_leitud")} tekst={t("eesmark.ei_leitud_tekst")} />
        <Nupp variant="teisene" to="/eesmargid">{t("eesmark.tagasi_eesmarkidesse")}</Nupp>
      </div>
    )
  }

  // Eesmärgi numbrid (kõik arvutused failist arvutused/eesmargid.js)
  const yhine = eesmark.liikmed.length > 0;
  const kandja = kasutaja.nimi.split(" ")[0];
  const kuid = kuidTahtajani(tana, eesmark.tahtaeg);
  const vajalik = vajalikSissemakse(eesmark.sihtsumma, eesmark.kogutud, kuid);
  const puuduSumma = puudu(eesmark.sihtsumma, eesmark.kogutud);
  const staatus = eesmargiStaatus(eesmark, tana);
  const { veerandeid, jargmine } = vahepunkt(eesmark.sihtsumma, eesmark.kogutud);

  // Tähtaeg: ühisel "1. mai 2027", isiklikul "juuni 2027"; tähtaja kuu kujul "juuniks" / "1. maiks"
  const tahtaeg = eesmark.tahtaeg ? new Date(eesmark.tahtaeg) : null;
  let tahtaegTekst = t("eesmark.ilma_tahtajata");
  let kuuks = "";
  if (tahtaeg) {
    tahtaegTekst = t("eesmark.tahtaeg", { kuupaev: tahtaeg.toLocaleDateString(keel, yhine ? { day: "numeric", month: "long", year: "numeric" } : { month: "long", year: "numeric" }) });
    kuuks = t("kuuks." + (tahtaeg.getMonth() + 1));
  }

  // Fookusakna all: graafikust maas olles staatus, muidu järgmine vahepunkt
  let fookusTekst = t("eesmark.vahepunkt_" + veerandeid, { summa: vormindaSumma(jargmine, keel) });
  if (staatus === "veidi_maas" || staatus === "maas") {
    fookusTekst = t("eesmark.staatus_tekst_" + staatus, { count: kuid });
  }

  // Soovitusliku sissemakse kaks ruutu ja tekst: ühine, isiklik tähtajaga või tähtajata
  let ruudud = [
    { silt: t("eesmark.plaanis"), summa: plaanitudKokku(eesmark) },
    { silt: t("eesmark.puudu"), summa: puuduSumma }
  ];
  let soovitusTekst = t("eesmark.tahtajata_tekst", { puudu: vormindaSumma(puuduSumma, keel) });
  if (tahtaeg && yhine) {
    ruudud = [
      { silt: t("eesmark.kokku_kuus"), summa: vajalik },
      { silt: t("eesmark.igayhelt"), summa: liikmeOsa(vajalik, eesmark.liikmed.length) }
    ];
    soovitusTekst = t("eesmark.yhine_tekst", { puudu: vormindaSumma(puuduSumma, keel), kuid, paev: tahtaeg.getDate(), kuuks });
  }
  if (tahtaeg && !yhine) {
    ruudud = [
      { silt: t("eesmark.vaja_kuus"), summa: vajalik },
      { silt: t("eesmark.plaanis"), summa: plaanitudKokku(eesmark) }
    ];
    soovitusTekst = t("eesmark.isiklik_tekst", { puudu: vormindaSumma(puuduSumma, keel), kuuks: kuuks.charAt(0).toUpperCase() + kuuks.slice(1), summa: vormindaSumma(vajalik, keel) });
  }
  if (puuduSumma === 0) {
    soovitusTekst = t("eesmark.vahepunkt_4");
  }

  // Menüüst kandmisele: menüü sulgub, kandmise paneel avaneb
  function avaKanne() {
    setMenyyAvatud(false);
    setKanneAvatud(true);
  }

  return (
    <div className="leht eesmark">
      <Pais
        pealkiri={t("eesmark.pealkiri")}
        parem={<Nupp variant="ikoon" silt={t("yldine.menyy")} onClick={() => setMenyyAvatud(true)}><Ikoon nimi="menyy" suurus={20} /></Nupp>}
      />

      <Banner pilt={eesmark.pilt} varv={eesmark.varv} seeme={eesmark.id} />

      {/* Nimi ja sildid: isiklik või ühine (eesmärgi värvis), tähtaeg */}
      <div className="eesmark-pealkiri">
        <h2 className="eesmark-nimi">{eesmark.nimi}</h2>
        <div className={"eesmark-sildid id-" + eesmark.varv}>
          <span className="eesmark-silt varviline">
            {yhine ? t("eesmark.yhine_liikmeid", { count: eesmark.liikmed.length }) : t("eesmark.isiklik")}
          </span>
          <span className="eesmark-silt">{tahtaegTekst}</span>
        </div>
      </div>

      {/* Kogutud summa, protsent, riba vahepunktidega */}
      <FookusAken seeme={eesmark.id}>
        <div className="fookus-rida">
          <div>
            <p className="fookus-silt">{yhine ? t("eesmark.koos_kogutud") : t("eesmark.kogutud")}</p>
            <p className="summa-l">{vormindaSumma(eesmark.kogutud, keel)}</p>
          </div>
          <p className="fookus-protsent">{Math.round(protsent(eesmark.kogutud, eesmark.sihtsumma))}%</p>
        </div>
        <Edenemisriba protsent={protsent(eesmark.kogutud, eesmark.sihtsumma)} variant="valge" vahepunktid />
        <p className="fookus-vaike">{fookusTekst}</p>
      </FookusAken>

      {/* Ühisel eesmärgil: kes kui palju pani (riba = osa kogutud summast). Kutsumine tuleb etapis 2 */}
      {yhine &&
        <Aken
          pealkiri={t("eesmark.kes_pani")}
          tegevus={<Nupp variant="tekst" keelatud><Ikoon nimi="pluss" suurus={16} />{t("eesmark.kutsu")}</Nupp>}
          sakk
        >
          {eesmark.liikmed.map(liige =>
            <div key={liige.nimi} className={"liikme-rida id-" + liige.varv}>
              <span className="liikme-pilt">
                {liige.nimi === kandja ? <img src={"/pildid/" + kasutaja.pilt} alt="" /> : liige.nimi.charAt(0)}
              </span>
              <div className="liikme-rida-sisu">
                <div className="liikme-rida-ylal">
                  <span>{liige.nimi === kandja ? t("eesmark.sina", { nimi: liige.nimi }) : liige.nimi}</span>
                  <span>{vormindaSumma(liige.panus, keel)}</span>
                </div>
                <Edenemisriba protsent={protsent(liige.panus, eesmark.kogutud)} />
              </div>
            </div>
          )}
          <p className="vaike">{t("eesmark.riba_selgitus", { summa: vormindaSumma(eesmark.kogutud, keel) })}</p>
        </Aken>
      }

      {/* Soovituslik sissemakse: kaks ruutu, selgitus, assistendi vihje (kui R3 soovitus on aktiivne) ja kandmise nupp */}
      <Aken pealkiri={t("eesmark.soovituslik")}>
        <div className="eesmark-ruudud">
          {ruudud.map(ruut =>
            <div key={ruut.silt} className="eesmark-ruut">
              <span className="vaike">{ruut.silt}</span>
              <span className="eesmark-ruut-summa">{vormindaSumma(ruut.summa, keel)}</span>
            </div>
          )}
        </div>
        <p className="eesmark-selgitus">{soovitusTekst}</p>
        {aktiivsedSoovitused.some(soovitus => soovitus.id === "r3-" + eesmark.id) && <VihjeRida soovitus={"r3-" + eesmark.id} />}
        <Nupp variant="pohi" onClick={() => setKanneAvatud(true)}>{t("eesmark.kanna")}</Nupp>
      </Aken>

      {/* Menüü: etapis 1 töötab ainult kandmine, ülejäänud tulevad etapis 2 */}
      <AlumineLeht avatud={menyyAvatud} sulge={() => setMenyyAvatud(false)} pealkiri={t("eesmark.pealkiri")}>
        <div className="eesmargi-menyy">
          <NimekirjaRida ikoon="pliiats" nimi={t("eesmark.muuda")} alltekst={t("eesmark.muuda_tekst")}>
            <Silt variant="tulekul">{t("yldine.tulekul")}</Silt>
          </NimekirjaRida>
          <NimekirjaRida ikoon="kanna" nimi={t("eesmark.kanna")} alltekst={t("eesmark.kanna_tekst")} nool onClick={avaKanne} />
          <NimekirjaRida ikoon="kutsu" nimi={t("eesmark.kutsu_liikmeid")} alltekst={t("eesmark.kutsu_tekst")}>
            <Silt variant="tulekul">{t("yldine.tulekul")}</Silt>
          </NimekirjaRida>
        </div>
        <div className="eesmargi-menyy kustuta">
          <NimekirjaRida ikoon="kustuta" nimi={t("eesmark.kustuta")} alltekst={t("eesmark.kustuta_tekst")}>
            <Silt variant="tulekul">{t("yldine.tulekul")}</Silt>
          </NimekirjaRida>
        </div>
      </AlumineLeht>

      {/* Kandmise paneel: sisu on olemas ainult avatud ajal, et väljad oleksid igal avamisel algseisus */}
      <AlumineLeht avatud={kanneAvatud} sulge={() => setKanneAvatud(false)} pealkiri={t("eesmark.kanna")}>
        {kanneAvatud && <EesmargiPopup eesmarkId={eesmark.id} sulge={() => setKanneAvatud(false)} />}
      </AlumineLeht>
    </div>
  )
}

export default Eesmark
