# "7" assistent – süsteemi kirjeldus

## Põhimõte

**Assistent ei arvuta, assistent selgitab.** Kõik numbrid tulevad `arvutused/` failide funktsioonidest. Assistent otsustab reeglite järgi, millal soovitus tekib, ja sõnastab selle inimlikult.

Assistent ehitatakse kahes kihis:

1. **Reeglikiht** (MVP, töötab alati): reeglid R1–R6 allpool. Kõik soovitused tulevad siit, ka ilma internetita.
2. **AI kiht** (lisa, pärast backendi): sõnastab reeglikihi soovitused loomulikumalt ja vastab planeerija vabale tekstile. AI saab ainult koondnumbreid (kategooriate summad, eesmärkide seis), mitte tehingute märkeid ega nimesid. AI päring käib alati läbi backendi. API-võti ei ole kunagi front-endi koodis.

## Kus assistent elab

**Kogu AI süsteem elab Planeeri all:** mobiilis tabiriba keskmine mull, veebis ülemise menüü keskmine punkt. Mujal äpis AI funktsioone ei ole, ainult vihjed, mis viivad Planeeri.

### Planeeri ülesehitus (ülalt alla)
1. **Päis:** pealkiri "Planeeri", paremal assistendi seadete ikoon.
2. **Assistent soovitab:** kõik aktiivsed soovitused (R1–R6) kaartidena prioriteedi järjekorras.
3. **Küsi assistendilt:** üks sisestusväli ("Küsi või kirjuta, mida soovid saavutada…") ja selle all kiirvalikud Auto, Reis, Kodu, Muu.
   - Kiirvalik käivitab planeerija voo (küsimused → variandid → kinnitus).
   - Vaba tekst avab vestluse (AI kiht).
4. **Minu plaanid:** kinnitatud plaanide ja muudatuste ajalugu (näiteks "Auto sissemakse · 9 kuud · 23.09" ja "Riided → Väljas söömine 40 € · 23.09"). Igaühe juures on "Vaata" ja "Võta tagasi".

### Assistendi seaded (Planeeri päise ikoonist)
- Lüliti "Näita soovitusi" (reeglikiht).
- Lüliti "AI sõnastus ja vestlus" (AI kiht). Väljas olekus töötavad soovitused ja planeerija edasi, vestlus on peidetud.
- Aken "Mida assistent näeb": kategooriate summad, eesmärkide seis ja palgapäev. Tehingute märkeid ja nimesid ei näe.
- "Lähtesta peidetud soovitused" ja "Kustuta vestluste ajalugu".

### Vihjed teistel ekraanidel
Teistel ekraanidel on ainult fakt ("40 € üle plaani", "veidi maas") ja väike vihjerida täpiringiga "Assistendil on ettepanek →", mis avab Planeeri õige soovituse juures. Planeeri mullil on väike täpp, kui on lugemata soovitusi.

### Vestlus (AI kiht)
- Kasutaja küsib vabas vormis, näiteks "Kas saan endale lubada 300 € telefoni?".
- Assistent vastab ainult `arvutused/` funktsioonide numbrite põhjal. Kui vastus nõuaks arvutust, mida süsteemis pole, ütleb ta seda ausalt.
- Kui vastus tähendab muudatust eelarves, näitab assistent vestluses soovituskaarti koos eelvaatega. Midagi ei muutu ilma kinnituseta.
- Teemaväliste küsimuste korral suunab ta viisakalt tagasi eelarve ja eesmärkide juurde. Investeerimisnõu ta ei anna.
- Ilma internetita: "Vabas vormis küsimused vajavad internetti. Soovitused ja planeerija töötavad edasi."
- Näidisvastus: "Sul on selle perioodi vaba raha 725 € ja palgapäevani 17 päeva. 300 € ostu järel jääb 425 €, ehk umbes 25 € päevas praeguse 43 € asemel. Mugavam oleks osta pärast palgapäeva või võtta osa summast Muu kategooriast (65 € puutumata)."

## Reeglid, mida assistent alati järgib

