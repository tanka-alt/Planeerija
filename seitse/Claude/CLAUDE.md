# Projekt "7" – juhend Claude'ile

Loe see fail enne iga ülesannet läbi ja järgi seda. Assistendi kirjeldus on failis `ASSISTENT.md`, reeglid R1–R8 failis `PlaneerijaReeglid.md`.

## Eesmärk

- Front-endi koolituse lõputöö, esitamine 07.10. Mina olen algaja.
- "7" on eelarve- ja säästurakendus tavainimesele: eelarve palgapäevast palgapäevani, säästueesmärgid (ka ühised pere ja sõpradega) ja assistent, mis aitab eelarvet eesmärkide jaoks ümber korraldada.
- **Kõige tähtsam: projekt töötab ja MINA saan igast reast aru.**
- **Kood on võimalikult lühike, aga teeb oma töö korralikult ära.** Nutikas ja kompaktne on parem kui pikk, aga ainult siis, kui ma sellest aru saan.
- Kirjuta nii, nagu mina olen varem kirjutanud (vt allpool), mitte nii, nagu sina arvad, et peaks.

## Kuidas sa minuga töötad

1. **Ehitame komponendi kaupa, mitte lehe kaupa.** Mina kirjeldan komponendi funktsiooni, sina teed komponendi ja selle CSS-i ning paned selle kõikidele lehtedele, kus seda vaja on (vt "Komponendid").
2. Üks komponent või leht korraga. Enne kirjutamist ütle lühidalt, mis failid tekivad või muutuvad. Pärast kirjutamist selgita paari lausega, mida tegid.
3. Kui kasutad midagi, mida ma pole varem kasutanud (uus hook, uus JS-võte, uus teek), selgita seda enne ja küsi, kas sobib.
4. Ära lisa uusi npm-teeke ilma küsimata.
5. Ära muuda minu kirjutatud koodi ilma küsimata. Kui näed viga, ütle ja selgita.
6. Pärast igat suuremat muudatust kontrolli, et `npm run dev` käivitub vigadeta.
7. Kui sa pole kindel, mida ma mõtlen, küsi.
8. Kui disain ja see fail lähevad lahku: visuaali, tekstide, ikoonide ja numbrite puhul on õige disain, koodi stiili puhul see fail.
9. Kui lisad andmetele uue välja, kirjuta see kohe jaotisesse "Andmete kuju".
10. Kui disainis endas on vastuolu (näiteks kuupäev ja päeva summa ei klapi), otsusta ise loogika järgi ja ütle mulle, mida muutsid.
11. Iga ajutine lahendus kirjuta faili `HILJEM.md` (projekti juurkaustas) selle komponendi alla, mille valmimisel see vahetatakse. Kui komponent valmib, vaata `HILJEM.md` läbi, tee vahetused ja kustuta tehtud read.
12. **Töövoog promptide järgi** (kehtib igas vestluses):
    1. Loe alguses läbi `Claude/CLAUDE.md`, `Claude/ASSISTENT.md`, `Claude/PlaneerijaReeglid.md`, `HILJEM.md` ja `Claude/promptid.md`.
    2. Võta `Claude/promptid.md`-st esimene prompt, mis on märgitud [ ].
    3. Tee see täpselt. Kui prompt ja disain lähevad lahku, on disain õige.
    4. Kui valmis: `npm run lint` ja `npm run build` peavad läbima; uuenda `HILJEM.md` (tee vahetused, kustuta tehtud read, lisa uued ajutised lahendused); kustuta tehtud prompti täistekst `promptid.md`-st ja lisa üks rida „Tehtud“ jaotisesse õige etapi alla; anna lühike kokkuvõte: mida tegid, millised failid muutusid, kõrvalekalded ja miks.
    5. Siis **peatu** ja oota, kuni kirjutan „edasi“. Kui tegemata prompte pole, ütle seda ja oota.
    - Kui midagi on ebaselge, küsi enne tegemist. **Commit'e ei tee.**

## Tehnoloogia

- React + Vite, `react-router-dom`, `react-i18next` (õppisime koolitusel), `react-icons` ainult vajadusel.
- Andmed hoitakse alguses localStorage'is. Kogu andmete lugemine ja salvestamine käib ühest kohast (Context Provider), et hiljem saaks backendi külge panna ühes kohas.
- **Demorežiim** (`src/seaded.js`, `export const DEMOREZIIM = true`) on esitluse jaoks. Sees olles ükski leht ei suuna sisselogimisele ega alustamisele, iga aadress avaneb otse (ka sisse logimata) ja töötavad demoaadressid `/?olek=tyhi` ning `/eesmargid?olek=tyhi` (tühi olek, andmeid ei muudeta). `/naidised` lehel on „Demo navigatsioon“ (lingid kõigile lehtedele ja olekutele). **Välja lülitamiseks** pane `seaded.js` failis `DEMOREZIIM = false`: siis kehtib päris voog (sisse logimata → `/sisselogimine`, sisse logitud ja `alustatud: false` → `/alustamine/1`). Päris voo kood on App.jsx-is alles.
- **Demorežiim külmutab aja:** `tana` on demorežiimis alati 23.09.2026 (näidisandmete päev), et esitluse numbrid (periood, päevad palgapäevani, vaba raha) klapiksid alati disainiga ja uued tehingud langeksid samasse perioodi; päris režiimis on `tana` arvuti tänane kuupäev (Provider).
- **AI API-võti ei ole kunagi front-endi koodis.** AI päringud käivad läbi serveri (`server/` kaust, vt "Planeerija server (K6a)" ja "Server").

## API

