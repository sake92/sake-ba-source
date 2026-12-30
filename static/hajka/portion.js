// Crta jednu od četiri porcije: jedan ćevap (0-4 tačna), petica u pola lepine (5-6),
// sedmica u cijeloj (7-9) i desetka u velikoj s ekstra lukom (10).
// Raspored luka i mrlja je izračunat, ne nasumičan, da slika uvijek bude ista.
const fract = n => n - Math.floor(n);
const n1 = n => n.toFixed(1);

const defs = `<defs>
  <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#d3d9d8"/><stop offset=".45" stop-color="#8b9696"/><stop offset="1" stop-color="#c3cbca"/></linearGradient>
  <linearGradient id="meat"><stop stop-color="#5d2c18"/><stop offset=".4" stop-color="#a45a38"/><stop offset="1" stop-color="#5a2a17"/></linearGradient>
  <radialGradient id="crust" cx=".45" cy=".25" r=".85"><stop stop-color="#f3d294"/><stop offset=".6" stop-color="#dfa659"/><stop offset="1" stop-color="#b06d2c"/></radialGradient>
  <radialGradient id="char"><stop stop-color="#24140c"/><stop offset=".45" stop-color="#4a2712"/><stop offset="1" stop-color="#b8692a" stop-opacity="0"/></radialGradient>
</defs>`;
const plate = `<ellipse cx="170" cy="158" rx="166" ry="58" fill="#4f5a59"/><ellipse cx="170" cy="154" rx="166" ry="58" fill="url(#metal)"/>
  <ellipse cx="170" cy="155" rx="150" ry="48" fill="#7d8887"/><ellipse cx="170" cy="158" rx="146" ry="45" fill="url(#metal)" opacity=".75"/>`;

function cevap(x, y, length, angle, i) {
  const burns = [0.22, 0.48, 0.74].map((p, k) => `<ellipse cx="${n1(fract(i * 0.37 + k * 0.61) * 12 - 6)}" cy="${n1(length * p)}" rx="6" ry="2.6" fill="#32180d" opacity=".7"/>`).join("");
  return `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(angle)})"><g class="cevap" style="animation-delay:${i * 90}ms">
    <rect x="-12.5" width="25" height="${length}" rx="11" fill="url(#meat)" stroke="#401d0f" stroke-width="1.5"/>${burns}
    <path d="M-4 9V${length - 13}" stroke="#e2a27c" stroke-width="3" stroke-linecap="round" stroke-dasharray="9 7 4 8" opacity=".75"/></g></g>`;
}
function onionHeap(count, cx, cy, rx, height) {
  return Array.from({ length: count }, (_, i) => {
    const across = fract(i * 0.7549 + 0.3) * 2 - 1, up = fract(i * 0.5698 + 0.1) * (1 - across * across);
    return { x: cx + across * rx, y: cy - up * height + (1 - across * across) * 7, i };
  }).sort((a, b) => a.y - b.y).map(({ x, y, i }) =>
    `<rect x="-5.5" y="-4" width="11" height="8" rx="2" fill="${["#fffef6", "#f3f5e4", "#e6ecd2"][i % 3]}" stroke="#bfc9a6" stroke-width=".8" transform="translate(${n1(x)} ${n1(y)}) rotate(${i * 47 % 180})"/>`).join("");
}
function burnMarks(count, cx, cy, rx, ry) {
  return Array.from({ length: count }, (_, i) => {
    const a = i * 2.4, r = Math.sqrt((i + 0.5) / count), size = 4 + fract(i * 0.71) * 7;
    return `<ellipse cx="${n1(cx + Math.cos(a) * r * rx)}" cy="${n1(cy + Math.sin(a) * r * ry)}" rx="${n1(size * 1.25)}" ry="${n1(size * 0.8)}" fill="url(#char)"/>`;
  }).join("");
}
// Ćevapi vire ispod gornje kore, a donja viri ispod njih. x je lijevi rub, w širina, top vrh lepine.
function lepina(count, { x, w, top, half = false }) {
  const X = p => n1(x + w * p), base = 148, h = base - top, Y = p => n1(top + h * p);
  const bottom = `<path d="M${X(0.01)} ${base - 6}C${X(0.06)} ${base + 62} ${X(half ? 0.8 : 0.94)} ${base + 62} ${X(0.99)} ${base - 6}Z" fill="#edc885" stroke="#b06d2c" stroke-width="3"/>
    <path d="M${X(0.03)} ${base - 8}C${X(0.12)} ${base + 40} ${X(0.88)} ${base + 40} ${X(0.97)} ${base - 8}C${X(0.85)} ${base - 56} ${X(0.15)} ${base - 56} ${X(0.03)} ${base - 8}Z" fill="#7a4a24"/>`;
  const meat = Array.from({ length: count }, (_, i) => {
    const p = count === 1 ? 0.5 : i / (count - 1), back = i % 2;
    return { back, svg: cevap(x + w * (half ? 0.21 + p * 0.6 : 0.14 + p * 0.72), base - (half ? 44 : 52) + Math.sin(p * Math.PI) * (half ? 5 : 13) - back * 12, 78, (0.5 - p) * (half ? 16 : 34), i) };
  }).sort((a, b) => b.back - a.back).map(m => m.svg).join("");
  const edge = `C${X(0.86)} ${Y(0.62)} ${X(0.66)} ${Y(0.7)} ${X(0.5)} ${Y(0.66)}S${X(0.16)} ${Y(0.6)} ${X(0)} ${base}`;
  const outline = half
    ? `M${X(0)} ${base}C${X(-0.03)} ${Y(0.35)} ${X(0.3)} ${Y(0)} ${X(0.8)} ${Y(0)}L${X(1)} ${base}${edge}Z`
    : `M${X(0)} ${base}C${X(-0.05)} ${Y(0.55)} ${X(0.12)} ${Y(0.14)} ${X(0.36)} ${Y(0.03)}S${X(0.62)} ${Y(0.04)} ${X(0.76)} ${Y(0.16)}S${X(1.04)} ${Y(0.6)} ${X(1)} ${base}${edge}Z`;
  const cut = half ? `<path d="M${X(0.8)} ${Y(0.02)}L${X(0.99)} ${base - 2}" stroke="#fae7b8" stroke-width="10" stroke-linecap="round"/>` : "";
  const flap = `<path d="${outline}" fill="url(#crust)" stroke="#a5642a" stroke-width="3" stroke-linejoin="round"/>
    ${burnMarks(half ? 10 : 17, x + w * (half ? 0.48 : 0.5), +Y(0.36), w * (half ? 0.27 : 0.38), h * 0.24)}
    <path d="M${X(1)} ${base}${edge}" fill="none" stroke="#fae7b8" stroke-width="7" stroke-linecap="round"/>${cut}`;
  return bottom + meat + flap;
}

export function portion(score) {
  const food = score >= 10 ? lepina(10, { x: 14, w: 272, top: 42 }) + onionHeap(110, 270, 186, 56, 46) + onionHeap(34, 60, 190, 34, 18)
    : score >= 7 ? lepina(7, { x: 22, w: 214, top: 58 }) + onionHeap(60, 272, 172, 40, 34)
    : score >= 5 ? lepina(5, { x: 48, w: 154, top: 66, half: true }) + onionHeap(40, 248, 174, 34, 28)
    : cevap(196, 132, 66, 62, 0) + onionHeap(7, 226, 166, 18, 8);
  return `<svg viewBox="0 22 340 196" aria-hidden="true">${defs}${plate}${food}</svg>`;
}
