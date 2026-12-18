// ---------------------------------------------------------------------------
// embed.js — Gömülü derslere özgü canvas 2D çizim yardımcıları (1600×900)
// Register diyagramları, çip/kart, sinyal izleri, osiloskop, motor, terminal...
// ---------------------------------------------------------------------------
import * as D from './draw.js';

const { W, H, TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, text, roundRect, circle, line, arrow, tag, panel } = D;

export const C = {
  pink: '#ff7d9c',
  amber: '#ffb347',
  sky: '#7dd3fc',
  green: '#6ee7b7',
  violet: '#c4b5fd',
  red: '#fb7185',
  yellow: '#fde047',
  cyan: '#67e8f9',
  white: '#eef4ff',
  soft: 'rgba(214,228,247,0.72)',
  dim: 'rgba(196,214,240,0.5)',
  faint: 'rgba(190,210,238,0.28)',
  ink: '#070c16',
};

export const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
export const fadeInOut = (u, a, b, c, d) => Math.min(ep(u, a, b), 1 - ease.inCubic(prog(u, c, d)));

export function pTitle(ctx, x, y, label, color = C.pink, opts = {}) {
  const { size = 11.5, align = 'left', alpha = 1, ls = 1.5 } = opts;
  if (alpha <= 0.001) return;
  text(ctx, label, x, y, { size, family: 'mono', weight: 600, color, align, alpha, ls });
}

export function panelCard(ctx, x, y, w, h, opts = {}) {
  const { accent = C.pink, alpha = 1, fill = 'rgba(7,12,22,0.78)', r = 18, lw = 1.4 } = opts;
  panel(ctx, x, y, w, h, { fill, stroke: withAlpha(accent, 0.20), r, lw, alpha });
}

