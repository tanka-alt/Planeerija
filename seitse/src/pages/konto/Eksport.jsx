// Eksport.jsx – andmete eksport /konto/eksport (disain „Ekspordi andmed“, K4): periood (see periood / 3 kuud / kõik, äpi „tänase“ järgi),
// formaat CSV, „Laadi alla“ teeb päris CSV-faili tehingutest (kuupäev, summa, tüüp, kategooria, märge). Arvutused: arvutused/eksport.js
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import { ekspordiAlgus, ekspordiTehingud, csvTekst } from "../../arvutused/eksport";
import { vormindaKuupaev } from "../../arvutused/yldine";
import { kategooriaNimi } from "../../components/kategooriaNimi";
import Pais from "../../components/Pais";
import Aken from "../../components/Aken";
import Lulitus from "../../components/Lulitus";
import Ikoon from "../../components/Ikoon";
import Nupp from "../../components/Nupp";

function Eksport() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const { tana, kasutaja, tehingud, kategooriad, arhiiv, tuluallikad } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);

  // Periood: "periood" / "3kuud" (disainis vaikimisi) / "koik"
  const [valik, setValik] = useState("3kuud");
  const valitud = ekspordiTehingud(tehingud, ekspordiAlgus(valik, tana, kasutaja.palgapaev), tana);

  // Tehingu kategooria tekstina: kulul kategooria nimi (ka kustutatud kategooria oma arhiivist), tulul tuluallika nimi või „Muu tulu“
  function kategooria(tehing) {
    if (tehing.tyyp === "kulu") {
      const leitud = kategooriad.concat(arhiiv).find(k => k.id === tehing.kategooria);
      return leitud ? kategooriaNimi(leitud, t) : tehing.kategooria;
    }
    const allikas = tuluallikad.find(a => a.id === tehing.tuluallikas);
    return allikas ? allikas.nimi : t("tehing.muu_tulu");
  }

  // CSV-fail: Blob (fail brauseri mälus) → ajutine aadress → peidetud link, mille klõps laadib faili alla; aadress vabastatakse.
  // BOM-märk (\uFEFF) faili alguses ütleb Excelile, et tekst on UTF-8 (täpitähed)
  function laadiAlla() {
    const pais = [t("eksport.kuupaev"), t("eksport.summa"), t("eksport.tyyp"), t("eksport.kategooria"), t("eksport.marge")];
    const read = valitud.map(tehing =>
      [vormindaKuupaev(tehing.kuupaev, keel), tehing.summa, t("tehing." + tehing.tyyp), kategooria(tehing), tehing.marge || ""]);
    const fail = new Blob(["\uFEFF" + csvTekst(pais, read, keel)], { type: "text/csv;charset=utf-8" });
    const aadress = URL.createObjectURL(fail);
    const link = document.createElement("a");
    link.href = aadress;
    link.download = "7-tehingud-" + tana + ".csv";
    link.click();
    URL.revokeObjectURL(aadress);
    naitaTeadet(t("eksport.alla_laaditud"));
  }

  return (
    <div className="leht eksport">
      <Pais pealkiri={t("konto.ekspordi")} />

      {/* Periood ja formaat */}
      <Aken>
        <div className="profiil-valjad">
          <div className="sisend">
            <span className="sisend-silt">{t("eksport.periood")}</span>
            <Lulitus
              silt={t("eksport.periood")}
              valikud={[
                { vaartus: "periood", silt: t("eksport.see_periood") },
                { vaartus: "3kuud", silt: t("eksport.kolm_kuud") },
                { vaartus: "koik", silt: t("eksport.koik") }
              ]}
              valitud={valik}
              muuda={setValik}
            />
          </div>
          <div className="sisend">
            <span className="sisend-silt">{t("eksport.formaat")}</span>
            <span className="sisend-vali eksport-formaat">
              CSV
              <span className="vaike">{t("eksport.formaat_tekst")}</span>
            </span>
          </div>
        </div>
      </Aken>

      {/* Mis faili tuleb */}
      <p className="eksport-info">
        <Ikoon nimi="info" suurus={18} />
        {t("eksport.info", { count: valitud.length })}
      </p>

      <Nupp variant="pohi" onClick={laadiAlla} keelatud={valitud.length === 0}>{t("eksport.laadi")}</Nupp>
    </div>
  )
}

export default Eksport
