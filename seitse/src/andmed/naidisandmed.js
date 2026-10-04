// naidisandmed.js – Kertu näidisandmed (periood 10.09–09.10.2026, disainis on täna 23.09)

// Tänane kuupäev, et kõik numbrid klapiksid disainiga
const tana = "2026-09-23";

// Kasutaja (alustatud: onboarding on tehtud)
const kasutaja = {
  nimi: "Kertu Tammepuu",
  epost: "kertutammepuu@naide.ee",
  telefon: "+372 5234 5678",
  palgapaev: 10,
  varv: "roosa",
  pilt: "kertu.jpg",
  banner: "ulevaade-banner.jpg",
  alustatud: true
};

// Kategooriad ja limiidid (kokku 940 €), Toit on kaitstud
const kategooriad = [
  { id: "toit", nimi: "Toit", ikoon: "toit", limiit: 350, kaitstud: true },
  { id: "valjas_soomine", nimi: "Väljas söömine", ikoon: "valjas_soomine", limiit: 150, kaitstud: false },
  { id: "transport", nimi: "Transport", ikoon: "transport", limiit: 120, kaitstud: false },
  { id: "meelelahutus", nimi: "Meelelahutus", ikoon: "meelelahutus", limiit: 120, kaitstud: false },
  { id: "riided", nimi: "Riided", ikoon: "riided", limiit: 100, kaitstud: false },
  { id: "muu", nimi: "Muu", ikoon: "muu", limiit: 100, kaitstud: false }
];

// Püsikulud (kokku 835 €)
const pysikulud = [
  { id: 1, nimi: "Üür", ikoon: "yyr", summa: 650, maksepaev: 1 },
  { id: 2, nimi: "Kommunaalid", ikoon: "kommunaalid", summa: 120, maksepaev: 15 },
  { id: 3, nimi: "Telefon ja internet", ikoon: "telefon", summa: 35, maksepaev: 20 },
  { id: 4, nimi: "Tellimused", ikoon: "tellimused", summa: 30, maksepaev: 5 }
];

// Tuluallikad
const tuluallikad = [
  { id: 1, nimi: "Palk", tyyp: "pysiv", summa: 2100, sagedus: "kuu", paev: 10, konto: "palgakonto", arvestaEtte: true },
  { id: 2, nimi: "Lisatöö", tyyp: "ebaregulaarne", summa: 180, sagedus: "yhekordne", paev: null, kuupaev: "2026-09-18", konto: "palgakonto", arvestaEtte: false },
  { id: 3, nimi: "Tulumaksu tagastus", tyyp: "ebaregulaarne", summa: null, sagedus: "aasta", paev: null, kuu: 4, konto: "palgakonto", arvestaEtte: false }
];

// Kontod (kokku 3 940 €)
const kontod = [
  { id: "palgakonto", nimi: "Palgakonto", pank: "Swedbank", numbrid: "4521", pohikonto: true, jaak: 1480, varv: "eukalypt" },
  { id: "sularaha", nimi: "Sularaha", pank: null, numbrid: null, pohikonto: false, jaak: 60, varv: "roosa" },
  { id: "saastukonto", nimi: "Säästukonto", pank: "SEB", numbrid: "7730", pohikonto: false, jaak: 2400, varv: "mauve" }
];

// Pangakaardid, mõlemad seotud Palgakontoga
const kaardid = [
  { id: 1, tyyp: "deebet", numbrid: "8812", konto: "palgakonto", limiit: null },
  { id: 2, tyyp: "krediit", numbrid: "3390", konto: "palgakonto", limiit: 1000 }
];

