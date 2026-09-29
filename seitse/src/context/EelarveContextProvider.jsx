// EelarveContextProvider.jsx – hoiab kõiki eelarve andmeid ühes kohas ja jagab neid lehtedele
import { useState } from "react";
import { EelarveContext } from "./EelarveContext";
import naidisandmed from "../andmed/naidisandmed";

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
  }

  return (
    <EelarveContext.Provider value={{
      tana,
      taastaNaidisandmed,
      lisaTehing,
      kustutaTehing,
      kasutaja, setKasutaja,
      kategooriad, setKategooriad,
      pysikulud, setPysikulud,
      tuluallikad, setTuluallikad,
      kontod, setKontod,
      kaardid, setKaardid,
      eesmargid, setEesmargid,
      tehingud, setTehingud
    }}>
      {children}
    </EelarveContext.Provider>
  )
}

export default EelarveContextProvider
