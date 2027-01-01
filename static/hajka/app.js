const VERSION = new URL(import.meta.url).search;  // ?v=... iz index.html, da svi fajlovi budu iz iste objave
const { matches, isSkip, isAnswer, normalize } = await import("./match.js" + VERSION);
const { CATEGORIES, QUESTIONS, pickQuestions, accepted, verdict } = await import("./questions.js" + VERSION);
const { portion } = await import("./portion.js" + VERSION);

const PAUSE_MS = 1000, MAX_ANSWER_MS = 4000;  // od prve riječi: kraj nakon pauze ili najdužeg trajanja
const $ = id => document.getElementById(id);

let worker, mic, round = null, questions = [], index = 0, score = 0;
let pauseAsked = false, paused = false, restTimer;

// ---- prepoznavanje govora ----
async function download(url, onBytes = () => {}) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${url}: ${r.status}`);
  const parts = [], reader = r.body.getReader();
  for (let got = 0; ;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value); got += value.length; onBytes(got);
  }
  const blob = new Blob(parts), head = new Uint8Array(await blob.slice(0, 2).arrayBuffer());
  const gz = head[0] === 0x1f && head[1] === 0x8b;  // neki serveri ga sami raspakuju
  return gz ? new Response(blob.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer() : blob.arrayBuffer();
}
async function loadWasm() {
  const relaxed = await download("vendor/tinyasr-relaxed.wasm").catch(() => null);
  return relaxed && WebAssembly.validate(relaxed) ? relaxed : download("vendor/tinyasr.wasm");
}
async function loadAsr() {
  const [wasm, vad, model] = await Promise.all([
    loadWasm(),
    download("vendor/silero_vad.onnx.gz"),
    download("vendor/bg-sr-hr-bs-sl-mk.tzf.gz", n => $("status").textContent = `Skidam model… ${(n / 1e6).toFixed(0)} / 37 MB`),
  ]);
  $("status").textContent = "Pripremam model…";
  const w = new Worker("asr-worker.js" + VERSION);
  await new Promise((resolve, reject) => {
    w.onmessage = ({ data }) => data.type === "ready" ? resolve() : reject(new Error(data.text));
    w.onerror = e => reject(new Error(e.message));
    w.postMessage({ type: "init", wasm, vad, model }, [wasm, vad, model]);
  });
  w.onmessage = ({ data }) => onAsr(data);
  w.onerror = e => onAsr({ type: "error", text: e.message });
  worker = w;
}
async function openMic() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const ctx = new AudioContext();
  mic = { stream, ctx };
  await ctx.audioWorklet.addModule("mic-worklet.js" + VERSION);
  const node = new AudioWorkletNode(ctx, "mic");
  let floor = 0.01;
  node.port.onmessage = ({ data }) => {
    if (!round || round.closing) return;
    // Pauza se mjeri po zvuku jer tekst kasni za glasom. Prag prati pozadinsku buku.
    const level = Math.sqrt(data.reduce((sum, v) => sum + v * v, 0) / data.length);
    $("heard").style.setProperty("--level", Math.min(1, level * 12).toFixed(2));
    floor = level < floor ? level : Math.min(0.02, floor * 1.01 + 1e-6);
    if (level > Math.max(0.008, floor * 3)) round.lastVoice = performance.now();
    worker.postMessage({ type: "audio", pcm: data }, [data.buffer]);
  };
  ctx.createMediaStreamSource(stream).connect(node);
  await ctx.resume();
}
function closeMic() {
  mic?.stream.getTracks().forEach(t => t.stop());
  mic?.ctx.close();
  mic = null;
}

// ---- runda ----
// Izbori s početnog ekrana ("seconds" za odgovor, "gap" između pitanja) se pamte; localStorage zna biti zabranjen.
const choice = name => Number(document.querySelector(`input[name="${name}"]:checked`).value);
for (const name of Object.keys(CATEGORIES)) $("topic").add(new Option(name));
try { $("topic").value = localStorage.getItem("hajka.topic") ?? ""; } catch {}
if ($("topic").selectedIndex < 0) $("topic").value = "";  // zapamćena kategorija više ne postoji
$("topic").onchange = () => { try { localStorage.setItem("hajka.topic", $("topic").value); } catch {} };
for (const input of document.querySelectorAll(".choice input")) {
  try { if (localStorage.getItem(`hajka.${input.name}`) === input.value) input.checked = true; } catch {}
  input.onchange = () => { try { localStorage.setItem(`hajka.${input.name}`, input.value); } catch {} };
}
// Postavljena pitanja se pamte između partija, da se ne ponavljaju dok ima novih.
let seen = [];
try { seen = JSON.parse(localStorage.getItem("hajka.seen")) ?? []; } catch {}
function markSeen({ question }) {
  seen = [...seen.filter(s => s !== question), question].slice(-QUESTIONS.length);
  try { localStorage.setItem("hajka.seen", JSON.stringify(seen)); } catch {}
}
// Prazan tekst znači da još slušamo.
function showSaid(text, live = true) {
  $("said").textContent = text ? `„${text.replace(/[.,\s]+$/, "")}”` : "Slušam…";
  $("said").className = text ? "" : "waiting";
  $("heard").classList.toggle("live", live);
  $("heard").hidden = !text && !live;
}
// state: "playing", "result" (prikazan rezultat pitanja) ili "paused"
function showActions(state) {
  const more = state === "playing" ? index < questions.length - 1 : index < questions.length;
  $("skip").hidden = state !== "playing";
  $("rest").style.animationDuration = `${choice("gap")}s`;
  $("rest").hidden = state !== "result";  // linija krene ispočetka svaki put kad se pokaže
  $("next").hidden = $("countdown").hidden = state !== "result";
  $("hint").hidden = state === "result";
  $("next").textContent = more ? "Sljedeće pitanje" : "Vidi rezultat";
  $("quit").hidden = state === "result";
  $("pause").hidden = !more;  // poslije zadnjeg pitanja nema šta pauzirati
  $("pause").disabled = false;
  $("pause").textContent = state === "paused" ? "Nastavi" : "Pauziraj";
  $("pause").classList.toggle("on", pauseAsked);
  $("hint").textContent = state === "paused" ? "☕ Pauza. Odmori malko." : pauseAsked && more ? "Pauza dolazi poslije ovog pitanja." : "";
}
function startRest() {
  const seconds = choice("gap"), started = performance.now();
  const what = index < questions.length ? "Sljedeće pitanje" : "Rezultat";
  const update = () => {
    const left = Math.ceil(seconds - (performance.now() - started) / 1000);
    if (left <= 0) return endRest();
    $("countdown").textContent = `${what} za ${left} s`;
  };
  showActions("result");
  update();
  restTimer = setInterval(update, 100);
  // Dupli klik na „Dalje” ne smije pogoditi i ovo dugme.
  $("next").onclick = () => { if (performance.now() - started > 400) endRest(); };
}
function endRest() {
  clearInterval(restTimer);
  if (index < questions.length) startRound(); else endGame();
}
function pauseNow() {
  clearInterval(restTimer);
  paused = pauseAsked = true;
  mic.stream.getTracks().forEach(t => t.enabled = false);
  showActions("paused");
}
async function resume() {
  paused = pauseAsked = false;
  $("pause").disabled = $("quit").disabled = true;
  try {
    // Telefon zna ugasiti mikrofon dok je ekran zaključan.
    if (mic.stream.getTracks().some(t => t.readyState === "ended")) { closeMic(); await openMic(); }
    mic.stream.getTracks().forEach(t => t.enabled = true);
    await mic.ctx.resume();
    startRound();
  } catch (e) { fail(e); }
  finally { $("quit").disabled = false; }
}
function startRound() {
  $("status").textContent = ""; $("intro").hidden = $("note").hidden = $("end").hidden = $("home").hidden = true; $("start").hidden = true; $("game").hidden = false; showActions("playing");
  $("progress").textContent = `Pitanje ${index + 1} od ${questions.length} · Tačno: ${score}`;
  $("category").textContent = questions[index].category;
  $("question").textContent = questions[index].question; showSaid("");
  $("result").textContent = "";
  round = { seconds: choice("seconds"), ends: performance.now() + choice("seconds") * 1000, committed: [], heard: "", outcome: null, closing: false, answerStart: 0, lastChange: 0, lastVoice: 0 };
  worker.postMessage({ type: "start" });
  markSeen(questions[index]);
  tick();
}
function tick() {
  if (!round || round.closing) return;
  const now = performance.now(), left = Math.max(0, round.ends - now);
  const seconds = Math.ceil(left / 1000);
  $("time").textContent = seconds;
  $("unit").textContent = seconds === 1 ? "sekunda" : seconds > 1 && seconds < 5 ? "sekunde" : "sekundi";
  $("clock").classList.toggle("hurry", seconds <= 3);
  $("bar").style.strokeDashoffset = 1 - left / (round.seconds * 1000);
  const answered = round.answerStart && (now - Math.max(round.lastChange, round.lastVoice) >= PAUSE_MS || now - round.answerStart >= MAX_ANSWER_MS);
  if (left === 0 || answered) return close(null);
  requestAnimationFrame(tick);
}
// Prvo se sesija zatvori: ono što je izgovoreno prije isteka još može stići kao zadnji događaj.
function close(outcome) {
  round.outcome = outcome; round.closing = true;
  worker.postMessage({ type: "stop" });
}
function onAsr(m) {
  if (!round) return;
  if (m.type === "error") { round = null; fail(new Error(m.text)); return; }
  if (m.type === "stopped") { finish(); return; }
  const late = round.closing;
  let open = [];
  for (const e of m.events) {
    if (round.outcome) break;  // odgovor je pao, kasniji tekst ga ne smije pregaziti
    if (e.type === "commit") { round.committed.push(...e.words); open = []; }
    else if (e.type === "replace") { round.committed = [...e.words]; open = []; }
    else if (e.type === "partial") open = [...e.open, ...e.tail];
    else continue;
    const before = normalize(round.heard);
    round.heard = [...round.committed, ...open].map(w => w.text).join(" ");
    if (!late && isAnswer(round.heard) && normalize(round.heard) !== before) {
      round.lastChange = performance.now();
      round.answerStart ||= round.lastChange;
    }
    judge(round.heard);
  }
  // Na tišinu model zna izmisliti „Hvala.”, pa se to ne prikazuje, a kasni tekst samo ako je pogodak.
  if (isAnswer(round.heard) && (!late || round.outcome === "ok")) showSaid(round.heard);
}
function judge(heard) {
  if (round.outcome) return;
  const outcome = matches(heard, accepted(questions[index])) ? "ok" : isSkip(heard) ? "skip" : null;
  if (!outcome) return;
  if (round.closing) round.outcome = outcome; else close(outcome);
}
function finish() {
  const ok = round.outcome === "ok", quit = round.quit;
  const kind = ok || round.outcome === "skip" ? round.outcome : round.answerStart ? "wrong" : "timeout";
  const title = { ok: "🎉 Tačno!", skip: "⏭️ Dalje", wrong: "❌ Netačno", timeout: "⏰ Vrijeme je isteklo" }[kind];
  showSaid(round.answerStart || ok ? round.heard : "", false);
  round = null;
  if (ok) score++;
  if (quit) return endGame();
  $("progress").textContent = `Pitanje ${index + 1} od ${questions.length} · Tačno: ${score}`;
  const outcome = document.createElement("strong"), answer = document.createElement("span");
  outcome.className = kind; outcome.textContent = title;
  const bold = document.createElement("b");
  bold.textContent = questions[index].answer;
  answer.append("Tačan odgovor: ", bold);
  $("result").replaceChildren(outcome, answer);
  index++;
  if (pauseAsked && index < questions.length) pauseNow(); else startRest();
}
function endGame() {
  closeMic();
  $("game").hidden = true;
  const { title, text } = verdict(score);
  $("score").textContent = `${score} od ${questions.length}`;
  $("verdict").textContent = title; $("comment").textContent = text;
  $("plate").innerHTML = portion(score);
  $("end").hidden = $("home").hidden = false;
  $("start").textContent = "Igraj ponovo"; $("start").hidden = false; $("start").disabled = false;
}
function fail(e) {
  closeMic();
  $("game").hidden = true;
  $("status").textContent = e.name === "NotAllowedError" ? "Treba mi dozvola za mikrofon. Uključi je u browseru pa probaj ponovo." : `Greška: ${e.message}`;
  $("start").hidden = false; $("start").disabled = false;
}

$("skip").onclick = () => { if (round && !round.closing) close("skip"); };
$("home").onclick = () => location.reload();
$("pause").onclick = () => {
  if (paused) return resume();
  if (!round) return pauseNow();  // pitanje je već gotovo
  pauseAsked = !pauseAsked;
  showActions("playing");
};
$("quit").onclick = () => { if (paused) { paused = false; endGame(); } else if (round) { round.quit = true; if (!round.closing) close(null); } };
$("start").onclick = async () => {
  $("start").disabled = true;
  try {
    await openMic();
    if (!worker) await loadAsr();
    index = score = 0; pauseAsked = paused = false;
    questions = pickQuestions($("topic").value, seen);
    startRound();
  } catch (e) { fail(e); }
};
