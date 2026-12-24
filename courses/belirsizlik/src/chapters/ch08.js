// Bölüm 08 — Kararlı Hâl Takibi ve İz Filtreleme (4 sahne)
import * as D from '../engine/draw.js';
import { C, TAU, clamp, lerp, ep, withAlpha, mod, drawEllipse, metricCard } from './helpers.js';

// SAHNE 1 — Gürültülü Konumdan Hız Hesaplamanın Felaketi
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Gürültülü Konumdan Hız Hesaplama Felaketi', 'İki gürültülü konumun farkını Δt’ye bölmek hatayı √2·σ_p / Δt oranında patlatır!');

  // Sol: 2 gürültülü konumdan çıkan çılgın eğim okları
  D.panel(ctx, 80, 182, 820, 560, { fill: C.card, stroke: withAlpha(C.rose, 0.34), r: 22 });
  D.text(ctx, 'σ_p = 30 m,  Δt = 0,5 s  →  HAM HIZ HATASI σ_v = 84,9 m/s (~305 km/s)!', 114, 222, { size: 12.2, family: 'mono', weight: 700, color: C.rose });

  const gx = 150, gy = 270, gw = 690, gh = 360;
  D.axes(ctx, gx, gy, gw, gh, { xLabel: 'ZAMAN t', yLabel: 'KONUM x(t)', gridX: 4, gridY: 3 });

  // Gerçek sabit hızlı doğru
  D.line(ctx, gx + 40, gy + gh - 70, gx + gw - 40, gy + 90, { color: C.mint, lw: 3 });
  D.text(ctx, 'Gerçek hız v = 250 m/s', gx + gw - 45, gy + 74, { size: 12.5, family: 'mono', weight: 700, color: C.mint, align: 'right' });

  // 2 yakın ölçüm (canlı gürültüyle zıplayan)
  const n1 = reduced ? -36 : Math.sin(t * 2.8) * 44;
  const n2 = reduced ? 42 : Math.cos(t * 3.3) * 44;
  const x1 = gx + 290, y1True = gy + gh - 155;
  const x2 = gx + 390, y2True = gy + gh - 190;
  D.line(ctx, x1, y1True, x1, y1True + n1, { color: C.amber, lw: 1.6, dash: [3, 3] });
  D.line(ctx, x2, y2True, x2, y2True + n2, { color: C.amber, lw: 1.6, dash: [3, 3] });
  D.glowDot(ctx, x1, y1True + n1, 7, C.rose, 16, 1);
  D.glowDot(ctx, x2, y2True + n2, 7, C.rose, 16, 1);
  // Çılgın ham türev doğrusu
  const slope = (y2True + n2 - (y1True + n1)) / (x2 - x1);
  D.line(ctx, x1 - 120, y1True + n1 - slope * 120, x2 + 120, y2True + n2 + slope * 120, { color: C.rose, lw: 2.8, dash: [6, 5] });
  D.text(ctx, 'Ham (x₂−x₁)/Δt eğimi!', x2 + 24, clamp(y2True + n2 - 14, gy + 30, gy + gh - 30), { size: 13, family: 'mono', weight: 700, color: C.rose });

  D.brace(ctx, x1, x2, gy + gh + 28, { color: a, depth: 7, label: 'Δt = 0,5 s (küçüldükçe hata patlar!)', labelDy: 24, labelSize: 12 });

  // Sağ: Δt azaldıkça σ_v patlaması vs 10 taramalı filtre
  metricCard(ctx, 930, 182, 590, 170, 'HAM TÜREV (2 ÖLÇÜM, Δt = 0,5 s)', 'σ_v = 84,9 m/s', '√2 · 30 / 0,5 — neredeyse kullanılamaz!', C.rose, 1);
  metricCard(ctx, 930, 376, 590, 170, '10 TARAMALI FİLTRE (4,5 s PENCERE)', 'σ_v = 6,6 m/s', 'En küçük kareler / Kalman ile 12,8× iyileşme!', C.mint, 1);
  metricCard(ctx, 930, 570, 590, 172, 'ALTIN İLKE', 'Türev gürültü büyütür', 'Hız kestirimi her zaman iz filtresinden alınır', a, 1);
}

