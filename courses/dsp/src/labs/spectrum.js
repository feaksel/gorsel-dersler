// Lab 02 — DFT/FFT Spektrum Laboratuvarı: pencere, sızıntı, çözünürlük, ana lob/yan lob
import * as D from '../engine/draw.js';
import { spectrum, windowValues, fft } from '../engine/dsp.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const { TAU, clamp, mod, withAlpha } = D;
const FS = 8000;
const WINS = { rect: { l: 'Dikdörtgen', c: '#ff7a6b' }, hann: { l: 'Hann', c: '#3fe0c5' }, hamming: { l: 'Hamming', c: '#7cc4ff' }, blackman: { l: 'Blackman', c: '#a78bfa' } };
const db = (m) => 20 * Math.log10(Math.max(m, 1e-9));

// Pencerenin kendi spektrumu (16× aşırı örneklenmiş DTFT): ana lob genişliği ve yan lob seviyesi
// pencere türünün gerçek özellikleridir (rect −13,3 dB / Hann −31,5 dB / Hamming −42,8 dB / Blackman −58,1 dB).
function windowMetrics(win, nw, N) {
  const Z = 16, M = N * Z;
  const w = windowValues(win, nw);
  const re = new Float64Array(M), im = new Float64Array(M);
  for (let i = 0; i < nw; i++) re[i] = w[i];
  fft(re, im);
  const half = M >> 1;
  const mag = new Float64Array(half);
  for (let k = 0; k < half; k++) mag[k] = Math.hypot(re[k], im[k]);
  const dc = mag[0] || 1;
  // ilk sıfır (yerel minimum): ana lobun yarı genişliği
  let r = 1;
  while (r < half - 2 && !(mag[r] <= mag[r - 1] && mag[r] <= mag[r + 1])) r++;
  // ilk ve en büyük yan lob tepe noktası
  let side = 0, sidePos = r + 2;
  for (let k = r + 2; k < half - 2; k++) {
    if (mag[k] > mag[k - 1] && mag[k] >= mag[k + 1] && mag[k] > side) { side = mag[k]; sidePos = k; }
  }
  const lobeBins = (2 * r) / Z;
  return { lobeBins, sideDb: db(side / dc), sidePos: sidePos / Z, rOverZ: r / Z };
}

function analyse(state) {
  const { f, N, nw, win } = state;
  const w = windowValues(win, nw);
  const wFull = new Array(N).fill(0);
  for (let i = 0; i < nw; i++) wFull[i] = w[i];
  const x = new Array(N).fill(0);
  for (let n = 0; n < nw; n++) x[n] = Math.cos(TAU * f * n / FS + 0.3);
  const mags = Array.from(spectrum(x, { window: wFull }));
  let pk = 1; for (let k = 2; k < mags.length - 1; k++) if (mags[k] > mags[pk]) pk = k;
  const peakFreq = (pk * FS) / N;
  const binHz = FS / N;
  const wm = windowMetrics(win, nw, N);
  // gerçek çözünürlük ≈ 1/T = fs/N_w; ana lob genişliği Hz cinsinden aynı pencere için ≈ lobeBins · fs/N
  const lobeHz = (wm.lobeBins * FS) / N;
  // sızıntı: ton spektrumunda ana lob dışındaki enerji oranı (±(r/Z + 1) kutu)
  const halfBins = Math.max(1, Math.round(wm.lobeBins / 2));
  let et = 0, ein = 0;
  for (let k = 1; k < mags.length - 1; k++) { const e = mags[k] * mags[k]; et += e; if (Math.abs(k - pk) <= halfBins) ein += e; }
  const leakPct = et > 0 ? Math.max(0, 1 - ein / et) * 100 : 0;
  return {
    mags, pk, peakFreq, binHz, lobeBins: wm.lobeBins, lobeHz, sideDb: wm.sideDb,
    sideRight: Math.max(1, Math.min(mags.length - 2, Math.round(pk + wm.sidePos * (N / N)))),
    leakPct, realRes: FS / nw,
  };
}

