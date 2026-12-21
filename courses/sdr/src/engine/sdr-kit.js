// ---------------------------------------------------------------------------
// sdr-kit.js — SDR sahneleri için ortak görsel bileşenler (spektrum, waterfall,
// blok şemaları, takımyıldız, osiloskop izleri, fotoğraf çerçevesi)
// ---------------------------------------------------------------------------
import * as D from './draw.js';
import * as DSP from './dsp.js';

const { TAU, clamp, lerp, withAlpha, mod, text, roundRect, panel, circle, line } = D;

export const COL = {
  cyan: '#4cc9f0',
  violet: '#b48cff',
  amber: '#fbbf24',
  green: '#5ee6a8',
  coral: '#ff7a6b',
  pink: '#ff8fb1',
  teal: '#2dd4bf',
  white: '#f4f8fd',
  dim: 'rgba(208,224,246,0.62)',
  faint: 'rgba(208,224,246,0.4)',
  ghost: 'rgba(208,224,246,0.22)',
};

export const fmt = (n, d = 1) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
export const fmtInt = (n) => Math.round(n).toLocaleString('tr-TR');
export const fmtSigned = (n, d = 1) => `${n > 0 ? '+' : ''}${fmt(n, d)}`;
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
export const supDigits = (n) => String(n).replace('-', '⁻').replace(/\d/g, (d) => SUP[+d]);
export function fmtSci(x, digits = 2) {
  if (!Number.isFinite(x)) return '—';
  if (x === 0) return '0';
  if (x >= 0.01 && x < 1000) return fmt(x, digits);
  const e = Math.floor(Math.log10(Math.abs(x)));
  const m = x / Math.pow(10, e);
  return `${fmt(m, digits)}×10${supDigits(e)}`;
}
export function fmtFreq(hz) {
  const a = Math.abs(hz);
  if (a >= 1e9) return `${fmt(hz / 1e9, 3)} GHz`;
  if (a >= 1e6) return `${fmt(hz / 1e6, 3)} MHz`;
  if (a >= 1e3) return `${fmt(hz / 1e3, 1)} kHz`;
  return `${fmt(hz, 0)} Hz`;
}

/** Köşe işaretli, başlıklı panel. */
export function frame(ctx, x, y, w, h, o = {}) {
  const { fill = 'rgba(6,11,22,0.66)', stroke = 'rgba(255,255,255,0.09)', r = 18, corners = null, alpha = 1 } = o;
  if (alpha <= 0.001) return;
  D.panel(ctx, x, y, w, h, { fill, stroke, r, alpha });
  if (corners) {
    ctx.save(); ctx.globalAlpha *= alpha * 0.55; ctx.strokeStyle = corners; ctx.lineWidth = 1.4;
    const L = 12;
    [[x, y + L, x, y, x + L, y], [x + w - L, y, x + w, y, x + w, y + L], [x + w, y + h - L, x + w, y + h, x + w - L, y + h], [x + L, y + h, x, y + h, x, y + h - L]]
      .forEach(([a, b, c, d, e, f]) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.lineTo(e, f); ctx.stroke(); });
    ctx.restore();
  }
}

/** Panel başlığı: küçük mono etiket + isteğe bağlı alt açıklama. */
export function panelHead(ctx, x, y, label, sub = null, col = COL.cyan, alpha = 1) {
  if (alpha <= 0.001) return;
  text(ctx, label, x, y, { size: 11, family: 'mono', weight: 700, color: col, ls: 1.35, alpha });
  if (sub) text(ctx, sub, x, y + 23, { size: 15.5, family: 'display', weight: 600, color: '#f4f8fd', alpha });
}

