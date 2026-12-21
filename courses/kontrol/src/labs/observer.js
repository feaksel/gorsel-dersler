// Lab 05 — Gözlemci & Kalman: gürültülü ölçümden durum kestirimi; Luenberger ile Kalman filtresini yarıştır
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, readoutHtml, labTip, bindRange, setRO, fmtNum } from './common.js';
import { plotFrame, drawSeries, cursorLine, refLine } from './plotkit.js';

const TS = 0.1, STEPS = 600, SEED = 20261;
const LW = 1280, LH = 520;

// Sürekli sistem: x'' + 0.4 x' + x = 0  (ωn = 1, ζ = 0.2), T_s = 0.1 s ile tam ayrıklaştırılır
export const OBS_PLANT = (() => {
  const z = 0.2, w = 1, wd = w * Math.sqrt(1 - z * z);
  const e = Math.exp(-z * w * TS), c = Math.cos(wd * TS), s = Math.sin(wd * TS) / wd;
  // Ad = e^{−ζωT} [ cos(ωd T) I + sin(ωd T)/ωd (A + ζω I) ], A = [[0,1],[-1,-0.4]]
  const Ad = [
    [e * (c + s * z * w), e * s],
    [e * (-s * w * w), e * (c - s * z * w)],
  ];
  return { A: [[0, 1], [-1, -0.4]], Ad, C: [1, 0], Ts: TS };
})();

function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function randnSeq(n, seed) {
  const rnd = mulberry32(seed); const out = [];
  for (let i = 0; i < n; i++) { const u1 = Math.max(1e-9, rnd()), u2 = rnd(); out.push(Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)); }
  return out;
}
const ZW = randnSeq(STEPS + 2, SEED), ZV = randnSeq(STEPS + 2, SEED + 7919), ZW2 = randnSeq(STEPS + 2, SEED + 104729);

/** Luenberger kazancı: Ad − L C kutupları z = e^(−p_obs·T) (çift gerçek) olacak biçimde */
export function luenbergerGain(pObs, Ad = OBS_PLANT.Ad, Ts = TS) {
  const p = Math.exp(-pObs * Ts);
  const [a11, a12] = Ad[0]; const [a21, a22] = Ad[1];
  const l1 = a11 + a22 - 2 * p;
  const l2 = (p * p - (a11 - l1) * a22 + a12 * a21) / a12;
  return [l1, l2];
}

