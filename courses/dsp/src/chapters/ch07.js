// Bölüm 07 — Frekans Yanıtı, Bode ve Grup Gecikmesi (4 sahne)
import * as D from '../engine/draw.js';
import { TAU, clamp, lerp, mod, withAlpha } from '../engine/draw.js';
import { firLowpass, firFilter, freqResponse, butterworthLowpassBiquad, biquadFilter } from '../engine/dsp.js';
import { COL, panelTitle, gridBox, curve, stemPlot, zplane, smooth01 } from '../engine/scene.js';

const T = (E, title, lead) => { E.backdrop(); E.header(title, lead); };
const db = (m) => 20 * Math.log10(Math.max(m, 1e-9));

// ---------------------------------------------------------------------------
// S1 — Frekans Yanıtı H(e^{jω})
// ---------------------------------------------------------------------------
const S1_H = firLowpass(25, 0.14, 'hamming');
const S1_RESP = freqResponse(S1_H, [1], 256);
function scene1(E) {
  const { ctx, t, u } = E;
  T(E, 'Frekans Yanıtı H(e^{jω})', 'H(e^{jω}) = Σ h[n]e^{−jωn}: kazanç |H| ve faz φ(ω). ω = 2πf/fs; geçiş, kesim ve durdurma bandı.');
  // Sol üst: |H| lineer ve dB
  const P = { x: 68, y: 184, w: 920, h: 380 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'GENLİK YANITI |H(e^{jω})| · 25 KATSAYILI HAMMING FIR (fc = 0,14)', COL.accent);
  const gx = P.x + 58, gy = P.y + 58, gw = P.w - 98, gh = 224;
  gridBox(ctx, gx, gy, gw, gh, { nx: 8, ny: 4, xLabel: 'ω (rad/örnek)', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: 'π/4' }, { p: 0.5, l: 'π/2' }, { p: 0.75, l: '3π/4' }, { p: 1, l: 'π' }], yLabel: 'dB', yTicks: [{ p: 1, l: '0' }, { p: 0.5, l: '−45' }, { p: 0.04, l: '−90' }] });
  // bölgeler: geçiş 0..0.14 cycle = ω 0.28π; durdurma > ~0.4π
  const wc = TAU * 0.14;
  const wPass = wc - 0.10, wStop = wc + 0.55;
  ctx.fillStyle = withAlpha(COL.green, 0.07); ctx.fillRect(gx, gy, gw * (wPass / Math.PI), gh);
  ctx.fillStyle = withAlpha(COL.amber, 0.08); ctx.fillRect(gx + gw * (wPass / Math.PI), gy, gw * ((wStop - wPass) / Math.PI), gh);
  ctx.fillStyle = withAlpha(COL.red, 0.05); ctx.fillRect(gx + gw * (wStop / Math.PI), gy, gw * ((Math.PI - wStop) / Math.PI), gh);
  curve(ctx, gx, gy, gw, gh, (uu) => clamp((S1_RESP.magDb[Math.round(uu * 255)] + 95) / 95, 0, 1), { color: COL.accent, lw: 2.8, vMin: 0, vMax: 1, glow: 8, samples: 240 });
  D.text(ctx, 'geçiş bandı', gx + 8, gy + 16, { size: 10.8, family: 'mono', weight: 600, color: COL.green });
  D.text(ctx, 'geçiş (transition)', gx + gw * ((wPass + 0.05) / Math.PI), gy + 16, { size: 10.5, family: 'mono', weight: 600, color: COL.amber });
  D.text(ctx, 'durdurma bandı', gx + gw * ((wStop + 0.05) / Math.PI), gy + 16, { size: 10.8, family: 'mono', weight: 600, color: COL.red });
  // canlı ω imleci
  const wNow = mod(t * 0.32, 1) * Math.PI, wp = wNow / Math.PI;
  const idx = Math.round(wp * 255);
  const py = gy + gh * (1 - clamp((S1_RESP.magDb[idx] + 95) / 95, 0, 1));
  D.line(ctx, gx + gw * wp, gy, gx + gw * wp, gy + gh, { color: withAlpha('#ffffff', 0.32), lw: 1.3 });
  D.glowDot(ctx, gx + gw * wp, py, 5, '#ffffff', 14, 1);
  D.tag(ctx, gx + gw * wp + (wp > 0.8 ? -12 : 12), py + (py < gy + 36 ? 26 : -22), `|H| = ${S1_RESP.mag[idx].toFixed(3)} · ${S1_RESP.magDb[idx].toFixed(1)} dB`, { color: COL.amber, bg: 'rgba(20,14,6,0.88)', border: withAlpha(COL.amber, 0.35), size: 11, align: wp > 0.8 ? 'right' : 'left', upper: false });
  D.text(ctx, `−3 dB noktası civarı: fc ≈ 0,125·fs (ör. 8 kHz’de 1 kHz)`, gx, P.y + P.h - 16, { size: 12, family: 'mono', color: 'rgba(210,226,248,0.66)' });

  // Sağ: faz yanıtı ve dürtü yanıtı
  const R = { x: 1016, y: 184, w: 516, h: 380 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, 'FAZ φ(ω) & h[n] (SİMETRİK, N=25)', COL.accent2);
  const fx = R.x + 44, fy = R.y + 58, fw = R.w - 76, fh = 118;
  gridBox(ctx, fx, fy, fw, fh, { nx: 4, ny: 2, xLabel: 'ω → π', xTicks: [{ p: 0, l: '0' }, { p: 1, l: 'π' }] });
  const phMin = -Math.PI * 2.1, phMax = 0.3;
  curve(ctx, fx, fy, fw, fh, (uu) => (clamp(S1_RESP.phase[Math.round(uu * 255)], phMin, phMax) - phMin) / (phMax - phMin), { color: COL.accent2, lw: 2.6, vMin: 0, vMax: 1, glow: 6, samples: 200 });
  D.text(ctx, 'doğrusal faz: eğim −(N−1)/2 = −12 örnek', fx + 8, fy + 16, { size: 11, family: 'mono', weight: 600, color: COL.accent2 });
  // h[n]
  const hx = R.x + 30, hy = R.y + 222, hw = R.w - 60, hh = 108;
  gridBox(ctx, hx, hy, hw, hh, { nx: 5, ny: 2, zero: 0.82, xLabel: 'n' });
  stemPlot(ctx, hx, hy, hw, hh, S1_H, { color: COL.amber, yMin: -0.05, yMax: 0.3, r: 2.4, lw: 1.5, highlight: Math.floor(mod(t * 5, 25)), highlightColor: '#ffffff' });
  D.text(ctx, 'ω = 2π·f/fs → f = ω·fs/(2π)', fx, R.y + R.h - 16, { size: 11.8, family: 'mono', color: 'rgba(212,228,246,0.68)' });

  // Alt: üç bant açıklaması
  const B = { x: 68, y: 584, w: 1464, h: 104 };
  D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(6,12,23,0.72)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  [['GEÇİŞ BANDI', 'Kazanç ≈ 1 (0 dB), küçük dalgalanma δp', COL.green], ['GEÇİŞ (TRANSITION)', 'Kazanç 1’den 0’a düşer; genişlik filtre derecesini belirler', COL.amber], ['DURDURMA BANDI', 'İstenmeyen frekanslar; zayıflama A_s (dB)', COL.red]].forEach(([tt, sub, c], i) => {
    const x = B.x + 30 + i * 482;
    D.roundRect(ctx, x, B.y + 24, 4, 18, 2); ctx.fillStyle = c; ctx.fill();
    D.text(ctx, tt, x + 14, B.y + 39, { size: 12, family: 'mono', weight: 700, color: c, ls: 0.7 });
    D.text(ctx, sub, x + 14, B.y + 70, { size: 12.5, color: 'rgba(218,232,249,0.8)', maxWidth: 446, lh: 1.4 });
  });
  void u; void wc; void wStop;
}

