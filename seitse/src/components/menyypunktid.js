// menyypunktid.js – menüüpunktid ühes kohas, neid kasutavad TabRiba ja VeebiPais

// Aadress, tõlkevõti ja joonikooni nimi. Planeeri on mull. alamlehed = aadressid, kus see punkt on samuti aktiivne (Püsikulud on Ülevaate all)
export const menyypunktid = [
  { aadress: "/", nimi: "menyy.ylevaade", ikoon: "ylevaade", alamlehed: ["/pysikulud"] },
  { aadress: "/eelarve", nimi: "menyy.eelarve", ikoon: "eelarve", alamlehed: ["/tehingud", "/kategooriad"] },
  { aadress: "/planeeri", nimi: "menyy.planeeri", ikoon: "planeeri", mull: true },
  { aadress: "/eesmargid", nimi: "menyy.eesmargid", ikoon: "eesmargid" },
  { aadress: "/konto", nimi: "menyy.konto", ikoon: "konto" }
];

// Lehed, kus menüüd ei näidata (aadress algab nendega, nt /alustamine/2); kutse vaade on kutsutu vaade (disain 2m)
export const ilmaMenyyta = ["/sisselogimine", "/registreerimine", "/parool", "/alustamine", "/kutse"];

// Mobiili menüü (TabRiba) on peidus ka planeerija voos (küsimused, mõtleb, variant, kinnitatud; näha tulemuse, Planeerija seadete ja plaanide ajaloo juures)
// ja lisatulu suunamise, kande ning eesmärgi loomise kinnitusel (/eelarve/suunatud/15, /eesmargid/2/kantud, /eesmargid/2/loodud)
export function tabRibaPeidus(pathname) {
  if (ilmaMenyyta.some(aadress => pathname.startsWith(aadress)) || pathname.startsWith("/eelarve/suunatud/") || pathname.endsWith("/kantud") || pathname.endsWith("/loodud")) {
    return true;
  }
  return pathname.startsWith("/planeeri/") && !pathname.endsWith("/tulemus") && pathname !== "/planeeri/seaded" && pathname !== "/planeeri/plaanid";
}

// Kas menüüpunkt on aktiivne: NavLink ise (isActive) või mõni punkti alamleht
export function onAktiivne(punkt, isActive, pathname) {
  return isActive || (punkt.alamlehed || []).some(aadress => pathname.startsWith(aadress));
}
