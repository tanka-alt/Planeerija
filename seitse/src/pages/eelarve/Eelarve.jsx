// Eelarve.jsx – perioodi kulud: kokkuvõte, viimased 7 päeva, kategooriad ("+ Lisa kategooria"), üle plaani hoiatus; päise menüü.
// Tulude vaade failis Tulud.jsx
import { useContext, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import { kategooriaNimi } from "../../components/kategooriaNimi";
import { periood, paeviPalgapaevani, kulutatudPerioodis, allesPerioodis, kulutatudKategoorias, ulePlaani, limiididKokku, kategooriadPiires, viimasedPaevad, jargminePalgapaev, onLimiit, paevaKulud } from "../../arvutused/eelarve";
import { protsent, vormindaSumma, vormindaKuupaev } from "../../arvutused/yldine";
import Pais from "../../components/Pais";
import Nupp from "../../components/Nupp";
import InfoMull from "../../components/InfoMull";
import Ikoon from "../../components/Ikoon";
import Lulitus from "../../components/Lulitus";
import Aken from "../../components/Aken";
import FookusAken from "../../components/FookusAken";
import Edenemisriba from "../../components/Edenemisriba";
import KategooriaRuut from "../../components/KategooriaRuut";
import HoiatusTeade from "../../components/HoiatusTeade";
import PlaneerijaSoovitusKast from "../../components/PlaneerijaSoovitusKast";
import KuluGraafik from "../../components/KuluGraafik";
import NimekirjaRida from "../../components/NimekirjaRida";
import AlumineLeht from "../../components/AlumineLeht";
import KategooriaVorm from "../../components/KategooriaVorm";
import PysikuludNimekiri from "../../components/PysikuludNimekiri";
import LisaTuluallikas from "../../components/LisaTuluallikas";
import PalgapaevaValik from "../../components/PalgapaevaValik";
import Tulud from "./Tulud";

function Eelarve() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const { tana, kasutaja, kategooriad, arhiiv, tehingud, tuluallikad, aktiivsedSoovitused, lisaKategooria, kustutaKategooria, taastaKategooria, muudaPalgapaeva } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);

  // Päise menüü ja kategooria lisamise paneel
  const [menyyAvatud, setMenyyAvatud] = useState(false);
  const [lisaAvatud, setLisaAvatud] = useState(false);
  // "Tulud ja palgapäev" aken: null = kinni, "nimekiri", "uus" (uus tuluallikas) või muudetav tuluallikas
  const [tuludVaade, setTuludVaade] = useState(null);
  // "Kustutatud eelarved" aken
  const [arhiivAvatud, setArhiivAvatud] = useState(false);

  // Uus kategooria: paneel sulgub, Teade + "Võta tagasi"
  function lisa(andmed) {
    const id = lisaKategooria(andmed);
    setLisaAvatud(false);
    naitaTeadet(t("kategooriad_leht.lisatud", { nimi: andmed.nimi }), () => kustutaKategooria(id));
  }

  // Menüüst "Kustutatud eelarved" aknasse
  function avaArhiiv() {
    setMenyyAvatud(false);
    setArhiivAvatud(true);
  }

  // Kustutatud eelarve tagasi nimekirja (sama limiit, kulud jälle selle all); Teade
  function taasta(kirje) {
    taastaKategooria(kirje);
    naitaTeadet(t("kategooriad_leht.taastatud", { nimi: kategooriaNimi(kirje, t) }));
  }

  // Menüüst "Tulud ja palgapäev" aknasse
  function avaTulud() {
    setMenyyAvatud(false);
    setTuludVaade("nimekiri");
  }

  // Palgapäeva valik: muutub kohe (periood kõikjal), Teade + "Võta tagasi"
  function valiPalgapaev(paev) {
    const vana = kasutaja.palgapaev;
    if (paev === vana) {
      return;
    }
    muudaPalgapaeva(paev, vana);
    naitaTeadet(t("teade.palgapaev_muudetud", { paev }), () => muudaPalgapaeva(vana, paev));
  }

  // Tuluallika ikoon tüübi järgi (nagu Tulude vaates): püsiv = kohver, kord aastas = kviitung, muu = säde
  function tuluIkoon(allikas) {
    if (allikas.tyyp === "pysiv") {
      return "palk";
    }
    return allikas.sagedus === "aasta" ? "kviitung" : "lisatulu";
  }

  // Kulud või tulud: vaade on aadressis (/eelarve?vaade=tulud), et "Tagasi tuludesse" saaks otse Tulude vaatesse viia
  const [otsing, setOtsing] = useSearchParams();
  const vaade = otsing.get("vaade") === "tulud" ? "tulud" : "kulud";
  function muudaVaadet(uus) {
    setOtsing(uus === "tulud" ? { vaade: "tulud" } : {}, { replace: true });
  }

  // Periood ja kokkuvõte: kulutatud, alles ja plaanis (plaanis = kategooriate limiidid kokku)
  const { algus, lopp } = periood(tana, kasutaja.palgapaev);
  // Selles perioodis kustutatud eelarved (arhiiv); vanemad jäävad andmetesse ainult kulude nime jaoks
  const perioodiArhiiv = arhiiv.filter(kirje => kirje.kustutatud >= algus);
  const paevi = paeviPalgapaevani(tana, kasutaja.palgapaev);
  const plaanis = limiididKokku(kategooriad);
  const kulutatud = kulutatudPerioodis(tehingud, algus, lopp);
  const piires = kategooriadPiires(kategooriad, tehingud, algus, lopp);
  const limiidiga = kategooriad.filter(onLimiit);
  const viimased = viimasedPaevad(tehingud, tana, 7);

  // Graafik: ainult perioodi algusest tänaseni (x-telg ei seisa pooleldi tühjana, iga päevaga tuleb üks päev juurde)
  const tanaseni = paevaKulud(tehingud, algus, tana < lopp ? tana : lopp);
  const perioodiPaevad = tanaseni.map(paev => paev.kuupaev);
  const paevaSummad = tanaseni.map(paev => paev.summa);

  // "10. sept – 9. okt"
  const perioodTekst = new Date(algus).toLocaleDateString(keel, { day: "numeric", month: "short" })
    + " – " + new Date(lopp).toLocaleDateString(keel, { day: "numeric", month: "short" });

  // Iga kategooria kulutatud summa ja kui palju üle plaani (hoiatuse jaoks).
  // Limiteerimata "Muu" on nimekirjas alles siis, kui sinna on perioodis kulu lisatud
  const read = kategooriad.map(kategooria => {
    const kategooriasKulutatud = kulutatudKategoorias(tehingud, kategooria.id, algus, lopp);
    return {
      ...kategooria,
      nimi: kategooriaNimi(kategooria, t),
      kulutatud: kategooriasKulutatud,
      ule: ulePlaani(kategooriasKulutatud, kategooria.limiit)
    };
  }).filter(rida => !(rida.id === "muu" && !onLimiit(rida) && rida.kulutatud === 0));
  const ulePlaanis = read.filter(rida => rida.ule > 0);

  // "Alles" ja riba ainult limiidiga kategooriatest (limiteerimata kategooria kulud on "Kulutatud" summas, aga limiite ei vähenda)
  const kulutatudLimiitides = read.filter(onLimiit).reduce((kokku, rida) => kokku + rida.kulutatud, 0);
  const alles = allesPerioodis(plaanis, kulutatudLimiitides);

  return (
    <div className="leht eelarve">
      <Pais
        pealkiri={t("eelarve.pealkiri")}
        parem={<Nupp variant="ikoon" silt={t("yldine.menyy")} onClick={() => setMenyyAvatud(true)}><Ikoon nimi="menyy" suurus={20} /></Nupp>}
      />

      <Lulitus
        silt={t("eelarve.vaade")}
        valikud={[
          { vaartus: "kulud", silt: t("eelarve.kulud") },
          { vaartus: "tulud", silt: t("eelarve.tulud") }
        ]}
        valitud={vaade}
        muuda={muudaVaadet}
      />

      {vaade === "tulud" && <Tulud />}

      {vaade === "kulud" &&
        <>
          {/* Veebis kaks veergu (8 Veeb Eelarve): vasakul kokkuvõte, kategooriad, hoiatused, püsikulud; paremal viimased 7 päeva.
              Koodis järjekord kokkuvõte → viimased 7 päeva → ülejäänu, nii on Tab-klahvi järjekord sama mis ekraanil
              (mobiilis üksteise all, veebis paigutab grid viimased 7 päeva paremale) */}
          <div className="veerud eelarve-veerud">
            <div className="veerg eelarve-kokkuvote">
              {/* Kokkuvõte: periood, kulutatud ja alles, riba, plaanis */}
              <FookusAken seeme={2}>
                <div className="eelarve-periood">
                  <span className="fookus-silt">{perioodTekst}</span>
                  <span className="fookus-vaike">{t("eelarve.paeva_jaanud", { count: paevi })}</span>
                </div>
                <div className="fookus-rida">
                  <div>
                    <p className="fookus-silt">{t("eelarve.kulutatud")}</p>
                    <p className="summa-l">{vormindaSumma(kulutatud, keel)}</p>
                  </div>
                  <div className="eelarve-alles">
                    <p className="fookus-vaike">{t("eelarve.alles")}</p>
                    <p className="eelarve-alles-summa">{vormindaSumma(alles, keel)}</p>
                  </div>
                </div>
                <Edenemisriba protsent={protsent(kulutatudLimiitides, plaanis)} variant="valge" />
                <p className="fookus-vaike">
                  {t("eelarve.plaanis", { summa: vormindaSumma(plaanis, keel) })}{" "}
                  {t("eelarve.piires", { count: piires, kokku: limiidiga.length })}
                </p>
              </FookusAken>
            </div>
            <div className="veerg eelarve-paevad-veerg">
              {/* Viimased 7 päeva: iga päeva kulu ribana, pikim riba on suurim päev; ↗ viib kõigi kulude lehele (/tehingud) */}
              <Aken
                pealkiri={t("eelarve.viimased_paevad", { count: viimased.paevad.length })}
                alapealkiri={t("eelarve.kokku", { summa: vormindaSumma(Math.round(viimased.kokku), keel) })}
                tegevus={<Nupp variant="ikoon" silt={t("eelarve.ava_paevad")} to="/tehingud"><Ikoon nimi="nool_yles" suurus={18} /></Nupp>}
              >
                <ul className="paevad">
                  {viimased.paevad.map((paev, i) => {
                    const kuupaev = new Date(paev.kuupaev);
                    const nadalapaev = kuupaev.toLocaleDateString(keel, { weekday: "long" });
                    // "23.9" (inglise keeles "9/23"): päev ja kuu ilma nullideta, järjekord tõlkest
                    const paevKuu = t("eelarve.paev_kuu", { paev: Number(paev.kuupaev.slice(8)), kuu: Number(paev.kuupaev.slice(5, 7)) });
                    return (
                      <li key={paev.kuupaev} className={i === 0 ? "paev tana" : "paev"}>
                        <span className="paev-nimi">
                          <strong>{i === 0 ? t("yldine.tana") : nadalapaev}</strong>
                          <span>{i === 0 ? nadalapaev + ", " + paevKuu : paevKuu}</span>
                        </span>
                        <span className="paev-rada">
                          <span className="paev-taide" style={{ width: protsent(paev.summa, viimased.suurim) + "%" }}></span>
                        </span>
                        <span className="paev-summa">{vormindaSumma(Math.round(paev.summa), keel)}</span>
                      </li>
                    )
                  })}
                </ul>
              </Aken>
            </div>
            <div className="veerg eelarve-muu">
              {/* Kategooriad kahes veerus; päises "+ Lisa eelarve" (disain 1c) */}
              <div className="eelarve-kategooriad-pais">
                <h3 className="pealkiri-infoga">{t("eelarve.kategooriad")}<InfoMull tekst={t("info.kategooriad")} /></h3>
                <Nupp variant="lisa" onClick={() => setLisaAvatud(true)}>{t("kategooriad_leht.lisa")}</Nupp>
              </div>
              <div className="kategooriad-ruudustik">
                {read.map(rida =>
                  <KategooriaRuut
                    key={rida.id}
                    id={rida.id}
                    ikoon={rida.ikoon}
                    nimi={rida.nimi}
                    kulutatud={rida.kulutatud}
                    limiit={rida.limiit}
                    protsent={protsent(rida.kulutatud, rida.limiit)}
                    ule={rida.ule}
                  />
                )}
              </div>

              {/* Üle plaani: iga kategooria oma aknas. Kui R1 soovitus on aktiivne, on see soovituse kast
                  (silt "Soovitus", kollane hüüumärk, soovitus, vihjerida → vestlus), muidu ainult fakt. R2 (limiit läheneb) samuti kastina */}
              {ulePlaanis.map(rida => {
                const soovitus = aktiivsedSoovitused.find(el => el.id === "r1-" + rida.id);
                return soovitus
                  ? <PlaneerijaSoovitusKast key={rida.id} soovitus={soovitus} />
                  : <Aken key={rida.id}>
                      <HoiatusTeade>
                        {t("eelarve.ule_plaani_tekst", { kategooria: rida.nimi, summa: vormindaSumma(rida.ule, keel) })}
                      </HoiatusTeade>
                    </Aken>
              })}
              {aktiivsedSoovitused.filter(soovitus => soovitus.reegel === "R2").map(soovitus =>
                <PlaneerijaSoovitusKast key={soovitus.id} soovitus={soovitus} />
              )}
            </div>
            <div className="veerg eelarve-graafik">
              {/* Kulud päevade kaupa (disain „Graafiku näidis“) perioodi algusest tänaseni: mobiilis kategooriate ja soovituste järel,
                  veebis "Viimased 7 päeva" all */}
              <Aken pealkiri={t("graafik.kulud")} alapealkiri={perioodTekst}>
                <KuluGraafik kuupaevad={perioodiPaevad} jooned={[{ id: "kulud", nimi: t("graafik.kulud"), vaartused: paevaSummad }]} silt={t("graafik.kulud_silt", { periood: perioodTekst })} />
              </Aken>
            </div>
            <div className="veerg eelarve-pysikulud">
              {/* Püsikulud kategooriate all: päises "+ Lisa püsikulu", rida avab muutmise */}
              <PysikuludNimekiri pealkiri={t("pysikulud.pealkiri")} />
            </div>
          </div>
        </>
      }

      {/* Päise menüü: kategooriad, tulud ja palgapäev, kustutatud eelarved (püsikulud on lehel kategooriate all) */}
      <AlumineLeht avatud={menyyAvatud} sulge={() => setMenyyAvatud(false)} pealkiri={t("eelarve.pealkiri")}>
        <div className="eesmargi-menyy">
          <NimekirjaRida ikoon="silt" nimi={t("eelarve.halda_kategooriaid")} alltekst={t("eelarve.halda_kategooriaid_tekst")} nool to="/kategooriad" />
          <NimekirjaRida ikoon="raha" nimi={t("eelarve.tulud_palgapaev")} alltekst={t("eelarve.tulud_palgapaev_tekst")} nool onClick={avaTulud} />
          <NimekirjaRida ikoon="kustuta" nimi={t("eelarve.kustutatud")} alltekst={t("eelarve.kustutatud_tekst")} nool onClick={avaArhiiv} />
        </div>
      </AlumineLeht>

      {/* Kustutatud eelarved: ainult selle perioodi omad (palgapäeval kaovad siit), kulutatud selles perioodis ja limiit, "Taasta" */}
      <AlumineLeht avatud={arhiivAvatud} sulge={() => setArhiivAvatud(false)} pealkiri={t("eelarve.kustutatud")}>
        <Aken>
          <p className="vaike">{t("eelarve.kustutatud_selgitus", { kuupaev: vormindaKuupaev(jargminePalgapaev(tana, kasutaja.palgapaev), keel) })}</p>
          {perioodiArhiiv.length === 0 && <p>{t("eelarve.kustutatud_tyhi")}</p>}
          {perioodiArhiiv.map(kirje =>
            <NimekirjaRida
              key={kirje.id}
              ikoon={kirje.ikoon}
              nimi={kategooriaNimi(kirje, t)}
              alltekst={t("eelarve.kustutatud_rida", { kulutatud: vormindaSumma(kulutatudKategoorias(tehingud, kirje.id, algus, lopp), keel), limiit: typeof kirje.limiit === "number" ? vormindaSumma(kirje.limiit, keel) : t("kategooriad_leht.limiteerimata").toLowerCase() })}
            >
              <Nupp variant="tekst" onClick={() => taasta(kirje)}>{t("eelarve.taasta")}</Nupp>
            </NimekirjaRida>
          )}
        </Aken>
      </AlumineLeht>

      {/* Tulud ja palgapäev: palgapäeva valik, tuluallikad (vajutades muutmine) ja "+ Lisa tulu"; vorm vahetub samas aknas */}
      <AlumineLeht
        avatud={tuludVaade !== null}
        sulge={() => setTuludVaade(null)}
        pealkiri={tuludVaade === "nimekiri" ? t("eelarve.tulud_palgapaev") : tuludVaade === "uus" ? t("tulud.uus_tuluallikas") : t("tulud.muuda_tuluallikat")}
        tagasi={tuludVaade !== null && tuludVaade !== "nimekiri" ? () => setTuludVaade("nimekiri") : undefined}
      >
        {tuludVaade === "nimekiri" &&
          <div className="tulud-palgapaev">
            <Aken pealkiri={t("alustamine.palgapaev")}>
              <PalgapaevaValik valitud={kasutaja.palgapaev} muuda={valiPalgapaev} silt={t("alustamine.palgapaev")} />
              <p className="vaike">
                {kasutaja.palgapaev === 1 ? t("alustamine.miks_tekst_1") : t("alustamine.miks_tekst", { algus: kasutaja.palgapaev, lopp: kasutaja.palgapaev - 1 })}
              </p>
            </Aken>
            <Aken
              pealkiri={t("tulud.tuluallikad")}
              tegevus={<Nupp variant="lisa" onClick={() => setTuludVaade("uus")}>{t("eelarve.lisa_tulu")}</Nupp>}
            >
              {tuluallikad.map(allikas =>
                <NimekirjaRida
                  key={allikas.id}
                  ikoon={tuluIkoon(allikas)}
                  nimi={allikas.nimi}
                  alltekst={(allikas.summa ? vormindaSumma(allikas.summa, keel) + " · " : "") + t("tulud.sagedus_" + allikas.sagedus)}
                  nool
                  onClick={() => setTuludVaade(allikas)}
                />
              )}
            </Aken>
          </div>
        }
        {tuludVaade === "uus" && <LisaTuluallikas sulge={() => setTuludVaade("nimekiri")} />}
        {tuludVaade !== null && typeof tuludVaade === "object" && <LisaTuluallikas key={tuludVaade.id} allikas={tuludVaade} sulge={() => setTuludVaade("nimekiri")} />}
      </AlumineLeht>

      {/* Uue kategooria paneel (3u) */}
      <AlumineLeht avatud={lisaAvatud} sulge={() => setLisaAvatud(false)} pealkiri={t("kategooriad_leht.lisa")}>
        {lisaAvatud && <KategooriaVorm salvesta={lisa} />}
      </AlumineLeht>
    </div>
  )
}

export default Eelarve
