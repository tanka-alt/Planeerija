// Plaan.jsx – ostu plaan /planeeri/plaan (disain 2r, 1e + 2s koos, 2t): avaneb vestlusest, kui Planeerija on ostu arvutanud
// (location.state.muudatus = R8 ost() tulemus koos soovi ja nimega). Olekud: "motleb" (täpiring ja kontrollid, iga kontrolli ette
// ilmub ükshaaval roheline linnuke), "plaan" (mida Planeerija uuris, parim soovitus, „Miks just nii?“, vaba raha pärast ostu,
// „Kinnita plaan“ / „Vaata teisi variante“ → uuesti "motleb" ja järgmine variant), "kinnitatud" (täis ring linnukesega,
// muudatused, „Vaata eesmärki“ / „Võta tagasi“). Teised variandid arvutab äpp ise samade funktsioonidega (arvutused/planeerija.js)
import { useContext, useEffect, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import { planeerijaKokkuvote } from "../../api/planeerija";
import { ost, ostuSeis, ostuAlternatiivid } from "../../arvutused/planeerija";
import { umarda, vormindaSumma } from "../../arvutused/yldine";
import { kategooriaNimi } from "../../components/kategooriaNimi";
import { ostuKaart, ostuPohjendus, vabaParastOstu, ostuMuudatused } from "../../components/ostuPlaan";
import Taepiring from "../../components/Taepiring";
import FookusAken from "../../components/FookusAken";
import Aken from "../../components/Aken";
import SoovitusKaart from "../../components/SoovitusKaart";
import Nupp from "../../components/Nupp";
import Ikoon from "../../components/Ikoon";

// Mida Planeerija kontrollib (2r), viimane on "Panen kokku plaani…"; iga kontroll võtab 0,7 s
const KONTROLLID = ["plaan.kontroll_1", "plaan.kontroll_2", "plaan.kontroll_3", "plaan.kontroll_4"];

// Variandi võti: sama sisuga varianti teist korda ei pakuta
function voti(m) {
  return JSON.stringify([m.tulemus, m.allikad, m.karped, m.kuud, m.kuus, m.ootele]);
}

function Plaan() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const navigate = useNavigate();
  const { state } = useLocation();
  const andmed = useContext(EelarveContext);
  const { rakendaSoovitus, votaPlaanTagasi } = andmed;
  const { naitaTeadet } = useContext(TeadeContext);

  // Olek, mitu kontrolli on tehtud, praegune variant (m = ost() tulemus + nimi + soov), nähtud variandid, järjekorras ootavad
  // alternatiivid (soovid), kinnitatud plaan
  const [faas, setFaas] = useState("motleb");
  const [tehtud, setTehtud] = useState(0);
  const [m, setM] = useState(state && state.muudatus ? state.muudatus : null);
  const [nahtud, setNahtud] = useState(state && state.muudatus ? [voti(state.muudatus)] : []);
  const [jarjekord, setJarjekord] = useState([]);
  const [plaan, setPlaan] = useState(null);

  // Mõtleb: iga 0,7 s järel üks linnuke juurde; kui kõik on tehtud, plaan
  useEffect(() => {
    if (faas !== "motleb") {
      return;
    }
    let samm = 0;
    const taimer = setInterval(() => {
      samm = samm + 1;
      if (samm <= KONTROLLID.length) {
        setTehtud(samm);
      } else {
        clearInterval(taimer);
        setFaas("plaan");
      }
    }, 700);
    return () => {
      clearInterval(taimer);
    };
  }, [faas]);

  // Ilma arvutatud ostuta (otse avatud aadress) tagasi vestlusesse
  if (!m) {
    return <Navigate to="/planeeri/vestlus" replace />
  }

  // „Vaata teisi variante“: praeguse variandi alternatiivid (samad mis vestluse nupud) lähevad järjekorra lõppu; näidatakse
  // järjekorrast esimest, mida pole veel nähtud (nii tulevad kordamööda nt „kohe ilma Puhvrifondita“ ja „3 kuuga“), uuesti mõtlemisest
  function teineVariant() {
    const kokkuvote = planeerijaKokkuvote(andmed, kategooria => kategooriaNimi(kategooria, t), () => "", () => ({}));
    const seis = ostuSeis(kokkuvote, kokkuvote.eesmargid, kokkuvote.lisatulud, kokkuvote.saastud);
    const ootel = jarjekord.concat(ostuAlternatiivid(m.soov, m, kokkuvote.eesmargid));
    let uus = null;
    while (ootel.length > 0 && !uus) {
      const soov = ootel.shift();
      const arvutatud = { ...ost(soov, seis), tyyp: "ost", nimi: m.nimi, soov };
      if (arvutatud.olek && !nahtud.includes(voti(arvutatud))) {
        uus = arvutatud;
      }
    }
    if (!uus) {
      naitaTeadet(t("plaan.rohkem_pole"));
      return;
    }
    setM(uus);
    setNahtud(nahtud.concat(voti(uus)));
    setJarjekord(ootel);
    setTehtud(0);
    setFaas("motleb");
  }

  // Kinnitamine: sama rakendaSoovitus() nagu vestluse kaardil (eesmärk, kanded, kärped, ootele, plaanide ajalugu)
  function kinnita() {
    setPlaan(rakendaSoovitus({ id: "r8-" + m.summa, reegel: "R8", muudatused: m }));
    setFaas("kinnitatud");
  }

  // „Võta tagasi“: kõik endiseks, tagasi plaani juurde (saab valida uuesti)
  function votaTagasi() {
    votaPlaanTagasi(plaan);
    naitaTeadet(t("plaan.tagasi_voetud"));
    setPlaan(null);
    setFaas("plaan");
  }

  const kaart = ostuKaart(m, t, keel);
  const vaba = vabaParastOstu(m);
  const lisatuluga = m.tulemus === "alusta" && m.kuus === 0;
  const s = summa => vormindaSumma(summa, keel);

  return (
    <div className="leht planeerija plaan">
      {/* Mõtleb (2r): täpiring, tekst, kontrollid; tehtud kontrolli ette ilmub roheline linnuke, käimasolev on paksus kirjas */}
      {faas === "motleb" &&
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

      {/* Plaan (1e + 2s): mida Planeerija uuris, parim soovitus, miks, vaba raha pärast ostu, nupud */}
      {faas === "plaan" &&
        <>
          <div className="planeerija-pais">
            <Nupp variant="ikoon" silt={t("yldine.tagasi")} onClick={() => navigate(-1)}><Ikoon nimi="tagasi" suurus={20} /></Nupp>
            <span className="planeerija-pais-pealkiri suur">{t("vestlus.pealkiri")}</span>
            <span className="planeerija-pais-tyhi"></span>
          </div>

          <FookusAken silt={t("vestlus.pealkiri")}>
            <p>{t("plaan.uurisin", { nimi: m.nimi, summa: s(m.summa) })}</p>
          </FookusAken>

          <SoovitusKaart paiseta seis={kaart.seis} tekst={kaart.tekst} summad={kaart.summad} />

          <Aken pealkiri={t("planeerija.miks")} sakk>
            <p className="planeerija-miks">{ostuPohjendus(m, t, keel)}</p>
          </Aken>

          {/* Vaba raha pärast ostu: roheline linnuke, alla 100 € (ühe- või kahekohaline summa) kollane hüüumärk (ainult info).
              Alustame ilma kuumakseta: kui palju läheb kohe eesmärgile ja lisatulu meeldetuletus. Kast on alati („Miks just nii?“ sakk) */}
          <Aken>
            <div className="planeerija-kontroll">
              <span className={!lisatuluga && vaba < 100 ? "planeerija-kontroll-ikoon hoiatus" : "planeerija-kontroll-ikoon"}>
                <Ikoon nimi={!lisatuluga && vaba < 100 ? "hyyumark" : "linnuke"} suurus={18} />
              </span>
              {lisatuluga
                ? <div>
                    <p className="planeerija-kontroll-pealkiri">{t("plaan.kohe_eesmargile", { summa: s(umarda(m.summa - m.puudu)) })}</p>
                    <p className="vaike">{t("plaan.lisatulu_vihje")}</p>
                  </div>
                : <div>
                    <p className="planeerija-kontroll-pealkiri">{t("planeerija.parast_ostu", { summa: s(vaba) })}</p>
                    <p className="vaike">
                      {m.kuus > 0 ? t("plaan.kuumakse_arvestatud", { summa: s(m.kuus) }) : t("plaan.eelarve_ei_muutu")}
                      {m.karped.length > 0 ? " " + t("plaan.karbe_periood") : ""}
                    </p>
                  </div>
              }
            </div>
          </Aken>

          {/* Nupud: „Kinnita plaan“ alati all, selle all „Vaata teisi variante“ */}
          <div className="planeerija-vahe"></div>
          <div className="planeerija-nupud">
            <Nupp variant="pohi" onClick={kinnita}>{t("planeerija.kinnita")}</Nupp>
            <Nupp variant="tekst" onClick={teineVariant}>{t("planeerija.teised_variandid")}</Nupp>
          </div>
        </>
      }

      {/* Kinnitatud (2t): täis täpiring linnukesega, mis muutus (rohelised linnukesed), eesmärk, „Võta tagasi“ */}
      {faas === "kinnitatud" && plaan &&
        <>
          <div className="planeerija-pais parem">
            <Nupp variant="ikoon" silt={t("yldine.sulge")} to="/planeeri"><Ikoon nimi="sulge" suurus={18} /></Nupp>
          </div>
          <div className="planeerija-kinnitatud" role="status">
            <Taepiring suurus={200} ikoon="linnuke" ring="tais" />
            <div className="planeerija-keskel-tekst">
              <h1 className="tervitus">{t("planeerija.paigas")}</h1>
              <p>{m.kuus > 0 ? t("plaan.esimene", { summa: s(m.kuus) }) : lisatuluga ? t("plaan.alustatud") : t("plaan.void_osta")}</p>
            </div>
          </div>

          <div className="planeerija-sammud tehtud">
            {ostuMuudatused(m, t, keel).map(rida =>
              <p key={rida.nimi}>
                <span className="planeerija-linnuke suur"><Ikoon nimi="linnuke" suurus={16} /></span>
                <span className="rida-tekst">
                  <span className="rida-nimi">{rida.nimi}</span>
                  <span className="rida-alltekst">{rida.alltekst}</span>
                </span>
              </p>
            )}
          </div>

          <div className="planeerija-vahe"></div>
          <div className="planeerija-nupud">
            <Nupp variant="pohi" to={plaan.aadress}>{t("eesmark.vaata")}</Nupp>
            <Nupp variant="teisene" onClick={votaTagasi}><Ikoon nimi="vota_tagasi" suurus={18} />{t("teade.vota_tagasi")}</Nupp>
            <p className="vaike planeerija-keskel">{t("plaan.tagasi_selgitus")}</p>
          </div>
        </>
      }
    </div>
  )
}

export default Plaan
