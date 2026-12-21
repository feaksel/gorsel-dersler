// Lab 06 — Spektrum İzleyici & Waterfall (gerçek FFT, pencere, güç ortalaması, eşik tespiti, waterfall)
import * as D from '../engine/draw.js';
import * as DSP from '../engine/dsp.js';
import * as K from '../engine/sdr-kit.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, ctlToggle, readoutHtml, labTip, bindRange, bindSeg, bindToggle, setRO, fmtNum } from './common.js';

const { TAU, clamp, withAlpha, mod } = D;
const { COL } = K;
const FS = 2.4e6;
const N = 256, WF_N = 128;

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Spektrum izleyici ve waterfall laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-win', 'Pencere fonksiyonu', [{ v: 'hann', l: 'Hann' }, { v: 'rect', l: 'Dikdörtgen' }, { v: 'blackmanHarris', l: 'Blackman-Harris' }], 'hann')}
      ${ctlSlider('r-nf', 'Gürültü seviyesi (σ)', 0.02, 0.4, 0.01, 0.12, (v) => fmtNum(v, 2))}
      ${ctlSlider('r-snr', 'Sinyal genliği', 0.1, 1.5, 0.05, 0.9, (v) => fmtNum(v, 2))}
      ${ctlSlider('r-avg', 'Ortalama sayısı K', 1, 32, 1, 8, (v) => `${fmtNum(v, 0)} kare`)}
      ${ctlSlider('r-thr', 'Eşik payı (taban üstü)', 2, 16, 0.5, 9, (v) => `+${fmtNum(v, 1)} dB`)}
      ${ctlToggle('t-burst', 'Atlamalı darbe ekle', true, 'saniyede ~0,35 darbe')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([{ id: 'ro-rbw', l: 'RBW (N=256)' }, { id: 'ro-floor', l: 'Gürültü tabanı' }, { id: 'ro-thr', l: 'Eşik' }, { id: 'ro-det', l: 'Tespit' }, { id: 'ro-pfa', l: 'Teorik Pfa' }, { id: 'ro-win', l: 'Pencere' }, { id: 'ro-avg', l: 'Ortalama' }])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { win: 'hann', nf: 0.12, snr: 0.9, avg: 8, thr: 9, burst: true };
  bindSeg(root, 'seg-win', state, 'win');
  bindRange(root, 'r-nf', state, 'nf', (v) => fmtNum(v, 2));
  bindRange(root, 'r-snr', state, 'snr', (v) => fmtNum(v, 2));
  bindRange(root, 'r-avg', state, 'avg', (v) => `${fmtNum(v, 0)} kare`);
  bindRange(root, 'r-thr', state, 'thr', (v) => `+${fmtNum(v, 1)} dB`);
  bindToggle(root, 't-burst', state, 'burst');
  const cache = {};
  const ro = (id, text) => { if (cache[id] !== text) { cache[id] = text; setRO(root, id, text); } };

  function makeBand(time, n) {
    const iq = new Array(n);
    const tq = Math.floor(time * 20);
    const burstPhase = mod(time * 0.36, 1);
    const burstEnv = state.burst && burstPhase < 0.34 ? Math.min(1, burstPhase * 14, (0.34 - burstPhase) * 14) : 0;
    const fChirp = 0.34 - 0.045 + 0.045 * Math.sin(time * 0.6);
    for (let k = 0; k < n; k++) {
      const amp = state.snr;
      let re = amp * Math.cos(TAU * 0.14 * k + 0.3 + time * 0.5);
      let im = amp * Math.sin(TAU * 0.14 * k + 0.3 + time * 0.5);
      // zayıf sabit ton
      const pa = TAU * (-0.22) * k + 0.7;
      re += amp * 0.26 * Math.cos(pa); im += amp * 0.26 * Math.sin(pa);
      // atlamalı darbe
      if (burstEnv > 0.01) {
        const seg = Math.floor(time * 0.55) % 3;
        const fb = [0.31, 0.26, 0.36][seg];
        const pb = TAU * fb * k + time * 4.2;
        re += amp * 0.9 * burstEnv * Math.cos(pb); im += amp * 0.9 * burstEnv * Math.sin(pb);
      }
      // yavaş chirp
      const pc = TAU * fChirp * k + 0.6 * Math.sin(time * 1.1);
      re += amp * 0.3 * Math.cos(pc); im += amp * 0.3 * Math.sin(pc);
      // gürültü
      re += DSP.gauss(200 + tq * 1.7 + k * 2.3) * state.nf; im += DSP.gauss(600 + tq * 1.7 + k * 1.9) * state.nf;
      iq[k] = [re, im];
    }
    return iq;
  }

  function draw(t) {
    prepare();
    labBg(ctx, COL.cyan, COL.violet);
    // ortalama: son K kare (güç ortalaması)
    const baseFrame = Math.floor(t * 10);
    const Kavg = state.avg;
    const acc = new Float64Array(N);
    let lastSpec = null;
    for (let j = 0; j < Kavg; j++) {
      const tt = Math.max(0, t - j / 10);
      const sp = DSP.spectrumDb(makeBand(tt, N), { fftSize: N, window: state.win });
      if (j === 0) lastSpec = sp;
      for (let k = 0; k < N; k++) acc[k] += Math.pow(10, sp[k] / 10);
    }
    const avgSpec = new Float64Array(N);
    for (let k = 0; k < N; k++) avgSpec[k] = 10 * Math.log10(acc[k] / Kavg);
    const sorted = Array.from(avgSpec).sort((x, y) => x - y);
    const floorDb = sorted[Math.floor(N * 0.5)];
    const thrDb = floorDb + state.thr;
    const dets = [];
    for (let i = 3; i < N - 3; i++) if (avgSpec[i] > thrDb && avgSpec[i] >= avgSpec[i - 1] && avgSpec[i] > avgSpec[i + 1]) dets.push(i);

    // --- spektrum paneli ---
    const P = { x: 18, y: 12, w: 1244, h: 196 };
    K.frame(ctx, P.x, P.y, P.w, P.h, { corners: COL.cyan });
    const winInfo = DSP.WINDOWS[state.win];
    K.panelHead(ctx, P.x + 18, P.y + 26, 'CANLI SPEKTRUM — GERÇEK 256 NOKTA FFT · GÜÇ ORTALAMALI', `fs 2,4 MS/s · RBW = fs/N = 9,375 kHz · pencere ${winInfo.label} (ENBW ${fmtNum(winInfo.enbw * 9.375, 2)} kHz) · K=${Kavg}`, COL.cyan);
    const minDb = -78, maxDb = -4;
    const px = P.x + 56, py = P.y + 54, pw = P.w - 84, ph = 108;
    K.spectrumAxes(ctx, px, py, pw, ph, { minDb, maxDb, dbStep: 20, color: COL.cyan, fLabels: ['−1,2 MHz', '0', '+1,2 MHz'], yLabel: 'dB' });
    if (Kavg === 1) K.spectrumPlot(ctx, px, py, pw, ph, lastSpec, { minDb, maxDb, color: COL.coral, lw: 1.3, glow: 0, fill: false, alpha: 0.7 });
    K.spectrumPlot(ctx, px, py, pw, ph, avgSpec, { minDb, maxDb, color: COL.cyan, lw: 2.3, glow: 10, fillAlpha: 0.18 });
    K.hLine(ctx, px, py, pw, ph, thrDb, { minDb, maxDb, color: COL.amber, lw: 1.6, label: `eşik ${fmtNum(thrDb, 1)} dB`, labelSide: 'right' });
    K.hLine(ctx, px, py, pw, ph, floorDb, { minDb, maxDb, color: 'rgba(208,224,246,0.45)', lw: 1.1, label: null, dash: [4, 5] });
    dets.forEach((i) => {
      const x = px + (i / (N - 1)) * pw, y = py + ph - clamp((avgSpec[i] - minDb) / (maxDb - minDb), 0, 1) * ph;
      ctx.save(); ctx.translate(x, y - 9); ctx.rotate(Math.PI / 4); ctx.fillStyle = COL.amber; ctx.fillRect(-3.4, -3.4, 6.8, 6.8); ctx.restore();
    });

    // --- waterfall paneli ---
    const W = { x: 18, y: 220, w: 896, h: 288 };
    K.frame(ctx, W.x, W.y, W.w, W.h, { corners: COL.violet });
    K.panelHead(ctx, W.x + 18, W.y + 26, 'WATERFALL — GERÇEK FFT SATIRLARI (128 kutu × 34 satır)', 'Yeni satır üstte · yatay eksen frekans · renk güç', COL.violet);
    const wx = W.x + 24, wy = W.y + 52, ww = W.w - 48, wh = 206;
    const rows = K.waterfallRows(t, { nBins: WF_N, nRows: 34, dt: 0.06, window: state.win, makeFrame: (time, n) => makeBand(time, n) });
    K.drawWaterfall(ctx, wx, wy, ww, wh, rows, { minDb: -46, maxDb: -10, border: 'rgba(255,255,255,0.12)' });
    D.text(ctx, '−1,2 MHz', wx, wy + wh + 16, { size: 9.6, family: 'mono', color: 'rgba(208,224,246,0.5)' });
    D.text(ctx, '0', wx + ww / 2, wy + wh + 16, { size: 9.6, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'center' });
    D.text(ctx, '+1,2 MHz', wx + ww, wy + wh + 16, { size: 9.6, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'right' });
    // üstteki satır vurgusu
    D.line(ctx, wx, wy + 1, wx + ww, wy + 1, { color: 'rgba(255,255,255,0.4)', lw: 1 });

    // --- sağ panel: ölçüm özeti ---
    const R = { x: 928, y: 220, w: 334, h: 288 };
    K.frame(ctx, R.x, R.y, R.w, R.h, { corners: COL.amber });
    K.panelHead(ctx, R.x + 18, R.y + 26, 'ÖLÇÜM ÖZETİ', null, COL.amber);
    const rowsInfo = [
      ['Gürültü tabanı (medyan)', `${fmtNum(floorDb, 1)} dB`, COL.violet],
      ['Eşik (taban + pay)', `${fmtNum(thrDb, 1)} dB`, COL.amber],
      ['Tespit edilen tepe', `${dets.length}`, dets.length ? COL.amber : COL.green],
      ['Teorik sahte alarm Pfa', `%${fmtNum(Math.exp(-Math.pow(10, state.thr / 10)) * 100, 2)}`, COL.green],
      ['Ortalama sayısı K', `${Kavg} kare`, COL.cyan],
      ['Gürültü σ (giriş)', fmtNum(state.nf, 2), COL.cyan],
      ['Pencere ENBW', `${fmtNum(winInfo.enbw, 2)} kutu`, COL.violet],
    ];
    rowsInfo.forEach(([l, v, c], i) => {
      const y = R.y + 52 + i * 30;
      D.roundRect(ctx, R.x + 14, y, R.w - 28, 24, 7); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill();
      D.text(ctx, l, R.x + 24, y + 16, { size: 9.8, family: 'body', color: 'rgba(208,224,246,0.62)' });
      D.text(ctx, v, R.x + R.w - 24, y + 16, { size: 10.4, family: 'mono', weight: 700, color: c, align: 'right' });
    });
    D.text(ctx, Kavg === 1 ? 'K=1: tek kare tırtıklı.' : `K=${Kavg}: ortalama tırtığı yumuşatır; taban aynı kalır.`, R.x + 18, R.y + R.h - 14, { size: 9.4, family: 'mono', color: 'rgba(208,224,246,0.55)', maxWidth: R.w - 36 });

    // --- HTML okumalar ---
    ro('ro-rbw', `${fmtNum(FS / N / 1000, 3)} kHz`);
    ro('ro-floor', `${fmtNum(floorDb, 1)} dB`);
    ro('ro-thr', `${fmtNum(thrDb, 1)} dB`);
    ro('ro-det', `${dets.length} tepe`);
    ro('ro-pfa', `%${fmtNum(Math.exp(-Math.pow(10, state.thr / 10)) * 100, 2)}`);
    ro('ro-win', `${winInfo.label} (ENBW ${fmtNum(winInfo.enbw, 2)})`);
    ro('ro-avg', `${Kavg} kare`);
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
