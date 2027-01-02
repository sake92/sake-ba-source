// Likovi koji mogu biti u puzzli. Crtaju se oko tačke (0,0), otprilike od -10 do 10 u oba smjera.
// colors: boje koje lik može imati; draw dobije jednu od njih.

const eye = (x, y, r) => `
      <ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r}" fill="#26262e" stroke="none"/>
      <ellipse cx="${x + 0.3}" cy="${y - 0.35}" rx="${r * 0.35}" ry="${r * 0.35}" fill="#fff" stroke="none"/>`;

const cheek = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="1.1" ry="0.75" fill="#ff9eae" stroke="none"/>`;

const carrot = (x, y, angle, scale) => `
      <g transform="translate(${x},${y}) rotate(${angle}) scale(${scale})">
        <path d="M0,-4C-1,-7 -3,-8 -3.6,-7.4C-3,-6 -2,-5 0,-4C-.6,-7 0,-9 .4,-9C1,-8 .8,-6 0,-4C1,-6 3,-8 3.8,-7.2C3.4,-5.6 2,-4.6 0,-4Z" fill="#46b04f"/>
        <path d="M-2.8,-3C-1.6,-5 1.6,-5 2.8,-3C3,1 1,6 0,8.5C-1,6 -3,1 -2.8,-3Z" fill="#ff8a2b"/>
        <path d="M-2.6,-1h1.8M2.5,1h-1.6M-1.7,3.4h1.4" fill="none"/>
      </g>`;

export const CHARACTERS = [
  {
    id: "zec",
    name: "Zec",
    colors: ["#fff", "#c9a27a", "#b9bcc6", "#f3dcae", "#8a6a55"],
    draw: color => `
      <ellipse cx="0" cy="6.3" rx="4.9" ry="4.2" fill="${color}"/>
      <ellipse cx="-2.6" cy="-7" rx="1.8" ry="4.6" fill="${color}" transform="rotate(-8 -2.6 -7)"/>
      <ellipse cx="2.6" cy="-7" rx="1.8" ry="4.6" fill="${color}" transform="rotate(8 2.6 -7)"/>
      <ellipse cx="-2.6" cy="-6.8" rx="0.8" ry="3.2" fill="#ffb3c1" stroke="none" transform="rotate(-8 -2.6 -7)"/>
      <ellipse cx="2.6" cy="-6.8" rx="0.8" ry="3.2" fill="#ffb3c1" stroke="none" transform="rotate(8 2.6 -7)"/>
      <ellipse cx="0" cy="0" rx="5.4" ry="4.9" fill="${color}"/>
      ${eye(-2.2, -0.6, 0.95)}
      ${eye(2.2, -0.6, 0.95)}
      ${cheek(-3.5, 1.5)}
      ${cheek(3.5, 1.5)}
      <ellipse cx="0" cy="1" rx="0.8" ry="0.55" fill="#ff7f96"/>
      <path d="M0,1.6V2.4M-1.3,2.6q.7,.7 1.3,-.2q.6,.9 1.3,.2" fill="none"/>
      <ellipse cx="-2.6" cy="9.6" rx="2" ry="1.1" fill="${color}"/>
      <ellipse cx="2.6" cy="9.6" rx="2" ry="1.1" fill="${color}"/>
      <ellipse cx="-1.8" cy="6" rx="1" ry="1.5" fill="${color}"/>
      <ellipse cx="1.8" cy="6" rx="1" ry="1.5" fill="${color}"/>`,
  },
  {
    id: "mrkve",
    name: "Mrkve",
    colors: [],
    draw: () => `
      ${carrot(-5, 1, 14, 0.95)}
      ${carrot(5, 1, -14, 0.95)}
      ${carrot(0, 1.3, 0, 1.08)}`,
  },
  {
    id: "lisica",
    name: "Lisica",
    colors: ["#f5822a", "#c9ccd6", "#b5532a"],
    draw: color => `
      <path d="M3,9C10,10.5 11.5,3 8.4,-1C7,1.5 4.5,3 3,6Z" fill="${color}"/>
      <path d="M8.4,-1C7.7,.2 6.9,1.2 6,2.2Q8,3.2 9.9,2.2Q9.7,.6 8.4,-1Z" fill="#fff"/>
      <path d="M-4.4,9.6C-5.4,4 -3,1 0,1C3,1 5.4,4 4.4,9.6Z" fill="${color}"/>
      <path d="M-2,9.6C-2.6,6 -1.6,3 0,3C1.6,3 2.6,6 2,9.6Z" fill="#fff" stroke="none"/>
      <path d="M-6,-4.5L-5.8,-10.3L-1.5,-7.2ZM6,-4.5L5.8,-10.3L1.5,-7.2Z" fill="${color}"/>
      <path d="M-5,-6.6L-4.9,-8.6L-3.3,-7.4ZM5,-6.6L4.9,-8.6L3.3,-7.4Z" fill="#5b3a2e" stroke="none"/>
      <path d="M-6.8,-2.4C-5.6,-8.4 5.6,-8.4 6.8,-2.4C5,1 2,3.6 0,3.6C-2,3.6 -5,1 -6.8,-2.4Z" fill="${color}"/>
      <path d="M-6.5,-2.2C-4.4,-2.6 -1.8,-1 0,1.2C1.8,-1 4.4,-2.6 6.5,-2.2C5,.9 2,3.3 0,3.3C-2,3.3 -5,.9 -6.5,-2.2Z" fill="#fff" stroke="none"/>
      ${eye(-2.5, -2.9, 0.95)}
      ${eye(2.5, -2.9, 0.95)}
      <ellipse cx="0" cy="2.3" rx="1.1" ry="0.85" fill="#26262e"/>`,
  },
  {
    id: "krtica",
    name: "Krtica",
    colors: ["#8f84b8", "#6f7787", "#a0725a"],
    draw: color => `
      <g transform="translate(8.1,1) rotate(8)">
        <path d="M0,-8.5V4" fill="none" stroke="#8a5a33" stroke-width="1.3"/>
        <path d="M-1.6,-8.7H1.6" fill="none"/>
        <path d="M-2.2,3.6H2.2V7Q0,10 -2.2,7Z" fill="#b9c4d0"/>
      </g>
      <path d="M-6,9C-8,1 -5.6,-6.5 0,-6.5C5.6,-6.5 8,1 6,9Q0,11 -6,9Z" fill="${color}"/>
      <path d="M-3.4,9.6C-4.6,4.5 -2.4,3.4 0,3.4C2.4,3.4 4.6,4.5 3.4,9.6Q0,10.4 -3.4,9.6Z" fill="#cfc6ea"/>
      <path d="M-5.7,-3.8C-5.4,-9.6 5.4,-9.6 5.7,-3.8Z" fill="#ffd23f"/>
      <path d="M-6.8,-3.8H6.8" fill="none"/>
      <ellipse cx="0" cy="-6.3" rx="1.6" ry="1.6" fill="#fffbe0"/>
      ${eye(-2.4, -1.4, 0.8)}
      ${eye(2.4, -1.4, 0.8)}
      ${cheek(-4, 0.8)}
      ${cheek(4, 0.8)}
      <ellipse cx="0" cy="0.6" rx="1.7" ry="1.2" fill="#ff9fb0"/>
      <path d="M-1.2,2.5q1.2,1 2.4,0" fill="none"/>
      <ellipse cx="-6" cy="5" rx="2.1" ry="1.7" fill="#ffb9c4"/>
      <ellipse cx="6.6" cy="4.2" rx="2.1" ry="1.7" fill="#ffb9c4"/>`,
  },
  {
    id: "medo",
    name: "Medo",
    colors: ["#a8683a", "#f4efe6", "#6b4a38", "#d8a55e"],
    draw: color => `
      <ellipse cx="2.6" cy="3.4" rx="8.2" ry="5.6" fill="${color}"/>
      <ellipse cx="8.6" cy="7.3" rx="2.5" ry="1.6" fill="${color}"/>
      <ellipse cx="-7.3" cy="-3.2" rx="1.9" ry="1.9" fill="${color}"/>
      <ellipse cx="-0.6" cy="-4.2" rx="1.9" ry="1.9" fill="${color}"/>
      <ellipse cx="-7.3" cy="-3.1" rx="0.8" ry="0.8" fill="#e8b98a" stroke="none"/>
      <ellipse cx="-0.6" cy="-4.1" rx="0.8" ry="0.8" fill="#e8b98a" stroke="none"/>
      <ellipse cx="-4.3" cy="1.8" rx="5.3" ry="4.8" fill="${color}"/>
      <ellipse cx="-4.6" cy="3.5" rx="2.5" ry="1.9" fill="#f0cfa4"/>
      <ellipse cx="-4.6" cy="2.7" rx="0.95" ry="0.65" fill="#3a2a22"/>
      <path d="M-7.6,.8q.9,.9 1.8,0M-3.4,.8q.9,.9 1.8,0M-5.3,4.2q.7,.5 1.4,0" fill="none"/>
      ${cheek(-7.9, 2.6)}
      ${cheek(-1.2, 2.6)}
      <ellipse cx="-3" cy="8" rx="2.5" ry="1.4" fill="${color}"/>
      <path d="M2.5,-6h2l-2,2.2h2M6.2,-9h2.6l-2.6,2.8h2.6" fill="none" stroke-width=".8"/>`,
  },
  {
    id: "jez",
    name: "Jež",
    colors: ["#8b5e3c", "#6c6570", "#b98243"],
    draw: color => `
      <path d="M-6.62,2.72L-4.42,1.93L-5.83,-0.09L-3.52,-0.07L-4.29,-2.48L-2.10,-1.66L-2.14,-4.21L-0.30,-2.67L0.39,-5.10L1.69,-3.00L3.04,-5.06L3.67,-2.61L5.55,-4.09L5.44,-1.55L7.65,-2.30L6.82,0.09L9.13,0.14L7.67,2.12L9.85,2.97L7.89,4.34L9.72,5.91L8,8H-5Z" fill="${color}"/>
      <path d="M-9.8,5.2C-7.5,2.8 -5.5,-.6 -2.6,-.4C.6,0 .6,8.4 -2.4,8.4H-6C-8.4,8.4 -9,6.6 -9.8,5.2Z" fill="#f7d9ae"/>
      <ellipse cx="-9.6" cy="5" rx="1.1" ry="1" fill="#3a2a22"/>
      ${eye(-5.2, 3, 0.9)}
      ${cheek(-3.5, 5.4)}
      <path d="M-7.7,6.4q1,.9 2,.1" fill="none"/>
      <ellipse cx="-1.5" cy="8.8" rx="1.7" ry="1" fill="#f7d9ae"/>
      <ellipse cx="5" cy="8.8" rx="1.7" ry="1" fill="#f7d9ae"/>
      <path d="M0,-3.4C-3.6,-3.4 -3.6,-9.4 0,-8.2C3.6,-9.4 3.6,-3.4 0,-3.4Z" fill="#e63e36" transform="translate(2.4,-1.4)"/>
      <path d="M2.4,-9.4q0,-1.2 .8,-1.6" fill="none"/>
      <path d="M2.7,-10q2,-1.4 2.8,.1q-1.6,1 -2.8,-.1Z" fill="#46b04f"/>`,
  },
  {
    id: "mis",
    name: "Miš",
    colors: ["#a9b4c4", "#fff", "#c8a68a"],
    draw: color => `
      <path d="M4,8C10,9.5 11,4 7.6,3.6" fill="none" stroke="#e88fa0" stroke-width="1.1"/>
      <ellipse cx="1" cy="5" rx="4.6" ry="4.9" fill="${color}"/>
      <ellipse cx="1" cy="6.2" rx="2.5" ry="3" fill="#e4e9f0" stroke="none"/>
      <ellipse cx="-3.6" cy="-6.2" rx="2.7" ry="3" fill="${color}"/>
      <ellipse cx="4.6" cy="-6.2" rx="2.7" ry="3" fill="${color}"/>
      <ellipse cx="-3.6" cy="-6" rx="1.5" ry="1.8" fill="#ffb3c1" stroke="none"/>
      <ellipse cx="4.6" cy="-6" rx="1.5" ry="1.8" fill="#ffb3c1" stroke="none"/>
      <path d="M-4.6,-3.2C-4,-7 6,-7 6.6,-3.2C6.6,0 3,3 1,3C-1,3 -4.6,0 -4.6,-3.2Z" fill="${color}"/>
      ${eye(-1.3, -2.3, 0.95)}
      ${eye(3.3, -2.3, 0.95)}
      <ellipse cx="1" cy="1.5" rx="0.95" ry="0.75" fill="#ff7f96"/>
      <path d="M-2.2,.9l-3.2,-.4M-2.2,1.7l-3,.7M4.2,.9l3.2,-.4M4.2,1.7l3,.7" fill="none" stroke-width=".4"/>
      <path d="M-9.4,9.3V5.6L-2,2.9V9.3Z" fill="#ffd23f"/>
      <path d="M-9.4,5.6H-2" fill="none"/>
      <ellipse cx="-7.3" cy="7.6" rx="0.9" ry="0.9" fill="#f2b21c"/>
      <ellipse cx="-3.9" cy="7.1" rx="0.7" ry="0.7" fill="#f2b21c"/>
      <ellipse cx="-1.6" cy="5.8" rx="1" ry="0.85" fill="${color}"/>`,
  },
  {
    id: "macka",
    name: "Mačka",
    colors: ["#f2a541", "#9aa0ad", "#fff", "#6b5a55"],
    draw: color => `
      <path d="M4,8.6C10.6,9 10.6,3 8.4,1" fill="none" stroke-width="2.6"/>
      <path d="M4,8.6C10.4,9 10.4,3 8.4,1" fill="none" stroke="${color}" stroke-width="1.4"/>
      <path d="M-4.8,9.6C-5.8,4 -3,1 0,1C3,1 5.8,4 4.8,9.6Z" fill="${color}"/>
      <ellipse cx="0" cy="6.8" rx="2.4" ry="2.8" fill="#fff6e8"/>
      <path d="M-6.4,-3L-6.2,-10L-1.6,-7ZM6.4,-3L6.2,-10L1.6,-7Z" fill="${color}"/>
      <path d="M-5.2,-6.4L-5.1,-8.3L-3.5,-7.2ZM5.2,-6.4L5.1,-8.3L3.5,-7.2Z" fill="#ffb3c1" stroke="none"/>
      <ellipse cx="0" cy="-2.4" rx="6.6" ry="5.4" fill="${color}"/>
      <path d="M-1.5,-7.6v1.8M0,-7.8v2.2M1.5,-7.6v1.8" fill="none"/>
      ${eye(-2.6, -2.8, 1.05)}
      ${eye(2.6, -2.8, 1.05)}
      ${cheek(-4.3, -0.4)}
      ${cheek(4.3, -0.4)}
      <path d="M-.8,-1H.8L0,0Z" fill="#ff7f96"/>
      <path d="M0,0q-1,1.4 -2,.4M0,0q1,1.4 2,.4" fill="none"/>
      <path d="M-5,-1.4l-4,-.8M-5,0l-3.8,.8M5,-1.4l4,-.8M5,0l3.8,.8" fill="none" stroke-width=".4"/>`,
  },
  {
    id: "pas",
    name: "Pas",
    colors: ["#d9a066", "#fff", "#8f8f99", "#f1cf7a"],
    draw: color => `
      <path d="M4.4,7.6Q9,6 8.8,1.6" fill="none" stroke-width="2"/>
      <path d="M-5,9.6C-6,4 -3,1 0,1C3,1 6,4 5,9.6Z" fill="${color}"/>
      <ellipse cx="0" cy="7" rx="2.5" ry="2.7" fill="#fff6e8"/>
      <ellipse cx="0" cy="-3" rx="6.2" ry="5.8" fill="${color}"/>
      <path d="M-4.6,-7.4C-9.4,-8.4 -10,-.4 -7.4,1C-5,1.4 -5.2,-3.4 -4.6,-7.4ZM4.6,-7.4C9.4,-8.4 10,-.4 7.4,1C5,1.4 5.2,-3.4 4.6,-7.4Z" fill="#7a4b2c"/>
      <ellipse cx="0" cy="-0.8" rx="3.3" ry="2.5" fill="#fff6e8"/>
      <path d="M-1.2,.6V2.2a1.2,1.2 0 0 0 2.4,0V.6Z" fill="#ff7f96"/>
      <path d="M0,-1.4V.4M-2,.1q1,1 2,.3q1,.7 2,-.3" fill="none"/>
      <ellipse cx="0" cy="-2" rx="1.25" ry="0.9" fill="#26262e"/>
      ${eye(-2.6, -4.2, 0.95)}
      ${eye(2.6, -4.2, 0.95)}`,
  },
  {
    id: "ovca",
    name: "Ovca",
    colors: ["#fff", "#f0d9b5", "#8d8791"],
    draw: color => `
      <g transform="translate(-0.4,0) scale(1.45)" stroke="#3b3b46" stroke-width=".43" stroke-linejoin="round" stroke-linecap="round">
        <path d="M-2.5,3v3M2,3v3" stroke-width="1.1"/>
        <path d="M-5,2a2.3,2.3 0 0 1 0,-4a2.5,2.5 0 0 1 4,-2a2.5,2.5 0 0 1 4,1a2.5,2.5 0 0 1 1,4.5a2.5,2.5 0 0 1 -4,2a2.6,2.6 0 0 1 -5,-1.5Z" fill="${color}"/>
        <ellipse cx="5" cy="-1" rx="1.9" ry="2.4" fill="#55505c"/>
        <circle cx="5.5" cy="-1.6" r=".45" fill="#fff" stroke="none"/>
      </g>`,
  },
  {
    id: "patka",
    name: "Patka",
    colors: ["#ffd93b", "#fff", "#8fb8e8"],
    draw: color => `
      <path d="M-9,2C-9.6,-1.6 -7,-1.6 -5.6,.6C-3,2 -1,.6 .3,-.8C-2,-8.8 8,-9.6 7.2,-2.6C7,-.6 8.6,1 8.4,4C8,8.4 3,9 -1,9C-5.6,9 -8.4,7 -9,2Z" fill="${color}"/>
      <path d="M7,-4.6C9,-4.8 10.4,-3.6 10.6,-2.8C9.6,-1.8 8,-1.6 6.8,-2Z" fill="#f58220"/>
      ${eye(4, -4.2, 0.95)}
      ${cheek(3, -1.9)}
      <path d="M-4.6,3.6C-1,1.6 3.4,2.6 4,4.6C2,7.6 -3.4,7.4 -4.6,3.6Z" fill="#fff3b8"/>`,
  },
  {
    id: "zaba",
    name: "Žaba",
    colors: ["#6cc55a", "#3fa9a0", "#b8d14a"],
    draw: color => `
      <ellipse cx="-7" cy="7.4" rx="3" ry="1.9" fill="${color}"/>
      <ellipse cx="7" cy="7.4" rx="3" ry="1.9" fill="${color}"/>
      <ellipse cx="0" cy="4.2" rx="6.8" ry="5" fill="${color}"/>
      <ellipse cx="0" cy="5.6" rx="4" ry="3.2" fill="#eaf7c6"/>
      <ellipse cx="-4" cy="-6" rx="2.9" ry="2.9" fill="${color}"/>
      <ellipse cx="4" cy="-6" rx="2.9" ry="2.9" fill="${color}"/>
      <ellipse cx="0" cy="-1.6" rx="7.6" ry="5" fill="${color}"/>
      <ellipse cx="-4" cy="-6.1" rx="1.8" ry="1.8" fill="#fff"/>
      <ellipse cx="4" cy="-6.1" rx="1.8" ry="1.8" fill="#fff"/>
      ${eye(-3.8, -6, 1)}
      ${eye(3.8, -6, 1)}
      <path d="M-4.4,-.8Q0,3.4 4.4,-.8" fill="none"/>
      ${cheek(-5.5, -1.2)}
      ${cheek(5.5, -1.2)}`,
  },
  {
    id: "riba",
    name: "Riba",
    colors: ["#ff8a2b", "#5f8df0", "#ff6fa5", "#ffd23f"],
    draw: color => `
      <path d="M5,0L10.4,-5.4Q9,0 10.4,5.4Z" fill="${color}"/>
      <path d="M-2,-5Q1,-9.4 4.4,-7.6L3,-3.4Z" fill="${color}"/>
      <path d="M-9.6,.4C-7.4,-7.4 3,-7.4 7,0C3,7.4 -7.4,7.4 -9.6,.4Z" fill="${color}"/>
      <path d="M-.6,-5.4Q1.8,0 -.6,5.4M2.6,-3.9Q4.3,0 2.6,3.9" fill="none"/>
      ${eye(-5.4, -1.3, 1.15)}
      <path d="M-8.4,2.2q1.4,1.2 2.8,.2" fill="none"/>
      ${cheek(-3.6, 1.4)}
      <path d="M-1,1.4Q-3.2,4.2 1,4.4Z" fill="#fff3b8"/>`,
  },
  {
    id: "pcela",
    name: "Pčela",
    colors: ["#ffd23f"],
    draw: color => `
      <ellipse cx="-1.4" cy="-5.6" rx="2.8" ry="4" fill="#d8f3ff" transform="rotate(-20 -1.4 -5.6)"/>
      <ellipse cx="3.6" cy="-5.2" rx="2.6" ry="3.8" fill="#d8f3ff" transform="rotate(22 3.6 -5.2)"/>
      <path d="M8.4,2L10.8,2.6L8.4,3.6Z" fill="#55505c"/>
      <ellipse cx="1" cy="2.4" rx="8" ry="5.4" fill="${color}"/>
      <path d="M1.2,-2.9Q3,2.4 1.2,7.7M5,-2Q6.6,2.4 5,6.8" fill="none" stroke-width="1.7"/>
      <path d="M-5.6,-1.4q-1,-3.4 -3.4,-3.6M-4,-2.2q0,-3.4 -1.8,-4.6" fill="none"/>
      ${eye(-4.4, 1.4, 1.05)}
      ${eye(-1.2, 1.4, 1.05)}
      <path d="M-4,3.8q1.2,1.2 2.4,0" fill="none"/>
      ${cheek(-5.6, 3.4)}
      ${cheek(-0.2, 3.4)}`,
  },
  {
    id: "dino",
    name: "Dino",
    colors: ["#6cc55a", "#b07cff", "#4bb3d8", "#ff8f6b"],
    draw: color => `
      <path d="M-1,-4.4L-.2,-7.6L2,-4.4L4,-6.4L4.6,-2.4L7,-3.4L6.6,.4Z" fill="#ffd23f"/>
      <path d="M-4,-1C-6,0 -10,-1.4 -9.8,-5C-9.4,-8.6 -3.4,-9.4 -1.8,-5.6C3,-5.4 6,-2 6.8,2C8,3.6 9.4,3.4 10.6,2C10.4,6 8.4,7.2 6,7V9.6H2.8V7.4H-.6V9.6H-3.8V6C-5,3.6 -4.6,1.6 -4,-1Z" fill="${color}"/>
      ${eye(-6.4, -5.6, 0.95)}
      <path d="M-9,-3q1.6,1.2 3.2,.2" fill="none"/>
      ${cheek(-4.6, -3.6)}
      <ellipse cx="1" cy="1" rx="0.8" ry="0.8" fill="#fff3b8"/>
      <ellipse cx="3.6" cy="2.4" rx="0.8" ry="0.8" fill="#fff3b8"/>
      <ellipse cx="-1" cy="3.4" rx="0.8" ry="0.8" fill="#fff3b8"/>`,
  },
  {
    id: "auto",
    name: "Auto",
    colors: ["#e8463a", "#3d7be0", "#ffd34d", "#46b04f"],
    draw: color => `
      <g transform="scale(1.95)" stroke="#3b3b46" stroke-width=".43" stroke-linejoin="round" stroke-linecap="round">
        <path d="M-4.5,1.8V-.6H-3L-1.8,-3H2L3.2,-.6H4.6V1.8Z" fill="${color}"/>
        <path d="M-1.9,-.7L-1.1,-2.2H1.5L2.2,-.7Z" fill="#d8f3ff"/>
        <circle cx="-2.4" cy="2" r="1.1" fill="#333"/>
        <circle cx="2.5" cy="2" r="1.1" fill="#333"/>
      </g>`,
  },
  {
    id: "voz",
    name: "Lokomotiva",
    colors: ["#e63e36", "#3d7be0", "#46b04f"],
    draw: color => `
      <ellipse cx="-6" cy="-9" rx="2.1" ry="1.5" fill="#fff"/>
      <ellipse cx="-3" cy="-10.6" rx="1.4" ry="1" fill="#fff"/>
      <path d="M-7.6,-1V-6.4H-4.4V-1Z" fill="#55505c"/>
      <path d="M-9.6,5V-1.6H2V5Z" fill="${color}"/>
      <path d="M1,5V-7H9V5Z" fill="${color}"/>
      <path d="M0,-9H10V-6.8H0Z" fill="#55505c"/>
      <path d="M3,-4.8H7.2V-.8H3Z" fill="#bfe8ff"/>
      <ellipse cx="-1.6" cy="-2.8" rx="1.6" ry="1.3" fill="#ffd23f"/>
      <path d="M-10.4,5H9.8V6.8H-10.4Z" fill="#55505c"/>
      <ellipse cx="-6.6" cy="7.2" rx="2.5" ry="2.5" fill="#ffd23f"/>
      <ellipse cx="-0.6" cy="7.2" rx="2.5" ry="2.5" fill="#ffd23f"/>
      <ellipse cx="6" cy="6.7" rx="3.2" ry="3.2" fill="#ffd23f"/>
      <ellipse cx="-6.6" cy="7.2" rx="0.7" ry="0.7" fill="#3b3b46"/>
      <ellipse cx="-0.6" cy="7.2" rx="0.7" ry="0.7" fill="#3b3b46"/>
      <ellipse cx="6" cy="6.7" rx="0.9" ry="0.9" fill="#3b3b46"/>`,
  },
  {
    id: "vagon",
    name: "Vagon",
    colors: ["#3d7be0", "#e63e36", "#46b04f", "#b07cff"],
    draw: color => `
      <ellipse cx="-4.6" cy="-3" rx="2.8" ry="2.6" fill="#ff8a2b"/>
      <ellipse cx="4.4" cy="-3" rx="2.8" ry="2.6" fill="#e63e36"/>
      <ellipse cx="0" cy="-4" rx="3" ry="2.8" fill="#46b04f"/>
      <path d="M-9,-2.4H9L8,5H-8Z" fill="${color}"/>
      <path d="M-5,-2.4V5M0,-2.4V5M5,-2.4V5" fill="none"/>
      <path d="M-10.4,5H10.4V6.6H-10.4Z" fill="#55505c"/>
      <ellipse cx="-5" cy="7.2" rx="2.5" ry="2.5" fill="#ffd23f"/>
      <ellipse cx="5" cy="7.2" rx="2.5" ry="2.5" fill="#ffd23f"/>
      <ellipse cx="-5" cy="7.2" rx="0.7" ry="0.7" fill="#3b3b46"/>
      <ellipse cx="5" cy="7.2" rx="0.7" ry="0.7" fill="#3b3b46"/>`,
  },
  {
    id: "camac",
    name: "Čamac",
    colors: ["#e63e36", "#3d7be0", "#ffd34d"],
    draw: color => `
      <path d="M0,3V-9.6" fill="none"/>
      <path d="M.8,-9L8,1.2H.8Z" fill="${color}"/>
      <path d="M-.8,-7.4L-6.6,1.2H-.8Z" fill="#fff"/>
      <path d="M-9.6,3H9.6C8.6,7 6.6,8.6 4.6,8.6H-4.6C-6.6,8.6 -8.6,7 -9.6,3Z" fill="#c67a3c"/>
      <path d="M-8.8,5.2H8.8" fill="none"/>
      <path d="M0,-9.6L-3,-10.6L0,-11.4Z" fill="#ffd23f"/>`,
  },
  {
    id: "kuca",
    name: "Kuća",
    colors: ["#e8463a", "#4467c4", "#8d5bd0", "#3fa053"],
    draw: color => `
      <g transform="translate(0,0.7) scale(1.4)" stroke="#3b3b46" stroke-width=".43" stroke-linejoin="round" stroke-linecap="round">
        <path d="M-5,6V-1H5V6Z" fill="#ffd34d"/>
        <path d="M-6.5,-1L0,-7L6.5,-1Z" fill="${color}"/>
        <path d="M-1.2,6V1.8H1.6V6Z" fill="#8a5a33"/>
        <path d="M-4,1h1.8v1.8h-1.8ZM2.6,1h1.6v1.8h-1.6Z" fill="#bfe8ff"/>
      </g>`,
  },
  {
    id: "zamak",
    name: "Zamak",
    colors: [],
    draw: () => `
      <g transform="scale(1.4)" stroke="#3b3b46" stroke-width=".43" stroke-linejoin="round" stroke-linecap="round">
        <path d="M-6,6V-4h1.5v1.5h1.5v-1.5h1.5V0h3V-4h1.5v1.5h1.5v-1.5H6V6Z" fill="#c9c3d6"/>
        <path d="M-1.5,6V4a1.5,1.5 0 0 1 3,0V6Z" fill="#8a5a33"/>
        <path d="M0,0V-6.5"/>
        <path d="M0,-6.5L3.5,-5.2L0,-4Z" fill="#e8463a"/>
      </g>`,
  },
  {
    id: "drvo",
    name: "Drvo",
    colors: ["#3fa053", "#f0a035", "#ffb3c9"],
    draw: color => `
      <g transform="translate(0,0.8) scale(1.5)" stroke="#3b3b46" stroke-width=".43" stroke-linejoin="round" stroke-linecap="round">
        <path d="M-1,6V1H1V6Z" fill="#9a6238"/>
        <path d="M-4,3a3,3 0 0 1 -1,-5a4,4 0 0 1 5,-4.5a4,4 0 0 1 5,4.5a3,3 0 0 1 -1,5Z" fill="${color}"/>
        <g fill="#e8463a" stroke="none">
          <circle cx="-2" cy="-1" r=".8"/>
          <circle cx="2" cy="-2.5" r=".8"/>
          <circle cx="1.5" cy="1" r=".8"/>
        </g>
      </g>`,
  },
  {
    id: "blago",
    name: "Blago",
    colors: [],
    draw: () => `
      <path d="M-8,0C-8,-8 8,-8 8,0Z" fill="#a8622f"/>
      <path d="M-7,0C-6,-3.6 -4,-2.2 -3.4,-3C-2,-4.6 -.6,-3.2 .4,-3.6C2,-4.6 3.4,-2.4 4.4,-2.8C6,-3 7,-1 7,0Z" fill="#ffd23f"/>
      <ellipse cx="-3.6" cy="-1.5" rx="1.1" ry="1.1" fill="#ffe98a"/>
      <ellipse cx="3.2" cy="-1.4" rx="1.1" ry="1.1" fill="#ffe98a"/>
      <path d="M-1.4,-2L0,-3.6L1.4,-2L0,-.2Z" fill="#5ecbf2"/>
      <path d="M-8,0H8V8H-8Z" fill="#c67a3c"/>
      <path d="M-6.4,0h1.7V8h-1.7ZM4.7,0h1.7V8h-1.7Z" fill="#ffd23f" stroke-width=".4"/>
      <path d="M-1.8,-.6H1.8V3.2H-1.8Z" fill="#ffd23f"/>
      <ellipse cx="0" cy="1.1" rx="0.55" ry="0.55" fill="#3b3b46" stroke="none"/>
      <path d="M0,1.2V2.2" fill="none"/>
      <ellipse cx="-7" cy="9" rx="1.3" ry="0.8" fill="#ffd23f"/>
      <ellipse cx="7.6" cy="9.1" rx="1.3" ry="0.8" fill="#ffd23f"/>`,
  },
];

const byId = new Map(CHARACTERS.map(character => [character.id, character]));

export const findCharacter = id => byId.get(id);

/** Crtež lika; colorIndex kruži kroz njegove boje. */
export function drawCharacter(id, colorIndex = 0) {
  const { colors, draw } = findCharacter(id);
  return draw(colors[colorIndex % colors.length]);
}
