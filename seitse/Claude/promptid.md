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
- [x] AlumineLeht (+ "Lisa kulu" avab selle)
- [x] Sammunaidik (lõigud + riba)
- [x] ValikKaart (ruudud + read, üks/mitu valikut, lukus)
- [x] TuhiOlek

---

## Järgmised (etapp 1)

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

### [ ] Teade

```
Järgmine komponent: Teade. Vaata disainist kinnitusteateid (näiteks "Kulu lisatud", "Limiidid uuendatud"). Järgi disaini täpselt; kui minu kirjeldus erineb, on disain õige.
- Lühike teade ekraani allosas (mobiilis TabRiba kohal), kaob mõne sekundi pärast ise.
- Valikuline nupp "Võta tagasi".
- Ekraanilugejale teatatakse (aria-live).
- Teadet saab kutsuda igalt lehelt ühe funktsiooniga (näiteks Contexti kaudu), et igal lehel ei peaks seda eraldi tegema.
Pane Ülevaate lehele nupp, mis näitab teadet "Kulu lisatud" koos "Võta tagasi" nupuga.
```

---

## Pärast etapi 1 komponente: lehed

Kui kõik etapi 1 komponendid on valmis, ehitame lehed komponentidest kokku (Ülevaade, Eelarve, Eesmärgid, Sisselogimine, Alustamine, planeerija Auto voog). Promptid lisatakse siia jooksvalt.
