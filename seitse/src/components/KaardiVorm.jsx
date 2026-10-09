// KaardiVorm.jsx – pangakaardi lisamine (disain „Lisa kaart“, K3), AlumineLehe sisse ainult avatud ajal: deebet / krediit,
// viimased 4 numbrit, seotud konto (vaikimisi põhikonto), krediitkaardil limiit. Kontroll: täpselt 4 numbrit, krediitkaardil limiit > 0.
// salvesta({ tyyp, numbrid, konto, limiit })
import { useContext, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../context/EelarveContext";
import { loeSumma } from "../arvutused/yldine";
import Aken from "./Aken";
import Sisend from "./Sisend";
import VormiViga from "./VormiViga";
import { kerVeani } from "./kerVeani";
import Lulitus from "./Lulitus";
import Ikoon from "./Ikoon";
import Nupp from "./Nupp";

function KaardiVorm({ salvesta }) {
  const { t } = useTranslation();
  const { kontod } = useContext(EelarveContext);
  const numbridRef = useRef();
  const kontoRef = useRef();
  const limiitRef = useRef();
  const [tyyp, setTyyp] = useState("deebet");
  const [vead, setVead] = useState({});
  const pohikonto = kontod.find(konto => konto.pohikonto) || kontod[0];

  // Kontrollib välju ja annab kaardi lehele
  function lisa(e) {
    e.preventDefault();
    kerVeani(e);
    const numbrid = numbridRef.current.value.trim();
    const limiit = tyyp === "krediit" ? loeSumma(limiitRef.current.value) : null;
    setVead({});
    if (!/^[0-9]{4}$/.test(numbrid)) {
      setVead({ numbrid: t("vead.neli_numbrit") });
      return;
    }
    if (tyyp === "krediit" && !(limiit > 0)) {
      setVead({ limiit: t("vead.summa_positiivne") });
      return;
    }
    salvesta({ tyyp, numbrid, konto: kontoRef.current.value, limiit });
  }

  return (
    <form className="konto-vorm" onSubmit={lisa} noValidate>
      <Aken>
        <div className="profiil-valjad">
          <div className="sisend">
            <span className="sisend-silt">{t("kontod.tyyp")}</span>
            <Lulitus silt={t("kontod.tyyp")} valitud={tyyp} muuda={setTyyp}
              valikud={[{ vaartus: "deebet", silt: t("kontod.deebet") }, { vaartus: "krediit", silt: t("kontod.krediit") }]} />
          </div>

          <Sisend silt={t("kontod.neli_numbrit")} ref={numbridRef} klaviatuur="numeric" kohatait="5521" viga={vead.numbrid} kohustuslik />

          {/* Seotud konto: brauseri valik, nool paremal */}
          <label className="sisend">
            <span className="sisend-silt">{t("kontod.seotud_konto")}</span>
            <span className="sisend-vali">
              <select ref={kontoRef} defaultValue={pohikonto ? pohikonto.id : ""}>
                {kontod.map(konto => <option key={konto.id} value={konto.id}>{konto.nimi}</option>)}
              </select>
              <span className="sisend-lopp"><Ikoon nimi="alla" suurus={18} /></span>
            </span>
          </label>

          {tyyp === "krediit" &&
            <Sisend silt={t("kontod.limiit")} ref={limiitRef} klaviatuur="decimal" kohatait="1 000" lopp="€" viga={vead.limiit} kohustuslik />
          }
        </div>
      </Aken>

      <p className="eksport-info">
        <Ikoon nimi="info" suurus={18} />
        {t("kontod.kaart_info")}
      </p>

      <VormiViga viga={vead.numbrid || vead.limiit} />
      <Nupp variant="pohi" type="submit">{t("kontod.lisa_kaart")}</Nupp>
    </form>
  )
}

export default KaardiVorm
