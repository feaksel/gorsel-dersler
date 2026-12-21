// Bölüm 08 — Olasılık ve Durum Kestirimi (5 sahne)
import * as D from '../engine/draw.js';
import { C, TAU, clamp, lerp, ep, withAlpha, mod, rand, fmt, fmtSigned, tag, panelTitle, gauss, ellipsePx, blockArrow, readoutBox } from './kit.js';

// ---------- Sahne 1: Belirsizliği Sayıyla Konuşmak ----------
function scene1(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Belirsizliği Sayıyla Konuşmak', 'Her kestirim bir ortalama ve bir belirsizlik taşır. Gauss çan eğrisinin ±1σ, ±2σ, ±3σ aralıkları sırasıyla %68,3, %95,4 ve %99,7 olasılığı kapsar.');

  const L = { x: 44, y: 196, w: 760, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'TEK BOYUTLU GAUSS: N(μ, σ²)', a);
  const cx = L.x + 380, baseY = L.y + 330, sigmaPx = 78, peak = 190;
  // bölgeli dolgular
  const fillBand = (k0, k1, col, alpha) => {
    ctx.save(); ctx.beginPath(); ctx.moveTo(cx + k0 * sigmaPx, baseY);
    for (let i = 0; i <= 60; i++) {
      const z = k0 + (k1 - k0) * (i / 60);
      ctx.lineTo(cx + z * sigmaPx, baseY - peak * Math.exp(-0.5 * z * z));
    }
    ctx.lineTo(cx + k1 * sigmaPx, baseY); ctx.closePath();
    ctx.fillStyle = withAlpha(col, alpha); ctx.fill(); ctx.restore();
  };
  const activeBand = Math.floor(mod(t / 2, 3)); // 1σ, 2σ, 3σ vurgusu
  fillBand(-3, -2, C.AM, 0.1); fillBand(2, 3, C.AM, 0.1);
  fillBand(-2, -1, C.AM, 0.16); fillBand(1, 2, C.AM, 0.16);
  fillBand(-1, 1, C.AM, activeBand === 0 ? 0.34 : 0.24);
  if (activeBand === 1) { fillBand(-2, 2, C.AM, 0.08); fillBand(-2, -1, C.AM, 0.1); fillBand(1, 2, C.AM, 0.1); }
  if (activeBand === 2) { fillBand(-3, 3, C.AM, 0.06); }
  // eğri
  const curve = [];
  for (let i = 0; i <= 160; i++) { const z = -3.7 + (i / 160) * 7.4; curve.push([cx + z * sigmaPx, baseY - peak * Math.exp(-0.5 * z * z)]); }
  D.polygon(ctx, curve, { stroke: b, lw: 3, closed: false });
  D.line(ctx, cx - 330, baseY, cx + 330, baseY, { color: 'rgba(255,255,255,.3)', lw: 1.6 });
  // σ işaretleri
  for (let k = -3; k <= 3; k++) {
    D.line(ctx, cx + k * sigmaPx, baseY, cx + k * sigmaPx, baseY + 8, { color: 'rgba(255,255,255,.4)', lw: 1.4 });
    D.text(ctx, k === 0 ? 'μ' : `${k > 0 ? '+' : '−'}${Math.abs(k)}σ`, cx + k * sigmaPx, baseY + 26, { size: 10.4, family: 'mono', weight: k === 0 ? 600 : 500, color: k === 0 ? '#f4f8fd' : C.DIM, align: 'center' });
  }
  D.line(ctx, cx, baseY - peak - 14, cx, baseY, { color: withAlpha('#fff', 0.4), lw: 1.3, dash: [4, 4] });
  D.text(ctx, 'μ', cx, baseY - peak - 22, { size: 12, family: 'mono', weight: 600, color: '#f4f8fd', align: 'center' });
  // yüzdeler
  const pctBands = [['%68,3', 0, 1, '%68,3'], ['%95,4', 1, 2, '%95,4'], ['%99,7', 2, 3, '%99,7']];
  [1, 2, 3].forEach((k) => {
    const on = activeBand === k - 1;
    const y = L.y + 380 + (k - 1) * 34;
    D.roundRect(ctx, L.x + 48, y - 12, 104, 24, 7); ctx.fillStyle = on ? withAlpha(C.AM, 0.18) : 'rgba(255,255,255,.04)'; ctx.fill();
    D.circle(ctx, L.x + 66, y, 4.4, { fill: withAlpha(C.AM, on ? 1 : 0.45) });
    D.text(ctx, `±${k}σ`, L.x + 78, y + 4, { size: 11.4, family: 'mono', weight: 600, color: on ? '#fde68a' : C.DIM });
    D.text(ctx, `%${fmt([68.27, 95.45, 99.73][k - 1], 2)}`, L.x + 168, y + 4, { size: 12, family: 'mono', weight: 600, color: on ? '#f6f9fd' : C.DIM });
  });
  D.text(ctx, 'f(x) = 1/(σ√(2π)) · exp(−(x−μ)²/(2σ²))', L.x + 300, L.y + 404, { size: 12.4, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'Varyans σ² = E[(x−μ)²]  ·  standart sapma σ', L.x + 300, L.y + 430, { size: 10.4, family: 'mono', color: C.DIM });
  D.text(ctx, 'Kestirim = ortalama; belirsizlik = standart sapma (aynı birimde).', L.x + 300, L.y + 456, { size: 10.2, family: 'body', color: 'rgba(220,232,247,.66)' });
  D.text(ctx, 'Daha dar çan eğrisi = daha yüksek kesinlik (tepe yükselir, alan 1 kalır).', L.x + 24, L.y + 486, { size: 9.8, family: 'mono', color: C.FAINT });

  // Sağ: 2B elips ve %39,3 gerçeği
  const R = { x: 820, y: 196, w: 736, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'İKİ BOYUTTA GÜVEN ELİPSİ (1σ vs %95)', b);
  const ex = R.x + 256, ey = R.y + 240;
  // bulut noktaları (deterministik, dönen hafif)
  for (let i = 0; i < 150; i++) {
    const uu = rand(i * 3.7 + 1) * 2 - 1, vv = rand(i * 7.9 + 2) * 2 - 1;
    if (uu * uu + vv * vv > 1) continue;
    const rr = Math.sqrt(uu * uu + vv * vv);
    const ang = rand(i * 11.3) * TAU;
    const sx = ex + Math.cos(ang) * rr * 92 + 6 * Math.sin(t * 0.8 + i);
    const sy = ey + Math.sin(ang) * rr * 58;
    D.circle(ctx, sx, sy, 2.4, { fill: withAlpha(a, 0.5) });
  }
  // 1σ elips (Mahalanobis 1) ve %95 (2.447σ)
  ellipsePx(ctx, ex, ey, 104, 66, -0.35, { stroke: a, fill: withAlpha(a, 0.1), lw: 2.2 });
  ellipsePx(ctx, ex, ey, 104 * 2.447, 66 * 2.447, -0.35, { stroke: C.AM, lw: 1.8, dash: [7, 5] });
  D.glowDot(ctx, ex, ey, 5, '#fff', 12, 1);
  D.text(ctx, '1σ konturu: %39,3', R.x + 24, R.y + 392, { size: 11.4, family: 'mono', weight: 600, color: a });
  D.text(ctx, '2,447σ konturu (%95):', R.x + 24, R.y + 414, { size: 11.4, family: 'mono', weight: 600, color: C.AM });
  D.text(ctx, 'elipsin alanı = k²π√det(P)', R.x + 24, R.y + 442, { size: 10.4, family: 'mono', color: C.DIM });
  // sağ açıklama kartı
  D.panel(ctx, R.x + 430, R.y + 54, R.w - 454, 374, { fill: withAlpha(C.AM, 0.05), stroke: withAlpha(C.AM, 0.22), r: 13 });
  D.text(ctx, '⚠ İNCE NOKTA', R.x + 446, R.y + 80, { size: 10, family: 'mono', weight: 600, color: C.AM, ls: 0.6 });
  D.text(ctx, '1B’de ±1σ %68,3 iken', R.x + 446, R.y + 110, { size: 11, family: 'mono', color: 'rgba(226,238,252,.8)' });
  D.text(ctx, '2B’de “1σ elipsi” yalnızca', R.x + 446, R.y + 130, { size: 11, family: 'mono', color: 'rgba(226,238,252,.8)' });
  D.text(ctx, '%39,3 içerir:', R.x + 446, R.y + 150, { size: 11, family: 'mono', color: 'rgba(226,238,252,.8)' });
  D.text(ctx, '∫∫ (1/2π) e^(−r²/2) dA = 1−e^(−1/2)', R.x + 446, R.y + 178, { size: 9.8, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, '≈ 0,393', R.x + 446, R.y + 200, { size: 13, family: 'mono', weight: 600, color: a });
  D.text(ctx, 'Yüzde 95 güven elipsi için', R.x + 446, R.y + 232, { size: 10.6, family: 'mono', color: C.DIM });
  D.text(ctx, 'ölçek k = √χ²₂,₀.₉₅ = √5,991', R.x + 446, R.y + 254, { size: 10.6, family: 'mono', weight: 600, color: C.AM });
  D.text(ctx, '≈ 2,447 olmalıdır.', R.x + 446, R.y + 276, { size: 10.6, family: 'mono', weight: 600, color: C.AM });
  D.text(ctx, 'Kalman çıktısı P matrisidir;', R.x + 446, R.y + 308, { size: 10.2, family: 'body', color: 'rgba(220,232,247,.7)' });
  D.text(ctx, 'elipsi doğru çizmek için', R.x + 446, R.y + 326, { size: 10.2, family: 'body', color: 'rgba(220,232,247,.7)' });
  D.text(ctx, 'hangi güven düzeyini istediğini bil.', R.x + 446, R.y + 344, { size: 10.2, family: 'body', color: 'rgba(220,232,247,.7)' });
  // alt şerit
  D.panel(ctx, R.x + 24, R.y + 446, R.w - 48, 44, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 10 });
  D.text(ctx, 'Gauss dağılımı iki sayıyla (μ, σ²) tamamen belirlenir; çok boyutta (μ, P) olur.', R.x + 40, R.y + 473, { size: 10.6, family: 'mono', color: C.DIM });
}

// ---------- Sahne 2: Bayes ----------
function scene2(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Bayes: Kanıtla İnancı Güncellemek', 'Sonsal ∝ önsel × olabilirlik. Gauss dünyasında iki çan eğrisinin çarpımı yine bir Gauss’tur: yeni ortalama, belirsizliklerin tersine göre ağırlıklı ortalamadır.');

  const L = { x: 44, y: 196, w: 700, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'GAUSS ÇARPIMI: ÖNSEL × OLABİLİRLİK → SONSAL', a);
  const gx = L.x + 52, gy = L.y + 92, gw = L.w - 90, gh = 272;
  const lo = -34, hi = 34;
  const gpx = (v) => gx + ((v - lo) / (hi - lo)) * gw;
  const baseY = gy + gh;
  const zCur = 10 + 1.2 * Math.sin(t * 0.9);
  const P0 = 100, Rm = 4;
  const K = P0 / (P0 + Rm);
  const postMu = K * zCur;
  const postP = (1 - K) * P0;
  D.line(ctx, gx, baseY, gx + gw, baseY, { color: 'rgba(255,255,255,.28)', lw: 1.4 });
  D.line(ctx, gpx(0), gy, gpx(0), baseY, { color: 'rgba(255,255,255,.12)', lw: 1, dash: [4, 5] });
  // yoğunluklar
  const maxPeak = 1 / Math.sqrt(TAU * Rm);
  const hScale = 215 / maxPeak;
  // önsel N(0, 100)
  const priorPts = [], likePts = [], postPts = [];
  for (let i = 0; i <= 180; i++) {
    const v = lo + (i / 180) * (hi - lo);
    priorPts.push([gpx(v), baseY - (1 / Math.sqrt(TAU * P0)) * Math.exp(-0.5 * v * v / P0) * hScale]);
    likePts.push([gpx(v), baseY - (1 / Math.sqrt(TAU * Rm)) * Math.exp(-0.5 * (v - zCur) ** 2 / Rm) * hScale]);
    postPts.push([gpx(v), baseY - (1 / Math.sqrt(TAU * postP) * Math.exp(-0.5 * (v - postMu) ** 2 / postP)) * hScale]);
  }
  // posterior dolgusu
  D.polygon(ctx, [...postPts, [gpx(hi), baseY], [gpx(lo), baseY]], { fill: withAlpha(a, 0.16), closed: true });
  D.polygon(ctx, priorPts, { stroke: b, lw: 2.4, closed: false, dash: [6, 5] });
  D.polygon(ctx, likePts, { stroke: C.AM, lw: 2.4, closed: false });
  D.polygon(ctx, postPts, { stroke: a, lw: 3.2, closed: false });
  // ortalamalar
  D.line(ctx, gpx(0), baseY, gpx(0), baseY - 120, { color: withAlpha(b, 0.6), lw: 1.4, dash: [4, 4] });
  D.line(ctx, gpx(zCur), baseY, gpx(zCur), baseY - 190, { color: withAlpha(C.AM, 0.7), lw: 1.4, dash: [4, 4] });
  D.line(ctx, gpx(postMu), baseY, gpx(postMu), baseY - 198, { color: withAlpha(a, 0.9), lw: 1.8 });
  D.glowDot(ctx, gpx(postMu), baseY - 198, 4.6, a, 12, 1);
  D.text(ctx, 'önsel N(0, 100)', gpx(-28), baseY - 46, { size: 10.4, family: 'mono', weight: 600, color: b });
  D.text(ctx, 'ölçüm N(z, 4)', gpx(zCur) + 12, baseY - 160, { size: 10.4, family: 'mono', weight: 600, color: C.AM });
  D.text(ctx, `sonsal N(${fmt(postMu, 2)}, ${fmt(postP, 2)})`, gpx(postMu) - 168, baseY - 214, { size: 11, family: 'mono', weight: 600, color: a });
  [-30, -20, -10, 0, 10, 20, 30].forEach((v) => D.text(ctx, `${v}`, gpx(v), baseY + 20, { size: 9.4, family: 'mono', color: C.DIM, align: 'center' }));
  D.text(ctx, 'konum (m)', gx + gw, baseY + 38, { size: 9.6, family: 'mono', color: C.FAINT, align: 'right' });
  // efsane
  D.line(ctx, L.x + 28, L.y + 406, L.x + 48, L.y + 406, { color: b, lw: 2.2, dash: [5, 4] });
  D.text(ctx, 'önsel', L.x + 56, L.y + 410, { size: 10.4, family: 'mono', color: 'rgba(226,238,252,.78)' });
  D.line(ctx, L.x + 118, L.y + 406, L.x + 138, L.y + 406, { color: C.AM, lw: 2.4 });
  D.text(ctx, 'olabilirlik (ölçüm)', L.x + 146, L.y + 410, { size: 10.4, family: 'mono', color: 'rgba(226,238,252,.78)' });
  D.line(ctx, L.x + 288, L.y + 406, L.x + 308, L.y + 406, { color: a, lw: 3 });
  D.text(ctx, 'sonsal (Gauss çarpımı)', L.x + 316, L.y + 410, { size: 10.4, family: 'mono', color: 'rgba(226,238,252,.78)' });
  // formül kutusu
  D.panel(ctx, L.x + 20, L.y + 426, L.w - 40, 62, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(a, 0.2), r: 12 });
  D.text(ctx, 'μ_sonsal = (μ₀/σ₀² + z/σ_z²)/(1/σ₀² + 1/σ_z²) = μ₀ + K(z − μ₀)', L.x + 34, L.y + 450, { size: 11.4, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, '1/σ_sonsal² = 1/σ₀² + 1/σ_z²   (bilgi toplanır!)   ·   K = σ₀²/(σ₀²+σ_z²) = 100/104 = 0,9615', L.x + 34, L.y + 472, { size: 10.2, family: 'mono', color: C.DIM });

  // Sağ: ayrık Bayes ve yorum
  const R = { x: 760, y: 196, w: 796, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: withAlpha(C.AM, 0.28), r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'BAYES KURALI: KANIT GELDİKÇE İNANÇ GÜNCELLENİR', b);
  D.text(ctx, 'p(x|z) = p(z|x) · p(x) / p(z)', R.x + 24, R.y + 66, { size: 15, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'sonsal  ∝  olabilirlik  ×  önsel', R.x + 370, R.y + 66, { size: 11.6, family: 'mono', weight: 600, color: a });
  // 4 hipotezli ayrık Bayes animasyonu
  const hyp = ['A', 'B', 'C', 'D'];
  const prior = [0.4, 0.3, 0.2, 0.1];
  const evidence = Math.floor(mod(t / 2.2, 4));
  // olabilirlik her adımda değişir (senaryo); sonsal hesaplanır
  const likTable = [
    [0.1, 0.3, 0.9, 0.2],
    [0.2, 0.8, 0.4, 0.1],
    [0.7, 0.2, 0.3, 0.1],
    [0.15, 0.15, 0.2, 0.9],
  ];
  const lik = likTable[evidence];
  const un = prior.map((p, i) => p * lik[i]);
  const total = un.reduce((s, v) => s + v, 0);
  const post = un.map((v) => v / total);
  const bx = R.x + 36, by = R.y + 98, bw = 340, bh = 210;
  D.panel(ctx, bx, by, bw + 36, bh + 56, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 12 });
  D.text(ctx, `KANIT ${evidence + 1} GELDİ (olabilirlik dağılımı)`, bx + 16, by + 24, { size: 9.6, family: 'mono', weight: 600, color: C.AM, ls: 0.5 });
  hyp.forEach((h, i) => {
    const cx = bx + 44 + i * 82;
    const b1 = prior[i] * bh, b2 = post[i] * bh;
    // önsel (soluk) + sonsal
    D.roundRect(ctx, cx, by + 52 + (bh - b1), 30, b1, 4); ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.fill();
    D.roundRect(ctx, cx + 34, by + 52 + (bh - b2), 30, b2, 4); ctx.fillStyle = withAlpha(i === hyp.indexOf(hyp[post.indexOf(Math.max(...post))]) ? C.AM : a, 0.85); ctx.fill();
    D.text(ctx, h, cx + 32, by + bh + 70, { size: 11.6, family: 'mono', weight: 600, color: '#f4f8fd', align: 'center' });
    D.text(ctx, `%${fmt(post[i] * 100, 0)}`, cx + 32, by + bh + 86, { size: 9.6, family: 'mono', weight: 600, color: a, align: 'center' });
    D.text(ctx, `L=${fmt(lik[i], 1)}`, cx + 32, by + bh + 102, { size: 8.8, family: 'mono', color: C.FAINT, align: 'center' });
  });
  // sağ taraf notlar
  const nx = R.x + 430;
  D.panel(ctx, nx, by, R.w - 454, 120, { fill: withAlpha(b, 0.05), stroke: withAlpha(b, 0.22), r: 12 });
  D.text(ctx, 'NEDEN GAUSS?', nx + 16, by + 24, { size: 9.6, family: 'mono', weight: 600, color: b, ls: 0.6 });
  D.text(ctx, 'Gauss önsel ve Gauss olabilirlik', nx + 16, by + 50, { size: 10.4, family: 'body', color: 'rgba(220,232,247,.74)' });
  D.text(ctx, 'çarpımı yine Gauss’tur → kapalı form,', nx + 16, by + 68, { size: 10.4, family: 'body', color: 'rgba(220,232,247,.74)' });
  D.text(ctx, 'iki parametre (μ, σ²) yeterlidir.', nx + 16, by + 86, { size: 10.4, family: 'body', color: 'rgba(220,232,247,.74)' });
  D.text(ctx, 'Bu, Kalman filtresinin matematiksel motorudur.', nx + 16, by + 106, { size: 10, family: 'mono', weight: 600, color: b });
  D.panel(ctx, nx, by + 134, R.w - 454, 132, { fill: 'rgba(255,255,255,.025)', stroke: 'rgba(255,255,255,.07)', r: 12 });
  D.text(ctx, 'SAYISAL ÖRNEK (CANLI)', nx + 16, by + 158, { size: 9.6, family: 'mono', weight: 600, color: a, ls: 0.6 });
  D.text(ctx, `z = ${fmt(zCur, 2)} m`, nx + 16, by + 184, { size: 11.4, family: 'mono', weight: 600, color: C.AM });
  D.text(ctx, `μ₀ = 0, σ₀ = 10 → μ = ${fmt(postMu, 2)} m`, nx + 16, by + 208, { size: 10.6, family: 'mono', color: '#eef4fd' });
  D.text(ctx, `σ²: 100 → ${fmt(postP, 2)} m² (σ = ${fmt(Math.sqrt(postP), 2)} m)`, nx + 16, by + 230, { size: 10.6, family: 'mono', color: '#eef4fd' });
  D.text(ctx, `K = ${fmt(K, 4)} → ölçüme %96 güven`, nx + 16, by + 252, { size: 10.2, family: 'mono', weight: 600, color: C.GR });
  D.text(ctx, 'Ölçüm iki kez daha gelirse belirsizlik 3,85 → 1,36 m²’ye iner.', R.x + 36, R.y + 484, { size: 10.2, family: 'body', color: 'rgba(220,232,247,.68)' });
}

// ---------- Sahne 3: Kovaryans, Korelasyon ve Elipsler ----------
function scene3(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Kovaryans, Korelasyon ve Elipsler', 'Kovaryans matrisi varyansları ve aralarındaki ilişkiyi taşır. Öz vektörler elipsin yönünü, öz değerler eksen uzunluklarının karesini verir.');

  const rho = 0.8 * Math.sin(t * 0.55);
  const sx = 10, sy = 7;
  const cov = rho * sx * sy; // kovaryans
  // öz değerler
  const tr = sx * sx + sy * sy;
  const det = sx * sx * sy * sy * (1 - rho * rho);
  const disc = Math.sqrt(Math.max(0, tr * tr / 4 - det));
  const l1 = tr / 2 + disc, l2 = tr / 2 - disc;
  const ang = 0.5 * Math.atan2(2 * cov, sx * sx - sy * sy);

  const L = { x: 44, y: 196, w: 700, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'KORELASYON ELİPSİ DÖNDÜRÜR: ρ = ρ(t)', a);
  const cx = L.x + 250, cy = L.y + 262, scale = 12;
  // eksenler
  D.line(ctx, cx - 240, cy, cx + 240, cy, { color: 'rgba(255,255,255,.2)', lw: 1.2 });
  D.line(ctx, cx, cy - 190, cx, cy + 190, { color: 'rgba(255,255,255,.2)', lw: 1.2 });
  D.text(ctx, 'x', cx + 246, cy + 4, { size: 11, family: 'mono', color: C.DIM });
  D.text(ctx, 'y', cx + 4, cy - 196, { size: 11, family: 'mono', color: C.DIM });
  // bulut (korelasyonlu Gauss örnekleri, deterministik)
  for (let i = 0; i < 130; i++) {
    const g1 = (rand(i * 3.3 + 5) + rand(i * 5.7 + 2) + rand(i * 7.1 + 9) - 1.5) * 2.2;
    const g2 = (rand(i * 11.3 + 1) + rand(i * 13.7 + 4) + rand(i * 17.9 + 7) - 1.5) * 2.2;
    const x = g1;
    const y = rho * g1 + Math.sqrt(1 - rho * rho) * g2;
    const px = cx + x * sx * scale * 0.72, py = cy - y * sy * scale * 0.72;
    if (Math.abs(px - cx) > 236 || Math.abs(py - cy) > 186) continue;
    D.circle(ctx, px, py, 2.2, { fill: withAlpha(b, 0.42) });
  }
  // elips (1σ ve 2σ)
  const ea = Math.sqrt(l1) * scale * 0.72, eb = Math.sqrt(l2) * scale * 0.72;
  ellipsePx(ctx, cx, cy, ea, eb, -ang, { stroke: a, fill: withAlpha(a, 0.1), lw: 2.4 });
  ellipsePx(ctx, cx, cy, ea * 2, eb * 2, -ang, { stroke: withAlpha(a, 0.3), lw: 1.3, dash: [5, 5] });
  D.glowDot(ctx, cx, cy, 5, '#fff', 12, 1);
  // öz vektörler
  const drawAxis = (angR, len, col, label) => {
    const dx = Math.cos(angR), dy = -Math.sin(angR);
    blockArrow(ctx, cx, cy, cx + dx * len * scale * 0.72, cy + dy * len * scale * 0.72, { col, lw: 2.4, head: 9 });
    D.text(ctx, label, cx + dx * len * scale * 0.72 + 10, cy + dy * len * scale * 0.72 - 8, { size: 10.4, family: 'mono', weight: 600, color: col });
  };
  drawAxis(ang, Math.sqrt(l1), C.CY, 'v₁ (√λ₁)');
  drawAxis(ang + Math.PI / 2, Math.sqrt(l2), C.AM, 'v₂ (√λ₂)');
  // kovaryans matrisi
  const mx = L.x + 458, my = L.y + 72;
  D.text(ctx, 'KOVARYANS MATRİSİ P', mx, my, { size: 9.8, family: 'mono', weight: 600, color: b, ls: 0.6 });
  const cells = [[sx * sx, cov], [cov, sy * sy]];
  cells.forEach((row, i) => row.forEach((v, j) => {
    const x = mx + j * 104, y = my + 14 + i * 58;
    D.panel(ctx, x, y, 96, 50, { fill: withAlpha(i === j ? a : C.AM, 0.08), stroke: withAlpha(i === j ? a : C.AM, 0.28), r: 9 });
    D.text(ctx, fmtSigned(v, 2), x + 48, y + 30, { size: 15, family: 'mono', weight: 600, color: '#f4f8fd', align: 'center' });
  }));
  D.text(ctx, 'σ_x²', mx + 48, my + 136, { size: 9.4, family: 'mono', color: C.DIM, align: 'center' });
  D.text(ctx, 'σ_y²', mx + 152, my + 136, { size: 9.4, family: 'mono', color: C.DIM, align: 'center' });
  D.text(ctx, 'σ_xy', mx + 100, my + 6, { size: 9.4, family: 'mono', color: C.AM, align: 'center' });
  // korelasyon göstergesi
  D.text(ctx, `ρ = ${fmtSigned(rho, 2)}`, mx, my + 172, { size: 16, family: 'mono', weight: 600, color: C.AM });
  D.roundRect(ctx, mx, my + 186, 200, 12, 6); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
  const rn = (rho + 1) / 2;
  D.roundRect(ctx, mx + Math.min(rn, 0.5) * 200, my + 186, Math.abs(rho) * 100, 12, 6); ctx.fillStyle = rho >= 0 ? a : C.CY; ctx.fill();
  D.line(ctx, mx + 100, my + 182, mx + 100, my + 202, { color: '#fff', lw: 1.4 });
  D.text(ctx, '−1', mx, my + 214, { size: 9.2, family: 'mono', color: C.FAINT });
  D.text(ctx, '0', mx + 100, my + 214, { size: 9.2, family: 'mono', color: C.FAINT, align: 'center' });
  D.text(ctx, '+1', mx + 200, my + 214, { size: 9.2, family: 'mono', color: C.FAINT, align: 'right' });
  // notlar
  D.panel(ctx, mx, my + 232, 220, 170, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 12 });
  D.text(ctx, 'ÖZ AYRIŞIM', mx + 14, my + 256, { size: 9.6, family: 'mono', weight: 600, color: a, ls: 0.5 });
  D.text(ctx, `λ₁ = ${fmt(l1, 1)} m²`, mx + 14, my + 282, { size: 11.4, family: 'mono', weight: 600, color: C.CY });
  D.text(ctx, `λ₂ = ${fmt(l2, 1)} m²`, mx + 14, my + 304, { size: 11.4, family: 'mono', weight: 600, color: C.AM });
  D.text(ctx, `a = √λ₁ = ${fmt(Math.sqrt(l1), 2)} m`, mx + 14, my + 330, { size: 10, family: 'mono', color: C.DIM });
  D.text(ctx, `b = √λ₂ = ${fmt(Math.sqrt(l2), 2)} m`, mx + 14, my + 350, { size: 10, family: 'mono', color: C.DIM });
  D.text(ctx, `θ = ${fmt((ang * 180) / Math.PI, 1)}°`, mx + 14, my + 376, { size: 10.4, family: 'mono', weight: 600, color: a });
  D.text(ctx, 'ρ = σ_xy/(σ_x σ_y)', L.x + 24, L.y + 474, { size: 10.4, family: 'mono', color: C.DIM });
  D.text(ctx, 'ρ → 0 olunca elips eksenlere paralel bir daireye döner.', L.x + 24, L.y + 492, { size: 9.8, family: 'mono', color: C.FAINT });

  // Sağ: korelasyonun anlamı
  const R = { x: 760, y: 196, w: 796, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'KOVARYANS MATRİSİNİN ANATOMİSİ', b);
  D.panel(ctx, R.x + 22, R.y + 50, R.w - 44, 110, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(b, 0.22), r: 13 });
  D.text(ctx, 'P = [ σ_x²   σ_xy ;  σ_xy   σ_y² ]', R.x + 40, R.y + 88, { size: 18, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'Simetrik ve pozitif yarı tanımlıdır: herhangi bir yön vektörü için vᵀPv ≥ 0.', R.x + 40, R.y + 118, { size: 10.6, family: 'body', color: 'rgba(220,232,247,.72)' });
  D.text(ctx, 'Köşegen varyanslar, köşegen dışı kovaryans (birlikte değişim).', R.x + 40, R.y + 140, { size: 10.4, family: 'mono', color: C.DIM });
  // üç örnek elips: +0.8, 0, -0.8
  const samples = [['ρ = +0,8', 0.8, a], ['ρ = 0', 0, C.CY], ['ρ = −0,8', -0.8, C.GR]];
  samples.forEach(([lb, rr, col], i) => {
    const x = R.x + 80 + i * 240, y = R.y + 262;
    D.panel(ctx, x - 56, y - 108, 200, 210, { fill: 'rgba(255,255,255,.025)', stroke: 'rgba(255,255,255,.07)', r: 12 });
    D.line(ctx, x - 36, y, x + 64, y, { color: 'rgba(255,255,255,.16)', lw: 1 });
    D.line(ctx, x + 14, y - 86, x + 14, y + 86, { color: 'rgba(255,255,255,.16)', lw: 1 });
    const tr2 = 100 + 49, det2 = 100 * 49 * (1 - rr * rr);
    const disc2 = Math.sqrt(Math.max(0, tr2 * tr2 / 4 - det2));
    const lA = tr2 / 2 + disc2, lB = tr2 / 2 - disc2, ang2 = 0.5 * Math.atan2(2 * rr * 70, 100 - 49);
    ellipsePx(ctx, x + 14, y, Math.sqrt(lA) * 1.1, Math.sqrt(lB) * 1.1, -ang2, { stroke: col, fill: withAlpha(col, 0.12), lw: 2.2 });
    D.text(ctx, lb, x + 14, y + 126, { size: 11, family: 'mono', weight: 600, color: col, align: 'center' });
  });
  D.panel(ctx, R.x + 22, R.y + 400, R.w - 44, 88, { fill: withAlpha(C.AM, 0.06), stroke: withAlpha(C.AM, 0.22), r: 12 });
  D.text(ctx, 'Kalman filtresinde ölçüm güncellemesi elipsi küçültür; tahmin adımı büyütür ve döndürür.', R.x + 38, R.y + 426, { size: 10.8, family: 'body', color: 'rgba(226,238,252,.8)' });
  D.text(ctx, 'Korelasyonu yok saymak (köşegen matris varsaymak) yanlış kazanç ve tutarsız filtre doğurur.', R.x + 38, R.y + 450, { size: 10.8, family: 'body', color: 'rgba(226,238,252,.8)' });
  D.text(ctx, 'Elipsin yönü hareket yönünü ele verir: hız belirsizliği konuma yansır.', R.x + 38, R.y + 472, { size: 10, family: 'mono', color: C.FAINT });
}

