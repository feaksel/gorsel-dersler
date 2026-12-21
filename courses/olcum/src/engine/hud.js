// ---------------------------------------------------------------------------
// hud.js — Sıfırdan Ölçüme'ye özgü enstrüman panelleri, HUD okumaları ve
// ölçüm çizim yardımcıları (1600×900 dünya)
// ---------------------------------------------------------------------------
import * as D from './draw.js';

const { TAU, clamp, lerp, withAlpha, text, roundRect, panel, tag, circle, line, glowDot, mod, rand, paragraph } = D;

export const C = {
  amber: '#ffd166',
  cyan: '#5ad7e8',
  green: '#6ee7a8',
  red: '#ff7a8a',
  violet: '#b39dff',
  white: '#f4f8fd',
  dim: 'rgba(214,230,248,0.62)',
  faint: 'rgba(200,220,244,0.38)',
};

// --- biçimlendirme ---------------------------------------------------------
export const num = (v, d = 2) => Number(v).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
export const signed = (v, d = 2) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d })}`;
export const db = (v, d = 1) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d })} dB`;
export const dbm = (v, d = 1) => `${v < 0 ? '−' : v > 0 ? '+' : ''}${Math.abs(v).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d })} dBm`;
export const dbmFromW = (w) => 10 * Math.log10(w * 1000);
export const wFromDbm = (p) => 10 ** ((p - 30) / 10);
export const fmtW = (w) => {
  if (w >= 1) return `${num(w, w >= 10 ? 1 : 2)} W`;
  if (w >= 1e-3) return `${num(w * 1e3, w * 1e3 >= 10 ? 1 : 2)} mW`;
  if (w >= 1e-6) return `${num(w * 1e6, 1)} µW`;
  return `${num(w * 1e9, 1)} nW`;
};

// --- karmaşık sayı & RF yardımcıları --------------------------------------
export const cAdd = (a, b) => [a[0] + b[0], a[1] + b[1]];
export const cSub = (a, b) => [a[0] - b[0], a[1] - b[1]];
export const cMul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
export const cDiv = (a, b) => {
  const den = b[0] * b[0] + b[1] * b[1] || 1e-12;
  return [(a[0] * b[0] + a[1] * b[1]) / den, (a[1] * b[0] - a[0] * b[1]) / den];
};
export const cAbs = (a) => Math.hypot(a[0], a[1]);
export const gammaOf = (z, z0 = 50) => cDiv(cSub(z, [z0, 0]), cAdd(z, [z0, 0]));
export const vswrOf = (g) => (1 + cAbs(g)) / Math.max(1e-6, 1 - cAbs(g));
export const rlOf = (g) => -20 * Math.log10(Math.max(1e-9, cAbs(g)));

// --- temel HUD yardımcıları ------------------------------------------------
export function cornerTicks(ctx, x, y, w, h, color = C.amber, alpha = 0.5, len = 12) {
  ctx.save();
  ctx.strokeStyle = withAlpha(color, alpha);
  ctx.lineWidth = 1.6; ctx.lineCap = 'round';
  [[x, y + len, x, y, x + len, y], [x + w - len, y, x + w, y, x + w, y + len], [x + w, y + h - len, x + w, y + h, x + w - len, y + h], [x + len, y + h, x, y + h, x, y + h - len]].forEach(([a, b, c, d, e, f]) => {
    ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.lineTo(e, f); ctx.stroke();
  });
  ctx.restore();
}

