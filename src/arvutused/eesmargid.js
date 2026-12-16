// eesmargid.js – eesmärkide arvutused (Reacti koodi pole)
import { umarda, lisaKuid } from "./yldine.js";

// Mitu veerandit sihtsummast on koos ja mis on järgmine vahepunkt
// Valem: veerandeid = täisosa(kogutud / sihtsumma * 4), 0–4; järgmine = sihtsumma * (veerandeid + 1) / 4
// Kontroll: sihtsumma 2400, kogutud 960 → 960 / 2400 * 4 = 1,6 → 1 veerand, järgmine 2400 * 2 / 4 = 1200
// Erijuhud: sihtsumma 0 või puudu → 0 veerandit, järgmist pole; täis eesmärk (4 veerandit) → järgmist pole
export function vahepunkt(sihtsumma, kogutud) {
  if (!(sihtsumma > 0)) {
    return { veerandeid: 0, jargmine: null };
  }

  const veerandeid = Math.min(Math.max(Math.floor((kogutud || 0) / sihtsumma * 4), 0), 4);
  const jargmine = veerandeid < 4 ? umarda(sihtsumma * (veerandeid + 1) / 4) : null;

  return { veerandeid, jargmine };
}

// Kalendrikuude vahe praegusest kuust tähtaja kuuni (päevi ei arvestata); tähtajata eesmärgil null
// Kontroll: "2026-09-23" → "2027-06-01" = 9, → "2027-05-01" = 8, tähtaeg null → null
export function kuidTahtajani(tana, tahtaeg) {
  if (!tahtaeg) {
    return null;
  }
  const [aasta, kuu] = tana.split("-").map(Number);
  const [tAasta, tKuu] = tahtaeg.split("-").map(Number);
  return (tAasta - aasta) * 12 + (tKuu - kuu);
}

// Kui palju peab kuus kõrvale panema, et tähtajaks jõuda: (sihtsumma − kogutud) / kuid
// Kontroll: diivan (3000 − 1560) / 9 = 160, Lissabon (2400 − 960) / 8 = 180
// Erijuhud: eesmärk täis → 0; tähtaeg sel kuul või möödas (kuid ≤ 0) → kogu puuduolev summa
export function vajalikSissemakse(sihtsumma, kogutud, kuid) {
  const puudu = Math.max((sihtsumma || 0) - (kogutud || 0), 0);
  if (!(kuid > 0)) {
    return umarda(puudu);
  }
  return umarda(puudu / kuid);
}

// Kas eesmärgi sissemaksed on praegu peatatud (R7): peatatudKuni on tänasest hilisem. Peatus lõpeb ise, kui see päev käes
// Kontroll: peatatudKuni "2026-12-23", tana "2026-09-23" → true; tana "2026-12-23" → false; peatatudKuni null → false
export function onPeatatud(eesmark, tana) {
  return Boolean(eesmark.peatatudKuni && eesmark.peatatudKuni > tana);
}

// Peatatud eesmärgilt ajutiselt juurde tulev kuine summa (R7): ajutineLisa = { summa, kuni, doonor } kehtib kuni kuupäevani
// Kontroll: { summa: 50, kuni: "2026-12-23" }, tana "2026-09-23" → 50; tana "2026-12-23" → 0; ajutineLisa null → 0
export function ajutineLisa(eesmark, tana) {
  const lisa = eesmark.ajutineLisa;
  return lisa && lisa.kuni > tana ? umarda(lisa.summa) : 0;
}

// Ajutiselt väiksem kuine sissemakse (R8 ost: eesmärk osaliselt ootel): ajutineVahendus = { summa, kuni } kehtib kuni kuupäevani
// Kontroll: { summa: 49, kuni: "2026-12-01" }, tana "2026-09-23" → 49; tana "2026-12-01" → 0; ajutineVahendus null → 0
export function ajutineVahendus(eesmark, tana) {
  const vahendus = eesmark.ajutineVahendus;
  return vahendus && vahendus.kuni > tana ? umarda(vahendus.summa) : 0;
}

