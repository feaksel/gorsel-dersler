// Bölüm 07 — Zamanla Büyüyen Hata — INS Sürüklenmesi ve Veri Yaşı (4 sahne)
import * as D from '../engine/draw.js';
import { C, TAU, clamp, lerp, ep, withAlpha, mod, metricCard } from './helpers.js';

// SAHNE 1 — Ataletsel Seyrüsefer Neden Sürüklenir? (Gerçek Fotoğraflar: Apollo IMU & Gyrocompass)
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Ataletsel Seyrüsefer Neden Sürüklenir?', 'İvmeölçer sapması çift integralle ½·b_a·t², jiroskop sapması ise yerçekimi projeksiyonuyla (1/6)g·b_g·t³ büyür.');

  D.photoCard(ctx, 'img/history/apollo-imu.webp', 80, 182, 320, 270, {
    accent: a, t, alignY: 0.45, badge: 'APOLLO IMU · MIT', caption: 'Ataletsel ölçüm birimi · CC0',
  });
  D.photoCard(ctx, 'img/history/gyrocompass.webp', 80, 474, 320, 268, {
    accent: b, t: t + 1.2, alignY: 0.45, badge: 'JİROSKOP PUSULASI', caption: 'Algonquin gyro · CC BY-SA 3.0',
  });

  // Sağ-üst: Çift integral zinciri (İvme → ∫ → Hız → ∫ → Konum)
  D.panel(ctx, 428, 182, 1092, 240, { fill: C.card, stroke: withAlpha(a, 0.3), r: 22 });
  D.text(ctx, 'ÇİFT İNTEGRAL ZİNCİRİ — KÜÇÜK SAPMANIN ZAMANLA PATLAMASI', 460, 220, { size: 12, family: 'mono', weight: 600, color: a });

  const boxes = [
    ['İVMEÖLÇER', 'b_a = 1 mg', '0,00981 m/s²', C.amber],
    ['∫ İLK İNTEGRAL', 'Δv = b_a · t', '100 s → 0,98 m/s', b],
    ['∫∫ İKİNCİ İNTEGRAL', 'Δp = ½ b_a t²', '100 s → 49,1 m!', C.rose],
  ];
  boxes.forEach(([ttl, eq, ex, col], i) => {
    const bx = 460 + i * 356, by = 246, bw = 316, bh = 148;
    D.panel(ctx, bx, by, bw, bh, { fill: D.mix('#070f1d', col, 0.1), stroke: withAlpha(col, 0.48), r: 16 });
    D.text(ctx, ttl, bx + 20, by + 32, { size: 11.5, family: 'mono', weight: 700, color: col });
    D.text(ctx, eq, bx + 20, by + 76, { size: 24, family: 'display', weight: 700, color: C.white });
    D.text(ctx, ex, bx + 20, by + 116, { size: 14, family: 'mono', weight: 600, color: C.soft });
    if (i < 2) D.arrow(ctx, bx + bw + 6, by + bh / 2, bx + bw + 34, by + bh / 2, { color: col, lw: 3, head: 10 });
  });

  // Sağ-alt: t² (ivmeölçer) ve t³ (jiroskop) büyüme grafiği
  D.panel(ctx, 428, 444, 1092, 298, { fill: C.card, stroke: withAlpha(b, 0.28), r: 22 });
  D.text(ctx, 'YARDIMSIZ INS KONUM HATASI (0 → 180 s) · TAKTİK SINIF IMU (1 mg / 1°/saat)', 460, 480, { size: 12, family: 'mono', weight: 600, color: b });
  const gx = 506, gy = 506, gw = 960, gh = 192;
  D.axes(ctx, gx, gy, gw, gh, {
    xLabel: 'SÜRE t (s)', yLabel: 'HATA (m)', gridX: 3, gridY: 3,
    xTicks: [{ p: 0.33, l: '60 s' }, { p: 0.67, l: '120 s' }, { p: 1, l: '180 s' }],
    yTicks: [{ p: 0.5, l: '100 m' }, { p: 1, l: '200 m' }],
  });
  const xs = [], yAcc = [], yGyr = [];
  for (let i = 0; i <= 60; i++) {
    const sec = i * 3;
    xs.push(sec);
    yAcc.push(0.5 * 0.00981 * sec * sec);
    yGyr.push((1 / 6) * 9.81 * (Math.PI / 180 / 3600) * sec ** 3);
  }
  const lc = D.lineChart(ctx, gx, gy, gw, gh, xs, yAcc, { xMin: 0, xMax: 180, yMin: 0, yMax: 210, color: C.amber, lw: 3, glow: 10 });
  D.lineChart(ctx, gx, gy, gw, gh, xs, yGyr, { xMin: 0, xMax: 180, yMin: 0, yMax: 210, color: a, lw: 3, glow: 10 });
  const tNow = reduced ? 120 : mod(t * 16, 180);
  D.glowDot(ctx, lc.px(tNow), lc.py(0.5 * 0.00981 * tNow * tNow), 6, C.amber, 14, 1);
  D.glowDot(ctx, lc.px(tNow), lc.py((1 / 6) * 9.81 * (Math.PI / 180 / 3600) * tNow ** 3), 6, a, 14, 1);
  D.tag(ctx, 1290, 528, '— İvmeölçer (½ b_a t²)', { color: C.amber, bg: withAlpha(C.amber, 0.14), size: 11 });
  D.tag(ctx, 1290, 560, '— Jiroskop (⅙ g b_g t³)', { color: a, bg: withAlpha(a, 0.14), size: 11 });
}

