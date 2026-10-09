// LisaTehing.jsx – alt avanev paneel uue kulu või tulu lisamiseks: summa, kulu/tulu, kategooria või tuluallikas, konto, kuupäev, märge
// Kuupäev on vaikimisi täna (Providerist); kuupäeva rida avab Kalendri teises paneelis
// algKategooria: kategooria, mis on paneeli avamisel juba valitud (näiteks kategooria detaili lehelt)
// algTyyp: "kulu" (vaikimisi) või "tulu" (Ülevaate kiirtegevus "Lisa tulu")
import { useContext, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../context/EelarveContext";
import { TeadeContext } from "../context/TeadeContext";
import { loeSumma, vormindaKuupaev, vormindaSumma } from "../arvutused/yldine";
import { periood, sissetulek, pysikuludKokku, vabaRaha, lisatuluVabaRahas, onLimiit } from "../arvutused/eelarve";
import { vabaLimiteerimatale } from "../arvutused/planeerija";
import AlumineLeht from "./AlumineLeht";
import Kalender from "./Kalender";
import ValikKaart from "./ValikKaart";
import Lulitus from "./Lulitus";
import Nupp from "./Nupp";
import Ikoon from "./Ikoon";
import HoiatusTeade from "./HoiatusTeade";
import InfoMull from "./InfoMull";
import VormiViga from "./VormiViga";
import { kategooriaNimi } from "./kategooriaNimi";
import { kerVeani } from "./kerVeani";

function LisaTehing({ avatud, sulge, algKategooria = "", algTyyp = "kulu" }) {
  const { t, i18n } = useTranslation();
  const { tana, kasutaja, kategooriad, tuluallikad, pysikulud, eesmargid, tehingud, kontod, lisaTehing, kustutaTehing } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);
  const navigate = useNavigate();

  // Väljad loetakse useRef abil; kulu/tulu, kategooria ja tuluallikas on valikud (olek). "muu" = muu tulu ilma tuluallikata
  const summaRef = useRef();
  const kontoRef = useRef();
  const margeRef = useRef();
  const [tyyp, setTyyp] = useState(algTyyp);
  const [kategooria, setKategooria] = useState(algKategooria);
  const [tuluallikas, setTuluallikas] = useState("muu");
  const [kuupaev, setKuupaev] = useState(tana);
  const [kalenderAvatud, setKalenderAvatud] = useState(false);
  const [summaViga, setSummaViga] = useState("");
  const [kategooriaViga, setKategooriaViga] = useState("");
  // Limiteerimata kategooria varjatud piir ületatud: { kategooria, summa } hoiatuse jaoks (null = korras)
  const [piir, setPiir] = useState(null);

  // Vaikimisi konto on põhikonto
  const pohikonto = kontod.find(konto => konto.pohikonto);

  // Sulgemisel valikud algseisu, et järgmine kord avaneks paneel jälle õige tüübiga
  function sulgeJaTaasta() {
    setTyyp(algTyyp);
    setKategooria(algKategooria);
    setTuluallikas("muu");
    setKuupaev(tana);
    setSummaViga("");
    setKategooriaViga("");
    setPiir(null);
    sulge();
  }

  // Kontrollib välju ja salvestab tehingu
  function lisa(e) {
    e.preventDefault();
    kerVeani(e);
    setSummaViga("");
    setKategooriaViga("");
    setPiir(null);

    const summa = loeSumma(summaRef.current.value);
    if (summa === null) {
      setSummaViga(t("vead.summa_puudub"));
      return;
    }
    if (summa <= 0) {
      setSummaViga(t("vead.summa_positiivne"));
      return;
    }
    if (tyyp === "kulu" && kategooria === "") {
      setKategooriaViga(t("vead.kategooria_puudub"));
      return;
    }

    // Limiteerimata kategooria: kulu ei tohi võtta raha teiste kategooriate limiitidest ega eesmärkidest (varjatud piir, arvutused/planeerija.js)
    const valitud = kategooriad.find(k => k.id === kategooria);
    if (tyyp === "kulu" && valitud && !onLimiit(valitud)) {
      const { algus, lopp } = periood(tana, kasutaja.palgapaev);
      const vaba = vabaRaha(sissetulek(tuluallikad) + lisatuluVabaRahas(tehingud, algus, lopp), pysikuludKokku(pysikulud));
      const lubatud = vabaLimiteerimatale(vaba, kategooriad, eesmargid, tehingud, algus, lopp, tana);
      if (summa > lubatud) {
        setSummaViga(t("vead.limiteerimata_ule", { summa: vormindaSumma(lubatud, i18n.language) }));
        setPiir({ kategooria: kategooriaNimi(valitud, t), summa: vormindaSumma(lubatud, i18n.language) });
        return;
      }
    }

    const tehing = {
      summa,
      tyyp,
      kategooria: tyyp === "kulu" ? kategooria : null,
      konto: kontoRef.current.value,
      kuupaev,
      marge: margeRef.current.value
    };

    // Tulu: tuluallikas (muu tulul null). Ette arvestamata tulu on suunamata, kuni kasutaja otsustab, kuhu see läheb
    if (tyyp === "tulu") {
      const allikas = tuluallikad.find(el => el.id === tuluallikas);
      tehing.tuluallikas = allikas ? allikas.id : null;
      if (!allikas || !allikas.arvestaEtte) {
        tehing.suunatud = false;
      }
    }
    const id = lisaTehing(tehing);

    // Tühjenda vorm, sulge paneel ja näita teadet; "Võta tagasi" kustutab just lisatud tehingu
    summaRef.current.value = "";
    margeRef.current.value = "";
    sulgeJaTaasta();
    naitaTeadet(t(tyyp === "kulu" ? "teade.kulu_lisatud" : "teade.tulu_lisatud"), () => kustutaTehing({ ...tehing, id }));
  }

  return (
    <AlumineLeht avatud={avatud} sulge={sulgeJaTaasta} pealkiri={t("tehing.uus")}>
      <form className="tehingu-vorm" onSubmit={lisa} noValidate>
        {/* Summa: suur väli keskel */}
        <label className="summa-kaart">
          <span className="summa-kaart-silt">{t("vorm.summa")}<span className="kohustuslik" aria-hidden="true"> *</span></span>
          <span className="summa-kaart-vali">
            <input ref={summaRef} inputMode="decimal" placeholder="0,00" aria-invalid={summaViga ? "true" : "false"} aria-required="true" />
            <span className="summa-kaart-euro">€</span>
          </span>
        </label>
        {summaViga && <p className="sisend-viga" role="alert"><Ikoon nimi="viga" suurus={16} />{summaViga}</p>}
        {piir &&
          <div className="tehingu-hoiatus">
            <HoiatusTeade>{t("tehing.piir_tekst", piir)}</HoiatusTeade>
          </div>
        }

        {/* Kulu või tulu */}
        <Lulitus
          silt={t("tehing.tyyp")}
          valikud={[
            { vaartus: "kulu", silt: t("tehing.kulu") },
            { vaartus: "tulu", silt: t("tehing.tulu") }
          ]}
          valitud={tyyp}
          muuda={setTyyp}
        />

        {/* Kulul kategooria, tulul tuluallikas: kõrvale keritavad ümarad nupud */}
        {tyyp === "kulu"
          ? <div className="tehingu-kategooriad">
              <div className="tehingu-kategooriad-pais">
                <span className="pealkiri-infoga">
                  <span>{t("tehing.kategooria")}<span className="kohustuslik" aria-hidden="true"> *</span></span>
                  <InfoMull tekst={t("info.lisa_kulu")} />
                </span>
                <span className="vaike">{t("tehing.kategooriaid", { count: kategooriad.length })}</span>
              </div>
              <ValikKaart
                nimi="tehingu-kategooria"
                silt={t("tehing.kategooria")}
                variant="mull"
                valikud={kategooriad.map(k => ({ vaartus: k.id, silt: kategooriaNimi(k, t), ikoon: k.ikoon }))}
                valitud={kategooria}
                muuda={setKategooria}
              />
              {kategooriaViga && <p className="sisend-viga" role="alert"><Ikoon nimi="viga" suurus={16} />{kategooriaViga}</p>}

              {/* Sobivat kategooriat pole: uus eelarve kategooria eelarve kategooriate lehel (paneel sulgub) */}
              <div className="tehingu-uus-kategooria">
                <p className="vaike">{t("tehing.uus_kategooria_tekst")}</p>
                <Nupp variant="lisa" onClick={() => { sulgeJaTaasta(); navigate("/kategooriad"); }}>{t("kategooriad_leht.lisa")}</Nupp>
              </div>
            </div>
          : <div className="tehingu-kategooriad">
              <div className="tehingu-kategooriad-pais">
                <span>{t("tehing.tuluallikas")}</span>
              </div>
              <ValikKaart
                nimi="tehingu-tuluallikas"
                silt={t("tehing.tuluallikas")}
                variant="mull"
                valikud={tuluallikad
                  .map(allikas => ({ vaartus: allikas.id, silt: allikas.nimi, ikoon: allikas.tyyp === "pysiv" ? "palk" : allikas.sagedus === "aasta" ? "kviitung" : "lisatulu" }))
                  .concat({ vaartus: "muu", silt: t("tehing.muu_tulu"), ikoon: "pluss" })}
                valitud={tuluallikas}
                muuda={setTuluallikas}
              />
            </div>
        }

        {/* Konto, kuupäev (vaikimisi täna) ja valikuline märge */}
        <div className="tehingu-read">
          <label className="tehingu-rida">
            <Ikoon nimi="kaart" suurus={20} />
            <span className="tehingu-rida-silt">{t("tehing.konto")}</span>
            <select ref={kontoRef} defaultValue={pohikonto ? pohikonto.id : ""}>
              {kontod.map(konto => <option key={konto.id} value={konto.id}>{konto.nimi}</option>)}
            </select>
            <span className="tehingu-rida-nool"><Ikoon nimi="edasi" suurus={18} /></span>
          </label>
          <button type="button" className="tehingu-rida" onClick={() => setKalenderAvatud(true)}>
            <Ikoon nimi="kalender" suurus={20} />
            <span className="tehingu-rida-silt">{t("vorm.kuupaev")}</span>
            <span className="tehingu-rida-vaartus">{kuupaev === tana ? t("yldine.tana") : vormindaKuupaev(kuupaev, i18n.language)}</span>
            <span className="tehingu-rida-nool"><Ikoon nimi="edasi" suurus={18} /></span>
          </button>
          <label className="tehingu-rida">
            <Ikoon nimi="pliiats" suurus={20} />
            <span className="peidetud">{t("tehing.marge")}</span>
            <input ref={margeRef} className="tehingu-marge" placeholder={t("vorm.marge_valikuline")} />
          </label>
        </div>

        <VormiViga viga={summaViga || kategooriaViga} />
        <Nupp variant="pohi" type="submit">{t("tehing.kinnita")}</Nupp>
      </form>

      {/* Kuupäeva valik: Kalender avaneb selle paneeli peal, valides sulgub */}
      <AlumineLeht avatud={kalenderAvatud} sulge={() => setKalenderAvatud(false)} pealkiri={t("vorm.kuupaev")}>
        {kalenderAvatud && <Kalender valitud={kuupaev} vali={uus => { setKuupaev(uus); setKalenderAvatud(false); }} />}
      </AlumineLeht>
    </AlumineLeht>
  )
}

export default LisaTehing
