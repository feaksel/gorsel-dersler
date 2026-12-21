// Bölüm 07 — Geri Besleme ve Kararlılık (4 sahne)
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
  E.header('Negatif Geri Besleme: İlaç Gibi', 'Çıkışın bir kısmı girişten çıkarılır: Af = A / (1 + Aβ).');

  // Üst: blok diyagram
  panel(ctx, 80, 186, 1440, 350, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'KAPALI ÇEVRİM — İLERİ YOL VE GERİ BESLEME', a);
  const sy = 366;
  // giriş x
  text(ctx, 'x (giriş)', 120, sy - 28, { size: 13, family: 'mono', weight: 600, color: b });
  wf(ctx, [[120, sy], [280, sy]], { color: X.COL.wire, lw: 2.8 });
  flow(ctx, [[120, sy], [280, sy]], t, { count: 4, speed: 95, color: b, size: 3.8 });
  // toplama düğümü
  circle(ctx, 310, sy, 30, { fill: 'rgba(9,15,27,0.95)', stroke: X.COL.wire, lw: 2.4 });
  text(ctx, '+', 298, sy - 10, { size: 15, family: 'mono', weight: 700, color: b, align: 'center' });
  text(ctx, '−', 322, sy + 14, { size: 17, family: 'mono', weight: 700, color: a, align: 'center' });
  wf(ctx, [[340, sy], [500, sy]], { color: X.COL.wire, lw: 2.8 });
  flow(ctx, [[340, sy], [500, sy]], t, { count: 5, speed: 110, color: X.COL.i, size: 3.8 });
  text(ctx, 'hata e = x − βy', 420, sy - 22, { size: 12, family: 'mono', weight: 600, color: X.COL.i, align: 'center' });
  // A bloğu
  roundRect(ctx, 500, sy - 78, 380, 156, 20); ctx.fillStyle = withAlpha(a, 0.08); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.4); ctx.lineWidth = 2; ctx.stroke();
  text(ctx, 'A — İLERİ YÜKSELTEÇ', 690, sy - 34, { size: 12, family: 'mono', weight: 600, color: a, align: 'center', ls: 1.2 });
  text(ctx, 'A = 100.000', 690, sy + 6, { size: 28, family: 'display', weight: 600, color: '#f7f9fd', align: 'center' });
  text(ctx, '100 dB açık çevrim kazancı', 690, sy + 36, { size: 11.5, family: 'mono', color: X.COL.dim, align: 'center' });
  wf(ctx, [[880, sy], [1250, sy]], { color: X.COL.wire, lw: 2.8 });
  flow(ctx, [[880, sy], [1250, sy]], t, { count: 7, speed: 130, color: X.COL.i, size: 4.0 });
  glowDot(ctx, 1250, sy, 6, '#ffffff', 14, 1);
  text(ctx, 'y (çıkış)', 1274, sy - 24, { size: 13, family: 'mono', weight: 600, color: X.COL.i });
  // geri besleme yolu
  const fbY = 474;
  wf(ctx, [[1210, sy], [1210, fbY], [690, fbY]], { color: withAlpha(a, 0.85), lw: 2.8, dash: [7, 5] });
  roundRect(ctx, 580, fbY - 34, 220, 68, 16); ctx.fillStyle = 'rgba(9,15,27,0.96)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.5); ctx.lineWidth = 1.8; ctx.stroke();
  text(ctx, 'β = 0,01', 690, fbY + 6, { size: 21, family: 'display', weight: 600, color: a, align: 'center' });
  text(ctx, '(geri besleme ağı)', 690, fbY + 26, { size: 10, family: 'mono', color: X.COL.dim, align: 'center' });
  wf(ctx, [[580, fbY], [310, fbY], [310, sy + 30]], { color: withAlpha(a, 0.85), lw: 2.8, dash: [7, 5] });
  flow(ctx, [[1210, sy], [1210, fbY], [690, fbY], [310, fbY], [310, sy + 30]], t, { count: 8, speed: 140, color: a, size: 3.8, reverse: false });
  X.nodeDot(ctx, 1210, sy, { r: 5.5 });
  tag(ctx, 690, 532, 'geri besleme sinyali: β · y', { color: a, bg: withAlpha(a, 0.08), border: withAlpha(a, 0.24), size: 11, weight: 600, align: 'center' });
  tag(ctx, 1150, sy + 40, 'Döngü kazancı Aβ = 1000', { color: b, bg: withAlpha(b, 0.08), border: withAlpha(b, 0.24), size: 12, weight: 600, align: 'center' });

  // Alt sol: hesap
  panel(ctx, 80, 556, 706, 204, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  text(ctx, 'KAPALI ÇEVRİM KAZANCI', 106, 590, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  text(ctx, 'Af = A / (1 + A·β)', 106, 634, { size: 23, family: 'display', weight: 600, color: '#f7f9fd' });
  text(ctx, '= 100.000 / (1 + 100.000 × 0,01)', 106, 674, { size: 16, family: 'mono', weight: 600, color: 'rgba(226,238,255,0.85)' });
  text(ctx, '≈ 99,90  →  hedef 1/β = 100', 106, 712, { size: 19, family: 'mono', weight: 700, color: X.COL.good });
  text(ctx, 'kazanç hatası ≈ %0,1', 676, 712, { size: 12, family: 'mono', weight: 600, color: b, align: 'right' });

  // Alt sağ: faydalar
  panel(ctx, 804, 556, 716, 204, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 804, 556, 'DÖNGÜ KAZANCI 1 + Aβ = 1001 NE KAZANDIRIR?', b);
  const rows = [
    ['Kazanç kararlılığı', 0.98],
    ['Bant genişliği', 0.86],
    ['Bozulma & gürültü bastırma', 0.92],
    ['Doğrusallık', 0.9],
  ];
  rows.forEach(([l, f], i) => {
    const yy = 620 + i * 32;
    text(ctx, l, 832, yy + 10, { size: 12, family: 'mono', weight: 500, color: 'rgba(214,228,246,0.72)' });
    roundRect(ctx, 1170, yy, 280, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    const g = ctx.createLinearGradient(1170, 0, 1450, 0); g.addColorStop(0, withAlpha(b, 0.5)); g.addColorStop(1, b);
    roundRect(ctx, 1170, yy, 280 * f, 12, 6); ctx.fillStyle = g; ctx.fill();
    text(ctx, `÷ ${X.fmtInt(1001)}`, 1494, yy + 11, { size: 11, family: 'mono', weight: 600, color: b, align: 'right' });
  });
}

// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Bant Genişliği ve Empedanslar', 'Kazanç düşer, bant açar; seri geri besleme Zin’i büyütür, çıkış örnekleme Zout’u küçültür.');

  // Sol: Bode
  panel(ctx, 80, 186, 770, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'AÇIK ÇEVRİM vs KAPALI ÇEVRİM', b);
  const fcOL = 10, A0 = 100000, fcl = fcOL * 1001; // ≈ 10.01 kHz
  // açık çevrim: A(f) = A0 / sqrt(1 + (f/fcOL)^2) (tek kutup)
  const magOL = (f) => 20 * Math.log10((A0 / Math.sqrt(1 + Math.pow(f / fcOL, 2))) / 100);
  // kapalı çevrim: 100 / (1 + j f/fcl) → 40 dB - 3dB at 10kHz
  const magCL = (f) => 20 * Math.log10(100 / Math.sqrt(1 + Math.pow(f / fcl, 2)));
  const cursorF = Math.pow(10, lerp(1, 6, 0.5 + 0.5 * Math.sin(t * 0.3)));
  X.bodePlot(ctx, 156, 270, 640, 344, {
    fMin: 10, fMax: 1e6, gainMax: 110, gainMin: 0, magFn: magOL, color: withAlpha(a, 0.75), cursorF: null, lw: 2.4, name: 'açık çevrim A(f)',
  });
  // kapalı çevrim eğrisini aynı eksenle üstüne çiz
  const gx = 156, gy = 270, gw = 640, gh = 344;
  const lx = (f) => gx + ((Math.log10(f) - 1) / 5) * gw;
  const gyv = (g) => gy + gh - ((clamp(g, 0, 110) - 0) / 110) * gh;
  ctx.save(); ctx.beginPath(); ctx.rect(gx, gy, gw, gh); ctx.clip();
  ctx.strokeStyle = X.COL.i; ctx.lineWidth = 3.2; ctx.shadowColor = X.COL.i; ctx.shadowBlur = 14;
  ctx.beginPath();
  for (let i = 0; i <= 200; i++) { const f = Math.pow(10, 1 + (i / 200) * 5); const x = lx(f), y = gyv(magCL(f)); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
  ctx.stroke(); ctx.restore();
  // fc kapalı çevrim işareti
  const cx = lx(fcl), cy = gyv(40 - 3.01);
  D.line(ctx, cx, gy, cx, gy + gh, { color: withAlpha(b, 0.5), lw: 1.3, dash: [4, 5] });
  glowDot(ctx, cx, cy, 6, '#ffffff', 16, 1);
  tag(ctx, cx + 12, cy + 28, 'f_cl ≈ 10 kHz · −3 dB', { color: '#0a101c', bg: b, size: 10.5, weight: 700, padX: 7, padY: 4, r: 6 });
  text(ctx, 'kapalı çevrim: 40 dB (×100)', lx(2e4) - 6, gyv(40) - 14, { size: 11.5, family: 'mono', weight: 600, color: X.COL.i, align: 'right' });
  // canlı tarama: açık ve kapalı çevrim noktaları
  D.line(ctx, lx(cursorF), gy, lx(cursorF), gy + gh, { color: withAlpha(b, 0.3), lw: 1.1, dash: [3, 5] });
  glowDot(ctx, lx(cursorF), gyv(magOL(cursorF)), 4.5, a, 12, 1);
  glowDot(ctx, lx(cursorF), gyv(magCL(cursorF)), 5, X.COL.i, 14, 1);
  roundRect(ctx, 456, 276, 336, 23, 8); ctx.fillStyle = 'rgba(7,12,22,0.86)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.24); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, `f = ${X.fmtHz(cursorF)} · açık ${X.fmtTr(magOL(cursorF), 1)} dB · kapalı ${X.fmtTr(magCL(cursorF), 1)} dB`, 782, 291.5, { size: 10.2, family: 'mono', weight: 600, color: 'rgba(226,238,255,0.86)', align: 'right' });
  // okumalar
  X.readoutBox(ctx, 106, 648, 232, 88, 'AÇIK ÇEVRİM fc', '10 Hz · A = 100.000', { accent: a });
  X.readoutBox(ctx, 350, 648, 238, 88, 'GBW = A · f', '1,00 MHz', { accent: b });
  X.readoutBox(ctx, 600, 648, 224, 88, 'KAPALI ÇEVRİM BW', '10,0 kHz', { accent: X.COL.i });
  text(ctx, 'f_cl = f_ol · (1 + Aβ) = 10 Hz × 1001 ≈ 10 kHz', 106, 754, { size: 11, family: 'mono', color: X.COL.dim });

  // Sağ: empedans etkileri
  panel(ctx, 874, 186, 646, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 874, 186, 'EMPEDANSLARA ETKİSİ', a);
  const rows = [
    ['Seri giriş (gerilim toplama)', 'Zin × (1+Aβ)', '1 MΩ → 1 GΩ', '↑', X.COL.good],
    ['Paralel giriş (akım toplama)', 'Zin ÷ (1+Aβ)', '10 kΩ → 10 Ω', '↓', X.COL.i],
    ['Gerilim örnekleme (çıkış)', 'Zout ÷ (1+Aβ)', '100 Ω → 0,10 Ω', '↓', X.COL.i],
    ['Akım örnekleme (çıkış)', 'Zout × (1+Aβ)', '100 Ω → 100 kΩ', '↑', X.COL.good],
  ];
  rows.forEach(([l, f, ex, dir, c], i) => {
    const yy = 246 + i * 104;
    roundRect(ctx, 900, yy, 594, 88, 14); ctx.fillStyle = 'rgba(255,255,255,0.032)'; ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.2 + 0.1 * (0.5 + 0.5 * Math.sin(t * 2 + i * 1.3))); ctx.lineWidth = 1.2; ctx.stroke();
    text(ctx, l, 920, yy + 30, { size: 13.5, weight: 600, color: 'rgba(232,241,253,0.9)' });
    text(ctx, f, 920, yy + 58, { size: 15, family: 'mono', weight: 700, color: c });
    text(ctx, ex, 1470, yy + 44, { size: 12.5, family: 'mono', weight: 500, color: 'rgba(214,228,246,0.66)', align: 'right' });
    const bob = Math.sin(t * 2 + i * 1.3) * 4;
    text(ctx, dir, 1372, yy + 60 + bob, { size: 24, family: 'mono', weight: 700, color: c, align: 'center' });
  });
  text(ctx, 'Döngü kazancı 1000 alındı. Gerilim örnekleyen seri-paralel düzen', 900, 682, { size: 12, weight: 500, color: 'rgba(212,226,244,0.66)' });
  text(ctx, 'hem girişi yükseltir hem çıkışı alçaltır; tampon gibi çalışır.', 900, 706, { size: 12, weight: 500, color: 'rgba(212,226,244,0.66)' });
  text(ctx, 'Bozulma ve besleme gürültüsü de (1+Aβ) kadar bastırılır.', 900, 738, { size: 12, family: 'mono', weight: 600, color: b });
}

// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Dört Geri Besleme Topolojisi', 'Girişte seri/paralel, çıkışta gerilim/akım örnekle: dört temel mimari.');

  const cards = [
    { x: 80, y: 186, title: 'GERİLİM-SERİ', en: 'series-shunt', col: b, zin: 'Zin ↑ (1+Aβ)', zout: 'Zout ↓ (1+Aβ)', use: 'Evirmeyen yükselteç · gerilim tamponu', mode: 'inSeries' },
    { x: 824, y: 186, title: 'AKIM-SERİ', en: 'series-series', col: X.COL.i, zin: 'Zin ↑ (1+Aβ)', zout: 'Zout ↑ (1+Aβ)', use: 'Transiletkenlik yükselteci · akım kaynağı', mode: 'inSeries' },
    { x: 80, y: 464, title: 'GERİLİM-ŞÖNT', en: 'shunt-shunt', col: a, zin: 'Zin ↓ (1+Aβ)', zout: 'Zout ↓ (1+Aβ)', use: 'Eviren yükselteç · transempedans (I→V)', mode: 'inShunt' },
    { x: 824, y: 464, title: 'AKIM-ŞÖNT', en: 'shunt-series', col: X.COL.purple, zin: 'Zin ↓ (1+Aβ)', zout: 'Zout ↑ (1+Aβ)', use: 'Akım yükselteci · akım aynası', mode: 'inShunt' },
  ];
  cards.forEach((c, idx) => {
    panel(ctx, c.x, c.y, 696, 260, { fill: 'rgba(7,12,22,0.72)', stroke: withAlpha(c.col, 0.26), r: 22 });
    text(ctx, c.title, c.x + 24, c.y + 36, { size: 18, family: 'display', weight: 600, color: c.col });
    text(ctx, c.en, c.x + 24, c.y + 58, { size: 10.5, family: 'mono', weight: 500, color: X.COL.dim });
    // mini şema
    const mx = c.x + 240, my = c.y + 112;
    // yükselteç kutusu
    roundRect(ctx, mx, my - 42, 150, 84, 14); ctx.fillStyle = 'rgba(10,17,31,0.95)'; ctx.fill(); ctx.strokeStyle = withAlpha(c.col, 0.55); ctx.lineWidth = 1.8; ctx.stroke();
    text(ctx, 'A', mx + 75, my + 7, { size: 26, family: 'display', weight: 600, color: '#f7f9fd', align: 'center', baseline: 'middle' });
    // giriş ve çıkış hatları
    const inX = c.x + 76, outX = c.x + 466;
    wf(ctx, [[inX, my], [mx, my]], { color: X.COL.wire, lw: 2.4 });
    wf(ctx, [[mx + 150, my], [outX, my]], { color: X.COL.wire, lw: 2.4 });
    // giriş düğümü
    if (c.mode === 'inSeries') {
      circle(ctx, c.x + 118, my, 13, { fill: 'rgba(9,15,27,0.95)', stroke: X.COL.wire, lw: 1.8 });
      text(ctx, '−', c.x + 118, my + 1, { size: 14, family: 'mono', weight: 700, color: c.col, align: 'center', baseline: 'middle' });
    } else {
      X.nodeDot(ctx, c.x + 130, my, { r: 5 });
      D.line(ctx, inX, my, inX, my + 56, { color: 'rgba(255,255,255,0.16)', lw: 2, alpha: 0 });
    }
    // geri besleme β kutusu
    const fbY = my + 58;
    roundRect(ctx, mx + 36, fbY - 18, 78, 36, 10); ctx.fillStyle = 'rgba(9,15,27,0.95)'; ctx.fill(); ctx.strokeStyle = withAlpha(c.col, 0.5); ctx.lineWidth = 1.5; ctx.stroke();
    text(ctx, 'β', mx + 75, fbY + 1, { size: 17, family: 'mono', weight: 700, color: c.col, align: 'center', baseline: 'middle' });
    if (c.mode === 'inSeries') {
      wf(ctx, [[c.x + 118, my + 13], [c.x + 118, fbY], [mx + 36, fbY]], { color: withAlpha(c.col, 0.8), lw: 2.2, dash: [5, 5] });
    } else {
      wf(ctx, [[c.x + 130, my], [c.x + 130, fbY], [mx + 36, fbY]], { color: withAlpha(c.col, 0.8), lw: 2.2, dash: [5, 5] });
    }
    // çıkıştan geri besleme örnekleme noktası
    const tapX = idx === 0 || idx === 2 ? outX - 24 : outX - 24;
    X.nodeDot(ctx, tapX, my, { r: 4.5 });
    wf(ctx, [[tapX, my], [tapX, fbY], [mx + 114, fbY]], { color: withAlpha(c.col, 0.8), lw: 2.2, dash: [5, 5] });
    flow(ctx, [[inX, my], [mx, my], [mx + 150, my], [outX, my]], t, { count: 5, speed: 100, color: X.COL.i, size: 3.2 });
    flow(ctx, [[tapX, my], [tapX, fbY], [mx + 114, fbY], [mx + 36, fbY]], t, { count: 4, speed: 95, color: c.col, size: 3.0, reverse: true });
    // etiketler
    text(ctx, c.zin, c.x + 24, c.y + 162, { size: 12, family: 'mono', weight: 600, color: c.col });
    text(ctx, c.zout, c.x + 24, c.y + 186, { size: 12, family: 'mono', weight: 600, color: c.col });
    D.paragraph(ctx, c.use, c.x + 24, c.y + 216, 640, { size: 12, weight: 500, color: 'rgba(212,226,244,0.66)', lh: 1.45, maxLines: 2 });
    // çıkış örnekleme ikon etiketi
    text(ctx, idx === 0 || idx === 2 ? 'gerilim örnekleme (paralel)' : 'akım örnekleme (seri)', outX, my - 22, { size: 9.6, family: 'mono', color: X.COL.dim, align: 'right' });
    text(ctx, c.mode === 'inSeries' ? 'seri giriş' : 'paralel giriş', inX, my - 16, { size: 9.6, family: 'mono', color: X.COL.dim });
  });
}

// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Kararlılık, Barkhausen ve Osilatörler', 'Faz 180°’yi aşarsa geri besleme tehlikeli; istenirse Barkhausen koşuluyla osilatör olur.');

  // Sol: Bode + faz marjı (kararlı tasarım: p1=20 Hz, p2=400 kHz, p3=2 MHz, dc=80 dB)
  panel(ctx, 80, 186, 760, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 80, 186, 'KARARLILIK — FAZ MARJI', b);
  const p1 = 20, p2 = 4e5, p3 = 2e6, dc = 80;
  const mag = (f) => dc - 10 * Math.log10(1 + Math.pow(f / p1, 2)) - 10 * Math.log10(1 + Math.pow(f / p2, 2)) - 10 * Math.log10(1 + Math.pow(f / p3, 2));
  const phase = (f) => -(Math.atan(f / p1) + Math.atan(f / p2) + Math.atan(f / p3)) * 180 / Math.PI;
  let fgc = 1e3;
  for (let i = 0; i <= 200; i++) { const f = Math.pow(10, 3 + (i / 200) * 4); if (mag(f) > 0) fgc = f; }
  const pm = 180 + phase(fgc);
  X.bodePlot(ctx, 156, 272, 330, 322, {
    fMin: 1e3, fMax: 1e7, gainMax: 90, gainMin: -40, magFn: mag, color: X.COL.i, cursorF: null, lw: 2.8, glow: 10,
  });
  // faz grafiği (0° üstte, −180° altta)
  const fx = 560, fw = 250, fy = 272, fh = 322;
  X.graphFrame(ctx, fx, fy, fw, fh, {
    gridX: 4, gridY: 4, xLabel: 'f', yLabel: 'faz',
    yTicks: [{ p: 1, l: '0°' }, { p: 0.75, l: '−45°' }, { p: 0.5, l: '−90°' }, { p: 0.25, l: '−135°' }, { p: 0, l: '−180°' }],
  });
  X.plotXY(ctx, fx, fy, fw, fh, (u) => phase(Math.pow(10, 3 + u * 4)), { xMin: 0, xMax: 1, yMin: -180, yMax: 0, color: X.COL.purple, lw: 2.8, glow: 10, samples: 200 });
  // kazanç kesişimi ve faz marjı
  const lxMag = (f) => 156 + ((Math.log10(f) - 3) / 4) * 330;
  const gyMag = (g) => 272 + 322 - ((D.clamp(g, -40, 90) + 40) / 130) * 322;
  glowDot(ctx, lxMag(fgc), gyMag(0), 6, '#ffffff', 16, 1);
  D.line(ctx, lxMag(fgc), 272, lxMag(fgc), 594, { color: withAlpha(b, 0.4), lw: 1.2, dash: [4, 5] });
  const pmX = fx + ((Math.log10(fgc) - 3) / 4) * fw;
  const phAt = phase(fgc);
  const pmY = fy + fh - ((phAt + 180) / 180) * fh;
  D.line(ctx, pmX, fy, pmX, fy + fh, { color: withAlpha(a, 0.5), lw: 1.2, dash: [4, 5] });
  const pmBase = fy + fh;
  ctx.save(); ctx.strokeStyle = withAlpha(X.COL.good, 0.8); ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(pmX + 6, pmBase - 2); ctx.lineTo(pmX + 6, pmY); ctx.stroke(); ctx.restore();
  glowDot(ctx, pmX, pmY, 5.5, '#ffffff', 14, 1);
  D.text(ctx, `faz marjı ≈ ${X.fmtTr(pm, 0)}°`, pmX - 10, pmY + 4, { size: 11, family: 'mono', weight: 700, color: X.COL.good, align: 'right' });
  D.tag(ctx, 156, 636, `kazanç kesişimi ≈ ${X.fmtTr(fgc / 1000, 0)} kHz`, { color: X.COL.i, bg: withAlpha(X.COL.i, 0.08), border: withAlpha(X.COL.i, 0.24), size: 11, weight: 600 });
  D.tag(ctx, 808, 636, `faz marjı ≈ ${X.fmtTr(pm, 0)}° (hedef ≥ 45°)`, { color: b, bg: withAlpha(b, 0.08), border: withAlpha(b, 0.24), size: 11, weight: 600, align: 'right' });
  D.text(ctx, 'Kazanç 0 dB’yi geçtiği anda faz −180°’den ne kadar uzaksa devre o kadar kararlıdır.', 112, 674, { size: 13, weight: 500, color: 'rgba(212,226,244,0.72)' });
  D.text(ctx, 'Baskın kutup kompanzasyonu, ikinci kutbu yükselterek faz marjını açar.', 112, 702, { size: 12, family: 'mono', color: X.COL.dim });
  D.text(ctx, 'Açık çevrim: A₀ = 80 dB, p₁ = 20 Hz, p₂ = 400 kHz, p₃ = 2 MHz → GBW ≈ 200 kHz', 112, 730, { size: 11, family: 'mono', color: 'rgba(212,226,244,0.5)' });

  // Sağ: Wien osilatörü (temiz şema)
  panel(ctx, 864, 186, 656, 574, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  pTitle(ctx, 864, 186, 'WIEN KÖPRÜSÜ OSİLATÖRÜ', a);
  const op = X.opamp(ctx, 1170, 470, 140, { minusTop: false, label: 'OP-AMP', color: '#dbe7fb' });
  const outN = [1350, 470];
  const plusY = op.plusY, minusY = op.minusY;
  // çıkış
  wf(ctx, [op.out, outN], { color: X.COL.wire, lw: 2.6 });
  X.nodeDot(ctx, outN[0], outN[1], { r: 5 });
  text(ctx, 'Vout', 1366, 462, { size: 12, family: 'mono', weight: 600, color: b });
  // negatif geri besleme: Rf çıkıştan eksi girişe, Rg eksi girişten toprağa
  wf(ctx, [[1350, 470], [1350, 330], [1280, 330]], { color: X.COL.wire, lw: 2.4 });
  X.resistor(ctx, 1230, 330, 100, { color: '#dbe7fb', active: 0.25 });
  text(ctx, 'Rf = 20 kΩ', 1230, 302, { size: 11, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  wf(ctx, [[1180, 330], [1040, 330], [1040, minusY], [op.inMinus[0], op.inMinus[1]]], { color: X.COL.wire, lw: 2.4 });
  X.nodeDot(ctx, 1040, minusY, { r: 4.5 });
  wf(ctx, [[1040, minusY], [1040, minusY + 22]], { color: X.COL.wire, lw: 2.4 });
  X.resistor(ctx, 1040, minusY + 50, 56, { orient: 'v', color: '#dbe7fb', active: 0.25 });
  wf(ctx, [[1040, minusY + 78], [1040, minusY + 96]], { color: X.COL.wire, lw: 2.4 });
  X.ground(ctx, 1040, minusY + 102, { s: 0.66 });
  text(ctx, 'Rg = 10 kΩ', 1014, minusY + 48, { size: 10.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'right' });
  // pozitif geri besleme: çıkış → seri R-C → artı giriş; artı girişten R∥C toprağa
  wf(ctx, [[1350, 470], [1350, 250], [1220, 250]], { color: X.COL.wire, lw: 2.4 });
  X.resistor(ctx, 1180, 250, 80, { color: '#dbe7fb', active: 0.25 });
  text(ctx, 'R = 10 kΩ', 1180, 280, { size: 10.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  wf(ctx, [[1140, 250], [1082, 250]], { color: X.COL.wire, lw: 2.4 });
  X.capacitor(ctx, 1050, 250, 64, { color: '#dbe7fb', charge: 0.4 + 0.3 * Math.sin(t * 2.2) });
  text(ctx, 'C = 10 nF', 1050, 280, { size: 10.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  wf(ctx, [[1018, 250], [940, 250], [940, plusY], [op.inPlus[0], op.inPlus[1]]], { color: X.COL.wire, lw: 2.4 });
  X.nodeDot(ctx, 940, plusY, { r: 4.5 });
  wf(ctx, [[940, plusY], [940, plusY + 24]], { color: X.COL.wire, lw: 2.4 });
  roundRect(ctx, 870, plusY + 24, 140, 56, 12); ctx.fillStyle = 'rgba(9,15,28,0.92)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.4); ctx.lineWidth = 1.5; ctx.stroke();
  text(ctx, 'R ∥ C', 940, plusY + 48, { size: 13, family: 'mono', weight: 700, color: '#f7f9fd', align: 'center' });
  text(ctx, '10 kΩ · 10 nF', 940, plusY + 68, { size: 10, family: 'mono', weight: 600, color: b, align: 'center' });
  wf(ctx, [[940, plusY + 80], [940, plusY + 114]], { color: X.COL.wire, lw: 2.4 });
  X.ground(ctx, 940, plusY + 120, { s: 0.66 });
  // akış animasyonu
  flow(ctx, [op.out, outN, [1350, 250], [1220, 250], [1140, 250], [1082, 250], [1018, 250], [940, 250], [940, plusY]], t, { count: 6, speed: 85, color: b, size: 3.0 });
  flow(ctx, [outN, [1350, 330], [1280, 330], [1180, 330], [1040, 330], [1040, minusY]], t, { count: 5, speed: 80, color: a, size: 2.8 });
  // çıkış dalgası
  roundRect(ctx, 1372, 510, 126, 64, 10); ctx.fillStyle = 'rgba(5,11,20,0.88)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.25); ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.rect(1376, 514, 118, 56); ctx.clip();
  D.plot(ctx, (u) => Math.sin(TAU * 2.5 * u - t * 3.2) * Math.tanh(1.6 * (0.65 + 0.35 * Math.sin(t * 0.7))), { x: 1378, y: 542, w: 114, amp: 20, color: b, lw: 2.2, samples: 140, glow: 8 });
  ctx.restore();
  text(ctx, 'Vout(t)', 1435, 504, { size: 9.5, family: 'mono', weight: 600, color: withAlpha(b, 0.8), align: 'center' });
  // Barkhausen kutusu
  roundRect(ctx, 890, 670, 600, 74, 14); ctx.fillStyle = withAlpha(b, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.24); ctx.lineWidth = 1.2; ctx.stroke();
  text(ctx, 'Barkhausen: |Aβ| = 1  ve  ∠Aβ = 0° (360°)', 912, 700, { size: 15, family: 'mono', weight: 600, color: b });
  text(ctx, 'f = 1/(2πRC) = 1,59 kHz  ·  Wien ağı 1/3 böler → kazanç 3', 912, 726, { size: 12, family: 'mono', weight: 500, color: 'rgba(226,238,255,0.78)' });
}

export function renderCh07(E) {
  const fns = [scene1, scene2, scene3, scene4];
  (fns[E.sceneIndex] || scene1)(E);
}