// Kasutaja enda kuine sissemakse praegu: plaanitud (peatatud eesmärgil 0) + ajutine lisa − ajutine vähendus (mitte alla 0)
// Kontroll: diivan 100 → 100; diivan + lisa 50 → 150; Puhvrifond 50 peatatud → 0; Lissabon (Kertu osa) 60 → 60; Lissabon − 49 → 11
export function kuinePlaan(eesmark, tana) {
  const plaanitud = onPeatatud(eesmark, tana) ? 0 : (eesmark.plaanitudKuus || 0);
  return Math.max(umarda(plaanitud + ajutineLisa(eesmark, tana) - ajutineVahendus(eesmark, tana)), 0);
}

// Plaanitud kuine sissemakse kokku: ühisel eesmärgil iga liikme osa korda maksjate arv. Peatus peatab ainult kasutaja osa
// (isiklikul kogu summa, ühisel maksavad teised edasi). Ajutine lisa (R7) on ainult kasutaja raha, seda liikmete arvuga ei korrutata
// Kontroll: diivan (isiklik) 100 → 100, Lissabon 60 × 3 liiget → 180, Puhvrifond 0 → 0; diivan + lisa 50 → 150; Lissabon + lisa 50 → 230;
//   diivan peatatud → 0; Lissabon peatatud → 60 × 2 = 120; Lissabon vähendus 49 → 180 − 49 = 131
export function plaanitudKokku(eesmark, tana) {
  const liikmeid = (eesmark.liikmed || []).length;
  const maksjaid = (liikmeid > 0 ? liikmeid : 1) - (onPeatatud(eesmark, tana) ? 1 : 0);
  return Math.max(umarda((eesmark.plaanitudKuus || 0) * maksjaid + ajutineLisa(eesmark, tana) - ajutineVahendus(eesmark, tana)), 0);
}

// Eesmärgi staatus tänase päeva järgi (ühendab kuidTahtajani, vajalikSissemakse, plaanitudKokku ja staatus); peatatud eesmärgil "peatatud"
// Kontroll näidisandmetest (tana 2026-09-23): diivan → "veidi_maas", Lissabon → "graafikus", Puhvrifond (tähtajata) → null;
//   Puhvrifond peatatudKuni "2026-12-23" → "peatatud"
export function eesmargiStaatus(eesmark, tana) {
  if (onPeatatud(eesmark, tana)) {
    return "peatatud";
  }
  if (!eesmark.tahtaeg) {
    return null;
  }
  const kuid = kuidTahtajani(tana, eesmark.tahtaeg);
  return staatus(plaanitudKokku(eesmark, tana), vajalikSissemakse(eesmark.sihtsumma, eesmark.kogutud, kuid));
}

// Eesmärgi staatus: plaanitud ≥ 100% vajalikust "graafikus", 50–99% "veidi_maas", alla 50% "maas" (PlaneerijaReeglid.md R3)
// Kontroll: diivan 100 / 160 = 62,5% → "veidi_maas", Lissabon 180 / 180 → "graafikus", 40 / 160 → "maas"
// Erijuht: vajalik 0 (eesmärk täis) → "graafikus"
export function staatus(plaanitud, vajalik) {
  if (!(vajalik > 0)) {
    return "graafikus";
  }
  const osa = (plaanitud || 0) / vajalik;
  if (osa >= 1) {
    return "graafikus";
  }
  if (osa >= .5) {
    return "veidi_maas";
  }
  return "maas";
}

// Kui palju on sihtsummast veel puudu (mitte kunagi alla 0)
// Kontroll: diivan 3000 − 1560 = 1440, Lissabon 2400 − 960 = 1440, täis eesmärk (3000 / 3000) → 0
export function puudu(sihtsumma, kogutud) {
  return umarda(Math.max((sihtsumma || 0) - (kogutud || 0), 0));
}

// Ühe liikme osa kuisest sissemaksest: vajalik / liikmete arv; isiklikul eesmärgil (0 liiget) kogu vajalik
// Kontroll: Lissabon 180 / 3 = 60, diivan 160 / 0 liiget → 160
export function liikmeOsa(vajalik, liikmeid) {
  if (!(liikmeid > 0)) {
    return umarda(vajalik || 0);
  }
  return umarda((vajalik || 0) / liikmeid);
}

