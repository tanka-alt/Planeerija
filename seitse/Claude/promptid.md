# "7" promptid Claude Code'ile

Kopeeri siia iga prompt enne kasutamist. Märgi tehtud prompt linnukesega [x].
Kui prompt on pikk, kasuta alati lõplikku versiooni (koos parandustega).

Üldreegel, mis käib iga prompti juurde:
> Vaata disainist ja järgi täpselt; kui minu kirjeldus erineb disainist, on disain õige.

---

## Tehtud

- [x] Etapp 0 (kaustastruktuur, router, i18n, CSS, Context, näidisandmed)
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
- [x] L1 Näidiste leht (/naidised) ja päris Ülevaade
- [x] L2 Eelarve leht ja tehingu lisamine (LisaTehing, HoiatusTeade)
- [x] L3 Kategooria detail
- [x] L4 Eesmärkide leht
- [x] L5 Eesmärgi detail ja kandmine
- [x] L5b EesmargiPopup, EesmargiKaardi nupud, Ülevaate kandmine
- [x] L6 Sisselogimine
- [x] L7 Alustamine (onboarding)
- [x] L7b Demorežiim, onboardingu aadressid, registreerimine
- [x] L8 Planeerija Auto voog

---

## Etapp 1: komponendid (kõik tehtud)

### [x] AlumineLeht

```
Järgmine komponent: AlumineLeht. Vaata disainist tehingu lisamise paneeli (disain/7 Eelarve.dc.html, ekraan 2h) ja kandmise paneeli (disain/7 Eesmargid.dc.html). Järgi disaini täpselt; kui minu kirjeldus erineb, on disain õige.
- Alt avanev paneel: taust tumeneb, paneel libiseb alt üles, ülaosas väike tõmbesang ja pealkiri.
- Sisu tuleb children kaudu, et sama raami saaks kasutada tehingu lisamiseks, kandmiseks, kutsumiseks ja menüüdeks.
- Sulgub: tausta klõpsuga, Escape klahviga ja sulgemisnupuga. Avatud olekus ei saa taga olevat lehte kerida.
- Ligipääsetavus: fookus liigub paneeli sisse ja sulgemisel tagasi nupule, mis selle avas.
- Veebis (≥ 1024px) võib paneel olla ekraani keskel dialoogina, kui disain nii näitab.
- Animatsioon lühike ja pehme, prefers-reduced-motion korral ilma animatsioonita.
Kui valmis, vaata HILJEM.md läbi: "Lisa kulu" nupp avab AlumineLehe (sisu esialgu ainult pealkiri "Lisa kulu").
```

### [x] Sammunaidik

```
Järgmine komponent: Sammunaidik. Vaata disainist onboardingut (disain/7 Sisenemine.dc.html, ekraanid 2b–2f) ja planeerija küsimusi (disain/7 Planeeri.dc.html). Järgi disaini täpselt; kui minu kirjeldus erineb, on disain õige.
- Näitab, mitmes samm käib ja mitu kokku on (näiteks 2/4).
- Kuju disaini järgi (täpid, riba või tekst).
- Ekraanilugejale loetakse "Samm 2 / 4".
Pane Ülevaate lehele kaks näidet: 1/4 ja 3/5.
```

### [x] ValikKaart

```
Järgmine komponent: ValikKaart. Vaata disainist onboardingu eesmärgi valikut (disain/7 Sisenemine.dc.html, ekraan 2e) ja planeerija valikuid (disain/7 Planeeri.dc.html, ekraanid 2n ja küsimused). Järgi disaini täpselt; kui minu kirjeldus erineb, on disain õige.
- Valitav ruut: ikoon ja tekst. Valitud olekus disaini järgi esile tõstetud.
- Kaks režiimi: üks valik (nagu raadionupud) ja mitu valikut (nagu linnukesed).
- Keelatud olek: näiteks "Toit" planeerijas on luku ikooniga ja seda ei saa valida.
- Valikud ja valitud väärtus propsidena, et leht otsustaks ise, mis valikuga juhtub.
- Klaviatuuriga kasutatav ja ekraanilugejale arusaadav.
Pane Ülevaate lehele kaks näidet: eesmärgi valik (üks valik: Reis, Auto, Kodu, Puhvrifond, Muu) ja "Millest oleksid nõus vähem kulutama?" (mitu valikut, Toit lukus).
```

### [x] TuhiOlek

