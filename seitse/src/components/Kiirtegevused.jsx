// Kiirtegevused.jsx – rida ümaraid kiirtegevusi (Lisa kulu, Lisa tulu, Kanna eesmärki, Planeeri); veebis aknas pealkirjaga
import { Link } from "react-router-dom";
import Ikoon from "./Ikoon";

// tegevused: [{ silt, ikoon, to, onClick }]
function Kiirtegevused({ pealkiri, tegevused }) {
  return (
    <section className="kiirtegevused" aria-label={pealkiri}>
      {/* Pealkiri on näha ainult veebis */}
      <h3 className="kiirtegevused-pealkiri">{pealkiri}</h3>

      <div className="kiirtegevused-rida">
        {tegevused.map(tegevus => {
          const sisu = (
            <>
              <span className="kiirtegevus-mull"><Ikoon nimi={tegevus.ikoon} suurus={20} /></span>
              <span className="kiirtegevus-silt">{tegevus.silt}</span>
            </>
          );
          // Link teisele lehele või nupp
          return tegevus.to
            ? <Link key={tegevus.silt} to={tegevus.to} className="kiirtegevus">{sisu}</Link>
            : <button key={tegevus.silt} type="button" className="kiirtegevus" onClick={tegevus.onClick}>{sisu}</button>
        })}
      </div>
    </section>
  )
}

export default Kiirtegevused
