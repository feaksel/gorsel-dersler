// ---------------------------------------------------------------------------
// kit.js — Telden Göreve için yeniden kullanılabilir teknik çizim yardımcıları
// (konnektör, kablo, pin, boyut çizgisi, uçak/füze silueti, sinyal darbeleri...)
// ---------------------------------------------------------------------------
import * as D from './draw.js';

const { clamp, lerp, TAU, withAlpha, roundRect } = D;

// --- Poliline yardımcıları --------------------------------------------------
export function polyLen(pts) {
  let L = 0;
  for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return L;
}
export function polyAt(pts, s) {
  const target = clamp(s, 0, 1) * polyLen(pts);
  let acc = 0;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i];
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (acc + d >= target || i === pts.length - 1) {
      const t = d > 0 ? clamp((target - acc) / d, 0, 1) : 0;
      return [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
    }
    acc += d;
  }
  return pts[pts.length - 1];
}

/** Düzgün (quadratic yumuşatmalı) çizgi; pts [[x,y],...] dizisi. */
export function tracePath(ctx, pts) {
  if (!pts || pts.length < 2) return;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
  }
  const last = pts[pts.length - 1];
  ctx.lineTo(last[0], last[1]);
}

export function wire(ctx, pts, opts = {}) {
  const { color = '#f6b64e', w = 5, alpha = 1, glow = 0, dash = null, cap = 'round', smooth = true } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = w;
  ctx.lineCap = cap;
  ctx.lineJoin = 'round';
  if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
  if (dash) ctx.setLineDash(dash);
  if (smooth) tracePath(ctx, pts);
  else { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach((p) => ctx.lineTo(p[0], p[1])); }
  ctx.stroke();
  ctx.restore();
}

export function pulseDot(ctx, pts, s, color = '#5ad7e8', opts = {}) {
  const { r = 5, glow = 16, alpha = 1, tail = 0.05, tailColor = null } = opts;
  const p = polyAt(pts, s);
  if (tail > 0) {
    const p0 = polyAt(pts, Math.max(0, s - tail));
    ctx.save();
    ctx.globalAlpha *= alpha * 0.45;
    ctx.strokeStyle = color; ctx.lineWidth = r * 1.1; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p[0], p[1]); ctx.stroke();
    ctx.restore();
  }
  D.glowDot(ctx, p[0], p[1], r, tailColor || color, glow, alpha);
  return p;
}

/** Metin etiketi + isteğe bağlı ince bağlantı çizgisi */
export function callout(ctx, x, y, text, opts = {}) {
  const { color = '#f6b64e', to = null, size = 13, align = 'left', bg = 'rgba(8,14,26,0.86)', family = 'mono', weight = 600, alpha = 1, upper = false, dot = false } = opts;
  if (alpha <= 0.001) return;
  if (to) {
    ctx.save(); ctx.globalAlpha *= alpha * 0.7;
    D.line(ctx, x, y, to[0], to[1], { color, lw: 1.4, dash: [3, 5] });
    D.circle(ctx, to[0], to[1], dot ? 4 : 3, { fill: color });
    ctx.restore();
  }
  D.tag(ctx, x, y, text, { color, bg, border: withAlpha(color, 0.35), size, align, family, weight, upper, ls: 0.5, alpha });
}

/** Yatay boyut çizgisi (çift ok + etiket) */
export function dimension(ctx, x1, x2, y, label, opts = {}) {
  const { color = '#5ad7e8', alpha = 1, size = 12, above = true } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  D.line(ctx, x1, y, x2, y, { color, lw: 1.4 });
  D.line(ctx, x1, y - 7, x1, y + 7, { color, lw: 1.4 });
  D.line(ctx, x2, y - 7, x2, y + 7, { color, lw: 1.4 });
  const ah = 8;
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x1 + ah, y - 4); ctx.lineTo(x1 + ah, y + 4); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x2, y); ctx.lineTo(x2 - ah, y - 4); ctx.lineTo(x2 - ah, y + 4); ctx.closePath(); ctx.fill();
  ctx.restore();
  D.text(ctx, label, (x1 + x2) / 2, above ? y - 11 : y + 20, { size, family: 'mono', weight: 600, color, align: 'center', alpha });
}

