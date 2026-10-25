# Hiljem vahetada

Ajutised lahendused ja millise komponendi või lehe valmimisel need ära vahetatakse. Kui komponent valmib, vaata tema jaotis läbi, tee vahetused ja kustuta tehtud read.

## Taepiring, animatsioonid

- Kande ja suunamise kinnitus (3d) on täpiring eesmärgi värvis (kasutaja otsus); disaini variantides A, B, C on pidev ring tumeda „enne“ ja roosa „uus“ kaarega ning riba all „· enne 1 560 €“ → praegu riba üheosaline, „enne“ summat pole.
- Disainis korduvad täitumine (protsent, täis), linnukese joonistumine ja täppide ilmumine lõputult (demo); äpis toimuvad need üks kord ringi avamisel ja ainult suurel ringil (väike logo on paigal). Laadija ("motleb") käib ringiratast nii kaua, kui ring on ekraanil.

## NimekirjaRida, lisad (kui jõuame nende ekraanideni)

- Kategooria detail (2g): disainis on tehingute all link „Näita varasemaid“ (eelmiste perioodide tehingud) → praegu pole, näidatakse ainult selle perioodi tehinguid.
- Tehingu ikoon: disainis on tehingutel erinevad ikoonid (nt kohv), andmetes tehingul ikooni pole → praegu kategooria ikoon.

## TuhiOlek, lisad

- Eesmärkide tühi olek (2j) on disaini järgi (tume täpp käib ringiratast, keskel vahetuvad lõke, ostukorv ja kohvitass). Teised tühjad olekud (vale aadress, filtris pole) on endiselt ühe ikooniga ja täpid ilmuvad ükshaaval ("oota").
- Ülevaate tühi olek (1b) on tehtud hallina FookusAknana („Alustame ühest kulust“), kui perioodis pole kulusid.

## Tehingu lisamine (AlumineLehe sisu)

- Konto rida: praegu brauseri `<select>` (paistab nagu disainis, aga avaneb brauseri nimekiri). Hiljem võib teha oma valiku paneeli.
- Kategooriate rea paremas servas on disainis hajuv üleminek ja ümar noolenupp (näitab, et saab kerida) → praegu ainult keritav rida.
- Kulu/Tulu lüliti summa all on kasutaja otsus (disainis 2h seda pole). Tulu puhul on kategooriate asemel tuluallikad + „Muu tulu“ (ikoon pluss, sest oma ikooni pole).
- Paneel sulgub animatsioonita (avamisel libiseb üles). Kui vaja, lisada sulgemise animatsioon.

## Eelarve leht (L2)

- Fookusaknas on disainis „Viis kategooriat kuuest“ sõnadega, praegu numbritega („5 kategooriat 6-st“), sest arvud tulevad andmetest.
- Veebis kaks veergu (2fr / 1fr): vasakul fookus, kategooriad ja püsikulud, paremal „Viimased 7 päeva“. Disainiga brauseris võrdlemata.

## Kategooria detail (L3)

- Päises on disaini kolme punkti asemel „+“ (kasutaja otsus). Kui kolme punkti menüü tuleb, leida sellele koht.
- Ühe päeva tehingud on järjekorras uuem id ees; disainis on 23.09 „Lõunasöök“ enne „Kohv kaasa“ (andmetes kellaaega pole).
- Veebi paigutus (8 Veeb Eelarve, Kategooria detail) pole veel tehtud.

## Eesmärkide leht (L4)

- Veebis kaardid kolmes veerus (iga kaart koos oma soovituskastiga). Disainiga brauseris võrdlemata.

## Eesmärgi detail ja kandmine (L5)

- Tähtajata eesmärgi (Puhvrifond) detaili disainis pole: enne esimest kannet ruudud „Plaanis“ / „Puudu“ ja tekst „Tähtaega pole, kanna siis, kui saad.“; pärast seda „Soovituslik kuumakse“ aknas ainult summa väli (plaanitud 0 → soovitust pole, „Soovitus / Muu“ valikut pole).
- Kasutaja leitakse ühise eesmärgi liikmete seast eesnime järgi (`kasutaja.nimi` esimene sõna = `liige.nimi`) → backendiga saab liige kasutaja id.
- Kanne muudab ainult eesmärgi kogutud summat (ja kasutaja panust) ning konto jääki. Tehingute nimekirja kannet ei lisata ja eelarve numbrid ei muutu.
- Kandmise paneelis (`EesmargiPopup`) on konto valik brauseri `<select>` (nagu tehingu lisamisel). Hiljem võib teha oma valiku paneeli.
- Ülevaate kandmise paneelis: kui nimekirjas vajutada „+“, kaob vajutatud nupp ja fookus ei liigu kuhugi kindlasse kohta (Tab viib paneeli esimese nupuni). Võiks viia fookuse pealkirjale või summa väljale.
- Veebis kaks võrdset veergu: vasakul kogutud, soovitus ja kuumakse, paremal kanded. Disainiga brauseris võrdlemata.

## Sisselogimine (L6)

- Backendi pole: parooli ei kontrollita, sobib iga täidetud parool. E-post on eeltäidetud näidiskasutaja e-postiga. Backendiga: päris kontroll ja vale parooli veateade.
- Parooli taastamine (/parool) ja parooli muutmine (Turvalisus) on näidis: e-kirja ei saadeta, paroole ei salvestata ega kontrollita (vana parool võib olla mis tahes) → backend. Aktiivsed seadmed on näidisandmed, „Logi välja kõigist seadmetest“ kehtib ainult lehel kuni lahkumiseni.
- `/naidised` lehel on „Logi välja“ demo jaoks alles (ilma kinnituseta). Päris väljalogimine on Konto lehel koos `KinnitusDialoog`iga.
- Sisselogimine laeb alati Kertu näidisandmed (ka pärast registreerimist): backendi pole, kasutajaid ei eristata. Backendiga: iga kasutaja oma andmed.
- Sisse logitud kasutaja näeb `/sisselogimine` aadressil ikka vormi (ei suunata Ülevaatele).

