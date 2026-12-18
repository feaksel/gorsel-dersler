// Bölüm 10 — Spektral Kestirim (4 sahne)
import * as D from '../engine/draw.js';
import { TAU, clamp, lerp, mod, withAlpha } from '../engine/draw.js';
import { spectrum, windowValues, randnGen, mulberry32, welchPSD, fft } from '../engine/dsp.js';
import { COL, panelTitle, gridBox, curve, stemPlot, blockFlow, smooth01 } from '../engine/scene.js';

const T = (E, title, lead) => { E.backdrop(); E.header(title, lead); };
const db = (m) => 20 * Math.log10(Math.max(m, 1e-9));
const db10 = (m) => 10 * Math.log10(Math.max(m, 1e-20));

// ---------------------------------------------------------------------------
// S1 — Periodogram ve Beklenen Değer
// ---------------------------------------------------------------------------
const S1_FS = 8000, S1_N = 1024;
const S1_X = (() => { const rnd = randnGen(1010); return Array.from({ length: S1_N }, (_, n) => 0.5 * Math.cos(TAU * 1000 * n / S1_FS + 0.3) + 0.25 * Math.cos(TAU * 2200 * n / S1_FS + 1.2) + 0.5 * rnd()); })();
const S1_MAG = Array.from(spectrum(S1_X, { window: windowValues('rect', S1_N) }));
const S1_REF = S1_MAG.map((_, k) => {
  const f = (k * S1_FS) / S1_N;
  const nf = 0.5 * Math.sqrt(2 / S1_N);
  let v = nf;
  if (Math.abs(f - 1000) < 3.91) v = Math.max(v, 0.5);
  if (Math.abs(f - 2200) < 3.91) v = Math.max(v, 0.25);
  return v;
});
// Varyans deneyi: beyaz gürültüde tek kutu periodogramı std/mean (N sabit değil!)
const S1_VAR = (() => {
  const Ns = [64, 128, 256, 512, 1024];
  const trials = 90, bin = 3;
  return Ns.map((N) => {
    const rnd = mulberry32(77 + N);
    const vals = [];
    for (let tr = 0; tr < trials; tr++) {
      const x = Array.from({ length: N }, () => rnd() * 2 - 1);
      const M = spectrum(x, { window: windowValues('rect', N) });
      vals.push(M[bin] * M[bin]);
    }
    const mean = vals.reduce((a, b) => a + b, 0) / trials;
    const sd = Math.sqrt(vals.reduce((a, b) => a + (b - mean) * (b - mean), 0) / trials);
    return { N, ratio: sd / mean };
  });
})();
function scene1(E) {
  const { ctx, t, u } = E;
  T(E, 'Periodogram ve Beklenen Değer', 'Tek periodogramın beklenen değeri doğru ama varyansı N’den bağımsız: tutarsız. Çözüm, birçok segmentin gücünü ortalamak.');
  // Sol: tek periodogram vs gerçek spektrum
  const P = { x: 68, y: 184, w: 920, h: 384 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'TEK PERİODOGRAM · 1 kHz (0,5) + 2,2 kHz (0,25) + beyaz gürültü σ=0,5, N=1024', COL.accent);
  const gx = P.x + 60, gy = P.y + 58, gw = P.w - 100, gh = 226;
  gridBox(ctx, gx, gy, gw, gh, { nx: 8, ny: 4, xLabel: 'frekans (Hz)', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: '1k' }, { p: 0.5, l: '2k' }, { p: 0.75, l: '3k' }, { p: 1, l: '4k' }], yLabel: 'dB (tepe = 0)', yTicks: [{ p: 1, l: '0' }, { p: 0.6, l: '−25' }, { p: 0.1, l: '−60' }] });
  const N = S1_MAG.length - 1;
  const map = (uu) => clamp((db(S1_MAG[Math.round(uu * N)] / 0.5) + 70) / 72, 0, 1);
  curve(ctx, gx, gy, gw, gh, map, { color: COL.accent, lw: 1.6, vMin: 0, vMax: 1, samples: 620, glow: 4 });
  curve(ctx, gx, gy, gw, gh, (uu) => clamp((db(S1_REF[Math.round(uu * N)] / 0.5) + 70) / 72, 0, 1), { color: COL.amber, lw: 2, vMin: 0, vMax: 1, dash: [6, 5], samples: 400 });
  D.text(ctx, 'periodogram (tek gerçekleşme, gürültülü)', gx + 10, gy + 20, { size: 11.5, family: 'mono', weight: 600, color: COL.accent });
  D.text(ctx, 'beklenen spektrum: 2 ton + düz gürültü tabanı', gx + 10, gy + 42, { size: 11.5, family: 'mono', weight: 600, color: COL.amber });
  const cur = mod(t * 0.12, 1);
  D.line(ctx, gx + gw * cur, gy, gx + gw * cur, gy + gh, { color: withAlpha('#ffffff', 0.3), lw: 1.2 });
  D.glowDot(ctx, gx + gw * cur, gy + gh * (1 - map(cur)), 4.2, '#ffffff', 12, 0.95);
  D.text(ctx, 'Her kutu üstel dağılımlı: tepe/çukur farkı 10–15 dB’ye ulaşabilir; N büyütmek bunu azaltmaz.', gx, P.y + P.h - 16, { size: 12.3, color: 'rgba(214,228,246,0.68)' });

  // Sağ: std/mean bar grafiği (gerçek Monte Carlo)
  const R = { x: 1016, y: 184, w: 516, h: 384 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, 'VARYANS DENEYİ · std / ort (beyaz gürültü)', COL.amber);
  const bx = R.x + 52, by = R.y + 66, bw = R.w - 84, bh = 204;
  gridBox(ctx, bx, by, bw, bh, { nx: 5, ny: 4, xLabel: 'N (FFT uzunluğu)', yLabel: 'std / ort', xTicks: S1_VAR.map((v, i) => ({ p: (i + 0.5) / 5, l: String(v.N) })), yTicks: [{ p: 0.5, l: '0,5' }, { p: 1, l: '1,0' }] });
  S1_VAR.forEach((v, i) => {
    const x = bx + bw * ((i + 0.5) / 5), hh = clamp(v.ratio, 0, 1.3) * bh * 0.8;
    const act = i === Math.floor(mod(t * 1.4, 5));
    D.roundRect(ctx, x - 26, by + bh - hh, 52, hh, 6); ctx.fillStyle = withAlpha(act ? COL.amber : COL.accent, act ? 0.85 : 0.5); ctx.fill();
    D.text(ctx, v.ratio.toFixed(2), x, by + bh - hh - 8, { size: 11.5, family: 'mono', weight: 600, color: act ? COL.amber : '#f4f8fe', align: 'center' });
  });
  D.line(ctx, bx, by + bh * 0.2, bx + bw, by + bh * 0.2, { color: withAlpha(COL.red, 0.7), lw: 1.4, dash: [5, 4] });
  D.text(ctx, 'teorik: 1,00 → N’den bağımsız!', bx + bw - 6, by + bh * 0.2 - 8, { size: 11, family: 'mono', weight: 600, color: COL.red, align: 'right' });
  D.text(ctx, '90 bağımsız deneme, sabit kutu (k=3).', R.x + 28, R.y + R.h - 58, { size: 11.5, color: 'rgba(214,228,246,0.66)' });
  D.text(ctx, 'Varyansı düşürmek için ortalamak şart (Welch).', R.x + 28, R.y + R.h - 34, { size: 11.5, color: 'rgba(214,228,246,0.66)' });

  // Alt: periodogram tanımı ve özellikleri
  const B = { x: 68, y: 588, w: 1464, h: 104 };
  D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(6,12,23,0.72)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  D.text(ctx, 'P̂(ω) = (1/N)·|Σ x[n]·e^(−jωn)|²', B.x + 30, B.y + 46, { size: 20, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, 'E{P̂} → Sxx(ω) (tutarlı beklenti)  ·  Var{P̂} ≈ Sxx²(ω) (N’den bağımsız!)', B.x + 30, B.y + 78, { size: 13, family: 'mono', color: 'rgba(214,228,246,0.74)' });
  D.text(ctx, 'Δf = fs/N = 7,81 Hz', B.x + B.w - 30, B.y + 62, { size: 14, family: 'mono', weight: 600, color: COL.amber, align: 'right' });
  void u;
}

