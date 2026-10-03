# "7" promptid Claude Code'ile

Kopeeri siia iga prompt enne kasutamist. Tehtud prompti täistekst kustutatakse ja "Tehtud" jaotisesse jääb sellest üks rida.
Kui prompt on pikk, kasuta alati lõplikku versiooni (koos parandustega).

Üldreegel, mis käib iga prompti juurde:
> Vaata disainist ja järgi täpselt; kui minu kirjeldus erineb disainist, on disain õige.

1. Loe promptid.md läbi ja võta esimene prompt, mis on märgitud [ ] (tegemata).
2. Tee see täpselt nagu promptis kirjas. Järgi CLAUDE.md ja ASSISTENT.md reegleid. Kui prompt ja disain lähevad lahku, on disain õige.
3. Kui valmis:
   - kontrolli, et npm run lint ja npm run build läbivad vigadeta;
   - vaata HILJEM.md läbi: tee vahetused, mis selle komponendi valmimisega võimalikuks said, ja kustuta tehtud read; lisa uued ajutised lahendused;
   - kustuta tehtud prompti täistekst ja lisa üks rida "Tehtud" jaotisesse õige etapi alla;
   - anna mulle lühike kokkuvõte: mida tegid, millised failid tekkisid või muutusid, kõrvalekalded disainist või promptist ja miks.
4. Siis PEATU ja oota. Järgmise prompti juurde lähed ainult siis, kui ma kirjutan "edasi".

Kui midagi on ebaselge või prompt jätab otsuse lahtiseks, küsi enne tegemist, ära oleta.
Ära tee commit'e, need teen ise.
Kui promptid.md-s pole ühtegi tegemata prompti, ütle seda ja oota, ära mõtle ise uusi välja.

---

## Tehtud

### Etapp 0

- [x] Etapp 0 (kaustastruktuur, router, i18n, CSS, Context, näidisandmed)

### Etapp 1: komponendid

- [x] Aken
- [x] Nupp
- [x] Sisend
- [x] Pais
- [x] TabRiba
- [x] VeebiPais
- [x] HILJEM.md
- [x] Ikoon (joon + illustratsioon)
- [x] Edenemisriba
- [x] Lulitus
- [x] FookusAken
- [x] RingiMuster
- [x] Banner (ainult visuaal, teksti pole)
- [x] Taepiring (olekuring)
- [x] KategooriaRuut + arvutused/eelarve.js
- [x] NimekirjaRida + vormindaSumma
- [x] EesmargiKaart + LiikmeMull + arvutused/eesmargid.js
- [x] AlumineLeht
- [x] Sammunaidik
- [x] ValikKaart
- [x] TuhiOlek
- [x] Teade

### Etapp 1: lehed

- [x] L1 Näidiste leht (/naidised) ja päris Ülevaade
- [x] L2 Eelarve leht ja tehingu lisamine (LisaTehing, HoiatusTeade)
- [x] L3 Kategooria detail
- [x] L4 Eesmärkide leht
- [x] L5 Eesmärgi detail ja kandmine
- [x] L5b EesmargiPopup, EesmargiKaardi nupud, Ülevaate kandmine
- [x] L6 Sisselogimine
- [x] L7 Alustamine (onboarding)
- [x] L7b Demorežiim, onboardingu aadressid, registreerimine
- [x] L8 Planeerija Auto voog (reeglid ja otsused: ASSISTENT.md → „Planeerija · Auto“)
- [x] **Etapp 1 valmis**

### Etapp 2

