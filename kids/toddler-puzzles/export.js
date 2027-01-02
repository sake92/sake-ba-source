// Fajlovi za preuzimanje: A4 PDF s dijelovima, A4 PDF s podlogom i SVG za laserski rezač.

import { drawBase, drawPieces, gridPosition } from "./board.js?v=f73264b254f111924c2fbfd8dd794e78ba37e153";
import { PIECE_BOX, pieceOutline } from "./cuts.js?v=f73264b254f111924c2fbfd8dd794e78ba37e153";
import { baseBox } from "./scenery.js?v=f73264b254f111924c2fbfd8dd794e78ba37e153";
import { line } from "./svg.js?v=f73264b254f111924c2fbfd8dd794e78ba37e153";

const PAGE_MM = { width: 210, height: 297 };
const PAGE_PX = { width: 2480, height: 3508 };    // A4 na 300 dpi
const PAGE_PT = { width: 595.276, height: 841.89 };

// Dijelovi su razmaknuti, pa se list prvo ravno razreže između njih, a onda svaki dio posebno.
const MARGIN_MM = 7;
const TOP_MM = 12;
const COLUMN_GAP_MM = 4;
const ROW_GAP_MM = 9;

/** Koliko je milimetara jedna jedinica crteža: najviše što stane, a da dijelovi i podloga budu u istoj mjeri. */
export function printScale(size) {
  const available = PAGE_MM.width - 2 * MARGIN_MM;
  const piecesScale = (available - (size - 1) * COLUMN_GAP_MM) / (size * PIECE_BOX.size);
  const baseScale = available / baseBox(size).width;
  return Math.min(piecesScale, baseScale);
}

/** Mjesto dijela na listu, u milimetrima. */
function printTransform(index, size) {
  const scale = printScale(size), box = PIECE_BOX.size * scale;
  const { column, row } = gridPosition(index, size);
  const left = (PAGE_MM.width - size * box - (size - 1) * COLUMN_GAP_MM) / 2;
  const x = left + column * (box + COLUMN_GAP_MM) - PIECE_BOX.start * scale;
  const y = TOP_MM + row * (box + ROW_GAP_MM) - PIECE_BOX.start * scale;
  return `translate(${x},${y}) scale(${scale})`;
}

/** A4 samo s linijama za rezanje. Dijelovi su na istim mjestima kao na isprintanom listu. */
export function laserSvg({ cut, size, pieces }) {
  const outline = pieceOutline(cut);
  const lines = pieces.map((_, i) =>
    `<g transform="${printTransform(i, size)}">${line(outline, "#f00", 0.1)}</g>`).join("");
  const { width, height } = PAGE_MM;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}mm" height="${height}mm" viewBox="0 0 ${width} ${height}">${lines}</svg>`;
  return new Blob([svg], { type: "image/svg+xml" });
}

export const piecesPdf = puzzle => pagePdf(piecesPage(puzzle));
export const basePdf = puzzle => pagePdf(basePage(puzzle));

async function pagePdf(svg) {
  const jpeg = await rasterize(svg);
  return imagePdf(new Uint8Array(await jpeg.arrayBuffer()));
}

export function download(filename, blob) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
}

/** A4 stranica, u milimetrima. */
const page = content => `
  <svg xmlns="http://www.w3.org/2000/svg" width="${PAGE_PX.width}" height="${PAGE_PX.height}" viewBox="0 0 ${PAGE_MM.width} ${PAGE_MM.height}">
    <rect width="${PAGE_MM.width}" height="${PAGE_MM.height}" fill="#fff"/>
    ${content}
  </svg>`;

const pageText = (y, content) =>
  `<text x="${PAGE_MM.width / 2}" y="${y}" font-family="Arial,Helvetica,sans-serif" font-size="4" text-anchor="middle" fill="#444">${content}</text>`;

