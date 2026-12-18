// EMC sahneleri için ortak görsel yardımcılar (1600×900 dünya)
import * as D from '../engine/draw.js';

export const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, mix, rand } = D;
export const C = {
  red: '#ff6b6b', amber: '#ffb347', cyan: '#38bdf8', green: '#6ee7a8', violet: '#c084fc',
  pink: '#e879f9', yellow: '#facc15', white: '#f5f8fd', orange: '#fb923c',
  soft: 'rgba(214,228,246,0.72)', dim: 'rgba(200,218,242,0.5)', faint: 'rgba(170,190,220,0.28)',
  ink: 'rgba(8,13,24,0.9)',
};

export const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
export const wdw = (u, a, b, c, d) => Math.min(D.ease.outCubic(prog(u, a, b)), 1 - D.ease.inCubic(prog(u, c, d)));

export function kicker(ctx, x, y, txt, col = C.amber, opts = {}) {
  D.text(ctx, txt, x, y, { size: 12, family: 'mono', weight: 700, color: col, ls: 1.5, ...opts });
}

export function card(ctx, x, y, w, h, opts = {}) {
  D.panel(ctx, x, y, w, h, { fill: 'rgba(9,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 20, ...opts });
}

export function chip(ctx, x, y, txt, col = C.amber, opts = {}) {
  return D.tag(ctx, x, y, txt, {
    color: col, bg: withAlpha(col, 0.12), border: withAlpha(col, 0.36), size: 13, family: 'mono', weight: 600,
    padX: 11, padY: 6, r: 8, ls: 0.5, ...opts,
  });
}

export function stat(ctx, x, y, value, label, col = C.white, opts = {}) {
  const { size = 34, align = 'left', alpha = 1, sub = null, subCol = C.dim } = opts;
  D.text(ctx, value, x, y, { size, family: 'display', weight: 600, color: col, align, alpha, ls: -0.7 });
  D.text(ctx, label, x, y + 20, { size: 11.5, family: 'mono', weight: 500, color: C.dim, align, alpha });
  if (sub) D.text(ctx, sub, x, y + 38, { size: 10.5, family: 'mono', color: subCol, align, alpha });
}

export function strip(ctx, x, y, w, txt, col = C.amber, opts = {}) {
  const { size = 14, h = 40, alpha = 1 } = opts;
  D.panel(ctx, x, y, w, h, { fill: withAlpha(col, 0.07), stroke: withAlpha(col, 0.24), r: 10, alpha });
  D.polygon(ctx, [[x + 14, y + h / 2 - 4], [x + 22, y + h / 2], [x + 14, y + h / 2 + 4]], { fill: withAlpha(col, 0.9 * alpha), alpha });
  D.text(ctx, txt, x + 32, y + h / 2 + 1, { size, family: 'mono', weight: 500, color: withAlpha('#eef4fd', 0.88), baseline: 'middle', alpha, maxWidth: w - 44 });
}

/** Logaritmik frekans ekseni çerçevesi çizer; (x,y,w,h) kutusu, px/py döndürür. */
export function logAxis(ctx, x, y, w, h, fMin, fMax, opts = {}) {
  const { ticks = [], yTicks = [], col = 'rgba(255,255,255,0.3)', grid = 'rgba(255,255,255,0.06)', labelCol = 'rgba(206,222,244,0.55)', yMax = 100, yMin = 0, xFmt = null, yFmt = null, gridY = true } = opts;
  const px = (f) => x + (Math.log10(f / fMin) / Math.log10(fMax / fMin)) * w;
  const py = (v) => y + h - ((clamp(v, yMin, yMax) - yMin) / (yMax - yMin)) * h;
  ctx.save();
  ctx.strokeStyle = grid; ctx.lineWidth = 1;
  ticks.forEach((tk) => { const gx = px(tk.f); ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke(); });
  if (gridY) yTicks.forEach((tk) => { const gy = py(tk.v); ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke(); });
  ctx.restore();
  D.line(ctx, x, y - 6, x, y + h, { color: col, lw: 1.4 });
  D.line(ctx, x, y + h, x + w + 8, y + h, { color: col, lw: 1.4 });
  ticks.forEach((tk) => {
    const tx = px(tk.f);
    D.line(ctx, tx, y + h, tx, y + h + 6, { color: col, lw: 1.2 });
    D.text(ctx, tk.l, tx, y + h + 22, { size: 11.5, family: 'mono', color: labelCol, align: tk.align || 'center' });
  });
  yTicks.forEach((tk) => {
    const ty = py(tk.v);
    D.text(ctx, yFmt ? yFmt(tk.v) : tk.l, x - 10, ty, { size: 11.5, family: 'mono', color: labelCol, align: 'right', baseline: 'middle' });
  });
  return { px, py };
}

/** Spektrum çizimi: gürültü tabanı + tepeler + limit eğrisi + tarama çizgisi. */
export function spectrum(ctx, x, y, w, h, t, opts = {}) {
  const {
    accent = C.amber, accent2 = C.cyan, peaks = [], floor = 0.08, scan = true, u = 0.5,
    limitFn = null, limitCol = C.red, fillCol = null, children = null, alpha = 1,
  } = opts;
  const env = (s) => Math.pow(Math.sin(Math.PI * clamp(s)), 0.4);
  const base = (s) => floor * env(s) * (0.7 + 0.18 * Math.sin(s * 34 + t * 1.8) + 0.12 * Math.sin(s * 91 - t * 2.6));
  const peakVal = (s) => {
    let v = 0;
    for (const p of peaks) {
      const gp = Math.exp(-Math.pow((s - p.p) / (p.w || 0.018), 2));
      v += gp * p.a * (0.86 + 0.14 * Math.sin(t * (1.5 + (p.p * 5)) + p.p * 30));
      if (p.harm && p.harm.length) {
        for (const hp of p.harm) v += Math.exp(-Math.pow((s - hp.p) / (hp.w || 0.01), 2)) * hp.a * (0.85 + 0.15 * Math.sin(t * 2.1 + hp.p * 50));
      }
    }
    return Math.max(base(s), v);
  };
  const N = 240;
  ctx.save(); ctx.globalAlpha *= alpha;
  // dolgu
  ctx.beginPath(); ctx.moveTo(x, y + h);
  for (let i = 0; i <= N; i++) { const s = i / N; ctx.lineTo(x + s * w, y + h - peakVal(s) * h); }
  ctx.lineTo(x + w, y + h); ctx.closePath();
  const fg = ctx.createLinearGradient(0, y, 0, y + h);
  fg.addColorStop(0, withAlpha(fillCol || accent, 0.2)); fg.addColorStop(1, withAlpha(fillCol || accent2, 0.015));
  ctx.fillStyle = fg; ctx.fill();
  // limit
  if (limitFn) {
    ctx.save(); ctx.strokeStyle = limitCol; ctx.lineWidth = 2; ctx.setLineDash([7, 6]);
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) { const s = i / 80; const yy = y + h - limitFn(s) * h; if (i === 0) ctx.moveTo(x, yy); else ctx.lineTo(x + s * w, yy); }
    ctx.stroke(); ctx.restore();
  }
  // iz
  ctx.beginPath();
  for (let i = 0; i <= N; i++) { const s = i / N; const yy = y + h - peakVal(s) * h; if (i === 0) ctx.moveTo(x, yy); else ctx.lineTo(x + s * w, yy); }
  const sg = ctx.createLinearGradient(x, 0, x + w, 0);
  sg.addColorStop(0, withAlpha(accent, 0.6)); sg.addColorStop(0.5, accent2); sg.addColorStop(1, withAlpha(accent, 0.6));
  ctx.strokeStyle = sg; ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.shadowColor = accent2; ctx.shadowBlur = 12; ctx.stroke();
  // tarama
  if (scan) {
    const sx = x + mod(t * 0.09 + u * 0.3, 1) * w;
    const sg2 = ctx.createLinearGradient(sx - 40, 0, sx + 4, 0);
    sg2.addColorStop(0, 'rgba(255,255,255,0)'); sg2.addColorStop(1, 'rgba(255,255,255,0.14)');
    ctx.fillStyle = sg2; ctx.fillRect(sx - 40, y, 44, h);
    D.line(ctx, sx, y, sx, y + h, { color: 'rgba(255,255,255,0.3)', lw: 1.2 });
  }
  if (children) children({ base, peakVal });
  ctx.restore();
}

/** Sinüzoid + harmonik gürültü çizimi. */
export function noiseWave(ctx, x, y, w, amp, t, opts = {}) {
  const { color = C.red, cycles = 4, noise = 0.18, lw = 2.4, alpha = 1, glow = 0, dash = null, samples = 180, freq = 1 } = opts;
  D.plot(ctx, (s) => {
    const base = Math.sin(TAU * cycles * s * freq - t * 3.2);
    const n = noise * (Math.sin(TAU * 17 * s + t * 9.3) * 0.55 + Math.sin(TAU * 31 * s - t * 6.1) * 0.3 + Math.sin(TAU * 53 * s + t * 12.7) * 0.15);
    return base + n;
  }, { x, y, w, amp, color, lw, alpha, glow, dash, samples });
}

/** Dikdörtgen anahtarlama dalgası; ringing>0 ise kenarlarda çınlama ekler. */
export function switchWave(ctx, x, y, w, amp, t, opts = {}) {
  const { color = C.amber, cycles = 4, ringing = 0, duty = 0.5, lw = 2.4, alpha = 1, glow = 0, samples = 320, noise = 0 } = opts;
  D.plot(ctx, (s) => {
    const ph = mod(s * cycles - t * 0.7, 1);
    const e = 0.012;
    let v;
    if (ph < e) v = -1 + 2 * (ph / e);
    else if (ph < duty) v = 1;
    else if (ph < duty + e) v = 1 - 2 * ((ph - duty) / e);
    else v = -1;
    if (ringing > 0) {
      const d1 = ph < e ? ph : 99, d2 = ph >= duty && ph < duty + e ? ph - duty : 99;
      const dd = Math.min(d1, d2);
      if (dd < 0.16) v += ringing * Math.exp(-dd * 34) * Math.sin(dd * 340);
    }
    if (noise > 0) v += noise * (Math.sin(TAU * 23 * s + t * 8) * 0.6 + Math.sin(TAU * 41 * s - t * 11) * 0.4);
    return v;
  }, { x, y, w, amp, color, lw, alpha, glow, samples });
}

/** Işıma yapan kaynak: dalga yayları + çekirdek. */
export function emitter(ctx, x, y, r, col, t, opts = {}) {
  const { rings = 4, spread = 0.72, dir = Math.PI / 2, reach = 62, alpha = 1, core = true } = opts;
  ctx.save(); ctx.globalAlpha *= alpha;
  for (let k = 0; k < rings; k++) {
    const ph = mod(t * 0.55 + k / rings, 1);
    const rr = r + 8 + ph * reach;
    ctx.globalAlpha = (1 - ph) * 0.7 * alpha;
    ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.shadowColor = col; ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.arc(x, y, rr, dir - spread, dir + spread); ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, rr, dir + Math.PI - spread, dir + Math.PI + spread); ctx.stroke();
  }
  ctx.restore();
  if (core) D.glowDot(ctx, x, y, r, col, 18, alpha);
}