/** Akışkan blok: başlık, alt yazı, renkli üst çubuk; active 0..1 parlaklık. */
export function block(ctx, x, y, w, h, o = {}) {
  const { title, sub = null, color = COL.cyan, active = 1, t = 0, r = 14, icon = null, alpha = 1, badge = null } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  const pulse = 0.5 + 0.5 * Math.sin(t * 2.2 + x * 0.013);
  if (active > 0.01) {
    ctx.save(); ctx.shadowColor = withAlpha(color, 0.55 * active); ctx.shadowBlur = 18 + pulse * 8 * active;
    roundRect(ctx, x, y, w, h, r); ctx.fillStyle = 'rgba(8,14,27,0.92)'; ctx.fill();
    ctx.restore();
  }
  roundRect(ctx, x, y, w, h, r);
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, withAlpha(color, 0.10 + 0.08 * active * pulse));
  g.addColorStop(1, 'rgba(7,12,24,0.92)');
  ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = withAlpha(color, 0.28 + 0.4 * active); ctx.lineWidth = 1.5; ctx.stroke();
  // üst vurgu çizgisi
  roundRect(ctx, x + 14, y + 9, Math.min(w - 28, 42), 3, 1.5);
  ctx.fillStyle = withAlpha(color, 0.85); ctx.fill();
  if (icon) {
    ctx.save(); ctx.strokeStyle = withAlpha(color, 0.9); ctx.fillStyle = withAlpha(color, 0.9); ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    icon(ctx, x + w - 26, y + 24, 9);
    ctx.restore();
  }
  const hasSub = !!sub;
  text(ctx, title, x + 14, y + (hasSub ? h * 0.5 - 1 : h * 0.5 + 5), {
    size: Math.min(17.5, Math.max(12.5, w / 9.2)), family: 'display', weight: 600, color: '#f4f8fd', maxWidth: w - (icon ? 42 : 24),
  });
  if (hasSub) {
    text(ctx, sub, x + 14, y + h * 0.5 + 18, {
      size: Math.min(12.5, Math.max(10, w / 13)), family: 'mono', weight: 500, color: withAlpha(color, 0.82), maxWidth: w - (icon ? 42 : 24),
    });
  }
  if (badge) {
    D.tag(ctx, x + w - 10, y + 17, badge, { color: '#06101c', bg: color, size: 9.2, weight: 700, padX: 6, padY: 3, r: 5, align: 'right', upper: false, ls: 0.3 });
  }
  ctx.restore();
}

/** İki nokta arasında akan sinyal çizgisi (sabit hat + hareketli ışık noktaları). */
export function flowLine(ctx, x1, y1, x2, y2, o = {}) {
  const { color = COL.cyan, t = 0, alpha = 1, lw = 2, speed = 0.32, dots = 3, dashed = true, size = 3.2, curve = 0 } = o;
  if (alpha <= 0.001) return;
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len, ny = dx / len;
  const cx = (x1 + x2) / 2 + nx * curve * len, cy = (y1 + y2) / 2 + ny * curve * len;
  const pt = (s) => {
    if (curve === 0) return [lerp(x1, x2, s), lerp(y1, y2, s)];
    const m = 1 - s;
    return [m * m * x1 + 2 * m * s * cx + s * s * x2, m * m * y1 + 2 * m * s * cy + s * s * y2];
  };
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = withAlpha(color, 0.32);
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  if (dashed) ctx.setLineDash([5, 7]);
  ctx.beginPath(); ctx.moveTo(x1, y1);
  if (curve === 0) ctx.lineTo(x2, y2); else ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.stroke();
  ctx.setLineDash([]);
  // ok başı
  const [ax, ay] = pt(1), [bx, by] = pt(0.955);
  const ang = Math.atan2(ay - by, ax - bx);
  ctx.fillStyle = withAlpha(color, 0.9);
  ctx.beginPath();
  ctx.moveTo(ax, ay);
  ctx.lineTo(ax - 10 * Math.cos(ang - 0.42), ay - 10 * Math.sin(ang - 0.42));
  ctx.lineTo(ax - 10 * Math.cos(ang + 0.42), ay - 10 * Math.sin(ang + 0.42));
  ctx.closePath(); ctx.fill();
  // hareketli parçacıklar
  for (let i = 0; i < dots; i++) {
    const s = mod(t * speed + i / dots, 1);
    const [px, py] = pt(s);
    const fade = Math.min(1, s * 7, (1 - s) * 7);
    D.glowDot(ctx, px, py, size, color, 12, fade);
  }
  ctx.restore();
}

