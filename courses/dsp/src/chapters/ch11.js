// Bölüm 11 — Haberleşme DSP'sine Köprü (4 sahne)
import * as D from '../engine/draw.js';
import { TAU, clamp, lerp, mod, withAlpha } from '../engine/draw.js';
import { fft, firLowpass, firFilter, randnGen, mulberry32, windowValues } from '../engine/dsp.js';
import { COL, panelTitle, gridBox, curve, stemPlot, blockFlow, photo, smooth01 } from '../engine/scene.js';

const T = (E, title, lead) => { E.backdrop(); E.header(title, lead); };
const db = (m) => 20 * Math.log10(Math.max(m, 1e-9));

function complexSpec(re, im, { window = 'hann' } = {}) {
  const N = re.length; const w = windowValues(window, N);
  const r = Float64Array.from({ length: N }, (_, i) => re[i] * w[i]);
  const ii = Float64Array.from({ length: N }, (_, i) => im[i] * w[i]);
  fft(r, ii);
  const half = N >> 1; const mag = new Float64Array(N);
  let wsum = 0; for (let i = 0; i < N; i++) wsum += w[i];
  for (let k = 0; k < N; k++) mag[k] = Math.hypot(r[k], ii[k]) / (wsum || 1);
  return [Array.from(mag.slice(half)), Array.from(mag.slice(0, half))]; // f<0, f>=0
}

