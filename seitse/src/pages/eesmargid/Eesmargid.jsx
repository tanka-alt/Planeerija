// Eesmargid.jsx – kõikide eesmärkide nimekiri (Kõik / Minu / Ühised)
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { kuidTahtajani, vajalikSissemakse, plaanitudKokku, staatus } from "../../arvutused/eesmargid";
import { protsent } from "../../arvutused/yldine";
import EesmargiKaart from "../../components/EesmargiKaart";
import Lulitus from "../../components/Lulitus";

function Eesmargid() {
  const { t } = useTranslation();
  const { tana, eesmargid } = useContext(EelarveContext);

  // Lülituse valik: "koik", "minu" (isiklikud, liikmeteta) või "yhised" (liikmetega)
  const [filter, setFilter] = useState("koik");
  const naidatavad = eesmargid.filter(eesmark => {
    if (filter === "minu") {
      return eesmark.liikmed.length === 0;
    }
    if (filter === "yhised") {
      return eesmark.liikmed.length > 0;
    }
    return true;
  });

  // Staatus ainult tähtajaga eesmärgil: plaanitud sissemakse võrreldes vajalikuga
  function eesmargiStaatus(eesmark) {
    if (!eesmark.tahtaeg) {
      return null;
    }
    const kuid = kuidTahtajani(tana, eesmark.tahtaeg);
    return staatus(plaanitudKokku(eesmark), vajalikSissemakse(eesmark.sihtsumma, eesmark.kogutud, kuid));
  }

  return (
    <div className="leht">
      <h1>{t("eesmargid.pealkiri")}</h1>

      {/* Kõik / Minu / Ühised */}
      <Lulitus
        silt={t("eesmargid.filter")}
        valikud={[
          { vaartus: "koik", silt: t("eesmargid.koik") },
          { vaartus: "minu", silt: t("eesmargid.minu") },
          { vaartus: "yhised", silt: t("eesmargid.yhised") }
        ]}
        valitud={filter}
        muuda={setFilter}
      />

      {/* Valitud eesmärgid kaartidena */}
      {naidatavad.length === 0 && <p className="vaike">{t("eesmargid.valikus_pole")}</p>}
      {naidatavad.map(eesmark =>
        <EesmargiKaart
          key={eesmark.id}
          id={eesmark.id}
          nimi={eesmark.nimi}
          ikoon={eesmark.ikoon}
          varv={eesmark.varv}
          pilt={eesmark.pilt}
          kogutud={eesmark.kogutud}
          sihtsumma={eesmark.sihtsumma}
          protsent={protsent(eesmark.kogutud, eesmark.sihtsumma)}
          tahtaeg={eesmark.tahtaeg}
          staatus={eesmargiStaatus(eesmark)}
          liikmed={eesmark.liikmed}
        />
      )}
    </div>
  )
}

export default Eesmargid
