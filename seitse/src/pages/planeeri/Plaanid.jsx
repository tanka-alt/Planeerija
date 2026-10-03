// Plaanid.jsx – plaanide ajalugu /planeeri/plaanid (Planeerija seadetest, mutrivõtme alt): kõik kinnitatud plaanid, uuem ees.
// Igal real nimi, kirjeldus, "Vaata" (plaani leht), "Muuda" (vestlus: Planeerija muudab plaani koos kasutajaga; AI väljas nuppu pole)
// ja "Võta tagasi". Plaane koostatakse Planeeri tabis (soovitused, vestlus, Auto voog)
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import { kategooriaNimi } from "../../components/kategooriaNimi";
import { plaaniNimi, plaaniKirjeldus } from "../../components/plaan";
import Pais from "../../components/Pais";
import Aken from "../../components/Aken";
import Nupp from "../../components/Nupp";

function Plaanid() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const navigate = useNavigate();
  const { kategooriad, plaanid, votaPlaanTagasi, planeerijaSeaded } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);

  // Kategooria tõlgitud nimi id järgi (plaani nimes)
  function nimiIdJargi(id) {
    const kategooria = kategooriad.find(k => k.id === id);
    return kategooria ? kategooriaNimi(kategooria, t) : id;
  }

  // "Võta tagasi": endised summad tagasi ja teade
  function votaTagasi(plaan) {
    votaPlaanTagasi(plaan);
    naitaTeadet(t("planeerija.taastatud"));
  }

  // "Muuda": vestlus, kus esimene küsimus on selle plaani muutmine (Vestlus.jsx saadab selle kohe)
  function muuda(plaan) {
    navigate("/planeeri/vestlus", { state: { kusimus: t("planeerija.muuda_kusimus", { plaan: plaaniNimi(plaan, t, keel, nimiIdJargi) }) } });
  }

  return (
    <div className="leht plaanid">
      <Pais pealkiri={t("planeerija.ajalugu")} />

      {/* Plaanid; tühi olek katkendjoonega */}
      <Aken>
        {plaanid.length === 0
          ? <p className="planeeri-plaanid-tyhi">{t("planeerija.plaanid_tyhi")}</p>
          : <ul className="planeeri-plaanid">
              {plaanid.map(plaan =>
                <li key={plaan.id}>
                  <p className="rida-nimi">{plaaniNimi(plaan, t, keel, nimiIdJargi)}</p>
                  <p className="vaike">{plaaniKirjeldus(plaan, t, keel, nimiIdJargi)}</p>
                  <div className="planeeri-plaan-nupud">
                    <Nupp variant="teisene" to={plaan.aadress}>{t("planeerija.vaata")}</Nupp>
                    {planeerijaSeaded.ai && <Nupp variant="teisene" onClick={() => muuda(plaan)}>{t("planeerija.muuda")}</Nupp>}
                    <Nupp variant="teisene" onClick={() => votaTagasi(plaan)}>{t("teade.vota_tagasi")}</Nupp>
                  </div>
                </li>
              )}
            </ul>
        }
      </Aken>
    </div>
  )
}

export default Plaanid
