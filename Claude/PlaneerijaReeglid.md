# Planeerija reeglid (R1–R9)

Siin on kõik Planeerija reeglid: mida Planeerija alati järgib, soovituste järjekord, mõisted, reeglid R1–R9, plaanid ja soovituse olekud.
Üldine kirjeldus (kus Planeerija elab, vestlus, kood, Auto voog) on failis `ASSISTENT.md`.
Reeglikihi kood: `src/arvutused/assistent.js` (R1–R7) ja `src/arvutused/planeerija.js` (`ost()`, R8).

## Mida Planeerija alati järgib

- Assistent ei muuda midagi ilma kasutaja kinnituseta. Iga muudatus on tagasivõetav.
- Iga soovituse juures on põhjendus ("Miks?").
- Soovituskaart (Kinnita) on Planeeri lehel ja vestluses; teistes tabides on soovitus kastina (silt „Soovitus“, tekst ja vihjerida vestlusesse), tuludes vihjereana.
- Soovituse kast on igal lehel kohe selle osa all, millega soovitus seostub (09.10): limiidid (R1, R2) eelarve kategooriate all (Eelarve, Ülevaade) või kategooria kokkuvõtte all, eesmärk (R3, R7) eesmärgi kaardi all (Eesmärgid) või soovitusliku sissemakse / kuumakse akna all (eesmärgi leht) ja eesmärkide all (Ülevaade), lisatulu (R4) suunamata lisatulu akna all (Tulud) või eelarve kategooriate all (Ülevaade).
- "Hiljem" peidab soovituse järgmise päevani.
- Kaitstud kulusid (Toit ja püsikulud) assistent kunagi kärpida ei paku.
- Toon on soe ja lühike, ilma süüdistuseta. Mitte "Ületasid!", vaid "läks plaanist üle".
- Kui andmeid on liiga vähe ja ükski R1–R4 ei kehti, siis assistent vaikib (R6). Faktid (limiit ületatud, eesmärk maas, tulu suunamata) tulevad ka uuel kasutajal.

## Prioriteet

Planeeri vaates on soovitused järjekorras **R1 → R2 → R3 → R4**. Kui ükski R1–R4 ei kehti (ka siis, kui need on „Hiljem“ abil peidetud), kuvatakse R6 (liiga vähe andmeid) või muidu R5. Vihjerida teistel ekraanidel viitab alati sellele ekraanile kuuluvale soovitusele. R7 kaart tuleb R3 kaardi asemel.

## Mõisted

- **Kuid tähtajani** = kalendrikuude vahe praegusest kuust tähtaja kuuni. (September 2026 → mai 2027 = 8; → juuni 2027 = 9.)
- **Vajalik kuine sissemakse** = (sihtsumma − kogutud) / kuid tähtajani.
- **Kasutamata raha** = vaba raha perioodis − kategooriate limiidid kokku − eesmärkide plaanitud sissemaksed kokku.
- **Püsiv kasutamata raha** (R8) = vaba raha ainult püsivast tulust − kategooriad (üle limiidi olev tegeliku kuluga) − eesmärkide kuised sissemaksed. Ühekordne lisatulu siia ei lähe.
- **Kaitstud kulud** = Toit ja kõik püsikulud.
- **Limiteerimata kategooria varjatud piir** = perioodi kasutamata raha (perioodi vaba raha koos vaba raha alla jäänud lisatuluga − limiidid − eesmärkide sissemaksed) − selle perioodi kulud kõigis limiteerimata kategooriates, mitte alla 0. Suuremat kulu limiteerimata kategooriasse lisada ei saa (see võtaks teiste kategooriate või eesmärkide raha). Kontroll: 1 445 − 940 − 160 = 345; Ravi 120 € kulutatud → 225.

## Reeglid

