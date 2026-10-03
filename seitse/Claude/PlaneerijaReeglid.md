# Planeerija reeglid (R1–R8)

Siin on kõik Planeerija reeglid: mida Planeerija alati järgib, soovituste järjekord, mõisted, reeglid R1–R8, plaanid ja soovituse olekud.
Üldine kirjeldus (kus Planeerija elab, vestlus, kood, Auto voog) on failis `ASSISTENT.md`.
Reeglikihi kood: `src/arvutused/assistent.js` (R1–R7) ja `src/arvutused/planeerija.js` (`ost()`, R8).

## Mida Planeerija alati järgib

- Assistent ei muuda midagi ilma kasutaja kinnituseta. Iga muudatus on tagasivõetav.
- Iga soovituse juures on põhjendus ("Miks?").
- Soovituskaart (Kinnita) on Planeeri lehel ja vestluses; teistes tabides on soovitus kastina (silt „Soovitus“, tekst ja vihjerida vestlusesse), tuludes vihjereana.
- "Hiljem" peidab soovituse järgmise päevani.
- Kaitstud kulusid (Toit ja püsikulud) assistent kunagi kärpida ei paku.
- Toon on soe ja lühike, ilma süüdistuseta. Mitte "Ületasid!", vaid "läks plaanist üle".
- Kui andmeid on liiga vähe, siis assistent vaikib (R6).

## Prioriteet

Planeeri vaates on soovitused järjekorras **R1 → R2 → R3 → R4**. R5 kuvatakse ainult siis, kui ükski R1–R4 ei kehti (ka siis, kui need on „Hiljem“ abil peidetud). R6 korral näidatakse ainult R6 kaarti. Vihjerida teistel ekraanidel viitab alati sellele ekraanile kuuluvale soovitusele. R7 kaart tuleb R3 kaardi asemel.

## Mõisted

- **Kuid tähtajani** = kalendrikuude vahe praegusest kuust tähtaja kuuni. (September 2026 → mai 2027 = 8; → juuni 2027 = 9.)
- **Vajalik kuine sissemakse** = (sihtsumma − kogutud) / kuid tähtajani.
- **Kasutamata raha** = vaba raha perioodis − kategooriate limiidid kokku − eesmärkide plaanitud sissemaksed kokku.
- **Püsiv kasutamata raha** (R8) = vaba raha ainult püsivast tulust − kategooriad (üle limiidi olev tegeliku kuluga) − eesmärkide kuised sissemaksed. Ühekordne lisatulu siia ei lähe.
- **Kaitstud kulud** = Toit ja kõik püsikulud.

## Reeglid

### R1 · Limiit ületatud
- **Kast:** Eelarve, kategooria detail (Ülevaates ainult kategooria hoiatus). **Kaart:** Planeeri, vestlus.
- **Tingimus:** kategoorias kulutatud > limiit.
- **Arvutus:**
  1. ületus = kulutatud − limiit;
  2. doonor = kategooria, millel on suurim jääk (limiit − kulutatud), ei ole kaitstud, ei ole ise üle limiidi ega see sama kategooria;
  3. kui doonori jääk ≥ ületus, siis pakutakse tõsta ületuse summa doonorilt ümber;
  4. kui ükski doonor ei kata ületust, on kaart ainult faktiga: „{kategooria} läks plaanist üle {ületus} € võrra. Ühestki kategooriast ei jätku, et seda katta.“, tegevused „Vaata kategooriat“ · „Hiljem“ (planeerijasse ei suunata, see oskab ainult Autot).
- Mitu ületatud kategooriat → iga kategooria eraldi kaart, suurem ületus ees.
- **Tekst:** "{kategooria} läks plaanist üle {ületus} € võrra. {doonor} jäi sel perioodil {doonori jääk} € puutumata. Tõstame {ületus} € ümber?"
- **Põhjendus (Miks?):** „Kategoorias {kategooria} on kulunud {kulutatud} € {limiit} €-st. Kategoorias {doonor} pole sel perioodil kulusid olnud ja palgapäevani on {päevi} päeva. Limiitide kogusumma ei muutu.“ (kui doonoril on kulusid: „Kategoorias {doonor} on kulunud {x} € {limiit} €-st ja …“)
- **Tegevused:** Vaatame koos (eelvaade) · Hiljem
- **Kontrollnäide:** Väljas söömine 190 / 150 → ületus 40. Doonorid: Transport 55, Meelelahutus 80, Riided 100, Muu 65 (Toit on kaitstud). Doonor on Riided (100 ≥ 40). Tulemus: Riided 100 → 60, Väljas söömine 150 → 190. Limiidid kokku jäävad 940.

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
- **Kontrollnäide:** 263 € / 7 = 37,57, ehk 38 € päevas. Päevarütm 725 / 17 = 42,65, ehk 43 €. 38 < 43, seega teade kuvatakse.

