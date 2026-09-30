// EesmargiPopup.jsx – eesmärgile raha kandmise sisu (pannakse AlumineLehe sisse): eesmärk, summa kiirvalikutega, konto, eelvaade
// Leht paneb selle AlumineLehte ainult avatud ajal ({avatud && <EesmargiPopup ... />}), siis on väljad igal avamisel algseisus
import { useContext, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../context/EelarveContext";
import { TeadeContext } from "../context/TeadeContext";
import { soovitatudKanne, parastKannet } from "../arvutused/eesmargid";
import { loeSumma, protsent, vormindaSumma } from "../arvutused/yldine";
import Nupp from "./Nupp";
import Ikoon from "./Ikoon";
import Edenemisriba from "./Edenemisriba";

function EesmargiPopup({ eesmarkId, sulge }) {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const { tana, eesmargid, kontod, kanna } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);

  // Eesmärk ja valitud konto (vaikimisi põhikonto)
  const eesmark = eesmargid.find(e => e.id === eesmarkId);
  const pohikonto = kontod.find(konto => konto.pohikonto) || kontod[0];
  const [kontoId, setKontoId] = useState(pohikonto.id);
  const konto = kontod.find(k => k.id === kontoId);

  // Summa: väli loetakse useRef abil, olekus on loetud number eelvaate jaoks (vaikimisi soovitus)
  const summaRef = useRef();
  const soovitus = soovitatudKanne(eesmark, tana);
  const [summa, setSumma] = useState(soovitus > 0 ? soovitus : null);
  const [viga, setViga] = useState("");

  // Kiirvalikud: soovitus (kui on), 100 € ja 200 €
  const kiirvalikud = [100, 200].filter(vaartus => vaartus !== soovitus);

  // Eelvaade: eesmärk pärast kannet (vale või tühja summa korral praegune seis)
  const parast = parastKannet(eesmark, summa > 0 ? summa : 0, "");

  // Kiirvaliku nupust: summa väljale ja olekusse
  function valiSumma(uusSumma) {
    summaRef.current.value = uusSumma.toLocaleString(keel, { useGrouping: false });
    setSumma(uusSumma);
    setViga("");
  }

  // Kontrollib summat ja teeb kande
  function kinnita(e) {
    e.preventDefault();
    setViga("");

    const loetud = loeSumma(summaRef.current.value);
    if (loetud === null) {
      setViga(t("vead.summa_puudub"));
      return;
    }
    if (loetud <= 0) {
      setViga(t("vead.summa_positiivne"));
      return;
    }
    if (loetud > konto.jaak) {
      setViga(t("vead.jaak_vaike", { konto: konto.nimi, summa: vormindaSumma(konto.jaak, keel) }));
      return;
    }

    // Kanne, paneel kinni, teade; "Võta tagasi" kannab summa tagasi
    kanna(eesmark.id, konto.id, loetud);
    sulge();
    naitaTeadet(t("teade.kanne_tehtud", { summa: vormindaSumma(loetud, keel), eesmark: eesmark.nimi }), () => kanna(eesmark.id, konto.id, -loetud));
  }

  return (
    <form className="kanne-vorm" onSubmit={kinnita} noValidate>
      {/* Eesmärk: ikoon eesmärgi värvis, nimi ja seis */}
      <div className={"kanne-eesmark id-" + eesmark.varv}>
        <span className="eesmargi-ikoon">
          <Ikoon tyyp="illustratsioon" nimi={eesmark.ikoon} suurus={24} />
        </span>
        <span className="rida-tekst">
          <span className="rida-nimi">{eesmark.nimi}</span>
          <span className="rida-alltekst">
            {(eesmark.liikmed.length > 0 ? t("kanne.yhine") : t("kanne.isiklik")) + " · "
              + vormindaSumma(eesmark.kogutud, keel) + " / " + vormindaSumma(eesmark.sihtsumma, keel)}
          </span>
        </span>
      </div>

      {/* Summa, kiirvalikud ja konto ühes aknas */}
      <div className="kanne-aken">
        <label className="kanne-plokk">
          <span className="kanne-silt">{t("vorm.summa")}</span>
          <span className="kanne-summa">
            <input
              ref={summaRef}
              inputMode="decimal"
              placeholder="0"
              defaultValue={summa === null ? "" : summa.toLocaleString(keel, { useGrouping: false })}
              onChange={() => setSumma(loeSumma(summaRef.current.value))}
              aria-invalid={viga ? "true" : "false"}
            />
            <span className="kanne-euro">€</span>
          </span>
        </label>
        {viga && <p className="sisend-viga" role="alert"><Ikoon nimi="viga" suurus={16} />{viga}</p>}

        {/* Kiirvalikud: valitud on see, mis on praegu väljal */}
        <div className="kanne-kiirvalikud">
          {soovitus > 0 &&
            <button type="button" className={summa === soovitus ? "kanne-kiirvalik valitud" : "kanne-kiirvalik"} aria-pressed={summa === soovitus} onClick={() => valiSumma(soovitus)}>
              <span className="kanne-kiirvalik-summa">{vormindaSumma(soovitus, keel)}</span>
              <span className="kanne-kiirvalik-silt">{t("kanne.soovitus")}</span>
            </button>
          }
          {kiirvalikud.map(vaartus =>
            <button key={vaartus} type="button" className={summa === vaartus ? "kanne-kiirvalik valitud" : "kanne-kiirvalik"} aria-pressed={summa === vaartus} onClick={() => valiSumma(vaartus)}>
              <span className="kanne-kiirvalik-summa">{vormindaSumma(vaartus, keel)}</span>
            </button>
          )}
        </div>

        {/* Konto: värvitäpp, nimi (valik) ja jääk */}
        <label className="kanne-plokk">
          <span className="kanne-silt">{t("kanne.kust")}</span>
          <span className={"kanne-konto id-" + konto.varv}>
            <span className="kanne-konto-tapp"></span>
            <select value={konto.id} onChange={e => setKontoId(e.target.value)}>
              {kontod.map(k => <option key={k.id} value={k.id}>{k.nimi}</option>)}
            </select>
            <span className="kanne-konto-jaak">{vormindaSumma(konto.jaak, keel)}</span>
            <span className="rida-nool"><Ikoon nimi="edasi" suurus={18} /></span>
          </span>
        </label>

        {/* Ühisel eesmärgil: kanne läheb kasutaja panuseks */}
        {eesmark.liikmed.length > 0 &&
          <p className="kanne-markus"><Ikoon nimi="info" suurus={16} />{t("kanne.sinu_panus")}</p>
        }
      </div>

      {/* Eelvaade: seis pärast kannet eesmärgi värvis */}
      <div className={"kanne-eelvaade id-" + eesmark.varv}>
        <div className="kanne-eelvaade-rida">
          <span className="kanne-silt">{t("kanne.parast")}</span>
          <span className="kanne-eelvaade-protsent">{Math.round(protsent(parast.kogutud, eesmark.sihtsumma))}%</span>
        </div>
        <span className="kanne-eelvaade-summa">{vormindaSumma(parast.kogutud, keel) + " / " + vormindaSumma(eesmark.sihtsumma, keel)}</span>
        <Edenemisriba protsent={protsent(parast.kogutud, eesmark.sihtsumma)} variant="tume" />
      </div>

      <Nupp variant="pohi" type="submit">
        {summa > 0 ? t("kanne.kanna_summa", { summa: vormindaSumma(summa, keel) }) : t("eesmark.kanna")}
      </Nupp>
    </form>
  )
}

export default EesmargiPopup
