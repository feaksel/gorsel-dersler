// Bölüm 04 — Hataların Birleşimi — RSS ve Korelasyon (4 sahne)
import * as D from '../engine/draw.js';
import { C, TAU, clamp, lerp, ep, withAlpha, mod, hBar, metricCard } from './helpers.js';

// SAHNE 1 — Neden Düz Toplanmaz? Pisagor ve RSS
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Neden Düz Toplanmaz? Pisagor ve RSS', 'Bağımsız iki hata dik vektörler gibi birleşir: 30 m + 25 m = 55 m değil, √(30² + 25²) ≈ 39,1 m!');

  // Sol: Canlı dik üçgen (Pisagor geometrisi)
  D.panel(ctx, 80, 182, 740, 560, { fill: C.card, stroke: withAlpha(a, 0.3), r: 22 });
  D.text(ctx, 'BAĞIMSIZ HATALARIN PİSAGOR GEOMETRİSİ (ρ = 0)', 114, 222, { size: 12.5, family: 'mono', weight: 600, color: a });

  const ox = 220, oy = 610, sc = 11;
  const s1 = 30, s2 = 25;
  const p1 = ep(u, 0.05, 0.3), p2 = ep(u, 0.25, 0.5), p3 = ep(u, 0.45, 0.72);
  const xEnd = ox + s1 * sc * p1;
  const yEnd = oy - s2 * sc * p2;

  // Dik açı işareti
  D.panel(ctx, ox + s1 * sc - 22, oy - 22, 22, 22, { fill: 'none', stroke: 'rgba(255,255,255,0.28)', r: 0, alpha: p2 });
  // σ₁ yatay vektör
  D.arrow(ctx, ox, oy, xEnd, oy, { color: b, lw: 4, head: 12 });
  D.text(ctx, 'σ₁ = 30 m (Radar)', ox + (s1 * sc) / 2, oy + 32, { size: 15, family: 'mono', weight: 700, color: b, align: 'center', alpha: p1 });
  // σ₂ dikey vektör
  D.arrow(ctx, ox + s1 * sc, oy, ox + s1 * sc, yEnd, { color: C.violet, lw: 4, head: 12, alpha: p2 });
  D.text(ctx, 'σ₂ = 25 m', ox + s1 * sc + 16, oy - (s2 * sc) / 2, { size: 15, family: 'mono', weight: 700, color: C.violet, alpha: p2 });
  D.text(ctx, '(Platform)', ox + s1 * sc + 16, oy - (s2 * sc) / 2 + 22, { size: 12.5, family: 'mono', color: C.dim, alpha: p2 });

  // Hipotenüs: RSS
  const hx = lerp(ox, ox + s1 * sc, p3), hy = lerp(oy, oy - s2 * sc, p3);
  D.arrow(ctx, ox, oy, hx, hy, { color: a, lw: 4.5, head: 14, alpha: p3 });
  const glow = reduced ? 0 : Math.sin(t * 3) * 0.5 + 0.5;
  D.glowDot(ctx, hx, hy, 5.5 + glow * 1.5, a, 18, p3);
  D.tag(ctx, ox + 125, oy - 165, 'RSS = √(30² + 25²) = 39,1 m', { color: '#07101a', bg: a, size: 13.5, weight: 700, align: 'center', alpha: p3 });

  // Sağ: Düz toplam vs RSS çubuk kıyaslaması + varyans alanları
  D.panel(ctx, 850, 182, 670, 560, { fill: C.card, stroke: withAlpha(b, 0.28), r: 22 });
  D.text(ctx, 'TOPLANAN ŞEY STANDART SAPMA DEĞİL VARYANSTIR', 884, 222, { size: 12.5, family: 'mono', weight: 600, color: b });

  hBar(ctx, 886, 290, 594, 28, 55 / 60, C.rose, 'Düz Toplam (ρ = +1, en kötü durum)', '55,0 m', 1);
  hBar(ctx, 886, 376, 594, 28, 39.05 / 60, a, 'RSS Toplamı (ρ = 0, bağımsız)', '39,1 m (−%29)', 1);

  // Varyans denklem kutusu
  D.panel(ctx, 886, 446, 594, 128, { fill: 'rgba(5,10,20,0.85)', stroke: withAlpha(a, 0.35), r: 16 });
  D.text(ctx, 'σ₁² = 900 m² (%59)  +  σ₂² = 625 m² (%41)', 1183, 492, { size: 15, family: 'mono', weight: 700, color: C.white, align: 'center' });
  D.text(ctx, 'σ_top² = 1525 m²   ⇒   σ_top = 39,05 m', 1183, 536, { size: 17, family: 'mono', weight: 700, color: a, align: 'center' });

  D.paragraph(ctx, 'İki bağımsız rastgele hatanın ikisi birden her zaman aynı yöne uçmaz; kimi zaman biri artı, öteki eksi gider ve kısmen birbirini söndürür.', 886, 616, 594, { size: 15.5, color: C.soft });
}

