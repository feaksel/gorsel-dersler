// ---------------------------------------------------------------------------
// elec.js — Analog elektronik sahneleri için devre, dalga ve ölçüm çizim dili
// Tüm sahne ve laboratuvarlar aynı görsel grameri paylaşır (1600×900 dünya).
// ---------------------------------------------------------------------------
import * as D from './draw.js';

const { TAU, clamp, lerp, mod, withAlpha, roundRect, text, circle, glowDot, panel, measureText } = D;

export const COL = {
  v: '#ffd166',        // gerilim
  i: '#6ee7ff',        // akım
  p: '#ff8f6b',        // güç / sinyal
  good: '#7ee0a8',     // doğru / yeşil
  hot: '#ff6b6b',      // sıcak / hata
  wire: 'rgba(226,238,255,0.86)',
  dim: 'rgba(196,214,240,0.42)',
  ink: '#f5f8fd',
  soft: 'rgba(222,234,250,0.72)',
  faint: 'rgba(190,210,236,0.34)',
  purple: '#b49cff',
  blue: '#7bb6ff',
  gold: '#ffd166',
};

// --- Biçimlendirme ----------------------------------------------------------
export const fmtTr = (n, d = 2) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
export const fmtInt = (n) => Math.round(n).toLocaleString('tr-TR');
export const fmtSci = (n, d = 2) => {
  if (!Number.isFinite(n) || n === 0) return '0';
  const e = Math.floor(Math.log10(Math.abs(n)));
  const m = n / Math.pow(10, e);
  return `${fmtTr(m, d)}×10^${e}`;
};
export const fmtOhm = (ohm) => {
  if (ohm >= 1e6) return `${fmtTr(ohm / 1e6, 2)} MΩ`;
  if (ohm >= 1e3) return `${fmtTr(ohm / 1e3, 2)} kΩ`;
  return `${fmtTr(ohm, 1)} Ω`;
};
export const fmtCap = (f) => {
  if (f >= 1e-3) return `${fmtTr(f * 1e3, 1)} mF`;
  if (f >= 1e-6) return `${fmtTr(f * 1e6, 1)} µF`;
  if (f >= 1e-9) return `${fmtTr(f * 1e9, 1)} nF`;
  return `${fmtTr(f * 1e12, 1)} pF`;
};
export const fmtInd = (h) => {
  if (h >= 1) return `${fmtTr(h, 2)} H`;
  if (h >= 1e-3) return `${fmtTr(h * 1e3, 1)} mH`;
  return `${fmtTr(h * 1e6, 1)} µH`;
};
export const fmtHz = (f) => {
  if (f >= 1e6) return `${fmtTr(f / 1e6, 2)} MHz`;
  if (f >= 1e3) return `${fmtTr(f / 1e3, 2)} kHz`;
  return `${fmtTr(f, 1)} Hz`;
};
export const fmtAmp = (a) => {
  const abs = Math.abs(a);
  if (abs >= 1) return `${fmtTr(a, 2)} A`;
  if (abs >= 1e-3) return `${fmtTr(a * 1e3, 2)} mA`;
  if (abs >= 1e-6) return `${fmtTr(a * 1e6, 2)} µA`;
  return `${fmtTr(a * 1e9, 1)} nA`;
};
export const fmtVolt = (v) => {
  const abs = Math.abs(v);
  if (abs >= 1) return `${fmtTr(v, 2)} V`;
  if (abs >= 1e-3) return `${fmtTr(v * 1e3, 2)} mV`;
  return `${fmtTr(v * 1e6, 1)} µV`;
};

// --- Yol & akış -------------------------------------------------------------
function segLen(a, b) { return Math.hypot(b[0] - a[0], b[1] - a[1]); }
export function pathLength(pts) {
  let L = 0;
  for (let i = 1; i < pts.length; i++) L += segLen(pts[i - 1], pts[i]);
  return L;
}
export function pointAt(pts, s) {
  const total = pathLength(pts);
  let target = clamp(s, 0, 1) * total;
  for (let i = 1; i < pts.length; i++) {
    const l = segLen(pts[i - 1], pts[i]);
    if (target <= l || i === pts.length - 1) {
      const k = l > 0 ? clamp(target / l, 0, 1) : 0;
      return [lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)];
    }
    target -= l;
  }
  return pts[pts.length - 1];
}

/** Devre teli (köşeleri yuvarlatılmış polyline). */
export function wire(ctx, pts, opts = {}) {
  const { color = COL.wire, lw = 2.6, alpha = 1, dash = null, glow = 0, route = 8 } = opts;
  if (alpha <= 0.001 || !pts || pts.length < 2) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (dash) ctx.setLineDash(dash);
  if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1], cur = pts[i];
    if (i < pts.length - 1 && route) {
      const next = pts[i + 1];
      const d1 = segLen(prev, cur), d2 = segLen(cur, next);
      const r = Math.min(route, d1 / 2, d2 / 2);
      if (r > 0.5) {
        const a = [cur[0] + (prev[0] - cur[0]) * (r / d1), cur[1] + (prev[1] - cur[1]) * (r / d1)];
        const b = [cur[0] + (next[0] - cur[0]) * (r / d2), cur[1] + (next[1] - cur[1]) * (r / d2)];
        ctx.lineTo(a[0], a[1]);
        ctx.quadraticCurveTo(cur[0], cur[1], b[0], b[1]);
        continue;
      }
    }
    ctx.lineTo(cur[0], cur[1]);
  }
  ctx.stroke();
  ctx.restore();
}

/** Tel üzerinde akan yük/akım noktaları. */
export function flow(ctx, pts, t, opts = {}) {
  const {
    count = 7, speed = 90, color = COL.i, size = 4.2, alpha = 1, reverse = false, fadeEnds = true,
    offset = 0, shape = 'dot',
  } = opts;
  if (alpha <= 0.001) return;
  const total = pathLength(pts);
  if (total < 4) return;
  for (let i = 0; i < count; i++) {
    let s = mod((t * speed) / total + i / count + offset, 1);
    if (reverse) s = 1 - s;
    const [x, y] = pointAt(pts, s);
    const fade = fadeEnds ? Math.min(1, s * 9, (1 - s) * 9) : 1;
    if (shape === 'square') {
      ctx.save(); ctx.globalAlpha *= alpha * fade; ctx.fillStyle = color; ctx.shadowColor = color; ctx.shadowBlur = 12;
      roundRect(ctx, x - size, y - size, size * 2, size * 2, 2.5); ctx.fill(); ctx.restore();
    } else {
      glowDot(ctx, x, y, size, color, 12, alpha * fade);
    }
  }
}

export function nodeDot(ctx, x, y, opts = {}) {
  const { r = 5.5, color = COL.wire, alpha = 1 } = opts;
  if (alpha <= 0.001) return;
  circle(ctx, x, y, r, { fill: color, alpha });
  circle(ctx, x, y, r + 3, { stroke: withAlpha('#ffffff', 0.12 * alpha), lw: 1.2 });
}

