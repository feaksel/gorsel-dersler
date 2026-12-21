// Bölüm 05 — FIR Filtre Tasarımı (4 sahne)
import * as D from '../engine/draw.js';
import { TAU, clamp, lerp, mod, withAlpha } from '../engine/draw.js';
import { spectrum, windowValues, firLowpass, firFilter, freqResponse } from '../engine/dsp.js';
import { COL, panelTitle, gridBox, curve, stemPlot, spectrumPlot, blockFlow, smooth01 } from '../engine/scene.js';

const T = (E, title, lead) => { E.backdrop(); E.header(title, lead); };
const db = (m) => 20 * Math.log10(Math.max(m, 1e-9));

// ---------------------------------------------------------------------------
// S1 — FIR Yapısı ve Kazanç
// ---------------------------------------------------------------------------
const S1_H = [0.08, 0.2, 0.44, 0.2, 0.08];
const S1_RESP = freqResponse(S1_H, [1], 160);
const S1_ASYM = [0.4, 0.3, 0.2, 0.08, 0.02];
const S1_RESP_ASYM = freqResponse(S1_ASYM, [1], 160);
function scene1(E) {
  const { ctx, t, u } = E;
  T(E, 'FIR Yapısı ve Kazanç', 'y[n] = Σ h[k]·x[n−k]: kademeli gecikme hattı, geri besleme yok, simetrik katsayılarla doğrusal faz.');
  // Üst: kademeli gecikme hattı (5 katsayı)
  const P = { x: 68, y: 184, w: 1464, h: 262 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'KADEMELİ GECİKME HATTI (TAPPED DELAY LINE) · N = 5, SİMETRİK h[n]', COL.accent);
  const x0 = P.x + 96, dx = 246, ty = P.y + 112;
  // akan giriş örnekleri
  const seq = Array.from({ length: 30 }, (_, i) => Math.sin(TAU * 0.11 * i + 0.3));
  const step = t * 1.35;
  const idx = Math.floor(step);
  const curX = seq[idx % seq.length], prevX = seq[(idx - 1 + seq.length * 10) % seq.length], prev2 = seq[(idx - 2 + seq.length * 10) % seq.length], prev3 = seq[(idx - 3 + seq.length * 10) % seq.length], prev4 = seq[(idx - 4 + seq.length * 10) % seq.length];
  const tapVals = [curX, prevX, prev2, prev3, prev4];
  // x[n] düğümü
  D.tag(ctx, x0 - 40, ty, `x[n] = ${curX.toFixed(2)}`, { color: COL.accent2, bg: withAlpha(COL.accent2, 0.1), border: withAlpha(COL.accent2, 0.35), size: 12 });
  // hat ve gecikme kutuları
  for (let k = 0; k < 5; k++) {
    const nx = x0 + k * dx;
    if (k > 0) {
      // z^-1 kutusu önceki düğümle düğüm arasında
      const zx = nx - dx * 0.42, zy = ty;
      D.panel(ctx, zx - 34, zy - 20, 68, 40, { fill: 'rgba(8,16,30,0.92)', stroke: withAlpha(COL.violet, 0.5), r: 9 });
      D.text(ctx, 'z⁻¹', zx, zy + 6, { size: 15, family: 'mono', weight: 600, color: COL.violet, align: 'center' });
      D.arrow(ctx, nx - dx + 14, ty, zx - 38, ty, { color: withAlpha(COL.accent2, 0.55), lw: 1.8 });
      D.arrow(ctx, zx + 38, ty, nx - 12, ty, { color: withAlpha(COL.accent2, 0.55), lw: 1.8 });
    }
    // düğüm noktası
    D.glowDot(ctx, nx, ty, 4.4, COL.accent2, 10, 0.95);
    // çarpım kutusu yukarıda
    const my = P.y + 56;
    D.line(ctx, nx, ty - 10, nx, my + 22, { color: withAlpha(COL.amber, 0.55), lw: 1.7 });
    D.panel(ctx, nx - 38, my - 20, 76, 42, { fill: 'rgba(255,194,102,0.07)', stroke: withAlpha(COL.amber, 0.42), r: 9 });
    D.text(ctx, `× ${S1_H[k]}`, nx, my + 7, { size: 13, family: 'mono', weight: 600, color: COL.amber, align: 'center' });
    D.text(ctx, `h[${k}]`, nx - 44, ty + 6, { size: 12, family: 'mono', weight: 600, color: 'rgba(214,230,248,0.78)', align: 'right' });
    D.text(ctx, `x[n−${k}] = ${tapVals[k].toFixed(2)}`, nx, ty + 36, { size: 11, family: 'mono', color: 'rgba(206,224,246,0.58)', align: 'center' });
    // katsayı çarpımından aşağı toplama hattına
    D.line(ctx, nx, ty + 48, nx, P.y + 204, { color: withAlpha(COL.amber, 0.3), lw: 1.2, dash: [3, 4] });
  }
  // toplama çubuğu
  const sumY = P.y + 214;
  D.line(ctx, x0, sumY, x0 + 4 * dx, sumY, { color: COL.accent, lw: 2.4 });
  D.panel(ctx, x0 + 4 * dx + 58, sumY - 22, 192, 44, { fill: 'rgba(63,224,197,0.1)', stroke: withAlpha(COL.accent, 0.45), r: 11 });
  const yNow = tapVals.reduce((s, v, k) => s + v * S1_H[k], 0);
  D.text(ctx, `y[n] = ${yNow.toFixed(3)}`, x0 + 4 * dx + 154, sumY + 6, { size: 14.5, family: 'mono', weight: 600, color: COL.accent, align: 'center' });
  D.arrow(ctx, x0 + 4 * dx + 4, sumY, x0 + 4 * dx + 52, sumY, { color: COL.accent, lw: 2 });
  D.text(ctx, 'Σ (toplama)', x0 + 2 * dx, sumY + 30, { size: 11.5, family: 'mono', color: 'rgba(206,224,246,0.55)', align: 'center' });

  // Sol alt: simetrik katsayılar
  const A = { x: 68, y: 470, w: 720, h: 254 };
  panelTitle(ctx, A.x, A.y, A.w, A.h, 'SİMETRİK KATSAYILAR → DOĞRUSAL FAZ', COL.amber);
  const gx = A.x + 44, gy = A.y + 62, gw = A.w - 88, gh = 132;
  gridBox(ctx, gx, gy, gw, gh, { nx: 5, ny: 2, zero: 0.9, xLabel: 'k', xTicks: [0, 1, 2, 3, 4].map((k) => ({ p: (k + 0.5) / 5, l: String(k) })) });
  stemPlot(ctx, gx, gy, gw, gh, S1_H, { color: COL.amber, yMin: -0.02, yMax: 0.55, r: 5, lw: 2.2, highlight: Math.floor(mod(t * 2.2, 5)), highlightColor: '#ffffff' });
  D.text(ctx, 'h[0]=h[4], h[1]=h[3] → H(e^{jω}) = e^{−jω(N−1)/2} · gerçek genlik', A.x + 30, A.y + A.h - 18, { size: 12, family: 'mono', color: 'rgba(212,228,246,0.68)' });

  // Sağ alt: faz karşılaştırması (gerçek freqResponse)
  const R = { x: 816, y: 470, w: 716, h: 254 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, 'FAZ φ(ω) · SİMETRİK vs ASİMETRİK (rad)', COL.accent2);
  const fx = R.x + 44, fy = R.y + 62, fw = R.w - 88, fh = 132;
  gridBox(ctx, fx, fy, fw, fh, { nx: 4, ny: 2, xLabel: 'ω → π', xTicks: [{ p: 0, l: '0' }, { p: 1, l: 'π' }], yTicks: [{ p: 0.5, l: '0' }] });
  const phMin = -Math.PI * 2.4, phMax = 0.4;
  const phNorm = (p) => (clamp(p, phMin, phMax) - phMin) / (phMax - phMin);
  curve(ctx, fx, fy, fw, fh, (uu) => phNorm(S1_RESP.phase[Math.round(uu * 159)]), { color: COL.accent, lw: 2.8, vMin: 0, vMax: 1, glow: 8, samples: 160 });
  curve(ctx, fx, fy, fw, fh, (uu) => phNorm(S1_RESP_ASYM.phase[Math.round(uu * 159)]), { color: COL.red, lw: 2.2, vMin: 0, vMax: 1, dash: [7, 5], samples: 160 });
  D.line(ctx, fx + fw, fy, fx + fw, fy + fh, { color: withAlpha('#ffffff', 0.25), lw: 1.2 });
  D.text(ctx, 'simetrik: düz çizgi → sabit gecikme 2 örnek', fx + 10, fy + 18, { size: 11.5, family: 'mono', weight: 600, color: COL.accent });
  D.text(ctx, 'asimetrik: eğri → faz bozulması', fx + 10, fy + 40, { size: 11.5, family: 'mono', weight: 600, color: COL.red });
  D.text(ctx, 'τg = (N−1)/2 = 2 örnek = 0,25 ms @ 8 kHz', R.x + R.w - 30, R.y + R.h - 18, { size: 11.8, family: 'mono', weight: 600, color: COL.amber, align: 'right' });
  void u; void x0;
}