- Assistent ei muuda midagi ilma kasutaja kinnituseta. Iga muudatus on tagasivõetav.
- Iga soovituse juures on põhjendus ("Miks?").
- Soovituskaardid on ainult Planeeri vaates. Teistel ekraanidel on maksimaalselt üks vihjerida.
- "Hiljem" peidab soovituse järgmise päevani.
- Kaitstud kulusid (Toit ja püsikulud) assistent kunagi kärpida ei paku.
- Toon on soe ja lühike, ilma süüdistuseta. Mitte "Ületasid!", vaid "läks plaanist üle".
- Kui andmeid on liiga vähe, siis assistent vaikib (R6).

## Prioriteet

Planeeri vaates on soovitused järjekorras **R1 → R2 → R3 → R4**. R5 kuvatakse ainult siis, kui ükski R1–R4 ei kehti. Vihjerida teistel ekraanidel viitab alati sellele ekraanile kuuluvale soovitusele.

## Mõisted

- **Kuid tähtajani** = kalendrikuude vahe praegusest kuust tähtaja kuuni. (September 2026 → mai 2027 = 8; → juuni 2027 = 9.)
- **Vajalik kuine sissemakse** = (sihtsumma − kogutud) / kuid tähtajani.
- **Kasutamata raha** = vaba raha perioodis − kategooriate limiidid kokku − eesmärkide plaanitud sissemaksed kokku.
- **Kaitstud kulud** = Toit ja kõik püsikulud.

## Reeglid

### R1 · Limiit ületatud
- **Vihje:** Eelarve, kategooria detail, Ülevaade. **Kaart:** Planeeri.
- **Tingimus:** kategoorias kulutatud > limiit.
- **Arvutus:**
  1. ületus = kulutatud − limiit;
  2. doonor = kategooria, millel on suurim jääk (limiit − kulutatud), ei ole kaitstud ega see sama kategooria;
  3. kui doonori jääk ≥ ületus, siis pakutakse tõsta ületuse summa doonorilt ümber;
  4. kui ükski doonor ei kata ületust, pakutakse avada planeerija.
- **Tekst:** "{kategooria} läks plaanist üle {ületus} € võrra. {doonor} jäi sel perioodil {doonori jääk} € puutumata. Tõstame {ületus} € ümber?"
- **Tegevused:** Vaatame koos (eelvaade) · Hiljem
- **Kontrollnäide:** Väljas söömine 190 / 150 → ületus 40. Doonorid: Transport 55, Meelelahutus 80, Riided 100, Muu 65 (Toit on kaitstud). Doonor on Riided (100 ≥ 40). Tulemus: Riided 100 → 60, Väljas söömine 150 → 190. Limiidid kokku jäävad 940.

### R2 · Limiit läheneb
- **Vihje:** Eelarve, kategooria detail. **Kaart:** Planeeri.
- **Tingimus:** kulutatud ≥ 80% limiidist ja ≤ 100%.
- **Tekst:** "{kategooria} limiidist on alles {jääk} € ja perioodi lõpuni on {päevi} päeva."
- **Tegevused:** Selge · Vaata kategooriat
- **Näidisandmetes** seda hetkel ei esine. Disainis näidatakse seda ühe oleku näitena.

### R3 · Eesmärk graafikust maas
- **Vihje:** eesmärgi detail. Nimekirjas ja Ülevaates ainult staatus. **Kaart:** Planeeri.
- **Tingimus:** eesmärgil on tähtaeg ja plaanitud kuine sissemakse < vajalik kuine sissemakse.
- **Staatus:**
  - "graafikus": plaanitud ≥ 100% vajalikust;
  - "veidi maas": plaanitud 50–99% vajalikust;
  - "maas": alla 50%.
  - Tähtajata eesmärgil staatust pole.
- **Soovitus:** puudujääk = vajalik − plaanitud. Kui kasutamata raha ≥ puudujääk, pakutakse suunata puudujääk kasutamata rahast.
- **Tekst:** "{eesmärk} on graafikust veidi maas. Tähtajaks jõudmiseks on vaja {vajalik} € kuus, plaanis on {plaanitud} €. Sul jääb iga kuu {kasutamata} € kasutamata. Suuname sellest {puudujääk} € eesmärgile?"
- **Tegevused:** Suuna {puudujääk} € kuus · Hiljem
- **Kontrollnäide:** Uus diivan 1 560 / 3 000 €, tähtaeg juuni 2027. Puudu 1 440 €, kuid 9, vajalik 160 € kuus, plaanis 100 €. 100 / 160 = 62,5%, seega "veidi maas". Puudujääk on 60 €, kasutamata raha 165 € ≥ 60 €, seega pakutakse suunata 60 €.
- **Kontrollnäide 2:** Lissaboni reis 960 / 2 400 €, tähtaeg mai 2027. Puudu 1 440 €, kuid 8, vajalik 180 € kuus, plaanis 3 × 60 = 180 €. Staatus "graafikus", soovitust pole.

