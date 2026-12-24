// Bölüm 01 — Ortalama, Varyans ve 1σ–2σ–3σ Kuralı (4 sahne)
import * as D from '../engine/draw.js';
import { C, TAU, clamp, lerp, ep, withAlpha, mod, drawBell, gaussPair, metricCard } from './helpers.js';

function drawTargetBoard(ctx, cx, cy, R, title, sub, biasX, biasY, spread, col, t, reduced) {
  D.panel(ctx, cx - R - 34, cy - R - 52, (R + 34) * 2, (R + 52) * 2 + 26, {
    fill: C.card, stroke: withAlpha(col, 0.35), r: 20,
  });
  D.text(ctx, title, cx, cy - R - 20, { size: 15, family: 'display', weight: 700, color: col, align: 'center' });
  [1, 0.72, 0.44, 0.18].forEach((f, i) => {
    D.circle(ctx, cx, cy, R * f, {
      fill: i === 3 ? withAlpha(col, 0.18) : 'rgba(255,255,255,0.02)',
      stroke: i === 3 ? col : 'rgba(255,255,255,0.16)', lw: i === 3 ? 1.8 : 1.2,
    });
  });
  D.line(ctx, cx - R - 8, cy, cx + R + 8, cy, { color: 'rgba(255,255,255,0.14)', lw: 1 });
  D.line(ctx, cx, cy - R - 8, cx, cy + R + 8, { color: 'rgba(255,255,255,0.14)', lw: 1 });

  // 18 atış noktası
  const jitter = reduced ? 0 : Math.sin(t * 2.1) * 1.4;
  for (let i = 0; i < 18; i++) {
    const [gx, gy] = gaussPair(i * 13.3 + spread * 7);
    const px = cx + biasX + gx * spread + (i % 2 ? jitter : -jitter) * 0.4;
    const py = cy + biasY + gy * spread;
    D.glowDot(ctx, px, py, 3.8, col, 10, 0.92);
  }
  // Bias vektörü
  if (Math.hypot(biasX, biasY) > 8) {
    D.arrow(ctx, cx, cy, cx + biasX, cy + biasY, { color: C.amber, lw: 2.2, head: 8 });
  }
  D.text(ctx, sub, cx, cy + R + 32, { size: 12, family: 'mono', color: C.soft, align: 'center' });
}

// SAHNE 1 — Bias ve Sigma: Hedef Tahtası Ayrımı
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Bias ve Sigma: Hedef Tahtası Ayrımı', 'Sistematik sapma (bias) kalibrasyonla silinebilir; rastgele gürültü (σ) yalnızca donanım ve filtreyle küçülür.');

  const r = 112;
  drawTargetBoard(ctx, 290, 360, r, 'Yüksek Bias · Düşük σ', 'Hassas ama kalibresiz (b = +10 cm)', 46, -38, 12, b, t, reduced);
  drawTargetBoard(ctx, 800, 360, r, 'Düşük Bias · Yüksek σ', 'Ortalama doğru ama gürültülü', 3, -2, 42, C.rose, t, reduced);
  drawTargetBoard(ctx, 1310, 360, r, 'Düşük Bias · Düşük σ', 'Kalibre + düşük gürültü (hedef)', 2, 1, 13, C.mint, t, reduced);

  // Alt karşılaştırma çubuğu
  D.panel(ctx, 80, 560, 1440, 188, { fill: C.card, stroke: withAlpha(a, 0.28), r: 20 });
  metricCard(ctx, 110, 586, 430, 136, 'SİSTEMATİK SAPMA (BİAS)', 'Doğruluk (Accuracy)', 'Kalibrasyon & hizalama ile çıkarılabilir', b, ep(u, 0.12, 0.35));
  metricCard(ctx, 585, 586, 430, 136, 'RASTGELE GÜRÜLTÜ (1σ)', 'Hassasiyet (Precision)', 'SNR artışı ve iz filtresiyle bastırılır', a, ep(u, 0.28, 0.52));
  metricCard(ctx, 1060, 586, 430, 136, 'TOPLAM HATA (RMS)', '√(bias² + σ²)', 'Bias = 0 iken RMS = 1σ olur', C.mint, ep(u, 0.45, 0.68));
}

