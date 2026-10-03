# "7" assistent – süsteemi kirjeldus

## Põhimõte

**Kasutajale nimetatakse assistenti alati „Planeerijaks“** (et: Planeerija, en: Planner): äpis pole eraldi „assistenti“, soovitused tulevad Planeerijalt ehk äpilt endalt. Koodis ja failinimedes jääb „assistent“ (`assistent.js`, `ASSISTENT.md`, `SoovitusKaart`).

**Assistent ei arvuta, assistent selgitab.** Kõik numbrid tulevad `arvutused/` failide funktsioonidest. Assistent otsustab reeglite järgi, millal soovitus tekib, ja sõnastab selle inimlikult.

Assistent ehitatakse kahes kihis:

1. **Reeglikiht** (MVP, töötab alati): reeglid R1–R8 allpool (R8 ainult vestluses). Kõik soovitused tulevad siit, ka ilma internetita.
2. **AI kiht** (lisa, pärast backendi): sõnastab reeglikihi soovitused loomulikumalt ja vastab planeerija vabale tekstile. AI saab ainult koondnumbreid (kategooriate summad, eesmärkide seis), mitte tehingute märkeid ega nimesid. AI päring käib alati läbi backendi. API-võti ei ole kunagi front-endi koodis.

## Kus assistent elab

**Kogu AI süsteem elab Planeeri all:** mobiilis tabiriba keskmine mull, veebis ülemise menüü keskmine punkt. Mujal äpis AI funktsioone ei ole, ainult vihjed, mis viivad Planeeri.

### Planeeri ülesehitus (ülalt alla)
1. **Päis:** pealkiri "Planeeri", paremal Planeerija seadete ikoon (mutrivõti; praegu keelatud, seaded tulevad K1-ga).
2. **Planeerija soovitab:** üks soovitus korraga: lehe avamisel juhuslik valik aktiivsete R1–R4 / R7 seast (iga avamine võib näidata teist), vihjereast tulles (`#soovitus-…`) just see. R5 ja R6 nagu enne. Teised soovitused on oma tabides (vt allpool).
3. **Küsi Planeerijalt:** AI sees: ainult sisestusväli (teemasid selle all pole); AI väljas: tekst ja teemad. Disainis üks sisestusväli ("Küsi või kirjuta, mida soovid saavutada…") ja selle all kiirvalikud Auto, Reis, Kodu, Muu. Praegu on vaba teksti asemel tekst „Mida soovid saavutada?“ ja teemad (Auto töötab, Reis/Kodu/Muu „Tulekul“); vaba tekst tuleb vestlusega (K6).
   - Kiirvalik käivitab planeerija voo (küsimused → variandid → kinnitus).
   - Vaba tekst avab vestluse (AI kiht).
4. **Minu plaanid** (Ülevaate lõpus; Planeeri tabis plaane ainult koostatakse): kinnitatud plaanide ja muudatuste ajalugu (näiteks "Auto sissemakse · 9 kuud · 23.09" ja "Riided → Väljas söömine 40 € · 23.09"). Igaühe juures on "Vaata" ja "Võta tagasi".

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
- Ülevaates kaste ega vihjeid pole (E9b); ettepanekust annab teada Planeeri mulli täpp.

### Vestlus (AI kiht)
- Kasutaja küsib vabas vormis, näiteks "Kas saan endale lubada 300 € telefoni?".
- Assistent vastab ainult `arvutused/` funktsioonide numbrite põhjal. Kui vastus nõuaks arvutust, mida süsteemis pole, ütleb ta seda ausalt.
- Ostu küsimusele vastab R8 („Ost“, tööriist `kas_saan_osta`). Muudatusi pakub vestlus ainult reeglikihi tüüpidena: aktiivne soovitus R1, R3, R4 või R7 (`vaata_soovitusi` → `paku_soovitust(id)`, front-end leiab selle oma `aktiivsedSoovitused` hulgast) ja R8 kärped. Kinnitamine käib sama funktsiooniga nagu Planeeri soovitused (`rakendaSoovitus()`, „Minu plaanid“, „Võta tagasi“).
- **Turvavõrk:** kasutaja ei näe kunagi toorest errorit. Kui ükski tööriist ei sobi või küsimus on teemaväline / mõttetu / investeerimine, ütleb Planeerija seda ausalt ja pakub nupud „Kas saan lubada ostu?“, „Kuidas mu eesmärgid graafikus on?“, „Kuhu suunata lisatulu?“ (server lisab need ise, kui mudel nuppe ei pakkunud). Tehniline viga (server ei vasta, Gemini 429, 20 s aegumine, vigane vastus): „Planeerija ei saanud praegu vastata. Proovi uuesti.“ + „Proovi uuesti“. Testid: `TESTID_PLANEERIJA.md`.
- Kui vastus tähendab muudatust eelarves, näitab assistent vestluses soovituskaarti koos eelvaatega. Midagi ei muutu ilma kinnituseta.
- Teemaväliste küsimuste korral suunab ta viisakalt tagasi eelarve ja eesmärkide juurde. Investeerimisnõu ta ei anna.
- Ilma internetita: "Vabas vormis küsimused vajavad internetti. Soovitused ja planeerija töötavad edasi."
- Näidisvastus: "Sul on selle perioodi vaba raha 725 € ja palgapäevani 17 päeva. 300 € ostu järel jääb 425 €, ehk umbes 25 € päevas praeguse 43 € asemel. Mugavam oleks osta pärast palgapäeva või võtta osa summast Muu kategooriast (65 € puutumata)."