/** Yuvarlatılmış dikdörtgen dolgusu (kısayol). */
export function rr(ctx, x, y, w, h, r, fill, stroke = null, lw = 1.4, alpha = 1) {
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  roundRect(ctx, x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  ctx.restore();
}

/** Animasyonlu akan kesikli çizgi (veri hattı). */
export function flowLine(ctx, x1, y1, x2, y2, color, t, opts = {}) {
  const { lw = 1.8, alpha = 0.5, dash = [5, 9], speed = 26, curve = 0 } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  ctx.setLineDash(dash);
  ctx.lineDashOffset = -mod(t * speed, dash[0] + dash[1]);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  if (curve) ctx.quadraticCurveTo((x1 + x2) / 2 - (y2 - y1) * curve, (y1 + y2) / 2 + (x2 - x1) * curve, x2, y2);
  else ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

/** Bir yol (pathFn(s)→[x,y]) üzerinde akan ışık noktaları. */
export function flowDots(ctx, pathFn, t, opts = {}) {
  const { count = 4, speed = 0.25, size = 4, color = C.pink, offset = 0, alpha = 1, tail = 0 } = opts;
  for (let i = 0; i < count; i++) {
    const s = mod(t * speed + i / count + offset, 1);
    const [x, y] = pathFn(s);
    const fade = Math.min(1, s * 9, (1 - s) * 9);
    if (tail > 0) {
      for (let k = 1; k <= tail; k++) {
        const s2 = mod(s - k * 0.015, 1);
        const [tx, ty] = pathFn(s2);
        circle(ctx, tx, ty, size * (1 - k / (tail + 2)), { fill: color, alpha: alpha * fade * 0.25 * (1 - k / (tail + 1)) });
      }
    }
    D.glowDot(ctx, x, y, size, color, 12, alpha * fade);
  }
}

/** Genişleyen halka darbeleri. */
export function pulseRings(ctx, x, y, r0, t, color, opts = {}) {
  const { count = 3, speed = 0.65, grow = 50, alpha = 0.55, lw = 2, arc = null } = opts;
  for (let i = 0; i < count; i++) {
    const p = mod(t * speed + i / count, 1);
    const rr = r0 + p * grow;
    const a = (1 - p) * alpha;
    if (arc) circle(ctx, x, y, rr, { stroke: withAlpha(color, a), lw, alpha: 1 });
    else circle(ctx, x, y, rr, { stroke: withAlpha(color, a), lw });
  }
}

// ---------------------------------------------------------------------------
// Bit hücreleri & register diyagramları
// ---------------------------------------------------------------------------
/**
 * Yatay bit hücresi dizisi çizer.
 * opts: { bits: number[], labels: string[], colors: string[], highlight: number|number[], t, cellH, size, showBits, activeColor, alpha }
 */
export function bitsRow(ctx, x, y, w, h, opts = {}) {
  const {
    bits = [], labels = [], colors = null, highlight = null, t = 0, size = 13, showBits = true,
    alpha = 1, activeColor = null, gap = 2, r = 5, dimRest = true, bitSize = null,
  } = opts;
  if (alpha <= 0.001 || !bits.length) return;
  const n = bits.length;
  const cw = (w - gap * (n - 1)) / n;
  const hl = highlight == null ? [] : Array.isArray(highlight) ? highlight : [highlight];
  ctx.save();
  ctx.globalAlpha *= alpha;
  for (let i = 0; i < n; i++) {
    const cx0 = x + i * (cw + gap);
    const isHL = hl.includes(i);
    const col = (Array.isArray(colors) && colors[i]) || (colors && typeof colors === 'object' && !Array.isArray(colors) ? null : null) || activeColor || C.pink;
    const base = isHL ? withAlpha(col, 0.9) : 'rgba(255,255,255,0.055)';
    roundRect(ctx, cx0, y, cw, h, Math.min(r, cw / 2));
    ctx.fillStyle = base;
    ctx.fill();
    if (isHL) {
      ctx.save();
      ctx.shadowColor = col; ctx.shadowBlur = 14;
      ctx.strokeStyle = withAlpha('#ffffff', 0.5); ctx.lineWidth = 1.2; ctx.stroke();
      ctx.restore();
      const pulse = 0.55 + 0.45 * Math.sin(t * 4 + i);
      roundRect(ctx, cx0, y, cw, h, Math.min(r, cw / 2));
      ctx.strokeStyle = withAlpha(col, 0.45 + 0.4 * pulse); ctx.lineWidth = 1.6; ctx.stroke();
    } else {
      roundRect(ctx, cx0, y, cw, h, Math.min(r, cw / 2));
      ctx.strokeStyle = 'rgba(255,255,255,0.075)'; ctx.lineWidth = 1; ctx.stroke();
    }
    if (showBits && bits[i] !== '' && bits[i] !== null && bits[i] !== undefined) {
      text(ctx, String(bits[i]), cx0 + cw / 2, y + h / 2 + 1, {
        size: bitSize || size, family: 'mono', weight: 700,
        color: isHL ? C.ink : (dimRest ? 'rgba(222,234,250,0.78)' : C.white), align: 'center', baseline: 'middle',
      });
    }
    if (labels[i]) {
      text(ctx, labels[i], cx0 + cw / 2, y + h + 15, {
        size: 10.2, family: 'mono', weight: 600, color: isHL ? col : 'rgba(198,216,240,0.58)', align: 'center', baseline: 'middle',
      });
    }
  }
  ctx.restore();
}

/**
 * 32 bitlik register kutusu: isim + adres + alanlar + bit aralıkları.
 * opts: { name, addr, fields: [{name, bits, color, bitsText?}], highlight: string|string[], t, alpha, accent, note }
 * Dönüş: { h, fieldRects: {name: [rect,...]} }
 */
export function registerBox(ctx, x, y, w, opts = {}) {
  const {
    name = 'REG', addr = '', fields = [], highlight = null, t = 0, alpha = 1, accent = C.pink,
    fieldH = 46, titleH = 34, note = null, showBits = true, maxBitLabels = true,
  } = opts;
  if (alpha <= 0.001) return { h: 0, fieldRects: {} };
  const hl = highlight == null ? [] : Array.isArray(highlight) ? highlight : [highlight];
  const totalBits = fields.reduce((s, f) => s + f.bits, 0) || 32;
  const padX = 16;
  const innerW = w - padX * 2;
  const gap = 3;
  const h = titleH + fieldH + (note ? 30 : 22);
  panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.82)', stroke: withAlpha(accent, 0.26), r: 14, lw: 1.4, alpha });

  ctx.save();
  ctx.globalAlpha *= alpha;
  // Başlık
  ctx.fillStyle = withAlpha(accent, 0.9);
  roundRect(ctx, x + padX, y + 13, 3.5, 15, 1.7); ctx.fill();
  text(ctx, name, x + padX + 11, y + 26, { size: 15.5, family: 'mono', weight: 700, color: C.white, ls: 0.2 });
  if (addr) text(ctx, addr, x + w - padX, y + 26, { size: 12.5, family: 'mono', weight: 500, color: 'rgba(200,218,242,0.62)', align: 'right' });
  ctx.restore();

  // Alanlar (sağdan sola: en yüksek bit solda olacak şekilde fields sırası MSB→LSB beklenir)
  let fx = x + padX;
  const fieldRects = {};
  const fy = y + titleH;
  fields.forEach((f, idx) => {
    const fw = (innerW - gap * (fields.length - 1)) * (f.bits / totalBits);
    const key = f.name;
    const isHL = hl.includes(key) || hl.includes(idx);
    const col = f.color || accent;
    ctx.save();
    ctx.globalAlpha *= alpha;
    roundRect(ctx, fx, fy, fw - 0.5, fieldH, 8);
    ctx.fillStyle = isHL ? withAlpha(col, 0.88) : withAlpha(col, 0.13);
    ctx.fill();
    ctx.strokeStyle = isHL ? withAlpha('#ffffff', 0.45) : withAlpha(col, 0.34);
    ctx.lineWidth = isHL ? 1.5 : 1;
    ctx.stroke();
    if (isHL) {
      const pulse = 0.5 + 0.5 * Math.sin(t * 4.2 + idx);
      ctx.shadowColor = col; ctx.shadowBlur = 16 + pulse * 10;
      ctx.strokeStyle = withAlpha('#fff', 0.25 + 0.25 * pulse); ctx.lineWidth = 1.2; ctx.stroke();
    }
    ctx.restore();
    const fname = f.name;
    const fit = fw > 92;
    const labelSize = fw > 140 ? 13 : fw > 78 ? 11.6 : 9.6;
    if (fit) {
      text(ctx, fname, fx + (fw - 0.5) / 2, fy + fieldH / 2 - (f.bitsText ? 5 : 0) + 1, {
        size: labelSize, family: 'mono', weight: 700, color: isHL ? C.ink : withAlpha(col, 0.96), align: 'center', baseline: 'middle',
      });
      if (f.bitsText) {
        text(ctx, f.bitsText, fx + (fw - 0.5) / 2, fy + fieldH / 2 + 14, {
          size: 10.2, family: 'mono', weight: 600, color: isHL ? 'rgba(8,12,20,0.82)' : 'rgba(210,226,247,0.68)', align: 'center', baseline: 'middle',
        });
      }
    } else if (fw > 40) {
      text(ctx, fname.slice(0, 3), fx + (fw - 0.5) / 2, fy + fieldH / 2 + 1, {
        size: 9.2, family: 'mono', weight: 700, color: isHL ? C.ink : withAlpha(col, 0.9), align: 'center', baseline: 'middle',
      });
    }
    if (f.bits <= 4 || fw < 92) {
      text(ctx, String(f.bits), fx + (fw - 0.5) / 2, fy + fieldH + 12, {
        size: 9.6, family: 'mono', color: 'rgba(196,214,240,0.5)', align: 'center',
      });
    }
    if (!fieldRects[key]) fieldRects[key] = [];
    fieldRects[key].push([fx, fy, fw - 0.5, fieldH]);
    fx += fw;
  });

  if (note) {
    text(ctx, note, x + padX, y + h - 11, { size: 11.5, family: 'mono', color: 'rgba(206,222,245,0.64)' });
  } else if (maxBitLabels) {
    text(ctx, `31`, x + padX, y + h - 10, { size: 9.6, family: 'mono', color: 'rgba(196,214,240,0.4)' });
    text(ctx, `0`, x + w - padX, y + h - 10, { size: 9.6, family: 'mono', color: 'rgba(196,214,240,0.4)', align: 'right' });
  }
  return { h, fieldRects };
}

// ---------------------------------------------------------------------------
// Çip & kart çizimleri
// ---------------------------------------------------------------------------
/** Dört tarafı pinli QFP çip. opts: { color, sub, labelSize, pins=9, t, alive=true, alpha, glow } */
export function chip(ctx, cx, cy, w, h, label = 'STM32F446', opts = {}) {
  const {
    color = C.pink, sub = 'Cortex-M4F · 180 MHz', pins = 9, t = 0, alive = true, alpha = 1,
    glow = 16, pinColor = null, labelSize = 16, dark = '#0a1120', activeSide = 'all',
  } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  const pinLen = 18, pinW = 4.6, gap = 3;
  const pc = pinColor || color;
  // Pinler
  const drawPinSide = (side) => {
    const horiz = side === 'top' || side === 'bottom';
    const count = pins;
    const span = (horiz ? w : h) * 0.78;
    const step = span / (count - 1);
    const start = -(span / 2);
    for (let i = 0; i < count; i++) {
      const off = start + i * step;
      const phase = mod(t * 1.3 + i * 0.17 + (side === 'left' ? 0.3 : side === 'right' ? 0.6 : side === 'top' ? 0.8 : 0.1), 1);
      const lit = alive && Math.sin(t * 3.1 + i * 1.9 + side.length) > 0.1;
      let x0, y0, x1, y1;
      if (side === 'top') { x0 = cx + off; y0 = cy - h / 2; x1 = x0; y1 = y0 - pinLen; }
      else if (side === 'bottom') { x0 = cx + off; y0 = cy + h / 2; x1 = x0; y1 = y0 + pinLen; }
      else if (side === 'left') { x0 = cx - w / 2; y0 = cy + off; x1 = x0 - pinLen; y1 = y0; }
      else { x0 = cx + w / 2; y0 = cy + off; x1 = x0 + pinLen; y1 = y0; }
      ctx.strokeStyle = lit ? withAlpha(pc, 0.85) : 'rgba(190,210,238,0.34)';
      ctx.lineWidth = pinW; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      if (alive) {
        const s = phase;
        D.glowDot(ctx, lerp(x1, x0, s), lerp(y1, y0, s), 2.4, pc, 8, Math.min(1, s * 6, (1 - s) * 6) * 0.85);
      }
    }
  };
  ['top', 'bottom', 'left', 'right'].forEach(drawPinSide);
  // Gövde
  ctx.save();
  ctx.shadowColor = withAlpha(color, 0.45); ctx.shadowBlur = glow; ctx.shadowOffsetY = 6;
  roundRect(ctx, cx - w / 2, cy - h / 2, w, h, 14);
  ctx.fillStyle = dark; ctx.fill();
  ctx.restore();
  roundRect(ctx, cx - w / 2, cy - h / 2, w, h, 14);
  ctx.strokeStyle = withAlpha(color, 0.72); ctx.lineWidth = 2.2; ctx.stroke();
  roundRect(ctx, cx - w / 2 + 7, cy - h / 2 + 7, w - 14, h - 14, 9);
  ctx.strokeStyle = withAlpha(color, 0.2); ctx.lineWidth = 1; ctx.stroke();
  // Pin-1 işareti
  circle(ctx, cx - w / 2 + 20, cy - h / 2 + 20, 4.5, { fill: withAlpha(color, 0.75) });
  // İç devre deseni
  ctx.save();
  ctx.globalAlpha *= 0.5;
  for (let i = 0; i < 4; i++) {
    const yy = cy - h * 0.18 + i * (h * 0.12);
    line(ctx, cx - w * 0.34, yy, cx - w * 0.2, yy, { color: withAlpha(color, 0.3), lw: 1.2 });
    line(ctx, cx + w * 0.2, yy, cx + w * 0.34, yy, { color: withAlpha(color, 0.3), lw: 1.2 });
  }
  ctx.restore();
  // Etiket
  text(ctx, label, cx, cy - (sub ? 5 : 0), { size: labelSize, family: 'display', weight: 700, color: '#f7faff', align: 'center', baseline: 'middle', ls: 0.4 });
  if (sub) text(ctx, sub, cx, cy + labelSize * 0.95, { size: Math.max(9.5, labelSize * 0.62), family: 'mono', weight: 500, color: withAlpha(color, 0.9), align: 'center', baseline: 'middle' });
  // Canlı tarama ışığı
  if (alive) {
    const sy = cy - h / 2 + mod(t * 0.5, 1) * h;
    const gg = ctx.createLinearGradient(0, sy - 18, 0, sy + 18);
    gg.addColorStop(0, withAlpha(color, 0)); gg.addColorStop(0.5, withAlpha(color, 0.10)); gg.addColorStop(1, withAlpha(color, 0));
    ctx.save(); roundRect(ctx, cx - w / 2, cy - h / 2, w, h, 14); ctx.clip();
    ctx.fillStyle = gg; ctx.fillRect(cx - w / 2, sy - 18, w, 36); ctx.restore();
  }
  ctx.restore();
}

/** Geliştirme kartı (PCB + MCU + pin başlıkları + LED). */
export function board(ctx, x, y, w, h, opts = {}) {
  const { color = C.pink, label = 'NUCLEO-F446RE', ledOn = true, t = 0, alpha = 1, mcu = 'STM32', sub = 'F446RE' } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  // PCB
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10;
  roundRect(ctx, x, y, w, h, 14);
  ctx.fillStyle = '#0b1727'; ctx.fill();
  ctx.restore();
  roundRect(ctx, x, y, w, h, 14);
  ctx.strokeStyle = withAlpha(color, 0.42); ctx.lineWidth = 1.6; ctx.stroke();
  // İzler
  ctx.save();
  roundRect(ctx, x, y, w, h, 14); ctx.clip();
  ctx.strokeStyle = withAlpha(color, 0.14); ctx.lineWidth = 1.4;
  for (let i = 0; i < 5; i++) {
    const yy = y + 16 + i * (h - 32) / 4;
    ctx.beginPath(); ctx.moveTo(x + 8, yy); ctx.lineTo(x + w * 0.32, yy); ctx.lineTo(x + w * 0.4, yy + 10); ctx.lineTo(x + w * 0.6, yy + 10); ctx.stroke();
  }
  const sweep = mod(t * 0.35, 1);
  ctx.fillStyle = withAlpha(color, 0.08);
  ctx.fillRect(x + sweep * w, y, 26, h);
  ctx.restore();
  // Üst pin başlığı
  const nUp = 10;
  for (let i = 0; i < nUp; i++) {
    const px = x + w * 0.16 + i * (w * 0.64 / (nUp - 1));
    circle(ctx, px, y + 13, 3.2, { fill: '#1b2c42', stroke: 'rgba(220,235,255,0.35)', lw: 1 });
  }
  // MCU
  const ms = Math.min(w * 0.34, h * 0.44);
  chip(ctx, x + w * 0.56, y + h * 0.52, ms, ms, mcu, { color, sub, pins: 7, t, glow: 12, labelSize: Math.max(11, ms * 0.16), pinColor: color });
  // USB
  rr(ctx, x - 4, y + h * 0.36, 20, h * 0.26, 4, '#1c2b3e', 'rgba(210,228,250,0.4)', 1.2);
  // LED
  const lx = x + w * 0.84, ly = y + h * 0.28;
  const pulse = 0.55 + 0.45 * Math.sin(t * 5);
  circle(ctx, lx, ly, 6.5, { fill: ledOn ? withAlpha(C.green, 0.3 + 0.5 * pulse) : 'rgba(255,255,255,0.12)' });
  if (ledOn) D.glowDot(ctx, lx, ly, 3.6, C.green, 16, 0.9);
  // Etiket
  text(ctx, label, x + 14, y + h - 11, { size: 11, family: 'mono', weight: 600, color: withAlpha(color, 0.78), ls: 0.6 });
  ctx.restore();
}

/** LED diyot lambası. */
export function led(ctx, x, y, r, on, color = '#6ee7b7', opts = {}) {
  const { t = 0, label = null, alpha = 1, glow = 22 } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  const k = typeof on === 'number' ? on : on ? 1 : 0;
  circle(ctx, x, y, r, { fill: k > 0.02 ? withAlpha(color, 0.22 + 0.3 * k) : 'rgba(255,255,255,0.06)', stroke: withAlpha(color, 0.45 + 0.4 * k), lw: 2 });
  if (k > 0.02) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3.4);
    g.addColorStop(0, withAlpha(color, 0.55 * k)); g.addColorStop(0.45, withAlpha(color, 0.18 * k)); g.addColorStop(1, withAlpha(color, 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 3.4, 0, TAU); ctx.fill();
    D.glowDot(ctx, x, y, r * 0.48, withAlpha(color, 0.65 + 0.35 * k), glow, k);
  }
  if (label) text(ctx, label, x, y + r + 20, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(214,228,248,0.74)', align: 'center' });
  ctx.restore();
}

/** Osiloskop paneli: ızgara + fonksiyon izleri. traces: [{fn(u,t), color, lw, dash, alpha, label}] */
export function scope(ctx, x, y, w, h, traces = [], opts = {}) {
  const {
    accent = C.sky, alpha = 1, label = null, sub = null, gridX = 10, gridY = 6, centerLine = true,
    samples = 300, fill = 'rgba(5,10,19,0.72)', labelColor = null, t = 0,
  } = opts;
  if (alpha <= 0.001) return;
  panel(ctx, x, y, w, h, { fill, stroke: withAlpha(accent, 0.24), r: 16, lw: 1.4, alpha });
  ctx.save();
  ctx.globalAlpha *= alpha;
  const padL = 18, padR = 18, padT = label ? 38 : 16, padB = 18;
  const gx = x + padL, gy = y + padT, gw = w - padL - padR, gh = h - padT - padB;
  ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1;
  for (let i = 1; i < gridX; i++) { const xx = gx + (gw * i) / gridX; ctx.beginPath(); ctx.moveTo(xx, gy); ctx.lineTo(xx, gy + gh); ctx.stroke(); }
  for (let j = 1; j < gridY; j++) { const yy = gy + (gh * j) / gridY; ctx.beginPath(); ctx.moveTo(gx, yy); ctx.lineTo(gx + gw, yy); ctx.stroke(); }
  if (centerLine) { ctx.strokeStyle = 'rgba(255,255,255,0.13)'; ctx.beginPath(); ctx.moveTo(gx, gy + gh / 2); ctx.lineTo(gx + gw, gy + gh / 2); ctx.stroke(); }
  if (label) pTitle(ctx, x + 18, y + 25, label, labelColor || accent);
  if (sub) text(ctx, sub, x + w - 18, y + 25, { size: 11.5, family: 'mono', color: 'rgba(204,222,246,0.6)', align: 'right' });
  // İzler
  traces.forEach((tr) => {
    const a = tr.alpha == null ? 1 : tr.alpha;
    if (a <= 0.001) return;
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i <= samples; i++) {
      const u = i / samples;
      const v = clamp(tr.fn(u, t), -1.25, 1.25);
      const px = gx + gw * u;
      const py = gy + gh / 2 - v * (gh / 2) * 0.88;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = tr.color || C.sky;
    ctx.lineWidth = tr.lw || 2.4;
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (tr.dash) ctx.setLineDash(tr.dash);
    if (tr.glow) { ctx.shadowColor = tr.color || C.sky; ctx.shadowBlur = tr.glow; }
    ctx.globalAlpha *= a;
    ctx.stroke();
    ctx.restore();
  });
  ctx.restore();
}

/** Dijital sinyal şeridi (0/1). fn(s, t) → 0..1 (>=0.5 yüksek). */
export function digitalLane(ctx, x, y, w, h, fn, opts = {}) {
  const {
    color = C.green, label = null, alpha = 1, t = 0, lw = 2.4, labelW = 0, fillHi = 0.12, samples = 260, dash = null, labelColor = null, labelSize = 11.5,
  } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  const x0 = x + labelW;
  const ww = w - labelW;
  if (label) text(ctx, label, x, y + h / 2 + 1, { size: labelSize, family: 'mono', weight: 600, color: labelColor || withAlpha(color, 0.9), baseline: 'middle' });
  const hi = y + 5, lo = y + h - 5;
  // Yol
  ctx.beginPath();
  let prev = null;
  const pts = [];
  for (let i = 0; i <= samples; i++) {
    const s = i / samples;
    const v = fn(s, t) >= 0.5 ? 1 : 0;
    const px = x0 + ww * s;
    const py = v ? hi : lo;
    if (prev === null) ctx.moveTo(px, py);
    else if (v !== prev) { ctx.lineTo(px, prev ? hi : lo); ctx.lineTo(px, py); }
    else ctx.lineTo(px, py);
    pts.push([px, py, v]);
    prev = v;
  }
  ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (dash) ctx.setLineDash(dash);
  if (lw >= 2.2) { ctx.shadowColor = color; ctx.shadowBlur = 8; }
  ctx.stroke();
  // Yüksek bölge dolgusu
  if (fillHi > 0) {
    ctx.shadowBlur = 0; ctx.setLineDash([]);
    ctx.fillStyle = withAlpha(color, fillHi);
    let start = null;
    for (let i = 0; i < pts.length; i++) {
      const [px, , v] = pts[i];
      if (v && start === null) start = px;
      if ((!v || i === pts.length - 1) && start !== null) {
        const end = px;
        ctx.fillRect(start, hi, Math.max(0, end - start), lo - hi);
        start = null;
      }
    }
  }
  // Kayan tarama çizgisi
  const scanX = x0 + mod(t * 0.18, 1) * ww;
  line(ctx, scanX, y + 2, scanX, y + h - 2, { color: withAlpha(color, 0.35), lw: 1.2 });
  ctx.restore();
}

/** Sinyal kenarlarını işaretlemek için küçük ok + etiket. */
export function edgeMark(ctx, x, y, label, color = C.amber, opts = {}) {
  const { dy = 1, align = 'center', alpha = 1 } = opts;
  if (alpha <= 0.001) return;
  line(ctx, x, y, x, y + 14 * dy, { color, lw: 1.4, alpha });
  circle(ctx, x, y, 3.4, { fill: color, alpha });
  text(ctx, label, x, y - 8 * dy, { size: 10.5, family: 'mono', weight: 600, color, align, alpha });
}

// ---------------------------------------------------------------------------
// Hafıza, yığın, terminal, hex
// ---------------------------------------------------------------------------
/** Kelime yığını (bellek dökümü). items: [{label, value, sub?, color?}] */
export function stackWords(ctx, x, y, w, items, opts = {}) {
  const { rowH = 32, gap = 4, alpha = 1, highlight = null, t = 0, fontSize = 12.5, bg = 'rgba(10,17,30,0.86)' } = opts;
  if (alpha <= 0.001) return;
  const hl = highlight == null ? [] : Array.isArray(highlight) ? highlight : [highlight];
  items.forEach((it, i) => {
    const yy = y + i * (rowH + gap);
    const isHL = hl.includes(i) || hl.includes(it.label);
    const col = it.color || C.pink;
    ctx.save();
    ctx.globalAlpha *= alpha;
    rr(ctx, x, yy, w, rowH, 8, isHL ? withAlpha(col, 0.85) : bg, isHL ? withAlpha('#fff', 0.4) : 'rgba(255,255,255,0.09)', 1.2);
    text(ctx, it.label, x + 12, yy + rowH / 2 + 1, { size: fontSize - 0.8, family: 'mono', weight: 600, color: isHL ? C.ink : withAlpha(col, 0.92), baseline: 'middle' });
    if (it.value !== undefined) {
      text(ctx, String(it.value), x + w - 12, yy + rowH / 2 + 1, {
        size: fontSize, family: 'mono', weight: 700, color: isHL ? C.ink : C.white, align: 'right', baseline: 'middle',
      });
    }
    if (it.sub) text(ctx, it.sub, x + 12, yy + rowH - 6, { size: 9.4, family: 'mono', color: isHL ? 'rgba(8,12,20,0.75)' : 'rgba(198,216,240,0.52)' });
    if (isHL) circle(ctx, x + w - 22, yy + rowH / 2, 3 + Math.sin(t * 4 + i) * 1.2, { fill: withAlpha('#fff', 0.4) });
    ctx.restore();
  });
}

/** Terminal penceresi. lines: [{t, color, prefix}] — `reveal` 0..1 arası satırları açar. */
export function terminal(ctx, x, y, w, h, lines, opts = {}) {
  const { title = 'Terminal', accent = C.amber, reveal = 1, t = 0, alpha = 1, fontSize = 12.5, lineH = 21, pad = 14 } = opts;
  if (alpha <= 0.001) return;
  panel(ctx, x, y, w, h, { fill: 'rgba(5,9,17,0.9)', stroke: withAlpha(accent, 0.22), r: 14, lw: 1.4, alpha });
  ctx.save(); ctx.globalAlpha *= alpha;
  rr(ctx, x + 1, y + 1, w - 2, 28, 12, 'rgba(255,255,255,0.045)');
  circle(ctx, x + 17, y + 15, 4, { fill: withAlpha(accent, 0.8) });
  circle(ctx, x + 30, y + 15, 4, { fill: 'rgba(255,255,255,0.18)' });
  circle(ctx, x + 43, y + 15, 4, { fill: 'rgba(255,255,255,0.12)' });
  text(ctx, title, x + 58, y + 19, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(206,222,246,0.66)', ls: 0.8 });
  const shown = Math.floor(reveal * lines.length + 0.0001);
  lines.slice(0, shown).forEach((ln, i) => {
    const yy = y + 48 + i * lineH;
    if (yy > y + h - 12) return;
    let tx = x + pad;
    if (ln.prefix) {
      const pw = text(ctx, ln.prefix, tx, yy, { size: fontSize, family: 'mono', weight: 700, color: withAlpha(accent, 0.85) });
      tx += pw + 8;
    }
    text(ctx, ln.text, tx, yy, { size: ln.size || fontSize, family: 'mono', weight: ln.weight || 500, color: ln.color || 'rgba(224,235,250,0.86)' });
  });
  // Yanıp sönen imleç
  const last = lines[Math.min(lines.length - 1, Math.max(0, shown - 1))];
  if (last && Math.sin(t * 6) > -0.2) {
    const yy = y + 48 + Math.min(shown, lines.length) * lineH - 5;
    if (yy < y + h - 10) ctx.fillStyle = withAlpha(accent, 0.85), ctx.fillRect(x + pad, yy, 8, 13);
  }
  ctx.restore();
}

/** Hex bayt dökümü. bytes: number[]; highlight: index[] */
export function hexDump(ctx, x, y, w, bytes, opts = {}) {
  const { cellW = 30, cellH = 30, gap = 4, colors = 'amber', t = 0, alpha = 1, highlight = null, startIndex = 0, labelEvery = 8, fontSize = 12 } = opts;
  if (alpha <= 0.001) return;
  const hl = highlight == null ? [] : Array.isArray(highlight) ? highlight : [highlight];
  const perRow = Math.max(1, Math.floor((w + gap) / (cellW + gap)));
  ctx.save(); ctx.globalAlpha *= alpha;
  bytes.forEach((b, i) => {
    const row = Math.floor(i / perRow), col = i % perRow;
    const cx0 = x + col * (cellW + gap), cy0 = y + row * (cellH + gap + (labelEvery ? 14 * 0 : 0));
    const idx = startIndex + i;
    const isHL = hl.includes(idx) || hl.includes(i);
    const col0 = isHL ? colors : 'rgba(255,255,255,0.06)';
    rr(ctx, cx0, cy0, cellW, cellH, 6, isHL ? withAlpha(typeof colors === 'string' ? colors : C.amber, 0.88) : col0, isHL ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.09)', 1);
    text(ctx, Number(b).toString(16).toUpperCase().padStart(2, '0'), cx0 + cellW / 2, cy0 + cellH / 2 + 1, {
      size: fontSize, family: 'mono', weight: 700, color: isHL ? C.ink : 'rgba(226,238,252,0.86)', align: 'center', baseline: 'middle',
    });
  });
  ctx.restore();
}

/** Akan bit/veri şeridi: bitString içinde kayan pencere. */
export function bitStream(ctx, x, y, bits, opts = {}) {
  const { cellW = 24, cellH = 28, color = C.pink, t = 0, speed = 6, alpha = 1, window = null, offset = 0 } = opts;
  if (alpha <= 0.001) return;
  const shift = Math.floor(t * speed + offset);
  const n = window || bits.length;
  ctx.save(); ctx.globalAlpha *= alpha;
  for (let i = 0; i < n; i++) {
    const b = bits[mod(shift + i, bits.length)];
    const xx = x + i * (cellW + 3);
    const hi = b === '1';
    rr(ctx, xx, y, cellW, cellH, 5, hi ? withAlpha(color, 0.22) : 'rgba(255,255,255,0.045)', hi ? withAlpha(color, 0.42) : 'rgba(255,255,255,0.08)', 1);
    text(ctx, b, xx + cellW / 2, y + cellH / 2 + 1, { size: 12, family: 'mono', weight: 700, color: hi ? color : 'rgba(208,224,246,0.55)', align: 'center', baseline: 'middle' });
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Mekanik & sistem görselleri
// ---------------------------------------------------------------------------
/** Dönen motor (fan/rotor). */
export function motor(ctx, cx, cy, r, angle, opts = {}) {
  const { color = C.amber, alpha = 1, speed = 1, glow = 14, blades = 6 } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(cx, cy);
  // Gövde
  circle(ctx, 0, 0, r * 1.18, { fill: 'rgba(9,15,27,0.9)', stroke: withAlpha(color, 0.45), lw: 2.2 });
  circle(ctx, 0, 0, r * 1.0, { stroke: withAlpha(color, 0.16), lw: 1.2 });
  // Stator dişleri
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    line(ctx, Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78, Math.cos(a) * r * 0.94, Math.sin(a) * r * 0.94, { color: withAlpha(color, 0.34), lw: 3 });
  }
  // Rotor
  ctx.save(); ctx.rotate(angle);
  for (let i = 0; i < blades; i++) {
    const a = (i / blades) * TAU;
    ctx.save(); ctx.rotate(a);
    ctx.beginPath();
    ctx.moveTo(r * 0.16, -r * 0.12);
    ctx.quadraticCurveTo(r * 0.62, -r * 0.34, r * 0.82, 0);
    ctx.quadraticCurveTo(r * 0.62, r * 0.3, r * 0.16, r * 0.14);
    ctx.closePath();
    ctx.fillStyle = withAlpha(color, i % 2 ? 0.42 : 0.72);
    ctx.fill();
    ctx.restore();
  }
  circle(ctx, 0, 0, r * 0.2, { fill: '#101a2c', stroke: withAlpha(color, 0.8), lw: 2 });
  ctx.restore();
  // Dönüş yayı
  ctx.save(); ctx.rotate(angle * 0.25);
  ctx.strokeStyle = withAlpha(C.sky, 0.5); ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(0, 0, r * 1.3, -0.5, 0.6); ctx.stroke();
  circle(ctx, Math.cos(0.62) * r * 1.3, Math.sin(0.62) * r * 1.3, 4, { fill: C.sky });
  ctx.restore();
  ctx.restore();
}

/** Enkoder diski: dönen yuvalı disk + A/B sensörleri. */
export function encoderDisc(ctx, cx, cy, r, angle, opts = {}) {
  const { color = C.sky, slots = 16, alpha = 1, t = 0 } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(cx, cy);
  circle(ctx, 0, 0, r, { fill: 'rgba(9,15,27,0.86)', stroke: withAlpha(color, 0.5), lw: 2 });
  ctx.save(); ctx.rotate(angle);
  for (let i = 0; i < slots; i++) {
    const a = (i / slots) * TAU;
    ctx.save(); ctx.rotate(a);
    ctx.fillStyle = i % 2 ? withAlpha(color, 0.55) : 'rgba(255,255,255,0.08)';
    ctx.fillRect(r * 0.62, -r * 0.07, r * 0.28, r * 0.14);
    ctx.restore();
  }
  circle(ctx, 0, 0, r * 0.26, { fill: '#111c30', stroke: withAlpha(color, 0.6), lw: 1.6 });
  line(ctx, 0, 0, r * 0.52, 0, { color: withAlpha(C.pink, 0.85), lw: 2.4 });
  ctx.restore();
  // Sensör kafaları (A, B)
  const sy = -r * 0.92;
  for (let i = 0; i < 2; i++) {
    const xx = -r * 0.2 + i * r * 0.34;
    rr(ctx, xx - 9, sy - 8, 18, 16, 4, withAlpha(i ? C.green : C.pink, 0.2), withAlpha(i ? C.green : C.pink, 0.65), 1.2);
    text(ctx, i ? 'B' : 'A', xx, sy + 1, { size: 10, family: 'mono', weight: 700, color: i ? C.green : C.pink, align: 'center', baseline: 'middle' });
  }
  circle(ctx, 0, 0, 3.6, { fill: withAlpha(color, 0.9) + '' });
  ctx.restore();
}

/** Basit İHA/drone silueti. */
export function drone(ctx, cx, cy, s, t, opts = {}) {
  const { color = C.pink, alpha = 1, tilt = 0 } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(cx, cy); ctx.rotate(tilt); ctx.scale(s, s);
  // Kollar
  ctx.strokeStyle = withAlpha(color, 0.85); ctx.lineWidth = 5; ctx.lineCap = 'round';
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => {
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(sx * 52, sy * 40); ctx.stroke();
  });
  // Pervaneler
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy], i) => {
    const px = sx * 52, py = sy * 40;
    circle(ctx, px, py, 17, { fill: 'rgba(8,14,26,0.7)', stroke: withAlpha(color, 0.55), lw: 2 });
    const a = t * 26 + i * 1.3;
    ctx.save(); ctx.translate(px, py); ctx.rotate(a);
    ctx.strokeStyle = withAlpha(C.amber, 0.65); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-15, 0); ctx.lineTo(15, 0); ctx.stroke();
    ctx.restore();
    D.glowDot(ctx, px, py, 3.2, i % 2 ? C.amber : C.sky, 10, 0.85);
  });
  // Gövde
  rr(ctx, -24, -16, 48, 32, 10, '#0d1729', withAlpha(color, 0.75), 2.4);
  circle(ctx, 0, 0, 6, { fill: withAlpha(C.green, 0.8) });
  // Kamera
  circle(ctx, 0, 22, 8, { fill: 'rgba(8,14,26,0.9)', stroke: withAlpha(C.sky, 0.7), lw: 2 });
  circle(ctx, 0, 22, 3.2, { fill: withAlpha(C.sky, 0.85) });
  // İniş takımı
  ctx.strokeStyle = withAlpha(color, 0.5); ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(-16, 26); ctx.lineTo(-24, 50); ctx.moveTo(16, 26); ctx.lineTo(24, 50); ctx.stroke();
  ctx.restore();
}

