// ---------------------------------------------------------------------------
// power.js — Güç elektroniği sahneleri için osiloskop ve güç katı çizim seti
// (1600×900 dünya koordinatları; draw.js primitifleri üzerine kurulu)
// ---------------------------------------------------------------------------
import * as D from './draw.js';

const { TAU, clamp, lerp, withAlpha, mod, rand, text, roundRect, panel, line, circle, glowDot, tag } = D;

export const u01 = (t, cyc) => mod(t * cyc, 1);

/** Darbe: [0,1] aralığında 1 (iletim) veya 0 (kesim). */
export const gate = (u, duty, shift = 0) => (mod(u - shift, 1) < duty ? 1 : 0);
/** Ortalanmış darbe (±1). */
export const gateBi = (u, duty, shift = 0) => (gate(u, duty, shift) ? 1 : -1);
/** Üçgen taşıyıcı: 0..1 aralığında. */
export const tri01 = (u, n = 1, shift = 0) => {
  const x = mod(u * n + shift, 1);
  return x < 0.5 ? x * 2 : 2 - x * 2;
};
/** Sinüs. */
export const sin = (u, cyc = 1, phase = 0) => Math.sin(TAU * (u * cyc + phase));

// ---------------------------------------------------------------------------
// Osiloskop paneli
// ---------------------------------------------------------------------------
/**
 * scope(ctx, { x, y, w, h, cols, rows, t, reduced, title, sub, accent, accent2, chans, status })
 * Dönüş: ekran dikdörtgeni ve ölçek fonksiyonları içeren s nesnesi.
 */
