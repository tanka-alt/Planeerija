// PysikuluVorm.jsx – püsikulu lisamise ja muutmise vorm (disain 3k, 3i), pannakse AlumineLehe sisse ainult avatud ajal (väljad algseisus).
// Valges aknas Nimi, Ikoon (IkooniValik: arve, püsikulude ikoonid disainist 2d, siis kategooriate ikoonid), Summa ja Maksepäev (1.–31. kuupäev),
// all "Lisa püsikulu" või "Salvesta"; muutmisel ka "Kustuta püsikulu".
// pysikulu = muudetav püsikulu (puudub = uus); salvesta({ nimi, ikoon, summa, maksepaev }); kustuta = valikuline funktsioon
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { loeSumma } from "../arvutused/yldine";
import { pysikuluNimi } from "./pysikuluNimi";
import Aken from "./Aken";
import Sisend from "./Sisend";
import VormiViga from "./VormiViga";
import { kerVeani } from "./kerVeani";
import Nupp from "./Nupp";
import Ikoon from "./Ikoon";
import IkooniValik from "./IkooniValik";
import { kategooriaIkoonid } from "../assets/ikoonid";

// Valitavad ikoonid: esimene on üldine (arve, vaikimisi uuel), siis püsikulude ikoonid ja kategooriate ikoonid (assets/ikoonid.js)
const PYSIKULU_IKOONID = ["kviitung", "yyr", "kommunaalid", "telefon", "tellimused", "liising", "kindlustus"];
const IKOONID = PYSIKULU_IKOONID.concat(kategooriaIkoonid.filter(nimi => !PYSIKULU_IKOONID.includes(nimi)));

// Maksepäeva valik 1–31 nagu palgapäeval
const paevad = [];
for (let i = 1; i <= 31; i++) {
  paevad.push(i);
}

function PysikuluVorm({ pysikulu, salvesta, kustuta }) {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;

  // Väljad useRef abil, vead olekus
  const nimiRef = useRef();
  const summaRef = useRef();
  const paevRef = useRef();
  const [nimiViga, setNimiViga] = useState("");
  const [summaViga, setSummaViga] = useState("");
  const [paevViga, setPaevViga] = useState("");

  // Ikoon olekus (valitud muutub kohe); vanal püsikulul, mille ikooni nimekirjas pole (näiteks "muu"), alguses arve.
  // Algne ikoon on valikus esimesena, et see oleks kinnises reas näha
  const algIkoon = pysikulu && IKOONID.includes(pysikulu.ikoon) ? pysikulu.ikoon : IKOONID[0];
  const [ikoon, setIkoon] = useState(algIkoon);
  const valikud = [algIkoon].concat(IKOONID.filter(nimi => nimi !== algIkoon));

  // Muutmisel väljad eeltäidetud (vaikimisi püsikulu nimi valitud keeles); maksepäevata (Liising, Kindlustus) tuleb päev valida
  const nimi = pysikulu ? pysikuluNimi(pysikulu, t) : "";
  const summa = pysikulu && pysikulu.summa ? pysikulu.summa.toLocaleString(keel, { useGrouping: false }) : "";
  const paevPuudub = pysikulu && !pysikulu.maksepaev;
  let algusPaev = 5;
  if (pysikulu) {
    algusPaev = pysikulu.maksepaev || "";
  }

  // Kontrollib välju ja annab andmed lehele
  function kinnita(e) {
    e.preventDefault();
    kerVeani(e);
    setNimiViga("");
    setSummaViga("");
    setPaevViga("");

    const uusNimi = nimiRef.current.value.trim();
    const uusSumma = loeSumma(summaRef.current.value);
    if (uusNimi === "") {
      setNimiViga(t("vead.nimi_tyhi"));
      return;
    }
    if (uusSumma === null) {
      setSummaViga(t("vead.summa_puudub"));
      return;
    }
    if (uusSumma <= 0) {
      setSummaViga(t("vead.summa_positiivne"));
      return;
    }
    if (paevRef.current.value === "") {
      setPaevViga(t("vead.maksepaev_puudub"));
      return;
    }

    // Nimi jääb endiseks, kui seda ei muudetud (siis tõlgitakse vaikimisi nimi ka edaspidi)
    salvesta({
      nimi: pysikulu && uusNimi === nimi ? pysikulu.nimi : uusNimi,
      ikoon,
      summa: uusSumma,
      maksepaev: Number(paevRef.current.value)
    });
  }

  return (
    <form className="pysikulu-vorm" onSubmit={kinnita} noValidate>
      <Aken>
        <Sisend ref={nimiRef} silt={t("vorm.nimi")} vaartus={nimi} kohatait={t("pysikulud.nimi_naide")} viga={nimiViga} kohustuslik />

        {/* Ikoon: üks rida (püsikulu algne ikoon esimesena), lõpus "+" näitab kõiki nagu kategooria vormis */}
        <IkooniValik ikoonid={valikud} valitud={ikoon} muuda={setIkoon} silt={t("pysikulud.ikoon")} nimed="pysikulud.ikoonid." />
        <div className="pysikulu-vorm-read">
          <Sisend ref={summaRef} silt={t("vorm.summa")} klaviatuur="decimal" lopp="€" vaartus={summa} viga={summaViga} kohustuslik />

          {/* Maksepäev: brauseri valik, nool paremal */}
          <label className="sisend">
            <span className="sisend-silt">{t("pysikulud.maksepaev")}<span className="kohustuslik" aria-hidden="true"> *</span></span>
            <span className={paevViga ? "sisend-vali sisend-vali-viga" : "sisend-vali"}>
              <select ref={paevRef} defaultValue={algusPaev} aria-invalid={paevViga ? "true" : "false"} aria-required="true">
                {paevPuudub && <option value="" disabled>{t("pysikulud.vali_paev")}</option>}
                {paevad.map(paev => <option key={paev} value={paev}>{t("pysikulud.maksepaev_valik", { paev })}</option>)}
              </select>
              <span className="sisend-lopp"><Ikoon nimi="alla" suurus={18} /></span>
            </span>
            {paevViga &&
              <span className="sisend-viga">
                <Ikoon nimi="viga" suurus={16} />
                {paevViga}
              </span>
            }
          </label>
        </div>
      </Aken>

      <VormiViga viga={nimiViga || summaViga || paevViga} />
      <Nupp variant="pohi" type="submit">{pysikulu ? t("pysikulud.salvesta") : t("pysikulud.lisa")}</Nupp>
      {kustuta &&
        <Nupp variant="tekst" onClick={kustuta}><Ikoon nimi="kustuta" suurus={18} />{t("pysikulud.kustuta")}</Nupp>
      }
    </form>
  )
}

export default PysikuluVorm
