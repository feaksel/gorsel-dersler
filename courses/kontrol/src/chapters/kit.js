// Sıfırdan Kontrole — sahne çizim kiti: panel, canlı grafik, s-düzlemi, blok, akış
import * as D from '../engine/draw.js';
import { tfStep, polyRoots, rootLocusAt, freqEval, polyFromRoots, stepMetrics, rk4 } from '../labs/calc.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand } = D;
export { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand };
export const ep = (u, a, b) => ease.outCubic(clamp((u - a) / Math.max(1e-6, b - a), 0, 1));
export const between = (u, a, b) => clamp((u - a) / Math.max(1e-6, b - a), 0, 1);
export const fmt = (v, d = 2) => Number(v).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });

/** Standart sahne başlığı + arka plan */
export function head(E, title, lead) {
  E.backdrop();
  E.header(title, lead, { leadWidth: 500 });
}

/** Yarı saydam yuvarlatılmış panel */
export function panel(E, x, y, w, h, opts = {}) {
  D.panel(E.ctx, x, y, w, h, {
    fill: opts.fill || 'rgba(8,14,26,0.74)', stroke: opts.stroke || 'rgba(255,255,255,0.1)', r: opts.r ?? 20,
    lw: opts.lw ?? 1.4, alpha: opts.alpha ?? 1, dash: opts.dash || null, shadow: opts.shadow || false,
  });
}

/** Panel başlığı (mono büyük harf) */
export function pTitle(E, x, y, label, color = null, opts = {}) {
  D.text(E.ctx, label, x, y, { size: opts.size || 15, family: 'mono', weight: 600, color: color || E.accent, ls: opts.ls ?? 1.6, alpha: opts.alpha ?? 1 });
}

/** Renkli etiket çipi */
export function chip(E, x, y, label, color = null, opts = {}) {
  return D.tag(E.ctx, x, y, label, {
    color: opts.color || color || E.accent, bg: withAlpha(opts.color || color || E.accent, 0.12), border: withAlpha(opts.color || color || E.accent, 0.36),
    size: opts.size || 15, padX: 14, padY: 8, r: 10, align: opts.align || 'left', upper: opts.upper ?? true, ls: 1, alpha: opts.alpha ?? 1,
  });
}

/** Formül benzeri metin (display italic) */
export function formula(E, str, x, y, opts = {}) {
  D.text(E.ctx, str, x, y, { size: opts.size || 28, family: 'display', weight: opts.weight || 500, color: opts.color || '#f4f8ff', align: opts.align || 'left', alpha: opts.alpha ?? 1, ls: opts.ls ?? 0, italic: opts.italic ?? false });
}

/**
 * Çerçeveli grafik alanı (panel + eksen + ızgara). Eksen etiketleri net.
 * Dönüş: { mx, my, px0, px1, py0, py1, panel }
 */