// ---------------------------------------------------------------------------
// S2 — Welch Yöntemi
// ---------------------------------------------------------------------------
const S2_FS = 8000, S2_LEN = 8192;
const S2_X = (() => { const rnd = randnGen(2020); return Array.from({ length: S2_LEN }, (_, n) => 0.5 * Math.cos(TAU * 1000 * n / S2_FS + 0.2) + 0.28 * Math.cos(TAU * 2500 * n / S2_FS + 1.4) + 0.35 * rnd()); })();
const S2_PER = (() => { const N = 1024; const out = new Array(N / 2 + 1).fill(0); let cnt = 0; for (let s = 0; s + N <= S2_LEN; s += N) { const M = spectrum(S2_X.slice(s, s + N), { window: windowValues('rect', N) }); for (let k = 0; k <= N / 2; k++) out[k] += M[k] * M[k]; cnt++; } return out.map((v) => Math.sqrt(v / cnt)); })();
const S2_W256 = welchPSD(S2_X, { N: 256, overlap: 0.5, winName: 'hann', fs: S2_FS });
const S2_W1024 = welchPSD(S2_X, { N: 1024, overlap: 0.5, winName: 'hann', fs: S2_FS });
const S2_W64 = welchPSD(S2_X, { N: 64, overlap: 0.5, winName: 'hann', fs: S2_FS });
function scene2(E) {
  const { ctx, t, u } = E;
  T(E, 'Welch Yöntemi', 'Kaydı üst üste binen K parçaya böl, pencerele, FFT karelerini ortala: varyans ~1/K azalır, çözünürlük segment uzunluğuna bağlıdır.');
  const P = { x: 68, y: 184, w: 940, h: 390 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'AYNI KAYIT (8192 örnek, 1,024 s) · DÖRT KESTİRİM KARŞILAŞTIRMASI', COL.accent);
  const gx = P.x + 60, gy = P.y + 58, gw = P.w - 100, gh = 238;
  gridBox(ctx, gx, gy, gw, gh, { nx: 8, ny: 4, xLabel: 'frekans (Hz)', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: '1k' }, { p: 0.5, l: '2k' }, { p: 0.75, l: '3k' }, { p: 1, l: '4k' }], yLabel: 'dB (tepe = 0)', yTicks: [{ p: 1, l: '0' }, { p: 0.6, l: '−25' }, { p: 0.1, l: '−60' }] });
  const nrm = (arr) => { const mx = Math.max(...arr); return arr.map((v) => v / mx); };
  const line = (arr, col, lw, dash = null, alpha = 1) => {
    const a = nrm(arr); const n = a.length;
    curve(ctx, gx, gy, gw, gh, (uu) => clamp((db10(a[Math.round(uu * (n - 1))]) + 70) / 72, 0, 1), { color: col, lw, vMin: 0, vMax: 1, dash, alpha, samples: 500 });
  };
  line(S2_PER, withAlpha(COL.gray, 0.85), 1.1, null, 0.75);
  line(S2_W64.psd, COL.red, 1.6, [6, 4]);
  line(S2_W1024.psd, COL.accent2, 1.8, null, 0.9);
  line(S2_W256.psd, COL.accent, 2.8);
  let lx = P.x + 60;
  [['periodogram (K=8, ort.)', COL.gray], ['Welch Nseg=64 (Δf=125 Hz)', COL.red], ['Welch Nseg=256 (Δf=31,25 Hz)', COL.accent], ['Welch Nseg=1024 (Δf=7,8 Hz)', COL.accent2]].forEach(([lab, c], i) => {
    D.line(ctx, lx, P.y + P.h - 22, lx + 16, P.y + P.h - 22, { color: c, lw: 2.2, dash: i === 1 ? [5, 4] : null });
    lx += 22 + D.text(ctx, lab, lx + 20, P.y + P.h - 18, { size: 10.8, family: 'mono', color: 'rgba(212,228,246,0.7)' }) + 14;
  });
  const cur = mod(t * 0.1, 1);
  D.line(ctx, gx + gw * cur, gy, gx + gw * cur, gy + gh, { color: withAlpha('#ffffff', 0.3), lw: 1.2 });
  D.glowDot(ctx, gx + gw * cur, gy + gh * (1 - clamp((db10(nrm(S2_W256.psd)[Math.round(cur * 128)]) + 70) / 72, 0, 1)), 4.2, COL.accent, 12, 0.95);

  // Sağ: ödün tablosu (gerçek hesaplar)
  const R = { x: 1036, y: 184, w: 496, h: 390 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, 'ÇÖZÜNÜRLÜK ↔ VARYANS ÖDÜNÜ', COL.amber);
  const rows = [
    ['Nseg', 'K (50%)', 'Δf', 'Yorum'],
    ['64', String(S2_W64.K), `${S2_W64.binHz.toFixed(1)} Hz`, 'çok düz, kaba'],
    ['256', String(S2_W256.K), `${S2_W256.binHz.toFixed(1)} Hz`, 'iyi denge'],
    ['1024', String(S2_W1024.K), `${S2_W1024.binHz.toFixed(1)} Hz`, 'keskin, dalgalı'],
  ];
  rows.forEach((r, ri) => {
    const yy = R.y + 68 + ri * 44;
    if (ri === 0) r.forEach((v, ci) => D.text(ctx, v, R.x + 24 + ci * 98, yy, { size: 10.5, family: 'mono', weight: 600, color: COL.accent }));
    else {
      if (ri === 2) D.panel(ctx, R.x + 16, yy - 24, R.w - 32, 36, { fill: withAlpha(COL.accent, 0.08), stroke: withAlpha(COL.accent, 0.25), r: 8 });
      r.forEach((v, ci) => D.text(ctx, v, R.x + 24 + ci * 98, yy, { size: 12.2, family: 'mono', weight: ci === 0 ? 600 : 500, color: ci === 0 ? '#f4f8fe' : (ci === 2 ? COL.amber : 'rgba(218,232,249,0.82)') }));
    }
  });
  D.text(ctx, 'Varyans ≈ (1/K)·P² (bağımsız parçalar)', R.x + 24, R.y + 280, { size: 12, family: 'mono', weight: 600, color: COL.accent2 });
  D.text(ctx, '%50 örtüşme + Hann: kenar bilgisi korunur,', R.x + 24, R.y + 306, { size: 11.8, color: 'rgba(214,228,246,0.7)' });
  D.text(ctx, 'etkin bağımsız ortalama azalır ama görünür varyans düşer.', R.x + 24, R.y + 328, { size: 11.8, color: 'rgba(214,228,246,0.7)' });
  D.text(ctx, 'K = 8 olduğu için periodogram hâlâ dalgalı.', R.x + 24, R.y + R.h - 18, { size: 11, family: 'mono', color: 'rgba(206,224,246,0.55)' });

  // Alt: adımlar
  const steps = [
    { title: '1 · BÖL', sub: 'L örnekli, %50 örtüşmeli K parça', note: 'K=(M−L)/(L/2)+1', color: COL.accent2 },
    { title: '2 · PENCERELE', sub: 'Hann / Hamming uygula', note: 'sızıntıyı azalt', color: COL.amber },
    { title: '3 · FFT & KARE', sub: '|X_k(f)|² hesapla', note: 'güç spektrumu', color: COL.violet },
    { title: '4 · ORTALA', sub: 'K parçanın gücünü ortala', note: 'varyans ↓ ~1/K', color: COL.accent },
  ];
  blockFlow(ctx, 68, 594, 1464, 96, steps, t, { gap: 30, speed: 0.32 });
  D.text(ctx, 'Ortalama güçlerde yapılır, sonra dB’ye çevrilir (desibel ortalaması yanlıdır!).', 68, 746, { size: 14, family: 'display', weight: 500, color: 'rgba(222,235,250,0.78)' });
  void u; void smooth01;
}

