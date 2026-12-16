# "7" backendi plaan (Spring Boot + PostgreSQL)

Koostatud 05.10.2026. Esitlus on 07.10, aega on umbes poolteist päeva.

## 1. Eesmärk ja piirid

- Backend on lisapunkt. Äpp peab esitlusel töötama ka siis, kui Java API ei vasta. Nii on see juba praegu: kui andmeid ei õnnestu laadida, tuleb teade ja näidisandmed.
- mockAPI asemele tuleb oma Java API, mille andmed on PostgreSQL-is. Selle tegime koolitusel.
- Planeerija server (Node + Gemini, Vercel'i funktsioon `api/planeerija.js`) jääb samaks. See kasutab front-endiga samu arvutusi (`src/arvutused`). Javasse ümber kirjutamine võtaks päevi ja tooks juurde vigu.

## 2. Praegune seis

| Andmed | Kust tulevad | Kuhu salvestuvad |
|---|---|---|
| Kulud, tulud | mockAPI `GET /kulud`, `GET /tulud` (ainult esimesel avamisel ja „Taasta näidisandmed“ juures) | localStorage `"tehingud"` |
| Eesmärgid, kategooriad, kontod, püsikulud, tuluallikad, kasutaja, plaanid, seaded | kohalikud näidisandmed | localStorage |
| Planeerija vastused | Vercel'i funktsioon `/api/planeerija` (Node + Gemini) | vestluse mälu brauseri sessionStorage'is |

## 3. Ulatus

**Tase 1, tehingud (teha kindlasti):**
- `GET /kulud`, `GET /tulud`: sama JSON-kuju nagu mockAPI-l. Front-endis muutub ainult aadress.
- `POST /kulud`: „Lisa kulu“ salvestub andmebaasi.
- `DELETE /kulud/{id}`: kulu kustutamine. „Võta tagasi“ teeb uue `POST`-i.

**Tase 2, eesmärgid (ainult siis, kui tase 1 on 06.10 lõunaks valmis ja testitud):**
- `GET /eesmargid`, `POST /eesmargid`, `PUT /eesmargid/{id}`, `DELETE /eesmargid/{id}`
- `POST /eesmargid/{id}/kanded`: kanne eesmärgile, kogutud summa arvutab server.

**Ei tee (jääb HILJEM.md-sse):** kasutajad ja sisselogimine, kutsed ja liitumine, teavitused, päris ülekanded, piltide üleslaadimine ja tulude lisamine. Tulud tulevad pangast ja suunamise olek jääb localStorage-isse.

## 4. Tehnika

- **Projekt:** Java 25 (`~/.jdks/ms-25.0.4.1`, IntelliJ-l olemas), Spring Boot (start.spring.io-s uusim stabiilne versioon) ja Maven.
- **Sõltuvused:** Spring Web, Spring Data JPA, PostgreSQL Driver, Validation ja Lombok.
- **Andmebaas:** PostgreSQL 18 (paigaldatud kausta `C:\Program Files\PostgreSQL\18`), andmebaas `seitse`.
- **Kaust:** `7 Front-end/backend/`, `seitse` kausta kõrval samas GitHubi repos.
- **Paketid nagu koolitusel:** `entity`, `repository`, `controller`, `config` (CORS) ja `exception` (veateated).

**Tabelid (tase 1):**

```sql
create table kulu (
  id        bigserial primary key,
  summa     numeric(10,2) not null check (summa > 0),
  kategooria varchar(40)  not null,      -- äpi kategooria id: "toit", "transport" …
  kirjeldus varchar(200),
  kuupaev   date          not null
);
create table tulu (
  id        bigserial primary key,
  summa     numeric(10,2) not null check (summa > 0),
  allikas   varchar(80),                 -- tuluallika nimi: "Palk", "Lisatöö" …
  kuupaev   date          not null
);
```

- **Algandmed:** samad kirjed, mis praegu on mockAPI-s. Need lähevad faili `data.sql` või `CommandLineRunner`-isse ja sisestatakse ainult siis, kui tabel on tühi.
- **Seaded:** `application.properties` loeb andmebaasi aadressi, kasutaja ja parooli keskkonnamuutujatest `DB_URL`, `DB_USER` ja `DB_PASSWORD`.
  - Parool ei lähe koodi ega GitHubi. See on sama reegel mis Gemini API-võtmel.
  - Fail `application-local.properties` on `.gitignore`-s.
- **CORS:** lubatud on `http://localhost:5173` (Vite vaikimisi; kui see on hõivatud, võtab Vite järgmise vaba pordi, nt 5180, seega luba `http://localhost:*`) ja `https://planeerija.vercel.app`.
- **Kontroll ja vead:**
  - `@Valid` kontrollib, et summa on > 0, kuupäev on olemas ja kategooria pole tühi.
  - Vigane sisend annab vastuse `400` koos selgitusega, puuduv id annab `404`.

## 5. Front-endi muudatused (tase 1)

1. `seaded.js`: `API_AADRESS = import.meta.env.VITE_API_URL || "<mockAPI aadress>"`. Muutuja puudumisel töötab kõik nagu praegu.
2. `.env.example`: lisandub rida `VITE_API_URL=http://localhost:8080`.
3. `api/andmed.js`: uued funktsioonid `lisaKulu(kulu)` (POST) ja `kustutaKulu(id)` (DELETE), mõlemal 5 s aegumine nagu `lae()`-l.
4. Provider:
   - `lisaTehing()` lisab kulu kohe ekraanile ja saadab selle taustal API-sse. Vastuses tulnud id asendab ajutise id.
   - Vea korral jääb kulu kohalikult alles ja tuleb teade.
   - `kustutaTehing()` saadab `DELETE` päringu.
5. **Id-de kokkupõrge (parandada kindlasti):**
   - Praegu on tulu id kulude suurim id + API id. Kui andmebaas annab uuele kulule id 15, võib see kattuda mõne tulu id-ga.
   - Lahendus: tulu id = 100000 + API id (`teisendaTehingud`).
   - Kontrolli, et `/eelarve/suunatud/:id` töötab ka siis edasi.
6. Lint ja build, seejärel HILJEM.md ja CLAUDE.md (API jaotis).

## 6. Kus backend esitlusel jookseb

**Soovitus: kohalik.**
- Backend jookseb IntelliJ-s, andmebaas on kohalik PostgreSQL ja front käivitub käsuga `npm run dev`, kui failis `.env.local` on `VITE_API_URL=http://localhost:8080`.
- Avalik Verceli link jääb mockAPI peale (`VITE_API_URL` on seal tühi), nii et see töötab alati.
- Esitlusel saab näidata pgAdminis, kuidas „Lisa kulu“ ilmub tabelisse.

**Valikuline, ainult siis, kui kõik muu on 06.10 õhtuks valmis: Render.**
- Web Service Dockeriga (Java) ja andmebaas Render PostgreSQL-is (tasuta, aegub 30 päeva pärast) või Neonis.
- Java käivitub külmalt aeglaselt (30–60 s), seega lisa UptimeRobot `/health` peale.
- Vercelisse tuleb `VITE_API_URL`.

## 7. Mini variant (kui aega on vähe)

- Teha ainult B1 ja B2 punkt 5.1–5.2: Java API loeb kulud ja tulud PostgreSQL-ist, front loeb neid ainult siis, kui `.env.local`-is on `VITE_API_URL`.
- Provideris ega Vercelis ei muutu midagi, nii et testitud äpp ei saa sellest katki minna.
- Aeg: umbes 2 tundi. Kui see ei tööta selleks ajaks, jätame pooleli ja äpis ei muutu midagi.

## 8. Ajakava

| Päev | Mis | Valmis siis, kui |
|---|---|---|
| 05.10 | B1: projekt, andmebaas, `GET /kulud` ja `/tulud` koos algandmetega | brauseris `localhost:8080/kulud` annab JSON-i |
| 05.10 | B2: front loeb oma API-st | äpp laeb kulud Java API-st, Java seisma pandud: teade + näidisandmed |
| 06.10 | B3: `POST` ja `DELETE` + front | „Lisa kulu“ ilmub pgAdminis tabelisse, kustutamine kaob |
| 06.10 | B4: testid ja esitluse slaid | `requests.http` päringud töötavad, 2–3 JUnit testi läbivad |
| 06.10 õhtu | (tase 2 või Render, ainult kui aega jääb) | |
| 07.10 | esitlus | |

## 9. Promptid (Claude Code IntelliJ-s või siin)

**B1, backendi projekt.** Loo kausta `7 Front-end/backend` Spring Boot projekt. Kasuta Java 25, Maveni ning sõltuvusi Web, Data JPA, PostgreSQL, Validation ja Lombok. Tee entity'd `Kulu` ja `Tulu` (väljad nagu BackendPlaan.md punktis 4), repository'd ja controller'id `GET /kulud`, `GET /tulud` ja `GET /health`. Lisa algandmed: samad kirjed nagu mockAPI-s, sisestatakse ainult tühja tabeli korral. Andmebaasi aadress, kasutaja ja parool tulevad keskkonnamuutujatest, parooli koodi ei kirjuta. Lisa CORS seadistus (`http://localhost:*` ja `https://planeerija.vercel.app`) ning README: kuidas andmebaas luua ja projekt IntelliJ-s käivitada. JSON-väljad peavad olema samad mis mockAPI-l: `id, summa, kategooria, kirjeldus, kuupaev` ja `id, summa, allikas, kuupaev`.

**B2, front loeb Java API-st.** Tee BackendPlaan.md punktid 5.1, 5.2 ja 5.5. Kontrolli, et ilma `VITE_API_URL`-ita töötab äpp mockAPI-ga nagu enne.

**B3, kulu lisamine ja kustutamine.** Backendis lisa `POST /kulud` (`@Valid`, vastus `201` koos salvestatud kuluga) ja `DELETE /kulud/{id}` (`204`, puuduv id annab `404`). Lisa veateadete käsitleja. Frondis tee punktid 5.3 ja 5.4.

**B4, testid.** Lisa fail `backend/requests.http` (kõik päringud, ka vigane summa) ning JUnit testid: controller annab vigase summa korral `400` ja kustutamisel tundmatu id korral `404`.

## 10. Esitlusel öelda

- **Arhitektuur:** React (Vercel) suhtleb kahe backendiga.
  - **Spring Boot API + PostgreSQL** hoiab andmeid, praegu tehinguid.
  - **Node Planeerija** (Vercel'i funktsioon + Gemini) annab soovitusi ja kasutab front-endiga samu arvutusfunktsioone, nii et numbrid ei lähe kunagi lahku.
- **Turvalisus:**
  - API-võti ja andmebaasi parool on ainult keskkonnamuutujates.
  - Planeerijale ei saadeta tehinguid ega nimesid, ainult koondnumbrid.
- **Järgmised sammud:** kasutajad ja sisselogimine, eesmärgid ja kutsed serveris, igakuised ülekanded (vt HILJEM.md).

## 11. Otsused

1. Kohalik (Render tasuta konto on olemas: Docker Web Service ja PostgreSQL on tasuta, aga seadistamine võtab aega; esitluseks kohalik).
2. Tase 2: lahtine. 05.10 seisuga pigem mini variant või tase 1.
3. PostgreSQL parool on kasutajal olemas (eelmine projekt). Ei kirjuta seda ühtegi faili, mis läheb GitHubi.
4. Lombok: jah (koolitusel kasutati). Entity'del `@Getter`/`@Setter`/`@NoArgsConstructor`.
