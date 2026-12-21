// Lab 03 — Tamamlayıcı Filtre: ivmeölçer + jiroskop + manyetometre, alçak/yüksek geçiren birleşimi
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlToggle, readoutHtml, labTip, bindRange, bindToggle, setRO, fmtNum, makeGauss } from './common.js';

const DT = 0.01, T_SIM = 30, N = Math.round(T_SIM / DT);

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Tamamlayıcı filtre laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-alpha', 'Ağırlık katsayısı α', 0.8, 0.995, 0.005, 0.98, (v) => fmtNum(v, 3))}
      ${ctlSlider('r-bias', 'Jiroskop bias', 0, 2, 0.05, 0.4, (v) => `${fmtNum(v, 2)} °/s`)}
      ${ctlSlider('r-acc', 'İvmeölçer gürültüsü σ', 0, 6, 0.25, 2.5, (v) => `${fmtNum(v, 2)} °`)}
      ${ctlToggle('t-mag', 'Manyetik bozulma', false, 'Yaw kanalında ±22° bozulma')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-alpha', l: 'α' }, { id: 'ro-tau', l: 'Zaman sabiti τ' }, { id: 'ro-fc', l: 'Kesim frekansı f_c' },
        { id: 'ro-rmse', l: 'Roll RMSE (filtre)', big: true }, { id: 'ro-gyro', l: 'Gyro-only son hata' }, { id: 'ro-yaw', l: 'Yaw RMSE (filtre)' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { alpha: 0.98, bias: 0.4, accNoise: 2.5, magDist: false };
  bindRange(root, 'r-alpha', state, 'alpha', (v) => fmtNum(v, 3));
  bindRange(root, 'r-bias', state, 'bias', (v) => `${fmtNum(v, 2)} °/s`);
  bindRange(root, 'r-acc', state, 'accNoise', (v) => `${fmtNum(v, 2)} °`);
  bindToggle(root, 't-mag', state, 'magDist');

  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  function simulate() {
    const alpha = state.alpha;
    const g = makeGauss(77123);
    const rollTrue = new Float64Array(N + 1), rollAcc = new Float64Array(N + 1), rollGyro = new Float64Array(N + 1), rollFused = new Float64Array(N + 1);
    const yawTrue = new Float64Array(N + 1), yawMag = new Float64Array(N + 1), yawFused = new Float64Array(N + 1);
    let gyroInt = 0, fused = 0, yawGyroInt = 0, yawF = 0;
    let seFused = 0, seGyro = 0, seAcc = 0, seYaw = 0, accSq = 0;
    for (let k = 0; k <= N; k++) {
      const t = k * DT;
      const th = 22 * Math.sin(0.5 * t) + 8 * Math.sin(1.7 * t);
      const omega = 11 * Math.cos(0.5 * t) + 13.6 * Math.cos(1.7 * t);
      const yT = 30 * Math.sin(0.18 * t);
      const omegaYaw = 30 * 0.18 * Math.cos(0.18 * t);
      const accMeas = th + g(0, state.accNoise);
      const gyroMeas = omega + state.bias + g(0, 0.6);
      const magMeas = yT + g(0, 2.0) + (state.magDist ? 22 * Math.sin(0.45 * t + 0.5) + 8 * Math.sin(1.1 * t) : 0);
      if (k === 0) {
        fused = accMeas; gyroInt = 0; yawF = magMeas; yawGyroInt = 0;
      } else {
        gyroInt += gyroMeas * DT;
        fused = alpha * (fused + gyroMeas * DT) + (1 - alpha) * accMeas;
        yawGyroInt += (omegaYaw + 0.25 + g(0, 0.35)) * DT; // yaw jiroskobu (bias sabit bileşenli)
        yawF = alpha * (yawF + (omegaYaw + 0.25 + 0) * DT) + (1 - alpha) * magMeas;
      }
      rollTrue[k] = th; rollAcc[k] = accMeas; rollGyro[k] = gyroInt; rollFused[k] = fused;
      yawTrue[k] = yT; yawMag[k] = magMeas; yawFused[k] = yawF;
      seFused += (fused - th) ** 2; seGyro += (gyroInt - th) ** 2; seAcc += (accMeas - th) ** 2; accSq += accMeas ** 2;
      seYaw += (yawF - yT) ** 2;
    }
    const tau = (alpha * DT) / (1 - alpha);
    const fc = 1 / (2 * Math.PI * tau);
    return {
      alpha, tau, fc,
      rollTrue, rollAcc, rollGyro, rollFused, yawTrue, yawMag, yawFused,
      rmseFused: Math.sqrt(seFused / (N + 1)), rmseGyro: Math.sqrt(seGyro / (N + 1)),
      rmseAcc: Math.sqrt(seAcc / (N + 1)), gyroFinal: rollGyro[N] - rollTrue[N],
      rmseYaw: Math.sqrt(seYaw / (N + 1)),
    };
  }

  let sim = simulate();
  for (const id of ['r-alpha', 'r-bias', 'r-acc', 't-mag']) {
    const el = root.querySelector(`#${id}`);
    if (el) el.addEventListener(el.type === 'range' ? 'input' : 'click', () => { sim = simulate(); });
  }

  const H_LOW = (f, alpha) => {
    const w = 2 * Math.PI * f * DT;
    return (1 - alpha) / Math.sqrt(1 + alpha * alpha - 2 * alpha * Math.cos(w));
  };
  const H_HIGH = (f, alpha) => {
    const w = 2 * Math.PI * f * DT;
    const re = Math.cos(w), im = Math.sin(w);
    const den = 1 - 2 * alpha * re + alpha * alpha;
    // H_low = (1−a)/(1−a e^{-jw}); H_high = 1 − H_low
    const lRe = ((1 - alpha) * (1 - alpha * re)) / den;
    const lIm = -((1 - alpha) * (alpha * im)) / den;
    return Math.hypot(1 - lRe, -lIm);
  };
  const FREQS = Array.from({ length: 140 }, (_, i) => 0.03 * Math.pow(20 / 0.03, i / 139));

  function draw(t) {
    prepare();
    labBg(ctx, '#818cf8', '#5ad7e8');
    const accent = '#c084fc', accent2 = '#5ad7e8', gold = '#fbbf24', green = '#34d399', red = '#fb7185', indigo = '#818cf8', dim = 'rgba(206,222,244,.52)';
    const cur = Math.floor(((t * 0.075 + 0.42) % 1) * (N - 40)) + 40;
    const curT = cur * DT;
    ro('ro-alpha', fmtNum(sim.alpha, 3));
    ro('ro-tau', `${fmtNum(sim.tau, 2)} s`);
    ro('ro-fc', `${fmtNum(sim.fc, 3)} Hz`);
    ro('ro-rmse', `${fmtNum(sim.rmseFused, 2)}°`);
    ro('ro-gyro', `${sim.gyroFinal >= 0 ? '+' : ''}${fmtNum(sim.gyroFinal, 2)}°`);
    ro('ro-yaw', `${fmtNum(sim.rmseYaw, 2)}°`);

    // ============ SOL: ROLL ZAMAN GRAFİĞİ ============
    const L = { x: 18, y: 14, w: 556, h: 492 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'ROLL: ÖLÇÜMLER VE FİLTRELENMİŞ TUTUM', L.x + 22, L.y + 28, { size: 11, family: 'mono', weight: 600, color: accent, ls: 1.2 });
    const gx = L.x + 52, gy = L.y + 72, gw = L.w - 78, gh = 300;
    const yMax = 38;
    const px = (sec) => gx + (sec / T_SIM) * gw;
    const py = (val) => gy + gh / 2 - (val / yMax) * (gh / 2);
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,.055)'; ctx.lineWidth = 1;
    for (let k = 1; k <= 4; k++) { const yy = gy + (gh * k) / 5; ctx.beginPath(); ctx.moveTo(gx, yy); ctx.lineTo(gx + gw, yy); ctx.stroke(); }
    for (let k = 1; k <= 5; k++) { const xx = gx + (gw * k) / 6; ctx.beginPath(); ctx.moveTo(xx, gy); ctx.lineTo(xx, gy + gh); ctx.stroke(); }
    ctx.restore();
    D.line(ctx, gx, py(0), gx + gw, py(0), { color: 'rgba(255,255,255,.2)', lw: 1.2 });
    D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,.26)', lw: 1.3 });
    [-30, 0, 30].forEach((v) => D.text(ctx, `${v}°`, gx - 10, py(v) + 3, { size: 10, family: 'mono', color: dim, align: 'right' }));
    [0, 5, 10, 15, 20, 25, 30].forEach((s) => D.text(ctx, `${s}s`, px(s), gy + gh + 18, { size: 10, family: 'mono', color: dim, align: 'center' }));
    // ivmeölçer noktaları (seyrek)
    ctx.save();
    for (let k = 0; k <= cur; k += 12) D.circle(ctx, px(k * DT), py(D.clamp(sim.rollAcc[k], -yMax, yMax)), 1.7, { fill: D.withAlpha(gold, 0.5) });
    ctx.restore();
    const line = (arr, col, lw, dash = null, alpha = 1, until = cur) => {
      const pts = [];
      const step = 8;
      for (let k = 0; k <= until; k += step) pts.push([px(k * DT), py(D.clamp(arr[k], -yMax, yMax))]);
      pts.push([px(until * DT), py(D.clamp(arr[until], -yMax, yMax))]);
      D.polygon(ctx, pts, { stroke: col, lw, closed: false, dash, alpha });
    };
    line(sim.rollGyro, D.withAlpha(gold, 0.9), 1.7, [5, 5]);
    line(sim.rollTrue, '#f4f8fd', 2.1);
    line(sim.rollFused, accent, 2.9);
    // imleç
    D.line(ctx, px(curT), gy, px(curT), gy + gh, { color: 'rgba(255,255,255,.18)', lw: 1.2 });
    D.glowDot(ctx, px(curT), py(D.clamp(sim.rollFused[cur], -yMax, yMax)), 4.6, accent, 14, 1);
    D.glowDot(ctx, px(curT), py(D.clamp(sim.rollTrue[cur], -yMax, yMax)), 3.6, '#ffffff', 10, 1);
    // efsane (2×2 düzen)
    const legend = [
      ['gerçek roll', '#f4f8fd', null, L.x + 22, L.y + 394],
      ['tamamlayıcı filtre', accent, null, L.x + 280, L.y + 394],
      ['jiroskop entegrasyonu', gold, [4, 4], L.x + 22, L.y + 410],
      ['ivmeölçer ölçümü', gold, 'dot', L.x + 280, L.y + 410],
    ];
    legend.forEach(([lb, col, dash, lx, ly]) => {
      if (dash === 'dot') { D.circle(ctx, lx + 5, ly - 3, 2.5, { fill: D.withAlpha(col, 0.7) }); }
      else D.line(ctx, lx, ly - 3, lx + 18, ly - 3, { color: col, lw: 2.4, dash });
      D.text(ctx, lb, lx + 24, ly, { size: 9.8, family: 'mono', color: 'rgba(222,234,248,.76)' });
    });
    D.panel(ctx, L.x + 20, L.y + 418, L.w - 40, 58, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.07)', r: 11 });
    D.text(ctx, 'θ̂(k) = α·(θ̂(k−1) + ω(k)·Δt) + (1 − α)·θacc(k)', L.x + 34, L.y + 442, { size: 11.4, family: 'mono', weight: 600, color: '#eef4fd' });
    D.text(ctx, `α = ${fmtNum(sim.alpha, 3)} · τ = αΔt/(1−α) = ${fmtNum(sim.tau, 2)} s · f_c ≈ 1/(2πτ) = ${fmtNum(sim.fc, 3)} Hz`, L.x + 34, L.y + 463, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,.58)' });

    // ============ SAĞ ÜST: FREKANS YANITI ============
    const RT = { x: 588, y: 14, w: 674, h: 238 };
    D.panel(ctx, RT.x, RT.y, RT.w, RT.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'FREKANS YANITI — ALÇAK / YÜKSEK GEÇİREN BİRLEŞİMİ', RT.x + 22, RT.y + 26, { size: 11, family: 'mono', weight: 600, color: accent2, ls: 1.05 });
    const fx = RT.x + 58, fy = RT.y + 58, fw = 360, fh = 128;
    const fMin = 0.03, fMax = 20;
    const fxp = (f) => fx + (Math.log10(f / fMin) / Math.log10(fMax / fMin)) * fw;
    const fyp = (m) => fy + fh - D.clamp(m, 0, 1.05) * fh;
    D.line(ctx, fx, fy + fh, fx + fw + 6, fy + fh, { color: 'rgba(255,255,255,.26)', lw: 1.3 });
    D.line(ctx, fx, fy - 4, fx, fy + fh, { color: 'rgba(255,255,255,.26)', lw: 1.3 });
    [0.1, 1, 10].forEach((f) => {
      D.line(ctx, fxp(f), fy, fxp(f), fy + fh, { color: 'rgba(255,255,255,.07)', lw: 1 });
      D.text(ctx, `${f}`, fxp(f), fy + fh + 16, { size: 9.8, family: 'mono', color: dim, align: 'center' });
    });
    [0, 0.5, 1].forEach((m) => D.text(ctx, `${m}`, fx - 8, fyp(m) + 3, { size: 9.8, family: 'mono', color: dim, align: 'right' }));
    D.text(ctx, 'frekans (Hz, log)', fx + fw + 4, fy + fh + 30, { size: 9.8, family: 'mono', color: dim, align: 'right' });
    D.text(ctx, '|H|', fx - 8, fy - 10, { size: 9.8, family: 'mono', color: dim });
    const lowPts = FREQS.map((f) => [fxp(f), fyp(H_LOW(f, sim.alpha))]);
    const highPts = FREQS.map((f) => [fxp(f), fyp(H_HIGH(f, sim.alpha))]);
    D.line(ctx, fx, fyp(1), fx + fw, fyp(1), { color: 'rgba(255,255,255,.16)', lw: 1, dash: [3, 5] });
    D.polygon(ctx, lowPts, { stroke: accent2, lw: 2.4, closed: false });
    D.polygon(ctx, highPts, { stroke: accent, lw: 2.4, closed: false });
    const fcv = fxp(D.clamp(sim.fc, fMin, fMax));
    D.line(ctx, fcv, fy, fcv, fy + fh, { color: D.withAlpha(gold, 0.6), lw: 1.3, dash: [4, 4] });
    D.text(ctx, `f_c ${fmtNum(sim.fc, 2)} Hz`, fcv, fy - 4, { size: 9.8, family: 'mono', weight: 600, color: gold, align: 'center' });
    D.line(ctx, RT.x + 444, RT.y + 76, RT.x + 462, RT.y + 76, { color: accent2, lw: 2.4 });
    D.text(ctx, 'alçak geçiren: ivme/mag', RT.x + 468, RT.y + 80, { size: 10, family: 'mono', color: 'rgba(222,234,248,.76)' });
    D.line(ctx, RT.x + 444, RT.y + 100, RT.x + 462, RT.y + 100, { color: accent, lw: 2.4 });
    D.text(ctx, 'yüksek geçiren: jiroskop', RT.x + 468, RT.y + 104, { size: 10, family: 'mono', color: 'rgba(222,234,248,.76)' });
    const kx = RT.x + 444;
    D.panel(ctx, kx, RT.y + 122, RT.w - 466, 98, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.07)', r: 11 });
    D.text(ctx, `α = ${fmtNum(sim.alpha, 3)}`, kx + 14, RT.y + 146, { size: 15, family: 'mono', weight: 600, color: '#f6f9fd' });
    D.text(ctx, `τ = ${fmtNum(sim.tau, 2)} s`, kx + 14, RT.y + 170, { size: 12.4, family: 'mono', color: accent });
    D.text(ctx, `f_c ≈ ${fmtNum(sim.fc, 3)} Hz`, kx + 14, RT.y + 192, { size: 12.4, family: 'mono', color: accent2 });
    D.text(ctx, 'α↑ → τ↑, f_c↓ (jiroskopa güven)', kx + 14, RT.y + 211, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,.52)' });

    // ============ SAĞ ALT: YAW KANALI ============
    const RB = { x: 588, y: 264, w: 674, h: 242 };
    D.panel(ctx, RB.x, RB.y, RB.w, RB.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'YAW: MANYETOMETRE + JİROSKOP', RB.x + 22, RB.y + 26, { size: 11, family: 'mono', weight: 600, color: accent, ls: 1.1 });
    const yx = RB.x + 56, yy = RB.y + 58, yw = 320, yh = 122;
    const yPx = (sec) => yx + (sec / T_SIM) * yw;
    const yPy = (val) => yy + yh / 2 - (D.clamp(val, -48, 48) / 48) * (yh / 2);
    D.line(ctx, yx, yPy(0), yx + yw, yPy(0), { color: 'rgba(255,255,255,.18)', lw: 1.2 });
    D.line(ctx, yx, yy, yx, yy + yh, { color: 'rgba(255,255,255,.26)', lw: 1.3 });
    D.line(ctx, yx, yy + yh, yx + yw + 4, yy + yh, { color: 'rgba(255,255,255,.26)', lw: 1.3 });
    D.text(ctx, '±48°', yx - 8, yy + 10, { size: 9.8, family: 'mono', color: dim, align: 'right' });
    D.text(ctx, '0°', yx - 8, yPy(0) + 3, { size: 9.8, family: 'mono', color: dim, align: 'right' });
    [0, 10, 20, 30].forEach((s) => D.text(ctx, `${s}s`, yPx(s), yy + yh + 16, { size: 9.8, family: 'mono', color: dim, align: s === 0 ? 'left' : s === 30 ? 'right' : 'center' }));
    const sample = (arr, col, lw, dash = null, alpha = 1) => {
      const pts = [];
      for (let k = 0; k <= cur; k += 8) pts.push([yPx(k * DT), yPy(arr[k])]);
      pts.push([yPx(curT), yPy(arr[cur])]);
      D.polygon(ctx, pts, { stroke: col, lw, closed: false, dash, alpha });
    };
    sample(sim.yawMag, D.withAlpha(gold, 0.7), 1.5, [4, 4]);
    sample(sim.yawTrue, '#f4f8fd', 1.9);
    sample(sim.yawFused, accent2, 2.7);
    D.line(ctx, yPx(curT), yy, yPx(curT), yy + yh, { color: 'rgba(255,255,255,.16)', lw: 1 });
    D.text(ctx, 'gerçek yaw', RB.x + 56, RB.y + 222, { size: 10, family: 'mono', color: '#f4f8fd' });
    D.text(ctx, 'filtre (gyro + mag)', RB.x + 138, RB.y + 222, { size: 10, family: 'mono', color: accent2 });
    D.text(ctx, state.magDist ? 'mag (bozulmalı)' : 'mag ölçümü', RB.x + 292, RB.y + 222, { size: 10, family: 'mono', color: gold });
    // sağ metrik kutusu
    D.panel(ctx, RB.x + 408, RB.y + 46, RB.w - 430, 178, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.07)', r: 12 });
    const mx = RB.x + 424;
    D.text(ctx, 'HATA KARŞILAŞTIRMASI (30 s)', mx, RB.y + 68, { size: 9.6, family: 'mono', weight: 600, color: accent2, ls: 0.7 });
    const rows = [
      ['Tamamlayıcı filtre', `${fmtNum(sim.rmseFused, 2)}°`, green],
      ['Yalnız jiroskop (bias)', `${fmtNum(Math.abs(sim.gyroFinal), 2)}°`, gold],
      ['Yalnız ivmeölçer (gür.)', `${fmtNum(sim.rmseAcc, 2)}°`, red],
      ['Yaw (gyro + mag)', `${fmtNum(sim.rmseYaw, 2)}°`, accent],
    ];
    rows.forEach(([lb, val, col], i) => {
      const ry = RB.y + 94 + i * 30;
      D.text(ctx, lb, mx, ry, { size: 9.8, family: 'mono', color: 'rgba(220,232,247,.72)' });
      D.text(ctx, val, RB.x + RB.w - 40, ry, { size: 11.4, family: 'mono', weight: 600, color: col, align: 'right' });
    });
    D.text(ctx, state.magDist ? '⚠ manyetik bozulma açık' : 'manyetik bozulma kapalı', mx, RB.y + 214, { size: 9.8, family: 'mono', color: state.magDist ? '#fda4af' : 'rgba(206,222,244,.5)' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
