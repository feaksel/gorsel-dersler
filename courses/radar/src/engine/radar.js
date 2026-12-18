// ---------------------------------------------------------------------------
// radar.js — Radar ansiklopedisi için ortak sahne motifleri (gemi, uçak, PPI,
// anten deseni, blok diyagram, denklem kartı, KPI, karşılaştırma çubukları)
// ---------------------------------------------------------------------------
import * as D from './draw.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand, text, paragraph, roundRect, panel, line, circle, glowDot, tag, arrow, plot, bars } = D;

export const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
export const sx = (u, a, b) => clamp((u - a) / (b - a), 0, 1);
export const fade = (u, a, len = 0.08) => appear(u, a, len);

// --- Durum / etiket ---------------------------------------------------------
export function kpi(ctx, x, y, w, h, label, value, sub, color, opts = {}) {
  const { alpha = 1, valueSize = 27, accentBg = false } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  panel(ctx, x, y, w, h, { fill: accentBg ? withAlpha(color, 0.12) : 'rgba(9,15,27,0.78)', stroke: withAlpha(color, 0.28), r: 16 });
  roundRect(ctx, x + 14, y + 14, 4, 15, 2); ctx.fillStyle = color; ctx.fill();
  text(ctx, label, x + 26, y + 27, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(color, 0.92), ls: 0.8 });
  text(ctx, value, x + 16, y + 27 + valueSize + 8, { size: valueSize, family: 'display', weight: 600, color: '#f7f9fd', maxWidth: w - 32 });
  if (sub) text(ctx, sub, x + 16, y + h - 15, { size: 11.5, family: 'mono', color: 'rgba(214,228,246,0.62)', maxWidth: w - 32 });
  ctx.restore();
}

export function eqBox(ctx, x, y, w, h, label, formula, sub, color, opts = {}) {
  const { alpha = 1, formulaSize = 26, sub2 = null, accent = null } = opts;
  if (alpha <= 0.001) return;
  const col = accent || color;
  ctx.save();
  ctx.globalAlpha *= alpha;
  panel(ctx, x, y, w, h, { fill: 'rgba(7,13,24,0.82)', stroke: withAlpha(col, 0.28), r: 18 });
  if (label) {
    roundRect(ctx, x + 18, y + 16, 4, 14, 2); ctx.fillStyle = col; ctx.fill();
    text(ctx, label, x + 30, y + 28, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(col, 0.95), ls: 1.0 });
  }
  const fy = label ? y + 28 + formulaSize + 18 : y + h / 2 + formulaSize * 0.36;
  text(ctx, formula, x + w / 2, fy, { size: formulaSize, family: 'mono', weight: 600, color: '#f7f9fd', align: 'center', maxWidth: w - 30 });
  if (sub) paragraph(ctx, sub, x + 20, fy + 26, w - 40, { size: 13.5, family: 'body', color: 'rgba(216,229,246,0.72)', lh: 1.42, maxLines: 3 });
  if (sub2) text(ctx, sub2, x + 20, y + h - 16, { size: 12, family: 'mono', color: withAlpha(col, 0.85) });
  ctx.restore();
}

export function chip(ctx, x, y, str, color, opts = {}) {
  return tag(ctx, x, y, str, { color, bg: withAlpha(color, 0.12), border: withAlpha(color, 0.34), size: 12.5, upper: true, ls: 0.7, ...opts });
}

