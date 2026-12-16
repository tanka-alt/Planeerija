// seaded.js – äpi seaded ühes kohas

// Demorežiim esitluse jaoks: true = ükski leht ei suuna sisselogimisele ega alustamisele, iga aadress avaneb otse
// ja /naidised lehe demo lingid (nt /?olek=tyhi) töötavad. Päris voo jaoks pane false
export const DEMOREZIIM = true;

// mockAPI: kulud (/kulud) ja tulud (/tulud) laetakse siit (src/api/andmed.js); muud näidisandmed on kohalikud
export const API_AADRESS = "https://6a917d2e7751d35ce47e889a.mockapi.io";

// Planeerija serveri aadress tuleb keskkonnamuutujast VITE_PLANEERIJA_URL (fail .env.local, vt .env.example): lokaalselt
// Express server (server/), Vercel'is "/api" (sama projekti funktsioonid). Puudub = vestlus ei saa serverit kutsuda ja läheb AI-pausile
export const PLANEERIJA_URL = import.meta.env.VITE_PLANEERIJA_URL || "";

// Mitu viimast vestluse sõnumit (kasutaja + Planeerija kokku) brauser meeles hoiab ja serverile saadab (serveris sama MEMORY_WINDOW)
export const PLANEERIJA_MALU = 10;
