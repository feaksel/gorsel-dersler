// Lab 06 — IQ & Dijital Aşağı Çevirme: karma sinyal, NCO, karıştırma, LPF + desimasyon
import * as D from '../engine/draw.js';
import { fft, firLowpass, firFilter, windowValues } from '../engine/dsp.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const { TAU, clamp, mod, withAlpha } = D;
const FS = 8000, N = 256, LPF_FC = 600;
const db = (v) => 20 * Math.log10(Math.max(v, 1e-9));

function twoSidedSpec(reIn, imIn) {
  const M = Math.min(N, reIn.length);
  const w = windowValues('hann', M);
  let wsum = 0; for (let i = 0; i < M; i++) wsum += w[i];
  const r = new Float64Array(N), ii = new Float64Array(N);
  for (let i = 0; i < M; i++) { r[i] = (reIn[i] || 0) * w[i]; ii[i] = (imIn[i] || 0) * w[i]; }
  fft(r, ii);
  const half = N >> 1;
  const mag = new Array(N);
  for (let k = 0; k < N; k++) mag[k] = Math.hypot(r[k], ii[k]) / (wsum || 1);
  return [...mag.slice(half), ...mag.slice(0, half)]; // indeks 0..N-1 → frekans -FS/2..FS/2
}
const H_LPF = firLowpass(41, LPF_FC / FS, 'hamming');

function compute(state) {
  const { f0, flo, mode, M } = state;
  const inR = new Array(N), inI = new Array(N);
  for (let n = 0; n < N; n++) {
    if (mode === 'karma') { inR[n] = Math.cos(TAU * f0 * n / FS); inI[n] = Math.sin(TAU * f0 * n / FS); }
    else { inR[n] = Math.cos(TAU * f0 * n / FS); inI[n] = 0; }
  }
  // karıştırma
  const mixR = new Array(N), mixI = new Array(N);
  for (let n = 0; n < N; n++) {
    const c = Math.cos(TAU * flo * n / FS), s = Math.sin(TAU * flo * n / FS);
    if (mode === 'karma') { mixR[n] = inR[n] * c + inI[n] * s; mixI[n] = inI[n] * c - inR[n] * s; }
    else { mixR[n] = inR[n] * c; mixI[n] = 0; }
  }
  // LPF (karma filtre) ve desimasyon
  const fr = firFilter(mixR, H_LPF), fi = firFilter(mixI, H_LPF);
  const decR = fr.filter((_, i) => i % M === 0), decI = fi.filter((_, i) => i % M === 0);
  const specIn = twoSidedSpec(inR, inI);
  const specMix = twoSidedSpec(mixR, mixI);
  const specOut = twoSidedSpec(decR, decI);
  const beat = f0 - flo;
  const image = mode === 'gerçek' ? f0 + flo : null;
  const pass = Math.abs(beat) <= LPF_FC;
  return { inR, inI, mixR, mixI, fr, fi, decR, decI, specIn, specMix, specOut, beat, image, pass, fsOut: FS / M };
}