// Soovitatud kanne: ühisel eesmärgil kasutaja osa, isiklikul vajalik sissemakse, tähtajata eesmärgil plaanitud summa.
// Ümardub ÜLES täiseurole (eesmärk peab täituma), aga mitte üle puuduoleva summa
// Kontroll (tana 2026-09-23): Lissabon (2400 − 960) / 8 / 3 = 60, diivan (3000 − 1560) / 9 = 160, Puhvrifond 0
// Kontroll: puudu 280, 3 kuud → 93,33 → 94; puudu 50, tähtaeg sel kuul → 50
export function soovitatudKanne(eesmark, tana) {
  const puuduSumma = puudu(eesmark.sihtsumma, eesmark.kogutud);
  if (!eesmark.tahtaeg) {
    return Math.min(Math.ceil(umarda(eesmark.plaanitudKuus || 0)), puuduSumma);
  }
  const vajalik = vajalikSissemakse(eesmark.sihtsumma, eesmark.kogutud, kuidTahtajani(tana, eesmark.tahtaeg));
  return Math.min(Math.ceil(liikmeOsa(vajalik, eesmark.liikmed.length)), puuduSumma);
}

// Kanded olemasolevale kogutud summale, kui eesmärgil kandeid veel pole (enne kannete nimekirja salvestatud andmed):
// iga liikme panus (isiklikul kogu kogutud summa kasutajalt) jagatakse 6 viimase kuu peale täiseurodes, ülejääk viimasesse.
// Kanded on vanem ees, id järjekorras; kannete summa = kogutud
// Kontroll: diivan 1560, tana "2026-09-23" → 6 × 260 (23.03–23.08); Puhvrifond 800 → 133 × 5 + 135; kogutud 0 → []
export function jaotaKanneteks(eesmark, tana, kandja) {
  const kuid = 6;
  const panused = eesmark.liikmed.length > 0 ? eesmark.liikmed : [{ nimi: kandja, panus: eesmark.kogutud }];
  const kanded = [];
  panused.forEach(liige => {
    const osa = Math.floor((liige.panus || 0) / kuid);
    for (let i = 0; i < kuid; i++) {
      const summa = i < kuid - 1 ? osa : umarda((liige.panus || 0) - osa * (kuid - 1));
      if (summa > 0) {
        kanded.push({ kuupaev: lisaKuid(tana, i - kuid), summa, liige: liige.nimi });
      }
    }
  });
  return kanded
    .sort((a, b) => a.kuupaev < b.kuupaev ? -1 : 1)
    .map((kanne, i) => ({ id: i + 1, ...kanne }));
}

// Kannete nimekiri pärast kannet: uus kanne { id, kuupaev, summa, liige } lõppu (väljakandel summa miinusega).
// Kui viimane kanne on täpselt vastupidine (sama summa miinusega, "Võta tagasi"), kustutatakse see uue lisamise asemel.
// Kannete summa on alati võrdne kogutud summaga
// Kontroll: [] + 60 (Kertu, "2026-09-23") → [{ id: 1, kuupaev: "2026-09-23", summa: 60, liige: "Kertu" }]; selle järel −60 → []
export function uuedKanded(kanded, summa, liige, tana) {
  const vanad = kanded || [];
  const viimane = vanad[vanad.length - 1];
  if (viimane && viimane.summa === -summa) {
    return vanad.slice(0, -1);
  }
  const id = Math.max(0, ...vanad.map(kanne => kanne.id)) + 1;
  return vanad.concat({ id, kuupaev: tana, summa, liige });
}

// Eesmärk pärast kannet: kogutud suureneb, ühisel eesmärgil suureneb ka kandja panus. Negatiivne summa võtab kande tagasi
// Kontroll: Lissabon 960 + 60 = 1020 → protsent(1020, 2400) = 42,5 ≈ 43%, Kertu panus 420 + 60 = 480
export function parastKannet(eesmark, summa, kandja) {
  return {
    ...eesmark,
    kogutud: umarda((eesmark.kogutud || 0) + summa),
    liikmed: eesmark.liikmed.map(liige => liige.nimi === kandja ? { ...liige, panus: umarda(liige.panus + summa) } : liige)
  };
}

