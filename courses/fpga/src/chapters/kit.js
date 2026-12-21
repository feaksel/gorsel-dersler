// ===========================================================================
// kit.js — FPGA dersinin ortak canvas çizim araçları (sahneler + lablar)
// ===========================================================================
import * as D from '../engine/draw.js';

export { D };
export const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, mix, rand } = D;

export const C = {
  accent: '#8f8cff', accent2: '#5ad7e8', violet: '#a78bfa', mint: '#6ee7a8', amber: '#fbbf24',
  red: '#ff7a6b', blue: '#60a5fa', pink: '#f472b6', green: '#4ade80', ink: '#f5f8fd',
  dim: 'rgba(214,228,246,0.62)', faint: 'rgba(214,228,246,0.38)',
};

export const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
export const bt = (u, a, b) => clamp((u - a) / (b - a), 0, 1);
export const pulse = (t, speed = 1, phase = 0) => 0.5 + 0.5 * Math.sin(t * speed + phase);

export const T = (ctx, str, x, y, opts = {}) => D.text(ctx, str, x, y, opts);
export const tag = D.tag;
export const text = D.text;
export function tagW(ctx, str, opts = {}) {
  return D.measureTag(ctx, str, opts);
}
export function panel(ctx, x, y, w, h, opts = {}) {
  D.panel(ctx, x, y, w, h, { fill: 'rgba(9,15,29,0.72)', stroke: 'rgba(255,255,255,0.10)', r: 18, ...opts });
}
export function stagePhoto(E, rel, x, y, w, h, opts = {}) {
  return D.photoCard(E.ctx, rel, x, y, w, h, { t: E.t, accent: E.accent, ...opts });
}

// ---------------------------------------------------------------------------
// Mantık kapıları
// ---------------------------------------------------------------------------
export function gate(ctx, type, x, y, s, opts = {}) {
  const { color = C.accent, fill = 'rgba(10,17,34,0.94)', lw = 2.4, alpha = 1, inv = false } = opts;
  if (alpha <= 0.001) return null;
  const t = String(type).toLowerCase();
  const shape = t === 'not' || t === 'buf' ? 'not' : (t === 'and' || t === 'nand' ? 'and' : (t === 'xor' || t === 'xnor' ? 'xor' : 'or'));
  const inverted = inv || t === 'nand' || t === 'nor' || t === 'xnor' || t === 'not';
  const bubbleR = 0.13 * s;
  const outStart = shape === 'and' ? 0.6 * s : shape === 'not' ? 0.42 * s : 0.66 * s;
  const stubOut = outStart + (inverted ? bubbleR * 2 : 0);
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  // Giriş kabloları
  ctx.beginPath();
  if (shape === 'not') {
    ctx.moveTo(x - 1.2 * s, y); ctx.lineTo(x - 0.5 * s, y);
  } else {
    const endX = shape === 'and' ? -0.6 : -0.34;
    ctx.moveTo(x - 1.2 * s, y - 0.3 * s); ctx.lineTo(x + endX * s, y - 0.3 * s);
    ctx.moveTo(x - 1.2 * s, y + 0.3 * s); ctx.lineTo(x + endX * s, y + 0.3 * s);
  }
  ctx.stroke();
  // Gövde yolu
  const body = new Path2D();
  if (shape === 'and') {
    body.moveTo(x - 0.6 * s, y - 0.6 * s);
    body.lineTo(x, y - 0.6 * s);
    body.arc(x, y, 0.6 * s, -Math.PI / 2, Math.PI / 2);
    body.lineTo(x - 0.6 * s, y + 0.6 * s);
    body.closePath();
  } else if (shape === 'or' || shape === 'xor') {
    body.moveTo(x - 0.62 * s, y - 0.6 * s);
    body.quadraticCurveTo(x + 0.24 * s, y - 0.58 * s, x + 0.68 * s, y);
    body.quadraticCurveTo(x + 0.24 * s, y + 0.58 * s, x - 0.62 * s, y + 0.6 * s);
    body.quadraticCurveTo(x - 0.24 * s, y + 0.34 * s, x - 0.24 * s, y);
    body.quadraticCurveTo(x - 0.24 * s, y - 0.34 * s, x - 0.62 * s, y - 0.6 * s);
    body.closePath();
  } else {
    body.moveTo(x - 0.5 * s, y - 0.58 * s);
    body.lineTo(x + 0.4 * s, y);
    body.lineTo(x - 0.5 * s, y + 0.58 * s);
    body.closePath();
  }
  if (fill) { ctx.fillStyle = fill; ctx.fill(body); }
  ctx.stroke(body);
  if (shape === 'xor') {
    ctx.beginPath();
    ctx.moveTo(x - 0.84 * s, y - 0.6 * s);
    ctx.quadraticCurveTo(x - 0.44 * s, y, x - 0.84 * s, y + 0.6 * s);
    ctx.stroke();
  }
  if (inverted) {
    ctx.beginPath();
    ctx.arc(x + stubOut - bubbleR, y, bubbleR, 0, TAU);
    ctx.fillStyle = '#0b1224'; ctx.fill();
    ctx.stroke();
  }
  // Çıkış kablosu
  ctx.beginPath();
  ctx.moveTo(x + stubOut, y);
  ctx.lineTo(x + 1.3 * s, y);
  ctx.stroke();
  ctx.restore();
  return {
    ax: x - 1.2 * s, ay: y - 0.3 * s, bx: x - 1.2 * s, by: y + 0.3 * s,
    ox: x + 1.3 * s, oy: y, midIn: [x - 1.2 * s, y],
  };
}

