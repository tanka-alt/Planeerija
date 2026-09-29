// RingiMuster.jsx – dekoratiivne kuue ringi muster bänneri ja fookusakna taustal, värvid .id-... klassist

function RingiMuster({ seeme = 0, varv }) {
  // Nihe -10…10 ringi numbri järgi. Sama seeme annab alati sama mustri
  // Kontroll: seeme 1, ring 1 → (37 + 23) % 21 - 10 = 60 % 21 - 10 = 8
  const s = Number(seeme) || 0;
  const n = i => (s * 37 + i * 23) % 21 - 10;

  // Suure ringi ja punktiirjoone ühine keskpunkt
  const x = 70 + n(1) * 2;
  const y = 200 + n(2) * 2;

  return (
    <svg className={varv ? "ringimuster id-" + varv : "ringimuster"} viewBox="0 0 280 260" aria-hidden="true">
      <circle className="muster-valge" cx={x} cy={y} r={120 + n(3)} fillOpacity=".2" />
      <circle className="muster-hele" cx={190 + n(4) * 2} cy={110 + n(5) * 2} r={54 + n(6) / 2} fillOpacity=".42" />
      <circle className="muster-valge" cx={250 + n(7) * 2} cy={200 + n(8) * 2} r={30 + n(9) / 2} fillOpacity=".3" />
      <circle className="muster-joon" cx={x} cy={y} r={150 + n(10)} strokeOpacity=".5" />
      <circle className="muster-toon" cx={120 + n(11) * 3} cy={60 + n(12) * 2} r="16" fillOpacity=".32" />
      <circle className="muster-valge" cx={228 + n(13) * 3} cy={52 + n(14) * 2} r="8" fillOpacity=".45" />
    </svg>
  )
}

export default RingiMuster
