// ===========================================================================
// imgproc.js — Görüntü işleme laboratuvarlarının saf hesaplama çekirdeği
// (DOM bağımsız; hem tarayıcıda hem `verify-numbers.mjs` içinde kullanılır)
// ===========================================================================

export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const clamp255 = (v) => (v < 0 ? 0 : v > 255 ? 255 : v);

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function rgbToGray(rgba, w, h) {
  const out = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    out[i] = 0.2126 * rgba[i * 4] + 0.7152 * rgba[i * 4 + 1] + 0.0722 * rgba[i * 4 + 2];
  }
  return out;
}

export function grayToRgb(gray, w, h) {
  const out = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    const v = clamp255(Math.round(gray[i]));
    out[i * 4] = v; out[i * 4 + 1] = v; out[i * 4 + 2] = v; out[i * 4 + 3] = 255;
  }
  return out;
}

// ---------------------------------------------------------------------------
// Histogram, noktasal işlemler, Otsu, eşitleme
// ---------------------------------------------------------------------------
export function histogram(arr, levels = 256) {
  const hist = new Float64Array(levels);
  const scale = levels / 256;
  for (let i = 0; i < arr.length; i++) {
    const idx = Math.min(levels - 1, Math.max(0, Math.floor(arr[i] * scale)));
    hist[idx]++;
  }
  return hist;
}

export function otsuFromHist(hist, total) {
  const L = hist.length;
  let sumAll = 0;
  for (let i = 0; i < L; i++) sumAll += i * hist[i];
  let wB = 0, sumB = 0, best = -1, bestT = 0, bestW0 = 0, bestM0 = 0, bestM1 = 0;
  for (let t = 0; t < L - 1; t++) {
    wB += hist[t];
    if (wB <= 0) continue;
    const wF = total - wB;
    if (wF <= 0) break;
    sumB += t * hist[t];
    const mB = sumB / wB;
    const mF = (sumAll - sumB) / wF;
    const varB = wB * wF * (mB - mF) * (mB - mF) / (total * total);
    if (varB > best) { best = varB; bestT = t; bestW0 = wB / total; bestM0 = mB; bestM1 = mF; }
  }
  return { threshold: bestT, variance: best, omega0: bestW0, mu0: bestM0, mu1: bestM1 };
}

export function otsuThreshold(gray) {
  const h = histogram(gray, 256);
  return otsuFromHist(h, gray.length);
}

export function equalizeLut(hist, total, levels = 256) {
  const lut = new Uint8Array(levels);
  let cdf = 0;
  for (let k = 0; k < levels; k++) {
    cdf += hist[k];
    lut[k] = Math.round(((levels - 1) * cdf) / Math.max(1, total));
  }
  return lut;
}

export function gammaLut(gamma, levels = 256) {
  const lut = new Uint8Array(levels);
  for (let k = 0; k < levels; k++) lut[k] = clamp255(Math.round((levels - 1) * Math.pow(k / (levels - 1), gamma)));
  return lut;
}

export function applyLutGray(gray, lut) {
  const out = new Float32Array(gray.length);
  const L = lut.length;
  for (let i = 0; i < gray.length; i++) out[i] = lut[Math.min(L - 1, Math.max(0, Math.round(gray[i] * (L / 256))))];
  return out;
}

/** Seviye + gama + isteğe bağlı histogram eşitleme; parlaklık korunarak RGB'ye uygular. */
export function transformRGBA(src, w, h, opts = {}) {
  const { brightness = 0, contrast = 1, gamma = 1, equalize = false, gray = false } = opts;
  const n = w * h;
  const out = new Uint8ClampedArray(src.length);
  const baseLut = new Uint8Array(256);
  for (let k = 0; k < 256; k++) {
    let v = (k - 128) * contrast + 128 + brightness;
    if (gamma !== 1) v = 255 * Math.pow(clamp(v / 255, 0, 1), gamma);
    baseLut[k] = clamp255(Math.round(v));
  }
  const tmp = new Uint8Array(n * 3);
  for (let i = 0; i < n; i++) {
    tmp[i * 3] = baseLut[src[i * 4]];
    tmp[i * 3 + 1] = baseLut[src[i * 4 + 1]];
    tmp[i * 3 + 2] = baseLut[src[i * 4 + 2]];
  }
  let eqLut = null;
  if (equalize) {
    const lum = new Float32Array(n);
    for (let i = 0; i < n; i++) lum[i] = 0.2126 * tmp[i * 3] + 0.7152 * tmp[i * 3 + 1] + 0.0722 * tmp[i * 3 + 2];
    eqLut = equalizeLut(histogram(lum, 256), n, 256);
  }
  for (let i = 0; i < n; i++) {
    const r = tmp[i * 3], g = tmp[i * 3 + 1], b = tmp[i * 3 + 2];
    if (gray || !equalize) {
      let R = r, G = g, B = b;
      if (equalize) {
        // gri modda doğrudan parlaklığa uygula
        const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        R = G = B = eqLut[Math.round(L)];
      } else if (gray) {
        const L = clamp255(Math.round(0.2126 * r + 0.7152 * g + 0.0722 * b));
        R = G = B = L;
      }
      out[i * 4] = R; out[i * 4 + 1] = G; out[i * 4 + 2] = B; out[i * 4 + 3] = 255;
    } else {
      const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      const L2 = eqLut[Math.round(L)];
      if (L < 1) { out[i * 4] = L2; out[i * 4 + 1] = L2; out[i * 4 + 2] = L2; out[i * 4 + 3] = 255; }
      else {
        const k = L2 / L;
        out[i * 4] = clamp255(Math.round(r * k));
        out[i * 4 + 1] = clamp255(Math.round(g * k));
        out[i * 4 + 2] = clamp255(Math.round(b * k));
        out[i * 4 + 3] = 255;
      }
    }
  }
  return out;
}