export function chart(E, o) {
  const {
    x, y, w, h, xMin = 0, xMax = 1, yMin = 0, yMax = 1, xTicks = 6, yTicks = 4,
    xLabel = '', yLabel = '', title = null, accent = null, padL = 70, padR = 26, padT = null, padB = 48,
    fmtX = (v) => String(Math.round(v * 100) / 100).replace('.', ',').replace('-', '−'),
    fmtY = (v) => String(Math.round(v * 100) / 100).replace('.', ',').replace('-', '−'),
    grid = true, alpha = 1, tint = null, min = null, max = null,
  } = o;
  const c = E.ctx, acc = accent || E.accent;
  if (alpha <= 0.001) return null;
  c.save(); c.globalAlpha *= alpha;
  D.panel(c, x, y, w, h, { fill: 'rgba(7,13,25,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18, lw: 1.3 });
  const pb = Math.max(padB, xLabel ? 54 : padB);
  const top = y + (padT ?? (title ? 46 : 22));
  const px0 = x + padL, px1 = x + w - padR, py0 = top, py1 = y + h - pb;
  const pw = px1 - px0, ph = py1 - py0;
  const mx = (v) => px0 + ((v - xMin) / (xMax - xMin)) * pw;
  const my = (v) => py1 - ((v - yMin) / (yMax - yMin)) * ph;
  if (title) D.text(c, title, x + 22, y + 29, { size: 15, family: 'mono', weight: 600, color: acc, ls: 1.3 });
  if (tint) { c.fillStyle = tint; c.fillRect(px0, py0, pw, ph); }
  if (grid) {
    c.strokeStyle = 'rgba(255,255,255,0.06)'; c.lineWidth = 1;
    for (let i = 0; i <= xTicks; i++) {
      const gx = px0 + (pw * i) / xTicks;
      c.beginPath(); c.moveTo(gx, py0); c.lineTo(gx, py1); c.stroke();
      if (!min) { const v = xMin + ((xMax - xMin) * i) / xTicks; D.text(c, fmtX(v), gx, py1 + 19, { size: 14, family: 'mono', color: 'rgba(210,224,244,0.55)', align: 'center' }); }
    }
    for (let i = 0; i <= yTicks; i++) {
      const gy = py1 - (ph * i) / yTicks;
      c.beginPath(); c.moveTo(px0, gy); c.lineTo(px1, gy); c.stroke();
      if (!min) { const v = yMin + ((yMax - yMin) * i) / yTicks; D.text(c, fmtY(v), px0 - 12, gy + 5, { size: 14, family: 'mono', color: 'rgba(210,224,244,0.55)', align: 'right' }); }
    }
  }
  // Eksenler
  D.line(c, px0, py0, px0, py1, { color: 'rgba(224,236,253,0.34)', lw: 1.6 });
  D.line(c, px0, py1, px1 + 8, py1, { color: 'rgba(224,236,253,0.34)', lw: 1.6 });
  if (xLabel) D.text(c, xLabel, px1, py1 + 43, { size: 13.5, family: 'mono', weight: 600, color: acc, align: 'right' });
  if (yLabel) {
    c.save(); c.translate(x + 17, (py0 + py1) / 2); c.rotate(-Math.PI / 2);
    D.text(c, yLabel, 0, 0, { size: 13, family: 'mono', weight: 600, color: acc, align: 'center' });
    c.restore();
  }
  c.restore();
  return { mx, my, px0, px1, py0, py1, pw, ph, x, y, w, h };
}

/** Grafik içine seri çizer: pts [[x,y]...] */
export function series(E, g, pts, color, opts = {}) {
  const { lw = 3, alpha = 1, dash = null, glow = 0, tMin = null, tMax = null, maxPts = 900, xMin = null, xMax = null } = opts;
  const c = E.ctx;
  if (!g || !pts.length || alpha <= 0.001) return;
  c.save(); c.globalAlpha *= alpha;
  if (g.px0 !== undefined) { c.beginPath(); c.rect(g.px0, g.py0, g.px1 - g.px0, g.py1 - g.py0); c.clip(); }
  c.strokeStyle = color; c.lineWidth = lw; c.lineJoin = 'round'; c.lineCap = 'round';
  if (glow) { c.shadowColor = color; c.shadowBlur = glow; }
  if (dash) c.setLineDash(dash);
  const stride = Math.max(1, Math.floor(pts.length / maxPts));
  c.beginPath(); let started = false;
  for (let i = 0; i < pts.length; i += stride) {
    const [vx, vy] = pts[i];
    if (tMin !== null && vx < tMin) continue;
    if (tMax !== null && vx > tMax) continue;
    if (xMin !== null && vx < xMin) continue;
    if (xMax !== null && vx > xMax) continue;
    const X = g.mx(vx), Y = g.my(vy);
    if (!started) { c.moveTo(X, Y); started = true; } else c.lineTo(X, Y);
  }
  c.stroke(); c.restore();
}

/** Grafik altına dolgu (alan) */
export function area(E, g, pts, color, opts = {}) {
  const { alpha = 0.14, baseY = g.py1 } = opts;
  const c = E.ctx;
  if (!g || !pts.length) return;
  c.save();
  if (g.px0 !== undefined) { c.beginPath(); c.rect(g.px0, g.py0, g.px1 - g.px0, g.py1 - g.py0); c.clip(); }
  const grad = c.createLinearGradient(0, g.py0, 0, g.py1);
  grad.addColorStop(0, withAlpha(color, alpha * 1.6)); grad.addColorStop(1, withAlpha(color, 0));
  c.fillStyle = grad; c.beginPath();
  c.moveTo(g.mx(pts[0][0]), baseY);
  for (const [vx, vy] of pts) c.lineTo(g.mx(vx), g.my(vy));
  c.lineTo(g.mx(pts[pts.length - 1][0]), baseY); c.closePath(); c.fill();
  c.restore();
}

/** Grafikte yatay referans çizgisi + etiket */
export function refY(E, g, yVal, color, label = null, opts = {}) {
  const c = E.ctx; const Y = g.my(yVal);
  D.line(c, g.px0, Y, g.px1, Y, { color, lw: opts.lw || 1.6, dash: opts.dash || [7, 7], alpha: opts.alpha ?? 0.75 });
  if (label) D.text(c, label, opts.right ? g.px1 - 8 : g.px0 + 8, Y - 9, { size: 14, family: 'mono', weight: 600, color, align: opts.right ? 'right' : 'left' });
}
export function refX(E, g, xVal, color, label = null, opts = {}) {
  const c = E.ctx; const X = g.mx(xVal);
  D.line(c, X, g.py0, X, g.py1, { color, lw: opts.lw || 1.6, dash: opts.dash || [7, 7], alpha: opts.alpha ?? 0.7 });
  if (label) D.text(c, label, X + 8, g.py0 + 18, { size: 14, family: 'mono', weight: 600, color });
}

/** Canlı imleç: dikey çizgi, seri noktaları, değer balonu */
export function cursor(E, g, xVal, curves, opts = {}) {
  const { color = E.accent2, label = null, dots = true, lw = 1.8 } = opts;
  const c = E.ctx; const X = g.mx(xVal);
  if (X < g.px0 - 2 || X > g.px1 + 2) return;
  D.line(c, X, g.py0, X, g.py1, { color: withAlpha(color, 0.5), lw, dash: [5, 6] });
  if (dots) {
    for (const cv of curves) {
      const yv = cv.fn ? cv.fn(xVal) : cv.y;
      const Y = g.my(Math.max(cv.clamp?.[0] ?? -1e9, Math.min(cv.clamp?.[1] ?? 1e9, yv)));
      if (Y < g.py0 - 4 || Y > g.py1 + 4) continue;
      D.glowDot(c, X, Y, 6, '#ffffff', 18, 1);
      D.glowDot(c, X, Y, 2.6, cv.color || color, 12, 1);
    }
  }
  if (label) {
    const tw = D.measureText(c, label, { size: 14, family: 'mono', weight: 600 }) + 22;
    const bx = clamp(X - tw / 2, g.px0 + 4, g.px1 - tw - 4);
    const by = g.py0 + 4;
    D.panel(c, bx, by, tw, 30, { fill: 'rgba(8,13,24,0.92)', stroke: withAlpha(color, 0.45), r: 9 });
    D.text(c, label, bx + 11, by + 20, { size: 14, family: 'mono', weight: 600, color: '#f2f7fe' });
  }
}

/** Kutup (×) ve sıfır (○) işareti */
export function pole(E, x, y, opts = {}) {
  const { color = '#f6f9ff', size = 10, label = null, labelDy = -18, alpha = 1, glow = 14, labelColor = null } = opts;
  const c = E.ctx;
  if (alpha <= 0.001) return;
  c.save(); c.globalAlpha *= alpha; c.strokeStyle = color; c.lineWidth = 3.6; c.lineCap = 'round';
  if (glow) { c.shadowColor = color; c.shadowBlur = glow; }
  c.beginPath(); c.moveTo(x - size, y - size); c.lineTo(x + size, y + size); c.moveTo(x - size, y + size); c.lineTo(x + size, y - size); c.stroke(); c.restore();
  if (label) D.text(c, label, x + (opts.labelDx || 0), y + labelDy, { size: 16, family: 'mono', weight: 600, color: labelColor || color, align: 'center', alpha });
}
export function zero(E, x, y, opts = {}) {
  const { color = null, size = 9, label = null, labelDy = -18, alpha = 1, glow = 14, labelColor = null } = opts;
  const c = E.ctx; const col = color || E.accent2;
  if (alpha <= 0.001) return;
  D.circle(c, x, y, size, { stroke: col, lw: 3.4, alpha });
  if (glow) D.glowDot(c, x, y, 2, col, glow, alpha * 0.6);
  if (label) D.text(c, label, x + (opts.labelDx || 0), y + labelDy, { size: 16, family: 'mono', weight: 600, color: labelColor || col, align: 'center', alpha });
}

/**
 * Karmaşık düzlem paneli (s veya z). Eksenler Re/Im net etiketli.
 * Dönüş: { mx, my }
 */
export function complexPlane(E, o) {
  const {
    x, y, w, h, reMin = -5, reMax = 2, imMin = -4, imMax = 4, title = 's-DÜZLEMİ', mode = 's',
    accent = null, accent2 = null, reTicks = null, imTicks = null, circle = false, padL = 64, padR = 26, padB = 46, padT = 46,
    alpha = 1, regionLabel = true,
  } = o;
  const c = E.ctx; const a1 = accent || E.accent, a2 = accent2 || E.accent2;
  c.save(); c.globalAlpha *= alpha;
  D.panel(c, x, y, w, h, { fill: 'rgba(7,13,25,0.74)', stroke: 'rgba(255,255,255,0.09)', r: 18, lw: 1.3 });
  const px0 = x + padL, px1 = x + w - padR, py0 = y + padT, py1 = y + h - padB;
  const pw = px1 - px0, ph = py1 - py0;
  // circle modunda (z-düzlemi) eksenler eşit ölçekli olmalı; birim çember gerçekten |z|=1 olsun.
  const sc = circle ? Math.min(pw / (reMax - reMin), ph / (imMax - imMin)) : 0;
  const cxp = (px0 + px1) / 2, cyp = (py0 + py1) / 2;
  const mx = circle ? (re) => cxp + re * sc : (re) => px0 + ((re - reMin) / (reMax - reMin)) * pw;
  const my = circle ? (im) => cyp - im * sc : (im) => py1 - ((im - imMin) / (imMax - imMin)) * ph;
  if (title) D.text(c, title, x + 22, y + 30, { size: 15, family: 'mono', weight: 600, color: a1, ls: 1.4 });
  // kararlı bölge tonu / z-düzlem birim çember dışı
  if (reMin < 0 && reMax > 0) {
    const gx0 = circle ? Math.max(px0, mx(reMin)) : mx(reMin), gx1 = circle ? Math.min(px1, mx(0)) : mx(0);
    const g = c.createLinearGradient(gx0, 0, gx1, 0);
    g.addColorStop(0, withAlpha(a2, 0.03)); g.addColorStop(1, withAlpha(a2, 0.12));
    c.fillStyle = g; c.fillRect(gx0, py0, Math.max(0, gx1 - gx0), ph);
    if (regionLabel) D.text(c, mode === 'z' ? 'BİRİM ÇEMBER' : 'KARARLI BÖLGE', x + 22, y + h - 14, { size: 13, family: 'mono', weight: 600, color: withAlpha(a1, 0.65), ls: 1.2 });
  }
  // ızgara
  const rt = reTicks || gridTicks(reMin, reMax);
  const it = imTicks || gridTicks(imMin, imMax);
  c.save(); c.strokeStyle = 'rgba(255,255,255,0.06)'; c.lineWidth = 1;
  for (const r of rt) { if (r === 0) continue; c.beginPath(); c.moveTo(mx(r), py0); c.lineTo(mx(r), py1); c.stroke(); }
  for (const i of it) { if (i === 0) continue; c.beginPath(); c.moveTo(px0, my(i)); c.lineTo(px1, my(i)); c.stroke(); }
  c.restore();
  // eksenler
  if (imMin <= 0 && imMax >= 0) D.line(c, px0, my(0), px1 + 6, my(0), { color: 'rgba(230,240,253,0.6)', lw: 2 });
  if (reMin <= 0 && reMax >= 0) D.line(c, mx(0), py1 + 4, mx(0), py0 - 4, { color: 'rgba(230,240,253,0.6)', lw: 2 });
  // ok başları
  if (imMin <= 0 && imMax >= 0) D.polygon(c, [[px1 + 12, my(0)], [px1 + 2, my(0) - 6], [px1 + 2, my(0) + 6]], { fill: 'rgba(230,240,253,0.7)' });
  if (reMin <= 0 && reMax >= 0) D.polygon(c, [[mx(0), py0 - 12], [mx(0) - 6, py0 - 2], [mx(0) + 6, py0 - 2]], { fill: 'rgba(230,240,253,0.7)' });
  // etiketler Re / Im / jω
  if (imMin <= 0 && imMax >= 0) {
    D.text(c, 'Re', px1 + 4, my(0) - 12, { size: 18, family: 'mono', weight: 600, color: '#e8f1fc', align: 'right' });
    rt.forEach((r) => { if (r !== 0) D.text(c, fmtShort(r), mx(r), my(0) + 24, { size: 14, family: 'mono', color: 'rgba(210,224,244,0.55)', align: 'center' }); });
  }
  if (reMin <= 0 && reMax >= 0) {
    D.text(c, 'Im', mx(0) + 12, py0 + 8, { size: 18, family: 'mono', weight: 600, color: '#e8f1fc' });
    D.text(c, 'jω', mx(0) - 10, my(1) + 2, { size: 15, family: 'mono', weight: 600, color: a2, align: 'right', alpha: 0.85 });
    it.forEach((i) => { if (i !== 0) D.text(c, `${i > 0 ? '' : '−'}j${fmtShort(Math.abs(i))}`, mx(0) - 10, my(i) + 5, { size: 14, family: 'mono', color: withAlpha(a2, 0.66), align: 'right' }); });
  }
  // birim çember (z-düzlemi)
  if (circle) {
    const R = sc;
    c.save(); c.strokeStyle = withAlpha(a1, 0.6); c.lineWidth = 2.2; c.setLineDash([8, 6]);
    c.beginPath(); c.arc(mx(0), my(0), R, 0, TAU); c.stroke(); c.restore();
    D.text(c, '|z| = 1', mx(0) + R * 0.72, my(0) - R * 0.72, { size: 14, family: 'mono', weight: 600, color: withAlpha(a1, 0.8) });
  }
  c.restore();
  return { mx, my, px0, px1, py0, py1, x, y, w, h };
}
function gridTicks(min, max) {
  const span = max - min, out = [];
  const step = span > 10 ? 2 : span > 5 ? 1 : 0.5;
  for (let v = Math.ceil(min / step) * step; v <= max + 1e-9; v += step) out.push(Math.round(v * 100) / 100);
  return out;
}
export function fmtShort(v) {
  const r = Math.round(v * 100) / 100;
  return String(r).replace('.', ',').replace('-', '−');
}

/** Blok diyagramı kutusu */
export function block(E, x, y, w, h, label, opts = {}) {
  const c = E.ctx; const color = opts.color || E.accent;
  const alpha = opts.alpha ?? 1; if (alpha <= 0.001) return;
  c.save(); c.globalAlpha *= alpha;
  if (opts.glow) { c.shadowColor = color; c.shadowBlur = opts.glow; }
  D.panel(c, x, y, w, h, {
    fill: opts.fill || 'rgba(10,17,32,0.94)', stroke: opts.stroke || withAlpha(color, opts.active ? 0.95 : 0.55),
    r: opts.r ?? 14, lw: opts.active ? 3 : 2,
  });
  c.restore();
  c.save(); c.globalAlpha *= alpha;
  D.text(c, label, x + w / 2, y + h / 2 + (opts.sub ? -8 : 6), { size: opts.size || 22, family: opts.family || 'display', weight: 600, color: opts.textColor || '#f5f8fd', align: 'center', maxWidth: w - 14 });
  if (opts.sub) D.text(c, opts.sub, x + w / 2, y + h / 2 + 18, { size: opts.subSize || 14, family: 'mono', weight: 500, color: withAlpha(color, 0.78), align: 'center', maxWidth: w - 12 });
  c.restore();
}

/** Toplama düğümü (daire) */
export function sumNode(E, x, y, r = 20, opts = {}) {
  const c = E.ctx;
  D.circle(c, x, y, r, { fill: 'rgba(9,15,28,0.96)', stroke: opts.color || 'rgba(235,244,255,0.8)', lw: 2.4 });
  if (opts.signs) {
    opts.signs.forEach(([sx, sy, s]) => D.text(c, s, x + sx * r * 0.55, y + sy * r * 0.55 + 6, { size: 17, family: 'mono', weight: 700, color: opts.color || '#e8f1fc', align: 'center' }));
  }
}

/** Poligon yol üzerinde s∈[0,1] noktası */
export function along(pts, s) {
  let total = 0; const lens = [];
  for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); lens.push(l); total += l; }
  let d = clamp(s, 0, 1) * total;
  for (let i = 0; i < lens.length; i++) {
    if (d <= lens[i] || i === lens.length - 1) {
      const f = lens[i] > 0 ? clamp(d / lens[i], 0, 1) : 0;
      const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
      return { x: lerp(x1, x2, f), y: lerp(y1, y2, f), ang: Math.atan2(y2 - y1, x2 - x1) };
    }
    d -= lens[i];
  }
  const p = pts[pts.length - 1]; return { x: p[0], y: p[1], ang: 0 };
}