```
Järgmine komponent: TuhiOlek. Vaata disainist tühja ülevaadet (disain/7 Ulevaade.dc.html, ekraan 1b) ja eesmärkide tühja olekut (disain/7 Eesmargid.dc.html). Järgi disaini täpselt; kui minu kirjeldus erineb, on disain õige.
- Keskel Taepiring (hall, ikooniga, ring "oota"), selle all pealkiri, lühike tekst ja nupp.
- Tekst, ikoon ja nupp propsidena.
Pane Ülevaate lehele näide: eesmärkide tühi olek ("Sul pole veel eesmärke", nupp "Lisa eesmärk").
```

### [x] Teade

```
Järgmine komponent: Teade. Vaata disainist kinnitusteateid (näiteks "Kulu lisatud", "Limiidid uuendatud"). Järgi disaini täpselt; kui minu kirjeldus erineb, on disain õige.
- Lühike teade ekraani allosas (mobiilis TabRiba kohal), kaob mõne sekundi pärast ise.
- Valikuline nupp "Võta tagasi".
- Ekraanilugejale teatatakse (aria-live).
- Teadet saab kutsuda igalt lehelt ühe funktsiooniga (näiteks Contexti kaudu), et igal lehel ei peaks seda eraldi tegema.
Pane Ülevaate lehele nupp, mis näitab teadet "Kulu lisatud" koos "Võta tagasi" nupuga.
```

---

## Etapp 1: lehed

Iga lehe prompti juurde käib: kasuta olemasolevaid komponente, uusi ainult vajadusel (ja lisa need CLAUDE.md tabelisse). Kõik numbrid tulevad arvutused/ funktsioonidest, lehtedel ei arvutata. Andmed loetakse ja salvestatakse Contexti kaudu. Tekstid tõlkevõtmetega (inglise tõlked võivad esialgu puududa, varukeel on eesti).

### [x] L1 Näidiste leht ja päris Ülevaade

```
Tõsta kõik komponentide näited Ülevaate lehelt uuele lehele /naidised (Naidised.jsx). Iga näite kohal väike pealkiri komponendi nimega. Lisa sinna ka nupp "Taasta näidisandmed" (tühjendab localStorage'i ja laadib Kertu andmed uuesti). Menüüs /naidised linki pole, see avatakse aadressi kaudu. Uuenda HILJEM.md: näidised enam Ülevaatelt koristada ei tule.

Siis ehita päris Ülevaade disaini järgi (disain/7 Ulevaade.dc.html, ekraan 1a; veebivaade disain/8 Veeb Ulevaade.dc.html). Järgi disaini täpselt; kui minu kirjeldus erineb, on disain õige.
- Tervitus kasutaja nimega, Banner (ülevaate pilt), FookusAken "Vaba raha" (alles 725 € 1 265 €-st, ~43 € päevas, riba), kiirtegevused, kategooriate aken (KategooriaRuudud), eesmärkide aken (EesmargiKaardid), lähenevad püsikulud – nii nagu disainis.
- Arvutused faili arvutused/eelarve.js (kui pole veel), kontrollnäidetega:
  - vabaRaha(sissetulek, pysikulud): 2100 − 835 = 1265
  - allesPerioodis(vabaRaha, kulutatud): 1265 − 540 = 725
  - paeviPalgapaevani(tana, palgapaev): 2026-09-23, palgapäev 10 → 17
  - paevaryhm(alles, paevi): 725 / 17 ≈ 43
- Tänane kuupäev tuleb Providerist.
- Tühi olek (ekraan 1b), kui tehinguid pole: TuhiOlek.
- Kiirtegevus "Lisa kulu" avab tehingu lisamise paneeli (järgmine prompt), kuni seda pole, jäta see HILJEM.md-sse.
Kontrolli, et kõik numbrid klapivad disainiga.
```

### [x] L2 Eelarve ja tehingu lisamine

```
Ehita Eelarve leht (disain/7 Eelarve.dc.html, ekraan 1c) ja tehingu lisamise paneel (ekraan 2h). Järgi disaini täpselt; kui minu kirjeldus erineb, on disain õige.
Eelarve leht:
- Lulitus Kulud / Tulud. Tulud on etapp 2: seni näita Tulude all TuhiOlek teksti "Tulud tulevad peagi" (lisa HILJEM.md-sse).
- Kulutatud / alles / plaanis kokkuvõte, viimaste päevade aken, KategooriaRuutude ruudustik – nagu disainis.
- Üle limiidi hoiatus on ainult fakt (VihjeRida tuleb etapis 2, lisa HILJEM.md-sse).
Tehingu lisamine (AlumineLeht, pealkiri "Uus tehing"):
- Summa (Sisend koos €), Lulitus Kulu / Tulu, kategooriad ümarate nuppudena, konto valik, kuupäev (vaikimisi täna), valikuline märge, põhinupp "Lisa".
- Kontrollid: summa ei tohi olla tühi, 0 ega negatiivne; kulul peab olema kategooria. Veateade Sisendi all.
- Salvestamine Contexti kaudu (localStorage). Pärast lisamist paneel sulgub ja tuleb Teade "Kulu lisatud" koos "Võta tagasi" nupuga, mis eemaldab tehingu.
- Kõik numbrid (Eelarve, Ülevaade, kategooriad) uuenevad kohe.
- Paneel avaneb: Ülevaate kiirtegevusest "Lisa kulu", VeebiPaise "Lisa kulu" nupust ja Eelarve lehe "+" nupust. Vaata HILJEM.md läbi.
Test: lisa 10 € kulu kategooriasse Riided → Riided 10 / 100, kulutatud kokku 550, alles 715. Siis "Võta tagasi" → numbrid tagasi.
```