/** Düz veya eğrisel yol boyunca akan ışık noktaları. */
export function flow(ctx, pathFn, t, opts = {}) {
  const { count = 6, speed = 0.25, size = 4, color = C.amber, alpha = 1, offset = 0, fadeEnds = true, tail = 0, shape = 'dot' } = opts;
  for (let i = 0; i < count; i++) {
    const s = mod(t * speed + i / count + offset, 1);
    const [px, py] = pathFn(s);
    const f = fadeEnds ? Math.min(1, s * 8, (1 - s) * 8) : 1;
    if (tail > 0) {
      for (let k = 1; k <= tail; k++) {
        const s2 = mod(s - k * 0.012, 1);
        const [qx, qy] = pathFn(s2);
        D.circle(ctx, qx, qy, size * (1 - k / (tail + 2)), { fill: color, alpha: alpha * f * 0.22 * (1 - k / (tail + 1)) });
      }
    }
    if (shape === 'sq') {
      ctx.save(); ctx.globalAlpha *= alpha * f; ctx.fillStyle = color; ctx.shadowColor = color; ctx.shadowBlur = 10;
      D.roundRect(ctx, px - size, py - size, size * 2, size * 2, 2.5); ctx.fill(); ctx.restore();
    } else D.glowDot(ctx, px, py, size, color, 12, alpha * f);
  }
}

