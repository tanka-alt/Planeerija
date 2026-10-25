// keeled.js – äpi keeled ja keele vahetamine (Konto → Keel ja KeeleValik sisselogimisel ning registreerimisel)

// Keeled, mida saab valida (nimi alati oma keeles, lyhend lülitis)
export const keeled = [
  { kood: "et", nimi: "Eesti", lyhend: "ET" },
  { kood: "en", nimi: "English", lyhend: "EN" }
];

// Vahetab kogu äpi keele kohe ja jätab valiku meelde (i18n.js loeb selle käivitamisel)
export function vahetaKeel(i18n, kood) {
  i18n.changeLanguage(kood);
  localStorage.setItem("keel", kood);
}
