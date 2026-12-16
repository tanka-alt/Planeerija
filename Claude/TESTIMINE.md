# Äpi testimine (05.–06.10)

Testitakse kohalikult (`npm run dev`). Kui mingi osa on läbi ja vead parandatud, lähevad muudatused gitti. Lõpus vaadatakse üks kord ka Vercel üle.

Iga lehe juures:
- mobiil 390px (DevTools) ja veeb ≥ 1024px;
- kõik nupud teevad midagi (tühja nuppu pole);
- numbrid klapivad disainiga (näidisandmed, „täna“ 23.09.2026);
- Teade ja „Võta tagasi“ töötavad.

Leitud viga kirjuta kohe Claude'ile (leht + mis juhtus). See parandatakse enne, kui järgmise osaga edasi minnakse, ja lisatakse alla „Leitud vead“.

**Seis (06.10):** osad 0–6 on läbi, 27 viga parandatud (lint ja build läbivad). Tegemata: 7 sisselogimine ja parool (jäetud kõrvale), 8 vestlus (arenduses, esitlusel nii öeldakse), 9 Vercel.

**Pärast parandusi brauseris üle vaadata:**
- [x] Tab-fookus nimekirja ridadel (viga 22): Konto, eesmärgi „…“ menüü, Eelarve menüü
- [ ] Vestluses „Tahan koguda 300 € prillide jaoks 3 kuuga“ → 100 € kuus, sääste ei puututa (viga 20, TESTID_PLANEERIJA.md test 27); kohalik server taaskäivitada, kui see muudatust ise ei laadinud
- [ ] Enne Verceli kontrolli: git push (Vercel saab `src/arvutused/` muudatused: periood 1–31, vaba raha koos lisatuluga, R8 kogumine, ühine väljakanne)

---

## 0. Ettevalmistus

- [x] `/naidised` → „Taasta näidisandmed“
- [x] `npm run lint` ja `npm run build` läbivad (05.10: vigu pole, ainult hoiatus „chunk > 500 kB“, see ei sega)

## 1. Ülevaade

- [x] `/` (mobiil ja veeb)
- [x] `/?olek=tyhi` (tühi olek)
- [x] Kiirtegevused (Lisa kulu, Lisa tulu, Kanna eesmärki)
- [x] Tehingu lisamine: kulu ja tulu, vead (tühi summa, kategooria valimata), kuupäev kalendriga
- [x] Veebipäise „Lisa kulu“
- [x] `/pysikulud`: lisamine, muutmine, kustutamine, „Võta tagasi“

## 2. Eelarve ja tulud

- [x] `/eelarve`: kategooriad, üle plaani aknad, „Viimased 7 päeva“ → `/tehingud`
- [x] `/tehingud`: „Vaata veel“
- [x] Kategooria detail (`/eelarve/valjas_soomine`): „+“, „Muuda limiiti“, tehingud päevade kaupa
- [x] „+ Lisa eelarve“ (Eelarve ja Ülevaade) ja `/kategooriad` „Eelarved“ (lisamine, muutmine, ikoonid „+“ alt, „Muu“ viimane)
- [x] Eelarve püsikulude nimekiri
- [x] Menüü „…“ → „Tulud ja palgapäev“: palgapäeva vahetus (periood muutub kõikjal), tuluallika muutmine, „+ Lisa tulu“
- [x] `/eelarve?vaade=tulud`: tuluallikad, „Näita kõiki“, „Muu tulu“, rida → muuda / kustuta tuluallikas (laekunud raha läheb „Muu tulu“ alla), „Võta tagasi“
- [x] Oodatud palk → „Kas palk laekus?“ (Jah, laekus / Summa oli teine)
- [x] Lisatulu suunamine: 40% / Muu eesmärgile, „Jätan vabaks rahaks“ → `/eelarve/suunatud/:id` → „Võta tagasi“
- [x] Planeerija vihjerida suunamata tulu all

## 3. Eesmärgid

