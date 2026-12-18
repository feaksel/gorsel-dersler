// Bölüm 03 — Z-Dönüşümü ve Transfer Fonksiyonu (4 sahne)
import * as D from '../engine/draw.js';
import { TAU, clamp, lerp, mod, withAlpha } from '../engine/draw.js';
import { freqResponse, biquadFilter, butterworthLowpassBiquad } from '../engine/dsp.js';
import { COL, panelTitle, gridBox, curve, stemPlot, zplane, blockFlow, smooth01 } from '../engine/scene.js';

const T = (E, title, lead) => { E.backdrop(); E.header(title, lead); };

// ---------------------------------------------------------------------------
// S1 — z-Düzlemine Geçiş
// ---------------------------------------------------------------------------
const S1_SEQ = Array.from({ length: 14 }, (_, n) => Math.pow(0.8, n));
function scene1(E) {
  const { ctx, t, u } = E;
  T(E, 'z-Düzlemine Geçiş', 'z-dönüşümü gecikmeyi z⁻¹ ile çarpmaya çevirir; birim çember frekans eksenidir.');
  // Sol: z-düzlemi + ROC
  const P = { x: 68, y: 184, w: 520, h: 584 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'KARMAŞIK z-DÜZLEMİ · ROC |z| > 0,8', COL.accent);
  const cx = P.x + 250, cy = P.y + 292, R = 172;
  // ROC dışı (|z|>0.8) hafif dolgu
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.arc(cx, cy, R * 0.8, 0, TAU, true);
  const g = ctx.createRadialGradient(cx, cy, R * 0.8, cx, cy, R);
  g.addColorStop(0, withAlpha(COL.accent, 0.22)); g.addColorStop(1, withAlpha(COL.accent, 0.04));
  ctx.fillStyle = g; ctx.fill('evenodd'); ctx.restore();
  zplane(ctx, cx, cy, R, [{ re: 0.8, im: 0 }], [], { t, sweep: true, accent: COL.accent, accent2: COL.accent2 });
  // kutup etiketi ve ROC yarıçapı
  D.circle(ctx, cx, cy, R * 0.8, { stroke: withAlpha(COL.amber, 0.6), lw: 1.5, dash: [5, 5] });
  D.text(ctx, 'kutup z = 0,8', cx + R * 0.8 - 6, cy + 32, { size: 11.5, family: 'mono', weight: 600, color: COL.amber, align: 'center' });
  D.text(ctx, '|z| > 0,8', cx - R * 0.5, cy - R * 0.72, { size: 12.5, family: 'mono', weight: 600, color: withAlpha(COL.accent, 0.9) });
  D.text(ctx, 'ROC', cx - R * 0.5, cy - R * 0.72 + 17, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.55)' });
  // birim çemberdeki e^{jω} etiketi
  const a = -t * 0.5;
  const sx = cx + Math.cos(a) * R, sy = cy + Math.sin(a) * R;
  D.text(ctx, 'z = e^{jω}', sx + (Math.cos(a) > 0 ? 12 : -12), sy - 12, { size: 12, family: 'mono', weight: 600, color: COL.accent2, align: Math.cos(a) > 0 ? 'left' : 'right' });
  D.text(ctx, 'ω', cx + Math.cos(a) * R * 0.6, cy + Math.sin(a) * R * 0.6 - 8, { size: 12, family: 'mono', color: COL.accent2 });
  // formül kutusu altta
  D.panel(ctx, P.x + 24, P.y + 470, P.w - 48, 92, { fill: 'rgba(63,224,197,0.06)', stroke: withAlpha(COL.accent, 0.22), r: 12 });
  D.text(ctx, 'X(z) = Σ x[n] · z⁻ⁿ', P.x + 44, P.y + 510, { size: 22, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, 'z = r·e^{jω}  →  r=1 birim çember = frekans ekseni', P.x + 44, P.y + 540, { size: 12, family: 'mono', color: 'rgba(210,226,248,0.68)' });

  // Sağ üst: örnek dizi ve dönüşüm çifti
  const R1 = { x: 616, y: 184, w: 916, h: 292 };
  panelTitle(ctx, R1.x, R1.y, R1.w, R1.h, 'ÖRNEK ÇİFT · x[n] = 0,8ⁿ u[n]  ↔  X(z) = 1 / (1 − 0,8 z⁻¹)', COL.accent2);
  D.text(ctx, 'X(z) = Σ (0,8 z⁻¹)ⁿ = 1 / (1 − 0,8 z⁻¹),   |0,8 z⁻¹| < 1  →  |z| > 0,8', R1.x + 28, R1.y + 62, { size: 13.5, family: 'mono', color: 'rgba(220,234,250,0.82)' });
  const gx = R1.x + 36, gy = R1.y + 92, gw = R1.w - 72, gh = 168;
  gridBox(ctx, gx, gy, gw, gh, { nx: 7, ny: 4, zero: 0.92, xLabel: 'n', xTicks: [0, 2, 4, 6, 8, 10, 12].map((n) => ({ p: (n + 0.5) / 14, l: String(n) })), yTicks: [{ p: 0.92, l: '0' }, { p: 0.5, l: '0,5' }, { p: 0.08, l: '1' }] });
  stemPlot(ctx, gx, gy, gw, gh, S1_SEQ, { color: COL.accent, yMin: -0.08, yMax: 1.05, r: 4, lw: 1.9, highlight: Math.floor(mod(t * 2.4, 14)), highlightColor: COL.amber });

  // Sağ alt: s→z eşlemesi ve yakınsama
  const R2 = { x: 616, y: 500, w: 446, h: 268 };
  panelTitle(ctx, R2.x, R2.y, R2.w, R2.h, 's-DÜZLEMİ → z-DÜZLEMİ', COL.violet);
  // mini s düzlemi
  const scx = R2.x + 116, scy = R2.y + 136, sr = 70;
  D.line(ctx, scx - sr - 14, scy, scx + sr + 14, scy, { color: 'rgba(205,225,255,0.2)', lw: 1.2 });
  D.line(ctx, scx, scy - sr - 14, scx, scy + sr + 14, { color: 'rgba(205,225,255,0.2)', lw: 1.2 });
  ctx.fillStyle = withAlpha(COL.violet, 0.08); ctx.fillRect(scx - sr, scy - sr, sr, sr * 2);
  D.text(ctx, 'sol yarı: kararlı', scx - sr, scy - sr - 8, { size: 10.5, family: 'mono', color: withAlpha(COL.violet, 0.85) });
  D.text(ctx, 'σ', scx + sr + 10, scy + 4, { size: 11, family: 'mono', color: 'rgba(206,224,246,0.6)' });
  D.text(ctx, 'jΩ', scx + 8, scy - sr - 10, { size: 11, family: 'mono', color: 'rgba(206,224,246,0.6)' });
  // hareketli eşleme noktası
  const sph = mod(t * 0.2, 1);
  D.glowDot(ctx, scx - sr * 0.5 * (0.5 + 0.5 * Math.sin(t * 0.7)), scy - sr * 0.55 * Math.cos(t * 0.9), 4, COL.violet, 12, 0.9);
  D.arrow(ctx, scx + sr + 18, scy, scx + sr + 66, scy, { color: COL.amber, lw: 2 });
  D.text(ctx, 'z = e^{sT}', scx + sr + 42, scy - 12, { size: 11.5, family: 'mono', weight: 600, color: COL.amber, align: 'center' });
  // mini z düzlemi
  const zcx = R2.x + 336, zcy = scy, zr = 58;
  D.circle(ctx, zcx, zcy, zr, { stroke: withAlpha(COL.accent, 0.7), lw: 1.6, dash: [3, 4] });
  D.line(ctx, zcx - zr - 12, zcy, zcx + zr + 12, zcy, { color: 'rgba(205,225,255,0.2)', lw: 1.1 });
  D.line(ctx, zcx, zcy - zr - 12, zcx, zcy + zr + 12, { color: 'rgba(205,225,255,0.2)', lw: 1.1 });
  D.circle(ctx, zcx - 24, zcy - 12, 4, { fill: COL.violet });
  D.circle(ctx, zcx + 20, zcy + 18, 4, { fill: COL.violet });
  D.text(ctx, 'daire içi: |z|<1', zcx - zr, zcy + zr + 24, { size: 10.2, family: 'mono', color: 'rgba(206,224,246,0.6)' });

  // Sağ alt 2: yakınsama bölgesi notu
  const R3 = { x: 1082, y: 500, w: 450, h: 268 };
  panelTitle(ctx, R3.x, R3.y, R3.w, R3.h, 'YAKINSAMA BÖLGESİ NEDEN ÖNEMLİ?', COL.amber);
  const notes = [
    ['Sağ yönlü (nedensel) dizi', 'ROC: en dıştaki kutbun dışı', COL.accent],
    ['Sol yönlü dizi', 'ROC: en içteki kutbun içi', COL.accent2],
    ['İki yönlü dizi', 'ROC: kutuplar arasında halka', COL.violet],
  ];
  notes.forEach(([a, b, c], i) => {
    const y = R3.y + 58 + i * 58;
    D.roundRect(ctx, R3.x + 24, y, 4, 34, 2); ctx.fillStyle = c; ctx.fill();
    D.text(ctx, a, R3.x + 40, y + 14, { size: 13, family: 'display', weight: 600, color: '#f4f8fe' });
    D.text(ctx, b, R3.x + 40, y + 33, { size: 11.5, family: 'mono', color: 'rgba(212,228,246,0.64)' });
  });
  D.text(ctx, 'Aynı H(z), ROC’a göre farklı diziye karşılık gelir.', R3.x + 24, R3.y + R3.h - 20, { size: 12, color: 'rgba(214,228,246,0.65)' });
  void u; void sph;
}

// ---------------------------------------------------------------------------
// S2 — Kutuplar, Sıfırlar, ROC
// ---------------------------------------------------------------------------
const S2_B = [1, -0.5], S2_A = [1, -0.8];
const S2_RESP = freqResponse(S2_B, S2_A, 200);
function scene2(E) {
  const { ctx, t, u } = E;
  T(E, 'Kutuplar, Sıfırlar, ROC', '|H(e^{jω})| = sıfırlara uzaklıklar çarpımı / kutuplara uzaklıklar çarpımı.');
  // Sol z-düzlemi ve geometrik ölçüm
  const P = { x: 68, y: 184, w: 560, h: 584 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'H(z) = (1 − 0,5z⁻¹) / (1 − 0,8z⁻¹)', COL.accent);
  const cx = P.x + 280, cy = P.y + 286, R = 180;
  zplane(ctx, cx, cy, R, [{ re: 0.8, im: 0 }], [{ re: 0.5, im: 0 }], { t, sweep: true, accent: COL.accent, accent2: COL.accent2 });
  const a = -t * 0.5;
  const sx = cx + Math.cos(a) * R, sy = cy + Math.sin(a) * R;
  const zx = cx + 0.5 * R, px = cx + 0.8 * R, pyP = cy;
  D.line(ctx, zx, cy, sx, sy, { color: withAlpha(COL.accent2, 0.75), lw: 1.8 });
  D.line(ctx, px, cy, sx, sy, { color: withAlpha(COL.amber, 0.75), lw: 1.8 });
  const dz = Math.hypot(sx - zx, sy - cy), dp = Math.hypot(sx - px, sy - pyP);
  const Hnow = dz / dp;
  D.text(ctx, 'sıfır 0,5', zx, cy + 34, { size: 11.5, family: 'mono', weight: 600, color: COL.accent2, align: 'center' });
  D.text(ctx, 'kutup 0,8', px, cy - 28, { size: 11.5, family: 'mono', weight: 600, color: COL.amber, align: 'center' });
  D.text(ctx, `r_z = ${(dz / R).toFixed(3)}`, (zx + sx) / 2, (cy + sy) / 2 - 10, { size: 11.5, family: 'mono', weight: 600, color: COL.accent2, align: 'center' });
  D.text(ctx, `r_p = ${(dp / R).toFixed(3)}`, (px + sx) / 2, (pyP + sy) / 2 + 18, { size: 11.5, family: 'mono', weight: 600, color: COL.amber, align: 'center' });
  // büyük canlı oran
  D.panel(ctx, P.x + 24, P.y + 478, P.w - 48, 84, { fill: 'rgba(63,224,197,0.06)', stroke: withAlpha(COL.accent, 0.22), r: 12 });
  D.text(ctx, `|H(e^{jω})| = r_z / r_p = ${(dz / R).toFixed(3)} / ${(dp / R).toFixed(3)} = ${Hnow.toFixed(3)}`, P.x + 44, P.y + 514, { size: 15.5, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, `ω = ${((a % TAU + TAU) % TAU).toFixed(2)} rad  ·  kazanç ${(20 * Math.log10(Hnow)).toFixed(1)} dB`, P.x + 44, P.y + 542, { size: 12, family: 'mono', color: 'rgba(210,226,248,0.68)' });

  // Sağ: frekans yanıtı (gerçek hesap)
  const Q = { x: 656, y: 184, w: 876, h: 380 };
  panelTitle(ctx, Q.x, Q.y, Q.w, Q.h, 'FREKANS YANITI |H(e^{jω})| · GERÇEK HESAP (200 NOKTA)', COL.accent2);
  const gx = Q.x + 58, gy = Q.y + 58, gw = Q.w - 96, gh = 244;
  const maxDb = 10, minDb = -30;
  gridBox(ctx, gx, gy, gw, gh, { nx: 8, ny: 4, xLabel: 'ω (rad/örnek)', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: 'π/4' }, { p: 0.5, l: 'π/2' }, { p: 0.75, l: '3π/4' }, { p: 1, l: 'π' }], yLabel: '|H| dB', yTicks: [{ p: 1, l: '+10' }, { p: 0.5, l: '−10' }, { p: 0, l: '−30' }] });
  const magDb = S2_RESP.magDb.map((v) => clamp(v, minDb, maxDb));
  curve(ctx, gx, gy, gw, gh, (uu) => { const i = Math.round(uu * (magDb.length - 1)); return (magDb[i] - minDb) / (maxDb - minDb); }, { color: COL.accent, lw: 2.8, vMin: 0, vMax: 1, glow: 10, samples: 180 });
  // 0 dB çizgisi
  const y0 = gy + gh * (1 - (0 - minDb) / (maxDb - minDb));
  D.line(ctx, gx, y0, gx + gw, y0, { color: 'rgba(255,255,255,0.16)', lw: 1.1, dash: [4, 5] });
  // canlı ω imleci
  const wnow = ((-a) % TAU + TAU) % TAU;
  const wp = wnow / Math.PI;
  const idx = Math.round(clamp(wp, 0, 1) * (magDb.length - 1));
  const vNow = clamp(magDb[idx], minDb, maxDb);
  const py = gy + gh * (1 - (vNow - minDb) / (maxDb - minDb));
  D.line(ctx, gx + gw * clamp(wp, 0, 1), gy, gx + gw * clamp(wp, 0, 1), gy + gh, { color: withAlpha('#ffffff', 0.3), lw: 1.3 });
  D.glowDot(ctx, gx + gw * clamp(wp, 0, 1), py, 5, '#ffffff', 14, 1);
  D.tag(ctx, gx + gw * clamp(wp, 0, 1) + (wp > 0.8 ? -14 : 14), py + (py < gy + 40 ? 26 : -24), `${S2_RESP.mag[idx].toFixed(2)} (${magDb[idx].toFixed(1)} dB)`, { color: COL.amber, bg: 'rgba(20,14,6,0.88)', border: withAlpha(COL.amber, 0.35), size: 11.5, align: wp > 0.8 ? 'right' : 'left', upper: false });
  // tepe değeri
  D.text(ctx, 'DC kazancı 2,5 (+8 dB)', gx + 8, y0 - 10, { size: 11.5, family: 'mono', weight: 600, color: COL.amber });

  // Sağ alt: anahtar değerler + kutupların etkisi
  const R2 = { x: 656, y: 584, w: 876, h: 184 };
  panelTitle(ctx, R2.x, R2.y, R2.w, R2.h, 'ANAHTAR FREKANSLAR & GEOMETRİK YORUM', COL.amber);
  const vals = [
    ['ω = 0 (DC)', '|H(1)| = 0,5 / 0,2 = 2,50', '+7,96 dB', COL.amber],
    ['ω = π/2', '|H(j)| = √(1+0,25)/√(1+0,64) = 0,873', '−1,18 dB', COL.accent2],
    ['ω = π (Nyquist)', '|H(−1)| = 1,5 / 1,8 = 0,833', '−1,58 dB', COL.accent],
  ];
  vals.forEach(([a2, b2, c2, col], i) => {
    const x = R2.x + 28 + i * 278;
    D.panel(ctx, x, R2.y + 48, 262, 104, { fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(col, 0.25), r: 11 });
    D.text(ctx, a2, x + 14, R2.y + 72, { size: 11.5, family: 'mono', weight: 600, color: col });
    D.text(ctx, b2, x + 14, R2.y + 100, { size: 12, family: 'mono', color: '#f4f8fe' });
    D.text(ctx, c2, x + 14, R2.y + 130, { size: 14, family: 'mono', weight: 600, color: col });
  });
  void u;
}