/** Yol çizgisi + üzerinde akan parlak noktalar (canlı dinamizm) */
export function flow(E, pts, opts = {}) {
  const c = E.ctx; const { color = E.accent2, lw = 2.4, count = 5, speed = 0.22, size = 5.5, alpha = 1, dash = null, phase = 0, glow = 0, tail = true } = opts;
  if (alpha <= 0.001) return;
  c.save(); c.globalAlpha *= alpha;
  c.strokeStyle = withAlpha(color, 0.5); c.lineWidth = lw; c.lineJoin = 'round'; c.lineCap = 'round';
  if (dash) c.setLineDash(dash); if (glow) { c.shadowColor = color; c.shadowBlur = glow; }
  c.beginPath(); pts.forEach((p, i) => (i === 0 ? c.moveTo(p[0], p[1]) : c.lineTo(p[0], p[1]))); c.stroke();
  c.restore();
  if (count > 0) {
    for (let i = 0; i < count; i++) {
      const s = mod(E.clock * speed + i / count + phase, 1);
      const p = along(pts, s);
      const fade = Math.min(1, s * 9, (1 - s) * 9);
      if (tail) {
        for (let k = 1; k <= 3; k++) {
          const q = along(pts, mod(s - k * 0.018, 1));
          D.glowDot(c, q.x, q.y, size * (1 - k * 0.22), color, 8, alpha * fade * 0.34 / k);
        }
      }
      D.glowDot(c, p.x, p.y, size, color, 14, alpha * fade);
    }
  }
}

