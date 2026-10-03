// MinuPlaanid.jsx – "Minu plaanid" aken (Ülevaate lõpus): kinnitatud soovitused ja planeerija plaanid, uuem ees.
// Igal real nimi ("Riided → Väljas söömine"), kirjeldus ("40 € · 23.09"), "Vaata" (plaani leht) ja "Võta tagasi".
// Tühi olek katkendjoonega. Plaane koostatakse Planeeri tabis (soovitused, vestlus, Auto voog)
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../context/EelarveContext";
import { TeadeContext } from "../context/TeadeContext";
import { vormindaSumma, vormindaKuupaev } from "../arvutused/yldine";
import { kategooriaNimi } from "./kategooriaNimi";
import Aken from "./Aken";
import Nupp from "./Nupp";

function MinuPlaanid({ plaanid }) {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const { kategooriad, votaPlaanTagasi } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);

  // "Võta tagasi": endised summad tagasi ja teade
  function votaTagasi(plaan) {
    votaPlaanTagasi(plaan);
    naitaTeadet(t("planeerija.taastatud"));
  }

  // Plaani rida: nimi ja kirjeldus ("Riided → Väljas söömine", "40 € · 23.09")
  function nimiIdJargi(id) {
    const kategooria = kategooriad.find(k => k.id === id);
    return kategooria ? kategooriaNimi(kategooria, t) : id;
  }
  function plaaniNimi(plaan) {
    if (plaan.tyyp === "limiidid" && plaan.ost) {
      return t("planeerija.plaan_ost", { summa: vormindaSumma(plaan.ost, keel) });
    }
    if (plaan.tyyp === "limiidid") {
      return nimiIdJargi(plaan.kategooriad[0].id) + " → " + nimiIdJargi(plaan.kategooriad[1].id);
    }
    if (plaan.tyyp === "sissemakse") {
      return t("planeerija.plaan_sissemakse", { eesmark: plaan.nimi });
    }
    if (plaan.tyyp === "suunamine") {
      return plaan.marge + " → " + (plaan.nimi || t("tulud.vaba_raha"));
    }
    if (plaan.tyyp === "peatamine") {
      return t("planeerija.plaan_peatamine", { eesmark: plaan.nimi });
    }
    return t("planeerija.plaan_auto");
  }
  function plaaniKirjeldus(plaan) {
    const kuupaev = new Date(plaan.kuupaev).toLocaleDateString(keel, { day: "2-digit", month: "2-digit" });
    if (plaan.tyyp === "limiidid" && plaan.ost) {
      return plaan.kategooriad.map(k => nimiIdJargi(k.id)).join(", ") + " · " + kuupaev;
    }
    if (plaan.tyyp === "limiidid") {
      return vormindaSumma(plaan.kategooriad[1].uus - plaan.kategooriad[1].praegu, keel) + " · " + kuupaev;
    }
    if (plaan.tyyp === "sissemakse") {
      return t("planeerija.plaan_kuus", { vana: vormindaSumma(plaan.praegu, keel), uus: vormindaSumma(plaan.uus, keel) }) + " · " + kuupaev;
    }
    if (plaan.tyyp === "suunamine") {
      return vormindaSumma(plaan.summa, keel) + " · " + kuupaev;
    }
    if (plaan.tyyp === "peatamine") {
      return t("planeerija.plaan_kuni", { kuupaev: vormindaKuupaev(plaan.kuni, keel) }) + " · " + kuupaev;
    }
    return t("planeerija.kuud", { count: plaan.kuud }) + " · " + t("yldine.kuus", { summa: vormindaSumma(plaan.kuus, keel) }) + " · " + kuupaev;
  }

  return (
    <Aken pealkiri={t("planeerija.minu_plaanid")}>
      {plaanid.length === 0
        ? <p className="planeeri-plaanid-tyhi">{t("planeerija.plaanid_tyhi")}</p>
        : <ul className="planeeri-plaanid">
            {plaanid.map(plaan =>
              <li key={plaan.id}>
                <p className="rida-nimi">{plaaniNimi(plaan)}</p>
                <p className="vaike">{plaaniKirjeldus(plaan)}</p>
                <div className="planeeri-plaan-nupud">
                  <Nupp variant="teisene" to={plaan.aadress}>{t("planeerija.vaata")}</Nupp>
                  <Nupp variant="teisene" onClick={() => votaTagasi(plaan)}>{t("teade.vota_tagasi")}</Nupp>
                </div>
              </li>
            )}
          </ul>
      }
    </Aken>
  )
}

export default MinuPlaanid