export function imageStats(rgba, w, h) {
  const n = w * h;
  let sum = 0, sum2 = 0, clippedLow = 0, clippedHigh = 0;
  for (let i = 0; i < n; i++) {
    const L = 0.2126 * rgba[i * 4] + 0.7152 * rgba[i * 4 + 1] + 0.0722 * rgba[i * 4 + 2];
    sum += L; sum2 += L * L;
    if (rgba[i * 4] === 0 && rgba[i * 4 + 1] === 0 && rgba[i * 4 + 2] === 0) clippedLow++;
    if (rgba[i * 4] === 255 && rgba[i * 4 + 1] === 255 && rgba[i * 4 + 2] === 255) clippedHigh++;
  }
  const mean = sum / n;
  const std = Math.sqrt(Math.max(0, sum2 / n - mean * mean));
  return { mean, std, clippedPct: ((clippedLow + clippedHigh) / n) * 100 };
}

// ---------------------------------------------------------------------------
// Konvolüsyon, Gauss, medyan
// ---------------------------------------------------------------------------
export function kernelSum(kernel) {
  let s = 0; for (const v of kernel) s += v; return s;
}

export function gaussKernel(size, sigma) {
  const k = [];
  const half = Math.floor(size / 2);
  let sum = 0;
  for (let y = -half; y <= half; y++) {
    for (let x = -half; x <= half; x++) {
      const v = Math.exp(-(x * x + y * y) / (2 * sigma * sigma));
      k.push(v); sum += v;
    }
  }
  return k.map((v) => v / sum);
}

const padIndex = (idx, n, mode) => {
  if (idx >= 0 && idx < n) return idx;
  if (mode === 'replicate') return idx < 0 ? 0 : n - 1;
  if (mode === 'wrap') return ((idx % n) + n) % n;
  if (mode === 'reflect') {
    let i = idx;
    while (i < 0 || i >= n) { if (i < 0) i = -i; if (i >= n) i = 2 * n - 2 - i; }
    return i;
  }
  return -1; // zero
};

/** Tek kanal konvolüsyon (korelasyon): out = Σ k[i,j] * in[y+i-h, x+j-h]. */
export function convolveChannel(src, w, h, kernel, size, opts = {}) {
  const { padding = 'replicate', gain = 1, bias = 0, offset = 0 } = opts;
  const out = new Float32Array(w * h);
  const half = Math.floor(size / 2);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let acc = 0;
      for (let j = 0; j < size; j++) {
        const yy = padIndex(y + j - half, h, padding);
        if (yy < 0) continue;
        for (let i = 0; i < size; i++) {
          const xx = padIndex(x + i - half, w, padding);
          if (xx < 0) continue;
          acc += kernel[j * size + i] * src[yy * w + xx];
        }
      }
      out[y * w + x] = clamp255(offset + gain * acc + bias);
    }
  }
  return out;
}

export function convolveRGB(src, w, h, kernel, size, opts = {}) {
  const { padding = 'replicate', gain = 1, bias = 0, offset = 0, absolute = false } = opts;
  const out = new Uint8ClampedArray(src.length);
  for (let ch = 0; ch < 3; ch++) {
    const plane = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) plane[i] = src[i * 4 + ch];
    const res = convolveChannel(plane, w, h, kernel, size, { padding, gain, bias, offset });
    for (let i = 0; i < w * h; i++) {
      let v = res[i];
      if (absolute) v = clamp255(Math.abs(v - offset) + offset);
      out[i * 4 + ch] = v;
    }
  }
  for (let i = 0; i < w * h; i++) out[i * 4 + 3] = 255;
  return out;
}

