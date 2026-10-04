// pildiAadress.js – pildi aadress <img src> jaoks: faili nimi kaustas public/pildid (näidisandmed) või üleslaaditud pilt (data URL)
export function pildiAadress(pilt) {
  return pilt.startsWith("data:") ? pilt : "/pildid/" + pilt;
}