export function scope(ctx, o) {
  const {
    x, y, w, h, cols = 10, rows = 8, t = 0, reduced = false,
    title = 'OSİLOSKOP', sub = '', accent = '#ffb347', accent2 = '#5ad7e8',
    chans = [], status = 'RUN', labels = null, sweep = true,
  } = o;
  ctx.save();
  // Gövde
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 30;
  ctx.shadowOffsetY = 10;
  roundRect(ctx, x, y, w, h, 18);
  ctx.fillStyle = 'rgba(7,12,22,0.94)';
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  roundRect(ctx, x, y, w, h, 18);
  ctx.strokeStyle = 'rgba(255,255,255,0.11)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Üst bilgi çubuğu
  const topH = 46;
  text(ctx, title, x + 20, y + 29, { size: 12.5, family: 'mono', weight: 700, color: accent, ls: 1.4 });
  if (sub) {
    ctx.save();
    ctx.font = `700 12.5px ${D.FONT.mono}`;
    if ('letterSpacing' in ctx) ctx.letterSpacing = '1.4px';
    const tw = ctx.measureText(title).width;
    ctx.restore();
    text(ctx, sub, x + 34 + tw, y + 29, { size: 11.2, family: 'mono', color: 'rgba(204,222,244,0.48)', ls: 0.4 });
  }
  // Durum göstergesi
  const blink = reduced ? 1 : 0.55 + 0.45 * Math.sin(t * 4.2);
  circle(ctx, x + w - 92, y + 24, 4.6, { fill: status === 'RUN' ? '#4ade80' : '#fbbf24', alpha: 0.55 + 0.45 * blink });
  text(ctx, status, x + w - 82, y + 28.5, { size: 11, family: 'mono', weight: 700, color: status === 'RUN' ? '#86efac' : '#fcd34d', ls: 1.1 });

  // Ekran alanı
  const sx = x + 58, sy = y + topH + 14, sw = w - 82, sh = h - topH - 46;
  roundRect(ctx, sx, sy, sw, sh, 8);
  const sg = ctx.createRadialGradient(sx + sw * 0.5, sy + sh * 0.45, 10, sx + sw * 0.5, sy + sh * 0.5, Math.max(sw, sh) * 0.66);
  sg.addColorStop(0, '#08131b');
  sg.addColorStop(1, '#040a10');
  ctx.fillStyle = sg;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.09)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.save();
  roundRect(ctx, sx, sy, sw, sh, 8);
  ctx.clip();
  // Izgara
  const cw = sw / cols, chh = sh / rows;
  for (let i = 0; i <= cols; i++) {
    const gx = sx + i * cw;
    const isC = i === 0 || i === cols;
    line(ctx, gx, sy, gx, sy + sh, { color: isC ? withAlpha(accent2, 0.24) : 'rgba(150,205,220,0.11)', lw: isC ? 1.4 : 1 });
    if (i < cols) for (let k = 1; k < 5; k++) line(ctx, gx + (cw * k) / 5, sy + sh / 2 - 5, gx + (cw * k) / 5, sy + sh / 2 + 5, { color: withAlpha(accent2, 0.22), lw: 1 });
  }
  for (let j = 0; j <= rows; j++) {
    const gy = sy + j * chh;
    const isC = j === 0 || j === rows;
    line(ctx, sx, gy, sx + sw, gy, { color: isC ? withAlpha(accent2, 0.24) : 'rgba(150,205,220,0.11)', lw: isC ? 1.4 : 1 });
    if (j < rows) for (let k = 1; k < 5; k++) line(ctx, sx + sw / 2 - 5, gy + (chh * k) / 5, sx + sw / 2 + 5, gy + (chh * k) / 5, { color: withAlpha(accent2, 0.22), lw: 1 });
  }
  // Merkez eksenler
  line(ctx, sx, sy + sh / 2, sx + sw, sy + sh / 2, { color: withAlpha(accent2, 0.2), lw: 1.4 });
  line(ctx, sx + sw / 2, sy, sx + sw / 2, sy + sh, { color: withAlpha(accent2, 0.14), lw: 1.2, dash: [3, 6] });

  // Fosfor taraması (çok hafif)
  const scanY = sy + mod(t * 0.06, 1) * sh;
  const scan = ctx.createLinearGradient(0, scanY - 46, 0, scanY + 46);
  scan.addColorStop(0, withAlpha(accent2, 0));
  scan.addColorStop(0.5, withAlpha(accent2, 0.055));
  scan.addColorStop(1, withAlpha(accent2, 0));
  ctx.fillStyle = scan;
  ctx.fillRect(sx, scanY - 46, sw, 92);

  // Tarama ışığı (dikey) — opsiyonel
  if (sweep && !reduced) {
    const beamX = sx + mod(t * 0.17, 1) * sw;
    const bg = ctx.createLinearGradient(beamX - 34, 0, beamX + 8, 0);
    bg.addColorStop(0, withAlpha(accent2, 0));
    bg.addColorStop(1, withAlpha(accent2, 0.075));
    ctx.fillStyle = bg;
    ctx.fillRect(beamX - 34, sy, 42, sh);
    line(ctx, beamX, sy, beamX, sy + sh, { color: withAlpha('#ffffff', 0.12), lw: 1.1 });
  }
  ctx.restore();

  // Kanal etiketleri (üst sağ iç)
  chans.forEach((c, i) => {
    const cx = sx + sw - 14 - i * 86;
    tag(ctx, cx, sy + 16, c.label, {
      color: c.color, bg: 'rgba(4,9,16,0.78)', border: withAlpha(c.color, 0.32),
      size: 10.2, align: 'right', padX: 7, padY: 4, r: 6, ls: 0.6, family: 'mono', weight: 700,
    });
  });

  // Alt eksen bilgileri
  if (labels) {
    labels.forEach((l, i) => {
      text(ctx, l, sx + 4 + i * 120, sy + sh + 19, { size: 10.2, family: 'mono', color: 'rgba(196,216,238,0.46)', ls: 0.4 });
    });
  }
  ctx.restore();

  const s = {
    ctx, x, y, w, h, sx, sy, sw, sh, cw, chh, accent, accent2, t,
    midY: sy + sh / 2,
    fx: (u) => sx + clamp(u, 0, 1) * sw,
    fy: (v) => sy + sh / 2 - clamp(v, -1.15, 1.15) * (sh * 0.46),
  };
  return s;
}

