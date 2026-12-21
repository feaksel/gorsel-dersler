// Bölüm 12 — Vaka: Bir Kartın Doğuşu (4 sahne)
import * as D from '../engine/draw.js';
import * as P from '../engine/pcb.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// ===========================================================================
// SAHNE 1 — Gereksinim: Ne Yapmalı?
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Gereksinim: Ne Yapmalı?', 'Örnek vaka: USB-C ile beslenen, 40 × 30 mm, dört katmanlı bir sensör kartı. Net gereksinimler tüm tasarım kararlarının çerçevesidir.');
  const c = clock;

  // Sol: sistem blok diyagramı
  D.panel(ctx, 60, 200, 760, 490, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, 'SİSTEM MİMARİSİ — BEŞ BLOK', { color: '#07120a', bg: a, size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.6 });
  const blocks = [
    { x: 100, y: 330, w: 144, h: 88, t: 'USB-C', s: '5 V giriş + veri', col: b },
    { x: 326, y: 268, w: 158, h: 80, t: 'GÜÇ', s: 'LDO 3V3 · buck 1V2', col: '#fb7185' },
    { x: 326, y: 430, w: 158, h: 80, t: 'MCU', s: '64 pin · 1,2 V çekirdek', col: a },
    { x: 590, y: 330, w: 158, h: 88, t: 'SENSÖR', s: 'I2C · 3V3', col: '#a78bfa' },
    { x: 590, y: 470, w: 158, h: 74, t: 'SWD', s: 'programlama', col: '#fbbf24' },
  ];
  // bağlantılar
  const links = [
    [[244, 356], [300, 356], [300, 308], [326, 308]], // USB → güç
    [[244, 392], [286, 392], [286, 470], [326, 470]], // USB → MCU veri
    [[405, 348], [405, 430]], // güç → MCU
    [[484, 470], [540, 470], [540, 374], [590, 374]], // MCU → sensör
    [[484, 492], [530, 492], [530, 506], [590, 506]], // MCU → SWD
  ];
  links.forEach((pts, i) => {
    P.strokePolyline(ctx, pts, { color: withAlpha('#9fb4cc', 0.6), lw: 2.4, progress: ep(u, 0.08 + i * 0.05, 0.3 + i * 0.05) });
    P.flowAlong(ctx, pts, c, { count: 2, speed: 0.3 + i * 0.02, color: i < 3 ? '#fff' : '#d9ccff', size: 3.2, alpha: ep(u, 0.25 + i * 0.04, 0.4 + i * 0.04), offset: i * 0.17 });
  });
  blocks.forEach((bk, i) => {
    const ap = ep(u, 0.04 + i * 0.06, 0.22 + i * 0.06);
    D.panel(ctx, bk.x, bk.y, bk.w, bk.h, { fill: D.mix('#08101c', bk.col, 0.09), stroke: withAlpha(bk.col, 0.5), r: 12, alpha: 0.3 + 0.7 * ap });
    D.text(ctx, bk.t, bk.x + bk.w / 2, bk.y + 34, { size: 16, family: 'display', weight: 600, color: bk.col, align: 'center', alpha: 0.3 + 0.7 * ap });
    D.text(ctx, bk.s, bk.x + bk.w / 2, bk.y + 58, { size: 10.4, family: 'mono', color: 'rgba(218,232,248,0.72)', align: 'center', alpha: 0.3 + 0.7 * ap });
  });
  // özet şerit
  D.panel(ctx, 84, 590, 712, 80, { fill: 'rgba(5,10,18,0.66)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
  D.text(ctx, 'KART: 40 × 30 mm · 4 katman · 1,6 mm · FR-4 · ilk parti 100 adet', 102, 622, { size: 12, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.text(ctx, 'USB 2.0 HS (480 Mbit/s, 90 Ω) · I2C sensör · SWD · 5 V giriş', 102, 648, { size: 11.4, family: 'mono', color: 'rgba(214,228,246,0.66)' });

  // Sağ: gereksinim kartları
  D.panel(ctx, 844, 200, 696, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'GEREKSİNİM LİSTESİ', 868, 236, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const reqs = [
    ['R1', 'Besleme', '5 V USB-C → 3,3 V (LDO) ve 1,2 V (buck) rayları', '#fb7185'],
    ['R2', 'Veri', 'USB 2.0 HS: 90 Ω diferansiyel çift, uzunluk eşlemeli', '#a78bfa'],
    ['R3', 'Sensör', 'I2C (SDA/SCL) + kesme hattı, 3V3', b],
    ['R4', 'Programlama', 'SWD konnektörü (SWDIO, SWCLK, NRST, GND, 3V3)', '#fbbf24'],
    ['R5', 'Mekanik', '40 × 30 mm, 1,6 mm kalınlık, montaj deliği yok', '#94a3b8'],
    ['R6', 'Üretim', '4 katman, min 0,15 mm iz/boşluk, ilk parti 100 adet', a],
  ];
  reqs.forEach(([no, k, d, col], i) => {
    const y = 258 + i * 64;
    const ap = ep(u, 0.05 + i * 0.06, 0.23 + i * 0.06);
    const ok = ep(u, 0.3 + i * 0.07, 0.4 + i * 0.07) > 0.5;
    D.panel(ctx, 868, y, 648, 54, { fill: D.mix('#08101c', col, 0.06), stroke: withAlpha(col, 0.3), r: 11, alpha: 0.3 + 0.7 * ap });
    D.text(ctx, no, 886, y + 23, { size: 12, family: 'mono', weight: 700, color: col, alpha: 0.3 + 0.7 * ap });
    D.text(ctx, k, 924, y + 23, { size: 12.2, family: 'body', weight: 700, color: '#f5f9fe', alpha: 0.3 + 0.7 * ap });
    D.text(ctx, d, 924, y + 42, { size: 10.8, family: 'body', color: 'rgba(218,232,248,0.72)', alpha: 0.3 + 0.7 * ap, maxWidth: 510 });
    D.circle(ctx, 1490, y + 27, 10, { fill: withAlpha('#4ade80', ok ? 0.18 : 0.04), stroke: withAlpha('#4ade80', ok ? 0.7 : 0.2), lw: 1.3 });
    if (ok) { ctx.save(); ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1485, y + 27); ctx.lineTo(1489, y + 31); ctx.lineTo(1495, y + 23); ctx.stroke(); ctx.restore(); }
  });
  // onay sayacı
  const met = 2 + Math.floor(mod(c * 0.5, 4));
  D.panel(ctx, 868, 650, 648, 28, { fill: 'rgba(163,230,53,0.07)', stroke: 'rgba(163,230,53,0.24)', r: 8 });
  D.text(ctx, 'Gereksinimler dondurulmadan şema çizilmez: kapsam netliği = hız.', 1192, 668, { size: 10.6, family: 'mono', color: a, align: 'center' });
}

// ===========================================================================
// SAHNE 2 — Şemadan Stackup’a ve Yerleşime
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Şemadan Stackup’a ve Yerleşime', 'Beş blok şemadan netlist’e, oradan dört katmanlı yığına ve nihayet kart üzerindeki son yerlerine akar.');
  const c = clock;

  // Üst: üç aşamalı akış
  const stageW = 440, gap = 48, sx0 = 70, sy0 = 200, sh = 270;
  const stages = ['1 · ŞEMA', '2 · STACKUP', '3 · YERLEŞİM'];
  stages.forEach((st, i) => {
    const x = sx0 + i * (stageW + gap);
    D.panel(ctx, x, sy0, stageW, sh, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.tag(ctx, x + 20, sy0 + 28, st, { color: '#06100a', bg: i === 0 ? b : i === 1 ? '#fbbf24' : a, size: 10.5, weight: 700, padX: 9, padY: 4.5, upper: true, ls: 0.6 });
    if (i < 2) P.flowArrow(ctx, x + stageW + 6, sy0 + sh / 2, x + stageW + gap - 8, sy0 + sh / 2, c, { color: a, lw: 2.6, count: 2, dash: [5, 6], head: 9 });
  });
  // 1. Şema: mini bloklar
  const x1 = sx0;
  [['USB-C', 108, 300, b], ['GÜÇ', 228, 300, '#fb7185'], ['MCU', 108, 364, a], ['SENSÖR', 228, 364, '#a78bfa'], ['SWD', 168, 428, '#fbbf24']].forEach(([nm, bx, by, col], i) => {
    D.panel(ctx, x1 + bx, sy0 + by - 270, 112, 46, { fill: D.mix('#08101c', col, 0.1), stroke: withAlpha(col, 0.45), r: 8, alpha: 0.35 + 0.65 * ep(u, 0.04 + i * 0.04, 0.2 + i * 0.04) });
    D.text(ctx, nm, x1 + bx + 56, sy0 + by - 243, { size: 11, family: 'mono', weight: 700, color: col, align: 'center' });
  });
  // 2. Stackup: 4 katman izometrik
  const x2 = sx0 + stageW + gap;
  const slabDefs = [
    { n: 'L1 SİNYAL', col: '#a3e635', face: '#12301b' },
    { n: 'L2 GND', col: '#5ad7e8', face: '#0d3a49' },
    { n: 'L3 PWR', col: '#fbbf24', face: '#4a370c' },
    { n: 'L4 SİNYAL', col: '#a3e635', face: '#12301b' },
  ];
  slabDefs.forEach((sl, k) => {
    const yy = sy0 + 212 - k * 40;
    P.isoSlab(ctx, x2 + 96, yy, 180, 70, 8, { face: sl.face, edge: '#0a1310', stroke: withAlpha(sl.col, 0.7), lw: 1.3, alpha: 0.35 + 0.65 * ep(u, 0.08 + k * 0.04, 0.26 + k * 0.04) });
    D.circle(ctx, x2 + 318, yy - 22, 4.5, { fill: sl.col });
    D.text(ctx, sl.n, x2 + 332, yy - 18, { size: 10.5, family: 'mono', weight: 700, color: sl.col });
  });
  D.text(ctx, '1,6 mm · FR-4 Dk 4,3 · prepreg 0,20 mm', x2 + 220, sy0 + 246, { size: 10.3, family: 'mono', color: 'rgba(214,228,246,0.62)', align: 'center' });

  // 3. Yerleşim: mini kart
  const x3 = sx0 + 2 * (stageW + gap);
  const bx3 = x3 + 46, by3 = sy0 + 54, bw3 = 348, bh3 = 172;
  P.board(ctx, bx3, by3, bw3, bh3, { color: a, fill: '#0a1f15', r: 10, holes: false, lw: 1.4 });
  // bileşenler hedefe kayar
  const settle = ep(u, 0.16, 0.52);
  const comps = [
    { n: 'USB-C', x: bx3 + 30, y: by3 + bh3 - 20, w: 24, h: 44, col: b, dx: -60 },
    { n: 'MCU', x: bx3 + 176, y: by3 + 92, w: 58, h: 58, col: a, dx: 40 },
    { n: 'LDO', x: bx3 + 96, y: by3 + 132, w: 34, h: 22, col: '#fb7185', dx: 50 },
    { n: 'C1', x: bx3 + 150, y: by3 + 70, w: 14, h: 8, col: '#f6d36b', dx: 70 },
    { n: 'C2', x: bx3 + 196, y: by3 + 70, w: 14, h: 8, col: '#f6d36b', dx: 60 },
    { n: 'SENSÖR', x: bx3 + 288, y: by3 + 96, w: 38, h: 32, col: '#a78bfa', dx: -30 },
    { n: 'Y1', x: bx3 + 176, y: by3 + 42, w: 26, h: 14, col: '#fbbf24', dx: -50 },
  ];
  comps.forEach((cp, i) => {
    const px = cp.x + cp.dx * (1 - settle), py = cp.y + (i % 2 ? 26 : -22) * (1 - settle);
    D.roundRect(ctx, px - cp.w / 2, py - cp.h / 2, cp.w, cp.h, 4); ctx.fillStyle = '#08101b'; ctx.fill();
    ctx.strokeStyle = withAlpha(cp.col, 0.75); ctx.lineWidth = 1.5; ctx.stroke();
    D.text(ctx, cp.n, px, py + 3, { size: cp.w > 40 ? 9 : 6.8, family: 'mono', weight: 700, color: cp.col, align: 'center' });
  });
  D.text(ctx, 'decoupling pin yanında · kristal MCU yanında', x3 + 220, sy0 + 246, { size: 10.3, family: 'mono', color: 'rgba(214,228,246,0.62)', align: 'center' });

  // Alt sol: gerçek EDA ekranı
  D.photoCard(ctx, 'img/history/eda-layout.webp', 70, 490, 600, 200, {
    t: c, accent: b, badge: 'GERÇEK EDA', caption: 'Horizon EDA: tamamlanmış PCB yerleşimi · Kleinesfilmröllchen, CC0', r: 16, alignY: 0.45,
  });

  // Alt sağ: karar özeti
  D.panel(ctx, 700, 490, 840, 200, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
  D.text(ctx, 'VAKA KARARLARI', 724, 520, { size: 11, family: 'mono', weight: 600, color: a, ls: 1 });
  const decisions = [
    ['Yığın', 'L1 SİNYAL / L2 GND / L3 PWR / L4 SİNYAL', a],
    ['50 Ω mikroşerit', '0,20 mm prepreg üzerinde w ≈ 0,335 mm', '#fbbf24'],
    ['90 Ω USB çifti', 'w 0,25 mm · s 0,15 mm · eşleme ± 0,2 mm', '#a78bfa'],
    ['Decoupling', 'Her güç pinine 100 nF; LDO çıkışına 10 µF', b],
    ['Maliyet dengesi', '4 katman: sinyal bütünlüğü + düşük maliyet', '#4ade80'],
  ];
  decisions.forEach(([k, v, col], i) => {
    const y = 552 + i * 27;
    const ap = ep(u, 0.14 + i * 0.05, 0.3 + i * 0.05);
    D.circle(ctx, 730, y - 4, 4, { fill: col, alpha: 0.35 + 0.65 * ap });
    D.text(ctx, k, 744, y, { size: 11.4, family: 'mono', weight: 700, color: col, alpha: 0.35 + 0.65 * ap });
    D.text(ctx, v, 908, y, { size: 11.4, family: 'body', color: 'rgba(222,234,248,0.82)', alpha: 0.35 + 0.65 * ap, maxWidth: 610 });
  });
}

// ===========================================================================
// SAHNE 3 — Yönlendirme: 90 Ω USB, Dönüş ve PDN
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Yönlendirme: 90 Ω USB, Dönüş ve PDN', 'Önce güç, sonra 90 Ω USB çifti, dönüş viası ve decoupling: vaka kartı adım adım yönlendiriliyor.');
  const c = clock;

  // Sol: büyük kart görünümü
  const bx = 60, by = 200, bw = 960, bh = 490;
  P.board(ctx, bx, by, bw, bh, { color: a, fill: '#0a1f15', r: 20, lw: 2 });
  P.miniGrid(ctx, bx + 24, by + 24, bw - 48, bh - 48, { step: 28, color: 'rgba(163,230,53,0.06)' });
  const rp = ep(u, 0.05, 0.55);
  // konumlar (kart koordinatları)
  const J = [150, 470], U1 = [470, 420], U2 = [300, 590], Y1 = [470, 290], CS = [[552, 356], [552, 386], [552, 416]], SENS = [760, 580], J2 = [820, 290];
  // --- güç hatları (geniş, kırmızı/turuncu) ---
  const pwr1 = [[J[0], J[1] - 40], [240, 470], [240, 560], [276, 592]];
  const pwr2 = [[324, 590], [360, 590], [388, 558], [388, 480], [430, 452], [U1[0] - 30, 438]];
  const pwr3 = [[J[0] + 10, J[1] - 54], [260, 340], [390, 340], [470, 300]];
  [[pwr1, '#fb7185'], [pwr2, '#f6b64e'], [pwr3, '#fb7185']].forEach(([pts, col], i) => {
    const pr = clamp(rp * 1.6 - i * 0.16, 0, 1);
    P.strokePolyline(ctx, pts, { color: withAlpha(col, 0.24), lw: 16, progress: pr });
    P.strokePolyline(ctx, pts, { color: col, lw: 6, glow: 8, progress: pr });
    if (pr >= 1) P.flowAlong(ctx, pts, c, { count: 3, speed: 0.24, color: '#fff', size: 3.6, offset: i * 0.2 });
  });
  // --- USB 2.0 diferansiyel çifti (90 Ω): J üst iki pininden U1 sol üst pinlerine ---
  const usbP = [[J[0] + 20, J[1] - 66], [260, 404], [340, 404], [376, 368], [420, 368], [440, 388], [U1[0] - 56, 388]];
  const usbN = [[J[0] + 20, J[1] - 50], [252, 420], [340, 420], [368, 392], [408, 392], [428, 410], [U1[0] - 56, 410]];
  const usbPr = ep(u, 0.2, 0.55);
  [usbP, usbN].forEach((pts, i) => {
    P.strokePolyline(ctx, pts, { color: withAlpha('#a78bfa', 0.25), lw: 10, progress: usbPr });
    P.strokePolyline(ctx, pts, { color: i ? '#7fe7f3' : '#c4b5fd', lw: 2.8, glow: 8, progress: usbPr });
    if (usbPr >= 1) P.flowAlong(ctx, pts, c, { count: 4, speed: 0.3, color: '#fff', size: 3.2, offset: i * 0.02 });
  });
  // dönüş viası (USB katman değiştirdiği noktada)
  P.via(ctx, 376, 368, { r: 6.5, t: c, color: '#f6d36b', alpha: ep(u, 0.42, 0.55) });
  P.via(ctx, 392, 384, { r: 6.5, t: c + 1, color: '#5ad7e8', alpha: ep(u, 0.46, 0.58) });
  // --- kristal (kısa) ---
  P.strokePolyline(ctx, [[470, 306], [470, 340], [480, 350]], { color: '#fbbf24', lw: 3, progress: rp });
  P.strokePolyline(ctx, [[498, 306], [498, 340], [486, 352]], { color: '#fbbf24', lw: 3, progress: rp });
  // --- I2C sensöre ---
  const i2c1 = [[U1[0] + 50, 440], [650, 470], [720, 540], [SENS[0] - 26, 568]];
  const i2c2 = [[U1[0] + 50, 456], [660, 486], [728, 556], [SENS[0] - 26, 584]];
  const i2cPr = ep(u, 0.34, 0.62);
  [i2c1, i2c2].forEach((pts, i) => {
    P.strokePolyline(ctx, pts, { color: withAlpha(b, 0.22), lw: 8, progress: i2cPr });
    P.strokePolyline(ctx, pts, { color: b, lw: 2.4, progress: i2cPr });
    if (i2cPr >= 1) P.flowAlong(ctx, pts, c, { count: 2, speed: 0.28, color: '#fff', size: 3, offset: i * 0.3 });
  });
  // --- bileşenler ---
  D.roundRect(ctx, J[0] - 30, J[1] - 56, 60, 112, 8); ctx.fillStyle = '#0d1826'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.75); ctx.lineWidth = 1.8; ctx.stroke();
  D.text(ctx, 'USB-C', J[0], J[1] + 4, { size: 11, family: 'mono', weight: 700, color: b, align: 'center' });
  P.chip(ctx, U1[0], U1[1], 112, 112, { color: a, label: 'U1', sub: 'MCU', pins: 6, font: 15, glow: 8 });
  P.chip(ctx, U2[0], U2[1], 66, 42, { color: '#fb7185', label: 'LDO', font: 10, pins: 3 });
  D.roundRect(ctx, Y1[0] - 24, Y1[1] - 14, 48, 28, 5); ctx.fillStyle = '#cbd5e1'; ctx.fill(); D.text(ctx, '8 MHz', Y1[0], Y1[1] + 4, { size: 9, family: 'mono', weight: 700, color: '#1a2230', align: 'center' });
  P.chip(ctx, SENS[0], SENS[1], 78, 60, { color: '#a78bfa', label: 'SENSÖR', font: 9, pins: 3 });
  D.roundRect(ctx, J2[0] - 26, J2[1] - 20, 52, 40, 6); ctx.fillStyle = '#0d1826'; ctx.fill(); ctx.strokeStyle = withAlpha('#fbbf24', 0.75); ctx.lineWidth = 1.6; ctx.stroke();
  D.text(ctx, 'SWD', J2[0], J2[1] + 4, { size: 10, family: 'mono', weight: 700, color: '#fbbf24', align: 'center' });
  // decoupling kondansatörleri (pin yanında)
  CS.forEach(([x, y], i) => {
    cn(ctx, x, y, i);
    D.line(ctx, x - 22, y, U1[0] + 56, y, { color: '#f6d36b', lw: 2, alpha: ep(u, 0.36, 0.5) });
  });
  function cn(ctx2, x, y, i) {
    ctx2.save(); ctx2.globalAlpha = ep(u, 0.34 + i * 0.04, 0.48 + i * 0.04);
    D.roundRect(ctx2, x - 12, y - 7, 24, 14, 3); ctx2.fillStyle = '#c9b48c'; ctx2.fill();
    ctx2.fillStyle = '#f6d36b'; ctx2.fillRect(x - 12, y - 7, 6, 14); ctx2.fillRect(x + 6, y - 7, 6, 14);
    ctx2.fillStyle = '#1a2230'; ctx2.fillRect(x - 5, y - 6, 10, 12);
    ctx2.restore();
  }
  // etiket rozetleri
  const badges = [
    ['90 Ω ± %10 · w 0,25 · s 0,15', 120, 244, '#a78bfa', 0.4],
    ['dönüş viası yanında', 400, 244, b, 0.5],
    ['decoupling pin yanında', 640, 310, '#f6d36b', 0.46],
    ['güç: geniş bakır', 104, 560, '#fb7185', 0.3],
  ];
  badges.forEach(([txt, x, y, col, dl]) => D.tag(ctx, x, y, txt, { color: '#07120a', bg: col, size: 9.8, weight: 700, padX: 8, padY: 4.5, alpha: ep(u, dl, dl + 0.12) }));

  // Sağ: yönlendirme kontrol listesi
  D.panel(ctx, 1044, 200, 496, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'VAKA — YÖNLENDİRME DENETİMİ', 1066, 236, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 0.9 });
  const checks = [
    ['Güç hatları geniş ve kısa', '5V / 3V3 / 1V2: 0,5–0,8 mm bakır'],
    ['USB çifti 90 Ω', 'w 0,25 · s 0,15 · eşleme ± 0,2 mm'],
    ['Dönüş viası yanda', 'Her sinyal viasına ≤ 1,5 mm toprak viası'],
    ['Decoupling pin dibinde', '100 nF: ≤ 2 mm · via kısa ve geniş'],
    ['Kristal korumalı', 'Kısa iz, altında toprak düzlemi, guard'],
    ['GND dökümü + dikiş', 'Kalan alanlar toprak; kenar via’ları'],
    ['DRC / DFM temiz', '0 hata · min 0,15 mm kurallar sağlandı'],
  ];
  checks.forEach(([k, d], i) => {
    const y = 262 + i * 54;
    const ap = ep(u, 0.12 + i * 0.06, 0.3 + i * 0.06);
    const ok = ep(u, 0.34 + i * 0.055, 0.44 + i * 0.055) > 0.5;
    D.panel(ctx, 1066, y, 452, 48, { fill: withAlpha('#4ade80', ok ? 0.06 : 0.02), stroke: withAlpha('#4ade80', ok ? 0.3 : 0.12), r: 10, alpha: 0.3 + 0.7 * ap });
    D.circle(ctx, 1088, y + 24, 9.5, { fill: withAlpha('#4ade80', ok ? 0.2 : 0.05), stroke: withAlpha('#4ade80', ok ? 0.7 : 0.22), lw: 1.3 });
    if (ok) { ctx.save(); ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1083, y + 24); ctx.lineTo(1087, y + 28); ctx.lineTo(1093, y + 20); ctx.stroke(); ctx.restore(); }
    D.text(ctx, k, 1108, y + 21, { size: 11.8, family: 'body', weight: 700, color: '#f4f8fd', alpha: 0.35 + 0.65 * ap });
    D.text(ctx, d, 1108, y + 38, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.62)', alpha: 0.35 + 0.65 * ap });
  });
  // alt özet
  D.panel(ctx, 1066, 644, 452, 32, { fill: 'rgba(163,230,53,0.07)', stroke: 'rgba(163,230,53,0.24)', r: 8 });
  D.text(ctx, 'DRC/DFM: 0 hata · üretim dosyaları hazır', 1292, 664, { size: 11, family: 'mono', weight: 700, color: a, align: 'center' });
}

