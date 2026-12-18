// Lab 04 — Demet & Güzergâh Laboratuvarı (NASA-STD-8739.4A Tablo 7-1 + yaklaşık demet çapı)
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, ctlToggle, readoutHtml, labTip, bindRange, bindToggle, setRO, fmtNum, LW, LH } from './common.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const A = '#a78bfa', B = '#34d399';
const DIA = { w22: 0.95, w16: 1.55, w8: 4.2, coax: 2.5 };

function compute(st) {
  const n22 = st.n22, n16 = st.n16, n8 = st.n8, nc = st.coax ? 1 : 0;
  const count = n22 + n16 + n8 + nc;
  const sumSq = n22 * DIA.w22 ** 2 + n16 * DIA.w16 ** 2 + n8 * DIA.w8 ** 2 + nc * DIA.coax ** 2;
  const fill = st.fill / 100;
  const core = Math.sqrt(Math.max(0.5, sumSq) / fill);
  const OD = core + 1.2; // 2 × 0.6 mm kılıf/bağ payı (yaklaşık)
  let minMult, optMult, rule;
  if (st.kapton) { minMult = 10; optMult = 15; rule = 'Poliimid yalıtımlı tel içeriyor'; }
  else if (st.coax || n8 > 0) { minMult = 6; optMult = 10; rule = 'Koaksiyel veya 8 AWG ve daha kalın tel içeriyor'; }
  else { minMult = 3; optMult = 10; rule = '10 AWG ve daha ince, koaksiyelsiz'; }
  const minR = OD * minMult, optR = OD * optMult;
  const clampSpacing = Math.round(clamp(18 * OD, 120, 300) / 10) * 10;
  return { n22, n16, n8, nc, count, sumSq, core, OD, fill: st.fill, minMult, optMult, minR, optR, rule, clampSpacing, kapton: st.kapton, coax: st.coax };
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Demet kesiti ve bükülme yarıçapı karşılaştırması"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-n22', '22 AWG sinyal teli', 0, 40, 1, 16, (v) => `${v} adet`)}
      ${ctlSlider('r-n16', '16 AWG tel', 0, 12, 1, 4, (v) => `${v} adet`)}
      ${ctlSlider('r-n8', '8 AWG güç teli', 0, 4, 1, 0, (v) => `${v} adet`)}
      ${ctlSlider('r-fill', 'Hedef doluluk oranı f', 55, 90, 1, 70, (v) => `%${v}`)}
      ${ctlToggle('tg-coax', 'Koaksiyel kablo var', false, 'RG-316 sınıfı ~2,5 mm')}
      ${ctlToggle('tg-kap', 'Poliimid (Kapton) yalıtımlı tel var', false, '10×OD kuralı')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([{ id: 'ro-od', l: 'Demet dış çapı OD' }, { id: 'ro-count', l: 'Toplam iletken' }, { id: 'ro-min', l: 'Minimum bükülme R_min' }, { id: 'ro-opt', l: 'Optimum R_opt' }, { id: 'ro-clamp', l: 'Kenet aralığı önerisi*' }, { id: 'ro-rule', l: 'UYGULANAN KURAL', big: true }])}
    </div>
    <div class="lab-tip"><strong>*Yaklaşık model:</strong> OD ≈ √(Σd²/f) + 2×0,6 mm; kenet aralığı önerisi = 18×OD (120–300 mm aralığına sınırlı) olup yalnızca sezgi içindir. Gerçek OD, demet yapısı, kenet aralığı ve bükülme yarıçapı formboard/çizim ve SAE AS50881 ile doğrulanır.</div>
    ${labTip(meta)}
  `;
  const { ctx } = setupCanvas(root);
  const state = { n22: 16, n16: 4, n8: 0, coax: false, kapton: false, fill: 70 };
  let raf = 0, alive = true, clock = 0;

  function draw() {
    const c = compute(state);
    ctx.setTransform(1.5, 0, 0, 1.5, 0, 0); ctx.clearRect(0, 0, LW, LH); labBg(ctx, A, B);
    D.text(ctx, 'DEMET KESİTİ · DOLULUK · BÜKÜLME YARIÇAPI', 44, 46, { size: 13, family: 'mono', weight: 700, color: A, ls: 1.2 });
    D.text(ctx, `NASA-STD-8739.4A Tablo 7-1 · ${c.rule}`, 1236, 46, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(216,232,250,0.62)', align: 'right' });

    // SOL: demet kesiti
    D.roundRect(ctx, 40, 72, 548, 408, 18); ctx.fillStyle = 'rgba(8,14,26,0.72)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.4; ctx.stroke();
    const cx = 306, cy = 268;
    const pxPerMm = clamp(140 / Math.max(3.5, c.OD / 2), 4, 28);
    const Rpx = Math.max(34, (c.core + 1.2) / 2 * pxPerMm);
    const coreR = Math.max(20, c.core / 2 * pxPerMm);
    D.circle(ctx, cx, cy, Rpx, { fill: 'rgba(15,26,44,0.92)', stroke: D.withAlpha(A, 0.8), lw: 3 });
    D.circle(ctx, cx, cy, coreR + 2, { fill: 'rgba(5,10,18,0.85)', stroke: 'rgba(255,255,255,0.1)', lw: 1.2 });
    // teller (altın açı yerleşimi)
    const wires = [];
    for (let i = 0; i < c.n22; i++) wires.push({ c: '#5ad7e8', d: DIA.w22, k: '22' });
    for (let i = 0; i < c.n16; i++) wires.push({ c: '#f6b64e', d: DIA.w16, k: '16' });
    for (let i = 0; i < c.n8; i++) wires.push({ c: '#fb7185', d: DIA.w8, k: '8' });
    if (c.coax) wires.push({ c: '#c084fc', d: DIA.coax, k: 'coax' });
    if (!wires.length) wires.push({ c: '#5ad7e8', d: DIA.w22, k: '22' });
    const N = wires.length;
    const maxr = Math.max(0, coreR - 8);
    wires.forEach((w, i) => {
      const rr = N === 1 ? 0 : Math.sqrt((i + 0.5) / N) * maxr;
      const ang = i * 2.399963 + 0.4;
      const x = cx + Math.cos(ang) * rr, y = cy + Math.sin(ang) * rr;
      const pr = Math.max(4.5, (w.d / 2) * pxPerMm * 0.82);
      D.circle(ctx, x, y, pr, { fill: D.withAlpha(w.c, 0.34), stroke: D.withAlpha(w.c, 0.92), lw: 1.8 });
      if (w.k === 'coax') { D.circle(ctx, x, y, pr * 0.62, { stroke: D.withAlpha(w.c, 0.75), lw: 1.4 }); D.circle(ctx, x, y, pr * 0.28, { fill: '#e0a15e' }); }
      else D.circle(ctx, x, y, pr * 0.36, { fill: D.withAlpha(w.c, 0.75) });
    });
    // ölçü
    D.line(ctx, cx - Rpx, cy + Rpx + 22, cx + Rpx, cy + Rpx + 22, { color: D.withAlpha(B, 0.7), lw: 1.3 });
    D.line(ctx, cx - Rpx, cy + Rpx + 15, cx - Rpx, cy + Rpx + 29, { color: D.withAlpha(B, 0.7), lw: 1.3 });
    D.line(ctx, cx + Rpx, cy + Rpx + 15, cx + Rpx, cy + Rpx + 29, { color: D.withAlpha(B, 0.7), lw: 1.3 });
    D.text(ctx, `OD ≈ ${fmtNum(c.OD, 1)} mm`, cx, cy + Rpx + 48, { size: 13, family: 'mono', weight: 700, color: B, align: 'center' });
    // legend
    const leg = [['22 AWG', '#5ad7e8', c.n22], ['16 AWG', '#f6b64e', c.n16], ['8 AWG', '#fb7185', c.n8], ['coax', '#c084fc', c.nc]];
    leg.forEach(([l, col, n], i) => {
      const x = 64 + i * 126, y = 102;
      D.circle(ctx, x, y, 5, { fill: col });
      D.text(ctx, `${l} × ${n}`, x + 12, y + 4, { size: 10.2, family: 'mono', weight: 600, color: 'rgba(222,236,252,0.8)' });
    });
    D.text(ctx, `Doluluk hedefi f = %${c.fill}`, 64, 452, { size: 10.4, family: 'mono', weight: 600, color: 'rgba(206,224,246,0.6)' });
    D.text(ctx, `D_çekirdek ≈ √(Σd²/f) = ${fmtNum(c.core, 1)} mm`, 64, 470, { size: 10.4, family: 'mono', color: 'rgba(206,224,246,0.5)' });

    // SAĞ: kurallar + kavisler
    D.roundRect(ctx, 612, 72, 628, 408, 18); ctx.fillStyle = 'rgba(8,14,26,0.78)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.4; ctx.stroke();
    D.text(ctx, 'BÜKÜLME YARIÇAPI KARŞILAŞTIRMASI', 638, 104, { size: 11, family: 'mono', weight: 700, color: B, ls: 1 });
    // iki kavis: min & opt
    const bent = (mx, r, col, label, mm) => {
      const my = 372;
      ctx.save(); ctx.strokeStyle = D.withAlpha(col, 0.22); ctx.lineWidth = 34; ctx.lineCap = 'butt';
      ctx.beginPath(); ctx.arc(mx, my, r, Math.PI, Math.PI * 1.5); ctx.stroke();
      ctx.strokeStyle = col; ctx.lineWidth = 16; ctx.shadowColor = col; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(mx, my, r, Math.PI, Math.PI * 1.5); ctx.stroke(); ctx.shadowBlur = 0;
      D.line(ctx, mx - r, my, mx - r - 24, my, { color: col, lw: 16, cap: 'butt' });
      D.line(ctx, mx, my - r, mx + 24, my - r, { color: col, lw: 16, cap: 'butt' });
      D.arrow(ctx, mx, my, mx - r * 0.707, my - r * 0.707, { color: '#f4f8fd', lw: 1.6, head: 6 });
      D.text(ctx, 'R', mx - 12, my - 12, { size: 11, family: 'mono', weight: 700, color: '#f4f8fd' });
      D.circle(ctx, mx, my, 3.4, { fill: col });
      D.text(ctx, label, mx, 396, { size: 12.4, family: 'mono', weight: 700, color: col, align: 'center' });
      D.text(ctx, `${mm}×OD = ${fmtNum(mm * c.OD, 1)} mm`, mx, 416, { size: 11, family: 'mono', weight: 600, color: 'rgba(222,236,252,0.8)', align: 'center' });
      ctx.restore();
    };
    const rMinPx = clamp(c.minR * 0.85, 44, 104), rOptPx = clamp(c.optR * 0.75, 72, 138);
    bent(752, rMinPx, c.minMult >= 10 ? '#fb7185' : A, 'MİNİMUM', c.minMult);
    bent(1056, rOptPx, '#6ee7a8', 'OPTİMUM', c.optMult);
    // kural tablosu
    const rules = [
      ['10 AWG ve ince, koaksiyelsiz', '3×OD', '10×OD', c.minMult === 3 && c.optMult === 10],
      ['Koaksiyel veya 8 AWG+', '6×OD', '10×OD', c.minMult === 6 && c.optMult === 10],
      ['Poliimid (Kapton) yalıtım', '10×OD', '15×OD', c.minMult === 10 && c.optMult === 15],
    ];
    rules.forEach(([ti, mn, op, active], i) => {
      const y = 138 + i * 22;
      D.roundRect(ctx, 636, y - 15, 580, 20, 6); ctx.fillStyle = active ? D.withAlpha(B, 0.1) : 'rgba(255,255,255,0.025)'; ctx.fill();
      D.text(ctx, ti, 646, y, { size: 9.8, family: 'mono', weight: active ? 700 : 500, color: active ? '#d1fae5' : 'rgba(212,227,247,0.65)' });
      D.text(ctx, `opt ${op} · min ${mn}`, 1206, y, { size: 9.6, family: 'mono', weight: active ? 700 : 500, color: active ? B : 'rgba(212,227,247,0.5)', align: 'right' });
    });
    D.text(ctx, `Önerilen kenet aralığı: ~${c.clampSpacing} mm (titreşim bölgesine göre çizimde doğrulanır)`, 638, 462, { size: 10.2, family: 'mono', color: 'rgba(206,224,246,0.55)' });
  }

  function update() {
    const c = compute(state);
    setRO(root, 'ro-od', `${fmtNum(c.OD, 1)} mm`);
    setRO(root, 'ro-count', `${c.count} tel`);
    setRO(root, 'ro-min', `${fmtNum(c.minR, 0)} mm (${c.minMult}×OD)`);
    setRO(root, 'ro-opt', `${fmtNum(c.optR, 0)} mm (${c.optMult}×OD)`);
    setRO(root, 'ro-clamp', `~${c.clampSpacing} mm*`);
    setRO(root, 'ro-rule', `${c.minMult}× / ${c.optMult}×OD`);
    draw();
  }
  bindRange(root, 'r-n22', state, 'n22', (v) => `${v} adet`, update);
  bindRange(root, 'r-n16', state, 'n16', (v) => `${v} adet`, update);
  bindRange(root, 'r-n8', state, 'n8', (v) => `${v} adet`, update);
  bindRange(root, 'r-fill', state, 'fill', (v) => `%${v}`, update);
  bindToggle(root, 'tg-coax', state, 'coax', update);
  bindToggle(root, 'tg-kap', state, 'kapton', update);
  update();
  return { destroy() { alive = false; cancelAnimationFrame(raf); } };
}
