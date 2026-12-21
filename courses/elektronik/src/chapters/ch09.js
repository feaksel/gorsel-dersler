// Bölüm 09 — Filtreler ve Frekans Dünyası (4 sahne)
import * as D from '../engine/draw.js';
import * as X from '../engine/elec.js';

const { TAU, clamp, lerp, withAlpha, mod, ease, prog } = D;
const { panel, roundRect, text, circle, line, glowDot, arrow, paragraph, tag } = D;
const wf = X.wire, flow = X.flow;

function pTitle(ctx, x, y, label, color) {
  text(ctx, label, x + 24, y + 34, { size: 11.5, family: 'mono', weight: 600, color, ls: 1.35 });
}

// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Frekans Alanı ve RC Alçak Geçiren', 'R seri, C paralel: alçak frekans geçer, yüksek frekans söner. fc = 1/(2πRC) = 1,59 kHz.');

  // Sol: devre + dalga örnekleri
  panel(ctx, 80, 186, 740, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'RC ALÇAK GEÇİREN — 1. DERECE', a);
  const y0 = 322;
  circle(ctx, 152, y0, 24, { fill: 'rgba(9,15,27,0.95)', stroke: a, lw: 2.2 });
  ctx.save(); ctx.beginPath(); ctx.arc(152, y0, 19, 0, TAU); ctx.clip();
  D.plot(ctx, (u) => Math.sin(TAU * 1.5 * u - t * 2.4), { x: 128, y: y0, w: 48, amp: 10, color: a, lw: 2, samples: 50 });
  ctx.restore();
  text(ctx, 'Vin', 152, y0 - 40, { size: 12, family: 'mono', weight: 600, color: a, align: 'center' });
  wf(ctx, [[176, y0], [206, y0]], { color: X.COL.wire, lw: 2.6 });
  X.resistor(ctx, 266, y0, 106, { color: '#dbe7fb', active: 0.4 });
  text(ctx, 'R = 1 kΩ', 266, y0 - 36, { size: 12.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  wf(ctx, [[319, y0], [470, y0]], { color: X.COL.wire, lw: 2.6 });
  X.nodeDot(ctx, 410, y0, { r: 5 });
  wf(ctx, [[410, y0], [410, 366]], { color: X.COL.wire, lw: 2.6 });
  X.capacitor(ctx, 410, 400, 76, { orient: 'v', color: '#dbe7fb', label: '', value: '' });
  text(ctx, 'C = 100 nF', 442, 404, { size: 12.5, family: 'mono', weight: 600, color: '#e9f1fc' });
  wf(ctx, [[410, 434], [410, 486]], { color: X.COL.wire, lw: 2.6 });
  // alt dönüş
  wf(ctx, [[112, y0], [112, 486], [410, 486]], { color: X.COL.wire, lw: 2.2, alpha: 0.7 });
  X.ground(ctx, 410, 492, { s: 0.8 });
  wf(ctx, [[470, y0], [660, y0]], { color: X.COL.wire, lw: 2.6 });
  text(ctx, 'Vout', 684, y0 + 5, { size: 12.5, family: 'mono', weight: 600, color: X.COL.i });
  const fSweep = Math.pow(10, lerp(1.5, 5, 0.5 + 0.5 * Math.sin(t * 0.4)));
  const att = 1 / Math.sqrt(1 + Math.pow(fSweep / 1591.55, 2));
  flow(ctx, [[176, y0], [206, y0]], t, { count: 2, speed: 60, color: X.COL.i, size: 3.2, alpha: 0.4 + 0.6 * att });
  flow(ctx, [[319, y0], [410, y0]], t, { count: 3, speed: 60, color: X.COL.i, size: 3.2, alpha: 0.25 + 0.75 * att });
  // iki örnek dalga
  roundRect(ctx, 106, 536, 328, 96, 14); ctx.fillStyle = 'rgba(5,11,20,0.86)'; ctx.fill(); ctx.strokeStyle = withAlpha(X.COL.good, 0.25); ctx.lineWidth = 1.2; ctx.stroke();
  D.plot(ctx, (u) => Math.sin(TAU * 1.5 * u - t * 2.2), { x: 122, y: 584, w: 196, amp: 24, color: X.COL.good, lw: 2.4, samples: 100, glow: 6 });
  text(ctx, '100 Hz', 332, 568, { size: 11.5, family: 'mono', weight: 600, color: X.COL.good });
  text(ctx, 'geçer · %100', 332, 592, { size: 11, family: 'mono', color: 'rgba(212,226,244,0.66)' });
  text(ctx, '0 dB', 332, 614, { size: 11.5, family: 'mono', weight: 600, color: X.COL.dim });
  roundRect(ctx, 450, 536, 336, 96, 14); ctx.fillStyle = 'rgba(5,11,20,0.86)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.25); ctx.lineWidth = 1.2; ctx.stroke();
  D.plot(ctx, (u) => Math.sin(TAU * 9 * u - t * 4.2) * 0.09, { x: 466, y: 584, w: 176, amp: 24, color: a, lw: 2, samples: 160 });
  text(ctx, '20 kHz', 650, 568, { size: 11.5, family: 'mono', weight: 600, color: a });
  text(ctx, 'söner · %8', 650, 592, { size: 11, family: 'mono', color: 'rgba(212,226,244,0.66)' });
  text(ctx, '−22 dB', 650, 614, { size: 11.5, family: 'mono', weight: 600, color: a });
  text(ctx, 'Süpürme: f = ' + X.fmtHz(fSweep) + '  →  kazanç = ' + X.fmtTr(20 * Math.log10(att), 1) + ' dB', 106, 668, { size: 12, family: 'mono', weight: 600, color: X.COL.i });

  // Sağ: Bode
  panel(ctx, 844, 186, 676, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 844, 186, 'BODE — GENLİK VE FAZ', b);
  const fc = 1 / (2 * Math.PI * 1000 * 100e-9);
  const mag = (f) => -10 * Math.log10(1 + Math.pow(f / fc, 2));
  const ph = (f) => -(Math.atan(f / fc) * 180) / Math.PI;
  const cursorF = Math.pow(10, lerp(2, 5, 0.5 + 0.5 * Math.sin(t * 0.35)));
  X.bodePlot(ctx, 916, 268, 560, 344, {
    fMin: 100, fMax: 100000, gainMax: 6, gainMin: -42, magFn: mag, color: a, cursorF, fill: withAlpha(a, 0.08),
  });
  const fcx = 916 + ((Math.log10(fc) - 2) / 3) * 560;
  const fcy = 268 + 344 - ((-3.01 + 42) / 48) * 344;
  glowDot(ctx, fcx, fcy, 6, '#ffffff', 16, 1);
  D.line(ctx, fcx, 268, fcx, 612, { color: withAlpha(b, 0.5), lw: 1.3, dash: [4, 5] });
  tag(ctx, fcx, 256, 'fc = 1,59 kHz', { color: '#0a101c', bg: b, size: 10.5, weight: 700, padX: 7, padY: 4, r: 6, align: 'center' });
  tag(ctx, 1476, 612, '−20 dB / dekad', { color: a, bg: withAlpha(a, 0.08), border: withAlpha(a, 0.24), size: 11, weight: 600, align: 'right' });
  tag(ctx, 916, 634, '— faz (derece)', { color: X.COL.purple, bg: withAlpha(X.COL.purple, 0.08), border: withAlpha(X.COL.purple, 0.22), size: 10.5, weight: 600 });
  X.readoutBox(ctx, 876, 660, 198, 78, 'KESİM FREKANSI', '1,59 kHz', { accent: b });
  X.readoutBox(ctx, 1086, 660, 198, 78, 'fc KAZANCI', '−3,01 dB', { accent: a });
  X.readoutBox(ctx, 1296, 660, 196, 78, 'fc FAZ KAYMASI', '−45°', { accent: X.COL.purple });
  text(ctx, 'f = ' + X.fmtHz(cursorF) + '  ·  |H| = ' + X.fmtTr(mag(cursorF), 1) + ' dB  ·  φ = ' + X.fmtTr(ph(cursorF), 0) + '°', 1476, 754, { size: 10.5, family: 'mono', color: X.COL.dim, align: 'right' });
}

// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('LC Rezonans ve Q', 'L ve C enerjiyi takas eder: f₀ = 1/(2π√LC) = 159 kHz; Q = 1/R·√(L/C).');

  // Sol: RLC + enerji salınımı
  panel(ctx, 80, 186, 700, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'SERİ RLC — ENERJİ TAKASI', a);
  const T = 330, B = 566, L = 160, R = 660;
  wf(ctx, [[L, T], [R, T], [R, B], [L, B], [L, T]], { color: X.COL.wire, lw: 2.8 });
  // kaynak solda
  circle(ctx, L, 448, 30, { fill: 'rgba(9,15,27,0.96)', stroke: b, lw: 2.2 });
  text(ctx, '~', L, 448, { size: 22, family: 'mono', weight: 700, color: b, align: 'center', baseline: 'middle' });
  text(ctx, 'AC', L - 44, 452, { size: 11, family: 'mono', color: X.COL.dim, align: 'right' });
  // elemanlar: R üstte, L sağda, C altta
  const ePhase = 0.5 + 0.5 * Math.sin(t * 2.2); // 1 → C dolu, 0 → L dolu
  X.resistor(ctx, 360, T, 130, { color: '#dbe7fb', active: 0.25 });
  text(ctx, 'R', 360, T - 34, { size: 12.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  const field = 1 - ePhase;
  X.inductor(ctx, R, 448, 150, { orient: 'v', color: '#dbe7fb', field });
  text(ctx, 'L = 10 µH', R + 38, 432, { size: 11.5, family: 'mono', weight: 600, color: '#e9f1fc' });
  X.capacitor(ctx, 410, B, 140, { color: '#dbe7fb', charge: ePhase });
  text(ctx, 'C = 100 nF', 410, B - 40, { size: 11.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  // enerji barları (C vs L)
  text(ctx, 'ELEKTRİK (C)', 112, 680, { size: 10.5, family: 'mono', weight: 600, color: X.COL.v });
  roundRect(ctx, 222, 668, 190, 14, 7); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
  roundRect(ctx, 222, 668, Math.max(4, 190 * ePhase), 14, 7); ctx.fillStyle = X.COL.v; ctx.fill();
  text(ctx, 'MANYETİK (L)', 112, 718, { size: 10.5, family: 'mono', weight: 600, color: a });
  roundRect(ctx, 222, 706, 190, 14, 7); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
  roundRect(ctx, 222, 706, Math.max(4, 190 * field), 14, 7); ctx.fillStyle = a; ctx.fill();
  text(ctx, 'Enerji C ↔ L arasında salınır; R her turda bir kısmını ısıtır.', 430, 714, { size: 10.5, color: 'rgba(212,226,244,0.66)', maxWidth: 320 });
  // akım animasyonu salınan
  const s = 0.5 + 0.5 * Math.sin(t * 2.2);
  for (let i = 0; i < 8; i++) {
    const ph = mod(i / 8 + t * 0.12 * Math.sin(t * 1.1), 1);
    const pts = [[L, T], [R, T], [R, B], [L, B], [L, T]];
    const [px, py] = X.pointAt(pts, ph);
    glowDot(ctx, px, py, 3.4, X.COL.i, 10, 0.35 + 0.55 * Math.abs(Math.cos(t * 2.2)));
  }
  // okumalar
  X.readoutBox(ctx, 430, 620, 150, 74, 'f₀', '159 kHz', { accent: b });
  X.readoutBox(ctx, 592, 620, 156, 74, 'R = 10 Ω → Q', 'Q = 1', { accent: a });
  text(ctx, 'f₀ = 1/(2π√LC)  ·  Q = (1/R)√(L/C)', 112, 748, { size: 11, family: 'mono', color: X.COL.dim });

  // Sağ: rezonans eğrileri
  panel(ctx, 804, 186, 716, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 804, 186, 'REZONANS — AKIM GENLİĞİ vs FREKANS', b);
  const gx = 872, gy = 264, gw = 600, gh = 330;
  const f0 = 159154.94;
  X.graphFrame(ctx, gx, gy, gw, gh, {
    xLabel: 'f (kHz)', yLabel: 'bağıl akım |I| / Imax', gridX: 8, gridY: 4,
    xTicks: [50, 100, 150, 200, 250].map((k) => ({ p: (k - 40) / 230, l: `${k}` })),
    yTicks: [0, 0.5, 1].map((v) => ({ p: v, l: X.fmtTr(v, 1) })),
  });
  const px = (f) => gx + ((f - 40e3) / 230e3) * gw;
  const py = (v) => gy + gh - clamp(v, 0, 1.05) * gh;
  const curve = (Q) => (f) => 1 / Math.sqrt(1 + Math.pow(Q * (f / f0 - f0 / f), 2));
  X.plotXY(ctx, gx, gy, gw, gh, curve(1), { xMin: 40e3, xMax: 270e3, yMin: 0, yMax: 1, color: withAlpha(a, 0.75), lw: 2.4, dash: [6, 5] });
  X.plotXY(ctx, gx, gy, gw, gh, curve(10), { xMin: 40e3, xMax: 270e3, yMin: 0, yMax: 1, color: X.COL.i, lw: 3.2, glow: 12 });
  D.line(ctx, px(f0), gy, px(f0), gy + gh, { color: withAlpha(b, 0.45), lw: 1.3, dash: [4, 5] });
  tag(ctx, px(f0), gy - 14, 'f₀ = 159 kHz', { color: '#0a101c', bg: b, size: 10.5, weight: 700, padX: 7, padY: 4, r: 6, align: 'center' });
  text(ctx, 'Q = 1 (R = 10 Ω) · B = 159 kHz', px(255e3), gy + 54, { size: 11, family: 'mono', weight: 600, color: a, align: 'right' });
  text(ctx, 'Q = 10 (R = 1 Ω) · B = 15,9 kHz', px(250e3), gy + 96, { size: 11, family: 'mono', weight: 600, color: X.COL.i, align: 'right' });
  // canlı süpürme
  const fsw = 80e3 + (0.5 + 0.5 * Math.sin(t * 0.45)) * 150e3;
  D.line(ctx, px(fsw), gy, px(fsw), gy + gh, { color: 'rgba(255,255,255,0.24)', lw: 1.1 });
  glowDot(ctx, px(fsw), py(curve(10)(fsw)), 5, X.COL.i, 12, 1);
  glowDot(ctx, px(fsw), py(curve(1)(fsw)), 4, a, 10, 0.9);
  X.readoutBox(ctx, 848, 636, 206, 84, '10 Ω → Q = 1', 'B = 159 kHz', { accent: a });
  X.readoutBox(ctx, 1066, 636, 210, 84, '1 Ω → Q = 10', 'B = 15,9 kHz', { accent: X.COL.i });
  X.readoutBox(ctx, 1288, 636, 208, 84, 'Rezonansta |XL| = |XC|', '10 Ω', { accent: b });
  text(ctx, 'Yüksek Q = dar bant = yüksek seçicilik; radyo alıcılarının kalbi.', 848, 748, { size: 11, family: 'mono', color: X.COL.dim });
}

// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Aktif Filtreler: Sallen-Key ve Butterworth', 'Eşit R-C + op-amp: Q = 1/(3−K), K = 1 + Rf/Rg. Butterworth K = 1,586; Chebyshev K = 1,842.');

  // Sol: Sallen-Key şeması
  panel(ctx, 80, 186, 730, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'SALLEN-KEY ALÇAK GEÇİREN — 2. DERECE', a);
  const op = X.opamp(ctx, 500, 460, 130, { minusTop: true, label: 'OP-AMP' });
  // giriş düğümü x=120 → R1 → node A (300,395) → R2 → node B (500? inPlus lead)
  const yA = 352;
  circle(ctx, 112, yA, 22, { fill: 'rgba(9,15,27,0.95)', stroke: a, lw: 2 });
  text(ctx, 'Vin', 112, yA - 36, { size: 11.5, family: 'mono', weight: 600, color: a, align: 'center' });
  wf(ctx, [[134, yA], [158, yA]], { color: X.COL.wire, lw: 2.4 });
  X.resistor(ctx, 200, yA, 76, { color: '#dbe7fb', active: 0.35 });
  text(ctx, 'R', 200, yA - 30, { size: 11.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  wf(ctx, [[238, yA], [286, yA]], { color: X.COL.wire, lw: 2.4 });
  X.nodeDot(ctx, 270, yA, { r: 4.5 });
  X.resistor(ctx, 330, yA, 76, { color: '#dbe7fb', active: 0.3 });
  text(ctx, 'R', 330, yA - 30, { size: 11.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  // node B → + giriş (op.inPlus lead)
  const plusY = op.inPlus[1];
  wf(ctx, [[368, yA], [op.inPlus[0] - 50, yA], [op.inPlus[0] - 50, plusY], [op.inPlus[0], plusY]], { color: X.COL.wire, lw: 2.4 });
  X.nodeDot(ctx, 406, yA, { r: 4.5 });
  // C2 node B'den gnd'ye (dikey)
  wf(ctx, [[406, yA], [406, 540]], { color: X.COL.wire, lw: 2.4 });
  X.capacitor(ctx, 406, 572, 56, { orient: 'v', color: '#dbe7fb', label: '', value: '' });
  wf(ctx, [[406, 600], [406, 626]], { color: X.COL.wire, lw: 2.4 });
  X.ground(ctx, 406, 632, { s: 0.74 });
  text(ctx, 'C', 436, 578, { size: 11.5, family: 'mono', weight: 600, color: '#e9f1fc' });
  // C1 geri besleme: node A'dan çıkışa (op.out) — üst yoldan
  wf(ctx, [[270, yA], [270, 276], [376, 276]], { color: X.COL.wire, lw: 2.4 });
  X.capacitor(ctx, 430, 276, 88, { color: '#dbe7fb' });
  text(ctx, 'C', 430, 244, { size: 11.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  wf(ctx, [[474, 276], [676, 276], [676, op.cy], [op.out[0], op.out[1]]], { color: X.COL.wire, lw: 2.4 });
  X.nodeDot(ctx, 676, op.cy, { r: 4.5 });
  text(ctx, 'Vout', 700, op.cy + 5, { size: 12, family: 'mono', weight: 600, color: X.COL.i });
  // negatif geri besleme: − girişe Rf (çıkıştan) ve Rg (gnd'ye)
  const minusY = op.inMinus[1];
  wf(ctx, [[op.inMinus[0], minusY], [610, minusY], [610, 680]], { color: X.COL.wire, lw: 2.4 });
  text(ctx, '−', 0, 0, { size: 0, color: 'transparent' });
  X.nodeDot(ctx, 610, minusY, { r: 4.5 });
  // Rf: çıkıştan yukarı (676) → 610'e? çıkış düğümünden Rf ile − girişe: y=352? karışık olmasın diye y=560 seviyesinde
  // Basit: çıkış düğümü (676,460) → aşağı (676,560) → Rf yatay → (610,560) → yukarı − giriş (610,minusY)
  wf(ctx, [[676, op.cy], [676, 560], [664, 560]], { color: X.COL.wire, lw: 2.4 });
  X.resistor(ctx, 618, 560, 64, { orient: 'h', color: '#dbe7fb', active: 0.25 });
  wf(ctx, [[586, 560], [574, 560], [574, minusY], [op.inMinus[0], minusY]], { color: X.COL.wire, lw: 2.4 });
  text(ctx, 'Rf', 618, 590, { size: 10.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  // Rg: − giriş düğümünden gnd'ye
  wf(ctx, [[574, minusY], [574, 620]], { color: X.COL.wire, lw: 2.4 });
  X.resistor(ctx, 574, 660, 64, { orient: 'v', color: '#dbe7fb', active: 0.2 });
  wf(ctx, [[574, 692], [574, 712]], { color: X.COL.wire, lw: 2.4 });
  X.ground(ctx, 574, 718, { s: 0.66 });
  text(ctx, 'Rg', 544, 656, { size: 10.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'right' });
  // akış
  flow(ctx, [[134, yA], [158, yA]], t, { count: 2, speed: 65, color: X.COL.i, size: 2.8 });
  flow(ctx, [[238, yA], [270, yA], [286, yA]], t, { count: 2, speed: 65, color: X.COL.i, size: 2.8 });
  flow(ctx, [[270, yA], [270, 276], [376, 276], [474, 276], [676, 276], [676, op.cy]], t, { count: 4, speed: 90, color: b, size: 3.0 });
  X.readoutBox(ctx, 104, 648, 200, 84, 'EŞİT R, C', '10 kΩ · 10 nF', { accent: b });
  X.readoutBox(ctx, 316, 648, 206, 84, 'KESİM FREKANSI', '1,59 kHz', { accent: a });
  text(ctx, 'K = 1 + Rf/Rg   ·   Q = 1/(3 − K)', 104, 752, { size: 11, family: 'mono', color: X.COL.dim });

  // Sağ: aile karşılaştırması
  panel(ctx, 834, 186, 686, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 834, 186, 'BUTTERWORTH · CHEBYSHEV · BESSEL', b);
  const gx = 898, gy = 258, gw = 570, gh = 310;
  X.graphFrame(ctx, gx, gy, gw, gh, {
    xLabel: 'f / fc', yLabel: 'kazanç (dB)', gridX: 8, gridY: 4,
    xTicks: [0, 0.5, 1, 1.5, 2].map((v) => ({ p: v / 2, l: X.fmtTr(v, 1) })),
    yTicks: [-30, -20, -10, 0, 10].map((v) => ({ p: (v + 30) / 42, l: `${v}` })),
  });
  const fams = [
    { name: 'Chebyshev Q=0,864', Q: 0.8637, K: 1.8422, col: a },
    { name: 'Butterworth Q=0,707', Q: Math.SQRT1_2, K: 1.5858, col: b },
    { name: 'Bessel Q=0,577', Q: 0.5774, K: 1.268, col: X.COL.i },
  ];
  fams.forEach((f) => {
    const fn = (x) => { const magLin = f.K / Math.sqrt(Math.pow(1 - x * x, 2) + Math.pow(x / f.Q, 2)); return 20 * Math.log10(Math.max(1e-4, magLin)); };
    X.plotXY(ctx, gx, gy, gw, gh, fn, { xMin: 0, xMax: 2, yMin: -30, yMax: 10, color: f.col, lw: f.name.startsWith('Butter') ? 3.2 : 2.4, glow: f.name.startsWith('Butter') ? 10 : 0, samples: 340 });
  });
  // efsane
  fams.forEach((f, i) => {
    const yy = 604 + i * 34;
    roundRect(ctx, 872, yy, 610, 28, 8); ctx.fillStyle = i === 1 ? withAlpha(b, 0.08) : 'rgba(255,255,255,0.025)'; ctx.fill();
    circle(ctx, 890, yy + 14, 5, { fill: f.col });
    text(ctx, f.name, 906, yy + 19, { size: 11.5, family: 'mono', weight: 600, color: '#e9f1fc' });
    text(ctx, `K = ${X.fmtTr(f.K, 3)}  ·  Rf/Rg = ${X.fmtTr(f.K - 1, 3)}`, 1468, yy + 19, { size: 11.5, family: 'mono', weight: 600, color: f.col, align: 'right' });
  });
  const cur = 0.55 + 0.45 * Math.sin(t * 0.8);
  D.line(ctx, gx + gw * (cur / 2), gy, gx + gw * (cur / 2), gy + gh, { color: 'rgba(255,255,255,0.24)', lw: 1.1 });
  text(ctx, 'Chebyshev geçiş bandında +0,5 dB tepe yapar, kesimi daha diktir; Butterworth düzdür; Bessel fazı doğrusaldır.', 872, 730, { size: 11, weight: 500, color: 'rgba(212,226,244,0.66)', maxWidth: 610 });
}

// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Filtre Seçimi: Bode, Roll-off ve Uygulama', 'Derece arttıkça kesim dikleşir: 20 / 40 / 80 dB/dekad; uygulama filtre tipini seçer.');

  // Sol: roll-off karşılaştırması
  panel(ctx, 80, 186, 760, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'DEREVE BAĞLI KESİM — NORMALİZE', b);
  const gx = 156, gy = 266, gw = 630, gh = 356;
  X.bodePlot(ctx, gx, gy, gw, gh, {
    fMin: 10, fMax: 1e5, gainMax: 10, gainMin: -80, magFn: (f) => 0, color: 'transparent', grid: true, glow: 0, lw: 0,
  });
  // manuel eğriler: fc = 1kHz, 1/2/4. derece Butterworth
  const fc = 1000;
  const lx = (f) => gx + ((Math.log10(f) - 1) / 4) * gw;
  const gyv = (g) => gy + gh - ((clamp(g, -80, 10) + 80) / 90) * gh;
  ctx.save(); ctx.beginPath(); ctx.rect(gx, gy, gw, gh); ctx.clip();
  const orders = [
    { n: 1, col: 'rgba(200,218,244,0.55)', lw: 2.0, dash: [5, 5], label: '1. derece · −20 dB/dek' },
    { n: 2, col: a, lw: 2.8, label: '2. derece · −40 dB/dek' },
    { n: 4, col: X.COL.i, lw: 3.2, glow: 12, label: '4. derece · −80 dB/dek' },
  ];
  orders.forEach((o) => {
    ctx.strokeStyle = o.col; ctx.lineWidth = o.lw; ctx.lineJoin = 'round';
    if (o.dash) ctx.setLineDash(o.dash);
    if (o.glow) { ctx.shadowColor = o.col; ctx.shadowBlur = o.glow; } else ctx.shadowBlur = 0;
    ctx.beginPath();
    for (let i = 0; i <= 240; i++) {
      const f = Math.pow(10, 1 + (i / 240) * 4);
      const g = -10 * Math.log10(1 + Math.pow(f / fc, 2 * o.n));
      const x = lx(f), y = gyv(g);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  });
  ctx.setLineDash([]); ctx.shadowBlur = 0;
  ctx.restore();
  D.line(ctx, lx(fc), gy, lx(fc), gy + gh, { color: 'rgba(255,255,255,0.32)', lw: 1.2, dash: [4, 5] });
  glowDot(ctx, lx(fc), gyv(-3.01), 5.5, '#ffffff', 14, 1);
  tag(ctx, lx(fc), gy - 12, 'fc = 1 kHz', { color: '#0a101c', bg: b, size: 10.5, weight: 700, padX: 7, padY: 4, r: 6, align: 'center' });
  orders.forEach((o, i) => {
    const yy = 270 + i * 30;
    text(ctx, o.label, 150, yy, { size: 11.5, family: 'mono', weight: 600, color: o.col });
  });
  // canlı süpürme
  const fsw = Math.pow(10, 2 + 2.6 * (0.5 + 0.5 * Math.sin(t * 0.4)));
  const cxs = lx(fsw);
  D.line(ctx, cxs, gy, cxs, gy + gh, { color: 'rgba(255,255,255,0.25)', lw: 1.1 });
  glowDot(ctx, cxs, gyv(-10 * Math.log10(1 + Math.pow(fsw / fc, 8))), 5, X.COL.i, 12, 1);
  glowDot(ctx, cxs, gyv(-10 * Math.log10(1 + Math.pow(fsw / fc, 4))), 4.5, a, 10, 1);
  X.readoutBox(ctx, 108, 652, 218, 84, '1. DERECE', '−20 dB / dekad', { accent: '#9fb6d8' });
  X.readoutBox(ctx, 338, 652, 218, 84, '2. DERECE', '−40 dB / dekad', { accent: a });
  X.readoutBox(ctx, 568, 652, 242, 84, '4. DERECE', '−80 dB / dekad', { accent: X.COL.i });

  // Sağ: uygulama kartları
  panel(ctx, 864, 186, 656, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 864, 186, 'HANGİ FİLTRE NEREDE?', a);
  const apps = [
    { name: 'Hoparlör geçiş filtresi', type: 'Aktif 2./4. derece', why: 'Dik kesim + düşük empedans', col: b },
    { name: 'ADC öncesi anti-aliasing', type: 'Alçak geçiren · 4–8. derece', why: 'Nyquist üstünü bastırır', col: a },
    { name: 'EMI / RF girişim bastırma', type: 'LC veya ferrit boncuk', why: 'Yüksek frekansı emer', col: X.COL.i },
    { name: 'Sensör sinyali temizleme', type: 'Bant geçiren 0,5–40 Hz', why: '50 Hz şebeke ve DC atılır', col: X.COL.good },
  ];
  apps.forEach((ap, i) => {
    const yy = 246 + i * 114;
    const hi = 0.5 + 0.5 * Math.sin(t * 1.2 - i * 1.3);
    roundRect(ctx, 890, yy, 604, 98, 16); ctx.fillStyle = withAlpha(ap.col, 0.04 + 0.05 * hi); ctx.fill(); ctx.strokeStyle = withAlpha(ap.col, 0.18 + 0.2 * hi); ctx.lineWidth = 1.3; ctx.stroke();
    text(ctx, ap.name, 914, yy + 30, { size: 15.5, family: 'display', weight: 600, color: '#f5f8fd' });
    text(ctx, ap.type, 914, yy + 56, { size: 12.5, family: 'mono', weight: 600, color: ap.col });
    text(ctx, ap.why, 914, yy + 80, { size: 11.5, weight: 500, color: 'rgba(212,226,244,0.64)' });
    circle(ctx, 1456, yy + 34, 6, { fill: withAlpha(ap.col, 0.35 + 0.55 * hi) });
  });
  text(ctx, 'Bode grafiğinde hem genlik hem faz okunur; grup gecikmesi zamanlamayı etkiler.', 890, 732, { size: 11.5, family: 'mono', color: X.COL.dim });
}

export function renderCh09(E) {
  const fns = [scene1, scene2, scene3, scene4];
  (fns[E.sceneIndex] || scene1)(E);
}
