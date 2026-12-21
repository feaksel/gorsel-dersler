// ---------------------------------------------------------------------------
// dsp.js — SDR dersi için saf JavaScript sinyal işleme çekirdeği
// Tarayıcıda sahneler/lablar, Node'da verify ve sentetik kayıt üreticisi
// tarafından ortak kullanılır. Dış bağımlılık yoktur.
// ---------------------------------------------------------------------------

export const TAU = Math.PI * 2;
export const C_LIGHT = 299792458;

export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const mod = (v, m) => ((v % m) + m) % m;

/** Deterministik sözde-rastgele [0,1). */
export function rand(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

/** Box–Muller ile deterministik standart normal dağılım. */
export function gauss(seed) {
  const u1 = Math.max(1e-9, rand(seed));
  const u2 = rand(seed + 17.31);
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(TAU * u2);
}

export function isPow2(n) { return n > 0 && (n & (n - 1)) === 0; }
export function nextPow2(n) { let p = 1; while (p < n) p <<= 1; return p; }

/** Yerinde radix-2 Cooley–Tukey FFT (ileri yön, e^{-j2πkn/N}). */
export function fft(re, im) {
  const n = re.length;
  if (!isPow2(n)) throw new Error(`FFT uzunluğu 2'nin kuvveti olmalı: ${n}`);
  if (im.length !== n) throw new Error('re ve im aynı uzunlukta olmalı');
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      let t = re[i]; re[i] = re[j]; re[j] = t;
      t = im[i]; im[i] = im[j]; im[j] = t;
    }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = -TAU / len;
    const wr = Math.cos(ang), wi = Math.sin(ang);
    const half = len >> 1;
    for (let i = 0; i < n; i += len) {
      let cr = 1, ci = 0;
      for (let k = 0; k < half; k++) {
        const a = i + k, b = a + half;
        const tr = re[b] * cr - im[b] * ci;
        const ti = re[b] * ci + im[b] * cr;
        re[b] = re[a] - tr; im[b] = im[a] - ti;
        re[a] += tr; im[a] += ti;
        const ncr = cr * wr - ci * wi;
        ci = cr * wi + ci * wr;
        cr = ncr;
      }
    }
  }
  return { re, im };
}

/** Ters FFT (ölçekleme 1/N dahil). */
export function ifft(re, im) {
  const n = re.length;
  for (let i = 0; i < n; i++) im[i] = -im[i];
  fft(re, im);
  for (let i = 0; i < n; i++) { re[i] /= n; im[i] = -im[i] / n; }
  return { re, im };
}

/** Pencere katsayıları: [a0, a1, a2, a3] (sinüs toplamı) ve ENBW (bin). */
export const WINDOWS = {
  rect: { label: 'Dikdörtgen', coef: [1, 0, 0, 0], enbw: 1.0, sidelobeDb: -13.3 },
  hann: { label: 'Hann', coef: [0.5, 0.5, 0, 0], enbw: 1.5, sidelobeDb: -31.5 },
  hamming: { label: 'Hamming', coef: [0.54, 0.46, 0, 0], enbw: 1.3628, sidelobeDb: -42.7 },
  blackmanHarris: { label: 'Blackman-Harris', coef: [0.35875, 0.48829, 0.14128, 0.01168], enbw: 2.0044, sidelobeDb: -92.0 },
};

export function makeWindow(name, n) {
  const w = new Float64Array(n);
  const win = WINDOWS[name] || WINDOWS.hann;
  const [a0, a1, a2, a3] = win.coef;
  const d = Math.max(1, n - 1);
  for (let i = 0; i < n; i++) {
    const x = (TAU * i) / d;
    w[i] = a0 - a1 * Math.cos(x) + a2 * Math.cos(2 * x) - a3 * Math.cos(3 * x);
  }
  return w;
}

function getIQ(s) {
  if (!s) return [0, 0];
  if (Array.isArray(s)) return s;
  return [s.re || 0, s.im || 0];
}

/**
 * Karma örnek dizisinden dB spektrumu (genlik, 0 dB = birim karma üstel).
 * Dönen dizi fftSize uzunluğundadır; centered=true ise [−fs/2, +fs/2) sırasındadır.
 */
