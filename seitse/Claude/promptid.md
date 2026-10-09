# "7" promptid Claude Code'ile

Kopeeri siia iga prompt enne kasutamist. Tehtud prompti täistekst kustutatakse ja "Tehtud" jaotisesse jääb sellest üks rida.
Kui prompt on pikk, kasuta alati lõplikku versiooni (koos parandustega).

Üldreegel, mis käib iga prompti juurde:
> Vaata disainist ja järgi täpselt; kui minu kirjeldus erineb disainist, on disain õige.

1. Loe promptid.md läbi ja võta esimene prompt, mis on märgitud [ ] (tegemata).
2. Tee see täpselt nagu promptis kirjas. Järgi CLAUDE.md, ASSISTENT.md ja PlaneerijaReeglid.md reegleid. Kui prompt ja disain lähevad lahku, on disain õige.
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
- [x] T2 Kalender (oma komponent, nädal esmaspäevast, eesmärgi tähtaeg AlumineLehes, näide /naidised lehel)
- [x] T3 Tehingud (Tuludes „Muu tulu“ rida ja „Näita kõiki“ laekumised, 40% / käsitsi osa suunamine, demorežiim külmutab „täna“, tehingu ja tuluallika kuupäev Kalendriga)
- [x] T4 Kanna eesmärki (soovitus üles täiseurole, kogu „Kust“ rida klikitav, ülempiir puuduolev summa + teade, kannete nimekiri „Kanna eesmärki“ all (ühisel „Kes kui palju pani“), näidisandmete ja vanade andmete kanded, ühise eesmärgi liikmete mullid ja liikme aken, pärast esimest kannet „Soovituslik kuumakse“ aken)
- [x] T5 Eelarve (kulude leht /tehingud päevade kaupa ja „Vaata veel“, iga üle plaani kategooria oma aknas, ikoonivalik üks rida + „+“, 10 uut joonikooni, „…“ valikust ära)
- [x] T6 Konto ja tulud (Kontost Kategooriad, Püsikulud ja Sissetulek ära; Eelarve menüüs „Tulud ja palgapäev“: palgapäev, tuluallikate muutmine, „+ Lisa tulu“; PalgapaevaValik komponent)
- [x] **Etapp 2 testiparandused valmis**
- [x] T7 Kulud ja tulud API-st (mockAPI: `src/api/andmed.js`, teisendus, laadimine esimesel avamisel ja „Taasta näidisandmed“, laadija, vea korral kohalikud andmed)

### Etapp 3

- [x] K1 Planeerija seaded (/planeeri/seaded: „Näita soovitusi“, AI „Tulekul“, „Mida Planeerija näeb“, „Lähtesta peidetud soovitused“; localStorage)
- [x] K6a Planeerija vestlus ja server lokaalselt (server/: Express + Gemini, tööriistad arvutused/ kaudu; /planeeri/vestlus; reeglikihi muudatused R1, R3, R4, R7 ja uus R8 „Ost“; turvavõrk; TESTID_PLANEERIJA.md 15/15)
- [x] K6a lisa: Planeerija plaanid (R8 ost → eesmärk püsivast rahast, lisatulu kohe, eesmärkide prioriteet ja ootele panek; plaanide ajalugu /planeeri/plaanid seadetest, „Muuda“ vestluses; reeglid eraldi failis PlaneerijaReeglid.md)
- [x] K6a parandus: R8 allikate ahel (kohe vaja / plaanin; vaba sääst, eesmärgid, ülejääk, kärbe „Kärbi“; täpsustavad küsimused; jätkuküsimused mäletavad ostu, sama pakkumist ei korrata; kaardil olek ✅/⚠️/❌ ja read; külmutamise ja nime vead parandatud)
- [x] K6b Server Renderisse (Render planeerija.onrender.com, Vercel VITE_PLANEERIJA_URL, CORS Verceli aadressiga, UptimeRobot /health; CLAUDE.md lõik „Server“)
- [x] K2 Konto: profiil (/konto/profiil: pilt (värv + esitäht, üleslaadimine, veebis lohistamine), nimi, e-post, telefon, Ülevaate bänner pilt või muster; Konto rida „Profiil“; uus eesnimi ka eesmärkide liikmetesse ja kannetesse; Teade + „Võta tagasi“)
- [x] K4 Konto: teavitused ja andmed (/konto/teavitused 5 lülitit localStorage; /konto/privaatsus; /konto/eksport periood ja päris CSV-fail tehingutest; „Kustuta konto“ Tulekul)
- [x] K3 Konto: kontod ja kaardid (/konto/kontod: KontoPakk virnas, puudutusega avaneb; kontode ja kaartide nimekiri; KontoVorm ja KaardiVorm, 4 numbrit, üks põhikonto; kustutamine rea ristikesega + kinnitus (põhikonto asemele järgmine, viimast kontot mitte); Teade + „Võta tagasi“)
- [x] K5 Turvalisus ja parooli taastamine (/konto/turvalisus: parooli muutmine, PIN lüliti, aktiivsed seadmed, logi välja kõigist; /parool kahe olekuga; demorežiimi märkus)
- [x] Äpi testimine 05.–06.10 (Claude/TESTIMINE.md): vajalikud testid tehtud, osad 0–6 läbi, 27 viga parandatud ja gitis; sisselogimine ja parool jäeti kõrvale, Planeerija vestlus on esitlusel „arenduses“; mini Java backend jäi ära (aega ei jäänud)