### [x] L3 Kategooria detail

```
Viimistle kategooria detaili leht /eelarve/:kategooria (disain/7 Eelarve.dc.html, ekraan 2g). Järgi disaini täpselt; kui minu kirjeldus erineb, on disain õige.
- Pais kategooria nimega, ülal kategooria kokkuvõte (kulutatud / limiit, Edenemisriba, üle plaani hoiatus kui on), all tehingud kuupäevade kaupa (NimekirjaRida).
- "+" nupp avab tehingu lisamise paneeli selle kategooriaga eelvalitud.
- Kui kategooriat pole (vale aadress), näita TuhiOlek ja nuppu tagasi Eelarvesse.
Kontrolli: /eelarve/valjas_soomine → 190 / 150 €, 40 € üle plaani, 8 tehingut.
```

### [x] L4 Eesmärkide leht

```
Viimistle Eesmärkide leht (disain/7 Eesmargid.dc.html, ekraan 2i). Järgi disaini täpselt; kui minu kirjeldus erineb, on disain õige.
- Lulitus Kõik / Minu / Ühised filtreerib eesmärke (Minu = liikmeteta, Ühised = liikmetega).
- EesmargiKaardid, iga kaart viib detailile.
- Kui filtri all eesmärke pole: TuhiOlek (hall, ostukorvi ikoon, ring "oota").
- Nupp "Uus eesmärk" on etapp 2: seni on see keelatud olekus sildiga "Tulekul" – lisa HILJEM.md-sse.
```

### [x] L5 Eesmärgi detail ja kandmine

```
Ehita eesmärgi detaili leht /eesmargid/:id (disain/7 Eesmargid.dc.html, ekraanid 1d ja 4p) ja kandmise paneel. Järgi disaini täpselt; kui minu kirjeldus erineb, on disain õige.
Detail:
- Pais (tagasi, "Eesmärk", menüü nupp), Banner (pilt või RingiMuster eesmärgi värvis ja seemnega), nimi, sildid (isiklik/ühine, tähtaeg), FookusAken (kogutud, protsent, riba vahepunktidega, vahepunkti tekst), soovituslik sissemakse, ühisel eesmärgil liikmed ja nende panused.
- Menüü (AlumineLeht): etapis 1 ainult "Kanna eesmärki". Muuda, Kutsu ja Kustuta on etapp 2, lisa HILJEM.md-sse.
Kandmine (AlumineLeht, disaini järgi):
- Summa kiirvalikutega (soovitus = vajalik sissemakse või liikme osa, 100 €, 200 €), konto valik (jääk näha), ühise eesmärgi märkus "Kanne läheb sinu panuseks", eelvaade "Pärast kannet X € / Y € · Z%".
- Salvestamisel: eesmärgi kogutud suureneb, ühisel eesmärgil suureneb ka Kertu panus, konto jääk väheneb. Teade + "Võta tagasi".
- Kontroll: summa ei tohi ületada konto jääki ega olla 0.
- Arvutused arvutused/eesmargid.js failis, kontrollnäide: Lissabon 960 + 60 = 1020 → 43%.
```

### [x] L5b Eesmärgi detail ja kandmine