- Kulud ja tulud tulevad mockAPI-st (`API_AADRESS` failis `src/seaded.js`, `/kulud` ja `/tulud`, ainult lugemine). Kõik muu (kasutaja Kertu, kategooriad, eesmärgid, kontod, tuluallikad, püsikulud) on kohalikest näidisandmetest.
- `src/api/andmed.js`: `laeKulud()` ja `laeTulud()` (`fetch` + `async/await`, `response.ok` kontroll, 5 s aegumine `AbortController`iga), `teisendaTehingud()` teeb API kirjetest äpi tehingud (vt „Andmete kuju“).
- Millal: esimesel avamisel, kui localStorage'is tehinguid pole, ja `/naidised` „Taasta näidisandmed“ (sisselogimine paneb kohalikud näidisandmed). Mõlemad päringud korraga (`Promise.all`) Provideri `laeApist()`-is; tulemus läheb olekusse ja localStorage'isse (võti `"tehingud"`). Laadimise ajal (`laeb`) on kogu ekraani peal laadija (`Taepiring ikoon="chat" ring="motleb"`, App.jsx).
- Vea korral (pole internetti, vastus pole ok, 5 s möödas): Teade „Andmeid ei õnnestunud laadida, kasutan kohalikke näidisandmeid.“ ja tehingud on `naidisandmed.tehingud` (localStorage'isse ei salvestata, järgmisel avamisel proovitakse uuesti). Numbrid on mõlemal juhul samad.
- `TeadeContextProvider` on `EelarveContextProvider`ist väljaspool (main.jsx), et andmete Provider saaks teadet näidata.

## Kaustastruktuur

```
src/
  main.jsx               käivitus: BrowserRouter + Provider + i18n
  seaded.js              äpi seaded (DEMOREZIIM, API_AADRESS)
  api/andmed.js          kulude ja tulude lugemine mockAPI-st ja teisendus äpi tehinguteks
  App.jsx                kõik Route'id + TabRiba/VeebiPais
  i18n.js                i18n seadistus
  tolked/et.json         eesti tekstid (põhi- ja varukeel)
  tolked/en.json         inglise tekstid
  styles/muutujad.css    kõik värvid, fondid, mõõdud CSS-muutujatena
  styles/yldine.css      body, pealkirjad, põhielemendid
  styles/komponendid.css kõikide komponentide stiilid
  styles/lehed.css       lehtede paigutus
  pages/                 lehed tabide kaupa: sisenemine/ ylevaade/ eelarve/ planeeri/ eesmargid/ konto/ ja naidised/ (komponentide näidised aadressil /naidised)
  components/            korduvad komponendid
  context/               EelarveContext.jsx + EelarveContextProvider.jsx (andmed), TeadeContext.jsx + TeadeContextProvider.jsx (teated)
  arvutused/             kõik arvutused puhaste JS-funktsioonidena
  andmed/naidisandmed.js Kertu näidisandmed
  assets/                ikoonid
public/pildid/           pildid, millele andmed viitavad nime järgi (kertu.jpg, lissabon.jpg)
server/                  assistendi server (Node + Express), vt allpool
HILJEM.md                ajutised lahendused, mis vahetatakse hiljem
```
- Pilt loetakse andmetest nime järgi: `src={"/pildid/" + eesmark.pilt}`.

- Faili- ja komponendinimed on eesti keeles, PascalCase, täpitähtede asemel õ/ö → o, ä → a, ü → y: `Ylevaade.jsx`, `LisaTehing.jsx`, `Edenemisriba.jsx`.

## Kuidas ma koodi kirjutan

**Komponent:**
```jsx
import { useState } from "react";

function Nimi({ pealkiri }) {
  return (
    <div>...</div>
  )
}

export default Nimi
```
- Tavaline `function`, `export default` faili lõpus, propsid võetakse lahti sulgudes.

**Nimed** on eesti keeles ja camelCase: `tehingud`, `vabaRaha`, `arvutaVabaRaha`, `kustuta`, `lisa`, `sonum`. Olek: `const [tehingud, setTehingud] = useState(...)`. Massiiv on mitmuses ja üks element ainsuses: `tehingud.map(tehing => ...)`.

**Vormid:** väljad loetakse `useRef` abil (`summaRef.current.value`), numbriks teisendatakse `Number(...)`-iga. Kontrollid on järjest `if`-idega:
```jsx
if (summaRef.current.value === "") {
  setSonum(t("vead.summa_tyhi"));
  return;
}
```

**Andmed:**
- `fetch().then().then()` stiil. `async/await` ainult siis, kui on mitu üksteisest sõltuvat sammu (näiteks serveris).
- localStorage: `JSON.parse(localStorage.getItem("voti")) || []` ja `localStorage.setItem("voti", JSON.stringify(...))`.
- Massiivi muutmisel: muuda (`push`, `splice`, `sort`) ja siis `setX(x.slice())`.

**Context** on kahes failis nagu mul varem: `EelarveContext.jsx` (`createContext()`) ja `EelarveContextProvider.jsx` (useState + Provider).

**Vormistus:** topeltjutumärgid `"..."`, taane 2 tühikut.

## Kommentaarid

Ainult kaks asja, lühidalt ja eesti keeles:

1. Faili alguses: mis see on.
2. Iga ploki ees (olek, funktsioon, useEffect, suurem JSX-osa): mida see teeb.

```jsx
// LisaTehing.jsx – alt avanev paneel uue kulu või tulu lisamiseks

// Kontrollib välju ja salvestab tehingu
function lisa() { ... }

{/* Kategooriate valik */}
```

Erand: `arvutused/` failides on iga funktsiooni juures ka üks kontrollnäide (vt allpool).

## Sõnastik (kasuta alati neid nimesid)

| Mõiste | Koodis |
|---|---|
| Tehing (kulu või tulu) | `tehing` / `tehingud`, `tyyp: "kulu"` / `"tulu"` |
| Kategooria, limiit | `kategooria` / `kategooriad`, `limiit`, `kulutatud` |
| Periood, palgapäev | `periood`, `palgapaev` |
| Püsikulu | `pysikulu` / `pysikulud` |
| Tuluallikas | `tuluallikas` / `tuluallikad` |
| Konto, pangakaart | `konto` / `kontod`, `jaak`, `kaart` / `kaardid` |
| Vaba raha | `vabaRaha` |
| Eesmärk | `eesmark` / `eesmargid`, `sihtsumma`, `kogutud`, `tahtaeg`, `sissemakse` |
| Liige, panus | `liige` / `liikmed`, `panus` |
| Planeerija variant | `variant` / `variandid` |
| Soovitus (assistent; **kasutajale alati „Planeerija“**, en „Planner“, koodis ja failinimedes jääb „assistent“) | `soovitus` / `soovitused` |
| Identiteedivärv | `varv` (väärtus: `"eukalypt"`, `"roosa"`, `"mauve"`, `"sinine"`, `"lilla"`, `"roheline"`, `"kollane"`) |

## Andmete kuju

```js
tana: "2026-09-23"                                                                                                                  // tänane kuupäev (Provideris)
{ nimi: "Kertu Tammepuu", epost: "kertutammepuu@naide.ee", palgapaev: 10, varv: "roosa", pilt: "kertu.jpg", alustatud: true }    // kasutaja
{ id: 1, summa: 12.5, tyyp: "kulu", kategooria: "toit", konto: "palgakonto", kuupaev: "2026-09-23", marge: "Selver" }                  // tehing (kulu)
{ id: 15, summa: 180, tyyp: "tulu", kategooria: null, tuluallikas: 2, konto: "palgakonto", kuupaev: "2026-09-18", marge: "Lisatöö",
  suunatud: false }                                                                                                                 // tehing (tulu)
{ id: "toit", nimi: "Toit", ikoon: "toit", limiit: 350, kaitstud: true }       // kategooria
{ id: 1, nimi: "Üür", ikoon: "yyr", summa: 650, maksepaev: 1 }                                                                    // püsikulu
{ id: 1, nimi: "Palk", tyyp: "pysiv", summa: 2100, sagedus: "kuu", paev: 10, konto: "palgakonto", arvestaEtte: true }              // tuluallikas
{ id: 3, nimi: "Tulumaksu tagastus", tyyp: "ebaregulaarne", summa: null, sagedus: "aasta", paev: null, kuu: 4,
  konto: "palgakonto", arvestaEtte: false }                                                                                         // tuluallikas (kord aastas)
{ id: "palgakonto", nimi: "Palgakonto", pank: "Swedbank", numbrid: "4521", pohikonto: true, jaak: 1480, varv: "eukalypt" }       // konto
{ id: 1, tyyp: "deebet", numbrid: "8812", konto: "palgakonto", limiit: null }                                                     // kaart
{ id: 2, nimi: "Lissaboni reis", ikoon: "fly", varv: "eukalypt", pilt: "lissabon.jpg", sihtsumma: 2400, kogutud: 960,
  tahtaeg: "2027-05-01", plaanitudKuus: 60,
  liikmed: [{ nimi: "Kertu", varv: "roosa", panus: 420 }, { nimi: "Sandra", varv: "mauve", panus: 320 }, { nimi: "Jaan", varv: "eukalypt", panus: 220 }] } // eesmärk
```
- Kategooria `ikoon` on joonikooni nimi failist `assets/ikoonid.js` (vaikekategooriatel sama mis `id`). Vaikekategooria nimi tõlgitakse (`t("kategooriad." + id, nimi)`), enda lisatud kategoorial on nimi andmetes.
- API-st tulnud tehing (`teisendaTehingud()`): kulu `{ id: API id, summa, tyyp: "kulu", kategooria, konto: põhikonto, kuupaev, marge: kirjeldus }` (kategooriat, mida äpis pole, ei võeta: `console.warn`); tulu `{ id: suurim kulu id + API id, summa, tyyp: "tulu", kategooria: null, tuluallikas: allika id nime järgi (puudub = null, „Muu tulu“), konto: allika konto, kuupaev, marge: allikas }`, ette arvestamata tulul, mis laekus selle perioodi sees, `suunatud: false`.
- Kasutaja lisatud tehingu `id` = suurim olemasolev id + 1 (`lisaTehing()` Provideris). Märketa tehingul on `marge: ""`. Kirjutatud summa loetakse numbriks `loeSumma()` abil (`arvutused/yldine.js`: „24,50“ → 24.5, tühi või vale → `null`).
- Eesmärgi kanded: `kanded: [{ id: 1, kuupaev: "2026-09-10", summa: 60, liige: "Kertu" }]` (väljakandel summa miinusega). Provideri `kanna()` lisab kande (`uuedKanded()`, `arvutused/eesmargid.js`; „Võta tagasi“ = täpselt vastupidine summa kustutab viimase kande), nii et kannete summa = `kogutud`. Uus eesmärk saab `kanded: []` (`lisaEesmark()`). Varem salvestatud eesmärgil, millel `kanded` puudub, teeb Provider laadimisel kanded kogutud summast (`jaotaKanneteks()`: iga liikme panus või isiklikul kogutud summa 6 viimase kuu peale täiseurodes). Näidisandmetes: diivan 6 × 260 = 1560, Lissabon 960 (Kertu 420, Sandra 320, Jaan 220), Puhvrifond 133 × 5 + 135 = 800.
- Tähtajata eesmärgil on `tahtaeg: null`. Isiklikul eesmärgil on `liikmed: []`. **Ühine ei ole valik, vaid tulemus:** eesmärk on ühine, kui peale kasutaja on vähemalt üks liitunud liige (`onYhine(eesmark)` = `liikmed.length > 1`, `arvutused/eesmargid.js`). Liikme olek: `liikmed` = liitunud (kasutaja ise esimene), `kutsutud` = kutsutud, pole liitunud (eraldi nimekiri, kasutaja otsus). Ainult kutsutud ei tee eesmärki ühiseks. Kõik kohad, kus ühisust on vaja (eesmärgi leht, kaart, filter, kandmine, väljakanne, kustutamine), kasutavad `onYhine()`. Pildita eesmärgil on `pilt: null` (bänneril muster eesmärgi värvis, mustri kuju tuleb ikoonist: `<Banner seeme={eesmark.ikoon} />`).
- Eesmärgi `pilt` on faili nimi kaustas `public/pildid` (näidisandmed) või üleslaaditud pilt tekstina (data URL, algab `"data:image/jpeg"`, `PildiNupp` vähendab kuni 1200px laiuseks). `Banner` oskab mõlemat.
- Kategooriad Provideris: `lisaKategooria(kategooria)` (id `"oma-1"`, `"oma-2"` …, `kaitstud: false`; tagastab id), `muudaKategooriat(id, muutused)`, `kustutaKategooria(id)` (ainult „Võta tagasi“ uuele). Kategooria nimi ekraanil alati `kategooriaNimi(kategooria, t)` (`components/kategooriaNimi.js`, sama loogika mis püsikuludel).
- Püsikulud Provideris: `lisaPysikulu(pysikulu)` (tagastab id; ikoon valitakse vormis, vaikimisi `kviitung`), `muudaPysikulu(id, muutused)`, `kustutaPysikulu(pysikulu)` (tagastab `{ pysikulu, indeks }`), `taastaPysikulu(tagasi)`. Vaba raha arvutatakse igal lehel samast `pysikulud` olekust, seega muutus jõuab kõikjale. Maksepäev 1–28, onboardingu Liising/Kindlustus võivad olla `maksepaev: null`.
- Vormis loodud eesmärk: `kogutud: 0`, `liikmed: []` (alguses alati isiklik), `plaanitudKuus` = kogu soovituslik kuine summa, `kutsutud` vormis kutsutud; tähtaeg kuupäevana ("2027-06-30") või `null`. Provider: `lisaEesmark(eesmark)` (tagastab id), `muudaEesmarki(id, muutused)`, `kustutaEesmark(eesmark)` (isiklik: kogutud summa põhikontole; ühine: kontod ei muutu, raha jääb teistele liikmetele; tagastab andmed tagasivõtmiseks), `taastaEesmark(tagasi)`.
- Eesmärgi kutsutud (pole veel liitunud; kutsuda saab ka isiklikule eesmärgile): `kutsutud: [{ nimi: "Liis Mets", varv: "roosa" }]` (eesmärgi vormis nime ja e-postiga lisatul ka `epost`, värv järgmine vaba) (kontakt täisnimega, e-posti kutse `nimi` = aadress, värv `vabaVarv(liikmed + kutsutud)`); puudub = `[]`. Muudetakse `muudaEesmarki(id, { kutsutud })` kaudu.
- Kontaktid ja näidiskutse (muutumatud näidised, Provideris `kontaktid`, `kutsed`): `kontaktid: [{ nimi: "Sandra Kask", telefon: "+372 5123 4567", varv: "mauve" }, …]`, `kutsed: [{ kood: "lissabon", eesmark: 2, kutsutu: "Sandra" }]`. Kutse link `/kutse/` + kood (näidiskutse) või eesmärgi id.
- Ühise eesmärgi väljakande taotlus: `valjakanne: { summa: 100, konto: "palgakonto", kuupaev: "2026-09-23" }` või `null` (näidisandmetes välja pole = `null`). Taotlus ootab kõigi liikmete nõusolekut; seni jääb raha eesmärgile. Provider: `taotleValjakannet(eesmarkId, taotlus)` (`null` tühistab), `kinnitaValjakanne(eesmark)` (liikmed nõustusid: `kanna(id, konto, -summa)`, taotlus `null`; tagastab taotluse tagasivõtmiseks). Väljakanne ilma nõusolekuta (isiklik või ühine, kus kasutaja on ainuke liige) = `kanna(eesmarkId, kontoId, -summa)`.
- Eesmärgi ajutine peatamine (R7): `peatatudKuni: "2026-12-23"` (sissemaksed peatatud kuni selle päevani) või `null` (näidisandmetes välja pole = `null`); peatust saav eesmärk `ajutineLisa: { summa: 50, kuni: "2026-12-23", doonor: 3 }` (doonor = peatatud eesmärgi id) või `null`. Mõlemad lõpevad ise, kui `tana` jõuab kuupäevani (andmeid ei muudeta). Arvutused `eesmargid.js`: `onPeatatud()`, `ajutineLisa()`, `kuinePlaan(eesmark, tana)` (kasutaja enda kuine summa: peatatud 0, + lisa), `plaanitudKokku(eesmark, tana)` (peatus peatab ainult kasutaja osa: ühisel maksavad teised edasi, Lissabon 60 × 2 = 120; lisa ei korrutata liikmete arvuga), `eesmargiStaatus()` → `"peatatud"`. Provider: `peataEesmark(eesmarkId, kuni, saaja)` (`saaja` = `{ eesmarkId, summa }` või `null` käsitsi peatamisel), `jatkaEesmarki(eesmarkId)` (lõpetab peatuse ja selle lisa, eemaldab peatuse plaani). Kuupäev N kuud hiljem: `lisaKuid()` (`yldine.js`, päev kuni 28).
- Püsikulu `ikoon` on joonikooni nimi (`yyr`, `kommunaalid`, `telefon`, `tellimused`, `liising`, `kindlustus`, oma lisatud `muu`). Onboardingu Liising ja Kindlustus saavad `maksepaev: null` (maksepäeva pole veel küsitud).
- Onboardingus loodud eesmärk: `kogutud: 0`, `tahtaeg: null`, `plaanitudKuus: 0`, `liikmed: []`, `pilt: null`, värv `vabaVarv()`, sihtsumma vaikimisi Reis 1 000 / Kodu 3 000 / Auto 3 000 (kasutaja saab kohe muuta).
- Kasutaja `alustatud: true` = onboarding on tehtud (sisselogimine suunab siis Ülevaatele, muidu `/alustamine`).
- Plaanide ajalugu (`/planeeri/plaanid`): localStorage võti `"plaanid"`, uuem ees. Plaan: `{ id, tyyp, kuupaev, aadress, ... }`; `tyyp` "limiidid" (R1: `kategooriad` [{ id, nimi, praegu, uus }]), "sissemakse" (R3: `eesmarkId`, `nimi`, `praegu`, `uus`), "suunamine" (R4: `tehingId`, `konto`, `summa`, `marge`, `eesmarkId`, `nimi`; eesmärgita = vaba raha), "auto" (planeerija: `kuud`, `kuus`, `eesmarkId`, `kategooriad` [{ id, praegu, uus }], `saastud`, `kontoId`), "ost" (R8: `eesmarkId`, `nimi`, `summa`, `tehingud` [{ tehingId, konto, summa }] (lisatulu kohe), `allikad` [{ tyyp: "saastud" | "eesmark" | "ylejaak" | "karbe", kontoId, summa, (eesmärgil eesmarkId, nimi, nihe) }] (kohe uuele eesmärgile kantud), `karped` [{ id, nimi, praegu, uus, kuni }] (limiidid kuni palgapäevani; `karpedTaastatud: true`, kui uues perioodis tagasi antud), `kuus`, `kuud`, `tahtaeg`, `ootele` [{ eesmarkId, nimi, praegu, uus, kuni }], muudetud plaanil `eelmine`), "peatamine" (R7 või käsitsi: `eesmarkId` (peatatud), `nimi`, `kuni`, `saajaId`, `saajaNimi`, `summa`; käsitsi `saajaId: null`). Provider: `plaanid`, `lisaPlaan(plaan)` (tagastab plaani id ja kuupäevaga), `rakendaSoovitus(soovitus)` (tagastab plaani), `votaPlaanTagasi(plaan)` (muudetud R8 plaan → eelmine kuju), `asendaPlaan(plaan)`. Plaani nimi ja kirjeldus: `components/plaan.js` (`plaaniNimi()`, `plaaniKirjeldus()`).
- Lugemata soovitused: localStorage võti `"nahtudSoovitused"` (soovituste id-d, mida Planeeri lehel on nähtud). Provider arvutab `aktiivsedSoovitused` (`soovitused()` failist `arvutused/assistent.js`) ja `lugemata` (mõni aktiivne soovitus, va R6, pole nähtud → Planeeri mullil täpp TabRibas ja VeebiPaises); `margiSoovitusedNahtuks()`.
- Peidetud soovitused: localStorage võti `"peidetudSoovitused"` kujul `{ "r3-1": "2026-09-24" }` (soovituse id: kuupäev, milleni see on peidetud). Provider jagab `peidetudSoovitused` ja `peidaSoovitus(id, kuni)`; „Taasta näidisandmed“ tühjendab selle.
- Planeerija seaded (K1): localStorage võti `"planeerijaSeaded"` kujul `{ naitaSoovitusi: true, ai: true }` (puuduv väli = true). Provider jagab `planeerijaSeaded`, `muudaPlaneerijaSeadeid(muutused)` ja `lahtestaPeidetud()` (tühjendab `peidetudSoovitused`). `naitaSoovitusi: false` → `aktiivsedSoovitused` on tühi: Planeeri soovituste aken, vihjeread ja mulli täpp kaovad, staatused jäävad. `ai: false` → Planeeri vaba teksti välja ja vestlust pole (`/planeeri/vestlus` suunab `/planeeri`).
- Vestlus: sessionStorage võti `"planeerijaVestlus"` (vana võti `"vestlus"` kustutatakse avamisel; salvestatakse ainult küsimused ja vastused, mitte vea- ega internetita teated; uue sõnumi id = suurim + 1) kujul `{ sessionId, sonumid: [{ id, kes: "kasutaja" | "planeerija", tekst, kiirvastused, muudatus, muudatuseOlek: "eelvaade" | "kinnitatud" | "peidetud", olek: "viga" | "internetita", kusimus }] }`; `muudatus` = `{ tyyp: "soovitus", id }` (reeglikihi aktiivne soovitus) või `{ tyyp: "ost", tulemus, olek: "jouad" | "kui" | "ei", nimi, summa, kohe, kohetehingud, allikad, karped, kuud, kuus, tahtaeg, ootele, kasutamata, puudu, kiireim, vabaJaab, lingid }` (R8, `ost()` tulemus; vanem kuju ilma `allikad`-ta jääb kaardita). Brauseri sulgemisel kaob.
- R8 ost Provideris: `rakendaSoovitus({ reegel: "R8", muudatused })` → `rakendaOst()`: uus eesmärk (`ikoon "buy"`, sihtsumma, kuumakse, tähtaeg), lisatulu kohe (`suunaTulu`), `allikad` kohe sinna (`kanna()`; eesmärgist väljakanne põhikontole ja sealt edasi, ülejääk ja kärbe põhikontolt), `karped` → `muudaLimiite()` kuni järgmise palgapäevani (uues perioodis annab Provider avamisel kärbitud summa tagasi), ootele (`panOotele()`: peatus `peatatudKuni` või `ajutineVahendus` { summa, kuni }); `muudatused.plaanId` korral sama eesmärgi uus kuumakse ja tähtaeg (plaan saab `eelmine`). Vanad R8 plaanid `{ tyyp: "limiidid", ost }` jäävad ajalukku.
- Sisselogimine (näidis, backendita): localStorage võti `"sisselogitud"` (`true` või puudub). Provider jagab `sisselogitud`, `logiSisse()` (laeb Kertu näidisandmed), `logiValja()` (andmed jäävad), `looKonto(nimi, epost)` (uus tühi kasutaja: `alustatud: false`, palgapäev 10, üks Palgakonto jäägiga 0, muud massiivid tühjad; sisse logitud). App.jsx suunab `<Navigate>` abil ainult siis, kui `DEMOREZIIM` on `false` (vt Tehnoloogia): sisse logimata → `/sisselogimine` (va `/sisselogimine`, `/registreerimine`, `/naidised`), alustamata → `/alustamine/1`.
- Kuupäev tekstist ja ekraanile: `loeKuupaev("30.06.2027")` → `"2027-06-30"` (ka 3.6.2027, 30/06/2027, 30062027; olematu kuupäev → null), `vormindaKuupaev(iso, keel)` → `"30.06.2027"` / en `"30/06/2027"` (`arvutused/yldine.js`).
- E-posti kuju kontroll: `epostOnOige()` failis `arvutused/yldine.js` (sisselogimine, registreerimine, e-posti kutse).
- Nimed üheks tekstiks: `nimekiri(nimed, t("yldine.ja"))` → „Sandra, Jaan ja Liis“ (`arvutused/yldine.js`).
- `tana` tuleb Providerist ja on ka uue tehingu ja tulu vaikimisi kuupäev: demorežiimis `naidisandmed.tana`, muidu päris tänane (`isoKuupaev()` kohaliku aja järgi, `arvutused/yldine.js`).
- Tulu tehingul on `kategooria: null` ja `tuluallikas` (tuluallika id; tehingu paneelist lisatud „Muu tulu“ puhul `null`, see loetakse lisatuluks). `suunatud: false` tähendab, et ette arvestamata tulu on laekunud, aga pole veel suunatud (R4). Suunatud tulul on `suunatud: true` ja `eesmark` (eesmärgi id või `null` = vaba raha; vaba raha alla suunatud tulu lisandub selle perioodi vabale rahale Ülevaates). Ette arvestatud tulul neid välju pole. Tagasi võetud suunamisel `suunatud: false`, `eesmark: null`. Osa suunamine (`suunaTulu(tehing, eesmarkId, false, osa)`): tehing jagatakse kaheks, suunatud osa jääb samale tehingule (`summa: osa`), ülejäänu tuleb uue suunamata tehinguna (uus id, sama allikas, konto, kuupäev, märge).
- Tuluallikad ja palgapäev Provideris: `lisaTuluallikas(allikas)` (tagastab id), `muudaTuluallikat(id, muutused)`, `muudaPalgapaeva(uus, vana)` (kasutaja `palgapaev`; igakuised püsivad tuluallikad, mille `paev` oli vana palgapäev, saavad uue; „Võta tagasi“ = `muudaPalgapaeva(vana, uus)`).
- Ühekordsel tuluallikal on `kuupaev` (laekumise kuupäev, nt Lisatöö „2026-09-18“). Tuluallika lisamisel: igakuisel ja kahenädalasel `paev`, kord aastas `kuu`, ühekordsel `kuupaev` vormi laekumise kuupäevast. Kui see kuupäev on täna või varem, lisatakse kohe ka tulu tehing (ette arvestamata tulul `suunatud: false`).
- Näidisandmetes on ka aprill–august tulu tehingud (id 27–34) „Viimased 6 kuud“ jaoks.
- Tuluallika `sagedus`: `"kuu"`, `"kaks_nadalat"`, `"aasta"`, `"yhekordne"`. Kord aastas laekuval tulul on `kuu` (1–12).
- Käsitsi lisatud kontol (näiteks Sularaha) on `pank: null` ja `numbrid: null`.
- Näidisandmed (Kertu, periood 10.09–09.10) on disainis. Kõik numbrid peavad disainiga klappima.

## Arvutused (süsteemi süda, peavad olema 100% õiged)

- Kõik arvutused on kaustas `arvutused/` (näiteks `eelarve.js`, `eesmargid.js`, `planeerija.js`, `assistent.js`) tavaliste JS-funktsioonidena. Neis failides ei ole Reacti koodi.
- Funktsioon saab sisendi parameetritena ja tagastab tulemuse. Ta ei loe ise localStorage'it ega muuda midagi väljaspool ennast.
- Funktsioonid ei kasuta `new Date()`. Tänane kuupäev antakse parameetrina (`tana`, tuleb Providerist).
- Samu faile impordib ka assistendi server, seega näitavad äpp ja assistent alati samu numbreid. Seetõttu kirjutatakse `arvutused/` failide omavahelised impordid `.js` laiendiga (`import { umarda } from "./yldine.js"`), sest Node nõuab seda.
- Iga funktsiooni juures on valem ja üks kontrollnäide:
```js
// Kui palju peab kuus kõrvale panema, et tähtajaks jõuda
// Kontroll: sihtsumma 2400, kogutud 960, 8 kuud → (2400 - 960) / 8 = 180
function vajalikSissemakse(sihtsumma, kogutud, kuid) { ... }
```
- Raha ümardamine ainult funktsiooniga `umarda()` (`Math.round(summa * 100) / 100`, failis `arvutused/yldine.js`). Kuvamisel `toLocaleString()` valitud keele järgi. Summa tekstiks ainult funktsiooniga `vormindaSumma(summa, keel, sentidega)` (samas failis): eesti keeles „1 265,50 €“, inglise keeles „€1,265.50“; täisarv ilma sentideta („725 €“), `sentidega = true` alati 2 kohta (tehingud: „42,00 €“). Tuhandete eraldaja ka 4-kohalisel arvul („1 200 €“).
- Erijuhud: 0, tühi väli, negatiivne arv, jagamine nulliga. Tulemus ei tohi kunagi olla `NaN` ega `Infinity`.

**Põhireeglid:**
- **Vaba raha** = sissetulek − püsikulud. Funktsioonid failis `arvutused/eelarve.js`: `periood()`, `paeviPalgapaevani()`, `sissetulek()`, `pysikuludKokku()`, `vabaRaha()`, `kulutatudPerioodis()`, `allesPerioodis()`, `paevarytm()`, `kulutatudKategoorias()`, `ulePlaani()`, `tehingudPaevaKaupa()`, `limiididKokku()` (940), `kategooriadPiires()` (5 kategooriat 6-st), `viimasedPaevad(tehingud, tana, 7)` ({ paevad, kokku: 263, suurim: 67 }), `kuludPaevaKaupa(tehingud, arv)` (kõik kulud uuem ees, esimesed `arv` päevade kaupa; { paevad, kokku: 24 }), `jaotaLimiidid(kategooriad, vabaRaha)` (vaba raha < limiidid kokku → kõik limiidid proportsionaalselt väiksemaks, allapoole täiseuroni; 800 → 297, 127, 102, 102, 85, 85), `jaabEesmarkidele(vabaRaha, kategooriad)` (1265 − 940 = 325, mitte alla 0), `jargminePalgapaev(tana, palgapaev)` ("2026-10-10"). Tulud: `paevPerioodis(tana, palgapaev)` ({ paev: 14, kokku: 30 }), `laekunudTulud(tehingud, tuluallikad, algus, lopp)` ({ kokku: 2280, pysiv: 2100, lisatulu: 180 }), `suunamataTulud(tehingud)` ([Lisatöö 180]), `suunatudVabaRahasse(tehingud, algus, lopp)` (0; vaba raha alla suunatud lisatulu → 1265 + 180 = 1445), `tuluallikaOlek(allikas, tehingud, algus, lopp)` ("laekunud" / "oodatud" / "kord_aastas" + kuupäev ja summa), `tuludKuudeKaupa(tehingud, tuluallikad, tana, 6)` (2280, 2160, 2100, 2250, 2100, 2410), `pohituluStabiilne(kuud)`, `soovitatudSuunamine(summa)` (40% lisatulust, `SUUNA_OSA`: 700 → 280), `laekumisedPerioodis(tehingud, allikaId, algus, lopp)` (uuem ees; `null` = „Muu tulu“). Eelarve lehe „Alles“ = kategooriate limiidid − kulutatud (940 − 540 = 400). Perioodi alguses 2100 − 835 = 1265; perioodis alles = vaba raha − kulutatud (1265 − 540 = 725).
- **Päevarütm** = alles / päevi palgapäevani (725 / 17 ≈ 43).
- **Kuid tähtajani** = kalendrikuude vahe praegusest kuust tähtaja kuuni (september 2026 → mai 2027 = 8). Funktsioonid failis `arvutused/eesmargid.js`: `kuidTahtajani()`, `vajalikSissemakse()`, `plaanitudKokku()` (ühisel eesmärgil osa × liikmete arv), `staatus()` ("graafikus" / "veidi_maas" / "maas"), `vahepunkt()`, `puudu()` (sihtsumma − kogutud, mitte alla 0), `liikmeOsa()` (180 / 3 = 60), `soovitatudKanne()` (ühisel liikme osa 60, isiklikul vajalik 160, tähtajata plaanitud; üles täiseurole, mitte üle puuduoleva: 93,33 → 94), `uuedKanded()`, `jaotaKanneteks()` (diivan 1560 → 6 × 260), `vabaVarv()` (uue eesmärgi vaikevärv: järjekorras esimene värv, mida ükski eesmärk ei kasuta, kõik kasutusel → järjekorras järgmine; näidisandmetes "sinine"), `parastKannet()` (Lissabon 960 + 60 = 1020 → 43%, Kertu panus 480; negatiivne summa võtab tagasi), `maxValjakanne()` (isiklikul kogutud 1560, ühisel oma panus 420), `vajabNousolekut()` (ühisel, kus on peale kasutaja teisi liikmeid), `parastValjakannet()` (Lissabon 960 − 420 = 540, Kertu panus 0), `onYhine()` (Lissabon true, diivan false, ainult Kertu false), `kutseOsa(eesmark, tana, kutsutu, kutsuja)` (Lissabon, kutsutu Sandra: teised Kertu, Jaan, osa 1440 / 3 = 480, 60 € kuus; isiklikul diivanil teised = kutsuja, 1440 / 2 = 720, 80 € kuus), `muudetudPanus()` (samm 10 €, 10 € kuni osa); protsent `yldine.js` failis `protsent()`.
- **Vajalik sissemakse** = (sihtsumma − kogutud) / kuid tähtajani.
- **Liikme osa ühises eesmärgis** arvutatakse puuduolevast summast: puudu / liikmeid / kuid (1440 / 3 / 8 = 60).
- **Kasutamata raha** = vaba raha − kategooriate limiidid − kasutaja enda plaanitud sissemaksed (`kuinePlaan(eesmark, tana)`: `plaanitudKuus`, peatatud eesmärgil 0, + ajutine lisa; ühisel eesmärgil ainult tema osa, mitte × liikmete arv) (1265 − 940 − 160 = 165). `kasutamataRaha(vabaRaha, kategooriad, eesmargid, tana)`.
- **Planeerija** (Auto): funktsioonid failis `arvutused/planeerija.js`: `kasutamataRaha()` (165), `kuuSumma()` (ümardus üles: 3000/9 → 334), `jaotaKarped()` (sama protsent valitud kategooriatest, piir 60% ehk uus limiit ≥ 40%), `valmisKuu()`, `variandid()` (Kiire 6 / Tasakaalus 9 / Mugav 12 kuud), `soovitatud()`, `parastOstu()` (920), `saastuKonto()`, `pysivKasutamata()` (R8: 125), `VABA_HOIATUS` (0.9, R8 hoiatus), `ost(soov, seis)` (R8, vestlus: kust tuleb raha ostuks; kohe vaja: vaba sääst (lisatulu, säästukonto) → eesmärgid → selle kuu ülejääk → kärbe; plaanin: vaba sääst → kuine ülejääk × kuud → eesmärgid; 479 € kohe → lisatulu 180 + Säästukonto 299; vt `PlaneerijaReeglid.md`), `eesmarkidestOstuks()` (isiklikud eesmärgid, tähtajata ees, nihe kuudes), `ostuKarped()` (puutumata limiidid), `suurimadKulud()`, `PUHVRIST_OSA` (0.5); konstandid `VARIANDID`, `MIN_OSA` (0.4), `SAASTUDEST` (500), `VAIKEVALIK` (Auto voo küsimus 3/5: Väljas söömine, Meelelahutus, Riided). Kõik reeglid ja kontrollnäited: `ASSISTENT.md` → „Planeerija · Auto“.
- Staatus "graafikus" / "veidi maas" / "maas" ja kõik assistendi soovitused: vt `PlaneerijaReeglid.md`.
- **Assistent** (`arvutused/assistent.js`): `soovitused(andmed, tana, peidetud)` (reeglid R1–R6, prioriteedi järjekorras; näidisandmetes R1 Väljas söömine → Riided 100 → 60, R3 Uus diivan 60 € kuus, R4 Lisatöö 180 € → Uus diivan 160 → 140; R7 eesmärgi peatamine R3 asemel, demo: Puhvrifond 50 € 3 kuuks → Uus diivan), `jargminePaev(tana)`. Soovituse kuju, tekstide võtmed ja kõik kontrollnäited: `ASSISTENT.md` → „Kood“ ja „Reeglid“.
- Finantsvalemite korral (näiteks laenu kuumakse) kasuta õiget valemit (annuiteet).

## Keeled (i18n)

- Kõik kasutajaliidese tekstid on tõlkevõtmetega: `t("ylevaade.vaba_raha")`. Võtmed on eesti keeles ja järgivad sõnastikku.
- Tõlked on failides `tolked/et.json` ja `tolked/en.json`. Eesti keel on põhikeel ja varukeel (`fallbackLng: "et"`).
- Numbritega tekstid muutujatega: `t("ylevaade.paevi_palgapaevani", { paevi: 17 })`, JSON-is `"Palgapäevani {{paevi}} päeva"`. Ainsus ja mitmus i18n abil. **Selgita mõlemat enne esimest kasutamist.**
- Summad ja kuupäevad vormindatakse keele järgi (`toLocaleString`).
- Ka kategooriate nimed ja planeerija küsimused on tõlkevõtmetega.
- Keele valik on Konto → Keel (`AlumineLeht`, Eesti / English linnukesega): `i18n.changeLanguage(kood)` vahetab kogu äpi keele kohe ja valik salvestatakse localStorage'isse (võti `"keel"`, i18n.js loeb selle käivitamisel). `<html lang>` muudetakse i18n.js-is (`i18n.on("languageChanged", ...)`).
- Kuupäev, mille osad pannakse ise kokku, tuleb tõlkest, mitte koodist (nt `t("eelarve.paev_kuu", { paev, kuu })`: „23.9“ / „9/23“). Muidu `toLocaleDateString(keel, ...)`.
- Kasutaja sisestatud nimed (eesmärgid, tuluallikad, kontod, märkmed) ei tõlgi. Vaikimisi nimed tõlgitakse: kategooriad `t("kategooriad." + id, nimi)`, püsikulud `pysikuluNimi(pysikulu, t)` (`components/pysikuluNimi.js`: tõlge ikooni järgi ainult siis, kui nimi on eestikeelne vaikenimi, `t(võti, { lng: "et" })`; ikoon „muu“ ja muudetud nimed jäävad nagu sisestati; muutmisvormis muutmata nimi jääb andmetes endiseks).
- Ingliskeelsed tõlked tehakse iga lehe lõpus.

## CSS

- **Mobile-first:** põhistiilid on 390px ekraanile, suurematele ekraanidele `@media (min-width: 1024px)`. `max-width` meediapäringuid ei kasuta.
- Neli faili: `muutujad.css`, `yldine.css`, `komponendid.css`, `lehed.css`.
- Iga fail algab sisukorraga ja iga osa on eraldatud pealkirjaga:
```css
/* SISUKORD
   1. Aken
   2. Nupud
   ... */

/* ========== 1. AKEN ========== */
```
- Komponentides ei ole ühtegi otse kirjutatud värvikoodi, ainult `var(--...)`.
- Klassinimed on eesti keeles, kebab-case: `.aken`, `.pohinupp`, `.tab-riba`.
- Kontrast vähemalt WCAG AA, puutealad vähemalt 44px, igal väljal `<label>`.
- **Fookus (aktiivne olek):** alati `outline: 2px solid var(--ikoon)`, aga asukoht sõltub elemendist, et rõngas ei läheks kunagi naabri, sildi ega teksti peale:
  - **sisestusväljad ja valikuväljad** (`.sisend-vali`, `.summa-kaart`, `.tehingu-rida`, `.kanne-summa`, `.kanne-konto`, `.pysikulu-summa`), **kõrvuti segmendid** (`.lulitus-valik`), **üksteise all olevad read** (`.valikud-rida`) ja **keritavas reas olevad nupud** (`.palgapaev`): rõngas elemendi sees, `outline-offset: -2px` (samas kohas kui veaoleku ääris);
  - erand `.tehingu-rida` (tehingu Konto, Kuupäev, Märge): rõngas on `::before` peal ja ulatub 10px rea servast välja akna sisse (`inset: 0 -10px`), et ikooni ja rõnga vahel oleks õhku; eraldusjooned jäävad samaks;
  - summa väljadel (`inputmode="decimal"`) kaob kohatäide „0,00“ fookuses (lahter on tühi ja kursor valmis), lahkudes tuleb tagasi;
  - veaolekus väli fookuses: rõngas `var(--viga)` (`.sisend-vali-viga:focus-within`), et vea ääris jääks punaseks;
  - eraldi seisvad nupud, lülitid, kaardid ja linnukesed: rõngas väljas, `outline-offset: 2px`. Siis peab elemendi ja järgmise teksti vahel olema vähemalt 12px (nt nõustumise ruut ja tekst 16px, reavahe 24px).
  - Disainisüsteemis on välja fookusolek sama hall väli tumeda tekstiga; rõngas on lisatud ligipääsetavuse (klaviatuur) jaoks.
  - Keritav või `overflow: hidden` konteiner lõikab rõnga ära, mis jääb tema sisemusest välja (rõngas paistab siis lapik ja nihkes). Kui rõngas on väljas, peab konteineris olema ümber vähemalt 6px ruumi (laius + vahe + 1px), mida negatiivne margin tasakaalustab, nt tehingu mullirida `.valikud-mull .valikud-vabad`.
  - Uue välja või valiku lisamisel kontrolli fookust klaviatuuriga (Tab), ka veaolekus.
- **Valitud olek (valikud ja variandid):** valitud oleku rõngas tehakse **alati `box-shadow`'ga, mitte `border`'iga**, ja igal pool ühtemoodi: `box-shadow: inset 0 0 0 1.5px var(--ikoon)` (rõngas elemendi sees, nii et valitud element jääb naabritega sama suureks ega nihku).
  - Valitud olekule **ei lisata eraldi varju** (ikoonid, väikesed soovitus- ja kiirvalikukastid). Kui elemendil on vari ka valimata olekus (kaart), jääb see alles: `.variant-kaart.valitud` = `inset 0 0 0 1.5px var(--ikoon), var(--vari-aken)`.
  - Kus kasutusel: `.valikud-rida` valitud rida, planeerija `.variant-kaart.valitud`, `.kanne-kiirvalik.valitud`, `.valikud-mull .valitud .valik-ikoon`, onboardingu `.valikud-ruut .valik-kaart.valitud` (rõngas eesmärgi tumedas toonis `var(--id-tume)`).
  - Ümmargustel ikoonivalikutel on rõngas ainult ümmargusel ikoonil, mitte kogu nupul koos sildiga. Ringil on fikseeritud laius ja kõrgus, `aspect-ratio: 1` ja `flex: none` (flexbox ei suru seda ovaaliks) ning sildi pikkus (üks või kaks rida) ei mõjuta ringi asukohta (ring üleval, silt `flex: none`).
  - Täidetud segmendid (`Lulitus`, sageduse kiibid, palgapäev) on teine muster: valitud = hall või roosa taust ja segmendi vari nagu disainis, rõngast pole.
  - Erand: raadionupu ja linnukese kasti enda piirjoon (`.valik-margis`) on alati olemas, valitud olekus muutub ainult värv.
  - Disaini hele `#D4DBDC` (`--katkendjoon`) oli valgel taustal peaaegu nähtamatu; katkendjoone tooni kasutatakse ainult katkendjoonte ja passiivsete elementide jaoks.

- Tekstinupud (`.nupp-tekst`, nt „Vaata kõiki“, „+ Kutsu“, „Muuda limiiti“) on ilma allajoonimiseta; klaviatuuriga on fookus nähtav `.nupp:focus-visible` rõngaga. Ümaratel valikunuppudel (ikoonid, kontaktid) on oma `:focus-visible` rõngas.

## Disainisüsteem

Allikas: Claude Designi fail "7 Disainisusteem". Musta värvi ei ole.

**Fondid:** Manrope (tervitus, pealkirjad, summad), Figtree (akna pealkiri, põhitekst, sildid).

| Roll | Font | Suurus / reavahe |
|---|---|---|
| Tervitus | Manrope 700 | 30 / 37 |
| Pealkiri 1 | Manrope 700 | 24 / 29 |
| Pealkiri 2 | Manrope 700 | 20 / 24 |
| Summa L | Manrope 700 | 40 / 44 |
| Summa M | Manrope 700 | 28 / 32 |
| Akna pealkiri | Figtree 600 | 16 / 22 |
| Põhitekst | Figtree 400 | 15 / 22 |
| Väike | Figtree 400 | 13 / 18 |
| Silt | Figtree 600 | 12 / 16 |

**Põhivärvid:**
- Taust `#F7F7F7`, aken `#FFFFFF`
- Hall nupp `#DFE4E5 → #CFD7D8`, bänner `#DAE0E1 → #CFD7D8`, kiirtegevus `#EEF1F1 → #E1E6E7`
- Katkendjoon `#D4DBDC`, riba rada `#DDE3E4`, hele rada `#EEF1F1`, eraldusjoon `#EDEDED`, "Soovitame" silt `#F1E2E4`
- Tekst: tumedaim `#1C2F33` (ainult tekst), põhitekst `#223438`, tekstilink `#445C61`, hall tekst `#596A6C`
- Ikoonid: ikoon `#4A5F63`, passiivne `#8A9799`, kategooria ikoon `#AE7881`
- Aktsent `#B8484A`: ainult lingi hover
- Edu `#4E7F5E` (silt `#E4EDE7` / tekst `#2F5A3D`), hoiatus `#C8913A` (silt `#F3E6CF` / tekst `#8A5A1E`), viga `#A63A3A`. Alati koos ikooniga.
- Hall on ainult äpi enda elementidel, mitte eesmärkidel, inimestel ega kontodel.

**Identiteedivärvid** (eesmärgid, inimesed, kontod; antakse selles järjekorras):

| Värv | Pind | Kaardi gradient | Rea taust | Riba | Tume | Ikooni hele |
|---|---|---|---|---|---|---|
| 1 Eukalüpt | #DDE9E5 | #E7EFEC → #D1E1DB | #E9F0EE | #89A69C → #729186 | #4D6B61 | #B1C7BF |
| 2 Roosa | #F1E2E4 | #F4EAEB → #EAD7D9 | #F5ECED | #C18F97 → #AE7881 | #85535C | #D4B9BD |
| 3 Mauve | #ECE3EB | #F0EBF0 → #E4D8E2 | #F2EDF1 | #AB97A8 → #968294 | #6F5C6D | #CBBBC9 |
| 4 Sinine | #DDE8F0 | #E6EEF3 → #CFDFE9 | #E8F0F4 | #88A3B3 → #718E9F | #4C6778 | #AEC5D3 |
| 5 Lilla | #E8E4EF | #EEEBF3 → #E0D9E8 | #F0EDF4 | #A498B4 → #8F83A0 | #695D78 | #C5BCD2 |
| 6 Roheline | #E3E9DD | #EAEEE7 → #D8E0D0 | #ECF0E9 | #95A587 → #7F9070 | #5A694B | #BAC5B0 |
| 7 Kollane | #EAE6DA | #F0EDE5 → #E2DCCC | #F1EEE7 | #A99E7E → #958867 | #6E6242 | #C9C0AA |

- Koodis on iga värv klass (`.id-eukalypt` jne), mis määrab muutujad `--id-pind`, `--id-gradient`, `--id-rida`, `--id-riba`, `--id-tume`, `--id-hele` ja `--id-joon` (riba tumedam ots ühe toonina SVG joonte jaoks). Komponendid kasutavad ainult neid muutujaid.
- Klass `.id-hall` (pind #DDE3E4, tume #4A5F63, hele #C4CFD1) on ainult äpi enda elementidel, näiteks halli Taepiringi jaoks (logo, laadija, kinnitused).
- **Värvi valib kasutaja vabalt. Uus eesmärk saab vaikimisi järgmise vaba värvi.** Järjekord: eukalüpt, roosa, mauve, sinine, lilla, roheline, kollane; vaba = värv, mida ükski eesmärk veel ei kasuta (kui kõik on kasutusel, siis järjekorras järgmine). Kõik seitse värvi on alati valitavad, ka siis, kui teine eesmärk kasutab sama värvi; märkeid ega hoiatusi pole. Näidisandmetes: Lissaboni reis eukalüpt, Uus diivan roosa, Puhvrifond mauve.

**Mõõdud:**
- Akna raadius 22px, akende vahe 12px
- Põhinupp 52px kõrge, ikoonnupp ja tekstinupp 44px
- "+"-ga nupud on valged, katkendjoonega `#D4DBDC`

**Paigutus:**
- Mobiil: ujuv tabiriba all (Ülevaade, Eelarve, Planeeri, Eesmärgid, Konto), ikoonid 24px, tekst 12.5px, aktiivne punkt töötoonis ja bold. Planeeri on keskmine mull, lugemata soovituste korral väike täpp.
- Veeb (≥ 1024px): tabiriba asemel ülemine päis 96px (vasakul logo, keskel menüü, paremal "Lisa kulu"), sisu max-laius 1320px, külgvahe 40px, ruudustik 2fr / 1fr, vahe 24px. **Samad komponendid, ainult teine paigutus.**

**Ikoonid:** äpis on kahte tüüpi ikoone. Mõlemaid joonistab üks komponent `Ikoon` ja tüüp valitakse propsiga `tyyp`.

| Tüüp | Mille jaoks | Kuidas värvitakse |
|---|---|---|
| `tyyp="joon"` | kasutajaliides: menüü, tagasi, pluss, viga, seaded, nooled | ühevärviline, `stroke="currentColor"`; värv tuleb CSS-ist `color` kaudu |
| `tyyp="illustratsioon"` | sisu: eesmärgid, kategooriad, kontod | kahevärviline: tume osa `--id-tume`, hele osa `--id-hele` |

- Joonikoonid võetakse disaini ekraanidelt (näiteks tabiriba, päis), 24×24 viewBox.
- Illustratsioonid on kaustades `disain/ikoonid/` ja `disain/ikoonipakett/` (svgrepo.com, litsents README-sse). Uue ikooni teed võetakse sealt otse `ikoonid.js`-i, SVG-faile `src/` alla ei kopeerita.
- Mõlema tüübi SVG teed on failis `assets/ikoonid.js`, ikooni nimi on võti (`"tagasi"`, `"fly"` jne). Joonikoon on objektis `jooned` üks `d`-string (ringid kaartena), illustratsioon on objektis `illustratsioonid` kujul `{ tume, hele }`.
- Illustratsiooni SVG-failis on `class="duotone_een"` tume osa ja `class="duotone_twee"` hele osa.
- Kasutamine: `<Ikoon nimi="viga" suurus={16} />`, `<span className="id-roosa"><Ikoon tyyp="illustratsioon" nimi="home" suurus={48} /></span>`.
- Kuni `Ikoon` komponenti pole, on joonikoonid otse JSX-is (TabRiba, Pais, Nupp, Sisendi veateade). Kui `Ikoon` valmib, vahetatakse need selle vastu.

## Komponendid

Ehitusjärjekord: etapp 1 → 2 → 3. Olekud ja variandid on komponendi propsid, mitte eraldi failid.

| Komponent | Mida teeb | Kus kasutatakse | Etapp |
|---|---|---|---|
| `Aken` | valge sisuplokk: pealkiri (valikuline `alapealkiri`), parem tegevus, valikuline kaarjas sakk | kõikjal | 1 |
| `FookusAken` | esiletõstetud hall aken bänneri gradiendiga (max 1 ekraanil), valikuline silt, taustal RingiMuster (variant "fookus", disaini 1d järgi). **Eraldi komponent, Bannerit ei sisalda.** Summa rida disaini 1d järgi: `.fookus-rida` (`.fookus-silt` + `.summa-l`, paremal `.fookus-protsent` või `.fookus-parem`), `<Edenemisriba variant="valge" vahepunktid />`, all `.fookus-vaike` vahepunkti tekstiga (`vahepunkt()` failist `arvutused/eesmargid.js`) | onboardingu kokkuvõte, planeerija tulemus | 1 |
| `Nupp` | variandid: põhi, teisene, tekst, ikoon, lisa (+); `keelatud` → `disabled`, hall tekst ja ikoon. Tulekul-olek: tekst + `<span className="silt-tulekul">` (10px pill, disain 3a) | kõikjal | 1 |
| `Sisend` | väli koos label'i, € lõpuga ja veateatega; valikuline `ikoon` välja ees (nt `ymbrik`) | vormid, paneelid | 1 |
| `Lulitus` | segmenteeritud valik (Kulud/Tulud, Kõik/Minu/Ühised, Isiklik/Ühine) | eelarve, eesmärgid, paneelid | 1 |
| `Pais` | tagasi, pealkiri, parem ikoonnupp | alamlehed | 1 |
| `TabRiba` | mobiili alumine menüü | kõik sisselogitud lehed | 1 |
| `VeebiPais` | veebi ülemine menüü | kõik sisselogitud lehed ≥ 1024px | 1 |
| `Ikoon` | kahevärviline SVG identiteedivärviga | kõikjal | 1 |
| `Edenemisriba` | rada ja täide, protsent, identiteedivärv. Propsid: `protsent` (piiratakse 0–100), `hele`, `variant="valge"` (fookusaknas), `variant="tume"` (Ülevaate eesmärgid: rada `--id-rida`, täide `--id-tume`), `hoiatus`, `vahepunktid` (täpid 25/50/75%) | kategooriad, eesmärgid, bänner | 1 |
| `Banner` | **ainult visuaal, bänneril ei ole teksti, summasid ega riba.** Taustal kasutaja pilt (prop `asetus` = pildi asukoht, nt "center 58%") või pildita eesmärgil identiteedivärvi gradient ja RingiMuster. Propsid: `pilt`, `asetus`, `varv`, `seeme`. 180px kõrge, veebis 320px. **Banner ja FookusAken on eraldi komponendid:** kumbki ei sisalda teist, lehel pannakse need lihtsalt järjest (Banner, selle all FookusAken summadega). Brändi motiiv on ring, kaart pole | ülevaade, eesmärgi detail, kutse | 1 |
| `RingiMuster` | dekoratiivne ringide SVG muster, värvid `--id-...` muutujatest. `variant="fookus"`: täpselt disaini 1d järgi, SVG 280×260 (right: -120px, top: 10px, pool jääb aknast välja): 2 valget ringi, 1 ring ja punktiirjoon `--soovitame` värvis; seeme nihutab ainult ±3, sisu on mustri kohal (z-index 1). `variant="banner"`: 10 ringi ja 2 punktiirjoont üle kogu bänneri, `preserveAspectRatio="xMidYMid slice"`. Prop `seeme` (nt eesmärgi id) annab igale eesmärgile oma mustri, sama seeme alati sama mustri | Banner (pildita), FookusAken | 1 |
| `Taepiring` | brändi olekuring: keskel kera, ümber täpiring, nurgas valikuline märk. Variante pole, olukorrad on propside kombinatsioonid. Propsid: `suurus`; `ikoon` (Ikooni nimi, illustratsioon või joonikoon, võib puududa); `varv` ("hall" või identiteedivärv, kera ja tumedad täpid tulevad `--id-...` muutujatest); `ring`: "puudub" (ainult kera), "oota" (3/8 täppe tumedad), "motleb" (täpp käib ringiratast, `prefers-reduced-motion` korral paigal), "protsent" (tumedaid `taidetud` 0–1 järgi, ülevalt päripäeva), "tais" (kõik tumedad); `marge` (ikoon nurgas, nt "linnuke"). Alla 64px: 16 täppi, suurem: 40 täppi. **Vaikimisi = logo:** `<Taepiring />` (36px, hall, protsent 2/3, ikoonita). Assistendi tunnus = logo väiksemas suuruses (`<Taepiring suurus={16} />`). Näited: tühi olek `ikoon="buy" ring="oota"`, meil saadetud `ikoon="ymbrik" ring="puudub"`, plaan kinnitatud `ikoon="linnuke" ring="tais"`, suunamine `varv="roosa" ikoon="home" ring="protsent" taidetud={.58}`, liitumine `varv="eukalypt" ikoon="fly" ring="puudub" marge="linnuke"`, assistendi laadija `ikoon="chat" ring="motleb"` (hall, kera sees vestlusmullid kaustast disain/ikoonipakett) | logo, laadijad, kinnitused, tühjad olekud, assistent | 1 |
| `KategooriaRuut` | kategooria väike aken (Eelarve) või `variant="rida"` (Ülevaade 1a: ikoon, nimi ja summa ühel real, riba all, üle limiidi hoiatusrida) (link `/eelarve/:kategooria`): ümar ikoon, nimi, "210 € / 350 €" ja riba. Summa rida "190 € / 150 €" on alati. Üle limiidi lisaks: oranž hoiatusmull paremal üleval, summa kõrval hoiatussilt ikooniga "40 € üle plaani" (kui ruumi pole, murdub summa alla) (`--hoiatus-silt` / `--hoiatus-tekst`; kitsas ruudus `@container` abil lühike "+40 €") ja täis oranž riba (`<Edenemisriba hoiatus />`). Ei arvuta ise: propsid `id`, `ikoon`, `nimi`, `kulutatud`, `limiit`, `protsent`, `ule` tulevad lehelt (`arvutused/eelarve.js`: `periood()`, `kulutatudKategoorias()`, `ulePlaani()`; `yldine.js`: `protsent()`) | ülevaade, eelarve | 1 |
| `NimekirjaRida` | rida: vasakul 44px ümar ikoon (kategooria toon), keskel `nimi` ja `alltekst`, paremal `summa` (`tyyp="tulu"` → "+" ja edu toon, alati sentidega), `children` (nt silt summa all) ja/või `nool`. `to` → kogu rida on Link, `onClick` → nupp; rida vähemalt 60px kõrge | tehingud, püsikulud, tulud, seaded | 1 |
| `EesmargiKaart` | eesmärgi kaart disaini 2i järgi; `variant="rida"` (Ülevaade 1a): 44px ikoon eesmärgi värvis, nimi ja protsendi pill, tume riba, kokkuvõte. Kaart (kogu kaart on klikitav: noolelink laiendatakse CSS `::after` abil üle kaardi, „+“ nupp on selle kohal eraldi, nupp pole lingi sees): üleval 140px Banner (pilt või muster), ikoon 48px ruudus, nimi, tähtaeg (isiklik "Tähtaeg juuni 2027", ühine liikmete mullid + "1. mai 2027", tähtajata "Ilma tähtajata"), protsent `--id-tume` värvis, hele Edenemisriba, kokkuvõte "1 560 € / 3 000 € · ühine · veidi maas" (staatus tekstina, tähtajata eesmärgil staatust pole). Kaardi kokkuvõtte real paremal kaks 32px ümarat nuppu 44px puutealaga: „+“ avab kaardi enda AlumineLehes `EesmargiPopup`i, nool on Link `/eesmargid/:id`; ekraanilugejale „Kanna eesmärki Lissaboni reis“ / „Vaata eesmärki Lissaboni reis“. Rida ilma `kanna` propsita (Ülevaate eesmärkide aken): kogu rida on Link detailile, nuppe pole. Rida `kanna` funktsiooniga (Ülevaate kandmise paneeli nimekiri): „+“ ja kogu rida kutsuvad `kanna` (sama paneel vahetub `EesmargiPopup`iks; „+“ laiendatakse `::after` abil üle rea), nool on selle peal eraldi ja viib detailile. Peatatud eesmärk (`peatatudKuni`, R7): hall riba, protsent ja pill, kaardil Silt pausi ikooniga „Peatatud kuni 23.12.2026“, kokkuvõttes „peatatud“. Ei arvuta ise: `protsent`, `staatus` ja `peatatudKuni` (ainult kehtiv peatus, `onPeatatud()`) tulevad lehelt | eesmärkide nimekiri, Ülevaade, kandmise paneeli nimekiri | 1 |
| `AlumineLeht` | alt avanev paneel (brauseri `<dialog>`, `showModal()`): tume taust, tõmbesang, pealkiri, sulgemisnupp, sisu `children` kaudu. Propsid `avatud`, `sulge`, `pealkiri`, valikuline `tagasi` (funktsioon → pealkirja ees tagasi-nupp, nt nimekirjast valitud eesmärgilt nimekirja), `keskel` (väike valge aken ekraani keskel ka mobiilis, ilma sanga ja päiseta, päis tuleb sisuga; `pealkiri` on siis ainult ekraanilugejale, nt „Kas palk laekus?“ 3c). Sulgub tausta klõpsu, Escape ja nupuga; fookus paneelile ja sulgemisel tagasi; avatud ajal lehte ei saa kerida. Võib avaneda teise AlumineLehe peal (nt kalender tehingu paneelis): Escape sulgeb ainult pealmise, lehe kerimine tuleb tagasi, kui ükski pole avatud. Veebis 560px dialoog keskel | tehing, kandmine, lisamised, menüüd | 1 |
| `Sammunaidik` | mitmes samm käib: `variant="loigud"` (onboarding, iga samm üks 6px lõik, läbitud ja praegune tumedad) või `variant="riba"` (planeerija, pidev riba; tekst „Küsimus 2/5“ on lehe Paisi pealkiri). Propsid `samm`, `kokku`. Ekraanilugejale „Samm 2 / 4“ | onboarding, planeerija küsimused | 1 |
| `ValikKaart` | valitavad kaardid (rühm): `variant="ruut"` (onboarding 2e: identiteedivärviga ruudud 2 veerus, ikoon kastis, valitud = tume ääris ja linnukesega mull) või `variant="rida"` (planeerija: ühe valiku korral eraldi valged read raadionupuga, `mitu` korral read ühes aknas ruutlinnukestega) või `variant="mull"` (tehingu kategooria 2h: kõrvale keritav rida 48px valgeid ümaraid nuppe, silt all, valitud = tume rõngas ja paksem silt) või `variant="kiip"` (tulu sagedus 3b: 34px hallid tekstikiibid reas, murduvad, puuteala 44px, valitud = hall segment). Propsid `nimi`, `silt`, `valikud` [{ vaartus, silt, alltekst, ikoon, varv, lukus }], `valitud` (väärtus või massiiv), `muuda`, `mitu`. Lukus valikud eraldi hallis plokis „Kaitstud, neid ei puutu“. Sees peidetud päris raadionupud/linnukesed (klaviatuur, ekraanilugeja). `children` lisatakse valikute ruudustiku lõppu (onboardingu „Lisa“ ruut `.valik-lisa`) | onboardingu eesmärk, planeerija, tehingu lisamine, tuluallika sagedus | 1 |
| `TuhiOlek` | tühja oleku valge aken (disain 2j): keskel 180px Taepiring (hall, `ikoon`, ring "oota"), pealkiri (Manrope 24), hall tekst, valikuline `children` (kiirvalikud); akna all lisa-nupp (`nupp`, `to` või `onClick`) | tühi ülevaade, tühjad eesmärgid | 1 |
| `Teade` | lühike kinnitusteade ekraani allosas (mobiilis TabRiba ja Planeeri mulli kohal, veebis all keskel): valge aken, roheline linnukesega ring, tekst, valikuline hall „Võta tagasi“ nupp; kaob 5 s pärast; `role="status"`, `aria-live="polite"`. Kutsutakse igalt lehelt: `const { naitaTeadet } = useContext(TeadeContext); naitaTeadet(tekst, tagasiFunktsioon)` | pärast salvestamist | 1 |
| `Kiirtegevused` | rida ümaraid kiirtegevusi (52px, veebis 56px aknas pealkirjaga): `tegevused` [{ silt, ikoon, to, onClick }] | Ülevaade | 1 |
| `Silt` | väike märgis, `variant`: "tulekul" (10px hall pill, nupu või rea tekstis), "soovitus" (assistendi kaardi päises, 22px), "soovitame" (roosa, planeerija variant), "edu" (roheline, nt „Laekunud 10.09“ linnukesega), "hoiatus" (`--hoiatus-silt` / `--hoiatus-tekst`, nt „Ootel“ kella ikooniga), "hall" (nt „Oodatud“, „Kord aastas“); valikuline `ikoon` (12px). Klass on `silt-` + variant | Tulud, Konto, eesmärgid, planeerija, sisselogimine, alustamine, SoovitusKaart | 2 |
| `LiikmeMull` | 24px mull liikme esitähega tema `--id-pind` värvil, valge ääris; mitu järjest `.liikmed` sees kattuvad 6px | ühised eesmärgid, kutsumine, eesmärgi lehe sildirida (nuppudena: avavad liikme andmete akna) | 1 |
| `KontaktiValik` | kontaktide valik (disain 2w), AlumineLehe sisse ainult avatud ajal: valge otsinguväli (nimi või number), valitud kiibid (×), „Sinu kontaktid äpis“ (44px pilt kontakti värvis, nimi, number, paremal valikuring või Silt „Liige“ / „Kutsutud“ lukus), SMS info, nupp „Saada kutse (2)“ (vormis „Vali (2)“ / „Valmis“). Propsid `liikmed` (eesnimed), `kutsutud` (nimed), `algus` (valitud nimed), `vorm`, `kinnita(kontaktid)` | KutsuPaneel, eesmärgi vorm | 2 |
| `KutsuPaneel` | kutsumise AlumineLeht (disain 2l): „Jaga linki“ (lingi väli, roosa kopeerimise nupp `navigator.clipboard.writeText` → Teade „Link kopeeritud.“, hall kontaktide nupp → sama paneel vahetub `KontaktiValik`uks pealkirjaga „Kutsu äpist“ ja tagasi-nupuga), „Või saada e-postiga“ (`Sisend` ümbrikuga, kontroll: tühi, kuju, juba kutsutud), silmaga selgitus, „Saada kutse“. Kutse → `kutsutud` + Teade „Kutse saadetud: Liis ja Marko.“ + „Võta tagasi“. Propsid `avatud`, `sulge`, `eesmark` | eesmärgi leht | 2 |
| `KinnitusDialoog` | kinnitus enne pöördumatut tegevust (disain 4a, 3z): `AlumineLeht keskel` (brauseri `<dialog>`), hall aken 28px raadiusega, keskel pealkiri (Figtree 19) ja hall tekst, all põhinupp (`kinnitaSilt`, `kinnita`) ja valge „Tühista“ (`sulge`, ka Escape ja taust). Prop `hoiatus` = oranž hüüumärgiga ring pealkirja kohal (pöördumatu tegevus, nt kustutamine; disainis seda pole, prompti järgi). Propsid `avatud`, `sulge`, `pealkiri`, `tekst`, `kinnitaSilt`, `kinnita`, `hoiatus` | logi välja (Konto), kustuta eesmärk/konto | 2 |
| `HoiatusTeade` | pehme hoiatus (ainult fakt, disain 1c): 40px oranž ring hüüumärgiga, tekst kõrval `children` kaudu ("Väljas söömine läks plaanist üle 40 € võrra."). Lehel valge `Aken` sees | eelarve, kategooria detail | 1 |
| `LisaTehing` | tehingu lisamise paneel (disain 2h, `AlumineLeht` „Uus tehing“): summa suurel valgel kaardil, `Lulitus` Kulu/Tulu (kasutaja otsus, disainis pole), kulul kategooriad, tulul tuluallikad + „Muu tulu“ (mõlemad `ValikKaart variant="mull"`), valge aken ridadega Konto (`<select>`, vaikimisi põhikonto), Kuupäev (nupp: „Täna“ või pp.kk.aaaa ja nool, avab teises AlumineLehes `Kalender`i; vaikimisi `tana`, olekus), Märge; põhinupp „Kinnita“. Väljad `useRef`, tüüp, kategooria ja tuluallikas olekus (sulgemisel algseisu). Kontroll: summa pole tühi ega ≤ 0 (`loeSumma()`), kulul kategooria valitud; veateade välja all. Salvestab `lisaTehing()` kaudu (tulu: `kategooria: null`, `tuluallikas` või muu tulul `null`; ette arvestamata või muu tulu `suunatud: false`), sulgub ja näitab Teadet „Kulu lisatud.“ / „Tulu lisatud.“ + „Võta tagasi“ (`kustutaTehing(id)`). Propsid `avatud`, `sulge`, `algKategooria` (eelvalitud kategooria; lehel anda ka `key={kategooria.id}`, et vahetuks), `algTyyp` („kulu“ vaikimisi, „tulu“ Ülevaate kiirtegevusest „Lisa tulu“) | Ülevaade, VeebiPais, kategooria detail | 1 |
| `EesmargiPopup` | eesmärgile kandmise sisu (disain 3e), pannakse `AlumineLeht` „Kanna eesmärki“ sisse ainult avatud ajal (`{avatud && <EesmargiPopup … />}`, siis on väljad iga kord algseisus): eesmärgi rida (ikoon eesmärgi värvis, nimi, „Ühine · 960 € / 2 400 €“), valges aknas Summa (suur hall väli, vaikimisi soovitus) ja kiirvalikud (soovitus `soovitatudKanne()`, 100 €, 200 €), „Kust“ konto (värvitäpp, nimi, jääk, nool; nähtamatu `<select>` katab kogu rea, seega on kogu rida klikitav), ühisel eesmärgil märkus „Kanne läheb sinu panuseks.“; eelvaade eesmärgi värvis „Pärast kannet 43% · 1 020 € / 2 400 €“ (`parastKannet()`); põhinupp „Kanna 60 €“. Kontroll: summa pole tühi ega ≤ 0 ja ei ületa konto jääki. Ülempiir: puuduolev summa (`puudu()`); suurem summa (kirjutatud või kiirvalik) muudetakse kohe selleks ja lahtri alla tuleb teade „Eesmärgini on puudu 300 €. Summa muudeti 300 €-ks.“ Salvestab Provideri `kanna(eesmarkId, kontoId, summa)` kaudu (kogutud, kasutaja panus, konto jääk), paneel sulgub, Teade „60 € kanti eesmärgile Lissaboni reis.“ + „Võta tagasi“ (`kanna(..., -summa)`). Propsid `eesmarkId`, `sulge`, `valja`, `algSumma` (algne summa kuumakse aknast; üle puuduoleva → puuduolev + teade). `valja` = väljakanne (E7b, AlumineLeht „Võta raha välja“): summa vaikimisi tühi, kiirvalikud „kõik“ (`maxValjakanne()`), 100 €, 200 € (kui väiksemad), konto „Kuhu“, eelvaade „Pärast väljakannet“ (`parastValjakannet()`), kontroll: ei ületa kogutud summat / oma panust. Isiklik: `kanna(..., -summa)`, Teade „1 560 € kanti kontole Palgakonto.“ + „Võta tagasi“. Ühine teiste liikmetega (`vajabNousolekut()`): märkus „Saad välja võtta ainult oma panuse…“, nupp „Saada taotlus“, `taotleValjakannet()`, Teade + „Võta tagasi“ (tühistab) | eesmärgi detail, EesmargiKaart, Ülevaate kiirtegevus | 1 |
| `PysikuluVorm` | püsikulu lisamise ja muutmise vorm (disain 3k, 3i), AlumineLehe sisse ainult avatud ajal: valges aknas Nimi, Ikoon (38px ümarad nupud: `kviitung` (arve, vaikimisi) ja püsikulude ikoonid `yyr`, `kommunaalid`, `telefon`, `tellimused`, `liising`, `kindlustus` disainist 2d; valitul `inset 0 0 0 1.5px var(--ikoon)`), Summa (€) ja Maksepäev (`<select>` 1.–28. kuupäev, oma nool; maksepäevata „Vali päev“), „Lisa püsikulu“ / „Salvesta“, muutmisel punane tekstinupp „Kustuta püsikulu“. Kontroll: nimi, summa > 0, maksepäev. Propsid `pysikulu` (muudetav), `salvesta({ nimi, ikoon, summa, maksepaev })`, `kustuta` | püsikulude leht, onboardingu samm 2 | 2 |
| `PysikuludNimekiri` | püsikulude nimekiri (NimekirjaRida: ikoon, nimi, „1. kuupäeval“, summa, nool → muutmine) ja „+ Lisa püsikulu“; lisamine, muutmine ja kustutamine samas AlumineLehes (`PysikuluVorm`), Teated + „Võta tagasi“. Prop `pealkiri` = Eelarve lehel päis pealkirja ja katkendjoonega pilliga (nagu kategooriatel), ilma = lisa-nupp nimekirja all | Püsikulud (`/pysikulud`), Eelarve (kategooriate all) | 2 |
| `LisaTuluallikas` | tuluallika vorm (disain 3b; prop `allikas` = muutmine: väljad täidetud, salvestab `muudaTuluallikat()` kaudu, tehingut ei lisa, Teade „Tuluallikas muudetud.“), pannakse `AlumineLeht` „Uus tuluallikas“ sisse ainult avatud ajal: valges aknas Nimi, Tüüp (`Lulitus` Püsiv/Ebaregulaarne hallil rööpal), Summa (neto) + „Sisesta summa, mis jõuab kontole.“, Sagedus (`ValikKaart variant="kiip"`: Igakuine, Iga 2 nädala tagant, Kord aastas, Ühekordne), Laekumise kuupäev (`KuupaevaSisend`, vaikimisi täna; vale kuupäev → viga) ja Konto kõrvuti, hall plokk „Arvesta eelarves ette“ + `Luliti` (püsival vaikimisi sees ja igakuine, ebaregulaarsel väljas ja ühekordne); põhinupp „Salvesta“. Kontroll: nimi pole tühi, summa > 0. Salvestab Provideri `lisaTuluallikas()` kaudu (kuupäev ≤ täna → ka tulu tehing), Teade „Tuluallikas lisatud.“. Prop `sulge` | Tulud, Eelarve „Tulud ja palgapäev“ | 2 |
| `PalgapaevaValik` | palgapäeva valik: kõrvale keritav rida päevadest 1–28, valitud roosal (`--soovitame`); rea otstes noolenupud (kerivad umbes rea laiuse, rea alguses/lõpus vastav nool keelatud, puutega saab ka libistada), avamisel keritakse valitud päev nähtavale (`requestAnimationFrame`, et töötaks ka AlumineLehes). Propsid `valitud`, `muuda(paev)`, `silt` | onboardingu samm 1, Eelarve „Tulud ja palgapäev“ | 2 |
| `PildiNupp` | nupp pildi valimiseks arvutist (`<label>` + peidetud `<input type="file">`): FileReader loeb faili, canvas vähendab kuni 1200px laiuseks JPEG-iks (kvaliteet 0,8), `muuda(dataUrl)`. Propsid `muuda`, `silt` (ekraanilugejale), `klass`, `children` (nupu sisu). Valge 36px pill | eesmärgi vorm, eesmärgi lehe bänneri pliiats | 2 |
| `KuupaevaSisend` | kuupäeva väli kujul pp.kk.aaaa (en pp/kk/aaaa) sõltumata brauseri keelest: tekstiväli (`inputMode="numeric"`, kohatäide ja ekraanilugejale vihje `aria-describedby`), väljalt lahkudes ühtlane kuju, paremal kalendrinupp (`aria-label` „Ava kalender“) avab AlumineLehes (pealkiri = `silt`) `Kalender`i välja kuupäevaga; päeva valimine kirjutab väljale ja sulgeb paneeli. `muuda(uus)`: `"aaaa-kk-pp"`, `""` või `"vale"` (viga näidatakse salvestamisel). Propsid `silt`, `vaartus`, `muuda`, `viga` | eesmärgi vorm, tuluallika vorm | 2 |
| `Kalender` | oma kuukalender (T2, asendab brauseri kuupäevavalija): päises nooled (eelmine/järgmine kuu) ja kuu nimi (`toLocaleDateString`, suur algustäht), nädalapäevade tähed esmaspäevast (E T K N R L P), päevad 7 veerus hallide ümarate nuppudena (`--kiirtegevus`, max 44px). `.id-roosa`: hover ja valitud `--id-hele` (valitud paksus kirjas), tänane (`tana` Providerist, `aria-current="date"`) paksus kirjas. Ilma valitud kuupäevata avaneb tänane kuu. Propsid `valitud` (`"aaaa-kk-pp"` või `""`), `vali(iso)` | KuupaevaSisend (eesmärgi tähtaeg, tuluallika laekumine), LisaTehing (kuupäev), /naidised | 2 |
| `KutsutuVorm` | kutsutu lisamine eesmärgi vormis (2k „+“): Nimi, E-post (ümbrikuga), „Lisa“, all tekstinupp „Vali kontaktidest“ (sama paneel vahetub `KontaktiValik`uks). Kontroll: nimi, e-post tühi/kuju, sama e-post juba kutsutud. Propsid `kutsutud`, `lisa({ nimi, epost })`, `kontaktidest` | eesmärgi vorm | 2 |
| `KategooriaVorm` | kategooria lisamine ja muutmine (disain 3u), AlumineLehe sisse ainult avatud ajal: Nimi, Ikoon (52px ringid, näha üks rida (CSS: kinnises olekus ülejäänud read peidus, muudetava kategooria ikoon esimesena), rea lõpus katkendjoonega „+“ näitab kõiki 21 (ilma „muu“ kolme täpita; lisaks Lucide stiilis aed, remont, majapidamine, tehnika, moobel, haridus, tervis, lemmikloomad, sport, kingitus), valimata kahvatumad, valitul `inset 0 0 0 1.5px var(--ikoon)`), Limiit perioodis; eelvaade „Kasutamata raha muutub 165 € → 115 €“ (`kasutamataRaha()` + `limiidiMoju()`), kui limiidid kokku läheksid üle vaba raha, pehme hoiatus (hoiatuse toonides, salvestada saab). `ainultLimiit` = ainult „Uus limiit“ + eelvaade („Muuda limiiti“). Propsid `kategooria`, `ainultLimiit`, `salvesta({ nimi, ikoon, limiit })`. Klassid `kategooriavorm-*` (mitte `kategooria-ikoon`, see on KategooriaRuudul) | Kategooriad, Eelarve, kategooria detail, Planeeri „Muudan ise“ | 2 |
| `VestluseSonum` | üks vestluse sõnum (disain 4i–4l): `sonum.kes` "kasutaja" (mull paremal) või "planeerija" (logo, vastus või tervitus, `olek` "motleb" / "viga" + „Proovi uuesti“ / "internetita"), kiirvastused (`vali`), `children` = kaart. Propsid `sonum`, `vali`, `proovi`, `children` | Vestlus, /naidised „Planeerija vestlus“ | 3 |
| `soovitus.js` (abifail) | soovituse tekstid ühes kohas: `soovituseTekst()` (tekst tõlkest), `kinnituseTeade()` (teade pärast `rakendaSoovitus()`), `eelvaateRead()` (vestluse eelvaate read R1, R3, R4, R7, R8) | Planeeri, Vestlus | 3 |
| `PlaneerijaSoovitusKast` | soovitus oma tabis: `Aken`, üleval helehall `Silt` „Soovitus“, `HoiatusTeade` (kollane hüüumärk) soovituse tekstiga (`soovituseTekst()`), all `VihjeRida` „Planeerijal on ettepanek →“ (`vestlusesse`) → `/planeeri/vestlus` (`state: { soovitus: id }`, Planeerija jätkab teemaga) või AI väljas `/planeeri#soovitus-id`. Prop `soovitus` (aktiivne soovitus) | Eelarve ja kategooria (R1, R2), eesmärgid ja eesmärk (R3, R7) | 3 |
| `plaan.js` (abifail) | `plaaniNimi()` ja `plaaniKirjeldus()` (plaanide ajalugu, vestluse koondnumbrid serverile) | Plaanid, Vestlus | 3 |
| `VihjeRida` | link (disain B): väike logo (`<Taepiring suurus={20} />`) ja „Planeerijal on ettepanek →“ (Ülevaates vihjerida pole, E9b), 44px kõrge. Prop `soovitus` = soovituse id (nt "r1-valjas_soomine") → `/planeeri#soovitus-r1-valjas_soomine` (Planeeri kerib selle kaardi ekraani keskele), ilma selleta `/planeeri`. Lehel näidatakse ainult siis, kui see soovitus on Provideri `aktiivsedSoovitused` hulgas ja selle fakt on samal lehel (üle limiidi, „veidi maas“, suunamata tulu); kinnitatud või peidetud soovituse vihje kaob ise. Kus: ainult Tulud suunamata lisatulu akna all (R4); teistes tabides on soovitus `PlaneerijaSoovitusKast`ina | tulud | 2 |
| `SoovitusKaart` | assistendi kaart (disain 7 Assistent 1–9), valge aken: päises 28px logo ja `Silt` „Soovitus“, tekst (15px), „Miks?“ nupp noolega (avab halli põhjenduse kasti, `aria-expanded`), all 44px nupud (`pohi` hall gradient, `teine` hele hall). Prop `olek`: "soovitus" (vaikimisi; `algMiksAvatud` = põhjendus kohe lahti), "motleb" (36px laadija + „Mõtlen…“), "eelvaade" (pealkiri „Eelvaade“, tabel kategooria / praegu / uus / vahe `read` [{ nimi, praegu, uus }] järgi, `kokkuvote`), "kinnitatud" (silt + tekst + „Võta tagasi“), "tagasi_voetud", "vahe_andmeid", "viga" (+ „Muudan ise“), "positiivne" (sulgemisnupp, `sulge`). R8 ostu kaart: `seis` ({ variant, ikoon, tekst } Sildina üleval: Jõuad / Jõuad, kui … / Ei jõua) ja `summad` ([{ silt, summa, paks }] read silt vasakul, summa paremal; `kokkuvote` nende all). Prop `paiseta` = logo ja „Soovitus“ silti pole (Planeeri lehel, kus aken ise on „Planeerija soovitab“). Teised propsid `id` (ankur, nt "soovitus-r1"), `tekst`, `miks`, `pohi` / `teine` ({ silt, onClick }). Ei arvuta ise: tekstid ja numbrid tulevad `arvutused/assistent.js`-ist (E4) | Planeeri, vestlus | 2 |
| `Luliti` | sees/väljas lüliti 50×30 (`<button role="switch" aria-checked>`): sees hall gradient ja nupp paremal, väljas hele. Propsid `sees`, `muuda(uus)`, `silt` (ekraanilugejale, nt püsikulu nimi) | onboarding (püsikulud), seaded | 1 |
| `KontoPakk` | virnastatud kontokaardid (kinnine/avatud) | Konto → kontod | 3 |

## Lehed

| Leht | Route | Sisaldab (olekud) | Etapp |
|---|---|---|---|
| Sisselogimine | `/sisselogimine` | disain 2a: mobiilis üleval pilt (`sisselogimine-taust.png`, hajub alt), valges aknas pealkiri, Sisend E-post (eeltäidetud `kasutaja.epost`) ja Parool (silma nupp näitab/peidab), „Unustasid parooli?“, põhinupp „Logi sisse“, all „Pole veel kontot? Loo konto“; veebis kaks poolt (vasakul pilt, paremal vorm ilma aknata). Kontroll: e-post pole tühi ja on õige kujuga, parool pole tühi (vead Sisendi all). „Unustasid parooli?“ keelatud + „Tulekul“ (etapp 3), „Loo konto“ viib `/registreerimine`. Edukalt: `logiSisse()` (Kertu andmed) → Ülevaade. Menüüd pole | 1 |
| Registreerimine | `/registreerimine` | disain 3f: mobiilis tagasi-nupp, „Loo konto“ + tekst, valges aknas Nimi, E-post, Parool (silm, nõuded „Vähemalt 8 tähemärki“ / „Vähemalt üks number“), nõustumise linnuke, „Loo konto“ ja „Mul on juba konto“ (→ sisselogimine); veebis vasakul pilt. Kontroll: nimi, e-post (tühi/kuju), parool (tühi, ≥ 8 märki ja number), nõustumine. Edukalt: `looKonto()` → `/alustamine/1` | 1 |
| Alustamine | `/alustamine/1`–`/alustamine/4` (`/alustamine` → `/1`) | iga samm on oma aadress ja otse avatav (Edasi/tagasi vahetavad aadressi, olek säilib); puuduvate andmete korral näidisväärtused (sissetulek 2100, palgapäev 10, Kertu püsikulud). Disain 2b–2f, 3i: päises tagasi + Sammunaidik + „1/4“; 1) netosissetulek (suur Sisend, tühi/0 → viga 2c) ja palgapäev (kõrvale keritavad päevad 1–28), „Miks palgapäev loeb?“; 2) püsikulud (Luliti, muudetav summa pliiatsiga, väljas = katkendjoon „— €“), „Lisa oma püsikulu“ (AlumineLeht 3i: Nimi, Summa, Maksepäev), all „Püsikulud kokku“ + Edasi; 3) ValikKaart Reis/Kodu/Auto + keelatud „Lisa“ ruut („Tulekul“), valitud eesmärgi sihtsumma (vaikesumma, muudetav), „Jätan vahele“; 4) FookusAken vaba raha (sissetulek, −püsikulud), „Soovitatud jaotus“ (`jaotaLimiidid()`), „Eesmärkidele jääb 325 €“ + esimene eesmärk, „Alustame“ → Provideri `alusta()` ja Ülevaade. Veebis vasakul pilt nagu sisselogimisel | 1 |
| Ülevaade | `/` | tühi olek, privaatsusrežiim. Ilma püsikuludeta (1b, ka `/?olek=tyhi`): „Sel perioodil“ aknas „Palgapäev on 10. kuupäeval. Lisa püsikulud, siis arvutame sinu vaba raha.“ + tekstinupp „Lisa püsikulud“ → `/pysikulud` (vaba raha ja kategooriaid pole) | 1 |
| Näidised | `/naidised` | kõikide komponentide näited, plokk „Planeerija vestlus“ (tervitus, 300 € küsimus ja R8 vastus kaardiga, mõtleb, viga, internetita; ilma serverita, Kinnita näitab ainult teadet), nupp „Taasta näidisandmed“, „Laadi R7 stsenaarium“ (Puhvrifond 50 €, Toit 445 €) ja peatatud eesmärgi kaardi eelvaade, sisse logituna „Logi välja“, „Demo navigatsioon“ (lingid kõigile lehtedele ja olekutele, sh `?olek=tyhi`) (menüüs linki pole) | 1 |
| Eelarve | `/eelarve`, `/eelarve?vaade=tulud` | Kulud; tehingu lisamise paneel. Päise „…“ avab menüü (AlumineLeht, `eesmargi-menyy` stiilis): „Halda kategooriaid“ → `/kategooriad`, „Tulud ja palgapäev“ → AlumineLeht (T6): Aken „Palgapäev“ (`PalgapaevaValik`, muutub kohe `muudaPalgapaeva()`: periood kõikjal, Teade + „Võta tagasi“; all „Sinu periood on …“), Aken „Tuluallikad“ (read: nimi, summa · sagedus, nool → samas aknas `LisaTuluallikas allikas` „Muuda tuluallikat“, tagasi-nupp) ja päises „+ Lisa tulu“ (uus tuluallikas). Kategooriate päises väike katkendjoonega pill „+ Lisa kategooria“ (disain 1c) → `KategooriaVorm`. Lulitus Kulud/Tulud on aadressis (`?vaade=tulud`), Tulude vaade failis `Tulud.jsx` (vt Tulud) „Viimased 7 päeva“ ↗ → `/tehingud`. Üle plaani kategooriad: iga kategooria oma aknas (HoiatusTeade + R1 vihjerida). Kategooriate all „Püsikulud“ (`PysikuludNimekiri pealkiri`: päises „+ Lisa püsikulu“ pill, read avavad muutmise). | 1 |
| Kategooria | `/eelarve/:kategooria` | disain 2g: päises „+“ (avab LisaTehingu eelvalitud kategooriaga, disainis on seal kolm punkti), kokkuvõte (periood, limiit, kulutatud, paks riba, üle plaani: oranž riba + märk limiidi kohal + skaala), HoiatusTeade, „Tehingud · 8 tehingut“, päevade aknad. Vale aadress: TuhiOlek + „Tagasi eelarvesse“ Kokkuvõtte päises tekstinupp „Muuda limiiti“ (pliiatsiga) → AlumineLeht `KategooriaVorm ainultLimiit`; sama paneel avaneb Planeeri R1 eelvaate „Muudan ise“ nupust. | 1 |
| Tehingud | `/tehingud` | `eelarve/Tehingud.jsx` (T5, disaini pole): Pais „Kulud“, kõik kulud päevade kaupa nagu kategooria lehel (iga päev oma aknas: päeva nimi ja selle päeva kulud kokku, NimekirjaRida: kategooria ikoon, märge, kategooria, summa), uuemad ees; alguses 10 tehingut, „Vaata veel“ lisab 10 (`kuludPaevaKaupa()`). Menüüs aktiivne Eelarve (`alamlehed`) | 2 |
| Eesmärgid | `/eesmargid` | disain 2i: Pais (paremal „+“ ikoonnupp `aria-label` „Uus eesmärk“ → `/eesmargid/uus`), Lulitus Kõik/Minu/Ühised (Minu = liitunud liikmeid pole, ka ootel kutsetega; Ühised = `onYhine()`), kaardil ootel kutsete korral Silt „2 kutset ootel“ (`kutseid` prop), EesmargiKaardid (link detailile), tühja filtri korral TuhiOlek (`buy`, ring "oota"), all „Uus eesmärk“ ainult mobiilis (`.eesmargid-uus`, alates 1024px peidetud) | 1 |
| Eesmärk | `/eesmargid/:id` | disain 1d (ühine) ja 4p (isiklik): Pais „Eesmärk“ + menüü, Banner, nimi ja sildid (isiklik/ühine eesmärgi värvis, ühisel kõrval liikmete `LiikmeMull`id nuppudena → AlumineLeht liikme andmetega: pilt või esitäht, „33% kogutud summast“, riba liikme värvis, Panus, Kandeid, viimane kanne; tähtaeg), FookusAken (kogutud, %, riba vahepunktidega; all vahepunkti tekst või „veidi maas“/„maas“ korral staatus), enne esimest kannet (kogutud 0) „Soovituslik sissemakse“ (ühisel Kokku kuus / Igaühelt, isiklikul Vaja kuus / Plaanis) + „Kanna eesmärki“, pärast seda `Kuumakse.jsx` „Soovituslik kuumakse“ (valik `soovitatudKanne()` „soovitus kuus“ või „Muu“ summa käsitsi; Planeerija kommentaar väikese logoga: graafikus / maas „kanna kuus 160 €, praegu plaanis 100 €“ (ainult siis, kui lehel pole Planeerija soovituse kasti: prop `soovitusegaLehel`) / tähtajata / peatatud + „Eesmärgini on vaja veel koguda 1 440 €“; nupp „Kanna 160 €“ avab kandmise paneeli selle summaga); kohe selle all aken „Kanded“, ühisel „Kes kui palju pani“ (NimekirjaRida: kuupäev pp.kk.aaaa, alltekst ühisel „Sandra · +3,3%“, isiklikul „+3,3%“, summa; uuemad ees; tühjalt „Kandeid veel pole“; päises „+ Kutsu“ ja sakk, kui ühine või kutsutuid on; all kutsutud ja ootel väljakande taotlus). Menüü (2y, AlumineLeht): Muuda, Kanna, Võta raha välja (E7b; vajutamatu, kui raha pole või taotlus on ootel), ühisel Kutsu (`KutsuPaneel`, ka „+ Kutsu“ liikmete akna päises), eraldi aknas Kustuta (isiklik kohe; ühine alles siis, kui kasutaja panus on 0, muidu alltekst „Võta enne oma raha välja“; KinnitusDialoog 4b). Kandmine ja väljakanne: AlumineLeht + `EesmargiPopup` (`valja`). Kannete aknas kannete all kutsutud (esitäht, nimi või e-post, Silt „Kutsutud“). Ootel taotlus akna all: Silt „Ootel“ (hoiatus), tekst, demorežiimis „Liikmed nõustusid (demo)“ ja „Tühista taotlus“. Peatus (E10, R7): menüüs „Peata ajutiselt“ (AlumineLeht: 1/2/3 kuud kiipidena, vabanev raha jääb kasutamata rahaks; vajutamatu, kui kuist sissemakset pole) või peatatud eesmärgil „Jätka sissemakseid“; peatatud eesmärgil sildirida ja „Soovituslik sissemakse“ aknas Silt „Peatatud kuni …“, tekst ja „Jätka sissemakseid“ (Teade + „Võta tagasi“); ajutist lisa saaval eesmärgil rida „Kuni … saab see eesmärk 50 € kuus juurde …“. Vale aadress: TuhiOlek + „Tagasi eesmärkidesse“ | 1 |
| Planeerija voog | `/planeeri/auto/1`–`/5`, `/motleb`, `/tulemus`, `/variant`, `/kinnitatud` (`/planeeri/auto` → `/1`; muu teema → `/planeeri`) | sissemakse vaikimisi 3000 €, vestluse „Tee sellest eesmärk“ nupust ostu summa (`location.state.summa`); iga samm oma aadressil ja otse avatav (vastuste vaikeväärtused = disaini valikud). Küsimustel päis tagasi + „Küsimus 2/5“ + sulge ja Sammunaidik (riba): 1) sissemakse summa (Sisend, 3 000); 2) millal (ValikKaart rida: 6/9/12 kuud kuunimega, Paindlik); 3) millest vähem (ValikKaart mitu: mittekaitstud kategooriad, lukus Toit ja Püsikulud; nupp „Edasi · 3 valitud“); 4) nutikas küsimus (auto kulud muudetavad, Jah / Ainult sissemakse); 5) säästud (Ei / Jah, kasuta 500 €). Mõtleb (2r): Taepiring `chat` `motleb`, ~1,5 s. Tulemus (1e): soovi mull, FookusAken, kolm variandikaarti (valitav, Soovitame, kärbete sildid, keelatud tekst), kontroll „Pärast ostu jääb vaba raha“, „Vali see plaan“. Variant (2s): FookusAken (kuus, aega, valmis), tabel „Mis muutub“, „Miks just nii?“, „Kinnita plaan“. Kinnitatud (2t): Taepiring `linnuke` `tais`, mis muutus, „Vaata eesmärki“, „Võta tagasi“ (Provideri `salvestaPlaan()` endiste andmetega, Teade „Endised summad taastatud.“). TabRiba on peidus kõigil sammudel peale tulemuse (`tabRibaPeidus()` failis `menyypunktid.js`). Nupud on kohe viimase kasti all, mitte lehe lõpus: vahe 24px (`.planeerija-vahe`), kastide vahel 12px | 1 |
| Planeeri | `/planeeri` | disain 2n (E5): päis (pealkiri keskel, mutrivõti → `/planeeri/seaded`); „Planeerija soovitab“ aken (28px logo) ja üks `SoovitusKaart`: juhuslik aktiivsete seast (`useState(Math.random)`, iga avamine võib näidata teist), `#soovitus-id` korral see (tekst ja „Miks?“ tõlkest, nupud soovituse `tegevused` järgi); R1 „Vaatame koos“ → `AlumineLeht` „Tõstame raha ümber“ (3l: read vana summa läbi kriipsutatud → uus, info, „Kinnita“ / „Muudan ise“ → samal lehel limiidi paneel `KategooriaVorm ainultLimiit`); R3 „Suuna 60 € kuus“ ja R4 „Suuna soovitatud kohta“ kinnitavad kohe; kinnitamisel Provideri `rakendaSoovitus()` + Teade + „Võta tagasi“ (`votaPlaanTagasi(plaan)`); „Hiljem“ / „Selge“ / sulge → `peidaSoovitus()`. R5 (4f): kaart ise on aken „Assistent“ sulgemisnupuga; R6 (4g): hall kast kella ikooniga. allservas (`.planeeri-all`, `margin-top: auto`; leht vähemalt ekraani kõrgune) „Küsi Planeerijalt“ (Planeeris plaane ainult koostatakse; kinnitatud plaanid on plaanide ajaloos, mutrivõtme all) (AI sees: ainult vaba teksti väli „Küsi või kirjuta, mida soovid saavutada…“ + saatmisnupp → `/planeeri/vestlus`; AI väljas: tekst ja teemad Auto → `/planeeri/auto/1`, Reis/Kodu/Muu „Tulekul“). Demorežiimis `?olek=korras` (R5) ja `?olek=uus` (R6), andmeid ei muudeta. R7 „Peata 3 kuuks“ → `AlumineLeht` „Peatame ajutiselt“ (sama kuju mis 3l: mõlema eesmärgi kuine summa praegu → uus, „kuni …“, uus staatus; info; „Kinnita“ / „Tühista“). Lehel käimine märgib soovitused nähtuks (`margiSoovitusedNahtuks()`) | 2 |
| Tulud | `/eelarve?vaade=tulud` | disain 3a–3c: FookusAken (perioodi kuu ja aasta, „Laekunud kokku“, „Palk · Lisatulu“), „Tuluallikad“ (NimekirjaRead: ikoon tüübi järgi, alltekst, summa või „—“, olekusilt Laekunud/Oodatud/Kord aastas; oodatud rida avab 3c), akna päises katkendjoonega pill „+ Lisa tuluallikas“ (AlumineLeht + `LisaTuluallikas`); read: kõigepealt püsivad (allteksti ees hall Silt „Püsiv“), siis uuem ees viimase laekumise järgi (laekumiseta allikad all, hiljem lisatud ees), iga tuluallika all, millel on perioodis vähemalt 2 laekumist, „Näita kõiki (n)“ (nool, avab selle perioodi laekumised: kuupäev · märge, summa; rea summa = perioodi laekumised kokku), tuluallikata tulude jaoks rida „Muu tulu“ (pluss-ikoon, ainult kui neid perioodis on); suunamata lisatulu aken `TuluSuunamine.jsx` (uusim suunamata tulu, järgmine tuleb pärast suunamist; „Kui palju suunata?“: 40% (`soovitatudSuunamine()`) või „Muu“ (summa käsitsi, > 0 ja ≤ tulu), ülejäänu jääb suunamata) („Said 180 € lisatulu. Kuhu see suunata?“: Vaba raha + eesmärgid, mis pole täis; vaba raha → Teade + „Võta tagasi“, eesmärk → `/eelarve/suunatud/:id`), „Järgmine palk“ (FookusAken, päevad lõikudena, „päev 14/30“), „Viimased 6 kuud“ (ribad, praegune kuu tume, „Sinu põhitulu on stabiilne.“). 3c: `AlumineLeht keskel` „Kas palk laekus?“, summa eeltäidetud, „Jah, laekus“ lisab tulu tehingu (Teade + „Võta tagasi“), „Summa oli teine“ valib summa välja. | 2 |
| Suunamise kinnitus | `/eelarve/suunatud/:id` (tulu tehingu id) | disain 3d: sulge, Taepiring eesmärgi värvis (`ring="protsent"`), „180 € liikus eesmärgile Uus diivan“, aken „Nüüd oled 58% kohal“ + riba + „1 740 € / 3 000 €“, „Tagasi tuludesse“, „Võta tagasi“ (Provideri `suunaTulu(tehing, eesmarkId, true)`). Kui tulu pole eesmärgile suunatud → `/eelarve?vaade=tulud`. TabRiba peidus | 2 |
| Uus / muuda eesmärki | `/eesmargid/uus`, `/eesmargid/:id/muuda` | `EesmargiVorm.jsx` (disain 2k, 2z, E7): Pais; valges aknas Nimi, Ikoon (9 ruutu eesmärgi värvis + „+“ → AlumineLeht kõigi ikoonidega; valitul gradient, tume rõngas sees ja linnukesega mull), Värv (7 mulli vasakult, 36px, `--id-riba` toonis; kõik värvid alati valitavad; valitul valge vahe ja tume rõngas `inset 0 0 0 1.5px var(--id-tume), inset 0 0 0 4px var(--aken)`; paremal värvi nimi), Bänneri pilt (eelvaade `Banner` 120px nagu valmis eesmärgil: pildita muster eesmärgi värvis ja ikooni järgi, uueneb kohe; paremal all „Lisa pilt“ (`PildiNupp`), pildiga „Vaheta pilt“ ja „Eemalda“), Sihtsumma + Tähtaeg (valikuline, `KuupaevaSisend` pp.kk.aaaa), (lülitit „Kes kogub?“ pole, ühisus tuleb liitumisest); soovituse FookusAken eesmärgi värvis (`soovituslikSissemakse()`: „9 makset palgapäeviti“, „223 € kuus“, ühisel „Kolmekesi on see 75 € inimese kohta.“ (2–10 inimest sõnaga, inimesed = sina + kutsutud); muutmisel „Puudu … · … kuud“ + „Uueneb muutmisel“); muutmisel ühise eesmärgi liikmed, kutsutud (Silt „Kutsutud“) ja „Kutsu veel“ (sama kutsumise paneel, kutse läheb salvestamisel); „Kutsu kaasa“ alati nähtav ja valikuline, sissemakse akna ja nupu vahel (2k: kutsutute 48px mullid, puudutus eemaldab + Teade „Võta tagasi“, katkendjoonega „+“ avab `KutsutuVorm`i (nimi ja e-post, „Vali kontaktidest“); ilma kutsututeta „Kogu koos pere või sõpradega. Kutse saadetakse, kui eesmärk on loodud.“, kutsututega „Sandra ja Jaan saavad kutse, kui eesmärk on loodud.“, päises „2 kutsutud“; muutmisel „… kui salvestad muudatused“; Teade „… Sandra ja Jaan said kutse.“). Sissemakse aknas kutsututega lisarida „Kui Sandra ja Jaan liituvad, on see 75 € inimese kohta.“, liitunutega (muutmisel) „Kolmekesi on see 75 € inimese kohta.“; „Loo eesmärk“ / „Salvesta muudatused“. Kontroll: nimi, summa > 0, tähtaeg vähemalt järgmises kuus. Aadressist `?nimi=…&ikoon=…` (tühja oleku kiirvalikud). Pärast salvestamist eesmärgi leht + Teade (muutmisel „Võta tagasi“) | 2 |
| Kutse | `/kutse/:kood` | `Kutse.jsx`, menüüta (`ilmaMenyyta`); töötab iga eesmärgi id-ga (isiklikul „Liikmed: Kertu, sina“, tähtajata eesmärgil „ehk … kuus“ rida pole ja panus algab 10 €-st). Disain 2m (kutsutu vaade): X, Banner + valge pill „Kertu kutsus koguma“ kutsuja pildiga, nimi, valge aken (kogutud / siht, %, riba, hallid ruudud Tähtaeg ja Liikmed „Kertu, Jaan, sina“), FookusAken „Sinu osa 480 € ehk 60 € kuus“ (`kutseOsa()`) ja − / + rida („60 € kuus, saad muuta“, `muudetudPanus()`), info, „Liitu“ / „Mitte praegu“ (avalehele). Liitumise kinnitus 4c: Taepiring 128 eesmärgi värvis ja ikooniga, linnuke, „Liitusid eesmärgiga Lissaboni reis“, „60 € kuus lisati sinu eelarvesse.“, „Vaata eesmärki“. Vale kood või isiklik eesmärk: TuhiOlek „Kutset ei leitud“. Andmed ei muutu (demo, vt HILJEM.md) | 2 |
| Püsikulud | `/pysikulud` | `ylevaade/Pysikulud.jsx` (disain 3j): Pais „Püsikulud“, FookusAken „Kokku kuus 835 €“ + paremal „4 püsikulu / arvestatud vaba raha sisse“, valges aknas read (NimekirjaRida: ikoon, nimi, „1. kuupäeval“ / „Maksepäev määramata“, summa täiseurodes ja nool ühes reas), „+ Lisa püsikulu“. Rida avab sama AlumineLehe muutmiseks (`PysikuluVorm`, „Muuda püsikulu“, kustutamine). Teated + „Võta tagasi“. Menüüs on aktiivne Ülevaade (`menyypunktid` `alamlehed`, `onAktiivne()`). Lingid: Ülevaate 1b. Sama nimekiri (`PysikuludNimekiri`) on Eelarve lehel kategooriate all | 2 |
| Kategooriad | `/kategooriad` | `eelarve/Kategooriad.jsx` (disain 3t): Pais „Kategooriad“, FookusAken „Limiidid kokku 940 €“ + „6 kategooriat / perioodis“, read (ikoon, nimi, limiit, nool → muutmine 3u), „+ Lisa kategooria“. Teated + „Võta tagasi“. Menüüs aktiivne Eelarve (`alamlehed`). Lingid: Eelarve menüü „Halda kategooriaid“ | 2 |
| Konto | `/konto` | disain 2u (E2): Pais „Profiil“, profiilikaart (bänner `ulevaade-banner.jpg`, 84px pilt `"/pildid/" + kasutaja.pilt` või esitäht, keelatud pliiatsid, nimi, e-post), rühmad Konto / Vahendid / Rakendus / Sätted (40px ikoonidega read), „Logi välja“. Töötab ainult Keel (AlumineLeht, Eesti/English) ja Logi välja (kinnitus 4a `AlumineLeht keskel` → `logiValja()` → `/sisselogimine`); teised read „Tulekul“. Ridu Kategooriad, Püsikulud ning Sissetulek ja palgapäev pole (T6: need on Eelarve menüüs). Veebis 640px veerus | 2–3 |
| Konto alamlehed | `/konto/profiil`, `/turvalisus`, `/kontod`, `/teavitused`, `/privaatsus` | profiil, lisa konto/kaart, kustuta konto (keel on Konto lehel AlumineLeht; kategooriad, tulud ja palgapäev on Eelarve „…“ menüüs) | 3 |
| Vestlus | `/planeeri/vestlus` | `planeeri/Vestlus.jsx` (disain 4i–4m, K6a): Pais „Planeerija“, alguses tervitus „Tere, Kertu! Olen Planeerija. …“ ja nupud „Kas saan lubada 300 € ostu?“, „Kuidas mu eesmärgid graafikus on?“, „Kuhu suunata lisatulu?“ (ainult ekraanil, ei lähe serverisse ega ajalukku), sõnumid `VestluseSonum`iga: kasutaja mull paremal (hall gradient), Planeerija vasakul logoga (valge mull), kiirvastuse nupud (saadavad teksti; `muudatus.lingid` nupud avavad aadressi: „Tee sellest eesmärk“ → Auto voog `state: { summa }`, „Vaata limiite“ → Eelarve), muudatusel `SoovitusKaart` (reeglikihi soovitus id järgi, R8 ost: „Uus eesmärk Telefon: 300 €, tähtaeg oktoober 2026.“, read uus eesmärk 0 → kuumakse ja ootele eesmärgid, kokkuvõte lisatulu ja püsiv raha; plaani muutmisel „Eesmärk … kuus“; plaani tagasivõtmise kaart „Võtame plaani … tagasi?“; eelvaate read `eelvaateRead()`; „Kinnita“ → `rakendaSoovitus()` + `kinnituseTeade()` + „Võta tagasi“ (`votaPlaanTagasi()`), „Hiljem“), olekud (ainult päriselt juhtudes) mõtleb (`Taepiring ring="motleb"`, ikoonita), viga („Proovi uuesti“), internetita; all kleepuv sisestusväli ja saatmisnupp. Planeeri „Küsi Planeerijalt“ väljalt ja plaanide ajaloo „Muuda“ nupust („Tahan muuta plaani „…“.“) tullakse küsimusega (`location.state.kusimus`, saadetakse kohe); soovituse kastist (`PlaneerijaSoovitusKast`) soovitusega (`location.state.soovitus`): Planeerija sõnum põhjendusega ja kaart (R1, R3, R4, R7; R2 ainult tekst), serverit pole vaja. TabRiba peidus | 3 |
| Planeerija seaded | `/planeeri/seaded` | `planeeri/PlaneerijaSeaded.jsx` (disain 4n, K1): Pais „Planeerija seaded“, aknas read „Näita soovitusi“ (`Luliti`) ja „AI sõnastus ja vestlus“ + „Väljas olekus töötavad soovitused ja planeerija edasi.“ (`Luliti`, K6a), aken „Plaanide ajalugu“ (rida-link → `/planeeri/plaanid`, alltekst plaanide arv), aken „Mida Planeerija näeb“ (silma ikoon, koondnumbrid, märkeid ei näe), tekstinupp „Lähtesta peidetud soovitused“ (Teade). TabRiba on näha (Planeeri aktiivne) | 3 |
| Plaanide ajalugu | `/planeeri/plaanid` | `planeeri/Plaanid.jsx`: Pais „Plaanide ajalugu“, aknas kõik plaanid (uuem ees): nimi, kirjeldus, „Vaata“ → `plaan.aadress`, „Muuda“ → vestlus (`state.kusimus`; AI väljas nuppu pole), „Võta tagasi“ → `votaPlaanTagasi()` + Teade; tühi olek katkendjoonega | 3 |
| Parooli taastamine | `/parool` | link saadetud | 3 |

