// VeebiPais.jsx – veebi ülemine päis: logo ja kuupäev, menüü, "Lisa kulu" (nähtav alates 1024px)
import { useContext, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../context/EelarveContext";
import { menyypunktid, ilmaMenyyta } from "./menyypunktid";
import Nupp from "./Nupp";
import Ikoon from "./Ikoon";
import Taepiring from "./Taepiring";
import AlumineLeht from "./AlumineLeht";

function VeebiPais() {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const { tana } = useContext(EelarveContext);

  // "Lisa kulu" paneel avatud või kinni
  const [lisaKuluAvatud, setLisaKuluAvatud] = useState(false);

  // Ajutine: lugemata soovituste täpp, hiljem tuleb assistendist
  const lugemata = true;

  // Tänane kuupäev valitud keeles, näiteks "kolmapäev, 23. september"
  const kuupaev = new Date(tana).toLocaleDateString(i18n.language, { weekday: "long", day: "numeric", month: "long" });

  // Sisselogimisel ja alustamisel päist pole
  if (ilmaMenyyta.includes(pathname)) {
    return null;
  }

  return (
    <>
      <header className="veebi-pais">
        <div className="veebi-pais-sisu">
          {/* Vasakul logo ja tänane kuupäev */}
          <div className="veebi-pais-vasak">
            <Link to="/" aria-label={t("menyy.ylevaade")}>
              <Taepiring />
            </Link>
            <span className="veebi-kuupaev">{kuupaev}</span>
          </div>

          {/* Keskel menüü, Planeeri mull ripub päisest allapoole */}
          <nav className="veebi-menyy">
            {menyypunktid.map(punkt =>
              <NavLink
                key={punkt.aadress}
                to={punkt.aadress}
                end={punkt.aadress === "/"}
                className={({ isActive }) => "veebi-punkt" + (isActive ? " aktiivne" : "") + (punkt.mull ? " veebi-punkt-planeeri" : "")}
              >
                {punkt.mull
                  ? <span className="veebi-mull">
                      <Ikoon nimi={punkt.ikoon} suurus={28} />
                      {lugemata && <span className="tab-tapp"></span>}
                    </span>
                  : <Ikoon nimi={punkt.ikoon} suurus={20} />
                }
                {t(punkt.nimi)}
              </NavLink>
            )}
          </nav>

          {/* Paremal kiirtegevus */}
          <div className="veebi-pais-parem">
            <Nupp variant="lisa" onClick={() => setLisaKuluAvatud(true)}>{t("yldine.lisa_kulu")}</Nupp>
          </div>
        </div>
      </header>

      {/* Tehingu lisamise paneel (sisu tuleb hiljem) */}
      <AlumineLeht avatud={lisaKuluAvatud} sulge={() => setLisaKuluAvatud(false)} pealkiri={t("yldine.lisa_kulu")} />
    </>
  )
}

export default VeebiPais
