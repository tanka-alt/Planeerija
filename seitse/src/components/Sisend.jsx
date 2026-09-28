// Sisend.jsx – sisestusväli koos sildi, valikulise lõpu (€) ja veateatega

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
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v5M12 16h.01" />
          </svg>
          {viga}
        </span>
      }
    </label>
  )
}

export default Sisend
