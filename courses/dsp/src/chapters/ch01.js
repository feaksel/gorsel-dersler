// Bölüm 01 — Örnekleme ve Nyquist (5 sahne)
import * as D from '../engine/draw.js';
import { TAU, clamp, lerp, mod, withAlpha } from '../engine/draw.js';
import { spectrum, windowValues, sinc, mulberry32 } from '../engine/dsp.js';
import { COL, panelTitle, gridBox, curve, stemPlot, spectrumPlot, blockFlow, photo, smooth01 } from '../engine/scene.js';

const T = (E, title, lead) => { E.backdrop(); E.header(title, lead); };

// ---------------------------------------------------------------------------
// S1 — Örnekleme Teoremi
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, t, u } = E;
  T(E, 'Örnekleme Teoremi', 'Bant sınırlı bir sinyal, fs > 2fm koşuluyla örneklerinden kusursuz geri kazanılır.');
  photo(ctx, 'img/history/nyquist.webp', 68, 188, 220, 214, { t, badge: 'H. NYQUIST · 1928', caption: 'Harry Nyquist anıt taşı (İsveç)', alignY: 0.45 });
  D.text(ctx, 'fs > 2 · fm', 68, 448, { size: 30, family: 'mono', weight: 700, color: COL.accent });
  D.text(ctx, 'Nyquist–Shannon örnekleme koşulu', 68, 474, { size: 12.5, family: 'mono', color: 'rgba(206,224,246,0.6)' });
  // Bilgi kartları
  const facts = [['fm', '1 kHz', 'en yüksek sinyal frekansı'], ['fs', '8 kHz', 'örnekleme hızı'], ['fs/2', '4 kHz', 'Nyquist sınırı'], ['fs / 2fm', '4×', 'güvenlik oranı']];
  facts.forEach(([k, v, s], i) => {
    const y = 504 + i * 50;
    D.panel(ctx, 68, y, 326, 42, { fill: 'rgba(8,15,28,0.7)', stroke: 'rgba(255,255,255,0.08)', r: 10 });
    D.text(ctx, k, 82, y + 27, { size: 14, family: 'mono', weight: 600, color: COL.accent });
    D.text(ctx, v, 150, y + 27, { size: 15, family: 'mono', weight: 600, color: '#f4f8fe' });
    D.text(ctx, s, 384, y + 27, { size: 10.5, family: 'mono', color: 'rgba(200,220,244,0.5)', align: 'right' });
    void i;
  });
  // Sağ üst: zaman alanı
  const P = { x: 424, y: 188, w: 1110, h: 336 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'ZAMAN ALANI · 1 kHz TON, fs = 8 kHz (PERİYOT BAŞINA 8 ÖRNEK)', COL.accent2);
  const gx = P.x + 34, gy = P.y + 54, gw = P.w - 68, gh = 214;
  gridBox(ctx, gx, gy, gw, gh, { nx: 8, ny: 4, zero: 0.5, xLabel: 'zaman (ms)', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: '0,5' }, { p: 0.5, l: '1,0' }, { p: 0.75, l: '1,5' }, { p: 1, l: '2,0 ms' }], yTicks: [{ p: 0.5, l: '0' }, { p: 0.92, l: '+1' }] });
  const Tmax = 0.002, f = 1000, fs = 8000;
  const xfn = (tt) => Math.sin(TAU * f * tt + 0.2);
  curve(ctx, gx, gy, gw, gh, (uu) => xfn(uu * Tmax), { color: COL.accent2, lw: 2.7, vMin: -1.12, vMax: 1.12, glow: 10, samples: 320 });
  const Ns = 16;
  for (let k = 0; k <= Ns; k++) {
    const tt = k / fs; if (tt > Tmax + 1e-9) break;
    const px = gx + gw * (tt / Tmax), py = gy + gh * (1 - (xfn(tt) + 1.12) / 2.24);
    const pulse = 0.5 + 0.5 * Math.sin(t * 2.4 - k * 0.5);
    D.line(ctx, px, gy + gh * 0.5, px, py, { color: withAlpha(COL.amber, 0.5), lw: 1.6 });
    D.circle(ctx, px, py, 5.2, { fill: '#08111f', stroke: COL.amber, lw: 2.2 });
    D.circle(ctx, px, py, 2.4 + pulse * 1.2, { fill: withAlpha(COL.amber, 0.75) });
  }
  // canlı nokta
  const ph = (t * 0.12) % 1;
  D.glowDot(ctx, gx + gw * ph, gy + gh * (1 - (xfn(ph * Tmax) + 1.12) / 2.24), 4.4, '#ffffff', 12, 0.9);
  // efsane
  D.line(ctx, P.x + 36, P.y + P.h - 20, P.x + 56, P.y + P.h - 20, { color: COL.accent2, lw: 2.6 });
  D.text(ctx, 'sürekli x(t)', P.x + 64, P.y + P.h - 16, { size: 11.5, family: 'mono', color: 'rgba(212,228,246,0.68)' });
  D.circle(ctx, P.x + 190, P.y + P.h - 20, 4.4, { fill: '#08111f', stroke: COL.amber, lw: 2 });
  D.text(ctx, 'örnekler x[n] = x(nTs)', P.x + 202, P.y + P.h - 16, { size: 11.5, family: 'mono', color: 'rgba(212,228,246,0.68)' });
  D.text(ctx, '8 örnek / periyot', P.x + P.w - 34, P.y + P.h - 16, { size: 11.5, family: 'mono', color: withAlpha(COL.amber, 0.85), align: 'right' });

  // Sağ alt: spektrum kopyaları (çakışmıyor)
  const Q = { x: 424, y: 544, w: 1110, h: 242 };
  panelTitle(ctx, Q.x, Q.y, Q.w, Q.h, 'SPEKTRUM KOPYALARI · fs = 8 kHz > 2fm = 2 kHz → ÇAKIŞMA YOK', COL.accent);
  const sx = Q.x + 60, sw = Q.w - 120, sBase = Q.y + 196, sTop = Q.y + 68;
  const fspan = 16000;
  const mapf = (ff) => sx + ((ff + fspan / 2) / fspan) * sw;
  D.line(ctx, sx, sBase, sx + sw, sBase, { color: 'rgba(255,255,255,0.28)', lw: 1.3 });
  for (let k = -1; k <= 1; k++) {
    const c = k * fs, a = mapf(c - f), b = mapf(c + f), pc = mapf(c);
    ctx.save();
    ctx.beginPath(); ctx.moveTo(a, sBase); ctx.lineTo(pc, sTop + (k === 0 ? 8 : 24)); ctx.lineTo(b, sBase); ctx.closePath();
    ctx.fillStyle = k === 0 ? withAlpha(COL.accent, 0.3) : withAlpha(COL.accent2, 0.22); ctx.fill();
    ctx.strokeStyle = k === 0 ? COL.accent : withAlpha(COL.accent2, 0.75); ctx.lineWidth = k === 0 ? 2.2 : 1.6; ctx.stroke();
    ctx.restore();
    D.text(ctx, k === 0 ? '0' : (k > 0 ? '+fs' : '−fs'), pc, sBase + 18, { size: 11.5, family: 'mono', color: 'rgba(206,224,246,0.62)', align: 'center' });
    D.text(ctx, k === 0 ? `asıl: ${f} Hz` : 'kopya', pc, sTop + (k === 0 ? 8 : 24) - 10, { size: 10.5, family: 'mono', color: withAlpha(k === 0 ? COL.accent : COL.accent2, 0.8), align: 'center' });
  }
  // Nyquist sınırı işareti
  D.line(ctx, mapf(fs / 2), sTop, mapf(fs / 2), sBase, { color: COL.amber, lw: 1.4, dash: [4, 4] });
  D.line(ctx, mapf(-fs / 2), sTop, mapf(-fs / 2), sBase, { color: COL.amber, lw: 1.4, dash: [4, 4] });
  D.text(ctx, 'fs/2', mapf(fs / 2), sTop - 8, { size: 11, family: 'mono', weight: 600, color: COL.amber, align: 'center' });
  D.text(ctx, '−fs/2', mapf(-fs / 2), sTop - 8, { size: 11, family: 'mono', weight: 600, color: COL.amber, align: 'center' });
  D.text(ctx, 'kopyalar ayrık: analog LPF taban bandı seçip geri kurabilir', Q.x + Q.w - 30, Q.y + 28, { size: 11.5, family: 'mono', color: withAlpha(COL.accent, 0.85), align: 'right' });
  // hareketli tarama
  const scan = mapf(-fspan / 2 + mod(t * 0.12, 1) * fspan);
  D.line(ctx, scan, sTop - 4, scan, sBase, { color: withAlpha('#ffffff', 0.22), lw: 1.2 });
  void u;
}

