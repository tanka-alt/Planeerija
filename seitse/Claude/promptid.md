# "7" promptid Claude Code'ile

Kopeeri siia iga prompt enne kasutamist. Märgi tehtud prompt linnukesega [x].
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

---

## Tegemata

### Etapp 2

Iga prompti juurde käib: vaata disainist (ekraanide numbrid leiad disain/0 Sisukord.dc.html failist) ja järgi täpselt; kui minu kirjeldus erineb, on disain õige. Kasuta olemasolevaid komponente. Kõik numbrid tulevad arvutused/ funktsioonidest koos kontrollnäidetega. Tekstid tõlkevõtmetega, ka inglise keeles.

#### [ ] E1 Tulud

```
Ehita Eelarve lehe "Tulud" vaade (disain/7 Eelarve.dc.html, tulude ekraanid 3a–3d) ja asenda praegune "Tulud tulevad peagi".
- Aken "Selle perioodi tulud": laekunud kokku 2 280 € (palk 2 100 € + lisatulu 180 €).
- Suunamata lisatulu aken: "Said 180 € lisatulu. Kuhu see suunata?" valikutega (Vaba raha, Uus diivan, Puhvrifond). Valik märgib tehingu suunatud: true; eesmärgi valikul tehakse kanne eesmärgile. Suunamise kinnitus Taepiringiga (disaini 3d): "180 € liikus eesmärgile Uus diivan", 1 740 / 3 000 €, 58%. "Võta tagasi".
- Aken "Järgmine palk": kuupäev ja päevi palgapäevani.
- Aken "Tuluallikad": NimekirjaRead (tüüp, sagedus, summa, olek "Laekunud" / "Oodatud" / "Kord aastas"), nupp "Lisa tuluallikas".
- Tuluallika lisamine (AlumineLeht): nimi, Lulitus Püsiv / Ebaregulaarne, summa (neto), sagedus, kuupäev, konto, lüliti "Arvesta eelarves ette" (ebaregulaarsel vaikimisi väljas, selgitusega).
- Oodatud tulu kinnitamine: rida olekus "Oodatud" → väike aken "Kas palk laekus?", summa eeltäidetud ja muudetav, "Jah, laekus" lisab tulu tehingu.
- Viimase 6 kuu tulud: kui disainis on, kasuta näidisandmetes tulude ajalugu (apr 2 410, mai 2 100, juuni 2 250, juuli 2 100, aug 2 160, sept 2 280).
- Arvutused arvutused/eelarve.js-i: laekunudTulud(tehingud, periood) → 2 280; suunamataTulud(tehingud) → [lisatöö 180].
```

#### [ ] E2 Keele vahetus ja lihtne Konto leht

```
Tee lihtne Konto leht (disain/7 Profiil.dc.html), kus on praegu ainult:
- kasutaja pilt ja nimi;
- rida "Keel": valik Eesti / English (AlumineLeht linnukesega). Valik vahetab kogu äpi keele kohe ja salvestatakse localStorage'isse. Summad ja kuupäevad vormindatakse valitud keele järgi;
- "Logi välja".
Ülejäänud Konto read on etapp 3: näita need disaini järgi, aga sildiga "Tulekul" (lisa HILJEM.md-sse).
Kontrolli kõik lehed inglise keeles läbi: kas mõni tekst on tõlkimata või läheb nupust/aknast välja. Paranda.
```

#### [ ] E3 Etapi 2 komponendid

```
Tee etapi 2 komponendid CLAUDE.md tabelist, mida veel pole (kontrolli enne, mis on juba olemas, näiteks Silt): Silt, KinnitusDialoog, HoiatusTeade, VihjeRida, SoovitusKaart. Vaata disainist (7 Assistent fail ja kasutuskohad).
- KinnitusDialoog: pealkiri, tekst, kaks nuppu, pöördumatu tegevuse puhul hoiatusikoon. Kasutab brauseri <dialog> elementi nagu AlumineLeht.
- HoiatusTeade: pehme hoiatus (fakt), hoiatuse toonid + ikoon.
- VihjeRida: väike Taepiring (logo) + "Assistendil on ettepanek →", link Planeeri soovituse juurde.
- SoovitusKaart: kõik ASSISTENT.md olekud (soovitus, "Miks?" avatud, mõtleb, eelvaade, kinnitatud, tagasi võetud, vähe andmeid, viga, positiivne). Olek propsina.
Pane kõik näited /naidised lehele.
```

#### [ ] E4 Assistendi reeglikiht (arvutused)

```
Loo arvutused/assistent.js reeglitega R1–R6 täpselt ASSISTENT.md järgi.
- Peafunktsioon saab sisendiks andmed ja tänase kuupäeva ning tagastab aktiivsete soovituste nimekirja prioriteedi järjekorras (R1 → R4, R5 ainult kui teisi pole, R6 kui andmeid on liiga vähe).
- Iga soovitus sisaldab: id, reegel, tekst (tõlkevõti + muutujad), põhjendus, tegevused ja muudatused, mida kinnitamine teeks (näiteks limiitide muutus).
- Kõik ASSISTENT.md kontrollnäited kommentaaridesse ja läbi jooksutatud: R1 Riided 100 → 60, Väljas söömine 150 → 190; R3 diivan vajalik 160, plaanis 100, veidi maas, suuna 60 € kasutamata rahast (165 €); R4 180 € → Uus diivan, vajadus 160 → 140; R5 38 € < 43 €.
- "Hiljem" peidab soovituse järgmise päevani (salvestatakse localStorage'isse).
Kood kirjuta alles siis, kui oled mulle reeglid lühidalt üle kinnitanud.
```