### R1 · Limiit ületatud
- **Kast:** Eelarve, kategooria detail, Ülevaade (kui see on kõige tähtsam ettepanek). **Kaart:** Planeeri, vestlus.
- **Tingimus:** kategoorias kulutatud > limiit.
- **Arvutus:**
  1. ületus = kulutatud − limiit;
  2. doonor = kategooria, millel on suurim jääk (limiit − kulutatud), ei ole kaitstud, ei ole ise üle limiidi ega see sama kategooria;
  3. vaja = ületus + kategooria päevakulu × palgapäevani jäänud päevad, ümardatud üles täiseuroni (päevakulu = kulutatud / perioodi päev; jäänud päevad = perioodi päevi kokku − tänane perioodi päev). Nii jätkub raha ka palgapäevani ja järgmine kulu ei too sama soovitust kohe tagasi;
  4. doonori vaba raha = doonori jääk − doonori enda päevakulu × jäänud päevad (allapoole täiseuroni, mitte alla 0): doonor annab ainult seda, mida ta ise palgapäevani ei vaja. Doonor = suurima vaba rahaga kategooria; kui see on ≥ ületus, pakutakse tõsta doonorilt ümber: tõste = vaja, aga mitte rohkem kui doonori vaba raha;
  5. kui ükski doonor ei kata ületust, aga kasutamata raha on ≥ 1 €, pakutakse tõsta limiiti kasutamata rahast: tõste = vaja või nii palju, kui kasutamata raha on (täiseurodes allapoole); eesmärkide sissemaksed jäävad samaks. Tekst: „{kategooria} läks plaanist üle {ületus} € võrra. Teistest kategooriatest ei jätku, aga sul jääb kuus {kasutamata} € kasutamata. Tõstame limiiti {tõste} € võrra, et jätkuks ka palgapäevani?“, tegevused Vaatame koos (paneel „Tõstame limiiti“: limiit praegu → uus, „Kasutamata raha kuus … → …“) · Hiljem. Plaan `limiidid` ühe kategooriaga („Kasutamata raha → Toit“).
  6. kui ka kasutamata raha pole: „{kategooria} läks plaanist üle {ületus} € võrra. Ühestki kategooriast ei jätku, et seda katta, ja kasutamata raha pole. Teeme {kategooria} limiteerimata? Kulud jäävad näha, aga limiiti pole.“, tegevused „Tee limiteerimata“ (kinnitab kohe: `limiit: null`, plaan „{kategooria} limiteerimata“, „Võta tagasi“ taastab limiidi) · „Hiljem“.
- Limiteerimata kategooria (`limiit: null`) pole kunagi üle limiidi ega doonor (ka R2 ja R8 kärbe ei puuduta seda).
- Mitu ületatud kategooriat → iga kategooria eraldi kaart, suurem ületus ees.
- **Tekst:** „{kategooria} läks plaanist üle {ületus} € võrra. Kategoorias {doonor} jääb palgapäevani üle {doonori vaba raha} €. Tõstame {tõste} € ümber, et jätkuks ka palgapäevani?“
- **Põhjendus (Miks?):** „Kategoorias {kategooria} on {päev} päevaga kulunud {kulutatud} € {limiit} €-st, umbes {päevakulu} € päevas. Palgapäevani on {jäänud} päeva, seega oleks vaja kokku {vaja} € juurde. Kategoorias {doonor} on kulunud {x} € {limiit} €-st ja see saab anda {doonori vaba raha} €, ilma et tal endal palgapäevani puudu tuleks. Limiitide kogusumma ei muutu.“ (kasutamata rahast: „… Limiit tõuseb kasutamata rahast {tõste} € võrra, eesmärke see ei puuduta.“)
- **Tegevused:** Vaatame koos (eelvaade) · Hiljem
- **Miks palgapäevani (09.10):** enne tõsteti täpselt ületus; siis oli uus limiit sama suur kui juba kulutatud summa, kategooriale jäi palgapäevani 0 € ja järgmine kulu tõi sama soovituse kohe tagasi. Nüüd katab tõste ka ülejäänud päevad.
- **Kontrollnäide (Kertu, 23.09 = perioodi päev 14 / 30, jäänud 16 päeva):** Väljas söömine 190 / 150 → ületus 40; päevakulu 190 / 14 ≈ 13,57 € → vaja 40 + 13,57 × 16 = 257,14 → 258 €. Doonorite vaba raha: Riided 100 (kulusid pole) → 100; Meelelahutus, Transport ja Muu vähem (oma kulud palgapäevani); Toit kaitstud. Doonor Riided (100 ≥ 40), tõste = min(258, 100) = 100. Tulemus: Riided 100 → 0, Väljas söömine 150 → 250. Limiidid kokku jäävad 940. (Disainis oli Riided 100 → 60, Väljas söömine 150 → 190; muudetud kasutaja soovil.)
- **Kontrollnäide 2 (doonorita):** Toit 600 / 350 (ületus 250), päev 14 / 30 → päevakulu ≈ 42,86 € → vaja 250 + 42,86 × 16 = 935,71 → 936 €. Kasutamata raha 1 950 € → Toit 350 → 1 286, kasutamata 1 950 → 1 014; kasutamata 500 € → Toit 350 → 850; kasutamata 0 → „Tee limiteerimata“ (Toit 350 → null). Limiteerimata Ravi 250 € → R1 pole.

### R2 · Limiit läheneb
- **Kast:** Eelarve, kategooria detail. **Kaart:** Planeeri.
- **Tingimus:** kulutatud ≥ 80% limiidist ja **< 100%** (täpselt 100% ei loe: muidu tekiks pärast R1 kinnitamist, nt Väljas söömine 190 / 190, kohe R2 „alles 0 €“).
- **Tekst:** "{kategooria} limiidist on alles {jääk} € ja perioodi lõpuni on {päevi} päeva."
- **Tegevused:** Selge (peidab kaardi perioodi lõpuni) · Vaata kategooriat (kategooria leht)
- **Kontrollnäide:** Toit 210 / 240 = 87,5% → R2, alles 30 €; Toit 210 / 210 = 100% → R2 pole.
- **Näidisandmetes** seda hetkel ei esine. Disainis näidatakse seda ühe oleku näitena.