### R6 · Liiga vähe andmeid
- **Kaart:** Planeeri aknas "Planeerija soovitab". Vihjeid teistel ekraanidel pole.
- **Tingimus:** perioodis on alla 3 kulu või perioodi algusest on möödunud alla 3 päeva (päev perioodis ≤ 3).
- **Tekst:** "Paari päeva pärast oskan sulle soovitusi anda. Seni lisa kulusid nagu tavaliselt."
- **Tegevused:** puuduvad.
- **Kontrollnäide:** uus kasutaja (tehinguid pole) → ainult R6; 11.09 (perioodi 2. päev) → ainult R6.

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

### R8 · Ost (vestluses): ostust saab eesmärk
- **Kus:** ainult vestluses, kui kasutaja tahab midagi osta („Kas saan endale lubada 300 € telefoni?“, „Tahan osta 1000 € sülearvuti 3 kuuga“). Planeeri kaarti ega vihjet pole. Vestlus kasutab R8-t, oma arvutusloogikat serveris ega vestluses pole.
- **Põhimõte:** Planeerija ei kärbi ostu jaoks limiite. Ta loob ostust **eesmärgi**, mille kuumakset jõuab kasutaja maksta ka järgmistel kuudel: kuumakse tuleb ainult **püsivast** rahast. Ühekordne lisatulu (näiteks 1000 € lisatööst) läheb eesmärgile kohe ühe korra, aga kuumakset ei suurenda.
- **Sisend:** ostu summa X, nimi (mida ostetakse, kui öeldi), soovitud aeg kuudes (kui öeldi), ootele lubatud eesmärgid (kui kasutaja vastas prioriteedi küsimusele, vähem tähtis ees).
- **Mõisted:**
  - **Püsiv kasutamata raha** (`pysivKasutamata()`) = vaba raha ainult ette arvestatud tuluallikatest (palk; lisatöö ja tulumaksutagastus mitte) − püsikulud − kategooriad − eesmärkide kuised sissemaksed (`kuinePlaan()`). Kategooria, mis on juba üle limiidi, läheb arvesse tegeliku kuluga (nii palju kulub päriselt).
  - **Kohe** = suunamata lisatulud (R4 tehingud) järjest, kuni ostu summani (viimasest ainult vajalik osa). **Jääk** = X − kohe.
  - **Kiireim** = jääk / püsiv kasutamata, ülespoole täiskuuni.
- **Tulemus (järjekorras):**
  0. **„vale_summa“:** X ≤ 0. Planeerija palub kirjutada positiivse summa.
  1. **„kohe“:** lisatulu katab kogu ostu (jääk 0). Eesmärk tehakse ja täidetakse kohe, kuumakset pole.
  2. Aeg = soovitud kuud või kiireim. **Kuumakse** = `kuuSumma(jääk, kuud)` (ülespoole täiseuroni), **tähtaeg** = `valmisKuu(tana, kuud)`. **Puudu** = kuumakse − püsiv kasutamata.
  3. **„eesmark“:** puudu 0 (kuumakse mahub). Kaart: uus eesmärk, kuumakse, lisatulu kohe; **Kinnita** · **Hiljem**.
     - **Vähe vaba raha** (`vahaVaba`): kuumakse võtab vähemalt 90% püsivast kasutamata rahast (`VABA_HOIATUS`), aga mitte kõike. Planeerija ütleb, kui palju vabaks jääb, ja küsib suunavalt: „… aga vabaks jääks ainult {jääb} € kuus. Kas tahad mõnda limiiti vähendada või koguda pikema ajaga?“ Kaart jääb (kokkuvõttes „Vabaks jääb ainult {jääb} € kuus.“). Nupud: **„Vaata limiite“** (avab Eelarve), **„{kuud + 1} kuuga“** (sama ost pikema ajaga), „Kuidas mu eesmärgid graafikus on?“.
  3a. **„kogu_vaba“** (suur ost): kuumakse mahub, aga võtab kogu püsiva kasutamata raha (kuumakse ≥ püsiv kasutamata). Ülempiiri pole: Planeerija ütleb numbrid ausalt (mitu kuud, mitu € kuus) ja lisab lause „Siis ei jääks midagi teistele eesmärkidele.“ Kaarti pole; kiirvastuse nupp **„Tee sellest eesmärk“** avab Auto voo (`/planeeri/auto/1`, sissemakse = ostu summa), kus kasutaja valib aja ja kärped. Plaani muutmisel („Muuda“) on „kogu_vaba“ tavaline kaart sama lisalausega.
  4. **„kusi_prioriteeti“:** soovitud ajaga ei mahu (või püsivat kasutamata raha pole) ja mõnel eesmärgil on sissemakse. Planeerija küsib, millise eesmärgi võiks selleks ajaks ootele panna. Nupud: kuni 2 eesmärki ja „N kuuga, ilma ooteta“ (kiireim) või „Ei ühtegi“.
  5. **Ootele** (kasutaja vastas eesmärkide nimedega): eesmärgid järjest, vähem tähtis ees. Kuni puudu on kaetud: eesmärgi sissemakse **peatatakse** (külmutatakse) tähtajani; viimase eesmärgi sissemakset **vähendatakse** ainult puuduva summa võrra (`ajutineVahendus`, lõpeb ise tähtajal). Kui puudu kaetud → „eesmark“ koos ootele ridadega.
  6. **„ei_jatku_ajaga“:** ka ootele panemisega jääb puudu (või sissemakseid pole). Planeerija ütleb, mitme kuuga see mahub (ootele panemisega ja ilma); nupud „N kuuga, eesmärgid ootel“ ja „N kuuga, ilma ooteta“.
  7. **„pole_vaba“:** püsivat kasutamata raha pole ja eesmärkidel pole sissemakseid, mida ootele panna. Planeerija soovitab enne eelarve kategooriad üle vaadata. Muudatust pole.
