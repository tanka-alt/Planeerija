# "7" assistent – süsteemi kirjeldus

## Põhimõte

**Kasutajale nimetatakse assistenti alati „Planeerijaks“** (et: Planeerija, en: Planner): äpis pole eraldi „assistenti“, soovitused tulevad Planeerijalt ehk äpilt endalt. Koodis ja failinimedes jääb „assistent“ (`assistent.js`, `ASSISTENT.md`, `SoovitusKaart`).

**Assistent ei arvuta, assistent selgitab.** Kõik numbrid tulevad `arvutused/` failide funktsioonidest. Assistent otsustab reeglite järgi, millal soovitus tekib, ja sõnastab selle inimlikult.

Assistent ehitatakse kahes kihis:

1. **Reeglikiht** (MVP, töötab alati): reeglid R1–R8 allpool (R8 ainult vestluses). Kõik soovitused tulevad siit, ka ilma internetita.
2. **AI kiht** (lisa, pärast backendi): sõnastab reeglikihi soovitused loomulikumalt ja vastab planeerija vabale tekstile. AI saab ainult koondnumbreid (kategooriate summad, eesmärkide seis), mitte tehingute märkeid ega nimesid. AI päring käib alati läbi backendi. API-võti ei ole kunagi front-endi koodis.

## Kus assistent elab

**Kogu AI süsteem elab Planeeri all:** mobiilis tabiriba keskmine mull, veebis ülemise menüü keskmine punkt. Mujal äpis AI funktsioone ei ole, ainult vihjed, mis viivad Planeeri.

### Kaks vaadet (09.10, AI sees)
- **Planeeri tab** (mobiilis keskmine mull, veebis menüü, Ülevaate kiirtegevus „Planeeri“) avab vestluse: üleval kompaktne hall kast „Planeerija soovitab“ ühe ettepanekuga (R1–R4, R7; juhuslik, vahetub iga avamisega; valges kaardis ainult tekst ja üks hall nupp, nt „Vaata kategooriat“, „Vaatame koos“, „Suuna 60 € kuus“; „Selge“ / „Hiljem“ ja „Miks?“ on lingi vaates; mobiilis nupp teksti all, veebis samal real paremal), selle all „Tere, {nimi}! Olen Planeerija. …“ ja valmisküsimused (Kas saan lubada 300 € ostu?, Kuidas mu eesmärgid graafikus on?, Kuhu suunata lisatulu?). Kasti „Vaatame koos“ (R1, R7) toob soovituse vestlusesse kaardina (read, Kinnita) ja kast kaob; „Suuna …“ / „Tee limiteerimata“ kinnitab kohe. Küsimusega läheb serverisse taustainfona kaasa, mis ettepanek kastis on. `/planeeri` suunab `/planeeri/vestlus`.
- **Link „Planeerijal on ettepanek →“** (soovituse kast Eelarves, Eesmärkides, Ülevaates; Tuludes vihjerida) avab vestluse ainult selle soovituse kaardiga, tervitust pole: põhjendus on kaardi „Miks?“ all kohe lahti, kaart (kinnitatav: read ja „Kinnita“ / „Hiljem“; muu, nt R2: soovituse enda nupud „Selge“ / „Vaata kategooriat“). Sealt saab edasi küsida: küsimusega läheb serverisse kaasa, millise ettepaneku kohta küsitakse (ekraanil kasutaja enda tekst).
- Planeerija seaded ja plaanide ajalugu: vestluse päise „…“ → „Planeerija seaded“. Planeeri tabi avamine märgib soovitused nähtuks (mulli täpp kaob).
- **AI väljas** ja demo olekud (`/planeeri?olek=korras`, `?olek=uus`): allpool kirjeldatud Planeeri leht.

### Planeeri ülesehitus (ülalt alla; AI väljas ja demo olekud)
1. **Päis:** pealkiri "Planeeri", paremal Planeerija seadete ikoon (mutrivõti; praegu keelatud, seaded tulevad K1-ga).
2. **Planeerija soovitab:** üks soovitus korraga: lehe avamisel juhuslik valik aktiivsete R1–R4 / R7 seast (iga avamine võib näidata teist), vihjereast tulles (`#soovitus-…`) just see. R5 ja R6 nagu enne. Teised soovitused on oma tabides (vt allpool).
3. **Küsi Planeerijalt:** AI sees: ainult sisestusväli (teemasid selle all pole); AI väljas: tekst ja teemad. Disainis üks sisestusväli ("Küsi või kirjuta, mida soovid saavutada…") ja selle all kiirvalikud Auto, Reis, Kodu, Muu. Praegu on vaba teksti asemel tekst „Mida soovid saavutada?“ ja teemad (Auto töötab, Reis/Kodu/Muu „Tulekul“); vaba tekst tuleb vestlusega (K6).
   - Kiirvalik käivitab planeerija voo (küsimused → variandid → kinnitus).
   - Vaba tekst avab vestluse (AI kiht).
