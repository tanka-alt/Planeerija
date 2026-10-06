# Märkmed

Koodi ülevaatuse küsimused ja vastused: mida miski tähendab, miks see on vajalik ja kus see kajastub.

---

## Mida tähendab SVG joone tekst ikoonides?

Näide failist `src/assets/ikoonid.js` (Ülevaate ikoon, maja):

```
"M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"
```

See on SVG joone „joonistusjuhend“: iga täht on käsk, numbrid on koordinaadid. Ikoon on 24 × 24 ruudustikul: vasak ülemine nurk on (0, 0) ja `y` kasvab **allapoole**.

**Reegel:** suur täht = koordinaat ruudustikul (absoluutne), väike täht = „liigu praegusest punktist nii palju“ (suhteline).

| Käsk | Tähendus | Pliiats on nüüd |
|---|---|---|
| `M3 10.5` | **M**ove: tõsta pliiats punkti (3; 10,5), ilma joonistamata | vasak räästas |
| `12 3` | (sama käsk jätkub joonena) joon punkti (12; 3) | **katuse tipp** |
| `l9 7.5` | **l**ine: joon 9 paremale ja 7,5 alla | parem räästas (21; 10,5) |
| `V20` | **V**ertical: püstjoon kuni y = 20 | parem sein alla |
| `a1 1 0 0 1 -1 1` | **a**rc: kaar raadiusega 1, lõpp 1 vasakule ja 1 alla | **ümardatud nurk** (20; 21) |
| `h-5` | **h**orizontal: 5 vasakule | põrand ukseni (15; 21) |
| `v-6` | 6 üles | ukse parem serv (15; 15) |
| `H9` | rõhtjoon kuni x = 9 | ukse ülaserv (9; 15) |
| `v6` | 6 alla | ukse vasak serv (9; 21) |
| `H4` | rõhtjoon kuni x = 4 | põrand vasakule |
| `a1 1 0 0 1 -1 -1` | kaar 1 vasakule ja 1 üles | teine ümar nurk (3; 20) |
| `z` | sulge: joon tagasi alguspunkti | vasak sein üles |

Tulemus on üks pidev joon: katus, parem sein, põrand, uks keskel, põrand, vasak sein.

**Kaare `a` seitse numbrit:** `a 1 1 0 0 1 -1 1` = raadius x 1, raadius y 1, pööre 0°, „suur kaar?“ ei (0), suund päripäeva (1), lõpp-punkt −1; 1.

**Kuidas see ekraanile jõuab:** komponent `Ikoon` paneb selle teksti `<path d="…">` sisse. Joone värv tuleb CSS-ist (`stroke="currentColor"`), nii et sama maja võib olla hall või tume sõltuvalt sellest, kus ta on. Seda teksti tavaliselt käsitsi ei kirjutata: see tuleb joonistusprogrammist (siin disainifailist) ja on lühendatud, et fail oleks väike.

**LÜHIDALT:** see on SVG path: käskude jada (M = alusta, L/H/V = sirge joon, A = kaar, Z = sulge), mis joonistab ikooni vektorina. Seepärast on see igas suuruses terav ja värvi saab CSS-iga muuta.

---

## Kas ikoonid tehaksegi SVG-ga? Arvasin, et CSS-iga ehitatakse disain uuesti üles

Mõlemad on õiged, neil on lihtsalt erinev töö.

| Mis | Millega | Miks |
|---|---|---|
| Paigutus, kastid, vahed, värvid, ümarad nurgad, varjud, gradiendid | **CSS** | kastid ja pinnad on CSS-i põhitöö |
| Ikoonid, logod, joonistused | **SVG** | vabakujulist joonist (maja, lennuk, ostukorv) CSS-iga mõistlikult teha ei saa |
| Fotod | **pilt** (jpg, png) | foto pole joonistus, seda ei saa koodina kirjeldada |