// ---------- Sahne 4: MAP, MMSE, En Küçük Kareler ----------
function scene4(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('MAP, MMSE ve En Küçük Kareler', 'Doğrusal Gauss dünyasında en küçük kareler, en çok olabilirlik, MAP ve MMSE aynı noktada buluşur: belirsizliklerin tersiyle ağırlıklandırılmış ortalama.');

  const L = { x: 44, y: 196, w: 780, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'KESTİRİCİ SEÇİMİ: HANGİ HATAYI CEZALANDIRIYORUZ?', a);
  // MSE eğrisi: w ağırlığı [0,1], x = w*z + (1-w)*0; MSE(w) = (1-w)²σ0² + w²σz²
  const gx = L.x + 70, gy = L.y + 76, gw = 440, gh = 250;
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  const s02 = 100, sz2 = 4, z = 10;
  const Kopt = s02 / (s02 + sz2);
  const mse = (w) => (1 - w) * (1 - w) * s02 + w * w * sz2;
  const maxMse = s02;
  const px = (w) => gx + w * gw;
  const py = (m) => gy + gh - (m / maxMse) * gh;
  const pts = [];
  for (let i = 0; i <= 100; i++) { const w = i / 100; pts.push([px(w), py(mse(w))]); }
  D.polygon(ctx, pts, { stroke: a, lw: 2.8, closed: false });
  D.line(ctx, px(Kopt), gy, px(Kopt), gy + gh, { color: withAlpha(C.AM, 0.55), lw: 1.4, dash: [4, 4] });
  D.glowDot(ctx, px(Kopt), py(mse(Kopt)), 5, C.AM, 12, 1);
  // hareketli nokta
  const wAnim = clamp(Kopt + 0.22 * Math.sin(t * 0.9), 0, 1);
  D.glowDot(ctx, px(wAnim), py(mse(wAnim)), 4.2, b, 10, 1);
  D.text(ctx, `K* = σ₀²/(σ₀²+σ_z²) = ${fmt(Kopt, 3)}`, px(Kopt) + 10, py(mse(Kopt)) + 26, { size: 10.6, family: 'mono', weight: 600, color: C.AM });
  D.text(ctx, 'MSE(w) = (1−w)²σ₀² + w²σ_z²', gx + 8, gy + 18, { size: 11, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, `w = ${fmt(wAnim, 2)} → MSE = ${fmt(mse(wAnim), 1)} m²`, gx + 8, gy + 40, { size: 10.4, family: 'mono', color: b });
  D.text(ctx, 'ağırlık w (ölçüme güven)', gx + gw, gy + gh + 18, { size: 10, family: 'mono', color: C.DIM, align: 'right' });
  D.text(ctx, 'MSE', gx - 10, gy + 12, { size: 10, family: 'mono', color: C.DIM, align: 'right' });
  [0, 0.25, 0.5, 0.75, 1].forEach((w) => D.text(ctx, fmt(w, 2), px(w), gy + gh + 18, { size: 9.4, family: 'mono', color: C.FAINT, align: 'center' }));
  // optimum değer
  D.panel(ctx, L.x + 530, L.y + 66, 226, 240, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(b, 0.22), r: 13 });
  D.text(ctx, 'ÖRNEK (1B)', L.x + 546, L.y + 90, { size: 9.6, family: 'mono', weight: 600, color: b, ls: 0.6 });
  D.text(ctx, 'önsel: N(0, 100)', L.x + 546, L.y + 118, { size: 10.6, family: 'mono', color: C.IND });
  D.text(ctx, 'ölçüm: N(10, 4)', L.x + 546, L.y + 140, { size: 10.6, family: 'mono', color: C.AM });
  D.text(ctx, `K* = ${fmt(Kopt, 4)}`, L.x + 546, L.y + 172, { size: 13.4, family: 'mono', weight: 600, color: '#f6f9fd' });
  D.text(ctx, `x̂ = ${fmt(Kopt * z, 3)} m`, L.x + 546, L.y + 198, { size: 13.4, family: 'mono', weight: 600, color: a });
  D.text(ctx, `P = ${fmt(mse(Kopt), 2)} m²`, L.x + 546, L.y + 224, { size: 13.4, family: 'mono', weight: 600, color: C.GR });
  D.text(ctx, `σ = ${fmt(Math.sqrt(mse(Kopt)), 2)} m`, L.x + 546, L.y + 250, { size: 10.4, family: 'mono', color: C.DIM });
  D.text(ctx, 'MSE(0) = 100, MSE(1) = 4', L.x + 546, L.y + 278, { size: 9.4, family: 'mono', color: C.FAINT });
  // alt açıklama
  D.panel(ctx, L.x + 20, L.y + 418, L.w - 40, 70, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 12 });
  D.text(ctx, 'K*(0, 100) ile K*(1, 4) arasında 0,962’ye yakındır: daha kesin olan ölçüme %96 güvenilir.', L.x + 34, L.y + 444, { size: 10.6, family: 'mono', color: '#eef4fd' });
  D.text(ctx, 'Aynı sonuç: x̂ = (0/100 + 10/4)/(1/100 + 1/4) = 9,615 m — dört yaklaşımın ortak cevabı.', L.x + 34, L.y + 468, { size: 10.2, family: 'mono', color: C.DIM });

  // Sağ: dört yaklaşım
  const R = { x: 840, y: 196, w: 716, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'DÖRT DİL, TEK CEVAP (DOĞRUSAL GAUSS)', b);
  const cards = [
    ['En Küçük Kareler', 'min Σ(z_i − h_i(x))²', 'Gauss gürültüde MLE ile aynı; önsel yok', C.CY],
    ['En Çok Olabilirlik (MLE)', 'max p(z|x)', 'Veriyi en olası kılan x; önsel bilgi yok', C.GR],
    ['MAP', 'max p(x|z) ∝ p(z|x)p(x)', 'Önseli de hesaba katar; Gauss’ta ortalamayla aynı', C.AM],
    ['MMSE', 'E[x|z]', 'Ortalama kare hatayı en aza indirir; sonsal ortalama', a],
  ];
  cards.forEach(([h, f, s, col], i) => {
    const y = R.y + 50 + i * 96;
    D.panel(ctx, R.x + 22, y, R.w - 44, 84, { fill: withAlpha(col, 0.055), stroke: withAlpha(col, 0.22), r: 12 });
    D.circle(ctx, R.x + 46, y + 28, 13, { fill: withAlpha(col, 0.18), stroke: col, lw: 1.5 });
    D.text(ctx, String(i + 1), R.x + 46, y + 32, { size: 11, family: 'mono', weight: 600, color: col, align: 'center' });
    D.text(ctx, h, R.x + 70, y + 28, { size: 12.6, family: 'display', weight: 600, color: '#f4f8fd' });
    D.text(ctx, f, R.x + 70, y + 52, { size: 11.6, family: 'mono', weight: 600, color: col });
    D.text(ctx, s, R.x + 70, y + 72, { size: 9.8, family: 'body', color: 'rgba(220,232,247,.68)' });
  });
  D.text(ctx, 'Doğrusal olmayan/Gauss olmayan problemlerde ayrışırlar: kayıp fonksiyonu tercih belirler.', R.x + 22, R.y + 462, { size: 10.4, family: 'mono', color: C.DIM });
  D.text(ctx, 'Kalman filtresi bu ortak cevabı her adımda yeniden hesaplar.', R.x + 22, R.y + 486, { size: 10.8, family: 'mono', weight: 600, color: a });
}