export function spectrumDb(iq, opts = {}) {
  const { fftSize = 256, window = 'hann', centered = true, i0 = 0, scale = 1 } = opts;
  const n = fftSize;
  const re = new Float64Array(n), im = new Float64Array(n);
  const w = makeWindow(window, n);
  let wsum = 0;
  for (let k = 0; k < n; k++) {
    wsum += w[k];
    const [r, q] = getIQ(iq[i0 + k]);
    re[k] = r * w[k]; im[k] = q * w[k];
  }
  fft(re, im);
  const out = new Float64Array(n);
  const norm = scale / wsum; // birim karma üstel için tepe 0 dB
  for (let k = 0; k < n; k++) {
    const mag = Math.hypot(re[k], im[k]) * norm;
    out[k] = 20 * Math.log10(Math.max(mag, 1e-8));
  }
  if (!centered) return out;
  const h = n >> 1;
  const sh = new Float64Array(n);
  for (let k = 0; k < n; k++) sh[k] = out[(k + h) % n];
  return sh;
}

/** Gerçek diziyi karma diziye çevirir. */
export function realToIQ(arr) {
  const out = new Array(arr.length);
  for (let i = 0; i < arr.length; i++) out[i] = [arr[i], 0];
  return out;
}

/** Karma üstel üretir: A·e^{j(2π f n + φ)}; f örnek başına çevrim (−0.5..0.5). */
export function makeTone(n, f, amp = 1, phase = 0, i0 = 0) {
  const out = new Array(n);
  for (let k = 0; k < n; k++) {
    const a = TAU * (f * (i0 + k)) + phase;
    out[k] = [amp * Math.cos(a), amp * Math.sin(a)];
  }
  return out;
}

/** Karma karıştırma: x[n] · e^{−j2π f n} (f örnek başına çevrim). */
export function mixFrequency(iq, f, phase = 0) {
  const out = new Array(iq.length);
  for (let k = 0; k < iq.length; k++) {
    const [r, q] = getIQ(iq[k]);
    const a = -TAU * f * k + phase;
    const c = Math.cos(a), s = Math.sin(a);
    out[k] = [r * c - q * s, r * s + q * c];
  }
  return out;
}

/** Alçak geçiren FIR (pencere yöntemiyle sinc). fc: çevrim/örnek (0..0.5). */
export function firLowpass(fc, taps = 65, window = 'hamming') {
  const M = (taps - 1) / 2;
  const h = new Float64Array(taps);
  const w = makeWindow(window, taps);
  let sum = 0;
  for (let n = 0; n < taps; n++) {
    const x = n - M;
    const sinc = Math.abs(x) < 1e-12 ? 2 * fc : Math.sin(TAU * fc * x) / (Math.PI * x);
    h[n] = sinc * w[n];
    sum += h[n];
  }
  for (let n = 0; n < taps; n++) h[n] /= sum;
  return h;
}

/** Karma FIR konvolüsyonu (tam uzunluk: len(iq)+len(h)−1). */
export function applyFirComplex(iq, h) {
  const n = iq.length, m = h.length;
  const out = new Array(n + m - 1);
  for (let i = 0; i < n + m - 1; i++) {
    let sr = 0, si = 0;
    const lo = Math.max(0, i - m + 1), hi = Math.min(n - 1, i);
    for (let k = lo; k <= hi; k++) {
      const [r, q] = getIQ(iq[k]);
      const c = h[i - k];
      sr += r * c; si += q * c;
    }
    out[i] = [sr, si];
  }
  return out;
}

/** Gerçek FIR konvolüsyonu (tam uzunluk). */
export function applyFirReal(x, h) {
  const n = x.length, m = h.length;
  const out = new Float64Array(n + m - 1);
  for (let i = 0; i < n + m - 1; i++) {
    let s = 0;
    const lo = Math.max(0, i - m + 1), hi = Math.min(n - 1, i);
    for (let k = lo; k <= hi; k++) s += x[k] * h[i - k];
    out[i] = s;
  }
  return out;
}

/** Desimasyon: her M örnekten biri. */
export function decimate(arr, M, offset = 0) {
  const out = [];
  for (let i = offset; i < arr.length; i += M) out.push(arr[i]);
  return out;
}

