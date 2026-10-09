// Kuumakse.jsx – eesmärgi lehe aken pärast esimest kannet (kogutud > 0): soovituslik kuumakse või muu summa,
// Planeerija kommentaar (graafikus või kui palju on vaja) ja nupp, mis avab kandmise paneeli valitud summaga.
// Enne esimest kannet on lehel "Soovituslik sissemakse". kanna(summa) = ava kandmise paneel; children = peatus, ajutine lisa, vihjerida.
// soovitusegaLehel = lehel on Planeerija soovituse kast (R3, R7): siis graafikust maas kommentaari pole (sama sisu on soovituses)
import { useContext, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { soovitatudKanne, puudu, eesmargiStaatus, kuinePlaan } from "../../arvutused/eesmargid";
import { vormindaSumma, loeSumma } from "../../arvutused/yldine";
import Aken from "../../components/Aken";
import Sisend from "../../components/Sisend";
import Nupp from "../../components/Nupp";
import { kerVeani } from "../../components/kerVeani";
import Taepiring from "../../components/Taepiring";

function Kuumakse({ eesmark, kanna, soovitusegaLehel, children }) {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const { tana } = useContext(EelarveContext);

  // Soovituslik kuumakse (ühisel kasutaja osa, üles täiseurole) ja puuduolev summa
  const soovitus = soovitatudKanne(eesmark, tana);
  const puuduSumma = puudu(eesmark.sihtsumma, eesmark.kogutud);

  // Kui palju kanda: "soovitus" või "muu" (summa kirjutatakse ise); soovituseta (tähtajata, plaan 0) kohe "muu"
  const [valik, setValik] = useState(soovitus > 0 ? "soovitus" : "muu");
  const [viga, setViga] = useState("");
  const muuRef = useRef();

  // Planeerija kommentaar: graafikus, graafikust maas (kui palju kuus vaja; soovituse kasti korral pole), tähtajata, peatatud või eesmärk täis
  const staatus = eesmargiStaatus(eesmark, tana);
  const puuduTekst = vormindaSumma(puuduSumma, keel);
  let kommentaar = t("kuumakse.graafikus", { puudu: puuduTekst });
  if (staatus === "veidi_maas" || staatus === "maas") {
    kommentaar = soovitusegaLehel ? null : t("kuumakse.maas", { vajalik: vormindaSumma(soovitus, keel), plaanis: vormindaSumma(kuinePlaan(eesmark, tana), keel), puudu: puuduTekst });
  }
  if (staatus === null) {
    kommentaar = t("kuumakse.tahtajata", { puudu: puuduTekst });
  }
  if (staatus === "peatatud") {
    kommentaar = t("kuumakse.peatatud", { puudu: puuduTekst });
  }
  if (puuduSumma === 0) {
    kommentaar = t("eesmark.vahepunkt_4");
  }

  // Nupust: soovitus või kirjutatud summa (> 0) kandmise paneeli
  function kannaValitud(e) {
    kerVeani(e);
    setViga("");
    if (valik === "soovitus") {
      kanna(soovitus);
      return;
    }
    const summa = loeSumma(muuRef.current.value);
    if (summa === null || summa <= 0) {
      setViga(t("vead.summa_positiivne"));
      return;
    }
    kanna(summa);
  }

  return (
    <Aken pealkiri={t("kuumakse.pealkiri")} info={t("info.sissemakse")}>
      {/* Kui palju kanda: soovituslik kuumakse või "Muu" (summa käsitsi). Soovituseta (tähtajata eesmärk) valikut pole, ainult summa väli */}
      <div className="kuumakse-osa">
        {soovitus > 0 &&
          <div className="kanne-kiirvalikud">
            <button type="button" className={valik === "soovitus" ? "kanne-kiirvalik valitud" : "kanne-kiirvalik"} aria-pressed={valik === "soovitus"} onClick={() => { setValik("soovitus"); setViga(""); }}>
              <span className="kanne-kiirvalik-summa">{vormindaSumma(soovitus, keel)}</span>
              <span className="kanne-kiirvalik-silt">{t("kuumakse.soovitus")}</span>
            </button>
            <button type="button" className={valik === "muu" ? "kanne-kiirvalik valitud" : "kanne-kiirvalik"} aria-pressed={valik === "muu"} onClick={() => setValik("muu")}>
              <span className="kanne-kiirvalik-summa">{t("kuumakse.muu")}</span>
              <span className="kanne-kiirvalik-silt">{t("kuumakse.sisesta_ise")}</span>
            </button>
          </div>
        }
        {valik === "muu" && <Sisend ref={muuRef} silt={t("vorm.summa")} klaviatuur="decimal" kohatait="0,00" lopp="€" viga={viga} kohustuslik />}
      </div>

      {/* Planeerija kommentaar väikese logoga */}
      {kommentaar &&
        <p className="kuumakse-kommentaar">
          <Taepiring suurus={20} />
          <span>{kommentaar}</span>
        </p>
      }

      {children}

      <Nupp variant="pohi" onClick={kannaValitud}>
        {valik === "soovitus" ? t("kanne.kanna_summa", { summa: vormindaSumma(soovitus, keel) }) : t("eesmark.kanna")}
      </Nupp>
    </Aken>
  )
}

export default Kuumakse
