// Lab 03 — RSS & Korelasyon / Ortak Hata İptali (ρ) Laboratuvarı (ch04)
import * as D from '../engine/draw.js';
import {
  LW, LH, labHeader, setupCanvas, labBg, ctlSlider, ctlToggle, readoutHtml, labTip,
  bindRange, bindToggle, setRO, fmtNum, fmtSigned,
} from './common.js';

const { withAlpha, clamp } = D;

export function render(root, meta) {
  const state = { s1: 60, s2: 45, s3: 15, rho: 0.0, diffMode: false };

  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-s1', 'Kaynak 1 (σ₁ — örn. Hedef Radarı)', 5, 120, 1, state.s1, (v) => `${fmtNum(v, 0)} m`)}
      ${ctlSlider('r-s2', 'Kaynak 2 (σ₂ — örn. Platform / INS)', 5, 120, 1, state.s2, (v) => `${fmtNum(v, 0)} m`)}
      ${ctlSlider('r-s3', 'Kaynak 3 (σ₃ — Bağımsız Ek Hata)', 0, 80, 1, state.s3, (v) => `${fmtNum(v, 0)} m`)}
      ${ctlSlider('r-rho', 'Kaynak 1–2 Arası Korelasyon (ρ)', -1, 1, 0.05, state.rho, (v) => `${fmtSigned(v, 2)}`)}
      ${ctlToggle('r-diff', 'Ortak Sensör Fark Modu (X₁ − X₂)', state.diffMode, '−2ρσ₁σ₂ ile ortak hata iptalini etkinleştirir')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-lin', l: 'Düz (Kötümser) Toplam' },
        { id: 'ro-rss', l: 'Bağımsız RSS (ρ = 0)' },
        { id: 'ro-cor', l: 'Korelasyonlu Sonuç (1σ)', big: true },
        { id: 'ro-dom', l: 'Baskın Hata Varyans Payı', big: true },
      ])}
    </div>
    ${labTip(meta)}
  `;

  const { ctx, prepare } = setupCanvas(root);

  function draw() {
    prepare();
    labBg(ctx, '#34d399', '#38bdf8');

    const { s1, s2, s3, rho, diffMode } = state;
    const sign = diffMode ? -1 : 1;
    const linSum = s1 + s2 + s3;
    const varRss = s1 * s1 + s2 * s2 + s3 * s3;
    const rss = Math.sqrt(varRss);
    const varCor = Math.max(0, s1 * s1 + s2 * s2 + sign * 2 * rho * s1 * s2 + s3 * s3);
    const cor = Math.sqrt(varCor);

    const w1 = (s1 * s1) / Math.max(1e-6, varRss) * 100;
    const w2 = (s2 * s2) / Math.max(1e-6, varRss) * 100;
    const w3 = (s3 * s3) / Math.max(1e-6, varRss) * 100;
    const maxW = Math.max(w1, w2, w3);
    const domName = w1 >= w2 && w1 >= w3 ? 'σ₁' : w2 >= w3 ? 'σ₂' : 'σ₃';

    // Sol üst: 3 çubuk kıyaslaması (Düz toplam, RSS, Korelasyonlu)
    D.panel(ctx, 32, 26, 620, 264, { fill: 'rgba(6,11,22,0.84)', stroke: 'rgba(52,211,153,0.3)', r: 16 });
    D.text(ctx, diffMode ? 'FARK MODU:  σ² = σ₁² + σ₂² − 2ρσ₁σ₂ + σ₃²' : 'TOPLAM MODU:  σ² = σ₁² + σ₂² + 2ρσ₁σ₂ + σ₃²', 54, 56, { size: 12.2, family: 'mono', weight: 700, color: '#34d399' });

    const maxBar = Math.max(140, linSum * 1.08);
    const bars = [
      ['Düz Toplam (σ₁+σ₂+σ₃)', linSum, '#fb7185'],
      ['Bağımsız RSS (ρ = 0)', rss, '#38bdf8'],
      [diffMode ? `Ortak Hata İptali (ρ=${fmtSigned(rho, 2)})` : `Korelasyonlu Toplam (ρ=${fmtSigned(rho, 2)})`, cor, '#34d399'],
    ];
    bars.forEach(([lbl, val, col], i) => {
      const y = 96 + i * 62;
      D.text(ctx, lbl, 54, y, { size: 12.5, family: 'mono', color: '#e2ecfb' });
      D.text(ctx, `${fmtNum(val, 1)} m  (3σ = ${fmtNum(3 * val, 0)} m)`, 628, y, { size: 12.5, family: 'mono', weight: 700, color: col, align: 'right' });
      D.roundRect(ctx, 54, y + 10, 574, 20, 8); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
      D.roundRect(ctx, 54, y + 10, Math.max(8, 574 * clamp(val / maxBar, 0, 1)), 20, 8); ctx.fillStyle = col; ctx.fill();
    });

    // Sol alt: Varyans katkı payları (Baskın hata analizi)
    D.panel(ctx, 32, 310, 620, 184, { fill: 'rgba(6,11,22,0.84)', stroke: 'rgba(56,189,248,0.28)', r: 16 });
    D.text(ctx, 'BAĞIMSIZ VARYANS KATKI PAYLARI (σ_i² / Σσ²)', 54, 340, { size: 11.8, family: 'mono', weight: 700, color: '#38bdf8' });
    const shares = [
      [`σ₁ = ${s1} m`, w1, '#f59e0b'],
      [`σ₂ = ${s2} m`, w2, '#a78bfa'],
      [`σ₃ = ${s3} m`, w3, '#38bdf8'],
    ];
    // Yığılmış çubuk
    let sx = 54;
    const sw = 574;
    shares.forEach(([, pct, col]) => {
      const ww = sw * (pct / 100);
      if (ww > 2) {
        D.roundRect(ctx, sx, 362, Math.max(4, ww - 3), 30, 6);
        ctx.fillStyle = col; ctx.fill();
      }
      sx += ww;
    });
    shares.forEach(([lbl, pct, col], i) => {
      const rx = 54 + i * 195;
      D.circle(ctx, rx + 6, 422, 5, { fill: col });
      D.text(ctx, `${lbl} → %${fmtNum(pct, 1)}`, rx + 18, 426, { size: 12.5, family: 'mono', weight: 700, color: col });
    });
    D.text(ctx, `Baskın kaynak: ${domName} (%${fmtNum(maxW, 1)} varyans) — bütçe iyileştirmesine buradan başla!`, 54, 468, { size: 12.5, family: 'body', weight: 600, color: '#eef4fc' });

    // Sağ: Canlı Vektör (Kosinüs Teoremi) ve ρ ∈ [−1, +1] Eğrisi
    D.panel(ctx, 676, 26, 574, 468, { fill: 'rgba(6,11,22,0.84)', stroke: 'rgba(245,158,11,0.3)', r: 16 });
    D.text(ctx, 'VEKTÖR GEOMETRİSİ (AÇI = arccos(±ρ))', 700, 56, { size: 12, family: 'mono', weight: 700, color: '#f59e0b' });

    // İki vektörün ucu ucuna eklenmesi: aradaki açı cos(θ) = sign * rho
    const ox = 830, oy = 252, vsc = 1.65;
    const theta = Math.acos(clamp(sign * rho, -1, 1)); // [0, π]
    const v1x = ox + s1 * vsc, v1y = oy;
    const v2x = v1x + s2 * vsc * Math.cos(theta);
    const v2y = v1y - s2 * vsc * Math.sin(theta);
    D.arrow(ctx, ox, oy, v1x, v1y, { color: '#f59e0b', lw: 3.4, head: 10 });
    D.arrow(ctx, v1x, v1y, v2x, v2y, { color: '#a78bfa', lw: 3.4, head: 10 });
    D.arrow(ctx, ox, oy, v2x, v2y, { color: '#34d399', lw: 4, head: 12 });
    D.text(ctx, `σ₁=${s1}`, (ox + v1x) / 2, oy + 22, { size: 12, family: 'mono', weight: 700, color: '#f59e0b', align: 'center' });
    D.text(ctx, `σ₂=${s2}`, (v1x + v2x) / 2 + 18, (v1y + v2y) / 2 + 4, { size: 12, family: 'mono', weight: 700, color: '#a78bfa' });
    D.text(ctx, `Bileşke = ${fmtNum(Math.sqrt(Math.max(0, s1 * s1 + s2 * s2 + sign * 2 * rho * s1 * s2)), 1)} m`, (ox + v2x) / 2 - 26, (oy + v2y) / 2 - 16, { size: 12.5, family: 'mono', weight: 700, color: '#34d399', align: 'right' });

    // Sağ alt mini grafik: ρ ∈ [−1, +1] boyunca sonuç eğrisi
    D.text(ctx, 'ρ ∈ [−1, +1] BOYUNCA TOPLAM 1σ (m)', 720, 306, { size: 11, family: 'mono', weight: 700, color: '#34d399' });
    const gx = 720, gy = 324, gw = 496, gh = 128;
    D.axes(ctx, gx, gy, gw, gh, {
      xLabel: '', yLabel: '', gridX: 4, gridY: 2,
      xTicks: [{ p: 0, l: 'ρ = −1' }, { p: 0.5, l: 'ρ = 0' }, { p: 1, l: 'ρ = +1' }],
    });
    const xs = [], ys = [];
    const yMax = Math.max(80, linSum * 1.1);
    for (let i = 0; i <= 50; i++) {
      const r = -1 + (2 * i) / 50;
      xs.push(r);
      ys.push(Math.sqrt(Math.max(0, s1 * s1 + s2 * s2 + sign * 2 * r * s1 * s2 + s3 * s3)));
    }
    const lc = D.lineChart(ctx, gx, gy, gw, gh, xs, ys, { xMin: -1, xMax: 1, yMin: 0, yMax, color: '#34d399', lw: 2.8, glow: 10 });
    D.glowDot(ctx, lc.px(rho), lc.py(cor), 6.5, '#f59e0b', 16, 1);

    setRO(root, 'ro-lin', `${fmtNum(linSum, 1)} m`);
    setRO(root, 'ro-rss', `${fmtNum(rss, 1)} m`);
    setRO(root, 'ro-cor', `${fmtNum(cor, 1)} m (3σ: ${fmtNum(3 * cor, 0)} m)`);
    setRO(root, 'ro-dom', `${domName} · %${fmtNum(maxW, 1)}`);
  }

  bindRange(root, 'r-s1', state, 's1', (v) => `${fmtNum(v, 0)} m`, draw);
  bindRange(root, 'r-s2', state, 's2', (v) => `${fmtNum(v, 0)} m`, draw);
  bindRange(root, 'r-s3', state, 's3', (v) => `${fmtNum(v, 0)} m`, draw);
  bindRange(root, 'r-rho', state, 'rho', (v) => `${fmtSigned(v, 2)}`, draw);
  bindToggle(root, 'r-diff', state, 'diffMode', draw);

  draw();
  return { destroy() {} };
}
