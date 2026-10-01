// Sisend.jsx – sisestusväli koos sildi, valikulise lõpu (€) ja veateatega
// muuda: valikuline funktsioon, mida kutsutakse iga muutuse korral uue tekstiga (kui leht peab väärtust kohe kasutama)
import Ikoon from "./Ikoon";

function Sisend({ silt, ref, tyyp = "text", klaviatuur, vaartus, kohatait, lopp, viga, muuda }) {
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
