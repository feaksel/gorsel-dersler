// code-vis.js — kodlama sahneleri ve laboratuvarları için ortak çizim yardımcıları
// (bit hücreleri, bit dizileri, matrisler, BER şelale grafiği, kafes/Tanner yardımcıları)
import * as D from './draw.js';

const { clamp, withAlpha, roundRect, text, TAU, mod } = D;

/** Tek bit hücresi: yuvarlatılmış kutu, ortada 0/1, üst/alt küçük etiket. */
export function bitCell(ctx, x, y, w, h, bit, opts = {}) {
  const {
    color = '#6ee7b7', alpha = 1, glow = 0, fill = null, stroke = null, lw = 1.6,
    size = Math.min(w, h) * 0.48, family = 'mono', weight = 700, label = null, labelColor = null,
    labelSize = 11, error = false, dim = false, r = null, textColor = null,
  } = opts;
  if (alpha <= 0.001) return;
  const col = error ? '#fb7185' : color;
  const rr = r == null ? Math.min(w, h) * 0.22 : r;
  ctx.save();
  ctx.globalAlpha *= alpha * (dim ? 0.45 : 1);
  if (glow > 0) { ctx.shadowColor = col; ctx.shadowBlur = glow; }
  roundRect(ctx, x, y, w, h, rr);
  ctx.fillStyle = fill || withAlpha(col, error ? 0.2 : 0.1);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = stroke || withAlpha(col, error ? 0.95 : 0.5);
  ctx.lineWidth = error ? lw + 0.8 : lw;
  ctx.stroke();
  if (bit !== null && bit !== undefined) {
    text(ctx, String(bit), x + w / 2, y + h / 2 + size * 0.03, {
      size, family, weight, color: textColor || (error ? '#ffe4e6' : '#f3f8ff'), align: 'center', baseline: 'middle',
    });
  }
  if (label) {
    text(ctx, label, x + w / 2, y + h + labelSize + 5, {
      size: labelSize, family: 'mono', weight: 600, color: labelColor || withAlpha(col, 0.8), align: 'center',
    });
  }
  ctx.restore();
}

/** Bit dizisi çizer; {error:Set|Array, hl:Set|Array, labels:[], color, ...} seçenekleri. Hücre merkezlerini döndürür. */
export function bitRow(ctx, x, y, bits, opts = {}) {
  const {
    cell = 40, gap = 8, color = '#6ee7b7', alpha = 1, error = null, hl = null,
    labels = null, labelColor = null, labelSize = 11, active = -1, activeColor = null,
    glow = 0, size = null, family = 'mono', r = null, dim = false,
  } = opts;
  const errSet = error instanceof Set ? error : new Set(error || []);
  const hlSet = hl instanceof Set ? hl : new Set(hl || []);
  const centers = [];
  for (let i = 0; i < bits.length; i++) {
    const cx = x + i * (cell + gap);
    const isErr = errSet.has(i);
    const isHl = hlSet.has(i);
    const isAct = i === active;
    const col = isErr ? '#fb7185' : (isAct && activeColor ? activeColor : isHl ? '#fbbf24' : color);
    bitCell(ctx, cx, y, cell, cell, bits[i], {
      color: col, alpha: alpha * (dim && !isErr && !isHl && !isAct ? 0.55 : 1), error: isErr,
      glow: isErr ? 14 + 6 * Math.sin(performance.now() * 0.006) : (isHl || isAct ? glow || 10 : 0),
      label: labels ? labels[i] : null, labelColor, labelSize, size: size || cell * 0.46, family, r,
    });
    centers.push({ x: cx + cell / 2, y: y + cell / 2, left: cx, top: y, w: cell, h: cell });
  }
  return centers;
}

