// ---------------------------------------------------------------------------
// scene.js — DSP sahneleri için ortak çizim yardımcıları (gerçek veriyle çalışır)
// ---------------------------------------------------------------------------
import * as D from './draw.js';
import { TAU, clamp, lerp, withAlpha, mod } from './draw.js';

export const COL = {
  accent: '#3fe0c5', accent2: '#7cc4ff', amber: '#ffc266', red: '#ff7a6b',
  violet: '#a78bfa', green: '#6ee7a8', pink: '#f472b6', gray: '#8fa3bd', white: '#f4f8fe',
};

/** Panel + mono başlık */
export function panelTitle(ctx, x, y, w, h, title, color = COL.accent, o = {}) {
  D.panel(ctx, x, y, w, h, { fill: 'rgba(7,13,25,0.76)', stroke: 'rgba(255,255,255,0.10)', r: 18, ...o });
  if (title) D.text(ctx, title, x + 18, y + 25, { size: 11.5, family: 'mono', weight: 600, color, ls: 1.2 });
}

/** Izgara + eksen çizimi */
export function gridBox(ctx, x, y, w, h, o = {}) {
  const { xLabel = '', yLabel = '', xTicks = [], yTicks = [], zero = null, nx = 8, ny = 4, color = 'rgba(255,255,255,0.065)' } = o;
  ctx.save();
  ctx.strokeStyle = color; ctx.lineWidth = 1;
  for (let i = 1; i < nx; i++) { const xx = x + (w * i) / nx; ctx.beginPath(); ctx.moveTo(xx, y); ctx.lineTo(xx, y + h); ctx.stroke(); }
  for (let j = 1; j < ny; j++) { const yy = y + (h * j) / ny; ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke(); }
  ctx.restore();
  D.line(ctx, x, y, x, y + h, { color: 'rgba(255,255,255,0.28)', lw: 1.2 });
  D.line(ctx, x, y + h, x + w, y + h, { color: 'rgba(255,255,255,0.28)', lw: 1.2 });
  if (zero !== null) D.line(ctx, x, y + h * (1 - zero), x + w, y + h * (1 - zero), { color: 'rgba(255,255,255,0.18)', lw: 1.1 });
  for (const tk of xTicks) {
    const tx = x + w * tk.p;
    D.line(ctx, tx, y + h, tx, y + h + 5, { color: 'rgba(255,255,255,0.3)', lw: 1.1 });
    D.text(ctx, tk.l, tx, y + h + 20, { size: 11.5, family: 'mono', color: 'rgba(206,224,246,0.62)', align: tk.align || 'center' });
  }
  for (const tk of yTicks) {
    const ty = y + h * (1 - tk.p);
    D.line(ctx, x - 5, ty, x, ty, { color: 'rgba(255,255,255,0.3)', lw: 1.1 });
    D.text(ctx, tk.l, x - 9, ty + 1, { size: 11.5, family: 'mono', color: 'rgba(206,224,246,0.62)', align: 'right', baseline: 'middle' });
  }
  if (xLabel) D.text(ctx, xLabel, x + w, y + h + 38, { size: 11.5, family: 'mono', color: 'rgba(206,224,246,0.55)', align: 'right' });
  if (yLabel) D.text(ctx, yLabel, x + 4, y - 9, { size: 11.5, family: 'mono', color: 'rgba(206,224,246,0.55)' });
}

