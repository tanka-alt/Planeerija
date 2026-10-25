// eesmargiNimi.js – eesmärgi nimi valitud keeles (Provider annab eesmärgid sellega välja, plaanide ajalugu tõlgib salvestatud nime)
import { keeled } from "./keeled";

// Näidisandmete eesmärgid (id 1–3: Uus diivan, Lissaboni reis, Puhvrifond) tõlgitakse id järgi, kui nimi on mõne keele vaikenimi
// (kasutaja pole seda muutnud). Võrreldakse kõigi keeltega, et kogemata salvestatud ingliskeelne vaikenimi ("New sofa")
// paistaks eesti keeles jälle "Uus diivan". Kasutaja lisatud ja muudetud nimed jäävad nii, nagu need sisestati.
// t(võti, { lng }) annab tõlke selles keeles sõltumata valitud keelest
export function eesmargiNimi(eesmark, t) {
  const voti = "eesmargid.nimed." + eesmark.id;
  if (keeled.some(keel => eesmark.nimi === t(voti, { lng: keel.kood }))) {
    return t(voti);
  }
  return eesmark.nimi;
}
