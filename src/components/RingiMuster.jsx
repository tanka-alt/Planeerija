// RingiMuster.jsx – dekoratiivne ringide muster fookusakna nurgas või üle kogu bänneri, värvid ümbritsevast .id-... klassist

// Ringid: klass, keskpunkt, raadius, läbipaistvus ja nihke number (sama number = ringid liiguvad koos)
// nihe: kui palju seeme asukohta muudab, suurus: kas seeme muudab ka raadiust (1) või mitte (0)
// Fookus: täpselt disaini 1d järgi, pool mustrist jääb aknast välja paremale; seeme nihutab ainult ±3
// Banner: suured ringid õrnad, paar väikest tugevamad
const mustrid = {
  fookus: {
    vaade: "0 0 280 260",
    nihe: .3,
    suurus: 0,
    ringid: [
      { klass: "muster-valge", x: 100, y: 120, r: 118, labi: .12, nr: 1 },
      { klass: "muster-soovitame", x: 96, y: 176, r: 66, labi: .38, nr: 2 },
      { klass: "muster-valge", x: 206, y: 196, r: 44, labi: .16, nr: 3 },
      { klass: "muster-soovitame-joon", x: 100, y: 120, r: 96, labi: .8, nr: 1 }
    ]
  },
  banner: {
    vaade: "0 0 400 280",
    nihe: 3,
    suurus: 1,
    ringid: [
      { klass: "muster-valge", x: 70, y: 250, r: 170, labi: .16, nr: 1 },
      { klass: "muster-joon", x: 70, y: 250, r: 205, labi: .4, nr: 1 },
      { klass: "muster-valge", x: 360, y: 30, r: 120, labi: .14, nr: 2 },
      { klass: "muster-joon", x: 360, y: 30, r: 150, labi: .35, nr: 2 },
      { klass: "muster-hele", x: 250, y: 170, r: 70, labi: .3, nr: 3 },
      { klass: "muster-hele", x: 150, y: 70, r: 42, labi: .28, nr: 4 },
      { klass: "muster-valge", x: 300, y: 230, r: 22, labi: .35, nr: 5 },
      { klass: "muster-toon", x: 200, y: 40, r: 12, labi: .38, nr: 6 },
      { klass: "muster-toon", x: 340, y: 140, r: 7, labi: .5, nr: 7 },
      { klass: "muster-valge", x: 110, y: 170, r: 9, labi: .55, nr: 8 }
    ]
  }
};

function RingiMuster({ variant = "fookus", seeme = 0 }) {
  // Nihe -10…10 numbri järgi. Sama seeme annab alati sama mustri
  // Kontroll: seeme 1, number 1 → (37 + 23) % 21 - 10 = 60 % 21 - 10 = 8
  // Tekst (nt eesmärgi ikooni nimi "fly") muudetakse numbriks tähtede koodide summana, nii et iga ikoon annab oma mustri
  let s = Number(seeme) || 0;
  if (typeof seeme === "string") {
    s = 0;
    for (let i = 0; i < seeme.length; i++) {
      s = s + seeme.charCodeAt(i);
    }
  }
  const n = i => (s * 37 + i * 23) % 21 - 10;
  const muster = mustrid[variant];

  return (
    <svg
      className="ringimuster"
      viewBox={muster.vaade}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {/* Asukoht nihkub kuni ±10 × nihe, raadius kuni ±25% (kui suurus on 1) */}
      {muster.ringid.map((ring, i) =>
        <circle
          key={i}
          className={ring.klass}
          cx={ring.x + n(ring.nr) * muster.nihe}
          cy={ring.y + n(ring.nr + 7) * muster.nihe}
          r={ring.r * (1 + n(ring.nr + 14) / 40 * muster.suurus)}
          fillOpacity={ring.labi}
          strokeOpacity={ring.labi}
        />
      )}
    </svg>
  )
}

export default RingiMuster
