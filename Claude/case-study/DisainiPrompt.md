# Prompt Claude Designile: „7“ disaini viimine valmis äpiga vastavusse

Fail on jagatud osadeks. **Kleebi kõigepealt „Osa 0“** (üldised reeglid, kehtivad kõigile ekraanidele), siis iga järgmine osa eraldi koos selle osa piltidega. Pildid on kaustas `Claude/case-study/pildid/` (390px mobiil, 2× teravus); iga osa lõpus on kirjas, millised pildid sellega üles laadida.

---

## Osa 0 · Üldine (kleebi esimesena)

Tere! Teeme „7“ (eelarve- ja säästuäpp) mobiiliekraanid valmis äpiga vastavusse, et saaksin nendega Behance'i case study't illustreerida. Äpp on vahepeal valmis ehitatud ja testitud (sh koolitaja ja kasutajate tagasiside) ning paljud asjad muutusid. **Õige on alati äpp:** igas osas on kirjas, mis ekraanil muutub, ja lisatud äpi ekraanipildid.

**Kuidas töötada**
- Muuda **olemasolevaid ekraane kohapeal** (kirjuta üle, koopiaid ei tee). Ekraani kood (nt 1a, 2g) jääb samaks.
- **Uued ekraanid** (äpis on, disainis pole) lisa samasse faili teemaga sobivasse kohta koodiga, mis on osas kirjas (5a, 5b …), ja lisa need ka faili „0 Sisukord“.
- **Ainult mobiil.** Faile „8 Veeb …“, variantide ja katsete faile („… variandid“, „Toonikatse“, „Ulevaade Fraunces“, „EDIT“) ära puutu.
- Kasuta ainult olemasolevat disainisüsteemi (fail „7 Disainisusteem“: värvid, fondid Manrope/Figtree, aknad 22px raadiusega, täpiring, identiteedivärvid). Uusi värve ega fonte ei lisa.
- **Pilt on päris äpp.** Kui pilt ja tekst lähevad lahku (eriti paigutus: kus nupp on, mis on mille all), on õige **pilt**. Tekst ütleb, mis muutus, pilt näitab, kuidas see välja näeb.
- Ekraanipiltidel on äpi demoandmed, mis on samad mis disainis: Kertu Tammepuu, periood 10. sept – 9. okt, täna kolmapäev 23. september, palgapäevani 17 päeva.

