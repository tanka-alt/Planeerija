// Eesmargid.jsx – kõikide eesmärkide nimekiri (Kõik / Minu / Ühised), all "Uus eesmärk"; eesmärkideta tühi olek kiirvalikutega (2j)
import { useContext, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { DEMOREZIIM } from "../../seaded";
import { EelarveContext } from "../../context/EelarveContext";
import { eesmargiStaatus, onYhine, onPeatatud } from "../../arvutused/eesmargid";
import { protsent } from "../../arvutused/yldine";
import Pais from "../../components/Pais";
import Nupp from "../../components/Nupp";
import Ikoon from "../../components/Ikoon";
import EesmargiKaart from "../../components/EesmargiKaart";
import Lulitus from "../../components/Lulitus";
import TuhiOlek from "../../components/TuhiOlek";
import PlaneerijaSoovitusKast from "../../components/PlaneerijaSoovitusKast";

function Eesmargid() {
  const { t } = useTranslation();
  const andmed = useContext(EelarveContext);
  const tana = andmed.tana;

  // Demorežiimis näitab aadress /eesmargid?olek=tyhi tühja olekut (eesmärke pole), andmeid ei muudeta
  const [otsing] = useSearchParams();
  const eesmargid = DEMOREZIIM && otsing.get("olek") === "tyhi" ? [] : andmed.eesmargid;

  // Lülituse valik: "koik", "minu" (liitunud liikmeid pole, ka siis, kui kutsed on ootel) või "yhised" (vähemalt üks liitunud liige)
  const [filter, setFilter] = useState("koik");
  const naidatavad = eesmargid.filter(eesmark => {
    if (filter === "minu") {
      return !onYhine(eesmark);
    }
    if (filter === "yhised") {
      return onYhine(eesmark);
    }
    return true;
  });

  return (
    <div className="leht eesmargid">
      <Pais
        pealkiri={t("eesmargid.pealkiri")}
        parem={<Nupp variant="ikoon" silt={t("eesmargid.uus")} to="/eesmargid/uus"><Ikoon nimi="pluss" suurus={20} /></Nupp>}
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

      {/* Eesmärke pole üldse (2j): kiirvalikud ja "Loo esimene eesmärk" */}
      {eesmargid.length === 0 &&
        <TuhiOlek ikoonid={["burn", "buy", "caffeinate"]} pealkiri={t("eesmargid.tyhi_pealkiri")} tekst={t("eesmargid.tyhi_tekst")} nupp={t("eesmargid.loo_esimene")} to="/eesmargid/uus">
          <div className="eesmargid-kiirvalikud">
            {[["puhvrifond", "cover", "roosa"], ["reis", "fly", "eukalypt"], ["auto", "car", "mauve"]].map(([nimi, ikoon, varv]) =>
              <Link key={nimi} to={"/eesmargid/uus?nimi=" + t("valik." + nimi) + "&ikoon=" + ikoon} className={"eesmargid-kiirvalik id-" + varv}>
                <span className="valik-ikoon"><Ikoon tyyp="illustratsioon" nimi={ikoon} suurus={24} /></span>
                {t("valik." + nimi)}
              </Link>
            )}
          </div>
        </TuhiOlek>
      }

      {/* Eesmärke on, aga valitud filtris pole ühtegi */}
      {eesmargid.length > 0 && naidatavad.length === 0 &&
        <TuhiOlek ikoon="buy" pealkiri={t("eesmargid.valikus_pole")} tekst={t("eesmargid.valikus_pole_tekst")} />
      }

      {/* Valitud eesmärgid kaartidena, iga kaart viib detailile; kaardi all selle eesmärgi Planeerija soovitus (R3 või R7).
          Veebis kolm veergu (8 Veeb Eesmärgid), kaart ja soovitus on ühes plokis */}
      <div className="eesmargid-kaardid">
        {naidatavad.map(eesmark => {
          const soovitus = andmed.aktiivsedSoovitused.find(el => el.id === "r3-" + eesmark.id || el.id === "r7-" + eesmark.id);
          return (
            <div key={eesmark.id} className="eesmargid-plokk">
              <EesmargiKaart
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
                peatatudKuni={onPeatatud(eesmark, tana) ? eesmark.peatatudKuni : null}
                liikmed={eesmark.liikmed}
                kutseid={(eesmark.kutsutud || []).filter(kutsutu => kutsutu.olek !== "tagasi_lykatud").length}
              />
              {soovitus && <PlaneerijaSoovitusKast soovitus={soovitus} />}
            </div>
          )
        })}
      </div>

      {/* Uus eesmärk ainult mobiilis (veebis on päises "+"); kui eesmärke pole, on nupp tühja oleku all */}
      {eesmargid.length > 0 &&
        <div className="eesmargid-uus">
          <Nupp variant="lisa" to="/eesmargid/uus">{t("eesmargid.uus")}</Nupp>
        </div>
      }
    </div>
  )
}

export default Eesmargid