- **Arvutus:** `ost(soov, seis)` ja `pysivKasutamata()` failis `arvutused/planeerija.js` (kasutab `kuinePlaan()`, `kuuSumma()`, `valmisKuu()`). `soov = { summa, kuud, ootele }`, `seis = { vabaRaha, kategooriad, eesmargid, lisatulud, tana }`. Tagastab `{ tulemus, summa, kohe, kohetehingud, jaak, kasutamata, kuud, kuus, tahtaeg, puudu, kiireim, kiireimOotega, kandidaadid, ootele: [{ eesmarkId, nimi, praegu, uus, kuni }] }`.
- **Kinnitamine:** `rakendaSoovitus()` reegliga R8 → uus eesmärk (`ikoon "buy"`, sihtsumma X, kuumakse, tähtaeg), lisatulu kohe sinna (`suunaTulu`), ootele read (peatus `peatatudKuni` või `ajutineVahendus`). Plaan „ost“ plaanide ajalukku; Teade „Eesmärk {nimi} loodud.“ + „Võta tagasi“.
- **Võta tagasi:** lisatulu tagasi suunamata, ootele pandud eesmärgid tagasi, eesmärk kustutatakse.
- **Plaani muutmine** (plaanide ajalugu → „Muuda“ → vestlus): sama arvutus eesmärgi ülejäänud summaga (sihtsumma − kogutud), uue aja ja ootele valikuga (`muuda_ostu_plaani`). Arvutuses pole selle eesmärgi enda kuumakset ega plaani varem ootele pandud eesmärkide ootel olekut; lisatulu enam ei kasutata. Kinnitamine muudab sama eesmärgi kuumakset ja tähtaega; plaan jätab eelmise kuju meelde ja „Võta tagasi“ taastab selle.
- **Tekstid** (tööriist annab lause valmis, Planeerija kasutab seda sõna-sõnalt):
  - **„eesmark“:** „Teen sellest eesmärgi „{nimi}“ ({X} €). Lisatulust läheb kohe {kohe} €. Ülejäänud {jääk} € kogud {kuud} kuuga, {kuus} € kuus, nii on raha koos {kuuks aasta}. [Kuni selleni on eesmärgi {A} sissemaksed ootel ja eesmärgi {B} sissemakse {uus} € kuus (praegu {praegu} €).] Kuumakse mahub sinu püsivasse vabasse rahasse ({kasutamata} € kuus), nii jõuad seda ka järgmistel kuudel maksta.“
  - **„eesmark“, vähe vaba raha:** „… nii on raha koos {kuuks aasta}. Kuumakse mahub sinu püsivasse vabasse rahasse ({kasutamata} € kuus), aga vabaks jääks ainult {jääb} € kuus. Kas tahad mõnda limiiti vähendada või koguda pikema ajaga?“
  - **„kogu_vaba“:** „Lisatulust läheb kohe {kohe} €. Ülejäänud {jääk} € kogud {kuud} kuuga, {kuus} € kuus, nii on raha koos {kuuks aasta}. Siis ei jääks midagi teistele eesmärkidele.“ Nupud „Tee sellest eesmärk“, „Kuidas mu eesmärgid graafikus on?“.
  - **„kohe“:** „Lisatulust saadud raha katab kogu ostu: teen eesmärgi „{nimi}“ ja kannan sinna kohe {kohe} €. Igakuist makset pole vaja.“
  - **„kusi_prioriteeti“:** „Lisatulust läheb kohe {kohe} €. Ülejäänud {jääk} € {kuud} kuuga tähendaks {kuus} € kuus, aga püsivast vabast rahast jääb {kasutamata} € kuus. Kas mõne eesmärgi võiks selleks ajaks ootele panna? Ilma selleta kulub {kiireim} kuud.“
  - **„ei_jatku_ajaga“:** „Ka siis jääks {kuud} kuuga puudu {puudu} € kuus. Nende eesmärkide ootele panemisega kulub {kiireim ootega} kuud. Ilma ootele panemata kulub {kiireim} kuud.“
  - **„pole_vaba“:** „Praegu ei jää sul püsivast vabast rahast iga kuu midagi üle ja eesmärkidel pole sissemakseid, mida ootele panna. Vaata enne eelarve kategooriad üle: kui mõnest limiidist jääb raha üle, saame ostu planeerida.“
  - Kaart: „Uus eesmärk {nimi}: {X} €, tähtaeg {kuu aasta}.“, read „{nimi} (kuus) 0 → {kuus}“ ja ootele eesmärgid (praegu → uus), kokkuvõte „Lisatulust läheb kohe {kohe}. Kuumakse mahub püsivasse vabasse rahasse ({kasutamata} kuus).“
