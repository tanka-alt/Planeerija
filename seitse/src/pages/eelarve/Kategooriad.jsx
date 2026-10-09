// Kategooriad.jsx – kategooriate haldamine /kategooriad (disain 3t): limiidid kokku, nimekiri (rida avab muutmise), "+ Lisa kategooria".
// Lisamine ja muutmine samas AlumineLehes (KategooriaVorm, disain 3u) koos eelvaatega "Kasutamata raha muutub …"; muutmisel "Kustuta eelarve" (arhiivi)
import { useContext, useState } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import { limiididKokku } from "../../arvutused/eelarve";
import { vormindaSumma } from "../../arvutused/yldine";
import { kategooriaNimi } from "../../components/kategooriaNimi";
import Pais from "../../components/Pais";
import FookusAken from "../../components/FookusAken";
import NimekirjaRida from "../../components/NimekirjaRida";
import AlumineLeht from "../../components/AlumineLeht";
import KategooriaVorm from "../../components/KategooriaVorm";
import Nupp from "../../components/Nupp";
import Ikoon from "../../components/Ikoon";

function Kategooriad() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const { kategooriad, lisaKategooria, muudaKategooriat, kustutaKategooria, arhiveeriKategooria, taastaKategooria } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);
  // Kas tuldi "Lisa kulu" nupust, kui eelarveid polnud (Ülevaade, VeebiPais)
  const { state } = useLocation();
  const kuluJaoks = Boolean(state && state.kuluJaoks);

  // Paneel: lisamine või muudetava kategooria id; mõlemad kinni = paneel kinni
  const [lisaAvatud, setLisaAvatud] = useState(false);
  const [muudetavId, setMuudetavId] = useState(null);
  const muudetav = kategooriad.find(kategooria => kategooria.id === muudetavId);
  const avatud = lisaAvatud || Boolean(muudetav);

  function sulge() {
    setLisaAvatud(false);
    setMuudetavId(null);
  }

  // Salvestamine: muudatused või uus kategooria; Teade + "Võta tagasi"
  function salvesta(andmed) {
    if (muudetav) {
      const vana = muudetav;
      muudaKategooriat(vana.id, andmed);
      naitaTeadet(t("kategooriad_leht.salvestatud"), () => muudaKategooriat(vana.id, vana));
    } else {
      const id = lisaKategooria(andmed);
      naitaTeadet(t("kategooriad_leht.lisatud", { nimi: andmed.nimi }), () => kustutaKategooria(id));
    }
    sulge();
  }

  // Kustutamine arhiivi (Eelarve menüü "Kustutatud eelarved", taastada saab palgapäevani); Teade + "Võta tagasi"
  function kustuta() {
    const kirje = arhiveeriKategooria(muudetav.id);
    naitaTeadet(t("kategooriad_leht.kustutatud", { nimi: kategooriaNimi(muudetav, t) }), () => taastaKategooria(kirje));
    sulge();
  }

  return (
    <div className="leht kategooriad-leht">
      <Pais pealkiri={t("kategooriad_leht.pealkiri")} />

      {/* Limiidid kokku ja mitu kategooriat on perioodis */}
      <FookusAken seeme={4}>
        <div className="pysikulud-kokku">
          <div>
            <p className="fookus-silt">{t("kategooriad_leht.limiidid_kokku")}</p>
            <p className="pysikulud-summa">{vormindaSumma(limiididKokku(kategooriad), keel)}</p>
          </div>
          <p className="pysikulud-arv">
            {t("kategooriad_leht.arv", { count: kategooriad.length })}<br />
            {t("kategooriad_leht.perioodis")}
          </p>
        </div>
      </FookusAken>

      {/* Nimekiri: ikoon, nimi, limiit ja nool; rida avab muutmise */}
      {kategooriad.length > 0 &&
        <div className="pysikulud-read">
          {kategooriad.map(kategooria =>
            <NimekirjaRida key={kategooria.id} ikoon={kategooria.ikoon} nimi={kategooriaNimi(kategooria, t)} nool onClick={() => setMuudetavId(kategooria.id)}>
              <span className="rida-summa">{typeof kategooria.limiit === "number" ? vormindaSumma(kategooria.limiit, keel) : t("kategooriad_leht.limiteerimata")}</span>
            </NimekirjaRida>
          )}
        </div>
      }

      {/* "Lisa kulu" nupust ilma eelarveteta: kulu lisamiseks on vaja eelarvet */}
      {kuluJaoks && kategooriad.length === 0 &&
        <p className="kategooriad-kulu-jaoks">
          <Ikoon nimi="info" suurus={16} />
          {t("kategooriad_leht.kulu_jaoks")}
        </p>
      }

      <Nupp variant="lisa" onClick={() => setLisaAvatud(true)}>{t("kategooriad_leht.lisa")}</Nupp>

      {/* Lisamise ja muutmise paneel (3u); key vahetab vormi, kui avatakse teine kategooria */}
      <AlumineLeht avatud={avatud} sulge={sulge} pealkiri={muudetav ? t("kategooriad_leht.muuda") : t("kategooriad_leht.lisa")}>
        {/* "Muu" on alati olemas: seda kustutada ei saa */}
        {avatud && <KategooriaVorm key={muudetavId || "uus"} kategooria={muudetav} salvesta={salvesta} kustuta={muudetav && muudetav.id !== "muu" ? kustuta : null} />}
      </AlumineLeht>
    </div>
  )
}

export default Kategooriad
