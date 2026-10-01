// EesmargiVorm.jsx – uue eesmärgi loomine (/eesmargid/uus, disain 2k) ja muutmine (/eesmargid/:id/muuda, disain 2z), sama vorm.
// Nimi, ikoon, värv (vaba valik, vaikimisi järgmine vaba), bänner (pildita muster eesmärgi värvis ja ikooni järgi või üleslaaditud pilt),
// sihtsumma, tähtaeg (valikuline), uuel eesmärgil Isiklik / Ühine. Soovituslik sissemakse uueneb kirjutamise ajal
import { useContext, useRef, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import { soovituslikSissemakse, vabaVarv } from "../../arvutused/eesmargid";
import { loeSumma, vormindaSumma } from "../../arvutused/yldine";
import Pais from "../../components/Pais";
import Aken from "../../components/Aken";
import FookusAken from "../../components/FookusAken";
import Sisend from "../../components/Sisend";
import Lulitus from "../../components/Lulitus";
import Nupp from "../../components/Nupp";
import Ikoon from "../../components/Ikoon";
import Silt from "../../components/Silt";
import Banner from "../../components/Banner";
import PildiNupp from "../../components/PildiNupp";
import LiikmeMull from "../../components/LiikmeMull";
import AlumineLeht from "../../components/AlumineLeht";
import TuhiOlek from "../../components/TuhiOlek";

// Eesmärgi ikoonid (illustratsioonid failist assets/ikoonid.js, vestlusmull "chat" ei sobi eesmärgiks).
// Vormis on korraga näha esimesed 9, "+" avab paneeli kõigi ikoonidega
const IKOONID = ["fly", "home", "car", "cover", "pay", "buy", "travel", "give", "celebrate", "love", "photograph", "teach",
  "sing", "climb", "medicate", "bloom", "eat", "win"];
const NAHTAVAID = 9;

// Identiteedivärvid järjekorras (CLAUDE.md)
const VARVID = ["eukalypt", "roosa", "mauve", "sinine", "lilla", "roheline", "kollane"];

function EesmargiVorm() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const navigate = useNavigate();
  const { id } = useParams();
  const [otsing] = useSearchParams();
  const { tana, kasutaja, eesmargid, lisaEesmark, muudaEesmarki } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);

  // Muutmisel endine eesmärk; uuel võivad nimi ja ikoon tulla aadressist (eesmärkide tühja oleku kiirvalikud)
  const vana = id ? eesmargid.find(e => String(e.id) === id) : null;

  // Väljad: nimi useRef abil, teised olekus (soovitus ja bänner muutuvad kohe)
  const nimiRef = useRef();
  const [ikoon, setIkoon] = useState(vana ? vana.ikoon : otsing.get("ikoon") || "home");
  const [varv, setVarv] = useState(vana ? vana.varv : vabaVarv(eesmargid));
  const [pilt, setPilt] = useState(vana ? vana.pilt : null);
  const [sihtsumma, setSihtsumma] = useState(vana ? String(vana.sihtsumma).replace(".", ",") : "");
  const [tahtaeg, setTahtaeg] = useState(vana && vana.tahtaeg ? vana.tahtaeg : "");
  const [yhine, setYhine] = useState(false);
  const [ikoonidAvatud, setIkoonidAvatud] = useState(false);
  const [nimiViga, setNimiViga] = useState("");
  const [summaViga, setSummaViga] = useState("");
  const [tahtaegViga, setTahtaegViga] = useState("");

  // Vale aadress muutmisel
  if (id && !vana) {
    return (
      <div className="leht">
        <Pais pealkiri={t("eesmargivorm.muuda_pealkiri")} />
        <TuhiOlek ikoon="viga" pealkiri={t("eesmark.ei_leitud")} tekst={t("eesmark.ei_leitud_tekst")} />
        <Nupp variant="teisene" to="/eesmargid">{t("eesmark.tagasi_eesmarkidesse")}</Nupp>
      </div>
    )
  }

  // Soovituslik sissemakse (arvutused/eesmargid.js): muutmisel kogutud ja liikmed eesmärgist, uuel 0 ja ühisel ainult kasutaja
  const liikmeid = vana ? vana.liikmed.length : (yhine ? 1 : 0);
  const summa = loeSumma(sihtsumma);
  const soovitus = soovituslikSissemakse(summa || 0, vana ? vana.kogutud : 0, tahtaeg || null, tana, liikmeid);

  // Vormis näha olevad ikoonid: esimesed 9; kui valitud ikoon on kaugemal, on see viimase asemel
  const nahtavad = IKOONID.slice(0, NAHTAVAID);
  if (!nahtavad.includes(ikoon)) {
    nahtavad[NAHTAVAID - 1] = ikoon;
  }

  // Ikoon valitakse: paneel sulgub
  function valiIkoon(uus) {
    setIkoon(uus);
    setIkoonidAvatud(false);
  }

  // Kontrollib välju ja salvestab: uus eesmärk või muudatused (Teade, muutmisel "Võta tagasi")
  function salvesta(e) {
    e.preventDefault();
    setNimiViga("");
    setSummaViga("");
    setTahtaegViga("");

    const nimi = nimiRef.current.value.trim();
    if (nimi === "") {
      setNimiViga(t("vead.nimi_tyhi"));
      return;
    }
    if (summa === null) {
      setSummaViga(t("vead.summa_puudub"));
      return;
    }
    if (summa <= 0) {
      setSummaViga(t("vead.summa_positiivne"));
      return;
    }
    if (tahtaeg && !(soovitus.kuid > 0)) {
      setTahtaegViga(t("vead.tahtaeg_minevikus"));
      return;
    }

    const andmed = { nimi, ikoon, varv, pilt, sihtsumma: summa, tahtaeg: tahtaeg || null };
    if (vana) {
      // Muutmisel jääb plaanitud sissemakse samaks (soovitus on ainult info, vt HILJEM.md)
      muudaEesmarki(vana.id, andmed);
      naitaTeadet(t("eesmargivorm.salvestatud"), () => muudaEesmarki(vana.id, vana));
      navigate("/eesmargid/" + vana.id);
    } else {
      // Uus eesmärk: plaanitud sissemakse = soovitus (ühisel kasutaja osa); ühisel on liikmeks esialgu ainult kasutaja (kutsumine E8)
      const uusId = lisaEesmark({
        ...andmed,
        kogutud: 0,
        plaanitudKuus: yhine ? soovitus.inimeseKohta : soovitus.kuus,
        liikmed: yhine ? [{ nimi: kasutaja.nimi.split(" ")[0], varv: kasutaja.varv, panus: 0 }] : []
      });
      naitaTeadet(t("eesmargivorm.loodud", { nimi }));
      navigate("/eesmargid/" + uusId);
    }
    window.scrollTo(0, 0);
  }

  return (
    <form className="leht eesmargi-vorm" onSubmit={salvesta} noValidate>
      <Pais pealkiri={vana ? t("eesmargivorm.muuda_pealkiri") : t("eesmargivorm.uus_pealkiri")} />

      <Aken>
        <Sisend ref={nimiRef} silt={t("vorm.nimi")} vaartus={vana ? vana.nimi : otsing.get("nimi") || ""} kohatait={t("eesmargivorm.nimi_naide")} viga={nimiViga} />

        {/* Ikoon: ruudud eesmärgi värvis, valitul tume rõngas ja linnuke; "+" avab kõik ikoonid */}
        <div className="sisend">
          <span className="sisend-silt">{t("eesmargivorm.ikoon")}</span>
          <div className={"vorm-ikoonid id-" + varv} role="group" aria-label={t("eesmargivorm.ikoon")}>
            {nahtavad.map(nimi =>
              <button key={nimi} type="button" className={nimi === ikoon ? "vorm-ikoon valitud" : "vorm-ikoon"} aria-pressed={nimi === ikoon}
                aria-label={t("eesmargivorm.ikoonid." + nimi)} onClick={() => setIkoon(nimi)}>
                <Ikoon tyyp="illustratsioon" nimi={nimi} suurus={28} />
                {nimi === ikoon && <span className="vorm-ikoon-mark" aria-hidden="true"><Ikoon nimi="linnuke" suurus={12} /></span>}
              </button>
            )}
            <button type="button" className="vorm-ikoon lisa" aria-label={t("eesmargivorm.koik_ikoonid")} onClick={() => setIkoonidAvatud(true)}>
              <Ikoon nimi="pluss" suurus={20} />
            </button>
          </div>
        </div>

        {/* Värv: 7 mulli (kõik on alati valitavad), paremal valitud värvi nimi */}
        <div className="sisend">
          <span className="vorm-rida-pais">
            <span className="sisend-silt">{t("eesmargivorm.varv")}</span>
            <span className="vaike">{t("eesmargivorm.varvid." + varv)}</span>
          </span>
          <div className="vorm-varvid" role="group" aria-label={t("eesmargivorm.varv")}>
            {VARVID.map(nimi =>
              <button key={nimi} type="button" className={"vorm-varv id-" + nimi + (nimi === varv ? " valitud" : "")} aria-pressed={nimi === varv}
                aria-label={t("eesmargivorm.varvid." + nimi)} onClick={() => setVarv(nimi)}>
              </button>
            )}
          </div>
        </div>

        {/* Bänner: pilt või muster eesmärgi värvis ja ikooni järgi; pilti saab lisada, vahetada ja eemaldada */}
        <div className="sisend">
          <span className="vorm-rida-pais">
            <span className="sisend-silt">{t("eesmargivorm.banner")}</span>
            <span className="vaike">{t("eesmargivorm.valikuline")}</span>
          </span>
          <div className="vorm-banner">
            <Banner pilt={pilt} varv={varv} seeme={ikoon} />
            <div className="vorm-banner-nupud">
              {pilt &&
                <Nupp variant="ikoon" silt={t("eesmargivorm.eemalda_pilt")} onClick={() => setPilt(null)}><Ikoon nimi="sulge" suurus={16} /></Nupp>
              }
              <PildiNupp muuda={setPilt} silt={pilt ? t("eesmargivorm.vaheta_pilt") : t("eesmargivorm.lisa_pilt")}>
                <Ikoon nimi="pilt" suurus={16} />
                {pilt ? t("eesmargivorm.vaheta_pilt") : t("eesmargivorm.lisa_pilt")}
              </PildiNupp>
            </div>
          </div>
        </div>

        <div className="vorm-read">
          <Sisend silt={t("eesmargivorm.sihtsumma")} klaviatuur="decimal" lopp="€" vaartus={sihtsumma} muuda={setSihtsumma} viga={summaViga} />
          <Sisend silt={t("eesmargivorm.tahtaeg")} tyyp="date" vaartus={tahtaeg} muuda={setTahtaeg} viga={tahtaegViga} />
        </div>

        {/* Kes kogub: ainult uuel eesmärgil (muutmisel jäävad liikmed samaks) */}
        {!vana &&
          <div className="sisend">
            <span className="sisend-silt">{t("eesmargivorm.kes_kogub")}</span>
            <Lulitus
              silt={t("eesmargivorm.kes_kogub")}
              valikud={[
                { vaartus: "isiklik", silt: t("eesmargivorm.isiklik") },
                { vaartus: "yhine", silt: t("eesmargivorm.yhine") }
              ]}
              valitud={yhine ? "yhine" : "isiklik"}
              muuda={uus => setYhine(uus === "yhine")}
            />
          </div>
        }
      </Aken>

      {/* Soovituslik sissemakse eesmärgi värvis (uueneb väljade muutmisel) */}
      <div className={"vorm-soovitus id-" + varv}>
        <FookusAken seeme={ikoon}>
          {!summa && <p className="fookus-vaike">{t("eesmargivorm.sihtsumma_puudub")}</p>}
          {summa > 0 && !tahtaeg &&
            <>
              <p className="tulud-kuu-nimi">{t("eesmargivorm.tahtajata")}</p>
              <p className="fookus-vaike">{t("eesmargivorm.tahtajata_tekst")}</p>
            </>
          }
          {summa > 0 && tahtaeg && soovitus.kuid > 0 &&
            <>
              <div className="vorm-soovitus-pais">
                <p className="fookus-silt">
                  {vana
                    ? t("eesmargivorm.puudu_kuud", { puudu: vormindaSumma(soovitus.puudu, keel), count: soovitus.kuid })
                    : t("eesmargivorm.makseid", { count: soovitus.kuid })}
                </p>
                {vana && <Silt variant="hall">{t("eesmargivorm.uueneb")}</Silt>}
              </div>
              <p className="tulud-kuu-nimi">{vana ? t("eesmargivorm.uus_soovituslik") : t("eesmargivorm.pead_korvale")}</p>
              <p className="summa-l">{t("yldine.kuus", { summa: vormindaSumma(soovitus.kuus, keel) })}</p>
              {liikmeid > 1 &&
                <p className="fookus-vaike">{t("eesmargivorm.inimese_kohta", { count: liikmeid, summa: vormindaSumma(soovitus.inimeseKohta, keel) })}</p>
              }
            </>
          }
          {summa > 0 && tahtaeg && !(soovitus.kuid > 0) && <p className="fookus-vaike">{t("vead.tahtaeg_minevikus")}</p>}
        </FookusAken>
      </div>

      {/* Muutmisel ühise eesmärgi liikmed; kutsumine ja eemaldamine tulevad E8-s */}
      {vana && vana.liikmed.length > 0 &&
        <Aken pealkiri={t("eesmargivorm.liikmed")} tegevus={<span className="vaike">{t("eesmargivorm.liikmeid", { count: vana.liikmed.length })}</span>}>
          <ul className="vorm-liikmed">
            {vana.liikmed.map(liige =>
              <li key={liige.nimi}>
                <LiikmeMull nimi={liige.nimi} varv={liige.varv} />
                <span className="rida-tekst">
                  <span className="rida-nimi">{liige.nimi + (liige.nimi === kasutaja.nimi.split(" ")[0] ? " " + t("eesmargivorm.sina") : "")}</span>
                  <span className="rida-alltekst">{vormindaSumma(liige.panus, keel)}</span>
                </span>
              </li>
            )}
          </ul>
          <Nupp variant="lisa" keelatud>{t("eesmargivorm.kutsu_veel")}<Silt variant="tulekul">{t("yldine.tulekul")}</Silt></Nupp>
        </Aken>
      }

      {/* Uuel ühisel eesmärgil kutsumine (E8): seni ainult kasutaja ja keelatud "Kutsu" */}
      {!vana && yhine &&
        <Aken pealkiri={t("eesmargivorm.kutsu_kaasa")}>
          <div className="vorm-kutsu">
            <LiikmeMull nimi={kasutaja.nimi} varv={kasutaja.varv} />
            <p className="vaike">{t("eesmargivorm.kutsu_tekst")}</p>
          </div>
          <Nupp variant="lisa" keelatud>{t("eesmargivorm.kutsu")}<Silt variant="tulekul">{t("yldine.tulekul")}</Silt></Nupp>
        </Aken>
      }

      <Nupp variant="pohi" type="submit">{vana ? t("eesmargivorm.salvesta") : t("eesmargivorm.loo")}</Nupp>

      {/* Kõik ikoonid */}
      <AlumineLeht avatud={ikoonidAvatud} sulge={() => setIkoonidAvatud(false)} pealkiri={t("eesmargivorm.koik_ikoonid")}>
        <div className={"vorm-ikoonid koik id-" + varv}>
          {IKOONID.map(nimi =>
            <button key={nimi} type="button" className={nimi === ikoon ? "vorm-ikoon valitud" : "vorm-ikoon"} aria-pressed={nimi === ikoon}
              aria-label={t("eesmargivorm.ikoonid." + nimi)} onClick={() => valiIkoon(nimi)}>
              <Ikoon tyyp="illustratsioon" nimi={nimi} suurus={28} />
              {nimi === ikoon && <span className="vorm-ikoon-mark" aria-hidden="true"><Ikoon nimi="linnuke" suurus={12} /></span>}
            </button>
          )}
        </div>
      </AlumineLeht>
    </form>
  )
}

export default EesmargiVorm
