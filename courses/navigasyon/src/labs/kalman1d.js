// Lab 04 — 1B Kalman & Ayar Tezgâhı: sabit konum, Q/R sürgüleri, kazanç, yenilik, kovaryans yakınsaması
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum, makeGauss } from './common.js';
import { gaussPdf, kalman1dUpdate, kalman1dSteadyState } from './kalman-core.js';

const N_STEPS = 80;
const BASE_NOISE = (() => { const g = makeGauss(314159); const a = []; for (let i = 0; i < N_STEPS; i++) a.push(g(0, 1)); return a; })();

const PRESETS = {
  dengeli: { Q: 0.01, R: 4 },
  buyukQ: { Q: 0.2, R: 4 },
  buyukR: { Q: 0.01, R: 16 },
};

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Tek boyutlu Kalman filtresi ve ayar laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-preset', 'Senaryo', [
        { v: 'dengeli', l: 'Dengeli' }, { v: 'buyukQ', l: 'Q büyük' }, { v: 'buyukR', l: 'R büyük' },
      ], 'dengeli', { wide: true })}
      ${ctlSlider('r-q', 'Süreç gürültüsü Q', 0.001, 1, 0.001, 0.01, (v) => `${fmtNum(v, 3)} m²`)}
      ${ctlSlider('r-r', 'Ölçüm gürültüsü R', 0.5, 25, 0.5, 4, (v) => `${fmtNum(v, 1)} m²`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-x', l: 'Kestirim x̂', big: true }, { id: 'ro-p', l: 'Kovaryans P' }, { id: 'ro-sig', l: 'σ = √P' },
        { id: 'ro-k', l: 'Kalman kazancı K', big: true }, { id: 'ro-y', l: 'Yenilik y = z − x̂⁻' },
        { id: 'ro-ss', l: 'Kararlı hâl K∞ · P∞' }, { id: 'ro-nis', l: 'NIS = y²/S' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { Q: 0.01, R: 4 };
  const setSlider = (id, val) => {
    const el = root.querySelector(`#${id}`);
    el.value = String(val);
    el.dispatchEvent(new Event('input', { bubbles: true }));
  };
  bindRange(root, 'r-q', state, 'Q', (v) => `${fmtNum(v, 3)} m²`);
  bindRange(root, 'r-r', state, 'R', (v) => `${fmtNum(v, 1)} m²`);
  root.querySelectorAll('input[type="range"]').forEach((el) => el.addEventListener('input', () => {
    root.querySelectorAll('#seg-preset button').forEach((b) => b.classList.remove('active'));
  }));
  bindSeg(root, 'seg-preset', state, 'preset', () => {
    const p = PRESETS[state.preset];
    if (!p) return;
    setSlider('r-q', p.Q);
    setSlider('r-r', p.R);
  });

  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  function simulate() {
    const Q = state.Q, R = state.R;
    const sim = {
      Q, R,
      xp: new Float64Array(N_STEPS + 1), Pp: new Float64Array(N_STEPS + 1),
      x: new Float64Array(N_STEPS + 1), P: new Float64Array(N_STEPS + 1),
      z: new Float64Array(N_STEPS + 1), y: new Float64Array(N_STEPS + 1),
      K: new Float64Array(N_STEPS + 1), S: new Float64Array(N_STEPS + 1), nis: new Float64Array(N_STEPS + 1),
    };
    let x = 0, P = 100; // önsel: x̂=0, σ=10 m
    sim.x[0] = x; sim.P[0] = P;
    for (let k = 1; k <= N_STEPS; k++) {
      const xp = x, Pp = P + Q;
      const z = BASE_NOISE[k - 1] * Math.sqrt(R);
      const up = kalman1dUpdate(xp, Pp, z, R);
      sim.xp[k] = xp; sim.Pp[k] = Pp; sim.z[k] = z; sim.x[k] = up.x; sim.P[k] = up.P;
      sim.y[k] = up.y; sim.S[k] = up.S; sim.K[k] = up.K; sim.nis[k] = up.nis;
      x = up.x; P = up.P;
    }
    sim.ss = kalman1dSteadyState(Q, R);
    return sim;
  }
  let sim = simulate();
  for (const id of ['r-q', 'r-r', 'seg-preset']) {
    root.querySelector(`#${id}`).addEventListener(id === 'seg-preset' ? 'click' : 'input', () => { sim = simulate(); });
  }
  // seg tıklaması bindSeg içinde state güncellendikten sonra tetiklenir; sliders input olayları yeniden simüle eder.

  function draw(t) {
    prepare();
    labBg(ctx, '#a78bfa', '#5ad7e8');
    const accent = '#c084fc', accent2 = '#5ad7e8', gold = '#fbbf24', green = '#34d399', dim = 'rgba(206,222,244,.52)';
    const k = Math.min(N_STEPS, 1 + Math.floor(((t * 0.085 + 0.42) % 1) * N_STEPS));
    const xk = sim.x[k], Pk = sim.P[k], xpk = sim.xp[k], Ppk = sim.Pp[k], zk = sim.z[k], Kk = sim.K[k], yk = sim.y[k];
    ro('ro-x', `${fmtNum(xk, 2)} m`);
    ro('ro-p', `${fmtNum(Pk, 3)} m²`);
    ro('ro-sig', `${fmtNum(Math.sqrt(Pk), 2)} m`);
    ro('ro-k', fmtNum(Kk, 3));
    ro('ro-y', `${yk >= 0 ? '+' : ''}${fmtNum(yk, 2)} m`);
    ro('ro-ss', `${fmtNum(sim.ss.K, 4)} · ${fmtNum(sim.ss.P, 4)} m²`);
    ro('ro-nis', fmtNum(sim.nis[k], 2));

    // ============ SOL: KONUM GRAFİĞİ ============
    const L = { x: 18, y: 14, w: 620, h: 492 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'KONUM KESTİRİMİ — x̂ ± 2σ (m)', L.x + 22, L.y + 28, { size: 11, family: 'mono', weight: 600, color: accent, ls: 1.2 });
    const gx = L.x + 58, gy = L.y + 66, gw = L.w - 84, gh = 300;
    const sigR = Math.sqrt(sim.R);
    const yMax = Math.max(8, Math.ceil((Math.max(...sim.z.map(Math.abs), 0) + 2.5 * sigR) / 2) * 2);
    const px = (step) => gx + ((step - 1) / (N_STEPS - 1)) * gw;
    const py = (val) => gy + gh / 2 - (D.clamp(val, -yMax, yMax) / yMax) * (gh / 2);
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,.055)'; ctx.lineWidth = 1;
    for (let i = 1; i <= 4; i++) { const yy = gy + (gh * i) / 5; ctx.beginPath(); ctx.moveTo(gx, yy); ctx.lineTo(gx + gw, yy); ctx.stroke(); }
    for (let i = 1; i <= 5; i++) { const xx = gx + (gw * i) / 6; ctx.beginPath(); ctx.moveTo(xx, gy); ctx.lineTo(xx, gy + gh); ctx.stroke(); }
    ctx.restore();
    D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,.26)', lw: 1.3 });
    D.line(ctx, gx, gy + gh, gx + gw + 6, gy + gh, { color: 'rgba(255,255,255,.26)', lw: 1.3 });
    D.line(ctx, gx, py(0), gx + gw, py(0), { color: 'rgba(255,255,255,.32)', lw: 1.3, dash: [5, 5] });
    D.text(ctx, 'gerçek x = 0', gx + gw - 4, py(0) - 8, { size: 9.8, family: 'mono', color: 'rgba(226,238,252,.62)', align: 'right' });
    [-yMax, -yMax / 2, 0, yMax / 2, yMax].forEach((v) => D.text(ctx, `${v}`, gx - 10, py(v) + 3, { size: 10, family: 'mono', color: dim, align: 'right' }));
    [1, 20, 40, 60, 80].forEach((s) => D.text(ctx, `${s}`, px(s), gy + gh + 18, { size: 10, family: 'mono', color: dim, align: 'center' }));
    D.text(ctx, 'ölçüm adımı k', gx + gw, gy + gh + 34, { size: 9.8, family: 'mono', color: dim, align: 'right' });
    // ±2σ bandı
    const bandTop = [], bandBot = [];
    for (let i = 1; i <= k; i++) {
      const sd = 2 * Math.sqrt(sim.P[i]);
      bandTop.push([px(i), py(sim.x[i] + sd)]);
      bandBot.push([px(i), py(sim.x[i] - sd)]);
    }
    if (k > 1) D.polygon(ctx, [...bandTop, ...bandBot.reverse()], { fill: D.withAlpha(accent, 0.14), closed: true });
    // ölçümler
    for (let i = 1; i <= k; i++) {
      const xx = px(i), yy = py(sim.z[i]);
      D.circle(ctx, xx, yy, i === k ? 4.2 : 2.7, { fill: i === k ? gold : D.withAlpha(gold, 0.62) });
      if (i === k) D.circle(ctx, xx, yy, 7, { stroke: D.withAlpha(gold, 0.4), lw: 1.2 });
    }
    // kestirim çizgisi
    if (k > 1) {
      const pts = [];
      for (let i = 1; i <= k; i++) pts.push([px(i), py(sim.x[i])]);
      D.polygon(ctx, pts, { stroke: accent, lw: 2.8, closed: false });
    }
    D.line(ctx, px(k), gy, px(k), gy + gh, { color: 'rgba(255,255,255,.18)', lw: 1.2 });
    D.glowDot(ctx, px(k), py(xk), 4.8, accent, 14, 1);
    // efsane
    D.circle(ctx, L.x + 28, L.y + 392, 3.2, { fill: gold });
    D.text(ctx, 'ölçüm z(k)', L.x + 38, L.y + 396, { size: 10.2, family: 'mono', color: 'rgba(222,234,248,.76)' });
    D.line(ctx, L.x + 140, L.y + 392, L.x + 162, L.y + 392, { color: accent, lw: 2.8 });
    D.text(ctx, 'Kalman kestirimi x̂(k) ± 2σ', L.x + 170, L.y + 396, { size: 10.2, family: 'mono', color: 'rgba(222,234,248,.76)' });
    D.line(ctx, L.x + 368, L.y + 392, L.x + 390, L.y + 392, { color: 'rgba(255,255,255,.5)', lw: 1.5, dash: [5, 5] });
    D.text(ctx, 'gerçek', L.x + 398, L.y + 396, { size: 10.2, family: 'mono', color: 'rgba(222,234,248,.76)' });
    // formül kutusu
    D.panel(ctx, L.x + 20, L.y + 414, L.w - 40, 62, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.07)', r: 11 });
    D.text(ctx, 'Tahmin: x̂⁻ = x̂,  P⁻ = P + Q', L.x + 34, L.y + 438, { size: 11.4, family: 'mono', weight: 600, color: accent2 });
    D.text(ctx, 'Düzeltme: K = P⁻/(P⁻+R),  x̂ = x̂⁻ + K·y,  P = (1−K)·P⁻', L.x + 34, L.y + 460, { size: 11.4, family: 'mono', weight: 600, color: accent });

    // ============ SAĞ ÜST: GAUSSLAR ============
    const RT = { x: 654, y: 14, w: 608, h: 238 };
    D.panel(ctx, RT.x, RT.y, RT.w, RT.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'ÖNSEL · ÖLÇÜM · SONRASAL (GAUSS ÇARPIMI)', RT.x + 22, RT.y + 26, { size: 11, family: 'mono', weight: 600, color: accent2, ls: 1.05 });
    const ggx = RT.x + 34, ggy = RT.y + 44, ggw = RT.w - 68, ggh = 142;
    const sigP = Math.sqrt(Pk);
    const lo = Math.min(-8, xk - 4 * sigP, zk - 3.5 * sigR, xpk - 3 * Math.sqrt(Ppk));
    const hi = Math.max(8, xk + 4 * sigP, zk + 3.5 * sigR, xpk + 3 * Math.sqrt(Ppk));
    const peakPrior = gaussPdf(xpk, xpk, Math.sqrt(Ppk));
    const peakLike = gaussPdf(zk, zk, sigR);
    const peakPost = gaussPdf(xk, xk, sigP);
    const peakMax = Math.max(peakPrior, peakLike, peakPost);
    const gpx = (val) => ggx + ((val - lo) / (hi - lo)) * ggw;
    const gpy = (dens) => ggy + ggh - (dens / peakMax) * (ggh - 8);
    // taban
    D.line(ctx, ggx, ggy + ggh, ggx + ggw, ggy + ggh, { color: 'rgba(255,255,255,.24)', lw: 1.2 });
    D.line(ctx, gpx(0), ggy, gpx(0), ggy + ggh, { color: 'rgba(255,255,255,.13)', lw: 1, dash: [4, 5] });
    const curve = (mu, sig, col, lw, dash = null, fill = null) => {
      const pts = [];
      for (let i = 0; i <= 130; i++) {
        const val = lo + ((hi - lo) * i) / 130;
        pts.push([gpx(val), gpy(gaussPdf(val, mu, sig))]);
      }
      if (fill) D.polygon(ctx, [...pts, [gpx(hi), ggy + ggh], [gpx(lo), ggy + ggh]], { fill, closed: true });
      D.polygon(ctx, pts, { stroke: col, lw, closed: false, dash });
      D.line(ctx, gpx(mu), ggy + 8, gpx(mu), ggy + ggh, { color: D.withAlpha(col, 0.35), lw: 1.1, dash: [3, 4] });
    };
    curve(xpk, Math.sqrt(Ppk), accent2, 2, [5, 5]);
    curve(zk, sigR, gold, 2.1, [3, 4]);
    curve(xk, sigP, accent, 3, null, D.withAlpha(accent, 0.14));
    D.glowDot(ctx, gpx(zk), gpy(peakLike), 3.4, gold, 10, 1);
    D.text(ctx, `önsel  N(${fmtNum(xpk, 1)}, ${fmtNum(Ppk, 2)})`, ggx + 2, RT.y + 206, { size: 9.8, family: 'mono', color: accent2 });
    D.text(ctx, `ölçüm  N(${fmtNum(zk, 1)}, ${fmtNum(sim.R, 2)})`, ggx + 190, RT.y + 206, { size: 9.8, family: 'mono', color: gold });
    D.text(ctx, `sonsal  N(${fmtNum(xk, 2)}, ${fmtNum(Pk, 3)})`, ggx + 384, RT.y + 206, { size: 9.8, family: 'mono', color: accent });
    D.text(ctx, `adım k = ${k} / ${N_STEPS}`, RT.x + 34, RT.y + 45, { size: 9.8, family: 'mono', color: dim });
    // ortak tepe ölçeği notu
    D.text(ctx, 'eğri yüksekliği = kesinlik (ortak ölçek)', ggx + ggw, RT.y + 45, { size: 9.3, family: 'mono', color: 'rgba(206,222,244,.45)', align: 'right' });

    // ============ SAĞ ALT: KAZANÇ + YENİLİK ============
    const RB = { x: 654, y: 264, w: 608, h: 242 };
    D.panel(ctx, RB.x, RB.y, RB.w, RB.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'KAZANÇ VE YENİLİK GEÇMİŞİ', RB.x + 22, RB.y + 26, { size: 11, family: 'mono', weight: 600, color: accent, ls: 1.1 });
    // Kazanç çubuğu
    const kx = RB.x + 24, ky = RB.y + 72, kw = 244;
    D.text(ctx, `K = ${fmtNum(Kk, 3)}`, kx, ky - 16, { size: 14, family: 'mono', weight: 600, color: '#f6f9fd' });
    D.text(ctx, 'K∞ = ' + fmtNum(sim.ss.K, 4), kx + kw, ky - 16, { size: 10.2, family: 'mono', color: dim, align: 'right' });
    D.roundRect(ctx, kx, ky, kw, 16, 8); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
    const grad = ctx.createLinearGradient(kx, 0, kx + kw, 0); grad.addColorStop(0, '#5ad7e8'); grad.addColorStop(1, '#c084fc');
    D.roundRect(ctx, kx, ky, Math.max(6, kw * D.clamp(Kk, 0, 1)), 16, 8); ctx.fillStyle = grad; ctx.fill();
    D.line(ctx, kx + kw * sim.ss.K, ky - 6, kx + kw * sim.ss.K, ky + 22, { color: gold, lw: 1.8 });
    D.text(ctx, '0 — yalnız model', kx, ky + 34, { size: 9.6, family: 'mono', color: dim });
    D.text(ctx, '1 — yalnız ölçüm', kx + kw, ky + 34, { size: 9.6, family: 'mono', color: dim, align: 'right' });
    // P çubuğu (log ölçek: 0.01..100)
    const py2 = ky + 66;
    const pLog = (v) => D.clamp((Math.log10(Math.max(0.01, v)) - Math.log10(0.01)) / 4, 0, 1);
    D.text(ctx, `P = ${fmtNum(Pk, 4)} m²  (P⁻ ${fmtNum(Ppk, 3)})`, kx, py2 - 10, { size: 10.6, family: 'mono', weight: 600, color: accent2 });
    D.roundRect(ctx, kx, py2 + 2, kw, 12, 6); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
    D.roundRect(ctx, kx, py2 + 2, Math.max(4, kw * pLog(Pk)), 12, 6); ctx.fillStyle = accent2; ctx.fill();
    D.line(ctx, kx + kw * pLog(Ppk), py2 - 2, kx + kw * pLog(Ppk), py2 + 18, { color: D.withAlpha(gold, 0.8), lw: 1.5, dash: [3, 3] });
    D.text(ctx, `${fmtNum(sim.Q, 3)}`, kx, py2 + 32, { size: 9.4, family: 'mono', color: dim });
    D.text(ctx, 'P ölçeği: log 0,01 → 100 m²', kx + kw, py2 + 32, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,.42)', align: 'right' });
    // Yenilik geçmişi
    const nx = RB.x + 306, ny = RB.y + 74, nw = 278, nh = 118;
    D.panel(ctx, nx, ny - 16, nw, nh + 44, { fill: 'rgba(255,255,255,.025)', stroke: 'rgba(255,255,255,.07)', r: 11 });
    D.text(ctx, 'YENİLİK y(k) = z(k) − x̂⁻(k)', nx + 12, ny + 2, { size: 9.6, family: 'mono', weight: 600, color: accent2, ls: 0.6 });
    const yLim = Math.max(4, ...Array.from({ length: N_STEPS }, (_, i) => Math.abs(sim.y[i + 1]))) * 1.1;
    const yMid = ny + 12 + nh / 2;
    const yPx = (i) => nx + 14 + ((i - 1) / (N_STEPS - 1)) * (nw - 28);
    const yPy = (val) => yMid - (D.clamp(val, -yLim, yLim) / yLim) * (nh / 2 - 6);
    D.line(ctx, nx + 10, yMid, nx + nw - 10, yMid, { color: 'rgba(255,255,255,.24)', lw: 1.2 });
    // ±√S zarfı
    const curS = Math.sqrt(sim.S[k]);
    ctx.save(); ctx.fillStyle = D.withAlpha(accent2, 0.08);
    ctx.fillRect(nx + 12, yPy(curS), nw - 24, yPy(-curS) - yPy(curS));
    ctx.strokeStyle = D.withAlpha(accent2, 0.35); ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(nx + 12, yPy(curS)); ctx.lineTo(nx + nw - 12, yPy(curS)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(nx + 12, yPy(-curS)); ctx.lineTo(nx + nw - 12, yPy(-curS)); ctx.stroke();
    ctx.restore();
    for (let i = 1; i <= k; i++) {
      const xx = yPx(i), col = sim.y[i] >= 0 ? gold : '#f472b6';
      D.line(ctx, xx, yMid, xx, yPy(sim.y[i]), { color: i === k ? col : D.withAlpha(col, 0.55), lw: i === k ? 2.6 : 1.8 });
    }
    D.glowDot(ctx, yPx(k), yPy(yk), 3.6, '#fff', 10, 1);
    D.text(ctx, `±√S = ±${fmtNum(curS, 2)} m`, nx + nw - 12, ny + 2, { size: 9.4, family: 'mono', color: dim, align: 'right' });
    D.text(ctx, `y = ${yk >= 0 ? '+' : ''}${fmtNum(yk, 2)} m   ·   NIS = ${fmtNum(sim.nis[k], 2)}`, nx + 12, ny + nh + 20, { size: 10.4, family: 'mono', weight: 600, color: '#f6f9fd' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
