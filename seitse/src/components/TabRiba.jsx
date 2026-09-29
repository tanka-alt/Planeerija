// TabRiba.jsx – mobiili ujuv alumine menüü (peidetud alates 1024px)
import { NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { menyypunktid, ilmaMenyyta } from "./menyypunktid";

function TabRiba() {
  const { t } = useTranslation();
  const { pathname } = useLocation();

  // Ajutine: lugemata soovituste täpp, hiljem tuleb assistendist
  const lugemata = true;

  // Sisselogimisel ja alustamisel menüüd pole
  if (ilmaMenyyta.includes(pathname)) {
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
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{punkt.ikoon}</svg>
                {lugemata && <span className="tab-tapp"></span>}
              </span>
            : <svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{punkt.ikoon}</svg>
          }
          {t(punkt.nimi)}
        </NavLink>
      )}
    </nav>
  )
}

export default TabRiba
