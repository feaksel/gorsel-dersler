// ---------------------------------------------------------------------------
// rf-common.js — RF sahneleri için ortak yardımcılar:
// gerçek Smith chart dönüşümü (Γ = (z−1)/(z+1)), dB ölçekli kutupsal hüzme
// desenleri, blok diyagramlar, akan sinyal yardımcıları.
// ---------------------------------------------------------------------------
import * as D from '../engine/draw.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, tag, arrow, glowDot } = D;

export const db10 = (ratio) => 10 * Math.log10(Math.max(1e-12, ratio));
export const db20 = (ratio) => 20 * Math.log10(Math.max(1e-12, ratio));
export const toLin = (db) => Math.pow(10, db / 10);
export const toLinV = (db) => Math.pow(10, db / 20);

/** Normalize z = r + jx → Γ = (z−1)/(z+1) */
export function gammaOfZ(r, x) {
  const den = (r + 1) * (r + 1) + x * x;
  return { re: (r * r + x * x - 1) / den, im: (2 * x) / den };
}
/** Γ → normalize z */
export function zOfGamma(re, im) {
  const den = (1 - re) * (1 - re) + im * im;
  return { r: (1 - re * re - im * im) / den, x: (2 * im) / den };
}
export function gammaMag(re, im) { return Math.hypot(re, im); }
export function vswrOfGamma(re, im) {
  const g = Math.min(0.9999, gammaMag(re, im));
  return (1 + g) / (1 - g);
}

/**
 * Smith chart ızgarası (gerçek koordinat dönüşümüyle).
 * opts: rVals, xVals, reveal (0..1), labels (bool), highlightR, highlightX,
 *       labelSize, gridAlpha, mainAlpha, rLabelSide
 */
export function drawSmithGrid(ctx, cx, cy, R, opts = {}) {
  const {
    accent = '#7cc4ff', accent2 = '#b48cff', rVals = [0.2, 0.5, 1, 2, 5], xVals = [0.2, 0.5, 1, 2, 5],
    reveal = 1, labels = true, highlightR = null, highlightX = null, alpha = 1,
    rLabelSize = 11, disk = true, showMatch = true,
  } = opts;
  const rev = clamp(reveal);
  ctx.save();
  ctx.globalAlpha *= alpha;
  if (disk) {
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU);
    const bg = ctx.createRadialGradient(cx - R * 0.2, cy - R * 0.25, R * 0.1, cx, cy, R);
    bg.addColorStop(0, 'rgba(13,22,40,0.72)'); bg.addColorStop(1, 'rgba(5,10,20,0.82)');
    ctx.fillStyle = bg; ctx.fill();
  }
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip();
  const maxAng = rev * TAU;
  // Sabit r çemberleri: merkez (r/(1+r), 0), yarıçap 1/(1+r)
  rVals.forEach((r) => {
    const gcx = cx + (r / (1 + r)) * R, rr = R / (1 + r);
    const isH = highlightR !== null && Math.abs(r - highlightR) < 1e-6;
    ctx.beginPath();
    ctx.arc(gcx, cy, rr, -Math.PI / 2, -Math.PI / 2 + maxAng);
    ctx.strokeStyle = isH ? withAlpha(accent, 0.92) : withAlpha(accent, 0.22);
    ctx.lineWidth = isH ? 3 : 1.15;
    ctx.stroke();
  });
  // Sabit x yayları: Γ(r,x) eğrisi, r: 0→∞, x sabit
  xVals.forEach((xv) => {
    [xv, -xv].forEach((x) => {
      const isH = highlightX !== null && Math.abs(x - highlightX) < 1e-6;
      ctx.beginPath();
      let started = false;
      const steps = 88;
      const count = Math.max(2, Math.round(steps * rev));
      for (let k = 0; k <= count; k++) {
        const u = k / steps;
        const r = u >= 0.988 ? 1e4 : Math.tan(u * Math.PI * 0.496) * 2.0;
        const g = gammaOfZ(r, x);
        const px = cx + g.re * R, py = cy - g.im * R;
        if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = isH ? withAlpha(x > 0 ? accent2 : '#7dd3fc', 0.95) : withAlpha(x > 0 ? accent2 : '#7dd3fc', x > 0 ? 0.32 : 0.25);
      ctx.lineWidth = isH ? 2.8 : 1.05;
      ctx.stroke();
    });
  });
  // Reel eksen
  ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx - R + 2 * R * rev, cy);
  ctx.strokeStyle = withAlpha('#e8f2ff', 0.34); ctx.lineWidth = 1.2; ctx.stroke();
  ctx.restore();

  // Birim çember
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU);
  ctx.strokeStyle = withAlpha('#e2eeff', 0.6); ctx.lineWidth = 1.8; ctx.stroke();
  // Açı tikleri
  for (let deg = -180; deg < 180; deg += 15) {
    const a = (deg * Math.PI) / 180;
    const r1 = R + 6, r2 = R + (deg % 45 === 0 ? 15 : 10);
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
    ctx.strokeStyle = withAlpha(accent, deg % 45 === 0 ? 0.5 : 0.25);
    ctx.lineWidth = 1.1; ctx.stroke();
  }
  if (showMatch) {
    circle(ctx, cx, cy, 3.6, { fill: '#f6f9ff' });
    text(ctx, '50 Ω', cx, cy + 20, { size: rLabelSize - 1.5, family: 'mono', weight: 600, color: 'rgba(236,244,255,0.78)', align: 'center' });
  }
  if (labels && rev > 0.75) {
    // r etiketleri (reel eksenin biraz solunda/üstünde)
    rVals.forEach((r) => {
      const px = cx + (r / (1 + r)) * R;
      text(ctx, String(r).replace('.', ','), px, cy - 7, { size: rLabelSize, family: 'mono', weight: 600, color: withAlpha(accent, 0.85), align: 'center' });
    });
    // x etiketleri
    xVals.forEach((xv) => {
      const g = gammaOfZ(0.02, xv);
      const px = cx + g.re * R, py = cy - g.im * R;
      text(ctx, `+j${String(xv).replace('.', ',')}`, px + 8, py - 2, { size: rLabelSize, family: 'mono', color: withAlpha(accent2, 0.8) });
      const g2 = gammaOfZ(0.02, -xv);
      text(ctx, `−j${String(xv).replace('.', ',')}`, cx + g2.re * R + 8, cy - g2.im * R + 12, { size: rLabelSize, family: 'mono', color: withAlpha('#7dd3fc', 0.75) });
    });
    text(ctx, 'r = 0 (saf reaktans)', cx - R * 0.5, cy - R * 0.63, { size: rLabelSize - 1, family: 'mono', color: 'rgba(210,226,248,0.55)', align: 'center' });
    text(ctx, '−1 kısa', cx - R, cy + 24, { size: rLabelSize, family: 'mono', color: withAlpha(accent2, 0.85), align: 'center' });
    text(ctx, '+1 açık', cx + R, cy + 24, { size: rLabelSize, family: 'mono', color: 'rgba(255,209,102,0.88)', align: 'center' });
  }
  ctx.restore();
}

