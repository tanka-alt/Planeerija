// seaded.js – äpi seaded ühes kohas

// Demorežiim esitluse jaoks: true = ükski leht ei suuna sisselogimisele ega alustamisele, iga aadress avaneb otse
// ja /naidised lehe demo lingid (nt /?olek=tyhi) töötavad. Päris voo jaoks pane false
export const DEMOREZIIM = true;

// mockAPI: kulud (/kulud) ja tulud (/tulud) laetakse siit (src/api/andmed.js); muud näidisandmed on kohalikud
export const API_AADRESS = "https://6a917d2e7751d35ce47e889a.mockapi.io";

// Planeerija serveri aadress (server/, K6a) tuleb keskkonnamuutujast VITE_PLANEERIJA_URL (fail .env.local, vt .env.example).
// Puudub = vestlus ei saa serverit kutsuda ja näitab viga
export const PLANEERIJA_URL = import.meta.env.VITE_PLANEERIJA_URL || "";
