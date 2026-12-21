// Lab 02 — RC Zaman Sabiti Osiloskobu: R, C, V ve şarj/deşarj → τ, %63/%99 süreleri, eğri ve imleçler
import * as D from '../engine/draw.js';
import * as X from '../engine/elec.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const LW = 1280, LH = 520;

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="RC zaman sabiti osiloskobu"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-r', 'Direnç R', 1, 100, 1, 10, (v) => `${v} kΩ`)}
      ${ctlSlider('r-c', 'Kapasite C', 10, 1000, 10, 100, (v) => `${v} µF`)}
      ${ctlSlider('r-v', 'Kaynak V', 1, 24, 1, 12, (v) => `${v} V`)}
      ${ctlSeg('seg-mode', 'Çalışma', [{ v: 'charge', l: 'Şarj' }, { v: 'discharge', l: 'Deşarj' }], 'charge')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-tau', l: 'Zaman sabiti τ = R·C', big: true }, { id: 'ro-v63', l: '%63,2 gerilimi', big: true },
        { id: 'ro-t99', l: '5τ (pratik tam şarj)', big: true }, { id: 'ro-i0', l: 'Tepe akımı I₀' },
        { id: 'ro-e', l: 'Depolanan enerji ½CV²' }, { id: 'ro-live', l: 'İmleç: t → Vc(t)' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { r: 10, c: 100, v: 12, mode: 'charge' };
  bindRange(root, 'r-r', state, 'r', (v) => `${v} kΩ`);
  bindRange(root, 'r-c', state, 'c', (v) => `${v} µF`);
  bindRange(root, 'r-v', state, 'v', (v) => `${v} V`);
  bindSeg(root, 'seg-mode', state, 'mode', () => {});
  const cache = {};
  const ro = (id, text) => { if (cache[id] !== text) { cache[id] = text; setRO(root, id, text); } };

  function draw(t) {
    prepare();
    labBg(ctx, '#ff8f6b', '#ffd166');
    const R = state.r * 1000, C = state.c * 1e-6, V = state.v;
    const tau = R * C;
    const i0 = V / R;
    const E = 0.5 * C * V * V;
    const v63 = 0.632 * V;
    const t99 = 5 * tau;
    const isCharge = state.mode === 'charge';
    const vAt = (s) => (isCharge ? V * (1 - Math.exp(-s)) : V * Math.exp(-s)); // s = t/τ
    const tcS = D.mod(t * 0.42, 5.2); // canlı imleç τ biriminde
    ro('ro-tau', `${fmtNum(tau, 2)} s`);
    ro('ro-v63', isCharge ? `${fmtNum(v63, 2)} V (%63,2)` : `${fmtNum(0.368 * V, 2)} V (%36,8)`);
    ro('ro-t99', `${fmtNum(t99, 2)} s`);
    ro('ro-i0', `${fmtNum(i0 * 1000, 2)} mA`);
    ro('ro-e', `${fmtNum(E * 1000, 1)} mJ`);
    ro('ro-live', `t = ${fmtNum(tcS * tau, 2)} s → ${fmtNum(vAt(tcS), 2)} V`);

    // Sol: devre
    D.panel(ctx, 24, 16, 544, 488, { fill: 'rgba(5,11,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, isCharge ? 'ŞARJ DEVRESİ' : 'DEŞARJ DEVRESİ', 48, 46, { size: 11.5, family: 'mono', weight: 600, color: '#ffd166', ls: 1.3 });
    const topY = 118, gndY = 400, xL = 84, xR = 496, xC = 400;
    // pil + anahtar + R üst hatta, C sağda
    X.wire(ctx, [[xL, topY], [xL, gndY]], { color: X.COL.wire, lw: 2.8 });
    X.wire(ctx, [[xL, topY], [150, topY]], { color: X.COL.wire, lw: 2.8 });
    X.wire(ctx, [[242, topY], [276, topY]], { color: X.COL.wire, lw: 2.8 });
    X.wire(ctx, [[376, topY], [xR, topY]], { color: X.COL.wire, lw: 2.8 });
    X.wire(ctx, [[xR, topY], [xR, 160]], { color: X.COL.wire, lw: 2.8 });
    X.wire(ctx, [[xR, 256], [xR, gndY]], { color: X.COL.wire, lw: 2.8 });
    X.wire(ctx, [[xL, gndY], [xR, gndY]], { color: X.COL.wire, lw: 2.8 });
    X.ground(ctx, 280, gndY + 6, { s: 0.82 });
    X.battery(ctx, xL, 252, { orient: 'v', value: null, label: null, color: '#ffd166', size: 0.74 });
    D.tag(ctx, xL, 168, `V = ${V} V`, { color: '#ffd166', bg: D.withAlpha('#ffd166', 0.08), border: D.withAlpha('#ffd166', 0.26), size: 12, weight: 600, align: 'center' });
    X.switchSym(ctx, 200, topY, { open: false, color: X.COL.wire, len: 84 });
    D.text(ctx, 'S', 200, topY - 38, { size: 12.5, family: 'mono', weight: 700, color: '#e9f1fc', align: 'center' });
    X.resistor(ctx, 326, topY, 100, { color: '#dbe7fb', active: 0.4 + 0.25 * Math.sin(t * 2) });
    D.text(ctx, `R = ${state.r} kΩ`, 326, topY - 32, { size: 12.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
    const chg = isCharge ? (1 - Math.exp(-tcS)) : Math.exp(-tcS);
    X.capacitor(ctx, xR, 208, 96, { orient: 'v', color: '#dbe7fb', polarized: true, charge: chg });
    D.text(ctx, `C = ${state.c} µF`, xR - 26, 200, { size: 12, family: 'mono', weight: 600, color: '#e9f1fc', align: 'right' });
    D.text(ctx, `Vc = ${fmtNum(vAt(tcS), 2)} V`, xR - 26, 232, { size: 12, family: 'mono', weight: 600, color: '#4de1d0', align: 'right' });
    X.nodeDot(ctx, xR, topY, { r: 5 });
    // akım akışı (şarjda hızlı başlar; deşarjda C'den halkaya)
    const flowAlpha = 0.25 + 0.65 * Math.exp(-tcS);
    X.flow(ctx, [[xL, gndY], [xL, topY], [150, topY], [242, topY], [276, topY], [326, topY], [376, topY], [xR, topY], [xR, 160]], t, { count: 6, speed: 120, color: '#4de1d0', size: 3.6, alpha: flowAlpha, reverse: !isCharge });
    // enerji barı
    const eNow = 0.5 * C * Math.pow(vAt(tcS), 2);
    D.text(ctx, 'DEPOLANAN ENERJİ', 60, 430, { size: 10, family: 'mono', weight: 600, color: X.COL.dim, ls: 1 });
    D.roundRect(ctx, 60, 444, 380, 16, 8); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    const eg = ctx.createLinearGradient(60, 0, 440, 0); eg.addColorStop(0, D.withAlpha('#ffd166', 0.5)); eg.addColorStop(1, '#ff9f6b');
    D.roundRect(ctx, 60, 444, Math.max(3, 380 * (eNow / Math.max(E, 1e-12))), 16, 8); ctx.fillStyle = eg; ctx.fill();
    D.text(ctx, `${fmtNum(eNow * 1000, 1)} / ${fmtNum(E * 1000, 1)} mJ`, 454, 457, { size: 11, family: 'mono', weight: 600, color: '#ffd166' });
    D.text(ctx, `t = ${fmtNum(tcS * tau, 2)} s = ${fmtNum(tcS, 2)} τ`, 60, 484, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.62)' });

    // Sağ: osiloskop grafiği (x: 0..5τ, y: 0..V)
    D.panel(ctx, 584, 16, 672, 488, { fill: 'rgba(5,11,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, isCharge ? 'ŞARJ EĞRİSİ — Vc(t) = V(1 − e^(−t/τ))' : 'DEŞARJ EĞRİSİ — Vc(t) = V·e^(−t/τ)', 608, 46, { size: 11.5, family: 'mono', weight: 600, color: '#ffd166', ls: 1.1 });
    const gx = 660, gy = 96, gw = 562, gh = 288;
    X.graphFrame(ctx, gx, gy, gw, gh, {
      xLabel: 'zaman (τ birimi)', yLabel: 'Vc (V)', gridX: 5, gridY: 4,
      xTicks: [0, 1, 2, 3, 4, 5].map((v) => ({ p: v / 5, l: `${v}τ` })),
      yTicks: [0, 0.25, 0.5, 0.75, 1].map((v) => ({ p: v, l: `${fmtNum(v * V, 2)}${v === 1 ? ' V' : ''}` })),
    });
    const px = (s) => gx + (s / 5) * gw;
    const py = (vv) => gy + gh - (D.clamp(vv, 0, V) / V) * gh;
    // eğri (akım hızıyla ilerleyen çizim)
    const drawProg = 0.55 + 0.45 * Math.sin(t * 0.6 - 0.5);
    const n = Math.floor(300 * D.clamp(drawProg, 0.05, 1));
    ctx.save(); ctx.beginPath(); ctx.rect(gx, gy, gw, gh); ctx.clip();
    ctx.strokeStyle = '#4de1d0'; ctx.lineWidth = 3.2; ctx.lineJoin = 'round'; ctx.shadowColor = '#4de1d0'; ctx.shadowBlur = 14;
    ctx.beginPath();
    for (let i = 0; i <= n; i++) { const s = (i / 300) * 5; const x = px(s), y = py(vAt(s)); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
    ctx.stroke(); ctx.restore();
    // akım eğrisi (normalize)
    ctx.save(); ctx.beginPath(); ctx.rect(gx, gy, gw, gh); ctx.clip();
    ctx.strokeStyle = D.withAlpha('#ff8f6b', 0.55); ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
    ctx.beginPath();
    for (let i = 0; i <= 240; i++) { const s = (i / 240) * 5; const iN = isCharge ? Math.exp(-s) : Math.exp(-s); const y = py(iN * V); if (i === 0) ctx.moveTo(px(s), y); else ctx.lineTo(px(s), y); }
    ctx.stroke(); ctx.restore();
    D.text(ctx, 'I/I₀ (V ölçeğiyle)', px(2.9), py(0.42 * V), { size: 10.5, family: 'mono', weight: 600, color: D.withAlpha('#ff8f6b', 0.85) });
    // %63,2 / %36,8 ve %99,3 işaretleri
    const mS = 1, mS2 = 5;
    const vMark = vAt(mS), vEnd = vAt(mS2);
    D.line(ctx, px(1), gy + gh, px(1), py(vMark), { color: D.withAlpha('#ffd166', 0.55), lw: 1.3, dash: [4, 5] });
    D.line(ctx, gx, py(vMark), px(1), py(vMark), { color: D.withAlpha('#ffd166', 0.55), lw: 1.3, dash: [4, 5] });
    D.glowDot(ctx, px(1), py(vMark), 5.5, '#ffffff', 14, 1);
    D.tag(ctx, px(1) + 12, py(vMark) + (isCharge ? 28 : -24), isCharge ? `1τ → ${fmtNum(vMark, 2)} V (%63,2)` : `1τ → ${fmtNum(vMark, 2)} V (%36,8)`, { color: '#0a101c', bg: '#ffd166', size: 10.5, weight: 700, padX: 7, padY: 4, r: 6 });
    D.glowDot(ctx, px(5), py(vEnd), 4.5, '#ffd166', 12, 0.9);
    D.text(ctx, isCharge ? '5τ → %99,3' : '5τ → %0,7 kaldı', px(5) - 8, py(vEnd) - (isCharge ? 12 : 20), { size: 10.5, family: 'mono', weight: 600, color: '#ffd166', align: 'right' });
    // canlı imleç
    const cx = px(tcS), cy = py(vAt(tcS));
    D.line(ctx, cx, gy, cx, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.2 });
    D.line(ctx, gx, cy, cx, cy, { color: 'rgba(255,255,255,0.18)', lw: 1, dash: [3, 4] });
    D.glowDot(ctx, cx, cy, 5.5, '#ffffff', 14, 1);
    // alt formül satırı
    D.text(ctx, `τ = R·C = ${state.r} kΩ × ${state.c} µF = ${fmtNum(tau, 2)} s   ·   1τ = ${fmtNum(tau, 2)} s   ·   5τ = ${fmtNum(5 * tau, 2)} s`, 608, 440, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(232,241,253,0.86)' });
    D.text(ctx, `I₀ = V/R = ${fmtNum(i0 * 1000, 2)} mA   ·   E = ½CV² = ${fmtNum(E * 1000, 1)} mJ   ·   Deşarj: V₀·e^(−t/τ)`, 608, 468, { size: 11, family: 'mono', color: 'rgba(212,226,244,0.6)' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