// ---------------------------------------------------------------------------
// S1 — Karma Sinyal ve IQ
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, t, u } = E;
  T(E, 'Karma Sinyal ve IQ', 'x(t) = Re{z(t)·e^{jωt}}, z = I + jQ: genlik √(I²+Q²), faz atan2(Q,I). Pozitif/negatif frekanslar bağımsız.');
  // Sol: dönen fazör / I-Q düzlemi
  const P = { x: 68, y: 184, w: 600, h: 420 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'I/Q DÜZLEMİ · z(t) = A·e^{j(ωt+φ)}', COL.accent);
  const cx = P.x + 300, cy = P.y + 210, R = 132;
  gridBox(ctx, cx - R - 40, cy - R - 10, (R + 40) * 2, (R + 10) * 2, { nx: 6, ny: 6, xLabel: 'I (gerçek)', yLabel: 'Q (sanal)', xTicks: [], yTicks: [] });
  D.circle(ctx, cx, cy, R, { stroke: withAlpha(COL.accent2, 0.5), lw: 1.6, dash: [5, 5] });
  D.text(ctx, 'genlik A', cx + R * 0.72, cy - R * 0.72 + 20, { size: 11.5, family: 'mono', weight: 600, color: COL.accent2 });
  // canlı fazör
  const ang = -t * 0.7 + 0.4;
  const px = cx + Math.cos(ang) * R, py = cy + Math.sin(ang) * R;
  D.line(ctx, cx, cy, px, py, { color: COL.amber, lw: 3 });
  D.line(ctx, px, cy, px, py, { color: withAlpha(COL.accent2, 0.7), lw: 1.8, dash: [4, 3] });
  D.line(ctx, cx, cy, cx + (px - cx), cy, { color: withAlpha(COL.accent, 0.8), lw: 2 });
  D.glowDot(ctx, px, py, 6, COL.amber, 16, 1);
  D.circle(ctx, cx, cy, 3.4, { fill: '#fff' });
  // açı yayı
  ctx.save(); ctx.strokeStyle = withAlpha(COL.amber, 0.6); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(cx, cy, 42, 0, ang); ctx.stroke(); ctx.restore();
  D.text(ctx, 'φ', cx + 50 * Math.cos(ang / 2), cy + 50 * Math.sin(ang / 2) + 4, { size: 13, family: 'mono', weight: 600, color: COL.amber });
  const I = Math.cos(ang), Q = Math.sin(ang);
  D.text(ctx, `I = A·cosφ = ${I.toFixed(3)}`, px + (I >= 0 ? -10 : 10), py + 28, { size: 11.5, family: 'mono', weight: 600, color: COL.accent, align: I >= 0 ? 'left' : 'right' });
  D.text(ctx, `Q = A·sinφ = ${Q.toFixed(3)}`, px + (I >= 0 ? 16 : -16), py + 46, { size: 11.5, family: 'mono', weight: 600, color: COL.accent2, align: I >= 0 ? 'left' : 'right' });
  D.text(ctx, 'I ve Q iki bağımsız bilgi kanalıdır.', cx, P.y + P.h - 18, { size: 12.2, color: 'rgba(214,228,246,0.7)', align: 'center' });

  // Sağ üst: I ve Q zaman izleri (gerçek cos/sin)
  const P2 = { x: 692, y: 184, w: 840, h: 236 };
  panelTitle(ctx, P2.x, P2.y, P2.w, P2.h, 'ZAMAN ALANI · I(t) = A·cos(ωt+φ), Q(t) = A·sin(ωt+φ) (90° faz farkı)', COL.accent2);
  const gx = P2.x + 50, gy = P2.y + 54, gw = P2.w - 86, gh = 122;
  gridBox(ctx, gx, gy, gw, gh, { nx: 8, ny: 4, zero: 0.5, xLabel: 't', yTicks: [{ p: 0.5, l: '0' }] });
  const Iph = 0.4;
  curve(ctx, gx, gy, gw, gh, (uu) => Math.cos(TAU * 1.6 * uu - t * 2.1 + Iph), { color: COL.accent, lw: 2.4, vMin: -1.15, vMax: 1.15, glow: 6, samples: 220 });
  curve(ctx, gx, gy, gw, gh, (uu) => Math.sin(TAU * 1.6 * uu - t * 2.1 + Iph), { color: COL.accent2, lw: 2.4, vMin: -1.15, vMax: 1.15, glow: 6, samples: 220 });
  D.text(ctx, 'I(t)', gx + 10, gy + 20, { size: 12, family: 'mono', weight: 600, color: COL.accent });
  D.text(ctx, 'Q(t)', gx + 10, gy + 42, { size: 12, family: 'mono', weight: 600, color: COL.accent2 });
  D.text(ctx, 'A = √(I² + Q²)', gx + gw, gy + 20, { size: 12.5, family: 'mono', weight: 600, color: COL.amber, align: 'right' });
  D.text(ctx, 'φ = atan2(Q, I)', gx + gw, gy + 42, { size: 12.5, family: 'mono', weight: 600, color: COL.amber, align: 'right' });

  // Sağ alt: tek taraflı vs iki taraflı spektrum
  const S = { x: 692, y: 440, w: 400, h: 164 };
  panelTitle(ctx, S.x, S.y, S.w, S.h, 'GERÇEK SİNYAL · SPEKTRUM SİMETRİK', COL.red);
  const bx = S.x + 30, by = S.y + 80, bw = S.w - 60;
  D.line(ctx, bx, by, bx + bw, by, { color: 'rgba(255,255,255,0.25)', lw: 1.2 });
  [[-0.28, COL.amber], [0.28, COL.amber]].forEach(([p, c], i) => {
    const x = bx + bw * (0.5 + p);
    ctx.beginPath(); ctx.moveTo(x - 18, by); ctx.lineTo(x, by - 38); ctx.lineTo(x + 18, by); ctx.closePath(); ctx.fillStyle = withAlpha(c, 0.3); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 1.8; ctx.stroke();
    D.text(ctx, i === 0 ? '−f₀' : '+f₀', x, by + 16, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.68)', align: 'center' });
  });
  D.text(ctx, 'X(−f) = X*(f) → biri diğerinin kopyası', bx + bw / 2, S.y + S.h - 16, { size: 11.2, family: 'mono', color: 'rgba(214,228,246,0.66)', align: 'center' });

  const K = { x: 1132, y: 440, w: 400, h: 164 };
  panelTitle(ctx, K.x, K.y, K.w, K.h, 'KARMA SİNYAL · BAĞIMSIZ İKİ YAN', COL.accent);
  const cx2 = K.x + 30, cy2 = K.y + 80, cw = K.w - 60;
  D.line(ctx, cx2, cy2, cx2 + cw, cy2, { color: 'rgba(255,255,255,0.25)', lw: 1.2 });
  [[-0.28, COL.accent2, 'X(f)'], [0.28, COL.accent, 'Y(f)']].forEach(([p, c, lab]) => {
    const x = cx2 + cw * (0.5 + p);
    ctx.beginPath(); ctx.moveTo(x - 18, cy2); ctx.lineTo(x, cy2 - 38); ctx.lineTo(x + 18, cy2); ctx.closePath(); ctx.fillStyle = withAlpha(c, 0.28); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 1.8; ctx.stroke();
    D.text(ctx, lab, x, cy2 + 16, { size: 11, family: 'mono', color: c, align: 'center' });
  });
  D.text(ctx, 'pozitif ve negatif frekanslar bağımsız bilgi', cx2 + cw / 2, K.y + K.h - 16, { size: 11.2, family: 'mono', color: 'rgba(214,228,246,0.66)', align: 'center' });

  // Alt şerit: Euler
  const B = { x: 68, y: 612, w: 1464, h: 84 };
  D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(6,12,23,0.72)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  D.text(ctx, 'x(t) = A·cos(ω_c t + φ) = Re{ (I + jQ)·e^{jω_c t} }   ·   e^{jθ} = cosθ + j·sinθ', B.x + 30, B.y + 48, { size: 17, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, 'Karma çarpım tek kopya üretir; gerçek sinyalle çarpım iki kopya üretir.', B.x + B.w - 30, B.y + 48, { size: 12, color: 'rgba(214,228,246,0.68)', align: 'right' });
  void u;
}

