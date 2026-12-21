// Lab 03 — AM/FM Demodülatör Osiloskobu (zarf dedektörü, FM diskriminatör, S-eğrisi, Carson)
import * as D from '../engine/draw.js';
import * as DSP from '../engine/dsp.js';
import * as K from '../engine/sdr-kit.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, ctlToggle, readoutHtml, labTip, bindRange, bindSeg, bindToggle, setRO, fmtNum } from './common.js';

const { TAU, clamp, withAlpha, mod } = D;
const { COL } = K;
const FS = 96000, FC = 12000;

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="AM ve FM demodülatör osiloskobu"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-mode', 'Modülasyon', [{ v: 'am', l: 'AM (DSB-LC)' }, { v: 'fm', l: 'FM' }], 'am')}
      <div id="wrap-m">${ctlSlider('r-m', 'Modülasyon indeksi m', 0.1, 1.6, 0.02, 0.7, (v) => fmtNum(v, 2))}</div>
      <div id="wrap-dev" style="display:none">${ctlSlider('r-dev', 'Frekans sapması Δf', 5, 75, 1, 40, (v) => `${fmtNum(v, 0)} kHz`)}</div>
      ${ctlSlider('r-fm', 'Mesaj frekansı f_m', 0.5, 8, 0.5, 2, (v) => `${fmtNum(v, 1)} kHz`)}
      ${ctlToggle('t-noise', 'Gürültü ekle', false, 'SNR ≈ 18 dB')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([{ id: 'ro-mode', l: 'Kip' }, { id: 'ro-param', l: 'Parametre' }, { id: 'ro-fm', l: 'Mesaj f_m' }, { id: 'ro-bw', l: 'Bant genişliği' }, { id: 'ro-det', l: 'Dedektör' }, { id: 'ro-err', l: 'Demod hata (RMS)' }, { id: 'ro-status', l: 'Durum' }])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { mode: 'am', m: 0.7, dev: 40, fm: 2, noise: false };
  bindSeg(root, 'seg-mode', state, 'mode', () => {
    root.querySelector('#wrap-m').style.display = state.mode === 'am' ? '' : 'none';
    root.querySelector('#wrap-dev').style.display = state.mode === 'fm' ? '' : 'none';
  });
  bindRange(root, 'r-m', state, 'm', (v) => fmtNum(v, 2));
  bindRange(root, 'r-dev', state, 'dev', (v) => `${fmtNum(v, 0)} kHz`);
  bindRange(root, 'r-fm', state, 'fm', (v) => `${fmtNum(v, 1)} kHz`);
  bindToggle(root, 't-noise', state, 'noise');
  const cache = {};
  const ro = (id, text) => { if (cache[id] !== text) { cache[id] = text; setRO(root, id, text); } };

  function makeBaseband(n, t, timeShift = 0) {
    const fm = state.fm * 1000;
    const sigma = state.noise ? Math.pow(10, -18 / 20) / Math.SQRT2 : 0.004;
    const tq = Math.floor(t * 14);
    const z = new Array(n);
    for (let k = 0; k < n; k++) {
      const tt = (k + timeShift) / FS;
      if (state.mode === 'am') {
        const env = 1 + state.m * Math.cos(TAU * fm * tt + 0.25);
        z[k] = [env + DSP.gauss(100 + tq * 1.7 + k * 2.3) * sigma, DSP.gauss(300 + tq * 1.7 + k * 1.9) * sigma];
      } else {
        const beta = (state.dev * 1000) / fm;
        const ph = beta * Math.sin(TAU * fm * tt + 0.25) + 0.5 * Math.sin(TAU * 2 * fm * tt);
        const c = Math.cos(ph), s = Math.sin(ph);
        z[k] = [c + DSP.gauss(100 + tq * 1.7 + k * 2.3) * sigma * 0.5, s + DSP.gauss(300 + tq * 1.7 + k * 1.9) * sigma * 0.5];
      }
    }
    return z;
  }

  function draw(t) {
    prepare();
    labBg(ctx, COL.cyan, COL.violet);
    const fmHz = state.fm * 1000;
    const N = 512;
    const bb = makeBaseband(N, t, Math.floor(t * 12) * 64);
    // idealized message (cos) for overlay
    // --- 1) modüleli dalga formu ---
    const P1 = { x: 18, y: 12, w: 614, h: 164 };
    K.frame(ctx, P1.x, P1.y, P1.w, P1.h, { corners: COL.cyan });
    K.panelHead(ctx, P1.x + 18, P1.y + 26, state.mode === 'am' ? 'AM DALGA FORMU — ZARF' : 'FM DALGA FORMU — SABİT ZARF', state.mode === 'am' ? `m = ${fmtNum(state.m, 2)} · taşıyıcı 12 kHz` : `Δf = ${fmtNum(state.dev, 0)} kHz · β = ${fmtNum(state.dev / state.fm, 2)}`, COL.cyan);
    const w1 = { x: P1.x + 24, y: P1.y + 58, w: P1.w - 48, h: 86 };
    // 2 mesaj periyodu görünsün: pencere 2/fm; taşıyıcı 12k örneklenmiş
    const tWin = 2 / fmHz;
    const envMax = state.mode === 'am' ? 1 + state.m : 1.8;
    // taşıyıcı ile gerçek dalga: Re{ bb(t) e^{j2πfc t} }
    K.tracePlot(ctx, w1.x, w1.y, w1.w, w1.h, (uu) => {
      const tt = -tWin + uu * tWin;
      const idx = clamp(Math.round((tt + tWin) * FS), 0, N - 1);
      const env = state.mode === 'am' ? Math.max(0, 1 + state.m * Math.cos(TAU * fmHz * tt + 0.25)) : 1;
      return (env / envMax) * Math.cos(TAU * FC * tt + (state.mode === 'fm' ? ((state.dev * 1000) / fmHz) * Math.sin(TAU * fmHz * tt + 0.25) + 0.5 * Math.sin(TAU * 2 * fmHz * tt) : 0)) * 0.86;
    }, { color: COL.cyan, lw: 1.8, glow: 6, samples: 360, fillAlpha: 0.06 });
    if (state.mode === 'am') {
      const env = (uu) => (Math.abs(1 + state.m * Math.cos(TAU * fmHz * (-tWin + uu * tWin) + 0.25)) / envMax) * 0.86;
      K.tracePlot(ctx, w1.x, w1.y, w1.w, w1.h, env, { color: COL.amber, lw: 1.8, fill: false, samples: 120, axes: false });
      K.tracePlot(ctx, w1.x, w1.y, w1.w, w1.h, (uu) => -env(uu), { color: COL.amber, lw: 1.8, fill: false, samples: 120, axes: false });
      if (state.m > 1) D.tag(ctx, w1.x + w1.w - 6, w1.y + 14, 'm > 1: zarf kırpılıyor!', { color: '#2a070d', bg: COL.coral, size: 9.8, weight: 700, align: 'right', upper: false });
    } else {
      D.text(ctx, 'sabit genlik — limiter gürültüyü kırpar', w1.x + w1.w, w1.y - 6, { size: 9.6, family: 'mono', color: 'rgba(208,224,246,0.55)', align: 'right' });
    }

    // --- 2) spektrum (gerçek FFT, taşıyıcı merkezli) ---
    const P2 = { x: 648, y: 12, w: 614, h: 164 };
    K.frame(ctx, P2.x, P2.y, P2.w, P2.h, { corners: COL.violet });
    const bwK = state.mode === 'am' ? 2 * state.fm : 2 * (state.dev + state.fm);
    K.panelHead(ctx, P2.x + 18, P2.y + 26, 'SPEKTRUM — TAŞIYICI MERKEZLİ', state.mode === 'am' ? `B = 2·f_m = ${fmtNum(bwK, 1)} kHz` : `Carson B ≈ 2(Δf+f_m) = ${fmtNum(bwK, 0)} kHz`, COL.violet);
    const bins = DSP.spectrumDb(bb, { fftSize: N, window: 'hann' });
    const s2 = { x: P2.x + 48, y: P2.y + 58, w: P2.w - 72, h: 84 };
    K.spectrumAxes(ctx, s2.x, s2.y, s2.w, s2.h, { minDb: -70, maxDb: 6, dbStep: 40, color: COL.violet, fLabels: ['−48 kHz', '0', '+48 kHz'], yLabel: '' });
    // Carson / AM bant vurgusu
    const fHalf = clamp(bwK / 2 / 48, 0, 1);
    ctx.save(); ctx.fillStyle = withAlpha(COL.green, 0.09); ctx.fillRect(s2.x + s2.w / 2 - fHalf * (s2.w / 2), s2.y, fHalf * s2.w, s2.h); ctx.restore();
    K.spectrumPlot(ctx, s2.x, s2.y, s2.w, s2.h, bins, { minDb: -70, maxDb: 6, color: COL.violet, lw: 2.0, glow: 8, fillAlpha: 0.15 });

    // --- 3) demodülatör çıkışı vs mesaj ---
    const P3 = { x: 18, y: 188, w: 614, h: 156 };
    K.frame(ctx, P3.x, P3.y, P3.w, P3.h, { corners: COL.green });
    K.panelHead(ctx, P3.x + 18, P3.y + 26, state.mode === 'am' ? 'ZARF DEDEKTÖRÜ ÇIKIŞI — |z| − DC' : 'FM DİSKRİMİNATÖR ÇIKIŞI — Δφ/Δt', 'kesikli: özgün mesaj · düz: demodüle çıkış', COL.green);
    // tam örnek dizisinden demod
    const bbLong = makeBaseband(1024, t, Math.floor(t * 12) * 64);
    let demod = new Float64Array(1024);
    if (state.mode === 'am') {
      const env = DSP.envelope(bbLong);
      let mean = 0; for (let i = 8; i < 1000; i++) mean += env[i]; mean /= 992;
      for (let i = 0; i < 1024; i++) demod[i] = env[i] - mean;
    } else {
      const d = DSP.fmDiscriminate(bbLong);
      // normalize: beklenen tepe = 2π Δf / fs
      const norm = FS / (TAU * state.dev * 1000 * 1.12);
      for (let i = 0; i < 1024; i++) demod[i] = d[i] * norm;
    }
    // pencere: 2 periyot, gecikmeyi hesaba kat (diskriminatör 1 örnek)
    const delay = state.mode === 'am' ? 0 : 1;
    const w3 = { x: P3.x + 24, y: P3.y + 58, w: P3.w - 48, h: 78 };
    const spanSamples = Math.round((2 / fmHz) * FS);
    const i0 = 80;
    K.tracePlot(ctx, w3.x, w3.y, w3.w, w3.h, (uu) => Math.cos(TAU * fmHz * ((i0 + delay + uu * spanSamples) / FS) + 0.25) * 0.72, { color: 'rgba(244,248,253,0.32)', lw: 1.6, fill: false, samples: 200, axes: false, dash: [4, 4] });
    const ampN = state.mode === 'am' ? Math.max(0.25, state.m * 0.72) : 0.72;
    K.tracePlot(ctx, w3.x, w3.y, w3.w, w3.h, (uu) => clamp((demod[Math.round(i0 + uu * spanSamples)] / Math.max(0.05, state.mode === 'am' ? Math.max(0.2, state.m) : 1.12)) * 0.72, -1, 1), { color: state.mode === 'am' && state.m > 1 ? COL.coral : COL.green, lw: 2.3, glow: 8, fillAlpha: 0.1, samples: 220, axes: false });
    // hata hesabı (RMS, normalize)
    let se = 0, sp = 0, cnt = 0;
    const errStart = 120, errN = 600;
    for (let k = 0; k < errN; k++) {
      const idx = errStart + k;
      const tt = (idx + delay) / FS;
      const ideal = state.mode === 'am' ? state.m * Math.cos(TAU * fmHz * tt + 0.25) : Math.cos(TAU * fmHz * tt + 0.25);
      const got = state.mode === 'am' ? demod[idx] : demod[idx] / Math.max(0.2, 1.12 * 0.89);
      const diff = got - ideal;
      se += diff * diff; sp += ideal * ideal; cnt++;
    }
    const errPct = 100 * Math.sqrt(se / Math.max(1e-9, sp));

    // --- 4) sağ alt: AM doğrusallık / FM S-eğrisi ---
    const P4 = { x: 648, y: 188, w: 614, h: 156 };
    K.frame(ctx, P4.x, P4.y, P4.w, P4.h, { corners: COL.amber });
    const g4 = { x: P4.x + 50, y: P4.y + 54, w: P4.w - 76, h: 78 };
    if (state.mode === 'fm') {
      K.panelHead(ctx, P4.x + 18, P4.y + 26, 'DİSKRİMİNATÖR S-EĞRİSİ — ÇIKIŞ vs KAYMA', null, COL.amber);
      D.line(ctx, g4.x, g4.y + g4.h / 2, g4.x + g4.w, g4.y + g4.h / 2, { color: 'rgba(255,255,255,0.14)', lw: 1 });
      D.line(ctx, g4.x + g4.w / 2, g4.y, g4.x + g4.w / 2, g4.y + g4.h, { color: 'rgba(255,255,255,0.14)', lw: 1 });
      const fMaxOff = 60e3;
      ctx.save(); ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const fOff = ((i / 80) - 0.5) * 2 * fMaxOff;
        const fTone = fOff / FS;
        const ii = new Array(64); for (let k = 0; k < 64; k++) { const ph = TAU * fTone * k; ii[k] = [Math.cos(ph), Math.sin(ph)]; }
        const d = DSP.fmDiscriminate(ii);
        const v = clamp(d[10] / (TAU * fMaxOff / FS), -1.1, 1.1);
        const xx = g4.x + (i / 80) * g4.w, yy = g4.y + g4.h / 2 - v * (g4.h / 2.3);
        if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
      }
      ctx.strokeStyle = COL.amber; ctx.lineWidth = 2.3; ctx.shadowColor = COL.amber; ctx.shadowBlur = 7; ctx.stroke(); ctx.restore();
      const curX = g4.x + (0.5 + (state.dev * 0.55) / fMaxOff / 2) * g4.w;
      K.vLine(ctx, g4.x, g4.y, g4.w, g4.h, 0.5 + (state.dev * 0.55) / fMaxOff / 2, { color: COL.green, lw: 1.6, dash: [4, 4] });
      D.text(ctx, `±${fmtNum(fMaxOff / 1000, 0)} kHz`, g4.x + g4.w, g4.y + g4.h + 16, { size: 9.4, family: 'mono', color: 'rgba(208,224,246,0.45)', align: 'right' });
      D.text(ctx, `Δf = ${fmtNum(state.dev, 0)} kHz doğrusal bölgede`, g4.x, g4.y + g4.h + 16, { size: 9.6, family: 'mono', weight: 700, color: state.dev > 55 ? COL.amber : COL.green });
    } else {
      K.panelHead(ctx, P4.x + 18, P4.y + 26, 'ZARF ÇIKIŞI — m’ye GÖRE BOZULMA', null, COL.amber);
      D.line(ctx, g4.x, g4.y + g4.h, g4.x + g4.w, g4.y + g4.h, { color: 'rgba(255,255,255,0.16)', lw: 1.1 });
      // eğri: m 0.1..1.6 için zarf hata RMS'i (kırpılma)
      ctx.save(); ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const mm = 0.1 + (i / 60) * 1.5;
        let e2 = 0, p2 = 0;
        for (let q = 0; q < 120; q++) { const u = q / 120 * TAU; const env = Math.abs(1 + mm * Math.cos(u)) - 1; const ideal = mm * Math.cos(u); e2 += (env - ideal) ** 2; p2 += ideal * ideal; }
        const err = clamp(Math.sqrt(e2 / p2), 0, 1.2);
        const xx = g4.x + (i / 60) * g4.w, yy = g4.y + g4.h - (err / 1.2) * g4.h;
        if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
      }
      ctx.strokeStyle = COL.amber; ctx.lineWidth = 2.3; ctx.shadowColor = COL.amber; ctx.shadowBlur = 7; ctx.stroke(); ctx.restore();
      D.line(ctx, g4.x + ((1.0 - 0.1) / 1.5) * g4.w, g4.y, g4.x + ((1.0 - 0.1) / 1.5) * g4.w, g4.y + g4.h, { color: COL.green, lw: 1.4, dash: [4, 4] });
      K.vLine(ctx, g4.x, g4.y, g4.w, g4.h, (state.m - 0.1) / 1.5, { color: COL.cyan, lw: 1.8 });
      D.text(ctx, 'm = 1 sınırı', g4.x + ((1.0 - 0.1) / 1.5) * g4.w + 6, g4.y + 12, { size: 9.4, family: 'mono', weight: 700, color: COL.green });
      D.text(ctx, 'm = 0,1', g4.x, g4.y + g4.h + 16, { size: 9.4, family: 'mono', color: 'rgba(208,224,246,0.45)' });
      D.text(ctx, 'm = 1,6', g4.x + g4.w, g4.y + g4.h + 16, { size: 9.4, family: 'mono', color: 'rgba(208,224,246,0.45)', align: 'right' });
    }

    // --- alt formül şeridi ---
    const sy = 356;
    K.frame(ctx, 18, sy, 1244, 150, { corners: COL.amber });
    const cards = state.mode === 'am' ? [
      ['AM ZAMAN İFADESİ', 's(t) = A_c·[1 + m·cos(2πf_m t)]·cos(2πf_c t)'],
      ['ZARF DEDEKTÖRÜ', 'A(t) = √(I² + Q²) → DC engelle → mesaj'],
      ['BANT GENİŞLİĞİ', `B = 2·f_m = ${fmtNum(bwK, 1)} kHz · verim η = m²/(2+m²) = %${fmtNum(100 * state.m * state.m / (2 + state.m * state.m), 1)}`],
    ] : [
      ['FM ZAMAN İFADESİ', 'φ(t) = 2πf_c t + (Δf/f_m)·sin(2πf_m t)'],
      ['DİSKRİMİNATÖR', 'Δφ[n] = arg(z[n]·z*[n−1]) ≈ Im{z[n]·z*[n−1]}/|z|²'],
      ['CARSON KURALI', `B ≈ 2(Δf + f_m) = 2(${fmtNum(state.dev, 0)} + ${fmtNum(state.fm, 1)}) = ${fmtNum(2 * (state.dev + state.fm), 0)} kHz`],
    ];
    cards.forEach(([l, v], i) => {
      const x = 38 + i * 410, y = sy + 18;
      D.text(ctx, l, x, y + 14, { size: 10.2, family: 'mono', weight: 700, color: COL.amber, ls: 0.8 });
      D.text(ctx, v, x, y + 44, { size: 12.2, family: 'mono', weight: 600, color: '#f4f8fd', maxWidth: 390 });
      D.text(ctx, ['01', '02', '03'][i], x + 384, y + 14, { size: 9.4, family: 'mono', weight: 700, color: 'rgba(208,224,246,0.35)', align: 'right' });
    });
    D.text(ctx, state.mode === 'am' ? 'İpucu: m’yi 1’in üzerine çıkarın — zarfın kırpıldığını ve hata yüzdesinin fırladığını görün.' : 'İpucu: Δf’yi artırın — Carson bandının genişlediğini, β’nın ve yan bantların arttığını izleyin.', 38, sy + 132, { size: 11.2, family: 'body', color: 'rgba(208,224,246,0.62)' });

    // --- HTML okumalar ---
    ro('ro-mode', state.mode === 'am' ? 'AM (DSB-LC)' : 'FM');
    ro('ro-param', state.mode === 'am' ? `m = ${fmtNum(state.m, 2)}` : `Δf = ${fmtNum(state.dev, 0)} kHz`);
    ro('ro-fm', `${fmtNum(state.fm, 1)} kHz`);
    ro('ro-bw', state.mode === 'am' ? `${fmtNum(2 * state.fm, 1)} kHz` : `${fmtNum(2 * (state.dev + state.fm), 0)} kHz (Carson)`);
    ro('ro-det', state.mode === 'am' ? 'Zarf |z| − DC' : 'Kuadratür diskriminatör');
    ro('ro-err', `%${fmtNum(errPct, 1)}`);
    ro('ro-status', state.mode === 'am' ? (state.m > 1 ? 'AŞIRI MODÜLASYON — kırpılma' : errPct < 12 ? 'Temiz zarf ✓' : 'Gürültülü') : (errPct < 12 ? 'Doğrusal bölge ✓' : 'Eşik/gürültü etkisi'));
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