/** Sayısal/binary matris çizer (satırlar dizi/dizgi). */
export function drawMatrix(ctx, x, y, M, opts = {}) {
  const {
    cell = 26, gap = 4, color = '#6ee7b7', zeroColor = 'rgba(255,255,255,0.09)', alpha = 1,
    hlCells = [], hlColor = '#fbbf24', rowLabels = null, colLabels = null, labelSize = 11,
    rowLabelW = 46, colLabelH = 18, oneFill = null, oneText = '#071019', r = null, size = null,
    activeRow = -1, activeCol = -1, bracket = true,
  } = opts;
  if (alpha <= 0.001) return { w: 0, h: 0 };
  const rows = M.length, cols = M[0].length;
  const w = cols * cell + (cols - 1) * gap, h = rows * cell + (rows - 1) * gap;
  const ox = x + (rowLabels ? rowLabelW : 0), oy = y + (colLabels ? colLabelH : 0);
  ctx.save();
  ctx.globalAlpha *= alpha;
  for (let rI = 0; rI < rows; rI++) {
    for (let c = 0; c < cols; c++) {
      const v = M[rI][c];
      const cx = ox + c * (cell + gap), cy = oy + rI * (cell + gap);
      const isHl = hlCells.some(([rr, cc]) => rr === rI && cc === c) || (activeRow === rI && activeCol === c);
      const col = isHl ? hlColor : (v ? color : null);
      if (v) {
        roundRect(ctx, cx, cy, cell, cell, r == null ? Math.min(5, cell * 0.2) : r);
        ctx.fillStyle = oneFill || withAlpha(col, isHl ? 0.92 : 0.8); ctx.fill();
        if (isHl || (activeRow === rI || activeCol === c)) {
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.4; ctx.stroke();
        }
        text(ctx, '1', cx + cell / 2, cy + cell / 2 + 1, {
          size: size || cell * 0.56, family: 'mono', weight: 700, color: isHl ? '#111827' : oneText, align: 'center', baseline: 'middle',
        });
      } else {
        roundRect(ctx, cx, cy, cell, cell, 4);
        ctx.fillStyle = withAlpha(color, isHl ? 0.16 : 0.035); ctx.fill();
        ctx.strokeStyle = isHl ? withAlpha(hlColor, 0.85) : zeroColor; ctx.lineWidth = isHl ? 1.5 : 1; ctx.stroke();
        if (isHl) text(ctx, '0', cx + cell / 2, cy + cell / 2 + 1, { size: size || cell * 0.5, family: 'mono', weight: 600, color: withAlpha(hlColor, 0.9), align: 'center', baseline: 'middle' });
      }
    }
  }
  if (rowLabels) {
    rowLabels.forEach((lb, i) => text(ctx, lb, ox - 8, oy + i * (cell + gap) + cell / 2 + 1, {
      size: labelSize, family: 'mono', weight: 600, color: withAlpha(color, 0.72), align: 'right', baseline: 'middle',
    }));
  }
  if (colLabels) {
    colLabels.forEach((lb, i) => text(ctx, lb, ox + i * (cell + gap) + cell / 2, oy - 6, {
      size: labelSize, family: 'mono', weight: 600, color: withAlpha(color, 0.68), align: 'center',
    }));
  }
  if (bracket) {
    ctx.strokeStyle = withAlpha(color, 0.4); ctx.lineWidth = 1.6; ctx.lineCap = 'round';
    const bx0 = ox - 5, bx1 = ox + w + 5, by0 = oy - 4, by1 = oy + h + 4, tick = Math.min(8, h * 0.2);
    ctx.beginPath();
    ctx.moveTo(bx0 + tick, by0); ctx.lineTo(bx0, by0); ctx.lineTo(bx0, by1); ctx.lineTo(bx0 + tick, by1);
    ctx.moveTo(bx1 - tick, by0); ctx.lineTo(bx1, by0); ctx.lineTo(bx1, by1); ctx.lineTo(bx1 - tick, by1);
    ctx.stroke();
  }
  ctx.restore();
  return { x: ox, y: oy, w, h, cell, gap };
}

/**
 * BER şelalesi: x ekseni Eb/N0 (dB, doğrusal), y ekseni log10(BER) [yMax üst, yBot alt].
 * curves: [{ pts:[[x,ber],…], color, dash, lw, label, glow, reveal (0..1) }]
 * Dönüş: { px(x), py(ber), plot:{x,y,w,h} }
 */
