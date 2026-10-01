// KuupaevaSisend.jsx – kuupäeva väli kujul pp.kk.aaaa (inglise keeles pp/kk/aaaa), sõltumata brauseri keelest.
// Nähtav on tavaline tekstiväli (klaviatuur ja ekraanilugeja kasutavad seda), paremal kalendrinupp, mis avab brauseri kuupäevavalija
// peidetud väljast (showPicker()). Valikuline nupp: kuupäeva saab alati ka kirjutada.
// vaartus = "aaaa-kk-pp" või ""; muuda(uus): "aaaa-kk-pp", "" (tühi) või "vale" (kirjutatud, aga sellist kuupäeva pole)
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { loeKuupaev, vormindaKuupaev } from "../arvutused/yldine";
import Ikoon from "./Ikoon";

function KuupaevaSisend({ silt, vaartus, muuda, viga }) {
  const { t, i18n } = useTranslation();
  const keel = i18n.language;
  const tekstRef = useRef();
  const kalenderRef = useRef();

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

  // Kalendrinupp: peidetud kuupäevaväli saab praeguse väärtuse ja avab brauseri valija
  function avaKalender() {
    const iso = loeKuupaev(tekstRef.current.value);
    kalenderRef.current.value = iso || "";
    if (kalenderRef.current.showPicker) {
      kalenderRef.current.showPicker();
    } else {
      kalenderRef.current.click();
    }
  }

  // Kalendrist valitud: tekstiväljale meie kujul
  function valitiKalendrist() {
    const iso = kalenderRef.current.value;
    if (iso) {
      tekstRef.current.value = vormindaKuupaev(iso, keel);
      muuda(iso);
    }
  }

  return (
    <div className="sisend">
      <label className="sisend-silt" htmlFor="kuupaev-tekst">{silt}</label>
      <span className={viga ? "sisend-vali sisend-vali-viga kuupaeva-vali" : "sisend-vali kuupaeva-vali"}>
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
        <button type="button" className="kuupaeva-nupp" aria-label={t("kuupaev.ava_kalender")} onClick={avaKalender}>
          <Ikoon nimi="kalender" suurus={18} />
        </button>
        <input ref={kalenderRef} type="date" className="kuupaeva-kalender" tabIndex={-1} aria-hidden="true" onChange={valitiKalendrist} />
      </span>

      {viga &&
        <span className="sisend-viga">
          <Ikoon nimi="viga" suurus={16} />
          {viga}
        </span>
      }
    </div>
  )
}

export default KuupaevaSisend