// ---------------------------------------------------------------------------
// Tel, darbe, otobüs
// ---------------------------------------------------------------------------
export function pointOnPoly(pts, s) {
  let total = 0;
  const lens = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    lens.push(l); total += l;
  }
  let d = clamp(s, 0, 1) * total;
  for (let i = 0; i < lens.length; i++) {
    if (d <= lens[i] || i === lens.length - 1) {
      const k = lens[i] > 0 ? clamp(d / lens[i], 0, 1) : 0;
      return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)];
    }
    d -= lens[i];
  }
  return pts[pts.length - 1];
}
export function polyline(ctx, pts, opts = {}) {
  const { color = 'rgba(214,228,246,0.4)', lw = 2.2, alpha = 1, dash = null, glow = 0, cap = 'round' } = opts;
  if (alpha <= 0.001 || !pts || pts.length < 2) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = cap; ctx.lineJoin = 'round';
  if (dash) ctx.setLineDash(dash);
  if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
  ctx.beginPath();
  pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
  ctx.stroke();
  ctx.restore();
}
export function pulsesAlong(ctx, pts, t, opts = {}) {
  const { count = 3, speed = 0.28, size = 4.2, color = C.accent2, tail = 0.06, alpha = 1, direction = 1, offset = 0, start = 0 } = opts;
  if (alpha <= 0.001) return;
  for (let i = 0; i < count; i++) {
    const s = mod(t * speed * direction + i / count + offset, 1);
    const [px, py] = pointOnPoly(pts, s);
    const fade = Math.min(1, s * 8, (1 - s) * 8) * alpha;
    if (tail > 0) {
      for (let k = 1; k <= 4; k++) {
        const s2 = clamp(s - direction * k * tail * 0.25, 0, 1);
        const [tx, ty] = pointOnPoly(pts, s2);
        D.circle(ctx, tx, ty, size * (1 - k * 0.16), { fill: color, alpha: fade * 0.22 * (1 - k * 0.18) });
      }
    }
    D.glowDot(ctx, px, py, size, color, 14, fade);
  }
  // başlangıç noktası (start) isteğe bağlı
  if (start > 0) {
    const [sx, sy] = pointOnPoly(pts, 0);
    D.circle(ctx, sx, sy, size * 1.4, { fill: withAlpha(color, 0.3 * start * alpha) });
  }
}

// ---------------------------------------------------------------------------
// Zaman diyagramı yardımcıları (gerçek kenarlar, gölgeli pencereler)
// ---------------------------------------------------------------------------
export function clockWave(ctx, x, y, w, h, cycles, opts = {}) {
  const { phase = 0, color = C.accent2, lw = 2.6, alpha = 1, glow = 10, duty = 0.5 } = opts;
  const hi = y - h / 2, lo = y + h / 2;
  const ux = (u) => x + (u / cycles) * w;
  const edges = [];
  if (alpha > 0.001) {
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineJoin = 'miter'; ctx.lineCap = 'butt';
    if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
    ctx.beginPath();
    ctx.moveTo(ux(0), phase > 0 ? lo : hi);
    for (let i = 0; i < cycles + 1; i++) {
      const r = i + phase;
      if (r > cycles + duty) break;
      edges.push(ux(clamp(r, 0, cycles)));
      if (r >= 0) {
        ctx.lineTo(ux(clamp(r, 0, cycles)), lo);
        ctx.lineTo(ux(clamp(r, 0, cycles)), hi);
      }
      const f = r + duty;
      if (f >= 0 && f <= cycles) {
        ctx.lineTo(ux(f), hi);
        ctx.lineTo(ux(f), lo);
      }
    }
    ctx.stroke();
    ctx.restore();
  }
  return {
    xAt: ux,
    yHi: hi, yLo: lo,
    riseAt: (i) => ux(clamp(i + phase, 0, cycles)),
    edges,
  };
}