// SAHNE 2 — Baskın Hata Kuralı: Bütçeyi Nereye Harcamalı?
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Baskın Hata Kuralı: Bütçeyi Nereye Harcamalı?', '100 m’lik hatanın yanına 15 m eklemek toplamı yalnızca 101,1 m yapar — küçük hatayı sıfırlamak boşa masraftır!');

  // Üst: Varyans pastası ve iki optimizasyon senaryosu
  D.panel(ctx, 80, 182, 1440, 266, { fill: C.card, stroke: withAlpha(a, 0.28), r: 22 });
  D.text(ctx, 'BAŞLANGIÇ BÜTÇESİ:  σ₁ = 100 m  +  σ₂ = 15 m  ⇒  RSS = √(10 000 + 225) = 101,12 m', 114, 222, { size: 13.5, family: 'mono', weight: 700, color: C.white });

  // Varyans payı çubuğu (%97.8 vs %2.2)
  const bx = 114, by = 258, bw = 1372, bh = 56;
  D.roundRect(ctx, bx, by, bw * 0.978, bh, 12); ctx.fillStyle = withAlpha(C.amber, 0.85); ctx.fill();
  D.roundRect(ctx, bx + bw * 0.978 + 4, by, bw * 0.022 - 4, bh, 8); ctx.fillStyle = C.sky; ctx.fill();
  D.text(ctx, 'BASKIN HATA σ₁² = 10 000 m²  (%97,8 VARYANS PAYI)', bx + bw * 0.48, by + 35, { size: 16, family: 'mono', weight: 700, color: '#07101a', align: 'center' });
  D.text(ctx, 'σ₂² = %2,2', bx + bw - 4, by + bh + 24, { size: 12.5, family: 'mono', weight: 700, color: C.sky, align: 'right' });

  // Canlı karşılaştırma çubukları
  const anim = reduced ? 1 : clamp(0.5 + 0.5 * Math.sin(t * 0.9), 0, 1);
  const sA = Math.hypot(100, lerp(15, 0, anim));
  const sB = Math.hypot(lerp(100, 70, anim), 15);
  D.text(ctx, `Canlı kıyaslama: Senaryo A → ${sA.toFixed(1)} m   |   Senaryo B → ${sB.toFixed(1)} m`, 114, 412, { size: 14, family: 'mono', weight: 700, color: a });

  // Alt iki büyük senaryo kartı
  D.panel(ctx, 80, 474, 700, 270, { fill: 'rgba(251,113,133,0.08)', stroke: withAlpha(C.rose, 0.42), r: 22 });
  D.tag(ctx, 114, 514, 'SENARYO A · VERİMSİZ HARCAMA', { color: '#07101a', bg: C.rose, size: 11.5, weight: 700 });
  D.text(ctx, 'Küçük hatayı sıfırla (15 m → 0 m)', 114, 566, { size: 24, family: 'display', weight: 600, color: C.white });
  hBar(ctx, 114, 622, 626, 22, sA / 110, C.rose, 'Toplam 1σ sonucu', `${sA.toFixed(2)} m (kazanç: −1,1 m!)`, 1);
  D.paragraph(ctx, 'Küçük bileşeni tamamen yok etmek için harcanan yüksek maliyet, toplam 3σ bütçesinde neredeyse fark edilmez.', 114, 686, 626, { size: 14.5, color: C.soft });

  D.panel(ctx, 820, 474, 700, 270, { fill: 'rgba(52,211,153,0.09)', stroke: withAlpha(a, 0.5), r: 22 });
  D.tag(ctx, 854, 514, 'SENARYO B · YÜKSEK KALDIRAÇ', { color: '#07101a', bg: a, size: 11.5, weight: 700 });
  D.text(ctx, 'Baskın hatayı %30 azalt (100 → 70 m)', 854, 566, { size: 24, family: 'display', weight: 600, color: C.white });
  hBar(ctx, 854, 622, 626, 22, sB / 110, a, 'Toplam 1σ sonucu', `${sB.toFixed(2)} m (kazanç: −29,5 m!)`, 1);
  D.paragraph(ctx, 'Aynı mühendislik çabasını baskın varyans kalemine yöneltmek tam 26 kat daha büyük sistem iyileşmesi sağlar.', 854, 686, 626, { size: 14.5, color: C.soft });
}

