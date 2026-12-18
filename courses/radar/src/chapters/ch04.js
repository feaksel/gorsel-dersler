// Bölüm 04 — Hareketin Frekans İmzası (4 sahne)
import * as D from '../engine/draw.js';
import * as R from '../engine/radar.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand, text, paragraph, panel, line, circle, glowDot, tag, arrow, plot } = D;
const { ep, sx, fade, kpi, eqBox, chip, scopePPI, aScopeBase, noiseTrace, cellGrid, jetTop } = R;

// ===========================================================================
// SAHNE 1 — Hareketin Frekans İmzası
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Hareketin Frekans İmzası', 'Yaklaşan hedef yankıyı sıkıştırır, uzaklaşan seyreltir: f_D = 2·v_r/λ.');
  // Sol: yaklaşan vs uzaklaşan dalga paketleri
  panel(ctx, 80, 196, 720, 410, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.2), r: 18 });
  chip(ctx, 102, 224, 'DOPPLER — YAKLAŞAN / UZAKLAŞAN', a);
  const baseY = 332;
  // radar anteni
  for (let k = 0; k < 3; k++) { const ph = mod(t * 0.45 + k / 3, 1); circle(ctx, 138, 334, 14 + ph * 46, { stroke: withAlpha(a, (1 - ph) * 0.5), lw: 2 }); }
  glowDot(ctx, 138, 334, 6, a, 14, 1);
  text(ctx, 'radar', 138, 406, { size: 11, family: 'mono', color: 'rgba(205,222,244,0.6)', align: 'center' });
  // yaklaşan (üst yarı): dalga boyu kısalır
  text(ctx, 'YAKLAŞAN (+f_D)', 200, 268, { size: 12, family: 'mono', weight: 700, color: '#6ee7a8' });
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 300; i++) { const uu = i / 300; const ph = TAU * (uu * 7 + 0.8 * uu * uu) - t * 4; const xx = 200 + uu * 360; const yy = 300 - Math.sin(ph) * 16; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = '#6ee7a8'; ctx.lineWidth = 2.2; ctx.stroke(); ctx.restore();
  R.jetTop(ctx, 590 + 8 * Math.sin(t * 1.2), 300, 0.7, '#6ee7a8', { angle: Math.PI });
  // uzaklaşan (alt yarı): dalga boyu uzar
  text(ctx, 'UZAKLAŞAN (−f_D)', 200, 478, { size: 12, family: 'mono', weight: 700, color: '#f472b6' });
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 300; i++) { const uu = i / 300; const ph = TAU * (uu * 5 - 0.9 * uu * uu) - t * 3.2; const xx = 200 + uu * 360; const yy = 512 - Math.sin(ph) * 16; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = '#f472b6'; ctx.lineWidth = 2.2; ctx.stroke(); ctx.restore();
  R.jetTop(ctx, 640 - 8 * Math.sin(t * 1.2), 512, 0.7, '#f472b6', { angle: 0 });
  // örnek kutu
  panel(ctx, 102, 540, 680, 52, { fill: 'rgba(7,13,24,0.82)', stroke: withAlpha(b, 0.25), r: 12 });
  text(ctx, 'X-bandı (λ = 3 cm):  30 m/s → 2,0 kHz   ·   300 m/s → 20 kHz', 122, 573, { size: 13.5, family: 'mono', weight: 600, color: b });

  // Sağ: Doppler–hız grafiği (S ve X)
  panel(ctx, 824, 196, 696, 410, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.2), r: 18 });
  chip(ctx, 846, 224, 'DOPPLER KAYMASI – RADYAL HIZ', b);
  const gx = 900, gy = 270, gw = 580, gh = 252;
  const mapX = (v) => gx + clamp(v / 300, 0, 1) * gw;
  const dfMax = 22000;
  const mapY = (f) => gy + gh - clamp(f / dfMax, 0, 1) * gh;
  for (let f = 0; f <= 20000; f += 5000) { const yy = mapY(f); line(ctx, gx, yy, gx + gw, yy, { color: 'rgba(255,255,255,0.055)', lw: 1 }); text(ctx, `${f / 1000} kHz`, gx - 10, yy + 4, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.5)', align: 'right' }); }
  for (let v = 0; v <= 300; v += 50) { const xx = mapX(v); line(ctx, xx, gy, xx, gy + gh, { color: 'rgba(255,255,255,0.05)', lw: 1 }); text(ctx, `${v}`, xx, gy + gh + 20, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.5)', align: 'center' }); }
  text(ctx, 'radyal hız v_r (m/s)', gx + gw, gy + gh + 38, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.5)', align: 'right' });
  const prog1 = ep(u, 0.1, 0.5);
  // S-bandı: fd = 2v/0.1 = 20v
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 100 * prog1; i++) { const v = (i / 100) * 300; const xx = mapX(v), yy = mapY((2 * v / 0.1)); if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = '#6ee7a8'; ctx.lineWidth = 2.6; ctx.stroke(); ctx.restore();
  // X-bandı: fd = 2v/0.0316 = 63.3v
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 100 * prog1; i++) { const v = (i / 100) * 300; const xx = mapX(v), yy = mapY((2 * v / 0.0316)); if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = a; ctx.lineWidth = 3; ctx.shadowColor = a; ctx.shadowBlur = 12; ctx.stroke(); ctx.restore();
  text(ctx, 'X-bandı (9,5 GHz) · 63 Hz/(m/s)', mapX(210), mapY(16000), { size: 11.5, family: 'mono', weight: 600, color: a });
  text(ctx, 'S-bandı (3 GHz) · 20 Hz/(m/s)', mapX(235), mapY(4800), { size: 11.5, family: 'mono', weight: 600, color: '#6ee7a8' });
  // örnek nokta 60 m/s → 3,8 kHz
  const v0 = 60, xx0 = mapX(v0), yy0 = mapY(2 * v0 / 0.0316);
  circle(ctx, xx0, yy0, 6, { fill: '#07101c', stroke: a, lw: 2 }); glowDot(ctx, xx0, yy0, 3.4, a, 10, 1);
  tag(ctx, xx0 + 92, yy0 - 18, '60 m/s → +3,8 kHz', { color: '#08131a', bg: a, size: 10.5, align: 'center', family: 'mono', weight: 700 });
  // alt formül
  eqBox(ctx, 80, 620, 720, 100, '', 'f_D = 2 · v_r / λ      (gidiş-dönüş: iki kat Doppler)', null, a, { formulaSize: 21 });
  const cards2 = [
    { l: 'RADYAL HIZ', v: 'v_r = v·cosθ', s: 'yalnızca yaklaşma bileşeni görünür', c: b },
    { l: 'FAZ DÖNÜŞÜ', v: 'Δφ = 2π·f_D / PRF', s: 'darbe başına faz kayması', c: '#6ee7a8' },
    { l: 'HASSASİYET', v: 'λ / (2·T_CPI)', s: 'uzun gözlem → cm/s çözünürlük', c: '#fbbf24' },
  ];
  cards2.forEach((cd, i) => {
    const x = 824 + i * 234, y = 620, w = 224, h = 100;
    kpi(ctx, x, y, w, h, cd.l, cd.v, cd.s, cd.c, { valueSize: 19, alpha: ep(u, 0.1 + i * 0.12, 0.22 + i * 0.12) });
  });
}

// ===========================================================================
// SAHNE 2 — Clutter: Denizin Gürültüsü
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Clutter: Denizin Gürültüsü', 'Deniz, kara ve yağmur yankı üretir; Doppler bunları hedeften ayırmanın anahtarıdır.');
  // Sol: PPI + clutter
  panel(ctx, 80, 196, 650, 500, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.2), r: 18 });
  chip(ctx, 102, 224, 'PPI — DENİZ YÜZEYİ VE HEDEF', a);
  const blips = [];
  for (let i = 0; i < 46; i++) {
    const rr = 0.12 + 0.85 * Math.pow(rand(i * 2.3 + 1), 0.7);
    const an = rand(i * 4.7 + 2) * TAU;
    const life = mod(t * (0.25 + rand(i * 3.1) * 0.3) + rand(i * 7.7), 1);
    blips.push({ r: rr, a: an, strength: (1 - life) * (0.35 + 0.5 * rand(i * 5.3)), size: 2.2 + rand(i) * 2.2, color: '#fbbf24' });
  }
  // kara kütlesi (sol alt sektör)
  for (let i = 0; i < 16; i++) blips.push({ r: 0.55 + 0.32 * rand(i * 9.1), a: Math.PI * (0.72 + 0.28 * rand(i * 6.1)), strength: 0.55, size: 3.2, color: '#a78bfa' });
  // hareketli hedef: hızlı, 20 km civarı
  const tgtA = Math.PI * 0.45 + 0.08 * t;
  blips.push({ r: 0.58, a: tgtA, strength: 1, size: 5.5, color: '#6ee7a8', label: 'HEDEF · v=120 m/s', labelDx: 12, labelDy: -10 });
  scopePPI(ctx, 402, 462, 196, { t, blips, color: a, sweepSpeed: 0.72, rings: 4, label: 'X-bandı yüzey taraması' });
  text(ctx, 'clutter: düşük hız, geniş açı dağılımı', 402, 678, { size: 11.5, family: 'mono', color: '#fbbf24', align: 'center' });

  // Sağ üst: Doppler spektrumu
  panel(ctx, 754, 196, 766, 286, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.2), r: 18 });
  chip(ctx, 776, 224, 'DOPPLER SPEKTRUMU — CLUTTER vs HEDEF', b);
  const gx = 806, gy = 272, gw = 676, gh = 152;
  line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.24)', lw: 1.4 });
  const mapX = (v) => gx + (clamp(v, -200, 200) + 200) / 400 * gw;
  [-200, -100, 0, 100, 200].forEach((v) => { line(ctx, mapX(v), gy, mapX(v), gy + gh, { color: 'rgba(255,255,255,0.055)', lw: 1 }); text(ctx, `${v}`, mapX(v), gy + gh + 18, { size: 10, family: 'mono', color: 'rgba(205,222,244,0.5)', align: 'center' }); });
  text(ctx, 'radyal hız (m/s)', gx + gw, gy + gh + 34, { size: 10, family: 'mono', color: 'rgba(205,222,244,0.45)', align: 'right' });
  // clutter tümseği: -25..+25 m/s geniş, yüksek
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 160; i++) { const v = -200 + (400 * i) / 160; const amp = 0.72 * Math.exp(-Math.pow(v / 22, 2)) + 0.12 * Math.exp(-Math.pow((v + 8) / 50, 2)) + 0.03 * rand(i * 2.4 + Math.floor(t * 3) * 0.01); const xx = mapX(v), yy = gy + gh - amp * gh * 0.88; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.lineTo(gx + gw, gy + gh); ctx.lineTo(gx, gy + gh); ctx.closePath(); ctx.fillStyle = withAlpha('#fbbf24', 0.18); ctx.fill();
  ctx.beginPath(); for (let i = 0; i <= 160; i++) { const v = -200 + (400 * i) / 160; const amp = 0.72 * Math.exp(-Math.pow(v / 22, 2)) + 0.03; const xx = mapX(v), yy = gy + gh - amp * gh * 0.88; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2.2; ctx.stroke(); ctx.restore();
  text(ctx, 'deniz + kara + yağmur clutter’ı (0 m/s çevresi)', mapX(0), gy + 18, { size: 11, family: 'mono', weight: 600, color: '#fbbf24', align: 'center' });
  // hedef tepesi: 120 m/s
  const hv = 120, hx = mapX(hv);
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 40; i++) { const v = hv + (i - 20) * 2.2; const amp = 0.66 * Math.exp(-Math.pow((v - hv) / 4.2, 2)) + 0.03; const xx = mapX(v), yy = gy + gh - amp * gh * 0.88; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = '#6ee7a8'; ctx.lineWidth = 2.6; ctx.shadowColor = '#6ee7a8'; ctx.shadowBlur = 12; ctx.stroke(); ctx.restore();
  glowDot(ctx, hx, gy + gh - 0.7 * gh * 0.88, 5, '#6ee7a8', 14, 1);
  tag(ctx, hx, gy - 4, 'HEDEF 120 m/s — clutter’ın dışında', { color: '#052015', bg: '#6ee7a8', size: 10.5, align: 'center', family: 'mono', weight: 700 });
  text(ctx, 'AKIM', 0, 0, { size: 0.1, alpha: 0 });

  // Sağ alt: üç clutter türü kartı
  const types = [
    { t: 'DENİZ CLUTTER’I', c: '#fbbf24', l: ['Rüzgâr, dalga, geliş açısı ve polarizasyonla değişir', 'Dalga tepeleri “sea spike” üretir', 'Yatay polarizasyon ve X-bandı daha güçlü yankı verebilir'] },
    { t: 'KARA CLUTTER’I', c: '#a78bfa', l: ['Binalar, ağaçlar, tepeler güçlü yankı verir', 'Rüzgârda salınan ağaçlar yavaş Doppler üretir', 'Kıyıya yakın gemide maskeleme yapar'] },
    { t: 'YAĞMUR / HACİMSEL', c: '#5ad7e8', l: ['Hüzme hacmi ve darbe boyuyla büyür', 'Dairesel polarizasyon ve S-bandı azaltır', 'Yüksek çözünürlük hücreyi küçültür (bazı avantajlar)'] },
  ];
  types.forEach((ty, i) => {
    const x = 754 + i * 260, y = 502, w = 246, h = 194;
    const al = ep(u, 0.12 + i * 0.2, 0.24 + i * 0.2);
    panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(ty.c, 0.28), r: 16, alpha: 0.3 + 0.7 * al });
    chip(ctx, x + 16, y + 28, ty.t, ty.c, { alpha: al, size: 10.5 });
    ty.l.forEach((ln, k) => { circle(ctx, x + 22, y + 55 + k * 42, 2.4, { fill: ty.c }); paragraph(ctx, ln, x + 32, y + 51 + k * 42, w - 46, { size: 11.2, family: 'body', color: 'rgba(218,231,247,0.76)', lh: 1.3, maxLines: 2 }); });
  });
}

