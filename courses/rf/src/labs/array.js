// Lab 04 — Anten Hüzme & Dizi Faktörü: dB ölçekli kutupsal desen, tarama, yan lob, ızgara lobu
import * as D from '../engine/draw.js';
import {
  labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum, LW, LH,
} from './common.js';
import { drawPolarPattern } from '../chapters/rf-common.js';
import { arrayHpbwDeg, gratingLobeLimitD } from '../data/rf-math.js';

const CXP = 398, CYP = 264, RAD = 196;

function weightsFor(N, kind) {
  const w = [];
  for (let n = 0; n < N; n++) {
    if (kind === 'hann') { const s = Math.sin(Math.PI * (n + 0.5) / N); w.push(s * s); }
    else w.push(1);
  }
  return w;
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Anten hüzme ve dizi faktörü laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-taper', 'Uyarım ağırlığı', [
        { v: 'uniform', l: 'Düzgün uyarım' }, { v: 'hann', l: 'Kenar ağırlıklı (Hann)' },
      ], 'uniform', { wide: true })}
      ${ctlSlider('r-n', 'Eleman sayısı N', 2, 32, 1, 8, (v) => `${v}`)}
      ${ctlSlider('r-d', 'Eleman aralığı d/λ', 0.25, 1, 0.05, 0.5, (v) => fmtNum(v, 2))}
      ${ctlSlider('r-steer', 'Hüzme tarama açısı φ₀', -60, 60, 1, 0, (v) => `${v > 0 ? '+' : ''}${v}°`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-ngain', l: 'Dizi kazancı (D)' }, { id: 'ro-hpbw', l: 'HPBW (sayısal)' },
        { id: 'ro-sll', l: 'En büyük yan lob' }, { id: 'ro-grating', l: 'Izgara lobu sınırı' }, { id: 'ro-state', l: 'Durum', big: true },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { taper: 'uniform', n: 8, d: 0.5, steer: 0 };
  bindRange(root, 'r-n', state, 'n', (v) => `${v}`);
  bindRange(root, 'r-d', state, 'd', (v) => fmtNum(v, 2));
  bindRange(root, 'r-steer', state, 'steer', (v) => `${v > 0 ? '+' : ''}${v}°`);
  bindSeg(root, 'seg-taper', state, 'taper', () => {});

  const cache = {};
  const ro = (id, txt) => { if (cache[id] !== txt) { cache[id] = txt; setRO(root, id, txt); } };

  function compute() {
    const N = Math.round(state.n), d = state.d, steer = state.steer;
    const w = weightsFor(N, state.taper);
    const sumW = w.reduce((a, b) => a + b, 0);
    const sumW2 = w.reduce((a, b) => a + b * b, 0);
    const kd = 2 * Math.PI * d;
    const alpha = -kd * Math.sin((steer * Math.PI) / 180);
    const patDb = (deg) => {
      const phi = (deg * Math.PI) / 180;
      const psi = kd * Math.sin(phi) + alpha;
      let re = 0, im = 0;
      for (let n = 0; n < N; n++) {
        const ph = n * psi;
        re += w[n] * Math.cos(ph); im += w[n] * Math.sin(ph);
      }
      const power = (re * re + im * im) / (sumW * sumW);
      return 10 * Math.log10(Math.max(1e-9, power));
    };
    // HPBW sayısal: -3 dB noktaları (steer çevresinde)
    let left = steer, right = steer;
    for (let a = steer; a >= -90; a -= 0.25) { if (patDb(a) <= -3) { left = a; break; } left = a; }
    for (let a = steer; a <= 90; a += 0.25) { if (patDb(a) <= -3) { right = a; break; } right = a; }
    const hpbw = Math.max(0.2, right - left);
    // SLL: ana hüzme dışındaki en büyük tepe
    let sll = -60;
    const step = 0.5;
    for (let a = -180; a < 180; a += step) {
      if (Math.abs(a - steer) < Math.max(hpbw * 1.35, 2)) continue;
      const v = patDb(a), vm = patDb(Math.max(-180, a - step)), vp = patDb(Math.min(179, a + step));
      if (v >= vm && v >= vp && v > sll) sll = v;
    }
    const directivity = 10 * Math.log10(Math.max(1, N * (sumW * sumW) / sumW2));
    const dLimit = gratingLobeLimitD(steer);
    const grating = d > dLimit + 1e-6;
    return { N, d, steer, w, sumW, patDb, hpbw, sll, directivity, dLimit, grating };
  }

  function draw(t) {
    prepare();
    labBg(ctx, '#fb7185', '#fbbf24');
    const a = '#fb7185', b = '#fbbf24', amber = '#fbbf24', green = '#34e7a8', red = '#fb7185', violet = '#a78bfa';
    const c = compute();
    ro('ro-ngain', `${fmtNum(c.directivity, 2)} dBi`);
    ro('ro-hpbw', `${fmtNum(c.hpbw, 1)}°`);
    ro('ro-sll', `${fmtNum(Math.max(-40, c.sll), 1)} dB`);
    ro('ro-grating', `d ≤ ${fmtNum(c.dLimit, 2)} λ`);
    ro('ro-state', c.grating ? 'IZGARA LOBU VAR' : (c.steer === 0 ? 'Geniş kenar (broadside)' : 'Taranmış hüzme'));

    // Sol: polar desen
    D.panel(ctx, 24, 18, 724, 484, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'DİZİ FAKTÖRÜ  ·  dB ÖLÇEKLİ KUTUPSAL DESEN  (0° = geniş kenar)', 44, 44, { size: 10.2, family: 'mono', weight: 600, color: a, ls: 0.5 });
    drawPolarPattern(ctx, CXP, CYP, RAD, (deg) => Math.min(0, c.patDb(deg)), {
      color: c.grating ? '#fb7185' : a, color2: b, range: 40, rings: [0, -10, -20, -30], stepDeg: c.N > 20 ? 0.5 : 1, lw: 2.5, fillAlpha: 0.18,
      labelEvery: 30, ringLabels: true, angleLabels: true,
    });
    // ana hüzme oku
    const srad = ((c.steer - 90) * Math.PI) / 180;
    D.line(ctx, CXP, CYP, CXP + Math.cos(srad) * RAD * 0.92, CYP + Math.sin(srad) * RAD * 0.92, { color: D.withAlpha(amber, 0.55), lw: 1.8, dash: [5, 5] });
    D.glowDot(ctx, CXP + Math.cos(srad) * RAD * 0.92, CYP + Math.sin(srad) * RAD * 0.92, 5, amber, 10, 1);
    // alt özet
    D.tag(ctx, 44, 480, `N = ${c.N} · d = ${fmtNum(c.d, 2)} λ · φ₀ = ${c.steer > 0 ? '+' : ''}${c.steer}° · ${state.taper === 'uniform' ? 'düzgün' : 'Hann'} uyarım`, {
      color: 'rgba(226,238,252,0.86)', bg: 'rgba(255,255,255,0.06)', border: 'rgba(255,255,255,0.14)', size: 9.6, upper: false, padX: 9, padY: 4.5,
    });
    if (c.grating) D.tag(ctx, 726, 480, 'IZGARA LOBU: d > λ/(1+|sinφ₀|)', { color: '#3b0a10', bg: '#fb7185', size: 9.8, weight: 700, padX: 8, padY: 4.5, align: 'right' });

    // Sağ: dizi diyagramı + bilgiler
    D.panel(ctx, 768, 18, 488, 484, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.085)', r: 17 });
    D.text(ctx, 'DOĞRUSAL DİZİ  ·  ELEMAN AĞIRLIKLARI VE FAZ RAMPASI', 788, 44, { size: 10, family: 'mono', weight: 600, color: b, ls: 0.4 });
    // dizi şeması
    const ax0 = 812, ax1 = 1200, ay = 142;
    const N = c.N;
    const maxW = Math.max(...c.w);
    for (let n = 0; n < N; n++) {
      const ex = D.lerp(ax0, ax1, N === 1 ? 0.5 : n / (N - 1));
      const wf = c.w[n] / maxW;
      const barW = Math.max(3, Math.min(10, 220 / N));
      const hh = 16 + wf * 44;
      const glow = 0.55 + 0.45 * Math.sin(t * 3 - n * 0.4);
      D.line(ctx, ex, ay, ex, ay - hh, { color: D.withAlpha(a, 0.5 + 0.4 * glow), lw: Math.max(2.5, barW * 0.55) });
      D.circle(ctx, ex, ay - hh - 2, Math.max(2.4, Math.min(4.5, 60 / N)), { fill: a, alpha: 0.65 + 0.35 * glow });
    }
    D.line(ctx, ax0 - 14, ay + 4, ax1 + 14, ay + 4, { color: 'rgba(226,238,254,0.4)', lw: 2.2 });
    // yön oku ve cepheler
    const dir = (c.steer * Math.PI) / 180;
    const bcx = 1005, bcy = 244;
    for (let k = 0; k < 3; k++) {
      const dist = 18 + D.mod(t * 26 + k * 26, 78);
      const px = bcx + Math.sin(dir) * dist * 1.1, py = bcy + Math.cos(dir) * dist * 0.45 - 18;
      ctx.save(); ctx.translate(px, py); ctx.rotate(dir);
      D.line(ctx, -48, 0, 48, 0, { color: D.withAlpha(b, 0.25 + 0.45 * (1 - dist / 110)), lw: 2 });
      ctx.restore();
    }
    // ok
    const axs = bcx - Math.sin(dir) * 64, ays = bcy - Math.cos(dir) * 30 + 10;
    const axe = bcx + Math.sin(dir) * 66, aye = bcy + Math.cos(dir) * 32 + 6;
    D.arrow(ctx, axs, ays, axe, aye, { color: amber, lw: 2.6, head: 9 });
    D.tag(ctx, D.clamp(bcx - 70, 788, 1236 - 150), 250, `φ₀ = ${c.steer > 0 ? '+' : ''}${c.steer}°`, { color: '#07101a', bg: amber, size: 10, weight: 700, upper: false, padX: 8, padY: 4 });
    D.text(ctx, `Δφ = −kd·sinφ₀ = ${fmtNum(-(180 * c.d) * Math.sin((c.steer * Math.PI) / 180), 1)}° / eleman`, 788, 292, { size: 11, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.86)' });

    // formül ve sayısal
    D.line(ctx, 788, 310, 1236, 310, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    D.text(ctx, 'AF(φ) = Σ wₙ·exp(jn(kd sinφ + α)) / Σ wₙ', 788, 336, { size: 12.4, family: 'mono', weight: 600, color: '#f5f9fe' });
    D.text(ctx, 'ψ = kd·sinφ + α   ·   α = −kd·sinφ₀', 788, 360, { size: 11, family: 'mono', color: 'rgba(214,228,247,0.75)' });
    // bilgi kartları
    const infos = [
      ['Yarı güç genişliği', `${fmtNum(c.hpbw, 1)}°  (≈ 0,886λ/(Nd cosφ₀) = ${fmtNum(arrayHpbwDeg(c.N, c.d, c.steer), 1)}°)`, green],
      ['En büyük yan lob', `${fmtNum(Math.max(-40, c.sll), 1)} dB`, violet],
      ['Dizi kazancı (izotropik)', `${fmtNum(c.directivity, 2)} dBi  ·  10log₁₀(N) = ${fmtNum(10 * Math.log10(c.N), 2)} dB`, a],
    ];
    infos.forEach(([k, v, col], i) => {
      const yy = 382 + i * 34;
      D.roundRect(ctx, 788, yy - 16, 448, 28, 7); ctx.fillStyle = D.withAlpha(col, 0.07); ctx.fill();
      D.text(ctx, k, 798, yy + 3, { size: 9.8, family: 'mono', color: col });
      D.text(ctx, v, 1226, yy + 3, { size: 10.2, family: 'mono', weight: 600, color: '#f5f9fe', align: 'right', maxWidth: 300 });
    });
    void LW; void LH;
  }

  let raf = 0;
  const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