/** Basit kutu / blok (başlık + alt yazı + renk çubuğu) */
export function chip(ctx, x, y, w, h, title, sub = '', opts = {}) {
  const { color = '#f6b64e', alpha = 1, active = 1, icon = null, center = true } = opts;
  if (alpha <= 0.001) return;
  D.panel(ctx, x, y, w, h, { r: 14, fill: 'rgba(9,15,27,0.86)', stroke: withAlpha(color, 0.14 + 0.40 * active), lw: 1.4 + active, alpha });
  ctx.save(); ctx.globalAlpha *= alpha;
  roundRect(ctx, x + 1, y + 12, 4, Math.max(10, h - 24), 2); ctx.fillStyle = withAlpha(color, 0.35 + 0.65 * active); ctx.fill();
  ctx.restore();
  const tx = center ? x + w / 2 : x + 15;
  const al = center ? 'center' : 'left';
  if (icon) {
    ctx.save(); ctx.globalAlpha *= alpha;
    D.text(ctx, icon, tx, y + (sub ? h * 0.4 : h * 0.56), { size: 22, align: al, color: withAlpha(color, 0.5 + 0.5 * active) });
    ctx.restore();
  }
  D.text(ctx, title, tx, y + (icon ? h * 0.68 : sub ? h * 0.42 : h * 0.58), { size: 14.5, family: 'display', weight: 600, color: '#f4f8fd', align: al, alpha });
  if (sub) D.text(ctx, sub, tx, y + h * 0.7, { size: 10.5, family: 'mono', weight: 500, color: withAlpha(color, 0.65), align: al, alpha });
}

/** Eşmerkezli halkalar (kablo kesiti vs.) */
export function concentric(ctx, cx, cy, layers, opts = {}) {
  const { alpha = 1, startAngle = 0, endAngle = TAU } = opts;
  for (const ly of layers) {
    if (ly.alpha != null && ly.alpha <= 0.001) continue;
    ctx.save(); ctx.globalAlpha *= alpha * (ly.alpha ?? 1);
    ctx.beginPath(); ctx.arc(cx, cy, Math.max(0, ly.r), startAngle, endAngle);
    if (ly.fill) { ctx.fillStyle = ly.fill; ctx.fill(); }
    if (ly.stroke) { ctx.strokeStyle = ly.stroke; ctx.lineWidth = ly.lw || 1.5; if (ly.dash) ctx.setLineDash(ly.dash); ctx.stroke(); }
    ctx.restore();
  }
}