// --- Devre elemanları -------------------------------------------------------
// Her eleman (x, y) merkezli; h yatay, v dikey; len uçtan uca toplam uzunluk.

function labelPair(ctx, x, y, orient, opts, defaultColor) {
  const { label, value, color = defaultColor, labelColor = '#e9f1fc', valueColor = null, size = 14.5, labelAbove = true } = opts;
  if (orient === 'h') {
    if (label && labelAbove) text(ctx, label, x, y - 34, { size, family: 'mono', weight: 600, color: labelColor, align: 'center' });
    if (value) text(ctx, value, x, y + 48, { size: size + 0.5, family: 'mono', weight: 600, color: valueColor || color, align: 'center' });
    if (label && !labelAbove) text(ctx, label, x, y + 34, { size, family: 'mono', weight: 600, color: labelColor, align: 'center' });
  } else {
    if (label) text(ctx, label, x + 34, y - 6, { size, family: 'mono', weight: 600, color: labelColor, align: 'left' });
    if (value) text(ctx, value, x + 34, y + 17, { size: size + 0.5, family: 'mono', weight: 600, color: valueColor || color, align: 'left' });
  }
}

export function resistor(ctx, x, y, len = 120, opts = {}) {
  const {
    orient = 'h', label = null, value = null, color = COL.wire, body = '#0d1628', active = 0,
    alpha = 1, lw = 2.6, rw = 0.56, bodyH = 34, valueColor = null, labelColor = null,
  } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x, y);
  if (orient === 'v') ctx.rotate(Math.PI / 2);
  const bw = len * rw, lead = (len - bw) / 2;
  ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-len / 2, 0); ctx.lineTo(-bw / 2, 0); ctx.moveTo(bw / 2, 0); ctx.lineTo(len / 2, 0); ctx.stroke();
  if (active > 0.01) { ctx.shadowColor = COL.hot; ctx.shadowBlur = 22 * active; }
  roundRect(ctx, -bw / 2, -bodyH / 2, bw, bodyH, 6);
  const g = ctx.createLinearGradient(0, -bodyH / 2, 0, bodyH / 2);
  g.addColorStop(0, active > 0.01 ? D.mix(body, COL.hot, 0.28 * active) : D.mix(body, '#ffffff', 0.06));
  g.addColorStop(1, body);
  ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = withAlpha(color, 0.78); ctx.lineWidth = 2; ctx.stroke();
  if (active > 0.01) {
    ctx.shadowColor = COL.hot; ctx.shadowBlur = 18 * active; ctx.strokeStyle = withAlpha(COL.hot, 0.35 + 0.5 * active); ctx.lineWidth = 1.4; ctx.stroke();
  }
  ctx.restore();
  if (label || value) labelPair(ctx, x, y, orient, { label, value, color: valueColor || COL.v, labelColor: labelColor || '#e9f1fc' }, COL.v);
}

export function battery(ctx, x, y, opts = {}) {
  const {
    orient = 'h', label = null, value = null, color = COL.v, flip = false, alpha = 1, size = 1, valueColor = null,
  } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x, y);
  if (orient === 'v') ctx.rotate(-Math.PI / 2);
  if (flip) ctx.scale(-1, 1);
  const s = size;
  ctx.strokeStyle = color; ctx.lineWidth = 2.8; ctx.lineCap = 'round';
  // Uzun çizgi + (sol), kısa çizgi − (sağ)
  ctx.beginPath(); ctx.moveTo(-len_half(), 0); ctx.lineTo(-10 * s, 0); ctx.moveTo(10 * s, 0); ctx.lineTo(len_half(), 0); ctx.stroke();
  ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(-10 * s, -25 * s); ctx.lineTo(-10 * s, 25 * s); ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(8 * s, -13 * s); ctx.lineTo(8 * s, 13 * s); ctx.stroke();
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(20 * s, -25 * s); ctx.lineTo(20 * s, 25 * s); ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(36 * s, -13 * s); ctx.lineTo(36 * s, 13 * s); ctx.stroke();
  ctx.strokeStyle = withAlpha(color, 0.8); ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(36 * s, 0); ctx.lineTo(len_half(), 0); ctx.stroke();
  // kutuplar
  text(ctx, '+', -10 * s, -34 * s, { size: 17, family: 'mono', weight: 700, color, align: 'center' });
  text(ctx, '−', 36 * s, -34 * s, { size: 20, family: 'mono', weight: 700, color: withAlpha('#dfe9fb', 0.8), align: 'center' });
  ctx.restore();
  if (label || value) {
    if (orient === 'h') {
      if (label) text(ctx, label, x, y - 60, { size: 14.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
      if (value) text(ctx, value, x + 10, y + 56, { size: 16.5, family: 'mono', weight: 600, color: valueColor || COL.v, align: 'center' });
    } else {
      if (label) text(ctx, label, x + 34, y - 6, { size: 14.5, family: 'mono', weight: 600, color: '#e9f1fc' });
      if (value) text(ctx, value, x + 34, y + 18, { size: 16.5, family: 'mono', weight: 600, color: valueColor || COL.v });
    }
  }
  function len_half() { return 62 * s; }
}

export function acSource(ctx, x, y, opts = {}) {
  const { r = 34, label = null, value = null, color = COL.v, phase = 0, alpha = 1, wireColor = COL.wire } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  // lead uçları (yatay)
  ctx.strokeStyle = wireColor; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 62, y); ctx.lineTo(x - r, y); ctx.moveTo(x + r, y); ctx.lineTo(x + 62, y); ctx.stroke();
  circle(ctx, x, y, r, { fill: 'rgba(9,15,27,0.9)', stroke: color, lw: 2.4 });
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r - 5, 0, TAU); ctx.clip();
  D.plot(ctx, (u) => Math.sin(TAU * 1.5 * u + phase), { x: x - r, y, w: r * 2, amp: r * 0.46, color, lw: 2.4, samples: 80, from: 0.02, to: 0.98 });
  ctx.restore();
  ctx.restore();
  if (label) text(ctx, label, x, y - r - 18, { size: 14.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center', alpha });
  if (value) text(ctx, value, x, y + r + 28, { size: 16, family: 'mono', weight: 600, color: COL.v, align: 'center', alpha });
}

export function currentSource(ctx, x, y, opts = {}) {
  const { r = 34, label = null, value = null, color = COL.i, dir = 1, alpha = 1 } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  ctx.strokeStyle = COL.wire; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 62, y); ctx.lineTo(x - r, y); ctx.moveTo(x + r, y); ctx.lineTo(x + 62, y); ctx.stroke();
  circle(ctx, x, y, r, { fill: 'rgba(9,15,27,0.9)', stroke: color, lw: 2.4 });
  const s = dir >= 0 ? 1 : -1;
  D.arrow(ctx, x - 16 * s, y, x + 16 * s, y, { color, lw: 2.8, head: 10 });
  ctx.restore();
  if (label) text(ctx, label, x, y - r - 18, { size: 14.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center', alpha });
  if (value) text(ctx, value, x, y + r + 28, { size: 16, family: 'mono', weight: 600, color: COL.i, align: 'center', alpha });
}

export function capacitor(ctx, x, y, len = 100, opts = {}) {
  const {
    orient = 'h', label = null, value = null, color = COL.wire, polarized = false, charge = 0,
    alpha = 1, lw = 3.2, plateH = 46, gap = 14, valueColor = null,
  } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x, y);
  if (orient === 'v') ctx.rotate(Math.PI / 2);
  const lead = len / 2 - gap / 2;
  ctx.strokeStyle = color; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-len / 2, 0); ctx.lineTo(-gap / 2, 0); ctx.moveTo(gap / 2, 0); ctx.lineTo(len / 2, 0); ctx.stroke();
  if (charge > 0.01) {
    ctx.save(); ctx.shadowColor = COL.i; ctx.shadowBlur = 20 * clamp(charge);
    const cg = ctx.createLinearGradient(-gap / 2 - 14, 0, gap / 2 + 14, 0);
    cg.addColorStop(0, withAlpha(COL.i, 0.35 * charge)); cg.addColorStop(0.5, withAlpha(COL.v, 0.12 * charge)); cg.addColorStop(1, withAlpha(COL.i, 0.35 * charge));
    ctx.fillStyle = cg; ctx.fillRect(-gap / 2, -plateH / 2, gap, plateH);
    ctx.restore();
  }
  ctx.strokeStyle = polarized ? COL.v : color; ctx.lineWidth = lw;
  ctx.beginPath(); ctx.moveTo(-gap / 2, -plateH / 2); ctx.lineTo(-gap / 2, plateH / 2); ctx.stroke();
  if (polarized) {
    ctx.strokeStyle = withAlpha('#dfe9fb', 0.82);
    ctx.beginPath(); ctx.moveTo(gap / 2 + 4, -plateH / 2); ctx.quadraticCurveTo(gap / 2 - 5, 0, gap / 2 + 4, plateH / 2); ctx.stroke();
    text(ctx, '+', -gap / 2 - 15, -plateH / 2 + 3, { size: 15, family: 'mono', weight: 700, color: COL.v, align: 'center' });
  } else {
    ctx.strokeStyle = withAlpha('#dfe9fb', 0.82);
    ctx.beginPath(); ctx.moveTo(gap / 2, -plateH / 2); ctx.lineTo(gap / 2, plateH / 2); ctx.stroke();
  }
  ctx.restore();
  if (label || value) labelPair(ctx, x, y, orient, { label, value, color: valueColor || COL.v, labelColor: '#e9f1fc', size: 14.5 }, COL.v);
}

