// Tanak omotač oko tinyasr wasm-a (po uzoru na njihov web demo, Apache-2.0). Jedna sesija po pitanju.
let x, models, session = 0;
const mem = () => new Uint8Array(x.memory.buffer);
function str(p) { const m = mem(); let e = p; while (m[e]) e++; return new TextDecoder().decode(m.slice(p, e)); }
function put(b) { const p = x.tinyasr_alloc(b.length); mem().set(b, p); return p; }
function withError(call) {
  const err = x.tinyasr_alloc(512);
  mem()[err] = 0;
  const result = call(err, 512), text = str(err);
  x.tinyasr_dealloc(err, 512);
  if (!result) throw new Error(text || "tinyasr greška");
  return result;
}
const events = p => postMessage({ type: "events", events: JSON.parse(str(p)) });
function stop() {
  if (!session) return;
  events(x.tinyasr_session_finish(session));
  x.tinyasr_session_free(session);
  session = 0;
}

onmessage = ({ data: m }) => {
  try {
    if (m.type === "init") {
      const now = () => performance.now() / 1000;
      x = new WebAssembly.Instance(new WebAssembly.Module(m.wasm), { env: { now } }).exports;
      const model = new Uint8Array(m.model), vad = new Uint8Array(m.vad);
      const a = put(model), v = put(vad);
      models = withError((e, n) => x.tinyasr_load(a, model.length, v, vad.length, e, n));
      x.tinyasr_dealloc(a, model.length); x.tinyasr_dealloc(v, vad.length);
      postMessage({ type: "ready" });
    } else if (m.type === "start") {
      const lang = new TextEncoder().encode("bs\0"), l = put(lang);
      try { session = withError((e, n) => x.tinyasr_session_new(models, l, x.tinyasr_clock(), 1, 0, e, n)); }
      finally { x.tinyasr_dealloc(l, lang.length); }
    } else if (m.type === "audio" && session) {
      const n = m.pcm.length, p = x.tinyasr_alloc(n * 4);
      new Float32Array(x.memory.buffer, p, n).set(m.pcm);
      try { events(x.tinyasr_session_push(session, p, n)); } finally { x.tinyasr_dealloc(p, n * 4); }
    } else if (m.type === "stop") {
      stop();
      postMessage({ type: "stopped" });
    }
  } catch (e) { postMessage({ type: "error", text: String(e?.message || e) }); }
};