export function block(ctx, x, y, w, h, title, sub, color, opts = {}) {
  const { alpha = 1, active = 1, num = null, fill = null, r = 14, titleSize = 15, subSize = 11.5 } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  panel(ctx, x, y, w, h, {
    fill: fill || withAlpha('#0a1220', 0.78 + 0.12 * active),
    stroke: withAlpha(color, 0.25 + 0.5 * active), r, lw: 1.4 + active * 0.8,
  });
  if (active > 0.05) { ctx.save(); ctx.shadowColor = color; ctx.shadowBlur = 18 * active; roundRect(ctx, x + 1, y + 1, w - 2, h - 2, r - 1); ctx.strokeStyle = withAlpha(color, 0.25 * active); ctx.stroke(); ctx.restore(); }
  if (num !== null) {
    circle(ctx, x + 22, y + h / 2, 11, { fill: withAlpha(color, 0.18), stroke: withAlpha(color, 0.6), lw: 1.2 });
    text(ctx, String(num), x + 22, y + h / 2 + 1, { size: 11.5, family: 'mono', weight: 700, color, align: 'center', baseline: 'middle' });
  }
  const tx = num !== null ? x + 42 : x + 14;
  const ty = sub ? y + h / 2 - 5 : y + h / 2 + 5;
  text(ctx, title, tx, ty, { size: titleSize, family: 'display', weight: 600, color: '#f4f8fe', maxWidth: w - (num !== null ? 54 : 28) });
  if (sub) text(ctx, sub, tx, ty + 19, { size: subSize, family: 'mono', color: 'rgba(206,222,244,0.68)', maxWidth: w - (num !== null ? 54 : 28) });
  ctx.restore();
}

export function hBars(ctx, x, y, w, items, opts = {}) {
  const { rowH = 44, max = Math.max(...items.map((i) => i.value), 1e-9), alpha = 1, labelW = 0.36, valueFmt = (v) => String(v), barH = 14, color = '#5ad7e8' } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  const lw = w * labelW;
  const bx = x + lw + 12;
  const bw = w - lw - 86;
  items.forEach((it, i) => {
    const yy = y + i * rowH;
    const col = it.color || color;
    text(ctx, it.label, x, yy + barH - 1, { size: 13, family: 'mono', color: 'rgba(224,235,250,0.86)', weight: 500, maxWidth: lw });
    roundRect(ctx, bx, yy, bw, barH, 5); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    const frac = clamp(it.value / max);
    const g = ctx.createLinearGradient(bx, 0, bx + bw, 0);
    g.addColorStop(0, withAlpha(col, 0.55)); g.addColorStop(1, col);
    roundRect(ctx, bx, yy, Math.max(4, bw * frac), barH, 5); ctx.fillStyle = g; ctx.fill();
    text(ctx, it.text ?? valueFmt(it.value), x + w, yy + barH - 1, { size: 12.5, family: 'mono', color: col, align: 'right', weight: 600 });
    if (it.sub) text(ctx, it.sub, x, yy + barH + 15, { size: 10.5, family: 'mono', color: 'rgba(200,216,238,0.5)' });
  });
  ctx.restore();
}

// --- Gemi / uçak / füze ikonları ------------------------------------------
export function shipSide(ctx, x, y, s, col, opts = {}) {
  const { alpha = 1, radarOn = true, t = 0, label = null, glow = 0 } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x, y); ctx.scale(s, s);
  if (glow) { ctx.shadowColor = col; ctx.shadowBlur = glow; }
  // Gövde
  ctx.beginPath();
  ctx.moveTo(-108, 10); ctx.lineTo(-98, 30); ctx.lineTo(86, 30); ctx.lineTo(118, 8); ctx.lineTo(96, 14); ctx.lineTo(78, 6);
  ctx.lineTo(-78, 6); ctx.closePath();
  ctx.fillStyle = 'rgba(9,16,30,0.95)'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.shadowBlur = 0;
  // Üst yapı
  roundRect(ctx, -38, -26, 76, 32, 5); ctx.fillStyle = 'rgba(11,20,36,0.96)'; ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.85); ctx.lineWidth = 1.8; ctx.stroke();
  roundRect(ctx, -14, -44, 32, 20, 4); ctx.fillStyle = 'rgba(11,20,36,0.96)'; ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.8); ctx.lineWidth = 1.7; ctx.stroke();
  // Direk
  line(ctx, 0, -44, 0, -78, { color: col, lw: 2.4 });
  line(ctx, -16, -58, 16, -58, { color: withAlpha(col, 0.8), lw: 1.8 });
  // Radar paneli / dönen anten
  const rot = radarOn ? Math.cos(t * 1.4) : 1;
  roundRect(ctx, -15 + rot * 4, -88, 30 * Math.max(0.3, Math.abs(rot) * 0.6 + 0.4), 12, 3);
  ctx.fillStyle = withAlpha(col, radarOn ? 0.92 : 0.35); ctx.fill();
  if (radarOn) { ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 14; ctx.fillStyle = withAlpha(col, 0.35); ctx.fill(); ctx.restore(); }
  // Pencere/köprü noktaları
  for (let i = 0; i < 4; i++) circle(ctx, -26 + i * 16, -10, 1.6, { fill: withAlpha('#bde9ff', 0.55) });
  // Deniz çizgisi
  ctx.beginPath();
  for (let i = -130; i <= 130; i += 6) {
    const yy = 35 + Math.sin(i * 0.11 + t * 2.2) * 2.2 + Math.sin(i * 0.23 - t * 1.4) * 1.2;
    if (i === -130) ctx.moveTo(i, yy); else ctx.lineTo(i, yy);
  }
  ctx.strokeStyle = withAlpha(col, 0.42); ctx.lineWidth = 1.4; ctx.stroke();
  // İkinci dalga
  ctx.beginPath();
  for (let i = -118; i <= 122; i += 8) {
    const yy = 44 + Math.sin(i * 0.09 + t * 1.7 + 1.2) * 2.0;
    if (i === -118) ctx.moveTo(i, yy); else ctx.lineTo(i, yy);
  }
  ctx.strokeStyle = withAlpha(col, 0.2); ctx.lineWidth = 1.1; ctx.stroke();
  if (label) text(ctx, label, 0, 66, { size: 12, family: 'mono', color: withAlpha(col, 0.85), align: 'center', weight: 600 });
  ctx.restore();
}

