// Putevi: tuneli, cesta, rijeka i pruga.
// Ruta je funkcija pomak => SVG putanja. Pomak je udaljenost od sredine puta,
// pa se od iste rute dobiju i put i šine ili talasi pored njegove sredine.

import { ellipse, line } from "./svg.js?v=42728fc3781a306373d7b07a6d651d065f57fff0";

/** Središte slike na dijelu. Zbog zubaca je malo udesno i dolje od sredine kvadrata. */
export const PIECE_CENTER = 29.3;

/** Sredina puta na dijelu. Ista je na sve četiri strane, pa se putevi uvijek spajaju. */
export const ROAD_CENTER = 25;

// Putevi na dijelu počinju i završavaju izvan njega, a višak odsiječe obris dijela.
const OUTSIDE_START = -16, OUTSIDE_END = 66;

// Rijeka vijuga. Obrazac se ponavlja na svakom dijelu, pa se tok nastavlja između bilo koja dva.
const meander = along => 1.9 * Math.sin(along * Math.PI / 12.5) ** 3;

/** Tačke duž vodoravnog ili uspravnog puta, spremne za nastavak SVG putanje. */
function points(surface, direction, from, to, offset, center = ROAD_CENTER) {
  const wavy = surface === "water";
  const steps = wavy ? Math.max(2, Math.ceil(Math.abs(to - from))) : 1;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const along = from + (to - from) * i / steps;
    const across = center + offset + (wavy ? meander(along) : 0);
    const point = direction === "vertical" ? [across, along] : [along, across];
    return point.map(n => +n.toFixed(2)).join();
  }).join("L");
}

export const straightRoute = (surface, direction, from, to, center) =>
  offset => "M" + points(surface, direction, from, to, offset, center);

/** Put od jedne strane dijela (N, E, S, W) prema sredini. Zatvoren put je kraći. */
export function spokeRoute(surface, side, blocked) {
  const direction = side === "N" || side === "S" ? "vertical" : "horizontal";
  return side === "N" || side === "W"
    ? straightRoute(surface, direction, OUTSIDE_START, blocked ? 15 : 26)
    : straightRoute(surface, direction, OUTSIDE_END, blocked ? 44.5 : 33);
}

/** Krivina koja spaja dvije susjedne strane: NW, SE, NE ili SW. */
export function curveRoute(surface, sides) {
  const before = 12.5, after = 37.5, radius = 12.5;
  const vertical = (from, to, offset) => points(surface, "vertical", from, to, offset);
  const horizontal = (from, to, offset) => points(surface, "horizontal", from, to, offset);
  const arc = (r, sweep, x, y) => `A${r},${r} 0 0 ${sweep} ${x},${y}L`;

  return {
    NW: o => "M" + vertical(OUTSIDE_START, before, o)
      + arc(radius + o, 1, before, ROAD_CENTER + o) + horizontal(before, OUTSIDE_START, o),
    SE: o => "M" + horizontal(OUTSIDE_END, after, o)
      + arc(radius - o, 0, ROAD_CENTER + o, after) + vertical(after, OUTSIDE_END, o),
    NE: o => "M" + vertical(OUTSIDE_START, before, o)
      + arc(radius - o, 0, after, ROAD_CENTER - o) + horizontal(after, OUTSIDE_END, -o),
    SW: o => "M" + horizontal(OUTSIDE_START, before, -o)
      + arc(radius + o, 1, ROAD_CENTER + o, after) + vertical(after, OUTSIDE_END, o),
  }[sides];
}

/**
 * Nacrta sve rute odjednom, sloj po sloj, da se na raskrsnicama ne vide ivice.
 * clearing dodaje krug u sredini dijela, na kojem stoji lik.
 */
export function drawRoads(theme, routes, { colored, clearing = false }) {
  const along = (offset, color, width, attributes) =>
    routes.map(route => line(route(offset), color, width, attributes)).join("");
  const circle = (radius, color) =>
    clearing ? ellipse(PIECE_CENTER, PIECE_CENTER, radius, radius, color) : "";
  const tint = color => colored ? color : "#fff";

  if (theme.surface === "water") return drawRiver(routes, { along, circle, tint, colored });

  return along(0, theme.roadEdge, 8.2)
    + circle(13.1, theme.roadEdge)
    + along(0, tint(theme.road), 7)
    + drawMarkings(theme.surface, along, colored)
    + circle(12.5, tint(theme.clearing));
}

function drawMarkings(surface, along, colored) {
  if (surface === "asphalt") {
    return along(0, colored ? "#fff" : "#222", colored ? 0.7 : 0.4, `stroke-dasharray="2.5 2.5"`);
  }
  if (surface === "rails") {
    const sleepers = along(0, colored ? "#8a5a33" : "#222", 5.6, `stroke-dasharray="${colored ? 1.2 : 0.5} 2"`);
    const rail = offset => along(offset, colored ? "#4c525e" : "#222", 0.8);
    return sleepers + rail(1.7) + rail(-1.7);
  }
  return "";
}

function drawRiver(routes, { along, circle, tint, colored }) {
  const layer = (color, width, radius) =>
    along(0, color, width, `stroke-linejoin="round"`) + circle(radius, color);

  const river = layer("#b08d4c", 11.6, 14.4)  // ivica obale
    + layer(tint("#f2dfae"), 10.8, 14)        // pijesak
    + layer("#2f7fb0", 8.9, 12.8)             // ivica vode
    + layer(tint("#58bdee"), 8.3, 12.5);      // voda
  if (!colored) return river;

  const waves = [[2.5, "4 7"], [-2.5, "3 8"], [0.2, "2.5 11"]].flatMap(([offset, dashes], row) =>
    routes.map((route, i) => {
      const shift = (row * routes.length + i) * 3.1 % 11;  // da talasi ne počinju svi na istom mjestu
      return line(route(offset), "#dff6ff", 0.65,
        `stroke-linecap="round" stroke-dasharray="${dashes}" stroke-dashoffset="${shift}"`);
    }));
  return river + layer("#3fa9e0", 4.2, 9.6) + waves.join("");
}
