// Bölüm 10 — Monte Carlo Benzetimi ve Kilitlenme Olasılığı (4 sahne)
import * as D from '../engine/draw.js';
import { C, TAU, clamp, lerp, ep, withAlpha, mod, drawEllipse, gaussPair, metricCard } from './helpers.js';

// SAHNE 1 — Analitik 3σ Ne Zaman Yetmez?
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Analitik 3σ Ne Zaman Yetmez?', 'Doğrusal olmayan dinamikler, kesintili veri, manevra ve dikdörtgen pencereler dağılımı Gauss dışına taşır.');

  // Sol: Temiz simetrik Gauss elipsi vs Sağ: Gerçek çarpık / ağır kuyruklu "muz" dağılım
  D.panel(ctx, 80, 182, 700, 560, { fill: C.card, stroke: withAlpha(C.sky, 0.3), r: 22 });
  D.tag(ctx, 114, 222, 'ANALİTİK DOĞRUSAL MODEL (GAUSS)', { color: '#07101a', bg: C.sky, size: 11.5, weight: 700 });
  const c1x = 430, c1y = 456;
  drawEllipse(ctx, c1x, c1y, 170, 96, 0.25, { stroke: C.sky, fill: withAlpha(C.sky, 0.12), lw: 2.6 });
  drawEllipse(ctx, c1x, c1y, 113, 64, 0.25, { stroke: C.mint, lw: 1.8, dash: [4, 4] });
  for (let i = 0; i < 160; i++) {
    const [gx, gy] = gaussPair(i * 4.3);
    const x = gx * 52, y = gy * 30;
    const rx = x * Math.cos(-0.25) - y * Math.sin(-0.25);
    const ry = x * Math.sin(-0.25) + y * Math.cos(-0.25);
    D.circle(ctx, c1x + rx, c1y + ry, 2.5, { fill: C.sky, alpha: 0.72 });
  }
  D.text(ctx, 'Simetrik · Kapalı form · Hızlı ön tasarım', c1x, 692, { size: 14, family: 'mono', color: C.soft, align: 'center' });

  D.panel(ctx, 820, 182, 700, 560, { fill: C.card, stroke: withAlpha(C.rose, 0.4), r: 22 });
  D.tag(ctx, 854, 222, 'GERÇEK DOĞRUSAL OLMAYAN DAĞILIM (AĞIR KUYRUK)', { color: '#07101a', bg: C.rose, size: 11.5, weight: 700 });
  const c2x = 1170, c2y = 456;
  // Dikdörtgen FOV penceresi
  D.panel(ctx, c2x - 165, c2y - 125, 330, 250, { fill: 'rgba(255,255,255,0.03)', stroke: C.amber, lw: 2.2, dash: [6, 5], r: 8 });
  D.text(ctx, 'Dikdörtgen FOV', c2x + 158, c2y - 134, { size: 11, family: 'mono', color: C.amber, align: 'right' });
  // Analitik elips (hayalet)
  drawEllipse(ctx, c2x, c2y, 130, 74, 0, { stroke: withAlpha(C.sky, 0.4), lw: 1.8, dash: [4, 4] });
  // Muz + kesinti kuyruğu noktaları
  const wobble = reduced ? 0 : Math.sin(t * 1.6) * 0.12;
  for (let i = 0; i < 200; i++) {
    const [gx, gy] = gaussPair(i * 9.7 + 1);
    const outlier = i % 15 === 0 ? 2.1 : 1.0; // %6.6 veri kesintisi ağır kuyruğu!
    const ang = (gx * 0.36 + wobble) * outlier;
    const rad = 195 + gy * 24 * outlier;
    const px = c2x + Math.sin(ang) * rad;
    const py = c2y + 185 - Math.cos(ang) * rad;
    const out = Math.abs(px - c2x) > 165 || Math.abs(py - c2y) > 125;
    D.circle(ctx, clamp(px, 845, 1495), clamp(py, 265, 650), out ? 3.4 : 2.5, { fill: out ? C.rose : a, alpha: 0.85 });
  }
  D.text(ctx, 'Muz bükülmesi + veri kesintisi kuyruğu → Analitik 3σ yetersiz!', c2x, 692, { size: 13.5, family: 'mono', weight: 700, color: C.rose, align: 'center' });
}

