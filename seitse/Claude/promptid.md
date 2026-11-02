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
- [x] P3 Infomullid ja „Eelarve kategooriad“ (`InfoMull` heleroosa „!“: eelarve kategooriad Ülevaates ja Eelarves, „Lisa kulu“ kategooria valik, püsikulud, tuluallikad, soovituslik sissemakse / kuumakse; `Aken` prop `info`; kasutajale „eelarve“ → „eelarve kategooria“ (en „budget category“), kitsal ekraanil „+ Lisa eelarve kategooria“ pealkirja all; „Lisa kulu“ paneelis kast „Ei leia sobivat kategooriat?“ → `/kategooriad`; Ülevaates Planeerija kõige tähtsama ettepaneku kast selle osa all, millega see seostub: limiidid ja lisatulu eelarve kategooriate all, eesmärgid eesmärkide all; reegel igal lehel: soovitus on selle osa all, millega see seostub, eesmärgi lehel nüüd sissemakse akna all)
- [x] P4 „Muu“, ikoonid ja limiteerimata eelarve kategooria (`limiit: null` / `onLimiit()`: „120 € · Limiteerimata“ ja täis roosa riba, ei lähe limiitidesse, kasutamata rahasse ega Planeerija pakkumistesse; `KategooriaVorm` limiit valikuline; R1 ilma doonori ja kasutamata rahata pakub „Tee limiteerimata“; „Muu“ alati olemas ja kustutamatu, limiteerimata „Muu“ Eelarves ja Ülevaates alles kulu järel; ikoon telefon → mündid (Lucide coins, README)). Lisaks varjatud piir: kulu limiteerimata kategooriasse ei tohi ületada perioodi kasutamata raha (`vabaLimiteerimatale()`), muidu veateade ja hoiatuse kast selgitusega
- [x] R1 tõste katab ka palgapäevani jäänud päevad (vaja = ületus + päevakulu × jäänud päevad; doonor annab ainult seda, mida ise palgapäevani ei vaja; kasutamata rahast mitte üle kasutamata raha; tekst „… et jätkuks ka palgapäevani?“, põhjenduses arvutus; Kertu demo nüüd Riided 100 → 0, Väljas söömine 150 → 250)
- [x] P5 Kiirtegevuste järjekord (Ülevaade: Planeeri, Kanna eesmärki, Lisa kulu, Lisa tulu)
- [x] Planeerija kaks vaadet (kasutaja leitud segadus 09.10): Planeeri tab (AI sees) avab vestluse tervituse ja valmisküsimustega (`/planeeri` → `/planeeri/vestlus`); link „Planeerijal on ettepanek“ avab vestluse ainult selle soovituse kaardiga (põhjendus, nupud, ka R2 „Selge“ / „Vaata kategooriat“), lisaküsimusega läheb serverisse kaasa, millise ettepaneku kohta küsitakse; seaded vestluse „…“ menüüs; vana Planeeri leht AI väljas ja demo olekutes. Planeeri tabis lisaks üleval kompaktne hall kast „Planeerija soovitab“ (üks juhuslik ettepanek valges kaardis, selle all tervitus)
- [x] P7 Kulude graafikud (oma SVG, uut teeki pole; `paevaKulud()`, `kogunev()`, `graafikuSkaala()`): Eelarve „Kulud päevade kaupa“ alagraafik nagu disainis (mull ja marker, mobiilis kategooriate järel, veebis 7 päeva all), Ülevaate „Kulud kategooriate kaupa“ (kogunevad jooned legendiga) võeti kasutaja soovil ära → HILJEM.md, `/tehingud` 7 päeva tulbad; lüliti „Jooksev periood“ / „Aasta“ Tulekul (HILJEM.md). Parandus: Eelarve graafiku x-telg ainult perioodi algusest tänaseni; 7 päeva tulpade taga helehallid abijooned, summad helehallides kastides
- [x] P6 Eelarve kategooria Planeerija vestlusest (R9: serveris `loo_eelarve`, arvutus `uueKategooriaMoju()`; kaart limiidi, kasutamata raha ja hoiatusega, „Kinnita“ / „Muuda“ (eeltäidetud vorm), „Vaata eelarvet“; limiidi küsimine ja nime mälu; plaan „Uus eelarve kategooria“, „Võta tagasi“; TESTID_PLANEERIJA.md 28–32 ✓; Renderisse deploy teeb kasutaja)

### Juhusliku testimise parandused (12.10)

