// App.jsx – kõik lehed ja nende aadressid (Route'id) ning menüü
import { Routes, Route } from "react-router-dom";
import TabRiba from "./components/TabRiba";
import VeebiPais from "./components/VeebiPais";
import Sisselogimine from "./pages/sisenemine/Sisselogimine";
import Alustamine from "./pages/sisenemine/Alustamine";
import Ylevaade from "./pages/ylevaade/Ylevaade";
import Eelarve from "./pages/eelarve/Eelarve";
import Kategooria from "./pages/eelarve/Kategooria";
import Eesmargid from "./pages/eesmargid/Eesmargid";
import Eesmark from "./pages/eesmargid/Eesmark";
import PlaneerijaVoog from "./pages/planeeri/PlaneerijaVoog";

function App() {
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
      </Routes>

      {/* Mobiili menüü */}
      <TabRiba />
    </>
  )
}

export default App
