// Bölüm 04 — BJT: Akımla Kontrol (4 sahne)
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
  E.header('Üç Bölgeli Silikon: NPN ve PNP', 'İnce baz, iki eklem: küçük baz akımı büyük kollektör akımını yönetir.');

  // Sol: NPN yapısı
  panel(ctx, 80, 186, 730, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'NPN YAPISI — TAŞIYICI AKIŞI', b);
  const bx = 130, by = 300, bh = 300;
  // bloklar: Emetör N (geniş), Baz P (ince), Kollektör N (geniş)
  roundRect(ctx, 130, by, 170, bh, 14); ctx.fillStyle = withAlpha(X.COL.blue, 0.12); ctx.fill(); ctx.strokeStyle = withAlpha(X.COL.blue, 0.45); ctx.lineWidth = 1.8; ctx.stroke();
  roundRect(ctx, 300, by, 74, bh, 8); ctx.fillStyle = withAlpha(a, 0.12); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.5); ctx.lineWidth = 1.8; ctx.stroke();
  roundRect(ctx, 374, by, 230, bh, 14); ctx.fillStyle = withAlpha(X.COL.blue, 0.12); ctx.fill(); ctx.strokeStyle = withAlpha(X.COL.blue, 0.45); ctx.lineWidth = 1.8; ctx.stroke();
  text(ctx, 'EMETÖR (N)', 215, by + 34, { size: 14, family: 'mono', weight: 700, color: X.COL.blue, align: 'center' });
  text(ctx, 'n+', 215, by + 58, { size: 12, family: 'mono', color: X.COL.dim, align: 'center' });
  text(ctx, 'BAZ', 337, by - 16, { size: 13, family: 'mono', weight: 700, color: a, align: 'center' });
  text(ctx, 'P · ince', 337, by + 34, { size: 11, family: 'mono', weight: 600, color: a, align: 'center' });
  text(ctx, 'KOLLEKTÖR (N)', 489, by + 34, { size: 14, family: 'mono', weight: 700, color: X.COL.blue, align: 'center' });
  text(ctx, 'n', 489, by + 58, { size: 12, family: 'mono', color: X.COL.dim, align: 'center' });
  // terminal lead'leri
  wf(ctx, [[130, 450], [84, 450]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[337, by], [337, 244]], { color: a, lw: 2.8 });
  wf(ctx, [[604, 450], [664, 450]], { color: X.COL.wire, lw: 2.8 });
  text(ctx, 'E', 78, 442, { size: 14, family: 'mono', weight: 700, color: X.COL.blue, align: 'right' });
  text(ctx, 'B', 337, 230, { size: 14, family: 'mono', weight: 700, color: a, align: 'center' });
  text(ctx, 'C', 672, 446, { size: 14, family: 'mono', weight: 700, color: X.COL.blue });
  // elektronlar: emetörden kollektöre; küçük kısmı bazda birleşir
  for (let i = 0; i < 16; i++) {
    const ph = mod(t * (0.27 + (i % 3) * 0.04) + i / 16, 1);
    const yy = by + 56 + (i % 7) * 31 + Math.sin(t * 2 + i) * 5;
    const xx = lerp(150, 590, ph);
    const inBase = xx > 300 && xx < 374;
    if (i % 9 === 0) {
      // bazda rekombinasyon: yukarı süzülür
      if (inBase) { glowDot(ctx, 337, lerp(yy, by - 10, (xx - 300) / 74), 4, a, 12, 0.9); continue; }
    }
    circle(ctx, xx, yy, 8.5, { fill: withAlpha(X.COL.blue, inBase ? 0.55 : 0.9) });
    text(ctx, '−', xx, yy + 1, { size: 12, family: 'mono', weight: 700, color: '#06131a', align: 'center', baseline: 'middle', alpha: inBase ? 0.5 : 1 });
  }
  // akım okları
  D.arrow(ctx, 104, 476, 168, 476, { color: X.COL.blue, lw: 2.2, head: 9 });
  text(ctx, 'Ie = 3,02 mA', 90, 500, { size: 12, family: 'mono', weight: 600, color: X.COL.blue });
  D.arrow(ctx, 337, 268, 337, 248, { color: a, lw: 2.2, head: 9 });
  text(ctx, 'Ib = 20 µA', 350, 266, { size: 12, family: 'mono', weight: 600, color: a });
  D.arrow(ctx, 640, 476, 598, 476, { color: X.COL.blue, lw: 2.2, head: 9 });
  text(ctx, 'Ic = 3,00 mA', 666, 500, { size: 12, family: 'mono', weight: 600, color: X.COL.blue, align: 'right' });
  // alt formül şeridi
  roundRect(ctx, 106, 634, 678, 100, 16); ctx.fillStyle = 'rgba(10,17,31,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.24); ctx.lineWidth = 1.3; ctx.stroke();
  text(ctx, 'Ie = Ic + Ib = 3,02 mA', 130, 674, { size: 18, family: 'mono', weight: 600, color: '#f7f9fd' });
  text(ctx, 'β = Ic / Ib = 150     α = β / (β+1) = 0,9934', 130, 706, { size: 15, family: 'mono', weight: 600, color: b });

  // Sağ: tarih + kazanç
  panel(ctx, 834, 186, 686, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 834, 186, '1947 · BELL LABS', a);
  photoCard(ctx, 'img/history/bardeen-brattain.webp', 860, 242, 388, 240, {
    t, accent: a, badge: 'BARDEEN · SHOCKLEY · BRATTAIN', caption: 'Foto: Wikimedia Commons · AT&T / Bell Labs · PD', alignY: 0.35, kenBurns: 0.05, r: 14,
  });
  photoCard(ctx, 'img/history/transistor-replica.webp', 1264, 242, 230, 240, {
    t, accent: b, badge: 'İLK TRANSİSTÖR REPLİKASI', caption: 'Foto: Wikimedia Commons · PD', alignY: 0.45, kenBurns: 0.05, r: 14,
  });
  // büyük beta kartı
  roundRect(ctx, 860, 508, 634, 110, 16); ctx.fillStyle = withAlpha(b, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.24); ctx.lineWidth = 1.3; ctx.stroke();
  text(ctx, 'AKIM KAZANCI β', 884, 538, { size: 10.5, family: 'mono', weight: 600, color: b, ls: 1.2 });
  text(ctx, 'β = 150', 884, 584, { size: 38, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.8 });
  text(ctx, '20 µA baz akımı  →  3 mA kollektör akımı', 884, 606, { size: 12.5, family: 'mono', color: 'rgba(214,228,246,0.68)' });
  // canlı akım barları
  const bars = [['Ib', 0.02, a, '20 µA'], ['Ic', 3.0, X.COL.blue, '3,00 mA'], ['Ie', 3.02, b, '3,02 mA']];
  bars.forEach(([l, v, c, lbl], i) => {
    const yy = 636 + i * 36;
    text(ctx, l, 860, yy + 14, { size: 12.5, family: 'mono', weight: 700, color: c });
    roundRect(ctx, 898, yy + 2, 470, 14, 7); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    roundRect(ctx, 898, yy + 2, Math.max(8, 470 * (v / 3.1)), 14, 7); ctx.fillStyle = withAlpha(c, 0.86); ctx.fill();
    text(ctx, lbl, 1494, yy + 14, { size: 11.5, family: 'mono', weight: 600, color: c, align: 'right' });
  });
}

// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Çalışma Bölgeleri ve Karakteristikler', 'Kesim, aktif ve doyum: aynı transistör, üç farklı elektronik kimlik.');

  // Sol grafik
  panel(ctx, 80, 186, 950, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'ÇIKIŞ KARAKTERİSTİKLERİ — Ic(Vce)', b);
  const gx = 166, gy = 262, gw = 820, gh = 400;
  X.graphFrame(ctx, gx, gy, gw, gh, {
    xLabel: 'Vce (volt)', yLabel: 'Ic (mA)', gridX: 6, gridY: 4,
    xTicks: [0, 2, 4, 6, 8, 10, 12].map((v) => ({ p: v / 12, l: `${v}` })),
    yTicks: [0, 2, 4, 6, 8].map((v) => ({ p: v / 8, l: `${v}` })),
  });
  const px = (v) => gx + (v / 12) * gw;
  const py = (v) => gy + gh - (clamp(v, 0, 8) / 8) * gh;
  // bölge tonları
  ctx.fillStyle = 'rgba(120,140,170,0.06)'; ctx.fillRect(gx, gy, gw * 0.3, gh);
  ctx.fillStyle = withAlpha(X.COL.blue, 0.08); ctx.fillRect(gx, gy, gw * 0.075, gh); // doyum (Vce<~0.9)
  text(ctx, 'DOYUM', gx + 12, gy + 22, { size: 10.5, family: 'mono', weight: 700, color: X.COL.blue, ls: 1 });
  text(ctx, 'AKTİF BÖLGE', gx + 146, gy + 22, { size: 10.5, family: 'mono', weight: 700, color: a, ls: 1 });
  // eğriler
  const ibs = [1, 2, 3, 4]; // 10,20,30,40 µA → Ic = 1.5,3,4.5,6 mA
  const ibColors = [withAlpha('#cfe0f7', 0.55), b, a, withAlpha(a, 0.75)];
  ibs.forEach((k, idx) => {
    const col = ibColors[idx];
    X.plotXY(ctx, gx, gy, gw, gh, (v) => {
      const sat = k * 1.5 / (1 + Math.exp(-(v - 0.35) * 9));
      const early = sat * (1 + 0.02 * Math.max(0, v));
      return early;
    }, { xMin: 0, xMax: 12, yMin: 0, yMax: 8, color: col, lw: idx === 1 ? 3.2 : 2.2, glow: idx === 1 ? 12 : 0 });
    text(ctx, `Ib = ${k * 10} µA`, px(10.4) + (idx % 2) * 0, py(k * 1.5 * 1.2) - 8 - idx * 0, { size: 11, family: 'mono', weight: 600, color: col, align: 'left' });
  });
  // Ib=0 (kesim) ekseni kalın
  D.line(ctx, gx, gy, gx + gw, gy, { color: withAlpha('#cfe0f7', 0.45), lw: 2.2 });
  text(ctx, 'Ib = 0 (kesim)', gx + gw - 8, gy + 22, { size: 11, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.62)', align: 'right' });
  // aktif çalışma noktası animasyonu (Ib 10↔30 µA arasında)
  const kLive = 2 + Math.sin(t * 0.8);
  const vceLive = lerp(2.0, 9.5, 0.5 + 0.5 * Math.sin(t * 0.45));
  const icLive = kLive * 1.5 / (1 + Math.exp(-(vceLive - 0.35) * 9)) * (1 + 0.02 * vceLive);
  D.line(ctx, px(vceLive), gy + gh, px(vceLive), py(icLive), { color: withAlpha(X.COL.i, 0.4), lw: 1.2, dash: [4, 5] });
  D.line(ctx, gx, py(icLive), px(vceLive), py(icLive), { color: withAlpha(X.COL.i, 0.4), lw: 1.2, dash: [4, 5] });
  glowDot(ctx, px(vceLive), py(icLive), 6.5, '#ffffff', 18, 1);
  circle(ctx, px(vceLive), py(icLive), 14 + 3 * Math.sin(t * 3), { stroke: withAlpha(X.COL.i, 0.4), lw: 1.5 });
  text(ctx, `Vce = ${X.fmtTr(vceLive, 2)} V · Ic = ${X.fmtTr(icLive, 2)} mA`, 1006, 706, { size: 11.5, family: 'mono', weight: 600, color: X.COL.i, align: 'right' });

  // Sağ: bölge kartları
  panel(ctx, 1054, 186, 466, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 1054, 186, 'ÜÇ BÖLGE', a);
  const regs = [
    { name: 'KESİM', cond: 'Vbe < 0,6 V · Ib ≈ 0', desc: 'İki eklem de kapalı; kollektörden akım akmaz. Açık anahtar.', col: 'rgba(206,222,244,0.8)' },
    { name: 'AKTİF', cond: 'Vbe ≈ 0,7 V · Vce > 0,2 V', desc: 'Ic = β·Ib; eğriler yatay, akım kontrollü kaynak. Yükselteç bölgesi.', col: a },
    { name: 'DOYUM', cond: 'Vbe ≈ 0,7 V · Vce < 0,2 V', desc: 'Ic artık β·Ib ile değil dış dirençlerle sınırlı. Kapalı anahtar.', col: X.COL.blue },
  ];
  regs.forEach((r, i) => {
    const yy = 248 + i * 160;
    const hi = i === 1 ? 0.5 + 0.5 * Math.sin(t * 1.6) : 0;
    roundRect(ctx, 1080, yy, 414, 142, 16); ctx.fillStyle = i === 1 ? withAlpha(a, 0.06 + 0.04 * hi) : 'rgba(255,255,255,0.03)'; ctx.fill();
    ctx.strokeStyle = withAlpha(r.col, i === 1 ? 0.3 + 0.25 * hi : 0.14); ctx.lineWidth = 1.4; ctx.stroke();
    text(ctx, r.name, 1102, yy + 34, { size: 18, family: 'display', weight: 600, color: r.col });
    text(ctx, r.cond, 1102, yy + 62, { size: 12.5, family: 'mono', weight: 600, color: 'rgba(232,241,253,0.82)' });
    D.paragraph(ctx, r.desc, 1102, yy + 90, 372, { size: 12.5, weight: 500, color: 'rgba(212,226,244,0.66)', lh: 1.45, maxLines: 3 });
  });
}

// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Q Noktası ve Gerilim Bölücülü Önyargı', 'Dirençler Q noktasını aktif bölgenin ortasına oturtur: Vce = 7,76 V, Ic = 1,32 mA.');

  // Sol: devre
  panel(ctx, 80, 186, 780, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'GERİLİM BÖLÜCÜLÜ ÖNYARGI', a);
  const railT = 268, railB = 650;
  wf(ctx, [[220, railT], [660, railT]], { color: X.COL.wire, lw: 3 });
  text(ctx, 'Vcc = +12 V', 232, railT - 16, { size: 14, family: 'mono', weight: 600, color: b });
  X.nodeDot(ctx, 230, railT, { r: 5 });
  // R1
  wf(ctx, [[310, railT], [310, 292]], { color: X.COL.wire, lw: 2.8 });
  X.resistor(ctx, 310, 340, 96, { orient: 'v', color: '#dbe7fb', active: 0.3 });
  wf(ctx, [[310, 388], [310, 448]], { color: X.COL.wire, lw: 2.8 });
  text(ctx, 'R₁ = 47 kΩ', 282, 336, { size: 12.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'right' });
  // R2
  wf(ctx, [[310, 448], [310, 512]], { color: X.COL.wire, lw: 2.8 });
  X.resistor(ctx, 310, 560, 96, { orient: 'v', color: '#dbe7fb', active: 0.25 });
  wf(ctx, [[310, 608], [310, railB]], { color: X.COL.wire, lw: 2.8 });
  text(ctx, 'R₂ = 10 kΩ', 282, 556, { size: 12.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'right' });
  // base hattı
  wf(ctx, [[310, 448], [424, 448]], { color: X.COL.wire, lw: 2.8 });
  X.nodeDot(ctx, 310, 448, { r: 5 });
  // BJT
  X.bjt(ctx, 480, 448, { type: 'npn', scale: 0.96, color: '#dbe7fb', active: 0.55 });
  text(ctx, 'β = 150', 640, 512, { size: 12.5, family: 'mono', weight: 600, color: b });
  // Rc
  wf(ctx, [[620, railT], [620, 292]], { color: X.COL.wire, lw: 2.8 });
  X.resistor(ctx, 620, 336, 92, { orient: 'v', color: '#dbe7fb', active: 0.45 });
  wf(ctx, [[620, 380], [620, 380], [506, 380]], { color: X.COL.wire, lw: 2.8 });
  text(ctx, 'Rc = 2,2 kΩ', 650, 332, { size: 12.5, family: 'mono', weight: 600, color: '#e9f1fc' });
  X.nodeDot(ctx, 620, 380, { r: 5 });
  // Re
  wf(ctx, [[506, 516], [506, 562]], { color: X.COL.wire, lw: 2.8 });
  X.resistor(ctx, 506, 608, 88, { orient: 'v', color: '#dbe7fb', active: 0.6 });
  wf(ctx, [[506, 652], [506, railB]], { color: X.COL.wire, lw: 2.8 });
  text(ctx, 'Re = 1 kΩ', 536, 606, { size: 12.5, family: 'mono', weight: 600, color: '#e9f1fc' });
  // gnd rayı
  wf(ctx, [[250, railB], [640, railB]], { color: X.COL.wire, lw: 2.8 });
  X.ground(ctx, 400, railB + 6, { s: 0.86 });
  // akışlar
  flow(ctx, [[620, railT], [620, 294]], t, { count: 3, speed: 70, color: X.COL.i, size: 3.2 });
  flow(ctx, [[506, 516], [506, 652]], t, { count: 5, speed: 80, color: X.COL.i, size: 3.4 });
  flow(ctx, [[310, 448], [420, 448]], t, { count: 2, speed: 34, color: a, size: 3.0 });
  // Şebeke Thevenin bilgi çipliği
  tag(ctx, 108, 410, 'Baz Thevenin: 2,11 V · 8,25 kΩ', { color: b, bg: withAlpha(b, 0.07), border: withAlpha(b, 0.22), size: 11, weight: 600 });
  // okumalar alt
  X.readoutBox(ctx, 106, 666, 204, 76, 'Vbb · Rb', '2,11 V · 8,25 kΩ', { accent: b });
  X.readoutBox(ctx, 322, 666, 200, 76, 'Ib', '8,82 µA', { accent: a });
  X.readoutBox(ctx, 534, 666, 300, 76, 'Ic · Vce', '1,32 mA · 7,76 V', { accent: X.COL.i });

  // Sağ: yük doğrusu + Q
  panel(ctx, 884, 186, 636, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 884, 186, 'YÜK DOĞRUSU VE Q NOKTASI', b);
  const gx = 952, gy = 262, gw = 520, gh = 350;
  X.graphFrame(ctx, gx, gy, gw, gh, {
    xLabel: 'Vce (V)', yLabel: 'Ic (mA)', gridX: 6, gridY: 4,
    xTicks: [0, 2, 4, 6, 8, 10, 12].map((v) => ({ p: v / 12, l: `${v}` })),
    yTicks: [0, 1, 2, 3, 4].map((v) => ({ p: v / 4, l: `${v}` })),
  });
  const px = (v) => gx + (v / 12) * gw;
  const py = (v) => gy + gh - (clamp(v, 0, 4) / 4) * gh;
  // yük doğrusu: Ic = (12 - Vce)/3.2k
  const icLine = (v) => Math.max(0, (12 - v) / 3.2);
  X.plotXY(ctx, gx, gy, gw, gh, icLine, { xMin: 0, xMax: 12, yMin: 0, yMax: 4, color: b, lw: 2.8, glow: 10 });
  // eğri Izgara (Ib eğrileri soluk)
  [1, 2, 3].forEach((k) => {
    X.plotXY(ctx, gx, gy, gw, gh, (v) => k * 1.5 / (1 + Math.exp(-(v - 0.35) * 9)), { xMin: 0, xMax: 12, yMin: 0, yMax: 4, color: withAlpha('#9fb6d8', 0.22), lw: 1.5, dash: [4, 5] });
  });
  // Q noktası
  const qx = px(7.755), qy = py(1.324);
  D.line(ctx, qx, gy + gh, qx, qy, { color: withAlpha(X.COL.i, 0.5), lw: 1.3, dash: [4, 5] });
  D.line(ctx, gx, qy, qx, qy, { color: withAlpha(X.COL.i, 0.5), lw: 1.3, dash: [4, 5] });
  glowDot(ctx, qx, qy, 7, '#ffffff', 20, 1);
  circle(ctx, qx, qy, 14 + 4 * Math.sin(t * 2.8), { stroke: withAlpha(a, 0.5), lw: 1.6 });
  tag(ctx, qx + 14, qy - 26, 'Q (7,76 V · 1,32 mA)', { color: '#0a101c', bg: a, size: 11, weight: 700, padX: 8, padY: 4.5, r: 6 });
  // kesişimler
  glowDot(ctx, px(0), py(3.75), 5, X.COL.i, 12, 0.9);
  text(ctx, 'doyum sınırı: 3,75 mA', px(0.35), py(3.75) - 12, { size: 11, family: 'mono', weight: 600, color: X.COL.i });
  glowDot(ctx, px(12), py(0), 5, X.COL.i, 12, 0.9);
  text(ctx, 'kesim: 12 V', px(12) - 8, py(0) - 14, { size: 11, family: 'mono', weight: 600, color: X.COL.i, align: 'right' });
  // aktif bölge göstergesi
  roundRect(ctx, 910, 650, 584, 86, 14); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.2; ctx.stroke();
  text(ctx, 'Q aktif bölgede: sinyal her iki yöne de salınabilir.', 932, 682, { size: 13.5, weight: 600, color: 'rgba(232,241,253,0.9)' });
  text(ctx, 'Re = 1 kΩ negatif geri besleme sağlar; β ve sıcaklık kaymasını bastırır.', 932, 710, { size: 12, weight: 500, color: 'rgba(212,226,244,0.62)' });
}

// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Ortak Emetör ve Sıcaklık', 'Küçük sinyal ters fazda büyür; emetör direnci kazancı dengeler, sıcaklığı dizginler.');

  // Sol: devre + sinyaller
  panel(ctx, 80, 186, 760, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'ORTAK EMETÖR YÜKSELTEÇ', a);
  const railT = 272, railB = 600;
  wf(ctx, [[200, railT], [640, railT]], { color: X.COL.wire, lw: 2.8 });
  text(ctx, '+12 V', 212, railT - 14, { size: 13, family: 'mono', weight: 600, color: b });
  wf(ctx, [[200, railT], [200, 240]], { color: X.COL.wire, lw: 2.8, alpha: 0 });
  // R1/R2 kısa gösterim (tek direnç bölücü etiketiyle)
  wf(ctx, [[300, railT], [300, 316]], { color: X.COL.wire, lw: 2.6 });
  X.resistor(ctx, 300, 350, 76, { orient: 'v', color: '#dbe7fb', active: 0.25 });
  wf(ctx, [[300, 388], [300, 448]], { color: X.COL.wire, lw: 2.6 });
  text(ctx, 'R₁ ∥ R₂', 274, 352, { size: 11, family: 'mono', color: '#e9f1fc', align: 'right' });
  // giriş kuplaj C1 + sinyal
  wf(ctx, [[120, 448], [196, 448]], { color: X.COL.wire, lw: 2.6 });
  X.capacitor(ctx, 216, 448, 56, { color: '#dbe7fb', label: '', value: '' });
  wf(ctx, [[236, 448], [300, 448]], { color: X.COL.wire, lw: 2.6 });
  X.nodeDot(ctx, 300, 448, { r: 4.5 });
  text(ctx, 'C1', 216, 414, { size: 10.5, family: 'mono', color: X.COL.dim, align: 'center' });
  // sinyal kaynağı
  circle(ctx, 110, 448, 22, { fill: 'rgba(9,15,27,0.95)', stroke: a, lw: 2 });
  ctx.save(); ctx.beginPath(); ctx.arc(110, 448, 18, 0, TAU); ctx.clip();
  D.plot(ctx, (u) => Math.sin(TAU * 1.5 * u - t * 2.6), { x: 88, y: 448, w: 44, amp: 11, color: a, lw: 2, samples: 60 });
  ctx.restore();
  text(ctx, 'Vin = 10 mV', 110, 486, { size: 11, family: 'mono', weight: 600, color: a, align: 'center' });
  // BJT
  wf(ctx, [[300, 448], [420, 448]], { color: X.COL.wire, lw: 2.6 });
  X.bjt(ctx, 480, 448, { type: 'npn', scale: 0.9, color: '#dbe7fb', active: 0.55 });
  // Rc
  wf(ctx, [[620, railT], [620, 294]], { color: X.COL.wire, lw: 2.6 });
  X.resistor(ctx, 620, 334, 86, { orient: 'v', color: '#dbe7fb', active: 0.45 });
  wf(ctx, [[620, 378], [620, 384], [504, 384]], { color: X.COL.wire, lw: 2.6 });
  text(ctx, 'Rc = 2,2 kΩ', 648, 330, { size: 12, family: 'mono', weight: 600, color: '#e9f1fc' });
  X.nodeDot(ctx, 620, 384, { r: 4.5 });
  // çıkış kuplaj C2
  wf(ctx, [[620, 384], [690, 384]], { color: X.COL.wire, lw: 2.6 });
  X.capacitor(ctx, 700, 384, 56, { color: '#dbe7fb', label: '', value: '' });
  wf(ctx, [[720, 384], [752, 384]], { color: X.COL.wire, lw: 2.6 });
  text(ctx, 'Vout', 742, 356, { size: 12, family: 'mono', weight: 600, color: b, align: 'center' });
  // emitter + Re + bypass Ce
  wf(ctx, [[504, 512], [504, 548]], { color: X.COL.wire, lw: 2.6 });
  X.resistor(ctx, 504, 572, 56, { orient: 'v', color: '#dbe7fb', active: 0.5 });
  wf(ctx, [[504, 600], [504, railB]], { color: X.COL.wire, lw: 2.6 });
  text(ctx, 'Re = 1 kΩ', 470, 572, { size: 11.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'right' });
  // bypass kolu
  wf(ctx, [[504, 530], [580, 530], [580, 552]], { color: withAlpha(X.COL.i, 0.85), lw: 2.2, dash: [5, 5] });
  X.capacitor(ctx, 580, 572, 40, { orient: 'v', color: X.COL.i, label: '', value: '' });
  wf(ctx, [[580, 592], [580, railB]], { color: withAlpha(X.COL.i, 0.85), lw: 2.2, dash: [5, 5] });
  text(ctx, 'Ce', 606, 574, { size: 11, family: 'mono', weight: 600, color: X.COL.i });
  wf(ctx, [[300, railB], [660, railB]], { color: X.COL.wire, lw: 2.6 });
  // ground
  wf(ctx, [[300, 448], [300, 492]], { color: X.COL.wire, lw: 2.6 });
  X.resistor(ctx, 300, 520, 56, { orient: 'v', color: '#dbe7fb', active: 0.15 });
  wf(ctx, [[300, 548], [300, railB]], { color: X.COL.wire, lw: 2.6 });
  X.ground(ctx, 400, railB + 6, { s: 0.8 });
  // akış
  flow(ctx, [[300, 448], [416, 448]], t, { count: 3, speed: 40, color: a, size: 3.0 });
  flow(ctx, [[620, 384], [716, 384]], t, { count: 3, speed: 62, color: X.COL.i, size: 3.2 });
  // alt kazanç okumaları
  X.readoutBox(ctx, 106, 644, 218, 92, 'BAYPASLI KAZANÇ', '−112,6', { accent: a, big: true });
  X.readoutBox(ctx, 336, 644, 218, 92, 'BAYPASSIZ KAZANÇ', '−2,16', { accent: b, big: true });
  X.readoutBox(ctx, 566, 644, 250, 92, 'gm · re′', '51,2 mS · 19,4 Ω', { accent: X.COL.i });
  text(ctx, 'Av = −gm·Rc (Ce kısa devre)  ·  aşırı sürülmemeli (küçük sinyal)', 106, 754, { size: 11, family: 'mono', color: X.COL.dim });

  // Sağ üst: osiloskop
  panel(ctx, 864, 186, 656, 278, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 864, 186, 'GİRİŞ / ÇIKIŞ — TERS FAZ', b);
  const sx = 892, sy = 254, sw = 600, sh = 146;
  X.scope(ctx, sx, sy, sw, sh, {
    title: 'CH1 Vin 20 mV/div · CH2 Vout 2 V/div', accent: b, t,
    traces: [
      { fn: (u) => Math.sin(TAU * 2 * u - t * 2.6), color: a, lw: 2.2, amp: sh * 0.22, glow: 8 },
      { fn: (u) => -Math.sin(TAU * 2 * u - t * 2.6), color: X.COL.i, lw: 2.6, amp: sh * 0.34, glow: 12 },
    ],
    readouts: [{ l: 'Vin', v: '10 mV tepe', color: a }, { l: 'Vout', v: '1,13 V tepe', color: X.COL.i }, { l: 'faz', v: '180° ters', color: b }],
  });
  text(ctx, 'Kazanç = 1,13 V / 10 mV ≈ −113', 1466, 448, { size: 11, family: 'mono', weight: 600, color: X.COL.dim, align: 'right' });

  // Sağ alt: sıcaklık kayması
  panel(ctx, 864, 480, 656, 280, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 864, 480, 'SICAKLIKLA Q KAYMASI', a);
  const gx = 924, gy = 540, gw = 386, gh = 150;
  X.graphFrame(ctx, gx, gy, gw, gh, {
    xLabel: 'sıcaklık (°C)', yLabel: 'Ic (mA)', gridX: 3, gridY: 3,
    xTicks: [25, 60, 100].map((v) => ({ p: (v - 25) / 75, l: `${v}` })),
    yTicks: [0, 1.5, 3].map((v) => ({ p: v / 3, l: X.fmtTr(v, 1) })),
  });
  // Re=1k: Ic hafif artar (stabil); Re=0: hızlı artar
  X.plotXY(ctx, gx, gy, gw, gh, (T) => 1.32 * (1 + 0.012 * (T - 25)), { xMin: 25, xMax: 100, yMin: 0, yMax: 3, color: X.COL.i, lw: 2.8, glow: 10 });
  X.plotXY(ctx, gx, gy, gw, gh, (T) => 1.5 * Math.exp(0.022 * (T - 25)), { xMin: 25, xMax: 100, yMin: 0, yMax: 3, color: a, lw: 2.2, dash: [6, 5] });
  text(ctx, 'Re = 1 kΩ (kararlı)', gx + gw - 6, gy + 22, { size: 11, family: 'mono', weight: 600, color: X.COL.i, align: 'right' });
  text(ctx, 'Re = 0 (kaçar)', gx + 8, gy + 22, { size: 11, family: 'mono', weight: 600, color: a });
  const Tn = 25 + mod(t * 6, 76);
  const qxn = gx + ((Tn - 25) / 75) * gw;
  D.line(ctx, qxn, gy, qxn, gy + gh, { color: 'rgba(255,255,255,0.25)', lw: 1.1, dash: [4, 5] });
  glowDot(ctx, qxn, gy + gh - (1.32 * (1 + 0.012 * (Tn - 25)) / 3) * gh, 4.5, '#ffffff', 12, 1);
  // bilgi kartları
  roundRect(ctx, 1334, 536, 164, 70, 12); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  text(ctx, 'Vbe kayması', 1350, 562, { size: 10.5, family: 'mono', color: X.COL.dim });
  text(ctx, '−2 mV/°C', 1350, 590, { size: 17, family: 'mono', weight: 600, color: a });
  roundRect(ctx, 1334, 620, 164, 70, 12); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  text(ctx, 'β değişimi', 1350, 646, { size: 10.5, family: 'mono', color: X.COL.dim });
  text(ctx, '%0,5–1 /°C ↑', 1350, 674, { size: 15, family: 'mono', weight: 600, color: b });
  text(ctx, 'Re üzerindeki gerilim düşüşü baz-emetör kaymasını geri beslemeyle dengeler.', 924, 728, { size: 11.5, color: 'rgba(212,226,244,0.62)' });
}

export function renderCh04(E) {
  const fns = [scene1, scene2, scene3, scene4];
  (fns[E.sceneIndex] || scene1)(E);
}
