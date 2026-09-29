// Ylevaade.jsx – avaleht: vaba raha, kategooriad ja eesmärgid
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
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
import { vahepunkt } from "../../arvutused/eesmargid";
import { vormindaSumma } from "../../arvutused/yldine";

function Ylevaade() {
  const { t, i18n } = useTranslation();

  // Ajutine: Lissaboni reisi vahepunkt (sihtsumma 2400, kogutud 960)
  const lissabon = vahepunkt(2400, 960);

  // Ajutine: summavälja näide
  const summaRef = useRef();
  const [summaViga, setSummaViga] = useState("");

  // Ajutine: kontrollib summavälja nagu päris vormis
  function kontrolli() {
    if (summaRef.current.value === "") {
      setSummaViga(t("vead.summa_tyhi"));
      return;
    }
    setSummaViga("");
  }

  // Ajutine: lülituste näide
  const [liik, setLiik] = useState("kulud");
  const [filter, setFilter] = useState("koik");

  // Ajutine: valikkaartide näide
  const [eesmargiValik, setEesmargiValik] = useState("reis");
  const [vahemValik, setVahemValik] = useState(["valjas_soomine", "meelelahutus", "riided"]);

  return (
    <div className="leht">
      {/* Ajutine näide: alamlehe päis menüünupuga */}
      <Pais
        pealkiri={t("eelarve.pealkiri")}
        parem={
          <Nupp variant="ikoon" silt={t("yldine.menyy")}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="3.6" strokeLinecap="round" aria-hidden="true">
              <path d="M12 5h.01M12 12h.01M12 19h.01" />
            </svg>
          </Nupp>
        }
      />

      <h1>{t("ylevaade.pealkiri")}</h1>

      {/* Ajutine näide: bänner graafikaga (Uus diivan) */}
      <Banner varv="roosa" seeme={1} />

      {/* Ajutine näide: bänner pildiga (Lissaboni reis) */}
      <Banner pilt="lissabon.jpg" />

      {/* Ajutine näide: fookusaken "Koos kogutud" vahepunktidega */}
      <FookusAken seeme={2}>
        <div className="fookus-rida">
          <div>
            <p className="fookus-silt">{t("eesmark.koos_kogutud")}</p>
            <p className="summa-l">{vormindaSumma(960, i18n.language)}</p>
          </div>
          <p className="fookus-protsent">40%</p>
        </div>
        <Edenemisriba protsent={40} variant="valge" vahepunktid />
        <p className="fookus-vaike">
          {t("eesmark.vahepunkt_" + lissabon.veerandeid, { summa: vormindaSumma(lissabon.jargmine, i18n.language) })}
        </p>
      </FookusAken>

      {/* Ajutine näide: täpiringi olekud disaini järgi */}
      <Aken>
        <div className="naidis-rida">
          {/* 1. Logo */}
          <Taepiring />
          {/* 2. Eesmärkide tühi olek */}
          <Taepiring suurus={96} ikoon="buy" ring="oota" />
          {/* 3. Meil saadetud */}
          <Taepiring suurus={96} ikoon="ymbrik" ring="puudub" />
          {/* 4. Plaan kinnitatud */}
          <Taepiring suurus={96} ikoon="linnuke" ring="tais" />
          {/* 5. Suunamise kinnitus, 58% */}
          <Taepiring suurus={96} varv="roosa" ikoon="home" ring="protsent" taidetud={.58} />
          {/* 6. Liitumise kinnitus */}
          <Taepiring suurus={96} varv="eukalypt" ikoon="fly" ring="puudub" marge="linnuke" />
          {/* 7. Assistendi laadija */}
          <Taepiring suurus={96} ikoon="chat" ring="motleb" />
        </div>
      </Aken>

      {/* Ajutine näide: sammunäidik onboardingus (lõigud 1/4) ja planeerijas (riba 3/5) */}
      <Aken>
        <Sammunaidik samm={1} kokku={4} />
        <p className="vaike">{t("planeerija.kysimus", { samm: 3, kokku: 5 })}</p>
        <Sammunaidik samm={3} kokku={5} variant="riba" />
      </Aken>

      {/* Ajutine näide: eesmärkide tühi olek */}
      <TuhiOlek
        ikoon="buy"
        pealkiri={t("eesmargid.tyhi_pealkiri")}
        tekst={t("eesmargid.tyhi_tekst")}
        nupp={t("eesmargid.loo_esimene")}
        to="/eesmargid/uus"
      />

      {/* Ajutine näide: eesmärgi valik (üks valik, ruudud) */}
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

      {/* Ajutine näide: mitu valikut (read), Toit ja püsikulud lukus */}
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

      {/* Ajutine näide: kaks lülitust, all valitud väärtus */}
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

      {/* Ajutine näide: sakiga aken ja selle all seotud aken */}
      <Aken pealkiri={t("ylevaade.sel_perioodil")} sakk>
        <p className="vaike">{t("ylevaade.alusta_kulust")}</p>
      </Aken>
      <Aken pealkiri={t("ylevaade.eesmargid")} tegevus={<Nupp variant="tekst" to="/eesmargid">{t("yldine.vaata_koiki")}</Nupp>}>
        <p className="vaike">{t("ylevaade.eesmargid_tyhi")}</p>
      </Aken>

      {/* Ajutine näide: kõik nupu variandid */}
      <Aken>
        <div className="naidis-rida">
          <Nupp variant="pohi">{t("planeerija.vali_plaan")}</Nupp>
          <Nupp variant="teisene">{t("soovitus.vaatame_koos")}</Nupp>
          <Nupp variant="tekst">{t("yldine.vaata_koiki")}</Nupp>
          <Nupp variant="ikoon" silt={t("yldine.tagasi")}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </Nupp>
          <Nupp variant="lisa">{t("pysikulud.lisa")}</Nupp>
        </div>
        <Nupp variant="pohi">{t("planeerija.vali_plaan")}</Nupp>
        <Nupp variant="teisene">{t("soovitus.vaatame_koos")}</Nupp>
        <Nupp variant="lisa">{t("pysikulud.lisa")}</Nupp>
      </Aken>

      {/* Ajutine näide: joonikoonid ja illustratsioonid kahes identiteedivärvis */}
      <Aken>
        <div className="naidis-rida">
          <Ikoon nimi="planeeri" />
          <Ikoon nimi="eesmargid" />
          <Ikoon nimi="viga" />
          <span className="id-eukalypt"><Ikoon tyyp="illustratsioon" nimi="fly" suurus={48} /></span>
          <span className="id-roosa"><Ikoon tyyp="illustratsioon" nimi="home" suurus={48} /></span>
        </div>
      </Aken>

      {/* Ajutine näide: kaks eesmärgiriba ja üle limiidi kategooria (127% → täis riba) */}
      <Aken>
        <div className="id-roosa">
          <p className="vaike">Uus diivan · 52%</p>
          <Edenemisriba protsent={52} />
        </div>
        <div className="id-eukalypt">
          <p className="vaike">Lissaboni reis · 40%</p>
          <Edenemisriba protsent={40} />
        </div>
        <div>
          <p className="vaike">{t("kategooriad.valjas_soomine")} · {vormindaSumma(190, i18n.language)} / {vormindaSumma(150, i18n.language)}</p>
          <Edenemisriba protsent={190 / 150 * 100} />
        </div>
      </Aken>

      {/* Ajutine näide: tavaline väli, summaväli ja veaolekus väli */}
      <Aken>
        <Sisend silt={t("vorm.nimi")} kohatait={t("pysikulud.nimi_naide")} />
        <Sisend silt={t("vorm.summa")} ref={summaRef} klaviatuur="decimal" kohatait="0,00" lopp="€" viga={summaViga} />
        <Sisend silt={t("vorm.kuupaev")} vaartus="31.09.2026" viga={t("vead.kuupaev_vale")} />
        <Nupp variant="pohi" onClick={kontrolli}>{t("yldine.salvesta")}</Nupp>
      </Aken>
    </div>
  )
}

export default Ylevaade
