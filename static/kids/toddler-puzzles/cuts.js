// Linije po kojima se puzzla reže.
// Sve četiri strane dijela imaju istu ivicu, zato svaki dio paše na svako mjesto.

/** Stranica jednog dijela. Sve mjere na tabli su u ovim jedinicama. */
export const CELL = 50;

/** Koliko okvir viri oko mreže dijelova. Gore ima više mjesta, za nebo i natpis. */
const FRAME = { left: 23, top: 57, extraWidth: 46, extraHeight: 80, radius: 8 };

/** Položaj i veličina cijele table, zajedno s okvirom. */
export function boardBox(size) {
  return {
    left: -FRAME.left,
    top: -FRAME.top,
    width: size * CELL + FRAME.extraWidth,
    height: size * CELL + FRAME.extraHeight,
  };
}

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
    hint: "Najlakši za rezanje. Nema zupce, pa dijelove drži samo okvir.",
    edge: straight([0, 0], [50, 0]),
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

/** Ivica jednog dijela koja počinje u (x, y), kao nastavak SVG putanje. */
function edgePath(shape, x, y, { vertical = false, backward = false } = {}) {
  const { edge } = CUT_SHAPES[shape];
  const round = n => +n.toFixed(3);
  const move = ([along, across]) => vertical
    ? [round(x + across), round(y + along)]
    : [round(x + along), round(y + across)];
  return (backward ? reversed(edge) : edge)
    .map(points => "C" + points.map(point => move(point).join()).join(" "))
    .join("");
}

/** Zatvoren obris kvadrata od size × size dijelova. */
function outlinePath(shape, size) {
  const end = size * CELL;
  const forward = Array.from({ length: size }, (_, i) => i * CELL);
  const backward = forward.toReversed();
  return "M0,0"
    + forward.map(x => edgePath(shape, x, 0)).join("")
    + forward.map(y => edgePath(shape, end, y, { vertical: true })).join("")
    + backward.map(x => edgePath(shape, x, end, { backward: true })).join("")
    + backward.map(y => edgePath(shape, 0, y, { vertical: true, backward: true })).join("")
    + "Z";
}

export const pieceOutline = shape => outlinePath(shape, 1);

export function frameOutline(size) {
  const { left, top, width, height } = boardBox(size);
  const r = FRAME.radius;
  const across = width - 2 * r, down = height - 2 * r;
  return `M${left + r},${top}h${across}a${r},${r} 0 0 1 ${r},${r}v${down}a${r},${r} 0 0 1 ${-r},${r}`
    + `h${-across}a${r},${r} 0 0 1 ${-r},${-r}v${-down}a${r},${r} 0 0 1 ${r},${-r}Z`;
}

/** Sve linije za rezanje: okvir, obris svih dijelova i linije između njih. */
export function cutLines(shape, size) {
  const cells = Array.from({ length: size }, (_, i) => i * CELL);
  const between = cells.slice(1).flatMap(at => [
    `M0,${at}` + cells.map(x => edgePath(shape, x, at)).join(""),
    `M${at},0` + cells.map(y => edgePath(shape, at, y, { vertical: true })).join(""),
  ]);
  return [frameOutline(size), outlinePath(shape, size), ...between];
}
