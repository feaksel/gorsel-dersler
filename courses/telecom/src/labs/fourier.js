// Lab 01 — Harmonik Sentez: kare / testere / üçgen dalgayı harmoniklerle inşa et
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const NOISE = Array.from({ length: 1024 }, (_, i) => D.rand(i * 1.731 + 3.1) * 2 - 1);
function sampleNoise(x) {
  const i = Math.floor(x), f = x - i;
  const a = NOISE[((i % 1024) + 1024) % 1024], b = NOISE[(((i + 1) % 1024) + 1024) % 1024];
  return a * (1 - f) + b * f;
}

const KINDS = {
  square: {
    name: 'Kare dalga', formula: 'x(t) ≈ (4/π) [ sin(ω₀t) + 1/3 sin(3ω₀t) + 1/5 sin(5ω₀t) + … ]',
    ideal: (ph) => (Math.sin(ph) >= 0 ? 1 : -1),
    terms: (N, ph) => {
      const out = [];
      for (let n = 1; n <= N; n += 2) out.push({ n, a: 4 / (Math.PI * n), ph: Math.sin(n * ph) });
      return out;
    },
  },
  saw: {
    name: 'Testere dalga', formula: 'x(t) ≈ (2/π) [ sin(ω₀t) − 1/2 sin(2ω₀t) + 1/3 sin(3ω₀t) − … ]',
    ideal: (ph) => 2 * D.mod(ph / (2 * Math.PI) + 0.5, 1) - 1,
    terms: (N, ph) => {
      const out = [];
      for (let n = 1; n <= N; n++) out.push({ n, a: (2 / (Math.PI * n)) * (((n - 1) % 2 === 0) ? 1 : -1), ph: Math.sin(n * ph) });
      return out;
    },
  },
  tri: {
    name: 'Üçgen dalga', formula: 'x(t) ≈ (8/π²) [ sin(ω₀t) − 1/3² sin(3ω₀t) + 1/5² sin(5ω₀t) − … ]',
    ideal: (ph) => (2 / Math.PI) * Math.asin(Math.sin(ph)),
    terms: (N, ph) => {
      const out = [];
      for (let n = 1; n <= N; n += 2) out.push({ n, a: (8 / (Math.PI * Math.PI * n * n)) * (((n - 1) / 2) % 2 === 0 ? 1 : -1), ph: Math.sin(n * ph) });
      return out;
    },
  },
};

