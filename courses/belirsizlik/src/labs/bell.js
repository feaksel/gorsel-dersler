// Lab 01 — Çan Eğrisi, Bias & 1σ–2σ–3σ Örneklem Tezgâhı (ch01)
import * as D from '../engine/draw.js';
import {
  LW, LH, labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip,
  bindRange, bindSeg, setRO, fmtNum, fmtSigned,
} from './common.js';
import { normCdf } from '../chapters/helpers.js';

const { withAlpha, clamp, lerp } = D;

function randn(rng) {
  const u1 = Math.max(1e-7, rng());
  const u2 = rng();
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function render(root, meta) {
  const state = { bias: 0, sigma: 20, n: 1000, seed: 202601 };
  let samples = [];

  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('b-bias', 'Sistematik Sapma (Bias)', -40, 40, 1, state.bias, (v) => `${fmtSigned(v, 0)} m`)}
      ${ctlSlider('b-sig', 'Standart Sapma (1σ)', 5, 40, 1, state.sigma, (v) => `${fmtNum(v, 0)} m`)}
      ${ctlSeg('b-n', 'Ölçüm Atış Sayısı (N)', [
        { v: 10, l: '10 Atış' }, { v: 100, l: '100 Atış' }, { v: 1000, l: '1 000 Atış' },
      ], state.n)}
      <div class="ctl">
        <div class="ctl-top"><span class="ctl-label">Yeni Ölçüm Serisi</span><span class="ctl-val" data-val="b-seed">Tohum #1</span></div>
        <div class="seg"><button type="button" id="b-fire" class="active">Tek Tıkla Ölçüm Atışı Yap</button></div>
      </div>
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-rms', l: 'Toplam RMS = √(b²+σ²)', big: true },
        { id: 'ro-s1', l: '±1σ Penceresi (Gerçek / Teorik)' },
        { id: 'ro-s2', l: '±2σ Penceresi (Gerçek / Teorik)' },
        { id: 'ro-s3', l: '±3σ Penceresi (Gerçek / Teorik)', big: true },
      ])}
    </div>
    ${labTip(meta)}
  `;

  const { ctx, prepare } = setupCanvas(root);

  function generate() {
    const rng = mulberry32(state.seed);
    samples = [];
    for (let i = 0; i < state.n; i++) {
      samples.push(state.bias + state.sigma * randn(rng));
    }
  }

  function draw() {
    prepare();
    labBg(ctx, '#38bdf8', '#f59e0b');

    const xMin = -120, xMax = 120;
    const gx = 72, gy = 54, gw = 830, gh = 390;
    const px = (v) => gx + ((v - xMin) / (xMax - xMin)) * gw;

    // 1σ, 2σ, 3σ referans bantları (gerçek 0 merkezli pencere)
    const bands = [
      { k: 3, col: '#f59e0b', a: 0.08 },
      { k: 2, col: '#38bdf8', a: 0.11 },
      { k: 1, col: '#34d399', a: 0.14 },
    ];
    bands.forEach((b) => {
      const lx = px(clamp(-b.k * state.sigma, xMin, xMax));
      const rx = px(clamp(b.k * state.sigma, xMin, xMax));
      ctx.fillStyle = withAlpha(b.col, b.a);
      ctx.fillRect(lx, gy, rx - lx, gh);
    });

    // Histogram (36 kutu)
    const bins = 36;
    const binW = (xMax - xMin) / bins;
    const counts = new Array(bins).fill(0);
    for (const s of samples) {
      const idx = Math.floor((s - xMin) / binW);
      if (idx >= 0 && idx < bins) counts[idx]++;
    }
    const pdfPeak = 1 / (state.sigma * Math.sqrt(2 * Math.PI));
    const histMaxDens = Math.max(pdfPeak * 1.15, ...counts.map((c) => c / (Math.max(1, samples.length) * binW)));
    const py = (dens) => gy + gh - (dens / histMaxDens) * (gh - 22);

    counts.forEach((c, i) => {
      const dens = c / (Math.max(1, samples.length) * binW);
      const bx = px(xMin + i * binW) + 1.5;
      const bw = (gw / bins) - 3;
      const by = py(dens);
      const mid = xMin + (i + 0.5) * binW;
      const col = Math.abs(mid) <= state.sigma ? '#34d399' : Math.abs(mid) <= 2 * state.sigma ? '#38bdf8' : Math.abs(mid) <= 3 * state.sigma ? '#f59e0b' : '#fb7185';
      D.roundRect(ctx, bx, by, Math.max(2, bw), Math.max(0, gy + gh - by), 3);
      ctx.fillStyle = withAlpha(col, 0.58);
      ctx.fill();
    });

    // Teorik Gauss eğrisi
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i <= 220; i++) {
      const v = lerp(xMin, xMax, i / 220);
      const dens = Math.exp(-0.5 * ((v - state.bias) / state.sigma) ** 2) / (state.sigma * Math.sqrt(2 * Math.PI));
      const xx = px(v), yy = py(dens);
      if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
    }
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.8; ctx.shadowColor = '#38bdf8'; ctx.shadowBlur = 12; ctx.stroke();
    ctx.restore();

    // Eksenler ve işaretler
    D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.34)', lw: 1.6 });
    D.line(ctx, px(0), gy, px(0), gy + gh, { color: 'rgba(255,255,255,0.4)', lw: 1.5, dash: [4, 4] });
    if (Math.abs(state.bias) > 0.5) {
      D.line(ctx, px(state.bias), gy + 12, px(state.bias), gy + gh, { color: '#f59e0b', lw: 2 });
      D.tag(ctx, px(state.bias), gy + 16, `μ = ${fmtSigned(state.bias, 0)} m`, { color: '#07101a', bg: '#f59e0b', size: 10.5, weight: 700, align: 'center' });
    }
    [-100, -60, -30, 0, 30, 60, 100].forEach((v) => {
      D.text(ctx, `${v} m`, px(v), gy + gh + 22, { size: 11.5, family: 'mono', color: v === 0 ? '#fff' : 'rgba(205,222,244,0.58)', align: 'center' });
    });
    D.text(ctx, `CANLI HİSTOGRAM (N = ${state.n}) + TEORİK GAUSS ÇANI`, gx, 32, { size: 12, family: 'mono', weight: 700, color: '#38bdf8' });

    // Sağ bilgi paneli: Gerçek vs Teorik 1σ–2σ–3σ (0 merkezli pencere)
    const meanEmp = samples.reduce((a, b) => a + b, 0) / Math.max(1, samples.length);
    const varEmp = samples.reduce((a, b) => a + (b - meanEmp) ** 2, 0) / Math.max(1, samples.length - 1);
    const sigEmp = Math.sqrt(varEmp);
    const rmsTheo = Math.hypot(state.bias, state.sigma);

    const calcRate = (k) => {
      const lim = k * state.sigma;
      const emp = (samples.filter((s) => Math.abs(s) <= lim).length / Math.max(1, samples.length)) * 100;
      const theo = (normCdf((lim - state.bias) / state.sigma) - normCdf((-lim - state.bias) / state.sigma)) * 100;
      return { emp, theo };
    };
    const r1 = calcRate(1), r2 = calcRate(2), r3 = calcRate(3);

    D.panel(ctx, 932, 34, 320, 452, { fill: 'rgba(6,11,22,0.85)', stroke: 'rgba(56,189,248,0.32)', r: 16 });
    D.text(ctx, 'ÖRNEKLEM vs. TEORİK', 954, 66, { size: 12, family: 'mono', weight: 700, color: '#38bdf8' });
    const rows = [
      ['Örneklem Ortalaması', `${fmtSigned(meanEmp, 1)} m`, '#f59e0b'],
      ['Örneklem 1σ (s)', `${fmtNum(sigEmp, 1)} m`, '#38bdf8'],
      ['3σ Tasarım Sınırı', `±${fmtNum(3 * state.sigma, 0)} m`, '#34d399'],
    ];
    rows.forEach(([l, v, c], i) => {
      const y = 94 + i * 54;
      D.text(ctx, l, 954, y + 12, { size: 11.5, family: 'mono', color: 'rgba(205,222,244,0.62)' });
      D.text(ctx, v, 954, y + 36, { size: 20, family: 'mono', weight: 700, color: c });
    });
    D.line(ctx, 954, 266, 1230, 266, { color: 'rgba(255,255,255,0.1)', lw: 1 });
    D.text(ctx, '0 MERKEZLİ PENCERE KAPSAMA', 954, 294, { size: 11, family: 'mono', weight: 700, color: '#f59e0b' });
    [['±1σ', r1, '#34d399'], ['±2σ', r2, '#38bdf8'], ['±3σ', r3, '#f59e0b']].forEach(([lbl, r, c], i) => {
      const y = 324 + i * 50;
      D.text(ctx, lbl, 954, y + 12, { size: 13, family: 'mono', weight: 700, color: c });
      D.text(ctx, `Ölçülen %${fmtNum(r.emp, 1)} · Teorik %${fmtNum(r.theo, 1)}`, 1230, y + 12, { size: 11.5, family: 'mono', color: '#eef4fc', align: 'right' });
      D.roundRect(ctx, 954, y + 20, 276, 9, 4.5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
      D.roundRect(ctx, 954, y + 20, 276 * clamp(r.emp / 100, 0, 1), 9, 4.5); ctx.fillStyle = c; ctx.fill();
    });

    setRO(root, 'ro-rms', `${fmtNum(rmsTheo, 1)} m`);
    setRO(root, 'ro-s1', `%${fmtNum(r1.emp, 1)} / %${fmtNum(r1.theo, 1)}`);
    setRO(root, 'ro-s2', `%${fmtNum(r2.emp, 1)} / %${fmtNum(r2.theo, 1)}`);
    setRO(root, 'ro-s3', `%${fmtNum(r3.emp, 2)} / %${fmtNum(r3.theo, 2)}`);
  }

  let shotCount = 1;
  const update = () => { generate(); draw(); };
  bindRange(root, 'b-bias', state, 'bias', (v) => `${fmtSigned(v, 0)} m`, update);
  bindRange(root, 'b-sig', state, 'sigma', (v) => `${fmtNum(v, 0)} m`, update);
  bindSeg(root, 'b-n', state, 'n', update, Number);
  root.querySelector('#b-fire').addEventListener('click', () => {
    state.seed += 7919;
    shotCount++;
    const el = root.querySelector('[data-val="b-seed"]');
    if (el) el.textContent = `Tohum #${shotCount}`;
    update();
  });

  update();
  return { destroy() {} };
}
