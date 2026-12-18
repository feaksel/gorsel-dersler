// Bölüm 01 — Görünmeyen Dalganın Grameri (4 sahne)
import * as D from '../engine/draw.js';
import * as R from '../engine/radar.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand, text, paragraph, panel, line, circle, glowDot, tag, arrow, plot } = D;
const { ep, sx, fade, kpi, eqBox, chip, block, hBars, polarPattern } = R;

// ===========================================================================
// SAHNE 1 — Radyo Dalgasından Yankıya
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Radyo Dalgasından Yankıya', 'Bant seçimi; menzil, hüzme ve hava koşulları arasındaki ilk büyük ödünleşmedir.');
  // Sol: dalga anatomisi
  panel(ctx, 80, 196, 640, 264, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.2), r: 18 });
  chip(ctx, 102, 224, 'ELEKTROMANYETİK DALGA', a);
  plot(ctx, (uu) => Math.sin(TAU * 3 * uu + t * 2.4) * Math.sin(Math.PI * uu) ** 0.35, { x: 118, y: 338, w: 470, amp: -56, color: a, lw: 3, samples: 220, glow: 16 });
  line(ctx, 118, 338, 588, 338, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  // dalga boyu ölçüsü
  const xw1 = 118 + (470 / 3) * 0.25, xw2 = 118 + (470 / 3) * 1.25;
  line(ctx, xw1, 386, xw2, 386, { color: b, lw: 1.8 });
  line(ctx, xw1, 378, xw1, 394, { color: b, lw: 1.8 }); line(ctx, xw2, 378, xw2, 394, { color: b, lw: 1.8 });
  text(ctx, 'λ = c / f', (xw1 + xw2) / 2, 408, { size: 15, family: 'mono', weight: 600, color: b, align: 'center' });
  text(ctx, 'c ≈ 3×10⁸ m/s', 608, 232, { size: 12.5, family: 'mono', color: 'rgba(214,228,246,0.62)', align: 'right' });
  text(ctx, 'λ (cm) ≈ 30 / f (GHz)', 608, 256, { size: 13.5, family: 'mono', weight: 600, color: '#f5f8fd', align: 'right' });
  // dalga üzerinde hareketli faz noktası
  const px = 118 + mod(t * 0.25, 1) * 470;
  glowDot(ctx, px, 338 - 56 * Math.sin(TAU * 3 * ((px - 118) / 470) + t * 2.4) * Math.sin(Math.PI * ((px - 118) / 470)) ** 0.35, 4.5, b, 14, 1);
  chip(ctx, 118, 424, '3 GHz → λ = 10 cm', b, { size: 10.5 });
  chip(ctx, 320, 424, '9,5 GHz → λ ≈ 3,2 cm', b, { size: 10.5 });

  // Sağ: bant skalası
  panel(ctx, 750, 196, 770, 264, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.2), r: 18 });
  chip(ctx, 772, 224, 'IEEE RADAR BANTLARI (0,1 – 40 GHz, log eksen)', b);
  const bx = 782, bw = 706, by = 288, bh = 54;
  const fmin = 0.1, fmax = 40;
  const fx = (f) => bx + (Math.log10(f / fmin) / Math.log10(fmax / fmin)) * bw;
  const bands = [
    { l: 'L', f0: 1, f1: 2, c: '#60a5fa', ex: 'SMART-L' },
    { l: 'S', f0: 2, f1: 4, c: '#2dd4bf', ex: 'SPY-1/6 · CENK 400-N' },
    { l: 'C', f0: 4, f1: 8, c: '#a3e635', ex: 'Kronos · TRS-4D' },
    { l: 'X', f0: 8, f1: 12, c: '#fbbf24', ex: 'CENK 200-N · ÇAFRAD ÇFR' },
    { l: 'Ku', f0: 12, f1: 18, c: '#fb923c', ex: 'AKREP 100-N' },
    { l: 'K', f0: 18, f1: 27, c: '#f472b6', ex: '—' },
    { l: 'Ka', f0: 27, f1: 40, c: '#c084fc', ex: 'AKREP 300-N (Ka)' },
  ];
  bands.forEach((bd, i) => {
    const x1 = fx(bd.f0), x2 = fx(bd.f1);
    const act = u > 0.15 + i * 0.08;
    ctx.save(); ctx.globalAlpha = act ? 1 : 0.3;
    D.roundRect(ctx, x1 + 1.5, by, x2 - x1 - 3, bh, 6); ctx.fillStyle = withAlpha(bd.c, 0.16); ctx.fill();
    ctx.strokeStyle = withAlpha(bd.c, 0.55); ctx.lineWidth = 1.4; ctx.stroke();
    text(ctx, bd.l, (x1 + x2) / 2, by + 24, { size: 15, family: 'display', weight: 700, color: bd.c, align: 'center' });
    text(ctx, `${bd.f0}–${bd.f1}`, (x1 + x2) / 2, by + 42, { size: 9.5, family: 'mono', color: 'rgba(220,234,250,0.62)', align: 'center' });
    if (bd.ex !== '—') {
      const ex = Math.min(x2 - 4, (x1 + x2) / 2 + 0);
      text(ctx, bd.ex, (x1 + x2) / 2, by + bh + 22, { size: 9.2, family: 'mono', color: withAlpha(bd.c, 0.9), align: 'center', maxWidth: Math.max(60, x2 - x1 + 60) });
    }
    ctx.restore();
  });
  // Sweep marker
  const sweepF = Math.pow(10, lerp(Math.log10(0.8), Math.log10(13), (Math.sin(t * 0.35) + 1) / 2));
  const sxm = fx(sweepF);
  line(ctx, sxm, by - 8, sxm, by + bh + 6, { color: withAlpha('#ffffff', 0.55), lw: 1.6 });
  glowDot(ctx, sxm, by - 8, 4, '#ffffff', 10, 0.9);
  text(ctx, 'düşük f: uzun menzil · geniş anten', 782, 420, { size: 12, family: 'mono', color: 'rgba(96,165,250,0.9)' });
  text(ctx, 'yüksek f: dar hüzme · yüksek çözünürlük · yağmur kaybı', 1488, 420, { size: 12, family: 'mono', color: 'rgba(251,191,36,0.9)', align: 'right' });
  chip(ctx, 782, 440, 'S-bandı: uzun menzil arama', '#2dd4bf', { size: 10 });
  chip(ctx, 1050, 440, 'X-bandı: hassas takip / yüksek çözünürlük', '#fbbf24', { size: 10 });

  // Alt üç kart
  const cards = [
    { t: 'L / S BANDI', h: 'Uzun menzil, yağmura dayanıklılık', s: 'Aynı boyutta kazanç daha düşük, hüzme geniştir; uzun menzil için büyük açıklık ve yüksek güç kullanılır. Uzak hava resmi ve erken ihbar için idealdir.', c: '#2dd4bf' },
    { t: 'C / X BANDI', h: 'Denge ve hassasiyet', s: 'X-bandı askerî gemilerde yüzey/ufuk araması, atış kontrol ve hassas izleme bandıdır; 3 cm dalga boyuyla ~2 m anten yaklaşık 1° hüzme verir.', c: '#fbbf24' },
    { t: 'Ku / Ka BANDI', h: 'Kısa menzil, çok yüksek çözünürlük', s: 'Yağmur ve atmosferik sönümleme güçlüdür; yakın mesafe atış kontrolü, füze arayıcıları ve yüksek çözünürlüklü takip için kullanılır.', c: '#fb923c' },
  ];
  cards.forEach((cd, i) => {
    const x = 80 + i * 488, y = 490, w = 464, h = 186;
    const al = ep(u, 0.12 + i * 0.22, 0.22 + i * 0.22);
    panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(cd.c, 0.28), r: 16, alpha: 0.3 + 0.7 * al });
    chip(ctx, x + 20, y + 30, cd.t, cd.c, { alpha: al });
    text(ctx, cd.h, x + 20, y + 68, { size: 18, family: 'display', weight: 600, color: '#f5f8fd' });
    paragraph(ctx, cd.s, x + 20, y + 96, w - 40, { size: 13, family: 'body', color: 'rgba(216,229,246,0.72)', lh: 1.45, maxLines: 4 });
  });
  chip(ctx, 80, 704, 'Aynı açıklıkta f ↑ → G ↑, hüzme daralır, atmosfer kaybı artar', a, { size: 11 });
}

