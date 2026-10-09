// Ylevaade.jsx – avaleht: tervitus, bänner, kiirtegevused, sel perioodil (vaba raha ja kategooriad), eesmärgid
import { useContext, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { DEMOREZIIM } from "../../seaded";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import { periood, paeviPalgapaevani, sissetulek, pysikuludKokku, vabaRaha, kulutatudPerioodis, allesPerioodis, paevarytm, kulutatudKategoorias, ulePlaani, lisatuluVabaRahas, paevaKulud, kogunev } from "../../arvutused/eelarve";
import { eesmargiStaatus, onPeatatud } from "../../arvutused/eesmargid";
import { protsent, vormindaSumma } from "../../arvutused/yldine";
import Aken from "../../components/Aken";
import Nupp from "../../components/Nupp";
import InfoMull from "../../components/InfoMull";
import PlaneerijaSoovitusKast from "../../components/PlaneerijaSoovitusKast";
import KuluGraafik from "../../components/KuluGraafik";
import Ikoon from "../../components/Ikoon";
import Banner from "../../components/Banner";
import FookusAken from "../../components/FookusAken";
import Edenemisriba from "../../components/Edenemisriba";
import Kiirtegevused from "../../components/Kiirtegevused";
import KategooriaRuut from "../../components/KategooriaRuut";
import { kategooriaNimi } from "../../components/kategooriaNimi";
import EesmargiKaart from "../../components/EesmargiKaart";
import LisaTehing from "../../components/LisaTehing";
import AlumineLeht from "../../components/AlumineLeht";
import EesmargiPopup from "../../components/EesmargiPopup";
import KategooriaVorm from "../../components/KategooriaVorm";

function Ylevaade() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const andmed = useContext(EelarveContext);
  const { tana, kasutaja, kategooriad, tuluallikad, pysikulud, lisaKategooria, kustutaKategooria, aktiivsedSoovitused } = andmed;
  const { naitaTeadet } = useContext(TeadeContext);

  // Demorežiimis näitab aadress /?olek=tyhi tühja olekut (tehinguid ja eesmärke pole), andmeid ei muudeta.
  // useSearchParams loeb aadressi ?-järgse osa (otsing.get("olek") → "tyhi")
  const [otsing] = useSearchParams();
  const tyhi = DEMOREZIIM && otsing.get("olek") === "tyhi";
  const tehingud = tyhi ? [] : andmed.tehingud;
  const eesmargid = tyhi ? [] : andmed.eesmargid;
  const pysikuludPole = tyhi || andmed.pysikulud.length === 0;

  // Planeerija kõige tähtsam ettepanek (soovitused on prioriteedi järjekorras R1 → R2 → R3/R7 → R4); R5 ja R6 on ainult Planeeri lehel.
  // Kast on selle osa all, millega soovitus seostub: eesmärgid (R3, R7) eesmärkide all, muu (R1, R2 limiidid, R4 lisatulu) "Sel perioodil" all
  const soovitus = tyhi ? null : aktiivsedSoovitused.find(el => el.reegel !== "R5" && el.reegel !== "R6") || null;
  const eesmargiSoovitus = soovitus && (soovitus.reegel === "R3" || soovitus.reegel === "R7");

  // Tehingu lisamise (kulu või tulu), kandmise ja eelarve lisamise paneel avatud või kinni
  const [lisaKuluAvatud, setLisaKuluAvatud] = useState(false);
  const [lisaTuluAvatud, setLisaTuluAvatud] = useState(false);
  const [kanneAvatud, setKanneAvatud] = useState(false);
  const [lisaEelarveAvatud, setLisaEelarveAvatud] = useState(false);

  // "Lisa kulu": eelarveteta viib eelarvete lehele (kulu lisamiseks on vaja eelarvet), muidu avab tehingu paneeli
  const navigate = useNavigate();
  function lisaKulu() {
    if (kategooriad.length === 0) {
      navigate("/kategooriad", { state: { kuluJaoks: true } });
      return;
    }
    setLisaKuluAvatud(true);
  }

  // Kandmise paneelis valitud eesmärgi id; null = paneelis on eesmärkide nimekiri
  const [kanneEesmark, setKanneEesmark] = useState(null);

  // Sulgeb kandmise paneeli, järgmine kord algab see jälle nimekirjast
  function sulgeKanne() {
    setKanneAvatud(false);
    setKanneEesmark(null);
  }

  // Uus eelarve (kategooria): paneel sulgub, Teade + "Võta tagasi" (nagu Eelarve lehel)
  function lisaEelarve(uus) {
    const id = lisaKategooria(uus);
    setLisaEelarveAvatud(false);
    naitaTeadet(t("kategooriad_leht.lisatud", { nimi: uus.nimi }), () => kustutaKategooria(id));
  }

  // Periood, vaba raha, kulutatud ja päevarütm (kõik arvutused failist arvutused/eelarve.js).
  // Vaba raha alla suunatud lisatulu lisandub selle perioodi sissetulekule
  const { algus, lopp } = periood(tana, kasutaja.palgapaev);
  const vaba = vabaRaha(sissetulek(tuluallikad) + lisatuluVabaRahas(tehingud, algus, lopp), pysikuludKokku(pysikulud));
  const alles = allesPerioodis(vaba, kulutatudPerioodis(tehingud, algus, lopp));
  const paevi = paeviPalgapaevani(tana, kasutaja.palgapaev);

  // Graafik: kogu perioodi päevad (x-telg) ja iga kategooria kogunevad kulud tänaseni; ainult kuludega kategooriad, suurem ees (tumedam joon)
  const perioodiPaevad = paevaKulud(tehingud, algus, lopp).map(paev => paev.kuupaev);
  const kategooriaJooned = kategooriad
    .map(kategooria => ({
      id: kategooria.id,
      nimi: kategooriaNimi(kategooria, t),
      vaartused: kogunev(paevaKulud(tehingud, algus, tana < lopp ? tana : lopp, kategooria.id).map(paev => paev.summa))
    }))
    .filter(joon => joon.vaartused[joon.vaartused.length - 1] > 0)
    .sort((a, b) => b.vaartused[b.vaartused.length - 1] - a.vaartused[a.vaartused.length - 1]);

  // Tühi olek: perioodis pole veel ühtegi kulu
  const kuludPole = !tehingud.some(tehing => tehing.tyyp === "kulu" && tehing.kuupaev >= algus && tehing.kuupaev <= lopp);

  // Kuupäevad tekstina: "kolmapäev, 23. september" ja "10. sept – 9. okt"
  const tanaTekst = new Date(tana).toLocaleDateString(keel, { weekday: "long", day: "numeric", month: "long" });
  const perioodTekst = new Date(algus).toLocaleDateString(keel, { day: "numeric", month: "short" })
    + " – " + new Date(lopp).toLocaleDateString(keel, { day: "numeric", month: "short" });

  return (
    <div className="leht ylevaade">
      {/* Mobiili päis: kuupäev (veebis on kuupäev ülemises päises) */}
      <div className="ylevaade-pais">
        <span className="ylevaade-kuupaev">{tanaTekst}</span>
      </div>

      {/* Tervitus ja päevi palgapäevani */}
      <div className="ylevaade-tervitus">
        <h1 className="tervitus">{t("ylevaade.tere", { nimi: kasutaja.nimi.split(" ")[0] })}</h1>
        <span className="palgapaeva-pill">
          <Ikoon nimi="kalender" suurus={16} />
          {t("ylevaade.palgapaevani", { count: paevi })}
        </span>
      </div>

      <Banner pilt={kasutaja.banner} asetus="center 58%" varv={kasutaja.varv} seeme="kasutaja" />

      {/* Veebis kaks veergu: vasakul "Sel perioodil", paremal kiirtegevused ja eesmärgid */}
      <div className="ylevaade-ruudustik">
        <div className="ylevaade-kiir">
          <Kiirtegevused
            pealkiri={t("ylevaade.kiirtegevused")}
            tegevused={[
              { silt: t("menyy.planeeri"), ikoon: "planeeri", to: "/planeeri" },
              { silt: t("ylevaade.kanna_eesmarki"), ikoon: "eesmargid", onClick: () => setKanneAvatud(true) },
              { silt: t("yldine.lisa_kulu"), ikoon: "miinus", onClick: lisaKulu },
              { silt: t("yldine.lisa_tulu"), ikoon: "pluss", onClick: () => setLisaTuluAvatud(true) }
            ]}
          />


        </div>

        <div className="ylevaade-periood">
          {/* Tühi olek (1b): perioodis pole veel kulusid */}
          {kuludPole &&
            <FookusAken>
              <h2 className="fookus-pealkiri">{t("ylevaade.alustame")}</h2>
              <p>{t("ylevaade.alusta_kulust")}</p>
              <Nupp variant="lisa" onClick={lisaKulu}>{t("yldine.lisa_kulu")}</Nupp>
            </FookusAken>
          }

          {/* Ilma püsikuludeta (1b): vaba raha ei saa arvutada, tekst ja link püsikulude lehele */}
          {pysikuludPole &&
            <Aken pealkiri={t("ylevaade.sel_perioodil")} alapealkiri={perioodTekst}>
              <p className="ylevaade-tyhi-tekst">{t("ylevaade.pysikulud_tekst", { paev: kasutaja.palgapaev })}</p>
              <Nupp variant="tekst" to="/pysikulud">{t("ylevaade.lisa_pysikulud")}</Nupp>
            </Aken>
          }

          {!pysikuludPole &&
            <Aken
              pealkiri={t("ylevaade.sel_perioodil")}
              alapealkiri={perioodTekst}
              tegevus={<Nupp variant="ikoon" to="/eelarve" silt={t("ylevaade.ava_eelarve")}><Ikoon nimi="nool_yles" suurus={18} /></Nupp>}
            >
              {/* Vaba raha: alles, sellest päevarütm, riba */}
              <FookusAken seeme={1}>
                <div className="fookus-rida">
                  <div>
                    <p className="fookus-silt">{t("ylevaade.vaba_raha")}</p>
                    <p className="summa-l">{vormindaSumma(alles, keel)}</p>
                  </div>
                  <p className="fookus-parem">
                    {t("ylevaade.alles_summast", { summa: vormindaSumma(vaba, keel) })}<br />
                    {t("ylevaade.paevas", { summa: vormindaSumma(Math.round(paevarytm(alles, paevi)), keel) })}
                  </p>
                </div>
                <Edenemisriba protsent={protsent(alles, vaba)} variant="valge" />
              </FookusAken>

              {/* Eelarved (kategooriad) ridadena (veebis kahes veerus); päises "+ Lisa eelarve" nagu Eelarve lehel */}
              <div className="ylevaade-eelarved-pais">
                <p className="ylevaade-alapealkiri pealkiri-infoga">{t("ylevaade.kategooriad")}<InfoMull tekst={t("info.kategooriad")} /></p>
                <Nupp variant="lisa" onClick={() => setLisaEelarveAvatud(true)}>{t("kategooriad_leht.lisa")}</Nupp>
              </div>
              <div className="ylevaade-kategooriad">
                {kategooriad.map(kategooria => {
                  const kulutatud = kulutatudKategoorias(tehingud, kategooria.id, algus, lopp);
                  const ule = ulePlaani(kulutatud, kategooria.limiit);
                  // Limiteerimata "Muu" on näha alles siis, kui sinna on perioodis kulu lisatud
                  if (kategooria.id === "muu" && typeof kategooria.limiit !== "number" && kulutatud === 0) {
                    return null;
                  }
                  return (
                    <KategooriaRuut
                      key={kategooria.id}
                      variant="rida"
                      id={kategooria.id}
                      ikoon={kategooria.ikoon}
                      nimi={kategooriaNimi(kategooria, t)}
                      kulutatud={kulutatud}
                      limiit={kategooria.limiit}
                      protsent={protsent(kulutatud, kategooria.limiit)}
                      ule={ule}
                    />
                  )
                })}
              </div>

              {/* Kategooriate kulud perioodis: iga kategooria oma joonena (kogunev), legendiga */}
              {kategooriaJooned.length > 0 &&
                <>
                  <p className="ylevaade-alapealkiri">{t("graafik.kategooriad")}</p>
                  <KuluGraafik variant="jooned" kuupaevad={perioodiPaevad} jooned={kategooriaJooned} silt={t("graafik.kategooriad_silt", { periood: perioodTekst })} />
                </>
              }
            </Aken>
          }

          {/* Planeerija ettepanek limiitide või lisatulu kohta: kohe eelarve kategooriate all */}
          {soovitus && !eesmargiSoovitus && <PlaneerijaSoovitusKast soovitus={soovitus} />}
        </div>

        <div className="ylevaade-eesmargid">
          <Aken pealkiri={t("ylevaade.eesmargid")} tegevus={<Nupp variant="tekst" to="/eesmargid">{t("yldine.vaata_koiki")}</Nupp>}>
            {/* Eesmärke pole: küsimus ja lisa-nupp (1b) */}
            {eesmargid.length === 0 &&
              <>
                <p className="vaike">{t("ylevaade.eesmargid_tyhi")}</p>
                <Nupp variant="lisa" to="/eesmargid/uus">{t("ylevaade.lisa_eesmark")}</Nupp>
              </>
            }
            {eesmargid.map(eesmark =>
              <EesmargiKaart
                key={eesmark.id}
                variant="rida"
                id={eesmark.id}
                nimi={eesmark.nimi}
                ikoon={eesmark.ikoon}
                varv={eesmark.varv}
                kogutud={eesmark.kogutud}
                sihtsumma={eesmark.sihtsumma}
                protsent={protsent(eesmark.kogutud, eesmark.sihtsumma)}
                staatus={eesmargiStaatus(eesmark, tana)}
                peatatudKuni={onPeatatud(eesmark, tana) ? eesmark.peatatudKuni : null}
                liikmed={eesmark.liikmed}
              />
            )}
          </Aken>

          {/* Planeerija ettepanek eesmärgi kohta: eesmärkide all */}
          {eesmargiSoovitus && <PlaneerijaSoovitusKast soovitus={soovitus} />}
        </div>
      </div>

      {/* Tehingu lisamise paneel (avaneb "Lisa kulu" nupust) */}
      <LisaTehing avatud={lisaKuluAvatud} sulge={() => setLisaKuluAvatud(false)} />
      <LisaTehing algTyyp="tulu" avatud={lisaTuluAvatud} sulge={() => setLisaTuluAvatud(false)} />

      {/* Kandmise paneel ("Kanna eesmärki" nupust): alguses eesmärkide nimekiri (igal real "+" ja nool detailile), "+" järel samas paneelis
          kandmise sisu ja pealkirja ees tagasi-nupp nimekirja */}
      <AlumineLeht
        avatud={kanneAvatud}
        sulge={sulgeKanne}
        pealkiri={t("eesmark.kanna")}
        tagasi={kanneEesmark === null ? null : () => setKanneEesmark(null)}
      >
        {kanneAvatud && kanneEesmark === null &&
          <Aken>
            {eesmargid.length === 0 &&
              <>
                <p className="vaike">{t("ylevaade.eesmargid_tyhi")}</p>
                <Nupp variant="lisa" to="/eesmargid/uus">{t("ylevaade.lisa_eesmark")}</Nupp>
              </>
            }
            {eesmargid.map(eesmark =>
              <EesmargiKaart
                key={eesmark.id}
                variant="rida"
                id={eesmark.id}
                nimi={eesmark.nimi}
                ikoon={eesmark.ikoon}
                varv={eesmark.varv}
                kogutud={eesmark.kogutud}
                sihtsumma={eesmark.sihtsumma}
                protsent={protsent(eesmark.kogutud, eesmark.sihtsumma)}
                staatus={eesmargiStaatus(eesmark, tana)}
                peatatudKuni={onPeatatud(eesmark, tana) ? eesmark.peatatudKuni : null}
                liikmed={eesmark.liikmed}
                kanna={() => setKanneEesmark(eesmark.id)}
              />
            )}
          </Aken>
        }
        {kanneAvatud && kanneEesmark !== null && <EesmargiPopup eesmarkId={kanneEesmark} sulge={sulgeKanne} />}
      </AlumineLeht>

      {/* Uue eelarve paneel (sama mis Eelarve lehel "+ Lisa eelarve") */}
      <AlumineLeht avatud={lisaEelarveAvatud} sulge={() => setLisaEelarveAvatud(false)} pealkiri={t("kategooriad_leht.lisa")}>
        {lisaEelarveAvatud && <KategooriaVorm salvesta={lisaEelarve} />}
      </AlumineLeht>
    </div>
  )
}

export default Ylevaade
