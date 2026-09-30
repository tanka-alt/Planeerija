// TabRiba.jsx – mobiili ujuv alumine menüü (peidetud alates 1024px)
import { NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { menyypunktid, ilmaMenyyta } from "./menyypunktid";
import Ikoon from "./Ikoon";

function TabRiba() {
  const { t } = useTranslation();
  const { pathname } = useLocation();

  // Ajutine: lugemata soovituste täpp, hiljem tuleb assistendist
  const lugemata = true;

  // Sisselogimisel ja alustamisel menüüd pole
  if (ilmaMenyyta.some(aadress => pathname.startsWith(aadress))) {
    return null;
  }

  return (
    <nav className="tab-riba">
      {menyypunktid.map(punkt =>
        <NavLink
          key={punkt.aadress}
          to={punkt.aadress}
          end={punkt.aadress === "/"}
          className={({ isActive }) => "tab-punkt" + (isActive ? " aktiivne" : "") + (punkt.mull ? " tab-punkt-planeeri" : "")}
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
  )
}

export default TabRiba