/** Tarihsel/gerçek fotoğraf kartı (Ken Burns + atıf çipi) */
export function photo(E, rel, x, y, w, h, opts = {}) {
  D.photoCard(E.ctx, rel, x, y, w, h, {
    accent: opts.accent || E.accent, alpha: opts.alpha ?? 1, t: E.t, badge: opts.badge || null, caption: opts.caption || null,
    alignY: opts.alignY ?? 0.35, kenBurns: opts.kenBurns ?? 0.045, tint: opts.tint ?? 0.12, stroke: opts.stroke || 'rgba(255,255,255,0.24)', r: opts.r ?? 16,
  });
}

/** Akan zaman/frekans grafiği için ikinci mertebe basamak cevabı üretici */
export function secondOrderStep(zeta, wn, tMax = 8, n = 240) {
  const ts = [], ys = [];
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * tMax;
    let y;
    if (zeta < 0.999) {
      const wd = wn * Math.sqrt(1 - zeta * zeta);
      y = 1 - Math.exp(-zeta * wn * t) * (Math.cos(wd * t) + (zeta * wn / wd) * Math.sin(wd * t));
    } else if (zeta < 1.001) {
      y = 1 - Math.exp(-wn * t) * (1 + wn * t);
    } else {
      const b = wn * Math.sqrt(zeta * zeta - 1);
      const r1 = -zeta * wn + b, r2 = -zeta * wn - b;
      y = 1 + (r2 * Math.exp(r1 * t) - r1 * Math.exp(r2 * t)) / (r1 - r2);
    }
    ts.push(t); ys.push(y);
  }
  return { ts, ys };
}

