// andmed.js – kulude ja tulude lugemine mockAPI-st ning teisendus äpi tehinguteks (aadressid failis seaded.js)
import { API_AADRESS } from "../seaded";
import { periood } from "../arvutused/eelarve";

// Üks GET päring: vastus peab olema korras (response.ok), muidu viga; 5 sekundi pärast katkestatakse (AbortController),
// et leht ei jääks rippuma
async function lae(tee) {
  const katkestaja = new AbortController();
  const taimer = setTimeout(() => katkestaja.abort(), 5000);
  try {
    const vastus = await fetch(API_AADRESS + tee, { signal: katkestaja.signal });
    if (!vastus.ok) {
      throw new Error("API viga " + vastus.status + " (" + tee + ")");
    }
    return await vastus.json();
  } finally {
    clearTimeout(taimer);
  }
}

// Kulud: [{ id, summa, kategooria, kirjeldus, kuupaev }]
export async function laeKulud() {
  return await lae("/kulud");
}

// Tulud: [{ id, summa, allikas, kuupaev }]
export async function laeTulud() {
  return await lae("/tulud");
}

// API kirjed → äpi tehingud (CLAUDE.md "Andmete kuju"). andmed = { kategooriad, tuluallikad, kontoId, tana, palgapaev }.
// Kulu: kategooria peab äpis olemas olema, muidu jäetakse kirje välja (console.warn); märge = kirjeldus.
// Tulu: tuluallikas leitakse nime järgi (puudub = "Muu tulu", null); ette arvestamata tulu, mis laekus sel perioodil,
// ootab suunamist (suunatud: false), varasemate perioodide oma on juba arvestatud.
// id: kulul API id, tulul suurim kulu id + API id (kulude ja tulude id-d API-s kattuvad, äpis peavad olema erinevad)
export function teisendaTehingud(kulud, tulud, andmed) {
  const { algus, lopp } = periood(andmed.tana, andmed.palgapaev);
  const tehingud = [];

  kulud.forEach(kulu => {
    if (!andmed.kategooriad.some(kategooria => kategooria.id === kulu.kategooria)) {
      console.warn("Kulu " + kulu.id + " jäeti välja: kategooriat \"" + kulu.kategooria + "\" äpis pole.");
      return;
    }
    tehingud.push({ id: Number(kulu.id), summa: Number(kulu.summa), tyyp: "kulu", kategooria: kulu.kategooria,
      konto: andmed.kontoId, kuupaev: kulu.kuupaev, marge: kulu.kirjeldus || "" });
  });

  const suurimId = Math.max(0, ...tehingud.map(tehing => tehing.id));
  tulud.forEach(tulu => {
    const allikas = andmed.tuluallikad.find(el => el.nimi === tulu.allikas);
    const tehing = { id: suurimId + Number(tulu.id), summa: Number(tulu.summa), tyyp: "tulu", kategooria: null,
      tuluallikas: allikas ? allikas.id : null, konto: allikas ? allikas.konto : andmed.kontoId, kuupaev: tulu.kuupaev, marge: tulu.allikas || "" };
    if ((!allikas || !allikas.arvestaEtte) && tulu.kuupaev >= algus && tulu.kuupaev <= lopp) {
      tehing.suunatud = false;
    }
    tehingud.push(tehing);
  });

  return tehingud;
}
