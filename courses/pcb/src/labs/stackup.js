// Lab 01 — Stackup Kurucu: katman sayısı, bakır, prepreg/core → toplam kalınlık ve 50 Ω iz genişlikleri
import * as D from '../engine/draw.js';
import * as EM from '../engine/em.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum, LW, LH } from './common.js';

const DEFAULTS = { layers: 4, oz: 1, prepreg: 0.20, core: 1.02, er: 4.3 };
const LAYER_DEFAULTS = {
  2: { core: 1.50, prepreg: 0.20 },
  4: { core: 1.02, prepreg: 0.20 },
  6: { core: 0.40, prepreg: 0.18 },
};

/** Saf hesap: stackup yapısını ve 50 Ω genişliklerini döndürür (verify ile de kullanılabilir). */
export function computeStackup({ layers, oz, prepreg, core, er }) {
  const tCu = oz === 2 ? 0.070 : 0.035;
  const mask = 0.04;
  const nCores = layers === 2 ? 1 : layers / 2 - 1;
  const nPre = layers === 2 ? 0 : layers / 2;
  const total = layers * tCu + nCores * core + nPre * prepreg + mask;
  const hMicro = layers === 2 ? core : prepreg;
  const wMicro = EM.solveMicrostripWidth({ z: 50, h: hMicro, t: tCu, er });
  const eeffMicro = EM.microstripEeff({ w: wMicro, h: hMicro, er });
  const tpdMicro = EM.propDelayPsPerMm(eeffMicro);
  let wStripline = null, tpdStripline = null, bStripline = null;
  if (layers === 6) {
    bStripline = core + prepreg; // L3: L2 (core üst) ile L4 (core2 üst + prepreg) arasında; yaklaşık toplam aralık
    wStripline = EM.solveStriplineWidth({ z: 50, b: bStripline, t: tCu, er });
    tpdStripline = EM.propDelayPsPerMm(er);
  } else if (layers === 4) {
    tpdStripline = null;
  }
  const tolOk = Math.abs(total - 1.60) <= 0.16;
  return { layers, oz, prepreg, core, er, tCu, mask, nCores, nPre, total, hMicro, wMicro, eeffMicro, tpdMicro, wStripline, bStripline, tpdStripline, tolOk };
}

