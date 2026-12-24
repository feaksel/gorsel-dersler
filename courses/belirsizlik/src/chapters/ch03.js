// Bölüm 03 — 2B ve 3B Saçılma — Kovaryans Elipsi, CEP ve DRMS (4 sahne)
import * as D from '../engine/draw.js';
import { C, TAU, clamp, lerp, ep, withAlpha, mod, covEigen, drawEllipse, gaussPair, metricCard } from './helpers.js';

// SAHNE 1 — 1B’den 2B’ye Geçiş Tuzağı (χ²_2 Yasası)
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('1B’den 2B’ye Geçiş Tuzağı', '1B’de 1σ = %68,27 iken 2B dairesel 1σ yalnızca %39,35’tir; 3σ ise %99,73 değil %98,89’dur!');

  // Sol: 2B dairesel 1σ, 2σ, 3σ halkaları + 240 canlı Gauss noktası
  D.panel(ctx, 80, 182, 680, 560, { fill: C.card, stroke: withAlpha(a, 0.3), r: 22 });
  D.text(ctx, '2B İZOTROPİK GAUSS:  P(r ≤ kσ) = 1 − exp(−k² / 2)', 112, 220, { size: 12.5, family: 'mono', weight: 600, color: a });

  const cx = 420, cy = 468, unit = 68;
  // Kare ±3σ vs Daire 3σ köşe farkı
  D.panel(ctx, cx - unit * 3, cy - unit * 3, unit * 6, unit * 6, { fill: 'rgba(255,255,255,0.02)', stroke: 'rgba(255,255,255,0.16)', dash: [4, 5], r: 2 });
  // 3σ, 2σ, 1σ daireleri
  [3, 2, 1].forEach((k) => {
    const col = k === 1 ? C.mint : k === 2 ? C.sky : C.amber;
    D.circle(ctx, cx, cy, unit * k, { fill: withAlpha(col, 0.08), stroke: col, lw: 2.2 });
    D.text(ctx, `${k}σ`, cx + unit * k - 14, cy - 8, { size: 12, family: 'mono', weight: 700, color: col, align: 'right' });
  });
  D.line(ctx, cx - unit * 3.4, cy, cx + unit * 3.4, cy, { color: 'rgba(255,255,255,0.14)', lw: 1 });
  D.line(ctx, cx, cy - unit * 3.4, cx, cy + unit * 3.4, { color: 'rgba(255,255,255,0.14)', lw: 1 });

  // 220 nokta
  const seedShift = reduced ? 0 : Math.floor(t * 0.5);
  for (let i = 0; i < 220; i++) {
    const [gx, gy] = gaussPair(i * 3.7 + seedShift * 0.0001);
    const r = Math.hypot(gx, gy);
    if (r > 3.6) continue;
    const col = r <= 1 ? C.mint : r <= 2 ? C.sky : r <= 3 ? C.amber : C.rose;
    D.circle(ctx, cx + gx * unit, cy - gy * unit, 2.5, { fill: col, alpha: 0.8 });
  }
  D.text(ctx, 'Köşeler kesildiği için daire < kare!', cx, cy + unit * 3 + 26, { size: 12, family: 'mono', color: C.dim, align: 'center' });

  // Sağ: 1B vs 2B vs 3B tablosu
  D.panel(ctx, 790, 182, 730, 560, { fill: C.card, stroke: withAlpha(b, 0.28), r: 22 });
  D.text(ctx, 'BOYUT ARTTIKÇA AYNI kσ ZARFINDA OLASILIK DÜŞER', 824, 222, { size: 12.5, family: 'mono', weight: 600, color: b });

  const rows = [
    { k: '1σ', p1: 68.27, p2: 39.35, p3: 19.87, col: C.mint },
    { k: '2σ', p1: 95.45, p2: 86.47, p3: 73.85, col: C.sky },
    { k: '3σ', p1: 99.73, p2: 98.89, p3: 97.07, col: C.amber },
  ];
  rows.forEach((r, idx) => {
    const ry = 260 + idx * 126;
    D.text(ctx, `${r.k} ZARFI`, 824, ry + 18, { size: 16, family: 'display', weight: 700, color: r.col });
    [['1B (Çizgi)', r.p1, C.sky], ['2B (Daire)', r.p2, a], ['3B (Küre)', r.p3, C.rose]].forEach(([lbl, val, col], j) => {
      const y = ry + 36 + j * 28;
      D.text(ctx, lbl, 824, y + 12, { size: 12, family: 'mono', color: C.soft });
      D.roundRect(ctx, 940, y, 470, 15, 7); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
      D.roundRect(ctx, 940, y, 470 * (val / 100), 15, 7); ctx.fillStyle = col; ctx.fill();
      D.text(ctx, `%${val.toFixed(2).replace('.', ',')}`, 1490, y + 12, { size: 12.5, family: 'mono', weight: 700, color: col, align: 'right' });
    });
  });

  D.panel(ctx, 824, 650, 662, 68, { fill: withAlpha(C.amber, 0.1), stroke: withAlpha(C.amber, 0.4), r: 14 });
  D.text(ctx, '2B’de tam %99,73 için k = 3,44σ   ·   3B’de %99 için k = 3,37σ gerekir!', 1155, 690, { size: 14.5, family: 'mono', weight: 700, color: C.amber, align: 'center' });
}