/** Tüm simülasyon: gerçek durum, gürültülü ölçüm, Luenberger ve Kalman kestirimleri */
export function simulateObserver({ pObs = 10, q = 0.05, r = 0.25 } = {}) {
  const { Ad, C } = OBS_PLANT;
  const L = luenbergerGain(pObs);
  const Q = [[0.25 * q * q, 0], [0, q * q]];     // süreç gürültüsü kovaryansı
  const R = r * r;                               // ölçüm gürültüsü varyansı
  let x = [1.0, 0.0];
  let xl = [0.0, 0.0], xk = [0.0, 0.0];
  let P = [[1, 0], [0, 1]];
  const ts = [], xt = [], yt = [], xl1 = [], xk1 = [], xl2 = [], xk2 = [], K1s = [], K2s = [], P11s = [], P22s = [], innov = [];
  for (let k = 0; k <= STEPS; k++) {
    ts.push(k * TS);
    xt.push([x[0], x[1]]);
    xl2.push(xl[1]); xk2.push(xk[1]); xl1.push(xl[0]); xk1.push(xk[0]);
    const y = C[0] * x[0] + C[1] * x[1] + r * ZV[k];
    yt.push(y);
    // yenilik (predictor formu): ölçüm − C x̂
    const innovK = y - (C[0] * xk[0] + C[1] * xk[1]);
    const innovL = y - (C[0] * xl[0] + C[1] * xl[1]);
    innov.push(innovK);
    // Kalman kazancı: K = Ad P Cᵀ (C P Cᵀ + R)⁻¹
    const PCt = [P[0][0] * C[0] + P[0][1] * C[1], P[1][0] * C[0] + P[1][1] * C[1]];
    const S = C[0] * PCt[0] + C[1] * PCt[1] + R;
    const K = [(Ad[0][0] * PCt[0] + Ad[0][1] * PCt[1]) / S, (Ad[1][0] * PCt[0] + Ad[1][1] * PCt[1]) / S];
    K1s.push(K[0]); K2s.push(K[1]); P11s.push(P[0][0]); P22s.push(P[1][1]);
    // durum güncellemeleri (predictor)
    xl = [Ad[0][0] * xl[0] + Ad[0][1] * xl[1] + L[0] * innovL, Ad[1][0] * xl[0] + Ad[1][1] * xl[1] + L[1] * innovL];
    xk = [Ad[0][0] * xk[0] + Ad[0][1] * xk[1] + K[0] * innovK, Ad[1][0] * xk[0] + Ad[1][1] * xk[1] + K[1] * innovK];
    // kovaryans güncellemesi: P⁺ = (I − K C) P? (predictor formu) → P_{k+1} = Ad P Adᵀ + Q − Ad P Cᵀ Kᵀ
    // Önce ölçüm güncellemesi: P⁺ = P − P Cᵀ (C P Cᵀ + R)⁻¹ C P
    const Pc = [[P[0][0] - PCt[0] * PCt[0] / S, P[0][1] - PCt[0] * PCt[1] / S], [P[1][0] - PCt[1] * PCt[0] / S, P[1][1] - PCt[1] * PCt[1] / S]];
    // Ad P⁺ Adᵀ + Q
    const AP = [[Ad[0][0] * Pc[0][0] + Ad[0][1] * Pc[1][0], Ad[0][0] * Pc[0][1] + Ad[0][1] * Pc[1][1]], [Ad[1][0] * Pc[0][0] + Ad[1][1] * Pc[1][0], Ad[1][0] * Pc[0][1] + Ad[1][1] * Pc[1][1]]];
    P = [
      [AP[0][0] * Ad[0][0] + AP[0][1] * Ad[0][1] + Q[0][0], AP[0][0] * Ad[1][0] + AP[0][1] * Ad[1][1] + Q[0][1]],
      [AP[1][0] * Ad[0][0] + AP[1][1] * Ad[0][1] + Q[1][0], AP[1][0] * Ad[1][0] + AP[1][1] * Ad[1][1] + Q[1][1]],
    ];
    // gerçek durum: x_{k+1} = Ad x_k + w_k
    x = [Ad[0][0] * x[0] + Ad[0][1] * x[1] + 0.5 * q * ZW[k], Ad[1][0] * x[0] + Ad[1][1] * x[1] + q * ZW2[k]];
  }
  const rmse = (est, truth, from = 120) => {
    let s = 0, n = 0;
    for (let k = from; k <= STEPS; k++) { const e = est[k] - truth[k][0]; s += e * e; n++; }
    return Math.sqrt(s / Math.max(1, n));
  };
  const errL = xl1.map((v, k) => v - xt[k][0]);
  const errK = xk1.map((v, k) => v - xt[k][0]);
  const errL2 = xl2.map((v, k) => v - xt[k][1]);
  const errK2 = xk2.map((v, k) => v - xt[k][1]);
  return {
    pObs, q, r, L, Q, R, ts, xt, yt, xl1, xk1, xl2, xk2, errL, errK, errL2, errK2, K1s, K2s, P11s, P22s,
    rmseL: rmse(xl1, xt), rmseK: rmse(xk1, xt), rmseL2: rmse(xl2, xt, 120) === 0 ? 0 : (() => { let s = 0, n = 0; for (let k = 120; k <= STEPS; k++) { const e = xl2[k] - xt[k][1]; s += e * e; n++; } return Math.sqrt(s / n); })(),
    rmseK2: (() => { let s = 0, n = 0; for (let k = 120; k <= STEPS; k++) { const e = xk2[k] - xt[k][1]; s += e * e; n++; } return Math.sqrt(s / n); })(),
    Kinf: [K1s[STEPS], K2s[STEPS]], Pinf: [[P[0][0], P[0][1]], [P[1][0], P[1][1]]],
    traceP: P[0][0] + P[1][1],
  };
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Gözlemci ve Kalman filtresi laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-pobs', 'Luenberger gözlemci kutbu p (rad/s)', 1, 30, 0.5, 10, (v) => `${fmtNum(v, 1)} rad/s`)}
      ${ctlSlider('r-q', 'Süreç gürültüsü σ_w (Q)', 0.005, 0.3, 0.005, 0.05, (v) => fmtNum(v, 3))}
      ${ctlSlider('r-r', 'Ölçüm gürültüsü σ_v (R)', 0.02, 1.0, 0.01, 0.25, (v) => fmtNum(v, 2))}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-rmse-l', l: 'Luenberger RMSE x₁', big: true }, { id: 'ro-rmse-k', l: 'Kalman RMSE x₁', big: true },
        { id: 'ro-rmse-v', l: 'Ham ölçüm RMSE ≈ σ_v' }, { id: 'ro-k1', l: 'Kalman kazancı K₁' }, { id: 'ro-k2', l: 'Kalman kazancı K₂' },
        { id: 'ro-tracep', l: 'İz(P) · kestirim varyansı' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { pObs: 10, q: 0.05, r: 0.25 };
  bindRange(root, 'r-pobs', state, 'pObs', (v) => `${fmtNum(v, 1)} rad/s`);
  bindRange(root, 'r-q', state, 'q', (v) => fmtNum(v, 3));
  bindRange(root, 'r-r', state, 'r', (v) => fmtNum(v, 2));

  let cacheKey = '', sim = null;
  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  function draw(t) {
    prepare();
    labBg(ctx, '#22d3ee', '#a78bfa');
    const accent = '#22d3ee', accent2 = '#a78bfa', good = '#6ee7a8', warn = '#fbbf24', bad = '#ff7a8a';
    const key = `${state.pObs}|${state.q}|${state.r}`;
    if (key !== cacheKey) { cacheKey = key; sim = simulateObserver(state); }
    const S = sim;
    // pencereli (kayan osiloskop) görünüm: 18 sn'lik pencere, 0..60 sn arasında dolaşır
    const win = 18; const total = STEPS * TS;
    const tEndCur = 10 + D.mod(t * 0.55, 1) * (total - 10 - win);
    const tStart = Math.max(0, tEndCur - win);
    const k0 = Math.floor(tStart / TS), k1 = Math.min(STEPS, Math.ceil(tEndCur / TS));

    // ============ SOL: ZAMAN GRAFİĞİ ============
    const L = { x: 14, y: 12, w: 800, h: 494 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'KESTİRİM — KONUM x₁(t)  ·  gürültülü ölçüm ve iki gözlemci', L.x + 18, L.y + 25, { size: 11.5, family: 'mono', weight: 600, color: accent, ls: 1.15 });
    D.text(ctx, `T_s = ${TS} sn · ${STEPS} örnek · ${win} sn kayan pencere`, L.x + L.w - 18, L.y + 25, { size: 10.5, family: 'mono', color: 'rgba(208,224,244,0.5)', align: 'right' });
    const map = plotFrame(ctx, {
      x: L.x + 6, y: L.y + 36, w: L.w - 12, h: 316, tMin: tStart, tMax: tStart + win, yMin: -2.6, yMax: 2.6,
      xTicks: 6, yTicks: 4, xLabel: 'zaman (sn)', yLabel: 'konum x₁', accent,
      padLeft: 48, padBottom: 22, fmtX: (v) => fmtNum(v, 1), fmtY: (v) => fmtNum(v, 1),
      xTickVals: Array.from({ length: 7 }, (_, i) => tStart + (win * i) / 6),
    });
    D.line(ctx, map.px0, map.my(0), map.px1, map.my(0), { color: 'rgba(255,255,255,0.18)', lw: 1.1 });
    // gürültülü ölçüm noktaları
    for (let k = Math.max(0, k0 - 2); k <= k1 + 2; k++) {
      D.circle(ctx, map.mx(S.ts[k]), map.my(Math.max(-2.6, Math.min(2.6, S.yt[k]))), 2.1, { fill: D.withAlpha(warn, 0.42) });
    }
    const slice = (arr) => { const out = []; for (let k = Math.max(0, k0 - 3); k <= k1 + 3; k++) out.push([S.ts[k], arr[k]]); return out; };
    drawSeries(ctx, slice(S.xt.map((x) => x[0])), map, 'rgba(244,248,255,0.92)', 2.2, { dash: [5, 5], maxPts: 400 });
    drawSeries(ctx, slice(S.xl1), map, accent2, 2.2, { glow: 6, maxPts: 400 });
    drawSeries(ctx, slice(S.xk1), map, good, 3, { glow: 12, maxPts: 400 });
    // efsane
    const leg = [['gerçek x₁', 'rgba(244,248,255,0.92)', true], ['gürültülü ölçüm y', warn, false], ['Luenberger x̂', accent2, false], ['Kalman x̂', good, false]];
    leg.forEach((l, i) => {
      const lx = L.x + 22 + i * 168;
      D.line(ctx, lx, L.y + 382, lx + 22, L.y + 382, { color: l[1], lw: 2.4, dash: l[2] ? [4, 4] : null });
      D.text(ctx, l[0], lx + 28, L.y + 386, { size: 11.5, family: 'mono', weight: 600, color: l[1] });
    });
    // Alt: hata büyüklüğü karşılaştırma çubukları
    const barY = L.y + 412;
    D.text(ctx, 'KESTİRİM HATASI |x̂ − x₁| — son 120 örnek penceresi', L.x + 18, barY, { size: 10.5, family: 'mono', weight: 600, color: accent2, ls: 1 });
    const errSlice = (arr) => slice(arr.map((v) => Math.abs(v))).map(([tt, v]) => [tt, Math.min(2.5, v)]);
    const me = plotFrame(ctx, {
      x: L.x + 6, y: barY + 8, w: L.w - 12, h: 68, tMin: tStart, tMax: tStart + win, yMin: 0, yMax: 1.2,
      xTicks: 0, yTicks: 2, accent: accent2, padLeft: 48, padBottom: 8, fmtY: (v) => fmtNum(v, 1),
      xTickVals: [],
    });
    drawSeries(ctx, errSlice(S.errL), me, accent2, 1.7, { maxPts: 400 });
    drawSeries(ctx, errSlice(S.errK), me, good, 2.1, { glow: 6, maxPts: 400 });
    // pencere sonu imleci
    D.line(ctx, map.mx(tStart + win), map.py0, map.mx(tStart + win), map.py1, { color: D.withAlpha(accent, 0.35), lw: 1.2 });

    // ============ SAĞ ÜST: RMSE KARŞILAŞTIRMA ============
    const RU = { x: 828, y: 12, w: 438, h: 212 };
    D.panel(ctx, RU.x, RU.y, RU.w, RU.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'RMS HATA — KONUM x₁ (120–600. örnek)', RU.x + 18, RU.y + 24, { size: 11, family: 'mono', weight: 600, color: accent2, ls: 1.05 });
    const bars = [
      { l: 'Ham ölçüm', v: state.r, c: warn },
      { l: 'Luenberger', v: S.rmseL, c: accent2 },
      { l: 'Kalman', v: S.rmseK, c: good },
    ];
    const maxV = Math.max(0.05, ...bars.map((b) => b.v)) * 1.15;
    bars.forEach((b, i) => {
      const y = RU.y + 50 + i * 47;
      D.text(ctx, b.l, RU.x + 18, y + 17, { size: 12, family: 'mono', weight: 600, color: b.c });
      const bx = RU.x + 118, bw = RU.w - 118 - 92;
      D.roundRect(ctx, bx, y + 4, bw, 17, 6); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
      const w = Math.max(3, (b.v / maxV) * bw);
      const g = ctx.createLinearGradient(bx, 0, bx + w, 0); g.addColorStop(0, D.withAlpha(b.c, 0.5)); g.addColorStop(1, b.c);
      ctx.save(); ctx.shadowColor = b.c; ctx.shadowBlur = 10; D.roundRect(ctx, bx, y + 4, w, 17, 6); ctx.fillStyle = g; ctx.fill(); ctx.restore();
      D.text(ctx, fmtNum(b.v, 4), bx + bw + 10, y + 18, { size: 12.5, family: 'mono', weight: 600, color: '#f4f8ff' });
    });
    D.text(ctx, `Luenberger kazancı L = [${fmtNum(S.L[0], 3)}, ${fmtNum(S.L[1], 3)}]  (p = ${fmtNum(state.pObs, 1)} rad/s → z = ${fmtNum(Math.exp(-state.pObs * TS), 3)})`, RU.x + 18, RU.y + RU.h - 16, { size: 10.2, family: 'mono', color: 'rgba(210,225,244,0.62)' });

    // ============ SAĞ ALT: KALMAN KAZANCI & KOVARYANS ============
    const RK = { x: 828, y: 234, w: 438, h: 272 };
    D.panel(ctx, RK.x, RK.y, RK.w, RK.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.085)', r: 16 });
    D.text(ctx, 'KALMAN FİLTRESİ — PREDICT / UPDATE', RK.x + 18, RK.y + 24, { size: 11, family: 'mono', weight: 600, color: good, ls: 1.1 });
    const kv = [
      ['K = [K₁ K₂]', `[${fmtNum(S.Kinf[0], 3)}, ${fmtNum(S.Kinf[1], 3)}]`, good],
      ['P₁₁ (konum varyansı)', fmtNum(S.Pinf[0][0], 4), accent],
      ['P₂₂ (hız varyansı)', fmtNum(S.Pinf[1][1], 4), accent2],
      ['Q / R oranı', fmtNum((state.q * state.q) / (state.r * state.r), 4), warn],
    ];
    kv.forEach((r, i) => {
      const y = RK.y + 52 + i * 25;
      D.text(ctx, r[0], RK.x + 18, y, { size: 11.5, family: 'mono', color: 'rgba(210,225,244,0.62)' });
      D.text(ctx, r[1], RK.x + 204, y, { size: 12, family: 'mono', weight: 600, color: r[2] });
    });
    // kovaryans elipsi (x̂ − x hata düzlemi; ölçek: ±0.6 konum, ±1.5 hız)
    const ex = RK.x + 314, ey = RK.y + 42, ew = 106, eh = 180;
    D.panel(ctx, ex, ey, ew, eh, { fill: 'rgba(4,8,16,0.72)', stroke: 'rgba(255,255,255,0.08)', r: 11 });
    D.text(ctx, 'P elipsi', ex + ew / 2, ey + 16, { size: 10, family: 'mono', color: 'rgba(210,225,244,0.56)', align: 'center' });
    const cx0 = ex + ew / 2, cy0 = ey + 116;
    const mhx = (ew / 2 - 10) / (1.2 * Math.sqrt(Math.max(0.02, S.Pinf[0][0])) + 0.4);
    const mhy = (eh / 2 - 40) / (1.2 * Math.sqrt(Math.max(0.02, S.Pinf[1][1])) + 0.4);
    // eksenler (x̂₁ hatası, x̂₂ hatası)
    D.line(ctx, ex + 10, cy0, ex + ew - 8, cy0, { color: 'rgba(255,255,255,0.2)', lw: 1 });
    D.line(ctx, cx0, ey + 28, cx0, ey + eh - 14, { color: 'rgba(255,255,255,0.2)', lw: 1 });
    D.text(ctx, 'e₁', ex + ew - 8, cy0 - 6, { size: 10, family: 'mono', color: 'rgba(220,232,246,0.6)', align: 'right' });
    D.text(ctx, 'e₂', cx0 + 6, ey + 38, { size: 10, family: 'mono', color: 'rgba(220,232,246,0.6)' });
    const limX = ew / 2 - 8, limY = eh / 2 - 22;
    for (let s = 0; s <= 14; s++) {
      const k = Math.min(STEPS, 150 + s * 30);
      const exv = D.clamp((S.xk1[k] - S.xt[k][0]) * mhx, -limX, limX), eyv = D.clamp((S.xk2[k] - S.xt[k][1]) * mhy, -limY, limY);
      D.glowDot(ctx, cx0 + exv, cy0 - eyv, 2.2, good, 8, 0.7);
    }
    ctx.save(); ctx.strokeStyle = good; ctx.lineWidth = 1.8; ctx.shadowColor = good; ctx.shadowBlur = 8;
    const sxr = Math.min(limX, Math.sqrt(S.Pinf[0][0]) * mhx * 1.2), syr = Math.min(limY, Math.sqrt(S.Pinf[1][1]) * mhy * 1.2);
    ctx.beginPath();
    for (let i = 0; i <= 60; i++) { const a = (i / 60) * Math.PI * 2; const x = cx0 + sxr * Math.cos(a), y = cy0 + syr * Math.sin(a); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
    ctx.closePath(); ctx.stroke(); ctx.restore();
    D.text(ctx, 'Kalman kestirim kovaryansı (steady-state)', RK.x + 18, RK.y + RK.h - 16, { size: 10.2, family: 'mono', color: 'rgba(210,225,244,0.6)' });

    ro('ro-rmse-l', fmtNum(S.rmseL, 4));
    ro('ro-rmse-k', fmtNum(S.rmseK, 4));
    ro('ro-rmse-v', fmtNum(state.r, 3));
    ro('ro-k1', fmtNum(S.Kinf[0], 3));
    ro('ro-k2', fmtNum(S.Kinf[1], 3));
    ro('ro-tracep', fmtNum(S.traceP, 4));
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