function sumTerms(kind, N, ph) {
  return KINDS[kind].terms(N, ph).reduce((s, c) => s + c.a * c.ph, 0);
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Harmonik sentez osiloskobu ve spektrum"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-kind', 'Hedef dalga', [{ v: 'square', l: 'Kare' }, { v: 'saw', l: 'Testere' }, { v: 'tri', l: 'Üçgen' }], 'square')}
      ${ctlSlider('r-harm', 'En yüksek harmonik (n_maks)', 1, 15, 1, 9, (v) => `${v}`)}
      ${ctlSlider('r-noise', 'Gürültü', 0, 30, 1, 0, (v) => `%${v}`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([{ id: 'ro-terms', l: 'Terim' }, { id: 'ro-bw', l: 'Bant ihtiyacı' }, { id: 'ro-gibbs', l: 'Tepe aşımı (Gibbs)' }, { id: 'ro-err', l: 'Hata (RMS)' }])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { kind: 'square', N: 9, noise: 0 };
  bindSeg(root, 'seg-kind', state, 'kind');
  bindRange(root, 'r-harm', state, 'N', (v) => `${v}`);
  bindRange(root, 'r-noise', state, 'noise', (v) => `%${v}`);

  const measure = () => {
    const K = KINDS[state.kind];
    let maxV = 0, maxIdeal = 0, err2 = 0;
    const N = state.N;
    const M = 360;
    for (let i = 0; i < M; i++) {
      const ph = (i / M) * Math.PI * 2;
      const v = sumTerms(state.kind, N, ph);
      const id = K.ideal(ph);
      maxV = Math.max(maxV, v); maxIdeal = Math.max(maxIdeal, id);
      err2 += (v - id) * (v - id);
    }
    const rms = Math.sqrt(err2 / M);
    const idealRms = Math.sqrt(Array.from({ length: M }, (_, i) => K.ideal((i / M) * Math.PI * 2) ** 2).reduce((a, b) => a + b, 0) / M);
    const jump = state.kind === 'tri' ? maxIdeal : 2 * maxIdeal; // kare/testere sıçrama yüksekliği Δ = 2
    return { overshoot: Math.max(0, ((maxV - maxIdeal) / Math.max(0.001, jump)) * 100), rmsPct: (rms / idealRms) * 100, maxV };
  };

  function draw(t) {
    prepare();
    labBg(ctx, '#4fd1e3', '#9a8cff');
    const K = KINDS[state.kind], accent = '#4fd1e3', accent2 = '#9a8cff', amber = '#fbbf24';
    const terms = K.terms(state.N, 0);
    const m = measure();
    setRO(root, 'ro-terms', `${terms.length} terim`);
    const maxHarm = terms.length ? terms[terms.length - 1].n : 1;
    setRO(root, 'ro-bw', `≈ ${maxHarm} × f₀`);
    setRO(root, 'ro-gibbs', `%${fmtNum(m.overshoot, 1)}`);
    setRO(root, 'ro-err', `%${fmtNum(m.rmsPct, 1)}`);

    // ---------- Zaman paneli ----------
    const P1 = { x: 36, y: 34, w: 792, h: 300 };
    D.panel(ctx, P1.x, P1.y, P1.w, P1.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'ZAMAN ALANI', P1.x + 20, P1.y + 28, { size: 11.5, family: 'mono', weight: 600, color: accent, ls: 1.6 });
    D.text(ctx, `${K.name} · N = ${state.N}`, P1.x + P1.w - 20, P1.y + 28, { size: 12.5, family: 'mono', color: 'rgba(214,229,248,0.62)', align: 'right' });
    const x0 = P1.x + 36, x1 = P1.x + P1.w - 26; // 2 tur görünür
    const wPlot = x1 - x0, yc = P1.y + 162, amp = 76;
    // Izgara
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1;
    for (let i = 1; i < 5; i++) { const yy = P1.y + 44 + (i * (P1.h - 64)) / 5; ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x1, yy); ctx.stroke(); }
    for (let i = 1; i < 10; i++) { const xx = x0 + (wPlot * i) / 10; ctx.beginPath(); ctx.moveTo(xx, P1.y + 44); ctx.lineTo(xx, P1.y + P1.h - 20); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.beginPath(); ctx.moveTo(x0, yc); ctx.lineTo(x1, yc); ctx.stroke();
    ctx.restore();
    const phaseOf = (u) => D.TAU * (u * 2) - t * 0.9;
    // İdeal hedef (kesikli; amp negatif: +1 yukarı)
    D.plot(ctx, (u) => K.ideal(phaseOf(u)), { x: x0, y: yc, w: wPlot, amp: -amp, color: 'rgba(226,236,250,0.42)', lw: 1.8, dash: [5, 6], samples: 320 });
    // İlk birkaç harmoniğin soluk izleri
    const shown = terms.slice(0, 4);
    shown.forEach((c, idx) => {
      D.plot(ctx, (u) => c.a * Math.sin(c.n * phaseOf(u)), { x: x0, y: yc, w: wPlot, amp: -amp, color: idx === 0 ? amber : accent, lw: 1.3, alpha: 0.3 - idx * 0.04, samples: 260 });
    });
    // Bileşke (gürültülü)
    const noiseAmt = state.noise / 100;
    D.plot(ctx, (u, _v, tt) => {
      const ph = phaseOf(u);
      const v = sumTerms(state.kind, state.N, ph);
      const nz = noiseAmt * 0.5 * sampleNoise(u * 760 + t * 140);
      return D.clamp(v + nz, -1.75, 1.75);
    }, { x: x0, y: yc, w: wPlot, amp: -amp, color: accent2, lw: 2.8, glow: 14, samples: 420 });
    // Efsane
    const lx = P1.x + 22, ly = P1.y + P1.h - 18;
    D.line(ctx, lx, ly, lx + 18, ly, { color: 'rgba(226,236,250,0.5)', lw: 1.8, dash: [4, 4] });
    D.text(ctx, 'ideal hedef', lx + 25, ly + 1, { size: 11.5, family: 'mono', color: 'rgba(212,226,246,0.6)', baseline: 'middle' });
    D.line(ctx, lx + 132, ly, lx + 150, ly, { color: accent2, lw: 2.6 });
    D.text(ctx, 'sentez (N harmonik)', lx + 157, ly + 1, { size: 11.5, family: 'mono', color: 'rgba(212,226,246,0.6)', baseline: 'middle' });
    D.text(ctx, '−1', x0 - 10, yc + amp, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.4)', align: 'right', baseline: 'middle' });
    D.text(ctx, '+1', x0 - 10, yc - amp, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.4)', align: 'right', baseline: 'middle' });
    // Gibbs işaretçisi (kare ve testere dalgada canlı sıçrama tepesini izler)
    if ((state.kind === 'square' || state.kind === 'saw') && state.N >= 3 && m.overshoot > 4) {
      const peakPh = state.kind === 'square' ? Math.PI / (state.N + 1) : Math.PI - Math.PI / (state.N + 1);
      // phaseOf(u) = 4π u - t*0.9 ≡ peakPh (mod 2π) → [0.18, 0.82] aralığındaki ilk u'yu bul
      let uPeak = D.mod((peakPh + t * 0.9) / (D.TAU * 2), 0.5);
      if (uPeak < 0.25) uPeak += 0.5;
      const gx = x0 + uPeak * wPlot;
      const gy = yc - sumTerms(state.kind, state.N, phaseOf(uPeak)) * amp;
      const tagX = D.clamp(gx + 86, P1.x + 140, P1.x + P1.w - 22);
      D.text(ctx, `Gibbs ≈ %${fmtNum(m.overshoot, 1)}`, tagX, P1.y + 52, { size: 11.8, family: 'mono', weight: 600, color: amber, align: 'right' });
      D.arrow(ctx, tagX - 58, P1.y + 58, gx + 4, gy - 4, { color: amber, lw: 1.6, head: 7, curve: 0.14, alpha: 0.88 });
      D.glowDot(ctx, gx, gy, 3.6, amber, 10, 0.95);
    }

    // ---------- Spektrum paneli ----------
    const P2 = { x: 852, y: 34, w: 392, h: 300 };
    D.panel(ctx, P2.x, P2.y, P2.w, P2.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'FREKANS SPEKTRUMU', P2.x + 20, P2.y + 28, { size: 11.5, family: 'mono', weight: 600, color: accent, ls: 1.6 });
    const baseY = P2.y + P2.h - 40, topY = P2.y + 58, slotW = (P2.w - 48) / 15;
    // Eksen
    D.line(ctx, P2.x + 24, baseY, P2.x + P2.w - 20, baseY, { color: 'rgba(255,255,255,0.22)', lw: 1.3 });
    const includedN = new Set(terms.map((c) => c.n));
    const allTerms = K.terms(15, 0).reduce((map, c) => { map[c.n] = Math.abs(c.a); return map; }, {});
    const ampMax = 4 / Math.PI;
    // Gürültü tabanı
    if (noiseAmt > 0) {
      const nh = noiseAmt * 0.9 * (baseY - topY) * 0.5;
      const ng = ctx.createLinearGradient(0, baseY - nh, 0, baseY);
      ng.addColorStop(0, 'rgba(255,255,255,0.03)'); ng.addColorStop(1, 'rgba(180,200,230,0.2)');
      ctx.fillStyle = ng; ctx.fillRect(P2.x + 24, baseY - nh, P2.w - 44, nh);
      D.text(ctx, 'gürültü tabanı', P2.x + P2.w - 24, baseY - nh - 7, { size: 10, family: 'mono', color: 'rgba(200,218,242,0.55)', align: 'right' });
    }
    for (let n = 1; n <= 15; n++) {
      const bx = P2.x + 24 + (n - 1) * slotW;
      const a = allTerms[n] || 0;
      const hFull = (a / ampMax) * (baseY - topY - 4);
      const active = includedN.has(n);
      if (a > 0) {
        // Hayalet (dahil edilmemiş harmonik)
        if (!active) {
          D.roundRect(ctx, bx + 3, baseY - hFull, slotW - 6, hFull, 4);
          ctx.fillStyle = 'rgba(255,255,255,0.055)'; ctx.fill();
        } else {
          ctx.save();
          ctx.shadowColor = amber; ctx.shadowBlur = 12;
          const g = ctx.createLinearGradient(0, baseY - hFull, 0, baseY);
          g.addColorStop(0, amber); g.addColorStop(1, 'rgba(251,191,36,0.35)');
          D.roundRect(ctx, bx + 3, baseY - hFull, slotW - 6, hFull, 4);
          ctx.fillStyle = g; ctx.fill();
          ctx.restore();
        }
        D.text(ctx, `${n}`, bx + slotW / 2, baseY + 17, { size: 10.2, family: 'mono', color: active ? 'rgba(232,241,252,0.8)' : 'rgba(200,218,242,0.32)', align: 'center' });
      }
    }
    D.text(ctx, state.kind === 'tri' ? 'harmonik numarası n · genlik ∝ 1/n²' : 'harmonik numarası n · genlik ∝ 1/n', P2.x + P2.w / 2, P2.y + P2.h - 10, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.42)', align: 'center' });

    // ---------- Alt formül & içgörü şeridi ----------
    const P3 = { x: 36, y: 352, w: 1208, h: 136 };
    D.panel(ctx, P3.x, P3.y, P3.w, P3.h, { fill: 'rgba(8,14,26,0.66)', stroke: 'rgba(255,255,255,0.08)', r: 18 });
    D.text(ctx, 'FOURIER SERİSİ', P3.x + 22, P3.y + 28, { size: 10.8, family: 'mono', weight: 600, color: accent, ls: 1.5 });
    D.text(ctx, K.formula, P3.x + 22, P3.y + 62, { size: 22, family: 'mono', weight: 500, color: '#f4f8fd' });
    D.text(ctx, state.noise > 0 ? 'Gürültü zaman dalgasını bozar; spektrumda tüm frekanslara yayılan bir taban ekler.' : 'Daha dik kenar = daha yüksek harmonikler = daha geniş bant. Gibbs taşması, sonlu harmonik sayısının kaçınılmaz imzasıdır.', P3.x + 22, P3.y + 98, { size: 15, family: 'body', color: 'rgba(216,229,246,0.7)' });
    D.tag(ctx, P3.x + P3.w - 22, P3.y + 32, `BANT ≈ ${maxHarm}·f₀`, { color: amber, bg: 'rgba(251,191,36,0.1)', border: 'rgba(251,191,36,0.3)', size: 13, align: 'right', upper: true, ls: 0.6 });
    D.tag(ctx, P3.x + P3.w - 22, P3.y + 76, `RMS HATA %${fmtNum(m.rmsPct, 1)}`, { color: accent, bg: 'rgba(79,209,227,0.1)', border: 'rgba(79,209,227,0.3)', size: 13, align: 'right', upper: true, ls: 0.6 });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
