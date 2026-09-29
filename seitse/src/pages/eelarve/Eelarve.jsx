// Eelarve.jsx – perioodi kulud ja tulud, kategooriad
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { periood, kulutatudKategoorias, ulePlaani } from "../../arvutused/eelarve";
import { protsent } from "../../arvutused/yldine";
import KategooriaRuut from "../../components/KategooriaRuut";

function Eelarve() {
  const { t } = useTranslation();
  const { tana, kasutaja, kategooriad, tehingud } = useContext(EelarveContext);

  // Praegune palgaperiood, näiteks 10.09–09.10
  const { algus, lopp } = periood(tana, kasutaja.palgapaev);

  return (
    <div className="leht">
      <h1>{t("eelarve.pealkiri")}</h1>

      {/* Kategooriad kahes veerus. Vaikekategooria nimi tõlgitakse, enda lisatud kategoorial on nimi andmetes */}
      <h3>{t("eelarve.kategooriad")}</h3>
      <div className="kategooriad-ruudustik">
        {kategooriad.map(kategooria => {
          const kulutatud = kulutatudKategoorias(tehingud, kategooria.id, algus, lopp);
          return (
            <KategooriaRuut
              key={kategooria.id}
              id={kategooria.id}
              ikoon={kategooria.ikoon}
              nimi={t("kategooriad." + kategooria.id, kategooria.nimi)}
              kulutatud={kulutatud}
              limiit={kategooria.limiit}
              protsent={protsent(kulutatud, kategooria.limiit)}
              ule={ulePlaani(kulutatud, kategooria.limiit)}
            />
          )
        })}
      </div>
    </div>
  )
}

export default Eelarve