/** Normalize z noktasını Smith chart üzerine çizer. */
export function smithPoint(ctx, cx, cy, R, r, x, opts = {}) {
  const { color = '#7cc4ff', label = null, labelOff = [14, -12], radius = 6, pulse = 0, alpha = 1 } = opts;
  const g = gammaOfZ(r, x);
  const px = cx + g.re * R, py = cy - g.im * R;
  if (alpha <= 0.001) return { px, py, g };
  if (pulse > 0) circle(ctx, px, py, radius + 7 + pulse * 10, { stroke: withAlpha(color, 0.5 * (1 - pulse)), lw: 2 });
  glowDot(ctx, px, py, radius, color, 16, alpha);
  circle(ctx, px, py, radius + 5, { stroke: withAlpha(color, 0.55), lw: 1.4, alpha });
  if (label) {
    tag(ctx, px + labelOff[0], py + labelOff[1], label, {
      color: '#07101a', bg: color, size: 11.5, weight: 700, padX: 8, padY: 4, r: 6, alpha, upper: false,
    });
  }
  return { px, py, g };
}

/** Smith chart üzerinde polyline çizer (noktalar r,x). */
export function smithPath(ctx, cx, cy, R, pts, opts = {}) {
  const { color = '#7cc4ff', lw = 2.6, dash = null, alpha = 1, progress = 1, glow = 10 } = opts;
  if (alpha <= 0.001 || !pts.length) return;
  const n = Math.max(2, Math.round(pts.length * clamp(progress)));
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (dash) ctx.setLineDash(dash);
  if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const g = gammaOfZ(pts[i][0], pts[i][1]);
    const px = cx + g.re * R, py = cy - g.im * R;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.restore();
}

/**
 * dB ölçekli kutupsal hüzme deseni.
 * patternDb(phiDeg) → dB (maksimum 0 dB). phi=0 yukarıdır (broadside); +sağ, −sol.
 * opts: range (dB, varsayılan 40), rings [0,-10,-20,-30], stepDeg, color, fillAlpha,
 *       angleLabels (bool), labelEvery (30), lw, highlightBeam (açı, opsiyonel)
 */
