// TabRiba.jsx – mobiili ujuv alumine menüü (peidetud alates 1024px)
import { useContext } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../context/EelarveContext";
import { menyypunktid, tabRibaPeidus, onAktiivne } from "./menyypunktid";
import Ikoon from "./Ikoon";

function TabRiba() {
  const { t } = useTranslation();
  const { pathname } = useLocation();

  // Lugemata soovituste täpp Planeeri mullil (Provider arvutab assistendi soovitustest)
  const { lugemata } = useContext(EelarveContext);

  // Sisselogimisel, alustamisel ja planeerija voos (va tulemus) menüüd pole
  if (tabRibaPeidus(pathname)) {
    return null;
  }

  return (
    <>
      {/* Valge hajumine riba taga: sama tingimus mis ribal, ilma ribata ka hajumist pole */}
      <div className="tab-riba-hajumine" aria-hidden="true"></div>

      <nav className="tab-riba">
        {menyypunktid.map(punkt =>
          <NavLink
            key={punkt.aadress}
            to={punkt.aadress}
            end={punkt.aadress === "/"}
            className={({ isActive }) => "tab-punkt" + (onAktiivne(punkt, isActive, pathname) ? " aktiivne" : "") + (punkt.mull ? " tab-punkt-planeeri" : "")}
          >
            {/* Planeeri on mull koos lugemata soovituste täpiga, teised tavaline ikoon */}
            {punkt.mull
              ? <span className="tab-mull">
                  <Ikoon nimi={punkt.ikoon} suurus={26} />
                  {lugemata && <span className="tab-tapp"></span>}
                </span>
              : <Ikoon nimi={punkt.ikoon} />
            }
            {t(punkt.nimi)}
          </NavLink>
        )}
      </nav>
    </>
  )
}

export default TabRiba