function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="IQ ve dijital aşağı çevirme laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-f0', 'Giriş frekansı f₀', 300, 3000, 50, 1250, (v) => `${fmtNum(v, 0)} Hz`)}
      ${ctlSlider('r-flo', 'NCO (LO) frekansı f_lo', 0, 3000, 50, 1000, (v) => `${fmtNum(v, 0)} Hz`)}
      ${ctlSeg('s-mode', 'Karıştırma', [{ v: 'karma', l: 'Karma (I/Q)' }, { v: 'gerçek', l: 'Gerçek cos' }], 'karma')}
      ${ctlSeg('s-dec', 'Desimasyon M', [{ v: 1, l: '1' }, { v: 2, l: '2' }, { v: 4, l: '4' }], 2)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-mode', l: 'Karıştırma' }, { id: 'ro-beat', l: 'Taban bant f₀−f_lo', big: true },
        { id: 'ro-image', l: 'Ayna / görüntü' }, { id: 'ro-state', l: 'LPF (600 Hz) sonrası' },
        { id: 'ro-outfs', l: 'Çıkış hızı fs/M' }, { id: 'ro-lpf', l: 'LPF kesimi' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { f0: 1250, flo: 1000, mode: 'karma', M: 2 };
  bindRange(root, 'r-f0', state, 'f0', (v) => `${fmtNum(v, 0)} Hz`);
  bindRange(root, 'r-flo', state, 'flo', (v) => `${fmtNum(v, 0)} Hz`);
  bindSeg(root, 's-mode', state, 'mode');
  bindSeg(root, 's-dec', state, 'M', () => {}, (v) => Number(v));
  const cache = {};
  const ro = (id, txt) => { if (cache[id] !== txt) { cache[id] = txt; setRO(root, id, txt); } };
  let lastKey = '', C = null;

  const drawSpec = (x, y, w, h, mags, col, title, fsSample = FS) => {
    D.panel(ctx, x, y, w, h, { fill: 'rgba(5,10,19,0.6)', stroke: 'rgba(255,255,255,0.07)', r: 11 });
    D.text(ctx, title, x + 12, y + 20, { size: 10.5, family: 'mono', weight: 600, color: col, ls: 0.4 });
    const sx = x + 16, sy = y + 30, sw = w - 32, sh = h - 46;
    const mx = Math.max(...mags, 1e-9);
    D.line(ctx, sx, sy + sh, sx + sw, sy + sh, { color: 'rgba(255,255,255,0.22)', lw: 1.1 });
    // LPF geçiş bandı gölgesi (±600 Hz, örnekleme hızına göre)
    const pf = (2 * LPF_FC) / fsSample;
    ctx.fillStyle = withAlpha('#6ee7a8', 0.08); ctx.fillRect(sx + sw * (0.5 - Math.min(0.5, pf / 2)), sy, sw * Math.min(1, pf), sh);
    D.line(ctx, sx + sw * 0.5, sy, sx + sw * 0.5, sy + sh, { color: 'rgba(255,255,255,0.16)', lw: 1, dash: [3, 4] });
    const n = mags.length;
    ctx.save(); ctx.beginPath();
    for (let k = 0; k < n; k++) {
      const xx = sx + sw * (k / (n - 1)), v = clamp((db(mags[k] / mx) + 70) / 70, 0, 1), yy = sy + sh - v * sh;
      if (k === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
    }
    ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
    // tepe işaretleri (fiziksel frekans = (k − N/2)/N · fsSample)
    const peaks = [];
    for (let k = 2; k < n - 2; k++) if (mags[k] > mags[k - 1] && mags[k] > mags[k + 1] && mags[k] > mx * 0.12) peaks.push(k);
    peaks.sort((a, b) => mags[b] - mags[a]).slice(0, 3).forEach((k) => {
      const f = ((k - N / 2) / N) * fsSample;
      const xx = sx + sw * (k / (n - 1));
      D.circle(ctx, xx, sy + sh - clamp((db(mags[k] / mx) + 70) / 70, 0, 1) * sh, 3.2, { fill: '#ffc266' });
      D.text(ctx, `${Math.round(f)}`, clamp(xx, sx + 22, sx + sw - 22), sy + 10, { size: 9.2, family: 'mono', weight: 600, color: '#ffc266', align: 'center' });
    });
    const halfK = fsSample / 2000;
    D.text(ctx, `−${halfK}k`, sx, sy + sh + 13, { size: 9.3, family: 'mono', color: 'rgba(206,224,246,0.5)' });
    D.text(ctx, '0', sx + sw / 2, sy + sh + 13, { size: 9.3, family: 'mono', color: 'rgba(206,224,246,0.5)', align: 'center' });
    D.text(ctx, `+${halfK}k Hz`, sx + sw, sy + sh + 13, { size: 9.3, family: 'mono', color: 'rgba(206,224,246,0.5)', align: 'right' });
  };

  function draw(t) {
    prepare();
    labBg(ctx, '#3fe0c5', '#7cc4ff');
    const key = `${state.f0}|${state.flo}|${state.mode}|${state.M}`;
    if (key !== lastKey) { C = compute(state); lastKey = key; }
    const { specIn, specMix, specOut, beat, image, pass, fsOut, inR, inI, mixR, mixI, decR, decI } = C;
    const col = state.mode === 'karma' ? '#3fe0c5' : '#ffc266';

    // Panel A: I/Q düzlemi
    D.panel(ctx, 20, 16, 400, 300, { fill: 'rgba(5,10,19,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'I/Q DÜZLEMİ · KARIŞTIRMA ÇIKIŞI', 38, 42, { size: 11.5, family: 'mono', weight: 600, color: col, ls: 0.6 });
    const cx = 220, cy = 172, R = 96;
    D.line(ctx, cx - R - 30, cy, cx + R + 30, cy, { color: 'rgba(205,225,255,0.2)', lw: 1.2 });
    D.line(ctx, cx, cy - R - 24, cx, cy + R + 24, { color: 'rgba(205,225,255,0.2)', lw: 1.2 });
    D.circle(ctx, cx, cy, R, { stroke: 'rgba(124,196,255,0.28)', lw: 1.2, dash: [4, 5] });
    D.circle(ctx, cx, cy, R * 0.5, { stroke: 'rgba(160,195,240,0.1)', lw: 1 });
    D.text(ctx, 'I', cx + R + 36, cy + 4, { size: 11, family: 'mono', color: 'rgba(206,224,246,0.6)' });
    D.text(ctx, 'Q', cx + 8, cy - R - 28, { size: 11, family: 'mono', color: 'rgba(206,224,246,0.6)' });
    // iz: karma modda birim çember, gerçek modda I ekseninde salınım
    const pts = [];
    for (let n = 0; n < N; n += 2) pts.push([cx + mixR[n] * R, cy - mixI[n] * R]);
    ctx.save(); ctx.beginPath(); pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y))); ctx.strokeStyle = withAlpha(col, 0.4); ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore();
    // canlı işaretçi vektörü (karıştırma sonrası anlık örnek, yavaşletilmiş)
    const ni = Math.floor(mod(t * 18, 64));
    const idx = Math.floor(mod(t * 46, N));
    const vx = cx + mixR[idx] * R, vy = cy - mixI[idx] * R;
    D.circle(ctx, vx, vy, 5, { fill: '#ffffff' });
    D.line(ctx, cx, cy, vx, vy, { color: '#ffc266', lw: 2 });
    D.circle(ctx, cx, cy, 2.6, { fill: '#ffc266' });
    D.text(ctx, `I=${mixR[idx].toFixed(2)}  Q=${mixI[idx].toFixed(2)}`, 38, 298, { size: 11, family: 'mono', weight: 600, color: '#f4f8fe' });
    D.text(ctx, state.mode === 'karma' ? 'karma giriş → karma çıkış (daire)' : 'gerçek giriş → I ekseninde salınım', 402, 298, { size: 10.2, family: 'mono', color: 'rgba(206,224,246,0.55)', align: 'right' });
    void ni; void decR; void decI;

    // Panel B: spektrumlar (3 aşama)
    D.panel(ctx, 436, 16, 824, 300, { fill: 'rgba(5,10,19,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'İKİ YANLI SPEKTRUM · GİRİŞ → KARIŞTIRMA → LPF 600 Hz + ↓M (yeşil bant geçer)', 454, 42, { size: 11.5, family: 'mono', weight: 600, color: '#7cc4ff', ls: 0.5 });
    drawSpec(454, 56, 250, 236, specIn, '#7cc4ff', '1 · GİRİŞ (fs=8k)', FS);
    drawSpec(716, 56, 250, 236, specMix, col, '2 · KARIŞTIRMA (fs=8k)', FS);
    drawSpec(978, 56, 264, 236, specOut, '#6ee7a8', `3 · LPF + ↓M (fs=${fsOut})`, fsOut);

    // Panel C: I/Q dalga formları (taban bant, karıştırma sonrası)
    D.panel(ctx, 20, 328, 600, 176, { fill: 'rgba(5,10,19,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'TABAN BANT I[n] ve Q[n] · KARIŞTIRMA ÇIKIŞI (LPF öncesi)', 38, 354, { size: 11.5, family: 'mono', weight: 600, color: col, ls: 0.5 });
    const tx = 40, ty = 368, tw = 560, th = 96;
    D.line(ctx, tx, ty + th / 2, tx + tw, ty + th / 2, { color: 'rgba(255,255,255,0.18)', lw: 1 });
    D.plot(ctx, (uu) => mixR[Math.round(uu * 127)], { x: tx, y: ty + th / 2, w: tw, amp: -th * 0.42, color: '#3fe0c5', lw: 2, samples: 260, glow: 5 });
    D.plot(ctx, (uu) => mixI[Math.round(uu * 127)], { x: tx, y: ty + th / 2, w: tw, amp: -th * 0.42, color: '#7cc4ff', lw: 2, samples: 260, glow: 5 });
    D.text(ctx, 'I[n]', tx + 6, ty + 14, { size: 11, family: 'mono', weight: 600, color: '#3fe0c5' });
    D.text(ctx, 'Q[n]', tx + 46, ty + 14, { size: 11, family: 'mono', weight: 600, color: '#7cc4ff' });
    D.text(ctx, `f_beat = f₀ − f_lo = ${fmtNum(beat, 0)} Hz · |f_beat| ${pass ? '≤' : '>'} ${LPF_FC} Hz → ${pass ? 'geçer' : 'LPF’de bastırılır'}`, tx, 492, { size: 11.5, family: 'mono', weight: 600, color: pass ? '#6ee7a8' : '#ff7a6b' });

    // Panel D: DDC zinciri + formül
    D.panel(ctx, 636, 328, 624, 176, { fill: 'rgba(5,10,19,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'DDC ZİNCİRİ & KARMA ÇARPMA', 654, 354, { size: 11.5, family: 'mono', weight: 600, color: '#ffc266', ls: 0.5 });
    const bs = [
      { l: 'x[n]', s: state.mode === 'karma' ? 'e^{jω₀n}' : 'cos(ω₀n)', c: '#7cc4ff' },
      { l: '× e^{−jω_lo n}', s: 'NCO', c: col },
      { l: 'LPF 600 Hz', s: 'alçak geçiren', c: '#3fe0c5' },
      { l: '↓ M', s: `${fsOut} Hz`, c: '#6ee7a8' },
    ];
    bs.forEach((b, i) => {
      const x = 654 + i * 148, y = 372;
      D.panel(ctx, x, y, 130, 58, { fill: withAlpha(b.c, 0.07), stroke: withAlpha(b.c, 0.35), r: 10 });
      D.text(ctx, b.l, x + 65, y + 24, { size: 11.5, family: 'mono', weight: 600, color: b.c, align: 'center' });
      D.text(ctx, b.s, x + 65, y + 44, { size: 10, family: 'mono', color: 'rgba(206,224,246,0.6)', align: 'center' });
      if (i < 3) D.arrow(ctx, x + 132, y + 29, x + 146, y + 29, { color: 'rgba(210,226,248,0.45)', lw: 1.6 });
      if (i < 3) { const s = mod(t * 0.5 + i * 0.25, 1); D.glowDot(ctx, x + 132 + s * 14, y + 29, 2.6, b.c, 8, Math.sin(Math.PI * s)); }
    });
    D.text(ctx, 'Karma çarpma: (I+jQ)(cos − j·sin) = I·cos + Q·sin + j(Q·cos − I·sin)', 654, 456, { size: 11.2, family: 'mono', color: 'rgba(214,228,246,0.78)' });
    D.text(ctx, state.mode === 'karma' ? `tek kopya: +${fmtNum(state.f0, 0)} Hz → ${fmtNum(beat, 0)} Hz (ayna yok)` : `gerçek cos: +${fmtNum(beat, 0)} Hz fark + ${fmtNum(image, 0)} Hz ayna kopyası!`, 654, 480, { size: 11.5, family: 'mono', weight: 600, color: state.mode === 'karma' ? '#6ee7a8' : '#ffc266' });

    ro('ro-mode', state.mode === 'karma' ? 'karma (I/Q)' : 'gerçek cos');
    ro('ro-beat', `${fmtNum(beat, 0)} Hz`);
    ro('ro-image', state.mode === 'karma' ? 'yok (tek kopya)' : `${fmtNum(image, 0)} Hz ayna`);
    ro('ro-state', pass ? '✓ taban bantta geçer' : '✕ LPF dışı (bastırılır)');
    ro('ro-outfs', `${fmtNum(fsOut, 0)} Hz (M=${state.M})`);
    ro('ro-lpf', `${LPF_FC} Hz`);
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
export { render };
