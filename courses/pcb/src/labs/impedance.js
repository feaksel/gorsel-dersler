// Lab 02 — 50 Ω Mikroşerit & Diferansiyel: h, t, εr, w, s → Z₀, εeff, Zdiff, gecikme
import * as D from '../engine/draw.js';
import * as EM from '../engine/em.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum, LW, LH } from './common.js';

const DEFAULTS = { mode: 'se', h: 0.20, t: 0.035, er: 4.3, w: 0.335, s: 0.15, target: 90 };

export function computeImpedance({ mode, h, t, er, w, s }) {
  const z0 = EM.microstripZ0({ w, h, t, er });
  const eeff = EM.microstripEeff({ w, h, er });
  const tpd = EM.propDelayPsPerMm(eeff);
  const zdiff = EM.diffMicrostripZdiff({ Z0: z0, s, h });
  return { z0, eeff, tpd, zdiff, v: EM.C0 / Math.sqrt(eeff) };
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Mikroşerit ve diferansiyel empedans laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-mode', 'Hat türü', [{ v: 'se', l: 'Mikroşerit (tek uçlu)' }, { v: 'diff', l: 'Diferansiyel çift' }], 'se')}
      ${ctlSlider('r-w', 'İz genişliği w', 0.10, 0.80, 0.005, 0.335, (v) => `${fmtNum(v, 3)} mm`)}
      ${ctlSlider('r-h', 'Dielektrik kalınlığı h', 0.05, 0.50, 0.01, 0.20, (v) => `${fmtNum(v, 2)} mm`)}
      ${ctlSlider('r-s', 'Çift arası boşluk s', 0.08, 0.50, 0.01, 0.15, (v) => `${fmtNum(v, 2)} mm`)}
      ${ctlSlider('r-er', 'Dielektrik sabiti Dk (εr)', 3.0, 6.0, 0.05, 4.3, (v) => fmtNum(v, 2))}
      ${ctlSlider('r-t', 'Bakır kalınlığı t', 0.018, 0.070, 0.001, 0.035, (v) => `${fmtNum(v * 1000, 0)} µm`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-z0', l: 'Tek iz Z₀', big: true },
        { id: 'ro-zd', l: 'Diferansiyel Zdiff', big: true },
        { id: 'ro-eeff', l: 'Efektif Dk εeff' },
        { id: 'ro-tpd', l: 'Gecikme' },
        { id: 'ro-v', l: 'Yayılma hızı' },
        { id: 'ro-state', l: 'Hedef durumu' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { ...DEFAULTS };
  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  bindSeg(root, 'seg-mode', state, 'mode', () => {
    // moda göre varsayılan w değerini hatırla
    const rw = root.querySelector('#r-w');
    if (!rw) return;
    if (state.mode === 'diff' && Math.abs(Number(rw.value) - 0.335) < 1e-6) { rw.value = '0.25'; rw.dispatchEvent(new Event('input', { bubbles: true })); }
    if (state.mode === 'se' && Math.abs(Number(rw.value) - 0.25) < 1e-6) { rw.value = '0.335'; rw.dispatchEvent(new Event('input', { bubbles: true })); }
  });
  bindRange(root, 'r-w', state, 'w', (v) => `${fmtNum(v, 3)} mm`);
  bindRange(root, 'r-h', state, 'h', (v) => `${fmtNum(v, 2)} mm`);
  bindRange(root, 'r-s', state, 's', (v) => `${fmtNum(v, 2)} mm`);
  bindRange(root, 'r-er', state, 'er', (v) => fmtNum(v, 2));
  bindRange(root, 'r-t', state, 't', (v) => `${fmtNum(v * 1000, 0)} µm`);

  function draw(t) {
    prepare();
    labBg(ctx, '#a3e635', '#5ad7e8');
    const isDiff = state.mode === 'diff';
    const c = computeImpedance(state);
    ro('ro-z0', `${fmtNum(c.z0, 2)} Ω`);
    ro('ro-zd', isDiff ? `${fmtNum(c.zdiff, 1)} Ω` : '—');
    ro('ro-eeff', fmtNum(c.eeff, 3));
    ro('ro-tpd', `${fmtNum(c.tpd, 2)} ps/mm`);
    ro('ro-v', `${fmtNum(c.v / 1e8, 2)}×10⁸ m/s`);
    // hedef durumu: tek uçlu 50 Ω ±%10; diff seçili hedef 90/100 Ω
    const target = isDiff ? state.target : 50;
    const actual = isDiff ? c.zdiff : c.z0;
    const dev = ((actual - target) / target) * 100;
    const ok = Math.abs(dev) <= 10;
    ro('ro-state', ok ? `✓ ${target} Ω ± %10 içinde` : `⚠ hedef dışı (${dev > 0 ? '+' : ''}${fmtNum(dev, 1)} %)`);

    // ===== SOL: kesit =====
    D.panel(ctx, 18, 16, 550, 488, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, isDiff ? 'DİFERANSİYEL ÇİFT — KESİT' : 'MİKROŞERİT — KESİT', 38, 44, { size: 11, family: 'mono', weight: 600, color: '#a3e635', ls: 1.3 });
    D.text(ctx, `h ${fmtNum(state.h, 2)} mm · t ${fmtNum(state.t * 1000, 0)} µm · εr ${fmtNum(state.er, 2)} · w ${fmtNum(state.w, 3)} mm${isDiff ? ` · s ${fmtNum(state.s, 2)} mm` : ''}`, 38, 64, { size: 10.5, family: 'mono', color: 'rgba(214,228,246,0.62)' });
    const sx = 78, sw = 430, airH = 78, subH = 196;
    const subTop = 158, subBot = subTop + subH;
    // hava
    ctx.fillStyle = 'rgba(90,215,232,0.05)'; ctx.fillRect(sx, 78, sw, 80);
    D.text(ctx, 'HAVA · εr = 1', sx + 10, 98, { size: 10.5, family: 'mono', weight: 600, color: '#5ad7e8' });
    // substrat
    const sg = ctx.createLinearGradient(0, subTop, 0, subBot);
    sg.addColorStop(0, 'rgba(120,86,36,0.88)'); sg.addColorStop(1, 'rgba(58,40,17,0.92)');
    ctx.fillStyle = sg; ctx.fillRect(sx, subTop, sw, subH);
    ctx.save(); ctx.strokeStyle = 'rgba(255,235,190,0.1)'; ctx.lineWidth = 1;
    for (let yy = subTop + 16; yy < subBot; yy += 16) { ctx.beginPath(); ctx.moveTo(sx, yy); ctx.lineTo(sx + sw, yy); ctx.stroke(); }
    ctx.restore();
    // toprak düzlemi
    ctx.fillStyle = '#f6d36b'; ctx.fillRect(sx, subBot, sw, 18);
    D.text(ctx, 'GND düzlemi (L2)', sx + 10, subBot + 36, { size: 10.5, family: 'mono', weight: 600, color: '#f6d36b' });
    D.text(ctx, 'FR-4', sx + 10, subBot - 12, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(240,214,165,0.8)' });
    // iz(ler)
    const traceWpx = Math.max(18, (state.w / 0.9) * 330);
    const trH = Math.max(9, (state.t / 0.07) * 18);
    const gapPx = Math.max(8, (state.s / 0.5) * 140);
    const cxm = sx + sw * 0.5;
    const drawTrace = (x) => {
      ctx.save(); ctx.shadowColor = isDiff ? '#a78bfa' : '#f6b64e'; ctx.shadowBlur = 16;
      D.roundRect(ctx, x - traceWpx / 2, subTop - trH, traceWpx, trH, 2); ctx.fillStyle = isDiff ? '#b79cff' : '#f6b64e'; ctx.fill();
      ctx.restore();
      ctx.fillStyle = 'rgba(255,255,255,0.32)'; ctx.fillRect(x - traceWpx / 2, subTop - trH, traceWpx, 2);
    };
    if (isDiff) {
      drawTrace(cxm - gapPx / 2 - traceWpx / 2);
      drawTrace(cxm + gapPx / 2 + traceWpx / 2);
    } else drawTrace(cxm);
    // alan çizgileri (animasyonlu)
    const halfW = isDiff ? gapPx / 2 + traceWpx : traceWpx / 2;
    for (let i = 0; i < 9; i++) {
      const k = (i + 1) / 10;
      const side = i % 2 ? 1 : -1;
      const fade = 0.3 + 0.3 * Math.sin(t * 2.2 + i * 1.1);
      const tx = cxm + side * (isDiff ? halfW - traceWpx / 2 : traceWpx / 2);
      // hava yayı
      ctx.strokeStyle = D.withAlpha('#5ad7e8', fade); ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(tx, subTop - trH / 2);
      ctx.quadraticCurveTo(tx + side * (36 + k * 30), 108, tx + side * (60 + k * 44), subBot); ctx.stroke();
      // dielektrik yayı
      ctx.strokeStyle = D.withAlpha('#e8cf9d', fade * 0.85);
      ctx.beginPath(); ctx.moveTo(tx, subTop);
      ctx.quadraticCurveTo(tx + side * (26 + k * 20), subTop + 88, tx + side * (44 + k * 34), subBot); ctx.stroke();
    }
    if (isDiff) {
      // kuplaj alanı izler arası
      for (let i = 0; i < 5; i++) {
        const yy = subTop + 26 + i * 22;
        const fade = 0.25 + 0.3 * Math.sin(t * 2.4 + i * 0.9);
        ctx.strokeStyle = D.withAlpha('#a78bfa', fade); ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(cxm - gapPx / 2 + 3, 0); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cxm - gapPx / 2 + 2, subTop - trH);
        ctx.quadraticCurveTo(cxm, yy, cxm + gapPx / 2 - 2, subTop - trH); ctx.stroke();
      }
    }
    // ölçü okları
    if (isDiff) {
      const leftC = cxm - gapPx / 2 - traceWpx / 2, rightC = cxm + gapPx / 2 + traceWpx / 2;
      D.line(ctx, leftC - traceWpx / 2, 128, leftC + traceWpx / 2, 128, { color: '#a78bfa', lw: 1.4 });
      D.line(ctx, leftC - traceWpx / 2, 122, leftC - traceWpx / 2, 134, { color: '#a78bfa', lw: 1.4 });
      D.line(ctx, leftC + traceWpx / 2, 122, leftC + traceWpx / 2, 134, { color: '#a78bfa', lw: 1.4 });
      D.text(ctx, 'w', leftC, 118, { size: 12, family: 'mono', weight: 700, color: '#a78bfa', align: 'center' });
      D.line(ctx, cxm - gapPx / 2, 128, cxm + gapPx / 2, 128, { color: '#a3e635', lw: 1.4 });
      D.line(ctx, cxm - gapPx / 2, 122, cxm - gapPx / 2, 134, { color: '#a3e635', lw: 1.4 });
      D.line(ctx, cxm + gapPx / 2, 122, cxm + gapPx / 2, 134, { color: '#a3e635', lw: 1.4 });
      D.text(ctx, 's', cxm, 118, { size: 12, family: 'mono', weight: 700, color: '#a3e635', align: 'center' });
    } else {
      D.line(ctx, cxm - traceWpx / 2, 128, cxm + traceWpx / 2, 128, { color: '#a78bfa', lw: 1.4 });
      D.line(ctx, cxm - traceWpx / 2, 122, cxm - traceWpx / 2, 134, { color: '#a78bfa', lw: 1.4 });
      D.line(ctx, cxm + traceWpx / 2, 122, cxm + traceWpx / 2, 134, { color: '#a78bfa', lw: 1.4 });
      D.text(ctx, 'w', cxm, 118, { size: 12, family: 'mono', weight: 700, color: '#a78bfa', align: 'center' });
    }
    // h ölçüsü
    D.line(ctx, sx + sw + 16, subTop, sx + sw + 16, subBot, { color: '#a3e635', lw: 1.5 });
    D.line(ctx, sx + sw + 10, subTop, sx + sw + 22, subTop, { color: '#a3e635', lw: 1.5 });
    D.line(ctx, sx + sw + 10, subBot, sx + sw + 22, subBot, { color: '#a3e635', lw: 1.5 });
    D.text(ctx, 'h', sx + sw + 28, (subTop + subBot) / 2 + 4, { size: 13, family: 'mono', weight: 700, color: '#a3e635' });
    D.text(ctx, 't', cxm + Math.max(traceWpx, gapPx + traceWpx) / 2 + 14, subTop - trH / 2 + 4, { size: 11, family: 'mono', weight: 700, color: '#f6d36b' });
    // alt bilgi formül kartı
    D.panel(ctx, 38, 392, 510, 94, { fill: 'rgba(5,10,18,0.66)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
    D.text(ctx, 'Z₀ = 87/√(εr+1,41) · ln(5,98·h / (0,8·w + t))', 54, 422, { size: 12.6, family: 'mono', weight: 600, color: '#f5f9fe' });
    D.text(ctx, 'εeff = (εr+1)/2 + (εr−1)/2 · (1 + 12h/w)^−1/2', 54, 446, { size: 11.4, family: 'mono', color: '#5ad7e8' });
    D.text(ctx, 'Zdiff = 2·Z₀·(1 − 0,48·e^(−0,96·s/h))   ·   t_pd = √εeff / c', 54, 470, { size: 11, family: 'mono', color: 'rgba(218,232,248,0.72)' });

    // ===== ORTA: canlı değerler =====
    const rx = 586, rw = 236;
    D.panel(ctx, rx, 16, rw, 488, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'CANLI HESAP', rx + 18, 44, { size: 11, family: 'mono', weight: 600, color: '#a3e635', ls: 1 });
    const bigVal = (label, val, unit, col, y) => {
      D.text(ctx, label, rx + 18, y, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(206,224,244,0.56)' });
      D.text(ctx, val, rx + 18, y + 36, { size: 30, family: 'display', weight: 600, color: col });
      D.text(ctx, unit, rx + rw - 18, y + 34, { size: 11, family: 'mono', weight: 600, color: D.withAlpha(col, 0.8), align: 'right' });
    };
    bigVal('MİKROŞERİT Z₀', fmtNum(c.z0, 2), 'Ω', Math.abs(c.z0 - 50) <= 5 ? '#a3e635' : '#fbbf24', 78);
    bigVal('DİFERANSİYEL Zdiff', fmtNum(c.zdiff, 1), 'Ω', Math.abs(c.zdiff - 90) <= 9 ? '#a78bfa' : 'rgba(222,234,248,0.6)', 148);
    D.text(ctx, 'Hedef: 90 USB · 100 ETH · 85 PCIe', rx + 18, 214, { size: 9.2, family: 'mono', color: 'rgba(206,224,244,0.56)' });
    D.panel(ctx, rx + 16, 230, rw - 32, 110, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.07)', r: 11 });
    const mins = [
      ['εeff', fmtNum(c.eeff, 3)],
      ['t_pd', `${fmtNum(c.tpd, 2)} ps/mm`],
      ['v (hız)', `${fmtNum(c.v / 1e8, 2)}×10⁸ m/s`],
      ['s/h oranı', fmtNum(state.s / state.h, 2)],
    ];
    mins.forEach(([k, v], i) => {
      const yy = 258 + i * 22;
      D.text(ctx, k, rx + 30, yy, { size: 10.5, family: 'mono', color: 'rgba(214,228,246,0.62)' });
      D.text(ctx, v, rx + rw - 30, yy, { size: 11, family: 'mono', weight: 700, color: '#f2f7fd', align: 'right' });
    });
    // hedef seçimi (diff için) — tıklanabilir rozetler
    D.text(ctx, 'HEDEF (diferansiyel)', rx + 18, 376, { size: 10, family: 'mono', weight: 600, color: 'rgba(206,224,244,0.56)', ls: 0.6 });
    [[90, 'USB 90 Ω'], [100, 'ETH 100 Ω'], [85, 'PCIe 85 Ω']].forEach(([v, l], i) => {
      const bx = rx + 16 + i * 70, by = 392, on = state.target === v;
      D.panel(ctx, bx, by, 64, 26, { fill: on ? D.withAlpha('#a78bfa', 0.22) : 'rgba(255,255,255,0.03)', stroke: on ? D.withAlpha('#a78bfa', 0.65) : 'rgba(255,255,255,0.1)', r: 7 });
      D.text(ctx, l, bx + 32, by + 17, { size: 8.8, family: 'mono', weight: 700, color: on ? '#ede9fe' : 'rgba(214,228,246,0.62)', align: 'center' });
    });
    // hedef çubuğu
    const devClamped = Math.max(-30, Math.min(30, dev));
    const devDisp = Math.abs(dev) < 0.05 ? 0 : dev;
    D.text(ctx, `${target} Ω hedefinden sapma: ${devDisp > 0 ? '+' : devDisp < 0 ? '−' : ''}${fmtNum(Math.abs(devDisp), 1)} %`, rx + 18, 450, { size: 10, family: 'mono', color: ok ? '#a3e635' : '#fb7185' });
    D.roundRect(ctx, rx + 18, 462, rw - 36, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    const cx0 = rx + 18 + (rw - 36) / 2;
    D.line(ctx, cx0, 458, cx0, 474, { color: 'rgba(255,255,255,0.3)', lw: 1.2 });
    D.roundRect(ctx, Math.min(cx0, cx0 + (devClamped / 30) * ((rw - 36) / 2)), 462, Math.max(4, Math.abs((devClamped / 30) * ((rw - 36) / 2))), 8, 4);
    ctx.fillStyle = ok ? '#a3e635' : '#fb7185'; ctx.fill();
    D.text(ctx, '−%30', rx + 18, 488, { size: 8.6, family: 'mono', color: 'rgba(206,224,244,0.45)' });
    D.text(ctx, '+%30', rx + rw - 18, 488, { size: 8.6, family: 'mono', color: 'rgba(206,224,244,0.45)', align: 'right' });

    // ===== SAĞ: grafik =====
    const gx0 = 844, gw0 = 418;
    D.panel(ctx, gx0, 16, gw0, 488, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, isDiff ? 'Zdiff — BOŞLUK s EĞRİSİ (sabit w, h)' : 'Z₀ — İZ GENİŞLİĞİ w EĞRİSİ (sabit h, t)', gx0 + 20, 44, { size: 10.8, family: 'mono', weight: 600, color: '#5ad7e8', ls: 0.8 });
    const px0 = gx0 + 66, py0 = 84, pw = gw0 - 92, ph = 330;
    const wMin = 0.10, wMax = 0.80, sMin = 0.08, sMax = 0.50;
    const zMin = 25, zMax = 110;
    const mapX = (v) => px0 + ((v - (isDiff ? sMin : wMin)) / ((isDiff ? sMax : wMax) - (isDiff ? sMin : wMin))) * pw;
    const mapY = (z) => py0 + ph - ((Math.max(zMin, Math.min(zMax, z)) - zMin) / (zMax - zMin)) * ph;
    // ızgara + eksen
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(px0 + (pw * i) / 4, py0); ctx.lineTo(px0 + (pw * i) / 4, py0 + ph); ctx.stroke(); }
    for (let i = 0; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(px0, py0 + (ph * i) / 4); ctx.lineTo(px0 + pw, py0 + (ph * i) / 4); ctx.stroke(); }
    ctx.restore();
    D.line(ctx, px0, py0, px0, py0 + ph, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
    D.line(ctx, px0, py0 + ph, px0 + pw + 8, py0 + ph, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
    const xTicks = isDiff ? [0.08, 0.2, 0.35, 0.5] : [0.1, 0.3, 0.5, 0.7, 0.8];
    xTicks.forEach((v) => D.text(ctx, fmtNum(v, 2), mapX(v), py0 + ph + 20, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'center' }));
    [30, 50, 70, 90, 110].forEach((z) => D.text(ctx, `${z}`, px0 - 10, mapY(z), { size: 10, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'right', baseline: 'middle' }));
    D.text(ctx, isDiff ? 's (mm)' : 'w (mm)', px0 + pw, py0 + ph + 38, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.55)', align: 'right' });
    D.text(ctx, isDiff ? 'Zdiff (Ω)' : 'Z₀ (Ω)', px0, py0 - 10, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.55)' });
    // hedef çizgileri
    const targetsLine = isDiff ? [[90, '#a78bfa', 'USB 90 Ω'], [100, '#fbbf24', 'ETH 100 Ω'], [85, '#5ad7e8', 'PCIe 85 Ω']] : [[50, '#a3e635', '50 Ω']];
    targetsLine.forEach(([z, col, lb]) => {
      D.line(ctx, px0, mapY(z), px0 + pw, mapY(z), { color: D.withAlpha(col, state.target === z && isDiff || !isDiff ? 0.65 : 0.28), lw: 1.2, dash: [5, 5] });
      D.text(ctx, lb, px0 + pw - 4, mapY(z) - 6, { size: 9.4, family: 'mono', weight: 600, color: D.withAlpha(col, 0.85), align: 'right' });
    });
    // eğri
    ctx.save(); ctx.strokeStyle = isDiff ? '#a78bfa' : '#5ad7e8'; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = isDiff ? '#a78bfa' : '#5ad7e8'; ctx.shadowBlur = 10;
    ctx.beginPath();
    const N = 120;
    for (let i = 0; i <= N; i++) {
      let X, Z;
      if (isDiff) {
        const s = sMin + ((sMax - sMin) * i) / N;
        const z0 = EM.microstripZ0({ w: state.w, h: state.h, t: state.t, er: state.er });
        Z = EM.diffMicrostripZdiff({ Z0: z0, s, h: state.h });
        X = mapX(s);
      } else {
        const w = wMin + ((wMax - wMin) * i) / N;
        Z = EM.microstripZ0({ w, h: state.h, t: state.t, er: state.er });
        X = mapX(w);
      }
      const Y = mapY(Z);
      if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
    }
    ctx.stroke(); ctx.restore();
    // çalışma noktası (hafif nabız)
    const wob = Math.sin(t * 1.1) * 0.004;
    const curX = isDiff ? mapX(Math.max(sMin, Math.min(sMax, state.s))) : mapX(Math.max(wMin, Math.min(wMax, state.w)));
    const curZ = isDiff ? c.zdiff : c.z0;
    const curY = mapY(curZ);
    D.line(ctx, curX, py0, curX, py0 + ph, { color: 'rgba(255,255,255,0.22)', lw: 1, dash: [3, 4] });
    D.line(ctx, px0, curY, curX, curY, { color: 'rgba(255,255,255,0.22)', lw: 1, dash: [3, 4] });
    D.circle(ctx, curX, curY, 9 + 3 * (0.5 + 0.5 * wob * 250), { stroke: D.withAlpha(isDiff ? '#a78bfa' : '#5ad7e8', 0.35), lw: 1.4 });
    D.glowDot(ctx, curX, curY, 5.6, '#ffffff', 16, 1);
    const tipW = 150, tipX = curX > px0 + pw - tipW - 10 ? curX - tipW - 10 : curX + 10;
    const tipY = Math.max(py0 + 4, Math.min(py0 + ph - 30, curY - 34));
    D.panel(ctx, tipX, tipY, tipW, 26, { fill: 'rgba(8,13,24,0.94)', stroke: 'rgba(255,255,255,0.18)', r: 7 });
    D.text(ctx, `${isDiff ? 'Zdiff' : 'Z₀'} = ${fmtNum(curZ, 1)} Ω`, tipX + tipW / 2, tipY + 14, { size: 10.5, family: 'mono', weight: 700, color: '#f5f8fd', align: 'center', baseline: 'middle' });
    D.paragraph(ctx, isDiff ? 's küçülünce kuplaj artar, Zdiff düşer. w ve h sabitken 90 Ω için s ≈ 0,15 mm; 100 Ω için s ≈ 0,24 mm gerekir.' : 'h sabitken w büyürse Z₀ düşer. h 0,20 mm, εr 4,3, 1 oz bakır için 50 Ω iz ≈ 0,335 mm genişliktedir.', gx0 + 20, 470, gw0 - 40, { size: 10.8, color: 'rgba(214,228,246,0.68)', lh: 1.35, maxLines: 2 });
  }

  // hedef rozetlerine tıklama (canvas üzerinde değil, basit pointer dinleyicisi)
  const canvas = root.querySelector('#lab-canvas');
  const onClick = (ev) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((ev.clientX - rect.left) / rect.width) * LW;
    const y = ((ev.clientY - rect.top) / rect.height) * LH;
    if (state.mode !== 'diff') return;
    if (x >= 602 && x <= 802 && y >= 406 && y <= 436) {
      const idx = Math.floor((x - 602) / 70);
      const vals = [90, 100, 85];
      if (idx >= 0 && idx < 3) state.target = vals[idx];
    }
  };
  canvas.addEventListener('click', onClick);

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); canvas.removeEventListener('click', onClick); } };
}