export function shipTop(ctx, x, y, s, col, opts = {}) {
  const { alpha = 1, angle = 0, label = null, radar = false, t = 0, fill = 'rgba(9,17,31,0.95)' } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.rotate(angle); ctx.scale(s, s);
  // Gövde (baş yukarıda)
  ctx.beginPath();
  ctx.moveTo(0, -74); ctx.quadraticCurveTo(18, -46, 19, -6); ctx.lineTo(16, 52); ctx.lineTo(9, 64); ctx.lineTo(-9, 64); ctx.lineTo(-16, 52); ctx.lineTo(-19, -6); ctx.quadraticCurveTo(-18, -46, 0, -74); ctx.closePath();
  ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.85); ctx.lineWidth = 2; ctx.stroke();
  // Üst yapı
  roundRect(ctx, -10, -20, 20, 34, 4); ctx.fillStyle = withAlpha(col, 0.14); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.55); ctx.lineWidth = 1.3; ctx.stroke();
  line(ctx, 0, 14, 0, 42, { color: withAlpha(col, 0.4), lw: 1.2, dash: [3, 4] });
  // Radar / köprü noktası
  circle(ctx, 0, -24, 4, { fill: col });
  if (radar) {
    for (let i = 0; i < 3; i++) {
      const p = mod(t * 0.55 + i / 3, 1);
      circle(ctx, 0, -24, 10 + p * 52, { stroke: withAlpha(col, (1 - p) * 0.45), lw: 1.6 });
    }
  }
  if (label) text(ctx, label, 0, 86, { size: 12, family: 'mono', color: withAlpha(col, 0.9), align: 'center', weight: 600 });
  ctx.restore();
}

export function jetTop(ctx, x, y, s, col, opts = {}) {
  const { alpha = 1, angle = 0, fill = 'rgba(10,18,33,0.95)' } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.rotate(angle); ctx.scale(s, s);
  ctx.beginPath();
  ctx.moveTo(34, 0); ctx.lineTo(12, -7); ctx.lineTo(-4, -8); ctx.lineTo(-20, -34); ctx.lineTo(-30, -34); ctx.lineTo(-20, -8); ctx.lineTo(-30, -8); ctx.lineTo(-40, -24); ctx.lineTo(-46, -24); ctx.lineTo(-40, -6); ctx.lineTo(-44, 0); ctx.lineTo(-40, 6); ctx.lineTo(-46, 24); ctx.lineTo(-40, 24); ctx.lineTo(-30, 8); ctx.lineTo(-20, 8); ctx.lineTo(-30, 34); ctx.lineTo(-20, 34); ctx.lineTo(-4, 8); ctx.lineTo(12, 7); ctx.closePath();
  ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.9; ctx.lineJoin = 'round'; ctx.stroke();
  // Kokpit
  ctx.beginPath(); ctx.ellipse(12, 0, 8, 3.2, 0, 0, TAU); ctx.fillStyle = withAlpha('#bde9ff', 0.55); ctx.fill();
  // egzoz
  circle(ctx, -43, 0, 2.6, { fill: col });
  ctx.restore();
}

