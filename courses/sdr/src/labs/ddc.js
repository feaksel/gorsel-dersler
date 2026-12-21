// Lab 02 — DDC & Desimasyon (NCO, karma karıştırıcı, FIR/CIC filtre, ↓M, gerçek FFT)
import * as D from '../engine/draw.js';
import * as DSP from '../engine/dsp.js';
import * as K from '../engine/sdr-kit.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, ctlToggle, readoutHtml, labTip, bindRange, bindSeg, bindToggle, setRO, fmtNum } from './common.js';

const { TAU, clamp, withAlpha, mod, line, circle, text } = D;
const { COL } = K;
const FS_IN = 240e3;

function cicDecimate(iq, R, N = 3) {
  const ints = Array.from({ length: N }, () => ({ re: 0, im: 0 }));
  const staged = [];
  for (const s of iq) {
    let re = s[0], im = s[1];
    for (let k = 0; k < N; k++) { ints[k].re += re; ints[k].im += im; re = ints[k].re; im = ints[k].im; }
    staged.push([re, im]);
  }
  const dec = [];
  for (let i = R - 1; i < staged.length; i += R) dec.push(staged[i]);
  let cur = dec;
  for (let k = 0; k < N; k++) {
    const out = []; let pr = 0, pi = 0;
    for (let i = 0; i < cur.length; i++) { const x = cur[i]; out.push([x[0] - pr, x[1] - pi]); pr = x[0]; pi = x[1]; }
    cur = out;
  }
  const g = Math.pow(R, N);
  return cur.map(([re, im]) => [re / g, im / g]);
}
const foldF = (f, fs) => ((f + fs / 2) % fs + fs) % fs - fs / 2;

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="DDC ve desimasyon laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-nco', 'NCO frekansı (istenen kanal)', -60, 60, 1, 18, (v) => `${v > 0 ? '+' : ''}${fmtNum(v, 0)} kHz`)}
      ${ctlSeg('seg-m', 'Desimasyon oranı M', [{ v: '1', l: 'M=1' }, { v: '2', l: 'M=2' }, { v: '4', l: 'M=4' }, { v: '8', l: 'M=8' }], '4')}
      ${ctlSeg('seg-filt', 'Filtre', [{ v: 'fir', l: 'FIR' }, { v: 'cic', l: 'CIC (N=3)' }, { v: 'none', l: 'Filtresiz' }], 'fir', { wide: true })}
      ${ctlToggle('t-noise', 'Gürültü ekle', true, 'geniş bant AWGN')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([{ id: 'ro-fs', l: 'Çıkış örnek hızı' }, { id: 'ro-nyq', l: 'Yeni Nyquist' }, { id: 'ro-nco', l: 'NCO' }, { id: 'ro-filt', l: 'Filtre' }, { id: 'ro-alias', l: 'Komşu / alias' }, { id: 'ro-att', l: 'Bastırma' }, { id: 'ro-rbw', l: 'Çıkış RBW (N=128)' }])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { nco: 18, m: 4, filt: 'fir', noise: true };
  bindRange(root, 'r-nco', state, 'nco', (v) => `${v > 0 ? '+' : ''}${fmtNum(v, 0)} kHz`);
  bindSeg(root, 'seg-m', state, 'm', () => {}, (v) => Number(v));
  bindSeg(root, 'seg-filt', state, 'filt');
  bindToggle(root, 't-noise', state, 'noise');
  const cache = {};
  const ro = (id, text) => { if (cache[id] !== text) { cache[id] = text; setRO(root, id, text); } };

  const tones = [{ f: -45e3, a: 0.55 }, { f: 18e3, a: 1.0 }, { f: 52e3, a: 0.65 }];

  function genInput(n, t, timeOffset = 0) {
    const tq = Math.floor(t * 14);
    const iq = new Array(n);
    for (let k = 0; k < n; k++) {
      let re = 0, im = 0;
      for (const tn of tones) {
        const ph = TAU * tn.f * (k + timeOffset) / FS_IN + (tn.f === 18e3 ? t * 0.6 : tn.f * 0.00001);
        re += tn.a * Math.cos(ph); im += tn.a * Math.sin(ph);
      }
      if (state.noise) {
        re += DSP.gauss(100 + tq * 1.7 + k * 2.3) * 0.07; im += DSP.gauss(300 + tq * 1.7 + k * 1.9) * 0.07;
      }
      iq[k] = [re, im];
    }
    return iq;
  }

  function draw(t) {
    prepare();
    labBg(ctx, COL.cyan, COL.violet);
    const M = state.m, fsOut = FS_IN / M, nyq = fsOut / 2;
    const fNcoHz = state.nco * 1000;
    const Nfft = 128;
    // --- zincir için 1024 örnek ---
    const Nin = 1024;
    const raw = genInput(Nin, t, Math.floor(t * 16) * 64);
    const mixed = DSP.mixFrequency(raw, fNcoHz / FS_IN);
    const cutoff = clamp(0.38 / M, 0.01, 0.48);
    const h = DSP.firLowpass(cutoff, 49, 'hamming');
    let dec;
    if (state.filt === 'fir') {
      const y = DSP.applyFirComplex(mixed, h);
      const valid = y.slice(48, y.length); // grup gecikmesini at
      dec = DSP.decimate(valid, M);
    } else if (state.filt === 'cic') {
      const y = cicDecimate(mixed, M, 3);
      dec = y.slice(4);
    } else {
      dec = DSP.decimate(mixed, M);
    }
    const outSlice = dec.slice(Math.max(0, dec.length - Nfft));
    while (outSlice.length < Nfft) outSlice.unshift([0, 0]);
    const binsOut = DSP.spectrumDb(outSlice, { fftSize: Nfft, window: 'hann' });
    // giriş spektrumu (256)
    const raw256 = genInput(256, t, Math.floor(t * 16) * 16);
    const binsIn = DSP.spectrumDb(raw256, { fftSize: 256, window: 'hann' });

    // panel 1: giriş
    const P1 = { x: 18, y: 12, w: 612, h: 236 };
    K.frame(ctx, P1.x, P1.y, P1.w, P1.h, { corners: COL.cyan });
    K.panelHead(ctx, P1.x + 18, P1.y + 26, 'GİRİŞ — 240 kS/s (span ±120 kHz)', 'Üç ton: −45 kHz · istenen +18 kHz · +52 kHz', COL.cyan);
    const p1 = { x: P1.x + 50, y: P1.y + 58, w: P1.w - 74, h: 138 };
    K.spectrumAxes(ctx, p1.x, p1.y, p1.w, p1.h, { minDb: -76, maxDb: 6, dbStep: 20, color: COL.cyan, fLabels: ['−120 kHz', '0', '+120 kHz'], yLabel: 'dB' });
    K.spectrumPlot(ctx, p1.x, p1.y, p1.w, p1.h, binsIn, { minDb: -76, maxDb: 6, color: COL.cyan, lw: 2.1, glow: 8, fillAlpha: 0.16 });
    const fx1 = (khz) => p1.x + (khz / 240 + 0.5) * p1.w;
    K.vLine(ctx, p1.x, p1.y, p1.w, p1.h, fNcoHz / FS_IN + 0.5, { color: COL.amber, lw: 1.8, dash: [4, 4] });
    D.text(ctx, `NCO ${state.nco > 0 ? '+' : ''}${state.nco} kHz`, clamp(fx1(state.nco), p1.x + 56, p1.x + p1.w - 56), p1.y + 16, { size: 10.2, family: 'mono', weight: 700, color: COL.amber, align: 'center' });
    D.tag(ctx, fx1(18), p1.y + 38, 'istenen', { color: COL.cyan, bg: 'rgba(6,11,22,0.86)', border: withAlpha(COL.cyan, 0.4), size: 9.6, align: 'center', upper: false });
    D.tag(ctx, fx1(-45), p1.y + 38, 'komşu −45k', { color: 'rgba(220,232,247,0.82)', bg: 'rgba(6,11,22,0.86)', border: 'rgba(255,255,255,0.2)', size: 9.4, align: 'center', upper: false });
    D.tag(ctx, fx1(52), p1.y + 38, 'komşu +52k', { color: COL.coral, bg: 'rgba(6,11,22,0.86)', border: withAlpha(COL.coral, 0.4), size: 9.4, align: 'center', upper: false });
    D.text(ctx, 'Ham giriş: karıştırma öncesi', P1.x + 18, P1.y + P1.h - 12, { size: 10.4, family: 'mono', color: 'rgba(208,224,246,0.55)' });

    // panel 2: çıkış
    const P2 = { x: 650, y: 12, w: 612, h: 236 };
    K.frame(ctx, P2.x, P2.y, P2.w, P2.h, { corners: COL.violet });
    K.panelHead(ctx, P2.x + 18, P2.y + 26, `ÇIKIŞ — ${fmtNum(fsOut / 1000, 0)} kS/s (span ±${fmtNum(nyq / 1000, 0)} kHz)`, `M = ${M} · ${state.filt === 'fir' ? 'FIR alçak geçiren' : state.filt === 'cic' ? 'CIC (R=M, N=3)' : 'filtre yok — alias riski!'} · N=${Nfft}`, COL.violet);
    const p2 = { x: P2.x + 50, y: P2.y + 58, w: P2.w - 74, h: 138 };
    K.spectrumAxes(ctx, p2.x, p2.y, p2.w, p2.h, { minDb: -80, maxDb: 6, dbStep: 20, color: COL.violet, fLabels: [`−${fmtNum(nyq / 1000, 0)} kHz`, '0', `+${fmtNum(nyq / 1000, 0)} kHz`], yLabel: 'dB' });
    K.spectrumPlot(ctx, p2.x, p2.y, p2.w, p2.h, binsOut, { minDb: -80, maxDb: 6, color: COL.violet, lw: 2.2, glow: 9, fillAlpha: 0.17 });
    // komşuların alias konumları
    const aliases = tones.filter((tn) => tn.f !== 18e3).map((tn) => {
      const fMix = foldF(tn.f - fNcoHz, FS_IN); // karıştırma sonrası
      const fOut = foldF(fMix, fsOut); // desimasyon sonrası katlanma
      const attDb = state.filt === 'fir' ? -20 * Math.log10(Math.max(1e-5, DSP.firResponse(h, foldF(fMix, FS_IN) / FS_IN))) : state.filt === 'cic' ? -20 * Math.log10(Math.max(1e-5, DSP.cicResponse(foldF(fMix, FS_IN) / FS_IN, M, 3))) : 0;
      return { src: tn.f, fOut, attDb };
    });
    aliases.forEach((al, i) => {
      const fx = (khz) => p2.x + (khz / fsOut + 0.5) * p2.w;
      const col = state.filt === 'none' ? COL.coral : al.attDb > 25 ? 'rgba(208,224,246,0.55)' : COL.amber;
      K.vLine(ctx, p2.x, p2.y, p2.w, p2.h, al.fOut / fsOut + 0.5, { color: col, lw: 1.3, dash: [3, 5], alpha: 0.8 });
      D.text(ctx, `alias ${fmtNum(al.fOut / 1000, 0)}k`, clamp(fx(al.fOut / 1000), p2.x + 36, p2.x + p2.w - 36), p2.y + 16 + i * 16, { size: 9.4, family: 'mono', weight: 700, color: col, align: 'center' });
    });
    D.tag(ctx, p2.x + 0.5 * p2.w, p2.y + p2.h - 14, 'istenen: 0 Hz', { color: COL.green, bg: 'rgba(6,11,22,0.86)', border: withAlpha(COL.green, 0.4), size: 9.6, align: 'center', upper: false });
    D.text(ctx, state.filt === 'none' && aliases.some((al) => Math.abs(al.fOut) < nyq * 0.5) ? 'Filtresiz: komşu kanal tabana katlandı!' : 'Filtre açık: komşular bastırıldı.', P2.x + 18, P2.y + P2.h - 12, { size: 10.6, family: 'mono', weight: 700, color: state.filt === 'none' ? COL.coral : COL.green });

    // panel 3: filtre yanıtı
    const P3 = { x: 18, y: 260, w: 612, h: 246 };
    K.frame(ctx, P3.x, P3.y, P3.w, P3.h, { corners: COL.amber });
    K.panelHead(ctx, P3.x + 18, P3.y + 26, 'FİLTRE GENLİK YANITI — giriş fs’ine göre', state.filt === 'fir' ? `FIR 49 katsayı · kesim ${fmtNum(cutoff * 240, 0)} kHz` : state.filt === 'cic' ? 'CIC sinc^3 · çarpmasız, geçişte düşüş' : 'Filtre devre dışı (0 dB)', COL.amber);
    const g3 = { x: P3.x + 54, y: P3.y + 62, w: P3.w - 80, h: 140 };
    line(ctx, g3.x, g3.y + g3.h, g3.x + g3.w, g3.y + g3.h, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
    line(ctx, g3.x, g3.y, g3.x, g3.y + g3.h, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
    for (const d of [0, -20, -40, -60]) { const yy = g3.y + g3.h - ((d + 70) / 76) * g3.h; line(ctx, g3.x, yy, g3.x + g3.w, yy, { color: 'rgba(255,255,255,0.05)', lw: 1 }); D.text(ctx, `${d}`, g3.x - 8, yy + 3.5, { size: 9.6, family: 'mono', color: 'rgba(208,224,246,0.45)', align: 'right' }); }
    for (const khz of [0, 30, 60, 90, 120]) { const xx = g3.x + (khz / 120) * g3.w; line(ctx, g3.x === 0 ? 0 : xx, g3.y, xx, g3.y + g3.h, { color: 'rgba(255,255,255,0.04)', lw: 1 }); D.text(ctx, `${khz}`, xx, g3.y + g3.h + 16, { size: 9.6, family: 'mono', color: 'rgba(208,224,246,0.45)', align: 'center' }); }
    // yeni Nyquist çizgisi
    const nx = g3.x + (clamp(nyq, 0, FS_IN / 2) / (FS_IN / 2)) * g3.w;
    line(ctx, nx, g3.y, nx, g3.y + g3.h, { color: COL.green, lw: 1.6, dash: [5, 4] });
    D.text(ctx, `yeni Nyquist ${fmtNum(nyq / 1000, 0)} kHz`, Math.min(nx + 6, g3.x + g3.w - 120), g3.y + 14, { size: 9.8, family: 'mono', weight: 700, color: COL.green });
    // eğri
    ctx.save(); ctx.beginPath();
    for (let i = 0; i <= 240; i++) {
      const f = (i / 240) * 0.5;
      let mag = 1;
      if (state.filt === 'fir') mag = DSP.firResponse(h, f);
      else if (state.filt === 'cic') mag = DSP.cicResponse(f, M, 3);
      const db = clamp(20 * Math.log10(Math.max(1e-4, mag)), -70, 6);
      const xx = g3.x + (i / 240) * g3.w, yy = g3.y + g3.h - ((db + 70) / 76) * g3.h;
      if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
    }
    ctx.strokeStyle = state.filt === 'none' ? COL.coral : COL.amber; ctx.lineWidth = 2.4; ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 8; ctx.stroke(); ctx.restore();
    // giriş tonlarının konumları
    tones.forEach((tn) => { const xx = g3.x + ((tn.f + 120e3) / (FS_IN / 2)) * g3.w + g3.x - g3.x; const x2 = g3.x + ((tn.f + FS_IN / 2) / FS_IN) * g3.w; line(ctx, x2, g3.y + g3.h - 8, x2, g3.y + g3.h + 4, { color: tn.f === 18e3 ? COL.cyan : COL.coral, lw: 2 }); });
    D.text(ctx, '−120 kHz', g3.x, g3.y + g3.h + 32, { size: 9.4, family: 'mono', color: 'rgba(208,224,246,0.45)' });
    D.text(ctx, '0', g3.x + g3.w / 2, g3.y + g3.h + 32, { size: 9.4, family: 'mono', color: 'rgba(208,224,246,0.45)', align: 'center' });
    D.text(ctx, '+120 kHz', g3.x + g3.w, g3.y + g3.h + 32, { size: 9.4, family: 'mono', color: 'rgba(208,224,246,0.45)', align: 'right' });

    // panel 4: zincir + durum
    const P4 = { x: 650, y: 260, w: 612, h: 246 };
    K.frame(ctx, P4.x, P4.y, P4.w, P4.h, { corners: COL.violet });
    K.panelHead(ctx, P4.x + 18, P4.y + 26, 'DDC ZİNCİRİ — ÖRNEK AKIŞI', 'NCO → karıştırıcı → filtre → ↓M', COL.violet);
    const chain = [
      { t: '240 kS/s', s: 'giriş IQ', c: COL.cyan },
      { t: `NCO ${state.nco >= 0 ? '+' : ''}${state.nco}k`, s: 'karma çarpma', c: COL.violet },
      { t: state.filt === 'fir' ? 'FIR' : state.filt === 'cic' ? 'CIC' : 'FİLTRE YOK', s: state.filt === 'none' ? 'alias!' : 'kanal seçimi', c: state.filt === 'none' ? COL.coral : COL.amber },
      { t: `↓ ${M}`, s: 'desimasyon', c: COL.green },
      { t: `${fmtNum(fsOut / 1000, 0)} kS/s`, s: 'hedef', c: COL.violet },
    ];
    const bw = 100, gap = 12.5, startX = P4.x + 26;
    chain.forEach((bl, i) => {
      const x = startX + i * (bw + gap);
      K.block(ctx, x, P4.y + 62, bw, 66, { title: bl.t, sub: bl.s, color: bl.c, t, active: 0.75 + 0.2 * Math.sin(t * 2 - i * 0.7) });
      if (i < chain.length - 1) K.flowLine(ctx, x + bw, P4.y + 95, x + bw + gap, P4.y + 95, { color: bl.c, t, speed: 0.8, dots: 2, size: 2.4, dashed: false });
    });
    // örnek noktaları: 24 girişten her M.'si
    const dotY = P4.y + 152;
    for (let i = 0; i < 28; i++) {
      const x = startX + i * ((bw * 5 + gap * 4) / 28);
      const keep = i % M === 0;
      D.circle(ctx, x, dotY, keep ? 4.6 : 2.2, { fill: keep ? withAlpha(COL.green, 0.85) : 'rgba(255,255,255,0.14)' });
    }
    D.text(ctx, `Her ${M} örnekten 1’i tutuluyor → örnek hızı ${fmtNum(FS_IN / 1000, 0)} → ${fmtNum(fsOut / 1000, 0)} kS/s`, P4.x + 24, dotY + 26, { size: 10.6, family: 'mono', color: 'rgba(208,224,246,0.62)' });
    D.text(ctx, `Yeni bant: ±${fmtNum(nyq / 1000, 0)} kHz · RBW = ${fmtNum(fsOut / Nfft / 1000, 2)} kHz`, P4.x + 24, dotY + 48, { size: 10.6, family: 'mono', weight: 700, color: COL.green });

    // HTML okumalar
    const fMixNeighbors = tones.filter((tn) => tn.f !== 18e3).map((tn) => `${foldF(tn.f - fNcoHz, fsOut) / 1000 > 0 ? '+' : ''}${fmtNum(foldF(tn.f - fNcoHz, fsOut) / 1000, 0)} kHz`);
    const attMin = Math.min(...aliases.map((al) => al.attDb));
    ro('ro-fs', `${fmtNum(fsOut / 1000, 0)} kS/s`);
    ro('ro-nyq', `±${fmtNum(nyq / 1000, 0)} kHz`);
    ro('ro-nco', `${state.nco > 0 ? '+' : ''}${state.nco} kHz`);
    ro('ro-filt', state.filt === 'fir' ? 'FIR (49 tap)' : state.filt === 'cic' ? 'CIC (N=3)' : 'yok');
    ro('ro-alias', fMixNeighbors.join(' , '));
    ro('ro-att', state.filt === 'none' ? '0 dB' : `${fmtNum(Math.max(0, attMin), 1)} dB`);
    ro('ro-rbw', `${fmtNum(fsOut / Nfft / 1000, 2)} kHz`);
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
