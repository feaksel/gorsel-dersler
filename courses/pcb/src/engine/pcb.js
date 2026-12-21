// ---------------------------------------------------------------------------
// pcb.js — PCB dersine özgü ortak canvas motifleri: çip, via, iz, akan akım,
// izometrik katman, osiloskop çerçevesi, gösterge ve fotoğraf kartı.
// ---------------------------------------------------------------------------
import * as D from './draw.js';

const { TAU, clamp, lerp, mod, withAlpha, roundRect, circle, text, tag, panel, line, rand } = D;

// --- Polyline yardımcıları ---------------------------------------------------
export function polylinePoint(pts, s) {
  const ss = mod(s, 1);
  let total = 0;
  const segs = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    segs.push(l); total += l;
  }
  let d = ss * total;
  for (let i = 0; i < segs.length; i++) {
    if (d <= segs[i] || i === segs.length - 1) {
      const k = segs[i] > 0 ? clamp(d / segs[i], 0, 1) : 0;
      return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)];
    }
    d -= segs[i];
  }
  return pts[0];
}
export function polylineLength(pts) {
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) total += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
  return total;
}

export function strokePolyline(ctx, pts, opts = {}) {
  const { color = '#a3e635', lw = 3, alpha = 1, dash = null, glow = 0, cap = 'round', join = 'round', progress = 1 } = opts;
  if (alpha <= 0.001) return;
  let count = pts.length;
  let partial = pts;
  if (progress < 1) {
    const p = clamp(progress);
    const total = polylineLength(pts);
    let remain = total * p;
    partial = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      if (remain >= l) { partial.push(pts[i]); remain -= l; } else {
        const k = l > 0 ? remain / l : 0;
        partial.push([lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)]);
        break;
      }
    }
    count = partial.length;
  }
  if (count < 2) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.lineCap = cap;
  ctx.lineJoin = join;
  if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
  if (dash) ctx.setLineDash(dash);
  ctx.beginPath();
  ctx.moveTo(partial[0][0], partial[0][1]);
  for (let i = 1; i < count; i++) ctx.lineTo(partial[i][0], partial[i][1]);
  ctx.stroke();
  ctx.restore();
}

/** Bir polyline boyunca akan parlayan akım noktaları (kuyruklu). */
export function flowAlong(ctx, pts, t, opts = {}) {
  const {
    count = 4, speed = 0.16, color = '#a3e635', size = 4, alpha = 1, tail = 3, offset = 0,
    colors = null, shape = 'dot', sizeEnds = true,
  } = opts;
  if (alpha <= 0.001) return;
  for (let i = 0; i < count; i++) {
    const s = mod(t * speed + i / count + offset, 1);
    const fade = sizeEnds ? Math.min(1, s * 9, (1 - s) * 9) : 1;
    const col = colors ? colors[i % colors.length] : color;
    if (tail > 0) {
      for (let k = 1; k <= tail; k++) {
        const s2 = s - k * 0.012;
        if (s2 < 0) continue;
        const [tx, ty] = polylinePoint(pts, s2);
        circle(ctx, tx, ty, size * (1 - k / (tail + 2)) * 0.9, { fill: col, alpha: alpha * fade * 0.22 * (1 - k / (tail + 1)) });
      }
    }
    const [x, y] = polylinePoint(pts, s);
    if (shape === 'square') {
      ctx.save();
      ctx.globalAlpha *= alpha * fade;
      ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 12;
      roundRect(ctx, x - size, y - size, size * 2, size * 2, 2.5); ctx.fill();
      ctx.restore();
    } else if (shape === 'arrow') {
      const [x2, y2] = polylinePoint(pts, s + 0.012);
      const ang = Math.atan2(y2 - y, x2 - x);
      ctx.save();
      ctx.globalAlpha *= alpha * fade;
      ctx.translate(x, y); ctx.rotate(ang);
      ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.moveTo(size * 1.5, 0); ctx.lineTo(-size, -size * 0.85); ctx.lineTo(-size * 0.4, 0); ctx.lineTo(-size, size * 0.85); ctx.closePath(); ctx.fill();
      ctx.restore();
    } else {
      D.glowDot(ctx, x, y, size, col, 12, alpha * fade);
    }
  }
}

