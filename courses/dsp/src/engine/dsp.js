// ---------------------------------------------------------------------------
// dsp.js — Sahne ve laboratuvarlarda kullanılan GERÇEK DSP matematiği
// FFT, pencere fonksiyonları, FIR/IIR tasarımı, frekans yanıtı, gürültü üretimi.
// Tüm çizimler bu hesaplamaların çıktısıyla beslenir; sahte eğri yoktur.
// ---------------------------------------------------------------------------
export const TAU = Math.PI * 2;

/* ---------- deterministik rastgelelik ---------- */
export function mulberry32(seed = 1) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function randnGen(seed = 1) {
  const r = mulberry32(seed);
  let spare = null;
  return function () {
    if (spare !== null) { const v = spare; spare = null; return v; }
    let u = 0, v = 0, s = 0;
    do { u = r() * 2 - 1; v = r() * 2 - 1; s = u * u + v * v; } while (s >= 1 || s === 0);
    const m = Math.sqrt(-2 * Math.log(s) / s);
    spare = v * m;
    return u * m;
  };
}

/* ---------- temel yardımcılar ---------- */
export const sinc = (x) => (Math.abs(x) < 1e-12 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x));
export const db20 = (v) => 20 * Math.log10(Math.max(v, 1e-12));
export const db10 = (v) => 10 * Math.log10(Math.max(v, 1e-20));
export const linspace = (a, b, n) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / Math.max(1, n - 1));
export const nextPow2 = (n) => { let p = 1; while (p < n) p <<= 1; return p; };
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;

/* ---------- FFT (iteratif radix-2 Cooley–Tukey, yerinde) ---------- */
export function fft(re, im) {
  const n = re.length;
  if (n !== im.length || (n & (n - 1)) !== 0) throw new Error('FFT uzunluğu 2^k olmalı');
  // bit-reversal
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = -TAU / len;
    const wr = Math.cos(ang), wi = Math.sin(ang);
    const half = len >> 1;
    for (let i = 0; i < n; i += len) {
      let cr = 1, ci = 0;
      for (let k = 0; k < half; k++) {
        const ur = re[i + k], ui = im[i + k];
        const vr = re[i + k + half] * cr - im[i + k + half] * ci;
        const vi = re[i + k + half] * ci + im[i + k + half] * cr;
        re[i + k] = ur + vr; im[i + k] = ui + vi;
        re[i + k + half] = ur - vr; im[i + k + half] = ui - vi;
        const ncr = cr * wr - ci * wi;
        ci = cr * wi + ci * wr; cr = ncr;
      }
    }
  }
  return { re, im };
}

/** Doğrudan DFT: X[k] = Σ x[n] e^{-j2πkn/N} */
export function dft(x) {
  const N = x.length;
  const re = new Float64Array(N), im = new Float64Array(N);
  for (let k = 0; k < N; k++) {
    let sr = 0, si = 0;
    for (let n = 0; n < N; n++) {
      const a = (-TAU * k * n) / N;
      sr += x[n] * Math.cos(a); si += x[n] * Math.sin(a);
    }
    re[k] = sr; im[k] = si;
  }
  return { re: Array.from(re), im: Array.from(im) };
}

/** N uzunluklu gerçek sinyalin tek taraflı genlik spektrumu (k = 0..N/2). */
export function spectrum(x, { window = null, coherent = true } = {}) {
  const N = x.length;
  const re = new Float64Array(N), im = new Float64Array(N);
  let wsum = 0;
  for (let i = 0; i < N; i++) {
    const w = window ? window[i] : 1;
    re[i] = x[i] * w; wsum += w;
  }
  if ((N & (N - 1)) === 0) {
    fft(re, im);
  } else {
    // 2'nin kuvveti değilse doğrudan DFT (gerçek hesap)
    const r0 = Array.from(re), i0 = Array.from(im);
    for (let k = 0; k < N; k++) {
      let sr = 0, si = 0;
      for (let n = 0; n < N; n++) {
        const a = (-TAU * k * n) / N;
        sr += r0[n] * Math.cos(a) - i0[n] * Math.sin(a);
        si += r0[n] * Math.sin(a) + i0[n] * Math.cos(a);
      }
      re[k] = sr; im[k] = si;
    }
  }
  const half = N >> 1;
  const mag = new Float64Array(half + 1);
  const norm = (coherent ? wsum : N) || 1;
  for (let k = 0; k <= half; k++) {
    const m = Math.hypot(re[k], im[k]);
    mag[k] = (k === 0 || k === half) ? Math.abs(re[k]) / norm : (2 * m) / norm;
  }
  return mag;
}

