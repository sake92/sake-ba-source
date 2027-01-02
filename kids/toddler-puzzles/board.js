// Crtež dijelova i podloge. Na ekranu su složeni, a na papiru svaki na svom listu.

import { CHARACTERS } from "./characters.js?v=f73264b254f111924c2fbfd8dd794e78ba37e153";
import { CELL, pieceOutline } from "./cuts.js?v=f73264b254f111924c2fbfd8dd794e78ba37e153";
import { drawPiece } from "./piece.js?v=f73264b254f111924c2fbfd8dd794e78ba37e153";
import { baseBox, drawScenery } from "./scenery.js?v=f73264b254f111924c2fbfd8dd794e78ba37e153";
import { INK, line } from "./svg.js?v=f73264b254f111924c2fbfd8dd794e78ba37e153";
import { THEMES } from "./themes.js?v=f73264b254f111924c2fbfd8dd794e78ba37e153";

/** Red i kolona dijela. */
export const gridPosition = (index, size) => ({ column: index % size, row: Math.floor(index / size) });

/** Pomak dijela na složenoj slici. */
export function assembledTransform(index, size) {
  const { column, row } = gridPosition(index, size);
  return `translate(${column * CELL},${row * CELL})`;
}

/** transformOf(index, size) određuje gdje koji dio stoji. */
export function drawPieces({ theme: themeId, size, cut, colored, pieces }, transformOf) {
  const theme = THEMES[themeId];
  const outline = pieceOutline(cut);
  const cutLine = colored
    ? line(outline, "#222", 0.3)
    : line(outline, "#888", 0.35, `stroke-dasharray="1.6 1"`);  // da se razlikuje od crteža

  const drawn = pieces.map((piece, i) => {
    const picture = `<rect x="-5" y="-5" width="70" height="70" fill="${theme.ground}"/>${drawPiece(theme, piece, colored)}`;
    return `
    <g transform="${transformOf(i, size)}">
      <g clip-path="url(#piece-clip)">${colored ? picture : toColoringPage(picture)}</g>
      ${cutLine}
    </g>`;
  });
  return `<defs><clipPath id="piece-clip"><path d="${outline}"/></clipPath></defs>${drawn.join("")}`;
}

/** Podloga s bijelim mjestima na koja se slažu dijelovi. */
export function drawBase({ theme, size, cut, label, colored, pieces }) {
  const { left, top, width, height } = baseBox(size);
  const scenery = drawScenery({ theme: THEMES[theme], size, label, colored });
  const outline = pieceOutline(cut);
  const slots = pieces.map((_, i) =>
    `<path d="${outline}" transform="${assembledTransform(i, size)}" fill="#fff" stroke="#999" stroke-width=".3"/>`);
  return `
    <defs><clipPath id="base-clip"><rect x="${left}" y="${top}" width="${width}" height="${height}" rx="8"/></clipPath></defs>
    <g clip-path="url(#base-clip)">${colored ? scenery : toColoringPage(scenery)}</g>
    <rect x="${left}" y="${top}" width="${width}" height="${height}" rx="8" fill="none" stroke="#222" stroke-width=".3"/>
    ${slots.join("")}`;
}

// ---- bojanka ----

/** Boje koje na bojanci ostaju crne: oči, nosevi, točkovi, ivice puteva. Sve ostalo je bijelo. */
const DARK_COLORS = new Set([
  INK, "#26262e", "#3a2a22", "#4a2e1d", "#333", "#222", "#6b4226", "#2f7fb0", "#b08d4c", "#8a7a5e",
]);
const CHARACTER_COLORS = new Set(CHARACTERS.flatMap(character => character.colors));

/** Obojeni SVG pretvori u crno-bijeli: ispune postanu bijele, a linije crne. */
function toColoringPage(svg) {
  return svg
    .replace(/<ellipse[^>]*fill="#ff9eae"[^>]*\/>/g, "")  // rumeni obrazi
    .replace(/<(?!\/)[^>]+>/g, tag => inkStroke(whiteFill(tag)));
}

function whiteFill(tag) {
  const fill = tag.match(/fill="(#\w+)"/);
  if (!fill) return tag;
  if (DARK_COLORS.has(fill[1])) return tag.replace(fill[0], `fill="#222"`);

  const white = tag.replace(fill[0], `fill="#fff"`);
  const isEyeGlint = fill[1] === "#fff" && tag.includes(`stroke="none"`) && / rx="0?\.[1-4]/.test(tag);
  // Površina bez obrisa bi na bijelom nestala, pa ga dobije.
  return isEyeGlint ? white : white.replace(`stroke="none"`, `stroke="#222" stroke-width=".4"`);
}

function inkStroke(tag) {
  return tag.replace(/stroke="(#\w+)"/g, (_, color) => {
    // Mačkin rep je debela linija u boji lika, preko još deblje tamne.
    const isTail = CHARACTER_COLORS.has(color) && tag.includes(`stroke-width="1.4"`);
    return color === "#fff" || isTail ? `stroke="#fff"` : `stroke="#222"`;
  });
}