export function inductor(ctx, x, y, len = 120, opts = {}) {
  const { orient = 'h', label = null, value = null, color = COL.wire, field = 0, alpha = 1, valueColor = null } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x, y);
  if (orient === 'v') ctx.rotate(Math.PI / 2);
  const bodyLen = len * 0.62, lead = (len - bodyLen) / 2;
  ctx.strokeStyle = color; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-len / 2, 0); ctx.lineTo(-bodyLen / 2, 0); ctx.moveTo(bodyLen / 2, 0); ctx.lineTo(len / 2, 0); ctx.stroke();
  const bumps = 4, bw = bodyLen / bumps;
  ctx.strokeStyle = withAlpha(COL.v, 0.85); ctx.lineWidth = 3;
  if (field > 0.01) { ctx.save(); ctx.shadowColor = COL.p; ctx.shadowBlur = 18 * clamp(field); }
  ctx.beginPath();
  for (let i = 0; i < bumps; i++) {
    const x0 = -bodyLen / 2 + i * bw;
    ctx.arc(x0 + bw / 2, 0, bw / 2, Math.PI, 0, false);
  }
  ctx.stroke();
  if (field > 0.01) ctx.restore();
  ctx.restore();
  if (field > 0.01) {
    // manyetik alan yayları
    const r = 42;
    ctx.save(); ctx.globalAlpha *= alpha * clamp(field);
    for (let k = 0; k < 3; k++) {
      ctx.strokeStyle = withAlpha(COL.p, 0.34 - k * 0.08); ctx.lineWidth = 1.6; ctx.setLineDash([4, 7]);
      ctx.beginPath();
      if (orient === 'h') {
        ctx.ellipse(x, y, len * 0.36 + k * 12, r + k * 15, 0, 0, TAU);
      } else {
        ctx.ellipse(x, y, r + k * 15, len * 0.36 + k * 12, 0, 0, TAU);
      }
      ctx.stroke();
    }
    ctx.restore();
  }
  if (label || value) labelPair(ctx, x, y, orient, { label, value, color: valueColor || COL.v, labelColor: '#e9f1fc', size: 14.5 }, COL.v);
}

export function diode(ctx, x, y, len = 110, opts = {}) {
  const {
    orient = 'h', flip = false, type = 'diode', label = null, value = null, color = COL.wire,
    lit = 0, alpha = 1, valueColor = null,
  } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x, y);
  if (orient === 'v') ctx.rotate(Math.PI / 2);
  if (flip) ctx.scale(-1, 1);
  const s = 30;
  ctx.strokeStyle = color; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-len / 2, 0); ctx.lineTo(-s, 0); ctx.moveTo(s + 4, 0); ctx.lineTo(len / 2, 0); ctx.stroke();
  const dcol = lit > 0.01 ? D.mix('#dbe7fb', '#ff8f6b', clamp(lit)) : '#dbe7fb';
  ctx.fillStyle = withAlpha(dcol, 0.92); ctx.strokeStyle = dcol; ctx.lineWidth = 2.8;
  if (lit > 0.01) { ctx.save(); ctx.shadowColor = COL.p; ctx.shadowBlur = 22 * clamp(lit); }
  // üçgen (anot solda, katot sağda)
  ctx.beginPath(); ctx.moveTo(-s, -s * 0.86); ctx.lineTo(-s, s * 0.86); ctx.lineTo(s, 0); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(s, -s * 0.9); ctx.lineTo(s, s * 0.9);
  if (type === 'zener') { ctx.moveTo(s, -s * 0.9); ctx.lineTo(s - 9, -s * 0.9); ctx.moveTo(s, s * 0.9); ctx.lineTo(s + 9, s * 0.9); ctx.lineTo(s + 9, s * 0.9); }
  if (type === 'schottky') { ctx.moveTo(s, -s * 0.9); ctx.lineTo(s, -s * 0.9 - 8); ctx.lineTo(s - 8, -s * 0.9 - 8); ctx.moveTo(s, s * 0.9); ctx.lineTo(s, s * 0.9 + 8); ctx.lineTo(s + 8, s * 0.9 + 8); }
  ctx.stroke();
  if (lit > 0.01) ctx.restore();
  if (type === 'led') {
    const lc = withAlpha(lit > 0.01 ? '#ffcf5c' : '#9fb6d8', 0.55 + 0.45 * clamp(lit));
    ctx.strokeStyle = lc; ctx.lineWidth = 2.2;
    for (let k = 0; k < 2; k++) {
      const ox = 4 + k * 13, oy = -s * 0.55 - k * 3;
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + 15, oy - 17); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ox + 15, oy - 17); ctx.lineTo(ox + 8, oy - 16); ctx.moveTo(ox + 15, oy - 17); ctx.lineTo(ox + 14, oy - 9); ctx.stroke();
    }
    if (lit > 0.01) {
      const rg = ctx.createRadialGradient(4, 0, 0, 4, 0, 110);
      rg.addColorStop(0, withAlpha('#ffd166', 0.28 * clamp(lit))); rg.addColorStop(1, withAlpha('#ffd166', 0));
      ctx.save(); ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(4, 0, 110, 0, TAU); ctx.fill(); ctx.restore();
    }
  }
  ctx.restore();
  if (label || value) labelPair(ctx, x, y, orient, { label, value, color: valueColor || COL.v, labelColor: '#e9f1fc', size: 14.5 }, COL.v);
}