### R3 · Eesmärk graafikust maas
- **Kast:** eesmärkide lehel eesmärgi kaardi all ja eesmärgi detailis; Ülevaates ainult staatus. **Kaart:** Planeeri, vestlus.
- **Tingimus:** eesmärgil on tähtaeg ja plaanitud kuine sissemakse < vajalik kuine sissemakse.
- **Staatus:**
  - "graafikus": plaanitud ≥ 100% vajalikust;
  - "veidi maas": plaanitud 50–99% vajalikust;
  - "maas": alla 50%.
  - Tähtajata eesmärgil staatust pole.
- **Soovitus:** puudujääk = vajalik − plaanitud. Kui kasutamata raha ≥ puudujääk, pakutakse suunata puudujääk kasutamata rahast.
  - Kui kasutamata raha < puudujääk, pakutakse nii palju, kui kasutamata raha on (täiseurodeks allapoole); kui kasutamata raha on 0 või vähem, kaarti ei tule. Kui kasutamata raha ei kata puudujääki ja leidub doonor, tuleb R3 asemel R7.
  - Ühisel eesmärgil pakutakse kasutajale ainult tema osa puudujäägist (puudujääk / liikmete arv), sest `plaanitudKuus` on inimese osa.
  - Pakkumine ümardatakse üles täiseuroni (nagu planeerija kuusumma).
  - Mitu maas olevat eesmärki → iga eesmärk eraldi kaart.
- **Tekst:** "{eesmärk} on graafikust veidi maas. Tähtajaks jõudmiseks on vaja {vajalik} € kuus, plaanis on {plaanitud} €. Sul jääb iga kuu {kasutamata} € kasutamata. Suuname sellest {puudujääk} € eesmärgile?" („maas“ staatuse korral „on graafikust maas“)
- **Kontrollnäide 3:** kasutamata 40 € < puudujääk 60 € → pakutakse 40 €; kasutamata 0 € → kaarti pole. Ühine eesmärk, plaanis 30 × 3 = 90 < 180 → kasutajale (180 − 90) / 3 = 30 €.
- **Tegevused:** Suuna {puudujääk} € kuus · Hiljem
- **Kontrollnäide:** Uus diivan 1 560 / 3 000 €, tähtaeg juuni 2027. Puudu 1 440 €, kuid 9, vajalik 160 € kuus, plaanis 100 €. 100 / 160 = 62,5%, seega "veidi maas". Puudujääk on 60 €, kasutamata raha 165 € ≥ 60 €, seega pakutakse suunata 60 €.
- **Kontrollnäide 2:** Lissaboni reis 960 / 2 400 €, tähtaeg mai 2027. Puudu 1 440 €, kuid 8, vajalik 180 € kuus, plaanis 3 × 60 = 180 €. Staatus "graafikus", soovitust pole.

### R4 · Lisatulu on suunamata
- **Vihje:** Eelarve → Tulud. **Kaart:** Planeeri.
- **Tingimus:** ebaregulaarne tulu on laekunud, aga pole veel suunatud.
- **Soovituse valik:**
  1. eesmärk, mis on "veidi maas" või "maas" (mitme korral kõige rohkem maas olev, s.t väikseim plaanitud / vajalik);
  2. kui selliseid pole, siis tähtajata eesmärk (nt Puhvrifond), kui see pole täis;
  3. muidu vaba raha.
- Iga suunamata tulu kohta üks kaart.
- **Tekst (1):** „Said {summa} € lisatulu. Soovitan suunata selle eesmärgile {eesmärk}: see on graafikust maas ja vähendab igakuist vajadust {vana} €-lt {uus} €-le.“
- **Tekst (2):** „Said {summa} € lisatulu. Tähtajaga eesmärgid on graafikus. Soovitan suunata selle eesmärgile {eesmärk}: kogutud kasvab {vana} €-lt {uus} €-le.“
- **Tekst (3):** „Said {summa} € lisatulu. Kõik eesmärgid on graafikus või täis, seega soovitan lisada selle selle perioodi vabale rahale.“
- **Tegevused:** Suuna soovitatud kohta (kogu tulu) · Vali ise (Tulude suunamise aken: 40% või „Muu“ summa, ülejäänu jääb suunamata)
- **Kontrollnäide 2:** kui Uus diivan on graafikus → Puhvrifond 800 → 980 €; kui ka Puhvrifond on täis → vaba raha.
- **Kontrollnäide:** 180 € → Uus diivan (veidi maas). Pärast suunamist kogutud 1 740 €, puudu 1 260 €, 9 kuud, vajalik 140 € kuus (enne 160 €). Eesmärk 58%.