### R4 · Lisatulu on suunamata
- **Vihje:** Eelarve → Tulud. **Kaart:** Planeeri.
- **Tingimus:** ebaregulaarne tulu on laekunud, aga pole veel suunatud.
- **Soovituse valik:**
  1. eesmärk, mis on "veidi maas" või "maas";
  2. kui selliseid pole, siis Puhvrifond, kui see pole täis;
  3. muidu vaba raha.
- **Tekst:** "Said {summa} € lisatulu. Soovitan {eesmärk}: see on graafikust maas ja {summa} € vähendab igakuist vajadust {vana} €-lt {uus} €-le."
- **Tegevused:** Suuna soovitatud kohta · Vali ise
- **Kontrollnäide:** 180 € → Uus diivan (veidi maas). Pärast suunamist kogutud 1 740 €, puudu 1 260 €, 9 kuud, vajalik 140 € kuus (enne 160 €). Eesmärk 58%.

### R5 · Positiivne tagasiside
- **Kaart:** Planeeri, kui ükski R1–R4 ei kehti. Vihjet teistel ekraanidel pole.
- **Tingimus:** viimase 7 päeva keskmine kulu päevas < päevarütm (perioodis alles olev raha / päevi palgapäevani).
- **Tekst:** "Viimased 7 päeva kulutasid keskmiselt {keskmine} € päevas. See on alla sinu {päevarütm} € päevarütmi. Hästi läheb!"
- **Tegevused:** puuduvad (ainult teade), saab sulgeda.
- **Kontrollnäide:** 263 € / 7 = 37,57, ehk 38 € päevas. Päevarütm 725 / 17 = 42,65, ehk 43 €. 38 < 43, seega teade kuvatakse.

### R6 · Liiga vähe andmeid
- **Kaart:** Planeeri aknas "Assistent soovitab". Vihjeid teistel ekraanidel pole.
- **Tingimus:** perioodis on alla 3 tehingu või on möödunud alla 3 päeva.
- **Tekst:** "Paari päeva pärast oskan sulle soovitusi anda. Seni lisa kulusid nagu tavaliselt."
- **Tegevused:** puuduvad.

## Olekud (kehtivad igale soovitusele)

1. **Soovitus:** kaart koos teksti, põhjenduse ja tegevustega.
2. **Mõtleb:** laadija (sama täpiring nagu 2r). Kasutatakse AI kihi puhul või pikema arvutuse ajal.
3. **Eelvaade:** mis muutub (kategooria, praegu, uus, vahe) ja nupud Kinnita / Muudan ise.
4. **Kinnitatud:** lühike teade koos nupuga "Võta tagasi".
5. **Tagasi võetud:** "Endised summad taastatud."
6. **Hiljem:** kaart kaob ja tuleb tagasi järgmisel päeval.
7. **Liiga vähe andmeid:** R6.
8. **Viga:** "Praegu ei saanud soovitust teha. Saad muuta ka ise." koos nupuga käsitsi muutmiseks.
9. **Soovitused välja lülitatud:** Planeeri vaates pole akent "Assistent soovitab", vihjeread ja mulli märk kaovad. Planeerija, vestlus, arvutused ja staatused ("graafikus") jäävad alles.
10. **AI välja lülitatud:** vestlus on peidetud, soovitused kasutavad reeglikihi valmistekste.

## Planeerija · Auto (arvutused failis `arvutused/planeerija.js`)

Voog: `/planeeri/auto/1`–`/5` (küsimused) → `/motleb` (~1,5 s) → `/tulemus` (1e) → `/variant` (2s) → `/kinnitatud` (2t).