export function bjt(ctx, x, y, opts = {}) {
  const {
    type = 'npn', scale = 1, color = '#dbe7fb', label = null, value = null, active = 0,
    alpha = 1, labels = false, leads = true,
  } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x, y); ctx.scale(scale, scale);
  if (active > 0.01) { ctx.shadowColor = COL.p; ctx.shadowBlur = 14 * active; }
  ctx.strokeStyle = color; ctx.lineWidth = 2.8; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.fillStyle = color;
  // çember (bazı sembollerde)
  circle(ctx, 0, 0, 46, { stroke: withAlpha(color, 0.4), lw: 1.6 });
  // baz çizgisi ve lead
  ctx.beginPath(); ctx.moveTo(-62, 0); ctx.lineTo(-18, 0); ctx.moveTo(-18, -28); ctx.lineTo(-18, 28); ctx.stroke();
  // kollektör
  ctx.beginPath(); ctx.moveTo(-18, -9); ctx.lineTo(22, -36); ctx.lineTo(22, -72); ctx.stroke();
  // emetör + ok
  ctx.beginPath(); ctx.moveTo(-18, 9); ctx.lineTo(22, 36); ctx.lineTo(22, 72); ctx.stroke();
  // ok yönü
  if (type === 'npn') {
    const ax = -18 + (22 + 18) * 0.62, ay = 9 + (36 - 9) * 0.62;
    const ang = Math.atan2(27, 40);
    ctx.beginPath();
    ctx.moveTo(ax + 8 * Math.cos(ang), ay + 8 * Math.sin(ang));
    ctx.lineTo(ax - 12 * Math.cos(ang - 0.45), ay - 12 * Math.sin(ang - 0.45));
    ctx.lineTo(ax - 12 * Math.cos(ang + 0.45), ay - 12 * Math.sin(ang + 0.45));
    ctx.closePath(); ctx.fill();
  } else {
    const ax = -18 + (22 + 18) * 0.38, ay = 9 + (36 - 9) * 0.38;
    const ang = Math.atan2(27, 40) + Math.PI;
    ctx.beginPath();
    ctx.moveTo(ax + 8 * Math.cos(ang), ay + 8 * Math.sin(ang));
    ctx.lineTo(ax - 12 * Math.cos(ang - 0.45), ay - 12 * Math.sin(ang - 0.45));
    ctx.lineTo(ax - 12 * Math.cos(ang + 0.45), ay - 12 * Math.sin(ang + 0.45));
    ctx.closePath(); ctx.fill();
  }
  if (labels) {
    text(ctx, 'B', -66, -10, { size: 12, family: 'mono', color: withAlpha('#dbe7fb', 0.62), align: 'right' });
    text(ctx, 'C', 22, -82, { size: 12, family: 'mono', color: withAlpha('#dbe7fb', 0.62), align: 'center' });
    text(ctx, 'E', 22, 92, { size: 12, family: 'mono', color: withAlpha('#dbe7fb', 0.62), align: 'center' });
  }
  ctx.restore();
  if (value) text(ctx, value, x, y + 108 * scale, { size: 15, family: 'mono', weight: 600, color: COL.v, align: 'center', alpha });
  if (label) text(ctx, label, x + 62 * scale, y - 50 * scale, { size: 14.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'left', alpha });
}

export function mosfet(ctx, x, y, opts = {}) {
  const {
    type = 'nmos', scale = 1, color = '#dbe7fb', label = null, value = null, active = 0,
    alpha = 1, labels = false,
  } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x, y); ctx.scale(scale, scale);
  if (active > 0.01) { ctx.shadowColor = COL.p; ctx.shadowBlur = 14 * active; }
  const isN = type === 'nmos';
  ctx.strokeStyle = color; ctx.lineWidth = 2.8; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.fillStyle = color;
  circle(ctx, 0, 0, 48, { stroke: withAlpha(color, 0.36), lw: 1.6 });
  // kapı lead + plaka
  ctx.beginPath(); ctx.moveTo(-64, 0); ctx.lineTo(-30, 0); ctx.moveTo(-30, -28); ctx.lineTo(-30, 28); ctx.stroke();
  // kanal üç parça
  ctx.beginPath(); ctx.moveTo(-12, -30); ctx.lineTo(-12, -14); ctx.moveTo(-12, -8); ctx.lineTo(-12, 8); ctx.moveTo(-12, 14); ctx.lineTo(-12, 30); ctx.stroke();
  // savak (üst) ve kaynak (alt)
  ctx.beginPath(); ctx.moveTo(-12, -22); ctx.lineTo(24, -22); ctx.lineTo(24, -72); ctx.moveTo(-12, 22); ctx.lineTo(24, 22); ctx.lineTo(24, 72); ctx.stroke();
  // orta gövde bağlantısı ve ok
  ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(24, 0); ctx.stroke();
  const dir = isN ? -1 : 1; // NMOS oku kanala (sola), PMOS dışarı (sağa)
  ctx.beginPath();
  const ax = 8;
  if (isN) { ctx.moveTo(ax - 6, 0); ctx.lineTo(ax + 7, -6); ctx.lineTo(ax + 7, 6); }
  else { ctx.moveTo(ax + 6, 0); ctx.lineTo(ax - 7, -6); ctx.lineTo(ax - 7, 6); }
  ctx.closePath(); ctx.fill();
  if (labels) {
    text(ctx, 'G', -68, -10, { size: 12, family: 'mono', color: withAlpha('#dbe7fb', 0.62), align: 'right' });
    text(ctx, 'D', 24, -82, { size: 12, family: 'mono', color: withAlpha('#dbe7fb', 0.62), align: 'center' });
    text(ctx, 'S', 24, 92, { size: 12, family: 'mono', color: withAlpha('#dbe7fb', 0.62), align: 'center' });
  }
  ctx.restore();
  if (value) text(ctx, value, x, y + 106 * scale, { size: 15, family: 'mono', weight: 600, color: COL.v, align: 'center', alpha });
  if (label) text(ctx, label, x + 62 * scale, y - 52 * scale, { size: 14.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'left', alpha });
}

