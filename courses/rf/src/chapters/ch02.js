// Bölüm 02 — Smith Chart (5 sahne)
import * as D from '../engine/draw.js';
import {
  TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, tag, arrow, glowDot,
  flowDots, fmt, drawSmithGrid, smithPoint, smithPath, gammaOfZ, vswrOfGamma, D as D2,
} from './rf-common.js';
import { gammaLoad, gammaAtLength, returnLossDb, lNetwork } from '../data/rf-math.js';

const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

/** Admitans düzlemi için Γ_Y = (1−y)/(1+y) */
function yGamma(g, b) {
  const den = (1 + g) * (1 + g) + b * b;
  return { re: (1 - g * g - b * b) / den, im: (-2 * b) / den };
}
function drawAdmittanceGrid(ctx, cx, cy, R, opts = {}) {
  const { accent = '#7cc4ff', accent2 = '#b48cff', gVals = [0.5, 1, 2], bVals = [0.5, 1, 2], reveal = 1, labels = true, highlightG = null, highlightB = null, labelSize = 10 } = opts;
  const rev = clamp(reveal);
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU);
  const bg = ctx.createRadialGradient(cx - R * 0.2, cy - R * 0.25, R * 0.1, cx, cy, R);
  bg.addColorStop(0, 'rgba(13,22,40,0.72)'); bg.addColorStop(1, 'rgba(5,10,20,0.82)');
  ctx.fillStyle = bg; ctx.fill();
  ctx.save(); ctx.clip();
  // sabit g çemberleri: merkez (−g/(1+g), 0), yarıçap 1/(1+g)
  gVals.forEach((g) => {
    const isH = highlightG !== null && Math.abs(g - highlightG) < 1e-6;
    ctx.beginPath(); ctx.arc(cx - (g / (1 + g)) * R, cy, R / (1 + g), 0, TAU);
    ctx.strokeStyle = isH ? withAlpha(accent, 0.92) : withAlpha(accent, 0.22);
    ctx.lineWidth = isH ? 3 : 1.15; ctx.stroke();
  });
  // sabit b yayları
  bVals.forEach((bv) => {
    [bv, -bv].forEach((b) => {
      const isH = highlightB !== null && Math.abs(b - highlightB) < 1e-6;
      ctx.beginPath();
      let started = false;
      const steps = 88, count = Math.max(2, Math.round(steps * rev));
      for (let k = 0; k <= count; k++) {
        const g = k / steps >= 0.988 ? 1e4 : Math.tan((k / steps) * Math.PI * 0.496) * 2.0;
        const gg = yGamma(g, b);
        const px = cx + gg.re * R, py = cy - gg.im * R;
        if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = isH ? withAlpha(b > 0 ? accent2 : '#7dd3fc', 0.95) : withAlpha(b > 0 ? accent2 : '#7dd3fc', b > 0 ? 0.32 : 0.24);
      ctx.lineWidth = isH ? 2.8 : 1.05; ctx.stroke();
    });
  });
  ctx.restore();
  circle(ctx, cx, cy, R, { stroke: 'rgba(226,238,254,0.6)', lw: 1.8 });
  circle(ctx, cx, cy, 3.6, { fill: '#f6f9ff' });
  text(ctx, '50 Ω', cx, cy - 16, { size: labelSize - 1, family: 'mono', weight: 600, color: 'rgba(236,244,255,0.75)', align: 'center' });
  if (labels && rev > 0.75) {
    gVals.forEach((g) => {
      const px = cx - (g / (1 + g)) * R;
      text(ctx, `g=${String(g).replace('.', ',')}`, px, cy + 18, { size: labelSize - 1, family: 'mono', weight: 600, color: withAlpha(accent, 0.82), align: 'center' });
    });
    text(ctx, 'b = +1 (kapasitif)', cx - R * 0.48, cy + R * 0.6, { size: labelSize - 1, family: 'mono', color: withAlpha(accent2, 0.75) });
    text(ctx, 'b = −1 (endüktif)', cx - R * 0.48, cy - R * 0.62, { size: labelSize - 1, family: 'mono', color: 'rgba(125,211,252,0.75)' });
    text(ctx, '−1 açık', cx - R, cy + 22, { size: labelSize - 1, family: 'mono', color: 'rgba(255,209,102,0.85)', align: 'center' });
    text(ctx, '+1 kısa', cx + R, cy + 22, { size: labelSize - 1, family: 'mono', color: withAlpha(accent2, 0.85), align: 'center' });
  }
  ctx.restore();
}

