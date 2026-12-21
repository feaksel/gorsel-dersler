// Bölüm 01 — Şemadan Netlist'e (4 sahne)
import * as D from '../engine/draw.js';
import * as P from '../engine/pcb.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// --- Şematik sembolleri ---
function symResistor(ctx, x, y, ref, val, col = '#5ad7e8', rot = 0, alpha = 1) {
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.rotate(rot);
  D.line(ctx, -46, 0, -20, 0, { color: '#9fb4cc', lw: 2 });
  D.line(ctx, 20, 0, 46, 0, { color: '#9fb4cc', lw: 2 });
  D.roundRect(ctx, -20, -9, 40, 18, 3); ctx.fillStyle = 'rgba(8,14,25,0.9)'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke();
  D.circle(ctx, -46, 0, 3, { fill: '#f6d36b' }); D.circle(ctx, 46, 0, 3, { fill: '#f6d36b' });
  ctx.restore();
  if (ref) { D.text(ctx, ref, x, y - 22, { size: 13, family: 'mono', weight: 700, color: col, align: 'center', alpha }); D.text(ctx, val, x, y + 30, { size: 11.5, family: 'mono', color: 'rgba(214,228,246,0.66)', align: 'center', alpha }); }
}
function symCap(ctx, x, y, ref, val, col = '#5ad7e8', alpha = 1) {
  ctx.save(); ctx.globalAlpha *= alpha;
  D.line(ctx, x, y - 46, x, y - 9, { color: '#9fb4cc', lw: 2 });
  D.line(ctx, x, y + 9, x, y + 46, { color: '#9fb4cc', lw: 2 });
  D.line(ctx, x - 18, y - 9, x + 18, y - 9, { color: col, lw: 3 });
  D.line(ctx, x - 18, y + 9, x + 18, y + 9, { color: col, lw: 3 });
  D.circle(ctx, x, y - 46, 3, { fill: '#f6d36b' }); D.circle(ctx, x, y + 46, 3, { fill: '#f6d36b' });
  ctx.restore();
  if (ref) { D.text(ctx, ref, x + 28, y - 4, { size: 13, family: 'mono', weight: 700, color: col, alpha }); D.text(ctx, val, x + 28, y + 14, { size: 11.5, family: 'mono', color: 'rgba(214,228,246,0.66)', alpha }); }
}
function symIC(ctx, x, y, w, h, ref, pinsL, pinsR, col = '#a3e635', alpha = 1) {
  ctx.save(); ctx.globalAlpha *= alpha;
  D.roundRect(ctx, x - w / 2, y - h / 2, w, h, 8); ctx.fillStyle = 'rgba(8,14,25,0.94)'; ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.stroke();
  const left = pinsL, right = pinsR;
  left.forEach((p, i) => {
    const py = y - h / 2 + 22 + i * ((h - 44) / Math.max(1, left.length - 1));
    D.line(ctx, x - w / 2 - 28, py, x - w / 2, py, { color: '#9fb4cc', lw: 2 });
    D.circle(ctx, x - w / 2 - 28, py, 3.2, { fill: '#f6d36b' });
    D.text(ctx, p, x - w / 2 - 36, py + 4, { size: 10.5, family: 'mono', color: 'rgba(214,228,246,0.7)', align: 'right' });
  });
  right.forEach((p, i) => {
    const py = y - h / 2 + 22 + i * ((h - 44) / Math.max(1, right.length - 1));
    D.line(ctx, x + w / 2, py, x + w / 2 + 28, py, { color: '#9fb4cc', lw: 2 });
    D.circle(ctx, x + w / 2 + 28, py, 3.2, { fill: '#f6d36b' });
    D.text(ctx, p, x + w / 2 + 36, py + 4, { size: 10.5, family: 'mono', color: 'rgba(214,228,246,0.7)' });
  });
  ctx.restore();
  if (ref) { D.text(ctx, ref, x, y - h / 2 - 12, { size: 15, family: 'mono', weight: 700, color: col, align: 'center', alpha }); }
}
function symGround(ctx, x, y, col = '#9fb4cc', alpha = 1) {
  ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = col; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 16); ctx.stroke();
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(x - 14 + i * 4, y + 16 + i * 6); ctx.lineTo(x + 14 - i * 4, y + 16 + i * 6); ctx.stroke(); }
  ctx.restore();
}