export function medianChannel(src, w, h, size = 3) {
  const out = new Float32Array(w * h);
  const half = Math.floor(size / 2);
  const buf = new Float32Array(size * size);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let n = 0;
      for (let j = -half; j <= half; j++) {
        for (let i = -half; i <= half; i++) {
          const yy = padIndex(y + j, h, 'replicate'), xx = padIndex(x + i, w, 'replicate');
          buf[n++] = src[yy * w + xx];
        }
      }
      const arr = buf.subarray(0, n);
      const sorted = Array.prototype.slice.call(arr).sort((a, b) => a - b);
      out[y * w + x] = sorted[n >> 1];
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// FFT (radix-2)
// ---------------------------------------------------------------------------
export function isPow2(n) { return n > 0 && (n & (n - 1)) === 0; }

export function fft1d(re, im, inverse = false) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) { const tr = re[i]; re[i] = re[j]; re[j] = tr; const ti = im[i]; im[i] = im[j]; im[j] = ti; }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = ((inverse ? 2 : -2) * Math.PI) / len;
    const wr = Math.cos(ang), wi = Math.sin(ang);
    const half = len >> 1;
    for (let i = 0; i < n; i += len) {
      let cr = 1, ci = 0;
      for (let k = 0; k < half; k++) {
        const a = i + k, b = a + half;
        const vr = re[b] * cr - im[b] * ci;
        const vi = re[b] * ci + im[b] * cr;
        re[b] = re[a] - vr; im[b] = im[a] - vi;
        re[a] += vr; im[a] += vi;
        const ncr = cr * wr - ci * wi;
        ci = cr * wi + ci * wr;
        cr = ncr;
      }
    }
  }
  if (inverse) { const inv = 1 / n; for (let i = 0; i < n; i++) { re[i] *= inv; im[i] *= inv; } }
}

export function fft2d(re, im, w, h, inverse = false) {
  if (!isPow2(w) || !isPow2(h)) throw new Error('fft2d: boyutlar 2’nin kuvveti olmalı');
  const tr = new Float64Array(w), ti = new Float64Array(w);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) { tr[x] = re[y * w + x]; ti[x] = im[y * w + x]; }
    fft1d(tr, ti, inverse);
    for (let x = 0; x < w; x++) { re[y * w + x] = tr[x]; im[y * w + x] = ti[x]; }
  }
  const tc_r = new Float64Array(h), tc_i = new Float64Array(h);
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) { tc_r[y] = re[y * w + x]; tc_i[y] = im[y * w + x]; }
    fft1d(tc_r, tc_i, inverse);
    for (let y = 0; y < h; y++) { re[y * w + x] = tc_r[y]; im[y * w + x] = tc_i[y]; }
  }
}

/** Merkezlenmiş indeks: (x,y) → fftshift sonrası (sx,sy). */
export const shiftIdx = (v, n) => (v + (n >> 1)) % n;

export function radialFreqMap(w, h) {
  const d = new Float32Array(w * h);
  const cx = w >> 1, cy = h >> 1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = ((x + cx) % w) - cx; // orijinal (kaydırılmamış) koordinatın merkezlenmiş karşılığı
      const dy = ((y + cy) % h) - cy;
      d[y * w + x] = Math.hypot(dx, dy);
    }
  }
  return d;
}

/** Frekans alanı filtresi; maskFn(D, kx, ky, w, h) → kazanç. */
export function filterFrequencyChannel(channel, w, h, maskFn, { logSpace = false, logAdd = 1, expBack = false } = {}) {
  const n = w * h;
  const re = new Float64Array(n), im = new Float64Array(n);
  for (let i = 0; i < n; i++) re[i] = logSpace ? Math.log(channel[i] + logAdd) : channel[i];
  fft2d(re, im, w, h, false);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      // merkezlenmiş koordinatlar
      const kx = x >= (w >> 1) ? x - w : x;
      const ky = y >= (h >> 1) ? y - h : y;
      const D = Math.hypot(kx, ky);
      const g = maskFn(D, kx, ky);
      re[y * w + x] *= g; im[y * w + x] *= g;
    }
  }
  fft2d(re, im, w, h, true);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let v = re[i];
    if (expBack) v = Math.exp(v) - logAdd;
    out[i] = clamp255(v);
  }
  return { out, re, im };
}

export function logMagnitudeShifted(re, im, w, h) {
  const out = new Float32Array(w * h);
  let max = 1e-9;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const sx = shiftIdx(x, w), sy = shiftIdx(y, h);
      const m = Math.log1p(Math.hypot(re[sy * w + sx], im[sy * w + sx]));
      out[y * w + x] = m; if (m > max) max = m;
    }
  }
  for (let i = 0; i < out.length; i++) out[i] /= max;
  return out;
}

// ---------------------------------------------------------------------------
// Kenar: Sobel, Canny, Hough
// ---------------------------------------------------------------------------
export function sobelChannel(src, w, h) {
  const kx = [-1, 0, 1, -2, 0, 2, -1, 0, 1];
  const ky = [-1, -2, -1, 0, 0, 0, 1, 2, 1];
  const gx = new Float32Array(w * h), gy = new Float32Array(w * h), mag = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let sx = 0, sy = 0;
      for (let j = -1; j <= 1; j++) {
        const yy = padIndex(y + j, h, 'replicate');
        for (let i = -1; i <= 1; i++) {
          const xx = padIndex(x + i, w, 'replicate');
          const v = src[yy * w + xx];
          sx += kx[(j + 1) * 3 + (i + 1)] * v;
          sy += ky[(j + 1) * 3 + (i + 1)] * v;
        }
      }
      const idx = y * w + x;
      gx[idx] = sx; gy[idx] = sy; mag[idx] = Math.hypot(sx, sy);
    }
  }
  return { gx, gy, mag };
}

