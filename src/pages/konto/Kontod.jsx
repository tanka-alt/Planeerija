// Kontod.jsx – kontod ja kaardid /konto/kontod (disain „Kontod ja kaardid“, K3): kõigi kontode jääk kokku, KontoPakk, kontode nimekiri
// + „Lisa konto“ (KontoVorm), pangakaardid + „Lisa kaart“ (KaardiVorm), info. Kontod on eraldiseisvad: tehinguid, eelarvet ega
// arvutusi nendega ei siduta. Rea ristike kustutab konto (koos kaartidega; viimast kontot mitte, põhikonto asemele tuleb järgmine)
// või kaardi pärast kinnitust.
// Lisamisel ja kustutamisel Teade + „Võta tagasi“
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
import KinnitusDialoog from "../../components/KinnitusDialoog";
import Ikoon from "../../components/Ikoon";
import Nupp from "../../components/Nupp";

function Kontod() {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const { kontod, kaardid, lisaKonto, kustutaKonto, lisaKaart, kustutaKaart, eemaldaKonto, taastaKonto, taastaKaart } = useContext(EelarveContext);
  const { naitaTeadet } = useContext(TeadeContext);

  // Lisamise paneelid
  const [kontoAvatud, setKontoAvatud] = useState(false);
  const [kaartAvatud, setKaartAvatud] = useState(false);

  // Kustutamise kinnitus: { konto } või { kaart }, null = kinni
  const [kustutatav, setKustutatav] = useState(null);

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

  // Kustutamine pärast kinnitust; Teade + „Võta tagasi“ (konto samale kohale koos kaartidega)
  function kustuta() {
    if (kustutatav.konto) {
      const tagasi = eemaldaKonto(kustutatav.konto.id);
      naitaTeadet(t("kontod.konto_kustutatud", { nimi: tagasi.konto.nimi }), () => taastaKonto(tagasi));
    } else {
      kustutaKaart(kustutatav.kaart.id);
      naitaTeadet(t("kontod.kaart_kustutatud"), () => taastaKaart(kustutatav.kaart));
    }
    setKustutatav(null);
  }

  // Kinnituse tekst: kontol mitu kaarti kaob koos sellega; põhikonto kustutamisel, milline konto saab põhikontoks
  const seotudKaarte = kustutatav && kustutatav.konto ? kaardid.filter(k => k.konto === kustutatav.konto.id).length : 0;
  const uusPohikonto = kustutatav && kustutatav.konto && kustutatav.konto.pohikonto ? kontod.find(k => k.id !== kustutatav.konto.id) : null;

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
            {kontod.length > 1 &&
              <button type="button" className="kontod-kustuta" aria-label={t("kontod.kustuta_konto", { nimi: konto.nimi })} onClick={() => setKustutatav({ konto })}>
                <Ikoon nimi="sulge" suurus={14} />
              </button>
            }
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
              <button type="button" className="kontod-kustuta" aria-label={t("kontod.kustuta_kaart")} onClick={() => setKustutatav({ kaart })}>
                <Ikoon nimi="sulge" suurus={14} />
              </button>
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
      {/* Kustutamise kinnitus, pöördumatu tegevus: hoiatusikoon */}
      <KinnitusDialoog
        avatud={kustutatav !== null}
        sulge={() => setKustutatav(null)}
        pealkiri={kustutatav && kustutatav.konto ? t("kontod.kustuta_konto_pealkiri", { nimi: kustutatav.konto.nimi }) : t("kontod.kustuta_kaart_pealkiri")}
        tekst={kustutatav && kustutatav.konto ? t("kontod.kustuta_konto_tekst", { count: seotudKaarte }) + (uusPohikonto ? " " + t("kontod.uus_pohikonto", { nimi: uusPohikonto.nimi }) : "") : t("kontod.kustuta_kaart_tekst")}
        kinnitaSilt={t("kontod.kustuta")}
        kinnita={kustuta}
        hoiatus
      />
      <AlumineLeht avatud={kaartAvatud} sulge={() => setKaartAvatud(false)} pealkiri={t("kontod.lisa_kaart")}>
        {kaartAvatud && <KaardiVorm salvesta={salvestaKaart} />}
      </AlumineLeht>
    </div>
  )
}

export default Kontod