/** Batarya simgesi. */
export function battery(ctx, x, y, w, h, level, opts = {}) {
  const { color = C.green, alpha = 1, label = null, t = 0 } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  rr(ctx, x, y, w, h, 10, 'rgba(8,14,26,0.86)', withAlpha(color, 0.6), 2);
  rr(ctx, x + w + 2, y + h * 0.28, 8, h * 0.44, 3, withAlpha(color, 0.6));
  const pad = 6;
  const fw = Math.max(0, (w - pad * 2) * clamp(level, 0, 1));
  if (fw > 2) {
    const g = ctx.createLinearGradient(x, 0, x + w, 0);
    g.addColorStop(0, withAlpha(color, 0.55)); g.addColorStop(1, withAlpha(color, 0.95));
    rr(ctx, x + pad, y + pad, fw, h - pad * 2, 6, g);
    const sh = mod(t * 0.4, 1);
    ctx.save(); roundRect(ctx, x + pad, y + pad, fw, h - pad * 2, 6); ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.fillRect(x + pad + sh * fw - 20, y + pad, 26, h - pad * 2);
    ctx.restore();
  }
  if (label) text(ctx, label, x + w / 2, y - 12, { size: 12.5, family: 'mono', weight: 700, color, align: 'center' });
  ctx.restore();
}