```
1. Kandmise sisu eraldi komponendiks "EesmargiPopup" (Eesmärk pop-up aken):
- Võta L5 kandmise paneeli sisu välja eraldi komponendiks, et seda saaks kasutada mitmest kohast.
- Sisu: üleval eesmärgi nimi koos väikese ikooniga eesmärgi värvis, summa kiirvalikutega, konto valik, ühise eesmärgi märkus, eelvaade "Pärast kannet X € / Y € · Z%", põhinupp. Kogutud bännerit/fookusakent pop-up'is ei ole.
- Eesmärgi detaili lehe "Kanna eesmärki" kasutab edaspidi seda sama komponenti.

2. EesmargiKaart:
- Eemalda "Vaata eesmärki" tekst ja nool kaardi allosast.
- Numbrite rea (kogutud / sihtsumma) paremale samale reale kaks väikest ümarat ikoonnuppu: vasakul "+" (Kanna eesmärki), paremal nool (Vaata eesmärki). Puuteala vähemalt 44px, isegi kui nupp paistab väiksem.
- "+" avab EesmargiPopup'i selle eesmärgiga AlumineLehes. Nool viib detaili lehele.
- Kaart ise ei ole enam link: link on ainult nooles, et nupud ei oleks lingi sees (see on ligipääsetavuse viga).
- Ekraanilugejale nimed koos eesmärgiga: "Kanna eesmärki Lissaboni reis", "Vaata eesmärki Lissaboni reis".
- Muudatus kehtib kõikjal, kus EesmargiKaart on (Eesmärkide leht, Ülevaade).

3. Ülevaate kiirtegevus "Kanna eesmärki":
- Avab AlumineLehe, kus on eesmärkide nimekiri (sama välimus nagu Ülevaate eesmärkide aknas).
- Eesmärgile vajutades vahetub sama paneeli sisu EesmargiPopup'iks (mitte ei avane teine paneel peale). Üleval tagasi-nupp viib nimekirja juurde.

4. Pärast kannet: paneel sulgub, Teade "X € kanti eesmärgile Y" koos "Võta tagasi" nupuga, kõik numbrid uuenevad.
Lisa EesmargiPopup CLAUDE.md komponentide tabelisse. Kontrolli ka veebivaates.
```

### [x] L6 Sisselogimine

```
Ehita sisselogimise leht (disain/7 Sisenemine.dc.html, ekraan 2a). Järgi disaini täpselt; kui minu kirjeldus erineb, on disain õige.
- Backendi veel pole: sisselogimine on näidis. E-post ja parool peavad olema täidetud ja e-post õige kujuga, muidu veateade Sisendi all.
- Õnnestumisel salvesta localStorage'isse "sisselogitud" ja suuna: kui onboarding on tehtud → Ülevaade, muidu → /alustamine.
- Kui kasutaja pole sisse logitud, suunatakse kõik teised lehed /sisselogimine peale (va /naidised).
- "Loo konto" ja "Unustasid parooli?" on etapp 3: seni sildiga "Tulekul" või keelatud – lisa HILJEM.md-sse.
- Konto lehel (ajutiselt ka /naidised lehel) nupp "Logi välja".
```

### [x] L7 Alustamine (onboarding)

```
Ehita onboarding /alustamine (disain/7 Sisenemine.dc.html, ekraanid 2b–2f). Järgi disaini täpselt; kui minu kirjeldus erineb, on disain õige.
- Neli sammu ühel lehel, Sammunaidik (lõigud) üleval, edasi/tagasi nupud.
  1. Netosissetulek ja palgapäev (Sisend + päevade valik).
  2. Püsikulud: eeltäidetud nimekiri lülitite ja muudetavate summadega, all kokku.
  3. Esimene eesmärk: ValikKaart, vaikimisi "Reis"; "Jätan vahele".
  4. Kokkuvõte: FookusAken "Sinu vaba raha on X € perioodis" (vabaRaha funktsioon) ja kategooriate jaotus.
- Kategooriate limiidid: vaikimisi samad mis näidisandmetes; kui vaba raha on väiksem kui limiidid kokku, vähenda limiite proportsionaalselt (funktsioon arvutused/eelarve.js-i koos kontrollnäitega).
- "Alustame" salvestab andmed Contexti ja suunab Ülevaatele. Märgi onboarding tehtuks.
- Vormi vead nagu disainis (tühi summa jne).
Test: sissetulek 2100, palgapäev 10, püsikulud 650+120+35+30 → vaba raha 1265.
```

### [x] L7b Demorežiim, onboardingu aadressid, registreerimine

