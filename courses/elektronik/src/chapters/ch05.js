// Bölüm 05 — MOSFET: Gerilimle Kontrol (4 sahne)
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
  E.header('Alan Etkili Kapı: NMOS ve PMOS', 'Yalıtılmış kapı gerilimle kanal açar: MOSFET’te giriş akımı neredeyse sıfırdır.');

  // Sol: NMOS kesiti
  panel(ctx, 80, 186, 760, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'NMOS KESİTİ — KANAL OLUŞUMU', X.COL.blue);
  // substrat
  roundRect(ctx, 130, 330, 660, 240, 14); ctx.fillStyle = 'rgba(120,150,200,0.07)'; ctx.fill(); ctx.strokeStyle = 'rgba(160,190,235,0.25)'; ctx.lineWidth = 1.6; ctx.stroke();
  text(ctx, 'P tipi substrat (gövde)', 620, 548, { size: 12, family: 'mono', weight: 600, color: X.COL.dim });
  // n+ kaynak/savak
  roundRect(ctx, 160, 360, 130, 190, 10); ctx.fillStyle = withAlpha(X.COL.blue, 0.24); ctx.fill(); ctx.strokeStyle = withAlpha(X.COL.blue, 0.65); ctx.lineWidth = 1.6; ctx.stroke();
  roundRect(ctx, 630, 360, 130, 190, 10); ctx.fillStyle = withAlpha(X.COL.blue, 0.24); ctx.fill(); ctx.strokeStyle = withAlpha(X.COL.blue, 0.65); ctx.lineWidth = 1.6; ctx.stroke();
  text(ctx, 'n+ kaynak', 225, 400, { size: 12.5, family: 'mono', weight: 700, color: X.COL.blue, align: 'center' });
  text(ctx, 'n+ savak', 695, 400, { size: 12.5, family: 'mono', weight: 700, color: X.COL.blue, align: 'center' });
  // oksit + kapı
  roundRect(ctx, 300, 352, 320, 22, 5); ctx.fillStyle = 'rgba(255,209,102,0.28)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.65); ctx.lineWidth = 1.4; ctx.stroke();
  text(ctx, 'SiO₂ yalıtkan', 460, 340, { size: 11, family: 'mono', weight: 600, color: b, align: 'center' });
  roundRect(ctx, 310, 286, 300, 42, 8); ctx.fillStyle = 'rgba(180,200,230,0.2)'; ctx.fill(); ctx.strokeStyle = 'rgba(220,234,252,0.6)'; ctx.lineWidth = 1.8; ctx.stroke();
  text(ctx, 'KAPI (G)', 460, 313, { size: 13, family: 'mono', weight: 700, color: '#eef4fd', align: 'center', baseline: 'middle' });
  // kapı lead
  wf(ctx, [[460, 286], [460, 254], [640, 254]], { color: X.COL.wire, lw: 2.6 });
  text(ctx, 'Vgs', 660, 258, { size: 13, family: 'mono', weight: 600, color: b });
  // Vgs döngüsel artış
  const phase = mod(t * 0.28, 1);
  const Vgs = 0.4 + 3.6 * (0.5 - 0.5 * Math.cos(phase * TAU));
  const Vth = 1.5;
  const Vov = Math.max(0, Vgs - Vth);
  const open = clamp(Vov / 2.0);
  // kanal (Vov arttıkça kalınlaşan elektron tabakası)
  if (open > 0.02) {
    const chH = 12 + 26 * open;
    const cg = ctx.createLinearGradient(290, 0, 620, 0);
    cg.addColorStop(0, withAlpha(X.COL.i, 0.2 + 0.35 * open)); cg.addColorStop(0.5, withAlpha(X.COL.i, 0.55 + 0.35 * open)); cg.addColorStop(1, withAlpha(X.COL.i, 0.2 + 0.35 * open));
    ctx.save(); ctx.shadowColor = X.COL.i; ctx.shadowBlur = 20 * open;
    roundRect(ctx, 288, 378, 344, chH, chH / 2); ctx.fillStyle = cg; ctx.fill();
    ctx.restore();
    for (let i = 0; i < 12; i++) {
      const u = mod(t * (0.3 + 0.25 * open) + i / 12, 1);
      const ex = lerp(250, 670, u);
      const ey = 386 + chH / 2 + Math.sin(t * 4 + i) * 3;
      glowDot(ctx, ex, ey, 3, '#dff7ff', 10, open * Math.min(1, u * 8, (1 - u) * 8));
    }
  }
  // alan okları
  for (let i = 0; i < 4; i++) {
    const ax = 342 + i * 78;
    const al = (Vgs / 4) * 0.35 + 0.06;
    D.line(ctx, ax, 356, ax, 356 + 20, { color: withAlpha(b, al), lw: 2 });
  }
  text(ctx, 'kapı alanı', 460, 476, { size: 11, family: 'mono', color: withAlpha(b, 0.6 + 0.3 * open), align: 'center' });
  // terminal lead'leri
  wf(ctx, [[225, 360], [225, 254], [300, 254]], { color: X.COL.wire, lw: 2.6 });
  wf(ctx, [[695, 360], [695, 254], [780, 254], [780, 240]], { color: X.COL.wire, lw: 2.6 });
  text(ctx, 'S', 300, 244, { size: 13, family: 'mono', weight: 700, color: X.COL.wire, align: 'right' });
  text(ctx, 'D', 780, 230, { size: 13, family: 'mono', weight: 700, color: X.COL.wire, align: 'center' });
  // okumalar
  X.readoutBox(ctx, 110, 646, 200, 86, 'KAPI GERİLİMİ Vgs', `${X.fmtTr(Vgs, 2)} V`, { accent: b });
  X.readoutBox(ctx, 322, 646, 200, 86, 'EŞİK Vth', '1,50 V', { accent: X.COL.dim });
  X.readoutBox(ctx, 534, 646, 286, 86, 'AŞIRI SÜRME Vov', `${X.fmtTr(Vov, 2)} V ${open > 0.05 ? '· kanal açık' : '· kapalı'}`, { accent: open > 0.05 ? X.COL.good : a });

  // Sağ: NMOS / PMOS
  panel(ctx, 864, 186, 656, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 864, 186, 'NMOS VE PMOS — TAMAMLAYICI ÇİFT', a);
  const pulse = 0.5 + 0.5 * Math.sin(t * 1.6);
  roundRect(ctx, 892, 246, 282, 246, 16); ctx.fillStyle = withAlpha(X.COL.i, 0.055 + 0.04 * pulse); ctx.fill(); ctx.strokeStyle = withAlpha(X.COL.i, 0.28); ctx.lineWidth = 1.4; ctx.stroke();
  text(ctx, 'NMOS', 910, 278, { size: 15, family: 'mono', weight: 700, color: X.COL.i });
  X.mosfet(ctx, 1034, 372, { type: 'nmos', scale: 0.72, color: '#dbe7fb', active: 0.5 + 0.4 * pulse, labels: true });
  text(ctx, 'Vgs > Vth (pozitif)', 1034, 472, { size: 11.5, family: 'mono', weight: 600, color: X.COL.i, align: 'center' });
  roundRect(ctx, 1200, 246, 292, 246, 16); ctx.fillStyle = withAlpha(a, 0.055 + 0.04 * (1 - pulse)); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.28); ctx.lineWidth = 1.4; ctx.stroke();
  text(ctx, 'PMOS', 1218, 278, { size: 15, family: 'mono', weight: 700, color: a });
  X.mosfet(ctx, 1346, 372, { type: 'pmos', scale: 0.72, color: '#dbe7fb', active: 0.5 + 0.4 * (1 - pulse), labels: true });
  text(ctx, 'Vgs < Vth (negatif)', 1346, 472, { size: 11.5, family: 'mono', weight: 600, color: a, align: 'center' });
  // özellik kartları
  const facts = [
    ['GİRİŞ DİRENCİ', '≈ GΩ (kapı yalıtkan)', X.COL.i],
    ['KONTROL', 'Gerilim (Vgs) · DC akım yok', b],
    ['EŞİK', 'Tipik 1–2 V (güç MOS’ta farklı)', a],
  ];
  facts.forEach(([l, v, c], i) => {
    const yy = 516 + i * 72;
    roundRect(ctx, 892, yy, 600, 58, 12); ctx.fillStyle = 'rgba(255,255,255,0.032)'; ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.18); ctx.lineWidth = 1.1; ctx.stroke();
    text(ctx, l, 910, yy + 25, { size: 10.5, family: 'mono', weight: 600, color: withAlpha(c, 0.85), ls: 1 });
    text(ctx, v, 910, yy + 46, { size: 13, family: 'mono', weight: 600, color: 'rgba(232,241,253,0.86)' });
  });
}

// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Eşik, Doyum ve Kare Yasası', 'Vov = Vgs − Vth: doyumda Id = ½·k·Vov². k = 2 mA/V², Vov = 1 V → 1 mA.');

  // Sol: transfer eğrisi
  panel(ctx, 80, 186, 720, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'TRANSFER EĞRİSİ — Id(Vgs)', b);
  const gx = 158, gy = 260, gw = 596, gh = 356;
  X.graphFrame(ctx, gx, gy, gw, gh, {
    xLabel: 'Vgs (V)', yLabel: 'Id (mA)', gridX: 5, gridY: 4,
    xTicks: [0, 1, 2, 3, 4, 5].map((v) => ({ p: v / 5, l: `${v}` })),
    yTicks: [0, 4, 8, 12].map((v) => ({ p: v / 12, l: `${v}` })),
  });
  const k = 2, Vth = 1.5;
  const px = (v) => gx + (v / 5) * gw;
  const py = (v) => gy + gh - (clamp(v, 0, 12) / 12) * gh;
  // Vth altı kesim
  ctx.fillStyle = 'rgba(120,140,170,0.06)'; ctx.fillRect(gx, gy, gw * (Vth / 5), gh);
  D.line(ctx, px(Vth), gy, px(Vth), gy + gh, { color: withAlpha(a, 0.5), lw: 1.4, dash: [5, 5] });
  text(ctx, 'kesim', gx + 42, gy + 26, { size: 11, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.6)', align: 'center' });
  text(ctx, 'Vth = 1,5 V', px(Vth) - 8, gy + 26, { size: 11, family: 'mono', weight: 600, color: a, align: 'right' });
  X.plotXY(ctx, gx, gy, gw, gh, (v) => 0.5 * k * Math.pow(Math.max(0, v - Vth), 2), { xMin: 0, xMax: 5, yMin: 0, yMax: 12, color: X.COL.i, lw: 3.3, glow: 14 });
  // transfer eğrisi üzerinde gezinen çalışma noktası (sürekli hareket)
  const vgSweep = Vth + 0.06 + ((t * 0.16) % 1) * (4.85 - Vth);
  const idSweep = 0.5 * k * Math.pow(vgSweep - Vth, 2);
  glowDot(ctx, px(vgSweep), py(idSweep), 5.5, '#ffffff', 16, 1);
  circle(ctx, px(vgSweep), py(idSweep), 9.5, { stroke: withAlpha(b, 0.55), lw: 1.4 });
  // çalışma noktası Vgs=2.5 → Id=1 mA
  const Vgs = 2.5, Id = 0.5 * k * Math.pow(Vgs - Vth, 2);
  D.line(ctx, px(Vgs), gy + gh, px(Vgs), py(Id), { color: withAlpha(X.COL.i, 0.45), lw: 1.3, dash: [4, 5] });
  D.line(ctx, gx, py(Id), px(Vgs), py(Id), { color: withAlpha(X.COL.i, 0.45), lw: 1.3, dash: [4, 5] });
  const pp = 0.5 + 0.5 * Math.sin(t * 2.6);
  glowDot(ctx, px(Vgs), py(Id), 6.5, '#ffffff', 18, 1);
  circle(ctx, px(Vgs), py(Id), 13 + 4 * pp, { stroke: withAlpha(b, 0.5), lw: 1.6 });
  tag(ctx, px(Vgs) + 14, py(Id) - 26, 'Vgs = 2,5 V → Id = 1,00 mA', { color: '#0a101c', bg: b, size: 11, weight: 700, padX: 8, padY: 4.5, r: 6 });
  text(ctx, 'Id = ½ · k · (Vgs − Vth)²', 142, 684, { size: 19, family: 'mono', weight: 600, color: '#f7f9fd' });
  text(ctx, '½ × 2 mA/V² × (1,0 V)² = 1,00 mA', 142, 716, { size: 14, family: 'mono', weight: 600, color: X.COL.i });

  // Sağ üst: Id-Vds ailesi
  panel(ctx, 824, 186, 696, 392, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 824, 186, 'ÇIKIŞ AİLESİ — Id(Vds)', a);
  const sx = 890, sy = 252, sw = 584, sh = 252;
  X.graphFrame(ctx, sx, sy, sw, sh, {
    xLabel: 'Vds (V)', yLabel: 'Id (mA)', gridX: 6, gridY: 4,
    xTicks: [0, 2, 4, 6, 8, 10, 12].map((v) => ({ p: v / 12, l: `${v}` })),
    yTicks: [0, 2, 4, 6, 8, 10].map((v) => ({ p: v / 10, l: `${v}` })),
  });
  const x2 = (v) => sx + (v / 12) * sw;
  const y2 = (v) => sy + sh - (clamp(v, 0, 10) / 10) * sh;
  const vgsList = [2.0, 2.5, 3.0, 3.5, 4.0];
  const cols = [withAlpha('#9fb6d8', 0.45), b, X.COL.i, a, withAlpha(a, 0.75)];
  vgsList.forEach((vg, idx) => {
    const vov = vg - Vth;
    const idSat = 0.5 * k * vov * vov;
    X.plotXY(ctx, sx, sy, sw, sh, (vds) => {
      if (vds < vov) return k * (vov * vds - 0.5 * vds * vds);
      return idSat * (1 + 0.015 * (vds - vov));
    }, { xMin: 0, xMax: 12, yMin: 0, yMax: 10, color: cols[idx], lw: idx === 1 ? 3.0 : 2.0, glow: idx === 1 ? 10 : 0 });
    text(ctx, `Vgs=${X.fmtTr(vg, 1)}`, x2(12) - 6, y2(idSat * 1.04) - 7, { size: 10.2, family: 'mono', weight: 600, color: cols[idx], align: 'right' });
  });
  // sınır eğrisi Vds = Vov
  X.plotXY(ctx, sx, sy, sw, sh, (v) => 0.5 * k * v * v, { xMin: 0, xMax: 5, yMin: 0, yMax: 10, color: withAlpha(b, 0.55), lw: 1.6, dash: [6, 5] });
  text(ctx, 'triyot | doyum', x2(2.2), y2(7.4), { size: 10.5, family: 'mono', weight: 600, color: withAlpha(b, 0.8) });
  // yük doğrusu (Vdd = 12 V, Rd = 2,2 kΩ) ve üzerinde gezinen nokta
  const loadId = (vds) => (12 - vds) / 2.2;
  D.line(ctx, x2(0), y2(loadId(0)), x2(12), y2(0), { color: withAlpha(b, 0.55), lw: 1.6, dash: [7, 5] });
  text(ctx, 'yük doğrusu · Rd = 2,2 kΩ', x2(0.35), y2(6.05), { size: 10.2, family: 'mono', weight: 600, color: withAlpha(b, 0.85) });
  const vdsDot = (0.5 + 0.5 * Math.sin(t * 1.7)) * 12;
  glowDot(ctx, x2(vdsDot), y2(loadId(vdsDot)), 5, b, 14, 1);
  glowDot(ctx, x2(9.8), y2(1.0), 5.5, '#ffffff', 16, 1);
  tag(ctx, x2(9.8) - 8, y2(1.0) + 26, 'Vds = 9,8 V (Vdd 12 V − Id·Rd)', { color: X.COL.i, bg: withAlpha(X.COL.i, 0.1), border: withAlpha(X.COL.i, 0.28), size: 10.5, weight: 600, padX: 7, padY: 4, r: 6, align: 'right' });

  // Sağ alt: okumalar
  panel(ctx, 824, 594, 696, 166, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  X.readoutBox(ctx, 848, 618, 204, 82, 'Doyumda Id', '1,00 mA', { accent: X.COL.i });
  X.readoutBox(ctx, 1066, 618, 204, 82, 'Vds (Rd = 2,2 kΩ)', '9,80 V', { accent: b });
  X.readoutBox(ctx, 1284, 618, 212, 82, 'gm = k · Vov', '2,00 mS', { accent: a });
  text(ctx, 'Doyum koşulu: Vds ≥ Vov = 1 V  ·  triyotta kanal direnç gibi davranır', 848, 736, { size: 11, family: 'mono', color: X.COL.dim });
}

// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('MOSFET Anahtar ve CMOS İnverter', 'Açık direnç 50 mΩ → 1 A’de 50 mV düşüş; CMOS’ta statik güç neredeyse sıfır.');

  // Sol: alçak taraf anahtarı
  panel(ctx, 80, 186, 730, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'ALÇAK TARAFLI NMOS ANAHTAR', X.COL.i);
  const railV = 250, gndY = 610, mx = 430;
  wf(ctx, [[230, railV], [640, railV]], { color: X.COL.wire, lw: 3 });
  text(ctx, '+12 V', 240, railV - 14, { size: 14, family: 'mono', weight: 600, color: b });
  // yük (motor/led bloğu)
  roundRect(ctx, 370, 300, 120, 92, 12); ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.5); ctx.lineWidth = 1.6; ctx.stroke();
  text(ctx, 'YÜK', 430, 338, { size: 13, family: 'mono', weight: 700, color: a, align: 'center' });
  text(ctx, '1,00 A', 430, 362, { size: 12.5, family: 'mono', weight: 600, color: X.COL.i, align: 'center' });
  wf(ctx, [[430, railV], [430, 300]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[430, 392], [428, 439]], { color: X.COL.wire, lw: 2.8 });
  // NMOS
  X.mosfet(ctx, 408, 498, { type: 'nmos', scale: 0.82, color: '#dbe7fb', active: 0.55 + 0.4 * Math.sin(t * 3.2), labels: false });
  // drene bağla: mosfet D lead at local (24,-72)*0.82 → x=408+19.7=428, y=498-59=439 ✓; S at 428, 557; gate at 408-52=356, y=498
  wf(ctx, [[428, 557], [428, gndY]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[428, gndY], [220, gndY]], { color: X.COL.wire, lw: 2.8 });
  X.ground(ctx, 330, gndY + 6, { s: 0.8 });
  // gate sürücü + PWM sinyali
  wf(ctx, [[356, 498], [240, 498], [240, 420]], { color: withAlpha(b, 0.85), lw: 2.4, dash: [5, 5] });
  roundRect(ctx, 170, 320, 156, 100, 12); ctx.fillStyle = 'rgba(8,13,24,0.92)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.35); ctx.lineWidth = 1.3; ctx.stroke();
  text(ctx, 'PWM SÜRÜCÜ', 248, 342, { size: 10, family: 'mono', weight: 600, color: b, align: 'center', ls: 0.8 });
  // PWM dalgası çiz
  ctx.save(); ctx.beginPath(); ctx.rect(180, 356, 136, 48); ctx.clip();
  const pwmFn = (u) => (mod(u * 4 + t * 0.35, 1) < 0.5 ? 1 : -1);
  D.plot(ctx, pwmFn, { x: 180, y: 380, w: 136, amp: 18, color: b, lw: 2, samples: 160, step: 1 });
  ctx.restore();
  text(ctx, 'G', 336, 476, { size: 12, family: 'mono', weight: 700, color: b });
  // akım akışı
  flow(ctx, [[430, railV], [430, 300]], t, { count: 4, speed: 85, color: X.COL.i, size: 3.6 });
  flow(ctx, [[428, 557], [428, gndY]], t, { count: 4, speed: 85, color: X.COL.i, size: 3.6 });
  // gerilim düşüşü
  D.line(ctx, 492, 458, 530, 458, { color: withAlpha(X.COL.i, 0.6), lw: 1.3, dash: [3, 4] });
  D.line(ctx, 492, 558, 530, 558, { color: withAlpha(X.COL.i, 0.6), lw: 1.3, dash: [3, 4] });
  D.arrow(ctx, 530, 510, 530, 460, { color: X.COL.i, lw: 2, head: 8, double: true });
  text(ctx, 'Vds = 50 mV', 548, 514, { size: 12, family: 'mono', weight: 600, color: X.COL.i });
  text(ctx, 'Rds(on) = 50 mΩ', 548, 536, { size: 11, family: 'mono', color: X.COL.dim });
  // okumalar
  X.readoutBox(ctx, 106, 652, 208, 82, 'İLETİM KAYBI I²·Rds', '50,0 mW', { accent: a });
  X.readoutBox(ctx, 326, 652, 208, 82, 'GERİLİM DÜŞÜŞÜ', '50,0 mV', { accent: X.COL.i });
  X.readoutBox(ctx, 546, 652, 240, 82, 'ISI (anlık)', `${X.fmtTr(28 + 42 * (0.5 + 0.5 * Math.sin(t * 3.2)), 1)} °C`, { accent: X.COL.hot });

  // Sağ: CMOS invertör
  panel(ctx, 834, 186, 686, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 834, 186, 'CMOS İNVERTÖR — TAMAMLAYICI ANAHTAR', a);
  const cinT = 280, cinB = 560, cxm = 1090;
  // Vdd ve GND rayları
  wf(ctx, [[930, 250], [1270, 250]], { color: X.COL.wire, lw: 2.8 });
  text(ctx, 'Vdd = 3,3 V', 944, 236, { size: 12.5, family: 'mono', weight: 600, color: b });
  wf(ctx, [[930, 610], [1270, 610]], { color: X.COL.wire, lw: 2.8 });
  X.ground(ctx, 1090, 616, { s: 0.8 });
  // PMOS üst (source üstte): mosfet default D üstte, S altta; PMOS'ta kaynak üstte olmalı, aynı sembol yeterli
  const inLow = mod(t * 0.45, 2) < 1;
  const pOn = inLow, nOn = !inLow;
  wf(ctx, [[1090, 250], [1090, 306]], { color: X.COL.wire, lw: 2.6 });
  X.mosfet(ctx, 1068, 364, { type: 'pmos', scale: 0.78, color: '#dbe7fb', active: pOn ? 0.85 : 0.08, labels: false });
  // mosfet scale .78: D lead x=1068+18.7=1087, y=364-56=308; S at 1087,420; G at 1068-50=1018, y=364
  wf(ctx, [[1087, 420], [1087, 430], [1250, 430]], { color: X.COL.wire, lw: 2.6 }); // out node
  wf(ctx, [[1090, 430], [1090, 470]], { color: X.COL.wire, lw: 2.6 });
  X.mosfet(ctx, 1068, 526, { type: 'nmos', scale: 0.78, color: '#dbe7fb', active: nOn ? 0.85 : 0.08, labels: false });
  // NMOS: D at 1087, 470; S at 1087, 582; G at 1018, 526
  wf(ctx, [[1087, 582], [1087, 610]], { color: X.COL.wire, lw: 2.6 });
  X.nodeDot(ctx, 1090, 430, { r: 5 });
  // giriş hattı
  wf(ctx, [[940, 430], [940, 364], [1018, 364]], { color: withAlpha(a, 0.85), lw: 2.4 });
  wf(ctx, [[920, 430], [940, 430]], { color: withAlpha(a, 0.85), lw: 2.4 });
  wf(ctx, [[940, 430], [940, 526], [1018, 526]], { color: withAlpha(a, 0.85), lw: 2.4 });
  X.nodeDot(ctx, 940, 430, { r: 4.5 });
  text(ctx, 'Vin', 910, 424, { size: 12.5, family: 'mono', weight: 600, color: a, align: 'right' });
  text(ctx, 'Vout', 1252, 424, { size: 12.5, family: 'mono', weight: 600, color: b });
  text(ctx, 'PMOS', 1236, 356, { size: 11.5, family: 'mono', weight: 600, color: pOn ? X.COL.i : X.COL.dim });
  text(ctx, 'NMOS', 1236, 534, { size: 11.5, family: 'mono', weight: 600, color: nOn ? X.COL.i : X.COL.dim });
  // durum göstergeleri
  tag(ctx, 1180, 270, inLow ? 'Vin = 0 → PMOS İLETİR · Vout = 1' : 'Vin = 1 → NMOS İLETİR · Vout = 0', { color: '#0a101c', bg: inLow ? b : a, size: 10.5, weight: 700, padX: 8, padY: 4.5, r: 6, align: 'center' });
  // akım yolu parlaması
  const pathOn = inLow ? [[1090, 250], [1087, 308], [1087, 420], [1087, 430], [1250, 430]] : [[1250, 430], [1090, 430], [1087, 470], [1087, 582], [1087, 610]];
  flow(ctx, pathOn, t, { count: 4, speed: 95, color: pOn ? b : a, size: 3.6, alpha: 0.9 });
  // dalga şekilleri
  const wx = 930, wy = 640, ww = 520, wh = 86;
  roundRect(ctx, wx, wy, ww, wh, 12); ctx.fillStyle = 'rgba(5,11,20,0.88)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.09)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.rect(wx + 8, wy + 8, ww - 16, wh - 16); ctx.clip();
  D.plot(ctx, (u) => (mod(u * 4 + t * 0.25, 1) < 0.5 ? 1 : -1), { x: wx + 8, y: wy + wh / 2, w: ww - 16, amp: 20, color: a, lw: 2.2, samples: 260 });
  D.plot(ctx, (u) => (mod(u * 4 + t * 0.25, 1) < 0.5 ? -1 : 1), { x: wx + 8, y: wy + wh / 2, w: ww - 16, amp: 20, color: b, lw: 2.2, samples: 260 });
  ctx.restore();
  text(ctx, 'Vin', wx + 14, wy + 18, { size: 10, family: 'mono', weight: 600, color: a });
  text(ctx, 'Vout', wx + 60, wy + 18, { size: 10, family: 'mono', weight: 600, color: b });
  // dinamik güç
  roundRect(ctx, 1330, 246, 168, 128, 14); ctx.fillStyle = withAlpha(b, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.24); ctx.lineWidth = 1.2; ctx.stroke();
  text(ctx, 'STATİK GÜÇ', 1346, 274, { size: 10, family: 'mono', weight: 600, color: X.COL.dim });
  text(ctx, '≈ 0 W', 1346, 306, { size: 24, family: 'display', weight: 600, color: X.COL.good });
  text(ctx, 'Dinamik güç', 1346, 336, { size: 10, family: 'mono', weight: 600, color: X.COL.dim });
  text(ctx, '2,18 mW', 1346, 360, { size: 19, family: 'mono', weight: 600, color: b });
  text(ctx, 'αCV²f · C=10 pF, 3,3 V, 100 MHz, α=0,2', 1330, 392, { size: 9.6, family: 'mono', color: X.COL.dim });
  text(ctx, 'Yalnızca anahtarlama anında akım akar; mantıksal 0 ve 1’de yol kapalıdır.', 1330, 418, { size: 10.8, color: 'rgba(212,226,244,0.62)', maxWidth: 172 });
}

// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('BJT mi MOSFET mi?', 'Akımla kontrol mü, gerilimle kontrol mü? Seçimi uygulamanın ihtiyacı belirler.');

  const hl = 0.5 + 0.5 * Math.sin(t * 0.9);
  // BJT kartı
  panel(ctx, 80, 186, 690, 574, { fill: 'rgba(7,12,22,0.72)', stroke: withAlpha(b, 0.16 + 0.3 * (1 - hl) * 0.5), r: 22 });
  pTitle(ctx, 80, 186, 'BJT — AKIMLA KONTROL', b);
  X.bjt(ctx, 210, 340, { type: 'npn', scale: 1.0, color: '#dbe7fb', active: 0.3 + 0.4 * (1 - hl), labels: true });
  text(ctx, 'NPN', 210, 468, { size: 12, family: 'mono', weight: 600, color: X.COL.dim, align: 'center' });
  const bjt = [
    ['Giriş direnci', 'kΩ mertebesi', 0.28],
    ['Kontrol', 'Baz akımı Ib (sürekli)', 0.5],
    ['Eşleşme & düşük gürültü', 'Çok iyi (Vbe eşleşir)', 0.92],
    ['Hız / kapasite', 'Orta; taşıyıcı depolama', 0.52],
    ['Paralelleme', 'Zor (termal kaçış)', 0.3],
  ];
  drawBars(ctx, 290, 278, 440, bjt, b);
  // öneri etiketleri
  text(ctx, 'İDEAL', 112, 636, { size: 10.5, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const bjtUse = ['Akım aynası', 'Düşük gürültülü analog ön yükselteç', 'Gerilim referansı / bandgap'];
  bjtUse.forEach((u2, i) => tag(ctx, 112 + (i % 2) * 326, 672 + Math.floor(i / 2) * 44, u2, { color: '#e9f1fc', bg: withAlpha(b, 0.07), border: withAlpha(b, 0.2), size: 11, weight: 600 }));
  text(ctx, 'Vbe sıcaklıkla −2 mV/°C kayar; β toleransı geniştir.', 112, 738, { size: 11, family: 'mono', color: X.COL.dim });

  // MOSFET kartı
  panel(ctx, 830, 186, 690, 574, { fill: 'rgba(7,12,22,0.72)', stroke: withAlpha(X.COL.i, 0.16 + 0.3 * hl * 0.5), r: 22 });
  pTitle(ctx, 830, 186, 'MOSFET — GERİLİMLE KONTROL', X.COL.i);
  X.mosfet(ctx, 960, 340, { type: 'nmos', scale: 1.0, color: '#dbe7fb', active: 0.3 + 0.4 * hl, labels: true });
  text(ctx, 'NMOS', 960, 468, { size: 12, family: 'mono', weight: 600, color: X.COL.dim, align: 'center' });
  const mos = [
    ['Giriş direnci', 'GΩ mertebesi (kapı yalıtkan)', 0.96],
    ['Kontrol', 'Vgs gerilimi (DC akım yok)', 0.86],
    ['Eşleşme & düşük gürültü', 'Vth dağılımı geniş', 0.5],
    ['Hız / kapasite', 'Çok hızlı anahtar; kapı Qg', 0.9],
    ['Paralelleme', 'Kolay (Rds(on) artar)', 0.88],
  ];
  drawBars(ctx, 1040, 278, 440, mos, X.COL.i);
  text(ctx, 'İDEAL', 862, 636, { size: 10.5, family: 'mono', weight: 600, color: X.COL.i, ls: 1.2 });
  const mosUse = ['Dijital CMOS mantık', 'PWM güç katı / buck-boost', 'Motor ve LED sürücüsü'];
  mosUse.forEach((u2, i) => tag(ctx, 862 + (i % 2) * 326, 672 + Math.floor(i / 2) * 44, u2, { color: '#e9f1fc', bg: withAlpha(X.COL.i, 0.07), border: withAlpha(X.COL.i, 0.2), size: 11, weight: 600 }));
  text(ctx, 'Kapı kapasitesi sürücü ister; ESD’ye duyarlıdır; eşik sıcaklıkla düşer.', 862, 738, { size: 11, family: 'mono', color: X.COL.dim });

  // VS rozeti
  circle(ctx, 800, 470, 34, { fill: '#0a1220', stroke: withAlpha(a, 0.5), lw: 2 });
  text(ctx, 'VS', 800, 472, { size: 18, family: 'display', weight: 700, color: a, align: 'center', baseline: 'middle' });

}

function drawBars(ctx, x, y, w, rows, color) {
  rows.forEach(([label, value, frac], i) => {
    const yy = y + i * 66;
    text(ctx, label, x, yy + 14, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.62)' });
    text(ctx, value, x + w, yy + 14, { size: 11.5, family: 'mono', weight: 600, color: '#eef4fd', align: 'right' });
    roundRect(ctx, x, yy + 26, w, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    const g = ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, withAlpha(color, 0.5)); g.addColorStop(1, color);
    roundRect(ctx, x, yy + 26, Math.max(14, w * frac), 12, 6); ctx.fillStyle = g; ctx.fill();
  });
}

export function renderCh05(E) {
  const fns = [scene1, scene2, scene3, scene4];
  (fns[E.sceneIndex] || scene1)(E);
}
