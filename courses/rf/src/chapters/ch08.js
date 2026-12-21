// Bölüm 08 — Yayılım ve Link Bütçesi (4 sahne)
import * as D from '../engine/draw.js';
import {
  TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, tag, arrow, glowDot,
  flowDots, fmt, photoWithCredit, hudCorners,
} from './rf-common.js';
import {
  C0, fsplDb, rainSpecificAttenuationDbKm, fresnelRadius, earthBulgeM, noiseFloorDbm, polMismatchLossDb,
} from '../data/rf-math.js';

const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// ===========================================================================
// SAHNE 1 — Friis Denklemi ve Serbest Uzay Yol Kaybı
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Friis Denklemi ve Serbest Uzay Yol Kaybı', 'FSPL = 32,44 + 20log d_km + 20log f_MHz. 2,4 GHz, 100 m → 80,0 dB; 20 dBm + 2 + 2 dBi → −56,0 dBm.');
  const cyc = mod(t * 0.055, 1);
  const distM = Math.pow(10, lerp(Math.log10(10), Math.log10(15000), cyc));
  const distKm = distM / 1000;
  const fMHz = 2400, pt = 20, gt = 2, gr = 2;
  const fspl = fsplDb(fMHz, distKm);
  const pr = pt + gt + gr - fspl;
  const lam = C0 / 2400e6;

  // Sol üst: sahne
  const P = { x: 80, y: 212, w: 840, h: 270 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'SERBEST UZAYDA YAYILAN KÜRESEL DALGA', P.x + 24, P.y + 32, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 0.8 });
  text(ctx, `d = ${distM >= 1000 ? fmt(distKm, 2) + ' km' : fmt(distM, distM < 100 ? 1 : 0) + ' m'}`, P.x + P.w - 24, P.y + 32, { size: 13, family: 'mono', weight: 600, color: '#fbbf24', align: 'right' });
  const txX = P.x + 130, rxX = P.x + P.w - 130, cy = P.y + 126;
  // anten ikonları
  line(ctx, txX, cy - 14, txX, cy + 22, { color: a, lw: 3.4 });
  circle(ctx, txX, cy - 16, 5, { fill: a });
  line(ctx, rxX, cy - 6, rxX, cy + 30, { color: b, lw: 3 }); line(ctx, rxX - 14, cy + 22, rxX + 14, cy + 22, { color: b, lw: 3 });
  text(ctx, 'Tx · 20 dBm · 2 dBi', txX, cy + 44, { size: 10.2, family: 'mono', weight: 600, color: a, align: 'center' });
  text(ctx, 'Rx · 2 dBi', rxX, cy + 50, { size: 10.2, family: 'mono', weight: 600, color: b, align: 'center' });
  // genişleyen dalga halkaları
  for (let k = 0; k < 7; k++) {
    const rp = mod(t * 0.32 + k / 7, 1);
    const rr = 16 + rp * 290;
    ctx.beginPath(); ctx.arc(txX, cy, rr, -0.75, 0.75);
    ctx.strokeStyle = withAlpha(a, (1 - rp) * 0.45); ctx.lineWidth = 2; ctx.stroke();
  }
  // hüzme konisi
  ctx.beginPath(); ctx.moveTo(txX, cy); ctx.lineTo(rxX - 16, cy - 48); ctx.lineTo(rxX - 16, cy + 48); ctx.closePath();
  ctx.fillStyle = withAlpha(a, 0.05); ctx.fill();
  // enerji noktaları
  flowDots(ctx, (s) => [lerp(txX + 12, rxX - 12, s), cy + Math.sin(s * 9 + t) * 8 * (1 - s)], t, { count: 5, speed: 0.28, size: 3.2, color: '#fff', alpha: 0.7, tail: 2 });
  // uzaklık oku
  line(ctx, txX, cy + 76, rxX, cy + 76, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  arrow(ctx, txX, cy + 76, rxX, cy + 76, { color: 'rgba(255,255,255,0.35)', lw: 1.4, head: 8, double: true });
  text(ctx, 'd', (txX + rxX) / 2, cy + 66, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(230,240,252,0.8)', align: 'center' });
  // alt okumalar
  const ro = [['FSPL', `${fmt(fspl, 2)} dB`, '#fb7185'], ['Alınan güç P_rx', `${fmt(pr, 2)} dBm`, a], ['λ (2,4 GHz)', `${fmt(lam * 100, 2)} cm`, b]];
  ro.forEach(([k, v, col], i) => {
    const bx = P.x + 24 + i * 266, by = P.y + P.h - 62;
    panel(ctx, bx, by, 250, 46, { fill: 'rgba(255,255,255,0.035)', stroke: withAlpha(col, 0.24), r: 10 });
    text(ctx, k, bx + 12, by + 28, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.55)' });
    text(ctx, v, bx + 238, by + 29, { size: 14.5, family: 'mono', weight: 600, color: col, align: 'right' });
  });

  // Sol alt: FSPL eğrileri
  const C = { x: 80, y: 498, w: 840, h: 234 };
  panel(ctx, C.x, C.y, C.w, C.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'FSPL (dB) — MESAFE VE FREKANS', C.x + 24, C.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 0.7 });
  const gx0 = C.x + 70, gx1 = C.x + C.w - 190, gy0 = C.y + 54, gy1 = C.y + C.h - 38;
  const px = (d) => gx0 + (Math.log10(d / 10) / Math.log10(20000 / 10)) * (gx1 - gx0);
  const py = (v) => gy1 - clamp((v - 40) / 110, 0, 1) * (gy1 - gy0);
  for (const d of [10, 100, 1000, 10000]) {
    line(ctx, px(d), gy0, px(d), gy1, { color: 'rgba(255,255,255,0.055)', lw: 1 });
    text(ctx, d >= 1000 ? `${d / 1000} km` : `${d} m`, px(d), gy1 + 18, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  }
  for (const v of [60, 80, 100, 120, 140]) {
    line(ctx, gx0, py(v), gx1, py(v), { color: 'rgba(255,255,255,0.055)', lw: 1 });
    text(ctx, v, gx0 - 10, py(v) + 4, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  }
  const curves = [{ f: 2400, col: a, l: '2,4 GHz' }, { f: 5800, col: b, l: '5,8 GHz' }, { f: 28000, col: '#fbbf24', l: '28 GHz' }];
  curves.forEach((c) => {
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const dKm = (10 * Math.pow(2000, i / 120)) / 1000;
      const qx = px(dKm * 1000), qy = py(fsplDb(c.f, dKm));
      if (i === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
    }
    ctx.strokeStyle = c.col; ctx.lineWidth = c.f === 2400 ? 2.8 : 2; ctx.stroke();
    const lx = gx1 + 20, ly = C.y + 70 + curves.indexOf(c) * 42;
    line(ctx, lx, ly - 4, lx + 18, ly - 4, { color: c.col, lw: 3 });
    text(ctx, c.l, lx + 26, ly, { size: 10.8, family: 'mono', weight: 600, color: c.col });
    text(ctx, `${fmt(fsplDb(c.f, distKm), 1)} dB`, lx + 26, ly + 18, { size: 10.2, family: 'mono', color: 'rgba(214,228,247,0.7)' });
  });
  line(ctx, px(distM), gy0, px(distM), gy1, { color: 'rgba(255,255,255,0.45)', lw: 1.2, dash: [4, 4] });
  curves.forEach((c) => glowDot(ctx, px(distM), py(fsplDb(c.f, distKm)), 4, c.col, 10, 1));

  // Sağ üst: foto
  photoWithCredit(ctx, 'img/history/dish.webp', 940, 212, 580, 258, 'Richard Bartz · CC BY-SA 2.5', {
    accent: a, t, alignY: 0.5, kenBurns: 0.045, badge: 'UYDU YER İSTASYONU', caption: 'Yüksek kazanç, FSPL’yi dengeler',
  });

  // Sağ alt: formüller
  const F = { x: 940, y: 488, w: 580, h: 244 };
  panel(ctx, F.x, F.y, F.w, F.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'FRIIS DENKLEMİ', F.x + 24, F.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.8 });
  text(ctx, 'P_r = P_t · G_t · G_r · (λ / 4πd)²', F.x + 24, F.y + 70, { size: 17, family: 'mono', weight: 600, color: '#f6f9fe' });
  text(ctx, 'FSPL = 32,44 + 20log d_km + 20log f_MHz', F.x + 24, F.y + 102, { size: 14.5, family: 'mono', weight: 600, color: '#fbbf24' });
  const rules = [
    ['+6 dB', 'Mesafe 2× → kayıp +6 dB'],
    ['+6 dB', 'Frekans 2× → kayıp +6 dB'],
    ['Uzak alan', 'Friis r > 2D²/λ’de geçerli'],
  ];
  rules.forEach(([k, v], i) => {
    const bx = F.x + 24 + i * 180, by = F.y + 130;
    panel(ctx, bx, by, 168, 74, { fill: 'rgba(255,255,255,0.035)', stroke: 'rgba(255,255,255,0.08)', r: 11 });
    text(ctx, k, bx + 12, by + 26, { size: 12.5, family: 'mono', weight: 700, color: i === 2 ? b : '#fbbf24' });
    text(ctx, v, bx + 12, by + 52, { size: 10, family: 'mono', color: 'rgba(214,228,247,0.74)', maxWidth: 148 });
  });
  text(ctx, '2,4 GHz · 100 m: FSPL = 32,44 − 20 + 67,60 = 80,04 dB', F.x + 24, F.y + F.h - 18, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.62)' });
  void u;
}

// ===========================================================================
// SAHNE 2 — Fresnel Bölgeleri ve Görüş Hattı
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Fresnel Bölgeleri ve Görüş Hattı', '5 km, 5,8 GHz: orta noktada ilk Fresnel yarıçapı 8,04 m, %60’ı 4,82 m. İlk bölgenin %60’ı açık olmalı.');
  const fHz = 5.8e9, dTotal = 5000, lam = C0 / fHz;
  const r1Mid = fresnelRadius(dTotal / 2, dTotal / 2, fHz); // 8.038
  const bulgeMid = earthBulgeM(2.5, 2.5);
  // Top panel: arazi kesiti
  const P = { x: 80, y: 212, w: 1440, h: 326 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'GÖRÜŞ HATTI KESİTİ  ·  f = 5,8 GHz · d = 5 km · λ = 5,17 cm', P.x + 24, P.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.7 });
  text(ctx, 'dikey ölçek abartılıdır', P.x + P.w - 24, P.y + 30, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.48)', align: 'right' });
  const txX = P.x + 120, rxX = P.x + P.w - 120, groundY = P.y + 268;
  const pxPerM = 12; // dikey: 1 m = 12 px (r1=8m → 96px)
  // zemin (hafif eğri)
  ctx.beginPath();
  for (let i = 0; i <= 160; i++) {
    const uu = i / 160, qx = lerp(txX, rxX, uu);
    const qy = groundY + 30 - Math.sin(Math.PI * uu) * (bulgeMid * pxPerM * 1.2) - 6 * Math.sin(uu * 9);
    if (i === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
  }
  ctx.lineTo(rxX, P.y + P.h - 8); ctx.lineTo(txX, P.y + P.h - 8); ctx.closePath();
  const tg = ctx.createLinearGradient(0, groundY - 20, 0, P.y + P.h);
  tg.addColorStop(0, 'rgba(52,211,153,0.22)'); tg.addColorStop(1, 'rgba(8,14,24,0.1)');
  ctx.fillStyle = tg; ctx.fill();
  // LOS hattı
  const losY = P.y + 128;
  line(ctx, txX, losY, rxX, losY, { color: 'rgba(255,255,255,0.4)', lw: 1.4, dash: [6, 5] });
  // Fresnel elips bölgeleri (x boyunca r1(u) hesapla)
  const drawZone = (mult, col, alpha, dash) => {
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const s = i / 120; const d1 = s * dTotal, d2 = (1 - s) * dTotal;
      const r = fresnelRadius(Math.max(1, d1), Math.max(1, d2), fHz) * mult * pxPerM;
      const qx = lerp(txX, rxX, s), qy = losY - r;
      if (i === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
    }
    for (let i = 120; i >= 0; i--) {
      const s = i / 120; const d1 = s * dTotal, d2 = (1 - s) * dTotal;
      const r = fresnelRadius(Math.max(1, d1), Math.max(1, d2), fHz) * mult * pxPerM;
      ctx.lineTo(lerp(txX, rxX, s), losY + r);
    }
    ctx.closePath();
    ctx.fillStyle = withAlpha(col, alpha); ctx.fill();
    if (dash) ctx.setLineDash(dash); else ctx.setLineDash([]);
    ctx.strokeStyle = withAlpha(col, 0.8); ctx.lineWidth = 1.8; ctx.stroke(); ctx.setLineDash([]);
  };
  drawZone(1.414, '#fb7185', 0.045, [4, 5]); // 2. bölge dış sınırı (√2 r1)
  drawZone(1, b, 0.10, null);
  drawZone(0.6, '#34d399', 0.16, [5, 4]);
  // engel (orta noktada ağaç/bina) — pencil of clearance
  const midX = (txX + rxX) / 2;
  const obstH = 38 * pxPerM; // 3,2 m yükseklik? engel LOS'tan 30 m aşağıda; 60% açıklığı göster
  const obstTop = losY + 62 * pxPerM; // 62 m alt? wait r1 = 8m = 96px; 60% = 58px; obstacle top at losY + 60px? Let's place obstacle top near losY + 62 px (≈ 5,2 m below LOS), which intrudes into r1 (8m) but outside 60% (4.8m)! Good illustrating 60% clearance.
  const obstTopY = losY + 0.62 * r1Mid * pxPerM; // tam %60 sınırında
  ctx.beginPath(); ctx.moveTo(midX - 46, groundY + 8); ctx.lineTo(midX - 22, obstTopY + 20); ctx.lineTo(midX - 8, obstTopY); ctx.lineTo(midX + 12, obstTopY + 10); ctx.lineTo(midX + 34, obstTopY + 34); ctx.lineTo(midX + 50, groundY + 8); ctx.closePath();
  ctx.fillStyle = 'rgba(14,22,38,0.95)'; ctx.fill(); ctx.strokeStyle = withAlpha('#fbbf24', 0.75); ctx.lineWidth = 2; ctx.stroke();
  text(ctx, 'engel', midX, obstTopY - 12, { size: 10, family: 'mono', weight: 600, color: '#fbbf24', align: 'center' });
  // anten direkleri
  [txX, rxX].forEach((ax, i) => {
    line(ctx, ax, groundY + 6, ax, losY, { color: i === 0 ? a : b, lw: 4 });
    circle(ctx, ax, losY, 6, { fill: i === 0 ? a : b });
    line(ctx, ax - 16, losY + 6, ax + 16, losY + 6, { color: i === 0 ? a : b, lw: 2 });
  });
  text(ctx, 'Tx', txX, losY - 22, { size: 11, family: 'mono', weight: 700, color: a, align: 'center' });
  text(ctx, 'Rx', rxX, losY - 22, { size: 11, family: 'mono', weight: 700, color: b, align: 'center' });
  // prob (hareketli)
  const sProbe = 0.5 + 0.42 * Math.sin(t * 0.5);
  const prX = lerp(txX + 30, rxX - 30, sProbe);
  const d1p = sProbe * dTotal, d2p = (1 - sProbe) * dTotal;
  const r1p = fresnelRadius(d1p, d2p, fHz);
  line(ctx, prX, losY - r1p * pxPerM, prX, losY + r1p * pxPerM, { color: 'rgba(255,255,255,0.4)', lw: 1.2 });
  glowDot(ctx, prX, losY, 4.5, '#fff', 12, 0.9);
  tag(ctx, clamp(prX - 96, txX, rxX - 210), P.y + 58, `r₁ = ${fmt(r1p, 2)} m · %60 = ${fmt(r1p * 0.6, 2)} m`, { color: '#07101a', bg: '#f7fafe', size: 10.2, weight: 700, upper: false, padX: 8, padY: 4 });
  // lejant
  const leg = [['1. Fresnel (r₁)', b], ['%60 açıklık', '#34d399'], ['2. Fresnel sınırı (√2 r₁)', '#fb7185']];
  leg.forEach(([l, col], i) => {
    const lx = P.x + 24 + i * 210, ly = P.y + P.h - 18;
    line(ctx, lx, ly - 4, lx + 16, ly - 4, { color: col, lw: 3 });
    text(ctx, l, lx + 22, ly, { size: 9.8, family: 'mono', color: 'rgba(220,234,250,0.78)' });
  });
  // sağ üst okuma
  panel(ctx, P.x + P.w - 360, P.y + 44, 336, 98, { fill: 'rgba(7,12,22,0.86)', stroke: withAlpha(b, 0.3), r: 13 });
  text(ctx, 'ORTA NOKTA (5 km)', P.x + P.w - 344, P.y + 66, { size: 9.8, family: 'mono', weight: 600, color: b, ls: 0.7 });
  text(ctx, `r₁ = ${fmt(r1Mid, 2)} m  ·  %60 = ${fmt(r1Mid * 0.6, 2)} m`, P.x + P.w - 344, P.y + 94, { size: 14.5, family: 'mono', weight: 600, color: '#f6f9fe' });
  text(ctx, `kabartı h = ${fmt(bulgeMid, 2)} m (k = 4/3)`, P.x + P.w - 344, P.y + 120, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.68)' });

  // Alt sol: formüller
  const F = { x: 80, y: 550, w: 700, h: 182 };
  panel(ctx, F.x, F.y, F.w, F.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.16), r: 20 });
  text(ctx, 'FRESNEL VE DÜNYA KABARTISI', F.x + 24, F.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.8 });
  text(ctx, 'r₁ = √( λ · d₁ d₂ / (d₁ + d₂) )', F.x + 24, F.y + 68, { size: 18, family: 'mono', weight: 600, color: '#f6f9fe' });
  text(ctx, 'h = d₁ d₂ / (2 k R_E)  →  k = 4/3:  h(m) ≈ 0,0589 · d₁(km)·d₂(km)', F.x + 24, F.y + 102, { size: 12.6, family: 'mono', color: '#fbbf24' });
  text(ctx, 'Örnek: d₁ = d₂ = 2,5 km → r₁ = 8,04 m, %60 = 4,82 m, h = 0,37 m', F.x + 24, F.y + 132, { size: 11.8, family: 'mono', color: 'rgba(214,228,247,0.8)' });
  text(ctx, 'Engel %60 açıklığa girerse kırınım kaybı büyür; kule yükseltilir veya röle eklenir.', F.x + 24, F.y + 158, { size: 10.8, family: 'body', weight: 500, color: 'rgba(206,222,244,0.6)' });

  // Alt sağ: açıklık göstergesi
  const B = { x: 800, y: 550, w: 720, h: 182 };
  panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(b, 0.16), r: 20 });
  text(ctx, 'AÇIKLIK ORANI VE KIRINIM', B.x + 24, B.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 0.8 });
  const bars = [['%100 açık', 'kayıp ≈ 0 dB', 1.0, '#34d399'], ['%60 açık', 'kayıp ≈ 0–1 dB', 0.6, '#7cc4ff'], ['%30 açık', 'kayıp ≈ 6–10 dB', 0.3, '#fbbf24'], ['kapalı', 'kayıp > 20 dB', 0.05, '#fb7185']];
  bars.forEach(([l, v, frac, col], i) => {
    const yy = B.y + 62 + i * 28;
    text(ctx, l, B.x + 24, yy, { size: 10.4, family: 'mono', weight: 600, color: 'rgba(222,236,250,0.82)' });
    roundRect(ctx, B.x + 126, yy - 9, 240, 9, 5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    roundRect(ctx, B.x + 126, yy - 9, Math.max(6, 240 * frac), 9, 5); ctx.fillStyle = withAlpha(col, 0.85); ctx.fill();
    text(ctx, v, B.x + 382, yy, { size: 10.4, family: 'mono', color: withAlpha(col, 0.9) });
  });
  text(ctx, 'Ilk Fresnel bölgesinin %60’ı serbest → temiz görüş hattı (ITU-R P.530 pratiği)', B.x + 24, B.y + B.h - 18, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.58)' });
  void u;
}

