// Sisend.jsx – sisestusväli koos sildi, valikulise lõpu (€) ja veateatega
import Ikoon from "./Ikoon";

function Sisend({ silt, ref, tyyp = "text", klaviatuur, vaartus, kohatait, lopp, viga }) {
  return (
    <label className="sisend">
      <span className="sisend-silt">{silt}</span>

      {/* Väli ja lõpp (näiteks €) */}
      <span className={viga ? "sisend-vali sisend-vali-viga" : "sisend-vali"}>
        <input
          ref={ref}
          type={tyyp}
          inputMode={klaviatuur}
          defaultValue={vaartus}
          placeholder={kohatait}
          aria-invalid={viga ? "true" : "false"}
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