export function cannyChannel(gray, w, h, opts = {}) {
  const { sigma = 1.2, low = 30, high = 90 } = opts;
  const ksize = Math.max(3, 2 * Math.ceil(2.5 * sigma) + 1);
  const gk = gaussKernel(ksize, sigma);
  const sm = convolveChannel(gray, w, h, gk, ksize, { padding: 'replicate' });
  const { gx, gy, mag } = sobelChannel(sm, w, h);
  const nms = new Float32Array(w * h);
  const dir = new Uint8Array(w * h);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      const m = mag[i] / 4; // ölçek: 0..~360
      const ang = Math.atan2(gy[i], gx[i]) * 180 / Math.PI;
      const a = ((ang % 180) + 180) % 180;
      let d, n1, n2;
      if (a < 22.5 || a >= 157.5) { d = 0; n1 = mag[i + 1]; n2 = mag[i - 1]; }
      else if (a < 67.5) { d = 1; n1 = mag[i - w + 1]; n2 = mag[i + w - 1]; }
      else if (a < 112.5) { d = 2; n1 = mag[i + w]; n2 = mag[i - w]; }
      else { d = 3; n1 = mag[i - w - 1]; n2 = mag[i + w + 1]; }
      dir[i] = d;
      nms[i] = (m >= n1 / 4 && m >= n2 / 4) ? m : 0;
    }
  }
  // Histerezis
  const edges = new Uint8Array(w * h);
  const stack = [];
  for (let i = 0; i < w * h; i++) {
    if (nms[i] >= high) { edges[i] = 1; stack.push(i); }
  }
  while (stack.length) {
    const i = stack.pop();
    const x = i % w, y = (i / w) | 0;
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue;
        const xx = x + dx, yy = y + dy;
        if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
        const j = yy * w + xx;
        if (!edges[j] && nms[j] >= low) { edges[j] = 1; stack.push(j); }
      }
    }
  }
  return { edges, nms, mag: mag.map((v) => v / 4), gx, gy };
}

export function houghFromEdges(edges, w, h, opts = {}) {
  const { thetaSteps = 180, rhoStep = 1 } = opts;
  const diag = Math.ceil(Math.hypot(w, h));
  const rhoCount = Math.ceil((2 * diag) / rhoStep) + 1;
  const rhoOffset = diag;
  const acc = new Uint16Array(thetaSteps * rhoCount);
  const cos = new Float64Array(thetaSteps), sin = new Float64Array(thetaSteps);
  for (let t = 0; t < thetaSteps; t++) {
    const th = (t * Math.PI) / thetaSteps;
    cos[t] = Math.cos(th); sin[t] = Math.sin(th);
  }
  const pts = [];
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      if (!edges[y * w + x]) continue;
      pts.push(x, y);
      for (let t = 0; t < thetaSteps; t++) {
        const rho = x * cos[t] + y * sin[t];
        const ri = Math.round((rho + rhoOffset) / rhoStep);
        if (ri >= 0 && ri < rhoCount) acc[t * rhoCount + ri]++;
      }
    }
  }
  return { acc, thetaSteps, rhoCount, rhoStep, rhoOffset, diag, edgeCount: pts.length / 2 };
}

export function houghPeaks(h, opts = {}) {
  const { threshold = 30, maxLines = 12, minDist = 10 } = opts;
  const { acc, thetaSteps, rhoCount, rhoStep, rhoOffset } = h;
  const peaks = [];
  for (let t = 0; t < thetaSteps; t++) {
    for (let r = 2; r < rhoCount - 2; r++) {
      const v = acc[t * rhoCount + r];
      if (v < threshold) continue;
      let isMax = true;
      for (let dt = -2; dt <= 2 && isMax; dt++) {
        const tt = (t + dt + thetaSteps) % thetaSteps;
        for (let dr = -2; dr <= 2; dr++) {
          const rr = r + dr;
          if (rr < 0 || rr >= rhoCount) continue;
          if (dt === 0 && dr === 0) continue;
          if (acc[tt * rhoCount + rr] > v) { isMax = false; break; }
        }
      }
      if (!isMax) continue;
      const theta = (t * Math.PI) / thetaSteps;
      const rho = r * rhoStep - rhoOffset;
      peaks.push({ votes: v, theta, rho, t, r });
    }
  }
  peaks.sort((a, b) => b.votes - a.votes);
  const selected = [];
  for (const p of peaks) {
    if (selected.length >= maxLines) break;
    let ok = true;
    for (const s of selected) {
      let dt = Math.abs(p.t - s.t); dt = Math.min(dt, thetaSteps - dt);
      const dr = Math.abs(p.r - s.r);
      if (dt * dt + dr * dr < minDist * minDist) { ok = false; break; }
    }
    if (ok) selected.push(p);
  }
  return selected;
}

// ---------------------------------------------------------------------------
// Morfoloji, bağlı bileşenler, uzaklık dönüşümü, watershed
// ---------------------------------------------------------------------------
export function makeSE(type, size = 3) {
  const r = Math.floor(size / 2);
  const se = [];
  for (let y = -r; y <= r; y++) {
    for (let x = -r; x <= r; x++) {
      if (type === 'disk' && x * x + y * y > r * r + 0.5) continue;
      if (type === 'cross' && Math.abs(x) + Math.abs(y) > r) continue;
      se.push([x, y]);
    }
  }
  return se;
}