export function droneTop(ctx, x, y, s, col, opts = {}) {
  const { alpha = 1, angle = 0 } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.rotate(angle); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(0, -22); ctx.lineTo(7, -8); ctx.lineTo(30, -2); ctx.lineTo(30, 4); ctx.lineTo(7, 8); ctx.lineTo(4, 20); ctx.lineTo(18, 26); ctx.lineTo(18, 31); ctx.lineTo(0, 25); ctx.lineTo(-18, 31); ctx.lineTo(-18, 26); ctx.lineTo(-4, 20); ctx.lineTo(-7, 8); ctx.lineTo(-30, 4); ctx.lineTo(-30, -2); ctx.lineTo(-7, -8); ctx.closePath();
  ctx.fillStyle = 'rgba(10,18,33,0.95)'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.restore();
}

export function missileTop(ctx, x, y, s, col, opts = {}) {
  const { alpha = 1, angle = 0 } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.rotate(angle); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(22, 0); ctx.lineTo(6, -4); ctx.lineTo(-18, -4); ctx.lineTo(-24, -9); ctx.lineTo(-27, -9); ctx.lineTo(-22, -3); ctx.lineTo(-28, 0); ctx.lineTo(-22, 3); ctx.lineTo(-27, 9); ctx.lineTo(-24, 9); ctx.lineTo(-18, 4); ctx.lineTo(6, 4); ctx.closePath();
  ctx.fillStyle = withAlpha(col, 0.9); ctx.fill(); ctx.strokeStyle = withAlpha('#ffffff', 0.55); ctx.lineWidth = 1; ctx.stroke();
  ctx.restore();
}

export function beamWedge(ctx, x, y, angle, halfAngle, len, col, opts = {}) {
  const { alpha = 1, fillA = 0.13, stroke = true, lw = 1.6 } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.rotate(angle);
  const g = ctx.createLinearGradient(0, 0, len, 0);
  g.addColorStop(0, withAlpha(col, fillA * 1.8)); g.addColorStop(0.7, withAlpha(col, fillA * 0.5)); g.addColorStop(1, withAlpha(col, 0));
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, len, -halfAngle, halfAngle); ctx.closePath(); ctx.fillStyle = g; ctx.fill();
  if (stroke) {
    ctx.strokeStyle = withAlpha(col, 0.35); ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(len * Math.cos(-halfAngle), len * Math.sin(-halfAngle)); ctx.moveTo(0, 0); ctx.lineTo(len * Math.cos(halfAngle), len * Math.sin(halfAngle)); ctx.stroke();
  }
  ctx.restore();
}

