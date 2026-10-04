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

---

## Tegemata

### Etapp 3 

Tehakse ainult siis, kui etapp 2 (sh E9b) on valmis ja testitud. Järjekord on tähtsuse järgi: kui aeg saab otsa, jääb lõpp ära.
Iga prompti juurde käib: vaata disainist (ekraanid leiad disain/0 Sisukord.dc.html failist); kasutaja viimased soovid kehtivad disaini ees; kui midagi on ebaselge, küsi enne. Kasutajale on assistent alati "Planeerija". Kasuta olemasolevaid komponente.

### [ ] K6b Server Renderisse

```
Server töötab lokaalselt (K6a). Nüüd paneme selle internetti.
- Kirjuta mulle samm-sammult juhend (lühike, üks samm korraga):
  1. Render: uus Web Service repost tanka-alt/7-Front-end, Root Directory, build ja start käsk, keskkonnamuutuja GEMINI võti.
  2. Vercel: keskkonnamuutuja VITE_PLANEERIJA_URL = Renderi aadress, uus deploy.
  3. UptimeRobot: monitor /health aadressile (et server ei jääks magama).
- Lisa CORS-i minu Verceli aadress.
- CLAUDE.md: lõik "Server" (kus asub, kuidas käivitada, keskkonnamuutujad, aga mitte võtme väärtus).

Test Verceli lehel telefonis ja arvutis: "Kas saan endale lubada 300 € telefoni?" → sama vastus nagu lokaalselt.



### [ ] K2 Konto: profiil

```
Konto lehe profiil (disain/7 Profiil.dc.html). Profiili rida Konto lehel ei ole enam "Tulekul".
- Profiil: pilt, nimi, e-post, bänneri pildi vahetus Ülevaate jaoks (banner on ainult visuaal: pilt või RingiMuster). "Salvesta" + Teade.
- Muudetud nimi peab kajastuma ka seal, kus kasutaja nimi juba esineb (ühiste eesmärkide liikmed, kannete nimekiri).
- Privaatsusrežiim jääb Konto lehel "Tulekul" sildiga, seda ei tehta.
- Arvesta T6-ga: Kontos ei ole enam "Kategooriad" ega "Sissetulek ja palgapäev" (need on Eelarve "…" all), "Püsikulud" viib Eelarve → Kulud. Neid tagasi ei tooda.
```

### [ ] K4 Konto: teavitused ja andmed

```
Konto alamlehed (disain/7 Profiil.dc.html).
- Teavitused: lülitid "Limiit läheneb", "Palgapäev", "Eesmärgi edusammud", "Ühiste eesmärkide tegevus", "Vaikne aeg 22–08". Salvestatakse localStorage'isse (päris teavitusi ei saadeta, see on ainult seadistus).
- Privaatsus ja andmed:
  - "Ekspordi andmed": periood (see periood / 3 kuud / kõik; "see periood" arvestab äpi "tänast"), "Laadi alla" teeb päris CSV-faili tehingutest: kuupäev, summa, tüüp (kulu/tulu), kategooria, märge. Konto veergu pole (kontosid ei tehta).
  - "Kustuta konto": KinnitusDialoog "Kõik sinu andmed kustutatakse jäädavalt. Ühistest eesmärkidest lahkud automaatselt." Kinnitus tühjendab localStorage'i ja sessionStorage'i (ka Planeerija vestluse) ja viib sisselogimisele.
  - Pärast kustutamist ei laeta näidisandmeid API-st automaatselt tagasi (T7 esimese avamise laadimine ei käivitu). Tagasi saab need ainult /naidised "Taasta näidisandmed" kaudu.
```

### [ ] K3 Konto: kontod ja kaardid (ainult kui aega jääb)

```
Kontode leht (disain/7 Profiil.dc.html ekraan 2x jt).
- KontoPakk komponent (CLAUDE.md tabelis): virnastatud kontokaardid identiteedivärvides, puudutusega avaneb pakk. Kaardil konto nimi, pank, viimased numbrid, jääk. Kaardinumbreid ei näidata.
- Lisa konto (AlumineLeht): nimi, tüüp (pangakonto / käsitsi), pank ja viimased numbrid (pangakonto puhul), algjääk, identiteedivärv (vaba valik nagu eesmärkidel), lüliti "Põhikonto".
- Lisa kaart (AlumineLeht): deebet / krediit, viimased 4 numbrit, seotud konto, krediitkaardil limiit.
- Kontrollid: viimased numbrid täpselt 4 numbrit; põhikonto saab olla ainult üks.
- Kontod on eraldiseisvad: tehinguid, eelarvet ega arvutusi kontodega ei siduta.
```

### [ ] K5 Turvalisus ja parooli taastamine (ainult kui aega jääb)

```
- Turvalisus (disain/7 Profiil.dc.html): "Muuda parooli" (vana, uus, kordus; kontrollid), lüliti "Ava äpp PIN-koodi või biomeetriaga" (ainult seadistus), aken "Aktiivsed seadmed" näidisandmetega (see telefon, arvuti), tekstinupp "Logi välja kõigist seadmetest" + KinnitusDialoog.
- Parooli taastamine (/parool, disain/7 Sisenemine.dc.html): e-posti väli, "Saada link"; teine olek Taepiringiga (ümbrik): "Saatsime lingi aadressile …". Sisselogimise "Unustasid parooli?" ei ole enam "Tulekul".
Backendi pole: kõik on näidis, päris paroole ei salvestata. Ütle seda vajadusel lehel endal väikese tekstiga demorežiimis.
```