### R5 · Positiivne tagasiside
- **Kaart:** Planeeri, kui ükski R1–R4 ei kehti. Vihjet teistel ekraanidel pole.
- **Tingimus:** viimase 7 päeva keskmine kulu päevas < päevarütm (perioodis alles olev raha / päevi palgapäevani).
- **Tekst:** "Viimased 7 päeva kulutasid keskmiselt {keskmine} € päevas. See on alla sinu {päevarütm} € päevarütmi. Hästi läheb!"
- **Tegevused:** puuduvad (ainult teade), saab sulgeda.
- **Kontrollnäide:** 263 € / 7 = 37,57, ehk 38 € päevas. Päevarütm 905 / 17 = 53,24, ehk 53 € (perioodi vaba raha koos suunamata Lisatööga 180 €; enne 05.10 oli 725 / 17 ≈ 43). 38 < 53, seega teade kuvatakse.

### R6 · Liiga vähe andmeid
- **Kaart:** Planeeri aknas "Planeerija soovitab", R5 asemel. Vihjeid teistel ekraanidel pole.
- **Tingimus:** ükski R1–R4 ei kehti ja perioodis on alla 3 kulu või perioodi algusest on möödunud alla 3 päeva (päev perioodis ≤ 3). (Enne 09.10 peitis R6 ka R1–R4: uuel kasutajal oli üle plaani eelarve juures ainult hoiatus ilma ettepanekuta.)
- **Tekst:** "Paari päeva pärast oskan sulle soovitusi anda. Seni lisa kulusid nagu tavaliselt."
- **Tegevused:** puuduvad.
- **Kontrollnäide:** uus kasutaja (tehinguid pole) → ainult R6; 11.09 (perioodi 2. päev, ükski limiit pole ületatud) → ainult R6; uus kasutaja, üks kulu 60 € eelarves limiidiga 50 € → R1 (ilma doonorita fakt), mitte R6.

### R7 · Eesmärgi ajutine peatamine (prioriteedi nihe)
- **Kast:** nagu R3 (eesmärkide leht ja eesmärgi detail). **Kaart:** Planeeri, R3 kaardi asemel; vestlus.
- **Tingimus:** eesmärgil (saaja) on R3 tingimus ("veidi maas" või "maas"), kasutamata raha < kasutaja osa puudujäägist ja leidub doonor. Doonorita jääb tavaline R3 (osaline pakkumine) või kaarti pole. Saajal, kellel on juba ajutine lisa või kelle tähtaeg on sel kuul / möödas, R7 ei teki.
- **Doonor:** teine eesmärk, mis on isiklik (ühiseid ei peatata kunagi automaatselt), `plaanitudKuus` > 0, pole peatatud ega saa ise ajutist lisa ning on tähtajata või jääb pärast N kuu pausi graafikusse (vajalik ülejäänud kuudel ≤ plaanitud). Mitme korral tähtajata ees, siis suurim `plaanitudKuus`.
- **Arvutus:**
  1. lisa L = doonori kogu `plaanitudKuus` (kogu vabanev summa läheb saajale);
  2. mahajäämus G = puudu − kuid tähtajani × plaanitud kokku;
  3. N = ülesmurd(G / L), vähemalt 1, kõige rohkem 3;
  4. doonor `peatatudKuni` = täna + N kuud (`lisaKuid()`), saaja `ajutineLisa` = { summa: L, kuni, doonor }.
