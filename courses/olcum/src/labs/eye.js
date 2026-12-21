// Lab 05 — Göz Diyagramı & Jitter: bit hızı, gürültü, jitter, kenar süresi, maske, histogram, bathtub
import * as D from '../engine/draw.js';
import * as H from '../engine/hud.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const { TAU, clamp, mod, withAlpha, roundRect, rand } = D;
const { amber: A, cyan: B, green: G, red: R, violet: V } = H.C;

function erfc(x) {
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const poly = (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t;
  const erfcPos = poly * Math.exp(-ax * ax);
  return x >= 0 ? erfcPos : 2 - erfcPos;
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Göz diyagramı, TIE histogramı ve bathtub eğrisi"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-rate', 'Bit hızı', [{ v: 1, l: '1 Gbit/s' }, { v: 2.5, l: '2,5 Gbit/s' }, { v: 5, l: '5 Gbit/s' }], 1)}
      ${ctlSlider('r-noise', 'Gürültü σ', 0, 120, 5, 25, (v) => `${v} mV`)}
      ${ctlSlider('r-rj', 'Rastgele jitter (rms)', 0, 80, 1, 15, (v) => `${v} ps`)}
      ${ctlSlider('r-dj', 'Belirlenimli jitter', 0, 100, 5, 20, (v) => `${v} ps`)}
      ${ctlSlider('r-tr', 'Kenar süresi (10–90)', 50, 400, 10, 100, (v) => `${v} ps`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-eye', l: 'Göz açıklığı (yükseklik)', big: true },
        { id: 'ro-width', l: 'Göz genişliği' },
        { id: 'ro-ui', l: 'Birim aralığı (UI)' },
        { id: 'ro-tj', l: 'TJ @ BER 1e−12' },
        { id: 'ro-mask', l: 'Maske' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { rate: 1, noise: 25, rj: 15, dj: 20, tr: 100 };
  bindSeg(root, 'seg-rate', state, 'rate', () => {}, (v) => Number(v));
  bindRange(root, 'r-noise', state, 'noise', (v) => `${v} mV`);
  bindRange(root, 'r-rj', state, 'rj', (v) => `${v} ps`);
  bindRange(root, 'r-dj', state, 'dj', (v) => `${v} ps`);
  bindRange(root, 'r-tr', state, 'tr', (v) => `${v} ps`);

  const PATTERNS = [];
  for (let i = 0; i < 30; i++) PATTERNS.push([Math.floor(rand(i * 3.1 + 1) * 2), Math.floor(rand(i * 5.7 + 2) * 2), Math.floor(rand(i * 8.3 + 4) * 2)]);

  const calc = () => {
    const ui = 1000 / state.rate; // ps
    const eyeH = Math.max(0, 800 - 8 * state.noise); // mV
    const eyeW = Math.max(0, ui - state.tr - 6 * state.rj - state.dj); // ps
    const tj = 14 * state.rj + state.dj; // ps @ BER 1e-12
    const q = state.noise > 0 ? 400 / state.noise : Infinity;
    const maskPass = eyeH >= 300 && eyeW >= 0.35 * ui;
    const sigma = state.rj + state.dj / 4;
    return { ui, eyeH, eyeW, tj, q, maskPass, sigma };
  };

  function draw(t) {
    prepare();
    labBg(ctx, '#ffd166', '#5ad7e8');
    const c = calc();
    // Sol: göz diyagramı
    const sc = H.screen(ctx, 24, 22, 760, 476, {
      label: `GÖZ DİYAGRAMI · ${state.rate} Gbit/s`,
      sub: `UI ${fmtNum(c.ui, 0)} ps · σ ${state.noise} mV · RJ ${state.rj} ps`,
      color: B, cols: 10, rows: 8,
    });
    const cy = sc.y + sc.h / 2;
    const swing = sc.h * 0.56; // 800 mV tam açıklık
    const pxPerMv = swing / 800;
    const pxPerPs = sc.w / (2 * c.ui); // 2 UI pencere
    const trFrac = clamp((state.tr / c.ui) * 0.5, 0.015, 0.45); // 2 UI içinde
    const smooth = (x) => x * x * (3 - 2 * x);
    ctx.save(); roundRect(ctx, sc.x, sc.y, sc.w, sc.h, 7); ctx.clip();
    PATTERNS.forEach((p, i) => {
      const jit = (state.dj * (rand(i * 2.3 + 9) - 0.5) * 2 + state.rj * (rand(i * 3.7 + 11) - 0.5) * 2.4) / (2 * c.ui);
      const vOff = state.noise * (rand(i * 5.1 + 13) - 0.5) * 2.2 / 800;
      const wobble = 0.012 * Math.sin(t * 1.4 + i * 1.8);
      ctx.beginPath();
      for (let k = 0; k <= 60; k++) {
        const x = k / 60;
        const tt = x + jit + wobble;
        let v;
        if (tt < 0.25) v = p[0];
        else if (tt < 0.5) v = D.lerp(p[0], p[1], smooth(clamp((tt - 0.25) / trFrac, 0, 1)));
        else if (tt < 0.75) v = D.lerp(p[1], p[2], smooth(clamp((tt - 0.5) / trFrac, 0, 1)));
        else v = p[2];
        const val = (v ? 0.5 : -0.5) + vOff;
        const px = sc.x + x * sc.w;
        const py = cy - val * swing;
        if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = i % 3 === 0 ? withAlpha(B, 0.62) : withAlpha(A, 0.42);
      ctx.lineWidth = 1.3; ctx.stroke();
    });
    ctx.restore();
    // maske (yükseklik 300 mV, genişlik 0.35 UI)
    const maskH = 300 * pxPerMv * 0.5;
    const maskW = 0.35 * c.ui * pxPerPs * 0.5;
    const mcx = sc.x + sc.w * 0.5, mcy = cy;
    const maskPts = [[mcx - maskW, mcy], [mcx - maskW * 0.45, mcy - maskH], [mcx + maskW * 0.45, mcy - maskH], [mcx + maskW, mcy], [mcx + maskW * 0.45, mcy + maskH], [mcx - maskW * 0.45, mcy + maskH]];
    D.polygon(ctx, maskPts, { fill: withAlpha(c.maskPass ? G : R, 0.1), stroke: withAlpha(c.maskPass ? G : R, 0.75), lw: 1.5 });
    D.text(ctx, 'MASKE', mcx, mcy + 4, { size: 9.6, family: 'mono', weight: 700, color: c.maskPass ? G : R, align: 'center' });
    // göz ölçü okları
    const ehPx = c.eyeH * pxPerMv;
    D.line(ctx, sc.x + sc.w * 0.25, cy - ehPx / 2, sc.x + sc.w * 0.25, cy + ehPx / 2, { color: withAlpha(G, 0.55), lw: 1.3 });
    D.text(ctx, `${fmtNum(c.eyeH, 0)} mV`, sc.x + sc.w * 0.25 - 8, cy, { size: 9.4, family: 'mono', weight: 700, color: G, align: 'right' });
    const ewPx = c.eyeW * pxPerPs;
    const yEw = cy + swing * 0.5 + 34;
    D.line(ctx, mcx - ewPx / 2, yEw, mcx + ewPx / 2, yEw, { color: withAlpha(B, 0.7), lw: 1.4 });
    D.text(ctx, `${fmtNum(c.eyeW, 0)} ps`, mcx, yEw + 16, { size: 9.6, family: 'mono', weight: 700, color: B, align: 'center' });
    // canlı örnekleme noktası
    const sx = mcx + Math.sin(t * 0.9) * Math.min(ewPx * 0.25, 26);
    D.glowDot(ctx, sx, cy, 4, G, 12, 0.9);
    // durum etiketi
    H.chip(ctx, sc.x + 12, sc.y + 20, c.maskPass ? 'MASKE TEMİZ' : 'MASKE İHLALİ', { color: c.maskPass ? G : R, size: 10 });
    // alt açıklama
    D.text(ctx, 'göz yüksekliği = 800 mV − 8σ   ·   göz genişliği = UI − tr − 6·RJ − DJ', sc.x + 10, sc.y + sc.h - 10, { size: 9.4, family: 'mono', color: 'rgba(206,226,246,0.55)' });

    // Sağ panel
    D.panel(ctx, 804, 22, 452, 476, { r: 18, fill: 'rgba(8,14,26,0.86)', stroke: 'rgba(255,255,255,0.1)', lw: 1.2 });
    D.text(ctx, 'TIE HİSTOGRAMI', 828, 52, { size: 10.2, family: 'mono', weight: 700, color: A, ls: 1 });
    D.text(ctx, `σ ≈ ${fmtNum(c.sigma, 1)} ps`, 1232, 52, { size: 9.8, family: 'mono', color: 'rgba(214,232,248,0.64)', align: 'right' });
    // histogram
    const hx = 828, hy = 66, hw = 404, hh = 104;
    D.line(ctx, hx, hy + hh, hx + hw, hy + hh, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
    const bars = 27;
    const sigDisp = Math.max(2, c.sigma);
    for (let i = 0; i < bars; i++) {
      const z = ((i - (bars - 1) / 2) / (bars / 2)) * 3.2; // ±3.2 sigma ekran
      const p = Math.exp(-0.5 * (z * (sigDisp / Math.max(1, Math.max(sigDisp, 15))))) * 0; // unused
      const scaleSigma = 20;
      const zz = ((i - (bars - 1) / 2) / (bars / 2)) * 3.2 * (sigDisp / scaleSigma);
      const pr = Math.exp(-0.5 * zz * zz) * (0.94 + 0.06 * Math.sin(t * 2.4 + i * 1.7));
      const bh = Math.max(2, pr * hh * 0.94);
      const bw = hw / bars - 2.4;
      const bx = hx + (i / bars) * hw;
      ctx.fillStyle = withAlpha(Math.abs(zz) < 1 ? G : Math.abs(zz) < 2 ? A : B, 0.8);
      D.roundRect(ctx, bx, hy + hh - bh, bw, bh, 2.2); ctx.fill();
    }
    D.text(ctx, '−3σ', hx, hy + hh + 14, { size: 8.4, family: 'mono', color: 'rgba(206,226,246,0.45)' });
    D.text(ctx, '+3σ', hx + hw, hy + hh + 14, { size: 8.4, family: 'mono', color: 'rgba(206,226,246,0.45)', align: 'right' });
    D.text(ctx, '0', hx + hw / 2, hy + hh + 14, { size: 8.4, family: 'mono', color: 'rgba(206,226,246,0.45)', align: 'center' });

    // bathtub
    D.text(ctx, 'BATHTUB · BER(örnekleme fazı)', 828, 228, { size: 10.2, family: 'mono', weight: 700, color: A, ls: 0.9 });
    const bx = 868, by = 244, bw2 = 364, bh2 = 146;
    D.line(ctx, bx, by, bx, by + bh2, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
    D.line(ctx, bx, by + bh2, bx + bw2, by + bh2, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
    for (let e = 3; e <= 15; e += 3) {
      const y = by + (e / 15) * bh2;
      D.line(ctx, bx, y, bx + bw2, y, { color: 'rgba(255,255,255,0.05)', lw: 1 });
      D.text(ctx, `1e−${e}`, bx - 8, y + 4, { size: 8.4, family: 'mono', color: 'rgba(206,226,246,0.5)', align: 'right' });
    }
    // bathtub: göz açıklığından Gauss RJ ile; merkezde BER düşük, kenarlarda 0,5'e çıkar
    const sigTot = Math.max(1, state.rj);
    const berAt = (uFrac) => {
      const margin = c.eyeW / 2 - Math.abs(uFrac) * c.ui;
      if (margin <= 0) return 0.5;
      const q = margin / (Math.SQRT2 * sigTot);
      return clamp(0.5 * erfc(q), 1e-15, 0.5);
    };
    ctx.save(); ctx.beginPath();
    for (let i = 0; i <= 140; i++) {
      const u = -0.5 + i / 140;
      const b = berAt(u);
      const e = -Math.log10(b);
      const px = bx + (i / 140) * bw2;
      const py = by + clamp(e / 15, 0, 1) * bh2;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = B; ctx.lineWidth = 2.4; ctx.shadowColor = B; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
    const y12 = by + 0.8 * bh2;
    D.line(ctx, bx, y12, bx + bw2, y12, { color: withAlpha(A, 0.65), lw: 1.4, dash: [5, 4] });
    D.text(ctx, 'BER 1e−12', bx + bw2 - 4, y12 - 7, { size: 8.8, family: 'mono', weight: 600, color: A, align: 'right' });
    const u12 = Math.max(0, (c.eyeW / 2 - 7.03 * state.rj) / c.ui);
    D.line(ctx, bx + (0.5 - u12) * bw2, by + 4, bx + (0.5 - u12) * bw2, by + bh2, { color: withAlpha(G, 0.4), lw: 1.1, dash: [4, 4] });
    D.line(ctx, bx + (0.5 + u12) * bw2, by + 4, bx + (0.5 + u12) * bw2, by + bh2, { color: withAlpha(G, 0.4), lw: 1.1, dash: [4, 4] });
    const phx = bx + mod(t * 0.15, 1) * bw2;
    const bph = berAt((phx - bx) / bw2 - 0.5);
    const eph = -Math.log10(bph);
    D.glowDot(ctx, phx, by + clamp(eph / 15, 0, 1) * bh2, 3.6, A, 10, 0.9);
    D.line(ctx, phx, by, phx, by + bh2, { color: withAlpha(G, 0.35), lw: 1.1 });

    // alt sonuç kutuları
    H.readout(ctx, 828, 410, 194, 72, 'Q FAKTÖRÜ', c.q === Infinity ? '∞' : fmtNum(c.q, 1), { color: V, sub: 'Q = 800 mV / (2σ)', size: 19 });
    H.readout(ctx, 1034, 410, 198, 72, 'TJ @ 1e−12', `${fmtNum(c.tj, 0)} ps`, { color: A, sub: '14·RJ + DJ', size: 19 });
    D.text(ctx, c.maskPass ? 'Maske temiz: göz yeterli açık.' : 'Maske ihlali: gürültü/jitter azaltılmalı.', 828, 480, { size: 9.6, family: 'mono', weight: 600, color: c.maskPass ? G : R });

    setRO(root, 'ro-eye', `${fmtNum(c.eyeH, 0)} mV`);
    setRO(root, 'ro-width', `${fmtNum(c.eyeW, 0)} ps`);
    setRO(root, 'ro-ui', `${fmtNum(c.ui, 0)} ps (${state.rate} Gbit/s)`);
    setRO(root, 'ro-tj', `${fmtNum(c.tj, 0)} ps`);
    setRO(root, 'ro-mask', c.maskPass ? 'TEMİZ' : 'İHLAL');
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