// ---------------------------------------------------------------------------
// S3 — Kararlılık ve Ters z-Dönüşümü
// ---------------------------------------------------------------------------
const S3_CASES = [
  { label: 'KARARLI', r: 0.75, th: 0.8, color: COL.green, note: '|p| < 1 → söner', txt: 'h[n] → 0' },
  { label: 'MARJİNAL', r: 1.0, th: 0.8, color: COL.amber, note: '|p| = 1 → sınırda', txt: 'sabit genlik' },
  { label: 'KARARSIZ', r: 1.12, th: 0.8, color: COL.red, note: '|p| > 1 → büyür', txt: 'h[n] → ∞' },
];
function scene3(E) {
  const { ctx, t, u } = E;
  T(E, 'Kararlılık ve Ters z-Dönüşümü', 'Nedensel sistem kararlıdır ⇔ tüm kutuplar birim çemberin içindedir.');
  // Üst sıra: üç kutup durumu (z-düzlemi + dürtü yanıtı)
  S3_CASES.forEach((cs, i) => {
    const x = 68 + i * 400;
    const P = { x, y: 184, w: 376, h: 332 };
    panelTitle(ctx, P.x, P.y, P.w, P.h, cs.label, cs.color);
    const cx = P.x + 100, cy = P.y + 164, R = 68;
    zplane(ctx, cx, cy, R, [{ re: cs.r * Math.cos(cs.th), im: cs.r * Math.sin(cs.th), unstable: cs.r > 1 }, { re: cs.r * Math.cos(cs.th), im: -cs.r * Math.sin(cs.th), unstable: cs.r > 1 }], [], { t, sweep: true, accent: cs.color, accent2: COL.accent2, labels: false, stabilityFill: true });
    D.text(ctx, cs.note, P.x + 30, P.y + P.h - 24, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(cs.color, 0.95) });
    // zaman yanıtı mini grafik
    const gx = P.x + 196, gy = P.y + 64, gw = P.w - 220, gh = 190;
    gridBox(ctx, gx, gy, gw, gh, { nx: 4, ny: 3, zero: 0.5 });
    const N = 40;
    const vals = Array.from({ length: N }, (_, n) => {
      const env = n === 0 ? 1 : Math.pow(cs.r, n);
      if (Math.abs(cs.r - 1) < 1e-6) return Math.cos(cs.th * n);
      return env * Math.cos(cs.th * n) / Math.max(1, 1);
    });
    // her panel kendi tepe değerine göre ölçeklenir: sönüm/ıraksama biçimi net görünür
    const vPeak = Math.max(...vals.map((v) => Math.abs(v)), 1e-9);
    const norm = (v) => clamp(v / vPeak, -1.08, 1.08);
    curve(ctx, gx, gy, gw, gh, (uu) => norm(vals[Math.min(N - 1, Math.round(uu * (N - 1)))]), { color: cs.color, lw: 2, vMin: -1.15, vMax: 1.15, samples: 140 });
    // canlı nokta
    const nn = Math.floor(mod(t * 12, N));
    const vv = norm(vals[nn]);
    D.glowDot(ctx, gx + gw * (nn / (N - 1)), gy + gh * (1 - (vv + 1.15) / 2.3), 3.6, '#ffffff', 10, 0.9);
    D.text(ctx, cs.txt, gx + gw, gy - 10, { size: 11, family: 'mono', weight: 600, color: cs.color, align: 'right' });
    D.text(ctx, 'kendi tepe değerine normalize', gx, gy + gh + 16, { size: 9.2, family: 'mono', color: 'rgba(206,224,246,0.45)' });
  });

  // Alt sol: kısmi kesirlerle ters z-dönüşümü (gerçek örnek)
  const P = { x: 68, y: 540, w: 900, h: 228 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'TERS z-DÖNÜŞÜMÜ · KISMİ KESİRLER (ÖRNEK)', COL.accent);
  D.text(ctx, 'H(z) = 1 / [(1 − 0,5z⁻¹)(1 − 0,8z⁻¹)]', P.x + 28, P.y + 62, { size: 16, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, '= −1,6667 / (1 − 0,5z⁻¹) + 2,6667 / (1 − 0,8z⁻¹)', P.x + 28, P.y + 92, { size: 14.5, family: 'mono', color: 'rgba(220,234,250,0.86)' });
  D.text(ctx, 'h[n] = (−1,6667 · 0,5ⁿ + 2,6667 · 0,8ⁿ) u[n]', P.x + 28, P.y + 122, { size: 15, family: 'mono', weight: 600, color: COL.amber });
  D.text(ctx, 'ROC: |z| > 0,8 (nedensel) → h[0]=1 · h[1]=1,30 · h[2]=1,29 · h[∞]=0 → kararlı', P.x + 28, P.y + 150, { size: 12.2, family: 'mono', color: 'rgba(210,226,248,0.68)' });
  // hesaplanan h[n] stem
  const hn = Array.from({ length: 12 }, (_, n) => -1.6666667 * Math.pow(0.5, n) + 2.6666667 * Math.pow(0.8, n));
  stemPlot(ctx, P.x + 580, P.y + 52, 288, 116, hn, { color: COL.amber, yMin: -0.1, yMax: 1.75, r: 3, lw: 1.5, highlight: Math.floor(mod(t * 2.2, 12)), highlightColor: '#ffffff' });
  D.text(ctx, 'h[n]', P.x + 580, P.y + 190, { size: 11, family: 'mono', color: 'rgba(206,224,246,0.55)' });

  // Alt sağ: nedensel kararlılık kuralı
  const R = { x: 992, y: 540, w: 540, h: 228 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, 'KARARLILIK KURALI (NEDENSEL)', COL.amber);
  D.text(ctx, '|p_k| < 1   ∀k', R.x + 30, R.y + 78, { size: 32, family: 'mono', weight: 700, color: COL.accent });
  D.text(ctx, 'Birim çember ROC içinde olmalı;', R.x + 30, R.y + 112, { size: 13, color: 'rgba(218,232,249,0.8)' });
  D.text(ctx, 'kutup çember dışına çıkarsa h[n] üstel büyür.', R.x + 30, R.y + 134, { size: 13, color: 'rgba(218,232,249,0.8)' });
  D.text(ctx, 'Çember üzerinde kutup: sönmeyen salınım (marjinal).', R.x + 30, R.y + 164, { size: 12.5, family: 'mono', color: withAlpha(COL.amber, 0.9) });
  // mini animasyon: kutup yarıçapı zamanla büyüyüp küçülüyor mu? sabit kural göstergesi
  const rr = 0.78 + 0.1 * Math.sin(t * 0.6);
  D.circle(ctx, R.x + 470, R.y + 112, 40, { stroke: withAlpha(COL.accent2, 0.6), lw: 1.5, dash: [3, 4] });
  D.circle(ctx, R.x + 470 + rr * 40 * Math.cos(0.7), R.y + 112 - rr * 40 * Math.sin(0.7), 4, { fill: COL.amber });
  D.circle(ctx, R.x + 470 + rr * 40 * Math.cos(0.7), R.y + 112 + rr * 40 * Math.sin(0.7), 4, { fill: COL.amber });
  void u; void smooth01;
}