#### [ ] E5 Planeeri: assistent soovitab

```
Ehita Planeeri algusvaade valmis (disain/7 Planeeri.dc.html ekraan 2n, olekud 7 Assistent failist).
- Aken "Assistent soovitab": SoovitusKaardid arvutused/assistent.js tulemuse põhjal.
  - Kaart R1 "Vaatame koos" avab paneeli "Tõstame raha ümber" (disaini 3l): eelvaade Riided 100 → 60, Väljas söömine 150 → 190, "Limiidid kokku jäävad 940 €", "Kinnita" / "Muudan ise". Kinnitus uuendab limiidid, Teade + "Võta tagasi" (3m).
  - Kaart R3 "Suuna 60 € kuus" suurendab diivani plaanitud sissemakset, kasutamata raha väheneb.
  - Kaart R4 suunab lisatulu (sama loogika nagu E1).
  - "Hiljem" peidab kaardi.
- Aken "Mida soovid saavutada?" jääb nagu L8-s.
- Aken "Minu plaanid": kõik kinnitatud muudatused (planeerija plaanid ja soovitused) kuupäevaga, igaühel "Vaata" ja "Võta tagasi". Tühi olek disaini järgi.
- Planeeri mullil (TabRiba ja VeebiPais) on täpp, kui on lugemata soovitusi.
- Variandid: "kõik korras" (R5), uus kasutaja (R6). Lisa need /naidised demo navigatsiooni.
```

#### [ ] E6 Vihjeread teistel lehtedel

```
Lisa VihjeRead disaini järgi (ASSISTENT.md "Vihjed teistel ekraanidel"):
- Eelarve ja kategooria detail: üle limiidi hoiatuse alla, viib Planeeri R1 kaardi juurde.
- Ülevaade: kategooriate aknas väljas söömise juures.
- Tulud: suunamata lisatulu akna alla.
- Eesmärgi detail (Uus diivan, staatus veidi maas): viib R3 kaardi juurde.
- Eesmärkide nimekirjas ainult staatus, vihjerida pole.
Link avab Planeeri ja kerib õige kaardi juurde (näiteks aadress /planeeri#soovitus-r1).
Kui soovitus on kinnitatud või peidetud, kaob ka vihjerida.
```

#### [ ] E7 Uus ja muuda eesmärki, kustutamine

```
Ehita uue eesmärgi loomine /eesmargid/uus ja muutmine /eesmargid/:id/muuda (sama komponent, disain/7 Eesmargid.dc.html ekraan 2k ja "Muuda eesmärki").
- Nimi, ikoon, identiteedivärv (valikus ainult vabad värvid, uus eesmärk saab automaatselt järgmise vaba), bänneri pilt (valikuline; ilma pildita RingiMuster), sihtsumma, tähtaeg (valikuline), Isiklik / Ühine.
- Aken "Soovituslik sissemakse" uueneb väljade muutmisel (ühisel eesmärgil ka summa inimese kohta).
- Aktiveeri eesmärgi menüüs "Muuda eesmärki" ja "Kustuta eesmärk" (KinnitusDialoog: "Kustutame Lissaboni reisi? …"). Kustutamisel Teade + "Võta tagasi".
- Aktiveeri Eesmärkide lehe nupp "Uus eesmärk".
Kontrollnäide: sihtsumma 2 000 €, tähtaeg 30.06.2027 → 9 kuud, 223 € kuus (ümardus üles), 3 liiget → 75 € inimese kohta.
```

#### [ ] E8 Kutsumine ja kutse vastuvõtmine

```
- Eesmärgi menüüs "Kutsu liikmeid" (disaini 2l): AlumineLeht jagatava lingiga (kopeerimise nupp, Teade "Link kopeeritud") ja e-posti väljaga. Selgitus: "Iga liige näeb ainult seda eesmärki."
- Kutse vaade /kutse/:kood (disaini 2m, Sandra vaade): Banner, "Kertu kutsus sind koguma: Lissaboni reis", osa puuduolevast summast (480 €, 60 € kuus), muudetav panus, "Liitu" / "Mitte praegu".
- Liitumise kinnitus Taepiringiga (eukalüpt, lennuk, linnuke): "Liitusid Lissaboni reisiga. 60 € kuus lisati sinu eelarvesse." ja nupp "Vaata eesmärki".
Backendi pole: kutse kood on näidis (näiteks /kutse/lissabon). Lisa see /naidised demo navigatsiooni.
```

#### [ ] E9 Püsikulud

```
Ehita püsikulude leht /pysikulud (disaini järgi): nimekiri, kokku 835 €, "+ Lisa püsikulu" (AlumineLeht: nimi, summa, maksepäev). Rida avab muutmise samas paneelis, seal ka kustutamine.
Lingid: Ülevaate tühja oleku "Lisa püsikulud", lähenevate püsikulude aken, onboardingu samm 2 "Lisa oma püsikulu" kasutab sama paneeli.
Püsikulude muutmisel uueneb vaba raha kõikjal.
```

### Etapp 3

Tehakse ainult siis, kui etapp 2 on valmis ja aega jääb. Promptid lisatakse hiljem.