// ---------------------------------------------------------------------------
// S2 — Aliasing: Katlanan Hayalet
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, t, u } = E;
  T(E, 'Aliasing: Katlanan Hayalet', 'fs < 2fm olduğunda yüksek frekans düşük frekans kılığına girer; örneklerden ayırt edilemez.');
  const f = 1200, fs = 1000, fa = Math.abs(f - Math.round(f / fs) * fs); // 200 Hz
  // Sol büyük zaman paneli
  const P = { x: 68, y: 184, w: 916, h: 396 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'ZAMAN ALANI · 1,2 kHz TON, fs = 1 kHz → GÖRÜNEN 200 Hz', COL.accent2);
  const gx = P.x + 34, gy = P.y + 56, gw = P.w - 68, gh = 264;
  gridBox(ctx, gx, gy, gw, gh, { nx: 10, ny: 4, zero: 0.5, xLabel: 'zaman (ms)', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: '2,5' }, { p: 0.5, l: '5,0' }, { p: 0.75, l: '7,5' }, { p: 1, l: '10 ms' }], yTicks: [{ p: 0.5, l: '0' }, { p: 0.92, l: '+1' }] });
  const Tmax = 0.01;
  const sig = (tt) => Math.sin(TAU * f * tt);
  const alias = (tt) => Math.sin(TAU * fa * tt - Math.PI); // örneklerde -sin(2π·200·k/1000) = sin(2π·1200·k/1000) kontrol: sin(1.2*2πk)=sin(0.2*2πk) → fa=200, faz 0
  const aliasTrue = (tt) => Math.sin(TAU * fa * tt);
  curve(ctx, gx, gy, gw, gh, (uu) => sig(uu * Tmax), { color: COL.accent2, lw: 2.3, vMin: -1.12, vMax: 1.12, glow: 8, samples: 420 });
  curve(ctx, gx, gy, gw, gh, (uu) => aliasTrue(uu * Tmax), { color: COL.red, lw: 2.5, vMin: -1.12, vMax: 1.12, dash: [9, 6], glow: 8, samples: 220, alpha: 0.95 });
  for (let k = 0; k <= 10; k++) {
    const tt = k / fs, px = gx + gw * (tt / Tmax), py = gy + gh * (1 - (sig(tt) + 1.12) / 2.24);
    const hot = k === Math.floor(mod(t * 1.4, 11));
    D.line(ctx, px, gy + gh * 0.5, px, py, { color: withAlpha(COL.amber, 0.45), lw: 1.4 });
    D.circle(ctx, px, py, hot ? 6.2 : 4.8, { fill: hot ? COL.amber : '#08111f', stroke: COL.amber, lw: 2 });
  }
  // efsane
  let lx = P.x + 34;
  [['gerçek 1,2 kHz ton', COL.accent2, false], ['alias 200 Hz (aynı örnekler!)', COL.red, true], ['örnekler (1 kHz)', COL.amber, 'dot']].forEach(([lab, c, dash]) => {
    if (dash === 'dot') D.circle(ctx, lx + 8, P.y + P.h - 22, 4.4, { fill: '#08111f', stroke: c, lw: 2 });
    else D.line(ctx, lx, P.y + P.h - 22, lx + 18, P.y + P.h - 22, { color: c, lw: 2.5, dash: dash ? [6, 4] : null });
    lx += 26 + D.text(ctx, lab, lx + 24, P.y + P.h - 18, { size: 11.5, family: 'mono', color: 'rgba(212,228,246,0.7)' }) + 20;
  });
  const cur = gx + gw * mod(t * 0.16, 1);
  D.line(ctx, cur, gy, cur, gy + gh, { color: withAlpha('#ffffff', 0.25), lw: 1.2 });

  // Sağ: formül + örnek tablosu
  const R = { x: 1008, y: 184, w: 524, h: 396 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, 'KATLANMA FORMÜLÜ', COL.amber);
  D.text(ctx, 'f_alias = |f − k·fs|', R.x + 28, R.y + 84, { size: 25, family: 'mono', weight: 700, color: '#f4f8fe' });
  D.text(ctx, 'en yakın fs katı seçilir (k = 1)', R.x + 28, R.y + 110, { size: 12, family: 'mono', color: 'rgba(206,224,246,0.58)' });
  const rows = [
    ['f', '1200 Hz'], ['fs', '1000 Hz'], ['fs/2', '500 Hz'], ['f_alias', '|1200 − 1000| = 200 Hz'],
  ];
  rows.forEach(([k, v], i) => {
    const y = R.y + 146 + i * 44;
    D.panel(ctx, R.x + 24, y, R.w - 48, 36, { fill: 'rgba(255,255,255,0.035)', stroke: 'rgba(255,255,255,0.07)', r: 9 });
    D.text(ctx, k, R.x + 38, y + 24, { size: 13, family: 'mono', weight: 600, color: i === 3 ? COL.red : COL.amber });
    D.text(ctx, v, R.x + R.w - 38, y + 24, { size: 13.5, family: 'mono', weight: 600, color: i === 3 ? '#ffd7d1' : '#f2f7fd', align: 'right' });
  });
  // aynı örneklerin kanıtı: sin(2π·1200·k/1000) = sin(2π·200·k/1000)
  D.text(ctx, 'k = 0..4 için örnek değerleri', R.x + 28, R.y + 342, { size: 11, family: 'mono', color: 'rgba(206,224,246,0.55)' });
  const vals = [0, 1, 2, 3, 4].map((k) => sig(k / fs).toFixed(2));
  vals.forEach((v, i) => {
    D.tag(ctx, R.x + 34 + i * 94, R.y + 370, v.replace('-0.00', '0.00'), { color: COL.amber, bg: 'rgba(255,194,102,0.09)', border: withAlpha(COL.amber, 0.3), size: 12.5, upper: false });
  });

  // Alt: spektrum kopyaları çakışıyor
  const Q = { x: 68, y: 602, w: 1464, h: 170 };
  panelTitle(ctx, Q.x, Q.y, Q.w, Q.h, 'SPEKTRUM · KOPYALAR ÜST ÜSTE BİNİYOR (ÇAKIŞAN BÖLGE = GERİ DÖNÜLEMEZ KAYIP)', COL.red);
  const sx = Q.x + 40, sw = Q.w - 80, base = Q.y + 140, top = Q.y + 58;
  const span = 3200;
  const mf = (ff) => sx + ((ff + span / 2) / span) * sw;
  D.line(ctx, sx, base, sx + sw, base, { color: 'rgba(255,255,255,0.26)', lw: 1.2 });
  for (let k = -2; k <= 2; k++) {
    const c = k * fs, a = mf(c - f), b = mf(c + f), pc = mf(c);
    ctx.save(); ctx.beginPath(); ctx.moveTo(a, base); ctx.lineTo(pc, top + 6 + Math.abs(k) * 12); ctx.lineTo(b, base); ctx.closePath();
    ctx.fillStyle = withAlpha(k === 0 ? COL.accent2 : COL.violet, 0.24); ctx.fill();
    ctx.strokeStyle = withAlpha(k === 0 ? COL.accent2 : COL.violet, 0.85); ctx.lineWidth = 1.8; ctx.stroke(); ctx.restore();
  }
  // alias işaretçisi: 200 Hz'de kırmızı çubuk
  const ax = mf(fa);
  D.line(ctx, ax, top - 2, ax, base, { color: COL.red, lw: 2, dash: [4, 4] });
  D.circle(ctx, ax, top + 2, 4.5, { fill: COL.red });
  D.text(ctx, 'alias 200 Hz', ax + 8, top + 6, { size: 11.5, family: 'mono', weight: 600, color: COL.red });
  // çakışma bölgeleri
  for (let k = -2; k <= 1; k++) {
    const a = (k + 1) * fs - f, b = k * fs + f; // 800..1200 overlap
    if (a < b) {
      const p1 = mf(a), p2 = mf(b);
      D.line(ctx, p1, top - 6, p1, base, { color: withAlpha(COL.amber, 0.35), lw: 1 });
      D.line(ctx, p2, top - 6, p2, base, { color: withAlpha(COL.amber, 0.35), lw: 1 });
    }
  }
  D.text(ctx, '−fs', mf(-fs), base + 18, { size: 11, family: 'mono', color: 'rgba(206,224,246,0.6)', align: 'center' });
  D.text(ctx, '0', mf(0), base + 18, { size: 11, family: 'mono', color: 'rgba(206,224,246,0.6)', align: 'center' });
  D.text(ctx, 'fs', mf(fs), base + 18, { size: 11, family: 'mono', color: 'rgba(206,224,246,0.6)', align: 'center' });
  D.text(ctx, '4 kHz', mf(4000 > span / 2 - 100 ? span / 2 - 100 : 4000), base + 18, { size: 11, family: 'mono', color: 'rgba(206,224,246,0.6)', align: 'center' });
  const scan = mf(-span / 2 + mod(t * 0.14, 1) * span);
  D.line(ctx, scan, top - 8, scan, base, { color: withAlpha('#ffffff', 0.22), lw: 1.2 });
  void u; void alias;
}