/** Delikli damalı/örgü ekran dokusu (halka üzerinde) */
export function braidRing(ctx, cx, cy, r, color = '#c9d6ea', opts = {}) {
  const { alpha = 1, teeth = 48 } = opts;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = color; ctx.lineWidth = 1.2; ctx.lineCap = 'round';
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * TAU;
    const r1 = r - 3, r2 = r + 3;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    ctx.lineTo(cx + Math.cos(a + 0.11) * r2, cy + Math.sin(a + 0.11) * r2);
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Dairesel konnektör ön yüzü (MIL-DTL-38999 tarzı).
 * opts: pins, socket, color, accent, active (indeks veya -1), pulse (t), label
 */
export function connectorFace(ctx, cx, cy, r, opts = {}) {
  const {
    pins = 19, socket = false, color = '#f6b64e', accent = '#5ad7e8', active = -1, t = null,
    label = null, alpha = 1, keyAngle = -Math.PI / 2, knurl = true, highlightSet = null, subLabel = null,
  } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;

  // dış gölge/hale
  const halo = ctx.createRadialGradient(cx, cy, r * 0.75, cx, cy, r * 1.35);
  halo.addColorStop(0, withAlpha(accent, 0.16)); halo.addColorStop(1, withAlpha(accent, 0));
  ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(cx, cy, r * 1.35, 0, TAU); ctx.fill();

  // dış kabuk
  const mg = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  mg.addColorStop(0, '#5a6577'); mg.addColorStop(0.35, '#1c2536'); mg.addColorStop(0.62, '#3b475c'); mg.addColorStop(1, '#101724');
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fillStyle = mg; ctx.fill();
  ctx.strokeStyle = withAlpha(color, 0.9); ctx.lineWidth = 2.6; ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, r * 0.93, 0, TAU); ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1.2; ctx.stroke();

  if (knurl) {
    ctx.save(); ctx.strokeStyle = 'rgba(230,240,255,0.28)'; ctx.lineWidth = 2;
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * TAU;
      const rr1 = r * 0.955, rr2 = r * (i % 2 ? 0.985 : 1.0);
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * rr1, cy + Math.sin(a) * rr1); ctx.lineTo(cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2); ctx.stroke();
    }
    ctx.restore();
  }

  // insert
  const ir = r * 0.79;
  const ig = ctx.createRadialGradient(cx - ir * 0.3, cy - ir * 0.35, ir * 0.05, cx, cy, ir);
  ig.addColorStop(0, '#1a2437'); ig.addColorStop(1, '#0b1220');
  ctx.beginPath(); ctx.arc(cx, cy, ir, 0, TAU); ctx.fillStyle = ig; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.lineWidth = 1.6; ctx.stroke();

  // anahtar yuvası (keyway)
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(keyAngle + Math.PI / 2);
  roundRect(ctx, -r * 0.055, -ir - 3, r * 0.11, r * 0.16, 4);
  ctx.fillStyle = withAlpha(color, 0.9); ctx.fill();
  ctx.restore();

  // kontak yerleşimi
  const pos = [];
  const useCenter = pins >= 19;
  const outerN = Math.ceil((pins - (useCenter ? 1 : 0)) * 0.62);
  const innerN = pins - (useCenter ? 1 : 0) - outerN;
  if (useCenter) pos.push([cx, cy, 0]);
  for (let i = 0; i < outerN; i++) {
    const a = (i / outerN) * TAU + 0.22;
    pos.push([cx + Math.cos(a) * ir * 0.68, cy + Math.sin(a) * ir * 0.68, 1]);
  }
  for (let i = 0; i < innerN; i++) {
    const a = (i / Math.max(1, innerN)) * TAU + 0.6;
    pos.push([cx + Math.cos(a) * ir * 0.36, cy + Math.sin(a) * ir * 0.36, 2]);
  }
  const pulseIdx = t != null ? Math.floor(t * 3) % pins : -1;
  pos.forEach(([px, py, ring], i) => {
    const isOn = (active === i) || (active === -2) || (highlightSet && highlightSet.includes(i)) || (pulseIdx === i);
    const lit = active === i || (pulseIdx === i) || (highlightSet && highlightSet.includes(i));
    const pr = Math.max(5, r * (ring === 0 ? 0.075 : ring === 1 ? 0.06 : 0.052));
    if (lit) {
      const g = ctx.createRadialGradient(px, py, 0, px, py, pr * 3.2);
      g.addColorStop(0, withAlpha(accent, 0.5)); g.addColorStop(1, withAlpha(accent, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, pr * 3.2, 0, TAU); ctx.fill();
    }
    // yalıtım halkası
    ctx.beginPath(); ctx.arc(px, py, pr * 1.42, 0, TAU); ctx.fillStyle = '#070c16'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.13)'; ctx.lineWidth = 1; ctx.stroke();
    // pin veya soket
    const pc = lit ? accent : color;
    if (socket) {
      ctx.beginPath(); ctx.arc(px, py, pr * 0.86, 0, TAU); ctx.fillStyle = '#0c1322'; ctx.fill();
      ctx.strokeStyle = lit ? accent : withAlpha(color, 0.85); ctx.lineWidth = Math.max(2, pr * 0.34); ctx.stroke();
    } else {
      const pg = ctx.createRadialGradient(px - pr * 0.35, py - pr * 0.35, pr * 0.1, px, py, pr);
      pg.addColorStop(0, lit ? '#fff7e0' : '#ffe9b8'); pg.addColorStop(0.55, pc); pg.addColorStop(1, darken(pc, 0.5));
      ctx.beginPath(); ctx.arc(px, py, pr * 0.78, 0, TAU); ctx.fillStyle = pg; ctx.fill();
    }
    if (isOn) {
      ctx.beginPath(); ctx.arc(px, py, pr * 2.1, 0, TAU);
      ctx.strokeStyle = withAlpha(accent, 0.35); ctx.lineWidth = 1.2; ctx.stroke();
    }
  });

  // dış dekoratif yaylar
  ctx.save(); ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  ctx.strokeStyle = withAlpha(accent, 0.65);
  ctx.beginPath(); ctx.arc(cx, cy, r * 1.08, -2.35, -1.45); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, r * 1.08, 0.78, 1.68); ctx.stroke();
  ctx.restore();

  if (label) D.text(ctx, label, cx, cy + r + 34, { size: 13, family: 'mono', weight: 600, color: withAlpha(color, 0.9), align: 'center', ls: 1.2 });
  if (subLabel) D.text(ctx, subLabel, cx, cy + r + 54, { size: 11, family: 'mono', weight: 500, color: 'rgba(210,226,247,0.55)', align: 'center' });
  ctx.restore();
}