### Parandused väljaspool prompte

- [x] Planeerija vestlus: avaneb igal korral puhtalt (mälu serveris), päise „…“ → „Vestluste ajalugu“ Tulekul, kiirvastused ainult küsimusega seotud valikud (üldised ainult tervituse all), kinnitatud ostukaardil „Ava eesmärk“
- [x] Surnud nupud ära (Ülevaate ja Konto päise „…“); Konto lehelt „Ekspordi andmed“ (on „Privaatsus ja andmed“ all)
- [x] Profiil: pildi aken (värv + esitäht, üleslaadimine, veebis lohistamine), telefon suunakoodiga (+372 muudetav)
- [x] HILJEM.md korrastus (tehtud ja aegunud read)
- [x] Täpiringi animatsioonid (laadija sujuv, protsent: juhtiv täpp liigub kiirendades ja aeglustades protsendini ja tumedad täpid paljastuvad taga, täis täitub, linnuke joonistub, kera hingab, tühja oleku täpid ilmuvad)
- [x] Tähtajata eesmärgi „Soovituslik kuumakse“ aknas ainult summa väli („Muu“ kast ära)
- [x] Ostu plaan vestlusest (/planeeri/plaan: 2r kontrollid roheliste linnukestega, üks variant 1e + 2s koos „Miks just nii?“ ja vaba raha kastiga (alla 100 € kollane hüüumärk), „Vaata teisi variante“ järjekorras, 2t täisring linnukesega ja muudatuste nimekiri; „Kinnita plaan“ ja vaba raha kast alati, „ei jõua“ korral nupp keelatud ja kastis puuduv summa)
- [x] Eesmärkide tühi olek (2j): tume täpp käib ringiratast, kera sees vahetuvad lõke, ostukorv ja kohvitass (uued ikoonid burn, caffeinate)
- [x] Planeerija ei väida enam muudatusi tehtuks (ainult kaardi „Kinnita“), „Kinnita …“ nupud eemaldatakse, „tahan koguda … jaoks“ läheb kogumise arvutusse (plaani aken)
- [x] „Alustame“ keelamise asemel: kui kohe või soovitud ajaga kokku ei saa, tehakse eesmärk ikka (vaba sääst kohe, ülejäänu kuisest ülejäägist või lisatuluga, teisi eesmärke ja limiite ei puudutata, aus „N kuuga ei jõua: vaja oleks X kuus“ + lisatulu meeldetuletus), „Kinnita plaan“ alati
- [x] Üldkontroll (tõlked, aadressid, surnud nupud, vormid, riskikohtade koodiülevaade); tundmatu aadress → avaleht; lehe vahetusel leht ülevalt; Teade ei kao hiire/fookuse all; veebipäises profiilipilt (link Kontole)
- [x] Kande kinnitus (3d): KandeKinnitus komponent, kande järel avaneb aken /eesmargid/:id/kantud nagu suunamisel (täpiring eesmärgi värvis täitub üks kord, kera hingab, „Valmis“ / „Võta tagasi“)
- [x] Veebi paigutus (≥ 1024px): Eelarve kulud ja Tulud kahes veerus (2fr / 1fr), Eesmärgid kolmes veerus, eesmärgi detail kahes võrdses veerus (`.veerud` / `.veerg`, mobiilis muutmata)
- [x] Eesmärgi loomise kinnitus (/eesmargid/:id/loodud): animatsioon nagu 2t (kõik täpid täituvad), värv ja ikoon eesmärgi omad nagu 3d, „Vaata eesmärki“ / „Võta tagasi“
- [x] Liitumise kinnitus (4c): nurgas kasvab sisse roheline nupuke ja sinna joonistub linnuke
- [x] Backendi plaan (Claude/BackendPlaan.md): Spring Boot + PostgreSQL tehingute API, promptid B1–B4
- [x] Testimise parandused (Claude/TESTIMINE.md): palgapäev ja maksepäev 1–31 (`periood()` lühemas kuus kuu viimane päev), valikuväljad avanevad kogu kastist, onboarding 5 sammu (uus samm „Eelarved“, „+ Lisa“ avab eesmärgi vormi), `IkooniValik` (ka püsikulu vormis kõik ikoonid), kasutajale „eelarve“ kategooria asemel; Ülevaates „+ Lisa eelarve“ ja tühja oleku pealkiri „Lisa oma esimene kulu“; veebipäise esitäht, Ülevaate eesmärgid kohe kiirtegevuste all, tehing muudab konto jääki, suunamata lisatulu on kohe perioodi vaba rahas; „Muu“ eelarve alati viimane, tehingu kategooriamullid murduvad ridadeks; tuluallika kustutamine (laekunud raha „Muu tulu“ alla) ja muutmine Tulude lehelt; suunamise aknas ainult eesmärgid + „Jätan vabaks rahaks“; kutsutud hallide mullidena (ootab / tagasi lükatud, demo vastused, kustuta kutse); eesmärgi kustutamine alles pärast väljakannet; „ei leitud“ lehtedel helehall täpiring (`ring="tyhi"`); andmete laadija tühja keraga; ühiselt eesmärgilt saab välja võtta kogu summa (panused vähenevad proportsionaalselt); R8 kogumine kõigepealt kuudest, siis vaba säästust; inglise keeles „available funds“ („free money“ asemel); nimekirja ridade fookusrõngas rea sees ja külgedel akna sisse; Eelarve lehe Tab-järjekord sama mis ekraanil; tekstinuppude fookusrõngas ümar; küsimustega planeerimise 4. küsimusele selgitus, tulemuse lehelt soovi mull ära ja „Muuda vastuseid“
- [x] „Kustuta eelarve“ eelarve muutmise paneelis → arhiiv (limiit kaob, kulud jäävad perioodi), Eelarve menüüs „Kustutatud eelarved“ (taastamine kuni palgapäevani), eelarveteta „Lisa kulu“ → eelarvete leht märkusega; eesmärgi lehe „Kes kui palju pani“ aknalt sakk ära
- [x] Küsimustega planeerimise mõtlemise ekraan (2r): linnukesed täituvad ükshaaval iga 0,7 s järel (enne oli disaini pilt: 2 linnukest paigal)
- [x] Ikoonide päritolu ja litsentsid README-s (Vite malli asemel lühike projekti kirjeldus; Lucide 10 ikooni tabel + ISC litsents; SVG Repo „Duotone Action Icons“, Carol Liao, CC Attribution)
- [x] Planeerija vastuse ooteaeg 20 s → 60 s (07.10 Gemini `gemini-3.1-flash-lite` ülekoormatud: 503 „high demand“, vastused 26–33 s; kood, Vercel ja Render olid korras)

