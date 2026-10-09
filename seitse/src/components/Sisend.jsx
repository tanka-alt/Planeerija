// Sisend.jsx – sisestusväli koos sildi, valikulise lõpu (€) ja veateatega
// muuda: valikuline funktsioon, mida kutsutakse iga muutuse korral uue tekstiga (kui leht peab väärtust kohe kasutama)
// ikoon: valikuline joonikoon välja ees (näiteks ümbrik e-posti väljal)
// kohustuslik: sildi järel tärn (väli tuleb täita)
import Ikoon from "./Ikoon";

function Sisend({ silt, ref, tyyp = "text", klaviatuur, vaartus, kohatait, lopp, viga, muuda, ikoon, kohustuslik }) {
  return (
    <label className="sisend">
      <span className="sisend-silt">{silt}{kohustuslik && <span className="kohustuslik" aria-hidden="true"> *</span>}</span>

      {/* Valikuline ikoon, väli ja lõpp (näiteks €) */}
      <span className={viga ? "sisend-vali sisend-vali-viga" : "sisend-vali"}>
        {ikoon && <span className="sisend-ikoon"><Ikoon nimi={ikoon} suurus={18} /></span>}
        <input
          ref={ref}
          type={tyyp}
          inputMode={klaviatuur}
          defaultValue={vaartus}
          placeholder={kohatait}
          aria-invalid={viga ? "true" : "false"}
          aria-required={kohustuslik ? "true" : undefined}
          onChange={muuda ? e => muuda(e.target.value) : undefined}
        />
        {lopp && <span className="sisend-lopp">{lopp}</span>}
      </span>

      {/* Veateade koos ikooniga */}
      {viga &&
        <span className="sisend-viga">
          <Ikoon nimi="viga" suurus={16} />
          {viga}
        </span>
      }
    </label>
  )
}

export default Sisend
