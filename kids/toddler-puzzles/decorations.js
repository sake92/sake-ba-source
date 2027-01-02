// Ukrasi: priroda oko puteva i sitnice na tlu.

import { ellipse, line, outline, place } from "./svg.js?v=1660fa780651de8199f531729b8198dbc33cc8da";

/** Crtež koji već ima svoj obris, postavljen na (x, y). */
const put = (x, y, scale, content) =>
  `<g transform="translate(${x},${y}) scale(${scale})"><g ${outline(0.6)}>${content}</g></g>`;

export const tree = (x, y, scale) => put(x, y, scale, `
  <path d="M-1,6V1H1V6Z" fill="#9a6238"/>
  <path d="M-4,3a3,3 0 0 1 -1,-5a4,4 0 0 1 5,-4.5a4,4 0 0 1 5,4.5a3,3 0 0 1 -1,5Z" fill="#3fa053"/>
  <g fill="#e8463a" stroke="none">
    <circle cx="-2" cy="-1" r=".8"/>
    <circle cx="2" cy="-2.5" r=".8"/>
    <circle cx="1.5" cy="1" r=".8"/>
  </g>`);

export const pine = (x, y, scale) => put(x, y, scale, `
  <path d="M-1,6V3H1V6Z" fill="#9a6238"/>
  <path d="M0,-7L3,-3H2L4.5,.5H3L5.5,4H-5.5L-3,.5H-4.5L-2,-3H-3Z" fill="#2c8a5c"/>`);

export function flower(x, y, scale, color) {
  const petals = Array.from({ length: 5 }, (_, i) => {
    const angle = i * 2 * Math.PI / 5;
    const cx = (1.5 * Math.cos(angle)).toFixed(2), cy = (1.5 * Math.sin(angle)).toFixed(2);
    return `<circle cx="${cx}" cy="${cy}" r="1.1" fill="${color}" stroke-width=".35"/>`;
  });
  return put(x, y, scale, `
  <path d="M0,0V4" stroke="#2c8a5c" stroke-width=".9"/>
  ${petals.join("")}
  <circle r="1" fill="#ffd93b" stroke-width=".35"/>`);
}

export function sun(x, y) {
  const rays = Array.from({ length: 12 }, (_, i) => {
    const angle = i * Math.PI / 6, dx = Math.cos(angle), dy = Math.sin(angle);
    return line(`M${8 * dx},${8 * dy}L${10.3 * dx},${10.3 * dy}`, "#f7a61c", 1.3);
  });
  return place(x, y, `
  ${rays.join("")}
  ${ellipse(0, 0, 6.3, 6.3, "#ffd93b")}
  ${ellipse(-2, -0.8, 0.8, 0.8, "#26262e", `stroke="none"`)}
  ${ellipse(2, -0.8, 0.8, 0.8, "#26262e", `stroke="none"`)}
  <path d="M-1.8,1.6q1.8,1.9 3.6,0" fill="none"/>`, { scale: 0.95 });
}

export const cloud = (x, y, scale) => place(x, y,
  `<path d="M-7,3a3,3 0 0 1 0,-6a4.5,4.5 0 0 1 8,-2a4,4 0 0 1 6,4a2.3,2.3 0 0 1 0,4Z" fill="#fff"/>`,
  { scale });

/** Ulaz u tunel. */
export const burrow = (x, y) => place(x, y,
  ellipse(0, 0, 5, 1.9, "#8d5c34") + ellipse(0, 0.2, 3.5, 1.1, "#4a2e1d", `stroke="none"`));

export const reeds = (x, y, scale = 1) => place(x, y, `
  <path d="M-1.6,3.4Q-1.8,0 -2.6,-2.4M0,3.4V-4M1.6,3.4Q1.7,0 2.5,-1.6" fill="none" stroke="#3f8f3c" stroke-width=".7"/>
  <path d="M-3.3,-2C-3.6,-4 -3,-5 -2.8,-5C-2.4,-5 -1.8,-4 -2,-2.2ZM-.7,-3.4V-6.2a.7,.7 0 0 1 1.4,0V-3.4ZM1.9,-1.2C1.8,-3 2.4,-4.2 2.8,-4.2C3.2,-4 3.5,-2.8 3.1,-1.1Z" fill="#8a5a33" stroke-width=".4"/>`,
  { scale });

export const lilyPad = (x, y, { flower = false, scale = 1 } = {}) => place(x, y, `
  <path d="M0,0L2,-.9A2.2,1.7 0 1 0 2,.9Z" fill="#4fae4a" stroke-width=".4"/>
  ${flower ? `<path d="M-1.6,-.4Q-1.5,-1.8 -.6,-1.1Q-.4,-2.4 .2,-1.1Q1,-1.8 1,-.4Q-.3,.5 -1.6,-.4Z" fill="#ff9ec4" stroke-width=".35"/>` : ""}`,
  { scale });

export const ant = (x, y, rotate) => place(x, y, `
  <path d="M-1,0l-1.2,2.2M0,0v2.4M1,0l1.2,2.2M-1,0l-1.2,-2.2M0,0v-2.4M1,0l1.2,-2.2" fill="none" stroke-width=".5"/>
  <path d="M3.3,-.6l1.4,-1.3M3.3,.6l1.4,1.3" fill="none" stroke-width=".45"/>
  <ellipse cx="-2.5" cy="0" rx="1.9" ry="1.45" fill="#c8402f"/>
  <ellipse cx="0" cy="0" rx="1.15" ry="1" fill="#c8402f"/>
  <ellipse cx="2.5" cy="0" rx="1.4" ry="1.3" fill="#c8402f"/>
  <ellipse cx="2.9" cy="-0.5" rx="0.35" ry="0.35" fill="#fff" stroke="none"/>
  <ellipse cx="2.9" cy="0.5" rx="0.35" ry="0.35" fill="#fff" stroke="none"/>`,
  { scale: 0.95, rotate });

const pebble = (x, y, scale, i) =>
  ellipse(x, y, 1.5 * scale, 1.1 * scale, i % 2 ? "#d9a873" : "#8d5c34", `stroke="#6b4226" stroke-width=".35"`);

const grass = (x, y) => line(
  `M${x - 1.4},${y - 1.6}L${x - 0.6},${y + 1}L${x},${y - 2.2}L${x + 0.6},${y + 1}L${x + 1.4},${y - 1.6}`,
  "#4f9a3c", 0.5, `stroke-linejoin="round"`);

/** Kamenčići u zemlji ili trava. spots: lista [x, y, veličina]. */
export const groundDetails = (theme, spots) => spots
  .map(([x, y, scale], i) => theme.surface === "dirt" ? pebble(x, y, scale, i) : grass(x, y))
  .join("");
