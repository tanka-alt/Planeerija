// LisaTehing.jsx – alt avanev paneel uue kulu lisamiseks: summa, kategooria, konto, kuupäev, märge
// algKategooria: kategooria, mis on paneeli avamisel juba valitud (näiteks kategooria detaili lehelt)
import { useContext, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../context/EelarveContext";
import { TeadeContext } from "../context/TeadeContext";
import { loeSumma } from "../arvutused/yldine";
import AlumineLeht from "./AlumineLeht";
import ValikKaart from "./ValikKaart";
import Nupp from "./Nupp";
import Ikoon from "./Ikoon";

function LisaTehing({ avatud, sulge, algKategooria = "" }) {
  const { t } = useTranslation();
  const { tana, kategooriad, kontod, lisaTehing, kustutaTehing } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);

  // Väljad loetakse useRef abil, kategooria on valik (olek)
  const summaRef = useRef();
  const kontoRef = useRef();
  const kuupaevRef = useRef();
  const margeRef = useRef();
  const [kategooria, setKategooria] = useState(algKategooria);
  const [summaViga, setSummaViga] = useState("");
  const [kategooriaViga, setKategooriaViga] = useState("");

  // Vaikimisi konto on põhikonto
  const pohikonto = kontod.find(konto => konto.pohikonto);

  // Kontrollib välju ja salvestab tehingu
  function lisa(e) {
    e.preventDefault();
    setSummaViga("");
    setKategooriaViga("");

    const summa = loeSumma(summaRef.current.value);
    if (summa === null) {
      setSummaViga(t("vead.summa_puudub"));
      return;
    }
    if (summa <= 0) {
      setSummaViga(t("vead.summa_positiivne"));
      return;
    }
    if (kategooria === "") {
      setKategooriaViga(t("vead.kategooria_puudub"));
      return;
    }

    const id = lisaTehing({
      summa,
      tyyp: "kulu",
      kategooria,
      konto: kontoRef.current.value,
      kuupaev: kuupaevRef.current.value || tana,
      marge: margeRef.current.value
    });

    // Tühjenda vorm, sulge paneel ja näita teadet; "Võta tagasi" kustutab just lisatud tehingu
    summaRef.current.value = "";
    margeRef.current.value = "";
    setKategooria(algKategooria);
    sulge();
    naitaTeadet(t("teade.kulu_lisatud"), () => kustutaTehing(id));
  }

  return (
    <AlumineLeht avatud={avatud} sulge={sulge} pealkiri={t("tehing.uus")}>
      <form className="tehingu-vorm" onSubmit={lisa} noValidate>
        {/* Summa: suur väli keskel */}
        <label className="summa-kaart">
          <span className="summa-kaart-silt">{t("vorm.summa")}</span>
          <span className="summa-kaart-vali">
            <input ref={summaRef} inputMode="decimal" placeholder="0,00" aria-invalid={summaViga ? "true" : "false"} />
            <span className="summa-kaart-euro">€</span>
          </span>
        </label>
        {summaViga && <p className="sisend-viga" role="alert"><Ikoon nimi="viga" suurus={16} />{summaViga}</p>}

        {/* Kategooria: kõrvale keritavad ümarad nupud */}
        <div className="tehingu-kategooriad">
          <div className="tehingu-kategooriad-pais">
            <span>{t("tehing.kategooria")}</span>
            <span className="vaike">{t("tehing.kategooriaid", { count: kategooriad.length })}</span>
          </div>
          <ValikKaart
            nimi="tehingu-kategooria"
            silt={t("tehing.kategooria")}
            variant="mull"
            valikud={kategooriad.map(k => ({ vaartus: k.id, silt: t("kategooriad." + k.id, k.nimi), ikoon: k.ikoon }))}
            valitud={kategooria}
            muuda={setKategooria}
          />
          {kategooriaViga && <p className="sisend-viga" role="alert"><Ikoon nimi="viga" suurus={16} />{kategooriaViga}</p>}
        </div>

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
          <label className="tehingu-rida">
            <Ikoon nimi="kalender" suurus={20} />
            <span className="tehingu-rida-silt">{t("vorm.kuupaev")}</span>
            <input ref={kuupaevRef} type="date" defaultValue={tana} />
          </label>
          <label className="tehingu-rida">
            <Ikoon nimi="pliiats" suurus={20} />
            <span className="peidetud">{t("tehing.marge")}</span>
            <input ref={margeRef} className="tehingu-marge" placeholder={t("tehing.marge")} />
          </label>
        </div>

        <Nupp variant="pohi" type="submit">{t("tehing.kinnita")}</Nupp>
      </form>
    </AlumineLeht>
  )
}

export default LisaTehing