```
Tee äppi demorežiim, et esitluse ajal saaks iga lehte otse vaadata.
1. Demorežiimi lüliti: src/seaded.js, const DEMOREZIIM = true. True: ükski leht ei suuna sisselogimisele ega onboardingusse, kõik route'id avatavad otse (ka ilma sisselogimiseta). False: praegune õige voog (koodi ei kustutata). Lisa CLAUDE.md-sse, mis on demorežiim ja kuidas seda välja lülitada.
2. Onboardingu sammud eraldi aadressidel /alustamine/1–4 (/alustamine → /alustamine/1). Iga samm otse avatav; kui eelmiste sammude andmeid pole, kasuta näidisväärtusi (sissetulek 2100, palgapäev 10, Kertu püsikulud). Edasi/tagasi liiguvad aadresside vahel, Sammunaidik näitab õiget sammu.
3. "Loo konto" avab /registreerimine (disain 3f): nimi, e-post, parool, põhinupp "Loo konto". Kontrollid nagu sisselogimisel, päris kontot ei looda. Pärast: uus tühi kasutaja (Kertu andmeid ei laadita), sisse logitud → /alustamine/1. "Alustame" viib Ülevaatele, kus on ainult onboardingus sisestatud andmed. "Mul on juba konto" → sisselogimine. Sisselogimine laeb Kertu andmed ja viib Ülevaatele.
4. /naidised lehele "Demo navigatsioon": lingid kõigile lehtedele (sh /sisselogimine, /registreerimine, /alustamine/1–4, Ülevaade, Eelarve, kategooria detail, Eesmärgid, eesmärgi detail, planeerija) ja raskesti nähtavatele olekutele (nt /?olek=tyhi, töötab ainult demorežiimis). "Taasta näidisandmed" jääb.
Uuenda HILJEM.md ja promptid.md.
```

### [x] L8 Planeerija Auto voog

```
Ehita planeerija Auto voog /planeeri/auto (disain/7 Planeeri.dc.html, ekraanid 2n–2t ja 1e). Järgi disaini täpselt; kui minu kirjeldus erineb, on disain õige.
- Planeeri algusvaates (2n) on etapis 1 ainult "Mida soovid saavutada?" valikud: Auto töötab, Reis/Kodu/Muu sildiga "Tulekul". Assistendi soovitused tulevad etapis 2 (HILJEM.md).
- Küsimused ükshaaval, Sammunaidik (riba) ja pealkiri "Küsimus X/5": sissemakse summa, millal (6/9/12 kuud/paindlik), millest vähem kulutada (ValikKaart mitu valikut, Toit lukus), kas kasutada sääste, kas arvestada auto igakuiseid kulusid.
- Mõtleb (Taepiring laadija, chat ikoon) umbes 1,5 sekundit.
- Tulemus (1e): kolm varianti disaini numbritega: Kiire 6 kuud 500 €/kuus, Tasakaalus 9 kuud 333 €/kuus (soovitus), Mugav 12 kuud 250 €/kuus; kontroll "Pärast ostu jääb vaba raha 920 € kuus".
- Variandi detail (2s): muudatuste tabel (kategooria, praegu, uus, vahe), "Kinnita plaan".
- Kinnitatud (2t): Taepiring täis, eelarve limiidid uuenevad, luuakse eesmärk "Auto" (sihtsumma 3000, plaanitud kuus variandi järgi), "Võta tagasi" taastab kõik.
- Arvutused faili arvutused/planeerija.js. Enne koodi kirjutamist loe disainist variantide kärped välja, leia reegel, mille järgi need on arvutatud (kasutamata raha 165 € + kärped valitud kategooriatest), ja näita mulle reeglit koos kontrollnäidetega. Alles pärast minu kinnitust kirjuta kood.
```

Otsused L8 kohta (pärast reegli ettepanekut):
```
1. Kärbete reegel B, aga piiriga 60%: ükski kategooria ei lange alla 40% algsest limiidist. Kui variant ei mahu piiri sisse, näidatakse seda keelatuna tekstiga "Selleks vali rohkem kategooriaid või pikem aeg". Kontrollnäited: 3 valitud (370 €) → Kiire keelatud; kõik 5 valitud (590 €) → Kiire lubatud, kärbe 57%, uued limiidid 65/52/52/43/43 (summa 335 täpselt).
2. Kuine summa ümardatakse üles täiseuroni, et eesmärk kindlasti täituks: Tasakaalus 334 € (334 × 9 = 3 006 ≥ 3 000). Kiire 500 ja Mugav 250 jäävad.
3. Küsimus 3/5: kõik mittekaitstud kategooriad.
4. Küsimuste järjekord disaini järgi.
5. Säästude küsimus mõjutab tulemust: "Jah, kasuta 500 € säästudest" vähendab vajalikku summat 3 000 → 2 500 €; "Ei" on vaikimisi ja annab disaini numbrid. Kontrollnäide: 2 500 / 9 = 277,8 → 278 € kuus.
Pane kõik reeglid ja kontrollnäited arvutused/planeerija.js kommentaaridesse ja ASSISTENT.md-sse. Seejärel kirjuta kood.
```

---

## Etapp 2 ja 3

Promptid lisatakse siia, kui etapp 1 on valmis.