- [x] `/eesmargid`: filtrid Kõik / Minu / Ühised
- [x] `/eesmargid?olek=tyhi` (tühi olek animatsiooniga)
- [x] Isiklik eesmärk (Uus diivan): kandmine → `/kantud` (Valmis, Võta tagasi), väljakanne, kanded
- [x] Soovituslik kuumakse aken (soovitus / Muu, Planeerija kommentaar)
- [x] Ühine eesmärk (Lissaboni reis): liikmete mullid ja liikme aken, „Kes kui palju pani“, väljakande taotlus (Liikmed nõustusid (demo), Tühista)
- [x] Peatamine (1/2/3 kuud) ja „Jätka sissemakseid“
- [x] Uus eesmärk (`/eesmargid/uus`): ikoonid, värvid, pilt, tähtaeg, kutsutud, vead → **`/eesmargid/:id/loodud`** (Vaata eesmärki, Võta tagasi)
- [x] Muuda eesmärki, kustuta (isiklik, ühine)
- [x] Kutsumine: kopeeri link, e-post, kontaktid äpist
- [x] **`/kutse/lissabon`**: osa − / +, „Liitu“ → **liitumise kinnitus 4c** (roheline nupuke ja linnuke), „Mitte praegu“
- [x] Vale aadress (`/eesmargid/999`, `/kutse/vale`)

## 4. Planeeri (ilma vestluseta)

- [x] `/planeeri`: soovitus (R1 „Vaatame koos“ → Tõstame raha ümber / Muudan ise, R3, R4, R7 → Peatame ajutiselt), „Hiljem“, „Võta tagasi“
- [x] `/planeeri?olek=korras` (R5) ja `/planeeri?olek=uus` (R6)
- [x] Lugemata täpp Planeeri mullil (mobiil ja veeb)
- [x] `/planeeri/seaded`: „Näita soovitusi“ väljas (vihjed ja täpp kaovad), AI väljas, „Mida Planeerija näeb“, „Lähtesta peidetud soovitused“
- [x] `/planeeri/plaanid`: Vaata, Võta tagasi, tühi olek
- [x] Küsimustega planeerimine `/planeeri/auto/1`–`5` → mõtleb → tulemus (variandid) → variant → kinnitatud → „Võta tagasi“

## 5. Konto

- [x] `/konto`: kõik read (töötavad või „Tulekul“)
- [x] Profiil: pilt (värv, üleslaadimine, veebis lohistamine), nimi, e-post, telefon (vead), bänner, „Võta tagasi“
- [x] Kontod ja kaardid: pakk avaneb, lisa konto / kaart, kustuta (põhikonto, viimane konto), „Võta tagasi“
- [x] Turvalisus: parooli muutmine (vead), PIN lüliti, logi välja kõigist
- [x] Teavitused (lülitid jäävad meelde)
- [x] Privaatsus → Eksport: periood, „Laadi alla“, CSV avaneb Excelis õigete täpitähtedega
- [x] Logi välja (kinnitus)

## 6. Inglise keel ja üldine

- [x] Konto → Keel → English: kogu äpp kiirelt läbi (summad €1,265.50, kuupäevad pp/kk/aaaa, puuduvad tõlked)
- [x] Tagasi eesti keelele
- [x] Tundmatu aadress → avaleht
- [x] Lehe vahetusel leht algab ülevalt
- [x] Tab-klahviga fookus põhivormides (tehing, kandmine, eesmärgi vorm) (vead 22–24 parandatud)

## 7. Sisenemine (portfoolio jaoks, madalam prioriteet) – sisselogimine ja parool jäetud kõrvale

- [ ] `/sisselogimine`: vead, silma nupp, „Unustasid parooli?“, „Loo konto“
- [x] `/registreerimine`: vead, parooli nõuded, nõustumine
- [ ] `/parool`: mõlemad olekud, „Saada uuesti“
- [x] `/alustamine/1`–`5`: sissetulek ja palgapäev, püsikulud (lisa oma), eelarved (lisa oma), eesmärk (Lisa → eesmärgi vorm), kokkuvõte → „Alustame“
- [ ] Päris voog: `seaded.js` `DEMOREZIIM = false` → sisse logimata suunab sisselogimisele, uus konto → alustamine (pärast testi tagasi `true`)

## 8. Planeerija vestlus – arenduses (06.10 otsus)