/** Manyetik alan işaretleri: sayfa düzlemine giren (⊗) veya çıkan (⊙) alan. */
export function fieldDots(ctx, x, y, w, h, t, opts = {}) {
  const { cols = 6, rows = 3, into = true, col = C.amber, alpha = 0.7, speed = 2.2, r = 5.2 } = opts;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const fx = x + ((i + 0.5) / cols) * w, fy = y + ((j + 0.5) / rows) * h;
    const p = 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(t * speed + i * 0.5 + j * 0.8), 2);
    const a = alpha * p;
    D.circle(ctx, fx, fy, r, { stroke: withAlpha(col, a), lw: 1.6 });
    if (into) {
      D.line(ctx, fx - r * 0.62, fy - r * 0.62, fx + r * 0.62, fy + r * 0.62, { color: withAlpha(col, a), lw: 1.6 });
      D.line(ctx, fx - r * 0.62, fy + r * 0.62, fx + r * 0.62, fy - r * 0.62, { color: withAlpha(col, a), lw: 1.6 });
    } else D.circle(ctx, fx, fy, r * 0.28, { fill: withAlpha(col, a) });
  }
}

/** Kıvılcım / ESD görseli. */
export function spark(ctx, x, y, r, t, col = C.amber, alpha = 1) {
  ctx.save(); ctx.globalAlpha *= alpha;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * 2.4);
  g.addColorStop(0, withAlpha(col, 0.55)); g.addColorStop(0.4, withAlpha(col, 0.16)); g.addColorStop(1, withAlpha(col, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 2.4, 0, TAU); ctx.fill();
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * TAU + Math.sin(t * 9 + k * 2.1) * 0.4;
    const len = r * (0.7 + 0.6 * Math.abs(Math.sin(t * 7 + k * 1.3)));
    ctx.strokeStyle = withAlpha(k % 2 ? '#ffffff' : col, 0.85); ctx.lineWidth = 2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r * 0.25, y + Math.sin(a) * r * 0.25);
    ctx.lineTo(x + Math.cos(a + 0.16) * len * 0.6, y + Math.sin(a + 0.16) * len * 0.6);
    ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); ctx.stroke();
  }
  D.glowDot(ctx, x, y, r * 0.2, '#fff', 16, 1);
  ctx.restore();
}