## Demorežiim ja registreerimine (L7b)

- `DEMOREZIIM = true` (`src/seaded.js`) → pärast esitlust / päris kasutuseks panna `false`. Siis on sisselogimise ja alustamise suunamine sees ning `?olek=tyhi` ei tööta.
- Registreerimine ei loo päris kontot: parooli ei salvestata ja kasutustingimused/privaatsuspoliitika pole lingid (lehti pole). Backendiga: konto loomine serveris, tingimuste lehed.
- Parooli nõuded (8 märki, number) on välja all alati hallid linnukesed ja neid kontrollitakse alles „Loo konto“ vajutamisel. Võiks muutuda roheliseks, kui nõue on täidetud.
- Uue kasutaja vaikimisi palgapäev on 10 ja konto „Palgakonto“ jäägiga 0 (et lehed töötaksid ka enne alustamist); kontosid saab nüüd lisada ja kustutada (K3), viimast kontot mitte.
- Onboardingu sammu 1 tagasi-nupp viib brauseri eelmisele lehele (otse avatud sammu korral võib see viia äpist välja).
- Demo navigatsiooni nimed `/naidised` lehel on tõlkimata (arendaja leht, nagu komponentide nimed).

## Alustamine (L7)

- Samm 1: „Miks palgapäev loeb?“ aken on disainis ainult veaolekus (2c), aga näidatakse alati (sama samm, kasulik info).
- Samm 3: esimese eesmärgi sihtsumma väli on lisatud (kasutaja otsus: vaikesumma, mida saab kohe muuta). Disainis seda pole. Tähtaega ei küsita (tahtaeg null); selle saab lisada eesmärgi muutmise vormis.
- Samm 4: fookusaknas on RingiMuster (FookusAken), disainis 2f mustrit pole.
- Onboarding kirjutab üle palga (esimene püsiv tuluallikas), püsikulud ja kategooriate limiidid; tehingud ja olemasolevad eesmärgid jäävad alles. Püsikulude nimed on eesti keeles (nagu näidisandmetes).
- Liising ja Kindlustus saavad sisse lülitades `maksepaev: null`; püsikulude lehel on neil „Maksepäev määramata“ ja muutmisel tuleb päev valida.

## Valge riba fookusaknas, lisad

- Sama on Eelarve fookusaknas (1c): ▼ märk ja „10. sept · täna · 9. okt“ rida riba all.
- Ülevaate vaba raha: riba all on kuupäevade rida („10. sept“ vasakul, „täna graafikus“ graafiku märgi kohal, „9. okt“ paremal, 12px, `--tekst-link`) ja riba kohal ▼ graafiku märk. Teha koos `graafik` prop'iga (vt EesmargiKaart).

## EesmargiKaart (lisad)

- Kaardi alumine osa erineb disainist 4d (kasutaja otsus L5b): disainis on „+ Tee kanne“ lisa-nupp ja jalus „Vaata eesmärki →“, praegu kaks ümarat ikoonnuppu (+ ja nool) kokkuvõtte real.
- Liikme mull: disainis on kasutaja enda mullis tema foto (`pildiAadress(kasutaja.pilt)`), teistel esitäht. Praegu on kõigil esitäht.
- Pildi asukoht: disainis on Lissaboni pilt kaardil ja eesmärgi detailis `center 40%`. Eesmärgi andmetes asukoha välja pole; vajadusel lisada `asetus` (ja CLAUDE.md „Andmete kuju“ alla).

## EesmargiKaart, Edenemisriba lisavariandid

- `graafik={60}`: väike ▼ kolmnurk raja kohal (10px lai, 6px kõrge, `--ikoon`, läbipaistvus umbes 0.6) kohas, kus eesmärk peaks tähtaja järgi praegu olema. Tähtajata eesmärgil märki pole.

## Ülevaate leht, lisad

- Privaatsusrežiim (4e): summad peidetud („•••“) → etapp 3.
- Veebis on „Sel perioodil“ akna paremal disainis tekstilink „Ava eelarve ↗“, praegu on seal (nagu mobiilis) ümar noolenupp.

## Soovitused tabides ja vihjerida

- Soovitused on oma tabides kastina (silt „Soovitus“, tekst ja vihjerida vestlusesse; kasutaja soov, disainis on ainult vihjerida); Tuludes (R4) on vihjerida nagu disainis.
- Vihjereast tulles keritakse Planeeri lehel kaart ekraani keskele, aga kaarti esile ei tõsteta (nt lühike värvimuutus) → kui jääb aega.

## Planeerija voog (L8)

- Kategooriate kärbete jaotus erineb disaini numbritest (kasutaja otsus: reegel B, piir 60%, vt PlaneerijaReeglid.md). Kogusummad klapivad, välja arvatud Tasakaalus 334 € (disainis 333 €, ümardus üles). Kiire on vaikevastustega (3 kategooriat) keelatud; disainis on see lubatud.
- Küsimust 1/5 (sissemakse summa) ja 5/5 (säästud) disainis pole; tehtud samas stiilis nagu teised küsimused.
- Säästud: võetakse alati 500 € suurima jäägiga mittepõhikontolt; summat valida ei saa.
- Variantide kirjeldused on valmistekstid variandi järgi (disainis on need käsitsi kirjutatud konkreetsete kärbete jaoks). AI kiht võiks need hiljem sõnastada.
- Tulemuse ja variandi päises on disainis kolme punktiga menüünupp → praegu pole (menüüd pole veel).
- Planeerija plaan läheb plaanide ajalukku (Planeerija seaded → „Plaanide ajalugu“) ja selle saab sealt ka hiljem tagasi võtta. Tagasivõtmine taastab limiidid, mis plaan muutis, eemaldab eesmärgi „Auto“ ja paneb säästud kontole tagasi; kui vahepeal on samu limiite käsitsi muudetud, kirjutatakse need üle.
- Kinnitamisel ei looda tehingut ega igakuist ülekannet; eesmärk „Auto“ saab plaanitud kuusumma. Päris ülekanded → backend.
- Otse avatud `/planeeri/auto/kinnitatud` (demo) näitab praegu arvutatud varianti; „Vaata eesmärki“ viib siis eesmärkide lehele.
- Veebi paigutus (8 Veeb Planeeri) pole tehtud; veebis on voog 640px veerus keskel.