function darken(hex, f = 0.4) {
  if (!hex || !hex.startsWith('#')) return '#333';
  let h = hex.slice(1); if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const n = parseInt(h, 16);
  return `rgb(${Math.round(((n >> 16) & 255) * (1 - f))},${Math.round(((n >> 8) & 255) * (1 - f))},${Math.round((n & 255) * (1 - f))})`;
}

/** Havacılık uçağı üstten siluet (line-art + isteğe bağlı hafif dolgu) */
export function aircraftTop(ctx, cx, cy, s, opts = {}) {
  const { color = '#5ad7e8', fill = null, alpha = 1, lw = 2, dash = null, engines = true, rot = 0 } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(cx, cy); ctx.rotate(rot); ctx.scale(s, s);
  const st = () => { ctx.strokeStyle = color; ctx.lineWidth = lw / s; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash.map((v) => v / s)); else ctx.setLineDash([]); };
  const path = (fn) => { ctx.beginPath(); fn(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } };

  // kanatlar
  path(() => { ctx.moveTo(-0.09, -0.02); ctx.quadraticCurveTo(-0.42, 0.14, -0.94, 0.38); ctx.lineTo(-0.92, 0.48); ctx.quadraticCurveTo(-0.46, 0.34, -0.09, 0.26); ctx.closePath(); });
  st(); ctx.stroke();
  path(() => { ctx.moveTo(0.09, -0.02); ctx.quadraticCurveTo(0.42, 0.14, 0.94, 0.38); ctx.lineTo(0.92, 0.48); ctx.quadraticCurveTo(0.46, 0.34, 0.09, 0.26); ctx.closePath(); });
  st(); ctx.stroke();
  // kuyruk yatay
  path(() => { ctx.moveTo(-0.065, 0.78); ctx.lineTo(-0.36, 0.93); ctx.lineTo(-0.35, 1.0); ctx.lineTo(-0.06, 0.92); ctx.closePath(); });
  st(); ctx.stroke();
  path(() => { ctx.moveTo(0.065, 0.78); ctx.lineTo(0.36, 0.93); ctx.lineTo(0.35, 1.0); ctx.lineTo(0.06, 0.92); ctx.closePath(); });
  st(); ctx.stroke();
  // gövde
  path(() => {
    ctx.moveTo(0, -1.06);
    ctx.bezierCurveTo(0.09, -0.92, 0.105, -0.62, 0.105, -0.1);
    ctx.lineTo(0.095, 0.78);
    ctx.quadraticCurveTo(0.08, 0.99, 0.035, 1.04);
    ctx.lineTo(-0.035, 1.04);
    ctx.quadraticCurveTo(-0.08, 0.99, -0.095, 0.78);
    ctx.lineTo(-0.105, -0.1);
    ctx.bezierCurveTo(-0.105, -0.62, -0.09, -0.92, 0, -1.06);
    ctx.closePath();
  });
  st(); ctx.stroke();
  if (engines) {
    [[-0.44, 0.31], [0.44, 0.31]].forEach(([ex, ey]) => {
      path(() => { ctx.ellipse(ex, ey, 0.06, 0.11, ex < 0 ? 0.14 : -0.14, 0, TAU); });
      st(); ctx.stroke();
    });
  }
  // kokpit çizgisi
  path(() => { ctx.moveTo(-0.045, -0.82); ctx.quadraticCurveTo(0, -0.76, 0.045, -0.82); });
  st(); ctx.stroke();
  ctx.restore();
}

