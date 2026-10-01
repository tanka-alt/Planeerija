// pysikuluNimi.js – püsikulu nimi valitud keeles; kasutavad Püsikulude leht, PysikuluVorm ja Alustamine

// Vaikimisi püsikulu (Üür, Kommunaalid …) nimi tõlgitakse ikooni järgi, kui kasutaja pole nime muutnud (nimi = eestikeelne vaikenimi).
// Kasutaja lisatud ("muu") ja muudetud nimed jäävad nii, nagu need sisestati.
// t(võti, { lng: "et" }) annab tõlke eesti keeles sõltumata valitud keelest
export function pysikuluNimi(pysikulu, t) {
  if (pysikulu.ikoon === "muu" || pysikulu.nimi !== t("pysikulud.nimed." + pysikulu.ikoon, { lng: "et" })) {
    return pysikulu.nimi;
  }
  return t("pysikulud.nimed." + pysikulu.ikoon);
}