4. **Plaanide ajalugu** (mutrivõti → „Plaanide ajalugu“, `/planeeri/plaanid`; Planeeri tabis plaane ainult koostatakse): kinnitatud plaanide ja muudatuste ajalugu (näiteks "Auto sissemakse · 9 kuud · 23.09" ja "Riided → Väljas söömine 40 € · 23.09"). Igaühe juures on "Vaata", "Muuda" (vestlus) ja "Võta tagasi". Plaanide tüübid ja muutmine: `PlaneerijaReeglid.md` → „Plaanid“.

### Planeerija seaded (Planeeri päise ikoonist, K1)
- Lüliti "Näita soovitusi" (reeglikiht).
- Lüliti "AI sõnastus ja vestlus" (AI kiht). Väljas olekus töötavad soovitused ja planeerija edasi, vestlus on peidetud. Praegu „Tulekul“ (K6).
- Aken "Mida Planeerija näeb": kategooriate summad, eesmärkide seis ja palgapäev. Tehingute märkeid ja nimesid ei näe.
- "Lähtesta peidetud soovitused" (töötab) ja "Kustuta vestluste ajalugu" (tuleb vestlusega, K6).
- Seaded on localStorage'is (võti `"planeerijaSeaded"`).

### Soovitused oma tabides
Iga soovitus on selle tabi juures, mida see puudutab: kast (`PlaneerijaSoovitusKast`): helehall silt **„Soovitus“**, kollase hüüumärgiga soovituse tekst ja vihjerida **„Planeerijal on ettepanek →“** (väike logo), mis avab vestluse, kus Planeerija jätkab selle teemaga (põhjendus ja kaart Kinnita / Hiljem; AI väljas: Planeeri leht selle kaardi juures).
- R1 (üle limiidi) ja R2 (limiit läheneb): Eelarve lehel kategooriate all (R1 asendab üle plaani fakti kasti) ja kategooria lehel.
- R3 ja R7: eesmärkide lehel selle eesmärgi kaardi all ja eesmärgi lehel.
- R4 (tulu): jääb Tuludesse nagu enne: suunamise aken ja vihjerida „Planeerijal on ettepanek →“ (Planeeri lehele selle kaardi juurde).
- Ülevaates on üks soovituse kast selle osa all, millega see seostub (limiidid ja lisatulu: eelarve kategooriate all; eesmärgid: eesmärkide all): kõige tähtsam aktiivne ettepanek (R1 → R2 → R3/R7 → R4, mitte R5/R6), sama `PlaneerijaSoovitusKast` mis teistes tabides (09.10 kasutaja soov; E9b-s olid Ülevaatest vihjed ära võetud). Lisaks annab ettepanekust teada Planeeri mulli täpp.