/** Fotoğraf kartı + kaynak atfı (D.photoCard sarmalayıcısı). */
export function photo(ctx, rel, x, y, w, h, opts = {}) {
  D.photoCard(ctx, rel, x, y, w, h, { r: 14, stroke: 'rgba(255,255,255,0.22)', accent: overflowSafe(opts.accent, C.amber), t: opts.t || 0, badge: opts.badge || null, caption: opts.caption || null, alignY: opts.alignY ?? 0.35, tint: opts.tint ?? 0.12 });
  if (opts.credit) D.text(ctx, opts.credit, x + w, y + h + 16, { size: 10, family: 'mono', color: 'rgba(196,213,238,0.46)', align: 'right', maxWidth: w });
}
function overflowSafe(c, def) { return c || def; }

/** Devre sembolleri */
export function resistor(ctx, x, y, len, label, col = C.amber, opts = {}) {
  const { horizontal = true, alpha = 1, w = 26 } = opts;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.fillStyle = 'rgba(10,15,28,0.95)';
  if (horizontal) {
    D.roundRect(ctx, x, y - w / 2, len, w, 5); ctx.fill(); ctx.stroke();
    if (label) D.text(ctx, label, x + len / 2, y + 24, { size: 11.5, family: 'mono', weight: 600, color: col, align: 'center' });
  } else {
    D.roundRect(ctx, x - w / 2, y, w, len, 5); ctx.fill(); ctx.stroke();
    if (label) D.text(ctx, label, x + 24, y + len / 2 + 4, { size: 11.5, family: 'mono', weight: 600, color: col });
  }
  ctx.restore();
}
export function inductor(ctx, x, y, len, label, col = C.cyan, opts = {}) {
  const { horizontal = true, coils = 4, alpha = 1, labelDy = -18 } = opts;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  const step = len / coils;
  if (horizontal) {
    for (let i = 0; i < coils; i++) { ctx.beginPath(); ctx.arc(x + step * (i + 0.5), y, step / 2, Math.PI, 0); ctx.stroke(); }
    if (label) D.text(ctx, label, x + len / 2, y + labelDy, { size: 11.5, family: 'mono', weight: 600, color: col, align: 'center' });
  } else {
    for (let i = 0; i < coils; i++) { ctx.beginPath(); ctx.arc(x, y + step * (i + 0.5), step / 2, -Math.PI / 2, Math.PI / 2, true); ctx.stroke(); }
    if (label) D.text(ctx, label, x + 20, y + len / 2, { size: 11.5, family: 'mono', weight: 600, color: col });
  }
  ctx.restore();
}
export function capacitor(ctx, x, y, label, col = C.green, opts = {}) {
  const { horizontal = false, alpha = 1, gap = 8, plate = 30 } = opts;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = col; ctx.lineCap = 'round';
  if (horizontal) {
    D.line(ctx, x - gap, y - plate / 2, x - gap, y + plate / 2, { color: col, lw: 3.2 });
    D.line(ctx, x + gap, y - plate / 2, x + gap, y + plate / 2, { color: col, lw: 3.2 });
    if (label) D.text(ctx, label, x, y - plate / 2 - 10, { size: 11.5, family: 'mono', weight: 600, color: col, align: 'center' });
  } else {
    D.line(ctx, x - plate / 2, y - gap, x + plate / 2, y - gap, { color: col, lw: 3.2 });
    D.line(ctx, x - plate / 2, y + gap, x + plate / 2, y + gap, { color: col, lw: 3.2 });
    if (label) D.text(ctx, label, x + plate / 2 + 12, y + 4, { size: 11.5, family: 'mono', weight: 600, color: col });
  }
  ctx.restore();
}

