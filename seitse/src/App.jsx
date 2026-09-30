// App.jsx – kõik lehed ja nende aadressid (Route'id) ning menüü
import { useContext } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { EelarveContext } from "./context/EelarveContext";
import TabRiba from "./components/TabRiba";
import VeebiPais from "./components/VeebiPais";
import Teade from "./components/Teade";
import Sisselogimine from "./pages/sisenemine/Sisselogimine";
import Alustamine from "./pages/sisenemine/Alustamine";
import Ylevaade from "./pages/ylevaade/Ylevaade";
import Eelarve from "./pages/eelarve/Eelarve";
import Kategooria from "./pages/eelarve/Kategooria";
import Eesmargid from "./pages/eesmargid/Eesmargid";
import Eesmark from "./pages/eesmargid/Eesmark";
import PlaneerijaVoog from "./pages/planeeri/PlaneerijaVoog";
import Naidised from "./pages/naidised/Naidised";

function App() {
  const { sisselogitud } = useContext(EelarveContext);
  const { pathname } = useLocation();

  // Sisse logimata kasutaja suunatakse sisselogimisele (va sisselogimise ja näidiste leht).
  // <Navigate> on react-router-dom komponent, mis vahetab aadressi kohe; replace = vale lehte ei jää ajalukku
  if (!sisselogitud && pathname !== "/sisselogimine" && pathname !== "/naidised") {
    return <Navigate to="/sisselogimine" replace />
  }

  return (
    <>
      {/* Veebi ülemine päis */}
      <VeebiPais />

      <Routes>
        {/* Sisenemine */}
        <Route path="/sisselogimine" element={<Sisselogimine />} />
        <Route path="/alustamine" element={<Alustamine />} />

        {/* Sisselogitud lehed */}
        <Route path="/" element={<Ylevaade />} />
        <Route path="/eelarve" element={<Eelarve />} />
        <Route path="/eelarve/:kategooria" element={<Kategooria />} />
        <Route path="/eesmargid" element={<Eesmargid />} />
        <Route path="/eesmargid/:id" element={<Eesmark />} />
        <Route path="/planeeri/:teema" element={<PlaneerijaVoog />} />

        {/* Komponentide näidised (menüüs linki pole) */}
        <Route path="/naidised" element={<Naidised />} />
      </Routes>

      {/* Mobiili menüü */}
      <TabRiba />

      {/* Kinnitusteated (naitaTeadet igalt lehelt) */}
      <Teade />
    </>
  )
}

export default App
