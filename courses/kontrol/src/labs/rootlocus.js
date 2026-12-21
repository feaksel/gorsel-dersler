// Lab 02 — Kök Yer Eğrisi Sürükleme: kutupları/sıfırları fareyle taşı, kazancı değiştir
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, readoutHtml, labTip, bindRange, setRO, fmtNum } from './common.js';
import { sPlane, poleMark, zeroMark, plotFrame, drawSeries, cursorLine, fmtTick } from './plotkit.js';
import { polyFromRoots, polyRoots, polyMul, polyDeriv, polyAdd, rootLocusAt, criticalGain, tfStep, damping } from './calc.js';

const PRESETS = {
  base: { poles: [[0, 0], [-2, 0], [-4, 0]], zeros: [], k: 20, kMax: 80 },
  double: { poles: [[-1, 0], [-1, 0]], zeros: [[-3, 0]], k: 2, kMax: 12 },
  unstable: { poles: [[0, 0], [1, 0]], zeros: [[-2, 0]], k: 4, kMax: 14 },
  two: { poles: [[0, 0], [-2, 0]], zeros: [], k: 4, kMax: 30 },
};
const RE_MIN = -7, RE_MAX = 3, IM_MIN = -5, IM_MAX = 5;
const LW = 1280, LH = 520;

function clonePreset(key) {
  const p = PRESETS[key] || PRESETS.base;
  return { key, poles: p.poles.map((q) => q.slice()), zeros: p.zeros.map((q) => q.slice()), kFrac: p.k / p.kMax, kMax: p.kMax, curK: p.k };
}
const N = (zs) => (zs.length ? polyFromRoots(zs.map((z) => ({ re: z[0], im: z[1] }))) : [1]);
const Den = (ps) => polyFromRoots(ps.map((p) => ({ re: p[0], im: p[1] })));

function polySub(a, b) {
  const n = Math.max(a.length, b.length);
  return Array.from({ length: n }, (_, i) => (a[i] ?? 0) - (b[i] ?? 0));
}

function computeLocus(Np, Dp, kMax) {
  const n = Dp.length - 1;
  const steps = 150;
  const branches = Array.from({ length: n }, () => []);
  let prev = rootLocusAt(Np, Dp, 0);
  // başlangıç köklerini sırala (gerçek eksen soldan sağa, sonra im)
  prev = prev.slice().sort((a, b) => a.im - b.im || a.re - b.re);
  const firstK = 0;
  prev.forEach((r, i) => branches[i].push([r.re, r.im]));
  for (let i = 1; i <= steps; i++) {
    const K = Math.pow(i / steps, 1.9) * kMax;
    const rr = rootLocusAt(Np, Dp, K).slice();
    const used = new Array(rr.length).fill(false);
    const next = new Array(n);
    // açgözlü en yakın eşleme
    for (let b = 0; b < n; b++) {
      let best = -1, bd = Infinity;
      for (let j = 0; j < rr.length; j++) {
        if (used[j]) continue;
        const d = Math.hypot(rr[j].re - prev[b].re, rr[j].im - prev[b].im);
        if (d < bd) { bd = d; best = j; }
      }
      used[best] = true; next[b] = rr[best];
    }
    next.forEach((r, b) => branches[b].push([r.re, r.im]));
    prev = next;
  }
  return branches;
}