/** CIC (N kademe, R desimasyon, diferansiyel gecikme M) genlik yanıtı (normalize). */
export function cicResponse(f, R, N = 3, M = 1) {
  const num = Math.sin(Math.PI * f * R * M);
  const den = R * Math.sin(Math.PI * f * M);
  if (Math.abs(den) < 1e-9) return 1;
  return Math.pow(Math.abs(num / den), N);
}

/** FIR genlik yanıtı |H(f)| (f çevrim/örnek). */
export function firResponse(h, f) {
  let re = 0, im = 0;
  for (let n = 0; n < h.length; n++) {
    re += h[n] * Math.cos(-TAU * f * n);
    im += h[n] * Math.sin(-TAU * f * n);
  }
  return Math.hypot(re, im);
}

/** Gerçek örneklerden karma zarf (I²+Q²’nin kökü). */
export function envelope(iq) {
  const out = new Float64Array(iq.length);
  for (let i = 0; i < iq.length; i++) {
    const [r, q] = getIQ(iq[i]);
    out[i] = Math.hypot(r, q);
  }
  return out;
}

/** Kuadratür FM diskriminatörü: Im{x[n]·conj(x[n−1])} / |x[n]|² (rad/örnek). */
export function fmDiscriminate(iq, scale = 1) {
  const n = iq.length;
  const out = new Float64Array(n);
  for (let i = 1; i < n; i++) {
    const [r, q] = getIQ(iq[i]);
    const [pr, pq] = getIQ(iq[i - 1]);
    const cross = q * pr - r * pq; // Im{x[n]·conj(x[n−1])}
    const power = r * r + q * q + 1e-12;
    out[i] = (Math.atan2(cross, r * pr + q * pq) * scale);
  }
  out[0] = out[1] || 0;
  return out;
}

/** 2400 Hz AM alt taşıyıcı zarfını kuadratür karıştırma + kutu ortalamayla çıkarır. */
export function amSubcarrierEnvelope(audio, fs, fSub = 2400, lpSamples = 20) {
  const n = audio.length;
  const iArr = new Float64Array(n), qArr = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const a = TAU * fSub * i / fs;
    iArr[i] = audio[i] * Math.cos(a);
    qArr[i] = -audio[i] * Math.sin(a);
  }
  const out = new Float64Array(n);
  let si = 0, sq = 0;
  const half = lpSamples >> 1;
  for (let i = 0; i < n; i++) {
    si += iArr[i]; sq += qArr[i];
    if (i >= lpSamples) { si -= iArr[i - lpSamples]; sq -= qArr[i - lpSamples]; }
    if (i >= lpSamples + half) {
      out[i - half] = 2 * Math.hypot(si, sq) / lpSamples;
    }
  }
  // Başlangıçtaki filtre gecikmesi kadar örneği ilk geçerli değerle doldur
  for (let i = 0; i < Math.min(n, lpSamples + half); i++) out[i] = out[Math.min(n - 1, lpSamples + half)] || 0;
  return out;
}

export function resampleLinear(arr, fsIn, fsOut, count = null) {
  const n = count !== null ? count : Math.floor((arr.length - 1) * fsOut / fsIn);
  const out = new Float64Array(Math.max(0, n));
  for (let i = 0; i < out.length; i++) {
    const x = i * fsIn / fsOut;
    const k = Math.floor(x), f = x - k;
    const a = arr[Math.min(arr.length - 1, k)] || 0;
    const b = arr[Math.min(arr.length - 1, k + 1)] || 0;
    out[i] = a * (1 - f) + b * f;
  }
  return out;
}

/** Normalize çapraz korelasyon (template boyu L, çıkış uzunluğu signal.length−L+1). */
export function correlateNormalized(signal, template) {
  const n = signal.length, L = template.length;
  const out = new Float64Array(Math.max(0, n - L + 1));
  let meanT = 0; for (let k = 0; k < L; k++) meanT += template[k]; meanT /= L;
  let varT = 0;
  for (let k = 0; k < L; k++) varT += (template[k] - meanT) ** 2;
  varT = Math.max(varT, 1e-12);
  for (let i = 0; i < out.length; i++) {
    let sumS = 0;
    for (let k = 0; k < L; k++) sumS += signal[i + k];
    const meanS = sumS / L;
    let cov = 0, varS = 0;
    for (let k = 0; k < L; k++) {
      const ds = signal[i + k] - meanS, dt = template[k] - meanT;
      cov += ds * dt; varS += ds * ds;
    }
    out[i] = cov / (Math.sqrt(varS * varT) + 1e-12);
  }
  return out;
}