export function opamp(ctx, x, y, w = 150, opts = {}) {
  const {
    color = '#dbe7fb', label = null, alpha = 1, minusTop = false, lw = 2.8, stub = 30,
    plusLabel = '+', minusLabel = '−', fill = 'rgba(10,17,31,0.92)',
  } = opts;
  if (alpha <= 0.001) return null;
  const h = w * 1.06;
  const xL = x - w * 0.42, xR = x + w * 0.5;
  const yT = y - h / 2, yB = y + h / 2;
  const inPy = y - h * 0.23, inMy = y + h * 0.23;
  const plusY = minusTop ? inMy : inPy;
  const minusY = minusTop ? inPy : inMy;
  ctx.save(); ctx.globalAlpha *= alpha;
  ctx.beginPath(); ctx.moveTo(xL, yT); ctx.lineTo(xL, yB); ctx.lineTo(xR, y); ctx.closePath();
  ctx.fillStyle = fill; ctx.fill();
  ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.strokeStyle = withAlpha(COL.wire, 0.9); ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(xL - stub, plusY); ctx.lineTo(xL, plusY);
  ctx.moveTo(xL - stub, minusY); ctx.lineTo(xL, minusY);
  ctx.moveTo(xR, y); ctx.lineTo(xR + stub, y);
  ctx.stroke();
  text(ctx, plusLabel, xL + 15, plusY + 1, { size: 20, family: 'mono', weight: 700, color: COL.v, align: 'center', baseline: 'middle' });
  text(ctx, minusLabel, xL + 15, minusY + 1, { size: 22, family: 'mono', weight: 700, color: '#dbe7fb', align: 'center', baseline: 'middle' });
  if (label) text(ctx, label, x + w * 0.02, y + 1, { size: 12.5, family: 'mono', weight: 600, color: withAlpha('#dbe7fb', 0.72), align: 'center', baseline: 'middle', ls: 0.8 });
  ctx.restore();
  return {
    inPlus: [xL - stub, plusY], inMinus: [xL - stub, minusY],
    plusEdge: [xL, plusY], minusEdge: [xL, minusY],
    out: [xR + stub, y], outEdge: [xR, y],
    xL, xR, yT, yB, plusY, minusY, cx: x, cy: y, w, h,
  };
}

export function ground(ctx, x, y, opts = {}) {
  const { color = COL.wire, alpha = 1, lw = 2.6, s = 1 } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y - 14 * s); ctx.lineTo(x, y); ctx.stroke();
  const widths = [26, 17, 9];
  widths.forEach((hw, i) => {
    ctx.beginPath(); ctx.moveTo(x - hw * s, y + i * 7 * s); ctx.lineTo(x + hw * s, y + i * 7 * s); ctx.stroke();
  });
  ctx.restore();
}