**Küsimused (disaini järjekord):**
1. Sissemakse summa (vaikimisi 3 000 €).
2. Millal: 6 / 9 / 12 kuu pärast või „Paindlik“ (vaikimisi 9).
3. Millest oleksid nõus vähem kulutama: kõik mittekaitstud kategooriad (Väljas söömine, Transport, Meelelahutus, Riided, Muu) oma limiitidega, mitu valikut (vaikimisi Väljas söömine, Meelelahutus, Riided). Lukus: Toit ja Püsikulud.
4. Auto igakuised kulud (liising 220, kütus 90, kindlustus 35 = 345 €, muudetavad): „Jah, arvesta sisse“ / „Ainult sissemakse“.
5. Säästud: „Ei“ (vaikimisi, annab disaini numbrid) või „Jah, kasuta 500 € säästudest“ (suurima jäägiga mittepõhikontolt, Kertul Säästukonto).

**Reeglid:**
- **Kasutamata raha** = vaba raha − kategooriate limiidid − kasutaja enda plaanitud sissemaksed (ühisel eesmärgil ainult tema osa). Kontroll: 1265 − 940 − (100 + 60 + 0) = **165**.
- **Vajalik summa** = sihtsumma − säästudest võetud summa (0 või 500). Kontroll: 3000 → 3000; säästudega 2500.
- **Kuine summa** = vajalik summa / kuud, **ümardatud üles** täiseuroni (eesmärk täitub kindlasti). Kontroll: 3000/6 = **500**, 3000/9 = 333,33 → **334** (334 × 9 = 3006 ≥ 3000), 3000/12 = **250**; 2500/9 = 277,8 → **278**.
- **Kärped kokku** = kuine summa − kasutamata raha (mitte alla 0). Kontroll: 500 − 165 = 335, 334 − 165 = 169, 250 − 165 = 85.
- **Jaotus:** kärbitakse ainult kasutaja valitud kategooriaid, igast sama protsent (kärbe = kärped kokku × limiit / valitud limiidid kokku). Täiseurodeks: kõigepealt allapoole, ülejäänud eurod suurima murdosaga kategooriatele, nii et summa klapib täpselt.
- **Piir 60%:** ükski kategooria ei lange alla 40% algsest limiidist. Kui variant ei mahu piiri sisse, on see keelatud tekstiga „Selleks vali rohkem kategooriaid või pikem aeg“.
- **Kontrollnäited:**
  - 3 valitud (150 + 120 + 100 = 370): Kiire 335 (90,5%) → **keelatud**; Tasakaalus 169 → −68 / −55 / −46, uued **82 / 65 / 54**; Mugav 85 → −34 / −28 / −23, uued 116 / 92 / 77.
  - Kõik 5 valitud (590): Kiire 335 (56,8%) → lubatud, −85 / −68 / −68 / −57 / −57, uued **65 / 52 / 52 / 43 / 43**.
  - Säästudega (2500), 3 valitud: Kiire 417 (kärped 252, keelatud), Tasakaalus 278 (kärped 113), Mugav 209 (kärped 44).
- **Valmis:** tänane kuu + kuud. Kontroll: september 2026 + 6 = märts 2027, + 9 = juuni 2027, + 12 = september 2027.
- **Soovitatud variant:** kasutaja valitud aeg (6/9/12), kui see on lubatud; „Paindlik“ või keelatud valiku korral esimene lubatud järjekorras Tasakaalus, Mugav, Kiire. Kontroll: valik 9 → Tasakaalus; valik 6 (Kiire keelatud) → Tasakaalus.
- **Seni jaotamata raha** (2s tabelis) = kasutamata raha, aga mitte üle kuise summa. Kontroll: 165.
- **Pärast ostu jääb vaba raha** = vaba raha − auto igakuised kulud (kui arvestatakse). Kontroll: 1265 − 345 = **920**; „Ainult sissemakse“ → 1265.
- **Kinnitamisel:** valitud kategooriate limiidid = uued limiidid; luuakse eesmärk „Auto“ (sihtsumma = sissemakse, kogutud = säästudest võetud summa, tähtaeg = valmis kuu, plaanitud kuus = kuine summa, järgmine vaba värv); säästude korral väheneb säästukonto jääk 500 €. „Võta tagasi“ taastab kõik endised andmed.

## Näidisandmed, mida assistent vajab

- Eesmärkide plaanitud kuised sissemaksed: Uus diivan 100 €, Lissaboni reis 60 € inimese kohta (kokku 180 €), Puhvrifond 0 €.
- Kasutamata raha: 1 265 − 940 − 160 = 165 € (sama number nagu planeerijas).
- Viimase 7 päeva kulud: 27, 22, 41, 17, 67, 55, 34, kokku 263 €.