### Vestlus (AI kiht)
- Kasutaja küsib vabas vormis, näiteks "Kas saan endale lubada 300 € telefoni?".
- Assistent vastab ainult `arvutused/` funktsioonide numbrite põhjal. Kui vastus nõuaks arvutust, mida süsteemis pole, ütleb ta seda ausalt.
- Ostu küsimusele vastab R8 („Ost“, tööriist `kas_saan_osta`). Muudatusi pakub vestlus ainult reeglikihi tüüpidena: aktiivne soovitus R1, R3, R4 või R7 (`vaata_soovitusi` → `paku_soovitust(id)`, front-end leiab selle oma `aktiivsedSoovitused` hulgast) ja R8 kärped. Kinnitamine käib sama funktsiooniga nagu Planeeri soovitused (`rakendaSoovitus()`, „Minu plaanid“, „Võta tagasi“).
- **Turvavõrk:** kasutaja ei näe kunagi toorest errorit. Kui ükski tööriist ei sobi või küsimus on teemaväline / mõttetu / investeerimine, ütleb Planeerija seda ausalt ja pakub nupud „Kas saan lubada ostu?“, „Kuidas mu eesmärgid graafikus on?“, „Kuhu suunata lisatulu?“ (server lisab need ise, kui mudel nuppe ei pakkunud). Tehniline viga (server ei vasta, Gemini 429, 20 s aegumine, vigane vastus): „Planeerija ei saanud praegu vastata. Proovi uuesti.“ + „Proovi uuesti“. Testid: `TESTID_PLANEERIJA.md`.
- Kui vastus tähendab muudatust eelarves, näitab assistent vestluses soovituskaarti koos eelvaatega. Midagi ei muutu ilma kinnituseta.
- Teemaväliste küsimuste korral suunab ta viisakalt tagasi eelarve ja eesmärkide juurde. Investeerimisnõu ta ei anna.
- Ilma internetita: "Vabas vormis küsimused vajavad internetti. Soovitused ja planeerija töötavad edasi."
- Näidisvastus (enne 05.10, kui suunamata lisatulu polnud vaba raha sees; nüüd alles 905 €): "Sul on selle perioodi vaba raha 725 € ja palgapäevani 17 päeva. 300 € ostu järel jääb 425 €, ehk umbes 25 € päevas praeguse 43 € asemel. Mugavam oleks osta pärast palgapäeva või võtta osa summast Muu kategooriast (65 € puutumata)."

## Reeglid

Planeerija reeglid on failis `PlaneerijaReeglid.md`: mida Planeerija alati järgib, soovituste prioriteet, mõisted, R1–R8, plaanid ja soovituse olekud.

## Kood (`arvutused/assistent.js`)