// SAHNE 2 — Gauss Çan Eğrisi: Ortalama ve Varyans (Gerçek Arşiv Fotoğrafları: Laplace + Galton)
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Gauss Çan Eğrisi: Ortalama ve Varyans', 'Çanın tepesini ortalama (μ), genişliğini standart sapma (σ) belirler; birleşen nicelik varyanstır (σ²).');

  // Sağda tarihsel fotoğraflar (Laplace & Galton tahtası)
  D.photoCard(ctx, 'img/history/laplace.webp', 1245, 182, 275, 265, {
    accent: a, t, alignY: 0.16, badge: '1810 · LAPLACE CLT', caption: 'P.-S. Laplace · PD · Commons',
  });
  D.photoCard(ctx, 'img/history/galton.webp', 1245, 468, 275, 280, {
    accent: b, t: t + 1.2, alignY: 0.45, badge: '1873 · GALTON', caption: 'Galton tahtası · CC BY-SA 4.0',
  });

  // Sol: 3 farklı σ eğrisinin canlı karşılaştırması
  D.panel(ctx, 80, 182, 1135, 566, { fill: C.card, stroke: withAlpha(a, 0.25), r: 22 });
  D.text(ctx, 'NORMAL DAĞILIM AİLESİ:  f(x) = (1 / (σ√2π)) · exp(−(x − μ)² / (2σ²))', 112, 222, { size: 13, family: 'mono', weight: 600, color: a });

  const gx = 135, gy = 258, gw = 1020, gh = 330;
  D.axes(ctx, gx, gy, gw, gh, {
    xLabel: 'ÖLÇÜM DEĞERİ x', yLabel: 'YOĞUNLUK f(x)', gridX: 6, gridY: 3,
    xTicks: [{ p: 0.125, l: '−30' }, { p: 0.25, l: '−20' }, { p: 0.375, l: '−10' }, { p: 0.5, l: 'μ = 0' }, { p: 0.625, l: '+10' }, { p: 0.75, l: '+20' }, { p: 0.875, l: '+30' }],
  });

  const shift = reduced ? 0 : Math.sin(t * 0.75) * 4.5;
  // Dar σ=5 (yüksek hassasiyet)
  drawBell(ctx, gx, gy, gw, gh, { xMin: -40, xMax: 40, mu: 0, sig: 5.5, color: C.mint, fillAlpha: 0.15, lw: 3.0, peakScale: 1.0 });
  // Orta σ=10 (canlı nefes alan ortalama kayması)
  const { px, py } = drawBell(ctx, gx, gy, gw, gh, { xMin: -40, xMax: 40, mu: shift, sig: 10.5, color: a, fillAlpha: 0.12, lw: 2.8, peakScale: 0.58 });
  // Geniş σ=17 (gürültülü sensör)
  drawBell(ctx, gx, gy, gw, gh, { xMin: -40, xMax: 40, mu: 0, sig: 17, color: b, fillAlpha: 0.08, lw: 2.2, dash: [6, 5], peakScale: 0.36 });

  // Büküm noktaları (μ ± σ) vurgusu
  const infL = px(shift - 10.5), infR = px(shift + 10.5), infY = gy + gh - gh * 0.9 * 0.58 * Math.exp(-0.5);
  D.line(ctx, infL, infY, infR, infY, { color: a, lw: 1.8, dash: [4, 4] });
  D.glowDot(ctx, infL, infY, 5, a, 12, 1);
  D.glowDot(ctx, infR, infY, 5, a, 12, 1);
  D.text(ctx, 'büküm: μ ± 1σ', px(shift), infY - 12, { size: 12, family: 'mono', weight: 700, color: a, align: 'center' });

  // Alt kartlar
  metricCard(ctx, 112, 636, 336, 88, 'DAR ÇAN (YÜKSEK HASSASİYET)', 'σ = 5,5 m', 'σ² = 30,3 m² · sivri tepe', C.mint, 1);
  metricCard(ctx, 478, 636, 336, 88, 'ORTA ÇAN (ORTALAMA μ KAYMASI)', 'σ = 10,5 m', `μ = ${shift >= 0 ? '+' : ''}${shift.toFixed(1)} m · σ² = 110 m²`, a, 1);
  metricCard(ctx, 844, 636, 336, 88, 'GENİŞ ÇAN (GÜRÜLTÜLÜ SENSÖR)', 'σ = 17,0 m', 'σ² = 289 m² · geniş etekler', b, 1);
}