/** Enstrüman ekranı: çerçeve + üst HUD şeridi + iç ızgara. İç dikdörtgeni döndürür. */
export function screen(ctx, x, y, w, h, o = {}) {
  const {
    label = '', sub = '', color = C.cyan, bar = 28, r = 14, pad = 10,
    fillTop = '#061424', fillBot = '#030a13', cols = 10, rows = 8, grid = true,
    gridColor = 'rgba(120,190,220,0.13)', shadow = true,
  } = o;
  panel(ctx, x, y, w, h, { r, fill: 'rgba(8,13,24,0.93)', stroke: 'rgba(255,255,255,0.14)', lw: 1.4, shadow });
  // üst şerit
  ctx.save();
  roundRect(ctx, x + 1, y + 1, w - 2, bar, r);
  ctx.fillStyle = 'rgba(12,20,34,0.94)'; ctx.fill();
  ctx.restore();
  line(ctx, x + 10, y + bar, x + w - 10, y + bar, { color: 'rgba(255,255,255,0.09)', lw: 1 });
  if (label) text(ctx, label, x + 14, y + bar - 9, { size: 10.5, family: 'mono', weight: 700, color, ls: 1.1 });
  if (sub) text(ctx, sub, x + w - 14, y + bar - 9, { size: 9.6, family: 'mono', weight: 500, color: 'rgba(212,230,248,0.62)', align: 'right' });
  // ekran içi
  const ix = x + pad, iy = y + bar + 9, iw = w - pad * 2, ih = h - bar - 9 - pad;
  ctx.save();
  roundRect(ctx, ix, iy, iw, ih, 7); ctx.clip();
  const g = ctx.createLinearGradient(0, iy, 0, iy + ih);
  g.addColorStop(0, fillTop); g.addColorStop(1, fillBot);
  ctx.fillStyle = g; ctx.fillRect(ix, iy, iw, ih);
  if (grid) {
    ctx.strokeStyle = gridColor; ctx.lineWidth = 1;
    for (let i = 1; i < cols; i++) { const gx = ix + (iw * i) / cols; ctx.beginPath(); ctx.moveTo(gx, iy); ctx.lineTo(gx, iy + ih); ctx.stroke(); }
    for (let j = 1; j < rows; j++) { const gy = iy + (ih * j) / rows; ctx.beginPath(); ctx.moveTo(ix, gy); ctx.lineTo(ix + iw, gy); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(120,190,220,0.22)'; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(ix + iw / 2, iy); ctx.lineTo(ix + iw / 2, iy + ih); ctx.moveTo(ix, iy + ih / 2); ctx.lineTo(ix + iw, iy + ih / 2); ctx.stroke();
    // kenar çentikleri
    ctx.strokeStyle = 'rgba(160,210,235,0.24)';
    for (let i = 1; i < cols; i++) { const gx = ix + (iw * i) / cols; ctx.beginPath(); ctx.moveTo(gx, iy); ctx.lineTo(gx, iy + 5); ctx.moveTo(gx, iy + ih - 5); ctx.lineTo(gx, iy + ih); ctx.stroke(); }
    for (let j = 1; j < rows; j++) { const gy = iy + (ih * j) / rows; ctx.beginPath(); ctx.moveTo(ix, gy); ctx.lineTo(ix + 5, gy); ctx.moveTo(ix + iw - 5, gy); ctx.lineTo(ix + iw, gy); ctx.stroke(); }
  }
  ctx.restore();
  roundRect(ctx, ix, iy, iw, ih, 7);
  ctx.strokeStyle = withAlpha(color, 0.2); ctx.lineWidth = 1; ctx.stroke();
  return { x: ix, y: iy, w: iw, h: ih };
}

/** Ekran içine kırpılmış iz çizer. fn(u) → [-1,1]. amp = yarı genlik. */
export function trace(ctx, r, fn, o = {}) {
  const { color = C.amber, lw = 2.6, amp = r.h * 0.38, alpha = 1, glow = 14, dash = null, lw2 = null, fill = false, samples = 260, yShift = 0 } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  roundRect(ctx, r.x, r.y, r.w, r.h, 7); ctx.clip();
  const cy = r.y + r.h / 2 + yShift;
  ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
  if (dash) ctx.setLineDash(dash);
  ctx.beginPath();
  const n = samples;
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const v = clamp(fn(u), -1.25, 1.25);
    const px = r.x + u * r.w;
    const py = cy - v * amp;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  if (fill) { ctx.lineTo(r.x + r.w, cy); ctx.lineTo(r.x, cy); ctx.closePath(); ctx.fillStyle = withAlpha(color, 0.12); ctx.fill(); }
  ctx.stroke();
  if (lw2) { ctx.lineWidth = lw2; }
  ctx.restore();
}

/** küçük okuma kutusu: etiket + büyük değer + opsiyonel alt etiket */
export function readout(ctx, x, y, w, h, label, value, o = {}) {
  const { color = C.amber, sub = null, align = 'left', fill = 'rgba(9,15,27,0.82)', size = 20, alpha = 1, stroke = 'rgba(255,255,255,0.10)' } = o;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  panel(ctx, x, y, w, h, { r: 10, fill, stroke, lw: 1 });
  const tx = align === 'center' ? x + w / 2 : align === 'right' ? x + w - 12 : x + 12;
  const ta = align === 'center' ? 'center' : align === 'right' ? 'right' : 'left';
  text(ctx, label, tx, y + 17, { size: 9.2, family: 'mono', weight: 600, color: 'rgba(202,222,244,0.58)', ls: 0.7, align: ta });
  text(ctx, value, tx, y + h - (sub ? 15 : 10), { size, family: 'mono', weight: 700, color, align: ta });
  if (sub) text(ctx, sub, tx, y + h - 5, { size: 8.8, family: 'mono', weight: 500, color: 'rgba(200,220,242,0.45)', align: ta });
  ctx.restore();
}

/** blok diyagram kutusu */
export function block(ctx, x, y, w, h, title, sub = '', o = {}) {
  const { color = C.cyan, active = 0.5, alpha = 1, dashed = false, titleSize = 15, accent = C.amber } = o;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  if (active > 0.02) {
    ctx.shadowColor = withAlpha(color, 0.4 * active); ctx.shadowBlur = 18;
  }
  roundRect(ctx, x, y, w, h, 12);
  ctx.fillStyle = `rgba(9,16,29,0.88)`; ctx.fill();
  ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0;
  ctx.strokeStyle = withAlpha(color, 0.34 + 0.35 * active); ctx.lineWidth = 1.5;
  if (dashed) ctx.setLineDash([5, 5]);
  ctx.stroke(); ctx.setLineDash([]);
  // sol aksan şeridi
  roundRect(ctx, x, y + 6, 3, h - 12, 2); ctx.fillStyle = withAlpha(color, 0.55 + 0.4 * active); ctx.fill();
  text(ctx, title, x + w / 2, sub ? y + h / 2 - 2 : y + h / 2 + 5, { size: titleSize, family: 'display', weight: 600, color: '#f4f8fd', align: 'center', maxWidth: w - 16 });
  if (sub) text(ctx, sub, x + w / 2, y + h / 2 + 17, { size: 9.6, family: 'mono', weight: 500, color: withAlpha(color, 0.85), align: 'center', maxWidth: w - 14 });
  ctx.restore();
}

/** iki nokta arasında akan sinyal oklu bağlantı */
export function flow(ctx, x1, y1, x2, y2, t, o = {}) {
  const { color = C.cyan, lw = 2, alpha = 0.9, speed = 0.35, dots = 3, curve = 0, label = null } = o;
  D.arrow(ctx, x1, y1, x2, y2, { color: withAlpha(color, 0.5 * alpha), lw, head: 9, curve });
  const pathAt = (s) => {
    if (!curve) return [lerp(x1, x2, s), lerp(y1, y2, s)];
    const cx = (x1 + x2) / 2 - (y2 - y1) * curve, cy = (y1 + y2) / 2 + (x2 - x1) * curve;
    const m = 1 - s;
    return [m * m * x1 + 2 * m * s * cx + s * s * x2, m * m * y1 + 2 * m * s * cy + s * s * y2];
  };
  for (let i = 0; i < dots; i++) {
    const s = mod(t * speed + i / dots, 1);
    const [px, py] = pathAt(s);
    glowDot(ctx, px, py, 3.2, color, 12, alpha * Math.min(1, s * 8, (1 - s) * 8) * 0.9);
  }
  if (label) {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - 12;
    text(ctx, label, mx, my, { size: 9.4, family: 'mono', weight: 600, color: withAlpha(color, 0.8), align: 'center' });
  }
}

/** spektrum izi (dBm ölçeği) */
export function spectrumTrace(ctx, r, fn, o = {}) {
  const { minDb = -140, maxDb = 0, color = C.amber, lw = 2.4, glow = 14, fill = true, alpha = 1, gridY = null, gridLabels = true, divider = 10 } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  roundRect(ctx, r.x, r.y, r.w, r.h, 7); ctx.clip();
  if (gridY !== null) {
    ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1;
    for (let i = 0; i <= divider; i++) {
      const gy = r.y + (r.h * i) / divider;
      ctx.beginPath(); ctx.moveTo(r.x, gy); ctx.lineTo(r.x + r.w, gy); ctx.stroke();
      if (gridLabels && i < divider && i % 2 === 0) {
        const val = maxDb - ((maxDb - minDb) * i) / divider;
        text(ctx, String(Math.round(val)), r.x + 5, gy + 11, { size: 9, family: 'mono', color: 'rgba(190,215,240,0.42)' });
      }
    }
  }
  const mapY = (d) => r.y + r.h - ((clamp(d, minDb, maxDb) - minDb) / (maxDb - minDb)) * r.h;
  const n = 240;
  ctx.beginPath();
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const d = fn(u);
    const px = r.x + u * r.w;
    const py = mapY(d);
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  if (fill) {
    ctx.lineTo(r.x + r.w, r.y + r.h); ctx.lineTo(r.x, r.y + r.h); ctx.closePath();
    const g = ctx.createLinearGradient(0, r.y, 0, r.y + r.h);
    g.addColorStop(0, withAlpha(color, 0.22)); g.addColorStop(1, withAlpha(color, 0.015));
    ctx.fillStyle = g; ctx.fill();
  }
  // yeniden çizgi (fill sonrası path korunmaz)
  ctx.beginPath();
  for (let i = 0; i <= n; i++) {
    const u = i / n; const d = fn(u);
    const px = r.x + u * r.w, py = mapY(d);
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.shadowColor = color; ctx.shadowBlur = glow; ctx.stroke();
  ctx.restore();
  return mapY;
}

/** Smith diyagramı çizimi */
export function smith(ctx, cx, cy, R, o = {}) {
  const { color = C.cyan, bg = true, alpha = 1, labels = true } = o;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  if (bg) { circle(ctx, cx, cy, R, { fill: 'rgba(6,13,24,0.86)', stroke: withAlpha(color, 0.4), lw: 1.8 }); }
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip();
  // sabit direnç çemberleri
  ctx.lineWidth = 1;
  const rs = [0.2, 0.5, 1, 2, 5];
  rs.forEach((rv) => {
    const cr = (R / (1 + rv)) * 1.0;
    const ccx = cx + R * (rv / (1 + rv));
    ctx.strokeStyle = withAlpha(C.cyan, 0.17);
    ctx.beginPath(); ctx.arc(ccx, cy, cr, 0, TAU); ctx.stroke();
  });
  // sabit reaktans yayları (her iki yarı)
  const xs = [0.2, 0.5, 1, 2, 5];
  xs.forEach((xv) => {
    for (const sgn of [1, -1]) {
      const cr = R / xv;
      const ccy = cy - sgn * cr;
      ctx.strokeStyle = withAlpha(C.cyan, 0.14);
      ctx.beginPath(); ctx.arc(cx + R, ccy, cr, 0, TAU); ctx.stroke();
    }
  });
  // gerçek eksen
  ctx.strokeStyle = 'rgba(255,255,255,0.24)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy); ctx.stroke();
  ctx.restore();
  // çerçeve
  circle(ctx, cx, cy, R, { stroke: withAlpha(color, 0.55), lw: 1.8 });
  if (labels) {
    text(ctx, '50 Ω', cx, cy - 8, { size: 10, family: 'mono', color: 'rgba(205,228,246,0.5)', align: 'center' });
    text(ctx, '0', cx - R - 8, cy + 4, { size: 9.4, family: 'mono', color: 'rgba(205,228,246,0.45)', align: 'right' });
    text(ctx, '∞', cx + R + 8, cy + 4, { size: 11, family: 'mono', color: 'rgba(205,228,246,0.45)' });
    text(ctx, '+j', cx + R * 0.72, cy - R * 0.72, { size: 9.4, family: 'mono', color: 'rgba(205,228,246,0.38)' });
    text(ctx, '−j', cx + R * 0.72, cy + R * 0.78, { size: 9.4, family: 'mono', color: 'rgba(205,228,246,0.38)' });
  }
  ctx.restore();
}

export function smithPoint(ctx, cx, cy, R, gamma, o = {}) {
  const { color = C.amber, label = null, r = 6, alpha = 1, pulse = 0 } = o;
  const px = cx + gamma[0] * R, py = cy - gamma[1] * R;
  if (pulse > 0) circle(ctx, px, py, r + 6 + pulse * 16, { stroke: withAlpha(color, 0.5 * (1 - pulse)), lw: 1.6 });
  glowDot(ctx, px, py, r, color, 16, alpha);
  if (label) text(ctx, label, px + 11, py - 10, { size: 10.5, family: 'mono', weight: 700, color, alpha });
  return [px, py];
}

/** gerçek fotoğraf + atıf damgası */
export function photo(ctx, rel, x, y, w, h, o = {}) {
  const { credit = 'Foto: Wikimedia Commons', accent = C.cyan, badge = null, caption = null, t = 0, alpha = 1, stroke = 'rgba(255,255,255,0.22)', r = 14, alignY = 0.35, tint = 0.12 } = o;
  D.photoCard(ctx, rel, x, y, w, h, { accent, badge, caption, t, alpha, stroke, r, alignY, tint });
  // atıf damgası (sağ üst)
  if (credit && alpha > 0.4) {
    ctx.save(); ctx.globalAlpha *= alpha * 0.92;
    const fs = 8.6;
    ctx.font = `600 ${fs}px "JetBrains Mono Variable", Consolas, monospace`;
    const tw = ctx.measureText(credit).width + 14;
    const bx = x + w - tw - 8, by = y + 7;
    roundRect(ctx, bx, by, tw, 19, 5); ctx.fillStyle = 'rgba(4,9,16,0.78)'; ctx.fill();
    ctx.strokeStyle = withAlpha(accent, 0.3); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, credit, bx + 7, by + 13, { size: fs, family: 'mono', weight: 600, color: 'rgba(234,244,255,0.86)' });
    ctx.restore();
  }
}

/** ince gradyan dolgulu dikey/sütun mini grafik */
export function miniBars(ctx, x, y, w, h, values, o = {}) {
  const { color = C.amber, color2 = C.cyan, max = null, alpha = 1, gap = 4, highlight = -1, labels = null } = o;
  if (alpha <= 0.001 || !values.length) return;
  const m = max || Math.max(...values, 1e-9);
  const bw = (w - gap * (values.length - 1)) / values.length;
  ctx.save(); ctx.globalAlpha *= alpha;
  values.forEach((v, i) => {
    const bh = Math.max(2, (clamp(v / m, 0, 1)) * h);
    const bx = x + i * (bw + gap);
    const g = ctx.createLinearGradient(0, y + h - bh, 0, y + h);
    const col = i === highlight ? color : color2;
    g.addColorStop(0, withAlpha(col, 0.95)); g.addColorStop(1, withAlpha(col, 0.25));
    ctx.fillStyle = g;
    roundRect(ctx, bx, y + h - bh, bw, bh, Math.min(4, bw / 2)); ctx.fill();
    if (labels && labels[i]) text(ctx, labels[i], bx + bw / 2, y + h + 15, { size: 8.8, family: 'mono', color: 'rgba(202,222,244,0.55)', align: 'center' });
  });
  ctx.restore();
}

/** ağ üzerinde akan parçacıklar için yatay/eğri yol */
export function packets(ctx, pathFn, t, o = {}) {
  const { count = 5, speed = 0.18, size = 4, color = C.amber, alpha = 1, offset = 0, square = false, shape = true } = o;
  for (let i = 0; i < count; i++) {
    const s = mod(t * speed + i / count + offset, 1);
    const [x, y] = pathFn(s);
    const fade = Math.min(1, s * 7, (1 - s) * 7);
    if (!shape) {
      glowDot(ctx, x, y, size, color, 12, alpha * fade);
    } else if (square) {
      ctx.save(); ctx.globalAlpha *= alpha * fade; ctx.fillStyle = color; ctx.shadowColor = color; ctx.shadowBlur = 10;
      roundRect(ctx, x - size, y - size, size * 2, size * 2, 3); ctx.fill(); ctx.restore();
    } else {
      circle(ctx, x, y, size, { fill: color, alpha: alpha * fade });
    }
  }
}

/** gürültü örnekleyici (deterministik) */
export function noiseAt(x, seed = 1) {
  return Math.sin(x * 12.9898 + seed * 78.233) * 43758.5453 % 1;
}
export function smoothNoise(x, seed = 1) {
  const a = rand(seed + Math.floor(x) * 1.37), b = rand(seed + (Math.floor(x) + 1) * 1.37);
  const f = x - Math.floor(x);
  const t = f * f * (3 - 2 * f);
  return a + (b - a) * t;
}

/** küçük HUD etiketi */
export function chip(ctx, x, y, label, o = {}) {
  return tag(ctx, x, y, label, {
    color: o.color || C.amber, bg: withAlpha(o.color || C.amber, 0.12), border: withAlpha(o.color || C.amber, 0.34),
    size: o.size || 11, family: 'mono', padX: 9, padY: 5, r: 6, align: o.align || 'left', upper: o.upper || false, ls: 0.5,
  });
}

/** bölüm içi büyük sonuç kutusu (vurgu) */
export function resultBox(ctx, x, y, w, h, label, value, o = {}) {
  const { color = C.amber, sub = null, alpha = 1, accent = C.cyan } = o;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  panel(ctx, x, y, w, h, { r: 14, fill: 'rgba(9,16,29,0.86)', stroke: withAlpha(color, 0.3), lw: 1.3 });
  roundRect(ctx, x, y, w, h, 14); ctx.save(); ctx.clip();
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, withAlpha(color, 0.12)); g.addColorStop(0.6, withAlpha(accent, 0.04)); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h); ctx.restore();
  text(ctx, label, x + 16, y + 22, { size: 10, family: 'mono', weight: 600, color: 'rgba(204,224,246,0.62)', ls: 0.8 });
  text(ctx, value, x + 16, y + h - (sub ? 22 : 16), { size: Math.min(28, h * 0.4), family: 'mono', weight: 700, color });
  if (sub) text(ctx, sub, x + 16, y + h - 8, { size: 10, family: 'mono', weight: 500, color: 'rgba(200,220,242,0.5)' });
  ctx.restore();
}

/** bez (path) üzerinde nokta */
export function along(x1, y1, x2, y2, s) {
  return [lerp(x1, x2, s), lerp(y1, y2, s)];
}

/** sıcak nokta/leke (tarama için) */
export function heatSpot(ctx, x, y, r, color, alpha = 0.6) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, withAlpha(color, alpha));
  g.addColorStop(0.45, withAlpha(color, alpha * 0.35));
  g.addColorStop(1, withAlpha(color, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
}

export { D, paragraph };
