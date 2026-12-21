// Bölüm 06 — Anten Teorisi (5 sahne)
import * as D from '../engine/draw.js';
import {
  TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, tag, arrow, glowDot,
  flowDots, fmt, drawPolarPattern, photoWithCredit, hudCorners,
} from './rf-common.js';
import {
  arrayPatternDb, arrayHpbwDeg, gratingLobeLimitD, dishGainDbi, parabolHpbwDeg, polMismatchLossDb, C0,
} from '../data/rf-math.js';

const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// Yarım dalga dipol deseni: φ=0 dipol ekseni (üst), φ=90° yatay düzlem (maksimum)
function dipoleDb(deg) {
  const rad = (deg * Math.PI) / 180;
  const s = Math.sin(rad);
  if (Math.abs(s) < 1e-4) return -40;
  const val = Math.abs(Math.cos((Math.PI / 2) * Math.cos(rad)) / s);
  return Math.max(-40, 20 * Math.log10(Math.max(1e-4, val)));
}
function gaussDb(deg, hpbw) {
  const half = hpbw / 2;
  return Math.max(-40, -3 * Math.pow(deg / half, 2));
}

// ===========================================================================
// SAHNE 1 — Işıma ve Yarım Dalga Dipol
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Işıma ve Yarım Dalga Dipol', 'Hızlanan yükler ışır. λ/2 dipol: ışıma direnci ≈73 Ω, yönlülük 1,64 (2,15 dBi), rezonans boyu ≈0,48λ.');
  // Sol: dipol + alan çizgileri
  const P = { x: 80, y: 212, w: 660, h: 520 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'YARIM DALGA DİPOL  ·  I(z) KOSİNÜS DAĞILIMI', P.x + 24, P.y + 32, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 0.8 });
  const cx = P.x + 300, top = P.y + 74, len = 330, bot = top + len, cy = (top + bot) / 2;
  // yayılan dalga halkaları
  for (let k = 0; k < 4; k++) {
    const rp = mod(t * 0.42 + k / 4, 1);
    const rx = 40 + rp * 120, ry = 110 + rp * 110;
    ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU);
    ctx.strokeStyle = withAlpha(a, (1 - rp) * 0.3); ctx.lineWidth = 1.8; ctx.stroke();
  }
  // E alan çizgileri (dipol etrafında halkalar)
  for (let k = 0; k < 5; k++) {
    const yy = top + 42 + k * 61;
    const wv = 0.55 + 0.45 * Math.sin(t * 2.6 - k * 0.7);
    ctx.beginPath(); ctx.ellipse(cx, yy, 84, 20, 0, 0, TAU);
    ctx.strokeStyle = withAlpha(b, 0.14 + 0.2 * wv); ctx.lineWidth = 1.5; ctx.stroke();
  }
  // dipol kolu
  line(ctx, cx, top, cx, cy - 8, { color: '#fbbf24', lw: 6 });
  line(ctx, cx, cy + 8, cx, bot, { color: '#fbbf24', lw: 6 });
  // akım dağılımı (cos): merkezde max, uçlarda 0
  const cur = (yy) => {
    const uu = (yy - top) / len; // 0..1
    return Math.sin(Math.PI * uu); // max at center, 0 ends
  };
  for (let k = 0; k <= 24; k++) {
    const yy = top + (k / 24) * len;
    const amp = cur(yy) * Math.sin(t * 2.6) * 46;
    line(ctx, cx, yy, cx + amp, yy, { color: withAlpha(a, 0.55), lw: 2 });
    circle(ctx, cx + amp, yy, 2.2, { fill: a, alpha: 0.75 });
  }
  // akım noktaları akışı
  flowDots(ctx, (s) => [cx + 6, lerp(cy - 4, top + 6, s)], t, { count: 4, speed: 0.55, size: 2.6, color: '#fbbf24', tail: 2, offset: 0 });
  flowDots(ctx, (s) => [cx - 6, lerp(cy + 4, bot - 6, s)], t, { count: 4, speed: 0.55, size: 2.6, color: '#fbbf24', tail: 2, offset: 0.5 });
  // besleme + balun
  line(ctx, cx, cy - 8, cx - 26, cy - 2, { color: '#fbbf24', lw: 4 });
  line(ctx, cx, cy + 8, cx - 26, cy + 2, { color: '#fbbf24', lw: 4 });
  roundRect(ctx, cx - 76, cy - 24, 48, 48, 10); ctx.fillStyle = 'rgba(10,18,32,0.92)'; ctx.fill(); ctx.strokeStyle = withAlpha('#34d399', 0.6); ctx.lineWidth = 1.8; ctx.stroke();
  text(ctx, 'BALUN', cx - 52, cy + 1, { size: 9.5, family: 'mono', weight: 700, color: '#34d399', align: 'center' });
  line(ctx, cx - 118, cy, cx - 76, cy, { color: 'rgba(226,238,254,0.5)', lw: 4 });
  text(ctx, '50 Ω koaksiyel', cx - 150, cy + 26, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.58)', align: 'center' });
  // boyut etiketi
  line(ctx, cx + 94, top, cx + 94, bot, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  line(ctx, cx + 86, top, cx + 102, top, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  line(ctx, cx + 86, bot, cx + 102, bot, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  text(ctx, 'L ≈ 0,48 λ', cx + 110, cy, { size: 13, family: 'mono', weight: 600, color: '#f7fafe' });
  text(ctx, 'rezonans boyu', cx + 110, cy + 20, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.58)' });
  text(ctx, 'I(z) = I₀ cos(πz/L)', cx + 110, top + 40, { size: 10.5, family: 'mono', color: withAlpha(a, 0.85) });
  text(ctx, 'ışıma = hızlanan yük', P.x + 24, P.y + P.h - 24, { size: 11.4, family: 'body', weight: 500, color: 'rgba(212,226,246,0.72)' });

  // Sağ üst: polar desen + parametreler
  const R = { x: 760, y: 212, w: 760, h: 320 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'DİPOL IŞIMA DESENİ (dB, 40 dB ARALIK)', R.x + 24, R.y + 30, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 0.7 });
  drawPolarPattern(ctx, R.x + 178, R.y + 172, 108, dipoleDb, { color: a, color2: b, range: 40, rings: [0, -10, -20, -30], alpha: 1, labelEvery: 30, centerLabel: null });
  // sağ okumalar
  const rows = [
    ['Işıma direnci', '≈ 73 Ω', '#fbbf24'],
    ['Yönlülük D', '1,64  =  2,15 dBi', a],
    ['Giriş empedansı', '≈ 73 + j42,5 Ω', b],
    ['Desen', 'halka (donut) · eksende sıfır', '#34d399'],
  ];
  rows.forEach(([k, v, col], i) => {
    const yy = R.y + 84 + i * 56;
    text(ctx, k, R.x + 350, yy, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.58)' });
    text(ctx, v, R.x + 350, yy + 24, { size: 15.5, family: 'mono', weight: 600, color: col });
  });

  // Sağ alt: üç kart
  const cards = [
    ['IŞIMA ŞARTI', 'Yük ivmelenmeli: sinüzoidal akımda yükler sürekli hızlanıp yavaşlar.', a],
    ['REZONANS', 'Tam λ/2 ideal değil; kalınlık etkisiyle ≈0,48λ’da reaktans sıfırlanır.', '#fbbf24'],
    ['BALUN', 'Dengeli dipolü dengesiz koaksiyele bağlar; kablo dış yüzeyi akımını keser.', '#34d399'],
  ];
  cards.forEach(([ti, sub, col], i) => {
    const x = 760 + i * 256, y = 552, w = 244, h = 180;
    panel(ctx, x, y, w, h, { fill: D.mix('#08101d', col, 0.055), stroke: withAlpha(col, 0.22), r: 16 });
    roundRect(ctx, x + 16, y + 18, 4, 26, 2); ctx.fillStyle = col; ctx.fill();
    text(ctx, ti, x + 28, y + 36, { size: 10.6, family: 'mono', weight: 700, color: col, ls: 0.5 });
    D.paragraph(ctx, sub, x + 16, y + 68, w - 32, { size: 11.8, weight: 500, color: 'rgba(214,228,247,0.76)', lh: 1.48, maxLines: 5 });
  });
  void u; void ep;
}

// ===========================================================================
// SAHNE 2 — Işıma Deseni, Yönlendirme ve Kazanç
// ===========================================================================
const ANT_TYPES = [
  { name: 'İzotropik', hpbw: null, D: 1, eta: 1, fn: () => 0, col: '#94a3b8', desc: 'Her yöne eşit ışıma; referans (0 dBi).' },
  { name: 'Yarım dalga dipol', hpbw: 78, D: 1.64, eta: 0.98, fn: dipoleDb, col: '#7cc4ff', desc: 'Yatay düzlemde 360°, dikeyde 8 şekli.' },
  { name: 'Yama anten', hpbw: 70, D: 6.2, eta: 0.85, fn: (d) => gaussDb(d, 70), col: '#f472b6', desc: 'Tek yama: geniş hüzme, düşük profil.' },
  { name: 'Parabol çanak', hpbw: 1.46, D: 29100, eta: 0.65, fn: (d) => gaussDb(d, 1.46), col: '#fbbf24', desc: 'D = 1,2 m @ 12 GHz: dar kalem hüzme.' },
];

function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Işıma Deseni, Yönlendirme ve Kazanç', 'Yönlülük D = 4πU_max/P_rad, kazanç G = ηD. Hüzme daraldıkça kazanç artar: G ≈ 41253 / (θ_E·θ_H).');
  const idx = Math.floor(t / 3.2) % ANT_TYPES.length;
  const cur = ANT_TYPES[idx];
  // Sol polar panel
  const P = { x: 80, y: 212, w: 800, h: 520 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'KUTUPSAL IŞIMA DESENİ  ·  dB ÖLÇEKLİ (0 → −40 dB)', P.x + 24, P.y + 32, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 0.7 });
  const cx = P.x + 400, cy = P.y + 256, rad = 208;
  // önceki tipler soluk
  ANT_TYPES.forEach((at, i) => {
    if (i === idx) return;
    drawPolarPattern(ctx, cx, cy, rad, at.fn, { color: at.col, color2: at.col, range: 40, rings: [], alpha: 0.2, angleLabels: false, ringLabels: false, lw: 1.5, fillAlpha: 0.02, stepDeg: 2 });
  });
  // aktif tip
  drawPolarPattern(ctx, cx, cy, rad, cur.fn, {
    color: cur.col, color2: b, range: 40, rings: [0, -10, -20, -30], alpha: 1, fillAlpha: 0.16, stepDeg: cur.hpbw && cur.hpbw < 5 ? 0.25 : 1.5, lw: 2.6,
  });
  // dönen tarama çizgisi
  const scanAng = mod(t * 0.55, TAU);
  const sx = cx + Math.cos(scanAng - Math.PI / 2) * rad, sy = cy + Math.sin(scanAng - Math.PI / 2) * rad;
  line(ctx, cx, cy, sx, sy, { color: withAlpha('#ffffff', 0.25), lw: 1.2 });
  glowDot(ctx, sx, sy, 3.5, '#ffffff', 10, 0.8);
  // tip seçim çipleri
  ANT_TYPES.forEach((at, i) => {
    const bx = P.x + 28 + i * 190, by = P.y + P.h - 42;
    const act = i === idx;
    tag(ctx, bx, by, at.name, { color: act ? '#07101a' : 'rgba(220,234,250,0.7)', bg: act ? at.col : 'rgba(255,255,255,0.05)', border: act ? null : 'rgba(255,255,255,0.13)', size: 10.8, weight: 700, upper: false, padX: 9, padY: 5 });
  });

  // Sağ üst: formüller
  const R = { x: 900, y: 212, w: 620, h: 268 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'YÖNLÜLÜK, KAZANÇ VE HÜZME', R.x + 24, R.y + 32, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 0.8 });
  text(ctx, 'D = 4π · U_max / P_rad', R.x + 24, R.y + 70, { size: 17, family: 'mono', weight: 600, color: '#f6f9fe' });
  text(ctx, 'G = η · D   ·   EIRP = P_t + G_t − L_t', R.x + 24, R.y + 100, { size: 13.5, family: 'mono', color: 'rgba(214,228,247,0.82)' });
  text(ctx, 'G ≈ 41253 / (θ_E° · θ_H°)', R.x + 24, R.y + 130, { size: 15.5, family: 'mono', weight: 600, color: '#fbbf24' });
  // aktif tip bilgisi
  const gainDbi = cur.D * cur.eta > 1 ? 10 * Math.log10(cur.D * cur.eta) : 0;
  text(ctx, `${cur.name.toUpperCase('tr-TR')}`, R.x + 24, R.y + 176, { size: 17, family: 'display', weight: 600, color: cur.col });
  text(ctx, cur.desc, R.x + 24, R.y + 202, { size: 11.8, family: 'body', weight: 500, color: 'rgba(214,228,247,0.72)' });
  const ro = [
    ['HPBW', cur.hpbw ? `${fmt(cur.hpbw, cur.hpbw < 5 ? 2 : 0)}°` : '—'],
    ['Yönlülük D', `${fmt(cur.D, cur.D < 10 ? 2 : 0)} (${fmt(10 * Math.log10(cur.D), 1)} dBi)`],
    ['Kazanç G (η=${fmt(cur.eta * 100, 0)}%)', `${fmt(gainDbi, 1)} dBi`],
  ];
  ro.forEach(([k, v], i) => {
    const bx = R.x + 24 + i * 194, by = R.y + 222;
    text(ctx, k, bx, by, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.55)' });
    text(ctx, v, bx, by + 22, { size: 13, family: 'mono', weight: 600, color: i === 2 ? cur.col : '#f5f9fe', maxWidth: 184 });
  });

  // Sağ alt: kazanç karşılaştırma
  const B = { x: 900, y: 500, w: 620, h: 232 };
  panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.16), r: 20 });
  text(ctx, 'KAZANÇ KARŞILAŞTIRMASI (dBi, log ölçek)', B.x + 24, B.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.7 });
  const comp = [
    ['İzotropik', 0, '#94a3b8'], ['Dipol', 2.15, '#7cc4ff'], ['Yama', 7.2, '#f472b6'], ['Çanak 1,2 m', dishGainDbi(1.2, 12e9, 0.65), '#fbbf24'],
  ];
  comp.forEach(([l, db, col], i) => {
    const yy = B.y + 62 + i * 38;
    text(ctx, l, B.x + 24, yy + 4, { size: 11.4, family: 'body', weight: 600, color: 'rgba(224,236,250,0.86)' });
    const bx = B.x + 140, bw = 360;
    const frac = clamp((db + 5) / 50, 0, 1);
    roundRect(ctx, bx, yy - 5, bw, 10, 5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    const act = Math.round(db) === Math.round(gainDbi) || (i === 3 && idx === 3);
    roundRect(ctx, bx, yy - 5, Math.max(6, bw * frac), 10, 5); ctx.fillStyle = withAlpha(col, act ? 1 : 0.55); ctx.fill();
    text(ctx, `${fmt(db, db < 10 ? 2 : 1)} dBi`, B.x + B.w - 22, yy + 4, { size: 11.5, family: 'mono', weight: 600, color: act ? col : 'rgba(212,226,246,0.7)', align: 'right' });
  });
  text(ctx, 'Çanak: η = 0,65 · D = 1,2 m · f = 12 GHz → 41,7 dBi', B.x + 24, B.y + B.h - 20, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.58)' });
  void u;
}

