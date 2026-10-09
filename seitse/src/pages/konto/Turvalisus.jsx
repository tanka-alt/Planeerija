// Turvalisus.jsx – turvalisus /konto/turvalisus (disain „Turvalisus“, K5): „Muuda parooli“ (alt avanev vorm: vana, uus, kordus),
// lüliti „Ava äpp PIN-koodi või biomeetriaga“ (ainult seadistus), aktiivsed seadmed (näidis) ja „Logi välja kõigist seadmetest“
// kinnitusega. Backendi pole: paroole ei salvestata, demorežiimis ütleb seda väike tekst lehe all
import { useContext, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import { DEMOREZIIM } from "../../seaded";
import Pais from "../../components/Pais";
import Aken from "../../components/Aken";
import Sisend from "../../components/Sisend";
import NimekirjaRida from "../../components/NimekirjaRida";
import Luliti from "../../components/Luliti";
import Silt from "../../components/Silt";
import Nupp from "../../components/Nupp";
import VormiViga from "../../components/VormiViga";
import { kerVeani } from "../../components/kerVeani";
import AlumineLeht from "../../components/AlumineLeht";
import KinnitusDialoog from "../../components/KinnitusDialoog";

// Aktiivsed seadmed (näidisandmed): esimene on see seade
const SEADMED = [
  { id: 1, ikoon: "telefon", nimi: "turvalisus.see_telefon", tekst: "turvalisus.see_telefon_tekst" },
  { id: 2, ikoon: "tehnika", nimi: "turvalisus.arvuti", tekst: "turvalisus.arvuti_tekst" },
  { id: 3, ikoon: "tehnika", nimi: "turvalisus.sylearvuti", tekst: "turvalisus.sylearvuti_tekst" }
];

function Turvalisus() {
  const { t } = useTranslation();
  const { pinKood, muudaPinKoodi } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);
  const vanaRef = useRef();
  const uusRef = useRef();
  const kordusRef = useRef();

  // Parooli vorm, väljalogimise kinnitus, kas parool muudeti (alltekst „täna“), seadmed (pärast väljalogimist ainult see), vead
  const [paroolAvatud, setParoolAvatud] = useState(false);
  const [valjaAvatud, setValjaAvatud] = useState(false);
  const [muudetud, setMuudetud] = useState(false);
  const [seadmed, setSeadmed] = useState(SEADMED);
  const [vead, setVead] = useState({});

  // Parooli muutmine: vana pole tühi, uus vähemalt 8 märki ja number (nagu registreerimisel), kordus sama
  function muudaParooli(e) {
    e.preventDefault();
    kerVeani(e);
    const uus = uusRef.current.value;
    setVead({});
    if (vanaRef.current.value === "") {
      setVead({ vana: t("vead.parool_tyhi") });
      return;
    }
    if (uus.length < 8 || !uus.split("").some(mark => mark >= "0" && mark <= "9")) {
      setVead({ uus: t("vead.parool_nork") });
      return;
    }
    if (kordusRef.current.value !== uus) {
      setVead({ kordus: t("vead.paroolid_erinevad") });
      return;
    }
    setParoolAvatud(false);
    setMuudetud(true);
    naitaTeadet(t("turvalisus.parool_muudetud"));
  }

  // Kõigist teistest seadmetest välja: alles jääb see seade
  function logiValjaKoigist() {
    setSeadmed(SEADMED.slice(0, 1));
    setValjaAvatud(false);
    naitaTeadet(t("turvalisus.valja_logitud"));
  }

  return (
    <div className="leht turvalisus">
      <Pais pealkiri={t("konto.turvalisus")} />

      {/* Parool ja PIN-kood */}
      <div className="konto-read">
        <NimekirjaRida ikoon="lukk" nimi={t("turvalisus.muuda_parooli")} alltekst={t(muudetud ? "turvalisus.muudetud_tana" : "turvalisus.muudetud")}
          nool onClick={() => { setVead({}); setParoolAvatud(true); }} />
        <NimekirjaRida ikoon="kilp_linnuke" nimi={t("turvalisus.pin")}>
          <Luliti sees={pinKood} muuda={muudaPinKoodi} silt={t("turvalisus.pin")} />
        </NimekirjaRida>
      </div>

      {/* Aktiivsed seadmed (näidis) */}
      <h3 className="konto-ruhm">{t("turvalisus.seadmed")}</h3>
      <div className="konto-read">
        {seadmed.map(seade =>
          <NimekirjaRida key={seade.id} ikoon={seade.ikoon} nimi={t(seade.nimi)} alltekst={t(seade.tekst)}>
            {seade.id === 1 && <Silt variant="hall">{t("turvalisus.see_seade")}</Silt>}
          </NimekirjaRida>
        )}
      </div>
      {seadmed.length > 1 && <Nupp variant="tekst" onClick={() => setValjaAvatud(true)}>{t("turvalisus.logi_valja_koigist")}</Nupp>}

      {DEMOREZIIM && <p className="vaike demo-markus">{t("turvalisus.demo")}</p>}

      {/* Parooli muutmine */}
      <AlumineLeht avatud={paroolAvatud} sulge={() => setParoolAvatud(false)} pealkiri={t("turvalisus.muuda_parooli")}>
        {paroolAvatud &&
          <form className="konto-vorm" onSubmit={muudaParooli} noValidate>
            <Aken>
              <div className="profiil-valjad">
                <Sisend ref={vanaRef} silt={t("turvalisus.vana")} tyyp="password" viga={vead.vana} kohustuslik />
                <Sisend ref={uusRef} silt={t("turvalisus.uus")} tyyp="password" viga={vead.uus} kohustuslik />
                <Sisend ref={kordusRef} silt={t("turvalisus.kordus")} tyyp="password" viga={vead.kordus} kohustuslik />
              </div>
            </Aken>
            <p className="vaike demo-markus">{t("registreerimine.noue_pikkus") + " · " + t("registreerimine.noue_number")}</p>
            <VormiViga viga={vead.vana || vead.uus || vead.kordus} />
            <Nupp variant="pohi" type="submit">{t("yldine.salvesta")}</Nupp>
          </form>
        }
      </AlumineLeht>

      {/* Väljalogimise kinnitus (disain 3r) */}
      <KinnitusDialoog
        avatud={valjaAvatud}
        sulge={() => setValjaAvatud(false)}
        pealkiri={t("turvalisus.valja_pealkiri")}
        tekst={t("turvalisus.valja_tekst")}
        kinnitaSilt={t("yldine.logi_valja")}
        kinnita={logiValjaKoigist}
      />
    </div>
  )
}

export default Turvalisus
