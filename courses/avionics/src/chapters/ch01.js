// Bölüm 01 — Elektriğin Fiziği ve Sinyal Bütünlüğü (4 sahne)
import * as D from '../engine/draw.js';
import * as K from '../engine/kit.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const num = (n, d = 2) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });

function pulses(ctx, pts, t, color, n = 2, speed = 0.22, alpha = 1) {
  for (let k = 0; k < n; k++) {
    const s = mod(t * speed + k / n, 1);
    K.pulseDot(ctx, pts, s, color, { r: 4.6, glow: 15, alpha: alpha * Math.min(1, s * 8, (1 - s) * 8) });
  }
}

// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Akım, Gerilim, Direnç', 'Uzun bir hatta direnç, akımla çarpılıp gerilim düşümü yaratır. Kablo seçimi; gerilim düşümü ile I²R ısısını birlikte yönetmektir.');
  const on = ep(u, 0.02, 0.12);

  // SOL: devre şeması
  D.panel(ctx, 78, 204, 688, 316, { r: 20, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)', alpha: 0.4 + 0.6 * on });
  D.text(ctx, 'DEVRE · 28 V DC / 2 A / 20 m GİDİŞ', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  // kaynak
  K.chip(ctx, 104, 316, 136, 112, '28 V DC', 'KAYNAK', { color: b, active: 0.6, alpha: on });
  D.text(ctx, 'V_kaynak', 172, 444, { size: 10.5, family: 'mono', color: withAlpha(b, 0.6), align: 'center' });
  // yük
  K.chip(ctx, 600, 316, 136, 112, 'YÜK', '2 A çekiyor', { color: a, active: 0.7, alpha: on });
  D.text(ctx, '27,58 V', 668, 446, { size: 16, family: 'mono', weight: 700, color: '#a7f3d0', align: 'center' });
  // üst hat + direnç
  const topPts = [[240, 348], [340, 348], [492, 348], [600, 348]];
  const botPts = [[600, 398], [240, 398]];
  K.wire(ctx, [[240, 348], [340, 348]], { color: '#e0a15e', w: 6, alpha: on });
  // direnç zigzagı
  ctx.save(); ctx.globalAlpha = on; ctx.strokeStyle = a; ctx.lineWidth = 3.4; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(340, 348);
  for (let i = 0; i < 8; i++) ctx.lineTo(340 + 19 * i + 9.5, 348 + (i % 2 ? 13 : -13));
  ctx.lineTo(492, 348); ctx.stroke(); ctx.restore();
  K.wire(ctx, [[492, 348], [600, 348]], { color: '#e0a15e', w: 6, alpha: on });
  K.wire(ctx, botPts, { color: '#8ea3c2', w: 5, alpha: on });
  // akım darbeleri
  pulses(ctx, topPts, t, a, 4, 0.38, on);
  pulses(ctx, botPts, t, b, 4, 0.38, on);
  D.tag(ctx, 416, 300, 'R_hat = 0,42 Ω  (12 AWG · 40 m döngü)', { color: a, bg: 'rgba(8,13,24,0.9)', border: withAlpha(a, 0.35), size: 11, align: 'center', alpha: on });
  D.tag(ctx, 436, 440, 'ΔV = 0,42 V  (%1,5)', { color: '#a7f3d0', bg: 'rgba(8,13,24,0.9)', border: 'rgba(110,231,168,0.35)', size: 11, align: 'center', alpha: on });
  D.text(ctx, 'akım yönü →', 290, 336, { size: 10, family: 'mono', color: withAlpha(a, 0.7), align: 'center', alpha: on });

  // SAĞ: formüller ve sayısal özet
  D.panel(ctx, 792, 204, 730, 316, { r: 20, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)', alpha: 0.4 + 0.6 * ep(u, 0.12, 0.24) });
  D.text(ctx, 'HESAP · GERİLİM DÜŞÜMÜ VE KAYIP', 818, 236, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.2 });
  D.text(ctx, 'V = I · R', 828, 300, { size: 34, family: 'display', weight: 600, color: '#f6f9fe' });
  D.text(ctx, 'ΔV = I · R_hat', 828, 356, { size: 30, family: 'display', weight: 600, color: b });
  D.text(ctx, 'P_kayıp = I² · R_hat', 828, 410, { size: 30, family: 'display', weight: 600, color: a });
  // sayısal kartlar
  const cards = [
    ['R_hat', '0,208 Ω', '40 m bakır · 12 AWG'],
    ['ΔV', '0,417 V', '%1,49 (sınır %2)'],
    ['V_yük', '27,58 V', '28 − 0,417'],
    ['P_kayıp', '0,83 W', 'I²·R = 4 × 0,208'],
  ];
  cards.forEach(([l, v, s], i) => {
    const x = 820 + (i % 2) * 334, y = 436 + Math.floor(i / 2) * 38;
    const ca = ep(u, 0.2 + i * 0.06, 0.32 + i * 0.06);
    ctx.save(); ctx.globalAlpha = ca;
    D.text(ctx, l, x, y, { size: 11, family: 'mono', color: 'rgba(208,224,246,0.55)' });
    D.text(ctx, v, x + 72, y, { size: 17, family: 'mono', weight: 700, color: i === 1 ? '#a7f3d0' : '#f2f7ff' });
    D.text(ctx, s, x + 186, y, { size: 10.5, family: 'mono', color: 'rgba(208,224,246,0.45)' });
    ctx.restore();
  });

  // ALT: AWG karşılaştırma grafiği
  D.panel(ctx, 78, 538, 1444, 190, { r: 20, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)', alpha: 0.4 + 0.6 * ep(u, 0.26, 0.38) });
  D.text(ctx, 'AYNI YÜK (2 A · 40 m DÖNGÜ) İÇİN AWG SEÇİMİ', 102, 570, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  D.text(ctx, 'Kesit büyüdükçe gerilim düşümü azalır; ancak ağırlık, hacim ve maliyet artar.', 1494, 570, { size: 11.5, color: 'rgba(210,226,247,0.55)', align: 'right' });
  const bars = [
    ['22 AWG', 4.237, '#fb7185'], ['20 AWG', 2.665, '#fb923c'], ['18 AWG', 1.676, '#fbbf24'],
    ['16 AWG', 1.054, '#facc15'], ['14 AWG', 0.662, '#fde047'], ['12 AWG', 0.417, '#6ee7a8'],
  ];
  const bx0 = 190, bw = 190, by0 = 694, maxV = 4.5, scale = 92 / maxV;
  D.line(ctx, bx0 - 20, by0, 1496, by0, { color: 'rgba(255,255,255,0.22)', lw: 1.3 });
  // %2 eşiği
  const thrY = by0 - 0.56 * scale;
  D.line(ctx, bx0 - 20, thrY, 1496, thrY, { color: '#fb7185', lw: 1.6, dash: [6, 6] });
  D.text(ctx, '%2 sınırı = 0,56 V', 1496, thrY - 8, { size: 10.5, family: 'mono', weight: 600, color: '#fb7185', align: 'right' });
  bars.forEach(([lab, v, c], i) => {
    const x = bx0 + i * bw + 28, w = 108, h = v * scale;
    const ba = ep(u, 0.22 + i * 0.04, 0.36 + i * 0.04);
    ctx.save(); ctx.globalAlpha = ba;
    D.roundRect(ctx, x, by0 - h, w, h, 6);
    const g = ctx.createLinearGradient(0, by0 - h, 0, by0); g.addColorStop(0, withAlpha(c, 0.95)); g.addColorStop(1, withAlpha(c, 0.35));
    ctx.fillStyle = g; ctx.fill();
    D.text(ctx, `${num(v, 2)} V`, x + w / 2, by0 - h - 8, { size: 12.5, family: 'mono', weight: 700, color: c, align: 'center' });
    D.text(ctx, lab, x + w / 2, by0 + 20, { size: 12, family: 'mono', weight: 600, color: 'rgba(222,234,249,0.75)', align: 'center' });
    if (i === bars.length - 1) D.tag(ctx, x + w / 2, by0 - h - 34, 'GEÇER', { color: '#07130d', bg: '#6ee7a8', size: 10, align: 'center', weight: 700 });
    ctx.restore();
  });
}

// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Kablo Bir İletim Hattıdır', 'Yükselme süresi kısaldıkça kablo iletim hattına dönüşür. Yük empedansı uyuşmazsa enerjinin bir kısmı geri yansır.');
  const phase = u < 0.34 ? 0 : u < 0.67 ? 1 : 2;
  const ZLs = [78, 150, Infinity];
  const ZL = ZLs[phase];
  const gamma = phase === 0 ? 0 : phase === 1 ? (150 - 78) / (150 + 78) : 1;
  const phaseNames = ['UYUMLU YÜK · 78 Ω', 'UYUMSUZ YÜK · 150 Ω', 'AÇIK UÇ · Z_L → ∞'];
  const gammaTxt = [num(gamma * 100, 0) + ' %', num(gamma * 100, 1) + ' %', '100 %'][phase];
  const on = ep(u, 0.02, 0.12);

  // SOL: iletim hattı şeması
  D.panel(ctx, 78, 204, 716, 306, { r: 20, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)', alpha: 0.4 + 0.6 * on });
  D.text(ctx, 'İLETİM HATTI · Z₀ = 78 Ω', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  K.chip(ctx, 108, 312, 122, 120, 'VERİCİ', 'darbe üretir', { color: b, active: 0.6, alpha: on });
  // hatlar
  const x0 = 242, x1 = 640, yT = 346, yB = 398;
  K.wire(ctx, [[x0, yT], [x1, yT]], { color: '#e0a15e', w: 6, alpha: on });
  K.wire(ctx, [[x0, yB], [x1, yB]], { color: '#8ea3c2', w: 5, alpha: on });
  D.text(ctx, 'Z₀ = 78 Ω', 440, yT - 18, { size: 13, family: 'mono', weight: 700, color: a, align: 'center', alpha: on });
  D.text(ctx, 'ekranlı burgulu çift', 440, yB + 30, { size: 10.5, family: 'mono', color: 'rgba(210,226,247,0.48)', align: 'center', alpha: on });
  // yansıma okları ve darbeler
  const sInc = mod(t * 0.42, 1);
  K.pulseDot(ctx, [[x0, yT], [x1, yT]], sInc, b, { r: 6, glow: 18, alpha: on });
  if (gamma > 0.01) {
    const sRef = mod(t * 0.42 + 0.5, 1);
    K.pulseDot(ctx, [[x1, yT], [x0, yT]], sRef, '#f472b6', { r: 5.2, glow: 16, alpha: on * (0.45 + 0.55 * gamma) });
  }
  // yük
  const loadColor = phase === 0 ? '#6ee7a8' : phase === 1 ? '#fbbf24' : '#fb7185';
  K.chip(ctx, 640, 312, 124, 120, phase === 2 ? 'AÇIK' : phase === 1 ? '150 Ω' : '78 Ω', phase === 2 ? 'Z_L → ∞' : 'Z_L', { color: loadColor, active: 0.8, alpha: on });
  D.tag(ctx, 95, 474, phaseNames[phase], { color: loadColor, bg: 'rgba(8,13,24,0.9)', border: withAlpha(loadColor, 0.4), size: 11, alpha: on });
  D.tag(ctx, 664, 474, `Γ = +${gammaTxt}`, { color: loadColor, bg: 'rgba(8,13,24,0.9)', border: withAlpha(loadColor, 0.4), size: 11, align: 'right', alpha: on });

  // SAĞ: osiloskop
  D.panel(ctx, 818, 204, 704, 306, { r: 20, fill: 'rgba(8,14,26,0.82)', stroke: 'rgba(255,255,255,0.08)', alpha: 0.4 + 0.6 * ep(u, 0.08, 0.2) });
  D.text(ctx, 'ALICI UCUNDA GERİLİM · YANSIMA EKOSU', 842, 236, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const gx = 864, gy = 270, gw = 610, gh = 170;
  D.panel(ctx, gx, gy, gw, gh, { r: 10, fill: 'rgba(3,8,15,0.85)', stroke: 'rgba(255,255,255,0.07)' });
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1;
  for (let i = 1; i < 8; i++) { const xx = gx + (gw * i) / 8; ctx.beginPath(); ctx.moveTo(xx, gy + 4); ctx.lineTo(xx, gy + gh - 4); ctx.stroke(); }
  for (let i = 1; i < 4; i++) { const yy = gy + (gh * i) / 4; ctx.beginPath(); ctx.moveTo(gx + 4, yy); ctx.lineTo(gx + gw - 4, yy); ctx.stroke(); }
  ctx.restore();
  const baseY = gy + gh * 0.72;
  D.line(ctx, gx + 8, baseY, gx + gw - 8, baseY, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
  const bump = (x, c, amp, wid = 24) => {
    const v = (xx) => Math.exp(-Math.pow((xx - x) / wid, 4) * 2.2) * amp;
    D.plot(ctx, (uu) => -v(gx + 8 + uu * (gw - 16)), { x: gx + 8, y: baseY, w: gw - 16, amp: 98, color: c, lw: 2.8, samples: 200, glow: 10 });
  };
  // gelen darbe (her zaman)
  bump(gx + 120, b, 0.74);
  // yansıyan darbe (Γ>0 ise)
  if (gamma > 0.01) bump(gx + 360, '#f472b6', 0.74 * gamma);
  D.tag(ctx, gx + 120, gy + 26, 'gelen darbe', { color: b, bg: 'rgba(6,12,22,0.9)', border: withAlpha(b, 0.3), size: 10, align: 'center' });
  if (gamma > 0.01) D.tag(ctx, gx + 360, gy + 26, `yansıyan (+%${Math.round(gamma * 100)})`, { color: '#f9a8d4', bg: 'rgba(6,12,22,0.9)', border: 'rgba(244,114,182,0.35)', size: 10, align: 'center' });
  D.text(ctx, 'Γ = (Z_L − Z₀) / (Z_L + Z₀)', 842, 478, { size: 15, family: 'mono', weight: 600, color: '#f2f7ff' });
  D.text(ctx, `Γ = +${gammaTxt}   ·   VSWR = ${phase === 0 ? '1,00' : num((1 + gamma) / (1 - gamma), 2)}`, 1494, 478, { size: 12, family: 'mono', weight: 600, color: loadColor, align: 'right' });

  // ALT: kavram kartları
  const cards = [
    ['01 · UYUMLU YÜK', 'Z_L = Z₀ = 78 Ω', 'Γ = 0 → yansıma yok; alıcıda temiz darbe.', '#6ee7a8'],
    ['02 · UYUMSUZ YÜK', 'Z_L = 150 Ω', 'Γ = +0,32 → enerjinin %32’si geri döner; VSWR ≈ 1,92.', '#fbbf24'],
    ['03 · AÇIK UÇ', 'Z_L → ∞', 'Γ = +1 → tam yansıma; darbe iki katına çıkar, bozulma artar.', '#fb7185'],
  ];
  cards.forEach(([ti, fo, tx, c], i) => {
    const x = 78 + i * 494, w = 456;
    const active = phase === i;
    D.panel(ctx, x, 534, w, 194, { r: 18, fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(c, active ? 0.65 : 0.14), lw: active ? 2 : 1.3 });
    D.text(ctx, ti, x + 22, 566, { size: 11.5, family: 'mono', weight: 700, color: c, ls: 1 });
    D.text(ctx, fo, x + 22, 598, { size: 20, family: 'display', weight: 600, color: '#f5f9fe' });
    D.paragraph(ctx, tx, x + 22, 630, w - 44, { size: 13.5, color: 'rgba(218,232,248,0.78)', lh: 1.55, maxLines: 3 });
  });
}

// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Diferansiyel İkili', 'İki tel üzerinde eşit ve zıt sinyal: ortak moda binen gürültü, alıcının baktığı farkta büyük ölçüde yok olur.');
  const on = ep(u, 0.02, 0.12);
  // sürücü ve alıcı
  K.chip(ctx, 94, 318, 150, 176, 'SÜRÜCÜ', '+ / − çıkış', { color: b, active: 0.6, alpha: on });
  K.chip(ctx, 1282, 318, 222, 176, 'ALICI', 'V_diff = V₁ − V₂', { color: '#6ee7a8', active: 0.75, alpha: on });
  D.text(ctx, 'ortak mod reddi (CMRR)', 1393, 522, { size: 10.5, family: 'mono', color: 'rgba(180,240,210,0.7)', align: 'center', alpha: on });

  // burgulu çift
  const x0 = 244, x1 = 1282, midY = 406, amp = 34, waves = 9;
  const w1 = [], w2 = [];
  for (let i = 0; i <= 100; i++) {
    const s = i / 100, x = lerp(x0, x1, s);
    const ph = s * waves * TAU;
    w1.push([x, midY + Math.sin(ph) * amp * 0.62]);
    w2.push([x, midY - Math.sin(ph) * amp * 0.62]);
  }
  K.wire(ctx, w1, { color: b, w: 4.6, alpha: on, glow: 6 });
  K.wire(ctx, w2, { color: '#f472b6', w: 4.6, alpha: on, glow: 6 });
  // diferansiyel darbeler (zıt faz)
  pulses(ctx, w1, t, '#fff1c9', 3, 0.26, on);
  pulses(ctx, w2, t, '#fff1c9', 3, 0.26, on);
  D.tag(ctx, 330, 328, 'V₁  (+ darbe)', { color: b, bg: 'rgba(7,13,24,0.9)', border: withAlpha(b, 0.32), size: 10.5 });
  D.tag(ctx, 1130, 328, 'V₂  (− darbe)', { color: '#f9a8d4', bg: 'rgba(7,13,24,0.9)', border: 'rgba(244,114,182,0.34)', size: 10.5 });

  // ortak mod gürültü bulutu
  const nc = { x: 760, y: 276 };
  ctx.save(); ctx.globalAlpha = 0.55 + 0.45 * ep(u, 0.16, 0.32);
  for (let i = 0; i < 10; i++) {
    const ang = (i / 10) * TAU + t * 0.3;
    const rr = 38 + 10 * Math.sin(t * 3 + i);
    D.circle(ctx, nc.x + Math.cos(ang) * rr * 1.5, nc.y + Math.sin(ang) * rr * 0.55, 7 + (i % 3) * 3, { fill: withAlpha('#fb7185', 0.16), stroke: withAlpha('#fb7185', 0.38), lw: 1.2 });
  }
  ctx.restore();
  D.text(ctx, 'ORTAM GÜRÜLTÜSÜ', nc.x, nc.y - 48, { size: 11, family: 'mono', weight: 700, color: '#fb7185', align: 'center', ls: 1.2 });
  D.text(ctx, 'her iki tele de aynı fazda biner', nc.x, nc.y - 30, { size: 10.5, color: 'rgba(255,205,210,0.65)', align: 'center' });
  // gürültü okları
  [[662, 346], [760, 360], [858, 346]].forEach(([tx, ty], i) => {
    K.pulseDot(ctx, [[tx, 414 + i * 12], [tx + 8, ty]], mod(t * 0.55 + i * 0.3, 1), '#fb7185', { r: 3.6, glow: 12, alpha: 0.9 });
  });

  // ALT: üç dalga formu
  D.panel(ctx, 78, 552, 1444, 176, { r: 20, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  const graphs = [
    ['V₁ (tek tel)', b, (uu) => { const x = uu * 10; return Math.sin(TAU * x) * 0.32 + Math.exp(-Math.pow((uu * 10 - 4.6) * 1.3, 2)) * 0.45 * Math.sin(TAU * 3 * x) + Math.exp(-Math.pow((uu * 10 - 7.2) * 1.5, 2)) * 0.22; }],
    ['V₂ (diğer tel)', '#f472b6', (uu) => { const x = uu * 10; return -Math.sin(TAU * x) * 0.32 + Math.exp(-Math.pow((uu * 10 - 4.6) * 1.3, 2)) * 0.45 * Math.sin(TAU * 3 * x) + Math.exp(-Math.pow((uu * 10 - 7.2) * 1.5, 2)) * 0.22; }],
    ['V_diff = V₁ − V₂  (temiz!)', '#6ee7a8', (uu) => { const x = uu * 10; return Math.sin(TAU * x) * 0.64; }],
  ];
  graphs.forEach(([lab, c, fn], i) => {
    const gx = 110 + i * 474, gy = 592, gw = 430, gh = 88;
    D.text(ctx, lab, gx, 582, { size: 12, family: 'mono', weight: 700, color: c });
    D.panel(ctx, gx, gy, gw, gh, { r: 9, fill: 'rgba(3,8,15,0.82)', stroke: 'rgba(255,255,255,0.06)', lw: 1 });
    D.line(ctx, gx + 8, gy + gh / 2, gx + gw - 8, gy + gh / 2, { color: 'rgba(255,255,255,0.12)', lw: 1, dash: [3, 5] });
    D.plot(ctx, fn, { x: gx + 10, y: gy + gh / 2, w: gw - 20, amp: -34, color: c, lw: 2.4, samples: 220, glow: 7, dash: i === 2 ? null : null });
  });
  D.text(ctx, 'ARINC 429 · MIL-STD-1553B · Ethernet 100 Ω · Quadrax', 1496, 712, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.45)', align: 'right' });
}

// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Toprak, Ekran ve Dönüş Yolu', 'Ekranı tek bir pime bağlamak DC’de iletken görünür; yüksek frekansta endüktans ekranı etkisizleştirir. Çözüm 360° gövde bağlantısıdır.');
  const onL = ep(u, 0.02, 0.14), onR = ep(u, 0.2, 0.32);

  // SOL: pigtail (yanlış)
  D.panel(ctx, 78, 204, 704, 394, { r: 20, fill: 'rgba(24,10,16,0.55)', stroke: 'rgba(251,113,133,0.26)' });
  D.text(ctx, 'PIGTAIL · YANLIŞ', 102, 236, { size: 12, family: 'mono', weight: 700, color: '#fb7185', ls: 1.3 });
  D.text(ctx, 'ekran tek tele indirgenip bir pime lehimlenir', 102, 258, { size: 11.5, color: 'rgba(255,208,214,0.62)' });
  // kablo gövdesi
  K.cableSeg(ctx, 110, 432, 430, 432, { color: '#25324a', core: '#e0a15e', w: 78, strands: 7, alpha: onL });
  // iç iletkenler
  D.line(ctx, 430, 432, 760, 432, { color: b, lw: 5, alpha: onL });
  D.line(ctx, 430, 452, 760, 452, { color: '#f472b6', lw: 4, alpha: onL });
  // pigtail tel: örgüden tek tel yukarı ve pine
  ctx.save(); ctx.globalAlpha = onL; ctx.strokeStyle = '#dfe9fa'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.shadowColor = '#fb7185'; ctx.shadowBlur = 12;
  ctx.beginPath(); ctx.moveTo(424, 432); ctx.bezierCurveTo(500, 432, 488, 316, 572, 316); ctx.stroke(); ctx.restore();
  // endüktans bobini görseli
  ctx.save(); ctx.globalAlpha = onL; ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 3.2;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(490 + i * 17, 300, 10, Math.PI, 0); ctx.stroke(); }
  ctx.restore();
  D.tag(ctx, 530, 270, 'L ≈ 25 nH (25 mm)', { color: '#fecdd3', bg: 'rgba(20,8,12,0.94)', border: 'rgba(251,113,133,0.5)', size: 10.5, align: 'center', alpha: onL });
  // pim
  D.circle(ctx, 580, 316, 11, { fill: '#1a2234', stroke: '#dfe9fa', lw: 2.4 });
  D.text(ctx, 'tek pim', 580, 294, { size: 10.5, family: 'mono', color: 'rgba(230,238,250,0.65)', align: 'center' });
  // gürültü okları içeri sızıyor
  ctx.save(); ctx.globalAlpha = onL; ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 2.4;
  for (let k = 0; k < 3; k++) {
    const yy = 396 + k * 22;
    ctx.beginPath(); ctx.moveTo(640, yy); ctx.quadraticCurveTo(610, yy - 12, 590, yy + 6); ctx.stroke();
    K.pulseDot(ctx, [[640, yy], [610, yy - 8], [586, yy + 4]], mod(t * 0.6 + k * 0.3, 1), '#fb7185', { r: 3.4, glow: 10 });
  }
  ctx.restore();
  D.tag(ctx, 104, 532, 'DC’de 0 Ω görünür · 100 MHz’de ≈ 16 Ω', { color: '#ffe4e6', bg: 'rgba(251,113,133,0.13)', border: 'rgba(251,113,133,0.4)', size: 11.5, alpha: onL });
  D.tag(ctx, 104, 566, 'HF akımı ekranı terk eder; iç iletkenlere gürültü biner.', { color: 'rgba(255,214,220,0.84)', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', size: 11, alpha: onL });

  // SAĞ: 360° (doğru)
  D.panel(ctx, 818, 204, 704, 394, { r: 20, fill: 'rgba(8,22,24,0.55)', stroke: 'rgba(110,231,168,0.24)' });
  D.text(ctx, '360° ARKA KAPAK · DOĞRU', 842, 236, { size: 12, family: 'mono', weight: 700, color: '#6ee7a8', ls: 1.3 });
  D.text(ctx, 'örgü ekran çevresel olarak kelepçelenir ve gövdeye akar', 842, 258, { size: 11.5, color: 'rgba(196,244,220,0.65)' });
  K.cableSeg(ctx, 850, 432, 1072, 432, { color: '#25324a', core: '#e0a15e', w: 78, strands: 7, alpha: onR });
  // 360° yayılan örgü
  ctx.save(); ctx.globalAlpha = onR;
  ctx.strokeStyle = '#dfe9fa'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    const oy = -33 + i * 6;
    ctx.beginPath(); ctx.moveTo(1064, 432 + oy); ctx.bezierCurveTo(1120, 432 + oy, 1144, 432 - 54 + i * 9, 1204, 432 - 54 + i * 9); ctx.stroke();
  }
  // arka kapak halkası
  D.roundRect(ctx, 1192, 360, 68, 144, 10); ctx.fillStyle = 'rgba(15,24,38,0.96)'; ctx.fill(); ctx.strokeStyle = '#6ee7a8'; ctx.lineWidth = 2.4; ctx.stroke();
  D.roundRect(ctx, 1206, 372, 40, 120, 6); ctx.strokeStyle = 'rgba(223,233,250,0.55)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.restore();
  D.text(ctx, '360°', 1226, 428, { size: 23, family: 'display', weight: 600, color: '#eefbf4', align: 'center' });
  D.text(ctx, 'KELEPÇE', 1226, 450, { size: 9.5, family: 'mono', weight: 700, color: '#bfe9d4', align: 'center', ls: 1 });
  // iç iletkenler temiz devam
  D.line(ctx, 1072, 432, 1292, 432, { color: b, lw: 5, alpha: onR });
  D.line(ctx, 1072, 452, 1292, 452, { color: '#f472b6', lw: 4, alpha: onR });
  // gürültü akımı gövdeye akıyor
  ctx.save(); ctx.globalAlpha = onR; ctx.strokeStyle = '#6ee7a8'; ctx.lineWidth = 2.6;
  [[1340, 346], [1362, 370], [1372, 402]].forEach(([ex, ey], k) => {
    ctx.beginPath(); ctx.moveTo(1264, 432); ctx.quadraticCurveTo(1310, 432 - k * 8, ex, ey); ctx.stroke();
  });
  ctx.restore();
  pulses(ctx, [[1262, 430], [1312, 418], [1364, 358]], t, '#6ee7a8', 2, 0.5, onR);
  pulses(ctx, [[1262, 442], [1320, 446], [1372, 400]], t, '#6ee7a8', 2, 0.5, onR);
  D.tag(ctx, 1318, 292, 'HF gürültü akımı yapıya akar', { color: '#d8ffe9', bg: 'rgba(8,22,20,0.94)', border: 'rgba(110,231,168,0.42)', size: 10.5, align: 'center', alpha: onR });
  D.tag(ctx, 844, 532, 'Düşük empedans (mΩ) · DC ve HF’de etkin', { color: '#dcfce7', bg: 'rgba(110,231,168,0.12)', border: 'rgba(110,231,168,0.4)', size: 11.5, alpha: onR });
  D.tag(ctx, 844, 566, 'MIL-STD-464C: ekran → gövde ≤ 15 mΩ hedefi', { color: 'rgba(200,245,224,0.84)', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', size: 11, alpha: onR });

  // ALT: empedans–frekans grafiği
  D.panel(ctx, 78, 614, 1444, 122, { r: 18, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)', alpha: 0.4 + 0.6 * ep(u, 0.4, 0.52) });
  const gx = 276, gy = 636, gw = 1000, gh = 68;
  D.text(ctx, 'BAĞLANTI EMPEDANSI |Z| — FREKANS', 102, 652, { size: 10.5, family: 'mono', weight: 600, color: b, ls: 1.1 });
  D.text(ctx, '1 kHz', gx, gy + gh + 14, { size: 9.5, family: 'mono', color: 'rgba(200,220,244,0.45)', align: 'center' });
  D.text(ctx, '100 kHz', gx + gw * 0.36, gy + gh + 14, { size: 9.5, family: 'mono', color: 'rgba(200,220,244,0.45)', align: 'center' });
  D.text(ctx, '100 MHz', gx + gw, gy + gh + 14, { size: 9.5, family: 'mono', color: 'rgba(200,220,244,0.45)', align: 'center' });
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  D.plot(ctx, (uu) => -(0.10 + uu * uu * 0.86), { x: gx, y: gy + gh, w: gw, amp: gh, color: '#fb7185', lw: 2.4, samples: 160, glow: 7 }); // Z ∝ f
  D.plot(ctx, (uu) => -(0.05 + uu * 0.025), { x: gx, y: gy + gh, w: gw, amp: gh, color: '#6ee7a8', lw: 2.8, samples: 80, glow: 7 });
  D.tag(ctx, gx + gw - 8, gy + 18, 'pigtail  |Z| = 2πfL', { color: '#fecdd3', bg: 'rgba(20,8,12,0.92)', border: 'rgba(251,113,133,0.4)', size: 10, align: 'right' });
  D.tag(ctx, gx + gw - 8, gy + gh - 12, '360° arka kapak (mΩ) · ~30 dB daha iyi', { color: '#d8ffe9', bg: 'rgba(8,22,20,0.92)', border: 'rgba(110,231,168,0.4)', size: 10, align: 'right' });
}

export function renderCh01(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