- [x] E1 Tulud (tulude vaade, tuluallika lisamine, oodatud tulu kinnitamine, lisatulu suunamine)
- [x] E2 Keele vahetus ja lihtne Konto leht (keel, logi välja, ülejäänud „Tulekul“; inglise keele kontroll)
- [x] E3 Etapi 2 komponendid (Silt, KinnitusDialoog, VihjeRida, SoovitusKaart; HoiatusTeade oli olemas)
- [x] E4 Assistendi reeglikiht (arvutused/assistent.js R1–R6, peidetud soovitused; R7 kirjeldatud ASSISTENT.md-s)
- [x] E5 Planeeri: assistent soovitab (soovituskaardid, „Tõstame raha ümber“, Minu plaanid, lugemata täpp, R5/R6 demo)
- [x] E6 Vihjeread teistel lehtedel (Eelarve, kategooria, Ülevaade, Tulud, eesmärgi detail; Planeeri kerib kaardini)
- [x] E7 Uus ja muuda eesmärki, isikliku eesmärgi kustutamine (ikoonid, bänner ja pildi üleslaadimine, eesmärkide tühi olek)
- [x] E7b Väljakanne ja ühise eesmärgi kustutamine (taotlus „Ootel“, demo nõusolek)
- [x] E8 Kutsumine ja kutse vastuvõtmine (link, e-post, kontaktid äpist, kutsutud vormis ja eesmärgil, Sandra vaade ja liitumise kinnitus)
- [x] E9 Püsikulud (leht, lisamine/muutmine/kustutamine ühes paneelis, onboardingu sama vorm, Ülevaate 1b ja Konto rida)
- [x] E9b Nuppude ja tekstide parandused (Eelarve menüü, kategooriate leht ja lisamine, „Muuda limiiti“, Tulude ja Eesmärkide päisenupud, tekstinupud ilma allajoonimiseta, „Planeerija“, Ülevaate vihjerida ära)
- [x] E10 Eesmärgi ajutine peatamine (R7 Planeeris R3 asemel, käsitsi peatamine ja „Jätka sissemakseid“, peatatud kaart, demo /naidised lehel)
- [x] T1 Sisestuslahtrid (summa kohatäide kaob fookuses, märke lahtri rõngas ikoonist eemal)

---

## Tegemata

### Etapp 2: testiparandused (T1–T6)

> Iga prompti juures: ära too sisse midagi, mida siin pole. Kui disain (`disain/`) ja prompt lähevad lahku või pole kindel, küsi enne lühidalt. Uued tekstid i18n-i (et + en).

---

### [ ] T2 – Kalender (oma komponent)

Tee uus komponent `Kalender`, mis asendab brauseri tehnilise kuupäevavalija.

- Eesti keel: kuude ja päevade nimed eesti keeles, **nädal algab esmaspäevast**.
- Päevade nupud: hallikad ja dünaamilised nagu äpi teised nupud (kasuta olemasolevaid hallide tokeneid).
- **Hover:** hele roosa mullike (`.id-roosa` hele toon).
- **Valitud päev:** sama roosa tumedam toon.
- Kuu vahetamine noolega. Kuupäev kuvatakse kujul pp.kk.aaaa.
- Pane `Kalender` kasutusse **uue ja muudetava eesmärgi** tähtaja väljal.
- Lisa näide lehele `/naidised`.

**Kontroll:** Uus eesmärk → tähtaeg → kalender avaneb, E on esimene veerg, hover on helleroosa, valitud tumeroosa, väljale tuleb pp.kk.aaaa.

---

### [ ] T3 – Tehingud

1. **Viga:** Ülevaate kiirtegevusest "Lisa tulu" lisatud tulu ei jõua Eelarve → Tulud lehele. Leia põhjus (tõenäoliselt erinev andmeallikas või localStorage võti) ja pane mõlemad kasutama sama andmeallikat. Eelarve numbrid peavad pärast lisamist uuenema.
2. **Kuupäev:** uue tulu või tehingu kuupäev = äpi "täna".
   - Demorežiimis jääb fikseeritud 23.09.2026 (et demo numbrid püsiksid samad).
   - Tavarežiimis on see tegelik tänane kuupäev.
   - Kui vormis on kuupäeva väli, kasuta T2 `Kalender`it.
   - Lisa CLAUDE.md-sse üks rida: miks demorežiim aja külmutab.