function stackRows(s) {
  const { layers } = s;
  if (layers === 2) {
    return [
      { name: 'L1', role: 'SİNYAL', mat: 'Bakır folyo', kind: 'cu', th: s.tCu, col: '#f6b64e' },
      { name: '', role: 'Core / FR-4', mat: 'Dielektrik (Dk)', kind: 'core', th: s.core, col: '#b8935a' },
      { name: 'L2', role: 'GND / SİNYAL', mat: 'Bakır folyo', kind: 'cu', th: s.tCu, col: '#f6b64e' },
    ];
  }
  if (layers === 4) {
    return [
      { name: 'L1', role: 'SİNYAL (üst)', mat: 'Bakır folyo', kind: 'cu', th: s.tCu, col: '#f6b64e' },
      { name: '', role: 'Prepreg', mat: 'Dielektrik (Dk)', kind: 'pre', th: s.prepreg, col: '#2f8f4e' },
      { name: 'L2', role: 'GND düzlemi', mat: 'Core üst bakırı', kind: 'cu', th: s.tCu, col: '#5ad7e8' },
      { name: '', role: 'Core FR-4', mat: 'Dielektrik (Dk)', kind: 'core', th: s.core, col: '#b8935a' },
      { name: 'L3', role: 'PWR düzlemi', mat: 'Core alt bakırı', kind: 'cu', th: s.tCu, col: '#fbbf24' },
      { name: '', role: 'Prepreg', mat: 'Dielektrik (Dk)', kind: 'pre', th: s.prepreg, col: '#2f8f4e' },
      { name: 'L4', role: 'SİNYAL (alt)', mat: 'Bakır folyo', kind: 'cu', th: s.tCu, col: '#f6b64e' },
    ];
  }
  return [
    { name: 'L1', role: 'SİNYAL (üst, MS)', mat: 'Bakır folyo', kind: 'cu', th: s.tCu, col: '#f6b64e' },
    { name: '', role: 'Prepreg 1', mat: 'Dielektrik (Dk)', kind: 'pre', th: s.prepreg, col: '#2f8f4e' },
    { name: 'L2', role: 'GND düzlemi', mat: 'Core 1 üst', kind: 'cu', th: s.tCu, col: '#5ad7e8' },
    { name: '', role: 'Core 1', mat: 'Dielektrik (Dk)', kind: 'core', th: s.core, col: '#b8935a' },
    { name: 'L3', role: 'SİNYAL (iç, SL)', mat: 'Core 1 alt', kind: 'cu', th: s.tCu, col: '#a78bfa' },
    { name: '', role: 'Prepreg 2', mat: 'Dielektrik (Dk)', kind: 'pre', th: s.prepreg, col: '#2f8f4e' },
    { name: 'L4', role: 'PWR düzlemi', mat: 'Core 2 üst', kind: 'cu', th: s.tCu, col: '#fbbf24' },
    { name: '', role: 'Core 2', mat: 'Dielektrik (Dk)', kind: 'core', th: s.core, col: '#b8935a' },
    { name: 'L5', role: 'SİNYAL (iç, SL)', mat: 'Core 2 alt', kind: 'cu', th: s.tCu, col: '#a78bfa' },
    { name: '', role: 'Prepreg 3', mat: 'Dielektrik (Dk)', kind: 'pre', th: s.prepreg, col: '#2f8f4e' },
    { name: 'L6', role: 'GND / SİNYAL', mat: 'Bakır folyo', kind: 'cu', th: s.tCu, col: '#5ad7e8' },
  ];
}