export function erodeMask(mask, w, h, se) {
  const out = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let ok = mask[y * w + x] === 1;
      if (ok) {
        for (const [dx, dy] of se) {
          const xx = x + dx, yy = y + dy;
          if (xx < 0 || yy < 0 || xx >= w || yy >= h || !mask[yy * w + xx]) { ok = false; break; }
        }
      }
      out[y * w + x] = ok ? 1 : 0;
    }
  }
  return out;
}

export function dilateMask(mask, w, h, se) {
  const out = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let on = false;
      for (const [dx, dy] of se) {
        const xx = x + dx, yy = y + dy;
        if (xx >= 0 && yy >= 0 && xx < w && yy < h && mask[yy * w + xx]) { on = true; break; }
      }
      out[y * w + x] = on ? 1 : 0;
    }
  }
  return out;
}

export const morphOpen = (m, w, h, se) => dilateMask(erodeMask(m, w, h, se), w, h, se);
export const morphClose = (m, w, h, se) => erodeMask(dilateMask(m, w, h, se), w, h, se);
export function morphGradient(m, w, h, se) {
  const d = dilateMask(m, w, h, se), e = erodeMask(m, w, h, se);
  const out = new Uint8Array(w * h);
  for (let i = 0; i < out.length; i++) out[i] = d[i] && !e[i] ? 1 : 0;
  return out;
}

/** Zhang–Suen iskeletleştirme (ikili maske). */
export function skeletonMask(mask, w, h) {
  const img = Uint8Array.from(mask);
  let changed = true, guard = 0;
  while (changed && guard++ < 80) {
    changed = false;
    for (let step = 0; step < 2; step++) {
      const del = [];
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const i = y * w + x;
          if (!img[i]) continue;
          const p2 = img[i - w], p3 = img[i - w + 1], p4 = img[i + 1], p5 = img[i + w + 1];
          const p6 = img[i + w], p7 = img[i + w - 1], p8 = img[i - 1], p9 = img[i - w - 1];
          const B = p2 + p3 + p4 + p5 + p6 + p7 + p8 + p9;
          if (B < 2 || B > 6) continue;
          const seq = [p2, p3, p4, p5, p6, p7, p8, p9, p2];
          let A = 0;
          for (let k = 0; k < 8; k++) if (seq[k] === 0 && seq[k + 1] === 1) A++;
          if (A !== 1) continue;
          if (step === 0) {
            if (p2 * p4 * p6 !== 0 || p4 * p6 * p8 !== 0) continue;
          } else {
            if (p2 * p4 * p8 !== 0 || p2 * p6 * p8 !== 0) continue;
          }
          del.push(i);
        }
      }
      if (del.length) {
        changed = true;
        for (const i of del) img[i] = 0;
      }
    }
  }
  return img;
}

/** İki geçişli (3-4 şamfer) yaklaşık Öklid uzaklık dönüşümü; piksel cinsinden. */
export function distanceTransform(mask, w, h) {
  const INF = 1e9;
  const d = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) d[i] = mask[i] ? INF : 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (d[i] === 0) continue;
      let v = d[i];
      if (y > 0) v = Math.min(v, d[i - w] + 3);
      if (x > 0) v = Math.min(v, d[i - 1] + 3);
      if (x > 0 && y > 0) v = Math.min(v, d[i - w - 1] + 4);
      if (x < w - 1 && y > 0) v = Math.min(v, d[i - w + 1] + 4);
      d[i] = v;
    }
  }
  for (let y = h - 1; y >= 0; y--) {
    for (let x = w - 1; x >= 0; x--) {
      const i = y * w + x;
      if (d[i] === 0) continue;
      let v = d[i];
      if (y < h - 1) v = Math.min(v, d[i + w] + 3);
      if (x < w - 1) v = Math.min(v, d[i + 1] + 3);
      if (x < w - 1 && y < h - 1) v = Math.min(v, d[i + w + 1] + 4);
      if (x > 0 && y < h - 1) v = Math.min(v, d[i + w - 1] + 4);
      d[i] = v;
    }
  }
  for (let i = 0; i < d.length; i++) if (d[i] > 1e8) d[i] = Math.max(w, h);
  else d[i] /= 3;
  return d;
}

export function localMaximaInMask(dist, mask, w, h, minDist = 5, minVal = 2) {
  const cand = [];
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      if (!mask[i] || dist[i] < minVal) continue;
      let isMax = true;
      for (let dy = -1; dy <= 1 && isMax; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dy) continue;
          if (dist[i + dy * w + dx] > dist[i]) { isMax = false; break; }
        }
      }
      if (isMax) cand.push({ x, y, v: dist[i] });
    }
  }
  cand.sort((a, b) => b.v - a.v);
  const out = [];
  for (const c of cand) {
    if (out.every((o) => (o.x - c.x) ** 2 + (o.y - c.y) ** 2 >= minDist * minDist)) out.push(c);
  }
  return out;
}