// SAHNE 2 — Kovaryans Matrisi ve Elipsin Dönmesi
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Kovaryans Matrisi P ve Elipsin Dönmesi', 'Köşegen elemanlar eksen genişliğini (σ_x², σ_y²), korelasyon (ρ) ise elipsin eğimini belirler.');

  const rho = reduced ? 0.65 : Math.sin(t * 0.72) * 0.82;
  const sx = 86, sy = 56;
  const eig = covEigen(sx, sy, rho);

  // Sol: Canlı dönen 2B kovaryans elipsi
  D.panel(ctx, 80, 182, 820, 560, { fill: C.card, stroke: withAlpha(a, 0.3), r: 22 });
  const cx = 490, cy = 465;
  D.line(ctx, 130, cy, 850, cy, { color: 'rgba(255,255,255,0.16)', lw: 1.4 });
  D.line(ctx, cx, 220, cx, 710, { color: 'rgba(255,255,255,0.16)', lw: 1.4 });
  D.text(ctx, '+x', 842, cy - 10, { size: 13, family: 'mono', color: C.dim });
  D.text(ctx, '+y', cx + 12, 234, { size: 13, family: 'mono', color: C.dim });

  // Sınır kutusu ±2σ_x, ±2σ_y
  D.panel(ctx, cx - sx * 2, cy - sy * 2, sx * 4, sy * 4, { fill: 'none', stroke: 'rgba(255,255,255,0.16)', dash: [4, 5], r: 2 });

  // 1σ, 2σ, 3σ elipsleri
  drawEllipse(ctx, cx, cy, eig.a1 * 3, eig.a2 * 3, eig.angle, { stroke: withAlpha(C.amber, 0.55), fill: withAlpha(C.amber, 0.05), lw: 1.8 });
  drawEllipse(ctx, cx, cy, eig.a1 * 2, eig.a2 * 2, eig.angle, { stroke: a, fill: withAlpha(a, 0.09), lw: 2.4, glow: 10 });
  drawEllipse(ctx, cx, cy, eig.a1, eig.a2, eig.angle, { stroke: C.mint, fill: withAlpha(C.mint, 0.14), lw: 2.6 });

  // Özvektör okları
  const ex = Math.cos(eig.angle), ey = Math.sin(eig.angle);
  D.arrow(ctx, cx, cy, cx + ex * eig.a1 * 2.1, cy - ey * eig.a1 * 2.1, { color: C.white, lw: 2.4, head: 9 });
  D.arrow(ctx, cx, cy, cx - ey * eig.a2 * 2.1, cy - ex * eig.a2 * 2.1, { color: C.mint, lw: 2.0, head: 8 });
  D.glowDot(ctx, cx, cy, 4.5, C.white, 12, 1);

  D.tag(ctx, 114, 220, `CANLI KORELASYON  ρ = ${rho >= 0 ? '+' : ''}${rho.toFixed(2)}`, { color: '#07101a', bg: a, size: 12, weight: 700 });
  D.text(ctx, `Elips dönme açısı φ = ${(eig.angle * 180 / Math.PI).toFixed(1)}°`, 114, 256, { size: 13, family: 'mono', color: C.soft });

  // Sağ: 2×2 Kovaryans matrisi P canlı değerleriyle
  D.panel(ctx, 932, 182, 588, 560, { fill: C.card, stroke: withAlpha(b, 0.28), r: 22 });
  D.text(ctx, '2×2 KOVARYANS MATRİSİ P', 966, 224, { size: 12.5, family: 'mono', weight: 600, color: b });

  const sxx = 40 * 40, syy = 26 * 26, sxy = Math.round(rho * 40 * 26);
  // Matris kutusu
  D.panel(ctx, 980, 266, 492, 190, { fill: 'rgba(4,9,18,0.85)', stroke: withAlpha(a, 0.4), r: 16 });
  D.text(ctx, `σ_x² = ${sxx}`, 1105, 332, { size: 22, family: 'mono', weight: 700, color: C.sky, align: 'center' });
  D.text(ctx, `ρσ_xσ_y = ${sxy >= 0 ? '+' : ''}${sxy}`, 1345, 332, { size: 20, family: 'mono', weight: 700, color: C.amber, align: 'center' });
  D.text(ctx, `ρσ_xσ_y = ${sxy >= 0 ? '+' : ''}${sxy}`, 1105, 412, { size: 20, family: 'mono', weight: 700, color: C.amber, align: 'center' });
  D.text(ctx, `σ_y² = ${syy}`, 1345, 412, { size: 22, family: 'mono', weight: 700, color: C.mint, align: 'center' });

  metricCard(ctx, 966, 488, 520, 108, 'ρ = 0 (BAĞIMSIZ EKSENLER)', 'Elips eksenlere paralel', 'Köşegen dışı elemanlar sıfır → φ = 0°', C.mint, 1);
  metricCard(ctx, 966, 612, 520, 108, 'ρ ≠ 0 (KORELASYONLU EKSENLER)', 'Elips döner ve incelir', 'tan(2φ) = 2ρσ_xσ_y / (σ_x² − σ_y²)', C.amber, 1);
}