## Tulud (E1)

- Veebis kaks veergu (2fr / 1fr): vasakul laekunud, tuluallikad ja suunamine, paremal „Järgmine palk“ ja „Viimased 6 kuud“. Disainiga brauseris võrdlemata.
- Suunamise valikutes on eesmärgi enda illustratsioon eesmärgi värvis; disainis on joonikoonid kategooria toonis. Eesmärgid on andmete järjekorras (Uus diivan, Lissaboni reis, Puhvrifond); disainis on Puhvrifond enne Lissabonit (R4 järjekord: maas olevad, siis Puhvrifond) → kui vaja, järjestada nagu R4.
- Tuluallikat saab muuta (Eelarve → „…“ → Tulud ja palgapäev), aga mitte kustutada; „Tuluallikas lisatud“ teatel pole „Võta tagasi“ nuppu.
- Tulu lisamine ja kinnitamine ei muuda konto jääki (nagu kulude puhul). Suunamine eesmärgile vähendab konto jääki (sama `kanna()` nagu kandmisel).
- Vaba raha alla suunatud lisatulu suurendab ainult selle perioodi vaba raha Ülevaates (kasutaja otsus). Planeerija kuine arvestus (kasutamata raha 165 €) ei muutu.
- Kinnitatud oodatud tulu kuupäev on täna, mitte oodatud kuupäev. „Summa oli teine“ ainult valib summa välja (eraldi olekut pole).
- „Iga 2 nädala tagant“ tulu: `sissetulek()` arvestab summa kuus ühe korra ja oodatud kuupäev on perioodis ainult üks (tuluallika päev). Kui vaja, arvestada kaks laekumist kuus.
- Näidisandmetes on Lisatöö ühekordne, aga ajaloos laekunud kolm korda (juuni, aug, sept), et „Viimased 6 kuud“ klapiks disainiga.
- Konto on brauseri `<select>` (disainis nool paremal).

## Konto (E2)

- Read Jagamine, Privaatsusrežiim ja „Kustuta konto“ (Privaatsus ja andmed) on sildiga „Tulekul“ ja ei ole vajutatavad → Konto alamlehed (etapp 3). Kontod real on paremal kontode arv; teisi disaini väärtusi paremal (10., 2, „Sees“) pole. Kategooriate, püsikulude ning sissetuleku ja palgapäeva ridu Kontol pole (T6): kategooriad ning tulud ja palgapäev on Eelarve „…“ menüüs, püsikulud Eelarve lehel kategooriate all.
- Kontod ja kaardid (K3): kontosid ja kaarte saab lisada ja kustutada (rea ristike + kinnitus, „Võta tagasi“), aga mitte muuta; disainis on kaardiridadel nool ja päises „…“, need on ära (muutmist pole). Viimast kontot kustutada ei saa (ristikest pole); põhikonto kustutamisel saab põhikontoks nimekirjas järgmine. Kustutatud konto tehingud ja tuluallikad jäävad, nende konto nimi on tühi. Pankade valik on fikseeritud nimekiri. Disaini Lisa konto vormis on viimased numbrid kujul „·· 2210“, väljal on ainult numbrid.
- Teavitused (K4) on ainult seadistus (localStorage `"teavitused"`): päris teavitusi ei saadeta → backend / push-teavitused.
- Ekspordi andmed: disainis on tekst „Fail sisaldab tehinguid, kategooriaid ja eesmärkide kandeid.“, prompti järgi tuleb faili ainult tehingud (kuupäev, summa, tüüp, kategooria, märge), seega tekst ütleb seda ja tehingute arvu. Formaat on ainult CSV (valida pole).
- Profiili pildi aken (värv / üleslaadimine / lohistamine) ja telefoni väli on kasutaja soovil, disainis neid pole. Telefoni numbrit hoitakse ainult profiilis: SMS-kutsed (KontaktiValik) on näidis ja ei kasuta seda.
- Nime muutmisel saavad uue eesnime kõik eesmärgi liikmed ja kanded, mille nimi oli kasutaja vana eesnimi (liikmeid hoitakse eesnime järgi; sama eesnimega teine liige saaks samuti uue nime).
- Keele valik on `AlumineLeht` (prompti järgi); disainis on see eraldi leht 3v.
- Veebi paigutus (8 Veeb Profiil) pole tehtud; veebis on leht 640px veerus keskel.

## Inglise keel (E2 kontroll)

- Kasutaja andmed jäävad selles keeles, milles need on sisestatud: näidisandmetes eesmärgid (Lissaboni reis, Uus diivan, Puhvrifond), tuluallikad (Palk, Lisatöö), kontod (Palgakonto, Säästukonto) ja tehingute märkmed on eesti keeles. Vaikekategooriad ja onboardingu vaikimisi püsikulud tõlgitakse (`kategooriad.*`, `pysikulud.nimed.*`).
- `/naidised` lehe demo navigatsiooni nimed on tõlkimata (arendaja leht).

## Etapi 2 komponendid (E3)

- `KinnitusDialoog`i hoiatusikoon (`hoiatus`) on prompti järgi lisatud; disaini kinnitusakendes (4a, 3r, 3z) ikooni pole. Kasutada ainult pöördumatu tegevuse korral (eesmärgi või konto kustutamine).
- `SoovitusKaart`i näited `/naidised` lehel kasutavad disaini näiteteksti (`naidised.r1_tekst` jt). Päris tekstid ja numbrid tulevad reeglikihist `arvutused/assistent.js` (E4); `soovitus.*` all on üldised tekstid (Mõtlen…, Miks?, Hiljem, liiga vähe andmeid, viga), mida E4 ja E5 kasutavad.
- Disainis 7 (liiga vähe andmeid) on kaardi päise täpiring heledam; praegu on kõigil olekutel sama logo.

