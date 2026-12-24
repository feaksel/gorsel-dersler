// Lab 04 — Radar Çapraz Menzil, AESA Tarama & Veri Yaşı Bütçesi (ch05–ch07)
import * as D from '../engine/draw.js';
import {
  LW, LH, labHeader, setupCanvas, labBg, ctlSlider, readoutHtml, labTip,
  bindRange, setRO, fmtNum,
} from './common.js';
import { drawEllipse } from '../chapters/helpers.js';

const { withAlpha, clamp } = D;

export function render(root, meta) {
  const state = { rangeKm: 50, angMrad: 1.5, scanDeg: 30, tau: 0.8, sigV: 6, manG: 1.0 };

  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('x-r', 'Hedef Menzili (R)', 5, 120, 1, state.rangeKm, (v) => `${fmtNum(v, 0)} km`)}
      ${ctlSlider('x-ang', 'Boresight Açısal 1σ (mrad)', 0.5, 5.0, 0.1, state.angMrad, (v) => `${fmtNum(v, 1)} mrad (${fmtNum(v * 57.3, 0)} mdeg)`)}
      ${ctlSlider('x-scan', 'AESA Tarama Açısı (FOR)', 0, 65, 1, state.scanDeg, (v) => `${fmtNum(v, 0)}°`)}
      ${ctlSlider('x-tau', 'Veri Yaşı / Gecikme (τ)', 0, 3.5, 0.1, state.tau, (v) => `${fmtNum(v, 1)} s`)}
      ${ctlSlider('x-v', 'Hedef Hız Hatası (σ_v)', 0, 20, 0.5, state.sigV, (v) => `${fmtNum(v, 1)} m/s`)}
      ${ctlSlider('x-g', 'Bilinmeyen Hedef Manevrası', 0, 4.0, 0.2, state.manG, (v) => `${fmtNum(v, 1)} g`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-eff', l: 'AESA Etkin Açısal 1σ' },
        { id: 'ro-cross', l: 'Çapraz Menzil 1σ (R·σ_θ)' },
        { id: 'ro-tot1', l: 'Toplam 1σ Konum Hatası', big: true },
        { id: 'ro-tot3', l: 'Toplam 3σ Tasarım Zarfı', big: true },
      ])}
    </div>
    ${labTip(meta)}
  `;

  const { ctx, prepare } = setupCanvas(root);

  function draw() {
    prepare();
    labBg(ctx, '#f59e0b', '#38bdf8');

    const { rangeKm, angMrad, scanDeg, tau, sigV, manG } = state;
    const cosT = Math.cos((scanDeg * Math.PI) / 180);
    // AESA tarama kaybı: 1/cos(θ) hüzme + kazanç kaybı (alpha=1.2, termal/taban 80/20 bölüşümü)
    const sigThermal0 = angMrad * 0.85;
    const sigFloor = angMrad * 0.5268; // sqrt(0.85^2 + 0.5268^2) = 1.0
    const sigEffMrad = Math.hypot(sigThermal0 / Math.pow(Math.max(0.25, cosT), 1.8), sigFloor);

    const sigRange = 12; // Sabit menzil 1σ (m)
    const sigCross = rangeKm * sigEffMrad; // 1 mrad = 1 m/km!
    const sigVel = sigV * tau;
    const sigMan = 0.5 * (manG * 9.81) * tau * tau;

    const varCrossTot = sigCross * sigCross + sigVel * sigVel + sigMan * sigMan;
    const tot1 = Math.sqrt(varCrossTot);
    const tot3 = 3 * tot1;

    // Sol: Radar → Tarama açısı → Canlı çapraz menzil elipsi
    D.panel(ctx, 28, 24, 652, 472, { fill: 'rgba(6,11,22,0.85)', stroke: 'rgba(245,158,11,0.3)', r: 16 });
    D.text(ctx, `RADAR BAKIŞ GEOMETRİSİ · R = ${rangeKm} km · FOR = ${scanDeg}° (cos θ = ${cosT.toFixed(2)})`, 50, 54, { size: 11.8, family: 'mono', weight: 700, color: '#f59e0b' });

    const ox = 112, oy = 376;
    // AESA anten düzlemi
    D.roundRect(ctx, ox - 8, oy - 52, 14, 104, 4); ctx.fillStyle = '#38bdf8'; ctx.fill();
    D.line(ctx, ox + 6, oy, ox + 422, oy, { color: 'rgba(255,255,255,0.16)', lw: 1.2, dash: [4, 5] });
    D.text(ctx, '0° Boresight', ox + 430, oy + 4, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.52)' });

    const distPx = 115 + (rangeKm / 120) * 320;
    const rad = (scanDeg * Math.PI) / 180;
    const tx = ox + distPx * Math.cos(rad);
    const ty = oy - distPx * Math.sin(rad);
    D.line(ctx, ox + 6, oy, tx, ty, { color: withAlpha('#38bdf8', 0.65), lw: 2, dash: [5, 4] });

    // Elips ölçeklemesi (LOS=sigRange, Çapraz=tot1)
    const pxCross = clamp(tot1 * 0.42, 16, 138);
    const pxRad = clamp(sigRange * 0.9, 10, 26);
    drawEllipse(ctx, tx, ty, pxRad * 1.4, pxCross, rad, { stroke: '#f59e0b', fill: withAlpha('#f59e0b', 0.16), lw: 2.6, glow: 12 });
    drawEllipse(ctx, tx, ty, pxRad * 0.7, pxCross * 0.34, rad, { stroke: '#34d399', fill: withAlpha('#34d399', 0.14), lw: 1.8 });
    D.glowDot(ctx, tx, ty, 5, '#ffffff', 14, 1);

    D.tag(ctx, 50, 464, `Çapraz 1σ = ${fmtNum(tot1, 1)} m · 3σ = ${fmtNum(tot3, 0)} m  (Menzil 1σ = 12 m)`, {
      color: '#07101a', bg: tot1 > 180 ? '#fb7185' : '#38bdf8', size: 11.8, weight: 700,
    });

    // Sağ: Varyans katkı payları + bileşen çubukları
    D.panel(ctx, 704, 24, 548, 472, { fill: 'rgba(6,11,22,0.85)', stroke: 'rgba(56,189,248,0.3)', r: 16 });
    D.text(ctx, 'TOPLAM VARYANSA BİLEŞEN KATKI PAYLARI (σ_i² / σ_top²)', 728, 54, { size: 11.8, family: 'mono', weight: 700, color: '#38bdf8' });

    const comps = [
      { l: 'Radar Çapraz Menzil (R·σ_θ,AESA)', m: sigCross, col: '#f59e0b' },
      { l: 'Veri Yaşı × Hız Hatası (σ_v·τ)', m: sigVel, col: '#38bdf8' },
      { l: 'Hedef Manevrası (½·a·τ²)', m: sigMan, col: '#fb7185' },
      { l: 'Radyal Menzil Referansı (LOS)', m: sigRange, col: '#34d399', excl: true },
    ];
    comps.forEach((cp, i) => {
      const y = 96 + i * 86;
      const share = cp.excl ? 0 : (cp.m * cp.m) / Math.max(1e-6, varCrossTot) * 100;
      D.text(ctx, cp.l, 728, y, { size: 12.2, family: 'mono', color: '#e2ecfb' });
      D.text(ctx, cp.excl ? `${fmtNum(cp.m, 1)} m (ayrı eksen)` : `${fmtNum(cp.m, 1)} m  (%${fmtNum(share, 1)})`, 1228, y, { size: 12.2, family: 'mono', weight: 700, color: cp.col, align: 'right' });
      D.roundRect(ctx, 728, y + 12, 500, 18, 7); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
      const frac = cp.excl ? clamp(cp.m / Math.max(100, tot1), 0, 1) : clamp(share / 100, 0, 1);
      D.roundRect(ctx, 728, y + 12, Math.max(6, 500 * frac), 18, 7); ctx.fillStyle = cp.col; ctx.fill();
    });

    // Alt özet kutusu
    D.panel(ctx, 728, 424, 500, 52, { fill: 'rgba(56,189,248,0.1)', stroke: 'rgba(56,189,248,0.35)', r: 10 });
    const dom = sigCross >= sigVel && sigCross >= sigMan ? 'Açısal Çapraz Menzil' : sigMan >= sigVel ? 'Manevra (½aτ²)' : 'Hız×Gecikme (σ_v·τ)';
    D.text(ctx, `BASKIN TERİM: ${dom}`, 978, 456, { size: 13.5, family: 'mono', weight: 700, color: '#38bdf8', align: 'center' });

    setRO(root, 'ro-eff', `${fmtNum(sigEffMrad, 2)} mrad (${fmtNum(sigEffMrad * 57.3, 0)} mdeg)`);
    setRO(root, 'ro-cross', `${fmtNum(sigCross, 1)} m`);
    setRO(root, 'ro-tot1', `${fmtNum(tot1, 1)} m`);
    setRO(root, 'ro-tot3', `${fmtNum(tot3, 0)} m`);
  }

  bindRange(root, 'x-r', state, 'rangeKm', (v) => `${fmtNum(v, 0)} km`, draw);
  bindRange(root, 'x-ang', state, 'angMrad', (v) => `${fmtNum(v, 1)} mrad (${fmtNum(v * 57.3, 0)} mdeg)`, draw);
  bindRange(root, 'x-scan', state, 'scanDeg', (v) => `${fmtNum(v, 0)}°`, draw);
  bindRange(root, 'x-tau', state, 'tau', (v) => `${fmtNum(v, 1)} s`, draw);
  bindRange(root, 'x-v', state, 'sigV', (v) => `${fmtNum(v, 1)} m/s`, draw);
  bindRange(root, 'x-g', state, 'manG', (v) => `${fmtNum(v, 1)} g`, draw);

  draw();
  return { destroy() {} };
}
