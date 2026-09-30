// menyypunktid.js – menüüpunktid ühes kohas, neid kasutavad TabRiba ja VeebiPais

// Aadress, tõlkevõti ja joonikooni nimi. Planeeri on mull
export const menyypunktid = [
  { aadress: "/", nimi: "menyy.ylevaade", ikoon: "ylevaade" },
  { aadress: "/eelarve", nimi: "menyy.eelarve", ikoon: "eelarve" },
  { aadress: "/planeeri", nimi: "menyy.planeeri", ikoon: "planeeri", mull: true },
  { aadress: "/eesmargid", nimi: "menyy.eesmargid", ikoon: "eesmargid" },
  { aadress: "/konto", nimi: "menyy.konto", ikoon: "konto" }
];

// Lehed, kus menüüd ei näidata (aadress algab nendega, nt /alustamine/2)
export const ilmaMenyyta = ["/sisselogimine", "/registreerimine", "/alustamine"];