export function berChart(ctx, x, y, w, h, opts = {}) {
  const {
    xMin = 0, xMax = 12, yTop = -1, yBot = -9, curves = [], alpha = 1, gridX = 1, gridY = 1,
    xLabel = 'Eb/N₀ (dB)', yLabel = 'BER', accent = '#6ee7b7', accent2 = '#5ad7e8', pad = { l: 62, r: 18, t: 16, b: 38 },
    markers = [], zones = [], showFrame = true, clipReveal = true,
  } = opts;
  if (alpha <= 0.001) return null;
  const px0 = x + pad.l, px1 = x + w - pad.r, py0 = y + pad.t, py1 = y + h - pad.b;
  const pw = px1 - px0, ph = py1 - py0;
  const px = (v) => px0 + ((v - xMin) / (xMax - xMin)) * pw;
  const py = (ber) => py1 - ((Math.log10(Math.max(1e-15, ber)) - yBot) / (yTop - yBot)) * ph;
  ctx.save();
  ctx.globalAlpha *= alpha;
  if (showFrame) {
    roundRect(ctx, x, y, w, h, 18);
    ctx.fillStyle = 'rgba(5,10,20,0.62)'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.09)'; ctx.lineWidth = 1.2; ctx.stroke();
  }
  // bölge bantları
  for (const zn of zones) {
    if (zn.x0 != null) {
      ctx.fillStyle = withAlpha(zn.color || accent2, 0.07);
      ctx.fillRect(px(zn.x0), py0, px(zn.x1) - px(zn.x0), ph);
      if (zn.label) text(ctx, zn.label, (px(zn.x0) + px(zn.x1)) / 2, py0 + 15, { size: 10.5, family: 'mono', weight: 600, color: withAlpha(zn.color || accent2, 0.8), align: 'center', ls: 0.6 });
    } else if (zn.ber0 != null) {
      ctx.fillStyle = withAlpha(zn.color || '#fb7185', 0.06);
      ctx.fillRect(px0, py0, pw, py(zn.ber0) - py0);
      if (zn.label) text(ctx, zn.label, px1 - 8, py0 + 14, { size: 10.5, family: 'mono', weight: 600, color: withAlpha(zn.color || '#fb7185', 0.85), align: 'right', ls: 0.5 });
    }
  }
  // ızgara
  ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
  for (let gx = Math.ceil(xMin / gridX) * gridX; gx <= xMax + 1e-9; gx += gridX) {
    ctx.beginPath(); ctx.moveTo(px(gx), py0); ctx.lineTo(px(gx), py1); ctx.stroke();
    text(ctx, `${Number.isInteger(gx) ? gx : gx.toFixed(1)}`, px(gx), py1 + 17, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.56)', align: 'center' });
  }
  for (let gy = Math.ceil(yBot); gy <= Math.floor(yTop); gy += gridY) {
    ctx.beginPath(); ctx.moveTo(px0, py(10 ** gy)); ctx.lineTo(px1, py(10 ** gy)); ctx.stroke();
    const lbl = gy === 0 ? '1' : `10${supDig(-gy)}`.replace('10', '10');
    text(ctx, gy === 0 ? '10⁰' : `10${supMinus(gy)}`, px0 - 9, py(10 ** gy), { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.58)', align: 'right', baseline: 'middle' });
  }
  // eksenler
  ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(px0, py0 - 2); ctx.lineTo(px0, py1); ctx.lineTo(px1 + 4, py1); ctx.stroke();
  text(ctx, xLabel, px1, py1 + 31, { size: 11, family: 'mono', weight: 500, color: 'rgba(214,228,246,0.68)', align: 'right' });
  text(ctx, yLabel, px0 - 48, py0 + 2, { size: 11, family: 'mono', weight: 500, color: 'rgba(214,228,246,0.68)' });
  // eğriler
  ctx.save();
  roundRect(ctx, px0, py0 - 4, pw + 8, ph + 8, 4); ctx.clip();
  for (const cv of curves) {
    const pts = (cv.pts || []).filter((p) => p[1] != null && p[1] > 0 && Number.isFinite(p[1]));
    if (pts.length < 2) continue;
    const frac = cv.reveal == null ? 1 : clamp(cv.reveal, 0, 1);
    const n = Math.max(2, Math.round(pts.length * frac));
    ctx.save();
    ctx.globalAlpha *= cv.alpha == null ? 1 : cv.alpha;
    ctx.strokeStyle = cv.color; ctx.lineWidth = cv.lw || 2.6; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (cv.dash) ctx.setLineDash(cv.dash);
    if (cv.glow) { ctx.shadowColor = cv.color; ctx.shadowBlur = cv.glow; }
    ctx.beginPath();
    pts.slice(0, n).forEach((p, i) => {
      const X = px(p[0]), Y = py(p[1]);
      if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
    });
    ctx.stroke();
    if (cv.points !== false) {
      for (let i = 0; i < n; i++) {
        const p = pts[i];
        D.circle(ctx, px(p[0]), py(p[1]), cv.dotR || 3.4, { fill: '#08101d', stroke: cv.color, lw: 1.8 });
      }
    }
    ctx.restore();
  }
  ctx.restore();
  // işaretçiler
  for (const mk of markers) {
    const X = px(mk.x), Y = py(mk.ber);
    if (mk.vline) {
      ctx.save(); ctx.strokeStyle = withAlpha(mk.color || '#fbbf24', 0.5 * (mk.alpha == null ? 1 : mk.alpha)); ctx.lineWidth = 1.4; ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(X, py0); ctx.lineTo(X, py1); ctx.stroke(); ctx.restore();
    }
    D.glowDot(ctx, X, Y, mk.r || 5.2, mk.color || '#fbbf24', 16, mk.alpha == null ? 1 : mk.alpha);
    if (mk.label) {
      const lx = clamp(X + (mk.dx == null ? 10 : mk.dx), px0 + 6, px1 - 6);
      const ly = clamp(Y + (mk.dy == null ? -24 : mk.dy), py0 + 4, py1 - 4);
      text(ctx, mk.label, lx, ly, { size: 10.8, family: 'mono', weight: 600, color: mk.color || '#fde68a', align: mk.align || 'left', alpha: mk.alpha == null ? 1 : mk.alpha });
    }
  }
  ctx.restore();
  return { px, py, plot: { x: px0, y: py0, w: pw, h: ph } };
}

