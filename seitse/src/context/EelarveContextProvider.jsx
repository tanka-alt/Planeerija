// EelarveContextProvider.jsx – hoiab kõiki eelarve andmeid ühes kohas ja jagab neid lehtedele
import { useState } from "react";
import { EelarveContext } from "./EelarveContext";
import naidisandmed from "../andmed/naidisandmed";
import { parastKannet } from "../arvutused/eesmargid";
import { umarda } from "../arvutused/yldine";

function EelarveContextProvider({ children }) {
  // Tänane kuupäev kogu äpile. Päris kuupäevale üleminekuks: new Date().toISOString().slice(0, 10)
  const tana = naidisandmed.tana;

  // Andmed localStorage'ist, kui neid seal pole, siis Kertu näidisandmed
  const [kasutaja, setKasutaja] = useState(JSON.parse(localStorage.getItem("kasutaja")) || naidisandmed.kasutaja);
  const [kategooriad, setKategooriad] = useState(JSON.parse(localStorage.getItem("kategooriad")) || naidisandmed.kategooriad);
  const [pysikulud, setPysikulud] = useState(JSON.parse(localStorage.getItem("pysikulud")) || naidisandmed.pysikulud);
  const [tuluallikad, setTuluallikad] = useState(JSON.parse(localStorage.getItem("tuluallikad")) || naidisandmed.tuluallikad);
  const [kontod, setKontod] = useState(JSON.parse(localStorage.getItem("kontod")) || naidisandmed.kontod);
  const [kaardid, setKaardid] = useState(JSON.parse(localStorage.getItem("kaardid")) || naidisandmed.kaardid);
  const [eesmargid, setEesmargid] = useState(JSON.parse(localStorage.getItem("eesmargid")) || naidisandmed.eesmargid);
  const [tehingud, setTehingud] = useState(JSON.parse(localStorage.getItem("tehingud")) || naidisandmed.tehingud);

  // Kas kasutaja on sisse logitud (näidis: backendi veel pole, hoitakse localStorage'is)
  const [sisselogitud, setSisselogitud] = useState(JSON.parse(localStorage.getItem("sisselogitud")) || false);

  // Peidetud soovitused ("Hiljem", "Selge", sulgemine): { soovituse id: kuupäev, milleni see on peidetud }
  const [peidetudSoovitused, setPeidetudSoovitused] = useState(JSON.parse(localStorage.getItem("peidetudSoovitused")) || {});

  // Peidab soovituse kuni antud kuupäevani (arvutused/assistent.js annab kuupäeva tegevuse juures: peidaKuni)
  function peidaSoovitus(id, kuni) {
    setPeidetudSoovitused(vanad => {
      const uued = { ...vanad };
      uued[id] = kuni;
      localStorage.setItem("peidetudSoovitused", JSON.stringify(uued));
      return uued;
    });
  }

  // Sisselogimine (näidis): laeb Kertu andmed. Väljalogimisel andmed jäävad alles
  function logiSisse() {
    taastaNaidisandmed();
    setSisselogitud(true);
    localStorage.setItem("sisselogitud", JSON.stringify(true));
  }

  function logiValja() {
    setSisselogitud(false);
    localStorage.removeItem("sisselogitud");
  }

  // Registreerimine (näidis, päris kontot ei looda): uus tühi kasutaja ilma Kertu andmeteta, sisse logitud.
  // Palgapäev 10 ja Palgakonto on vaikimisi, et lehed töötaksid; alustamine määrab palgapäeva, tulud, püsikulud ja limiidid
  function looKonto(nimi, epost) {
    const andmed = {
      kasutaja: { nimi, epost, palgapaev: 10, varv: "roosa", pilt: null, alustatud: false },
      kategooriad: [],
      pysikulud: [],
      tuluallikad: [],
      kontod: [{ id: "palgakonto", nimi: "Palgakonto", pank: null, numbrid: null, pohikonto: true, jaak: 0, varv: "eukalypt" }],
      kaardid: [],
      eesmargid: [],
      tehingud: []
    };
    setKasutaja(andmed.kasutaja);
    setKategooriad(andmed.kategooriad);
    setPysikulud(andmed.pysikulud);
    setTuluallikad(andmed.tuluallikad);
    setKontod(andmed.kontod);
    setKaardid(andmed.kaardid);
    setEesmargid(andmed.eesmargid);
    setTehingud(andmed.tehingud);
    ["kasutaja", "kategooriad", "pysikulud", "tuluallikad", "kontod", "kaardid", "eesmargid", "tehingud"].forEach(voti => {
      localStorage.setItem(voti, JSON.stringify(andmed[voti]));
    });
    setSisselogitud(true);
    localStorage.setItem("sisselogitud", JSON.stringify(true));
  }

  // Lisab tehingu ja salvestab; tagastab uue tehingu id (näiteks "Võta tagasi" jaoks)
  function lisaTehing(tehing) {
    const id = Math.max(0, ...tehingud.map(olemasolev => olemasolev.id)) + 1;
    const uued = tehingud.concat({ ...tehing, id });
    setTehingud(uued);
    localStorage.setItem("tehingud", JSON.stringify(uued));
    return id;
  }

  // Kustutab tehingu id järgi ja salvestab. setTehingud(vanad => ...) saab alati kõige värskemad tehingud,
  // ka siis, kui funktsioon kutsutakse hiljem (näiteks teate "Võta tagasi" nupust)
  function kustutaTehing(id) {
    setTehingud(vanad => {
      const alles = vanad.filter(tehing => tehing.id !== id);
      localStorage.setItem("tehingud", JSON.stringify(alles));
      return alles;
    });
  }

  // Kannab summa kontolt eesmärgile: eesmärgi kogutud (ühisel eesmärgil ka kasutaja panus) suureneb, konto jääk väheneb.
  // Negatiivne summa võtab kande tagasi ("Võta tagasi"), setX(vanad => ...) nagu kustutaTehing juures
  function kanna(eesmarkId, kontoId, summa) {
    const kandja = kasutaja.nimi.split(" ")[0];
    setEesmargid(vanad => {
      const uued = vanad.map(eesmark => eesmark.id === eesmarkId ? parastKannet(eesmark, summa, kandja) : eesmark);
      localStorage.setItem("eesmargid", JSON.stringify(uued));
      return uued;
    });
    setKontod(vanad => {
      const uued = vanad.map(konto => konto.id === kontoId ? { ...konto, jaak: umarda(konto.jaak - summa) } : konto);
      localStorage.setItem("kontod", JSON.stringify(uued));
      return uued;
    });
  }

  // Lisab tuluallika ja salvestab; tagastab uue tuluallika id (laekunud tulu tehingu jaoks)
  function lisaTuluallikas(allikas) {
    const id = Math.max(0, ...tuluallikad.map(olemasolev => olemasolev.id)) + 1;
    const uued = tuluallikad.concat({ ...allikas, id });
    setTuluallikad(uued);
    localStorage.setItem("tuluallikad", JSON.stringify(uued));
    return id;
  }

  // Suunab laekunud lisatulu: eesmarkId = eesmärk (summa kantakse tulu kontolt eesmärgile) või null (vaba raha).
  // tagasi = true võtab suunamise tagasi: tulu on jälle suunamata ja kanne eesmärgilt läheb tagasi kontole
  function suunaTulu(tehing, eesmarkId, tagasi) {
    setTehingud(vanad => {
      const uued = vanad.map(vana => vana.id === tehing.id ? { ...vana, suunatud: !tagasi, eesmark: tagasi ? null : eesmarkId } : vana);
      localStorage.setItem("tehingud", JSON.stringify(uued));
      return uued;
    });
    if (eesmarkId) {
      kanna(eesmarkId, tehing.konto, tagasi ? -tehing.summa : tehing.summa);
    }
  }

  // Salvestab planeerija plaani (uued limiidid, eesmärk, konto jääk) või taastab endise seisu ("Võta tagasi")
  function salvestaPlaan(andmed) {
    setKategooriad(andmed.kategooriad);
    setEesmargid(andmed.eesmargid);
    setKontod(andmed.kontod);
    localStorage.setItem("kategooriad", JSON.stringify(andmed.kategooriad));
    localStorage.setItem("eesmargid", JSON.stringify(andmed.eesmargid));
    localStorage.setItem("kontod", JSON.stringify(andmed.kontod));
  }

  // Salvestab alustamise (onboarding) tulemuse: kasutaja (palgapäev, alustatud), tulud, püsikulud, limiidid, eesmärgid
  function alusta(andmed) {
    setKasutaja(andmed.kasutaja);
    setTuluallikad(andmed.tuluallikad);
    setPysikulud(andmed.pysikulud);
    setKategooriad(andmed.kategooriad);
    setEesmargid(andmed.eesmargid);
    localStorage.setItem("kasutaja", JSON.stringify(andmed.kasutaja));
    localStorage.setItem("tuluallikad", JSON.stringify(andmed.tuluallikad));
    localStorage.setItem("pysikulud", JSON.stringify(andmed.pysikulud));
    localStorage.setItem("kategooriad", JSON.stringify(andmed.kategooriad));
    localStorage.setItem("eesmargid", JSON.stringify(andmed.eesmargid));
  }

  // Kustutab salvestatud andmed ja laadib Kertu näidisandmed uuesti (keele valik jääb alles)
  function taastaNaidisandmed() {
    ["kasutaja", "kategooriad", "pysikulud", "tuluallikad", "kontod", "kaardid", "eesmargid", "tehingud"].forEach(voti => {
      localStorage.removeItem(voti);
    });
    setKasutaja(naidisandmed.kasutaja);
    setKategooriad(naidisandmed.kategooriad);
    setPysikulud(naidisandmed.pysikulud);
    setTuluallikad(naidisandmed.tuluallikad);
    setKontod(naidisandmed.kontod);
    setKaardid(naidisandmed.kaardid);
    setEesmargid(naidisandmed.eesmargid);
    setTehingud(naidisandmed.tehingud);
    localStorage.removeItem("peidetudSoovitused");
    setPeidetudSoovitused({});
  }

  return (
    <EelarveContext.Provider value={{
      tana,
      taastaNaidisandmed,
      sisselogitud,
      logiSisse,
      logiValja,
      looKonto,
      lisaTehing,
      kustutaTehing,
      kanna,
      lisaTuluallikas,
      suunaTulu,
      alusta,
      salvestaPlaan,
      kasutaja, setKasutaja,
      kategooriad, setKategooriad,
      pysikulud, setPysikulud,
      tuluallikad, setTuluallikad,
      kontod, setKontod,
      kaardid, setKaardid,
      eesmargid, setEesmargid,
      tehingud, setTehingud,
      peidetudSoovitused,
      peidaSoovitus
    }}>
      {children}
    </EelarveContext.Provider>
  )
}

export default EelarveContextProvider
