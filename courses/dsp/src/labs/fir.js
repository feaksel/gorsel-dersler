// Lab 03 — FIR Filtre Tasarımcısı: katsayılar, frekans yanıtı, grup gecikmesi, giriş/çıkış
import * as D from '../engine/draw.js';
import { firLowpass, firFilter, freqResponse, spectrum, windowValues, randnGen } from '../engine/dsp.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const { TAU, clamp, mod, withAlpha } = D;
const FS = 16000, F_PASS = 800, F_STOP = 4500, LEN = 256;
const WINS = { rect: 'Dikdörtgen', hann: 'Hann', hamming: 'Hamming', blackman: 'Blackman' };
const db = (v) => 20 * Math.log10(Math.max(v, 1e-9));
const XS = (() => { const rnd = randnGen(808); return Array.from({ length: LEN }, (_, n) => 0.8 * Math.sin(TAU * F_PASS * n / FS + 0.3) + 0.5 * Math.sin(TAU * F_STOP * n / FS + 1.1) + 0.015 * rnd()); })();

function compute(state) {
  const { fc, N, win } = state;
  const h = firLowpass(N, fc / FS, win);
  const resp = freqResponse(h, [1], 256);
  const y = firFilter(XS, h);
  const fIdx = (f) => Math.round((f / (FS / 2)) * 255);
  const gainPass = db(resp.mag[fIdx(F_PASS)]);
  const attStop = db(resp.mag[fIdx(F_STOP)]);
  const specIn = Array.from(spectrum(XS, { window: windowValues('hann', LEN) })).slice(0, 129);
  const specOut = Array.from(spectrum(y.slice(0, LEN), { window: windowValues('hann', LEN) })).slice(0, 129);
  // -3 dB / -6 dB gerçek kesim frekansı (tarama)
  let fcActual = 0;
  for (let i = 1; i < resp.magDb.length; i++) { if (resp.magDb[i] <= -6) { fcActual = ((i - 1 + (-6 - resp.magDb[i - 1]) / (resp.magDb[i] - resp.magDb[i - 1])) / 255) * (FS / 2); break; } }
  const yPeak = Math.max(...y.map((v) => Math.abs(v)), 1e-6);
  return { h, resp, y, gainPass, attStop, specIn, specOut, fcActual, yPeak };
}