/** Fonksiyon eğrisi: fn(u) değeri [vMin,vMax] aralığından box'a eşlenir */
export function curve(ctx, x, y, w, h, fn, o = {}) {
  const { color = COL.accent, lw = 2.4, vMin = -1, vMax = 1, samples = 260, dash = null, alpha = 1, from = 0, to = 1, glow = 0, fillDown = null } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.beginPath();
  const n = Math.max(2, samples);
  for (let i = 0; i <= n; i++) {
    const u = lerp(from, to, i / n);
    const v = clamp(fn(u), vMin - (vMax - vMin) * 2, vMax + (vMax - vMin) * 2);
    const px = x + w * u, py = y + h * (1 - (v - vMin) / (vMax - vMin));
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
  if (dash) ctx.setLineDash(dash);
  ctx.stroke();
  ctx.restore();
  if (fillDown !== null) { void fillDown; }
}

/** Ayrık zaman sap (stem) grafiği */
export function stemPlot(ctx, x, y, w, h, values, o = {}) {
  const { color = COL.amber, yMin = -1, yMax = 1, lw = 2, r = 4, alpha = 1, highlight = -1, highlightColor = COL.accent, zeroLine = true } = o;
  const n = values.length;
  const zeroY = y + h * (1 - (0 - yMin) / (yMax - yMin));
  const py = (v) => y + h * (1 - (v - yMin) / (yMax - yMin));
  ctx.save();
  ctx.globalAlpha *= alpha;
  if (zeroLine) D.line(ctx, x, zeroY, x + w, zeroY, { color: 'rgba(255,255,255,0.2)', lw: 1.1 });
  values.forEach((v, i) => {
    const px = x + (w * (i + 0.5)) / n;
    const yy = py(v);
    const col = i === highlight ? highlightColor : color;
    D.line(ctx, px, zeroY, px, yy, { color: col, lw, alpha: 0.85 });
    D.circle(ctx, px, yy, i === highlight ? r + 1.5 : r, { fill: i === highlight ? highlightColor : '#08111f', stroke: col, lw: 1.8 });
  });
  ctx.restore();
  return { zeroY, py };
}

/** Gerçek FFT genliğinden çubuk/eğri spektrum (dB veya lineer) */
export function spectrumPlot(ctx, x, y, w, h, mags, o = {}) {
  const { db = true, minDb = -80, color = COL.accent, accent = COL.amber, asLine = false, lw = 2, showGrid = true, alpha = 1, peakColor = COL.amber } = o;
  const n = mags.length;
  const maxMag = Math.max(...mags, 1e-9);
  const val = (m) => {
    if (!db) return clamp(m / maxMag, 0, 1);
    const d = 20 * Math.log10(Math.max(m, 1e-9));
    return clamp((d - minDb) / (0 - minDb), 0, 1);
  };
  ctx.save();
  ctx.globalAlpha *= alpha;
  if (showGrid) {
    ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
    for (let i = 1; i < 4; i++) { const yy = y + (h * i) / 4; ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke(); }
  }
  if (asLine) {
    ctx.beginPath();
    for (let k = 0; k < n; k++) {
      const px = x + (w * k) / (n - 1), py = y + h - val(mags[k]) * h;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.shadowColor = color; ctx.shadowBlur = 8; ctx.stroke();
  } else {
    const bw = w / n;
    for (let k = 0; k < n; k++) {
      const v = val(mags[k]);
      const bh = Math.max(1.5, v * h);
      const hue = k / n;
      ctx.fillStyle = withAlpha(hue < 0.5 ? color : D.mix(color, COL.accent2, (hue - 0.5) * 2), 0.35 + 0.62 * v);
      ctx.fillRect(x + k * bw, y + h - bh, Math.max(1.4, bw - 1.2), bh);
    }
  }
  // tepe işaretleri
  let pk = 1;
  for (let k = 2; k < n - 1; k++) if (mags[k] > mags[k - 1] && mags[k] > mags[k + 1] && mags[k] > mags[pk]) pk = k;
  if (mags[pk] > 0.04 * maxMag) {
    const px = x + (w * pk) / (n - 1), py = y + h - val(mags[pk]) * h;
    D.circle(ctx, px, py - 7, 3.6, { fill: peakColor });
    void accent;
  }
  ctx.restore();
  return { val, peak: pk };
}

/** z-düzleminde kutup/sıfır gösterimi */
export function zplane(ctx, cx, cy, R, poles, zeros, o = {}) {
  const { t = 0, sweep = true, accent = COL.accent, accent2 = COL.accent2, labels = true, stabilityFill = true } = o;
  // birim çember içi hafif dolgu
  if (stabilityFill) {
    ctx.save();
    const g = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R);
    g.addColorStop(0, withAlpha(accent2, 0.07)); g.addColorStop(1, withAlpha(accent2, 0.015));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fill();
    ctx.restore();
  }
  // eksenler & halkalar
  D.line(ctx, cx - R * 1.18, cy, cx + R * 1.18, cy, { color: 'rgba(205,225,255,0.2)', lw: 1.2 });
  D.line(ctx, cx, cy - R * 1.18, cx, cy + R * 1.18, { color: 'rgba(205,225,255,0.2)', lw: 1.2 });
  ctx.save();
  ctx.strokeStyle = 'rgba(160,195,240,0.1)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.arc(cx, cy, R * 0.5, 0, TAU); ctx.stroke();
  ctx.restore();
  D.circle(ctx, cx, cy, R, { stroke: withAlpha(accent2, 0.55), lw: 1.6, dash: [4, 6] });
  // açı işaretleri
  for (let k = 0; k < 24; k++) {
    const a = (k / 24) * TAU;
    D.line(ctx, cx + Math.cos(a) * (R - 6), cy + Math.sin(a) * (R - 6), cx + Math.cos(a) * R, cy + Math.sin(a) * R, { color: withAlpha(accent2, 0.35), lw: 1.2 });
  }
  // kutup-sıfır listeleri gerçek/karmaşık olabilir {re, im}
  const toXY = (p) => [cx + p.re * R, cy - (p.im || 0) * R];
  zeros.forEach((z) => {
    const [zx, zy] = toXY(z);
    D.circle(ctx, zx, zy, 8.5, { fill: '#081120', stroke: accent2, lw: 2.6 });
    D.circle(ctx, zx, zy, 14, { stroke: withAlpha(accent2, 0.28), lw: 1.2 });
  });
  poles.forEach((p) => {
    const [px, py] = toXY(p);
    ctx.save(); ctx.translate(px, py); ctx.rotate(Math.PI / 4);
    ctx.fillStyle = p.unstable ? COL.red : COL.amber; ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 14;
    ctx.fillRect(-7, -7, 14, 14); ctx.restore();
    D.circle(ctx, px, py, 14, { stroke: withAlpha(p.unstable ? COL.red : COL.amber, 0.34), lw: 1.2 });
  });
  // taranan nokta
  if (sweep) {
    const a = -t * 0.5;
    const sx = cx + Math.cos(a) * R, sy = cy + Math.sin(a) * R;
    D.line(ctx, cx, cy, sx, sy, { color: 'rgba(255,255,255,0.3)', lw: 1.3, dash: [5, 5] });
    D.glowDot(ctx, sx, sy, 4.4, '#ffffff', 16, 1);
  }
  D.glowDot(ctx, cx, cy, 2.8, accent, 10, 0.85);
  if (labels) {
    D.text(ctx, 'Re', cx + R * 1.18 + 8, cy + 4, { size: 11.5, family: 'mono', color: 'rgba(210,226,248,0.55)' });
    D.text(ctx, 'Im', cx + 8, cy - R * 1.18 - 6, { size: 11.5, family: 'mono', color: 'rgba(210,226,248,0.55)' });
    D.text(ctx, '|z|=1', cx - R * 0.78, cy + R * 0.78, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(accent2, 0.85) });
  }
}