// ---------------------------------------------------------------------------
// S2 — Bode ve Kutup-Sıfır Grafiği
// ---------------------------------------------------------------------------
// 2 kutup + 2 sıfır: H(z)=(1-0.6z^-1)^2 / [(1-0.85e^{j0.7}z^-1)(1-0.85e^{-j0.7}z^-1)]?
// Daha okunur: biquad rezonans: b=[0.1, 0, 0], a=[1, -1.4, 0.85]? poles r=sqrt(0.85)=0.9219, theta=acos(1.4/(2*0.9219))=0.706
const S2_B = [0.12, 0, 0], S2_A = [1, -1.5, 0.85];
const S2_RESP = freqResponse(S2_B, S2_A, 240);
function scene2(E) {
  const { ctx, t, u } = E;
  T(E, 'Bode ve Kutup-Sıfır Grafiği', 'Kutup kazancı yükseltir, sıfır düşürür; Bode eğrisinde her kutup −20 dB/dekad, her sıfır +20 dB/dekad ekler.');
  // Sol: Bode (log frekans, dB)
  const P = { x: 68, y: 184, w: 780, h: 384 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'BODE GENLİK & FAZ · REZONANS BIQUAD (r=0,922, θ=0,71)', COL.accent);
  const gx = P.x + 58, gy = P.y + 58, gw = P.w - 98, gh = 172;
  gridBox(ctx, gx, gy, gw, gh, { nx: 4, ny: 4, xLabel: 'log frekans (0,01π → π)', xTicks: [{ p: 0, l: '0,01π' }, { p: 0.25, l: '0,03π' }, { p: 0.5, l: '0,1π' }, { p: 0.75, l: '0,32π' }, { p: 1, l: 'π' }], yLabel: 'dB', yTicks: [{ p: 1, l: '+35' }, { p: 0.5, l: '−10' }, { p: 0.05, l: '−65' }] });
  // log frekans eşleme: w = 0.01π * (100)^u (= π at u=1)
  const wOf = (uu) => 0.01 * Math.PI * Math.pow(100, uu);
  const idxOf = (uu) => Math.round(((wOf(uu) / Math.PI)) * 239);
  curve(ctx, gx, gy, gw, gh, (uu) => clamp((S2_RESP.magDb[idxOf(uu)] + 65) / 100, 0, 1), { color: COL.accent, lw: 2.8, vMin: 0, vMax: 1, glow: 8, samples: 240 });
  // rezonans tepe işareti
  let mi = 1; for (let i = 2; i < 239; i++) if (S2_RESP.mag[i] > S2_RESP.mag[mi]) mi = i;
  const wPeak = (mi / 239) * Math.PI;
  const uPeak = Math.log(wPeak / (0.01 * Math.PI)) / Math.log(100);
  D.line(ctx, gx + gw * uPeak, gy, gx + gw * uPeak, gy + gh, { color: withAlpha(COL.amber, 0.65), lw: 1.3, dash: [4, 4] });
  D.text(ctx, `tepe ω≈${wPeak.toFixed(2)} rad → ${((wPeak / TAU) * 8000).toFixed(0)} Hz @ 8 kHz`, gx + gw * uPeak + 8, gy + 18, { size: 11, family: 'mono', weight: 600, color: COL.amber });
  // faz paneli
  const fy = gy + gh + 48, fh = 70;
  D.text(ctx, 'FAZ (rad)', P.x + 58, fy - 8, { size: 10.8, family: 'mono', weight: 600, color: COL.accent2 });
  gridBox(ctx, gx, fy, gw, fh, { nx: 4, ny: 1, xTicks: [{ p: 0, l: '0,01π' }, { p: 0.5, l: '0,1π' }, { p: 1, l: 'π' }] });
  const ph = (uu) => { const i = idxOf(uu); const p = S2_RESP.phase[i]; return clamp((p + Math.PI) / TAU, 0, 1); };
  curve(ctx, gx, fy, gw, fh, (uu) => ph(uu), { color: COL.accent2, lw: 2.2, vMin: 0, vMax: 1, samples: 220 });
  D.text(ctx, '−π…+π aralığı (sarım)', gx + gw, fy + fh + 18, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.5)', align: 'right' });
  // canlı tarama çizgisi
  const su = mod(t * 0.1, 1);
  D.line(ctx, gx + gw * su, gy, gx + gw * su, gy + gh, { color: withAlpha('#ffffff', 0.28), lw: 1.2 });
  D.glowDot(ctx, gx + gw * su, gy + gh * (1 - clamp((S2_RESP.magDb[idxOf(su)] + 65) / 100, 0, 1)), 4.2, '#ffffff', 12, 0.9);

  // Sağ: kutup-sıfır düzlemi + geometrik yorum
  const Q = { x: 876, y: 184, w: 656, h: 384 };
  panelTitle(ctx, Q.x, Q.y, Q.w, Q.h, 'KUTUP-SIFIR DÜZLEMİ · GEOMETRİK KAZANÇ', COL.accent2);
  const cx = Q.x + 210, cy = Q.y + 208, R = 112;
  const pr = Math.sqrt(0.85), pth = Math.acos(1.5 / (2 * pr));
  zplane(ctx, cx, cy, R, [{ re: pr * Math.cos(pth), im: pr * Math.sin(pth) }, { re: pr * Math.cos(pth), im: -pr * Math.sin(pth) }], [{ re: 0, im: 0 }, { re: 0, im: 0 }], { t, sweep: true, accent: COL.accent, accent2: COL.accent2, labels: false });
  D.text(ctx, 'kutup çifti r≈0,92, θ≈0,71', cx, Q.y + Q.h - 48, { size: 11.5, family: 'mono', weight: 600, color: COL.amber, align: 'center' });
  D.text(ctx, 'sıfır: 0 (iki katı) → yüksek frekans bastırma', cx, Q.y + Q.h - 26, { size: 11, family: 'mono', color: COL.accent2, align: 'center' });
  // sağda maddeler
  const notes = [
    ['Kutup → tepe', 'Kutup birim çembere yaklaşınca kazanç o frekansta yükselir.', COL.amber],
    ['Sıfır → çentik', 'Çember üstündeki sıfır o frekansı susturur.', COL.accent2],
    ['Eğim kuralı', 'Her kutup −20 dB/dekad, her sıfır +20 dB/dekad.', COL.accent],
    ['20·log₁₀ vs 10·log₁₀', 'Genlik için 20, güç için 10; karıştırmak dB’yi yarıya indirir.', COL.violet],
  ];
  notes.forEach(([tt, sub, c], i) => {
    const x = Q.x + 396, y = Q.y + 64 + i * 72;
    D.roundRect(ctx, x, y, 4, 20, 2); ctx.fillStyle = c; ctx.fill();
    D.text(ctx, tt, x + 14, y + 15, { size: 13.5, family: 'display', weight: 600, color: '#f4f8fe' });
    D.text(ctx, sub, x + 14, y + 38, { size: 11.5, color: 'rgba(214,228,246,0.72)', maxWidth: 232, lh: 1.35 });
  });

  // Alt: asimptotik eğim gösterimi
  const B = { x: 68, y: 588, w: 1464, h: 100 };
  D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(6,12,23,0.72)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  D.text(ctx, 'KUTUP-SIFIR UZAKLIK KURALI', B.x + 30, B.y + 36, { size: 11, family: 'mono', weight: 600, color: COL.accent, ls: 1.1 });
  D.text(ctx, '|H(e^{jω})| = (|e^{jω}−z₁|·|e^{jω}−z₂|·…) / (|e^{jω}−p₁|·|e^{jω}−p₂|·…)', B.x + 30, B.y + 68, { size: 19, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, 'Sıfır–kutup yerleşimi değişince tepe ve çentikler doğrudan geometriyle kayar.', B.x + B.w - 30, B.y + 68, { size: 12, color: 'rgba(214,228,246,0.65)', align: 'right' });
  void u; void t;
}

// ---------------------------------------------------------------------------
// S3 — Faz ve Grup Gecikmesi
// ---------------------------------------------------------------------------
const S3_FS = 8000, S3_N = 33;
const S3_H = firLowpass(S3_N, 0.15, 'hamming');
const S3_RESP = freqResponse(S3_H, [1], 200);
const S3_X = Array.from({ length: 120 }, (_, n) => {
  const env = Math.exp(-Math.pow((n - 40) / 9, 2)) + 0.6 * Math.exp(-Math.pow((n - 75) / 10, 2));
  return env * (0.6 * Math.sin(TAU * 1000 * n / S3_FS) + 0.4 * Math.cos(TAU * 900 * n / S3_FS));
});
const S3_Y = firFilter(S3_X, S3_H);
// IIR karşılaştırma: iki kaskad biquad alçak geçiren 1.2k
const S3_BQ = butterworthLowpassBiquad(1200 / S3_FS, 1);
const S3_YIIR = biquadFilter(biquadFilter(S3_X, S3_BQ.b, S3_BQ.a), S3_BQ.b, S3_BQ.a);
function scene3(E) {
  const { ctx, t, u } = E;
  T(E, 'Faz ve Grup Gecikmesi', 'τg(ω) = −dφ/dω zarf gecikmesidir. Doğrusal fazda sabit; N=33 FIR’da 16 örnek = 2 ms.');
  // Sol: grup gecikmesi (FIR sabit vs IIR değişken) gerçek hesap
  const P = { x: 68, y: 184, w: 900, h: 340 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'GRUP GECİKMESİ τg(ω) · SİMETRİK FIR vs BUTTERWORTH IIR', COL.accent);
  const gx = P.x + 64, gy = P.y + 58, gw = P.w - 108, gh = 188;
  gridBox(ctx, gx, gy, gw, gh, { nx: 8, ny: 4, xLabel: 'ω (rad/örnek)', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: 'π/4' }, { p: 0.5, l: 'π/2' }, { p: 0.75, l: '3π/4' }, { p: 1, l: 'π' }], yLabel: 'örnek', yTicks: [{ p: 0.82, l: '16' }, { p: 0.42, l: '8' }, { p: 0.02, l: '0' }] });
  const gClamp = (v) => clamp(v, 0, 20) / 20;
  curve(ctx, gx, gy, gw, gh, () => 16 / 20, { color: COL.accent, lw: 2.8, vMin: 0, vMax: 1, glow: 8, samples: 20 });
  curve(ctx, gx, gy, gw, gh, (uu) => gClamp(S3_RESP.group[Math.round(uu * 199)]), { color: COL.violet, lw: 2.0, vMin: 0, vMax: 1, dash: [6, 5], samples: 200 });
  D.text(ctx, 'FIR (N=33): τg = 16 örnek sabit (doğrusal faz)', gx + 10, gy + 20, { size: 11.5, family: 'mono', weight: 600, color: COL.accent });
  D.text(ctx, 'IIR: kesim kenarında τg değişir (faz bozulması)', gx + 10, gy + 42, { size: 11.5, family: 'mono', weight: 600, color: COL.violet });
  D.text(ctx, 'τg = 16/8000 = 2,0 ms · her frekans aynı gecikmeyle geçer', gx, P.y + P.h - 18, { size: 12, family: 'mono', color: 'rgba(210,226,248,0.68)' });

  // Sağ: iki darbe karşılaştırması
  const R = { x: 996, y: 184, w: 536, h: 340 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, 'ZAMAN ALANI · FIR (turkuaz) vs IIR (mor)', COL.accent2);
  const bx = R.x + 28, by = R.y + 58, bw = R.w - 56, bh = 110;
  gridBox(ctx, bx, by, bw, bh, { nx: 6, ny: 2, zero: 0.5 });
  curve(ctx, bx, by, bw, bh, (uu) => S3_X[Math.round(uu * 119)] * 0.9, { color: withAlpha(COL.gray, 0.5), lw: 1.3, vMin: -1.15, vMax: 1.15, dash: [3, 4], samples: 240 });
  curve(ctx, bx, by, bw, bh, (uu) => S3_Y[Math.round(uu * 119)], { color: COL.accent, lw: 2.1, vMin: -1.15, vMax: 1.15, glow: 6, samples: 300 });
  D.text(ctx, 'giriş (kesikli gri) · FIR çıkışı: biçim korunur, 16 örnek kayar', bx, by - 8, { size: 10.8, family: 'mono', color: 'rgba(210,226,248,0.65)' });
  const cy = R.y + 216;
  gridBox(ctx, bx, cy, bw, bh, { nx: 6, ny: 2, zero: 0.5 });
  curve(ctx, bx, cy, bw, bh, (uu) => S3_YIIR[Math.round(uu * 119)], { color: COL.violet, lw: 2.1, vMin: -1.15, vMax: 1.15, glow: 6, samples: 300 });
  D.text(ctx, 'IIR çıkışı: faz doğrusal değil → darbe genişler', bx, cy - 8, { size: 10.8, family: 'mono', color: 'rgba(210,226,248,0.65)' });
  // canlı imleç
  const cur = Math.floor(mod(t * 42, 120));
  D.line(ctx, bx + bw * (cur / 119), by, bx + bw * (cur / 119), by + bh, { color: withAlpha('#ffffff', 0.25), lw: 1.1 });
  D.line(ctx, bx + bw * (cur / 119), cy, bx + bw * (cur / 119), cy + bh, { color: withAlpha('#ffffff', 0.25), lw: 1.1 });

  // Alt: tanımlar ve faz ekolayzır
  const B = { x: 68, y: 548, w: 1464, h: 140 };
  panelTitle(ctx, B.x, B.y, B.w, B.h, 'FAZ GECİKMESİ vs GRUP GECİKMESİ & UYGULAMA', COL.amber);
  [['Faz gecikmesi', 'τp = −φ(ω)/ω', 'Taşıyıcının gecikmesi; frekansa göre değişebilir.', COL.accent2], ['Grup gecikmesi', 'τg = −dφ/dω', 'Zarfın/darbenin gecikmesi; doğrusal fazda sabittir.', COL.accent], ['Faz ekolayzır', 'all-pass filtre', 'IIR fazını düzeltir; genlik değişmez, faz düzelir.', COL.violet]].forEach(([tt, eq, sub, c], i) => {
    const x = B.x + 30 + i * 486;
    D.text(ctx, tt, x, B.y + 58, { size: 11.2, family: 'mono', weight: 600, color: c, ls: 0.7 });
    D.text(ctx, eq, x, B.y + 88, { size: 19, family: 'mono', weight: 600, color: '#f4f8fe' });
    D.text(ctx, sub, x, B.y + 116, { size: 11.6, color: 'rgba(214,228,246,0.7)', maxWidth: 420 });
  });
  void u; void smooth01;
}