/** Çapraz korelasyonda eşik üstü yerel tepe noktaları; min mesafe (örnek) korunur. */
export function findPeaks(corr, threshold = 0.55, minDist = 10) {
  const peaks = [];
  for (let i = 0; i < corr.length; i++) {
    const prev = i === 0 ? -Infinity : corr[i - 1];
    const next = i === corr.length - 1 ? -Infinity : corr[i + 1];
    if (corr[i] >= threshold && corr[i] >= prev && corr[i] > next) {
      const last = peaks[peaks.length - 1];
      if (last && i - last.i < minDist) {
        if (corr[i] > last.v) { last.i = i; last.v = corr[i]; }
      } else peaks.push({ i, v: corr[i] });
    }
  }
  return peaks;
}

// --- Sayısal modülasyon / hata olasılığı yardımcıları ----------------------
/** Q(x) = 0.5·erfc(x/√2), Abramowitz–Stegun 7.1.26. */
export function qfunc(x) {
  const z = Math.abs(x) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * z);
  const erfc = t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * Math.exp(-z * z);
  return x >= 0 ? 0.5 * erfc : 1 - 0.5 * erfc;
}

/** BPSK BER = Q(√(2Eb/N0)). */
export function berBpsk(ebn0Db) {
  return qfunc(Math.sqrt(2 * Math.pow(10, ebn0Db / 10)));
}

/** Kare M-QAM tam SER (AWGN): 1 − (1 − P√M)², P√M = 2(1−1/√M)Q(√(3Es/((M−1)N0))). */
export function serQam(M, esn0Db) {
  const esn0 = Math.pow(10, esn0Db / 10);
  const p1 = 2 * (1 - 1 / Math.sqrt(M)) * qfunc(Math.sqrt(3 * esn0 / (M - 1)));
  return clamp(1 - (1 - p1) ** 2, 0, 1);
}
export function serQpsk(esn0Db) {
  return serQam(4, esn0Db);
}

// --- Mode S / ADS-B ---------------------------------------------------------
/** Hex metnini bit dizisine çevirir (MSB önce). */
export function hexToBits(hex, nBits = null) {
  const clean = String(hex).replace(/[^0-9a-fA-F]/g, '');
  const bits = [];
  for (const ch of clean) {
    const v = parseInt(ch, 16);
    for (let b = 3; b >= 0; b--) bits.push((v >> b) & 1);
  }
  if (nBits !== null) {
    if (bits.length > nBits) bits.length = nBits;
    while (bits.length < nBits) bits.unshift(0);
  }
  return bits;
}

export function bitsToHex(bits) {
  let hex = '';
  for (let i = 0; i < bits.length; i += 4) {
    let v = 0;
    for (let k = 0; k < 4; k++) v = (v << 1) | (bits[i + k] || 0);
    hex += v.toString(16).toUpperCase();
  }
  return hex;
}

export function bitsToInt(bits, start = 0, len = bits.length - start) {
  let v = 0;
  for (let i = 0; i < len; i++) v = v * 2 + (bits[start + i] ? 1 : 0);
  return v;
}

export const MODE_S_POLY = 0x1FFF409;
export const MODE_S_POLY_LOW = 0xFFF409;

/**
 * Mode S CRC-24 (üretici polinom 0x1FFF409). Tüm bitler üzerinde kalanı döndürür;
 * geçerli bir 112 bitlik DF17 çerçevesinde sonuç 0'dır.
 */
export function crc24ModeS(bits, poly = MODE_S_POLY_LOW) {
  let reg = 0;
  for (const b of bits) {
    const fb = ((reg >> 23) & 1) ^ (b & 1);
    reg = (reg << 1) & 0xFFFFFF;
    if (fb) reg ^= poly;
  }
  return reg;
}