// ===========================================================================
// SAHNE 4 — Üretim, Bring-up ve Dersler
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Üretim, Bring-up ve Dersler', 'Gerber ve CPL fabrikaya gider, kart dizilir, akım sınırlı ilk enerjiyle uyanır. İlk kartın dersi ikinci revizyona yazılır.');
  const c = clock;

  // Üst: akış çizelgesi
  const steps = [
    ['01', 'Üretim paketi', 'Gerber · matkap · BOM · CPL', b],
    ['02', 'Fabrika & panel', 'Kuplonla empedans doğrulama', '#fbbf24'],
    ['03', 'Dizgi & reflow', 'Şablon + pasta + fırın', '#a78bfa'],
    ['04', 'İlk enerji', 'Akım sınırlı bring-up', '#fb923c'],
    ['05', 'Doğrulama', 'Raylar, saat, USB-C HS', a],
  ];
  const cur = Math.min(4, Math.floor(mod(c * 0.45, 5.4)));
  steps.forEach(([no, ttl, d, col], i) => {
    const x = 60 + i * 296, y = 200, w = 272;
    const ap = ep(u, 0.03 + i * 0.07, 0.22 + i * 0.07);
    const on = i <= cur;
    D.panel(ctx, x, y, w, 92, { fill: D.mix('#08101c', col, i === cur ? 0.15 : on ? 0.07 : 0.02), stroke: withAlpha(col, i === cur ? 0.75 : on ? 0.34 : 0.16), r: 14, alpha: 0.3 + 0.7 * ap });
    D.circle(ctx, x + 28, y + 32, 15, { fill: i === cur ? col : withAlpha(col, 0.16), stroke: withAlpha(col, 0.65), lw: 1.4 });
    D.text(ctx, no, x + 28, y + 37, { size: 10.5, family: 'mono', weight: 700, color: i === cur ? '#07120a' : col, align: 'center' });
    D.text(ctx, ttl, x + 52, y + 30, { size: 13.5, family: 'body', weight: 700, color: '#f5f9fe' });
    D.text(ctx, d, x + 52, y + 50, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.66)' });
    // mini ilerleme
    D.roundRect(ctx, x + 18, y + 72, w - 36, 4, 2); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    D.roundRect(ctx, x + 18, y + 72, (w - 36) * clamp((cur + 0.5 - i) / 1, 0, 1), 4, 2); ctx.fillStyle = withAlpha(col, 0.9); ctx.fill();
    if (i < steps.length - 1) P.flowArrow(ctx, x + w + 2, y + 46, x + w + 22, y + 46, c, { color: col, lw: 1.8, count: 1, dash: [3, 4], head: 6 });
  });

  // Sol: üretilmiş kart + LED'ler yanıp söner
  const bx = 60, by = 318, bw = 520, bh = 250;
  P.board(ctx, bx, by, bw, bh, { color: a, fill: '#0a1f15', r: 18, lw: 2, holes: false });
  D.text(ctx, 'VAKA KARTI · REV B · SN 0007', bx + 20, by + 28, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.6)' });
  // bileşenler
  D.roundRect(ctx, bx + 22, by + 150, 34, 64, 6); ctx.fillStyle = '#0d1826'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.7); ctx.lineWidth = 1.6; ctx.stroke();
  D.text(ctx, 'USB-C', bx + 39, by + 186, { size: 8.6, family: 'mono', weight: 700, color: b, align: 'center' });
  P.chip(ctx, bx + 236, by + 128, 88, 88, { color: a, label: 'U1', sub: 'MCU', pins: 5, font: 13, glow: 6 });
  P.chip(ctx, bx + 144, by + 196, 46, 30, { color: '#fb7185', label: 'LDO', font: 8, pins: 0 });
  P.chip(ctx, bx + 390, by + 170, 58, 44, { color: '#a78bfa', label: 'SENS', font: 8, pins: 2 });
  // USB çifti
  P.strokePolyline(ctx, [[bx + 62, by + 166], [bx + 120, by + 166], [bx + 150, by + 136], [bx + 192, by + 136], [bx + 192, by + 110]], { color: '#c4b5fd', lw: 2.4 });
  P.strokePolyline(ctx, [[bx + 62, by + 174], [bx + 124, by + 174], [bx + 156, by + 144], [bx + 200, by + 144], [bx + 200, by + 110]], { color: '#7fe7f3', lw: 2.4 });
  P.flowAlong(ctx, [[bx + 62, by + 166], [bx + 120, by + 166], [bx + 150, by + 136], [bx + 192, by + 136], [bx + 192, by + 110]], c, { count: 3, speed: 0.34, color: '#fff', size: 3 });
  // durum LED'leri
  [['3V3', a, 0.0], ['1V2', '#f6d36b', 1.0], ['USB', b, 2.1]].forEach(([lb, col, ph], i) => {
    const lx = bx + 330 + i * 58, ly = by + 60;
    const on = 0.55 + 0.45 * Math.sin(c * 3 + ph);
    D.glowDot(ctx, lx, ly, 4.5, col, 12, 0.35 + 0.65 * on);
    D.text(ctx, lb, lx, ly + 20, { size: 9.5, family: 'mono', weight: 700, color: col, align: 'center' });
  });
  D.tag(ctx, bx + 420, by + 30, 'DOĞRULANDI', { color: '#06140a', bg: '#4ade80', size: 10, weight: 700, padX: 9, padY: 4.5, upper: true, ls: 0.6, alpha: ep(u, 0.6, 0.78) });

  // Orta: fotoğraf (tarihî fabrika)
  D.photoCard(ctx, 'img/history/factory-1973.webp', 604, 318, 430, 250, {
    t: c, accent: '#f6d36b', badge: 'ARŞİV · 1973', caption: 'Salora elektronik fabrikası, Salo (1973) · V. K. Hietanen, CC BY 4.0', r: 16, alignY: 0.5,
  });

  // Sağ: dersler ve revizyon
  D.panel(ctx, 1058, 318, 482, 250, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
  D.text(ctx, 'İLK KARTTAN ÖĞRENİLENLER', 1080, 348, { size: 11, family: 'mono', weight: 600, color: a, ls: 0.9 });
  const lessons = [
    ['Ders 1', 'ESD diyotlarını konnektöre 2 mm daha yaklaştır: kıstırma gerilimi 40 V düştü.'],
    ['Ders 2', 'U2 altındaki ped aralığını 0,1 mm artır: dizgide lehim köprüsü riski kalktı.'],
    ['Ders 3', 'USB eşlemesini ± 0,2 mm’de tut; göz açıklığı %68 → %74’e çıktı.'],
  ];
  lessons.forEach(([k, d], i) => {
    const y = 372 + i * 50;
    D.tag(ctx, 1080, y, k, { color: '#06140a', bg: i === 0 ? a : withAlpha(a, 0.85), size: 9.6, weight: 700, padX: 7, padY: 4, upper: true, ls: 0.5 });
    D.paragraph(ctx, d, 1142, y + 4, 380, { size: 10.8, color: 'rgba(222,234,248,0.8)', lh: 1.35, maxLines: 2 });
  });
  D.panel(ctx, 1080, 524, 438, 28, { fill: 'rgba(90,215,232,0.07)', stroke: 'rgba(90,215,232,0.24)', r: 8 });
  D.text(ctx, 'Rev B: üretime hazır · sonraki durak: pilot parti', 1299, 542, { size: 10.5, family: 'mono', weight: 600, color: b, align: 'center' });

  // Alt özet çubuğu
  D.panel(ctx, 60, 586, 1480, 84, { fill: 'rgba(5,10,18,0.7)', stroke: 'rgba(255,255,255,0.09)', r: 14 });
  const summary = [
    ['Şema → Netlist', '5 blok · ERC temiz'],
    ['Stackup', '4 katman · 1,6 mm · Dk 4,3'],
    ['Empedans', '90 Ω USB · 50 Ω tek uçlu'],
    ['Üretim', 'Gerber + BOM + CPL · kuplon'],
    ['Bring-up', '3,31 V / 1,19 V · 18 mV_pp · USB HS'],
  ];
  summary.forEach(([k, v], i) => {
    const x = 84 + i * 290;
    D.text(ctx, k, x, 620, { size: 10.5, family: 'mono', weight: 700, color: a, ls: 0.6 });
    D.text(ctx, v, x, 646, { size: 11.4, family: 'mono', weight: 500, color: 'rgba(232,242,254,0.86)', maxWidth: 274 });
    if (i < summary.length - 1) D.line(ctx, x + 274, 608, x + 274, 650, { color: 'rgba(255,255,255,0.09)', lw: 1 });
  });
}

export function renderCh12(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