- [x] 1) InfoMulli selgitus jääb paneeli sisse (veebis „Lisa kulu“ dialoog 560px: kast paigutati ekraani järgi ja ulatus üle paneeli serva; nüüd `closest("dialog")` piirid, laius samast arvutusest)
- [x] 2) Mobiilis puudutatud nupul sinist kasti pole (`body` `-webkit-tap-highlight-color: transparent`; klaviatuuri fookusrõngas jääb)
- [x] 3) InfoMull helehall „?“ (taust `--riba-rada`, märk `--ikoon`, kontrast AA; enne heleroosa „!“; CLAUDE.md uuendatud)
- [x] 4) „+ Lisa kategooria“ (en „Add category“) kõikjal (nupud ja paneeli pealkiri, info tekst); päise pillid kompaktsemad (13px, ikoon 16px, külgvahe 12px, pealkirjaga vahe 8px): 390px ekraanil Ülevaates ja Eelarves pealkirjaga samal real (mõõdetud et/en), kitsamal murdub alla
- [x] 5) Graafiku lüliti „Jooksev periood“: hall segment visuaalselt rööpa keskel (oli geomeetriliselt keskel, aga vari täitis alumise vahe; `.graafik .lulitus` padding 3px 4px 5px)
- [x] 6) Eesmärgi lehe silt „Ühine eesmärk · 3 liiget“ ilma tühja ruumita all (sildirida venitas sildi liikmete mullide 32px kõrguseks; `.eesmark-sildid` `align-items: center`, silt 26px)
- [x] Case study disaini prompt Claude Designile (`Claude/case-study/DisainiPrompt.md`, osad 0–7 failide kaupa; 99 äpi ekraanipilti 390px kaustas `Claude/case-study/pildid/`, 71 disainiekraani võrreldud äpiga; ainult mobiil, ekraanid üle kirjutada, äpi uued ekraanid 5a–6b)
- [x] 7) „?“ selgitus sulgub teise vajutusega (klõps vahetab olekut; puudutus ei ava enam hiire- ja fookussündmusega topelt: `pointerType === "mouse"`, fookus avab ainult klaviatuuriga `:focus-visible`); testitud puute, hiire, Tab ja Escape'iga
- [x] 8) Graafiku mull disaini „Graafiku näidis“ järgi: gradient (`--id-tume` 12% heledam → 10% tumedam), sisemine läige ja sügav vari, nool markeri poole, alla hajuv püstjoon, läikiv marker varjuga, päeva vahetades sujuv liikumine (vähendatud liikumisega ilma)
- [x] Parooli taastamine (/parool, 3g ja 3h): mobiilis nupud ekraani allservas nagu disainis, registreerimisel ja onboardingus (`.alustamine-vahe`, vorm ja saadetud olek `flex: 1`); veebis endiselt sisu all
- [x] Ülevaate kiirtegevuste järjekord: Lisa kulu, Lisa tulu, Kanna eesmärki, Planeeri (P5 järjekord muudetud; CLAUDE.md, case study prompt ja pildid 1a, 1b uuendatud)

### Uued muudatused (18.10)

