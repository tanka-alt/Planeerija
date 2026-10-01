// Eelarve.jsx – perioodi kulud: kokkuvõte, viimased 7 päeva, kategooriad, üle plaani hoiatus; Tulude vaade failis Tulud.jsx
import { Fragment, useContext } from "react";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { periood, paeviPalgapaevani, kulutatudPerioodis, allesPerioodis, kulutatudKategoorias, ulePlaani, limiididKokku, kategooriadPiires, viimasedPaevad } from "../../arvutused/eelarve";
import { protsent, vormindaSumma } from "../../arvutused/yldine";
import Pais from "../../components/Pais";
import Nupp from "../../components/Nupp";
import Ikoon from "../../components/Ikoon";
import Lulitus from "../../components/Lulitus";
import Aken from "../../components/Aken";
import FookusAken from "../../components/FookusAken";
import Edenemisriba from "../../components/Edenemisriba";
import KategooriaRuut from "../../components/KategooriaRuut";
import HoiatusTeade from "../../components/HoiatusTeade";
import VihjeRida from "../../components/VihjeRida";
import Tulud from "./Tulud";

function Eelarve() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const { tana, kasutaja, kategooriad, tehingud, aktiivsedSoovitused } = useContext(EelarveContext);

  // Kulud või tulud: vaade on aadressis (/eelarve?vaade=tulud), et "Tagasi tuludesse" saaks otse Tulude vaatesse viia
  const [otsing, setOtsing] = useSearchParams();
  const vaade = otsing.get("vaade") === "tulud" ? "tulud" : "kulud";
  function muudaVaadet(uus) {
    setOtsing(uus === "tulud" ? { vaade: "tulud" } : {}, { replace: true });
  }

  // Periood ja kokkuvõte: kulutatud, alles ja plaanis (plaanis = kategooriate limiidid kokku)
  const { algus, lopp } = periood(tana, kasutaja.palgapaev);
  const paevi = paeviPalgapaevani(tana, kasutaja.palgapaev);
  const plaanis = limiididKokku(kategooriad);
  const kulutatud = kulutatudPerioodis(tehingud, algus, lopp);
  const alles = allesPerioodis(plaanis, kulutatud);
  const piires = kategooriadPiires(kategooriad, tehingud, algus, lopp);
  const viimased = viimasedPaevad(tehingud, tana, 7);

  // "10. sept – 9. okt"
  const perioodTekst = new Date(algus).toLocaleDateString(keel, { day: "numeric", month: "short" })
    + " – " + new Date(lopp).toLocaleDateString(keel, { day: "numeric", month: "short" });

  // Iga kategooria kulutatud summa ja kui palju üle plaani (hoiatuse jaoks)
  const read = kategooriad.map(kategooria => {
    const kategooriasKulutatud = kulutatudKategoorias(tehingud, kategooria.id, algus, lopp);
    return {
      ...kategooria,
      nimi: t("kategooriad." + kategooria.id, kategooria.nimi),
      kulutatud: kategooriasKulutatud,
      ule: ulePlaani(kategooriasKulutatud, kategooria.limiit)
    };
  });
  const ulePlaanis = read.filter(rida => rida.ule > 0);

  return (
    <div className="leht eelarve">
      <Pais
        pealkiri={t("eelarve.pealkiri")}
        parem={<Nupp variant="ikoon" silt={t("yldine.menyy")}><Ikoon nimi="menyy" suurus={20} /></Nupp>}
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
            <Edenemisriba protsent={protsent(kulutatud, plaanis)} variant="valge" />
            <p className="fookus-vaike">
              {t("eelarve.plaanis", { summa: vormindaSumma(plaanis, keel) })}{" "}
              {t("eelarve.piires", { count: piires, kokku: kategooriad.length })}
            </p>
          </FookusAken>

          {/* Viimased 7 päeva: iga päeva kulu ribana, pikim riba on suurim päev */}
          <Aken
            pealkiri={t("eelarve.viimased_paevad", { count: viimased.paevad.length })}
            alapealkiri={t("eelarve.kokku", { summa: vormindaSumma(Math.round(viimased.kokku), keel) })}
            tegevus={<Nupp variant="ikoon" silt={t("eelarve.ava_paevad")}><Ikoon nimi="nool_yles" suurus={18} /></Nupp>}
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

          {/* Kategooriad kahes veerus. Pliiatsiga muutmine tuleb etapis 3 */}
          <div className="eelarve-kategooriad-pais">
            <h3>{t("eelarve.kategooriad")}</h3>
            <Nupp variant="ikoon" silt={t("eelarve.muuda_kategooriaid")}><Ikoon nimi="pliiats" suurus={18} /></Nupp>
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

          {/* Üle plaani: fakt ja assistendi vihje (kui selle kategooria R1 soovitus on aktiivne) */}
          {ulePlaanis.length > 0 &&
            <Aken>
              {ulePlaanis.map(rida =>
                <Fragment key={rida.id}>
                  <HoiatusTeade>
                    {t("eelarve.ule_plaani_tekst", { kategooria: rida.nimi, summa: vormindaSumma(rida.ule, keel) })}
                  </HoiatusTeade>
                  {aktiivsedSoovitused.some(soovitus => soovitus.id === "r1-" + rida.id) && <VihjeRida soovitus={"r1-" + rida.id} />}
                </Fragment>
              )}
            </Aken>
          }
        </>
      }
    </div>
  )
}

export default Eelarve