// ---------------------------------------------------------------------------
// S3 — Anti-Alias Filtresi
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, t, u } = E;
  T(E, 'Anti-Alias Filtresi', 'Örneklemeden önce analog alçak geçiren filtre: geçiş bandını korur, Nyquist üstünü bastırır.');
  // sol filtre yanıtı
  const P = { x: 68, y: 184, w: 900, h: 392 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'ANALOG LPF · 6. DERECE BUTTERWORTH, fc = 3,4 kHz', COL.accent);
  const gx = P.x + 64, gy = P.y + 58, gw = P.w - 108, gh = 252;
  gridBox(ctx, gx, gy, gw, gh, { nx: 8, ny: 4, xLabel: 'frekans (kHz)', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: '1' }, { p: 0.5, l: '2' }, { p: 0.75, l: '3' }, { p: 1, l: '4' }], yLabel: '|H| dB', yTicks: [{ p: 1, l: '0 dB' }, { p: 0.5, l: '−45' }, { p: 0.08, l: '−90' }] });
  const fmax = 4400, N = 6, fc = 3400;
  const H = (ff) => 1 / Math.sqrt(1 + Math.pow(Math.max(ff, 0) / fc, 2 * N));
  const toDb = (v) => 20 * Math.log10(Math.max(v, 1e-9));
  // bölgeler
  const mfx = (ff) => gx + (ff / fmax) * gw;
  ctx.fillStyle = withAlpha(COL.green, 0.07); ctx.fillRect(mfx(300), gy, mfx(3400) - mfx(300), gh);
  ctx.fillStyle = withAlpha(COL.amber, 0.08); ctx.fillRect(mfx(3400), gy, mfx(4000) - mfx(3400), gh);
  ctx.fillStyle = withAlpha(COL.red, 0.06); ctx.fillRect(mfx(4000), gy, mfx(fmax) - mfx(4000), gh);
  // eğri (dB yerine normalize: dB'yi 0..1'e eşle)
  const yDb = (ff) => clamp(toDb(H(ff)), -100, 3);
  curve(ctx, gx, gy, gw, gh, (uu) => H(uu * fmax), { color: COL.accent, lw: 2.8, vMin: 0, vMax: 1.034, glow: 10, samples: 320 });
  // çizgi: -3 dB noktası ve Nyquist
  D.line(ctx, mfx(fc), gy, mfx(fc), gy + gh, { color: withAlpha(COL.green, 0.7), lw: 1.4, dash: [4, 4] });
  D.text(ctx, 'fc 3,4 kHz', mfx(fc) - 6, gy + 16, { size: 11, family: 'mono', weight: 600, color: COL.green, align: 'right' });
  D.line(ctx, mfx(4000), gy, mfx(4000), gy + gh, { color: COL.amber, lw: 1.8, dash: [5, 4] });
  D.text(ctx, 'Nyquist fs/2 = 4 kHz', mfx(4000) - 8, gy + 34, { size: 11.5, family: 'mono', weight: 600, color: COL.amber, align: 'right' });
  // 4.2 kHz noktası ve bastırma
  const att42 = toDb(H(4200));
  D.circle(ctx, mfx(4200), gy + gh, 5.5, { fill: COL.red });
  D.line(ctx, mfx(4200), gy + gh, mfx(4200), gy + gh - 30, { color: COL.red, lw: 1.6, dash: [3, 3] });
  D.tag(ctx, mfx(4200), gy + 102, `4,2 kHz → ${att42.toFixed(0)} dB`, { color: '#ffd2cc', bg: 'rgba(40,10,12,0.9)', border: withAlpha(COL.red, 0.4), size: 11, align: 'right', upper: false });
  D.text(ctx, 'geçiş bandı', mfx(3700), gy + gh + 34, { size: 10.5, family: 'mono', color: COL.amber, align: 'center' });
  D.text(ctx, 'ses bandı 300–3400 Hz', mfx(1850), gy + gh - 10, { size: 10.5, family: 'mono', color: COL.green, align: 'center' });
  // canlı işaretçi (filtre taraması)
  const sweepF = 100 + mod(t * 0.08, 1) * (fmax - 100);
  D.line(ctx, mfx(sweepF), gy, mfx(sweepF), gy + gh, { color: withAlpha('#ffffff', 0.32), lw: 1.2 });
  D.glowDot(ctx, mfx(sweepF), gy + gh * (1 - clamp(H(sweepF), 0, 1)), 4.2, '#ffffff', 12, 0.9);

  // sağ: 4.2 kHz girişim nasıl katlanırdı?
  const R = { x: 992, y: 184, w: 540, h: 392 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, 'KATLANMA SENARYOSU · 900 Hz + 4,2 kHz', COL.amber);
  // üst: filtre öncesi spektrum çizgileri
  const bx = R.x + 34, bw = R.w - 68;
  const drawTone = (x, label, col, h, sub) => {
    D.text(ctx, label, x, R.y + 76, { size: 12, family: 'mono', weight: 600, color: col, align: 'center' });
    for (let i = 0; i < 9; i++) {
      const hh = h * (0.45 + 0.55 * Math.abs(Math.sin(t * 2.2 + i * 1.2)));
      D.roundRect(ctx, x - 22 + i * 5.2, R.y + 190 - hh, 3.6, hh, 1.6); ctx.fillStyle = withAlpha(col, 0.85); ctx.fill();
    }
    D.text(ctx, sub, x, R.y + 214, { size: 10.8, family: 'mono', color: 'rgba(208,224,246,0.58)', align: 'center' });
  };
  drawTone(R.x + 112, '900 Hz', COL.accent2, 82, 'geçişte: −0,0 dB');
  drawTone(R.x + 248, '4,2 kHz', COL.red, 84, `filtre sonrası: ${att42.toFixed(0)} dB`);
  // ok ve sonuç
  D.line(ctx, R.x + 300, R.y + 142, R.x + 360, R.y + 142, { color: withAlpha(COL.amber, 0.7), lw: 2 });
  D.arrow(ctx, R.x + 360, R.y + 142, R.x + 396, R.y + 142, { color: COL.amber, lw: 2.2 });
  D.text(ctx, 'ADC', R.x + 378, R.y + 128, { size: 11, family: 'mono', color: COL.amber, align: 'center' });
  // filtre öncesi/sonrası iki spektrum paneli
  const sp1 = { x: R.x + 34, y: R.y + 246, w: 222, h: 112 };
  const sp2 = { x: R.x + 284, y: R.y + 246, w: 222, h: 112 };
  [sp1, sp2].forEach((s, i) => D.panel(ctx, s.x, s.y, s.w, s.h, { fill: 'rgba(5,10,19,0.72)', stroke: 'rgba(255,255,255,0.08)', r: 10 }));
  D.text(ctx, 'FİLTRE ÖNCESİ', sp1.x + 12, sp1.y + 20, { size: 10, family: 'mono', weight: 600, color: COL.accent2, ls: 0.8 });
  D.text(ctx, 'ADC ÇIKIŞI (fs=8k)', sp2.x + 12, sp2.y + 20, { size: 10, family: 'mono', weight: 600, color: COL.accent, ls: 0.8 });
  const bar = (s, p, col, alpha, label) => {
    const x = s.x + 12 + p * (s.w - 24), h = 52 * alpha;
    D.line(ctx, x, s.y + s.h - 22, x, s.y + s.h - 22 - h, { color: col, lw: 2.4 });
    if (label) D.text(ctx, label, x, s.y + s.h - 8, { size: 9.6, family: 'mono', color: withAlpha(col, 0.85), align: 'center' });
  };
  bar(sp1, 0.12, COL.accent2, 0.8, '0,9k'); bar(sp1, 0.9, COL.red, 0.9, '4,2k');
  bar(sp2, 0.12, COL.accent, 0.8, '0,9k'); bar(sp2, 0.9, COL.gray, 0.1, '4,2k ↓'); bar(sp2, 0.82, COL.red, 0.05, '3,8k');
  D.text(ctx, '4,2 kHz zaten bastırıldı → 3,8 kHz hayaleti hiç doğmaz.', R.x + 30, R.y + 382, { size: 12.5, color: 'rgba(218,232,249,0.78)' });

  // alt şerit: neden analog?
  const B = { x: 68, y: 600, w: 1464, h: 140 };
  panelTitle(ctx, B.x, B.y, B.w, B.h, 'NEDEN ÖRNEKLEMEDEN ÖNCE ANALOG?', COL.accent2);
  const tabs = [['1', 'Analog LPF', 'Nyquist üstünü örneklemeden önce siler', COL.amber], ['2', 'ADC', 'Artık bant sınırlı: fs/2 üstü boş', COL.accent], ['3', 'DSP dijital filtre', 'Yalnızca içeri alınmış sinyale uygulanır', COL.accent2]];
  tabs.forEach(([n, tt, sub, c], i) => {
    const x = B.x + 30 + i * 480;
    D.circle(ctx, x + 16, B.y + 72, 16, { fill: withAlpha(c, 0.14), stroke: withAlpha(c, 0.5), lw: 1.6 });
    D.text(ctx, n, x + 16, B.y + 78, { size: 15, family: 'mono', weight: 700, color: c, align: 'center' });
    D.text(ctx, tt, x + 46, B.y + 68, { size: 16, family: 'display', weight: 600, color: '#f4f8fe' });
    D.text(ctx, sub, x + 46, B.y + 94, { size: 12.5, color: 'rgba(214,228,246,0.65)' });
    if (i < 2) D.arrow(ctx, x + 410, B.y + 72, x + 450, B.y + 72, { color: withAlpha(c, 0.5), lw: 1.8 });
  });
  // alt bilgi
  D.text(ctx, 'Telefon sesi: 300–3400 Hz · fs = 8 kHz → Nyquist 4 kHz · 600 Hz geçiş payı', 68, 776, { size: 12.5, family: 'mono', color: 'rgba(206,224,246,0.62)' });
  void u; void yDb;
}

