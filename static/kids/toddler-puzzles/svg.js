// Male pomoćne funkcije za sastavljanje SVG-a.

export const INK = "#3b3b46";

export const outline = width =>
  `stroke="${INK}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"`;

export const ellipse = (x, y, rx, ry, fill, attributes = "") =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${attributes}/>`;

/** Linija bez ispune. */
export const line = (path, color, width, attributes = "") =>
  `<path d="${path}" fill="none" stroke="${color}" stroke-width="${width}" ${attributes}/>`;

/** Crtež s tamnim obrisom, postavljen na (x, y). */
export const place = (x, y, content, { scale = 1, rotate = 0 } = {}) =>
  `<g transform="translate(${x},${y}) rotate(${rotate}) scale(${scale})" ${outline(0.65)}>${content}</g>`;