- `soovitused(andmed, tana, peidetud)` tagastab aktiivsed soovitused prioriteedi järjekorras. `andmed` = { kasutaja, kategooriad, tehingud, eesmargid, tuluallikad, pysikulud }; `peidetud` = { soovituse id: kuupäev, milleni see on peidetud } (Provider loeb selle localStorage'ist, võti `"peidetudSoovitused"`, funktsioon `peidaSoovitus(id, kuni)`).
- Soovituse kuju: `{ id, reegel, tekst: { voti, muutujad }, pohjendus: { voti, muutujad }, tegevused, muudatused, vihjed, kategooriaId / eesmarkId / tehingId }`.
  - `id`: `"r1-valjas_soomine"`, `"r2-toit"`, `"r3-1"` (eesmärgi id), `"r4-15"` (tehingu id), `"r5"`, `"r6"`, `"r7-1"` (maas oleva eesmärgi id). Vihjerida viib aadressile `/planeeri#soovitus-` + id.
  - Muutujates on summad arvudena (leht vormindab keele järgi), `count` on päevad või kuud (ainsus/mitmus), `protsent` arv, kategooriad kujul `{ id, nimi }` (vaikekategooria nimi tõlgitakse lehel), eesmärgi nimi tekstina.
  - `tegevused`: `{ tyyp, voti, muutujad, peidaKuni, aadress }`; `tyyp` on "eelvaade", "kinnita", "hiljem", "selge", "vaata", "vali_ise" või "sulge".
  - `muudatused`: mida kinnitamine teeb. R1: `{ kategooriad: [{ id, nimi, praegu, uus }], limiididKokku }`; R3: `{ eesmargid: [{ id, plaanitudKuus: { praegu, uus } }], kasutamata: { praegu, uus } }`; R4: `{ suuna: { tehingId, summa, eesmarkId }, eesmark }` (eesmarkId null = vaba raha); R7: `{ kuud, kuni, peata: { eesmarkId, nimi, tahtajata, kuus: { praegu, uus } }, saaja: { eesmarkId, nimi, kuus, staatus: { praegu, uus }, lisa: { summa, kuni, doonor } } }`.
- „Hiljem“ peidab järgmise päevani (`jargminePaev(tana)`), R2 „Selge“ perioodi lõpuni (järgmise palgapäevani), R5 sulgemine järgmise päevani.
- Tekstides on eesmärgi ja kategooria nimi alati nimetavas käändes (eesti keeles ei saa nimest käändeid tuletada): „Kategoorias Väljas söömine…“, „…eesmärgile Uus diivan…“.

## Vestlus: tüüpilised küsimused ja reeglid

| Kasutaja küsimus (näide) | Reegel | Mida Planeerija teeb |
|---|---|---|
| „Kas saan endale lubada 300 € telefoni?“ / „Tahan osta 1000 € sülearvuti 3 kuuga“ | **R8** | ostust eesmärk (kaart Kinnita); kui ei mahu, küsib, mida ootele panna |
| „Tahan muuta plaani …“ (plaanide ajaloo „Muuda“) | **R8** / plaan | ostu-eesmärgil uus aeg (kaart), muul plaanil „Võta tagasi“ kaart |
| „Väljas söömine läks üle, mis nüüd?“ | **R1** | pakub raha ümbertõstmist doonorkategooriast (eelvaade, Kinnita) |
| „Kas mõni kategooria hakkab otsa saama?“ | **R2** | ütleb, millise kategooria limiidist on vähe alles (muudatust pole) |
| „Kas jõuan diivaniga õigeks ajaks?“ / „Miks diivan on veidi maas?“ | **R3** | staatus ja ettepanek suurendada kuist sissemakset kasutamata rahast |
| „Sain lisatööst 180 €, kuhu see panna?“ | **R4** | soovitab eesmärki või vaba raha (suunamine, Kinnita) |
| „Kas saaksin diivanile rohkem panna, kui Puhvrifond ootab?“ | **R7** | ajutine peatamine (eelvaade, Kinnita) |
| „Kuidas mul läheb?“ | **R5** (või R1–R4, kui midagi on viltu) | positiivne tagasiside või esimene aktiivne soovitus |
| „Mida soovitad?“ (uus kasutaja) | **R6** | ütleb, et vajab paari päeva andmeid |
| „Palju ma päevas kulutada võin?“ / „Palju mul alles on?“ | info (reeglit pole vaja) | `vaata_eelarvet`: alles, päevi, € päevas |
| „Kuidas eesmärkidel läheb?“ | info (R3 staatused) | `vaata_eesmarke`: protsent, puudu, staatus |

**Pole kaetud** (Planeerija ütleb ausalt, et seda ta ei oska, ja suunab äpi õigesse kohta):

| Kasutaja küsimus (näide) | Miks pole kaetud / kuhu suunata |
|---|---|
| „Tahan 9 kuuga autoks 3 000 € koguda“ | Planeerija Auto voog on eraldi (`/planeeri/auto/1`), vestluses seda läbi ei tehta |
| „Millal ma diivani kätte saan, kui panen 200 € kuus?“ | „kuid sissemakse järgi“ arvutust pole (`vajalikSissemakse` on vastupidi) |
| „Palju mul kuus kasutamata raha jääb?“ | `kasutamataRaha()` on olemas, aga ühtegi vestluse tööriista ega reeglit pole |
| „Muuda Toidu limiit 400 €-ks“ / „Lisa kulu 20 €“ | vestlus ei tee käsitsi muudatusi ega lisa tehinguid (Eelarve, „Lisa kulu“) |
| „Kuhu mu raha läks? Mis oli suurim kulu?“ | tehinguid serverisse ei saadeta (privaatsus) → Eelarve, Kulud |
| „Võta Lissabonist raha välja“ | väljakanne on eesmärgi menüüs (ühisel nõusolekuga), reeglit pole |
| „Tuleta palgapäeval meelde“ | teavitusi pole (K4 on ainult seadistus) |
| Laen, krediit, investeerimine, aktsiad | investeerimisnõu Planeerija ei anna |
| Teemaväline (ilm, retseptid jne) | viisakalt tagasi eelarve ja eesmärkide juurde |

## Planeerija · Auto (arvutused failis `arvutused/planeerija.js`)

Voog: `/planeeri/auto/1`–`/5` (küsimused) → `/motleb` (~1,5 s) → `/tulemus` (1e) → `/variant` (2s) → `/kinnitatud` (2t).

**Küsimused (disaini järjekord):**
1. Sissemakse summa (vaikimisi 3 000 €).
2. Millal: 6 / 9 / 12 kuu pärast või „Paindlik“ (vaikimisi 9).
3. Millest oleksid nõus vähem kulutama: kõik mittekaitstud kategooriad (Väljas söömine, Transport, Meelelahutus, Riided, Muu) oma limiitidega, mitu valikut (vaikimisi Väljas söömine, Meelelahutus, Riided). Lukus: Toit ja Püsikulud.
4. Auto igakuised kulud (liising 220, kütus 90, kindlustus 35 = 345 €, muudetavad): „Jah, arvesta sisse“ / „Ainult sissemakse“. Aknas selgitus: kulud algavad pärast ostu, kogumise summat ei muuda, tulemuses on kontroll „Pärast ostu jääb …“; liisingu kohale oodatav makse (sularahaga 0 €).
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