/** Mode S 112 bitlik çerçeveyi hex'ten bitlere çevirip yapısal alanları çözer. */
export function decodeModeS(hex) {
  const bits = hexToBits(hex, 112);
  const df = bitsToInt(bits, 0, 5);
  const ca = bitsToInt(bits, 5, 3);
  const icao = bitsToInt(bits, 8, 24).toString(16).toUpperCase().padStart(6, '0');
  const me = bits.slice(32, 88);
  const tc = bitsToInt(me, 0, 5);
  const crc = crc24ModeS(bits);
  const crcFirst88 = crc24ModeS(bits.slice(0, 88));
  const parity = bitsToInt(bits, 88, 24);
  const out = { bits, df, ca, icao, tc, crc, crcOk: crc === 0, crcFirst88, parity };
  if (df === 17 && tc >= 1 && tc <= 4) {
    const chars = '#ABCDEFGHIJKLMNOPQRSTUVWXYZ##### ###############0123456789######';
    let cs = '';
    for (let k = 0; k < 8; k++) {
      const idx = bitsToInt(me, 8 + k * 6, 6);
      cs += chars[idx] || ' ';
    }
    out.kind = 'identification';
    out.callsign = cs.replace(/_/g, ' ').trim();
    out.category = bitsToInt(me, 5, 3);
  } else if (df === 17 && tc >= 9 && tc <= 18) {
    const ac = bitsToInt(me, 8, 12);
    const q = (ac >> 4) & 1;
    if (q === 1) {
      const n = ((ac >> 5) << 4) | (ac & 0x0F);
      out.altitudeFt = n * 25 - 1000;
    } else out.altitudeFt = null;
    out.kind = 'position';
    out.cprOdd = (me[21] & 1) === 1;
    out.cprLat = bitsToInt(me, 22, 17);
    out.cprLon = bitsToInt(me, 39, 17);
  } else if (df === 17 && tc === 19) {
    // 56 bitlik ME alanı JS sayı hassasiyetini aştığı için bit dizisinden doğrudan okunur.
    const subtype = bitsToInt(me, 5, 3);
    out.kind = 'velocity';
    out.subtype = subtype;
    if (subtype === 1 || subtype === 2) {
      const ewSign = me[13], ewMag = bitsToInt(me, 14, 10);
      const nsSign = me[24], nsMag = bitsToInt(me, 25, 10);
      if (ewMag && nsMag) {
        const mul = subtype === 2 ? 4 : 1;
        const vEw = (ewMag - 1) * mul * (ewSign ? -1 : 1);
        const vNs = (nsMag - 1) * mul * (nsSign ? -1 : 1);
        out.speedKt = Math.round(Math.hypot(vEw, vNs));
        let trk = (Math.atan2(vEw, vNs) * 180) / Math.PI;
        if (trk < 0) trk += 360;
        out.trackDeg = trk;
      }
    }
    const vrMag = bitsToInt(me, 37, 9);
    if (vrMag) {
      const vrSign = me[36];
      out.verticalRateFpm = (vrSign ? -1 : 1) * (vrMag - 1) * 64;
    }
    const diffMag = bitsToInt(me, 49, 7);
    if (diffMag && diffMag !== 127) {
      const diffSign = me[48];
      out.geoMinusBaroFt = (diffSign ? -1 : 1) * (diffMag - 1) * 25;
    }
  }
  return out;
}

/** 112 bitlik DF17 çerçevesinin 88 veri bitinden 24 bitlik CRC’yi hesaplar. */
export function modeSParity(dataBits88) {
  return crc24ModeS(dataBits88);
}

/**
 * ADS-B PPM (darbe konum modülasyonu) kodlayıcı.
 * 4 örnek/µs (4 MS/s) varsayımıyla: 8 µs preamble (32 örnek) + 112 bit × 4 örnek = 480 karma örnek.
 */
export function encodeAdsbIQ(hex, amp = 0.82) {
  const bits = hexToBits(hex, 112);
  const samplesPerUs = 4;
  const N = (8 + 112) * samplesPerUs;
  const iq = new Array(N);
  for (let k = 0; k < N; k++) iq[k] = [0, 0];
  const pulse = (t0us) => {
    const s = Math.round(t0us * samplesPerUs);
    for (let k = 0; k < 2; k++) if (s + k < N) iq[s + k] = [amp, 0];
  };
  // Mode S preamble: 0, 1.0, 3.5, 4.5 µs (0.5 µs darbe)
  [0, 1.0, 3.5, 4.5].forEach(pulse);
  // Veri 8. µs'de başlar; bit 1 → ilk yarı (0–0.5 µs), bit 0 → ikinci yarı (0.5–1 µs)
  for (let b = 0; b < 112; b++) {
    const t0 = 8 + b + (bits[b] ? 0 : 0.5);
    pulse(t0);
  }
  return iq;
}

