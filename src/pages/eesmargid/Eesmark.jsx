// Eesmark.jsx – ühe eesmärgi detailvaade: bänner, nimi ja sildid, kogutud summa, liikmed, soovituslik sissemakse; menüü, kandmine ja väljakanne,
// ajutine peatamine (R7 või käsitsi menüüst) ja "Jätka sissemakseid"
import { useContext, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { kuidTahtajani, plaanitudKokku, eesmargiStaatus, vahepunkt, puudu, soovituslikSissemakse, maxValjakanne, vajabNousolekut, onYhine, onPeatatud, ajutineLisa } from "../../arvutused/eesmargid";
import { protsent, vormindaSumma, vormindaKuupaev, lisaKuid } from "../../arvutused/yldine";
import { uuemEnne } from "../../arvutused/eelarve";
import Pais from "../../components/Pais";
import { pildiAadress } from "../../components/pildiAadress";
import Aken from "../../components/Aken";
import Nupp from "../../components/Nupp";
import PlaneerijaSoovitusKast from "../../components/PlaneerijaSoovitusKast";
import Silt from "../../components/Silt";
import Ikoon from "../../components/Ikoon";
import Banner from "../../components/Banner";
import FookusAken from "../../components/FookusAken";
import Edenemisriba from "../../components/Edenemisriba";
import NimekirjaRida from "../../components/NimekirjaRida";
import AlumineLeht from "../../components/AlumineLeht";
import LiikmeMull from "../../components/LiikmeMull";
import TuhiOlek from "../../components/TuhiOlek";
import ValikKaart from "../../components/ValikKaart";
import EesmargiPopup from "../../components/EesmargiPopup";
import Kuumakse from "./Kuumakse";
import KinnitusDialoog from "../../components/KinnitusDialoog";
import PildiNupp from "../../components/PildiNupp";
import KutsuPaneel from "../../components/KutsuPaneel";
import { TeadeContext } from "../../context/TeadeContext";
import { DEMOREZIIM } from "../../seaded";

function Eesmark() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const navigate = useNavigate();
  const { id } = useParams();
  const { tana, kasutaja, eesmargid, kontod, aktiivsedSoovitused, kanna, muudaEesmarki, kustutaEesmark, taastaEesmark, taotleValjakannet, kinnitaValjakanne,
    peataEesmark, jatkaEesmarki, plaanid, lisaPlaan, votaPlaanTagasi } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);

  // Menüü, kandmise ja väljakande paneel ning kustutamise kinnitus avatud või kinni
  const [menyyAvatud, setMenyyAvatud] = useState(false);
  const [kanneAvatud, setKanneAvatud] = useState(false);
  // Kuumakse aknast valitud summa kandmise paneeli (null = paneeli enda soovitus)
  const [kanneSumma, setKanneSumma] = useState(null);
  const [valjaAvatud, setValjaAvatud] = useState(false);
  const [kutsuAvatud, setKutsuAvatud] = useState(false);
  // Ühise eesmärgi liige, kelle andmed on hüpikaknas, ja kutsutu, kelle kutse olek on hüpikaknas (null = kinni)
  const [liigeAvatud, setLiigeAvatud] = useState(null);
  const [kutsutuAvatud, setKutsutuAvatud] = useState(null);
  const [kustutaAvatud, setKustutaAvatud] = useState(false);

  // Käsitsi peatamise paneel ja valitud kuud (1–3)
  const [peataAvatud, setPeataAvatud] = useState(false);
  const [peataKuud, setPeataKuud] = useState(1);

  // Eesmärk aadressist (id on aadressis tekst, andmetes number)
  const eesmark = eesmargid.find(e => String(e.id) === id);

  // Vale aadress: sellist eesmärki pole
  if (!eesmark) {
    return (
      <div className="leht">
        <Pais pealkiri={t("eesmark.pealkiri")} />
        <TuhiOlek ikoon="viga" ring="tyhi" pealkiri={t("eesmark.ei_leitud")} tekst={t("eesmark.ei_leitud_tekst")} />
        <Nupp variant="teisene" to="/eesmargid">{t("eesmark.tagasi_eesmarkidesse")}</Nupp>
      </div>
    )
  }

  // Eesmärgi numbrid (kõik arvutused failist arvutused/eesmargid.js)
  // Ühine = peale kasutaja on veel liitunud liikmeid; kutsutud (ootel kutsed) seda ei muuda
  const yhine = onYhine(eesmark);
  const kutsutud = eesmark.kutsutud || [];
  const kandja = kasutaja.nimi.split(" ")[0];
  const kuid = kuidTahtajani(tana, eesmark.tahtaeg);
  // Soovituslik kuine summa täiseuroni üles (sama mis eesmärgi vormis); ühisel ka summa inimese kohta
  const soovitus = soovituslikSissemakse(eesmark.sihtsumma, eesmark.kogutud, eesmark.tahtaeg, tana, eesmark.liikmed.length);
  const puuduSumma = puudu(eesmark.sihtsumma, eesmark.kogutud);
  const staatus = eesmargiStaatus(eesmark, tana);
  const { veerandeid, jargmine } = vahepunkt(eesmark.sihtsumma, eesmark.kogutud);
  // Peatus (R7 või käsitsi): kas sissemaksed on peatatud ja kas teine eesmärk saab seni ajutist lisa (saaja);
  // või saab see eesmärk ise ajutist lisa teiselt, peatatud eesmärgilt (lisaDoonor)
  const peatatud = onPeatatud(eesmark, tana);
  const peatusKuni = peatatud ? vormindaKuupaev(eesmark.peatatudKuni, keel) : "";
  const saaja = peatatud ? eesmargid.find(e => e.ajutineLisa && e.ajutineLisa.doonor === eesmark.id && ajutineLisa(e, tana) > 0) : null;
  const lisaSumma = ajutineLisa(eesmark, tana);

  // Kanded uuemad ees; kande protsent = mitu % sihtsummast (2400 € eesmärgil 60 € → 2,5%)
  const kanded = (eesmark.kanded || []).slice().sort(uuemEnne);
  // Hüpikaknas oleva liikme kanded (uuemad ees) ja osa kogutud summast
  const liikmeKanded = liigeAvatud ? kanded.filter(kanne => kanne.liige === liigeAvatud.nimi) : [];
  const osa = liigeAvatud ? protsent(liigeAvatud.panus, eesmark.kogutud) : 0;
  function protsendiTekst(summa) {
    return (Math.round(protsent(Math.abs(summa), eesmark.sihtsumma) * 10) / 10).toLocaleString(keel);
  }
  const lisaDoonor = lisaSumma > 0 ? eesmargid.find(e => e.id === eesmark.ajutineLisa.doonor) : null;

  // Assistendi vihje: selle eesmärgi R3 või R7 soovitus, kui see on aktiivne
  const vihje = aktiivsedSoovitused.find(soovitus => soovitus.id === "r3-" + eesmark.id || soovitus.id === "r7-" + eesmark.id);

  // Väljakanne: kui palju saab välja võtta (ühisel oma panus), kas on vaja liikmete nõusolekut ja ootel taotlus (või null)
  const maxValja = maxValjakanne(eesmark, kandja);
  const nousolek = vajabNousolekut(eesmark);
  const taotlus = eesmark.valjakanne || null;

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
  if (peatatud) {
    fookusTekst = t("eesmark.peatatud_fookus", { kuupaev: peatusKuni });
  }

  // Soovitusliku sissemakse kaks ruutu ja tekst: ühine, isiklik tähtajaga või tähtajata
  let ruudud = [
    { silt: t("eesmark.plaanis"), summa: plaanitudKokku(eesmark, tana) },
    { silt: t("eesmark.puudu"), summa: puuduSumma }
  ];
  let soovitusTekst = t("eesmark.tahtajata_tekst", { puudu: vormindaSumma(puuduSumma, keel) });
  if (tahtaeg && yhine) {
    ruudud = [
      { silt: t("eesmark.kokku_kuus"), summa: soovitus.kuus },
      { silt: t("eesmark.igayhelt"), summa: soovitus.inimeseKohta }
    ];
    soovitusTekst = t("eesmark.yhine_tekst", { puudu: vormindaSumma(puuduSumma, keel), kuid, paev: tahtaeg.getDate(), kuuks });
  }
  if (tahtaeg && !yhine) {
    ruudud = [
      { silt: t("eesmark.vaja_kuus"), summa: soovitus.kuus },
      { silt: t("eesmark.plaanis"), summa: plaanitudKokku(eesmark, tana) }
    ];
    soovitusTekst = t("eesmark.isiklik_tekst", { puudu: vormindaSumma(puuduSumma, keel), kuuks: kuuks.charAt(0).toUpperCase() + kuuks.slice(1), summa: vormindaSumma(soovitus.kuus, keel) });
  }
  if (puuduSumma === 0) {
    soovitusTekst = t("eesmark.vahepunkt_4");
  }

  // Menüüst kandmisele: menüü sulgub, kandmise paneel avaneb
  function avaKanne() {
    setMenyyAvatud(false);
    setKanneSumma(null);
    setKanneAvatud(true);
  }

  // Sissemakse akna lisad: ajutine lisa teiselt eesmärgilt (R7) ja peatus
  const lisad = (
    <>
      {/* Saab ajutist lisa teiselt, peatatud eesmärgilt (R7) */}
      {lisaDoonor &&
        <p className="vaike">{t("eesmark.lisa_info", { kuupaev: vormindaKuupaev(eesmark.ajutineLisa.kuni, keel), summa: vormindaSumma(lisaSumma, keel), doonor: lisaDoonor.nimi })}</p>
      }
      {/* Peatatud: silt, mis seni toimub, ja "Jätka sissemakseid" */}
      {peatatud &&
        <div className="eesmark-peatus">
          <Silt variant="hall" ikoon="paus">{t("eesmark.peatatud_kuni", { kuupaev: peatusKuni })}</Silt>
          <p>
            {saaja
              ? t("eesmark.peatatud_info_saaja", { saaja: saaja.nimi, summa: vormindaSumma(saaja.ajutineLisa.summa, keel), kuupaev: peatusKuni })
              : t("eesmark.peatatud_info", { kuupaev: peatusKuni })}
          </p>
          <Nupp variant="teisene" onClick={jatka}>{t("eesmark.jatka")}</Nupp>
        </div>
      }
    </>
  );

  // Kuumakse aknast: kandmise paneel valitud summaga
  function kannaSumma(summa) {
    setKanneSumma(summa);
    setKanneAvatud(true);
  }

  // Menüüst kutsumisele
  function avaKutsu() {
    setMenyyAvatud(false);
    setKutsuAvatud(true);
  }

  // Menüüst väljakandele
  function avaValjakanne() {
    setMenyyAvatud(false);
    setValjaAvatud(true);
  }

  // Menüüst peatamisele: alguses 1 kuu
  function avaPeata() {
    setMenyyAvatud(false);
    setPeataKuud(1);
    setPeataAvatud(true);
  }

  // Käsitsi peatamine: sissemaksed pausile valitud kuudeks, vabanev raha jääb kasutamata rahaks; plaan "Minu plaanid" alla,
  // Teade + "Võta tagasi" (võtab plaani tagasi)
  function peata() {
    const kuni = lisaKuid(tana, peataKuud);
    peataEesmark(eesmark.id, kuni, null);
    const plaan = lisaPlaan({ tyyp: "peatamine", eesmarkId: eesmark.id, nimi: eesmark.nimi, kuni, saajaId: null, saajaNimi: null,
      summa: eesmark.plaanitudKuus, aadress: "/eesmargid/" + eesmark.id });
    setPeataAvatud(false);
    naitaTeadet(t("planeerija.peatamine_teade", { eesmark: eesmark.nimi, kuupaev: vormindaKuupaev(kuni, keel) }), () => votaPlaanTagasi(plaan));
  }

  // "Jätka sissemakseid": peatus lõpeb kohe (ka teisele eesmärgile antud lisa); "Võta tagasi" peatab uuesti samade andmetega
  function jatka() {
    const plaan = plaanid.find(p => p.tyyp === "peatamine" && p.eesmarkId === eesmark.id);
    const kuni = eesmark.peatatudKuni;
    const lisa = saaja ? { eesmarkId: saaja.id, summa: saaja.ajutineLisa.summa } : null;
    setMenyyAvatud(false);
    jatkaEesmarki(eesmark.id);
    naitaTeadet(t("eesmark.jatkub_teade", { eesmark: eesmark.nimi }), () => {
      peataEesmark(eesmark.id, kuni, lisa);
      if (plaan) {
        lisaPlaan(plaan);
      }
    });
  }

  // Taotluse tühistamine; "Võta tagasi" saadab sama taotluse uuesti
  function tyhistaTaotlus() {
    taotleValjakannet(eesmark.id, null);
    naitaTeadet(t("teade.taotlus_tyhistatud"), () => taotleValjakannet(eesmark.id, taotlus));
  }

  // Demo: liikmed nõustusid, raha läheb kontole; "Võta tagasi" kannab summa eesmärgile tagasi, liikmete panused on jälle
  // endised (väljakanne võis võtta ka teiste panustest) ja taotlus on jälle ootel
  function kinnitaDemo() {
    const endisedLiikmed = eesmark.liikmed;
    const vana = kinnitaValjakanne(eesmark);
    const konto = kontod.find(k => k.id === vana.konto);
    naitaTeadet(t("teade.valjakanne_tehtud", { summa: vormindaSumma(vana.summa, keel), konto: konto ? konto.nimi : "" }), () => {
      kanna(eesmark.id, vana.konto, vana.summa);
      muudaEesmarki(eesmark.id, { liikmed: endisedLiikmed });
      taotleValjakannet(eesmark.id, vana);
    });
  }

  // Demo: kutsutu võttis kutse vastu → liitunud liige (eesnimi, sama värv, panus 0); isiklik eesmärk saab ka kasutaja liikmeks
  // (kogu senine raha on tema panus) ja muutub ühiseks. Teade + "Võta tagasi"
  function kutseVastu(kutsutu) {
    const eesnimi = kutsutu.nimi.split(" ")[0];
    const liikmed = eesmark.liikmed.length > 0 ? eesmark.liikmed : [{ nimi: kandja, varv: kasutaja.varv, panus: eesmark.kogutud }];
    muudaEesmarki(eesmark.id, { liikmed: liikmed.concat({ nimi: eesnimi, varv: kutsutu.varv, panus: 0 }), kutsutud: kutsutud.filter(k => k !== kutsutu) });
    setKutsutuAvatud(null);
    naitaTeadet(t("kutse.liitus", { nimi: eesnimi }), () => muudaEesmarki(eesmark.id, { liikmed: eesmark.liikmed, kutsutud }));
  }

  // Demo: kutsutu lükkas kutse tagasi → mull jääb halliks, aknas "Lükkas kutse tagasi" ja "Kustuta kutse"
  function kutseTagasi(kutsutu) {
    muudaEesmarki(eesmark.id, { kutsutud: kutsutud.map(k => k === kutsutu ? { ...k, olek: "tagasi_lykatud" } : k) });
    setKutsutuAvatud(null);
  }

  // Kutse tühistamine (ootel) või kustutamine (tagasi lükatud); Teade + "Võta tagasi"
  function kustutaKutse(kutsutu) {
    muudaEesmarki(eesmark.id, { kutsutud: kutsutud.filter(k => k !== kutsutu) });
    setKutsutuAvatud(null);
    naitaTeadet(t("kutse.kustutatud", { nimi: kutsutu.nimi }), () => muudaEesmarki(eesmark.id, { kutsutud }));
  }

  // Kustutamine: isiklikul läheb kogutud summa põhikontole, ühisel jääb teistele liikmetele; eesmärkide lehele, Teade + "Võta tagasi"
  function kustuta() {
    const tagasi = kustutaEesmark(eesmark);
    navigate("/eesmargid");
    naitaTeadet(t("eesmark.kustutatud", { nimi: eesmark.nimi }), () => taastaEesmark(tagasi));
  }

  // Bänneri pilt vahetatud (pliiats bänneril): salvestatakse kohe, Teade + "Võta tagasi"
  function vahetaPilt(uus) {
    const vanaPilt = eesmark.pilt;
    muudaEesmarki(eesmark.id, { pilt: uus });
    naitaTeadet(t("eesmark.pilt_vahetatud"), () => muudaEesmarki(eesmark.id, { pilt: vanaPilt }));
  }

  const taotluseKonto = taotlus ? kontod.find(konto => konto.id === taotlus.konto) : null;

  // Kustutamise kinnituse tekst (disain 4b): kasutaja raha on alati juba välja kantud; ühisel jääb teiste liikmete raha neile
  let kustutaTekst = t("eesmark.kustuta_tyhi");
  if (eesmark.kogutud > 0 && yhine) {
    kustutaTekst = t("eesmark.kustuta_yhine", { summa: vormindaSumma(eesmark.kogutud, keel) });
  }

  // Menüü "Võta raha välja" alltekst: isiklikul kontole, ühisel liikmete loal; raha pole või taotlus on juba ootel
  let valjaTekst = nousolek ? t("eesmark.valja_yhine_tekst") : t("eesmark.valja_tekst");
  if (maxValja === 0) {
    valjaTekst = t("eesmark.valja_tyhi");
  }
  if (taotlus) {
    valjaTekst = t("eesmark.valja_ootel");
  }

  return (
    <div className="leht eesmark">
      <Pais
        pealkiri={t("eesmark.pealkiri")}
        parem={<Nupp variant="ikoon" silt={t("yldine.menyy")} onClick={() => setMenyyAvatud(true)}><Ikoon nimi="menyy" suurus={20} /></Nupp>}
      />

      {/* Bänner ja pliiats paremal üleval: uue pildi valimine */}
      <div className="eesmark-banner">
        <Banner pilt={eesmark.pilt} varv={eesmark.varv} seeme={eesmark.ikoon} />
        <PildiNupp muuda={vahetaPilt} silt={t("eesmark.muuda_pilti")} klass="eesmark-banner-pliiats">
          <Ikoon nimi="pliiats" suurus={16} />
        </PildiNupp>
      </div>

      {/* Nimi ja sildid: isiklik või ühine (eesmärgi värvis), tähtaeg */}
      <div className="eesmark-pealkiri">
        <h2 className="eesmark-nimi">{eesmark.nimi}</h2>
        <div className={"eesmark-sildid id-" + eesmark.varv}>
          <span className="eesmark-silt varviline">
            {yhine ? t("eesmark.yhine_liikmeid", { count: eesmark.liikmed.length }) : t("eesmark.isiklik")}
          </span>
          {/* Ühisel liikmete mullid (vajutades liikme andmed), nende järel kutsutute hallid mullid (vajutades kutse olek) */}
          {(yhine || kutsutud.length > 0) &&
            <span className="liikmed eesmark-liikmed">
              {yhine && eesmark.liikmed.map(liige =>
                <button key={liige.nimi} type="button" className="eesmark-liige-nupp" aria-label={t("eesmark.vaata_liiget", { nimi: liige.nimi })} onClick={() => setLiigeAvatud(liige)}>
                  <LiikmeMull nimi={liige.nimi} varv={liige.varv} />
                </button>
              )}
              {kutsutud.map(kutsutu =>
                <button key={kutsutu.epost || kutsutu.nimi} type="button" className="eesmark-liige-nupp" aria-label={t("eesmark.vaata_kutset", { nimi: kutsutu.nimi })} onClick={() => setKutsutuAvatud(kutsutu)}>
                  <LiikmeMull nimi={kutsutu.nimi} varv="hall" />
                </button>
              )}
            </span>
          }
          <span className="eesmark-silt">{tahtaegTekst}</span>
          {peatatud && <Silt variant="hall" ikoon="paus">{t("eesmark.peatatud_kuni", { kuupaev: peatusKuni })}</Silt>}
        </div>
      </div>

      {/* Veebis kaks veergu (8 Veeb Eesmärgi detail): vasakul kogutud, soovitus ja kuumakse; paremal kanded ("Kes kui palju pani") */}
      <div className="veerud pooled">
        <div className="veerg">
          {/* Kogutud summa, protsent, riba vahepunktidega */}
          <FookusAken seeme={eesmark.id}>
            <div className="fookus-rida">
              <div>
                <p className="fookus-silt">{yhine ? t("eesmark.koos_kogutud") : t("eesmark.kogutud")}</p>
                <p className="summa-l">{vormindaSumma(eesmark.kogutud, keel)}</p>
              </div>
              <p className="fookus-protsent">{Math.round(protsent(eesmark.kogutud, eesmark.sihtsumma))}%</p>
            </div>
            <div className={"id-" + eesmark.varv}>
              <Edenemisriba protsent={protsent(eesmark.kogutud, eesmark.sihtsumma)} variant="tume" vahepunktid />
            </div>
            <p className="fookus-vaike">{fookusTekst}</p>
          </FookusAken>



          {/* Enne esimest kannet (kogutud 0): soovituslik sissemakse (kaks ruutu, selgitus); pärast seda Kuumakse
              (soovitus või muu summa, Planeerija kommentaar). Mõlemas R7 info, peatus, assistendi vihje ja kandmise nupp */}
          {eesmark.kogutud > 0
            ? <Kuumakse eesmark={eesmark} kanna={kannaSumma} soovitusegaLehel={Boolean(vihje)}>{lisad}</Kuumakse>
            : <Aken pealkiri={t("eesmark.soovituslik")} info={t("info.sissemakse")}>
                <div className="eesmark-ruudud">
                  {ruudud.map(ruut =>
                    <div key={ruut.silt} className="eesmark-ruut">
                      <span className="vaike">{ruut.silt}</span>
                      <span className="eesmark-ruut-summa">{vormindaSumma(ruut.summa, keel)}</span>
                    </div>
                  )}
                </div>
                <p className="eesmark-selgitus">{soovitusTekst}</p>
                {lisad}
                <Nupp variant="pohi" onClick={() => kannaSumma(null)}>{t("eesmark.kanna")}</Nupp>
              </Aken>
          }

          {/* Planeerija soovitus selle eesmärgi kuise sissemakse kohta (R3 või R7) kohe sissemakse akna all: silt, kollane hüüumärk,
              soovitus, vihjerida → vestlus */}
          {vihje && <PlaneerijaSoovitusKast soovitus={vihje} />}
        </div>
        <div className="veerg">
          {/* Kanded kohe "Kanna eesmärki" all: ühisel pealkiri "Kes kui palju pani" ja päises "+ Kutsu" (ka isiklikul, kui on kutsutuid).
              Iga kanne: kuupäev, kes kandis (ühisel), mitu % eesmärk edasi liikus ja summa, uuemad ees; all ootel väljakande taotlus
              (kutsutud on hallide mullidena sildireal) */}
          <Aken
            pealkiri={yhine ? t("eesmark.kes_pani") : t("eesmark.kanded")}
            tegevus={(yhine || kutsutud.length > 0) && <Nupp variant="tekst" onClick={() => setKutsuAvatud(true)}><Ikoon nimi="pluss" suurus={16} />{t("eesmark.kutsu")}</Nupp>}
          >
            {kanded.length === 0 && <p className="vaike">{t("eesmark.kandeid_pole")}</p>}
            {kanded.map(kanne =>
              <NimekirjaRida
                key={kanne.id}
                ikoon={kanne.summa < 0 ? "valja" : "kanna"}
                nimi={vormindaKuupaev(kanne.kuupaev, keel)}
                alltekst={(yhine ? (kanne.liige === kandja ? t("eesmark.sina", { nimi: kanne.liige }) : kanne.liige) + " · " : "") + (kanne.summa < 0 ? "−" : "+") + protsendiTekst(kanne.summa) + "%"}
              >
                <span className="rida-summa">{vormindaSumma(kanne.summa, keel)}</span>
              </NimekirjaRida>
            )}

            {/* Ootel väljakande taotlus: silt, selgitus, tühistamine ja demorežiimis liikmete nõusolek */}
            {taotlus &&
              <div className="eesmark-ootel">
                <Silt variant="hoiatus" ikoon="aeg">{t("eesmark.ootel")}</Silt>
                <p>{t("eesmark.ootel_tekst", { summa: vormindaSumma(taotlus.summa, keel), konto: taotluseKonto ? taotluseKonto.nimi : "" })}</p>
                <div className="eesmark-ootel-nupud">
                  {DEMOREZIIM && <Nupp variant="teisene" onClick={kinnitaDemo}>{t("eesmark.nousid_demo")}</Nupp>}
                  <Nupp variant="tekst" onClick={tyhistaTaotlus}>{t("eesmark.tyhista_taotlus")}</Nupp>
                </div>
              </div>
            }
          </Aken>
        </div>
      </div>

      {/* Liikme andmed (ühine eesmärk): pilt või esitäht, panus, osa kogutust, kannete arv ja viimane kanne */}
      <AlumineLeht avatud={liigeAvatud !== null} sulge={() => setLiigeAvatud(null)} pealkiri={liigeAvatud ? liigeAvatud.nimi : ""}>
        {liigeAvatud &&
            <Aken>
              <div className={"liikme-info id-" + liigeAvatud.varv}>
                <span className="liikme-pilt">
                  {liigeAvatud.nimi === kandja && kasutaja.pilt ? <img src={pildiAadress(kasutaja.pilt)} alt="" /> : liigeAvatud.nimi.charAt(0)}
                </span>
                <div>
                  <p className="liikme-info-nimi">{liigeAvatud.nimi === kandja ? t("eesmark.sina", { nimi: liigeAvatud.nimi }) : liigeAvatud.nimi}</p>
                  <p className="vaike">{t("eesmark.liige_osa", { protsent: Math.round(osa) })}</p>
                </div>
              </div>
              <div className={"id-" + liigeAvatud.varv}><Edenemisriba protsent={osa} variant="tume" /></div>
              <div className="eesmark-ruudud">
                <div className="eesmark-ruut">
                  <span className="vaike">{t("eesmark.liige_panus")}</span>
                  <span className="eesmark-ruut-summa">{vormindaSumma(liigeAvatud.panus, keel)}</span>
                </div>
                <div className="eesmark-ruut">
                  <span className="vaike">{t("eesmark.liige_kandeid")}</span>
                  <span className="eesmark-ruut-summa">{liikmeKanded.length}</span>
                </div>
              </div>
              {liikmeKanded.length > 0 &&
                <p className="vaike">{t("eesmark.liige_viimane", { kuupaev: vormindaKuupaev(liikmeKanded[0].kuupaev, keel), summa: vormindaSumma(liikmeKanded[0].summa, keel) })}</p>
              }
            </Aken>
        }
      </AlumineLeht>

      {/* Kutsutu (pole liitunud): hall esitäht, olek "Ootab vastust" või "Lükkas kutse tagasi"; demorežiimis vastuse nupud,
          ootel kutse saab tühistada, tagasi lükatud kutse kustutada */}
      <AlumineLeht avatud={kutsutuAvatud !== null} sulge={() => setKutsutuAvatud(null)} pealkiri={kutsutuAvatud ? kutsutuAvatud.nimi : ""}>
        {kutsutuAvatud &&
          <Aken>
            <div className="liikme-info id-hall">
              <span className="liikme-pilt">{kutsutuAvatud.nimi.charAt(0).toUpperCase()}</span>
              <div>
                <p className="liikme-info-nimi">{kutsutuAvatud.nimi}</p>
                {kutsutuAvatud.olek === "tagasi_lykatud"
                  ? <Silt variant="hall" ikoon="sulge">{t("kutse.tagasi_lykatud")}</Silt>
                  : <Silt variant="hoiatus" ikoon="aeg">{t("kutse.ootab")}</Silt>
                }
              </div>
            </div>
            <p className="vaike">
              {kutsutuAvatud.olek === "tagasi_lykatud"
                ? t("kutse.tagasi_lykatud_tekst", { nimi: kutsutuAvatud.nimi.split(" ")[0] })
                : t("kutse.ootab_tekst", { nimi: kutsutuAvatud.nimi.split(" ")[0] }) + (yhine ? "" : " " + t("eesmark.kutsutud_selgitus"))}
            </p>
            {kutsutuAvatud.olek !== "tagasi_lykatud" && DEMOREZIIM &&
              <div className="eesmark-ootel-nupud">
                <Nupp variant="teisene" onClick={() => kutseVastu(kutsutuAvatud)}>{t("kutse.vastu_demo")}</Nupp>
                <Nupp variant="teisene" onClick={() => kutseTagasi(kutsutuAvatud)}>{t("kutse.tagasi_demo")}</Nupp>
              </div>
            }
            <Nupp variant="tekst" onClick={() => kustutaKutse(kutsutuAvatud)}>
              {kutsutuAvatud.olek === "tagasi_lykatud" ? t("kutse.kustuta") : t("kutse.tyhista")}
            </Nupp>
          </Aken>
        }
      </AlumineLeht>

      {/* Menüü (2y): muuda, kanna, võta raha välja, kutsu; eraldi aknas kustuta */}
      <AlumineLeht avatud={menyyAvatud} sulge={() => setMenyyAvatud(false)} pealkiri={t("eesmark.pealkiri")}>
        <div className="eesmargi-menyy">
          <NimekirjaRida ikoon="pliiats" nimi={t("eesmark.muuda")} alltekst={t("eesmark.muuda_tekst")} nool to={"/eesmargid/" + eesmark.id + "/muuda"} />
          <NimekirjaRida ikoon="kanna" nimi={t("eesmark.kanna")} alltekst={t("eesmark.kanna_tekst")} nool onClick={avaKanne} />
          {/* Peatatud: jätka; muidu peata ajutiselt (ei saa vajutada, kui kuist sissemakset pole plaanis) */}
          {peatatud && <NimekirjaRida ikoon="paus" nimi={t("eesmark.jatka")} alltekst={t("eesmark.peatatud_kuni", { kuupaev: peatusKuni })} nool onClick={jatka} />}
          {!peatatud && eesmark.plaanitudKuus > 0 && <NimekirjaRida ikoon="paus" nimi={t("eesmark.peata")} alltekst={t("eesmark.peata_tekst")} nool onClick={avaPeata} />}
          {!peatatud && !(eesmark.plaanitudKuus > 0) && <NimekirjaRida ikoon="paus" nimi={t("eesmark.peata")} alltekst={t("eesmark.peata_tyhi")} />}
          {/* Väljakanne: ei saa vajutada, kui kasutaja raha eesmärgil pole või taotlus on juba ootel */}
          {maxValja > 0 && !taotlus
            ? <NimekirjaRida ikoon="valja" nimi={t("eesmark.valja")} alltekst={valjaTekst} nool onClick={avaValjakanne} />
            : <NimekirjaRida ikoon="valja" nimi={t("eesmark.valja")} alltekst={valjaTekst} />
          }
          <NimekirjaRida ikoon="kutsu" nimi={t("eesmark.kutsu_liikmeid")} alltekst={t("eesmark.kutsu_tekst")} nool onClick={avaKutsu} />
        </div>
        <div className="eesmargi-menyy kustuta">
          {/* Kustutada saab alles siis, kui kasutaja raha on välja kantud (isiklikul kogutud 0, ühisel oma panus 0; teiste raha jääb neile),
              muidu jääks raha justkui õhku rippuma */}
          {maxValja > 0
            ? <NimekirjaRida ikoon="kustuta" nimi={t("eesmark.kustuta")} alltekst={t("eesmark.kustuta_enne_valja")} />
            : <NimekirjaRida ikoon="kustuta" nimi={t("eesmark.kustuta")} alltekst={yhine ? t("eesmark.kustuta_tekst") : t("eesmark.kustuta_isiklik_tekst")} nool
                onClick={() => { setMenyyAvatud(false); setKustutaAvatud(true); }} />
          }
        </div>
      </AlumineLeht>

      {/* Kandmise paneel: sisu on olemas ainult avatud ajal, et väljad oleksid igal avamisel algseisus */}
      <AlumineLeht avatud={kanneAvatud} sulge={() => setKanneAvatud(false)} pealkiri={t("eesmark.kanna")}>
        {kanneAvatud && <EesmargiPopup eesmarkId={eesmark.id} algSumma={kanneSumma} sulge={() => setKanneAvatud(false)} />}
      </AlumineLeht>

      {/* Väljakande paneel: sama sisu väljakande kujul */}
      <AlumineLeht avatud={valjaAvatud} sulge={() => setValjaAvatud(false)} pealkiri={t("eesmark.valja")}>
        {valjaAvatud && <EesmargiPopup eesmarkId={eesmark.id} sulge={() => setValjaAvatud(false)} valja />}
      </AlumineLeht>

      {/* Käsitsi peatamine: 1, 2 või 3 kuud, mis jääb vahele ja milleni */}
      <AlumineLeht avatud={peataAvatud} sulge={() => setPeataAvatud(false)} pealkiri={t("eesmark.peata")}>
        {peataAvatud &&
          <>
            <Aken>
              <div className="sisend">
                <span className="sisend-silt" aria-hidden="true">{t("eesmark.peata_kui_kaua")}</span>
                <ValikKaart
                  nimi="peata-kuud"
                  silt={t("eesmark.peata_kui_kaua")}
                  variant="kiip"
                  valikud={[1, 2, 3].map(kuud => ({ vaartus: kuud, silt: t("planeerija.kuud", { count: kuud }) }))}
                  valitud={peataKuud}
                  muuda={setPeataKuud}
                />
              </div>
              <p className="vaike">{t("eesmark.peata_info", { summa: vormindaSumma(eesmark.plaanitudKuus, keel), kuupaev: vormindaKuupaev(lisaKuid(tana, peataKuud), keel) })}</p>
            </Aken>
            <Nupp variant="pohi" onClick={peata}>{t("soovitus.peata_kuuks", { count: peataKuud })}</Nupp>
          </>
        }
      </AlumineLeht>

      {/* Kutsumine (2l, 2w) */}
      <KutsuPaneel avatud={kutsuAvatud} sulge={() => setKutsuAvatud(false)} eesmark={eesmark} />

      {/* Kustutamise kinnitus (4b), pöördumatu tegevus: hoiatusikoon */}
      <KinnitusDialoog
        avatud={kustutaAvatud}
        sulge={() => setKustutaAvatud(false)}
        pealkiri={t("eesmark.kustuta_pealkiri", { nimi: eesmark.nimi })}
        tekst={kustutaTekst}
        kinnitaSilt={t("eesmark.kustuta")}
        kinnita={kustuta}
        hoiatus
      />
    </div>
  )
}

export default Eesmark
