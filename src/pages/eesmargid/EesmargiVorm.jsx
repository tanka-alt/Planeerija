// EesmargiVorm.jsx – uue eesmärgi loomine (/eesmargid/uus, disain 2k) ja muutmine (/eesmargid/:id/muuda, disain 2z), sama vorm.
// Nimi, ikoon, värv (vaba valik, vaikimisi järgmine vaba), bänner (eelvaade: muster eesmärgi värvis ja ikooni järgi või üleslaaditud pilt),
// sihtsumma, tähtaeg (valikuline, pp.kk.aaaa). Soovituslik sissemakse uueneb kirjutamise ajal.
// "Kutsu kaasa" on alati nähtav (valikuline): nimi ja e-post või kontaktidest; kutse läheb salvestamisel. Eesmärk ei ole "ühine" valikuna,
// vaid muutub ühiseks, kui keegi liitub (onYhine). Paneelid on vormist väljas, sest kutsutu vorm on omaette <form>
// valmis = onboardingu samm 3 ("Lisa"): vorm on AlumineLehes ilma päiseta ja annab andmed lehele (eesmärk luuakse "Alustame" vajutamisel)
import { useContext, useRef, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import { soovituslikSissemakse, vabaVarv, onYhine } from "../../arvutused/eesmargid";
import { loeSumma, nimekiri, vormindaSumma } from "../../arvutused/yldine";
import Pais from "../../components/Pais";
import Aken from "../../components/Aken";
import FookusAken from "../../components/FookusAken";
import Sisend from "../../components/Sisend";
import Nupp from "../../components/Nupp";
import VormiViga from "../../components/VormiViga";
import { kerVeani } from "../../components/kerVeani";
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
import { eesmargiIkoonid } from "../../assets/ikoonid";

// Eesmärgi ikoonid (assets/ikoonid.js). Vormis on korraga näha esimesed 9, "+" avab paneeli kõigi ikoonidega
const IKOONID = eesmargiIkoonid;
const NAHTAVAID = 9;

// Identiteedivärvid järjekorras (CLAUDE.md)
const VARVID = ["eukalypt", "roosa", "mauve", "sinine", "lilla", "roheline", "kollane"];

function EesmargiVorm({ valmis }) {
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
  const [ikoonidAvatud, setIkoonidAvatud] = useState(false);
  const [kutsuAvatud, setKutsuAvatud] = useState(false);
  const [kutsuKontaktid, setKutsuKontaktid] = useState(false);
  const [kutsutud, setKutsutud] = useState(vana ? vana.kutsutud || [] : []);
  const [nimiViga, setNimiViga] = useState("");
  const [summaViga, setSummaViga] = useState("");
  const [tahtaegViga, setTahtaegViga] = useState("");

  // Vale aadress muutmisel
  if (id && !vana) {
    return (
      <div className="leht">
        <Pais pealkiri={t("eesmargivorm.muuda_pealkiri")} />
        <TuhiOlek ikoon="viga" ring="tyhi" pealkiri={t("eesmark.ei_leitud")} tekst={t("eesmark.ei_leitud_tekst")} />
        <Nupp variant="teisene" to="/eesmargid">{t("eesmark.tagasi_eesmarkidesse")}</Nupp>
      </div>
    )
  }

  // Liitunud liikmed (muutmisel; uuel eesmärgil ainult kasutaja ise) ja kas eesmärk on juba ühine
  const yhine = vana ? onYhine(vana) : false;
  const liitunuid = yhine ? vana.liikmed.length : 1;

  // Soovituslik sissemakse (arvutused/eesmargid.js): kogu summa kuus, liitunute korral inimese kohta;
  // kutsututega ka summa inimese kohta, kui kõik liituvad. Tähtaeg ainult siis, kui see on õige kuupäev ("vale" = sellist kuupäeva pole)
  const summa = loeSumma(sihtsumma);
  const kehtivTahtaeg = tahtaeg && tahtaeg !== "vale" ? tahtaeg : "";
  const soovitus = soovituslikSissemakse(summa || 0, vana ? vana.kogutud : 0, kehtivTahtaeg || null, tana, liitunuid);
  const koosKutsututega = soovituslikSissemakse(summa || 0, vana ? vana.kogutud : 0, kehtivTahtaeg || null, tana, liitunuid + kutsutud.length);
  const kutsutudNimed = nimekiri(kutsutud.map(kutsutu => kutsutu.nimi.split(" ")[0]), t("yldine.ja"));

  // Liitunutega: "Kolmekesi on see 75 € inimese kohta" (2–10 inimest), suurema arvu korral "11 inimese peale …"
  let inimeseKohta = t("eesmargivorm.inimese_kohta", { count: liitunuid, summa: vormindaSumma(soovitus.inimeseKohta, keel) });
  if (liitunuid >= 2 && liitunuid <= 10) {
    inimeseKohta = t("eesmargivorm.inimese_kohta_kesi", { kesi: t("eesmargivorm.kesi." + liitunuid), count: liitunuid, summa: vormindaSumma(soovitus.inimeseKohta, keel) });
  }

  // "Kutsu kaasa" tekst: keegi pole kutsutud / kutsutute nimed (uuel "kui eesmärk on loodud", muutmisel "kui salvestad")
  let kutsuTekst = vana ? t("eesmargivorm.kutsu_tekst_muuda") : t("eesmargivorm.kutsu_tekst");
  if (kutsutud.length > 0) {
    kutsuTekst = t(vana ? "eesmargivorm.saavad_kutse_muuda" : "eesmargivorm.saavad_kutse", { nimed: kutsutudNimed, count: kutsutud.length });
  }

  // Vormis näha olevad ikoonid: esimesed 9; kui valitud ikoon on kaugemal, on see viimase asemel
  const nahtavad = IKOONID.slice(0, NAHTAVAID);
  if (!nahtavad.includes(ikoon)) {
    nahtavad[NAHTAVAID - 1] = ikoon;
  }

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

  // Järgmine vaba identiteedivärv: arvesse lähevad kasutaja, liitunud liikmed ja teised kutsutud
  function jargmineVarv(teised) {
    return vabaVarv([{ varv: kasutaja.varv }].concat(vana ? vana.liikmed : [], teised));
  }

  // Nime ja e-postiga kutsutu, paneel sulgub
  function lisaKutsutu(kutsutu) {
    setKutsutud(kutsutud.concat({ ...kutsutu, varv: jargmineVarv(kutsutud) }));
    sulgeKutsu();
  }

  // Kontaktid valitud: e-postiga lisatud jäävad, kontaktidest valitud asenduvad uue valikuga (juba olnud jäävad oma värviga)
  function valiKontaktid(kontaktid) {
    const uued = kutsutud.filter(kutsutu => kutsutu.epost);
    kontaktid.forEach(kontakt => {
      const endine = kutsutud.find(kutsutu => kutsutu.nimi === kontakt.nimi && !kutsutu.epost);
      uued.push(endine || { nimi: kontakt.nimi, varv: jargmineVarv(uued) });
    });
    setKutsutud(uued);
    sulgeKutsu();
  }

  // Mulli puudutamine eemaldab kutsutu (muutmisel tühistab kutse salvestamisel); Teade + "Võta tagasi"
  function eemaldaKutsutu(kutsutu) {
    const vanad = kutsutud;
    setKutsutud(vanad.filter(k => k !== kutsutu));
    naitaTeadet(t("eesmargivorm.kutsutu_eemaldatud", { nimi: kutsutu.nimi }), () => setKutsutud(vanad));
  }

  // Ikoon valitakse: paneel sulgub
  function valiIkoon(uus) {
    setIkoon(uus);
    setIkoonidAvatud(false);
  }

  // Kontrollib välju ja salvestab: uus eesmärk või muudatused (Teade, muutmisel "Võta tagasi")
  function salvesta(e) {
    e.preventDefault();
    kerVeani(e);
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

    const andmed = { nimi, ikoon, varv, pilt, sihtsumma: summa, tahtaeg: kehtivTahtaeg || null, kutsutud };
    if (valmis) {
      valmis({ ...andmed, plaanitudKuus: soovitus.kuus });
      return;
    }
    if (vana) {
      // Muutmisel jääb plaanitud sissemakse samaks (soovitus on ainult info, vt HILJEM.md)
      muudaEesmarki(vana.id, andmed);
      naitaTeadet(t("eesmargivorm.salvestatud"), () => muudaEesmarki(vana.id, vana));
      navigate("/eesmargid/" + vana.id);
    } else {
      // Uus eesmärk on alguses isiklik (liikmeid pole): plaanitud sissemakse = kogu soovituslik summa; kutsutud saavad kutse.
      // Kinnitusleht (Loodud.jsx) vormi asemel, et tagasi-nupp vormi uuesti ei avaks
      const uusId = lisaEesmark({ ...andmed, kogutud: 0, plaanitudKuus: soovitus.kuus, liikmed: [] });
      navigate("/eesmargid/" + uusId + "/loodud", { replace: true, state: { loodud: true } });
    }
    window.scrollTo(0, 0);
  }

  return (
    <>
      <form className={valmis ? "eesmargi-vorm eesmargi-vorm-paneelis" : "leht eesmargi-vorm"} onSubmit={salvesta} noValidate>
        {!valmis && <Pais pealkiri={vana ? t("eesmargivorm.muuda_pealkiri") : t("eesmargivorm.uus_pealkiri")} />}

        <Aken>
          <Sisend ref={nimiRef} silt={t("vorm.nimi")} vaartus={vana ? vana.nimi : otsing.get("nimi") || ""} kohatait={t("eesmargivorm.nimi_naide")} viga={nimiViga} kohustuslik />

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

          {/* Bänner: eelvaade nagu valmis eesmärgil (pildita muster eesmärgi värvis ja ikooni järgi, uueneb kohe);
              paremal all "Lisa pilt", pildiga "Vaheta pilt" ja "Eemalda" (toob mustri tagasi) */}
          <div className="sisend">
            <span className="vorm-rida-pais">
              <span className="sisend-silt">{t("eesmargivorm.banner")}</span>
              <span className="vaike">{t("eesmargivorm.valikuline")}</span>
            </span>
            <div className="vorm-banner">
              <Banner pilt={pilt} varv={varv} seeme={ikoon} />
              <div className="vorm-banner-nupud">
                <PildiNupp muuda={setPilt} silt={pilt ? t("eesmargivorm.vaheta_pilt") : t("eesmargivorm.lisa_pilt")}>
                  <Ikoon nimi="pilt" suurus={16} />
                  {pilt ? t("eesmargivorm.vaheta_pilt") : t("eesmargivorm.lisa_pilt")}
                </PildiNupp>
                {pilt &&
                  <button type="button" className="nupp pildi-nupp" onClick={() => setPilt(null)}>
                    <Ikoon nimi="sulge" suurus={16} />
                    {t("eesmargivorm.eemalda")}
                  </button>
                }
              </div>
            </div>
          </div>

          <div className="vorm-read">
            <Sisend silt={t("eesmargivorm.sihtsumma")} klaviatuur="decimal" lopp="€" vaartus={sihtsumma} muuda={setSihtsumma} viga={summaViga} kohustuslik />
            <KuupaevaSisend silt={t("eesmargivorm.tahtaeg")} vaartus={kehtivTahtaeg} muuda={muudaTahtaega} viga={tahtaegViga} />
          </div>
        </Aken>

        {/* Soovituslik sissemakse eesmärgi värvis (uueneb väljade muutmisel); liitunutega "Kolmekesi …", kutsututega "Kui Sandra ja Jaan liituvad …" */}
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
                {yhine && <p className="vorm-soovitus-tekst">{inimeseKohta}</p>}
                {kutsutud.length > 0 &&
                  <p className="vorm-soovitus-tekst">
                    {t("eesmargivorm.kui_liituvad", { nimed: kutsutudNimed, count: kutsutud.length, summa: vormindaSumma(koosKutsututega.inimeseKohta, keel) })}
                  </p>
                }
              </>
            }
            {summa > 0 && kehtivTahtaeg && !(soovitus.kuid > 0) && <p className="fookus-vaike">{t("vead.tahtaeg_minevikus")}</p>}
          </FookusAken>
        </div>

        {/* Muutmisel ühise eesmärgi liitunud liikmed */}
        {yhine &&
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
          </Aken>
        }

        {/* "Kutsu kaasa" (2k), alati nähtav ja valikuline: kutsutute mullid (puudutus eemaldab), "+" avab kutsumise paneeli; kutse läheb salvestamisel */}
        <Aken
          pealkiri={t("eesmargivorm.kutsu_kaasa")}
          tegevus={kutsutud.length > 0 && <span className="vaike">{t("eesmargivorm.kutsutud", { count: kutsutud.length })}</span>}
        >
          <div className="vorm-kutsu">
            {kutsutud.length > 0 &&
              <span className="vorm-kutsu-mullid">
                {kutsutud.map(kutsutu =>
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
            <p className="vaike">{kutsuTekst}</p>
          </div>
        </Aken>

        <VormiViga viga={nimiViga || summaViga || tahtaegViga} />
        <Nupp variant="pohi" type="submit">{vana ? t("eesmargivorm.salvesta") : t("eesmargivorm.loo")}</Nupp>
      </form>

      {/* Kutsumine: nimi ja e-post (KutsutuVorm) või kontaktidest (2w, liitunud liikmed lukus, vormis kutsutud on märgitud) */}
      <AlumineLeht
        avatud={kutsuAvatud}
        sulge={sulgeKutsu}
        pealkiri={kutsuKontaktid ? t("kutse.apist") : t("eesmargivorm.kutsu_kaasa")}
        tagasi={kutsuKontaktid ? () => setKutsuKontaktid(false) : undefined}
      >
        {kutsuAvatud && !kutsuKontaktid &&
          <KutsutuVorm kutsutud={kutsutud} lisa={lisaKutsutu} kontaktidest={() => setKutsuKontaktid(true)} />
        }
        {kutsuAvatud && kutsuKontaktid &&
          <KontaktiValik
            liikmed={vana ? vana.liikmed.map(liige => liige.nimi) : []}
            algus={kutsutud.filter(kutsutu => !kutsutu.epost).map(kontakt => kontakt.nimi)}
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
