// Lab 05 — DRC/DFM Kural Denetçisi: clearance, annular ring, min trace/via, silkscreen üstü pad, asit tuzağı
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, readoutHtml, labTip, bindRange, setRO, fmtNum, LW, LH } from './common.js';

const DEFAULTS = {
  minTrace: 0.15, minClear: 0.15, minRing: 0.15,
  fixes: { r1: false, g1: false, g2: false, v1: false, v2: false, silk: false, acid: false },
};

// Geometriler: mevcut değer ve düzeltilmiş değer
const GEO = {
  r1: { before: 0.10, after: 0.22 }, // iz genişliği R1
  g1: { before: 0.10, after: 0.22 }, // ped arası boşluk G1
  g2: { before: 0.17, after: 0.22 }, // ped arası boşluk G2 (sıkı kuralda ihlal)
  v1: { before: 0.08, after: 0.22 }, // halka genişliği V1
  v2: { before: 0.18, after: 0.22 }, // halka genişliği V2
};
const LABELS = {
  r1: 'Min iz genişliği — R1',
  g1: 'Bakır–bakır boşluk — G1',
  g2: 'Bakır–bakır boşluk — G2',
  v1: 'Halka genişliği — V1',
  v2: 'Halka genişliği — V2',
};

export function evaluateDrc(state) {
  const { fixes, minTrace, minClear, minRing } = state;
  const val = (k) => (fixes[k] ? GEO[k].after : GEO[k].before);
  const items = [
    { key: 'r1', label: LABELS.r1, type: 'trace', value: val('r1'), rule: minTrace, unit: 'mm', ok: val('r1') + 1e-9 >= minTrace, fixed: fixes.r1 },
    { key: 'g1', label: LABELS.g1, type: 'clear', value: val('g1'), rule: minClear, unit: 'mm', ok: val('g1') + 1e-9 >= minClear, fixed: fixes.g1 },
    { key: 'g2', label: LABELS.g2, type: 'clear', value: val('g2'), rule: minClear, unit: 'mm', ok: val('g2') + 1e-9 >= minClear, fixed: fixes.g2 },
    { key: 'v1', label: LABELS.v1, type: 'ring', value: val('v1'), rule: minRing, unit: 'mm', ok: val('v1') + 1e-9 >= minRing, fixed: fixes.v1 },
    { key: 'v2', label: LABELS.v2, type: 'ring', value: val('v2'), rule: minRing, unit: 'mm', ok: val('v2') + 1e-9 >= minRing, fixed: fixes.v2 },
    { key: 'silk', label: 'Silkscreen ped üzerinde — R12', type: 'silk', value: fixes.silk ? 0 : 1, rule: 0, unit: '', ok: !!fixes.silk, fixed: fixes.silk },
    { key: 'acid', label: 'Asit tuzağı (akut açı)', type: 'acid', value: fixes.acid ? 0 : 1, rule: 0, unit: '', ok: !!fixes.acid, fixed: fixes.acid },
  ];
  const violations = items.filter((it) => !it.ok);
  const fixedCount = items.filter((it) => it.fixed).length;
  return { items, violations, fixedCount, passed: violations.length === 0 };
}

