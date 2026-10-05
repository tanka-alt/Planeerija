// IkooniValik.jsx – joonikooni valik vormis: 52px ringid, kinniselt on näha üks rida ja selle lõpus "+", mis näitab kõiki.
// Valitul õhuke tume rõngas sees, teised kahvatumad. KategooriaVorm ja PysikuluVorm
// ikoonid = ikoonide nimed (esimesed on kinnises reas näha), valitud, muuda(ikoon), silt = välja silt,
// nimed = tõlkevõtme algus ikooni nimele ekraanilugejale (puudub → kategooria ikoonide nimed)
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Ikoon from "./Ikoon";

function IkooniValik({ ikoonid, valitud, muuda, silt, nimed = "kategooriad_leht.ikoonid." }) {
  const { t } = useTranslation();

  // Kas kõik ikoonid on näha (kinniselt peidab CSS teised read)
  const [koik, setKoik] = useState(false);

  return (
    <div className="sisend">
      <span className="sisend-silt">{silt}</span>
      <div className={koik ? "ikoonivalik" : "ikoonivalik kinni"} role="group" aria-label={silt}>
        <div className="ikoonivalik-rida">
          {ikoonid.map(ikoon =>
            <button key={ikoon} type="button" className={ikoon === valitud ? "ikoonivalik-ikoon valitud" : "ikoonivalik-ikoon"} aria-pressed={ikoon === valitud}
              aria-label={t([nimed + ikoon, "kategooriad_leht.ikoonid." + ikoon], ikoon)} onClick={() => muuda(ikoon)}>
              <Ikoon nimi={ikoon} suurus={22} />
            </button>
          )}
        </div>
        {!koik &&
          <button type="button" className="ikoonivalik-ikoon lisa" aria-label={t("kategooriad_leht.koik_ikoonid")} onClick={() => setKoik(true)}>
            <Ikoon nimi="pluss" suurus={20} />
          </button>
        }
      </div>
    </div>
  )
}

export default IkooniValik
