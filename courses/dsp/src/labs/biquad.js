// Lab 04 — IIR Biquad & Kararlılık: kutuplar, sıfırlar, frekans yanıtı, impuls cevabı, kararlılık üçgeni
import * as D from '../engine/draw.js';
import { freqResponse, biquadFilter } from '../engine/dsp.js';
import { labHeader, setupCanvas, labBg, ctlSlider, readoutHtml, labTip, bindRange, setRO, fmtNum } from './common.js';

const { TAU, clamp, mod, withAlpha } = D;
const FS = 8000;
const db = (v) => 20 * Math.log10(Math.max(v, 1e-9));

function compute(state) {
  const { r, th, zr } = state;
  const a1 = -2 * r * Math.cos(th), a2 = r * r;
  const b = [1, 0, -zr * zr], a = [1, a1, a2];
  const resp = freqResponse(b, a, 256);
  const imp = new Array(72).fill(0); imp[0] = 1;
  const h = biquadFilter(imp, b, a);
  let mi = 1; for (let i = 2; i < resp.mag.length; i++) if (resp.mag[i] > resp.mag[mi]) mi = i;
  const peakFreq = ((mi / 255) * FS) / 2;
  const peakDb = db(resp.mag[mi]);
  const stable = r < 0.9999;
  return { a1, a2, b, a, resp, h, mi, peakFreq, peakDb, stable, marginal: Math.abs(r - 1) < 0.02 };
}