**Läbivad muudatused (kehtivad kõikjal)**
1. **„Assistent“ → „Planeerija“** kõigis tekstides ja pealkirjades („Assistendil on ettepanek“ → „Planeerijal on ettepanek“, „Assistendi seaded“ → „Planeerija seaded“, „Mida assistent näeb“ → „Mida Planeerija näeb“).
2. **„Kategooria“ → „eelarve kategooria“** pealkirjades: „Eelarve kategooriad“, „Muuda eelarve kategooriat“, „6 eelarve kategooriat“, „Kustuta eelarve kategooria“. Lisamise nupp on lühidalt **„+ Lisa kategooria“**.
3. **Selgituse mull (uus komponent):** pealkirja järel 22px helehall ring (#DDE3E4) tumehalli küsimärgiga „?“ (#4A5F63, Manrope 800, 13px). Avatuna on selle all valge kast (raadius 14px, aknavari, 13/18 tekst, laius kuni 280px). Kasutusel: „Eelarve kategooriad“ (Ülevaade, Eelarve), „Lisa kulu“ → „Kategooria“, „Püsikulud“, „Tuluallikad“, „Soovituslik kuumakse“.
4. **Väike lisamise pill pealkirja kõrval:** valge, katkendjoonega (#D4DBDC), 40px kõrge, „+“ ikoon 16px, tekst 13px poolpaks, külgvahe 12px; pealkiri, „?“ ja pill mahuvad 390px ekraanil ühele reale. Kasutusel: „+ Lisa kategooria“, „+ Lisa püsikulu“, „+ Lisa tuluallikas“, „+ Lisa tulu“.
5. **Kohustuslikud väljad:** sildi järel tärn „Nimi *“, valikulisel väljal sildis „(valikuline)“ („Tähtaeg (valikuline)“, „Limiit perioodis (valikuline)“, „Märge (valikuline)“, „Telefon (valikuline)“).
6. **Vormi viga:** vigase välja ümber punane ääris (#A63A3A) ja välja all punane rida viga-ikooniga („Sisesta nimi.“); põhinupu kohal keskel punane rida „ⓘ Täida või paranda märgitud väli.“.
7. **Põhinupu koht** (ära muuda ühtegi teist ekraani selle punkti järgi):
   - **Ekraani allservas** (nagu disainis praegu): onboardingu kõik 5 sammu (2b, 2c, 2d, 5a, 2e, 2f), registreerimine (3f), parooli taastamine (3g, 3h), kutse vastuvõtmine (2m) ja liitumise kinnitus (4c).
   - **Kohe viimase akna all** (vahe 24px, all jääb tühi taust): sisselogimine (2a, „Pole veel kontot?“ on kohe akna all), planeerija küsimused (2o, 2p, 2q, 5n, 5o), raha liikumise kinnitused (3d, 5v), „Plaan on paigas“ (2t), „Eesmärk on paigas“ (5w), ostu plaan (1e), ekspordi leht (3x), profiili muutmine (3n).
   - Kõik teised ekraanid: nupp jääb sinna, kus see disainis praegu on (alumistes paneelides on see niikuinii sisu all).
8. **Tekstinupud ilma allajoonimiseta** („Vaata kõiki“, „+ Kutsu“, „Muuda limiiti“, „Lisa püsikulud“).
9. **Päise kolm punkti (⋮) ainult seal, kus menüü on:** Eelarve, eesmärgi leht, Planeerija vestlus. Ülevaate, Eesmärkide, Konto, Kontode, uue/muudetava eesmärgi päisest ⋮ ära. Eesmärkide päises ja kategooria detailis on selle asemel „+“.
10. **Graafiku ▼ märk ribal ja kuupäevade rida riba all ära** (Ülevaate vaba raha, Eelarve, eesmärgikaardid).
11. **Planeerija soovituse aken (uus muster):** soovitus on selle osa all, millega see seostub, eraldi valges aknas: üleval helehall pill-silt „Soovitus“, all 40px oranž ring „!“ ja soovituse tekst kõrval, selle all link väikese täpiring-logoga „Planeerijal on ettepanek →“.
12. **Liikmete mullid** on esitähega (K, S, J) liikme värvis, fotot mullis pole.
13. **Puhvrifond on mauve** (mitte roosa). Lissaboni reis eukalüpt, Uus diivan roosa.
14. **Teade** (kinnitus pärast tegevust): valge aken ekraani allosas TabRiba kohal, vasakul roheline (#4E7F5E) ring valge linnukesega, tekst, paremal hall pill „Võta tagasi“. Pilt: `uus-teade.png`.
15. **Kinnitusdialoog pöördumatu tegevuse korral** (kustutamine): pealkirja kohal 40px oranž ring „!“. Pilt: `uus-kustuta-konto-kinnitus.png`.

Kinnita, et said aru, siis saadan osad ükshaaval.

**Pildid Osa 0 juurde:** `uus-teade.png`, `uus-kustuta-konto-kinnitus.png`, `uus-ylevaade-info-mull.png`

---

## Osa 1 · Fail „7 Sisenemine“

**2a Sisselogimine:** „E-post *“, „Parool *“; valge aken lõpeb nupu „Logi sisse“ järel ja „Pole veel kontot? Loo konto“ on kohe akna all (mitte ekraani põhjas).

**3f Registreerimine:** tärnid (Nimi *, E-post *, Parool *, nõustumise rea lõpus *). „Loo konto“ ja „Mul on juba konto“ jäävad ekraani allserva nagu praegu.

**3g Parooli taastamine:** „E-post *“. „Saada link“ ja „Tagasi sisselogimisse“ jäävad ekraani allserva nagu praegu.

**3h Link saadetud:** üleval vasakul tagasi-nool (X asemel); „Saatsime lingi aadressile kertutammepuu@naide.ee“ ühel real. „Tagasi sisselogimisse“ ja „Saada uuesti“ jäävad ekraani allserva nagu praegu.

**Onboarding on nüüd 5 sammu (oli 4).** Kõigil sammudel 5 lõiguga näidik ja „1/5“ … „5/5“. Sammud: 1 sissetulek, 2 püsikulud, **3 eelarve kategooriad (uus)**, 4 esimene eesmärk (oli 3), 5 kokkuvõte (oli 4).

**2b Onboarding 1/5:** „Netosissetulek kuus *“. Palgapäeva rea otstes ümarad noolenupud „<“ ja „>“ (rida on keritav, nähtavad päevad 8–12, valitud 10 roosal). Aken „Miks palgapäev loeb?“ on **alati** näha (mitte ainult veaga): „Eelarve järgib sinu palgarütmi, mitte kalendrikuud. Sinu periood on 10. kuupäevast järgmise kuu 9. kuupäevani.“

**2c Onboarding 1/5 · viga:** nagu 2b ja lisaks väli punase äärisega, „Sisesta summa, siis saame eelarve kokku panna.“ ning nupu kohal „Täida või paranda märgitud väli.“

**2d Onboarding 2/5:** muuda ainult „2/4“ → „2/5“.

**3i Lisa püsikulu (onboardingus):** vormi uus rida **„Ikoon“** (Nime ja Summa vahel): 52px ringid ühes reas, esimene valitud (arve ikoon, õhuke tume rõngas sees), siis maja, välk, telefon, lõpus katkendjoonega „+“. Tärnid: Nimi *, Summa *, Maksepäev *. Summa tühi kohatäitega.

**5a Onboarding 3/5 · eelarve kategooriad (UUS):** sama muster nagu 2d. Pealkiri „Kuhu kulutad iga kuu?“, tekst „Pane igale kuluvaldkonnale limiit. Toit on juba sees, teised lülita sisse või lisa ise.“ Valges aknas read: Toit „350 € ✎“ lüliti sees; Transport ja Meelelahutus katkendjoonega „— €“, lüliti väljas. Akna all tekstinupp „+ Lisa kategooria“. All valges aknas „Eelarve kategooriad kokku 350 €“, „Vaba raha on 1 265 €, eesmärkidele jääb 915 €.“ ja „Edasi“.

**2e → Onboarding 4/5 · esimene eesmärk:** kaardid samad (Reis valitud, Kodu, Auto, katkendjoonega „Lisa“). Kaartide all uus valge aken „Kui palju soovid koguda? *“ väljaga „1 000 €“ (valitud eesmärgi sihtsumma, muudetav). „Edasi“, „Jätan vahele“.

**2f → Onboarding 5/5 · kokkuvõte:** „Soovitatud jaotus · 940 € kuludeks“ → **„Sinu eelarve kategooriad · 350 € kuludeks“**, ruudus ainult sammus 3 sisse lülitatud Toit 350 €. „Eesmärkidele jääb 915 €“, „Esimene eesmärk: Reis“, „Alustame“.

**Pildid:** `2a-sisselogimine`, `3f-registreerimine`, `3g-parool`, `3h-parool-saadetud`, `2b-alustamine-1`, `2c-alustamine-1-viga`, `2d-alustamine-2`, `3i-alustamine-lisa-pysikulu`, `uus-alustamine-3-eelarved`, `2e-alustamine-4`, `2f-alustamine-5`

---

## Osa 2 · Fail „7 Ulevaade“

**1a Ülevaade**
- Päisest ⋮ ära (jääb ainult kuupäev).
- Kiirtegevuste järjekord: **Lisa kulu, Lisa tulu, Kanna eesmärki, Planeeri.**
- Vaba raha: „905 €“, paremal „alles 1 445 €-st“ ja „~53 € päevas“ (perioodi vaba raha sisaldab nüüd ka lisatulu 180 €). Riba ilma ▼ märgi ja kuupäevadeta.
- „Kategooriad“ → **„Eelarve kategooriad“ + „?“ + pill „+ Lisa kategooria“** samal real.
- Väljas söömise rea alt vihjerida ära. Kategooriate akna järel **uus soovituse aken** (Osa 0 p 11) tekstiga: „Väljas söömine läks plaanist üle 40 € võrra. Kategoorias Riided jääb palgapäevani üle 100 €. Tõstame 100 € ümber, et jätkuks ka palgapäevani?“
- Eesmärgid: „Vaata kõiki“ ilma allajoonimiseta, ridadel ▼ märki pole, Puhvrifond mauve.

**1b Ülevaade · tühi olek:** päisest ⋮ ära, kiirtegevuste uus järjekord (Lisa kulu, Lisa tulu, Kanna eesmärki, Planeeri); fookusakna pealkiri **„Lisa oma esimene kulu“** ja nupp „+ Lisa kulu“; „Lisa püsikulud“ ilma allajoonimiseta; eesmärkide aknas „Mille jaoks tahaksid koguda?“ ja valge katkendjoonega „+ Lisa eesmärk“ (mitte hall põhinupp).

**4e Privaatsusrežiim:** äpis veel pole (tulekul). Jäta nagu on.

**3j Püsikulud:** muutusi pole.

**3k Lisa püsikulu:** vormi rida „Ikoon“ nagu 3i (Osa 1) ja tärnid.

**5b Muuda püsikulu (UUS):** sama paneel täidetuna (Üür, maja ikoon valitud, 650 €, 1. kuupäev), pealkiri „Muuda püsikulu“, nupp „Salvesta“, all punane prügikastiga tekstinupp „Kustuta püsikulu“.

**5c Ülevaade · selgitus avatud (UUS):** 1a, kus „Eelarve kategooriad ?“ selgitus on lahti: „Eelarve kategooria on kulude liik (nt Toit). Kulu saab lisada ainult kategooriasse. Kategooriale saad panna perioodi limiidi, aga see pole kohustuslik. Kui sobivat pole, tee uus nupust „+ Lisa kategooria“.“

**5d Lisa kategooria (UUS, alumine paneel):** „Lisa kategooria“: Nimi * („nt Kodu ja aed“), Ikoon (52px ringid ühes reas, valitud korv, lõpus katkendjoonega „+“), „Limiit perioodis (valikuline)“ kohatäitega „Limiteerimata“, hall selgitus „Jäta tühjaks, kui tahad kulusid ainult jälgida. Planeerija hoiab siiski piiri: kulu ei saa võtta teiste kategooriate limiitide ega eesmärkide raha.“, hall rida „Kasutamata raha muutub 165 € → 165 €“, nupp „Lisa kategooria“.

**5e Kanna eesmärki · nimekiri (UUS, alumine paneel):** „Kanna eesmärki“ ja eesmärkide read: ikoon eesmärgi värvis, nimi ja protsendi pill, tume riba, kokkuvõte, paremal ümarad nupud „+“ ja „→“.

**Pildid:** `1a-ylevaade`, `1b-ylevaade-tyhi`, `3j-pysikulud`, `3k-lisa-pysikulu`, `uus-muuda-pysikulu`, `uus-ylevaade-info-mull`, `uus-ylevaade-lisa-kategooria`, `uus-ylevaade-kanna-nimekiri`

---

## Osa 3 · Fail „7 Eelarve“

**1c Eelarve**
- Fookusaknas riba ilma ▼ ja kuupäevadeta, all „Plaanis 940 € kuus. 5 kategooriat 6-st on limiidi piires.“
- „Kategooriad“ + pliiats → **„Eelarve kategooriad“ + „?“ + pill „+ Lisa kategooria“**.
- Väljas söömise ruudus summa all lisaks oranž silt „! 40 € üle plaani“.
- Soovituse aken nagu 1a.
- **Uus aken „Kulud päevade kaupa“** (kategooriate ja soovituse järel): alapealkiri „10. sept – 9. okt“, üleval väike lüliti hallil rööpal „Jooksev periood“ (valitud) / „Aasta“ halli sildiga „Tulekul“ (keelatud). Graafik: vasakul y-telg 0 €, 25 €, 50 €, 75 €, helehallid abijooned; x-teljel 10, 15, 20, 23 (ainult perioodi algusest tänaseni). Pehme roosa joon (#AE7881) ja heleroosa ala selle all. Valitud päeval mull ja marker nagu failis „Graafiku näidis“: läikiv valge marker tumeroosa äärise, varju ja heleda halooga, markerist alla hajuv peen roosa püstjoon, kohal tumeroosa gradiendiga mull (raadius 14px, sees õhuke läige, sügav vari) „67 € / 19. september“ ja väike nool markeri poole.
- **Uus „Püsikulud“ + „?“ + pill „+ Lisa püsikulu“**, valges aknas 4 rida (ikoon, nimi, „1. kuupäeval“, summa, nool).

**3a Eelarve · Tulud**
- „Tuluallikad“ + „?“ + pill „+ Lisa tuluallikas“ päises (all olev katkendjoonega nupp ära).
- Palga alltekstis hall silt „Püsiv“ + „iga kuu 10. kuupäeval“.
- **Suunamise aken uuendatud:** „Said 180 € lisatulu. Kas suunad osa eesmärgile?“, väike hall „See on juba sinu vabas rahas.“, „Kui palju suunata?“ kaks kasti kõrvuti (valitud „72 € / 40%“ tumeda rõngaga, „Muu / sisesta ise“), „Ülejäänud 108 € jääb vabaks rahaks.“, siis eesmärgid (Uus diivan, Lissaboni reis, Puhvrifond: illustratsioon eesmärgi värvis), all tekstinupp „Jätan vabaks rahaks“. Valik „Vaba raha“ ja „Enne valikut …“ ära.
- Akna all „Planeerijal on ettepanek →“. Viimase 6 kuu summad tühikuga („2 280 €“).

**3b Tuluallika lisamine:** väljad valges aknas, tärnid (Nimi *, Summa (neto) *), Konto väli on valik noolega alla.

**3c Oodatud tulu kinnitamine:** jäta nagu on.

**3d Suunamise kinnitus:** summa on 40% soovitus: „72 € liikus eesmärgile Uus diivan“, „Nüüd oled 54% kohal“, „1 632 € / 3 000 €“; nupud kohe akna all.

**2g Kategooria detail (Väljas söömine)**
- Päises ⋮ asemel „+“ (lisab kulu sellesse kategooriasse).
- Kokkuvõttes pliiatsinupu asemel tekstinupp „✎ Muuda limiiti“.
- Soovituse aken nagu 1a.
- Tehingud: kõik perioodi tehingud päevade kaupa („Tehingud · 8 tehingut“), „Näita varasemaid“ ära; tehingutel kategooria ikoon (söögiriistad), kohvitassi pole; nädalapäevad õigeks (23.09 kolmapäev, 21.09 esmaspäev, 19.09 laupäev).

**2h Tehingu lisamine („Uus tehing“)**
- „Summa *“, summa all **uus lüliti Kulu / Tulu**.
- „Kategooria *“ + „?“, paremal „6 kategooriat“. Kategooriamullid murduvad ridadeks (4 + 2), kerimise noolt pole, alguses pole ükski valitud.
- Mullide all hall kast „Ei leia sobivat kategooriat? Loo endale uus.“ + valge pill „+ Lisa kategooria“.
- Konto, Kuupäev („Täna >“), „Märge (valikuline)“, „Kinnita“.

**5f Tehingu lisamine · Tulu (UUS):** lüliti asendis Tulu: kategooriate asemel „Tuluallikas“ mullid Palk, Lisatöö, Tulumaksu tagastus, „+ Muu tulu“; hall kast puudub.

**5g Kalender (UUS, alumine paneel teise peal):** pealkiri „Kuupäev“, „< September 2026 >“, nädalapäevad E T K N R L P, päevad hallides ümarates nuppudes 7 veerus, valitud 23 heleroosa ja paksus kirjas.

**5h Eelarve menüü (UUS, alumine paneel „Eelarve“):** read ümara ikooniga: „Halda eelarve kategooriaid · Nimed, ikoonid ja limiidid“, „Tulud ja palgapäev · Tuluallikad ja palgapäev“, „Kustutatud eelarve kategooriad · Taasta kuni palgapäevani“.

**5i Tulud ja palgapäev (UUS, alumine paneel; asendab Konto 3p):** aken „Palgapäev“ (noolenupud < 8 9 10 11 12 >, 10 roosal, tekst „Eelarve järgib sinu palgarütmi …“), aken „Tuluallikad“ + pill „+ Lisa tulu“, read Palk „2 100 € · Igakuine“, Lisatöö „180 € · Ühekordne“, Tulumaksu tagastus „Kord aastas“ (nool).

**5j Kustutatud eelarve kategooriad (UUS):** paneel selgitusega „Siin on sel perioodil kustutatud eelarve kategooriad. Nende kulud on selle perioodi kuludes sees. Palgapäeval (10.10.2026) kaovad need siit.“ Read: nimi, „Kulutatud … · limiit …“ ja nupp „Taasta“ (tühjalt: „Sel perioodil pole ühtegi eelarve kategooriat kustutatud.“).

**5k Muuda tuluallikat (UUS):** 3b täidetuna (Lisatöö, Ebaregulaarne, 180, Ühekordne, 18.09.2026), „Salvesta“, all punane „Kustuta tuluallikas“.

**5l Muuda limiiti (UUS, kategooria detailist):** paneel „Muuda limiiti“: „Uus limiit (valikuline)“ 150 €, hall selgitus (nagu 5d), „Kasutamata raha muutub 165 € → 165 €“, „Salvesta“.

**5m Kulud (UUS leht, „Viimased 7 päeva“ ↗ nupust):** päis „Kulud“; aken „Viimased 7 päeva · Kokku 263 €“ tulpadega: summad helehallides kastides tulpade kohal (34 € 55 € 67 € 17 € 41 € 22 € 27 €), tulbad heleroosad, tänane tumedam, taga helehallid abijooned, all N R L P E T „Täna“. Siis iga päev oma aknas („Täna, 23. september · 27,00 €“ ja read: kategooria ikoon, märge, kategooria, summa sentidega), all roosa „Vaata veel“. TabRibal aktiivne Eelarve.

**Pildid:** `1c-eelarve`, `3a-tulud`, `3b-lisa-tuluallikas`, `3d-suunamise-kinnitus`, `2g-kategooria`, `2h-lisa-kulu`, `uus-lisa-tulu`, `uus-lisa-kulu-kalender`, `uus-eelarve-menyy`, `3p-tulud-ja-palgapaev`, `uus-kustutatud-eelarved`, `uus-muuda-tuluallikat`, `uus-kategooria-muuda-limiiti`, `uus-tehingud`

---

## Osa 4 · Fail „7 Planeeri“

**Suur muutus (koolitaja tagasiside 09.10):** Planeeri tab avab nüüd kohe **vestluse Planeerijaga**. Vana Planeeri leht (soovituskaardid + teemad) jääb ainult siis, kui AI on seadetes välja lülitatud.

**2n → Planeerija vestlus (algus)**
- Päis: tagasi, „Planeerija“, ⋮ (menüü: „Vestluste ajalugu“ sildiga „Tulekul“, „Planeerija seaded“). TabRiba peidus.
- Üleval kompaktne hall kast: väike logo + „Planeerija soovitab“, sees valge kaart ühe ettepanekuga (R1 tekst nagu 1a) ja paremal all üks hall nupp „Vaatame koos“.
- Selle all Planeerija mull (vasakul logo, valge mull): „Tere, Kertu! Olen Planeerija. Küsi oma eelarve, ostude või eesmärkide kohta ja vastan sinu enda numbrite põhjal.“ Mulli all 3 valget kiirvastuse nuppu üksteise all: „Kas saan lubada 300 € ostu?“, „Kuidas mu eesmärgid graafikus on?“, „Kuhu suunata lisatulu?“.
- All kleepuv valge sisestusväli „Kirjuta sõnum…“ ja ümar hall saatmisnupp **noolega üles**.

**3l → Soovitus vestluses:** soovituse lingilt avaneb vestlus ainult selle soovituse kaardiga (tervitust pole). Kaart „Eelvaade“: „Miks? ^“ on kohe lahti, hallis kastis: „Väljas söömisel on 14 päevaga kulunud 190 € 150 €-st, umbes 14 € päevas. Palgapäevani on 16 päeva, seega oleks vaja kokku 258 € juurde. Riietele pole sel perioodil ühtegi kulu lisatud ja need saavad anda 100 €. Limiitide kogusumma ei muutu.“ Tabel Kategooria / Praegu / Uus / Vahe: **Riided 100 € → 0 € −100 €, Väljas söömine 150 € → 250 € +100 €** (oli 40 €). Nupud „Kinnita“ / „Hiljem“.

**3m → Limiidid uuendatud:** vestluses kinnitatud kaart (logo, silt „Soovitus“, „Limiidid uuendatud. Riided 0 €, Väljas söömine 250 €.“, „Võta tagasi“) ja Teade „Limiidid uuendatud.“ sisestusvälja kohal.

**4f Kõik korras / 4g Uus kasutaja / 4h Soovitused väljas** (AI väljas olek): päis „Planeeri“ keskel, paremal mutrivõti. 4f tekstis „53 € päevarütmi“ (mitte 43). Lehe allservas ainult „Küsi Planeerijalt“: väli „Küsi või kirjuta, mida soovid saavutada…“ + ümar saatmisnupp ja „🔒 Sinu andmed jäävad sinu kontole.“ Teemad (Auto, Reis …) ja „Minu plaanid“ ära (plaanid on seadetes). 4g jääb halli kastiga „Paari päeva pärast oskan sulle soovitusi anda …“.

**4i Vestlus:** nagu 2n, aga hallita kastita. Kasutaja küsib „Kas saan endale lubada 300 € telefoni?“, Planeerija küsib täpsustust: „Millal sul seda vaja on: kohe või saad mõne kuu oodata?“ + kiirvastused „Kohe“, „3 kuu pärast“, „6 kuu pärast“.

**4j Mõtleb:** logo + valge mull „Mõtlen…“. **4k Viga:** mull „Planeerija ei saanud praegu vastata. Proovi uuesti.“ ja selle all valge nupp „Proovi uuesti“. **4l Internetita:** tekst nagu disainis, mullis ikooni pole.

**4m → Vestlus · uus eelarve kategooria:** kasutaja: „Tee mulle eelarve kategooria Lemmikloomad, limiit 40 €“. Planeerija mull: „Teen eelarve kategooria Lemmikloomad limiidiga 40 € kuus. Kasutamata raha muutub 165 € → 125 €.“ Selle all kaart: logo + silt „Soovitus“, „Uus eelarve kategooria Lemmikloomad“, read „Limiit perioodis · 40 € kuus“ ja „Kasutamata raha · 165 € → 125 €“ (paks), nupud „Kinnita“ / „Muuda“.

**4n Planeerija seaded:** pealkiri „Planeerija seaded“. Lülitite akna järel **uus aken „Plaanide ajalugu“** (alltekst „Plaane veel pole“, nool →). „Mida Planeerija näeb“ (tekstis „Planeerija ei näe…“). „Kustuta vestluste ajalugu“ ära.

**Ostu plaan vestlusest (uus põhivoog; vastusele „Kohe“ avaneb eraldi leht):**
- **2r → Mõtleb:** kera sees vestlusmullid (yin-yangi asemel), „Mõtlen sinu plaani peale“ / „See võtab mõne hetke.“, valges aknas 4 rida: „Vaatan vaba säästu ja lisatulu“, „Kontrollin eesmärke“, „Arvutan selle kuu ülejäägi“, „Panen kokku plaani…“; tehtud ridadel heleroheline linnuke, käimasolev rida paksus kirjas, ülejäänud tühja ringiga.
- **1e → Ostu plaan:** päis tagasi + „Planeerija“. Hall fookusaken: väike logo „Planeerija“, „Vaatasin sinu vaba säästu, eesmärke ja selle kuu eelarvet. Siin on minu parim soovitus: Telefon (300 €).“ Valge kaart: roheline silt „✓ Jõuad“, „Uus eesmärk Telefon: 300 €, kohe täis.“, read **Vaja 300 €** (paks), Lisatulust 180 €, Kontolt Säästukonto 120 €, **Puudu 0 €** (paks). Aken „Miks just nii?“: „Kõigepealt võtsin raha, mis on sul juba olemas ja millelegi määramata: suunamata lisatulu ja säästukonto.“ Aken rohelise linnukesega „Pärast ostu jääb vaba raha 125 € kuus“ / „Ost ei muuda sinu igakuist eelarvet.“ Põhinupp „Kinnita plaan“, tekstinupp „Vaata teisi variante“. (Siltidel on ka kollane „Jõuad, kui …“ ja punane „Ei jõua“ variant.)
- **2t → Plaan on paigas:** X üleval paremal, täis täpiring linnukesega, „Plaan on paigas“ / „Raha on eesmärgil koos, võid kohe osta.“; valges aknas rohelise linnukesega read: „Eesmärk „Telefon“ loodud · 300 € · kohe täis“, „Lisatulust 180 € · Kantud eesmärgile“, „Kontolt Säästukonto 120 € · Kantud eesmärgile“; „Vaata eesmärki“, valge „↶ Võta tagasi“, „Tagasi võttes taastuvad kõik endised summad.“

**Auto planeerija (vana voog, AI väljas olek):**
- **2o–2q Küsimused:** sisu sama, nupp kohe viimase kasti all.
- **2s Variant:** numbrid **334 €** ja 9 kuud, „Mis muutub“: Väljas söömine 150 → 82 (−68), Meelelahutus 120 → 65 (−55), Riided 100 → 54 (−46), „Seni jaotamata raha 165 €“, „Autole kuus 334 €“; „Miks just nii?“: „Kärbin ainult seal, mille ise valisid, igast kategooriast sama osa (46%). Toit ja püsikulud jäävad puutumata ning ükski kategooria ei lange alla 40% endisest limiidist.“
- **5n Küsimus 1/5 (UUS):** „Kui suur on sissemakse?“, „Summa, mille tahad auto ostuks kokku koguda.“, „Sissemakse *“ 3000 €, „Edasi“.
- **5o Küsimus 5/5 (UUS):** „Kas kasutame osa säästudest?“, „Kontol Säästukonto on 2 400 €. Kui võtad sealt osa, jääb kuus vähem kõrvale panna.“, valikud „Ei, säästud jäävad puutumata“ (valitud) / „Jah, kasuta 500 € säästudest“.

**5p Plaanide ajalugu (UUS leht):** päis „Plaanide ajalugu“, valges aknas plaan: „Riided → Väljas söömine“, „100 € · 23.09“, hallid nupud „Vaata“, „Muuda“, „Võta tagasi“. Tühjalt katkendjoonega kast „Siia jäävad kõik plaanid, mille kinnitad.“

**Pildid:** `4i-vestlus-tervitus`, `3l-soovitus-vestluses`, `3m-limiidid-uuendatud`, `4f-planeeri-korras`, `4g-planeeri-uus`, `uus-vestlus-ost-kusimus`, `4j-4l-vestluse-olekud`, `uus-vestlus-eelarve-kategooria`, `4n-planeerija-seaded`, `uus-ostu-plaan-motleb`, `uus-ostu-plaan`, `uus-ostu-plaan-kinnitatud`, `2o-auto-2`, `2p-auto-3`, `2q-auto-4`, `2s-auto-variant`, `uus-auto-1`, `uus-auto-5`, `uus-plaanide-ajalugu`, `uus-plaanide-ajalugu-tyhi`

---

## Osa 5 · Fail „7 Eesmargid“

**2i Eesmärkide nimekiri**
- Päises ⋮ asemel „+“ (Uus eesmärk).
- Kaardi alumine osa: ▼ märk ribal ära; kokkuvõtte real paremal kaks 32px ümarat valget nuppu „+“ ja „→“; „+ Tee kanne“ ja jalus „Vaata eesmärki →“ ära (kogu kaart on klikitav).
- Liikmete mullid K S J. Puhvrifond mauve, pildita bänneri muster eesmärgi värvis.
- Uus diivani kaardi järel soovituse aken: „Uus diivan on graafikust veidi maas. Tähtajaks jõudmiseks on vaja 160 € kuus, plaanis on 100 €. Sul jääb iga kuu 165 € kasutamata. Suuname sellest 60 € eesmärgile?“

**4d Ühised:** kaardi muutus nagu 2i, päises „+“.

**2j Tühi olek:** päises „+“, lüliti Kõik / Minu / Ühised jääb nähtavaks. Kera sees vahetuvad ikoonid (lõke, ostukorv, kohvitass) ja üks tume täpp käib ringiratast (pildil kohvitass).

**1d Eesmärgi detail (Lissabon)**
- Bänneril paremal üleval valge ümar pliiatsinupp (vaheta pilt).
- Sildireal „Ühine eesmärk · 3 liiget“ kõrval liikmete mullid K S J (nupud), tähtaja silt järgmisel real. Silt on oma teksti kõrgune (ilma tühja ruumita all).
- „Soovituslik sissemakse“ asemel (pärast esimest kannet) **„Soovituslik kuumakse ?“:** kaks valikut kõrvuti (valitud „60 € / soovitus kuus“ tumeda rõngaga, „Muu / sisesta ise“), Planeerija kommentaar väikese logoga „Oled graafikus. Eesmärgini on vaja veel koguda 1 440 €.“, põhinupp „Kanna 60 €“. See aken on kohe fookusakna all.
- **„Kes kui palju pani“ on nüüd kannete nimekiri** (liikmeribade asemel): iga rida ümar nool-üles ikoon, kuupäev „15.09.2026“, alltekst „Jaan · +2,1%“, summa „50 €“; uuemad ees, kasutajal „Kertu (sina)“; päises „+ Kutsu“.

**4p Eesmärgi detail (Uus diivan):** bänneril pliiats; „Soovituslik kuumakse ?“ (valitud „160 € / soovitus kuus“, „Muu“, „Kanna 160 €“, kommentaari pole, sest soovitus on all); selle all soovituse aken (R3 tekst nagu 2i); **uus aken „Kanded“:** 6 rida 10.09.2026 … 10.04.2026, „+8,7%“, 260 €.

**2y Eesmärgi menüü:** read järjekorras: Muuda eesmärki, Kanna eesmärki, **Peata ajutiselt** („Sissemaksed pausile 1–3 kuuks“, pausi ikoon), **Võta raha välja** („Kogutud raha, kõigi liikmete loal“, nool alla), Kutsu liikmeid. Eraldi aknas „Kustuta eesmärk“ alltekstiga „Eesmärki saab kustutada pärast väljakannet“.

**3e Kanna eesmärki:** eesmärgi real noolt pole; „Summa *“.

**4b Kustuta eesmärk:** pealkirja kohal oranž „!“, „Kustutame eesmärgi Lissaboni reis?“, „Sinu raha on välja kantud. Teiste liikmete 540 € jääb neile ja nemad näevad eesmärki edasi.“, „Kustuta eesmärk“ / „Tühista“.

**2k Uus eesmärk**
- Päisest ⋮ ära. Lüliti „Kes kogub? Isiklik / Ühine“ ära (ühiseks muutub eesmärk alles siis, kui keegi liitub).
- Ikoon: 9 ruutu kahes reas (kahevärvilised illustratsioonid eesmärgi värvis: lennuk, maja, auto, vihmavari, rahakott, ostukorv, gloobus, kink, kokteil) + katkendjoonega „+“.
- **Uus rida „Värv“:** 7 identiteedivärvi 36px mulli, paremal värvi nimi; valitul valge vahe ja tume rõngas.
- „Bänneri pilt · valikuline“: 120px bänneri eelvaade mustriga eesmärgi värvis, paremal all valge pill „🖼 Lisa pilt“ (katkendjoonega kasti asemel).
- „Sihtsumma *“, „Tähtaeg (valikuline)“ (pp.kk.aaaa + kalendri ikoon).
- Soovituse fookusaken eesmärgi värvis: „9 makset palgapäeviti“, „223 € kuus“, „Kolmekesi on see 75 € inimese kohta.“
- „Kutsu kaasa“: S, J mullid + katkendjoonega „+“, „Sandra ja Jaan saavad kutse, kui eesmärk on loodud.“

**2z Muuda eesmärki:** päisest X ära. Ikoonid ja värv nagu 2k. Bänneril kaks valget pilli „Vaheta pilt“ ja „✕ Eemalda“. Soovituse aken kohe vormi all: „Puudu 1 440 € · 8 kuud“ + silt „Uueneb muutmisel“, „Uus soovituslik sissemakse“, „180 € kuus“, „Kolmekesi on see 60 € inimese kohta.“ Liikmed esitähtedega, ilma „Omanik“ ja „−“ nuppudeta. „Kutsu veel“ asemel eraldi aken „Kutsu kaasa“ („Kutse saadetakse, kui salvestad muudatused.“).

**2l Liikme kutsumine:** „Või saada e-postiga *“.

**2w Kutsu äpist:** Sandra ja Jaan on juba liikmed, nende real hall silt „Liige“ (valida ei saa); valitud on Liis Mets ja Marko Saar (kiibid üleval), „Saada kutse (2)“.

**2m Kutse:** muutusi pole. **4c Liitumise kinnitus:** pealkiri „Liitusid eesmärgiga Lissaboni reis“.

**5q Eesmärgi detail · tähtajata (UUS, Puhvrifond):** sildid „Isiklik eesmärk“ ja „Ilma tähtajata“, „Kogutud 800 € · 40%“, „Soovituslik kuumakse ?“ ainult väljaga „Summa *“ (0,00 €), kommentaar „Tähtaega pole, kanna siis, kui saad. Eesmärgini on vaja veel koguda 1 200 €.“, „Kanna eesmärki“, aken „Kanded“ (20.09.2026 135 €, siis 133 €).

**5r Võta raha välja (UUS paneel):** nagu 3e: „Uus diivan · Isiklik · 1 560 € / 3 000 €“, „Summa *“, kiirvalikud „1 560 € kõik“, 100 €, 200 €, „Kuhu“ Palgakonto, „Pärast väljakannet“ ja „Võta raha välja“.

**5s Peata ajutiselt (UUS paneel):** „Kui kauaks?“ kiibid 1 kuu (valitud) / 2 kuud / 3 kuud, „Sissemakse 100 € kuus jääb vahele kuni 23.10.2026. Vabanev raha jääb kasutamata rahaks. Pärast seda jätkuvad sissemaksed ise.“, „Peata 1 kuuks“.

**5t Liikme aken (UUS paneel):** pealkiri „Kertu“, valges aknas pilt + „Kertu (sina)“ / „44% kogutud summast“, riba liikme värvis, hallid ruudud „Panus 420 €“ ja „Kandeid 7“, „Viimane kanne 10.09.2026 · 60 €“.

**5u Kutsu kaasa (UUS paneel uue eesmärgi vormis):** Nimi *, E-post * (ümbrikuga), „Lisa“, tekstinupp „Vali kontaktidest“.

**5v Kande kinnitus (UUS):** nagu 3d: „160 € liikus eesmärgile Uus diivan“, „Nüüd oled 57% kohal“, „1 720 € / 3 000 €“, „Valmis“ / „Võta tagasi“.

**5w Eesmärk on paigas (UUS, pärast „Loo eesmärk“):** X, täis täpiring eesmärgi värvis ja ikooniga, „Eesmärk on paigas“, „Suvi Saaremaal: tähtaega pole, kanna siis, kui saad.“, „Vaata eesmärki“, „↶ Võta tagasi“.

**5x Peatatud eesmärk (UUS komponendi olek):** kaardil ja Ülevaate real hall riba, hall protsent, silt pausi ikooniga „Peatatud kuni 23.12.2026“, kokkuvõttes „· peatatud“.

**Pildid:** `2i-eesmargid`, `4d-eesmargid-yhised`, `2j-eesmargid-tyhi`, `1d-eesmark-lissabon`, `4p-eesmark-diivan`, `2y-eesmargi-menyy`, `3e-kanna-eesmarki`, `2k-uus-eesmark`, `2z-muuda-eesmarki`, `2l-kutsumine`, `2w-kutsu-apist`, `2m-kutse`, `4c-liitumise-kinnitus`, `uus-eesmark-puhvrifond`, `uus-vota-raha-valja`, `uus-peata-ajutiselt`, `uus-liikme-aken`, `uus-kutsutu-vorm`, `3d-kande-kinnitus`, `uus-eesmark-loodud`, `uus-eesmargikaart-peatatud`

---

## Osa 6 · Fail „7 Profiil“ (Konto)

**2u Profiil ja seaded**
- Päisest ⋮ ära; profiilikaardil pliiatsid ära (muutmine on real „Profiil“).
- Vahendid: ainult „Kontod 3“ ja „Jagamine“ (silt „Tulekul“). Kategooriad, Püsikulud ning Sissetulek ja palgapäev ära (need on Eelarve lehel ja menüüs).
- Rakendus: Privaatsusrežiim lüliti asemel silt „Tulekul“; Teavitustel ainult nool (ilma „Sees“).
- Sätted: ainult „Privaatsus ja andmed“ (Ekspordi andmed on selle sees).

**3n Profiili muutmine:** pildi nurgas pliiatsi asemel pildi ikooniga nupp; „Nimi *“, „E-post *“; uus rida kõrvuti „Suunakood“ (+372) ja „Telefon (valikuline)“ 5234 5678; **uus aken „Ülevaate bänner“** („Pilt Ülevaate ülaosas. Ilma pildita on seal muster.“, bänneri eelvaade, pillid „Vaheta pilt“ ja „✕ Eemalda“); „Salvesta“ kohe akende all.

**3o Turvalisus:** PIN-rea ikoon kilp; Arvuti ja Sülearvuti ikoon sülearvuti. **3r, 3w, 4a:** muutusi pole (taustal uus Konto leht).

**3p Sissetulek ja palgapäev:** see leht on asendatud Eelarve menüü paneeliga „Tulud ja palgapäev“ (Osa 3, 5i). Tee 3p selle järgi ümber või märgi aegunuks.

**3t Kategooriad:** pealkiri „Eelarve kategooriad“, fookusaknas „6 eelarve kategooriat / perioodis“; TabRibal aktiivne Eelarve (leht avaneb Eelarve menüüst).

**3u Kategooria muutmine:** pealkiri „Muuda eelarve kategooriat“, „Nimi *“, „Limiit perioodis (valikuline)“ + hall selgitus (nagu 5d), hall rida „Kasutamata raha muutub 165 € → 165 €“, „Salvesta“, all punane „🗑 Kustuta eelarve kategooria“.

**3v Keel:** eraldi lehe asemel Konto lehel avanev alumine paneel „Keel“ (Eesti ✓ / English).

**3x Ekspordi andmed:** info „Faili tuleb 29 tehingut: kuupäev, summa, tüüp, kategooria ja märge.“; „Laadi alla“ kohe info all.

**3y Privaatsus ja andmed:** info valges aknas kilbi ikooniga; „Kustuta konto“ hall prügikasti ikoon ja silt „Tulekul“. **3z** jäta nagu on (tulevikuks).

**2x Kontod ja kaardid:** päisest ⋮ ära; kontode ja kaartide ridade paremas ülanurgas väike hall ristike (kustutamine; viimasel kontol pole); kaardiridadel nool ära.

**3q Lisa konto:** „Nimi *“, „Viimased numbrid *“ (väljal ainult numbrid „2210“). **3s Lisa kaart:** „Viimased 4 numbrit *“, Seotud konto ilma värvitäpita.

**5y Profiilipilt (UUS paneel):** aken „Värv“ („Pildi asemel on sinu nime esitäht selles värvis.“, 7 identiteedivärvi mulli), all valge pill „🖼 Laadi pilt üles“.

**5z Muuda parooli (UUS paneel):** „Praegune parool *“, „Uus parool *“, „Korda uut parooli *“, „Vähemalt 8 tähemärki · Vähemalt üks number“, „Salvesta“.

**6a Kontod · pakk lahti (UUS):** puudutusega avanevad kõik kolm kontokaarti 150px kõrgusena üksteise all (Palgakonto eukalüpt, Sularaha roosa, Säästukonto mauve).

**6b Kustuta konto (UUS kinnitus):** oranž „!“, „Kustutame konto Palgakonto?“, „Konto ja sellega seotud 2 kaarti kaovad äpist. Tehingud jäävad alles. Põhikontoks saab Sularaha.“, „Kustuta“ / „Tühista“.

**Pildid:** `2u-konto`, `3n-profiil`, `uus-profiilipilt`, `3o-turvalisus`, `uus-muuda-parooli`, `3t-kategooriad`, `3u-muuda-kategooriat`, `3v-keel`, `3x-eksport`, `3y-privaatsus`, `2x-kontod`, `uus-kontod-pakk-lahti`, `uus-kustuta-konto-kinnitus`, `3q-lisa-konto`, `3s-lisa-kaart`

---

## Osa 7 · Fail „7 Assistent“ (komponendileht)

- **B Vihjerida:** „Planeerijal on ettepanek →“.
- **1, 2, K1:** tekst „Väljas söömine läks plaanist üle 40 € võrra. Kategoorias Riided jääb palgapäevani üle 100 €. Tõstame 100 € ümber, et jätkuks ka palgapäevani?“; „Miks?“ tekst nagu Osa 4 punktis 3l.
- **4 Eelvaade:** Riided 100 € → 60 € ja Väljas söömine 150 € → 190 € jäävad komponendi näiteks; „Limiidid kokku jäävad 940 €“.
- **5 Kinnitatud:** „Limiidid uuendatud. Riided 0 €, Väljas söömine 250 €.“
- **6 Tagasi võetud:** „Endised summad taastatud.“
- **8 Viga:** „Praegu ei saanud soovitust teha. Saad muuta ka ise.“ + „Muudan ise“.
- **Lisa uued komponendid:** selgituse mull „?“ suletud ja avatud (Osa 0 p 3); soovituse aken (Osa 0 p 11); Teade (p 14); väike lisamise pill (p 4); silt „Soovitus“, „Tulekul“, „Soovitame“, „✓ Laekunud 10.09“, „🕒 Ootel“, „Oodatud“; täpiringi olekud (logo, ootab, ümbrik, linnuke täis, protsent eesmärgi värvis, liitumise märk, mõtleb vestlusmullidega).

**Pildid:** `sA-s9-soovituskaardid`, `uus-silt`, `uus-taepiring`, `uus-teade`, `uus-ylevaade-info-mull`

---

**Jäävad muutmata:** 2d (ainult „2/5“), 3j, 2m, 3r, 3w, 4a, 3c, 4e, 3z, kõik „8 Veeb“ failid ja variantide/katsete failid.
