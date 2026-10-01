// Pysikulud.jsx – püsikulude leht /pysikulud (disain 3j): kokku kuus, nimekiri (rida avab muutmise), "+ Lisa püsikulu".
// Lisamine ja muutmine samas AlumineLehes (PysikuluVorm, disain 3k), muutmisel ka kustutamine. Vaba raha uueneb kõikjal,
// sest kõik lehed arvutavad selle samadest püsikuludest (Provider)
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import { pysikuludKokku } from "../../arvutused/eelarve";
import { vormindaSumma } from "../../arvutused/yldine";
import { pysikuluNimi } from "../../components/pysikuluNimi";
import Pais from "../../components/Pais";
import FookusAken from "../../components/FookusAken";
import NimekirjaRida from "../../components/NimekirjaRida";
import AlumineLeht from "../../components/AlumineLeht";
import PysikuluVorm from "../../components/PysikuluVorm";
import Nupp from "../../components/Nupp";

function Pysikulud() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const { pysikulud, lisaPysikulu, muudaPysikulu, kustutaPysikulu, taastaPysikulu } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);

  // Paneel: lisamine (uus) või muudetava püsikulu id; null = kinni
  const [lisaAvatud, setLisaAvatud] = useState(false);
  const [muudetavId, setMuudetavId] = useState(null);
  const muudetav = pysikulud.find(pysikulu => pysikulu.id === muudetavId);
  const avatud = lisaAvatud || Boolean(muudetav);

  function sulge() {
    setLisaAvatud(false);
    setMuudetavId(null);
  }

  // Salvestamine: uus püsikulu (ikoon "muu", nagu onboardingus) või muudatused; Teade + "Võta tagasi"
  function salvesta(andmed) {
    if (muudetav) {
      const vana = muudetav;
      muudaPysikulu(vana.id, andmed);
      naitaTeadet(t("pysikulud.salvestatud"), () => muudaPysikulu(vana.id, vana));
    } else {
      const id = lisaPysikulu({ ...andmed, ikoon: "muu" });
      naitaTeadet(t("pysikulud.lisatud"), () => kustutaPysikulu({ id }));
    }
    sulge();
  }

  // Kustutamine muutmise paneelist; Teade + "Võta tagasi" (püsikulu samale kohale)
  function kustuta() {
    const nimi = pysikuluNimi(muudetav, t);
    const tagasi = kustutaPysikulu(muudetav);
    sulge();
    naitaTeadet(t("pysikulud.kustutatud", { nimi }), () => taastaPysikulu(tagasi));
  }

  return (
    <div className="leht pysikulud">
      <Pais pealkiri={t("pysikulud.pealkiri")} />

      {/* Kokku kuus ja mitu püsikulu on vaba raha sisse arvestatud */}
      <FookusAken seeme={3}>
        <div className="pysikulud-kokku">
          <div>
            <p className="fookus-silt">{t("pysikulud.kokku_kuus")}</p>
            <p className="pysikulud-summa">{vormindaSumma(pysikuludKokku(pysikulud), keel)}</p>
          </div>
          <p className="pysikulud-arv">
            {t("pysikulud.arv", { count: pysikulud.length })}<br />
            {t("pysikulud.arvestatud")}
          </p>
        </div>
      </FookusAken>

      {/* Nimekiri: ikoon, nimi, maksepäev, summa ja nool; rida avab muutmise */}
      {pysikulud.length > 0
        ? <div className="pysikulud-read">
            {pysikulud.map(pysikulu =>
              <NimekirjaRida
                key={pysikulu.id}
                ikoon={pysikulu.ikoon}
                nimi={pysikuluNimi(pysikulu, t)}
                alltekst={pysikulu.maksepaev ? t("pysikulud.paeval", { paev: pysikulu.maksepaev }) : t("pysikulud.paev_maaramata")}
                nool
                onClick={() => setMuudetavId(pysikulu.id)}
              >
                <span className="rida-summa">{vormindaSumma(pysikulu.summa, keel)}</span>
              </NimekirjaRida>
            )}
          </div>
        : <p className="vaike pysikulud-tyhi">{t("pysikulud.tyhi")}</p>
      }

      <Nupp variant="lisa" onClick={() => setLisaAvatud(true)}>{t("pysikulud.lisa")}</Nupp>

      {/* Lisamise ja muutmise paneel (3k); key vahetab vormi, kui avatakse teine püsikulu */}
      <AlumineLeht avatud={avatud} sulge={sulge} pealkiri={muudetav ? t("pysikulud.muuda") : t("pysikulud.lisa")}>
        {avatud && <PysikuluVorm key={muudetavId || "uus"} pysikulu={muudetav} salvesta={salvesta} kustuta={muudetav ? kustuta : undefined} />}
      </AlumineLeht>
    </div>
  )
}

export default Pysikulud