// SAHNE 2 — Geçici Evre (Yakınsama) ve Kararlı Hâl (Steady-State)
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Geçici Evre ve Kararlı Hâl (Steady-State)', 'Filtre ilk 5–8 taramada yakınsayıp tabana oturur; şartnameler bu yüzden “kararlı hâlde” yazılır.');

  D.panel(ctx, 80, 182, 1440, 404, { fill: C.card, stroke: withAlpha(a, 0.28), r: 22 });
  D.text(ctx, 'İZ BAŞLATMADAN KARARLI HÂLE KOVARYANS YAKINSAMASI (TARAMA 1 → 20)', 114, 220, { size: 12.5, family: 'mono', weight: 600, color: a });

  const gx = 152, gy = 256, gw = 1280, gh = 276;
  // Geçici ve Kararlı bölge arkaplanları
  D.panel(ctx, gx, gy, gw * 0.35, gh, { fill: withAlpha(C.amber, 0.08), stroke: 'none', r: 0 });
  D.panel(ctx, gx + gw * 0.35, gy, gw * 0.65, gh, { fill: withAlpha(b, 0.07), stroke: 'none', r: 0 });
  D.line(ctx, gx + gw * 0.35, gy, gx + gw * 0.35, gy + gh, { color: b, lw: 2, dash: [6, 5] });
  D.tag(ctx, gx + gw * 0.175, gy + 24, 'GEÇİCİ EVRE (YAKINSAMA)', { color: C.amber, bg: withAlpha(C.amber, 0.16), size: 11, align: 'center' });
  D.tag(ctx, gx + gw * 0.675, gy + 24, 'KARARLI HÂL (STEADY-STATE) — ŞARTNAME BÖLGESİ', { color: b, bg: withAlpha(b, 0.16), size: 11, align: 'center' });

  D.axes(ctx, gx, gy, gw, gh, {
    xLabel: 'TARAMA SAYISI (k)', yLabel: '1σ (m)', gridX: 4, gridY: 3,
    xTicks: [{ p: 0.05, l: '1' }, { p: 0.25, l: '5' }, { p: 0.5, l: '10' }, { p: 0.75, l: '15' }, { p: 1, l: '20' }],
    yTicks: [{ p: 0.25, l: '25 m' }, { p: 0.5, l: '50 m' }, { p: 0.75, l: '75 m' }, { p: 1, l: '100 m' }],
  });

  // Ham ölçüm çizgisi (50 m)
  const yRaw = gy + gh * 0.5;
  D.line(ctx, gx, yRaw, gx + gw, yRaw, { color: 'rgba(255,255,255,0.28)', lw: 1.5, dash: [4, 4] });
  D.text(ctx, 'Ham radar ölçümü (50 m)', gx + gw - 12, yRaw - 10, { size: 11.5, family: 'mono', color: C.dim, align: 'right' });

  // Testere dişi yakınsama eğrisi
  const xs = [], ys = [];
  let p = 95;
  for (let k = 1; k <= 20; k++) {
    xs.push(k); ys.push(p); // güncelleme öncesi
    const pPost = Math.max(26, p * 0.62 + 8);
    xs.push(k + 0.02); ys.push(pPost);
    p = Math.hypot(pPost, 16); // tahmin şişmesi
  }
  const lc = D.lineChart(ctx, gx, gy, gw, gh, xs, ys, { xMin: 1, xMax: 20, yMin: 0, yMax: 100, color: a, lw: 3, glow: 12 });
  const kNow = reduced ? 13 : lerp(1, 20, mod(t * 0.14, 1));
  const idx = clamp(Math.floor((kNow - 1) * 2), 0, ys.length - 1);
  D.glowDot(ctx, lc.px(xs[idx]), lc.py(ys[idx]), 6.5, b, 18, 1);

  metricCard(ctx, 80, 610, 456, 134, 'TARAMA 1–2 (İZ BAŞLATMA)', 'σ ≈ 60–95 m', 'Hız henüz öğrenilmedi — şartname burada aranmaz', C.amber, 1);
  metricCard(ctx, 572, 610, 456, 134, 'KARARLI HÂL TABANI', 'σ_ss ≈ 28 m', 'Ham 50 m gürültü %44 bastırıldı', b, 1);
  metricCard(ctx, 1064, 610, 456, 134, 'TİD ŞARTNAME KURALI', '“Kararlı Hâlde”', 'Yakınsama süresi (örn. 5 s) açıkça yazılır', a, 1);
}

