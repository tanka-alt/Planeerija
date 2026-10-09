// Aken.jsx – valge sisuplokk: pealkiri (ja valikuline alapealkiri), parem tegevus ja valikuline kaarjas sakk
// info = valikuline selgitus, siis on pealkirja järel InfoMull (heleroosa "!")
import InfoMull from "./InfoMull";

function Aken({ pealkiri, alapealkiri, tegevus, sakk, fookus, info, children }) {
  return (
    <section className={fookus ? "aken aken-fookus" : "aken"}>
      {/* Päis: pealkiri ja alapealkiri vasakul, tegevus paremal */}
      {pealkiri &&
        <div className="aken-pais">
          <div className="aken-pealkirjad">
            <h3 className={info ? "pealkiri-infoga" : undefined}>{pealkiri}{info && <InfoMull tekst={info} />}</h3>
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
