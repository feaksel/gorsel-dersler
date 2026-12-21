// Bölüm 06 — Küçük Sinyal ve Yükselteçler (4 sahne)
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
  E.header('Küçük Sinyal Modeli: gm ve rπ', 'Çalışma noktası etrafında doğrusallaştır: eğrinin eğimi gm, giriş direnci rπ.');

  // Sol: doğrusallaştırma
  panel(ctx, 80, 186, 720, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'DOĞRUSALLAŞTIRMA — Q ETRAFINDA', b);
  const gx = 154, gy = 264, gw = 600, gh = 330;
  X.graphFrame(ctx, gx, gy, gw, gh, {
    xLabel: 'Vbe (mV)', yLabel: 'Ic (mA)', gridX: 6, gridY: 4,
    xTicks: [560, 600, 640, 680, 720, 760, 800].map((v, i) => ({ p: i / 6, l: `${v}` })),
    yTicks: [0, 1, 2, 3, 4].map((v) => ({ p: v / 4, l: `${v}` })),
  });
  const px = (mv) => gx + ((mv - 560) / 240) * gw;
  const py = (mA) => gy + gh - (clamp(mA, 0, 4) / 4) * gh;
  // üstel eğri (Ic = 1mA * exp((Vbe-700)/25.85))
  X.plotXY(ctx, gx, gy, gw, gh, (mv) => 1.0 * Math.exp((mv - 700) / 25.85), { xMin: 560, xMax: 800, yMin: 0, yMax: 4, color: a, lw: 3, glow: 12 });
  text(ctx, 'gerçek (üstel)', gx + 20, gy + 30, { size: 11, family: 'mono', weight: 600, color: a });
  // Q noktası (700mV, 1mA) ve teğet
  const qx = px(700), qy = py(1.0);
  const slopeMAperMV = 1.0 / 25.85;
  X.plotXY(ctx, gx, gy, gw, gh, (mv) => 1.0 + slopeMAperMV * (mv - 700), { xMin: 560, xMax: 800, yMin: 0, yMax: 4, color: X.COL.i, lw: 2.4, dash: [7, 5] });
  text(ctx, 'teğet: eğim = gm', qx + 96, qy - 86, { size: 11.5, family: 'mono', weight: 600, color: X.COL.i });
  glowDot(ctx, qx, qy, 7, '#ffffff', 18, 1);
  circle(ctx, qx, qy, 15 + 4 * Math.sin(t * 2.8), { stroke: withAlpha(b, 0.5), lw: 1.6 });
  tag(ctx, qx, qy - 44, 'Q: 0,700 V · 1,00 mA', { color: '#0a101c', bg: b, size: 11, weight: 700, padX: 8, padY: 4.5, r: 6, align: 'center' });
  // küçük salınım (vπ) teğet üzerinde
  const dv = 8 * Math.sin(t * 2.4);
  const iNow = 1.0 + slopeMAperMV * dv;
  glowDot(ctx, px(700 + dv), py(iNow), 5, X.COL.i, 14, 1);
  // formül
  roundRect(ctx, 112, 630, 656, 100, 16); ctx.fillStyle = 'rgba(10,17,31,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.24); ctx.lineWidth = 1.3; ctx.stroke();
  text(ctx, 'gm = Ic / VT = 1 mA / 25,85 mV ≈ 38,7 mS', 136, 672, { size: 19, family: 'mono', weight: 600, color: '#f7f9fd' });
  text(ctx, 'küçük sinyal: ΔIc = gm · ΔVbe  (Q’ya göre doğrusal)', 136, 704, { size: 13, family: 'mono', weight: 500, color: 'rgba(214,228,246,0.66)' });

  // Sağ: hibrit-π modeli
  panel(ctx, 824, 186, 696, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 824, 186, 'HİBRİT-π KÜÇÜK SİNYAL MODELİ', a);
  const B = [910, 430], C = [1370, 286];
  // düzen: B → yatay → rπ dikey aşağı → E hattı
  const bY = 400, eY = 590;
  wf(ctx, [[B[0], bY], [1050, bY]], { color: X.COL.wire, lw: 2.6 });
  wf(ctx, [[1050, bY], [1050, bY + 14]], { color: X.COL.wire, lw: 2.6 });
  X.resistor(ctx, 1050, 490, 160, { orient: 'v', color: '#dbe7fb', active: 0.4 });
  wf(ctx, [[1050, 570], [1050, eY], [C[0], eY]], { color: X.COL.wire, lw: 2.6 });
  wf(ctx, [[1050, bY], [1200, bY]], { color: X.COL.wire, lw: 2.6, alpha: 0 });
  X.nodeDot(ctx, 1050, bY, { r: 5 });
  X.nodeDot(ctx, 1050, eY, { r: 5 });
  text(ctx, 'B', 882, bY - 16, { size: 16, family: 'mono', weight: 700, color: b });
  text(ctx, 'rπ = β / gm', 1018, 486, { size: 13, family: 'mono', weight: 600, color: b, align: 'right' });
  text(ctx, '2,59 kΩ', 1018, 508, { size: 12, family: 'mono', weight: 500, color: 'rgba(214,228,246,0.66)', align: 'right' });
  // vπ işareti + ve −
  text(ctx, '+', 1066, 402, { size: 14, family: 'mono', weight: 700, color: b });
  text(ctx, '−', 1066, 580, { size: 14, family: 'mono', weight: 700, color: b });
  // C hattı
  wf(ctx, [[C[0], 250], [C[0], 360]], { color: X.COL.wire, lw: 2.6 });
  wf(ctx, [[C[0], 360], [1120, 360]], { color: X.COL.wire, lw: 2.6 });
  wf(ctx, [[C[0], 360], [C[0], eY]], { color: X.COL.wire, lw: 2.6 });
  X.nodeDot(ctx, C[0], 360, { r: 5 });
  text(ctx, 'C', C[0] + 16, 248, { size: 16, family: 'mono', weight: 700, color: X.COL.i });
  text(ctx, 'E', C[0] + 16, eY + 4, { size: 16, family: 'mono', weight: 700, color: X.COL.wire });
  // akım kaynağı gm·vπ (C'den E'ye) — elmas sembolü
  const csX = 1180, csY = 470;
  ctx.save(); ctx.translate(csX, csY);
  ctx.beginPath(); ctx.moveTo(0, -44); ctx.lineTo(30, 0); ctx.lineTo(0, 44); ctx.lineTo(-30, 0); ctx.closePath();
  ctx.fillStyle = 'rgba(10,17,31,0.95)'; ctx.fill(); ctx.strokeStyle = a; ctx.lineWidth = 2.4; ctx.stroke();
  D.arrow(ctx, 0, 22, 0, -22, { color: a, lw: 2.6, head: 10 });
  ctx.restore();
  wf(ctx, [[csX, 360], [csX, 426]], { color: X.COL.wire, lw: 2.6 });
  wf(ctx, [[csX, 514], [csX, eY]], { color: X.COL.wire, lw: 2.6 });
  text(ctx, 'gm · vπ', csX + 44, csY - 4, { size: 14, family: 'mono', weight: 600, color: a });
  text(ctx, '38,7 mS × vπ', csX + 44, csY + 20, { size: 11.5, family: 'mono', color: 'rgba(214,228,246,0.66)' });
  // ro
  wf(ctx, [[1300, 360], [1300, 590]], { color: withAlpha('#9fb6d8', 0.5), lw: 2.2, dash: [5, 5] });
  X.resistor(ctx, 1300, 490, 130, { orient: 'v', color: '#9fb6d8', active: 0.15, alpha: 0.8 });
  text(ctx, 'ro = VA / Ic', 1330, 482, { size: 12, family: 'mono', weight: 600, color: '#9fb6d8' });
  text(ctx, '100 kΩ', 1330, 504, { size: 11.5, family: 'mono', color: 'rgba(214,228,246,0.6)' });
  // giriş sinyali animasyonu
  for (let i = 0; i < 4; i++) {
    const ph = mod(t * 0.6 + i / 4, 1);
    const yy = lerp(bY, eY, ph);
    glowDot(ctx, 1050, yy, 3, b, 10, Math.sin(Math.PI * ph) * 0.8);
  }
  // okumalar
  X.readoutBox(ctx, 850, 650, 200, 82, 'TERMAL GERİLİM VT', '25,85 mV', { accent: b });
  X.readoutBox(ctx, 1062, 650, 218, 82, 'β = 100 → rπ', '2,59 kΩ', { accent: X.COL.i });
  X.readoutBox(ctx, 1292, 650, 202, 82, 'VA = 100 V → ro', '100 kΩ', { accent: a });
}

// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Kazanç, Desibel ve Bant Genişliği', '|Av| = 100 → 40 dB; kazanç-bant çarpımı sabittir: 100 MHz / 100 = 1 MHz.');

  // Sol: giriş/çıkış
  panel(ctx, 80, 186, 740, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'GİRİŞ VE ÇIKIŞ — 100 KAT, TERS FAZ', b);
  X.scope(ctx, 112, 236, 676, 166, {
    title: 'CH1 Vin 10 mV/div  ·  CH2 Vout 1 V/div', accent: b, t,
    traces: [
      { fn: (u) => Math.sin(TAU * 2 * u - t * 2.4), color: a, lw: 2.2, amp: 24, glow: 8 },
      { fn: (u) => -Math.sin(TAU * 2 * u - t * 2.4), color: X.COL.i, lw: 2.8, amp: 62, glow: 12 },
    ],
  });
  photoCard(ctx, 'img/history/tektronix-465.webp', 112, 418, 270, 132, { t, accent: a, badge: 'TEKTRONİX 465', caption: 'Foto: Wikimedia Commons · Elborgo · CC BY 3.0', alignY: 0.5, kenBurns: 0.05, r: 12 });
  text(ctx, 'Vin = 10 mV tepe', 406, 448, { size: 13, family: 'mono', weight: 600, color: a });
  text(ctx, 'Vout = 1,00 V tepe (180° ters)', 406, 476, { size: 13, family: 'mono', weight: 600, color: X.COL.i });
  // kazanç hesabı
  roundRect(ctx, 112, 566, 676, 160, 16); ctx.fillStyle = 'rgba(10,17,31,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.24); ctx.lineWidth = 1.3; ctx.stroke();
  text(ctx, '|Av| = Vout / Vin = 1,00 V / 10 mV = 100', 136, 594, { size: 19, family: 'mono', weight: 600, color: '#f7f9fd' });
  text(ctx, 'Av(dB) = 20 · log₁₀(100) = 40 dB', 136, 624, { size: 19, family: 'mono', weight: 600, color: b });
  text(ctx, '−3 dB noktası: kazanç tepe değerinin 0,707’si', 136, 654, { size: 13, family: 'mono', color: 'rgba(214,228,246,0.66)' });
  text(ctx, 'Kuplaj C = 1 µF, giriş R = 10 kΩ → alt kesim 15,9 Hz', 136, 684, { size: 12.5, family: 'mono', color: X.COL.dim });

  // Sağ: GBW
  panel(ctx, 844, 186, 676, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 844, 186, 'KAZANÇ – BANT GENİŞLİĞİ ÇARPIMI', a);
  const gx = 908, gy = 268, gw = 566, gh = 250;
  const Av = Math.pow(10, lerp(1, 3, 0.5 + 0.5 * Math.sin(t * 0.45)));
  const GBW = 1e8;
  const BW = GBW / Av;
  const px = (bw) => gx + ((Math.log10(bw) - 3) / 5) * gw; // 1k..100M
  const py = (av) => gy + gh - ((Math.log10(av) - 1) / 3) * gh; // 10..10000
  X.graphFrame(ctx, gx, gy, gw, gh, {
    xLabel: 'bant genişliği BW (Hz)', yLabel: 'kapalı çevrim kazancı', gridX: 5, gridY: 3,
    xTicks: [1e3, 1e4, 1e5, 1e6, 1e7, 1e8].map((v) => ({ p: (Math.log10(v) - 3) / 5, l: v >= 1e6 ? `${v / 1e6}M` : `${v / 1e3}k` })),
    yTicks: [10, 100, 1000, 10000].map((v) => ({ p: (Math.log10(v) - 1) / 3, l: v >= 1000 ? `${v / 1000}k` : `${v}` })),
  });
  // GBW hiperbolü
  ctx.save(); ctx.beginPath(); ctx.rect(gx, gy, gw, gh); ctx.clip();
  ctx.strokeStyle = a; ctx.lineWidth = 3.2; ctx.shadowColor = a; ctx.shadowBlur = 14;
  ctx.beginPath();
  for (let i = 0; i <= 120; i++) {
    const lxv = 3 + (i / 120) * 5; // log10(BW)
    const bw = Math.pow(10, lxv);
    const av = GBW / bw;
    if (av > 1e4 || av < 10) continue;
    const x = gx + ((lxv - 3) / 5) * gw, y = gy + gh - ((Math.log10(av) - 1) / 3) * gh;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke(); ctx.restore();
  // çalışma noktası
  const cx = px(BW), cy = py(Av);
  D.line(ctx, cx, gy + gh, cx, cy, { color: withAlpha(b, 0.5), lw: 1.3, dash: [4, 5] });
  D.line(ctx, gx, cy, cx, cy, { color: withAlpha(b, 0.5), lw: 1.3, dash: [4, 5] });
  glowDot(ctx, cx, cy, 6.5, '#ffffff', 18, 1);
  circle(ctx, cx, cy, 14 + 3 * Math.sin(t * 3), { stroke: withAlpha(b, 0.4), lw: 1.5 });
  text(ctx, `Av = ${X.fmtTr(Av, 0)}  →  BW = ${BW >= 1e6 ? X.fmtTr(BW / 1e6, 2) + ' MHz' : X.fmtTr(BW / 1e3, 1) + ' kHz'}`, 1510, 248, { size: 12.5, family: 'mono', weight: 600, color: b, align: 'right' });
  // kartlar
  X.readoutBox(ctx, 874, 600, 200, 86, 'GBW (sabit)', '100 MHz', { accent: a, big: true });
  X.readoutBox(ctx, 1086, 600, 200, 86, 'Kazanç 100 iken BW', '1,00 MHz', { accent: X.COL.i });
  X.readoutBox(ctx, 1298, 600, 196, 86, 'Kazanç 1000 iken BW', '100 kHz', { accent: b });
  text(ctx, 'Kazancı 10 kat artırmak bant genişliğini 10 kat kısar.', 874, 724, { size: 12, color: 'rgba(212,226,244,0.62)' });
  text(ctx, 'Kuplaj kondansatörü alçak frekansı, iç kapasiteler yükseği keser.', 874, 746, { size: 11.5, family: 'mono', color: X.COL.dim });
}

// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Kaskat Yükselteçler ve Tampon', 'Kazançlar çarpılır: 100 × 100 = 10.000 (80 dB); tampon kat empedansı uyumlar.');

  // Sol: blok diyagram
  panel(ctx, 80, 186, 960, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'ÜÇ KATLI ZİNCİR — SİNYALİN YOLCULUĞU', a);
  const stages = [
    { x: 132, w: 200, name: 'CE 1', sub: 'Av₁ = −100', col: b },
    { x: 412, w: 200, name: 'CE 2', sub: 'Av₂ = −100', col: X.COL.i },
    { x: 692, w: 200, name: 'TAMPON', sub: 'Av₃ ≈ 1 · emetör izleyici', col: X.COL.good },
  ];
  // sinyal hatları
  wf(ctx, [[110, 400], [132, 400]], { color: X.COL.wire, lw: 2.6 });
  wf(ctx, [[332, 400], [412, 400]], { color: X.COL.wire, lw: 2.6 });
  wf(ctx, [[612, 400], [692, 400]], { color: X.COL.wire, lw: 2.6 });
  wf(ctx, [[892, 400], [982, 400]], { color: X.COL.wire, lw: 2.6 });
  stages.forEach((s, i) => {
    roundRect(ctx, s.x, 318, s.w, 164, 20); ctx.fillStyle = withAlpha(s.col, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(s.col, 0.35); ctx.lineWidth = 1.8; ctx.stroke();
    text(ctx, s.name, s.x + s.w / 2, 362, { size: 22, family: 'display', weight: 600, color: '#f7f9fd', align: 'center' });
    text(ctx, s.sub, s.x + s.w / 2, 396, { size: 11.5, family: 'mono', weight: 600, color: s.col, align: 'center' });
    // giriş/çıkış sinyali küçük grafik
    ctx.save(); ctx.beginPath(); ctx.rect(s.x + 16, 420, s.w - 32, 46); ctx.clip();
    const amp = i === 0 ? 13 : i === 1 ? 17 : 17;
    D.plot(ctx, (u) => Math.sin(TAU * 2 * u - t * 2.2) * (i === 1 ? -1 : 1), { x: s.x + 16, y: 443, w: s.w - 32, amp, color: s.col, lw: 2, samples: 100 });
    ctx.restore();
  });
  // sinyal paketleri
  const pathPts = [[110, 400], [132, 400], [332, 400], [412, 400], [612, 400], [692, 400], [892, 400], [982, 400]];
  flow(ctx, pathPts, t, { count: 11, speed: 170, color: a, size: 3.6 });
  // giriş/çıkış etiketleri
  text(ctx, 'Vin', 104, 374, { size: 12, family: 'mono', weight: 600, color: a, align: 'center' });
  text(ctx, '1 mV', 104, 438, { size: 11, family: 'mono', color: X.COL.dim, align: 'center' });
  text(ctx, 'Vout', 982, 374, { size: 12, family: 'mono', weight: 600, color: X.COL.good, align: 'center' });
  text(ctx, '10 V', 982, 438, { size: 11, family: 'mono', color: X.COL.dim, align: 'center' });
  // genlik barları
  const amps = [['1 mV', 0.02], ['100 mV', 0.08], ['10 V', 1.0]];
  amps.forEach(([l, f], i) => {
    const yy = 540 + i * 46;
    text(ctx, ['GİRİŞ', 'CE 2 ÇIKIŞI (yüksüz)', 'TAMPON ÇIKIŞI (yüklü)'][i], 132, yy + 16, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.62)' });
    roundRect(ctx, 450, yy + 4, 440, 16, 8); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    const g = ctx.createLinearGradient(450, 0, 890, 0); g.addColorStop(0, withAlpha(a, 0.6)); g.addColorStop(1, b);
    roundRect(ctx, 450, yy + 4, Math.max(10, 440 * f), 16, 8); ctx.fillStyle = g; ctx.fill();
    text(ctx, l, 912, yy + 17, { size: 12.5, family: 'mono', weight: 600, color: i === 2 ? b : '#e9f1fc' });
  });
  text(ctx, 'Ara kuplaj kondansatörleri DC’yi ayırır, AC sinyali taşır.', 132, 712, { size: 12, color: 'rgba(212,226,244,0.62)' });
  text(ctx, 'Tampon: yüksek Zin, düşük Zout → ikinci katın yükü birinci kata yansımaz.', 132, 736, { size: 12, family: 'mono', color: X.COL.dim });

  // Sağ: kazanç & dB
  panel(ctx, 1064, 186, 456, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 1064, 186, 'KAZANÇ ÇARPIMI', b);
  text(ctx, 'Av(top) = Av₁ · Av₂ · Av₃', 1090, 276, { size: 19, family: 'mono', weight: 600, color: '#f7f9fd' });
  text(ctx, '= (−100) · (−100) · 1', 1090, 310, { size: 17, family: 'mono', weight: 600, color: b });
  text(ctx, '= +10.000  →  80 dB', 1090, 344, { size: 20, family: 'mono', weight: 700, color: X.COL.good });
  D.line(ctx, 1090, 368, 1492, 368, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  // dB tablosu
  const dB = [['10×', '20 dB'], ['100×', '40 dB'], ['1.000×', '60 dB'], ['10.000×', '80 dB'], ['100.000×', '100 dB']];
  dB.forEach(([g, d], i) => {
    const yy = 398 + i * 42;
    roundRect(ctx, 1090, yy, 402, 34, 10); ctx.fillStyle = i === 3 ? withAlpha(b, 0.1) : 'rgba(255,255,255,0.03)'; ctx.fill();
    text(ctx, g, 1108, yy + 23, { size: 13, family: 'mono', weight: 600, color: i === 3 ? b : 'rgba(232,241,253,0.85)' });
    text(ctx, d, 1474, yy + 23, { size: 13, family: 'mono', weight: 600, color: i === 3 ? b : 'rgba(232,241,253,0.85)', align: 'right' });
  });
  text(ctx, '20 dB ≈ 10 kat gerilim kazancı', 1090, 640, { size: 12, family: 'mono', color: X.COL.dim });
  // tampon karta
  roundRect(ctx, 1090, 660, 402, 80, 12); ctx.fillStyle = withAlpha(X.COL.good, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(X.COL.good, 0.22); ctx.lineWidth = 1.1; ctx.stroke();
  text(ctx, 'EMETÖR İZLEYİCİ', 1108, 686, { size: 10.5, family: 'mono', weight: 600, color: X.COL.good, ls: 1 });
  text(ctx, 'Zin ≈ (β+1)·Re  ·  Zout ≈ re′ + Rs/β', 1108, 714, { size: 12, family: 'mono', weight: 500, color: 'rgba(226,238,255,0.82)' });
}

// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Güç Sınıfları: A, AB, B ve D', 'Doğrusallık mı verim mi? İletim açısı ve anahtarlama, sınıfı belirler.');

  const cards = [
    { x: 80, key: 'A', angle: '360°', eff: 0.25, effLbl: '%25 (dirençli)', col: b, desc: 'Transistör sürekli iletimde. En temiz, en savurgan.', wave: (u) => Math.sin(TAU * 2 * u - t * 2) },
    { x: 446, key: 'AB', angle: '~180°+', eff: 0.62, effLbl: '%50–70 (tipik)', col: a, desc: 'Küçük öngerilim çaprazlama bozulmasını giderir.', wave: (u) => { const s = Math.sin(TAU * 2 * u - t * 2); return s > 0.08 ? s - 0.05 : s < -0.08 ? s + 0.05 : 0; } },
    { x: 812, key: 'B', angle: '180°', eff: 0.785, effLbl: '%78,5 (teorik)', col: X.COL.i, desc: 'İki transistör yarım dalgaları sırayla iletir; sıfır geçişinde bozulma.', wave: (u) => { const s = Math.sin(TAU * 2 * u - t * 2); return Math.abs(s) < 0.11 ? 0 : s; } },
    { x: 1178, key: 'D', angle: 'anahtarlama', eff: 0.94, effLbl: '%90+ (pratik)', col: X.COL.good, desc: 'Yüksek hızlı PWM; çıkış filtresiyle geri kazanılır.', wave: (u) => (Math.sin(TAU * 2 * u - t * 2) > 0 ? 1 : -1) },
  ];
  cards.forEach((c) => {
    panel(ctx, c.x, 186, 342, 574, { fill: 'rgba(7,12,22,0.72)', stroke: withAlpha(c.col, 0.26), r: 22 });
    text(ctx, `SINIF ${c.key}`, c.x + 24, 228, { size: 19, family: 'display', weight: 600, color: c.col });
    text(ctx, `iletim açısı: ${c.angle}`, c.x + 24, 254, { size: 11.5, family: 'mono', weight: 500, color: X.COL.dim });
    // dalga
    roundRect(ctx, c.x + 22, 276, 298, 136, 14); ctx.fillStyle = 'rgba(5,11,20,0.88)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.09)'; ctx.lineWidth = 1.1; ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.rect(c.x + 28, 282, 286, 124); ctx.clip();
    D.line(ctx, c.x + 28, 344, c.x + 314, 344, { color: 'rgba(255,255,255,0.12)', lw: 1 });
    D.plot(ctx, c.wave, { x: c.x + 28, y: 344, w: 286, amp: 46, color: c.col, lw: 2.8, samples: 340, glow: 10 });
    ctx.restore();
    // verim barı
    text(ctx, 'MAKSİMUM VERİM', c.x + 24, 454, { size: 10.5, family: 'mono', weight: 600, color: X.COL.dim, ls: 1 });
    roundRect(ctx, c.x + 24, 468, 294, 16, 8); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    const g = ctx.createLinearGradient(c.x + 24, 0, c.x + 318, 0); g.addColorStop(0, withAlpha(c.col, 0.5)); g.addColorStop(1, c.col);
    roundRect(ctx, c.x + 24, 468, Math.max(14, 294 * c.eff), 16, 8); ctx.fillStyle = g; ctx.fill();
    text(ctx, c.effLbl, c.x + 24, 508, { size: 13, family: 'mono', weight: 600, color: c.col });
    D.paragraph(ctx, c.desc, c.x + 24, 546, 294, { size: 12.5, weight: 500, color: 'rgba(212,226,244,0.7)', lh: 1.5, maxLines: 3 });
    // aktif vurgu
    const pulse = 0.5 + 0.5 * Math.sin(t * 2 + c.x * 0.01);
    circle(ctx, c.x + 306, 222, 5, { fill: withAlpha(c.col, 0.4 + 0.5 * pulse) });
  });
  // alt karşılaştırma şeridi
  roundRect(ctx, 80, 700, 1440, 60, 14); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.lineWidth = 1.1; ctx.stroke();
  text(ctx, 'Doğrusallık yüksek ←', 104, 736, { size: 12, family: 'mono', weight: 600, color: a });
  D.line(ctx, 320, 730, 1240, 730, { color: 'rgba(255,255,255,0.16)', lw: 2 });
  const marker = 320 + (0.5 + 0.5 * Math.sin(t * 0.6)) * 920;
  glowDot(ctx, marker, 730, 5.5, b, 14, 1);
  text(ctx, '→ verim yükselir (ses: AB, güç: D, RF: A/AB)', 1496, 736, { size: 12, family: 'mono', weight: 600, color: X.COL.good, align: 'right' });
}

export function renderCh06(E) {
  const fns = [scene1, scene2, scene3, scene4];
  (fns[E.sceneIndex] || scene1)(E);
}