export function switchSym(ctx, x, y, opts = {}) {
  const { open = true, color = COL.wire, label = null, alpha = 1, len = 96 } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - len / 2, y); ctx.lineTo(x - 22, y); ctx.moveTo(x + 22, y); ctx.lineTo(x + len / 2, y); ctx.stroke();
  circle(ctx, x - 22, y, 4.5, { fill: color });
  circle(ctx, x + 22, y, 4.5, { fill: color });
  ctx.beginPath(); ctx.moveTo(x - 22, y);
  if (open) ctx.lineTo(x + 18, y - 26); else ctx.lineTo(x + 22, y);
  ctx.strokeStyle = open ? COL.v : COL.good; ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
  if (label) text(ctx, label, x, y - 42, { size: 14, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center', alpha });
}

export function lamp(ctx, x, y, opts = {}) {
  const { r = 30, lit = 0, label = null, alpha = 1 } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  if (lit > 0.01) {
    const rg = ctx.createRadialGradient(x, y, 0, x, y, r * 3.6);
    rg.addColorStop(0, withAlpha('#ffd166', 0.42 * clamp(lit))); rg.addColorStop(1, withAlpha('#ffd166', 0));
    ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(x, y, r * 3.6, 0, TAU); ctx.fill();
  }
  circle(ctx, x, y, r, { fill: 'rgba(9,15,27,0.9)', stroke: withAlpha(lit > 0.01 ? '#ffe08a' : COL.wire, 0.82), lw: 2.4 });
  ctx.strokeStyle = withAlpha(lit > 0.01 ? '#ffe08a' : COL.wire, 0.85); ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(x - r * 0.5, y - r * 0.5); ctx.lineTo(x + r * 0.5, y + r * 0.5); ctx.moveTo(x + r * 0.5, y - r * 0.5); ctx.lineTo(x - r * 0.5, y + r * 0.5); ctx.stroke();
  ctx.restore();
  if (label) text(ctx, label, x, y + r + 24, { size: 14, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center', alpha });
}

export function transformer(ctx, x, y, opts = {}) {
  const { color = COL.wire, alpha = 1, label = null } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  // primer bobin (sol) ve sekonder (sağ)
  ctx.strokeStyle = withAlpha(COL.v, 0.9); ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i < 4; i++) ctx.arc(x - 34, y - 33 + i * 17 + 8.5, 8.5, Math.PI * 0.5, Math.PI * 1.5, true);
  ctx.stroke();
  ctx.beginPath();
  for (let i = 0; i < 4; i++) ctx.arc(x + 34, y - 33 + i * 17 + 8.5, 8.5, -Math.PI * 0.5, Math.PI * 0.5, false);
  ctx.stroke();
  // çekirdek
  ctx.strokeStyle = withAlpha('#dbe7fb', 0.55); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x - 6, y - 40); ctx.lineTo(x - 6, y + 40); ctx.moveTo(x + 6, y - 40); ctx.lineTo(x + 6, y + 40); ctx.stroke();
  // leadler
  ctx.strokeStyle = color; ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(x - 64, y - 32); ctx.lineTo(x - 42.5, y - 32); ctx.moveTo(x - 64, y + 32); ctx.lineTo(x - 42.5, y + 32);
  ctx.moveTo(x + 42.5, y - 32); ctx.lineTo(x + 64, y - 32); ctx.moveTo(x + 42.5, y + 32); ctx.lineTo(x + 64, y + 32);
  ctx.stroke();
  ctx.restore();
  if (label) text(ctx, label, x, y + 68, { size: 13.5, family: 'mono', weight: 600, color: COL.dim, align: 'center', alpha });
}

export function chip(ctx, x, y, w, h, opts = {}) {
  const {
    label = 'IC', sub = null, pins = 8, color = '#dbe7fb', accent = COL.p, glow = 0, alpha = 1, pinSide = 'both', notched = true,
  } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  // bacaklar
  ctx.strokeStyle = withAlpha(color, 0.75); ctx.lineWidth = 3; ctx.lineCap = 'round';
  const perSide = pins / 2;
  for (let i = 0; i < perSide; i++) {
    const px = x - w / 2 + (i + 0.5) * (w / perSide);
    ctx.beginPath(); ctx.moveTo(px, y - h / 2); ctx.lineTo(px, y - h / 2 - 16); ctx.moveTo(px, y + h / 2); ctx.lineTo(px, y + h / 2 + 16); ctx.stroke();
    if (glow > 0.01) {
      const on = 0.5 + 0.5 * Math.sin(glow * 6 + i * 1.7);
      circle(ctx, px, y - h / 2 - 16, 3, { fill: withAlpha(accent, 0.35 + 0.55 * on) });
    }
  }
  if (glow > 0.01) { ctx.shadowColor = accent; ctx.shadowBlur = 20 * clamp(glow); }
  roundRect(ctx, x - w / 2, y - h / 2, w, h, 10);
  const g = ctx.createLinearGradient(x - w / 2, y - h / 2, x + w / 2, y + h / 2);
  g.addColorStop(0, '#111b30'); g.addColorStop(1, '#070d1a');
  ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = withAlpha(color, 0.62); ctx.lineWidth = 2.2; ctx.stroke();
  ctx.shadowBlur = 0;
  if (notched) {
    ctx.beginPath(); ctx.arc(x - w / 2 + 22, y, 9, -Math.PI / 2, Math.PI / 2); ctx.strokeStyle = withAlpha(color, 0.4); ctx.lineWidth = 1.8; ctx.stroke();
  }
  text(ctx, label, x, y - (sub ? 3 : -5), { size: Math.min(20, w * 0.17), family: 'mono', weight: 700, color: '#eef4fd', align: 'center', baseline: 'middle', ls: 1 });
  if (sub) text(ctx, sub, x, y + 19, { size: 11.5, family: 'mono', weight: 500, color: COL.dim, align: 'center', baseline: 'middle' });
  ctx.restore();
}

// --- Ekranlar & grafikler ---------------------------------------------------
/** Osiloskop ekranı: grid + isteğe bağlı izler [{fn(u), color, lw, dash, glow, progress}] */
export function scope(ctx, x, y, w, h, opts = {}) {
  const { title = null, sub = null, accent = COL.i, t = 0, traces = [], gridX = 10, gridY = 8, alpha = 1, readouts = [] } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  panel(ctx, x, y, w, h, { fill: 'rgba(5,11,20,0.9)', stroke: 'rgba(255,255,255,0.11)', r: 16 });
  const px = x + 16, py = y + (title ? 44 : 16), pw = w - 32, ph = h - (title ? 44 : 16) - 16 - (readouts.length ? 32 : 0);
  const sg = ctx.createLinearGradient(px, py, px, py + ph);
  sg.addColorStop(0, 'rgba(12,30,42,0.7)'); sg.addColorStop(1, 'rgba(6,15,26,0.82)');
  roundRect(ctx, px, py, pw, ph, 8); ctx.fillStyle = sg; ctx.fill();
  ctx.save(); roundRect(ctx, px, py, pw, ph, 8); ctx.clip();
  ctx.strokeStyle = 'rgba(125,211,252,0.10)'; ctx.lineWidth = 1;
  for (let i = 1; i < gridX; i++) { const gx = px + (pw * i) / gridX; ctx.beginPath(); ctx.moveTo(gx, py); ctx.lineTo(gx, py + ph); ctx.stroke(); }
  for (let i = 1; i < gridY; i++) { const gy = py + (ph * i) / gridY; ctx.beginPath(); ctx.moveTo(px, gy); ctx.lineTo(px + pw, gy); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(125,211,252,0.22)'; ctx.setLineDash([4, 5]);
  ctx.beginPath(); ctx.moveTo(px, py + ph / 2); ctx.lineTo(px + pw, py + ph / 2); ctx.stroke();
  ctx.setLineDash([]);
  traces.forEach((tr) => {
    const p = tr.progress == null ? 1 : clamp(tr.progress);
    D.plot(ctx, (u) => tr.fn(u), {
      x: px, y: py + ph / 2 + (tr.dy || 0), w: pw, amp: (tr.amp ?? ph * 0.36), color: tr.color || accent,
      lw: tr.lw || 2.6, glow: tr.glow ?? 10, samples: 420, from: 0, to: p, dash: tr.dash || null, fnArg: tr.fnArg || null,
    });
  });
  ctx.restore();
  if (title) {
    text(ctx, title, x + 18, y + 25, { size: 12.5, family: 'mono', weight: 600, color: accent, ls: 1.3 });
    if (sub) text(ctx, sub, x + w - 18, y + 25, { size: 11.5, family: 'mono', weight: 500, color: COL.dim, align: 'right' });
  }
  if (readouts.length) {
    const ry = py + ph + 19;
    let rx = x + 18;
    readouts.forEach((r) => {
      text(ctx, r.l, rx, ry, { size: 10.5, family: 'mono', weight: 500, color: COL.dim });
      const lw = measureText(ctx, r.l, { size: 10.5, family: 'mono', weight: 500 });
      text(ctx, r.v, rx + lw + 7, ry, { size: 12, family: 'mono', weight: 600, color: r.color || accent });
      rx += lw + measureText(ctx, r.v, { size: 12, family: 'mono', weight: 600 }) + 26;
    });
  }
  roundRect(ctx, px, py, pw, ph, 8); ctx.strokeStyle = 'rgba(125,211,252,0.18)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.restore();
}

/** Dikdörtgen içinde parametrik fonksiyon grafiği: fn(x) -> y (veri koordinatları). */
export function plotXY(ctx, x, y, w, h, fn, opts = {}) {
  const {
    xMin = 0, xMax = 1, yMin = 0, yMax = 1, color = COL.i, lw = 2.8, alpha = 1, samples = 240,
    from = 0, to = 1, dash = null, glow = 0, step = 1, clip = true,
  } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  if (clip) { ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); }
  ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
  if (dash) ctx.setLineDash(dash);
  ctx.beginPath();
  const n = Math.max(2, Math.round(samples * (to - from)));
  let started = false;
  for (let i = 0; i <= n; i += step) {
    const u = lerp(from, to, i / n);
    const xv = lerp(xMin, xMax, u);
    const yv = fn(xv, u);
    if (!Number.isFinite(yv)) { started = false; continue; }
    const px = x + u * w;
    const py = y + h - ((yv - yMin) / (yMax - yMin)) * h;
    if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.restore();
}

/** Çerçeveli grafik ekseni (grid + etiketler). */
export function graphFrame(ctx, x, y, w, h, opts = {}) {
  const {
    xLabel = '', yLabel = '', xTicks = [], yTicks = [], gridX = 0, gridY = 0, color = 'rgba(255,255,255,0.34)',
    labelColor = 'rgba(206,222,244,0.55)', alpha = 1, zeroX = null, zeroY = null, tickSize = 11.5,
  } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
  for (let i = 0; i <= gridX; i++) { const gx = x + (w * i) / Math.max(1, gridX); ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke(); }
  for (let i = 0; i <= gridY; i++) { const gy = y + (h * i) / Math.max(1, gridY); ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke(); }
  if (zeroX !== null) { ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.beginPath(); ctx.moveTo(x + w * zeroX, y); ctx.lineTo(x + w * zeroX, y + h); ctx.stroke(); }
  if (zeroY !== null) { ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.beginPath(); ctx.moveTo(x, y + h * (1 - zeroY)); ctx.lineTo(x + w, y + h * (1 - zeroY)); ctx.stroke(); }
  ctx.strokeStyle = color; ctx.lineWidth = 1.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y - 4); ctx.lineTo(x, y + h); ctx.lineTo(x + w + 6, y + h); ctx.stroke();
  if (xLabel) text(ctx, xLabel, x + w, y - 10, { size: 12.5, family: 'mono', weight: 500, color: labelColor, align: 'right' });
  if (yLabel) text(ctx, yLabel, x - 10, y - 12, { size: 12.5, family: 'mono', weight: 500, color: labelColor, align: 'left' });
  xTicks.forEach((tk) => {
    const tx = x + w * tk.p;
    D.line(ctx, tx, y + h, tx, y + h + 5, { color, lw: 1.2 });
    text(ctx, tk.l, tx, y + h + 21, { size: tickSize, family: 'mono', color: labelColor, align: 'center' });
  });
  yTicks.forEach((tk) => {
    const ty = y + h * (1 - tk.p);
    D.line(ctx, x - 5, ty, x, ty, { color, lw: 1.2 });
    text(ctx, tk.l, x - 10, ty, { size: tickSize, family: 'mono', color: labelColor, align: 'right', baseline: 'middle' });
  });
  ctx.restore();
}

/** Bode grafiği: lp/hp veya özel |H(f)| fonksiyonu; log frekans ekseni. */
export function bodePlot(ctx, x, y, w, h, opts = {}) {
  const {
    fMin = 10, fMax = 1e6, gainMax = 20, gainMin = -60, magFn, color = COL.i, phaseFn = null,
    cursorF = null, alpha = 1, grid = true, labelColor = 'rgba(206,222,244,0.55)', fill = null,
    name = null, dash = null, lw = 2.8, glow = 12,
  } = opts;
  if (alpha <= 0.001) return;
  const lx = (f) => x + ((Math.log10(f) - Math.log10(fMin)) / (Math.log10(fMax) - Math.log10(fMin))) * w;
  const gy = (g) => y + h - ((clamp(g, gainMin, gainMax) - gainMin) / (gainMax - gainMin)) * h;
  ctx.save(); ctx.globalAlpha *= alpha;
  const gStep = (gainMax - gainMin) > 75 ? 20 : 10;
  const gStart = Math.ceil(gainMin / gStep) * gStep;
  if (grid) {
    ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
    for (let dec = Math.ceil(Math.log10(fMin)); dec <= Math.floor(Math.log10(fMax)); dec++) {
      for (let m = 1; m <= 9; m++) {
        const f = m * Math.pow(10, dec);
        if (f < fMin || f > fMax) continue;
        const gx = lx(f);
        ctx.strokeStyle = m === 1 ? 'rgba(255,255,255,0.13)' : 'rgba(255,255,255,0.05)';
        ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke();
      }
    }
    for (let g = gStart; g <= gainMax; g += gStep) {
      const yy = gy(g);
      ctx.strokeStyle = g === 0 ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.07)';
      ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke();
    }
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.32)'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(x, y - 5); ctx.lineTo(x, y + h); ctx.lineTo(x + w + 6, y + h); ctx.stroke();
  // eksen etiketleri
  for (let dec = Math.ceil(Math.log10(fMin)); dec <= Math.floor(Math.log10(fMax)); dec++) {
    const f = Math.pow(10, dec);
    if (f < fMin || f > fMax) continue;
    const gx = lx(f);
    D.line(ctx, gx, y + h, gx, y + h + 5, { color: 'rgba(255,255,255,0.32)', lw: 1.2 });
    const lbl = dec >= 6 ? `${Math.pow(10, dec - 6)}M` : dec >= 3 ? `${Math.pow(10, dec - 3)}k` : `${f}`;
    text(ctx, lbl, gx, y + h + 20, { size: 10.5, family: 'mono', color: labelColor, align: 'center' });
  }
  for (let g = gStart; g <= gainMax; g += gStep) {
    text(ctx, `${g}`, x - 9, gy(g), { size: 10.5, family: 'mono', color: labelColor, align: 'right', baseline: 'middle' });
  }
  text(ctx, 'f (Hz)', x + w, y - 12, { size: 11, family: 'mono', color: labelColor, align: 'right' });
  text(ctx, 'kazanç (dB)', x, y - 12, { size: 11, family: 'mono', color: labelColor });
  // eğri
  const N = 260;
  const pts = [];
  for (let i = 0; i <= N; i++) {
    const f = Math.pow(10, lerp(Math.log10(fMin), Math.log10(fMax), i / N));
    const g = magFn(f);
    pts.push([lx(f), gy(g)]);
  }
  if (fill) {
    ctx.save(); ctx.beginPath(); ctx.moveTo(pts[0][0], y + h);
    pts.forEach((p) => ctx.lineTo(p[0], p[1]));
    ctx.lineTo(pts[pts.length - 1][0], y + h); ctx.closePath();
    ctx.fillStyle = fill; ctx.fill(); ctx.restore();
  }
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
  if (dash) ctx.setLineDash(dash);
  ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke();
  ctx.restore();
  if (phaseFn) {
    ctx.save(); ctx.strokeStyle = withAlpha(COL.purple, 0.85); ctx.lineWidth = 1.8; ctx.setLineDash([5, 5]);
    ctx.beginPath();
    for (let i = 0; i <= N; i++) {
      const f = Math.pow(10, lerp(Math.log10(fMin), Math.log10(fMax), i / N));
      const ph = phaseFn(f); // -180..0 → alt bölge
      const yy = y + h - 8 + (ph / 180) * 34;
      if (i === 0) ctx.moveTo(lx(f), yy); else ctx.lineTo(lx(f), yy);
    }
    ctx.stroke(); ctx.restore();
  }
  if (cursorF != null) {
    const cx = lx(clamp(cursorF, fMin, fMax));
    D.line(ctx, cx, y, cx, y + h, { color: 'rgba(255,255,255,0.34)', lw: 1.2, dash: [4, 5] });
    const gyv = gy(magFn(clamp(cursorF, fMin, fMax)));
    glowDot(ctx, cx, gyv, 5.5, '#ffffff', 18, 1);
  }
  if (name) {
    const last = pts[pts.length - 1];
    text(ctx, name, x + w - 8, clamp(pts[Math.floor(N * 0.72)][1] - 12, y + 14, y + h - 8), { size: 11.5, family: 'mono', weight: 600, color, align: 'right' });
  }
  ctx.restore();
}

