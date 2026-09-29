// Edenemisriba.jsx – rada ja täide protsendi järgi, täite värv tuleb ümbritsevast .id-... klassist

function Edenemisriba({ protsent, hele }) {
  // Laius alati 0–100%, ka valede andmete korral (tühi või NaN → 0)
  const laius = Math.min(Math.max(protsent || 0, 0), 100);

  return (
    <div
      className={hele ? "riba riba-hele" : "riba"}
      role="progressbar"
      aria-valuenow={Math.round(laius)}
      aria-valuemin="0"
      aria-valuemax="100"
    >
      <div className="riba-taide" style={{ width: laius + "%" }}></div>
    </div>
  )
}

export default Edenemisriba
