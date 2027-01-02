// Fajlovi za preuzimanje: A4 PDF za printanje i SVG za laserski rezač.

import { drawBoard } from "./board.js?v=1660fa780651de8199f531729b8198dbc33cc8da";
import { boardBox, cutLines } from "./cuts.js?v=1660fa780651de8199f531729b8198dbc33cc8da";
import { line } from "./svg.js?v=1660fa780651de8199f531729b8198dbc33cc8da";

/** Širina okvira na papiru. Ista je za svaki broj dijelova. */
export const PRINT_WIDTH_MM = 196;

const PAGE_MM = { width: 210, height: 297 };
const PAGE_PX = { width: 2480, height: 3508 };    // A4 na 300 dpi
const PAGE_PT = { width: 595.276, height: 841.89 };

/** SVG s linijama za rezanje u stvarnoj veličini. */
export function laserSvg({ cut, size }) {
  const { left, top, width, height } = boardBox(size);
  const heightMm = (height * PRINT_WIDTH_MM / width).toFixed(3);
  const lines = cutLines(cut, size).map(path => line(path, "#f00", 0.1)).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${PRINT_WIDTH_MM}mm" height="${heightMm}mm" viewBox="${left} ${top} ${width} ${height}">${lines}</svg>`;
  return new Blob([svg], { type: "image/svg+xml" });
}

export async function printablePdf(puzzle) {
  const jpeg = await rasterize(pageSvg(puzzle));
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

/** A4 stranica, u milimetrima: tabla, uputstvo i linija za provjeru mjere. */
export function pageSvg(puzzle) {
  const { left, top, width, height } = boardBox(puzzle.size);
  const scale = PRINT_WIDTH_MM / width;
  const textTop = 23 + height * scale;
  const text = (y, content) =>
    `<text x="105" y="${y}" font-family="Arial,Helvetica,sans-serif" font-size="4" text-anchor="middle" fill="#444">${content}</text>`;
  const instructions = puzzle.colored
    ? "Printaj na 100%, zalijepi na karton 2–3 mm, pa reži po tankim linijama."
    : "Printaj na 100%, oboji, zalijepi na karton 2–3 mm, pa reži po isprekidanim linijama.";
  const rulerY = textTop + 18;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${PAGE_PX.width}" height="${PAGE_PX.height}" viewBox="0 0 ${PAGE_MM.width} ${PAGE_MM.height}">
    <rect width="${PAGE_MM.width}" height="${PAGE_MM.height}" fill="#fff"/>
    <g transform="translate(7,12) scale(${scale}) translate(${-left},${-top})">${drawBoard(puzzle)}</g>
    ${text(textTop, instructions)}
    ${text(textTop + 7, "Svaki dio paše na svako mjesto. Okvir ostaje u jednom komadu.")}
    ${text(textTop + 14, "Provjera mjere: ova linija je 50 mm")}
    <path d="M80,${rulerY}h50M80,${rulerY - 1.5}v3M130,${rulerY - 1.5}v3" stroke="#222" stroke-width=".4"/>
  </svg>`;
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
