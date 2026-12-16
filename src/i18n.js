// i18n.js – tõlgete seadistus: eesti keel on põhi- ja varukeel
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import et from "./tolked/et.json";
import en from "./tolked/en.json";

// Keel võetakse localStorage'ist, kui kasutaja on selle Konto → Keel all valinud
i18n.use(initReactI18next).init({
  resources: {
    et: { translation: et },
    en: { translation: en }
  },
  lng: localStorage.getItem("keel") || "et",
  fallbackLng: "et",
  interpolation: { escapeValue: false }
});

// Lehe keel ekraanilugejale (<html lang="et"> või "en"): käivitamisel ja iga kord, kui keel vahetub
document.documentElement.lang = i18n.language;
i18n.on("languageChanged", keel => {
  document.documentElement.lang = keel;
});

export default i18n