// --- PPI radar ekranı -------------------------------------------------------
export function scopePPI(ctx, cx, cy, R, opts = {}) {
  const { t = 0, sweep = null, blips = [], color = '#5ad7e8', rings = 4, alpha = 1, label = null, sweepSpeed = 0.85, bg = 'rgba(4,10,18,0.88)', ticks = true, sweepWidth = 0.55 } = opts;
  if (alpha <= 0.001) return;
  const sw = sweep !== null ? sweep : mod(t * sweepSpeed, 1) * TAU;
  ctx.save(); ctx.globalAlpha *= alpha;
  // Ekran zemini
  const g = ctx.createRadialGradient(cx, cy, R * 0.05, cx, cy, R);
  g.addColorStop(0, 'rgba(12,28,40,0.96)'); g.addColorStop(0.7, bg); g.addColorStop(1, 'rgba(3,8,14,0.98)');
  circle(ctx, cx, cy, R, { fill: g, stroke: withAlpha(color, 0.42), lw: 2 });
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R - 1, 0, TAU); ctx.clip();
  // Menzil halkaları
  for (let i = 1; i <= rings; i++) {
    circle(ctx, cx, cy, (R * i) / (rings + 0.25), { stroke: withAlpha(color, i === rings ? 0.22 : 0.14), lw: 1 });
  }
  // İstikamet çizgileri
  for (let a = 0; a < 12; a++) {
    const ang = (a / 12) * TAU;
    line(ctx, cx, cy, cx + Math.sin(ang) * R, cy - Math.cos(ang) * R, { color: withAlpha(color, a % 3 === 0 ? 0.16 : 0.07), lw: 1 });
  }
  // Tarama izi (sweep): arkada solan koni
  for (let i = 0; i < 26; i++) {
    const a = sw - i * 0.025;
    const a2 = a - 0.03;
    ctx.beginPath(); ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, R, a - Math.PI / 2, a2 - Math.PI / 2, true); ctx.closePath();
    ctx.fillStyle = withAlpha(color, 0.26 * Math.pow(1 - i / 26, 2.2));
    ctx.fill();
  }
  line(ctx, cx, cy, cx + Math.sin(sw) * R, cy - Math.cos(sw) * R, { color: withAlpha(color, 0.92), lw: 2.2 });
  // Blip'ler (tarama gecikmesine göre parlar)
  for (const b of blips) {
    const ang = b.a; const rr = clamp(b.r, 0, 1) * R;
    let diff = mod(sw - ang, TAU);
    const fresh = Math.exp(-diff / 0.75);
    const strength = (b.strength ?? 1) * (0.18 + 0.82 * fresh);
    if (b.alpha !== undefined && b.alpha < 0.05) continue;
    const bx = cx + Math.sin(ang) * rr, by = cy - Math.cos(ang) * rr;
    const col = b.color || color;
    glowDot(ctx, bx, by, b.size || 4, col, 16, strength * (b.alpha ?? 1));
    if (b.vect) {
      const vx = bx + Math.cos(ang) * b.vect; // yaklaşık teğetsel
      const vy = by + Math.sin(ang) * b.vect;
      line(ctx, bx, by, vx, vy, { color: withAlpha(col, 0.6 * strength), lw: 1.6 });
    }
    if (b.label) text(ctx, b.label, bx + (b.labelDx ?? 10), by + (b.labelDy ?? -8), { size: 10.5, family: 'mono', color: withAlpha(col, 0.55 + 0.4 * fresh), weight: 600 });
  }
  ctx.restore();
  // Çerçeve / etiketler
  if (ticks) for (let a = 0; a < 36; a++) {
    const ang = (a / 36) * TAU; const r1 = R + 4, r2 = R + (a % 3 === 0 ? 14 : 9);
    line(ctx, cx + Math.sin(ang) * r1, cy - Math.cos(ang) * r1, cx + Math.sin(ang) * r2, cy - Math.cos(ang) * r2, { color: withAlpha(color, a % 3 === 0 ? 0.55 : 0.25), lw: 1.2 });
  }
  if (label) tag(ctx, cx - R * 0.72, cy - R - 20, label, { color, bg: withAlpha('#07101c', 0.85), border: withAlpha(color, 0.32), size: 11, upper: true, ls: 0.8 });
  ctx.restore();
}

// --- Polar anten deseni -----------------------------------------------------
export function dbToR(db, minDb = -40) { return clamp((db - minDb) / (0 - minDb), 0, 1); }