function drawSlab(ctx, x, y, w, h, colors, label, sub, alpha = 1) {
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 8;
  D.roundRect(ctx, x, y, w, h, 7); ctx.fillStyle = colors[0]; ctx.fill();
  ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  if (![x, y, w, h].every(Number.isFinite)) { console.error('drawSlab non-finite:', x, y, w, h); ctx.restore(); return; }
  const g = ctx.createLinearGradient(x, y, x + w, y);
  g.addColorStop(0, colors[1]); g.addColorStop(1, 'rgba(0,0,0,0)');
  D.roundRect(ctx, x, y, w, h, 7); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 1.1; ctx.stroke();
  if (label) D.text(ctx, label, x + 12, y + h / 2 + 4, { size: Math.min(11.5, h * 0.52), family: 'mono', weight: 700, color: '#f7fbff' });
  if (sub) D.text(ctx, sub, x + w - 10, y + h / 2 + 4, { size: Math.min(10.5, h * 0.46), family: 'mono', weight: 600, color: 'rgba(230,242,255,0.82)', align: 'right' });
  ctx.restore();
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Stackup kurucu laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-layers', 'Katman sayısı', [{ v: 2, l: '2 katman' }, { v: 4, l: '4 katman' }, { v: 6, l: '6 katman' }], 4)}
      ${ctlSeg('seg-oz', 'Bakır ağırlığı', [{ v: 1, l: '1 oz · 35 µm' }, { v: 2, l: '2 oz · 70 µm' }], 1)}
      ${ctlSlider('r-pre', 'Prepreg kalınlığı (her katman)', 0.08, 0.30, 0.02, 0.20, (v) => `${fmtNum(v, 2)} mm`)}
      ${ctlSlider('r-core', 'Core kalınlığı (her çekirdek)', 0.30, 1.60, 0.02, 1.02, (v) => `${fmtNum(v, 2)} mm`)}
      ${ctlSlider('r-er', 'Dielektrik sabiti Dk (εr)', 3.5, 4.8, 0.1, 4.3, (v) => fmtNum(v, 1))}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-total', l: 'Toplam kalınlık', big: true },
        { id: 'ro-tol', l: '1,60 mm ± %10 hedefi' },
        { id: 'ro-wms', l: '50 Ω mikroşerit genişliği', big: true },
        { id: 'ro-tpd', l: 'Mikroşerit gecikme' },
        { id: 'ro-wsl', l: '50 Ω stripline genişliği' },
        { id: 'ro-stack', l: 'Yapı' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { layers: 4, oz: 1, prepreg: 0.20, core: 1.02, er: 4.3 };
  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  bindSeg(root, 'seg-layers', state, 'layers', () => {
    const d = LAYER_DEFAULTS[state.layers];
    state.prepreg = d.prepreg; state.core = d.core;
    const rp = root.querySelector('#r-pre'); const rc = root.querySelector('#r-core');
    if (rp) { rp.value = String(d.prepreg); rp.dispatchEvent(new Event('input', { bubbles: true })); }
    if (rc) { rc.value = String(d.core); rc.dispatchEvent(new Event('input', { bubbles: true })); }
  }, (v) => Number(v));
  bindSeg(root, 'seg-oz', state, 'oz', () => {}, (v) => Number(v));
  bindRange(root, 'r-pre', state, 'prepreg', (v) => `${fmtNum(v, 2)} mm`);
  bindRange(root, 'r-core', state, 'core', (v) => `${fmtNum(v, 2)} mm`);
  bindRange(root, 'r-er', state, 'er', (v) => fmtNum(v, 1));

  function draw(t) {
    prepare();
    labBg(ctx, '#a3e635', '#5ad7e8');
    const s = computeStackup(state);
    const rows = stackRows(s);
    ro('ro-total', `${fmtNum(s.total, 2)} mm`);
    ro('ro-tol', s.tolOk ? '✓ tolerans içinde' : '⚠ hedef dışı');
    ro('ro-wms', `${fmtNum(s.wMicro, 3)} mm`);
    ro('ro-tpd', `${fmtNum(s.tpdMicro, 2)} ps/mm`);
    ro('ro-wsl', s.wStripline ? `${fmtNum(s.wStripline, 3)} mm` : '— (iç sinyal yok)');
    ro('ro-stack', state.layers === 2 ? '2L · 1 core' : state.layers === 4 ? '4L · 1 core + 2 PP' : '6L · 2 core + 3 PP');

    // ===== SOL: katmanlı yığın görünümü =====
    D.panel(ctx, 18, 16, 560, 488, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'KATMAN YIĞINI — KESİT', 38, 44, { size: 11, family: 'mono', weight: 600, color: '#a3e635', ls: 1.3 });
    D.text(ctx, `${state.layers} katman · ${state.oz} oz bakır (${state.oz === 2 ? '70' : '35'} µm) · FR-4 Dk ${fmtNum(state.er, 1)}`, 38, 64, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.62)' });
    const areaX = 104, areaW = 372, topY = 92, maxH = 380;
    const total = s.total;
    const scaleY = Math.min(1, maxH / (total * 150)); // mm → px ölçeği
    const pxPerMm = 150 * scaleY;
    let y = topY;
    rows.forEach((r) => {
      const h = Math.max(r.kind === 'cu' ? 11 : 5, r.th * pxPerMm);
      if (r.kind === 'cu') {
        const isPow = r.col === '#fbbf24' || r.col === '#5ad7e8';
        drawSlab(ctx, areaX, y, areaW, h, [r.col, 'rgba(0,0,0,0.25)'], '', '');
        // bakır etiketi sol kenarda (ince katman yazısı slab içine sığmaz)
        D.text(ctx, `${r.name} ${fmtNum(r.th, 3)}`, areaX - 8, y + h / 2 + 3.5, { size: 9.2, family: 'mono', weight: 700, color: r.col === '#5ad7e8' ? '#8fe6f2' : r.col === '#fbbf24' ? '#f6d36b' : '#e8c07a', align: 'right' });
        if (isPow) {
          ctx.save(); ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 1;
          for (let xx = areaX + 10; xx < areaX + areaW - 6; xx += 22) { ctx.beginPath(); ctx.moveTo(xx, y + 2); ctx.lineTo(xx, y + h - 2); ctx.stroke(); }
          ctx.restore();
        }
      } else if (r.kind === 'pre') {
        drawSlab(ctx, areaX, y, areaW, h, ['rgba(47,143,78,0.82)', 'rgba(163,230,53,0.25)'], `Prepreg · ${fmtNum(r.th, 2)} mm · Dk ${fmtNum(state.er, 1)}`, '');
        ctx.save(); ctx.strokeStyle = 'rgba(210,255,210,0.28)'; ctx.lineWidth = 1.2;
        for (let k = 0; k < 4; k++) { const off = ((t * 22 + k * 90) % (areaW + 40)) - 20; ctx.beginPath(); ctx.moveTo(areaX + off, y + 4); ctx.quadraticCurveTo(areaX + off + 12, y + h / 2, areaX + off + 24, y + h - 4); ctx.stroke(); }
        ctx.restore();
      } else {
        drawSlab(ctx, areaX, y, areaW, h, ['rgba(184,147,90,0.85)', 'rgba(255,235,190,0.18)'], `Core (çekirdek) · ${fmtNum(r.th, 2)} mm · Dk ${fmtNum(state.er, 1)}`, '');
        ctx.save(); ctx.strokeStyle = 'rgba(255,240,205,0.16)'; ctx.lineWidth = 1;
        for (let yy = y + 12; yy < y + h - 6; yy += 14) { ctx.beginPath(); ctx.moveTo(areaX + 6, yy); ctx.lineTo(areaX + areaW - 6, yy); ctx.stroke(); }
        ctx.restore();
      }
      y += h + 3;
    });
    // sağ taraf: ölçü oku ve toplam
    const totalH = y - topY - 3;
    D.line(ctx, areaX + areaW + 18, topY, areaX + areaW + 18, topY + totalH, { color: s.tolOk ? '#a3e635' : '#fb7185', lw: 1.6 });
    D.line(ctx, areaX + areaW + 12, topY, areaX + areaW + 24, topY, { color: s.tolOk ? '#a3e635' : '#fb7185', lw: 1.6 });
    D.line(ctx, areaX + areaW + 12, topY + totalH, areaX + areaW + 24, topY + totalH, { color: s.tolOk ? '#a3e635' : '#fb7185', lw: 1.6 });
    D.text(ctx, `${fmtNum(s.total, 2)}`, areaX + areaW + 28, topY + totalH / 2 - 2, { size: 17, family: 'display', weight: 600, color: s.tolOk ? '#a3e635' : '#fb7185' });
    D.text(ctx, 'mm', areaX + areaW + 28, topY + totalH / 2 + 16, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.6)' });
    // maske notu
    D.text(ctx, '+ üst ve alt lehim maskesi 2 × 0,02 mm = 0,04 mm', 40, 492, { size: 10.2, family: 'mono', color: 'rgba(206,224,244,0.55)' });

    // ===== ORTA: hedef kalınlık göstergesi =====
    const mx = 596, mw = 236;
    D.panel(ctx, mx, 16, mw, 238, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'TOPLAM KALINLIK', mx + 18, 44, { size: 11, family: 'mono', weight: 600, color: '#a3e635', ls: 1 });
    D.text(ctx, 'hedef 1,60 mm ± %10', mx + 18, 62, { size: 9.6, family: 'mono', color: 'rgba(214,228,246,0.56)' });
    const bx = mx + 44, bw = 44, bBot = 198, bMax = 1.90;
    const toPx = (mm) => (mm / bMax) * 130;
    const colTot = s.tolOk ? '#a3e635' : '#fb7185';
    // tolerans bandı 1.44–1.76
    ctx.save(); ctx.fillStyle = 'rgba(163,230,53,0.13)'; ctx.fillRect(bx - 6, bBot - toPx(1.76), bw + 12, toPx(1.76) - toPx(1.44)); ctx.restore();
    // bar
    D.roundRect(ctx, bx, bBot - toPx(bMax), bw, toPx(bMax), 4); ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fill();
    ctx.save(); ctx.shadowColor = colTot; ctx.shadowBlur = 12;
    D.roundRect(ctx, bx, bBot - toPx(Math.min(s.total, bMax)), bw, toPx(Math.min(s.total, bMax)), 4); ctx.fillStyle = D.withAlpha(colTot, 0.85); ctx.fill(); ctx.restore();
    // hedef ve tolerans çizgileri (sağda etiketler)
    const ty = bBot - toPx(1.60);
    D.line(ctx, bx - 10, ty, bx + bw + 12, ty, { color: 'rgba(163,230,53,0.8)', lw: 1.3, dash: [5, 4] });
    const lx2 = bx + bw + 18;
    D.text(ctx, 'hedef 1,60', lx2, ty + 4, { size: 9.8, family: 'mono', weight: 700, color: '#a3e635' });
    D.text(ctx, 'üst 1,76', lx2, bBot - toPx(1.76) + 3, { size: 9, family: 'mono', color: 'rgba(214,228,246,0.56)' });
    D.text(ctx, 'alt 1,44', lx2, bBot - toPx(1.44) + 10, { size: 9, family: 'mono', color: 'rgba(214,228,246,0.56)' });
    // alt toplam
    D.text(ctx, `${fmtNum(s.total, 2)} mm`, mx + 18, 226, { size: 16, family: 'display', weight: 600, color: colTot });
    D.text(ctx, s.tolOk ? '✓ hedef aralıkta' : '⚠ hedef dışı', mx + mw - 16, 225, { size: 10, family: 'mono', weight: 600, color: colTot, align: 'right' });

    // ===== SAĞ: 50 Ω reçetesi =====
    const rx = 848, rw = 414;
    D.panel(ctx, rx, 16, rw, 488, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, '50 Ω EMPEDANS REÇETESİ', rx + 20, 44, { size: 11, family: 'mono', weight: 600, color: '#5ad7e8', ls: 1.1 });
    // mikroşerit kartı
    D.panel(ctx, rx + 18, 60, rw - 36, 108, { fill: 'rgba(251,191,36,0.07)', stroke: 'rgba(251,191,36,0.28)', r: 12 });
    D.text(ctx, 'L1 · MİKROŞERİT (referans: L2)', rx + 34, 84, { size: 10.5, family: 'mono', weight: 700, color: '#fbbf24', ls: 0.6 });
    D.text(ctx, `${fmtNum(s.wMicro, 3)} mm`, rx + 34, 124, { size: 32, family: 'display', weight: 600, color: '#f5f9fe' });
    D.text(ctx, 'iz genişliği', rx + 34 + 168, 120, { size: 10.5, family: 'mono', color: 'rgba(214,228,246,0.6)' });
    D.text(ctx, `h ${fmtNum(s.hMicro, 2)} (${state.layers === 2 ? 'core' : 'prepreg'}) · t ${fmtNum(s.tCu * 1000, 0)} µm · εeff ${fmtNum(s.eeffMicro, 3)} · ${fmtNum(s.tpdMicro, 2)} ps/mm`, rx + 34, 150, { size: 9.6, family: 'mono', color: 'rgba(214,228,246,0.68)', maxWidth: rw - 68 });
    // stripline kartı
    D.panel(ctx, rx + 18, 180, rw - 36, 100, { fill: 'rgba(90,215,232,0.07)', stroke: 'rgba(90,215,232,0.26)', r: 12 });
    D.text(ctx, 'İÇ KATMAN · STRIPLINE (L2–L4 arası)', rx + 34, 204, { size: 10.5, family: 'mono', weight: 700, color: '#5ad7e8', ls: 0.6 });
    if (s.wStripline) {
      D.text(ctx, `${fmtNum(s.wStripline, 3)} mm`, rx + 34, 242, { size: 30, family: 'display', weight: 600, color: '#f5f9fe' });
      D.text(ctx, `b ≈ ${fmtNum(s.bStripline, 2)} mm (core + prepreg) · t = ${fmtNum(s.tCu * 1000, 0)} µm · ${fmtNum(s.tpdStripline, 2)} ps/mm`, rx + 34, 266, { size: 9.8, family: 'mono', color: 'rgba(214,228,246,0.66)', maxWidth: rw - 68 });
    } else {
      D.text(ctx, 'Bu yığında iç sinyal katmanı yok.', rx + 34, 236, { size: 13, family: 'body', color: 'rgba(222,234,248,0.8)' });
      D.text(ctx, 'L2/L3 referans düzlemidir; 6 katmana geçin.', rx + 34, 260, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.64)' });
    }
    // karşılaştırma çubukları: wMicro (50Ω) farklı h değerleri? canlı h vurgusu
    D.text(ctx, 'İZ GENİŞLİĞİ KARŞILAŞTIRMASI', rx + 20, 312, { size: 10.2, family: 'mono', weight: 600, color: '#a3e635', ls: 0.8 });
    const cmp = [
      { l: '2 katman (h = 1,50 core)', w: EM.solveMicrostripWidth({ z: 50, h: 1.50, t: s.tCu, er: state.er }), col: '#94a3b8' },
      { l: '4 katman (h = 0,20 prepreg)', w: EM.solveMicrostripWidth({ z: 50, h: 0.20, t: s.tCu, er: state.er }), col: '#a3e635' },
      { l: '6 katman (h = 0,18 prepreg)', w: EM.solveMicrostripWidth({ z: 50, h: 0.18, t: s.tCu, er: state.er }), col: '#5ad7e8' },
    ];
    const wMax = Math.max(...cmp.map((c) => c.w), 2.9);
    cmp.forEach((c, i) => {
      const yy = 336 + i * 40;
      const cur = (state.layers === 2 && i === 0) || (state.layers === 4 && i === 1) || (state.layers === 6 && i === 2);
      D.text(ctx, c.l, rx + 22, yy, { size: 10.6, family: 'mono', weight: cur ? 700 : 500, color: cur ? c.col : 'rgba(214,228,246,0.6)' });
      D.roundRect(ctx, rx + 22, yy + 8, rw - 130, 9, 4.5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
      const w = Math.max(4, (c.w / wMax) * (rw - 130) * (0.75 + 0.25 * Math.min(1, (c.w / wMax) * 1.6)));
      D.roundRect(ctx, rx + 22, yy + 8, w, 9, 4.5); ctx.fillStyle = D.withAlpha(c.col, cur ? 0.92 : 0.45); ctx.fill();
      D.text(ctx, `${fmtNum(c.w, 2)} mm`, rx + rw - 22, yy + 16, { size: 10.8, family: 'mono', weight: 700, color: cur ? c.col : 'rgba(214,228,246,0.68)', align: 'right' });
    });
    D.paragraph(ctx, 'Referans düzlem izden ne kadar yakınsa kapasitans o kadar büyür, 50 Ω iz o kadar incelir. 2 katmanlı 1,6 mm kartta 50 Ω iz ~2,8 mm genişliğe çıkar; bu yüzden yüksek hızlı kartlar 4+ katman kullanır.', rx + 20, 462, rw - 40, { size: 10.6, color: 'rgba(214,228,246,0.68)', lh: 1.4, maxLines: 3 });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