// SAHNE 2 — Monte Carlo Yöntemi: Binlerce Sanal Koşum (Gerçek Fotoğraflar: ENIAC + Ulam)
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Monte Carlo Yöntemi: Binlerce Sanal Koşum', '1946’da Ulam ve von Neumann’ın kurduğu yöntem: her koşumda rastgele hata çekip başarı oranını saymak.');

  D.photoCard(ctx, 'img/history/ulam.webp', 80, 182, 280, 268, {
    accent: a, t, alignY: 0.25, badge: '1946 · S. ULAM', caption: 'Stanislaw Ulam · PD · Commons',
  });
  D.photoCard(ctx, 'img/history/eniac.webp', 80, 474, 280, 268, {
    accent: b, t: t + 1.2, alignY: 0.4, badge: 'ENIAC · 1947', caption: 'İlk sayısal koşumlar · PD',
  });

  // Sağ: Akış şeması + canlı koşum sayacı
  D.panel(ctx, 388, 182, 1132, 560, { fill: C.card, stroke: withAlpha(a, 0.3), r: 22 });
  D.text(ctx, 'MONTE CARLO İŞLEM HATTI (N = 10 000 BAĞIMSIZ KOŞUM)', 420, 222, { size: 12.2, family: 'mono', weight: 600, color: a });

  // 4 giriş dağılımı (sol sütun)
  const inputs = [
    ['Radar Gürültüsü', 'N(0, σ_r²)', C.sky],
    ['INS Sürüklenmesi', 'N(0, σ_INS²)', C.violet],
    ['Veri Yaşı & Kesinti', 'τ + paket kaybı', b],
    ['Hedef Manevrası', 'U(−2g, +2g)', C.rose],
  ];
  inputs.forEach(([nm, dist, col], i) => {
    const iy = 264 + i * 108;
    D.panel(ctx, 420, iy, 280, 86, { fill: 'rgba(6,11,22,0.85)', stroke: withAlpha(col, 0.42), r: 14 });
    D.text(ctx, nm, 440, iy + 34, { size: 14.5, family: 'display', weight: 700, color: C.white });
    D.text(ctx, dist, 440, iy + 62, { size: 12.5, family: 'mono', color: col });
    D.arrow(ctx, 704, iy + 43, 774, 466, { color: withAlpha(col, 0.65), lw: 2, head: 8 });
  });

  // Merkez: Sistem Simülatörü
  D.panel(ctx, 780, 356, 268, 220, { fill: D.mix('#081224', a, 0.14), stroke: a, lw: 2.4, r: 20, shadow: true });
  D.text(ctx, 'SİSTEM MODELİ', 914, 404, { size: 13, family: 'mono', weight: 700, color: a, align: 'center' });
  D.text(ctx, 'Koşum #k', 914, 456, { size: 30, family: 'display', weight: 700, color: C.white, align: 'center' });
  const runN = reduced ? 6420 : Math.floor(mod(t * 820, 9900)) + 100;
  D.text(ctx, `N = ${runN.toLocaleString('tr-TR')}`, 914, 502, { size: 22, family: 'mono', weight: 700, color: b, align: 'center' });
  D.text(ctx, 'Doğrusal olmayan fizik', 914, 542, { size: 12, family: 'mono', color: C.dim, align: 'center' });
  D.arrow(ctx, 1054, 466, 1118, 466, { color: a, lw: 3.2, head: 11 });

  // Sağ: Canlı nokta bulutu + P_lock sayacı
  const cx = 1304, cy = 446, R = 122;
  D.circle(ctx, cx, cy, R, { fill: withAlpha(a, 0.08), stroke: a, lw: 2.4 });
  let hits = 0, totalDots = 180;
  for (let i = 0; i < totalDots; i++) {
    const [gx, gy] = gaussPair(i * 5.7 + (reduced ? 0 : Math.floor(t * 2)) * 0.01);
    const r = Math.hypot(gx, gy) / 3.1;
    const hit = r <= 1;
    if (hit) hits++;
    D.circle(ctx, cx + (gx / 3.1) * R, cy - (gy / 3.1) * R, hit ? 2.4 : 3.6, { fill: hit ? C.mint : C.rose, alpha: 0.85 });
  }
  D.text(ctx, `P̂_lock = k / N = %${((hits / totalDots) * 100).toFixed(1)}`, cx, 616, { size: 18, family: 'mono', weight: 700, color: C.mint, align: 'center' });
  D.text(ctx, 'FOV içi = yeşil · FOV dışı = kırmızı', cx, 646, { size: 12, family: 'mono', color: C.dim, align: 'center' });
}