**Selles projektis:**
- **CSS:** aknad (`Aken`), nupud, Edenemisriba, FookusAkna gradient, valitud oleku rõngad, kogu paigutus ja veebi veerud.
- **SVG:** `Ikoon` (kõik ikoonid), `RingiMuster` (bänneri ringid ja punktiirjooned), `Taepiring` (täpiring ja kera).
- **Pilt:** Kertu profiilipilt, Lissaboni bänner, sisselogimise taust.

**Kas maja saaks teha CSS-iga?** Tehniliselt jah („CSS art“: kolmnurgad `border` trikkidega, kujundid `::before` / `::after` abil), aga see on trikk ja harjutus, mitte töövõte: kood on pikk, raskesti muudetav ja iga ikooni jaoks eraldi.

**Kuidas mujal tehakse:** kõik suured ikoonipaketid (Lucide, Material Icons, Heroicons, ka `react-icons`) annavad ikoonid SVG-na. Selle projekti lahendus on sama mustriga nagu `lucide-react`: ikoonide teed ühes failis (`ikoonid.js`) ja üks komponent (`Ikoon`), mis joonistab neist `<svg>`. SVG on otse HTML-i sees, mitte eraldi pildifailina (`<img src="maja.svg">`), seepärast saab värvi anda CSS-iga (`color` → `currentColor`) ja illustratsioonid saavad eesmärgi identiteedivärvi.

**LÜHIDALT:** CSS ehitab paigutuse ja pinnad, ikoonid on joonistused ja need on veebis tavaks SVG-na; CSS annab neile värvi.

---

## Mis on `dist/assets` kaustas?

`dist/` on **`npm run build` tulemus**: valmis äpp, mida brauser loeb. Seda ise ei kirjutata.

| Fail | Mis see on |
|---|---|
| `dist/index.html` | ainus HTML-leht, mis laeb alloleva JS-i ja CSS-i |
| `dist/assets/index-DiMGBJJZ.js` (≈ 700 kB) | **kogu JS** ühes failis: kõik komponendid, lehed, `arvutused/`, tõlked ning React, router ja i18next. Vite pakib kõik kokku ja **minifitseerib** (eemaldab tühikud ja kommentaarid, lühendab nimed `e`, `t`, `n`…), seepärast on see inimesele loetamatu |
| `dist/assets/index-48TcOh3H.css` | kõik neli CSS-faili kokku pandud ja kokku surutud |
| `dist/pildid/` | koopia `public/pildid` kaustast |

**Tähed failinimes (`DiMGBJJZ`)** on sisu „sõrmejälg“ (*hash*): kui kood muutub, muutub nimi. Nii teab brauser, et peab uue faili laadima, mitte kasutama vahemälust vana.

**Kus see kajastub:**
- **Lokaalselt** tekib see iga `npm run build` käsuga.
- **Vercel** teeb sama ise: võtab GitHubist `src/` koodi, käivitab `npm run build` ja paneb `dist/` sisu veebi. `vercel.json` suunab kõik aadressid (nt `/eesmargid/2`) sellele ühele `index.html`-ile, et React Router valiks lehe ise.
- `dist` on `.gitignore`-is: GitHubi seda ei panda, sest Vercel ehitab selle ise.

**Mida sellega teha:** mitte midagi. Käsitsi ei muudeta, iga build kirjutab selle üle; kustutada võib, järgmine build teeb uuesti.

**Erinevus `src/assets` kaustast:** `src/assets/` on lähtekood (seal on ainult `ikoonid.js`, ikoonide SVG teed). Sama nimi „assets“ on juhus: Vite paneb oma väljundi alati `dist/assets` alla.

**LÜHIDALT:** `src/` on kood, mida mina kirjutan; `dist/` on sellest Vite'i tehtud kokkupakitud versioon, mida brauser (ja Vercel) kasutab.

---

## Mida teeb `node_modules`?

`node_modules` on kaust, kuhu npm laeb alla **teiste kirjutatud teegid**, mida projekt kasutab. Ise sinna midagi ei kirjutata.

