// Lab 05 — LMS Gürültü Temizleyici: adım boyu, yakınsama eğrisi, ağırlık yörüngesi, NLMS karşılaştırması
import * as D from '../engine/draw.js';
import { randnGen } from '../engine/dsp.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const { TAU, clamp, mod, withAlpha } = D;
const W0 = 1.5, N = 400, RUNS = 8;
const db10 = (v) => 10 * Math.log10(Math.max(v, 1e-12));

function simulate(mu, mode, noise) {
  const mse = new Array(N).fill(0), wavg = new Array(N).fill(0);
  let diverged = false;
  for (let r = 0; r < RUNS; r++) {
    const rnd = randnGen(5000 + r * 37 + Math.round(mu * 10000));
    let w = 0;
    for (let n = 0; n < N; n++) {
      const x = rnd(), v = noise * rnd(), d = W0 * x + v;
      const e = d - w * x;
      if (mode === 'lms') w += 2 * mu * e * x;
      else w += (mu * 10) * e * x / (1e-3 + x * x);
      if (!Number.isFinite(w) || Math.abs(w) > 50) { diverged = true; w = Math.sign(w || 1) * 50; }
      mse[n] += Math.min(1e4, e * e); wavg[n] += w;
    }
  }
  const m = mse.map((v) => v / RUNS), wA = wavg.map((v) => v / RUNS);
  // yakınsama: |wA - W0| < 0.15 kalıcı olarak ilk n
  let conv = -1;
  for (let n = 0; n < N; n++) { let ok = true; for (let k = n; k < Math.min(N, n + 40); k++) if (Math.abs(wA[k] - W0) > 0.15) { ok = false; break; } if (ok) { conv = n; break; } }
  const tail = m.slice(N - 80).reduce((a, b) => a + b, 0) / 80;
  return { mse: m, wavg: wA, conv, tail, diverged, wfinal: wA[N - 1] };
}
const REF = simulate(0.01, 'lms', 0.05);

