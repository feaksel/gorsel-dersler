// Navigasyon sahneleri için ortak görsel yardımcılar (1600×900 tuval)
import * as D from '../engine/draw.js';

export const { TAU, clamp, lerp, prog, withAlpha, mod, rand } = D;
export const ease = D.ease;
export { ease as easing };
export const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
export const fmt = (n, d = 1) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
export const fmtSigned = (n, d = 1) => `${n >= 0 ? '+' : ''}${fmt(n, d)}`;

export const C = {
  CY: '#5ad7e8', VI: '#c084fc', GR: '#6ee7a8', AM: '#fbbf24', RED: '#ff7a6b', PK: '#f472b6',
  IND: '#818cf8', TEAL: '#2dd4bf', OR: '#fb923c', WHITE: '#f4f8fd', DIM: 'rgba(214,228,246,.62)', FAINT: 'rgba(206,222,244,.42)',
};

export function tag(c, x, y, label, col = C.VI, opts = {}) {
  return D.tag(c, x, y, label, {
    color: col, bg: withAlpha(col, 0.12), border: withAlpha(col, 0.34), size: 10.8, family: 'mono',
    weight: 600, padX: 9, padY: 5.5, r: 7, upper: false, ls: 0.2, ...opts,
  });
}

export function panelTitle(c, x, y, label, col = C.VI, opts = {}) {
  D.roundRect(c, x, y - 11, 4, 14, 2); c.fillStyle = col; c.fill();
  D.text(c, label, x + 12, y, { size: 10.8, family: 'mono', weight: 600, color: col, ls: 1.1, ...opts });
}

/** Çan eğrisi (pik (cx, baseY) noktasından yukarı doğru height kadar). */
export function gauss(c, cx, baseY, sigmaPx, height, col, opts = {}) {
  const { fill = null, lw = 2.4, dash = null, alpha = 1, meanColor = null, span = 3.8, label = null, labelDy = 16 } = opts;
  if (alpha <= 0.001) return;
  const step = Math.max(2, sigmaPx / 9);
  const x0 = cx - sigmaPx * span, x1 = cx + sigmaPx * span;
  c.save();
  c.globalAlpha *= alpha;
  c.beginPath();
  let first = true;
  for (let x = x0; x <= x1; x += step) {
    const z = (x - cx) / Math.max(1, sigmaPx);
    const y = baseY - height * Math.exp(-0.5 * z * z);
    if (first) { c.moveTo(x, y); first = false; } else c.lineTo(x, y);
  }
  c.strokeStyle = col; c.lineWidth = lw; c.lineJoin = 'round'; c.lineCap = 'round';
  if (dash) c.setLineDash(dash);
  c.stroke();
  if (fill) {
    c.lineTo(x1, baseY); c.lineTo(x0, baseY); c.closePath();
    c.fillStyle = fill; c.fill();
  }
  c.restore();
  if (meanColor) D.line(c, cx, baseY - height - 6, cx, baseY, { color: meanColor, lw: 1.3, dash: [3, 4], alpha });
  if (label) D.text(c, label, cx, baseY - height - labelDy, { size: 10.5, family: 'mono', weight: 600, color: col, align: 'center', alpha });
}

/** Piksel uzayında kovaryans elipsi (a, b yarıçaplar; angle rad; ekran y aşağı). */
export function ellipsePx(c, cx, cy, a, b, angle, opts = {}) {
  const { stroke = C.VI, fill = null, lw = 1.8, dash = null, alpha = 1 } = opts;
  if (alpha <= 0.001) return;
  c.save();
  c.globalAlpha *= alpha;
  c.beginPath();
  c.ellipse(cx, cy, Math.max(0.5, a), Math.max(0.5, b), angle, 0, TAU);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; if (dash) c.setLineDash(dash); c.stroke(); }
  c.restore();
}

