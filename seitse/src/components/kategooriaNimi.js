// kategooriaNimi.js – kategooria nimi valitud keeles; kasutavad kõik lehed, kus kategooria nimi on ekraanil

// Vaikimisi kategooria (Toit, Transport …) nimi tõlgitakse id järgi, kui kasutaja pole nime muutnud (nimi = eestikeelne vaikenimi).
// Kasutaja lisatud ("oma-1") ja muudetud nimed jäävad nii, nagu need sisestati.
// t(võti, { lng: "et" }) annab tõlke eesti keeles sõltumata valitud keelest
export function kategooriaNimi(kategooria, t) {
  if (kategooria.nimi !== t("kategooriad." + kategooria.id, { lng: "et" })) {
    return kategooria.nimi;
  }
  return t("kategooriad." + kategooria.id);
}