function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="LMS adaptif gürültü temizleyici laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-mu', 'Adım boyu μ', 0.005, 0.08, 0.001, 0.02, (v) => fmtNum(v, 3))}
      ${ctlSeg('s-mode', 'Algoritma', [{ v: 'lms', l: 'LMS' }, { v: 'nlms', l: 'NLMS' }], 'lms')}
      ${ctlSlider('r-noise', 'Gürültü σ_v', 0.01, 0.5, 0.01, 0.05, (v) => fmtNum(v, 2))}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-mode', l: 'Algoritma' }, { id: 'ro-mu', l: 'μ' },
        { id: 'ro-mse', l: 'Son MSE (n=400)', big: true }, { id: 'ro-w', l: 'Öğrenilen w (w₀=1,5)', big: true },
        { id: 'ro-conv', l: 'Yakınsama (n)' }, { id: 'ro-stab', l: 'Durum' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { mu: 0.02, mode: 'lms', noise: 0.05 };
  bindRange(root, 'r-mu', state, 'mu', (v) => fmtNum(v, 3));
  bindRange(root, 'r-noise', state, 'noise', (v) => fmtNum(v, 2));
  bindSeg(root, 's-mode', state, 'mode');
  const cache = {};
  const ro = (id, txt) => { if (cache[id] !== txt) { cache[id] = txt; setRO(root, id, txt); } };
  let lastKey = '', S = null;

  function draw(t) {
    prepare();
    labBg(ctx, '#3fe0c5', '#7cc4ff');
    const key = `${state.mu}|${state.mode}|${state.noise}`;
    if (key !== lastKey) { S = simulate(state.mu, state.mode, state.noise); lastKey = key; }
    const col = state.mode === 'lms' ? '#3fe0c5' : '#7cc4ff';

    // Panel A: öğrenme eğrisi
    D.panel(ctx, 20, 16, 624, 292, { fill: 'rgba(5,10,19,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, `ÖĞRENME EĞRİSİ · ${state.mode.toUpperCase()}, μ = ${fmtNum(state.mu, 3)}, σ_v = ${fmtNum(state.noise, 2)} (${RUNS} deneme ort.)`, 38, 42, { size: 11.5, family: 'mono', weight: 600, color: col, ls: 0.5 });
    const gx = 62, gy = 62, gw = 560, gh = 176;
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
    for (let i = 1; i < 8; i++) { const xx = gx + (gw * i) / 8; ctx.beginPath(); ctx.moveTo(xx, gy); ctx.lineTo(xx, gy + gh); ctx.stroke(); }
    for (let j = 1; j < 4; j++) { const yy = gy + (gh * j) / 4; ctx.beginPath(); ctx.moveTo(gx, yy); ctx.lineTo(gx + gw, yy); ctx.stroke(); } ctx.restore();
    D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.25)', lw: 1.1 });
    // referans μ=0.01 LMS eğrisi (gri kesikli)
    const mseP = (arr, i) => clamp((db10(arr[Math.max(0, Math.min(arr.length - 1, i))]) + 70) / 76, 0, 1);
    const plotMse = (arr, color, lw, dash = null, alpha = 1) => D.plot(ctx, (uu) => mseP(arr, Math.round(uu * (N - 1))), { x: gx, y: gy + gh, w: gw, amp: -gh, color, lw, dash, alpha, samples: 320, glow: dash ? 0 : 6 });
    plotMse(REF.mse, withAlpha('#8fa3bd', 0.8), 1.5, [5, 4]);
    plotMse(S.mse, col, 2.5);
    D.text(ctx, 'referans: LMS μ=0,01 (gri kesikli)', gx + 10, gy + 18, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.62)' });
    D.text(ctx, `güncel: ${state.mode.toUpperCase()} μ=${fmtNum(state.mu, 3)}`, gx + 10, gy + 38, { size: 10.5, family: 'mono', weight: 600, color: col });
    for (let i = 0; i <= 4; i++) D.text(ctx, String(i * 100), gx + gw * i / 4, gy + gh + 17, { size: 10, family: 'mono', color: 'rgba(206,224,246,0.55)', align: 'center' });
    D.text(ctx, 'iterasyon n', gx + gw, gy + gh + 33, { size: 10, family: 'mono', color: 'rgba(206,224,246,0.45)', align: 'right' });
    D.text(ctx, '0 dB', gx - 8, gy + 12, { size: 10, family: 'mono', color: 'rgba(206,224,246,0.45)', align: 'right' });
    D.text(ctx, '−70 dB', gx - 8, gy + gh, { size: 10, family: 'mono', color: 'rgba(206,224,246,0.45)', align: 'right' });
    // canlı imleç
    const cur = Math.floor(mod(t * 110, N));
    D.line(ctx, gx + gw * (cur / (N - 1)), gy, gx + gw * (cur / (N - 1)), gy + gh, { color: 'rgba(255,255,255,0.28)', lw: 1.1 });
    D.glowDot(ctx, gx + gw * (cur / (N - 1)), gy + gh - gh * mseP(S.mse, cur), 3.8, '#ffffff', 10, 0.9);
    D.text(ctx, `n=${cur}: MSE = ${db10(S.mse[cur]).toFixed(1)} dB`, 38, 288, { size: 11, family: 'mono', weight: 600, color: '#ffc266' });

    // Panel B: ağırlık yörüngesi + hata sinyali
    D.panel(ctx, 660, 16, 600, 292, { fill: 'rgba(5,10,19,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, `AĞIRLIK YAKINSAMASI · w[n] → w₀ = ${W0}`, 678, 42, { size: 11.5, family: 'mono', weight: 600, color: '#ffc266', ls: 0.6 });
    const wx = 694, wy = 62, ww = 548, wh = 170;
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
    for (let i = 1; i < 8; i++) { const xx = wx + (ww * i) / 8; ctx.beginPath(); ctx.moveTo(xx, wy); ctx.lineTo(xx, wy + wh); ctx.stroke(); } ctx.restore();
    D.line(ctx, wx, wy + wh, wx + ww, wy + wh, { color: 'rgba(255,255,255,0.25)', lw: 1.1 });
    const wMin = Math.min(-0.5, Math.min(...S.wavg)), wMax = Math.max(2.5, Math.max(...S.wavg));
    const wmap = (v) => clamp((v - wMin) / (wMax - wMin), 0, 1);
    const ty = wy + wh * (1 - wmap(W0));
    D.line(ctx, wx, ty, wx + ww, ty, { color: withAlpha('#6ee7a8', 0.7), lw: 1.4, dash: [5, 4] });
    D.text(ctx, `w₀ = ${W0}`, wx + ww, ty - 8, { size: 10.5, family: 'mono', weight: 600, color: '#6ee7a8', align: 'right' });
    D.plot(ctx, (uu) => wmap(S.wavg[Math.round(uu * (N - 1))]), { x: wx, y: wy + wh, w: ww, amp: -wh, color: col, lw: 2.3, samples: 300, glow: 6 });
    const ci = Math.floor(mod(t * 100, N));
    D.glowDot(ctx, wx + ww * (ci / (N - 1)), wy + wh * (1 - wmap(S.wavg[ci])), 4.6, '#ffc266', 12, 0.95);
    D.text(ctx, `w[${ci}] = ${S.wavg[ci].toFixed(4)}`, wx + ww, wy + wh + 18, { size: 11, family: 'mono', weight: 600, color: '#ffc266', align: 'right' });
    D.text(ctx, '0', wx, wy + wh + 18, { size: 10, family: 'mono', color: 'rgba(206,224,246,0.5)' });
    // formül kutusu
    D.panel(ctx, 678, 242, 564, 50, { fill: 'rgba(63,224,197,0.06)', stroke: 'rgba(63,224,197,0.22)', r: 10 });
    D.text(ctx, state.mode === 'lms' ? 'LMS:  w[n+1] = w[n] + 2μ·e[n]·x[n]   ·   e = d − w·x' : 'NLMS:  w[n+1] = w[n] + μ_N·e[n]·x[n] / (ε + x²)   ·   μ_N = 10·μ', 694, 273, { size: 12.3, family: 'mono', weight: 600, color: '#f4f8fe' });

    // Panel C: alt açıklamalar
    D.panel(ctx, 20, 320, 1240, 184, { fill: 'rgba(5,10,19,0.68)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
    D.text(ctx, 'NASIL ÇALIŞIR?', 40, 350, { size: 11, family: 'mono', weight: 600, color: '#3fe0c5', ls: 1 });
    D.text(ctx, 'Sistem: d[n] = w₀·x[n] + v[n] (bilinmeyen kazanç w₀ = 1,5, gürültü σ_v). Adaptif filtre y = w·x üretir; hata e = d − y katsayıyı günceller.', 40, 378, { size: 12.4, color: 'rgba(220,234,250,0.84)' });
    D.text(ctx, 'Küçük μ → yavaş yakınsama, düşük artık hata (misadjustment ≈ (μ/2)·σx²). Büyük μ → hızlı ama gürültülü taban, kararlılık sınırı μ < 1/λ_max.', 40, 404, { size: 12.4, color: 'rgba(220,234,250,0.84)' });
    D.text(ctx, 'NLMS, adımı giriş enerjisiyle böldüğü için giriş seviyesinden bağımsız yakınsar (0 < μ_N < 2). Bu labda μ_N = 10·μ seçildi; sliders μ’yü değiştirir.', 40, 430, { size: 12.4, color: 'rgba(220,234,250,0.84)' });
    // durum çubuğu
    D.panel(ctx, 40, 448, 1200, 40, { fill: withAlpha(col, 0.07), stroke: withAlpha(col, 0.24), r: 10 });
    D.text(ctx, S.diverged ? '⚠ IRAKSAMA: μ kararlılık sınırını aştı — eğri taşıyor.' : (S.conv >= 0 ? `✓ Yakınsadı: n≈${S.conv}. örnekten sonra |w − w₀| < 0,15 kalıcı · son w = ${S.wfinal.toFixed(4)} · MSE tabanı ${db10(S.tail).toFixed(1)} dB` : `… Henüz yakınsamadı: 400 örnekte |w − w₀| > 0,15 · son w = ${S.wfinal.toFixed(4)} · MSE tabanı ${db10(S.tail).toFixed(1)} dB`), 56, 474, { size: 12.5, family: 'mono', weight: 600, color: S.diverged ? '#ff9c91' : S.conv >= 0 ? '#a7f3d0' : '#ffc266' });

    ro('ro-mode', state.mode.toUpperCase());
    ro('ro-mu', fmtNum(state.mu, 3));
    ro('ro-mse', `${db10(S.tail).toFixed(1)} dB`);
    ro('ro-w', S.wfinal.toFixed(4));
    ro('ro-conv', S.conv >= 0 ? `n ≈ ${S.conv}` : '—');
    ro('ro-stab', S.diverged ? '✕ IRAKSAK' : S.conv >= 0 ? '✓ YAKINSADI' : '… BEKLİYOR');
    void withAlpha; void TAU;
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
export { render };
