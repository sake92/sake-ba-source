// Stranica: prikaže puzzlu i kontrole, i reaguje na klikove.

import { drawBoard, piecePosition } from "./board.js?v=1660fa780651de8199f531729b8198dbc33cc8da";
import { CHARACTERS, drawCharacter, findCharacter } from "./characters.js?v=1660fa780651de8199f531729b8198dbc33cc8da";
import { CELL, CUT_SHAPES, boardBox, pieceOutline } from "./cuts.js?v=1660fa780651de8199f531729b8198dbc33cc8da";
import { PRINT_WIDTH_MM, download, laserSvg, printablePdf } from "./export.js?v=1660fa780651de8199f531729b8198dbc33cc8da";
import { CURVES, EMPTY, isCurve } from "./piece.js?v=1660fa780651de8199f531729b8198dbc33cc8da";
import {
  SIZES, arrange, changeTheme, loadPuzzle, pickedCharacters, resetPieces, resize, resizeKeepingPieces,
  savePuzzle, shufflePieces, withPieces,
} from "./puzzle.js?v=1660fa780651de8199f531729b8198dbc33cc8da";
import { curveRoute } from "./roads.js?v=1660fa780651de8199f531729b8198dbc33cc8da";
import { INK, line, place } from "./svg.js?v=1660fa780651de8199f531729b8198dbc33cc8da";
import { THEMES } from "./themes.js?v=1660fa780651de8199f531729b8198dbc33cc8da";

const MODE_KEY = "toddler-puzzle-mode";
const MAX_HISTORY = 60;
const DIFFICULTIES = ["Otvoren", "Malo prepreka", "Zapetljan"];
const SIZE_HINTS = { 2: "Za najmlađe.", 3: "Za 3 i 4 godine.", 4: "Za 5 godina i više." };
const SIDE_NAMES = { N: "Gore", E: "Desno", S: "Dolje", W: "Lijevo" };

const $ = id => document.getElementById(id);

let puzzle = loadPuzzle();
let history = [];
let detailed = loadMode();  // jednostavni ili detaljni način
let selected = 0;           // izabrani dio u detaljnom načinu

// ---- izmjene ----

/** Svaka izmjena ide ovuda, da se može poništiti. */
function update(nextPuzzle) {
  history = [...history, puzzle].slice(-MAX_HISTORY);
  puzzle = nextPuzzle;
  render();
}

function updateSelectedPiece(changes) {
  const pieces = puzzle.pieces.map((piece, i) => i === selected ? { ...piece, ...changes } : piece);
  const picked = "kind" in changes ? null : puzzle.picked;  // boja i prepreke ne mijenjaju ko je u puzzli
  update({ ...withPieces(puzzle, pieces), picked });
}

function toggleCharacter(id) {
  const picked = pickedCharacters(puzzle);
  update(arrange(puzzle, picked.includes(id) ? picked.filter(other => other !== id) : [...picked, id]));
}

function toggleBlock(side) {
  const { blocks } = puzzle.pieces[selected];
  updateSelectedPiece({ blocks: blocks.includes(side) ? blocks.replace(side, "") : blocks + side });
}

function copySelectedEverywhere() {
  const { kind, color } = puzzle.pieces[selected];
  update(withPieces(puzzle, puzzle.pieces.map((piece, i) => ({ ...piece, kind, color: color + i }))));
}

function undo() {
  puzzle = history.pop();
  render();
}

function setMode(isDetailed) {
  detailed = isDetailed;
  try {
    localStorage.setItem(MODE_KEY, detailed ? "detailed" : "simple");
  } catch {}
  render();
}

function loadMode() {
  try {
    return localStorage.getItem(MODE_KEY) === "detailed";
  } catch {
    return false;
  }
}

// ---- prikaz ----

function render() {
  selected = Math.min(selected, puzzle.pieces.length - 1);
  renderBoard();
  renderLook();
  renderSimpleTools();
  renderDetailedTools();
  renderShapeTools();
  if (document.activeElement !== $("label")) $("label").value = puzzle.label;
  $("undo").disabled = !history.length;
  $("pdf").disabled = !detailed && !pickedCharacters(puzzle).length;
  savePuzzle(puzzle);
}