- [x] Mobiilis TabRiba taga valge hajumine (`.tab-riba-hajumine`: täislaiuses ekraani all, 18px + riba + 40px = 136px, läbipaistev → valge 30% kõrgusel, riba all ja sisu peal, `pointer-events: none`; samas komponendis ja sama tingimusega mis riba, veebis peidus)
- [x] Nuppude varjud õrnemaks (muutujad `--vari-nupp` põhinupp ja kõik muud nupud (endine `--vari-pohinupp` + `--vari-teisene-nupp`), `--vari-segment` Lulitus ja sageduse kiibid, `--vari-ikoonnupp` ümarad ikoonnupud (ka profiilipildi ja kutse − / + nupp); mitte-nuppudel vana vari: `--vari-mull` (tabiriba Planeeri mull, vestluse mull), `--vari-ikoon-ring` (ikoonirõngad ridades, teadetes, hoiatustes); äärist ei lisatud)
- [x] Eesmärkide ribad ühtseks Ülevaate tumeda variandiga (`variant="tume"`: eesmärkide kaardid, eesmärgi lehe FookusAken vahepunktidega eesmärgi värvis, liikme aken, /naidised FookusAkna näide); eelarve ribasid ei muudetud
- [x] Lulituse segmendi vari ilma pehme alumise varjuta (`--vari-segment` = `inset 0 1px 0 rgba(255,255,255,.5), 0 1px 2px rgba(28,47,51,.10)`; raja 4px polsterdusse ei teki enam halli riba; kontrollitud ekraanipildiga 390 × 844 Eelarves)
- [x] AI-paus: server ei vasta (`/health` 10 s, vastus 60 s) või annab vea → vestluses üks pehme sõnum „Planeerija teeb väikese AI-pausi. Reeglitepõhine planeerimine töötab edasi.“ (endise „Proovi uuesti“ vea asemel), äpp nagu AI väljas (`aiSees`: Planeeri, vihjerida, plaanide „Muuda“), taustakontroll iga 30 s toob AI tagasi ilma lehte laadimata; testitud Chrome'iga (server maas, ripub, tagasi, aeglane vastus)
- [x] Planeerija Renderist Vercel'i funktsioonideks (haru `vercel-ai`): agent stateless (mälu brauseri sessionStorage'is: viimased 10 sõnumit, viimane ost, ootel eelarve kategooria, kuni vahelehe sulgemiseni), `api/health.js` ja `api/planeerija.js`, Express jääb lokaalseks (sama `vastaParingule()`), `vercel.json` ilma `/api/` ümbersuunamiseta + `maxDuration: 60`, `@google/generative-ai` front-endi paketiks; lokaalsed testid 1, 2, 16–18, 21, 30, 31 ✓; deploy ja Verceli seaded teeb kasutaja
- [x] AI „läks kohe offline“ (19.10): põhiaadressil oli `VITE_PLANEERIJA_URL=/api`, aga `master`'is polnud `api/` kausta (`/api/health` andis äpi HTML-i) ja Render oli peatatud („Service Suspended“); `vercel-ai` → `master` (fast-forward, push), Vercelis kontrollitud `/api/health` ja ostu jätk „Kohe“ mäluga ✓
- [x] Logo täpid gradiendis (kasutaja pildi järgi): väikesel Taepiringil kõik 16 täppi diagonaalses gradiendis, ülal paremal `--katkendjoon` → all vasakul `--id-tume`; mõtlemise animatsioon ja suured ringid muutmata
- [x] Testijate demo nupud (25.10): Ülevaates demorežiimis paremal üleval „Registreeru“ (hall põhinupp → `/registreerimine`, onboarding) ja „Taasta näidisandmed“ (roosa teisene nupp, Teade), et ja en, mobiilis lehe ülaservas, veebis päise all; taastamine kustutab ka Planeerija vestluse mälu. Andmed olid juba enne ainult testija brauseris (localStorage), teised muudatusi ei näe
- [x] Keelevalik sisselogimisel ja registreerimisel (25.10): paremas ülanurgas kompaktne `KeeleValik` (ET | EN `Lulitus`), keel salvestub nagu Konto → Keel (ühine `components/keeled.js`)
- [x] Logo gradiendi täpid kadusid mobiilis soovituse kaartidel (25.10): sama värvi logod jagasid gradiendi id-d ja `url(#…)` võttis esimese, mis oli mobiilis peidetud veebipäises (`display: none` → täppe ei joonistata); nüüd igal Taepiringil oma id (`useId()`) gradiendile ja täitumise maskile
- [x] Planeerija vestluse sisestuskasti fookusrõngas kasti välisserval (25.10): `outline-offset` −2px → 0; sissepoole jäänud rõngast paistis mobiilis vari väljapoole ja saatmisnupp jäi rõngale 4px kaugusele
- [x] Kiirtegevuste hover (25.10): kõigil neljal silt ja mulli ikoon `--aktsent` (hiirega üle ja puudutades `:active`, 0,15 s üleminek); enne muutus ainult lingina tehtud „Planeeri“ silt üldise `a:hover` reegliga
- [x] Kulude graafiku vaate lüliti („Jooksev periood“ / „Aasta“ Tulekul) peidetud (25.10): `KuluGraafik` ilma `Lulitus`eta, stiilid ja tõlked alles, tagasi panemise juhis HILJEM.md → „Kulude graafikud“
- [x] Ülevaates demorežiimis keelevalik palgapäeva pilliga samal real paremal (`KeeleValik reas`, mobiil ja veeb); veebis demo nupud 24px päise all (enne 80px), tervitus jääb oma kohale
- [x] Näidiseesmärkide nimed inglise keeles (25.10): New sofa, Lisbon trip, Buffer fund (`eesmargiNimi.js`, tõlge ainult muutmata vaikenimel, võrdlus mõlema keelega); Provider annab eesmärgid valitud keeles (lehed, soovitused, Planeerija), plaanide ajalugu tõlgib salvestatud nime; /naidised ingliskeelsed näidistekstid uuendatud
- [x] /naidised plokk „Värvid ja fondid“ Demo navigatsiooni all (02.11): fondid (Manrope, Figtree), põhivärvid, olekud ja identiteedivärvid nagu disainisüsteemis; hex loetakse muutujad.css-ist (`VarvidJaFondid.jsx`), ET ja EN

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


__________

Siin on juhusliku testimise teel saadud paranduste nimekiri. Küsi kui midagi segaseks jääb. Tee ette [] nimekirjale ja hakka ükshaaval parandama. 


__________