/** Durum makinesi kutusu. */
export function fsmBox(ctx, cx, cy, w, h, label, sub, opts = {}) {
  const { active = false, done = false, color = C.pink, t = 0, alpha = 1, size = 13.5 } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  const fillCol = active ? withAlpha(color, 0.88) : done ? withAlpha(color, 0.16) : 'rgba(10,16,29,0.86)';
  if (active) { ctx.shadowColor = color; ctx.shadowBlur = 22 + Math.sin(t * 5) * 6; }
  rr(ctx, cx - w / 2, cy - h / 2, w, h, 12, fillCol, active ? 'rgba(255,255,255,0.5)' : withAlpha(color, 0.38), active ? 1.8 : 1.3);
  ctx.shadowBlur = 0;
  text(ctx, label, cx, cy + (sub ? -6 : 1), { size, family: 'mono', weight: 700, color: active ? C.ink : C.white, align: 'center', baseline: 'middle' });
  if (sub) text(ctx, sub, cx, cy + 14, { size: 10.2, family: 'mono', weight: 600, color: active ? 'rgba(8,12,20,0.78)' : withAlpha(color, 0.82), align: 'center', baseline: 'middle' });
  ctx.restore();
}

/** İlerleme çubuğu. */
export function progressBar(ctx, x, y, w, h, frac, opts = {}) {
  const { color = C.pink, alpha = 1, label = null, bg = 'rgba(255,255,255,0.08)', right = null } = opts;
  if (alpha <= 0.001) return;
  rr(ctx, x, y, w, h, h / 2, bg);
  const fw = Math.max(0, Math.min(1, frac)) * w;
  if (fw > 1) {
    const g = ctx.createLinearGradient(x, 0, x + w, 0);
    g.addColorStop(0, withAlpha(color, 0.7)); g.addColorStop(1, withAlpha(C.amber, 0.95));
    rr(ctx, x, y, fw, h, h / 2, g);
  }
  if (label) text(ctx, label, x, y - 10, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(color, 0.92), alpha });
  if (right) text(ctx, right, x + w, y - 10, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(214,228,248,0.7)', align: 'right', alpha });
}

