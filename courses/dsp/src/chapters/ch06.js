// Bölüm 06 — IIR Filtreler ve Analog Prototipler (4 sahne)
import * as D from '../engine/draw.js';
import { TAU, clamp, lerp, mod, withAlpha } from '../engine/draw.js';
import { butterworthLowpassBiquad, biquadFilter, freqResponse, butterworthPoles } from '../engine/dsp.js';
import { COL, panelTitle, gridBox, curve, stemPlot, zplane, blockFlow, smooth01 } from '../engine/scene.js';

const T = (E, title, lead) => { E.backdrop(); E.header(title, lead); };
const db = (m) => 20 * Math.log10(Math.max(m, 1e-9));

// ---------------------------------------------------------------------------
// S1 — IIR ve Geri Besleme
// ---------------------------------------------------------------------------
const S1_A = [1, -1.3, 0.4]; // (1-0.5z^-1)(1-0.8z^-1)
const S1_B = [1];
function scene1(E) {
  const { ctx, t, u } = E;
  T(E, 'IIR ve Geri Besleme', 'Geçmiş çıkışları da kullan: sonsuz dürtü yanıtı, az katsayı, keskin geçiş; bedeli kararlılık ve doğrusal olmayan faz.');
  // Sol: FIR vs IIR yapı diyagramları
  const A = { x: 68, y: 184, w: 720, h: 380 };
  panelTitle(ctx, A.x, A.y, A.w, A.h, 'İKİ YAPI · FIR (ileri besleme) vs IIR (geri besleme)', COL.accent);
  // FIR satırı
  D.text(ctx, 'FIR · yalnızca girişten', A.x + 30, A.y + 66, { size: 12, family: 'mono', weight: 600, color: COL.accent2 });
  const fx0 = A.x + 60, fy = A.y + 112;
  for (let k = 0; k < 5; k++) {
    const xx = fx0 + k * 128;
    D.circle(ctx, xx, fy, 5, { fill: '#08111f', stroke: COL.accent2, lw: 1.8 });
    if (k < 4) D.line(ctx, xx + 6, fy, xx + 122, fy, { color: withAlpha(COL.accent2, 0.6), lw: 1.8 });
    if (k > 0) { D.panel(ctx, xx - 62, fy - 14, 34, 28, { fill: 'rgba(8,16,30,0.9)', stroke: withAlpha(COL.violet, 0.45), r: 7 }); D.text(ctx, 'z⁻¹', xx - 45, fy + 4, { size: 10.5, family: 'mono', color: COL.violet, align: 'center' }); }
    D.line(ctx, xx, fy - 6, xx, fy - 28, { color: withAlpha(COL.amber, 0.5), lw: 1.4 });
    D.text(ctx, `h${k}`, xx, fy - 34, { size: 11.5, family: 'mono', weight: 600, color: COL.amber, align: 'center' });
    if (k > 0) D.arrow(ctx, xx - 6, fy, xx - 28, fy, { color: withAlpha(COL.accent2, 0.6), lw: 1.6 });
  }
  for (let i = 0; i < 4; i++) { const s = mod(t * 0.3 + i / 4, 1); D.glowDot(ctx, fx0 + s * 512, fy, 2.8, COL.accent2, 8, Math.sin(Math.PI * s)); }
  D.text(ctx, '5 katsayı → 4 gecikme, geri besleme yok', fx0 + 512, fy + 32, { size: 11, family: 'mono', color: 'rgba(206,224,246,0.56)', align: 'right' });
  // IIR satırı
  D.text(ctx, 'IIR · çıkış geri beslenir', A.x + 30, A.y + 190, { size: 12, family: 'mono', weight: 600, color: COL.amber });
  const iy = A.y + 244, ix = A.x + 150;
  D.circle(ctx, ix, iy, 19, { fill: 'rgba(8,16,30,0.9)', stroke: withAlpha(COL.accent, 0.6), lw: 1.8 });
  D.text(ctx, '+', ix, iy + 7, { size: 19, family: 'mono', weight: 700, color: '#f4f8fe', align: 'center' });
  D.arrow(ctx, A.x + 34, iy, ix - 21, iy, { color: COL.accent2, lw: 2 });
  D.text(ctx, 'x[n]', A.x + 44, iy - 12, { size: 12, family: 'mono', color: COL.accent2 });
  D.arrow(ctx, ix + 21, iy, A.x + 420, iy, { color: COL.amber, lw: 2 });
  D.text(ctx, 'y[n]', A.x + 432, iy - 12, { size: 12, family: 'mono', color: COL.amber });
  // geri besleme döngüsü
  D.panel(ctx, A.x + 220, iy + 54, 74, 36, { fill: 'rgba(8,16,30,0.9)', stroke: withAlpha(COL.violet, 0.5), r: 8 });
  D.text(ctx, 'z⁻¹', A.x + 257, iy + 78, { size: 14, family: 'mono', weight: 600, color: COL.violet, align: 'center' });
  D.panel(ctx, A.x + 346, iy + 54, 80, 36, { fill: 'rgba(255,194,102,0.08)', stroke: withAlpha(COL.amber, 0.45), r: 8 });
  D.text(ctx, '−a₁', A.x + 386, iy + 78, { size: 14, family: 'mono', weight: 600, color: COL.amber, align: 'center' });
  ctx.save(); ctx.strokeStyle = withAlpha(COL.violet, 0.7); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(A.x + 460, iy); ctx.lineTo(A.x + 520, iy); ctx.lineTo(A.x + 520, iy + 72); ctx.lineTo(A.x + 430, iy + 72); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(A.x + 220, iy + 72); ctx.lineTo(A.x + 120, iy + 72); ctx.lineTo(A.x + 120, iy + 22); ctx.stroke(); ctx.restore();
  D.arrow(ctx, A.x + 120, iy + 44, A.x + 120, iy + 18, { color: COL.violet, lw: 2 });
  for (let i = 0; i < 3; i++) {
    const s = mod(t * 0.42 + i / 3, 1);
    let px, py;
    if (s < 0.34) { px = lerp(ix + 20, A.x + 520, s / 0.34); py = iy; }
    else if (s < 0.67) { px = A.x + 520; py = lerp(iy, iy + 72, (s - 0.34) / 0.33); }
    else { px = lerp(A.x + 520, A.x + 120, (s - 0.67) / 0.33); py = iy + 72; }
    D.glowDot(ctx, px, py, 3.2, i < 2 ? COL.amber : COL.violet, 10, 0.95 * Math.sin(Math.PI * s));
  }
  D.text(ctx, 'y[n] = x[n] + 1,3·y[n−1] − 0,4·y[n−2]', A.x + 30, A.y + A.h - 36, { size: 14, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, 'İki kutup (0,5 ve 0,8), iki gecikme, sadece ileri + geri toplama', A.x + 30, A.y + A.h - 14, { size: 11.8, color: 'rgba(214,228,246,0.62)' });

  // Sağ: kutuplar + gerçek dürtü yanıtı
  const B = { x: 816, y: 184, w: 716, h: 380 };
  panelTitle(ctx, B.x, B.y, B.w, B.h, 'ÖRNEK: H(z) = 1 / (1 − 1,3z⁻¹ + 0,4z⁻²)', COL.accent2);
  const cx = B.x + 150, cy = B.y + 208, R = 94;
  zplane(ctx, cx, cy, R, [{ re: 0.5, im: 0 }, { re: 0.8, im: 0 }], [], { t, sweep: true, accent: COL.accent, accent2: COL.accent2, labels: false });
  D.text(ctx, 'kutuplar 0,5 · 0,8 → |p|<1, kararlı', cx, B.y + B.h - 52, { size: 11.2, family: 'mono', weight: 600, color: COL.green, align: 'center' });
  D.text(ctx, 'ROC |z| > 0,8', cx, B.y + B.h - 30, { size: 11, family: 'mono', color: 'rgba(206,224,246,0.58)', align: 'center' });
  // gerçek dürtü yanıtı
  const imp = new Array(14).fill(0); imp[0] = 1;
  const h = biquadFilter(imp, S1_B, S1_A);
  const gx = B.x + 270, gy = B.y + 68, gw = B.w - 300, gh = 190;
  gridBox(ctx, gx, gy, gw, gh, { nx: 7, ny: 4, zero: 0.94, xLabel: 'n (dürtü yanıtı)', xTicks: [{ p: 0, l: '0' }, { p: 0.5, l: '6' }, { p: 1, l: '13' }] });
  stemPlot(ctx, gx, gy, gw, gh, h, { color: COL.amber, yMin: -0.1, yMax: 1.55, r: 3.6, lw: 1.8, highlight: Math.floor(mod(t * 2.4, 14)), highlightColor: '#ffffff' });
  D.text(ctx, 'h[n] = −1,667·0,5ⁿ + 2,667·0,8ⁿ → sonsuz kuyruk', gx, B.y + B.h - 18, { size: 11.5, family: 'mono', color: 'rgba(212,228,246,0.68)' });

  // Alt: maliyet karşılaştırması & faz uyarısı
  const C = { x: 68, y: 584, w: 1464, h: 104 };
  D.panel(ctx, C.x, C.y, C.w, C.h, { fill: 'rgba(6,12,23,0.72)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  [['IIR avantajı', 'Aynı keskin geçiş için çok daha az katsayı, bellek ve gecikme.', COL.accent], ['IIR riski', 'Geri besleme → kararlılık ve kuantizasyon duyarlılığı; faz doğrusal değil.', COL.red], ['Tipik kullanım', 'Ses ekolayzır, çentik, anti-alias/decimation filtreleri, düşük güç.', COL.amber]].forEach(([tt, sub, c], i) => {
    const x = C.x + 30 + i * 482;
    D.text(ctx, tt, x, C.y + 42, { size: 11.5, family: 'mono', weight: 600, color: c, ls: 0.8 });
    D.text(ctx, sub, x, C.y + 72, { size: 12.6, color: 'rgba(218,232,249,0.8)', maxWidth: 446, lh: 1.4 });
  });
  void u; void smooth01;
}

// ---------------------------------------------------------------------------
// S2 — Analog Prototipler
// ---------------------------------------------------------------------------
function chebT(N, x) { // Chebyshev T_N(x) for |x|<=1 and >1
  if (Math.abs(x) <= 1) return Math.cos(N * Math.acos(x));
  return Math.cosh(N * Math.acosh(x));
}
function scene2(E) {
  const { ctx, t, u } = E;
  T(E, 'Analog Prototipler', 'Butterworth en düz geçiş bandı, Chebyshev daha dik, eliptik en keskin, Bessel en düz grup gecikmesi.');
  // Sol: genlik yanıtları (gerçek formüller)
  const P = { x: 68, y: 184, w: 900, h: 384 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'NORMALİZE ANALOG PROTOTİPLER · |H(jΩ)| dB (Ωc = 1)', COL.accent);
  const gx = P.x + 60, gy = P.y + 60, gw = P.w - 100, gh = 236;
  gridBox(ctx, gx, gy, gw, gh, { nx: 8, ny: 4, xLabel: 'Ω / Ωc', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: '0,5' }, { p: 0.5, l: '1' }, { p: 0.75, l: '1,5' }, { p: 1, l: '2' }], yLabel: 'dB', yTicks: [{ p: 1, l: '0' }, { p: 0.5, l: '−45' }, { p: 0.08, l: '−90' }] });
  const x2f = (u) => u * 2; // Ω/Ωc 0..2
  const toY = (v) => clamp((v + 95) / 95, 0, 1);
  // Butterworth N=2,4,8; Chebyshev N=4 ε=0.5 (ripple ~1.25 dB? ε²=0.25 → ripple 10log10(1.25)=0.97 dB)
  const bw = (N) => (uu) => toY(-10 * Math.log10(1 + Math.pow(x2f(uu), 2 * N)));
  const ch = (N, eps) => (uu) => { const x = x2f(uu); const tN = Math.abs(x) <= 1 ? Math.cos(N * Math.acos(x)) : Math.cosh(N * Math.acosh(x)); return toY(-10 * Math.log10(1 + eps * eps * tN * tN)); };
  curve(ctx, gx, gy, gw, gh, bw(2), { color: withAlpha(COL.accent2, 0.65), lw: 1.8, vMin: 0, vMax: 1, samples: 220, dash: [6, 5] });
  curve(ctx, gx, gy, gw, gh, ch(4, 0.5), { color: COL.violet, lw: 2.2, vMin: 0, vMax: 1, samples: 260 });
  curve(ctx, gx, gy, gw, gh, bw(4), { color: COL.amber, lw: 2.3, vMin: 0, vMax: 1, samples: 240 });
  curve(ctx, gx, gy, gw, gh, bw(8), { color: COL.accent, lw: 2.8, vMin: 0, vMax: 1, glow: 8, samples: 240 });
  D.line(ctx, gx + gw * 0.5, gy, gx + gw * 0.5, gy + gh, { color: 'rgba(255,255,255,0.25)', lw: 1.2, dash: [4, 4] });
  D.text(ctx, 'Ωc: −3 dB', gx + gw * 0.5 + 8, gy + 16, { size: 11, family: 'mono', color: 'rgba(220,234,250,0.65)' });
  // efsane
  let lx = P.x + 60;
  [['Butterworth N=2', COL.accent2], ['Chebyshev N=4 (ε=0,5)', COL.violet], ['Butterworth N=4', COL.amber], ['Butterworth N=8', COL.accent]].forEach(([lab, c], i) => {
    D.line(ctx, lx, P.y + P.h - 22, lx + 18, P.y + P.h - 22, { color: c, lw: 2.4, dash: i === 0 ? [5, 4] : null });
    lx += 24 + D.text(ctx, lab, lx + 22, P.y + P.h - 18, { size: 11.2, family: 'mono', color: 'rgba(214,228,246,0.7)' }) + 18;
  });

  // Sağ: s-düzlemi Butterworth kutupları (N=6)
  const Q = { x: 996, y: 184, w: 536, h: 384 };
  panelTitle(ctx, Q.x, Q.y, Q.w, Q.h, 'BUTTERWORTH KUTUPLARI · N = 6 (s-DÜZLEMİ)', COL.accent2);
  const cx = Q.x + 306, cy = Q.y + 178, R = 92;
  D.line(ctx, cx - R - 28, cy, cx + R + 28, cy, { color: 'rgba(205,225,255,0.22)', lw: 1.2 });
  D.line(ctx, cx, cy - R - 22, cx, cy + R + 22, { color: 'rgba(205,225,255,0.22)', lw: 1.2 });
  ctx.fillStyle = withAlpha(COL.violet, 0.07); ctx.fillRect(cx - R, cy - R, R, R * 2);
  D.circle(ctx, cx, cy, R, { stroke: withAlpha(COL.accent2, 0.4), lw: 1.3, dash: [4, 5] });
  const poles = butterworthPoles(6);
  const curP = Math.floor(mod(t * 0.9, poles.length));
  poles.forEach((p, i) => {
    const px = cx + p.re * R, py = cy - p.im * R;
    ctx.save(); ctx.translate(px, py); ctx.rotate(Math.PI / 4);
    ctx.fillStyle = i === curP ? '#ffffff' : COL.amber; ctx.shadowColor = COL.amber; ctx.shadowBlur = i === curP ? 18 : 8;
    ctx.fillRect(-6, -6, 12, 12); ctx.restore();
    const left = p.re < 0;
    D.text(ctx, `${p.re.toFixed(2)}${p.im >= 0 ? '+' : '−'}j${Math.abs(p.im).toFixed(2)}`, px + (left ? -13 : 13), py + 4, { size: 9.6, family: 'mono', weight: i === curP ? 600 : 500, color: i === curP ? '#fff' : 'rgba(210,226,248,0.68)', align: left ? 'right' : 'left' });
  });
  D.text(ctx, 'Ωc = 1 · sol yarı düzlem → kararlı', Q.x + 26, Q.y + 54, { size: 10.5, family: 'mono', color: withAlpha(COL.violet, 0.85) });
  D.text(ctx, 'p_k = Ωc·e^{jπ(2k+N+1)/(2N)}', Q.x + 30, Q.y + Q.h - 44, { size: 12.5, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, 'Eliptik/Bessel: benzer konum, farklı ayar', Q.x + 30, Q.y + Q.h - 20, { size: 11, family: 'mono', color: 'rgba(206,224,246,0.55)' });

  // Alt: 4 prototip kartı
  [['BUTTERWORTH', 'Maksimum düz geçiş; −3 dB @ Ωc; 20N dB/dekad', COL.accent], ['CHEBYSHEV', 'Geçişte ± dalgalanma; aynı N’de daha dik geçiş', COL.violet], ['ELİPTİK (CAUER)', 'Her iki bantta dalgalanma; en keskin geçiş', COL.amber], ['BESSEL', 'Düz grup gecikmesi; darbe biçimini korur', COL.accent2]].forEach(([tt, sub, c], i) => {
    const x = 68 + i * 368.5;
    D.panel(ctx, x, 592, 342, 96, { fill: withAlpha(c, 0.06), stroke: withAlpha(c, 0.25), r: 14 });
    D.text(ctx, tt, x + 16, 622, { size: 12.5, family: 'mono', weight: 700, color: c, ls: 0.6 });
    D.text(ctx, sub, x + 16, 650, { size: 12, color: 'rgba(218,232,249,0.78)', maxWidth: 312, lh: 1.42 });
  });
  void u;
}