// --- Elektronik bileşen motifleri --------------------------------------------
export function chip(ctx, x, y, w, h, opts = {}) {
  const {
    color = '#5ad7e8', label = null, pins = 0, pinSide = 'lr', rot = 0, alpha = 1, dark = '#08101b',
    font = 11, glow = 0, sub = null, pad = 4,
  } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x, y);
  ctx.rotate(rot);
  if (glow) { ctx.shadowColor = withAlpha(color, 0.5); ctx.shadowBlur = glow; }
  roundRect(ctx, -w / 2, -h / 2, w, h, Math.min(8, h * 0.18));
  ctx.fillStyle = dark; ctx.fill();
  ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0;
  ctx.strokeStyle = withAlpha(color, 0.72); ctx.lineWidth = 1.6; ctx.stroke();
  // pin 1 noktası
  circle(ctx, -w / 2 + 8, -h / 2 + 8, 2.2, { fill: withAlpha(color, 0.8) });
  if (pins > 0) {
    ctx.fillStyle = withAlpha('#f6d36b', 0.85);
    if (pinSide === 'lr') {
      const n = Math.min(pins, 12);
      for (let i = 0; i < n; i++) {
        const py = -h / 2 + 7 + (i * (h - 14)) / Math.max(1, n - 1);
        ctx.fillRect(-w / 2 - pad - 2, py - 1.3, pad + 2, 2.6);
        ctx.fillRect(w / 2, py - 1.3, pad + 2, 2.6);
      }
    } else if (pinSide === 'tb') {
      const n = Math.min(pins, 12);
      for (let i = 0; i < n; i++) {
        const px = -w / 2 + 7 + (i * (w - 14)) / Math.max(1, n - 1);
        ctx.fillRect(px - 1.3, -h / 2 - pad - 2, 2.6, pad + 2);
        ctx.fillRect(px - 1.3, h / 2, 2.6, pad + 2);
      }
    } else { // 'all'
      const nx = Math.min(pins, 10), ny = Math.min(pins, 8);
      for (let i = 0; i < nx; i++) {
        const px = -w / 2 + 8 + (i * (w - 16)) / Math.max(1, nx - 1);
        ctx.fillRect(px - 1.2, -h / 2 - pad, 2.4, pad);
        ctx.fillRect(px - 1.2, h / 2, 2.4, pad);
      }
      for (let i = 0; i < ny; i++) {
        const py = -h / 2 + 8 + (i * (h - 16)) / Math.max(1, ny - 1);
        ctx.fillRect(-w / 2 - pad, py - 1.2, pad, 2.4);
        ctx.fillRect(w / 2, py - 1.2, pad, 2.4);
      }
    }
  }
  if (label) {
    text(ctx, label, 0, sub ? -3 : 1, { size: font, family: 'mono', weight: 600, color: '#eaf3ff', align: 'center', baseline: 'middle' });
    if (sub) text(ctx, sub, 0, font * 0.95, { size: Math.max(8, font * 0.72), family: 'mono', color: withAlpha(color, 0.85), align: 'center', baseline: 'middle' });
  }
  ctx.restore();
}

export function smdChip(ctx, x, y, opts = {}) {
  const { w = 22, h = 12, color = '#f6d36b', body = '#1a2230', rot = 0, label = null, alpha = 1, cap = true } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x, y); ctx.rotate(rot);
  roundRect(ctx, -w / 2, -h / 2, w, h, 2.5);
  ctx.fillStyle = cap ? '#c9b48c' : body; ctx.fill();
  if (cap) {
    ctx.fillStyle = color;
    ctx.fillRect(-w / 2, -h / 2, w * 0.24, h);
    ctx.fillRect(w / 2 - w * 0.24, -h / 2, w * 0.24, h);
    ctx.fillStyle = body;
    ctx.fillRect(-w / 2 + w * 0.28, -h / 2 + 1, w * 0.44, h - 2);
  } else {
    ctx.strokeStyle = withAlpha(color, 0.5); ctx.lineWidth = 1; ctx.stroke();
  }
  if (label) text(ctx, label, 0, 1, { size: Math.max(8, h * 0.55), family: 'mono', weight: 600, color: '#dff3ff', align: 'center', baseline: 'middle' });
  ctx.restore();
}

export function via(ctx, x, y, opts = {}) {
  const { r = 10, t = 0, color = '#f6d36b', hole = '#06101c', alpha = 1, pulse = true, cross = 0 } = opts;
  if (alpha <= 0.001) return;
  const p = pulse ? 0.75 + 0.25 * Math.sin(t * 2.2 + x * 0.03 + y * 0.05) : 1;
  ctx.save();
  ctx.globalAlpha *= alpha;
  circle(ctx, x, y, r, { fill: withAlpha(color, 0.85), stroke: withAlpha('#fff', 0.25), lw: 1 });
  circle(ctx, x, y, r * 0.52, { fill: hole });
  if (cross) {
    circle(ctx, x, y, r + 4, { stroke: withAlpha(color, 0.35 * p), lw: 1.4 });
    circle(ctx, x, y, r + 10 + 5 * p, { stroke: withAlpha(color, 0.18 * (1 - p + 0.4)), lw: 1.1 });
  }
  ctx.restore();
}