/** Küçük etiketli değer kartı. */
export function statCard(ctx, x, y, w, h, label, value, sub, opts = {}) {
  const { color = C.pink, alpha = 1, valueSize = 24, t = 0, active = false } = opts;
  if (alpha <= 0.001) return;
  panel(ctx, x, y, w, h, { fill: active ? D.mix('#08101c', color, 0.12) : 'rgba(8,14,26,0.72)', stroke: withAlpha(color, active ? 0.5 : 0.2), r: 14, alpha, lw: 1.3 });
  ctx.save(); ctx.globalAlpha *= alpha;
  rr(ctx, x + 13, y + 13, 3.5, h - 26, 1.7, withAlpha(color, 0.9));
  text(ctx, label, x + 25, y + 21, { size: 10.2, family: 'mono', weight: 600, color: withAlpha(color, 0.92), ls: 1.0 });
  text(ctx, value, x + 25, y + 21 + valueSize * 1.08, { size: valueSize, family: 'display', weight: 600, color: '#f6f9fe', ls: -0.4 });
  if (sub) text(ctx, sub, x + 25, y + h - 13, { size: 11, family: 'mono', color: 'rgba(204,222,246,0.62)' });
  if (active) circle(ctx, x + w - 18, y + 19, 3.2, { fill: withAlpha(color, 0.6 + 0.4 * Math.sin(t * 4)) });
  ctx.restore();
}