- **Tekst (nimed nimetavas):** „Eesmärk {saaja} on graafikust (veidi) maas ja kasutamata rahast ei jätku. Kui peatad eesmärgi {doonor} sissemaksed {N} kuuks, saab {saaja} {L} kuus juurde. Eesmärgi {doonor} täitumine lükkub {N} kuud edasi.“ (Promptis „Puhvrifondi täitumine“: omastavat käänet nimest ei tuletata.)
- **Põhjendus:** „{saaja}: vaja on {vajalik} kuus, plaanis {plaanitud}, kasutamata raha {kasutamata}. {doonor} on tähtajata, seega {N} kuu paus ei sea ühtegi tähtaega ohtu.“ (tähtajaga doonor: „… jääb ka pärast {N} kuu pausi graafikusse.“)
- **Tegevused:** „Peata {N} kuuks“ (eelvaade: paneel „Peatame ajutiselt“ sama kujuga nagu „Tõstame raha ümber“, read saaja kuus praegu → uus, kuni, uus staatus ja doonor praegu → 0, „Peatatud kuni …“; „Kinnita“ / „Tühista“) · „Hiljem“.
- **Andmed:** doonoril `peatatudKuni`, saajal `ajutineLisa`. Peatatud eesmärgi staatus on „peatatud“; R3 ja R4 (reegel 1) jätavad peatatud eesmärgi vahele. Peatus lõpeb ise. Tagasivõtmine „Minu plaanid“ (plaan „peatamine“) või eesmärgi detailis „Jätka sissemakseid“ (`jatkaEesmarki()`).
- **Käsitsi:** eesmärgi menüüs „Peata ajutiselt“ (1, 2 või 3 kuud, ka ühise eesmärgi enda osa: teised liikmed maksavad edasi, plaanitud kokku Lissabon 60 × 2 = 120); vabanev raha jääb kasutamata rahaks.
- **Kontrollnäide (demo `/naidised` „Laadi R7 stsenaarium“: Puhvrifond 50 €, Toidu limiit 445 €):** kasutamata 1265 − 1035 − 210 = 20 < 60. Doonor Puhvrifond, L = 50, G = 1440 − 9 × 100 = 540, 540 / 50 = 10,8 → N = 3, kuni 23.12.2026. Pärast: diivan 150 € kuus (150 / 160 ikka veidi maas), Puhvrifond 0 €, kasutamata 20 €; järgmisena pakub R3 10 €.
- **Kontrollnäide 2:** diivan plaanis 150, kasutamata 0, Puhvrifond 50 → G = 90, N = 2; peatuse ajal 200 ≥ 160 graafikus; pärast (3000 − 1960) / 7 = 148,6 ≤ 150.
- **Kontrollnäide 3:** Lissaboni reis (ühine) pole kunagi doonor. Tähtajaga doonor 600 / 1 200, 12 kuud, plaanis 60: N = 3 → 600 / 9 = 66,67 > 60, pole doonor; plaanis 70 → on doonor.

### R8 · Ost (vestluses): kust tuleb raha ostuks
- **Kus:** ainult vestluses, kui kasutaja tahab midagi osta („Kas saan endale lubada 300 € telefoni?“, „Pesumasin läks katki, uus maksab 479 €“). Planeeri kaarti ega vihjet pole. Vestlus kasutab R8-t, oma arvutusloogikat serveris ega vestluses pole.
- **Sisend** (mudel võtab kasutaja tekstist, kindlaid sõnu ei nõua): summa, nimi, **kiirus** (`kohe`: „kohe“, „täna“, „katki“, „ei saa oodata“ … või `kuud`: „3 kuu pärast“), ootele lubatud eesmärgid, välja jäetud eesmärgid (`valista`, `eesmarkideta`). Summa puudub → „Kui palju see maksab?“; aeg puudub → „Millal sul seda vaja on: kohe või saad mõne kuu oodata?“ (nupud Kohe / 3 kuu pärast / 6 kuu pärast). Vaikeväärtustega ei vastata.
- **Jätkuvastus** („Kohe“, „Ei, ma ei taha Puhvrifondi puutuda“, „Lissaboni reisi võib külmutada“): server mäletab sama vestluse viimast ostu (summa, nimi, kiirus, ootele, välja jäetud), mudel annab ainult muutunud väärtuse.
- **Mõisted:**
  - **Vaba sääst** = suunamata lisatulud (R4 tehingud) + säästukonto jääk (`saastuKonto()`: suurima jäägiga mitte-põhikonto).
  - **Kuine ülejääk** = püsiv kasutamata raha (`pysivKasutamata()`, vt „Mõisted“), alla 0 = 0.
  - **Puhver** = iga tähtajata isiklik eesmärk.
  - Puuduv allikas (säästukontot, eesmärki ega ülejääki pole) = 0, minnakse järgmise juurde.