/** Napuni element dugmadima. options: [{ value, label, pressed, attributes }] */
function renderButtons(id, options, onSelect) {
  const container = $(id);
  const { scrollLeft, scrollTop } = container;
  const focused = container.contains(document.activeElement) ? document.activeElement.dataset.value : null;
  container.innerHTML = options.map(({ value, label, pressed, attributes = "" }) =>
    `<button data-value="${value}" aria-pressed="${pressed}" ${attributes}>${label}</button>`).join("");
  container.scrollLeft = scrollLeft;
  container.scrollTop = scrollTop;
  // Dugmad su nova, pa se fokus vraća na isto mjesto, zbog tastature.
  if (focused !== null) container.querySelector(`[data-value="${focused}"]`)?.focus({ preventScroll: true });
  container.onclick = event => {
    const button = event.target.closest("button");
    if (button) onSelect(button.dataset.value);
  };
}

function renderBoard() {
  const { left, top, width, height } = boardBox(puzzle.size);
  $("board").innerHTML = `
    <svg viewBox="${left - 1} ${top - 1} ${width + 2} ${height + 2}" aria-label="Puzzla">
      ${drawBoard(puzzle)}
      ${detailed ? drawPieceButtons() : ""}
    </svg>`;
}

/** Providna dugmad preko dijelova. Izabrano ide zadnje, da mu susjedi ne prekriju okvir. */
function drawPieceButtons() {
  const outline = pieceOutline(puzzle.cut);
  const buttons = puzzle.pieces.map((piece, i) =>
    `<path class="piece ${i === selected ? "selected" : ""}" data-index="${i}" tabindex="0" role="button"
      aria-label="Dio ${i + 1}: ${kindName(piece.kind)}" transform="translate(${piecePosition(i, puzzle.size)})" d="${outline}"/>`);
  buttons.push(...buttons.splice(selected, 1));
  return buttons.join("");
}

function renderLook() {
  $("intro").textContent = detailed
    ? "Dodirni dio na slici, pa mu izaberi lika, boju i prepreke."
    : "Izaberi temu i označi likove, a puzzla se složi sama.";
  renderButtons("mode", [
    { value: "simple", label: "Jednostavno", pressed: !detailed },
    { value: "detailed", label: "Detaljno", pressed: detailed },
  ], mode => setMode(mode === "detailed"));
  renderButtons("look", [
    { value: "coloring", label: "Bojanka", pressed: !puzzle.colored },
    { value: "colored", label: "Obojeno", pressed: puzzle.colored },
  ], look => update({ ...puzzle, colored: look === "colored" }));
  renderButtons("themes",
    Object.entries(THEMES).map(([id, { name }]) => ({ value: id, label: name, pressed: id === puzzle.theme })),
    id => update(changeTheme(puzzle, id)));
}

function renderSimpleTools() {
  $("simple-tools").hidden = detailed;
  const picked = pickedCharacters(puzzle);
  $("picked-count").textContent = pickedMessage(picked.length);
  renderButtons("characters",
    CHARACTERS.map(({ id, name }) => ({ value: id, label: kindIcon(id) + name, pressed: picked.includes(id) })),
    toggleCharacter);
  renderButtons("difficulty",
    DIFFICULTIES.map((label, i) => ({ value: i, label, pressed: i === puzzle.difficulty })),
    value => update(arrange({ ...puzzle, difficulty: Number(value) }, picked)));
}

function pickedMessage(count) {
  const total = puzzle.size ** 2;
  if (count === 0) return "Označi bar jednog.";
  if (count === 1) return "Označen je jedan, pa je na svakom dijelu.";
  if (count > total) return `Označeno: ${count}. Stane ih ${total}, pa se biraju nasumično.`;
  return `Označeno: ${count}`;
}

function renderDetailedTools() {
  $("detailed-tools").hidden = !detailed;
  const { kind, color, blocks } = puzzle.pieces[selected];
  const colors = findCharacter(kind)?.colors ?? [];

  $("piece-title").textContent = `Dio ${selected + 1}: ${kindName(kind)}`;
  const kinds = [...Object.keys(CURVES), ...CHARACTERS.map(({ id }) => id), EMPTY];
  renderButtons("kinds",
    kinds.map(id => ({ value: id, label: kindIcon(id) + kindName(id), pressed: id === kind })),
    id => updateSelectedPiece({ kind: id, color: 0 }));

  $("color-tools").hidden = colors.length < 2;
  renderButtons("colors",
    colors.map((value, i) => ({
      value: i,
      label: "",
      pressed: i === color % colors.length,
      attributes: `style="background:${value}" aria-label="Boja ${i + 1}"`,
    })),
    value => updateSelectedPiece({ color: Number(value) }));

  $("block-tools").hidden = isCurve(kind);
  $("block-title").textContent = `${THEMES[puzzle.theme].blockName} zatvara put:`;
  renderButtons("blocks",
    Object.entries(SIDE_NAMES).map(([side, name]) => ({ value: side, label: name, pressed: blocks.includes(side) })),
    toggleBlock);
  $("copy-everywhere").textContent = `Stavi „${kindName(kind)}“ svuda`;
}

