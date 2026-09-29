// Lulitus.jsx – segmenteeritud valik (2–3 valikut), aktiivne valik ja muutmine tulevad lehelt

function Lulitus({ valikud, valitud, muuda, silt }) {
  return (
    <div className="lulitus" role="group" aria-label={silt}>
      {valikud.map(valik =>
        <button
          key={valik.vaartus}
          type="button"
          className={valik.vaartus === valitud ? "lulitus-valik valitud" : "lulitus-valik"}
          aria-pressed={valik.vaartus === valitud}
          onClick={() => muuda(valik.vaartus)}
        >
          {valik.silt}
        </button>
      )}
    </div>
  )
}

export default Lulitus
