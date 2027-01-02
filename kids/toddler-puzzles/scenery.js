// Podloga na koju se slažu dijelovi: nebo, tlo, put okolo i natpis.

import { CELL } from "./cuts.js?v=f73264b254f111924c2fbfd8dd794e78ba37e153";
import { burrow, cloud, flower, groundDetails, pine, sun, tree } from "./decorations.js?v=f73264b254f111924c2fbfd8dd794e78ba37e153";
import { ROAD_CENTER, drawRoads, straightRoute } from "./roads.js?v=f73264b254f111924c2fbfd8dd794e78ba37e153";
import { INK, ellipse, line } from "./svg.js?v=f73264b254f111924c2fbfd8dd794e78ba37e153";

/** Položaj i veličina podloge. Gore ima više mjesta, za nebo i natpis. */
export const baseBox = size => ({ left: -23, top: -57, width: size * CELL + 46, height: size * CELL + 80 });

const RING_DISTANCE = 16.5;  // koliko je put okolo udaljen od dijelova
const RING_RADIUS = 10;      // zaobljenje njegovih uglova
const FLOWER_COLORS = ["#ff6fa5", "#fff", "#b07cff"];
const LABEL_FONT = "'Arial Rounded MT Bold','Trebuchet MS',Arial,sans-serif";

export function drawScenery({ theme, size, label, colored }) {
  const box = baseBox(size);
  const text = label.trim();
  // Ukrasi su raspoređeni za tablu 3 × 3, široku 196, a na drugim veličinama se razmaknu.
  const spread = x => box.left + (x - box.left) * box.width / 196;

  return drawBackground(theme, box, spread)
    + sun(spread(-7), box.top + 13)
    + drawClouds(box, spread, Boolean(text))
    + drawHorizon(theme, size, box)
    + drawFrameRoads(theme, size, colored)
    + drawPlants(theme, spread)
    + (text ? drawLabel(text, size, spread(78), box.top) : "")
    + groundDetails(theme, frameSpots(size));
}

function drawBackground({ ground, horizon }, { left, top, width, height }, spread) {
  const hill = (x, rx, ry, color) =>
    ellipse(spread(x), horizon + 9, rx * width / 196, ry, color, `stroke="none"`);
  return `<rect x="${left}" y="${top}" width="${width}" height="${height}" fill="#bfe9fb"/>`
    + hill(40, 62, 21, "#a5dd86")
    + hill(135, 58, 18, "#95d376")
    + `<rect x="${left}" y="${horizon}" width="${width}" height="${height}" fill="${ground}"/>`;
}

function drawClouds({ top }, spread, hasLabel) {
  const clouds = hasLabel  // natpis zauzima sredinu neba
    ? [[160, 16, 0.9]]
    : [[42, 11, 1], [78, 8, 0.75], [135, 9, 0.8], [160, 13, 1]];
  return clouds.map(([x, y, scale]) => cloud(spread(x), top + y, scale)).join("");
}

function drawHorizon({ surface, horizon }, size, { width }) {
  return surface === "dirt"
    ? `<rect x="-25" y="${horizon - 5}" width="${width + 4}" height="7" fill="#79c552" stroke="${INK}" stroke-width=".6"/>`
    : line(`M-25,${horizon}H${size * CELL + 25}`, INK, 0.6);
}

/** Put oko svih dijelova, i kratki spojevi od njega do svakog dijela na rubu. */
function drawFrameRoads(theme, size, colored) {
  const { surface, horizon } = theme;
  const underground = surface === "dirt";
  const start = -RING_DISTANCE, end = size * CELL + RING_DISTANCE;
  const top = underground ? horizon - 1 : start;  // tuneli izlaze na površinu
  const centers = Array.from({ length: size }, (_, i) => i * CELL + ROAD_CENTER);

  const ring = underground ? openRing(start, end, top) : closedRing(start, end);
  const connectors = centers.flatMap(center => [
    straightRoute(surface, "vertical", top, 14, center),
    straightRoute(surface, "vertical", end, size * CELL - 2, center),
    straightRoute(surface, "horizontal", start, 14, center),
    straightRoute(surface, "horizontal", end, size * CELL - 2, center),
  ]);
  // Šine u krugu moraju biti preko spojeva, da se krug ne prekida.
  const routes = surface === "rails" ? [...connectors, ring] : [ring, ...connectors];

  return drawRoads(theme, routes, { colored })
    + (underground ? [start, ...centers, end].map(x => burrow(x, top)).join("") : "");
}

/** Put u obliku slova U, otvoren prema gore. */
const openRing = (start, end, top) => offset => {
  const r = RING_RADIUS, bend = r - offset;
  return `M${start + offset},${top}V${end - r}A${bend},${bend} 0 0 0 ${start + r},${end - offset}`
    + `H${end - r}A${bend},${bend} 0 0 0 ${end - offset},${end - r}V${top}`;
};

const closedRing = (start, end) => offset => {
  const r = RING_RADIUS, bend = r - offset, near = start + offset, far = end - offset;
  const corner = (x, y) => `A${bend},${bend} 0 0 1 ${x},${y}`;
  return `M${start + r},${near}H${end - r}${corner(far, start + r)}V${end - r}${corner(end - r, far)}`
    + `H${start + r}${corner(near, end - r)}V${start + r}${corner(start + r, near)}Z`;
};

function drawPlants({ surface, horizon }, spread) {
  const underground = surface === "dirt";
  const trees = underground
    ? tree(spread(22), horizon - 14.5, 1.8) + tree(spread(101), horizon - 13.5, 1.6) + tree(spread(50), horizon - 10, 1)
    : tree(spread(22), horizon - 8.5, 1.35) + tree(spread(101), horizon - 8, 1.25)
      + pine(spread(54), horizon - 6, 1) + pine(spread(148), horizon - 6, 1);
  const flowers = [5, 37, 63, 87, 114, 141, 159].map((x, i) =>
    flower(spread(x), horizon - (underground ? 8 : 4), 1.2, FLOWER_COLORS[i % FLOWER_COLORS.length]));
  return trees + flowers.join("");
}

function drawLabel(text, size, x, top) {
  const maxFontSize = 7, maxWidth = baseBox(size).width - 70;
  const fontSize = Math.min(maxFontSize, maxWidth / textWidth(text, maxFontSize) * maxFontSize);
  const width = textWidth(text, maxFontSize) * fontSize / maxFontSize + 12;
  const escaped = text.replace(/[&<>"']/g, char => `&#${char.charCodeAt()};`);
  return `<rect x="${x - width / 2}" y="${top + 2.5}" width="${width}" height="10.4" rx="5.2" fill="#fff" stroke="${INK}" stroke-width=".7"/>`
    + `<text x="${x}" y="${top + 7.7 + fontSize * 0.35}" font-family="${LABEL_FONT}" font-weight="700" font-size="${fontSize}" text-anchor="middle" fill="${INK}">${escaped}</text>`;
}

const measuring = document.createElement("canvas").getContext("2d");

function textWidth(text, fontSize) {
  measuring.font = `700 ${fontSize * 10}px ${LABEL_FONT}`;  // krupnije, zbog tačnosti
  return measuring.measureText(text).width / 10;
}

/** Mjesta za kamenčiće ili travu između dijelova i puta okolo. */
function frameSpots(size) {
  const end = size * CELL, spots = [];
  for (let i = 0; i <= size; i++) {
    const at = i * CELL;
    spots.push([at + 2, end + 7, 1], [-7, at + 2, 1], [end + 8, at + 1, 1]);
    if (i % size) spots.push([at - 3, -7, 1]);
  }
  return spots;
}
