// TabRiba.jsx – mobiili ujuv alumine menüü (peidetud alates 1024px)
import { NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

// Aktiivsel punktil on lisaks klass "aktiivne"
function klass({ isActive }) {
  return isActive ? "tab-punkt aktiivne" : "tab-punkt";
}

function TabRiba() {
  const { t } = useTranslation();
  const { pathname } = useLocation();

  // Ajutine: lugemata soovituste täpp, hiljem tuleb assistendist
  const lugemata = true;

  // Sisselogimisel ja alustamisel menüüd pole
  if (pathname === "/sisselogimine" || pathname === "/alustamine") {
    return null;
  }

  return (
    <nav className="tab-riba">
      <NavLink to="/" end className={klass}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
        </svg>
        {t("menyy.ylevaade")}
      </NavLink>

      <NavLink to="/eelarve" className={klass}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 12A9 9 0 1 1 12 3v9z" />
        </svg>
        {t("menyy.eelarve")}
      </NavLink>

      {/* Planeeri: keskmine mull, lugemata soovituste korral täpp */}
      <NavLink to="/planeeri" className={({ isActive }) => klass({ isActive }) + " tab-punkt-planeeri"}>
        <span className="tab-mull">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="m15.5 8.5-2 5-5 2 2-5z" />
          </svg>
          {lugemata && <span className="tab-tapp"></span>}
        </span>
        {t("menyy.planeeri")}
      </NavLink>

      <NavLink to="/eesmargid" className={klass}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1" />
        </svg>
        {t("menyy.eesmargid")}
      </NavLink>

      <NavLink to="/konto" className={klass}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
        </svg>
        {t("menyy.konto")}
      </NavLink>
    </nav>
  )
}

export default TabRiba
