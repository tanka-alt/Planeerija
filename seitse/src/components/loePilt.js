// loePilt.js – pildifail tekstiks (data URL): vähendatakse kuni 1200px laiuseks JPEG-iks, et seda saaks salvestada nagu teisi andmeid
// (localStorage). Kasutavad PildiNupp (failivalik) ja profiili pildi lohistamine. valmis(dataUrl) kutsutakse, kui pilt on loetud

// Fail → FileReader loeb selle tekstiks → Image laeb → canvas joonistab väiksemaks → toDataURL annab JPEG-i tekstina
export function loePilt(fail, valmis) {
  if (!fail || !fail.type.startsWith("image/")) {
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
      valmis(louend.toDataURL("image/jpeg", 0.8));
    };
    pilt.src = lugeja.result;
  };
  lugeja.readAsDataURL(fail);
}
