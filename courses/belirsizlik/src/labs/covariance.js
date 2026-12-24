// Lab 02 — 2B Kovaryans Elipsi & CEP Laboratuvarı (ch03)
import * as D from '../engine/draw.js';
import {
  LW, LH, labHeader, setupCanvas, labBg, ctlSlider, readoutHtml, labTip,
  bindRange, setRO, fmtNum, fmtSigned,
} from './common.js';
import { covEigen, drawEllipse, gaussPair } from '../chapters/helpers.js';

const { withAlpha, clamp } = D;

export function render(root, meta) {
  const state = { sx: 45, sy: 28, rho: 0.55, rotDeg: 0 };
  // 500 sabit standart 2B normal örnek (Cholesky ile anlık dönüşür)
  const Z = Array.from({ length: 500 }, (_, i) => gaussPair(i * 11.7 + 3.1));

  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('c-sx', 'X Ekseni Standart Sapması (σ_x)', 10, 70, 1, state.sx, (v) => `${fmtNum(v, 0)} m`)}
      ${ctlSlider('c-sy', 'Y Ekseni Standart Sapması (σ_y)', 10, 70, 1, state.sy, (v) => `${fmtNum(v, 0)} m`)}
      ${ctlSlider('c-rho', 'Korelasyon Katsayısı (ρ)', -0.95, 0.95, 0.05, state.rho, (v) => `${fmtSigned(v, 2)}`)}
      ${ctlSlider('c-rot', 'Ek Eksen Döndürme Açısı', -90, 90, 5, state.rotDeg, (v) => `${fmtSigned(v, 0)}°`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-axes', l: 'Özdeğer Yarı Eksenleri (1σ)', big: true },
        { id: 'ro-cep', l: 'CEP (%50) · DRMS · R95' },
        { id: 'ro-p1', l: '1σ Elipsi (2B vs 1B Farkı)' },
        { id: 'ro-p3', l: '3σ Elipsi (Ölçülen / Teorik)', big: true },
      ])}
    </div>
    ${labTip(meta)}
  `;

  const { ctx, prepare } = setupCanvas(root);

  function draw() {
    prepare();
    labBg(ctx, '#818cf8', '#38bdf8');

    const eig0 = covEigen(state.sx, state.sy, state.rho);
    const extraRad = (state.rotDeg * Math.PI) / 180;
    const angle = eig0.angle + extraRad;
    const a1 = eig0.a1, a2 = eig0.a2;

    // Sol alan: 2B kovaryans elipsleri + 500 canlı Gauss noktası
    const cx = 420, cy = 266, scale = 1.65; // 1 m = 1.65 px
    D.line(ctx, 56, cy, 784, cy, { color: 'rgba(255,255,255,0.16)', lw: 1.3 });
    D.line(ctx, cx, 32, cx, 496, { color: 'rgba(255,255,255,0.16)', lw: 1.3 });
    D.text(ctx, '+X (m)', 774, cy - 8, { size: 11.5, family: 'mono', color: 'rgba(210,226,246,0.55)', align: 'right' });
    D.text(ctx, '+Y (m)', cx + 10, 44, { size: 11.5, family: 'mono', color: 'rgba(210,226,246,0.55)' });

    // 3σ, 2σ, 1σ elipsleri
    drawEllipse(ctx, cx, cy, a1 * 3 * scale, a2 * 3 * scale, angle, { stroke: '#f59e0b', fill: withAlpha('#f59e0b', 0.06), lw: 2.2 });
    drawEllipse(ctx, cx, cy, a1 * 2 * scale, a2 * 2 * scale, angle, { stroke: '#38bdf8', fill: withAlpha('#38bdf8', 0.08), lw: 2.2 });
    drawEllipse(ctx, cx, cy, a1 * scale, a2 * scale, angle, { stroke: '#34d399', fill: withAlpha('#34d399', 0.12), lw: 2.5 });

    // CEP (%50) dairesi (anizotropik yaklaşım: 0.5887*(a1+a2), dar elipste 0.6745*a1 alt sınırı)
    const ratio = a2 / Math.max(1e-6, a1);
    const cep = ratio >= 0.3 ? 0.5887 * (a1 + a2) : Math.max(0.6745 * a1, 0.5887 * (a1 + a2));
    const drms = Math.hypot(a1, a2);
    const r95 = 2.4477 * Math.sqrt(0.5 * (a1 * a1 + a2 * a2));
    D.circle(ctx, cx, cy, cep * scale, { stroke: '#f472b6', lw: 2, dash: [5, 4] });

    // 500 canlı nokta (doğal özvektör eksenlerinden üret → kesin Mahalanobis mesafesi!)
    let in1 = 0, in2 = 0, in3 = 0, inCep = 0;
    const cA = Math.cos(angle), sA = Math.sin(angle);
    for (const [z1, z2] of Z) {
      const m2 = z1 * z1 + z2 * z2;
      if (m2 <= 1) in1++;
      if (m2 <= 4) in2++;
      if (m2 <= 9) in3++;
      const lx = z1 * a1, ly = z2 * a2;
      const wx = lx * cA - ly * sA;
      const wy = lx * sA + ly * cA;
      if (Math.hypot(wx, wy) <= cep) inCep++;
      const sx2 = cx + wx * scale, sy2 = cy - wy * scale;
      if (sx2 > 50 && sx2 < 790 && sy2 > 22 && sy2 < 500) {
        const col = m2 <= 1 ? '#34d399' : m2 <= 4 ? '#38bdf8' : m2 <= 9 ? '#f59e0b' : '#fb7185';
        D.circle(ctx, sx2, sy2, 2.2, { fill: col, alpha: 0.78 });
      }
    }

    // Özvektör okları
    D.arrow(ctx, cx, cy, cx + cA * a1 * 2.2 * scale, cy - sA * a1 * 2.2 * scale, { color: '#ffffff', lw: 2.4, head: 9 });
    D.arrow(ctx, cx, cy, cx - sA * a2 * 2.2 * scale, cy - cA * a2 * 2.2 * scale, { color: '#34d399', lw: 2.0, head: 8 });
    D.glowDot(ctx, cx, cy, 4, '#ffffff', 12, 1);

    // Lejant (alt sol — eksen etiketleriyle çakışmaz)
    D.tag(ctx, 56, 484, '— 1σ (%39,4)', { color: '#34d399', bg: withAlpha('#34d399', 0.14), size: 10.5 });
    D.tag(ctx, 174, 484, '— 2σ (%86,5)', { color: '#38bdf8', bg: withAlpha('#38bdf8', 0.14), size: 10.5 });
    D.tag(ctx, 292, 484, '— 3σ (%98,9)', { color: '#f59e0b', bg: withAlpha('#f59e0b', 0.14), size: 10.5 });
    D.tag(ctx, 514, 484, '-- CEP (%50)', { color: '#f472b6', bg: withAlpha('#f472b6', 0.14), size: 10.5 });

    // Sağ panel: Kovaryans matrisi & 1B vs 2B olasılık kıyaslaması
    D.panel(ctx, 816, 26, 438, 468, { fill: 'rgba(6,11,22,0.86)', stroke: 'rgba(129,140,248,0.34)', r: 16 });
    D.text(ctx, 'ÖZDEĞER ANALİZİ VE 1B vs. 2B FARKI', 840, 56, { size: 12, family: 'mono', weight: 700, color: '#818cf8' });
    const deg = (angle * 180) / Math.PI;
    const stats = [
      ['Büyük / Küçük 1σ Ekseni', `${fmtNum(a1, 1)} m  /  ${fmtNum(a2, 1)} m`, '#ffffff'],
      ['3σ Elips Eksenleri', `${fmtNum(3 * a1, 1)} m  /  ${fmtNum(3 * a2, 1)} m`, '#f59e0b'],
      ['Elips Eğim Açısı (φ)', `${fmtSigned(deg, 1)}°`, '#38bdf8'],
      ['CEP50 · DRMS · R95', `${fmtNum(cep, 1)} · ${fmtNum(drms, 1)} · ${fmtNum(r95, 1)} m`, '#f472b6'],
    ];
    stats.forEach(([l, v, c], i) => {
      const y = 80 + i * 56;
      D.text(ctx, l, 840, y + 12, { size: 11, family: 'mono', color: 'rgba(205,222,244,0.62)' });
      D.text(ctx, v, 840, y + 36, { size: 18, family: 'mono', weight: 700, color: c });
    });

    D.line(ctx, 840, 314, 1230, 314, { color: 'rgba(255,255,255,0.1)', lw: 1 });
    D.text(ctx, '500 CANLI NOKTA — 2B (χ²₂) vs 1B', 840, 338, { size: 11, family: 'mono', weight: 700, color: '#34d399' });
    const comps = [
      ['1σ', (in1 / 500) * 100, 39.35, 68.27, '#34d399'],
      ['2σ', (in2 / 500) * 100, 86.47, 95.45, '#38bdf8'],
      ['3σ', (in3 / 500) * 100, 98.89, 99.73, '#f59e0b'],
    ];
    comps.forEach(([k, emp, th2, th1, col], i) => {
      const y = 364 + i * 42;
      D.text(ctx, `${k}: 2B=%${fmtNum(emp, 1)} (teorik %${fmtNum(th2, 1)}) · 1B=%${fmtNum(th1, 1)}`, 840, y, { size: 11.2, family: 'mono', color: '#eef4fc' });
      D.roundRect(ctx, 840, y + 8, 390, 9, 4.5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
      D.roundRect(ctx, 840, y + 8, 390 * clamp(emp / 100, 0, 1), 9, 4.5); ctx.fillStyle = col; ctx.fill();
    });

    setRO(root, 'ro-axes', `${fmtNum(a1, 1)} m × ${fmtNum(a2, 1)} m`);
    setRO(root, 'ro-cep', `${fmtNum(cep, 1)} · ${fmtNum(drms, 1)} · ${fmtNum(r95, 1)} m`);
    setRO(root, 'ro-p1', `2B %${fmtNum((in1 / 500) * 100, 1)} (1B: %68,3)`);
    setRO(root, 'ro-p3', `%${fmtNum((in3 / 500) * 100, 1)} / %98,89`);
  }

  bindRange(root, 'c-sx', state, 'sx', (v) => `${fmtNum(v, 0)} m`, draw);
  bindRange(root, 'c-sy', state, 'sy', (v) => `${fmtNum(v, 0)} m`, draw);
  bindRange(root, 'c-rho', state, 'rho', (v) => `${fmtSigned(v, 2)}`, draw);
  bindRange(root, 'c-rot', state, 'rotDeg', (v) => `${fmtSigned(v, 0)}°`, draw);

  draw();
  return { destroy() {} };
}
