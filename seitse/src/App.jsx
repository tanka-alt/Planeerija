// App.jsx – kõik lehed ja nende aadressid (Route'id) ning menüü
import { useContext, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "./context/EelarveContext";
import { DEMOREZIIM } from "./seaded";
import TabRiba from "./components/TabRiba";
import VeebiPais from "./components/VeebiPais";
import Teade from "./components/Teade";
import Taepiring from "./components/Taepiring";
import Sisselogimine from "./pages/sisenemine/Sisselogimine";
import Registreerimine from "./pages/sisenemine/Registreerimine";
import Parool from "./pages/sisenemine/Parool";
import Alustamine from "./pages/sisenemine/Alustamine";
import Ylevaade from "./pages/ylevaade/Ylevaade";
import Pysikulud from "./pages/ylevaade/Pysikulud";
import Eelarve from "./pages/eelarve/Eelarve";
import Kategooria from "./pages/eelarve/Kategooria";
import Suunatud from "./pages/eelarve/Suunatud";
import Kantud from "./pages/eesmargid/Kantud";
import Loodud from "./pages/eesmargid/Loodud";
import Tehingud from "./pages/eelarve/Tehingud";
import Eesmargid from "./pages/eesmargid/Eesmargid";
import Eesmark from "./pages/eesmargid/Eesmark";
import EesmargiVorm from "./pages/eesmargid/EesmargiVorm";
import Kutse from "./pages/eesmargid/Kutse";
import Planeeri from "./pages/planeeri/Planeeri";
import PlaneerijaVoog from "./pages/planeeri/PlaneerijaVoog";
import PlaneerijaSeaded from "./pages/planeeri/PlaneerijaSeaded";
import Vestlus from "./pages/planeeri/Vestlus";
import Plaanid from "./pages/planeeri/Plaanid";
import Plaan from "./pages/planeeri/Plaan";
import Naidised from "./pages/naidised/Naidised";
import Konto from "./pages/konto/Konto";
import Profiil from "./pages/konto/Profiil";
import Teavitused from "./pages/konto/Teavitused";
import Privaatsus from "./pages/konto/Privaatsus";
import Eksport from "./pages/konto/Eksport";
import Kontod from "./pages/konto/Kontod";
import Turvalisus from "./pages/konto/Turvalisus";
import Kategooriad from "./pages/eelarve/Kategooriad";

function App() {
  const { t } = useTranslation();
  const { sisselogitud, kasutaja, laeb } = useContext(EelarveContext);
  const { pathname, hash } = useLocation();

  // Lehe vahetusel algab uus leht ülevalt (brauser jätaks muidu kerimiskoha samaks); ankruga aadress (#soovitus-…) kerib ise
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  // Lehed, mis on avatud ka sisse logimata
  const avalik = ["/sisselogimine", "/registreerimine", "/parool", "/naidised"].includes(pathname);

  // Päris voog (DEMOREZIIM = false, vt seaded.js); demorežiimis ei suunata kuhugi, iga aadress avaneb otse.
  // <Navigate> on react-router-dom komponent, mis vahetab aadressi kohe; replace = vale lehte ei jää ajalukku
  if (!DEMOREZIIM) {
    // Sisse logimata kasutaja → sisselogimine
    if (!sisselogitud && !avalik) {
      return <Navigate to="/sisselogimine" replace />
    }
    // Sisse logitud, aga alustamine (onboarding) tegemata → alustamine
    if (sisselogitud && !kasutaja.alustatud && !avalik && !pathname.startsWith("/alustamine")) {
      return <Navigate to="/alustamine/1" replace />
    }
  }

  return (
    <>
      {/* Veebi ülemine päis */}
      <VeebiPais />

      <Routes>
        {/* Sisenemine */}
        <Route path="/sisselogimine" element={<Sisselogimine />} />
        <Route path="/registreerimine" element={<Registreerimine />} />
        <Route path="/parool" element={<Parool />} />
        <Route path="/alustamine" element={<Navigate to="/alustamine/1" replace />} />
        <Route path="/alustamine/:samm" element={<Alustamine />} />

        {/* Sisselogitud lehed */}
        <Route path="/" element={<Ylevaade />} />
        <Route path="/pysikulud" element={<Pysikulud />} />
        <Route path="/eelarve" element={<Eelarve />} />
        <Route path="/eelarve/:kategooria" element={<Kategooria />} />
        <Route path="/eelarve/suunatud/:id" element={<Suunatud />} />
        <Route path="/eesmargid/:id/kantud" element={<Kantud />} />
        <Route path="/eesmargid/:id/loodud" element={<Loodud />} />
        <Route path="/tehingud" element={<Tehingud />} />
        <Route path="/eesmargid" element={<Eesmargid />} />
        <Route path="/eesmargid/uus" element={<EesmargiVorm />} />
        <Route path="/eesmargid/:id" element={<Eesmark />} />
        <Route path="/eesmargid/:id/muuda" element={<EesmargiVorm key="muuda" />} />
        <Route path="/kutse/:kood" element={<Kutse />} />
        <Route path="/planeeri" element={<Planeeri />} />
        <Route path="/planeeri/seaded" element={<PlaneerijaSeaded />} />
        <Route path="/planeeri/vestlus" element={<Vestlus />} />
        <Route path="/planeeri/plaanid" element={<Plaanid />} />
        <Route path="/planeeri/plaan" element={<Plaan />} />
        <Route path="/planeeri/:teema" element={<PlaneerijaVoog />} />
        <Route path="/planeeri/:teema/:samm" element={<PlaneerijaVoog />} />
        <Route path="/konto" element={<Konto />} />
        <Route path="/konto/profiil" element={<Profiil />} />
        <Route path="/konto/teavitused" element={<Teavitused />} />
        <Route path="/konto/privaatsus" element={<Privaatsus />} />
        <Route path="/konto/eksport" element={<Eksport />} />
        <Route path="/konto/kontod" element={<Kontod />} />
        <Route path="/konto/turvalisus" element={<Turvalisus />} />
        <Route path="/kategooriad" element={<Kategooriad />} />

        {/* Komponentide näidised (menüüs linki pole) */}
        <Route path="/naidised" element={<Naidised />} />
        {/* Tundmatu aadress (nt kirjaviga) → avaleht, mitte tühi leht */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Mobiili menüü */}
      <TabRiba />

      {/* Kinnitusteated (naitaTeadet igalt lehelt) */}
      <Teade />

      {/* Andmed tulevad API-st: laadija (täpiring tühja keraga; vestlusmullid on ainult Planeerija mõtlemisel) kogu ekraani peal */}
      {laeb &&
        <div className="laadija-kate" role="status">
          <Taepiring suurus={96} ring="motleb" />
          <span className="peidetud">{t("api.laeb")}</span>
        </div>
      }
    </>
  )
}

export default App