// ---------------------------------------------------------------------------
// S2 — Dijital Aşağı Çevirme (DDC)
// ---------------------------------------------------------------------------
const S2_FS = 16000, S2_N = 256;
const S2_X = Array.from({ length: S2_N }, (_, n) => 0.8 * Math.cos(TAU * 1000 * n / S2_FS + 0.2) + 0.5 * Math.cos(TAU * 1250 * n / S2_FS + 1.1));
const S2_MIX_R = S2_X.map((v, n) => v * Math.cos(TAU * 1000 * n / S2_FS));
const S2_MIX_I = S2_X.map((v, n) => -v * Math.sin(TAU * 1000 * n / S2_FS));
const S2_H = firLowpass(49, 500 / S2_FS, 'hamming');
const S2_FR = firFilter(S2_MIX_R, S2_H), S2_FI = firFilter(S2_MIX_I, S2_H);
const S2_SPEC_IN = complexSpec(S2_X, new Array(S2_N).fill(0));
const S2_SPEC_MIX = complexSpec(S2_MIX_R, S2_MIX_I);
const S2_SPEC_OUT = complexSpec(S2_FR, S2_FI);
function scene2(E) {
  const { ctx, t, u } = E;
  T(E, 'Dijital Aşağı Çevirme (DDC)', 'Karma çarpan e^{−jω_c n} ile spektrumu kaydır: istenen kanal 0 Hz’e iner, ayna 2ω_c’ye gider ve LPF’de ölür.');
  // Üst: zincir
  const blocks = [
    { title: 'RF x[n]', sub: 'gerçek, fs = 16k', note: '1,00k + 1,25k', color: COL.accent2 },
    { title: 'NCO', sub: 'e^{−j2πf_c n}', note: 'f_c = 1 kHz', color: COL.violet },
    { title: 'KARMA ÇARPMA', sub: 'I + jQ', note: 'spektrum kayar', color: COL.amber },
    { title: 'LPF', sub: 'kesim 500 Hz', note: 'ayna & gürültü', color: COL.accent },
    { title: '↓ M', sub: 'hız düşür', note: 'taban bant', color: COL.accent2 },
  ];
  blockFlow(ctx, 68, 178, 1464, 102, blocks, t, { gap: 24, speed: 0.32 });

  // Sol: gerçek giriş spektrumu
  const P = { x: 68, y: 302, w: 468, h: 326 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, '1 · GİRİŞ (GERÇEK): ±1,00k ve ±1,25k', COL.accent2);
  drawTwoSided(ctx, P.x + 30, P.y + 62, P.w - 60, 190, S2_SPEC_IN, S2_FS, { color: COL.accent2 });
  D.text(ctx, 'Simetrik: her ton iki yanda kopya.', P.x + 30, P.y + P.h - 18, { size: 11.5, family: 'mono', color: 'rgba(214,228,246,0.64)' });

  // Orta: karma çarpma sonrası
  const Q = { x: 566, y: 302, w: 468, h: 326 };
  panelTitle(ctx, Q.x, Q.y, Q.w, Q.h, '2 · KARMA ÇARPMA: taban bant 0 & +250 Hz', COL.amber);
  drawTwoSided(ctx, Q.x + 30, Q.y + 62, Q.w - 60, 190, S2_SPEC_MIX, S2_FS, { color: COL.amber, marks: [{ f: 0, l: 'DC 1k' }, { f: 250, l: '+250' }, { f: -2000, l: '−2k' }, { f: -2250, l: '−2,25k' }] });
  D.text(ctx, 'İstenen kopya 0 etrafında; ayna −2 kHz’e kaçtı.', Q.x + 30, Q.y + Q.h - 18, { size: 11.5, family: 'mono', color: 'rgba(214,228,246,0.64)' });

  // Sağ: LPF sonrası
  const R = { x: 1064, y: 302, w: 468, h: 326 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, '3 · LPF + ↓M: yalnız 0 & +250 Hz', COL.accent);
  drawTwoSided(ctx, R.x + 30, R.y + 62, R.w - 60, 190, S2_SPEC_OUT, S2_FS, { color: COL.accent, marks: [{ f: 0, l: 'DC' }, { f: 250, l: '+250' }] });
  D.text(ctx, 'Karma çıktı: tek tonluk bilgi (I=cos, Q=sin).', R.x + 30, R.y + R.h - 18, { size: 11.5, family: 'mono', color: 'rgba(214,228,246,0.64)' });

  // Alt: neden karma? karşılaştırma
  const B = { x: 68, y: 646, w: 1464, h: 118 };
  D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(6,12,23,0.72)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  [['GERÇEK cos ile çarpma', '±f_c kopyaları çakışır → ayna sinyalle üst üste biner, filtrelenemez.', COL.red], ['KARMA e^{−jω_c n} ile çarpma', 'Kopyalar ayrı yönlere gider; LPF aynayı temizler. Tek kopya taban bantta kalır.', COL.accent]].forEach(([tt, sub, c], i) => {
    const x = B.x + 30 + i * 728;
    D.roundRect(ctx, x, B.y + 24, 4, 18, 2); ctx.fillStyle = c; ctx.fill();
    D.text(ctx, tt, x + 14, B.y + 39, { size: 12.5, family: 'mono', weight: 700, color: c, ls: 0.4 });
    D.text(ctx, sub, x + 14, B.y + 72, { size: 12.3, color: 'rgba(218,232,249,0.8)', maxWidth: 660 });
  });
  D.text(ctx, 'DDC = NCO + karma karıştırıcı + alçak geçiren filtre + desimasyon', 68, 782, { size: 13, family: 'mono', color: 'rgba(210,226,248,0.66)' });
  void u; void smooth01;
}
function drawTwoSided(ctx, x, y, w, h, [neg, pos], fs, o = {}) {
  const { color = COL.accent, marks = [] } = o;
  gridBox(ctx, x, y, w, h, { nx: 8, ny: 4, xLabel: 'frekans (Hz)', xTicks: [{ p: 0, l: `−${fs / 2 / 1000}k` }, { p: 0.25, l: '−4k' }, { p: 0.5, l: '0' }, { p: 0.75, l: '+4k' }, { p: 1, l: `+${fs / 2 / 1000}k` }], yLabel: 'dB', yTicks: [{ p: 1, l: '0' }, { p: 0.5, l: '−45' }] });
  const all = [...neg, ...pos]; const mx = Math.max(...all);
  const mapDb = (m) => clamp((db(m / mx) + 80) / 82, 0, 1);
  const n = neg.length;
  curve(ctx, x, y, w / 2, h, (uu) => mapDb(neg[Math.round(uu * (n - 1))]), { color, lw: 2.2, vMin: 0, vMax: 1, samples: 200 });
  curve(ctx, x + w / 2, y, w / 2, h, (uu) => mapDb(pos[Math.round(uu * (n - 1))]), { color, lw: 2.2, vMin: 0, vMax: 1, samples: 200 });
  D.line(ctx, x + w / 2, y, x + w / 2, y + h, { color: 'rgba(255,255,255,0.25)', lw: 1.2, dash: [4, 4] });
  marks.forEach((m) => {
    const px = x + w * ((m.f + fs / 2) / fs);
    D.line(ctx, px, y, px, y + h, { color: withAlpha(COL.amber, 0.55), lw: 1.2, dash: [3, 4] });
    D.text(ctx, m.l, px + 4, y + 16, { size: 10.3, family: 'mono', weight: 600, color: COL.amber });
  });
}