Esitlusel: vestlus töötab ideeliselt (server, Gemini, tööriistad arvutused/ kaudu, R8 kaart ja plaani leht), aga reeglikihi vastused vajavad veel ülevaatust. Põhjalik testimine jääb pärast esitlust.


Vaja kohalikku serverit (`cd server`, `npm run dev`) ja `.env.local`-is `VITE_PLANEERIJA_URL=http://localhost:3000`.

- [ ] Planeeri „Küsi Planeerijalt“ väli → vestlus
- [ ] TESTID_PLANEERIJA.md testid 3 ja 24 (brauseris veel tegemata)
- [ ] Ostu plaani leht `/planeeri/plaan`: mõtleb, „Miks just nii?“, „Vaata teisi variante“, „Kinnita plaan“, kinnitatud, „Võta tagasi“
- [ ] Esitluse jaoks tähtsad: 1, 2, 6, 7, 8, 19 ja uus 27 (kogumine kuudest)
- [ ] Ülejäänud TESTID_PLANEERIJA.md testid
- [ ] Soovituse kastist vestlusesse (Eelarve R1, Eesmärgid R3)
- [ ] Server maas / internetita → „Proovi uuesti“

## 9. Lõppkontroll Vercelis

- [ ] `planeerija.vercel.app`: avaneb, andmed laevad API-st, vestlus Planeerijaga (`/api/planeerija`) töötab

---

## Leitud vead