// --- İzometrik katman (stackup panelleri için) -------------------------------
/**
 * Bir levha katmanını eğik perspektifle çizer. (x,y) sol-üst ön köşe; w genişlik,
 * d derinlik (yukarı-sağa kaçar), th kalınlık (dikey).
 */
export function isoSlab(ctx, x, y, w, d, th, opts = {}) {
  const {
    face = '#12331f', edge = '#0a1a12', stroke = 'rgba(163,230,53,0.6)', alpha = 1,
    skew = 0.42, rise = 0.34, lw = 1.4, topAlpha = 0.45,
  } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  const p = (u, v) => [x + u * w - v * d * skew, y - v * d * rise];
  const t0 = p(0, 0), t1 = p(1, 0), t2 = p(1, 1), t3 = p(0, 1);
  // ön yüz (kalınlık)
  ctx.beginPath();
  ctx.moveTo(t0[0], t0[1]); ctx.lineTo(t1[0], t1[1]); ctx.lineTo(t1[0], t1[1] + th); ctx.lineTo(t0[0], t0[1] + th); ctx.closePath();
  ctx.fillStyle = edge; ctx.fill();
  ctx.strokeStyle = withAlpha(stroke, 0.35); ctx.lineWidth = 1; ctx.stroke();
  // sağ yüz
  ctx.beginPath();
  ctx.moveTo(t1[0], t1[1]); ctx.lineTo(t2[0], t2[1]); ctx.lineTo(t2[0], t2[1] + th); ctx.lineTo(t1[0], t1[1] + th); ctx.closePath();
  ctx.fillStyle = withAlpha(edge, 0.82); ctx.fill();
  ctx.strokeStyle = withAlpha(stroke, 0.28); ctx.lineWidth = 1; ctx.stroke();
  // üst yüz
  ctx.beginPath();
  ctx.moveTo(t0[0], t0[1]); ctx.lineTo(t1[0], t1[1]); ctx.lineTo(t2[0], t2[1]); ctx.lineTo(t3[0], t3[1]); ctx.closePath();
  const g = ctx.createLinearGradient(t0[0], t0[1], t2[0], t2[1]);
  g.addColorStop(0, D.mix(face, '#ffffff', 0.08));
  g.addColorStop(1, face);
  ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke();
  ctx.restore();
  // dönüşüm fonksiyonu: katman üst yüzünde (u,v) ∈ [0,1]²
  return (u, v) => p(clamp(u, -0.5, 1.5), clamp(v, -0.5, 1.5));
}

// --- Osiloskop çerçevesi -----------------------------------------------------
export function scopeBox(ctx, x, y, w, h, opts = {}) {
  const { grid = 8, color = 'rgba(90,215,232,0.55)', fill = 'rgba(4,10,18,0.82)', stroke = 'rgba(255,255,255,0.14)', label = null, accent = '#5ad7e8' } = opts;
  panel(ctx, x, y, w, h, { fill, stroke, r: 12 });
  ctx.save();
  roundRect(ctx, x, y, w, h, 12); ctx.clip();
  ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1;
  for (let i = 1; i < grid; i++) {
    const gx = x + (w * i) / grid;
    ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke();
  }
  for (let i = 1; i < grid / 2; i++) {
    const gy = y + (h * i) / (grid / 2);
    ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.11)';
  ctx.beginPath(); ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2); ctx.stroke();
  ctx.restore();
  if (label) tag(ctx, x + 10, y + 18, label, { color: accent, bg: withAlpha(accent, 0.1), border: withAlpha(accent, 0.28), size: 10, padX: 7, padY: 4, r: 6, ls: 0.7 });
}

