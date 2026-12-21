// Bölüm 02 — Kapasitör ve İndüktör: Enerjinin Geçici Hâli (4 sahne)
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
  E.header('Kondansatör: Yük Deposu', 'İki plaka, bir dielektrik ve depolanan yük: Q = C·V, E = ½CV².');

  // Sol: fotoğraf + formüller
  panel(ctx, 80, 186, 452, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  photoCard(ctx, 'img/history/electrolytic-caps.webp', 104, 212, 404, 236, {
    t, accent: a, badge: 'ELEKTROLİTİK KONDANSATÖRLER', caption: 'Foto: Wikimedia Commons · Omegatron · CC BY-SA 3.0', alignY: 0.45, kenBurns: 0.05, r: 14,
  });
  text(ctx, 'Q = C · V', 112, 508, { size: 30, family: 'display', weight: 600, color: '#f7f9fd' });
  text(ctx, '100 µF × 16 V = 1,60 mC', 112, 544, { size: 15, family: 'mono', weight: 600, color: b });
  D.line(ctx, 112, 566, 500, 566, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  text(ctx, 'E = ½ · C · V²', 112, 608, { size: 26, family: 'display', weight: 600, color: '#f7f9fd' });
  text(ctx, '½ × 100 µF × (16 V)² = 12,8 mJ', 112, 644, { size: 14.5, family: 'mono', weight: 600, color: a });
  text(ctx, 'Kutuplu kondansatörde ters gerilim dielektriği bozar.', 112, 700, { size: 12.5, color: 'rgba(212,226,244,0.62)', maxWidth: 386 });
  text(ctx, 'Dielektrik, plakalar arasındaki alanı azaltıp kapasiteyi artırır.', 112, 726, { size: 12.5, color: 'rgba(212,226,244,0.5)', maxWidth: 386 });

  // Sağ: canlı şarj animasyonu
  panel(ctx, 556, 186, 964, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 556, 186, 'KONDANSATÖR — ŞARJ HALİ', a);
  const phase = mod(t * 0.5, 3);
  const Vch = 16 * (1 - Math.exp(-phase * 1.15));
  const Q = 100e-6 * Vch;
  const Eng = 0.5 * 100e-6 * Vch * Vch;

  const cyP = 420, px1 = 936, px2 = 1122, phH = 270;
  // teller
  wf(ctx, [[600, cyP], [px1, cyP]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[px2, cyP], [1320, cyP]], { color: X.COL.wire, lw: 2.8 });
  flow(ctx, [[600, cyP], [px1, cyP]], t, { count: 5, speed: 95, color: X.COL.i, size: 3.8 });
  flow(ctx, [[px2, cyP], [1320, cyP]], t, { count: 5, speed: 95, color: X.COL.i, size: 3.8 });
  // plakalar
  ctx.save(); ctx.shadowColor = X.COL.v; ctx.shadowBlur = 16;
  ctx.strokeStyle = X.COL.v; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(px1, cyP - phH / 2); ctx.lineTo(px1, cyP + phH / 2); ctx.stroke();
  ctx.strokeStyle = '#dfe9fb';
  ctx.beginPath(); ctx.moveTo(px2, cyP - phH / 2); ctx.lineTo(px2, cyP + phH / 2); ctx.stroke();
  ctx.restore();
  text(ctx, '+', px1 - 26, cyP - phH / 2 - 12, { size: 22, family: 'mono', weight: 700, color: X.COL.v });
  text(ctx, '−', px2 + 26, cyP - phH / 2 - 12, { size: 24, family: 'mono', weight: 700, color: '#dfe9fb' });
  // dielektrik
  roundRect(ctx, px1 + 14, cyP - phH / 2 + 10, px2 - px1 - 28, phH - 20, 8);
  ctx.fillStyle = withAlpha(X.COL.blue, 0.07 + 0.05 * (Vch / 16)); ctx.fill();
  ctx.strokeStyle = withAlpha(X.COL.blue, 0.25); ctx.lineWidth = 1.2; ctx.setLineDash([5, 6]); ctx.stroke(); ctx.setLineDash([]);
  text(ctx, 'dielektrik', (px1 + px2) / 2, cyP + phH / 2 + 24, { size: 11, family: 'mono', color: withAlpha(X.COL.blue, 0.7), align: 'center' });
  // dipoller (dielektrik polarizasyonu)
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {
    const dx = (px1 + px2) / 2 + (c ? 34 : -34), dy = cyP - 66 + r * 66;
    const align = Vch / 16;
    ctx.save(); ctx.translate(dx, dy); ctx.rotate((1 - align) * (0.7 * Math.sin(t * 1.3 + r + c * 2)));
    circle(ctx, -8, 0, 7, { fill: withAlpha('#dfe9fb', 0.75), alpha: 0.35 + 0.5 * align });
    circle(ctx, 8, 0, 7, { fill: withAlpha(X.COL.p, 0.75), alpha: 0.35 + 0.5 * align });
    ctx.restore();
  }
  // yükler
  const nShow = Math.max(1, Math.round((Vch / 16) * 10));
  for (let i = 0; i < 10; i++) {
    const yy2 = cyP - 110 + i * 24.5;
    const on = i < nShow;
    circle(ctx, px1 - 22, yy2, 6.5, { fill: withAlpha(X.COL.p, on ? 0.92 : 0.12), alpha: on ? 0.7 + 0.3 * Math.sin(t * 2.2 + i) : 1 });
    text(ctx, '+', px1 - 22, yy2 + 1, { size: 11, family: 'mono', weight: 700, color: '#1a0d09', alpha: on ? 0.9 : 0.15, align: 'center', baseline: 'middle' });
    circle(ctx, px2 + 22, yy2, 6.5, { fill: withAlpha(X.COL.i, on ? 0.9 : 0.12) });
    text(ctx, '−', px2 + 22, yy2 + 1, { size: 13, family: 'mono', weight: 700, color: '#06131a', alpha: on ? 0.9 : 0.15, align: 'center', baseline: 'middle' });
  }
  // elektrik alan çizgileri (soldan sağa akan)
  if (Vch > 1) {
    for (let i = 0; i < 5; i++) {
      const yy2 = cyP - 96 + i * 48;
      const s = mod(t * 0.6 + i * 0.2, 1);
      const ex = lerp(px1 + 16, px2 - 16, s);
      D.arrow(ctx, ex - 26, yy2, ex, yy2, { color: withAlpha(X.COL.v, 0.32 * (Vch / 16)), lw: 1.8, head: 8 });
    }
  }
  // gerilim göstergesi
  const gx = 1378, gy = 300, gh = 250;
  roundRect(ctx, gx, gy, 22, gh, 11); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  const fh = gh * clamp(Vch / 16);
  const gg = ctx.createLinearGradient(0, gy + gh, 0, gy); gg.addColorStop(0, a); gg.addColorStop(1, b);
  roundRect(ctx, gx, gy + gh - fh, 22, Math.max(2, fh), 11); ctx.fillStyle = gg; ctx.fill();
  text(ctx, `${X.fmtTr(Vch, 1)} V`, gx + 32, gy + gh - fh + 5, { size: 14, family: 'mono', weight: 600, color: b });
  text(ctx, '16 V', gx + 32, gy + 10, { size: 10.5, family: 'mono', color: X.COL.dim });
  text(ctx, 'V(t)', gx + 11, gy - 14, { size: 11, family: 'mono', color: X.COL.dim, align: 'center' });
  // okumalar
  X.readoutBox(ctx, 588, 644, 286, 86, 'GERİLİM V(t)', `${X.fmtTr(Vch, 2)} V`, { accent: b, big: true });
  X.readoutBox(ctx, 890, 644, 286, 86, 'DEPOLANAN YÜK Q = C·V', `${X.fmtTr(Q * 1000, 3)} mC`, { accent: X.COL.i });
  X.readoutBox(ctx, 1192, 644, 296, 86, 'ENERJİ E = ½CV²', `${X.fmtTr(Eng * 1000, 2)} mJ`, { accent: a });
}

// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('RC Devresi: Zaman Sabiti', 'R·C = 1 s: gerilim 1 s’de %63,2’ye, 5 s’de %99,3’e ulaşır.');

  // Sol devre
  panel(ctx, 80, 186, 660, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'ŞARJ DEVRESİ — τ = R · C', a);
  const L = 150, R = 690, T = 336, B = 560;
  const bx = 150, rx = 510, yb = 462;
  wf(ctx, [[L, T], [272, T]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[352, T], [rx - 65, T]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[rx + 65, T], [R, T], [R, 500]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[R, 500], [R, 560], [rx + 60, 560]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[rx - 60, 560], [L, 560], [L, 524]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[L, 400], [L, T]], { color: X.COL.wire, lw: 2.8 });
  X.battery(ctx, L, yb, { orient: 'v', value: null, label: null, color: b, size: 0.76 });
  text(ctx, '12 V', L + 34, yb - 12, { size: 14, family: 'mono', weight: 600, color: b });
  text(ctx, 'DC', L + 34, yb + 10, { size: 11, family: 'mono', color: X.COL.dim });
  X.switchSym(ctx, 312, T, { open: false, label: 'S kapalı', len: 92 });
  X.resistor(ctx, rx, T, 130, { color: '#dbe7fb', active: 0.55 });
  text(ctx, 'R = 10 kΩ', rx, T - 36, { size: 14.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  X.capacitor(ctx, rx, 560, 120, { color: '#dbe7fb', polarized: true, charge: 0.4 + 0.35 * Math.sin(t * 0.8), label: 'C', value: '100 µF' });
  const phase = mod(t * 0.5, 6.4);
  const flowAlpha = clamp(1 - phase / 5.6) * 0.95 + 0.05;
  flow(ctx, [[L, 400], [L, T], [rx, T], [R, T], [R, 560], [rx, 560], [L, 560], [L, 524]], t, { count: 12, speed: 130, color: X.COL.i, size: 4.0, alpha: flowAlpha });
  // okumalar
  X.readoutBox(ctx, 110, 644, 288, 90, 'ZAMAN SABİTİ τ = R · C', '1,00 s', { accent: a, big: true });
  X.readoutBox(ctx, 412, 644, 300, 90, '%63,2 SEVİYESİ (1τ)', '7,58 V', { accent: b });
  text(ctx, '10 kΩ × 100 µF = 1 s', 692, 668, { size: 11, family: 'mono', color: X.COL.dim, align: 'right' });

  // Sağ: şarj eğrisi
  panel(ctx, 764, 186, 756, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 764, 186, 'OSİLOSKOP — Vc(t) VE AKIM', b);
  const gx = 834, gy = 268, gw = 632, gh = 342;
  X.graphFrame(ctx, gx, gy, gw, gh, {
    xLabel: 't (s)', yLabel: 'Vc (V)', gridX: 10, gridY: 4,
    xTicks: [0, 1, 2, 3, 4, 5].map((s) => ({ p: s / 5, l: `${s}` })),
    yTicks: [0, 3, 6, 9, 12].map((v) => ({ p: v / 12, l: `${v}` })),
  });
  const px = (s) => gx + (clamp(s, 0, 5) / 5) * gw;
  const py = (v) => gy + gh - (clamp(v, 0, 12) / 12) * gh;
  X.plotXY(ctx, gx, gy, gw, gh, (s) => 12 * (1 - Math.exp(-s)), { xMin: 0, xMax: 5, yMin: 0, yMax: 12, color: a, lw: 3.3, glow: 14 });
  // akım eğrisi (1,2 mA → 12 V ölçeğine normalize)
  X.plotXY(ctx, gx, gy, gw, gh, (s) => 12 * Math.exp(-s), { xMin: 0, xMax: 5, yMin: 0, yMax: 12, color: X.COL.p, lw: 2.0, dash: [6, 5] });
  text(ctx, 'I(t) · 1,2 mA', px(3.4), py(12 * Math.exp(-3.4)) - 12, { size: 11, family: 'mono', weight: 600, color: X.COL.p });
  text(ctx, 'Vc(t)', px(2.5), py(12 * (1 - Math.exp(-2.5))) + 22, { size: 11.5, family: 'mono', weight: 600, color: a });
  // %63,2 işareti
  const v63 = 12 * (1 - Math.exp(-1));
  D.line(ctx, px(1), gy + gh, px(1), py(v63), { color: withAlpha(b, 0.55), lw: 1.3, dash: [4, 5] });
  D.line(ctx, gx, py(v63), px(1), py(v63), { color: withAlpha(b, 0.55), lw: 1.3, dash: [4, 5] });
  glowDot(ctx, px(1), py(v63), 6, '#ffffff', 18, 1);
  tag(ctx, px(1) + 12, py(v63) + 30, '1τ = 1 s → 7,58 V (%63,2)', { color: '#0a101c', bg: b, size: 11, weight: 700, padX: 8, padY: 4.5, r: 6 });
  // %99,3
  const v99 = 12 * (1 - Math.exp(-5));
  glowDot(ctx, px(5), py(v99), 5, b, 14, 1);
  text(ctx, '5τ = 5 s → %99,3', px(5) - 4, py(v99) - 14, { size: 10.5, family: 'mono', weight: 600, color: b, align: 'right' });
  // canlı imleç
  const tcur = mod(t * 0.55, 5.2);
  const cx = px(tcur), cy = py(12 * (1 - Math.exp(-tcur)));
  D.line(ctx, cx, gy, cx, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.2 });
  glowDot(ctx, cx, cy, 5.5, '#ffffff', 16, 1);
  text(ctx, `t = ${X.fmtTr(tcur, 2)} s → ${X.fmtTr(12 * (1 - Math.exp(-tcur)), 2)} V`, 1466, 626, { size: 12, family: 'mono', weight: 600, color: a, align: 'right' });
  // formül
  text(ctx, 'Vc(t) = Vs · (1 − e^(−t/τ))', 800, 746, { size: 14, family: 'mono', weight: 600, color: 'rgba(226,238,255,0.82)' });
  X.readoutBox(ctx, 1060, 690, 200, 60, 't = τ', '1,00 s', { accent: b });
  X.readoutBox(ctx, 1272, 690, 220, 60, '5τ (pratik tam şarj)', '5,00 s', { accent: a });
  text(ctx, 'Deşarj: V0 · e^(−t/τ)', 800, 700, { size: 11.5, family: 'mono', color: X.COL.dim });
}

function scene3(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('İndüktör ve RL: Akımın Ataleti', 'Bobin akım değişimine direnir: V = L·di/dt, τ = L/R.');

  panel(ctx, 80, 186, 640, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'RL DEVRESİ — AKIM GECİKMESİ', a);
  const L = 150, R = 670, T = 340, B = 590;
  const lx = 500;
  wf(ctx, [[L, T], [lx - 78, T]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[lx + 78, T], [R, T], [R, B], [L, B], [L, 530]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[L, 400], [L, T]], { color: X.COL.wire, lw: 2.8 });
  X.battery(ctx, L, 465, { orient: 'v', value: null, label: null, color: b, size: 0.76 });
  text(ctx, '12 V', L + 34, 455, { size: 14, family: 'mono', weight: 600, color: b });
  X.switchSym(ctx, 300, B, { open: false, label: 'S', len: 88 });
  wf(ctx, [[L, B], [256, B]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[344, B], [610, B]], { color: X.COL.wire, lw: 2.8 });
  X.resistor(ctx, 610, B, 110, { color: '#dbe7fb', active: 0.55 });
  text(ctx, 'R = 10 Ω', 610, B - 34, { size: 13.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  const field = 0.45 + 0.45 * Math.sin(t * 2.2 - 1);
  X.inductor(ctx, lx, T, 156, { color: '#dbe7fb', label: 'L', value: '100 mH', field });
  flow(ctx, [[L, 400], [L, T], [R, T], [R, B], [L, B], [L, 530]], t, { count: 11, speed: 95, color: X.COL.i, size: 4.0 });
  // gerilim oku
  D.line(ctx, lx - 74, 296, lx + 74, 296, { color: withAlpha(b, 0.45), lw: 1.3, dash: [4, 5] });
  D.arrow(ctx, lx - 74, 300, lx - 74, 316, { color: b, lw: 2, head: 8 });
  tag(ctx, lx, 270, 'V_L = L · di/dt', { color: b, bg: withAlpha(b, 0.08), border: withAlpha(b, 0.24), size: 11.5, weight: 600, align: 'center' });

  // sağ grafik
  panel(ctx, 744, 186, 776, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 744, 186, 'AKIM EĞRİSİ — i(t) = 1,2 (1 − e^(−t/τ))', b);
  const gx = 816, gy = 262, gw = 632, gh = 356;
  const tmax = 0.05, tau = 0.01;
  X.graphFrame(ctx, gx, gy, gw, gh, {
    xLabel: 't (ms)', yLabel: 'i (A)', gridX: 10, gridY: 4,
    xTicks: [0, 10, 20, 30, 40, 50].map((ms) => ({ p: ms / 50, l: `${ms}` })),
    yTicks: [0, 0.4, 0.8, 1.2].map((v) => ({ p: v / 1.4, l: X.fmtTr(v, 1) })),
  });
  const px = (ms) => gx + (ms / 50) * gw;
  const py = (i) => gy + gh - (i / 1.4) * gh;
  const ifn = (ms) => 1.2 * (1 - Math.exp(-ms / 10));
  X.plotXY(ctx, gx, gy, gw, gh, ifn, { xMin: 0, xMax: 50, yMin: 0, yMax: 1.4, color: X.COL.i, lw: 3.2, glow: 14 });
  // %63,2 çizgisi
  const i63 = 1.2 * 0.632;
  D.line(ctx, px(10), gy + gh, px(10), py(i63), { color: withAlpha(b, 0.5), lw: 1.3, dash: [4, 5] });
  D.line(ctx, gx, py(i63), px(10), py(i63), { color: withAlpha(b, 0.5), lw: 1.3, dash: [4, 5] });
  glowDot(ctx, px(10), py(i63), 6.5, '#ffffff', 18, 1);
  tag(ctx, px(10) + 14, py(i63) + 26, 'τ = 10 ms → 0,758 A (%63,2)', { color: '#0a101c', bg: b, size: 11, weight: 700, padX: 8, padY: 4.5, r: 6 });
  // canlı imleç
  const tc = mod(t * 0.55, 5.15) * 10 || 0.1;
  const cx = px(Math.min(50, tc)), cy = py(ifn(Math.min(50, tc)));
  D.line(ctx, cx, gy, cx, gy + gh, { color: 'rgba(255,255,255,0.28)', lw: 1.2 });
  glowDot(ctx, cx, cy, 5.5, a, 16, 1);
  // okumalar
  X.readoutBox(ctx, 776, 664, 226, 74, 'ENDÜKTANS · DİRENÇ', '100 mH · 10 Ω', { accent: b });
  X.readoutBox(ctx, 1014, 664, 224, 74, 'ZAMAN SABİTİ τ = L/R', '10,0 ms', { accent: a });
  X.readoutBox(ctx, 1250, 664, 244, 74, 'DEPOLANAN ENERJİ ½LI²', '72,0 mJ', { accent: X.COL.p });
  text(ctx, '10 mH · 2 A → 20 mJ   ·   akımı keserken diyot şart', 776, 756, { size: 11.5, family: 'mono', color: X.COL.dim });
}

// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Empedans ve RC Filtresi', 'Kondansatör yüksek frekansı geçirir, bobin engeller; RC çifti frekansı seçer.');

  // Sol: Xc / XL
  panel(ctx, 80, 186, 690, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'FREKANSA BAĞLI REAKTANS', b);
  text(ctx, 'X_C = 1 / (2π f C)', 112, 240, { size: 18, family: 'mono', weight: 600, color: X.COL.v });
  text(ctx, 'X_L = 2π f L', 466, 240, { size: 18, family: 'mono', weight: 600, color: X.COL.p });
  const gx = 162, gy = 280, gw = 520, gh = 290;
  const fMin = 10, fMax = 100000, f0 = 1 / (2 * Math.PI * Math.sqrt(0.01 * 100e-6));
  const lx = (f) => gx + ((Math.log10(f) - 1) / 4) * gw;
  const yy = (z) => gy + gh - clamp(z / 180, 0, 1) * gh;
  X.graphFrame(ctx, gx, gy, gw, gh, {
    xLabel: 'f (Hz)', yLabel: '|X| (Ω)', gridX: 4, gridY: 3,
    xTicks: [10, 100, 1000, 10000, 100000].map((f) => ({ p: (Math.log10(f) - 1) / 4, l: f >= 1000 ? `${f / 1000}k` : `${f}` })),
    yTicks: [0, 60, 120, 180].map((v) => ({ p: v / 180, l: `${v}` })),
  });
  ctx.save(); ctx.beginPath(); ctx.rect(gx, gy, gw, gh); ctx.clip();
  const Xc = (f) => 1 / (2 * Math.PI * f * 100e-6);
  const XL = (f) => 2 * Math.PI * f * 0.01;
  // Xc (100µF)
  ctx.strokeStyle = X.COL.v; ctx.lineWidth = 3; ctx.shadowColor = X.COL.v; ctx.shadowBlur = 10;
  ctx.beginPath();
  for (let i = 0; i <= 120; i++) { const f = Math.pow(10, 1 + (i / 120) * 4); const x = lx(f), y = yy(Xc(f)); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
  ctx.stroke();
  // XL (10mH)
  ctx.strokeStyle = X.COL.p; ctx.shadowColor = X.COL.p;
  ctx.beginPath();
  for (let i = 0; i <= 120; i++) { const f = Math.pow(10, 1 + (i / 120) * 4); const x = lx(f), y = yy(XL(f)); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
  ctx.stroke();
  ctx.restore();
  // kesişim
  glowDot(ctx, lx(f0), yy(10), 5.5, '#ffffff', 16, 1);
  tag(ctx, lx(f0) + 12, yy(10) - 26, '159 Hz · 10 Ω', { color: '#e9f1fc', bg: 'rgba(8,13,24,0.9)', border: 'rgba(255,255,255,0.14)', size: 10.5, weight: 600 });
  // canlı imleç (log sweep)
  const fs = Math.pow(10, 1 + mod(t * 0.09, 1) * 4);
  const cx = lx(fs);
  D.line(ctx, cx, gy, cx, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.2, dash: [4, 5] });
  glowDot(ctx, cx, yy(Xc(fs)), 5, X.COL.v, 12, 1);
  glowDot(ctx, cx, yy(XL(fs)), 5, X.COL.p, 12, 1);
  // okumalar
  X.readoutBox(ctx, 112, 606, 312, 70, '100 µF @ 50 Hz', 'X_C = 31,83 Ω', { accent: X.COL.v });
  X.readoutBox(ctx, 438, 606, 312, 70, '10 mH @ 1 kHz', 'X_L = 62,83 Ω', { accent: X.COL.p });
  text(ctx, 'Kondansatör: yüksek frekansta kısa devreye yaklaşır. İndüktör: yüksek frekansa kapanır.', 112, 708, { size: 12.5, color: 'rgba(212,226,244,0.64)', maxWidth: 620 });

  // Sağ: RC Bode
  panel(ctx, 794, 186, 726, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 794, 186, 'RC ALÇAK GEÇİREN — BODE', a);
  const fc = 1 / (2 * Math.PI * 1000 * 100e-9);
  const mag = (f) => -10 * Math.log10(1 + Math.pow(f / fc, 2));
  const ph = (f) => -(Math.atan(f / fc) * 180) / Math.PI;
  const cursorF = Math.pow(10, lerp(2, 5, 0.5 + 0.5 * Math.sin(t * 0.35)));
  X.bodePlot(ctx, 866, 268, 590, 344, {
    fMin: 100, fMax: 100000, gainMax: 6, gainMin: -42, magFn: mag, color: a, cursorF,
    fill: withAlpha(a, 0.08), name: '|H(f)| (gerilim kazancı)',
  });
  // fc işareti
  const fcx = 866 + ((Math.log10(fc) - 2) / 3) * 590;
  const fcy = 268 + 344 - ((-3.01 + 42) / 48) * 344;
  glowDot(ctx, fcx, fcy, 6, '#ffffff', 18, 1);
  D.line(ctx, fcx, 268, fcx, 612, { color: withAlpha(b, 0.5), lw: 1.3, dash: [4, 5] });
  tag(ctx, fcx, 256, 'fc = 1,59 kHz', { color: '#0a101c', bg: b, size: 10.5, weight: 700, padX: 7, padY: 4, r: 6, align: 'center' });
  tag(ctx, 1466, 584, '−20 dB / dekad', { color: a, bg: withAlpha(a, 0.08), border: withAlpha(a, 0.24), size: 11, weight: 600, align: 'right' });
  tag(ctx, 866, 632, '— faz (derece)', { color: X.COL.purple, bg: withAlpha(X.COL.purple, 0.08), border: withAlpha(X.COL.purple, 0.22), size: 10.5, weight: 600 });
  X.readoutBox(ctx, 820, 656, 210, 80, 'KESİM FREKANSI', '1,59 kHz', { accent: b });
  X.readoutBox(ctx, 1042, 656, 210, 80, 'fc KAZANCI', '−3,01 dB', { accent: a });
  X.readoutBox(ctx, 1264, 656, 230, 80, 'fc FAZ KAYMASI', '−45°', { accent: X.COL.purple });
  text(ctx, 'R = 1 kΩ · C = 100 nF → fc = 1 / (2πRC)', 820, 756, { size: 11.5, family: 'mono', color: X.COL.dim });
}

export function renderCh02(E) {
  const fns = [scene1, scene2, scene3, scene4];
  (fns[E.sceneIndex] || scene1)(E);
}
