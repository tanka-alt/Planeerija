// Edenemisriba.jsx – rada ja täide protsendi järgi, täite värv tuleb ümbritsevast .id-... klassist

function Edenemisriba({ protsent, hele, variant, vahepunktid, hoiatus }) {
  // Laius alati 0–100%, ka valede andmete korral (tühi või NaN → 0). Hoiatuse korral on riba täis
  const laius = hoiatus ? 100 : Math.min(Math.max(protsent || 0, 0), 100);

  // Klassid: hele rada värvilisel pinnal, variant "valge" fookusaknas, hoiatus üle limiidi
  const klass = "riba" + (hele ? " riba-hele" : "") + (variant ? " riba-" + variant : "") + (hoiatus ? " riba-hoiatus" : "");

  return (
    <div
      className={klass}
      role="progressbar"
      aria-valuenow={Math.round(laius)}
      aria-valuemin="0"
      aria-valuemax="100"
    >
      <div className="riba-taide" style={{ width: laius + "%" }}></div>

      {/* Vahepunktid 25%, 50%, 75%: läbitud valged, ees ootavad tumedad */}
      {vahepunktid && [25, 50, 75].map(punkt =>
        <span
          key={punkt}
          className={punkt <= laius ? "riba-vahepunkt labitud" : "riba-vahepunkt"}
          style={{ left: punkt + "%" }}
        ></span>
      )}
    </div>
  )
}

export default Edenemisriba