/** Blok diyagramı + akan veri noktaları */
export function blockFlow(ctx, x, y, w, h, items, t, o = {}) {
  const { accent = COL.accent, accent2 = COL.accent2, gap = 34, speed = 0.28, yLabelDy = 0 } = o;
  const n = items.length;
  const totalGap = gap * (n - 1);
  const bw = (w - totalGap) / n;
  const centers = [];
  items.forEach((it, i) => {
    const bx = x + i * (bw + gap);
    const col = it.color || (i % 2 === 0 ? accent : accent2);
    const active = typeof it.active === 'function' ? it.active(t) : true;
    D.panel(ctx, bx, y, bw, h, { fill: active ? 'rgba(8,16,30,0.9)' : 'rgba(8,14,26,0.55)', stroke: withAlpha(col, active ? 0.5 : 0.2), r: 14 });
    D.roundRect(ctx, bx + 12, y + 13, 4, 18, 2); ctx.fillStyle = col; ctx.fill();
    D.text(ctx, it.title, bx + 22, y + 28, { size: it.big ? 16 : 14.5, family: 'display', weight: 600, color: '#f4f8fe' });
    if (it.sub) D.text(ctx, it.sub, bx + 14, y + 52, { size: 11.5, family: 'mono', color: 'rgba(204,222,246,0.6)' });
    if (it.note) D.text(ctx, it.note, bx + 14, y + h - 14, { size: 11, family: 'mono', color: withAlpha(col, 0.9) });
    centers.push({ x: bx + bw / 2, y: y + h / 2, bx, bw, col });
    if (i < n - 1) {
      const ax0 = bx + bw + 3, ax1 = bx + bw + gap - 3, ay = y + h / 2;
      D.line(ctx, ax0, ay, ax1, ay, { color: withAlpha(accent2, 0.5), lw: 1.8 });
      // ok başı
      ctx.save(); ctx.fillStyle = withAlpha(accent2, 0.8); ctx.beginPath();
      ctx.moveTo(ax1, ay); ctx.lineTo(ax1 - 7, ay - 4.5); ctx.lineTo(ax1 - 7, ay + 4.5); ctx.closePath(); ctx.fill(); ctx.restore();
      if (o.flow !== false) {
        for (let d = 0; d < 2; d++) {
          const s = mod(t * speed + i * 0.23 + d * 0.5, 1);
          D.glowDot(ctx, lerp(ax0, ax1, s), ay, 2.6, accent, 10, Math.min(1, s * 6, (1 - s) * 6));
        }
      }
    }
  });
  void yLabelDy;
  return centers;
}