/** 4 MS/s ADS-B IQ örneğinden PPM bitlerini ve kalite ölçütünü çıkarır. */
export function decodeAdsbIQ(iq, start = 0) {
  const spb = 4; // örnek/bit (4 MS/s, 1 Mbit/s)
  const bits = [];
  let energy = 0, good = 0;
  for (let b = 0; b < 112; b++) {
    const o = start + 32 + b * spb;
    let first = 0, second = 0;
    for (let k = 0; k < 2; k++) {
      const a = iq[o + k], c = iq[o + 2 + k];
      first += (a ? a[0] * a[0] + a[1] * a[1] : 0);
      second += (c ? c[0] * c[0] + c[1] * c[1] : 0);
    }
    energy += first + second;
    if (Math.abs(first - second) > 1e-9) good++;
    bits.push(first >= second ? 1 : 0);
  }
  return { bits, hex: bitsToHex(bits), contrast: energy > 0 ? good / 112 : 0 };
}

/** Preamble korelasyonuyla 4 MS/s IQ akışında ADS-B çerçeve başlangıçlarını bulur. */
export function findAdsbFrames(iq, threshold = 0.55) {
  // 8 µs = 32 örnek; enerji zarfı üzerinden 0,1,3.5,4.5 µs darbe deseni
  const env = new Float64Array(iq.length);
  for (let i = 0; i < iq.length; i++) {
    const s = iq[i];
    env[i] = s ? Math.hypot(s[0], s[1]) : 0;
  }
  const tmpl = new Float64Array(32);
  for (const t of [0, 1.0, 3.5, 4.5]) {
    for (let k = 0; k < 2; k++) tmpl[Math.round(t * 4) + k] = 1;
  }
  const corr = correlateNormalized(env, tmpl);
  return findPeaks(corr, threshold, 400).filter((p) => p.i + 480 <= iq.length);
}

// --- NOAA APT (2080 piksel/satır, 4160 piksel/sn) --------------------------
export const APT_PIXEL_RATE = 4160;
export const APT_LINE_PIXELS = 2080;

/** Sync A: 4 sıfır + 7 × "1100" + 7 sıfır = 39 piksel (1040 Hz kare dalga). */
export function aptSyncA() {
  const a = new Array(39).fill(0);
  for (let c = 0; c < 7; c++) {
    a[4 + c * 4] = 1; a[4 + c * 4 + 1] = 1;
  }
  return a;
}

/** Sync B: 7 × "11100" + 4 sıfır = 39 örnek (832 darbe/sn). */
export function aptSyncB() {
  const b = new Array(39).fill(0);
  for (let c = 0; c < 7; c++) {
    b[c * 5] = 1; b[c * 5 + 1] = 1; b[c * 5 + 2] = 1;
  }
  return b;
}

/** Bir APT satırı üretir: [SyncA 39][SpaceA 47][ImgA 909][TelemA 45][SyncB 39][SpaceB 47][ImgB 909][TelemB 45] = 2080. */
export function buildAptLine(imgA, imgB, telemetryA = null, telemetryB = null) {
  const line = new Float64Array(APT_LINE_PIXELS);
  let o = 0;
  const sa = aptSyncA(); for (const v of sa) line[o++] = v;
  o += 47; // Space A (siyah)
  for (let i = 0; i < 909; i++) line[o++] = clamp((imgA[i] ?? 0) / 255, 0, 1);
  if (telemetryA) for (let i = 0; i < 45; i++) line[o++] = clamp(telemetryA[i] ?? 0, 0, 1); else o += 45;
  const sb = aptSyncB(); for (const v of sb) line[o++] = v;
  o += 47; // Space B
  for (let i = 0; i < 909; i++) line[o++] = clamp((imgB[i] ?? 0) / 255, 0, 1);
  if (telemetryB) for (let i = 0; i < 45; i++) line[o++] = clamp(telemetryB[i] ?? 0, 0, 1); else o += 45;
  return line;
}

