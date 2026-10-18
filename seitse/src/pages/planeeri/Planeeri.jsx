// Planeeri.jsx – Planeeri algusvaade (2n): Planeerija soovitus ja "Küsi Planeerijalt" (siin plaane koostatakse;
// kinnitatud plaanid on plaanide ajaloos). AI sees (09.10): Planeeri tab on vestlus (tervitus ja valmisküsimused), see leht ainult
// AI väljas ja demo olekutes; vihjereast (#soovitus-id) vestlus selle soovituse kaardiga.
// R1 "Vaatame koos" avab paneeli "Tõstame raha ümber" (3l; kasutamata rahast "Tõstame limiiti"), R7 "Peata 3 kuuks" sama kujuga paneeli "Peatame ajutiselt";
// kinnitamisel Teade + "Võta tagasi" (3m).
// Demorežiimis ?olek=korras (R5, disain 4f) ja ?olek=uus (R6, disain 4g) – andmeid ei muudeta
import { useContext, useEffect, useRef, useState } from "react";
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { kategooriaNimi } from "../../components/kategooriaNimi";
import { soovituseTekst, kinnituseTeade } from "../../components/soovitus";
import { DEMOREZIIM } from "../../seaded";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import { soovitused } from "../../arvutused/assistent";
import { vormindaSumma, vormindaKuupaev } from "../../arvutused/yldine";
import Aken from "../../components/Aken";
import Nupp from "../../components/Nupp";
import Ikoon from "../../components/Ikoon";
import Silt from "../../components/Silt";
import Taepiring from "../../components/Taepiring";
import SoovitusKaart from "../../components/SoovitusKaart";
import NimekirjaRida from "../../components/NimekirjaRida";
import AlumineLeht from "../../components/AlumineLeht";
import KategooriaVorm from "../../components/KategooriaVorm";

