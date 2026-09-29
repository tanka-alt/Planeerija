// HoiatusTeade.jsx – pehme hoiatus (ainult fakt): oranž ring hüüumärgiga ja tekst, näiteks "Väljas söömine läks plaanist üle 40 € võrra."
import Ikoon from "./Ikoon";

function HoiatusTeade({ children }) {
  return (
    <div className="hoiatus-teade">
      <span className="hoiatus-teade-ikoon"><Ikoon nimi="hyyumark" suurus={18} /></span>
      <p>{children}</p>
    </div>
  )
}

export default HoiatusTeade