- **Etapp 1** peab 07.10 kindlasti töötama. Etapp 3 tehakse, kui aega jääb. Ehitamata vaated on disainis olemas.
- Planeerija voog ehitatakse Auto teema jaoks. Reis, Kodu ja Muu on sildiga "Tulekul".

## Planeerija server (K6a)

- Kaust `server/` (oma `package.json`, Node + Express + Gemini), alus minu repo `vinylhub-agent`. Failid: `src/server.js` (CORS, `GET /health`, `POST /planeerija`), `src/agent.js` (Gemini tööriistade tsükkel, vestluse mälu serveris `sessionId` järgi), `src/systemPrompt.js` (Planeerija juhised), `src/tools.js` (tööriistad), `test-chat.js` (test näidisandmetega).
- `POST /planeerija`: `{ sessionId, sonum, kokkuvote }` → `{ vastus, kiirvastused, muudatus }`. `kokkuvote` = koondnumbrid (`planeerijaKokkuvote()` failis `src/api/planeerija.js`): tana, palgapaev, paevi, sissetulek, pysikulud, kulutatud, kategooriad (id, nimi, limiit, kulutatud, kaitstud), eesmärgid (nimi, summad, tähtaeg, plaanitudKuus, liikmete arv), soovitused (aktiivsete soovituste id, reegel, tekst). Tehinguid, märkmeid ega liikmete nimesid ei saadeta.
- Tööriistad (`tools.js`) kutsuvad `src/arvutused/` funktsioone (`../../src/arvutused/*.js`), Planeerija ise ei arvuta: `vaata_eelarvet`, `vaata_eesmarke`, `vaata_soovitusi` (front-endi saadetud aktiivsed soovitused), `paku_soovitust(id)` (R1, R3, R4, R7 → `muudatus: { tyyp: "soovitus", id }`), `kas_saan_osta(summa, nimi, kohe, kuud, ootele, valista, eesmarkideta)` (R8 `ost()` + valmis `lause` ja `nupud` PlaneerijaReeglid.md mallist, mida mudel kasutab sõna-sõnalt; summa puudub → „Kui palju see maksab?“, aeg puudub → „kusi_aega“; puuduvad väärtused võetakse sama vestluse eelmisest ostust (`agent.js` `ostud`); sama tulemust kaks korda järjest ei saadeta, vaid teised valikud; `muudatus: { tyyp: "ost", tulemus, olek, allikad, karped, … }`, `lingid: [{ nupp: "Vaata limiite", aadress: "/eelarve" }]`), `vaata_plaane` (plaanide ajalugu, ostu-eesmärgil muutmise nupud), `muuda_ostu_plaani(plaanId, kuud, ootele)` (sama arvutus ülejäänud summaga → `muudatus` koos `plaanId`, `praeguKuus`), `paku_tagasivotmist(plaanId)` (→ `muudatus: { tyyp: "tagasi", plaanId }`). Koondnumbrites ka `pysivSissetulek`, `lisatulud`, `saastud` ({ kontoId, nimi, jaak }, `saastuKonto()`), eesmärkide `id` / `ajutineLisa` / `ajutineVahendus` ja `plaanid`. Kiirvastused: mudel kirjutab vastuse viimaseks reaks `NUPUD: a | b | c`, `agent.js` eraldab selle (ja markdowni tärnid); puudub → vaikimisi kolm nuppu. Vastuseks võetakse ainult viimase käigu tekst (vahekäikude tekst kordaks sama).
- Turvavõrk: iga serveri viga (Gemini 429, tühi vastus, katkine päring) → `503` / `400` `{ viga: "Planeerija ei saanud praegu vastata." }`, toores viga ainult serveri logis. Front-end (`kysiPlaneerijalt`) katkestab 20 s pärast ja kontrollib vastuse kuju; vestluses „Planeerija ei saanud praegu vastata. Proovi uuesti.“ + „Proovi uuesti“. Testid: `TESTID_PLANEERIJA.md`.
- Käivitamine lokaalselt: `cd server`, `npm install` (üks kord), `npm run dev` (port 3000); teises terminalis `npm run dev` (front-end). Test: `node test-chat.js "Kas saan endale lubada 300 € telefoni?"`.
- Keskkonnamuutujad: server `server/.env` (`.env.example` järgi: `GEMINI_API_KEY`, `GEMINI_MODEL`, `ALLOWED_ORIGINS`, `MEMORY_WINDOW`, `PORT`), front-end `.env.local` (`.env.example` järgi: `VITE_PLANEERIJA_URL`, loetakse `seaded.js` `PLANEERIJA_URL`). Mõlemad on `.gitignore`-is. **API-võti ei ole kunagi koodis ega GitHubis.**
- Lint: `eslint.config.js` annab `server/**` failidele Node'i globaalid (`process`).