// SAHNE 2 — Rastgele Yürüyüş ve Şişen Hata Zarfı (Gerçek Fotoğraf: MEMS İvmeölçer)
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Rastgele Yürüyüş ve Şişen Hata Zarfı', 'Yardımsız INS’te 30 s, 60 s ve 120 s sonunda belirsizlik küresi sessizce büyür.');

  D.photoCard(ctx, 'img/history/accel-mems.webp', 80, 182, 290, 290, {
    accent: a, t, alignY: 0.5, badge: '3-EKSEN MEMS IMU', caption: 'MEMS ivmeölçer · CC BY 2.0',
  });
  metricCard(ctx, 80, 496, 290, 114, '30 s SONUNDA', '1σ ≈ 30 m', 'Pürüzsüz, yüksek hızlı çıktı', C.mint, 1);
  metricCard(ctx, 80, 628, 290, 114, '120 s SONUNDA', '1σ ≈ 150+ m', 'GNSS / radar düzeltmesi şart', C.rose, 1);

  // Sağ: 12 rastgele yürüyüş yörüngesi + şişen ±1σ ve ±3σ konisi
  D.panel(ctx, 398, 182, 1122, 560, { fill: C.card, stroke: withAlpha(a, 0.3), r: 22 });
  D.text(ctx, 'RASTGELE YÜRÜYÜŞ (12 GERÇEKLEŞME) VE ZAMANLA GENİŞLEYEN ±1σ / ±3σ ZARFI', 430, 222, { size: 12, family: 'mono', weight: 600, color: a });

  const gx = 468, gy = 264, gw = 995, gh = 400;
  const midY = gy + gh / 2;
  D.axes(ctx, gx, gy, gw, gh, {
    xLabel: 'YARDIMSIZ SÜRE t (s)', yLabel: 'SAPMA (m)', gridX: 4, gridY: 4, zeroY: 0.5,
    xTicks: [{ p: 0.25, l: '30 s' }, { p: 0.5, l: '60 s' }, { p: 0.75, l: '90 s' }, { p: 1, l: '120 s' }],
  });

  const progT = reduced ? 1 : clamp(mod(t * 0.12, 1.15), 0.15, 1);
  // ±3σ zarf dolgusu
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(gx, midY);
  for (let i = 0; i <= 60; i++) {
    const f = (i / 60) * progT;
    ctx.lineTo(gx + gw * f, midY - 175 * Math.pow(f, 1.15));
  }
  for (let i = 60; i >= 0; i--) {
    const f = (i / 60) * progT;
    ctx.lineTo(gx + gw * f, midY + 175 * Math.pow(f, 1.15));
  }
  ctx.closePath();
  ctx.fillStyle = withAlpha(a, 0.12); ctx.fill();
  ctx.restore();

  // ±1σ çizgileri
  [1, -1].forEach((sgn) => {
    ctx.beginPath();
    for (let i = 0; i <= 60; i++) {
      const f = (i / 60) * progT;
      const x = gx + gw * f, y = midY + sgn * 60 * Math.pow(f, 1.15);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = C.mint; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.stroke(); ctx.setLineDash([]);
  });

  // 10 deterministik random walk izi
  for (let w = 0; w < 10; w++) {
    ctx.beginPath();
    let val = 0;
    const steps = Math.max(2, Math.floor(60 * progT));
    for (let i = 0; i <= steps; i++) {
      const step = (D.rand(w * 73.1 + i * 11.7) - 0.5) * 2.1;
      val += step * (0.4 + 0.03 * i);
      const x = gx + (i / 60) * gw;
      const y = clamp(midY + val * 8.5, gy + 10, gy + gh - 10);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = withAlpha(w % 2 ? b : C.amber, 0.52); ctx.lineWidth = 1.5; ctx.stroke();
  }
  D.text(ctx, '+3σ zarfı', gx + gw - 14, gy + 26, { size: 12, family: 'mono', weight: 700, color: a, align: 'right' });
  D.text(ctx, '±1σ (ARW / VRW)', gx + gw - 14, midY - 68, { size: 12, family: 'mono', weight: 700, color: C.mint, align: 'right' });
  D.text(ctx, '84,4 dk üzeri uzun uçuşta Schuler salınımı başlar.', 430, 712, { size: 13, family: 'mono', color: C.dim });
}

// SAHNE 3 — Veri Yaşı (τ) ve Hedef Manevrasının Maliyeti
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Veri Yaşı (τ) ve Hedef Manevrasının Maliyeti', 'Gecikme τ boyunca hız hatası σ_v·τ ile doğrusal, bilinmeyen hedef manevrası ise ½·a·τ² ile KARESEL patlar!');

  const tau = reduced ? 2.5 : lerp(0.5, 4.0, 0.5 + 0.5 * Math.sin(t * 0.6));
  const eVel = 8 * tau;
  const eMan = 0.5 * 19.62 * tau * tau; // 2g manevra
  const eTot = Math.hypot(eVel, eMan);

  // Sol: Hedefin tahmin edilen düz yolu vs manevra yapan gerçek yolu
  D.panel(ctx, 80, 182, 760, 560, { fill: C.card, stroke: withAlpha(b, 0.3), r: 22 });
  D.text(ctx, 'VERİ YAŞI τ BOYUNCA İLERİ TAŞIMA (EXTRAPOLATION) SAPMASI', 114, 222, { size: 12, family: 'mono', weight: 600, color: b });

  const x0 = 150, y0 = 515, x1 = 760;
  // Ölçüm anı t₀
  D.glowDot(ctx, x0, y0, 7, b, 16, 1);
  D.text(ctx, 't₀ (Radar Ölçümü)', x0, y0 + 32, { size: 12, family: 'mono', weight: 700, color: b });

  // Düz ileri taşıma çizgisi
  const endX = lerp(x0 + 110, x1, (tau - 0.5) / 3.5);
  D.line(ctx, x0, y0, endX, y0, { color: b, lw: 2.5, dash: [6, 5] });
  D.glowDot(ctx, endX, y0, 6, b, 14, 1);
  D.text(ctx, 'Tahmin (düz yol)', endX, y0 + 28, { size: 12, family: 'mono', color: b, align: 'center' });

  // Parabolik 2g manevra yörüngesi (½ a τ²)
  const endY = y0 - (eMan / 160) * 235;
  ctx.save(); ctx.strokeStyle = C.rose; ctx.lineWidth = 3.2; ctx.shadowColor = C.rose; ctx.shadowBlur = 12;
  ctx.beginPath();
  for (let i = 0; i <= 40; i++) {
    const f = i / 40;
    ctx.lineTo(lerp(x0, endX, f), y0 - (eMan / 160) * 235 * f * f);
  }
  ctx.stroke(); ctx.restore();
  D.glowDot(ctx, endX, endY, 7, C.rose, 18, 1);
  D.text(ctx, 'Gerçek Hedef (2g)', endX, endY - 18, { size: 12.5, family: 'mono', weight: 700, color: C.rose, align: 'center' });

  // Sapma oku
  D.arrow(ctx, endX + 16, y0, endX + 16, endY, { color: C.amber, lw: 2.8, head: 10, double: true });
  D.text(ctx, `½aτ² = ${eMan.toFixed(1)} m`, endX + 28, (y0 + endY) / 2, { size: 14, family: 'mono', weight: 700, color: C.amber });

  D.tag(ctx, 460, 686, `CANLI VERİ YAŞI  τ = ${tau.toFixed(2)} s   ·   TOPLAM EK 1σ = ${eTot.toFixed(1)} m`, { color: '#07101a', bg: C.amber, size: 13, weight: 700, align: 'center' });

  // Sağ: τ = 1, 2, 3, 4 s karesel patlama tablosu
  D.panel(ctx, 870, 182, 650, 560, { fill: C.card, stroke: withAlpha(C.rose, 0.3), r: 22 });
  D.text(ctx, '2g MANEVRADA (a = 19,62 m/s²) KARESEL PATLAMA', 904, 222, { size: 12, family: 'mono', weight: 600, color: C.rose });
  const rows = [
    ['τ = 1,0 s', 8, 9.8, C.mint],
    ['τ = 2,0 s', 16, 39.2, b],
    ['τ = 3,0 s', 24, 88.3, C.amber],
    ['τ = 4,0 s', 32, 157.0, C.rose],
  ];
  rows.forEach(([lbl, v, m, col], i) => {
    const ry = 266 + i * 112;
    D.panel(ctx, 904, ry, 582, 92, { fill: 'rgba(6,11,22,0.85)', stroke: withAlpha(col, 0.4), r: 14 });
    D.text(ctx, lbl, 926, ry + 40, { size: 22, family: 'display', weight: 700, color: col });
    D.text(ctx, `Hız (σ_v·τ): ${v} m`, 926, ry + 70, { size: 12.5, family: 'mono', color: C.soft });
    D.text(ctx, `Manevra (½aτ²): ${m.toFixed(1)} m`, 1464, ry + 42, { size: 18, family: 'mono', weight: 700, color: col, align: 'right' });
    D.text(ctx, `RSS: ${Math.hypot(v, m).toFixed(1)} m`, 1464, ry + 70, { size: 12.5, family: 'mono', color: C.white, align: 'right' });
  });
}