// ---------------------------------------------------------------------------
// S4 — Yeniden Kurma
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, t, u } = E;
  T(E, 'Yeniden Kurma: Örnekten Sürekliye', 'DAC çıkışı basamaklıdır; yeniden kurma filtresi spektrum kopyalarını siler ve enterpolasyonu yaklaşık yapar.');
  // Sinc enterpolasyonu gerçek hesap: 20 örnek, fs=1, 1 Hz? normalize f=0.09 cycle/sample, sadece 20 örnekle düşük frekans
  const NS = 21, f0 = 0.06;
  const xi = Array.from({ length: NS }, (_, n) => 0.82 * Math.sin(TAU * f0 * n + 0.3) + 0.14 * Math.sin(TAU * 0.19 * n + 1.1));
  const sincInterp = (uu) => {
    const pos = uu * (NS - 4) + 1; // gösterim aralığı
    let s = 0;
    for (let k = 0; k < NS; k++) s += xi[k] * sinc(pos - k);
    return s;
  };
  const P = { x: 68, y: 184, w: 980, h: 392 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'ZAMAN ALANI · ÖRNEKLER → ZOH BASAMAK → SİNC KURULUMU', COL.accent);
  const gx = P.x + 34, gy = P.y + 58, gw = P.w - 68, gh = 258;
  gridBox(ctx, gx, gy, gw, gh, { nx: 10, ny: 4, zero: 0.5, xLabel: 'zaman (n·Ts)', xTicks: [{ p: 0, l: '0' }, { p: 0.5, l: '10' }, { p: 1, l: '20' }], yTicks: [{ p: 0.5, l: '0' }, { p: 0.92, l: '+1' }] });
  const py = (v) => gy + gh * (1 - (v + 1.1) / 2.2);
  // ZOH basamakları
  ctx.save(); ctx.strokeStyle = withAlpha(COL.amber, 0.75); ctx.lineWidth = 1.9; ctx.setLineDash([7, 4]); ctx.beginPath();
  xi.forEach((v, k) => {
    const x0 = gx + gw * (k / (NS - 1)), x1 = gx + gw * ((k + 1) / (NS - 1)), yy = py(v);
    if (k === 0) ctx.moveTo(x0, yy); else { ctx.lineTo(x0, py(xi[k - 1])); ctx.lineTo(x0, yy); }
    ctx.lineTo(Math.min(gx + gw, x1), yy);
  });
  ctx.stroke(); ctx.restore();
  // sürekli kurulum (sinc)
  curve(ctx, gx, gy, gw, gh, sincInterp, { color: COL.accent, lw: 2.8, vMin: -1.1, vMax: 1.1, glow: 10, samples: 320 });
  // orijinal sinyal (ince referans)
  curve(ctx, gx, gy, gw, gh, (uu) => { const x = uu * (NS - 1); return 0.82 * Math.sin(TAU * f0 * x + 0.3) + 0.14 * Math.sin(TAU * 0.19 * x + 1.1); }, { color: withAlpha(COL.accent2, 0.5), lw: 1.4, vMin: -1.1, vMax: 1.1, dash: [3, 5], samples: 240 });
  // örnek sap ve noktaları
  xi.forEach((v, k) => {
    const px = gx + gw * (k / (NS - 1));
    D.line(ctx, px, gy + gh * 0.5, px, py(v), { color: withAlpha(COL.amber, 0.35), lw: 1.2 });
    D.circle(ctx, px, py(v), 4.6, { fill: '#08111f', stroke: COL.amber, lw: 2 });
  });
  // canlı enterpolasyon noktası
  const cu = mod(t * 0.09, 1);
  const cx = gx + gw * cu;
  D.line(ctx, cx, gy, cx, gy + gh, { color: withAlpha('#ffffff', 0.25), lw: 1.2 });
  D.glowDot(ctx, cx, py(sincInterp(cu)), 4.6, '#ffffff', 12, 0.95);
  // efsane
  let lx = P.x + 34;
  [['örnekler x[n]', COL.amber, 'dot'], ['ZOH (DAC ham çıkış)', COL.amber, true], ['sinc ile yeniden kurulan', COL.accent, false], ['orijinal x(t)', withAlpha(COL.accent2, 0.7), false]].forEach(([lab, c, d], i) => {
    if (d === 'dot') D.circle(ctx, lx + 8, P.y + P.h - 22, 4.3, { fill: '#08111f', stroke: c, lw: 2 });
    else D.line(ctx, lx, P.y + P.h - 22, lx + 18, P.y + P.h - 22, { color: c, lw: 2.4, dash: (d === true || i === 3) ? [6, 4] : null });
    lx += 24 + D.text(ctx, lab, lx + 24, P.y + P.h - 18, { size: 11.5, family: 'mono', color: 'rgba(212,228,246,0.7)' }) + 18;
  });

  // Sağ üst: foto osiloskop
  photo(ctx, 'img/history/oscilloscope.webp', 1074, 184, 458, 190, { t, badge: 'ÖLÇÜM · 1970\'LER', caption: 'Tektronix 475A — analog osiloskop', alignY: 0.5 });
  // Sağ alt: spektrum kopyaları + filtre
  const R = { x: 1074, y: 390, w: 458, h: 186 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, 'SPEKTRUM KOPYALARI & KURULUM FİLTRESİ', COL.accent2);
  const sx = R.x + 24, sw = R.w - 48, base = R.y + 158, top = R.y + 58;
  const span = 3.6; const ms = (v) => sx + ((v + span / 2) / span) * sw;
  D.line(ctx, sx, base, sx + sw, base, { color: 'rgba(255,255,255,0.26)', lw: 1.2 });
  for (let k = -1; k <= 1; k++) {
    const c = k * 1;
    const a = ms(c - 0.09), b = ms(c + 0.09), pc = ms(c);
    ctx.save(); ctx.beginPath(); ctx.moveTo(a, base); ctx.lineTo(pc, top + Math.abs(k) * 6); ctx.lineTo(b, base); ctx.closePath();
    ctx.fillStyle = withAlpha(k === 0 ? COL.accent : COL.gray, k === 0 ? 0.35 : 0.16); ctx.fill();
    ctx.strokeStyle = withAlpha(k === 0 ? COL.accent : COL.gray, 0.8); ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
  }
  // filtre eğrisi (LPF: kesim 0.5 normalize)
  const lpf = (v) => 1 / (1 + Math.pow(Math.abs(v) / 0.38, 8));
  curve(ctx, sx, top, sw, base - top - 4, (uu) => lpf(-span / 2 + uu * span), { color: COL.amber, lw: 2, vMin: 0, vMax: 1, samples: 140, glow: 6 });
  D.text(ctx, 'yeniden kurma LPF', sx + 12, top + 22, { size: 10.5, family: 'mono', weight: 600, color: COL.amber });
  D.text(ctx, '−fs', ms(-1), base + 17, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.6)', align: 'center' });
  D.text(ctx, '0', ms(0), base + 17, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.6)', align: 'center' });
  D.text(ctx, '+fs', ms(1), base + 17, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.6)', align: 'center' });
  D.text(ctx, 'kopyalar fs ± fm’de; analog LPF onları siler', R.x + 24, R.y + 38, { size: 11, family: 'mono', color: 'rgba(206,224,246,0.55)' });
  const scan = ms(-span / 2 + mod(t * 0.13, 1) * span);
  D.line(ctx, scan, top, scan, base, { color: withAlpha('#ffffff', 0.24), lw: 1.2 });

  // Alt: süreç şeridi + oversampling avantajı
  const blocks = [
    { title: 'ÖRNEKLER', sub: 'fs aralıklı', note: 'x[n]', color: COL.amber },
    { title: 'ZOH / DAC', sub: 'basamak + sinc zarfı', note: 'kopyalar fs katlarında', color: COL.accent2 },
    { title: 'ANALOG LPF', sub: 'yeniden kurma filtresi', note: 'yüksek kopyaları siler', color: COL.accent },
    { title: 'SÜREKLİ ÇIKIŞ', sub: 'x̂(t) ≈ x(t)', note: 'yumuşak, akıcı', color: COL.green },
  ];
  blockFlow(ctx, 68, 602, 1464, 104, blocks, t, { speed: 0.32 });
  D.text(ctx, 'Aşırı örnekleme (4×) kopyaları 4 kat uzağa taşır: analog LPF çok daha basit ve ucuz olur.', 68, 758, { size: 14.5, family: 'display', weight: 500, color: 'rgba(222,235,250,0.78)' });
  void u;
}

