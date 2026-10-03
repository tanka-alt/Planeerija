// Planeeri.jsx – Planeeri algusvaade (2n): assistendi soovitused, "Küsi assistendilt" teemad (Auto töötab), Minu plaanid.
// R1 "Vaatame koos" avab paneeli "Tõstame raha ümber" (3l), R7 "Peata 3 kuuks" sama kujuga paneeli "Peatame ajutiselt";
// kinnitamisel Teade + "Võta tagasi" (3m).
// Demorežiimis ?olek=korras (R5, disain 4f) ja ?olek=uus (R6, disain 4g) – andmeid ei muudeta
import { useContext, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { kategooriaNimi } from "../../components/kategooriaNimi";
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
  const { tana, kategooriad, aktiivsedSoovitused, plaanid, peidaSoovitus, margiSoovitusedNahtuks, rakendaSoovitus, votaPlaanTagasi, muudaKategooriat, planeerijaSeaded } = andmed;
  const { naitaTeadet } = useContext(TeadeContext);

  // Demorežiimi olekud: "korras" = R1–R4 peidetud (näha R5), "uus" = tehinguid pole (R6, plaane pole)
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
  const naitaPlaanid = olek === "uus" ? [] : plaanid;
  const esimene = nimekiri[0];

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

  // Vihjereast tulles (/planeeri#soovitus-r1-valjas_soomine) keritakse õige kaart ekraani keskele
  const { hash } = useLocation();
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

  // Soovituse tekst tõlkest: summad keele järgi, kategooriad tõlgitud nimega, count jääb arvuks (ainsus/mitmus)
  function tekst(osa) {
    if (!osa) {
      return null;
    }
    const muutujad = {};
    Object.keys(osa.muutujad).forEach(nimi => {
      const vaartus = osa.muutujad[nimi];
      if (vaartus !== null && typeof vaartus === "object") {
        muutujad[nimi] = nimiIdJargi(vaartus.id);
      } else if (typeof vaartus === "number" && nimi !== "count" && nimi !== "protsent") {
        muutujad[nimi] = vormindaSumma(vaartus, keel);
      } else {
        muutujad[nimi] = vaartus;
      }
    });
    return t(osa.voti, muutujad);
  }

  // Kinnitab soovituse, teade + "Võta tagasi" (võtab plaani tagasi)
  function kinnita(soovitus) {
    const plaan = rakendaSoovitus(soovitus);
    setEelvaade(null);
    setPeatus(null);
    let teade = t("planeerija.limiidid_uuendatud_teade");
    if (soovitus.reegel === "R3") {
      teade = t("planeerija.sissemakse_teade", { eesmark: plaan.nimi, summa: vormindaSumma(plaan.uus, keel) });
    }
    if (soovitus.reegel === "R4") {
      teade = plaan.nimi
        ? t("teade.kanne_tehtud", { summa: vormindaSumma(plaan.summa, keel), eesmark: plaan.nimi })
        : t("teade.vaba_rahale", { summa: vormindaSumma(plaan.summa, keel) });
    }
    if (soovitus.reegel === "R7") {
      teade = t("planeerija.peatamine_teade", { eesmark: plaan.nimi, kuupaev: vormindaKuupaev(plaan.kuni, keel) });
    }
    naitaTeadet(teade, () => votaPlaanTagasi(plaan));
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

  // "Võta tagasi" Minu plaanide all
  function votaTagasi(plaan) {
    votaPlaanTagasi(plaan);
    naitaTeadet(t("planeerija.taastatud"));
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
    naitaTeadet(t("kategooriad_leht.limiit_muudetud", { nimi: nimiIdJargi(kategooria.id), summa: vormindaSumma(andmed.limiit, keel) }),
      () => muudaKategooriat(kategooria.id, { limiit: kategooria.limiit }));
  }

  // Plaani rida: nimi ja kirjeldus ("Riided → Väljas söömine", "40 € · 23.09")
  function nimiIdJargi(id) {
    const kategooria = kategooriad.find(k => k.id === id);
    return kategooria ? kategooriaNimi(kategooria, t) : id;
  }
  function plaaniNimi(plaan) {
    if (plaan.tyyp === "limiidid") {
      return nimiIdJargi(plaan.kategooriad[0].id) + " → " + nimiIdJargi(plaan.kategooriad[1].id);
    }
    if (plaan.tyyp === "sissemakse") {
      return t("planeerija.plaan_sissemakse", { eesmark: plaan.nimi });
    }
    if (plaan.tyyp === "suunamine") {
      return plaan.marge + " → " + (plaan.nimi || t("tulud.vaba_raha"));
    }
    if (plaan.tyyp === "peatamine") {
      return t("planeerija.plaan_peatamine", { eesmark: plaan.nimi });
    }
    return t("planeerija.plaan_auto");
  }
  function plaaniKirjeldus(plaan) {
    const kuupaev = new Date(plaan.kuupaev).toLocaleDateString(keel, { day: "2-digit", month: "2-digit" });
    if (plaan.tyyp === "limiidid") {
      return vormindaSumma(plaan.kategooriad[1].uus - plaan.kategooriad[1].praegu, keel) + " · " + kuupaev;
    }
    if (plaan.tyyp === "sissemakse") {
      return t("planeerija.plaan_kuus", { vana: vormindaSumma(plaan.praegu, keel), uus: vormindaSumma(plaan.uus, keel) }) + " · " + kuupaev;
    }
    if (plaan.tyyp === "suunamine") {
      return vormindaSumma(plaan.summa, keel) + " · " + kuupaev;
    }
    if (plaan.tyyp === "peatamine") {
      return t("planeerija.plaan_kuni", { kuupaev: vormindaKuupaev(plaan.kuni, keel) }) + " · " + kuupaev;
    }
    return t("planeerija.kuud", { count: plaan.kuud }) + " · " + t("yldine.kuus", { summa: vormindaSumma(plaan.kuus, keel) }) + " · " + kuupaev;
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

      {/* R1–R4: "Assistent soovitab", soovituste arv ja kaardid */}
      {esimene && esimene.reegel !== "R5" && esimene.reegel !== "R6" &&
        <section className="aken planeeri-soovitused">
          <div className="planeeri-soovitused-pais">
            <Taepiring suurus={28} />
            <h3>{t("soovitus.assistent_soovitab")}</h3>
            <span className="vaike">{nimekiri.length}</span>
          </div>
          {nimekiri.map(soovitus =>
            <SoovitusKaart
              key={soovitus.id}
              id={"soovitus-" + soovitus.id}
              tekst={tekst(soovitus.tekst)}
              miks={tekst(soovitus.pohjendus)}
              pohi={nupp(soovitus, soovitus.tegevused[0])}
              teine={nupp(soovitus, soovitus.tegevused[1])}
            />
          )}
        </section>
      }

      {/* Küsi Planeerijalt: vaba tekst avab vestluse (kui AI on seadetes sees), teemad; Auto käivitab planeerija voo */}
      <Aken pealkiri={t("planeerija.kysi")}>
        {planeerijaSeaded.ai
          ? <form className="vestlus-sisend planeeri-kysi" onSubmit={kysiPlaneerijalt}>
              <label className="peidetud" htmlFor="planeeri-kysi">{t("planeerija.kysi_valja")}</label>
              <input id="planeeri-kysi" ref={kysimusRef} type="text" autoComplete="off" placeholder={t("planeerija.kysi_valja")} />
              <Nupp variant="ikoon" type="submit" silt={t("vestlus.saada")}><Ikoon nimi="kanna" suurus={20} /></Nupp>
            </form>
          : <p className="vaike">{t("planeerija.mida_saavutada")}</p>
        }
        <div className="planeeri-teemad">
          <Link to="/planeeri/auto/1" className="planeeri-teema">{t("valik.auto")}</Link>
          {["reis", "kodu", "muu"].map(teema =>
            <span key={teema} className="planeeri-teema keelatud" aria-disabled="true">
              {t("valik." + teema)}
              <Silt variant="tulekul">{t("yldine.tulekul")}</Silt>
            </span>
          )}
        </div>
        <p className="planeeri-privaatsus"><Ikoon nimi="lukk" suurus={16} />{t("planeerija.andmed_kontol")}</p>
      </Aken>

      {/* Minu plaanid: kinnitatud muudatused, igaühel "Vaata" ja "Võta tagasi"; tühi olek katkendjoonega */}
      <Aken pealkiri={t("planeerija.minu_plaanid")}>
        {naitaPlaanid.length === 0
          ? <p className="planeeri-plaanid-tyhi">{t("planeerija.plaanid_tyhi")}</p>
          : <ul className="planeeri-plaanid">
              {naitaPlaanid.map(plaan =>
                <li key={plaan.id}>
                  <p className="rida-nimi">{plaaniNimi(plaan)}</p>
                  <p className="vaike">{plaaniKirjeldus(plaan)}</p>
                  <div className="planeeri-plaan-nupud">
                    <Nupp variant="teisene" to={plaan.aadress}>{t("planeerija.vaata")}</Nupp>
                    <Nupp variant="teisene" onClick={() => votaTagasi(plaan)}>{t("teade.vota_tagasi")}</Nupp>
                  </div>
                </li>
              )}
            </ul>
        }
      </Aken>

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
      <AlumineLeht avatud={eelvaade !== null} sulge={() => setEelvaade(null)} pealkiri={t("soovitus.tostame")}>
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
              {tekst({ voti: "soovitus.tostame_info", muutujad: { doonor: eelvaade.tekst.muutujad.doonor, jaak: eelvaade.tekst.muutujad.jaak } })}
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