// Eesmärgid, plaanitud sissemaksed kokku 160 € (100 + Kertu osa 60 + 0); kannete summa = kogutud (Lissabonil liikmete panuste järgi)
const eesmargid = [
  { id: 1, nimi: "Uus diivan", ikoon: "home", varv: "roosa", pilt: null, sihtsumma: 3000, kogutud: 1560,
    tahtaeg: "2027-06-01", plaanitudKuus: 100, liikmed: [],
    kanded: [
      { id: 1, kuupaev: "2026-04-10", summa: 260, liige: "Kertu" }, { id: 2, kuupaev: "2026-05-10", summa: 260, liige: "Kertu" },
      { id: 3, kuupaev: "2026-06-10", summa: 260, liige: "Kertu" }, { id: 4, kuupaev: "2026-07-10", summa: 260, liige: "Kertu" },
      { id: 5, kuupaev: "2026-08-10", summa: 260, liige: "Kertu" }, { id: 6, kuupaev: "2026-09-10", summa: 260, liige: "Kertu" }
    ] },
  { id: 2, nimi: "Lissaboni reis", ikoon: "fly", varv: "eukalypt", pilt: "lissabon.jpg", sihtsumma: 2400, kogutud: 960,
    tahtaeg: "2027-05-01", plaanitudKuus: 60,
    liikmed: [{ nimi: "Kertu", varv: "roosa", panus: 420 }, { nimi: "Sandra", varv: "mauve", panus: 320 }, { nimi: "Jaan", varv: "eukalypt", panus: 220 }],
    kanded: [
      { id: 1, kuupaev: "2026-03-10", summa: 60, liige: "Kertu" }, { id: 2, kuupaev: "2026-03-12", summa: 80, liige: "Sandra" },
      { id: 3, kuupaev: "2026-03-15", summa: 60, liige: "Jaan" }, { id: 4, kuupaev: "2026-04-10", summa: 60, liige: "Kertu" },
      { id: 5, kuupaev: "2026-05-10", summa: 60, liige: "Kertu" }, { id: 6, kuupaev: "2026-05-12", summa: 80, liige: "Sandra" },
      { id: 7, kuupaev: "2026-05-15", summa: 60, liige: "Jaan" }, { id: 8, kuupaev: "2026-06-10", summa: 60, liige: "Kertu" },
      { id: 9, kuupaev: "2026-07-10", summa: 60, liige: "Kertu" }, { id: 10, kuupaev: "2026-07-12", summa: 80, liige: "Sandra" },
      { id: 11, kuupaev: "2026-07-15", summa: 50, liige: "Jaan" }, { id: 12, kuupaev: "2026-08-10", summa: 60, liige: "Kertu" },
      { id: 13, kuupaev: "2026-09-10", summa: 60, liige: "Kertu" }, { id: 14, kuupaev: "2026-09-12", summa: 80, liige: "Sandra" },
      { id: 15, kuupaev: "2026-09-15", summa: 50, liige: "Jaan" }
    ] },
  { id: 3, nimi: "Puhvrifond", ikoon: "cover", varv: "mauve", pilt: null, sihtsumma: 2000, kogutud: 800,
    tahtaeg: null, plaanitudKuus: 0, liikmed: [],
    kanded: [
      { id: 1, kuupaev: "2026-04-20", summa: 133, liige: "Kertu" }, { id: 2, kuupaev: "2026-05-20", summa: 133, liige: "Kertu" },
      { id: 3, kuupaev: "2026-06-20", summa: 133, liige: "Kertu" }, { id: 4, kuupaev: "2026-07-20", summa: 133, liige: "Kertu" },
      { id: 5, kuupaev: "2026-08-20", summa: 133, liige: "Kertu" }, { id: 6, kuupaev: "2026-09-20", summa: 135, liige: "Kertu" }
    ] }
];