// ---------------------------------------------------------------------------
// S5 — Oversampling ve Sigma-Delta
// ---------------------------------------------------------------------------
function scene5(E) {
  const { ctx, t, u } = E;
  T(E, 'Oversampling ve Sigma-Delta', 'Gürültüyü yüksek frekanslara şekillendir, sonra dijital ondalık indirme filtresiyle at.');
  // Sol: sigma-delta döngü blokları
  const D0 = { x: 68, y: 184, w: 720, h: 384 };
  panelTitle(ctx, D0.x, D0.y, D0.w, D0.h, 'SİGMA-DELTA MODÜLATÖR · GERİ BESLEMELİ DÖNGÜ', COL.accent);
  const bx = [D0.x + 32, D0.x + 232, D0.x + 432, D0.x + 596];
  const by = D0.y + 88, bw = 128, bh = 94;
  const blocks = [
    { t: 'Σ', s: 'fark + integral', c: COL.accent2 },
    { t: 'KUANTİZÖR', s: '1 bit', c: COL.amber },
    { t: 'DAC', s: 'geri besleme', c: COL.violet },
  ];
  blocks.forEach((b, i) => {
    D.panel(ctx, bx[i] + (i === 2 ? 34 : 0), by, bw, bh, { fill: 'rgba(8,16,30,0.9)', stroke: withAlpha(b.c, 0.5), r: 15 });
    D.text(ctx, b.t, bx[i] + (i === 2 ? 34 : 0) + bw / 2, by + 42, { size: i === 0 ? 30 : 16, family: i === 0 ? 'mono' : 'display', weight: 700, color: '#f4f8fe', align: 'center' });
    D.text(ctx, b.s, bx[i] + (i === 2 ? 34 : 0) + bw / 2, by + 68, { size: 11.5, family: 'mono', color: 'rgba(206,224,246,0.6)', align: 'center' });
  });
  // giriş oku, ileri oklar, geri besleme hattı
  D.text(ctx, 'x(t)', D0.x + 34, by - 18, { size: 12, family: 'mono', color: COL.accent2 });
  D.arrow(ctx, D0.x + 40, by + 46, bx[0] - 10, by + 46, { color: COL.accent2, lw: 2 });
  D.arrow(ctx, bx[0] + bw + 6, by + 46, bx[1] - 6, by + 46, { color: COL.accent2, lw: 2 });
  D.arrow(ctx, bx[1] + bw + 6, by + 46, bx[2] + 28, by + 46, { color: COL.amber, lw: 2 });
  D.text(ctx, 'y[n] · 1 bit', bx[1] + bw / 2 + 24, by - 10, { size: 11.5, family: 'mono', color: COL.amber, align: 'center' });
  // geri besleme: DAC çıkışı aşağı ve sola Σ'ya
  ctx.save(); ctx.strokeStyle = withAlpha(COL.violet, 0.75); ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
  ctx.beginPath(); ctx.moveTo(bx[2] + 34 + bw / 2, by + bh); ctx.lineTo(bx[2] + 34 + bw / 2, by + bh + 48); ctx.lineTo(bx[0] + bw / 2, by + bh + 48); ctx.lineTo(bx[0] + bw / 2, by + bh + 4); ctx.stroke(); ctx.restore();
  D.arrow(ctx, bx[0] + bw / 2, by + bh + 22, bx[0] + bw / 2, by + bh + 2, { color: COL.violet, lw: 2 });
  D.text(ctx, 'geri besleme: −', bx[0] + bw / 2 + 12, by + bh + 68, { size: 11.5, family: 'mono', color: COL.violet });
  // akan bit akışı
  const bits = Array.from({ length: 24 }, (_, k) => Math.sin(TAU * 0.11 * (k + t * 2.4)) > 0 ? '1' : '0');
  D.text(ctx, 'BIT AKIŞI', D0.x + 30, D0.y + D0.h - 104, { size: 10.5, family: 'mono', weight: 600, color: COL.accent, ls: 1.1 });
  bits.forEach((b, i) => {
    const active = i === Math.floor(mod(t * 3, 24));
    D.panel(ctx, D0.x + 30 + i * 27, D0.y + D0.h - 92, 23, 28, { fill: active ? withAlpha(COL.accent, 0.25) : 'rgba(255,255,255,0.04)', stroke: active ? COL.accent : 'rgba(255,255,255,0.1)', r: 6 });
    D.text(ctx, b, D0.x + 41.5 + i * 27, D0.y + D0.h - 72, { size: 12, family: 'mono', weight: 600, color: active ? '#fff' : 'rgba(214,230,248,0.62)', align: 'center' });
  });
  D.text(ctx, 'Ortalama bit yoğunluğu analog genliği taşır; gürültü yüksek frekansa itilir.', D0.x + 30, D0.y + D0.h - 34, { size: 12.5, color: 'rgba(214,228,246,0.65)' });

  // Sağ: gürültü şekillendirme spektrumu (gerçek NTF |1-e^{-jω}|^4)
  const P = { x: 816, y: 184, w: 716, h: 384 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'GÜRÜLTÜ ŞEKİLLENDİRME · |1 − e^{−jω}|⁴ (2. DERECE NTF)', COL.accent2);
  const gx = P.x + 62, gy = P.y + 58, gw = P.w - 100, gh = 232;
  gridBox(ctx, gx, gy, gw, gh, { nx: 8, ny: 4, xLabel: 'frekans (log ölçek: 20 Hz → 1,4 MHz)', xTicks: [{ p: 0, l: '20' }, { p: 0.25, l: '160' }, { p: 0.5, l: '1,3k' }, { p: 0.75, l: '10k' }, { p: 1, l: '1,4M' }], yLabel: 'gürültü yoğunluğu dB', yTicks: [{ p: 0.95, l: '0' }, { p: 0.55, l: '−40' }, { p: 0.15, l: '−80' }] });
  const f1 = 20, f2 = 1.4e6;
  // |1-e^{-jω}|^4 = (4 sin²(ω/2))² ; fs=2.8 MHz
  const fsd = 2.8e6;
  const ntfDb = (freq) => {
    const w = TAU * freq / fsd;
    const mag = Math.pow(4 * Math.pow(Math.sin(w / 2), 2), 2);
    return 20 * Math.log10(Math.max(mag, 1e-6));
  };
  const yOfDb = (db) => clamp((db + 90) / 95, 0, 1);
  // ses bandı 0..20 kHz
  const audioP = Math.log10(20000 / f1) / Math.log10(f2 / f1);
  ctx.fillStyle = withAlpha(COL.green, 0.09); ctx.fillRect(gx, gy, gw * audioP, gh);
  D.line(ctx, gx + gw * audioP, gy, gx + gw * audioP, gy + gh, { color: COL.green, lw: 1.4, dash: [4, 4] });
  D.text(ctx, 'ses bandı 20 kHz', gx + 8, gy + 22, { size: 11, family: 'mono', weight: 600, color: COL.green });
  curve(ctx, gx, gy, gw, gh, (uu) => yOfDb(ntfDb(f1 * Math.pow(f2 / f1, uu))), { color: COL.accent, lw: 2.8, vMin: 0, vMax: 1, glow: 10, samples: 260 });
  // düz (şekillendirilmemiş) gürültü referansı
  curve(ctx, gx, gy, gw, gh, (uu) => yOfDb(-6 + 10 * Math.log10(f1 * Math.pow(f2 / f1, uu) / 20000)), { color: withAlpha(COL.gray, 0.85), lw: 1.8, vMin: 0, vMax: 1, dash: [7, 5], samples: 120 });
  // decimation filtre maskesi
  const dec = (uu) => { const f = f1 * Math.pow(f2 / f1, uu); return 1 / (1 + Math.pow(f / 30000, 12)); };
  curve(ctx, gx, gy, gw, gh, (uu) => dec(uu) * 0.96, { color: COL.amber, lw: 2.4, vMin: 0, vMax: 1, samples: 220, glow: 6 });
  D.text(ctx, 'şekillendirilmemiş (düz)', gx + 16, gy + gh - 58, { size: 11, family: 'mono', color: COL.gray });
  D.text(ctx, 'şekillendirilmiş gürültü', gx + gw - 12, gy + 64, { size: 11.5, family: 'mono', weight: 600, color: COL.accent, align: 'right' });
  D.text(ctx, 'dijital ondalık indirme LPF', gx + gw - 12, gy + 88, { size: 11.5, family: 'mono', weight: 600, color: COL.amber, align: 'right' });
  // tarama
  const swp = mod(t * 0.1, 1);
  const swpF = f1 * Math.pow(f2 / f1, swp);
  D.line(ctx, gx + gw * swp, gy, gx + gw * swp, gy + gh, { color: withAlpha('#ffffff', 0.28), lw: 1.2 });
  D.glowDot(ctx, gx + gw * swp, gy + gh * (1 - yOfDb(ntfDb(swpF))), 4.2, '#ffffff', 12, 0.9);
  // alt bilgi satırları
  D.text(ctx, `f_s = 2,8 MHz · 64× aşırı örnekleme · OSR = ${(2.8e6 / (2 * 20000)).toFixed(0)} · çıkış 44,1/48 kHz`, P.x + 30, P.y + P.h - 16, { size: 12, family: 'mono', color: 'rgba(210,226,248,0.65)' });

  // Alt: kazanç şeritleri
  const cards = [
    ['Düşük gürültü', 'Kuantizasyon gürültüsü ses bandı dışına itilir → yüksek ENOB.', COL.accent],
    ['Basit analog filtre', 'Görüntüler çok uzakta; 1. derece RC bile yeterli pay bırakır.', COL.accent2],
    ['Dijital filtre yükü', 'Yüksek hızda çalışan ondalık indirme filtresi güç ve gecikme ister.', COL.amber],
  ];
  cards.forEach(([tt, sub, c], i) => {
    const x = 68 + i * 492;
    D.panel(ctx, x, 592, 466, 128, { fill: 'rgba(8,15,28,0.78)', stroke: withAlpha(c, 0.28), r: 16 });
    D.roundRect(ctx, x + 16, 610, 4, 17, 2); ctx.fillStyle = c; ctx.fill();
    D.text(ctx, tt, x + 28, 624, { size: 16, family: 'display', weight: 600, color: '#f4f8fe' });
    D.text(ctx, sub, x + 16, 654, { size: 12.5, color: 'rgba(214,228,246,0.72)', maxWidth: 430, lh: 1.45 });
    for (let k = 0; k < 16; k++) {
      const hh = 5 + 10 * (0.5 + 0.5 * Math.sin(t * 2.2 + k * 0.6 + i * 1.4));
      D.roundRect(ctx, x + 16 + k * 27, 704 - hh, 18, hh, 3); ctx.fillStyle = withAlpha(c, 0.55 + 0.25 * Math.sin(t + k)); ctx.fill();
    }
  });
  D.text(ctx, 'Örnek: 1 bit @ 2,8 MHz → dijital filtre → 24 bit @ 48 kHz', 68, 760, { size: 14, family: 'mono', color: 'rgba(222,235,250,0.78)' });
  void u; void smooth01;
}

export function renderCh01(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