// ---------------------------------------------------------------------------
// S3 — Eşleşen Filtre ve Darbe Şekillendirme
// ---------------------------------------------------------------------------
const S3_S = [0, 0.15, 0.45, 0.8, 1, 0.8, 0.45, 0.15, 0]; // darbe 9 örnek
const S3_H = [...S3_S].reverse(); // eşleşen = ters zamanlı
const S3_RX = (() => { const rnd = randnGen(616); return [0, 0, 0, ...S3_S, 0, 0, 0, 0, 0, 0].map((v) => v + 0.22 * rnd()); })();
const S3_OUT = (() => { const y = new Array(S3_RX.length + S3_H.length - 1).fill(0); for (let n = 0; n < S3_RX.length; n++) for (let k = 0; k < S3_H.length; k++) y[n + k] += S3_RX[n] * S3_H[k]; return y; })();
const S3_PEAK = S3_S.reduce((a, b) => a + b * b, 0); // 2.38...
// göz diyagramı: RC (yükseltilmiş kosinüs) darbe, α=0.35, BPSK
const S3_EYE = (() => {
  const alpha = 0.35, rnd = mulberry32(9090), Nsym = 420, L = 8, span = 8;
  const sym = Array.from({ length: Nsym }, () => (rnd() > 0.5 ? 1 : -1));
  const p = (t) => { const s = Math.abs(t); if (s < 1e-9) return 1; if (Math.abs(s - 0.5 / alpha) < 1e-6) return (Math.PI / 4) * Math.sin(Math.PI / (2 * alpha)); if (Math.abs(Math.abs(2 * alpha * s) - 1) > 1e-6) return Math.sin(Math.PI * s) / (Math.PI * s) * Math.cos(Math.PI * alpha * s) / (1 - Math.pow(2 * alpha * s, 2)); return 0; };
  // normalize: toplam örneklenmiş değer 1 olsun
  const wave = [];
  for (let n = 0; n < Nsym * L + span * L; n++) {
    let v = 0; const tt = n / L;
    for (let k = Math.floor(tt - span); k <= Math.floor(tt + span); k++) { if (k >= 0 && k < Nsym) v += sym[k] * p(tt - k); }
    wave.push(v);
  }
  // iki sembol periyodunu üst üste bindir: -T..T → 2T
  const traces = [];
  for (let sym0 = 20; sym0 < Nsym - 20; sym0 += 2) {
    const start = sym0 * L; if (start + 4 * L >= wave.length) break;
    traces.push(wave.slice(start, start + 4 * L));
  }
  return { traces, L };
})();
function scene3(E) {
  const { ctx, t, u } = E;
  T(E, 'Eşleşen Filtre ve Darbe Şekillendirme', 'AWGN’de en iyi SNR: h[n] = s[N−1−n]. Alıcıda eşleşen filtre + vericide RRC = ISI’sız göz diyagramı.');
  // Sol: eşleşen filtre çıkışı (gerçek hesap)
  const P = { x: 68, y: 184, w: 820, h: 360 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'EŞLEŞEN FİLTRE · s[n] = {0;0,15;0,45;0,8;1;0,8;0,45;0,15;0}, h = ters(s)', COL.accent);
  const gx = P.x + 40, gy = P.y + 58, gw = P.w - 80, gh = 170;
  gridBox(ctx, gx, gy, gw, gh, { nx: 8, ny: 4, zero: 0.82, xLabel: 'örnek n', yLabel: 'genlik', yTicks: [{ p: 0.9, l: '1' }, { p: 0.5, l: '0,5' }] });
  // gürültülü alınan (mini üstte değil): önce giriş sinyali ince
  stemPlot(ctx, gx, gy, gw, gh, S3_RX, { color: withAlpha(COL.accent2, 0.55), yMin: -0.3, yMax: 1.15, r: 2.4, lw: 1.2 });
  // eşleşen filtre çıkışı
  const yNorm = S3_OUT.map((v) => v / S3_PEAK);
  const maxY = Math.max(...yNorm, 1.2);
  const gx2 = P.x + 40, gy2 = P.y + 258, gh2 = 78;
  gridBox(ctx, gx2, gy2, gw, gh2, { nx: 8, ny: 1, zero: 0.92, xLabel: 'gecikme → eşleşen filtre çıkışı', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: String(Math.round(yNorm.length * 0.25)) }, { p: 0.5, l: String(Math.round(yNorm.length * 0.5)) }, { p: 0.75, l: String(Math.round(yNorm.length * 0.75)) }] });
  curve(ctx, gx2, gy2, gw, gh2, (uu) => clamp(yNorm[Math.round(uu * (yNorm.length - 1))] / maxY, -0.2, 1), { color: COL.amber, lw: 2.4, vMin: -0.15, vMax: 1.05, glow: 6, samples: 300 });
  // tepe noktası: otokorelasyon tepe indeksi = S3_RX.length? gürültüde tam örnekleme anı n = len(s)-1 + başlangıç
  const pkIdx = S3_OUT.reduce((bi, v, i) => (v > S3_OUT[bi] ? i : bi), 0);
  const pkx = gx2 + gw * (pkIdx / (yNorm.length - 1));
  D.line(ctx, pkx, gy2, pkx, gy2 + gh2, { color: withAlpha(COL.red, 0.7), lw: 1.4, dash: [4, 4] });
  D.text(ctx, `✓ örnekleme anı: tepe = ${(S3_OUT[pkIdx] / S3_PEAK).toFixed(2)} ≈ E_s = ${S3_PEAK.toFixed(2)}`, pkx + 8, gy2 + 16, { size: 11.2, family: 'mono', weight: 600, color: COL.red });
  D.text(ctx, `SNR örnekleme anında 2E_s/N₀ · otokorelasyon tepesi yalnız bir anda maksimum`, gx, P.y + P.h - 16, { size: 12, family: 'mono', color: 'rgba(210,226,248,0.68)' });

  // Sağ: göz diyagramı (gerçek RC dalgası)
  const R = { x: 912, y: 184, w: 620, h: 360 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, 'GÖZ DİYAGRAMI · YÜKSELTİLMİŞ KOSİNÜS α = 0,35, BPSK', COL.accent2);
  const ex = R.x + 46, ey = R.y + 62, ew = R.w - 84, eh = 220;
  gridBox(ctx, ex, ey, ew, eh, { nx: 4, ny: 4, zero: 0.5, xLabel: 'sembol periyodu → 2T', xTicks: [{ p: 0, l: '−T' }, { p: 0.25, l: '−T/2' }, { p: 0.5, l: '0' }, { p: 0.75, l: '+T/2' }, { p: 1, l: '+T' }] });
  S3_EYE.traces.forEach((tr, i) => {
    if (i % 2) return;
    curve(ctx, ex, ey, ew, eh, (uu) => clamp(tr[Math.round(uu * (tr.length - 1))], -1.35, 1.35), { color: withAlpha(i % 3 === 0 ? COL.accent : COL.accent2, 0.34), lw: 1.3, vMin: -1.35, vMax: 1.35, samples: 80 });
  });
  // örnekleme anları: 0, T, 2T? pencere -T..T (2T) koyu değil; 4T çizdik: 0, T, 2T, 3T
  [0.5].forEach((p) => {
    const sx = ex + ew * p;
    D.line(ctx, sx, ey, sx, ey + eh, { color: withAlpha(COL.amber, 0.8), lw: 1.6, dash: [5, 4] });
    D.circle(ctx, sx, ey + eh * 0.12, 5, { fill: COL.green });
    D.circle(ctx, sx, ey + eh * 0.88, 5, { fill: COL.green });
    D.text(ctx, 'en iyi örnekleme anı', sx + 8, ey + 18, { size: 11, family: 'mono', weight: 600, color: COL.amber });
  });
  D.text(ctx, `${S3_EYE.traces.length} sembol geçişi · göz açıklığı ISI ve gürültü payını gösterir`, ex, R.y + R.h - 18, { size: 11.5, family: 'mono', color: 'rgba(210,226,248,0.66)' });

  // Alt: RRC × RRC = RC ve formül
  const B = { x: 68, y: 568, w: 1464, h: 140 };
  panelTitle(ctx, B.x, B.y, B.w, B.h, 'NEDEN RRC? VERİCİ + ALICI = TOPLAM YÜKSELTİLMİŞ KOSİNÜS', COL.amber);
  const parts = [
    ['VERİCİ: RRC(α)', 'Darbe şekillendirir; bant genişliği (1+α)·Rs/2.', COL.accent2],
    ['KANAL', 'AWGN + gecikme + filtre bozulması.', COL.gray],
    ['ALICI: EŞLEŞEN RRC(α)', 'Ters zamanlı eşleşen filtre; SNR maksimum.', COL.amber],
    ['ÇIKTI: RC(α)', 'Nyquist ölçütü: T anlarında ISI = 0 → göz açık.', COL.accent],
  ];
  parts.forEach(([tt, sub, c], i) => {
    const x = B.x + 30 + i * 358;
    D.panel(ctx, x, B.y + 46, 316, 70, { fill: withAlpha(c, 0.05), stroke: withAlpha(c, 0.22), r: 11 });
    D.text(ctx, tt, x + 14, B.y + 72, { size: 12, family: 'mono', weight: 600, color: c });
    D.text(ctx, sub, x + 14, B.y + 98, { size: 11, color: 'rgba(218,232,249,0.76)', maxWidth: 292, lh: 1.35 });
    if (i < 3) D.arrow(ctx, x + 318, B.y + 80, x + 352, B.y + 80, { color: 'rgba(210,226,248,0.4)', lw: 1.8 });
  });
  void u;
}