## Server

- **Kus:** kood kaustas `seitse/server/` (repo `tanka-alt/7-Front-end`), internetis Renderis `https://planeerija.onrender.com` (tasuta Web Service). Front-end on Vercelis `https://planeerija.vercel.app`. Kaustade nimi on „seitse“, veebis „planeerija“.
- **Render:** Root Directory `seitse/server`, Build `npm install`, Start `npm start`, haru `master`. Render kloonib kogu repo, seega `../../src/arvutused/` impordid töötavad. Build Filters (Included Paths `seitse/server/**`, `seitse/src/arvutused/**`): uus deploy tuleb ka arvutuste muutumisel; muidu Renderis „Manual Deploy“.
- **Kontroll:** `https://planeerija.onrender.com/health` → `{"ok":true}`. UptimeRobot kutsub seda iga 5 minuti tagant, et tasuta server magama ei jääks (magav server ärkab 30–60 s, vestlus katkestab 20 s pärast).
- **Käivitamine lokaalselt:** vt eespool (`cd server`, `npm run dev`, port 3000).
- **Keskkonnamuutujad** (väärtused ainult `server/.env`-is ja Renderi/Verceli seadetes, mitte koodis):
  - Render: `GEMINI_API_KEY`, `GEMINI_MODEL`, `ALLOWED_ORIGINS` (`https://planeerija.vercel.app`, ilma kaldkriipsuta lõpus, muidu CORS keelab), `MEMORY_WINDOW`. `PORT` annab Render ise.
  - Vercel: `VITE_PLANEERIJA_URL` = `https://planeerija.onrender.com`. Vite paneb selle koodi sisse ehitamisel, seega pärast muutmist on vaja uut deploy'd.

