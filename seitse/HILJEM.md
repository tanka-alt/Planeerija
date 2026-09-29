# Hiljem vahetada

Ajutised lahendused ja millise komponendi või lehe valmimisel need ära vahetatakse. Kui komponent valmib, vaata tema jaotis läbi, tee vahetused ja kustuta tehtud read.

## Ikoon (`tyyp="joon"`), ülejäänud

Ikoon on valmis. Need on veel vahetamata: lisa `assets/ikoonid.js` failis `jooned` alla `tagasi`, `pluss` ja `menyy` ning vaheta:

- Paisi tagasinoole SVG (`components/Pais.jsx`) → `<Ikoon nimi="tagasi" suurus={20} />`.
- Lisa-nupu „+“ SVG (`components/Nupp.jsx`) → `<Ikoon nimi="pluss" suurus={18} />`.
- Ülevaate näidise ikoonnuppude SVG-d (tagasi, kolm punkti) → `Ikoon`.
- CSS: `.nupp svg` värvib praegu `stroke: var(--ikoon)` → vahetada `color: var(--ikoon)` vastu.

## Taepiring, laadija viimistlus

- Laadija animatsioon on liiga järsk → vajab viimistlemist: sujuvam liikumine ja pehmem üleminek. Seotud kohad: `@keyframes taepiring-komeet` ja `.taepiring-motleb circle` (`komponendid.css`, jaotis „13. Taepiring“) ning viivitus `animationDelay` failis `components/Taepiring.jsx`.

## Taepiring, animatsioonid (hiljem)

- Disainis täituvad "protsent" ja "tais" ringid animatsiooniga (täpid täituvad järjest, "tais" puhul joonistub linnuke) ja tühja oleku täpid ilmuvad ükshaaval. Praegu on need olekud paigal.

## NimekirjaRida, lisad (kui jõuame nende ekraanideni)

- Kategooria detail (2g): disainis on päise all veel „Tehingud · 8 tehingut“ (vajab i18n mitmust: 1 tehing / 8 tehingut, selgitada enne kasutamist), perioodi kokkuvõte (limiit, kulutatud, riba) ja „Näita varasemaid“. Praegu on lehel ainult päeviti tehingud.
- Tehingu ikoon: disainis on tehingutel erinevad ikoonid (nt kohv), andmetes tehingul ikooni pole → praegu kategooria ikoon.
- Tuluallikate read (3a): 68px kõrged, all eraldusjoon `--eraldusjoon`, summa all roheline silt „Laekunud 10.09“ (`Silt` komponent, `--edu-silt` / `--edu-tekst`, linnukesega) → anda `children` kaudu.
- Seadete read (Profiil): ikoon 40px (praegu 44px), ainult nimi, paremal `nool`.

## ValikKaart, lisad (kui jõuame onboardingu ja planeerijani)

- Onboardingu eesmärgi valikus (2e) on neljas ruut „Lisa“: valge, katkendjoonega, keskel „+“ ja tekst → oma eesmärgi lisamine, mitte valik. Teha Nupp `lisa` sarnasena ruudustiku sees.
- Planeerija mitme valiku nupu tekstis on valitute arv („Edasi · 3 valitud“) → vajab i18n mitmust.

## TuhiOlek, lisad

- Eesmärkide tühjas olekus (2j) on teksti all kolm kiirvaliku ruutu (Puhvrifond, Reis, Auto; identiteedivärviga, ikoon kastis, 14px tekst) → anda `children` kaudu, kui ehitame Eesmärkide lehe tühja oleku.
- Disainis vahetuvad tühja oleku täpiringis ikoonid ja täpid käivad ringiratast (nagu "motleb"). Praegu on ring paigal ("oota") ühe ikooniga, nagu kokku lepitud.
- Nupp viib aadressile `/eesmargid/uus`, mida veel pole (etapp 2).
- Ülevaate tühi olek (1b) ei kasuta TuhiOlekut: seal on hall FookusAken („Alustame ühest kulust“, tekst, valge nupp „+ Lisa esimene kulu“) ja tühjad aknad „Sel perioodil“ ning „Eesmärgid“ → teha Ülevaate lehe ehitamisel.

## Tehingu lisamine (AlumineLehe sisu)