// ---------------------------------------------------------------------------
// S4 — Sembol Zamanlama ve SDR Zinciri
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, t, u } = E;
  T(E, 'Sembol Zamanlama ve SDR Zinciri', 'Alıcı sembol anlarını bilmez: zamanlama döngüsü örnek saatini kaydırır; taşıyıcı döngüsü fazı düzeltir.');
  // Üst: SDR alıcı zinciri
  const blocks = [
    { title: 'ANTEN', sub: 'RF', note: 'LNA + BPF', color: COL.accent2 },
    { title: 'ADC', sub: 'geniş bant', note: 'doğrudan örnekleme', color: COL.amber },
    { title: 'DDC', sub: 'NCO + LPF + ↓M', note: 'taban bant', color: COL.violet },
    { title: 'DEMOD', sub: 'sembol eşleme', note: 'PLL / Costas', color: COL.accent },
    { title: 'ZAMANLAMA', sub: 'Gardner / erken-geç', note: 'sembol anı', color: COL.accent2 },
    { title: 'BİTLER', sub: 'FEC + çerçeve', note: 'çıkış', color: COL.green },
  ];
  blockFlow(ctx, 68, 178, 1464, 102, blocks, t, { gap: 18, speed: 0.33 });

  // Sol: zamanlama döngüsü: göz + kayan örnekleme anı
  const P = { x: 68, y: 300, w: 720, h: 360 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'SEMBOL ZAMANLAMA · ÖRNEKLEME ANI KAYAR, DÖNGÜ HİZALAR', COL.accent);
  const gx = P.x + 46, gy = P.y + 60, gw = P.w - 92, gh = 202;
  gridBox(ctx, gx, gy, gw, gh, { nx: 4, ny: 4, zero: 0.5, xLabel: 'sembol periyodu → 2T', xTicks: [{ p: 0, l: '−T' }, { p: 0.25, l: '−T/2' }, { p: 0.5, l: '0' }, { p: 0.75, l: '+T/2' }, { p: 1, l: '+T' }] });
  S3_EYE.traces.slice(0, 26).forEach((tr, i) => {
    curve(ctx, gx, gy, gw, gh, (uu) => clamp(tr[Math.round(uu * (tr.length - 1))], -1.35, 1.35), { color: withAlpha(i % 2 ? COL.accent2 : COL.accent, 0.3), lw: 1.2, vMin: -1.35, vMax: 1.35, samples: 72 });
  });
  // geri beslemeli zamanlama hatası: hata = sin(t*0.8) sönümlenerek 0'a yaklaşır gibi, animasyon periyodik
  const cyc = mod(t / 9, 1);
  const err = (1 - smooth01(cyc, 0.05, 0.55)) * Math.sin(cyc * 10 + 0.5) * 0.17 + 0.02 * Math.sin(t * 2.1);
  const sx = gx + gw * (0.5 + err);
  D.line(ctx, sx, gy, sx, gy + gh, { color: COL.amber, lw: 1.8, dash: [5, 4] });
  for (let k = -2; k <= 2; k++) {
    const px = sx + (gw / 4) * k;
    if (px > gx + 4 && px < gx + gw - 4) {
      D.circle(ctx, px, gy + gh * 0.12, 4.5, { fill: Math.abs(err) < 0.035 ? COL.green : COL.red });
      D.circle(ctx, px, gy + gh * 0.88, 4.5, { fill: Math.abs(err) < 0.035 ? COL.green : COL.red });
    }
  }
  D.text(ctx, err < 0.035 ? '✓ kilitli: örnekleme göz açıklığının ortasında' : '… zamanlama hatası: örnekler göz kenarına kaymış', gx + 10, gy + 22, { size: 11.5, family: 'mono', weight: 600, color: err < 0.035 ? COL.green : COL.red });
  D.text(ctx, `zamanlama hatası e_τ ≈ ${(err * 100).toFixed(1)}% T`, gx, P.y + P.h - 18, { size: 12, family: 'mono', weight: 600, color: COL.amber });
  D.text(ctx, 'Gardner: x[(k+½)T]·(x[kT] − x[(k+1)T]) → hata sinyali', gx + gw, P.y + P.h - 18, { size: 11.2, family: 'mono', color: 'rgba(206,224,246,0.56)', align: 'right' });

  // Sağ: fotoğraflar + döngüler
  photo(ctx, 'img/history/rtl-sdr.webp', 808, 300, 350, 172, { t, badge: 'RTL-SDR · 2012', caption: 'RTL-SDR düzeneği (Joeceads, CC BY-SA 4.0)', alignY: 0.5 });
  photo(ctx, 'img/history/funcube.webp', 1174, 300, 358, 172, { t, badge: 'FUNcube · 2011', caption: 'FUNcube Dongle Pro (J. Keyzer, CC BY-SA 2.0)', alignY: 0.5 });
  // sağ alt: 3 döngü kartı
  const cards = [
    ['TAŞIYICI (Costas)', 'Faz/frekans kaymasını I·Q çarpımıyla ölçer; NCO’yu düzeltir.', COL.accent2],
    ['ZAMANLAMA (Gardner)', 'Sembol geçişlerinde hata üretir; örnek saatini kaydırır.', COL.amber],
    ['ÇERÇEVE & FEC', 'Senkron kelimesi çerçeveyi bulur; Viterbi/LDPC bit hatalarını düzeltir.', COL.green],
  ];
  cards.forEach(([tt, sub, c], i) => {
    const x = 808 + i * 244;
    D.panel(ctx, x, 486, 232, 174, { fill: withAlpha(c, 0.06), stroke: withAlpha(c, 0.24), r: 14 });
    D.text(ctx, tt, x + 14, 514, { size: 11.5, family: 'mono', weight: 700, color: c });
    D.text(ctx, sub, x + 14, 544, { size: 11.8, color: 'rgba(218,232,249,0.78)', maxWidth: 206, lh: 1.5, maxLines: 4 });
    // döngü animasyonu
    const cx = x + 116, cy = 620, rr = 19;
    D.circle(ctx, cx, cy, rr, { stroke: withAlpha(c, 0.4), lw: 1.5 });
    const a = t * (1.2 + i * 0.4);
    D.circle(ctx, cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 3.6, { fill: c });
    D.text(ctx, 'döngü', cx, cy + 38, { size: 9.6, family: 'mono', color: 'rgba(206,224,246,0.45)', align: 'center' });
  });

  // Alt: SDR tanımı
  const B = { x: 68, y: 678, w: 1464, h: 86 };
  D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(6,12,23,0.72)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  D.text(ctx, 'YAZILIM TANIMLI RADYO: filtre, karıştırma, demodülasyon ve zamanlama yazılımda → aynı donanım, yeni yazılımla yeni standart.', B.x + 30, B.y + 38, { size: 14.5, family: 'display', weight: 500, color: '#f4f8fe' });
  D.text(ctx, 'RTL-SDR · FUNcube · USRP · HackRF · PlutoSDR — DSP öğrenmenin en erişilebilir laboratuvarı.', B.x + 30, B.y + 64, { size: 12, family: 'mono', color: 'rgba(206,224,246,0.64)' });
  void u;
}

export function renderCh11(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