- **Ahel „kohe vaja“:** vaba sääst → tähtajata eesmärgid (kogu kogutud) → isiklikud tähtajaga eesmärgid (kaugem tähtaeg ees) → selle kuu ülejääk → **kärbe** (selle perioodi puutumata limiidid, mitte kaitstud, suurim puutumata ees) → ikka puudu: **„Alustame“** (vt allpool).
- **Ahel „plaanin N kuuga“ (kogumine):** kuine ülejääk × N → vaba sääst → ootele pandud eesmärkide sissemaksed × N → tähtajata eesmärgid (kuni pool, `PUHVRIST_OSA`) → isiklikud tähtajaga eesmärgid, **ainult siis, kui nendega jõuab N kuuga**; ei jõua → **„Alustame“**. Kes tahab koguda, kogub kuude kaupa: lisatulu ja säästukontot ei puututa, kui kuudest piisab (kasutaja otsus 05.10; enne oli vaba sääst esimene ja „300 € 3 kuuga“ andis „Saad selle kohe osta“).
- **„Alustame“ (tulemus „alusta“, olek „alustame“):** kõike kohe või soovitud ajaga kokku ei saa, aga Planeerija ei keela: eesmärk tehakse ikka. Kohe läheb vaba sääst (lisatulu, säästukonto), ülejäänu kogutakse kuisest ülejäägist kiireima ajaga; ülejääki pole → kuumakseta, ülejäänu (`puudu`) täitub lisatuluga. Teisi eesmärke ega limiite ei puudutata (sellest ei piisaks). Kogumisel ütleb lause ausalt: „N kuuga ei jõua: selleks oleks vaja X kuus, aga püsivast vabast rahast jääb Y kuus.“ (`soovitud`, `vajalikKuus`), kohe ostul „Kogu summat kohe kokku ei saa.“; siis „Alustame: teen eesmärgi … Kui saad lisatulu, suuna see eesmärgile, siis jõuad kiiremini. Tuletan seda meelde, kui lisatulu laekub.“ (R4 soovitus teebki seda), nupp „Vaata limiite“. Kontroll: 15 000 € 12 kuuga → 2 580 kohe, 125 € kuus, 100 kuud (vaja oleks 1 035 € kuus); 6 000 € kohe → 2 580 kohe, 123 € kuus, 28 kuud; kuist ülejääki pole → kuumakseta, täitub lisatuluga.
- **Ühistest eesmärkidest ei võeta kunagi.** Tähtajaga eesmärgist võttes näidatakse tagajärge: nihe = ülesmurd(summa / kuumakse) kuud („Uus diivan lükkub +3 kuud“); kuumakseta eesmärgil „tähtaeg ohus“.
- **Kuine ülejääk ≤ 0:** lause lisab „Sinu kulud ja sissemaksed on praegu suuremad kui püsiv tulu. Suurimad kulud: …“ (`suurimadKulud()`, 3 suurimat).
- **Tulemus** (`ost()`): „vale_summa“, „kusi_aega“, „kohe“ (raha olemas, eesmärk täidetakse kohe), „eesmark“ (ülejäänu kuumaksega), „alusta“. **Olek:** „jouad“ ✅ (ainult vaba sääst ja ülejääk), „kui“ ⚠️ (eesmärkidest, kärbe või ootel), „alustame“ (roosa). Keelavat olekut pole.
- **Kaart** (SoovitusKaart, alati): üleval olekusilt (✅ „Jõuad“, ⚠️ „Jõuad, kui võtad eesmärkidest“ / „… kui kärbid limiite“ / „… kui eesmärk on ootel“, roosa „Alustame“), read silt | summa (Vaja, Lisatulust, Kontolt …, Eesmärgist … (lükkub +N kuud), Selle kuu ülejäägist, Kärbe: … (see periood), Kuumakse (N kuud), ootel eesmärgid praegu → uus, Puudu või „Täitub lisatuluga“), all vaba raha hoiatus või lisatulu meeldetuletus. Nupud: **Kinnita** (kärbetega **„Kärbi“**) · Hiljem, alati.
- **Kinnitamine** (`rakendaSoovitus()` → `rakendaOst()`): uus eesmärk (`ikoon "buy"`, sihtsumma X), lisatulu suunatakse sinna, säästukontolt ja selle kuu ülejäägist kantakse sinna, eesmärkidest väljakanne põhikontole ja sealt uuele eesmärgile, kärbitud limiidid väiksemaks (kärbitud summa põhikontolt uuele eesmärgile), ootele read (peatus / ajutine vähendus); kuumaksega eesmärgil kuumakse ja tähtaeg. Plaan „ost“ (`allikad`, `karped` kuni järgmise palgapäevani) plaanide ajalukku; Teade „Eesmärk {nimi} loodud.“ + „Võta tagasi“. Kärbe lõpeb ise: uues perioodis saavad limiidid kärbitud summa tagasi (avamisel, `karpedTaastatud`).
- **Võta tagasi:** lisatulu suunamata, iga allika kanne tagasi (eesmärkidele ja kontodele), limiidid tagasi, ootel eesmärgid tagasi, ostu eesmärk kustutatakse.
- **Tagasilükkamine:** sama pakkumist kaks korda järjest ei saadeta (server võrdleb tulemust eelmisega): „Nende valikutega jääb pakkumine samaks“ / „Külmutamine aitab ainult siis, kui kogud raha kuude jooksul …“ / „Külmutamist pole vaja …“ + teised valikud. ⚠️ pakkumise nupud: „N kuuga, eesmärke puutumata“ (`kuustKiireim`), „Ära võta eesmärgist {esimene eesmärk}“.
- **Plaani muutmine** (plaanide ajalugu → „Muuda“): eesmärgi ülejäänud summa uue ajaga ja ootele valikuga (`muuda_ostu_plaani`, `ilmaAllikateta`: lisatulu, säästukontot ega eesmärke enam ei kasutata). Kinnitamine muudab sama eesmärgi kuumakset ja tähtaega; plaan jätab eelmise kuju meelde.
- **Tekstid** (tööriist annab lause valmis, Planeerija kasutab seda sõna-sõnalt):
  - **„kohe“:** „Saad selle kohe osta: raha tuleb {allikad}. Teen eesmärgi „{nimi}“ ja kannan raha sinna kohe.“ (allikad nt „lisatulust 180 € ja kontolt Säästukonto 299 €“, „eesmärgist Uus diivan 299 € (Uus diivan lükkub +3 kuud)“, „selle perioodi limiitide kärpest Riided 100 € ja Meelelahutus 74 €“)
  - **„eesmark“:** „Teen sellest eesmärgi „{nimi}“ ({X} €). Kohe läheb sinna {allikad}. Ülejäänud {Y} € kogud {N} kuuga, {kuus} € kuus, nii on raha koos {kuuks aasta}. [Kuni selleni on …] Kuumakse mahub sinu püsivasse vabasse rahasse ({kasutamata} € kuus), nii jõuad seda ka järgmistel kuudel maksta.“ (vähe vaba raha: „… aga vabaks jääks ainult {jääb} € kuus. Kas tahad mõnda limiiti vähendada või koguda pikema ajaga?“; kogu vaba raha: „Kuumakse võtab kogu sinu püsiva vaba raha …, teistele eesmärkidele ei jääks midagi.“)
  - **„alusta“:** vt „Alustame“ ülal.