// --- Dairesel gösterge -------------------------------------------------------
export function dial(ctx, cx, cy, r, frac, opts = {}) {
  const { color = '#a3e635', label = '', value = '', sub = '', track = 'rgba(255,255,255,0.09)', lw = 8, alpha = 1, start = -Math.PI * 0.75, sweep = Math.PI * 1.5 } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.lineCap = 'round';
  ctx.strokeStyle = track; ctx.lineWidth = lw;
  ctx.beginPath(); ctx.arc(cx, cy, r, start, start + sweep); ctx.stroke();
  ctx.strokeStyle = color; ctx.lineWidth = lw;
  ctx.shadowColor = color; ctx.shadowBlur = 14;
  ctx.beginPath(); ctx.arc(cx, cy, r, start, start + sweep * clamp(frac, 0, 1)); ctx.stroke();
  ctx.shadowBlur = 0;
  // uç noktası
  const ang = start + sweep * clamp(frac, 0, 1);
  circle(ctx, cx + r * Math.cos(ang), cy + r * Math.sin(ang), lw * 0.55, { fill: '#ffffff' });
  if (value) text(ctx, value, cx, cy + (label ? 2 : 6), { size: r * 0.42, family: 'display', weight: 600, color: '#f7f9fd', align: 'center' });
  if (label) text(ctx, label, cx, cy + r * 0.46, { size: 10.5, family: 'mono', color: 'rgba(214,228,246,0.62)', align: 'center', ls: 0.7 });
  if (sub) text(ctx, sub, cx, cy + r + 20, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'center' });
  ctx.restore();
}

// --- Akış oku / enerji akışı ------------------------------------------------
export function flowArrow(ctx, x1, y1, x2, y2, t, opts = {}) {
  const { color = '#a3e635', lw = 2.6, alpha = 1, speed = 0.5, count = 3, curve = 0, dash = [7, 7], head = 10, progress = 1 } = opts;
  if (alpha <= 0.001) return;
  const cx = (x1 + x2) / 2 - (y2 - y1) * curve, cy = (y1 + y2) / 2 + (x2 - x1) * curve;
  const at = (s) => {
    const m = 1 - s;
    return [m * m * x1 + 2 * m * s * cx + s * s * x2, m * m * y1 + 2 * m * s * cy + s * s * y2];
  };
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = withAlpha(color, 0.42);
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  ctx.setLineDash(dash);
  ctx.lineDashOffset = -mod(t * 34 * speed, 14);
  ctx.beginPath(); ctx.moveTo(x1, y1);
  if (curve) ctx.quadraticCurveTo(cx, cy, x2, y2); else ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.setLineDash([]);
  if (progress > 0.5) {
    const ang = Math.atan2(y2 - cy, x2 - cx);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(ang - 0.42), y2 - head * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - head * Math.cos(ang + 0.42), y2 - head * Math.sin(ang + 0.42));
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  for (let i = 0; i < count; i++) {
    const s = mod(t * speed * 0.35 + i / count, 1);
    const [px, py] = at(s);
    D.glowDot(ctx, px, py, 3, color, 12, alpha * Math.min(1, s * 7, (1 - s) * 7));
  }
}

/** Üstten bakış basit PCB kartı (yuvarlatılmış dikdörtgen + montaj delikleri). */
export function board(ctx, x, y, w, h, opts = {}) {
  const { color = '#a3e635', fill = '#0b2016', stroke = null, r = 16, holes = true, alpha = 1, lw = 2 } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  roundRect(ctx, x, y, w, h, r);
  ctx.fillStyle = fill; ctx.fill();
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, withAlpha(color, 0.10));
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = stroke || withAlpha(color, 0.55); ctx.lineWidth = lw; ctx.stroke();
  if (holes) {
    [[x + 16, y + 16], [x + w - 16, y + 16], [x + 16, y + h - 16], [x + w - 16, y + h - 16]].forEach(([hx, hy]) => {
      circle(ctx, hx, hy, 5.5, { fill: '#050b10', stroke: withAlpha(color, 0.4), lw: 1.3 });
    });
  }
  ctx.restore();
}

/** Etiketli yatay ölçü çubuğu (stackup kalınlıkları için). */
export function dimBar(ctx, x1, x2, y, label, opts = {}) {
  const { color = 'rgba(214,230,248,0.65)', alpha = 1, size = 11, side = 'down' } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  line(ctx, x1, y, x2, y, { color, lw: 1.2 });
  const dir = side === 'down' ? 1 : -1;
  line(ctx, x1, y - 5 * dir, x1, y + 5 * dir, { color, lw: 1.2 });
  line(ctx, x2, y - 5 * dir, x2, y + 5 * dir, { color, lw: 1.2 });
  if (label) text(ctx, label, (x1 + x2) / 2, y + (side === 'down' ? 18 : -10), { size, family: 'mono', weight: 500, color, align: 'center' });
  ctx.restore();
}

/** Arka plan nokta dokusu + ince ızgara (sahne içi paneller için). */
export function miniGrid(ctx, x, y, w, h, opts = {}) {
  const { color = 'rgba(210,230,255,0.055)', step = 28, alpha = 1 } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.fillStyle = color;
  for (let yy = y; yy <= y + h; yy += step) for (let xx = x; xx <= x + w; xx += step) {
    ctx.beginPath(); ctx.arc(xx, yy, 1, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

export { D };