// SAHNE 3 — Kovaryans Döngüsü: Tahmin Şişer, Güncelleme Daralır (Gerçek Fotoğraf: Rudolf Kalman)
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Kalman Kovaryans Döngüsü: Şişer & Daralır', 'Tahmin adımında model elipsi şişirir (+Q); güncellemede yeni ölçüm elipsi daraltır (P⁺ < min(P⁻, R)).');

  D.photoCard(ctx, 'img/history/kalman.webp', 80, 182, 280, 310, {
    accent: a, t, alignY: 0.25, badge: '1960 · R. KÁLMÁN', caption: 'Rudolf E. Kálmán · CC BY-SA',
  });
  metricCard(ctx, 80, 516, 280, 226, '1/√N BASTIRMA', '9 ölçüm → σ/3', 'Kalman bunu hareketli hedefe özyinelemeli uygular', b, 1);

  // Sağ: 3 görsel adım (Tahmin Elipsi + Ölçüm Elipsi → Füzyon Sonrası Dar Elips)
  D.panel(ctx, 388, 182, 1132, 560, { fill: C.card, stroke: withAlpha(a, 0.3), r: 22 });
  D.text(ctx, 'TEK BİR KALMAN DÖNGÜSÜNDE İKİ ELİPSİN KESIŞİMİ', 420, 222, { size: 12.5, family: 'mono', weight: 600, color: a });

  const pulse = reduced ? 0.6 : 0.5 + 0.5 * Math.sin(t * 1.6);
  // 1) Tahmin (Şişmiş)
  const c1 = [580, 438];
  drawEllipse(ctx, c1[0], c1[1], 108 + pulse * 14, 72 + pulse * 8, 0.25, { stroke: C.amber, fill: withAlpha(C.amber, 0.14), lw: 2.6 });
  D.glowDot(ctx, c1[0], c1[1], 5, C.amber, 12, 1);
  D.text(ctx, '1. TAHMİN (P⁻ = FPFᵀ + Q)', c1[0], 568, { size: 13, family: 'mono', weight: 700, color: C.amber, align: 'center' });
  D.text(ctx, 'σ⁻ = 40 m (ŞİŞER)', c1[0], 592, { size: 12.5, family: 'mono', color: C.soft, align: 'center' });

  D.text(ctx, '+', 748, 444, { size: 36, family: 'display', weight: 700, color: C.dim, align: 'center' });

  // 2) Yeni Ölçüm (R)
  const c2 = [920, 438];
  drawEllipse(ctx, c2[0], c2[1], 88, 52, -0.55, { stroke: a, fill: withAlpha(a, 0.14), lw: 2.6 });
  D.glowDot(ctx, c2[0], c2[1], 5, a, 12, 1);
  D.text(ctx, '2. YENİ ÖLÇÜM (R)', c2[0], 568, { size: 13, family: 'mono', weight: 700, color: a, align: 'center' });
  D.text(ctx, 'σ_ölç = 30 m', c2[0], 592, { size: 12.5, family: 'mono', color: C.soft, align: 'center' });

  D.arrow(ctx, 1052, 438, 1112, 438, { color: b, lw: 3.4, head: 12 });

  // 3) Güncelleme (İkisinden de dar!)
  const c3 = [1310, 438];
  drawEllipse(ctx, c3[0], c3[1], 108, 72, 0.25, { stroke: withAlpha(C.amber, 0.28), lw: 1.4, dash: [4, 4] });
  drawEllipse(ctx, c3[0], c3[1], 88, 52, -0.55, { stroke: withAlpha(a, 0.28), lw: 1.4, dash: [4, 4] });
  drawEllipse(ctx, c3[0], c3[1], 54, 40, -0.15, { stroke: b, fill: withAlpha(b, 0.28), lw: 3.2, glow: 16 });
  D.glowDot(ctx, c3[0], c3[1], 5.5, C.white, 14, 1);
  D.text(ctx, '3. GÜNCELLEME (P⁺)', c3[0], 568, { size: 13, family: 'mono', weight: 700, color: b, align: 'center' });
  D.text(ctx, 'σ⁺ = 24 m (DARALIR!)', c3[0], 592, { size: 13, family: 'mono', weight: 700, color: C.white, align: 'center' });

  D.panel(ctx, 424, 636, 1060, 74, { fill: 'rgba(5,10,20,0.86)', stroke: withAlpha(b, 0.35), r: 14 });
  D.text(ctx, '1B Örnek:  K = 1600 / (1600 + 900) = 0,64   ⇒   P⁺ = (1 − 0,64)·1600 = 576 m²  (σ⁺ = 24,0 m < 30 m < 40 m)', 954, 678, { size: 14, family: 'mono', weight: 600, color: b, align: 'center' });
}