- VeebiPaise „Lisa kulu“ avab nüüd AlumineLehe, aga selles on ainult pealkiri → lisada tehingu vorm disaini 2h järgi (summa, kategooriad, konto, kuupäev, märge, „Kinnita“). Disaini pealkiri on „Uus tehing“.
- Mobiilis avab paneeli Ülevaate kiirtegevus „Lisa kulu“ (Ülevaate lehe ehitamisel).
- Paneel sulgub animatsioonita (avamisel libiseb üles). Kui vaja, lisada sulgemise animatsioon.

## Ülevaate leht (Banner)

- Ülevaate bänneri pilt `ulevaade-banner.jpg` → asendada `kertu-banner.jpg`-ga (mõlemad on kaustas `public/pildid/`).

## Valge riba fookusaknas, lisad

- Ülevaate vaba raha: riba all on kuupäevade rida („10. sept“ vasakul, „täna graafikus“ graafiku märgi kohal, „9. okt“ paremal, 12px, `--tekst-link`) ja riba kohal ▼ graafiku märk. Teha koos `graafik` prop'iga (vt EesmargiKaart).

## EesmargiKaart (lisad)

- „Tee kanne“ nupp (disainis kokkuvõtte kõrval, 40px lisa-nupp) → avab kandmise paneeli (`AlumineLeht`). Nupp ei tohi olla lingi sees: siis ei ole enam kogu kaart link, vaid lingiks jääb jalus „Vaata eesmärki →“ (nagu disainis).
- Liikme mull: disainis on kasutaja enda mullis tema foto (`"/pildid/" + kasutaja.pilt`), teistel esitäht. Praegu on kõigil esitäht.
- Pildi asukoht: disainis on Lissaboni pilt kaardil `center 40%`. Eesmärgi andmetes asukoha välja pole; vajadusel lisada `asetus` (ja CLAUDE.md „Andmete kuju“ alla).

## EesmargiKaart, Edenemisriba lisavariandid

- Ülevaate eesmärgid on disainis (1a) kompaktsed read (44px ikoon, nimi, protsendi pill, tume riba, kokkuvõte), mitte kaardid → teha eraldi variandi või reana, kui ehitame Ülevaate.
- `variant="tume"`: Ülevaate eesmärgiribad, kus rada on `--id-rida` ja täide ühtlane `--id-tume` (koos `--riba-laige`-ga), mitte `--id-riba` gradient.
- `graafik={60}`: väike ▼ kolmnurk raja kohal (10px lai, 6px kõrge, `--ikoon`, läbipaistvus umbes 0.6) kohas, kus eesmärk peaks tähtaja järgi praegu olema. Tähtajata eesmärgil märki pole.

## Ülevaate leht

- Ülevaate kategooriad on disainis (1a) ridadena „Sel perioodil“ aknas (ikoon, nimi, summa paremal, riba all), mitte ruutudena → teha `NimekirjaRida` abil, KategooriaRuutu seal ei kasutata.
- Ajutised näidised kustutada: `pages/ylevaade/Ylevaade.jsx` (Pais, bännerid, fookusaken, täpiringid, sammunäidikud, tühi olek, valikkaardid, lülitused, aknad, nupud, ikoonid, ribad, sisendid, `summaRef`, `kontrolli`, `liik`, `filter`, `eesmargiValik`, `vahemValik`) ja `styles/lehed.css` jaotis „3. Ajutine: komponentide näidis“ (`.naidis-rida`).

## Assistent (soovitused, etapp 2)

- Eelarve kategooriate all on disainis (1c) vihjerida „Väljas söömine läks plaanist üle 40 € võrra. Assistendil on ettepanek →“ → lisada `VihjeRida` komponendiga.
- `const lugemata = true` failides `TabRiba.jsx` ja `VeebiPais.jsx` → tuleb assistendi soovitustest (lugemata soovitusi on või pole). Siis ka ühte kohta, mitte kahte.

## Planeerija voog

- TabRiba peab voo küsimuste, mõtlemise, variandi ja kinnituse sammudel olema peidus (disainis on näha ainult tulemuse sammul). Praegu on see voos alati näha.

## Planeeri ja Konto lehed (etapp 2 ja 3)

- Menüü lingid `/planeeri` ja `/konto` viivad praegu tühjale lehele, sest route'e pole.

## VeebiPais

- Disainis on „Lisa kulu“ kõrval profiilipilt (44px, ümar, valge ja hall rõngas) → lisada `"/pildid/" + kasutaja.pilt`.
