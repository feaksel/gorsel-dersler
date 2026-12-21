// Lab 06 — Aktif Filtre Tasarımcısı: Sallen-Key LP/HP, Butterworth / Chebyshev, R-C seçimi, Q, K, Bode
import * as D from '../engine/draw.js';
import * as X from '../engine/elec.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const LW = 1280, LH = 520;
const RG = 10000; // sabit 10 kΩ
const Q_BUTTER = Math.SQRT1_2;
const Q_CHEB = 0.8637;

function calcFilter(s) {
  const R = s.r * 1000, C = s.c * 1e-9;
  const fc = 1 / (2 * Math.PI * R * C);
  const Q = s.family === 'cheb' ? Q_CHEB : Q_BUTTER;
  const K = 3 - 1 / Q;
  const Rf = (K - 1) * RG;
  const ratio = (u) => 1 / Math.sqrt(Math.pow(1 - u * u, 2) + Math.pow(u / Q, 2));
  const magLin = (f) => {
    const u = f / fc;
    return K * (s.type === 'lp' ? 1 : u * u) * ratio(u);
  };
  // -3 dB (geçirme bandı kazancına göre) kesim frekansı
  let lo = 0.01, hi = 20;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (ratio(mid) > Math.SQRT1_2) lo = mid; else hi = mid;
  }
  const u3 = (lo + hi) / 2;
  const f3 = s.type === 'lp' ? fc * u3 : fc / u3;
  const peakRel = Q > Q_BUTTER ? 20 * Math.log10(Q / Math.sqrt(1 - 1 / (4 * Q * Q))) : 0;
  return { R, C, fc, Q, K, Rf, magLin, f3, peakRel, u3 };
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Aktif filtre tasarımcısı laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-type', 'Filtre tipi', [{ v: 'lp', l: 'Alçak geçiren' }, { v: 'hp', l: 'Yüksek geçiren' }], 'lp')}
      ${ctlSeg('seg-family', 'Tepki ailesi', [{ v: 'butter', l: 'Butterworth' }, { v: 'cheb', l: 'Chebyshev' }], 'butter')}
      ${ctlSlider('r-r', 'Direnç R', 1, 100, 1, 10, (v) => `${v} kΩ`)}
      ${ctlSlider('r-c', 'Kapasite C', 1, 100, 1, 10, (v) => `${v} nF`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-fc', l: 'Doğal frekans f₀ = 1/(2πRC)', big: true }, { id: 'ro-q', l: 'Q kalite faktörü', big: true },
        { id: 'ro-k', l: 'Geçirme bandı kazancı K', big: true }, { id: 'ro-rf', l: 'Gerekli Rf (Rg = 10 kΩ)' },
        { id: 'ro-f3', l: '−3 dB kesim frekansı' }, { id: 'ro-peak', l: 'Geçirme bandı tepe' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { type: 'lp', family: 'butter', r: 10, c: 10 };
  bindSeg(root, 'seg-type', state, 'type', () => {});
  bindSeg(root, 'seg-family', state, 'family', () => {});
  bindRange(root, 'r-r', state, 'r', (v) => `${v} kΩ`);
  bindRange(root, 'r-c', state, 'c', (v) => `${v} nF`);
  const cache = {};
  const ro = (id, text) => { if (cache[id] !== text) { cache[id] = text; setRO(root, id, text); } };

  function drawRes(ctx, x, y, orient, len, label, color = '#dbe7fb') {
    X.resistor(ctx, x, y, len, { orient, color, active: 0.3 });
    if (orient === 'h') D.text(ctx, label, x, y - 28, { size: 10.8, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
    else D.text(ctx, label, x + 26, y - 4, { size: 10.8, family: 'mono', weight: 600, color: '#e9f1fc' });
  }
  function drawCap(ctx, x, y, orient, len, label, color = '#dbe7fb', charge = 0.4) {
    X.capacitor(ctx, x, y, len, { orient, color, charge });
    if (orient === 'h') D.text(ctx, label, x, y - 28, { size: 10.8, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
    else D.text(ctx, label, x + 26, y - 4, { size: 10.8, family: 'mono', weight: 600, color: '#e9f1fc' });
  }

  function draw(t) {
    prepare();
    labBg(ctx, '#ff9472', '#ffd166');
    const c = calcFilter(state);
    ro('ro-fc', `${fmtNum(c.fc / 1000, 3)} kHz (${fmtNum(c.fc, 1)} Hz)`);
    ro('ro-q', `${fmtNum(c.Q, 4)} (${state.family === 'cheb' ? '0,5 dB dalgalanma' : 'düz maksimum'})`);
    ro('ro-k', `${fmtNum(c.K, 4)}  (${fmtNum(20 * Math.log10(c.K), 2)} dB)`);
    ro('ro-rf', `${fmtNum(c.Rf / 1000, 3)} kΩ  (Rf/Rg = ${fmtNum(c.K - 1, 3)})`);
    ro('ro-f3', `${fmtNum(c.f3 / 1000, 3)} kHz`);
    ro('ro-peak', c.peakRel > 0.001 ? `+${fmtNum(c.peakRel, 2)} dB` : '0,00 dB (düz)');

    // Sol: Sallen-Key şeması
    D.panel(ctx, 24, 16, 704, 488, { fill: 'rgba(5,11,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, `SALLEN-KEY — ${state.type === 'lp' ? 'ALÇAK GEÇİREN' : 'YÜKSEK GEÇİREN'} / ${state.family === 'cheb' ? 'CHEBYSHEV' : 'BUTTERWORTH'}`, 48, 46, { size: 11.5, family: 'mono', weight: 600, color: '#ffd166', ls: 1.1 });
    const op = X.opamp(ctx, 420, 250, 130, { minusTop: false, label: 'OP-AMP', color: '#dbe7fb' });
    const plusY = op.plusY, minusY = op.minusY;
    const type = state.type;
    const el1 = type === 'lp' ? 'R' : 'C';
    const el2 = type === 'lp' ? 'C' : 'R';
    const cVal = `${state.c} nF`, rVal = `${state.r} kΩ`;
    // giriş
    D.circle(ctx, 104, plusY, 22, { fill: 'rgba(9,15,27,0.95)', stroke: '#ffd166', lw: 2 });
    ctx.save(); ctx.beginPath(); ctx.arc(104, plusY, 17, 0, D.TAU); ctx.clip();
    D.plot(ctx, (u) => Math.sin(D.TAU * 1.5 * u - t * 2.4), { x: 82, y: plusY, w: 44, amp: 9, color: '#ffd166', lw: 2, samples: 50 });
    ctx.restore();
    D.text(ctx, 'Vin', 104, plusY - 36, { size: 11.5, family: 'mono', weight: 600, color: '#ffd166', align: 'center' });
    X.wire(ctx, [[126, plusY], [144, plusY]], { color: X.COL.wire, lw: 2.6 });
    if (type === 'lp') drawRes(ctx, 182, plusY, 'h', 76, `R ${rVal}`); else drawCap(ctx, 182, plusY, 'h', 76, `C ${cVal}`);
    X.wire(ctx, [[220, plusY], [252, plusY]], { color: X.COL.wire, lw: 2.6 });
    X.nodeDot(ctx, 236, plusY, { r: 4.5 });
    if (type === 'lp') drawRes(ctx, 292, plusY, 'h', 68, `R ${rVal}`); else drawCap(ctx, 292, plusY, 'h', 68, `C ${cVal}`);
    X.wire(ctx, [[326, plusY], [op.inPlus[0], plusY]], { color: X.COL.wire, lw: 2.6 });
    X.nodeDot(ctx, 336, plusY, { r: 4.5 });
    // şönt eleman
    const shX = 336;
    X.wire(ctx, [[shX, plusY], [shX, 286]], { color: X.COL.wire, lw: 2.4 });
    if (type === 'lp') drawCap(ctx, shX, 314, 'v', 56, `C ${cVal}`); else drawRes(ctx, shX, 314, 'v', 56, `R ${rVal}`);
    X.wire(ctx, [[shX, 342], [shX, 388]], { color: X.COL.wire, lw: 2.4 });
    X.ground(ctx, shX, 394, { s: 0.76 });
    // geri besleme elemanı (node A → çıkış)
    const topY = 138;
    X.wire(ctx, [[236, plusY], [236, topY], [300, topY]], { color: X.COL.wire, lw: 2.5 });
    if (type === 'lp') drawCap(ctx, 352, topY, 'h', 92, `C ${cVal}`, '#dbe7fb', 0.45); else drawRes(ctx, 352, topY, 'h', 92, `R ${rVal}`);
    X.wire(ctx, [[398, topY], [606, topY], [606, 250], [op.out[0], op.out[1]]], { color: X.COL.wire, lw: 2.5 });
    X.nodeDot(ctx, 606, 250, { r: 4.5 });
    // negatif geri besleme Rf/Rg
    X.wire(ctx, [[op.inMinus[0], minusY], [206, minusY]], { color: X.COL.wire, lw: 2.5 });
    X.nodeDot(ctx, 206, minusY, { r: 4.5 });
    X.wire(ctx, [[206, minusY], [170, minusY], [170, 318]], { color: X.COL.wire, lw: 2.4 });
    drawRes(ctx, 170, 348, 'v', 56, `Rg 10k`);
    X.wire(ctx, [[170, 376], [170, 396]], { color: X.COL.wire, lw: 2.4 });
    X.ground(ctx, 170, 402, { s: 0.7 });
    X.wire(ctx, [[206, minusY], [206, 426], [352, 426]], { color: X.COL.wire, lw: 2.4 });
    drawRes(ctx, 402, 426, 'h', 96, `Rf ${fmtNum(c.Rf / 1000, 2)} kΩ`);
    X.wire(ctx, [[450, 426], [606, 426], [606, 250]], { color: X.COL.wire, lw: 2.4 });
    // akış
    X.flow(ctx, [[126, plusY], [144, plusY], [220, plusY], [252, plusY], [326, plusY]], t, { count: 5, speed: 105, color: '#4de1d0', size: 3.2 });
    X.flow(ctx, [[236, plusY], [236, topY], [300, topY], [398, topY], [606, topY], [606, 250]], t, { count: 4, speed: 95, color: '#ffd166', size: 3.0 });
    X.flow(ctx, [[606, 250], [606, 426], [450, 426], [352, 426], [206, 426], [206, minusY]], t, { count: 4, speed: 85, color: '#ffd166', size: 3.0 });
    D.text(ctx, `Vout = ${fmtNum(c.K, 2)} × filtre`, 630, 250 + 5, { size: 11.5, family: 'mono', weight: 600, color: '#4de1d0' });
    // formüller
    D.roundRect(ctx, 40, 444, 672, 44, 10); ctx.fillStyle = 'rgba(10,17,31,0.9)'; ctx.fill(); ctx.strokeStyle = D.withAlpha('#ffd166', 0.22); ctx.lineWidth = 1.2; ctx.stroke();
    D.text(ctx, 'f₀ = 1/(2πRC)   ·   Q = 1/(3 − K)   ·   K = 1 + Rf/Rg', 60, 472, { size: 13, family: 'mono', weight: 600, color: '#f7f9fd' });
    D.text(ctx, `K = ${fmtNum(c.K, 3)} → Q = ${fmtNum(c.Q, 3)}  ·  Rf/Rg = ${fmtNum(c.K - 1, 3)}`, 696, 472, { size: 11.5, family: 'mono', weight: 600, color: '#ffd166', align: 'right' });

    // Sağ: Bode
    D.panel(ctx, 744, 16, 512, 488, { fill: 'rgba(5,11,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, state.type === 'lp' ? 'BODE — ALÇAK GEÇİREN GENLİK' : 'BODE — YÜKSEK GEÇİREN GENLİK', 768, 46, { size: 11.5, family: 'mono', weight: 600, color: '#ffd166', ls: 1.15 });
    const db = (f) => 20 * Math.log10(Math.max(1e-6, c.magLin(f)));
    const cursorF = Math.pow(10, D.lerp(1, 6, 0.5 + 0.5 * Math.sin(t * 0.36)));
    X.bodePlot(ctx, 804, 104, 420, 286, {
      fMin: 10, fMax: 1e6, gainMax: 12, gainMin: -50, magFn: db, color: state.family === 'cheb' ? '#ff8f6b' : '#ffd166',
      cursorF, fill: D.withAlpha(state.family === 'cheb' ? '#ff8f6b' : '#ffd166', 0.08), lw: 3.0,
    });
    // geçirme bandı kazanç çizgisi ve tepe
    const Kdb = 20 * Math.log10(c.K);
    const gyK = 104 + 286 - ((Kdb + 50) / 62) * 286;
    D.line(ctx, 804, gyK, 1224, gyK, { color: D.withAlpha('#4de1d0', 0.45), lw: 1.2, dash: [5, 5] });
    D.text(ctx, `K = ${fmtNum(Kdb, 2)} dB`, 1220, gyK - 6, { size: 10.5, family: 'mono', weight: 600, color: '#4de1d0', align: 'right' });
    // f3 ve fc işaretleri
    const lx = (f) => 804 + ((Math.log10(f) - 1) / 5) * 420;
    const gyv = (g) => 104 + 286 - ((D.clamp(g, -50, 12) + 50) / 62) * 286;
    const f3x = lx(c.f3);
    const g3 = db(c.f3);
    D.line(ctx, f3x, 104, f3x, 390, { color: D.withAlpha('#ffd166', 0.5), lw: 1.2, dash: [4, 5] });
    D.glowDot(ctx, f3x, gyv(g3), 5.5, '#ffffff', 14, 1);
    D.tag(ctx, f3x + (f3x > 1100 ? -10 : 10), gyv(g3) + 30, `−3 dB @ ${fmtNum(c.f3 / 1000, 2)} kHz`, { color: '#0a101c', bg: '#ffd166', size: 10.5, weight: 700, padX: 7, padY: 4, r: 6, align: f3x > 1100 ? 'right' : 'left' });
    if (c.peakRel > 0.001) {
      D.text(ctx, `tepe +${fmtNum(c.peakRel, 2)} dB`, 1220, gyv(Kdb + c.peakRel) - 10, { size: 10.5, family: 'mono', weight: 600, color: '#ff8f6b', align: 'right' });
    }
    // okumalar / bilgi
    D.text(ctx, `f₀ = 1/(2π × ${state.r} kΩ × ${state.c} nF) = ${fmtNum(c.fc / 1000, 3)} kHz`, 768, 430, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(232,241,253,0.84)' });
    D.text(ctx, `Q = ${fmtNum(c.Q, 4)}  ·  K = ${fmtNum(c.K, 4)}  ·  Rf = ${fmtNum(c.Rf / 1000, 3)} kΩ  ·  Rg = 10 kΩ`, 768, 458, { size: 11.5, family: 'mono', color: 'rgba(212,226,244,0.66)' });
    D.text(ctx, state.family === 'cheb' ? 'Chebyshev 0,5 dB: geçiş bandında hafif tepe, daha dik kesim.' : 'Butterworth: geçiş bandı en düz (maksimum düz), Q = 0,707.', 768, 486, { size: 10.8, weight: 500, color: 'rgba(212,226,244,0.58)' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