// SAHNE 3 — Örneklem Sayısı N ve Wilson Güven Aralığı
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Örneklem Sayısı N ve Kuyruk Riski', '20 koşumda %100 çıkmak %99 güven vermez — Wilson %95 güven alt sınırı hâlâ %83,9’dur!');

  D.panel(ctx, 80, 182, 1440, 392, { fill: C.card, stroke: withAlpha(b, 0.3), r: 22 });
  D.text(ctx, 'KOŞUM SAYISI N ARTTIKÇA %95 WİLSON GÜVEN ARALIĞININ DARALMASI (GERÇEK P = %99,0)', 114, 222, { size: 12.2, family: 'mono', weight: 600, color: b });

  const cases = [
    { N: 20, phat: 100.0, lo: 83.9, hi: 100.0, col: C.rose, note: '20/20 = ALDATICI!' },
    { N: 100, phat: 99.0, lo: 94.6, hi: 99.8, col: C.amber, note: 'Hâlâ ±%5 belirsiz' },
    { N: 1000, phat: 99.0, lo: 98.2, hi: 99.5, col: C.sky, note: '±%0,6 hassasiyet' },
    { N: 5000, phat: 99.0, lo: 98.68, hi: 99.24, col: C.mint, note: 'V&V kalitesi (±%0,3)' },
  ];
  const x0 = 330, wBar = 1000;
  const mapX = (pct) => x0 + ((clamp(pct, 80, 100) - 80) / 20) * wBar;

  // Dikey %99 gerçek çizgisi
  const x99 = mapX(99);
  D.line(ctx, x99, 252, x99, 536, { color: C.mint, lw: 2, dash: [5, 4] });
  D.text(ctx, 'Hedef %99', x99, 246, { size: 11.5, family: 'mono', weight: 700, color: C.mint, align: 'center' });
  [80, 85, 90, 95, 100].forEach((p) => {
    const px = mapX(p);
    D.line(ctx, px, 260, px, 536, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    D.text(ctx, `%${p}`, px, 554, { size: 11.5, family: 'mono', color: C.dim, align: 'center' });
  });

  const pulse = reduced ? 1 : 0.65 + 0.35 * Math.sin(t * 2.5);
  cases.forEach((cs, i) => {
    const ry = 286 + i * 64;
    D.text(ctx, `N = ${cs.N.toLocaleString('tr-TR')}`, 114, ry + 14, { size: 16, family: 'mono', weight: 700, color: C.white });
    const lx = mapX(cs.lo), rx = mapX(cs.hi);
    D.roundRect(ctx, lx, ry, Math.max(8, rx - lx), 18, 9);
    ctx.fillStyle = withAlpha(cs.col, 0.35); ctx.fill();
    ctx.strokeStyle = cs.col; ctx.lineWidth = 2.4; ctx.stroke();
    D.glowDot(ctx, mapX(cs.phat), ry + 9, 5.5, cs.col, 14 * pulse, 1);
    D.text(ctx, `[%${cs.lo.toFixed(1)} – %${cs.hi.toFixed(1)}]`, 1490, ry + 6, { size: 12.5, family: 'mono', weight: 700, color: cs.col, align: 'right' });
    D.text(ctx, cs.note, 1490, ry + 24, { size: 11, family: 'mono', color: C.dim, align: 'right' });
  });

  metricCard(ctx, 80, 598, 456, 144, '3 KURALI (SIFIR HATA)', 'q_üst ≈ 3 / N', 'N = 20’de 0 hata → hâlâ %15 risk olabilir!', C.rose, 1);
  metricCard(ctx, 572, 598, 456, 144, '1/√N YASASI', 'Hata ÷ 2 ⇒ N × 4', 'Örneklem hatasını yarılamak 4× koşum ister', b, 1);
  metricCard(ctx, 1064, 598, 456, 144, 'V&V ÖNERİSİ', 'N ≥ 3 000 – 10 000', 'Ortak rastgele tohum (CRN) ile kıyasla', C.mint, 1);
}