// Soovituslik kuine sissemakse uue või muudetud eesmärgi jaoks: puuduolev summa / kuid tähtajani, ÜLES täiseuroni
// (eesmärk täitub kindlasti, nagu planeerijas); ühisel eesmärgil ka summa inimese kohta (samuti üles).
// Tähtajata, täis või möödunud tähtajaga eesmärgil kuus 0
// Kontroll: sihtsumma 2000, kogutud 0, tähtaeg "2027-06-30", tana "2026-09-23" → 9 kuud, 2000 / 9 = 222,2 → 223 € kuus,
//   3 liiget → 223 / 3 = 74,3 → 75 € inimese kohta
// Kontroll: Lissabon 2400 − 960 = 1440, mai 2027 → 8 kuud, 180 € kuus, 3 liiget → 60; tähtaeg null → { kuid: null, kuus: 0 }
export function soovituslikSissemakse(sihtsumma, kogutud, tahtaeg, tana, liikmeid) {
  const puuduSumma = puudu(sihtsumma, kogutud);
  const kuid = kuidTahtajani(tana, tahtaeg);
  if (!(kuid > 0) || !(puuduSumma > 0)) {
    return { kuid, puudu: puuduSumma, kuus: 0, inimeseKohta: 0 };
  }
  const kuus = Math.ceil(umarda(puuduSumma / kuid));
  return { kuid, puudu: puuduSumma, kuus, inimeseKohta: Math.ceil(umarda(kuus / Math.max(liikmeid || 1, 1))) };
}

// Uue eesmärgi vaikevärv: järjekorras esimene identiteedivärv, mida ükski eesmärk veel ei kasuta;
// kui kõik on kasutusel, siis järjekorras järgmine (eesmärkide arv jagatuna 7-ga, jääk). Kasutaja võib värvi vabalt muuta
// Kontroll: näidisandmed (eukalypt, roosa, mauve) → "sinine", eesmärke pole → "eukalypt", 7 eesmärki kõigi värvidega → "eukalypt", 8 → "roosa"
export function vabaVarv(eesmargid) {
  const varvid = ["eukalypt", "roosa", "mauve", "sinine", "lilla", "roheline", "kollane"];
  const vaba = varvid.find(varv => !eesmargid.some(eesmark => eesmark.varv === varv));
  return vaba || varvid[eesmargid.length % varvid.length];
}

// Kui palju saab kasutaja eesmärgilt välja võtta: kogu kogutud summa. Ühisel eesmärgil kõigi liikmete nõusolekul
// (taotlus), sest tihti ostab üks liige ühised asjad (piletid, majutus) ja majandab kogu rahaga
// Kontroll: diivan (isiklik, kogutud 1560) → 1560; Lissabon (kogutud 960, Kertu panus 420) → 960; Lissabon, nimi mida liikmetes pole → 0
export function maxValjakanne(eesmark, kandja) {
  if (eesmark.liikmed.length > 0 && !eesmark.liikmed.some(l => l.nimi === kandja)) {
    return 0;
  }
  return umarda(eesmark.kogutud || 0);
}

// Kas väljakanne vajab teiste liikmete nõusolekut: ainult siis, kui ühisel eesmärgil on peale kasutaja veel liikmeid
// Kontroll: diivan (0 liiget) → false, ühine ainult kasutajaga (1 liige) → false, Lissabon (3 liiget) → true
export function vajabNousolekut(eesmark) {
  return eesmark.liikmed.length > 1;
}