// ---------------------------------------------------------------------------
// S4 — Transfer Fonksiyonundan Filtreye
// ---------------------------------------------------------------------------
const S4_A = 0.9;
const S4_B = [1 - S4_A], S4_D = [1, -S4_A];
const S4_RESP = freqResponse(S4_B, S4_D, 200);
const S4_X = [0, 1, 1, 1, 0.4, -0.6, 0.8, -0.3, 0.2, 0, 0, 0, 0, 0, 0, 0, 0, 0];
const S4_Y = biquadFilter(S4_X, S4_B, S4_D);
function scene4(E) {
  const { ctx, t, u } = E;
  const wc = Math.acos((-1 + 4 * S4_A - S4_A * S4_A) / (2 * S4_A));
  const fc = (wc * 8000) / TAU;
  T(E, 'Transfer Fonksiyonundan Filtreye', `H(z) = (1−a)/(1−a z⁻¹), a = 0,9 → fc ≈ ${fc.toFixed(0)} Hz (fs = 8 kHz). Tek katsayı, tek kutup, gerçek zamanlı özyineleme.`);
  // Sol: frekans yanıtı (gerçek hesap)
  const P = { x: 68, y: 184, w: 760, h: 360 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'BİRİNCİ DERECE ALÇAK GEÇİREN · |H(e^{jω})|', COL.accent);
  const gx = P.x + 58, gy = P.y + 60, gw = P.w - 96, gh = 224;
  gridBox(ctx, gx, gy, gw, gh, { nx: 8, ny: 4, xLabel: 'ω (rad/örnek)', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: 'π/4' }, { p: 0.5, l: 'π/2' }, { p: 0.75, l: '3π/4' }, { p: 1, l: 'π' }], yLabel: '|H| dB', yTicks: [{ p: 1, l: '0' }, { p: 0.5, l: '−15' }, { p: 0.02, l: '−30' }] });
  curve(ctx, gx, gy, gw, gh, (uu) => { const v = S4_RESP.magDb[Math.round(uu * (S4_RESP.magDb.length - 1))]; return clamp((v + 32) / 32, 0, 1); }, { color: COL.accent, lw: 2.8, vMin: 0, vMax: 1, glow: 10, samples: 180 });
  // -3 dB çizgisi
  const y3 = gy + gh * (1 - (32 - 3) / 32);
  D.line(ctx, gx, y3, gx + gw, y3, { color: withAlpha(COL.amber, 0.65), lw: 1.3, dash: [4, 4] });
  D.text(ctx, '−3 dB', gx + 8, y3 - 8, { size: 11, family: 'mono', color: COL.amber });
  D.line(ctx, gx + gw * (wc / Math.PI), gy, gx + gw * (wc / Math.PI), gy + gh, { color: withAlpha(COL.amber, 0.7), lw: 1.4, dash: [4, 4] });
  D.text(ctx, `ωc ≈ 0,105 rad → ${fc.toFixed(0)} Hz`, gx + gw * (wc / Math.PI) + 10, gy + 22, { size: 12, family: 'mono', weight: 600, color: COL.amber });
  // canlı tarama
  const wu = mod(t * 0.12, 1), idx = Math.round(wu * (S4_RESP.magDb.length - 1));
  const vv = clamp((S4_RESP.magDb[idx] + 32) / 32, 0, 1);
  D.line(ctx, gx + gw * wu, gy, gx + gw * wu, gy + gh, { color: withAlpha('#ffffff', 0.28), lw: 1.2 });
  D.glowDot(ctx, gx + gw * wu, gy + gh * (1 - vv), 4.4, '#ffffff', 12, 0.9);
  D.text(ctx, `y[n] = (1 − a)·x[n] + a·y[n − 1] = 0,1·x[n] + 0,9·y[n − 1]`, P.x + 30, P.y + P.h - 16, { size: 13, family: 'mono', weight: 600, color: '#eaf2fd' });

  // Sağ: kutup-sıfır mini + katsayı
  const R = { x: 856, y: 184, w: 676, h: 360 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, 'KUTUP-SIFIR & KATSAYILAR', COL.accent2);
  const cx = R.x + 130, cy = R.y + 190, Rz = 104;
  zplane(ctx, cx, cy, Rz, [{ re: 0.9, im: 0 }], [], { t, sweep: true, accent: COL.accent, accent2: COL.accent2, labels: false });
  D.text(ctx, 'kutup 0,9', cx + 0.9 * Rz, cy - 26, { size: 11.5, family: 'mono', weight: 600, color: COL.amber, align: 'center' });
  D.text(ctx, 'nyquist kazancı', cx, R.y + R.h - 38, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.55)', align: 'center' });
  D.text(ctx, '0,1/1,9 = 0,053 (−25,6 dB)', cx, R.y + R.h - 20, { size: 11.5, family: 'mono', weight: 600, color: COL.accent2, align: 'center' });
  // katsayılar
  D.text(ctx, 'b = [0,1]   a = [1, −0,9]', R.x + 286, R.y + 76, { size: 16, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, '1 katsayı → 1 çarpım + 1 toplama', R.x + 286, R.y + 104, { size: 12, color: 'rgba(214,228,246,0.68)' });
  // biquad örneği (gerçek Butterworth 1 kHz @ 8 kHz)
  const bq = butterworthLowpassBiquad(0.125, 1);
  D.panel(ctx, R.x + 272, R.y + 128, 380, 196, { fill: 'rgba(255,194,102,0.05)', stroke: withAlpha(COL.amber, 0.24), r: 12 });
  D.text(ctx, 'BIQUAD ÖRNEĞİ · 2. DERECE BUTTERWORTH', R.x + 288, R.y + 152, { size: 10.5, family: 'mono', weight: 600, color: COL.amber, ls: 0.8 });
  D.text(ctx, 'fs = 8 kHz, fc = 1 kHz (ön-bükülmeli)', R.x + 288, R.y + 174, { size: 11.5, family: 'mono', color: 'rgba(210,226,248,0.62)' });
  D.text(ctx, `b = [${bq.b.map((v) => v.toFixed(4)).join(', ')}]`, R.x + 288, R.y + 208, { size: 12.5, family: 'mono', color: '#f4f8fe' });
  D.text(ctx, `a = [1, ${bq.a[1].toFixed(4)}, ${bq.a[2].toFixed(4)}]`, R.x + 288, R.y + 234, { size: 12.5, family: 'mono', color: '#f4f8fe' });
  D.text(ctx, 'y[n] = b₀x[n] + b₁x[n−1] + b₂x[n−2]', R.x + 288, R.y + 266, { size: 12, family: 'mono', color: 'rgba(212,228,246,0.72)' });
  D.text(ctx, '       − a₁y[n−1] − a₂y[n−2]', R.x + 288, R.y + 288, { size: 12, family: 'mono', color: 'rgba(212,228,246,0.72)' });
  D.text(ctx, '2 kutup, 2 sıfır · kararlılık: |a₂|<1, |a₁|<1+a₂', R.x + 288, R.y + 312, { size: 10.8, family: 'mono', color: withAlpha(COL.green, 0.9) });

  // Alt: canlı özyineleme x[n] → y[n]
  const B = { x: 68, y: 566, w: 1464, h: 202 };
  panelTitle(ctx, B.x, B.y, B.w, B.h, 'CANLI ÖZYİNELEME · x[n] (mavi) → y[n] = 0,1·x[n] + 0,9·y[n−1] (turkuaz)', COL.accent);
  const bx = B.x + 40, by = B.y + 52, bw = B.w - 80, bh = 122;
  gridBox(ctx, bx, by, bw, bh, { nx: 18, ny: 4, zero: 0.86, xLabel: 'n' });
  const cur = Math.floor(mod(t * 3.4, S4_X.length));
  stemPlot(ctx, bx, by, bw, bh, S4_X, { color: withAlpha(COL.accent2, 0.85), yMin: -0.8, yMax: 1.05, r: 2.8, lw: 1.3, highlight: cur, highlightColor: COL.accent2 });
  const smoothY = (uu) => { const x = uu * (S4_Y.length - 1); const i = Math.min(S4_Y.length - 2, Math.floor(x)); const f = x - i; return lerp(S4_Y[i], S4_Y[i + 1], f); };
  curve(ctx, bx, by, bw, bh, smoothY, { color: COL.accent, lw: 2.6, vMin: -0.8, vMax: 1.05, glow: 8, samples: 240 });
  D.line(ctx, bx + bw * (cur / (S4_X.length - 1)), by, bx + bw * (cur / (S4_X.length - 1)), by + bh, { color: withAlpha('#ffffff', 0.28), lw: 1.2 });
  D.text(ctx, `n=${String(cur).padStart(2, '0')} · x=${S4_X[cur]} · y=${S4_Y[cur].toFixed(4)}`, B.x + B.w - 34, B.y + 34, { size: 12, family: 'mono', weight: 600, color: COL.amber, align: 'right' });
  void u;
}

export function renderCh03(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
