// Crtež na jednom dijelu puzzle.

import { drawCharacter } from "./characters.js?v=1660fa780651de8199f531729b8198dbc33cc8da";
import { ant, groundDetails, lilyPad, reeds } from "./decorations.js?v=1660fa780651de8199f531729b8198dbc33cc8da";
import { PIECE_CENTER, curveRoute, drawRoads, spokeRoute } from "./roads.js?v=1660fa780651de8199f531729b8198dbc33cc8da";
import { ellipse, place } from "./svg.js?v=1660fa780651de8199f531729b8198dbc33cc8da";

/** Dijelovi bez lika: krivine i prazna raskrsnica. */
export const CURVES = {
  krivina1: ["NW", "SE"],
  krivina2: ["NE", "SW"],
};
export const EMPTY = "prazno";

export const isCurve = kind => kind in CURVES;

const SIDES = ["W", "N", "E", "S"];
const BLOCK_POSITIONS = { W: [15.6, 25], N: [25, 15.6], E: [44.8, 25], S: [25, 44.8] };
const IN_WATER = new Set(["patka", "riba", "zaba", "camac"]);

/** piece: { kind: lik, krivina ili prazno, color: redni broj boje, blocks: zatvorene strane, npr. "NS" } */
export function drawPiece(theme, piece, colored) {
  return isCurve(piece.kind)
    ? drawCurvePiece(theme, piece.kind, colored)
    : drawCrossroads(theme, piece, colored);
}

function drawCrossroads(theme, { kind, color, blocks }, colored) {
  const river = theme.surface === "water";
  const onIsland = river && kind !== EMPTY && !IN_WATER.has(kind);

  const routes = SIDES.map(side => spokeRoute(theme.surface, side, blocks.includes(side)));
  let svg = drawRoads(theme, routes, { colored, clearing: true });

  if (onIsland) svg += drawIsland(colored);
  if (river) {
    svg += reeds(13.5, 10) + reeds(45, 43.5, 0.9);
    if (!onIsland) svg += lilyPad(20.2, 21.8, { flower: true, scale: 0.95 }) + lilyPad(38.2, 38, { scale: 0.95 });
  }
  for (const side of blocks) {
    const [x, y] = BLOCK_POSITIONS[side];
    svg += place(x, y, theme.block, { rotate: side === "W" || side === "E" ? 0 : 90 });
  }
  svg += groundDetails(theme, river
    ? [[6.5, 9, 1], [7.5, 42, 1], [42, 7.5, 0.9]]
    : [[8, 9, 1.2], [12, 6.5, 0.7], [7.5, 42, 1], [42, 7.5, 0.9], [44.5, 43.5, 1]]);

  if (kind === EMPTY) return svg;
  return svg + place(PIECE_CENTER, PIECE_CENTER, drawCharacter(kind, color), { scale: onIsland ? 0.9 : 1.02 });
}

const drawIsland = colored =>
  ellipse(PIECE_CENTER, 29.6, 10.3, 9.9, "#f2dfae", `stroke="#b08d4c" stroke-width=".5"`)
  + (colored ? ellipse(PIECE_CENTER, 29.6, 9.2, 8.7, "#c5e08f", `stroke="none"`) : "");

function drawCurvePiece(theme, kind, colored) {
  const first = kind === "krivina1";
  const routes = CURVES[kind].map(sides => curveRoute(theme.surface, sides));
  const roads = drawRoads(theme, routes, { colored });
  const travellers = drawTravellers(theme, first);

  if (theme.surface === "water") {
    const spots = first ? [[40, 9, 1.1], [10, 40, 1.1]] : [[9, 9, 1.1], [41, 41, 1.1]];
    const plants = (first ? reeds(8, 13) + reeds(42, 42) : reeds(41, 12) + reeds(9, 43))
      + lilyPad(25, 7, { flower: true, scale: 0.9 })
      + lilyPad(43.5, 25.5, { scale: 0.9 });
    return roads + groundDetails(theme, spots) + travellers + plants;
  }
  const spots = first
    ? [[8, 8, 1.2], [41, 41, 1.2], [40, 9, 1.1], [10, 40, 1.1]]
    : [[40, 9, 1.2], [9, 40, 1.2], [9, 9, 1.1], [41, 41, 1.1]];
  return roads + groundDetails(theme, spots) + travellers;
}

function drawTravellers({ traveller, surface }, first) {
  const middles = first ? [[21.4, 21.4], [28.6, 28.6]] : [[28.6, 21.4], [21.4, 28.6]];
  if (traveller === "mrav") {
    return middles.map(([x, y]) => ant(x, y, first ? 135 : 45)).join("") + ant(46, 25, 180) + ant(25, 44, 90);
  }
  const rotate = surface === "asphalt" ? (first ? -45 : 45) : 0;
  const lift = surface === "rails" ? 0.6 : 0;  // da točkovi vagona stoje na šinama
  return middles
    .map(([x, y], i) => place(x, y - lift, drawCharacter(traveller, i + 1), { scale: 0.4, rotate }))
    .join("");
}
