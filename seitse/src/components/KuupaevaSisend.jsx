// KuupaevaSisend.jsx – kuupäeva väli kujul pp.kk.aaaa (inglise keeles pp/kk/aaaa), sõltumata brauseri keelest.
// Nähtav on tavaline tekstiväli (klaviatuur ja ekraanilugeja kasutavad seda), paremal kalendrinupp, mis avab AlumineLehes
// meie oma Kalendri. Valikuline nupp: kuupäeva saab alati ka kirjutada.
// vaartus = "aaaa-kk-pp" või ""; muuda(uus): "aaaa-kk-pp", "" (tühi) või "vale" (kirjutatud, aga sellist kuupäeva pole)
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { loeKuupaev, vormindaKuupaev } from "../arvutused/yldine";
import AlumineLeht from "./AlumineLeht";
import Kalender from "./Kalender";
import Ikoon from "./Ikoon";

function KuupaevaSisend({ silt, vaartus, muuda, viga }) {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const tekstRef = useRef();

  // Kalendri paneel: null = kinni, muidu avamise hetkel väljal olnud kuupäev ("aaaa-kk-pp" või "")
  const [kalender, setKalender] = useState(null);

  // Kirjutamisel: tühi, õige kuupäev või "vale" (viga näidatakse alles salvestamisel)
  function kirjutati() {
    const tekst = tekstRef.current.value.trim();
    if (tekst === "") {
      muuda("");
      return;
    }
    muuda(loeKuupaev(tekst) || "vale");
  }

  // Väljalt lahkudes õige kuupäev ühtlasele kujule (3.6.2027 → 03.06.2027)
  function lahkus() {
    const iso = loeKuupaev(tekstRef.current.value);
    if (iso) {
      tekstRef.current.value = vormindaKuupaev(iso, keel);
    }
  }

  // Kalendrist valitud: tekstiväljale meie kujul, paneel sulgub
  function valitiKalendrist(iso) {
    tekstRef.current.value = vormindaKuupaev(iso, keel);
    muuda(iso);
    setKalender(null);
  }

  return (
    <div className="sisend">
      <label className="sisend-silt" htmlFor="kuupaev-tekst">{silt}</label>
      <span className={viga ? "sisend-vali sisend-vali-viga" : "sisend-vali"}>
        <input
          id="kuupaev-tekst"
          ref={tekstRef}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          defaultValue={vaartus ? vormindaKuupaev(vaartus, keel) : ""}
          placeholder={t("kuupaev.kuju")}
          aria-describedby="kuupaev-vihje"
          aria-invalid={viga ? "true" : "false"}
          onChange={kirjutati}
          onBlur={lahkus}
        />
        <span id="kuupaev-vihje" className="peidetud">{t("kuupaev.vihje")}</span>
        <button type="button" className="kuupaeva-nupp" aria-label={t("kuupaev.ava_kalender")} onClick={() => setKalender(loeKuupaev(tekstRef.current.value) || "")}>
          <Ikoon nimi="kalender" suurus={18} />
        </button>
      </span>

      {viga &&
        <span className="sisend-viga">
          <Ikoon nimi="viga" suurus={16} />
          {viga}
        </span>
      }

      {/* Kalender alt avanevas paneelis (ainult avatud ajal, siis algab iga kord välja kuupäevast) */}
      <AlumineLeht avatud={kalender !== null} sulge={() => setKalender(null)} pealkiri={silt}>
        {kalender !== null && <Kalender valitud={kalender} vali={valitiKalendrist} />}
      </AlumineLeht>
    </div>
  )
}

export default KuupaevaSisend
