// menyypunktid.jsx – menüüpunktid ühes kohas, neid kasutavad TabRiba ja VeebiPais

// Aadress, tõlkevõti ja joonikooni sisu (24×24). Planeeri on mull
export const menyypunktid = [
  {
    aadress: "/",
    nimi: "menyy.ylevaade",
    ikoon: <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
  },
  {
    aadress: "/eelarve",
    nimi: "menyy.eelarve",
    ikoon: <path d="M21 12A9 9 0 1 1 12 3v9z" />
  },
  {
    aadress: "/planeeri",
    nimi: "menyy.planeeri",
    mull: true,
    ikoon: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5z" /></>
  },
  {
    aadress: "/eesmargid",
    nimi: "menyy.eesmargid",
    ikoon: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>
  },
  {
    aadress: "/konto",
    nimi: "menyy.konto",
    ikoon: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></>
  }
];

// Lehed, kus menüüd ei näidata
export const ilmaMenyyta = ["/sisselogimine", "/alustamine"];