/** Osiloskop ekranına izole bir iz çizer: fn(u) ∈ [-1, 1]. */
export function trace(s, fn, o = {}) {
  const { color = '#ffb347', lw = 2.8, glow = 12, alpha = 1, dash = null, fill = null, samples = 260, from = 0, to = 1, yOffset = 0 } = o;
  if (alpha <= 0.001) return;
  const ctx = s.ctx;
  ctx.save();
  roundRect(ctx, s.sx, s.sy, s.sw, s.sh, 8);
  ctx.clip();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  if (dash) ctx.setLineDash(dash);
  if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
  const n = Math.max(2, Math.round(samples * (to - from)));
  if (fill) {
    const fg = ctx.createLinearGradient(0, s.fy(1), 0, s.fy(-1));
    fg.addColorStop(0, fill);
    fg.addColorStop(1, withAlpha(fill, 0));
    ctx.beginPath();
    ctx.moveTo(s.fx(from), s.midY + yOffset * s.sh);
    for (let i = 0; i <= n; i++) {
      const u = lerp(from, to, i / n);
      ctx.lineTo(s.fx(u), s.fy(fn(u) + yOffset));
    }
    ctx.lineTo(s.fx(to), s.midY + yOffset * s.sh);
    ctx.closePath();
    ctx.fillStyle = fg;
    ctx.fill();
  }
  ctx.beginPath();
  for (let i = 0; i <= n; i++) {
    const u = lerp(from, to, i / n);
    const px = s.fx(u), py = s.fy(fn(u) + yOffset);
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();
  // Sondaki parlak nokta
  if (o.dot) {
    const u = to;
    glowDot(ctx, s.fx(u), s.fy(fn(u) + yOffset), 4.6, color, 16, 1);
  }
  ctx.restore();
}

/** Osiloskopta yatay referans çizgisi ve etiketi. */
export function refLine(s, v, label, color = 'rgba(210,225,244,0.4)', dash = [5, 6]) {
  const ctx = s.ctx;
  const y = s.fy(v);
  if (y < s.sy + 2 || y > s.sy + s.sh - 2) return;
  ctx.save();
  line(ctx, s.sx + 2, y, s.sx + s.sw - 2, y, { color, lw: 1.1, dash });
  if (label) text(ctx, label, s.sx + s.sw - 8, y - 6, { size: 9.6, family: 'mono', weight: 600, color, align: 'right' });
  ctx.restore();
}

/** Dikey işaret çizgisi (imleç). */
export function cursorLine(s, u, label, color = '#ffffff') {
  const x = s.fx(u);
  line(s.ctx, x, s.sy + 2, x, s.sy + s.sh - 2, { color: withAlpha(color, 0.38), lw: 1.2, dash: [4, 4] });
  if (label) tag(s.ctx, x, s.sy + 14, label, { color: '#07101a', bg: color, size: 9.4, align: 'center', padX: 6, padY: 3, r: 5, weight: 700, family: 'mono' });
}

// ---------------------------------------------------------------------------
// Güç katı ikonları
// ---------------------------------------------------------------------------
/** Küçük etiketli kutu / cihaz düğümü. */
export function block(ctx, x, y, w, h, o = {}) {
  const {
    label = '', sub = '', color = '#ffb347', on = 1, fill = 'rgba(10,17,30,0.9)',
    r = 12, lw = 1.8, glow = 14, labelSize = 15, mono = false, alpha = 1,
  } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  if (on > 0.5 && glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
  roundRect(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.strokeStyle = withAlpha(color, 0.35 + 0.5 * clamp(on));
  ctx.lineWidth = lw;
  ctx.stroke();
  // aktif gösterge
  circle(ctx, x + 12, y + 12, 3.4, { fill: on > 0.5 ? color : 'rgba(255,255,255,0.18)', alpha: 0.95 });
  if (label) {
    text(ctx, label, x + w / 2, y + h / 2 + (sub ? -3 : 5), {
      size: labelSize, family: mono ? 'mono' : 'display', weight: 600, color: '#f5f9fe', align: 'center',
    });
  }
  if (sub) text(ctx, sub, x + w / 2, y + h / 2 + (label ? 16 : 5), { size: 10.6, family: 'mono', color: 'rgba(206,223,244,0.56)', align: 'center' });
  ctx.restore();
}

/** MOSFET gövde/kanal tasviri (dikey veya yatay basit blok). */
export function mosfet(ctx, x, y, s, o = {}) {
  const { on = false, color = '#ffb347', label = 'Q', sub = '', vertical = true, alpha = 1, t = 0 } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  const w = s * (vertical ? 0.72 : 1.0), h = s * (vertical ? 1.0 : 0.72);
  const cx = x, cy = y;
  if (on) { ctx.shadowColor = color; ctx.shadowBlur = 22; }
  roundRect(ctx, cx - w / 2, cy - h / 2, w, h, s * 0.12);
  ctx.fillStyle = on ? withAlpha(color, 0.16) : 'rgba(9,15,27,0.92)';
  ctx.fill();
  ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0;
  ctx.strokeStyle = withAlpha(color, on ? 0.9 : 0.36); ctx.lineWidth = 2;
  ctx.stroke();
  // Kanala akan parçacıklar (on ise)
  if (on) {
    for (let i = 0; i < 3; i++) {
      const p = mod(t * 1.1 + i / 3, 1);
      const py = vertical ? cy - h * 0.34 + p * h * 0.68 : cy;
      const px = vertical ? cx : cx - w * 0.34 + p * w * 0.68;
      circle(ctx, px + (vertical ? (i - 1) * s * 0.1 : 0), py + (vertical ? 0 : (i - 1) * s * 0.1), s * 0.035, { fill: withAlpha('#ffffff', 0.7 * Math.sin(Math.PI * p)) });
    }
  }
  text(ctx, sub || label, cx, cy + 4, { size: s * (vertical ? 0.24 : 0.22), family: 'mono', weight: 700, color: on ? '#ffffff' : withAlpha('#dfe9f7', 0.66), align: 'center' });
  ctx.restore();
}

/** Yatay endüktör bobini + akan akım noktaları. */
export function coil(ctx, x, y, len, o = {}) {
  const { color = '#ffb347', t = 0, amp = 16, turns = 4, lw = 2.6, flow = 1, alpha = 1, label = '' } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = withAlpha(color, 0.85);
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  ctx.shadowColor = color; ctx.shadowBlur = 10;
  ctx.beginPath();
  for (let i = 0; i <= 64; i++) {
    const u = i / 64;
    const px = x - len / 2 + u * len;
    const py = y - Math.abs(Math.sin(u * Math.PI * turns)) * amp;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0;
  if (flow > 0) {
    for (let k = 0; k < 4; k++) {
      const u = mod(t * 0.35 + k / 4, 1);
      const px = x - len / 2 + u * len;
      const py = y + 6 + Math.sin(u * Math.PI * turns) * 0;
      glowDot(ctx, px, py, 3.2, color, 10, flow * Math.sin(Math.PI * u));
    }
  }
  if (label) text(ctx, label, x, y + 28, { size: 11, family: 'mono', weight: 600, color: withAlpha(color, 0.8), align: 'center' });
  ctx.restore();
}

/** Kondansatör sembolü (dikey plakalar). */
export function cap(ctx, x, y, h, o = {}) {
  const { color = '#5ad7e8', charge = 0.6, alpha = 1, label = '' } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  const gap = h * 0.18;
  line(ctx, x, y - h / 2, x, y - gap / 2, { color: withAlpha(color, 0.8), lw: 2.4 });
  line(ctx, x, y + gap / 2, x, y + h / 2, { color: withAlpha(color, 0.8), lw: 2.4 });
  const pw = h * 0.42;
  line(ctx, x - pw, y - gap / 2, x + pw, y - gap / 2, { color, lw: 3.2 });
  line(ctx, x - pw, y + gap / 2, x + pw, y + gap / 2, { color, lw: 3.2 });
  // yük parıltısı
  if (charge > 0.02) {
    ctx.save();
    ctx.globalAlpha *= clamp(charge) * 0.5;
    const g = ctx.createRadialGradient(x, y, 0, x, y, h * 0.75);
    g.addColorStop(0, color); g.addColorStop(1, withAlpha(color, 0));
    ctx.fillStyle = g;
    ctx.fillRect(x - h, y - h, h * 2, h * 2);
    ctx.restore();
  }
  if (label) text(ctx, label, x, y + h / 2 + 20, { size: 11, family: 'mono', weight: 600, color: withAlpha(color, 0.8), align: 'center' });
  ctx.restore();
}

/** Diyot sembolü (sağa bakan üçgen + çubuk). */
export function diode(ctx, x, y, s, o = {}) {
  const { on = 0, color = '#ffb347', alpha = 1 } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  const k = clamp(on);
  if (k > 0.4) { ctx.shadowColor = color; ctx.shadowBlur = 14; }
  ctx.fillStyle = withAlpha(k > 0.4 ? color : '#8fa3bd', 0.35 + 0.6 * k);
  ctx.beginPath();
  ctx.moveTo(x - s, y - s * 0.7); ctx.lineTo(x - s, y + s * 0.7); ctx.lineTo(x + s * 0.55, y); ctx.closePath();
  ctx.fill();
  ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0;
  line(ctx, x + s * 0.55, y - s * 0.75, x + s * 0.55, y + s * 0.75, { color: withAlpha(k > 0.4 ? color : '#9fb2ca', 0.85), lw: 2.6 });
  ctx.restore();
}

/** Transformatör sargıları. */
export function transformer(ctx, x, y, o = {}) {
  const { color = '#ffb347', color2 = '#5ad7e8', t = 0, power = 0.6, label = '', alpha = 1 } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  // çekirdek
  for (let i = 0; i < 2; i++) {
    line(ctx, x - 15 + i * 16, y - 40, x - 15 + i * 16, y + 40, { color: withAlpha('#b6c6de', 0.35), lw: 3 });
  }
  // primer bobin (sol)
  ctx.strokeStyle = color; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.shadowColor = color; ctx.shadowBlur = 8;
  for (let k = 0; k < 4; k++) {
    ctx.beginPath(); ctx.arc(x - 36, y - 28 + k * 18 + 9, 10, -Math.PI / 2, Math.PI / 2); ctx.stroke();
  }
  // sekonder bobin (sağ)
  ctx.strokeStyle = color2; ctx.shadowColor = color2;
  for (let k = 0; k < 4; k++) {
    ctx.beginPath(); ctx.arc(x + 36, y - 28 + k * 18 + 9, 10, Math.PI / 2, -Math.PI / 2, true); ctx.stroke();
  }
  ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0;
  // akı çizgileri (canlı)
  for (let k = 0; k < 3; k++) {
    const ph = mod(t * 0.35 + k / 3, 1);
    const yy = y - 34 + ph * 68;
    line(ctx, x - 10, yy, x + 10, yy, { color: withAlpha('#ffd08a', 0.18 + 0.42 * power * Math.sin(Math.PI * ph)), lw: 1.6 });
  }
  if (label) text(ctx, label, x, y + 62, { size: 11, family: 'mono', weight: 600, color: withAlpha(color, 0.85), align: 'center' });
  ctx.restore();
}

/** Dönen motor / generatör tasviri: stator, mıknatıs, alan vektörü. */
export function motor(ctx, cx, cy, R, o = {}) {
  const { t = 0, angle = 0, color = '#ffb347', color2 = '#4ade80', label = '', torque = 0.6, fieldAngle = null, alpha = 1 } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  // dış halka
  const halo = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, R * 1.25);
  halo.addColorStop(0, withAlpha(color, 0.16)); halo.addColorStop(1, withAlpha(color, 0));
  ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(cx, cy, R * 1.25, 0, TAU); ctx.fill();
  circle(ctx, cx, cy, R, { fill: 'rgba(8,14,25,0.92)', stroke: withAlpha(color, 0.5), lw: 2.2 });
  circle(ctx, cx, cy, R * 0.75, { stroke: withAlpha('#dbe8fb', 0.16), lw: 1.2, dash: [4, 6] });
  // stator 3 faz sargıları (sabit)
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + 0.3;
    const w = 0.34;
    ctx.save();
    ctx.translate(cx, cy); ctx.rotate(a);
    ctx.strokeStyle = i % 2 ? withAlpha(color2, 0.5) : withAlpha(color, 0.55);
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(R * 0.88, 0, 14, -Math.PI / 2, Math.PI / 2); ctx.stroke();
    ctx.restore();
  }
  // döner alan vektörü
  const fa = fieldAngle !== null ? fieldAngle : t * 2.2;
  const fx = cx + Math.cos(fa) * R * 0.68, fy = cy + Math.sin(fa) * R * 0.68;
  D.arrow(ctx, cx, cy, fx, fy, { color: withAlpha('#a78bfa', 0.85), lw: 3, head: 10 });
  // rotor mıknatısı
  ctx.save();
  ctx.translate(cx, cy); ctx.rotate(angle);
  roundRect(ctx, -R * 0.48, -R * 0.16, R * 0.48, R * 0.32, 5); ctx.fillStyle = withAlpha('#ff6b6b', 0.85); ctx.fill();
  roundRect(ctx, 0, -R * 0.16, R * 0.48, R * 0.32, 5); ctx.fillStyle = withAlpha('#60a5fa', 0.85); ctx.fill();
  text(ctx, 'N', -R * 0.24, 5, { size: 12, family: 'mono', weight: 700, color: '#fff', align: 'center' });
  text(ctx, 'S', R * 0.24, 5, { size: 12, family: 'mono', weight: 700, color: '#fff', align: 'center' });
  ctx.restore();
  // tork yayı
  if (torque > 0.02) {
    ctx.save();
    ctx.strokeStyle = withAlpha(color2, 0.85);
    ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.shadowColor = color2; ctx.shadowBlur = 12;
    const a0 = angle + 0.65, a1 = angle + 0.65 + 0.55 * clamp(torque, 0, 1);
    ctx.beginPath(); ctx.arc(cx, cy, R * 1.14, a0, a1); ctx.stroke();
    const hx = cx + Math.cos(a1) * R * 1.14, hy = cy + Math.sin(a1) * R * 1.14;
    D.arrow(ctx, cx + Math.cos(a1 - 0.06) * R * 1.14, cy + Math.sin(a1 - 0.06) * R * 1.14, hx, hy, { color: color2, lw: 2.4, head: 9 });
    ctx.restore();
  }
  if (label) text(ctx, label, cx, cy + R + 28, { size: 12, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.7)', align: 'center' });
  ctx.restore();
}

/** H-köprü hücresi (CHB / inverter kolu) çizimi; aktif yönü vurgular. */
export function hBridge(ctx, cx, cy, s, o = {}) {
  const { color = '#ffb347', color2 = '#c084fc', state = 0, label = '', alpha = 1, dcLabel = '' } = o; // state: -1, 0, 1
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  const w = s * 1.5, h = s * 0.95;
  // DC kaynağı
  line(ctx, cx, cy - h * 0.72, cx, cy - h * 0.5, { color: withAlpha(color, 0.7), lw: 2 });
  line(ctx, cx, cy + h * 0.5, cx, cy + h * 0.72, { color: withAlpha(color, 0.7), lw: 2 });
  circle(ctx, cx, cy - h * 0.72, 4, { fill: color }); circle(ctx, cx, cy + h * 0.72, 4, { fill: withAlpha('#8fa3bd', 0.8) });
  if (dcLabel) text(ctx, dcLabel, cx - 14, cy - h * 0.62, { size: 10, family: 'mono', weight: 600, color: withAlpha(color, 0.8), align: 'right' });
  // dört anahtar
  const sw = s * 0.36;
  const pos = [[-w / 2, -h * 0.28], [-w / 2, h * 0.28], [w / 2, -h * 0.28], [w / 2, h * 0.28]];
  const active = state === 1 ? [0, 3] : state === -1 ? [1, 2] : [];
  // bağlantı çerçevesi
  line(ctx, -w / 2, -h * 0.28, cx, -h * 0.28, { color: 'rgba(190,208,230,0.3)', lw: 2 });
  line(ctx, w / 2, -h * 0.28, cx, -h * 0.28, { color: 'rgba(190,208,230,0.3)', lw: 2 });
  line(ctx, -w / 2, h * 0.28, cx, h * 0.28, { color: 'rgba(190,208,230,0.3)', lw: 2 });
  line(ctx, w / 2, h * 0.28, cx, h * 0.28, { color: 'rgba(190,208,230,0.3)', lw: 2 });
  line(ctx, -w / 2, -h * 0.5, -w / 2, -h * 0.28, { color: 'rgba(190,208,230,0.3)', lw: 2 });
  line(ctx, -w / 2, -h * 0.28, -w / 2, -h * 0.12, { color: 'rgba(190,208,230,0.3)', lw: 2 });
  line(ctx, w / 2, -h * 0.5, w / 2, -h * 0.28, { color: 'rgba(190,208,230,0.3)', lw: 2 });
  line(ctx, w / 2, -h * 0.28, w / 2, -h * 0.12, { color: 'rgba(190,208,230,0.3)', lw: 2 });
  pos.forEach(([px, py], i) => {
    const on = active.includes(i);
    ctx.save();
    if (on) { ctx.shadowColor = color2; ctx.shadowBlur = 16; }
    roundRect(ctx, cx + px - sw / 2, cy + py - sw / 2, sw, sw, sw * 0.28);
    ctx.fillStyle = on ? withAlpha(color2, 0.28) : 'rgba(9,15,27,0.9)';
    ctx.fill();
    ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0;
    ctx.strokeStyle = withAlpha(color2, on ? 0.95 : 0.28); ctx.lineWidth = 1.8; ctx.stroke();
    ctx.restore();
  });
  // çıkış uçları (a, b)
  D.arrow(ctx, cx - w / 2, cy - h * 0.12, cx - w / 2, cy + h * 0.12, { color: withAlpha(color2, 0.65), lw: 2.2, head: 8 });
  D.arrow(ctx, cx + w / 2, cy, cx, cy, { color: withAlpha('#dbe8fb', 0.35), lw: 2, head: 8, dash: [4, 5] });
  if (label) text(ctx, label, cx, cy + h * 0.72 + 20, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.7)', align: 'center' });
  ctx.restore();
}

/** İki nokta arasında akan enerji parçacıkları. */
export function flow(ctx, x1, y1, x2, y2, o = {}) {
  const { color = '#ffb347', t = 0, count = 5, speed = 0.5, size = 4.2, alpha = 1, curve = 0, reverse = false, gateOpen = 1 } = o;
  if (alpha <= 0.001 || gateOpen <= 0.01) return;
  const cx = (x1 + x2) / 2 - (y2 - y1) * curve, cy = (y1 + y2) / 2 + (x2 - x1) * curve;
  for (let i = 0; i < count; i++) {
    let s = mod(t * speed + i / count, 1);
    if (reverse) s = 1 - s;
    const m = 1 - s;
    const px = m * m * x1 + 2 * m * s * cx + s * s * x2;
    const py = m * m * y1 + 2 * m * s * cy + s * s * y2;
    const env = Math.sin(Math.PI * s);
    glowDot(ctx, px, py, size, color, 12, alpha * gateOpen * (0.35 + 0.65 * env));
  }
}

/** Etiketli ölçüm kartı (sağ sütun / alt şerit). */
export function readout(ctx, x, y, w, h, rows, o = {}) {
  const { color = '#ffb347', title = '', alpha = 1, bigFirst = true, r = 14 } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  panel(ctx, x, y, w, h, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r });
  roundRect(ctx, x + 14, y + 14, 3.5, h - 28, 2); ctx.fillStyle = withAlpha(color, 0.75); ctx.fill();
  let cy = y + 30;
  if (title) {
    text(ctx, title, x + 28, y + 27, { size: 10.4, family: 'mono', weight: 700, color, ls: 1.2 });
    cy = y + 48;
  }
  const step = Math.min(48, (y + h - cy - 8) / Math.max(1, rows.length));
  rows.forEach((row, i) => {
    const yy = cy + i * step;
    text(ctx, row.l, x + 28, yy + 14, { size: 10.4, family: 'mono', weight: 600, color: 'rgba(200,218,240,0.52)', ls: 0.5 });
    text(ctx, row.v, x + w - 16, yy + 15, {
      size: bigFirst && i === 0 ? 19 : 13.5, family: bigFirst && i === 0 ? 'display' : 'mono',
      weight: 600, color: row.c || (i === 0 ? '#f7fafd' : withAlpha(color, 0.9)), align: 'right',
    });
  });
  ctx.restore();
}

/** Yatay ilerleme çubuğu + etiket. */
export function meter(ctx, x, y, w, o = {}) {
  const { frac = 0.5, color = '#ffb347', label = '', value = '', h = 8, alpha = 1, bg = 'rgba(255,255,255,0.08)' } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  if (label) text(ctx, label, x, y - 9, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(204,222,244,0.58)', ls: 0.4 });
  roundRect(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = bg; ctx.fill();
  const fw = clamp(frac, 0, 1) * w;
  if (fw > 1) {
    ctx.save();
    ctx.shadowColor = color; ctx.shadowBlur = 10;
    roundRect(ctx, x, y, fw, h, h / 2);
    const g = ctx.createLinearGradient(x, 0, x + w, 0);
    g.addColorStop(0, withAlpha(color, 0.55)); g.addColorStop(1, color);
    ctx.fillStyle = g; ctx.fill();
    ctx.restore();
  }
  if (value) text(ctx, value, x + w, y - 9, { size: 10.5, family: 'mono', weight: 600, color, align: 'right' });
  ctx.restore();
}

/** Küçük renkli nokta + etiket (legend satırı). */
export function legend(ctx, x, y, items, o = {}) {
  const { size = 11.5, gap = 22, align = 'left', alpha = 1 } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  let cx = x;
  if (align === 'center') {
    const total = items.reduce((a, it) => a + 14 + textWidth(ctx, it.l, size) + gap, -gap);
    cx = x - total / 2;
  } else if (align === 'right') {
    const total = items.reduce((a, it) => a + 14 + textWidth(ctx, it.l, size) + gap, -gap);
    cx = x - total;
  }
  items.forEach((it) => {
    circle(ctx, cx + 4, y - 4, 4, { fill: it.c });
    text(ctx, it.l, cx + 14, y, { size, family: 'mono', weight: 600, color: 'rgba(218,230,246,0.72)' });
    cx += 14 + textWidth(ctx, it.l, size) + gap;
  });
  ctx.restore();
}
function textWidth(ctx, str, size = 11.5) {
  ctx.save();
  ctx.font = `600 ${size}px "JetBrains Mono Variable", Consolas, monospace`;
  const w = ctx.measureText(String(str)).width;
  ctx.restore();
  return w;
}

/** Gerçek fotoğrafı çerçeveli kart olarak sahnede gösterir. */
export function photo(ctx, rel, x, y, w, h, o = {}) {
  const { accent = '#ffb347', badge = 'ARŞİV', caption = '', t = 0, alpha = 1, alignY = 0.35 } = o;
  D.photoCard(ctx, rel, x, y, w, h, { accent, badge, caption, t, alpha, alignY, kenBurns: 0.03, r: 14, stroke: 'rgba(255,255,255,0.2)' });
}

/** Küçük üçgen/ testere sinyal parçası üretir. */
export function triWave(u, cycles = 1, shift = 0) {
  const x = mod(u * cycles + shift, 1);
  return x < 0.5 ? -1 + 4 * x : 3 - 4 * x;
}

/** Sayaç / sayı biçimleri */
export const fmt = (n, d = 1) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });

export { D };