**Kuidas see tekib:**
1. `package.json` on nimekiri: „mul on vaja neid teeke, neis versioonides“.
2. `npm install` loeb nimekirja, laeb teegid internetist alla ja paneb need `node_modules` kausta.
3. `package-lock.json` jätab meelde täpsed versioonid, et igas arvutis (ja Vercelis) oleks täpselt sama komplekt.

**Selles projektis on kaks `node_modules` kausta:**

| Kaust | Teegid | Milleks |
|---|---|---|
| `seitse/node_modules` (98 MB) | **dependencies** (lähevad äppi): `react`, `react-dom`, `react-router-dom` (lehed ja aadressid), `i18next` + `react-i18next` (tõlked) | `npm run build` pakib need `dist/assets/index-….js` sisse |
| | **devDependencies** (ainult arendamiseks): `vite` (`npm run dev` ja `build`), `eslint` + pluginad (`npm run lint`, koodi kontroll) | äppi ei lähe |
| `server/node_modules` | `express` (veebiserver), `cors` (lubab Verceli lehel serveriga rääkida), `dotenv` (loeb API-võtme `.env` failist), `@google/generative-ai` (Gemini) | Planeerija server |

**Miks seal on 114 kausta, kui nimekirjas on 14?** Teekidel on omakorda oma teegid (nt `vite` vajab kümneid väiksemaid abiteeke), npm toob ka need.

**Kus see kajastub:**
- `import { useState } from "react"` ja `import { Link } from "react-router-dom"` otsivad faile sealt.
- Kaust on `.gitignore`-is: see on suur ja selle saab alati `package.json`-ist uuesti teha. Vercel ja Render käivitavad ise `npm install`.

**Mida sellega teha:** mitte midagi, käsitsi ei muudeta. Kui midagi läheb katki, võib kausta kustutada ja `npm install` teeb uuesti. Sellepärast on CLAUDE.md-s reegel „ära lisa uusi npm-teeke ilma küsimata“: iga uus teek on uus rida `package.json`-is ja uus kaust siin.

**LÜHIDALT:** `package.json` ütleb, mida on vaja, `npm install` toob need `node_modules` kausta ja `import` võtab need sealt.

---

## Kus on mockAPI täisaadress (`…mockapi.io/kulud`)?

Koodis on aadress kahes tükis, nagu oleks Facebooki aadress kirjutatud kahele paberile:
- paber 1 (`src/seaded.js`, rida 8): `"https://6a917d2e7751d35ce47e889a.mockapi.io"`
- paber 2 (`src/api/andmed.js`, rida 23): `"/kulud"`

`src/api/andmed.js` rida 11 paneb need kokku: `API_AADRESS + tee`. See on sama `+`, millega paned kokku `"Tere, " + nimi`: tekst + tekst = üks pikem tekst. Nii saab `fetch` lõpuks täisaadressi `.../kulud` ja küsib sealt, mitte avalehelt.

**Kuidas see minu õpitud viisiga kokku läheb:** mina kirjutasin nii:

```js
fetch("https://6a917d2e7751d35ce47e889a.mockapi.io/kulud")
```

Projektis on täpselt see sama, ainult aadress on enne `fetch`'i kahest tükist kokku pandud. Teine võimalus oleks kirjutada `seaded.js`-i kaks täisaadressi eraldi (`KULUD_AADRESS`, `TULUD_AADRESS`) ja `fetch(KULUD_AADRESS)`. Mõlemad töötavad; tükkideks jagamise eelis on, et serveri vahetumisel muudetakse ainult üht rida.

**LÜHIDALT:** aadressi algus (server) on `seaded.js`-is, lõpp (`/kulud`, `/tulud`) on `andmed.js`-is; `fetch(API_AADRESS + tee)` paneb need kokku täisaadressiks.

---

## Mida peaksin koodist kindlasti teadma (esitluseks)?

### 1. Kolm faili, mis on äpi selgroog