/** List s dijelovima: razmaknuti dijelovi, uputstvo i linija za provjeru mjere. */
function piecesPage(puzzle) {
  const { size, colored } = puzzle;
  const textTop = TOP_MM + size * PIECE_BOX.size * printScale(size) + (size - 1) * ROW_GAP_MM + 12;
  const rulerY = textTop + 18;
  return page(`
    ${drawPieces(puzzle, printTransform)}
    ${pageText(textTop, `Printaj na 100%${colored ? "" : ", oboji"} i zalijepi na tanji karton, npr. kutiju od pahuljica.`)}
    ${pageText(textTop + 7, "Prvo ravno razreži između dijelova, pa svaki izreži po liniji. Svaki paše na svako mjesto.")}
    ${pageText(textTop + 14, "Provjera mjere: ova linija je 50 mm")}
    <path d="M80,${rulerY}h50M80,${rulerY - 1.5}v3M130,${rulerY - 1.5}v3" stroke="#222" stroke-width=".4"/>`);
}

/** List s podlogom, u istoj mjeri kao dijelovi. */
function basePage(puzzle) {
  const { left, top, width, height } = baseBox(puzzle.size);
  const scale = printScale(puzzle.size);
  const x = (PAGE_MM.width - width * scale) / 2 - left * scale;
  const y = TOP_MM - top * scale;
  return page(`
    <g transform="translate(${x},${y}) scale(${scale})">${drawBase(puzzle)}</g>
    ${pageText(TOP_MM + height * scale + 10, "Podloga se ne reže. Slaži dijelove na bijela mjesta, kako god hoćeš.")}`);
}

async function rasterize(svg) {
  const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
  try {
    const image = new Image();
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = reject;
      image.src = url;
    });
    const canvas = document.createElement("canvas");
    canvas.width = PAGE_PX.width;
    canvas.height = PAGE_PX.height;
    canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
    return await new Promise(resolve => canvas.toBlob(resolve, "image/jpeg", 0.93));
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Najmanji ispravan PDF: jedna A4 stranica s jednom JPEG slikom preko cijele. */
function imagePdf(jpeg) {
  const encoder = new TextEncoder();
  const chunks = [], objectOffsets = [];
  let length = 0;
  const write = data => {
    const bytes = typeof data === "string" ? encoder.encode(data) : data;
    chunks.push(bytes);
    length += bytes.length;
  };
  const writeObject = (...content) => {
    objectOffsets.push(length);
    write(`${objectOffsets.length} 0 obj\n`);
    content.forEach(write);
    write("\nendobj\n");
  };

  const { width, height } = PAGE_PT;
  const drawImage = `q ${width} 0 0 ${height} 0 0 cm /Image Do Q`;

  write("%PDF-1.4\n");
  writeObject("<</Type/Catalog/Pages 2 0 R/ViewerPreferences<</PrintScaling/None>>>>");
  writeObject("<</Type/Pages/Kids[3 0 R]/Count 1>>");
  writeObject(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${width} ${height}]/Resources<</XObject<</Image 4 0 R>>>>/Contents 5 0 R>>`);
  writeObject(
    `<</Type/XObject/Subtype/Image/Width ${PAGE_PX.width}/Height ${PAGE_PX.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpeg.length}>>\nstream\n`,
    jpeg,
    "\nendstream");
  writeObject(`<</Length ${drawImage.length}>>\nstream\n${drawImage}\nendstream`);

  const tableStart = length, entries = objectOffsets.length + 1;
  // Svaki red tabele mora imati tačno 20 bajtova.
  const rows = objectOffsets.map(offset => `${String(offset).padStart(10, "0")} 00000 n \n`).join("");
  write(`xref\n0 ${entries}\n0000000000 65535 f \n${rows}`);
  write(`trailer\n<</Size ${entries}/Root 1 0 R>>\nstartxref\n${tableStart}\n%%EOF`);
  return new Blob(chunks, { type: "application/pdf" });
}