**Kontroll:** Ülevaade → Lisa tulu → 50 € → Eelarve → Tulud: rida on seal ja kokkuvõte on 50 € võrra suurem.

---

### [ ] T4 – Kanna eesmärki

1. **Soovituslik summa** ümardub üles täiseurole (meie reegel: eesmärk peab täituma). Näiteks 93,33 → 94. Arvutus käib `arvutused/` funktsioonis. Lisa kontrollnäide 93,33 → 94.
2. **"Kust" rida:** kogu rida on klikitav (ka summa, nool ja täpp), mitte ainult siseosa.
3. **Ülempiir:** summa ei saa olla suurem kui eesmärgist puudu olev osa (eesmärk miinus kogutud, et jõuda 100%-ni).
   - Kui kasutaja sisestab rohkem, muutub summa automaatselt maksimumiks ja lahtri alla tuleb lühike teade, näiteks: "Eesmärgini on puudu 300 €. Summa muudeti 300 €-ks."
   - Kontrollnäide: puudu 300 €, sisestus 400 € → 300 €.
4. **Kannete nimekiri** eesmärgi detailvaates, kohe "Kanna eesmärki" nupu all:
   - iga rida: kuupäev (pp.kk.aaaa), summa, mitu % eesmärk edasi liikus; ühise eesmärgi puhul ka kandja nimi
   - uuemad ees; kui kandeid pole: "Kandeid veel pole"
   - kasuta olemasolevat loendirea stiili, uut stiili ära tee
   - kui andmetes kandeid pole, lisa eesmärgile nimekiri `kanded: [{ id, kuupaev, summa, liige }]`
   - lisa näidisandmetesse kanded nii, et nende summa = praegu kogutud summa (Uus diivan 52%, Lissaboni reis 40%). Lissaboni kanded jaguvad liikmete vahel.
   - uuenda CLAUDE.md andmete kuju

**Kontroll:** Uus diivan → Kanna eesmärki: soovitus on täiseurodes, kogu "Kust" rida töötab, liiga suur summa taandub ja tuleb teade, uus kanne ilmub nimekirja esimeseks.

---

### [ ] T5 – Eelarve

1. **"Viimased 7 päeva"** ploki parem ülemine link viib uuele lehele (näiteks `/tehingud`):
   - sama loend pikemalt, uuemad ees
   - all nupp "Vaata veel", mis näitab järgmised 10
   - kui `disain/`-is on selline ekraan, järgi seda; muidu kasuta olemasolevaid komponente
   - lehel on tagasinupp
2. **Planeerija hoiatused:** iga hüüumärgiga kategooria saab oma vihjerea oma lahtris, mitte kõik ühes lahtris.
3. **"Lisa kategooria" ikoonivalik:**
   - näha on üks rida ikoone ja selle lõpus "+", mis avab kogu ikoonivaliku
   - "…" ikoon eemalda valikust
   - lisa joonikoonid (Lucide stiilis, nagu teised): aed, ehitus/remont, majapidamine, tehnika, mööbel, haridus; lisaks tervis, lemmikloomad, sport, kingitused

**Kontroll:** link avab tehingute lehe ja "Vaata veel" lisab ridu. Kahel ületatud kategoorial on kaks eraldi vihjerida. Lisa kategooria → üks rida + "+" → kõik ikoonid, "…" pole valikus.

---

### [ ] T6 – Konto ja tulud

1. **Konto leht:**
   - eemalda "Kategooriad" (dubleerib profiili)
   - "Püsikulud" viib Eelarve → Kulud vaatesse
   - eemalda "Sissetulek ja palgapäev"
2. **Eelarve lehe paremal üleval "…" menüü:** lisa punkt "Tulud ja palgapäev", mis avab pop-upi (kasuta olemasolevat modaali või lehte):
   - olemasolevad tuluallikad koos muutmisega
   - "+ Lisa tulu"
   - palgapäeva muutmine
   - **tõsta** olemasolev loogika Kontost siia, ära kirjuta seda uuesti