**`src/context/EelarveContextProvider.jsx`** (1000 rida) on äpi „mälu“: kõik andmed on seal olekus ja localStorage'is, ja seal on kõik funktsioonid, mis neid muudavad (`lisaTehing`, `kanna`, `arhiveeriKategooria` jne). Lehed võtavad need `useContext`'iga. Peamine muster (seal 50 korda):

```js
setKategooriad(vanad => {
  const uued = vanad.filter(...);
  localStorage.setItem("kategooriad", JSON.stringify(uued));
  return uued;
});
```

See erineb õpitud `setX(x.slice())` kujust: `vanad =>` tähendab „anna mulle kõige värskem seis“. See on vajalik, kui mitu muudatust tuleb kiiresti järjest (näiteks eelarve arhiivi „Võta tagasi“ viga oli just seda tüüpi).

**`src/arvutused/`** on puhtad funktsioonid: numbrid sisse, number välja, midagi ei muudeta. Koolitaja võib küsida „mida see funktsioon arvutab?“. Kontrollnäited:
- vaba raha 2100 − 835 = **1265**
- kasutamata raha 1265 − 940 − 160 = **165**
- vajalik sissemakse (2400 − 960) / 8 = **180**
- päevarütm 905 / 17 ≈ **53**

Iga funktsiooni juures on kommentaaris valem ja kontrollnäide.

**`src/App.jsx`**: kõik aadressid (Route'id) ühes kohas: mis leht millisel aadressil on.

### 2. Andmete teekond ühe lausena

localStorage (või esimesel korral mockAPI) → Provider → leht võtab `useContext`'iga → `arvutused/` arvutab → JSX näitab.

Kui oskad seda öelda ja ühe näitega näidata (näiteks Ülevaate vaba raha), on see tugev vastus.

### 3. Üle kursuse taseme (vastus: „seda tegi AI, see teeb seda“)

| Kus | Mis | Ühe lausega |
|---|---|---|
| `src/api/andmed.js` | `async/await`, `AbortController`, `Promise.all` | päring katkestatakse 5 s pärast; kulud ja tulud küsitakse korraga |
| `{ ...kategooria, limiit: 100 }` (110 kohas) | spread | kopeeri objekt ja muuda üht välja |
| `components/AlumineLeht.jsx` | `<dialog>` + `showModal()` | brauseri enda hüpikaken |
| `components/loePilt.js` | `FileReader` + canvas | loeb pildi ja teeb selle väiksemaks |
| `pages/konto/Eksport.jsx` | `Blob` + `createObjectURL` | teeb brauseris CSV-faili ja laadib selle alla |
| `components/Taepiring.jsx` | SVG `<mask>` + CSS animatsioon | täpiringi täitumine |
| `server/` | Express + Gemini tööriistad | Planeerija ise ei arvuta, vaid kutsub `arvutused/` funktsioone |

### 4. Mis on minu oma (julgelt näidata)

`useState`, `useRef` vormides (`summaRef.current.value` + `if`-kontrollid järjest), `useContext`, router (`useNavigate`, `useParams`), `t("...")` tõlked koos `{{muutujate}}` ja ainsuse/mitmusega (`count`), CSS muutujad `muutujad.css`-is.

### 5. Demorežiim

`DEMOREZIIM = true` (`src/seaded.js`, rida 5) hoiab „tänase“ päeva 23.09.2026 peal, et numbrid klapiksid alati disainiga. Kui keegi küsib „miks seal 23. september on?“, on see vastus. Päris voog (sisselogimine → alustamine) on koodis olemas ja lülitub sisse, kui panna `false`.

### 6. Praktiline enne esitlust

- **Commit ja push**, et viimased muudatused oleksid Vercelis.
- **Render magab:** ava `planeerija.onrender.com/health` umbes minut enne vestluse näitamist, et server ärkaks.
- Kui demo ajal läheb andmetega midagi sassi: `/naidised` → **„Taasta näidisandmed“**.

**LÜHIDALT:** kõige tähtsam on Provider (andmed ja nende muutmine), `arvutused/` (numbrid ja kontrollnäited) ja andmete teekond localStorage → Provider → leht → arvutused → ekraan.
