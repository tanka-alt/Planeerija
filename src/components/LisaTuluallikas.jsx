// LisaTuluallikas.jsx – tuluallika vorm (disain 3b), pannakse AlumineLehe sisse ainult avatud ajal:
// nimi, tüüp (püsiv / ebaregulaarne), summa, sagedus, laekumise kuupäev, konto, "Arvesta eelarves ette".
// allikas = muudetav tuluallikas (väljad täidetud, salvestamine muudab seda, tulu tehingut ei lisata; all "Kustuta tuluallikas"); puudub = uus
import { useContext, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../context/EelarveContext";
import { TeadeContext } from "../context/TeadeContext";
import { loeSumma, isoKuupaev } from "../arvutused/yldine";
import Sisend from "./Sisend";
import VormiViga from "./VormiViga";
import { kerVeani } from "./kerVeani";
import KuupaevaSisend from "./KuupaevaSisend";
import Lulitus from "./Lulitus";
import ValikKaart from "./ValikKaart";
import Luliti from "./Luliti";
import Nupp from "./Nupp";
import Aken from "./Aken";
import Ikoon from "./Ikoon";

function LisaTuluallikas({ sulge, allikas }) {
  const { t, i18n } = useTranslation();
  const { tana, kontod, lisaTuluallikas, muudaTuluallikat, kustutaTuluallikas, taastaTuluallikas, lisaTehing } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);

  // Väljad loetakse useRef abil, valikud on olekus
  const nimiRef = useRef();
  const summaRef = useRef();
  const kontoRef = useRef();
  const [tyyp, setTyyp] = useState(allikas ? allikas.tyyp : "pysiv");
  const [sagedus, setSagedus] = useState(allikas ? allikas.sagedus : "kuu");
  const [arvestaEtte, setArvestaEtte] = useState(allikas ? allikas.arvestaEtte : true);
  const [nimiViga, setNimiViga] = useState("");
  const [summaViga, setSummaViga] = useState("");
  const [kuupaev, setKuupaev] = useState(algKuupaev());
  const [kuupaevViga, setKuupaevViga] = useState("");

  const pohikonto = kontod.find(konto => konto.pohikonto);

  // Laekumise kuupäev vormi avamisel: uuel täna; muudetaval ühekordsel selle kuupäev, igakuisel selle kuu päev, kord aastas selle kuu 1. päev
  function algKuupaev() {
    if (!allikas) {
      return tana;
    }
    if (allikas.sagedus === "yhekordne" && allikas.kuupaev) {
      return allikas.kuupaev;
    }
    if (allikas.sagedus === "aasta" && allikas.kuu) {
      return isoKuupaev(Number(tana.slice(0, 4)), allikas.kuu, 1);
    }
    if (allikas.paev) {
      return isoKuupaev(Number(tana.slice(0, 4)), Number(tana.slice(5, 7)), allikas.paev);
    }
    return tana;
  }

  // Tüübi vahetus: püsiv on vaikimisi igakuine ja ette arvestatud, ebaregulaarne ühekordne ja mitte
  function muudaTyypi(uus) {
    setTyyp(uus);
    setSagedus(uus === "pysiv" ? "kuu" : "yhekordne");
    setArvestaEtte(uus === "pysiv");
  }

  // Kontrollib välju ja salvestab tuluallika
  function salvesta(e) {
    e.preventDefault();
    kerVeani(e);
    setNimiViga("");
    setSummaViga("");
    setKuupaevViga("");

    const nimi = nimiRef.current.value.trim();
    const summa = loeSumma(summaRef.current.value);
    if (nimi === "") {
      setNimiViga(t("vead.nimi_tyhi"));
      return;
    }
    if (summa === null) {
      setSummaViga(t("vead.summa_puudub"));
      return;
    }
    if (summa <= 0) {
      setSummaViga(t("vead.summa_positiivne"));
      return;
    }
    if (kuupaev === "vale") {
      setKuupaevViga(t("vead.kuupaev_vale"));
      return;
    }

    // Kuupäevast (tühi väli = täna): igakuisel ja kahenädalasel päev, kord aastas kuu, ühekordsel kogu kuupäev
    const laekumine = kuupaev || tana;
    const konto = kontoRef.current.value;
    const uus = { nimi, tyyp, summa, sagedus, paev: null, konto, arvestaEtte };
    if (sagedus === "kuu" || sagedus === "kaks_nadalat") {
      uus.paev = Number(laekumine.slice(8, 10));
    }
    if (sagedus === "aasta") {
      uus.kuu = Number(laekumine.slice(5, 7));
    }
    if (sagedus === "yhekordne") {
      uus.kuupaev = laekumine;
    }

    // Muutmine: tuluallikas saab uued väljad, tulu tehingut ei lisata
    if (allikas) {
      muudaTuluallikat(allikas.id, uus);
      sulge();
      naitaTeadet(t("teade.tuluallikas_muudetud"));
      return;
    }
    const id = lisaTuluallikas(uus);

    // Kui laekumise kuupäev on täna või varem, on raha juba käes: lisatakse ka tulu tehing.
    // Ette arvestamata tulu on suunamata (suunatud: false), kuni kasutaja otsustab, kuhu see läheb
    if (laekumine <= tana) {
      const tehing = { summa, tyyp: "tulu", kategooria: null, tuluallikas: id, konto, kuupaev: laekumine, marge: nimi };
      if (!arvestaEtte) {
        tehing.suunatud = false;
      }
      lisaTehing(tehing);
    }

    sulge();
    naitaTeadet(t("teade.tuluallikas_lisatud"));
  }

  // Kustutab muudetava tuluallika (laekunud raha jääb "Muu tulu" alla), paneel sulgub, Teade + "Võta tagasi"
  function kustuta() {
    const tagasi = kustutaTuluallikas(allikas);
    sulge();
    naitaTeadet(t("teade.tuluallikas_kustutatud", { nimi: allikas.nimi }), () => taastaTuluallikas(tagasi));
  }

  return (
    <form className="tulu-vorm" onSubmit={salvesta} noValidate>
      <Aken>
        <Sisend ref={nimiRef} silt={t("vorm.nimi")} kohatait={t("tulud.nimi_naide")} vaartus={allikas ? allikas.nimi : ""} viga={nimiViga} kohustuslik />

        {/* Tüüp: püsiv või ebaregulaarne */}
        <div className="sisend">
          <span className="sisend-silt">{t("tulud.tyyp")}</span>
          <Lulitus
            silt={t("tulud.tyyp")}
            valikud={[
              { vaartus: "pysiv", silt: t("tulud.pysiv") },
              { vaartus: "ebaregulaarne", silt: t("tulud.ebaregulaarne") }
            ]}
            valitud={tyyp}
            muuda={muudaTyypi}
          />
        </div>

        <div className="sisend">
          <Sisend ref={summaRef} silt={t("tulud.summa_neto")} klaviatuur="decimal" kohatait="0,00" lopp="€" vaartus={allikas && allikas.summa ? allikas.summa.toLocaleString(i18n.language, { useGrouping: false }) : ""} viga={summaViga} kohustuslik />
          <p className="vaike">{t("tulud.summa_selgitus")}</p>
        </div>

        {/* Sagedus: üks valik kiipidena */}
        <div className="sisend">
          <span className="sisend-silt" aria-hidden="true">{t("tulud.sagedus")}</span>
          <ValikKaart
            nimi="tulu-sagedus"
            silt={t("tulud.sagedus")}
            variant="kiip"
            valikud={["kuu", "kaks_nadalat", "aasta", "yhekordne"].map(vaartus => ({ vaartus, silt: t("tulud.sagedus_" + vaartus) }))}
            valitud={sagedus}
            muuda={setSagedus}
          />
        </div>

        {/* Laekumise kuupäev ja konto kõrvuti */}
        <div className="tulu-vorm-read">
          <KuupaevaSisend silt={t("tulud.laekumise_kuupaev")} vaartus={kuupaev} muuda={setKuupaev} viga={kuupaevViga} />
          <label className="sisend">
            <span className="sisend-silt">{t("tehing.konto")}</span>
            <span className="sisend-vali">
              <select ref={kontoRef} defaultValue={allikas ? allikas.konto : pohikonto ? pohikonto.id : ""}>
                {kontod.map(konto => <option key={konto.id} value={konto.id}>{konto.nimi}</option>)}
              </select>
              <span className="sisend-lopp"><Ikoon nimi="alla" suurus={18} /></span>
            </span>
          </label>
        </div>

        {/* Arvesta eelarves ette: sees = summa on igakuise vaba raha sees, väljas = alles siis, kui raha laekub */}
        <div className="tulu-ette">
          <span className="rida-tekst">
            <span className="rida-nimi">{t("tulud.arvesta_ette")}</span>
            <span className="rida-alltekst">{arvestaEtte ? t("tulud.arvesta_ette_sees") : t("tulud.arvesta_ette_valjas")}</span>
          </span>
          <Luliti sees={arvestaEtte} muuda={setArvestaEtte} silt={t("tulud.arvesta_ette")} />
        </div>
      </Aken>

      <VormiViga viga={nimiViga || summaViga || kuupaevViga} />
      <Nupp variant="pohi" type="submit">{t("tulud.salvesta")}</Nupp>
      {allikas &&
        <Nupp variant="tekst" onClick={kustuta}><Ikoon nimi="kustuta" suurus={18} />{t("tulud.kustuta_tuluallikas")}</Nupp>
      }
    </form>
  )
}

export default LisaTuluallikas
