// PlaneerijaVoog.jsx – planeerija Auto voog: küsimused 1–5, mõtleb, tulemus (3 varianti), variandi detail, kinnitatud
// Iga samm on oma aadressil (/planeeri/auto/1 … /kinnitatud) ja otse avatav; vastuste vaikeväärtused = disaini numbrid
import { useContext, useEffect, useRef, useState } from "react";
import { Navigate, useLocation, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { kategooriaNimi } from "../../components/kategooriaNimi";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import { sissetulek, pysikuludKokku, vabaRaha, jargminePalgapaev, onLimiit } from "../../arvutused/eelarve";
import { vabaVarv } from "../../arvutused/eesmargid";
import { kasutamataRaha, variandid, soovitatud, parastOstu, saastuKonto, valmisKuu, SAASTUDEST, VAIKEVALIK } from "../../arvutused/planeerija";
import { loeSumma, vormindaSumma } from "../../arvutused/yldine";
import Aken from "../../components/Aken";
import Nupp from "../../components/Nupp";
import Silt from "../../components/Silt";
import Ikoon from "../../components/Ikoon";
import Sisend from "../../components/Sisend";
import VormiViga from "../../components/VormiViga";
import { kerVeani } from "../../components/kerVeani";
import Sammunaidik from "../../components/Sammunaidik";
import ValikKaart from "../../components/ValikKaart";
import FookusAken from "../../components/FookusAken";
import Taepiring from "../../components/Taepiring";

// Küsimuste sammud ja muud sammud aadressis
const KYSIMUSI = 5;
const SAMMUD = ["1", "2", "3", "4", "5", "motleb", "tulemus", "variant", "kinnitatud"];

// Mida Planeerija mõtlemise ajal kontrollib (2r); iga kontroll võtab 0,7 s
const KONTROLLID = ["planeerija.motleb_1", "planeerija.motleb_2", "planeerija.motleb_3"];

function PlaneerijaVoog() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const navigate = useNavigate();
  const { teema, samm } = useParams();
  const { tana, kasutaja, kategooriad, pysikulud, tuluallikad, eesmargid, kontod, salvestaPlaan, lisaPlaan, votaPlaanTagasi } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);

  // Vastused (vaikimisi disaini valikud): summa (vestluse "Tee sellest eesmärk" nupust ostu summa), aeg, kärbitavad kategooriad, auto kulud, säästud
  const summaRef = useRef();
  const { state } = useLocation();
  const [summa, setSumma] = useState(state && state.summa > 0 ? state.summa : 3000);
  const [summaViga, setSummaViga] = useState("");
  const [aeg, setAeg] = useState("9");
  const [valitud, setValitud] = useState(VAIKEVALIK);
  const [valitudViga, setValitudViga] = useState("");
  const [autoKulud, setAutoKulud] = useState([
    { id: "liising", summa: 220 },
    { id: "kytus", summa: 90 },
    { id: "kindlustus", summa: 35 }
  ]);
  const [arvestaKulud, setArvestaKulud] = useState(true);
  const [saastud, setSaastud] = useState("ei");

  // Tulemuse juures valitud variant (null = soovitatud) ja kinnitamise seis ("Võta tagasi" jaoks)
  const [valitudVariant, setValitudVariant] = useState(null);
  const [kinnitus, setKinnitus] = useState(null);

  // Mõtlemise ajal: mitu kontrolli on tehtud (linnukesed)
  const [tehtud, setTehtud] = useState(0);

  // Numbrid (kõik arvutused failidest arvutused/eelarve.js ja planeerija.js)
  const vaba = vabaRaha(sissetulek(tuluallikad), pysikuludKokku(pysikulud));
  const kasutamata = kasutamataRaha(vaba, kategooriad, eesmargid, tana);
  const saastuk = saastuKonto(kontod);
  const saastudLubatud = saastuk !== null && saastuk.jaak >= SAASTUDEST;
  const saastudSumma = saastud === "jah" && saastudLubatud ? SAASTUDEST : 0;
  const koikVariandid = variandid(summa, saastudSumma, kasutamata, kategooriad.filter(k => onLimiit(k) && valitud.includes(k.id)), tana);
  const soovitus = soovitatud(koikVariandid, Number(aeg));
  const variant = koikVariandid.find(v => v.nimi === (valitudVariant || soovitus)) || null;
  const parast = parastOstu(vaba, autoKulud, arvestaKulud);
  let autoKokku = 0;
  autoKulud.forEach(kulu => {
    autoKokku = autoKokku + (kulu.summa || 0);
  });

  // Mõtleb: iga 0,7 s järel üks linnuke juurde (nagu ostu plaani lehel); kui kõik on tehtud, tulemus
  // (replace: tagasi-nupp ei vii mõtlemise juurde tagasi). Lahkudes loendur algusesse, et järgmine kord algaks tühjalt
  useEffect(() => {
    if (samm !== "motleb") {
      return;
    }
    let tehtudSamme = 0;
    const taimer = setInterval(() => {
      tehtudSamme = tehtudSamme + 1;
      if (tehtudSamme <= KONTROLLID.length) {
        setTehtud(tehtudSamme);
      } else {
        clearInterval(taimer);
        navigate("/planeeri/" + teema + "/tulemus", { replace: true });
      }
    }, 700);
    return () => {
      clearInterval(taimer);
      setTehtud(0);
    };
  }, [samm, teema, navigate]);

  // Kategooria nimi (vaikekategooria tõlgitakse)
  function nimiIdJargi(id) {
    const kategooria = kategooriad.find(k => k.id === id);
    return kategooria ? kategooriaNimi(kategooria, t) : id;
  }

  // Kuu nimi käändes kuupäevast "2027-06-01": "juunis" (valmis), "oktoobril" (palgapäeval)
  function kuuKaandes(kuupaev, kaane) {
    return t(kaane + "." + Number(kuupaev.slice(5, 7)));
  }

  // Sammule liikumine (uus aadress), leht üles
  function mine(uus) {
    navigate("/planeeri/" + teema + "/" + uus);
    window.scrollTo(0, 0);
  }

  // 1. Summa peab olema suurem kui 0
  function edasiSummast(e) {
    kerVeani(e);
    const loetud = loeSumma(summaRef.current.value);
    if (loetud === null || loetud <= 0) {
      setSummaViga(t("vead.summa_positiivne"));
      return;
    }
    setSummaViga("");
    setSumma(loetud);
    mine(2);
  }

  // 3. Vähemalt üks kategooria peab olema valitud
  function edasiKategooriatest(e) {
    kerVeani(e);
    if (valitud.length === 0) {
      setValitudViga(t("vead.kategooria_vali"));
      return;
    }
    setValitudViga("");
    mine(4);
  }

  // 4. Auto kulu muutmine (tühi = 0) ja vastus
  function muudaKulu(id, uusSumma) {
    setAutoKulud(autoKulud.map(kulu => kulu.id === id ? { ...kulu, summa: uusSumma } : kulu));
  }

  function vastaKuludele(arvesta) {
    setArvestaKulud(arvesta);
    mine(5);
  }

  // Kinnitamine: uued limiidid, eesmärk "Auto", säästude korral väiksem säästukonto jääk.
  // Plaan läheb "Minu plaanid" alla (Ülevaate lõpus), kus on ka endised summad "Võta tagasi" jaoks
  function kinnita() {
    const uuedKategooriad = kategooriad.map(kategooria => {
      const rida = variant.read.find(r => r.id === kategooria.id);
      return rida ? { ...kategooria, limiit: rida.uus } : kategooria;
    });
    const id = Math.max(0, ...eesmargid.map(eesmark => eesmark.id)) + 1;
    const auto = {
      id,
      nimi: t("valik.auto"),
      ikoon: "car",
      varv: vabaVarv(eesmargid),
      pilt: null,
      sihtsumma: summa,
      kogutud: saastudSumma,
      tahtaeg: variant.valmis,
      plaanitudKuus: variant.kuus,
      liikmed: []
    };
    const uuedKontod = saastudSumma > 0
      ? kontod.map(konto => konto.id === saastuk.id ? { ...konto, jaak: konto.jaak - saastudSumma } : konto)
      : kontod;

    salvestaPlaan({ kategooriad: uuedKategooriad, eesmargid: eesmargid.concat(auto), kontod: uuedKontod });
    const plaan = lisaPlaan({
      tyyp: "auto",
      kuud: variant.kuud,
      kuus: variant.kuus,
      eesmarkId: id,
      kategooriad: variant.read.map(rida => ({ id: rida.id, praegu: rida.limiit, uus: rida.uus })),
      saastud: saastudSumma,
      kontoId: saastuk ? saastuk.id : null,
      aadress: "/eesmargid/" + id
    });
    setKinnitus({ variant, eesmarkId: id, saastud: saastudSumma, plaan });
    mine("kinnitatud");
  }

  // "Võta tagasi": endised limiidid tagasi, eesmärk "Auto" ära, säästud kontole tagasi; teade, tagasi tulemuse juurde
  function votaTagasi() {
    if (kinnitus) {
      votaPlaanTagasi(kinnitus.plaan);
      setKinnitus(null);
    }
    naitaTeadet(t("planeerija.taastatud"));
    mine("tulemus");
  }

  // Ainult Auto teema on olemas; /planeeri/auto → esimene küsimus; vale samm → esimene küsimus
  if (teema !== "auto") {
    return <Navigate to="/planeeri" replace />
  }
  if (!SAMMUD.includes(samm)) {
    return <Navigate to={"/planeeri/" + teema + "/1"} replace />
  }

  // Küsimuste päis: tagasi, "Küsimus 2/5", sulge; all pidev riba
  const kysimus = Number(samm);
  const kysimusePais = (
    <div className="planeerija-pais-plokk">
      <div className="planeerija-pais">
        <Nupp variant="ikoon" silt={t("yldine.tagasi")} onClick={() => kysimus === 1 ? navigate("/planeeri") : mine(kysimus - 1)}>
          <Ikoon nimi="tagasi" suurus={20} />
        </Nupp>
        <span className="planeerija-pais-pealkiri">{t("planeerija.kysimus", { samm: kysimus, kokku: KYSIMUSI })}</span>
        <Nupp variant="ikoon" silt={t("yldine.sulge")} to="/planeeri"><Ikoon nimi="sulge" suurus={18} /></Nupp>
      </div>
      <Sammunaidik samm={kysimus} kokku={KYSIMUSI} variant="riba" />
    </div>
  );

  // Kinnitatud: näidatakse kinnitatud varianti (otse avatud aadressi korral praegu arvutatud varianti)
  const kinnitatud = kinnitus ? kinnitus.variant : variant;
  const kinnitatudSaastud = kinnitus ? kinnitus.saastud : saastudSumma;
  const palgapaev = jargminePalgapaev(tana, kasutaja.palgapaev);

  return (
    <div className={"leht planeerija" + (samm === "tulemus" ? " tulemus" : "")}>
      {/* 1. Sissemakse summa */}
      {samm === "1" &&
        <>
          {kysimusePais}
          <div className="planeerija-pealkiri">
            <h1>{t("planeerija.summa_kysimus")}</h1>
            <p>{t("planeerija.summa_tekst")}</p>
          </div>
          <Aken>
            <div className="planeerija-summa">
              <Sisend
                ref={summaRef}
                silt={t("planeerija.sissemakse")}
                klaviatuur="decimal"
                vaartus={summa.toLocaleString(keel, { useGrouping: false })}
                lopp="€"
                viga={summaViga}
                kohustuslik
              />
            </div>
          </Aken>
          <div className="planeerija-vahe"></div>
          <VormiViga viga={summaViga} />
          <Nupp variant="pohi" onClick={edasiSummast}>{t("alustamine.edasi")}</Nupp>
        </>
      }

      {/* 2. Millal (2o): üks valik */}
      {samm === "2" &&
        <>
          {kysimusePais}
          <div className="planeerija-pealkiri">
            <h1>{t("planeerija.millal_kysimus")}</h1>
            <p>{t("planeerija.millal_tekst")}</p>
          </div>
          <ValikKaart
            nimi="millal"
            silt={t("planeerija.millal_kysimus")}
            variant="rida"
            valikud={[
              ...[6, 9, 12].map(kuud => ({
                vaartus: String(kuud),
                silt: t("planeerija.kuu_parast", { count: kuud }),
                alltekst: new Date(valmisKuu(tana, kuud)).toLocaleDateString(keel, { month: "long", year: "numeric" })
              })),
              { vaartus: "paindlik", silt: t("planeerija.paindlik"), alltekst: t("planeerija.paindlik_tekst") }
            ]}
            valitud={aeg}
            muuda={setAeg}
          />
          <div className="planeerija-vahe"></div>
          <Nupp variant="pohi" onClick={() => mine(3)}>{t("alustamine.edasi")}</Nupp>
        </>
      }

      {/* 3. Millest vähem kulutada (2p): mitu valikut, Toit ja püsikulud lukus */}
      {samm === "3" &&
        <>
          {kysimusePais}
          <div className="planeerija-pealkiri">
            <h1>{t("planeerija.vahem_kysimus")}</h1>
            <p>{t("planeerija.vahem_tekst")}</p>
          </div>
          <ValikKaart
            nimi="vahem"
            silt={t("planeerija.vahem_kysimus")}
            variant="rida"
            mitu
            valikud={[
              ...kategooriad.filter(k => !k.kaitstud && onLimiit(k)).map(k => ({
                vaartus: k.id, silt: nimiIdJargi(k.id), alltekst: t("yldine.kuus", { summa: vormindaSumma(k.limiit, keel) })
              })),
              ...kategooriad.filter(k => k.kaitstud && onLimiit(k)).map(k => ({
                vaartus: k.id, silt: nimiIdJargi(k.id), alltekst: t("yldine.kuus", { summa: vormindaSumma(k.limiit, keel) }), lukus: true
              })),
              { vaartus: "pysikulud", silt: t("valik.pysikulud"), alltekst: t("yldine.kuus", { summa: vormindaSumma(pysikuludKokku(pysikulud), keel) }), lukus: true }
            ]}
            valitud={valitud}
            muuda={uus => { setValitud(uus); setValitudViga(""); }}
          />
          {valitudViga && <p className="sisend-viga" role="alert"><Ikoon nimi="viga" suurus={16} />{valitudViga}</p>}
          <div className="planeerija-vahe"></div>
          <VormiViga viga={valitudViga} />
          <Nupp variant="pohi" onClick={edasiKategooriatest}>{t("planeerija.edasi_valitud", { count: valitud.length })}</Nupp>
        </>
      }

      {/* 4. Nutikas küsimus (2q): auto igakuised kulud, summad muudetavad */}
      {samm === "4" &&
        <>
          {kysimusePais}
          <div className="planeerija-pealkiri">
            <h1>{t("planeerija.veel_pealkiri")}</h1>
          </div>
          <Aken sakk>
            <p className="planeerija-nutikas">
              <span className="planeerija-nutikas-ikoon"><Ikoon nimi="info" suurus={16} /></span>
              {t("planeerija.nutikas")}
            </p>
            <p className="planeerija-kysimus-tekst">{t("planeerija.kulud_kysimus")}</p>
            {/* Selgitus: kulud tulevad pärast ostu, kogumise summat ei muuda, tulemuses on kontroll "pärast ostu jääb" */}
            <p className="vaike">{t("planeerija.kulud_selgitus")}</p>
          </Aken>
          <div className="pysikulu-read planeerija-kulud">
            {autoKulud.map(kulu =>
              <div key={kulu.id} className="pysikulu-rida">
                <span className="pysikulu-nimi">{t("planeerija.kulu_" + kulu.id)}</span>
                <label className="pysikulu-summa">
                  <span className="peidetud">{t("alustamine.summa_silt", { nimi: t("planeerija.kulu_" + kulu.id) })}</span>
                  <input
                    inputMode="decimal"
                    placeholder="0"
                    defaultValue={kulu.summa.toLocaleString(keel, { useGrouping: false })}
                    onChange={e => muudaKulu(kulu.id, loeSumma(e.target.value) || 0)}
                  />
                  €
                  <Ikoon nimi="pliiats" suurus={14} />
                </label>
              </div>
            )}
            <div className="pysikulu-rida planeerija-kulud-kokku">
              <span className="pysikulu-nimi">{t("planeerija.kokku_kuus")}</span>
              <span>{vormindaSumma(autoKokku, keel)}</span>
            </div>
          </div>
          <p className="vaike planeerija-markus">{t("planeerija.kulud_markus")}</p>
          <div className="planeerija-vahe"></div>
          <div className="planeerija-nupud">
            <Nupp variant="pohi" onClick={() => vastaKuludele(true)}>{t("planeerija.jah_arvesta")}</Nupp>
            <Nupp variant="teisene" onClick={() => vastaKuludele(false)}>{t("planeerija.ainult_sissemakse")}</Nupp>
          </div>
        </>
      }

      {/* 5. Säästud: "Jah" vähendab vajalikku summat 500 € võrra */}
      {samm === "5" &&
        <>
          {kysimusePais}
          <div className="planeerija-pealkiri">
            <h1>{t("planeerija.saastud_kysimus")}</h1>
            <p>
              {saastuk
                ? t("planeerija.saastud_tekst", { konto: saastuk.nimi, summa: vormindaSumma(saastuk.jaak, keel) })
                : t("planeerija.saastud_pole")}
            </p>
          </div>
          <ValikKaart
            nimi="saastud"
            silt={t("planeerija.saastud_kysimus")}
            variant="rida"
            valikud={saastudLubatud
              ? [{ vaartus: "ei", silt: t("planeerija.saastud_ei") }, { vaartus: "jah", silt: t("planeerija.saastud_jah", { summa: vormindaSumma(SAASTUDEST, keel) }) }]
              : [{ vaartus: "ei", silt: t("planeerija.saastud_ei") }]
            }
            valitud={saastud}
            muuda={setSaastud}
          />
          <div className="planeerija-vahe"></div>
          <Nupp variant="pohi" onClick={() => mine("motleb")}>{t("alustamine.edasi")}</Nupp>
        </>
      }

      {/* Mõtleb (2r): täpiring, tekst, kontrollid; tehtud kontrolli ette ilmub roheline linnuke, käimasolev on paksus kirjas */}
      {samm === "motleb" &&
        <div className="planeerija-motleb" role="status">
          <Taepiring suurus={200} ikoon="chat" ring="motleb" />
          <div className="planeerija-keskel-tekst">
            <h1>{t("planeerija.motleb_pealkiri")}</h1>
            <p>{t("planeerija.motleb_tekst")}</p>
          </div>
          <div className="planeerija-sammud">
            {KONTROLLID.map((kontroll, i) =>
              <p key={kontroll} className={i === tehtud ? "kaib" : undefined}>
                {i < tehtud
                  ? <span className="planeerija-linnuke"><Ikoon nimi="linnuke" suurus={14} /></span>
                  : <span className="planeerija-ootel"></span>
                }
                {t(kontroll)}
              </p>
            )}
          </div>
        </div>
      }

      {/* Tulemus (1e): Planeerija kokkuvõte, kolm varianti, kontroll pärast ostu (kasutaja soovi mulli pole: summa on juba küsimustes) */}
      {samm === "tulemus" &&
        <>
          <div className="planeerija-pais">
            <Nupp variant="ikoon" silt={t("yldine.tagasi")} onClick={() => mine(5)}><Ikoon nimi="tagasi" suurus={20} /></Nupp>
            <span className="planeerija-pais-pealkiri suur">{t("planeerija.pealkiri_voog")}</span>
            <span className="planeerija-pais-tyhi"></span>
          </div>

          <FookusAken silt={t("planeerija.pealkiri_voog")}>
            <h2 className="fookus-pealkiri">{t("planeerija.tulemus_pealkiri")}</h2>
            <p>{t("planeerija.tulemus_tekst", { kasutamata: vormindaSumma(kasutamata, keel), summa: vormindaSumma(summa - saastudSumma, keel) })}</p>
          </FookusAken>

          {/* Variandid: vajutades valitakse; keelatud variant ei ole valitav */}
          {koikVariandid.map(v =>
            <button
              key={v.nimi}
              type="button"
              className={"variant-kaart" + (variant && v.nimi === variant.nimi ? " valitud" : "")}
              aria-pressed={variant !== null && v.nimi === variant.nimi}
              disabled={!v.lubatud}
              onClick={() => setValitudVariant(v.nimi)}
            >
              <span className="variant-pais">
                <span className="variant-nimi-plokk">
                  <span className="variant-nimi">
                    {t("planeerija.variant_" + v.nimi)}
                    {v.nimi === soovitus && <Silt variant="soovitame">{t("planeerija.soovitame")}</Silt>}
                  </span>
                  <span className="vaike">{t("planeerija.kuud_valmis", { count: v.kuud, kuu: kuuKaandes(v.valmis, "kuud_ines") })}</span>
                </span>
                <span className="variant-summa">{vormindaSumma(v.kuus, keel)}<span>{t("planeerija.kuus_luhike")}</span></span>
              </span>
              <span className="variant-tekst">{v.lubatud ? t("planeerija.kirjeldus_" + v.nimi) : t("planeerija.keelatud")}</span>
              {v.lubatud && v.read.length > 0 &&
                <span className="variant-karped">
                  {v.read.map(rida => <span key={rida.id} className="variant-karbe">{nimiIdJargi(rida.id) + " −" + vormindaSumma(rida.vahe, keel)}</span>)}
                </span>
              }
            </button>
          )}

          <Aken>
            <div className="planeerija-kontroll">
              <span className="planeerija-kontroll-ikoon"><Ikoon nimi="linnuke" suurus={18} /></span>
              <div>
                <p className="planeerija-kontroll-pealkiri">{t("planeerija.parast_ostu", { summa: vormindaSumma(parast, keel) })}</p>
                <p className="vaike">
                  {arvestaKulud
                    ? t("planeerija.kulud_arvestatud", { liising: vormindaSumma(autoKulud[0].summa, keel), kytus: vormindaSumma(autoKulud[1].summa, keel), kindlustus: vormindaSumma(autoKulud[2].summa, keel) })
                    : t("planeerija.kulud_arvestamata")}
                </p>
              </div>
            </div>
          </Aken>

          <div className="planeerija-vahe"></div>
          <div className="planeerija-nupud">
            <Nupp variant="pohi" keelatud={!variant || !variant.lubatud} onClick={() => mine("variant")}>{t("planeerija.vali_plaan")}</Nupp>
            <p className="vaike planeerija-keskel">{t("planeerija.midagi_ei_muutu")}</p>
            {/* Teiste andmetega proovimiseks tagasi esimese küsimuse juurde; vastused jäävad alles ja neid saab muuta */}
            <Nupp variant="tekst" onClick={() => mine(1)}>{t("planeerija.muuda_vastuseid")}</Nupp>
          </div>
        </>
      }

      {/* Variandi detail (2s): kokkuvõte, muudatuste tabel, miks, kontroll, kinnitamine */}
      {samm === "variant" && variant &&
        <>
          <div className="planeerija-pais">
            <Nupp variant="ikoon" silt={t("yldine.tagasi")} onClick={() => mine("tulemus")}><Ikoon nimi="tagasi" suurus={20} /></Nupp>
            <span className="planeerija-pais-pealkiri suur">{t("planeerija.variant_" + variant.nimi)}</span>
            <span className="planeerija-pais-tyhi"></span>
          </div>

          <FookusAken>
            <p className="planeerija-variandi-silt">
              {variant.nimi === soovitus && <Silt variant="soovitame">{t("planeerija.soovitame")}</Silt>}
              {t("planeerija.auto_sissemakse", { summa: vormindaSumma(summa, keel) })}
            </p>
            <div className="planeerija-variandi-numbrid">
              <div>
                <p className="vaike">{t("planeerija.kuus_silt")}</p>
                <p className="summa-m">{vormindaSumma(variant.kuus, keel)}</p>
              </div>
              <div>
                <p className="vaike">{t("planeerija.aega")}</p>
                <p className="summa-m">{t("planeerija.kuud", { count: variant.kuud })}</p>
              </div>
            </div>
            <p>
              {t("planeerija.valmis_lause", { kuu: kuuKaandes(variant.valmis, "kuud_ines"), aasta: variant.valmis.slice(0, 4) })}
              {saastudSumma > 0 && " " + t("planeerija.saastudest_lause", { summa: vormindaSumma(saastudSumma, keel) })}
            </p>
          </FookusAken>

          <Aken pealkiri={t("planeerija.mis_muutub")}>
            <div className="muutused-tabel" role="table" aria-label={t("planeerija.mis_muutub")}>
              <div className="muutused-rida pais" role="row">
                <span role="columnheader">{t("planeerija.veerg_kategooria")}</span>
                <span role="columnheader">{t("planeerija.veerg_praegu")}</span>
                <span role="columnheader">{t("planeerija.veerg_uus")}</span>
                <span role="columnheader">{t("planeerija.veerg_vahe")}</span>
              </div>
              {variant.read.map(rida =>
                <div key={rida.id} className="muutused-rida" role="row">
                  <span role="cell">{nimiIdJargi(rida.id)}</span>
                  <span role="cell">{vormindaSumma(rida.limiit, keel)}</span>
                  <span role="cell">{vormindaSumma(rida.uus, keel)}</span>
                  <span role="cell">{"−" + vormindaSumma(rida.vahe, keel)}</span>
                </div>
              )}
              <div className="muutused-rida kaks" role="row">
                <span role="cell">{t("planeerija.jaotamata")}</span>
                <span role="cell">{vormindaSumma(variant.jaotamata, keel)}</span>
              </div>
              <div className="muutused-kokku" role="row">
                <span role="cell">{t("planeerija.autole_kuus")}</span>
                <span role="cell">{vormindaSumma(variant.kuus, keel)}</span>
              </div>
            </div>
          </Aken>

          <Aken pealkiri={t("planeerija.miks")} sakk>
            <p className="planeerija-miks">{t("planeerija.miks_tekst", { protsent: variant.protsent })}</p>
          </Aken>

          <Aken>
            <div className="planeerija-kontroll">
              <span className="planeerija-kontroll-ikoon"><Ikoon nimi="linnuke" suurus={18} /></span>
              <div>
                <p className="planeerija-kontroll-pealkiri">{t("planeerija.parast_ostu", { summa: vormindaSumma(parast, keel) })}</p>
                <p className="vaike">{arvestaKulud ? t("planeerija.kulud_kokku", { summa: vormindaSumma(autoKokku, keel) }) : t("planeerija.kulud_arvestamata")}</p>
              </div>
            </div>
          </Aken>

          <div className="planeerija-vahe"></div>
          <div className="planeerija-nupud">
            <Nupp variant="pohi" keelatud={!variant.lubatud} onClick={kinnita}>{t("planeerija.kinnita")}</Nupp>
            <Nupp variant="tekst" onClick={() => mine("tulemus")}>{t("planeerija.teised_variandid")}</Nupp>
          </div>
        </>
      }

      {/* Kinnitatud (2t): täis täpiring, mis muutus, eesmärgi link, "Võta tagasi" */}
      {samm === "kinnitatud" && kinnitatud &&
        <>
          <div className="planeerija-pais parem">
            <Nupp variant="ikoon" silt={t("yldine.sulge")} to="/planeeri"><Ikoon nimi="sulge" suurus={18} /></Nupp>
          </div>
          <div className="planeerija-kinnitatud" role="status">
            <Taepiring suurus={200} ikoon="linnuke" ring="tais" />
            <div className="planeerija-keskel-tekst">
              <h1 className="tervitus">{t("planeerija.paigas")}</h1>
              <p>{t("planeerija.esimesed", { summa: vormindaSumma(kinnitatud.kuus, keel), paev: Number(palgapaev.slice(8, 10)), kuu: kuuKaandes(palgapaev, "kuud_ades") })}</p>
            </div>
          </div>

          <div className="planeerija-sammud tehtud">
            <p>
              <span className="planeerija-linnuke suur"><Ikoon nimi="linnuke" suurus={16} /></span>
              <span className="rida-tekst">
                <span className="rida-nimi">{t("planeerija.limiidid_uuendatud")}</span>
                <span className="rida-alltekst">{t("planeerija.limiidid_kokku", { count: kinnitatud.read.length, summa: vormindaSumma(kinnitatud.karped, keel) })}</span>
              </span>
            </p>
            <p>
              <span className="planeerija-linnuke suur"><Ikoon nimi="linnuke" suurus={16} /></span>
              <span className="rida-tekst">
                <span className="rida-nimi">{t("planeerija.eesmark_loodud")}</span>
                <span className="rida-alltekst">{vormindaSumma(summa, keel) + " · " + new Date(kinnitatud.valmis).toLocaleDateString(keel, { month: "long", year: "numeric" })}</span>
              </span>
            </p>
            {kinnitatudSaastud > 0 &&
              <p>
                <span className="planeerija-linnuke suur"><Ikoon nimi="linnuke" suurus={16} /></span>
                <span className="rida-tekst">
                  <span className="rida-nimi">{t("planeerija.saastudest_kantud", { summa: vormindaSumma(kinnitatudSaastud, keel) })}</span>
                  <span className="rida-alltekst">{saastuk ? saastuk.nimi : ""}</span>
                </span>
              </p>
            }
            <p>
              <span className="planeerija-linnuke suur"><Ikoon nimi="linnuke" suurus={16} /></span>
              <span className="rida-tekst">
                <span className="rida-nimi">{t("planeerija.ylekanne", { summa: vormindaSumma(kinnitatud.kuus, keel) })}</span>
                <span className="rida-alltekst">{t("planeerija.iga_kuu", { paev: kasutaja.palgapaev })}</span>
              </span>
            </p>
          </div>

          <div className="planeerija-vahe"></div>
          <div className="planeerija-nupud">
            {kinnitus
              ? <Nupp variant="pohi" to={"/eesmargid/" + kinnitus.eesmarkId}>{t("eesmark.vaata")}</Nupp>
              : <Nupp variant="pohi" to="/eesmargid">{t("eesmark.vaata")}</Nupp>
            }
            <Nupp variant="teisene" onClick={votaTagasi}><Ikoon nimi="tagasi" suurus={18} />{t("teade.vota_tagasi")}</Nupp>
            <p className="vaike planeerija-keskel">{t("planeerija.tagasi_selgitus")}</p>
          </div>
        </>
      }
    </div>
  )
}

export default PlaneerijaVoog