function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="DFT ve FFT spektrum laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('s-win', 'Pencere türü', Object.entries(WINS).map(([v, o]) => ({ v, l: o.l })), 'hann')}
      ${ctlSeg('s-n', 'FFT uzunluğu N', [{ v: 256, l: '256' }, { v: 512, l: '512' }, { v: 1024, l: '1024' }, { v: 2048, l: '2048' }], 1024)}
      ${ctlSlider('r-f', 'Ton frekansı f', 300, 3500, 5, 1215, (v) => `${fmtNum(v, 0)} Hz`)}
      ${ctlSlider('r-nw', 'Pencere / kayıt uzunluğu N_w', 64, 1024, 16, 1024, (v) => `${v} örnek`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-bin', l: 'Kutu Δf' }, { id: 'ro-peak', l: 'Tepe frekansı' },
        { id: 'ro-lobe', l: 'Ana lob genişliği', big: true }, { id: 'ro-side', l: 'En büyük yan lob' },
        { id: 'ro-leak', l: 'Ana lob dışı enerji' }, { id: 'ro-win', l: 'Pencere' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { win: 'hann', N: 1024, f: 1215, nw: 1024 };
  bindRange(root, 'r-f', state, 'f', (v) => `${fmtNum(v, 0)} Hz`);
  const nwInput = root.querySelector('#r-nw');
  const applyNw = () => {
    nwInput.max = String(state.N);
    if (state.nw > state.N) state.nw = state.N;
    if (state.nw < 64) state.nw = 64;
    nwInput.value = String(state.nw);
    nwInput.dispatchEvent(new Event('input'));
  };
  bindRange(root, 'r-nw', state, 'nw', (v) => `${v} örnek`);
  bindSeg(root, 's-n', state, 'N', applyNw, (v) => Number(v));
  bindSeg(root, 's-win', state, 'win');
  const cache = {};
  const ro = (id, txt) => { if (cache[id] !== txt) { cache[id] = txt; setRO(root, id, txt); } };
  let lastKey = '', last = null;

  function draw(t) {
    prepare();
    labBg(ctx, '#3fe0c5', '#7cc4ff');
    const key = `${state.win}|${state.N}|${state.f}|${state.nw}`;
    if (key !== lastKey) { last = analyse(state); lastKey = key; }
    const A = last;
    const col = WINS[state.win].c;

    // --- Panel A: zaman kaydı + pencere ---
    D.panel(ctx, 20, 16, 604, 300, { fill: 'rgba(5,10,19,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, `ZAMAN KAYDI · N = ${state.N}, pencere uzunluğu N_w = ${state.nw}`, 38, 42, { size: 11.5, family: 'mono', weight: 600, color: col, ls: 0.7 });
    const gx = 50, gy = 62, gw = 548, gh = 148;
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
    for (let i = 1; i < 8; i++) { const xx = gx + (gw * i) / 8; ctx.beginPath(); ctx.moveTo(xx, gy); ctx.lineTo(xx, gy + gh); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(gx, gy + gh / 2); ctx.lineTo(gx + gw, gy + gh / 2); ctx.stroke(); ctx.restore();
    // x[n] ham (gri) ve pencerelenmiş (renkli): kaydın ortasından 48 örneklik yakınlaştırma
    const zoom = Math.min(state.nw, 48);
    const startN = Math.max(0, Math.floor(state.nw / 2) - Math.floor(zoom / 2));
    const winShape = windowValues(state.win, state.nw);
    const sampleWin = (pos) => {
      const i = Math.floor(pos), f = pos - i;
      const a = winShape[Math.max(0, Math.min(state.nw - 1, i))];
      const b = winShape[Math.max(0, Math.min(state.nw - 1, i + 1))];
      return a + (b - a) * f;
    };
    D.plot(ctx, (uu) => Math.cos(TAU * state.f * (startN + uu * (zoom - 1)) / FS + 0.3) * 0.86, { x: gx, y: gy + gh / 2, w: gw, amp: -gh * 0.42, color: withAlpha('#8fa3bd', 0.62), lw: 1.4, samples: 200 });
    D.plot(ctx, (uu) => {
      const pos = startN + uu * (zoom - 1);
      return Math.cos(TAU * state.f * pos / FS + 0.3) * sampleWin(pos) * 0.86;
    }, { x: gx, y: gy + gh / 2, w: gw, amp: -gh * 0.42, color: col, lw: 1.9, samples: 200, glow: 5 });
    if (state.nw < state.N) {
      D.text(ctx, `kayıt N_w = ${state.nw} örnek; kalan ${state.N - state.nw} nokta sıfır dolgu`, gx + gw, gy + 16, { size: 10.5, family: 'mono', color: 'rgba(255,194,102,0.78)', align: 'right' });
    }
    if (state.win === 'rect') D.text(ctx, 'dikdörtgen pencere = düz kesme (kenar yumuşatma yok)', gx + gw, gy + 34, { size: 10.3, family: 'mono', color: 'rgba(255,122,107,0.82)', align: 'right' });
    D.text(ctx, 'x[n] ham', gx, gy + gh + 18, { size: 10.5, family: 'mono', color: '#8fa3bd' });
    D.text(ctx, 'x[n]·w[n]', gx + 76, gy + gh + 18, { size: 10.5, family: 'mono', color: col });
    D.text(ctx, `ortadan ${zoom} örnek · ${fmtNum(state.f, 0)} Hz · ${fmtNum(state.nw / FS * 1000, 1)} ms`, gx + gw, gy + gh + 18, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.55)', align: 'right' });
    // pencere şekli mini
    const wx = 50, wy = 236, ww = 548, wh = 52;
    D.panel(ctx, wx, wy, ww, wh, { fill: 'rgba(255,255,255,0.025)', stroke: 'rgba(255,255,255,0.07)', r: 9 });
    D.plot(ctx, (uu) => winShape[Math.min(state.nw - 1, Math.floor(uu * (state.nw - 1)))] * 0.9, { x: wx + 8, y: wy + wh / 2, w: ww - 16, amp: -wh * 0.4, color: col, lw: 1.8, samples: 160 });
    D.text(ctx, `w[n] · ${WINS[state.win].l}`, wx + 12, wy + 15, { size: 10, family: 'mono', weight: 600, color: col });

    // --- Panel B: dB spektrum ---
    D.panel(ctx, 640, 16, 620, 300, { fill: 'rgba(5,10,19,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'GENLİK SPEKTRUMU |X[k]| · dB (tepe = 0 dB)', 658, 42, { size: 11.5, family: 'mono', weight: 600, color: '#7cc4ff', ls: 0.7 });
    const sx = 682, sy = 62, sw = 552, sh = 186;
    const mags = A.mags, n = mags.length;
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
    for (let i = 1; i < 8; i++) { const xx = sx + (sw * i) / 8; ctx.beginPath(); ctx.moveTo(xx, sy); ctx.lineTo(xx, sy + sh); ctx.stroke(); }
    for (let j = 1; j < 4; j++) { const yy = sy + (sh * j) / 4; ctx.beginPath(); ctx.moveTo(sx, yy); ctx.lineTo(sx + sw, yy); ctx.stroke(); }
    ctx.restore();
    D.line(ctx, sx, sy + sh, sx + sw, sy + sh, { color: 'rgba(255,255,255,0.25)', lw: 1.1 });
    const pkMax = Math.max(...mags, 1e-9);
    const toY = (m) => sy + sh - clamp((db(m / pkMax) + 100) / 103, 0, 1) * sh;
    // eğri: y=taban, amp=-sh (tepe yukarıda)
    D.plot(ctx, (uu) => { const k = Math.round(uu * (n - 1)); return clamp((db(mags[k] / pkMax) + 100) / 103, 0, 1); }, { x: sx, y: sy + sh, w: sw, amp: -sh, color: col, lw: 1.9, samples: 600, glow: 5 });
    // ana lob aralığı (pencere ana lob genişliği → ±yarı genişlik kutuları)
    const halfLobe = A.lobeBins / 2;
    const lx = sx + sw * Math.max(0, (A.pk - halfLobe) / (n - 1)), rx = sx + sw * Math.min(1, (A.pk + halfLobe) / (n - 1));
    ctx.fillStyle = withAlpha(col, 0.13); ctx.fillRect(lx, sy, Math.max(3, rx - lx), sh);
    D.text(ctx, `ana lob: ${A.lobeBins.toFixed(0)} kutu`, clamp((lx + rx) / 2, sx + 70, sx + sw - 70), sy + 16, { size: 10.5, family: 'mono', weight: 600, color: col, align: 'center' });
    // yan lob işaretçisi (pencere spektrumundan gerçek ölçüm)
    const sk = clamp(Math.round(A.pk + (A.sideRight - A.pk)), 2, n - 3);
    const sideMag = pkMax * Math.pow(10, A.sideDb / 20);
    const spx = sx + sw * (sk / (n - 1)), spy = toY(sideMag);
    if (spy < sy + sh - 6) {
      D.circle(ctx, spx, spy, 3.6, { fill: '#ffc266' });
      D.line(ctx, sx, spy, sx + sw, spy, { color: withAlpha('#ffc266', 0.25), lw: 1, dash: [3, 4] });
      D.text(ctx, `yan lob ${A.sideDb.toFixed(1)} dB`, clamp(spx + (spx > sx + sw * 0.6 ? -8 : 8), sx + 70, sx + sw - 70), spy - 8, { size: 10.5, family: 'mono', weight: 600, color: '#ffc266', align: spx > sx + sw * 0.6 ? 'right' : 'left' });
    }
    // frekans ekseni etiketleri
    for (let i = 0; i <= 4; i++) D.text(ctx, fmtNum((FS / 2) * i / 4 / 1000, 1), sx + (sw * i) / 4, sy + sh + 18, { size: 10, family: 'mono', color: 'rgba(206,224,246,0.55)', align: 'center' });
    D.text(ctx, 'kHz', sx + sw, sy + sh + 34, { size: 10, family: 'mono', color: 'rgba(206,224,246,0.45)', align: 'right' });
    D.text(ctx, '−100 dB', sx + 6, sy + 14, { size: 10, family: 'mono', color: 'rgba(206,224,246,0.45)' });
    // canlı imleç: tepenin etrafında tarama
    const biz = (Math.cos(t * 0.9) * 0.5 + 0.5);
    const cursorK = clamp(Math.round(A.pk + (biz - 0.5) * 24), 1, n - 2);
    const cxp = sx + sw * (cursorK / (n - 1));
    D.line(ctx, cxp, sy, cxp, sy + sh, { color: 'rgba(255,255,255,0.28)', lw: 1.1 });
    D.glowDot(ctx, cxp, toY(mags[cursorK]), 3.6, '#ffffff', 10, 0.9);

    // --- Alt: metrik kartları & formül ---
    D.panel(ctx, 20, 332, 1240, 172, { fill: 'rgba(5,10,19,0.68)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
    D.text(ctx, `Δf = fs/N = ${fmtNum(A.binHz, 2)} Hz   ·   gerçek çözünürlük ≈ 1/T = fs/N_w = ${fmtNum(FS / state.nw, 1)} Hz   ·   pencere ana lobu ≈ ${fmtNum(A.lobeHz, 1)} Hz`, 40, 366, { size: 13.5, family: 'mono', weight: 600, color: '#f4f8fe' });
    const ws = WINS[state.win];
    const notes = [
      ['Pencere', `${ws.l} (${state.win})`, ws.c],
      ['Ana lob', `${A.lobeBins} kutu · ${fmtNum(A.lobeHz, 1)} Hz`, col],
      ['En büyük yan lob', `${A.sideDb.toFixed(1)} dB (tepeye göre)`, '#ffc266'],
      ['Ana lob dışı enerji', `${A.leakPct.toFixed(2)} %`, A.leakPct > 5 ? '#ff7a6b' : '#6ee7a8'],
      ['Tepe kutusu', `k = ${A.pk} → ${fmtNum(A.peakFreq, 1)} Hz (ton ${fmtNum(state.f, 0)} Hz)`, '#7cc4ff'],
    ];
    notes.forEach(([k, v, c], i) => {
      const x = 40 + i * 244;
      D.text(ctx, k, x, 410, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(206,224,246,0.56)', ls: 0.5 });
      D.text(ctx, v, x, 438, { size: 13.2, family: 'mono', weight: 600, color: c });
    });
    D.text(ctx, 'Dikdörtgen: dar ana lob ama yüksek yan lob (sızıntı). Hann/Hamming/Blackman: yumuşak kenar → yan lob düşer, ana lob genişler. Zero padding grid’i sıklaştırır, gerçek çözünürlüğü artırmaz.', 40, 476, { size: 11.6, color: 'rgba(214,228,246,0.7)' });

    ro('ro-bin', `${fmtNum(A.binHz, 2)} Hz`);
    ro('ro-peak', `${fmtNum(A.peakFreq, 1)} Hz (k=${A.pk})`);
    ro('ro-lobe', `${A.lobeBins} kutu · ${fmtNum(A.lobeHz, 1)} Hz`);
    ro('ro-side', `${A.sideDb.toFixed(1)} dB`);
    ro('ro-leak', `${A.leakPct.toFixed(2)} %`);
    ro('ro-win', `${ws.l} · N_w=${state.nw}`);
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
export { render };