function renderShapeTools() {
  const { size, cut } = puzzle;
  renderButtons("sizes",
    SIZES.map(n => ({ value: n, label: `${n} × ${n}`, pressed: n === size })),
    value => update(detailed ? resizeKeepingPieces(puzzle, Number(value)) : resize(puzzle, Number(value))));
  const pieceCm = CELL * PRINT_WIDTH_MM / boardBox(size).width / 10;
  $("size-hint").textContent =
    `Dijelova: ${size ** 2}, svaki oko ${pieceCm.toFixed(1).replace(".", ",")} cm. ${SIZE_HINTS[size]}`;

  renderButtons("cuts",
    Object.entries(CUT_SHAPES).map(([id, { name }]) => ({
      value: id,
      label: `<svg viewBox="-5 -5 70 70"><path d="${pieceOutline(id)}"/></svg>${name}`,
      pressed: id === cut,
    })),
    id => update({ ...puzzle, cut: id }));
  $("cut-hint").textContent = CUT_SHAPES[cut].hint;
}

function kindName(kind) {
  if (isCurve(kind)) return "Krivina";
  return kind === EMPTY ? "Prazno" : findCharacter(kind).name;
}

function kindIcon(kind) {
  if (isCurve(kind)) {
    const roads = CURVES[kind].map(sides => {
      const path = curveRoute("asphalt", sides)(0);
      return line(path, INK, 8) + line(path, THEMES[puzzle.theme].road, 6);
    });
    return `<svg viewBox="0 0 50 50">${roads.join("")}</svg>`;
  }
  const picture = kind === EMPTY
    ? line("M-6,-6L6,6M6,-6L-6,6", "#9a94a3", 1.6)
    : place(0, 0, drawCharacter(kind));
  return `<svg viewBox="-12 -12 24 24">${picture}</svg>`;
}

// ---- događaji ----

function selectPiece(element) {
  selected = Number(element.dataset.index);
  render();
}

$("board").onclick = event => {
  const piece = event.target.closest(".piece");
  if (piece) selectPiece(piece);
};
$("board").onkeydown = event => {
  const piece = event.target.closest(".piece");
  if (!piece || (event.key !== "Enter" && event.key !== " ")) return;
  event.preventDefault();
  selectPiece(piece);
  $("board").querySelector(".selected").focus();
};

$("pick-all").onclick = () => update(arrange(puzzle, CHARACTERS.map(({ id }) => id)));
$("pick-none").onclick = () => update(arrange(puzzle, []));
$("copy-everywhere").onclick = copySelectedEverywhere;
$("shuffle").onclick = () => update(detailed ? shufflePieces(puzzle) : arrange(puzzle, pickedCharacters(puzzle)));
$("undo").onclick = undo;
$("reset").onclick = () => update(resetPieces(puzzle));
$("label").oninput = event => {  // bez update(), da svako slovo ne bude poseban korak za "Poništi"
  puzzle = { ...puzzle, label: event.target.value };
  render();
};

function onDownload(id, createFile) {
  const button = $(id);
  button.onclick = async () => {
    button.disabled = true;
    $("download-status").textContent = "Pripremam…";
    try {
      const { filename, blob } = await createFile();
      download(filename, blob);
      $("download-status").textContent = "Spremno!";
    } catch (error) {
      console.error(error);
      $("download-status").textContent = "Preuzimanje nije uspjelo. Probaj u browseru na računaru.";
    }
    button.disabled = false;
  };
}

onDownload("pdf", async () => {
  const { theme, size, colored } = puzzle;
  return { filename: `puzzla-${theme}-${size}x${size}${colored ? "" : "-bojanka"}.pdf`, blob: await printablePdf(puzzle) };
});
onDownload("laser", () => {
  const { cut, size } = puzzle;
  return { filename: `puzzla-rez-${cut}-${size}x${size}.svg`, blob: laserSvg(puzzle) };
});

render();