// ---------- Sahne 5: Dinamik Sistemler ve Durum Uzayı ----------
function scene5(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Dinamik Sistemler ve Durum Uzayı', 'Durum denklemi x(k+1) = F x(k) + w(k), ölçüm denklemi z(k) = H x(k) + v(k). Q modeli, R ise sensörü temsil eder; Kalman filtresi bu ikisini dengeye getirir.');

  const L = { x: 44, y: 196, w: 760, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'DURUM UZAYI BLOK DİYAGRAMI', a);
  const node = (x, y, w, h, title, sub, col, on) => {
    D.panel(ctx, x, y, w, h, { fill: on ? withAlpha(col, 0.14) : 'rgba(255,255,255,.03)', stroke: withAlpha(col, on ? 0.62 : 0.28), r: 12, shadow: on });
    D.text(ctx, title, x + w / 2, y + h / 2 - 2, { size: 12.4, family: 'mono', weight: 600, color: col, align: 'center' });
    D.text(ctx, sub, x + w / 2, y + h / 2 + 17, { size: 9.6, family: 'mono', color: C.DIM, align: 'center' });
  };
  const pulse = (x1, y1, x2, y2, col, speed = 0.6, k = 0) => {
    D.arrow(ctx, x1, y1, x2, y2, { color: withAlpha(col, 0.7), lw: 2.4, head: 9 });
    const s = mod(t * speed + k * 0.3, 1);
    D.glowDot(ctx, lerp(x1, x2, s), lerp(y1, y2, s), 3.6, col, 10, 0.9);
  };
  const y1 = L.y + 104;
  node(L.x + 26, y1, 110, 66, 'u_k', 'kontrol', C.DIM);
  node(L.x + 182, y1 - 18, 184, 102, 'x(k+1) = F x(k) + B u(k)', 'durum geçişi', a, true);
  node(L.x + 454, y1 - 18, 146, 102, 'H', 'ölçüm matrisi', C.CY, true);
  node(L.x + 646, y1 - 18, 88, 102, 'z_k', 'ölçüm', C.AM, true);
  pulse(L.x + 138, y1 + 33, L.x + 188, y1 + 33, C.DIM, 0.5);
  pulse(L.x + 356, y1 + 33, L.x + 452, y1 + 33, a, 0.6);
  pulse(L.x + 602, y1 + 33, L.x + 644, y1 + 33, C.CY, 0.6, 1);
  // w_k ve v_k gürültü girişleri
  node(L.x + 190, L.y + 250, 164, 60, 'w_k ~ N(0, Q)', 'süreç gürültüsü', C.AM, true);
  D.arrow(ctx, L.x + 272, L.y + 250, L.x + 272, y1 + 86, { color: withAlpha(C.AM, 0.65), lw: 2.2, head: 8 });
  node(L.x + 560, L.y + 250, 164, 60, 'v_k ~ N(0, R)', 'ölçüm gürültüsü', C.RED, true);
  D.arrow(ctx, L.x + 642, L.y + 250, L.x + 642, y1 + 86, { color: withAlpha(C.RED, 0.62), lw: 2.2, head: 8 });
  // geri besleme F
  ctx.save(); ctx.strokeStyle = withAlpha(a, 0.32); ctx.lineWidth = 1.8; ctx.setLineDash([6, 5]);
  ctx.beginPath(); ctx.moveTo(L.x + 190, y1 + 34); ctx.lineTo(L.x + 136, y1 + 34); ctx.lineTo(L.x + 136, y1 + 130); ctx.lineTo(L.x + 272, y1 + 130); ctx.lineTo(L.x + 272, y1 + 86); ctx.stroke(); ctx.restore();
  D.text(ctx, 'F (geri besleme)', L.x + 290, y1 + 134, { size: 9.6, family: 'mono', color: a });
  // denklem kartı
  D.panel(ctx, L.x + 22, L.y + 334, L.w - 44, 142, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(b, 0.22), r: 13 });
  D.text(ctx, 'DURUM DENKLEMİ', L.x + 40, L.y + 358, { size: 9.6, family: 'mono', weight: 600, color: a, ls: 0.6 });
  D.text(ctx, 'x(k+1) = F x(k) + B u(k) + w(k),   w(k) ~ N(0, Q)', L.x + 40, L.y + 386, { size: 12.6, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'ÖLÇÜM DENKLEMİ', L.x + 40, L.y + 414, { size: 9.6, family: 'mono', weight: 600, color: b, ls: 0.6 });
  D.text(ctx, 'z(k) = H x(k) + v(k),   v(k) ~ N(0, R)', L.x + 40, L.y + 440, { size: 12.6, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'Q ve R birer kovaryans matrisidir; köşegen dışı terimler gürültüler arası korelasyonu taşır.', L.x + 40, L.y + 464, { size: 9.8, family: 'body', color: 'rgba(220,232,247,.68)' });

  // Sağ: kovaryansın taşınması
  const R2 = { x: 820, y: 196, w: 736, h: 508 };
  D.panel(ctx, R2.x, R2.y, R2.w, R2.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R2.x + 22, R2.y + 28, 'KOVARYANS TAŞINIR: P⁻ = F P Fᵀ + Q', b);
  const cx = R2.x + 368, cy = R2.y + 246;
  // yörünge ve belirsizlik bulutları
  D.line(ctx, cx - 300, cy + 120, cx + 300, cy + 120, { color: 'rgba(255,255,255,.1)', lw: 1 });
  D.line(ctx, cx - 300, cy - 120, cx + 300, cy - 120, { color: 'rgba(255,255,255,.1)', lw: 1 });
  // üç zaman adımı elipsi (F ile taşınmış)
  const times = [0, 1, 2, 3];
  times.forEach((k, i) => {
    const px = cx - 200 + i * 130 + 10 * Math.sin(t * 0.5 + i);
    const py = cy + 40 - i * 18;
    const a1 = 22 * (1 + 0.22 * i * i * 0.5), b1 = 19 * (1 + 0.14 * i);
    const on = i === Math.floor(mod(t * 0.45, 4));
    ellipsePx(ctx, px, py, a1, b1, -0.45, { stroke: withAlpha(i < 2 ? C.CY : a, on ? 0.95 : 0.45), fill: withAlpha(i < 2 ? C.CY : a, on ? 0.16 : 0.06), lw: on ? 2.4 : 1.5 });
    D.circle(ctx, px, py, 3.6, { fill: on ? '#fff' : withAlpha('#fff', 0.5) });
    D.text(ctx, `k${i === 0 ? '' : '+' + i}`, px, py + b1 + 22, { size: 10, family: 'mono', weight: 600, color: on ? '#f4f8fd' : C.DIM, align: 'center' });
  });
  D.text(ctx, 'F ile taşıma: belirsizlik hız yönünde gerilir ve döner; Q eklenince her adımda büyür.', R2.x + 22, R2.y + 436, { size: 10.2, family: 'body', color: 'rgba(220,232,247,.7)' });
  D.panel(ctx, R2.x + 22, R2.y + 452, R2.w - 44, 38, { fill: withAlpha(b, 0.06), stroke: withAlpha(b, 0.22), r: 10 });
  D.text(ctx, 'Sabit hızlı model: F = [[1,0,Δt,0],[0,1,0,Δt],[0,0,1,0],[0,0,0,1]],  H = [I₂  0]', R2.x + 36, R2.y + 476, { size: 10, family: 'mono', weight: 600, color: '#eef4fd' });
  // küçük özet
  D.panel(ctx, R2.x + 22, R2.y + 336, 250, 84, { fill: 'rgba(255,255,255,.025)', stroke: 'rgba(255,255,255,.07)', r: 11 });
  D.text(ctx, 'Kalman filtresine giriş:', R2.x + 36, R2.y + 358, { size: 9.4, family: 'mono', color: C.DIM });
  D.text(ctx, 'F, H, Q, R, x₀, P₀', R2.x + 36, R2.y + 384, { size: 14, family: 'mono', weight: 600, color: a });
  D.text(ctx, 'bu altı bilgiyle filtre tamamen tanımlıdır.', R2.x + 36, R2.y + 404, { size: 9.2, family: 'mono', color: C.FAINT });
}

export function renderCh08(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
