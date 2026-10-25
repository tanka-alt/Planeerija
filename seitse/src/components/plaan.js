// plaan.js – plaani nimi ja kirjeldus ühes kohas (plaanide ajalugu ja vestluse koondnumbrid serverile)
import { vormindaSumma, vormindaKuupaev } from "../arvutused/yldine";
import { eesmargiNimi } from "./eesmargiNimi";

// Plaani nimi: "Riided → Väljas söömine", "Kasutamata raha → Toit" (R1 ilma doonorita), "Uus eesmärk: Telefon", "Auto sissemakse" …;
// nimiIdJargi(id) = kategooria nimi ekraanil
export function plaaniNimi(plaan, t, keel, nimiIdJargi) {
  if (plaan.tyyp === "ost") {
    return t("planeerija.plaan_ostueesmark", { eesmark: plaan.nimi });
  }
  if (plaan.tyyp === "eelarve") {
    return t("planeerija.plaan_eelarve", { nimi: plaan.nimi });
  }
  if (plaan.tyyp === "limiidid" && plaan.ost) {
    return t("planeerija.plaan_ost", { summa: vormindaSumma(plaan.ost, keel) });
  }
  if (plaan.tyyp === "limiidid" && plaan.kategooriad.length === 1 && plaan.kategooriad[0].uus === null) {
    return t("planeerija.plaan_limiteerimata", { kategooria: nimiIdJargi(plaan.kategooriad[0].id) });
  }
  if (plaan.tyyp === "limiidid" && plaan.kategooriad.length === 1) {
    return t("soovitus.kasutamata_raha") + " → " + nimiIdJargi(plaan.kategooriad[0].id);
  }
  if (plaan.tyyp === "limiidid") {
    return nimiIdJargi(plaan.kategooriad[0].id) + " → " + nimiIdJargi(plaan.kategooriad[1].id);
  }
  // Eesmärgi nimi plaanis on salvestatud kinnitamise hetke keeles; näidiseesmärgi vaikenimi tõlgitakse valitud keelde
  const eesmark = plaan.nimi ? eesmargiNimi({ id: plaan.eesmarkId, nimi: plaan.nimi }, t) : null;
  if (plaan.tyyp === "sissemakse") {
    return t("planeerija.plaan_sissemakse", { eesmark });
  }
  if (plaan.tyyp === "suunamine") {
    return plaan.marge + " → " + (eesmark || t("tulud.vaba_raha"));
  }
  if (plaan.tyyp === "peatamine") {
    return t("planeerija.plaan_peatamine", { eesmark });
  }
  return t("planeerija.plaan_auto");
}

// Plaani kirjeldus: summa(d) ja kinnitamise kuupäev ("40 € · 23.09", "300 € · 120 € kuus · 23.09")
export function plaaniKirjeldus(plaan, t, keel, nimiIdJargi) {
  const kuupaev = new Date(plaan.kuupaev).toLocaleDateString(keel, { day: "2-digit", month: "2-digit" });
  if (plaan.tyyp === "ost") {
    const kuus = plaan.kuus > 0 ? " · " + t("yldine.kuus", { summa: vormindaSumma(plaan.kuus, keel) }) : "";
    return vormindaSumma(plaan.summa, keel) + kuus + " · " + kuupaev;
  }
  if (plaan.tyyp === "limiidid" && plaan.ost) {
    return plaan.kategooriad.map(k => nimiIdJargi(k.id)).join(", ") + " · " + kuupaev;
  }
  if (plaan.tyyp === "eelarve") {
    return (typeof plaan.limiit === "number" ? t("yldine.kuus", { summa: vormindaSumma(plaan.limiit, keel) }) : t("kategooriad_leht.limiteerimata")) + " · " + kuupaev;
  }
  if (plaan.tyyp === "limiidid" && plaan.kategooriad[plaan.kategooriad.length - 1].uus === null) {
    return t("planeerija.plaan_limiit_oli", { summa: vormindaSumma(plaan.kategooriad[0].praegu, keel) }) + " · " + kuupaev;
  }
  if (plaan.tyyp === "limiidid") {
    const saaja = plaan.kategooriad[plaan.kategooriad.length - 1];
    return vormindaSumma(saaja.uus - saaja.praegu, keel) + " · " + kuupaev;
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