/** Pusula gülü / kadranı. */
export function compassRose(c, cx, cy, r, t, opts = {}) {
  const { col = C.CY, col2 = C.VI, heading = null, needleCol = C.VI, labels = true, ticks = 36, spin = 0, alpha = 1, glow = 10 } = opts;
  c.save();
  c.globalAlpha *= alpha;
  c.strokeStyle = withAlpha(col, 0.34); c.lineWidth = 1.5;
  c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.stroke();
  c.strokeStyle = withAlpha(col, 0.15); c.lineWidth = 1;
  c.beginPath(); c.arc(cx, cy, r * 0.72, 0, TAU); c.stroke();
  const rot = spin * t;
  for (let i = 0; i < ticks; i++) {
    const a = rot + (i / ticks) * TAU;
    const major = i % (ticks / 4) === 0;
    const l = major ? 14 : i % (ticks / 12) === 0 ? 9 : 5;
    c.strokeStyle = withAlpha(major ? col2 : '#e8f0fc', major ? 0.75 : 0.28);
    c.lineWidth = major ? 1.8 : 1;
    c.beginPath();
    c.moveTo(cx + Math.sin(a) * (r - l), cy - Math.cos(a) * (r - l));
    c.lineTo(cx + Math.sin(a) * r, cy - Math.cos(a) * r);
    c.stroke();
  }
  if (labels) {
    ['K', 'D', 'G', 'B'].forEach((L, i) => {
      const a = rot + (i * Math.PI) / 2;
      D.text(c, L, cx + Math.sin(a) * (r + 18), cy - Math.cos(a) * (r + 18), {
        size: 12.5, family: 'mono', weight: 600, color: i === 0 ? col2 : 'rgba(222,234,248,.68)', align: 'center', baseline: 'middle',
      });
    });
  }
  if (heading !== null) {
    const a = (heading * Math.PI) / 180;
    c.save();
    c.strokeStyle = needleCol; c.lineWidth = 3.4; c.lineCap = 'round';
    if (glow) { c.shadowColor = needleCol; c.shadowBlur = glow; }
    c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.sin(a) * r * 0.86, cy - Math.cos(a) * r * 0.86); c.stroke();
    c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx - Math.sin(a) * r * 0.3, cy + Math.cos(a) * r * 0.3); c.strokeStyle = withAlpha('#dbe8ff', 0.35); c.lineWidth = 2.4; c.shadowBlur = 0; c.stroke();
    c.restore();
    D.glowDot(c, cx + Math.sin(a) * r * 0.86, cy - Math.cos(a) * r * 0.86, 4.8, needleCol, 12, 1);
  }
  D.circle(c, cx, cy, 5.5, { fill: '#091120', stroke: col, lw: 1.8 });
  D.circle(c, cx, cy, 2, { fill: '#ffffff' });
  c.restore();
}

/** Uydu ikonu (gövde + güneş panelleri). */
export function satIcon(c, x, y, s, col = C.CY, t = 0, alpha = 1) {
  if (alpha <= 0.001) return;
  c.save();
  c.translate(x, y);
  c.globalAlpha *= alpha;
  c.fillStyle = withAlpha(col, 0.85);
  c.strokeStyle = withAlpha(col, 0.8);
  c.lineWidth = 1.4;
  D.roundRect(c, -s * 0.52, -s * 0.34, s * 1.04, s * 0.68, s * 0.2); c.fill();
  c.fillStyle = withAlpha(col, 0.32);
  D.roundRect(c, -s * 1.6, -s * 0.24, s * 0.86, s * 0.48, s * 0.1); c.fill(); c.stroke();
  D.roundRect(c, s * 0.74, -s * 0.24, s * 0.86, s * 0.48, s * 0.1); c.fill(); c.stroke();
  c.fillStyle = withAlpha('#ffffff', 0.75);
  c.beginPath(); c.arc(0, 0, s * 0.13, 0, TAU); c.fill();
  // sinyal yayları
  const ph = mod(t * 0.6, 1);
  for (let k = 0; k < 2; k++) {
    const rr = s * (1.25 + k * 0.4) * (0.7 + 0.3 * ph);
    c.strokeStyle = withAlpha(col, 0.5 * (1 - ph) * (k === 0 ? 1 : 0.6));
    c.lineWidth = 1.1;
    c.beginPath(); c.arc(0, s * 0.5, rr, 0.3, Math.PI - 0.3); c.stroke();
  }
  c.restore();
}

export function blockArrow(c, x1, y1, x2, y2, opts = {}) {
  const { col = C.VI, lw = 3, head = 12, alpha = 1, dash = null, curve = 0, label = null, labelCol = null, labelDy = -12, labelSize = 10.5 } = opts;
  if (alpha <= 0.001) return;
  c.save();
  c.globalAlpha *= alpha;
  c.strokeStyle = col; c.fillStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round';
  if (dash) c.setLineDash(dash);
  const dx = x2 - x1, dy = y2 - y1;
  const mx = (x1 + x2) / 2 - dy * curve, my = (y1 + y2) / 2 + dx * curve;
  c.beginPath(); c.moveTo(x1, y1);
  if (curve !== 0) c.quadraticCurveTo(mx, my, x2, y2); else c.lineTo(x2, y2);
  c.stroke();
  const tx = curve !== 0 ? x2 - mx : dx, ty = curve !== 0 ? y2 - my : dy;
  const ang = Math.atan2(ty, tx);
  c.setLineDash([]);
  c.beginPath();
  c.moveTo(x2, y2);
  c.lineTo(x2 - head * Math.cos(ang - 0.42), y2 - head * Math.sin(ang - 0.42));
  c.lineTo(x2 - head * Math.cos(ang + 0.42), y2 - head * Math.sin(ang + 0.42));
  c.closePath(); c.fill();
  c.restore();
  if (label) D.text(c, label, (x1 + x2) / 2, (y1 + y2) / 2 + labelDy, { size: labelSize, family: 'mono', weight: 600, color: labelCol || col, align: 'center', alpha });
}

