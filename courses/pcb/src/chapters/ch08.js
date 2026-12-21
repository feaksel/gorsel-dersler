// Bölüm 08 — Isı ve Güç Elektroniği Yerleşimi (4 sahne)
import * as D from '../engine/draw.js';
import * as P from '../engine/pcb.js';
import * as EM from '../engine/em.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const fmt = (n, d = 1) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d }).replace('-', '−');

// ===========================================================================
// SAHNE 1 — Isı Nereye Gider? Termal Direnç
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Isı Nereye Gider? Termal Direnç', 'Kayıp güç, birleşim noktasından kılıf, lehim, kart ve havaya doğru sıcaklık farkı yaratarak akar: ΔT = P · θ.');
  const c = clock;
  const Pw = 2, Ta = 50, thetaJA = 25;
  const Tj = Ta + Pw * thetaJA;

  // Sol: paket + PCB kesiti ve ısı akışı
  D.panel(ctx, 60, 200, 820, 490, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, 'ISI AKIŞI — BİRLEŞİMDEN ORTAMA', { color: '#1c0d04', bg: '#fb923c', size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.7 });
  const cx = 420;
  // ortam
  D.text(ctx, 'ORTAM 50 °C', 110, 288, { size: 11, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.6)' });
  // kılıf
  D.roundRect(ctx, cx - 120, 300, 240, 74, 8); ctx.fillStyle = '#131c28'; ctx.fill(); ctx.strokeStyle = withAlpha('#94a3b8', 0.6); ctx.lineWidth = 1.8; ctx.stroke();
  D.text(ctx, 'KILIF · case', cx + 132, 356, { size: 11.5, family: 'mono', weight: 600, color: '#cbd5e1' });
  // çip (die)
  const heat = 0.5 + 0.5 * Math.sin(c * 2.2);
  ctx.save(); ctx.shadowColor = '#fb923c'; ctx.shadowBlur = 18 + 12 * heat;
  D.roundRect(ctx, cx - 56, 318, 112, 36, 5); ctx.fillStyle = D.mix('#fb923c', '#fff0c8', 0.25 + 0.3 * heat); ctx.fill();
  ctx.restore();
  D.text(ctx, 'BİRLEŞİM (die) · Tj = 100 °C', cx, 292, { size: 11.5, family: 'mono', weight: 700, color: '#fdba74', align: 'center' });
  // lehim + pad
  D.roundRect(ctx, cx - 90, 374, 180, 10, 3); ctx.fillStyle = '#cbd5e1'; ctx.fill();
  D.text(ctx, 'lehim / TIM', cx + 100, 383, { size: 10, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.62)' });
  // PCB
  D.roundRect(ctx, 110, 398, 610, 76, 6); ctx.fillStyle = 'rgba(110,80,34,0.7)'; ctx.fill(); ctx.strokeStyle = 'rgba(240,214,165,0.3)'; ctx.lineWidth = 1.2; ctx.stroke();
  // bakır yayılım okları
  for (let i = 0; i < 7; i++) {
    const dir = i % 2 === 0 ? -1 : 1;
    const s = mod(c * 0.4 + i * 0.13, 1);
    const px = cx + dir * (30 + s * 240);
    const py = 414 + (i % 3) * 16;
    D.glowDot(ctx, px, py, 3.4, '#fdba74', 10, (1 - s) * 0.85);
  }
  D.text(ctx, 'PCB · FR-4 + bakır yayılım', 124, 444, { size: 11, family: 'mono', weight: 600, color: '#f0d6a5' });
  // konveksiyon dalgaları
  for (let i = 0; i < 5; i++) {
    const ph = mod(c * 0.5 + i / 5, 1);
    ctx.strokeStyle = withAlpha('#fb923c', (1 - ph) * 0.55);
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(200 + i * 110, 410 - ph * 40);
    ctx.quadraticCurveTo(210 + i * 110 + Math.sin(c * 2 + i) * 12, 390 - ph * 40, 200 + i * 110, 372 - ph * 40);
    ctx.stroke();
  }
  D.text(ctx, 'konveksiyon + ışıma → hava', 720, 500, { size: 11, family: 'mono', weight: 600, color: '#fdba74', align: 'right' });
  // alt: termal direnç zinciri (elektrik benzetmesi)
  const ry = 566;
  D.line(ctx, 120, ry, 800, ry, { color: 'rgba(255,255,255,0.12)', lw: 1.5, dash: [6, 6] });
  const nodes = [
    { x: 140, l: 'Tj', v: '100 °C', col: '#fb923c' },
    { x: 370, l: 'Tc', v: '87 °C', col: '#fbbf24' },
    { x: 590, l: 'T_kart', v: '74 °C', col: '#5ad7e8' },
    { x: 790, l: 'Ta', v: '50 °C', col: '#94a3b8' },
  ];
  nodes.forEach((n, i) => {
    D.circle(ctx, n.x, ry, 16, { fill: '#0a121e', stroke: n.col, lw: 2 });
    D.text(ctx, n.l, n.x, ry + 4, { size: 10.5, family: 'mono', weight: 700, color: n.col, align: 'center' });
    D.text(ctx, n.v, n.x, ry + 36, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(236,244,254,0.86)', align: 'center' });
    if (i < nodes.length - 1) {
      const x1 = n.x + 22, x2 = nodes[i + 1].x - 22;
      // direnç kıvrımı
      ctx.save(); ctx.strokeStyle = '#9fb4cc'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x1, ry); ctx.lineTo(x1 + 12, ry);
      for (let k = 0; k < 4; k++) ctx.lineTo(x1 + 12 + k * 14 + 7, ry + (k % 2 ? -9 : 9));
      ctx.lineTo(x2 - 12, ry); ctx.lineTo(x2, ry); ctx.stroke(); ctx.restore();
      D.text(ctx, ['θ_jc', 'θ_cs', 'θ_sa'][i], (x1 + x2) / 2, ry - 18, { size: 11, family: 'mono', weight: 700, color: '#cbd5e1', align: 'center' });
      P.flowAlong(ctx, [[x1, ry], [x2, ry]], c, { count: 2, speed: 0.4, color: '#fdba74', size: 3, offset: i * 0.2 });
    }
  });
  D.text(ctx, 'ΔT = P · θ   (elektrikteki V = I · R’nin ikizi)', 110, 654, { size: 13, family: 'mono', weight: 600, color: 'rgba(236,244,254,0.86)' });

  // Sağ: hesaplama + fotoğraf
  D.panel(ctx, 904, 200, 636, 240, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'ÖRNEK HESAP', 928, 234, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  D.text(ctx, 'Tj = Ta + P · θ_ja', 928, 276, { size: 22, family: 'mono', weight: 600, color: '#f5f9fe' });
  const calcRows = [
    ['Ortam sıcaklığı Ta', '50 °C'],
    ['Kayıp güç P', '2 W'],
    ['Termal direnç θ_ja', '25 K/W'],
    ['Birleşim Tj', `${fmt(Tj, 0)} °C`],
  ];
  calcRows.forEach(([k, v], i) => {
    const y = 314 + i * 30;
    D.text(ctx, k, 928, y, { size: 12, family: 'body', color: 'rgba(214,228,246,0.66)' });
    D.text(ctx, v, 1518, y, { size: 13, family: 'mono', weight: 700, color: i === 3 ? '#fb923c' : '#f4f8fd', align: 'right' });
  });
  D.text(ctx, '→ Tj = 50 + 2 × 25 = 100 °C (üst sınır 125–150 °C’nin altında)', 928, 426, { size: 10.4, family: 'mono', color: 'rgba(236,244,254,0.62)' });
  // fotoğraf
  D.photoCard(ctx, 'img/history/power-board.webp', 904, 460, 300, 230, {
    t: c, accent: '#fb923c', badge: 'GÜÇ KARTI', caption: 'Güç kartı: geniş bakır, yüksek sıcaklık · R. Electrician, CC0', r: 16, alignY: 0.5,
  });
  D.panel(ctx, 1224, 460, 316, 230, { fill: 'rgba(8,14,25,0.82)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
  D.text(ctx, 'TERMAL ZİNCİR', 1244, 488, { size: 11, family: 'mono', weight: 600, color: a, ls: 1 });
  const chain = [
    ['θ_jc', 'birleşim → kılıf', 'paket içi'],
    ['θ_cs', 'kılıf → kart', 'lehim / TIM'],
    ['θ_sa', 'kart → hava', 'bakır + konveksiyon'],
  ];
  chain.forEach(([k, v, s], i) => {
    const y = 526 + i * 50;
    D.text(ctx, k, 1244, y, { size: 12.5, family: 'mono', weight: 700, color: '#fbbf24' });
    D.text(ctx, v, 1300, y, { size: 12, family: 'body', weight: 600, color: '#f4f8fd' });
    D.text(ctx, s, 1300, y + 17, { size: 10.3, family: 'mono', color: 'rgba(214,228,246,0.55)' });
  });
  D.text(ctx, 'Zinciri kısaltmak = bakır alan + termal via + soğutucu', 1244, 674, { size: 10.4, family: 'mono', color: 'rgba(206,224,244,0.58)' });
}

// ===========================================================================
// SAHNE 2 — Bakır Alan ve Termal Via’lar
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Bakır Alan ve Termal Via’lar', 'Yonganın altındaki geniş bakır ısıyı yayar; termal via dizisi bu ısıyı alt katmanlara ve toprak düzlemine taşır.');
  const c = clock;
  const rOne = EM.thermalViaResistance({ d: 0.3e-3, plating: 25e-6, length: 1.6e-3 });
  const rNine = rOne / 9;

  // Sol: PCB kesiti: üst pad + via dizisi + alt düzlem
  D.panel(ctx, 60, 200, 760, 490, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, 'TERMAL VIA DİZİSİ — KESİT', { color: '#1c0d04', bg: '#fb923c', size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.7 });
  // üst bakır alan
  D.roundRect(ctx, 120, 292, 640, 34, 6); ctx.fillStyle = 'rgba(246,182,78,0.82)'; ctx.fill();
  D.text(ctx, 'ÜST BAKIR ALAN + EXPOSED PAD (yonga altı)', 136, 314, { size: 11, family: 'mono', weight: 700, color: '#2a1a04' });
  // FR-4
  D.roundRect(ctx, 120, 326, 640, 200, 4); ctx.fillStyle = 'rgba(88,62,26,0.72)'; ctx.fill();
  ctx.save(); ctx.strokeStyle = 'rgba(255,235,190,0.09)'; ctx.lineWidth = 1;
  for (let yy = 344; yy < 526; yy += 18) { ctx.beginPath(); ctx.moveTo(120, yy); ctx.lineTo(760, yy); ctx.stroke(); }
  ctx.restore();
  // alt bakır düzlem
  D.roundRect(ctx, 120, 526, 640, 28, 5); ctx.fillStyle = 'rgba(246,211,107,0.85)'; ctx.fill();
  D.text(ctx, 'ALT TOPRAK DÜZLEMİ — ısıyı geniş alana yayar', 136, 570, { size: 11, family: 'mono', weight: 600, color: '#f6d36b' });
  // via dizisi (kesitte 9 adet termal via: 3×3 dizinin izdüşümü)
  for (let i = 0; i < 9; i++) {
    const X = 290 + i * 37;
    D.roundRect(ctx, X - 9, 292, 18, 262, 3); ctx.fillStyle = 'rgba(246,182,78,0.92)'; ctx.fill();
    D.roundRect(ctx, X - 4, 298, 8, 250, 2); ctx.fillStyle = '#0a1220'; ctx.fill();
    // akan ısı
    const s = mod(c * 0.45 + i * 0.11, 1);
    D.glowDot(ctx, X, 304 + s * 240, 3.4, '#ffe1b8', 12, 0.9);
  }
  D.text(ctx, '9 termal via (3×3)', 742, 344, { size: 10.5, family: 'mono', weight: 600, color: '#fdba74', align: 'right' });
  // yonga üstte
  D.roundRect(ctx, 380, 256, 120, 36, 6); ctx.fillStyle = '#131c28'; ctx.fill(); ctx.strokeStyle = '#fb923c'; ctx.lineWidth = 1.8; ctx.stroke();
  D.text(ctx, 'Q1 · 2 W', 440, 280, { size: 12, family: 'mono', weight: 700, color: '#fdba74', align: 'center' });
  // ısı yayılım okları
  for (let k = 0; k < 4; k++) {
    const s = mod(c * 0.32 + k / 4, 1);
    D.glowDot(ctx, 440 + s * 280, 544, 3.2, '#ffe1b8', 10, 0.7 * (1 - s));
    D.glowDot(ctx, 440 - s * 280, 544, 3.2, '#ffe1b8', 10, 0.7 * (1 - s));
  }
  D.text(ctx, 'via cidarı 25 µm bakır · delik 0,30 mm · kart 1,6 mm', 120, 618, { size: 11.5, family: 'mono', color: 'rgba(214,228,246,0.68)' });
  D.paragraph(ctx, 'Termal via’lar elektriksel via’lardan farklıdır: lehim emmemesi için tentelenir veya dolgulanır; dizinin tamamı aynı sıcaklık gradyanını paylaşır.', 120, 648, 670, { size: 11.8, color: 'rgba(218,232,248,0.72)', lh: 1.45, maxLines: 2 });

  // Orta: direnç hesabı
  D.panel(ctx, 844, 200, 420, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'TEK VIA TERMAL DİRENCİ', 866, 232, { size: 11, family: 'mono', weight: 600, color: a, ls: 1 });
  D.panel(ctx, 866, 248, 376, 76, { fill: 'rgba(163,230,53,0.08)', stroke: 'rgba(163,230,53,0.3)', r: 12 });
  D.text(ctx, 'θ_via = L / (k · A)   ·   A = π · d · t_cu', 882, 294, { size: 14.5, family: 'mono', weight: 600, color: '#f5f9fe' });
  const rows = [
    ['Bakır iletkenlik k', '385 W/(m·K)'],
    ['Cidar kesiti A', '2,36×10⁻⁸ m²'],
    ['Uzunluk L (kart)', '1,60 mm'],
    ['Tek via θ', `${fmt(rOne, 1)} K/W`],
    ['9 via paralel', `${fmt(rNine, 1)} K/W`],
  ];
  rows.forEach(([k, v], i) => {
    const y = 366 + i * 40;
    const ap = ep(u, 0.08 + i * 0.06, 0.26 + i * 0.06);
    D.text(ctx, k, 866, y, { size: 11.8, family: 'body', color: 'rgba(214,228,246,0.66)', alpha: 0.35 + 0.65 * ap });
    D.text(ctx, v, 1242, y, { size: 13, family: 'mono', weight: 700, color: i >= 3 ? '#fb923c' : '#f4f8fd', align: 'right', alpha: 0.35 + 0.65 * ap });
    D.line(ctx, 866, y + 12, 1242, y + 12, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });
  // karşılaştırma çubukları
  const bars = [['1 via', rOne, '#fb7185'], ['4 via', rOne / 4, '#fbbf24'], ['9 via', rNine, a]];
  bars.forEach(([lb, r, col], i) => {
    const y = 608 + i * 26;
    D.text(ctx, lb, 866, y + 4, { size: 10.5, family: 'mono', weight: 600, color: col });
    D.roundRect(ctx, 928, y - 5, 250, 9, 4.5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    const w = clamp(r / rOne, 0.02, 1) * 250;
    D.roundRect(ctx, 928, y - 5, Math.max(4, w), 9, 4.5); ctx.fillStyle = withAlpha(col, 0.9); ctx.fill();
    D.text(ctx, `${fmt(r, 1)} K/W`, 1238, y + 4, { size: 10.5, family: 'mono', weight: 600, color: col, align: 'right' });
  });

  // Sağ: sıcaklık göstergesi
  D.panel(ctx, 1284, 200, 256, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'CANLI TERMAL', 1306, 232, { size: 11, family: 'mono', weight: 600, color: a, ls: 1 });
  // sıcaklık göstergesi: 9 via ile Tj
  const Pw = 2, Ta = 50;
  const thetaJa = rNine + 4.5 + 8; // via dizisi + yayılım + konveksiyon payı ≈ 32 K/W
  const Tj9 = Ta + Pw * thetaJa;
  const frac = clamp((Tj9 - 25) / (125 - 25), 0, 1);
  const flick = 0.015 * Math.sin(c * 2.4);
  P.dial(ctx, 1412, 372, 78, frac + flick, { color: '#fb923c', value: `${fmt(Tj9, 0)}°C`, label: 'Tj (9 via)', lw: 10 });
  D.text(ctx, 'sınır 125 °C', 1412, 486, { size: 11, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.6)', align: 'center' });
  D.text(ctx, `θ_ja ≈ ${fmt(thetaJa, 0)} K/W`, 1412, 522, { size: 12.5, family: 'mono', weight: 600, color: a, align: 'center' });
  D.paragraph(ctx, 'Dokuz via ısı direncini ~20 K/W’a indirir; yanında geniş bakır alan ve alt düzlemle birleşince yonganın sıcaklığı güvenli bantta kalır.', 1306, 550, 212, { size: 11.2, color: 'rgba(218,232,248,0.74)', lh: 1.45, maxLines: 5 });
}

// ===========================================================================
// SAHNE 3 — Creepage, Clearance ve İzolasyon
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Creepage, Clearance ve İzolasyon', 'Yüksek gerilimde iki iletken arasındaki hava açıklığı (clearance) ve yüzey boyu yol (creepage) standart tablolardan belirlenir.');
  const c = clock;

  // Sol: yalıtım bariyeri kesiti
  D.panel(ctx, 60, 200, 820, 490, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, 'İZOLASYON BÖLGESİ — ŞEBEKE vs SELV', { color: '#1c0d04', bg: '#fb923c', size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.7 });
  // PCB yüzeyi
  const bx = 110, by = 320, bw = 720, bh = 70;
  D.roundRect(ctx, bx, by, bw, bh, 8); ctx.fillStyle = 'rgba(47,95,60,0.45)'; ctx.fill(); ctx.strokeStyle = 'rgba(163,230,53,0.35)'; ctx.lineWidth = 1.4; ctx.stroke();
  D.text(ctx, 'PCB yüzeyi (yalıtkan + lehim maskesi)', bx + 14, by + bh + 22, { size: 10.5, family: 'mono', color: 'rgba(214,228,246,0.6)' });
  // sol iletken (primer 250 Vrms)
  D.roundRect(ctx, bx + 40, by - 30, 86, 44, 4); ctx.fillStyle = '#f6b64e'; ctx.fill();
  D.text(ctx, '250 V~', bx + 83, by - 2, { size: 12, family: 'mono', weight: 700, color: '#2a1a04', align: 'center' });
  D.text(ctx, 'PRİMER (tehlikeli)', bx + 83, by - 46, { size: 10.5, family: 'mono', weight: 600, color: '#fb923c', align: 'center' });
  // sağ iletken (SELV)
  D.roundRect(ctx, bx + 520, by - 30, 86, 44, 4); ctx.fillStyle = '#5ad7e8'; ctx.fill();
  D.text(ctx, 'SELV', bx + 563, by - 2, { size: 12, family: 'mono', weight: 700, color: '#04202a', align: 'center' });
  D.text(ctx, 'SEKONDER (güvenli)', bx + 563, by - 46, { size: 10.5, family: 'mono', weight: 600, color: b, align: 'center' });
  // clearance: hava üzerinden en kısa yay
  const pA = [bx + 126, by - 12], pB = [bx + 520, by - 12];
  ctx.save();
  ctx.strokeStyle = withAlpha(b, 0.9); ctx.lineWidth = 2.4; ctx.setLineDash([]);
  ctx.beginPath(); ctx.moveTo(pA[0], pA[1]); ctx.quadraticCurveTo((pA[0] + pB[0]) / 2, by - 118, pB[0], pB[1]); ctx.stroke();
  ctx.restore();
  P.flowAlong(ctx, [[pA[0], pA[1]], [(pA[0] + pB[0]) / 2 + 20, by - 84], [(pA[0] + pB[0]) / 2, by - 72], [(pA[0] + pB[0]) / 2 - 20, by - 84], [pB[0], pB[1]]], c, { count: 2, speed: 0.35, color: '#fff', size: 3.2 });
  D.tag(ctx, (pA[0] + pB[0]) / 2, by - 132, 'CLEARANCE · hava · ≈ 1,5 mm', { color: '#04202a', bg: b, size: 10.5, weight: 700, padX: 9, padY: 4.5, align: 'center', upper: true, ls: 0.5 });
  // creepage: yüzey boyunca yol -> yarık varsa içeri girer
  const slot = ep(u, 0.15, 0.42);
  // yarık: yüzeyde cut-out (x 380..440)
  const slX = 388, slW = 50, slD = 30 + 110 * slot;
  ctx.save();
  ctx.fillStyle = '#050b12'; D.roundRect(ctx, slX, by - 2, slW, slD, 6); ctx.fill();
  ctx.strokeStyle = 'rgba(163,230,53,0.5)'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.restore();
  // creepage yolu (kırmızı kesikli): sol iletken kenarından sağa, yarığa gir, dibinden geç, çık, sağ iletkene
  const cp = [
    [bx + 126, by - 12], [bx + 150, by], [slX, by], [slX, by + slD - 6], [slX + slW / 2, by + slD], [slX + slW, by + slD - 6], [slX + slW, by], [pB[0], by], [pB[0], pB[1]],
  ];
  P.strokePolyline(ctx, cp, { color: withAlpha('#fb7185', 0.25), lw: 10 });
  P.strokePolyline(ctx, cp, { color: '#fb7185', lw: 3, dash: [8, 5] });
  P.flowAlong(ctx, cp, c, { count: 3, speed: 0.16, color: '#ffe4e6', size: 3.2, tail: 2 });
  D.tag(ctx, 300, by + 108, 'CREEPAGE · yüzey boyunca · yarıkla uzar → 5 mm', { color: '#ffe4e6', bg: 'rgba(251,113,133,0.2)', border: 'rgba(251,113,133,0.5)', size: 10, weight: 700, padX: 9, padY: 4.5, upper: true, ls: 0.4 });
  D.text(ctx, 'kart yarığı (slot)', slX + slW + 12, by + slD + 6, { size: 10.5, family: 'mono', weight: 600, color: a });
  // gerilim farkı işareti
  D.text(ctx, 'U = 250 V~', bx + 320, 482, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.62)', align: 'center' });
  D.text(ctx, 'İzolasyon bariyeri: iki taraf arasında bakır, delik ve via yok; yüzeyde yarık, gerekiyorsa izolasyon kesme bölgesi.', 92, 660, { size: 11.8, family: 'body', color: 'rgba(220,232,248,0.78)', maxWidth: 760 });

  // Sağ: tanımlar ve tablo
  D.panel(ctx, 904, 200, 636, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'İKİ MESAFE, İKİ FARKLI FİZİK', 928, 236, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const defs = [
    ['CLEARANCE (açıklık)', 'Havada iki iletken arasındaki en kısa mesafe. Kıvılcım atlamasına karşıdır; darbe gerilimi ve kirlilik derecesiyle belirlenir.', b],
    ['CREEPAGE (sıvama yolu)', 'Yalıtkan yüzeyi boyunca ölçülen en kısa yol. Yüzeydeki nem, toz ve iyonlar iletken iz oluşturur; bu yüzden genellikle clearance’tan büyüktür.', '#fb7185'],
  ];
  defs.forEach(([k, d, col], i) => {
    const y = 258 + i * 92;
    const ap = ep(u, 0.06 + i * 0.08, 0.24 + i * 0.08);
    D.panel(ctx, 928, y, 590, 80, { fill: D.mix('#08101c', col, 0.06), stroke: withAlpha(col, 0.32), r: 12, alpha: 0.35 + 0.65 * ap });
    D.text(ctx, k, 946, y + 26, { size: 11.5, family: 'mono', weight: 700, color: col, ls: 0.6, alpha: 0.35 + 0.65 * ap });
    D.paragraph(ctx, d, 946, y + 46, 554, { size: 11.4, color: 'rgba(218,232,248,0.76)', lh: 1.4, maxLines: 2, alpha: 0.35 + 0.65 * ap });
  });
  // Örnek tablo
  D.text(ctx, 'ÖRNEK: 250 V~, kirlilik derecesi 2, malzeme grubu IIIb (IEC 60664-1 / IEC 62368-1)', 928, 468, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.66)' });
  const cols = [928, 1120, 1300, 1518];
  ['İzolasyon', 'Creepage', 'Clearance (örnek)'].forEach((h, i) => D.text(ctx, h, cols[i], 496, { size: 10, family: 'mono', weight: 700, color: a, ls: 0.6 }));
  D.line(ctx, 928, 506, 1518, 506, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  const trows = [
    ['Temel (basic)', '≈ 2,5 mm', '≈ 1,5 mm'],
    ['Takviyeli (reinforced)', '≈ 5,0 mm', '≈ 3,0 mm'],
  ];
  trows.forEach((row, i) => {
    const y = 534 + i * 34;
    D.text(ctx, row[0], cols[0], y, { size: 11.8, family: 'body', weight: 600, color: '#f4f8fd' });
    D.text(ctx, row[1], cols[1], y, { size: 12.5, family: 'mono', weight: 700, color: '#fb7185' });
    D.text(ctx, row[2], cols[2], y, { size: 12.5, family: 'mono', weight: 700, color: b });
  });
  // CTI / malzeme grubu kartları
  const cti = [
    ['I', 'CTI ≥ 600', '#4ade80'],
    ['II', '400 ≤ CTI < 600', '#fbbf24'],
    ['IIIa', '175 ≤ CTI < 400', '#fb923c'],
    ['IIIb', '100 ≤ CTI < 175', '#fb7185'],
  ];
  cti.forEach(([g, v, col], i) => {
    const x = 928 + i * 148;
    D.panel(ctx, x, 602, 138, 62, { fill: D.mix('#08101c', col, 0.07), stroke: withAlpha(col, 0.34), r: 10 });
    D.text(ctx, `Grup ${g}`, x + 12, 626, { size: 11.5, family: 'mono', weight: 700, color: col });
    D.text(ctx, v, x + 12, 648, { size: 10.3, family: 'mono', color: 'rgba(222,234,248,0.76)' });
  });
  D.text(ctx, 'Kesin değerler standart tablodan doğrulanır; buradaki sayılar tipik örnektir.', 928, 682, { size: 10, family: 'mono', color: 'rgba(206,224,244,0.5)' });
}

// ===========================================================================
// SAHNE 4 — Snubber ve Anahtarlama Ringingi
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Snubber ve Anahtarlama Ringingi', 'Anahtar her kapandığında parazitik L ve C rezonansa girer. RC snubber salınımın enerjisini söndürür, gate direnci ve Kelvin kaynak gürültüyü dizginler.');
  const c = clock;
  const Lpar = 10e-9, Cpar = 100e-12;
  const fRing = 1 / (2 * Math.PI * Math.sqrt(Lpar * Cpar)) / 1e6; // 159.15 MHz

  // Sol üst: devre şeması
  D.panel(ctx, 60, 200, 560, 280, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, 'ANAHTARLAMA DÜĞÜMÜ + SNUBBER', { color: '#1c0d04', bg: '#fb923c', size: 10.5, weight: 700, padX: 9, padY: 5, upper: true, ls: 0.6 });
  // VIN rayı
  const yTop = 290, xL = 120, xR = 540;
  D.line(ctx, xL, yTop, xR, yTop, { color: '#fb7185', lw: 3 });
  D.text(ctx, 'VIN', xL, yTop - 10, { size: 11, family: 'mono', weight: 700, color: '#fb7185' });
  // yük / indüktör
  D.line(ctx, 230, yTop, 230, yTop + 36, { color: '#9fb4cc', lw: 2 });
  D.roundRect(ctx, 198, yTop + 36, 64, 26, 5); ctx.fillStyle = 'rgba(8,14,25,0.9)'; ctx.fill(); ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2; ctx.stroke();
  D.text(ctx, 'L_yük', 230, yTop + 54, { size: 10, family: 'mono', weight: 700, color: '#fbbf24', align: 'center' });
  D.line(ctx, 230, yTop + 62, 230, 404, { color: '#9fb4cc', lw: 2 });
  // anahtarlama düğümü
  D.circle(ctx, 230, 404, 5, { fill: '#fb923c' });
  D.text(ctx, 'SW (V_ds)', 244, 398, { size: 10.5, family: 'mono', weight: 600, color: '#fdba74' });
  // MOSFET (aşağı)
  D.line(ctx, 230, 404, 230, 424, { color: '#9fb4cc', lw: 2 });
  D.roundRect(ctx, 206, 424, 48, 38, 5); ctx.fillStyle = 'rgba(8,14,25,0.92)'; ctx.fill(); ctx.strokeStyle = '#fb923c'; ctx.lineWidth = 2; ctx.stroke();
  D.text(ctx, 'Q1', 230, 448, { size: 11, family: 'mono', weight: 700, color: '#fb923c', align: 'center' });
  D.line(ctx, 230, 462, 230, 474, { color: '#9fb4cc', lw: 2 });
  // GND
  D.line(ctx, 140, 474, 450, 474, { color: '#94a3b8', lw: 2.4 });
  // snubber (SW düğümünden GND'ye RC)
  const sx = 390;
  D.line(ctx, 230, 404, 350, 404, { color: '#9fb4cc', lw: 2 });
  D.line(ctx, 350, 404, 390, 404, { color: '#9fb4cc', lw: 2 });
  D.roundRect(ctx, 366, 404, 52, 22, 4); ctx.fillStyle = 'rgba(8,14,25,0.9)'; ctx.fill(); ctx.strokeStyle = a; ctx.lineWidth = 2; ctx.stroke();
  D.text(ctx, 'R_s', 392, 419, { size: 9.5, family: 'mono', weight: 700, color: a, align: 'center' });
  D.line(ctx, 418, 415, 444, 415, { color: '#9fb4cc', lw: 2 });
  D.line(ctx, 444, 415, 444, 436, { color: '#9fb4cc', lw: 2 });
  D.line(ctx, 432, 436, 456, 436, { color: a, lw: 3.4 });
  D.line(ctx, 432, 446, 456, 446, { color: a, lw: 3.4 });
  D.line(ctx, 444, 446, 444, 474, { color: '#9fb4cc', lw: 2 });
  D.text(ctx, 'C_s', 462, 444, { size: 9.5, family: 'mono', weight: 700, color: a });
  // parazitik L ve C
  D.line(ctx, 488, 404, 518, 404, { color: 'rgba(167,139,250,0.6)', lw: 1.6, dash: [4, 4] });
  D.text(ctx, 'L_parazitik', 506, 392, { size: 9.5, family: 'mono', weight: 600, color: '#c4b5fd', align: 'center' });
  D.text(ctx, 'C_oss', 506, 436, { size: 9.5, family: 'mono', weight: 600, color: '#c4b5fd', align: 'center' });
  D.line(ctx, 506, 404, 506, 426, { color: 'rgba(167,139,250,0.4)', lw: 1.4, dash: [3, 4] });

  // Sağ üst: osiloskop izleri (snubber'sız vs snubber'lı)
  P.scopeBox(ctx, 640, 200, 900, 280, { label: 'V_ds — RINGING', accent: a });
  const ox = 670, ow = 840, oyMid = 378, amp = 88;
  // eksen
  D.line(ctx, ox, 436, ox + ow, 436, { color: 'rgba(255,255,255,0.14)', lw: 1.2 });
  // snubber'sız dalga (kırmızı): kenar + sönümlü yüksek frekanslı ringing
  const vsNo = (s) => {
    const edge = 1 - Math.exp(-s * 60);
    const ring = 0.45 * Math.exp(-s * 2.2) * Math.sin(s * 95 + 0.4);
    return clamp(edge + ring, -0.3, 1.35);
  };
  // snubber'lı (yeşil): yavaş kenar + sönümlü küçük salınım
  const vsYes = (s) => {
    const edge = 1 - Math.exp(-s * 26);
    const ring = 0.16 * Math.exp(-s * 16) * Math.sin(s * 72 + 0.3);
    return clamp(edge + ring, -0.1, 1.2);
  };
  const plotV = (fn, col, lw, glow) => {
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; if (glow) { ctx.shadowColor = col; ctx.shadowBlur = glow; }
    ctx.beginPath();
    for (let i = 0; i <= 240; i++) { const s = i / 240; const X = ox + s * ow, Y = 436 - fn(s) * amp * 1.6; if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
    ctx.stroke(); ctx.restore();
  };
  plotV(vsNo, '#fb7185', 2.6, 8);
  plotV(vsYes, a, 2.8, 10);
  // tepe gerilim işareti
  const peakNo = Math.max(...Array.from({ length: 200 }, (_, i) => vsNo(i / 200)));
  D.line(ctx, ox, 436 - peakNo * amp * 1.6, ox + ow, 436 - peakNo * amp * 1.6, { color: withAlpha('#fb7185', 0.5), lw: 1.1, dash: [5, 5] });
  D.tag(ctx, ox + ow - 10, 436 - peakNo * amp * 1.6 - 16, `aşma ≈ +${Math.round((peakNo - 1) * 100)} mV (L·di/dt)`, { color: '#ffe4e6', bg: 'rgba(251,113,133,0.2)', border: 'rgba(251,113,133,0.5)', size: 9.8, weight: 700, padX: 8, padY: 4, align: 'right' });
  D.text(ctx, 'snubber’sız: güçlü ringing', ox + 252, 224, { size: 10.5, family: 'mono', weight: 700, color: '#fb7185' });
  D.text(ctx, 'snubber’lı: sönümlü', ox + 502, 224, { size: 10.5, family: 'mono', weight: 700, color: a });
  // akan tarama noktası
  const sNow = mod(c * 0.25, 1);
  D.line(ctx, ox + sNow * ow, 250, ox + sNow * ow, 440, { color: 'rgba(255,255,255,0.25)', lw: 1.1, dash: [3, 4] });
  D.glowDot(ctx, ox + sNow * ow, 436 - vsNo(sNow) * amp * 1.6, 4, '#fb7185', 10, 0.9);
  D.glowDot(ctx, ox + sNow * ow, 436 - vsYes(sNow) * amp * 1.6, 4, a, 10, 0.9);

  // Alt sol: formüller
  D.panel(ctx, 60, 500, 560, 190, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
  D.text(ctx, 'RINGING DENKLEMLERİ', 84, 532, { size: 11, family: 'mono', weight: 600, color: a, ls: 1 });
  D.text(ctx, 'f_ring = 1 / (2π√(L·C))', 84, 568, { size: 19, family: 'mono', weight: 600, color: '#f5f9fe' });
  D.text(ctx, `L = 10 nH, C = 100 pF → f ≈ ${fmt(fRing, 0)} MHz`, 84, 600, { size: 13, family: 'mono', weight: 600, color: a });
  D.text(ctx, 'V_aşma ≈ L · di/dt', 84, 636, { size: 17, family: 'mono', weight: 600, color: '#f5f9fe' });
  D.text(ctx, '10 nH × 1 A/ns = 10 V ek gerilim', 84, 662, { size: 12.5, family: 'mono', color: '#fdba74' });

  // Alt sağ: tasarım önlemleri
  D.panel(ctx, 640, 500, 900, 190, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
  D.text(ctx, 'RINGINGİ DİZGİNLEMEK', 664, 530, { size: 11, family: 'mono', weight: 600, color: a, ls: 1 });
  const fixes = [
    ['RC snubber', 'R_s ve C_s salınım enerjisini söndürür; değerler ölçümle belirlenir.', '#a3e635'],
    ['Gate direnci', 'Anahtarlama hızını (di/dt, dv/dt) yavaşlatarak ringi azaltır.', '#5ad7e8'],
    ['Kelvin kaynak', 'Sürücü döngüsünü güç döngüsünden ayırır; ortak endüktansı yok eder.', '#fbbf24'],
    ['Kompakt döngü', 'Anahtarlama döngüsünü küçültüp L_parazitik’i düşürür: geniş, kısa bakır.', '#fb7185'],
  ];
  fixes.forEach(([k, d, col], i) => {
    const x = 664 + (i % 2) * 430, y = 548 + Math.floor(i / 2) * 66;
    const ap = ep(u, 0.1 + i * 0.06, 0.28 + i * 0.06);
    D.panel(ctx, x, y, 414, 56, { fill: D.mix('#08101c', col, 0.06), stroke: withAlpha(col, 0.3), r: 10, alpha: 0.35 + 0.65 * ap });
    D.roundRect(ctx, x + 10, y + 13, 4, 30, 2); ctx.fillStyle = col; ctx.fill();
    D.text(ctx, k, x + 24, y + 23, { size: 12, family: 'mono', weight: 700, color: col, alpha: 0.35 + 0.65 * ap });
    D.text(ctx, d, x + 24, y + 43, { size: 10.6, family: 'body', color: 'rgba(218,232,248,0.74)', alpha: 0.35 + 0.65 * ap, maxWidth: 380 });
  });
}

export function renderCh08(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