function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="FIR filtre tasarımcısı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-fc', 'Kesim frekansı f_c', 500, 3500, 50, 2000, (v) => `${fmtNum(v, 0)} Hz`)}
      ${ctlSeg('s-n', 'Katsayı sayısı N', [{ v: 17, l: '17' }, { v: 33, l: '33' }, { v: 65, l: '65' }, { v: 129, l: '129' }], 33)}
      ${ctlSeg('s-win', 'Pencere', Object.entries(WINS).map(([v, l]) => ({ v, l })), 'hamming')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-fc', l: 'Hedef f_c' }, { id: 'ro-n', l: 'Katsayı' },
        { id: 'ro-gain', l: '800 Hz kazancı', big: true }, { id: 'ro-att', l: '4,5 kHz bastırma', big: true },
        { id: 'ro-delay', l: 'Grup gecikmesi' }, { id: 'ro-win', l: 'Pencere' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { fc: 2000, N: 33, win: 'hamming' };
  bindRange(root, 'r-fc', state, 'fc', (v) => `${fmtNum(v, 0)} Hz`);
  bindSeg(root, 's-n', state, 'N', () => {}, (v) => Number(v));
  bindSeg(root, 's-win', state, 'win');
  const cache = {};
  const ro = (id, txt) => { if (cache[id] !== txt) { cache[id] = txt; setRO(root, id, txt); } };
  let lastKey = '', C = null;

  function draw(t) {
    prepare();
    labBg(ctx, '#3fe0c5', '#7cc4ff');
    const key = `${state.fc}|${state.N}|${state.win}`;
    if (key !== lastKey) { C = compute(state); lastKey = key; }
    const { h, resp, y, gainPass, attStop, specIn, specOut, fcActual } = C;

    // Panel A: frekans yanıtı
    D.panel(ctx, 20, 16, 620, 292, { fill: 'rgba(5,10,19,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'FREKANS YANITI |H(e^{jω})| · GERÇEK FIR KATSAYILARINDAN', 38, 42, { size: 11.5, family: 'mono', weight: 600, color: '#3fe0c5', ls: 0.7 });
    const gx = 58, gy = 60, gw = 548, gh = 190;
    // bölge gölgeleri
    ctx.fillStyle = withAlpha('#6ee7a8', 0.06); ctx.fillRect(gx, gy, gw * (800 / 8000), gh);
    ctx.fillStyle = withAlpha('#ff7a6b', 0.05); ctx.fillRect(gx + gw * (4500 / 8000), gy, gw * (1 - 4500 / 8000), gh);
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
    for (let i = 1; i < 8; i++) { const xx = gx + (gw * i) / 8; ctx.beginPath(); ctx.moveTo(xx, gy); ctx.lineTo(xx, gy + gh); ctx.stroke(); }
    for (let j = 1; j < 4; j++) { const yy = gy + (gh * j) / 4; ctx.beginPath(); ctx.moveTo(gx, yy); ctx.lineTo(gx + gw, yy); ctx.stroke(); }
    ctx.restore();
    D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.25)', lw: 1.1 });
    // eğri: -100..+5 dB
    D.plot(ctx, (uu) => clamp((resp.magDb[Math.round(uu * 255)] + 100) / 105, 0, 1), { x: gx, y: gy + gh, w: gw, amp: -gh, color: '#3fe0c5', lw: 2.6, samples: 300, glow: 7 });
    [800, 4500, state.fc].forEach((f, i) => {
      const xx = gx + gw * (f / 8000), col = i === 0 ? '#6ee7a8' : i === 2 ? '#ffc266' : '#ff7a6b';
      D.line(ctx, xx, gy, xx, gy + gh, { color: withAlpha(col, 0.55), lw: 1.3, dash: [4, 4] });
      const labY = i === 0 ? gy + 14 : i === 2 ? gy + 36 : gy + 14;
      D.text(ctx, i === 0 ? '800 Hz' : i === 2 ? `fc ${fmtNum(f, 0)}` : '4,5 kHz', xx + (i === 2 ? -4 : 4), labY, { size: 10, family: 'mono', weight: 600, color: col, align: i === 2 ? 'right' : 'left' });
    });
    for (let i = 0; i <= 4; i++) D.text(ctx, fmtNum((8000 * i) / 4 / 1000, 0) + 'k', gx + (gw * i) / 4, gy + gh + 17, { size: 10, family: 'mono', color: 'rgba(206,224,246,0.55)', align: 'center' });
    D.text(ctx, 'dB', gx - 8, gy + 12, { size: 10, family: 'mono', color: 'rgba(206,224,246,0.5)', align: 'right' });
    // canlı tarama
    const sc = mod(t * 0.1, 1);
    D.line(ctx, gx + gw * sc, gy, gx + gw * sc, gy + gh, { color: 'rgba(255,255,255,0.22)', lw: 1.1 });
    D.text(ctx, `ölçülen −6 dB kesim ≈ ${fmtNum(fcActual, 0)} Hz · fs = 16 kHz`, gx, 280, { size: 11, family: 'mono', color: 'rgba(210,226,248,0.66)' });

    // Panel B: katsayılar
    D.panel(ctx, 656, 16, 604, 292, { fill: 'rgba(5,10,19,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, `KATSAYILAR h[n] · N = ${state.N}, simetrik (h[n]=h[N−1−n])`, 674, 42, { size: 11.5, family: 'mono', weight: 600, color: '#ffc266', ls: 0.7 });
    const hx = 690, hy = 64, hw = 548, hh = 176;
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
    for (let i = 1; i < 8; i++) { const xx = hx + (hw * i) / 8; ctx.beginPath(); ctx.moveTo(xx, hy); ctx.lineTo(xx, hy + hh); ctx.stroke(); }
    ctx.restore();
    const hmax = Math.max(...h.map((v) => Math.abs(v)), 0.01);
    const zeroY = hy + hh / 2;
    D.line(ctx, hx, zeroY, hx + hw, zeroY, { color: 'rgba(255,255,255,0.2)', lw: 1.1 });
    h.forEach((v, n) => { const xx = hx + hw * ((n + 0.5) / state.N); const yy = zeroY - (v / hmax) * (hh * 0.44); D.line(ctx, xx, zeroY, xx, yy, { color: withAlpha('#ffc266', 0.8), lw: state.N > 65 ? 1.1 : 1.8 }); if (state.N <= 65) D.circle(ctx, xx, yy, 2.8, { fill: '#08111f', stroke: '#ffc266', lw: 1.4 }); });
    // merkez ve gecikme işareti
    const midX = hx + hw * (((state.N - 1) / 2 + 0.5) / state.N);
    D.line(ctx, midX, hy, midX, hy + hh, { color: 'rgba(63,224,197,0.5)', lw: 1.3, dash: [4, 4] });
    D.text(ctx, `M = ${(state.N - 1) / 2}`, midX + 8, hy + 16, { size: 11, family: 'mono', weight: 600, color: '#3fe0c5' });
    // canlı katsayı noktası
    const ci = Math.floor(mod(t * 10, state.N));
    const cxx = hx + hw * ((ci + 0.5) / state.N), cyy = zeroY - (h[ci] / hmax) * (hh * 0.44);
    D.glowDot(ctx, cxx, cyy, 4.2, '#ffffff', 10, 0.95);
    D.text(ctx, `h[${ci}] = ${h[ci].toFixed(5)}`, 674, 276, { size: 12, family: 'mono', weight: 600, color: '#f4f8fe' });
    D.text(ctx, `Σh = ${h.reduce((a, b) => a + b, 0).toFixed(5)} (DC kazancı 1)`, 1240, 276, { size: 11.5, family: 'mono', color: 'rgba(210,226,248,0.66)', align: 'right' });

    // Panel C: spektrum giriş/çıkış
    D.panel(ctx, 20, 324, 610, 180, { fill: 'rgba(5,10,19,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'GİRİŞ (gri) → ÇIKIŞ (turkuaz) SPEKTRUMU · 256 örnek, Hann', 38, 350, { size: 11.5, family: 'mono', weight: 600, color: '#7cc4ff', ls: 0.7 });
    const sx = 56, sy = 364, sw = 550, sh = 100;
    const mx = Math.max(...specIn, 1e-6);
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
    for (let i = 1; i < 8; i++) { const xx = sx + (sw * i) / 8; ctx.beginPath(); ctx.moveTo(xx, sy); ctx.lineTo(xx, sy + sh); ctx.stroke(); } ctx.restore();
    D.line(ctx, sx, sy + sh, sx + sw, sy + sh, { color: 'rgba(255,255,255,0.22)', lw: 1.1 });
    const drawSpec = (arr, col, lw) => { ctx.save(); ctx.beginPath(); arr.forEach((m, k) => { const xx = sx + sw * (k / (arr.length - 1)); const yy = sy + sh - clamp(db(m / mx) + 80, 0, 80) / 80 * sh; if (k === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); };
    drawSpec(specIn, withAlpha('#8fa3bd', 0.85), 1.6);
    drawSpec(specOut, '#3fe0c5', 2.2);
    [[800, '800 Hz', '#6ee7a8', 'left'], [4500, '4,5 kHz', '#ff7a6b', 'right']].forEach(([f, lab, c, al]) => {
      const xx = sx + sw * (f / 8000);
      D.line(ctx, xx, sy, xx, sy + sh, { color: withAlpha(c, 0.5), lw: 1.1, dash: [3, 3] });
      D.text(ctx, lab, xx + (al === 'right' ? -4 : 4), sy + 12, { size: 10, family: 'mono', weight: 600, color: c, align: al });
    });
    D.text(ctx, '0', sx, sy + sh + 15, { size: 10, family: 'mono', color: 'rgba(206,224,246,0.5)', align: 'center' });
    D.text(ctx, '4 kHz', sx + sw / 2, sy + sh + 15, { size: 10, family: 'mono', color: 'rgba(206,224,246,0.5)', align: 'center' });
    D.text(ctx, '8 kHz', sx + sw, sy + sh + 15, { size: 10, family: 'mono', color: 'rgba(206,224,246,0.5)', align: 'right' });

    // Panel D: zaman alanı giriş/çıkış
    D.panel(ctx, 646, 324, 614, 180, { fill: 'rgba(5,10,19,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'ZAMAN ALANI · GİRİŞ x[n] (gri) vs ÇIKIŞ y[n] (turkuaz) · gecikme = (N−1)/2', 664, 350, { size: 11.5, family: 'mono', weight: 600, color: '#3fe0c5', ls: 0.7 });
    const tx = 664, ty = 368, tw = 576, th = 82;
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
    for (let i = 1; i < 8; i++) { const xx = tx + (tw * i) / 8; ctx.beginPath(); ctx.moveTo(xx, ty); ctx.lineTo(xx, ty + th); ctx.stroke(); } ctx.restore();
    D.line(ctx, tx, ty + th / 2, tx + tw, ty + th / 2, { color: 'rgba(255,255,255,0.18)', lw: 1 });
    D.plot(ctx, (uu) => XS[Math.round(uu * (LEN - 1))] * 0.7, { x: tx, y: ty + th / 2, w: tw, amp: -th * 0.4, color: withAlpha('#8fa3bd', 0.6), lw: 1.4, samples: 240 });
    D.plot(ctx, (uu) => (y[Math.round(uu * (LEN - 1))] / 1.1) * 0.9, { x: tx, y: ty + th / 2, w: tw, amp: -th * 0.4, color: '#3fe0c5', lw: 2.1, samples: 240, glow: 5 });
    const scanX = tx + tw * mod(t * 0.1, 1);
    D.line(ctx, scanX, ty, scanX, ty + th, { color: 'rgba(255,255,255,0.22)', lw: 1.1 });
    D.text(ctx, `geçiş bandı kazancı ${gainPass >= 0 ? '+' : ''}${gainPass.toFixed(2)} dB · durdurma (4,5 kHz) ${attStop.toFixed(1)} dB`, tx, 468, { size: 11.3, family: 'mono', weight: 600, color: '#ffc266' });
    D.text(ctx, `gecikme = (${state.N}−1)/2 = ${(state.N - 1) / 2} örnek = ${fmtNum((state.N - 1) / 2 / FS * 1000, 3)} ms`, tx + tw, 486, { size: 11.3, family: 'mono', color: 'rgba(210,226,248,0.7)', align: 'right' });

    ro('ro-fc', `${fmtNum(state.fc, 0)} Hz`);
    ro('ro-n', `${state.N} katsayı`);
    ro('ro-gain', `${gainPass >= 0 ? '+' : ''}${gainPass.toFixed(2)} dB`);
    ro('ro-att', `${attStop.toFixed(1)} dB`);
    ro('ro-delay', `${(state.N - 1) / 2} örnek · ${fmtNum((state.N - 1) / 2 / FS * 1000, 3)} ms`);
    ro('ro-win', WINS[state.win]);
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
export { render };
