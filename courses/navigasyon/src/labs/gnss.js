// Lab 06 — GNSS DOP & Trilaterasyon: uydu geometrisi, gölgeleme, yinelemeli en küçük kareler çözümü, HDOP/VDOP/PDOP
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, ctlToggle, readoutHtml, labTip, bindRange, bindSeg, bindToggle, setRO, fmtNum, makeGauss, strokeEllipse } from './common.js';
import { satPosFromAzEl, trueRanges, trilaterate, horizontalEllipse, wavelength, GNSS } from './gnss-core.js';

const GEOMS = {
  good: [
    ['G01', 10, 68], ['G05', 55, 52], ['G09', 105, 60], ['G12', 150, 42], ['G17', 195, 58],
    ['G21', 235, 48], ['G24', 282, 55], ['G29', 325, 64], ['E08', 80, 35], ['E30', 260, 30],
  ],
  medium: [
    ['G01', 15, 55], ['G07', 95, 45], ['G11', 175, 38], ['G16', 265, 52], ['G22', 335, 30], ['G26', 60, 32], ['E14', 140, 22],
  ],
  bad: [
    ['G02', 45, 60], ['G06', 55, 55], ['G10', 65, 68], ['G14', 75, 50], ['G18', 85, 62], ['G23', 95, 57], ['G27', 60, 48],
  ],
};
const TRUE_POS = [6, -4, 2]; // Doğu, Kuzey, Yukarı (m)
const TRUE_BIAS = 120;       // saat sapması (m)
const NOISE_BASE = (() => { const g = makeGauss(60606); const a = []; for (let i = 0; i < 12; i++) a.push(g(0, 1)); return a; })();
const SAT_PHASE = (() => { const g = makeGauss(1234); return Array.from({ length: 12 }, () => g(0, 1) * 2.5); })();

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="GNSS DOP ve trilaterasyon laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-geom', 'Uydu geometrisi', [
        { v: 'good', l: 'İyi geometri' }, { v: 'medium', l: 'Orta' }, { v: 'bad', l: 'Kümelenmiş' },
      ], 'good', { wide: true })}
      ${ctlSlider('r-mask', 'Yükseklik maskesi', 5, 70, 1, 10, (v) => `${v}°`)}
      ${ctlSlider('r-sigma', 'Ölçüm gürültüsü σ', 0.5, 10, 0.5, 3, (v) => `${fmtNum(v, 1)} m`)}
      ${ctlToggle('t-urban', 'Kentsel engelleme', false, 'Güney ufku kapalı (az 165°–255°)')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-pos', l: 'Çözüm E · N · U', big: true }, { id: 'ro-err', l: 'Konum hatası', big: true },
        { id: 'ro-clock', l: 'Saat sapması' }, { id: 'ro-nvis', l: 'Görünür uydu' },
        { id: 'ro-hdop', l: 'HDOP' }, { id: 'ro-vdop', l: 'VDOP' }, { id: 'ro-pdop', l: 'PDOP' }, { id: 'ro-gdop', l: 'GDOP' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { geometry: 'good', mask: 10, sigma: 3, urban: false };
  bindSeg(root, 'seg-geom', state, 'geometry');
  bindRange(root, 'r-mask', state, 'mask', (v) => `${v}°`);
  bindRange(root, 'r-sigma', state, 'sigma', (v) => `${fmtNum(v, 1)} m`);
  bindToggle(root, 't-urban', state, 'urban');

  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };
  const trail = [];
  let lastTrail = -10;

  function currentSats(t) {
    const defs = GEOMS[state.geometry] || GEOMS.good;
    return defs.map(([id, az0, el0], i) => {
      const az = ((az0 + 3.5 * Math.sin(0.11 * t + SAT_PHASE[i]) + 360) % 360);
      const el = Math.max(3, Math.min(88, el0 + 1.8 * Math.cos(0.09 * t + SAT_PHASE[i] * 0.7)));
      const masked = el < state.mask;
      const blocked = state.urban && az > 165 && az < 255;
      const visible = !masked && !blocked;
      const pos = satPosFromAzEl(az, el);
      const noise = NOISE_BASE[i % 12] * state.sigma;
      return { id, az, el, pos, visible, masked, blocked, noise };
    });
  }

  function draw(t) {
    prepare();
    labBg(ctx, '#5ad7e8', '#c084fc');
    const accent = '#c084fc', accent2 = '#5ad7e8', gold = '#fbbf24', green = '#34d399', red = '#fb7185', dim = 'rgba(206,222,244,.52)';
    const sats = currentSats(t);
    const vis = sats.filter((s) => s.visible);
    let sol = null, err = null, ell = null;
    if (vis.length >= 4) {
      const ranges = trueRanges(vis.map((s) => s.pos), TRUE_POS, TRUE_BIAS).map((r, i) => r + vis[i].noise);
      try {
        sol = trilaterate(vis.map((s) => s.pos), ranges, { sigma: state.sigma });
        err = Math.hypot(sol.pos[0] - TRUE_POS[0], sol.pos[1] - TRUE_POS[1], sol.pos[2] - TRUE_POS[2]);
        ell = horizontalEllipse(sol, state.sigma);
        if (t - lastTrail > 0.25) { trail.push([sol.pos[0], sol.pos[1]]); if (trail.length > 26) trail.shift(); lastTrail = t; }
      } catch { sol = null; }
    } else {
      trail.length = 0;
    }

    ro('ro-pos', sol ? `${fmtNum(sol.pos[0], 1)} · ${fmtNum(sol.pos[1], 1)} · ${fmtNum(sol.pos[2], 1)} m` : '—');
    ro('ro-err', sol ? `${fmtNum(err, 2)} m` : '—');
    ro('ro-clock', sol ? `${fmtNum(sol.bias, 1)} m` : '—');
    ro('ro-nvis', `${vis.length} / ${sats.length}`);
    ro('ro-hdop', sol ? fmtNum(sol.hdop, 2) : '—');
    ro('ro-vdop', sol ? fmtNum(sol.vdop, 2) : '—');
    ro('ro-pdop', sol ? fmtNum(sol.pdop, 2) : '—');
    ro('ro-gdop', sol ? fmtNum(sol.gdop, 2) : '—');

    // ============ SOL: GÖKYÜZÜ HARİTASI ============
    const L = { x: 18, y: 14, w: 540, h: 492 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'GÖKYÜZÜ HARİTASI — AZİMUT · YÜKSEKLİK', L.x + 22, L.y + 28, { size: 11, family: 'mono', weight: 600, color: accent2, ls: 1.05 });
    const cx = L.x + L.w / 2, cy = L.y + 252, R = 168;
    const skyR = (el) => R * (1 - D.clamp(el, 0, 90) / 90);
    // engelleme dilimi (az 165..255 → ekran açısı: rad = az° − 90°)
    if (state.urban) {
      ctx.save();
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, (165 - 90) * Math.PI / 180, (255 - 90) * Math.PI / 180); ctx.closePath();
      ctx.fillStyle = 'rgba(251,113,133,.08)'; ctx.fill();
      ctx.strokeStyle = 'rgba(251,113,133,.28)'; ctx.setLineDash([4, 4]); ctx.stroke();
      ctx.restore();
      D.text(ctx, 'bina', cx + Math.sin((210 - 90) * Math.PI / 180) * R * 0.72, cy - Math.cos((210 - 90) * Math.PI / 180) * R * 0.72, { size: 9.6, family: 'mono', color: 'rgba(251,113,133,.78)', align: 'center' });
    }
    // eş merkezli yükseklik halkaları
    ctx.save();
    [0, 30, 60].forEach((el) => {
      ctx.strokeStyle = D.withAlpha(accent2, el === 0 ? 0.42 : 0.2); ctx.lineWidth = el === 0 ? 1.6 : 1.1;
      ctx.beginPath(); ctx.arc(cx, cy, skyR(el), 0, Math.PI * 2); ctx.stroke();
      if (el > 0) D.text(ctx, `${el}°`, cx + 6, cy - skyR(el) - 4, { size: 8.8, family: 'mono', color: 'rgba(206,222,244,.46)' });
    });
    ctx.strokeStyle = 'rgba(255,255,255,.1)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy); ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R); ctx.stroke();
    // radar taraması
    const sweep = (t * 0.5) % (Math.PI * 2);
    for (let k = 0; k < 16; k++) {
      const a = sweep - k * 0.035;
      ctx.strokeStyle = D.withAlpha(accent2, 0.2 * (1 - k / 16)); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(a) * R, cy - Math.cos(a) * R); ctx.stroke();
    }
    ctx.restore();
    ['K', 'D', 'G', 'B'].forEach((lb, i) => {
      const a = (i * Math.PI) / 2;
      D.text(ctx, lb, cx + Math.sin(a) * (R + 16), cy - Math.cos(a) * (R + 16), { size: 11.4, family: 'mono', weight: 600, color: i === 0 ? accent : 'rgba(222,234,248,.66)', align: 'center', baseline: 'middle' });
    });
    // uydular
    sats.forEach((s) => {
      const r = skyR(s.el);
      const sx = cx + Math.sin(s.az * Math.PI / 180) * r;
      const sy = cy - Math.cos(s.az * Math.PI / 180) * r;
      if (s.visible) {
        D.line(ctx, cx, cy, sx, sy, { color: D.withAlpha(accent2, 0.18), lw: 1, dash: [3, 5] });
        const pulse = 0.8 + 0.2 * Math.sin(t * 3 + s.az);
        D.glowDot(ctx, sx, sy, 4.6 * pulse, accent2, 12, 1);
        D.circle(ctx, sx, sy, 10, { stroke: D.withAlpha(accent2, 0.45), lw: 1.1 });
      } else {
        const col = s.blocked ? red : 'rgba(180,196,220,.55)';
        D.circle(ctx, sx, sy, 3.8, { fill: D.withAlpha(col.startsWith('#') ? col : '#8fa2bd', 0.5), stroke: s.blocked ? red : 'rgba(180,196,220,.5)', lw: 1.1 });
        D.line(ctx, sx - 4, sy - 4, sx + 4, sy + 4, { color: s.blocked ? red : 'rgba(180,196,220,.5)', lw: 1 });
      }
      D.text(ctx, s.id, sx + 12, sy - 8, { size: 8.8, family: 'mono', weight: 600, color: s.visible ? 'rgba(237,246,255,.9)' : 'rgba(196,212,236,.4)' });
    });
    // alıcı
    D.circle(ctx, cx, cy, 10, { fill: 'rgba(192,132,252,.24)', stroke: accent, lw: 1.8 });
    D.glowDot(ctx, cx, cy, 3.4, accent, 10, 1);
    // efsane
    const legY = L.y + 462;
    D.circle(ctx, L.x + 34, legY, 4, { fill: accent2 });
    D.text(ctx, `görünür (${vis.length})`, L.x + 44, legY + 4, { size: 9.8, family: 'mono', color: 'rgba(222,234,248,.74)' });
    D.circle(ctx, L.x + 154, legY, 3.6, { fill: 'rgba(143,162,189,.5)' });
    D.text(ctx, `maskeli (${sats.filter((s) => s.masked).length})`, L.x + 164, legY + 4, { size: 9.8, family: 'mono', color: 'rgba(222,234,248,.66)' });
    D.circle(ctx, L.x + 288, legY, 3.6, { fill: 'rgba(251,113,133,.5)', stroke: red });
    D.text(ctx, `bina ardında (${sats.filter((s) => s.blocked).length})`, L.x + 298, legY + 4, { size: 9.8, family: 'mono', color: 'rgba(222,234,248,.66)' });
    D.text(ctx, `maske: ${state.mask}° · σ: ${fmtNum(state.sigma, 1)} m · L1 λ = ${(wavelength(GNSS.fL1) * 100).toFixed(1)} cm`, L.x + 22, L.y + 44, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,.46)' });

    // ============ SAĞ PANEL: ÇÖZÜM + DOP ============
    const R2 = { x: 566, y: 14, w: 696, h: 492 };
    D.panel(ctx, R2.x, R2.y, R2.w, R2.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'TRİLATERASYON ÇÖZÜMÜ VE DOP', R2.x + 22, R2.y + 28, { size: 11, family: 'mono', weight: 600, color: accent, ls: 1.1 });
    // Sol: konum haritası
    const mx = R2.x + 18, my = R2.y + 48, mw = 344, mh = 336;
    D.panel(ctx, mx, my, mw, mh, { fill: 'rgba(255,255,255,.025)', stroke: 'rgba(255,255,255,.075)', r: 13 });
    // ölçek: elips ve hatayı sığdır
    let half = 12;
    if (sol && ell) half = Math.max(10, 2.2 * ell.a, 1.8 * ell.b, err * 1.7, 6 + 3 * state.sigma);
    else half = Math.max(14, 3 * state.sigma);
    half = Math.min(400, Math.ceil(half / 5) * 5);
    const scx = mx + mw / 2, scy = my + mh / 2 + 6;
    const sc = (mw / 2 - 26) / half;
    const pxE = (e) => scx + e * sc;
    const pyN = (n) => scy - n * sc;
    // ızgara
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.055)'; ctx.lineWidth = 1;
    const gridStep = half <= 15 ? 5 : half <= 60 ? 20 : half <= 150 ? 50 : 100;
    for (let g = -Math.floor(half / gridStep) * gridStep; g <= half; g += gridStep) {
      ctx.beginPath(); ctx.moveTo(pxE(g), pyN(-half)); ctx.lineTo(pxE(g), pyN(half)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(pxE(-half), pyN(g)); ctx.lineTo(pxE(half), pyN(g)); ctx.stroke();
    }
    ctx.restore();
    D.line(ctx, mx + 14, scy, mx + mw - 14, scy, { color: 'rgba(255,255,255,.18)', lw: 1.1 });
    D.line(ctx, scx, my + 14, scx, my + mh - 14, { color: 'rgba(255,255,255,.18)', lw: 1.1 });
    D.text(ctx, 'D', mx + mw - 18, scy - 8, { size: 9.8, family: 'mono', color: dim, align: 'right' });
    D.text(ctx, 'K', scx + 8, my + 22, { size: 9.8, family: 'mono', color: dim });
    // hata izi
    trail.forEach((p, i) => D.circle(ctx, pxE(p[0] - TRUE_POS[0]), pyN(p[1] - TRUE_POS[1]), 1.8, { fill: D.withAlpha(gold, 0.2 + 0.5 * (i / trail.length)) }));
    if (sol && ell) {
      const dxE = sol.pos[0] - TRUE_POS[0], dxN = sol.pos[1] - TRUE_POS[1];
      strokeEllipse(ctx, pxE(0), pyN(0), ell.a * 2 * sc, ell.b * 2 * sc, -ell.angle, { stroke: D.withAlpha(accent, 0.32), lw: 1.1, dash: [3, 4] });
      strokeEllipse(ctx, pxE(0), pyN(0), ell.a * sc, ell.b * sc, -ell.angle, { stroke: accent, fill: D.withAlpha(accent, 0.16), lw: 1.8 });
      D.arrow(ctx, pxE(0), pyN(0), pxE(dxE), pyN(dxN), { color: gold, lw: 1.8, head: 8 });
      D.glowDot(ctx, pxE(dxE), pyN(dxN), 4.2, accent, 12, 1);
      // gerçek nokta
      D.line(ctx, pxE(0) - 6, pyN(0), pxE(0) + 6, pyN(0), { color: '#ffffff', lw: 1.8 });
      D.line(ctx, pxE(0), pyN(0) - 6, pxE(0), pyN(0) + 6, { color: '#ffffff', lw: 1.8 });
      D.text(ctx, `gerçek (0,0)`, pxE(0) + 9, pyN(0) + 15, { size: 8.8, family: 'mono', color: 'rgba(237,246,255,.72)' });
      D.text(ctx, `çözüm (${fmtNum(dxE, 1)}, ${fmtNum(dxN, 1)})`, pxE(dxE) + 9, pyN(dxN) - 9, { size: 8.8, family: 'mono', color: accent });
      D.text(ctx, `1σ elips · 2σ kesik`, mx + 14, my + mh - 14, { size: 8.8, family: 'mono', color: 'rgba(206,222,244,.55)' });
    } else {
      D.text(ctx, 'Yetersiz uydu', scx, scy - 8, { size: 15, family: 'display', weight: 600, color: red, align: 'center' });
      D.text(ctx, `${vis.length} görünür uydu — en az 4 gerekli`, scx, scy + 14, { size: 10.4, family: 'mono', color: 'rgba(254,205,211,.85)', align: 'center' });
      D.text(ctx, 'Yükseklik maskesini düşürün veya', scx, scy + 34, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,.55)', align: 'center' });
      D.text(ctx, 'kentsel engellemeyi kapatın.', scx, scy + 50, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,.55)', align: 'center' });
    }
    D.text(ctx, `ölçek: ±${half} m`, mx + mw - 14, my + mh - 14, { size: 8.8, family: 'mono', color: 'rgba(206,222,244,.55)', align: 'right' });

    // Sağ: DOP barları
    const bx = R2.x + 386, by = R2.y + 76, bw = 170;
    D.text(ctx, 'SEYRELTME ÇARPANLARI (DOP)', bx, by - 14, { size: 9.8, family: 'mono', weight: 600, color: accent2, ls: 0.5 });
    const dopRows = sol ? [['HDOP', sol.hdop], ['VDOP', sol.vdop], ['PDOP', sol.pdop], ['GDOP', sol.gdop]] : [['HDOP', null], ['VDOP', null], ['PDOP', null], ['GDOP', null]];
    dopRows.forEach(([lb, val], i) => {
      const yy = by + 8 + i * 42;
      const col = val == null ? 'rgba(160,176,200,.5)' : val <= 2 ? green : val <= 5 ? gold : red;
      D.text(ctx, lb, bx, yy, { size: 10.8, family: 'mono', weight: 600, color: 'rgba(226,238,252,.78)' });
      D.text(ctx, val == null ? '—' : fmtNum(val, 2), bx + bw + 66, yy, { size: 13.5, family: 'mono', weight: 600, color: col, align: 'right' });
      D.roundRect(ctx, bx, yy + 8, bw + 66, 10, 5); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
      if (val != null) {
        const frac = D.clamp(Math.log10(val + 0.2) / Math.log10(25), 0.02, 1);
        D.roundRect(ctx, bx, yy + 8, (bw + 66) * frac, 10, 5); ctx.fillStyle = D.withAlpha(col, 0.85); ctx.fill();
      }
      D.line(ctx, bx + (bw + 66) * (Math.log10(2.2) / Math.log10(25)), yy + 4, bx + (bw + 66) * (Math.log10(2.2) / Math.log10(25)), yy + 22, { color: 'rgba(255,255,255,.25)', lw: 1 });
    });
    // metrik kutusu
    const kx = R2.x + 386, ky = R2.y + 258;
    D.panel(ctx, kx, ky, R2.w - 408, 126, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 12 });
    D.text(ctx, 'ÇÖZÜM ÖZETİ', kx + 14, ky + 20, { size: 9.6, family: 'mono', weight: 600, color: accent, ls: 0.7 });
    const rows2 = [
      ['Konum hatası', sol ? `${fmtNum(err, 2)} m` : '—'],
      ['Saat sapması', sol ? `${fmtNum(sol.bias, 1)} m (${fmtNum(sol.bias / GNSS.c * 1e9, 0)} ns)` : '—'],
      ['Yatay 1σ (σ·HDOP)', sol ? `${fmtNum(state.sigma * sol.hdop, 2)} m` : '—'],
      ['Düşey 1σ (σ·VDOP)', sol ? `${fmtNum(state.sigma * sol.vdop, 2)} m` : '—'],
      ['İterasyon', sol ? `${sol.iter}` : '—'],
    ];
    rows2.forEach(([lb, val], i) => {
      const yy = ky + 42 + i * 17;
      D.text(ctx, lb, kx + 14, yy, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,.58)' });
      D.text(ctx, val, kx + R2.w - 432, yy, { size: 9.6, family: 'mono', weight: 600, color: '#f4f8fd', align: 'right' });
    });
    // alt formül / açıklama
    D.panel(ctx, R2.x + 18, R2.y + 398, R2.w - 40, 76, { fill: 'rgba(255,255,255,.025)', stroke: 'rgba(255,255,255,.07)', r: 12 });
    D.text(ctx, 'ρ(i) = ‖s(i) − p‖ + c·δt + ε(i)   →   Δx = (HᵀH)⁻¹ Hᵀ Δρ   ·   Q = (HᵀH)⁻¹', R2.x + 34, R2.y + 422, { size: 10.2, family: 'mono', weight: 600, color: '#eef4fd' });
    D.text(ctx, 'HDOP = √(Q_EE+Q_NN) · VDOP = √Q_UU · PDOP = √(Q_EE+Q_NN+Q_UU) · GDOP = √iz(Q)', R2.x + 34, R2.y + 442, { size: 10, family: 'mono', color: 'rgba(206,222,244,.6)' });
    D.text(ctx, 'Uydular gökyüzüne yayıldıkça HᵀH iyi koşullanır, DOP düşer ve kovaryans elipsi küçülür.', R2.x + 34, R2.y + 461, { size: 10, family: 'body', color: 'rgba(206,222,244,.52)' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