// SAHNE 3 — Korelasyon Farkı ve Ortak Hata İptali
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Korelasyon (ρ) ve Ortak Hata İptali', 'Aynı sensörle ölçülen hedef ve öz-platformda ortak sapma fark alınırken (−2ρσ₁σ₂) birbirini iptal eder!');

  const rho = reduced ? 0.85 : lerp(0, 0.92, 0.5 + 0.5 * Math.sin(t * 0.75));
  const driftX = (reduced ? 38 : Math.sin(t * 1.4) * 48);
  const driftY = (reduced ? -24 : Math.cos(t * 1.1) * 32);

  // Sol: Ortak sensör geometrisi (Radar → Hedef ve Platform aynı yönde kayıyor!)
  D.panel(ctx, 80, 182, 830, 560, { fill: C.card, stroke: withAlpha(a, 0.32), r: 22 });
  D.text(ctx, 'AYNI RADARLA HEM HEDEF HEM ÖZ-PLATFORM İZLEME', 114, 222, { size: 12.5, family: 'mono', weight: 600, color: a });

  const rx = 180, ry = 635;
  D.circle(ctx, rx, ry, 24, { fill: '#0b1628', stroke: b, lw: 2.5 });
  D.text(ctx, 'ORTAK RADAR', rx, ry + 42, { size: 11.5, family: 'mono', weight: 700, color: b, align: 'center' });

  // Gerçek platform ve hedef
  const pTrue = [470, 470], tTrue = [740, 320];
  const pMeas = [pTrue[0] + driftX * rho, pTrue[1] + driftY * rho];
  const tMeas = [tTrue[0] + driftX, tTrue[1] + driftY];

  // Radar ışınları
  D.line(ctx, rx, ry, pMeas[0], pMeas[1], { color: withAlpha(b, 0.3), lw: 1.6, dash: [5, 5] });
  D.line(ctx, rx, ry, tMeas[0], tMeas[1], { color: withAlpha(b, 0.3), lw: 1.6, dash: [5, 5] });

  // Ortak sapma okları (aynı yön!)
  D.arrow(ctx, pTrue[0], pTrue[1], pMeas[0], pMeas[1], { color: C.amber, lw: 2.4, head: 8 });
  D.arrow(ctx, tTrue[0], tTrue[1], tMeas[0], tMeas[1], { color: C.amber, lw: 2.4, head: 8 });

  // Göreli vektörler (gerçek vs ölçülen — neredeyse paralel ve eşit!)
  D.arrow(ctx, pTrue[0], pTrue[1], tTrue[0], tTrue[1], { color: C.mint, lw: 3, head: 10 });
  D.arrow(ctx, pMeas[0], pMeas[1], tMeas[0], tMeas[1], { color: C.white, lw: 2.4, dash: [6, 4], head: 9 });

  D.glowDot(ctx, pTrue[0], pTrue[1], 6, C.sky, 14, 1);
  D.text(ctx, 'Öz-Platform (Gerçek)', pTrue[0] - 12, pTrue[1] + 28, { size: 12, family: 'mono', color: C.sky, align: 'right' });
  D.glowDot(ctx, tTrue[0], tTrue[1], 6, C.mint, 14, 1);
  D.text(ctx, 'Hedef (Gerçek)', tTrue[0] + 12, tTrue[1] - 14, { size: 12, family: 'mono', color: C.mint });

  D.tag(ctx, 495, 686, 'ORTAK SAPMA AYNI YÖNDE → FARK VEKTÖRÜ NEREDEYSE DEĞİŞMEZ!', { color: a, bg: withAlpha(a, 0.14), border: withAlpha(a, 0.4), size: 11.5, align: 'center' });

  // Sağ: Canlı korelasyon hesaplayıcı
  const s = 50;
  const sIndep = Math.sqrt(s * s + s * s);
  const sDiff = Math.sqrt(Math.max(0, 2 * s * s * (1 - rho)));
  D.panel(ctx, 940, 182, 580, 560, { fill: C.card, stroke: withAlpha(b, 0.28), r: 22 });
  D.text(ctx, 'GÖRELİ KONUM FARKI:  σ_H = σ_P = 50 m', 974, 222, { size: 12.5, family: 'mono', weight: 600, color: b });

  metricCard(ctx, 974, 256, 512, 108, 'CANLI ORTAK-MOD KORELASYONU', `ρ = +${rho.toFixed(2)}`, 'Aynı anten hizalama + atmosfer kırılması', C.amber, 1);
  hBar(ctx, 974, 418, 512, 24, sIndep / 100, C.rose, 'Bağımsız varsayım (ρ = 0)', `${sIndep.toFixed(1)} m`, 1);
  hBar(ctx, 974, 498, 512, 24, sDiff / 100, a, 'Korelasyonlu fark: √(2σ²(1−ρ))', `${sDiff.toFixed(1)} m`, 1);

  D.panel(ctx, 974, 576, 512, 134, { fill: 'rgba(5,10,20,0.85)', stroke: withAlpha(a, 0.35), r: 16 });
  D.text(ctx, 'ORTAK HATA İPTALİ KAZANCI', 1000, 610, { size: 11.5, family: 'mono', weight: 600, color: a });
  D.text(ctx, `−%${((1 - sDiff / sIndep) * 100).toFixed(0)} daha dar göreli elips`, 1000, 654, { size: 25, family: 'display', weight: 700, color: C.white });
  D.text(ctx, 'Diferansiyel GNSS (RTK) de aynı yasayı kullanır.', 1000, 688, { size: 12.5, family: 'mono', color: C.dim });
}