- **Kontrollnäited** (näidisandmed, tana 23.09.2026: kuine ülejääk 125 €, lisatulu 180 €, Säästukonto 2 400 €, Puhvrifond 800 €, Uus diivan 1 560 € (100 € kuus), Lissaboni reis ühine):
  - **479 € kohe:** 180 + Säästukonto 299 → „kohe“ ✅.
  - **479 € kohe, säästukonto 0:** 180 + Puhvrifond 299 ⚠️; Puhvrifond välja → Uus diivan 299 (+3 kuud); eesmärgid välja → ülejääk 125 + kärbe Riided 100 → 0, Meelelahutus 120 → 46.
  - **4 000 € kohe:** 180 + 2 400 + Puhvrifond 800 + Uus diivan 620 (+7 kuud) ⚠️.
  - **6 000 € kohe:** ka kõigi allikate ja kärbetega ei piisa → „Alustame“: 180 + 2 400 kohe, 123 € kuus, 28 kuud (eesmärke ega limiite ei puudutata).
  - **300 € 3 kuuga:** 100 € kuus kuudest, lisatulu ja Säästukonto puutumata ✅; **500 € 3 kuuga:** 125 € kuus + lisatulust 125 ✅.
  - **3 000 € 4 kuuga:** 125 € kuus (500) + lisatulu 180 + Säästukonto 2 320 ✅; **2 kuuga:** 125 € kuus + 180 + 2 400 + Puhvrifond 170 ⚠️.
  - **4 000 € 6 kuuga:** 180 + 2 400 + 750 kuudest (125 € kuus) + Puhvrifond 400 + Uus diivan 270 (+3 kuud) ⚠️.
  - **479 € 2 kuuga, säästukonto 0, Lissabon ootele:** 180 + 299 kuudest → 150 € kuus, Lissabon 60 → 35 ⚠️.
  - **479 € ilma ajata** → „kusi_aega“; **0 €** → „vale_summa“.
- Vanad R8 plaanid (kärbitud limiidid, „Ost 300 €: limiidid väiksemaks“; ootele ostud ilma allikateta) jäävad ajalukku ja nende „Võta tagasi“ töötab edasi.

### R9 · Uus eelarve kategooria (vestluses)
- **Kaart:** vestlus. Kasutaja kirjutab nt „Tee eelarve ravile, 200 € kuus“, „Lisa kategooria trenn, ilma limiidita“, „Tahan teha eelarve lemmikloomale“.
- **Tööriist:** `loo_eelarve(nimi, limiit, limiteerimata, ikoon)` (server/src/tools.js). Arvutus `uueKategooriaMoju()` (`arvutused/planeerija.js`), sama mis vestluse „Muuda“ järel ja eelarve kategooria vormi eelvaates.
- **Arvutus:**
  1. vaba raha = püsiv sissetulek − püsikulud; kasutamata raha praegu = vaba raha − limiidid − eesmärkide sissemaksed;
  2. kasutamata raha pärast = praegu − uus limiit (limiteerimata: muutust pole);
  3. hoiatus „Limiidid üle vaba raha“, kui limiidid kokku läheksid üle vaba raha; muidu hoiatus „Eesmärkidele jääb vähem“, kui kasutamata raha läheks alla 0.