// ---------------------------------------------------------------------------
// S4 — Filtre Seçimi ve Şartname
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, t, u } = E;
  T(E, 'Filtre Seçimi ve Şartname', 'Şartname: geçiş/durdurma kenarları, dalgalanma, zayıflama, fs, faz ve maliyet. FIR mı IIR mı?');
  // Sol: şartname şeması (rectangular mask)
  const P = { x: 68, y: 184, w: 820, h: 380 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'ŞARTNAME MASKESİ · ALÇAK GEÇİREN ÖRNEK', COL.accent);
  const gx = P.x + 64, gy = P.y + 60, gw = P.w - 104, gh = 222;
  gridBox(ctx, gx, gy, gw, gh, { nx: 8, ny: 4, xLabel: 'frekans (kHz)', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: '1' }, { p: 0.5, l: '2' }, { p: 0.75, l: '3' }, { p: 1, l: '4' }], yLabel: 'dB', yTicks: [{ p: 1, l: '0' }, { p: 0.4, l: '−40' }, { p: 0.08, l: '−80' }] });
  const mfx = (fk) => gx + gw * (fk / 4000), mfy = (dbv) => gy + gh * (1 - clamp((dbv + 90) / 92, 0, 1));
  // maske bölgeleri
  ctx.fillStyle = withAlpha(COL.green, 0.1); ctx.fillRect(mfx(0), mfy(1), mfx(1000) - mfx(0), mfy(-1) - mfy(1));
  ctx.fillStyle = withAlpha(COL.red, 0.08); ctx.fillRect(mfx(1800), mfy(-50), mfx(4000) - mfx(1800), mfy(-90) - mfy(-50));
  D.line(ctx, mfx(1000), mfy(1), mfx(1000), mfy(-1), { color: COL.green, lw: 1.6, dash: [4, 4] });
  D.line(ctx, mfx(1800), mfy(-50), mfx(1800), mfy(-90), { color: COL.red, lw: 1.6, dash: [4, 4] });
  D.text(ctx, 'geçiş bandı: 0–1 kHz, ±0,5 dB', mfx(60), mfy(1) - 10, { size: 11, family: 'mono', weight: 600, color: COL.green });
  D.text(ctx, 'durdurma: ≥ 1,8 kHz, ≥ 50 dB', mfx(4000) - 8, mfy(-50) - 10, { size: 11, family: 'mono', weight: 600, color: COL.red, align: 'right' });
  // örnek tasarım eğrisi: FIR fc=1.4k N=41 hamming fs=8k
  const H = firLowpass(41, 1.4 / 8, 'hamming');
  const R = freqResponse(H, [1], 240);
  curve(ctx, gx, gy, gw, gh, (uu) => clamp((R.magDb[Math.round(uu * 239)] + 90) / 92, 0, 1), { color: COL.accent, lw: 2.6, vMin: 0, vMax: 1, glow: 8, samples: 240 });
  D.text(ctx, 'N=41 Hamming @ 8 kHz (fc=1,4 kHz): geçiş ~780 Hz, durdurma > 50 dB', gx, P.y + P.h - 16, { size: 11.8, family: 'mono', color: 'rgba(210,226,248,0.68)' });
  // canlı tarama
  const su = mod(t * 0.1, 1);
  D.line(ctx, gx + gw * su, gy, gx + gw * su, gy + gh, { color: withAlpha('#ffffff', 0.3), lw: 1.2 });
  D.glowDot(ctx, gx + gw * su, gy + gh * (1 - clamp((R.magDb[Math.round(su * 239)] + 90) / 92, 0, 1)), 4.2, '#ffffff', 12, 0.9);

  // Sağ: FIR / IIR karar kartı
  const Q = { x: 916, y: 184, w: 616, h: 380 };
  panelTitle(ctx, Q.x, Q.y, Q.w, Q.h, 'KARAR TABLOSU · FIR vs IIR', COL.amber);
  const rows = [['Ölçüt', 'FIR', 'IIR'], ['Faz', 'Doğrusal (simetrik)', 'Genelde doğrusal değil'], ['Kararlılık', 'Garanti', 'Kutuplara bağlı'], ['Katsayı', 'Genelde çok (N büyük)', 'Az (biquad kaskadı)'], ['Gecikme', '(N−1)/2 örnek', 'Düşük, frekansa bağlı'], ['Kuantizasyon', 'Dayanıklı', 'Duyarlı (yüksek Q)']];
  rows.forEach((r, ri) => {
    const yy = Q.y + 62 + ri * 42;
    if (ri === 0) {
      D.text(ctx, r[0], Q.x + 30, yy, { size: 10.8, family: 'mono', weight: 600, color: COL.accent, ls: 0.6 });
      D.text(ctx, r[1], Q.x + 230, yy, { size: 10.8, family: 'mono', weight: 600, color: COL.accent, ls: 0.6 });
      D.text(ctx, r[2], Q.x + 420, yy, { size: 10.8, family: 'mono', weight: 600, color: COL.accent, ls: 0.6 });
    } else {
      D.text(ctx, r[0], Q.x + 30, yy, { size: 12.5, family: 'mono', weight: 600, color: COL.amber });
      D.text(ctx, r[1], Q.x + 230, yy, { size: 12.5, color: 'rgba(222,235,250,0.84)' });
      D.text(ctx, r[2], Q.x + 420, yy, { size: 12.5, color: 'rgba(222,235,250,0.84)' });
      D.line(ctx, Q.x + 24, yy + 12, Q.x + Q.w - 24, yy + 12, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    }
  });
  const ri = 1 + Math.floor(mod(t * 0.45, 5));
  D.panel(ctx, Q.x + 18, Q.y + 48 + 14 + (ri - 1) * 42, Q.w - 36, 34, { fill: withAlpha(COL.accent, 0.07), stroke: withAlpha(COL.accent, 0.24), r: 8 });

  // Alt: uygulama örnekleri
  const cards = [['Ses ekolayzer', 'Biquad IIR kaskadı: düşük gecikme, az çarpım', COL.violet], ['Haberleşme eşleşen filtre', 'Simetrik FIR: doğrusal faz, biçim korunur', COL.accent], ['50 Hz çentik', 'Dar bantlı biquad çentik: tek sıfır çifti', COL.amber], ['Ölçüm / radar', 'Keskin FIR veya eş dalgalı Parks–McClellan', COL.accent2]];
  cards.forEach(([tt, sub, c], i) => {
    const x = 68 + i * 368.5;
    D.panel(ctx, x, 592, 342, 100, { fill: withAlpha(c, 0.06), stroke: withAlpha(c, 0.24), r: 14 });
    D.text(ctx, tt, x + 16, 624, { size: 14, family: 'display', weight: 600, color: c });
    D.text(ctx, sub, x + 16, 654, { size: 11.8, color: 'rgba(218,232,249,0.78)', maxWidth: 314, lh: 1.4 });
    // mini canlı çubuklar
    for (let k = 0; k < 10; k++) { const hh = 4 + 8 * (0.5 + 0.5 * Math.sin(t * 2 + k + i)); D.roundRect(ctx, x + 262 + k * 7, 676 - hh, 4, hh, 1.5); ctx.fillStyle = withAlpha(c, 0.65); ctx.fill(); }
  });
  void u;
}

export function renderCh07(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
