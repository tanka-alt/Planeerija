// Lulitus.jsx – segmenteeritud valik (2–3 valikut), aktiivne valik ja muutmine tulevad lehelt
// valik.keelatud = valikut ei saa valida (nt graafiku aasta vaade „Tulekul“)

function Lulitus({ valikud, valitud, muuda, silt }) {
  return (
    <div className="lulitus" role="group" aria-label={silt}>
      {valikud.map(valik =>
        <button
          key={valik.vaartus}
          type="button"
          className={valik.vaartus === valitud ? "lulitus-valik valitud" : "lulitus-valik"}
          aria-pressed={valik.vaartus === valitud}
          disabled={valik.keelatud}
          onClick={() => muuda(valik.vaartus)}
        >
          {valik.silt}
        </button>
      )}
    </div>
  )
}

export default Lulitus