// SAHNE 3 — Özdeğerler, Özvektörler ve 3B Elipsoid
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Özdeğerler, Özvektörler ve 3B Elipsoid', 'Simetrik kovaryans matrisinin dik özvektörleri 3B hata elipsoidinin doğal eksenlerini kurar.');

  // Sol-orta: Dönen 3B tel kafes elipsoid
  D.panel(ctx, 80, 182, 920, 560, { fill: C.card, stroke: withAlpha(a, 0.32), r: 22 });
  D.text(ctx, '3B HATA ELİPSOİDİ  (eᵀ P⁻¹ e ≤ k²)', 114, 222, { size: 12.5, family: 'mono', weight: 600, color: a });

  const cx = 540, cy = 468, rot = reduced ? 0.5 : t * 0.38;
  const tilt = -0.35;
  const rx = 280, ry = 148, rz = 92;
  const proj = (x, y, z) => {
    const x1 = x * Math.cos(rot) - z * Math.sin(rot);
    const z1 = x * Math.sin(rot) + z * Math.cos(rot);
    const y2 = y * Math.cos(tilt) - z1 * Math.sin(tilt);
    const z2 = y * Math.sin(tilt) + z1 * Math.cos(tilt);
    return [cx + x1, cy - y2, z2];
  };

  // Enlem ve boylam halkaları
  [-0.6, -0.3, 0, 0.3, 0.6].forEach((lat) => {
    const rLat = Math.sqrt(1 - lat * lat);
    ctx.beginPath();
    for (let i = 0; i <= 64; i++) {
      const ang = (i / 64) * TAU;
      const [px, py] = proj(rx * rLat * Math.cos(ang), ry * lat, rz * rLat * Math.sin(ang));
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = withAlpha(a, lat === 0 ? 0.72 : 0.25); ctx.lineWidth = lat === 0 ? 2.2 : 1.2; ctx.stroke();
  });
  for (let m = 0; m < 6; m++) {
    const ph = (m / 6) * Math.PI;
    ctx.beginPath();
    for (let i = 0; i <= 64; i++) {
      const ang = (i / 64) * TAU;
      const [px, py] = proj(rx * Math.cos(ang) * Math.cos(ph), ry * Math.sin(ang), rz * Math.cos(ang) * Math.sin(ph));
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = withAlpha(b, 0.28); ctx.lineWidth = 1.2; ctx.stroke();
  }

  // Üç dik özvektör ekseni
  const [e1x, e1y] = proj(rx * 1.12, 0, 0);
  const [e2x, e2y] = proj(0, ry * 1.25, 0);
  const [e3x, e3y] = proj(0, 0, rz * 1.35);
  D.arrow(ctx, cx, cy, e1x, e1y, { color: C.amber, lw: 3, head: 10 });
  D.arrow(ctx, cx, cy, e2x, e2y, { color: C.mint, lw: 2.8, head: 10 });
  D.arrow(ctx, cx, cy, e3x, e3y, { color: C.rose, lw: 2.6, head: 9 });
  D.text(ctx, 'v₁ · √λ₁ (Büyük eksen)', e1x + 8, e1y, { size: 12, family: 'mono', weight: 700, color: C.amber });
  D.text(ctx, 'v₂ · √λ₂', e2x + 8, e2y, { size: 12, family: 'mono', weight: 700, color: C.mint });
  D.text(ctx, 'v₃ · √λ₃', e3x + 8, e3y, { size: 12, family: 'mono', weight: 700, color: C.rose });
  D.glowDot(ctx, cx, cy, 5, C.white, 14, 1);

  // Sağ bilgi kartları
  metricCard(ctx, 1030, 182, 490, 170, 'DOĞAL EKSENLER (ÖZVEKTÖR)', 'v₁ ⊥ v₂ ⊥ v₃', 'Kovaryans matrisi P = V Λ Vᵀ olarak ayrışır', C.amber, 1);
  metricCard(ctx, 1030, 376, 490, 170, '3B KAPSAMA (χ²₃ DAĞILIMI)', '1σ: %19,9 · 3σ: %97,1', '3B’de %99 kapsama için k = 3,37σ gerekir', C.rose, 1);
  metricCard(ctx, 1030, 570, 490, 172, 'KÜRESEL OLASI HATA (SEP)', 'SEP₅₀ = 1,538σ', 'İzotropik 3B kürede noktaların %50 yarıçapı', C.mint, 1);
}

// SAHNE 4 — CEP, R95, DRMS ve 2DRMS Sözlüğü
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('CEP, R95, DRMS ve 2DRMS Sözlüğü', 'Aynı izotropik sensör (σ = 20 m), seçilen 2B metriğe göre 23,5 m ile 60 m arasında 5 farklı sayı verir!');

  // Sol: Eş merkezli 5 metrik çemberi
  D.panel(ctx, 80, 182, 650, 560, { fill: C.card, stroke: withAlpha(a, 0.3), r: 22 });
  const cx = 405, cy = 470, sc = 76; // 1σ = 76 px (20 m)
  const metrics = [
    { name: '3σ Dairesi', mult: 3.0, pct: '%98,89', m: '60,0 m', col: C.rose },
    { name: '2DRMS', mult: 2.8284, pct: '%98,17', m: '56,6 m', col: C.amber },
    { name: 'R95', mult: 2.4477, pct: '%95,00', m: '49,0 m', col: C.sky },
    { name: 'DRMS (√2σ)', mult: 1.4142, pct: '%63,21', m: '28,3 m', col: C.violet },
    { name: 'CEP (%50)', mult: 1.1774, pct: '%50,00', m: '23,5 m', col: C.mint },
  ];
  const hi = reduced ? 2 : Math.floor(mod(t * 0.55, 5));
  metrics.forEach((mt, i) => {
    const isH = i === hi;
    D.circle(ctx, cx, cy, mt.mult * sc, {
      fill: withAlpha(mt.col, isH ? 0.14 : 0.04),
      stroke: mt.col, lw: isH ? 3.2 : 1.7, dash: i === 1 ? [6, 4] : null,
    });
  });
  D.glowDot(ctx, cx, cy, 4.5, C.white, 14, 1);
  D.text(ctx, 'AYNI SENSÖR: σ_x = σ_y = 20 m', cx, 218, { size: 12.5, family: 'mono', weight: 700, color: C.white, align: 'center' });

  // Sağ: 5 metrik kartı + dönüşüm katsayıları
  metrics.slice().reverse().forEach((mt, idx) => {
    const origIdx = 4 - idx;
    const isH = origIdx === hi;
    const ry = 182 + idx * 114;
    D.panel(ctx, 762, ry, 758, 100, {
      fill: isH ? D.mix('#081120', mt.col, 0.16) : C.card,
      stroke: withAlpha(mt.col, isH ? 0.85 : 0.3), r: 16, shadow: isH,
    });
    D.roundRect(ctx, 778, ry + 18, 5, 64, 2.5); ctx.fillStyle = mt.col; ctx.fill();
    D.text(ctx, mt.name, 800, ry + 42, { size: 20, family: 'display', weight: 700, color: C.white });
    D.text(ctx, `Katsayı: ${mt.mult.toFixed(4)}·σ  ·  Kapsama: ${mt.pct}`, 800, ry + 74, { size: 13, family: 'mono', color: C.soft });
    D.text(ctx, mt.m, 1488, ry + 58, { size: 28, family: 'mono', weight: 700, color: mt.col, align: 'right' });
  });
}

export function renderCh03(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
