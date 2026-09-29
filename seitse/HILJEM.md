# Hiljem vahetada

Ajutised lahendused ja millise komponendi või lehe valmimisel need ära vahetatakse. Kui komponent valmib, vaata tema jaotis läbi, tee vahetused ja kustuta tehtud read.

## Ikoon (`tyyp="joon"`), ülejäänud

Ikoon on valmis. Need on veel vahetamata: lisa `assets/ikoonid.js` failis `jooned` alla `tagasi`, `pluss` ja `menyy` ning vaheta:

- Paisi tagasinoole SVG (`components/Pais.jsx`) → `<Ikoon nimi="tagasi" suurus={20} />`.
- Lisa-nupu „+“ SVG (`components/Nupp.jsx`) → `<Ikoon nimi="pluss" suurus={18} />`.
- Ülevaate näidise ikoonnuppude SVG-d (tagasi, kolm punkti) → `Ikoon`.
- CSS: `.nupp svg` värvib praegu `stroke: var(--ikoon)` → vahetada `color: var(--ikoon)` vastu.

## Taepiring

- VeebiPaise logo SVG (`components/VeebiPais.jsx`) → `Taepiring`. Koos sellega kaovad CSS-ist `.logo` reeglid ja `muutujad.css`-ist `--logo-keskus`, kui Taepiring neid ei vaja.
- FookusAkna sildi ikoon (`components/FookusAken.jsx`) on praegu `<Ikoon nimi="planeeri" />` → väike täpiring (assistendi tunnus). Kontrolli, et see oleks sildi tekstiga sama kõrge (16px).

## AlumineLeht

- VeebiPaise „Lisa kulu“ nupp ei tee praegu midagi → avab tehingu lisamise paneeli.

## Ülevaate leht (Banner)

- Ülevaate bänneri pilt `ulevaade-banner.jpg` → asendada `kertu-banner.jpg`-ga (mõlemad on kaustas `public/pildid/`).

## Valge riba fookusaknas, lisad

- Ülevaate vaba raha: riba all on kuupäevade rida („10. sept“ vasakul, „täna graafikus“ graafiku märgi kohal, „9. okt“ paremal, 12px, `--tekst-link`) ja riba kohal ▼ graafiku märk. Teha koos `graafik` prop'iga (vt EesmargiKaart).

## EesmargiKaart (Edenemisriba lisavariandid)

- `variant="tume"`: Ülevaate eesmärgiribad, kus rada on `--id-rida` ja täide ühtlane `--id-tume` (koos `--riba-laige`-ga), mitte `--id-riba` gradient.
- `graafik={60}`: väike ▼ kolmnurk raja kohal (10px lai, 6px kõrge, `--ikoon`, läbipaistvus umbes 0.6) kohas, kus eesmärk peaks tähtaja järgi praegu olema. Tähtajata eesmärgil märki pole.

## KategooriaRuut (Edenemisriba lisavariant)

- `hoiatus`: üle limiidi läinud kategooria riba on täis ja `--hoiatus` värvi.

## Ülevaate leht

- Ajutised näidised kustutada: `pages/ylevaade/Ylevaade.jsx` (Pais, bännerid, fookusaken, lülitused, aknad, nupud, ikoonid, ribad, sisendid, `summaRef`, `kontrolli`, `liik`, `filter`) ja `styles/lehed.css` jaotis „2. Ajutine: komponentide näidis“ (`.naidis-rida`).

## Assistent (soovitused, etapp 2)

- `const lugemata = true` failides `TabRiba.jsx` ja `VeebiPais.jsx` → tuleb assistendi soovitustest (lugemata soovitusi on või pole). Siis ka ühte kohta, mitte kahte.

## Planeerija voog

- TabRiba peab voo küsimuste, mõtlemise, variandi ja kinnituse sammudel olema peidus (disainis on näha ainult tulemuse sammul). Praegu on see voos alati näha.

## Planeeri ja Konto lehed (etapp 2 ja 3)

- Menüü lingid `/planeeri` ja `/konto` viivad praegu tühjale lehele, sest route'e pole.

## VeebiPais

- Disainis on „Lisa kulu“ kõrval profiilipilt (44px, ümar, valge ja hall rõngas) → lisada `"/pildid/" + kasutaja.pilt`.