/** Fırlatma aracı yandan siluet (core + iki yan booster + fairing) */
export function rocketSide(ctx, cx, cy, s, opts = {}) {
  const { color = '#f6b64e', accent = '#5ad7e8', fill = null, alpha = 1, lw = 2, flame = false, t = 0, boosters = true } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(cx, cy); ctx.scale(s, s);
  ctx.strokeStyle = color; ctx.lineWidth = lw / s; ctx.lineJoin = 'round';
  if (fill) ctx.fillStyle = fill;
  // core gövde
  ctx.beginPath(); ctx.moveTo(-0.17, -0.62); ctx.quadraticCurveTo(-0.17, -0.86, 0, -1.04); ctx.quadraticCurveTo(0.17, -0.86, 0.17, -0.62); ctx.lineTo(0.17, 0.82); ctx.lineTo(-0.17, 0.82); ctx.closePath(); if (fill) ctx.fill(); ctx.stroke();
  // nozul
  ctx.beginPath(); ctx.moveTo(-0.11, 0.82); ctx.lineTo(-0.17, 1.0); ctx.lineTo(0.17, 1.0); ctx.lineTo(0.11, 0.82); if (fill) ctx.fill(); ctx.stroke();
  // ara kademe çizgileri
  ctx.beginPath(); ctx.moveTo(-0.17, 0.25); ctx.lineTo(0.17, 0.25); ctx.moveTo(-0.17, -0.35); ctx.lineTo(0.17, -0.35); ctx.strokeStyle = withAlpha(color, 0.45); ctx.lineWidth = 1.4 / s; ctx.stroke();
  if (boosters) {
    [-1, 1].forEach((sx) => {
      ctx.save(); ctx.scale(sx, 1); ctx.strokeStyle = accent; ctx.lineWidth = lw / s;
      ctx.beginPath(); ctx.moveTo(0.25, -0.42); ctx.quadraticCurveTo(0.25, -0.58, 0.33, -0.66); ctx.quadraticCurveTo(0.41, -0.58, 0.41, -0.42); ctx.lineTo(0.41, 0.74); ctx.lineTo(0.25, 0.74); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0.27, 0.74); ctx.lineTo(0.24, 0.9); ctx.lineTo(0.42, 0.9); ctx.lineTo(0.39, 0.74); ctx.stroke();
      ctx.restore();
    });
  }
  if (flame) {
    const fl = 0.35 + 0.1 * Math.sin(t * 13);
    const g = ctx.createLinearGradient(0, 1.0, 0, 1.0 + fl * 1.8);
    g.addColorStop(0, withAlpha(accent, 0.9)); g.addColorStop(1, withAlpha(accent, 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-0.14, 1.0); ctx.quadraticCurveTo(0, 1.0 + fl * 2.2, 0.14, 1.0); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

/** Yatay pin/soket kontağı (sağa bakar); dönüş için ctx transform kullanın */
export function contact(ctx, x, y, opts = {}) {
  const { len = 64, h = 12, color = '#e6c36a', socket = false, alpha = 1 } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y);
  ctx.fillStyle = color; ctx.strokeStyle = withAlpha(color, 0.8); ctx.lineWidth = 1;
  // mating ucu
  roundRect(ctx, 0, -h * 0.42, len * 0.42, h * 0.84, h * 0.35); ctx.fill();
  // omuz / flange
  roundRect(ctx, len * 0.40, -h * 0.75, len * 0.12, h * 1.5, 2); ctx.fill();
  // krimp yuvası
  roundRect(ctx, len * 0.52, -h * 0.62, len * 0.48, h * 1.24, 2); ctx.fill();
  if (socket) {
    ctx.fillStyle = '#0b1220'; roundRect(ctx, len * 0.05, -h * 0.2, len * 0.28, h * 0.4, 2); ctx.fill();
  } else if (h >= 10) {
    ctx.fillStyle = 'rgba(255,255,255,0.28)'; roundRect(ctx, len * 0.05, -h * 0.34, len * 0.34, h * 0.16, 2); ctx.fill();
  }
  ctx.restore();
}

/** Yatay yalıtımlı tel (iki nokta arası, kalın) */
export function cableSeg(ctx, x1, y1, x2, y2, opts = {}) {
  const { color = '#d9e6f5', core = '#c98a4b', w = 16, strands = 7, insulation = true, alpha = 1, glow = 0 } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.lineCap = 'round';
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const L = Math.hypot(x2 - x1, y2 - y1);
  ctx.translate(x1, y1); ctx.rotate(ang);
  if (glow) { ctx.shadowColor = core; ctx.shadowBlur = glow; }
  if (insulation) { D.line(ctx, 0, 0, L, 0, { color, lw: w, cap: 'butt' }); ctx.shadowBlur = 0; }
  // iletken teller
  for (let i = 0; i < strands; i++) {
    const oy = (i - (strands - 1) / 2) * (w * 0.42 / Math.max(1, strands / 2));
    D.line(ctx, insulation ? 3 : 0, oy, L - (insulation ? 3 : 0), oy, { color: withAlpha(core, i % 2 ? 0.8 : 1), lw: Math.max(1.2, w * 0.12) });
  }
  ctx.restore();
  return { ang, L };
}

export { D };
