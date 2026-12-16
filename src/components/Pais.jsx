// Pais.jsx – alamlehe päis: tagasinupp, pealkiri ja valikuline parem nupp
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Nupp from "./Nupp";
import Ikoon from "./Ikoon";

function Pais({ pealkiri, parem }) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <header className="pais">
      {/* Tagasi eelmisele lehele */}
      <Nupp variant="ikoon" silt={t("yldine.tagasi")} onClick={() => navigate(-1)}>
        <Ikoon nimi="tagasi" suurus={20} />
      </Nupp>

      <h1 className="pais-pealkiri">{pealkiri}</h1>

      {parem}
    </header>
  )
}

export default Pais
