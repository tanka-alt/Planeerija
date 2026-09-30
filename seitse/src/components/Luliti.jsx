// Luliti.jsx – sees/väljas lüliti (näiteks püsikulu sisse või välja); olek ja muutmine tulevad lehelt

function Luliti({ sees, muuda, silt }) {
  // role="switch" ja aria-checked: ekraanilugeja ütleb "lüliti, sees" või "väljas"
  return (
    <button
      type="button"
      role="switch"
      aria-checked={sees}
      aria-label={silt}
      className={sees ? "luliti sees" : "luliti"}
      onClick={() => muuda(!sees)}
    >
      <span className="luliti-nupp"></span>
    </button>
  )
}

export default Luliti
