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

  return (
    <EelarveContext.Provider value={{
      tana,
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
