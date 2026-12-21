// Lab 01 — Buck/Boost Dalga Formu Laboratuvarı
// Gerçek CCM/DCM hesabı, anahtar gerilimi ve endüktör akımı osiloskop izleri.
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum, LW, LH } from './common.js';

const L_MIN = 5, L_MAX = 200; // µH (log ölçek)

export function compute(state) {
  const L = L_MIN * Math.pow(L_MAX / L_MIN, state.lLog / 100) * 1e-6;
  const C = state.c * 1e-6, f = state.f * 1e3, Vin = state.vin, D = state.d / 100, R = state.r;
  const K = (2 * L * f) / R;
  let mode = 'CCM', M = 0, dI = 0, D2 = 0, IL = 0, ILpk = 0;
  if (state.topo === 'buck') {
    if (K >= 1 - D) {
      M = D; dI = (Vin * (1 - D) * D) / (L * f);
      const Vout = M * Vin, Iout = Vout / R; IL = Iout; ILpk = IL + dI / 2;
    } else {
      mode = 'DCM';
      M = 2 / (1 + Math.sqrt(1 + (4 * K) / (D * D)));
      const Vout = M * Vin, Iout = Vout / R;
      dI = ((Vin - Vout) * D) / (L * f); D2 = ((Vin - Vout) * D) / Vout; IL = Iout; ILpk = dI;
    }
  } else if (state.topo === 'boost') {
    if (K >= D * (1 - D) * (1 - D)) {
      M = 1 / (1 - D); dI = (Vin * D) / (L * f);
      const Vout = M * Vin, Iout = Vout / R; IL = Iout / (1 - D); ILpk = IL + dI / 2;
    } else {
      mode = 'DCM';
      M = (1 + Math.sqrt(1 + (4 * D * D) / K)) / 2;
      const Vout = M * Vin, Iout = Vout / R;
      dI = (Vin * D) / (L * f); D2 = (Vin * D) / (Vout - Vin); IL = M * Iout; ILpk = dI;
    }
  } else {
    if (K >= (1 - D) * (1 - D)) {
      M = D / (1 - D); dI = (Vin * D) / (L * f);
      const Vout = M * Vin, Iout = Vout / R; IL = Iout / (1 - D); ILpk = IL + dI / 2;
    } else {
      mode = 'DCM';
      M = D / Math.sqrt(K);
      const Vout = M * Vin, Iout = Vout / R;
      dI = (Vin * D) / (L * f); D2 = (Vin * D) / Vout; IL = M * Iout; ILpk = dI;
    }
  }
  const Vout = M * Vin, Iout = Vout / R;
  const Iin = (Vout * Iout) / Vin;
  let ripple;
  if (state.topo === 'buck') ripple = dI / (8 * f * C);
  else ripple = (Iout * D) / (f * C);
  return { L, C, f, Vin, D, R, K, mode, M, Vout, Iout, Iin, dI, D2, IL, ILpk, ripple };
}