export function polarPattern(ctx, cx, cy, R, dbFn, opts = {}) {
  const { color = '#5ad7e8', alpha = 1, minDb = -40, rings = [-10, -20, -30], fill = true, lw = 2.4, angleLabels = true, progress = 1, sweepDeg = 180, color2 = null } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  // Izgara
  circle(ctx, cx, cy, R, { stroke: withAlpha(color, 0.35), lw: 1.4 });
  for (const rd of rings) circle(ctx, cx, cy, R * dbToR(rd, minDb), { stroke: withAlpha(color, 0.14), lw: 1, dash: [3, 5] });
  const span = (sweepDeg * Math.PI) / 180;
  for (let k = -3; k <= 3; k++) {
    const ang = (k / 3) * span;
    if (Math.abs(ang) > Math.PI) continue;
    line(ctx, cx, cy, cx + Math.sin(ang) * R, cy - Math.cos(ang) * R, { color: withAlpha(color, k === 0 ? 0.28 : 0.1), lw: 1 });
    if (angleLabels && Math.abs(k) <= 3) {
      const deg = Math.round((ang * 180) / Math.PI);
      text(ctx, `${deg}°`, cx + Math.sin(ang) * (R + 16), cy - Math.cos(ang) * (R + 16) + 4, { size: 10.5, family: 'mono', color: 'rgba(210,226,246,0.55)', align: 'center' });
    }
  }
  // Desen
  const samples = 300;
  const pts = [];
  for (let i = 0; i <= samples; i++) {
    const th = -span + (2 * span * i) / samples;
    const db = clamp(dbFn(th), minDb, 0);
    const rr = R * dbToR(db, minDb) * progress;
    pts.push([cx + Math.sin(th) * rr, cy - Math.cos(th) * rr]);
  }
  if (fill) {
    ctx.beginPath(); ctx.moveTo(cx, cy);
    pts.forEach((p) => ctx.lineTo(p[0], p[1])); ctx.closePath();
    const g = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R);
    g.addColorStop(0, withAlpha(color, 0.28)); g.addColorStop(1, withAlpha(color, 0.04));
    ctx.fillStyle = g; ctx.fill();
  }
  ctx.beginPath(); pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
  ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.shadowColor = color; ctx.shadowBlur = 10; ctx.stroke(); ctx.shadowBlur = 0;
  if (color2) {
    // opsiyonel ikinci desen (örn. ağırlıksız vs ağırlıklı)
    const pts2 = [];
    for (let i = 0; i <= samples; i++) {
      const th = -span + (2 * span * i) / samples;
      const db = clamp(color2.fn ? color2.fn(th) : -40, minDb, 0);
      const rr = R * dbToR(db, minDb) * progress;
      pts2.push([cx + Math.sin(th) * rr, cy - Math.cos(th) * rr]);
    }
    ctx.beginPath(); pts2.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
    ctx.strokeStyle = color2.color || '#ffffff'; ctx.lineWidth = 1.8; ctx.setLineDash([5, 5]); ctx.stroke(); ctx.setLineDash([]);
  }
  ctx.restore();
}

// Doğrusal dizi faktörü (dB, normalize). theta ve steer radyan, d λ cinsinden.
export function arrayAfDb(theta, opts = {}) {
  const { N = 16, d = 0.5, steer = 0, taper = 'uniform', phaseErr = 0 } = opts;
  const psi = TAU * d * (Math.sin(theta) - Math.sin(steer));
  let re = 0, im = 0, sw = 0;
  for (let n = 0; n < N; n++) {
    let w = 1;
    if (taper === 'hamming') w = 0.54 - 0.46 * Math.cos((TAU * n) / Math.max(1, N - 1));
    else if (taper === 'hann') w = 0.5 - 0.5 * Math.cos((TAU * n) / Math.max(1, N - 1));
    else if (taper === 'taylor') w = Math.pow(0.5 + 0.5 * Math.cos((Math.PI * (2 * n / Math.max(1, N - 1) - 1))), 1.3);
    sw += w;
    const ph = n * psi + phaseErr * n;
    re += w * Math.cos(ph); im += w * Math.sin(ph);
  }
  const mag = Math.hypot(re, im) / Math.max(1e-9, sw);
  return 20 * Math.log10(Math.max(mag, 1e-4));
}

