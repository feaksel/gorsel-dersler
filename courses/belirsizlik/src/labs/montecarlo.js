// Lab 06 — Monte Carlo Dağıtıcı & TİD Bütçe Trade-Off Tezgâhı (ch10–ch11)
import * as D from '../engine/draw.js';
import {
  LW, LH, labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip,
  bindRange, bindSeg, setRO, fmtNum,
} from './common.js';
import { drawEllipse } from '../chapters/helpers.js';

const { withAlpha, clamp } = D;

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function randn(rng) {
  const u1 = Math.max(1e-7, rng());
  const u2 = rng();
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

/** %95 Wilson skor güven aralığı (z = 1.96). */
function wilson95(k, n) {
  if (n <= 0) return [0, 0];
  const p = k / n;
  const z = 1.959964, z2 = z * z;
  const denom = 1 + z2 / n;
  const center = (p + z2 / (2 * n)) / denom;
  const half = (z * Math.sqrt((p * (1 - p)) / n + z2 / (4 * n * n))) / denom;
  return [clamp(center - half, 0, 1), clamp(center + half, 0, 1)];
}

export function render(root, meta) {
  const state = {
    n: 1500,
    target3s: 300,
    sRadar: 72,
    sIns: 50,
    sLat: 36,
    sCal: 14,
    seed: 91337,
  };

  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('m-n', 'Monte Carlo Koşum Sayısı (N)', [
        { v: 100, l: 'N = 100' }, { v: 500, l: 'N = 500' }, { v: 1500, l: 'N = 1 500' }, { v: 5000, l: 'N = 5 000' },
      ], state.n)}
      ${ctlSlider('m-tgt', 'TİD 3σ Sistem Hedefi', 150, 450, 10, state.target3s, (v) => `${fmtNum(v, 0)} m`)}
      ${ctlSlider('m-rad', 'Dış Radar İzi (1σ)', 20, 130, 2, state.sRadar, (v) => `${fmtNum(v, 0)} m`)}
      ${ctlSlider('m-ins', 'INS Sürüklenmesi (1σ)', 10, 100, 2, state.sIns, (v) => `${fmtNum(v, 0)} m`)}
      ${ctlSlider('m-lat', 'Veri Yaşı & Manevra (1σ)', 5, 90, 2, state.sLat, (v) => `${fmtNum(v, 0)} m`)}
      ${ctlSlider('m-cal', 'Kalibrasyon Artığı (1σ)', 2, 40, 1, state.sCal, (v) => `${fmtNum(v, 0)} m`)}
      <div class="ctl">
        <div class="ctl-top"><span class="ctl-label">Yeni Monte Carlo Koşumu</span><span class="ctl-val" data-val="m-seed">Koşum #1</span></div>
        <div class="seg"><button type="button" id="m-rerun" class="active">Yeniden Simüle Et</button></div>
      </div>
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-ana', l: 'Analitik 3σ / P_lock (2B)', big: true },
        { id: 'ro-mc', l: 'Monte Carlo P̂_lock (k / N)', big: true },
        { id: 'ro-ci', l: '%95 Wilson Güven Aralığı' },
        { id: 'ro-lev', l: 'En Yüksek TİD Kaldıracı' },
      ])}
    </div>
    ${labTip(meta)}
  `;

  const { ctx, prepare } = setupCanvas(root);

  function draw() {
    prepare();
    labBg(ctx, '#2dd4bf', '#f59e0b');

    const { n, target3s, sRadar, sIns, sLat, sCal, seed } = state;
    const varTot = sRadar * sRadar + sIns * sIns + sLat * sLat + sCal * sCal;
    const sig1 = Math.sqrt(varTot);
    const sig3 = 3 * sig1;
    // Analitik 2B dairesel hedef penceresi (yarıçap = target3s)
    const pAnalytic = (1 - Math.exp(-(target3s * target3s) / (2 * varTot))) * 100;

    // Gerçek N koşumlu Monte Carlo benzetimi
    const rng = mulberry32(seed);
    let hits = 0;
    const pts = [];
    const maxPlot = Math.min(n, 700);
    for (let i = 0; i < n; i++) {
      const ex = sRadar * randn(rng) + sIns * randn(rng) + sLat * randn(rng) + sCal * randn(rng);
      const ey = sRadar * randn(rng) + sIns * randn(rng) + sLat * randn(rng) + sCal * randn(rng);
      const r = Math.hypot(ex, ey);
      const ok = r <= target3s;
      if (ok) hits++;
      if (i < maxPlot) pts.push([ex, ey, ok]);
    }
    const pMc = (hits / n) * 100;
    const [ciLo, ciHi] = wilson95(hits, n);

    // Sol: Monte Carlo nokta bulutu + TİD hedef çemberi + Analitik 3σ elipsi
    D.panel(ctx, 28, 24, 596, 472, { fill: 'rgba(6,11,22,0.86)', stroke: 'rgba(45,212,191,0.34)', r: 16 });
    D.text(ctx, `MONTE CARLO NOKTA BULUTU (N = ${n.toLocaleString('tr-TR')}) vs. TİD SINIRI`, 50, 54, { size: 11.8, family: 'mono', weight: 700, color: '#2dd4bf' });

    const cx = 326, cy = 272;
    const maxR = Math.max(target3s * 1.28, sig3 * 1.15);
    const sc = 186 / maxR;
    D.line(ctx, cx - 194, cy, cx + 194, cy, { color: 'rgba(255,255,255,0.14)', lw: 1.2 });
    D.line(ctx, cx, cy - 194, cx, cy + 194, { color: 'rgba(255,255,255,0.14)', lw: 1.2 });

    // TİD hedef sınırı
    D.circle(ctx, cx, cy, target3s * sc, { fill: 'rgba(56,189,248,0.06)', stroke: '#38bdf8', lw: 2.6, dash: [7, 5] });
    // Analitik 3σ sınırı
    const passBudget = sig3 <= target3s;
    drawEllipse(ctx, cx, cy, sig3 * sc, sig3 * sc, 0, { stroke: passBudget ? '#34d399' : '#fb7185', lw: 2.4 });

    // Nokta bulutu
    for (const [ex, ey, ok] of pts) {
      const px = cx + ex * sc, py = cy - ey * sc;
      if (px > 42 && px < 610 && py > 66 && py < 480) {
        D.circle(ctx, px, py, ok ? 2.1 : 3.2, { fill: ok ? '#2dd4bf' : '#fb7185', alpha: ok ? 0.65 : 0.92 });
      }
    }
    D.glowDot(ctx, cx, cy, 4, '#ffffff', 12, 1);
    D.tag(ctx, 50, 466, passBudget ? `BÜTÇE UYGUN ✓  3σ=${fmtNum(sig3, 0)} m ≤ ${target3s} m` : `BÜTÇE AŞILDI!  3σ=${fmtNum(sig3, 0)} m > ${target3s} m`, {
      color: '#07101a', bg: passBudget ? '#34d399' : '#fb7185', size: 11.5, weight: 700,
    });

    // Sağ: Pareto Duyarlılık Grafiği (her parametreyi %20 iyileştirince toplam 3σ kaç metre düşer?)
    D.panel(ctx, 648, 24, 604, 472, { fill: 'rgba(6,11,22,0.86)', stroke: 'rgba(245,158,11,0.3)', r: 16 });
    D.text(ctx, 'TİD DUYARLILIK ANALİZİ (VARYANS PAYI w_i VE −%20 KALDIRACI)', 672, 54, { size: 11.8, family: 'mono', weight: 700, color: '#f59e0b' });

    const comps = [
      { l: 'Dış Radar İzi (σ_radar)', s: sRadar, col: '#38bdf8' },
      { l: 'INS Sürüklenmesi (σ_INS)', s: sIns, col: '#a78bfa' },
      { l: 'Veri Yaşı & Manevra (σ_τ)', s: sLat, col: '#f59e0b' },
      { l: 'Kalibrasyon Artığı (σ_kal)', s: sCal, col: '#34d399' },
    ].map((c) => {
      const w = (c.s * c.s) / Math.max(1e-6, varTot);
      const reduced3s = 3 * Math.sqrt(varTot - c.s * c.s + (c.s * 0.8) ** 2);
      return { ...c, w, gain3s: sig3 - reduced3s };
    }).sort((a, b) => b.w - a.w);

    comps.forEach((c, i) => {
      const y = 92 + i * 74;
      D.text(ctx, `${i + 1}. ${c.l} (${c.s} m)`, 672, y, { size: 12.2, family: 'mono', color: '#e2ecfb' });
      D.text(ctx, `%${fmtNum(c.w * 100, 1)} varyans  ·  −%20 ⇒ −${fmtNum(c.gain3s, 1)} m`, 1228, y, { size: 11.8, family: 'mono', weight: 700, color: c.col, align: 'right' });
      D.roundRect(ctx, 672, y + 10, 556, 18, 7); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
      D.roundRect(ctx, 672, y + 10, Math.max(8, 556 * clamp(c.w, 0, 1)), 18, 7); ctx.fillStyle = c.col; ctx.fill();
    });

    // Alt Wilson Güven Aralığı çubuğu
    D.line(ctx, 672, 392, 1228, 392, { color: 'rgba(255,255,255,0.1)', lw: 1 });
    D.text(ctx, `%95 WİLSON GÜVEN ARALIĞI (N = ${n}) — ANALİTİK vs MONTE CARLO`, 672, 418, { size: 11.2, family: 'mono', weight: 700, color: '#2dd4bf' });
    const bx = 672, bw = 556, by = 434;
    D.roundRect(ctx, bx, by, bw, 16, 8); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    const mapP = (p) => bx + clamp((p - 50) / 50, 0, 1) * bw;
    const xLo = mapP(ciLo * 100), xHi = mapP(ciHi * 100);
    D.roundRect(ctx, xLo, by, Math.max(6, xHi - xLo), 16, 8); ctx.fillStyle = withAlpha('#2dd4bf', 0.45); ctx.fill();
    D.glowDot(ctx, mapP(pMc), by + 8, 5.5, '#2dd4bf', 14, 1);
    D.line(ctx, mapP(pAnalytic), by - 5, mapP(pAnalytic), by + 21, { color: '#f59e0b', lw: 2.2 });
    D.text(ctx, `Analitik: %${fmtNum(pAnalytic, 2)}  |  MC: %${fmtNum(pMc, 2)}  |  Wilson %95: [%${fmtNum(ciLo * 100, 1)}, %${fmtNum(ciHi * 100, 1)}]`, 950, 474, { size: 11.5, family: 'mono', color: '#eef4fc', align: 'center' });

    setRO(root, 'ro-ana', `${fmtNum(sig3, 0)} m / %${fmtNum(pAnalytic, 2)}`);
    setRO(root, 'ro-mc', `%${fmtNum(pMc, 2)} (${hits}/${n})`);
    setRO(root, 'ro-ci', `[%${fmtNum(ciLo * 100, 1)} – %${fmtNum(ciHi * 100, 1)}]`);
    setRO(root, 'ro-lev', `${comps[0].l.split(' (')[0]} (%${fmtNum(comps[0].w * 100, 0)})`);
  }

  let runIdx = 1;
  bindSeg(root, 'm-n', state, 'n', draw, Number);
  bindRange(root, 'm-tgt', state, 'target3s', (v) => `${fmtNum(v, 0)} m`, draw);
  bindRange(root, 'm-rad', state, 'sRadar', (v) => `${fmtNum(v, 0)} m`, draw);
  bindRange(root, 'm-ins', state, 'sIns', (v) => `${fmtNum(v, 0)} m`, draw);
  bindRange(root, 'm-lat', state, 'sLat', (v) => `${fmtNum(v, 0)} m`, draw);
  bindRange(root, 'm-cal', state, 'sCal', (v) => `${fmtNum(v, 0)} m`, draw);
  root.querySelector('#m-rerun').addEventListener('click', () => {
    state.seed += 104729;
    runIdx++;
    const el = root.querySelector('[data-val="m-seed"]');
    if (el) el.textContent = `Koşum #${runIdx}`;
    draw();
  });

  draw();
  return { destroy() {} };
}