## Reeglid, mida assistent alati järgib

- Assistent ei muuda midagi ilma kasutaja kinnituseta. Iga muudatus on tagasivõetav.
- Iga soovituse juures on põhjendus ("Miks?").
- Soovituskaart (Kinnita) on Planeeri lehel ja vestluses; teistes tabides on soovitus kastina (silt „Soovitus“, tekst ja vihjerida vestlusesse), tuludes vihjereana.
- "Hiljem" peidab soovituse järgmise päevani.
- Kaitstud kulusid (Toit ja püsikulud) assistent kunagi kärpida ei paku.
- Toon on soe ja lühike, ilma süüdistuseta. Mitte "Ületasid!", vaid "läks plaanist üle".
- Kui andmeid on liiga vähe, siis assistent vaikib (R6).

## Prioriteet

Planeeri vaates on soovitused järjekorras **R1 → R2 → R3 → R4**. R5 kuvatakse ainult siis, kui ükski R1–R4 ei kehti (ka siis, kui need on „Hiljem“ abil peidetud). R6 korral näidatakse ainult R6 kaarti. Vihjerida teistel ekraanidel viitab alati sellele ekraanile kuuluvale soovitusele. R7 kaart tuleb R3 kaardi asemel.

## Kood (`arvutused/assistent.js`)

