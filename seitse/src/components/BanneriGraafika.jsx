// BanneriGraafika.jsx – pildita bänneri vaikegraafika: identiteedivärvi gradient, ringide muster ja ikoon keskel
import RingiMuster from "./RingiMuster";
import Ikoon from "./Ikoon";

function BanneriGraafika({ varv, ikoon, seeme }) {
  return (
    <div className={"banner-graafika id-" + varv}>
      <RingiMuster seeme={seeme} />
      <Ikoon tyyp="illustratsioon" nimi={ikoon} suurus={72} />
    </div>
  )
}

export default BanneriGraafika
