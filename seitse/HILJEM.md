# Hiljem vahetada

Ajutised lahendused ja millise komponendi või lehe valmimisel need ära vahetatakse. Kui komponent valmib, vaata tema jaotis läbi, tee vahetused ja kustuta tehtud read.

## Ikoon (`tyyp="joon"`)

- TabRiba ja VeebiPaise menüüikoonid: `components/menyypunktid.jsx` väli `ikoon` on praegu JSX → asendada ikooni nimega (`"ylevaade"`, `"eelarve"` jne) ja joonistada `Ikoon` komponendiga.
- Sisendi veateate SVG (`components/Sisend.jsx`) → `Ikoon`.
- Paisi tagasinoole SVG (`components/Pais.jsx`) → `Ikoon`.
- Lisa-nupu „+“ SVG (`components/Nupp.jsx`) → `Ikoon`.
- CSS: `.nupp svg`, `.tab-punkt svg`, `.veebi-punkt svg`, `.sisend-viga svg` värvivad praegu `stroke: var(--...)` → vahetada `color` vastu (ikoon kasutab `currentColor`). Tabiribal peab ikoonil olema oma `color`, sest aktiivse ikooni ja teksti värv on erinev.

## Taepiring

- VeebiPaise logo SVG (`components/VeebiPais.jsx`) → `Taepiring`. Koos sellega kaovad CSS-ist `.logo` reeglid ja `muutujad.css`-ist `--logo-keskus`, kui Taepiring neid ei vaja.

## AlumineLeht

- VeebiPaise „Lisa kulu“ nupp ei tee praegu midagi → avab tehingu lisamise paneeli.

## KaarBanner / Ülevaade

- Ülevaate bänneri pilt `ulevaade-banner.jpg` → asendada `kertu-banner.jpg`-ga (mõlemad on kaustas `public/pildid/`).
- Pildita bänner (eesmärk või konto, millel `pilt: null`) → hiljem tuleb süsteemisisene graafika, mis valitakse eesmärgi ikooni järgi. Seni jääb pildita bänner ilma pildita. Disaini `auto.png` pilti ei kasutata.

## Ülevaate leht

- Ajutised näidised kustutada: `pages/ylevaade/Ylevaade.jsx` (Pais, aknad, nupud, sisendid, `summaRef`, `kontrolli`) ja `styles/lehed.css` jaotis „2. Ajutine: komponentide näidis“ (`.naidis-rida`).

## Assistent (soovitused, etapp 2)

- `const lugemata = true` failides `TabRiba.jsx` ja `VeebiPais.jsx` → tuleb assistendi soovitustest (lugemata soovitusi on või pole). Siis ka ühte kohta, mitte kahte.

## Planeerija voog

- TabRiba peab voo küsimuste, mõtlemise, variandi ja kinnituse sammudel olema peidus (disainis on näha ainult tulemuse sammul). Praegu on see voos alati näha.

## Planeeri ja Konto lehed (etapp 2 ja 3)

- Menüü lingid `/planeeri` ja `/konto` viivad praegu tühjale lehele, sest route'e pole.

## VeebiPais

- Disainis on „Lisa kulu“ kõrval profiilipilt (44px, ümar, valge ja hall rõngas) → lisada `"/pildid/" + kasutaja.pilt`.
