# Planeerija – eelarve- ja säästurakendus

**Veebis:** https://planeerija.vercel.app

Planeerija on eelarve- ja säästurakendus tavainimesele. Eelarve käib palgapäevast palgapäevani, säästueesmärke saab pidada üksi või koos pere ja sõpradega, ja AI-assistent Planeerija aitab eelarvet eesmärkide jaoks ümber korraldada („Kas saan endale lubada 300 € telefoni?“).

Projekt on valminud Front-endi koolituse lõputööna.

## Mida äpp teeb

- **Ülevaade:** periood palgapäevani, vaba raha, kulud päevade kaupa, püsikulud.
- **Eelarve:** kategooriad ja limiidid, kulude lisamine, raha suunamine eesmärkidesse.
- **Eesmärgid:** säästueesmärgid, ühised eesmärgid ja kutse link, sissekanded.
- **Planeeri:** vestlus Planeerijaga (Google Gemini), mis pakub eelarve muudatusi ja ostuplaane, mida saab ühe nupuga kinnitada.
- **Konto:** profiil, kontod ja kaardid, tuluallikad, kategooriad, teavitused, eksport, keel (eesti / inglise).
- **Demorežiim:** äpp avaneb näidisandmetega, iga leht on otse avatav. Lülitub välja failis `src/seaded.js` (`DEMOREZIIM = false`).

## Tehnoloogia

- **Front-end:** React 19, Vite, React Router, i18next (eesti ja inglise keel), puhas CSS
- **Andmed:** localStorage + kulud ja tulud mockAPI-st
- **Planeerija:** Node, Google Gemini (`@google/generative-ai`), tööriistad kasutavad äpi enda arvutusi
- **Majutus:** Vercel (front-end ja serverless-funktsioonid `api/` samas projektis)

## Käivitamine

Vaja on Node.js 20+.

```bash
npm install
cp .env.example .env.local   # VITE_PLANEERIJA_URL=http://localhost:3000
npm run dev                  # http://localhost:5173
```

Planeerija vestluse jaoks käivita teises terminalis lokaalne server:

```bash
cd server
npm install
cp .env.example .env         # pane sinna oma GEMINI_API_KEY (https://aistudio.google.com/apikey)
npm run dev                  # http://localhost:3000
```

Muud käsud: `npm run build` (tootmisversioon kausta `dist/`), `npm run lint`, `npm run preview`.

## Kaustad

```
src/            React äpp (lehed, komponendid, Context, arvutused, tõlked, stiilid)
api/            Vercel'i funktsioonid: /api/health ja /api/planeerija
server/         Planeerija agent (server/src/agent.js) ja lokaalne Express server arenduseks
public/         pildid
Claude/         projekti juhendid, Planeerija reeglid, märkmed ja case study pildid
```

## Keskkonnamuutujad

| Muutuja | Kus | Mis |
|---|---|---|
| `VITE_PLANEERIJA_URL` | `.env.local` / Vercel | Planeerija aadress: lokaalselt `http://localhost:3000`, Vercelis `/api` |
| `GEMINI_API_KEY` | `server/.env` / Vercel | Google AI Studio võti |
| `GEMINI_MODEL` | `server/.env` / Vercel | Gemini mudel |
| `MEMORY_WINDOW` | `server/.env` / Vercel | mitu viimast sõnumit vestluses meeles hoitakse |

API-võti ei ole kunagi front-endi koodis ega GitHubis: kõik AI päringud käivad läbi serveri.

## Litsents

© 2026 Tatjana Iljina. Kõik õigused kaitstud. Repo on avalik ainult vaatamiseks: koodi ega disaini ei tohi ilma minu loata kasutada, kopeerida ega muuta (vt [LICENSE](LICENSE)). Kolmandate osapoolte ikoonidel on oma litsentsid (vt allpool).

## Ikoonid ja litsentsid

Ikoonide SVG teed on failis `src/assets/ikoonid.js`.

### Joonikoonid (menüü, nooled, vaikekategooriad jne)

Pärit projekti disainifailist („7 Disainisüsteem“).

### Kategooriate lisaikoonid: Lucide

Üksteist kategooriaikooni on [Lucide](https://lucide.dev) ikoonid (mõned vanemast versioonist):

| Äpis | Lucide |
|---|---|
| `aed` | sprout |
| `remont` | hammer |
| `majapidamine` | washing-machine |
| `tehnika` | laptop |
| `moobel` | sofa |
| `haridus` | graduation-cap |
| `tervis` | heart-pulse |
| `lemmikloomad` | paw-print |
| `sport` | dumbbell |
| `kingitus` | gift |
| `myndid` | coins |

```
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
```

### Illustratsioonid (kahevärvilised ikoonid): SVG Repo

Eesmärkide, kontode ja Täpiringi kahevärvilised ikoonid (nt `fly`, `home`, `buy`, `burn`, `caffeinate`, `chat`):

- Kollektsioon: [Duotone Action Icons](https://www.svgrepo.com/collection/duotone-action-icons/), [SVG Repo](https://www.svgrepo.com)
- Autor: Carol Liao
- Litsents: [CC Attribution License](https://www.svgrepo.com/page/licensing/#CC%20Attribution)
- Muudatused: metaandmed on eemaldatud ja värvid tulevad äpi identiteedivärvidest (tume ja hele osa CSS-muutujatest), kujud on algsed.

Erand: auto ikoon (`car`) pole sellest kollektsioonist, see on joonistatud projekti jaoks samas stiilis.