/** TF basamak cevabı (calc.tfStep sarmalı; grafik serisi olarak [t,y] döner) */
export function tfStepPts(num, den, tEnd = 8, h = 0.004) {
  const { ts, ys } = tfStep(num, den, tEnd, h);
  return ts.map((t, i) => [t, ys[i]]);
}

/** Açık çevrim frekans yanıtı (polinomlarla): w log aralığında { ws, magDb, phDeg } */
export function bodePts(num, den, wMin = 0.01, wMax = 100, n = 400) {
  const ws = [], magDb = [], phDeg = [];
  for (let i = 0; i <= n; i++) {
    const w = wMin * Math.pow(wMax / wMin, i / n);
    const z = freqEval(num, den, w);
    ws.push(w); magDb.push(20 * Math.log10(Math.max(1e-12, cabsOf(z)))); phDeg.push(unwrapDeg(z, ws.length > 1 ? phDeg[phDeg.length - 1] : null));
  }
  return { ws, magDb, phDeg };
}
function cabsOf(z) { return Math.hypot(z.re, z.im); }
function unwrapDeg(z, prev) {
  let d = (Math.atan2(z.im, z.re) * 180) / Math.PI;
  if (prev !== null) { while (d - prev > 180) d -= 360; while (d - prev < -180) d += 360; }
  return d;
}