// ---------------------------------------------------------------------------
// S2 — İdeal Alçak Geçiren ve Sinc
// ---------------------------------------------------------------------------
const S2_FC = 0.125; // 1 kHz @ 8 kHz
const S2_M = 16, S2_N = 33;
const S2_H = firLowpass(S2_N, S2_FC, 'hamming');
const S2_RESP = freqResponse(S2_H, [1], 256);
function scene2(E) {
  const { ctx, t, u } = E;
  T(E, 'İdeal Alçak Geçiren ve Sinc', 'İdeal dik duvarın dürtü yanıtı sonsuz sinc’tir; kırp, kaydır, pencerele → sonlu FIR.');
  // Sol üst: ideal sinc ve kırpılmış
  const A = { x: 68, y: 184, w: 900, h: 360 };
  panelTitle(ctx, A.x, A.y, A.w, A.h, 'DÜRTÜ YANITI · İDEAL SİNC (sonsuz, nedensel değil) vs 33 KATSAYILI HAMMING', COL.accent);
  const ax = A.x + 44, ay = A.y + 66, aw = A.w - 88, ah = 208;
  gridBox(ctx, ax, ay, aw, ah, { nx: 10, ny: 4, zero: 0.62, xLabel: 'n (örnek)', yLabel: 'h[n]', xTicks: [{ p: 0, l: '−32' }, { p: 0.5, l: '0 (M=16)' }, { p: 1, l: '+32' }] });
  // ideal sinc (kaydırılmış M=16 normalize): h_d[k]=sin(ωc k)/(πk)
  const hd = (k) => (Math.abs(k) < 1e-9 ? 2 * S2_FC : Math.sin(TAU * S2_FC * k) / (Math.PI * k));
  // x ekseni -32..+32 → u=(k+32)/64
  curve(ctx, ax, ay, aw, ah, (uu) => { const k = uu * 64 - 32; return clamp(hd(k - 16) + 0, -0.32, 0.34); }, { color: withAlpha(COL.accent2, 0.75), lw: 2, vMin: -0.34, vMax: 0.36, glow: 6, samples: 360 });
  // 33 katsayı (n=0..32 → k=n-16, konum u=(n)/64? hizalama: x ekseni n=0..64; merkez n=16? aslında k=n-16 → n=0..32, x=0..32; ideal referans da k-16 = n-32? karışıklığı önlemek için k=0..64'ü n=-32..32 kabul et, 33 katsayıyı n=0..32 konumuna koy)
  // Basitleştirilmiş net gösterim: alt eksende n=-32..32, katsayılar n=0..32 → x=(n+32)/64 = 0.5..1.0; ideal sinc k=n-16 → x=(k+16+32)/64 = (n+32)/64 aynı hizalama ✓
  const py = (v) => ay + ah * (1 - (clamp(v, -0.34, 0.36) + 0.34) / 0.70);
  S2_H.forEach((v, n) => {
    const px = ax + aw * ((n + 32) / 64);
    D.line(ctx, px, py(0), px, py(v), { color: COL.amber, lw: n % 2 ? 1.4 : 2 });
    D.circle(ctx, px, py(v), 2.8, { fill: '#08111f', stroke: COL.amber, lw: 1.5 });
  });
  // pencere zarfı
  const wenv = windowValues('hamming', S2_N);
  curve(ctx, ax, ay, aw, ah, (uu) => { const n = Math.round(uu * 64); const id = n - 32; if (id < 0 || id >= S2_N) return 0; return 0.30 * wenv[id]; }, { color: withAlpha(COL.violet, 0.45), lw: 1.4, vMin: -0.34, vMax: 0.36, dash: [4, 4], samples: 120 });
  D.text(ctx, 'ideal sinc (kesikli mavi) · pencere zarfı (mor) · sonlu h[n] (amber)', ax, A.y + A.h - 16, { size: 11.8, family: 'mono', color: 'rgba(212,228,246,0.68)' });
  // M işareti
  const mx = ax + aw * ((16 + 32) / 64);
  D.line(ctx, mx, ay, mx, ay + ah, { color: withAlpha(COL.amber, 0.4), lw: 1.2, dash: [4, 4] });
  D.text(ctx, 'M = (N−1)/2 = 16 → kaydırma', mx + 8, ay + 18, { size: 11.5, family: 'mono', weight: 600, color: COL.amber });

  // Sağ üst: gerçek frekans yanıtı
  const B = { x: 996, y: 184, w: 536, h: 360 };
  panelTitle(ctx, B.x, B.y, B.w, B.h, 'FREKANS YANITI · 33 KATSAYI HAMMING', COL.accent2);
  const gx = B.x + 56, gy = B.y + 60, gw = B.w - 88, gh = 214;
  gridBox(ctx, gx, gy, gw, gh, { nx: 4, ny: 4, xLabel: 'normalize f (f / fs)', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: '0,125' }, { p: 0.5, l: '0,25' }, { p: 0.75, l: '0,375' }, { p: 1, l: '0,5' }], yLabel: 'dB', yTicks: [{ p: 1, l: '0' }, { p: 0.5, l: '−45' }, { p: 0.05, l: '−90' }] });
  const rdb = (uu) => { const i = Math.round(uu * 255); return clamp((S2_RESP.magDb[i] + 95) / 95, 0, 1); };
  curve(ctx, gx, gy, gw, gh, rdb, { color: COL.accent, lw: 2.6, vMin: 0, vMax: 1, glow: 8, samples: 240 });
  D.line(ctx, gx + gw * 0.25, gy, gx + gw * 0.25, gy + gh, { color: withAlpha(COL.amber, 0.6), lw: 1.3, dash: [4, 4] });
  D.text(ctx, 'fc = 0,125 (1 kHz @ 8 kHz)', gx + gw * 0.25 + 8, gy + 18, { size: 11, family: 'mono', weight: 600, color: COL.amber });
  // canlı tarama
  const su = mod(t * 0.11, 1);
  D.line(ctx, gx + gw * su, gy, gx + gw * su, gy + gh, { color: withAlpha('#ffffff', 0.3), lw: 1.2 });
  D.glowDot(ctx, gx + gw * su, gy + gh * (1 - rdb(su)), 4.2, '#ffffff', 12, 0.9);

  // Alt: Gibbs + pencere ödünü
  const C = { x: 68, y: 566, w: 1464, h: 156 };
  panelTitle(ctx, C.x, C.y, C.w, C.h, 'GIBBS OLGUSU & PENCERE ÖDÜNÜ', COL.amber);
  // küçük grafik: dikdörtgen pencere ile kesilmiş sinc yanıtı (gerçek response) vs Hamming
  const rectH = firLowpass(33, S2_FC, 'rect'); const rectR = freqResponse(rectH, [1], 200);
  const px0 = C.x + 36, py0 = C.y + 54, pw = 520, ph = 78;
  gridBox(ctx, px0, py0, pw, ph, { nx: 6, ny: 2 });
  curve(ctx, px0, py0, pw, ph, (uu) => { const v = rectR.magDb[Math.round(uu * 199)]; return clamp((v + 75) / 76, 0, 1); }, { color: COL.red, lw: 2, vMin: 0, vMax: 1, samples: 160 });
  curve(ctx, px0, py0, pw, ph, (uu) => { const v = S2_RESP.magDb[Math.round(uu * 199)]; return clamp((v + 75) / 76, 0, 1); }, { color: COL.accent, lw: 2, vMin: 0, vMax: 1, samples: 160 });
  D.text(ctx, 'dikdörtgen: yan lob −13 dB, geçiş dar', px0, C.y + C.h - 14, { size: 11.5, family: 'mono', color: COL.red });
  D.text(ctx, 'Hamming: yan lob −43 dB, geçiş 2× geniş', px0 + 300, C.y + C.h - 14, { size: 11.5, family: 'mono', color: COL.accent });
  // sağ üç kart
  const cards = [
    ['%9 Gibbs aşması', 'Keskin kenar ideali; pencere aşmayı azaltır ama sıfırlamaz.', COL.red],
    ['Ana lob ↔ yan lob', 'Yumuşak pencere sızıntıyı bastırır, geçişi genişletir.', COL.amber],
    ['Kaiser parametresi β', 'Tek ayarla istenen durdurma zayıflamasına göre pencere seç.', COL.accent2],
  ];
  cards.forEach(([tt, sub, c], i) => {
    const x = 660 + i * 294;
    D.panel(ctx, x, C.y + 44, 276, 92, { fill: withAlpha(c, 0.06), stroke: withAlpha(c, 0.24), r: 12 });
    D.text(ctx, tt, x + 14, C.y + 70, { size: 13.5, family: 'display', weight: 600, color: c });
    D.text(ctx, sub, x + 14, C.y + 96, { size: 11.4, color: 'rgba(216,230,248,0.74)', maxWidth: 248, lh: 1.4 });
  });
  void u; void smooth01;
}

