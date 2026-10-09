// Alustamine.jsx – onboarding 5 sammus (/alustamine/1–5): sissetulek ja palgapäev, püsikulud, eelarved, esimene eesmärk, kokkuvõte
// Iga samm on otse avatav: kui eelmiste sammude andmeid pole, kasutatakse näidisväärtusi (sissetulek 2100, palgapäev 10)
import { useContext, useRef, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { sissetulek, pysikuludKokku, vabaRaha, limiididKokku, jaabEesmarkidele } from "../../arvutused/eelarve";
import { vabaVarv } from "../../arvutused/eesmargid";
import { loeSumma, vormindaSumma } from "../../arvutused/yldine";
import naidisandmed from "../../andmed/naidisandmed";
import Aken from "../../components/Aken";
import PalgapaevaValik from "../../components/PalgapaevaValik";
import Nupp from "../../components/Nupp";
import Ikoon from "../../components/Ikoon";
import Sisend from "../../components/Sisend";
import VormiViga from "../../components/VormiViga";
import { kerVeani } from "../../components/kerVeani";
import Luliti from "../../components/Luliti";
import Sammunaidik from "../../components/Sammunaidik";
import ValikKaart from "../../components/ValikKaart";
import FookusAken from "../../components/FookusAken";
import AlumineLeht from "../../components/AlumineLeht";
import PysikuluVorm from "../../components/PysikuluVorm";
import KategooriaVorm from "../../components/KategooriaVorm";
import { pysikuluNimi } from "../../components/pysikuluNimi";
import { kategooriaNimi } from "../../components/kategooriaNimi";
import EesmargiVorm from "../eesmargid/EesmargiVorm";

// Eeltäidetud püsikulud (samad mis näidisandmetes), Liising ja Kindlustus alguses väljas
const algusPysikulud = [
  { id: 1, nimi: "Üür", ikoon: "yyr", summa: 650, maksepaev: 1, sees: true },
  { id: 2, nimi: "Kommunaalid", ikoon: "kommunaalid", summa: 120, maksepaev: 15, sees: true },
  { id: 3, nimi: "Telefon ja internet", ikoon: "telefon", summa: 35, maksepaev: 20, sees: true },
  { id: 4, nimi: "Tellimused", ikoon: "tellimused", summa: 30, maksepaev: 5, sees: true },
  { id: 5, nimi: "Liising", ikoon: "liising", summa: null, maksepaev: null, sees: false },
  { id: 6, nimi: "Kindlustus", ikoon: "kindlustus", summa: null, maksepaev: null, sees: false }
];

// Eeltäidetud eelarved (kategooriad): Toit sees (näidisandmete limiit), Transport ja Meelelahutus alguses väljas; teised lisab kasutaja ise
const algusEelarved = [
  { id: "toit", nimi: "Toit", ikoon: "toit", limiit: 350, kaitstud: true, sees: true },
  { id: "transport", nimi: "Transport", ikoon: "transport", limiit: null, kaitstud: false, sees: false },
  { id: "meelelahutus", nimi: "Meelelahutus", ikoon: "meelelahutus", limiit: null, kaitstud: false, sees: false }
];

// Esimese eesmärgi valikud: ikoon, värv ruudul ja vaikimisi sihtsumma (saab kohe muuta)
const eesmargiValikud = [
  { vaartus: "reis", ikoon: "fly", varv: "eukalypt", sihtsumma: 1000 },
  { vaartus: "kodu", ikoon: "home", varv: "roosa", sihtsumma: 3000 },
  { vaartus: "auto", ikoon: "car", varv: "mauve", sihtsumma: 3000 }
];

function Alustamine() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const navigate = useNavigate();
  const { kasutaja, tuluallikad, eesmargid, alusta } = useContext(EelarveContext);

  // Mitmes samm (1–5) tuleb aadressist; sammude vahel olek säilib, sest leht jääb samaks
  const samm = Number(useParams().samm);

  // 1. Sissetulek (loetakse "Edasi" vajutamisel olekusse) ja palgapäev; alguses olemasolevad andmed (uuel kasutajal tühi)
  const sissetulekRef = useRef();
  const [sissetulekSumma, setSissetulekSumma] = useState(sissetulek(tuluallikad));
  const [palgapaev, setPalgapaev] = useState(kasutaja.palgapaev || naidisandmed.kasutaja.palgapaev);
  const [sissetulekViga, setSissetulekViga] = useState("");

  // 2. Püsikulud (sees/väljas ja summad) ning oma püsikulu lisamise paneel
  const [pysikulud, setPysikulud] = useState(algusPysikulud);
  const [pysikuluViga, setPysikuluViga] = useState("");
  const [lisaAvatud, setLisaAvatud] = useState(false);

  // 3. Eelarved (sees/väljas ja limiidid) ning oma eelarve lisamise paneel (sama vorm mis Eelarve lehel "+ Lisa eelarve")
  const [eelarved, setEelarved] = useState(algusEelarved);
  const [eelarveViga, setEelarveViga] = useState("");
  const [eelarveLisaAvatud, setEelarveLisaAvatud] = useState(false);

  // 4. Esimene eesmärk ("" = jätsin vahele, "oma" = "Lisa" kaudu eesmärgi vormis tehtud) ja selle sihtsumma
  const sihtsummaRef = useRef();
  const [eesmarkValik, setEesmarkValik] = useState("reis");
  const [sihtsumma, setSihtsumma] = useState(1000);
  const [sihtsummaViga, setSihtsummaViga] = useState("");

  // 4. Oma eesmärk: "Lisa" avab paneelis sama vormi mis "Uus eesmärk" (nimi, ikoon, värv, pilt, summa, tähtaeg, kutsutud)
  const [vormAvatud, setVormAvatud] = useState(false);
  const [omaEesmark, setOmaEesmark] = useState(null);

  // Kokkuvõtte numbrid (kõik arvutused failist arvutused/eelarve.js). Kui samm 5 avati otse ja sissetulekut pole
  // sisestatud, kasutatakse näidisandmete sissetulekut (2100), et leht näeks õige välja
  const sissetulekKokku = sissetulekSumma > 0 ? sissetulekSumma : sissetulek(naidisandmed.tuluallikad);
  const sees = pysikulud.filter(pysikulu => pysikulu.sees);
  const vaba = vabaRaha(sissetulekKokku, pysikuludKokku(sees));
  const limiidid = eelarved.filter(eelarve => eelarve.sees);

  // Valikud: Reis, Kodu, Auto ja pärast "Lisa" ka oma eesmärk (vormis valitud ikoon ja värv)
  const valikud = omaEesmark
    ? eesmargiValikud.concat({ vaartus: "oma", ikoon: omaEesmark.ikoon, varv: omaEesmark.varv, sihtsumma: omaEesmark.sihtsumma })
    : eesmargiValikud;
  const valitudEesmark = valikud.find(valik => valik.vaartus === eesmarkValik);

  // Eesmärgi nimi: oma eesmärgil vormis kirjutatud, muidu tõlge (Reis, Kodu, Auto)
  function eesmargiNimi(valik) {
    return valik.vaartus === "oma" ? omaEesmark.nimi : t("valik." + valik.vaartus);
  }

  // Järgmisele või eelmisele sammule (uus aadress), leht üles
  function mineSammule(uus) {
    navigate("/alustamine/" + uus);
    window.scrollTo(0, 0);
  }

  // Tagasi: eelmine samm, esimesel sammul eelmine leht
  function tagasi() {
    if (samm === 1) {
      navigate(-1);
      return;
    }
    mineSammule(samm - 1);
  }

  // 1. Kontrollib sissetulekut (tühi või 0 → viga nagu disainis 2c)
  function edasiSissetulekust(e) {
    kerVeani(e);
    const summa = loeSumma(sissetulekRef.current.value);
    if (summa === null || summa <= 0) {
      setSissetulekViga(t("vead.summa_tyhi"));
      return;
    }
    setSissetulekViga("");
    setSissetulekSumma(summa);
    mineSammule(2);
  }

  // 2. Muudab ühte püsikulu (summa või sees/väljas)
  function muudaPysikulu(id, muutus) {
    setPysikulud(pysikulud.map(pysikulu => pysikulu.id === id ? { ...pysikulu, ...muutus } : pysikulu));
    setPysikuluViga("");
  }

  // 2. Igal sisse lülitatud püsikulul peab olema summa
  function edasiPysikuludest(e) {
    kerVeani(e);
    if (sees.some(pysikulu => !(pysikulu.summa > 0))) {
      setPysikuluViga(t("vead.pysikulu_summa"));
      return;
    }
    mineSammule(3);
  }

  // 3. Muudab ühte eelarvet (limiit või sees/väljas)
  function muudaEelarvet(id, muutus) {
    setEelarved(eelarved.map(eelarve => eelarve.id === id ? { ...eelarve, ...muutus } : eelarve));
    setEelarveViga("");
  }

  // 3. Igal sisse lülitatud valmis eelarvel (Toit, Transport, Meelelahutus) peab olema limiit; ise lisatud võib olla limiteerimata
  function vajabLimiiti(eelarve) {
    return eelarve.sees && !eelarve.id.startsWith("oma-") && !(eelarve.limiit > 0);
  }
  function edasiEelarvetest(e) {
    kerVeani(e);
    if (eelarved.some(vajabLimiiti)) {
      setEelarveViga(t("vead.eelarve_limiit"));
      return;
    }
    mineSammule(4);
  }

  // 3. Oma eelarve (KategooriaVorm: nimi, ikoon, limiit), kohe sees; id nagu Provideri lisaKategooria() ("oma-1", "oma-2" …)
  function lisaEelarve(andmed) {
    const omad = eelarved.filter(eelarve => eelarve.id.startsWith("oma-")).length;
    setEelarved(eelarved.concat({ ...andmed, id: "oma-" + (omad + 1), kaitstud: false, sees: true }));
    setEelarveViga("");
    setEelarveLisaAvatud(false);
  }

  // 2. Oma püsikulu lisamine paneelist: nimi ja summa kohustuslikud
  // 2. Oma püsikulu (sama vorm mis püsikulude lehel, ikoon valitakse vormis), kohe sees
  function lisaPysikulu(andmed) {
    const id = Math.max(0, ...pysikulud.map(pysikulu => pysikulu.id)) + 1;
    setPysikulud(pysikulud.concat({ ...andmed, id, sees: true }));
    setPysikuluViga("");
    setLisaAvatud(false);
  }

  // 4. Teise eesmärgi valimisel vahetub sihtsumma selle vaikesumma vastu
  function valiEesmark(vaartus) {
    const valik = valikud.find(el => el.vaartus === vaartus);
    setEesmarkValik(vaartus);
    setSihtsumma(valik.sihtsumma);
    setSihtsummaViga("");
    // Kui väli on juba ekraanil, vahetatakse ka selle sisu (defaultValue mõjub ainult esimesel korral)
    if (sihtsummaRef.current) {
      sihtsummaRef.current.value = valik.sihtsumma.toLocaleString(keel, { useGrouping: false });
    }
  }

  // 4. Eesmärgi vormis "Loo eesmärk": oma eesmärk tuleb valikute hulka ja on kohe valitud (uus "Lisa" asendab selle)
  function lisaOmaEesmark(andmed) {
    setOmaEesmark(andmed);
    setEesmarkValik("oma");
    setSihtsummaViga("");
    setVormAvatud(false);
  }

  // 4. Kontrollib sihtsummat (Reis, Kodu, Auto; oma eesmärgi väljad kontrollis juba vorm)
  function edasiEesmargist(e) {
    kerVeani(e);
    if (eesmarkValik !== "" && eesmarkValik !== "oma") {
      const summa = loeSumma(sihtsummaRef.current.value);
      if (summa === null || summa <= 0) {
        setSihtsummaViga(t("vead.summa_positiivne"));
        return;
      }
      setSihtsumma(summa);
    }
    mineSammule(5);
  }

  // 4. "Jätan vahele": eesmärki ei looda
  function jataVahele() {
    setEesmarkValik("");
    mineSammule(5);
  }

  // 5. "Alustame": salvestab kõik Contexti, märgib alustamise tehtuks ja viib Ülevaatele
  function alustame() {
    // Püsiv tulu (palk) saab uue summa ja palgapäeva; kui seda pole, lisatakse
    const palk = tuluallikad.find(allikas => allikas.tyyp === "pysiv");
    const uuedTulud = palk
      ? tuluallikad.map(allikas => allikas.id === palk.id ? { ...allikas, summa: sissetulekKokku, paev: palgapaev } : allikas)
      : tuluallikad.concat({ id: Math.max(0, ...tuluallikad.map(allikas => allikas.id)) + 1, nimi: "Palk", tyyp: "pysiv", summa: sissetulekKokku,
          sagedus: "kuu", paev: palgapaev, konto: "palgakonto", arvestaEtte: true });

    // Esimene eesmärk: oma eesmärk vormi andmetega või valik vaikesumma / kasutaja summaga ja järgmise vaba värviga
    const uusId = Math.max(0, ...eesmargid.map(eesmark => eesmark.id)) + 1;
    let uuedEesmargid = eesmargid;
    if (eesmarkValik === "oma") {
      uuedEesmargid = eesmargid.concat({ ...omaEesmark, id: uusId, kogutud: 0, liikmed: [] });
    } else if (valitudEesmark) {
      uuedEesmargid = eesmargid.concat({
        id: uusId,
        nimi: t("valik." + valitudEesmark.vaartus),
        ikoon: valitudEesmark.ikoon,
        varv: vabaVarv(eesmargid),
        pilt: null,
        sihtsumma,
        kogutud: 0,
        tahtaeg: null,
        plaanitudKuus: 0,
        liikmed: []
      });
    }

    alusta({
      kasutaja: { ...kasutaja, palgapaev, alustatud: true },
      tuluallikad: uuedTulud,
      pysikulud: sees.map(pysikulu => ({ id: pysikulu.id, nimi: pysikulu.nimi, ikoon: pysikulu.ikoon, summa: pysikulu.summa, maksepaev: pysikulu.maksepaev })),
      kategooriad: limiidid.map(eelarve => ({ id: eelarve.id, nimi: eelarve.nimi, ikoon: eelarve.ikoon, limiit: eelarve.limiit, kaitstud: eelarve.kaitstud })),
      eesmargid: uuedEesmargid
    });
    navigate("/");
  }

  // Vale samm aadressis (nt /alustamine/9) → esimene samm
  if (!(samm >= 1 && samm <= 5)) {
    return <Navigate to="/alustamine/1" replace />
  }

  return (
    <div className="leht alustamine">
      {/* Veebis vasakul pilt (nagu sisselogimisel), mobiilis peidus */}
      <div className="sisselogimine-pilt alustamine-pilt" aria-hidden="true"></div>

      <div className="alustamine-sisu">
        {/* Päis: tagasi, sammunäidik ja "1/5" */}
        <div className="alustamine-pais">
          <Nupp variant="ikoon" silt={t("yldine.tagasi")} onClick={tagasi}><Ikoon nimi="tagasi" suurus={20} /></Nupp>
          <Sammunaidik samm={samm} kokku={5} />
          <span className="alustamine-samm" aria-hidden="true">{samm}/5</span>
        </div>

        {/* 1. Sissetulek ja palgapäev (2b, 2c) */}
        {samm === 1 &&
          <>
            <div className="alustamine-pealkiri">
              <h1>{t("alustamine.pealkiri")}</h1>
              <p>{t("alustamine.sissetulek_tekst")}</p>
            </div>

            <Aken>
              <div className="alustamine-sissetulek">
                <Sisend
                  ref={sissetulekRef}
                  silt={t("alustamine.sissetulek")}
                  klaviatuur="decimal"
                  vaartus={sissetulekSumma > 0 ? sissetulekSumma.toLocaleString(keel, { useGrouping: false }) : ""}
                  kohatait="0"
                  lopp="€"
                  viga={sissetulekViga}
                  kohustuslik
                />
              </div>
            </Aken>

            <Aken>
              <div className="alustamine-silt-rida">
                <span className="sisend-silt">{t("alustamine.palgapaev")}</span>
                <span className="vaike">{t("alustamine.kuupaev")}</span>
              </div>
              <PalgapaevaValik valitud={palgapaev} muuda={setPalgapaev} silt={t("alustamine.palgapaev")} />
            </Aken>

            {/* Miks palgapäev loeb: periood palgapäevast järgmise palgapäeva eelse päevani */}
            <Aken>
              <div className="alustamine-miks">
                <span className="alustamine-miks-ikoon"><Ikoon nimi="kalender" suurus={20} /></span>
                <div>
                  <p className="alustamine-miks-pealkiri">{t("alustamine.miks_pealkiri")}</p>
                  <p className="alustamine-miks-tekst">
                    {palgapaev === 1 ? t("alustamine.miks_tekst_1") : t("alustamine.miks_tekst", { algus: palgapaev, lopp: palgapaev - 1 })}
                    {palgapaev > 28 && " " + t("alustamine.miks_lyhem")}
                  </p>
                </div>
              </div>
            </Aken>

            <div className="alustamine-vahe"></div>
            <VormiViga viga={sissetulekViga} />
            <Nupp variant="pohi" onClick={edasiSissetulekust}>{t("alustamine.edasi")}</Nupp>
          </>
        }

        {/* 2. Püsikulud: lülitid ja muudetavad summad, all kokku (2d) */}
        {samm === 2 &&
          <>
            <div className="alustamine-pealkiri">
              <h1>{t("alustamine.pysikulud_pealkiri")}</h1>
              <p>{t("alustamine.pysikulud_tekst")}</p>
            </div>

            <div className="pysikulu-read">
              {pysikulud.map(pysikulu =>
                <div key={pysikulu.id} className={pysikulu.sees ? "pysikulu-rida" : "pysikulu-rida valjas"}>
                  <span className="rida-ikoon"><Ikoon nimi={pysikulu.ikoon} suurus={20} /></span>
                  <span className="pysikulu-nimi">{pysikuluNimi(pysikulu, t)}</span>
                  <label className="pysikulu-summa">
                    <span className="peidetud">{t("alustamine.summa_silt", { nimi: pysikuluNimi(pysikulu, t) })}</span>
                    <input
                      inputMode="decimal"
                      placeholder="—"
                      disabled={!pysikulu.sees}
                      defaultValue={pysikulu.summa === null ? "" : pysikulu.summa.toLocaleString(keel, { useGrouping: false })}
                      onChange={e => muudaPysikulu(pysikulu.id, { summa: loeSumma(e.target.value) })}
                      aria-invalid={pysikuluViga && pysikulu.sees && !(pysikulu.summa > 0) ? "true" : "false"}
                    />
                    €
                    {pysikulu.sees && <Ikoon nimi="pliiats" suurus={14} />}
                  </label>
                  <Luliti sees={pysikulu.sees} silt={pysikuluNimi(pysikulu, t)} muuda={uus => muudaPysikulu(pysikulu.id, { sees: uus })} />
                </div>
              )}
            </div>
            {pysikuluViga && <p className="sisend-viga" role="alert"><Ikoon nimi="viga" suurus={16} />{pysikuluViga}</p>}

            <div className="alustamine-lisa">
              <Nupp variant="tekst" onClick={() => setLisaAvatud(true)}><Ikoon nimi="pluss" suurus={18} />{t("alustamine.lisa_oma")}</Nupp>
            </div>

            <div className="alustamine-vahe"></div>
            <Aken>
              <div className="alustamine-kokku">
                <span>{t("alustamine.pysikulud_kokku")}</span>
                <span className="alustamine-kokku-summa">{vormindaSumma(pysikuludKokku(sees), keel)}</span>
              </div>
              <VormiViga viga={pysikuluViga} />
              <Nupp variant="pohi" onClick={edasiPysikuludest}>{t("alustamine.edasi")}</Nupp>
            </Aken>

            {/* Oma püsikulu lisamine (3i, sama vorm mis püsikulude lehel); vorm on olemas ainult avatud ajal, et väljad oleksid tühjad */}
            <AlumineLeht avatud={lisaAvatud} sulge={() => setLisaAvatud(false)} pealkiri={t("pysikulud.lisa")}>
              {lisaAvatud && <PysikuluVorm salvesta={lisaPysikulu} />}
            </AlumineLeht>
          </>
        }

        {/* 3. Eelarved: nagu püsikulud (lülitid ja muudetavad limiidid), "+ Lisa eelarve", all kokku ja eesmärkidele jääv raha */}
        {samm === 3 &&
          <>
            <div className="alustamine-pealkiri">
              <h1>{t("alustamine.eelarved_pealkiri")}</h1>
              <p>{t("alustamine.eelarved_tekst")}</p>
            </div>

            <div className="pysikulu-read">
              {eelarved.map(eelarve =>
                <div key={eelarve.id} className={eelarve.sees ? "pysikulu-rida" : "pysikulu-rida valjas"}>
                  <span className="rida-ikoon"><Ikoon nimi={eelarve.ikoon} suurus={20} /></span>
                  <span className="pysikulu-nimi">{kategooriaNimi(eelarve, t)}</span>
                  <label className="pysikulu-summa">
                    <span className="peidetud">{t("alustamine.limiit_silt", { nimi: kategooriaNimi(eelarve, t) })}</span>
                    <input
                      inputMode="decimal"
                      placeholder="—"
                      disabled={!eelarve.sees}
                      defaultValue={eelarve.limiit === null ? "" : eelarve.limiit.toLocaleString(keel, { useGrouping: false })}
                      onChange={e => muudaEelarvet(eelarve.id, { limiit: loeSumma(e.target.value) })}
                      aria-invalid={eelarveViga && vajabLimiiti(eelarve) ? "true" : "false"}
                    />
                    €
                    {eelarve.sees && <Ikoon nimi="pliiats" suurus={14} />}
                  </label>
                  <Luliti sees={eelarve.sees} silt={kategooriaNimi(eelarve, t)} muuda={uus => muudaEelarvet(eelarve.id, { sees: uus })} />
                </div>
              )}
            </div>
            {eelarveViga && <p className="sisend-viga" role="alert"><Ikoon nimi="viga" suurus={16} />{eelarveViga}</p>}

            <div className="alustamine-lisa">
              <Nupp variant="tekst" onClick={() => setEelarveLisaAvatud(true)}><Ikoon nimi="pluss" suurus={18} />{t("kategooriad_leht.lisa")}</Nupp>
            </div>

            <div className="alustamine-vahe"></div>
            <Aken>
              <div className="alustamine-kokku">
                <span>{t("alustamine.eelarved_kokku")}</span>
                <span className="alustamine-kokku-summa">{vormindaSumma(limiididKokku(limiidid), keel)}</span>
              </div>
              <p className={limiididKokku(limiidid) > vaba ? "vaike alustamine-hoiatus" : "vaike"}>
                {limiididKokku(limiidid) > vaba
                  ? t("alustamine.eelarved_ule", { vaba: vormindaSumma(vaba, keel) })
                  : t("alustamine.eelarved_jaab", { vaba: vormindaSumma(vaba, keel), summa: vormindaSumma(jaabEesmarkidele(vaba, limiidid), keel) })}
              </p>
              <VormiViga viga={eelarveViga} />
              <Nupp variant="pohi" onClick={edasiEelarvetest}>{t("alustamine.edasi")}</Nupp>
            </Aken>

            {/* Oma eelarve lisamine (sama vorm mis Eelarve lehel), eelvaateta, sest Contextis pole veel kasutaja numbreid */}
            <AlumineLeht avatud={eelarveLisaAvatud} sulge={() => setEelarveLisaAvatud(false)} pealkiri={t("kategooriad_leht.lisa")}>
              {eelarveLisaAvatud && <KategooriaVorm eelvaateta salvesta={lisaEelarve} />}
            </AlumineLeht>
          </>
        }

        {/* 4. Esimene eesmärk (2e) ja selle sihtsumma */}
        {samm === 4 &&
          <>
            <div className="alustamine-pealkiri">
              <h1>{t("alustamine.eesmargi_kysimus")}</h1>
              <p>{t("alustamine.eesmargi_tekst")}</p>
            </div>

            <ValikKaart
              nimi="esimene-eesmark"
              silt={t("alustamine.eesmargi_kysimus")}
              valikud={valikud.map(valik => ({ vaartus: valik.vaartus, silt: eesmargiNimi(valik), ikoon: valik.ikoon, varv: valik.varv }))}
              valitud={eesmarkValik}
              muuda={valiEesmark}
            >
              {/* Oma eesmärk: avab paneelis eesmärgi vormi (nagu Eesmärgid → Uus eesmärk) */}
              <button type="button" className="valik-lisa" onClick={() => setVormAvatud(true)}>
                <Ikoon nimi="pluss" suurus={22} />
                {t("alustamine.lisa")}
              </button>
            </ValikKaart>

            {/* Sihtsumma Reisil, Kodul ja Autol (oma eesmärgi summa on vormis) */}
            {valitudEesmark && eesmarkValik !== "oma" &&
              <Aken>
                <Sisend
                  ref={sihtsummaRef}
                  silt={t("alustamine.sihtsumma")}
                  klaviatuur="decimal"
                  vaartus={sihtsumma.toLocaleString(keel, { useGrouping: false })}
                  lopp="€"
                  viga={sihtsummaViga}
                  kohustuslik
                />
              </Aken>
            }

            <div className="alustamine-vahe"></div>
            <div className="alustamine-nupud">
              <VormiViga viga={sihtsummaViga} />
              <Nupp variant="pohi" onClick={edasiEesmargist}>{t("alustamine.edasi")}</Nupp>
              <Nupp variant="tekst" onClick={jataVahele}>{t("alustamine.jatan_vahele")}</Nupp>
            </div>

            {/* Oma eesmärgi vorm (sama mis /eesmargid/uus), olemas ainult avatud ajal, et väljad oleksid tühjad */}
            <AlumineLeht avatud={vormAvatud} sulge={() => setVormAvatud(false)} pealkiri={t("eesmargivorm.uus_pealkiri")}>
              {vormAvatud && <EesmargiVorm valmis={lisaOmaEesmark} />}
            </AlumineLeht>
          </>
        }

        {/* 5. Kokkuvõte: vaba raha, kasutaja eelarved, eesmärk (2f) */}
        {samm === 5 &&
          <>
            <div className="alustamine-pealkiri">
              <h1>{t("alustamine.valmis_pealkiri")}</h1>
              <p>{t("alustamine.valmis_tekst")}</p>
            </div>

            <FookusAken seeme={1}>
              <div>
                <p>{t("alustamine.vaba_raha_on")}</p>
                <p className="alustamine-vaba">{vormindaSumma(vaba, keel) + " " + t("alustamine.perioodis")}</p>
              </div>
              <div className="alustamine-arvutus">
                <p><span>{t("alustamine.sissetulek_rida")}</span><span>{vormindaSumma(sissetulekKokku, keel)}</span></p>
                <p><span>{t("alustamine.pysikulud_rida")}</span><span>{"−" + vormindaSumma(pysikuludKokku(sees), keel)}</span></p>
              </div>
            </FookusAken>

            {/* Sammus 3 sisse lülitatud eelarved (kui ühtegi pole, siis seda osa pole) */}
            {limiidid.length > 0 &&
              <>
                <div className="alustamine-jaotus-pais">
                  <h3>{t("alustamine.jaotus")}</h3>
                  <span className="vaike">{t("alustamine.kuludeks", { summa: vormindaSumma(limiididKokku(limiidid), keel) })}</span>
                </div>
                <div className="alustamine-jaotus">
                  {limiidid.map(kategooria =>
                    <div key={kategooria.id} className="alustamine-kategooria">
                      <span className="rida-ikoon"><Ikoon nimi={kategooria.ikoon} suurus={20} /></span>
                      <span className="rida-tekst">
                        <span className="vaike">{kategooriaNimi(kategooria, t)}</span>
                        <span className="alustamine-kategooria-summa">
                          {typeof kategooria.limiit === "number" ? vormindaSumma(kategooria.limiit, keel) : t("kategooriad_leht.limiteerimata")}
                        </span>
                      </span>
                    </div>
                  )}
                </div>
              </>
            }

            {/* Eesmärkidele jääv raha ja esimene eesmärk (värv on see, mille eesmärk saab) */}
            <div className={"alustamine-eesmark id-" + (eesmarkValik === "oma" ? omaEesmark.varv : vabaVarv(eesmargid))}>
              {valitudEesmark &&
                <span className="alustamine-eesmark-ikoon"><Ikoon tyyp="illustratsioon" nimi={valitudEesmark.ikoon} suurus={28} /></span>
              }
              <span className="rida-tekst">
                <span className="rida-nimi">{t("alustamine.eesmarkidele", { summa: vormindaSumma(jaabEesmarkidele(vaba, limiidid), keel) })}</span>
                <span className="rida-alltekst">
                  {valitudEesmark ? t("alustamine.esimene_eesmark", { nimi: eesmargiNimi(valitudEesmark) }) : t("alustamine.eesmark_hiljem")}
                </span>
              </span>
            </div>

            <div className="alustamine-vahe"></div>
            <Nupp variant="pohi" onClick={alustame}>{t("alustamine.alustame")}</Nupp>
          </>
        }
      </div>
    </div>
  )
}

export default Alustamine