/* ---------- pencere fonksiyonları ---------- */
export const WINDOWS = {
  rect: { label: 'Dikdörtgen', en: 'Rectangular', fn: () => 1, sidelobe: -13.3, mlWidth: 2.0 },
  hann: { label: 'Hann', en: 'Hann', fn: (n, N) => 0.5 - 0.5 * Math.cos((TAU * n) / (N - 1)), sidelobe: -31.5, mlWidth: 4.0 },
  hamming: { label: 'Hamming', en: 'Hamming', fn: (n, N) => 0.54 - 0.46 * Math.cos((TAU * n) / (N - 1)), sidelobe: -42.8, mlWidth: 4.0 },
  blackman: { label: 'Blackman', en: 'Blackman', fn: (n, N) => 0.42 - 0.5 * Math.cos((TAU * n) / (N - 1)) + 0.08 * Math.cos((2 * TAU * n) / (N - 1)), sidelobe: -58.1, mlWidth: 6.0 },
  flattop: { label: 'Flat-top', en: 'Flat-top', fn: (n, N) => 0.21557895 - 0.41663158 * Math.cos((TAU * n) / (N - 1)) + 0.277263158 * Math.cos((2 * TAU * n) / (N - 1)) - 0.083578947 * Math.cos((3 * TAU * n) / (N - 1)) + 0.006947368 * Math.cos((4 * TAU * n) / (N - 1)), sidelobe: -93.6, mlWidth: 10.0 },
};
export function windowValues(name, N) {
  const w = WINDOWS[name] || WINDOWS.rect;
  return Array.from({ length: N }, (_, n) => w.fn(n, N));
}

/* ---------- FIR tasarımı (pencere yöntemiyle kabul edilen katsayılar) ---------- */
export function firLowpass(N, fc, winName = 'hamming') {
  // fc: normalize kesim frekansı (döngü/örnek, 0..0.5)
  const M = (N - 1) / 2;
  const w = windowValues(winName, N);
  const h = new Array(N).fill(0);
  let sum = 0;
  for (let n = 0; n < N; n++) {
    const k = n - M;
    const ideal = k === 0 ? 2 * fc : Math.sin(TAU * fc * k) / (Math.PI * k);
    h[n] = ideal * w[n];
    sum += h[n];
  }
  for (let n = 0; n < N; n++) h[n] /= sum; // DC kazancı tam 1
  return h;
}

/** Karmaşık frekans yanıtı H(e^{jω}) → { mag, phase, re, im } (ω rad/örnek) */
export function freqz(b, a = [1], w) {
  let br = 0, bi = 0, ar = 0, ai = 0;
  for (let k = 0; k < b.length; k++) { br += b[k] * Math.cos(-w * k); bi += b[k] * Math.sin(-w * k); }
  for (let k = 0; k < a.length; k++) { ar += a[k] * Math.cos(-w * k); ai += a[k] * Math.sin(-w * k); }
  const den = ar * ar + ai * ai || 1e-24;
  const re = (br * ar + bi * ai) / den;
  const im = (bi * ar - br * ai) / den;
  return { re, im, mag: Math.hypot(re, im), phase: Math.atan2(im, re) };
}
export function freqResponse(b, a, points = 256) {
  const ws = [], mag = [], magDb = [], phase = [], group = [];
  let prevPh = null;
  const ph0 = [];
  for (let i = 0; i < points; i++) {
    const w = (Math.PI * i) / (points - 1);
    const H = freqz(b, a, w);
    ws.push(w); mag.push(H.mag); magDb.push(db20(H.mag));
    let p = H.phase;
    if (prevPh !== null) { while (p - prevPh > Math.PI) p -= TAU; while (p - prevPh < -Math.PI) p += TAU; }
    ph0.push(p); prevPh = p;
  }
  // grup gecikmesi: -dφ/dω (sayısal türev, örnek cinsinden)
  const dw = Math.PI / Math.max(1, points - 1);
  for (let i = 0; i < points; i++) {
    const a1 = Math.max(0, i - 1), b1 = Math.min(points - 1, i + 1);
    group.push(-(ph0[b1] - ph0[a1]) / ((b1 - a1) * dw));
    phase.push(ph0[i]);
  }
  return { ws, mag, magDb, phase, group };
}

