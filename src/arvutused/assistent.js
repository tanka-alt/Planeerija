// assistent.js – assistendi reeglikiht R1–R7 (Claude/PlaneerijaReeglid.md): millised soovitused on aktiivsed ja mida kinnitamine muudaks.
// Assistent ei arvuta ise: kõik numbrid tulevad eelarve.js, eesmargid.js ja planeerija.js funktsioonidest. Reacti koodi pole.
//
// Soovituse kuju:
// { id, reegel, tekst: { voti, muutujad }, pohjendus: { voti, muutujad }, tegevused: [{ tyyp, voti, muutujad, peidaKuni, aadress }],
//   muudatused, vihjed, kategooriaId / eesmarkId / tehingId }
// Muutujates on summad arvudena (vormindatakse lehel keele järgi), count = päevad või kuud (ainsus/mitmus),
// protsent on arv, kategooriad kujul { id, nimi } (nimi tõlgitakse lehel), eesmärgi nimi tekstina.
import { umarda, protsent, lisaKuid } from "./yldine.js";
import { onLimiit, periood, paeviPalgapaevani, paevPerioodis, jargminePalgapaev, sissetulek, pysikuludKokku, vabaRaha, kulutatudPerioodis,
  allesPerioodis, paevarytm, kulutatudKategoorias, viimasedPaevad, limiididKokku, suunamataTulud, lisatuluVabaRahas } from "./eelarve.js";
import { kuidTahtajani, vajalikSissemakse, plaanitudKokku, staatus, puudu, onYhine, onPeatatud, ajutineLisa, kuinePlaan } from "./eesmargid.js";
import { kasutamataRaha } from "./planeerija.js";

