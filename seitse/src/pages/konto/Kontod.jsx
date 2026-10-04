// Kontod.jsx – kontod ja kaardid /konto/kontod (disain „Kontod ja kaardid“, K3): kõigi kontode jääk kokku, KontoPakk, kontode nimekiri
// + „Lisa konto“ (KontoVorm), pangakaardid + „Lisa kaart“ (KaardiVorm), info. Kontod on eraldiseisvad: tehinguid, eelarvet ega
// arvutusi nendega ei siduta. Lisamisel Teade + „Võta tagasi“
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { EelarveContext } from "../../context/EelarveContext";
import { TeadeContext } from "../../context/TeadeContext";
import { umarda, vormindaSumma } from "../../arvutused/yldine";
import Pais from "../../components/Pais";
import Aken from "../../components/Aken";
import KontoPakk from "../../components/KontoPakk";
import KontoVorm from "../../components/KontoVorm";
import KaardiVorm from "../../components/KaardiVorm";
import AlumineLeht from "../../components/AlumineLeht";
import Ikoon from "../../components/Ikoon";
import Nupp from "../../components/Nupp";

function Kontod() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const { kontod, kaardid, lisaKonto, kustutaKonto, lisaKaart, kustutaKaart } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);

  // Lisamise paneelid
  const [kontoAvatud, setKontoAvatud] = useState(false);
  const [kaartAvatud, setKaartAvatud] = useState(false);

  // Kõigi kontode jääk kokku; kontode arv sõnana („kolmel“), kui tõlkes on
  let kokku = 0;
  kontod.forEach(konto => {
    kokku = umarda(kokku + konto.jaak);
  });
  const arv = t("kontod.arvud." + kontod.length, String(kontod.length));

  // Konto nimi id järgi (kaardi „Seotud: …“)
  function kontoNimi(id) {
    const konto = kontod.find(k => k.id === id);
    return konto ? konto.nimi : "";
  }

  // Uus konto ja kaart: paneel kinni, Teade + „Võta tagasi“
  function salvestaKonto(konto) {
    const tagasi = lisaKonto(konto);
    setKontoAvatud(false);
    naitaTeadet(t("kontod.konto_lisatud", { nimi: konto.nimi }), () => kustutaKonto(tagasi.id, tagasi.endinePohikonto));
  }
  function salvestaKaart(kaart) {
    const id = lisaKaart(kaart);
    setKaartAvatud(false);
    naitaTeadet(t("kontod.kaart_lisatud"), () => kustutaKaart(id));
  }

  return (
    <div className="leht kontod">
      <Pais pealkiri={t("kontod.pealkiri")} />

      {/* Kokku ja kontokaartide pakk */}
      <div className="kontod-kokku">
        <span className="vaike">{t("kontod.kokku", { count: kontod.length, arv })}</span>
        <span className="summa-m">{vormindaSumma(kokku, keel)}</span>
      </div>
      {kontod.length > 0 && <KontoPakk kontod={kontod} kaardid={kaardid} />}

      {/* Kontod: ikoon konto värvis, nimi, pank ·· numbrid (või käsitsi lisatud) ja põhikonto, jääk */}
      <h3 className="konto-ruhm">{t("kontod.kontod")}</h3>
      <Aken>
        {kontod.map(konto =>
          <div key={konto.id} className="kontod-rida">
            <span className={"kontod-ikoon id-" + konto.varv}><Ikoon tyyp="illustratsioon" nimi="pay" suurus={22} /></span>
            <span className="rida-tekst">
              <span className="rida-nimi">{konto.nimi}</span>
              <span className="rida-alltekst">
                {(konto.pank ? konto.pank + " ·· " + konto.numbrid : t("kontod.kasitsi")) + (konto.pohikonto ? " · " + t("kontod.pohikonto_vaike") : "")}
              </span>
            </span>
            <span className="rida-nimi">{vormindaSumma(konto.jaak, keel)}</span>
          </div>
        )}
        <Nupp variant="lisa" onClick={() => setKontoAvatud(true)}>{t("kontod.lisa_konto")}</Nupp>
      </Aken>

      {/* Pangakaardid: väike kaart seotud konto värvis, tüüp ·· numbrid, seotud konto (krediitkaardil limiit) */}
      <h3 className="konto-ruhm">{t("kontod.kaardid")}</h3>
      <Aken>
        {kaardid.map(kaart => {
          const konto = kontod.find(k => k.id === kaart.konto);
          return (
            <div key={kaart.id} className="kontod-rida">
              <span className={"kaardi-pilt id-" + (konto ? konto.varv : "hall")} aria-hidden="true"><span></span><span></span></span>
              <span className="rida-tekst">
                <span className="rida-nimi">{t("kontod." + kaart.tyyp + "kaart") + " ·· " + kaart.numbrid}</span>
                <span className="rida-alltekst">
                  {t("kontod.seotud", { konto: kontoNimi(kaart.konto) }) + (kaart.limiit ? " · " + t("kontod.limiit_tekst", { summa: vormindaSumma(kaart.limiit, keel) }) : "")}
                </span>
              </span>
            </div>
          )
        })}
        <Nupp variant="lisa" onClick={() => setKaartAvatud(true)}>{t("kontod.lisa_kaart")}</Nupp>
      </Aken>

      <p className="eksport-info">
        <Ikoon nimi="info" suurus={18} />
        {t("kontod.info")}
      </p>

      {/* Lisamise paneelid: vorm on sees ainult avatud ajal (siis on väljad iga kord algseisus) */}
      <AlumineLeht avatud={kontoAvatud} sulge={() => setKontoAvatud(false)} pealkiri={t("kontod.lisa_konto")}>
        {kontoAvatud && <KontoVorm salvesta={salvestaKonto} />}
      </AlumineLeht>
      <AlumineLeht avatud={kaartAvatud} sulge={() => setKaartAvatud(false)} pealkiri={t("kontod.lisa_kaart")}>
        {kaartAvatud && <KaardiVorm salvesta={salvestaKaart} />}
      </AlumineLeht>
    </div>
  )
}

export default Kontod