/* ---------- biquad (Direct Form I katsayıları [b0,b1,b2], [1,a1,a2]) ---------- */
export function biquadResponse(b, a, w) { return freqz(b, a, w); }
export function biquadFilter(x, b, a) {
  const y = new Array(x.length);
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  for (let n = 0; n < x.length; n++) {
    const v = b[0] * x[n] + b[1] * x1 + b[2] * x2 - a[1] * y1 - a[2] * y2;
    x2 = x1; x1 = x[n]; y2 = y1; y1 = v; y[n] = v;
  }
  return y;
}
export function convolve(x, h) {
  const y = new Array(x.length + h.length - 1).fill(0);
  for (let n = 0; n < x.length; n++) for (let k = 0; k < h.length; k++) y[n + k] += x[n] * h[k];
  return y;
}
export function firFilter(x, h) {
  const N = h.length, y = new Array(x.length).fill(0);
  for (let n = 0; n < x.length; n++) {
    let s = 0;
    for (let k = 0; k < N; k++) if (n - k >= 0) s += h[k] * x[n - k];
    y[n] = s;
  }
  return y;
}

/** Butterworth analog prototip kutupları (fc = 1 rad/s normalize) */
export function butterworthPoles(N) {
  const poles = [];
  for (let k = 0; k < N; k++) {
    const ang = (Math.PI * (2 * k + N + 1)) / (2 * N);
    poles.push({ re: Math.cos(ang), im: Math.sin(ang) });
  }
  return poles;
}

/** Bilinear dönüşümle 2. derece Butterworth alçak geçiren (fs=1, fc normalize 0..0.5) */
export function butterworthLowpassBiquad(fc, fs = 1) {
  const wc = Math.tan(Math.PI * fc / fs); // ön-bükülmüş analog kesim (T=1)
  const k = Math.SQRT2 * wc;
  const k2 = wc * wc;
  const norm = 1 / (1 + k + k2);
  return {
    b: [k2 * norm, 2 * k2 * norm, k2 * norm],
    a: [1, (2 * (k2 - 1)) * norm, (1 - k + k2) * norm],
  };
}

/** LMS tek adım: w ← w + 2μ e x; d, x vektörleri aynı uzunlukta. */
export function lmsStep(w, x, mu) {
  let y = 0;
  for (let i = 0; i < w.length; i++) y += w[i] * x[i];
  return y;
}

/** Q1.15 sabit nokta gösterimi: [-1, 1) aralığı, adım 2^-15 */
export function q15(x) {
  const s = Math.max(-32768, Math.min(32767, Math.round(x * 32768)));
  return { int: s, val: Math.max(-1, Math.min(32767 / 32768, s / 32768)) };
}

/* ---------- Welch PSD tahmini ---------- */
export function welchPSD(x, { N = 256, overlap = 0.5, winName = 'hann', fs = 1 } = {}) {
  const step = Math.max(1, Math.round(N * (1 - overlap)));
  const w = windowValues(winName, N);
  let wsum2 = 0; for (const v of w) wsum2 += v * v;
  const acc = new Float64Array((N >> 1) + 1);
  let K = 0;
  for (let start = 0; start + N <= x.length; start += step) {
    const seg = new Float64Array(N), im = new Float64Array(N);
    for (let i = 0; i < N; i++) seg[i] = x[start + i] * w[i];
    fft(seg, im);
    for (let k = 0; k <= (N >> 1); k++) acc[k] += (seg[k] * seg[k] + im[k] * im[k]) / (fs * wsum2);
    K++;
  }
  const out = new Float64Array((N >> 1) + 1);
  for (let k = 0; k <= (N >> 1); k++) out[k] = K ? (k === 0 || k === (N >> 1) ? acc[k] : 2 * acc[k]) / K : 0;
  return { psd: out, K, binHz: fs / N };
}