- **Küsimused:** nimi puudub → „Mis nimega eelarve kategooria teen?“; limiit puudub → „Kui suur limiit kuus tuleb kategooriale {nimi}? Võid jätta ka limiteerimata, siis jälgid ainult kulusid.“, nupp „Ilma limiidita“. Server jätab nime meelde (sessiooni kaupa), järgmine vastus („150 €“, „Ilma limiidita“) saab nime sealt; mudel nime välja ei mõtle.
- **Sama nimega kategooria on olemas:** „Eelarve kategooria {nimi} on juba olemas (limiit …). Selle limiiti saad muuta kategooria lehel.“ (kaarti pole; olemasolevat Planeerija ei muuda).
- **Tekst (sõna-sõnalt tööriistast):** „Teen eelarve kategooria {nimi} limiidiga {limiit} € kuus. Kasutamata raha muutub {praegu} € → {pärast} €.“ (+ hoiatuse lause) või „Teen eelarve kategooria {nimi} ilma limiidita: kulud on näha, aga limiiti pole. Kasutamata raha jääb {praegu} €.“
- **Kaart:** „Uus eelarve kategooria {nimi}“, read Limiit („200 € kuus“ / „Limiteerimata“) ja Kasutamata raha („165 € → −35 €“), hoiatuse silt. Nupud **Kinnita** (kategooria luuakse, ikoon mudeli valitud, sobimatul `kviitung`) ja **Muuda** (eeltäidetud eelarve kategooria vorm; salvestamisel kaart uute andmetega, mõju arvutatakse uuesti). Pärast kinnitamist kaardil **Vaata eelarvet** → `/eelarve/:kategooria`; Teade „Eelarve kategooria {nimi} lisatud.“ + „Võta tagasi“.
- **Plaan:** `tyyp: "eelarve"` (`kategooriaId`, `nimi`, `limiit`, `aadress`), nimi „Uus eelarve kategooria: {nimi}“. „Võta tagasi“: kuludeta kategooria kustutatakse, kuludega läheb arhiivi (kulud jäävad selle nime alla).
- **Kontrollnäide (Kertu, vaba 1 265, kasutamata 165):** Ravi 200 € → 165 → −35, hoiatus „Eesmärkidele jääb vähem“; Ravi 100 € → 65, hoiatuseta; Ravi 400 € → −235, „Limiidid üle vaba raha“ (1 340 > 1 265); Trenn limiteerimata → 165, ikoon sport; „Toit 100 €“ → juba olemas.

### Plaanid (plaanide ajalugu)
- Plaane on kahte tüüpi:
  1. **Korrektuur:** muudab olemasolevaid summasid (R1 limiidid, R3 sissemakse, R4 lisatulu suunamine, R7 peatus). Rakendub kinnitamisel, Planeerija teeb muudatused äpis ise.
  2. **Uus eesmärk:** kui kasutaja tahab midagi osta, loob Planeerija selle järgi eesmärgi (R8; Auto voog).
  3. **Uus eelarve kategooria:** kasutaja soovil vestlusest (R9).
- Kõik kinnitatud plaanid on **plaanide ajaloos** (Planeeri → mutrivõti → „Plaanide ajalugu“, `/planeeri/plaanid`), mitte Ülevaates. Igal plaanil: **Vaata** (plaani leht), **Muuda** (vestlus; AI väljas nuppu pole) ja **Võta tagasi**.
- **Muuda:** vestlus algab küsimusega „Tahan muuta plaani „{nimi}“.“ Ostu-eesmärgi plaani saab muuta (aeg ja ootele); teisi plaane Planeerija ümber ei arvuta, vaid pakub kaarti „Võta tagasi“ ja ütleb, et uue soovituse leiab Planeeri lehelt.

## Olekud (kehtivad igale soovitusele)

1. **Soovitus:** kaart koos teksti, põhjenduse ja tegevustega.
2. **Mõtleb:** laadija (sama täpiring nagu 2r). Kasutatakse AI kihi puhul või pikema arvutuse ajal.
3. **Eelvaade:** mis muutub (kategooria, praegu, uus, vahe) ja nupud Kinnita / Muudan ise.
4. **Kinnitatud:** lühike teade koos nupuga "Võta tagasi".
5. **Tagasi võetud:** "Endised summad taastatud."
6. **Hiljem:** kaart kaob ja tuleb tagasi järgmisel päeval.
7. **Liiga vähe andmeid:** R6.
8. **Viga:** "Praegu ei saanud soovitust teha. Saad muuta ka ise." koos nupuga käsitsi muutmiseks.
9. **Soovitused välja lülitatud:** Planeeri vaates pole akent "Planeerija soovitab", vihjeread ja mulli märk kaovad. Planeerija, vestlus, arvutused ja staatused ("graafikus") jäävad alles.
10. **AI välja lülitatud:** vestlus on peidetud, soovitused kasutavad reeglikihi valmistekste.