/** Basit ok ile bağlanmış düğüm. */
export function flowNode(ctx, cx, cy, w, h, label, sub, opts = {}) {
  const { color = C.pink, active = false, t = 0, alpha = 1, size = 13 } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  if (active) { ctx.shadowColor = color; ctx.shadowBlur = 18 + 6 * Math.sin(t * 4); }
  rr(ctx, cx - w / 2, cy - h / 2, w, h, 11, active ? withAlpha(color, 0.2) : 'rgba(10,17,30,0.86)', withAlpha(color, active ? 0.75 : 0.34), active ? 1.8 : 1.2);
  ctx.shadowBlur = 0;
  text(ctx, label, cx, cy + (sub ? -4 : 1), { size, family: 'mono', weight: 700, color: active ? C.white : 'rgba(232,241,252,0.9)', align: 'center', baseline: 'middle' });
  if (sub) text(ctx, sub, cx, cy + 13, { size: 10, family: 'mono', color: withAlpha(color, 0.85), align: 'center', baseline: 'middle' });
  ctx.restore();
}

/** Küçük ızgara arka planlı mini grafik paneli. */
export function miniPlot(ctx, x, y, w, h, fn, opts = {}) {
  const { color = C.pink, fill = null, lw = 2.4, alpha = 1, samples = 120, grid = 4, baseline = 0.5, glow = 0, t = 0, fnT = false } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  if (grid) {
    ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1;
    for (let i = 1; i < grid; i++) { const xx = x + (w * i) / grid; ctx.beginPath(); ctx.moveTo(xx, y); ctx.lineTo(xx, y + h); ctx.stroke(); }
    for (let j = 1; j < grid; j++) { const yy = y + (h * j) / grid; ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke(); }
  }
  ctx.beginPath();
  const pts = [];
  for (let i = 0; i <= samples; i++) {
    const u = i / samples;
    const v = clamp(fn(u, t), -1.4, 1.4);
    const px = x + w * u, py = y + h * baseline - v * h * 0.42;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    pts.push([px, py]);
  }
  if (fill) {
    ctx.save(); ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.restore();
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
  }
  ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
  ctx.stroke();
  ctx.restore();
}

/** İnsan gözüyle okunabilir süre (saniye → "2,5 ms" gibi). */
export function fmtSI(v, unit = 's', digits = 2) {
  const a = Math.abs(v);
  if (a >= 1) return `${v.toFixed(digits)} ${unit}`;
  if (a >= 1e-3) return `${(v * 1e3).toFixed(digits)} m${unit}`;
  if (a >= 1e-6) return `${(v * 1e6).toFixed(digits)} µ${unit}`;
  return `${(v * 1e9).toFixed(digits)} n${unit}`;
}

export { D };