### Esitluse tagasiside (09.10)

- [x] P1 Vea juurde kerimine ja kohustuslikud väljad (`kerVeani()` kõigis vormides ja alustamise / planeerija sammudes: esimese vea juurde, fookus väljale; `VormiViga` „Täida või paranda märgitud väli.“ nupu kohal; tärn kohustuslikel väljadel, „(valikuline)“ märkel ja telefonil; alustamise püsikulu ja eelarve rida punase äärisega)
- [x] P2 „Planeerijal on ettepanek“ uuel kasutajal (põhjus: R6 „liiga vähe andmeid“ (alla 3 kulu) peitis ka R1–R4, nii et üle plaani eelarvel oli ainult hoiatus; nüüd tuleb R6 ainult siis, kui R1–R4 ei kehti (R5 asemel); doonorita R1 vestluses ainult tekstina, kaardita). Lisaks: soovituse kastist avatud vestluses tervitust ja üldisi nuppe pole (esimene sõnum on soovitus); doonorita R1 pakub limiiti tõsta kasutamata rahast (paneel „Tõstame limiiti“, plaan „Kasutamata raha → Toit“)

---

## Tegemata

### Etapp 3 

Tehakse ainult siis, kui etapp 2 (sh E9b) on valmis ja testitud. Järjekord on tähtsuse järgi: kui aeg saab otsa, jääb lõpp ära.
Iga prompti juurde käib: vaata disainist (ekraanid leiad disain/0 Sisukord.dc.html failist); kasutaja viimased soovid kehtivad disaini ees; kui midagi on ebaselge, küsi enne. Kasutajale on assistent alati "Planeerija". Kasuta olemasolevaid komponente.