/** HUD okuma kutusu. */
export function readoutBox(ctx, x, y, w, h, label, value, opts = {}) {
  const { accent = COL.v, sub = null, alpha = 1, big = false, align = 'left' } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  panel(ctx, x, y, w, h, { fill: 'rgba(9,15,28,0.8)', stroke: withAlpha(accent, 0.26), r: 13 });
  ctx.fillStyle = accent; ctx.globalAlpha *= 0.9; roundRect(ctx, x, y + 10, 3, h - 20, 2); ctx.fill(); ctx.globalAlpha = alpha;
  const tx = align === 'center' ? x + w / 2 : x + 16;
  const al = align === 'center' ? 'center' : 'left';
  text(ctx, label, tx, y + (big ? 24 : 21), { size: 10.5, family: 'mono', weight: 600, color: withAlpha('#d4e2f7', 0.55), ls: 0.9, align: al });
  text(ctx, value, tx, y + (big ? h - 16 : h - 13), { size: big ? 30 : 20, family: 'display', weight: 600, color: '#f7f9fd', align: al });
  if (sub) text(ctx, sub, x + w - 14, y + h - 14, { size: 10.5, family: 'mono', color: withAlpha(accent, 0.85), align: 'right' });
  ctx.restore();
}

/** Küçük LED / durum noktası. */
export function ledDot(ctx, x, y, on = 1, color = COL.good, r = 5) {
  glowDot(ctx, x, y, r, color, 14, 0.25 + 0.75 * clamp(on));
}

