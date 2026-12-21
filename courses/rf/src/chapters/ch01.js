// Bölüm 01 — İletim Hatları (5 sahne)
import * as D from '../engine/draw.js';
import {
  TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, tag, arrow, glowDot,
  flowDots, block, photoWithCredit, fmt, hudCorners, drawSmithGrid, smithPoint, gammaOfZ,
  smithPath,
} from './rf-common.js';
import {
  C0, zinLossless, gammaOfZ as gammaZ, gammaLoad, gammaAtLength, vswrOfGamma, returnLossDb, mismatchLossDb,
  skinDepthCopper, coaxAttenDbPerM, cMul, cDiv, cAdd,
} from '../data/rf-math.js';

const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// ===========================================================================
// SAHNE 1 — Dağılmış Parametreler ve Telegrafçı Denklemleri
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Dağılmış Parametreler ve Telegrafçı Denklemleri', 'Hat uzunluğu λ/10’u aşınca her metre kendi R, L, G, C’sine sahip dağılmış bir devre olur.');
  // Sol panel: merdiven devre
  const P = { x: 80, y: 212, w: 840, h: 348 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'DAĞILMIŞ HAT MODELİ  ·  HER METRE', P.x + 24, P.y + 32, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.2 });
  text(ctx, 'V(z) ve I(z) artık konumun fonksiyonu', P.x + P.w - 24, P.y + 32, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });

  // Gerilim dalgası (üstte)
  const wy = P.y + 108;
  for (let i = 0; i <= 220; i++) {
    const uu = i / 220;
    const px = P.x + 60 + uu * (P.w - 120);
    const env = 0.65 + 0.35 * Math.sin(TAU * 1.2 * uu + t * 0.8);
    const py = wy + 30 * env * Math.sin(TAU * 3.2 * uu - t * 3.4);
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = a; ctx.lineWidth = 2.4; ctx.shadowColor = a; ctx.shadowBlur = 12; ctx.stroke(); ctx.shadowBlur = 0;
  text(ctx, 'V(z)', P.x + 26, wy - 44, { size: 12, family: 'mono', weight: 600, color: a });
  // Akım dalgası (altta, 90° geride)
  ctx.beginPath();
  for (let i = 0; i <= 220; i++) {
    const uu = i / 220;
    const px = P.x + 60 + uu * (P.w - 120);
    const env = 0.65 + 0.35 * Math.sin(TAU * 1.2 * uu + t * 0.8);
    const py = P.y + P.h - 70 + 22 * env * Math.sin(TAU * 3.2 * uu - t * 3.4 + 1.3);
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = withAlpha(b, 0.75); ctx.lineWidth = 2; ctx.stroke();
  text(ctx, 'I(z)', P.x + 26, P.y + P.h - 56, { size: 12, family: 'mono', weight: 600, color: b });

  // Merdiven
  const ly = P.y + 206, x0 = P.x + 70, x1 = P.x + P.w - 70;
  const n = 5, seg = (x1 - x0) / n;
  const active = Math.floor(mod(t * 0.22, n));
  // ana iletken
  line(ctx, x0 - 26, ly, x1 + 26, ly, { color: 'rgba(226,238,254,0.55)', lw: 3 });
  // toprak
  line(ctx, x0 - 10, ly + 66, x1 + 10, ly + 66, { color: 'rgba(226,238,254,0.3)', lw: 2 });
  for (let i = 0; i < n; i++) {
    const sx = x0 + i * seg;
    const isA = i === active;
    const col = isA ? a : 'rgba(226,238,254,0.72)';
    // seri R (dikdörtgen) + L (bobin)
    const rx = sx + 16, rw = 30;
    ctx.save(); if (isA) { ctx.shadowColor = a; ctx.shadowBlur = 14; }
    roundRect(ctx, rx, ly - 9, rw, 18, 4); ctx.fillStyle = 'rgba(10,18,32,0.9)'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.stroke();
    text(ctx, 'R', rx + rw / 2, ly + 1, { size: 10.5, family: 'mono', weight: 700, color: col, align: 'center', baseline: 'middle' });
    ctx.restore();
    // bobin
    const lx = sx + 58;
    ctx.beginPath();
    for (let k = 0; k <= 4; k++) {
      const cx = lx + k * 9;
      ctx.arc(cx + 4.5, ly, 4.5, Math.PI, 0, false);
    }
    ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.stroke();
    text(ctx, 'L', lx + 20, ly - 16, { size: 10.5, family: 'mono', weight: 700, color: col, align: 'center' });
    // paralel G (dikdörtgen) ve C (kondansatör)
    const px = sx + seg * 0.55;
    line(ctx, px - 22, ly, px - 22, ly + 66, { color: withAlpha('#9db4d6', 0.5), lw: 1.4 });
    line(ctx, px, ly, px, ly + 66, { color: withAlpha('#9db4d6', 0.5), lw: 1.4 });
    // G
    roundRect(ctx, px - 34, ly + 18, 24, 20, 4); ctx.fillStyle = 'rgba(10,18,32,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.85); ctx.lineWidth = 1.5; ctx.stroke();
    text(ctx, 'G', px - 22, ly + 29, { size: 9.8, family: 'mono', weight: 700, color: col, align: 'center', baseline: 'middle' });
    line(ctx, px - 22, ly + 38, px - 22, ly + 66, { color: withAlpha('#9db4d6', 0.5), lw: 1.4 });
    // C
    line(ctx, px, ly + 34, px + 18, ly + 34, { color: withAlpha(col, 0.85), lw: 1.5 });
    line(ctx, px + 18, ly + 26, px + 18, ly + 46, { color: col, lw: 2 });
    line(ctx, px + 26, ly + 26, px + 26, ly + 46, { color: col, lw: 2 });
    line(ctx, px + 26, ly + 34, px + 34, ly + 34, { color: withAlpha('#9db4d6', 0.5), lw: 1.4 });
    line(ctx, px + 34, ly + 34, px + 34, ly + 66, { color: withAlpha('#9db4d6', 0.5), lw: 1.4 });
    text(ctx, 'C', px + 40, ly + 22, { size: 10.5, family: 'mono', weight: 700, color: col });
    if (i > 0) line(ctx, sx, ly, sx, ly, { color: 'transparent', lw: 1 });
    // bölme çizgisi
    if (i > 0) line(ctx, sx, ly - 20, sx, ly + 78, { color: 'rgba(255,255,255,0.08)', lw: 1, dash: [3, 5] });
  }
  // Akan enerji noktaları
  flowDots(ctx, (s) => [lerp(x0 - 10, x1 + 17, s), ly], t, { count: 4, speed: 0.24, size: 3.6, color: a, alpha: 0.9, tail: 2 });
  tag(ctx, x0, P.y + P.h - 30, 'l < λ/10 → toplu devre   ·   l ≥ λ/10 → dağılmış model', { color: 'rgba(226,238,252,0.78)', bg: 'rgba(255,255,255,0.05)', border: 'rgba(255,255,255,0.12)', size: 10.6, upper: false, padX: 10, padY: 5 });

  // Sağ üst: formüller
  const F = { x: 940, y: 212, w: 580, h: 200 };
  panel(ctx, F.x, F.y, F.w, F.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(b, 0.2), r: 20 });
  text(ctx, 'TELEGRAFÇI DENKLEMLERİ', F.x + 22, F.y + 31, { size: 11.2, family: 'mono', weight: 600, color: b, ls: 1.2 });
  text(ctx, 'Z₀ = √( (R + jωL) / (G + jωC) )', F.x + 22, F.y + 72, { size: 22, family: 'mono', weight: 600, color: '#f6f9fe' });
  text(ctx, 'kayıpsız:  Z₀ = √(L/C)   ·   v = 1/√(LC)   ·   γ = α + jβ', F.x + 22, F.y + 108, { size: 13.5, family: 'mono', color: 'rgba(214,228,247,0.8)' });
  text(ctx, 'L′ = 250 nH/m, C′ = 100 pF/m → Z₀ = 50 Ω, v = 2×10⁸ m/s', F.x + 22, F.y + 142, { size: 12.8, family: 'mono', color: withAlpha(a, 0.9) });
  // Frekans taraması
  const cyc = mod(t * 0.07, 1);
  const f = Math.pow(10, lerp(Math.log10(10e6), Math.log10(500e6), cyc));
  const lamG = (2e8) / f;
  text(ctx, `f = ${f >= 1e9 ? fmt(f / 1e9, 2) + ' GHz' : fmt(f / 1e6, 0) + ' MHz'}  →  λg = v/f = ${lamG >= 1 ? fmt(lamG, 2) + ' m' : fmt(lamG * 100, 1) + ' cm'}`, F.x + 22, F.y + 177, { size: 13.5, family: 'mono', weight: 600, color: '#f7fafe' });

  // Sağ alt: foto + canlı kutular
  photoWithCredit(ctx, 'img/history/coax.webp', 940, 428, 280, 226, 'Wikimedia Commons · CC BY-SA 3.0', {
    accent: a, t, alignY: 0.5, kenBurns: 0.04, badge: 'RG-59 KOAKSİYEL', caption: 'İç iletken · dielektrik · örgü · kılıf',
  });
  const R = { x: 1236, y: 428, w: 284, h: 226 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'CANLI HAT OKUMALARI', R.x + 18, R.y + 29, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const rows = [
    ['Z₀', '50,00 Ω'],
    ['Faz hızı v', '2,00×10⁸ m/s'],
    ['Hız faktörü', '0,67'],
    ['β = ω/v', `${fmt((TAU * f) / 2e8, (TAU * f) / 2e8 < 10 ? 2 : 1)} rad/m`],
  ];
  rows.forEach(([k, v], i) => {
    const yy = R.y + 66 + i * 37;
    text(ctx, k, R.x + 18, yy, { size: 11.5, family: 'mono', color: 'rgba(206,222,244,0.58)' });
    text(ctx, v, R.x + R.w - 18, yy, { size: 14, family: 'mono', weight: 600, color: i === 0 ? a : '#f5f9fe', align: 'right' });
    line(ctx, R.x + 18, yy + 13, R.x + R.w - 18, yy + 13, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });
  // Alt not
  const N = { x: 80, y: 584, w: 840, h: 140 };
  panel(ctx, N.x, N.y, N.w, N.h, { fill: 'rgba(7,13,24,0.66)', stroke: withAlpha(a, 0.14), r: 18 });
  text(ctx, 'NEDEN DAĞILMIŞ?', N.x + 22, N.y + 32, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  D.paragraph(ctx, 'Dalga hattın bir ucundan diğerine giderken faz kazanır. Toplu devrede aynı andaki gerilim varsayılırken, l ≥ λ/10 olduğunda hat üzerindeki her noktanın gerilimi ve akımı farklıdır. Empedans, kayıp ve gecikme hattın uzunluğuna dağılır.', N.x + 22, N.y + 62, N.w - 44, { size: 13.4, weight: 500, color: 'rgba(216,230,247,0.78)', lh: 1.56, maxLines: 3 });
  void u;
}

// ===========================================================================
// SAHNE 2 — Yansıma Katsayısı ve Empedans
// ===========================================================================
const LOADS = [
  { re: 50, im: 0, l: '50 Ω uyumlu' },
  { re: 100, im: 0, l: '100 Ω' },
  { re: 25, im: 0, l: '25 Ω' },
  { re: 0.001, im: 0, l: 'kısa devre' },
  { re: 400, im: 0, l: 'açığa yakın' },
  { re: 50, im: 50, l: '50 + j50 Ω' },
];

function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Yansıma Katsayısı ve Empedans', 'Yük uyumsuzsa enerjinin bir kısmı geri yansır: Γ = (ZL − Z₀) / (ZL + Z₀).');
  // Yük döngüsü
  const per = 3.4;
  const idx = Math.floor(t / per) % LOADS.length;
  const idx2 = (idx + 1) % LOADS.length;
  const blend = ease.inOutCubic(clamp((t % per - (per - 0.7)) / 0.7, 0, 1));
  const zl = { re: lerp(LOADS[idx].re, LOADS[idx2].re, blend), im: lerp(LOADS[idx].im, LOADS[idx2].im, blend) };
  const loadLabel = blend < 0.5 ? LOADS[idx].l : LOADS[idx2].l;
  const gL = gammaLoad(zl.re, zl.im, 50);
  const gAbs = Math.hypot(gL.re, gL.im);
  const gAng = (Math.atan2(gL.im, gL.re) * 180) / Math.PI;
  const vswr = vswrOfGamma(gL.re, gL.im);

  // Sol: hat + yük
  const P = { x: 80, y: 212, w: 840, h: 286 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'Z₀ = 50 Ω KAYIPSIZ HAT', P.x + 24, P.y + 32, { size: 11.4, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const ly = P.y + 118, lx0 = P.x + 70, lx1 = P.x + P.w - 190;
  line(ctx, lx0, ly, lx1, ly, { color: 'rgba(226,238,254,0.6)', lw: 3 });
  line(ctx, lx0, ly + 36, lx1, ly + 36, { color: 'rgba(226,238,254,0.28)', lw: 2 });
  // kaynak
  roundRect(ctx, lx0 - 44, ly - 12, 54, 60, 10); ctx.fillStyle = 'rgba(10,18,32,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.6); ctx.lineWidth = 1.8; ctx.stroke();
  text(ctx, 'V₀', lx0 - 17, ly + 26, { size: 12, family: 'mono', weight: 600, color: a, align: 'center' });
  // yük kutusu
  roundRect(ctx, lx1 + 6, ly - 26, 130, 88, 12); ctx.fillStyle = D.mix('#0a1322', b, 0.12); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.65); ctx.lineWidth = 2; ctx.stroke();
  text(ctx, 'Z_L', lx1 + 71, ly + 2, { size: 12, family: 'mono', weight: 600, color: b, align: 'center' });
  text(ctx, loadLabel, lx1 + 71, ly + 26, { size: 15, family: 'display', weight: 600, color: '#f7fafe', align: 'center' });
  // İlerleyen ve yansıyan darbeler
  const period = 2.6;
  for (let k = 0; k < 2; k++) {
    const s = mod(t / period + k * 0.5, 1);
    if (s < 0.5) {
      const uu = s / 0.5;
      const px = lerp(lx0 + 20, lx1 - 4, uu);
      D.glowDot(ctx, px, ly, 6, a, 16, Math.min(1, Math.sin(Math.PI * uu) * 2.2));
      tag(ctx, px, ly - 36, 'ileri', { color: '#07101a', bg: a, size: 10, weight: 700, padX: 6, padY: 3, align: 'center', alpha: Math.min(1, Math.sin(Math.PI * uu) * 2) });
    } else {
      const uu = (s - 0.5) / 0.5;
      const px = lerp(lx1 - 4, lx0 + 20, uu);
      D.glowDot(ctx, px, ly + 36, 3 + 3 * gAbs, '#fb7185', 14, Math.min(1, Math.sin(Math.PI * uu) * 2.2) * (0.25 + 0.75 * gAbs));
      if (gAbs > 0.08) tag(ctx, px, ly + 72, `yansıyan · |Γ|=${fmt(gAbs, 2)}`, { color: '#3b0a10', bg: '#fb7185', size: 10, weight: 700, padX: 6, padY: 3, align: 'center', alpha: Math.min(1, Math.sin(Math.PI * uu) * 2) });
    }
  }
  // z ekseni etiketleri
  text(ctx, 'jeneratör', lx0 + 10, ly + 94, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  text(ctx, 'yük (z = 0)', lx1 + 70, ly + 94, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  // dalga formu görseli
  const wy = P.y + 232;
  for (let i = 0; i <= 200; i++) {
    const uu = i / 200, px = lx0 + 20 + uu * (lx1 - lx0 - 24);
    const py = wy + 18 * Math.sin(TAU * 4 * uu - t * 4.2) + 9 * gAbs * Math.sin(TAU * 4 * uu + t * 4.2 + Math.atan2(gL.im, gL.re));
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = withAlpha(b, 0.8); ctx.lineWidth = 2; ctx.stroke();
  text(ctx, 'V(z,t) = V⁺·exp(−jβz) + Γ·V⁺·exp(+jβz)', lx0 + 20, P.y + P.h - 20, { size: 12, family: 'mono', color: 'rgba(214,228,247,0.7)' });

  // Sağ panel: Γ düzlemi + okumalar
  const R = { x: 960, y: 212, w: 560, h: 508 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.2), r: 20 });
  text(ctx, 'YANSIMA DÜZLEMİ (Γ)  ·  |Γ| ≤ 1', R.x + 22, R.y + 31, { size: 11.2, family: 'mono', weight: 600, color: b, ls: 1.2 });
  text(ctx, 'Γ = (ZL − Z₀)/(ZL + Z₀)', R.x + R.w - 22, R.y + 31, { size: 12.5, family: 'mono', color: 'rgba(214,228,247,0.8)', align: 'right' });
  const cx = R.x + R.w / 2, cy = R.y + 210, rad = 132;
  // birim çember + eksenler + ızgara
  circle(ctx, cx, cy, rad, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(226,238,254,0.4)', lw: 1.6 });
  for (const g of [0.33, 0.66]) circle(ctx, cx, cy, rad * g, { stroke: 'rgba(255,255,255,0.08)', lw: 1 });
  line(ctx, cx - rad - 14, cy, cx + rad + 14, cy, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
  line(ctx, cx, cy - rad - 14, cx, cy + rad + 14, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
  text(ctx, 'Re Γ', cx + rad + 18, cy + 4, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  text(ctx, 'Im Γ', cx + 6, cy - rad - 18, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  circle(ctx, cx + rad, cy, 4, { fill: 'rgba(255,209,102,0.9)' });
  text(ctx, 'açık +1', cx + rad, cy + 20, { size: 10.2, family: 'mono', color: 'rgba(255,209,102,0.85)', align: 'center' });
  circle(ctx, cx - rad, cy, 4, { fill: b });
  text(ctx, 'kısa −1', cx - rad, cy + 20, { size: 10.2, family: 'mono', color: withAlpha(b, 0.9), align: 'center' });
  circle(ctx, cx, cy, 3.4, { fill: '#f6f9ff' });
  text(ctx, 'uyum 0', cx, cy + 18, { size: 10.2, family: 'mono', color: 'rgba(226,238,253,0.7)', align: 'center' });
  // Γ noktası
  const gx = cx + gL.re * rad, gy = cy - gL.im * rad;
  line(ctx, cx, cy, gx, gy, { color: withAlpha(a, 0.7), lw: 1.8 });
  for (let k = 1; k <= 12; k++) {
    const ang = Math.atan2(gL.im, gL.re) - k * 0.09 * (mod(t, 2) < 1 ? 1 : 1);
    const rr = gAbs * rad * (1 - k * 0.035);
    circle(ctx, cx + Math.cos(ang) * rr, cy - Math.sin(ang) * rr, 2.6, { fill: a, alpha: 0.25 * (1 - k / 14) });
  }
  glowDot(ctx, gx, gy, 6.5, a, 18, 1);
  tag(ctx, gx + 12, gy - 14, `Γ = ${fmt(gL.re, 2)} ${gL.im >= 0 ? '+' : '−'} j${fmt(Math.abs(gL.im), 2)}`, { color: '#07101a', bg: a, size: 11, weight: 700, upper: false, padX: 8, padY: 4 });
  // Okumalar
  const ro = [
    ['|Γ|', fmt(gAbs, 3), a],
    ['∠Γ', `${fmt(gAng, 1)}°`, b],
    ['VSWR', fmt(vswr, 2), '#fbbf24'],
    ['Dönüş kaybı', `${fmt(returnLossDb(gAbs), 2)} dB`, '#34d399'],
  ];
  ro.forEach(([k, v, col], i) => {
    const bx = R.x + 22 + i * 130, by = R.y + 386;
    panel(ctx, bx, by, 122, 76, { fill: 'rgba(255,255,255,0.035)', stroke: withAlpha(col, 0.24), r: 12 });
    text(ctx, k, bx + 12, by + 24, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.55)' });
    text(ctx, v, bx + 12, by + 54, { size: 17, family: 'mono', weight: 600, color: col });
  });
  text(ctx, `yansıyan güç oranı |Γ|² = %${fmt(gAbs * gAbs * 100, 1)}   ·   uyumsuzluk kaybı ${fmt(mismatchLossDb(gAbs), 2)} dB`, R.x + 22, R.y + 488, { size: 11, family: 'mono', color: 'rgba(204,222,244,0.6)' });

  // Alt sol: örnek kartları
  const cases = [
    ['50 Ω', 'Γ = 0', 'VSWR 1', '#34d399'],
    ['100 Ω', 'Γ = +1/3', 'VSWR 2', a],
    ['25 Ω', 'Γ = −1/3', 'VSWR 2', a],
    ['kısa devre', 'Γ = −1', 'VSWR ∞', '#fb7185'],
    ['açık devre', 'Γ = +1', 'VSWR ∞', '#fbbf24'],
  ];
  const B = { x: 80, y: 520, w: 840, h: 200 };
  panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(7,13,24,0.66)', stroke: withAlpha(a, 0.14), r: 18 });
  text(ctx, 'ÖRNEK YÜKLER (Z₀ = 50 Ω)', B.x + 22, B.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  cases.forEach(([zlS, gs, vs, col], i) => {
    const bx = B.x + 22 + i * 160, by = B.y + 50;
    const active = loadLabel.startsWith(zlS.split(' ')[0]);
    panel(ctx, bx, by, 150, 116, { fill: active ? D.mix('#0a1424', col, 0.16) : 'rgba(255,255,255,0.03)', stroke: withAlpha(col, active ? 0.65 : 0.18), r: 13 });
    text(ctx, zlS, bx + 12, by + 26, { size: 12.5, family: 'body', weight: 700, color: '#f4f8fd' });
    text(ctx, gs, bx + 12, by + 62, { size: 17, family: 'mono', weight: 600, color: col });
    text(ctx, vs, bx + 12, by + 92, { size: 11.5, family: 'mono', color: 'rgba(208,224,246,0.65)' });
  });
  void u;
}

// ===========================================================================
// SAHNE 3 — Duran Dalga ve VSWR
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Duran Dalga ve VSWR', 'İleri ve yansıyan dalgalar girişir; VSWR = (1+|Γ|)/(1−|Γ|) hattın uyumunu tek sayıyla özetler.');
  // |Γ| döngüsel: VSWR 1,2 → 5
  const s = 0.5 - 0.5 * Math.cos(t * 0.32);
  const gabs = lerp(0.09, 0.667, s);
  const vswr = (1 + gabs) / (1 - gabs);
  const reflPct = gabs * gabs * 100;
  const rl = returnLossDb(gabs);
  const ml = mismatchLossDb(gabs);

  // Sol grafik
  const P = { x: 80, y: 212, w: 1010, h: 348 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'HAT ÜZERİNDE GERİLİM ZARFI  |V(z)|', P.x + 24, P.y + 32, { size: 11.4, family: 'mono', weight: 600, color: a, ls: 1.2 });
  text(ctx, `|Γ| = ${fmt(gabs, 3)}  ·  VSWR = ${fmt(vswr, 2)}`, P.x + P.w - 24, P.y + 32, { size: 12, family: 'mono', color: b, align: 'right' });
  const gx0 = P.x + 80, gx1 = P.x + P.w - 50, gy = P.y + 196;
  const amp = 104;
  // eksenler
  line(ctx, gx0 - 14, gy, gx1 + 10, gy, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
  for (let k = 0; k <= 6; k++) line(ctx, gx0 + k * (gx1 - gx0) / 6, P.y + 62, gx0 + k * (gx1 - gx0) / 6, gy + amp + 18, { color: 'rgba(255,255,255,0.055)', lw: 1 });
  // z: yükten (sağ) jeneratöre (sol) doğru; 2βz = 4π * (z/λ) → 3 dalga boyu göster
  const env = (uu) => Math.sqrt(1 + gabs * gabs + 2 * gabs * Math.cos(TAU * 6 * (1 - uu) + 0.6));
  // zarf dolgusu
  ctx.beginPath();
  for (let i = 0; i <= 260; i++) { const uu = i / 260; const py = gy - (env(uu) / (1 + gabs)) * amp; const px = gx0 + uu * (gx1 - gx0); if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
  for (let i = 260; i >= 0; i--) { const uu = i / 260; const py = gy + (env(uu) / (1 + gabs)) * amp; const px = gx0 + uu * (gx1 - gx0); ctx.lineTo(px, py); }
  ctx.closePath(); ctx.fillStyle = withAlpha(a, 0.08); ctx.fill();
  // zarf üst/alt
  [1, -1].forEach((sgn) => {
    ctx.beginPath();
    for (let i = 0; i <= 260; i++) { const uu = i / 260; const py = gy + sgn * (env(uu) / (1 + gabs)) * amp; const px = gx0 + uu * (gx1 - gx0); if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
    ctx.strokeStyle = sgn > 0 ? a : withAlpha(b, 0.8); ctx.lineWidth = 2.2; ctx.setLineDash(sgn > 0 ? [] : [6, 5]); ctx.stroke(); ctx.setLineDash([]);
  });
  // ileri ve yansıyan bileşenler (aktif dalga)
  ctx.beginPath();
  for (let i = 0; i <= 260; i++) {
    const uu = i / 260, px = gx0 + uu * (gx1 - gx0);
    const py = gy - amp * 0.52 * Math.sin(TAU * 6 * (1 - uu) + 0.6 - t * 2.2);
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = withAlpha('#34d399', 0.55); ctx.lineWidth = 1.6; ctx.stroke();
  ctx.beginPath();
  for (let i = 0; i <= 260; i++) {
    const uu = i / 260, px = gx0 + uu * (gx1 - gx0);
    const py = gy - amp * 0.52 * gabs * Math.sin(TAU * 6 * (1 - uu) + 0.6 + t * 2.2) ;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = withAlpha('#fb7185', 0.7); ctx.lineWidth = 1.6; ctx.stroke();
  // Vmax Vmin işaretleri
  const vmax = (1 + gabs), vmin = (1 - gabs);
  text(ctx, `Vmax = ${fmt(vmax, 2)} V⁺`, gx0 + 4, gy - amp - 12, { size: 10.5, family: 'mono', color: '#34d399' });
  text(ctx, `Vmin = ${fmt(vmin, 2)} V⁺`, gx0 + 4, gy + amp + 26, { size: 10.5, family: 'mono', color: '#fb7185' });
  // yük ve jeneratör etiketleri
  line(ctx, gx1, P.y + 68, gx1, gy + amp + 22, { color: withAlpha(b, 0.5), lw: 1.6, dash: [4, 4] });
  text(ctx, 'YÜK', gx1, P.y + 60, { size: 10.5, family: 'mono', weight: 600, color: b, align: 'center' });
  text(ctx, '← jeneratöre doğru', gx0, gy + amp + 48, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.5)' });
  // lejant
  tag(ctx, P.x + P.w - 420, P.y + 56, 'ileri dalga', { color: '#062014', bg: '#34d399', size: 10, weight: 700, padX: 8, padY: 4 });
  tag(ctx, P.x + P.w - 300, P.y + 56, 'yansıyan', { color: '#3b0a10', bg: '#fb7185', size: 10, weight: 700, padX: 8, padY: 4 });
  tag(ctx, P.x + P.w - 190, P.y + 56, 'toplam zarf', { color: '#07101a', bg: a, size: 10, weight: 700, padX: 8, padY: 4 });

  // Sol alt formül
  const F = { x: 80, y: 584, w: 1010, h: 136 };
  panel(ctx, F.x, F.y, F.w, F.h, { fill: 'rgba(7,13,24,0.66)', stroke: withAlpha(b, 0.16), r: 18 });
  text(ctx, 'VSWR = (1 + |Γ|) / (1 − |Γ|)', F.x + 24, F.y + 46, { size: 22, family: 'mono', weight: 600, color: '#f6f9fe' });
  text(ctx, '|Γ| = (VSWR − 1)/(VSWR + 1)', F.x + 24, F.y + 82, { size: 15, family: 'mono', color: withAlpha(b, 0.9) });
  text(ctx, 'Dönüş kaybı RL = −20 log₁₀|Γ|', F.x + 560, F.y + 46, { size: 15, family: 'mono', color: 'rgba(214,228,247,0.82)' });
  text(ctx, 'Yansıyan güç / gelen güç = |Γ|²', F.x + 560, F.y + 82, { size: 15, family: 'mono', color: 'rgba(214,228,247,0.82)' });
  text(ctx, 'VSWR 1,5 → |Γ|=0,2 → RL 14 dB → yansıyan güç %4', F.x + 24, F.y + 114, { size: 12, family: 'mono', color: 'rgba(204,222,244,0.58)' });

  // Sağ: VSWR ölçer + okumalar
  const R = { x: 1116, y: 212, w: 404, h: 508 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.76)', stroke: withAlpha(a, 0.2), r: 20 });
  text(ctx, 'DURAN DALGA ORANI', R.x + 22, R.y + 32, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const mx = R.x + R.w / 2, my = R.y + 214, mr = 122;
  // ibre skalası 1..6 logaritmik olmayan yay
  const a0 = Math.PI * 1.08, a1 = Math.PI * 1.92;
  ctx.beginPath(); ctx.arc(mx, my, mr, a0, a1); ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.stroke();
  const vNorm = clamp((vswr - 1) / 4, 0, 1);
  const col = vswr < 1.5 ? '#34d399' : vswr < 2.5 ? '#fbbf24' : '#fb7185';
  ctx.beginPath(); ctx.arc(mx, my, mr, a0, lerp(a0, a1, vNorm)); ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 14; ctx.stroke(); ctx.shadowBlur = 0;
  for (let k = 0; k <= 5; k++) {
    const ang = lerp(a0, a1, k / 5);
    const tx = mx + Math.cos(ang) * (mr + 18), ty = my + Math.sin(ang) * (mr + 18);
    text(ctx, k === 5 ? '∞' : String(1 + k), tx, ty + 4, { size: 11, family: 'mono', weight: 600, color: 'rgba(214,228,247,0.7)', align: 'center' });
  }
  const na = lerp(a0, a1, vNorm);
  line(ctx, mx, my, mx + Math.cos(na) * (mr - 14), my + Math.sin(na) * (mr - 14), { color: '#f7fafe', lw: 3 });
  circle(ctx, mx, my, 7, { fill: '#f7fafe' });
  text(ctx, fmt(vswr, 2), mx, my - 14, { size: 40, family: 'display', weight: 600, color: col, align: 'center', ls: -1 });
  text(ctx, 'VSWR', mx, my + 12, { size: 11, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.55)', align: 'center', ls: 1.4 });
  const ro = [
    ['|Γ|', fmt(gabs, 3)], ['Dönüş kaybı', `${fmt(rl, 2)} dB`], ['Yansıyan güç', `%${fmt(reflPct, 1)}`], ['Uyumsuzluk kaybı', `${fmt(ml, 2)} dB`],
  ];
  ro.forEach(([k, v], i) => {
    const bx = R.x + 22 + (i % 2) * 184, by = R.y + 300 + Math.floor(i / 2) * 84;
    panel(ctx, bx, by, 174, 72, { fill: 'rgba(255,255,255,0.035)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
    text(ctx, k, bx + 12, by + 23, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.55)' });
    text(ctx, v, bx + 12, by + 52, { size: 18, family: 'mono', weight: 600, color: i === 0 ? a : '#f6f9fe' });
  });
  void u;
}

// ===========================================================================
// SAHNE 4 — Kayıplı Hatlar, Deri Etkisi ve Dispersiyon
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Kayıplı Hatlar, Deri Etkisi ve Dispersiyon', 'Yüksek frekansta akım yüzeye sıkışır: deri derinliği küçülür, iletken kaybı ve zayıflama artar.');
  const cyc = mod(t * 0.045, 1);
  const f = Math.pow(10, lerp(Math.log10(10e6), Math.log10(10e9), cyc));
  const fMHz = f / 1e6;
  const delta = skinDepthCopper(f);
  const alpha = coaxAttenDbPerM(fMHz);
  const loss30 = alpha * 30;
  const remain = Math.pow(10, -loss30 / 10) * 100;

  // Sol: koaksiyel kesit
  const P = { x: 80, y: 212, w: 680, h: 348 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'KOAKSİYEL KESİT  ·  DERİ ETKİSİ', P.x + 24, P.y + 32, { size: 11.4, family: 'mono', weight: 600, color: a, ls: 1.2 });
  text(ctx, `f = ${f >= 1e9 ? fmt(f / 1e9, 2) + ' GHz' : fmt(f / 1e6, f < 100 ? 1 : 0) + ' MHz'}`, P.x + P.w - 24, P.y + 32, { size: 12.5, family: 'mono', color: b, align: 'right' });
  const cx = P.x + 138, cy = P.y + 188, k = 0.86;
  // katmanlar
  circle(ctx, cx, cy, 128 * k, { fill: 'rgba(24,34,54,0.9)', stroke: 'rgba(255,255,255,0.16)', lw: 2 }); // kılıf
  circle(ctx, cx, cy, 112 * k, { fill: 'none', stroke: 'rgba(255,255,255,0.08)', lw: 1 });
  // örgü
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, 100 * k, 0, TAU); ctx.strokeStyle = withAlpha('#fbbf24', 0.45); ctx.lineWidth = 8; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.restore();
  circle(ctx, cx, cy, 86 * k, { fill: D.mix('#0c1930', b, 0.14), stroke: withAlpha(b, 0.35), lw: 1.5 }); // dielektrik
  // deri katmanı (abartılı) + iç iletken
  const skinPx = 9 + 14 * (1 - cyc); // görsel kalınlık (abartılı)
  circle(ctx, cx, cy, 54 * k, { fill: withAlpha('#fb7185', 0.5) });
  circle(ctx, cx, cy, 54 * k - skinPx, { fill: '#d7dee9' });
  // akım yönleri (deri katmanında akan noktalar)
  for (let i = 0; i < 16; i++) {
    const ang = t * 0.9 + i * (TAU / 16);
    glowDot(ctx, cx + Math.cos(ang) * (54 * k - skinPx / 2), cy + Math.sin(ang) * (54 * k - skinPx / 2), 2.2, '#fff', 8, 0.85);
  }
  // Etiketler (sol üstte etiket sütunu, çakışmasız)
  const labelsR = [
    ['Kılıf (PVC)', '#9db4d6', 128 * k, 'rgba(206,222,244,0.62)'],
    ['Örgü (dönüş)', '#fbbf24', 100 * k, 'rgba(255,209,102,0.88)'],
    ['Dielektrik εr', b, 86 * k, withAlpha(b, 0.92)],
    ['İç iletken', '#f7fafe', 54 * k, '#f7fafe'],
  ];
  labelsR.forEach(([lab, col, r, c], i) => {
    const tx = P.x + 286, ty = P.y + 78 + i * 27;
    line(ctx, cx + r * 0.7, cy - r * 0.7, tx - 8, ty - 4, { color: withAlpha(col, 0.45), lw: 1 });
    text(ctx, lab, tx, ty, { size: 10.8, family: 'mono', weight: 600, color: c });
  });
  tag(ctx, P.x + 24, P.y + P.h - 34, `δ (abartılı) ≈ ${fmt(delta * 1e6, delta * 1e6 < 10 ? 2 : 1)} µm`, { color: '#3b0a10', bg: '#fda4af', size: 11, weight: 700, upper: false, padX: 9, padY: 4.5 });
  // Sağ taraf okumalar (panel içi)
  const info = [
    ['Deri derinliği δ', `${fmt(delta * 1e6, 2)} µm`],
    ['RG-58 α', `${fmt(alpha, 2)} dB/m`],
    ['30 m kayıp', `${fmt(loss30, 1)} dB`],
    ['Kalan güç', `%${fmt(remain, remain < 1 ? 2 : 1)}`],
  ];
  info.forEach(([k2, v], i) => {
    const bx = P.x + 446, by = P.y + 78 + i * 64;
    text(ctx, k2, bx, by, { size: 10.6, family: 'mono', color: 'rgba(204,222,244,0.55)' });
    text(ctx, v, bx, by + 27, { size: 20, family: 'display', weight: 600, color: i === 0 ? '#fb7185' : '#f6f9fe' });
  });

  // Sağ: zayıflama grafiği
  const C = { x: 780, y: 212, w: 740, h: 348 };
  panel(ctx, C.x, C.y, C.w, C.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'ZAYIFLAMA — RG-58 SINIFI YAKLAŞIK MODEL  α ≈ 0,019·√f(MHz) dB/m', C.x + 24, C.y + 32, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 0.5 });
  const gx0 = C.x + 72, gx1 = C.x + C.w - 56, gy0 = C.y + 66, gy1 = C.y + C.h - 58;
  const px = (ff) => gx0 + (Math.log10(ff / 10) / 3) * (gx1 - gx0); // 10 MHz..10 GHz
  const py = (v) => gy1 - clamp(v / 3, 0, 1) * (gy1 - gy0);
  // ızgara
  for (const ff of [10, 30, 100, 300, 1000, 3000, 10000]) {
    line(ctx, px(ff), gy0, px(ff), gy1, { color: 'rgba(255,255,255,0.055)', lw: 1 });
    text(ctx, ff >= 1000 ? `${ff / 1000}G` : `${ff}M`, px(ff), gy1 + 20, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  }
  for (const v of [0, 1, 2, 3]) {
    line(ctx, gx0, py(v), gx1, py(v), { color: v === 0 ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.055)', lw: 1 });
    text(ctx, fmt(v, 0), gx0 - 14, py(v) + 4, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  }
  text(ctx, 'dB/m', gx0 - 14, gy0 - 12, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  // eğri
  ctx.beginPath();
  for (let i = 0; i <= 160; i++) {
    const ff = 10 * Math.pow(1000, i / 160);
    const v = coaxAttenDbPerM(ff);
    const qx = px(ff), qy = py(v);
    if (i === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
  }
  ctx.strokeStyle = b; ctx.lineWidth = 2.8; ctx.shadowColor = b; ctx.shadowBlur = 12; ctx.stroke(); ctx.shadowBlur = 0;
  // imleç
  const cxp = px(fMHz), cyp = py(alpha);
  line(ctx, cxp, gy0, cxp, gy1, { color: withAlpha(a, 0.5), lw: 1.2, dash: [4, 4] });
  line(ctx, gx0, cyp, cxp, cyp, { color: withAlpha(a, 0.35), lw: 1.2, dash: [4, 4] });
  glowDot(ctx, cxp, cyp, 5.5, a, 16, 1);
  tag(ctx, cxp + 12, cyp - 16, `α = ${fmt(alpha, 2)} dB/m`, { color: '#07101a', bg: a, size: 11, weight: 700, upper: false, padX: 8, padY: 4 });
  // 30 m kayıp eğrisi
  ctx.beginPath();
  for (let i = 0; i <= 160; i++) {
    const ff = 10 * Math.pow(1000, i / 160);
    const l30 = coaxAttenDbPerM(ff) * 30;
    const qx = px(ff), qy = gy1 - clamp(l30 / 45, 0, 1) * (gy1 - gy0) * 0.9;
    if (i === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
  }
  ctx.strokeStyle = withAlpha('#fb7185', 0.75); ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.setLineDash([]);
  text(ctx, 'kesikli: 30 m hattın toplam kaybı (sağ ölçek 0–45 dB)', gx1, gy0 + 4, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });

  // Alt sol: dispersiyon / hız faktörü
  const A = { x: 80, y: 584, w: 680, h: 136 };
  panel(ctx, A.x, A.y, A.w, A.h, { fill: 'rgba(7,13,24,0.66)', stroke: withAlpha(a, 0.15), r: 18 });
  text(ctx, 'HIZ FAKTÖRÜ & DİSPERSİYON', A.x + 22, A.y + 29, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.1 });
  for (let k = 0; k < 2; k++) {
    const yy = A.y + 62 + k * 34;
    const speed = k === 0 ? 0.78 : 0.86;
    for (let i = 0; i < 7; i++) {
      const pxp = A.x + 24 + mod(i / 7 + t * 0.1 * speed, 1) * 310;
      glowDot(ctx, pxp, yy, 3.2, k === 0 ? a : b, 10, 0.85);
    }
    text(ctx, k === 0 ? 'yüksek frekans (hızlı)' : 'düşük frekans (yavaş)', A.x + 350, yy + 4, { size: 10.5, family: 'mono', color: 'rgba(208,224,246,0.62)' });
  }
  text(ctx, 'VF ≈ 0,66 → v ≈ 2×10⁸ m/s → λg = VF·λ₀', A.x + 22, A.y + 116, { size: 12, family: 'mono', color: 'rgba(214,228,247,0.78)' });

  // Alt sağ: üç gerçek
  const B = { x: 780, y: 584, w: 740, h: 136 };
  panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(7,13,24,0.66)', stroke: withAlpha(b, 0.15), r: 18 });
  const facts = [
    ['Bakırda δ', '100 MHz: 6,6 µm', '1 GHz: 2,1 µm', '#fb7185'],
    ['30 m @ 1 GHz', 'α ≈ 0,60 dB/m', 'toplam ≈ 18 dB (63× güç kaybı)', '#fbbf24'],
    ['Çözüm', 'gümüş kaplama yüzey', 'kalın iç iletken tek başına yetmez', '#34d399'],
  ];
  facts.forEach(([ti, l1, l2, col], i) => {
    const bx = B.x + 22 + i * 238;
    roundRect(ctx, bx, B.y + 22, 4, 92, 2); ctx.fillStyle = col; ctx.fill();
    text(ctx, ti, bx + 16, B.y + 38, { size: 13, family: 'display', weight: 600, color: '#f7fafe' });
    text(ctx, l1, bx + 16, B.y + 68, { size: 11.4, family: 'mono', color: 'rgba(214,228,247,0.75)' });
    text(ctx, l2, bx + 16, B.y + 94, { size: 10.8, family: 'mono', color: withAlpha(col, 0.85), maxWidth: 204 });
  });
  void u;
}

// ===========================================================================
// SAHNE 5 — Empedans Dönüşümü ve Çeyrek Dalga Hattı
// ===========================================================================
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Empedans Dönüşümü ve Çeyrek Dalga Hattı', 'λ/4 hat empedansı ters çevirir: Zin = Z₀²/ZL. λ/2 hat ise yükü olduğu gibi tekrarlar.');
  const lLam = mod(t * 0.075, 1); // 0..1 λ
  const zl = { re: 100, im: 0 };
  const z0 = 50;
  const betaL = 2 * Math.PI * lLam;
  const zin = zinLossless(zl, z0, betaL);
  const gL = gammaLoad(100, 0, 50);
  const gIn = gammaAtLength(gL, betaL);
  const zNorm = { re: zin.re / 50, im: zin.im / 50 };

  // Sol: hat şeması + zarf
  const P = { x: 80, y: 212, w: 820, h: 310 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'EMPEDANS DÖNÜŞÜMÜ  ·  Z₀ = 50 Ω, ZL = 100 Ω', P.x + 24, P.y + 32, { size: 11.3, family: 'mono', weight: 600, color: a, ls: 1.1 });
  text(ctx, `l = ${fmt(lLam, 2)} λ`, P.x + P.w - 24, P.y + 32, { size: 12.5, family: 'mono', weight: 600, color: b, align: 'right' });
  const ly = P.y + 130, lx0 = P.x + 96, lx1 = P.x + P.w - 170;
  // kaynak ve yük
  roundRect(ctx, lx0 - 58, ly - 14, 52, 64, 10); ctx.fillStyle = 'rgba(10,18,32,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.6); ctx.lineWidth = 1.8; ctx.stroke();
  text(ctx, '50 Ω', lx0 - 32, ly + 21, { size: 11.5, family: 'mono', weight: 600, color: a, align: 'center' });
  roundRect(ctx, lx1 + 12, ly - 20, 122, 82, 12); ctx.fillStyle = D.mix('#0a1322', b, 0.12); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.6); ctx.lineWidth = 2; ctx.stroke();
  text(ctx, 'ZL', lx1 + 73, ly + 3, { size: 12, family: 'mono', weight: 600, color: b, align: 'center' });
  text(ctx, '100 Ω', lx1 + 73, ly + 30, { size: 18, family: 'display', weight: 600, color: '#f7fafe', align: 'center' });
  // hat: l uzunluğu görsel olarak 0..1 λ → hat uzunluğu sabit, aktif kısım vurgusu
  line(ctx, lx0, ly, lx1, ly, { color: 'rgba(226,238,254,0.55)', lw: 3 });
  line(ctx, lx0, ly + 42, lx1, ly + 42, { color: 'rgba(226,238,254,0.28)', lw: 2 });
  // duran dalga zarfı (sabit |Γ|=1/3)
  const env = (uu) => Math.sqrt(1 + 1 / 9 + (2 / 3) * Math.cos(TAU * 2 * (1 - uu) + Math.PI));
  ctx.beginPath();
  for (let i = 0; i <= 200; i++) {
    const uu = i / 200, px = lx0 + uu * (lx1 - lx0), py = ly - 20 - (env(uu) - 0.66) * 52;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = withAlpha(a, 0.85); ctx.lineWidth = 2.2; ctx.stroke();
  ctx.beginPath();
  for (let i = 0; i <= 200; i++) {
    const uu = i / 200, px = lx0 + uu * (lx1 - lx0), py = ly + 62 + (env(uu) - 0.66) * 52;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = withAlpha(b, 0.65); ctx.lineWidth = 1.8; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.setLineDash([]);
  // imleç: l/λ
  const curX = lx0 + lLam * (lx1 - lx0);
  line(ctx, curX, ly - 80, curX, ly + 86, { color: '#fff', lw: 1.5, alpha: 0.75 });
  glowDot(ctx, curX, ly, 5, '#fff', 12, 1);
  // ölçek
  const scaleY = ly + 120;
  line(ctx, lx0, scaleY, lx1, scaleY, { color: 'rgba(255,255,255,0.16)', lw: 1.4 });
  [[0, '0'], [0.25, 'λ/4'], [0.5, 'λ/2'], [0.75, '3λ/4'], [1, 'λ']].forEach(([p, l]) => {
    const qx = lerp(lx0, lx1, p);
    line(ctx, qx, scaleY - 6, qx, scaleY + 6, { color: p === 0.25 || p === 0.5 ? a : 'rgba(255,255,255,0.35)', lw: 1.5 });
    text(ctx, l, qx, scaleY + 22, { size: 10.5, family: 'mono', weight: 600, color: p === 0.25 || p === 0.5 ? a : 'rgba(208,224,246,0.6)', align: 'center' });
  });
  // λ/4 vurgu
  const qx = lerp(lx0, lx1, 0.25);
  line(ctx, qx, ly - 96, qx, scaleY - 8, { color: withAlpha('#34d399', 0.45), lw: 1.4, dash: [4, 4] });
  text(ctx, 'λ/4: Zin = 25 Ω', qx + 8, P.y + 70, { size: 11.5, family: 'mono', weight: 600, color: '#34d399' });

  // Sağ: Smith chart (Γ dönüşü)
  const S = { x: 920, y: 212, w: 600, h: 310 };
  panel(ctx, S.x, S.y, S.w, S.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'Γ(l) = ΓL · exp(−2jβl)', S.x + 22, S.y + 30, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const cx = S.x + 150, cy = S.y + 160, rad = 104;
  drawSmithGrid(ctx, cx, cy, rad, { accent: a, accent2: b, rVals: [0.5, 1, 2], xVals: [0.5, 1, 2], labels: true, rLabelSize: 8.8, showMatch: true });
  // |Γ| dairesi
  const gmag = 1 / 3;
  circle(ctx, cx, cy, gmag * rad, { stroke: withAlpha('#34d399', 0.6), lw: 1.6, dash: [4, 4] });
  // yük noktası (z=2) ve dönen giriş noktası
  smithPoint(ctx, cx, cy, rad, 2, 0, { color: b, label: 'ZL', labelOff: [8, 12], radius: 4.5 });
  const gpx = cx + gIn.re * rad, gpy = cy - gIn.im * rad;
  line(ctx, cx, cy, gpx, gpy, { color: withAlpha(a, 0.65), lw: 1.6 });
  glowDot(ctx, gpx, gpy, 5.2, a, 14, 1);
  // sağ okumalar
  const rows = [
    ['Zin (giriş)', `${fmt(zin.re, 2)} ${zin.im >= 0 ? '+' : '−'} j${fmt(Math.abs(zin.im), 2)} Ω`],
    ['|Zin|', `${fmt(Math.hypot(zin.re, zin.im), 2)} Ω`],
    ['|Γ| sabit', fmt(gmag, 3)],
    ['VSWR', '2,00'],
  ];
  rows.forEach(([k, v], i) => {
    const bx = S.x + 318, by = S.y + 74 + i * 52;
    text(ctx, k, bx, by, { size: 10.5, family: 'mono', color: 'rgba(204,222,244,0.55)' });
    text(ctx, v, bx, by + 24, { size: i === 0 ? 18 : 16, family: 'mono', weight: 600, color: i === 0 ? a : '#f6f9fe' });
  });

  // Alt: üç kart
  const cards = [
    ['ÇEYREK DALGA', 'Zin = Z₀² / ZL = 50² / 100 = 25 Ω', 'Açık stub → kısa devre; kısa stub → açık devre', '#34d399'],
    ['UYUMLAMA TRAFOSU', 'Z₀′ = √(50 · 100) = 70,7 Ω', '1 GHz, VF 0,66 → λg = 19,8 cm → l = 4,95 cm', a],
    ['YARIM DALGA', 'Zin = ZL = 100 Ω', 'Empedans tekrarlanır; bağlantıları uzaklaştırmak için kullanılır', b],
  ];
  cards.forEach(([ti, l1, l2, col], i) => {
    const x = 80 + i * 488, y = 548, w = 470, h = 168;
    panel(ctx, x, y, w, h, { fill: D.mix('#08101d', col, 0.06), stroke: withAlpha(col, 0.24), r: 18 });
    roundRect(ctx, x + 18, y + 20, 4, 34, 2); ctx.fillStyle = col; ctx.fill();
    text(ctx, ti, x + 34, y + 42, { size: 12, family: 'mono', weight: 700, color: col, ls: 0.9 });
    text(ctx, l1, x + 24, y + 86, { size: 20, family: 'mono', weight: 600, color: '#f7fafe', maxWidth: w - 48 });
    D.paragraph(ctx, l2, x + 24, y + 118, w - 48, { size: 12.4, weight: 500, color: 'rgba(210,226,246,0.68)', lh: 1.45, maxLines: 2 });
  });
  void u; void zNorm; void cMul; void cDiv; void cAdd; void gammaZ; void smithPath;
}

export function renderCh01(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else if (E.sceneIndex === 3) scene4(E);
  else scene5(E);
}
