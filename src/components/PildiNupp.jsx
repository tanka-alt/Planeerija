// PildiNupp.jsx – nupp pildi valimiseks arvutist (bänneri ja profiili pilt). Pilt vähendatakse kuni 1200px laiuseks JPEG-iks
// ja antakse lehele tekstina (data URL), mida saab salvestada nagu teisi andmeid (localStorage), vt loePilt.js
// silt: ekraanilugejale (näiteks ainult pliiatsiga nupul); children: nupu sisu (ikoon ja/või tekst); klass: lisaklass
import { loePilt } from "./loePilt";

function PildiNupp({ muuda, silt, klass, children }) {
  // Valitud fail loetakse; välja tühjendamine laseb sama faili uuesti valida
  function valitud(e) {
    const fail = e.target.files[0];
    e.target.value = "";
    loePilt(fail, muuda);
  }

  // Label teeb kogu nupu vajutatavaks; päris failiväli on peidetud, aga klaviatuur ja ekraanilugeja leiavad selle
  return (
    <label className={"nupp pildi-nupp " + (klass || "")}>
      <input type="file" accept="image/*" className="peidetud" aria-label={silt} onChange={valitud} />
      {children}
    </label>
  )
}

export default PildiNupp
