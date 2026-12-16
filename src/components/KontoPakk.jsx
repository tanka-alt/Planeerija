// KontoPakk.jsx – kontokaardid virnas (disain „Kontod ja kaardid“, K3). Kinniselt on ees põhikonto (nimi, pank ·· viimased numbrid,
// jääk, kaartide arv) ja taga kuni kaks kontot ribana (nimi ja jääk); puudutus avab paki (kõik kaardid täies suuruses üksteise all),
// uus puudutus paneb kinni. Kaardinumbreid ei näidata. Värvid tulevad konto identiteedivärvist (.id-...)
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { vormindaSumma } from "../arvutused/yldine";
import Ikoon from "./Ikoon";

// Kaardi kõrgus ja nihked (px): kinniselt on iga tagumine 32px kõrgemal ja mõlemalt poolt 12px kitsam, avatult 12px vahega
const KORGUS = 150;
const NIHE = 32;
const VAHE = 12;

function KontoPakk({ kontod, kaardid }) {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const [avatud, setAvatud] = useState(false);

  // Järjekord tagant ette: teised kontod nimekirjale vastupidi (põhikonto taga on nimekirja järgmine), kõige ees põhikonto;
  // kinniselt on näha kuni 3 eesmist
  const jarjest = kontod.filter(konto => !konto.pohikonto).reverse().concat(kontod.filter(konto => konto.pohikonto));
  const naha = Math.min(jarjest.length, 3);
  const peidus = jarjest.length - naha;

  // Kaardi asukoht: avatult üksteise all (põhikonto üleval, siis nimekirja järjekorras); kinniselt eesmised virnas,
  // ülejäänud kõige tagumise taga peidus
  function asukoht(indeks) {
    if (avatud) {
      return { top: (jarjest.length - 1 - indeks) * (KORGUS + VAHE), left: 0, right: 0 };
    }
    const tagant = Math.max(indeks - peidus, 0);
    const kitsam = (naha - 1 - tagant) * VAHE;
    return { top: tagant * NIHE, left: kitsam, right: kitsam, opacity: indeks < peidus ? 0 : 1 };
  }
  const korgus = avatud ? jarjest.length * (KORGUS + VAHE) - VAHE : (naha - 1) * NIHE + KORGUS;

  return (
    <button type="button" className={avatud ? "konto-pakk avatud" : "konto-pakk"} style={{ height: korgus }} aria-expanded={avatud}
      onClick={() => setAvatud(!avatud)}>
      {jarjest.map((konto, indeks) => {
        const kaarte = kaardid.filter(kaart => kaart.konto === konto.id).length;
        const taielik = avatud || indeks === jarjest.length - 1;
        return (
          <span key={konto.id} className={"konto-kaart id-" + konto.varv} style={asukoht(indeks)}>
            {taielik
              ? <>
                  {/* Üleval nimi ja pank (käsitsi lisatud kontol tekst), paremal ikoon; all jääk ja kaartide arv */}
                  <span className="konto-kaart-rida">
                    <span className="konto-kaart-nimi">
                      <span className="rida-nimi">{konto.nimi}</span>
                      <span className="konto-kaart-pank">{konto.pank ? konto.pank + " ·· " + konto.numbrid : t("kontod.kasitsi")}</span>
                    </span>
                    <span className="konto-kaart-ikoon"><Ikoon tyyp="illustratsioon" nimi="pay" suurus={24} /></span>
                  </span>
                  <span className="konto-kaart-rida">
                    <span className="konto-kaart-nimi">
                      <span className="konto-kaart-pank">{t("kontod.jaak")}</span>
                      <span className="summa-m">{vormindaSumma(konto.jaak, keel)}</span>
                    </span>
                    {kaarte > 0 && <span className="konto-kaart-kaarte">{t("kontod.kaarte", { count: kaarte })}</span>}
                  </span>
                </>
              : <span className="konto-kaart-riba">
                  <span>{konto.nimi}</span>
                  <span>{vormindaSumma(konto.jaak, keel)}</span>
                </span>
            }
          </span>
        )
      })}
    </button>
  )
}

export default KontoPakk
