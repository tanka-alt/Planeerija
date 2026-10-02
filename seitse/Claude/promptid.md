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

---

## Tegemata

### Etapp 2

Iga prompti juurde käib: vaata disainist (ekraanide numbrid leiad disain/0 Sisukord.dc.html failist) ja järgi täpselt; kui minu kirjeldus erineb, on disain õige. Kasuta olemasolevaid komponente. Kõik numbrid tulevad arvutused/ funktsioonidest koos kontrollnäidetega. Tekstid tõlkevõtmetega, ka inglise keeles.

Tegemata prompte praegu pole.

### Etapp 3

Tehakse ainult siis, kui etapp 2 on valmis ja aega jääb. Promptid lisatakse hiljem.
