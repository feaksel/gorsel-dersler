// Lab 04 — Durum Uzayı Kutup Atama: 3 durumlu sistem, Ackermann ile K, başlangıç koşulu cevabı + faz portresi
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';
import { sPlane, poleMark, zeroMark, plotFrame, drawSeries, cursorLine, fmtTick } from './plotkit.js';
import { rk4, polyFromRoots, ackermann3, matSub, matVec, polyRoots, det3, transpose } from './calc.js';

export const PLANT = {
  A: [[0, 1, 0], [0, 0, 1], [-6, -11, -6]],
  B: [0, 0, 1],
  desc: 's³ + 6s² + 11s + 6 = (s+1)(s+2)(s+3) (kontrolör kanonik)',
};
const LW = 1280, LH = 520;

/** İstenen kutuplardan (ζ, ωn, p3) K kazancı, simülasyon ve ölçüler */
export function designPolePlace(zeta, wn, p3, x0 = [0.4, 0, 0], tEnd = 8, h = 0.004) {
  const disc = 1 - zeta * zeta;
  const desired = disc >= 0
    ? [{ re: -zeta * wn, im: wn * Math.sqrt(disc) }, -p3]
    : [{ re: -zeta * wn + wn * Math.sqrt(-disc) }, { re: -zeta * wn - wn * Math.sqrt(-disc) }, -p3];
  const { K, detW } = ackermann3(PLANT.A, PLANT.B, desired);
  const BK = PLANT.B.map((b, i) => K.map((k) => b * k)); // 3×3
  const Acl = matSub(PLANT.A, BK);
  const f = (t, x) => matVec(Acl, x);
  const out = rk4(f, x0, 0, tEnd, h, true);
  const ts = out.map((o) => o.t);
  const xs = out.map((o) => o.x);
  const us = xs.map((x) => -K.reduce((s, k, i) => s + k * x[i], 0));
  const x1 = xs.map((x) => x[0]);
  let settle = 0;
  const amp = Math.max(0.05, Math.abs(x0[0]) || 0.4);
  for (let i = x1.length - 1; i >= 0; i--) { if (Math.abs(x1[i]) > 0.02 * amp) { settle = i + 1 < x1.length ? ts[i + 1] : ts[ts.length - 1]; break; } }
  const uMax = Math.max(...us.map((u) => Math.abs(u)));
  // gerçek kapalı çevrim kutupları (doğrulama)
  const charP = polyFromRoots(desired);
  const roots = polyRoots(charP);
  return { zeta, wn, p3, desired, K, Acl, ts, xs, us, x1, settle, uMax, detW, charP, roots, x0: x0.slice() };
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Durum uzayı kutup atama laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-zeta', 'Baskın çift sönümü ζ', 0.05, 1, 0.02, 0.7, (v) => fmtNum(v, 2))}
      ${ctlSlider('r-wn', 'Doğal frekans ωn', 0.5, 4, 0.05, 2.0, (v) => `${fmtNum(v, 2)} rad/s`)}
      ${ctlSlider('r-p3', 'Gerçek kutup −p₃', 1, 10, 0.1, 4.0, (v) => `−${fmtNum(v, 1)}`)}
      ${ctlSeg('r-x0', 'Başlangıç koşulu x(0)', [
        { v: '0.4,0,0', l: 'x₁ = 0,4' }, { v: '0,0.4,0', l: 'x₂ = 0,4' }, { v: '0,0,0.4', l: 'x₃ = 0,4' },
      ], '0.4,0,0')}
      <div class="ctl"><div class="ctl-label">Hazır ayarlar</div>
        <div class="seg lab-quick" role="group" aria-label="Hazır kutup ayarları">
          <button type="button" data-pp="slow">Yavaş</button>
          <button type="button" data-pp="mid">Ölçülü</button>
          <button type="button" data-pp="fast">Hızlı</button>
        </div>
      </div>
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-k', l: 'K = [k₁ k₂ k₃]', big: true }, { id: 'ro-poles', l: 'Kapalı çevrim kutupları' }, { id: 'ro-settle', l: 'x₁ yerleşme (2%)' },
        { id: 'ro-umax', l: 'Tepe |u|' }, { id: 'ro-det', l: 'Kontrol edilebilirlik det Wc' }, { id: 'ro-freq', l: 'Salınım ω_d' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { zeta: 0.7, wn: 2.0, p3: 4.0, x0: [0.4, 0, 0] };
  bindRange(root, 'r-zeta', state, 'zeta', (v) => fmtNum(v, 2));
  bindRange(root, 'r-wn', state, 'wn', (v) => `${fmtNum(v, 2)} rad/s`);
  bindRange(root, 'r-p3', state, 'p3', (v) => `−${fmtNum(v, 1)}`);
  bindSeg(root, 'r-x0', state, 'x0', () => {}, (v) => v.split(',').map(Number));
  root.querySelector('input[type="range"]')?.setAttribute('aria-label', 'Sönüm oranı');
  const setSliders = () => {
    [['r-zeta', state.zeta], ['r-wn', state.wn], ['r-p3', state.p3]].forEach(([id, v]) => {
      const el = root.querySelector(`#${id}`); if (!el) return;
      el.value = String(v); el.dispatchEvent(new Event('input', { bubbles: true }));
    });
  };
  root.querySelectorAll('[data-pp]').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.pp === 'slow') Object.assign(state, { zeta: 0.9, wn: 1.2, p3: 2.5 });
    else if (b.dataset.pp === 'mid') Object.assign(state, { zeta: 0.7, wn: 2.0, p3: 4.0 });
    else Object.assign(state, { zeta: 0.6, wn: 3.2, p3: 6.0 });
    setSliders();
  }));

  let cacheKey = '', res = null;
  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  function draw(t) {
    prepare();
    labBg(ctx, '#60a5fa', '#b48cff');
    const accent = '#60a5fa', accent2 = '#b48cff', accent3 = '#5ad7e8', good = '#6ee7a8', warn = '#fbbf24', bad = '#ff7a8a';
    const key = `${state.zeta}|${state.wn}|${state.p3}|${state.x0.join(',')}`;
    if (key !== cacheKey) { cacheKey = key; res = designPolePlace(state.zeta, state.wn, state.p3, state.x0); }
    const R = res;
    const tEnd = 8;
    const xAbs = Math.max(0.25, ...R.xs.flat().map((v) => Math.abs(v)));
    const xLim = Math.ceil(Math.max(0.5, Math.min(3, xAbs * 1.25)) * 10) / 10;
    const uLim = Math.ceil(Math.max(1, Math.min(40, R.uMax * 1.15)));

    // ============ SOL: ZAMAN CEVABI ============
    const Lp = { x: 14, y: 12, w: 742, h: 494 };
    D.panel(ctx, Lp.x, Lp.y, Lp.w, Lp.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'BAŞLANGIÇ KOŞULU CEVABI  x(t)', Lp.x + 18, Lp.y + 25, { size: 11.5, family: 'mono', weight: 600, color: accent, ls: 1.2 });
    D.text(ctx, `x(0) = [${R.x0.map((v) => fmtNum(v, 1)).join(', ')}] · u = −Kx`, Lp.x + Lp.w - 18, Lp.y + 25, { size: 10.5, family: 'mono', color: 'rgba(208,224,244,0.55)', align: 'right' });
    const m1 = plotFrame(ctx, {
      x: Lp.x + 6, y: Lp.y + 34, w: Lp.w - 12, h: 240, tMin: 0, tMax: tEnd, yMin: -xLim, yMax: xLim,
      xTicks: 8, yTicks: 4, xLabel: 'zaman (sn)', yLabel: 'durumlar x₁, x₂, x₃', accent,
      padLeft: 48, padBottom: 22, fmtX: (v) => `${v}`, fmtY: (v) => fmtNum(v, 2),
    });
    D.line(ctx, m1.px0, m1.my(0), m1.px1, m1.my(0), { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
    const cols = [accent, accent2, accent3];
    ['x₁', 'x₂', 'x₃'].forEach((nm, i) => {
      drawSeries(ctx, R.ts.map((tt, k) => [tt, R.xs[k][i]]), m1, cols[i], 2.4, { glow: 8, maxPts: 700 });
      D.text(ctx, nm, m1.px1 - 10 - (2 - i) * 38, m1.py0 + 16, { size: 12, family: 'mono', weight: 600, color: cols[i], align: 'right' });
    });
    // yerleşme çizgisi
    if (R.settle > 0.01 && R.settle < tEnd) {
      D.line(ctx, m1.mx(R.settle), m1.py0, m1.mx(R.settle), m1.py1, { color: D.withAlpha(good, 0.45), lw: 1.2, dash: [3, 5] });
      D.text(ctx, `yerleşme ${fmtNum(R.settle, 2)} sn`, m1.mx(R.settle) + 6, m1.py0 + 14, { size: 10.5, family: 'mono', color: good });
    }
    // kontrol işareti
    const m2 = plotFrame(ctx, {
      x: Lp.x + 6, y: Lp.y + 286, w: Lp.w - 12, h: 196, tMin: 0, tMax: tEnd, yMin: -uLim, yMax: uLim,
      xTicks: 8, yTicks: 4, xLabel: 'zaman (sn)', yLabel: 'kontrol u(t)', accent: accent2,
      padLeft: 48, padBottom: 22, fmtX: (v) => `${v}`, fmtY: (v) => fmtNum(v, 0),
    });
    D.line(ctx, m2.px0, m2.my(0), m2.px1, m2.my(0), { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
    drawSeries(ctx, R.ts.map((tt, k) => [tt, R.us[k]]), m2, accent2, 2.3, { glow: 8, maxPts: 700 });
    // canlı tarama imleci (iki grafikte de)
    const tc = D.mod(t * 0.14, 1.1) * tEnd;
    cursorLine(ctx, m1, tc, { color: accent3 });
    cursorLine(ctx, m2, tc, { color: accent3, label: `u=${fmtNum(R.us[Math.min(R.us.length - 1, Math.round(tc / 0.004))], 2)}` });
    const idxC = Math.min(R.ts.length - 1, Math.round(tc / 0.004));
    [0, 1, 2].forEach((i) => D.glowDot(ctx, m1.mx(tc), m1.my(Math.max(-xLim, Math.min(xLim, R.xs[idxC][i]))), 4.4, cols[i], 14, 1));

    // ============ SAĞ ÜST: s-DÜZLEMİ ============
    const RP = { x: 770, y: 12, w: 496, h: 240 };
    D.panel(ctx, RP.x, RP.y, RP.w, RP.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'KUTUP HARİTASI — AÇIK vs KAPALI ÇEVRİM', RP.x + 18, RP.y + 23, { size: 11, family: 'mono', weight: 600, color: accent2, ls: 1.1 });
    const sp = sPlane(ctx, {
      x: RP.x + 12, y: RP.y + 34, w: RP.w - 24, h: RP.h - 46, reMin: -9, reMax: 3, imMin: -5, imMax: 5,
      accent: accent2, accent2: accent3, reTicks: [-8, -6, -4, -2, 2], imTicks: [-4, -2, 2, 4], label: 's-düzlemi',
    });
    [-1, -2, -3].forEach((re) => poleMark(ctx, sp.mx(re), sp.my(0), '#f5f8fd', 6.5, { label: fmtTick(re), labelDy: 18 }));
    R.roots.filter((z) => z.im >= -1e-6).forEach((z) => {
      zeroMark(ctx, sp.mx(z.re), sp.my(z.im), good, 7, { glow: 12 });
      D.circle(ctx, sp.mx(z.re), sp.my(z.im), 12 + 1.5 * Math.sin(t * 2.2), { stroke: D.withAlpha(good, 0.45), lw: 1.2 });
    });
    D.text(ctx, '× açık çevrim   ○ hedef kapalı çevrim', RP.x + RP.w - 24, RP.y + RP.h - 14, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.66)', align: 'right' });

    // ============ SAĞ ALT: FAZ PORTRESİ ============
    const FP = { x: 770, y: 262, w: 496, h: 244 };
    D.panel(ctx, FP.x, FP.y, FP.w, FP.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'FAZ PORTRESİ  x₂ / x₁', FP.x + 18, FP.y + 23, { size: 11, family: 'mono', weight: 600, color: accent3, ls: 1.1 });
    D.text(ctx, `${PLANT.desc}`, FP.x + FP.w - 16, FP.y + 23, { size: 9.4, family: 'mono', color: 'rgba(208,224,244,0.46)', align: 'right' });
    const pxAbs = Math.max(0.15, ...R.xs.map((x) => Math.abs(x[0])));
    const pyAbs = Math.max(0.15, ...R.xs.map((x) => Math.abs(x[1])));
    const fx = Math.ceil(pxAbs * 1.2 * 10) / 10, fy = Math.ceil(pyAbs * 1.2 * 10) / 10;
    const mf = plotFrame(ctx, {
      x: FP.x + 6, y: FP.y + 32, w: FP.w - 12, h: FP.h - 38, tMin: -fx, tMax: fx, yMin: -fy, yMax: fy,
      xTicks: 4, yTicks: 4, xLabel: 'x₁', yLabel: 'x₂', accent: accent3, padLeft: 46, padBottom: 22,
      fmtX: (v) => fmtNum(v, 2), fmtY: (v) => fmtNum(v, 2),
    });
    D.line(ctx, mf.px0, mf.my(0), mf.px1, mf.my(0), { color: 'rgba(255,255,255,0.18)', lw: 1.1 });
    D.line(ctx, mf.mx(0), mf.py0, mf.mx(0), mf.py1, { color: 'rgba(255,255,255,0.18)', lw: 1.1 });
    drawSeries(ctx, R.ts.map((tt, k) => [R.xs[k][0], R.xs[k][1]]), mf, accent3, 2.3, { glow: 10, maxPts: 800 });
    // yörünge üzerinde dolaşan top (sürekli hareket)
    const frac = D.mod(t * 0.12, 1);
    const di = Math.min(R.ts.length - 1, Math.round(frac * (R.ts.length - 1)));
    D.glowDot(ctx, mf.mx(R.xs[di][0]), mf.my(R.xs[di][1]), 5, '#ffffff', 16, 1);
    D.glowDot(ctx, mf.mx(R.xs[di][0]), mf.my(R.xs[di][1]), 2.4, accent3, 10, 1);
    D.circle(ctx, mf.mx(R.xs[0][0]), mf.my(R.xs[0][1]), 5, { fill: accent, stroke: '#fff', lw: 1.2 });
    D.text(ctx, 'x(0)', mf.mx(R.xs[0][0]) + 8, mf.my(R.xs[0][1]) - 8, { size: 10.5, family: 'mono', weight: 600, color: accent });

    // Readouts
    const Kstr = `[${R.K.map((v) => fmtNum(v, 2)).join('  ')}]`;
    ro('ro-k', Kstr);
    ro('ro-poles', R.roots.filter((z) => z.im > -1e-6).map((z) => (Math.abs(z.im) < 1e-4 ? fmtTick(z.re) : `${fmtNum(z.re, 2)}±j${fmtNum(z.im, 2)}`)).join('  '));
    ro('ro-settle', `${fmtNum(R.settle, 2)} sn`);
    ro('ro-umax', fmtNum(R.uMax, 2));
    ro('ro-det', fmtNum(R.detW, 2));
    const wd = state.zeta < 1 ? state.wn * Math.sqrt(1 - state.zeta * state.zeta) : 0;
    ro('ro-freq', wd > 0.01 ? `${fmtNum(wd, 2)} rad/s` : 'aşırı sönümlü (0)');
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
