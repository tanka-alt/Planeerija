// Pais.jsx – alamlehe päis: tagasinupp, pealkiri ja valikuline parem nupp
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Nupp from "./Nupp";

function Pais({ pealkiri, parem }) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <header className="pais">
      {/* Tagasi eelmisele lehele */}
      <Nupp variant="ikoon" silt={t("yldine.tagasi")} onClick={() => navigate(-1)}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </Nupp>

      <h1 className="pais-pealkiri">{pealkiri}</h1>

      {parem}
    </header>
  )
}

export default Pais
