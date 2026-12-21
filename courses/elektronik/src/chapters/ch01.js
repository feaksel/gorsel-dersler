// Bölüm 01 — Devre Yasaları ve Ağ Teoremleri (4 sahne)
import * as D from '../engine/draw.js';
import * as X from '../engine/elec.js';

const { TAU, clamp, lerp, withAlpha, mod, ease, prog } = D;
const { panel, roundRect, text, circle, line, glowDot, arrow, paragraph, tag } = D;
const wf = X.wire, flow = X.flow;

function panelTitle(ctx, x, y, label, color) {
  text(ctx, label, x + 24, y + 34, { size: 11.5, family: 'mono', weight: 600, color, ls: 1.35 });
}

function scene1(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Kirchhoff: Yükün Korunumu', 'Düğümde yük kaybolmaz, çevrimde enerji kaybolmaz: KCL ve KVL.');

  // Sol panel — KCL
  panel(ctx, 80, 186, 680, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  panelTitle(ctx, 80, 186, 'AKIM YASASI — KCL', b);
  const nx = 392, ny = 430;
  const inPts = [[136, ny], [nx, ny]];
  const out1 = [[nx, ny], [nx, 310], [648, 310]];
  const out2 = [[nx, ny], [nx, 556], [648, 556]];
  wf(ctx, inPts, { lw: 3.4, color: X.COL.wire });
  wf(ctx, out1, { lw: 3.0, color: X.COL.wire });
  wf(ctx, out2, { lw: 3.4, color: X.COL.wire });
  flow(ctx, inPts, t, { count: 11, speed: 150, color: X.COL.i, size: 4.6 });
  flow(ctx, out1, t, { count: 4, speed: 120, color: b, size: 4.2 });
  flow(ctx, out2, t, { count: 6, speed: 190, color: X.COL.p, size: 4.4 });
  circle(ctx, nx, ny, 17, { fill: 'rgba(9,15,27,0.95)', stroke: b, lw: 2.6 });
  glowDot(ctx, nx, ny, 5.5, '#ffffff', 16, 0.9);
  tag(ctx, 168, ny - 28, '5 A', { color: X.COL.i, bg: withAlpha(X.COL.i, 0.1), border: withAlpha(X.COL.i, 0.3), size: 15, weight: 700, align: 'center' });
  tag(ctx, 600, 310 - 28, '2 A', { color: b, bg: withAlpha(b, 0.1), border: withAlpha(b, 0.3), size: 15, weight: 700, align: 'center' });
  tag(ctx, 600, 556 - 28, '3 A', { color: X.COL.p, bg: withAlpha(X.COL.p, 0.1), border: withAlpha(X.COL.p, 0.3), size: 15, weight: 700, align: 'center' });
  text(ctx, 'giren', 180, ny + 24, { size: 11.5, family: 'mono', color: X.COL.dim });
  text(ctx, 'çıkan', 560, 354, { size: 11.5, family: 'mono', color: X.COL.dim, align: 'right' });
  // denklem
  roundRect(ctx, 116, 634, 608, 98, 16); ctx.fillStyle = 'rgba(10,17,31,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.26); ctx.lineWidth = 1.4; ctx.stroke();
  text(ctx, 'Σ I(giren) = Σ I(çıkan)', 144, 678, { size: 23, family: 'display', weight: 600, color: '#f7f9fd' });
  text(ctx, '5 A = 2 A + 3 A', 144, 712, { size: 17, family: 'mono', weight: 600, color: b });
  text(ctx, 'yük korunumu', 696, 710, { size: 11.5, family: 'mono', color: X.COL.dim, align: 'right' });

  // Sağ panel — KVL
  panel(ctx, 784, 186, 736, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  panelTitle(ctx, 784, 186, 'GERİLİM YASASI — KVL', a);
  const L = 860, R = 1468, T = 316, B = 590;
  wf(ctx, [[L, T], [1468, T], [R, B], [L, B], [L, T]], { color: X.COL.wire, lw: 3.2 });
  const loopPts = [[L, T], [R, T], [R, B], [L, B], [L, T]];
  flow(ctx, loopPts, t, { count: 16, speed: 118, color: X.COL.i, size: 4.2 });
  // pil sol dikey
  X.battery(ctx, L, 452, { orient: 'v', value: null, label: null, color: b, size: 0.86, flip: true });
  text(ctx, '12 V', L - 34, 448, { size: 17, family: 'mono', weight: 700, color: b, align: 'right' });
  // R1 üstte yatay
  X.resistor(ctx, 1090, T, 150, { color: '#dbe7fb', active: 0.5 });
  text(ctx, 'R₁ = 4 Ω', 1090, T - 34, { size: 14, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  tag(ctx, 1090, T + 36, '−4,8 V', { color: X.COL.v, bg: withAlpha(X.COL.v, 0.08), border: withAlpha(X.COL.v, 0.24), size: 12.5, weight: 600, align: 'center' });
  // R2 altta yatay
  X.resistor(ctx, 1290, B, 150, { color: '#dbe7fb', active: 0.65 });
  text(ctx, 'R₂ = 6 Ω', 1290, B - 34, { size: 14, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  tag(ctx, 1290, B - 74, '−7,2 V', { color: X.COL.v, bg: withAlpha(X.COL.v, 0.08), border: withAlpha(X.COL.v, 0.24), size: 12.5, weight: 600, align: 'center' });
  D.arrow(ctx, 980, T, 1056, T, { color: X.COL.i, lw: 2.4, head: 10 });
  text(ctx, 'I = 1,2 A', 1018, T - 36, { size: 13, family: 'mono', weight: 600, color: X.COL.i, align: 'center' });
  // denklem
  roundRect(ctx, 820, 634, 664, 98, 16); ctx.fillStyle = 'rgba(10,17,31,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.26); ctx.lineWidth = 1.4; ctx.stroke();
  text(ctx, 'Σ V = 0  →  12 − 4,8 − 7,2 = 0', 846, 678, { size: 21, family: 'display', weight: 600, color: '#f7f9fd' });
  text(ctx, 'düşüşlerin toplamı kaynağa eşittir', 846, 712, { size: 13, family: 'mono', weight: 500, color: 'rgba(214,228,246,0.62)' });
}

function scene2(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Seri, Paralel ve Gerilim Bölücü', 'Dirençler toplanır ya da terslenir; bölücüyü yük bağlayınca hesap değişir.');

  const cards = [
    { x: 80, w: 470, title: 'SERİ BAĞLANTI', col: b },
    { x: 574, w: 470, title: 'PARALEL BAĞLANTI', col: X.COL.i },
    { x: 1068, w: 452, title: 'GERİLİM BÖLÜCÜ', col: a },
  ];
  cards.forEach((c) => { panel(ctx, c.x, 186, c.w, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 }); panelTitle(ctx, c.x, 186, c.title, c.col); });

  // ---- Seri
  {
    const x = 80, L = 150, R = 480, T = 310, B = 566;
    wf(ctx, [[L, T], [R, T], [R, B], [L, B], [L, T]], { color: X.COL.wire, lw: 2.8 });
    flow(ctx, [[L, T], [R, T], [R, B], [L, B], [L, T]], t, { count: 10, speed: 110, color: X.COL.i, size: 3.8 });
    X.battery(ctx, L, 438, { orient: 'v', value: null, label: null, color: b, size: 0.72 });
    text(ctx, '12 V', L - 28, 436, { size: 14, family: 'mono', weight: 600, color: b, align: 'right' });
    X.resistor(ctx, 316, T, 120, { color: '#dbe7fb', active: 0.4 });
    text(ctx, '4 Ω', 316, T - 34, { size: 14, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
    tag(ctx, 316, T + 36, '4,8 V', { color: X.COL.v, bg: withAlpha(X.COL.v, 0.08), size: 12, weight: 600, align: 'center' });
    X.resistor(ctx, 316, B, 120, { color: '#dbe7fb', active: 0.5 });
    text(ctx, '6 Ω', 316, B - 34, { size: 14, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
    tag(ctx, 316, B - 74, '7,2 V', { color: X.COL.v, bg: withAlpha(X.COL.v, 0.08), size: 12, weight: 600, align: 'center' });
    X.readoutBox(ctx, 108, 604, 412, 62, 'EŞDEĞER DİRENÇ · AKIM', '10 Ω  →  1,20 A', { accent: b });
    text(ctx, 'Rseri = R₁ + R₂', 108, 704, { size: 13, family: 'mono', weight: 600, color: withAlpha(b, 0.9) });
    text(ctx, 'Akım ortak, gerilimler paylaşılır.', 108, 730, { size: 12.5, color: 'rgba(212,226,244,0.62)' });
  }
  // ---- Paralel
  {
    const T = 316, B = 560;
    const L = 660, R = 980;
    wf(ctx, [[L, 438], [L, T], [R, T], [R, B], [L, B], [L, 438]], { color: X.COL.wire, lw: 2.8 });
    // iki dal
    const m1 = 770, m2 = 890;
    wf(ctx, [[m1, T], [m1, B]], { color: X.COL.wire, lw: 2.8 });
    wf(ctx, [[m2, T], [m2, B]], { color: X.COL.wire, lw: 2.8 });
    flow(ctx, [[L, T], [R, T]], t, { count: 8, speed: 150, color: X.COL.i, size: 3.8 });
    flow(ctx, [[m1, T], [m1, B]], t, { count: 4, speed: 110, color: X.COL.i, size: 3.5 });
    flow(ctx, [[m2, T], [m2, B]], t, { count: 7, speed: 160, color: X.COL.i, size: 3.7 });
    X.battery(ctx, L, 438, { orient: 'v', value: null, label: null, color: b, size: 0.72 });
    text(ctx, '12 V', L - 26, 436, { size: 14, family: 'mono', weight: 600, color: b, align: 'right' });
    X.resistor(ctx, m1, 438, 140, { orient: 'v', color: '#dbe7fb', active: 0.35 });
    text(ctx, '6 Ω', m1 - 28, 438, { size: 13, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
    tag(ctx, m1, 540, '2 A', { color: X.COL.i, bg: withAlpha(X.COL.i, 0.08), size: 11.5, weight: 600, align: 'center' });
    X.resistor(ctx, m2, 438, 140, { orient: 'v', color: '#dbe7fb', active: 0.55 });
    text(ctx, '3 Ω', m2 + 32, 438, { size: 13, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
    tag(ctx, m2, 540, '4 A', { color: X.COL.i, bg: withAlpha(X.COL.i, 0.08), size: 11.5, weight: 600, align: 'center' });
    [[m1, T], [m1, B], [m2, T], [m2, B]].forEach(([x, y]) => X.nodeDot(ctx, x, y, { r: 4.2 }));
    X.readoutBox(ctx, 602, 604, 414, 62, 'EŞDEĞER DİRENÇ · TOPLAM AKIM', '2 Ω  →  6,00 A', { accent: X.COL.i });
    text(ctx, '1/Rparalel = 1/R₁ + 1/R₂', 602, 704, { size: 13, family: 'mono', weight: 600, color: withAlpha(X.COL.i, 0.9) });
    text(ctx, 'Gerilim ortak, akımlar paylaşılır.', 602, 730, { size: 12.5, color: 'rgba(212,226,244,0.62)' });
  }
  // ---- Bölücü
  {
    const x0 = 1068;
    const cx = 1200, top = 276, mid = 430, bot = 584;
    wf(ctx, [[cx, top - 8], [cx, 306]], { color: X.COL.wire, lw: 2.8 });
    wf(ctx, [[cx, 342], [cx, mid - 78]], { color: X.COL.wire, lw: 2.8 });
    wf(ctx, [[cx, mid + 78], [cx, bot], [cx + 60, bot]], { color: X.COL.wire, lw: 2.8 });
    X.nodeDot(ctx, cx, mid, { r: 5 });
    flow(ctx, [[cx, top - 8], [cx, mid]], t, { count: 5, speed: 60, color: X.COL.i, size: 3.4 });
    flow(ctx, [[cx, mid], [cx, bot]], t, { count: 5, speed: 60, color: X.COL.i, size: 3.4 });
    text(ctx, '12 V', cx - 24, top + 6, { size: 15, family: 'mono', weight: 600, color: b, align: 'right' });
    X.resistor(ctx, cx, 324, 88, { orient: 'v', color: '#dbe7fb', active: 0.3 });
    text(ctx, 'R₁ = 10 kΩ', cx + 30, 318, { size: 12.5, family: 'mono', weight: 600, color: '#e9f1fc' });
    X.resistor(ctx, cx, mid + 50, 88, { orient: 'v', color: '#dbe7fb', active: 0.45 });
    // grafiksel etiket çakışmasın: R2 etiketi sol tarafa
    text(ctx, 'R₂ = 5 kΩ', cx - 30, mid + 58, { size: 12.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'right' });
    // sanal yük dalı
    const loadOn = 0.5 + 0.5 * Math.sin(t * 0.55 - 0.5);
    const lx = 1400;
    const lcol = withAlpha(a, 0.2 + 0.6 * loadOn);
    wf(ctx, [[cx, mid], [lx, mid], [lx, 470]], { color: loadOn > 0.25 ? lcol : 'rgba(255,255,255,0.12)', lw: 2.2, dash: [5, 6] });
    wf(ctx, [[lx, 534], [lx, bot], [cx + 60, bot]], { color: loadOn > 0.25 ? lcol : 'rgba(255,255,255,0.12)', lw: 2.2, dash: [5, 6] });
    X.resistor(ctx, lx, 502, 76, { orient: 'v', color: loadOn > 0.25 ? a : 'rgba(255,255,255,0.25)', active: 0.3 * loadOn, alpha: 0.45 + 0.5 * loadOn });
    text(ctx, '15 kΩ yük', lx, 576, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(a, 0.5 + 0.4 * loadOn), align: 'center' });
    X.ground(ctx, cx + 60, bot + 6, { alpha: 0.8, s: 0.8 });
    text(ctx, 'Vçıkış', cx + 30, mid - 20, { size: 12, family: 'mono', weight: 600, color: b });
    // iki senaryo
    roundRect(ctx, 1092, 616, 404, 54, 12); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.stroke();
    text(ctx, 'Yüksüz', 1110, 649, { size: 12.5, weight: 600, color: 'rgba(222,234,250,0.72)' });
    text(ctx, '4,00 V', 1478, 650, { size: 18, family: 'mono', weight: 600, color: b, align: 'right' });
    roundRect(ctx, 1092, 678, 404, 54, 12); ctx.fillStyle = withAlpha(a, 0.07 + 0.05 * loadOn); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.2 + 0.2 * loadOn); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, 'Yüklü (15 kΩ)', 1110, 711, { size: 12.5, weight: 600, color: 'rgba(222,234,250,0.82)' });
    text(ctx, '3,27 V', 1478, 712, { size: 18, family: 'mono', weight: 600, color: a, align: 'right' });
  }
}

function scene3(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Thevenin ve Norton: İki Elemana İndirgemek', 'Karmaşık ağ, bir gerilim kaynağı ve seri dirençten başka bir şey değildir.');

  // Sol: ağın indirgenmesi
  panel(ctx, 80, 186, 720, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  panelTitle(ctx, 80, 186, 'AĞ → THEVENIN EŞDEĞERİ', a);

  // Kaynak ağı (üst sol)
  const topY = 300, midY = 430;
  wf(ctx, [[140, topY], [190, topY]], { color: X.COL.wire, lw: 2.6 });
  wf(ctx, [[264, topY], [390, topY]], { color: X.COL.wire, lw: 2.6 });
  wf(ctx, [[390, topY], [390, midY], [452, midY]], { color: X.COL.wire, lw: 2.6 });
  wf(ctx, [[140, topY], [140, 500]], { color: X.COL.wire, lw: 2.6 });
  X.battery(ctx, 140, 430, { orient: 'v', value: null, label: null, color: b, size: 0.7 });
  text(ctx, '12 V', 108, 430, { size: 13, family: 'mono', weight: 600, color: b, align: 'right' });
  X.resistor(ctx, 328, topY, 128, { color: '#dbe7fb', active: 0.4 });
  text(ctx, '6 Ω', 328, topY - 34, { size: 13, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  X.resistor(ctx, 390, 365, 110, { orient: 'v', color: '#dbe7fb', active: 0.5 });
  text(ctx, '3 Ω', 424, 365, { size: 13, family: 'mono', weight: 600, color: '#e9f1fc' });
  // A-B uçları
  wf(ctx, [[452, midY], [500, midY]], { color: X.COL.wire, lw: 2.6 });
  X.nodeDot(ctx, 452, midY, { r: 5 });
  circle(ctx, 512, midY, 8, { fill: 'rgba(9,15,27,0.95)', stroke: b, lw: 2.2 });
  text(ctx, 'A', 530, midY - 12, { size: 12.5, family: 'mono', weight: 700, color: b });
  wf(ctx, [[140, 500], [140, 540], [500, 540]], { color: X.COL.wire, lw: 2.6 });
  circle(ctx, 512, 540, 8, { fill: 'rgba(9,15,27,0.95)', stroke: b, lw: 2.2 });
  text(ctx, 'B', 530, 544, { size: 12.5, family: 'mono', weight: 700, color: b });
  flow(ctx, [[140, topY], [390, topY]], t, { count: 5, speed: 70, color: X.COL.i, size: 3.4 });
  flow(ctx, [[390, topY], [390, midY]], t, { count: 3, speed: 70, color: X.COL.i, size: 3.4 });

  // ok
  const morph = ease.inOutCubic(prog(E.u, 0.18, 0.42));
  D.arrow(ctx, 556, midY, 620, midY, { color: withAlpha(a, 0.5 + 0.4 * morph), lw: 2.8, head: 11, progress: Math.max(0.2, morph) });
  text(ctx, 'Vth', 588, midY - 22, { size: 12, family: 'mono', weight: 600, color: a, align: 'center', alpha: 0.4 + 0.6 * morph });

  // Thevenin modeli (sağ)
  const tx = 660;
  wf(ctx, [[tx, midY], [tx + 44, midY]], { color: X.COL.wire, lw: 2.6, alpha: 0.3 + 0.7 * morph });
  X.battery(ctx, tx + 8, midY + 62, { orient: 'v', value: null, label: null, color: b, size: 0.66, alpha: 0.3 + 0.7 * morph });
  wf(ctx, [[tx, midY], [tx, midY + 24]], { color: X.COL.wire, lw: 2.6, alpha: 0.3 + 0.7 * morph });
  wf(ctx, [[tx, midY + 100], [tx, 540], [tx + 44, 540]], { color: X.COL.wire, lw: 2.6, alpha: 0.3 + 0.7 * morph });
  wf(ctx, [[tx + 44, midY], [tx + 90, midY]], { color: X.COL.wire, lw: 2.6, alpha: 0.3 + 0.7 * morph });
  X.resistor(ctx, tx + 118, midY, 96, { color: '#dbe7fb', alpha: 0.3 + 0.7 * morph, active: 0.3 * morph });
  text(ctx, 'Rth = 2 Ω', tx + 118, midY - 32, { size: 12.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center', alpha: 0.3 + 0.7 * morph });
  wf(ctx, [[tx + 166, midY], [tx + 214, midY]], { color: X.COL.wire, lw: 2.6, alpha: 0.3 + 0.7 * morph });
  text(ctx, '+', tx + 34, midY + 46, { size: 14, family: 'mono', weight: 700, color: b, alpha: 0.3 + 0.7 * morph });
  text(ctx, 'Vth = 4 V', tx + 12, midY + 116, { size: 12.5, family: 'mono', weight: 600, color: b, alpha: 0.3 + 0.7 * morph });
  // yük direnci RL = 6Ω
  const lxp = 740;
  wf(ctx, [[lxp, midY], [lxp + 40, midY], [lxp + 40, midY + 16]], { color: X.COL.wire, lw: 2.6, alpha: 0.3 + 0.7 * morph });
  X.resistor(ctx, lxp + 40, midY + 64, 96, { orient: 'v', color: a, alpha: 0.3 + 0.7 * morph, active: 0.6 * morph });
  text(ctx, 'RL = 6 Ω', lxp + 40, midY + 134, { size: 12.5, family: 'mono', weight: 600, color: a, align: 'center', alpha: 0.3 + 0.7 * morph });
  wf(ctx, [[lxp + 40, midY + 112], [lxp + 40, 540], [tx + 44, 540]], { color: X.COL.wire, lw: 2.6, alpha: 0.3 + 0.7 * morph });
  flow(ctx, [[tx + 166, midY], [lxp + 40, midY], [lxp + 40, midY + 16]], t, { count: 4, speed: 80, color: X.COL.i, size: 3.4, alpha: morph });
  flow(ctx, [[lxp + 40, midY + 112], [lxp + 40, 540], [tx + 44, 540], [tx, 540], [tx, midY + 100]], t, { count: 4, speed: 80, color: X.COL.i, size: 3.4, alpha: morph });

  // büyük okumalar
  const ro = [
    { x: 112, y: 598, w: 204, h: 78, l: 'Vth (yüksüz)', v: '4,00 V', c: b },
    { x: 330, y: 598, w: 204, h: 78, l: 'Rth = 6 Ω ∥ 3 Ω', v: '2,00 Ω', c: '#e9f1fc' },
    { x: 548, y: 598, w: 228, h: 78, l: 'Norton In = Vth / Rth', v: '2,00 A', c: X.COL.i },
  ];
  ro.forEach((r) => X.readoutBox(ctx, r.x, r.y, r.w, r.h, r.l, r.v, { accent: r.c, alpha: 0.5 + 0.5 * morph }));
  text(ctx, 'RL = 6 Ω  →  I = 4 / (2 + 6) = 0,50 A   ·   V = 3,00 V', 112, 716, { size: 14, family: 'mono', weight: 600, color: 'rgba(226,238,255,0.86)', alpha: 0.4 + 0.6 * morph });
  text(ctx, 'Norton: 2 A akım kaynağı ∥ 2 Ω', 112, 742, { size: 12, family: 'mono', color: X.COL.dim, alpha: 0.4 + 0.6 * morph });

  // Sağ: maksimum güç aktarımı grafiği
  panel(ctx, 824, 186, 696, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  panelTitle(ctx, 824, 186, 'YÜKE AKTARILAN GÜÇ — PL(RL)', b);
  const gx = 896, gy = 260, gw = 560, gh = 360;
  X.graphFrame(ctx, gx, gy, gw, gh, {
    xLabel: 'RL (ohm)', yLabel: 'PL (watt)', gridX: 8, gridY: 4,
    xTicks: [0, 2, 4, 6, 8].map((v) => ({ p: v / 10, l: `${v}` })),
    yTicks: [0, 0.5, 1, 1.5, 2].map((v) => ({ p: v / 2.2, l: X.fmtTr(v, 1) })),
  });
  const PL = (RL) => (16 * RL) / Math.pow(2 + RL, 2);
  X.plotXY(ctx, gx, gy, gw, gh, PL, { xMin: 0, xMax: 10, yMin: 0, yMax: 2.2, color: b, lw: 3.2, glow: 14 });
  // bölge dolgusu
  for (let i = 0; i < 40; i++) {
    const x0 = (i / 40) * 10, x1 = ((i + 1) / 40) * 10;
    const h = (PL((x0 + x1) / 2) / 2.2) * gh;
    ctx.fillStyle = withAlpha(b, 0.05);
    ctx.fillRect(gx + (x0 / 10) * gw, gy + gh - h, (gw / 40) + 0.5, h);
  }
  // tepe noktası
  const px = (RL) => gx + (RL / 10) * gw;
  const py = (P) => gy + gh - (Math.min(2.2, P) / 2.2) * gh;
  const pulse = 0.5 + 0.5 * Math.sin(t * 2.6);
  D.line(ctx, px(2), py(2), px(2), gy + gh, { color: withAlpha(a, 0.5), lw: 1.3, dash: [4, 5] });
  D.line(ctx, gx, py(2), px(2), py(2), { color: withAlpha(a, 0.5), lw: 1.3, dash: [4, 5] });
  glowDot(ctx, px(2), py(2), 7, '#ffffff', 20, 1);
  circle(ctx, px(2), py(2), 13 + 4 * pulse, { stroke: withAlpha(a, 0.5), lw: 1.6 });
  tag(ctx, px(2) + 14, py(2) - 20, 'RL = Rth = 2 Ω → Pmax = 2,00 W', { color: '#0a101c', bg: a, size: 11.5, weight: 700, padX: 9, padY: 5, r: 7 });
  // yüklü çalışma noktası RL=6Ω
  const curX = 6;
  const cx = px(curX), cy = py(PL(curX));
  const cShift = Math.sin(t * 1.1) * 0.6;
  D.line(ctx, cx, gy + gh, cx, cy, { color: withAlpha(X.COL.i, 0.5), lw: 1.3, dash: [4, 5] });
  glowDot(ctx, cx + cShift * 8, cy, 6, X.COL.i, 18, 0.95);
  tag(ctx, cx - 10, cy - 30 + cShift * 4, 'RL = 6 Ω → 1,50 W', { color: X.COL.i, bg: withAlpha(X.COL.i, 0.1), border: withAlpha(X.COL.i, 0.3), size: 11.5, weight: 600, padX: 8, padY: 4.5, r: 6, align: 'right' });
  paragraph(ctx, 'Maksimum güç aktarımı yük direnci kaynak direncine eşit olduğunda gerçekleşir; daha büyük yükte gerilim, daha küçükte akım yetersiz kalır.', 856, 698, 620, { size: 12.5, weight: 500, color: 'rgba(212,226,244,0.64)', lh: 1.45, maxLines: 2 });
}

function scene4(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Süperpozisyon ve Düğüm Analizi', 'Her kaynağın katkısını ayrı bul, topla; düğüm denklemi aynı sonucu tek seferde verir.');

  // Sol: devre
  panel(ctx, 80, 186, 760, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  panelTitle(ctx, 80, 186, 'İKİ KAYNAKLI AĞ — DÜĞÜM A', b);

  const nx = 620, ny = 410;
  // teller (bileşenlerin altında kalacak şekilde bölünmüş)
  wf(ctx, [[160, 640], [160, 542]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[160, 418], [160, 320], [nx, 320], [nx, ny]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[760, 640], [760, 622]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[760, 498], [760, 480], [nx, 480], [nx, ny]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[nx, ny], [nx, 495]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[nx, 585], [nx, 640]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[160, 640], [760, 640]], { color: X.COL.wire, lw: 2.8 });
  X.ground(ctx, 460, 646, { s: 0.86 });

  // bileşenler
  X.battery(ctx, 160, 480, { orient: 'v', value: null, label: null, color: b, size: 0.7 });
  text(ctx, 'V₁ = 12 V', 194, 486, { size: 14, family: 'mono', weight: 600, color: b });
  X.resistor(ctx, 460, 320, 120, { color: '#dbe7fb', active: 0.5 });
  text(ctx, 'R₁ = 6 Ω', 460, 286, { size: 13, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  X.battery(ctx, 760, 560, { orient: 'v', value: null, label: null, color: X.COL.i, size: 0.66 });
  text(ctx, 'V₂ = 6 V', 724, 566, { size: 14, family: 'mono', weight: 600, color: X.COL.i, align: 'right' });
  X.resistor(ctx, 690, 480, 90, { color: '#dbe7fb', active: 0.35 });
  text(ctx, 'R₂ = 3 Ω', 690, 518, { size: 13, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  X.resistor(ctx, nx, 540, 90, { orient: 'v', color: '#dbe7fb', active: 0.7 });
  text(ctx, 'R₃ = 4 Ω', nx + 34, 546, { size: 13, family: 'mono', weight: 600, color: '#e9f1fc' });

  // düğüm A
  circle(ctx, nx, ny, 16, { fill: 'rgba(9,15,27,0.96)', stroke: b, lw: 2.6 });
  glowDot(ctx, nx, ny, 6, '#ffffff', 16, 0.85);
  text(ctx, 'A', nx + 28, ny - 18, { size: 17, family: 'mono', weight: 700, color: b });
  text(ctx, '5,33 V', nx + 28, ny + 12, { size: 15, family: 'mono', weight: 600, color: b });

  // akım akışları
  flow(ctx, [[160, 640], [160, 542]], t, { count: 4, speed: 95, color: X.COL.i, size: 3.6, fadeEnds: false });
  flow(ctx, [[160, 418], [160, 320], [nx, 320], [nx, ny]], t, { count: 8, speed: 135, color: X.COL.i, size: 3.8, fadeEnds: false });
  flow(ctx, [[760, 622], [760, 498], [760, 480], [nx, 480], [nx, ny]], t, { count: 5, speed: 48, color: X.COL.i, size: 3.5, fadeEnds: false, reverse: true });
  flow(ctx, [[nx, ny], [nx, 495]], t, { count: 2, speed: 120, color: X.COL.p, size: 3.6, fadeEnds: false });
  flow(ctx, [[nx, 585], [nx, 640]], t, { count: 5, speed: 150, color: X.COL.p, size: 3.9, fadeEnds: false });

  // akım etiketleri
  tag(ctx, 336, 286, 'I₁ = 1,11 A →', { color: X.COL.i, bg: withAlpha(X.COL.i, 0.08), size: 11.5, weight: 600, align: 'center' });
  tag(ctx, 706, 438, 'I₂ = 0,22 A ↑', { color: X.COL.i, bg: withAlpha(X.COL.i, 0.08), size: 11.5, weight: 600, align: 'center' });
  tag(ctx, 714, 598, 'I₃ = 1,33 A ↓', { color: X.COL.p, bg: withAlpha(X.COL.p, 0.08), size: 11.5, weight: 600, align: 'center' });

  // denklem kutusu
  roundRect(ctx, 112, 664, 696, 76, 14); ctx.fillStyle = 'rgba(10,17,31,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.24); ctx.lineWidth = 1.3; ctx.stroke();
  text(ctx, '(VA−12)/6 + (VA−6)/3 + VA/4 = 0', 136, 696, { size: 18, family: 'mono', weight: 600, color: '#f7f9fd' });
  text(ctx, '→  VA = 5,33 V   ·   1,11 + 0,22 = 1,33 A', 136, 724, { size: 15, family: 'mono', weight: 600, color: b });

  // Sağ: süperpozisyon kartları
  panel(ctx, 864, 186, 656, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  panelTitle(ctx, 864, 186, 'SÜPERPOZİSYON — KATKILAR', a);
  const cards = [
    { y: 250, title: '1) Yalnız V₁ = 12 V', sub: 'V₂ kısa devre (6 V → 0)', calc: 'R₂ ∥ R₃ = 3 ∥ 4 = 1,714 Ω', val: 'V₁ katkısı = 2,67 V', col: b },
    { y: 406, title: '2) Yalnız V₂ = 6 V', sub: 'V₁ kısa devre (12 V → 0)', calc: 'R₁ ∥ R₃ = 6 ∥ 4 = 2,400 Ω', val: 'V₂ katkısı = 2,67 V', col: X.COL.i },
  ];
  cards.forEach((c, ci) => {
    const al = 0.55 + 0.45 * D.appear(u, 0.05 + ci * 0.22, 0.12);
    roundRect(ctx, 892, c.y, 600, 132, 16); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill(); ctx.strokeStyle = withAlpha(c.col, 0.22); ctx.lineWidth = 1.3; ctx.stroke();
    text(ctx, c.title, 916, c.y + 34, { size: 17, family: 'display', weight: 600, color: '#f5f8fd', alpha: al });
    text(ctx, c.sub, 916, c.y + 58, { size: 12.5, family: 'mono', weight: 500, color: 'rgba(212,226,244,0.62)', alpha: al });
    text(ctx, c.calc, 916, c.y + 86, { size: 14, family: 'mono', weight: 600, color: c.col, alpha: al });
    roundRect(ctx, 916, c.y + 102, 380, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    roundRect(ctx, 916, c.y + 102, 380 * (2.667 / 5.333), 12, 6); ctx.fillStyle = withAlpha(c.col, 0.85); ctx.fill();
    text(ctx, c.val, 1468, c.y + 114, { size: 13.5, family: 'mono', weight: 600, color: c.col, align: 'right', alpha: al });
  });
  // toplam
  roundRect(ctx, 892, 566, 600, 152, 16); ctx.fillStyle = withAlpha(a, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.3); ctx.lineWidth = 1.4; ctx.stroke();
  text(ctx, 'TOPLAM', 916, 598, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.2 });
  text(ctx, '2,67 V + 2,67 V = 5,33 V', 916, 646, { size: 27, family: 'display', weight: 600, color: '#f7f9fd' });
  text(ctx, 'Düğüm analizi: G·V = I matrisi → aynı sonuç', 916, 686, { size: 13, family: 'mono', weight: 500, color: 'rgba(214,228,246,0.66)' });
  const pulse = 0.5 + 0.5 * Math.sin(t * 2.2);
  circle(ctx, 1446, 648, 16 + 3 * pulse, { stroke: withAlpha(a, 0.45), lw: 1.6 });
  text(ctx, '✓', 1446, 649, { size: 18, family: 'mono', weight: 700, color: a, align: 'center', baseline: 'middle' });
}

export function renderCh01(E) {
  const fns = [scene1, scene2, scene3, scene4];
  (fns[E.sceneIndex] || scene1)(E);
}
