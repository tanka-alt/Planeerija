// VeebiPais.jsx – veebi ülemine päis: logo ja kuupäev, menüü, "Lisa kulu" ja profiilipilt (link Kontole) (nähtav alates 1024px)
import { useContext, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../context/EelarveContext";
import { menyypunktid, ilmaMenyyta, onAktiivne } from "./menyypunktid";
import Nupp from "./Nupp";
import Ikoon from "./Ikoon";
import Taepiring from "./Taepiring";
import LisaTehing from "./LisaTehing";
import { pildiAadress } from "./pildiAadress";

function VeebiPais() {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const { tana, lugemata, kasutaja, kategooriad } = useContext(EelarveContext);

  // "Lisa kulu" paneel avatud või kinni
  const [lisaKuluAvatud, setLisaKuluAvatud] = useState(false);

  // "Lisa kulu": eelarveteta viib eelarvete lehele (kulu lisamiseks on vaja eelarvet), muidu avab tehingu paneeli
  const navigate = useNavigate();
  function lisaKulu() {
    if (kategooriad.length === 0) {
      navigate("/kategooriad", { state: { kuluJaoks: true } });
      return;
    }
    setLisaKuluAvatud(true);
  }

  // Tänane kuupäev valitud keeles, näiteks "kolmapäev, 23. september"
  const kuupaev = new Date(tana).toLocaleDateString(i18n.language, { weekday: "long", day: "numeric", month: "long" });

  // Sisselogimisel ja alustamisel päist pole
  if (ilmaMenyyta.some(aadress => pathname.startsWith(aadress))) {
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
                className={({ isActive }) => "veebi-punkt" + (onAktiivne(punkt, isActive, pathname) ? " aktiivne" : "") + (punkt.mull ? " veebi-punkt-planeeri" : "")}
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

          {/* Paremal kiirtegevus ja profiilipilt (pildita esitäht kasutaja värvis), mis viib Kontole */}
          <div className="veebi-pais-parem">
            <Nupp variant="lisa" onClick={lisaKulu}>{t("yldine.lisa_kulu")}</Nupp>
            <Link to="/konto" className="veebi-profiil" aria-label={t("menyy.konto")}>
              {kasutaja.pilt
                ? <img src={pildiAadress(kasutaja.pilt)} alt="" />
                : <span className={"konto-taht id-" + kasutaja.varv} aria-hidden="true">{kasutaja.nimi.slice(0, 1)}</span>
              }
            </Link>
          </div>
        </div>
      </header>

      {/* Tehingu lisamise paneel */}
      <LisaTehing avatud={lisaKuluAvatud} sulge={() => setLisaKuluAvatud(false)} />
    </>
  )
}

export default VeebiPais
