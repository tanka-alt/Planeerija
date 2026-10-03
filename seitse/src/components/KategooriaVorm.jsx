// KategooriaVorm.jsx – kategooria lisamine ja muutmine (disain 3u), pannakse AlumineLehe sisse ainult avatud ajal (väljad algseisus).
// Valges aknas Nimi, Ikoon (4 nähtaval + "+" näitab kõiki), Limiit perioodis; all eelvaade "Kasutamata raha muutub 165 € → 115 €"
// ja pehme hoiatus, kui limiidid kokku läheksid üle vaba raha (salvestada saab ikka). ainultLimiit = ainult limiidi väli ("Muuda limiiti").
// kategooria = muudetav kategooria (puudub = uus); salvesta({ nimi, ikoon, limiit })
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

// Kategooriate joonikoonid (failist assets/ikoonid.js); vormis on näha üks rida, rea lõpus "+" näitab kõiki.
// "muu" (kolm täppi) pole valikus, aga vaikekategooria "Muu" näitab seda edasi
const IKOONID = ["toit", "valjas_soomine", "transport", "meelelahutus", "riided", "yyr", "aed", "remont", "majapidamine", "tehnika", "moobel",
  "haridus", "tervis", "lemmikloomad", "sport", "kingitus", "liising", "telefon", "kviitung", "silt", "raha"];

function KategooriaVorm({ kategooria, ainultLimiit, salvesta }) {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const { tana, kategooriad, tuluallikad, pysikulud, eesmargid } = useContext(EelarveContext);

  // Nimi useRef abil; ikoon ja limiit olekus (eelvaade muutub kirjutamise ajal)
  const nimiRef = useRef();
  const nimi = kategooria ? kategooriaNimi(kategooria, t) : "";
  const [ikoon, setIkoon] = useState(kategooria ? kategooria.ikoon : IKOONID[0]);
  const [koikIkoonid, setKoikIkoonid] = useState(false);
  const [limiitTekst, setLimiitTekst] = useState(kategooria ? kategooria.limiit.toLocaleString(keel, { useGrouping: false }) : "");
  const [nimiViga, setNimiViga] = useState("");
  const [limiitViga, setLimiitViga] = useState("");

  // Kasutamata raha praegu ja pärast (arvutused: vaba raha − limiidid − enda sissemaksed eesmärkidele)
  const vaba = vabaRaha(sissetulek(tuluallikad), pysikuludKokku(pysikulud));
  const kasutamata = kasutamataRaha(vaba, kategooriad, eesmargid, tana);
  const limiit = loeSumma(limiitTekst);
  const moju = limiidiMoju(vaba, kategooriad, kasutamata, kategooria ? kategooria.id : null, limiit > 0 ? limiit : 0);

  // Ikoonide järjekord: muudetava kategooria algne ikoon esimesena (siis on see kinnises reas näha), siis teised.
  // Kinnises olekus näitab CSS ainult esimest rida (teised read on peidus), lõpus "+"
  const algIkoon = kategooria ? kategooria.ikoon : IKOONID[0];
  const valikud = [algIkoon].concat(IKOONID.filter(valik => valik !== algIkoon));

  // Kontrollib välju ja annab andmed lehele
  function kinnita(e) {
    e.preventDefault();
    setNimiViga("");
    setLimiitViga("");

    const uusNimi = ainultLimiit ? nimi : nimiRef.current.value.trim();
    if (uusNimi === "") {
      setNimiViga(t("vead.nimi_tyhi"));
      return;
    }
    if (limiit === null) {
      setLimiitViga(t("vead.summa_puudub"));
      return;
    }
    if (limiit <= 0) {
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
            <Sisend ref={nimiRef} silt={t("vorm.nimi")} vaartus={nimi} kohatait={t("kategooriad_leht.nimi_naide")} viga={nimiViga} />

            {/* Ikoon: 52px ringid, valitul õhuke tume rõngas sees, teised kahvatumad; üks rida, lõpus "+" näitab kõiki */}
            <div className="sisend">
              <span className="sisend-silt">{t("kategooriad_leht.ikoon")}</span>
              <div className={koikIkoonid ? "kategooriavorm-ikoonid" : "kategooriavorm-ikoonid kinni"} role="group" aria-label={t("kategooriad_leht.ikoon")}>
                <div className="kategooriavorm-ikoonid-rida">
                  {valikud.map(valik =>
                    <button key={valik} type="button" className={valik === ikoon ? "kategooriavorm-ikoon valitud" : "kategooriavorm-ikoon"} aria-pressed={valik === ikoon}
                      aria-label={t("kategooriad_leht.ikoonid." + valik, valik)} onClick={() => setIkoon(valik)}>
                      <Ikoon nimi={valik} suurus={22} />
                    </button>
                  )}
                </div>
                {!koikIkoonid &&
                  <button type="button" className="kategooriavorm-ikoon lisa" aria-label={t("kategooriad_leht.koik_ikoonid")} onClick={() => setKoikIkoonid(true)}>
                    <Ikoon nimi="pluss" suurus={20} />
                  </button>
                }
              </div>
            </div>
          </>
        }

        <Sisend
          silt={ainultLimiit ? t("kategooriad_leht.uus_limiit") : t("kategooriad_leht.limiit")}
          klaviatuur="decimal"
          lopp="€"
          vaartus={limiitTekst}
          muuda={setLimiitTekst}
          viga={limiitViga}
        />

        {/* Eelvaade: kasutamata raha enne ja pärast; üle vaba raha pehme hoiatus */}
        <p className="kategooriavorm-eelvaade">
          <span>{t("kategooriad_leht.kasutamata_muutub")}</span>
          <span className="kategooriavorm-eelvaade-summad">
            {vormindaSumma(kasutamata, keel)}
            <Ikoon nimi="nool" suurus={16} />
            <strong>{vormindaSumma(moju.parast, keel)}</strong>
          </span>
        </p>
        {moju.uleVaba &&
          <p className="kategooriavorm-hoiatus">
            <Ikoon nimi="info" suurus={16} />
            {t("kategooriad_leht.ule_vaba")}
          </p>
        }
      </Aken>

      <Nupp variant="pohi" type="submit">{kategooria ? t("kategooriad_leht.salvesta") : t("kategooriad_leht.lisa")}</Nupp>
    </form>
  )
}

export default KategooriaVorm