function drawSchematic(ctx, r, state, accent, accent2) {
  const x0 = 840, y0 = 388, w = 400, h = 100;
  ctx.save();
  D.roundRect(ctx, x0, y0, w, h, 12);
  ctx.fillStyle = 'rgba(255,255,255,0.028)'; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.lineWidth = 1.2; ctx.stroke();
  D.text(ctx, `${state.topo === 'buck' ? 'BUCK' : state.topo === 'boost' ? 'BOOST' : 'BUCK-BOOST'} · ${r.mode}`, x0 + 14, y0 + 21, { size: 10, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  const y1 = y0 + 68, y2 = y0 + 92;
  const col = accent, col2 = accent2;
  // giriş kaynağı
  D.circle(ctx, x0 + 30, y1, 4, { fill: col });
  D.line(ctx, x0 + 30, y1, x0 + 70, y1, { color: withA(col2, 0.6), lw: 2 });
  if (state.topo === 'buck') {
    // seri anahtar + diyot + L
    D.roundRect(ctx, x0 + 70, y1 - 10, 34, 20, 5); ctx.fillStyle = withA(col, 0.2); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.stroke();
    D.text(ctx, 'S', x0 + 87, y1 + 4, { size: 9.5, family: 'mono', weight: 700, color: '#fff', align: 'center' });
    D.line(ctx, x0 + 104, y1, x0 + 160, y1, { color: withA(col2, 0.6), lw: 2 });
    D.line(ctx, x0 + 130, y1, x0 + 130, y2, { color: withA(col2, 0.4), lw: 1.6, dash: [3, 3] });
    D.line(ctx, x0 + 122, y2, x0 + 138, y2, { color: withA(col2, 0.6), lw: 2 });
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(x0 + 166 + i * 12, y1, 6, -Math.PI / 2, Math.PI / 2); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke(); }
    D.line(ctx, x0 + 200, y1, x0 + 300, y1, { color: withA(col2, 0.6), lw: 2 });
    D.line(ctx, x0 + 256, y1, x0 + 256, y1 + 16, { color: withA(col2, 0.7), lw: 2 });
    D.line(ctx, x0 + 244, y1 + 18, x0 + 268, y1 + 18, { color: col2, lw: 2.4 });
    D.line(ctx, x0 + 244, y1 + 26, x0 + 268, y1 + 26, { color: col2, lw: 2.4 });
    D.line(ctx, x0 + 256, y1 + 26, x0 + 256, y2, { color: withA(col2, 0.5), lw: 2 });
    D.line(ctx, x0 + 300, y1, x0 + 340, y1, { color: withA(col2, 0.6), lw: 2 });
    D.circle(ctx, x0 + 348, y1, 5, { fill: col2, alpha: 0.7 });
    D.line(ctx, x0 + 30, y2, x0 + 348, y2, { color: withA(col2, 0.25), lw: 1.5 });
    D.line(ctx, x0 + 348, y1, x0 + 348, y2, { color: withA(col2, 0.25), lw: 1.5 });
    D.text(ctx, 'L', x0 + 182, y1 - 16, { size: 9.5, family: 'mono', color: col, align: 'center' });
    D.text(ctx, 'C', x0 + 282, y1 + 34, { size: 9.5, family: 'mono', color: col2 });
  } else if (state.topo === 'boost') {
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(x0 + 74 + i * 12, y1, 6, -Math.PI / 2, Math.PI / 2); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke(); }
    D.line(ctx, x0 + 110, y1, x0 + 152, y1, { color: withA(col2, 0.6), lw: 2 });
    D.line(ctx, x0 + 152, y1, x0 + 152, y1 + 18, { color: withA(col2, 0.6), lw: 2 });
    D.roundRect(ctx, x0 + 136, y1 + 18, 32, 20, 5); ctx.fillStyle = withA(col, 0.2); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.stroke();
    D.text(ctx, 'S', x0 + 152, y1 + 32, { size: 9.5, family: 'mono', weight: 700, color: '#fff', align: 'center' });
    D.line(ctx, x0 + 152, y1 + 38, x0 + 152, y2, { color: withA(col2, 0.4), lw: 1.6 });
    D.line(ctx, x0 + 152, y1, x0 + 216, y1, { color: withA(col2, 0.6), lw: 2 });
    D.line(ctx, x0 + 216, y1 - 8, x0 + 216, y1 + 8, { color: col, lw: 2.6 });
    ctx.beginPath(); ctx.moveTo(x0 + 204, y1 - 7); ctx.lineTo(x0 + 204, y1 + 7); ctx.lineTo(x0 + 216, y1); ctx.closePath(); ctx.fillStyle = withA(col, 0.5); ctx.fill();
    D.line(ctx, x0 + 216, y1, x0 + 300, y1, { color: withA(col2, 0.6), lw: 2 });
    D.line(ctx, x0 + 262, y1, x0 + 262, y1 + 16, { color: withA(col2, 0.7), lw: 2 });
    D.line(ctx, x0 + 250, y1 + 18, x0 + 274, y1 + 18, { color: col2, lw: 2.4 });
    D.line(ctx, x0 + 250, y1 + 26, x0 + 274, y1 + 26, { color: col2, lw: 2.4 });
    D.line(ctx, x0 + 262, y1 + 26, x0 + 262, y2, { color: withA(col2, 0.5), lw: 2 });
    D.line(ctx, x0 + 300, y1, x0 + 340, y1, { color: withA(col2, 0.6), lw: 2 });
    D.circle(ctx, x0 + 348, y1, 5, { fill: col2, alpha: 0.7 });
    D.line(ctx, x0 + 30, y2, x0 + 348, y2, { color: withA(col2, 0.25), lw: 1.5 });
    D.line(ctx, x0 + 348, y1, x0 + 348, y2, { color: withA(col2, 0.25), lw: 1.5 });
    D.line(ctx, x0 + 30, y1, x0 + 76, y1, { color: withA(col2, 0.6), lw: 2 });
    D.text(ctx, 'L', x0 + 88, y1 - 16, { size: 9.5, family: 'mono', color: col, align: 'center' });
    D.text(ctx, 'D', x0 + 226, y1 - 14, { size: 9.5, family: 'mono', color: col });
    D.text(ctx, 'C', x0 + 288, y1 + 34, { size: 9.5, family: 'mono', color: col2 });
  } else {
    D.line(ctx, x0 + 30, y1, x0 + 100, y1, { color: withA(col2, 0.6), lw: 2 });
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(x0 + 100 + i * 12, y1, 6, -Math.PI / 2, Math.PI / 2); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke(); }
    D.line(ctx, x0 + 136, y1, x0 + 136, y1 + 18, { color: withA(col2, 0.6), lw: 2 });
    D.roundRect(ctx, x0 + 120, y1 + 18, 32, 20, 5); ctx.fillStyle = withA(col, 0.2); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.stroke();
    D.text(ctx, 'S', x0 + 136, y1 + 32, { size: 9.5, family: 'mono', weight: 700, color: '#fff', align: 'center' });
    D.line(ctx, x0 + 136, y1 + 38, x0 + 136, y2, { color: withA(col2, 0.4), lw: 1.6 });
    D.line(ctx, x0 + 136, y1, x0 + 202, y1, { color: withA(col2, 0.6), lw: 2 });
    D.line(ctx, x0 + 202, y1 - 8, x0 + 202, y1 + 8, { color: col, lw: 2.6 });
    ctx.beginPath(); ctx.moveTo(x0 + 190, y1 - 7); ctx.lineTo(x0 + 190, y1 + 7); ctx.lineTo(x0 + 202, y1); ctx.closePath(); ctx.fillStyle = withA(col, 0.5); ctx.fill();
    D.line(ctx, x0 + 202, y1, x0 + 280, y1, { color: withA(col2, 0.6), lw: 2 });
    D.line(ctx, x0 + 280, y1, x0 + 280, y1 + 16, { color: withA(col2, 0.7), lw: 2 });
    D.line(ctx, x0 + 268, y1 + 18, x0 + 292, y1 + 18, { color: col2, lw: 2.4 });
    D.line(ctx, x0 + 268, y1 + 26, x0 + 292, y1 + 26, { color: col2, lw: 2.4 });
    D.line(ctx, x0 + 280, y1 + 26, x0 + 280, y2, { color: withA(col2, 0.5), lw: 2 });
    D.line(ctx, x0 + 280, y1, x0 + 340, y1, { color: withA(col2, 0.6), lw: 2 });
    D.circle(ctx, x0 + 348, y1, 5, { fill: col2, alpha: 0.7 });
    D.line(ctx, x0 + 30, y2, x0 + 348, y2, { color: withA(col2, 0.25), lw: 1.5 });
    D.line(ctx, x0 + 348, y1, x0 + 348, y2, { color: withA(col2, 0.25), lw: 1.5 });
    D.text(ctx, 'L', x0 + 114, y1 - 16, { size: 9.5, family: 'mono', color: col, align: 'center' });
    D.text(ctx, 'D', x0 + 212, y1 - 14, { size: 9.5, family: 'mono', color: col });
    D.text(ctx, 'C', x0 + 306, y1 + 34, { size: 9.5, family: 'mono', color: col2 });
  }
  ctx.restore();
}
const withA = D.withAlpha;

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Buck ve boost dönüştürücü osiloskop laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('r-topo', 'Topoloji', [{ v: 'buck', l: 'Buck' }, { v: 'boost', l: 'Boost' }, { v: 'buckboost', l: 'Buck-Boost' }], 'buck')}
      ${ctlSlider('r-vin', 'Giriş gerilimi V_in', 12, 60, 1, 24, (v) => `${v} V`)}
      ${ctlSlider('r-d', 'Görev oranı D', 5, 90, 1, 50, (v) => `%${v}`)}
      ${ctlSlider('r-l', 'Endüktans L', 0, 100, 1, 61, (v) => `${fmtNum(L_MIN * Math.pow(L_MAX / L_MIN, v / 100), 0)} µH`)}
      ${ctlSlider('r-r', 'Yük direnci R', 2, 30, 0.5, 6, (v) => `${fmtNum(v, 1)} Ω`)}
      ${ctlSlider('r-c', 'Çıkış kondansatörü C', 47, 1000, 10, 220, (v) => `${v} µF`)}
      ${ctlSeg('r-f', 'Anahtarlama frekansı', [{ v: 100, l: '100 kHz' }, { v: 200, l: '200 kHz' }, { v: 500, l: '500 kHz' }], 200)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-vout', l: 'Çıkış |V_o|', big: true }, { id: 'ro-mode', l: 'İletim modu' },
        { id: 'ro-ratio', l: 'Dönüşüm oranı M' }, { id: 'ro-iout', l: 'Yük akımı' },
        { id: 'ro-il', l: 'Endüktör akımı (ort.)' }, { id: 'ro-dil', l: 'ΔI_L tepe-tepe' },
        { id: 'ro-ripple', l: 'ΔV_o tepe-tepe' }, { id: 'ro-k', l: 'K = 2Lf/R' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { topo: 'buck', vin: 24, d: 50, lLog: 61, r: 6, c: 220, f: 200 };
  bindSeg(root, 'r-topo', state, 'topo');
  bindRange(root, 'r-vin', state, 'vin', (v) => `${v} V`);
  bindRange(root, 'r-d', state, 'd', (v) => `%${v}`);
  bindRange(root, 'r-l', state, 'lLog', (v) => `${fmtNum(L_MIN * Math.pow(L_MAX / L_MIN, v / 100), 0)} µH`);
  bindRange(root, 'r-r', state, 'r', (v) => `${fmtNum(v, 1)} Ω`);
  bindRange(root, 'r-c', state, 'c', (v) => `${v} µF`);
  bindSeg(root, 'r-f', state, 'f', () => {}, Number);

  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };
  const accent = '#ffb347', accent2 = '#5ad7e8';

  function draw(t) {
    prepare();
    labBg(ctx, accent, accent2);
    const r = compute(state);
    ro('ro-vout', `${fmtNum(r.Vout, 2)} V`);
    ro('ro-mode', r.mode === 'CCM' ? 'CCM (sürekli)' : 'DCM (kesintili)');
    ro('ro-ratio', fmtNum(r.M, 3));
    ro('ro-iout', `${fmtNum(r.Iout, 2)} A`);
    ro('ro-il', `${fmtNum(r.IL, 2)} A`);
    ro('ro-dil', `${fmtNum(r.dI, 2)} A`);
    ro('ro-ripple', r.ripple >= 1 ? `${fmtNum(r.ripple, 2)} V` : `${fmtNum(r.ripple * 1000, 0)} mV`);
    ro('ro-k', `${fmtNum(r.K, 3)} (sınır ${fmtNum(state.topo === 'buck' ? 1 - r.D : state.topo === 'boost' ? r.D * (1 - r.D) ** 2 : (1 - r.D) ** 2, 3)})`);

    // ============ SOL: OSİLOSKOP ============
    const sx = 20, sy = 14, sw = 780, sh = 492;
    D.panel(ctx, sx, sy, sw, sh, { fill: 'rgba(7,12,22,0.9)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
    D.text(ctx, 'OSİLOSKOP · ANAHTAR VE ENDÜKTÖR', sx + 20, sy + 28, { size: 11.5, family: 'mono', weight: 700, color: accent, ls: 1.3 });
    D.circle(ctx, sx + sw - 84, sy + 24, 4.4, { fill: r.mode === 'CCM' ? '#4ade80' : '#fbbf24' });
    D.text(ctx, r.mode, sx + sw - 74, sy + 28.5, { size: 10.5, family: 'mono', weight: 700, color: r.mode === 'CCM' ? '#86efac' : '#fcd34d' });
    const gx = sx + 54, gy = sy + 46, gw = sw - 78, gh = sh - 96;
    D.roundRect(ctx, gx, gy, gw, gh, 10); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.09)'; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.save(); D.roundRect(ctx, gx, gy, gw, gh, 10); ctx.clip();
    const cols = 10, rows = 8, cw = gw / cols, ch = gh / rows;
    for (let i = 0; i <= cols; i++) D.line(ctx, gx + i * cw, gy, gx + i * cw, gy + gh, { color: D.withAlpha(accent2, i === 0 || i === cols ? 0.26 : 0.11), lw: 1 });
    for (let j = 0; j <= rows; j++) D.line(ctx, gx, gy + j * ch, gx + gw, gy + j * ch, { color: D.withAlpha(accent2, j === 0 || j === rows ? 0.26 : 0.11), lw: 1 });
    // iki kanal bandı
    const band1 = gy + gh * 0.28, band2 = gy + gh * 0.74;
    D.line(ctx, gx, band1, gx + gw, band1, { color: 'rgba(255,255,255,0.16)', lw: 1.2, dash: [4, 6] });
    D.line(ctx, gx, band2, gx + gw, band2, { color: 'rgba(255,255,255,0.16)', lw: 1.2, dash: [4, 6] });

    const f = r.f, Dd = r.D;
    // normalize
    const vMax = state.topo === 'buck' ? r.Vin : state.topo === 'boost' ? r.Vout : r.Vin + r.Vout;
    const iMax = Math.max(r.ILpk * 1.25, r.IL * 1.5, 0.3);
    const period = 2;
    const phase = (t * 0.22) % 1;
    const vSw = (u) => {
      const ph = D.mod(u * period + phase, 1);
      if (state.topo === 'buck') return ph < Dd ? r.Vin / vMax : 0;
      if (state.topo === 'boost') return ph < Dd ? 0 : 1;
      return ph < Dd ? 0 : 1;
    };
    const iL = (u) => {
      const ph = D.mod(u * period + phase, 1);
      if (r.mode === 'CCM') {
        if (ph < Dd) return r.IL - r.dI / 2 + r.dI * (ph / Dd);
        return r.IL + r.dI / 2 - r.dI * ((ph - Dd) / (1 - Dd));
      }
      if (ph < Dd) return r.ILpk * (ph / Dd);
      if (ph < Dd + r.D2) return r.ILpk * (1 - (ph - Dd) / Math.max(1e-6, r.D2));
      return 0;
    };
    // CH1: v_sw (üst bant)
    ctx.save();
    ctx.strokeStyle = accent; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = accent; ctx.shadowBlur = 12;
    ctx.beginPath();
    const N = 400;
    for (let i = 0; i <= N; i++) {
      const u = i / N;
      const px = gx + u * gw;
      const py = band1 + 54 - vSw(u) * 78;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke(); ctx.restore();
    // CH2: i_L (alt bant)
    ctx.save();
    ctx.strokeStyle = accent2; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = accent2; ctx.shadowBlur = 12;
    ctx.beginPath();
    for (let i = 0; i <= N; i++) {
      const u = i / N;
      const px = gx + u * gw;
      const py = band2 + 46 - (iL(u) / iMax) * 86;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke(); ctx.restore();
    // akan örnek nokta
    const dotU = D.mod(t * 0.22 + 0.35, 1) * period % 1;
    const dotPh = (t * 0.22 + 0.35) % 1;
    const dx = gx + dotPh * gw;
    D.glowDot(ctx, dx, band1 + 54 - vSw(dotPh / 1) * 78, 4.4, accent, 14, 0.95);
    D.glowDot(ctx, dx, band2 + 46 - (iL(dotPh) / iMax) * 86, 4.4, accent2, 14, 0.95);
    ctx.restore();
    // etiketler
    D.tag(ctx, gx + gw - 12, gy + 20, 'CH1 · V_SW', { color: accent, bg: 'rgba(4,9,16,0.82)', border: D.withAlpha(accent, 0.35), size: 10, align: 'right', padX: 8, padY: 4, r: 6, family: 'mono', weight: 700 });
    D.tag(ctx, gx + gw - 12, band2 - 30, 'CH2 · i_L', { color: accent2, bg: 'rgba(4,9,16,0.82)', border: D.withAlpha(accent2, 0.35), size: 10, align: 'right', padX: 8, padY: 4, r: 6, family: 'mono', weight: 700 });
    D.text(ctx, `V_SW tepe ≈ ${fmtNum(vMax, 1)} V`, gx + 8, gy + gh - 12, { size: 10.2, family: 'mono', color: 'rgba(200,218,240,0.55)' });
    D.text(ctx, `i_L tepe ≈ ${fmtNum(r.ILpk, 2)} A · ölçek ${fmtNum(iMax, 1)} A tam skala`, gx + 8, band2 - 30, { size: 10.2, family: 'mono', color: 'rgba(200,218,240,0.55)' });
    D.text(ctx, `${(1 / f) * 1e6} µs / periyot`, gx + gw - 8, gy + gh - 12, { size: 10.2, family: 'mono', color: 'rgba(200,218,240,0.55)', align: 'right' });

    // ============ SAĞ: DÖNÜŞÜM ORANI EĞRİSİ ============
    const rx = 816, ry = 14, rw = 444, rh = 492;
    D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(7,12,22,0.9)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
    D.text(ctx, 'DÖNÜŞÜM ORANI M(D)', rx + 20, ry + 28, { size: 11.5, family: 'mono', weight: 700, color: accent, ls: 1.3 });
    const px0 = rx + 52, px1 = rx + rw - 24, py0 = ry + 58, py1 = ry + 318;
    const pw = px1 - px0, ph = py1 - py0;
    const Dmin = 0.05, Dmax = 0.95, Mmax = 5;
    const mapX = (d) => px0 + ((d - Dmin) / (Dmax - Dmin)) * pw;
    const mapY = (m) => py1 - (Math.min(Mmax, Math.max(0, m)) / Mmax) * ph;
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1;
    for (let d = 0.1; d < 1; d += 0.2) { ctx.beginPath(); ctx.moveTo(mapX(d), py0 - 6); ctx.lineTo(mapX(d), py1); ctx.stroke(); }
    for (let m = 1; m <= 5; m++) { ctx.beginPath(); ctx.moveTo(px0, mapY(m)); ctx.lineTo(px1, mapY(m)); ctx.stroke(); }
    ctx.restore();
    D.line(ctx, px0, py0 - 6, px0, py1, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
    D.line(ctx, px0, py1, px1 + 6, py1, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
    [0.2, 0.5, 0.8].forEach((d) => D.text(ctx, `${Math.round(d * 100)}%`, mapX(d), py1 + 18, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'center' }));
    [1, 2, 3, 4, 5].forEach((m) => D.text(ctx, `${m}×`, px0 - 10, mapY(m), { size: 10, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right', baseline: 'middle' }));
    D.text(ctx, 'görev oranı D', px1, py1 + 36, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.46)', align: 'right' });
    // eğri
    const curve = (d) => state.topo === 'buck' ? d : state.topo === 'boost' ? 1 / (1 - d) : d / (1 - d);
    ctx.save();
    ctx.strokeStyle = accent; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = accent; ctx.shadowBlur = 12;
    ctx.beginPath();
    for (let i = 0; i <= 160; i++) {
      const d = Dmin + ((Dmax - Dmin) * i) / 160;
      const m = curve(d);
      const x = mapX(d), y = mapY(m);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke(); ctx.restore();
    // ideal CCM eğrisi kesikli referans
    ctx.save();
    ctx.strokeStyle = D.withAlpha(accent2, 0.35); ctx.lineWidth = 1.4; ctx.setLineDash([4, 5]);
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const d = Dmin + ((Dmax - Dmin) * i) / 80;
      const m = curve(d);
      if (m > Mmax) break;
      const x = mapX(d), y = mapY(m);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke(); ctx.restore();
    // çalışma noktası
    const ox = mapX(Dd), oy = mapY(r.M);
    D.line(ctx, ox, py1, ox, oy, { color: 'rgba(255,255,255,0.3)', lw: 1.2, dash: [4, 4] });
    D.line(ctx, px0, oy, ox, oy, { color: 'rgba(255,255,255,0.3)', lw: 1.2, dash: [4, 4] });
    D.glowDot(ctx, ox, oy, 6.2, '#fff', 18, 1);
    const tipW = 172, tipX = ox > px1 - tipW - 20 ? ox - tipW - 14 : ox + 14, tipY = Math.max(py0 + 4, oy - 38);
    D.panel(ctx, tipX, tipY, tipW, 30, { fill: 'rgba(8,13,24,0.94)', stroke: 'rgba(255,255,255,0.16)', r: 8 });
    D.text(ctx, `D ${Math.round(Dd * 100)}% → M ${fmtNum(r.M, 3)}`, tipX + tipW / 2, tipY + 15.5, { size: 10.6, family: 'mono', weight: 600, color: '#f5f8fd', align: 'center', baseline: 'middle' });
    D.text(ctx, r.mode === 'CCM' ? 'CCM: kesikli çizgi = ideal M(D)' : 'DCM: kazanç yüke ve L’ye bağlı', px0 + 4, py0 + 12, { size: 10.2, family: 'mono', color: r.mode === 'CCM' ? 'rgba(204,222,244,0.5)' : '#fcd34d' });

    drawSchematic(ctx, r, state, accent, accent2);
    D.text(ctx, `V_in ${fmtNum(r.Vin, 0)} V · L ${fmtNum(r.L * 1e6, 1)} µH · C ${state.c} µF · f ${fmtNum(f / 1e3, 0)} kHz`, rx + 20, ry + rh - 14, { size: 10.2, family: 'mono', color: 'rgba(200,218,240,0.5)' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