// --- A ölçeği / yankı izi ---------------------------------------------------
export function aScopeBase(ctx, x, y, w, h, opts = {}) {
  const { color = '#5ad7e8', alpha = 1, grid = 4, xLabel = 'menzil →', yLabel = 'genlik' } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  panel(ctx, x, y, w, h, { fill: 'rgba(4,10,18,0.82)', stroke: withAlpha(color, 0.25), r: 14 });
  const bx = x + 26, by = y + 18, bw = w - 46, bh = h - 46;
  for (let i = 1; i <= grid; i++) line(ctx, bx + (bw * i) / (grid + 1), by, bx + (bw * i) / (grid + 1), by + bh, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  for (let j = 1; j <= 2; j++) line(ctx, bx, by + (bh * j) / 3, bx + bw, by + (bh * j) / 3, { color: 'rgba(255,255,255,0.055)', lw: 1 });
  line(ctx, bx, by + bh, bx + bw, by + bh, { color: withAlpha(color, 0.45), lw: 1.5 });
  text(ctx, xLabel, bx + bw, by + bh + 24, { size: 11.5, family: 'mono', color: 'rgba(205,222,244,0.55)', align: 'right' });
  text(ctx, yLabel, bx, by - 4, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.45)' });
  ctx.restore();
  return { bx, by, bw, bh };
}

export function noiseTrace(ctx, x, y, w, h, opts = {}) {
  const { color = '#5ad7e8', alpha = 1, seed = 3, floor = 0.1, lw = 1.6, amp = 0.06, t = 0, progress = 1 } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  ctx.beginPath();
  const n = 260;
  for (let i = 0; i <= n * clamp(progress); i++) {
    const uu = i / n;
    const rr = rand(seed + i * 1.17) - 0.5;
    const rr2 = rand(seed + i * 2.31 + 7) - 0.5;
    const v = clamp(floor + amp * (rr + rr2) + 0.012 * Math.sin(uu * 90 + t * 3 + seed), 0, 1);
    const px = x + w * uu, py = y + h * (1 - v);
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.restore();
}

// --- Zaman çizelgesi / adım göstergesi -------------------------------------
export function stepChips(ctx, x, y, items, activeIndex, color, opts = {}) {
  const { gap = 12, size = 12, activeColor = null, progress = null } = opts;
  let cx = x;
  items.forEach((it, i) => {
    const on = progress != null ? progress >= i / Math.max(1, items.length - 1) - 0.001 : i <= activeIndex;
    const isA = i === activeIndex;
    const c = on ? (isA ? (activeColor || color) : withAlpha(color, 0.72)) : 'rgba(205,220,240,0.35)';
    const bw = tag(ctx, cx, y, it, {
      color: isA ? '#06101a' : c, bg: isA ? (activeColor || color) : on ? withAlpha(color, 0.12) : 'rgba(255,255,255,0.04)',
      border: on ? null : 'rgba(255,255,255,0.1)', size, weight: 700, upper: true, ls: 0.7, padX: 10, padY: 6,
    });
    cx += bw + gap;
  });
}

// --- Küçük sahneler için arka plan kartı ------------------------------------
export function stageCard(ctx, x, y, w, h, opts = {}) {
  const { accent = '#5ad7e8', fill = 'rgba(8,14,26,0.74)', r = 20, alpha = 1 } = opts;
  if (alpha <= 0.001) return;
  panel(ctx, x, y, w, h, { fill, stroke: withAlpha(accent, 0.16), r, alpha });
}

export function scanGrid(ctx, x, y, w, h, opts = {}) {
  const { step = 38, color = '#5ad7e8', alpha = 0.12 } = opts;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.fillStyle = color;
  for (let yy = y; yy <= y + h; yy += step) for (let xx = x; xx <= x + w; xx += step) { ctx.beginPath(); ctx.arc(xx, yy, 1.1, 0, TAU); ctx.fill(); }
  ctx.restore();
}

// Hücre ısı haritası (AESA modül dizisi, T/R güvenilirliği, Doppler haritası vb.)
export function cellGrid(ctx, x, y, cols, rows, cw, ch, fn, opts = {}) {
  const { gap = 3, r = 3, alpha = 1 } = opts;
  if (alpha <= 0.001) return;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const o = fn(i, j) || {};
    if (o.alpha !== undefined && o.alpha <= 0.001) continue;
    ctx.save(); ctx.globalAlpha *= alpha * (o.alpha ?? 1);
    if (o.glow) { ctx.shadowColor = o.color || '#5ad7e8'; ctx.shadowBlur = o.glow; }
    roundRect(ctx, x + i * (cw + gap), y + j * (ch + gap), cw, ch, r);
    ctx.fillStyle = o.color || 'rgba(90,215,232,0.3)'; ctx.fill();
    if (o.stroke) { ctx.strokeStyle = o.stroke; ctx.lineWidth = 1; ctx.stroke(); }
    ctx.restore();
  }
}