| # | Leht | Viga | Parandatud |
|---|---|---|---|
| 1 | `/alustamine/1` | palgapäevi ainult 1–28 | ✅ 1–31 (lühemas kuus kuu viimane päev, `periood()`); ka püsikulu maksepäev 1–31 |
| 2 | `/alustamine/2` „Lisa püsikulu“ | maksepäeva valik ei avane noolest | ✅ valik katab kogu kasti (kõik valikuväljad: maksepäev, tuluallika konto, pank, seotud konto; tehingu Konto rida) |
| 3 | `/alustamine/3` | „+ Lisa“ keelatud | ✅ avab paneelis kogu „Uus eesmärk“ vormi (nimi, ikoon, värv, pilt, summa, tähtaeg, kutsu kaasa); „Loo eesmärk“ lisab selle neljanda kaardina |
| 4 | `/alustamine/4` | „Soovitatud jaotus“ näitab kategooriaid, mida kasutaja pole lisanud | ✅ uus samm 3 „Eelarved“ (nagu püsikulud: Toit sees, Transport ja Meelelahutus väljas, „+ Lisa eelarve“); kokkuvõte (samm 5) näitab kasutaja eelarveid |
| 5 | püsikulu vorm | ikoonivalikus ainult 7 ikooni | ✅ `IkooniValik` (üks rida + „+“ kõik), sama mis eelarve vormis |
| 6 | kogu äpp | „kategooria“ ja „eelarve“ segamini | ✅ kasutajale „eelarve“: „+ Lisa eelarve“, Ülevaate ja Eelarve lehe „Eelarved“, „Halda eelarveid“, /kategooriad pealkiri „Eelarved“ |
| 7 | `/` pärast onboardingut | „Alustame ühest kulust“ kordas onboardingu „Alustame“; eelarveid polnud kuskilt lihtne juurde lisada | ✅ pealkiri „Lisa oma esimene kulu“; Ülevaate „Eelarved“ kõrval „+ Lisa eelarve“ |
| 8 | veebipäis | profiili esitäht ringist suurem | ✅ päises oma 18px täht (Konto lehe 84px pildi stiil ei kehti) |
| 9 | `/` veeb, uus kasutaja | eesmärkide aken ripub õhus | ✅ esimene rida ainult kiirtegevuste kõrgune (`grid-template-rows: auto 1fr`) |
| 10 | Kanna eesmärki | „Kust“ konto jääk 0 €, kuigi tulu lisati | ✅ tulu ja kulu muudavad konto jääki („Võta tagasi“ ka) |
| 11 | `/` Lisa tulu „Muu tulu“ | vaba raha ei arvesta lisatulu | ✅ suunamata lisatulu on kohe perioodi vaba rahas (`lisatuluVabaRahas()`), eesmärgile suunamine võtab maha; Kertu Ülevaade 725 € → 905 €, ≈ 53 € päevas |
| 12 | Uus tehing | uue eelarve mull „Muu“ järel, rida kerib lehelt välja | ✅ „Muu“ alati viimane (Provider, kõikjal); mullid murduvad järgmisele reale |
| 13 | Tulud | tuluallikat ei saa kustutada, muuta saab ainult Eelarve menüüst | ✅ „Kustuta tuluallikas“ muutmise paneelis (laekunud tehingud → „Muu tulu“); Tulude lehel rida avab muutmise |
| 14 | Tulud, suunamise aken | „Vaba raha“ valik, kuigi lisatulu on juba vabas rahas; „Enne valikut ei arvesta…“ vale | ✅ ainult eesmärgid + „Jätan vabaks rahaks“ (paneb akna kinni), tekst „See on juba sinu vabas rahas.“ |
| 15 | Eesmärk, kutsumine | kutsutu oli „Kes kui palju pani“ aknas | ✅ kutsutud hallide mullidena liikmete juures; aknas „Ootab vastust“ / „Lükkas kutse tagasi“, demos vastu / tagasi, tühista / kustuta kutse |
| 16 | Eesmärk, kustuta | rahaga eesmärgi sai kustutada (raha jäi „õhku“) | ✅ „Kustuta eesmärk“ passiivne „Eesmärki saab kustutada pärast väljakannet“, kuni kasutaja raha on eesmärgil (isiklik: kogutud 0; ühine: oma panus 0) |
| 17 | „ei leitud“ lehed (kutse, eesmärk, eelarve) | tumedad täpid näitavad nagu täitumist | ✅ Taepiring `ring="tyhi"`: kõik täpid helehallid |
| 18 | „Taasta näidisandmed“ laadija | ringi sees Planeerija vestlusmullid | ✅ tühi kera (`Taepiring ring="motleb"` ikoonita) |
| 19 | Ühine eesmärk, väljakanne | sai välja võtta ainult oma panuse | ✅ kogu kogutud summa (kõigi nõusolekul); kõigepealt oma panusest, ülejäänu teiste panustest proportsionaalselt; „Võta tagasi“ taastab panused |
| 20 | Planeerija, „tahan koguda 300 € 3 kuuga“ | võttis lisatulust ja Säästukontolt ja ütles „osta kohe“ | ✅ kogumisel kõigepealt kuine ülejääk (100 € kuus), vaba sääst alles siis, kui kuudest ei piisa; „Miks just nii?“ uues järjekorras |
| 21 | inglise keel | „free money“ kõlab lohakalt | ✅ kõikjal „available funds“ (22 teksti, grammatika mitmuses) |
| 22 | Konto (Tab) | ridade fookusrõngas üleval ja all üle ääre, külgedelt kitsas | ✅ kõigil vajutatavatel NimekirjaRida ridadel rõngas `::before`: üleval/all rea sees, külgedel 10px akna sisse |
| 23 | Eelarve (Tab) | „Viimased 7 päeva“ noolele jõudis Tab alles lõpus (ekraanil üleval) | ✅ koodis järjekord kokkuvõte → viimased 7 päeva → ülejäänu, veebis grid paigutab paremale; CSS `order` ära |
| 24 | Ülevaade (Tab) | „Vaata kõiki“ fookusrõngas kandiline | ✅ kõigil tekstinuppudel ümarad nurgad (`border-radius: 10px`) |
| 25 | Küsimustega planeerimine, küsimus 4/5 | raske aru saada, mida küsimus tahab | ✅ aknas selgitus (kulud pärast ostu, kogumise summat ei muuda, liisingu kohale oodatav makse / sularahaga 0 €) |
| 26 | Küsimustega planeerimine, tulemus | soovi mull „Tahan osta auto · Sissemakse 3 000 €“ (näitas 3 000 €, kuigi sisestati 5 000 €: vastused lähtestusid, kui faili muudeti voo ajal) | ✅ mull ära, tulemus algab Planeerija aknaga |
| 27 | Küsimustega planeerimine, tulemus | ainult „Vali see plaan“, teiste andmetega proovida ei saanud | ✅ tekstinupp „Muuda vastuseid“ → küsimus 1, vastused alles |
