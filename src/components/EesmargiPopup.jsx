// EesmargiPopup.jsx – eesmärgile raha kandmise sisu (pannakse AlumineLehe sisse): eesmärk, summa kiirvalikutega, konto, eelvaade
// algSumma = valikuline algne summa (eesmärgi lehe kuumakse aknast), muidu soovitus
// valja = väljakanne: raha eesmärgilt kontole (kiirvalik "kõik", konto "Kuhu"); ühisel eesmärgil, kus on teisi liikmeid, saadetakse taotlus
// Leht paneb selle AlumineLehte ainult avatud ajal ({avatud && <EesmargiPopup ... />}), siis on väljad igal avamisel algseisus
import { useContext, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../context/EelarveContext";
import { TeadeContext } from "../context/TeadeContext";
import { soovitatudKanne, parastKannet, maxValjakanne, vajabNousolekut, parastValjakannet, onYhine, puudu } from "../arvutused/eesmargid";
import { loeSumma, protsent, vormindaSumma } from "../arvutused/yldine";
import Nupp from "./Nupp";
import VormiViga from "./VormiViga";
import { kerVeani } from "./kerVeani";
import Ikoon from "./Ikoon";
import Edenemisriba from "./Edenemisriba";

function EesmargiPopup({ eesmarkId, sulge, valja, algSumma }) {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const navigate = useNavigate();
  const { tana, kasutaja, eesmargid, kontod, kanna, taotleValjakannet } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);

  // Eesmärk ja valitud konto (vaikimisi põhikonto)
  const eesmark = eesmargid.find(e => e.id === eesmarkId);
  const pohikonto = kontod.find(konto => konto.pohikonto) || kontod[0];
  const [kontoId, setKontoId] = useState(pohikonto.id);
  const konto = kontod.find(k => k.id === kontoId);

  // Väljakandel: kui palju saab välja võtta (isiklikul kogutud, ühisel oma panus) ja kas on vaja liikmete nõusolekut
  const kandja = kasutaja.nimi.split(" ")[0];
  const max = valja ? maxValjakanne(eesmark, kandja) : 0;
  const nousolek = valja && vajabNousolekut(eesmark);

  // Summa: väli loetakse useRef abil, olekus on loetud number eelvaate jaoks (kandmisel vaikimisi soovitus, väljakandel tühi)
  const summaRef = useRef();
  const soovitus = valja ? 0 : soovitatudKanne(eesmark, tana);
  const [viga, setViga] = useState("");

  // Kandmise ülempiir: eesmärgist puudu olev summa (100%-ni). Suurem summa muudetakse selleks ja lahtri alla tuleb teade
  const puuduSumma = puudu(eesmark.sihtsumma, eesmark.kogutud);
  const alg = algSumma || (soovitus > 0 ? soovitus : null);
  const [summa, setSumma] = useState(alg !== null && alg > puuduSumma ? puuduSumma : alg);
  const [piiratud, setPiiratud] = useState(alg !== null && alg > puuduSumma ? t("kanne.piiratud", { summa: vormindaSumma(puuduSumma, keel) }) : "");

  // Kiirvalikud: kandmisel soovitus (kui on), 100 € ja 200 €; väljakandel "kõik", 100 € ja 200 € (kui need on väiksemad)
  let kiirvalikud = [100, 200].filter(vaartus => vaartus !== soovitus);
  if (valja) {
    kiirvalikud = [100, 200].filter(vaartus => vaartus < max);
  }

  // Eelvaade: eesmärk pärast kannet või väljakannet (vale või tühja summa korral praegune seis)
  let parast = parastKannet(eesmark, summa > 0 ? summa : 0, "");
  if (valja) {
    parast = parastValjakannet(eesmark, summa > 0 ? Math.min(summa, max) : 0, kandja);
  }

  // Nupu tekst: kandmine, väljakanne või taotlus (summaga, kui see on sisestatud)
  let nupuTekst = summa > 0 ? t("kanne.kanna_summa", { summa: vormindaSumma(summa, keel) }) : t("eesmark.kanna");
  if (valja) {
    nupuTekst = summa > 0 ? t("kanne.valja_summa", { summa: vormindaSumma(summa, keel) }) : t("eesmark.valja");
  }
  if (nousolek) {
    nupuTekst = t("kanne.saada_taotlus");
  }

  // Kiirvaliku nupust või kirjutades: summa väljale ja olekusse; kandmisel üle puuduoleva summa → puuduolev summa + teade
  function valiSumma(uusSumma, kirjutati) {
    setViga("");
    if (!valja && uusSumma > puuduSumma) {
      summaRef.current.value = puuduSumma.toLocaleString(keel, { useGrouping: false });
      setSumma(puuduSumma);
      setPiiratud(t("kanne.piiratud", { summa: vormindaSumma(puuduSumma, keel) }));
      return;
    }
    if (!kirjutati) {
      summaRef.current.value = uusSumma.toLocaleString(keel, { useGrouping: false });
    }
    setSumma(uusSumma);
    setPiiratud("");
  }

  // Kontrollib summat ja teeb kande
  function kinnita(e) {
    e.preventDefault();
    kerVeani(e);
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
    if (valja && loetud > max) {
      setViga(t(onYhine(eesmark) ? "vead.valja_panus" : "vead.valja_isiklik", { summa: vormindaSumma(max, keel) }));
      return;
    }
    if (!valja && loetud > konto.jaak) {
      setViga(t("vead.jaak_vaike", { konto: konto.nimi, summa: vormindaSumma(konto.jaak, keel) }));
      return;
    }

    // Väljakanne teiste liikmetega eesmärgilt: taotlus jääb ootele, "Võta tagasi" tühistab selle
    if (nousolek) {
      taotleValjakannet(eesmark.id, { summa: loetud, konto: konto.id, kuupaev: tana });
      sulge();
      naitaTeadet(t("teade.taotlus_saadetud"), () => taotleValjakannet(eesmark.id, null));
      return;
    }

    // Väljakanne kohe: raha eesmärgilt kontole (kanne vastupidises suunas); "Võta tagasi" kannab summa eesmärgile tagasi
    if (valja) {
      kanna(eesmark.id, konto.id, -loetud);
      sulge();
      naitaTeadet(t("teade.valjakanne_tehtud", { summa: vormindaSumma(loetud, keel), konto: konto.nimi }), () => kanna(eesmark.id, konto.id, loetud));
      return;
    }

    // Kanne, paneel kinni, kinnituse aken (Kantud.jsx: täpiring eesmärgi värvis, uus seis, "Võta tagasi")
    kanna(eesmark.id, konto.id, loetud);
    sulge();
    navigate("/eesmargid/" + eesmark.id + "/kantud", { state: { summa: loetud, konto: konto.id } });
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
            {(onYhine(eesmark) ? t("kanne.yhine") : t("kanne.isiklik")) + " · "
              + vormindaSumma(eesmark.kogutud, keel) + " / " + vormindaSumma(eesmark.sihtsumma, keel)}
          </span>
        </span>
      </div>

      {/* Summa, kiirvalikud ja konto ühes aknas */}
      <div className="kanne-aken">
        <label className="kanne-plokk">
          <span className="kanne-silt">{t("vorm.summa")}<span className="kohustuslik" aria-hidden="true"> *</span></span>
          <span className="kanne-summa">
            <input
              ref={summaRef}
              inputMode="decimal"
              placeholder="0,00"
              defaultValue={summa === null ? "" : summa.toLocaleString(keel, { useGrouping: false })}
              onChange={() => valiSumma(loeSumma(summaRef.current.value), true)}
              aria-invalid={viga ? "true" : "false"}
              aria-required="true"
            />
            <span className="kanne-euro">€</span>
          </span>
        </label>
        {viga && <p className="sisend-viga" role="alert"><Ikoon nimi="viga" suurus={16} />{viga}</p>}
        {piiratud && <p className="kanne-markus" role="status"><Ikoon nimi="info" suurus={16} />{piiratud}</p>}

        {/* Kiirvalikud: valitud on see, mis on praegu väljal */}
        <div className="kanne-kiirvalikud">
          {valja && max > 0 &&
            <button type="button" className={summa === max ? "kanne-kiirvalik valitud" : "kanne-kiirvalik"} aria-pressed={summa === max} onClick={() => valiSumma(max)}>
              <span className="kanne-kiirvalik-summa">{vormindaSumma(max, keel)}</span>
              <span className="kanne-kiirvalik-silt">{t("kanne.koik")}</span>
            </button>
          }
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

        {/* Konto: värvitäpp, nimi, jääk ja nool; nähtamatu valik katab kogu rea, nii et igale poole vajutades avaneb kontode valik */}
        <label className="kanne-plokk">
          <span className="kanne-silt">{valja ? t("kanne.kuhu") : t("kanne.kust")}</span>
          <span className={"kanne-konto id-" + konto.varv}>
            <span className="kanne-konto-tapp"></span>
            <span className="kanne-konto-nimi">{konto.nimi}</span>
            <span className="kanne-konto-jaak">{vormindaSumma(konto.jaak, keel)}</span>
            <span className="rida-nool"><Ikoon nimi="edasi" suurus={18} /></span>
            <select value={konto.id} onChange={e => setKontoId(e.target.value)}>
              {kontod.map(k => <option key={k.id} value={k.id}>{k.nimi}</option>)}
            </select>
          </span>
        </label>

        {/* Ühisel eesmärgil: kanne läheb kasutaja panuseks; väljakandel teiste liikmetega on vaja nende nõusolekut */}
        {!valja && onYhine(eesmark) &&
          <p className="kanne-markus"><Ikoon nimi="info" suurus={16} />{t("kanne.sinu_panus")}</p>
        }
        {nousolek &&
          <p className="kanne-markus"><Ikoon nimi="info" suurus={16} />{t("kanne.nousolek")}</p>
        }
      </div>

      {/* Eelvaade: seis pärast kannet eesmärgi värvis */}
      <div className={"kanne-eelvaade id-" + eesmark.varv}>
        <div className="kanne-eelvaade-rida">
          <span className="kanne-silt">{valja ? t("kanne.parast_valja") : t("kanne.parast")}</span>
          <span className="kanne-eelvaade-protsent">{Math.round(protsent(parast.kogutud, eesmark.sihtsumma))}%</span>
        </div>
        <span className="kanne-eelvaade-summa">{vormindaSumma(parast.kogutud, keel) + " / " + vormindaSumma(eesmark.sihtsumma, keel)}</span>
        <Edenemisriba protsent={protsent(parast.kogutud, eesmark.sihtsumma)} variant="tume" />
      </div>

      <VormiViga viga={viga} />
      <Nupp variant="pohi" type="submit">{nupuTekst}</Nupp>
    </form>
  )
}

export default EesmargiPopup