/** Akışkan çizgi: noktalardan geçen polyline üzerinde hareket. */
export function flowPath(ctx, pts, o = {}) {
  const { color = COL.cyan, t = 0, speed = 0.28, dots = 4, lw = 2, alpha = 1, dash = [5, 7], size = 3.2 } = o;
  if (alpha <= 0.001 || pts.length < 2) return;
  // toplam uzunluk
  const segs = []; let total = 0;
  for (let i = 1; i < pts.length; i++) {
    const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    segs.push({ a: pts[i - 1], b: pts[i], l, s0: total }); total += l;
  }
  const at = (s) => {
    const d = clamp(s, 0, 1) * total;
    for (const sg of segs) if (d <= sg.s0 + sg.l) { const f = (d - sg.s0) / (sg.l || 1); return [lerp(sg.a[0], sg.b[0], f), lerp(sg.a[1], sg.b[1], f)]; }
    return pts[pts.length - 1];
  };
  ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = withAlpha(color, 0.36); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (dash) ctx.setLineDash(dash);
  ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke();
  ctx.setLineDash([]);
  for (let i = 0; i < dots; i++) {
    const s = mod(t * speed + i / dots, 1);
    const [px, py] = at(s);
    D.glowDot(ctx, px, py, size, color, 12, Math.min(1, s * 8, (1 - s) * 8));
  }
  ctx.restore();
}

/** Frekans ekseni/mW ızgarası: dBin=[min,max], freqLabels=[sol, orta, sağ]. */
export function spectrumAxes(ctx, x, y, w, h, o = {}) {
  const { minDb = -100, maxDb = 0, dbStep = 20, color = COL.cyan, fLabels = null, alpha = 1, yLabel = 'dB', centerLine = true } = o;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  // yatay dB çizgileri
  const steps = Math.round((maxDb - minDb) / dbStep);
  ctx.font = '500 10.5px "JetBrains Mono Variable", monospace';
  for (let i = 0; i <= steps; i++) {
    const db = minDb + i * dbStep;
    const yy = y + h - ((db - minDb) / (maxDb - minDb)) * h;
    ctx.strokeStyle = i === 0 ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.055)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke();
    text(ctx, `${db}`, x - 8, yy + 3.5, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.46)', align: 'right' });
  }
  // dikey çizgiler
  for (let i = 1; i < 8; i++) {
    const xx = x + (w * i) / 8;
    ctx.strokeStyle = 'rgba(255,255,255,0.045)';
    ctx.beginPath(); ctx.moveTo(xx, y); ctx.lineTo(xx, y + h); ctx.stroke();
  }
  if (centerLine) {
    ctx.strokeStyle = withAlpha(color, 0.22); ctx.setLineDash([3, 5]);
    ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 1.2;
  ctx.strokeRect(x, y, w, h);
  if (fLabels) {
    const cols = fLabels.length;
    fLabels.forEach((l, i) => {
      const xx = cols === 1 ? x + w / 2 : x + (w * i) / (cols - 1);
      text(ctx, l, xx, y + h + 18, { size: 10.8, family: 'mono', color: 'rgba(206,222,244,0.56)', align: i === 0 ? 'left' : i === cols - 1 ? 'right' : 'center' });
    });
  }
  if (yLabel) text(ctx, yLabel, x + w + 8, y + 4, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.5)' });
  ctx.restore();
}

/** dB spektrum eğrisi + dolgu. bins: Float64Array (merkezli veya sıralı). */
export function spectrumPlot(ctx, x, y, w, h, bins, o = {}) {
  const { minDb = -100, maxDb = 0, color = COL.cyan, lw = 2.4, glow = 10, alpha = 1, fill = true, fillAlpha = 0.22, baseline = true, step = 1 } = o;
  if (alpha <= 0.001 || !bins || !bins.length) return;
  const n = bins.length;
  const px = (i) => x + (i / Math.max(1, n - 1)) * w;
  const py = (db) => y + h - clamp((db - minDb) / (maxDb - minDb), -0.05, 1.03) * h;
  ctx.save(); ctx.globalAlpha *= alpha;
  if (fill) {
    ctx.beginPath(); ctx.moveTo(px(0), y + h);
    for (let i = 0; i < n; i += step) ctx.lineTo(px(i), py(bins[i]));
    ctx.lineTo(px(n - 1), y + h); ctx.closePath();
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, withAlpha(color, fillAlpha));
    g.addColorStop(1, withAlpha(color, 0.02));
    ctx.fillStyle = g; ctx.fill();
  }
  ctx.beginPath();
  for (let i = 0; i < n; i += step) { const xx = px(i), yy = py(bins[i]); if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
  ctx.stroke();
  ctx.restore();
}

