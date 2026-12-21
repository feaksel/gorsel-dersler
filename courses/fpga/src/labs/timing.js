// Lab 03 — Zamanlama & Metastabilite: setup/hold bütçesi, metastabil çözülme, 2/3-FF MTBF
import * as D from '../engine/draw.js';
import * as K from '../chapters/kit.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const TAU = 0.035; // ns (35 ps)
const T0 = 15e-12;
function mtbfCalc(trNs, fMhz) {
  if (trNs <= 0.03) return 1;
  return Math.exp(trNs / TAU) / (T0 * fMhz * 1e6 * 1e6);
}
function fmtBig(sec) {
  if (!isFinite(sec)) return '∞';
  if (sec < 60) return `${fmtNum(sec, 1)} s`;
  if (sec < 3600) return `${fmtNum(sec / 60, 1)} dk`;
  if (sec < 86400) return `${fmtNum(sec / 3600, 1)} sa`;
  const yr = sec / (86400 * 365.25);
  if (yr < 1e4) return `${fmtNum(yr, 1)} yıl`;
  const ex = Math.floor(Math.log10(yr)), man = yr / 10 ** ex;
  return `${man.toFixed(1)}×10^${ex} yıl`;
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Zamanlama ve metastabilite laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-fclk', 'Saat f_clk (MHz)', 50, 250, 5, 100, (v) => `${v} MHz`)}
      ${ctlSlider('r-tcq', 't_cq (ns)', 0.4, 2.0, 0.1, 1.2, (v) => `${fmtNum(v, 1)} ns`)}
      ${ctlSlider('r-tcomb', 't_comb (ns)', 1.0, 10.0, 0.1, 6.5, (v) => `${fmtNum(v, 1)} ns`)}
      ${ctlSlider('r-tsu', 't_setup (ns)', 0.2, 1.5, 0.1, 0.8, (v) => `${fmtNum(v, 1)} ns`)}
      ${ctlSlider('r-skew', 'Saat kayması (ns)', -0.5, 0.8, 0.05, 0.4, (v) => `${v >= 0 ? '+' : '−'}${fmtNum(Math.abs(v), 2)} ns`)}
      ${ctlSeg('seg-sync', 'Senkronizatör', [{ v: '2', l: '2-FF' }, { v: '3', l: '3-FF' }], '2')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([{ id: 'ro-tmin', l: 'T_min (ns)' }, { id: 'ro-slack', l: 'Setup slack', big: true }, { id: 'ro-fmax', l: 'Fmax' }, { id: 'ro-status', l: 'Durum', big: true }, { id: 'ro-tr', l: 'Çözülme süresi t_r' }, { id: 'ro-mtbf', l: 'MTBF', big: true }])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { fclk: 100, tcq: 1.2, tcomb: 6.5, tsu: 0.8, skew: 0.4, sync: 2 };
  bindRange(root, 'r-fclk', state, 'fclk', (v) => `${fmtNum(v, 0)} MHz`);
  bindRange(root, 'r-tcq', state, 'tcq', (v) => `${fmtNum(v, 1)} ns`);
  bindRange(root, 'r-tcomb', state, 'tcomb', (v) => `${fmtNum(v, 1)} ns`);
  bindRange(root, 'r-tsu', state, 'tsu', (v) => `${fmtNum(v, 1)} ns`);
  bindRange(root, 'r-skew', state, 'skew', (v) => `${v >= 0 ? '+' : '−'}${fmtNum(Math.abs(v), 2)} ns`);
  bindSeg(root, 'seg-sync', state, 'sync', () => {}, (v) => Number(v));

  function calc() {
    const Tclk = 1000 / state.fclk;
    const tmin = state.tcq + state.tcomb + state.tsu + state.skew;
    const slack = Tclk - tmin;
    const fmax = 1000 / tmin;
    const tr = Math.max(0.05, (state.sync === 3 ? 2 : 1) * Tclk - state.tcq - state.tsu);
    const mtbf = mtbfCalc(tr, state.fclk);
    return { Tclk, tmin, slack, fmax, tr, mtbf, ok: slack >= -1e-6 };
  }
  let lastKey = '';
  function refresh(c) {
    const key = [state.fclk, state.tcq, state.tcomb, state.tsu, state.skew, state.sync].join('|');
    if (key === lastKey) return;
    lastKey = key;
    setRO(root, 'ro-tmin', `${fmtNum(c.tmin, 2)} ns`);
    setRO(root, 'ro-slack', `${c.slack >= 0 ? '+' : '−'}${fmtNum(Math.abs(c.slack), 2)} ns`);
    setRO(root, 'ro-fmax', `${fmtNum(c.fmax, 1)} MHz`);
    setRO(root, 'ro-status', c.ok ? 'ZAMANLAMA TAMAM' : 'SETUP İHLALİ');
    setRO(root, 'ro-tr', `${fmtNum(c.tr, 2)} ns`);
    setRO(root, 'ro-mtbf', fmtBig(c.mtbf));
  }

  function draw(t) {
    prepare();
    labBg(ctx, '#8f8cff', '#5ad7e8');
    const c = calc();
    refresh(c);
    const Tclk = c.Tclk;
    // ---- Sol panel: bütçe + dalga ----
    D.panel(ctx, 20, 16, 700, 488, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'KURULUM BÜTÇESİ — t_cq + t_comb + t_setup + t_skew ≤ T_clk', 40, 42, { size: 11, family: 'mono', weight: 600, color: '#8f8cff', ls: 1.05 });
    D.text(ctx, `T_clk = ${fmtNum(Tclk, 2)} ns`, 700, 42, { size: 12, family: 'mono', weight: 600, color: '#5ad7e8', align: 'right' });
    // stacked bütçe çubuğu (0..max(Tclk, tmin)*1.05)
    const bx = 40, bw = 660, by = 62, scaleMax = Math.max(Tclk, c.tmin) * 1.06;
    const segs = [['t_cq', state.tcq, '#5ad7e8'], ['t_comb', state.tcomb, '#8f8cff'], ['t_su', state.tsu, '#6ee7a8'], ['skew', state.skew, '#fbbf24']];
    let px = bx;
    segs.forEach(([l, v, col]) => {
      if (v <= 0) return;
      const ww = (v / scaleMax) * bw;
      D.roundRect(ctx, px, by, Math.max(2, ww - 2), 34, 6);
      ctx.fillStyle = D.withAlpha(col, 0.42); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.3; ctx.stroke();
      if (ww > 42) D.text(ctx, l, px + ww / 2, by + 17, { size: 10, family: 'mono', weight: 700, color: '#fff', align: 'center', baseline: 'middle' });
      px += ww;
    });
    const txClk = bx + (Tclk / scaleMax) * bw;
    D.line(ctx, txClk, by - 8, txClk, by + 44, { color: '#ffffff', lw: 2.4 });
    D.text(ctx, `T_clk ${fmtNum(Tclk, 2)} ns`, txClk - 6, by - 12, { size: 10.5, family: 'mono', weight: 600, color: '#fff', align: 'right' });
    // slack bölgesi
    if (c.slack >= 0) {
      D.roundRect(ctx, txClk + 3, by, Math.max(3, (c.slack / scaleMax) * bw - 4), 34, 6); ctx.fillStyle = D.withAlpha('#6ee7a8', 0.16); ctx.fill(); ctx.setLineDash([4, 4]); ctx.strokeStyle = D.withAlpha('#6ee7a8', 0.8); ctx.lineWidth = 1.2; ctx.stroke(); ctx.setLineDash([]);
    }
    D.text(ctx, c.ok ? `✓ slack +${fmtNum(c.slack, 2)} ns — kurulum sağlanıyor` : `✗ ${fmtNum(Math.abs(c.slack), 2)} ns yetmiyor — setup ihlali`, 40, by + 68, { size: 13.5, family: 'mono', weight: 600, color: c.ok ? '#6ee7a8' : '#ff7a6b' });
    // Zaman diyagramı (2 periyotluk pencere)
    const x0 = 128, x1 = 690, w = x1 - x0, NC = 2;
    const ux = (cl) => x0 + (cl / NC) * w;
    const rows = { clk: 150, cap: 194, d: 246 };
    K.rowLabel(ctx, 'CLK (launch)', x0 - 14, rows.clk, { color: '#5ad7e8', size: 11 });
    K.clockWave(ctx, x0, rows.clk, w, 18, NC, { phase: 0.15, color: '#5ad7e8', lw: 2.4, glow: 5 });
    K.rowLabel(ctx, 'CLK (capture)', x0 - 14, rows.cap, { color: '#8f8cff', size: 11 });
    K.clockWave(ctx, x0, rows.cap, w, 18, NC, { phase: 0.15 + state.skew / Tclk, color: '#8f8cff', lw: 2.4, glow: 5 });
    // veri varışı: launch (0.15) + (tcq+tcomb)/Tclk; iki periyotta göster
    const launchC = 0.15, arrC = launchC + (state.tcq + state.tcomb) / Tclk;
    const capC = launchC + 1 + state.skew / Tclk, reqC = capC - state.tsu / Tclk;
    K.rowLabel(ctx, 'D (Q→comb)', x0 - 14, rows.d, { color: '#fbbf24', size: 11 });
    const arrClamped = Math.min(NC, arrC);
    K.bitWave(ctx, x0, rows.d, w, 20, [{ from: 0, to: arrClamped, v: 0 }, { from: arrClamped, to: NC, v: 1 }], NC, { color: '#fbbf24', lw: 2.4, glow: 5 });
    if (reqC > 0.02 && capC < NC) {
      K.shadeWindow(ctx, ux(Math.max(0, reqC)), ux(Math.min(NC, capC)), rows.d - 26, rows.d + 24, c.ok ? '#6ee7a8' : '#ff7a6b', { alpha: c.ok ? 0.16 : 0.22 });
      K.vLine(ctx, ux(capC), rows.cap - 24, rows.d + 38, { color: '#8f8cff', lw: 1.6, dash: [4, 4] });
    }
    if (arrC < NC) {
      D.glowDot(ctx, ux(arrC), rows.d - 14, 4.5, c.ok ? '#6ee7a8' : '#ff7a6b', 12, 1);
      D.text(ctx, `${fmtNum(arrC, 2)} T`, ux(arrC), rows.d - 30, { size: 10.5, family: 'mono', weight: 600, color: c.ok ? '#6ee7a8' : '#ff7a6b', align: 'center' });
    }
    D.text(ctx, `gereken: varış ≤ ${fmtNum(reqC, 2)} T (capture − t_su) · gerçek: ${fmtNum(arrC, 2)} T`, 40, 318, { size: 11.5, family: 'mono', weight: 600, color: c.ok ? '#6ee7a8' : '#ff7a6b' });
    // küçük formül kutusu
    D.panel(ctx, 40, 340, 660, 146, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.075)', r: 13 });
    D.text(ctx, 'FORMÜLLER', 58, 366, { size: 10, family: 'mono', weight: 600, color: D.withAlpha('#dfe8f8', 0.5), ls: 1.2 });
    D.text(ctx, 'T_min = t_cq + t_comb + t_setup + t_skew', 58, 396, { size: 14.5, family: 'mono', weight: 600, color: '#f5f9ff' });
    D.text(ctx, 'Fmax = 1 / T_min', 58, 422, { size: 14.5, family: 'mono', weight: 600, color: '#8f8cff' });
    D.text(ctx, 'slack = T_clk − T_min', 58, 448, { size: 14.5, family: 'mono', weight: 600, color: '#5ad7e8' });
    D.text(ctx, c.ok ? 'Slack pozitif: veri, kurulum penceresinden önce kararlı.' : 'Slack negatif: veri, kurulum penceresinde değişiyor → metastabilite riski!', 58, 474, { size: 11.2, family: 'mono', color: c.ok ? D.withAlpha('#dfe8f8', 0.65) : '#ff9c91' });

    // ---- Sağ panel: metastabilite ----
    D.panel(ctx, 736, 16, 524, 488, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, `METASTABİL ÇÖZÜLME — ${state.sync}-FF SENKRONİZATÖR`, 756, 42, { size: 11, family: 'mono', weight: 600, color: '#5ad7e8', ls: 1.05 });
    const gx0 = 786, gx1 = 1236, gy0 = 72, gy1 = 196, gw = gx1 - gx0, gh = gy1 - gy0;
    D.line(ctx, gx0, gy1, gx1, gy1, { color: 'rgba(255,255,255,0.12)', lw: 1.2 });
    D.text(ctx, 'çözülme süresi t (ns) →', gx1, gy1 + 18, { size: 10, family: 'mono', color: D.withAlpha('#dfe8f8', 0.45), align: 'right' });
    const tMax = Math.max(1.2, Math.min(12, Tclk * 1.15));
    const tx = (ns) => gx0 + (Math.min(ns, tMax) / tMax) * gw;
    // P(t) = exp(-t/tau) eğrisi
    ctx.save(); ctx.beginPath();
    for (let i = 0; i <= 160; i++) { const ns = (i / 160) * tMax; const p = Math.exp(-ns / TAU); const x = tx(ns), y = gy1 - p * gh * 0.9; if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
    ctx.strokeStyle = '#8f8cff'; ctx.lineWidth = 2.8; ctx.shadowColor = '#8f8cff'; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
    D.text(ctx, 'P(çözülmemiş) = e^(−t/τ)', gx0, gy0 - 8, { size: 10.5, family: 'mono', weight: 600, color: '#8f8cff' });
    // çözülme işaretçisi
    const trx = tx(c.tr), trp = Math.exp(-c.tr / TAU);
    if (c.tr <= tMax) {
      D.line(ctx, trx, gy1, trx, gy1 - trp * gh * 0.9, { color: '#fbbf24', lw: 1.6, dash: [4, 4] });
      D.glowDot(ctx, trx, gy1 - trp * gh * 0.9, 4.5, '#fbbf24', 12, 1);
      D.text(ctx, `t_r=${fmtNum(c.tr, 2)} ns`, trx + (trx > gx1 - 90 ? -8 : 8), gy0 + 8, { size: 10.5, family: 'mono', weight: 600, color: '#fbbf24', align: trx > gx1 - 90 ? 'right' : 'left' });
    } else {
      D.text(ctx, `t_r = ${fmtNum(c.tr, 2)} ns  (ölçek dışı → P ≈ 0)`, gx0 + 120, gy0 + 10, { size: 11, family: 'mono', weight: 600, color: '#fbbf24' });
    }
    // MTBF kutusu
    D.panel(ctx, 756, 238, 484, 116, { fill: D.withAlpha('#6ee7a8', 0.08), stroke: D.withAlpha('#6ee7a8', 0.4), r: 13 });
    D.text(ctx, 'MTBF = e^(t_r/τ) / (T₀ · f_clk · f_data)', 774, 266, { size: 13.5, family: 'mono', weight: 600, color: '#f5f9ff' });
    D.text(ctx, fmtBig(c.mtbf), 774, 300, { size: 23, family: 'mono', weight: 600, color: '#6ee7a8' });
    D.text(ctx, 'τ = 35 ps · T₀ = 15 ps · f_data = 1 MHz', 774, 328, { size: 10.5, family: 'mono', color: D.withAlpha('#dfe8f8', 0.55) });
    // 2FF/3FF karşılaştırma çubukları (log10 s, 0..120)
    const tr3 = Math.max(0.05, 2 * Tclk - state.tcq - state.tsu);
    const m2 = mtbfCalc(Math.max(0.05, Tclk - state.tcq - state.tsu), state.fclk), m3 = mtbfCalc(tr3, state.fclk);
    [['2-FF', m2, '#5ad7e8'], ['3-FF', m3, '#6ee7a8']].forEach(([l, m, col], i) => {
      const yy = 382 + i * 46;
      const lf = Math.max(0.02, Math.min(1, Math.log10(Math.max(1, m)) / 120));
      D.text(ctx, l, 756, yy + 13, { size: 12, family: 'mono', weight: 700, color: col });
      K.meter(ctx, 812, yy + 4, 408, 14, lf, { color: i === 0 ? '#5ad7e8' : '#6ee7a8', bg: 'rgba(255,255,255,0.07)' });
      D.text(ctx, `log₁₀(MTBF) = ${Math.log10(Math.max(1, m)).toFixed(1)}`, 1220, yy + 34, { size: 9.8, family: 'mono', color: D.withAlpha('#dfe8f8', 0.5), align: 'right' });
    });
    D.text(ctx, 'Her ek flop, t_r’yi bir T_clk uzatır → MTBF üstel büyür.', 756, 480, { size: 11, family: 'mono', color: D.withAlpha('#dfe8f8', 0.58) });
    void t;
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  window.__lab = { id: 'timing', snapshot: () => ({ ...state, ...calc() }) };
  return { destroy() { cancelAnimationFrame(raf); if (window.__lab && window.__lab.id === 'timing') window.__lab = null; } };
}
