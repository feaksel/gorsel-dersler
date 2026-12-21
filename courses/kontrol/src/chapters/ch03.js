// Bölüm 03 — Zaman Cevabı ve Kararlılık (4 sahne)
import * as K from './kit.js';
const D = K.draw;
const { TAU, clamp, lerp, withAlpha, mod, ep, fmt, panel, pTitle, chip, formula, chart, series, area, refY, refX, cursor, flow, block, head, secondOrderStep, stepMetrics } = K;
const warm = '#ffb86b';
const complexPlane = K.complexPlane;
const rootLocusAt = K.rootLocusAt;

// ---------------------------------------------------------------------------
function firstOrder(E) {
  head(E, 'Birinci Mertebe: Zaman Sabiti', 'G(s) = K/(τs+1). Basamak cevabı 1−e^(−t/τ): %63,2 bir τ’da, %95 üç τ’da, %99,3 beş τ’da tamamlanır.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warm = '#ffb86b';
  const g = chart(E, { x: 80, y: 180, w: 900, h: 440, xMin: 0, xMax: 6, yMin: 0, yMax: 1.12, xTicks: 6, yTicks: 5, title: 'BİRİNCİ MERTEBE BASAMAK CEVABI  y(t) = 1 − e^(−t/τ)', xLabel: 'zaman / τ', yLabel: 'y / K', padT: 48, padB: 52, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  refY(E, g, 1.0, 'rgba(255,255,255,0.4)', 'son değer K', { dash: [5, 7], right: true });
  // soluk karşılaştırma eğrileri (τ=0.5, 2)
  [0.5, 2].forEach((tv, i) => {
    const pts = []; for (let x = 0; x <= 6; x += 0.04) pts.push([x, 1 - Math.exp(-x / tv)]);
    series(E, g, pts, withAlpha(i ? warm : a2, 0.45), { lw: 2.2, dash: [8, 6] });
  });
  D.text(c, 'τ = 0,5', 700, 648, { size: 13.5, family: 'mono', weight: 600, color: withAlpha(a2, 0.75) });
  D.text(c, 'τ = 2', 870, 590, { size: 13.5, family: 'mono', weight: 600, color: withAlpha(warm, 0.75) });
  // ana eğri τ=1
  const main = []; for (let x = 0; x <= 6; x += 0.03) main.push([x, 1 - Math.exp(-x)]);
  area(E, g, main, a, { alpha: 0.16 });
  series(E, g, main, a, { lw: 4, glow: 14 });
  // τ, 3τ, 5τ işaretleri
  [[1, 0.632, '%63,2', good], [3, 0.950, '%95,0', a2], [5, 0.993, '%99,3', warm]].forEach(([tv, yv, lb, col], i) => {
    refX(E, g, tv, withAlpha(col, 0.55), null, { dash: [5, 7] });
    D.circle(c, g.mx(tv), g.my(yv), 8, { fill: '#0a1220', stroke: col, lw: 3 });
    D.glowDot(c, g.mx(tv), g.my(yv), 3, col, 10, 1);
    D.text(c, `${lb} · t = ${tv}τ`, g.mx(tv) + 12, g.my(yv) - 18 - (i === 1 ? 4 : 0), { size: 16, family: 'mono', weight: 600, color: col, align: i === 2 ? 'right' : 'left' });
  });
  // teğet (başlangıç eğimi = 1/τ)
  D.line(c, g.mx(0), g.my(0), g.mx(1), g.my(1), { color: withAlpha(warm, 0.6), lw: 2.6, dash: [9, 6] });
  D.text(c, 'başlangıç teğeti: 1 τ sonra 1,0’a ulaşır', g.mx(0.18), g.my(0.56), { size: 14.5, family: 'mono', weight: 600, color: warm });
  // canlı imleç
  const tc = mod(E.clock * 0.4, 1.05) * 6;
  cursor(E, g, tc, [{ fn: (x) => 1 - Math.exp(-x), color: a, clamp: [0, 1.12] }], { color: a2, label: `t = ${fmt(tc, 2)}τ → y = ${fmt((1 - Math.exp(-tc)) * 100, 1)}%` });

  // ---- SAĞ ÜST: zaman sabiti kartı
  panel(E, 1004, 180, 516, 230);
  pTitle(E, 1028, 212, 'ZAMAN SABİTİ τ', a2);
  formula(E, 'τ = R · C = 1 sn', 1030, 270, { size: 36, color: '#f6f9fe' });
  D.text(c, 'kutup: s = −1/τ = −1 rad/s', 1030, 306, { size: 17, family: 'mono', weight: 600, color: warm });
  D.text(c, 'bant genişliği ≈ 1/τ = 1 rad/s', 1030, 334, { size: 17, family: 'mono', weight: 600, color: good });
  D.paragraph(c, 'τ büyük → yavaş ama gürültüye dayanıklı. τ küçük → hızlı ama gürültüyü daha çok geçirir.', 1030, 364, 464, { size: 15, weight: 500, color: 'rgba(214,228,246,0.72)', lh: 1.45, maxLines: 2 });

  // ---- SAĞ ORTA: s-düzlemi
  const sp = complexPlane(E, { x: 1004, y: 426, w: 516, h: 194, reMin: -3, reMax: 1.5, imMin: -1.6, imMax: 1.6, title: 'TEK KUTUP: s = −1/τ', reTicks: [-3, -2, -1, 1], imTicks: [-1, 1], padT: 42, padB: 36, padL: 56, padR: 20 });
  const pulse = 1 + 0.12 * Math.sin(E.clock * 2.6);
  const px = sp.mx(-1 / pulse), py = sp.my(0);
  K.pole(E, px, py, { color: warm, size: 10, glow: 18 });
  D.circle(c, px, py, 20 + 5 * Math.sin(E.clock * 2.6), { stroke: withAlpha(warm, 0.5), lw: 2 });
  D.text(c, 'solda: söner', sp.mx(-2.4), sp.my(1.15), { size: 14.5, family: 'mono', weight: 600, color: withAlpha(a2, 0.8) });

  // ---- SAĞ ALT: tablo
  panel(E, 1004, 636, 516, 112);
  const cols = [['1τ', '%63,2'], ['2τ', '%86,5'], ['3τ', '%95,0'], ['4τ', '%98,2'], ['5τ', '%99,3']];
  cols.forEach((cl, i) => {
    const x = 1024 + i * 98;
    D.text(c, cl[0], x + 42, 668, { size: 17, family: 'mono', weight: 600, color: withAlpha(a2, 0.85), align: 'center' });
    D.text(c, cl[1], x + 42, 704, { size: 21, family: 'display', weight: 600, color: i === 0 ? good : '#f4f8ff', align: 'center' });
  });
}

// ---------------------------------------------------------------------------
function secondOrder(E) {
  head(E, 'İkinci Mertebe: ζ ve ωn', 'İki sayı bütün karakteri belirler: doğal frekans ωn hızı, sönüm oranı ζ ise salınımı ve aşmayı.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // ---- SOL: s-düzlemi + yarım daire üzerinde gezinen kutuplar
  const sp = complexPlane(E, { x: 80, y: 180, w: 660, h: 568, reMin: -2.4, reMax: 0.6, imMin: -2.2, imMax: 2.2, title: 'KUTUP YERİ  s = −ζωn ± jωn√(1−ζ²)', reTicks: [-2, -1, 1], imTicks: [-2, -1, 1, 2], padB: 48, regionLabel: false });
  const wn = 2.0, Rpx = sp.mx(0) - sp.mx(-wn); // ωn yarıçapı piksel
  // ζ = 1 yarım daire
  c.save(); c.strokeStyle = withAlpha(a2, 0.35); c.lineWidth = 2; c.setLineDash([7, 6]);
  c.beginPath(); c.arc(sp.mx(0), sp.my(0), Rpx, Math.PI * 0.5, Math.PI * 1.5); c.stroke(); c.restore();
  D.text(c, 'ωn = 2 rad/s', sp.mx(-1.95), sp.my(1.9), { size: 15, family: 'mono', weight: 600, color: withAlpha(a2, 0.85) });
  // sabit ζ ışınları
  [0.2, 0.5, 0.707, 1.0].forEach((z) => {
    const ang = Math.acos(z);
    const ex = sp.mx(-wn * z), ey = sp.my(wn * Math.sin(ang));
    D.line(c, sp.mx(0), sp.my(0), ex, ey, { color: 'rgba(255,255,255,0.13)', lw: 1.4, dash: [3, 6] });
    D.text(c, `ζ=${fmt(z, 2)}`, sp.mx(0) + 14 + Math.cos(Math.PI - ang) * 0, sp.my(0) - Math.sin(ang) * Rpx * 0.2, { size: 0.1, color: 'transparent' });
  });
  // canlı ζ
  const zc = 0.16 + 0.82 * (0.5 + 0.5 * Math.sin(E.clock * 0.42)); // 0.16..0.98
  const wd = wn * Math.sqrt(Math.max(0, 1 - zc * zc));
  const ex = sp.mx(-zc * wn), eyP = sp.my(wd), eyN = sp.my(-wd);
  D.line(c, sp.mx(0), sp.my(0), ex, eyP, { color: withAlpha(warn, 0.7), lw: 2.4 });
  [eyP, eyN].forEach((ey) => {
    K.pole(E, ex, ey, { color: warn, size: 11, glow: 18 });
    D.circle(c, ex, ey, 22 + 4 * Math.sin(E.clock * 2.6), { stroke: withAlpha(warn, 0.5), lw: 2 });
  });
  D.text(c, `ζ = ${fmt(zc, 2)}  ·  ωd = ${fmt(wd, 2)} rad/s`, 108, 724, { size: 19, family: 'mono', weight: 600, color: warn });
  D.text(c, `kutuplar: −${fmt(zc * wn, 2)} ± j${fmt(wd, 2)}`, 108, 706, { size: 0.1, color: 'transparent' });
  D.text(c, 'ζ=0: sanal eksen · ζ=1: çakışık kutup', 712, 724, { size: 12.5, family: 'mono', color: 'rgba(210,224,244,0.56)', align: 'right' });

  // ---- SAĞ: aile eğrileri
  const rx = 768, rw = 752;
  const g = chart(E, { x: rx, y: 180, w: rw, h: 350, xMin: 0, xMax: 8, yMin: 0, yMax: 1.95, xTicks: 8, yTicks: 4, title: 'BASAMAK CEVAPLARI  ωn = 2 rad/s — ζ değişirken', xLabel: 'zaman (sn)', yLabel: 'y(t)', accent: a2, padT: 48, padB: 50, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  refY(E, g, 1.0, 'rgba(255,255,255,0.35)', 'hedef 1,0', { dash: [5, 7], right: true });
  const zs = [[0.1, bad, 'ζ=0,1'], [0.3, warn, 'ζ=0,3'], [0.5, a, 'ζ=0,5'], [0.707, a2, 'ζ=0,707'], [1.0, good, 'ζ=1,0 (kritik)'], [1.6, '#93c5fd', 'ζ=1,6 (aşırı)']];
  zs.forEach(([z, col]) => {
    const r = secondOrderStep(z, wn, 8, 220);
    series(E, g, r.ts.map((t, i) => [t, r.ys[i]]), col, { lw: 2.4, alpha: 0.55 });
  });
  // canlı ζ eğrisi öne çıkar
  const cur = secondOrderStep(zc, wn, 8, 220);
  series(E, g, cur.ts.map((t, i) => [t, cur.ys[i]]), '#ffffff', { lw: 3.8, glow: 16 });
  const tc = mod(E.clock * 0.4, 1) * 8;
  cursor(E, g, tc, [{ fn: (x) => { const i = clamp(Math.round(x / 8 * 220), 0, 220); return cur.ys[i]; }, color: '#ffffff', clamp: [0, 1.95] }], { color: warn, label: `ζ = ${fmt(zc, 2)}` });
  // efsane
  zs.forEach(([z, col, lb], i) => {
    const lx = rx + 20 + (i % 3) * 244, ly = 600 + Math.floor(i / 3) * 34;
    D.line(c, lx, ly - 5, lx + 26, ly - 5, { color: col, lw: 4 });
    D.text(c, lb, lx + 34, ly, { size: 15.5, family: 'mono', weight: 600, color: col });
  });
  // ---- SAĞ ALT: özet kartlar
  const cards = [
    ['0 ≤ ζ < 1', 'Eksik sönümlü: karmaşık eşlenik kutuplar, salınarak söner.', warn],
    ['ζ = 1', 'Kritik sönüm: çakışık gerçek kutup, aşmasız en hızlı oturma.', good],
    ['ζ > 1', 'Aşırı sönüm: iki ayrı gerçek kutup, yavaş ve tembel.', '#93c5fd'],
  ];
  cards.forEach((cd, i) => {
    const x = rx + i * 254, y = 656;
    D.panel(c, x, y, 238, 92, { fill: withAlpha(cd[2], 0.07), stroke: withAlpha(cd[2], 0.3), r: 14 });
    D.text(c, cd[0], x + 16, y + 30, { size: 20, family: 'display', weight: 600, color: cd[2] });
    D.paragraph(c, cd[1], x + 16, y + 52, 208, { size: 12.8, weight: 500, color: 'rgba(214,228,246,0.72)', lh: 1.35, maxLines: 2 });
  });
}

// ---------------------------------------------------------------------------
function stepMetricsScene(E) {
  head(E, 'Aşma, Yerleşme, Oturma', 'Dört ölçü bir basamak cevabını anlatır: yükselme, tepe zamanı, aşma yüzdesi, yerleşme süresi ve kalıcı hata.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  const wn = 1.6;
  const z = 0.22 + 0.42 * (0.5 + 0.5 * Math.sin(E.clock * 0.34)); // 0.22..0.64 canlı
  const tMax = 8;
  const ts = [], ys = []; const resp = secondOrderStep(z, wn, tMax, 400);
  const m = stepMetrics(resp.ts, resp.ys, 1);
  const wd = wn * Math.sqrt(1 - z * z), M = 100 * Math.exp(-Math.PI * z / Math.sqrt(1 - z * z));
  // ---- SOL: büyük grafik
  const g = chart(E, { x: 80, y: 180, w: 920, h: 500, xMin: 0, xMax: tMax, yMin: 0, yMax: 1.75, xTicks: 8, yTicks: 5, title: 'BASAMAK CEVABI VE ÖLÇÜLERİ  (ωn = 1,6 rad/s)', xLabel: 'zaman (sn)', yLabel: 'y(t)', padT: 48, padB: 52, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  // ±%2 bandı
  c.save(); c.fillStyle = withAlpha(good, 0.1); c.fillRect(g.px0, g.my(1.02), g.pw, g.my(0.98) - g.my(1.02)); c.restore();
  D.text(c, '±%2 bandı', g.px1 - 10, g.my(1.02) - 8, { size: 14, family: 'mono', weight: 600, color: good, align: 'right' });
  refY(E, g, 1.0, 'rgba(255,255,255,0.4)', 'son değer', { dash: [5, 7] });
  const pts = resp.ts.map((t, i) => [t, resp.ys[i]]);
  area(E, g, pts, a, { alpha: 0.14 });
  series(E, g, pts, a, { lw: 4, glow: 14 });
  // tepe noktası
  const px = g.mx(m.tPeak), py = g.my(m.peak);
  D.circle(c, px, py, 8, { fill: bad, stroke: '#fff', lw: 2 });
  D.line(c, px, py, px, g.my(1), { color: withAlpha(bad, 0.75), lw: 2, dash: [4, 4] });
  D.text(c, `tepe ${fmt(m.peak, 3)}`, px + 12, py - 12, { size: 16, family: 'mono', weight: 600, color: bad });
  D.text(c, `aşma %${fmt(M, 1)}`, px + 12, py + 12, { size: 16, family: 'mono', weight: 600, color: bad });
  D.text(c, `tp ≈ ${fmt(m.tPeak, 2)} sn`, px + 12, py + 34, { size: 14.5, family: 'mono', weight: 600, color: warn });
  // yükselme %10–%90
  if (m.rise) {
    let t10 = null, t90 = null;
    for (let i = 0; i < resp.ys.length; i++) { if (t10 === null && resp.ys[i] >= 0.1) t10 = resp.ts[i]; if (t90 === null && resp.ys[i] >= 0.9) { t90 = resp.ts[i]; break; } }
    D.line(c, g.mx(t10), g.my(0.1), g.mx(t90), g.my(0.9), { color: withAlpha(a2, 0.75), lw: 2.4, dash: [6, 5] });
    D.circle(c, g.mx(t10), g.my(0.1), 5, { fill: a2 }); D.circle(c, g.mx(t90), g.my(0.9), 5, { fill: a2 });
  }
  // yerleşme
  if (m.settling > 0 && m.settling < tMax) {
    refX(E, g, m.settling, withAlpha(good, 0.65), null, { dash: [5, 6] });
    D.text(c, `ts ≈ ${fmt(m.settling, 2)} sn`, Math.min(g.px1 - 130, g.mx(m.settling) + 10), g.my(0.2), { size: 16, family: 'mono', weight: 600, color: good });
  }
  // canlı imleç
  const tc = mod(E.clock * 0.32, 1) * tMax;
  cursor(E, g, tc, [{ fn: (x) => { const i = clamp(Math.round(x / tMax * 400), 0, 400); return resp.ys[i]; }, color: a, clamp: [0, 1.75] }], { color: a2, label: `t=${fmt(tc, 2)} sn` });

  // ---- SAĞ: canlı ζ ve formüller
  const rx = 1024, rw = 496;
  panel(E, rx, 180, rw, 126);
  pTitle(E, rx + 22, 212, 'CANLI SÖNÜM ORANI', warn);
  D.text(c, `ζ = ${fmt(z, 3)}`, rx + 22, 272, { size: 48, family: 'display', weight: 600, color: '#f6f9fe' });
  D.text(c, `ωn = 1,6 rad/s · ωd = ${fmt(wd, 2)} rad/s`, rx + 24, 292, { size: 0.1, color: 'transparent' });
  // ζ çubuğu
  D.roundRect(c, rx + 210, 252, 260, 12, 6); c.fillStyle = 'rgba(255,255,255,0.1)'; c.fill();
  const zg = c.createLinearGradient(rx + 210, 0, rx + 470, 0); zg.addColorStop(0, bad); zg.addColorStop(0.6, warn); zg.addColorStop(1, good);
  D.roundRect(c, rx + 210, 252, 260 * clamp(z / 0.8, 0, 1), 12, 6); c.fillStyle = zg; c.fill();
  D.circle(c, rx + 210 + 260 * clamp(z / 0.8, 0, 1), 258, 9, { fill: '#fff', stroke: warn, lw: 3 });

  const fcards = [
    ['AŞMA', 'Mp = 100 · e^(−πζ/√(1−ζ²))', `%${fmt(M, 1)}`, bad],
    ['TEPE ZAMANI', 'tp = π / ωd', `${fmt(m.tPeak, 2)} sn`, warn],
    ['YERLEŞME (%2)', 'ts ≈ 4 / (ζωn)', `${fmt(m.settling, 2)} sn`, good],
  ];
  fcards.forEach((f, i) => {
    const y = 320 + i * 102;
    D.panel(c, rx, y, rw, 90, { fill: withAlpha(f[3], 0.065), stroke: withAlpha(f[3], 0.28), r: 14 });
    D.text(c, f[0], rx + 20, y + 28, { size: 14, family: 'mono', weight: 600, color: f[3], ls: 1.1 });
    D.text(c, f[1], rx + 20, y + 62, { size: 24, family: 'display', weight: 500, color: '#f2f7fe' });
    D.text(c, f[2], rx + rw - 22, y + 50, { size: 29, family: 'display', weight: 600, color: f[3], align: 'right' });
  });
  panel(E, rx, 634, rw, 114);
  pTitle(E, rx + 20, 662, 'KALICI HATA', a2);
  D.text(c, 'İkinci mertebe, iki serbest kutup, basamak referans →', rx + 20, 692, { size: 13.5, family: 'mono', color: 'rgba(214,228,246,0.68)', maxWidth: rw - 44 });
  D.text(c, 'kalıcı hata = 0  (tip 0 ama DC kazanç 1)', rx + 20, 722, { size: 19, family: 'display', weight: 600, color: good });
}

// ---------------------------------------------------------------------------
function routh(E) {
  head(E, 'Routh-Hurwitz: Kararlılık Testi', 'Kutupları bulmadan karar: ilk sütundaki işaret değişimi sayısı, sağ yarı düzlemdeki kutup sayısıdır.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // K canlı taranıyor: s³ + 6s² + 8s + K
  const K = 10 + 44 * (0.5 + 0.5 * Math.sin(E.clock * 0.36)); // 10..54
  const r1 = (48 - K) / 6; // s¹ satırı ilk eleman
  const b1 = 6, b2 = K; // s² satırı: [6, K]
  // tablo satırları: s³: [1, 8]; s²: [6, K]; s¹: [(48-K)/6, 0]; s⁰: [K, 0]
  const rows = [
    { s: 's³', c1: 1, c2: 8 },
    { s: 's²', c1: b1, c2: b2 },
    { s: 's¹', c1: r1, c2: 0 },
    { s: 's⁰', c1: K, c2: 0 },
  ];
  const signs = rows.map((r) => (Math.abs(r.c1) < 1e-9 ? 0 : r.c1 > 0 ? 1 : -1));
  let changes = 0;
  for (let i = 1; i < signs.length; i++) if (signs[i] !== 0 && signs[i - 1] !== 0 && signs[i] !== signs[i - 1]) changes++;
  const stable = changes === 0 && signs.every((s) => s !== 0);

  // ---- SOL: Routh tablosu
  const tx = 80, ty = 180, tw = 740;
  panel(E, tx, ty, tw, 380);
  pTitle(E, tx + 24, ty + 34, 'ROUTH TABLOSU — karakteristik denklem  s³ + 6s² + 8s + K = 0', a);
  // başlık
  const hx = [tx + 52, tx + 350, tx + 520, tx + 648];
  D.text(c, 'satır', hx[0], ty + 84, { size: 14.5, family: 'mono', weight: 600, color: 'rgba(210,224,244,0.55)' });
  D.text(c, '1. sütun', hx[1], ty + 84, { size: 14.5, family: 'mono', weight: 600, color: 'rgba(210,224,244,0.55)', align: 'right' });
  D.text(c, '2. sütun', hx[2], ty + 84, { size: 14.5, family: 'mono', weight: 600, color: 'rgba(210,224,244,0.55)', align: 'right' });
  D.text(c, 'işaret', hx[3], ty + 84, { size: 14.5, family: 'mono', weight: 600, color: 'rgba(210,224,244,0.55)', align: 'center' });
  rows.forEach((r, i) => {
    const y = ty + 132 + i * 58;
    const active = i === 2;
    D.roundRect(c, tx + 26, y - 36, tw - 52, 48, 10); c.fillStyle = active ? withAlpha(warn, 0.12) : 'rgba(255,255,255,0.035)'; c.fill();
    if (active) { c.strokeStyle = withAlpha(warn, 0.4); c.lineWidth = 1.4; c.stroke(); }
    D.text(c, r.s, tx + 56, y - 4, { size: 26, family: 'display', weight: 600, color: active ? warn : '#f2f7fe' });
    let c1txt;
    if (i === 2) c1txt = `(48 − K)/6 = ${fmt(r1, 2)}`;
    else if (i === 3) c1txt = fmt(K, 2);
    else c1txt = fmt(r.c1, 2);
    D.text(c, c1txt, hx[1], y - 4, { size: i === 2 ? 21 : 25, family: 'display', weight: 600, color: r.c1 > 0 ? '#f6f9fe' : bad, align: 'right' });
    D.text(c, fmt(r.c2, 2), hx[2], y - 4, { size: 24, family: 'display', weight: 500, color: 'rgba(226,238,252,0.82)', align: 'right' });
    const sg = signs[i];
    D.circle(c, hx[3], y - 12, 17, { fill: withAlpha(sg > 0 ? good : sg < 0 ? bad : 'rgba(255,255,255,0.3)', 0.16), stroke: withAlpha(sg > 0 ? good : sg < 0 ? bad : 'rgba(255,255,255,0.3)', 0.65), lw: 1.8 });
    D.text(c, sg > 0 ? '+' : sg < 0 ? '−' : '0', hx[3], y - 5, { size: 24, family: 'mono', weight: 700, color: sg > 0 ? good : sg < 0 ? bad : '#e8f1fc', align: 'center' });
  });
  D.text(c, `K = ${fmt(K, 2)}  →  s¹ satırı: (48 − K)/6 = ${fmt(r1, 2)}  ${K < 48 ? '> 0' : '< 0'}`, tx + 40, ty + 352, { size: 17, family: 'mono', weight: 600, color: r1 > 0 ? good : bad });

  // ---- SAĞ ÜST: karar
  panel(E, 844, 180, 676, 180, { fill: withAlpha(stable ? good : bad, 0.08), stroke: withAlpha(stable ? good : bad, 0.4) });
  pTitle(E, 868, 212, 'KARAR', stable ? good : bad, { size: 15 });
  D.text(c, stable ? 'KARARLI' : 'KARARSIZ', 870, 282, { size: 58, family: 'display', weight: 600, color: stable ? good : bad });
  D.text(c, `${changes} işaret değişimi → sağ yarı düzlemde ${changes} kutup`, 870, 324, { size: 22, family: 'mono', weight: 600, color: '#f2f7fe' });
  // K çubuğu
  D.roundRect(c, 870, 340, 400, 10, 5); c.fillStyle = 'rgba(255,255,255,0.1)'; c.fill();
  D.roundRect(c, 870, 340, 400 * clamp(K / 80, 0, 1), 10, 5); c.fillStyle = stable ? good : bad; c.fill();
  D.line(c, 870 + 400 * 0.6, 332, 870 + 400 * 0.6, 358, { color: warn, lw: 2.4 });
  D.text(c, 'K = 48', 870 + 400 * 0.6, 372, { size: 14, family: 'mono', weight: 600, color: warn, align: 'center' });
  D.text(c, 'kararlılık sınırı', 870 + 400 * 0.6, 388, { size: 0.1, color: 'transparent' });

  // ---- SAĞ ORTA: köklerin sanal ekseni geçişi
  const sp = complexPlane(E, { x: 844, y: 376, w: 676, h: 262, reMin: -4, reMax: 2, imMin: -4, imMax: 4, title: 'K TERFİ ETTİKÇE KUTUPLAR', reTicks: [-4, -2, 2], imTicks: [-4, -2, 2, 4], padT: 42, padB: 38, padL: 56 });
  // gerçek kök (p1) ve karmaşık çift: K=10→54: kökler: gerçek -? sol, karmaşık çift sağa kayar
  const rl = rootLocusAt([1], [1, 6, 8, 0], K);
  rl.forEach((rt) => {
    if (Math.abs(rt.im) > 1e-5 && rt.im < 0) return;
    const isR = rt.re > 1e-6;
    D.glowDot(c, sp.mx(rt.re), sp.my(rt.im), 7, isR ? bad : a2, 16, 1);
    D.circle(c, sp.mx(rt.re), sp.my(rt.im), 11, { stroke: withAlpha(isR ? bad : a2, 0.55), lw: 1.8 });
  });
  D.text(c, 'K = 48 anında çift sanal eksende: ±j2,83', 870, 606, { size: 14, family: 'mono', weight: 600, color: warn });

  // ---- SAĞ ALT: kurallar
  panel(E, 844, 652, 676, 96);
  const rules = [['1', 'Tüm katsayılar aynı işaretli olmalı'], ['2', 'Routh ilk sütunu pozitif olmalı'], ['3', 'Sıfır satır → yardımcı polinom türevi al']];
  rules.forEach((r, i) => {
    const x = 858 + i * 222;
    D.text(c, r[0], x + 14, 690, { size: 17, family: 'mono', weight: 600, color: a });
    D.text(c, r[1], x + 14, 714, { size: 13.5, weight: 500, color: 'rgba(214,228,246,0.74)', maxWidth: 204 });
  });
}

export function renderCh03(E) {
  if (E.sc === 0) firstOrder(E);
  else if (E.sc === 1) secondOrder(E);
  else if (E.sc === 2) stepMetricsScene(E);
  else routh(E);
}