export function drawPolarPattern(ctx, cx, cy, R, patternDb, opts = {}) {
  const {
    color = '#7cc4ff', color2 = '#b48cff', range = 40, rings = [0, -10, -20, -30], stepDeg = 2,
    alpha = 1, fillAlpha = 0.16, lw = 2.4, angleLabels = true, labelEvery = 30, ringLabels = true,
    gridAlpha = 0.16, reveal = 1, clipCircle = true, scale = 1, centerLabel = null,
  } = opts;
  if (alpha <= 0.001) return;
  const RR = R * scale;
  ctx.save();
  ctx.globalAlpha *= alpha;
  // Zemin
  if (clipCircle) {
    ctx.beginPath(); ctx.arc(cx, cy, RR, 0, TAU);
    ctx.fillStyle = 'rgba(5,10,20,0.62)'; ctx.fill();
  }
  // Halkalar
  rings.forEach((db) => {
    const rr = RR * clamp(1 + db / range, 0, 1);
    circle(ctx, cx, cy, rr, { stroke: withAlpha('#dfeeff', db === 0 ? 0.42 : gridAlpha), lw: db === 0 ? 1.6 : 1 });
    if (ringLabels && db < 0) {
      text(ctx, `${db} dB`, cx + 6, cy - rr + 13, { size: 9.6, family: 'mono', weight: 500, color: 'rgba(206,224,246,0.55)' });
    }
  });
  if (ringLabels) text(ctx, '0 dB', cx + 6, cy - RR + 14, { size: 10, family: 'mono', weight: 600, color: withAlpha(color, 0.82) });
  // Açı ışınları
  for (let a = 0; a < 360; a += labelEvery) {
    const rad = ((a - 90) * Math.PI) / 180;
    const isMain = a % 90 === 0;
    line(ctx, cx, cy, cx + Math.cos(rad) * RR, cy + Math.sin(rad) * RR, { color: withAlpha('#dfeeff', isMain ? 0.22 : 0.1), lw: isMain ? 1.2 : 0.9 });
    if (angleLabels) {
      const lx = cx + Math.cos(rad) * (RR + 18), ly = cy + Math.sin(rad) * (RR + 18);
      let lab;
      if (a === 0) lab = '0°';
      else if (a === 90) lab = '90°';
      else if (a === 180) lab = '±180°';
      else if (a === 270) lab = '−90°';
      else lab = a < 180 ? `${a}°` : `−${360 - a}°`;
      text(ctx, lab, lx, ly, { size: 10.5, family: 'mono', weight: isMain ? 600 : 500, color: isMain ? 'rgba(222,236,252,0.8)' : 'rgba(200,218,242,0.48)', align: 'center', baseline: 'middle' });
    }
  }
  // Desen eğrisi: phi=0 yukarı, saat yönü pozitif
  const pts = [];
  const steps = Math.round(360 / stepDeg);
  const nShow = Math.max(2, Math.round(steps * clamp(reveal)));
  for (let i = 0; i <= nShow; i++) {
    const deg = (i * stepDeg) % 360;
    const db = clamp(patternDb(deg), -range, 0);
    const rr = RR * (1 + db / range);
    const rad = ((deg - 90) * Math.PI) / 180;
    pts.push([cx + Math.cos(rad) * rr, cy + Math.sin(rad) * rr]);
  }
  if (pts.length > 2) {
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, RR);
    grad.addColorStop(0, withAlpha(color2, fillAlpha * 0.65));
    grad.addColorStop(1, withAlpha(color, fillAlpha));
    ctx.beginPath();
    pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
    ctx.closePath();
    ctx.fillStyle = grad; ctx.fill();
    ctx.beginPath();
    pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
    ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.shadowColor = color; ctx.shadowBlur = 14; ctx.stroke();
    ctx.shadowBlur = 0;
  }
  circle(ctx, cx, cy, 4, { fill: '#f5f9ff' });
  if (centerLabel) text(ctx, centerLabel, cx, cy + RR + 40, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.55)', align: 'center' });
  ctx.restore();
}

/** Akan noktalar: pathFn(s) → [x,y], s ∈ [0,1] */
export function flowDots(ctx, pathFn, t, opts = {}) {
  const { count = 6, speed = 0.25, size = 4, color = '#7cc4ff', alpha = 1, offset = 0, tail = 2, colors = null } = opts;
  if (alpha <= 0.001) return;
  for (let i = 0; i < count; i++) {
    const s = mod(t * speed + i / count + offset, 1);
    const [x, y] = pathFn(s);
    const fade = Math.min(1, s * 10, (1 - s) * 10);
    const col = colors ? colors[i % colors.length] : color;
    if (tail > 0) {
      for (let k = 1; k <= tail; k++) {
        const s2 = s - k * 0.018;
        if (s2 < 0) continue;
        const [tx, ty] = pathFn(s2);
        circle(ctx, tx, ty, size * (1 - k / (tail + 2)), { fill: col, alpha: alpha * fade * 0.35 * (1 - k / (tail + 1)) });
      }
    }
    glowDot(ctx, x, y, size, col, 12, alpha * fade);
  }
}