// ===========================================================================
// SAHNE 3 — Atmosfer, Yağmur ve Çoklu Yol
// ===========================================================================
function gasAttenDbKm(f) {
  // temsili gaz soğurma: H2O 22 GHz ve O2 60 GHz çizgileri
  return 0.015 + 0.18 / (1 + Math.pow((f - 22) / 2.5, 2)) + 15 / (1 + Math.pow((f - 60) / 4.5, 2));
}

function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Atmosfer, Yağmur ve Çoklu Yol', '28 GHz’de yağmur zayıflaması (ITU-R P.838-3): 25 mm/sa → 4,62 dB/km; 100 mm/sa → 17,69 dB/km. 60 GHz’de oksijen ≈ 15 dB/km.');
  const cyc = mod(t * 0.06, 1);
  const f = Math.pow(10, lerp(Math.log10(1), Math.log10(100), cyc));
  const gG = gasAttenDbKm(f);
  const r25 = rainSpecificAttenuationDbKm(f, 25, 'H');
  const r100 = rainSpecificAttenuationDbKm(f, 100, 'H');

  // Sol: zayıflama grafiği
  const P = { x: 80, y: 212, w: 840, h: 348 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'ÖZGÜL ZAYIFLAMA (dB/km)  ·  1–100 GHz', P.x + 24, P.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 0.7 });
  const gx0 = P.x + 70, gx1 = P.x + P.w - 150, gy0 = P.y + 60, gy1 = P.y + P.h - 44;
  const px = (ff) => gx0 + (Math.log10(ff) / 2) * (gx1 - gx0);
  const py = (v) => gy1 - clamp(Math.log10(Math.max(0.01, v) / 0.01) / Math.log10(30 / 0.01), 0, 1) * (gy1 - gy0);
  for (const ff of [1, 2, 5, 10, 20, 30, 50, 100]) {
    line(ctx, px(ff), gy0, px(ff), gy1, { color: 'rgba(255,255,255,0.055)', lw: 1 });
    text(ctx, `${ff}`, px(ff), gy1 + 18, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  }
  for (const v of [0.01, 0.1, 1, 10]) {
    line(ctx, gx0, py(v), gx1, py(v), { color: 'rgba(255,255,255,0.06)', lw: 1 });
    text(ctx, String(v).replace('.', ','), gx0 - 10, py(v) + 4, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  }
  text(ctx, 'GHz', gx1, gy1 + 34, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  const curves = [
    { fn: gasAttenDbKm, col: '#94a3b8', l: 'gaz (H₂O 22 · O₂ 60)', dash: [5, 4] },
    { fn: (ff) => rainSpecificAttenuationDbKm(ff, 25, 'H'), col: '#fb7185', l: 'yağmur 25 mm/sa' },
    { fn: (ff) => rainSpecificAttenuationDbKm(ff, 100, 'H'), col: '#f472b6', l: 'yağmur 100 mm/sa' },
  ];
  curves.forEach((c) => {
    ctx.beginPath();
    for (let i = 0; i <= 180; i++) {
      const ff = Math.pow(10, (i / 180) * 2);
      const v = c.fn(ff);
      const qx = px(ff), qy = py(v);
      if (i === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
    }
    ctx.strokeStyle = c.col; ctx.lineWidth = 2.4; if (c.dash) ctx.setLineDash(c.dash);
    ctx.stroke(); ctx.setLineDash([]);
  });
  // lejant sağ
  curves.forEach((c, i) => {
    const lx = gx1 + 14, ly = P.y + 76 + i * 44;
    line(ctx, lx, ly - 4, lx + 18, ly - 4, { color: c.col, lw: 3 });
    text(ctx, c.l, lx + 24, ly + 2, { size: 9.4, family: 'mono', weight: 600, color: 'rgba(224,236,250,0.84)' });
    text(ctx, `${fmt(c.fn(f), c.fn(f) < 1 ? 2 : 1)} dB/km`, lx + 24, ly + 20, { size: 10.2, family: 'mono', weight: 600, color: c.col });
  });
  // imleç
  const cx = px(f);
  line(ctx, cx, gy0, cx, gy1, { color: 'rgba(255,255,255,0.5)', lw: 1.2, dash: [4, 4] });
  glowDot(ctx, cx, py(gG), 4, '#94a3b8', 8, 1); glowDot(ctx, cx, py(r25), 4, '#fb7185', 10, 1); glowDot(ctx, cx, py(r100), 4, '#f472b6', 10, 1);
  tag(ctx, clamp(cx - 60, gx0, gx1 - 150), gy0 + 6, `f = ${fmt(f, f < 10 ? 2 : 1)} GHz`, { color: '#07101a', bg: '#f7fafe', size: 10.2, weight: 700, upper: false, padX: 8, padY: 4 });

  // Sağ üst: çoklu yol
  const M = { x: 920, y: 212, w: 600, h: 280 };
  panel(ctx, M.x, M.y, M.w, M.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'ÇOKLU YOL VE SÖNÜMLENME', M.x + 24, M.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 0.8 });
  const txX = M.x + 66, rxX = M.x + M.w - 66, ty = M.y + 86;
  // bina/engel
  roundRect(ctx, M.x + 250, ty + 24, 110, 78, 6); ctx.fillStyle = 'rgba(20,30,50,0.9)'; ctx.fill(); ctx.strokeStyle = 'rgba(180,200,230,0.3)'; ctx.lineWidth = 1.4; ctx.stroke();
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { ctx.fillStyle = withAlpha('#fbbf24', 0.12 + 0.1 * Math.sin(t + r + c)); ctx.fillRect(M.x + 262 + c * 22, ty + 36 + r * 15, 12, 8); }
  // direkler
  line(ctx, txX, ty, txX, M.y + M.h - 28, { color: a, lw: 3 }); circle(ctx, txX, ty, 5, { fill: a });
  line(ctx, rxX, ty, rxX, M.y + M.h - 28, { color: b, lw: 3 }); circle(ctx, rxX, ty, 5, { fill: b });
  // doğrudan yol ve yansıyan yol
  line(ctx, txX + 6, ty, rxX - 6, ty, { color: withAlpha(a, 0.6), lw: 2.2 });
  ctx.beginPath(); ctx.moveTo(txX + 6, ty); ctx.quadraticCurveTo((txX + rxX) / 2, M.y + M.h - 30, rxX - 6, ty);
  ctx.strokeStyle = withAlpha('#fbbf24', 0.7); ctx.lineWidth = 2.2; ctx.stroke();
  text(ctx, 'doğrudan yol', (txX + rxX) / 2, ty - 12, { size: 9.6, family: 'mono', color: a, align: 'center' });
  text(ctx, 'yansıyan yol', (txX + rxX) / 2 + 100, M.y + M.h - 18, { size: 9.6, family: 'mono', color: '#fbbf24', align: 'center' });
  flowDots(ctx, (s) => [lerp(txX + 6, rxX - 6, s), ty], t, { count: 4, speed: 0.35, size: 3.2, color: a, tail: 2 });
  flowDots(ctx, (s) => { const m = 1 - s; return [m * m * (txX + 6) + 2 * m * s * ((txX + rxX) / 2) + s * s * (rxX - 6), m * m * ty + 2 * m * s * (M.y + M.h - 30) + s * s * ty]; }, t, { count: 4, speed: 0.3, size: 3.2, color: '#fbbf24', tail: 2, offset: 0.25 });
  // sönümlenme eğrisi (küçük grafik)
  const mgx0 = M.x + 42, mgx1 = M.x + M.w - 28, mgy0 = M.y + 182, mgy1 = M.y + 232;
  line(ctx, mgx0, (mgy0 + mgy1) / 2, mgx1, (mgy0 + mgy1) / 2, { color: 'rgba(255,255,255,0.14)', lw: 1 });
  ctx.beginPath();
  for (let i = 0; i <= 180; i++) {
    const uu = i / 180, px2 = lerp(mgx0, mgx1, uu);
    const v = 0.5 * Math.sin(uu * 11 - t * 2.8) * Math.sin(uu * 3.1 + t * 0.7) + 0.24 * Math.sin(uu * 29 + t * 4.2);
    const py2 = (mgy0 + mgy1) / 2 + v * 20;
    if (i === 0) ctx.moveTo(px2, py2); else ctx.lineTo(px2, py2);
  }
  ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 1.8; ctx.stroke();
  text(ctx, 'alınan seviye (dB) — hızlı sönümlenme', mgx0, mgy0 - 4, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  text(ctx, 'Rayleigh / Rician dağılımı · çeşitleme + marj', M.x + 24, M.y + M.h - 14, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.58)' });

  // Alt: üç kart
  const cards = [
    ['ATMOSFER', 'H₂O 22 GHz, O₂ 60 GHz soğurma çizgileri. Kısa menzilli bağlantı 60 GHz’de avantajlı.', '#94a3b8'],
    ['YAĞMUR — ITU-R P.838-3', '28 GHz yatay pol: 25 mm/sa → 4,62 dB/km · 100 mm/sa → 17,69 dB/km. mmWave kısa menzil + marj.', '#fb7185'],
    ['ÇOKLU YOL', 'Yansımalar sönümlenme (fading) yaratır. Mekân/frekans çeşitlemesi ve 15–30 dB marj kullanılır.', b],
  ];
  cards.forEach(([ti, sub, col], i) => {
    const x = 80 + i * 488, y = 580, w = 470, h = 152;
    panel(ctx, x, y, w, h, { fill: D.mix('#08101d', col, 0.055), stroke: withAlpha(col, 0.22), r: 16 });
    roundRect(ctx, x + 18, y + 18, 4, 26, 2); ctx.fillStyle = col; ctx.fill();
    text(ctx, ti, x + 32, y + 35, { size: 10.4, family: 'mono', weight: 700, color: col, ls: 0.4 });
    D.paragraph(ctx, sub, x + 22, y + 66, w - 44, { size: 11.8, weight: 500, color: 'rgba(214,228,247,0.76)', lh: 1.5, maxLines: 4 });
  });
  void u;
}

// ===========================================================================
// SAHNE 4 — Link Bütçesi ve Polarizasyon
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Link Bütçesi ve Polarizasyon', '3,5 GHz, 1 km: FSPL 103,3 dB; 30 dBm + 12 dBi − 2 dB → P_rx = −63,3 dBm. N = −87 dBm → SNR 23,7 dB.');
  const fMHz = 3500, dKm = 1, pt = 30, gt = 12, ltx = 2, gr = 0, lrx = 0;
  const fspl = fsplDb(fMHz, dKm);
  const pr = pt + gt - ltx - fspl + gr - lrx;
  const noise = noiseFloorDbm(100e6, 7);
  const snr = pr - noise;
  const margin = snr - 10;
  const cycle = mod(t * 0.12, 1);
  const reveal = clamp(cycle * 1.8, 0, 1);
  // Sol: bütçe şelalesi
  const P = { x: 80, y: 212, w: 880, h: 508 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'LINK BÜTÇESİ  ·  3,5 GHz · 1 km · B = 100 MHz · NF = 7 dB', P.x + 24, P.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.6 });
  const axL = P.x + 380, axR = P.x + P.w - 110, vMin = -110, vMax = 50;
  const bx = (v) => axL + ((v - vMin) / (vMax - vMin)) * (axR - axL);
  // eksen
  for (let v = -100; v <= 40; v += 20) {
    line(ctx, bx(v), P.y + 56, bx(v), P.y + P.h - 52, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    text(ctx, `${v > 0 ? '+' : ''}${v}`, bx(v), P.y + P.h - 32, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'center' });
  }
  // gürültü tabanı çizgisi
  const nx = bx(noise);
  line(ctx, nx, P.y + 48, nx, P.y + P.h - 52, { color: withAlpha('#fb7185', 0.65), lw: 1.6, dash: [5, 4] });
  text(ctx, `N = ${fmt(noise, 1)} dBm`, nx + 6, P.y + 62, { size: 10, family: 'mono', weight: 600, color: '#fb7185' });
  const stages = [
    { k: 'P_t (verici)', v: pt, d: 'çıkış', col: a },
    { k: 'G_t anten', v: pt + gt, d: '+12 dB', col: '#34d399' },
    { k: 'L_tx kayıp', v: pt + gt - ltx, d: '−2 dB', col: '#fbbf24' },
    { k: 'FSPL sonrası', v: pt + gt - ltx - fspl, d: `−${fmt(fspl, 1)} dB`, col: '#fb7185' },
    { k: 'P_rx (alınan)', v: pr, d: '+0 dB', col: b },
  ];
  stages.forEach((st, i) => {
    const yy = P.y + 94 + i * 66;
    const vis = clamp(reveal * stages.length - i, 0, 1);
    ctx.save(); ctx.globalAlpha *= 0.25 + 0.75 * vis;
    text(ctx, st.k, P.x + 24, yy + 4, { size: 11.6, family: 'body', weight: 600, color: 'rgba(226,238,252,0.86)' });
    text(ctx, st.d, P.x + 24, yy + 24, { size: 10.2, family: 'mono', color: withAlpha(st.col, 0.8) });
    // bar: vMin → v
    roundRect(ctx, axL, yy - 9, axR - axL, 18, 8); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill();
    const wbar = Math.max(6, bx(st.v) - axL);
    roundRect(ctx, axL, yy - 9, wbar, 18, 8); ctx.fillStyle = withAlpha(st.col, 0.28 + 0.5 * vis); ctx.fill();
    ctx.strokeStyle = withAlpha(st.col, 0.75); ctx.lineWidth = 1.3; ctx.stroke();
    text(ctx, `${st.v >= 0 ? '+' : '−'}${fmt(Math.abs(st.v), 1)} dBm`, axR + 12, yy + 4, { size: 12.4, family: 'mono', weight: 600, color: st.col });
    ctx.restore();
  });
  // ok yağmuru (yağmur ek kaybı 0 varsayımı)
  text(ctx, 'Not: berrak hava varsayıldı (L_rain = 0 dB). Yağmurda ek kayıp link bütçesine ayrıca düşülür.', P.x + 24, P.y + P.h - 12, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.58)' });

  // Sağ üst: SNR & marj
  const R = { x: 980, y: 212, w: 540, h: 240 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'SNR VE MARJ', R.x + 24, R.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 0.8 });
  const rows = [
    ['Alınan güç P_rx', `${fmt(pr, 1)} dBm`, b],
    ['Gürültü tabanı N', `${fmt(noise, 1)} dBm`, '#fb7185'],
    ['SNR = P_rx − N', `${fmt(snr, 1)} dB`, '#34d399'],
    ['Hedef SNR 10 dB → marj', `${fmt(margin, 1)} dB`, '#fbbf24'],
  ];
  rows.forEach(([k, v, col], i) => {
    const yy = R.y + 62 + i * 38;
    text(ctx, k, R.x + 24, yy, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.62)' });
    text(ctx, v, R.x + R.w - 24, yy, { size: 15, family: 'mono', weight: 600, color: col, align: 'right' });
  });
  // SNR bar
  const bx0 = R.x + 24, bw = R.w - 48, by = R.y + 206;
  roundRect(ctx, bx0, by - 6, bw, 10, 5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  roundRect(ctx, bx0, by - 6, bw * clamp(snr / 40, 0, 1), 10, 5); ctx.fillStyle = withAlpha('#34d399', 0.85); ctx.fill();
  line(ctx, bx0 + bw * 0.25, by - 12, bx0 + bw * 0.25, by + 10, { color: '#fbbf24', lw: 2 });
  text(ctx, '10 dB hedef', bx0 + bw * 0.25, by - 18, { size: 9, family: 'mono', color: '#fbbf24', align: 'center' });

  // Sağ alt: polarizasyon
  const Q = { x: 980, y: 470, w: 540, h: 250 };
  panel(ctx, Q.x, Q.y, Q.w, Q.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'POLARİZASYON UYUMSUZLUĞU', Q.x + 24, Q.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.8 });
  const ang = 50 * (0.5 - 0.5 * Math.cos(t * 0.4));
  const plRaw = polMismatchLossDb(ang);
  const pl = Math.abs(plRaw) < 0.005 ? 0 : plRaw;
  // iki anten çizgisi açı farkıyla
  const pcx = Q.x + 124, pcy = Q.y + 126, prad = 56;
  circle(ctx, pcx, pcy, prad + 12, { stroke: 'rgba(255,255,255,0.1)', lw: 1.2 });
  // referans (dikey) ve alıcı (dönük)
  const a1 = -Math.PI / 2, a2 = a1 + (ang * Math.PI) / 180;
  line(ctx, pcx, pcy, pcx + Math.cos(a1) * prad, pcy + Math.sin(a1) * prad, { color: a, lw: 4 });
  line(ctx, pcx, pcy, pcx + Math.cos(a2) * prad, pcy + Math.sin(a2) * prad, { color: '#fb7185', lw: 4 });
  ctx.beginPath(); ctx.arc(pcx, pcy, 36, a1, a2); ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2; ctx.stroke();
  text(ctx, `θ = ${fmt(ang, 0)}°`, pcx, pcy + prad + 28, { size: 11, family: 'mono', weight: 600, color: '#fbbf24', align: 'center' });
  text(ctx, `PL = ${fmt(pl, 2)} dB`, Q.x + 252, Q.y + 82, { size: 22, family: 'mono', weight: 600, color: '#fb7185' });
  text(ctx, 'PL = 20 log₁₀|cos θ|', Q.x + 252, Q.y + 108, { size: 12, family: 'mono', color: 'rgba(214,228,247,0.82)' });
  text(ctx, '45° → −3,0 dB · 90° → pratikte tam kayıp', Q.x + 252, Q.y + 134, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.68)' });
  text(ctx, 'Dairesel ↔ doğrusal: −3 dB · RHCP ↔ LHCP: >20 dB', Q.x + 252, Q.y + 158, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.6)', maxWidth: 270 });
  text(ctx, 'MARJ: beklenmeyen kayıplar için 15–20 dB bırakılır. Yağmur, sönümlenme, polarizasyon ve uyumsuzluk marjı yer.', Q.x + 24, Q.y + Q.h - 20, { size: 10.6, family: 'body', weight: 500, color: 'rgba(212,226,246,0.68)', maxWidth: Q.w - 48 });
  void u; void hudCorners;
}

export function renderCh08(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