// Järgmine päev ("Hiljem" peidab soovituse selle päevani)
// Kontroll: "2026-09-23" → "2026-09-24", "2026-09-30" → "2026-10-01"
export function jargminePaev(tana) {
  return new Date(Date.parse(tana + "T00:00:00Z") + 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

// Kategooria tekstiks: { id, nimi } (vaikekategooria nimi tõlgitakse lehel)
function kat(kategooria) {
  return { id: kategooria.id, nimi: kategooria.nimi };
}

// Kategooria tavaline päevakulu ja palgapäevani jäänud päevad (perioodis = paevPerioodis(): täna on perioodi päev "paev" päevast "kokku")
// Kontroll: kulutatud 600, päev 14 / 30 → { paevakulu: 42,86, jaanud: 16, edasi: 685,71 }
function paevaRytm(rida, perioodis) {
  const jaanud = Math.max(perioodis.kokku - perioodis.paev, 0);
  const paevakulu = rida.kulutatud / Math.max(perioodis.paev, 1);
  return { paevakulu, jaanud, edasi: paevakulu * jaanud };
}

// R1 · Limiit ületatud: iga ületatud kategooria eraldi, suurem ületus ees.
// Tõste katab ka palgapäevani jäänud päevad: vaja = ületus + päevakulu × jäänud päevad (üles täiseuroni), muidu tuleks järgmise kuluga
// sama soovitus uuesti.
// Doonor = kategooria, mis saab kõige rohkem anda: jääk − oma päevakulu × jäänud päevad (allapoole täiseuroni); pole kaitstud,
// limiteerimata, üle limiidi ega sama kategooria. Doonor peab andma vähemalt ületuse; tõste = vaja, aga mitte rohkem, kui doonor
// saab anda (limiidid kokku ei muutu).
// Doonorit pole, aga kasutamata raha on → limiiti tõstetakse kasutamata rahast (vaja või nii palju, kui kasutamata raha on, täiseurodes
// allapoole; eesmärke ei puudutata); kasutamata raha alla 1 € → fakt ja pakkumine teha kategooria limiteerimata (limiit: null).
// Kontroll (Kertu, päev 14 / 30): Väljas söömine 190 / 150 → ületus 40, vaja 40 + 190 / 14 × 16 = 257,14 → 258;
//   doonor Riided (100, kulusid pole → saab anda 100) → tõste 100: Riided 100 → 0, Väljas söömine 150 → 250, limiidid kokku 940
// Kontroll 2: Toit 600 / 350, päev 14 / 30 → vaja 936; kasutamata 1950 → Toit 350 → 1286; kasutamata 500 → 350 → 850;
//   kasutamata 0 → fakt, "Tee limiteerimata": Toit 350 → null; limiteerimata Ravi 250 / null → R1 pole
function r1(read, tana, kasutamata, perioodis) {
  return read
    .filter(rida => onLimiit(rida) && rida.kulutatud > rida.limiit)
    .sort((a, b) => (b.kulutatud - b.limiit) - (a.kulutatud - a.limiit))
    .map(rida => {
      const ule = umarda(rida.kulutatud - rida.limiit);
      const rytm = paevaRytm(rida, perioodis);
      const vaja = Math.ceil(ule + rytm.edasi);
      const doonorid = read
        .filter(d => d.id !== rida.id && onLimiit(d) && !d.kaitstud && d.kulutatud <= d.limiit)
        .map(d => ({ ...d, vaba: Math.max(Math.floor(d.limiit - d.kulutatud - paevaRytm(d, perioodis).edasi), 0) }))
        .sort((a, b) => b.vaba - a.vaba);
      const doonor = doonorid.length > 0 && doonorid[0].vaba >= ule ? doonorid[0] : null;
      const yldine = { id: "r1-" + rida.id, reegel: "R1", kategooriaId: rida.id, vihjed: ["eelarve", "kategooria", "ylevaade"] };
      // Põhjenduse arvutus: "14 päevaga kulunud 600 €, umbes 43 € päevas, palgapäevani 16 päeva, vaja 936 € juurde"
      const arvutus = { kategooria: kat(rida), kulutatud: rida.kulutatud, limiit: rida.limiit, paev: String(perioodis.paev),
        paevakulu: Math.round(rytm.paevakulu), count: rytm.jaanud, vaja };

      // Ükski doonor ei kata ületust, aga kasutamata raha on: limiit tõuseb kasutamata rahast
      const tosta = Math.min(vaja, Math.floor(kasutamata));
      if (!doonor && tosta >= 1) {
        return {
          ...yldine,
          tekst: { voti: "soovitus.r1_kasutamatast", muutujad: { kategooria: kat(rida), ule, kasutamata: umarda(kasutamata), summa: tosta } },
          pohjendus: { voti: "soovitus.r1_pohjendus_kasutamatast", muutujad: { ...arvutus, summa: tosta } },
          tegevused: [
            { tyyp: "eelvaade", voti: "soovitus.vaatame_koos" },
            { tyyp: "hiljem", voti: "soovitus.hiljem", peidaKuni: jargminePaev(tana) }
          ],
          muudatused: {
            kategooriad: [{ id: rida.id, nimi: rida.nimi, praegu: rida.limiit, uus: umarda(rida.limiit + tosta) }],
            kasutamata: { praegu: umarda(kasutamata), uus: umarda(kasutamata - tosta) },
            limiididKokku: umarda(limiididKokku(read) + tosta)
          }
        };
      }

      // Ükski doonor ei kata ületust ja kasutamata raha pole: fakt ja pakkumine teha kategooria limiteerimata, "Hiljem"
      if (!doonor) {
        return {
          ...yldine,
          tekst: { voti: "soovitus.r1_ilma_doonorita", muutujad: { kategooria: kat(rida), ule } },
          pohjendus: { voti: "soovitus.r1_pohjendus_ilma_doonorita", muutujad: { kategooria: kat(rida), kulutatud: rida.kulutatud, limiit: rida.limiit } },
          tegevused: [
            { tyyp: "kinnita", voti: "soovitus.tee_limiteerimata" },
            { tyyp: "hiljem", voti: "soovitus.hiljem", peidaKuni: jargminePaev(tana) }
          ],
          muudatused: {
            kategooriad: [{ id: rida.id, nimi: rida.nimi, praegu: rida.limiit, uus: null }],
            limiteerimata: true,
            limiididKokku: umarda(limiididKokku(read) - rida.limiit)
          }
        };
      }

      // Doonorilt: vaja, aga mitte rohkem, kui doonor saab anda (doonor.vaba ≥ ületus)
      const summa = Math.min(vaja, doonor.vaba);
      return {
        ...yldine,
        tekst: { voti: "soovitus.r1_tekst", muutujad: { kategooria: kat(rida), ule, doonor: kat(doonor), jaak: doonor.vaba, summa } },
        pohjendus: { voti: "soovitus.r1_pohjendus", muutujad: { ...arvutus, doonor: kat(doonor), doonori_kulutatud: doonor.kulutatud,
          doonori_limiit: doonor.limiit, jaak: doonor.vaba } },
        tegevused: [
          { tyyp: "eelvaade", voti: "soovitus.vaatame_koos" },
          { tyyp: "hiljem", voti: "soovitus.hiljem", peidaKuni: jargminePaev(tana) }
        ],
        muudatused: {
          kategooriad: [
            { id: doonor.id, nimi: doonor.nimi, praegu: doonor.limiit, uus: umarda(doonor.limiit - summa) },
            { id: rida.id, nimi: rida.nimi, praegu: rida.limiit, uus: umarda(rida.limiit + summa) }
          ],
          limiididKokku: limiididKokku(read)
        }
      };
    });
}

// R2 · Limiit läheneb: 80% ≤ kulutatud < 100% limiidist (otsus 2: täpselt 100% ei loe, muidu tekiks pärast R1 kinnitamist kohe R2).
// "Selge" peidab perioodi lõpuni (järgmise palgapäevani), "Vaata kategooriat" viib kategooria lehele.
// Kontroll: limiit 100, kulutatud 85 → alles 15, R2; kulutatud 100 → ei ole R2; näidisandmetes R2 pole (Toit 60%, Transport 54%)
function r2(read, paevi, tana, palgapaev) {
  return read
    .filter(rida => onLimiit(rida) && rida.limiit > 0 && rida.kulutatud >= rida.limiit * .8 && rida.kulutatud < rida.limiit)
    .map(rida => ({
      id: "r2-" + rida.id,
      reegel: "R2",
      kategooriaId: rida.id,
      vihjed: ["eelarve", "kategooria"],
      tekst: { voti: "soovitus.r2_tekst", muutujad: { kategooria: kat(rida), jaak: umarda(rida.limiit - rida.kulutatud), count: paevi } },
      pohjendus: { voti: "soovitus.r2_pohjendus", muutujad: { kategooria: kat(rida), kulutatud: rida.kulutatud, limiit: rida.limiit,
        protsent: Math.round(protsent(rida.kulutatud, rida.limiit)) } },
      tegevused: [
        { tyyp: "selge", voti: "soovitus.selge", peidaKuni: jargminePalgapaev(tana, palgapaev) },
        { tyyp: "vaata", voti: "soovitus.vaata_kategooriat", aadress: "/eelarve/" + rida.id }
      ],
      muudatused: null
    }));
}

// R3 · Eesmärk graafikust maas: tähtajaga eesmärk, plaanitud < vajalik. Puudujääk = vajalik − plaanitud.
// Ühisel eesmärgil pakutakse ainult kasutaja osa puudujäägist (puudujääk / liikmeid), sest plaanitudKuus on inimese osa (otsus 3).
// Pakkumine = puudujääk (ümardatud üles täiseuroni), aga mitte üle kasutamata raha (allapoole täiseuroni); 0 → kaarti pole.
// Kontroll: Uus diivan 1 560 / 3 000, juuni 2027 → 9 kuud, vajalik 160, plaanis 100 → 62,5% "veidi_maas", puudujääk 60,
//   kasutamata 165 ≥ 60 → suuna 60 € (plaanitudKuus 100 → 160, kasutamata 165 → 105)
// Kontroll 2: Lissaboni reis 960 / 2 400, mai 2027 → vajalik 180, plaanis 3 × 60 = 180 → "graafikus", soovitust pole
// Kontroll 3: kasutamata 40 < puudujääk 60 → suuna 40 €; kasutamata 0 → kaarti pole
// Kasutamata raha ei kata puudujääki ja leidub doonor → R3 asemel R7 (vt r7). Peatatud eesmärgile R3 ei tule (kasutaja peatas ise)
function r3(eesmargid, kasutamata, tana) {
  const tulemus = [];
  eesmargid.forEach(eesmark => {
    if (!eesmark.tahtaeg || onPeatatud(eesmark, tana)) {
      return;
    }
    const kuid = kuidTahtajani(tana, eesmark.tahtaeg);
    const vajalik = vajalikSissemakse(eesmark.sihtsumma, eesmark.kogutud, kuid);
    const plaanitud = plaanitudKokku(eesmark, tana);
    const seis = staatus(plaanitud, vajalik);
    if (seis === "graafikus") {
      return;
    }
    const liikmeid = eesmark.liikmed.length > 0 ? eesmark.liikmed.length : 1;
    const osa = Math.ceil((vajalik - plaanitud) / liikmeid);
    if (kasutamata < osa) {
      const peatus = r7(eesmark, eesmargid, { kuid, vajalik, plaanitud, seis, kasutamata }, tana);
      if (peatus) {
        tulemus.push(peatus);
        return;
      }
    }
    const summa = Math.min(osa, Math.floor(Math.max(kasutamata, 0)));
    if (summa <= 0) {
      return;
    }
    tulemus.push({
      id: "r3-" + eesmark.id,
      reegel: "R3",
      eesmarkId: eesmark.id,
      vihjed: ["eesmark"],
      tekst: { voti: "soovitus.r3_tekst_" + seis, muutujad: { eesmark: eesmark.nimi, vajalik, plaanitud, kasutamata, summa } },
      pohjendus: { voti: "soovitus.r3_pohjendus", muutujad: { eesmark: eesmark.nimi, kogutud: eesmark.kogutud, sihtsumma: eesmark.sihtsumma,
        puudu: puudu(eesmark.sihtsumma, eesmark.kogutud), count: kuid, vajalik, plaanitud } },
      tegevused: [
        { tyyp: "kinnita", voti: "soovitus.suuna_kuus", muutujad: { summa } },
        { tyyp: "hiljem", voti: "soovitus.hiljem", peidaKuni: jargminePaev(tana) }
      ],
      muudatused: {
        eesmargid: [{ id: eesmark.id, plaanitudKuus: { praegu: eesmark.plaanitudKuus, uus: umarda(eesmark.plaanitudKuus + summa) } }],
        kasutamata: { praegu: kasutamata, uus: umarda(kasutamata - summa) }
      }
    });
  });
  return tulemus;
}

// R7 · Eesmärgi ajutine peatamine: R3 eesmärgile (saaja) ei jätku kasutamata rahast (olek = { kuid, vajalik, plaanitud, seis, kasutamata } R3-st).
// Doonor = teine eesmärk, mis on isiklik (ühiseid ei peatata automaatselt), plaanitudKuus > 0, pole peatatud ega saa ise ajutist lisa, ja on tähtajata või jääb pärast
// peatust graafikusse (vajalik ülejäänud kuudel ≤ plaanitud). Mitme korral tähtajata ees, siis suurim plaanitudKuus.
// Lisa = doonori kogu plaanitudKuus. Mahajäämus = puudu − kuid × plaanitud kokku; kuud N = ülesmurd(mahajäämus / lisa), 1–3.
// Saajal juba ajutine lisa või tähtaeg sel kuul / möödas → R7 pole (null), siis tavaline R3.
// Kontroll (demo: Toit 445, Puhvrifond 50 → kasutamata 20 < 60): diivan 1 560 / 3 000, 9 kuud, vajalik 160, plaanis 100;
//   doonor Puhvrifond (tähtajata), lisa 50, mahajäämus 1440 − 900 = 540, 540 / 50 = 10,8 → N = 3, kuni "2026-12-23";
//   diivan 100 → 150 € kuus (150 / 160 → ikka "veidi_maas"), Puhvrifond 50 → 0
// Kontroll 2: diivan plaanis 150, kasutamata 0, Puhvrifond 50 → mahajäämus 1440 − 1350 = 90, 90 / 50 = 1,8 → N = 2;
//   peatuse ajal 200 ≥ 160 "graafikus"
// Kontroll 3: Lissaboni reis (ühine) pole kunagi doonor; tähtajaga doonor 600 / 1 200, 12 kuud, plaanis 60: N = 3 → 600 / 9 = 66,67 > 60,
//   pole doonor; plaanis 70 → 66,67 ≤ 70, on doonor
function r7(saaja, eesmargid, olek, tana) {
  if (!(olek.kuid > 0) || ajutineLisa(saaja, tana) > 0) {
    return null;
  }
  const mahajaamus = umarda(puudu(saaja.sihtsumma, saaja.kogutud) - olek.kuid * olek.plaanitud);
  const sobivad = eesmargid
    .filter(d => d.id !== saaja.id && !onYhine(d) && !onPeatatud(d, tana) && ajutineLisa(d, tana) === 0 && d.plaanitudKuus > 0)
    .map(d => ({ doonor: d, kuud: Math.min(Math.max(Math.ceil(mahajaamus / d.plaanitudKuus), 1), 3) }))
    .filter(r => !r.doonor.tahtaeg ||
      vajalikSissemakse(r.doonor.sihtsumma, r.doonor.kogutud, kuidTahtajani(tana, r.doonor.tahtaeg) - r.kuud) <= r.doonor.plaanitudKuus)
    .sort((a, b) => (a.doonor.tahtaeg ? 1 : 0) - (b.doonor.tahtaeg ? 1 : 0) || b.doonor.plaanitudKuus - a.doonor.plaanitudKuus);
  if (sobivad.length === 0) {
    return null;
  }

  const { doonor, kuud } = sobivad[0];
  const summa = umarda(doonor.plaanitudKuus);
  const kuni = lisaKuid(tana, kuud);
  const praegu = kuinePlaan(saaja, tana);
  return {
    id: "r7-" + saaja.id,
    reegel: "R7",
    eesmarkId: saaja.id,
    vihjed: ["eesmark"],
    tekst: { voti: "soovitus.r7_tekst_" + olek.seis, muutujad: { eesmark: saaja.nimi, doonor: doonor.nimi, summa, count: kuud } },
    pohjendus: { voti: doonor.tahtaeg ? "soovitus.r7_pohjendus_tahtajaga" : "soovitus.r7_pohjendus",
      muutujad: { eesmark: saaja.nimi, vajalik: olek.vajalik, plaanitud: olek.plaanitud, kasutamata: Math.max(olek.kasutamata, 0), doonor: doonor.nimi, count: kuud } },
    tegevused: [
      { tyyp: "eelvaade", voti: "soovitus.peata_kuuks", muutujad: { count: kuud } },
      { tyyp: "hiljem", voti: "soovitus.hiljem", peidaKuni: jargminePaev(tana) }
    ],
    muudatused: {
      kuud,
      kuni,
      peata: { eesmarkId: doonor.id, nimi: doonor.nimi, tahtajata: !doonor.tahtaeg, kuus: { praegu: summa, uus: 0 } },
      saaja: { eesmarkId: saaja.id, nimi: saaja.nimi, kuus: { praegu, uus: umarda(praegu + summa) },
        staatus: { praegu: olek.seis, uus: staatus(umarda(olek.plaanitud + summa), olek.vajalik) }, lisa: { summa, kuni, doonor: doonor.id } }
    }
  };
}

// R4 · Lisatulu suunamata: iga suunamata tulu kohta üks soovitus. Kuhu:
// 1) tähtajaga eesmärk, mis on "veidi_maas" või "maas" (kõige rohkem maas olev, s.t väikseim plaanitud / vajalik);
// 2) muidu tähtajata eesmärk, mis pole täis (esimene); 3) muidu vaba raha.
// Kontroll: 180 € → Uus diivan (veidi maas): kogutud 1 560 → 1 740 (58%), puudu 1 260, 9 kuud, vajalik 160 → 140 € kuus
function r4(tehingud, eesmargid, tana) {
  return suunamataTulud(tehingud).map(tehing => {
    const summa = tehing.summa;
    const yldine = {
      id: "r4-" + tehing.id,
      reegel: "R4",
      tehingId: tehing.id,
      vihjed: ["tulud"],
      tegevused: [
        { tyyp: "kinnita", voti: "soovitus.suuna_soovitatud" },
        { tyyp: "vali_ise", voti: "soovitus.vali_ise", aadress: "/eelarve?vaade=tulud" }
      ]
    };

    // 1) Kõige rohkem graafikust maas olev tähtajaga eesmärk
    const maas = eesmargid
      .filter(eesmark => eesmark.tahtaeg && !onPeatatud(eesmark, tana) && puudu(eesmark.sihtsumma, eesmark.kogutud) > 0)
      .map(eesmark => {
        const kuid = kuidTahtajani(tana, eesmark.tahtaeg);
        const vajalik = vajalikSissemakse(eesmark.sihtsumma, eesmark.kogutud, kuid);
        return { eesmark, kuid, vajalik, osa: vajalik > 0 ? plaanitudKokku(eesmark, tana) / vajalik : 1 };
      })
      .filter(r => r.osa < 1)
      .sort((a, b) => a.osa - b.osa)[0];
    if (maas) {
      const e = maas.eesmark;
      const kogutud = umarda(e.kogutud + summa);
      const uus = vajalikSissemakse(e.sihtsumma, kogutud, maas.kuid);
      return {
        ...yldine,
        eesmarkId: e.id,
        tekst: { voti: "soovitus.r4_tekst", muutujad: { summa, eesmark: e.nimi, vana: maas.vajalik, uus } },
        pohjendus: { voti: "soovitus.r4_pohjendus", muutujad: { kogutud, sihtsumma: e.sihtsumma, protsent: Math.round(protsent(kogutud, e.sihtsumma)),
          puudu: puudu(e.sihtsumma, kogutud), count: maas.kuid } },
        muudatused: { suuna: { tehingId: tehing.id, summa, eesmarkId: e.id },
          eesmark: { id: e.id, kogutud: { praegu: e.kogutud, uus: kogutud }, vajalik: { praegu: maas.vajalik, uus } } }
      };
    }

    // 2) Tähtajata eesmärk, mis pole täis (näiteks Puhvrifond)
    const tahtajata = eesmargid.find(eesmark => !eesmark.tahtaeg && puudu(eesmark.sihtsumma, eesmark.kogutud) > 0);
    if (tahtajata) {
      const kogutud = umarda(tahtajata.kogutud + summa);
      return {
        ...yldine,
        eesmarkId: tahtajata.id,
        tekst: { voti: "soovitus.r4_tekst_tahtajata", muutujad: { summa, eesmark: tahtajata.nimi, vana: tahtajata.kogutud, uus: kogutud } },
        pohjendus: { voti: "soovitus.r4_pohjendus_tahtajata", muutujad: { eesmark: tahtajata.nimi, protsent: Math.round(protsent(kogutud, tahtajata.sihtsumma)),
          puudu: puudu(tahtajata.sihtsumma, kogutud) } },
        muudatused: { suuna: { tehingId: tehing.id, summa, eesmarkId: tahtajata.id },
          eesmark: { id: tahtajata.id, kogutud: { praegu: tahtajata.kogutud, uus: kogutud } } }
      };
    }

    // 3) Vaba raha
    return {
      ...yldine,
      eesmarkId: null,
      tekst: { voti: "soovitus.r4_tekst_vaba_raha", muutujad: { summa } },
      pohjendus: { voti: "soovitus.r4_pohjendus_vaba_raha", muutujad: {} },
      muudatused: { suuna: { tehingId: tehing.id, summa, eesmarkId: null } }
    };
  });
}

// R5 · Positiivne tagasiside: viimase 7 päeva keskmine kulu päevas < päevarütm (perioodis alles / päevi palgapäevani).
// Ainult teade, saab sulgeda (peidab järgmise päevani). Täiseurodeks ümardatud.
// Kontroll: 263 / 7 = 37,57 ≈ 38 € päevas; päevarütm 725 / 17 = 42,65 ≈ 43 €; 38 < 43 → kaart
function r5(tehingud, rytm, tana) {
  const keskmine = umarda(viimasedPaevad(tehingud, tana, 7).kokku / 7);
  if (!(keskmine < rytm)) {
    return [];
  }
  return [{
    id: "r5",
    reegel: "R5",
    vihjed: [],
    tekst: { voti: "soovitus.r5_tekst", muutujad: { keskmine: Math.round(keskmine), rytm: Math.round(rytm) } },
    pohjendus: null,
    tegevused: [{ tyyp: "sulge", voti: "yldine.sulge", peidaKuni: jargminePaev(tana) }],
    muudatused: null
  }];
}

// Kõik aktiivsed soovitused prioriteedi järjekorras: R1 → R2 → R3 (või selle asemel R7) → R4. Kui ükski R1–R4 pole nähtav:
// R6 (liiga vähe andmeid: perioodis alla 3 kulu või perioodi algusest möödunud alla 3 päeva), muidu R5.
// R1–R4 on faktid (limiit ületatud, eesmärk maas, tulu suunamata) ja tulevad ka uuel kasutajal; R6 asendab ainult R5 (päevarütm vajab andmeid).
// peidetud: { soovituse id: kuupäev, milleni see on peidetud } ("Hiljem", "Selge", sulgemine; loetakse localStorage'ist Provideris)
// Kontroll näidisandmetest (tana 2026-09-23): R1 Väljas söömine (→ Riided), R3 Uus diivan (60 €), R4 Lisatöö (→ Uus diivan) → 3 soovitust
// Kontroll: uus kasutaja (tehinguid pole) → [R6]; uus kasutaja, 1 kulu 60 € eelarves limiidiga 50 € → [R1] (ilma doonorita fakt)
export function soovitused(andmed, tana, peidetud = {}) {
  const { kasutaja, kategooriad, tehingud, eesmargid, tuluallikad, pysikulud } = andmed;
  const { algus, lopp } = periood(tana, kasutaja.palgapaev);

  // Ühised numbrid: kategooriate kulutatud, päevi palgapäevani, vaba raha, kasutamata raha ja päevarütm
  const read = kategooriad.map(kategooria => ({ ...kategooria, kulutatud: kulutatudKategoorias(tehingud, kategooria.id, algus, lopp) }));
  const paevi = paeviPalgapaevani(tana, kasutaja.palgapaev);
  const kuuVaba = vabaRaha(sissetulek(tuluallikad), pysikuludKokku(pysikulud));
  const kasutamata = kasutamataRaha(kuuVaba, kategooriad, eesmargid, tana);
  const alles = allesPerioodis(vabaRaha(sissetulek(tuluallikad) + lisatuluVabaRahas(tehingud, algus, lopp), pysikuludKokku(pysikulud)),
    kulutatudPerioodis(tehingud, algus, lopp));

  const nahtav = soovitus => !(peidetud[soovitus.id] && peidetud[soovitus.id] > tana);
  const pohilised = r1(read, tana, kasutamata, paevPerioodis(tana, kasutaja.palgapaev))
    .concat(r2(read, paevi, tana, kasutaja.palgapaev), r3(eesmargid, kasutamata, tana), r4(tehingud, eesmargid, tana))
    .filter(nahtav);
  if (pohilised.length > 0) {
    return pohilised;
  }

  // R6: liiga vähe andmeid (R5 asemel)
  const kulusid = tehingud.filter(tehing => tehing.tyyp === "kulu" && tehing.kuupaev >= algus && tehing.kuupaev <= lopp).length;
  if (kulusid < 3 || paevPerioodis(tana, kasutaja.palgapaev).paev <= 3) {
    return [{
      id: "r6", reegel: "R6", vihjed: [], tekst: { voti: "soovitus.vahe_andmeid", muutujad: {} }, pohjendus: null, tegevused: [], muudatused: null
    }];
  }
  return r5(tehingud, paevarytm(alles, paevi), tana).filter(nahtav);
}