// SAHNE 3 — 68–95–99,7 Kuralı ve 3σ Sınırı
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('68–95–99,7 Kuralı ve 3σ Sınırı', '1B Gauss dağılımında ±1σ (%68,27), ±2σ (%95,45) ve ±3σ (%99,73) — tasarım zarfı neden 3σ’ya kurulur?');

  D.panel(ctx, 80, 178, 1440, 412, { fill: C.card, stroke: withAlpha(a, 0.25), r: 22 });
  const gx = 150, gy = 216, gw = 1300, gh = 310;
  const phase = reduced ? 3 : 1 + Math.floor(mod(t * 0.45, 3));
  const k1 = ep(u, 0.04, 0.22), k2 = ep(u, 0.24, 0.45), k3 = ep(u, 0.48, 0.72);

  // Kuyruklar (dışarı taşan %0,27)
  drawBell(ctx, gx, gy, gw, gh, { xMin: -4.2, xMax: 4.2, shade: [-4.2, -3], shadeColor: C.rose, shadeAlpha: 0.55, color: a, fillAlpha: 0, lw: 0 });
  drawBell(ctx, gx, gy, gw, gh, { xMin: -4.2, xMax: 4.2, shade: [3, 4.2], shadeColor: C.rose, shadeAlpha: 0.55, color: a, fillAlpha: 0, lw: 0 });
  // 3σ, 2σ, 1σ katmanlı gölgeler
  drawBell(ctx, gx, gy, gw, gh, { xMin: -4.2, xMax: 4.2, shade: [-3, 3], shadeColor: b, shadeAlpha: 0.16 + 0.1 * (phase === 3), color: a, fillAlpha: 0, lw: 0, alpha: 0.4 + 0.6 * k3 });
  drawBell(ctx, gx, gy, gw, gh, { xMin: -4.2, xMax: 4.2, shade: [-2, 2], shadeColor: a, shadeAlpha: 0.22 + 0.1 * (phase === 2), color: a, fillAlpha: 0, lw: 0, alpha: 0.4 + 0.6 * k2 });
  const { px } = drawBell(ctx, gx, gy, gw, gh, { xMin: -4.2, xMax: 4.2, shade: [-1, 1], shadeColor: C.mint, shadeAlpha: 0.30 + 0.1 * (phase === 1), color: C.white, fillAlpha: 0, lw: 3.2, glow: 14 });

  // Eksen ve sigma çizgileri
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.34)', lw: 1.8 });
  [-3, -2, -1, 0, 1, 2, 3].forEach((k) => {
    const sx = px(k);
    const col = k === 0 ? C.white : Math.abs(k) === 1 ? C.mint : Math.abs(k) === 2 ? a : b;
    D.line(ctx, sx, gy + 16, sx, gy + gh + 8, { color: withAlpha(col, k === 0 ? 0.45 : 0.65), lw: k === 0 ? 1.4 : 1.8, dash: [4, 5] });
    D.text(ctx, k === 0 ? 'μ' : `${k > 0 ? '+' : ''}${k}σ`, sx, gy + gh + 28, { size: 13.5, family: 'mono', weight: 700, color: col, align: 'center' });
  });

  // Sürekli örnek nokta taraması
  const scanX = reduced ? 1.6 : Math.sin(t * 1.3) * 3.1;
  D.glowDot(ctx, px(scanX), gy + gh - gh * 0.9 * Math.exp(-0.5 * scanX * scanX), 6, Math.abs(scanX) <= 1 ? C.mint : Math.abs(scanX) <= 2 ? a : Math.abs(scanX) <= 3 ? b : C.rose, 18, 1);

  // Alt 3 büyük kart
  metricCard(ctx, 80, 616, 456, 130, '±1σ BANDI · 1B NORMAL', '%68,27', 'Dışarı taşma: %31,73 (≈ 3’te 1 kaçırma!)', C.mint, 0.35 + 0.65 * k1);
  metricCard(ctx, 572, 616, 456, 130, '±2σ BANDI · 1B NORMAL', '%95,45', 'Dışarı taşma: %4,55 (≈ 22’de 1 kaçırma)', a, 0.35 + 0.65 * k2);
  metricCard(ctx, 1064, 616, 456, 130, '±3σ TASARIM ZARFI · 1B', '%99,73', 'Dışarı taşma: %0,27 (≈ 370’te 1 kaçırma)', b, 0.35 + 0.65 * k3);
}