// ===========================================================================
// SAHNE 2 — Desibel
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Desibel: Mühendisin Logaritmik Asası', 'Çarpma yerine toplama: radar bütçesinin tamamı desibel merdiveninde kurulur.');
  // Sol: güç merdiveni
  panel(ctx, 80, 196, 650, 420, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.2), r: 18 });
  chip(ctx, 102, 224, 'MUTLAK GÜÇ — dBm / dBW', a);
  const values = [
    { l: '1 mW', d: 0, w: '0 dBm', note: '·  −30 dBW' },
    { l: '1 W', d: 30, w: '30 dBm', note: '·  0 dBW' },
    { l: '1 kW', d: 60, w: '60 dBm', note: '·  30 dBW' },
    { l: '100 kW', d: 80, w: '80 dBm', note: '·  50 dBW' },
  ];
  values.forEach((v, i) => {
    const yy = 282 + i * 62;
    const al = ep(u, 0.04 + i * 0.12, 0.16 + i * 0.12);
    text(ctx, v.w, 102, yy + 6, { size: 13.5, family: 'mono', weight: 700, color: a, alpha: al });
    text(ctx, v.note, 102, yy + 24, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.5)', alpha: al });
    const bx = 230, bw = 400;
    D.roundRect(ctx, bx, yy - 12, bw, 22, 7); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    const g = ctx.createLinearGradient(bx, 0, bx + bw, 0);
    g.addColorStop(0, withAlpha(a, 0.35)); g.addColorStop(1, a);
    D.roundRect(ctx, bx, yy - 12, Math.max(6, (v.d / 80) * bw * al), 22, 7); ctx.fillStyle = g; ctx.fill();
    text(ctx, v.l, 630, yy - 14, { size: 11.5, family: 'mono', color: 'rgba(222,235,250,0.8)', align: 'right', alpha: 0.85 });
  });
  text(ctx, 'Her +10 dB = 10 kat güç; 100 kW = 80 dBm = 50 dBW', 102, 586, { size: 12, family: 'mono', color: 'rgba(222,235,250,0.7)' });

  // Sağ üst: oran kartları
  const ratios = [
    ['+3 dB', '≈ ×2', 'iki katına çıkmak'],
    ['+10 dB', '×10', 'bir on kat'],
    ['+20 dB', '×100', 'iki on kat'],
    ['−3 dB', '≈ ÷2', 'yarıya inmek'],
  ];
  ratios.forEach((r, i) => {
    const x = 758 + (i % 2) * 392, y = 196 + Math.floor(i / 2) * 118, w = 372, h = 100;
    const c = [a, b, '#6ee7a8', '#f472b6'][i];
    const al = ep(u, 0.1 + i * 0.12, 0.2 + i * 0.12);
    panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(c, 0.3), r: 16, alpha: 0.3 + 0.7 * al });
    text(ctx, r[0], x + 20, y + 42, { size: 26, family: 'display', weight: 700, color: c });
    text(ctx, r[1], x + w - 20, y + 42, { size: 24, family: 'mono', weight: 700, color: '#f5f8fd', align: 'right' });
    text(ctx, r[2], x + 20, y + 74, { size: 12, family: 'body', color: 'rgba(216,229,246,0.66)' });
  });
  // Örnek zincir
  panel(ctx, 758, 444, 764, 74, { fill: 'rgba(7,13,24,0.7)', stroke: withAlpha(b, 0.24), r: 14 });
  text(ctx, 'ÖRNEK:', 778, 474, { size: 11, family: 'mono', weight: 600, color: b });
  text(ctx, '10 dB kazanç  −  3 dB kayıp  =  +7 dB  ≈  5 kat', 852, 475, { size: 16, family: 'mono', weight: 600, color: '#f5f8fd' });
  text(ctx, 'dB değerleri toplanır; doğrusal oranlar çarpılır.', 778, 500, { size: 11.5, family: 'body', color: 'rgba(216,229,246,0.62)' });

  // Alt: gürültü tabanı
  panel(ctx, 80, 636, 1440, 96, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha('#fca5a5', 0.24), r: 16 });
  chip(ctx, 102, 664, 'GÜRÜLTÜ TABANI  N = kTB', '#fca5a5');
  const nItems = [
    { l: '1 Hz', v: '−174 dBm', x: 340 },
    { l: '1 kHz', v: '−144 dBm', x: 540 },
    { l: '1 MHz', v: '−114 dBm', x: 740 },
    { l: '10 MHz', v: '−104 dBm', x: 940 },
    { l: '10 MHz + NF 3 dB', v: '−101 dBm', x: 1160, hot: true },
  ];
  nItems.forEach((n, i) => {
    const al = ep(u, 0.2 + i * 0.1, 0.3 + i * 0.1);
    text(ctx, n.l, n.x, 660, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.62)', align: 'center' });
    text(ctx, n.v, n.x, 690, { size: 18, family: 'mono', weight: 700, color: n.hot ? '#fbbf24' : '#f5f8fd', align: 'center', alpha: 0.3 + 0.7 * al });
    if (n.hot) circle(ctx, n.x + 104, 684, 4, { fill: '#fbbf24' });
  });
  text(ctx, 'kT₀ = −174 dBm/Hz @ 290 K  ·  bant genişliği her 10 kat → +10 dB gürültü', 1498, 708, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.5)', align: 'right' });
}