function Planeeri() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const navigate = useNavigate();
  const andmed = useContext(EelarveContext);
  const { tana, kategooriad, aktiivsedSoovitused, peidaSoovitus, margiSoovitusedNahtuks, rakendaSoovitus, votaPlaanTagasi, muudaKategooriat, planeerijaSeaded, aiSees } = andmed;
  const { naitaTeadet } = useContext(TeadeContext);

  // Demorežiimi olekud: "korras" = R1–R4 peidetud (näha R5), "uus" = tehinguid pole (R6)
  const [otsing] = useSearchParams();
  const olek = DEMOREZIIM ? otsing.get("olek") : null;
  let nimekiri = aktiivsedSoovitused;
  if (olek === "korras") {
    const koikPeidetud = {};
    aktiivsedSoovitused.forEach(soovitus => {
      koikPeidetud[soovitus.id] = "9999-12-31";
    });
    nimekiri = soovitused(andmed, tana, koikPeidetud);
  }
  if (olek === "uus") {
    nimekiri = soovitused({ ...andmed, tehingud: [] }, tana);
  }
  // Planeerija seadetes soovitused välja lülitatud: soovituste akent pole (ka demo olekutes)
  if (!planeerijaSeaded.naitaSoovitusi) {
    nimekiri = [];
  }
  const esimene = nimekiri[0];

  // Planeeri lehel on korraga üks soovitus: juhuslik valik (valitakse lehe avamisel, iga avamine võib näidata teist);
  // vihjereast tulles (#soovitus-r4-15) just see soovitus. Teised soovitused on oma tabides (PlaneerijaSoovitusKast)
  const [juhuslik] = useState(() => Math.random());
  const { hash } = useLocation();
  const valitud = nimekiri.find(soovitus => "#soovitus-" + soovitus.id === hash) || nimekiri[Math.floor(juhuslik * nimekiri.length)];

  // "Küsi Planeerijalt": küsimus vestlusesse (Vestlus.jsx saadab selle kohe)
  const kysimusRef = useRef();
  function kysiPlaneerijalt(e) {
    e.preventDefault();
    const kusimus = kysimusRef.current.value.trim();
    if (kusimus !== "") {
      navigate("/planeeri/vestlus", { state: { kusimus } });
    }
  }

  // R1 soovitus, mille "Tõstame raha ümber" paneel on lahti (null = kinni)
  const [eelvaade, setEelvaade] = useState(null);

  // R7 soovitus, mille "Peatame ajutiselt" paneel on lahti (null = kinni)
  const [peatus, setPeatus] = useState(null);

  // "Muudan ise": limiidi paneel selle kategooria jaoks (id või null = kinni)
  const [limiitId, setLimiitId] = useState(null);
  const limiidiKategooria = kategooriad.find(k => k.id === limiitId);

  // Kas leht suunab vestlusesse: otsustatakse avamisel (AI-pausi lõpp ei vii kasutajat poolelioleva tegevuse pealt ära,
  // "Küsi Planeerijalt" väli tuleb tagasi kohe)
  const [vestlusesse] = useState(aiSees);

  // Vihjereast tulles (/planeeri#soovitus-r1-valjas_soomine) keritakse õige kaart ekraani keskele
  useEffect(() => {
    const kaart = hash ? document.getElementById(hash.slice(1)) : null;
    if (kaart) {
      kaart.scrollIntoView({ block: "center" });
    }
  }, [hash]);

  // Planeeri lehel käimine märgib soovitused nähtuks (Planeeri mulli täpp kaob); funktsioon ise ei muuda midagi, kui uusi pole
  useEffect(() => {
    margiSoovitusedNahtuks();
  });

  // Soovituse tekst tõlkest (components/soovitus.js, sama mis vestluses)
  function tekst(osa) {
    return soovituseTekst(osa, t, vormindaSumma, keel, nimiIdJargi);
  }

  // Kinnitab soovituse, teade + "Võta tagasi" (võtab plaani tagasi)
  function kinnita(soovitus) {
    const plaan = rakendaSoovitus(soovitus);
    setEelvaade(null);
    setPeatus(null);
    naitaTeadet(kinnituseTeade(soovitus, plaan, t, vormindaSumma, vormindaKuupaev, keel), () => votaPlaanTagasi(plaan));
  }

  // Kaardi nupp: eelvaade, kinnitamine, peitmine (Hiljem, Selge, sulge) või teisele lehele
  function tegevus(soovitus, valik) {
    if (valik.tyyp === "eelvaade" && soovitus.reegel === "R7") {
      setPeatus(soovitus);
    } else if (valik.tyyp === "eelvaade") {
      setEelvaade(soovitus);
    } else if (valik.tyyp === "kinnita") {
      kinnita(soovitus);
    } else if (valik.peidaKuni) {
      peidaSoovitus(soovitus.id, valik.peidaKuni);
    } else if (valik.aadress) {
      navigate(valik.aadress);
    }
  }

  // Nupp kaardile: silt tõlkest (nt "Suuna 60 € kuus") ja vajutus
  function nupp(soovitus, valik) {
    return valik ? { silt: tekst({ voti: valik.voti, muutujad: valik.muutujad || {} }), onClick: () => tegevus(soovitus, valik) } : null;
  }

  // "Muudan ise": eelvaade sulgub ja avaneb limiidi paneel õige kategooriaga
  function muudanIse(kategooriaId) {
    setEelvaade(null);
    setLimiitId(kategooriaId);
  }

  // Limiit salvestatud: paneel sulgub, Teade + "Võta tagasi"
  function salvestaLimiit(andmed) {
    const kategooria = limiidiKategooria;
    muudaKategooriat(kategooria.id, { limiit: andmed.limiit });
    setLimiitId(null);
    const summa = andmed.limiit === null ? t("kategooriad_leht.limiteerimata").toLowerCase() : vormindaSumma(andmed.limiit, keel);
    naitaTeadet(t("kategooriad_leht.limiit_muudetud", { nimi: nimiIdJargi(kategooria.id), summa }),
      () => muudaKategooriat(kategooria.id, { limiit: kategooria.limiit }));
  }

  // Kategooria tõlgitud nimi id järgi (soovituse tekst ja eelvaate read)
  function nimiIdJargi(id) {
    const kategooria = kategooriad.find(k => k.id === id);
    return kategooria ? kategooriaNimi(kategooria, t) : id;
  }
  // R1 eelvaate paneeli read: kategooria ikoon ja nimi, vana summa läbi kriipsutatud → uus
  const eelvaateRead = eelvaade ? eelvaade.muudatused.kategooriad : [];

  // R7 eelvaate read: maas olev eesmärk saab lisa (kuni kuupäevani, uus staatus), teise eesmärgi kuine sissemakse on 0
  let peatuseRead = [];
  if (peatus) {
    const { saaja, peata, kuni } = peatus.muudatused;
    const kuniTekst = vormindaKuupaev(kuni, keel);
    peatuseRead = [
      { id: saaja.eesmarkId, ikoon: "kanna", nimi: saaja.nimi, kuus: saaja.kuus,
        alltekst: t("soovitus.kuni", { kuupaev: kuniTekst }) + " · " + t("eesmark.staatus_" + saaja.staatus.uus) },
      { id: peata.eesmarkId, ikoon: "paus", nimi: peata.nimi, kuus: peata.kuus, alltekst: t("eesmark.peatatud_kuni", { kuupaev: kuniTekst }) }
    ];
  }

  // AI sees: Planeeri tab on vestlus (tervitus ja valmisküsimused); vihjereast (#soovitus-id) avaneb vestlus selle soovituse kaardiga.
  // AI väljas või AI-paus ja demo olekud (?olek=korras / uus): see leht
  if (vestlusesse && !olek) {
    const soovitusId = hash.startsWith("#soovitus-") ? hash.slice("#soovitus-".length) : null;
    return <Navigate to="/planeeri/vestlus" replace state={soovitusId ? { soovitus: soovitusId } : null} />
  }

  return (
    <div className="leht planeeri">
      {/* Päis: pealkiri keskel, paremal Planeerija seaded (mutrivõti) */}
      <div className="planeeri-pais">
        <span></span>
        <h1 className="planeeri-pealkiri">{t("menyy.planeeri")}</h1>
        <Nupp variant="ikoon" silt={t("planeerija.seaded")} to="/planeeri/seaded"><Ikoon nimi="mutrivoti" suurus={20} /></Nupp>
      </div>

      {/* R5: kõik korras (4f) – kaart ise on aken, pealkiri "Assistent" ja sulgemisnupp */}
      {esimene && esimene.reegel === "R5" &&
        <SoovitusKaart
          id={"soovitus-" + esimene.id}
          olek="positiivne"
          pealkiri={t("soovitus.assistent")}
          tekst={tekst(esimene.tekst)}
          sulge={() => tegevus(esimene, esimene.tegevused[0])}
        />
      }

      {/* R6: liiga vähe andmeid (4g) – hall kast kella ikooniga */}
      {esimene && esimene.reegel === "R6" &&
        <section className="aken planeeri-soovitused">
          <div className="planeeri-soovitused-pais">
            <Taepiring suurus={28} />
            <h3>{t("soovitus.assistent_soovitab")}</h3>
          </div>
          <div className="planeeri-vahe-andmeid">
            <span className="rida-ikoon"><Ikoon nimi="aeg" suurus={20} /></span>
            <span className="rida-tekst">
              <span className="rida-nimi">{t("soovitus.r6_pealkiri")}</span>
              <span className="rida-alltekst">{t("soovitus.r6_tekst")}</span>
            </span>
          </div>
        </section>
      }

      {/* R1–R4 (ja R7): "Planeerija soovitab" ja üks soovitus (juhuslik või vihjereast valitud) */}
      {esimene && esimene.reegel !== "R5" && esimene.reegel !== "R6" &&
        <section className="aken planeeri-soovitused">
          <div className="planeeri-soovitused-pais">
            <Taepiring suurus={28} />
            <h3>{t("soovitus.assistent_soovitab")}</h3>
          </div>
          <SoovitusKaart
            key={valitud.id}
            id={"soovitus-" + valitud.id}
            paiseta
            tekst={tekst(valitud.tekst)}
            miks={tekst(valitud.pohjendus)}
            pohi={nupp(valitud, valitud.tegevused[0])}
            teine={nupp(valitud, valitud.tegevused[1])}
          />
        </section>
      }

      {/* Küsi Planeerijalt on lehe allservas (menüüriba kohal); lühikese lehe korral jääb vahele tühi ruum */}
      <div className="planeeri-all">
        {/* Küsi Planeerijalt: vaba tekst avab vestluse (kui AI on seadetes sees); AI väljas: tekst ja teemad (Auto käivitab planeerija voo) */}
        <Aken pealkiri={t("planeerija.kysi")}>
          {aiSees
            ? <form className="vestlus-sisend planeeri-kysi" onSubmit={kysiPlaneerijalt}>
                <label className="peidetud" htmlFor="planeeri-kysi">{t("planeerija.kysi_valja")}</label>
                <input id="planeeri-kysi" ref={kysimusRef} type="text" autoComplete="off" placeholder={t("planeerija.kysi_valja")} />
                <Nupp variant="ikoon" type="submit" silt={t("vestlus.saada")}><Ikoon nimi="kanna" suurus={20} /></Nupp>
              </form>
            : <>
                <p className="vaike">{t("planeerija.mida_saavutada")}</p>
                <div className="planeeri-teemad">
                  <Link to="/planeeri/auto/1" className="planeeri-teema">{t("valik.auto")}</Link>
                  {["reis", "kodu", "muu"].map(teema =>
                    <span key={teema} className="planeeri-teema keelatud" aria-disabled="true">
                      {t("valik." + teema)}
                      <Silt variant="tulekul">{t("yldine.tulekul")}</Silt>
                    </span>
                  )}
                </div>
              </>
          }
          <p className="planeeri-privaatsus"><Ikoon nimi="lukk" suurus={16} />{t("planeerija.andmed_kontol")}</p>
        </Aken>
      </div>

      {/* "Muudan ise": sama limiidi paneel mis kategooria lehel */}
      <AlumineLeht avatud={Boolean(limiidiKategooria)} sulge={() => setLimiitId(null)} pealkiri={t("kategooria.muuda_limiiti")}>
        {limiidiKategooria && <KategooriaVorm key={limiitId} kategooria={limiidiKategooria} ainultLimiit salvesta={salvestaLimiit} />}
      </AlumineLeht>

      {/* R7 eelvaade (sama kuju mis 3l): mõlema eesmärgi uus kuine summa, kinnita või tühista */}
      <AlumineLeht avatud={peatus !== null} sulge={() => setPeatus(null)} pealkiri={t("soovitus.peatame")}>
        {peatus &&
          <>
            <div className="planeeri-tostame">
              {peatuseRead.map(rida =>
                <NimekirjaRida key={rida.id} ikoon={rida.ikoon} nimi={rida.nimi} alltekst={rida.alltekst}>
                  <span className="planeeri-tostame-summa">
                    <s>{vormindaSumma(rida.kuus.praegu, keel)}</s>
                    <Ikoon nimi="nool" suurus={16} />
                    <strong>{vormindaSumma(rida.kuus.uus, keel)}</strong>
                  </span>
                </NimekirjaRida>
              )}
            </div>
            <p className="planeeri-tostame-info">
              <Ikoon nimi="info" suurus={18} />
              {peatus.muudatused.peata.tahtajata
                ? t("soovitus.peata_info", { doonor: peatus.muudatused.peata.nimi, count: peatus.muudatused.kuud })
                : t("soovitus.peata_info_tahtajaga", { doonor: peatus.muudatused.peata.nimi })}
            </p>
            <div className="planeeri-tostame-nupud">
              <Nupp variant="pohi" onClick={() => kinnita(peatus)}>{t("soovitus.kinnita")}</Nupp>
              <Nupp variant="teisene" onClick={() => setPeatus(null)}>{t("yldine.tyhista")}</Nupp>
            </div>
          </>
        }
      </AlumineLeht>

      {/* R1 eelvaade (3l): mis muutub, kinnita või muuda ise (kategooria leht) */}
      <AlumineLeht avatud={eelvaade !== null} sulge={() => setEelvaade(null)}
        pealkiri={eelvaade && eelvaade.muudatused.kasutamata ? t("soovitus.tostame_limiiti") : t("soovitus.tostame")}>
        {eelvaade &&
          <>
            <div className="planeeri-tostame">
              {eelvaateRead.map(rida =>
                <NimekirjaRida key={rida.id} ikoon={(kategooriad.find(k => k.id === rida.id) || {}).ikoon || "muu"} nimi={nimiIdJargi(rida.id)}>
                  <span className="planeeri-tostame-summa">
                    <s>{vormindaSumma(rida.praegu, keel)}</s>
                    <Ikoon nimi="nool" suurus={16} />
                    <strong>{vormindaSumma(rida.uus, keel)}</strong>
                  </span>
                </NimekirjaRida>
              )}
            </div>
            <p className="planeeri-tostame-info">
              <Ikoon nimi="info" suurus={18} />
              {eelvaade.muudatused.kasutamata
                ? t("soovitus.tostame_kasutamata_info", {
                    praegu: vormindaSumma(eelvaade.muudatused.kasutamata.praegu, keel),
                    uus: vormindaSumma(eelvaade.muudatused.kasutamata.uus, keel)
                  })
                : tekst({ voti: "soovitus.tostame_info", muutujad: { doonor: eelvaade.tekst.muutujad.doonor, jaak: eelvaade.tekst.muutujad.jaak } })}
            </p>
            <div className="planeeri-tostame-nupud">
              <Nupp variant="pohi" onClick={() => kinnita(eelvaade)}>{t("soovitus.kinnita")}</Nupp>
              <Nupp variant="teisene" onClick={() => muudanIse(eelvaade.kategooriaId)}>{t("soovitus.muudan_ise")}</Nupp>
            </div>
          </>
        }
      </AlumineLeht>
    </div>
  )
}

export default Planeeri