export function bitWave(ctx, x, y, w, h, segs, cycles, opts = {}) {
  const { color = C.mint, lw = 2.6, alpha = 1, glow = 8, fillHi = null } = opts;
  if (alpha <= 0.001) return;
  const hi = y - h / 2, lo = y + h / 2;
  const ux = (u) => x + (clamp(u, 0, cycles) / cycles) * w;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
  if (fillHi) {
    ctx.fillStyle = fillHi;
    segs.forEach((s) => { if (s.v === 1) ctx.fillRect(ux(s.from), hi, ux(s.to) - ux(s.from), lo - hi); });
    ctx.shadowBlur = 0;
  }
  ctx.beginPath();
  let started = false;
  let prevY = null;
  segs.forEach((s) => {
    const a = clamp(s.from, 0, cycles), b = clamp(s.to, 0, cycles);
    if (b <= a) return;
    const yy = s.v ? hi : lo;
    if (!started) { ctx.moveTo(ux(a), yy); started = true; }
    else if (prevY !== yy) ctx.lineTo(ux(a), yy);
    ctx.lineTo(ux(b), yy);
    prevY = yy;
  });
  ctx.stroke();
  ctx.restore();
}

export function busWave(ctx, x, y, w, h, segs, cycles, opts = {}) {
  const { color = C.amber, alpha = 1, size = 12, textColor = '#eaf2ff', lw = 1.8, fillAlpha = 0.13, glow = 0 } = opts;
  if (alpha <= 0.001) return;
  const ux = (u) => x + (clamp(u, 0, cycles) / cycles) * w;
  ctx.save();
  ctx.globalAlpha *= alpha;
  segs.forEach((s) => {
    const a = clamp(s.from, 0, cycles), b = clamp(s.to, 0, cycles);
    if (b <= a) return;
    const x1 = ux(a), x2 = ux(b), top = y - h / 2, bot = y + h / 2;
    const sl = Math.min(7, (x2 - x1) / 4);
    const col = s.color || color;
    ctx.beginPath();
    ctx.moveTo(x1 + sl, top); ctx.lineTo(x2 - sl, top); ctx.lineTo(x2, y); ctx.lineTo(x2 - sl, bot);
    ctx.lineTo(x1 + sl, bot); ctx.lineTo(x1, y); ctx.closePath();
    ctx.fillStyle = withAlpha(col, fillAlpha); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = lw;
    if (glow) { ctx.shadowColor = col; ctx.shadowBlur = glow; }
    ctx.stroke();
    ctx.shadowBlur = 0;
    if (s.label) {
      const yy = s.labelY || y;
      ctx.save();
      D.text(ctx, s.label, (x1 + x2) / 2, yy + 1, { size: s.size || size, family: 'mono', weight: 600, color: s.labelColor || textColor, align: 'center', baseline: 'middle' });
      ctx.restore();
    }
  });
  ctx.restore();
}

export function shadeWindow(ctx, x1, x2, yTop, yBot, color, opts = {}) {
  const { alpha = 0.14, dash = [4, 4], lw = 1.4, label = null, labelY = null, labelAlign = 'center', labelSize = 11, topOnly = false } = opts;
  if (x2 <= x1) return;
  ctx.save();
  ctx.fillStyle = withAlpha(color, alpha);
  ctx.fillRect(x1, yTop, x2 - x1, yBot - yTop);
  if (!topOnly) {
    ctx.strokeStyle = withAlpha(color, 0.55); ctx.lineWidth = lw; ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x1, yTop); ctx.lineTo(x1, yBot); ctx.moveTo(x2, yTop); ctx.lineTo(x2, yBot); ctx.stroke();
    ctx.setLineDash([]);
  }
  if (label) {
    const lx = labelAlign === 'left' ? x1 + 4 : labelAlign === 'right' ? x2 - 4 : (x1 + x2) / 2;
    D.text(ctx, label, lx, labelY ?? yTop - 7, { size: labelSize, family: 'mono', weight: 600, color: withAlpha(color, 0.95), align: labelAlign, baseline: 'alphabetic' });
  }
  ctx.restore();
}

export function vLine(ctx, x, y0, y1, opts = {}) {
  const { color = C.amber, lw = 1.4, dash = [5, 4], alpha = 1, label = null, labelY = null, labelSide = 'left', labelSize = 11 } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round';
  if (dash) ctx.setLineDash(dash);
  ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1); ctx.stroke();
  ctx.setLineDash([]);
  if (label) {
    const lx = labelSide === 'left' ? x - 7 : x + 7;
    D.text(ctx, label, lx, labelY ?? (y0 + 12), { size: labelSize, family: 'mono', weight: 600, color, align: labelSide === 'left' ? 'right' : 'left' });
  }
  ctx.restore();
}