// ---------------------------------------------------------------------------
// S3 — Parametrik AR ve Modelleme
// ---------------------------------------------------------------------------
const S3_FS = 8000, S3_R = 0.95, S3_TH = 0.6;
const S3_A1 = -2 * S3_R * Math.cos(S3_TH), S3_A2 = S3_R * S3_R;
const S3_PEAK = (S3_TH * S3_FS) / TAU;
const S3_X = (() => {
  const rnd = randnGen(3131); const N = 4096; const x = new Array(N);
  let x1 = 0, x2 = 0;
  for (let n = 0; n < N; n++) { const v = -S3_A1 * x1 - S3_A2 * x2 + 0.12 * rnd(); x[n] = v; x2 = x1; x1 = v; }
  return x.slice(512);
})();
const S3_W = welchPSD(S3_X, { N: 256, overlap: 0.5, winName: 'hann', fs: S3_FS });
const S3_AR = Array.from({ length: 129 }, (_, k) => {
  const w = (Math.PI * k) / 128; const hr = 1 + S3_A1 * Math.cos(w) + S3_A2 * Math.cos(2 * w); const hi = -S3_A1 * Math.sin(w) - S3_A2 * Math.sin(2 * w);
  return 0.12 * 0.12 / (hr * hr + hi * hi);
});
function scene3(E) {
  const { ctx, t, u } = E;
  T(E, 'Parametrik AR ve Modelleme', 'x[n] = −Σ a_k·x[n−k] + e[n] → H(z) = 1/A(z). Kutuplar spektrum tepelerini belirler; az parametreyle pürüzsüz kestirim.');
  // Sol: AR(2) gerçek simülasyon + teorik spektrum
  const P = { x: 68, y: 184, w: 900, h: 384 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'AR(2) · r = 0,95, θ = 0,6 rad → tepe ≈ 764 Hz (fs = 8 kHz)', COL.accent);
  const gx = P.x + 60, gy = P.y + 58, gw = P.w - 100, gh = 232;
  gridBox(ctx, gx, gy, gw, gh, { nx: 8, ny: 4, xLabel: 'frekans (Hz)', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: '1k' }, { p: 0.5, l: '2k' }, { p: 0.75, l: '3k' }, { p: 1, l: '4k' }], yLabel: 'dB', yTicks: [{ p: 1, l: '0' }, { p: 0.5, l: '−30' }, { p: 0.04, l: '−60' }] });
  const nrm = (arr) => { const mx = Math.max(...arr); return arr.map((v) => db10(v / mx)); };
  const wDb = nrm(Array.from(S3_W.psd)), arDb = nrm(S3_AR);
  // Welch verisi 129 nokta (Nseg 256) — frekans ekseni 0..4k tümü
  curve(ctx, gx, gy, gw, gh, (uu) => clamp((wDb[Math.round(uu * (wDb.length - 1))] + 65) / 67, 0, 1), { color: withAlpha(COL.accent2, 0.85), lw: 1.9, vMin: 0, vMax: 1, glow: 5, samples: 260 });
  curve(ctx, gx, gy, gw, gh, (uu) => clamp((arDb[Math.round(uu * 128)] + 65) / 67, 0, 1), { color: COL.accent, lw: 2.8, vMin: 0, vMax: 1, glow: 8, samples: 200 });
  const px = gx + gw * (S3_PEAK / 4000);
  D.line(ctx, px, gy, px, gy + gh, { color: withAlpha(COL.amber, 0.65), lw: 1.4, dash: [4, 4] });
  D.text(ctx, `tepe ≈ ${S3_PEAK.toFixed(0)} Hz`, px + 8, gy + 20, { size: 11.5, family: 'mono', weight: 600, color: COL.amber });
  D.text(ctx, 'Welch (256) — simüle AR(2) verisi', gx + 12, gy + 20, { size: 11.5, family: 'mono', weight: 600, color: COL.accent2 });
  D.text(ctx, 'teorik AR(2) spektrumu σe²/|A(e^{jω})|²', gx + 12, gy + 42, { size: 11.5, family: 'mono', weight: 600, color: COL.accent });
  const cur = mod(t * 0.11, 1);
  D.line(ctx, gx + gw * cur, gy, gx + gw * cur, gy + gh, { color: withAlpha('#ffffff', 0.28), lw: 1.2 });
  D.glowDot(ctx, gx + gw * cur, gy + gh * (1 - clamp((arDb[Math.round(cur * 128)] + 65) / 67, 0, 1)), 4.2, '#ffffff', 12, 0.95);
  D.text(ctx, `a₁ = −2r·cosθ = ${S3_A1.toFixed(3)} · a₂ = r² = ${S3_A2.toFixed(4)} · simülasyon 3584 örnek`, gx, P.y + P.h - 16, { size: 12, family: 'mono', color: 'rgba(210,226,248,0.68)' });

  // Sağ: Yule-Walker & Levinson-Durbin
  const R = { x: 996, y: 184, w: 536, h: 384 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, 'YULE–WALKER & LEVINSON–DURBIN', COL.accent2);
  D.text(ctx, 'r[k] = E{x[n]·x[n−k]}', R.x + 28, R.y + 66, { size: 15, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, 'AR(p) için:', R.x + 28, R.y + 98, { size: 12, family: 'mono', color: 'rgba(206,224,246,0.62)' });
  // matris
  const mx = R.x + 34, my = R.y + 114;
  D.panel(ctx, mx, my, 236, 96, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 10 });
  D.text(ctx, '[ r0  r1  r2 ] [ a1 ]', mx + 14, my + 34, { size: 12.5, family: 'mono', color: COL.accent2 });
  D.text(ctx, '[ r1  r0  r1 ] [ a2 ]', mx + 14, my + 58, { size: 12.5, family: 'mono', color: COL.accent2 });
  D.text(ctx, '       = −[ r1 ; r2 ]  (p=2)', mx + 14, my + 82, { size: 12.5, family: 'mono', color: COL.amber });
  [['Adım 1', 'p=1: a₁⁽¹⁾ = −r₁/r₀'], ['Adım 2', 'k₂ = (r₂ + a₁⁽¹⁾r₁)/E₁'], ['Adım 3', 'a₂⁽²⁾ = k₂, a₁⁽²⁾ = a₁⁽¹⁾ + k₂a₁⁽¹⁾']].forEach(([a, b], i) => {
    D.text(ctx, a, R.x + 300, R.y + 138 + i * 30, { size: 11, family: 'mono', weight: 600, color: COL.violet });
    D.text(ctx, b, R.x + 300, R.y + 156 + i * 30, { size: 10.8, family: 'mono', color: 'rgba(214,229,248,0.78)' });
  });
  D.text(ctx, 'σe²  = E_p  (kestirim hata gücü)', R.x + 28, R.y + 246, { size: 12.5, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, 'S_AR(ω) = σe² / |A(e^{jω})|²', R.x + 28, R.y + 274, { size: 14, family: 'mono', weight: 600, color: COL.accent });
  // model derecesi uyarısı
  D.panel(ctx, R.x + 24, R.y + 296, R.w - 48, 72, { fill: 'rgba(255,194,102,0.06)', stroke: withAlpha(COL.amber, 0.24), r: 11 });
  D.text(ctx, 'Model derecesi p: küçük → tepeler birleşir; büyük → sahte çatallanma', R.x + 38, R.y + 322, { size: 11.5, color: 'rgba(218,232,249,0.8)' });
  D.text(ctx, 'AIC / BIC dengeyi kurar. AR gürültü tabanını düşük gösterebilir.', R.x + 38, R.y + 346, { size: 11.5, color: 'rgba(218,232,249,0.8)' });

  // Alt: kutuplar ve tepe
  const B = { x: 68, y: 590, w: 1464, h: 102 };
  D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(6,12,23,0.72)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  D.text(ctx, 'KUTUP–TEPE İLİŞKİSİ', B.x + 30, B.y + 34, { size: 11, family: 'mono', weight: 600, color: COL.accent, ls: 1.1 });
  D.text(ctx, 'p = r·e^{±jθ}  →  tepe ω ≈ θ  ·  keskinlik Q ≈ θ / (2(1−r))', B.x + 30, B.y + 70, { size: 17, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, `r=0,95, θ=0,6 → Q≈6 · Δf_tepe ≈ ${(S3_PEAK).toFixed(0)} Hz`, B.x + B.w - 30, B.y + 70, { size: 13, family: 'mono', weight: 600, color: COL.amber, align: 'right' });
  void u;
}

// ---------------------------------------------------------------------------
// S4 — Çözünürlük ve Uygulamada Spektrum
// ---------------------------------------------------------------------------
const S4_FS = 8000, S4_LEN = 4096;
const S4_X = (() => { const rnd = randnGen(4141); return Array.from({ length: S4_LEN }, (_, n) => 0.5 * Math.cos(TAU * 1000 * n / S4_FS + 0.2) + 0.45 * Math.cos(TAU * 1060 * n / S4_FS + 1.0) + 0.12 * rnd()); })();
const S4_LOW = welchPSD(S4_X, { N: 128, overlap: 0.5, winName: 'hann', fs: S4_FS });
const S4_HIGH = welchPSD(S4_X, { N: 1024, overlap: 0.5, winName: 'hann', fs: S4_FS });
// dB vs güç ortalaması deneyi
const S4_BIAS = (() => {
  const N = 256, bin = 24, K = 80, rnd = mulberry32(321);
  const pows = [], dbs = [];
  for (let k = 0; k < K; k++) {
    const x = Array.from({ length: N }, () => rnd() * 2 - 1);
    const re = Float64Array.from(x), im = new Float64Array(N); fft(re, im);
    const p = (re[bin] * re[bin] + im[bin] * im[bin]) / N;
    pows.push(p); dbs.push(10 * Math.log10(p));
  }
  const avgPowDb = 10 * Math.log10(pows.reduce((a, b) => a + b, 0) / K);
  const avgDb = dbs.reduce((a, b) => a + b, 0) / K;
  return { avgPowDb, avgDb, diff: avgDb - avgPowDb };
})();
function scene4(E) {
  const { ctx, t, u } = E;
  T(E, 'Çözünürlük ve Uygulamada Spektrum', '60 Hz arayla iki ton: L=1024 çözer, L=128 birleştirir. Ortalama güçte yapılır; dB ortalaması ~2,5 dB yanlıdır.');
  // A ve B: iki çözünürlük
  const drawWelch = (x, title, wps, col, note) => {
    const P = { x, y: 184, w: 700, h: 268 };
    panelTitle(ctx, P.x, P.y, P.w, P.h, title, col);
    const gx = P.x + 46, gy = P.y + 56, gw = P.w - 78, gh = 146;
    gridBox(ctx, gx, gy, gw, gh, { nx: 8, ny: 3, xLabel: 'frekans (Hz)', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: '1k' }, { p: 0.5, l: '2k' }, { p: 0.75, l: '3k' }, { p: 1, l: '4k' }], yLabel: 'dB' });
    // spektrum 0..4k
    const a = Array.from(wps.psd); const mx = Math.max(...a); const n = a.length;
    curve(ctx, gx, gy, gw, gh, (uu) => clamp((db10(a[Math.round(uu * (n - 1))] / mx) + 55) / 57, 0, 1), { color: col, lw: 2.4, vMin: 0, vMax: 1, glow: 6, samples: 300 });
    // ton konumları
    [1000, 1060].forEach((f) => D.line(ctx, gx + gw * (f / 4000), gy + gh, gx + gw * (f / 4000), gy + gh + 6, { color: COL.amber, lw: 2 }));
    D.text(ctx, '1,00 + 1,06 kHz', gx + gw * (1030 / 4000) + 8, gy + 18, { size: 11, family: 'mono', weight: 600, color: COL.amber });
    D.text(ctx, note, gx, P.y + P.h - 18, { size: 12, family: 'mono', weight: 600, color: col });
    const cur = mod(t * 0.11, 1);
    D.line(ctx, gx + gw * cur, gy, gx + gw * cur, gy + gh, { color: withAlpha('#ffffff', 0.28), lw: 1.2 });
    D.glowDot(ctx, gx + gw * cur, gy + gh * (1 - clamp((db10(a[Math.round(cur * (n - 1))] / mx) + 55) / 57, 0, 1)), 4, '#fff', 10, 0.9);
  };
  drawWelch(68, 'A · Welch Nseg = 128 → Δf = 62,5 Hz · K = 63', S4_LOW, COL.red, `✕ 60 Hz ayrım < 62,5 Hz → iki tepe tek tümsekte birleşir`);
  drawWelch(788, 'B · Welch Nseg = 1024 → Δf = 7,8 Hz · K = 7', S4_HIGH, COL.accent, `✓ 60 Hz ayrım ≈ 8 kutu → iki ton net ayrı`);
  // sağ üst: ortalama biası
  const R = { x: 1508 - 492, y: 0, w: 0, h: 0 }; void R;

  // Alt sol: güç ortalaması vs dB ortalaması (gerçek deney)
  const B = { x: 68, y: 470, w: 700, h: 252 };
  panelTitle(ctx, B.x, B.y, B.w, B.h, 'ORTALAMA ALIRKEN: GÜÇ mü, dB mi? (80 DENEME, BEYAZ GÜRÜLTÜ)', COL.amber);
  D.text(ctx, `güç ortalaması → ${S4_BIAS.avgPowDb.toFixed(2)} dB`, B.x + 30, B.y + 76, { size: 17, family: 'mono', weight: 600, color: COL.accent });
  D.text(ctx, `dB ortalaması   → ${S4_BIAS.avgDb.toFixed(2)} dB`, B.x + 30, B.y + 108, { size: 17, family: 'mono', weight: 600, color: COL.red });
  D.text(ctx, `yanlılık ≈ ${S4_BIAS.diff.toFixed(2)} dB (teorik −2,51 dB: 10·log₁₀(e^{−γ}) = −2,507 dB)`, B.x + 30, B.y + 142, { size: 12, family: 'mono', color: 'rgba(214,228,246,0.72)' });
  // görsel bar karşılaştırma
  const barX = B.x + 430, barY = B.y + 128;
  D.panel(ctx, barX, B.y + 58, 240, 100, { fill: 'rgba(5,10,19,0.7)', stroke: 'rgba(255,255,255,0.08)', r: 10 });
  const bl = 60 * clamp((S4_BIAS.avgPowDb + 30) / 30, 0, 1), br = 60 * clamp((S4_BIAS.avgDb + 30) / 30, 0, 1);
  D.roundRect(ctx, barX + 36, barY + 30 - bl, 48, bl, 5); ctx.fillStyle = withAlpha(COL.accent, 0.75); ctx.fill();
  D.roundRect(ctx, barX + 130, barY + 30 - br, 48, br, 5); ctx.fillStyle = withAlpha(COL.red, 0.75); ctx.fill();
  D.text(ctx, 'güç ort.', barX + 60, barY + 46, { size: 10, family: 'mono', color: COL.accent, align: 'center' });
  D.text(ctx, 'dB ort.', barX + 154, barY + 46, { size: 10, family: 'mono', color: COL.red, align: 'center' });
  D.text(ctx, 'Güçleri ortala → sonra dB’ye çevir. dB ortalaması gürültü tabanını ~2,5 dB düşük gösterir.', B.x + 30, B.y + 208, { size: 12.6, color: 'rgba(222,235,250,0.82)' });
  D.text(ctx, 'Aynı kayıt, farklı pencere/ortalama ayarları → farklı görünüm; ölçüm notlarını kaydet.', B.x + 30, B.y + 232, { size: 12, color: 'rgba(214,228,246,0.62)' });

  // Alt sağ: kontrol listesi
  const C = { x: 788, y: 470, w: 748, h: 252 };
  panelTitle(ctx, C.x, C.y, C.w, C.h, 'SPEKTRAL KESTİRİM SEÇİM REHBERİ', COL.accent2);
  const items = [
    ['Periodogram', 'Tek gerçekleşme, en yüksek çözünürlük ama varyans büyük; yalnız hızlı ön izleme.', COL.gray],
    ['Welch', 'Genel amaçlı standart: %50 örtüşme + Hann; çözünürlük ve varyansı ayarlanabilir.', COL.accent],
    ['AR / parametrik', 'Kısa kayıt, pürüzsüz tepe; model yanlılığı riski, gürültü tabanı güvenilmez.', COL.violet],
    ['Ölçüm disiplini', 'fs, N, pencere, ortalama sayısı ve dedektör türünü birlikte raporla.', COL.amber],
  ];
  items.forEach(([tt, sub, c], i) => {
    const yy = C.y + 58 + i * 46;
    D.roundRect(ctx, C.x + 26, yy - 6, 4, 20, 2); ctx.fillStyle = c; ctx.fill();
    D.text(ctx, tt, C.x + 42, yy + 8, { size: 13, family: 'display', weight: 600, color: c });
    D.text(ctx, sub, C.x + 180, yy + 8, { size: 11.6, color: 'rgba(218,232,249,0.8)' });
  });
  void u; void S4_FS; void S4_LEN; void R;
}

export function renderCh10(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
