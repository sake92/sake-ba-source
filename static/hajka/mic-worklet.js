// Mikrofon -> 16 kHz mono, komadi od 40 ms (iz tinyasr web dema, Apache-2.0).
class Mic extends AudioWorkletProcessor {
  constructor() { super(); this.r = sampleRate / 16000; this.t = 0; this.p = 0; this.q = 0; this.o = []; }
  process(inputs) {
    const c = inputs[0][0];
    if (!c) return true;
    const n = c.length, x = new Float32Array(n);
    for (let j = 0; j < n; j++) {
      const a = j > 0 ? c[j - 1] : this.p, b = c[j], d = j + 1 < n ? c[j + 1] : b;
      x[j] = this.r >= 2 ? (a + b + d) / 3 : b;
    }
    let t = this.t;
    while (t < n - 1) {
      const k = Math.floor(t), a = k < 0 ? this.q : x[k];
      this.o.push(a + (x[k + 1] - a) * (t - k));
      t += this.r;
    }
    this.t = t - n; this.p = c[n - 1]; this.q = x[n - 1];
    if (this.o.length >= 640) { const o = Float32Array.from(this.o); this.o = []; this.port.postMessage(o, [o.buffer]); }
    return true;
  }
}
registerProcessor("mic", Mic);
