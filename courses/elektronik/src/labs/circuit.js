// Lab 01 — Devre Çözücü & Thevenin: V1, R1, R2, R3, RL ağı → düğüm gerilimleri, Vth/Rth, IL/PL, maksimum güç
import * as D from '../engine/draw.js';
import * as X from '../engine/elec.js';
import { labHeader, setupCanvas, labBg, ctlSlider, readoutHtml, labTip, bindRange, setRO, fmtNum } from './common.js';

const LW = 1280, LH = 520;
const fmtK = (v) => `${fmtNum(v, 1)} kΩ`;
const fmtV = (v) => `${fmtNum(v, 2)} V`;
const fmtA = (v) => `${fmtNum(v * 1000, 3)} mA`;
const fmtW = (v) => `${fmtNum(v * 1e3, 3)} mW`;

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Devre çözücü ve Thevenin laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-v1', 'Kaynak V₁', 1, 24, 1, 12, (v) => `${v} V`)}
      ${ctlSlider('r-r1', 'Seri direnç R₁', 1, 20, 0.5, 6, fmtK)}
      ${ctlSlider('r-r2', 'Şönt direnç R₂', 1, 20, 0.5, 6, fmtK)}
      ${ctlSlider('r-r3', 'Seri kol R₃', 0.5, 10, 0.5, 2, fmtK)}
      ${ctlSlider('r-rl', 'Yük direnci RL', 0.5, 20, 0.5, 4, fmtK)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-vth', l: 'Thevenin gerilimi Vth', big: true }, { id: 'ro-rth', l: 'Thevenin direnci Rth', big: true },
        { id: 'ro-il', l: 'Yük akımı IL', big: true }, { id: 'ro-vl', l: 'Yük gerilimi VL' },
        { id: 'ro-pl', l: 'Yüke aktarılan güç PL', big: true }, { id: 'ro-pmax', l: 'Teorik maksimum (RL = Rth)' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { v1: 12, r1: 6, r2: 6, r3: 2, rl: 4 };
  bindRange(root, 'r-v1', state, 'v1', (v) => `${v} V`);
  bindRange(root, 'r-r1', state, 'r1', fmtK);
  bindRange(root, 'r-r2', state, 'r2', fmtK);
  bindRange(root, 'r-r3', state, 'r3', fmtK);
  bindRange(root, 'r-rl', state, 'rl', fmtK);
  const cache = {};
  const ro = (id, text) => { if (cache[id] !== text) { cache[id] = text; setRO(root, id, text); } };

  function calc(s) {
    const v1 = s.v1, r1 = s.r1 * 1000, r2 = s.r2 * 1000, r3 = s.r3 * 1000, rl = s.rl * 1000;
    const vth = v1 * r2 / (r1 + r2);
    const rth = r3 + (r1 * r2) / (r1 + r2);
    const il = vth / (rth + rl);
    const vl = il * rl;
    const pl = vl * il;
    const pmax = vth * vth / (4 * rth);
    // düğüm gerilimleri (yüklü ağ)
    const gA = 1 / r1 + 1 / r2 + 1 / (r3 + rl);
    const vA = (v1 / r1) / gA;
    const vB = vA * rl / (r3 + rl);
    const i1 = (v1 - vA) / r1, i2 = vA / r2, i3 = il;
    return { vth, rth, il, vl, pl, pmax, vA, vB, i1, i2, i3 };
  }

  function draw(t) {
    prepare();
    labBg(ctx, '#ff9f6b', '#ffd166');
    const c = calc(state);
    ro('ro-vth', fmtV(c.vth));
    ro('ro-rth', fmtK(c.rth / 1000));
    ro('ro-il', fmtA(c.il));
    ro('ro-vl', fmtV(c.vl));
    ro('ro-pl', fmtW(c.pl));
    ro('ro-pmax', `${fmtW(c.pmax)} @ RL = ${fmtK(c.rth / 1000)}`);

    // Sol: devre
    D.panel(ctx, 24, 16, 720, 488, { fill: 'rgba(5,11,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'DC AĞ — DÜĞÜM A VE DÜĞÜM B', 48, 46, { size: 11.5, family: 'mono', weight: 600, color: '#ffd166', ls: 1.3 });

    const gndY = 430, topY = 150, xL = 96, xA = 360, xB = 590;
    // teller
    X.wire(ctx, [[xL, topY], [xL, gndY]], { color: X.COL.wire, lw: 2.8 });
    X.wire(ctx, [[xL, topY], [180, topY]], { color: X.COL.wire, lw: 2.8 });
    X.wire(ctx, [[280, topY], [xA, topY]], { color: X.COL.wire, lw: 2.8 });
    X.wire(ctx, [[xA, topY], [xA, 190]], { color: X.COL.wire, lw: 2.8 });
    X.wire(ctx, [[xA, 286], [xA, gndY]], { color: X.COL.wire, lw: 2.8 });
    X.wire(ctx, [[xA, topY], [400, topY]], { color: X.COL.wire, lw: 2.8 });
    X.wire(ctx, [[500, topY], [xB, topY]], { color: X.COL.wire, lw: 2.8 });
    X.wire(ctx, [[xB, topY], [xB, 200]], { color: X.COL.wire, lw: 2.8 });
    X.wire(ctx, [[xB, 320], [xB, gndY]], { color: X.COL.wire, lw: 2.8 });
    X.wire(ctx, [[xL, gndY], [xL, gndY], [640, gndY]], { color: X.COL.wire, lw: 2.8 });
    X.ground(ctx, 380, gndY + 6, { s: 0.82 });
    // bileşenler
    X.battery(ctx, xL, 280, { orient: 'v', value: null, label: null, color: '#ffd166', size: 0.74 });
    D.tag(ctx, xL, 186, `V₁ = ${state.v1} V`, { color: '#ffd166', bg: D.withAlpha('#ffd166', 0.08), border: D.withAlpha('#ffd166', 0.26), size: 12, weight: 600, align: 'center' });
    X.resistor(ctx, 230, topY, 100, { color: '#dbe7fb', active: 0.35 });
    D.text(ctx, `R₁ = ${fmtNum(state.r1, 1)} kΩ`, 230, topY - 32, { size: 12, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
    X.resistor(ctx, xA, 238, 96, { orient: 'v', color: '#dbe7fb', active: 0.45 });
    D.text(ctx, `R₂ = ${fmtNum(state.r2, 1)} kΩ`, xA - 28, 234, { size: 12, family: 'mono', weight: 600, color: '#e9f1fc', align: 'right' });
    X.resistor(ctx, 450, topY, 100, { color: '#dbe7fb', active: 0.3 });
    D.text(ctx, `R₃ = ${fmtNum(state.r3, 1)} kΩ`, 450, topY - 32, { size: 12, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
    X.resistor(ctx, xB, 260, 120, { orient: 'v', color: '#ffe08a', active: 0.5 });
    D.text(ctx, `RL = ${fmtNum(state.rl, 1)} kΩ`, xB + 32, 254, { size: 12, family: 'mono', weight: 600, color: '#ffe08a' });
    X.nodeDot(ctx, xA, topY, { r: 5.5 });
    X.nodeDot(ctx, xB, topY, { r: 5.5 });
    D.tag(ctx, xA, topY - 44, 'A', { color: '#0a101c', bg: '#ffd166', size: 12, weight: 700, padX: 8, padY: 4.5, r: 6, align: 'center' });
    D.tag(ctx, xB, topY - 44, 'B', { color: '#0a101c', bg: '#ffd166', size: 12, weight: 700, padX: 8, padY: 4.5, r: 6, align: 'center' });
    // düğüm gerilimleri
    D.text(ctx, `VA = ${fmtV(c.vA)}`, xA + 20, 190, { size: 12, family: 'mono', weight: 600, color: '#ffd166' });
    D.text(ctx, `VB = ${fmtV(c.vB)}`, xB + 18, 196, { size: 12, family: 'mono', weight: 600, color: '#4de1d0' });
    D.text(ctx, `IL = ${fmtA(c.il)}`, xB + 18, 340, { size: 12, family: 'mono', weight: 600, color: '#4de1d0' });
    D.text(ctx, `I₁ = ${fmtA(c.i1)}  I₂ = ${fmtA(c.i2)}`, 104, 474, { size: 11.5, family: 'mono', color: 'rgba(214,228,246,0.62)' });

    // akış animasyonu (akım yönü ve hızı hesapla)
    const speed1 = 70 + (c.i1 * 1000) * 80;
    X.flow(ctx, [[xL, gndY], [xL, topY], [180, topY], [280, topY], [xA, topY], [xA, 190]], t, { count: 4, speed: speed1, color: '#4de1d0', size: 3.4 });
    X.flow(ctx, [[xA, topY], [xA, 190]], t, { count: 3, speed: 55, color: '#ffd166', size: 3.2, reverse: true });
    X.flow(ctx, [[xA, 286], [xA, gndY]], t, { count: 3, speed: 65, color: '#ffb76b', size: 3.2 });
    X.flow(ctx, [[xA, topY], [400, topY], [500, topY], [xB, topY], [xB, 200]], t, { count: 5, speed: 85, color: '#4de1d0', size: 3.4 });
    X.flow(ctx, [[xB, 320], [xB, gndY]], t, { count: 4, speed: 95, color: '#ffe08a', size: 3.4 });

    // Sağ: PL–RL eğrisi
    D.panel(ctx, 764, 16, 492, 488, { fill: 'rgba(5,11,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'YÜKE AKTARILAN GÜÇ — RL SÜPÜRMESİ', 788, 46, { size: 11.5, family: 'mono', weight: 600, color: '#ffd166', ls: 1.2 });
    const gx = 828, gy = 96, gw = 384, gh = 286;
    // RL ekseni 0.5..20 kΩ
    const rlMin = 0.5, rlMax = 20, pMaxAxis = Math.max(c.pmax * 1.25, 1e-5);
    X.graphFrame(ctx, gx, gy, gw, gh, {
      xLabel: 'RL (kΩ)', yLabel: 'PL (mW)', gridX: 6, gridY: 4,
      xTicks: [0.5, 5, 10, 15, 20].map((v) => ({ p: (v - rlMin) / (rlMax - rlMin), l: `${v}` })),
      yTicks: [0, 0.5, 1].map((v) => ({ p: v, l: fmtNum(v * pMaxAxis * 1000, 2) })),
    });
    const PL = (rlk) => { const rl = rlk * 1000; return c.vth * c.vth * rl / Math.pow(c.rth + rl, 2); };
    X.plotXY(ctx, gx, gy, gw, gh, PL, { xMin: rlMin, xMax: rlMax, yMin: 0, yMax: pMaxAxis, color: '#4de1d0', lw: 3.0, glow: 12, samples: 300 });
    // tepe noktası
    const pkr = c.rth / 1000;
    if (pkr <= rlMax) {
      const pkx = gx + ((pkr - rlMin) / (rlMax - rlMin)) * gw, pky = gy + gh - (c.pmax / pMaxAxis) * gh;
      D.line(ctx, pkx, gy + gh, pkx, pky, { color: D.withAlpha('#ffd166', 0.45), lw: 1.2, dash: [4, 5] });
      D.glowDot(ctx, pkx, pky, 5.5, '#ffffff', 16, 1);
      D.text(ctx, `RL = Rth = ${fmtK(pkr)} → ${fmtW(c.pmax)}`, gx + gw, 78, { size: 10.5, family: 'mono', weight: 600, color: '#ffd166', align: 'right' });
    }
    // canlı RL noktası
    const curX = gx + ((state.rl - rlMin) / (rlMax - rlMin)) * gw;
    const curY = gy + gh - (PL(state.rl) / pMaxAxis) * gh;
    D.line(ctx, curX, gy, curX, gy + gh, { color: 'rgba(255,255,255,0.25)', lw: 1.1 });
    D.glowDot(ctx, curX, curY, 5.5, '#ffffff', 14, 1);
    D.tag(ctx, curX + (curX > gx + gw - 150 ? -10 : 10), curY - 26, `PL = ${fmtW(c.pl)}`, { color: '#0a101c', bg: '#ff9f6b', size: 10.5, weight: 700, padX: 7, padY: 4, r: 6, align: curX > gx + gw - 150 ? 'right' : 'left' });
    // alt bilgi
    D.text(ctx, `Vth = V₁·R₂/(R₁+R₂) = ${fmtV(c.vth)}   ·   Rth = R₃ + (R₁∥R₂) = ${fmtK(c.rth / 1000)}`, 788, 430, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(232,241,253,0.84)' });
    D.text(ctx, `IL = Vth / (Rth + RL) = ${fmtA(c.il)}   ·   Maksimum güç aktarımı: RL = Rth`, 788, 458, { size: 11, family: 'mono', color: 'rgba(212,226,244,0.62)' });
    D.text(ctx, 'Düğüm analizi: (VA−V₁)/R₁ + VA/R₂ + (VA−VB)/R₃ = 0', 788, 484, { size: 10.5, family: 'mono', color: 'rgba(212,226,244,0.48)' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
