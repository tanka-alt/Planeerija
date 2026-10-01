// Tulud.jsx – Eelarve lehe "Tulud" vaade (disain 3a–3c): laekunud kokku, tuluallikad, suunamata lisatulu,
// järgmine palk, viimased 6 kuud; tuluallika lisamine ja oodatud tulu kinnitamine
import { useContext, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import { periood, paeviPalgapaevani, jargminePalgapaev, paevPerioodis, laekunudTulud, suunamataTulud, tuluallikaOlek, tuludKuudeKaupa, pohituluStabiilne } from "../../arvutused/eelarve";
import { puudu } from "../../arvutused/eesmargid";
import { protsent, vormindaSumma, loeSumma } from "../../arvutused/yldine";
import Aken from "../../components/Aken";
import FookusAken from "../../components/FookusAken";
import Nupp from "../../components/Nupp";
import Silt from "../../components/Silt";
import Ikoon from "../../components/Ikoon";
import Sisend from "../../components/Sisend";
import NimekirjaRida from "../../components/NimekirjaRida";
import AlumineLeht from "../../components/AlumineLeht";
import LisaTuluallikas from "../../components/LisaTuluallikas";
import VihjeRida from "../../components/VihjeRida";

function Tulud() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const navigate = useNavigate();
  const { tana, kasutaja, tuluallikad, tehingud, eesmargid, kontod, lisaTehing, kustutaTehing, suunaTulu, aktiivsedSoovitused } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);

  // Tuluallika lisamise paneel ja kinnitatav oodatud tuluallikas (null = kinnituse aken on kinni)
  const [lisaAvatud, setLisaAvatud] = useState(false);
  const [kinnitatav, setKinnitatav] = useState(null);
  const [kinnitusViga, setKinnitusViga] = useState("");
  const kinnitusSummaRef = useRef();

  // Arvutused failist arvutused/eelarve.js
  const { algus, lopp } = periood(tana, kasutaja.palgapaev);
  const laekunud = laekunudTulud(tehingud, tuluallikad, algus, lopp);
  const suunamata = suunamataTulud(tehingud)[0];
  const jargmine = jargminePalgapaev(tana, kasutaja.palgapaev);
  const paevi = paeviPalgapaevani(tana, kasutaja.palgapaev);
  const seis = paevPerioodis(tana, kasutaja.palgapaev);
  const kuud = tuludKuudeKaupa(tehingud, tuluallikad, tana, 6);
  const suurimKuu = Math.max(...kuud.map(kuu => kuu.summa));

  // Perioodi päevad lõikudena: läbitud, täna (kõrgem) ja ees ootavad
  const paevaLoigud = [];
  for (let i = 1; i <= seis.kokku; i++) {
    paevaLoigud.push(i < seis.paev ? "labitud" : i === seis.paev ? "tana" : "");
  }

  // Kuupäevad tekstina: "10.09", "10. oktoober", "10. sept"
  function lyhikeKuupaev(kuupaev) {
    return new Date(kuupaev).toLocaleDateString(keel, { day: "2-digit", month: "2-digit" });
  }
  function kuupaevKuuga(kuupaev, kuu) {
    return new Date(kuupaev).toLocaleDateString(keel, { day: "numeric", month: kuu });
  }

  // Tuluallika rea alltekst: "Püsiv · iga kuu 10. kuupäeval", "Ebaregulaarne · ei arvestata ette", "Kord aastas · aprillis"
  function alltekst(allikas) {
    if (allikas.sagedus === "aasta") {
      return t("tulud.sagedus_aasta") + " · " + t("kuud_ines." + allikas.kuu);
    }
    const tyyp = t("tulud." + allikas.tyyp);
    if (allikas.sagedus === "kuu") {
      return tyyp + " · " + t("tulud.iga_kuu", { paev: allikas.paev });
    }
    if (allikas.sagedus === "kaks_nadalat") {
      return tyyp + " · " + t("tulud.iga_2_nadalat");
    }
    return tyyp + " · " + (allikas.arvestaEtte ? t("tulud.arvestatakse_ette") : t("tulud.ei_arvestata_ette"));
  }

  // Ikoon tüübi järgi: püsiv = kohver, kord aastas = kviitung, muu lisatulu = säde
  function ikoon(allikas) {
    if (allikas.tyyp === "pysiv") {
      return "palk";
    }
    return allikas.sagedus === "aasta" ? "kviitung" : "lisatulu";
  }

  // Oleku silt: "Laekunud 10.09", "Oodatud 30.09", "Kord aastas"
  function olekuTekst(olek) {
    if (olek.olek === "laekunud") {
      return t("tulud.laekunud", { kuupaev: lyhikeKuupaev(olek.kuupaev) });
    }
    if (olek.olek === "oodatud") {
      return olek.kuupaev ? t("tulud.oodatud_kuupaev", { kuupaev: lyhikeKuupaev(olek.kuupaev) }) : t("tulud.oodatud");
    }
    return t("tulud.sagedus_aasta");
  }

  // Lisatulu suunamine: eesmärgile → kinnituse leht (3d); vaba raha alla → teade ja "Võta tagasi"
  function suuna(eesmark) {
    if (eesmark) {
      suunaTulu(suunamata, eesmark.id);
      navigate("/eelarve/suunatud/" + suunamata.id);
      window.scrollTo(0, 0);
      return;
    }
    const tehing = suunamata;
    suunaTulu(tehing, null);
    naitaTeadet(t("teade.vaba_rahale", { summa: vormindaSumma(tehing.summa, keel) }), () => suunaTulu(tehing, null, true));
  }

  // Oodatud tulu kinnitamine (3c): summa (eeltäidetud, muudetav) peab olema suurem kui 0, siis lisatakse tulu tehing
  function kinnita(e) {
    e.preventDefault();
    const summa = loeSumma(kinnitusSummaRef.current.value);
    if (summa === null || summa <= 0) {
      setKinnitusViga(t("vead.summa_positiivne"));
      return;
    }
    const tehing = { summa, tyyp: "tulu", kategooria: null, tuluallikas: kinnitatav.id, konto: kinnitatav.konto, kuupaev: tana, marge: kinnitatav.nimi };
    if (!kinnitatav.arvestaEtte) {
      tehing.suunatud = false;
    }
    const id = lisaTehing(tehing);
    sulgeKinnitus();
    naitaTeadet(t("teade.tulu_lisatud"), () => kustutaTehing(id));
  }

  function sulgeKinnitus() {
    setKinnitatav(null);
    setKinnitusViga("");
  }

  // Kinnitatava tulu oodatud kuupäev ja konto aknas: "Oodatud täna, 10. oktoobril · Palgakonto"
  const kinnitatavOlek = kinnitatav ? tuluallikaOlek(kinnitatav, tehingud, algus, lopp) : null;
  const kinnitatavKonto = kinnitatav ? kontod.find(konto => konto.id === kinnitatav.konto) : null;
  function oodatudTekst() {
    if (!kinnitatavOlek.kuupaev) {
      return t("tulud.oodatud");
    }
    const kuupaev = t("tulud.kuupaev_ades", { paev: Number(kinnitatavOlek.kuupaev.slice(8, 10)), kuu: t("kuud_ades." + Number(kinnitatavOlek.kuupaev.slice(5, 7))) });
    return kinnitatavOlek.kuupaev === tana ? t("tulud.oodatud_tana", { kuupaev }) : t("tulud.oodatud_kuupaev", { kuupaev });
  }

  return (
    <>
      {/* Selle perioodi tulud: kuu, laekunud kokku ja jaotus */}
      <FookusAken seeme={3}>
        <div className="tulud-kuu">
          <p className="tulud-kuu-nimi">{new Date(algus).toLocaleDateString(keel, { month: "long" })}</p>
          <p className="fookus-vaike">{algus.slice(0, 4)}</p>
        </div>
        <div className="tulud-laekunud">
          <p className="fookus-silt">{t("tulud.laekunud_kokku")}</p>
          <p className="summa-l">{vormindaSumma(laekunud.kokku, keel)}</p>
          <p className="tulud-jaotus">
            {t("tulud.palk", { summa: vormindaSumma(laekunud.pysiv, keel) })}
            {laekunud.lisatulu > 0 && " · " + t("tulud.lisatulu", { summa: vormindaSumma(laekunud.lisatulu, keel) })}
          </p>
        </div>
      </FookusAken>

      {/* Tuluallikad: päises "+ Lisa tuluallikas"; oodatud rida avab kinnituse akna */}
      <Aken
        pealkiri={t("tulud.tuluallikad")}
        tegevus={<Nupp variant="tekst" onClick={() => setLisaAvatud(true)}><Ikoon nimi="pluss" suurus={16} />{t("tulud.lisa_tuluallikas")}</Nupp>}
      >
        <div className="tuluallikad">
          {tuluallikad.map(allikas => {
            const olek = tuluallikaOlek(allikas, tehingud, algus, lopp);
            return (
              <NimekirjaRida
                key={allikas.id}
                ikoon={ikoon(allikas)}
                nimi={allikas.nimi}
                alltekst={alltekst(allikas)}
                onClick={olek.olek === "oodatud" ? () => setKinnitatav(allikas) : undefined}
              >
                <span className="rida-summa">{olek.summa ? vormindaSumma(olek.summa, keel) : "—"}</span>
                <Silt variant={olek.olek === "laekunud" ? "edu" : "hall"} ikoon={olek.olek === "laekunud" ? "linnuke" : null}>
                  {olekuTekst(olek)}
                </Silt>
              </NimekirjaRida>
            )
          })}
        </div>
      </Aken>

      {/* Suunamata lisatulu: vaba raha või eesmärk, mis pole veel täis */}
      {suunamata &&
        <Aken>
          <h2 className="tulud-suuna-pealkiri">{t("tulud.kuhu_suunata", { summa: vormindaSumma(suunamata.summa, keel) })}</h2>
          <div className="tulud-suuna-valikud">
            <button type="button" className="tulud-suuna-valik" onClick={() => suuna(null)}>
              <span className="tulud-suuna-ikoon"><Ikoon nimi="kaart" suurus={16} /></span>
              <span className="tulud-suuna-nimi">{t("tulud.vaba_raha")}</span>
            </button>
            {eesmargid.filter(eesmark => puudu(eesmark.sihtsumma, eesmark.kogutud) > 0).map(eesmark =>
              <button key={eesmark.id} type="button" className="tulud-suuna-valik" onClick={() => suuna(eesmark)}>
                <span className={"tulud-suuna-ikoon id-" + eesmark.varv}><Ikoon tyyp="illustratsioon" nimi={eesmark.ikoon} suurus={16} /></span>
                <span className="tulud-suuna-nimi">{eesmark.nimi}</span>
              </button>
            )}
          </div>
          <p className="vaike">{t("tulud.enne_valikut")}</p>
        </Aken>
      }
      {suunamata && aktiivsedSoovitused.some(soovitus => soovitus.id === "r4-" + suunamata.id) && <VihjeRida soovitus={"r4-" + suunamata.id} />}

      {/* Järgmine palk: kuupäev, päevi jäänud ja perioodi päevad lõikudena (tänane kõrgem) */}
      <FookusAken seeme={5}>
        <div className="fookus-rida">
          <div>
            <p className="fookus-silt">{t("tulud.jargmine_palk")}</p>
            <p className="tulud-suur">{kuupaevKuuga(jargmine, "long")}</p>
          </div>
          <div className="tulud-paevi">
            <p className="tulud-suur">{paevi}</p>
            <p className="tulud-paevi-tekst">{t("tulud.paeva_parast", { count: paevi })}</p>
          </div>
        </div>
        <div className="tulud-paevad">
          <div className="tulud-paevariba" aria-hidden="true">
            {paevaLoigud.map((klass, i) => <span key={i} className={klass}></span>)}
          </div>
          <div className="tulud-paevariba-sildid">
            <span>{kuupaevKuuga(algus, "short")}</span>
            <strong>{t("tulud.paev_perioodis", { paev: seis.paev, kokku: seis.kokku })}</strong>
            <span>{kuupaevKuuga(lopp, "short")}</span>
          </div>
        </div>
      </FookusAken>

      {/* Viimased 6 kuud: iga kuu tulud ribana (pikim = suurim kuu), praegune kuu tume */}
      {suurimKuu > 0 &&
        <Aken pealkiri={t("tulud.viimased_kuud", { count: kuud.length })} alapealkiri={pohituluStabiilne(kuud) ? t("tulud.stabiilne") : ""}>
          <ul className="paevad tulud-kuud">
            {kuud.map((kuu, i) =>
              <li key={kuu.kuu} className={i === 0 ? "paev tana" : "paev"}>
                <span className="paev-nimi">
                  <strong>{new Date(kuu.kuu + "-01").toLocaleDateString(keel, { month: "long" })}</strong>
                </span>
                <span className="paev-rada">
                  <span className="paev-taide" style={{ width: protsent(kuu.summa, suurimKuu) + "%" }}></span>
                </span>
                <span className="paev-summa">{vormindaSumma(kuu.summa, keel)}</span>
              </li>
            )}
          </ul>
        </Aken>
      }

      {/* Tuluallika lisamine (3b); vorm on olemas ainult avatud ajal, et väljad oleksid tühjad */}
      <AlumineLeht avatud={lisaAvatud} sulge={() => setLisaAvatud(false)} pealkiri={t("tulud.uus_tuluallikas")}>
        {lisaAvatud && <LisaTuluallikas sulge={() => setLisaAvatud(false)} />}
      </AlumineLeht>

      {/* Oodatud tulu kinnitamine (3c): väike aken keskel */}
      <AlumineLeht keskel avatud={kinnitatav !== null} sulge={sulgeKinnitus} pealkiri={kinnitatav ? t("tulud.kas_laekus", { nimi: kinnitatav.nimi.toLowerCase() }) : ""}>
        {kinnitatav &&
          <form className="tulu-kinnitus" onSubmit={kinnita} noValidate>
            <div className="tulu-kinnitus-pais">
              <span className="rida-ikoon"><Ikoon nimi={ikoon(kinnitatav)} suurus={20} /></span>
              <span className="rida-tekst">
                <h2>{t("tulud.kas_laekus", { nimi: kinnitatav.nimi.toLowerCase() })}</h2>
                <span className="rida-alltekst">{oodatudTekst() + (kinnitatavKonto ? " · " + kinnitatavKonto.nimi : "")}</span>
              </span>
            </div>
            <Sisend
              ref={kinnitusSummaRef}
              silt={t("vorm.summa")}
              klaviatuur="decimal"
              vaartus={kinnitatavOlek.summa ? kinnitatavOlek.summa.toLocaleString(keel, { useGrouping: false }) : ""}
              lopp={<>€<Ikoon nimi="pliiats" suurus={16} /></>}
              viga={kinnitusViga}
            />
            <Nupp variant="pohi" type="submit">{t("tulud.jah_laekus")}</Nupp>
            <Nupp variant="tekst" onClick={() => kinnitusSummaRef.current.select()}>{t("tulud.summa_oli_teine")}</Nupp>
          </form>
        }
      </AlumineLeht>
    </>
  )
}

export default Tulud