/** Manyetik alan çizgisi (dipol benzeri yay). */
export function fieldLine(c, x0, y0, x1, y1, bend, col, alpha = 0.2, lw = 1.2, dash = null) {
  const mx = (x0 + x1) / 2 + bend, my = (y0 + y1) / 2 - Math.abs(bend) * 0.7;
  c.save();
  c.globalAlpha *= alpha;
  c.strokeStyle = col; c.lineWidth = lw; if (dash) c.setLineDash(dash);
  c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(mx, my, x1, y1); c.stroke();
  c.restore();
}

/** Küçük sayısal okuma kutusu. */
export function readoutBox(c, x, y, w, h, label, value, col = C.CY, opts = {}) {
  const { fill = 'rgba(8,14,26,0.78)', size = 17, align = 'left' } = opts;
  D.panel(c, x, y, w, h, { fill, stroke: withAlpha(col, 0.24), r: 12 });
  if (align === 'center') {
    D.text(c, label, x + w / 2, y + 20, { size: 9.8, family: 'mono', weight: 600, color: withAlpha(col, 0.85), align: 'center', ls: 0.6 });
    D.text(c, value, x + w / 2, y + h - 13, { size, family: 'mono', weight: 600, color: '#f6f9fd', align: 'center' });
  } else {
    D.text(c, label, x + 14, y + 20, { size: 9.8, family: 'mono', weight: 600, color: withAlpha(col, 0.85), ls: 0.6 });
    D.text(c, value, x + 14, y + h - 13, { size, family: 'mono', weight: 600, color: '#f6f9fd' });
  }
}

// ---------------------------------------------------------------------------
// Dönen tel kafes Dünya (orthographic) — bölümler arası ortak görsel
// ---------------------------------------------------------------------------
const LAND = (() => {
  const pts = [];
  const N = 760;
  const golden = Math.PI * (3 - Math.sqrt(5));
  const noise = (x, y, z) => Math.sin(x * 2.3 + 0.7) * Math.cos(y * 2.1 - 0.4) + Math.sin(z * 2.8 + 1.2) * 0.6
    + Math.sin((x + y) * 4.1 + 0.3) * 0.35 + Math.cos((z - x) * 3.7) * 0.25;
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const th = golden * i;
    const x = Math.cos(th) * r, z = Math.sin(th) * r;
    if (noise(x, y, z) > 0.14) pts.push({ x, y, z, h: rand(i * 2.17 + 1), big: noise(x, y, z) > 0.65 });
  }
  return pts;
})();

