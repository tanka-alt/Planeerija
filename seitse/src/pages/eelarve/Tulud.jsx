// Tulud.jsx – Eelarve lehe "Tulud" vaade (disain 3a–3c): laekunud kokku, tuluallikad, suunamata lisatulu,
// järgmine palk, viimased 6 kuud; tuluallika lisamine ja oodatud tulu kinnitamine.
// Iga laekunud tuluallika (ka tuluallikata "Muu tulu") all "Näita kõiki" avab selle perioodi laekumised
import { useContext, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import { periood, paeviPalgapaevani, jargminePalgapaev, paevPerioodis, laekunudTulud, suunamataTulud, tuluallikaOlek, laekumisedPerioodis, uuemEnne, tuludKuudeKaupa, pohituluStabiilne } from "../../arvutused/eelarve";
import { protsent, vormindaSumma, loeSumma, umarda } from "../../arvutused/yldine";
import Aken from "../../components/Aken";
import FookusAken from "../../components/FookusAken";
import Nupp from "../../components/Nupp";
import Silt from "../../components/Silt";
import Ikoon from "../../components/Ikoon";
import Sisend from "../../components/Sisend";
import { kerVeani } from "../../components/kerVeani";
import NimekirjaRida from "../../components/NimekirjaRida";
import AlumineLeht from "../../components/AlumineLeht";
import LisaTuluallikas from "../../components/LisaTuluallikas";
import VihjeRida from "../../components/VihjeRida";
import TuluSuunamine from "./TuluSuunamine";

function Tulud() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const { tana, kasutaja, tuluallikad, tehingud, kontod, lisaTehing, kustutaTehing, aktiivsedSoovitused } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);

  // Tuluallika lisamise paneel, muudetav tuluallikas (null = muutmise paneel on kinni) ja kinnitatav oodatud tuluallikas (null = kinnituse aken on kinni)
  const [lisaAvatud, setLisaAvatud] = useState(false);
  const [muudetav, setMuudetav] = useState(null);
  const [kinnitatav, setKinnitatav] = useState(null);
  const [kinnitusViga, setKinnitusViga] = useState("");
  const kinnitusSummaRef = useRef();

  // Tuluallikad, mille laekumised on lahti ("Näita kõiki"): allika id või "muu"
  const [lahti, setLahti] = useState([]);

  // Arvutused failist arvutused/eelarve.js
  const { algus, lopp } = periood(tana, kasutaja.palgapaev);
  const laekunud = laekunudTulud(tehingud, tuluallikad, algus, lopp);
  const suunamata = suunamataTulud(tehingud).sort(uuemEnne)[0];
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

  // Tuluallika rea alltekst: püsival hall silt "Püsiv" + "iga kuu 10. kuupäeval"; "Ebaregulaarne · ei arvestata ette", "Kord aastas · aprillis"
  function alltekst(allikas) {
    if (allikas.sagedus === "aasta") {
      return t("tulud.sagedus_aasta") + " · " + t("kuud_ines." + allikas.kuu);
    }
    let tekst = allikas.arvestaEtte ? t("tulud.arvestatakse_ette") : t("tulud.ei_arvestata_ette");
    if (allikas.sagedus === "kuu") {
      tekst = t("tulud.iga_kuu", { paev: allikas.paev });
    }
    if (allikas.sagedus === "kaks_nadalat") {
      tekst = t("tulud.iga_2_nadalat");
    }
    if (allikas.tyyp === "pysiv") {
      return <><Silt variant="hall">{t("tulud.pysiv")}</Silt>{tekst}</>;
    }
    return t("tulud." + allikas.tyyp) + " · " + tekst;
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

  // "Näita kõiki" lahti / kinni
  function lahtiKinni(voti) {
    setLahti(vanad => vanad.includes(voti) ? vanad.filter(v => v !== voti) : vanad.concat(voti));
  }

  // Tuluallikad ekraanile: igal oma laekumised perioodis; tuluallikata tulud ("Muu tulu") eraldi reana, kui neid on.
  // Järjekord: kõigepealt püsivad (palk), siis uuem ees: viimati laekunud allikas üleval; laekumiseta allikad
  // (oodatud, kord aastas) nende all, hiljem lisatud ees
  const read = tuluallikad.map(allikas => ({ voti: allikas.id, allikas, laekumised: laekumisedPerioodis(tehingud, allikas.id, algus, lopp) }));
  const muuTulud = laekumisedPerioodis(tehingud, null, algus, lopp);
  if (muuTulud.length > 0) {
    read.push({ voti: "muu", allikas: null, laekumised: muuTulud });
  }
  read.sort((a, b) => {
    const aPysiv = a.allikas !== null && a.allikas.tyyp === "pysiv";
    const bPysiv = b.allikas !== null && b.allikas.tyyp === "pysiv";
    if (aPysiv !== bPysiv) {
      return aPysiv ? -1 : 1;
    }
    if (a.laekumised.length > 0 && b.laekumised.length > 0) {
      return uuemEnne(a.laekumised[0], b.laekumised[0]);
    }
    if (a.laekumised.length > 0 || b.laekumised.length > 0) {
      return a.laekumised.length > 0 ? -1 : 1;
    }
    return b.allikas.id - a.allikas.id;
  });

  // Oodatud tulu kinnitamine (3c): summa (eeltäidetud, muudetav) peab olema suurem kui 0, siis lisatakse tulu tehing
  function kinnita(e) {
    e.preventDefault();
    kerVeani(e);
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
    naitaTeadet(t("teade.tulu_lisatud"), () => kustutaTehing({ ...tehing, id }));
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
      {/* Veebis kaks veergu (8 Veeb Eelarve · Tulud): vasakul laekunud, tuluallikad, suunamine; paremal järgmine palk, viimased 6 kuud */}
      <div className="veerud">
        <div className="veerg">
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

          {/* Tuluallikad: päises "+ Lisa tuluallikas"; oodatud rida avab kinnituse akna, teised muutmise (ja kustutamise) paneeli */}
          <Aken
            pealkiri={t("tulud.tuluallikad")}
            info={t("info.tuluallikad")}
            tegevus={<Nupp variant="lisa" onClick={() => setLisaAvatud(true)}>{t("tulud.lisa_tuluallikas")}</Nupp>}
          >
            <div className="tuluallikad">
              {read.map(({ voti, allikas, laekumised }) => {
                // "Muu tulu" on alati laekunud (rida on ainult siis, kui laekumisi on)
                const olek = allikas ? tuluallikaOlek(allikas, tehingud, algus, lopp) : { olek: "laekunud", kuupaev: laekumised[0].kuupaev };
                // Laekunud: perioodi laekumised kokku (nt Lisatöö mitu projekti), muidu oodatud summa
                const summa = laekumised.length > 0 ? umarda(laekumised.reduce((kokku, tehing) => kokku + tehing.summa, 0)) : olek.summa;
                return (
                  <div key={voti} className="tuluallikas">
                    <NimekirjaRida
                      ikoon={allikas ? ikoon(allikas) : "pluss"}
                      nimi={allikas ? allikas.nimi : t("tehing.muu_tulu")}
                      alltekst={allikas ? alltekst(allikas) : t("tulud.ebaregulaarne") + " · " + t("tulud.ei_arvestata_ette")}
                      onClick={allikas ? () => (olek.olek === "oodatud" ? setKinnitatav(allikas) : setMuudetav(allikas)) : undefined}
                    >
                      <span className="rida-summa">{summa ? vormindaSumma(summa, keel) : "—"}</span>
                      <Silt variant={olek.olek === "laekunud" ? "edu" : "hall"} ikoon={olek.olek === "laekunud" ? "linnuke" : null}>
                        {olekuTekst(olek)}
                      </Silt>
                    </NimekirjaRida>

                    {/* "Näita kõiki" (ainult kui laekumisi on vähemalt 2): selle perioodi laekumised (kuupäev, märge, summa), uuem ees */}
                    {laekumised.length > 1 &&
                      <>
                        <button type="button" className={lahti.includes(voti) ? "tulu-laekumised-nupp lahti" : "tulu-laekumised-nupp"} aria-expanded={lahti.includes(voti)} onClick={() => lahtiKinni(voti)}>
                          {lahti.includes(voti) ? t("tulud.peida") : t("tulud.naita_koiki", { count: laekumised.length })}
                          <Ikoon nimi="edasi" suurus={14} />
                        </button>
                        {lahti.includes(voti) &&
                          <ul className="tulu-laekumised">
                            {laekumised.map(tehing =>
                              <li key={tehing.id}>
                                <span className="tulu-laekumine-tekst">{lyhikeKuupaev(tehing.kuupaev) + (tehing.marge ? " · " + tehing.marge : "")}</span>
                                <span className="tulu-laekumine-summa">{vormindaSumma(tehing.summa, keel, true)}</span>
                              </li>
                            )}
                          </ul>
                        }
                      </>
                    }
                  </div>
                )
              })}
            </div>
          </Aken>

          {/* Suunamata lisatulu (uusim): kui palju ja kuhu (TuluSuunamine.jsx); järgmise tuluga algab aken algusest (key) */}
          {suunamata && <TuluSuunamine key={suunamata.id} tehing={suunamata} />}
          {suunamata && aktiivsedSoovitused.some(soovitus => soovitus.id === "r4-" + suunamata.id) && <VihjeRida soovitus={"r4-" + suunamata.id} />}
        </div>
        <div className="veerg">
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
        </div>
      </div>

      {/* Tuluallika lisamine (3b); vorm on olemas ainult avatud ajal, et väljad oleksid tühjad */}
      <AlumineLeht avatud={lisaAvatud} sulge={() => setLisaAvatud(false)} pealkiri={t("tulud.uus_tuluallikas")}>
        {lisaAvatud && <LisaTuluallikas sulge={() => setLisaAvatud(false)} />}
      </AlumineLeht>

      {/* Tuluallika muutmine ja kustutamine (sama vorm, nagu Eelarve menüüs "Tulud ja palgapäev") */}
      <AlumineLeht avatud={muudetav !== null} sulge={() => setMuudetav(null)} pealkiri={t("tulud.muuda_tuluallikat")}>
        {muudetav && <LisaTuluallikas key={muudetav.id} allikas={muudetav} sulge={() => setMuudetav(null)} />}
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
              kohustuslik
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
