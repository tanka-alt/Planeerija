// EesmargiVorm.jsx – uue eesmärgi loomine (/eesmargid/uus, disain 2k) ja muutmine (/eesmargid/:id/muuda, disain 2z), sama vorm.
// Nimi, ikoon, värv (vaba valik, vaikimisi järgmine vaba), bänner (pildita muster eesmärgi värvis ja ikooni järgi või üleslaaditud pilt),
// sihtsumma, tähtaeg (valikuline), uuel eesmärgil Isiklik / Ühine. Soovituslik sissemakse uueneb kirjutamise ajal.
// Ühisele eesmärgile saab kutsuda (2k "Kutsu kaasa", muutmisel "Kutsu veel"): nimi ja e-post või kontaktidest; kutse läheb salvestamisel.
// Tähtaeg kujul pp.kk.aaaa (KuupaevaSisend). Paneelid on vormist väljas, sest kutsutu vorm on omaette <form>
import { useContext, useRef, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import { soovituslikSissemakse, vabaVarv } from "../../arvutused/eesmargid";
import { loeSumma, nimekiri, vormindaSumma } from "../../arvutused/yldine";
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
import KontaktiValik from "../../components/KontaktiValik";
import KutsutuVorm from "../../components/KutsutuVorm";
import KuupaevaSisend from "../../components/KuupaevaSisend";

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
  const [kutsuAvatud, setKutsuAvatud] = useState(false);
  const [kutsuKontaktid, setKutsuKontaktid] = useState(false);
  const [uuedKutsutud, setUuedKutsutud] = useState([]);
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

  // Soovituslik sissemakse (arvutused/eesmargid.js): muutmisel kogutud ja liikmed eesmärgist, uuel 0; ühisel kasutaja ja kutsutud ("Kolmekesi …")
  // Tähtaeg arvutusse ainult siis, kui see on õige kuupäev ("vale" = kirjutatud, aga sellist kuupäeva pole)
  const liikmeid = vana ? vana.liikmed.length : (yhine ? 1 + uuedKutsutud.length : 0);
  const summa = loeSumma(sihtsumma);
  const kehtivTahtaeg = tahtaeg && tahtaeg !== "vale" ? tahtaeg : "";
  const soovitus = soovituslikSissemakse(summa || 0, vana ? vana.kogutud : 0, kehtivTahtaeg || null, tana, liikmeid);

  // "Kolmekesi on see 75 € inimese kohta" (2–10 inimest), suurema arvu korral "11 inimese peale …"
  let inimeseKohta = t("eesmargivorm.inimese_kohta", { count: liikmeid, summa: vormindaSumma(soovitus.inimeseKohta, keel) });
  if (liikmeid >= 2 && liikmeid <= 10) {
    inimeseKohta = t("eesmargivorm.inimese_kohta_kesi", { kesi: t("eesmargivorm.kesi." + liikmeid), count: liikmeid, summa: vormindaSumma(soovitus.inimeseKohta, keel) });
  }

  // Vormis näha olevad ikoonid: esimesed 9; kui valitud ikoon on kaugemal, on see viimase asemel
  const nahtavad = IKOONID.slice(0, NAHTAVAID);
  if (!nahtavad.includes(ikoon)) {
    nahtavad[NAHTAVAID - 1] = ikoon;
  }

  // Kutsutud: muutmisel juba kutsutud (lukus) ja vormis valitud kontaktid
  const vanadKutsutud = vana ? vana.kutsutud || [] : [];
  const kutsutudNimed = nimekiri(uuedKutsutud.map(kontakt => kontakt.nimi.split(" ")[0]), t("yldine.ja"));

  // Tähtaeg muutus: endine viga kaob (uus kontroll salvestamisel)
  function muudaTahtaega(uus) {
    setTahtaeg(uus);
    setTahtaegViga("");
  }

  // Kutsumise paneel kinni: järgmisel avamisel jälle nime ja e-posti vorm
  function sulgeKutsu() {
    setKutsuAvatud(false);
    setKutsuKontaktid(false);
  }

  // Nime ja e-postiga kutsutu: järgmine vaba identiteedivärv (kasutaja, liikmed ja teised kutsutud arvesse), paneel sulgub
  function lisaKutsutu(kutsutu) {
    const varvid = [{ varv: kasutaja.varv }].concat(vana ? vana.liikmed : [], vanadKutsutud, uuedKutsutud);
    setUuedKutsutud(uuedKutsutud.concat({ ...kutsutu, varv: vabaVarv(varvid) }));
    sulgeKutsu();
  }

  // Kontaktid valitud: e-postiga lisatud jäävad, kontaktidest valitud asenduvad uue valikuga; igaüks saab järgmise vaba värvi
  function valiKontaktid(kontaktid) {
    const uued = uuedKutsutud.filter(kutsutu => kutsutu.epost);
    kontaktid.forEach(kontakt => {
      const varvid = [{ varv: kasutaja.varv }].concat(vana ? vana.liikmed : [], vanadKutsutud, uued);
      uued.push({ nimi: kontakt.nimi, varv: vabaVarv(varvid) });
    });
    setUuedKutsutud(uued);
    sulgeKutsu();
  }

  // Mulli puudutamine eemaldab kutsutu; Teade + "Võta tagasi" (samale kohale)
  function eemaldaKutsutu(kutsutu) {
    const vanad = uuedKutsutud;
    setUuedKutsutud(vanad.filter(k => k !== kutsutu));
    naitaTeadet(t("eesmargivorm.kutsutu_eemaldatud", { nimi: kutsutu.nimi }), () => setUuedKutsutud(vanad));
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
    if (tahtaeg === "vale") {
      setTahtaegViga(t("vead.kuupaev_vale"));
      return;
    }
    if (kehtivTahtaeg && !(soovitus.kuid > 0)) {
      setTahtaegViga(t("vead.tahtaeg_minevikus"));
      return;
    }

    const andmed = { nimi, ikoon, varv, pilt, sihtsumma: summa, tahtaeg: kehtivTahtaeg || null };
    if (vana && vana.liikmed.length > 0) {
      andmed.kutsutud = vanadKutsutud.concat(uuedKutsutud);
    }
    if (vana) {
      // Muutmisel jääb plaanitud sissemakse samaks (soovitus on ainult info, vt HILJEM.md)
      muudaEesmarki(vana.id, andmed);
      naitaTeadet(t("eesmargivorm.salvestatud"), () => muudaEesmarki(vana.id, vana));
      navigate("/eesmargid/" + vana.id);
    } else {
      // Uus eesmärk: plaanitud sissemakse = soovitus (ühisel kasutaja osa); ühisel on liikmeks kasutaja, valitud kontaktid saavad kutse
      const uusId = lisaEesmark({
        ...andmed,
        kogutud: 0,
        plaanitudKuus: yhine ? soovitus.inimeseKohta : soovitus.kuus,
        liikmed: yhine ? [{ nimi: kasutaja.nimi.split(" ")[0], varv: kasutaja.varv, panus: 0 }] : [],
        kutsutud: yhine ? uuedKutsutud : []
      });
      if (yhine && uuedKutsutud.length > 0) {
        naitaTeadet(t("eesmargivorm.loodud_kutse", { nimi, nimed: kutsutudNimed, count: uuedKutsutud.length }));
      } else {
        naitaTeadet(t("eesmargivorm.loodud", { nimi }));
      }
      navigate("/eesmargid/" + uusId);
    }
    window.scrollTo(0, 0);
  }

  return (
    <>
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

          {/* Bänner (2k): pildita katkendjoonega kast "Lisa bänneri pilt" (kogu kast on nupp); pildiga eelvaade, "Vaheta pilt" ja "Eemalda".
              Pildita eesmärgi bänneril on hiljem muster eesmärgi värvis ja ikooni järgi */}
          <div className="sisend">
            <span className="vorm-rida-pais">
              <span className="sisend-silt">{t("eesmargivorm.banner")}</span>
              <span className="vaike">{t("eesmargivorm.valikuline")}</span>
            </span>
            {pilt
              ? <div className="vorm-banner">
                  <Banner pilt={pilt} varv={varv} seeme={ikoon} />
                  <div className="vorm-banner-nupud">
                    <PildiNupp muuda={setPilt} silt={t("eesmargivorm.vaheta_pilt")}>
                      <Ikoon nimi="pilt" suurus={16} />
                      {t("eesmargivorm.vaheta_pilt")}
                    </PildiNupp>
                    <button type="button" className="nupp pildi-nupp" onClick={() => setPilt(null)}>
                      <Ikoon nimi="sulge" suurus={16} />
                      {t("eesmargivorm.eemalda")}
                    </button>
                  </div>
                </div>
              : <PildiNupp muuda={setPilt} silt={t("eesmargivorm.lisa_banner")} klass="vorm-banner-lisa">
                  <Ikoon nimi="pilt" suurus={20} />
                  {t("eesmargivorm.lisa_banner")}
                </PildiNupp>
            }
          </div>

          <div className="vorm-read">
            <Sisend silt={t("eesmargivorm.sihtsumma")} klaviatuur="decimal" lopp="€" vaartus={sihtsumma} muuda={setSihtsumma} viga={summaViga} />
            <KuupaevaSisend silt={t("eesmargivorm.tahtaeg")} vaartus={kehtivTahtaeg} muuda={muudaTahtaega} viga={tahtaegViga} />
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
            {summa > 0 && !kehtivTahtaeg &&
              <>
                <p className="tulud-kuu-nimi">{t("eesmargivorm.tahtajata")}</p>
                <p className="fookus-vaike">{t("eesmargivorm.tahtajata_tekst")}</p>
              </>
            }
            {summa > 0 && kehtivTahtaeg && soovitus.kuid > 0 &&
              <>
                <div className="vorm-soovitus-pais">
                  <p className="fookus-silt">
                    {vana
                      ? t("eesmargivorm.puudu_kuud", { puudu: vormindaSumma(soovitus.puudu, keel), count: soovitus.kuid })
                      : t("eesmargivorm.makseid", { count: soovitus.kuid })}
                  </p>
                  {vana && <Silt variant="hall">{t("eesmargivorm.uueneb")}</Silt>}
                </div>
                <p className="vorm-soovitus-pealkiri">{vana ? t("eesmargivorm.uus_soovituslik") : t("eesmargivorm.pead_korvale")}</p>
                <p className="vorm-soovitus-summa">{t("yldine.kuus", { summa: vormindaSumma(soovitus.kuus, keel) })}</p>
                {liikmeid > 1 && <p className="vorm-soovitus-tekst">{inimeseKohta}</p>}
              </>
            }
            {summa > 0 && kehtivTahtaeg && !(soovitus.kuid > 0) && <p className="fookus-vaike">{t("vead.tahtaeg_minevikus")}</p>}
          </FookusAken>
        </div>

        {/* Muutmisel ühise eesmärgi liikmed ja kutsutud; "Kutsu veel" avab kutsumise paneeli (kutse läheb salvestamisel) */}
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
              {vanadKutsutud.concat(uuedKutsutud).map(kutsutu =>
                <li key={kutsutu.nimi}>
                  <LiikmeMull nimi={kutsutu.nimi} varv={kutsutu.varv} />
                  <span className="rida-tekst">
                    <span className="rida-nimi">{kutsutu.nimi}</span>
                  </span>
                  <Silt variant="hall">{t("kutse.kutsutud")}</Silt>
                </li>
              )}
            </ul>
            <Nupp variant="lisa" onClick={() => setKutsuAvatud(true)}>{t("eesmargivorm.kutsu_veel")}</Nupp>
          </Aken>
        }

        {/* Uuel ühisel eesmärgil "Kutsu kaasa" (2k): kutsutute mullid (puudutus eemaldab), "+" avab kutsumise paneeli; kutse läheb, kui eesmärk on loodud.
            "Isiklik" peale vahetades aken kaob, aga kutsutud jäävad meelde */}
        {!vana && yhine &&
          <Aken
            pealkiri={t("eesmargivorm.kutsu_kaasa")}
            tegevus={uuedKutsutud.length > 0 && <span className="vaike">{t("eesmargivorm.kutsutud", { count: uuedKutsutud.length })}</span>}
          >
            <div className="vorm-kutsu">
              {uuedKutsutud.length > 0 &&
                <span className="vorm-kutsu-mullid">
                  {uuedKutsutud.map(kutsutu =>
                    <button key={kutsutu.epost || kutsutu.nimi} type="button" className={"liikme-pilt vorm-kutsu-mull id-" + kutsutu.varv}
                      aria-label={t("kutse.eemalda", { nimi: kutsutu.nimi })} onClick={() => eemaldaKutsutu(kutsutu)}>
                      {kutsutu.nimi.charAt(0).toUpperCase()}
                    </button>
                  )}
                </span>
              }
              <button type="button" className="vorm-kutsu-lisa" aria-label={t("eesmargivorm.kutsu")} onClick={() => setKutsuAvatud(true)}>
                <Ikoon nimi="pluss" suurus={20} />
              </button>
              <p className="vaike">
                {uuedKutsutud.length > 0
                  ? t("eesmargivorm.saavad_kutse", { nimed: kutsutudNimed, count: uuedKutsutud.length })
                  : t("eesmargivorm.kutsu_tekst")}
              </p>
            </div>
          </Aken>
        }

        <Nupp variant="pohi" type="submit">{vana ? t("eesmargivorm.salvesta") : t("eesmargivorm.loo")}</Nupp>
      </form>

      {/* Kutsumine: nimi ja e-post (KutsutuVorm) või kontaktidest (2w, liikmed ja juba kutsutud lukus, vormis valitud on märgitud) */}
      <AlumineLeht
        avatud={kutsuAvatud}
        sulge={sulgeKutsu}
        pealkiri={kutsuKontaktid ? t("kutse.apist") : t("eesmargivorm.kutsu_kaasa")}
        tagasi={kutsuKontaktid ? () => setKutsuKontaktid(false) : undefined}
      >
        {kutsuAvatud && !kutsuKontaktid &&
          <KutsutuVorm kutsutud={vanadKutsutud.concat(uuedKutsutud)} lisa={lisaKutsutu} kontaktidest={() => setKutsuKontaktid(true)} />
        }
        {kutsuAvatud && kutsuKontaktid &&
          <KontaktiValik
            liikmed={vana ? vana.liikmed.map(liige => liige.nimi) : []}
            kutsutud={vanadKutsutud.map(kutsutu => kutsutu.nimi)}
            algus={uuedKutsutud.filter(kutsutu => !kutsutu.epost).map(kontakt => kontakt.nimi)}
            vorm
            kinnita={valiKontaktid}
          />
        }
      </AlumineLeht>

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
    </>
  )
}

export default EesmargiVorm
