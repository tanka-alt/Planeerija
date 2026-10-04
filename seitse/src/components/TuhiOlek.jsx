// TuhiOlek.jsx – tühja oleku aken: täpiring ikooniga, pealkiri, tekst; all lisa-nupp. ikoonid (3 tk, nt eesmärkide tühi olek 2j):
// tume täpp käib ringiratast ja kera sees vahetuvad ikoonid; muidu üks ikoon ja täpid ilmuvad ükshaaval ("oota")
import Taepiring from "./Taepiring";
import Nupp from "./Nupp";

function TuhiOlek({ ikoon, ikoonid, pealkiri, tekst, nupp, to, onClick, children }) {
  return (
    <>
      <section className="tuhi-olek">
        <Taepiring suurus={180} ikoon={ikoon} ikoonid={ikoonid} ring={ikoonid ? "motleb" : "oota"} />
        <h2 className="tuhi-olek-pealkiri">{pealkiri}</h2>
        <p className="tuhi-olek-tekst">{tekst}</p>

        {/* Valikuline lisasisu, näiteks kiirvalikud */}
        {children}
      </section>

      {/* Nupp akna all, disaini järgi lisa-nupp */}
      {nupp && <Nupp variant="lisa" to={to} onClick={onClick}>{nupp}</Nupp>}
    </>
  )
}

export default TuhiOlek
