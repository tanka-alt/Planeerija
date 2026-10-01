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

---

## Tegemata

### Etapp 2

Iga prompti juurde käib: vaata disainist (ekraanide numbrid leiad disain/0 Sisukord.dc.html failist) ja järgi täpselt; kui minu kirjeldus erineb, on disain õige. Kasuta olemasolevaid komponente. Kõik numbrid tulevad arvutused/ funktsioonidest koos kontrollnäidetega. Tekstid tõlkevõtmetega, ka inglise keeles.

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

#### [ ] E10 Eesmärgi ajutine peatamine (R7)

```
Ehita reegel R7 ASSISTENT.md järgi ("R7 · Eesmärgi ajutine peatamine (prioriteedi nihe)").
- Tingimus: R3 eesmärk on maas ja kasutamata raha ei kata puudujääki täielikult. Leidub teine eesmärk (doonor), mis on isiklik (ühiseid ei peatata kunagi automaatselt), mille plaanitud kuine sissemakse > 0 ja mis on kas tähtajata või jääb pärast peatamist ikka graafikusse.
- Pakkumine: peata doonori sissemaksed N kuuks (N = vajalik kuude arv, max 3) ja suuna vabanev summa maas olevale eesmärgile. R7 kaart näidatakse R3 kaardi asemel.
- Tekst (nimed nimetavas): "Eesmärk Uus diivan on graafikust maas ja kasutamata rahast ei jätku. Kui peatad eesmärgi Puhvrifond sissemaksed 2 kuuks, saab Uus diivan 50 € kuus juurde. Puhvrifondi täitumine lükkub 2 kuud edasi."
- Tegevused: "Peata 2 kuuks" / "Hiljem". Eelvaade näitab mõlema eesmärgi uut seisu.
- Andmed: eesmärgil väli peatatudKuni (kuupäev või null). Peatatud eesmärgil silt "Peatatud kuni …", detailis nupp "Jätka sissemakseid". Peatus lõpeb automaatselt. Tagasivõtmine "Minu plaanide" kaudu.
- Käsitsi: eesmärgi menüüsse rida "Peata ajutiselt".
- Demo: /naidised lehele stsenaarium, kus R7 käivitub (näiteks Puhvrifondi plaanitud sissemakse 50 € ja kasutamata raha 20 €).
Disaini selle jaoks pole: kasuta olemasolevaid komponente (SoovitusKaart, "Tõstame raha ümber" eelvaate paneel, Silt, Nupp, eesmärgi menüü, Teade). Peatatud eesmärgi kaardi välimuse paku ise välja disainisüsteemi põhjal (näiteks hall riba ja pausi ikooniga silt) ja näita seda /naidised lehel enne, kui see kõikjale läheb.
Arvutused arvutused/assistent.js-i (ja vajadusel eesmargid.js-i) koos kontrollnäidetega. Kood kirjuta alles siis, kui oled mulle reegli ja kontrollnäited lühidalt üle kinnitanud.
```

### Etapp 3

Tehakse ainult siis, kui etapp 2 on valmis ja aega jääb. Promptid lisatakse hiljem.