// ===========================================================================
// SAHNE 3 — Anten: Enerjiyi Hüzmeleştirmek
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Anten: Enerjiyi Hüzmeleştirmek', 'Kazanç bir açıklık hikâyesidir: G = 4πAₑ/λ², hüzme ise λ/D ile ölçeklenir.');
  // Sol: çanak + hüzme
  panel(ctx, 80, 196, 650, 410, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.2), r: 18 });
  chip(ctx, 102, 224, 'ÇANAK ANTEN — ODAKLAMA', a);
  const dx = 250, dy = 408, dr = 96;
  // gelen paralel ışınlar → çanak → odak → yansıyan hüzme (soldan sağa simüle: anten sağa bakar)
  ctx.save(); ctx.translate(dx, dy);
  // çanak (sağa açık parabol)
  ctx.beginPath();
  for (let i = -dr; i <= dr; i += 4) { const yy = i; const xx = (i * i) / (4 * 150); if (i === -dr) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = a; ctx.lineWidth = 3.2; ctx.stroke();
  for (let i = -dr; i <= dr; i += 24) line(ctx, (i * i) / 600, i, 62, i * 0.25, { color: withAlpha(a, 0.22), lw: 1.2 });
  // besleme
  circle(ctx, 62, 0, 7, { fill: a }); line(ctx, 0, 0, 70, 0, { color: withAlpha(a, 0.4), lw: 1.5, dash: [4, 4] });
  ctx.restore();
  // hüzme konisi sağa doğru
  R.beamWedge(ctx, dx + 34, dy, 0, 0.13, 360, b, { fillA: 0.16 });
  for (let k = 0; k < 4; k++) { const ph = mod(t * 0.35 + k / 4, 1); const xx = dx + 70 + ph * 300; const half = 8 + ph * 40; line(ctx, xx, dy - half, xx, dy + half, { color: withAlpha(b, (1 - ph) * 0.6), lw: 2 }); }
  text(ctx, 'D', dx - 12, dy + dr + 32, { size: 14, family: 'mono', weight: 700, color: a, align: 'center' });
  line(ctx, dx - 70, dy + dr + 16, dx + 70, dy + dr + 16, { color: a, lw: 1.8 });
  text(ctx, 'parabol çanak', dx, dy - dr - 24, { size: 11.5, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'center' });
  text(ctx, 'Aₑ = η·A  (η ≈ 0,60)', 102, 570, { size: 12.5, family: 'mono', color: b });
  // kazanç formülü
  eqBox(ctx, 102, 512, 330, 142, 'ANTEN KAZANCI', 'G = 4π·Aₑ / λ²', 'Aynı açıklıkta frekans ↑ → kazanç ↑', b, { formulaSize: 22, sub: 'Hüzme: θ ≈ k·λ / D' });

  // Sağ: polar desen (yakınlaştırılmış ±20°)
  panel(ctx, 754, 196, 766, 410, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.2), r: 18 });
  chip(ctx, 776, 224, 'IŞIMA DESENİ — ±20° yakınlaştırma (dB)', b);
  const dbFn = (th) => { const x = Math.PI * 14 * Math.sin(th); const v = Math.abs(x) < 1e-6 ? 1 : Math.sin(x) / x; return Math.max(-42, 20 * Math.log10(Math.max(0.008, Math.abs(v)))); };
  polarPattern(ctx, 1004, 436, 160, dbFn, { color: b, sweepDeg: 20, minDb: -40, rings: [-10, -20, -30], lw: 2.6, progress: 0.3 + 0.7 * ep(u, 0.15, 0.6) });
  // -3 dB hüzme oku
  const bwDeg = 3.6;
  const r3 = 160 * (37 / 40);
  const pts3 = [-bwDeg / 2, bwDeg / 2].map((deg) => [1004 + Math.sin((deg * Math.PI) / 180) * r3, 436 - Math.cos((deg * Math.PI) / 180) * r3]);
  line(ctx, pts3[0][0], pts3[0][1], pts3[1][0], pts3[1][1], { color: '#ffffff', lw: 2.2 });
  tag(ctx, 1004 + 126, 252, 'θ₃dB ≈ 3,5°', { color: '#08131a', bg: '#ffffff', size: 12, family: 'mono', weight: 700 });
  tag(ctx, 1004 + 122, 324, '1. yan lob ≈ −13 dB', { color: b, bg: 'rgba(7,13,24,0.86)', border: withAlpha(b, 0.35), size: 11, family: 'mono' });
  tag(ctx, 1004 - 126, 324, 'ana hüzme 0 dB', { color: b, bg: 'rgba(7,13,24,0.86)', border: withAlpha(b, 0.35), size: 11, family: 'mono', align: 'right' });
  text(ctx, 'Düzgün aydınlatmalı açıklık: ilk yan lob −13,2 dB; kenar ağırlıklandırma −30…−40 dB’ye indirir.', 776, 578, { size: 11.5, family: 'body', color: 'rgba(216,229,246,0.68)', maxWidth: 700 });

  // Alt KPI: örnek
  const ex = [
    { l: 'ÇAP D', v: '2,0 m', s: 'çanak anten' },
    { l: 'FREKANS', v: '3,0 GHz', s: 'λ = 10 cm' },
    { l: 'ETKİN ALAN', v: '1,89 m²', s: 'η = 0,60 · A = 3,14 m²' },
    { l: 'KAZANÇ', v: '33,7 dBi', s: 'G = 4πAₑ/λ² ≈ 2369' },
    { l: 'HÜZME', v: '≈ 3,5°', s: 'θ ≈ 70·λ / D' },
  ];
  ex.forEach((e, i) => {
    const x = 80 + i * 292, y = 630, w = 276, h = 92;
    kpi(ctx, x, y, w, h, e.l, e.v, e.s, [a, b, '#6ee7a8', '#fbbf24', '#f472b6'][i], { valueSize: 24, alpha: ep(u, 0.12 + i * 0.1, 0.22 + i * 0.1) });
  });
}

