// soovitus.js – soovituse tekstid ühes kohas (Planeeri leht ja vestlus): tekst tõlkest, kinnituse teade, eelvaate read

// Soovituse tekst tõlkest: summad keele järgi, kategooriad tõlgitud nimega, count ja protsent jäävad arvuks (ainsus/mitmus).
// osa = { voti, muutujad }; nimiIdJargi(id) = kategooria nimi ekraanil
export function soovituseTekst(osa, t, vormindaSumma, keel, nimiIdJargi) {
  if (!osa) {
    return null;
  }
  const muutujad = {};
  Object.keys(osa.muutujad).forEach(nimi => {
    const vaartus = osa.muutujad[nimi];
    if (vaartus !== null && typeof vaartus === "object") {
      muutujad[nimi] = nimiIdJargi(vaartus.id);
    } else if (typeof vaartus === "number" && nimi !== "count" && nimi !== "protsent") {
      muutujad[nimi] = vormindaSumma(vaartus, keel);
    } else {
      muutujad[nimi] = vaartus;
    }
  });
  return t(osa.voti, muutujad);
}

// Teade pärast kinnitamist (rakendaSoovitus tagastab plaani): R1 limiidid, R3 sissemakse, R4 suunamine, R7 peatamine, R8 uus või muudetud eesmärk,
// R9 uus eelarve kategooria
export function kinnituseTeade(soovitus, plaan, t, vormindaSumma, vormindaKuupaev, keel) {
  if (soovitus.reegel === "eelarve") {
    return t("kategooriad_leht.lisatud", { nimi: plaan.nimi });
  }
  if (soovitus.reegel === "R8") {
    return t(plaan.eelmine ? "planeerija.ost_muudetud_teade" : "planeerija.ost_teade", { eesmark: plaan.nimi });
  }
  if (soovitus.reegel === "R3") {
    return t("planeerija.sissemakse_teade", { eesmark: plaan.nimi, summa: vormindaSumma(plaan.uus, keel) });
  }
  if (soovitus.reegel === "R4") {
    return plaan.nimi
      ? t("teade.kanne_tehtud", { summa: vormindaSumma(plaan.summa, keel), eesmark: plaan.nimi })
      : t("teade.vaba_rahale", { summa: vormindaSumma(plaan.summa, keel) });
  }
  if (soovitus.reegel === "R7") {
    return t("planeerija.peatamine_teade", { eesmark: plaan.nimi, kuupaev: vormindaKuupaev(plaan.kuni, keel) });
  }
  if (plaan.kategooriad && plaan.kategooriad.length === 1 && plaan.kategooriad[0].uus === null) {
    return t("planeerija.limiteerimata_teade");
  }
  return t("planeerija.limiidid_uuendatud_teade");
}

// Eelvaate read [{ nimi, praegu, uus }] soovituse muudatustest (vestluse kaardil): R1 limiidid, R3 kuine sissemakse,
// R4 eesmärgi kogutud summa, R7 mõlema eesmärgi kuine summa. Vaba raha alla suunamisel (R4) ridu pole
export function eelvaateRead(soovitus, nimiIdJargi, eesmargid) {
  const muudatused = soovitus.muudatused;
  const eesmargiNimi = id => {
    const eesmark = eesmargid.find(el => el.id === id);
    return eesmark ? eesmark.nimi : "";
  };
  // R1 "Tee limiteerimata": uut summat pole, kaart on ilma tabelita (tekst ja Kinnita)
  if (soovitus.reegel === "R1" && muudatused.limiteerimata) {
    return [];
  }
  if (soovitus.reegel === "R1") {
    return muudatused.kategooriad.map(rida => ({ nimi: nimiIdJargi(rida.id), praegu: rida.praegu, uus: rida.uus }));
  }
  if (soovitus.reegel === "R3") {
    return muudatused.eesmargid.map(rida => ({ nimi: eesmargiNimi(rida.id), praegu: rida.plaanitudKuus.praegu, uus: rida.plaanitudKuus.uus }));
  }
  if (soovitus.reegel === "R4" && muudatused.eesmark) {
    return [{ nimi: eesmargiNimi(muudatused.eesmark.id), praegu: muudatused.eesmark.kogutud.praegu, uus: muudatused.eesmark.kogutud.uus }];
  }
  if (soovitus.reegel === "R7") {
    return [
      { nimi: muudatused.peata.nimi, praegu: muudatused.peata.kuus.praegu, uus: muudatused.peata.kuus.uus },
      { nimi: muudatused.saaja.nimi, praegu: muudatused.saaja.kuus.praegu, uus: muudatused.saaja.kuus.uus }
    ];
  }
  return [];
}
