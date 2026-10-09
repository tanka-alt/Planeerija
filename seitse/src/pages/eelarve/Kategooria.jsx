// Kategooria.jsx – ühe kategooria kokkuvõte (limiit ja "Muuda limiiti", kulutatud, riba, üle plaani) ja tehingud päevade kaupa
import { useContext, useState } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import { kategooriaNimi } from "../../components/kategooriaNimi";
import { periood, kulutatudKategoorias, ulePlaani, tehingudPaevaKaupa } from "../../arvutused/eelarve";
import { protsent, vormindaSumma } from "../../arvutused/yldine";
import Pais from "../../components/Pais";
import Aken from "../../components/Aken";
import Nupp from "../../components/Nupp";
import Ikoon from "../../components/Ikoon";
import Edenemisriba from "../../components/Edenemisriba";
import HoiatusTeade from "../../components/HoiatusTeade";
import PlaneerijaSoovitusKast from "../../components/PlaneerijaSoovitusKast";
import NimekirjaRida from "../../components/NimekirjaRida";
import TuhiOlek from "../../components/TuhiOlek";
import LisaTehing from "../../components/LisaTehing";
import AlumineLeht from "../../components/AlumineLeht";
import KategooriaVorm from "../../components/KategooriaVorm";

function Kategooria() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const { kategooria: kategooriaId } = useParams();
  const { tana, kasutaja, kategooriad, kontod, tehingud, aktiivsedSoovitused, muudaKategooriat } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);

  // Tehingu lisamise ja limiidi muutmise paneel avatud või kinni
  const [lisaKuluAvatud, setLisaKuluAvatud] = useState(false);
  const [limiitAvatud, setLimiitAvatud] = useState(false);

  // Kategooria aadressist, periood ja kategooria numbrid
  const kategooria = kategooriad.find(k => k.id === kategooriaId);
  const { algus, lopp } = periood(tana, kasutaja.palgapaev);
  const paevad = tehingudPaevaKaupa(tehingud, kategooriaId, algus, lopp);
  const kulutatud = kulutatudKategoorias(tehingud, kategooriaId, algus, lopp);

  // Tehinguid kokku kõigil päevadel
  let tehinguid = 0;
  paevad.forEach(paev => {
    tehinguid = tehinguid + paev.tehingud.length;
  });

  // "10. sept – 9. okt"
  const perioodTekst = new Date(algus).toLocaleDateString(keel, { day: "numeric", month: "short" })
    + " – " + new Date(lopp).toLocaleDateString(keel, { day: "numeric", month: "short" });

  // Päeva pealkiri: "Täna, 23. september" või "pühapäev, 21. september" (esimese tähe teeb suureks CSS)
  function paevaNimi(kuupaev) {
    if (kuupaev === tana) {
      return t("yldine.tana") + ", " + new Date(kuupaev).toLocaleDateString(keel, { day: "numeric", month: "long" });
    }
    return new Date(kuupaev).toLocaleDateString(keel, { weekday: "long", day: "numeric", month: "long" });
  }

  // Konto nimi tehingu alltekstiks
  function kontoNimi(kontoId) {
    const konto = kontod.find(k => k.id === kontoId);
    return konto ? konto.nimi : "";
  }

  // Selle kategooria Planeerija soovitus (R1 või R2), kui see on aktiivne
  const soovitus = aktiivsedSoovitused.find(el => el.id === "r1-" + kategooriaId || el.id === "r2-" + kategooriaId);

  // Vale aadress: sellist kategooriat pole
  if (!kategooria) {
    return (
      <div className="leht">
        <Pais pealkiri={t("kategooria.pealkiri")} />
        <TuhiOlek ikoon="viga" ring="tyhi" pealkiri={t("kategooria.ei_leitud")} tekst={t("kategooria.ei_leitud_tekst")} />
        <Nupp variant="teisene" to="/eelarve">{t("kategooria.tagasi_eelarvesse")}</Nupp>
      </div>
    )
  }

  const nimi = kategooriaNimi(kategooria, t);
  const ule = ulePlaani(kulutatud, kategooria.limiit);
  const limiidita = typeof kategooria.limiit !== "number";

  // Uus limiit: paneel sulgub, Teade + "Võta tagasi" (endine limiit)
  function muudaLimiiti(andmed) {
    const vana = kategooria.limiit;
    muudaKategooriat(kategooria.id, { limiit: andmed.limiit });
    setLimiitAvatud(false);
    const summa = andmed.limiit === null ? t("kategooriad_leht.limiteerimata").toLowerCase() : vormindaSumma(andmed.limiit, keel);
    naitaTeadet(t("kategooriad_leht.limiit_muudetud", { nimi, summa }), () => muudaKategooriat(kategooria.id, { limiit: vana }));
  }

  return (
    <div className="leht kategooria">
      {/* Päises "+" avab tehingu lisamise, see kategooria on juba valitud */}
      <Pais
        pealkiri={nimi}
        parem={<Nupp variant="ikoon" silt={t("yldine.lisa_kulu")} onClick={() => setLisaKuluAvatud(true)}><Ikoon nimi="pluss" suurus={20} /></Nupp>}
      />

      {/* Kokkuvõte: periood ja limiit, kulutatud, riba. Üle plaani korral sakk ühendab hoiatusega */}
      <Aken sakk={ule > 0}>
        <div className="kategooria-pais">
          <span className="rida-ikoon"><Ikoon nimi={kategooria.ikoon} suurus={20} /></span>
          <div className="rida-tekst">
            <span className="rida-alltekst">{perioodTekst}</span>
            <span className="kategooria-limiit">
              {limiidita ? t("kategooriad_leht.limiteerimata") : t("kategooria.limiit", { summa: vormindaSumma(kategooria.limiit, keel) })}
            </span>
          </div>
          <Nupp variant="tekst" onClick={() => setLimiitAvatud(true)}><Ikoon nimi="pliiats" suurus={16} />{t("kategooria.muuda_limiiti")}</Nupp>
        </div>

        <div className="kategooria-summa-rida">
          <div>
            <p className="vaike">{t("eelarve.kulutatud")}</p>
            <p className="kategooria-kulutatud">{vormindaSumma(kulutatud, keel)}</p>
          </div>
          {ule > 0 &&
            <p className="kategooria-ule">
              <span className="kategooria-ule-ikoon"><Ikoon nimi="hyyumark" suurus={14} /></span>
              {t("eelarve.ule_plaani", { summa: vormindaSumma(ule, keel) })}
            </p>
          }
        </div>

        {/* Limiteerimata: riba alati täis roosa (nagu Eelarve lehel), skaalat pole */}
        {limiidita &&
          <div className="kategooria-riba id-roosa">
            <Edenemisriba protsent={100} />
          </div>
        }

        {/* Riba: üle plaani korral täis oranž ja tume märk limiidi kohal, all skaala */}
        {!limiidita &&
          <>
            <div className="kategooria-riba">
              <Edenemisriba protsent={protsent(kulutatud, kategooria.limiit)} hoiatus={ule > 0} />
              {ule > 0 && <span className="kategooria-riba-mark" style={{ left: protsent(kategooria.limiit, kulutatud) + "%" }}></span>}
            </div>
            <div className="kategooria-skaala">
              <span>{vormindaSumma(0, keel)}</span>
              {ule > 0
                ? <>
                    <span className="kategooria-skaala-limiit" style={{ left: protsent(kategooria.limiit, kulutatud) + "%" }}>{vormindaSumma(kategooria.limiit, keel)}</span>
                    <span>{vormindaSumma(kulutatud, keel)}</span>
                  </>
                : <span>{vormindaSumma(kategooria.limiit, keel)}</span>
              }
            </div>
          </>
        }
      </Aken>

      {/* Planeerija soovitus selle kategooria kohta (R1 üle plaani või R2 limiit läheneb); üle plaani ilma soovituseta ainult fakt */}
      {soovitus && <PlaneerijaSoovitusKast soovitus={soovitus} />}
      {!soovitus && ule > 0 &&
        <Aken>
          <HoiatusTeade>{t("eelarve.ule_plaani_tekst", { kategooria: nimi, summa: vormindaSumma(ule, keel) })}</HoiatusTeade>
        </Aken>
      }

      <div className="kategooria-tehingud-pais">
        <h3>{t("kategooria.tehingud")}</h3>
        <span className="vaike">{t("kategooria.tehinguid", { count: tehinguid })}</span>
      </div>

      {/* Tehingud päevade kaupa, iga päev oma aknas; uusim päev üleval */}
      {paevad.length === 0 && <p className="vaike">{t("kategooria.tehinguid_pole")}</p>}
      {paevad.map(paev =>
        <Aken key={paev.kuupaev}>
          <div className="paeva-pais">
            <span className="paeva-nimi">{paevaNimi(paev.kuupaev)}</span>
            <span>{vormindaSumma(paev.kokku, keel, true)}</span>
          </div>
          {paev.tehingud.map(tehing =>
            <NimekirjaRida
              key={tehing.id}
              ikoon={kategooria.ikoon}
              nimi={tehing.marge || nimi}
              alltekst={kontoNimi(tehing.konto)}
              summa={tehing.summa}
              tyyp={tehing.tyyp}
            />
          )}
        </Aken>
      )}

      {/* key: teisel kategooria lehel luuakse paneel uuesti, et eelvalitud kategooria vahetuks */}
      <LisaTehing key={kategooria.id} avatud={lisaKuluAvatud} sulge={() => setLisaKuluAvatud(false)} algKategooria={kategooria.id} />

      {/* Limiidi muutmine: ainult limiidi väli ja eelvaade "Kasutamata raha muutub …" */}
      <AlumineLeht avatud={limiitAvatud} sulge={() => setLimiitAvatud(false)} pealkiri={t("kategooria.muuda_limiiti")}>
        {limiitAvatud && <KategooriaVorm kategooria={kategooria} ainultLimiit salvesta={muudaLimiiti} />}
      </AlumineLeht>
    </div>
  )
}

export default Kategooria