// SAHNE 4 — Manevra İkilemi: Proses Gürültüsü Q vs. Ölçüm R
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Manevra İkilemi: Q ve R Ödünleşimi', 'Ağır filtre (küçük Q) düz uçuşta süperdir ama hedef keskin dönünce geride kalır (lag); IMM bunu çözer.');

  D.panel(ctx, 80, 182, 1030, 560, { fill: C.card, stroke: withAlpha(a, 0.28), r: 22 });
  D.text(ctx, 'ANİ MANEVRADA İKİ FİLTRENİN KARŞILAŞTIRMASI (ÜSTTEN GÖRÜNÜM)', 114, 222, { size: 12.5, family: 'mono', weight: 600, color: a });

  const progPath = reduced ? 0.92 : clamp(mod(t * 0.16, 1.15), 0.15, 1);
  const ptsTrue = [], ptsHeavy = [], ptsAgile = [];
  for (let i = 0; i <= 80; i++) {
    const f = i / 80;
    const x = 140 + f * 890;
    // f < 0.42 düz uçuş, sonra sert yukarı dönüş
    const yTrue = f < 0.42 ? 560 : 560 - 260 * Math.pow((f - 0.42) / 0.58, 1.65);
    const yHeavy = f < 0.42 ? 560 + Math.sin(i * 0.5) * 4 : 560 - 260 * Math.pow(Math.max(0, (f - 0.50) / 0.58), 1.75);
    const yAgile = yTrue + (D.rand(i * 19.3) - 0.5) * 28;
    ptsTrue.push([x, yTrue]); ptsHeavy.push([x, yHeavy]); ptsAgile.push([x, yAgile]);
  }
  const nDraw = Math.max(2, Math.floor(80 * progPath));
  const drawPoly = (pts, col, lw, dash = null) => {
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    for (let i = 0; i <= nDraw; i++) { if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]); else ctx.lineTo(pts[i][0], pts[i][1]); }
    ctx.stroke(); ctx.restore();
  };
  drawPoly(ptsTrue, C.white, 3.2);
  drawPoly(ptsAgile, b, 2.2);
  drawPoly(ptsHeavy, C.rose, 3, [6, 4]);

  // Lag oku (son noktada)
  if (nDraw > 52) {
    const ptT = ptsTrue[nDraw], ptH = ptsHeavy[nDraw];
    D.arrow(ctx, ptT[0], ptT[1], ptH[0], ptH[1], { color: C.amber, lw: 2.8, head: 9, double: true });
    D.tag(ctx, ptH[0] - 96, (ptT[1] + ptH[1]) / 2, 'LAG (GECİKME)', { color: '#07101a', bg: C.amber, size: 11, weight: 700, align: 'center' });
  }
  D.glowDot(ctx, ptsTrue[nDraw][0], ptsTrue[nDraw][1], 6, C.white, 16, 1);
  D.text(ctx, 'Manevra Başlangıcı', 140 + 0.42 * 890, 606, { size: 12, family: 'mono', color: C.amber, align: 'center' });
  D.line(ctx, 140 + 0.42 * 890, 260, 140 + 0.42 * 890, 586, { color: withAlpha(C.amber, 0.3), lw: 1.4, dash: [4, 5] });

  // Lejant
  D.tag(ctx, 140, 692, '— Gerçek Hedef', { color: C.white, bg: 'rgba(255,255,255,0.08)', size: 11.5 });
  D.tag(ctx, 320, 692, '-- Ağır Filtre (Küçük Q: Düzde temiz, dönüşte LAG!)', { color: C.rose, bg: withAlpha(C.rose, 0.14), size: 11.5 });
  D.tag(ctx, 740, 692, '— Çevik Filtre (Büyük Q)', { color: b, bg: withAlpha(b, 0.14), size: 11.5 });

  metricCard(ctx, 1136, 182, 384, 170, 'KÜÇÜK Q / R', 'Düşük Gürültü · Yüksek Lag', 'e_lag = a · T² / β (manevrada kopar)', C.rose, 1);
  metricCard(ctx, 1136, 376, 384, 170, 'BÜYÜK Q / R', 'Hızlı Tepki · Gürültülü İz', 'Düz uçuşta elips gereksiz geniş kalır', b, 1);
  metricCard(ctx, 1136, 570, 384, 172, 'MODERN ÇÖZÜM: IMM', 'Çoklu Model Filtre', 'Düz + manevra modellerini olasılıkla karıştırır', a, 1);
}

export function renderCh08(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
