// Eesmargid.jsx – kõikide eesmärkide nimekiri (Kõik / Minu / Ühised), all "Uus eesmärk"
import { useContext, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { DEMOREZIIM } from "../../seaded";
import { EelarveContext } from "../../context/EelarveContext";
import { eesmargiStaatus } from "../../arvutused/eesmargid";
import { protsent } from "../../arvutused/yldine";
import Pais from "../../components/Pais";
import Nupp from "../../components/Nupp";
import Silt from "../../components/Silt";
import Ikoon from "../../components/Ikoon";
import EesmargiKaart from "../../components/EesmargiKaart";
import Lulitus from "../../components/Lulitus";
import TuhiOlek from "../../components/TuhiOlek";

function Eesmargid() {
  const { t } = useTranslation();
  const andmed = useContext(EelarveContext);
  const tana = andmed.tana;

  // Demorežiimis näitab aadress /eesmargid?olek=tyhi tühja olekut (eesmärke pole), andmeid ei muudeta
  const [otsing] = useSearchParams();
  const eesmargid = DEMOREZIIM && otsing.get("olek") === "tyhi" ? [] : andmed.eesmargid;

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

  return (
    <div className="leht eesmargid">
      <Pais
        pealkiri={t("eesmargid.pealkiri")}
        parem={<Nupp variant="ikoon" silt={t("yldine.menyy")}><Ikoon nimi="menyy" suurus={20} /></Nupp>}
      />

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

      {/* Valikus pole ühtegi eesmärki */}
      {naidatavad.length === 0 &&
        <TuhiOlek ikoon="buy" pealkiri={t("eesmargid.valikus_pole")} tekst={t("eesmargid.valikus_pole_tekst")} />
      }

      {/* Valitud eesmärgid kaartidena, iga kaart viib detailile */}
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
          staatus={eesmargiStaatus(eesmark, tana)}
          liikmed={eesmark.liikmed}
        />
      )}

      {/* Uue eesmärgi loomine tuleb etapis 2, seni keelatud */}
      <Nupp variant="lisa" keelatud>
        {t("eesmargid.uus")}
        <Silt variant="tulekul">{t("yldine.tulekul")}</Silt>
      </Nupp>
    </div>
  )
}

export default Eesmargid