// ---------------------------------------------------------------------------
// S3 — Bilinear Dönüşüm ve Ön-Bükülme
// ---------------------------------------------------------------------------
const S3_FS = 8000, S3_FC = 1000;
function biquadFromWc(wc) {
  const k = Math.SQRT2 * wc, k2 = wc * wc, Dn = 1 + k + k2;
  return { b: [k2 / Dn, 2 * k2 / Dn, k2 / Dn], a: [1, 2 * (k2 - 1) / Dn, (1 - k + k2) / Dn] };
}
const S3_PRE = biquadFromWc(Math.tan(Math.PI * S3_FC / S3_FS));
const S3_NOPRE = biquadFromWc(Math.PI * S3_FC / S3_FS);
const S3_R_PRE = freqResponse(S3_PRE.b, S3_PRE.a, 400);
const S3_R_NOPRE = freqResponse(S3_NOPRE.b, S3_NOPRE.a, 400);
function fcOf(resp, fs) {
  for (let i = 0; i < resp.magDb.length; i++) if (resp.magDb[i] <= -3) return ((i / (resp.magDb.length - 1)) * 0.5 * fs);
  return fs / 2;
}
function scene3(E) {
  const { ctx, t, u } = E;
  T(E, 'Bilinear Dönüşüm ve Ön-Bükülme', 's = 2fs(1−z⁻¹)/(1+z⁻¹): frekans ekseni tanjantla bükülür; Ωc = 2fs·tan(πfc/fs) ile telafi edilir.');
  // Sol: frekans bükülmesi eğrisi (gerçek)
  const P = { x: 68, y: 184, w: 560, h: 384 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'FREKANS BÜKÜLMESİ · ω = 2·arctan(Ω/2fs)', COL.accent2);
  const gx = P.x + 56, gy = P.y + 62, gw = P.w - 96, gh = 228;
  gridBox(ctx, gx, gy, gw, gh, { nx: 4, ny: 4, xLabel: 'analog Ω (×2π·kHz)', xTicks: [{ p: 0, l: '0' }, { p: 0.5, l: '2' }, { p: 1, l: '4' }], yLabel: 'dijital ω (rad)', yTicks: [{ p: 1, l: 'π' }, { p: 0.5, l: 'π/2' }, { p: 0, l: '0' }] });
  // Ω/2π 0..4 kHz → ω=2 atan(π f / fs)
  curve(ctx, gx, gy, gw, gh, (uu) => { const fk = uu * 4; const w = 2 * Math.atan(Math.PI * fk / 8); return clamp(w / Math.PI, 0, 1.02); }, { color: COL.accent, lw: 2.8, vMin: 0, vMax: 1, glow: 8, samples: 200 });
  // doğrusal referans
  curve(ctx, gx, gy, gw, gh, (uu) => uu, { color: withAlpha(COL.gray, 0.7), lw: 1.5, vMin: 0, vMax: 1, dash: [5, 5], samples: 60 });
  const fNow = mod(t * 1.6, 4);
  const wNow = 2 * Math.atan(Math.PI * fNow / 8);
  const px = gx + gw * (fNow / 4), py = gy + gh * (1 - clamp(wNow / Math.PI, 0, 1));
  D.glowDot(ctx, px, py, 4.6, '#ffffff', 12, 0.95);
  D.text(ctx, `Ω=2π·${fNow.toFixed(1)} kHz → ω=${wNow.toFixed(2)} rad`, gx, P.y + P.h - 38, { size: 12, family: 'mono', weight: 600, color: COL.amber });
  D.text(ctx, 'doğrusal değil: yüksek frekanslar sıkışır (warping)', gx, P.y + P.h - 16, { size: 12, color: 'rgba(214,228,246,0.64)' });

  // Sağ: ön-bükülmeli vs ön-bükülmesiz 2. derece Butterworth
  const Q = { x: 656, y: 184, w: 876, h: 384 };
  panelTitle(ctx, Q.x, Q.y, Q.w, Q.h, 'ÖN-BÜKÜLME ETKİSİ · fs = 8 kHz, fc = 1 kHz, N = 2', COL.amber);
  const fx = Q.x + 58, fy = Q.y + 60, fw = Q.w - 96, fh = 224;
  gridBox(ctx, fx, fy, fw, fh, { nx: 8, ny: 4, xLabel: 'frekans (Hz)', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: '1k' }, { p: 0.5, l: '2k' }, { p: 0.75, l: '3k' }, { p: 1, l: '4k' }], yLabel: 'dB', yTicks: [{ p: 1, l: '0' }, { p: 0.5, l: '−45' }, { p: 0.03, l: '−95' }] });
  const plotResp = (resp) => (uu) => clamp((resp.magDb[Math.round(uu * (resp.magDb.length - 1))] + 95) / 95, 0, 1);
  curve(ctx, fx, fy, fw, fh, plotResp(S3_R_NOPRE), { color: COL.red, lw: 2.1, vMin: 0, vMax: 1, dash: [7, 5], samples: 260 });
  curve(ctx, fx, fy, fw, fh, plotResp(S3_R_PRE), { color: COL.accent, lw: 2.8, vMin: 0, vMax: 1, glow: 8, samples: 300 });
  D.line(ctx, fx + fw * 0.25, fy, fx + fw * 0.25, fy + fh, { color: 'rgba(255,255,255,0.3)', lw: 1.2, dash: [4, 4] });
  D.text(ctx, 'hedef 1 kHz', fx + fw * 0.25 + 8, fy + 16, { size: 11, family: 'mono', weight: 600, color: '#fff' });
  const fcPre = fcOf(S3_R_PRE, 4000 * 2), fcNo = fcOf(S3_R_NOPRE, 4000 * 2);
  D.text(ctx, 'ön-bükülmeli: −3 dB tam 1000 Hz’de', fx + fw - 8, fy + 38, { size: 11.5, family: 'mono', weight: 600, color: COL.accent, align: 'right' });
  D.text(ctx, `ön-bükülmesiz: −3 dB ≈ ${fcNo.toFixed(0)} Hz (sapma!)`, fx + fw - 8, fy + 60, { size: 11.5, family: 'mono', weight: 600, color: COL.red, align: 'right' });
  // katsayı kutusu
  D.panel(ctx, Q.x + 28, Q.y + 292, Q.w - 56, 72, { fill: 'rgba(63,224,197,0.06)', stroke: withAlpha(COL.accent, 0.22), r: 11 });
  D.text(ctx, `b = [${S3_PRE.b.map((v) => v.toFixed(5)).join(', ')}]`, Q.x + 44, Q.y + 322, { size: 12.8, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, `a = [1, ${S3_PRE.a[1].toFixed(5)}, ${S3_PRE.a[2].toFixed(5)}]   (ön-bükülmeli)`, Q.x + 44, Q.y + 348, { size: 12.8, family: 'mono', color: 'rgba(222,235,250,0.85)' });

  // Alt: dönüşüm hattı
  const steps = [
    { title: 'ANALOG PROTOTİP', sub: 'Butterworth N=2, Ωc', note: 'H_a(s)', color: COL.accent2 },
    { title: 'ÖN-BÜKÜLME', sub: 'Ωc = 2fs·tan(πfc/fs)', note: `${(2 * S3_FS * Math.tan(Math.PI * S3_FC / S3_FS) / 1000).toFixed(1)} krad/s`, color: COL.amber },
    { title: 'BİLİNEAR', sub: 's = 2fs(1−z⁻¹)/(1+z⁻¹)', note: 'sol yarı → birim disk', color: COL.violet },
    { title: 'BIQUAD', sub: 'b₀,b₁,b₂ / a₁,a₂', note: 'gerçek zamanlı IIR', color: COL.accent },
  ];
  blockFlow(ctx, 68, 592, 1464, 104, steps, t, { gap: 36, speed: 0.3 });
  D.text(ctx, `Ön-bükülmeli fc = ${fcPre.toFixed(1)} Hz · ön-bükülmesiz fc = ${fcNo.toFixed(1)} Hz · a_k, b_k tek adımda hesaplanır.`, 68, 752, { size: 13.5, family: 'mono', color: 'rgba(214,229,248,0.72)' });
  void u;
}