/** Blok kutusu */
export function block(ctx, x, y, w, h, title, sub = '', opts = {}) {
  const { color = '#7cc4ff', active = 1, alpha = 1, r = 14, titleSize = 16, subSize = 11.5, fill = null, icon = null, bold = false } = opts;
  if (alpha <= 0.001) return;
  panel(ctx, x, y, w, h, {
    r, alpha,
    fill: fill || (active > 0.5 ? D.mix('#0b1424', color, 0.1 + 0.08 * active) : 'rgba(9,15,27,0.72)'),
    stroke: withAlpha(color, 0.2 + 0.45 * active),
    lw: active > 0.5 ? 1.8 : 1.2,
    shadow: active > 0.7,
  });
  ctx.save(); ctx.globalAlpha *= alpha;
  roundRect(ctx, x + 12, y + 12, 4, h - 24, 2); ctx.fillStyle = withAlpha(color, 0.5 + 0.5 * active); ctx.fill();
  if (icon) icon(ctx, x + w - 30, y + h / 2, color, alpha);
  text(ctx, title, x + 26, y + (sub ? h / 2 - 7 : h / 2 + 1), {
    size: titleSize, family: 'display', weight: 600, color: active > 0.5 ? '#f7fafe' : 'rgba(236,244,254,0.8)', baseline: 'middle',
  });
  if (sub) text(ctx, sub, x + 26, y + h / 2 + 14, { size: subSize, family: 'mono', color: withAlpha(color, 0.55 + 0.4 * active), baseline: 'middle' });
  ctx.restore();
}

/** Fotoğraf + köşe kredisi */
export function photoWithCredit(ctx, rel, x, y, w, h, credit, opts = {}) {
  D.photoCard(ctx, rel, x, y, w, h, opts);
  if (credit) {
    ctx.save();
    ctx.globalAlpha *= (opts.alpha ?? 1) * 0.94;
    const cy = y + h - (opts.caption ? 42 : 26);
    const tw = Math.min(w - 16, D.measureText(ctx, credit, { size: 9.2, family: 'mono' }) + 16);
    panel(ctx, x + 8, cy, tw, 19, { fill: 'rgba(5,9,17,0.82)', stroke: 'rgba(255,255,255,0.13)', r: 6, lw: 1 });
    text(ctx, credit, x + 15, cy + 13, { size: 9.2, family: 'mono', weight: 500, color: 'rgba(228,238,252,0.84)', maxWidth: w - 30 });
    ctx.restore();
  }
}

/** Zamanla değişen yuvarlatılmış sayı biçimlendirici */
export const fmt = (v, d = 1) => Number(v).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });

/** Sahnelerde sık kullanılan canlı eğri çizici (dB bant geçiren filtre yanıtı vb.) */
export function responseCurve(ctx, x, y, w, h, fn, opts = {}) {
  const { color = '#7cc4ff', lw = 2.6, alpha = 1, xMin = 0, xMax = 1, yMin = 0, yMax = 1, dash = null, fill = null, samples = 180, glow = 0 } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.beginPath();
  for (let i = 0; i <= samples; i++) {
    const u = i / samples;
    const fv = fn(lerp(xMin, xMax, u), u);
    const px = x + u * w;
    const py = y + h - clamp((fv - yMin) / (yMax - yMin), 0, 1) * h;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  if (fill) {
    ctx.save();
    ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath();
    ctx.fillStyle = fill; ctx.fill();
    ctx.restore();
  }
  ctx.beginPath();
  for (let i = 0; i <= samples; i++) {
    const u = i / samples;
    const fv = fn(lerp(xMin, xMax, u), u);
    const px = x + u * w;
    const py = y + h - clamp((fv - yMin) / (yMax - yMin), 0, 1) * h;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (dash) ctx.setLineDash(dash);
  if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
  ctx.stroke();
  ctx.restore();
}

/** Saha/çizim güvenli alan çerçevesi (debug amaçlı değil; ince HUD köşeleri) */
export function hudCorners(ctx, x, y, w, h, color, alpha = 0.35) {
  const L = 14;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = color; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
  ctx.beginPath();
  [[x, y + L, x, y, x + L, y], [x + w - L, y, x + w, y, x + w, y + L], [x + w, y + h - L, x + w, y + h, x + w - L, y + h], [x + L, y + h, x, y + h, x, y + h - L]].forEach(([a, b, c2, d, e, f]) => { ctx.moveTo(a, b); ctx.lineTo(c2, d); ctx.lineTo(e, f); });
  ctx.stroke(); ctx.restore();
}

export { D, TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, tag, arrow, glowDot };