// SAHNE 4 — Güncelleme Hızı vs. Gecikme Ödünleşimi
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Güncelleme Hızı ve Gecikme Ödünleşimi', 'En kötü veri yaşı τ_max = τ_iletim + T_güncelleme’dir: manevralı hedefte hızlı güncelleme yavaş-hassas veriyi yener.');

  const simT = reduced ? 3.2 : mod(t * 0.9, 6);
  // İki testere dişi grafiği: üstte 0.5 Hz (T=2 s), altta 2 Hz (T=0.5 s)
  const modes = [
    { title: 'SENARYO A · YAVAŞ AMA HASSAS (0,5 Hz · T_up = 2,0 s · σ₀ = 15 m)', period: 2.0, base: 15, col: C.rose, y: 182 },
    { title: 'SENARYO B · HIZLI GÜNCELLEME (2,0 Hz · T_up = 0,5 s · σ₀ = 25 m)', period: 0.5, base: 25, col: C.mint, y: 472 },
  ];
  modes.forEach((m) => {
    D.panel(ctx, 80, m.y, 1440, 266, { fill: C.card, stroke: withAlpha(m.col, 0.35), r: 20 });
    D.text(ctx, m.title, 114, m.y + 34, { size: 12.5, family: 'mono', weight: 700, color: m.col });

    const gx = 150, gy = m.y + 56, gw = 980, gh = 166;
    D.axes(ctx, gx, gy, gw, gh, { xLabel: 'ZAMAN (0 → 6 s)', yLabel: '1σ (m)', gridX: 6, gridY: 2 });
    const xs = [], ys = [];
    let maxVal = 0;
    for (let i = 0; i <= 180; i++) {
      const sec = (i / 180) * 6;
      const age = (sec % m.period) + 0.3; // 0.3 s sabit iletim gecikmesi
      const err = Math.hypot(m.base, 0.5 * 19.62 * age * age);
      if (err > maxVal) maxVal = err;
      xs.push(sec); ys.push(err);
    }
    const lc = D.lineChart(ctx, gx, gy, gw, gh, xs, ys, { xMin: 0, xMax: 6, yMin: 0, yMax: 70, color: m.col, lw: 3, glow: 10 });
    const curAge = (simT % m.period) + 0.3;
    const curErr = Math.hypot(m.base, 0.5 * 19.62 * curAge * curAge);
    D.glowDot(ctx, lc.px(simT), lc.py(curErr), 6, C.white, 16, 1);

    metricCard(ctx, 1168, m.y + 58, 320, 174, 'TEPE BELİRSİZLİK (τ_max)', `${maxVal.toFixed(1)} m`, `τ_max = ${(m.period + 0.3).toFixed(1)} s · canlı: ${curErr.toFixed(1)} m`, m.col, 1);
  });
}

export function renderCh07(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