## Assistendi reeglikiht (E4)

- R2 „Selge“ ja „Hiljem“ peidavad kaardi kuupäeva järgi; kui kasutaja vahetab seadmes kuupäeva, ei tule kaart varem tagasi (tana tuleb Providerist).

## Uus ja muuda eesmärki (E7)

- Muutmisel jääb plaanitud kuine sissemakse (`plaanitudKuus`) samaks; „Uus soovituslik sissemakse“ on ainult info. Uuel eesmärgil pannakse plaanitud sissemakseks soovitus (ühisel kasutaja osa).
- Muutmise vormis liikmeid ega kutsutuid eemaldada ei saa (disainis „−“ nupud).
- Uus eesmärk on alati isiklik (`liikmed: []`); kutsutud (nimi ja e-post või kontaktidest) lähevad eraldi `kutsutud` nimekirja (kasutaja otsus). Eesmärk muutub ühiseks alles siis, kui keegi liitub → backend (liitumine lisab `liikmed` hulka kasutaja ja liitunu ning eemaldab ta `kutsutud` nimekirjast).
- Disainis 2k pole värvivalikut; vormis on see nagu 2z (ka uuel eesmärgil), et saaks valida vaba värvi.
- Värvimullid on `--id-riba` toonis, vasakule joondatud (kasutaja otsus).
- Disainis 2k on pildita bänneri asemel katkendjoonega kast „Lisa bänneri pilt“; vormis on eelvaade mustriga nagu valmis eesmärgil ja „Lisa pilt“ (kasutaja otsus).
- Soovituse fookusaken on eesmärgi värvis (nagu 2k, kus eesmärk on mauve). Uue eesmärgi vaikevärv on järgmine vaba (näidisandmetes Sinine), seega on aken alguses sinakas, roosakaks läheb see Roosa või Mauve valimisel.
- Tähtajata eesmärgil jääb soovituse aknasse „Tähtaega pole · Kanna siis, kui saad. Kui lisad tähtaja, arvutan kuise summa.“: ilma tähtajata pole kuist summat millegi järgi arvutada, seega numbrit välja ei mõelda.
- Tähtaeg on tekstiväli (`KuupaevaSisend`): eesti keeles pp.kk.aaaa, inglise keeles pp/kk/aaaa (Euroopa järjekord, mitte USA kk/pp). Kalendrinupp avab AlumineLehes oma `Kalender`i (T2).
- Varem „ainult mina liikmeks“ loodud eesmärgid (liikmeks ainult kasutaja) on nüüd isiklikud („Minu“ all), sest teisi liitunuid pole.
- „Kolmekesi …“ sõnad on 2–10 inimesele (Kahekesi … Kümnekesi), suurema arvu korral „11 inimese peale on see …“.
- Üleslaaditud pilt vähendatakse kuni 1200px laiuseks JPEG-iks (~100–200 kB) ja salvestatakse eesmärgi andmetesse (localStorage). Paljude piltide korral võib localStorage (~5 MB) täis saada → backendiga piltide salvestamine serverisse.
- Vormis on näha 9 ikooni, „+“ avab paneeli kõigi 18-ga. Uusi ikoone saab lisada failist `disain/ikoonipakett/` (`ikoonid.js`, `IKOONID` massiiv `EesmargiVorm.jsx`-is ja tõlge `eesmargivorm.ikoonid`).
- Isikliku eesmärgi kustutamisel läheb kogutud summa põhikontole (kasutaja otsus).

## Väljakanne ja ühise eesmärgi kustutamine (E7b)

- Disainis väljakannet pole: paneel on kandmise paneeli (3e) kujul (`EesmargiPopup valja`), kiirvalikud „kõik“, 100 €, 200 €, konto „Kuhu“. Menüü ikoon `valja` (nool alla, „Kanna“ ikooni peegelpilt) on lisatud ise.
- Menüüs on „Võta raha välja“ (kui raha pole või taotlus on ootel) ja ühise eesmärgi „Kustuta eesmärk“ (kui kasutaja panus pole 0) vajutamatud read selgitava alltekstiga, nagu „Kutsu liikmeid“; disainis neid olekuid pole.
- Väljakande taotlus (`valjakanne`) on ainult kasutaja enda andmetes: teised liikmed taotlust ei näe ega saa nõustuda → backend (teavitus liikmetele, nõusolek, raha liikumine). Demorežiimis on „Ootel“ ploki all nupp „Liikmed nõustusid (demo)“.
- Ühise eesmärgi kustutamine eemaldab eesmärgi ainult kasutaja nimekirjast; teised liikmed teadet ei saa („Teised liikmed saavad teate“ on disainist) → backend.
- Ühine eesmärk, kus kasutaja on ainuke liige: väljakanne läheb kohe kontole, nõusolekut pole vaja (kasutaja otsus).
- Väljakanne (nagu kanne) ei lisa tehingut ega muuda eelarve numbreid, ainult eesmärgi kogutud summat, kasutaja panust ja konto jääki.

## Kutsumine ja kutse vastuvõtmine (E8)