// ===========================================================================
// SAHNE 3 — Dizi Faktörü ve Hüzme Şekillendirme
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Dizi Faktörü ve Hüzme Şekillendirme', 'N = 8, d = λ/2: ψ = kd sinφ + α. α = −kd sinφ₀ faz kayması hüzneyi elektronik olarak ±40° tarar.');
  const N = 8, d = 0.5;
  const steer = 38 * Math.sin(t * 0.42);
  const pattern = (deg) => Math.min(0, arrayPatternDb(N, d, deg, steer));
  const hpbw = arrayHpbwDeg(N, d, steer);
  const alphaDeg = -180 * Math.sin((steer * Math.PI) / 180);
  // Sol polar
  const P = { x: 80, y: 212, w: 880, h: 520 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'DİZİ FAKTÖRÜ  ·  N = 8 · d = λ/2 · DÜZGÜN UYARIM', P.x + 24, P.y + 32, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 0.7 });
  text(ctx, `hüzme yönü φ₀ = ${steer >= 0 ? '+' : '−'}${fmt(Math.abs(steer), 1)}°`, P.x + P.w - 24, P.y + 32, { size: 12.5, family: 'mono', weight: 600, color: '#fbbf24', align: 'right' });
  const cx = P.x + 440, cy = P.y + 268, rad = 212;
  drawPolarPattern(ctx, cx, cy, rad, pattern, { color: a, color2: b, range: 40, rings: [0, -10, -20, -30], stepDeg: 1, lw: 2.6, fillAlpha: 0.16 });
  // ana hüzme oku
  const srad = ((steer - 90) * Math.PI) / 180;
  line(ctx, cx, cy, cx + Math.cos(srad) * rad * 0.94, cy + Math.sin(srad) * rad * 0.94, { color: withAlpha('#fbbf24', 0.55), lw: 2, dash: [5, 5] });
  glowDot(ctx, cx + Math.cos(srad) * rad * 0.93, cy + Math.sin(srad) * rad * 0.93, 5, '#fbbf24', 14, 1);
  text(ctx, '0° = geniş kenar (broadside)', cx, cy + rad + 42, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.58)', align: 'center' });

  // Sağ üst: dizi + faz kaydırıcılar
  const A = { x: 980, y: 212, w: 540, h: 268 };
  panel(ctx, A.x, A.y, A.w, A.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'DOĞRUSAL DİZİ VE FAZ KAYDIRICILAR', A.x + 24, A.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 0.7 });
  // elemanlar yatay eksende
  const ex0 = A.x + 58, ex1 = A.x + A.w - 58, ey = A.y + 138;
  for (let i = 0; i < N; i++) {
    const ex = lerp(ex0, ex1, i / (N - 1));
    const ph = alphaDeg * i;
    const glow = 0.55 + 0.45 * Math.sin(t * 3 - i * 0.8);
    // eleman direği
    line(ctx, ex, ey, ex, ey - 54, { color: withAlpha(a, 0.5 + 0.4 * glow), lw: 3 });
    circle(ctx, ex, ey - 58, 5, { fill: a, alpha: 0.6 + 0.4 * glow });
    // faz kaydırıcı kutusu
    roundRect(ctx, ex - 22, ey + 10, 44, 34, 7); ctx.fillStyle = 'rgba(10,18,32,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha('#fbbf24', 0.45 + 0.3 * glow); ctx.lineWidth = 1.4; ctx.stroke();
    text(ctx, `${Math.round(ph) > 0 ? '+' : ''}${Math.round(ph)}°`, ex, ey + 31, { size: 8.8, family: 'mono', weight: 600, color: '#fbbf24', align: 'center' });
    line(ctx, ex, ey + 44, ex, ey + 60, { color: 'rgba(226,238,254,0.3)', lw: 1.4 });
  }
  // besleme hattı
  line(ctx, ex0, ey + 60, ex1, ey + 60, { color: 'rgba(226,238,254,0.45)', lw: 2.4 });
  // dalga cepheleri (yön: steer)
  const dir = (steer * Math.PI) / 180;
  for (let k = 0; k < 4; k++) {
    const dist = 34 + mod(t * 40 + k * 34, 136);
    const cxp = A.x + A.w / 2 + Math.sin(dir) * dist;
    const cyp = A.y + 66 + Math.cos(dir) * (dist - 40);
    ctx.save(); ctx.translate(cxp, cyp); ctx.rotate(dir);
    line(ctx, -72, 0, 72, 0, { color: withAlpha(a, 0.5 * (1 - dist / 180)), lw: 2.2 });
    ctx.restore();
  }
  text(ctx, 'α = −kd·sinφ₀ = −180°·sinφ₀', A.x + 24, A.y + A.h - 18, { size: 11.2, family: 'mono', weight: 600, color: withAlpha(a, 0.85) });

  // Sağ alt: okumalar
  const R = { x: 980, y: 500, w: 540, h: 232 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.16), r: 20 });
  text(ctx, 'CANLI DİZİ PARAMETRELERİ', R.x + 24, R.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.8 });
  const rows = [
    ['Tarama açısı φ₀', `${steer >= 0 ? '+' : '−'}${fmt(Math.abs(steer), 1)}°`, '#fbbf24'],
    ['Eleman başına faz α', `${alphaDeg >= 0 ? '+' : '−'}${fmt(Math.abs(alphaDeg), 1)}°`, b],
    ['HPBW ≈ 0,886λ / (N d cosφ₀)', `${fmt(hpbw, 1)}°`, '#34d399'],
    ['Dizi kazancı 10 log₁₀(N)', `${fmt(10 * Math.log10(N), 2)} dB`, a],
  ];
  rows.forEach(([k, v, col], i) => {
    const yy = R.y + 62 + i * 40;
    text(ctx, k, R.x + 24, yy, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.6)' });
    text(ctx, v, R.x + R.w - 24, yy, { size: 14.5, family: 'mono', weight: 600, color: col, align: 'right' });
    line(ctx, R.x + 24, yy + 13, R.x + R.w - 24, yy + 13, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });
  text(ctx, 'Düzgün uyarım: ilk yan lob −13,2 dB · ızgara lobu için d ≤ λ/(1+|sinφ₀|)', R.x + 24, R.y + R.h - 16, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.56)' });
  void u; void gratingLobeLimitD;
}