/** Küçük onay işareti / çarpı */
export function tick(E, x, y, ok = true, color = null) {
  const c = E.ctx; const col = color || (ok ? '#6ee7a8' : '#ff7a8a');
  D.circle(c, x, y, 13, { fill: withAlpha(col, 0.14), stroke: withAlpha(col, 0.6), lw: 1.8 });
  if (ok) { D.line(c, x - 5.5, y, x - 1.5, y + 4.5, { color: col, lw: 2.6 }); D.line(c, x - 1.5, y + 4.5, x + 6, y - 5, { color: col, lw: 2.6 }); }
  else { D.line(c, x - 4.5, y - 4.5, x + 4.5, y + 4.5, { color: col, lw: 2.6 }); D.line(c, x - 4.5, y + 4.5, x + 4.5, y - 4.5, { color: col, lw: 2.6 }); }
}

/** Kök yer eğrisi dalları: K ∈ [0, kMax] için süreklilik eşlemeli kök dizileri */
export function locusBranches(num, den, kMax, steps = 150) {
  const n = den.length - 1;
  const branches = Array.from({ length: n }, () => []);
  let prev = rootLocusAt(num, den, 0).slice().sort((a, b) => a.im - b.im || a.re - b.re);
  prev.forEach((r, i) => branches[i].push([r.re, r.im]));
  for (let i = 1; i <= steps; i++) {
    const k = Math.pow(i / steps, 1.8) * kMax;
    const rr = rootLocusAt(num, den, k).slice();
    const used = new Array(rr.length).fill(false);
    const next = new Array(n);
    for (let b = 0; b < n; b++) {
      let best = -1, bd = Infinity;
      for (let j = 0; j < rr.length; j++) {
        if (used[j]) continue;
        const d = Math.hypot(rr[j].re - prev[b].re, rr[j].im - prev[b].im);
        if (d < bd) { bd = d; best = j; }
      }
      used[best] = true; next[b] = rr[best];
    }
    next.forEach((r, b) => branches[b].push([r.re, r.im]));
    prev = next;
  }
  return branches;
}

export { tfStep, polyRoots, rootLocusAt, freqEval, polyFromRoots, stepMetrics, rk4 };
export const draw = D;