export function globe(c, cx, cy, R, t, o = {}) {
  const { spin = 0.18, tilt = -0.36, accent = C.VI, accent2 = C.CY, marker = null, axes = null, land = true, grid = true, alpha = 1, coreAlpha = 1 } = o;
  if (alpha <= 0.001) return null;
  const ry = t * spin;
  const cosY = Math.cos(ry), sinY = Math.sin(ry);
  const cosT = Math.cos(tilt), sinT = Math.sin(tilt);
  const proj = (p) => {
    const x1 = p.x * cosY - p.z * sinY;
    const z1 = p.x * sinY + p.z * cosY;
    const y2 = p.y * cosT - z1 * sinT;
    const z2 = p.y * sinT + z1 * cosT;
    return { x: x1, y: y2, z: z2 };
  };
  const screen = (p) => { const q = proj(p); return [cx + q.x * R, cy - q.y * R, q.z]; };
  c.save();
  c.globalAlpha *= alpha;
  const halo = c.createRadialGradient(cx, cy, R * 0.1, cx, cy, R * 1.9);
  halo.addColorStop(0, withAlpha(accent2, 0.2)); halo.addColorStop(0.45, withAlpha(accent, 0.08)); halo.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = halo; c.fillRect(cx - R * 2.1, cy - R * 2.1, R * 4.2, R * 4.2);
  // disk
  const disc = c.createRadialGradient(cx - R * 0.32, cy - R * 0.34, R * 0.08, cx, cy, R);
  disc.addColorStop(0, `rgba(30,50,90,${0.42 * coreAlpha})`); disc.addColorStop(0.65, `rgba(10,20,40,${0.5 * coreAlpha})`); disc.addColorStop(1, `rgba(5,10,22,${0.7 * coreAlpha})`);
  c.fillStyle = disc; c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.fill();
  c.strokeStyle = withAlpha(accent2, 0.42); c.lineWidth = 1.5; c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.stroke();
  c.strokeStyle = withAlpha(accent2, 0.13); c.lineWidth = 1;
  c.beginPath(); c.arc(cx, cy, R * 1.08, 0, TAU); c.stroke();
  if (grid) {
    c.lineWidth = 1;
    for (let lat = -60; lat <= 60; lat += 30) {
      const la = (lat * Math.PI) / 180, rr = Math.cos(la), yy = Math.sin(la);
      c.beginPath(); let st = false;
      for (let a = 0; a <= 88; a++) {
        const th = (a / 88) * TAU;
        const q = proj({ x: Math.cos(th) * rr, y: yy, z: Math.sin(th) * rr });
        if (q.z > 0.02) { const sx = cx + q.x * R, sy = cy - q.y * R; if (!st) { c.moveTo(sx, sy); st = true; } else c.lineTo(sx, sy); } else st = false;
      }
      c.strokeStyle = withAlpha(accent2, 0.15); c.stroke();
    }
    for (let lon = 0; lon < 180; lon += 30) {
      const lo = (lon * Math.PI) / 180;
      c.beginPath(); let st = false;
      for (let a = 0; a <= 88; a++) {
        const th = (a / 88) * TAU;
        const q = proj({ x: Math.cos(th) * Math.cos(lo), y: Math.sin(th), z: Math.cos(th) * Math.sin(lo) });
        if (q.z > 0.02) { const sx = cx + q.x * R, sy = cy - q.y * R; if (!st) { c.moveTo(sx, sy); st = true; } else c.lineTo(sx, sy); } else st = false;
      }
      c.strokeStyle = withAlpha(accent, 0.12); c.stroke();
    }
  }
  if (land) {
    for (const p of LAND) {
      const q = proj(p);
      if (q.z < -0.04) continue;
      const depth = clamp((q.z + 0.1) / 1.1, 0, 1);
      const tw = 0.78 + 0.22 * Math.sin(t * 1.3 + p.h * 16);
      c.globalAlpha = alpha * (0.18 + depth * 0.62) * tw;
      c.fillStyle = p.big ? (p.h > 0.5 ? accent : accent2) : (p.h > 0.55 ? '#dce8ff' : accent2);
      c.beginPath(); c.arc(cx + q.x * R, cy - q.y * R, (p.big ? 1.5 : 1.05) + depth * 1.1, 0, TAU); c.fill();
    }
    c.globalAlpha = alpha;
  }
  if (axes) {
    axes.forEach((ax) => {
      const p1 = screen({ x: ax.v[0] * 1.36, y: ax.v[1] * 1.36, z: ax.v[2] * 1.36 });
      D.line(c, cx, cy, p1[0], p1[1], { color: withAlpha(ax.color || accent, 0.8), lw: 1.8 });
      D.circle(c, p1[0], p1[1], 3.2, { fill: ax.color || accent });
      if (ax.label) D.text(c, ax.label, p1[0] + 7, p1[1] - 6, { size: 11, family: 'mono', weight: 600, color: ax.color || accent });
    });
  }
  if (marker) {
    const phi = marker.lat * Math.PI / 180, lam = marker.lon * Math.PI / 180;
    const unit = { x: Math.cos(phi) * Math.cos(lam), y: Math.sin(phi), z: Math.cos(phi) * Math.sin(lam) };
    const q = proj(unit);
    const sx = cx + q.x * R, sy = cy - q.y * R;
    if (q.z > -0.12) {
      D.line(c, cx, cy, sx, sy, { color: withAlpha(marker.color || accent, 0.45), lw: 1.2, dash: [3, 4] });
      D.glowDot(c, sx, sy, marker.size || 5, marker.color || accent, 14, 1);
      if (marker.label) D.text(c, marker.label, sx + 10, sy - 10, { size: 10.4, family: 'mono', weight: 600, color: marker.color || accent });
      c.restore();
      return [sx, sy, q.z];
    }
    D.circle(c, cx, cy, (marker.size || 5) * 0.8, { stroke: withAlpha(marker.color || accent, 0.4), lw: 1.2, dash: [3, 3] });
    c.restore();
    return [sx, sy, q.z];
  }
  c.restore();
  return { proj, screen };
}