// ===========================================================================
// SAHNE 4 — Yakın Alan, Uzak Alan ve Ölçüm
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Yakın Alan, Uzak Alan ve Ölçüm', 'D = 1 m anten, 10 GHz (λ = 3 cm): reaktif yakın alan < 3,6 m, Fresnel 3,6–66,7 m, Fraunhofer > 66,7 m.');
  const Dm = 1, f = 10e9, lam = C0 / f;
  const rReact = 0.62 * Math.sqrt(Math.pow(Dm, 3) / lam); // 3.58 m
  const rFar = (2 * Dm * Dm) / lam; // 66.7 m
  const rProbe = Math.pow(10, lerp(Math.log10(1), Math.log10(200), mod(t * 0.06, 1)));
  const region = rProbe < rReact ? 'Reaktif yakın alan' : rProbe < rFar ? 'Fresnel bölgesi' : 'Fraunhofer (uzak alan)';
  const phaseErrDeg = ((Math.PI * Dm * Dm) / (4 * lam * rProbe)) * (180 / Math.PI);

  // Üst: mesafe ekseni
  const P = { x: 80, y: 212, w: 1440, h: 262 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'ANTEN BÖLGELERİ  ·  D = 1 m · f = 10 GHz · λ = 3 cm', P.x + 24, P.y + 32, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 0.7 });
  const ax0 = P.x + 110, ax1 = P.x + P.w - 60, ay = P.y + 124;
  const xOf = (r) => ax0 + (Math.log10(r) / Math.log10(250)) * (ax1 - ax0);
  // bölge bantları
  const bands = [
    [0.7, rReact, 'REAKTİF YAKIN', '#fb7185'],
    [rReact, rFar, 'FRESNEL', '#fbbf24'],
    [rFar, 250, 'FRAUNHOFER (UZAK ALAN)', '#34d399'],
  ];
  bands.forEach(([r0, r1, lab, col]) => {
    const x0 = xOf(r0), x1 = xOf(r1);
    roundRect(ctx, x0, ay - 16, x1 - x0 - 3, 32, 9); ctx.fillStyle = withAlpha(col, 0.2); ctx.fill();
    ctx.strokeStyle = withAlpha(col, 0.45); ctx.lineWidth = 1.2; ctx.stroke();
    text(ctx, lab, (x0 + x1) / 2, ay + 1, { size: 10.4, family: 'mono', weight: 700, color: col, align: 'center', baseline: 'middle' });
  });
  // tikler
  [1, 3.58, 10, 66.7, 100, 250].forEach((r) => {
    const px = xOf(r);
    line(ctx, px, ay + 18, px, ay + 28, { color: 'rgba(255,255,255,0.35)', lw: 1.2 });
    text(ctx, `${fmt(r, r < 10 ? 2 : 1)} m`, px, ay + 44, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.58)', align: 'center' });
  });
  // anten ve dalga cepheleri
  const antX = P.x + 54;
  line(ctx, antX, ay - 42, antX, ay + 42, { color: a, lw: 4 });
  text(ctx, 'ANTEN', antX, ay - 54, { size: 9.6, family: 'mono', weight: 700, color: a, align: 'center' });
  for (let k = 0; k < 12; k++) {
    const rpx = 60 + mod(t * 55 + k * 46, 560);
    const rr = 10 + rpx * 0.28; // eğrilik yarıçapı görsel
    const curve = 26 * Math.exp(-rpx / 220);
    ctx.beginPath();
    const px = antX + rpx;
    ctx.moveTo(px, ay - 46); ctx.quadraticCurveTo(px + curve, ay, px, ay + 46);
    ctx.strokeStyle = withAlpha(k % 2 ? a : b, 0.48 * (1 - rpx / 640)); ctx.lineWidth = 1.8; ctx.stroke();
    void rr;
  }
  // prob imleci
  const prX = xOf(rProbe);
  line(ctx, prX, ay - 56, prX, ay + 62, { color: '#fff', lw: 1.6, alpha: 0.75 });
  glowDot(ctx, prX, ay, 5.5, '#fff', 14, 1);
  tag(ctx, clamp(prX + 10, P.x + 10, P.x + P.w - 230), ay - 64, `r = ${fmt(rProbe, rProbe < 10 ? 2 : 1)} m · ${region}`, { color: '#07101a', bg: '#f7fafe', size: 10.4, weight: 700, upper: false, padX: 8, padY: 4 });
  // okuma çipleri
  const chips = [
    [`r_FF = 2D²/λ = ${fmt(rFar, 1)} m`, '#34d399'],
    [`reaktif sınır 0,62√(D³/λ) = ${fmt(rReact, 2)} m`, '#fb7185'],
    [`faz hatası = πD²/(4λr) = ${fmt(phaseErrDeg, phaseErrDeg > 90 ? 0 : 1)}°`, '#fbbf24'],
    ['Fraunhofer sınırında faz hatası 22,5°', a],
  ];
  chips.forEach(([s, col], i) => {
    const bx = P.x + 24 + i * 356, by = P.y + P.h - 22;
    tag(ctx, bx, by, s, { color: '#07101a', bg: col, size: 9.8, weight: 700, upper: false, padX: 8, padY: 4.5 });
    void i;
  });

  // Alt sol: yankısız oda foto
  photoWithCredit(ctx, 'img/history/anechoic.webp', 80, 492, 720, 240, 'Daniel Wong-McSweeney · CC BY 4.0', {
    accent: a, t, alignY: 0.5, kenBurns: 0.045, badge: 'YANKISIZ ODA', caption: 'Soğurucu piramitler yansımaları −40 dB altına indirir',
  });

  // Alt sağ: ölçüm yöntemleri
  const R = { x: 820, y: 492, w: 700, h: 240 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'UZAK ALAN ÖLÇÜM YÖNTEMLERİ', R.x + 24, R.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 0.8 });
  const methods = [
    ['DOĞRUDAN SAHA', 'Yeterli mesafe varsa anten uzak alan bölgesinde taranır. 1,2 m çanak @ 12 GHz → r_FF ≈ 115 m.'],
    ['YAKIN ALAN TARAMASI', 'Anten yüzeyine yakın düzlemsel tarama yapılır; alanlar Fourier dönüşümüyle uzak alan desenine çevrilir.'],
    ['KOMPAKT ARALIK (CATR)', 'İki yansıtıcıyla düzlem dalga oluşturulur; kısa odada büyük antenlerin uzak alanı ölçülür.'],
  ];
  methods.forEach(([ti, sub], i) => {
    const yy = R.y + 54 + i * 58;
    roundRect(ctx, R.x + 24, yy + 4, 4, 40, 2); ctx.fillStyle = [a, '#fbbf24', '#34d399'][i]; ctx.fill();
    text(ctx, ti, R.x + 40, yy + 16, { size: 10.2, family: 'mono', weight: 700, color: [a, '#fbbf24', '#34d399'][i], ls: 0.4 });
    D.paragraph(ctx, sub, R.x + 40, yy + 34, R.w - 64, { size: 10.6, weight: 500, color: 'rgba(214,228,247,0.76)', lh: 1.42, maxLines: 2 });
  });
  void u;
}