/** Küçük dalga formu kutusu (oscilloscope gibi) */
export function miniScope(ctx, x, y, w, h, fn, o = {}) {
  const { color = COL.accent, lw = 2.2, label = null, vMin = -1, vMax = 1, grid = true, alpha = 1, glow = 6, phase = 0, samples = 180 } = o;
  D.panel(ctx, x, y, w, h, { fill: 'rgba(5,10,19,0.7)', stroke: 'rgba(255,255,255,0.09)', r: 12 });
  if (grid) gridBox(ctx, x + 10, y + 10, w - 20, h - 20, { nx: 8, ny: 4, zero: vMin < 0 && vMax > 0 ? (0 - vMin) / (vMax - vMin) : null });
  curve(ctx, x + 10, y + 10, w - 20, h - 20, (u) => fn(u + phase), { color, lw, vMin, vMax, glow, alpha, samples });
  if (label) D.tag(ctx, x + w - 10, y + 18, label, { color, bg: 'rgba(6,12,22,0.85)', border: withAlpha(color, 0.3), size: 10.5, align: 'right', upper: true });
}

/** Tarihsel fotoğraf + teknik overlay; eksikse zarif yer tutucu */
export function photo(ctx, rel, x, y, w, h, o = {}) {
  return D.photoCard(ctx, rel, x, y, w, h, { accent: COL.accent, r: 14, ...o });
}

export function glowTitle(ctx, txt, x, y, o = {}) {
  return D.text(ctx, txt, x, y, { size: 16, family: 'display', weight: 600, color: '#f4f8fe', ...o });
}

export const SINC = (x) => (Math.abs(x) < 1e-9 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x));
export const ease01 = (u, a, b) => clamp((u - a) / (b - a), 0, 1);
export function smooth01(u, a, b) { const v = ease01(u, a, b); return v * v * (3 - 2 * v); }
