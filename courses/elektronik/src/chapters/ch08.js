// Bölüm 08 — Op-Amp: Analogun İsviçre Çakısı (5 sahne)
import * as D from '../engine/draw.js';
import * as X from '../engine/elec.js';

const { TAU, clamp, lerp, withAlpha, mod, ease, prog } = D;
const { panel, roundRect, text, circle, line, glowDot, arrow, paragraph, tag, photoCard } = D;
const wf = X.wire, flow = X.flow;

function pTitle(ctx, x, y, label, color) {
  text(ctx, label, x + 24, y + 34, { size: 11.5, family: 'mono', weight: 600, color, ls: 1.35 });
}

// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('İdeal Op-Amp ve Altın Kurallar', 'Sonsuz kazanç + negatif geri besleme = iki altın kural: V+ = V− ve I = 0.');

  // Sol: büyük op-amp
  panel(ctx, 80, 186, 780, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'İDEAL OP-AMP — SANAL KISA DEVRE', a);
  const op = X.opamp(ctx, 440, 430, 230, { minusTop: true, label: 'OP-AMP', color: '#dbe7fb' });
  // besleme rayları
  D.line(ctx, 440, op.yT - 4, 440, op.yT - 46, { color: withAlpha(b, 0.7), lw: 2.2 });
  D.line(ctx, 440, op.yB + 4, 440, op.yB + 46, { color: withAlpha(a, 0.7), lw: 2.2 });
  text(ctx, '+12 V', 462, op.yT - 36, { size: 11.5, family: 'mono', weight: 600, color: b });
  text(ctx, '−12 V', 462, op.yB + 52, { size: 11.5, family: 'mono', weight: 600, color: a });
  // giriş sinyali + Rin
  circle(ctx, 140, op.minusY, 26, { fill: 'rgba(9,15,27,0.95)', stroke: a, lw: 2.2 });
  ctx.save(); ctx.beginPath(); ctx.arc(140, op.minusY, 21, 0, TAU); ctx.clip();
  D.plot(ctx, (u) => Math.sin(TAU * 1.5 * u - t * 2.4), { x: 114, y: op.minusY, w: 52, amp: 12, color: a, lw: 2.2, samples: 60 });
  ctx.restore();
  text(ctx, 'Vin', 140, op.minusY - 40, { size: 12, family: 'mono', weight: 600, color: a, align: 'center' });
  wf(ctx, [[166, op.minusY], [250, op.minusY]], { color: X.COL.wire, lw: 2.6 });
  X.resistor(ctx, 290, op.minusY, 80, { color: '#dbe7fb', active: 0.3 });
  text(ctx, 'Rin', 290, op.minusY - 30, { size: 11.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  wf(ctx, [[330, op.minusY], [op.inMinus[0], op.minusY]], { color: X.COL.wire, lw: 2.6 });
  X.nodeDot(ctx, 360, op.minusY, { r: 5 });
  // geri besleme Rf
  const topY = 272;
  wf(ctx, [[360, op.minusY], [360, topY], [420, topY]], { color: X.COL.wire, lw: 2.6 });
  X.resistor(ctx, 470, topY, 100, { color: '#dbe7fb', active: 0.3 });
  wf(ctx, [[520, topY], [680, topY], [680, op.cy], [op.out[0], op.out[1]]], { color: X.COL.wire, lw: 2.6 });
  text(ctx, 'Rf', 470, topY - 30, { size: 11.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  X.nodeDot(ctx, 680, op.cy, { r: 5 });
  // artı giriş toprağa
  wf(ctx, [[op.inPlus[0], op.inPlus[1]], [250, op.inPlus[1]], [250, 560]], { color: X.COL.wire, lw: 2.6 });
  X.ground(ctx, 250, 568, { s: 0.9 });
  text(ctx, '0 V', 288, op.inPlus[1] - 10, { size: 12.5, family: 'mono', weight: 600, color: X.COL.dim });
  // akış
  flow(ctx, [[166, op.minusY], [250, op.minusY]], t, { count: 3, speed: 80, color: X.COL.i, size: 3.4 });
  flow(ctx, [[op.out[0], op.out[1]], [680, op.cy], [680, topY], [520, topY], [420, topY], [360, topY], [360, op.minusY]], t, { count: 6, speed: 105, color: b, size: 3.4 });
  // sanal kısa devre vurgusu
  const pulse = 0.5 + 0.5 * Math.sin(t * 2.4);
  D.line(ctx, op.xL + 40, op.minusY, op.xL + 40, op.plusY, { color: withAlpha(b, 0.45 + 0.4 * pulse), lw: 1.8, dash: [4, 4] });
  glowDot(ctx, op.xL + 40, op.minusY, 4, b, 12, 0.7 + 0.3 * pulse);
  glowDot(ctx, op.xL + 40, op.plusY, 4, b, 12, 0.7 + 0.3 * pulse);
  tag(ctx, 540, 606, 'V+ = V−  (sanal kısa devre)', { color: '#0a101c', bg: b, size: 11.5, weight: 700, padX: 9, padY: 4.5, r: 6, align: 'center' });
  text(ctx, 'Vout', 704, op.cy - 6, { size: 12, family: 'mono', weight: 600, color: X.COL.i });
  // altın kurallar
  roundRect(ctx, 108, 636, 352, 96, 16); ctx.fillStyle = withAlpha(b, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.24); ctx.lineWidth = 1.3; ctx.stroke();
  text(ctx, 'KURAL 1', 130, 664, { size: 10.5, family: 'mono', weight: 600, color: b, ls: 1.1 });
  text(ctx, 'V+ = V−', 130, 700, { size: 26, family: 'display', weight: 600, color: '#f7f9fd' });
  text(ctx, 'girişler arası fark sıfır', 130, 722, { size: 11.5, family: 'mono', color: 'rgba(212,226,244,0.62)' });
  roundRect(ctx, 480, 636, 352, 96, 16); ctx.fillStyle = withAlpha(a, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.24); ctx.lineWidth = 1.3; ctx.stroke();
  text(ctx, 'KURAL 2', 502, 664, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  text(ctx, 'I+ = I− = 0', 502, 700, { size: 26, family: 'display', weight: 600, color: '#f7f9fd' });
  text(ctx, 'giriş direnci sonsuz', 502, 722, { size: 11.5, family: 'mono', color: 'rgba(212,226,244,0.62)' });

  // Sağ: 741 ve gerçek değerler
  panel(ctx, 884, 186, 636, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 884, 186, 'GERÇEK OP-AMP — μA741 (1968)', b);
  photoCard(ctx, 'img/history/ua741.webp', 910, 242, 584, 226, {
    t, accent: b, badge: 'μA741 · FAIRCHILD', caption: 'Foto: Wikimedia Commons · Teravolt · CC BY 3.0', alignY: 0.45, kenBurns: 0.05, r: 14,
  });
  const facts = [
    ['Açık çevrim kazancı', '> 100 dB (≈ 200.000)'],
    ['Kazanç-bant çarpımı', '≈ 1 MHz'],
    ['Slew hızı', '≈ 0,5 V/µs'],
    ['Besleme', '±15 V (tipik)'],
    ['Giriş akımı', '≈ 80 nA (gerçek)'],
  ];
  facts.forEach(([l, v], i) => {
    const yy = 494 + i * 46;
    roundRect(ctx, 910, yy, 584, 38, 10); ctx.fillStyle = i === 0 ? withAlpha(a, 0.07) : 'rgba(255,255,255,0.03)'; ctx.fill();
    text(ctx, l, 926, yy + 24, { size: 12.5, weight: 500, color: 'rgba(212,226,244,0.7)' });
    text(ctx, v, 1478, yy + 24, { size: 12.5, family: 'mono', weight: 600, color: i === 0 ? a : '#eef4fd', align: 'right' });
  });
}

// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Eviren ve Evirmeyen Yükselteçler', 'Eviren: Av = −Rf/Rin = −10. Evirmeyen: Av = 1 + Rf/Rg = +10. Çıkış ±10,5 V’da kırpılır.');

  // ============ EVİREN ============
  panel(ctx, 80, 186, 720, 574, { fill: 'rgba(7,12,22,0.72)', stroke: withAlpha(a, 0.25), r: 22 });
  pTitle(ctx, 80, 186, 'EVİREN YÜKSELTEÇ', a);
  const op1 = X.opamp(ctx, 430, 384, 140, { minusTop: true, label: 'OP-AMP' });
  circle(ctx, 132, op1.minusY, 23, { fill: 'rgba(9,15,27,0.95)', stroke: a, lw: 2.2 });
  ctx.save(); ctx.beginPath(); ctx.arc(132, op1.minusY, 18, 0, TAU); ctx.clip();
  D.plot(ctx, (u) => Math.sin(TAU * 1.5 * u - t * 2.4), { x: 109, y: op1.minusY, w: 46, amp: 10, color: a, lw: 2, samples: 56 });
  ctx.restore();
  text(ctx, 'Vin = 0,5 V', 132, op1.minusY - 38, { size: 12, family: 'mono', weight: 600, color: a, align: 'center' });
  wf(ctx, [[155, op1.minusY], [196, op1.minusY]], { color: X.COL.wire, lw: 2.4 });
  X.resistor(ctx, 232, op1.minusY, 64, { color: '#dbe7fb', active: 0.3 });
  text(ctx, 'Rin 2,2 kΩ', 232, op1.minusY - 28, { size: 11, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  wf(ctx, [[264, op1.minusY], [op1.inMinus[0], op1.minusY]], { color: X.COL.wire, lw: 2.4 });
  X.nodeDot(ctx, 292, op1.minusY, { r: 4.5 });
  // sanal toprak
  glowDot(ctx, 292, op1.minusY, 4.5, b, 12, 0.5 + 0.5 * Math.sin(t * 2.2));
  tag(ctx, 292, op1.minusY + 42, 'sanal toprak: 0 V', { color: b, bg: withAlpha(b, 0.08), border: withAlpha(b, 0.24), size: 10.5, weight: 600, align: 'center' });
  // Rf üst
  wf(ctx, [[292, op1.minusY], [292, 268], [360, 268]], { color: X.COL.wire, lw: 2.4 });
  X.resistor(ctx, 408, 268, 92, { color: '#dbe7fb', active: 0.3 });
  wf(ctx, [[454, 268], [578, 268], [578, op1.cy], [op1.out[0], op1.out[1]]], { color: X.COL.wire, lw: 2.4 });
  text(ctx, 'Rf 22 kΩ', 408, 238, { size: 11, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  X.nodeDot(ctx, 578, op1.cy, { r: 4.5 });
  // artı giriş toprak
  wf(ctx, [[op1.inPlus[0], op1.inPlus[1]], [270, op1.inPlus[1]], [270, 510]], { color: X.COL.wire, lw: 2.4 });
  X.ground(ctx, 270, 518, { s: 0.8 });
  text(ctx, 'Vout = −5,0 V', 598, op1.cy - 10, { size: 12.5, family: 'mono', weight: 600, color: X.COL.i });
  flow(ctx, [[155, op1.minusY], [196, op1.minusY]], t, { count: 3, speed: 80, color: X.COL.i, size: 3.2 });
  flow(ctx, [[op1.out[0], op1.out[1]], [578, op1.cy], [578, 268], [454, 268], [360, 268], [292, 268], [292, op1.minusY]], t, { count: 5, speed: 100, color: b, size: 3.0 });
  text(ctx, 'Av = −Rf / Rin = −22 kΩ / 2,2 kΩ = −10', 106, 566, { size: 15.5, family: 'mono', weight: 600, color: b });
  X.scope(ctx, 108, 586, 664, 152, {
    title: 'CH1 Vin 0,2 V/div · CH2 Vout 2 V/div', accent: a, t,
    traces: [
      { fn: (u) => Math.sin(TAU * 2 * u - t * 2.4), color: a, lw: 2.0, amp: 22, glow: 6 },
      { fn: (u) => -Math.sin(TAU * 2 * u - t * 2.4), color: X.COL.i, lw: 2.6, amp: 46, glow: 10 },
    ],
  });

  // ============ EVİRMEYEN ============
  panel(ctx, 824, 186, 696, 574, { fill: 'rgba(7,12,22,0.72)', stroke: withAlpha(X.COL.i, 0.25), r: 22 });
  pTitle(ctx, 824, 186, 'EVİRMEYEN YÜKSELTEÇ', X.COL.i);
  const op2 = X.opamp(ctx, 1150, 384, 140, { minusTop: true, label: 'OP-AMP' });
  circle(ctx, 900, op2.plusY, 23, { fill: 'rgba(9,15,27,0.95)', stroke: X.COL.i, lw: 2.2 });
  ctx.save(); ctx.beginPath(); ctx.arc(900, op2.plusY, 18, 0, TAU); ctx.clip();
  D.plot(ctx, (u) => Math.sin(TAU * 1.5 * u - t * 2.4), { x: 877, y: op2.plusY, w: 46, amp: 10, color: X.COL.i, lw: 2, samples: 56 });
  ctx.restore();
  text(ctx, 'Vin = 0,5 V', 900, op2.plusY + 50, { size: 12, family: 'mono', weight: 600, color: X.COL.i, align: 'center' });
  wf(ctx, [[923, op2.plusY], [op2.inPlus[0], op2.plusY]], { color: X.COL.wire, lw: 2.4 });
  text(ctx, 'yüksek Zin', 990, op2.plusY + 20, { size: 10.5, family: 'mono', color: X.COL.dim });
  // geri besleme ağı
  X.nodeDot(ctx, 1050, op2.minusY, { r: 4.5 });
  wf(ctx, [[op2.inMinus[0], op2.minusY], [1050, op2.minusY]], { color: X.COL.wire, lw: 2.4 });
  wf(ctx, [[1050, op2.minusY], [1050, 468]], { color: X.COL.wire, lw: 2.4 });
  X.resistor(ctx, 1050, 500, 64, { orient: 'v', color: '#dbe7fb', active: 0.3 });
  wf(ctx, [[1050, 532], [1050, 556]], { color: X.COL.wire, lw: 2.4 });
  X.ground(ctx, 1050, 562, { s: 0.76 });
  text(ctx, 'Rg 2 kΩ', 1022, 498, { size: 11, family: 'mono', weight: 600, color: '#e9f1fc', align: 'right' });
  wf(ctx, [[1050, op2.minusY], [1050, 268], [1104, 268]], { color: X.COL.wire, lw: 2.4 });
  X.resistor(ctx, 1150, 268, 92, { color: '#dbe7fb', active: 0.3 });
  wf(ctx, [[1196, 268], [1296, 268], [1296, op2.cy], [op2.out[0], op2.out[1]]], { color: X.COL.wire, lw: 2.4 });
  text(ctx, 'Rf 18 kΩ', 1150, 238, { size: 11, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  X.nodeDot(ctx, 1296, op2.cy, { r: 4.5 });
  text(ctx, 'Vout = +5,0 V', 1312, op2.cy - 10, { size: 12.5, family: 'mono', weight: 600, color: X.COL.i });
  flow(ctx, [[923, op2.plusY], [op2.inPlus[0], op2.plusY]], t, { count: 3, speed: 80, color: X.COL.i, size: 3.2 });
  flow(ctx, [[op2.out[0], op2.out[1]], [1296, op2.cy], [1296, 268], [1196, 268], [1104, 268], [1050, 268], [1050, op2.minusY]], t, { count: 5, speed: 100, color: b, size: 3.0 });
  text(ctx, 'Av = 1 + Rf / Rg = 1 + 18 kΩ / 2 kΩ = +10', 850, 566, { size: 15.5, family: 'mono', weight: 600, color: b });
  X.scope(ctx, 852, 586, 640, 152, {
    title: 'CH1 Vin 0,2 V/div · CH2 Vout 2 V/div', accent: b, t,
    traces: [
      { fn: (u) => Math.sin(TAU * 2 * u - t * 2.4), color: a, lw: 2.0, amp: 22, glow: 6 },
      { fn: (u) => Math.sin(TAU * 2 * u - t * 2.4), color: X.COL.i, lw: 2.6, amp: 46, glow: 10 },
    ],
  });
}

// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Toplayıcı, Fark Alıcı ve Enstrümantasyon', 'Sanal toprak ağırlıklı toplar; fark alıcı ortak modu eler; enstrümantasyon yükselteci sensörü dinler.');

  // Sol: toplayıcı
  panel(ctx, 80, 186, 760, 574, { fill: 'rgba(7,12,22,0.72)', stroke: withAlpha(a, 0.25), r: 22 });
  pTitle(ctx, 80, 186, 'EVREN TOPLAYICI — AĞIRLIKLI TOPLAM', a);
  const op = X.opamp(ctx, 460, 410, 140, { minusTop: true, label: 'OP-AMP' });
  // artı giriş toprak
  wf(ctx, [[op.inPlus[0], op.inPlus[1]], [300, op.inPlus[1]], [300, 520]], { color: X.COL.wire, lw: 2.4 });
  X.ground(ctx, 300, 528, { s: 0.8 });
  // giriş 1: V1=2V, R1=10k
  circle(ctx, 140, 300, 22, { fill: 'rgba(9,15,27,0.95)', stroke: b, lw: 2 });
  text(ctx, '2 V', 140, 305, { size: 12, family: 'mono', weight: 700, color: b, align: 'center', baseline: 'middle' });
  wf(ctx, [[162, 300], [174, 300]], { color: X.COL.wire, lw: 2.4 });
  X.resistor(ctx, 212, 300, 72, { color: '#dbe7fb', active: 0.35 });
  text(ctx, 'R₁ 10 kΩ', 212, 268, { size: 11, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  wf(ctx, [[248, 300], [282, 300], [282, op.minusY]], { color: X.COL.wire, lw: 2.4 });
  // giriş 2: V2=1V, R2=20k
  circle(ctx, 140, 450, 22, { fill: 'rgba(9,15,27,0.95)', stroke: X.COL.i, lw: 2 });
  text(ctx, '1 V', 140, 455, { size: 12, family: 'mono', weight: 700, color: X.COL.i, align: 'center', baseline: 'middle' });
  wf(ctx, [[162, 450], [174, 450]], { color: X.COL.wire, lw: 2.4 });
  X.resistor(ctx, 212, 450, 72, { color: '#dbe7fb', active: 0.2 });
  text(ctx, 'R₂ 20 kΩ', 212, 494, { size: 11, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  wf(ctx, [[248, 450], [344, 450], [344, op.minusY]], { color: X.COL.wire, lw: 2.4 });
  // node hattı
  wf(ctx, [[282, op.minusY], [op.inMinus[0], op.minusY]], { color: X.COL.wire, lw: 2.4 });
  X.nodeDot(ctx, 282, op.minusY, { r: 4.5 });
  X.nodeDot(ctx, 314, op.minusY, { r: 4.5 });
  X.nodeDot(ctx, 344, op.minusY, { r: 4.5 });
  tag(ctx, 314, op.minusY + 42, 'sanal toprak 0 V', { color: b, bg: withAlpha(b, 0.08), border: withAlpha(b, 0.24), size: 10.5, weight: 600, align: 'center' });
  // Rf
  wf(ctx, [[314, op.minusY], [314, 250], [382, 250]], { color: X.COL.wire, lw: 2.4 });
  X.resistor(ctx, 430, 250, 92, { color: '#dbe7fb', active: 0.35 });
  wf(ctx, [[476, 250], [610, 250], [610, op.cy], [op.out[0], op.out[1]]], { color: X.COL.wire, lw: 2.4 });
  text(ctx, 'Rf 10 kΩ', 430, 220, { size: 11, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  X.nodeDot(ctx, 610, op.cy, { r: 4.5 });
  // akışlar
  flow(ctx, [[162, 300], [248, 300], [282, 300], [282, op.minusY]], t, { count: 3, speed: 75, color: X.COL.i, size: 3.0 });
  flow(ctx, [[162, 450], [248, 450], [344, 450], [344, op.minusY]], t, { count: 1.8, speed: 45, color: X.COL.i, size: 3.0 });
  flow(ctx, [[314, op.minusY], [314, 250], [476, 250], [610, 250], [610, op.cy]], t, { count: 5, speed: 100, color: b, size: 3.2 });
  text(ctx, 'Vout = −2,50 V', 628, op.cy - 10, { size: 12.5, family: 'mono', weight: 600, color: X.COL.i });
  // hesap kutusu
  roundRect(ctx, 108, 572, 704, 164, 16); ctx.fillStyle = 'rgba(10,17,31,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.24); ctx.lineWidth = 1.3; ctx.stroke();
  text(ctx, 'I₁ = 2 V / 10 kΩ = 0,20 mA', 132, 606, { size: 15, family: 'mono', weight: 600, color: b });
  text(ctx, 'I₂ = 1 V / 20 kΩ = 0,05 mA', 132, 634, { size: 15, family: 'mono', weight: 600, color: b });
  text(ctx, 'ΣI = 0,25 mA  →  Vout = −10 kΩ × 0,25 mA = −2,50 V', 132, 668, { size: 15.5, family: 'mono', weight: 600, color: X.COL.i });
  text(ctx, 'Vout = −Rf · (V₁/R₁ + V₂/R₂ + …)', 132, 704, { size: 13, family: 'mono', color: 'rgba(214,228,246,0.68)' });

  // Sağ üst: fark alıcı
  panel(ctx, 864, 186, 656, 274, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 864, 186, 'FARK ALICI — ORTAK MOD REDDİ', X.COL.i);
  // blok
  roundRect(ctx, 1070, 282, 190, 100, 16); ctx.fillStyle = withAlpha(X.COL.i, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(X.COL.i, 0.35); ctx.lineWidth = 1.6; ctx.stroke();
  text(ctx, 'Ad', 1165, 326, { size: 24, family: 'display', weight: 600, color: '#f7f9fd', align: 'center' });
  text(ctx, 'fark yükselteci', 1165, 354, { size: 10.5, family: 'mono', color: X.COL.dim, align: 'center' });
  // iki giriş: V1 ve V2; ortak mod gürültü aynı
  const sigs = [[930, 300, '+'], [930, 372, '−']];
  sigs.forEach(([sx, sy]) => {
    wf(ctx, [[sx, sy], [1070, sy + (sy === 300 ? 25 : -25)]], { color: X.COL.wire, lw: 2.2 });
    circle(ctx, sx, sy, 18, { fill: 'rgba(9,27,22,0.9)', stroke: a, lw: 1.8 });
  });
  text(ctx, 'V₁ + gürültü', 892, 306, { size: 11, family: 'mono', weight: 600, color: a });
  text(ctx, 'V₂ + gürültü', 892, 386, { size: 11, family: 'mono', weight: 600, color: a });
  for (let i = 0; i < 4; i++) {
    const ph = mod(t * 0.5 + i / 4, 1);
    glowDot(ctx, lerp(948, 1070, ph), lerp(300, 325, ph), 3, a, 10, Math.sin(Math.PI * ph) * 0.8);
    glowDot(ctx, lerp(948, 1070, ph), lerp(372, 347, ph), 3, a, 10, Math.sin(Math.PI * ph) * 0.8);
  }
  wf(ctx, [[1260, 332], [1330, 332]], { color: X.COL.wire, lw: 2.2 });
  text(ctx, 'Vout', 1344, 338, { size: 12, family: 'mono', weight: 600, color: X.COL.i });
  tag(ctx, 1440, 300, 'ortak mod silinir', { color: X.COL.good, bg: withAlpha(X.COL.good, 0.08), border: withAlpha(X.COL.good, 0.24), size: 10.5, weight: 600, align: 'center' });
  text(ctx, 'CMRR = 20·log₁₀(Ad / Acm)', 892, 430, { size: 15, family: 'mono', weight: 600, color: '#f7f9fd' });
  text(ctx, 'Direnç eşleşmesi %1 bozulursa CMRR ≈ 40 dB’lere düşebilir.', 892, 456, { size: 11.5, weight: 500, color: 'rgba(212,226,244,0.66)' });

  // Sağ alt: enstrümantasyon
  panel(ctx, 864, 480, 656, 280, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 864, 480, 'ENSTRÜMANTASYON YÜKSELTECİ', b);
  const blocks = [
    { x: 896, y: 570, w: 118, h: 76, t: 'A1', s: 'tampon' },
    { x: 896, y: 660, w: 118, h: 76, t: 'A2', s: 'tampon' },
    { x: 1090, y: 614, w: 130, h: 80, t: 'A3', s: 'fark' },
  ];
  blocks.forEach((bl) => {
    roundRect(ctx, bl.x, bl.y, bl.w, bl.h, 12); ctx.fillStyle = withAlpha(b, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.32); ctx.lineWidth = 1.4; ctx.stroke();
    text(ctx, bl.t, bl.x + bl.w / 2, bl.y + 34, { size: 18, family: 'display', weight: 600, color: '#f7f9fd', align: 'center' });
    text(ctx, bl.s, bl.x + bl.w / 2, bl.y + 56, { size: 10, family: 'mono', color: X.COL.dim, align: 'center' });
  });
  wf(ctx, [[1014, 608], [1046, 608], [1046, 640], [1090, 640]], { color: X.COL.wire, lw: 2.2 });
  wf(ctx, [[1014, 698], [1046, 698], [1046, 668], [1090, 668]], { color: X.COL.wire, lw: 2.2 });
  wf(ctx, [[1220, 654], [1280, 654]], { color: X.COL.wire, lw: 2.2 });
  text(ctx, 'Rg', 1052, 602, { size: 11, family: 'mono', weight: 600, color: a });
  flow(ctx, [[1014, 608], [1046, 608], [1046, 640], [1090, 640]], t, { count: 2, speed: 70, color: X.COL.i, size: 2.8 });
  flow(ctx, [[1014, 698], [1046, 698], [1046, 668], [1090, 668]], t, { count: 2, speed: 70, color: X.COL.i, size: 2.8 });
  // kazanç formülü ve uygulamalar
  text(ctx, 'Av = (1 + 2R/Rg) · (Rf/Rin)', 1310, 578, { size: 16, family: 'mono', weight: 600, color: b });
  text(ctx, 'Tek dirençle kazanç ayarı', 1310, 604, { size: 11.5, weight: 500, color: 'rgba(212,226,244,0.66)' });
  const use = ['Sensör köprüsü', 'EKG / EEG ön uç', 'Endüstriyel 4–20 mA'];
  use.forEach((u2, i) => tag(ctx, 1310, 638 + i * 32, u2, { color: '#e9f1fc', bg: 'rgba(255,255,255,0.045)', border: 'rgba(255,255,255,0.1)', size: 10.5, weight: 600 }));
  text(ctx, 'Yüksek Zin · yüksek CMRR · düşük gürültü', 892, 744, { size: 10.5, family: 'mono', color: X.COL.dim });
}

// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('İntegral, Türev ve Dalga Şekillendirme', 'Geri beslemedeki C integral alır, R türev: kare → üçgen, sinüs → kosinüs.');

  // ============ İNTEGRAL ============
  panel(ctx, 80, 186, 720, 574, { fill: 'rgba(7,12,22,0.72)', stroke: withAlpha(a, 0.25), r: 22 });
  pTitle(ctx, 80, 186, 'EVREN İNTEGRAL ALICI', a);
  text(ctx, 'Vout = −(1/RC) ∫ Vin dt', 106, 250, { size: 15.5, family: 'mono', weight: 600, color: b });
  const op1 = X.opamp(ctx, 450, 404, 140, { minusTop: true, label: 'OP-AMP' });
  // input
  circle(ctx, 132, op1.minusY, 22, { fill: 'rgba(9,15,27,0.95)', stroke: a, lw: 2 });
  text(ctx, '±1 V', 132, op1.minusY - 36, { size: 11, family: 'mono', weight: 600, color: a, align: 'center' });
  wf(ctx, [[154, op1.minusY], [180, op1.minusY]], { color: X.COL.wire, lw: 2.4 });
  X.resistor(ctx, 218, op1.minusY, 76, { color: '#dbe7fb', active: 0.3 });
  text(ctx, 'R 10 kΩ', 218, op1.minusY - 30, { size: 11, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  wf(ctx, [[256, op1.minusY], [op1.inMinus[0], op1.minusY]], { color: X.COL.wire, lw: 2.4 });
  X.nodeDot(ctx, 300, op1.minusY, { r: 4.5 });
  // C geri besleme
  wf(ctx, [[300, op1.minusY], [300, 286], [366, 286]], { color: X.COL.wire, lw: 2.4 });
  X.capacitor(ctx, 414, 286, 96, { color: '#dbe7fb' });
  text(ctx, 'C 10 nF', 414, 326, { size: 11, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  wf(ctx, [[462, 286], [604, 286], [604, op1.cy], [op1.out[0], op1.out[1]]], { color: X.COL.wire, lw: 2.4 });
  X.nodeDot(ctx, 604, op1.cy, { r: 4.5 });
  // plus toprak
  wf(ctx, [[op1.inPlus[0], op1.inPlus[1]], [278, op1.inPlus[1]], [278, 474]], { color: X.COL.wire, lw: 2.4 });
  X.ground(ctx, 278, 480, { s: 0.74 });
  flow(ctx, [[154, op1.minusY], [180, op1.minusY]], t, { count: 3, speed: 70, color: X.COL.i, size: 3.0 });
  flow(ctx, [[300, op1.minusY], [300, 286], [462, 286], [604, 286], [604, op1.cy]], t, { count: 4, speed: 90, color: b, size: 3.0 });
  text(ctx, 'Vout', 622, op1.cy - 8, { size: 12, family: 'mono', weight: 600, color: X.COL.i });
  X.scope(ctx, 108, 512, 664, 224, {
    title: 'KARE DALGA → ÜÇGEN DALGA · RC = 100 µs', sub: 'eğim = 1/RC = 10 V/ms', accent: a, t,
    traces: [
      { fn: (u) => (mod(u * 4 + t * 0.2, 1) < 0.5 ? 1 : -1), color: a, lw: 2.0, amp: 26, glow: 6 },
      { fn: (u) => { const ph = mod(u * 4 + t * 0.2, 1); return 0.5 - ph; }, color: X.COL.i, lw: 2.6, amp: 58, glow: 10 },
    ],
  });

  // ============ TÜREV ============
  panel(ctx, 824, 186, 696, 574, { fill: 'rgba(7,12,22,0.72)', stroke: withAlpha(X.COL.i, 0.25), r: 22 });
  pTitle(ctx, 824, 186, 'EVREN TÜREV ALICI', X.COL.i);
  text(ctx, 'Vout = −R · C · dVin/dt', 850, 250, { size: 15.5, family: 'mono', weight: 600, color: b });
  const op2 = X.opamp(ctx, 1150, 404, 140, { minusTop: true, label: 'OP-AMP' });
  circle(ctx, 900, op2.minusY, 22, { fill: 'rgba(9,15,27,0.95)', stroke: X.COL.i, lw: 2 });
  ctx.save(); ctx.beginPath(); ctx.arc(900, op2.minusY, 17, 0, TAU); ctx.clip();
  D.plot(ctx, (u) => Math.sin(TAU * 1.5 * u - t * 2.4), { x: 878, y: op2.minusY, w: 44, amp: 9, color: X.COL.i, lw: 2, samples: 50 });
  ctx.restore();
  text(ctx, 'Vin', 900, op2.minusY - 36, { size: 11, family: 'mono', weight: 600, color: X.COL.i, align: 'center' });
  wf(ctx, [[922, op2.minusY], [966, op2.minusY]], { color: X.COL.wire, lw: 2.4 });
  X.capacitor(ctx, 1004, op2.minusY, 76, { color: '#dbe7fb' });
  text(ctx, 'C 10 nF', 1004, op2.minusY - 30, { size: 11, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  wf(ctx, [[1042, op2.minusY], [op2.inMinus[0], op2.minusY]], { color: X.COL.wire, lw: 2.4 });
  X.nodeDot(ctx, 1058, op2.minusY, { r: 4.5 });
  wf(ctx, [[1058, op2.minusY], [1058, 286], [1114, 286]], { color: X.COL.wire, lw: 2.4 });
  X.resistor(ctx, 1162, 286, 92, { color: '#dbe7fb', active: 0.3 });
  text(ctx, 'R 10 kΩ', 1162, 256, { size: 11, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  wf(ctx, [[1208, 286], [1286, 286], [1286, op2.cy], [op2.out[0], op2.out[1]]], { color: X.COL.wire, lw: 2.4 });
  X.nodeDot(ctx, 1286, op2.cy, { r: 4.5 });
  wf(ctx, [[op2.inPlus[0], op2.inPlus[1]], [1052, op2.inPlus[1]], [1052, 474]], { color: X.COL.wire, lw: 2.4 });
  X.ground(ctx, 1052, 480, { s: 0.74 });
  flow(ctx, [[922, op2.minusY], [966, op2.minusY]], t, { count: 2, speed: 65, color: X.COL.i, size: 3.0 });
  flow(ctx, [[1058, op2.minusY], [1058, 286], [1208, 286], [1286, 286], [1286, op2.cy]], t, { count: 4, speed: 90, color: b, size: 3.0 });
  text(ctx, 'Vout = −RC·ω·cos(ωt)', 1310, op2.cy + 4, { size: 11, family: 'mono', weight: 600, color: X.COL.dim });
  X.scope(ctx, 852, 512, 640, 224, {
    title: 'SİNÜS → KOSİNÜS (90° önde) · RC = 100 µs', accent: X.COL.i, t,
    traces: [
      { fn: (u) => Math.sin(TAU * 2 * u - t * 2.4), color: X.COL.i, lw: 2.2, amp: 40, glow: 8 },
      { fn: (u) => Math.cos(TAU * 2 * u - t * 2.4), color: b, lw: 2.4, amp: 30, glow: 8, dash: [7, 4] },
    ],
  });
}

// ---------------------------------------------------------------------------
function scene5(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Karşılaştırıcı ve Schmitt Trigger', 'Geri besleme yoksa raylara çakılır; pozitif geri besleme histerezis ekleyip gürültüyü susturur.');

  // Sol: karşılaştırıcı + gürültü
  panel(ctx, 80, 186, 720, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'KARŞILAŞTIRICI — GERİ BESLEME YOK', a);
  const op1 = X.opamp(ctx, 430, 340, 140, { minusTop: false, label: 'COMP', color: '#dbe7fb' });
  // plus girişe sinyal, minus girişe 0 V
  circle(ctx, 140, op1.plusY, 22, { fill: 'rgba(9,15,27,0.95)', stroke: a, lw: 2 });
  ctx.save(); ctx.beginPath(); ctx.arc(140, op1.plusY, 17, 0, TAU); ctx.clip();
  D.plot(ctx, (u) => Math.sin(TAU * 1.5 * u - t * 2.4), { x: 118, y: op1.plusY, w: 44, amp: 9, color: a, lw: 2, samples: 50 });
  ctx.restore();
  text(ctx, 'Vin', 140, op1.plusY - 36, { size: 12, family: 'mono', weight: 600, color: a, align: 'center' });
  wf(ctx, [[162, op1.plusY], [op1.inPlus[0], op1.plusY]], { color: X.COL.wire, lw: 2.4 });
  wf(ctx, [[op1.inMinus[0], op1.inMinus[1]], [260, op1.inMinus[1]], [260, 470]], { color: X.COL.wire, lw: 2.4 });
  X.ground(ctx, 260, 476, { s: 0.74 });
  text(ctx, '0 V eşik', 300, op1.inMinus[1] + 4, { size: 11.5, family: 'mono', color: X.COL.dim });
  wf(ctx, [[op1.out[0], op1.out[1]], [620, op1.cy]], { color: X.COL.wire, lw: 2.4 });
  text(ctx, 'Vout = ±10 V', 636, op1.cy + 4, { size: 12, family: 'mono', weight: 600, color: X.COL.i });
  flow(ctx, [[162, op1.plusY], [op1.inPlus[0], op1.plusY]], t, { count: 3, speed: 70, color: X.COL.i, size: 3.0 });
  // gürültü dalga şekli (chatter)
  X.scope(ctx, 108, 508, 664, 228, {
    title: 'GÜRÜLTÜLÜ GİRİŞ → EŞİK CİVARI TİTREME', accent: a, t,
    traces: [
      { fn: (u) => Math.sin(TAU * 2 * u - t * 2.2) + 0.16 * Math.sin(TAU * 23 * u + t * 5) * Math.exp(-Math.abs(Math.sin(TAU * 2 * u - t * 2.2)) * 9), color: a, lw: 1.8, amp: 28, glow: 4 },
      { fn: (u) => { const s = Math.sin(TAU * 2 * u - t * 2.2) + 0.16 * Math.sin(TAU * 23 * u + t * 5); return s > 0 ? 1 : -1; }, color: X.COL.hot, lw: 2.2, amp: 52, glow: 8 },
    ],
  });
  text(ctx, 'Sıfır geçişinde gürültü çıkışı defalarca zıplatır.', 108, 752, { size: 11, family: 'mono', color: X.COL.hot });

  // Sağ: Schmitt trigger
  panel(ctx, 824, 186, 696, 574, { fill: 'rgba(7,12,22,0.72)', stroke: withAlpha(b, 0.25), r: 22 });
  pTitle(ctx, 824, 186, 'SCHMITT TRIGGER — HİSTEREZİS', b);
  const op2 = X.opamp(ctx, 1150, 350, 130, { minusTop: false, label: 'COMP', color: '#dbe7fb' });
  // Vin eksi girişe
  circle(ctx, 880, op2.minusY, 20, { fill: 'rgba(9,15,27,0.95)', stroke: a, lw: 2 });
  text(ctx, 'Vin', 880, op2.minusY + 38, { size: 11, family: 'mono', weight: 600, color: a, align: 'center' });
  wf(ctx, [[900, op2.minusY], [op2.inMinus[0], op2.minusY]], { color: X.COL.wire, lw: 2.4 });
  // artı giriş: çıkıştan R2, topraktan R1
  X.nodeDot(ctx, 1016, op2.plusY, { r: 4.5 });
  wf(ctx, [[op2.inPlus[0], op2.plusY], [1016, op2.plusY]], { color: X.COL.wire, lw: 2.4 });
  wf(ctx, [[1016, op2.plusY], [1016, 420]], { color: X.COL.wire, lw: 2.4 });
  X.resistor(ctx, 1016, 448, 56, { orient: 'v', color: '#dbe7fb', active: 0.25 });
  wf(ctx, [[1016, 476], [1016, 492]], { color: X.COL.wire, lw: 2.4 });
  X.ground(ctx, 1016, 498, { s: 0.66 });
  text(ctx, 'R₁ 1 kΩ', 992, 446, { size: 10.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'right' });
  wf(ctx, [[1016, op2.plusY], [1016, 262], [1240, 262], [1240, 278]], { color: X.COL.wire, lw: 2.4 });
  X.resistor(ctx, 1140, 262, 86, { color: '#dbe7fb', active: 0.25 });
  text(ctx, 'R₂ 9 kΩ', 1140, 232, { size: 10.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  // çıkış
  wf(ctx, [[op2.out[0], op2.out[1]], [1326, op2.cy]], { color: X.COL.wire, lw: 2.4 });
  wf(ctx, [[1326, op2.cy], [1326, 278], [1240, 278]], { color: X.COL.wire, lw: 2.4, alpha: 0 });
  wf(ctx, [[op2.out[0], op2.out[1]], [1326, op2.cy], [1326, 278]], { color: X.COL.wire, lw: 2.4 });
  X.nodeDot(ctx, 1326, op2.cy, { r: 4.5 });
  text(ctx, 'Vout', 1342, op2.cy + 5, { size: 11.5, family: 'mono', weight: 600, color: X.COL.i });
  flow(ctx, [[900, op2.minusY], [op2.inMinus[0], op2.minusY]], t, { count: 2, speed: 70, color: X.COL.i, size: 2.8 });
  // histerezis grafiği (sağ orta-alt)
  const gx = 866, gy = 566, gw = 268, gh = 156;
  X.graphFrame(ctx, gx, gy, gw, gh, {
    xLabel: 'Vin (V)', yLabel: 'Vout (V)', gridX: 4, gridY: 2, zeroX: 0.5, yTicks: [{ p: 0.5, l: '0' }, { p: 0.95, l: '+10' }, { p: 0.05, l: '−10' }],
    xTicks: [{ p: 0.25, l: '−1' }, { p: 0.5, l: '0' }, { p: 0.75, l: '+1' }],
  });
  // histerezis döngüsü: +1V üstünde +10, -1V altında -10; ok yönleriyle
  ctx.save(); ctx.strokeStyle = b; ctx.lineWidth = 3; ctx.shadowColor = b; ctx.shadowBlur = 10;
  ctx.beginPath();
  // alt kol: soldan sağa -10 (Vin -2 → +1)
  ctx.moveTo(gx + 12, gy + gh - 14); ctx.lineTo(gx + gw * 0.75, gy + gh - 14); ctx.lineTo(gx + gw * 0.75, gy + 14);
  // üst kol: sağdan sola +10 (Vin +2 → -1)
  ctx.lineTo(gx + gw * 0.25, gy + 14); ctx.lineTo(gx + gw * 0.25, gy + gh - 14); ctx.lineTo(gx + 12, gy + gh - 14);
  ctx.stroke(); ctx.restore();
  // canlı giriş noktası
  const vin = 1.8 * Math.sin(t * 0.8);
  const outHigh = vin > -1 && (vin > 1 || Math.sin(t * 0.8) > 0);
  const vx = gx + ((vin + 2) / 4) * gw, vy = outHigh ? gy + 14 : gy + gh - 14;
  glowDot(ctx, vx, vy, 5, '#ffffff', 12, 1);
  // eşik etiketleri
  tag(ctx, gx + gw * 0.75, gy - 12, 'VTH = +1 V', { color: '#0a101c', bg: b, size: 9.5, weight: 700, padX: 6, padY: 3.5, r: 5, align: 'center' });
  tag(ctx, gx + gw * 0.25, gy - 12, 'VTL = −1 V', { color: '#0a101c', bg: a, size: 9.5, weight: 700, padX: 6, padY: 3.5, r: 5, align: 'center' });
  // sağ: temiz çıkış dalgası
  X.scope(ctx, 1160, 452, 336, 150, {
    title: 'TEMİZ ÇIKIŞ', accent: b, t,
    traces: [{ fn: (u) => (Math.sin(TAU * 1.5 * u - t * 1.6) > 0.5 ? 1 : -1), color: b, lw: 2.4, amp: 48, glow: 8 }],
  });
  text(ctx, 'VTH = +Vsat · R₁/(R₁+R₂) = +10 × 1/10 = +1 V', 1160, 624, { size: 11, family: 'mono', weight: 600, color: 'rgba(226,238,255,0.82)' });
  text(ctx, 'Histerezis genişliği = 2 V; giriş ±1 V arasında kaldıkça çıkış kararlı.', 1160, 650, { size: 11, weight: 500, color: 'rgba(212,226,244,0.66)' });
  text(ctx, 'Çıkış geri beslemesi eşiği kaydırır → pozitif geri besleme.', 1160, 676, { size: 11, color: 'rgba(212,226,244,0.5)' });
}

export function renderCh08(E) {
  const fns = [scene1, scene2, scene3, scene4, scene5];
  (fns[E.sceneIndex] || scene1)(E);
}