// ===========================================================================
// SAHNE 1 — 1939: Smith Chart'ın Doğuşu
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header("1939: Smith Chart'ın Doğuşu", 'Phillip Smith, karmaşık empedans düzlemini Γ = (z−1)/(z+1) ile birim çemberin içine eşledi.');
  // Tarih şeridi
  panel(ctx, 80, 190, 1440, 46, { fill: D.mix('#08101d', a, 0.08), stroke: withAlpha(a, 0.22), r: 13 });
  text(ctx, '1939  ·  BELL LABORATORIES  ·  PHILLIP H. SMITH', 102, 219, { size: 12, family: 'mono', weight: 600, color: a, ls: 1.3 });
  text(ctx, 'Γ = (z − 1) / (z + 1)     ⇔     z = (1 + Γ) / (1 − Γ)', 1498, 219, { size: 14.5, family: 'mono', weight: 600, color: '#f6f9fe', align: 'right' });

  // Sol: z düzlemi (sağ yarı düzlem)
  const P = { x: 80, y: 252, w: 470, h: 356 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.16), r: 20 });
  text(ctx, 'z DÜZLEMİ  ·  z = r + jx', P.x + 22, P.y + 30, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const zx0 = P.x + 70, zy0 = P.y + 196, sc = 62; // origin (r=0,x=0)
  // sağ yarı düzlem
  ctx.fillStyle = withAlpha(a, 0.06); ctx.fillRect(zx0, P.y + 54, P.x + P.w - 34 - zx0, 286);
  // ızgara: sabit r dikeyleri, sabit x yatayları
  for (let r = 0; r <= 5; r++) {
    line(ctx, zx0 + r * sc, P.y + 58, zx0 + r * sc, P.y + 334, { color: r === 0 ? 'rgba(255,255,255,0.24)' : 'rgba(255,255,255,0.07)', lw: 1 });
    if (r > 0) text(ctx, String(r), zx0 + r * sc, P.y + 345 + 27, { size: 9.5, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  }
  for (let x = -2; x <= 2; x++) {
    const yy = zy0 - x * sc;
    line(ctx, zx0, yy, zx0 + 5 * sc, yy, { color: x === 0 ? 'rgba(255,255,255,0.24)' : 'rgba(255,255,255,0.07)', lw: 1 });
    text(ctx, x > 0 ? `+${x}` : x < 0 ? `−${Math.abs(x)}` : '0', zx0 - 12, yy + 4, { size: 9.5, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  }
  text(ctx, 'r →', P.x + P.w - 26, zy0 + 22, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  text(ctx, 'jx', zx0 + 10, P.y + 84, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  // hareketli z noktası: sabit r=1.5, x = 1.4 sin(...)
  const zr = 1.5, zx = 1.4 * Math.sin(t * 0.75);
  const pz = { x: zx0 + zr * sc, y: zy0 - zx * sc };
  // sabit r doğrusu vurgu
  line(ctx, zx0 + zr * sc, P.y + 58, zx0 + zr * sc, P.y + 334, { color: withAlpha(a, 0.45), lw: 2 });
  glowDot(ctx, pz.x, pz.y, 5, '#f7fafe', 12, 1);
  tag(ctx, pz.x + 12, pz.y - 16, `z = ${fmt(zr, 1)} ${zx >= 0 ? '+' : '−'} j${fmt(Math.abs(zx), 2)}`, { color: '#07101a', bg: '#f7fafe', size: 10.5, weight: 700, upper: false, padX: 7, padY: 4 });
  text(ctx, 'pasif yükler: r ≥ 0', P.x + 26, P.y + P.h - 22, { size: 11, family: 'mono', color: withAlpha(a, 0.72) });

  // Orta dönüşüm oku
  const ax = 574, ay = 430;
  arrow(ctx, ax, ay, ax + 146, ay, { color: b, lw: 2.8, head: 11 });
  tag(ctx, ax + 73, ay - 26, 'Γ = (z−1)/(z+1)', { color: '#07101a', bg: b, size: 10.8, weight: 700, align: 'center', upper: false, padX: 8, padY: 4 });
  text(ctx, 'çemberler → çemberler', ax + 73, ay + 28, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.6)', align: 'center' });

  // Sağ: Smith chart (gerçek dönüşümle)
  const S = { x: 760, y: 212, w: 760, h: 508 };
  panel(ctx, S.x, S.y, S.w, S.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'Γ DÜZLEMİ  ·  SMITH CHART', S.x + 22, S.y + 30, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const cx = S.x + 318, cy = S.y + 262, rad = 212;
  const reveal = ep(u, 0.02, 0.22) * 0.35 + 0.65 * ep(u, 0.08, 0.4);
  drawSmithGrid(ctx, cx, cy, rad, { accent: a, accent2: b, rVals: [0.5, 1, 2, 5], xVals: [0.5, 1, 2, 5], reveal: clamp(reveal + 0.35, 0, 1), labels: true, rLabelSize: 10 });
  // z noktasının Γ karşılığı
  const g = gammaOfZ(zr, zx);
  // iz
  for (let k = 1; k <= 16; k++) {
    const xk = 1.4 * Math.sin(t * 0.75 - k * 0.045);
    const gk = gammaOfZ(zr, xk);
    circle(ctx, cx + gk.re * rad, cy - gk.im * rad, 2.8, { fill: a, alpha: 0.4 * (1 - k / 18) });
  }
  const gpx = cx + g.re * rad, gpy = cy - g.im * rad;
  line(ctx, cx, cy, gpx, gpy, { color: withAlpha(a, 0.55), lw: 1.4 });
  glowDot(ctx, gpx, gpy, 5.5, a, 16, 1);
  tag(ctx, gpx + 12, gpy - 16, `Γ = ${fmt(g.re, 2)} ${g.im >= 0 ? '+' : '−'} j${fmt(Math.abs(g.im), 2)}`, { color: '#07101a', bg: a, size: 10.8, weight: 700, upper: false, padX: 8, padY: 4 });
  // sağ kolon notlar
  const nx = 1338, nw = 172;
  const notes = [
    ['BİRİM ÇEMBER', 'Pasif yüklerin tamamı |Γ| ≤ 1 diskinin içindedir.', a],
    ['ÜÇ ÖZEL NOKTA', 'Kısa: −1 · Açık: +1 · Uyumlu 50 Ω: merkez (0,0).', b],
    ['ÇEMBER KORUNUR', 'z düzlemindeki doğru ve çemberler Γ düzleminde de çember olur.', '#fbbf24'],
  ];
  notes.forEach(([ti, sub, col], i) => {
    const yy = S.y + 82 + i * 136;
    panel(ctx, nx, yy, nw, 122, { fill: D.mix('#08101d', col, 0.06), stroke: withAlpha(col, 0.24), r: 14 });
    roundRect(ctx, nx + 12, yy + 14, 4, 28, 2); ctx.fillStyle = col; ctx.fill();
    text(ctx, ti, nx + 24, yy + 30, { size: 11, family: 'mono', weight: 700, color: col, ls: 0.5 });
    D.paragraph(ctx, sub, nx + 14, yy + 60, nw - 28, { size: 11.4, weight: 500, color: 'rgba(214,228,247,0.76)', lh: 1.45, maxLines: 4 });
  });

  // Alt sol üç kart
  const cards = [
    ['Grafik hesap makinesi', 'Karmaşık uyumlama adımları cetvel ve pergel hassasiyetinde okunur.'],
    ['Sezgi kazandırır', 'Seri/paralel elemanın noktayı hangi yöne taşıdığını anında gösterir.'],
    ['Hâlâ standart', 'VNA ekranları ve ders kitaplarında 80 yılı aşkın süredir ortak dildir.'],
  ];
  cards.forEach(([ti, sub], i) => {
    const x = 80 + i * 226, y = 628, w = 216, h = 92;
    panel(ctx, x, y, w, h, { fill: 'rgba(7,13,24,0.66)', stroke: withAlpha(i === 1 ? b : a, 0.16), r: 15 });
    text(ctx, ti, x + 14, y + 28, { size: 13.5, family: 'display', weight: 600, color: '#f5f9fe' });
    D.paragraph(ctx, sub, x + 14, y + 50, w - 28, { size: 10.8, weight: 500, color: 'rgba(210,226,246,0.66)', lh: 1.42, maxLines: 3 });
  });
  void ep; void vswrOfGamma;
}

// ===========================================================================
// SAHNE 2 — Sabit R ve Sabit X Çemberleri
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Sabit R ve Sabit X Çemberleri', 'r çemberleri (r/(1+r), 0) merkezli, x yayları (1, 1/x) merkezli çemberlerdir; hepsi +1 noktasından geçer.');
  const stage = Math.floor(t / 2.9) % 5;
  const st = { r: null, x: null, label: '', col: a };
  if (stage === 0) { st.r = 0.5; st.label = 'r = 0,5'; st.col = a; }
  else if (stage === 1) { st.r = 1; st.label = 'r = 1'; st.col = a; }
  else if (stage === 2) { st.r = 2; st.label = 'r = 2'; st.col = a; }
  else if (stage === 3) { st.x = 1; st.label = 'x = +1 (indüktif)'; st.col = b; }
  else { st.x = -1; st.label = 'x = −1 (kapasitif)'; st.col = '#7dd3fc'; }
  const lt = mod(t, 2.9) * 0.75;
  let pr, px;
  if (st.r !== null) { pr = st.r; px = 1.9 * Math.sin((lt * Math.PI) / 2.1); }
  else { px = st.x; pr = 1.6 + 1.4 * Math.sin((lt * Math.PI) / 2.1); }
  if (pr < 0.02) pr = 0.02;
  const g = gammaOfZ(pr, px);
  const gm = Math.hypot(g.re, g.im);
  const vswr = vswrOfGamma(g.re, g.im);

  // Sol chart panel
  const P = { x: 80, y: 212, w: 900, h: 520 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'SMITH CHART  ·  GERÇEK KOORDİNAT DÖNÜŞÜMÜ', P.x + 24, P.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const cx = P.x + 450, cy = P.y + 262, rad = 228;
  drawSmithGrid(ctx, cx, cy, rad, {
    accent: a, accent2: b, rVals: [0.2, 0.5, 1, 2, 5], xVals: [0.2, 0.5, 1, 2, 5], labels: true, rLabelSize: 10.5,
    highlightR: st.r, highlightX: st.x, disk: true,
  });
  // hareketli nokta
  smithPoint(ctx, cx, cy, rad, pr, px, { color: st.col, label: `z = ${fmt(pr, 2)} ${px >= 0 ? '+' : '−'} j${fmt(Math.abs(px), 2)}`, labelOff: [14, -14], radius: 5.5, pulse: mod(t * 0.9, 1) });
  // Orta: canlı denklemler
  text(ctx, st.label, cx, cy + rad + 44, { size: 14, family: 'mono', weight: 700, color: st.col, align: 'center' });

  // Sağ panel
  const R = { x: 1000, y: 212, w: 520, h: 520 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'AİLELERİN GEOMETRİSİ', R.x + 24, R.y + 32, { size: 11.2, family: 'mono', weight: 600, color: b, ls: 1.1 });
  // r kart
  const cardR = { x: R.x + 24, y: R.y + 58, w: R.w - 48, h: 138 };
  panel(ctx, cardR.x, cardR.y, cardR.w, cardR.h, { fill: st.r !== null ? D.mix('#0a1526', a, 0.14) : 'rgba(255,255,255,0.03)', stroke: withAlpha(a, st.r !== null ? 0.55 : 0.15), r: 15 });
  text(ctx, 'SABİT DİRENÇ ÇEMBERLERİ', cardR.x + 18, cardR.y + 28, { size: 10.8, family: 'mono', weight: 700, color: a, ls: 0.8 });
  text(ctx, 'merkez ( r/(1+r), 0 )   ·   yarıçap 1/(1+r)', cardR.x + 18, cardR.y + 60, { size: 13, family: 'mono', color: '#f5f9fe' });
  text(ctx, 'r = 1 → merkez (0,5, 0), yarıçap 0,5 · chart merkezinden geçer', cardR.x + 18, cardR.y + 90, { size: 11.4, family: 'mono', color: 'rgba(210,226,246,0.68)' });
  text(ctx, 'Dairenin tamamı +1 (açık devre) noktasından geçer.', cardR.x + 18, cardR.y + 114, { size: 11.2, family: 'body', color: 'rgba(210,226,246,0.62)' });
  // x kart
  const cardX = { x: R.x + 24, y: R.y + 210, w: R.w - 48, h: 138 };
  panel(ctx, cardX.x, cardX.y, cardX.w, cardX.h, { fill: st.x !== null ? D.mix('#0a1526', b, 0.14) : 'rgba(255,255,255,0.03)', stroke: withAlpha(b, st.x !== null ? 0.55 : 0.15), r: 15 });
  text(ctx, 'SABİT REAKTANS YAYLARI', cardX.x + 18, cardX.y + 28, { size: 10.8, family: 'mono', weight: 700, color: b, ls: 0.8 });
  text(ctx, 'merkez ( 1, 1/x )   ·   yarıçap 1/|x|', cardX.x + 18, cardX.y + 60, { size: 13, family: 'mono', color: '#f5f9fe' });
  text(ctx, 'x > 0 → üst yarı (indüktif) · x < 0 → alt yarı (kapasitif)', cardX.x + 18, cardX.y + 90, { size: 11.4, family: 'mono', color: 'rgba(210,226,246,0.68)' });
  text(ctx, 'Dış çember r = 0’dır: saf reaktans, |Γ| = 1.', cardX.x + 18, cardX.y + 114, { size: 11.2, family: 'body', color: 'rgba(210,226,246,0.62)' });
  // canlı okuma
  const rows = [['r', fmt(pr, 2)], ['x', `${px >= 0 ? '+' : '−'}${fmt(Math.abs(px), 2)}`], ['|Γ|', fmt(gm, 3)], ['∠Γ', `${fmt((Math.atan2(g.im, g.re) * 180) / Math.PI, 1)}°`], ['VSWR', fmt(vswr, 2)]];
  rows.forEach(([k, v], i) => {
    const bx = R.x + 24 + (i % 3) * 160, by = R.y + 368 + Math.floor(i / 3) * 70;
    panel(ctx, bx, by, 150, 60, { fill: 'rgba(255,255,255,0.035)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
    text(ctx, k, bx + 12, by + 21, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.55)' });
    text(ctx, v, bx + 12, by + 46, { size: 17, family: 'mono', weight: 600, color: i < 2 ? st.col : '#f6f9fe' });
  });
  void u;
}

// ===========================================================================
// SAHNE 3 — Normalize Empedans ve Chart Okuma
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Normalize Empedans ve Chart Okuma', 'Önce 50 Ω’a böl: 100 + j50 Ω → z = 2 + j1. r = 2 çemberi ile x = +1 yayı kesişir.');
  const zlRe = 100, zlIm = 50;
  const zr = zlRe / 50, zx = zlIm / 50;
  const g = gammaOfZ(zr, zx);
  const gm = Math.hypot(g.re, g.im);
  const ang = (Math.atan2(g.im, g.re) * 180) / Math.PI;
  const vswr = vswrOfGamma(g.re, g.im);
  const rl = returnLossDb(gm);
  // Sol chart panel
  const P = { x: 80, y: 212, w: 840, h: 520 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'SMITH CHART  ·  Z₀ = 50 Ω', P.x + 24, P.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.1 });
  text(ctx, 'z = 2 + j1   (100 + j50 Ω)', P.x + P.w - 24, P.y + 32, { size: 13, family: 'mono', weight: 600, color: b, align: 'right' });
  const cx = P.x + 420, cy = P.y + 260, rad = 225;
  drawSmithGrid(ctx, cx, cy, rad, { accent: a, accent2: b, rVals: [0.5, 1, 2, 5], xVals: [0.5, 1, 2], labels: true, rLabelSize: 10.5, highlightR: 2, highlightX: 1 });
  smithPoint(ctx, cx, cy, rad, zr, zx, { color: b, label: 'z = 2 + j1', labelOff: [16, -18], radius: 6.5, pulse: mod(t * 0.8, 1) });
  // Γ vektörü
  const px = cx + g.re * rad, py = cy - g.im * rad;
  line(ctx, cx, cy, px, py, { color: withAlpha('#fbbf24', 0.9), lw: 2.4 });
  arrow(ctx, lerp(cx, px, 0.15), lerp(cy, py, 0.15), px, py, { color: 'rgba(251,191,36,0.01)', lw: 1 });
  tag(ctx, (cx + px) / 2 + 12, (cy + py) / 2 + 26, '|Γ| = 0,447', { color: '#1b1303', bg: '#fbbf24', size: 10.8, weight: 700, upper: false, padX: 8, padY: 4 });
  // VSWR dairesi
  circle(ctx, cx, cy, gm * rad, { stroke: 'rgba(251,191,36,0.45)', lw: 1.4, dash: [5, 5] });
  text(ctx, '|Γ| dairesi (VSWR 2,62)', cx, cy + rad + 42, { size: 10.8, family: 'mono', color: 'rgba(251,191,36,0.8)', align: 'center' });
  // vurgu: r=2 ve x=1 noktasına giden akış noktaları
  flowDots(ctx, (s) => { const q = gammaOfZ(lerp(0.3, 2, s), 0); return [cx + q.re * rad, cy - q.im * rad]; }, t, { count: 3, speed: 0.3, size: 3, color: a, alpha: 0.7 * ep(u, 0.1, 0.3), tail: 1 });
  flowDots(ctx, (s) => { const q = gammaOfZ(2, lerp(0, 1, s)); return [cx + q.re * rad, cy - q.im * rad]; }, t, { count: 3, speed: 0.4, size: 3, color: b, alpha: 0.7 * ep(u, 0.2, 0.4), tail: 1 });

  // Sağ: adım adım hesap
  const R = { x: 940, y: 212, w: 580, h: 520 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'OKUMA ADIMLARI', R.x + 24, R.y + 32, { size: 11.2, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const steps = [
    ['01 · NORMALİZE ET', 'z = Z / Z₀ = (100 + j50) / 50 = 2 + j1', a, 0.08],
    ['02 · GAMMA DÖNÜŞÜMÜ', 'Γ = (z−1)/(z+1) = (1+j)/(3+j) = 0,4 + j0,2', b, 0.2],
    ['03 · KUTUPSAL BİÇİM', '|Γ| = √(0,16+0,04) = 0,447   ·   ∠Γ = 26,6°', '#fbbf24', 0.32],
    ['04 · UYUM ÖLÇÜTLERİ', 'VSWR = 2,62   ·   RL = −20log|Γ| = 7,0 dB', '#34d399', 0.44],
    ['05 · CHART’TA BUL', 'r = 2 çemberi ∩ x = +1 yayı → nokta (0,4; 0,2)', '#f472b6', 0.56],
  ];
  steps.forEach(([ti, eq, col, at], i) => {
    const al = ep(u, at, at + 0.1);
    const y = R.y + 56 + i * 84;
    ctx.save(); ctx.globalAlpha *= 0.3 + 0.7 * al;
    panel(ctx, R.x + 24, y, R.w - 48, 72, { fill: D.mix('#08101d', col, 0.05 * al), stroke: withAlpha(col, 0.16 + 0.25 * al), r: 13 });
    roundRect(ctx, R.x + 36, y + 14, 4, 44, 2); ctx.fillStyle = col; ctx.fill();
    text(ctx, ti, R.x + 52, y + 25, { size: 10.2, family: 'mono', weight: 700, color: col, ls: 0.7 });
    text(ctx, eq, R.x + 52, y + 52, { size: 13.2, family: 'mono', weight: 500, color: '#f4f8fd', maxWidth: R.w - 100 });
    ctx.restore();
  });
  // alt özet
  text(ctx, `Özet: 100 + j50 Ω → z = 2 + j1 → |Γ| = ${fmt(gm, 3)} → VSWR = ${fmt(vswr, 2)} → RL = ${fmt(rl, 1)} dB`, R.x + 24, R.y + R.h - 22, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.62)' });
  void zlRe;
}

// ===========================================================================
// SAHNE 4 — Admitans ve Birleşik Chart
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Admitans ve Birleşik Chart', 'Y = 1/Z = G + jB. Paralel elemanlar sabit g çemberinde hareket eder; chart 180° çevrilmiş gibi davranır.');
  const Cmax = 4e-12;
  const cval = Cmax * (0.5 - 0.5 * Math.cos(t * 0.5)); // 0..4 pF
  const w = TAU * 1e9;
  const B = w * cval; // S
  const bNorm = B * 50;
  const y = { re: 1, im: bNorm };
  const gY = yGamma(1, bNorm);
  // z = 1/y = (1 - jb)/(1+b²)
  const zr = 1 / (1 + bNorm * bNorm), zi = -bNorm / (1 + bNorm * bNorm);
  const gZ = gammaOfZ(zr, zi);
  const gm = Math.hypot(gZ.re, gZ.im);
  const vswr = vswrOfGamma(gZ.re, gZ.im);

  // Sol Z chart panel
  const PZ = { x: 80, y: 212, w: 470, h: 404 };
  panel(ctx, PZ.x, PZ.y, PZ.w, PZ.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'EMPEDANS CHART’I (z)', PZ.x + 20, PZ.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.05 });
  const czx = PZ.x + 250, czy = PZ.y + 212, rz = 150;
  drawSmithGrid(ctx, czx, czy, rz, { accent: a, accent2: b, rVals: [0.5, 1, 2], xVals: [0.5, 1, 2], labels: false, highlightR: 1, showMatch: true, rLabelSize: 9 });
  smithPoint(ctx, czx, czy, rz, 1, 0, { color: '#f6f9ff', radius: 4, label: '50 Ω', labelOff: [8, 16] });
  smithPoint(ctx, czx, czy, rz, Math.max(0.01, zr), zi, { color: b, label: 'z = 1/y', labelOff: [10, -14], radius: 5.5, pulse: mod(t * 0.8, 1) });
  text(ctx, `z = ${fmt(zr, 2)} ${zi >= 0 ? '+' : '−'} j${fmt(Math.abs(zi), 2)}`, czx, PZ.y + PZ.h - 22, { size: 12.5, family: 'mono', weight: 600, color: b, align: 'center' });

  // Orta ok
  const midX = 570, midY = 404;
  arrow(ctx, midX + 2, midY, midX + 48, midY, { color: '#fbbf24', lw: 2.4, head: 8, double: true });
  tag(ctx, midX + 25, midY - 30, 'Y = 1/Z', { color: '#1b1303', bg: '#fbbf24', size: 10.5, weight: 700, align: 'center', upper: false, padX: 7, padY: 4 });

  // Sağ Y chart panel
  const PY = { x: 628, y: 212, w: 470, h: 404 };
  panel(ctx, PY.x, PY.y, PY.w, PY.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'ADMİTANS CHART’I (y)', PY.x + 20, PY.y + 30, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.05 });
  const cyx = PY.x + 250, cyy = PY.y + 212, ry = 150;
  drawAdmittanceGrid(ctx, cyx, cyy, ry, { accent: '#fbbf24', accent2: b, gVals: [0.5, 1, 2], bVals: [0.5, 1, 2], labels: true, highlightG: 1, labelSize: 9.5 });
  const ypx = cyx + gY.re * ry, ypy = cyy - gY.im * ry;
  // g=1 yayı boyunca hareket oku
  flowDots(ctx, (s) => { const q = yGamma(1, lerp(0, bNorm, s)); return [cyx + q.re * ry, cyy - q.im * ry]; }, t, { count: 4, speed: 0.45, size: 3, color: b, alpha: 0.75, tail: 2 });
  glowDot(ctx, ypx, ypy, 5.8, b, 14, 1);
  tag(ctx, ypx - 6, ypy - 22, `y = 1 + j${fmt(bNorm, 2)}`, { color: '#07101a', bg: b, size: 10.6, weight: 700, upper: false, padX: 8, padY: 4, align: 'center' });
  text(ctx, `y = 1 + j${fmt(bNorm, 2)}`, cyx, PY.y + PY.h - 22, { size: 12.5, family: 'mono', weight: 600, color: b, align: 'center' });

  // Alt açıklama kartları
  const cards = [
    ['SERİ ELEMAN', 'Sabit r çemberi boyunca hareket', a],
    ['PARALEL ELEMAN', 'Sabit g çemberi boyunca hareket', '#fbbf24'],
    ['PARALEL KONDANSATÖR', 'B = +ωC · noktayı sabit g çemberinde saat yönünde kaydırır', b],
  ];
  cards.forEach(([ti, sub, col], i) => {
    const x = 80 + i * 346, y = 636, w = 330, h = 96;
    panel(ctx, x, y, w, h, { fill: D.mix('#08101d', col, 0.06), stroke: withAlpha(col, 0.22), r: 15 });
    text(ctx, ti, x + 16, y + 30, { size: 11, family: 'mono', weight: 700, color: col, ls: 0.6 });
    text(ctx, sub, x + 16, y + 60, { size: 12.3, family: 'body', weight: 500, color: 'rgba(212,226,246,0.74)' });
  });

  // Sağ panel: canlı değerler
  const R = { x: 1120, y: 212, w: 400, h: 520 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'PARALEL C EKLEME  ·  f = 1 GHz', R.x + 22, R.y + 32, { size: 11, family: 'mono', weight: 600, color: '#fbbf24', ls: 1.0 });
  // C göstergesi
  text(ctx, 'C', R.x + 22, R.y + 76, { size: 13, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.6)' });
  text(ctx, `${fmt(cval * 1e12, 2)} pF`, R.x + R.w - 22, R.y + 76, { size: 24, family: 'display', weight: 600, color: '#f7fafe', align: 'right' });
  roundRect(ctx, R.x + 22, R.y + 92, R.w - 44, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  roundRect(ctx, R.x + 22, R.y + 92, Math.max(3, (cval / Cmax) * (R.w - 44)), 8, 4); ctx.fillStyle = b; ctx.fill();
  const rows = [
    ['B = ωC', `${fmt(B * 1000, 2)} mS`],
    ['b = B · Z₀', `+j${fmt(bNorm, 3)}`],
    ['y = 1 + jb', `1 + j${fmt(bNorm, 3)}`],
    ['Z = 50 / y', `${fmt(50 * zr, 1)} ${zi >= 0 ? '+' : '−'} j${fmt(Math.abs(50 * zi), 1)} Ω`],
    ['|Γ|', fmt(gm, 3)],
    ['VSWR', fmt(vswr, 2)],
  ];
  rows.forEach(([k, v], i) => {
    const yy = R.y + 142 + i * 58;
    text(ctx, k, R.x + 22, yy, { size: 11.2, family: 'mono', color: 'rgba(206,222,244,0.58)' });
    text(ctx, v, R.x + R.w - 22, yy, { size: 15.5, family: 'mono', weight: 600, color: i < 4 ? b : a, align: 'right' });
    line(ctx, R.x + 22, yy + 15, R.x + R.w - 22, yy + 15, { color: 'rgba(255,255,255,0.07)', lw: 1 });
  });
  D.paragraph(ctx, '2 pF’de b = +0,628 olur: nokta sabit g = 1 çemberinde saat yönünde aşağı kayar; empedans noktası da buna karşılık gelir.', R.x + 22, R.y + 494, R.w - 44, { size: 10.4, weight: 500, color: 'rgba(206,222,244,0.58)', lh: 1.4, maxLines: 2 });
  void u;
}

// ===========================================================================
// SAHNE 5 — Chart Üzerinde Hareket: Hat, Stub ve Elemanlar
// ===========================================================================
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Chart Üzerinde Hareket: Hat, Stub ve Elemanlar', 'Jeneratöre doğru hareket saat yönünde 2βl döndürür; seri eleman sabit r çemberinde, paralel eleman sabit g çemberinde kaydırır.');
  // Yük zL = 0.5 + j0.5 (25+j25 Ω)
  const zL = { re: 0.5, im: 0.5 };
  const gL = gammaOfZ(zL.re, zL.im);
  const gm = Math.hypot(gL.re, gL.im);
  const angL = Math.atan2(gL.im, gL.re); // 116.565°
  const angA = Math.atan2(0.4, 0.2); // 63.435° (z=1+j1)
  // zaman çizelgesi: 0..0.5 hat boyunca, 0.5..0.8 seri C, 0.8..1 bekleme
  const ph = mod(t * 0.16, 1);
  let cr, cxr, onLine = 0;
  if (ph < 0.5) {
    const e = ease.inOutCubic(ph / 0.5);
    const ang = lerp(angL, angA, e);
    cr = 1 + gm * Math.cos(ang); cxr = gm * Math.sin(ang);
    onLine = e;
  } else if (ph < 0.82) {
    const e = ease.inOutCubic((ph - 0.5) / 0.32);
    cr = 1; cxr = lerp(1, 0, e);
    onLine = 1;
  } else {
    cr = 1; cxr = 0; onLine = 1;
  }
  const gCur = gammaOfZ(cr, cxr);
  const matchPulse = ph >= 0.82 ? (ph - 0.82) / 0.18 : 0;

  // Sol chart panel
  const P = { x: 80, y: 212, w: 900, h: 520 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'UYUMLAMA YOLCULUĞU  ·  25 + j25 Ω → 50 Ω', P.x + 24, P.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.05 });
  text(ctx, `l = ${fmt((onLine * 0.07379), 4)} λ`, P.x + P.w - 24, P.y + 32, { size: 12.5, family: 'mono', weight: 600, color: '#fbbf24', align: 'right' });
  const cx = P.x + 420, cy = P.y + 264, rad = 224;
  drawSmithGrid(ctx, cx, cy, rad, { accent: a, accent2: b, rVals: [0.5, 1, 2], xVals: [0.5, 1, 2], labels: true, rLabelSize: 10, highlightR: 1 });
  // |Γ| dairesi
  circle(ctx, cx, cy, gm * rad, { stroke: 'rgba(251,191,36,0.5)', lw: 1.5, dash: [5, 5] });
  // tüm yol (soluk) + gidilen yol (parlak)
  const pathPts = [];
  // yay: sabit |Γ|, angL → angA
  for (let k = 0; k <= 40; k++) {
    const ang = lerp(angL, angA, k / 40);
    const gg = { re: gm * Math.cos(ang), im: gm * Math.sin(ang) };
    pathPts.push([cx + gg.re * rad, cy - gg.im * rad]);
  }
  // r=1: x 1 → 0
  for (let k = 1; k <= 30; k++) {
    const gg = gammaOfZ(1, lerp(1, 0, k / 30));
    pathPts.push([cx + gg.re * rad, cy - gg.im * rad]);
  }
  ctx.beginPath(); pathPts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
  ctx.strokeStyle = withAlpha('#fbbf24', 0.25); ctx.lineWidth = 2.4; ctx.setLineDash([4, 5]); ctx.stroke(); ctx.setLineDash([]);
  // ilerleme noktası
  let idx;
  if (ph < 0.5) idx = Math.round(ease.inOutCubic(ph / 0.5) * 40);
  else if (ph < 0.82) idx = 40 + Math.round(ease.inOutCubic((ph - 0.5) / 0.32) * 30);
  else idx = 70;
  ctx.beginPath(); for (let i = 0; i <= idx; i++) { const [px, py] = pathPts[i]; if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
  ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 3.2; ctx.shadowColor = '#fbbf24'; ctx.shadowBlur = 12; ctx.stroke(); ctx.shadowBlur = 0;
  // özel noktalar
  smithPoint(ctx, cx, cy, rad, 0.5, 0.5, { color: '#fb7185', label: 'ZL = 25+j25 Ω', labelOff: [14, 8], radius: 5 });
  smithPoint(ctx, cx, cy, rad, 1, 1, { color: '#7dd3fc', label: 'z = 1 + j1', labelOff: [14, -18], radius: 4.5 });
  // şimdiki nokta
  const px = cx + gCur.re * rad, py = cy - gCur.im * rad;
  glowDot(ctx, px, py, 6.2, '#fbbf24', 16, 1);
  circle(ctx, px, py, 13 + matchPulse * 12, { stroke: withAlpha('#34d399', 0.7 * (1 - matchPulse)), lw: 2 });
  // yön oku (jeneratöre doğru)
  const ar = gm * rad * 0.72;
  const aStart = -0.6, aEnd = 0.15;
  ctx.beginPath(); ctx.arc(cx, cy, ar, aStart, aEnd); ctx.strokeStyle = 'rgba(251,191,36,0.55)'; ctx.lineWidth = 2; ctx.stroke();
  const hx = cx + Math.cos(aEnd) * ar, hy = cy + Math.sin(aEnd) * ar;
  arrow(ctx, hx - Math.cos(aEnd - 0.3) * 12, hy - Math.sin(aEnd - 0.3) * 12, hx, hy, { color: '#fbbf24', lw: 2, head: 8 });
  tag(ctx, P.x + 24, P.y + P.h - 34, 'jeneratöre doğru = saat yönü · 2βl dönme', { color: '#1b1303', bg: '#fbbf24', size: 10.6, weight: 700, upper: false, padX: 9, padY: 4.5 });
  // λ/2 notu
  text(ctx, 'λ/2 = tam tur', cx, cy + rad + 42, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.6)', align: 'center' });

  // Sağ panel
  const R = { x: 1000, y: 212, w: 520, h: 520 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'KURALLAR', R.x + 24, R.y + 32, { size: 11.2, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const rules = [
    ['HAT BOYUNCA', 'Jeneratöre doğru: saat yönü, açı 2βl. Yüke doğru: saat yönünün tersi.', a],
    ['SERİ ELEMAN', 'Sabit r çemberi boyunca: +jX yukarı, −jX aşağı.', '#7dd3fc'],
    ['PARALEL ELEMAN', 'Sabit g çemberi boyunca: +jB (kapasitif) saat yönünde aşağı, −jB yukarı.', b],
  ];
  rules.forEach(([ti, sub, col], i) => {
    const yy = R.y + 52 + i * 86;
    panel(ctx, R.x + 24, yy, R.w - 48, 74, { fill: D.mix('#08101d', col, 0.055), stroke: withAlpha(col, 0.22), r: 13 });
    text(ctx, ti, R.x + 40, yy + 25, { size: 10.5, family: 'mono', weight: 700, color: col, ls: 0.7 });
    D.paragraph(ctx, sub, R.x + 40, yy + 47, R.w - 84, { size: 11.4, weight: 500, color: 'rgba(214,228,247,0.76)', lh: 1.4, maxLines: 2 });
  });
  // örnek adımlar
  const sy = R.y + 318;
  panel(ctx, R.x + 24, sy, R.w - 48, 176, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  text(ctx, 'ÖRNEK: 25 + j25 Ω → 50 Ω', R.x + 40, sy + 28, { size: 10.8, family: 'mono', weight: 700, color: '#fbbf24', ls: 0.6 });
  const ex = [
    ['1 · Hat', 'saat yönünde 53,1° → l = 0,0738 λ'],
    ['2 · z = 1 + j1', 'r = 1 çemberine oturur'],
    ['3 · Seri C', 'Xc = −50 Ω → C = 3,18 pF @ 1 GHz'],
    ['4 · Merkez', 'VSWR 2,62 → 1 · RL 7,0 dB → ∞'],
  ];
  ex.forEach(([k, v], i) => {
    text(ctx, k, R.x + 40, sy + 62 + i * 28, { size: 11.2, family: 'mono', weight: 600, color: '#f3f8fd' });
    text(ctx, v, R.x + 150, sy + 62 + i * 28, { size: 10.8, family: 'mono', color: 'rgba(208,224,246,0.76)' });
  });
  void u; void cr; void cxr; void gL;
}

export function renderCh02(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else if (E.sceneIndex === 3) scene4(E);
  else scene5(E);
}
