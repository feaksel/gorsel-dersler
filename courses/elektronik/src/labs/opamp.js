// Lab 05 — Op-Amp Laboratuvarı: eviren, evirmeyen, toplayıcı, integral; kazanç, BW, doyum, sanal toprak, CMRR
import * as D from '../engine/draw.js';
import * as X from '../engine/elec.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const LW = 1280, LH = 520;
const GBW = 1e6, CMRR_DB = 90, F_TEST = 1000;

function calcOp(s) {
  const Rf = s.rf * 1000, Rin = s.rin * 1000, C = s.cs * 1e-9;
  const Vsat = s.supply - 1.5;
  let Av, ideal, bw, modeLabel;
  if (s.topo === 'inv') {
    Av = -Rf / Rin; ideal = Av * s.v1; bw = GBW / Math.max(1, Math.abs(Av));
    modeLabel = 'Eviren yükselteç';
  } else if (s.topo === 'noninv') {
    Av = 1 + Rf / Rin; ideal = Av * s.v1; bw = GBW / Math.max(1, Math.abs(Av));
    modeLabel = 'Evirmeyen yükselteç';
  } else if (s.topo === 'sum') {
    Av = -Rf / Rin; ideal = -Rf / Rin * (s.v1 + s.v2); bw = GBW / Math.max(1, Math.abs(Av));
    modeLabel = 'Eviren toplayıcı';
  } else {
    const mag = 1 / (2 * Math.PI * F_TEST * Rin * C);
    Av = -mag; ideal = Av * s.v1; bw = GBW / Math.max(1, mag);
    modeLabel = 'Eviren integral alıcı';
  }
  const clipped = Math.abs(ideal) > Vsat;
  const vout = D.clamp(ideal, -Vsat, Vsat);
  const slope = s.v1 / (Rin * C) / 1000; // V/ms
  return { Av, ideal, vout, Vsat, bw, clipped, slope, Rf, Rin, C, CMRRratio: Math.pow(10, CMRR_DB / 20), modeLabel };
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Op-amp laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-topo', 'Devre', [{ v: 'inv', l: 'Eviren' }, { v: 'noninv', l: 'Evirmeyen' }, { v: 'sum', l: 'Toplayıcı' }, { v: 'integ', l: 'İntegral' }], 'inv')}
      ${ctlSlider('r-rf', 'Geri besleme Rf', 1, 100, 1, 22, (v) => `${v} kΩ`)}
      ${ctlSlider('r-rin', 'Giriş direnci Rin (Rg)', 1, 47, 0.2, 2.2, (v) => `${fmtNum(v, 1)} kΩ`)}
      ${ctlSlider('r-v1', 'Giriş V₁', 0.05, 2, 0.05, 0.5, (v) => `${fmtNum(v, 2)} V`)}
      ${ctlSlider('r-v2', 'İkinci giriş V₂', 0, 2, 0.05, 1, (v) => `${fmtNum(v, 2)} V`)}
      ${ctlSlider('r-cs', 'İntegral C', 1, 100, 1, 10, (v) => `${v} nF`)}
      ${ctlSeg('seg-supply', 'Besleme', [{ v: 5, l: '±5 V' }, { v: 12, l: '±12 V' }, { v: 15, l: '±15 V' }], 12)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-av', l: 'Kazanç Av', big: true }, { id: 'ro-bw', l: 'Kapalı çevrim bant genişliği', big: true },
        { id: 'ro-vout', l: 'Çıkış (ideal → kırpılmış)', big: true }, { id: 'ro-clip', l: 'Durum' },
        { id: 'ro-gbw', l: 'Kazanç-bant çarpımı' }, { id: 'ro-cmrr', l: 'CMRR (tipik 741)' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { topo: 'inv', rf: 22, rin: 2.2, v1: 0.5, v2: 1, cs: 10, supply: 12 };
  bindSeg(root, 'seg-topo', state, 'topo', () => { cacheReset(); });
  bindRange(root, 'r-rf', state, 'rf', (v) => `${v} kΩ`);
  bindRange(root, 'r-rin', state, 'rin', (v) => `${fmtNum(v, 1)} kΩ`);
  bindRange(root, 'r-v1', state, 'v1', (v) => `${fmtNum(v, 2)} V`);
  bindRange(root, 'r-v2', state, 'v2', (v) => `${fmtNum(v, 2)} V`);
  bindRange(root, 'r-cs', state, 'cs', (v) => `${v} nF`);
  bindSeg(root, 'seg-supply', state, 'supply', () => {}, (v) => Number(v));
  const labels = [...root.querySelectorAll('.lab-readouts .readout span')];
  const cache = {}, labelCache = {};
  function cacheReset() { Object.keys(cache).forEach((k) => delete cache[k]); Object.keys(labelCache).forEach((k) => delete labelCache[k]); }
  const ro = (id, text) => { if (cache[id] !== text) { cache[id] = text; setRO(root, id, text); } };
  const setLabels = (arr) => arr.forEach((l, i) => { if (labels[i] && labelCache[i] !== l) { labelCache[i] = l; labels[i].textContent = l; } });

  function draw(t) {
    prepare();
    labBg(ctx, '#ff8f6b', '#ffd166');
    const c = calcOp(state);
    if (state.topo === 'integ') {
      setLabels(['Kazanç Av (1 kHz)', 'Kapalı çevrim bant genişliği', 'Çıkış (1 kHz, ideal → kırpılmış)', 'Durum', 'İntegral eğimi V₁/RC', 'CMRR (tipik 741)']);
      ro('ro-av', `${fmtNum(c.Av, 2)} (1 kHz)`);
      ro('ro-bw', `${fmtNum(c.bw / 1000, 2)} kHz`);
      ro('ro-vout', c.clipped ? `${fmtNum(c.ideal, 2)} → ${fmtNum(c.vout, 2)} V` : `${fmtNum(c.vout, 3)} V`);
      ro('ro-clip', c.clipped ? 'DOYUM — kırpılıyor' : 'Lineer');
      ro('ro-gbw', `${fmtNum(c.slope, 2)} V/ms`);
      ro('ro-cmrr', `${CMRR_DB} dB`);
    } else {
      setLabels(['Kazanç Av', 'Kapalı çevrim bant genişliği', 'Çıkış (ideal → kırpılmış)', 'Durum', 'Kazanç-bant çarpımı', 'CMRR (tipik 741)']);
      ro('ro-av', fmtNum(c.Av, 2));
      ro('ro-bw', c.bw >= 1e6 ? `${fmtNum(c.bw / 1e6, 2)} MHz` : `${fmtNum(c.bw / 1000, 2)} kHz`);
      ro('ro-vout', c.clipped ? `${fmtNum(c.ideal, 2)} → ${fmtNum(c.vout, 2)} V` : `${fmtNum(c.vout, 3)} V`);
      ro('ro-clip', c.clipped ? 'DOYUM — kırpılıyor' : 'Lineer');
      ro('ro-gbw', '1,00 MHz');
      ro('ro-cmrr', `${CMRR_DB} dB`);
    }

    // Sol: şema
    D.panel(ctx, 24, 16, 724, 488, { fill: 'rgba(5,11,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, `${c.modeLabel.toLocaleUpperCase('tr-TR')} — SANAL TOPRAK`, 48, 46, { size: 11.5, family: 'mono', weight: 600, color: '#ffd166', ls: 1.2 });
    const op = X.opamp(ctx, 400, 250, 140, { minusTop: true, label: 'OP-AMP', color: '#dbe7fb' });
    // besleme etiketleri
    D.line(ctx, 400, op.yT - 2, 400, op.yT - 34, { color: D.withAlpha('#ffd166', 0.7), lw: 2 });
    D.line(ctx, 400, op.yB + 2, 400, op.yB + 34, { color: D.withAlpha('#ff8f6b', 0.7), lw: 2 });
    D.text(ctx, `+${state.supply} V`, 416, op.yT - 24, { size: 10.5, family: 'mono', weight: 600, color: '#ffd166' });
    D.text(ctx, `−${state.supply} V`, 416, op.yB + 40, { size: 10.5, family: 'mono', weight: 600, color: '#ff8f6b' });
    const minusY = op.minusY, plusY = op.plusY;

    // ortak toprak / plus girişi
    if (state.topo === 'noninv') {
      // kaynak plus'a
      D.circle(ctx, 108, plusY, 22, { fill: 'rgba(9,15,27,0.95)', stroke: '#ffd166', lw: 2 });
      ctx.save(); ctx.beginPath(); ctx.arc(108, plusY, 17, 0, D.TAU); ctx.clip();
      D.plot(ctx, (u) => Math.sin(D.TAU * 1.5 * u - t * 2.4), { x: 86, y: plusY, w: 44, amp: 9, color: '#ffd166', lw: 2, samples: 50 });
      ctx.restore();
      D.text(ctx, `V₁ = ${fmtNum(state.v1, 2)} V`, 108, plusY + 40, { size: 11.5, family: 'mono', weight: 600, color: '#ffd166', align: 'center' });
      X.wire(ctx, [[130, plusY], [op.inPlus[0], plusY]], { color: X.COL.wire, lw: 2.6 });
      // geri besleme ağı: node (230, minusY)
      X.nodeDot(ctx, 236, minusY, { r: 4.5 });
      X.wire(ctx, [[op.inMinus[0], minusY], [236, minusY]], { color: X.COL.wire, lw: 2.6 });
      X.wire(ctx, [[236, minusY], [236, 324]], { color: X.COL.wire, lw: 2.6 });
      X.resistor(ctx, 236, 354, 60, { orient: 'v', color: '#dbe7fb', active: 0.3 });
      X.wire(ctx, [[236, 384], [236, 404]], { color: X.COL.wire, lw: 2.6 });
      X.ground(ctx, 236, 410, { s: 0.74 });
      D.text(ctx, `Rg = ${fmtNum(state.rin, 1)} kΩ`, 208, 350, { size: 11, family: 'mono', weight: 600, color: '#e9f1fc', align: 'right' });
      X.wire(ctx, [[236, minusY], [236, 124], [316, 124]], { color: X.COL.wire, lw: 2.6 });
      X.resistor(ctx, 366, 124, 100, { color: '#dbe7fb', active: 0.3 });
      D.text(ctx, `Rf = ${state.rf} kΩ`, 366, 94, { size: 11.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
      X.wire(ctx, [[416, 124], [612, 124], [612, 250], [op.out[0], op.out[1]]], { color: X.COL.wire, lw: 2.6 });
      X.nodeDot(ctx, 612, 250, { r: 4.5 });
      D.tag(ctx, 236, minusY + 38, 'sanal kısa devre: V− = V+', { color: '#ffd166', bg: D.withAlpha('#ffd166', 0.08), border: D.withAlpha('#ffd166', 0.24), size: 10.2, weight: 600, align: 'center' });
      X.flow(ctx, [[130, plusY], [op.inPlus[0], plusY]], t, { count: 3, speed: 80, color: '#4de1d0', size: 3.0 });
      X.flow(ctx, [[op.out[0], op.out[1]], [612, 250], [612, 124], [416, 124], [316, 124], [236, 124], [236, minusY]], t, { count: 5, speed: 100, color: '#ffd166', size: 3.0 });
    } else if (state.topo === 'sum') {
      // iki giriş
      [[150, state.v1, 'V₁'], [258, state.v2, 'V₂']].forEach(([sy, vv, nm], i) => {
        D.circle(ctx, 104, sy, 21, { fill: 'rgba(9,15,27,0.95)', stroke: i ? '#4de1d0' : '#ffd166', lw: 2 });
        D.text(ctx, `${nm}=${fmtNum(vv, 2)} V`, 104, sy + (i ? -32 : -32), { size: 10.8, family: 'mono', weight: 600, color: i ? '#4de1d0' : '#ffd166', align: 'center' });
        X.wire(ctx, [[125, sy], [150, sy]], { color: X.COL.wire, lw: 2.4 });
        X.resistor(ctx, 190, sy, 72, { color: '#dbe7fb', active: 0.3 });
        D.text(ctx, 'Rin', 190, sy + (i ? 32 : 32), { size: 10.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
        const vx = i ? 316 : 256;
        X.wire(ctx, [[226, sy], [vx, sy], [vx, minusY]], { color: X.COL.wire, lw: 2.4 });
        X.flow(ctx, [[125, sy], [150, sy]], t, { count: 2, speed: 60, color: '#4de1d0', size: 2.8 });
        X.flow(ctx, [[226, sy], [vx, sy], [vx, minusY]], t, { count: 2, speed: 60, color: '#4de1d0', size: 2.8 });
      });
      X.wire(ctx, [[256, minusY], [op.inMinus[0], minusY]], { color: X.COL.wire, lw: 2.6 });
      X.nodeDot(ctx, 256, minusY, { r: 4.5 }); X.nodeDot(ctx, 316, minusY, { r: 4.5 });
      D.tag(ctx, 286, minusY + 38, 'sanal toprak 0 V', { color: '#ffd166', bg: D.withAlpha('#ffd166', 0.08), border: D.withAlpha('#ffd166', 0.24), size: 10.2, weight: 600, align: 'center' });
      // plus gnd
      X.wire(ctx, [[op.inPlus[0], plusY], [250, plusY], [250, 350]], { color: X.COL.wire, lw: 2.4 });
      X.ground(ctx, 250, 356, { s: 0.7 });
      // Rf
      X.wire(ctx, [[286, minusY], [286, 130], [330, 130]], { color: X.COL.wire, lw: 2.4 });
      X.resistor(ctx, 380, 130, 100, { color: '#dbe7fb', active: 0.3 });
      D.text(ctx, `Rf = ${state.rf} kΩ`, 380, 100, { size: 11.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
      X.wire(ctx, [[430, 130], [612, 130], [612, 250], [op.out[0], op.out[1]]], { color: X.COL.wire, lw: 2.6 });
      X.nodeDot(ctx, 612, 250, { r: 4.5 });
      X.flow(ctx, [[286, minusY], [286, 130], [330, 130], [430, 130], [612, 130], [612, 250]], t, { count: 4, speed: 95, color: '#ffd166', size: 3.0 });
    } else {
      // inv / integ
      D.circle(ctx, 104, minusY, 22, { fill: 'rgba(9,15,27,0.95)', stroke: '#ffd166', lw: 2 });
      ctx.save(); ctx.beginPath(); ctx.arc(104, minusY, 17, 0, D.TAU); ctx.clip();
      D.plot(ctx, (u) => Math.sin(D.TAU * 1.5 * u - t * 2.4), { x: 82, y: minusY, w: 44, amp: 9, color: '#ffd166', lw: 2, samples: 50 });
      ctx.restore();
      D.text(ctx, `V₁ = ${fmtNum(state.v1, 2)} V`, 104, minusY - 38, { size: 11.5, family: 'mono', weight: 600, color: '#ffd166', align: 'center' });
      X.wire(ctx, [[126, minusY], [150, minusY]], { color: X.COL.wire, lw: 2.6 });
      X.resistor(ctx, 190, minusY, 76, { color: '#dbe7fb', active: 0.3 });
      D.text(ctx, `Rin = ${fmtNum(state.rin, 1)} kΩ`, 190, minusY - 32, { size: 11, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
      X.wire(ctx, [[228, minusY], [op.inMinus[0], minusY]], { color: X.COL.wire, lw: 2.6 });
      X.nodeDot(ctx, 258, minusY, { r: 4.5 });
      D.glowDot(ctx, 258, minusY, 4.5, '#ffd166', 12, 0.45 + 0.45 * Math.sin(t * 2.4));
      D.tag(ctx, 258, minusY + 42, 'sanal toprak 0 V', { color: '#ffd166', bg: D.withAlpha('#ffd166', 0.08), border: D.withAlpha('#ffd166', 0.24), size: 10.2, weight: 600, align: 'center' });
      X.wire(ctx, [[op.inPlus[0], plusY], [246, plusY], [246, 340]], { color: X.COL.wire, lw: 2.4 });
      X.ground(ctx, 246, 346, { s: 0.7 });
      X.wire(ctx, [[258, minusY], [258, 124], [316, 124]], { color: X.COL.wire, lw: 2.5 });
      if (state.topo === 'integ') {
        X.capacitor(ctx, 362, 124, 92, { color: '#dbe7fb', charge: 0.45 + 0.35 * Math.sin(t * 2.0) });
        D.text(ctx, `C = ${state.cs} nF`, 362, 92, { size: 11.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
      } else {
        X.resistor(ctx, 362, 124, 92, { color: '#dbe7fb', active: 0.3 });
        D.text(ctx, `Rf = ${state.rf} kΩ`, 362, 92, { size: 11.5, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
      }
      X.wire(ctx, [[408, 124], [612, 124], [612, 250], [op.out[0], op.out[1]]], { color: X.COL.wire, lw: 2.6 });
      X.nodeDot(ctx, 612, 250, { r: 4.5 });
      X.flow(ctx, [[126, minusY], [150, minusY]], t, { count: 2, speed: 60, color: '#4de1d0', size: 2.8 });
      X.flow(ctx, [[228, minusY], [258, minusY], [258, 124], [316, 124], [408, 124], [612, 124], [612, 250]], t, { count: 5, speed: 95, color: '#ffd166', size: 3.0 });
    }
    // çıkış etiketi
    D.text(ctx, `Vout = ${fmtNum(c.vout, 2)} V${c.clipped ? ' (kırpıldı)' : ''}`, 640, 250 + 5, { size: 12, family: 'mono', weight: 700, color: c.clipped ? '#ff8f6b' : '#4de1d0' });
    D.text(ctx, `±${state.supply} V besleme → çıkış sınırı ±${fmtNum(c.Vsat, 1)} V`, 642, 276, { size: 10, family: 'mono', color: X.COL.dim });
    D.text(ctx, 'Altın kurallar: V+ = V− (negatif geri besleme)  ·  I+ = I− = 0', 48, 486, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(232,241,253,0.82)' });

    // Sağ: osiloskop + barlar
    D.panel(ctx, 764, 16, 492, 488, { fill: 'rgba(5,11,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'OSİLOSKOP — GİRİŞ VE ÇIKIŞ', 788, 46, { size: 11.5, family: 'mono', weight: 600, color: '#ffd166', ls: 1.2 });
    const inFn = (u) => Math.sin(D.TAU * 2 * u - t * 2.4);
    let outFn;
    const vMinusBaseline = c.Vsat;
    if (state.topo === 'integ') {
      outFn = (u) => D.clamp((c.Av * state.v1 / c.Vsat) * -Math.cos(D.TAU * 2 * u - t * 2.4), -1, 1);
    } else {
      outFn = (u) => D.clamp((c.ideal / c.Vsat) * inFn(u), -1, 1);
    }
    // özel basit ekran
    const sx = 788, sy = 68, sw = 444, sh = 196;
    X.scope(ctx, sx, sy, sw, sh, {
      title: `CH1 V₁ ${fmtNum(state.v1, 2)} V  ·  CH2 Vout`, accent: '#ffd166', t,
      traces: [
        { fn: (u) => inFn(u), color: '#ffd166', lw: 2.0, amp: 24, glow: 6 },
        { fn: (u) => outFn(u), color: c.clipped ? '#ff8f6b' : '#4de1d0', lw: 2.8, amp: 62, glow: 10 },
      ],
    });
    // BW barı
    D.text(ctx, 'BANT GENİŞLİĞİ — GBW / |Av|', 788, 300, { size: 10.5, family: 'mono', weight: 600, color: X.COL.dim, ls: 1.1 });
    D.roundRect(ctx, 788, 312, 444, 16, 8); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    const bwFrac = D.clamp(Math.log10(c.bw / 10) / 5, 0, 1); // 10 Hz..1 MHz
    const bg = ctx.createLinearGradient(788, 0, 1232, 0); bg.addColorStop(0, '#ff8f6b'); bg.addColorStop(1, '#ffd166');
    D.roundRect(ctx, 788, 312, Math.max(6, 444 * bwFrac), 16, 8); ctx.fillStyle = bg; ctx.fill();
    D.text(ctx, `BW = ${c.bw >= 1e6 ? fmtNum(c.bw / 1e6, 2) + ' MHz' : fmtNum(c.bw / 1000, 2) + ' kHz'}`, 788, 352, { size: 12, family: 'mono', weight: 600, color: '#ffd166' });
    D.text(ctx, `|Av| = ${fmtNum(Math.abs(c.Av), 1)} → GBW 1 MHz / ${fmtNum(Math.abs(c.Av), 1)}`, 1232, 352, { size: 11, family: 'mono', color: 'rgba(212,226,244,0.62)', align: 'right' });
    // CMRR barı
    D.text(ctx, 'CMRR — ORTAK MOD REDDİ', 788, 390, { size: 10.5, family: 'mono', weight: 600, color: X.COL.dim, ls: 1.1 });
    D.roundRect(ctx, 788, 402, 444, 14, 7); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    const cg = ctx.createLinearGradient(788, 0, 1232, 0); cg.addColorStop(0, '#ff8f6b'); cg.addColorStop(1, '#7ee0a8');
    D.roundRect(ctx, 788, 402, 444 * (CMRR_DB / 120), 14, 7); ctx.fillStyle = cg; ctx.fill();
    [60, 80, 100, 120].forEach((v) => { D.line(ctx, 788 + 444 * v / 120, 402, 788 + 444 * v / 120, 418, { color: 'rgba(5,11,20,0.6)', lw: 1.2 }); });
    D.text(ctx, `${CMRR_DB} dB  →  ortak mod ${fmtNum(1e6 / c.CMRRratio, 0)} kat bastırılır`, 788, 440, { size: 11.5, family: 'mono', weight: 600, color: '#7ee0a8' });
    D.text(ctx, state.topo === 'integ' ? `RC = ${fmtNum(c.Rin * c.C * 1e6, 1)} µs  ·  eğim = ${fmtNum(c.slope, 2)} V/ms` : 'İdeal op-amp: Aol → ∞, Rin → ∞, Rout → 0', 788, 472, { size: 11, family: 'mono', color: 'rgba(212,226,244,0.62)' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