// ===========================================================================
// SAHNE 5 — Polarizasyon, Empedans ve Besleme
// ===========================================================================
const POL_MODES = [
  { name: 'Doğrusal (dikey)', ar: null, col: '#7cc4ff', desc: 'E vektörü sabit yönde salınır.' },
  { name: 'Doğrusal (yatay)', ar: null, col: '#38bdf8', desc: 'Yatay dipole uygun doğrusal polarizasyon.' },
  { name: 'Dairesel (RHCP)', ar: 1, col: '#b48cff', desc: 'İki dik bileşen 90° faz farkı; eksen oranı 1 (0 dB).' },
  { name: 'Eliptik (AR = 2)', ar: 2, col: '#f472b6', desc: 'Eksen oranı 2 → 6 dB; eliptik yörünge.' },
];

function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Polarizasyon, Empedans ve Besleme', 'Polarizasyon uyuşmazlığı kayıp getirir: 45° → 3 dB, 90° → pratikte tam kayıp. Dairesel anten doğrusalla 3 dB’ye çalışır.');
  const idx = Math.floor(t / 3.0) % POL_MODES.length;
  const mode = POL_MODES[idx];
  const thDeg = 90 * (0.5 - 0.5 * Math.cos(t * 0.45));
  const lossDb = polMismatchLossDb(thDeg);

  // Sol: dalga + polar yörünge
  const P = { x: 80, y: 212, w: 760, h: 348 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'E ALAN VEKTÖRÜ  ·  YAYILMA YÖNÜ →', P.x + 24, P.y + 32, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 0.7 });
  const wx0 = P.x + 52, wx1 = P.x + 470, wy = P.y + 178;
  line(ctx, wx0, wy, wx1 + 16, wy, { color: 'rgba(255,255,255,0.16)', lw: 1.4 });
  const amp = 66;
  const modeIdx = idx;
  // eksenler: y dikey, x yatay (derinlik hissi için 45° eğik)
  for (let k = 0; k <= 24; k++) {
    const uu = k / 24, px = lerp(wx0, wx1, uu);
    const ph = TAU * 3 * uu - t * 4.2;
    let ex, ey;
    if (modeIdx === 0) { ex = 0; ey = Math.sin(ph); }
    else if (modeIdx === 1) { ex = Math.sin(ph); ey = 0; }
    else if (modeIdx === 2) { ex = Math.sin(ph); ey = Math.cos(ph); }
    else { ex = 0.55 * Math.sin(ph); ey = Math.cos(ph); }
    // x bileşeni eğik çizgi olarak çizilsin (derinlik)
    const dx = ex * amp * 0.55, dy = ey * amp;
    if (k % 2 === 0) {
      line(ctx, px, wy, px + dx, wy - dy, { color: withAlpha(mode.col, 0.72), lw: 2.2 });
      circle(ctx, px + dx, wy - dy, 2.6, { fill: mode.col });
    }
  }
  // yörünge izi (sağ uçta xy projeksiyon)
  const cxT = P.x + 594, cyT = P.y + 176, radT = 74;
  circle(ctx, cxT, cyT, radT, { fill: 'rgba(5,10,20,0.55)', stroke: 'rgba(255,255,255,0.14)', lw: 1.2 });
  line(ctx, cxT - radT, cyT, cxT + radT, cyT, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  line(ctx, cxT, cyT - radT, cxT, cyT + radT, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  // eksen oranı görsel
  const rxE = mode.ar ? radT * (mode.ar === 1 ? 0.55 : 0.42) : modeIdx === 1 ? 0.42 : 0.0;
  const ryE = mode.ar ? radT * (mode.ar === 1 ? 0.55 : 0.84) : modeIdx === 1 ? 0 : 0.84;
  if (modeIdx === 0) line(ctx, cxT, cyT - radT * 0.84, cxT, cyT + radT * 0.84, { color: mode.col, lw: 2.4 });
  else if (modeIdx === 1) line(ctx, cxT - radT * 0.84, cyT, cxT + radT * 0.84, cyT, { color: mode.col, lw: 2.4 });
  else {
    ctx.beginPath(); ctx.ellipse(cxT, cyT, rxE, ryE, 0, 0, TAU);
    ctx.strokeStyle = mode.col; ctx.lineWidth = 2.4; ctx.stroke();
    const ang = t * 3.2;
    const vx = rxE * Math.cos(ang), vy = -ryE * Math.sin(ang);
    line(ctx, cxT, cyT, cxT + vx, cyT + vy, { color: withAlpha('#fff', 0.7), lw: 1.6 });
    glowDot(ctx, cxT + vx, cyT + vy, 4.6, '#fff', 10, 1);
  }
  text(ctx, mode.name, P.x + 24, P.y + P.h - 24, { size: 13.5, family: 'display', weight: 600, color: mode.col });
  text(ctx, `eksen oranı: ${mode.ar ? `${mode.ar} (${fmt(20 * Math.log10(mode.ar), 1)} dB)` : '∞ (doğrusal)'}`, P.x + P.w - 24, P.y + P.h - 24, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.7)', align: 'right' });

  // Sağ üst: mismatch loss
  const R = { x: 860, y: 212, w: 660, h: 320 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'POLARİZASYON UYUMSUZLUĞU:  PL = 20 log|cos θ|', R.x + 24, R.y + 32, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 0.6 });
  const gx0 = R.x + 70, gx1 = R.x + 420, gy0 = R.y + 66, gy1 = R.y + R.h - 54;
  const px = (deg) => gx0 + (deg / 90) * (gx1 - gx0);
  const py = (db) => gy0 + clamp(-db / 30, 0, 1) * (gy1 - gy0);
  for (let db = 0; db >= -30; db -= 10) {
    line(ctx, gx0, py(db), gx1, py(db), { color: 'rgba(255,255,255,0.06)', lw: 1 });
    text(ctx, db === 0 ? '0' : `−${Math.abs(db)}`, gx0 - 10, py(db) + 4, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  }
  [0, 30, 45, 60, 90].forEach((deg) => {
    line(ctx, px(deg), gy0, px(deg), gy1, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    text(ctx, `${deg}°`, px(deg), gy1 + 20, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  });
  ctx.beginPath();
  for (let i = 0; i <= 180; i++) {
    const deg = (i / 180) * 89.5;
    const db = Math.max(-30, 20 * Math.log10(Math.max(0.01, Math.cos((deg * Math.PI) / 180))));
    const qx = px(deg), qy = py(db);
    if (i === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
  }
  ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 2.8; ctx.shadowColor = '#fb7185'; ctx.shadowBlur = 10; ctx.stroke(); ctx.shadowBlur = 0;
  line(ctx, px(thDeg), gy0, px(thDeg), gy1, { color: 'rgba(255,255,255,0.45)', lw: 1.2, dash: [4, 4] });
  glowDot(ctx, px(thDeg), py(Math.max(-30, lossDb)), 5.2, '#fff', 12, 1);
  text(ctx, `θ = ${fmt(thDeg, 0)}°`, gx0, R.y + R.h - 14, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.62)' });
  // okuma kartları sağ
  const vals = [['Uyumsuzluk kaybı', `${fmt(lossDb, 2)} dB`, '#fb7185'], ['45° dönmede', '−3,01 dB', '#fbbf24'], ['Dairesel ↔ doğrusal', '−3,01 dB', b], ['Sağ ↔ sol dairesel', '> 20 dB yalıtım', '#34d399']];
  vals.forEach(([k, v, col], i) => {
    const bx = R.x + 446, by = R.y + 62 + i * 58;
    text(ctx, k, bx, by, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.55)' });
    text(ctx, v, bx, by + 24, { size: 15, family: 'mono', weight: 600, color: col });
  });

  // Sağ alt: besleme & notlar
  const B = { x: 860, y: 550, w: 660, h: 182 };
  panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.16), r: 20 });
  text(ctx, 'EMPEDANS, BALUN VE KARŞILIKLI KUPLAJ', B.x + 24, B.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.7 });
  // balun küçük şema
  const sx = B.x + 60, sy = B.y + 102;
  line(ctx, sx, sy, sx + 50, sy, { color: 'rgba(226,238,254,0.55)', lw: 3 });
  circle(ctx, sx + 58, sy, 16, { fill: 'none', stroke: withAlpha('#34d399', 0.7), lw: 2 });
  line(ctx, sx + 58, sy - 16, sx + 58, sy + 16, { color: withAlpha('#34d399', 0.6), lw: 1.6 });
  line(ctx, sx + 74, sy - 10, sx + 116, sy - 10, { color: '#fbbf24', lw: 2.6 });
  line(ctx, sx + 74, sy + 10, sx + 116, sy + 10, { color: '#fbbf24', lw: 2.6 });
  line(ctx, sx + 116, sy - 10, sx + 116, sy - 38, { color: '#fbbf24', lw: 2.6 });
  line(ctx, sx + 116, sy + 10, sx + 116, sy + 38, { color: '#fbbf24', lw: 2.6 });
  text(ctx, 'dengesiz', sx + 8, sy + 38, { size: 9, family: 'mono', color: 'rgba(206,222,244,0.58)' });
  text(ctx, 'balun', sx + 58, sy + 38, { size: 9, family: 'mono', color: '#34d399', align: 'center' });
  text(ctx, 'dengeli', sx + 90, sy + 56, { size: 9, family: 'mono', color: '#fbbf24' });
  const notes2 = [
    'Besleme noktası empedansı dipolde konuma ve çevreye bağlıdır.',
    'Dairesel polarizasyon uydu izlerinde Faraday dönmesine dayanıklıdır.',
    'Yakın yerleşimli elemanlar karşılıklı kuplajla deseni ve empedansı bozar.',
  ];
  notes2.forEach((s, i) => {
    circle(ctx, B.x + 252, B.y + 74 + i * 32, 2.8, { fill: i === 1 ? '#f472b6' : a });
    text(ctx, s, B.x + 264, B.y + 78 + i * 32, { size: 11.2, family: 'body', weight: 500, color: 'rgba(214,228,247,0.78)', maxWidth: B.w - 286 });
  });
  void u;
}

export function renderCh06(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else if (E.sceneIndex === 3) scene4(E);
  else scene5(E);
}