export function labelComponents(mask, w, h, eight = true) {
  const labels = new Int32Array(w * h);
  let count = 0;
  const stack = [];
  const nb = eight ? [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]] : [[1, 0], [-1, 0], [0, 1], [0, -1]];
  for (let i = 0; i < w * h; i++) {
    if (!mask[i] || labels[i]) continue;
    count++;
    labels[i] = count; stack.push(i);
    while (stack.length) {
      const p = stack.pop();
      const x = p % w, y = (p / w) | 0;
      for (const [dx, dy] of nb) {
        const xx = x + dx, yy = y + dy;
        if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
        const j = yy * w + xx;
        if (mask[j] && !labels[j]) { labels[j] = count; stack.push(j); }
      }
    }
  }
  return { labels, count };
}

/** İşaretçi tabanlı watershed: gradyan yüksekliği üzerinde çok kaynaklı taşırma. */
export function watershed(gray, mask, w, h, markers) {
  // markers: [{x,y,id}] (id 1..k)
  const labels = new Int32Array(w * h);
  const cost = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) cost[i] = 1e9;
  // basit ikili yığın
  const heap = [];
  const push = (node) => {
    heap.push(node);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p].prio <= heap[i].prio) break;
      [heap[p], heap[i]] = [heap[i], heap[p]]; i = p;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      for (;;) {
        let l = i * 2 + 1, r = l + 1, m = i;
        if (l < heap.length && heap[l].prio < heap[m].prio) m = l;
        if (r < heap.length && heap[r].prio < heap[m].prio) m = r;
        if (m === i) break;
        [heap[m], heap[i]] = [heap[i], heap[m]]; i = m;
      }
    }
    return top;
  };
  for (const mk of markers) {
    const i = mk.y * w + mk.x;
    if (!mask[i]) continue;
    labels[i] = mk.id;
    cost[i] = 0;
    push({ i, prio: 0 });
  }
  const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  while (heap.length) {
    const { i } = pop();
    const x = i % w, y = (i / w) | 0;
    const lab = labels[i];
    for (const [dx, dy] of nb) {
      const xx = x + dx, yy = y + dy;
      if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
      const j = yy * w + xx;
      if (!mask[j]) continue;
      const step = Math.abs(gray[i] - gray[j]) + 0.5;
      // gradyanı hesaba kat
      const g = Math.abs((gray[j] - gray[j - 1] || 0)) + Math.abs((gray[j - w] || 0) - gray[j]) + step;
      const nc = cost[i] + g;
      if (labels[j] === 0) {
        labels[j] = lab; cost[j] = nc;
        push({ i: j, prio: nc });
      }
    }
  }
  // sınırlar: farklı etiketli komşular watershed çizgisi
  const boundary = new Uint8Array(w * h);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      if (!mask[i]) continue;
      for (const [dx, dy] of nb) {
        const j = (y + dy) * w + (x + dx);
        if (mask[j] && labels[j] && labels[j] !== labels[i]) boundary[i] = 1;
      }
    }
  }
  let count = 0;
  for (const mk of markers) { /* işaretçi sayısı çağıran tarafta bilinir */ }
  const seen = new Set();
  for (let i = 0; i < labels.length; i++) if (labels[i] > 0) seen.add(labels[i]);
  count = seen.size;
  return { labels, boundary, regionCount: count };
}

/** Sentetik hücre/şekil sahnesi (128×128 gri; hücreler parlak, arka plan koyu). */
export function syntheticCells(w = 128, h = 128, { specks = 10, holes = 4, touching = true, seed = 7 } = {}) {
  const rnd = mulberry32(seed);
  const gray = new Float32Array(w * h).fill(28);
  const drawCircle = (cx, cy, r, val) => {
    for (let y = Math.max(0, Math.floor(cy - r - 1)); y <= Math.min(h - 1, Math.ceil(cy + r + 1)); y++) {
      for (let x = Math.max(0, Math.floor(cx - r - 1)); x <= Math.min(w - 1, Math.ceil(cx + r + 1)); x++) {
        if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) gray[y * w + x] = val;
      }
    }
  };
  // Hücreler: iki değen disk + diğerleri
  drawCircle(40, 44, 17, 205);
  if (touching) drawCircle(63, 50, 15, 196);
  drawCircle(94, 36, 12, 200);
  drawCircle(34, 94, 13, 198);
  drawCircle(82, 92, 16, 205);
  drawCircle(104, 102, 8, 190);
  // iç delikler
  for (let i = 0; i < holes; i++) {
    const cx = 26 + rnd() * 78, cy = 28 + rnd() * 74;
    if (gray[Math.floor(cy) * w + Math.floor(cx)] > 150) drawCircle(cx, cy, 2.4 + rnd() * 1.8, 40);
  }
  // küçük gürültü lekeleri
  for (let i = 0; i < specks; i++) {
    const cx = 8 + rnd() * (w - 16), cy = 8 + rnd() * (h - 16);
    drawCircle(cx, cy, 0.9 + rnd() * 1.5, 180);
  }
  // hafif dokusal dalgalanma
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x;
    gray[i] = clamp255(gray[i] + Math.sin(x * 0.21 + y * 0.17) * 3 + (rnd() - 0.5) * 6);
  }
  return gray;
}