const FIX_BUTTONS = [
  ['r1', 'İz R1: 0,10 → 0,22 mm'],
  ['g1', 'Boşluk G1: 0,10 → 0,22 mm'],
  ['g2', 'Boşluk G2: 0,17 → 0,22 mm'],
  ['v1', 'Halka V1: 0,08 → 0,22 mm'],
  ['v2', 'Halka V2: 0,18 → 0,22 mm'],
  ['silk', 'Silkscreen R12’yi pedden çek'],
  ['acid', 'Asit tuzağını 45° yap'],
];

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="DRC ve DFM kural denetçisi laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-trace', 'Kural: min iz genişliği', 0.10, 0.20, 0.01, 0.15, (v) => `${fmtNum(v, 2)} mm`)}
      ${ctlSlider('r-clear', 'Kural: min bakır–bakır boşluk', 0.10, 0.20, 0.01, 0.15, (v) => `${fmtNum(v, 2)} mm`)}
      ${ctlSlider('r-ring', 'Kural: min halka genişliği', 0.10, 0.20, 0.01, 0.15, (v) => `${fmtNum(v, 2)} mm`)}
    </div>
    <div class="lab-fixes" id="lab-fixes" role="group" aria-label="Düzeltme uygulamaları">
      ${FIX_BUTTONS.map(([k, l]) => `<button type="button" class="fix-btn" data-fix="${k}">${l}</button>`).join('')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-viol', l: 'İhlal sayısı', big: true },
        { id: 'ro-fixed', l: 'Uygulanan düzeltme' },
        { id: 'ro-rules', l: 'Kural seti' },
        { id: 'ro-pass', l: 'Denetim sonucu', big: true },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { minTrace: 0.15, minClear: 0.15, minRing: 0.15, fixes: { ...DEFAULTS.fixes } };
  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };
  bindRange(root, 'r-trace', state, 'minTrace', (v) => `${fmtNum(v, 2)} mm`);
  bindRange(root, 'r-clear', state, 'minClear', (v) => `${fmtNum(v, 2)} mm`);
  bindRange(root, 'r-ring', state, 'minRing', (v) => `${fmtNum(v, 2)} mm`);
  const fixesWrap = root.querySelector('#lab-fixes');
  const syncFixBtns = () => {
    fixesWrap.querySelectorAll('.fix-btn').forEach((b) => {
      const k = b.dataset.fix;
      b.classList.toggle('active', !!state.fixes[k]);
      b.setAttribute('aria-pressed', state.fixes[k] ? 'true' : 'false');
    });
  };
  fixesWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('.fix-btn');
    if (!btn) return;
    const k = btn.dataset.fix;
    state.fixes[k] = !state.fixes[k];
    syncFixBtns();
  });
  syncFixBtns();

  function draw(t) {
    prepare();
    labBg(ctx, '#a3e635', '#5ad7e8');
    const res = evaluateDrc(state);
    ro('ro-viol', `${res.violations.length} / 7`);
    ro('ro-fixed', `${res.fixedCount} / 7`);
    ro('ro-rules', `${fmtNum(state.minTrace, 2)} · ${fmtNum(state.minClear, 2)} · ${fmtNum(state.minRing, 2)} mm`);
    ro('ro-pass', res.passed ? '✓ ÜRETİM ONAYI' : '✗ DÜZELTİLMELİ');

    // ===== SOL: kart görünümü (7 denetim noktası) =====
    D.panel(ctx, 18, 16, 800, 488, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'KART DENETİM GÖRÜNÜMÜ — 7 KURAL NOKTASI', 38, 44, { size: 11, family: 'mono', weight: 600, color: '#a3e635', ls: 1.1 });
    // kart
    D.roundRect(ctx, 40, 62, 756, 416, 16); ctx.fillStyle = '#0a1e15'; ctx.fill(); ctx.strokeStyle = 'rgba(163,230,53,0.4)'; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.save(); ctx.strokeStyle = 'rgba(215,232,255,0.06)'; ctx.fillStyle = 'rgba(215,232,255,0.06)';
    for (let y = 82; y < 470; y += 26) for (let x = 60; x < 790; x += 26) { ctx.beginPath(); ctx.arc(x, y, 0.9, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
    const byKey = Object.fromEntries(res.items.map((it) => [it.key, it]));
    const statusOf = (k) => byKey[k];
    const mark = (k, cx, cy, r = 26) => {
      const it = statusOf(k);
      const col = it.ok ? '#4ade80' : '#fb7185';
      const pulse = 0.5 + 0.5 * Math.sin(t * 2.4 + cx * 0.02);
      D.circle(ctx, cx, cy, r + (it.ok ? 0 : 3 * pulse), { stroke: D.withAlpha(col, 0.75), lw: 2, dash: it.ok ? null : [5, 4] });
      D.tag(ctx, cx, cy + r + 22, it.ok ? '✓ TEMİZ' : '✗ İHLAL', { color: '#06140a', bg: col, size: 9.2, weight: 700, padX: 7, padY: 3.5, align: 'center', upper: true, ls: 0.4 });
    };

    // 1) İz genişliği R1 (sol üst)
    const r1v = state.fixes.r1 ? 0.22 : 0.10;
    D.line(ctx, 76, 118, 246, 118, { color: D.withAlpha(r1v >= state.minTrace ? '#a3e635' : '#fb7185', 0.85), lw: Math.max(3, (r1v / 0.25) * 14) });
    D.text(ctx, `R1 izi · ${fmtNum(r1v, 2)} mm (kural ≥ ${fmtNum(state.minTrace, 2)})`, 76, 98, { size: 10, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.78)' });
    mark('r1', 246, 118, 20);

    // 2) Boşluk G1 (sol orta) ve G2 (sağ orta)
    const g1v = state.fixes.g1 ? 0.22 : 0.10;
    const gap1 = 14 + (g1v / 0.22) * 30;
    D.roundRect(ctx, 76, 188, 70, 44, 5); ctx.fillStyle = '#f6d36b'; ctx.fill();
    D.roundRect(ctx, 76 + 70 + gap1, 188, 70, 44, 5); ctx.fillStyle = '#f6d36b'; ctx.fill();
    D.text(ctx, `G1 boşluk · ${fmtNum(g1v, 2)} mm (kural ≥ ${fmtNum(state.minClear, 2)})`, 76, 282, { size: 10, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.78)' });
    mark('g1', 76 + 70 + gap1 / 2, 210, 16);

    const g2v = state.fixes.g2 ? 0.22 : 0.17;
    const gap2 = 14 + (g2v / 0.22) * 30;
    D.roundRect(ctx, 470, 188, 64, 44, 5); ctx.fillStyle = '#f6d36b'; ctx.fill();
    D.roundRect(ctx, 470 + 64 + gap2, 188, 64, 44, 5); ctx.fillStyle = '#f6d36b'; ctx.fill();
    D.text(ctx, `G2 boşluk · ${fmtNum(g2v, 2)} mm (kural ≥ ${fmtNum(state.minClear, 2)})`, 588, 282, { size: 10, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.78)', align: 'right' });
    mark('g2', 470 + 64 + gap2 / 2, 210, 16);

    // 3) Halka genişliği V1 & V2
    const drawViaCase = (k, cx, cy) => {
      const val = state.fixes[k] ? 0.22 : (k === 'v1' ? 0.08 : 0.18);
      const ok = val >= state.minRing;
      const ring = Math.max(3, (val / 0.22) * 15);
      const holeR = 13;
      D.circle(ctx, cx, cy, holeR + ring, { fill: ok ? '#f6d36b' : '#fb7185' });
      D.circle(ctx, cx, cy, holeR, { fill: '#06101c' });
      D.text(ctx, `${k.toUpperCase()} halka · ${fmtNum(val, 2)} mm (kural ≥ ${fmtNum(state.minRing, 2)})`, cx, cy + 84, { size: 10, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.78)', align: 'center' });
      mark(k, cx, cy, holeR + ring + 8);
    };
    drawViaCase('v1', 200, 366);
    drawViaCase('v2', 440, 366);

    // 4) Silkscreen ped üzerinde
    D.roundRect(ctx, 610, 88, 160, 66, 7); ctx.fillStyle = '#f6d36b'; ctx.fill();
    if (state.fixes.silk) {
      D.text(ctx, 'R12', 690, 78, { size: 15, family: 'mono', weight: 700, color: '#eef4fd', align: 'center' });
    } else {
      D.text(ctx, 'R12', 690, 128, { size: 19, family: 'mono', weight: 700, color: '#ffffff', align: 'center' });
    }
    D.text(ctx, state.fixes.silk ? 'R12 ped dışında' : 'R12 ped üzerinde', 690, 208, { size: 10, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.78)', align: 'center' });
    mark('silk', 690, 121, 40);

    // 5) Asit tuzağı
    const ax = 600, ay = 286;
    if (state.fixes.acid) {
      P_clean(ctx);
    } else {
      ctx.save(); ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 5; ctx.lineJoin = 'miter';
      ctx.beginPath(); ctx.moveTo(ax, ay + 60); ctx.lineTo(ax + 70, ay + 60); ctx.lineTo(ax, ay + 10); ctx.stroke();
      ctx.restore();
      ctx.save(); ctx.fillStyle = 'rgba(251,113,133,0.25)';
      ctx.beginPath(); ctx.moveTo(ax + 14, ay + 52); ctx.lineTo(ax + 52, ay + 52); ctx.lineTo(ax + 18, ay + 26); ctx.closePath(); ctx.fill(); ctx.restore();
    }
    D.text(ctx, state.fixes.acid ? 'Asit tuzağı giderildi (45°)' : 'Asit tuzağı: akut açı', ax + 36, ay + 122, { size: 10, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.78)', align: 'center' });
    mark('acid', ax + 36, ay + 34, 40);
    function P_clean(c2) {
      c2.save(); c2.strokeStyle = '#a3e635'; c2.lineWidth = 5; c2.lineJoin = 'round'; c2.lineCap = 'round';
      c2.beginPath(); c2.moveTo(ax, ay + 60); c2.lineTo(ax + 48, ay + 60); c2.lineTo(ax + 70, ay + 38); c2.lineTo(ax + 70, ay + 10); c2.stroke(); c2.restore();
    }

    // ===== SAĞ: denetim listesi =====
    const rx = 838, rw = 424;
    D.panel(ctx, rx, 16, rw, 488, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'DENETİM RAPORU', rx + 20, 44, { size: 11, family: 'mono', weight: 600, color: '#a3e635', ls: 1 });
    res.items.forEach((it, i) => {
      const y = 64 + i * 52;
      const col = it.ok ? '#4ade80' : '#fb7185';
      D.panel(ctx, rx + 16, y, rw - 32, 44, { fill: D.mix('#08101c', col, 0.07), stroke: D.withAlpha(col, 0.32), r: 9 });
      D.circle(ctx, rx + 36, y + 22, 9, { fill: D.withAlpha(col, 0.18), stroke: D.withAlpha(col, 0.65), lw: 1.3 });
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 1.9; ctx.lineCap = 'round'; ctx.beginPath();
      if (it.ok) { ctx.moveTo(rx + 31.5, y + 22); ctx.lineTo(rx + 35, y + 25.5); ctx.lineTo(rx + 41, y + 18); } else { ctx.moveTo(rx + 32, y + 18); ctx.lineTo(rx + 40, y + 26); ctx.moveTo(rx + 40, y + 18); ctx.lineTo(rx + 32, y + 26); }
      ctx.stroke(); ctx.restore();
      D.text(ctx, it.label, rx + 54, y + 18, { size: 11.2, family: 'body', weight: 600, color: '#f4f8fd', maxWidth: 292 });
      D.text(ctx, it.ok ? (it.fixed ? 'düzeltildi ✓' : 'kural sağlanıyor') : (it.unit ? `${fmtNum(it.value, 2)} < ${fmtNum(it.rule, 2)} mm` : 'ihlal'), rx + rw - 28, y + 18, { size: 9.8, family: 'mono', weight: 700, color: col, align: 'right' });
      if (it.unit) D.text(ctx, `ölçülen ${fmtNum(it.value, 2)} mm · kural ${fmtNum(it.rule, 2)} mm`, rx + 54, y + 34, { size: 9.2, family: 'mono', color: 'rgba(214,228,246,0.55)' });
    });
    // alt karar kutusu
    const vcol = res.passed ? '#4ade80' : '#fb7185';
    D.panel(ctx, rx + 16, 434, rw - 32, 58, { fill: D.mix('#08101c', vcol, 0.1), stroke: D.withAlpha(vcol, 0.45), r: 11 });
    D.text(ctx, res.passed ? '✓ ÜRETİM ONAYI: 0 İHLAL' : `✗ ${res.violations.length} İHLAL — DÜZELTİLMELİ`, rx + 30, 460, { size: 12, family: 'mono', weight: 700, color: vcol, ls: 0.6 });
    D.text(ctx, res.passed ? 'Kart üretici yeteneklerine uygun; sipariş paketi hazır.' : 'Kırmızı işaretli kuralları sağlayacak düzeltmeleri uygulayın.', rx + 30, 480, { size: 9.8, family: 'body', color: 'rgba(218,232,248,0.74)' });
  }

  let raf = 239; const t0 = performance.now();
  let running = true;
  raf = requestAnimationFrame(function loop(now) { if (!running) return; draw((now - t0) / 1000); raf = requestAnimationFrame(loop); });
  return { destroy() { running = false; cancelAnimationFrame(raf); } };
}