// ---------------------------------------------------------------------------
// S3 — Tasarım Denklemi ve Örnek
// ---------------------------------------------------------------------------
const S3_FS = 8000, S3_FC = 1000, S3_N = 33;
const S3_H = firLowpass(S3_N, S3_FC / S3_FS, 'hamming');
const S3_RESP = freqResponse(S3_H, [1], 256);
function scene3(E) {
  const { ctx, t, u } = E;
  T(E, 'Tasarım Denklemi ve Örnek', 'fs = 8 kHz, fc = 1 kHz, N = 33 Hamming: h[n] = 2fc·sinc(2fc(n−16))·w[n], DC kazancı 1.');
  // Sol: katsayılar
  const A = { x: 68, y: 184, w: 700, h: 370 };
  panelTitle(ctx, A.x, A.y, A.w, A.h, 'KATSAYILAR h[n] · N = 33, SİMETRİK, Σh = 1', COL.amber);
  const gx = A.x + 44, gy = A.y + 66, gw = A.w - 88, gh = 212;
  gridBox(ctx, gx, gy, gw, gh, { nx: 8, ny: 4, zero: 0.45, xLabel: 'n', xTicks: [0, 8, 16, 24, 32].map((n) => ({ p: n / 32, l: String(n) })), yLabel: 'h[n]', yTicks: [{ p: 0.9, l: '0,25' }] });
  const cur = Math.floor(mod(t * 6, S3_N));
  stemPlot(ctx, gx, gy, gw, gh, S3_H, { color: COL.amber, yMin: -0.09, yMax: 0.27, r: 2.8, lw: 1.6, highlight: cur, highlightColor: '#ffffff' });
  // simetri ekseni
  D.line(ctx, gx + gw / 2, gy, gx + gw / 2, gy + gh, { color: withAlpha(COL.accent, 0.5), lw: 1.4, dash: [5, 4] });
  D.text(ctx, 'M = 16', gx + gw / 2 + 8, gy + 16, { size: 11.5, family: 'mono', weight: 600, color: COL.accent });
  D.text(ctx, `h[${cur}] = ${S3_H[cur].toFixed(4)} · h[${S3_N - 1 - cur}] = ${S3_H[S3_N - 1 - cur].toFixed(4)}`, gx, A.y + A.h - 38, { size: 12.5, family: 'mono', weight: 600, color: COL.amber });
  D.text(ctx, 'h[n] = [sin(2π·0,125·(n−16)) / (π(n−16))] · [0,54 − 0,46·cos(2πn/32)]', gx, A.y + A.h - 14, { size: 11.3, family: 'mono', color: 'rgba(210,226,248,0.66)' });

  // Sağ: gerçek frekans yanıtı + şartname
  const B = { x: 796, y: 184, w: 736, h: 370 };
  panelTitle(ctx, B.x, B.y, B.w, B.h, 'FREKANS YANITI · ÖLÇÜLEN GEÇİŞ & DURDURMA BANDI', COL.accent);
  const fx = B.x + 58, fy = B.y + 62, fw = B.w - 96, fh = 218;
  gridBox(ctx, fx, fy, fw, fh, { nx: 8, ny: 4, xLabel: 'frekans (Hz)', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: '1k' }, { p: 0.5, l: '2k' }, { p: 0.75, l: '3k' }, { p: 1, l: '4k' }], yLabel: 'dB', yTicks: [{ p: 1, l: '0' }, { p: 0.5, l: '−45' }, { p: 0.04, l: '−95' }] });
  // eğri: frekans 0..4000 → normalize 0..0.5
  const dbAt = (f) => { const i = Math.round(clamp(f / 4000, 0, 1) * 255); return clamp((S3_RESP.magDb[i] + 95) / 95, 0, 1); };
  curve(ctx, fx, fy, fw, fh, dbAt, { color: COL.accent, lw: 2.8, vMin: 0, vMax: 1, glow: 10, samples: 300 });
  // bölgeler
  D.line(ctx, fx + fw * 0.25, fy, fx + fw * 0.25, fy + fh, { color: withAlpha(COL.amber, 0.65), lw: 1.4, dash: [4, 4] });
  D.text(ctx, 'fc = 1 kHz', fx + fw * 0.25 - 8, fy + 18, { size: 11.5, family: 'mono', weight: 600, color: COL.amber, align: 'right' });
  const transW = 4 * S3_FS / S3_N;
  D.panel(ctx, fx + fw * 0.25 - 6, fy + 26, fw * (transW / 4000), 10, { fill: withAlpha(COL.violet, 0.5), stroke: null, r: 4 });
  D.text(ctx, `geçiş ≈ 4·fs/N ≈ ${transW.toFixed(0)} Hz`, fx + fw * 0.25 + 6, fy + 54, { size: 11, family: 'mono', weight: 600, color: COL.violet });
  // canlı tarama
  const su = mod(t * 0.11, 1);
  D.line(ctx, fx + fw * su, fy, fx + fw * su, fy + fh, { color: withAlpha('#ffffff', 0.3), lw: 1.2 });
  D.glowDot(ctx, fx + fw * su, fy + fh * (1 - dbAt(su * 4000)), 4.2, '#ffffff', 12, 0.9);
  D.text(ctx, `f = ${(su * 4000).toFixed(0)} Hz → ${db(S3_RESP.mag[Math.round(su * 255)]).toFixed(1)} dB`, fx + fw, B.y + B.h - 18, { size: 12, family: 'mono', weight: 600, color: COL.amber, align: 'right' });

  // Alt: 4 adım
  const steps = [
    { title: '1 · ŞARTNAME', sub: 'fs=8k · fc=1k · A>42 dB', note: 'hedef', color: COL.accent2 },
    { title: '2 · PENCERE & N', sub: 'Hamming, N=4fs/Δf≈33', note: 'Δf≈970 Hz', color: COL.amber },
    { title: '3 · KATSAYILAR', sub: 'sinc × pencere, kaydır, normalize', note: 'M=16', color: COL.violet },
    { title: '4 · DOĞRULA', sub: '|H|, grup gecikmesi, giriş/çıkış', note: 'τg = 2 ms', color: COL.accent },
  ];
  blockFlow(ctx, 68, 584, 1464, 104, steps, t, { gap: 34, speed: 0.3 });
  D.text(ctx, 'Tasarım: frekans ekseninde dar geçiş ↔ zaman ekseninde uzun katsayı dizisi (belirsizlik ilkesi).', 68, 742, { size: 14.5, family: 'display', weight: 500, color: 'rgba(222,235,250,0.78)' });
  void u;
}