// ---------------------------------------------------------------------------
// SAR: ham veri, odaklama, PSLR, benek
// ---------------------------------------------------------------------------
export function sarEnvelope(n, widthBins) {
  // Odaklanmış yanıt genişliği ~ widthBins olacak şekilde chirp eğimi
  const kappa = 1 / (n * n * Math.max(0.25, widthBins));
  // κ·N ≤ ~0.5 ölçekli güvenli sınır
  return Math.min(0.0038, 0.55 / (n * Math.max(1, widthBins)));
}

/**
 * Ham SAR verisi üretir: her hedef (menzil r0, azimut a0) için 2B kuadratik faz
 * (menzilde chirp, azimutta Doppler faz tarihçesi) toplanır.
 */
export function sarGenerateRaw({ n = 128, B = 60, D = 8, targets = null, seed = 3 } = {}) {
  const N = n, M = n;
  const re = new Float32Array(N * M), im = new Float32Array(N * M);
  // genişlikler (bin): B ↑ → menzil daralır; D ↑ → azimut genişler
  const wr = clamp(420 / B, 2.5, 12);    // B=100 → 4.2, B=60 → 7, B=20 → 12 (menzil çözünürlüğü iyileşir)
  const wa = clamp(D * 0.7, 2.5, 10);    // D=4 → 2.8, D=8 → 5.6, D=16 → 10 (anten büyüdükçe genişler)
  const kr = 0.55 / (N * wr);
  const ka = 0.55 / (M * wa);
  const tgs = targets || [
    { r: Math.round(n * 0.328), a: Math.round(n * 0.344), A: 1.0 },
    { r: Math.round(n * 0.672), a: Math.round(n * 0.61), A: 0.72 },
    { r: Math.round(n * 0.484), a: Math.round(n * 0.75), A: 0.5 },
  ];
  const rnd = mulberry32(seed);
  // Referans chirp fazları
  const pr = new Float64Array(N), pa = new Float64Array(M);
  for (let i = 0; i < N; i++) pr[i] = Math.PI * kr * i * i;
  for (let i = 0; i < M; i++) pa[i] = Math.PI * ka * i * i;
  for (const tg of tgs) {
    const ph0 = rnd() * Math.PI * 2;
    for (let r = 0; r < N; r++) {
      const dr = ((r - Math.round(tg.r)) % N + N) % N;
      const er = Math.exp(-Math.pow((r - tg.r) / (N * 0.46), 4) * 0.18);
      for (let a = 0; a < M; a++) {
        const da = ((a - Math.round(tg.a)) % M + M) % M;
        const ea = Math.exp(-Math.pow((a - tg.a) / (M * 0.46), 4) * 0.18);
        const ph = pr[dr] + pa[da] + ph0;
        const amp = tg.A * er * ea / tgs.length;
        re[r * M + a] += amp * Math.cos(ph);
        im[r * M + a] += amp * Math.sin(ph);
      }
    }
  }
  return { re, im, w: M, h: N, params: { B, D, wr, wa, kr, ka, targets: tgs } };
}

/** Eşleşen filtre ile 2B odaklama (FFT ile ilişkilendirme). */
export function sarFocus(raw) {
  const { re, im, w, h, params } = raw;
  const fr = Float64Array.from(re), fi = Float64Array.from(im);
  fft2d(fr, fi, w, h, false);
  // Referans 1B chirp FFT'leri
  const rr = new Float64Array(w), ri = new Float64Array(w);
  for (let i = 0; i < w; i++) { rr[i] = Math.cos(Math.PI * params.ka * i * i); ri[i] = Math.sin(Math.PI * params.ka * i * i); }
  fft1d(rr, ri, false);
  const cr = new Float64Array(h), ci = new Float64Array(h);
  for (let i = 0; i < h; i++) { cr[i] = Math.cos(Math.PI * params.kr * i * i); ci[i] = Math.sin(Math.PI * params.kr * i * i); }
  fft1d(cr, ci, false);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      // conj(Rr[y]) * conj(Ra[x])
      const ar = cr[y], ai = -ci[y], br = rr[x], bi = -ri[x];
      const hr = ar * br - ai * bi, hi = ar * bi + ai * br;
      const idx = y * w + x;
      const vr = fr[idx], vi = fi[idx];
      fr[idx] = vr * hr - vi * hi;
      fi[idx] = vr * hi + vi * hr;
    }
  }
  fft2d(fr, fi, w, h, true);
  // Odaklanmış görüntü genliği: döngüsel ilişkilendirme tepeyi hedef konumunda verir
  const mag = new Float32Array(w * h);
  let max = 1e-9;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const m = Math.hypot(fr[y * w + x], fi[y * w + x]);
      mag[y * w + x] = m;
      if (m > max) max = m;
    }
  }
  for (let i = 0; i < mag.length; i++) mag[i] /= max;
  return { mag, max, params: raw.params, w, h };
}

