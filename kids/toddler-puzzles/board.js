// Cijela tabla: pozadina, dijelovi i linije za rezanje. Isti crtež ide na ekran i u PDF.

import { CHARACTERS } from "./characters.js?v=1660fa780651de8199f531729b8198dbc33cc8da";
import { CELL, cutLines, frameOutline, pieceOutline } from "./cuts.js?v=1660fa780651de8199f531729b8198dbc33cc8da";
import { drawPiece } from "./piece.js?v=1660fa780651de8199f531729b8198dbc33cc8da";
import { drawScenery } from "./scenery.js?v=1660fa780651de8199f531729b8198dbc33cc8da";
import { INK, line } from "./svg.js?v=1660fa780651de8199f531729b8198dbc33cc8da";
import { THEMES } from "./themes.js?v=1660fa780651de8199f531729b8198dbc33cc8da";

/** Gornji lijevi ugao dijela na tabli. */
export const piecePosition = (index, size) => [index % size * CELL, Math.floor(index / size) * CELL];

export function drawBoard({ theme: themeId, size, cut, label, colored, pieces }) {
  const theme = THEMES[themeId];
  const background = `<rect x="-5" y="-5" width="70" height="70" fill="${theme.ground}"/>`;
  const drawn = pieces.map((piece, i) => `
    <g transform="translate(${piecePosition(i, size)})"><g clip-path="url(#piece-clip)">
      ${background}${drawPiece(theme, piece, colored)}
    </g></g>`);
  const picture = `<g clip-path="url(#frame-clip)">${drawScenery({ theme, size, label, colored })}</g>${drawn.join("")}`;

  return `
    <defs>
      <clipPath id="piece-clip"><path d="${pieceOutline(cut)}"/></clipPath>
      <clipPath id="frame-clip"><path d="${frameOutline(size)}"/></clipPath>
    </defs>
    ${colored ? picture : toColoringPage(picture)}
    ${drawCutLines(cut, size, colored)}`;
}

// Na bojanci su linije za rezanje isprekidane, da se razlikuju od crteža.
const drawCutLines = (cut, size, colored) => cutLines(cut, size)
  .map(path => colored ? line(path, "#222", 0.3) : line(path, "#888", 0.35, `stroke-dasharray="1.6 1"`))
  .join("");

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