// SAHNE 4 — Analitik Elips ile Monte Carlo Çakıştırılması (V&V)
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('V&V Standardı: Analitik + Monte Carlo Çakıştırma', 'Doğrusal bölgede ikisi örtüşürse kod ve matematik doğrulanır; ayrışma gizli doğrusal olmayan fiziği yakalar.');

  // Sol: Çakışmış (Yeşil — Doğrulandı) vs Sağ: Ayrışmış (Kırmızı — Gizli Hata/Nonlineerlik!)
  D.panel(ctx, 80, 182, 700, 560, { fill: C.card, stroke: withAlpha(C.mint, 0.4), r: 22 });
  D.tag(ctx, 114, 222, 'DURUM 1 · ÖRTÜŞME = MODEL DOĞRULANDI (V&V OK)', { color: '#07101a', bg: C.mint, size: 11, weight: 700 });
  const c1x = 430, c1y = 456;
  drawEllipse(ctx, c1x, c1y, 180, 108, 0.35, { stroke: C.white, lw: 3, dash: [7, 5] });
  drawEllipse(ctx, c1x, c1y, 178, 106, 0.35, { stroke: C.mint, fill: withAlpha(C.mint, 0.1), lw: 2.2 });
  for (let i = 0; i < 220; i++) {
    const [gx, gy] = gaussPair(i * 7.1);
    const x = gx * 58, y = gy * 34;
    const rx = x * Math.cos(-0.35) - y * Math.sin(-0.35), ry = x * Math.sin(-0.35) + y * Math.cos(-0.35);
    const inside = Math.hypot(gx, gy) <= 3;
    D.circle(ctx, c1x + rx, c1y + ry, 2.3, { fill: inside ? C.mint : C.amber, alpha: 0.8 });
  }
  D.text(ctx, 'Analitik 3σ = %98,89  ≈  Monte Carlo = %98,85', c1x, 686, { size: 14, family: 'mono', weight: 700, color: C.mint, align: 'center' });

  D.panel(ctx, 820, 182, 700, 560, { fill: C.card, stroke: withAlpha(C.rose, 0.42), r: 22 });
  D.tag(ctx, 854, 222, 'DURUM 2 · AYRIŞMA = GİZLİ BİAS VEYA NONLİNEERLİK!', { color: '#07101a', bg: C.rose, size: 11, weight: 700 });
  const c2x = 1170, c2y = 456;
  drawEllipse(ctx, c2x, c2y, 175, 105, 0.35, { stroke: C.white, lw: 2.6, dash: [7, 5] });
  const drift = reduced ? 56 : 44 + 16 * Math.sin(t * 1.4);
  drawEllipse(ctx, c2x + drift, c2y - 32, 205, 120, 0.15, { stroke: C.rose, fill: withAlpha(C.rose, 0.1), lw: 2.6 });
  for (let i = 0; i < 200; i++) {
    const [gx, gy] = gaussPair(i * 11.3);
    const px = c2x + drift + gx * 64;
    const py = c2y - 32 + gy * 38;
    D.circle(ctx, clamp(px, 845, 1495), clamp(py, 260, 645), 2.4, { fill: C.rose, alpha: 0.78 });
  }
  D.arrow(ctx, c2x, c2y, c2x + drift, c2y - 32, { color: C.amber, lw: 2.6, head: 9 });
  D.text(ctx, 'Analitik %98,9  ≠  Monte Carlo %91,2 → Hemen araştır!', c2x, 686, { size: 14, family: 'mono', weight: 700, color: C.rose, align: 'center' });
}

export function renderCh10(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