- `soovitused(andmed, tana, peidetud)` tagastab aktiivsed soovitused prioriteedi järjekorras. `andmed` = { kasutaja, kategooriad, tehingud, eesmargid, tuluallikad, pysikulud }; `peidetud` = { soovituse id: kuupäev, milleni see on peidetud } (Provider loeb selle localStorage'ist, võti `"peidetudSoovitused"`, funktsioon `peidaSoovitus(id, kuni)`).
- Soovituse kuju: `{ id, reegel, tekst: { voti, muutujad }, pohjendus: { voti, muutujad }, tegevused, muudatused, vihjed, kategooriaId / eesmarkId / tehingId }`.
  - `id`: `"r1-valjas_soomine"`, `"r2-toit"`, `"r3-1"` (eesmärgi id), `"r4-15"` (tehingu id), `"r5"`, `"r6"`, `"r7-1"` (maas oleva eesmärgi id). Vihjerida viib aadressile `/planeeri#soovitus-` + id.
  - Muutujates on summad arvudena (leht vormindab keele järgi), `count` on päevad või kuud (ainsus/mitmus), `protsent` arv, kategooriad kujul `{ id, nimi }` (vaikekategooria nimi tõlgitakse lehel), eesmärgi nimi tekstina.
  - `tegevused`: `{ tyyp, voti, muutujad, peidaKuni, aadress }`; `tyyp` on "eelvaade", "kinnita", "hiljem", "selge", "vaata", "vali_ise" või "sulge".
  - `muudatused`: mida kinnitamine teeb. R1: `{ kategooriad: [{ id, nimi, praegu, uus }], limiididKokku }`; R3: `{ eesmargid: [{ id, plaanitudKuus: { praegu, uus } }], kasutamata: { praegu, uus } }`; R4: `{ suuna: { tehingId, summa, eesmarkId }, eesmark }` (eesmarkId null = vaba raha); R7: `{ kuud, kuni, peata: { eesmarkId, nimi, tahtajata, kuus: { praegu, uus } }, saaja: { eesmarkId, nimi, kuus, staatus: { praegu, uus }, lisa: { summa, kuni, doonor } } }`.
- „Hiljem“ peidab järgmise päevani (`jargminePaev(tana)`), R2 „Selge“ perioodi lõpuni (järgmise palgapäevani), R5 sulgemine järgmise päevani.
- Tekstides on eesmärgi ja kategooria nimi alati nimetavas käändes (eesti keeles ei saa nimest käändeid tuletada): „Kategoorias Väljas söömine…“, „…eesmärgile Uus diivan…“.

## Mõisted

- **Kuid tähtajani** = kalendrikuude vahe praegusest kuust tähtaja kuuni. (September 2026 → mai 2027 = 8; → juuni 2027 = 9.)
- **Vajalik kuine sissemakse** = (sihtsumma − kogutud) / kuid tähtajani.
- **Kasutamata raha** = vaba raha perioodis − kategooriate limiidid kokku − eesmärkide plaanitud sissemaksed kokku.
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

### R8 · Ost (vestluses)
- **Kus:** ainult vestluses, kui kasutaja küsib, kas ta saab lubada ostu X € (näiteks „Kas saan endale lubada 300 € telefoni?“). Planeeri kaarti ega vihjet pole. Vestlus kasutab R8-t, oma arvutusloogikat serveris ega vestluses pole.
- **Sisend:** ostu summa X; **alles** = vaba raha − kulutatud (sama mis Ülevaates, 725 €); päevi palgapäevani (17); kategooriad (limiit, kulutatud).
- **Mõisted:**
  - päevaraha praegu = `paevarytm(alles, päevi)`, päevaraha pärast ostu = `paevarytm(alles − X, päevi)`;
  - **puutumata** = limiit − kulutatud (mitte alla 0), ehk limiidi kasutamata osa; **puutumata kokku** = kõigi kategooriate puutumata (ka Toit), ehk raha, mida perioodi lõpuni on veel plaanis kulutada.
- **Päevaraha on mõistlik**, kui pärast ostu jätkub raha kõigi kategooriate plaanitud kulutusteks: alles − X ≥ puutumata kokku.
- **Tulemus (järjekorras):**
  0. **„vale_summa“:** X ≤ 0 (või pole arv). Planeerija palub kirjutada positiivse summa. Muudatust pole.
  1. **„ei_jatku“:** X > alles. Ostu ei saa sellest perioodist teha; Planeerija pakub osta pärast palgapäeva. Muudatust pole.
  2. **„jah“:** alles − X ≥ puutumata kokku. Vastus „jah“, muudatust pole.
  3. **„karbetega“:** muidu **puudu** = puutumata kokku − (alles − X), ülespoole täiseuroni. Puudu kärbitakse **sama reegliga nagu Auto voos** (`jaotaKarped()`, `MIN_OSA`) ja **Auto voo vaikevalikust** (küsimus 3/5: Väljas söömine, Meelelahutus, Riided; Toit ja püsikulud on lukus). Kärbitakse ainult limiidi kasutamata osa (juba kulutatud raha ei saa ostuks vabastada), seega ületatud kategooria (näidisandmetes Väljas söömine, puutumata 0) jääb välja. Igast sama protsent, täiseurodeks; ükski kategooria ei kaota üle 60% oma kasutamata osast. Uus limiit = limiit − kärbe. Planeerija pakub **konkreetse kärpe SoovitusKaardina** (eelvaade: kategooria, limiit vana → uus, vahe; Kinnita · Hiljem); kinnitamine rakendab muudatuse `muudaLimiite()` kaudu.
  4. **„ei_soovita“:** kärbe läheks üle 60% (`jaotaKarped` → `lubatud: false`) või vaikevalikus pole kärbitavat raha. Planeerija ütleb, et praegu see ost eelarvesse ei mahu, ja pakub osta pärast palgapäeva. Muudatust pole.
- **Arvutus:** uus funktsioon `ost(summa, alles, paevi, kategooriad)` failis `arvutused/planeerija.js` (kasutab `paevarytm()`, `jaotaKarped()`, `MIN_OSA`; uut kärpimise loogikat pole). Auto voo vaikevalik tuleb üldkonstandiks (`VAIKEVALIK` failis `planeerija.js`), mida kasutavad nii Auto voog kui ka R8. Tagastab `{ tulemus, allesParast, paevasPraegu, paevasParast, puutumataKokku, puudu, read: [{ id, nimi, praegu, uus }] }`.
- **Kinnitamine:** `rakendaSoovitus()` reegliga R8 → `muudaLimiite()`, plaan „limiidid“ („Minu plaanid“, „Võta tagasi“ nagu R1).
- **Tekst („jah“):** „Jah. Sul on alles {alles} € ja palgapäevani {päevi} päeva. Pärast {X} € ostu jääb {pärast} €, ehk umbes {päevas pärast} € päevas praeguse {päevas praegu} € asemel.“
- **Tekst („karbetega“):** „Saad küll: sul on alles {alles} € ja palgapäevani {päevi} päeva. Pärast {X} € ostu jääb {pärast} €, ehk umbes {päevas pärast} € päevas praeguse {päevas praegu} € asemel. Plaanitud kulutusteks jääks siis {puudu} € puudu, seega soovitan neid veidi kärpida.“ Kaart: tekst „Kärbime limiite {puudu} € võrra, et {X} € ost mahuks eelarvesse.“, tabel ridadest, kokkuvõte „Limiidid kokku {vana} € → {uus} €. Pärast ostu jätkub raha kõigi plaanitud kulutusteks.“, tegevused **Kinnita** · **Hiljem**.
- **Tekst („ei_soovita“):** „Praegu see ost eelarvesse ei mahu: pärast {X} € ostu jääks {pärast} € ({päevas pärast} € päevas). Mugavam oleks osta pärast palgapäeva ({palgapäev}).“ **(„ei_jatku“):** „Praegu see ost eelarvesse ei mahu: sul on alles {alles} € ja palgapäevani {päevi} päeva. Mugavam oleks osta pärast palgapäeva ({palgapäev}).“ **(„vale_summa“):** „Palun kirjuta ostu summa positiivse arvuna, näiteks 300 €.“ Muudatust pole.
- Vestluses annab tööriist `kas_saan_osta` lause valmis (`lause`) ja Planeerija kasutab seda sõna-sõnalt (võib lisada ühe lühikese lause); numbrid, nende järjekord ja kaart tulevad alati R8-st.
- **Kontrollnäited** (näidisandmed, tana 23.09.2026: alles 725 €, 17 päeva, päevaraha praegu 725 / 17 ≈ 43 €; puutumata Toit 140, Väljas söömine 0, Transport 55, Meelelahutus 80, Riided 100, Muu 65 → kokku 440; vaikevalikust kärbitav Meelelahutus 80 + Riided 100 = 180):
  - **100 €:** 625 ≥ 440 → „jah“, pärast 625 €, ≈ 37 € päevas.
  - **300 € telefon:** 725 − 300 = 425 €, 425 / 17 ≈ 25 € päevas (praegu 43 €). 425 < 440 → „karbetega“, puudu 15 € (8% kärbitavast): Meelelahutus −7 (120 → 113), Riided −8 (100 → 92).
  - **350 €:** 375 €, ≈ 22 € päevas; puudu 65 € (36%): Meelelahutus −29 (120 → 91), Riided −36 (100 → 64).
  - **400 €:** 325 €, ≈ 19 € päevas; puudu 115 € (64% > 60%) → „ei_soovita“.
  - **600 €:** 125 €, ≈ 7 € päevas; puudu 315 € > 180 € kärbitavat → „ei_soovita“.
  - **800 €:** 800 > 725 → „ei_jatku“.
- **Kontrollnäide (vestlus, 300 € telefon), täpne vastus ja kaart:**
  - Vestluse mull: „Saad küll: sul on alles 725 € ja palgapäevani 17 päeva. Pärast 300 € ostu jääb 425 €, ehk umbes 25 € päevas praeguse 43 € asemel. Plaanitud kulutusteks jääks siis 15 € puudu, seega soovitan neid veidi kärpida.“
  - SoovitusKaart (eelvaade): „Kärbime limiite 15 € võrra, et 300 € ost mahuks eelarvesse.“

    | Kategooria | Praegu | Uus | Vahe |
    |---|---|---|---|
    | Meelelahutus | 120 € | 113 € | −7 € |
    | Riided | 100 € | 92 € | −8 € |

    Kokkuvõte: „Limiidid kokku 940 € → 925 €. Pärast ostu jätkub raha kõigi plaanitud kulutusteks.“ Nupud: **Kinnita** · **Hiljem**.
  - **Kinnita:** `rakendaSoovitus()` (R8) → `muudaLimiite([{ id: "meelelahutus", limiit: 113 }, { id: "riided", limiit: 92 }])`, plaan „limiidid“ „Minu plaanid“ alla; Teade „Limiidid uuendatud.“ + „Võta tagasi“ (`votaPlaanTagasi()` taastab 120 / 100). **Hiljem:** kaart kaob, limiidid ei muutu.
  - Kontroll: 7 + 8 = 15; mõlemad kaotavad ≈ 8% oma kasutamata osast (≤ 60%); uute limiitidega puutumata kokku 425 € = alles pärast ostu 425 €.

## Vestlus: tüüpilised küsimused ja reeglid

| Kasutaja küsimus (näide) | Reegel | Mida Planeerija teeb |
|---|---|---|
| „Kas saan endale lubada 300 € telefoni?“ | **R8** | jah / kärbetega (limiitide eelvaade) / ei soovita / ei jätku |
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
