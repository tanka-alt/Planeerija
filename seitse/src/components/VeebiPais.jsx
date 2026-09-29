// VeebiPais.jsx – veebi ülemine päis: logo ja kuupäev, menüü, "Lisa kulu" (nähtav alates 1024px)
import { useContext } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../context/EelarveContext";
import { menyypunktid, ilmaMenyyta } from "./menyypunktid";
import Nupp from "./Nupp";

function VeebiPais() {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const { tana } = useContext(EelarveContext);

  // Ajutine: lugemata soovituste täpp, hiljem tuleb assistendist
  const lugemata = true;

  // Tänane kuupäev valitud keeles, näiteks "kolmapäev, 23. september"
  const kuupaev = new Date(tana).toLocaleDateString(i18n.language, { weekday: "long", day: "numeric", month: "long" });

  // Sisselogimisel ja alustamisel päist pole
  if (ilmaMenyyta.includes(pathname)) {
    return null;
  }

  return (
    <header className="veebi-pais">
      <div className="veebi-pais-sisu">
        {/* Vasakul logo ja tänane kuupäev */}
        <div className="veebi-pais-vasak">
          <Link to="/" aria-label={t("menyy.ylevaade")}>
            <svg className="logo" width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
              <circle className="logo-tume" cx="18" cy="4" r="1.6" />
              <circle className="logo-tume" cx="23.36" cy="5.07" r="1.6" />
              <circle className="logo-tume" cx="27.9" cy="8.1" r="1.6" />
              <circle className="logo-tume" cx="30.93" cy="12.64" r="1.6" />
              <circle className="logo-tume" cx="32" cy="18" r="1.6" />
              <circle className="logo-tume" cx="30.93" cy="23.36" r="1.6" />
              <circle cx="27.9" cy="27.9" r="1.6" />
              <circle cx="23.36" cy="30.93" r="1.6" />
              <circle cx="18" cy="32" r="1.6" />
              <circle cx="12.64" cy="30.93" r="1.6" />
              <circle cx="8.1" cy="27.9" r="1.6" />
              <circle cx="5.07" cy="23.36" r="1.6" />
              <circle cx="4" cy="18" r="1.6" />
              <circle cx="5.07" cy="12.64" r="1.6" />
              <circle cx="8.1" cy="8.1" r="1.6" />
              <circle cx="12.64" cy="5.07" r="1.6" />
              <circle className="logo-keskus" cx="18" cy="18" r="8" />
            </svg>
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
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{punkt.ikoon}</svg>
                    {lugemata && <span className="tab-tapp"></span>}
                  </span>
                : <svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{punkt.ikoon}</svg>
              }
              {t(punkt.nimi)}
            </NavLink>
          )}
        </nav>

        {/* Paremal kiirtegevus */}
        <div className="veebi-pais-parem">
          <Nupp variant="lisa">{t("yldine.lisa_kulu")}</Nupp>
        </div>
      </div>
    </header>
  )
}

export default VeebiPais