// ---------------------------------------------------------------------------
// S4 — Uygulama: Giriş/Çıkış
// ---------------------------------------------------------------------------
const S4_FS = 16000, S4_LEN = 160;
const S4_X = Array.from({ length: S4_LEN }, (_, n) => 0.78 * Math.sin(TAU * 800 * n / S4_FS + 0.4) + 0.55 * Math.sin(TAU * 4500 * n / S4_FS + 1.1));
const S4_H = firLowpass(33, 2000 / S4_FS, 'hamming');
const S4_Y = firFilter(S4_X, S4_H);
const S4_SPEC_IN = Array.from(spectrum(S4_X, { window: windowValues('hann', S4_LEN) })).slice(0, 81);
const S4_SPEC_OUT = Array.from(spectrum(S4_Y, { window: windowValues('hann', S4_LEN) })).slice(0, 81);
const S4_RESP = freqResponse(S4_H, [1], 200);
function scene4(E) {
  const { ctx, t, u } = E;
  T(E, 'Uygulama: Giriş ve Çıkış', '33 katsayılı alçak geçiren (fc = 2 kHz @ 16 kHz): 800 Hz geçer, 4,5 kHz bastırılır, çıkış 1 ms gecikir.');
  // Sol: giriş dalgası ve spektrumu
  const A = { x: 68, y: 184, w: 720, h: 374 };
  panelTitle(ctx, A.x, A.y, A.w, A.h, 'GİRİŞ x[n] · 800 Hz (0,78) + 4,5 kHz (0,55)', COL.accent2);
  const gx = A.x + 30, gy = A.y + 56, gw = A.w - 60, gh = 146;
  gridBox(ctx, gx, gy, gw, gh, { nx: 8, ny: 3, zero: 0.5 });
  curve(ctx, gx, gy, gw, gh, (uu) => S4_X[Math.round(uu * (S4_LEN - 1))], { color: COL.accent2, lw: 1.9, vMin: -1.45, vMax: 1.45, samples: 320 });
  // spektrum (0..8k → 0..80 kutu, tümü)
  const sx = A.x + 58, sy = A.y + 236, sw = A.w - 96, sh = 92;
  gridBox(ctx, sx, sy, sw, sh, { nx: 8, ny: 2, xLabel: 'frekans (kHz)', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: '2k' }, { p: 0.5, l: '4k' }, { p: 0.75, l: '6k' }, { p: 1, l: '8k' }] });
  spectrumPlot(ctx, sx, sy, sw, sh, S4_SPEC_IN, { db: true, minDb: -70, color: COL.accent2, asLine: false, showGrid: false });
  const pIn = sx + sw * (800 / 8000), pIn2 = sx + sw * (4500 / 8000);
  D.text(ctx, '800 Hz', pIn, sy - 4, { size: 11, family: 'mono', weight: 600, color: COL.green, align: 'center' });
  D.text(ctx, '4,5 kHz', pIn2, sy - 4, { size: 11, family: 'mono', weight: 600, color: COL.red, align: 'center' });

  // Sağ: çıkış dalgası ve spektrumu
  const B = { x: 812, y: 184, w: 720, h: 374 };
  panelTitle(ctx, B.x, B.y, B.w, B.h, 'ÇIKIŞ y[n] · FİLTRE SONRASI (16 örnek = 1 ms gecikme)', COL.accent);
  const cx = B.x + 30, cy = B.y + 56, cw = B.w - 60, ch = 146;
  gridBox(ctx, cx, cy, cw, ch, { nx: 8, ny: 3, zero: 0.5 });
  // x referans soluk + y
  curve(ctx, cx, cy, cw, ch, (uu) => 0.78 * Math.sin(TAU * 800 * Math.round(uu * (S4_LEN - 1)) / S4_FS + 0.4), { color: withAlpha(COL.gray, 0.35), lw: 1.3, vMin: -1.45, vMax: 1.45, dash: [4, 5], samples: 200 });
  curve(ctx, cx, cy, cw, ch, (uu) => S4_Y[Math.round(uu * (S4_LEN - 1))], { color: COL.accent, lw: 2.4, vMin: -1.45, vMax: 1.45, glow: 8, samples: 320 });
  const bx = B.x + 58, by = B.y + 236, bw = B.w - 96, bh = 92;
  gridBox(ctx, bx, by, bw, bh, { nx: 8, ny: 2, xLabel: 'frekans (kHz)', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: '2k' }, { p: 0.5, l: '4k' }, { p: 0.75, l: '6k' }, { p: 1, l: '8k' }] });
  spectrumPlot(ctx, bx, by, bw, bh, S4_SPEC_OUT, { db: true, minDb: -70, color: COL.accent, asLine: false, showGrid: false });
  D.text(ctx, 'yalnız 800 Hz kaldı', bx + bw * (800 / 8000), by - 4, { size: 11, family: 'mono', weight: 600, color: COL.green, align: 'center' });
  D.text(ctx, '4,5 kHz bastırıldı', bx + bw * (4500 / 8000), by - 4, { size: 11, family: 'mono', weight: 600, color: COL.gray, align: 'center' });

  // Alt: filtre yanıtı + sayısal özet
  const C = { x: 68, y: 580, w: 1464, h: 156 };
  panelTitle(ctx, C.x, C.y, C.w, C.h, 'FİLTRE YANITI & SAYISAL ÖZET', COL.amber);
  const fx = C.x + 52, fy = C.y + 52, fw = 620, fh = 76;
  gridBox(ctx, fx, fy, fw, fh, { nx: 8, ny: 2, xLabel: 'frekans (kHz)', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: '2k' }, { p: 0.5, l: '4k' }, { p: 0.75, l: '6k' }, { p: 1, l: '8k' }] });
  curve(ctx, fx, fy, fw, fh, (uu) => clamp((S4_RESP.magDb[Math.round(uu * 199)] + 95) / 95, 0, 1), { color: COL.accent, lw: 2.2, vMin: 0, vMax: 1, samples: 200 });
  const att800 = 20 * Math.log10(S4_RESP.mag[Math.round((800 / 8000) * 199)]);
  const att45 = 20 * Math.log10(S4_RESP.mag[Math.round((4500 / 8000) * 199)]);
  [['800 Hz', att800, COL.green], ['4,5 kHz', att45, COL.red]].forEach(([lab, v, c]) => {
    const px = fx + fw * (parseFloat(lab) / 8000);
    D.line(ctx, px, fy, px, fy + fh, { color: withAlpha(c, 0.7), lw: 1.3, dash: [3, 3] });
    D.text(ctx, `${lab}: ${v.toFixed(1)} dB`, px + (lab === '4,5 kHz' ? -6 : 6), fy + 12, { size: 10.5, family: 'mono', weight: 600, color: c, align: lab === '4,5 kHz' ? 'right' : 'left' });
  });
  const facts = [
    ['Katsayı', 'N = 33 (M = 16)'],
    ['Grup gecikmesi', '16 / 16000 = 1,0 ms'],
    ['800 Hz kazancı', `${att800.toFixed(2)} dB`],
    ['4,5 kHz bastırma', `${att45.toFixed(1)} dB`],
  ];
  facts.forEach(([k, v], i) => {
    const x = 780 + (i % 2) * 372, y = C.y + 56 + Math.floor(i / 2) * 46;
    D.text(ctx, k, x, y, { size: 11, family: 'mono', color: 'rgba(206,224,246,0.58)' });
    D.text(ctx, v, x, y + 22, { size: 14.5, family: 'mono', weight: 600, color: i === 3 ? COL.red : COL.accent });
  });
  void u; void t;
}

export function renderCh05(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
