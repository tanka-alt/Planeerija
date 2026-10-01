// PildiNupp.jsx – nupp pildi valimiseks arvutist (bänneri pilt). Pilt vähendatakse kuni 1200px laiuseks JPEG-iks
// ja antakse lehele tekstina (data URL), mida saab salvestada nagu teisi andmeid (localStorage)
// silt: ekraanilugejale (näiteks ainult pliiatsiga nupul); children: nupu sisu (ikoon ja/või tekst); klass: lisaklass
function PildiNupp({ muuda, silt, klass, children }) {
  // Fail → FileReader loeb selle tekstiks → Image laeb → canvas joonistab väiksemaks → toDataURL annab JPEG-i tekstina
  function valitud(e) {
    const fail = e.target.files[0];
    e.target.value = "";
    if (!fail) {
      return;
    }
    const lugeja = new FileReader();
    lugeja.onload = () => {
      const pilt = new Image();
      pilt.onload = () => {
        const laius = Math.min(pilt.width, 1200);
        const korgus = Math.round(pilt.height * laius / pilt.width);
        const louend = document.createElement("canvas");
        louend.width = laius;
        louend.height = korgus;
        louend.getContext("2d").drawImage(pilt, 0, 0, laius, korgus);
        muuda(louend.toDataURL("image/jpeg", 0.8));
      };
      pilt.src = lugeja.result;
    };
    lugeja.readAsDataURL(fail);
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
