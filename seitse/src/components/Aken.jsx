// Aken.jsx – valge sisuplokk: pealkiri (ja valikuline alapealkiri), parem tegevus ja valikuline kaarjas sakk

function Aken({ pealkiri, alapealkiri, tegevus, sakk, fookus, children }) {
  return (
    <section className={fookus ? "aken aken-fookus" : "aken"}>
      {/* Päis: pealkiri ja alapealkiri vasakul, tegevus paremal */}
      {pealkiri &&
        <div className="aken-pais">
          <div className="aken-pealkirjad">
            <h3>{pealkiri}</h3>
            {alapealkiri && <p className="aken-alapealkiri">{alapealkiri}</p>}
          </div>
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