3. Kontrolli, et Kontost ei jää surnud linke ega kasutamata koodi.

**Kontroll:** Konto → Püsikulud → Eelarve, Kulud. Eelarve → "…" → Tulud ja palgapäev → muuda palgapäev 10 → 15 → Eelarve periood muutub. Pane tagasi 10.


### Etapp 3 

Tehakse ainult siis, kui etapp 2 (sh E9b) on valmis ja testitud. Järjekord on tähtsuse järgi: kui aeg saab otsa, jääb lõpp ära.
Iga prompti juurde käib: vaata disainist (ekraanid leiad disain/0 Sisukord.dc.html failist); kasutaja viimased soovid kehtivad disaini ees; kui midagi on ebaselge, küsi enne. Kasutajale on assistent alati "Planeerija". Kasuta olemasolevaid komponente.

### [ ] K1 Planeerija seaded

```
Tee Planeerija seadete leht (Planeeri päise mutrivõtme nupp, disain/7 Planeeri.dc.html seadete ekraan). Praegu keelatud nupp hakkab tööle.
- Lüliti "Näita soovitusi": väljas olekus kaob Planeeris aken "Planeerija soovitab", vihjeread ja mulli täpp. Staatused ("graafikus", "veidi maas") jäävad.
- Lüliti "AI sõnastus ja vestlus": sildiga "Tulekul" (vajab serverit, vt K6).
- Aken "Mida Planeerija näeb": kategooriate summad, eesmärkide seis ja palgapäev. Tehingute märkeid ega nimesid ei näe.
- Tekstinupp "Lähtesta peidetud soovitused": toob "Hiljem" alla peidetud soovitused tagasi. Teade.
Seaded salvestatakse localStorage'isse.
```

### [ ] K2 Konto: profiil, sissetulek ja privaatsusrežiim

```
Konto lehe esimesed alamlehed (disain/7 Profiil.dc.html). Vastavad read Konto lehel ei ole enam "Tulekul".
- Profiil: pilt, nimi, e-post, bänneri pildi vahetus Ülevaate jaoks. "Salvesta" + Teade.
- Sissetulek ja palgapäev: netosissetulek ja palgapäev nagu onboardingus. Märkus "Muudatus kehtib järgmisest perioodist." Vaba raha arvutus uueneb. Ka Eelarve "…" menüü rida "Sissetulek ja palgapäev" viib siia.
- Privaatsusrežiim (lüliti Konto lehel): kõik summad kogu äpis asenduvad "•••" märkidega, protsendid ja ribad jäävad. Ülevaates väike silt "Summad peidetud". Summade vormindus käib vormindaSumma kaudu, nii et muudatus on ühes kohas.
```

### [ ] K3 Konto: kontod ja kaardid

```
Kontode leht (disain/7 Profiil.dc.html ekraan 2x jt).
- KontoPakk komponent (CLAUDE.md tabelis): virnastatud kontokaardid identiteedivärvides, puudutusega avaneb pakk. Kaardil konto nimi, pank, viimased numbrid, jääk. Kaardinumbreid ei näidata.
- Lisa konto (AlumineLeht): nimi, tüüp (pangakonto / käsitsi), pank ja viimased numbrid (pangakonto puhul), algjääk, identiteedivärv (vaba valik nagu eesmärkidel), lüliti "Põhikonto".
- Lisa kaart (AlumineLeht): deebet / krediit, viimased 4 numbrit, seotud konto, krediitkaardil limiit.
- Kontrollid: viimased numbrid täpselt 4 numbrit; põhikonto saab olla ainult üks.
```

### [ ] K4 Konto: teavitused, keel, privaatsus ja andmed