// ===========================================================================
// SAHNE 3 — MTI: Durağanı Silmek
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('MTI: Durağanı Silmek', 'Ardışık iki darbeyi çıkar: sabit clutter yok olur, hareketli hedefin fazı kalır.');
  // Sol: fazör diyagramı + ardışık darbeler
  panel(ctx, 80, 196, 660, 420, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.2), r: 18 });
  chip(ctx, 102, 224, 'FAZÖRLER — DARBE n ve n+1', a);
  const cx = 260, cy = 442, rr = 112;
  circle(ctx, cx, cy, rr, { stroke: 'rgba(255,255,255,0.16)', lw: 1.4 });
  line(ctx, cx - rr - 18, cy, cx + rr + 18, cy, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  line(ctx, cx, cy - rr - 18, cx, cy + rr + 18, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  // clutter: sabit faz
  const clX = cx + 88, clY = cy - 22;
  arrow(ctx, cx, cy, clX, clY, { color: '#fbbf24', lw: 3, head: 10 });
  text(ctx, 'clutter (sabit)', cx + 96, cy - 32, { size: 11.5, family: 'mono', color: '#fbbf24' });
  // hedef: 60° dönmüş (örnek)
  const dphi = 65 * Math.PI / 180;
  const h1 = [-Math.PI / 2], h2 = [-Math.PI / 2 + dphi];
  arrow(ctx, cx, cy, cx + Math.cos(h1[0]) * 96, cy + Math.sin(h1[0]) * 96, { color: withAlpha('#6ee7a8', 0.7), lw: 2.4, head: 9 });
  arrow(ctx, cx, cy, cx + Math.cos(h2[0]) * 96, cy + Math.sin(h2[0]) * 96, { color: '#6ee7a8', lw: 3, head: 10 });
  text(ctx, 'hedef n', cx + 22, cy - 104, { size: 11, family: 'mono', color: withAlpha('#6ee7a8', 0.75) });
  text(ctx, 'hedef n+1', cx - 4, cy - 100 + 22, { size: 11, family: 'mono', color: '#6ee7a8' });
  // fark vektörü
  const dx = Math.cos(h2[0]) * 96 - Math.cos(h1[0]) * 96, dy = Math.sin(h2[0]) * 96 - Math.sin(h1[0]) * 96;
  const fx0 = cx + Math.cos(h1[0]) * 96, fy0 = cy + Math.sin(h1[0]) * 96;
  arrow(ctx, fx0, fy0, fx0 + dx, fy0 + dy, { color: b, lw: 2.6, head: 9 });
  tag(ctx, 102, 270, 'çıkarma: clutter vektörü (aynı) → 0', { color: '#fbbf24', bg: 'rgba(7,13,24,0.85)', border: withAlpha('#fbbf24', 0.3), size: 10.5, family: 'mono' });
  tag(ctx, 102, 306, 'hedef vektörü döner → fark kalır', { color: '#6ee7a8', bg: 'rgba(7,13,24,0.85)', border: withAlpha('#6ee7a8', 0.3), size: 10.5, family: 'mono' });

  // Sağ: iki darbe çıkarma blokları
  const bx = 430;
  panel(ctx, bx, 282, 286, 72, { fill: 'rgba(7,13,24,0.8)', stroke: withAlpha(a, 0.3), r: 12 });
  text(ctx, 'yankı[n]', bx + 16, 308, { size: 12.5, family: 'mono', weight: 600, color: a });
  plot(ctx, (uu) => 0.55 + 0.35 * Math.sin(TAU * 2.2 * uu - t * 2) + 0.08 * Math.sin(TAU * 7 * uu + 1), { x: bx + 88, y: 322, w: 182, amp: -16, color: a, lw: 1.6, samples: 80 });
  panel(ctx, bx, 366, 286, 72, { fill: 'rgba(7,13,24,0.8)', stroke: withAlpha(a, 0.3), r: 12 });
  text(ctx, 'yankı[n−1]', bx + 16, 392, { size: 12.5, family: 'mono', weight: 600, color: a });
  plot(ctx, (uu) => 0.55 + 0.35 * Math.sin(TAU * 2.2 * uu - t * 2 + 1.1) + 0.08 * Math.sin(TAU * 7 * uu + 0.7), { x: bx + 98, y: 406, w: 172, amp: -16, color: withAlpha(a, 0.65), lw: 1.6, samples: 80 });
  circle(ctx, bx - 2, 360, 15, { fill: '#0b1322', stroke: '#f472b6', lw: 2 });
  text(ctx, '−', bx - 2, 366, { size: 20, family: 'mono', weight: 700, color: '#f472b6', align: 'center' });
  arrow(ctx, bx - 26, 330, bx - 26, 404, { color: '#f472b6', lw: 2, head: 9 });
  panel(ctx, bx, 452, 286, 78, { fill: 'rgba(7,13,24,0.8)', stroke: withAlpha('#6ee7a8', 0.35), r: 12 });
  text(ctx, 'MTI çıkışı', bx + 16, 480, { size: 12.5, family: 'mono', weight: 600, color: '#6ee7a8' });
  plot(ctx, (uu) => 0.5 + 0.4 * Math.sin(TAU * 2.2 * uu - t * 2 + 0.5) * Math.sin(0.55), { x: bx + 92, y: 498, w: 178, amp: -18, color: '#6ee7a8', lw: 2, samples: 80, glow: 8 });
  text(ctx, 'clutter ≈ 0, hedef belirgin', bx + 16, 552, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.55)' });

  // Alt: MTI frekans yanıtı ve kör hızlar
  panel(ctx, 764, 196, 756, 420, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.2), r: 18 });
  chip(ctx, 786, 224, 'MTI YANITI |H(f)|² = 4·sin²(π f_D / PRF)', b);
  const gx = 826, gy = 274, gw = 656, gh = 244;
  // yatay eksen: hız 0..2·v_unamb (X-bandı 8 kHz → v_unamb=63,2 m/s; 0..126,4)
  const lam = 0.0316, prf = 8000, vU = lam * prf / 4;
  const mapX = (v) => gx + clamp(v / (2 * vU), 0, 1) * gw;
  const mapY = (db) => gy + gh - clamp((db + 40) / 47, 0, 1) * gh;
  [0, -10, -20, -30, -40].forEach((db) => { const yy = mapY(db); line(ctx, gx, yy, gx + gw, yy, { color: 'rgba(255,255,255,0.055)', lw: 1 }); text(ctx, `${db} dB`, gx - 10, yy + 4, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.5)', align: 'right' }); });
  const vBlind = [1, 2].map((n) => (n * lam * prf) / 2); // 63,2, 126,4? wait n lambda PRF/2 = 2 * vU = 126? Let's compute: λ·PRF/2 = 126.4; 2vU = 126.4. So blind at 2vU? Hmm check formula: v_blind = n λ PRF / 2. λ PRF = 252.8 → /2 = 126.4 = 2 vU. Earlier lab: vU=λPRF/4=63.2; single-delay blind at f_D=PRF → 2v/λ=PRF → v=λPRF/2 = 126.4. Right. So in 0..2vU the blind is at right edge 2vU. In lab, blind[0] = λ PRF/2 = 2*vU. Fine. Let's plot over 0..4 vU to show 2 blind speeds: n=1 at 2vU, n=2 at 4vU. Domain x 0..4vU (252.8 m/s).
  const dom = 4 * vU;
  const mapX2 = (v) => gx + clamp(v / dom, 0, 1) * gw;
  // yeniden çiz ızgara x
  for (let k = 1; k <= 4; k++) { const xx = mapX2(k * vU); line(ctx, xx, gy, xx, gy + gh, { color: 'rgba(255,255,255,0.06)', lw: 1 }); text(ctx, `${(k * vU).toFixed(0)} m/s`, xx, gy + gh + 20, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.52)', align: 'center' }); }
  // eğri
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 400; i++) { const v = (i / 400) * dom; const f = (2 * v) / (lam * prf); const db = 10 * Math.log10(Math.max(1e-4, 4 * Math.pow(Math.sin(Math.PI * f), 2))); const xx = mapX2(v), yy = mapY(db); if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = b; ctx.lineWidth = 2.8; ctx.shadowColor = b; ctx.shadowBlur = 12; ctx.stroke(); ctx.restore();
  // kör hızlar
  [1, 2].forEach((n) => {
    const vb = (n * lam * prf) / 2; const xx = mapX2(vb);
    glowDot(ctx, xx, mapY(-40), 4.5, '#f87171', 10, 1);
    tag(ctx, xx - 8, gy + 26 + (n - 1) * 26, `kör hız ${n}: ${vb.toFixed(0)} m/s`, { color: '#f87171', bg: 'rgba(7,13,24,0.86)', border: withAlpha('#f87171', 0.3), size: 10, family: 'mono', align: 'right' });
  });
  // hedef işaretçisi 60 m/s
  const vT = 60; const xxT = mapX2(vT); const yyT = mapY(10 * Math.log10(Math.max(1e-4, 4 * Math.pow(Math.sin(Math.PI * (2 * vT) / (lam * prf)), 2))));
  line(ctx, xxT, gy, xxT, gy + gh, { color: withAlpha('#6ee7a8', 0.5), lw: 1.4, dash: [3, 4] });
  glowDot(ctx, xxT, yyT, 5, '#6ee7a8', 12, 1);
  tag(ctx, xxT + 8, yyT - 16, '60 m/s: MTI geçirir ✓', { color: '#052015', bg: '#6ee7a8', size: 10.5, family: 'mono', weight: 700 });
  text(ctx, 'λ = 3,16 cm, PRF = 8 kHz · tek gecikmeli süzgeç sıfırları 2v_U ve 4v_U’dadır', gx, gy + gh + 42, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.55)' });
  // formül şeridi
  eqBox(ctx, 80, 626, 1440, 94, '', 'H(f) = 1 − e^(−j2π f/PRF)      |H(f_D)|² = 4·sin²(π f_D/PRF)      v_kör = n·λ·PRF / 2', null, '#fbbf24', { formulaSize: 18 });
}

// ===========================================================================
// SAHNE 4 — MTD, CFAR ve Tespit
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('MTD, CFAR ve Tespit', 'Menzil–Doppler haritası hedefi gösterir; CFAR eşiği gürültünün üstünde yüzdürür.');
  // Sol: Range-Doppler haritası
  panel(ctx, 80, 196, 700, 420, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.2), r: 18 });
  chip(ctx, 102, 224, 'MTD — MENZİL × DOPPLER HARİTASI', a);
  const cols = 32, rows = 16, cw = 17, ch = 17, gx = 122, gy = 262;
  cellGrid(ctx, gx, gy, cols, rows, cw, ch, (i, j) => {
    const rd = D.rand(i * 13.7 + j * 7.3 + 2) * 0.5;
    let val = rd * 0.35;
    // clutter sıfır Doppler satırı (ortada, j=8)
    if (j === 8) val += 0.45 * (0.55 + 0.45 * Math.sin(i * 0.7 + t * 1.5));
    // hedefler: (i=10, j=5) ve (i=23, j=12)
    const d1 = Math.hypot(i - 10, (j - 5) * 1.6), d2 = Math.hypot(i - 23, (j - 12) * 1.6);
    if (d1 < 1.4) val = 0.95; if (d2 < 1.4) val = 0.86;
    // cell sönümü animasyonu (darbeler biriktikçe parlar)
    const pulse = clamp(0.35 + 0.65 * Math.sin(t * 1.6 + i * 0.2 + j) * 0.5 + 0.35, 0, 1);
    const c = val > 0.75 ? '#6ee7a8' : val > 0.5 ? '#fbbf24' : '#274b6d';
    return { color: withAlpha(c, 0.25 + val * 0.75 * pulse), glow: val > 0.75 ? 8 : 0, alpha: 1 };
  });
  // eksen etiketleri
  text(ctx, 'menzil →', gx + cols * (cw + 3), gy + rows * (ch + 3) + 22, { size: 11, family: 'mono', color: 'rgba(205,222,244,0.55)', align: 'right' });
  text(ctx, 'Doppler ↑', gx - 12, gy + 10, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.55)', align: 'right' });
  tag(ctx, gx + 10 * (cw + 3), gy + 5 * (ch + 3) - 14, 'Hedef 1 · 120 m/s', { color: '#052015', bg: '#6ee7a8', size: 10, family: 'mono', weight: 700, align: 'center' });
  tag(ctx, gx + 23 * (cw + 3), gy + 12 * (ch + 3) - 14, 'Hedef 2', { color: '#052015', bg: '#6ee7a8', size: 10, family: 'mono', weight: 700, align: 'center' });
  tag(ctx, gx + cols * (cw + 3) - 8, gy + 8 * (ch + 3) + 2, 'sabit clutter (0 Doppler)', { color: '#fbbf24', bg: 'rgba(7,13,24,0.86)', border: withAlpha('#fbbf24', 0.3), size: 10, family: 'mono', align: 'right' });
  text(ctx, 'MTD: her menzil hücresinde darbeler FFT ile Doppler kanallarına ayrılır; clutter 0. kanalda toplanır.', 102, 592, { size: 11.5, family: 'body', color: 'rgba(216,229,246,0.66)' });

  // Sağ üst: CFAR çalışma prensibi
  panel(ctx, 804, 196, 716, 286, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.2), r: 18 });
  chip(ctx, 826, 224, 'CFAR — EŞİK GÜRÜLTÜYLE BİRLİKTE YÜZER', b);
  const g2x = 846, g2y = 272, g2w = 632, g2h = 132;
  // 48 hücrelik örnek profil
  const N = 48, noise = [], thr = [], fixed = [];
  for (let i = 0; i < N; i++) noise.push(-Math.log(Math.max(1e-4, 1 - Math.min(0.9999, D.rand(31 + i * 1.71)))));
  for (let i = 0; i < N; i++) {
    let s = 0, cnt = 0;
    for (let k = 3; k <= 10; k++) { s += noise[(i - k + N) % N]; s += noise[(i + k) % N]; cnt += 2; }
    thr[i] = 12.5 * (s / cnt);
    fixed.push(12.5);
  }
  const pows = noise.map((n, i) => {
    let v = n + (i >= 30 && i <= 42 ? 8 : 0);
    if (i === 14) v = 22; if (i === 36) v = 32;
    return v;
  });
  const toDb = (p) => 10 * Math.log10(Math.max(1e-4, p));
  const yMin = -5, yMax = 36;
  const px = (i) => g2x + (i / (N - 1)) * g2w;
  const py = (db) => g2y + g2h - clamp((db - yMin) / (yMax - yMin), 0, 1) * g2h;
  ctx.save(); ctx.fillStyle = withAlpha('#fbbf24', 0.07); ctx.fillRect(px(30), g2y - 6, px(42) - px(30), g2h + 6); ctx.restore();
  line(ctx, g2x, g2y + g2h, g2x + g2w, g2y + g2h, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  for (let i = 0; i < N; i++) { const xx = px(i); const yy = py(toDb(pows[i])); line(ctx, xx, g2y + g2h, xx, yy, { color: i === 14 || i === 36 ? '#6ee7a8' : 'rgba(120,170,205,0.55)', lw: i === 14 || i === 36 ? 2.4 : 1.4 }); if (i === 14 || i === 36) glowDot(ctx, xx, yy, 3.6, '#6ee7a8', 10, 1); }
  // fixed & CFAR eşikleri
  D.plot(ctx, (uu) => { const i = Math.round(uu * (N - 1)); return 1 - (clamp((toDb(fixed[i]) - yMin) / (yMax - yMin), 0, 1)); }, { x: g2x, y: g2y, w: g2w, amp: g2h, color: withAlpha('#fbbf24', 0.6), lw: 1.6, samples: 200, dash: [5, 4] });
  D.plot(ctx, (uu) => { const i = Math.round(uu * (N - 1)); return 1 - (clamp((toDb(thr[i]) - yMin) / (yMax - yMin), 0, 1)); }, { x: g2x, y: g2y, w: g2w, amp: g2h, color: b, lw: 2.4, samples: 200, glow: 8 });
  text(ctx, 'sabit eşik: clutter’da yanlış alarm', px(30), g2y - 10, { size: 10, family: 'mono', color: '#fbbf24' });
  text(ctx, 'CFAR eşiği: yerel gürültüyle yükselir', px(24), py(toDb(thr[24])) + 18, { size: 10.5, family: 'mono', color: b, align: 'right' });
  text(ctx, 'Hedefler: 14 ve 36. hücreler (yeşil)', g2x + g2w, g2y + g2h + 22, { size: 10.5, family: 'mono', color: '#6ee7a8', align: 'right' });

  // Sağ alt: formül + Pfa/Pd
  panel(ctx, 804, 502, 716, 114, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha('#fbbf24', 0.22), r: 16 });
  text(ctx, 'CA-CFAR eşik çarpanı:  α = N·(P_fa^(−1/N) − 1)', 826, 540, { size: 17, family: 'mono', weight: 600, color: '#f5f8fd' });
  text(ctx, 'N = 16, P_fa = 10⁻⁶ → α ≈ 21,9 (13,4 dB)     ·     Eşiği düşürmek P_d’yi ve P_fa’yı birlikte artırır.', 826, 572, { size: 11.5, family: 'mono', color: 'rgba(222,235,250,0.74)' });
  text(ctx, 'CFAR kaybı, clutter kenarı ve çoklu hedef maskelemesi gerçek sistemlerde yönetilmesi gereken bedellerdir.', 826, 600, { size: 11, family: 'body', color: 'rgba(205,222,244,0.55)' });

  // Alt KPI şeridi
  const cards = [
    { l: 'ENTEGRASYON', v: '+10·log N dB', s: 'koherent N darbe', c: b },
    { l: 'P_fa', v: '10⁻⁶', s: 'tasarım hedefi', c: '#fbbf24' },
    { l: 'P_d', v: 'yüksek SNR', s: 'tespit olasılığı', c: '#6ee7a8' },
    { l: 'SWERLING', v: 'dalgalanma', s: 'RKA istatistiği', c: a },
  ];
  cards.forEach((cd, i) => {
    const x = 80 + i * 360, y = 632, w = 336, h = 88;
    kpi(ctx, x, y, w, h, cd.l, cd.v, cd.s, cd.c, { valueSize: 22, alpha: ep(u, 0.12 + i * 0.12, 0.24 + i * 0.12) });
  });
}

export function renderCh04(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
