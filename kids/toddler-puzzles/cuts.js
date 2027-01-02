// Linije po kojima se puzzla reže.
// Sve četiri strane dijela imaju istu ivicu, zato svaki dio paše na svako mjesto.

/** Stranica jednog dijela. Sve mjere na tabli su u ovim jedinicama. */
export const CELL = 50;

/** Prostor koji dio zauzima, zajedno sa zupcima i valovitim ivicama. */
export const PIECE_BOX = { start: -3, size: 65 };

// Ivica ide od (0,0) do (50,0) i sastoji se od Bézierovih segmenata:
// svaki je [kontrolna tačka, kontrolna tačka, kraj].
const straight = (...points) => points.slice(1).map((point, i) => [points[i], point, point]);

// Okrugli zubac: luk kružnice sa središtem (25, 4.5) i poluprečnikom 7.5, od (19,0) do (31,0).
function roundTab() {
  const centerX = 25, centerY = 4.5, radius = 7.5, parts = 4;
  const start = Math.PI + Math.asin(centerY / radius);
  const end = -Math.asin(centerY / radius);
  const step = (end - start) / parts;
  const handle = 4 / 3 * Math.tan(step / 4) * radius;
  const pointAt = angle => [centerX + radius * Math.cos(angle), centerY + radius * Math.sin(angle)];

  return Array.from({ length: parts }, (_, i) => {
    const a = start + i * step, b = a + step;
    const from = pointAt(a), to = pointAt(b);
    return [
      [from[0] - handle * Math.sin(a), from[1] + handle * Math.cos(a)],
      [to[0] + handle * Math.sin(b), to[1] - handle * Math.cos(b)],
      to,
    ];
  });
}

export const CUT_SHAPES = {
  kvadrat: {
    name: "Kvadrat",
    hint: "Najlakši za rezanje. Nema zupce, pa se dijelovi samo slažu jedan do drugog.",
    edge: straight([0, 0], [50, 0]),
  },
  talas: {
    name: "Talas",
    hint: "Lagan za makaze, nema uskih zubaca. Dijelovi nalegnu jedan na drugi, ali se ne zakače.",
    edge: [
      ...straight([0, 0], [12, 0]),
      [[18, 0], [18, 7.5], [25, 7.5]],
      [[32, 7.5], [32, 0], [38, 0]],
      ...straight([38, 0], [50, 0]),
    ],
  },
  trapez: {
    name: "Trapez",
    hint: "Samo ravni rezovi, može skalpel i lenjir.",
    edge: straight([0, 0], [19.5, 0], [17, 10.5], [33, 10.5], [30.5, 0], [50, 0]),
  },
  klasik: {
    name: "Klasični",
    hint: "Ako ćeš miješati više puzzli, svima izaberi isti oblik i broj dijelova.",
    edge: [...straight([0, 0], [19, 0]), ...roundTab(), ...straight([31, 0], [50, 0])],
  },
  krivudavi: {
    name: "Krivudavi",
    hint: "Ako ćeš miješati više puzzli, svima izaberi isti oblik i broj dijelova.",
    edge: [
      [[6, -3.6], [13, -3.6], [19, 0]],
      ...roundTab(),
      [[37, 3.6], [44, 3.6], [50, 0]],
    ],
  },
};

const reversed = segments => segments
  .map(([control1, control2], i) => [control2, control1, i ? segments[i - 1][2] : [0, 0]])
  .reverse();

/** Obris jednog dijela. */
export function pieceOutline(shape) {
  const { edge } = CUT_SHAPES[shape];
  const round = n => +n.toFixed(3);
  const path = (segments, move) => segments
    .map(points => "C" + points.map(point => move(point).map(round).join()).join(" "))
    .join("");
  return "M0,0"
    + path(edge, ([along, across]) => [along, across])                    // gore
    + path(edge, ([along, across]) => [CELL + across, along])             // desno
    + path(reversed(edge), ([along, across]) => [along, CELL + across])   // dolje
    + path(reversed(edge), ([along, across]) => [across, along])          // lijevo
    + "Z";
}