```
Konto ülejäänud alamlehed (disain/7 Profiil.dc.html).
- Teavitused: lülitid "Limiit läheneb", "Palgapäev", "Eesmärgi edusammud", "Ühiste eesmärkide tegevus", "Vaikne aeg 22–08". Salvestatakse localStorage'isse (päris teavitusi ei saadeta, see on ainult seadistus).
- Privaatsus ja andmed:
  - "Ekspordi andmed": periood (see periood / 3 kuud / kõik), "Laadi alla" teeb päris CSV-faili tehingutest (kuupäev, summa, tüüp, kategooria, konto, märge).
  - "Kustuta konto": KinnitusDialoog "Kõik sinu andmed kustutatakse jäädavalt. Ühistest eesmärkidest lahkud automaatselt." Kinnitus tühjendab localStorage'i ja viib sisselogimisele.
- Logi välja: KinnitusDialoog enne väljalogimist.
```

### [ ] K5 Turvalisus ja parooli taastamine

```
- Turvalisus (disain/7 Profiil.dc.html): "Muuda parooli" (vana, uus, kordus; kontrollid), lüliti "Ava äpp PIN-koodi või biomeetriaga" (ainult seadistus), aken "Aktiivsed seadmed" näidisandmetega (see telefon, arvuti), tekstinupp "Logi välja kõigist seadmetest" + KinnitusDialoog.
- Parooli taastamine (/parool, disain/7 Sisenemine.dc.html): e-posti väli, "Saada link"; teine olek Taepiringiga (ümbrik): "Saatsime lingi aadressile …". Sisselogimise "Unustasid parooli?" ei ole enam "Tulekul".
Backendi pole: kõik on näidis, päris paroole ei salvestata. Ütle seda vajadusel lehel endal väikese tekstiga demorežiimis.
```

### [ ] K6 Planeerija vestlus ja server

```
See prompt vajab minult eeltööd: Gemini API võti ja Renderi konto. Enne alustamist küsi neid minult ja ütle täpselt, mida pean tegema. Võtit ei kirjutata kunagi koodi ega GitHubi.

Server (kaust server/ projekti juurkaustas):
- Aluseks minu repo github.com/tanka-alt/vinylhub-agent (Node + Express + Gemini, tööriistade tsükkel). server.js ja agent.js jäävad peaaegu samaks.
- systemPrompt.js: Planeerija on eesti keeles, soe ja lühike; vastab ainult tööriistadelt saadud numbrite põhjal; ei anna investeerimisnõu; ei muuda midagi ilma kasutaja kinnituseta; teemavälise küsimuse korral suunab viisakalt tagasi.
- tools.js: tööriistad kasutavad src/arvutused/ funktsioone (näiteks vaata_eelarvet, vaata_eesmarke, simuleeri_ostu(summa)). Planeerija ei arvuta ise.
- Front-end saadab serverile ainult koondnumbrid (kategooriate summad, eesmärkide seis, palgapäev), mitte tehinguid ega märkmeid.
- .env.example, .env on .gitignore'is, CORS lubab ainult minu Verceli aadressi ja localhosti, /health route.
- Serverikood kommenteeritakse samamoodi eesti keeles.
- Kirjuta mulle juhend: kuidas server Renderisse panna ja UptimeRobot /health aadressile seadistada.

Vestluse leht (/planeeri/vestlus, disain/7 Planeeri.dc.html vestluse ekraan):
- Planeeri "Küsi Planeerijalt" väljale tuleb vaba teksti sisestus, saatmine avab vestluse.
- Sõnumid, Planeerija vastus Taepiringiga, kiirvastuse nupud, sisestusväli.
- Olekud: mõtleb (Taepiring, chat ikoon), viga, internetita ("Vabas vormis küsimused vajavad internetti. Soovitused ja planeerija töötavad edasi.").
- Kui vastus tähendab muudatust, tuleb vestlusesse SoovitusKaart koos eelvaatega.
- Planeerija seadete lüliti "AI sõnastus ja vestlus" hakkab tööle (väljas olekus vestlust pole).
Testi näidisküsimusega "Kas saan endale lubada 300 € telefoni?" → vastus põhineb numbritel 725 €, 17 päeva, 425 €, 25 € päevas.
```