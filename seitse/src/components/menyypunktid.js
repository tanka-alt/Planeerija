// menyypunktid.js – menüüpunktid ühes kohas, neid kasutavad TabRiba ja VeebiPais

// Aadress, tõlkevõti ja joonikooni nimi. Planeeri on mull
export const menyypunktid = [
  { aadress: "/", nimi: "menyy.ylevaade", ikoon: "ylevaade" },
  { aadress: "/eelarve", nimi: "menyy.eelarve", ikoon: "eelarve" },
  { aadress: "/planeeri", nimi: "menyy.planeeri", ikoon: "planeeri", mull: true },
  { aadress: "/eesmargid", nimi: "menyy.eesmargid", ikoon: "eesmargid" },
  { aadress: "/konto", nimi: "menyy.konto", ikoon: "konto" }
];

// Lehed, kus menüüd ei näidata (aadress algab nendega, nt /alustamine/2); kutse vaade on kutsutu vaade (disain 2m)
export const ilmaMenyyta = ["/sisselogimine", "/registreerimine", "/alustamine", "/kutse"];

// Mobiili menüü (TabRiba) on peidus ka planeerija voos (küsimused, mõtleb, variant, kinnitatud; näha ainult tulemuse juures)
// ja lisatulu suunamise kinnitusel (/eelarve/suunatud/15)
export function tabRibaPeidus(pathname) {
  if (ilmaMenyyta.some(aadress => pathname.startsWith(aadress)) || pathname.startsWith("/eelarve/suunatud/")) {
    return true;
  }
  return pathname.startsWith("/planeeri/") && !pathname.endsWith("/tulemus");
}
