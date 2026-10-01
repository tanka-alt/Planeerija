// LiikmeMull.jsx – ümar mull liikme esitähega tema identiteedivärvis (K, S, J)

function LiikmeMull({ nimi, varv }) {
  return (
    <span className={"liikme-mull id-" + varv} role="img" aria-label={nimi}>
      {nimi.charAt(0).toUpperCase()}
    </span>
  )
}

export default LiikmeMull
