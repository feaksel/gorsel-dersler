// Laboratuvar grafikleri için ortak çizim yardımcıları (1280×520 dünya)
import * as D from '../engine/draw.js';

/** Eksenli grafik çerçevesi çizer; eşleme fonksiyonları döndürür. */
export function plotFrame(ctx, o) {
  const {
    x, y, w, h, tMin = 0, tMax = 1, yMin = 0, yMax = 1, xTicks = 5, yTicks = 4,
    xLabel = '', yLabel = '', accent = '#b48cff', fmtX = (v) => String(v), fmtY = (v) => String(v),
    zeroLine = false, grid = true, axisColor = 'rgba(220,235,255,0.26)', labelColor = 'rgba(214,228,246,0.56)',
    xTickVals = null, yTickVals = null, padLeft = 44, padBottom = 24,
  } = o;
  const pb = Math.max(padBottom, xLabel ? 40 : padBottom);
  const px0 = x + padLeft, px1 = x + w - 12, py0 = y + 12, py1 = y + h - pb;
  const pw = px1 - px0, ph = py1 - py0;
  const mx = (v) => px0 + ((v - tMin) / (tMax - tMin)) * pw;
  const my = (v) => py1 - ((v - yMin) / (yMax - yMin)) * ph;
  ctx.save();
  // Panel zemini
  ctx.fillStyle = 'rgba(6,11,22,0.5)';
  D.roundRect(ctx, x, y, w, h, 14); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.stroke();
  if (grid) {
    const xt = xTickVals || Array.from({ length: xTicks + 1 }, (_, i) => tMin + ((tMax - tMin) * i) / xTicks);
    const yt = yTickVals || Array.from({ length: yTicks + 1 }, (_, i) => yMin + ((yMax - yMin) * i) / yTicks);
    ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1;
    for (const v of xt) { const gx = mx(v); ctx.beginPath(); ctx.moveTo(gx, py0); ctx.lineTo(gx, py1); ctx.stroke(); }
    for (const v of yt) { const gy = my(v); ctx.beginPath(); ctx.moveTo(px0, gy); ctx.lineTo(px1, gy); ctx.stroke(); }
    xt.forEach((v) => D.text(ctx, fmtX(v), mx(v), py1 + 16, { size: 10.5, family: 'mono', color: labelColor, align: 'center' }));
    yt.forEach((v) => D.text(ctx, fmtY(v), px0 - 8, my(v) + 3.5, { size: 10.5, family: 'mono', color: labelColor, align: 'right' }));
  }
  if (zeroLine && yMin < 0 && yMax > 0) D.line(ctx, px0, my(0), px1, my(0), { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  D.line(ctx, px0, py0, px0, py1, { color: axisColor, lw: 1.4 });
  D.line(ctx, px0, py1, px1 + 6, py1, { color: axisColor, lw: 1.4 });
  if (xLabel) D.text(ctx, xLabel, px1, py1 + 34, { size: 10.5, family: 'mono', color: accent, align: 'right', weight: 600 });
  if (yLabel) D.text(ctx, yLabel, px0, py0 - 2, { size: 10.5, family: 'mono', color: accent, weight: 600 });
  ctx.restore();
  return { mx, my, px0, px1, py0, py1, pw, ph };
}

/** [t, y] nokta dizisini çizer (gerekirse kırpılır). */
export function drawSeries(ctx, pts, map, color, lw = 2.2, opts = {}) {
  const { alpha = 1, glow = 0, dash = null, tMin = -Infinity, tMax = Infinity, maxPts = 1400 } = opts;
  if (alpha <= 0.001 || !pts.length) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
  if (dash) ctx.setLineDash(dash);
  const stride = Math.max(1, Math.floor(pts.length / maxPts));
  ctx.beginPath();
  let started = false;
  for (let i = 0; i < pts.length; i += stride) {
    const [t, v] = pts[i];
    if (t < tMin || t > tMax) { continue; }
    const X = map.mx(t), Y = map.my(v);
    if (!started) { ctx.moveTo(X, Y); started = true; } else ctx.lineTo(X, Y);
  }
  ctx.stroke();
  ctx.restore();
}

/** Dikey imleç çizgisi + parlak nokta */
export function cursorLine(ctx, map, tCur, opts = {}) {
  const { color = '#5ad7e8', yMin = null, yMax = null, label = null, labelColor = '#eaf2fd' } = opts;
  const X = map.mx(tCur);
  ctx.save();
  ctx.strokeStyle = D.withAlpha(color, 0.55); ctx.lineWidth = 1.3; ctx.setLineDash([4, 5]);
  ctx.beginPath(); ctx.moveTo(X, map.py0); ctx.lineTo(X, map.py1); ctx.stroke();
  ctx.restore();
  if (label) {
    const tw = D.measureText(ctx, label, { size: 10.5, family: 'mono', weight: 600 }) + 16;
    const bx = Math.min(map.px1 - tw - 2, Math.max(map.px0 + 2, X - tw / 2));
    D.panel(ctx, bx, map.py0 - 1, tw, 22, { fill: 'rgba(8,13,24,0.92)', stroke: D.withAlpha(color, 0.4), r: 7 });
    D.text(ctx, label, bx + tw / 2, map.py0 + 14, { size: 10.5, family: 'mono', weight: 600, color: labelColor, align: 'center' });
  }
}

/** Yatay referans çizgisi + etiket */
export function refLine(ctx, map, yVal, color, label, opts = {}) {
  const Y = map.my(yVal);
  D.line(ctx, map.px0, Y, map.px1, Y, { color, lw: opts.lw || 1.3, dash: opts.dash || [5, 6] });
  if (label) D.text(ctx, label, map.px1 - 4, Y - 6, { size: 10.5, family: 'mono', weight: 600, color, align: 'right', alpha: opts.alpha ?? 0.9 });
}

/** Küçük s için (s-düzlemi) eksen çizici: Re/Im net etiketli */
export function sPlane(ctx, o) {
  const {
    x, y, w, h, reMin, reMax, imMin, imMax, accent = '#b48cff', accent2 = '#5ad7e8',
    reTicks = null, imTicks = null, label = 's-düzlemi',
  } = o;
  const mx = (re) => x + ((re - reMin) / (reMax - reMin)) * w;
  const my = (im) => y + h - ((im - imMin) / (imMax - imMin)) * h;
  ctx.save();
  ctx.fillStyle = 'rgba(6,11,22,0.55)';
  D.roundRect(ctx, x, y, w, h, 14); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.09)'; ctx.lineWidth = 1; ctx.stroke();
  ctx.clip();
  // sol yarı düzlem vurgusu (kararlı bölge): reMin < 0 < reMax varsayımı
  const gx0 = mx(reMin), gx1 = mx(0);
  if (gx1 > gx0) {
    const g = ctx.createLinearGradient(gx0, 0, gx1, 0);
    g.addColorStop(0, D.withAlpha(accent, 0.03)); g.addColorStop(1, D.withAlpha(accent, 0.1));
    ctx.fillStyle = g; ctx.fillRect(gx0, y, gx1 - gx0, h);
  }
  // Izgara
  ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1;
  const rt = reTicks || niceTicks(reMin, reMax, 6);
  const it = imTicks || niceTicks(imMin, imMax, 6);
  for (const r of rt) { ctx.beginPath(); ctx.moveTo(mx(r), y); ctx.lineTo(mx(r), y + h); ctx.stroke(); }
  for (const i of it) { ctx.beginPath(); ctx.moveTo(x, my(i)); ctx.lineTo(x + w, my(i)); ctx.stroke(); }
  ctx.restore();
  // Eksenler
  if (imMin <= 0 && imMax >= 0) D.line(ctx, x, my(0), x + w, my(0), { color: 'rgba(226,238,253,0.55)', lw: 1.7 });
  if (reMin <= 0 && reMax >= 0) D.line(ctx, mx(0), y, mx(0), y + h, { color: 'rgba(226,238,253,0.55)', lw: 1.7 });
  // Etiketler
  rt.forEach((r) => { if (Math.abs(r) > 1e-9) D.text(ctx, fmtTick(r), mx(r), Math.min(y + h - 6, my(0) + 16), { size: 10, family: 'mono', color: 'rgba(206,222,244,0.48)', align: 'center' }); });
  it.forEach((i) => { if (Math.abs(i) > 1e-9) D.text(ctx, `${i > 0 ? '' : '−'}j${fmtTick(Math.abs(i))}`, Math.max(x + 4, mx(0) - 7), my(i) - 4, { size: 10, family: 'mono', color: D.withAlpha(accent2, 0.6), align: 'right' }); });
  D.text(ctx, 'Re', x + w - 8, my(0) - 7, { size: 12, family: 'mono', weight: 600, color: 'rgba(230,240,252,0.75)', align: 'right' });
  D.text(ctx, 'Im', mx(0) + 8, y + 16, { size: 12, family: 'mono', weight: 600, color: 'rgba(230,240,252,0.75)' });
  D.text(ctx, label.toLocaleUpperCase('tr-TR'), x + 12, y + 18, { size: 10.5, family: 'mono', weight: 600, color: D.withAlpha(accent, 0.7), ls: 1.2 });
  return { mx, my };
}

export function fmtTick(v) {
  const r = Math.round(v * 100) / 100;
  return String(r).replace('.', ',').replace('-', '−');
}
export function niceTicks(min, max, count = 5) {
  const span = max - min || 1;
  const raw = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const step = (norm >= 5 ? 10 : norm >= 2 ? 5 : norm >= 1 ? 2 : 1) * mag;
  const start = Math.ceil(min / step - 1e-9) * step;
  const out = [];
  for (let v = start; v <= max + step * 0.001; v += step) out.push(Math.round(v / step) * step);
  return out;
}

/** Kutup (×) ve sıfır (○) işaretleri */
export function poleMark(ctx, x, y, color = '#b48cff', size = 7, opts = {}) {
  const { alpha = 1, glow = 10, label = null, labelDx = 0, labelDy = -12 } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
  ctx.beginPath(); ctx.moveTo(x - size, y - size); ctx.lineTo(x + size, y + size); ctx.moveTo(x - size, y + size); ctx.lineTo(x + size, y - size); ctx.stroke();
  ctx.restore();
  if (label) D.text(ctx, label, x + labelDx, y + labelDy, { size: 10.5, family: 'mono', weight: 600, color, align: 'center' });
}
export function zeroMark(ctx, x, y, color = '#5ad7e8', size = 6.4, opts = {}) {
  const { alpha = 1, glow = 10, label = null, labelDx = 0, labelDy = -12 } = opts;
  if (alpha <= 0.001) return;
  D.circle(ctx, x, y, size, { stroke: color, lw: 2.4, alpha });
  if (glow) D.glowDot(ctx, x, y, 1.6, color, glow, alpha * 0.7);
  if (label) D.text(ctx, label, x + labelDx, y + labelDy, { size: 10.5, family: 'mono', weight: 600, color, align: 'center', alpha });
}