/**
 * APT piksel satırını 48 kHz’de karma FM taban bant IQ’suna çevirir.
 * Piksel başına 48000/4160 örnek; 2400 Hz AM alt taşıyıcı, FM sapması ±dev Hz.
 */
export function encodeAptIQ(lines, { fs = 48000, fSub = 2400, deviation = 15000, offset = 6000, amp = 0.8 } = {}) {
  const totalPixels = lines.length * APT_LINE_PIXELS;
  const sps = fs / APT_PIXEL_RATE;
  const n = Math.round(totalPixels * sps);
  const iq = new Array(n);
  let phase = 0;
  for (let k = 0; k < n; k++) {
    const pxPos = k / sps;
    const pix = Math.floor(pxPos);
    const lineIdx = Math.floor(pix / APT_LINE_PIXELS);
    const inLine = pix % APT_LINE_PIXELS;
    const v = lines[lineIdx] ? lines[lineIdx][inLine] : 0;
    const t = k / fs;
    // piksel değeri 0..1 → AM modülasyon indeksi 0.05..0.87
    const m = 0.05 + 0.82 * v;
    const audio = m * Math.sin(TAU * fSub * t);
    const inst = offset + deviation * audio;
    phase += TAU * inst / fs;
    iq[k] = [amp * Math.cos(phase), amp * Math.sin(phase)];
  }
  return iq;
}

/**
 * 48 kHz APT IQ’sudan FM demod + 2400 Hz AM zarf + 4160 px/s’ye indirgeme.
 * Dönen nesne: { envelope4160, audio48k, envelope48k }.
 */
export function decodeAptIQ(iq, { fs = 48000, fSub = 2400, lpSamples = 20 } = {}) {
  const audio = fmDiscriminate(iq);
  // 15000 Hz sapma → normalize ses (−1..1 civarı)
  const env48 = amSubcarrierEnvelope(audio, fs, fSub, lpSamples);
  const env4160 = resampleLinear(env48, fs, APT_PIXEL_RATE);
  return { audio48k: audio, envelope48k: env48, envelope4160: env4160 };
}

/** APT 4160 px/s zarfında Sync A şablonuyla korelasyon; tepe konumları (piksel). */
export function findAptSyncA(env4160, threshold = 0.5) {
  const tmpl = new Float64Array(39);
  const sa = aptSyncA();
  for (let i = 0; i < 39; i++) tmpl[i] = sa[i] ? 1 : -1;
  const corr = correlateNormalized(env4160, tmpl);
  return { corr, peaks: findPeaks(corr, threshold, 500) };
}

/** 48 kHz örnekte Sync A şablonu (450 örnek = 39 px × 48000/4160) ile korelasyon. */
export function findAptSyncA48k(env48k, fs = 48000, threshold = 0.5) {
  const sps = fs / APT_PIXEL_RATE;
  const L = Math.round(39 * sps);
  const tmpl = new Float64Array(L);
  const sa = aptSyncA();
  for (let k = 0; k < L; k++) {
    const px = Math.min(38, Math.floor(k / sps));
    tmpl[k] = sa[px] ? 1 : -1;
  }
  const corr = correlateNormalized(env48k, tmpl);
  return { corr, peaks: findPeaks(corr, threshold, Math.round(0.25 * fs)) };
}

/** Bir APT satırından A/B görüntü ve telemetri dilimlerini çıkarır. */
export function sliceAptLine(line2080) {
  const seg = (start, len) => Array.from(line2080.slice(start, start + len));
  const aImg = seg(39 + 47, 909);
  const aTel = seg(39 + 47 + 909, 45);
  const bStart = 1040;
  const bImg = seg(bStart + 39 + 47, 909);
  const bTel = seg(bStart + 39 + 47 + 909, 45);
  return { aImg, aTel, bImg, bTel };
}

/** dB cinsinden güç oranı ve gürültü tabanı yardımcıları. */
export const dbToLin = (db) => Math.pow(10, db / 10);
export const linToDb = (x) => 10 * Math.log10(Math.max(1e-30, x));