export function cursorLine(ctx, x, y0, y1, opts = {}) {
  const { color = '#ffffff', alpha = 0.75, label = null } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color; ctx.lineWidth = 1.6; ctx.setLineDash([2, 5]);
  ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.moveTo(x - 5, y0 - 7); ctx.lineTo(x + 5, y0 - 7); ctx.lineTo(x, y0); ctx.closePath(); ctx.fill();
  ctx.restore();
  if (label) D.text(ctx, label, x + 6, y1 - 6, { size: 10.5, family: 'mono', weight: 600, color, align: 'left' });
}

export function rowLabel(ctx, label, x, y, opts = {}) {
  const { color = C.dim, size = 13, align = 'right', sub = null, weight = 600, alpha = 1 } = opts;
  D.text(ctx, label, x, sub ? y - 3 : y + 1, { size, family: 'mono', weight, color, align, baseline: 'middle', alpha });
  if (sub) D.text(ctx, sub, x, y + 13, { size: 10, family: 'mono', weight: 500, color: C.faint, align, baseline: 'middle', alpha });
}

export function meter(ctx, x, y, w, h, frac, opts = {}) {
  const { color = C.mint, bg = 'rgba(255,255,255,0.08)', alpha = 1, r = null } = opts;
  ctx.save();
  ctx.globalAlpha *= alpha;
  D.roundRect(ctx, x, y, w, h, r ?? h / 2); ctx.fillStyle = bg; ctx.fill();
  const fw = Math.max(0, Math.min(1, frac)) * w;
  if (fw > 0.5) {
    D.roundRect(ctx, x, y, Math.max(fw, h), h, r ?? h / 2);
    ctx.fillStyle = color; ctx.shadowColor = color; ctx.shadowBlur = 10; ctx.fill();
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// LED, 7 segment, çip, geliştirme kartı
// ---------------------------------------------------------------------------
export function led(ctx, x, y, r, on, color = C.accent, alpha = 1) {
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  D.circle(ctx, x, y, r + 2.2, { fill: 'rgba(6,10,20,0.9)', stroke: 'rgba(255,255,255,0.16)', lw: 1.2 });
  if (on) D.glowDot(ctx, x, y, r * 0.82, color, 16, 1);
  else { D.circle(ctx, x, y, r * 0.82, { fill: withAlpha(color, 0.16) }); }
  ctx.restore();
}

const SEG_MAP = {
  '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg',
  'A': 'abcefg', 'b': 'cdefg', 'C': 'adef', 'd': 'bcdeg', 'E': 'adefg', 'F': 'aefg', '-': 'g', ' ': '', 'P': 'abefg', 'r': 'eg', 'o': 'cdeg', 'L': 'def', 'H': 'bcefg', 'S': 'afgcd', 't': 'defg', 'U': 'bcdef', 'n': 'ceg', ' ': '',
};
export function sevenSeg(ctx, x, y, w, h, ch, opts = {}) {
  const { on = '#ff6b6b', off = 'rgba(255,255,255,0.07)', alpha = 1, glow = 12 } = opts;
  const segs = SEG_MAP[String(ch)] ?? SEG_MAP[' '];
  const segRects = {
    a: [x + 0.16 * w, y, 0.68 * w, 0.11 * h],
    g: [x + 0.16 * w, y + 0.445 * h, 0.68 * w, 0.11 * h],
    d: [x + 0.16 * w, y + 0.89 * h, 0.68 * w, 0.11 * h],
    f: [x, y + 0.07 * h, 0.13 * w, 0.38 * h],
    b: [x + 0.87 * w, y + 0.07 * h, 0.13 * w, 0.38 * h],
    e: [x, y + 0.54 * h, 0.13 * w, 0.38 * h],
    c: [x + 0.87 * w, y + 0.54 * h, 0.13 * w, 0.38 * h],
  };
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  for (const k of 'abcdefg') {
    const [sx, sy, sw, sh] = segRects[k];
    const lit = segs.includes(k);
    D.roundRect(ctx, sx, sy, sw, sh, Math.min(sw, sh) * 0.3);
    if (lit) { ctx.shadowColor = on; ctx.shadowBlur = glow; ctx.fillStyle = on; }
    else { ctx.shadowBlur = 0; ctx.fillStyle = off; }
    ctx.fill();
  }
  ctx.restore();
}

export function chip(ctx, x, y, w, h, opts = {}) {
  const { label = '', sub = '', color = C.accent, pins = 7, alpha = 1, fill = '#0d1424', pulseT = 0, pinColors = null } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  const pc = Math.min(w, h) > 0 ? Math.min(16, w * 0.08) : 10;
  for (let side = 0; side < 2; side++) {
    for (let i = 0; i < pins; i++) {
      const py = y + h * (i + 0.5) / pins;
      const col = pinColors ? pinColors[(side * pins + i) % pinColors.length] : color;
      const glow = 0.35 + 0.4 * (0.5 + 0.5 * Math.sin(pulseT * 2 + i * 0.8 + side * 1.3));
      const px = side === 0 ? x : x + w;
      D.line(ctx, px, py, px + (side === 0 ? -pc : pc), py, { color: withAlpha(col, 0.55 + 0.3 * glow), lw: 2.6 });
      D.circle(ctx, px + (side === 0 ? -pc : pc), py, 2.3, { fill: withAlpha(col, 0.7) });
    }
  }
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
  D.roundRect(ctx, x, y, w, h, 10); ctx.fillStyle = fill; ctx.fill();
  ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  ctx.strokeStyle = withAlpha(color, 0.55); ctx.lineWidth = 1.8; ctx.stroke();
  D.roundRect(ctx, x + 6, y + 6, w - 12, h - 12, 6); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.stroke();
  // Pin 1 noktası
  D.circle(ctx, x + 16, y + 16, 3.2, { fill: withAlpha(color, 0.7) });
  if (label) D.text(ctx, label, x + w / 2, y + h * (sub ? 0.48 : 0.54), { size: Math.min(20, Math.max(11, h * 0.17)), family: 'display', weight: 600, color: '#f3f7fd', align: 'center', baseline: 'middle' });
  if (sub) D.text(ctx, sub, x + w / 2, y + h * 0.66, { size: Math.min(12, Math.max(9.5, h * 0.105)), family: 'mono', weight: 500, color: withAlpha(color, 0.85), align: 'center', baseline: 'middle', ls: 0.6 });
  ctx.restore();
}

/** Basys 3 benzeri geliştirme kartı (üstten görünüm, canlı LED/sayaç). */
export function fpgaBoard(ctx, x, y, w, h, opts = {}) {
  const { t = 0, color = C.accent, accent2 = C.accent2, ledValue = 0x37, blink = false, alpha = 1, label = true } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  // Gölge + PCB
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 34; ctx.shadowOffsetY = 16;
  D.roundRect(ctx, x, y, w, h, 20);
  const pg = ctx.createLinearGradient(x, y, x + w, y + h);
  pg.addColorStop(0, '#0e3330'); pg.addColorStop(0.55, '#0a2725'); pg.addColorStop(1, '#061a19');
  ctx.fillStyle = pg; ctx.fill();
  ctx.restore();
  D.roundRect(ctx, x, y, w, h, 20); ctx.strokeStyle = 'rgba(110,231,168,0.32)'; ctx.lineWidth = 1.8; ctx.stroke();
  D.roundRect(ctx, x + 7, y + 7, w - 14, h - 14, 15); ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1; ctx.stroke();
  // Montaj delikleri
  [[x + 18, y + 18], [x + w - 18, y + 18], [x + 18, y + h - 18], [x + w - 18, y + h - 18]].forEach(([hx, hy]) => {
    D.circle(ctx, hx, hy, 7, { fill: 'rgba(3,8,10,0.8)', stroke: 'rgba(255,215,130,0.55)', lw: 1.6 });
  });
  // USB konektörü (sol)
  D.roundRect(ctx, x - w * 0.035, y + h * 0.27, w * 0.075, h * 0.2, 5);
  ctx.fillStyle = '#9aa3af'; ctx.fill(); ctx.strokeStyle = '#d7dde6'; ctx.lineWidth = 1.2; ctx.stroke();
  D.roundRect(ctx, x - w * 0.028, y + h * 0.30, w * 0.045, h * 0.14, 3); ctx.fillStyle = '#2a3140'; ctx.fill();
  // Güç LED'i
  led(ctx, x + w * 0.06, y + h * 0.13, Math.min(6, h * 0.017), true, C.green, 1);
  if (label) {
    D.text(ctx, 'BASYS 3', x + w * 0.065, y + h * 0.2, { size: Math.min(22, h * 0.06), family: 'display', weight: 700, color: 'rgba(235,246,255,0.86)', ls: 1.4 });
    D.text(ctx, 'Artix-7 · XC7A35T', x + w * 0.065, y + h * 0.255, { size: Math.min(12, h * 0.032), family: 'mono', weight: 600, color: 'rgba(190,230,220,0.58)' });
  }
  // 7 segment (4 hane, sağ üst) — canlı 16 bit hex sayaç
  const segW = w * 0.058, segH = h * 0.15, segY = y + h * 0.1;
  const segX = x + w - 4.35 * segW - w * 0.035;
  const val = (Math.floor(t * 2.1) + (ledValue || 0)) & 0xffff;
  const hex = val.toString(16).toUpperCase().padStart(4, '0');
  D.roundRect(ctx, segX - 9, segY - 8, 4.35 * segW + 18, segH + 16, 8); ctx.fillStyle = 'rgba(4,8,14,0.85)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1; ctx.stroke();
  for (let i = 0; i < 4; i++) sevenSeg(ctx, segX + i * segW * 1.08, segY, segW, segH, hex[i], { on: '#ff6b6b', off: 'rgba(255,110,110,0.08)', glow: 8 });
  // 100 MHz osilatör (gümüş kutu)
  const oscX = x + w * 0.70, oscY = y + h * 0.33;
  D.roundRect(ctx, oscX, oscY, w * 0.085, h * 0.115, 4); ctx.fillStyle = '#b9c0cb'; ctx.fill(); ctx.strokeStyle = '#e6ebf2'; ctx.lineWidth = 1; ctx.stroke();
  D.text(ctx, '100.000', oscX + w * 0.0425, oscY + h * 0.047, { size: Math.min(10, h * 0.024), family: 'mono', weight: 700, color: '#2a3140', align: 'center' });
  D.text(ctx, 'MHz', oscX + w * 0.0425, oscY + h * 0.082, { size: Math.min(9, h * 0.022), family: 'mono', weight: 600, color: '#48505e', align: 'center' });
  // Pin başlıkları (üst kenar)
  for (let i = 0; i < 6; i++) {
    D.circle(ctx, x + w * (0.33 + i * 0.04), y + h * 0.075, Math.min(4.5, h * 0.012), { fill: '#1a2530', stroke: 'rgba(255,215,130,0.45)', lw: 1 });
  }
  // FPGA yongası (merkez)
  const fw = w * 0.19, fh = fw, fx = x + w * 0.40, fy = y + h * 0.30;
  // yonga çevresi pinler
  const pinR = Math.min(3, h * 0.008);
  for (let i = 0; i < 12; i++) {
    const o = (i + 0.5) / 12;
    [[fx + fw * o, fy], [fx + fw * o, fy + fh], [fx, fy + fh * o], [fx + fw, fy + fh * o]].forEach(([px, py], s) => {
      D.circle(ctx, px, py, pinR, { fill: 'rgba(220,225,235,0.55)' });
    });
  }
  const act = 0.5 + 0.5 * Math.sin(t * 2.2);
  ctx.save(); ctx.shadowColor = withAlpha(color, 0.55), ctx.shadowBlur = 18 + 10 * act;
  D.roundRect(ctx, fx, fy, fw, fh, 10);
  const cg = ctx.createLinearGradient(fx, fy, fx + fw, fy + fh); cg.addColorStop(0, '#1b2136'); cg.addColorStop(1, '#0b101d');
  ctx.fillStyle = cg; ctx.fill();
  ctx.restore();
  D.roundRect(ctx, fx, fy, fw, fh, 10); ctx.strokeStyle = withAlpha(color, 0.65); ctx.lineWidth = 1.6; ctx.stroke();
  D.text(ctx, 'XILINX', fx + fw / 2, fy + fh * 0.3, { size: Math.min(11, fh * 0.085), family: 'mono', weight: 700, color: 'rgba(220,228,245,0.82)', align: 'center', ls: 1.2 });
  D.text(ctx, 'ARTIX-7', fx + fw / 2, fy + fh * 0.47, { size: Math.min(14, fh * 0.105), family: 'display', weight: 600, color: '#f4f8ff', align: 'center' });
  D.text(ctx, 'XC7A35T', fx + fw / 2, fy + fh * 0.63, { size: Math.min(13, fh * 0.1), family: 'mono', weight: 700, color: withAlpha(color, 0.95), align: 'center' });
  D.text(ctx, 'CPG236', fx + fw / 2, fy + fh * 0.78, { size: Math.min(9.5, fh * 0.07), family: 'mono', weight: 500, color: C.dim, align: 'center' });
  // 5 buton (sol orta)
  for (let i = 0; i < 5; i++) {
    const bx = x + w * 0.115 + (i % 3) * w * 0.065, by = y + h * 0.44 + Math.floor(i / 3) * h * 0.105;
    D.circle(ctx, bx, by, Math.min(13, h * 0.034), { fill: '#2a3140', stroke: 'rgba(255,255,255,0.25)', lw: 1.4 });
    D.circle(ctx, bx, by, Math.min(8, h * 0.021), { fill: i === 0 ? withAlpha(accent2, 0.55) : '#4b5563' });
  }
  // LED'ler (16) ve anahtarlar (16)
  const n = 16;
  const lx0 = x + w * 0.13, lx1 = x + w * 0.90, ly = y + h * 0.70;
  const sx0 = lx0, sy = y + h * 0.845;
  // ince izler
  for (let i = 0; i < n; i++) {
    const px = lerp(lx0, lx1, i / (n - 1));
    D.line(ctx, px, fy + fh, px, ly - 12, { color: 'rgba(150,220,190,0.08)', lw: 1 });
  }
  for (let i = 0; i < n; i++) {
    const px = lerp(lx0, lx1, i / (n - 1));
    let on = (ledValue >> i) & 1;
    if (blink && i === 0) on = Math.floor(t * 1.4901 * 2) % 2 === 0;
    const col = i < 8 ? C.accent : C.accent2;
    led(ctx, px, ly, Math.min(7.5, h * 0.019), !!on, col, 1);
    D.text(ctx, `LD${i}`, px, ly + h * 0.046, { size: Math.min(8.5, h * 0.02), family: 'mono', weight: 500, color: 'rgba(210,228,245,0.42)', align: 'center' });
    // anahtar
    D.roundRect(ctx, px - 9, sy - h * 0.026, 18, h * 0.052, 4); ctx.fillStyle = '#1d2733'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1; ctx.stroke();
    const up = ((Math.floor(ledValue / 3) + i * 5) % 7) < 3;
    D.roundRect(ctx, px - 6, sy + (up ? -h * 0.022 : 1), 12, h * 0.02, 3); ctx.fillStyle = up ? '#e5e7eb' : '#8a94a3'; ctx.fill();
    D.text(ctx, `SW${i}`, sy + h * 0.058, { size: Math.min(8.5, h * 0.02), family: 'mono', weight: 500, color: 'rgba(210,228,245,0.4)', align: 'center' });
  }
  // İpek baskı etiketleri
  D.text(ctx, 'LED', lx0 - 34, ly + 1, { size: Math.min(10, h * 0.025), family: 'mono', weight: 600, color: 'rgba(210,230,235,0.5)', align: 'right' });
  D.text(ctx, 'SW', sx0 - 34, sy + 1, { size: Math.min(10, h * 0.025), family: 'mono', weight: 600, color: 'rgba(210,230,235,0.5)', align: 'right' });
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Karnaugh haritası (3 değişken) + çeşitli görsel yardımcılar
// ---------------------------------------------------------------------------
export function kmap(ctx, x, y, cell, opts = {}) {
  const { values = [0, 0, 0, 0, 0, 0, 0, 0], groups = [], active = -1, accent = C.accent, accent2 = C.accent2, alpha = 1, labels = true } = opts;
  if (alpha <= 0.001) return;
  const colOrder = [0, 1, 3, 2]; // BC: 00 01 11 10
  const mIndex = (r, c) => r * 4 + colOrder[c];
  ctx.save(); ctx.globalAlpha *= alpha;
  if (labels) {
    D.text(ctx, 'BC', x + cell * 2, y - 40, { size: 12, family: 'mono', weight: 600, color: C.dim, align: 'center' });
    colOrder.forEach((bc, c) => D.text(ctx, bc.toString(2).padStart(2, '0'), x + c * cell + cell / 2, y - 16, { size: 13, family: 'mono', weight: 600, color: C.accent2, align: 'center' }));
    D.text(ctx, 'A', x - 30, y + cell, { size: 12, family: 'mono', weight: 600, color: C.dim, align: 'center' });
    ['0', '1'].forEach((a, r) => D.text(ctx, a, x - 20, y + r * cell + cell / 2, { size: 14, family: 'mono', weight: 600, color: C.accent2, align: 'center', baseline: 'middle' }));
  }
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) {
    const m = mIndex(r, c), v = values[m];
    const cx = x + c * cell, cy = y + r * cell;
    const hot = active === m;
    D.roundRect(ctx, cx + 2, cy + 2, cell - 4, cell - 4, 7);
    ctx.fillStyle = v ? withAlpha(accent, hot ? 0.34 : 0.16) : 'rgba(255,255,255,0.035)';
    ctx.fill();
    ctx.strokeStyle = hot ? withAlpha('#ffffff', 0.65) : (v ? withAlpha(accent, 0.45) : 'rgba(255,255,255,0.1)');
    ctx.lineWidth = hot ? 2 : 1.2; ctx.stroke();
    D.text(ctx, String(v), cx + cell - 12, cy + 19, { size: 12, family: 'mono', weight: 700, color: v ? '#ffffff' : 'rgba(214,228,246,0.4)', align: 'right' });
    D.text(ctx, `m${m}`, cx + cell / 2, cy + cell * 0.62, { size: 11, family: 'mono', weight: 500, color: v ? withAlpha('#ffffff', 0.62) : 'rgba(214,228,246,0.34)', align: 'center' });
  }
  // Gruplar
  groups.forEach((g, gi) => {
    const gx = x + g.c0 * cell + 7, gy = y + g.r0 * cell + 7, gw = (g.c1 - g.c0 + 1) * cell - 14, gh = (g.r1 - g.r0 + 1) * cell - 14;
    const col = g.color || (gi % 2 ? accent2 : C.amber);
    ctx.save();
    ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.shadowColor = col; ctx.shadowBlur = 10;
    D.roundRect(ctx, gx, gy, gw, gh, 13); ctx.stroke();
    ctx.restore();
  });
  ctx.restore();
}

/** Yatay akan bit/veri paketi şeridi */
export function bitStream(ctx, x, y, w, t, opts = {}) {
  const { count = 12, speed = 28, bits = '101100101101', color = C.accent2, height = 26, alpha = 1, dir = 1, cell = 26, highlight = null } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  const total = count * cell;
  const shift = mod(t * speed * dir, total);
  for (let i = -1; i < count + 1; i++) {
    const px = x + mod(i * cell - shift + total, total);
    if (px < x - cell || px > x + w + cell) continue;
    const idx = Math.floor(mod(i + Math.floor(t * speed * dir / cell), bits.length));
    const b = bits[idx % bits.length];
    D.roundRect(ctx, px + 2, y - height / 2, cell - 4, height, 5);
    ctx.fillStyle = b === '1' ? withAlpha(color, 0.2) : 'rgba(255,255,255,0.035)';
    ctx.fill();
    ctx.strokeStyle = b === '1' ? withAlpha(color, 0.48) : 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1; ctx.stroke();
    D.text(ctx, b, px + cell / 2, y + 1, { size: 13, family: 'mono', weight: 700, color: b === '1' ? '#f4f8ff' : 'rgba(214,228,246,0.48)', align: 'center', baseline: 'middle' });
    if (highlight !== null && idx % bits.length === highlight) { D.circle(ctx, px + cell / 2, y - height / 2 - 8, 2.6, { fill: C.amber }); }
  }
  ctx.restore();
}

/** Kart içi başlıklı bölüm (etiket + büyük değer + alt metin) */
export function statCard(ctx, x, y, w, h, opts = {}) {
  const { label = '', value = '', sub = '', color = C.accent, alpha = 1, accentBar = true, valueSize = 24, labelSize = 10.5, subSize = 11.5 } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  D.panel(ctx, x, y, w, h, { fill: D.mix('#08101e', color, 0.08), stroke: withAlpha(color, 0.34), r: 14 });
  if (accentBar) { D.roundRect(ctx, x + 12, y + 12, 4, h - 24, 2); ctx.fillStyle = color; ctx.fill(); }
  D.text(ctx, label, x + (accentBar ? 26 : 14), y + 24, { size: labelSize, family: 'mono', weight: 600, color, ls: 1.0 });
  D.text(ctx, value, x + (accentBar ? 26 : 14), y + 24 + valueSize * 1.12, { size: valueSize, family: 'display', weight: 600, color: '#f5f9fe' });
  if (sub) D.text(ctx, sub, x + (accentBar ? 26 : 14), y + h - 14, { size: subSize, family: 'mono', color: 'rgba(208,224,246,0.58)' });
  ctx.restore();
}

/** Küçük onay/uyarı etiketi */
export function pill(ctx, x, y, label, color = C.mint, opts = {}) {
  const { align = 'left', alpha = 1, size = 11.5, solid = false } = opts;
  return D.tag(ctx, x, y, label, { color: solid ? '#07101a' : color, bg: solid ? color : withAlpha(color, 0.12), border: solid ? null : withAlpha(color, 0.36), size, align, upper: false, ls: 0.4, alpha });
}

/** Ok + etiket */
export function arrowLabel(ctx, x1, y1, x2, y2, label, opts = {}) {
  const { color = C.accent2, lw = 2.2, size = 11, alpha = 1, labelDy = -8, curve = 0 } = opts;
  D.arrow(ctx, x1, y1, x2, y2, { color, lw, alpha, head: 10, curve });
  if (label) {
    const mx = (x1 + x2) / 2 - (y2 - y1) * curve, my = (y1 + y2) / 2 + (x2 - x1) * curve;
    D.text(ctx, label, mx, my + labelDy, { size, family: 'mono', weight: 600, color, align: 'center', alpha });
  }
}

/** Parçacık bulutu: kod parçaları/bitler yukarı akar */
export function floatingBits(ctx, t, opts = {}) {
  const { x = 0, y = 0, w = 400, h = 200, count = 16, color = C.accent, alpha = 0.5, chars = '0101LUTFF', speed = 0.25 } = opts;
  for (let i = 0; i < count; i++) {
    const life = mod(t * speed * (0.6 + rand(i * 3.1) * 0.8) + rand(i * 7.7), 1);
    const px = x + rand(i * 5.3 + 1) * w + Math.sin(t * 0.6 + i) * 10;
    const py = y + h * (1 - life);
    const ch = chars[Math.floor(rand(i * 9.1 + Math.floor(life * 4)) * chars.length)];
    const a = Math.sin(Math.PI * life) * alpha;
    if (a > 0.02) D.text(ctx, ch, px, py, { size: 11 + rand(i * 2.3) * 6, family: 'mono', weight: 600, color, alpha: a, align: 'center' });
  }
}

/** Buzzer/okuma için biçimlendiriciler */
export const fmt = (n, d = 1) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
export const fmtInt = (n) => Number(n).toLocaleString('tr-TR');