### 07.10 esitlus

- [x] **1. Esitluskava.** Koostame koos esitluse kava. Esitluse teemad: minu AI töövoog (Claude Code, CLAUDE.md, promptid.md, testimine ja parandused), kalkulatsioonisüsteem (`src/arvutused/`: puhtad funktsioonid, kontrollnäited, `tana` parameetrina ja demorežiimi fikseeritud kuupäev, kaks vaba raha) ja Planeerija (reeglikiht R1–R8, server Node + Express + Gemini, vestlus „arenduses“). Lisaks koolitaja võimalikud küsimused koodi kohta (nt „mida see funktsioon arvutab?“) ja vastused. Backend: Planeerija server (REST, CORS, API-võti keskkonnamuutujas, Render + UptimeRobot), järgmine samm Spring Boot + PostgreSQL (BackendPlaan.md). Enne alustamist vaata üle, kas Vercel (`planeerija.vercel.app`) ja Render töötavad pärast viimast git push'i (TESTIMINE.md osa 9).

________

### 07.10 testi Geminit

________

Töö sai esitatud ja kursus lõpetatatud! Aitäh sulle ja su tegijatele. We did it!

Esitluse käigus leidis koolitaja mõned pisivead, mida võiks paranda ja pakkus mõned lahendused, mis teeks süsteemi mugavamaks. See on oluline kasutaja tagasiside, mida tahaksin rakendada, et mugavdada see õpi kontseptsioon erikasutajatele.

### Esitluse tagasiside (09.10)

Järjekord on sama, mis koolitaja tagasisidel. Iga prompti järel peatu ja oota „edasi“.

- [ ] **P3. Infomullid ja „Eelarve kategooriad“.**
  - Heleroosas mullis hüüumärk nende sektsioonide pealkirja juures, mis vajavad tegemist enne teisi tegevusi: „Eelarve kategooriad“, „Lisa kulu“, „Püsikulud“, „Tuluallikad“, „Soovituslik sissemakse“. Hover ja klikk (ka klaviatuuriga) näitab lühikest kirjeldust, milleks see on (nt „Kulu saab lisada ainult eelarve kategooriasse. Kui sobivat pole, loo uus.“). Uus komponent.
  - Kasutajale „eelarve“ → „eelarve kategooria“ igal pool („Eelarved“ → „Eelarve kategooriad“, „+ Lisa eelarve“ → „+ Lisa eelarve kategooria“, „Kustutatud eelarved“ jne; en „budget category“). Uuenda CLAUDE.md sõnastikku.
  - „Lisa kulu“ paneelis kategooriate all eraldi valikuline kast: „Ei leia sobivat kategooriat? Loo endale uus.“ + nupp „+ Lisa eelarve kategooria“, mis viib olemasolevale eelarve kategooriate lehele (`/kategooriad`).