function supMinus(n) {
  const map = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  return String(n).split('').map((c) => map[c] || c).join('');
}
function supDig(n) { return supMinus(-n); }

/** Küçük akış noktaları: verilen eğri boyunca hareket eden ışıklar (sürekli dinamizm). */
export function flowDots(ctx, pathFn, t, opts = {}) {
  const { count = 5, speed = 0.25, color = '#6ee7b7', color2 = null, r = 3.6, alpha = 1, offset = 0 } = opts;
  for (let i = 0; i < count; i++) {
    const s = mod(t * speed + i / count + offset, 1);
    const [px, py] = pathFn(s);
    const fade = Math.min(1, s * 10, (1 - s) * 10);
    D.glowDot(ctx, px, py, r, color2 && i % 2 ? color2 : color, 12, alpha * fade);
  }
}

/** İki nokta arasında yumuşak eğri noktası. */
export function qbez(p0, p1, p2, s) {
  const m = 1 - s;
  return [m * m * p0[0] + 2 * m * s * p1[0] + s * s * p2[0], m * m * p0[1] + 2 * m * s * p1[1] + s * s * p2[1]];
}
export function lpt(a, b, s) { return [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s]; }

/** Sahnelerde tekrar eden büyük başlık etiketli panel. */
export function panelTitle(ctx, x, y, title, color = '#6ee7b7', sub = null, opts = {}) {
  const { size = 11.5, x2 = null } = opts;
  text(ctx, title, x, y, { size, family: 'mono', weight: 600, color, ls: 1.4 });
  if (sub) text(ctx, sub, x2 != null ? x2 : x, y + (opts.subDy == null ? 20 : opts.subDy), { size: 12.5, family: 'body', weight: 500, color: 'rgba(214,228,246,0.62)', align: opts.subAlign || 'left ' });
}

/** Döngüsel olarak modülene ışık parlaması için yardımcı (0..1 üçgen/dalga). */
export const pulse = (t, speed = 1, phase = 0) => 0.5 + 0.5 * Math.sin(t * speed + phase);
export { clamp, withAlpha, roundRect, text, TAU, mod };