/** 1B yoğunluk profilinden PSLR (dB) ve yarı güç genişliği (bin) ölçer. */
export function measurePSLR(profile) {
  const n = profile.length;
  let pi = 0, pv = -1;
  for (let i = 0; i < n; i++) if (profile[i] > pv) { pv = profile[i]; pi = i; }
  const val = (k) => { let i = k; if (i < 0 || i >= n) return 0; return profile[i]; };
  // ilk sıfır/minimum noktaları
  let leftNull = pi, rightNull = pi;
  for (let k = pi - 1; k >= 1; k--) {
    if (val(k) <= val(k - 1) && val(k) <= val(k + 1)) { leftNull = k; break; }
  }
  for (let k = pi + 1; k < n - 1; k++) {
    if (val(k) <= val(k - 1) && val(k) <= val(k + 1)) { rightNull = k; break; }
  }
  let sideMax = 0;
  for (let k = leftNull - 1; k >= 1; k--) {
    const dv = val(k);
    if (dv > sideMax) sideMax = dv;
    if (dv > val(k - 1) && dv > val(k + 1)) break;
  }
  for (let k = rightNull + 1; k < n - 1; k++) {
    const dv = val(k);
    if (dv > sideMax) sideMax = dv;
    if (dv > val(k - 1) && dv > val(k + 1)) break;
  }
  const pslrDb = 20 * Math.log10(Math.max(1e-6, sideMax / Math.max(1e-9, pv)));
  const half = pv / Math.SQRT2;
  let hl = pi, hr = pi;
  for (let k = pi - 1; k >= 0; k--) if (val(k) <= half) { hl = k; break; }
  for (let k = pi + 1; k < n; k++) if (val(k) <= half) { hr = k; break; }
  return { peakIdx: pi, peak: pv, pslrDb, fwhmBins: Math.max(1, hr - hl), leftNull, rightNull };
}

/** L-bakışlı çarpımsal benek (yoğunluk) üretir; sol yarı ort. 1.0, sağ yarı 2.4. */
export function synthSpeckle({ w = 128, h = 128, looks = 1, seed = 11 } = {}) {
  const rnd = mulberry32(seed);
  const truth = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let v = x < w / 2 ? 1.0 : 2.6;
      // parlak nokta hedef (köşede)
      const dx = x - w * 0.28, dy = y - h * 0.3;
      if (dx * dx + dy * dy < 9) v = 6.0;
      truth[y * w + x] = v;
    }
  }
  const noisyOne = () => {
    const arr = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) {
      // Gamma(1,1) = üstel: -ln(U)
      let s = 0;
      for (let l = 0; l < looks; l++) {
        const u = Math.max(1e-6, rnd());
        s += -Math.log(u);
      }
      arr[i] = truth[i] * (s / looks);
    }
    return arr;
  };
  const looksArr = [];
  for (let l = 0; l < looks; l++) looksArr.push(noisyOne());
  const img = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    let s = 0; for (let l = 0; l < looks; l++) s += looksArr[l][i];
    img[i] = s / looks;
  }
  return { img, truth, looks };
}

export function speckleFilter(img, w, h, { filter = 'lee', looks = 1, win = 5 } = {}) {
  if (filter === 'none') return Float32Array.from(img);
  const half = Math.floor(win / 2);
  if (filter === 'median') {
    const out = new Float32Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const vals = [];
      for (let j = -half; j <= half; j++) for (let i = -half; i <= half; i++) {
        vals.push(img[padIndex(y + j, h, 'replicate') * w + padIndex(x + i, w, 'replicate')]);
      }
      vals.sort((a, b) => a - b);
      out[y * w + x] = vals[vals.length >> 1];
    }
    return out;
  }
  const out = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let sum = 0, sum2 = 0, cnt = 0;
      let wsum = 0, acc = 0;
      for (let j = -half; j <= half; j++) {
        for (let i = -half; i <= half; i++) {
          const yy = padIndex(y + j, h, 'replicate'), xx = padIndex(x + i, w, 'replicate');
          const v = img[yy * w + xx];
          sum += v; sum2 += v * v; cnt++;
          if (filter === 'frost') {
            const d2 = i * i + j * j;
            const wgt = Math.exp(-2.0 * d2 / (half * half + 1));
            wsum += wgt; acc += wgt * v;
          }
        }
      }
      const mean = sum / cnt;
      if (filter === 'boxcar') { out[y * w + x] = mean; continue; }
      if (filter === 'frost') { out[y * w + x] = acc / wsum; continue; }
      const variance = Math.max(0, sum2 / cnt - mean * mean);
      const noiseVar = (mean * mean) / Math.max(1, looks);
      const k = variance > 1e-9 ? Math.max(0, (variance - noiseVar) / variance) : 0;
      const center = img[y * w + x];
      out[y * w + x] = mean + k * (center - mean);
    }
  }
  return out;
}

export function enlOfRegion(img, w, x0, y0, x1, y1) {
  let s = 0, s2 = 0, n = 0;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
    const v = img[y * w + x]; s += v; s2 += v * v; n++;
  }
  const mean = s / Math.max(1, n);
  const varr = Math.max(1e-9, s2 / n - mean * mean);
  return { mean, var: varr, enl: (mean * mean) / varr, cv: Math.sqrt(varr) / Math.max(1e-9, mean) };
}