- [ ] **P4. „Muu“, ikoonid ja limiidita eelarve kategooria.**
  - „Muu“ on alati olemas (ka uuel kasutajal): „Lisa kulu“ paneelis on see kategooriate seas alati viimane, aga eelarve kategooriate nimekirjas (Ülevaade, Eelarve) on nähtav alles siis, kui sinna on perioodis kulu lisatud.
  - Ikoonid: `kategooriaIkoonid` 18. ikoon `telefon` → mündid (uus joonikoon, päritolu README-sse; püsikulude valikus jääb telefon alles). Avatud ikoonivalikus on kolm rida.
  - Planeerija R1: kui ületust ei kata ükski kategooria ega kasutamata raha (või kasutaja soovib), pakub soovitus ka „Tee limiteerimata“ (kategooria jääb kulude jälgimiseks, limiiti pole).
  - Limiit on valikuline (`KategooriaVorm`): tühi limiit = `limiit: null` ehk limiteerimata. Kategooria ruudul ja real on riba alati täis, roosa nagu graafikus (`.id-roosa` riba), protsenti ega „üle plaani“ pole, summa juures „120 € · Limiteerimata“. Limiteerimata kategooriaid ei arvestata limiitide summas, kasutamata rahas ega Planeerija pakkumistes (R1, R8 kärbe, küsimustega planeerimine). Kõik `arvutused/` funktsioonid saavad `null`-iga hakkama (ei NaN-i), kontrollnäited juurde.
- [ ] **P5. Kiirtegevuste järjekord.** Ülevaate kiirtegevused: Planeeri, Kanna eesmärki, Lisa kulu, Lisa tulu (enamik kasutab hiljem pangalinki, käsitsi kulude lisamine on väiksema hulga vajadus).
- [ ] **P6. Eelarve kategooria Planeerija vestlusest.** Kasutaja kirjutab nt „tee eelarve ravile, 200 € kuus“ → Planeerija näitab eelarve kategooria näidist kaardina nagu ostu plaanil (nimi, ikoon, limiit või limiteerimata; mõju kasutamata rahale, hoiatus, kui limiidid läheksid üle vaba raha). „Muuda“ avab eeltäidetud `KategooriaVorm`-i, „Kinnita“ loob kategooria, siis nupp „Vaata eelarvet“ → `/eelarve/:kategooria`. Serveris uus tööriist (arvutus `arvutused/` kaudu), PlaneerijaReeglid.md uus reegel, plaanide ajalukku uus tüüp („Võta tagasi“ kustutab kategooria), TESTID_PLANEERIJA.md uued testid. Renderisse deploy teeb kasutaja.
- [ ] **P7. Kulude graafikud.** Disain `disain/Graafiku naidis.html` (pakitud fail; aken „Kulud“ + kuu, SVG alagraafik: sujuv joon roosa gradiendiga `#85535C → #C18F97`, ala roosa gradiendiga, horisontaalsed abijooned, y-teljel €, x-teljel päevad, valged markerid tumeroosa äärega, tumeroosa mull summa ja kuupäevaga). Oma SVG komponent (uut teeki ei lisata), arvutused `arvutused/eelarve.js` koos kontrollnäidetega. Kõik graafikud ei tohi olla ühesugused.
  - Ülevaade, „Eelarve kategooriad“ all: jooksev periood palgapäevast palgapäevani (x-teljel kogu periood, joon kuni tänaseni, iga päevaga tuleb üks päev juurde), iga eelarve kategooria oma joonena. Katsetada roosa tooni eri heledusi või pastelle ja kategooria nime joone juures (legend).
  - Eelarve leht (Kulud): perioodi päevade kulud kokku nagu disainis; veebis „Viimased 7 päeva“ paneeli all, mobiilis pärast eelarve kategooriaid ja Planeerija soovituse akent.
  - „Viimased 7 päeva“ → `/tehingud` (Kulud): alati viimase 7 päeva kulude graafik, teistsuguse lahendusega.
  - Aasta vaade (lüliti graafiku kõrval: vaikimisi jooksev periood, ümber aasta vaatesse, kuni 12 kuud kasutusaja järgi) → HILJEM.md. Lüliti tehakse kohe, aasta valik „Tulekul“ sildiga.