function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="IIR biquad ve kararlılık laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-r', 'Kutup yarıçapı r', 0.3, 1.15, 0.01, 0.92, (v) => fmtNum(v, 2))}
      ${ctlSlider('r-th', 'Kutup açısı θ', 0.1, 3.0, 0.05, 0.7, (v) => `${fmtNum(v, 2)} rad`)}
      ${ctlSlider('r-zr', 'Sıfır yarıçapı (z = ±zr)', 0, 1.2, 0.02, 0, (v) => fmtNum(v, 2))}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-stab', l: 'Kararlılık', big: true }, { id: 'ro-fpeak', l: 'Rezonans / tepe' },
        { id: 'ro-a1', l: 'a₁' }, { id: 'ro-a2', l: 'a₂' },
        { id: 'ro-gain', l: 'Tepe kazancı' }, { id: 'ro-r', l: 'Kutuplar' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { r: 0.92, th: 0.7, zr: 0 };
  bindRange(root, 'r-r', state, 'r', (v) => fmtNum(v, 2));
  bindRange(root, 'r-th', state, 'th', (v) => `${fmtNum(v, 2)} rad`);
  bindRange(root, 'r-zr', state, 'zr', (v) => fmtNum(v, 2));
  const cache = {};
  const ro = (id, txt) => { if (cache[id] !== txt) { cache[id] = txt; setRO(root, id, txt); } };
  let lastKey = '', C = null;

  function draw(t) {
    prepare();
    labBg(ctx, '#3fe0c5', '#7cc4ff');
    const key = `${state.r}|${state.th}|${state.zr}`;
    if (key !== lastKey) { C = compute(state); lastKey = key; }
    const { a1, a2, resp, h, peakFreq, peakDb, stable, marginal } = C;
    const stCol = !stable ? '#ff7a6b' : marginal ? '#ffc266' : '#6ee7a8';

    // Panel A: z-düzlemi
    D.panel(ctx, 20, 16, 430, 488, { fill: 'rgba(5,10,19,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'z-DÜZLEMİ · KUTUP (×) VE SIFIR (○)', 38, 42, { size: 11.5, family: 'mono', weight: 600, color: '#3fe0c5', ls: 0.6 });
    const cx = 236, cy = 270, R = 138;
    // birim çember dışı hafif kırmızı halka
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R * 1.22, 0, TAU); ctx.arc(cx, cy, R, 0, TAU, true); ctx.fillStyle = 'rgba(255,122,107,0.05)'; ctx.fill(); ctx.restore();
    D.line(ctx, cx - R * 1.28, cy, cx + R * 1.28, cy, { color: 'rgba(205,225,255,0.2)', lw: 1.2 });
    D.line(ctx, cx, cy - R * 1.28, cx, cy + R * 1.28, { color: 'rgba(205,225,255,0.2)', lw: 1.2 });
    D.circle(ctx, cx, cy, R, { stroke: withAlpha('#7cc4ff', 0.6), lw: 1.7, dash: [5, 5] });
    D.circle(ctx, cx, cy, R * 0.5, { stroke: 'rgba(160,195,240,0.12)', lw: 1 });
    for (let k = 0; k < 24; k++) { const a = (k / 24) * TAU; D.line(ctx, cx + Math.cos(a) * (R - 6), cy + Math.sin(a) * (R - 6), cx + Math.cos(a) * R, cy + Math.sin(a) * R, { color: 'rgba(124,196,255,0.4)', lw: 1.1 }); }
    // kutuplar
    const px = cx + state.r * R * Math.cos(state.th), py = cy - state.r * R * Math.sin(state.th);
    [1, -1].forEach((s) => {
      const x = cx + state.r * R * Math.cos(state.th), y = cy - s * state.r * R * Math.sin(state.th);
      ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4); ctx.fillStyle = stable ? '#ffc266' : '#ff7a6b'; ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 14; ctx.fillRect(-7, -7, 14, 14); ctx.restore();
      D.circle(ctx, x, y, 13, { stroke: withAlpha(stable ? '#ffc266' : '#ff7a6b', 0.35), lw: 1.2 });
    });
    // sıfırlar ±zr
    if (state.zr > 0.001) [1, -1].forEach((s) => { const x = cx + s * state.zr * R * Math.cos(0), y = cy; D.circle(ctx, x, y, 8, { fill: '#081120', stroke: '#7cc4ff', lw: 2.4 }); D.circle(ctx, x, y, 13, { stroke: withAlpha('#7cc4ff', 0.3), lw: 1.1 }); });
    // tarama noktası
    const a = -t * 0.5;
    const sx = cx + Math.cos(a) * R, sy = cy + Math.sin(a) * R;
    D.line(ctx, cx, cy, sx, sy, { color: 'rgba(255,255,255,0.28)', lw: 1.2, dash: [4, 4] });
    D.line(ctx, px, py, sx, sy, { color: withAlpha('#ffc266', 0.35), lw: 1.1, dash: [3, 4] });
    D.glowDot(ctx, sx, sy, 4.2, '#ffffff', 12, 0.95);
    D.text(ctx, 'Re', cx + R * 1.28 + 2, cy - 8, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.55)' });
    D.text(ctx, 'Im', cx + 8, cy - R * 1.28 - 2, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.55)' });
    D.text(ctx, '|z| = 1', cx - R * 0.8, cy + R * 0.82, { size: 11, family: 'mono', weight: 600, color: '#7cc4ff' });
    D.text(ctx, 'kararlı: daire içi', cx + R * 0.62, cy - R * 0.86, { size: 10.5, family: 'mono', color: 'rgba(110,231,168,0.8)' });
    // anlık değerler
    D.text(ctx, `p = ${fmtNum(state.r * Math.cos(state.th), 3)} ± j${fmtNum(state.r * Math.sin(state.th), 3)}`, 38, 464, { size: 11.5, family: 'mono', weight: 600, color: '#ffc266' });
    D.text(ctx, `|p| = ${fmtNum(state.r, 3)} ${stable ? '< 1 ✓' : '≥ 1 ✕'}`, 432, 464, { size: 11.5, family: 'mono', weight: 600, color: stCol, align: 'right' });
    D.text(ctx, `H(z) = (1 − ${fmtNum(state.zr * state.zr, 3)}z⁻²) / (1 + ${fmtNum(a1, 3)}z⁻¹ + ${fmtNum(a2, 3)}z⁻²)`, 38, 486, { size: 10.8, family: 'mono', color: 'rgba(210,226,248,0.7)' });

    // Panel B: frekans yanıtı
    D.panel(ctx, 466, 16, 794, 264, { fill: 'rgba(5,10,19,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'FREKANS YANITI |H(e^{jω})| · GERÇEK BIQUAD KATSAYILARI · dB', 484, 42, { size: 11.5, family: 'mono', weight: 600, color: '#7cc4ff', ls: 0.6 });
    const gx = 512, gy = 60, gw = 716, gh = 160;
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
    for (let i = 1; i < 8; i++) { const xx = gx + (gw * i) / 8; ctx.beginPath(); ctx.moveTo(xx, gy); ctx.lineTo(xx, gy + gh); ctx.stroke(); }
    for (let j = 1; j < 4; j++) { const yy = gy + (gh * j) / 4; ctx.beginPath(); ctx.moveTo(gx, yy); ctx.lineTo(gx + gw, yy); ctx.stroke(); } ctx.restore();
    D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.25)', lw: 1.1 });
    // y: -70..+50 dB
    D.plot(ctx, (uu) => clamp((resp.magDb[Math.round(uu * 255)] + 70) / 120, 0, 1), { x: gx, y: gy + gh, w: gw, amp: -gh, color: stable ? '#3fe0c5' : '#ff7a6b', lw: 2.6, samples: 300, glow: 7 });
    D.line(ctx, gx + gw * (0.5), gy, gx + gw * 0.5, gy + gh, { color: 'rgba(255,255,255,0.12)', lw: 1, dash: [4, 4] });
    for (let i = 0; i <= 4; i++) D.text(ctx, `${(FS / 2) * i / 4 / 1000}k`, gx + (gw * i) / 4, gy + gh + 17, { size: 10, family: 'mono', color: 'rgba(206,224,246,0.55)', align: 'center' });
    D.text(ctx, '+50 dB', gx - 8, gy + 10, { size: 10, family: 'mono', color: 'rgba(206,224,246,0.45)', align: 'right' });
    D.text(ctx, '−70 dB', gx - 8, gy + gh, { size: 10, family: 'mono', color: 'rgba(206,224,246,0.45)', align: 'right' });
    // tepe işaretçisi
    const pkx = gx + gw * (peakFreq / (FS / 2)), pky = gy + gh - clamp((peakDb + 70) / 120, 0, 1) * gh;
    D.circle(ctx, pkx, pky, 4.2, { fill: '#ffc266' });
    D.text(ctx, `tepe ${fmtNum(peakFreq, 0)} Hz · ${peakDb.toFixed(1)} dB`, pkx + (peakFreq > FS * 0.32 ? -8 : 8), pky - 8, { size: 10.8, family: 'mono', weight: 600, color: '#ffc266', align: peakFreq > FS * 0.32 ? 'right' : 'left' });
    // canlı tarama
    const sc = mod(t * 0.1, 1);
    D.line(ctx, gx + gw * sc, gy, gx + gw * sc, gy + gh, { color: 'rgba(255,255,255,0.24)', lw: 1.1 });
    D.text(ctx, `θ = ${fmtNum(state.th, 2)} rad → beklenen tepe ${fmtNum(state.th / TAU * FS, 0)} Hz · r → 1 keskinleştirir, r > 1 kararsız`, gx, 252, { size: 11, family: 'mono', color: 'rgba(210,226,248,0.66)' });

    // Panel C: impuls yanıtı
    D.panel(ctx, 466, 292, 392, 212, { fill: 'rgba(5,10,19,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, stable ? 'İMPULS YANITI h[n] · SÖNÜMLÜ' : 'İMPULS YANITI h[n] · IRAKSIYOR / SINIRDA', 484, 318, { size: 11.5, family: 'mono', weight: 600, color: stCol, ls: 0.5 });
    const ix = 488, iy = 332, iw = 348, ih = 124;
    D.line(ctx, ix, iy + ih / 2, ix + iw, iy + ih / 2, { color: 'rgba(255,255,255,0.2)', lw: 1.1 });
    const hmaxAbs = Math.max(...h.map((v) => Math.abs(v)), 1e-9);
    const hClip = h.map((v) => clamp(v / Math.max(1, hmaxAbs), -1, 1));
    const hPeak = Math.max(1e-9, ...hClip.map((v) => Math.abs(v)));
    for (let n = 0; n < h.length; n++) {
      const xx = ix + iw * ((n + 0.5) / h.length), yy = iy + ih / 2 - (hClip[n] / hPeak) * (ih * 0.44);
      D.line(ctx, xx, iy + ih / 2, xx, yy, { color: withAlpha(stCol, 0.8), lw: 1.4 });
      if (n % 2 === 0) D.circle(ctx, xx, yy, 2.1, { fill: '#08111f', stroke: stCol, lw: 1.2 });
    }
    D.text(ctx, stable ? `72 örnekte max |h| = ${hmaxAbs.toExponential(2)} (sönümlü)` : `max |h| = ${hmaxAbs.toExponential(2)} (büyüyor!)`, 484, 484, { size: 11, family: 'mono', weight: 600, color: stCol });

    // Panel D: kararlılık üçgeni
    D.panel(ctx, 870, 292, 390, 212, { fill: 'rgba(5,10,19,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'KARARLILIK ÜÇGENİ (a₁, a₂)', 888, 318, { size: 11.5, family: 'mono', weight: 600, color: '#ffc266', ls: 0.6 });
    const tx0 = 922, ty0 = 334, tw = 288, th = 130;
    const tx = (v) => tx0 + tw * ((v + 2.2) / 4.4), ty = (v) => ty0 + th * (1 - (v + 1.15) / 2.3);
    ctx.save(); ctx.beginPath(); ctx.moveTo(tx(-2), ty(-1)); ctx.lineTo(tx(2), ty(-1)); ctx.lineTo(tx(0), ty(1)); ctx.closePath(); ctx.fillStyle = 'rgba(110,231,168,0.14)'; ctx.fill(); ctx.strokeStyle = 'rgba(110,231,168,0.75)'; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
    D.line(ctx, tx(0), ty0, tx(0), ty0 + th, { color: 'rgba(255,255,255,0.14)', lw: 1, dash: [3, 4] });
    D.line(ctx, tx0, ty(0), tx0 + tw, ty(0), { color: 'rgba(255,255,255,0.14)', lw: 1, dash: [3, 4] });
    D.text(ctx, 'a₁', tx0 + tw, ty0 + th + 18, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.55)', align: 'right' });
    D.text(ctx, 'a₂', tx0 - 8, ty0 + 12, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.55)', align: 'right' });
    D.circle(ctx, tx(a1), ty(a2), 5.2, { fill: stable ? '#6ee7a8' : '#ff7a6b', stroke: '#fff', lw: 1.4 });
    D.text(ctx, `${Math.abs(a2) < 1 ? '✓' : '✕'} |a₂|<1  ${Math.abs(a1) < 1 + a2 ? '✓' : '✕'} |a₁|<1+a₂`, 888, 486, { size: 11.2, family: 'mono', weight: 600, color: stCol });

    ro('ro-stab', !stable ? '✕ KARARSIZ (|p|>1)' : marginal ? '⚠ MARJİNAL (|p|≈1)' : '✓ KARARLI (|p|<1)');
    ro('ro-fpeak', `${fmtNum(peakFreq, 0)} Hz (θ=${fmtNum(state.th, 2)})`);
    ro('ro-a1', fmtNum(a1, 4));
    ro('ro-a2', fmtNum(a2, 4));
    ro('ro-gain', `${peakDb.toFixed(1)} dB`);
    ro('ro-r', `r=${fmtNum(state.r, 2)} · zr=${fmtNum(state.zr, 2)}`);
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
export { render };