// ===========================================================================
// SAHNE 1 — Sembol, Pin ve Referans
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Sembol, Pin ve Referans', 'Şema gerçek devrenin değil, bağlantıların haritasıdır: semboller, pinler ve benzersiz referans kodları.');
  const c = clock;

  // Şema tuvali
  D.panel(ctx, 60, 200, 1000, 480, { fill: 'rgba(7,13,24,0.82)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  P.miniGrid(ctx, 84, 224, 952, 436, { step: 24, color: 'rgba(210,230,255,0.06)' });
  // çizilen bağlantılar
  const wires = [
    [[150, 310], [280, 310]],
    [[372, 310], [540, 310]],
    [[860, 310], [930, 310]],
    [[150, 500], [280, 500]],
    [[372, 500], [470, 500], [470, 560], [930, 560]],
    [[150, 390], [220, 390], [220, 310]],
    [[150, 440], [220, 440], [220, 500]],
  ];
  wires.forEach((pts, i) => {
    const ap = ep(u, 0.1 + i * 0.05, 0.34 + i * 0.05);
    P.strokePolyline(ctx, pts, { color: '#9fb4cc', lw: 2, progress: ap });
    if (ap >= 0.99) D.circle(ctx, pts[pts.length - 1][0], pts[pts.length - 1][1], 4, { fill: '#9fb4cc' });
  });
  // R1 (üstte) ve R2 (altta): dikey yerleşim için rot'lu
  symResistor(ctx, 92, 310, 'R1', '10 kΩ', b, Math.PI / 2, ep(u, 0.04, 0.2));
  symResistor(ctx, 92, 500, 'R2', '4,7 kΩ', b, Math.PI / 2, ep(u, 0.08, 0.24));
  // C4 + U2 + C5
  symResistor(ctx, 326, 310, '', '', a, 0, ep(u, 0.16, 0.3));
  D.text(ctx, 'R3', 326, 288, { size: 13, family: 'mono', weight: 700, color: a, align: 'center', alpha: ep(u, 0.16, 0.3) });
  D.text(ctx, '100 Ω', 326, 340, { size: 11.5, family: 'mono', color: 'rgba(214,228,246,0.66)', align: 'center', alpha: ep(u, 0.16, 0.3) });
  symIC(ctx, 694, 435, 190, 190, 'U2', ['VIN', 'EN', 'GND'], ['VOUT', 'FB', 'PG'], a, ep(u, 0.2, 0.4));
  symCap(ctx, 960, 500, 'C4', '10 µF', b, ep(u, 0.28, 0.44));
  // C4 üst bağlantı
  P.strokePolyline(ctx, [[930, 310], [960, 310], [960, 454]], { color: '#9fb4cc', lw: 2, progress: ep(u, 0.28, 0.44) });
  symGround(ctx, 470, 560, '#9fb4cc', ep(u, 0.3, 0.45));

  // Sinyal akış noktaları
  P.flowAlong(ctx, [[150, 310], [280, 310]], c, { count: 2, speed: 0.3, color: a, size: 3.4, alpha: 0.9 });
  P.flowAlong(ctx, [[560, 310], [900, 310]], c, { count: 3, speed: 0.24, color: a, size: 3.4, alpha: 0.9 });

  // Vurgu etiketleri
  const callouts = [
    { x: 92, y: 236, txt: 'REFERANS: R1', col: b, dl: 0.3 },
    { x: 326, y: 358, txt: 'DEĞER: 100 Ω', col: a, dl: 0.34 },
    { x: 794, y: 262, txt: 'PİN ADI + NUMARASI', col: a, dl: 0.42 },
  ];
  callouts.forEach((k, i) => {
    const ap = ep(u, k.dl, k.dl + 0.14);
    D.tag(ctx, k.x, k.y, k.txt, { color: '#07120a', bg: k.col, size: 10.5, weight: 700, align: 'center', padX: 9, padY: 4.5, r: 6, ls: 0.5, alpha: ap });
  });
  D.tag(ctx, 930, 260, 'VOUT = 3V3', { color: a, bg: withAlpha(a, 0.12), border: withAlpha(a, 0.4), size: 11, align: 'center', padX: 9, padY: 5, alpha: ep(u, 0.36, 0.5) });

  // Sağ: sembol anatomisi kartı
  D.panel(ctx, 1090, 200, 446, 480, { fill: 'rgba(8,14,25,0.82)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'SEMBOLÜN ANATOMİSİ', 1114, 234, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.4 });
  // büyük direnç sembolü
  const sy = 330;
  D.line(ctx, 1170, sy, 1250, sy, { color: '#9fb4cc', lw: 3 });
  D.line(ctx, 1410, sy, 1490, sy, { color: '#9fb4cc', lw: 3 });
  D.roundRect(ctx, 1250, sy - 26, 160, 52, 8); ctx.fillStyle = 'rgba(8,14,25,0.92)'; ctx.fill(); ctx.strokeStyle = b; ctx.lineWidth = 3; ctx.stroke();
  D.circle(ctx, 1170, sy, 5, { fill: '#f6d36b' }); D.circle(ctx, 1490, sy, 5, { fill: '#f6d36b' });
  D.text(ctx, '1', 1180, sy - 14, { size: 11, family: 'mono', color: '#f6d36b' });
  D.text(ctx, '2', 1482, sy - 14, { size: 11, family: 'mono', color: '#f6d36b' });
  D.text(ctx, 'R1', 1330, sy - 44, { size: 18, family: 'mono', weight: 700, color: b, align: 'center' });
  D.text(ctx, '10 kΩ', 1330, sy + 50, { size: 15, family: 'mono', weight: 600, color: 'rgba(230,240,252,0.85)', align: 'center' });
  // açıklama satırları
  const rows = [
    ['Sembol', 'Direncin işlevsel gösterimi (IEC dikdörtgeni)'],
    ['Referans', 'R1 — tüm dosyalarda aynı bileşeni tanır'],
    ['Değer', '10 kΩ — tasarım parametresi'],
    ['Pin', '1 ve 2 — iki uçlu, polaritesiz'],
  ];
  rows.forEach(([k, v], i) => {
    const y = 430 + i * 56;
    D.roundRect(ctx, 1114, y - 18, 4, 36, 2); ctx.fillStyle = i === 1 ? b : withAlpha(a, 0.6); ctx.fill();
    D.text(ctx, k, 1130, y - 2, { size: 12.5, family: 'mono', weight: 700, color: i === 1 ? b : '#f4f8fd' });
    D.text(ctx, v, 1130, y + 17, { size: 11.8, family: 'body', color: 'rgba(212,226,246,0.66)', maxWidth: 388 });
  });

  // Alt şerit
  D.panel(ctx, 60, 700, 1476, 44, { fill: 'rgba(8,14,25,0.7)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
  D.text(ctx, 'KURAL', 84, 728, { size: 11.5, family: 'mono', weight: 700, color: a, ls: 1.2 });
  D.text(ctx, 'Sembol işlevi anlatır, kılıfı değil. Aynı direnç 0402 de olabilir TO-220 de; kılıf kararı PCB yerleşiminde verilir.', 152, 728, { size: 13, family: 'body', color: 'rgba(222,234,248,0.78)' });
}

// ===========================================================================
// SAHNE 2 — Net: Aynı Elektriksel Nokta
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Net: Aynı Elektriksel Nokta', 'Aynı net etiketini taşıyan tüm pinler aynı elektriksel düğümdür; PCB’de tek bakır ağ olurlar.');
  const c = clock;

  // Sol: şema
  D.panel(ctx, 60, 200, 880, 490, { fill: 'rgba(7,13,24,0.82)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  P.miniGrid(ctx, 84, 224, 832, 446, { step: 24, color: 'rgba(210,230,255,0.055)' });

  // Üç net: I2C_SDA (vurgulanan), I2C_SCL, 3V3, GND
  const nets = {
    SDA: { col: a, pts: [[250, 330], [430, 330], [430, 420], [560, 420], [560, 520], [720, 520]] },
    SCL: { col: '#9fb4cc', pts: [[250, 310], [470, 310], [470, 500], [720, 500]] },
    PWR: { col: '#f6d36b', pts: [[180, 260], [560, 260], [560, 300], [720, 300]] },
    GND: { col: '#94a3b8', pts: [[560, 560], [560, 600], [760, 600]] },
  };
  Object.entries(nets).forEach(([name, n], i) => {
    const hi = name === 'SDA';
    P.strokePolyline(ctx, n.pts, { color: withAlpha(n.col, hi ? 0.4 : 0.35), lw: hi ? 13 : 8, progress: ep(u, 0.02 + i * 0.06, 0.2 + i * 0.06) });
    P.strokePolyline(ctx, n.pts, { color: n.col, lw: hi ? 3.6 : 2, glow: hi ? 10 : 0, progress: ep(u, 0.02 + i * 0.06, 0.2 + i * 0.06) });
  });
  P.flowAlong(ctx, nets.SDA.pts, c, { count: 4, speed: 0.26, color: '#f7ffe0', size: 4, tail: 3 });

  // Bileşenler: U1 sensör, U2 MCU, R1/R2 pull-up (3V3'e)
  symIC(ctx, 180, 360, 140, 150, 'U1', ['GND', 'SDA', 'SCL', 'VCC'], [], b, ep(u, 0.04, 0.2));
  symCap(ctx, 700, 400, '', '', b, 0.2);
  // U2 sağda: pinleri solda
  ctx.save();
  D.roundRect(ctx, 720, 260, 180, 340, 10); ctx.fillStyle = 'rgba(8,14,25,0.94)'; ctx.fill(); ctx.strokeStyle = a; ctx.lineWidth = 2.2; ctx.stroke();
  [['3V3', 300, '#f6d36b'], ['GPIO5 · SDA', 420, a], ['GPIO4 · SCL', 500, '#9fb4cc'], ['GND', 560, '#94a3b8']].forEach(([nm, py, col], i) => {
    D.line(ctx, 692, py, 720, py, { color: '#9fb4cc', lw: 2 });
    D.circle(ctx, 692, py, 3.6, { fill: col });
    D.text(ctx, nm, 734, py + 4, { size: 11, family: 'mono', weight: 600, color: withAlpha(col, 0.9) });
  });
  D.text(ctx, 'U2', 810, 246, { size: 15, family: 'mono', weight: 700, color: a, align: 'center' });
  D.text(ctx, 'MCU', 810, 452, { size: 25, family: 'display', weight: 600, color: 'rgba(240,246,255,0.88)', align: 'center' });
  ctx.restore();

  // Pull-up dirençleri
  symResistor(ctx, 360, 262, '', '', '#f6d36b', Math.PI / 2, 0.85);
  symResistor(ctx, 520, 262, '', '', '#f6d36b', Math.PI / 2, 0.85);
  D.text(ctx, 'R1 4,7k', 388, 262, { size: 10.5, family: 'mono', color: '#f6d36b' });
  D.text(ctx, 'R2 4,7k', 548, 262, { size: 10.5, family: 'mono', color: '#f6d36b' });
  // net etiketleri
  const netTag = (x, y, label, col, al = 1) => D.tag(ctx, x, y, label, { color: '#07120a', bg: col, size: 11, weight: 700, padX: 8, padY: 4.5, r: 6, ls: 0.5, alpha: al });
  netTag(430, 420, 'I2C_SDA', a, ep(u, 0.3, 0.42));
  netTag(470, 310, 'I2C_SCL', '#cbd5e1', ep(u, 0.34, 0.46));
  netTag(360, 236, '3V3', '#f6d36b', ep(u, 0.38, 0.5));
  D.text(ctx, 'GND', 760, 614, { size: 11, family: 'mono', weight: 600, color: '#94a3b8', align: 'center' });

  // Vurgulu netin pin halkaları
  [[250, 330], [430, 330], [560, 520], [692, 420], [430, 420]].forEach(([x, y], i) => {
    const pulse = 0.55 + 0.45 * Math.sin(c * 2.4 + i * 0.8);
    D.circle(ctx, x, y, 9 + 3 * pulse, { stroke: withAlpha(a, 0.4 + 0.3 * pulse), lw: 1.8 });
  });

  // Sağ: netlist tablosu
  D.panel(ctx, 970, 200, 566, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'NETLIST — ŞEMADAN ÜRETİLEN BAĞLANTI LİSTESİ', 994, 236, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.2 });
  D.text(ctx, 'net', 994, 276, { size: 10.5, family: 'mono', color: 'rgba(206,224,244,0.5)', ls: 1 });
  D.text(ctx, 'bağlı pinler', 1120, 276, { size: 10.5, family: 'mono', color: 'rgba(206,224,244,0.5)', ls: 1 });
  D.line(ctx, 994, 286, 1512, 286, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  const rows = [
    ['I2C_SDA', 'U1.2 · U2.GPIO5 · R1.2', a, true],
    ['I2C_SCL', 'U1.3 · U2.GPIO4 · R2.2', '#cbd5e1', false],
    ['3V3', 'U1.4 · U2.3V3 · R1.1 · R2.1 · C4.1', '#f6d36b', false],
    ['GND', 'U1.1 · U2.GND · C4.2', '#94a3b8', false],
  ];
  rows.forEach(([net, pins, col, hi], i) => {
    const y = 322 + i * 62;
    const ap = ep(u, 0.1 + i * 0.08, 0.28 + i * 0.08);
    D.panel(ctx, 994, y - 26, 518, 48, { fill: hi ? withAlpha(col, 0.12) : 'rgba(255,255,255,0.03)', stroke: hi ? withAlpha(col, 0.42) : 'rgba(255,255,255,0.06)', r: 10, alpha: ap });
    D.text(ctx, net, 1010, y + 4, { size: 12.5, family: 'mono', weight: 700, color: col, alpha: ap });
    D.text(ctx, pins, 1134, y + 4, { size: 12, family: 'mono', weight: 500, color: 'rgba(230,240,252,0.86)', alpha: ap, maxWidth: 365 });
  });
  // Bilgi kutusu
  D.panel(ctx, 994, 584, 518, 82, { fill: 'rgba(163,230,53,0.07)', stroke: 'rgba(163,230,53,0.28)', r: 12 });
  D.text(ctx, 'NEDEN ÖNEMLİ?', 1012, 610, { size: 10.5, family: 'mono', weight: 700, color: a, ls: 1.1 });
  D.paragraph(ctx, 'Aynı net adı, şemada çizgi olmasa bile pinleri birleştirir. Yanlış etiket = yanlış kart; bu yüzden netler anlamlı ve tutarlı adlandırılır.', 1012, 632, 482, { size: 12.2, color: 'rgba(220,232,247,0.78)', lh: 1.5, maxLines: 2 });

  // Alt: şema → netlist → PCB akışı
  P.flowArrow(ctx, 180, 726, 420, 726, c, { color: a, alpha: 0.7, lw: 2.2, count: 2 });
  D.tag(ctx, 120, 726, 'ŞEMA', { color: '#07120a', bg: a, size: 11, weight: 700, padX: 12, padY: 5, upper: true });
  D.tag(ctx, 450, 726, 'NETLIST', { color: '#07120a', bg: b, size: 11, weight: 700, padX: 12, padY: 5, upper: true });
  P.flowArrow(ctx, 600, 726, 900, 726, c, { color: b, alpha: 0.7, lw: 2.2, count: 2 });
  D.tag(ctx, 930, 726, 'PCB BAKIR AĞI', { color: '#07120a', bg: '#f6d36b', size: 11, weight: 700, padX: 12, padY: 5, upper: true });
}

// ===========================================================================
// SAHNE 3 — Hiyerarşi ve Sayfa Mimarisi
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Hiyerarşi ve Sayfa Mimarisi', 'Kök şema blokları birbirine bağlar; her blok kendi sayfasında okunur, tek yerde düzeltilir ve yeniden kullanılır.');
  const c = clock;

  // Kök şema (üstte)
  D.panel(ctx, 60, 200, 1480, 168, { fill: 'rgba(7,13,24,0.82)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 230, 'KÖK ŞEMA — TOP SHEET', { color: '#07120a', bg: a, size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.7 });
  // bloklar arası sinyaller (blokların arkasında, boşluklarda görünür)
  const links = [
    { pts: [[336, 296], [426, 296]], col: '#fb7185', label: '5V' },
    { pts: [[336, 326], [426, 326]], col: '#fbbf24', label: '3V3' },
    { pts: [[666, 302], [756, 302]], col: b, label: 'D+/D−' },
    { pts: [[1026, 302], [1116, 302]], col: '#f6d36b', label: 'I2C' },
  ];
  links.forEach((lk, i) => {
    const ap = ep(u, 0.28 + i * 0.05, 0.46 + i * 0.05);
    P.strokePolyline(ctx, lk.pts, { color: withAlpha(lk.col, 0.9), lw: 2.6, progress: ap });
    P.flowAlong(ctx, lk.pts, c, { count: 2, speed: 0.25, color: '#ffffff', size: 3, alpha: ap * 0.9 });
    const mid = [(lk.pts[0][0] + lk.pts[1][0]) / 2, lk.pts[0][1]];
    D.text(ctx, lk.label, mid[0], mid[1] - 10, { size: 10.5, family: 'mono', weight: 700, color: lk.col, align: 'center', alpha: ap });
  });
  const blocks = [
    { x: 110, w: 230, title: 'GÜÇ', file: 'power.kicad_sch', col: '#fb7185', pins: ['12V_IN', '5V', '3V3'] },
    { x: 420, w: 250, title: 'USB-C ARAYÜZ', file: 'usb.kicad_sch', col: b, pins: ['VBUS', 'D+', 'D−'] },
    { x: 750, w: 280, title: 'MİKRODENETLEYİCİ', file: 'mcu.kicad_sch', col: a, pins: ['3V3', 'USB', 'I2C'] },
    { x: 1110, w: 230, title: 'SENSÖR', file: 'sensor.kicad_sch', col: '#f6d36b', pins: ['3V3', 'I2C', 'INT'] },
  ];
  blocks.forEach((bk, i) => {
    const ap = ep(u, 0.04 + i * 0.06, 0.2 + i * 0.06);
    D.panel(ctx, bk.x, 254, bk.w, 96, { fill: D.mix('#08101c', bk.col, 0.09), stroke: withAlpha(bk.col, 0.5), r: 12, alpha: 0.3 + 0.7 * ap });
    D.text(ctx, bk.title, bk.x + 16, 282, { size: 15.5, family: 'display', weight: 600, color: '#f5f9fe', alpha: 0.3 + 0.7 * ap });
    D.text(ctx, bk.file, bk.x + 16, 302, { size: 10.5, family: 'mono', color: withAlpha(bk.col, 0.85), alpha: 0.3 + 0.7 * ap });
    bk.pins.forEach((p, k) => {
      D.text(ctx, p, bk.x + 16 + k * 72, 334, { size: 9.8, family: 'mono', color: 'rgba(214,228,246,0.6)', alpha: 0.3 + 0.7 * ap });
      D.circle(ctx, bk.x + 16 + k * 72 - 3, 343, 2.2, { fill: bk.col, alpha: 0.3 + 0.7 * ap });
    });
  });

  // Alt: sayfa kartları (4 sayfa)
  const sheets = [
    { x: 60, title: 'GÜÇ SAYFASI', col: '#fb7185', rows: ['LDO 3V3', 'Buck 5V', 'Filtre + TP'] },
    { x: 440, title: 'USB-C SAYFASI', col: b, rows: ['ESD TVS', 'CC pull-down', '90 Ω çift'] },
    { x: 820, title: 'MCU SAYFASI', col: a, rows: ['Decoupling', 'Kristal', 'SWD'] },
    { x: 1200, title: 'SENSÖR SAYFASI', col: '#f6d36b', rows: ['I2C pull-up', 'Adres seçimi', 'Kesme hattı'] },
  ];
  sheets.forEach((sh, i) => {
    const ap = ep(u, 0.22 + i * 0.07, 0.42 + i * 0.07);
    const y = 400;
    D.panel(ctx, sh.x, y, 340, 280, { fill: 'rgba(8,14,25,0.86)', stroke: withAlpha(sh.col, 0.36), r: 16, alpha: 0.35 + 0.65 * ap });
    D.roundRect(ctx, sh.x, y, 340, 8, 4); ctx.fillStyle = sh.col; ctx.fill();
    D.text(ctx, sh.title, sh.x + 20, y + 42, { size: 17, family: 'display', weight: 600, color: '#f5f9fe', alpha: 0.35 + 0.65 * ap });
    // mini şema çizgileri
    ctx.save();
    ctx.globalAlpha = ap * 0.9;
    D.line(ctx, sh.x + 20, y + 104, sh.x + 320, y + 104, { color: 'rgba(214,228,246,0.16)', lw: 1 });
    sh.rows.forEach((r, k) => {
      const ry = y + 128 + k * 44;
      D.circle(ctx, sh.x + 28, ry, 4, { fill: sh.col });
      D.text(ctx, r, sh.x + 44, ry + 4, { size: 12.5, family: 'mono', color: 'rgba(222,234,248,0.8)' });
      D.text(ctx, '→ hiyerarşik pin', sh.x + 320, ry + 4, { size: 10, family: 'mono', color: withAlpha(sh.col, 0.65), align: 'right' });
    });
    ctx.restore();
    // animasyonlu bağlantı noktası
    const [px, py] = [sh.x + 170, y - 10];
    D.line(ctx, px, 350, px, y - 4, { color: withAlpha(sh.col, 0.35), lw: 1.4, dash: [4, 5] });
    P.flowAlong(ctx, [[px, 350], [px, y]], c, { count: 1, speed: 0.35, color: sh.col, size: 3.6, offset: i * 0.2, sizeEnds: false });
  });
  D.text(ctx, 'Her blok ayrı sayfa → aynı güç filtresi başka projede yeniden kullanılabilir', 800, 708, { size: 12, family: 'mono', color: 'rgba(206,224,244,0.58)', align: 'center' });
}

// ===========================================================================
// SAHNE 4 — ERC, Netlist ve BOM
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('ERC, Netlist ve BOM', 'Şema PCB’ye devredilmeden önce elektriksel kural denetimi, netlist ve malzeme listesi üretilir.');
  const c = clock;

  // Sol: ERC denetleyici
  D.panel(ctx, 60, 200, 600, 490, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, 'ERC · ELEKTRİKSEL KURAL DENETİMİ', { color: '#07120a', bg: a, size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.7 });
  const checks = [
    { ok: false, t: 'Bağlanmamış giriş pini', d: 'U2.EN (Enable) boşta — EN için pull-up ekleyin', fix: true },
    { ok: false, t: 'Çakışan çıkışlar', d: 'U3.OUT ile U4.OUT aynı nette — ikisi de sürüyor', fix: true },
    { ok: false, t: 'Sürücüsüz güç girişi', d: 'PWR_FLAG yok: 5V netini regülatör çıkışı sürüyor', fix: true },
    { ok: true, t: 'Yinelenen referans yok', d: 'R1…R24, C1…C18, U1…U6 benzersiz', fix: false },
    { ok: true, t: 'Tek sürücülü saat hattı', d: 'Y1 → U1.XTAL_IN / XTAL_OUT', fix: false },
  ];
  checks.forEach((ck, i) => {
    const y = 280 + i * 74;
    const ap = ep(u, 0.05 + i * 0.07, 0.2 + i * 0.07);
    const settled = ck.fix ? t > 5 + i * 3.2 : true;
    const okNow = ck.ok || settled;
    const col = okNow ? '#4ade80' : '#fb7185';
    D.panel(ctx, 84, y, 552, 62, { fill: okNow ? 'rgba(74,222,128,0.07)' : 'rgba(251,113,133,0.08)', stroke: withAlpha(col, 0.34), r: 12, alpha: 0.3 + 0.7 * ap });
    D.circle(ctx, 112, y + 31, 13, { fill: withAlpha(col, 0.18), stroke: withAlpha(col, 0.7), lw: 1.6, alpha: 0.3 + 0.7 * ap });
    // onay / çarpı işareti
    ctx.save(); ctx.globalAlpha = 0.3 + 0.7 * ap; ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    ctx.beginPath();
    if (okNow) { ctx.moveTo(106, y + 31); ctx.lineTo(110, y + 36); ctx.lineTo(119, y + 26); } else { ctx.moveTo(106, y + 25); ctx.lineTo(118, y + 37); ctx.moveTo(118, y + 25); ctx.lineTo(106, y + 37); }
    ctx.stroke(); ctx.restore();
    D.text(ctx, ck.t, 136, y + 25, { size: 13.5, family: 'body', weight: 700, color: '#f5f9fe', alpha: 0.3 + 0.7 * ap });
    D.text(ctx, ck.d, 136, y + 45, { size: 11.4, family: 'body', color: 'rgba(214,228,246,0.66)', alpha: 0.3 + 0.7 * ap, maxWidth: 480 });
    if (ck.fix) {
      D.tag(ctx, 624, y + 31, okNow ? 'DÜZELTİLDİ' : 'UYARI', { color: okNow ? '#06140a' : '#1b070a', bg: col, size: 9.8, weight: 700, align: 'right', padX: 7, padY: 4, upper: true, ls: 0.5, alpha: 0.3 + 0.7 * ap });
    }
  });

  // Sağ üst: BOM tablosu
  D.panel(ctx, 700, 200, 836, 318, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.tag(ctx, 724, 232, 'BOM · MALZEME LİSTESİ', { color: '#06101a', bg: b, size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.7 });
  const cols = [724, 830, 950, 1160, 1330, 1500];
  ['Ref', 'Değer', 'Kılıf', 'Üretici P/N', 'Adet'].forEach((h, i) => {
    D.text(ctx, h, cols[i], 274, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(206,224,244,0.52)', ls: 0.8, align: i === 4 ? 'right' : 'left' });
  });
  D.line(ctx, 724, 284, 1512, 284, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  const bom = [
    ['R1, R2', '4,7 kΩ', '0402', 'RC0402FR-074K7L', '2'],
    ['C1, C2', '100 nF', '0402', 'GRM155R71C104KA88', '2'],
    ['C4', '10 µF', '0805', 'CL21A106KAYNNNE', '1'],
    ['U1', 'MCU 64 pin', 'LQFP-64', 'STM32F401RCT6', '1'],
    ['U2', 'LDO 3V3', 'SOT-23-5', 'AMS1117-3.3', '1'],
    ['Y1', '8 MHz', '3225', 'ABM3B-8.000MHZ', '1'],
    ['D1', 'TVS 5V', 'SOD-323', 'PESD5V0S1UL', '1'],
  ];
  bom.forEach((row, i) => {
    const y = 314 + i * 28;
    const ap = ep(u, 0.12 + i * 0.045, 0.28 + i * 0.045);
    ctx.save(); ctx.globalAlpha = 0.25 + 0.75 * ap;
    if (i % 2 === 0) { D.roundRect(ctx, 716, y - 17, 804, 26, 5); ctx.fillStyle = 'rgba(255,255,255,0.028)'; ctx.fill(); }
    row.forEach((cell, k) => {
      D.text(ctx, cell, cols[k], y, { size: 11.8, family: 'mono', weight: k === 0 ? 600 : 500, color: k === 0 ? '#f4f8fd' : 'rgba(218,232,248,0.78)', align: k === 4 ? 'right' : 'left' });
    });
    ctx.restore();
  });

  // Sağ alt: netlist çıktısı (akan kod)
  D.panel(ctx, 700, 534, 836, 156, { fill: 'rgba(6,11,20,0.88)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
  D.text(ctx, 'NETLIST ÇIKTISI', 724, 562, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const lines = [
    '(net (code 7) (name "I2C_SDA") (node U1 2) (node U2 42) (node R1 2))',
    '(net (code 8) (name "USB_D+") (node J1 A6) (node U2 31) (node D1 1))',
    '(net (code 9) (name "GND") (node U1 1) (node U2 64) (node C4 2))',
    '(net (code 10) (name "3V3") (node U2 2) (node R1 1) (node C1 1))',
  ];
  lines.forEach((ln, i) => {
    const y = 588 + i * 23;
    const ap = ep(u, 0.24 + i * 0.06, 0.4 + i * 0.06);
    D.text(ctx, ln, 724, y, { size: 11, family: 'mono', weight: 500, color: i === 0 ? a : 'rgba(216,232,248,0.72)', alpha: 0.25 + 0.75 * ap });
  });
  // alt bilgi çubuğu
  P.flowArrow(ctx, 110, 720, 360, 720, c, { color: a, lw: 2, count: 2 });
  D.tag(ctx, 380, 720, 'ERC TEMİZ', { color: '#06140a', bg: '#4ade80', size: 10.5, weight: 700, padX: 10, padY: 5, upper: true });
  P.flowArrow(ctx, 500, 720, 690, 720, c, { color: b, lw: 2, count: 2 });
  D.tag(ctx, 710, 720, 'NETLIST', { color: '#06101a', bg: b, size: 10.5, weight: 700, padX: 10, padY: 5, upper: true });
  P.flowArrow(ctx, 820, 720, 1010, 720, c, { color: '#f6d36b', lw: 2, count: 2 });
  D.tag(ctx, 1030, 720, 'BOM + PCB YERLEŞİMİ', { color: '#1a1204', bg: '#f6d36b', size: 10.5, weight: 700, padX: 10, padY: 5, upper: true });
}

export function renderCh01(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
