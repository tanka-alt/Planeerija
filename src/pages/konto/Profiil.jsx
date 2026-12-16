// Profiil.jsx – profiili muutmine /konto/profiil (disain „Muuda profiili“, K2): pilt, nimi, e-post, telefon ja Ülevaate bänner
// (pilt või muster kasutaja värvis). Pildi nupp avab akna „Profiilipilt“: värv (pilt ära, esitäht selles värvis) või pildi üleslaadimine,
// veebis ka lohistamine. „Salvesta“ → muudaProfiili() (uus eesnimi ja värv ka ühiste eesmärkide liikmetesse ja kannetesse),
// Konto leht ja Teade „Võta tagasi“
import { useContext, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import { epostOnOige, telefonOnOige } from "../../arvutused/yldine";
import { pildiAadress } from "../../components/pildiAadress";
import { loePilt } from "../../components/loePilt";
import Pais from "../../components/Pais";
import Aken from "../../components/Aken";
import Sisend from "../../components/Sisend";
import Banner from "../../components/Banner";
import PildiNupp from "../../components/PildiNupp";
import AlumineLeht from "../../components/AlumineLeht";
import Ikoon from "../../components/Ikoon";
import Nupp from "../../components/Nupp";
import VormiViga from "../../components/VormiViga";
import { kerVeani } from "../../components/kerVeani";

// Identiteedivärvid (sama järjekord nagu eesmärgi vormis)
const VARVID = ["eukalypt", "roosa", "mauve", "sinine", "lilla", "roheline", "kollane"];

function Profiil() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { kasutaja, muudaProfiili } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);
  const nimiRef = useRef();
  const epostRef = useRef();
  const koodRef = useRef();
  const telefonRef = useRef();

  // Salvestatud telefon „+372 5234 5678“ → suunakood ja number eraldi väljadele (suunakoodita number: vaikimisi +372)
  const telefon = kasutaja.telefon || "";
  const koodiga = telefon.startsWith("+");
  const algKood = koodiga ? telefon.split(" ")[0] : "+372";
  const algNumber = koodiga ? telefon.split(" ").slice(1).join(" ") : telefon;

  // Pilt, värv ja bänner muutuvad eelvaates kohe, salvestatakse alles „Salvesta“ nupuga; pildi aken, lohistamine, väljade vead
  const [pilt, setPilt] = useState(kasutaja.pilt);
  const [varv, setVarv] = useState(kasutaja.varv);
  const [banner, setBanner] = useState(kasutaja.banner);
  const [pildiAken, setPildiAken] = useState(false);
  const [lohistab, setLohistab] = useState(false);
  const [vead, setVead] = useState({});

  // Värvi valik: pilt ära, esitäht selles värvis
  function valiVarv(uus) {
    setVarv(uus);
    setPilt(null);
    setPildiAken(false);
  }

  // Üles laaditud või lohistatud pilt
  function valiPilt(uus) {
    setPilt(uus);
    setPildiAken(false);
  }

  // Lohistamine (veebis): dragOver peab keelama brauseri enda tegevuse (pildi avamine), drop annab faili
  function lohistamine(e) {
    e.preventDefault();
    setLohistab(e.type === "dragover");
    if (e.type === "drop") {
      loePilt(e.dataTransfer.files[0], valiPilt);
    }
  }

  // Kontrollib välju ja salvestab; Teade „Võta tagasi“ taastab endised väärtused
  function salvesta(e) {
    e.preventDefault();
    kerVeani(e);
    const nimi = nimiRef.current.value.trim();
    const epost = epostRef.current.value.trim();
    const kood = koodRef.current.value.trim();
    const number = telefonRef.current.value.trim();
    setVead({});
    if (nimi === "") {
      setVead({ nimi: t("vead.nimi_tyhi") });
      return;
    }
    if (epost === "") {
      setVead({ epost: t("vead.epost_tyhi") });
      return;
    }
    if (!epostOnOige(epost)) {
      setVead({ epost: t("vead.epost_vale") });
      return;
    }
    // Telefon on valikuline: tühja numbri korral suunakoodi ei kontrollita
    if (number !== "" && !/^\+[0-9]{1,4}$/.test(kood)) {
      setVead({ kood: t("vead.suunakood_vale") });
      return;
    }
    if (number !== "" && !telefonOnOige(kood + " " + number)) {
      setVead({ telefon: t("vead.telefon_vale") });
      return;
    }
    const endised = muudaProfiili({ nimi, epost, telefon: number === "" ? "" : kood + " " + number, pilt, varv, banner });
    navigate("/konto");
    naitaTeadet(t("profiil.salvestatud"), () => muudaProfiili(endised));
  }

  return (
    <form className="leht profiil" onSubmit={salvesta} noValidate>
      <Pais pealkiri={t("profiil.pealkiri")} />

      {/* Profiilipilt (või esitäht kasutaja värvis), nupp avab pildi akna */}
      <div className="profiil-pilt">
        {pilt
          ? <img src={pildiAadress(pilt)} alt="" />
          : <span className={"konto-taht id-" + varv} aria-hidden="true">{kasutaja.nimi.slice(0, 1)}</span>
        }
        <Nupp variant="ikoon" silt={t("konto.muuda_pilti")} onClick={() => setPildiAken(true)}><Ikoon nimi="pilt" suurus={16} /></Nupp>
      </div>

      {/* Nimi, e-post ja telefon (valikuline, SMS-kutsete jaoks) */}
      <Aken>
        <div className="profiil-valjad">
          <Sisend silt={t("vorm.nimi")} ref={nimiRef} vaartus={kasutaja.nimi} viga={vead.nimi} kohustuslik />
          <Sisend silt={t("sisselogimine.epost")} ref={epostRef} tyyp="email" vaartus={kasutaja.epost} viga={vead.epost} kohustuslik />
          {/* Telefon: suunakood (vaikimisi +372, muudetav) ja number kõrvuti */}
          <div className="profiil-telefon">
            <Sisend silt={t("profiil.suunakood")} ref={koodRef} tyyp="tel" klaviatuur="tel" vaartus={algKood} viga={vead.kood} />
            <Sisend silt={t("profiil.telefon")} ref={telefonRef} tyyp="tel" klaviatuur="tel" vaartus={algNumber}
              kohatait="5123 4567" viga={vead.telefon} />
          </div>
        </div>
      </Aken>

      {/* Ülevaate bänner: eelvaade nagu Ülevaates, „Lisa pilt“ / „Vaheta pilt“ ja „Eemalda“ (toob mustri kasutaja värvis) */}
      <Aken pealkiri={t("profiil.banner")} alapealkiri={t("profiil.banner_tekst")}>
        <div className="vorm-banner">
          <Banner pilt={banner} asetus="center 58%" varv={varv} seeme="kasutaja" />
          <div className="vorm-banner-nupud">
            <PildiNupp muuda={setBanner} silt={banner ? t("eesmargivorm.vaheta_pilt") : t("eesmargivorm.lisa_pilt")}>
              <Ikoon nimi="pilt" suurus={16} />
              {banner ? t("eesmargivorm.vaheta_pilt") : t("eesmargivorm.lisa_pilt")}
            </PildiNupp>
            {banner &&
              <button type="button" className="nupp pildi-nupp" onClick={() => setBanner(null)}>
                <Ikoon nimi="sulge" suurus={16} />
                {t("eesmargivorm.eemalda")}
              </button>
            }
          </div>
        </div>
      </Aken>

      <VormiViga viga={vead.nimi || vead.epost || vead.kood || vead.telefon} />
      <Nupp variant="pohi" type="submit">{t("yldine.salvesta")}</Nupp>

      {/* Pildi aken: värv (esitäht) või pildi üleslaadimine; veebis saab pildi ka alale lohistada */}
      <AlumineLeht avatud={pildiAken} sulge={() => setPildiAken(false)} pealkiri={t("profiil.pilt_pealkiri")}>
        <Aken pealkiri={t("profiil.varv")} alapealkiri={t("profiil.varv_tekst")}>
          <div className="vorm-varvid" role="group" aria-label={t("profiil.varv")}>
            {VARVID.map(nimi =>
              <button key={nimi} type="button" className={"vorm-varv id-" + nimi + (!pilt && nimi === varv ? " valitud" : "")}
                aria-pressed={!pilt && nimi === varv} aria-label={t("eesmargivorm.varvid." + nimi)} onClick={() => valiVarv(nimi)}>
              </button>
            )}
          </div>
        </Aken>
        <div className={lohistab ? "profiil-lohista lohistab" : "profiil-lohista"}
          onDragOver={lohistamine} onDragLeave={() => setLohistab(false)} onDrop={lohistamine}>
          <PildiNupp muuda={valiPilt} silt={t("profiil.laadi")}>
            <Ikoon nimi="pilt" suurus={16} />
            {t("profiil.laadi")}
          </PildiNupp>
          <span className="vaike profiil-lohista-tekst">{t("profiil.lohista")}</span>
        </div>
      </AlumineLeht>
    </form>
  )
}

export default Profiil
