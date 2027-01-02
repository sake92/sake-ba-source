// Podaci o puzzli i njihove izmjene. Svaka izmjena vraća novu puzzlu, a stara ostaje za "Poništi".
//
// puzzle: {
//   theme, size, cut, label, colored,
//   difficulty: 0 otvoren, 1 malo prepreka, 2 zapetljan
//   pieces: [{ kind, color, blocks }]   (vidi piece.js)
//   picked: označeni likovi, ili null dok se čitaju s table
//   customized: je li korisnik mijenjao početni raspored teme
// }

import { findCharacter } from "./characters.js?v=1660fa780651de8199f531729b8198dbc33cc8da";
import { CUT_SHAPES } from "./cuts.js?v=1660fa780651de8199f531729b8198dbc33cc8da";
import { CURVES, EMPTY, isCurve } from "./piece.js?v=1660fa780651de8199f531729b8198dbc33cc8da";
import { THEMES } from "./themes.js?v=1660fa780651de8199f531729b8198dbc33cc8da";

export const SIZES = [2, 3, 4];
const DEFAULT_SIZE = 3;
const STORAGE_KEY = "toddler-puzzle";

// Broj krivina po veličini i težini.
const CURVE_COUNTS = { 2: [0, 0, 1], 3: [0, 1, 2], 4: [0, 2, 3] };

export function createPuzzle(theme = "tuneli") {
  return {
    theme,
    size: DEFAULT_SIZE,
    cut: "klasik",
    label: "",
    colored: true,
    difficulty: 1,
    pieces: themePieces(theme),
    picked: null,
    customized: false,
  };
}

function themePieces(theme) {
  const nextColor = colorCounter();
  return THEMES[theme].pieces.split(" ").map(item => {
    const [kind, blocks = ""] = item.split(":");
    return { kind, color: nextColor(kind), blocks };
  });
}

/** Kad se isti lik ponavlja, svaki put dobije sljedeću boju. */
function colorCounter() {
  const used = {};
  return kind => {
    used[kind] = (used[kind] ?? -1) + 1;
    return findCharacter(kind) ? used[kind] : 0;
  };
}

export function pickedCharacters({ picked, pieces }) {
  // Označenih može biti više nego što stane na tablu, pa se tad ne mogu pročitati s nje.
  return picked ?? [...new Set(pieces.map(piece => piece.kind))].filter(findCharacter);
}

/** Jednostavni način: od označenih likova i težine složi cijelu puzzlu. */
export function arrange(puzzle, characters) {
  const { size, difficulty } = puzzle;
  const total = size * size;
  const spare = Math.max(0, total - characters.length);
  const curveCount = Math.min(CURVE_COUNTS[size][difficulty], spare);

  const kinds = characters.length
    ? [...dealCharacters(characters, total - curveCount), ...dealCurves(curveCount, total - curveCount)]
    : Array(total).fill(EMPTY);
  const blocks = dealBlocks(total, difficulty);
  const nextColor = colorCounter();
  const pieces = kinds.map((kind, i) => ({
    kind,
    color: nextColor(kind),
    blocks: isCurve(kind) ? "" : blocks[i],
  }));
  return { ...puzzle, pieces: shuffle(pieces), picked: characters, customized: true };
}

/** Svaki lik dođe na red prije nego što se ijedan ponovi. */
function dealCharacters(characters, count) {
  const dealt = [];
  while (dealt.length < count) dealt.push(...shuffle(characters));
  return dealt.slice(0, count);
}

function dealCurves(count, firstIndex) {
  const kinds = Object.keys(CURVES);
  return Array.from({ length: count }, (_, i) => kinds[(firstIndex + i) % kinds.length]);
}

/** Zatvorene strane za svaki dio: nijedna, po jedna na dijelu table, ili i po dvije na većini. */
function dealBlocks(total, difficulty) {
  const single = shuffle(["N", "E", "S", "W"]);
  const mixed = shuffle(["NS", "WE", "NE", "SW", "N", "E", "S", "W"]);
  const [options, share] = [[[""], 0], [single, 0.45], [mixed, 0.88]][difficulty];
  return shuffle(Array.from({ length: total }, (_, i) =>
    i < total * share ? options[i % options.length] : ""));
}

/** Vrati početni raspored teme, a zadrži izgled, oblik, natpis i veličinu. */
export function resetPieces(puzzle, theme = puzzle.theme) {
  const { size, cut, label, colored } = puzzle;
  const fresh = { ...createPuzzle(theme), size, cut, label, colored };
  return size === DEFAULT_SIZE
    ? fresh
    : { ...arrange(fresh, pickedCharacters(fresh)), customized: false };
}

/** Nova tema donosi svoje likove, osim ako ih je korisnik već birao. */
export const changeTheme = (puzzle, theme) =>
  puzzle.customized ? { ...puzzle, theme } : resetPieces(puzzle, theme);

export function resize(puzzle, size) {
  const resized = { ...puzzle, size };
  return size === DEFAULT_SIZE && !puzzle.customized
    ? resetPieces(resized)
    : { ...arrange(resized, pickedCharacters(puzzle)), customized: puzzle.customized };
}

/** Detaljni način: postojeći dijelovi ostaju, višak se odbaci, a novi se dodaju na kraj. */
export function resizeKeepingPieces(puzzle, size) {
  const characters = pickedCharacters(puzzle);
  const added = i => ({ kind: characters.length ? characters[i % characters.length] : EMPTY, color: i, blocks: "" });
  const pieces = Array.from({ length: size * size }, (_, i) => puzzle.pieces[i] ?? added(i));
  return { ...withPieces(puzzle, pieces), size };
}

export const withPieces = (puzzle, pieces) => ({ ...puzzle, pieces, picked: null, customized: true });

export const shufflePieces = puzzle => ({ ...puzzle, pieces: shuffle(puzzle.pieces) });

function shuffle(items) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// ---- čuvanje u browseru ----

export function savePuzzle(puzzle) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(puzzle));
  } catch {}  // privatni prozor ili isključen localStorage
}

export function loadPuzzle() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (isValid(saved)) return saved;
  } catch {}
  return createPuzzle();
}

const isValid = puzzle => puzzle
  && Object.hasOwn(THEMES, puzzle.theme)
  && Object.hasOwn(CUT_SHAPES, puzzle.cut)
  && SIZES.includes(puzzle.size)
  && puzzle.pieces.length === puzzle.size ** 2
  && puzzle.pieces.every(({ kind }) => isCurve(kind) || kind === EMPTY || findCharacter(kind));
