// Bölüm 11 — Güç Kaynağı ve Regülasyon (4 sahne)
import * as D from '../engine/draw.js';
import * as X from '../engine/elec.js';

const { TAU, clamp, lerp, withAlpha, mod, ease, prog } = D;
const { panel, roundRect, text, circle, line, glowDot, arrow, paragraph, tag, photoCard } = D;
const wf = X.wire, flow = X.flow;

function pTitle(ctx, x, y, label, color) {
  text(ctx, label, x + 24, y + 34, { size: 11.5, family: 'mono', weight: 600, color, ls: 1.35 });
}
function diodeAt(ctx, x, y, deg, opts = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(deg);
  X.diode(ctx, 0, 0, opts.len || 56, { color: opts.color || '#dbe7fb', lw: opts.lw || 2.4, lit: opts.lit || 0, alpha: opts.alpha || 1 });
  ctx.restore();
}

// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Trafo ve Doğrultucu: Şebekeden DC’ye', '230 V → 12 V rms → 16,97 V tepe → köprüde 15,57 V; filtreyle 15,22 V, 0,35 V dalgalanma.');

  // Sol: foto + sayılar
  panel(ctx, 80, 186, 600, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  photoCard(ctx, 'img/history/bench-psu.webp', 104, 212, 552, 220, {
    t, accent: b, badge: 'TEZGÂH GÜÇ KAYNAĞI', caption: 'Foto: Wikimedia Commons · Derrick Parker · CC0', alignY: 0.35, kenBurns: 0.05, r: 14,
  });
  const rows = [
    ['Trafosarım oranı', '230 / 12 ≈ 19,2 : 1'],
    ['Sekonder tepe Vp', '12 × √2 = 16,97 V'],
    ['Köprü çıkışı (2 × 0,7 V düşüş)', '15,57 V'],
    ['Ortalama Vdc (2200 µF, 100 Ω)', '15,22 V'],
    ['Dalgalanma Vr (100 Hz)', '0,692 V tepe-arası'],
  ];
  rows.forEach(([l, v], i) => {
    const yy = 456 + i * 44;
    text(ctx, l, 108, yy + 16, { size: 12.5, weight: 500, color: 'rgba(212,226,244,0.7)' });
    text(ctx, v, 676, yy + 16, { size: 13, family: 'mono', weight: 600, color: i === 3 ? b : i === 4 ? a : X.COL.i, align: 'right' });
    if (i < 4) D.line(ctx, 108, yy + 28, 676, yy + 28, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });
  text(ctx, 'Ideal güç korunumu: 12 V × 2 A = 24 VA → primer ≈ 104 mA', 108, 736, { size: 11, family: 'mono', color: X.COL.dim });

  // Sağ: zincir + dalga
  panel(ctx, 704, 186, 816, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 704, 186, 'TRAFO → KÖPRÜ → KAPASİTÖR → YÜK', a);
  // trafo
  X.transformer(ctx, 792, 306, { color: X.COL.wire });
  text(ctx, '230 V', 746, 270, { size: 11.5, family: 'mono', weight: 600, color: b, align: 'center' });
  text(ctx, '12 V rms', 838, 270, { size: 11.5, family: 'mono', weight: 600, color: X.COL.i, align: 'center' });
  // köprü köşeleri
  const Tp = [976, 252], Bp = [976, 388], Lp = [922, 320], Rp = [1030, 320];
  wf(ctx, [[854, 286], [874, 286], [Lp[0], Lp[1]]], { color: X.COL.wire, lw: 2.2 });
  wf(ctx, [[854, 326], [890, 326], [890, 420], [Rp[0], 420], [Rp[0], Rp[1]]], { color: X.COL.wire, lw: 2.2, alpha: 0.75 });
  const edges = [
    { a: Lp, b: Tp, ang: Math.atan2(Tp[1] - Lp[1], Tp[0] - Lp[0]), mid: [(Lp[0] + Tp[0]) / 2, (Lp[1] + Tp[1]) / 2] },
    { a: Tp, b: Rp, ang: Math.atan2(Rp[1] - Tp[1], Rp[0] - Tp[0]), mid: [(Tp[0] + Rp[0]) / 2, (Tp[1] + Rp[1]) / 2] },
    { a: Rp, b: Bp, ang: Math.atan2(Bp[1] - Rp[1], Bp[0] - Rp[0]), mid: [(Rp[0] + Bp[0]) / 2, (Rp[1] + Bp[1]) / 2] },
    { a: Bp, b: Lp, ang: Math.atan2(Lp[1] - Bp[1], Lp[0] - Bp[0]), mid: [(Bp[0] + Lp[0]) / 2, (Bp[1] + Lp[1]) / 2] },
  ];
  edges.forEach((e) => {
    const dx = Math.cos(e.ang), dy = Math.sin(e.ang);
    wf(ctx, [e.a, [e.mid[0] - dx * 30, e.mid[1] - dy * 30]], { color: X.COL.wire, lw: 2.2 });
    wf(ctx, [[e.mid[0] + dx * 30, e.mid[1] + dy * 30], e.b], { color: X.COL.wire, lw: 2.2 });
    diodeAt(ctx, e.mid[0], e.mid[1], e.ang, { len: 56 });
  });
  // çıkış hattı: Tp → yukarı → sağ → C ∥ Rl
  wf(ctx, [Tp, [976, 224], [1330, 224]], { color: X.COL.wire, lw: 2.4 });
  wf(ctx, [Bp, [976, 430], [1330, 430]], { color: X.COL.wire, lw: 2.4 });
  X.nodeDot(ctx, 1130, 224, { r: 4.5 });
  wf(ctx, [[1130, 224], [1130, 262]], { color: X.COL.wire, lw: 2.4 });
  wf(ctx, [[1130, 334], [1130, 430]], { color: X.COL.wire, lw: 2.4 });
  X.capacitor(ctx, 1130, 298, 66, { orient: 'v', color: '#dbe7fb', polarized: true, charge: 0.5 + 0.35 * Math.sin(t * 2.4), label: '', value: '' });
  text(ctx, '2200 µF', 1104, 294, { size: 10.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'right' });
  wf(ctx, [[1250, 224], [1250, 280]], { color: X.COL.wire, lw: 2.4 });
  wf(ctx, [[1250, 364], [1250, 430]], { color: X.COL.wire, lw: 2.4 });
  X.resistor(ctx, 1250, 322, 78, { orient: 'v', color: '#dbe7fb', active: 0.45 });
  text(ctx, '100 Ω', 1276, 322, { size: 10.5, family: 'mono', weight: 600, color: '#e9f1fc' });
  X.nodeDot(ctx, 1250, 224, { r: 4.5 });
  // akış
  flow(ctx, [[976, 224], [1330, 224]], t, { count: 5, speed: 85, color: X.COL.i, size: 3.2 });
  flow(ctx, [[1250, 364], [1250, 430], [976, 430]], t, { count: 3, speed: 85, color: X.COL.i, size: 3.2 });
  const rip = 0.5 + 0.5 * Math.sin(t * 6);
  glowDot(ctx, 1130, 224, 4.5, b, 12, 0.35 + 0.6 * rip);
  text(ctx, 'Vout = 15,22 V', 1340, 320, { size: 12.5, family: 'mono', weight: 600, color: b });
  text(ctx, '100 Hz', 1340, 344, { size: 11, family: 'mono', color: X.COL.dim });
  // dalga şeritleri
  const wx = 748, ww = 700;
  roundRect(ctx, 740, 468, 748, 114, 14); ctx.fillStyle = 'rgba(5,11,20,0.86)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.09)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.rect(746, 474, 736, 102); ctx.clip();
  D.line(ctx, 746, 525, 1482, 525, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  D.plot(ctx, (u) => Math.sin(TAU * 5 * u - t * 3.2), { x: 752, y: 525, w: 724, amp: 32, color: b, lw: 2.2, samples: 280, glow: 6 });
  ctx.restore();
  text(ctx, 'sekonder AC — 50 Hz', 756, 490, { size: 10.5, family: 'mono', weight: 600, color: b });
  roundRect(ctx, 740, 594, 748, 136, 14); ctx.fillStyle = 'rgba(5,11,20,0.86)'; ctx.fill(); ctx.strokeStyle = withAlpha(X.COL.i, 0.22); ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.rect(746, 600, 736, 124); ctx.clip();
  // ideal doğrultulmuş (soluk) + kapasitörlü
  D.line(ctx, 746, 682, 1482, 682, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  D.plot(ctx, (u) => Math.abs(Math.sin(TAU * 5 * u - t * 3.2)) * 0.86, { x: 752, y: 682, w: 724, amp: -92, color: withAlpha(a, 0.32), lw: 1.6, dash: [5, 5], samples: 280 });
  D.plot(ctx, (u) => {
    const loc = mod(u * 10 + t * 0.22, 1);
    return 0.94 - 0.11 * (loc < 0.17 ? 0 : (loc - 0.17) / 0.83);
  }, { x: 752, y: 682, w: 724, amp: -92, color: X.COL.i, lw: 2.6, samples: 600, glow: 8 });
  ctx.restore();
  text(ctx, 'kapasitörlü çıkış — 100 Hz dalgalanma (abartılı ölçek)', 756, 616, { size: 10.5, family: 'mono', weight: 600, color: X.COL.i });
}

// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Lineer Regülatör: 7805 ve Isı', '9 V → 5 V @ 0,5 A: 2 W ısı, verim %55,6; soğutucu yoksa birleşim 125 °C’ye çıkar.');

  // Sol: 7805 devresi
  panel(ctx, 80, 186, 720, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, '7805 UYGULAMASI', b);
  const railY = 320, gndY = 540;
  // giriş
  circle(ctx, 140, railY, 28, { fill: 'rgba(9,15,27,0.95)', stroke: b, lw: 2.2 });
  text(ctx, '9 V', 140, 326, { size: 12, family: 'mono', weight: 700, color: b, align: 'center', baseline: 'middle' });
  text(ctx, 'Vin', 140, railY - 44, { size: 12, family: 'mono', weight: 600, color: b, align: 'center' });
  wf(ctx, [[168, railY], [308, railY]], { color: X.COL.wire, lw: 2.8 });
  // giriş kondansatörü
  wf(ctx, [[236, railY], [236, 384]], { color: X.COL.wire, lw: 2.4 });
  X.capacitor(ctx, 236, 412, 56, { orient: 'v', color: '#dbe7fb', label: '', value: '' });
  wf(ctx, [[236, 440], [236, gndY]], { color: X.COL.wire, lw: 2.4 });
  text(ctx, '0,33 µF', 262, 410, { size: 10.5, family: 'mono', weight: 600, color: '#e9f1fc' });
  // 7805 gövdesi
  const heat = 0.55 + 0.35 * Math.sin(t * 2.4);
  roundRect(ctx, 310, railY - 92, 220, 184, 18); ctx.fillStyle = D.mix('#111b30', '#ff6b4a', 0.16 + 0.14 * heat); ctx.fill();
  ctx.strokeStyle = withAlpha(a, 0.55 + 0.25 * heat); ctx.lineWidth = 2; ctx.stroke();
  text(ctx, '7805', 420, railY - 6, { size: 30, family: 'display', weight: 600, color: '#f7f9fd', align: 'center' });
  text(ctx, 'LINEER REGÜLATÖR', 420, railY + 22, { size: 10.5, family: 'mono', weight: 600, color: a, align: 'center', ls: 1 });
  // bacaklar
  wf(ctx, [[310, railY], [308, railY]], { color: X.COL.wire, lw: 0 });
  text(ctx, 'IN', 328, railY - 118, { size: 10, family: 'mono', color: X.COL.dim });
  text(ctx, 'OUT', 486, railY - 118, { size: 10, family: 'mono', color: X.COL.dim });
  text(ctx, 'GND', 420, railY + 116, { size: 10, family: 'mono', color: X.COL.dim, align: 'center' });
  wf(ctx, [[420, railY + 92], [420, gndY]], { color: X.COL.wire, lw: 2.6 });
  // çıkış
  wf(ctx, [[530, railY], [650, railY]], { color: X.COL.wire, lw: 2.8 });
  X.nodeDot(ctx, 590, railY, { r: 5 });
  wf(ctx, [[590, railY], [590, 384]], { color: X.COL.wire, lw: 2.4 });
  X.capacitor(ctx, 590, 412, 56, { orient: 'v', color: '#dbe7fb', label: '', value: '' });
  wf(ctx, [[590, 440], [590, gndY]], { color: X.COL.wire, lw: 2.4 });
  text(ctx, '0,1 µF', 616, 408, { size: 10.5, family: 'mono', weight: 600, color: '#e9f1fc' });
  wf(ctx, [[650, railY], [690, railY]], { color: X.COL.wire, lw: 2.8 });
  // yük
  wf(ctx, [[670, railY], [670, 384]], { color: X.COL.wire, lw: 2.4 });
  X.resistor(ctx, 670, 418, 68, { orient: 'v', color: '#dbe7fb', active: 0.45 });
  wf(ctx, [[670, 452], [670, gndY]], { color: X.COL.wire, lw: 2.4 });
  text(ctx, '0,5 A', 694, 420, { size: 11, family: 'mono', weight: 600, color: X.COL.i });
  wf(ctx, [[180, gndY], [700, gndY]], { color: X.COL.wire, lw: 2.6 });
  X.ground(ctx, 430, gndY + 6, { s: 0.8 });
  // akış (girişten çıkışa doğru)
  flow(ctx, [[168, railY], [310, railY]], t, { count: 5, speed: 100, color: X.COL.i, size: 3.6 });
  flow(ctx, [[530, railY], [650, railY]], t, { count: 4, speed: 80, color: X.COL.i, size: 3.6 });
  // ısı dalgaları
  for (let i = 0; i < 7; i++) {
    const ph = mod(t * 0.5 + i / 7, 1);
    const hx = 336 + (i % 4) * 56, hy = railY - 98 - ph * 46;
    glowDot(ctx, hx, hy, 2.6 + (i % 2) * 0.7, i % 2 ? '#ffd166' : '#ff7a52', 12, (1 - ph) * 0.75);
  }
  tag(ctx, 420, railY - 52, 'P = (9 − 5) V × 0,5 A = 2,00 W', { color: '#0a101c', bg: a, size: 10.5, weight: 700, padX: 7, padY: 4, r: 6, align: 'center' });
  // okumalar
  X.readoutBox(ctx, 106, 606, 210, 90, 'VERİM = Vout / Vin', '%55,6', { accent: b, big: true });
  X.readoutBox(ctx, 328, 606, 216, 90, 'ISI GÜCÜ', '2,00 W', { accent: a, big: true });
  X.readoutBox(ctx, 556, 606, 214, 90, 'θJA 50 °C/W → ΔT', '100 °C', { accent: X.COL.hot, big: true });
  text(ctx, 'Tj = 25 + 100 = 125 °C (soğutucusuz sınırda!)  ·  50 °C/W yerine 10 °C/W soğutucu → ΔT 20 °C', 106, 738, { size: 11, family: 'mono', color: X.COL.dim });

  // Sağ: termal ve verim
  panel(ctx, 824, 186, 696, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 824, 186, 'TERMAL BÜTÇE VE SOĞUTUCU', a);
  // termal zincir
  const chain = [['ORTAM', '25 °C'], ['θJA', '50 °C/W'], ['ΔT', '100 °C'], ['Tj', '125 °C']];
  chain.forEach(([l, v], i) => {
    const x = 858 + i * 160;
    const col = i === 3 ? X.COL.hot : i === 2 ? a : b;
    roundRect(ctx, x, 244, 140, 72, 14); ctx.fillStyle = withAlpha(col, 0.07 + (i === 3 ? 0.06 * heat : 0)); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.32); ctx.lineWidth = 1.4; ctx.stroke();
    text(ctx, l, x + 70, 270, { size: 10, family: 'mono', weight: 600, color: withAlpha(col, 0.85), align: 'center', ls: 1 });
    text(ctx, v, x + 70, 298, { size: 17, family: 'mono', weight: 600, color: '#f7f9fd', align: 'center' });
    if (i < 3) arrow(ctx, x + 144, 280, x + 158, 280, { color: withAlpha(a, 0.6), lw: 1.8, head: 7 });
  });
  // soğutucu karşılaştırma çubukları
  text(ctx, 'SOĞUTUCU TERMAL DİRENCİ', 858, 370, { size: 10.5, family: 'mono', weight: 600, color: X.COL.dim, ls: 1 });
  const cs = [['Soğutucusuz 50 °C/W', 50, 125, X.COL.hot], ['Küçük soğutucu 20 °C/W', 20, 65, a], ['İyi soğutucu 10 °C/W', 10, 45, X.COL.good]];
  cs.forEach(([l, th, tj, c], i) => {
    const yy = 396 + i * 74;
    text(ctx, l, 858, yy + 14, { size: 12, family: 'mono', weight: 600, color: 'rgba(232,241,253,0.86)' });
    text(ctx, `ΔT ${2 * th} °C → Tj ${tj} °C`, 1488, yy + 14, { size: 12, family: 'mono', weight: 600, color: c, align: 'right' });
    roundRect(ctx, 858, yy + 26, 630, 14, 7); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    const g = ctx.createLinearGradient(858, 0, 1488, 0); g.addColorStop(0, withAlpha(c, 0.5)); g.addColorStop(1, c);
    roundRect(ctx, 858, yy + 26, Math.max(16, 630 * (th / 50)), 14, 7); ctx.fillStyle = g; ctx.fill();
  });
  // verim karşılaştırma
  text(ctx, '5 V ÇIKIŞTA VERİM — VİN’E GÖRE', 858, 640, { size: 10.5, family: 'mono', weight: 600, color: X.COL.dim, ls: 1 });
  const eff = [['7 V giriş (min)', 5 / 7], ['9 V giriş', 5 / 9], ['12 V giriş', 5 / 12]];
  eff.forEach(([l, v], i) => {
    const x = 858 + i * 214;
    roundRect(ctx, x, 658, 196, 72, 12); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
    text(ctx, l, x + 14, 682, { size: 10.5, family: 'mono', color: X.COL.dim });
    text(ctx, `%${X.fmtTr(v * 100, 1)}`, x + 14, 712, { size: 22, family: 'display', weight: 600, color: i === 0 ? X.COL.good : i === 1 ? a : X.COL.hot });
  });
  text(ctx, 'Giriş gerilimi yükseldikçe aradaki fark ısıya dönüşür: lineer regülatör “akıllı direnç”tir.', 858, 748, { size: 11, weight: 500, color: 'rgba(212,226,244,0.6)' });
}

// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('LDO ve Verimlilik', 'Düşük düşüş: 5,2 V → 5 V @ 1 A verimi %96,2; 7805 7 V girişte %71,4’te kalır.');

  // Sol: LDO şeması + karşılaştırma
  panel(ctx, 80, 186, 720, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'LDO — DÜŞÜK DÜŞÜŞLÜ REGÜLATÖR', X.COL.i);
  // giriş → geçiş elemanı → çıkış
  const y = 330;
  circle(ctx, 140, y, 28, { fill: 'rgba(9,15,27,0.95)', stroke: b, lw: 2.2 });
  text(ctx, '5,2 V', 140, y + 6, { size: 12.5, family: 'mono', weight: 700, color: b, align: 'center', baseline: 'middle' });
  wf(ctx, [[168, y], [280, y]], { color: X.COL.wire, lw: 2.8 });
  // pass MOSFET bloğu
  const passGlow = 0.5 + 0.4 * Math.sin(t * 2.2);
  roundRect(ctx, 282, y - 44, 150, 88, 14); ctx.fillStyle = withAlpha(X.COL.i, 0.08 + 0.05 * passGlow); ctx.fill(); ctx.strokeStyle = withAlpha(X.COL.i, 0.45); ctx.lineWidth = 1.8; ctx.stroke();
  text(ctx, 'PASS', 357, y - 10, { size: 16, family: 'mono', weight: 700, color: X.COL.i, align: 'center' });
  text(ctx, 'MOSFET', 357, y + 14, { size: 11, family: 'mono', weight: 600, color: 'rgba(226,238,255,0.75)', align: 'center' });
  wf(ctx, [[432, y], [610, y]], { color: X.COL.wire, lw: 2.8 });
  X.nodeDot(ctx, 560, y, { r: 5 });
  wf(ctx, [[610, y], [690, y]], { color: X.COL.wire, lw: 2.8 });
  wf(ctx, [[590, y], [590, 400]], { color: X.COL.wire, lw: 2.4 });
  X.resistor(ctx, 590, 444, 78, { orient: 'v', color: '#dbe7fb', active: 0.45 });
  wf(ctx, [[590, 486], [590, 548]], { color: X.COL.wire, lw: 2.4 });
  wf(ctx, [[200, 548], [620, 548]], { color: X.COL.wire, lw: 2.4 });
  X.ground(ctx, 380, 554, { s: 0.8 });
  text(ctx, '1 A', 618, 440, { size: 12, family: 'mono', weight: 600, color: X.COL.i });
  wf(ctx, [[140, 358], [140, 420], [300, 420], [300, 392]], { color: withAlpha(b, 0.7), lw: 2, dash: [5, 5], alpha: 0 });
  // hata yükselteci (geri besleme) kutusu
  wf(ctx, [[560, y], [560, 220], [460, 220], [460, 286]], { color: withAlpha(a, 0.75), lw: 2, dash: [5, 5] });
  roundRect(ctx, 352, 262, 110, 44, 10); ctx.fillStyle = 'rgba(9,15,27,0.95)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.55); ctx.lineWidth = 1.5; ctx.stroke();
  text(ctx, 'HATA AMP', 407, 280, { size: 9.5, family: 'mono', weight: 600, color: a, align: 'center' });
  text(ctx, 'Vref 1,2 V', 407, 297, { size: 9.5, family: 'mono', color: X.COL.dim, align: 'center' });
  text(ctx, 'Vout = 5,0 V', 652, y - 18, { size: 12.5, family: 'mono', weight: 600, color: b });
  flow(ctx, [[168, y], [280, y]], t, { count: 5, speed: 110, color: X.COL.i, size: 3.6 });
  flow(ctx, [[432, y], [690, y]], t, { count: 6, speed: 110, color: X.COL.i, size: 3.6 });
  // düşüş etiketi
  tag(ctx, 357, y - 74, 'Vdrop = 0,2 V @ 1 A → Pkayıp = 0,20 W', { color: X.COL.i, bg: withAlpha(X.COL.i, 0.08), border: withAlpha(X.COL.i, 0.24), size: 10.8, weight: 600, align: 'center' });
  // karşılaştırma — verim barları
  const bars = [
    { l: 'LDO · 5,2 V giriş', e: 0.962, p: '0,20 W kayıp', c: X.COL.good },
    { l: '7805 · 7 V giriş', e: 5 / 7, p: '2,00 W kayıp', c: a },
    { l: '7805 · 12 V giriş', e: 5 / 12, p: '7,00 W kayıp', c: X.COL.hot },
  ];
  text(ctx, '5 V / 1 A ÇIKIŞTA VERİM', 106, 478, { size: 10.5, family: 'mono', weight: 600, color: X.COL.dim, ls: 1 });
  bars.forEach((br, i) => {
    const yy = 494 + i * 66;
    text(ctx, br.l, 108, yy + 16, { size: 12.5, family: 'mono', weight: 600, color: 'rgba(232,241,253,0.86)' });
    roundRect(ctx, 318, yy + 3, 280, 16, 8); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    const g = ctx.createLinearGradient(318, 0, 598, 0); g.addColorStop(0, withAlpha(br.c, 0.5)); g.addColorStop(1, br.c);
    roundRect(ctx, 318, yy + 3, Math.max(12, 280 * br.e), 16, 8); ctx.fillStyle = g; ctx.fill();
    text(ctx, `%${X.fmtTr(br.e * 100, 1)}`, 612, yy + 17, { size: 14, family: 'mono', weight: 600, color: br.c });
    text(ctx, br.p, 774, yy + 17, { size: 10.5, family: 'mono', color: X.COL.dim, align: 'right' });
  });
  text(ctx, 'η = Vout / Vin (lineer)  ·  düşüş ne kadar küçükse o kadar az ısı', 106, 738, { size: 11, family: 'mono', color: X.COL.dim });

  // Sağ: verim eğrisi + pil ömrü
  panel(ctx, 824, 186, 696, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 824, 186, 'VERİM — GİRİŞ GERİLİMİNİN FONKSİYONU', b);
  const gx = 890, gy = 264, gw = 580, gh = 226;
  X.graphFrame(ctx, gx, gy, gw, gh, {
    xLabel: 'Vin (V)', yLabel: 'verim (%)', gridX: 7, gridY: 4,
    xTicks: [5, 6, 7, 8, 9, 10, 11, 12].map((v) => ({ p: (v - 5) / 7, l: `${v}` })),
    yTicks: [0, 25, 50, 75, 100].map((v) => ({ p: v / 100, l: `${v}` })),
  });
  const px = (v) => gx + ((v - 5) / 7) * gw;
  const py = (e) => gy + gh - e * gh;
  // LDO eğrisi: 5.2V altında 0 (dropout), sonra 5/Vin
  X.plotXY(ctx, gx, gy, gw, gh, (v) => (v < 5.2 ? 0 : 5 / v), { xMin: 5, xMax: 12, yMin: 0, yMax: 1, color: X.COL.good, lw: 3.2, glow: 12 });
  X.plotXY(ctx, gx, gy, gw, gh, (v) => (v < 7 ? 0 : 5 / v), { xMin: 5, xMax: 12, yMin: 0, yMax: 1, color: a, lw: 2.4, dash: [6, 5] });
  // çalışma noktaları
  glowDot(ctx, px(5.2), py(5 / 5.2), 5.5, '#ffffff', 14, 1);
  tag(ctx, px(5.2) + 12, py(5 / 5.2) - 24, 'LDO: %96,2', { color: '#0a101c', bg: X.COL.good, size: 10.5, weight: 700, padX: 7, padY: 4, r: 6 });
  glowDot(ctx, px(7), py(5 / 7), 5, '#ffffff', 12, 1);
  tag(ctx, px(8.4), py(5 / 8.4) - 38, '7805: min giriş 7 V → %71,4', { color: a, bg: withAlpha(a, 0.1), border: withAlpha(a, 0.26), size: 10.2, weight: 600, align: 'center' });
  // canlı Vin
  const vin = 5.4 + 5.6 * (0.5 + 0.5 * Math.sin(t * 0.4));
  const vx = px(vin);
  D.line(ctx, vx, gy, vx, gy + gh, { color: 'rgba(255,255,255,0.24)', lw: 1.1 });
  glowDot(ctx, vx, py(5 / vin), 4.5, X.COL.good, 10, 0.9);
  text(ctx, `Vin ${X.fmtTr(vin, 1)} V → η ${X.fmtTr(500 / vin, 1)}%`, 1470, 238, { size: 11.5, family: 'mono', weight: 600, color: b, align: 'right' });
  // bilgi kartları
  X.readoutBox(ctx, 848, 520, 208, 88, 'LDO (5,2 V giriş)', '%96,2', { accent: X.COL.good, big: true });
  X.readoutBox(ctx, 1068, 520, 208, 88, '7805 (7 V giriş)', '%71,4', { accent: a, big: true });
  text(ctx, 'LDO’nun bedeli: geçiş elemanı direnci, uygun çıkış kondansatörü ve', 848, 640, { size: 12, weight: 500, color: 'rgba(212,226,244,0.66)' });
  text(ctx, 'düşük giriş-çıkış farkında hâlâ ısı. Pil 3,7 V’tan 3,3 V’a inince verim %89’dur.', 848, 664, { size: 12, weight: 500, color: 'rgba(212,226,244,0.66)' });
  text(ctx, 'Vdrop 0,2 V @ 1 A  ·  Ignd ≈ µA  ·  düşük gürültü: analog & RF besleme', 848, 706, { size: 11, family: 'mono', color: X.COL.dim });
  text(ctx, 'Yüksek farkta (ör. 12 V → 5 V) LDO yine %41,7 verimlidir: buck gerekir.', 848, 734, { size: 11.5, family: 'mono', weight: 600, color: a });
}

// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Buck, Boost ve Anahtarlamalı Güç', 'D = Vout/Vin = 5/12 = 0,417; L = 22 µH, 500 kHz → ΔIL = 0,265 A, ΔVout = 1,41 mV.');

  // Sol: buck devresi
  panel(ctx, 80, 186, 860, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'BUCK DÖNÜŞTÜRÜCÜ — 12 V → 5 V', b);
  const swState = mod(t * 0.8, 1) < 0.4167;
  const topY = 310, gndY = 530;
  text(ctx, '+12 V', 130, topY - 26, { size: 14, family: 'mono', weight: 600, color: b });
  X.nodeDot(ctx, 142, topY, { r: 5 });
  wf(ctx, [[142, topY], [236, topY]], { color: X.COL.wire, lw: 2.8 });
  // anahtar kutusu
  roundRect(ctx, 236, topY - 32, 132, 64, 12); ctx.fillStyle = swState ? withAlpha(X.COL.good, 0.18) : 'rgba(255,255,255,0.04)'; ctx.fill();
  ctx.strokeStyle = swState ? X.COL.good : 'rgba(255,255,255,0.25)'; ctx.lineWidth = 2; ctx.stroke();
  text(ctx, 'SW', 302, topY - 2, { size: 16, family: 'mono', weight: 700, color: swState ? X.COL.good : '#cfe0f7', align: 'center' });
  text(ctx, swState ? 'KAPALI' : 'AÇIK', 302, topY + 20, { size: 9.5, family: 'mono', weight: 600, color: swState ? X.COL.good : X.COL.dim, align: 'center' });
  wf(ctx, [[368, topY], [500, topY]], { color: X.COL.wire, lw: 2.8 });
  const swX = 478;
  X.nodeDot(ctx, swX, topY, { r: 5 });
  // serbest diyot (katodu üstte: flip true)
  wf(ctx, [[swX, topY], [swX, 348]], { color: X.COL.wire, lw: 2.6 });
  X.diode(ctx, swX, 404, 112, { orient: 'v', flip: true, color: '#dbe7fb', lit: swState ? 0 : 0.8 });
  wf(ctx, [[swX, 460], [swX, gndY]], { color: X.COL.wire, lw: 2.6 });
  text(ctx, 'D', swX - 26, 404, { size: 12, family: 'mono', weight: 600, color: '#e9f1fc', align: 'right' });
  tag(ctx, swX - 54, 444, 'serbest diyot', { color: X.COL.dim, bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', size: 9.8, weight: 500, align: 'right' });
  // bobin
  wf(ctx, [[500, topY], [556, topY]], { color: X.COL.wire, lw: 2.8 });
  const field = 0.4 + 0.4 * Math.abs(Math.sin(t * 2.4));
  X.inductor(ctx, 632, topY, 150, { color: '#dbe7fb', field });
  text(ctx, 'L = 22 µH', 632, topY - 44, { size: 12, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  wf(ctx, [[706, topY], [820, topY]], { color: X.COL.wire, lw: 2.8 });
  X.nodeDot(ctx, 772, topY, { r: 5 });
  // çıkış C ve yük
  wf(ctx, [[772, topY], [772, 350]], { color: X.COL.wire, lw: 2.6 });
  X.capacitor(ctx, 772, 390, 80, { orient: 'v', color: '#dbe7fb', charge: 0.5 + 0.3 * Math.sin(t * 3) });
  text(ctx, '47 µF', 802, 388, { size: 10.5, family: 'mono', weight: 600, color: '#e9f1fc' });
  wf(ctx, [[772, 430], [772, gndY]], { color: X.COL.wire, lw: 2.6 });
  wf(ctx, [[820, topY], [880, topY], [880, 370]], { color: X.COL.wire, lw: 2.6 });
  // yük direnci
  wf(ctx, [[820, topY], [820, 370]], { color: X.COL.wire, lw: 2.6 });
  X.resistor(ctx, 820, 410, 80, { orient: 'v', color: '#dbe7fb', active: 0.4 });
  wf(ctx, [[820, 450], [820, gndY]], { color: X.COL.wire, lw: 2.6 });
  text(ctx, 'yük 5 Ω · 1 A', 860, 412, { size: 11, family: 'mono', weight: 600, color: X.COL.i });
  wf(ctx, [[142, gndY], [880, gndY]], { color: X.COL.wire, lw: 2.8 });
  X.ground(ctx, 330, gndY + 6, { s: 0.8 });
  // Vout etiketi
  tag(ctx, 820, topY - 40, 'Vout = 5,0 V', { color: '#0a101c', bg: b, size: 11.5, weight: 700, padX: 8, padY: 4.5, r: 6, align: 'center' });
  // akışlar: switch kapalıyken kaynaktan yüke; açıkken diyottan bobin üzerinden
  if (swState) {
    flow(ctx, [[142, topY], [236, topY]], t, { count: 4, speed: 140, color: X.COL.good, size: 3.6 });
    flow(ctx, [[368, topY], [772, topY]], t, { count: 7, speed: 160, color: X.COL.i, size: 3.6 });
  } else {
    flow(ctx, [[swX, gndY], [swX, 460]], t, { count: 3, speed: 120, color: a, size: 3.4, reverse: true });
    flow(ctx, [[swX, 348], [swX, topY], [556, topY]], t, { count: 3, speed: 120, color: a, size: 3.4 });
    flow(ctx, [[556, topY], [772, topY]], t, { count: 6, speed: 110, color: X.COL.i, size: 3.4 });
  }
  // PWM mini
  roundRect(ctx, 104, 610, 240, 100, 12); ctx.fillStyle = 'rgba(5,11,20,0.88)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.09)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.rect(110, 616, 228, 88); ctx.clip();
  D.plot(ctx, (u) => (mod(u * 4 + t * 0.25, 1) < 0.4167 ? 1 : -1), { x: 112, y: 660, w: 224, amp: 26, color: b, lw: 2.2, samples: 260 });
  ctx.restore();
  text(ctx, 'PWM · D = 0,417', 116, 630, { size: 10.5, family: 'mono', weight: 600, color: b });
  // formüller
  text(ctx, 'D = Vout / Vin', 376, 642, { size: 18, family: 'mono', weight: 600, color: '#f7f9fd' });
  text(ctx, 'Boost: Vout = Vin / (1 − D)', 376, 674, { size: 15, family: 'mono', weight: 600, color: X.COL.i });
  text(ctx, 'η pratikte %90–95  ·  CCM varsayımı', 376, 700, { size: 11.5, family: 'mono', color: X.COL.dim });

  // Sağ: dalga şekilleri + okumalar
  panel(ctx, 964, 186, 556, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 964, 186, 'ANAHTARLAMA DALGALARI', a);
  // SW düğümü
  const gx = 1016, gw = 460;
  X.graphFrame(ctx, gx, 254, gw, 128, { gridX: 4, gridY: 2, xLabel: '', yLabel: 'V_SW (V)', yTicks: [{ p: 0.92, l: '12' }, { p: 0.08, l: '0' }] });
  X.plotXY(ctx, gx, 254, gw, 128, (u) => (mod(u * 3 + t * 0.18, 1) < 0.4167 ? 0.88 : 0.08), { xMin: 0, xMax: 1, yMin: 0, yMax: 1, color: b, lw: 2.8, glow: 8, step: 1 });
  // IL dalgası
  X.graphFrame(ctx, gx, 454, gw, 124, { gridX: 4, gridY: 2, xLabel: '', yLabel: 'I_L (A)', yTicks: [{ p: 0.85, l: '1,13' }, { p: 0.45, l: '1,00' }, { p: 0.08, l: '0,87' }] });
  X.plotXY(ctx, gx, 454, gw, 124, (u) => { const loc = mod(u * 3 + t * 0.18, 1); return (loc < 0.4167 ? 0.45 + 1.55 * loc : 0.45 + 1.55 * 0.4167 - (0.45 * (loc - 0.4167) / 0.5833)) * 0.62; }, { xMin: 0, xMax: 1, yMin: 0, yMax: 1, color: X.COL.i, lw: 2.8, glow: 8, samples: 400 });
  text(ctx, 'ΔIL = 0,265 A (tepeden tepeye)', gx + gw - 4, 436, { size: 10.5, family: 'mono', weight: 600, color: X.COL.i, align: 'right' });
  // okumalar
  X.readoutBox(ctx, 992, 606, 150, 78, 'D', '0,417', { accent: b });
  X.readoutBox(ctx, 1152, 606, 174, 78, 'ΔIL', '0,265 A', { accent: X.COL.i });
  X.readoutBox(ctx, 1336, 606, 158, 78, 'ΔVout', '1,41 mV', { accent: X.COL.good });
  text(ctx, 'ΔIL = (Vin − Vout)·D / (L·fsw)', 992, 712, { size: 11.5, family: 'mono', color: 'rgba(214,228,246,0.7)' });
  text(ctx, 'ΔVout = ΔIL / (8·fsw·C)', 992, 736, { size: 11.5, family: 'mono', color: 'rgba(214,228,246,0.7)' });
  text(ctx, 'fsw = 500 kHz', 1480, 736, { size: 11, family: 'mono', color: X.COL.dim, align: 'right' });
}

export function renderCh11(E) {
  const fns = [scene1, scene2, scene3, scene4];
  (fns[E.sceneIndex] || scene1)(E);
}