// ===========================================================================
// SAHNE 4 — Yakın Alan, Uzak Alan ve Polarizasyon
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Yakın Alan, Uzak Alan ve Polarizasyon', 'Uzak alan 2D²/λ mesafesinde başlar; polarizasyon hedefle gürültüyü ayırır.');
  // Sol üst: yakın/uzak alan
  panel(ctx, 80, 196, 860, 312, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.2), r: 18 });
  chip(ctx, 102, 224, 'YAKIN ALAN → UZAK ALAN (FRAUNHOFER)', a);
  const ax = 146, ay = 378;
  // anten
  ctx.save(); ctx.translate(ax, ay);
  ctx.beginPath(); ctx.moveTo(-8, -74); ctx.quadraticCurveTo(30, 0, -8, 74); ctx.strokeStyle = a; ctx.lineWidth = 3; ctx.stroke();
  line(ctx, 0, 0, 0, 0); circle(ctx, 14, 0, 6, { fill: a });
  ctx.restore();
  text(ctx, 'anten', ax, ay + 104, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'center' });
  // X ekseni
  const x0 = 196, x1 = 880, yy = ay + 60;
  line(ctx, x0, yy, x1, yy, { color: 'rgba(255,255,255,0.25)', lw: 1.4 });
  // Rff noktası (x ~ 640)
  const xff = 640;
  line(ctx, xff, 280, xff, yy + 8, { color: withAlpha(b, 0.6), lw: 1.6, dash: [5, 5] });
  glowDot(ctx, xff, 280, 4, b, 10, 0.9);
  text(ctx, 'R_ff = 2D² / λ', xff, 270, { size: 14, family: 'mono', weight: 600, color: b, align: 'center' });
  text(ctx, '253 m (X-bandı, D = 2 m)', xff, yy + 24, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.66)', align: 'center' });
  text(ctx, 'YAKIN ALAN (Fresnel)', (x0 + xff) / 2, 308, { size: 11.5, family: 'mono', weight: 600, color: withAlpha('#fbbf24', 0.9), align: 'center' });
  text(ctx, 'UZAK ALAN (Fraunhofer)', (xff + x1) / 2, 308, { size: 11.5, family: 'mono', weight: 600, color: withAlpha('#6ee7a8', 0.92), align: 'center' });
  // dalga cepheleri: yakında eğri, uzakta düz
  for (let k = 0; k < 7; k++) {
    const ph = mod(t * 0.16 + k / 7, 1);
    const xx = 240 + ph * 610;
    const curve = Math.max(0, 1 - (xx - 196) / (xff - 170)) * 46;
    ctx.save(); ctx.globalAlpha = 0.3 + 0.3 * (1 - ph);
    ctx.beginPath();
    for (let j = -1; j <= 1; j += 0.05) {
      const px = xx + curve * (1 - j * j);
      const py = ay + j * 74;
      if (j === -1) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = xx < xff ? '#fbbf24' : b; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
  }
  text(ctx, 'Antenin hemen önünde dalga cepheleri küresel; yeterince uzakta düzlemsel dalgaya dönüşür.', 102, 486, { size: 11.5, family: 'body', color: 'rgba(216,229,246,0.66)' });

  // Sağ üst: formül + KPI
  panel(ctx, 964, 196, 556, 312, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.2), r: 18 });
  chip(ctx, 986, 224, 'UZAK ALAN KOŞULU', b);
  text(ctx, 'R_ff ≥ 2 D² / λ', 1242, 292, { size: 34, family: 'mono', weight: 600, color: '#f5f8fd', align: 'center' });
  const rows = [
    ['S-bandı · D = 2 m', 'λ = 10 cm', '80 m'],
    ['C-bandı · D = 2 m', 'λ = 6 cm', '133 m'],
    ['X-bandı · D = 2 m', 'λ = 3,16 cm', '253 m'],
  ];
  rows.forEach((r, i) => {
    const y = 340 + i * 38;
    text(ctx, r[0], 994, y, { size: 12.5, family: 'mono', color: 'rgba(222,235,250,0.82)' });
    text(ctx, r[2], 1498, y, { size: 14, family: 'mono', weight: 700, color: i === 2 ? b : a, align: 'right' });
    line(ctx, 994, y + 12, 1498, y + 12, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });
  text(ctx, 'Bu yüzden büyük X-bandı antenlerin testi yakın alan odasında yapılır (NF-FF dönüşümü).', 994, 474, { size: 11.5, family: 'body', color: 'rgba(216,229,246,0.64)', maxWidth: 500 });

  // Alt: üç polarizasyon kartı
  const pol = [
    { t: 'YATAY (H)', c: '#5ad7e8', mode: 'h', s: 'Deniz yüzeyi radarlarında yaygın; deniz clutter’ında farklı davranır.' },
    { t: 'DÜŞEY (V)', c: '#fbbf24', mode: 'v', s: 'Düşük geliş açılarında farklı clutter seviyesi; bazı hava radarlarında tercih edilir.' },
    { t: 'DAİRESEL (CP)', c: '#c084fc', mode: 'c', s: 'Yağmur damlalarından dönen sinyalin yönünü çevirir → yağmur bastırılır, hedefte ~3 dB kayıp.' },
  ];
  pol.forEach((p, i) => {
    const x = 80 + i * 488, y = 532, w = 464, h = 196;
    const al = ep(u, 0.12 + i * 0.22, 0.24 + i * 0.22);
    panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(p.c, 0.28), r: 16, alpha: 0.3 + 0.7 * al });
    chip(ctx, x + 20, y + 30, p.t, p.c, { alpha: al });
    // vektör çizimi
    const cx = x + 104, cy = y + 108, rr = 48;
    circle(ctx, cx, cy, rr, { stroke: 'rgba(255,255,255,0.14)', lw: 1.4 });
    line(ctx, cx - rr - 12, cy, cx + rr + 12, cy, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
    line(ctx, cx, cy - rr - 12, cx, cy + rr + 12, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
    if (p.mode === 'h') { const v = Math.cos(t * 2.4) * rr * 0.86; arrow(ctx, cx, cy, cx + v, cy, { color: p.c, lw: 3, head: 9, alpha: 0.9 }); text(ctx, 'E', cx + v + (v > 0 ? 10 : -10), cy - 8, { size: 11, family: 'mono', color: p.c, align: v > 0 ? 'left' : 'right' }); }
    else if (p.mode === 'v') { const v = Math.cos(t * 2.4) * rr * 0.86; arrow(ctx, cx, cy, cx, cy - v, { color: p.c, lw: 3, head: 9, alpha: 0.9 }); text(ctx, 'E', cx + 10, cy - v - (v > 0 ? 6 : -12), { size: 11, family: 'mono', color: p.c }); }
    else { const an = -t * 2.4; const ex = Math.cos(an) * rr * 0.84, ey = Math.sin(an) * rr * 0.84; arrow(ctx, cx, cy, cx + ex, cy + ey, { color: p.c, lw: 3, head: 9 }); for (let k = 1; k <= 3; k++) { const a2 = an - k * 0.35; arrow(ctx, cx, cy, cx + Math.cos(a2) * rr * 0.84, cy + Math.sin(a2) * rr * 0.84, { color: withAlpha(p.c, 0.35 - k * 0.08), lw: 1.6, head: 6 }); } text(ctx, 'E(t)', cx + 56, cy - 52, { size: 11, family: 'mono', color: p.c }); }
    paragraph(ctx, p.s, x + 180, y + 74, w - 204, { size: 13, family: 'body', color: 'rgba(216,229,246,0.76)', lh: 1.48, maxLines: 4 });
  });
  chip(ctx, 80, 746 - 8, 'Polarizasyon uyumu: verici ile alıcı aynı polarizasyonda olmalıdır', a, { size: 11 });
}

export function renderCh01(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
