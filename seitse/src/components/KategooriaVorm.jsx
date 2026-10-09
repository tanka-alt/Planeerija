// KategooriaVorm.jsx – kategooria lisamine ja muutmine (disain 3u), pannakse AlumineLehe sisse ainult avatud ajal (väljad algseisus).
// Valges aknas Nimi, Ikoon (4 nähtaval + "+" näitab kõiki), Limiit perioodis (valikuline: tühi = limiit null ehk limiteerimata,
// kategooria on siis ainult kulude jälgimiseks); all eelvaade "Kasutamata raha muutub 165 € → 115 €"
// ja pehme hoiatus, kui limiidid kokku läheksid üle vaba raha (salvestada saab ikka). ainultLimiit = ainult limiidi väli ("Muuda limiiti").
// kategooria = muudetav kategooria (puudub = uus); salvesta({ nimi, ikoon, limiit }); kustuta = valikuline funktsioon ("Kustuta eelarve");
// eelvaateta = ilma kasutamata raha eelvaate ja hoiatuseta (onboarding: Contexti numbrid pole veel kasutaja omad)
import { useContext, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../context/EelarveContext";
import { sissetulek, pysikuludKokku, vabaRaha, limiidiMoju } from "../arvutused/eelarve";
import { kasutamataRaha } from "../arvutused/planeerija";
import { loeSumma, vormindaSumma } from "../arvutused/yldine";
import { kategooriaNimi } from "./kategooriaNimi";
import Aken from "./Aken";
import Sisend from "./Sisend";
import Nupp from "./Nupp";
import Ikoon from "./Ikoon";
import IkooniValik from "./IkooniValik";
import VormiViga from "./VormiViga";
import { kerVeani } from "./kerVeani";
import { kategooriaIkoonid } from "../assets/ikoonid";

// Kategooriate joonikoonid (assets/ikoonid.js); vormis on näha üks rida, rea lõpus "+" näitab kõiki
const IKOONID = kategooriaIkoonid;

function KategooriaVorm({ kategooria, ainultLimiit, eelvaateta, salvesta, kustuta }) {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const { tana, kategooriad, tuluallikad, pysikulud, eesmargid } = useContext(EelarveContext);

  // Nimi useRef abil; ikoon ja limiit olekus (eelvaade muutub kirjutamise ajal)
  const nimiRef = useRef();
  const nimi = kategooria ? kategooriaNimi(kategooria, t) : "";
  const [ikoon, setIkoon] = useState(kategooria ? kategooria.ikoon : IKOONID[0]);
  const [limiitTekst, setLimiitTekst] = useState(kategooria && typeof kategooria.limiit === "number" ? kategooria.limiit.toLocaleString(keel, { useGrouping: false }) : "");
  const [nimiViga, setNimiViga] = useState("");
  const [limiitViga, setLimiitViga] = useState("");

  // Kasutamata raha praegu ja pärast (arvutused: vaba raha − limiidid − enda sissemaksed eesmärkidele)
  const vaba = vabaRaha(sissetulek(tuluallikad), pysikuludKokku(pysikulud));
  const kasutamata = kasutamataRaha(vaba, kategooriad, eesmargid, tana);
  const limiidita = limiitTekst.trim() === "";
  const limiit = limiidita ? null : loeSumma(limiitTekst);
  const moju = limiidiMoju(vaba, kategooriad, kasutamata, kategooria ? kategooria.id : null, limiit > 0 ? limiit : 0);

  // Ikoonide järjekord: muudetava kategooria algne ikoon esimesena (siis on see kinnises reas näha), siis teised.
  // Kinnises olekus näitab CSS ainult esimest rida (teised read on peidus), lõpus "+"
  const algIkoon = kategooria ? kategooria.ikoon : IKOONID[0];
  const valikud = [algIkoon].concat(IKOONID.filter(valik => valik !== algIkoon));

  // Kontrollib välju ja annab andmed lehele
  function kinnita(e) {
    e.preventDefault();
    kerVeani(e);
    setNimiViga("");
    setLimiitViga("");

    const uusNimi = ainultLimiit ? nimi : nimiRef.current.value.trim();
    if (uusNimi === "") {
      setNimiViga(t("vead.nimi_tyhi"));
      return;
    }
    // Tühi limiit on lubatud (limiteerimata); kirjutatud limiit peab olema arv > 0
    if (!limiidita && limiit === null) {
      setLimiitViga(t("vead.summa_arv"));
      return;
    }
    if (!limiidita && limiit <= 0) {
      setLimiitViga(t("vead.summa_positiivne"));
      return;
    }

    // Nimi jääb endiseks, kui seda ei muudetud (siis tõlgitakse vaikimisi nimi ka edaspidi)
    salvesta({
      nimi: kategooria && uusNimi === nimi ? kategooria.nimi : uusNimi,
      ikoon,
      limiit
    });
  }

  return (
    <form className="kategooria-vorm" onSubmit={kinnita} noValidate>
      <Aken>
        {!ainultLimiit &&
          <>
            <Sisend ref={nimiRef} silt={t("vorm.nimi")} vaartus={nimi} kohatait={t("kategooriad_leht.nimi_naide")} viga={nimiViga} kohustuslik />

            {/* Ikoon: üks rida, lõpus "+" näitab kõiki */}
            <IkooniValik ikoonid={valikud} valitud={ikoon} muuda={setIkoon} silt={t("kategooriad_leht.ikoon")} />
          </>
        }

        <Sisend
          silt={(ainultLimiit ? t("kategooriad_leht.uus_limiit") : t("kategooriad_leht.limiit")) + " (" + t("vorm.valikuline") + ")"}
          klaviatuur="decimal"
          lopp="€"
          vaartus={limiitTekst}
          kohatait={t("kategooriad_leht.limiteerimata")}
          muuda={setLimiitTekst}
          viga={limiitViga}
        />
        <p className="vaike kategooriavorm-markus">{t("kategooriad_leht.limiidita_markus")}</p>

        {/* Eelvaade: kasutamata raha enne ja pärast; üle vaba raha pehme hoiatus */}
        {!eelvaateta &&
          <p className="kategooriavorm-eelvaade">
            <span>{t("kategooriad_leht.kasutamata_muutub")}</span>
            <span className="kategooriavorm-eelvaade-summad">
              {vormindaSumma(kasutamata, keel)}
              <Ikoon nimi="nool" suurus={16} />
              <strong>{vormindaSumma(moju.parast, keel)}</strong>
            </span>
          </p>
        }
        {!eelvaateta && moju.uleVaba &&
          <p className="kategooriavorm-hoiatus">
            <Ikoon nimi="info" suurus={16} />
            {t("kategooriad_leht.ule_vaba")}
          </p>
        }
      </Aken>

      <VormiViga viga={nimiViga || limiitViga} />
      <Nupp variant="pohi" type="submit">{kategooria ? t("kategooriad_leht.salvesta") : t("kategooriad_leht.lisa")}</Nupp>
      {kustuta &&
        <Nupp variant="tekst" onClick={kustuta}><Ikoon nimi="kustuta" suurus={18} />{t("kategooriad_leht.kustuta")}</Nupp>
      }
    </form>
  )
}

export default KategooriaVorm