/** Eşik veya seviye çizgisi. */
export function hLine(ctx, x, y, w, h, db, o = {}) {
  const { minDb = -100, maxDb = 0, color = COL.amber, label = null, dash = [6, 6], alpha = 1, lw = 1.5, labelSide = 'right' } = o;
  const yy = y + h - ((clamp(db, minDb, maxDb) - minDb) / (maxDb - minDb)) * h;
  line(ctx, x, yy, x + w, yy, { color, lw, dash, alpha });
  if (label) {
    const lx = labelSide === 'right' ? x + w - 6 : x + 6;
    text(ctx, label, lx, yy - 7, { size: 10.5, family: 'mono', weight: 600, color, align: labelSide === 'right' ? 'right' : 'left', alpha });
  }
  return yy;
}

export function vLine(ctx, x, y, w, h, frac, o = {}) {
  const { color = COL.amber, label = null, dash = [4, 5], alpha = 1, lw = 1.4, labelDy = -8 } = o;
  const xx = x + clamp(frac, 0, 1) * w;
  line(ctx, xx, y, xx, y + h, { color, lw, dash, alpha });
  if (label) text(ctx, label, xx + 6, y + 14 + (labelDy < 0 ? 0 : labelDy), { size: 10, family: 'mono', weight: 600, color, alpha, maxWidth: 120 });
  return xx;
}

// --- Waterfall --------------------------------------------------------------
const WF_LUT = (() => {
  const stops = [
    [0.0, [4, 8, 20]], [0.16, [10, 32, 78]], [0.34, [14, 86, 140]], [0.52, [30, 150, 204]],
    [0.68, [76, 201, 240]], [0.83, [180, 140, 255]], [0.94, [251, 191, 36]], [1.0, [255, 252, 240]],
  ];
  const lut = new Uint8ClampedArray(256 * 3);
  for (let i = 0; i < 256; i++) {
    const t = i / 255;
    let k = 0; while (k < stops.length - 2 && t > stops[k + 1][0]) k++;
    const [t0, c0] = stops[k], [t1, c1] = stops[k + 1];
    const f = clamp((t - t0) / (t1 - t0), 0, 1);
    lut[i * 3] = lerp(c0[0], c1[0], f); lut[i * 3 + 1] = lerp(c0[1], c1[1], f); lut[i * 3 + 2] = lerp(c0[2], c1[2], f);
  }
  return lut;
})();
let wfCanvas = null, wfCtx = null;
/** rows: üstten alta dB satırları (her biri eşit uzunlukta Float64Array). */
export function drawWaterfall(ctx, x, y, w, h, rows, o = {}) {
  const { minDb = -95, maxDb = -28, alpha = 1, border = 'rgba(255,255,255,0.12)', smooth = true, newestAt = 'top' } = o;
  if (alpha <= 0.001 || !rows || !rows.length) return;
  const nRows = rows.length, nBins = rows[0].length;
  if (!wfCanvas) { wfCanvas = document.createElement('canvas'); wfCtx = wfCanvas.getContext('2d'); }
  if (wfCanvas.width !== nBins || wfCanvas.height !== nRows) { wfCanvas.width = nBins; wfCanvas.height = nRows; }
  const img = wfCtx.createImageData(nBins, nRows);
  const data = img.data;
  for (let r = 0; r < nRows; r++) {
    const row = rows[newestAt === 'top' ? r : nRows - 1 - r];
    for (let c = 0; c < nBins; c++) {
      const v = clamp((row[c] - minDb) / (maxDb - minDb), 0, 1);
      const li = Math.round(v * 255) * 3;
      const o4 = (r * nBins + c) * 4;
      data[o4] = WF_LUT[li]; data[o4 + 1] = WF_LUT[li + 1]; data[o4 + 2] = WF_LUT[li + 2]; data[o4 + 3] = 255;
    }
  }
  wfCtx.putImageData(img, 0, 0);
  ctx.save(); ctx.globalAlpha *= alpha;
  ctx.imageSmoothingEnabled = smooth;
  ctx.drawImage(wfCanvas, 0, 0, nBins, nRows, x, y, w, h);
  ctx.imageSmoothingEnabled = true;
  if (border) { ctx.strokeStyle = border; ctx.lineWidth = 1.2; ctx.strokeRect(x, y, w, h); }
  ctx.restore();
}

