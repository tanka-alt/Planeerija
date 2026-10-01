// Alustamine.jsx – onboarding 4 sammus (/alustamine/1–4): sissetulek ja palgapäev, püsikulud, esimene eesmärk, kokkuvõte
// Iga samm on otse avatav: kui eelmiste sammude andmeid pole, kasutatakse näidisväärtusi (sissetulek 2100, palgapäev 10)
import { useContext, useEffect, useRef, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { sissetulek, pysikuludKokku, vabaRaha, limiididKokku, jaotaLimiidid, jaabEesmarkidele } from "../../arvutused/eelarve";
import { vabaVarv } from "../../arvutused/eesmargid";
import { loeSumma, vormindaSumma } from "../../arvutused/yldine";
import naidisandmed from "../../andmed/naidisandmed";
import Aken from "../../components/Aken";
import Nupp from "../../components/Nupp";
import Silt from "../../components/Silt";
import Ikoon from "../../components/Ikoon";
import Sisend from "../../components/Sisend";
import Luliti from "../../components/Luliti";
import Sammunaidik from "../../components/Sammunaidik";
import ValikKaart from "../../components/ValikKaart";
import FookusAken from "../../components/FookusAken";
import AlumineLeht from "../../components/AlumineLeht";

// Eeltäidetud püsikulud (samad mis näidisandmetes), Liising ja Kindlustus alguses väljas
const algusPysikulud = [
  { id: 1, nimi: "Üür", ikoon: "yyr", summa: 650, maksepaev: 1, sees: true },
  { id: 2, nimi: "Kommunaalid", ikoon: "kommunaalid", summa: 120, maksepaev: 15, sees: true },
  { id: 3, nimi: "Telefon ja internet", ikoon: "telefon", summa: 35, maksepaev: 20, sees: true },
  { id: 4, nimi: "Tellimused", ikoon: "tellimused", summa: 30, maksepaev: 5, sees: true },
  { id: 5, nimi: "Liising", ikoon: "liising", summa: null, maksepaev: null, sees: false },
  { id: 6, nimi: "Kindlustus", ikoon: "kindlustus", summa: null, maksepaev: null, sees: false }
];

// Esimese eesmärgi valikud: ikoon, värv ruudul ja vaikimisi sihtsumma (saab kohe muuta)
const eesmargiValikud = [
  { vaartus: "reis", ikoon: "fly", varv: "eukalypt", sihtsumma: 1000 },
  { vaartus: "kodu", ikoon: "home", varv: "roosa", sihtsumma: 3000 },
  { vaartus: "auto", ikoon: "car", varv: "mauve", sihtsumma: 3000 }
];

// Palgapäeva valik 1–28 (hilisemad päevad pole igas kuus olemas)
const paevad = [];
for (let i = 1; i <= 28; i++) {
  paevad.push(i);
}

function Alustamine() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const navigate = useNavigate();
  const { kasutaja, tuluallikad, eesmargid, alusta } = useContext(EelarveContext);

  // Mitmes samm (1–4) tuleb aadressist; sammude vahel olek säilib, sest leht jääb samaks
  const samm = Number(useParams().samm);

  // 1. Sissetulek (loetakse "Edasi" vajutamisel olekusse) ja palgapäev; alguses olemasolevad andmed (uuel kasutajal tühi)
  const sissetulekRef = useRef();
  const paevadRef = useRef();
  const [sissetulekSumma, setSissetulekSumma] = useState(sissetulek(tuluallikad));
  const [palgapaev, setPalgapaev] = useState(kasutaja.palgapaev || naidisandmed.kasutaja.palgapaev);
  const [sissetulekViga, setSissetulekViga] = useState("");

  // 2. Püsikulud (sees/väljas ja summad) ning oma püsikulu lisamise paneel
  const [pysikulud, setPysikulud] = useState(algusPysikulud);
  const [pysikuluViga, setPysikuluViga] = useState("");
  const [lisaAvatud, setLisaAvatud] = useState(false);
  const nimiRef = useRef();
  const lisaSummaRef = useRef();
  const maksepaevRef = useRef();
  const [nimiViga, setNimiViga] = useState("");
  const [lisaSummaViga, setLisaSummaViga] = useState("");

  // 3. Esimene eesmärk ("" = jätsin vahele) ja selle sihtsumma
  const sihtsummaRef = useRef();
  const [eesmarkValik, setEesmarkValik] = useState("reis");
  const [sihtsumma, setSihtsumma] = useState(1000);
  const [sihtsummaViga, setSihtsummaViga] = useState("");

  // Kokkuvõtte numbrid (kõik arvutused failist arvutused/eelarve.js). Kui samm 4 avati otse ja sissetulekut pole
  // sisestatud, kasutatakse näidisandmete sissetulekut (2100), et leht näeks õige välja
  const sissetulekKokku = sissetulekSumma > 0 ? sissetulekSumma : sissetulek(naidisandmed.tuluallikad);
  const sees = pysikulud.filter(pysikulu => pysikulu.sees);
  const vaba = vabaRaha(sissetulekKokku, pysikuludKokku(sees));
  const limiidid = jaotaLimiidid(naidisandmed.kategooriad, vaba);
  const valitudEesmark = eesmargiValikud.find(valik => valik.vaartus === eesmarkValik);

  // Palgapäevade rida keritakse nii, et valitud päev oleks näha (ainult sammu avamisel)
  useEffect(() => {
    if (samm === 1) {
      paevadRef.current.querySelector(".valitud").scrollIntoView({ block: "nearest", inline: "center" });
    }
  }, [samm]);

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
  function edasiSissetulekust() {
    const summa = loeSumma(sissetulekRef.current.value);
    if (summa === null || summa <= 0) {
      setSissetulekViga(t("vead.summa_tyhi"));
      return;
    }
    setSissetulekViga("");
    setSissetulekSumma(summa);
    mineSammule(2);
  }

  // 2. Püsikulu nimi: vaikimisi püsikulu nimi tõlgitakse (ikooni järgi), kasutaja enda lisatud nimi jääb nagu on
  function pysikuluNimi(pysikulu) {
    return pysikulu.ikoon === "muu" ? pysikulu.nimi : t("pysikulud.nimed." + pysikulu.ikoon, pysikulu.nimi);
  }

  // 2. Muudab ühte püsikulu (summa või sees/väljas)
  function muudaPysikulu(id, muutus) {
    setPysikulud(pysikulud.map(pysikulu => pysikulu.id === id ? { ...pysikulu, ...muutus } : pysikulu));
    setPysikuluViga("");
  }

  // 2. Igal sisse lülitatud püsikulul peab olema summa
  function edasiPysikuludest() {
    if (sees.some(pysikulu => !(pysikulu.summa > 0))) {
      setPysikuluViga(t("vead.pysikulu_summa"));
      return;
    }
    mineSammule(3);
  }

  // 2. Oma püsikulu lisamine paneelist: nimi ja summa kohustuslikud
  function lisaPysikulu(e) {
    e.preventDefault();
    setNimiViga("");
    setLisaSummaViga("");

    const summa = loeSumma(lisaSummaRef.current.value);
    if (nimiRef.current.value.trim() === "") {
      setNimiViga(t("vead.nimi_tyhi"));
      return;
    }
    if (summa === null || summa <= 0) {
      setLisaSummaViga(t("vead.summa_positiivne"));
      return;
    }

    const id = Math.max(0, ...pysikulud.map(pysikulu => pysikulu.id)) + 1;
    setPysikulud(pysikulud.concat({ id, nimi: nimiRef.current.value.trim(), ikoon: "muu", summa, maksepaev: Number(maksepaevRef.current.value), sees: true }));
    setPysikuluViga("");
    setLisaAvatud(false);
  }

  // 3. Teise eesmärgi valimisel vahetub sihtsumma selle vaikesumma vastu
  function valiEesmark(vaartus) {
    const valik = eesmargiValikud.find(el => el.vaartus === vaartus);
    setEesmarkValik(vaartus);
    setSihtsumma(valik.sihtsumma);
    setSihtsummaViga("");
    // Kui väli on juba ekraanil, vahetatakse ka selle sisu (defaultValue mõjub ainult esimesel korral)
    if (sihtsummaRef.current) {
      sihtsummaRef.current.value = valik.sihtsumma.toLocaleString(keel, { useGrouping: false });
    }
  }

  // 3. Kontrollib sihtsummat (kui eesmärk on valitud)
  function edasiEesmargist() {
    if (eesmarkValik !== "") {
      const summa = loeSumma(sihtsummaRef.current.value);
      if (summa === null || summa <= 0) {
        setSihtsummaViga(t("vead.summa_positiivne"));
        return;
      }
      setSihtsumma(summa);
    }
    mineSammule(4);
  }

  // 3. "Jätan vahele": eesmärki ei looda
  function jataVahele() {
    setEesmarkValik("");
    mineSammule(4);
  }

  // 4. "Alustame": salvestab kõik Contexti, märgib alustamise tehtuks ja viib Ülevaatele
  function alustame() {
    // Püsiv tulu (palk) saab uue summa ja palgapäeva; kui seda pole, lisatakse
    const palk = tuluallikad.find(allikas => allikas.tyyp === "pysiv");
    const uuedTulud = palk
      ? tuluallikad.map(allikas => allikas.id === palk.id ? { ...allikas, summa: sissetulekKokku, paev: palgapaev } : allikas)
      : tuluallikad.concat({ id: Math.max(0, ...tuluallikad.map(allikas => allikas.id)) + 1, nimi: "Palk", tyyp: "pysiv", summa: sissetulekKokku,
          sagedus: "kuu", paev: palgapaev, konto: "palgakonto", arvestaEtte: true });

    // Esimene eesmärk vaikesumma või kasutaja summaga, järgmine vaba värv
    let uuedEesmargid = eesmargid;
    if (valitudEesmark) {
      uuedEesmargid = eesmargid.concat({
        id: Math.max(0, ...eesmargid.map(eesmark => eesmark.id)) + 1,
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
      kategooriad: limiidid,
      eesmargid: uuedEesmargid
    });
    navigate("/");
  }

  // Vale samm aadressis (nt /alustamine/9) → esimene samm
  if (!(samm >= 1 && samm <= 4)) {
    return <Navigate to="/alustamine/1" replace />
  }

  return (
    <div className="leht alustamine">
      {/* Veebis vasakul pilt (nagu sisselogimisel), mobiilis peidus */}
      <div className="sisselogimine-pilt alustamine-pilt" aria-hidden="true"></div>

      <div className="alustamine-sisu">
        {/* Päis: tagasi, sammunäidik ja "1/4" */}
        <div className="alustamine-pais">
          <Nupp variant="ikoon" silt={t("yldine.tagasi")} onClick={tagasi}><Ikoon nimi="tagasi" suurus={20} /></Nupp>
          <Sammunaidik samm={samm} kokku={4} />
          <span className="alustamine-samm" aria-hidden="true">{samm}/4</span>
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
                />
              </div>
            </Aken>

            <Aken>
              <div className="alustamine-silt-rida">
                <span className="sisend-silt">{t("alustamine.palgapaev")}</span>
                <span className="vaike">{t("alustamine.kuupaev")}</span>
              </div>
              <div className="palgapaevad" ref={paevadRef} role="group" aria-label={t("alustamine.palgapaev")}>
                {paevad.map(paev =>
                  <button key={paev} type="button" className={paev === palgapaev ? "palgapaev valitud" : "palgapaev"} aria-pressed={paev === palgapaev} onClick={() => setPalgapaev(paev)}>
                    {paev}
                  </button>
                )}
              </div>
            </Aken>

            {/* Miks palgapäev loeb: periood palgapäevast järgmise palgapäeva eelse päevani */}
            <Aken>
              <div className="alustamine-miks">
                <span className="alustamine-miks-ikoon"><Ikoon nimi="kalender" suurus={20} /></span>
                <div>
                  <p className="alustamine-miks-pealkiri">{t("alustamine.miks_pealkiri")}</p>
                  <p className="alustamine-miks-tekst">
                    {palgapaev === 1 ? t("alustamine.miks_tekst_1") : t("alustamine.miks_tekst", { algus: palgapaev, lopp: palgapaev - 1 })}
                  </p>
                </div>
              </div>
            </Aken>

            <div className="alustamine-vahe"></div>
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
                  <span className="pysikulu-nimi">{pysikuluNimi(pysikulu)}</span>
                  <label className="pysikulu-summa">
                    <span className="peidetud">{t("alustamine.summa_silt", { nimi: pysikuluNimi(pysikulu) })}</span>
                    <input
                      inputMode="decimal"
                      placeholder="—"
                      disabled={!pysikulu.sees}
                      defaultValue={pysikulu.summa === null ? "" : pysikulu.summa.toLocaleString(keel, { useGrouping: false })}
                      onChange={e => muudaPysikulu(pysikulu.id, { summa: loeSumma(e.target.value) })}
                    />
                    €
                    {pysikulu.sees && <Ikoon nimi="pliiats" suurus={14} />}
                  </label>
                  <Luliti sees={pysikulu.sees} silt={pysikuluNimi(pysikulu)} muuda={uus => muudaPysikulu(pysikulu.id, { sees: uus })} />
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
              <Nupp variant="pohi" onClick={edasiPysikuludest}>{t("alustamine.edasi")}</Nupp>
            </Aken>

            {/* Oma püsikulu lisamine (3i); vorm on olemas ainult avatud ajal, et väljad oleksid tühjad */}
            <AlumineLeht avatud={lisaAvatud} sulge={() => setLisaAvatud(false)} pealkiri={t("pysikulud.lisa")}>
              {lisaAvatud &&
                <form className="alustamine-lisa-vorm" onSubmit={lisaPysikulu} noValidate>
                  <Aken>
                    <Sisend ref={nimiRef} silt={t("vorm.nimi")} kohatait={t("pysikulud.nimi_naide")} viga={nimiViga} />
                    <div className="alustamine-lisa-read">
                      <Sisend ref={lisaSummaRef} silt={t("vorm.summa")} klaviatuur="decimal" lopp="€" viga={lisaSummaViga} />
                      <label className="sisend">
                        <span className="sisend-silt">{t("pysikulud.maksepaev")}</span>
                        <span className="sisend-vali">
                          <select ref={maksepaevRef} defaultValue={5}>
                            {paevad.map(paev => <option key={paev} value={paev}>{t("pysikulud.maksepaev_valik", { paev })}</option>)}
                          </select>
                        </span>
                      </label>
                    </div>
                  </Aken>
                  <Nupp variant="pohi" type="submit">{t("pysikulud.lisa")}</Nupp>
                </form>
              }
            </AlumineLeht>
          </>
        }

        {/* 3. Esimene eesmärk (2e) ja selle sihtsumma */}
        {samm === 3 &&
          <>
            <div className="alustamine-pealkiri">
              <h1>{t("alustamine.eesmargi_kysimus")}</h1>
              <p>{t("alustamine.eesmargi_tekst")}</p>
            </div>

            <ValikKaart
              nimi="esimene-eesmark"
              silt={t("alustamine.eesmargi_kysimus")}
              valikud={eesmargiValikud.map(valik => ({ vaartus: valik.vaartus, silt: t("valik." + valik.vaartus), ikoon: valik.ikoon, varv: valik.varv }))}
              valitud={eesmarkValik}
              muuda={valiEesmark}
            >
              {/* Oma eesmärgi lisamine tuleb koos uue eesmärgi vormiga (etapp 2) */}
              <button type="button" className="valik-lisa" disabled>
                <Ikoon nimi="pluss" suurus={22} />
                {t("alustamine.lisa")}
                <Silt variant="tulekul">{t("yldine.tulekul")}</Silt>
              </button>
            </ValikKaart>

            {valitudEesmark &&
              <Aken>
                <Sisend
                  ref={sihtsummaRef}
                  silt={t("alustamine.sihtsumma")}
                  klaviatuur="decimal"
                  vaartus={sihtsumma.toLocaleString(keel, { useGrouping: false })}
                  lopp="€"
                  viga={sihtsummaViga}
                />
              </Aken>
            }

            <div className="alustamine-vahe"></div>
            <div className="alustamine-nupud">
              <Nupp variant="pohi" onClick={edasiEesmargist}>{t("alustamine.edasi")}</Nupp>
              <Nupp variant="tekst" onClick={jataVahele}>{t("alustamine.jatan_vahele")}</Nupp>
            </div>
          </>
        }

        {/* 4. Kokkuvõte: vaba raha, kategooriate jaotus, eesmärk (2f) */}
        {samm === 4 &&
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

            <div className="alustamine-jaotus-pais">
              <h3>{t("alustamine.jaotus")}</h3>
              <span className="vaike">{t("alustamine.kuludeks", { summa: vormindaSumma(limiididKokku(limiidid), keel) })}</span>
            </div>
            <div className="alustamine-jaotus">
              {limiidid.map(kategooria =>
                <div key={kategooria.id} className="alustamine-kategooria">
                  <span className="rida-ikoon"><Ikoon nimi={kategooria.ikoon} suurus={20} /></span>
                  <span className="rida-tekst">
                    <span className="vaike">{t("kategooriad." + kategooria.id, kategooria.nimi)}</span>
                    <span className="alustamine-kategooria-summa">{vormindaSumma(kategooria.limiit, keel)}</span>
                  </span>
                </div>
              )}
            </div>

            {/* Eesmärkidele jääv raha ja esimene eesmärk (värv on see, mille eesmärk saab) */}
            <div className={"alustamine-eesmark id-" + vabaVarv(eesmargid)}>
              {valitudEesmark &&
                <span className="alustamine-eesmark-ikoon"><Ikoon tyyp="illustratsioon" nimi={valitudEesmark.ikoon} suurus={28} /></span>
              }
              <span className="rida-tekst">
                <span className="rida-nimi">{t("alustamine.eesmarkidele", { summa: vormindaSumma(jaabEesmarkidele(vaba, limiidid), keel) })}</span>
                <span className="rida-alltekst">
                  {valitudEesmark ? t("alustamine.esimene_eesmark", { nimi: t("valik." + valitudEesmark.vaartus) }) : t("alustamine.eesmark_hiljem")}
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
