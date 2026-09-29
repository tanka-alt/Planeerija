// Aken.jsx – valge sisuplokk: pealkiri, parem tegevus ja valikuline kaarjas sakk

function Aken({ pealkiri, tegevus, sakk, fookus, children }) {
  return (
    <section className={fookus ? "aken aken-fookus" : "aken"}>
      {/* Päis: pealkiri vasakul, tegevus paremal */}
      {pealkiri &&
        <div className="aken-pais">
          <h3>{pealkiri}</h3>
          {tegevus}
        </div>
      }

      {children}

      {/* Kaarjas sakk, mis ühendab akna järgmisega */}
      {sakk && <div className="aken-sakk"></div>}
    </section>
  )
}

export default Aken