- Backendi pole: kutse (link, e-post, kontaktid) lisab inimese ainult eesmärgi `kutsutud` nimekirja (silt „Kutsutud“); keegi kutset tegelikult ei saa ega liitu → backend (kutse saatmine, liitumine, kutsutu muutub liikmeks).
- Kontaktid (`kontaktid` näidisandmetes) on näidised; „Pole äpis? … SMS-iga“ on ainult info (kasutaja otsus) → telefoninumbri väli ja SMS backendiga.
- Kutse vaade `/kutse/:kood` on demo kutsutu vaatest (kasutaja otsus): `/kutse/lissabon` = Sandra vaade (disain 2m), teiste ühiste eesmärkide kood on eesmärgi id. „Liitu“ näitab kinnitust (4c), andmed ei muutu. Kutsuda saab ka isiklikule eesmärgile (siis on kutse vaates liikmed „Kertu, sina“).
- Kutse link on päris aadress (`localhost:5180/kutse/lissabon`), disainis `7.app/k/lissabon-4F2K` → lühike link backendiga.
- Uue eesmärgi plaanitud sissemakse on kogu soovituslik summa (kasutaja maksab üksi, kuni keegi liitub). Kui kutsutud liituvad, tuleb plaanitud sissemakse jagada → backend / liitumise voog.
- Kontaktide valiku päises on pealkiri vasakul tagasi-nupu kõrval (AlumineLeht), disainis 2w keskel.
- Kutse panuse samm on 10 € (vähemalt 10 €, kõige rohkem kogu osa); disainis sammu pole kirjas.

## Püsikulud (E9)

- Prompt nimetas Ülevaate „lähenevate püsikulude akent“, aga seda pole disainis ega äpis → jäeti ära (kasutaja otsus, disain on õige). Püsikulude leht (`/pysikulud`) avaneb Ülevaate 1b „Lisa püsikulud“ lingist; sama nimekiri on Eelarve lehel kategooriate all.
- Lisamise paneelis on ikooni valik (arve + 6 püsikulude ikooni disainist 2d); disainis 3k ikooni valikut pole, välimus on nimekirja rea ikooni järgi. Varem lisatud „muu“ ikooniga püsikulud näitavad kolme täppi, kuni neid muudetakse (siis vaikimisi arve).
- Veebi paigutus (8 Veeb Ülevaade, Püsikulud: „< Ülevaade“ ja suur pealkiri vasakul) pole tehtud; veebis on leht 640px veerus keskel tavalise päisega.
- Püsikulu kustutamine on kohe (Teade + „Võta tagasi“), kinnitusdialoogi pole (disainis kustutamist pole).
- Ülevaate 1b („Lisa püsikulud“) näidatakse, kui püsikulusid pole; siis pole ka kategooriate ridu (nagu disainis).

## Nuppude ja tekstide parandused (E9b)

- Kategooriate lehte (3t) ja muutmist (3u) saab kasutada, aga kategooriat kustutada ei saa (disainis pole). Kustutamine vajab otsust, mis saab selle kategooria tehingutest → etapp 3.
- 3u disainis on valitud ikoonil väline rõngas (`0 0 0 3px #fff, 0 0 0 4.5px`); siin on meie reegel: õhuke tume rõngas sees, lisavarju pole.
- Prompt nimetas Eelarve lisamisnuppu tekstinupuks; disainis 1c on see väike katkendjoonega pill „+ Lisa kategooria“ → tehtud disaini järgi.

## Eesmärgi ajutine peatamine (E10, R7)

- Peatatud eesmärgi välimus (hall riba, protsent ja pill, silt pausi ikooniga) on ise välja pakutud, disaini pole; kinnitatud `/naidised` lehel.
- Plaanitud sissemaksed pole päris ülekanded: peatuse ajal ega pärast seda ei kasva kogutud summa ise. Seepärast võib eesmärk demos pärast peatuse lõppu olla „maas“ → backend (igakuised ülekanded).
- Ühise eesmärgi enda osa peatamist teised liikmed ei näe → backend (teavitus liikmetele).
- R7 eelvaate paneelis on eesmärkide ridadel joonikoonid (`kanna`, `paus`), mitte eesmärgi illustratsioon: `NimekirjaRida` oskab ainult joonikooni.
- Kui ajutist lisa saavat eesmärki ise käsitsi peatada, jääb lisa kehtima (see raha arvestatakse ikka sellele eesmärgile).
- Peatuse plaan jääb plaanide ajalukku ka pärast peatuse lõppu; „Võta tagasi“ ei muuda siis midagi.
- `/naidised` nupp „Laadi R7 stsenaarium“ muudab andmeid (Puhvrifond 50 € kuus, Toidu limiit 445 €); tagasi „Taasta näidisandmed“.

## Planeeri

- Päise mutrivõtme nupp (Planeerija seaded, 4n): disainis on täidetud ikoon, praegu sama kujuga joonikoon.
- R4 kinnitamine Planeeris näitab teadet (nagu R1 ja R3), mitte Tulude kinnituslehte 3d.
- Mitu R1 kaarti võivad pakkuda sama doonorit; pärast ühe kinnitamist arvutatakse teised uuesti.
- Lugemata täpp: soovitus loetakse nähtuks, kui Planeeri leht on avatud (localStorage `"nahtudSoovitused"`). R6 täppi ei tekita.

## Sisestuslahtrid (T1)

- Summa kohatäide on alati „0,00“ (eesti kuju), ka inglise keeles, kus oleks „0.00“.
- Prompt nimetas märke lahtri fookuse rõngast `box-shadow`-ks; äpis on fookus alati `outline` (CLAUDE.md reegel), see jäi nii. Border seda ei ole.

## Kalender (T2)

- Disainis kalendrit pole: välimus on tehtud prompti järgi (hallid ümarad päevad, hover heleroosa). Valitud päev on kasutaja soovil sama heleroosa nagu hover (prompt T2 ütles tumeroosa).
- Kalender avaneb AlumineLehes (mobiilis alt, veebis keskel), mitte välja all rippuvana: eesmärgi vormis on Tähtaeg poole laiune ja kalender sinna ei mahuks.
- Klaviatuuriga liigutakse päevade vahel Tabiga (iga päev on nupp); nooleklahvidega liikumist pole.

## Tehingud (T3)

