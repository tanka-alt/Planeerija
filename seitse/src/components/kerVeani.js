// kerVeani.js – kerib vormis esimese vigase välja juurde ja paneb sellele fookuse
// Kutsutakse kontrolli alguses: kerVeani(e). requestAnimationFrame ootab, kuni React on veateated ekraanile pannud;
// vigu pole (kõik korras) → ei tehta midagi. Otsitakse vormist või paneelist, kus nuppu vajutati, muidu kogu lehelt.

// Kerib esimese vea juurde (vähendatud liikumisega ilma sujuvuseta) ja paneb fookuse väljale
export function kerVeani(e) {
  const ala = e.currentTarget.closest("form, dialog") || document;
  requestAnimationFrame(() => {
    const viga = ala.querySelector("[aria-invalid='true'], .sisend-viga");
    if (!viga) {
      return;
    }
    // Väli ise või veateade ilma väljata (nt kategooria valik): siis veateate kohal oleva ploki esimene valik
    const eelmine = viga.previousElementSibling;
    const vali = viga.matches("input, select, textarea") ? viga : eelmine && eelmine.querySelector("input, select, textarea, button");
    const liikumine = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    (viga.closest("label") || viga).scrollIntoView({ behavior: liikumine, block: "center" });
    if (vali) {
      vali.focus({ preventScroll: true });
    }
  });
}