// ---------------------------------------------------------------------------
// S4 — Biquad ve Kararlılık
// ---------------------------------------------------------------------------
function makeBiquadPole(r, theta) {
  const a1 = -2 * r * Math.cos(theta), a2 = r * r;
  return { b: [(1 - r) * 0.5, 0, 0], a: [1, a1, a2] };
}
function scene4(E) {
  const { ctx, t, u } = E;
  T(E, 'Biquad ve Kararlılık', 'Kutuplar birim çemberin içinde kalmalı: |a₂| < 1 ve |a₁| < 1 + a₂. Yarıçap rezonansı, açı frekansı belirler.');
  // Canlı parametreler: r yavaşça 0.55→0.94, theta 0.55→1.0 arasında gidip gelir
  const osc = 0.5 + 0.5 * Math.sin(t * 0.33);
  const r = 0.55 + 0.39 * osc;
  const theta = 0.62 + 0.36 * Math.sin(t * 0.21 + 0.8);
  const bq = makeBiquadPole(r, theta);
  const resp = freqResponse(bq.b, bq.a, 240);
  // Sol: z-düzlemi
  const P = { x: 68, y: 184, w: 520, h: 380 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'z-DÜZLEMİ · EŞLENİK KUTUP ÇİFTİ', COL.accent);
  const cx = P.x + 260, cy = P.y + 196, R = 122;
  zplane(ctx, cx, cy, R, [{ re: r * Math.cos(theta), im: r * Math.sin(theta) }, { re: r * Math.cos(theta), im: -r * Math.sin(theta) }], [], { t, sweep: true, accent: COL.accent, accent2: COL.accent2 });
  // yarıçap ve açı yayı
  D.line(ctx, cx, cy, cx + r * R * Math.cos(-theta), cy + r * R * Math.sin(-theta), { color: withAlpha(COL.amber, 0.7), lw: 1.5, dash: [4, 4] });
  ctx.save(); ctx.strokeStyle = withAlpha(COL.accent2, 0.7); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(cx, cy, 34, -theta, 0); ctx.stroke(); ctx.restore();
  D.text(ctx, 'θ', cx + 40 * Math.cos(-theta / 2), cy + 40 * Math.sin(-theta / 2) + 4, { size: 12, family: 'mono', weight: 600, color: COL.accent2 });
  D.text(ctx, 'r', cx + r * R * 0.55, cy + 18, { size: 12, family: 'mono', weight: 600, color: COL.amber });
  D.text(ctx, 'birim çemberin DIŞI = KARARSIZ', cx, P.y + P.h - 22, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(COL.red, 0.85), align: 'center' });
  // sağ üst: frekans yanıtı
  const Q = { x: 616, y: 184, w: 916, h: 380 };
  panelTitle(ctx, Q.x, Q.y, Q.w, Q.h, 'FREKANS YANITI · GERÇEK H(e^{jω}) (24 NOKTA/NESİL)', COL.accent2);
  const gx = Q.x + 58, gy = Q.y + 58, gw = Q.w - 98, gh = 226;
  gridBox(ctx, gx, gy, gw, gh, { nx: 8, ny: 4, xLabel: 'ω (rad/örnek)', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: 'π/4' }, { p: 0.5, l: 'π/2' }, { p: 0.75, l: '3π/4' }, { p: 1, l: 'π' }], yLabel: '|H| dB', yTicks: [{ p: 1, l: '+30' }, { p: 0.5, l: '−15' }, { p: 0.05, l: '−60' }] });
  curve(ctx, gx, gy, gw, gh, (uu) => clamp((resp.magDb[Math.round(uu * (resp.magDb.length - 1))] + 60) / 90, 0, 1), { color: COL.accent, lw: 2.8, vMin: 0, vMax: 1, glow: 10, samples: 240 });
  // tepe işaretçisi: gerçek maksimum
  let mi = 1; for (let i = 2; i < resp.mag.length - 1; i++) if (resp.mag[i] > resp.mag[mi]) mi = i;
  const pxm = gx + gw * (mi / (resp.mag.length - 1)), pym = gy + gh * (1 - clamp((resp.magDb[mi] + 60) / 90, 0, 1));
  D.circle(ctx, pxm, pym, 5.5, { fill: COL.amber });
  D.text(ctx, `tepe ω≈${((mi / (resp.mag.length - 1)) * Math.PI).toFixed(2)} rad · ${(20 * Math.log10(resp.mag[mi])).toFixed(1)} dB`, pxm + 10, pym - 8, { size: 11.5, family: 'mono', weight: 600, color: COL.amber });
  D.text(ctx, `a₁ = −2r·cosθ = ${bq.a[1].toFixed(4)}   a₂ = r² = ${bq.a[2].toFixed(4)}`, gx, Q.y + Q.h - 18, { size: 12.5, family: 'mono', weight: 600, color: '#f4f8fe' });

  // Alt sol: kararlılık üçgeni (a1,a2)
  const A = { x: 68, y: 584, w: 720, h: 200 };
  panelTitle(ctx, A.x, A.y, A.w, A.h, 'KARARLILIK ÜÇGENİ · (a₁, a₂) DÜZLEMİ', COL.amber);
  const mx = A.x + 60, my = A.y + 44, mw = 250, mh = 120;
  D.panel(ctx, mx, my, mw, mh, { fill: 'rgba(5,10,19,0.72)', stroke: 'rgba(255,255,255,0.08)', r: 10 });
  // üçgen: a2 ∈ (-1,1), |a1| < 1+a2 → köşeler (-2,-1),(2,-1),(0,1)
  const tx = (a1) => mx + mw * ((a1 + 2.2) / 4.4), ty2 = (a2) => my + mh * (1 - (a2 + 1.15) / 2.3);
  ctx.save(); ctx.beginPath(); ctx.moveTo(tx(-2), ty2(-1)); ctx.lineTo(tx(2), ty2(-1)); ctx.lineTo(tx(0), ty2(1)); ctx.closePath(); ctx.fillStyle = withAlpha(COL.green, 0.16); ctx.fill(); ctx.strokeStyle = withAlpha(COL.green, 0.7); ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
  D.line(ctx, mx + mw * (2.2 / 4.4), my, mx + mw * (2.2 / 4.4), my + mh, { color: 'rgba(255,255,255,0.15)', lw: 1, dash: [3, 4] });
  D.line(ctx, mx, ty2(0), mx + mw, ty2(0), { color: 'rgba(255,255,255,0.15)', lw: 1, dash: [3, 4] });
  D.circle(ctx, tx(bq.a[1]), ty2(bq.a[2]), 5.5, { fill: '#ffffff', stroke: COL.amber, lw: 2 });
  D.text(ctx, 'a₁', mx + mw - 6, my + mh + 16, { size: 11, family: 'mono', color: 'rgba(206,224,246,0.6)', align: 'right' });
  D.text(ctx, 'a₂', mx - 8, my + 12, { size: 11, family: 'mono', color: 'rgba(206,224,246,0.6)', align: 'right' });
  D.text(ctx, 'kararlı bölge', mx + mw - 8, my + 18, { size: 10.5, family: 'mono', weight: 600, color: COL.green, align: 'right' });
  // koşullar
  D.text(ctx, '|a₂| < 1', A.x + 344, A.y + 82, { size: 18, family: 'mono', weight: 600, color: COL.accent });
  D.text(ctx, '|a₁| < 1 + a₂', A.x + 344, A.y + 112, { size: 18, family: 'mono', weight: 600, color: COL.accent });
  D.text(ctx, '1 + a₁ + a₂ > 0', A.x + 344, A.y + 142, { size: 13, family: 'mono', color: 'rgba(214,228,246,0.72)' });
  D.text(ctx, '1 − a₁ + a₂ > 0', A.x + 344, A.y + 164, { size: 13, family: 'mono', color: 'rgba(214,228,246,0.72)' });
  D.text(ctx, 'Kutuplar reel/karmaşık olabilir; koşullar her iki durumu kapsar.', A.x + 344, A.y + 186, { size: 10.8, color: 'rgba(206,224,246,0.55)' });

  // Alt sağ: canlı impuls yanıtı (gerçek biquadFilter)
  const B = { x: 816, y: 584, w: 716, h: 200 };
  panelTitle(ctx, B.x, B.y, B.w, B.h, 'İMPULS YANITI h[n] · CANLI KUTUP HAREKETİ', COL.accent);
  const imp = new Array(50).fill(0); imp[0] = 1;
  const h = biquadFilter(imp, bq.b, bq.a);
  const hmax = Math.max(1e-6, ...h.map((v) => Math.abs(v)));
  const gx2 = B.x + 36, gy2 = B.y + 48, gw2 = B.w - 72, gh2 = 118;
  gridBox(ctx, gx2, gy2, gw2, gh2, { nx: 8, ny: 2, zero: 0.5, xLabel: 'n' });
  curve(ctx, gx2, gy2, gw2, gh2, (uu) => h[Math.round(uu * 49)] / hmax, { color: COL.amber, lw: 2.2, vMin: -1.1, vMax: 1.1, samples: 200, glow: 6 });
  D.text(ctx, `r = ${r.toFixed(3)} · θ = ${theta.toFixed(3)} rad → tepe ${((theta / TAU) * 8000).toFixed(0)} Hz @ 8 kHz`, gx2, B.y + B.h - 14, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(212,228,246,0.7)' });
  void u;
}

export function renderCh06(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