/** Basit IC / cihaz kutusu */
export function box(ctx, x, y, w, h, title, sub, col = C.amber, opts = {}) {
  const { fill = 'rgba(10,16,29,0.9)', r = 12, alpha = 1, size = 15, subSize = 10.5 } = opts;
  card(ctx, x, y, w, h, { fill, stroke: withAlpha(col, 0.5), r, lw: 1.8, alpha });
  D.text(ctx, title, x + w / 2, y + h / 2 + (sub ? -2 : 5), { size, family: 'display', weight: 600, color: '#f5f8fd', align: 'center', alpha, maxWidth: w - 14 });
  if (sub) D.text(ctx, sub, x + w / 2, y + h / 2 + 16, { size: subSize, family: 'mono', color: withAlpha(col, 0.9), align: 'center', alpha, maxWidth: w - 14 });
}

/** Parçacık/alan arka plan süsü (sahne başına hafif farklı) */
export function floatingDots(ctx, t, col, opts = {}) {
  const { count = 18, x = 70, y = 180, w = 1460, h = 650, alpha = 0.22 } = opts;
  for (let i = 0; i < count; i++) {
    const px = x + rand(i * 2.3 + 1) * w + Math.sin(t * 0.4 + i) * 14;
    const py = y + mod(rand(i * 3.7 + 5) * h - t * (3 + rand(i) * 6), h);
    D.circle(ctx, px, py, 1.4 + rand(i * 5.1) * 1.4, { fill: withAlpha(col, alpha * (0.5 + 0.5 * Math.sin(t + i * 2))) });
  }
}
