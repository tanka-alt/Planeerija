// Naidised.jsx – kõikide komponentide näited ühel lehel (avatakse aadressilt /naidised, menüüs linki pole)
import { useContext, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import { vahepunkt } from "../../arvutused/eesmargid";
import { vormindaKuupaev, vormindaSumma } from "../../arvutused/yldine";
import Aken from "../../components/Aken";
import Nupp from "../../components/Nupp";
import Sisend from "../../components/Sisend";
import Pais from "../../components/Pais";
import Ikoon from "../../components/Ikoon";
import Edenemisriba from "../../components/Edenemisriba";
import Lulitus from "../../components/Lulitus";
import FookusAken from "../../components/FookusAken";
import Banner from "../../components/Banner";
import Taepiring from "../../components/Taepiring";
import Sammunaidik from "../../components/Sammunaidik";
import ValikKaart from "../../components/ValikKaart";
import TuhiOlek from "../../components/TuhiOlek";
import NimekirjaRida from "../../components/NimekirjaRida";
import Silt from "../../components/Silt";
import HoiatusTeade from "../../components/HoiatusTeade";
import KinnitusDialoog from "../../components/KinnitusDialoog";
import VihjeRida from "../../components/VihjeRida";
import SoovitusKaart from "../../components/SoovitusKaart";
import VestluseSonum from "../../components/VestluseSonum";
import EesmargiKaart from "../../components/EesmargiKaart";
import Kalender from "../../components/Kalender";
import KuupaevaSisend from "../../components/KuupaevaSisend";
import { DEMOREZIIM } from "../../seaded";
import VarvidJaFondid from "./VarvidJaFondid";

// Demo navigatsioon: kõik lehed ja rasked olekud otse aadressiga (arendaja leht, nimed tõlkimata nagu komponentide nimed)
const demoLingid = [
  { nimi: "Sisselogimine", aadress: "/sisselogimine", ikoon: "konto" },
  { nimi: "Registreerimine", aadress: "/registreerimine", ikoon: "konto" },
  { nimi: "Alustamine 1 · sissetulek", aadress: "/alustamine/1", ikoon: "kalender" },
  { nimi: "Alustamine 2 · püsikulud", aadress: "/alustamine/2", ikoon: "kalender" },
  { nimi: "Alustamine 3 · eelarved", aadress: "/alustamine/3", ikoon: "kalender" },
  { nimi: "Alustamine 4 · esimene eesmärk", aadress: "/alustamine/4", ikoon: "kalender" },
  { nimi: "Alustamine 5 · kokkuvõte", aadress: "/alustamine/5", ikoon: "kalender" },
  { nimi: "Ülevaade", aadress: "/", ikoon: "ylevaade" },
  { nimi: "Ülevaade · tühi olek", aadress: "/?olek=tyhi", ikoon: "ylevaade", demo: true },
  { nimi: "Püsikulud", aadress: "/pysikulud", ikoon: "tellimused" },
  { nimi: "Kategooriad (haldamine)", aadress: "/kategooriad", ikoon: "silt" },
  { nimi: "Eelarve", aadress: "/eelarve", ikoon: "eelarve" },
  { nimi: "Eelarve · Tulud (suunamine, tuluallika lisamine)", aadress: "/eelarve?vaade=tulud", ikoon: "palk" },
  { nimi: "Kategooria · Väljas söömine (üle plaani)", aadress: "/eelarve/valjas_soomine", ikoon: "valjas_soomine" },
  { nimi: "Kategooria · vale aadress", aadress: "/eelarve/puudub", ikoon: "viga" },
  { nimi: "Eesmärgid", aadress: "/eesmargid", ikoon: "eesmargid" },
  { nimi: "Eesmärgid · tühi olek", aadress: "/eesmargid?olek=tyhi", ikoon: "eesmargid", demo: true },
  { nimi: "Eesmärk · Lissaboni reis (ühine)", aadress: "/eesmargid/2", ikoon: "eesmargid" },
  { nimi: "Eesmärk · Uus diivan (isiklik, veidi maas)", aadress: "/eesmargid/1", ikoon: "eesmargid" },
  { nimi: "Eesmärk · Puhvrifond (tähtajata)", aadress: "/eesmargid/3", ikoon: "eesmargid" },
  { nimi: "Eesmärk · vale aadress", aadress: "/eesmargid/99", ikoon: "viga" },
  { nimi: "Kutse · Lissaboni reis (Sandra vaade)", aadress: "/kutse/lissabon", ikoon: "kutsu" },
  { nimi: "Kutse · vale kood", aadress: "/kutse/puudub", ikoon: "viga" },
  { nimi: "Planeeri · Planeerija soovitab (R1, R3, R4)", aadress: "/planeeri", ikoon: "planeeri" },
  { nimi: "Planeeri · kõik korras (R5)", aadress: "/planeeri?olek=korras", ikoon: "planeeri", demo: true },
  { nimi: "Planeeri · uus kasutaja (R6)", aadress: "/planeeri?olek=uus", ikoon: "planeeri", demo: true },
  { nimi: "Planeeri · eesmärgi peatamine (R7, enne laadi R7 stsenaarium)", aadress: "/planeeri#soovitus-r7-1", ikoon: "paus" },
  { nimi: "Planeerija · Auto, küsimus 1", aadress: "/planeeri/auto/1", ikoon: "planeeri" },
  { nimi: "Planeerija · mõtleb", aadress: "/planeeri/auto/motleb", ikoon: "planeeri" },
  { nimi: "Planeerija · tulemus (3 varianti)", aadress: "/planeeri/auto/tulemus", ikoon: "planeeri" },
  { nimi: "Planeerija · variandi detail", aadress: "/planeeri/auto/variant", ikoon: "planeeri" },
  { nimi: "Planeerija · kinnitatud", aadress: "/planeeri/auto/kinnitatud", ikoon: "planeeri" }
];

function Naidised() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { taastaNaidisandmed, sisselogitud, logiValja, muudaEesmarki, muudaKategooriat } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);

  // Lissaboni reisi vahepunkt (sihtsumma 2400, kogutud 960)
  const lissabon = vahepunkt(2400, 960);

  // Summavälja näide: loetakse useRef abil
  const summaRef = useRef();
  const [summaViga, setSummaViga] = useState("");

  // Kalendri näide: valitud kuupäev "aaaa-kk-pp"
  const [kalendriPaev, setKalendriPaev] = useState("2026-12-23");

  // Kontrollib summavälja nagu päris vormis
  function kontrolli() {
    if (summaRef.current.value === "") {
      setSummaViga(t("vead.summa_tyhi"));
      return;
    }
    setSummaViga("");
  }

  // Lülituste ja valikkaartide valikud
  const [liik, setLiik] = useState("kulud");
  const [filter, setFilter] = useState("koik");
  const [eesmargiValik, setEesmargiValik] = useState("reis");
  const [vahemValik, setVahemValik] = useState(["valjas_soomine", "meelelahutus", "riided"]);

  // Tühjendab salvestatud andmed ja laadib Kertu andmed uuesti
  function taasta() {
    taastaNaidisandmed();
    naitaTeadet(t("naidised.taastatud"));
  }

  // R7 demo: Puhvrifondi sissemakse 50 € ja Toidu limiit 445 € → kasutamata raha 20 € < diivani puudujääk 60 € (PlaneerijaReeglid.md R7)
  function laadiR7() {
    muudaEesmarki(3, { plaanitudKuus: 50 });
    muudaKategooriat("toit", { limiit: 445 });
    naitaTeadet(t("naidised.r7_laaditud"));
  }

  // Kinnitusdialoogi näide: null = kinni, "tavaline" või "hoiatus" (hoiatusikooniga)
  const [kinnitus, setKinnitus] = useState(null);

  // Demo jaoks: logib kohe välja (ilma kinnituseta) ja viib sisselogimisele; päris nupp on Konto lehel
  function logiValjaJaSuuna() {
    logiValja();
    navigate("/sisselogimine");
  }

  return (
    <div className="leht">
      <h1>{t("naidised.pealkiri")}</h1>
      <Nupp variant="teisene" onClick={taasta}>{t("naidised.taasta")}</Nupp>
      {sisselogitud && <Nupp variant="pohi" onClick={logiValjaJaSuuna}>{t("yldine.logi_valja")}</Nupp>}

      {/* R7 stsenaarium: muudab andmeid nii, et Planeeri lehel tuleb eesmärgi peatamise soovitus */}
      <Nupp variant="teisene" onClick={laadiR7}>{t("naidised.r7_nupp")}</Nupp>
      <p className="vaike">{t("naidised.r7_tekst")}</p>

      {/* Peatatud eesmärgi kujundus (R7, disaini pole): kõigepealt tavaline kaart, siis peatatud kaart ja rida */}
      <h2 className="naidis-pealkiri">EesmargiKaart · peatatud</h2>
      <p className="vaike">{t("naidised.peatatud_tekst")}</p>
      <EesmargiKaart id={3} nimi="Puhvrifond" ikoon="cover" varv="mauve" pilt={null} kogutud={800} sihtsumma={2000} protsent={40}
        tahtaeg={null} staatus={null} liikmed={[]} />
      <EesmargiKaart id={3} nimi="Puhvrifond" ikoon="cover" varv="mauve" pilt={null} kogutud={800} sihtsumma={2000} protsent={40}
        tahtaeg={null} staatus="peatatud" liikmed={[]} peatatudKuni="2026-12-23" />
      <Aken pealkiri={t("ylevaade.eesmargid")}>
        <EesmargiKaart id={3} nimi="Puhvrifond" ikoon="cover" varv="mauve" kogutud={800} sihtsumma={2000} protsent={40}
          tahtaeg={null} staatus={null} liikmed={[]} variant="rida" />
        <EesmargiKaart id={3} nimi="Puhvrifond" ikoon="cover" varv="mauve" kogutud={800} sihtsumma={2000} protsent={40}
          tahtaeg={null} staatus="peatatud" liikmed={[]} peatatudKuni="2026-12-23" variant="rida" />
      </Aken>

      {/* Demo navigatsioon: iga leht ja olek ühe klõpsuga (tühjad olekud töötavad ainult demorežiimis, vt seaded.js) */}
      <h2 className="naidis-pealkiri">{t("naidised.demo")}</h2>
      <p className="vaike">{DEMOREZIIM ? t("naidised.demo_sees") : t("naidised.demo_valjas")}</p>
      <Aken>
        {demoLingid.map(link =>
          <NimekirjaRida key={link.aadress} ikoon={link.ikoon} nimi={link.nimi} alltekst={link.aadress + (link.demo ? " · demo" : "")} to={link.aadress} nool />
        )}
      </Aken>

      {/* Disainisüsteem: fondid, põhivärvid, olekud ja identiteedivärvid (väärtused muutujad.css-ist) */}
      <h2 className="naidis-pealkiri">{t("naidised.varvid")}</h2>
      <VarvidJaFondid />

      <h2 className="naidis-pealkiri">Pais</h2>
      <Pais
        pealkiri={t("eelarve.pealkiri")}
        parem={<Nupp variant="ikoon" silt={t("yldine.menyy")}><Ikoon nimi="menyy" suurus={20} /></Nupp>}
      />

      <h2 className="naidis-pealkiri">Banner</h2>
      <Banner varv="roosa" seeme={1} />
      <Banner pilt="lissabon.jpg" />

      <h2 className="naidis-pealkiri">FookusAken</h2>
      <FookusAken seeme={2}>
        <div className="fookus-rida">
          <div>
            <p className="fookus-silt">{t("eesmark.koos_kogutud")}</p>
            <p className="summa-l">{vormindaSumma(960, i18n.language)}</p>
          </div>
          <p className="fookus-protsent">40%</p>
        </div>
        <div className="id-eukalypt">
          <Edenemisriba protsent={40} variant="tume" vahepunktid />
        </div>
        <p className="fookus-vaike">
          {t("eesmark.vahepunkt_" + lissabon.veerandeid, { summa: vormindaSumma(lissabon.jargmine, i18n.language) })}
        </p>
      </FookusAken>

      <h2 className="naidis-pealkiri">Taepiring</h2>
      <Aken>
        <div className="naidis-rida">
          {/* Logo, tühi olek, meil saadetud, plaan kinnitatud, suunamine 58%, liitumine, assistendi laadija */}
          <Taepiring />
          <Taepiring suurus={96} ikoon="buy" ring="oota" />
          <Taepiring suurus={96} ikoon="ymbrik" ring="puudub" />
          <Taepiring suurus={96} ikoon="linnuke" ring="tais" />
          <Taepiring suurus={96} varv="roosa" ikoon="home" ring="protsent" taidetud={.58} />
          <Taepiring suurus={96} varv="eukalypt" ikoon="fly" ring="puudub" marge="linnuke" />
          <Taepiring suurus={96} ikoon="chat" ring="motleb" />
        </div>
      </Aken>

      <h2 className="naidis-pealkiri">Sammunaidik</h2>
      <Aken>
        <Sammunaidik samm={1} kokku={4} />
        <p className="vaike">{t("planeerija.kysimus", { samm: 3, kokku: 5 })}</p>
        <Sammunaidik samm={3} kokku={5} variant="riba" />
      </Aken>

      <h2 className="naidis-pealkiri">Teade</h2>
      <Nupp variant="teisene" onClick={() => naitaTeadet(t("teade.kulu_lisatud"), () => naitaTeadet(t("teade.kulu_eemaldatud")))}>
        {t("teade.naita")}
      </Nupp>

      <h2 className="naidis-pealkiri">Silt</h2>
      <Aken>
        <div className="naidis-rida">
          <Silt variant="tulekul">{t("yldine.tulekul")}</Silt>
          <Silt variant="soovitus">{t("soovitus.silt")}</Silt>
          <Silt variant="soovitame">{t("planeerija.soovitame")}</Silt>
          <Silt variant="edu" ikoon="linnuke">{t("tulud.laekunud", { kuupaev: "10.09" })}</Silt>
          <Silt variant="hoiatus" ikoon="aeg">{t("eesmark.ootel")}</Silt>
          <Silt>{t("tulud.oodatud")}</Silt>
        </div>
      </Aken>

      <h2 className="naidis-pealkiri">HoiatusTeade</h2>
      <Aken>
        <HoiatusTeade>{t("eelarve.ule_plaani_tekst", { kategooria: t("kategooriad.valjas_soomine"), summa: vormindaSumma(40, i18n.language) })}</HoiatusTeade>
      </Aken>

      <h2 className="naidis-pealkiri">KinnitusDialoog</h2>
      <div className="naidis-rida">
        <Nupp variant="teisene" onClick={() => setKinnitus("tavaline")}>{t("naidised.kinnitus_ava")}</Nupp>
        <Nupp variant="teisene" onClick={() => setKinnitus("hoiatus")}>{t("naidised.kinnitus_hoiatusega")}</Nupp>
      </div>
      <KinnitusDialoog
        avatud={kinnitus !== null}
        sulge={() => setKinnitus(null)}
        pealkiri={t("naidised.kinnitus_pealkiri")}
        tekst={t("naidised.kinnitus_tekst")}
        kinnitaSilt={t("naidised.kinnitus_nupp")}
        kinnita={() => setKinnitus(null)}
        hoiatus={kinnitus === "hoiatus"}
      />

      <h2 className="naidis-pealkiri">VihjeRida</h2>
      <Aken>
        <VihjeRida soovitus="r1" />
      </Aken>

      {/* Kõik olekud (disain 7 Assistent 1–9) ja kaardid R3, R4; nupud siin midagi ei tee */}
      {/* Planeerija vestlus ilma serverita (kaitsmisel näitamiseks): tervitus, küsimus, R8 vastus kaardiga ja kõik olekud.
          Nupud ei muuda midagi, Kinnita näitab ainult teadet */}
      <h2 className="naidis-pealkiri">Planeerija vestlus</h2>
      <div className="vestlus-sonumid">
        <VestluseSonum sonum={{ kes: "planeerija", tekst: t("vestlus.tervitus", { nimi: "Kertu" }), kiirvastused: [t("vestlus.nupp_ost"), t("vestlus.nupp_eesmargid"), t("vestlus.nupp_lisatulu")] }} vali={() => {}} />
        <VestluseSonum sonum={{ kes: "kasutaja", tekst: t("naidised.vestlus_kusimus") }} />
        <VestluseSonum sonum={{ kes: "planeerija", tekst: t("naidised.vestlus_vastus"), kiirvastused: [t("vestlus.nupp_eesmargid"), t("vestlus.nupp_lisatulu")] }} vali={() => {}}>
          <SoovitusKaart
            olek="eelvaade"
            tekst={t("vestlus.r8_kaart", { nimi: "Telefon", summa: "300 €", kuupaev: t("naidised.vestlus_kuu") })}
            read={[{ nimi: t("vestlus.r8_rida", { nimi: "Telefon" }), praegu: 0, uus: 120 }]}
            kokkuvote={t("vestlus.r8_kokkuvote", { kohe: "180 €", kasutamata: "125 €" })}
            pohi={{ silt: t("soovitus.kinnita"), onClick: () => naitaTeadet(t("naidised.vestlus_kinnita")) }}
            teine={{ silt: t("soovitus.hiljem"), onClick: () => {} }}
          />
        </VestluseSonum>
        <VestluseSonum sonum={{ kes: "planeerija", olek: "motleb" }} />
        <VestluseSonum sonum={{ kes: "planeerija", olek: "viga" }} proovi={() => {}} />
        <VestluseSonum sonum={{ kes: "planeerija", olek: "internetita" }} />
      </div>

      <h2 className="naidis-pealkiri">SoovitusKaart</h2>
      <SoovitusKaart
        tekst={t("naidised.r1_tekst")}
        miks={t("naidised.r1_miks")}
        pohi={{ silt: t("soovitus.vaatame_koos") }}
        teine={{ silt: t("soovitus.hiljem") }}
      />
      <SoovitusKaart
        tekst={t("naidised.r1_tekst")}
        miks={t("naidised.r1_miks")}
        algMiksAvatud
        pohi={{ silt: t("soovitus.vaatame_koos") }}
        teine={{ silt: t("soovitus.hiljem") }}
      />
      <SoovitusKaart olek="motleb" />
      <SoovitusKaart
        olek="eelvaade"
        read={[
          { nimi: t("kategooriad.riided"), praegu: 100, uus: 60 },
          { nimi: t("kategooriad.valjas_soomine"), praegu: 150, uus: 190 }
        ]}
        kokkuvote={t("soovitus.limiidid_kokku", { summa: vormindaSumma(940, i18n.language) })}
        pohi={{ silt: t("soovitus.kinnita") }}
        teine={{ silt: t("soovitus.muudan_ise") }}
      />
      <SoovitusKaart olek="kinnitatud" tekst={t("naidised.r1_kinnitatud")} teine={{ silt: t("teade.vota_tagasi") }} />
      <SoovitusKaart olek="tagasi_voetud" tekst={t("soovitus.tagasi_voetud")} />
      <SoovitusKaart olek="vahe_andmeid" tekst={t("soovitus.vahe_andmeid")} />
      <SoovitusKaart olek="viga" tekst={t("soovitus.viga")} teine={{ silt: t("soovitus.muudan_ise") }} />
      <SoovitusKaart olek="positiivne" tekst={t("naidised.r5_tekst")} sulge={() => {}} />
      <SoovitusKaart
        tekst={t("naidised.r3_tekst")}
        miks={t("naidised.r3_miks")}
        pohi={{ silt: t("naidised.r3_nupp") }}
        teine={{ silt: t("soovitus.hiljem") }}
      />
      <SoovitusKaart
        tekst={t("naidised.r4_tekst")}
        miks={t("naidised.r4_miks")}
        pohi={{ silt: t("naidised.r4_nupp") }}
        teine={{ silt: t("soovitus.vali_ise") }}
      />

      <h2 className="naidis-pealkiri">TuhiOlek</h2>
      <TuhiOlek
        ikoon="buy"
        pealkiri={t("eesmargid.tyhi_pealkiri")}
        tekst={t("eesmargid.tyhi_tekst")}
        nupp={t("eesmargid.loo_esimene")}
        to="/eesmargid/uus"
      />

      <h2 className="naidis-pealkiri">ValikKaart</h2>
      <ValikKaart
        nimi="eesmark"
        silt={t("alustamine.eesmargi_kysimus")}
        valikud={[
          { vaartus: "reis", silt: t("valik.reis"), ikoon: "fly", varv: "eukalypt" },
          { vaartus: "auto", silt: t("valik.auto"), ikoon: "car", varv: "mauve" },
          { vaartus: "kodu", silt: t("valik.kodu"), ikoon: "home", varv: "roosa" },
          { vaartus: "puhvrifond", silt: t("valik.puhvrifond"), ikoon: "cover", varv: "lilla" },
          { vaartus: "muu", silt: t("valik.muu"), ikoon: "muu", varv: "sinine" }
        ]}
        valitud={eesmargiValik}
        muuda={setEesmargiValik}
      />
      <ValikKaart
        nimi="vahem"
        silt={t("planeerija.vahem_kysimus")}
        mitu
        variant="rida"
        valikud={[
          { vaartus: "valjas_soomine", silt: t("kategooriad.valjas_soomine"), alltekst: t("yldine.kuus", { summa: vormindaSumma(150, i18n.language) }) },
          { vaartus: "meelelahutus", silt: t("kategooriad.meelelahutus"), alltekst: t("yldine.kuus", { summa: vormindaSumma(120, i18n.language) }) },
          { vaartus: "riided", silt: t("kategooriad.riided"), alltekst: t("yldine.kuus", { summa: vormindaSumma(100, i18n.language) }) },
          { vaartus: "tellimused", silt: t("valik.tellimused"), alltekst: t("yldine.kuus", { summa: vormindaSumma(30, i18n.language) }) },
          { vaartus: "toit", silt: t("kategooriad.toit"), alltekst: t("yldine.kuus", { summa: vormindaSumma(350, i18n.language) }), lukus: true },
          { vaartus: "pysikulud", silt: t("valik.pysikulud"), alltekst: t("yldine.kuus", { summa: vormindaSumma(835, i18n.language) }), lukus: true }
        ]}
        valitud={vahemValik}
        muuda={setVahemValik}
      />

      <h2 className="naidis-pealkiri">Lulitus</h2>
      <Lulitus
        silt={t("eelarve.vaade")}
        valikud={[
          { vaartus: "kulud", silt: t("eelarve.kulud") },
          { vaartus: "tulud", silt: t("eelarve.tulud") }
        ]}
        valitud={liik}
        muuda={setLiik}
      />
      <p className="vaike">{t("yldine.valitud")} {t("eelarve." + liik)}</p>
      <Lulitus
        silt={t("eesmargid.filter")}
        valikud={[
          { vaartus: "koik", silt: t("eesmargid.koik") },
          { vaartus: "minu", silt: t("eesmargid.minu") },
          { vaartus: "yhised", silt: t("eesmargid.yhised") }
        ]}
        valitud={filter}
        muuda={setFilter}
      />
      <p className="vaike">{t("yldine.valitud")} {t("eesmargid." + filter)}</p>

      <h2 className="naidis-pealkiri">Aken</h2>
      <Aken pealkiri={t("ylevaade.sel_perioodil")} sakk>
        <p className="vaike">{t("ylevaade.alusta_kulust")}</p>
      </Aken>
      <Aken pealkiri={t("ylevaade.eesmargid")} tegevus={<Nupp variant="tekst" to="/eesmargid">{t("yldine.vaata_koiki")}</Nupp>}>
        <p className="vaike">{t("ylevaade.eesmargid_tyhi")}</p>
      </Aken>

      <h2 className="naidis-pealkiri">Nupp</h2>
      <Aken>
        <div className="naidis-rida">
          <Nupp variant="pohi">{t("planeerija.vali_plaan")}</Nupp>
          <Nupp variant="teisene">{t("soovitus.vaatame_koos")}</Nupp>
          <Nupp variant="tekst">{t("yldine.vaata_koiki")}</Nupp>
          <Nupp variant="ikoon" silt={t("yldine.tagasi")}><Ikoon nimi="tagasi" suurus={20} /></Nupp>
          <Nupp variant="lisa">{t("pysikulud.lisa")}</Nupp>
        </div>
        <Nupp variant="pohi">{t("planeerija.vali_plaan")}</Nupp>
        <Nupp variant="teisene">{t("soovitus.vaatame_koos")}</Nupp>
        <Nupp variant="lisa">{t("pysikulud.lisa")}</Nupp>
      </Aken>

      <h2 className="naidis-pealkiri">Ikoon</h2>
      <Aken>
        <div className="naidis-rida">
          <Ikoon nimi="planeeri" />
          <Ikoon nimi="eesmargid" />
          <Ikoon nimi="viga" />
          <span className="id-eukalypt"><Ikoon tyyp="illustratsioon" nimi="fly" suurus={48} /></span>
          <span className="id-roosa"><Ikoon tyyp="illustratsioon" nimi="home" suurus={48} /></span>
        </div>
      </Aken>

      <h2 className="naidis-pealkiri">Edenemisriba</h2>
      <Aken>
        <div className="id-roosa">
          <p className="vaike">Uus diivan · 52%</p>
          <Edenemisriba protsent={52} />
        </div>
        <div className="id-eukalypt">
          <p className="vaike">Lissaboni reis · 40%</p>
          <Edenemisriba protsent={40} />
        </div>
        <div className="id-roosa">
          <p className="vaike">Uus diivan · 52% (variant="tume")</p>
          <Edenemisriba protsent={52} variant="tume" />
        </div>
        <div>
          <p className="vaike">{t("kategooriad.valjas_soomine")} · {vormindaSumma(190, i18n.language)} / {vormindaSumma(150, i18n.language)}</p>
          <Edenemisriba protsent={100} hoiatus />
        </div>
      </Aken>

      <h2 className="naidis-pealkiri">Sisend</h2>
      <Aken>
        <Sisend silt={t("vorm.nimi")} kohatait={t("pysikulud.nimi_naide")} />
        <Sisend silt={t("vorm.summa")} ref={summaRef} klaviatuur="decimal" kohatait="0,00" lopp="€" viga={summaViga} />
        <Sisend silt={t("vorm.kuupaev")} vaartus="31.09.2026" viga={t("vead.kuupaev_vale")} />
        <Nupp variant="pohi" onClick={kontrolli}>{t("yldine.salvesta")}</Nupp>
      </Aken>

      <h2 className="naidis-pealkiri">Kalender</h2>
      <Aken>
        <Kalender valitud={kalendriPaev} vali={setKalendriPaev} />
        <p className="vaike">{vormindaKuupaev(kalendriPaev, i18n.language)}</p>
      </Aken>

      <h2 className="naidis-pealkiri">KuupaevaSisend</h2>
      <Aken>
        <KuupaevaSisend silt={t("eesmargivorm.tahtaeg")} vaartus="2027-06-30" muuda={() => {}} />
      </Aken>
    </div>
  )
}

export default Naidised