function breakaway(Np, Dp) {
  const dD = polyDeriv(Dp), dN = polyDeriv(Np);
  const p = polySub(polyMul(dD, Np), polyMul(Dp, dN));
  if (p.length <= 1) return [];
  const rr = polyRoots(p).filter((z) => Math.abs(z.im) < 1e-5 && z.re > RE_MIN && z.re < RE_MAX);
  return rr.map((z) => {
    const nv = Np.reduce((acc, k) => acc * z.re + k, 0);
    const dv = Dp.reduce((acc, k) => acc * z.re + k, 0);
    return { x: z.re, K: Math.abs(nv) > 1e-9 ? -dv / nv : Infinity };
  }).filter((b) => b.K > 1e-6);
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Kök yer eğrisi sürükleme laboratuvarı"></canvas></div>
    <div class="lab-controls">
      <div class="ctl wide"><div class="ctl-label">Hazır sistemler</div>
        <div class="seg lab-quick" role="group" aria-label="Hazır kök yer eğrisi sistemleri">
          <button type="button" data-preset="base" class="active">s(s+2)(s+4)</button>
          <button type="button" data-preset="double">İkiz kutup + sıfır</button>
          <button type="button" data-preset="unstable">Kararsız kutup + sıfır</button>
          <button type="button" data-preset="two">s(s+2)</button>
        </div>
      </div>
      ${ctlSlider('r-k', 'Kazanç K', 0, 100, 0.5, 25, (v) => fmtNum((v / 100) * 80, 2))}
      <div class="ctl"><div class="ctl-label">Kutup / sıfır ekle</div>
        <div class="seg lab-quick" role="group" aria-label="Kutup veya sıfır ekle">
          <button type="button" data-add="pole">+ Kutup</button>
          <button type="button" data-add="zero">+ Sıfır</button>
        </div>
      </div>
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-k', l: 'Kazanç K', big: true }, { id: 'ro-kcrit', l: 'Kritik kazanç', big: true }, { id: 'ro-wc', l: 'Sanal eksen ω' },
        { id: 'ro-poles', l: 'Kapalı çevrim kutupları' }, { id: 'ro-zeta', l: 'Baskın ζ' }, { id: 'ro-break', l: 'Ayrılma noktası' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = clonePreset('base');
  let locus = null, cacheKey = '';
  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  const kInput = root.querySelector('#r-k');
  const kVal = root.querySelector('[data-val="r-k"]');
  const syncK = () => {
    kInput.value = String(state.kFrac * 100);
    kInput.style.setProperty('--fill', `${state.kFrac * 100}%`);
    if (kVal) kVal.textContent = fmtNum(state.kFrac * state.kMax, 2);
    state.curK = state.kFrac * state.kMax;
  };
  kInput.min = '0'; kInput.max = '100'; kInput.step = '0.5';
  kInput.addEventListener('input', () => { state.kFrac = Number(kInput.value) / 100; state.curK = state.kFrac * state.kMax; if (kVal) kVal.textContent = fmtNum(state.curK, 2); kInput.style.setProperty('--fill', `${state.kFrac * 100}%`); });
  // bindRange kullanmıyoruz: K sürgüsü 0–100 yüzdesini kMax ile ölçekler (klon gerekmez)
  root.querySelectorAll('.seg [data-preset]').forEach((b) => b.addEventListener('click', () => {
    const key = b.dataset.preset;
    const p = clonePreset(key);
    Object.assign(state, p);
    root.querySelectorAll('.seg [data-preset]').forEach((x) => x.classList.toggle('active', x === b));
    syncK(); cacheKey = '';
  }));
  root.querySelectorAll('.seg [data-add]').forEach((b) => b.addEventListener('click', () => {
    const kind = b.dataset.add;
    const list = kind === 'pole' ? state.poles : state.zeros;
    if (list.length >= (kind === 'pole' ? 5 : 3)) return;
    const spots = kind === 'pole' ? [-0.6, -3.2, -1.5, -5.0] : [-1.2, -2.5, -0.5];
    let spot = spots[list.length % spots.length];
    while (list.some((q) => Math.abs(q[0] - spot) < 0.25 && Math.abs(q[1]) < 0.1)) spot -= 0.35;
    list.push([spot, 0]);
    cacheKey = '';
  }));
  syncK();

  // ---- Fare ile sürükleme ----
  const canvas = root.querySelector('#lab-canvas');
  let drag = null;
  const toPlane = (ev) => {
    const r = canvas.getBoundingClientRect();
    const x = ((ev.clientX - r.left) / r.width) * LW, y = ((ev.clientY - r.top) / r.height) * LH;
    const re = RE_MIN + ((x - 14) / (778 - 14)) * (RE_MAX - RE_MIN);
    const im = IM_MAX - ((y - 12) / (504 - 12)) * (IM_MAX - IM_MIN);
    return { re, im };
  };
  const hitTest = (pt) => {
    let best = null, bd = 0.34;
    const check = (list, kind) => list.forEach((q, i) => {
      const d = Math.hypot(q[0] - pt.re, q[1] - pt.im);
      if (d < bd) { bd = d; best = { kind, index: i }; }
    });
    check(state.zeros, 'zero'); check(state.poles, 'pole');
    return best;
  };
  canvas.addEventListener('pointerdown', (ev) => {
    if (ev.button !== undefined && ev.button !== 0) return;
    const pt = toPlane(ev);
    const hit = hitTest(pt);
    if (!hit) return;
    drag = hit;
    try { canvas.setPointerCapture(ev.pointerId); } catch { /* */ }
    ev.preventDefault();
  });
  canvas.addEventListener('pointermove', (ev) => {
    const pt = toPlane(ev);
    if (!drag) {
      canvas.style.cursor = hitTest(pt) ? 'grab' : 'default';
      return;
    }
    const list = drag.kind === 'pole' ? state.poles : state.zeros;
    const re = Math.max(RE_MIN + 0.25, Math.min(RE_MAX - 0.25, pt.re));
    const im = Math.abs(pt.im) < 0.3 ? 0 : Math.max(IM_MIN + 0.3, Math.min(IM_MAX - 0.3, pt.im));
    list[drag.index] = [Math.round(re * 20) / 20, Math.round(im * 20) / 20];
    cacheKey = ''; canvas.style.cursor = 'grabbing';
  });
  const endDrag = (ev) => { drag = null; canvas.style.cursor = 'default'; try { canvas.releasePointerCapture(ev.pointerId); } catch { /* */ } };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  function draw(t) {
    prepare();
    labBg(ctx, '#f472b6', '#b48cff');
    const accent = '#f472b6', accent2 = '#5ad7e8', accent3 = '#b48cff', good = '#6ee7a8', warn = '#fbbf24', bad = '#ff7a8a';
    const Np = N(state.zeros), Dp = Den(state.poles);
    const openPoles = state.poles.map((p) => ({ re: p[0], im: p[1] }));
    const openZeros = state.zeros.map((z) => ({ re: z[0], im: z[1] }));
    const key = JSON.stringify([state.poles, state.zeros, state.kMax]);
    if (key !== cacheKey) {
      cacheKey = key;
      locus = computeLocus(Np, Dp, state.kMax);
      state.kCrit = criticalGain(Np, Dp, 2000, 1200);
      state.breaks = breakaway(Np, Dp);
    }
    const K = state.curK;
    const Kc = state.kCrit.K;
    const closed = rootLocusAt(Np, Dp, K);
    const stable = closed.every((z) => z.re < -1e-6);

    // ---- s-düzlemi ----
    const sp = sPlane(ctx, {
      x: 14, y: 12, w: 764, h: 494, reMin: RE_MIN, reMax: RE_MAX, imMin: IM_MIN, imMax: IM_MAX,
      accent: accent3, accent2,
      reTicks: [-7, -6, -5, -4, -3, -2, -1, 1, 2, 3], imTicks: [-4, -2, 2, 4], label: 's-düzlemi · kök yer eğrisi',
    });
    // Dallar
    ctx.save();
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    locus.forEach((br, b) => {
      const col = [accent2, accent, accent3, good, warn, '#93c5fd'][b % 6];
      ctx.beginPath();
      br.forEach((p, i) => { const X = sp.mx(p[0]), Y = sp.my(p[1]); if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); });
      ctx.strokeStyle = D.withAlpha(col, 0.72); ctx.lineWidth = 2.4; ctx.shadowColor = col; ctx.shadowBlur = 10; ctx.stroke();
    });
    ctx.restore();
    // Hareketli enerji noktaları (dallar boyunca akan)
    locus.forEach((br, b) => {
      const u = D.mod(t * 0.1 + b * 0.21, 1);
      const idx = Math.min(br.length - 1, Math.floor(u * (br.length - 1)));
      const p = br[idx];
      D.glowDot(ctx, sp.mx(p[0]), sp.my(p[1]), 2.6, '#ffffff', 10, 0.55 * Math.min(1, u * 8, (1 - u) * 8));
    });
    // Ayrılma noktaları
    (state.breaks || []).forEach((bp) => {
      if (bp.K > state.kMax * 3) return;
      const X = sp.mx(bp.x), Y = sp.my(0);
      D.polygon(ctx, [[X, Y - 6], [X + 6, Y], [X, Y + 6], [X - 6, Y]], { fill: warn, stroke: '#fff', lw: 1 });
      D.text(ctx, `ayrılma ${fmtTick(bp.x)}`, X, Y + 24, { size: 10, family: 'mono', weight: 600, color: warn, align: 'center' });
    });
    // Sanal eksen geçişi
    if (Number.isFinite(Kc) && Kc > 0.001) {
      const wc = state.kCrit.omega;
      [wc, -wc].forEach((im) => {
        if (im === 0 || Math.abs(im) > IM_MAX) return;
        const X = sp.mx(0), Y = sp.my(im);
        D.circle(ctx, X, Y, 9 + 1.6 * Math.sin(t * 2.4), { stroke: warn, lw: 1.8, alpha: 0.9 });
        D.glowDot(ctx, X, Y, 3.6, warn, 14, 1);
      });
    }
    // Açık çevrim kutupları & sıfırları
    openPoles.forEach((p, i) => {
      poleMark(ctx, sp.mx(p.re), sp.my(p.im), '#f6f9ff', 7, { label: `p${i + 1}`, labelDy: p.im >= 0 ? -12 : 18 });
    });
    openZeros.forEach((z, i) => {
      zeroMark(ctx, sp.mx(z.re), sp.my(z.im), accent2, 6.4, { label: `z${i + 1}`, labelDy: z.im >= 0 ? -12 : 18 });
    });
    // Kapalı çevrim kutupları (K anı)
    closed.forEach((p, i) => {
      if (Math.abs(p.im) > 1e-4 && p.im < 0) return; // eşlenik çifti bir kez çiz
      const X = sp.mx(p.re), Y = sp.my(p.im);
      if (X < 20 || X > 776 || Y < 16 || Y > 502) return;
      const col = p.re > 1e-6 ? bad : accent2;
      D.circle(ctx, X, Y, 12, { fill: D.withAlpha(col, 0.16), stroke: D.withAlpha(col, 0.55), lw: 1.3 });
      D.glowDot(ctx, X, Y, 5.4, col, 18, 1);
    });
    // Bilgi rozeti (sol üst altı)
    D.panel(ctx, 28, 446, 330, 46, { fill: 'rgba(8,13,24,0.86)', stroke: 'rgba(255,255,255,0.12)', r: 11 });
    D.text(ctx, 'FARE: kutbu/sıfırı sürükle  ·  K sürgüsü: kapalı çevrim', 40, 466, { size: 11, family: 'mono', weight: 600, color: 'rgba(230,240,252,0.86)' });
    D.text(ctx, 'Dallar D(s)+K·N(s)=0 köklerinden gerçek hesap', 40, 482, { size: 10.2, family: 'mono', color: 'rgba(204,220,242,0.55)' });

    // ---- SAĞ PANEL ----
    const R = { x: 790, y: 12, w: 476, h: 494 };
    D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'ÖZET  ·  GERÇEK KÖK HESABI', R.x + 18, R.y + 24, { size: 11.2, family: 'mono', weight: 600, color: accent, ls: 1.2 });
    // K ve Kcrit kutuları
    const box = (bx, by, bw, label, val, col) => {
      D.panel(ctx, bx, by, bw, 62, { fill: 'rgba(255,255,255,0.032)', stroke: 'rgba(255,255,255,0.08)', r: 11 });
      D.text(ctx, label, bx + 11, by + 18, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.55)', ls: 0.6 });
      D.text(ctx, val, bx + 11, by + 46, { size: 23, family: 'display', weight: 600, color: col });
    };
    box(R.x + 16, R.y + 38, 140, 'KAZANÇ K', fmtNum(K, 2), '#f5f8fd');
    box(R.x + 166, R.y + 38, 150, 'KRİTİK K', Number.isFinite(Kc) ? fmtNum(Kc, 1) : '∞', Number.isFinite(Kc) ? warn : good);
    box(R.x + 326, R.y + 38, 134, 'SANAL EKSEN ω', Number.isFinite(Kc) && state.kCrit.omega > 1e-3 ? `${fmtNum(state.kCrit.omega, 2)} rad/s` : '—', accent2);

    // Kapalı çevrim kutupları listesi
    D.text(ctx, 'KAPALI ÇEVRİM KUTUPLARI', R.x + 18, R.y + 124, { size: 10.5, family: 'mono', weight: 600, color: accent3, ls: 1.1 });
    const sorted = closed.slice().sort((a, b) => b.re - a.re || b.im - a.im);
    sorted.slice(0, 5).forEach((p, i) => {
      const y = R.y + 145 + i * 20;
      const mag = Math.hypot(p.re, p.im);
      const ang = (Math.atan2(p.im, p.re) * 180) / Math.PI;
      const sign = p.im >= 0 ? '+' : '−';
      const txt = Math.abs(p.im) < 2e-3 ? `${fmtTick(p.re)}` : `${fmtNum(p.re, 2)} ${sign} j${fmtNum(Math.abs(p.im), 2)}`;
      D.text(ctx, `s${i + 1} = ${txt}`, R.x + 20, y, { size: 12, family: 'mono', weight: 600, color: p.re > 1e-6 ? bad : '#e8f1fc' });
      D.text(ctx, `|s|=${fmtNum(mag, 2)} · ∠${fmtNum(ang, 0)}°`, R.x + 456, y, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });
    });
    // Kararlılık etiketi
    const stText = stable ? 'KARARLI — tüm kutuplar sol yarı düzlemde' : 'KARARSIZ — sağ yarı düzlemde kutup var';
    D.panel(ctx, R.x + 16, R.y + 250, R.w - 32, 30, { fill: D.withAlpha(stable ? good : bad, 0.1), stroke: D.withAlpha(stable ? good : bad, 0.4), r: 9 });
    D.text(ctx, stText, R.x + 28, R.y + 269, { size: 11.2, family: 'mono', weight: 600, color: stable ? good : bad });

    // Basamak cevabı
    D.text(ctx, 'KAPALI ÇEVRİM BASAMAK CEVABI', R.x + 18, R.y + 304, { size: 10.5, family: 'mono', weight: 600, color: accent2, ls: 1.1 });
    const clDen = polyAdd(Dp, Np.map((v) => v * K));
    const clNum = Np.map((v) => v * K);
    const step = tfStep(clNum, clDen, 6, 0.005);
    const yEnd = clDen[clDen.length - 1] !== 0 ? clNum[clNum.length - 1] / clDen[clDen.length - 1] : 1;
    const yCap = Math.max(2, Math.min(6, Math.abs(yEnd) * 2.2 || 2));
    const pm = plotFrame(ctx, {
      x: R.x + 8, y: R.y + 310, w: R.w - 16, h: 128, tMin: 0, tMax: 6, yMin: -0.4, yMax: yCap,
      xTicks: 6, yTicks: 3, accent: accent2, padLeft: 38, padBottom: 20, fmtX: (v) => `${v}`, fmtY: (v) => fmtNum(v, 1),
      xTickVals: [0, 1, 2, 3, 4, 5, 6],
    });
    if (Number.isFinite(yEnd) && yEnd > 0 && yEnd < yCap) D.line(ctx, pm.px0, pm.my(yEnd), pm.px1, pm.my(yEnd), { color: 'rgba(255,255,255,0.35)', lw: 1.2, dash: [5, 5] });
    const pts = step.ts.map((tt, i) => [tt, Math.max(-0.4, Math.min(yCap * 1.05, step.ys[i]))]);
    drawSeries(ctx, pts, pm, stable ? accent2 : bad, 2.3, { glow: 8 });
    const tc = D.mod(t * 0.17, 1.12) * 6;
    cursorLine(ctx, pm, Math.min(6, tc));
    // Alt not: Baskın ζ & ayrılma
    const dom = sorted.find((p) => p.im > 1e-4) || sorted[0];
    const zeta = dom ? damping(dom.re, dom.im) : 0;
    D.text(ctx, `Baskın kutup ζ ≈ ${fmtNum(zeta, 2)} · ayrılma: ${(state.breaks || []).filter((b) => b.K <= state.kMax * 3).map((b) => fmtTick(b.x)).join(', ') || '—'}`, R.x + 18, R.y + 462, { size: 11, family: 'mono', color: 'rgba(222,234,250,0.74)' });
    D.text(ctx, `Payda D(s) derecesi ${Dp.length - 1}, pay N(s) derecesi ${Np.length - 1} · dallar ${Dp.length - 1}`, R.x + 18, R.y + 480, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.5)' });

    // Readouts
    ro('ro-k', fmtNum(K, 2));
    ro('ro-kcrit', Number.isFinite(Kc) ? fmtNum(Kc, 2) : '∞');
    ro('ro-wc', Number.isFinite(Kc) && state.kCrit.omega > 1e-3 ? `${fmtNum(state.kCrit.omega, 2)} rad/s` : '—');
    ro('ro-poles', sorted.slice(0, 3).map((p) => (Math.abs(p.im) < 2e-3 ? fmtTick(p.re) : `${fmtNum(p.re, 1)}±j${fmtNum(Math.abs(p.im), 1)}`)).join('  '));
    ro('ro-zeta', fmtNum(zeta, 2));
    ro('ro-break', (state.breaks || []).filter((b) => b.K <= state.kMax * 3).map((b) => `s=${fmtTick(b.x)} (K=${fmtNum(b.K, 1)})`).join(' · ') || '—');
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