- Viga „Lisa tulu ei jõua Tuludesse“: andmeallikas oli sama (Provideri `tehingud`) ja „Laekunud kokku“ kasvas, aga tuluallikata „Muu tulu“ polnud kusagil näha. Nüüd on tuluallikate all rida „Muu tulu“ ja allika all „Näita kõiki“, kui laekumisi on vähemalt 2 (kasutaja otsus; disainis neid pole). Tulude lehel on kõik uuem ees (kasutaja soov): tuluallikate read: püsivad (palk) alati esimesena, siis viimase laekumise järgi; „Püsiv“ on hall silt (disainis tekst „Püsiv · …“), laekumised ja suunamata aken (uusim suunamata tulu; järgmine tuleb pärast selle suunamist). R4 soovitus Planeeris võtab endiselt vanima (suunamata tulude valik võeti kasutaja soovil ära).
- Suunamise 40% (`SUUNA_OSA`) on kasutaja reegel; ülejäänu jääb uue suunamata tehinguna.
- „Võta tagasi“ pärast osa suunamist teeb suunatud osa jälle suunamata, aga ei liida seda ülejäänuga kokku (jääb kaks suunamata tulu, summa kokku sama).
- R4 soovitus (Planeeri) suunab endiselt kogu tulu, mitte 40%.
- Päris režiimis (`DEMOREZIIM = false`) loetakse `tana` arvuti kellast iga kord, kui Provider uuesti joonistab; kui äpp on üle südaöö lahti, uueneb kuupäev alles järgmise muudatusega.
- Tehingu kuupäeva saab valida ainult kalendrist (disainis „Täna“ + nool), kirjutada seda ei saa.

## Kanna eesmärki (T4)

- Enne kannete nimekirja salvestatud eesmärkidel teeb Provider kanded kogutud summast (6 kuud, täiseurod), nii et need on näidis, mitte päris ajalugu. Kanded salvestatakse localStorage'isse alles järgmise eesmärgi muudatusega; seni arvutatakse need iga laadimisel uuesti samamoodi.
- „Kes kui palju pani“ liikmete ribad asendusid kasutaja soovil kannete nimekirjaga (kandja nimi igal real); liikme kokkuvõte (panus, osa, kandeid) on sildirea mullidest avanevas aknas (disainis seda akent pole).
- „Võta tagasi“ kustutab viimase kande, kui uus kanne on täpselt vastupidine. Kui kasutaja kannab 100 € ja võtab kohe 100 € välja, kaob esimene kanne (kahte rida ei teki); kogutud summa on mõlemal juhul õige.
- Kannete nimekiri näitab kõiki kandeid (Lissabonil 15 rida); kui neid on palju, võiks tulla „Näita kõiki“ nagu Tuludes.
- Ühise eesmärgi teiste liikmete kanded on ainult näidisandmetes; päris kanded teistelt liikmetelt → backend.
- „Soovituslik kuumakse“ aken (pärast esimest kannet) on kasutaja soovil; disainis on alati „Soovituslik sissemakse“. Nupp avab kandmise paneeli valitud summaga (konto ja eelvaade sealt), otse ei kanta. Ühisel eesmärgil on soovitus kasutaja osa (60 €), graafiku staatus aga kogu eesmärgi järgi.

## Eelarve (T5)

- Tehingute lehte (`/tehingud`) disainis pole; tehtud kategooria lehe päevade akende järgi (kasutaja valik). Seal on ainult kulud (nagu „Viimased 7 päeva“), tulud on Tulude vaates.
- Ikoonivaliku kinnises reas on peidetud read ikkagi Tab-klahviga läbitavad (fookus läheb nähtamatule nupule). Kui vaja, peita need ka klaviatuurilt (näiteks mõõta, mitu mahub ritta).
- Perioodi ülejääk ei kandu uude perioodi: iga periood algab sissetulek − püsikulud. Ülejäägi edasikandmine (vaba raha kontole uude kuusse) on eraldi suurem muudatus, mis puudutab vaba raha arvutust kõikjal (kasutaja otsus 06.10: pärast esitlust).
- Kustutatud eelarved (`kustutatudKategooriad`) jäävad andmetesse alatiseks (vanade kulude nimi kulude lehel ja ekspordis); arhiivi vaates on ainult selle perioodi omad. Planeerija „Võta tagasi“ (`salvestaPlaan()`) paneb vanad limiidid tagasi koos kategooriatega, mis vahepeal kustutati: siis on sama eelarve nimekirjas ja arhiivis korraga.

## Konto ja tulud (T6)

- Konto rida „Püsikulud“ võeti kasutaja soovil ära (prompt T6 tahtis selle suunata Eelarvesse); püsikulud on Eelarve lehel kategooriate all ja Ülevaate 1b lingis.
- „Tulud ja palgapäev“ (disain 3p) on tehtud olemasolevatest osadest (palgapäeva valik onboardingust, tuluallika vorm Tuludest); disaini järgi eraldi lehte pole.
- Palgapäev muutub kohe (ka käimasolev periood), mitte „järgmisest perioodist“, nagu K2 prompt kirjutab.
- Kord aastas tuluallika muutmisel on laekumise kuupäev selle kuu 1. päev (päeva andmetes pole).

## API (T7)

- Andmete kirjutamine API-sse (POST/PUT), praegu ainult lugemine: uued, muudetud ja kustutatud tehingud on ainult localStorage'is.
- API kirjetel pole kontot: kõik kulud on põhikontol (kohalikes näidisandmetes olid Pagariäri ja Kohv kaasa Sularahal). Numbrid ei muutu, sest tehing konto jääki ei muuda.
- Kulude ja tulude id-d API-s kattuvad (mõlemad 1, 2, …); äpis saab tulu id suurim kulu id + API id (25–34).
- Sisselogimine paneb kohalikud näidisandmed (API-st ei laeta); API-st tulevad need järgmisel avamisel, sest tehingud pole siis salvestatud.
- Vea teade on olemasolev `Teade` (rohelise linnukesega); eraldi vea välimust pole.

## Planeerija seaded (K1)