// SAHNE 4 — 1σ Şartnamesinin Arkasındaki 3σ Gerçeği
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('1σ Şartnamesinin Arkasındaki 3σ Gerçeği', '“Konum hatası 1σ = 30 m” yazdığında gerçek tasarım zarfı 30 m değil, tam 90 metredir!');

  // Üst cetvel: 0 → 100 m ölçeğinde MAE, PE, 1σ, 2σ, 3σ
  D.panel(ctx, 80, 186, 1440, 326, { fill: C.card, stroke: withAlpha(b, 0.32), r: 22 });
  D.text(ctx, 'AYNI SENSÖR (1σ = 30 m, SIFIR BİAS) — BEŞ FARKLI METRİK AYNI CETVELDE', 114, 224, { size: 12.5, family: 'mono', weight: 600, color: b, ls: 1.0 });

  const bars = [
    { lbl: 'Medyan / PE50 (%50)', m: 20.2, col: C.dim, note: '0,6745σ' },
    { lbl: 'Ort. Mutlak Hata (MAE)', m: 23.9, col: C.cyan, note: '0,7979σ' },
    { lbl: 'Standart Sapma (1σ / RMS)', m: 30.0, col: C.mint, note: '%68,27 içi · %31,73 dışı!' },
    { lbl: '2σ Zarfı (%95,45)', m: 60.0, col: a, note: '2 × 30 m' },
    { lbl: '3σ Tasarım Sınırı (%99,73)', m: 90.0, col: b, note: '3 × 30 m — GERÇEK ZARF' },
  ];
  const bx = 390, maxW = 940;
  const pulse = reduced ? 0 : 0.5 + 0.5 * Math.sin(t * 3.2);
  bars.forEach((it, i) => {
    const by = 256 + i * 48;
    const al = ep(u, 0.05 + i * 0.1, 0.25 + i * 0.1);
    const w = (it.m / 100) * maxW * al;
    D.text(ctx, it.lbl, 114, by + 20, { size: 14, family: 'body', weight: 600, color: C.white });
    D.roundRect(ctx, bx, by + 4, maxW, 24, 8);
    ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    D.roundRect(ctx, bx, by + 4, Math.max(8, w), 24, 8);
    ctx.save();
    if (i === 4) { ctx.shadowColor = b; ctx.shadowBlur = 12 + 8 * pulse; }
    ctx.fillStyle = it.col; ctx.fill();
    ctx.restore();
    D.text(ctx, `${it.m.toFixed(1)} m`, bx + w + 14, by + 21, { size: 14.5, family: 'mono', weight: 700, color: it.col });
    D.text(ctx, it.note, 1485, by + 21, { size: 11.5, family: 'mono', color: C.dim, align: 'right' });
  });

  // Alt iki uyarı kartı
  D.panel(ctx, 80, 538, 700, 206, { fill: 'rgba(251,113,133,0.08)', stroke: withAlpha(C.rose, 0.45), r: 20 });
  D.tag(ctx, 112, 578, 'YANLIŞ YORUM (TUZAK)', { color: '#080b12', bg: C.rose, size: 11, weight: 700 });
  D.text(ctx, '“1σ = 30 m → hata 30 m’yi geçmez!”', 112, 632, { size: 24, family: 'display', weight: 600, color: C.white });
  D.paragraph(ctx, 'Gerçekte ölçümlerin %31,7’si (neredeyse her 3 ölçümden biri) 30 m’nin dışına çıkar. Pencereyi 30 m açarsanız sistem sahada sürekli kilit kaçırır.', 112, 668, 636, { size: 14.5, color: C.soft });

  D.panel(ctx, 820, 538, 700, 206, { fill: 'rgba(52,211,153,0.08)', stroke: withAlpha(C.mint, 0.45), r: 20 });
  D.tag(ctx, 852, 578, 'DOĞRU MÜHENDİSLİK YORUMU', { color: '#080b12', bg: C.mint, size: 11, weight: 700 });
  D.text(ctx, '“1σ = 30 m → 3σ = 90 m zarf aç!”', 852, 632, { size: 24, family: 'display', weight: 600, color: C.white });
  D.paragraph(ctx, 'Her toplantıda sorulacak ilk soru: Bu sayı MAE mi, 1σ (RMS) mi, CEP mi yoksa 3σ mı? Doğru birim ve sigma katsayısı tasarımın temelidir.', 852, 668, 636, { size: 14.5, color: C.soft });
}

export function renderCh01(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