/** Elektronik PCB izi deseni (dekoratif zemin / PCB sahnesi). */
export function pcbTraces(ctx, x, y, w, h, t, opts = {}) {
  const { color = COL.p, alpha = 0.5, count = 7 } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  for (let i = 0; i < count; i++) {
    const y0 = y + h * (0.12 + (i / (count - 1)) * 0.76);
    const seed = i * 3.17 + 1.3;
    const pts = [[x, y0], [x + w * (0.18 + 0.08 * Math.sin(seed)), y0]];
    let cx = x + w * 0.26, cy = y0;
    for (let k = 0; k < 4; k++) {
      const dx = w * (0.14 + 0.07 * D.rand(seed + k * 1.9));
      const dy = (D.rand(seed + k * 2.7) - 0.5) * h * 0.34;
      cx += dx; cy = clamp(cy + dy, y + h * 0.08, y + h * 0.92);
      pts.push([cx, cy]);
    }
    pts.push([x + w, cy]);
    wire(ctx, pts, { color: withAlpha(color, alpha * 0.42), lw: 2, alpha: 1, route: 12 });
    const s = mod(t * 0.08 + i * 0.17, 1);
    const [px, py] = pointAt(pts, s);
    glowDot(ctx, px, py, 3.2, color, 12, alpha);
    circle(ctx, pts[pts.length - 1][0] - 10, pts[pts.length - 1][1], 5, { fill: withAlpha('#0b1424', 0.9), stroke: withAlpha(color, alpha * 0.7), lw: 1.6 });
    circle(ctx, pts[0][0] + 10, pts[0][1], 5, { fill: withAlpha('#0b1424', 0.9), stroke: withAlpha(color, alpha * 0.7), lw: 1.6 });
  }
  ctx.restore();
}

/** Breadboard çizimi: 2 yan (A-E, F-J) + güç rayları. */
export function breadboard(ctx, x, y, w, h, opts = {}) {
  const { alpha = 1, highlight = [], t = 0, accent = COL.p } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  roundRect(ctx, x, y, w, h, 16);
  ctx.fillStyle = '#e9e6de'; ctx.fill();
  ctx.strokeStyle = 'rgba(20,28,44,0.4)'; ctx.lineWidth = 2; ctx.stroke();
  // orta oluk
  const gapY = y + h / 2;
  roundRect(ctx, x + 16, gapY - 11, w - 32, 22, 5); ctx.fillStyle = '#bdb8ac'; ctx.fill();
  // güç rayları
  const railH = 24, topRail = y + 16, botRail = y + h - 16 - railH;
  ctx.fillStyle = 'rgba(196,52,52,0.14)'; ctx.fillRect(x + 28, topRail, w - 56, railH);
  ctx.fillStyle = 'rgba(52,92,196,0.14)'; ctx.fillRect(x + 28, botRail, w - 56, railH);
  D.line(ctx, x + 28, topRail + railH / 2, x + w - 28, topRail + railH / 2, { color: 'rgba(180,50,50,0.5)', lw: 1.4 });
  D.line(ctx, x + 28, botRail + railH / 2, x + w - 28, botRail + railH / 2, { color: 'rgba(50,84,180,0.5)', lw: 1.4 });
  // delikler
  const cols = Math.max(8, Math.floor((w - 56) / 26));
  const pitchX = (w - 56) / cols;
  const rowsTop = 5, rowsBot = 5;
  const colX = (ci) => x + 28 + (ci + 0.5) * pitchX;
  const groupH = gapY - 22 - (topRail + railH + 8);
  const rowYTop = (ri) => topRail + railH + 12 + ri * ((groupH - 12) / (rowsTop - 1 + 0.35));
  const rowYBot = (ri) => gapY + 24 + ri * ((groupH - 12) / (rowsBot - 1 + 0.35));
  ctx.fillStyle = 'rgba(30,38,52,0.55)';
  for (let ci = 0; ci < cols; ci++) {
    for (let ri = 0; ri < rowsTop; ri++) { ctx.beginPath(); ctx.arc(colX(ci), rowYTop(ri), 3.4, 0, TAU); ctx.fill(); }
    for (let ri = 0; ri < rowsBot; ri++) { ctx.beginPath(); ctx.arc(colX(ci), rowYBot(ri), 3.4, 0, TAU); ctx.fill(); }
    for (let k = 0; k < 2; k++) {
      ctx.beginPath(); ctx.arc(colX(ci), topRail + 7 + k * 10, 3.1, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(colX(ci), botRail + 7 + k * 10, 3.1, 0, TAU); ctx.fill();
    }
  }
  // vurgulanan sütunlar (aynı sütundaki 5 delik bağlı)
  highlight.forEach((ci, idx) => {
    const cx = colX(ci);
    const pulse = 0.55 + 0.45 * Math.sin(t * 3 + idx);
    ctx.save();
    ctx.strokeStyle = withAlpha(accent, 0.5 + 0.4 * pulse); ctx.lineWidth = 3; ctx.shadowColor = accent; ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.moveTo(cx, rowYTop(0)); ctx.lineTo(cx, rowYTop(rowsTop - 1)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, rowYBot(0)); ctx.lineTo(cx, rowYBot(rowsBot - 1)); ctx.stroke();
    ctx.restore();
  });
  ctx.restore();
  return { cols, colX, rowYTop, rowYBot, topRail, botRail, railH };
}