- Disainis on seadete all ka „Kustuta vestluste ajalugu“: praegu pole (sõnumeid ei salvestata: iga avamine algab puhtalt, mälu on brauseris kuni vahelehe sulgemiseni).
- Kui soovitused on välja lülitatud, on Planeeri lehel soovituste koht tühi (eraldi teksti „Soovitused on välja lülitatud“ pole).

## Planeerija vestlus ja server (K6a)

- Vestluse mälu on brauseri sessionStorage'is (19.10, haru `vercel-ai`) ja kasutaja saab seda ise muuta; server kontrollib ainult kuju ja pikkust (`MEMORY_WINDOW`). Mäluakna suurus on kahes kohas: front-end `PLANEERIJA_MALU` (`seaded.js`) ja server `MEMORY_WINDOW`; muutes muuda mõlemat.
- Vercel'i funktsioonid (`api/`) on testitud ainult lokaalselt (Express ja võlts `req` / `res`); pärast Vercel'i deploy'd testi `TESTID_PLANEERIJA.md` järgi, eriti jätkuküsimused (2, 17, 18, 30). Kui töötab: README Planeerija serveri aadress (praegu Render) → Vercel, Render ja UptimeRobot välja.
- Kiirvastused pakub mudel ise; mõni neist võib olla asi, mida äpp ei oska (nt „Tuleta palgapäeval meelde“) → nupp saadab selle lihtsalt küsimusena.
- Vestluse eelvaate tabeli päises on alati „Kategooria“, ka R3, R4 ja R7 korral, kus read on eesmärgid (SoovitusKaart on tehtud limiitide jaoks).
- Vestlus pakub muudatusi ainult reeglikihi tüüpidest (R1, R3, R4, R7 aktiivsete soovituste hulgast ja R8 ost). Kui soovitused on Planeerija seadetes välja lülitatud, ei paku vestlus R1–R7 muudatusi (R8 ost töötab).
- Vanad R8 kärbetega plaanid („Ost 300 €: limiidid väiksemaks“) näitavad ajaloos kategooriate nimesid, mitte vana → uus summasid; uusi selliseid plaane enam ei teki.
- Gemini vastuse aeg oli testides 1–19 s (keskmiselt ≈ 8 s); 07.10 oli `gemini-3.1-flash-lite` ülekoormatud (503 „high demand“, vastused 26–33 s), seega front-endi piir tõsteti 20 s → 60 s (`kysiPlaneerijalt`; 19.10 lisandus enne küsimust 10 s `/health` kontroll, vastuse piir jäi 60 s). Kui 503 jääb sagedaseks: server võiks 503 korral ise uuesti proovida või vali teine mudel (uuemad mudelid vajavad uuemat Gemini teeki: vana `@google/generative-ai` saadab tööriista vastuse rolliga „function“, mida need ei toeta).
- Vastus on ainult eesti keeles (ka inglise keele valikuga).
- `GEMINI_MODEL` on sama mis vinylhub-agentis (`gemini-3.1-flash-lite`); kui Gemini annab „model not found“, vali kehtiv nimi.
- Planeeri lehel on üks juhuslik soovitus, aga lehe avamine märgib nähtuks kõik aktiivsed soovitused (mulli täpp kaob).
- Teemad (Auto, Reis, Kodu, Muu) on ainult siis, kui AI on seadetes väljas; AI sees olles pääseb Auto voogu ainult /naidised lehe demo navigatsioonist.
- Soovituse kasti vihjerida vestluses: Planeerija sõnum tuleb äpist (mitte serverist), seega Gemini ei tea selle sõnumi sisu; järgmine küsimus läheb serverisse koos aktiivsete soovitustega.
- R8 ostukaart on arvutatud küsimise hetkel; kui eelarve vahepeal muutub, loob „Kinnita“ ikka kaardil olnud eesmärgi.
- R8 ost võtab kohe kõik suunamata lisatulud (kuni ostu summani); kasutaja ei saa vestluses valida, et lisatulu jääks teisele eesmärgile.
- Osaline ootele panek (`ajutineVahendus`) muudab ainult arvutusi ja kuumakset; eesmärgi lehel eraldi teksti „sissemakse vähendatud kuni …“ pole (peatus on näha).
- R8 plaani „Võta tagasi“ kustutab eesmärgi; kui kasutaja on vahepeal sinna ise raha kandnud, läheb see koos eesmärgiga (nagu Auto plaanil).

## Planeerija parandus: R8 allikate ahel (K6a parandus)

- „Vaba sääst“ võtab säästukontoks suurima jäägiga mitte-põhikonto (`saastuKonto()`; säästukontota kasutajal nt Sularaha) → konto tüüp „sääst“ (K3-s seda ei tehtud), ja R8 võtab ainult selle.
- Kohe ostu kinnitamisel kantakse selle kuu ülejääk ja kärbitud summa põhikontolt ostu eesmärgile, aga eelarve vaba / kasutamata raha seda ühekordset kannet ei näe (ostu eesmärgi kuumakse on 0) → ühekordsed kanded perioodi arvestusse.
- Kärbitud limiidid saavad summa tagasi alles siis, kui äpp avatakse uues perioodis (demorežiimis on täna külmutatud, seega seal ei tagastu); kui kasutaja vahepeal limiiti muutis, lisatakse kärbitud summa uuele limiidile.
- Ostu eesmärk ostu kulu ei loo: pärast ostmist lisab kasutaja kulu ise.
- Server mäletab sama vestluse viimast ostu (summa, nimi, kiirus, ootele, välja jäetud eesmärgid) mälus: serveri taaskäivitusel (uus deploy) kaob, siis tuleb summa uuesti öelda.
- Mudel jätab mõnikord jutumärgid „…“ nime ümbert ära või vahetab nupu teksti (lause on muidu sõna-sõnalt).
- Vestlus algab iga avamisel puhtalt (vanu sõnumeid ei näidata, mälu on serveris). Ka „Vaata limiite“ lingilt tagasi tulles on vestlus tühi → hiljem vestluste ajalugu (eraldi vaade, kust vana vestlust soovi korral avada; vestluse päise „…“ menüüs on rida „Vestluste ajalugu“ praegu „Tulekul“).
- Eesmärkidest võtmise järjekord tähtajaga eesmärkidel on „kaugem tähtaeg ees“ (promptis järjekorda polnud).
- Uus ost avab vestlusest plaani lehe (/planeeri/plaan, 2r → plaan → 2t); plaani muutmine („Muuda“ plaanide ajaloost) näitab ikka kaarti vestluses. Plaani lehelt tagasi tulles on vestlus tühi (mälu serveris). Vana Auto voog (/planeeri/auto, autospetsiifilised küsimused, 3 kärbete varianti) on alles ainult AI-väljas olukorra jaoks → asendada üldise vooga või kustutada.
- Kogumisel (eesmärk N kuuga) ei paku plaan ise igakuiseid limiitide kärpeid; kui soovitud ajaga ei jõua, tuleb „Alustame“ (eesmärk pikema ajaga või lisatuluga) ja „Vaata limiite“ viib Eelarvesse (kulude kokku tõmbamine käsitsi) → plaani variant püsivate kärbetega (nagu vana Auto voog).
- Plaani lehe teised variandid arvutab äpp (mitte server), seega Gemini neist ei tea; järgmine küsimus vestluses jätkab serveri viimasest ostust.
- „Muuda“ arvutab ümber ainult ostu-eesmärgi plaani (R8). Auto ja korrektuuride (R1, R3, R4, R7) puhul pakub Planeerija ainult tagasivõtmist.
- Plaani muutmise nupud („N kuuga“) on kuu võrra kiiremini või aeglasemalt; muud aega saab kasutaja kirjutada ise.