// SAHNE 4 — Genel Varyans Formülü ve Sistem Uygulaması
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Genel Varyans Formülü: σ₁² + σ₂² ± 2ρσ₁σ₂', 'Toplama (+) ile çıkarma (−) işlemlerinde korelasyonun işareti tamamen zıt etki doğurur.');

  D.panel(ctx, 80, 182, 1440, 396, { fill: C.card, stroke: withAlpha(a, 0.28), r: 22 });
  D.text(ctx, 'σ₁ = 40 m,  σ₂ = 40 m  İÇİN  ρ ∈ [−1, +1]  BOYUNCA TOPLAM VE FARK EĞRİLERİ', 114, 222, { size: 12.5, family: 'mono', weight: 600, color: a });

  const gx = 160, gy = 258, gw = 1280, gh = 270;
  D.axes(ctx, gx, gy, gw, gh, {
    xLabel: 'KORELASYON ρ', yLabel: 'σ_top (m)', gridX: 4, gridY: 4,
    xTicks: [{ p: 0, l: '−1,0' }, { p: 0.25, l: '−0,5' }, { p: 0.5, l: '0 (RSS)' }, { p: 0.75, l: '+0,5' }, { p: 1, l: '+1,0' }],
    yTicks: [{ p: 0.25, l: '20 m' }, { p: 0.5, l: '40 m' }, { p: 0.75, l: '60 m' }, { p: 1, l: '80 m' }],
  });

  const xs = [], yAdd = [], ySub = [];
  for (let i = 0; i <= 80; i++) {
    const r = lerp(-1, 1, i / 80);
    xs.push(r);
    yAdd.push(Math.sqrt(Math.max(0, 3200 * (1 + r))));
    ySub.push(Math.sqrt(Math.max(0, 3200 * (1 - r))));
  }
  const lc = D.lineChart(ctx, gx, gy, gw, gh, xs, yAdd, { xMin: -1, xMax: 1, yMin: 0, yMax: 85, color: C.rose, lw: 3.2, glow: 10 });
  D.lineChart(ctx, gx, gy, gw, gh, xs, ySub, { xMin: -1, xMax: 1, yMin: 0, yMax: 85, color: a, lw: 3.2, glow: 10 });

  // Canlı tarayıcı ρ
  const curR = reduced ? 0.7 : Math.sin(t * 0.75) * 0.92;
  const vAdd = Math.sqrt(Math.max(0, 3200 * (1 + curR)));
  const vSub = Math.sqrt(Math.max(0, 3200 * (1 - curR)));
  D.line(ctx, lc.px(curR), gy, lc.px(curR), gy + gh, { color: 'rgba(255,255,255,0.28)', lw: 1.5, dash: [4, 4] });
  D.glowDot(ctx, lc.px(curR), lc.py(vAdd), 6, C.rose, 14, 1);
  D.glowDot(ctx, lc.px(curR), lc.py(vSub), 6, a, 14, 1);
  D.tag(ctx, lc.px(curR), gy + 24, `ρ = ${curR >= 0 ? '+' : ''}${curR.toFixed(2)}`, { color: '#07101a', bg: C.white, size: 11.5, weight: 700, align: 'center' });

  // Alt 3 kart
  metricCard(ctx, 80, 602, 456, 142, 'TOPLAMA (X₁ + X₂)', `${vAdd.toFixed(1)} m`, '+ρ hatayı büyütür → ρ=+1’de düz toplam (80 m)', C.rose, 1);
  metricCard(ctx, 572, 602, 456, 142, 'BAĞIMSIZ (ρ = 0)', '56,6 m (RSS)', 'Toplama ve çıkarmada aynı: √(40² + 40²)', b, 1);
  metricCard(ctx, 1064, 602, 456, 142, 'FARK / GÖRELİ (X₁ − X₂)', `${vSub.toFixed(1)} m`, '+ρ ortak hatayı iptal eder → ρ=+1’de 0 m!', a, 1);
}

export function renderCh04(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