// Eesmärk pärast väljakannet: kogutud väheneb. Ühisel väheneb kõigepealt kasutaja panus; mis sellest üle jääb, võetakse teiste
// panustest nende panuse suhtes (viimane saab sendid, mis ümardamisest üle jäävad), nii et panused kokku = kogutud
// Kontroll: Lissabon 960 (Kertu 420, Sandra 320, Jaan 220), väljakanne 420 → 540, Kertu 0, teised samad
// Kontroll: väljakanne 690 → Kertu 0, ülejäänud 270 teiste 540-st (50%): Sandra 160, Jaan 110 → kokku 270 = 960 − 690
// Kontroll: väljakanne 960 → kõigi panus 0; diivan (isiklik) 1560 − 560 = 1000
export function parastValjakannet(eesmark, summa, kandja) {
  const minu = eesmark.liikmed.find(liige => liige.nimi === kandja);
  const omast = minu ? Math.min(summa, minu.panus) : 0;
  const teised = eesmark.liikmed.filter(liige => liige.nimi !== kandja);
  const teisteKokku = teised.reduce((kokku, liige) => kokku + liige.panus, 0);
  let jaanud = umarda(summa - omast);
  const liikmed = eesmark.liikmed.map(liige => {
    if (liige.nimi === kandja) {
      return { ...liige, panus: umarda(liige.panus - omast) };
    }
    const viimane = liige === teised[teised.length - 1];
    const maha = viimane ? jaanud : (teisteKokku > 0 ? umarda((summa - omast) * liige.panus / teisteKokku) : 0);
    jaanud = umarda(jaanud - maha);
    return { ...liige, panus: umarda(liige.panus - maha) };
  });
  return { ...eesmark, kogutud: umarda((eesmark.kogutud || 0) - summa), liikmed };
}

// Kas eesmärk on ühine: peale kasutaja on vähemalt üks liitunud liige (liikmed = liitunud, kasutaja ise on esimene).
// Ainult kutsutud (eesmark.kutsutud, pole liitunud) ei tee eesmärki ühiseks
// Kontroll: Lissabon (Kertu, Sandra, Jaan) → true; diivan (0 liiget) → false; ainult Kertu liikmeks → false; isiklik 2 kutsutuga → false
export function onYhine(eesmark) {
  return eesmark.liikmed.length > 1;
}

// Kutse (disain 2m): kutsutu osa puuduolevast summast ja kuine panus. Liikmed pärast liitumist = praegused liikmed ilma kutsututa + kutsutu;
// isiklikul eesmärgil (liikmeid pole) on teine liige kutsuja ise.
// Tähtajaga eesmärgil kuus = osa / kuid tähtajani (üles täiseuroni), tähtajata eesmärgil plaanitud summa liikme kohta
// Kontroll (tana 2026-09-23): Lissabon, kutsutu "Sandra" → teised Kertu, Jaan; 3 liiget, puudu 1440 / 3 = 480, mai 2027 → 8 kuud, 480 / 8 = 60 € kuus
// Kontroll: Lissabon, kutsutu null (uus inimene) → teised Kertu, Sandra, Jaan; 4 liiget, 1440 / 4 = 360, 360 / 8 = 45 € kuus
// Kontroll: diivan (isiklik), kutsuja "Kertu" → teised Kertu; 2 liiget, 1440 / 2 = 720, juuni 2027 → 9 kuud, 720 / 9 = 80 € kuus
export function kutseOsa(eesmark, tana, kutsutu, kutsuja) {
  let teised = eesmark.liikmed.filter(liige => liige.nimi !== kutsutu).map(liige => liige.nimi);
  if (teised.length === 0) {
    teised = [kutsuja];
  }
  const osa = umarda(puudu(eesmark.sihtsumma, eesmark.kogutud) / (teised.length + 1));
  const kuid = kuidTahtajani(tana, eesmark.tahtaeg);
  let kuus = umarda(eesmark.plaanitudKuus || 0);
  if (kuid !== null) {
    kuus = kuid > 0 ? Math.ceil(umarda(osa / kuid)) : osa;
  }
  return { teised, osa, kuus };
}

// Kutse panuse muutmine nuppudega − ja +: samm 10 €, vähemalt 10 €, kõige rohkem kogu osa
// Kontroll: 60 + 10 = 70, 60 − 10 = 50, 10 − 10 → 10, osa 480: 475 + 10 → 480
export function muudetudPanus(panus, muutus, osa) {
  return Math.min(Math.max(panus + muutus, 10), Math.max(osa, 10));
}