- **Kontrollnäited** (näidisandmed, tana 23.09.2026: püsiv vaba raha 2100 − 835 = 1265; kategooriad 940 + Väljas söömise ületus 40 = 980; sissemaksed diivan 100 + Lissabon 60 + Puhvrifond 0 = 160 → **püsiv kasutamata 125 €**; suunamata lisatulu Lisatöö 180 €):
  - **300 € telefon:** kohe 180, jääk 120, 1 kuu, 120 € kuus, tähtaeg oktoober 2026 → „eesmark“; vabaks jääb 5 € (120 ≥ 90% × 125 = 112,5) → hoiatus, nupud „Vaata limiite“, „2 kuuga“.
  - **300 € telefon 2 kuuga:** 60 € kuus, tähtaeg november 2026, vabaks jääb 65 € → hoiatust pole.
  - **1000 €:** kohe 180, jääk 820, 7 kuud, 118 € kuus (820 / 7 = 117,1 → 118), tähtaeg aprill 2027; vabaks jääb 7 € → hoiatus.
  - **1000 € 3 kuuga:** 274 € kuus, puudu 149 → „kusi_prioriteeti“ (nupud Uus diivan, Lissaboni reis, 7 kuuga, ilma ooteta).
  - **… ootele „Uus diivan ja Lissaboni reis“:** diivan 100 → 0 (peatus kuni 01.12.2026), Lissabon 60 → 11 (vähendus 49) → „eesmark“, tähtaeg detsember 2026.
  - **… ootele ainult „Uus diivan“:** puudu 49 → „ei_jatku_ajaga“, ootega 4 kuud, ilma 7 kuud.
  - **100 € kingad:** lisatulu katab → „kohe“.
  - **10 000 € auto:** kohe 180, jääk 9 820, 79 kuud (9 820 / 125 = 78,6 → 79), 125 € kuus (9 820 / 79 = 124,3 → 125) = kogu püsiv kasutamata → „kogu_vaba“, tähtaeg aprill 2033; „Tee sellest eesmärk“ → Auto voog sissemaksega 10 000 €.
  - **Muuda (telefon 1 kuu → 2 kuuga):** jääk 120, 60 € kuus, tähtaeg november 2026; „Võta tagasi“ → 120 € kuus, oktoober 2026.
- Vanad R8 plaanid (kärbitud limiidid, „Ost 300 €: limiidid väiksemaks“) jäävad ajalukku ja nende „Võta tagasi“ töötab edasi.

### Plaanid (plaanide ajalugu)
- Plaane on kahte tüüpi:
  1. **Korrektuur:** muudab olemasolevaid summasid (R1 limiidid, R3 sissemakse, R4 lisatulu suunamine, R7 peatus). Rakendub kinnitamisel, Planeerija teeb muudatused äpis ise.
  2. **Uus eesmärk:** kui kasutaja tahab midagi osta, loob Planeerija selle järgi eesmärgi (R8; Auto voog).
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