/**
 * Geçmiş satırları gerçek FFT ile üretir: makeFrame(time, N) → N karma örnek.
 * rows[0] en yeni (t), rows[nRows−1] en eski (t − (nRows−1)·dt).
 */
export function waterfallRows(t, o = {}) {
  const { nBins = 128, nRows = 36, dt = 0.05, window = 'hann', minDb = -95, maxDb = -25, makeFrame } = o;
  const rows = [];
  for (let r = 0; r < nRows; r++) {
    const iq = makeFrame(Math.max(0, t - r * dt), nBins);
    rows.push(DSP.spectrumDb(iq, { fftSize: nBins, window }));
  }
  return rows;
}

// --- Zaman ekseni / osiloskop -------------------------------------------------
/** fn(u) → [-1,1] (u∈[0,1]); kutu içinde osiloskop izi. */
export function tracePlot(ctx, x, y, w, h, fn, o = {}) {
  const { color = COL.cyan, lw = 2.4, glow = 8, alpha = 1, samples = 240, fill = true, fillAlpha = 0.14, axes = true, zeroLine = true, min = -1, max = 1 } = o;
  if (alpha <= 0.001) return;
  const py = (v) => y + h - ((clamp(v, min, max) - min) / (max - min)) * h;
  ctx.save(); ctx.globalAlpha *= alpha;
  if (axes) {
    ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 1;
    for (let i = 1; i < 5; i++) { const xx = x + (w * i) / 5; ctx.beginPath(); ctx.moveTo(xx, y); ctx.lineTo(xx, y + h); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2); ctx.stroke();
  }
  if (zeroLine) line(ctx, x, py(0), x + w, py(0), { color: 'rgba(255,255,255,0.16)', lw: 1 });
  if (fill) {
    ctx.beginPath(); ctx.moveTo(x, py(0));
    for (let i = 0; i <= samples; i++) { const u = i / samples; ctx.lineTo(x + w * u, py(fn(u))); }
    ctx.lineTo(x + w, py(0)); ctx.closePath();
    ctx.fillStyle = withAlpha(color, fillAlpha); ctx.fill();
  }
  ctx.beginPath();
  for (let i = 0; i <= samples; i++) { const u = i / samples; const xx = x + w * u, yy = py(fn(u)); if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
  ctx.stroke();
  ctx.restore();
}

/** I/Q düzlemi paneli çizer, koordinat dönüştürücülerini döndürür. */
export function iqPlane(ctx, x, y, size, o = {}) {
  const { span = 1.5, color = COL.cyan, label = true, grid = true, alpha = 1 } = o;
  frame(ctx, x, y, size, size, { fill: 'rgba(3,7,14,0.68)', stroke: 'rgba(255,255,255,0.09)', r: 14, corners: null, alpha });
  const cx = x + size / 2, cy = y + size / 2, sc = (size / 2 - 14) / span;
  ctx.save(); ctx.globalAlpha *= alpha;
  if (grid) {
    ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 1;
    for (let i = -3; i <= 3; i++) {
      if (!i) continue;
      const g = cx + (i * size) / 8; ctx.beginPath(); ctx.moveTo(g, y + 10); ctx.lineTo(g, y + size - 10); ctx.stroke();
      const g2 = cy + (i * size) / 8; ctx.beginPath(); ctx.moveTo(x + 10, g2); ctx.lineTo(x + size - 10, g2); ctx.stroke();
    }
  }
  line(ctx, x + 12, cy, x + size - 12, cy, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  line(ctx, cx, y + 12, cx, y + size - 12, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  if (label) {
    text(ctx, 'I', x + size - 18, cy + 17, { size: 12, family: 'mono', weight: 700, color: withAlpha(color, 0.7), align: 'right' });
    text(ctx, 'Q', cx + 10, y + 22, { size: 12, family: 'mono', weight: 700, color: withAlpha(COL.violet, 0.85) });
    // birim çember
    circle(ctx, cx, cy, sc, { stroke: 'rgba(255,255,255,0.08)', lw: 1, dash: [3, 5] });
  }
  ctx.restore();
  return { x, y, size, cx, cy, sc, mx: (v) => cx + v * sc, my: (v) => cy - v * sc };
}

/** Karma nokta bulutu (constellation). pts: [{re,im}] veya [[i,q],...]. */
export function drawConstellationPoints(ctx, plane, pts, o = {}) {
  const { color = COL.cyan, radius = 2.2, alpha = 0.8, errColor = COL.coral, decisionFn = null, glow = false } = o;
  ctx.save();
  for (const p of pts) {
    const re = Array.isArray(p) ? p[0] : p.re, im = Array.isArray(p) ? p[1] : p.im;
    const bad = decisionFn ? decisionFn(re, im) : false;
    const sx = plane.mx(re), sy = plane.my(im);
    if (sx < plane.x + 4 || sx > plane.x + plane.size - 4 || sy < plane.y + 4 || sy > plane.y + plane.size - 4) continue;
    ctx.globalAlpha = bad ? Math.min(1, alpha + 0.15) : alpha;
    ctx.fillStyle = bad ? errColor : color;
    if (glow) { ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 8; }
    ctx.beginPath(); ctx.arc(sx, sy, bad ? radius + 0.8 : radius, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

/** Bit kutuları: bits dizisi 0/1. */
export function drawBits(ctx, bits, x, y, o = {}) {
  const { cell = 26, height = 30, color = COL.cyan, onColor = null, alpha = 1, label = null, highlight = -1, bitLabels = true } = o;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  if (label) text(ctx, label, x, y - 9, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.56)', ls: 0.8 });
  bits.forEach((b, i) => {
    const bx = x + i * cell;
    const isH = i === highlight;
    roundRect(ctx, bx + 1.5, y, cell - 3, height, 5);
    ctx.fillStyle = b ? withAlpha(onColor || color, isH ? 0.9 : 0.32) : 'rgba(255,255,255,0.045)';
    ctx.fill();
    ctx.strokeStyle = isH ? '#fff' : withAlpha(color, b ? 0.5 : 0.16); ctx.lineWidth = isH ? 1.8 : 1; ctx.stroke();
    if (bitLabels) text(ctx, String(b), bx + cell / 2, y + height / 2 + 5, {
      size: Math.min(14, cell * 0.52), family: 'mono', weight: 700, color: b ? '#f8fbff' : 'rgba(206,222,244,0.5)', align: 'center',
    });
  });
  ctx.restore();
}

/** Fotoğraf paneli + kısa Commons atfı. */
export function photoPanel(ctx, rel, x, y, w, h, o = {}) {
  const { accent = COL.cyan, t = 0, badge = null, caption = null, credit = 'Foto: Wikimedia Commons', alpha = 1, alignY = 0.3, tint = 0.16, r = 14, kenBurns = 0.035 } = o;
  D.photoCard(ctx, rel, x, y, w, h, { accent, t, badge, caption, credit, alpha, alignY, tint, r, kenBurns });
}

/** Küçük okuma kutusu (etiket + değer). */
export function readout(ctx, x, y, w, h, label, value, o = {}) {
  const { color = COL.cyan, alpha = 1, big = false, align = 'left' } = o;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  roundRect(ctx, x, y, w, h, 11);
  ctx.fillStyle = 'rgba(8,13,25,0.72)'; ctx.fill();
  ctx.strokeStyle = withAlpha(color, 0.22); ctx.lineWidth = 1; ctx.stroke();
  const tx = align === 'center' ? x + w / 2 : x + 12;
  text(ctx, label, tx, y + (big ? 20 : 17), { size: 9.8, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.5)', align, ls: 0.7 });
  text(ctx, value, tx, y + (big ? 44 : 37), { size: big ? 20 : 15.5, family: 'mono', weight: 700, color: '#f4f8fd', align, maxWidth: w - 18 });
  ctx.restore();
}

/** Yatay ilerleme çubuğu. */
export function meter(ctx, x, y, w, h, frac, o = {}) {
  const { color = COL.cyan, bg = 'rgba(255,255,255,0.08)', alpha = 1, label = null, value = null } = o;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  roundRect(ctx, x, y, w, h, h / 2); ctx.fillStyle = bg; ctx.fill();
  const fw = Math.max(h, w * clamp(frac, 0, 1));
  roundRect(ctx, x, y, fw, h, h / 2); ctx.fillStyle = color; ctx.fill();
  if (label) text(ctx, label, x, y - 8, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.6)' });
  if (value) text(ctx, value, x + w, y - 8, { size: 11, family: 'mono', weight: 700, color, align: 'right' });
  ctx.restore();
}

/** Halka/gösterge (açısal). */
export function ring(ctx, cx, cy, r, frac, o = {}) {
  const { color = COL.cyan, lw = 8, bg = 'rgba(255,255,255,0.08)', alpha = 1, start = -Math.PI / 2 } = o;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.lineCap = 'round';
  ctx.strokeStyle = bg; ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.stroke();
  ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.shadowColor = color; ctx.shadowBlur = 12;
  ctx.beginPath(); ctx.arc(cx, cy, r, start, start + TAU * clamp(frac, 0, 1)); ctx.stroke();
  ctx.restore();
}

/** Yasal uyarı şeridi. */
export function legalStrip(ctx, x, y, w, msg = 'Yalnızca açık ve yasal yayınlar · dinleme ve eğitim amaçlı') {
  const bw = Math.min(w, D.measureText(ctx, msg, { size: 10.5, family: 'mono', weight: 600 }) + 46);
  roundRect(ctx, x, y, bw, 24, 12); ctx.fillStyle = 'rgba(94,230,168,0.09)'; ctx.fill();
  ctx.strokeStyle = 'rgba(94,230,168,0.3)'; ctx.lineWidth = 1; ctx.stroke();
  circle(ctx, x + 14, y + 12, 3.2, { fill: COL.green });
  text(ctx, msg, x + 24, y + 16, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(170,242,210,0.9)' });
}

/** Sayaç/ölçüm değeri: büyük sayı + birim. */
export function bigStat(ctx, x, y, label, value, unit = '', o = {}) {
  const { color = COL.cyan, align = 'left', alpha = 1, size = 30 } = o;
  if (alpha <= 0.001) return;
  text(ctx, label, x, y, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.52)', align, ls: 0.9, alpha });
  const wv = text(ctx, value, x, y + size + 2, { size, family: 'display', weight: 600, color, align, alpha, ls: -0.5 });
  if (unit) {
    const ux = align === 'right' ? x - wv - 6 : x + wv + 6;
    text(ctx, unit, ux, y + size, { size: 12.5, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.55)', align: align === 'right' ? 'right' : 'left', alpha });
  }
}

/** Basit kıvılcım çizgisi (fonksiyon grafiği, normalize). */
export function miniCurve(ctx, x, y, w, h, fn, o = {}) {
  const { color = COL.cyan, lw = 2, alpha = 1, samples = 80, fill = true } = o;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  if (fill) {
    ctx.beginPath(); ctx.moveTo(x, y + h);
    for (let i = 0; i <= samples; i++) { const u = i / samples; ctx.lineTo(x + w * u, y + h - clamp(fn(u), 0, 1) * h); }
    ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fillStyle = withAlpha(color, 0.14); ctx.fill();
  }
  ctx.beginPath();
  for (let i = 0; i <= samples; i++) { const u = i / samples; const xx = x + w * u, yy = y + h - clamp(fn(u), 0, 1) * h; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.restore();
}