## Limiteerimata eelarve kategooria ja „Muu“ (P4)

- „Muu“ on nüüd alati olemas, seega `kategooriad.length === 0` ei juhtu enam: eelarveteta „Lisa kulu“ → `/kategooriad` (`kuluJaoks` märkus) on kasutamata kood (Ülevaade, VeebiPais, Kategooriad). Võib hiljem ära võtta.
- Alustamise 3. sammus vajavad valmis eelarve kategooriad (Toit, Transport, Meelelahutus) sisse lülitatuna limiiti; ise lisatud (`oma-…`) võib jääda limiteerimata. Limiteerimata valikut valmis ridadel pole.
- „Tee limiteerimata“ pakub Planeerija ainult siis, kui ületust ei kata ükski kategooria ega kasutamata raha; muul ajal saab limiidi eemaldada ise („Muuda limiiti“, väli tühjaks).
- Eelarve lehe „Alles“ ja riba arvestavad ainult limiidiga kategooriaid; „Kulutatud“ on kõik kulud (ka limiteerimata).
- Limiteerimata kategooria varjatud piiri kontrollitakse ainult käsitsi kulu lisamisel (`LisaTehing`). API-st või pangalingist tulevad kulud on päriselt juba tehtud ja neid ei keelata; siis peaks Planeerija hiljem pakkuma lahendust (nt limiidi kärbe mujalt).

## Eelarve kategooria vestlusest (P6, R9)

- Planeerija oskab ainult uut eelarve kategooriat teha. Olemasoleva kategooria limiidi muutmist või kustutamist vestlusest pole: tööriist ütleb, et limiiti saab muuta kategooria lehel → hiljem tööriist `muuda_eelarvet`.

## Planeerija kaks vaadet (09.10)

- Planeeri tabi hallis kastis on korraga üks ettepanek (juhuslik); teised on tabide kastides ja Ülevaates. Planeeri tabi avamine märgib kõik nähtuks (mulli täpp kaob), kuigi kastis on neist üks.
- Vestlus on TabRiba peidus (sisestusväli all); Planeeri tabist tulles saab tagasi Paisi noolega.

## Kulude graafikud (P7)

- **Vaate lüliti „Jooksev periood“ / „Aasta“ on graafiku kohalt ära (25.10, kasutaja soovil, kuni aasta vaade valmib).** Graafik näitab ainult jooksvat perioodi. Tagasi panemiseks `KuluGraafik.jsx`-is `<figure>` algusesse (kommentaari kohale) `Lulitus` (import `Lulitus` ja `Silt`): `silt={t("graafik.vaade")}`, `valitud` = vaade, valikud `{ vaartus: "periood", silt: t("graafik.periood") }` ja `{ vaartus: "aasta", silt: <>{t("graafik.aasta")} <Silt variant="tulekul">…</Silt></> , keelatud: true }`, kuni aasta vaadet pole. Stiilid (`.graafik .lulitus`, `.graafik .lulitus-valik`) ja tõlked `graafik.vaade`, `graafik.periood`, `graafik.aasta` on alles.
- Aasta vaade: kuude kaupa kulud kuni 12 kuud tagasi (või kasutusaja algusest), sama `KuluGraafik` x-teljel kuud; siis lüliti tagasi (vt eelmine rida) ja „Aasta“ valitavaks.
- Päevakulude joon (Eelarve) on andmete järgi sakiline (kuludeta päev = 0). Disaini näidises on sujuvam laine; vajadusel 3 päeva libisev keskmine või ainult kuludega päevad.
- **Ülevaate graafik „Kulud kategooriate kaupa“ on praegu ära (kasutaja mõtleb, kuidas seda paremini lahendada).** Proovitud lahendus: „Sel perioodil“ aknas eelarve kategooriate all `KuluGraafik variant="jooned"` – iga kuludega kategooria oma joonena, kogunevad kulud kogu perioodi x-teljel tänaseni (`paevaKulud(…, kategooria.id)` + `kogunev()`), suurem kulu ees ja tumedam, roosa eri heledused (`strokeOpacity` 1 → 0,3), all legend (nimi, summa, vajutus tõstab joone esile). Probleemid: jooned on sarnastes toonides raskesti eristatavad, pool x-telge oli tühi. Variant „jooned“ ja tõlked `graafik.kategooriad*` on koodis alles.