// Tehingud perioodis: kulud kokku 540 €, viimased 7 päeva (17.–23.09) kokku 263 €
const tehingud = [
  { id: 1, summa: 2100, tyyp: "tulu", kategooria: null, tuluallikas: 1, konto: "palgakonto", kuupaev: "2026-09-10", marge: "Palk" },
  { id: 2, summa: 45.2, tyyp: "kulu", kategooria: "toit", konto: "palgakonto", kuupaev: "2026-09-10", marge: "Selver" },
  { id: 3, summa: 12.5, tyyp: "kulu", kategooria: "valjas_soomine", konto: "palgakonto", kuupaev: "2026-09-10", marge: "Lõunasöök" },
  { id: 4, summa: 30, tyyp: "kulu", kategooria: "transport", konto: "palgakonto", kuupaev: "2026-09-11", marge: "Bussikaart" },
  { id: 5, summa: 24.8, tyyp: "kulu", kategooria: "valjas_soomine", konto: "palgakonto", kuupaev: "2026-09-12", marge: "Burgerid" },
  { id: 6, summa: 23, tyyp: "kulu", kategooria: "meelelahutus", konto: "palgakonto", kuupaev: "2026-09-12", marge: "Kontserdipilet" },
  { id: 7, summa: 28.9, tyyp: "kulu", kategooria: "toit", konto: "palgakonto", kuupaev: "2026-09-13", marge: "Rimi" },
  { id: 8, summa: 22.1, tyyp: "kulu", kategooria: "valjas_soomine", konto: "palgakonto", kuupaev: "2026-09-13", marge: "Brunch" },
  { id: 9, summa: 31, tyyp: "kulu", kategooria: "valjas_soomine", konto: "palgakonto", kuupaev: "2026-09-14", marge: "Õhtusöök sõpradega" },
  { id: 10, summa: 20, tyyp: "kulu", kategooria: "transport", konto: "palgakonto", kuupaev: "2026-09-14", marge: "Bolt" },
  { id: 11, summa: 19.5, tyyp: "kulu", kategooria: "toit", konto: "palgakonto", kuupaev: "2026-09-15", marge: "Prisma" },
  { id: 12, summa: 20, tyyp: "kulu", kategooria: "muu", konto: "palgakonto", kuupaev: "2026-09-15", marge: "Kingitus" },
  { id: 13, summa: 19, tyyp: "kulu", kategooria: "toit", konto: "palgakonto", kuupaev: "2026-09-17", marge: "Rimi" },
  { id: 14, summa: 15, tyyp: "kulu", kategooria: "muu", konto: "palgakonto", kuupaev: "2026-09-17", marge: "Apteek" },
  { id: 15, summa: 180, tyyp: "tulu", kategooria: null, tuluallikas: 2, konto: "palgakonto", kuupaev: "2026-09-18", marge: "Lisatöö", suunatud: false },
  { id: 16, summa: 15, tyyp: "kulu", kategooria: "transport", konto: "palgakonto", kuupaev: "2026-09-18", marge: "Rongipilet" },
  { id: 17, summa: 40, tyyp: "kulu", kategooria: "toit", konto: "palgakonto", kuupaev: "2026-09-18", marge: "Prisma" },
  { id: 18, summa: 42, tyyp: "kulu", kategooria: "valjas_soomine", konto: "palgakonto", kuupaev: "2026-09-19", marge: "Sushi sõbrannadega" },
  { id: 19, summa: 25, tyyp: "kulu", kategooria: "toit", konto: "palgakonto", kuupaev: "2026-09-19", marge: "Selver" },
  { id: 20, summa: 17, tyyp: "kulu", kategooria: "meelelahutus", konto: "palgakonto", kuupaev: "2026-09-20", marge: "Kino" },
  { id: 21, summa: 38.9, tyyp: "kulu", kategooria: "valjas_soomine", konto: "palgakonto", kuupaev: "2026-09-21", marge: "Perega pitsat" },
  { id: 22, summa: 2.1, tyyp: "kulu", kategooria: "toit", konto: "sularaha", kuupaev: "2026-09-21", marge: "Pagariäri" },
  { id: 23, summa: 22, tyyp: "kulu", kategooria: "toit", konto: "palgakonto", kuupaev: "2026-09-22", marge: "Rimi" },
  { id: 24, summa: 14.5, tyyp: "kulu", kategooria: "valjas_soomine", konto: "palgakonto", kuupaev: "2026-09-23", marge: "Lõunasöök" },
  { id: 25, summa: 4.2, tyyp: "kulu", kategooria: "valjas_soomine", konto: "sularaha", kuupaev: "2026-09-23", marge: "Kohv kaasa" },
  { id: 26, summa: 8.3, tyyp: "kulu", kategooria: "toit", konto: "palgakonto", kuupaev: "2026-09-23", marge: "Selver" },
  // Varasemate kuude tulud ("Viimased 6 kuud"): apr 2410, mai 2100, juuni 2250, juuli 2100, aug 2160
  { id: 27, summa: 2100, tyyp: "tulu", kategooria: null, tuluallikas: 1, konto: "palgakonto", kuupaev: "2026-04-10", marge: "Palk" },
  { id: 28, summa: 310, tyyp: "tulu", kategooria: null, tuluallikas: 3, konto: "palgakonto", kuupaev: "2026-04-22", marge: "Tulumaksu tagastus" },
  { id: 29, summa: 2100, tyyp: "tulu", kategooria: null, tuluallikas: 1, konto: "palgakonto", kuupaev: "2026-05-10", marge: "Palk" },
  { id: 30, summa: 2100, tyyp: "tulu", kategooria: null, tuluallikas: 1, konto: "palgakonto", kuupaev: "2026-06-10", marge: "Palk" },
  { id: 31, summa: 150, tyyp: "tulu", kategooria: null, tuluallikas: 2, konto: "palgakonto", kuupaev: "2026-06-17", marge: "Lisatöö" },
  { id: 32, summa: 2100, tyyp: "tulu", kategooria: null, tuluallikas: 1, konto: "palgakonto", kuupaev: "2026-07-10", marge: "Palk" },
  { id: 33, summa: 2100, tyyp: "tulu", kategooria: null, tuluallikas: 1, konto: "palgakonto", kuupaev: "2026-08-10", marge: "Palk" },
  { id: 34, summa: 60, tyyp: "tulu", kategooria: null, tuluallikas: 2, konto: "palgakonto", kuupaev: "2026-08-26", marge: "Lisatöö" }
];

// Kontaktid äpis (kutsumine, disain 2w); backendiga tulevad päris kontaktid
const kontaktid = [
  { nimi: "Sandra Kask", telefon: "+372 5123 4567", varv: "mauve" },
  { nimi: "Jaan Tamm", telefon: "+372 5234 5678", varv: "eukalypt" },
  { nimi: "Liis Mets", telefon: "+372 5345 6789", varv: "roosa" },
  { nimi: "Marko Saar", telefon: "+372 5456 7890", varv: "sinine" }
];

// Näidiskutse (disain 2m, Sandra vaade): Kertu kutsub Sandrat Lissaboni reisile, aadress /kutse/lissabon.
// Teiste ühiste eesmärkide kutse kood on eesmärgi id (/kutse/4), siis on kutsutu uus inimene
const kutsed = [
  { kood: "lissabon", eesmark: 2, kutsutu: "Sandra" }
];

const naidisandmed = { tana, kasutaja, kategooriad, pysikulud, tuluallikad, kontod, kaardid, eesmargid, tehingud, kontaktid, kutsed };

export default naidisandmed
