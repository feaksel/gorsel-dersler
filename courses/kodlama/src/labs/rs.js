// Lab 04 — Reed-Solomon & GF(2⁸): cisim hesap makinesi + RS(255,223) hata/silinme onarımı
import * as D from '../engine/draw.js';
import { bitRow, bitCell, clamp, withAlpha, roundRect, text, TAU, pulse, flowDots, qbez } from '../engine/code-vis.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';
import { GF_EXP, GF_LOG, gfMul, gfDiv, gfInv, gfPow, hex2, rsGenerator } from './cores/gf256.js';
import { rsEncode, rsDecodeErrors, rsDecodeErasures, rsSyndromes, pseudoRandomBytes } from './cores/rs.js';

const NSYM = 32, K = 223, N = 255;

function computeBlock(seed, mode, count) {
  const msg = pseudoRandomBytes(K, seed * 101 + 7);
  const cw = rsEncode(msg, NSYM);
  // deterministik hata/silinme konumları
  let s = seed * 7919 + 13;
  const rnd = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  const positions = [];
  const maxC = mode === 'err' ? 20 : 36;
  const cnt = Math.min(count, maxC);
  while (positions.length < cnt) {
    const p = Math.floor(rnd() * N);
    if (!positions.includes(p)) positions.push(p);
  }
  positions.sort((a, b) => a - b);
  const rx = cw.slice();
  const magnitudes = {};
  for (const p of positions) {
    magnitudes[p] = Math.max(1, Math.floor(rnd() * 255));
    rx[p] ^= magnitudes[p];
  }
  let res;
  if (mode === 'era') res = rsDecodeErasures(rx, positions, NSYM, N);
  else res = rsDecodeErrors(rx, NSYM, N);
  const errorsAfter = res.corrected.reduce((a, b, i) => a + (b !== cw[i] ? 1 : 0), 0);
  return { msg, cw, rx, positions, magnitudes, res, errorsAfter, ok: res.ok && errorsAfter === 0 };
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Reed-Solomon ve GF(256) laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-mode', 'Çalışma modu', [{ v: 'calc', l: 'GF(256) hesap' }, { v: 'err', l: 'RS(255,223) hata düzeltme' }, { v: 'era', l: 'Silinme onarma' }], 'calc')}
      ${ctlSeg('seg-seed', 'Mesaj bloğu', [{ v: '1', l: 'Mesaj A' }, { v: '2', l: 'Mesaj B' }, { v: '3', l: 'Mesaj C' }], '1')}
      ${ctlSlider('r-a', 'Bayt A', 1, 255, 1, 0x57, (v) => `0x${hex2(v)} (${v})`)}
      ${ctlSlider('r-b', 'Bayt B', 1, 255, 1, 0x83, (v) => `0x${hex2(v)} (${v})`)}
      ${ctlSlider('r-cnt', 'Hata / silinme sayısı', 0, 36, 1, 8, (v) => `${v}`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-a', l: 'A / kapasite', big: true },
        { id: 'ro-b', l: 'B / sendrom' },
        { id: 'ro-op', l: 'İşlem / bulunan konum' },
        { id: 'ro-status', l: 'Durum', big: true },
        { id: 'ro-extra', l: 'Ek bilgi' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { mode: 'calc', seed: 1, a: 0x57, b: 0x83, cnt: 8 };
  let cache = { key: '', data: null };
  const sync = () => {
    const calc = state.mode === 'calc';
    ['r-a', 'r-b'].forEach((id) => { const el = root.querySelector(`#${id}`); if (el) el.disabled = !calc; });
    const cntEl = root.querySelector('#r-cnt'); if (cntEl) cntEl.disabled = calc;
    const seedEl = root.querySelector('#seg-seed'); if (seedEl) seedEl.style.opacity = calc ? '0.45' : '1';
    // moda göre kaydırıcı üst sınırı: hata modunda 20, silinmede 36
    if (cntEl) {
      const max = state.mode === 'err' ? 20 : 36;
      cntEl.max = String(max);
      if (state.cnt > max) {
        state.cnt = max; cntEl.value = String(max);
        const lbl = root.querySelector('[data-val="r-cnt"]'); if (lbl) lbl.textContent = String(max);
      }
    }
  };
  bindSeg(root, 'seg-mode', state, 'mode', () => {
    if (state.mode === 'err' && (state.cnt > 20 || state.cnt === 0)) state.cnt = state.cnt > 20 ? 16 : 8;
    if (state.mode === 'era' && state.cnt <= 20) state.cnt = 24;
    sync();
    const cntEl = root.querySelector('#r-cnt');
    if (cntEl) { cntEl.value = String(state.cnt); const lbl = root.querySelector('[data-val="r-cnt"]'); if (lbl) lbl.textContent = String(state.cnt); }
  });
  bindSeg(root, 'seg-seed', state, 'seed', () => sync(), Number);
  bindRange(root, 'r-a', state, 'a', (v) => `0x${hex2(v)} (${v})`, sync);
  bindRange(root, 'r-b', state, 'b', (v) => `0x${hex2(v)} (${v})`, sync);
  bindRange(root, 'r-cnt', state, 'cnt', (v) => `${v}`, sync);
  function syncSlider(id, val) {
    const el = root.querySelector(`#${id}`); if (!el) return;
    el.value = String(val);
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }
  sync();

  function blockData() {
    const key = `${state.mode}|${state.seed}|${state.cnt}`;
    if (cache.key !== key) cache = { key, data: computeBlock(state.seed, state.mode, state.cnt) };
    return cache.data;
  }

  function drawCalc(t) {
    const acc = '#fbbf24', cy = '#6ee7b7', vi = '#a78bfa', ro = '#fb7185';
    const a = state.a, b = state.b;
    const sum = a ^ b, prod = gfMul(a, b), inv = gfInv(a), la = GF_LOG[a], lb = GF_LOG[b];
    setRO(root, 'ro-a', `0x${hex2(a)} · α^${la}`);
    setRO(root, 'ro-b', `0x${hex2(b)} · α^${lb}`);
    setRO(root, 'ro-op', `a·b = 0x${hex2(prod)}`);
    setRO(root, 'ro-status', `a+b = 0x${hex2(sum)} (XOR)`);
    setRO(root, 'ro-extra', `a⁻¹ = α^${(255 - la) % 255} = 0x${hex2(inv)}`);

    // ---- Sol panel: baytlar ve işlemler ----
    const L = { x: 18, y: 14, w: 780, h: 492 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    text(ctx, 'GF(2⁸) — BAYTLAR VE POLİNOM ARİTMETİĞİ', L.x + 22, L.y + 28, { size: 11.5, family: 'mono', weight: 600, color: acc, ls: 1.3 });
    text(ctx, 'p(x) = x⁸ + x⁴ + x³ + x² + 1  (0x11D)  ·  α = 2', L.x + L.w - 22, L.y + 28, { size: 11.5, family: 'mono', color: 'rgba(214,228,246,0.66)', align: 'right' });
    const bitsOf = (v) => Array.from({ length: 8 }, (_, i) => (v >> (7 - i)) & 1);
    const rows = [
      { name: 'A', v: a, hex: hex2(a), col: cy, y: L.y + 72 },
      { name: 'B', v: b, hex: hex2(b), col: vi, y: L.y + 122 },
      { name: 'A⊕B', v: sum, hex: hex2(sum), col: '#e2e8f0', y: L.y + 190 },
      { name: 'A·B', v: prod, hex: hex2(prod), col: acc, y: L.y + 240 },
    ];
    rows.forEach((rw, ri) => {
      const y = rw.y;
      text(ctx, rw.name, L.x + 26, y + 19, { size: 12, family: 'mono', weight: 700, color: rw.col });
      text(ctx, `0x${rw.hex}`, L.x + 140, y + 19, { size: 12, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.76)', align: 'right' });
      bitRow(ctx, L.x + 156, y, bitsOf(rw.v), { cell: 27, gap: 4, color: rw.col, size: 13, r: 6, glow: ri >= 2 ? 8 : 4 });
    });
    // XOR vurgusu
    text(ctx, 'bit bit XOR (taşıma yok)', L.x + 156 + 8 * 31 + 16, L.y + 109, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.55)' });
    // Çarpma açıklaması
    text(ctx, `log₂: α^${la} · α^${lb} = α^${(la + lb) % 255} → 0x${hex2(prod)}`, L.x + 156, L.y + 296, { size: 11.6, family: 'mono', weight: 600, color: withAlpha(acc, 0.92) });
    text(ctx, 'log(a) + log(b) mod 255, sonra üstel tablosundan oku', L.x + 156, L.y + 316, { size: 10.6, family: 'body', color: 'rgba(214,228,246,0.58)' });
    // α çemberi
    const cx = L.x + 250, cyc = L.y + 400, rad = 64;
    D.circle(ctx, cx, cyc, rad, { stroke: 'rgba(255,255,255,0.14)', lw: 1.4 });
    D.circle(ctx, cx, cyc, rad - 16, { stroke: 'rgba(255,255,255,0.06)', lw: 1 });
    const ang = (e) => -Math.PI / 2 + (e / 255) * TAU;
    for (let e = 0; e < 255; e += 5) {
      const x1 = cx + Math.cos(ang(e)) * (rad - 4), y1 = cyc + Math.sin(ang(e)) * (rad - 4);
      const x2 = cx + Math.cos(ang(e)) * (rad + 3), y2 = cyc + Math.sin(ang(e)) * (rad + 3);
      D.line(ctx, x1, y1, x2, y2, { color: 'rgba(255,255,255,0.16)', lw: 1 });
    }
    const point = (e, col, label, rr = 5) => {
      const x = cx + Math.cos(ang(e)) * rad, y = cyc + Math.sin(ang(e)) * rad;
      D.glowDot(ctx, x, y, rr, col, 14, 1);
      text(ctx, label, x + Math.cos(ang(e)) * 16, y + Math.sin(ang(e)) * 16, { size: 9.4, family: 'mono', weight: 600, color: col, align: 'center', baseline: 'middle' });
    };
    point(0, 'rgba(255,255,255,0.6)', 'α⁰=1');
    point(la, cy, `A`);
    point(lb, vi, `B`);
    point((la + lb) % 255, acc, 'A·B', 6);
    // yaylar A→B→A·B animasyonlu
    const drawArc = (e0, e1, col) => {
      const span = ((e1 - e0) % 255 + 255) % 255;
      ctx.save(); ctx.strokeStyle = withAlpha(col, 0.45); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cyc, rad, ang(e0), ang(e0 + Math.max(0.02, span))); ctx.stroke(); ctx.restore();
    };
    drawArc(la, (la + lb) % 255, acc);
    flowDots(ctx, (s) => [cx + Math.cos(ang(la + ((la + lb) % 255 - la + 255) % 255 * s)) * rad, cyc + Math.sin(ang(la + ((la + lb) % 255 - la + 255) % 255 * s)) * rad], t, { count: 3, speed: 0.35, color: '#fff', r: 2.6 });
    text(ctx, 'α çarpma çemberi (üsler mod 255)', cx, cyc + rad + 26, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.52)', align: 'center' });
    // Sağ alt: toplamsal ters / çarpımsal ters kutusu
    const ix = L.x + 420, iy = L.y + 344;
    D.panel(ctx, ix, iy, 336, 84, { fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(cy, 0.22), r: 12 });
    text(ctx, 'ÇARPIMSAL TERS', ix + 14, iy + 22, { size: 9.8, family: 'mono', weight: 600, color: withAlpha(cy, 0.8), ls: 1.1 });
    text(ctx, `A⁻¹ = A²⁵⁴ = α^${(255 - la) % 255} = 0x${hex2(inv)}`, ix + 14, iy + 46, { size: 12.4, family: 'mono', weight: 600, color: '#f3f8ff' });
    text(ctx, `0x${hex2(a)} · 0x${hex2(inv)} = 0x${hex2(gfMul(a, inv))}`, ix + 14, iy + 67, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.62)' });

    // ---- Sağ panel: log/exp tablosu ----
    const R = { x: 812, y: 14, w: 450, h: 492 };
    D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    text(ctx, 'ÜSTEL TABLOSU α^k (k = 0…15)', R.x + 20, R.y + 28, { size: 11.2, family: 'mono', weight: 600, color: cy, ls: 1.2 });
    const activeExps = new Set([la, lb, (la + lb) % 255]);
    for (let e = 0; e < 16; e++) {
      const col = e % 4, row = Math.floor(e / 4);
      const bx = R.x + 20 + col * 102, by = R.y + 44 + row * 42;
      const on = activeExps.has(e);
      D.roundRect(ctx, bx, by, 94, 34, 8);
      ctx.fillStyle = on ? withAlpha(acc, 0.16) : 'rgba(255,255,255,0.03)'; ctx.fill();
      ctx.strokeStyle = on ? withAlpha(acc, 0.55) : 'rgba(255,255,255,0.07)'; ctx.lineWidth = 1; ctx.stroke();
      text(ctx, `k=${e}`, bx + 8, by + 14, { size: 8.8, family: 'mono', color: 'rgba(214,228,246,0.5)' });
      text(ctx, `0x${hex2(GF_EXP[e])}`, bx + 8, by + 28, { size: 12, family: 'mono', weight: 700, color: on ? acc : '#eef4fd' });
      text(ctx, String(GF_EXP[e]), bx + 86, by + 26, { size: 9.6, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'right' });
    }
    // log/exp kaydırmalı pencere
    text(ctx, 'LOG TABLOSU — A, B, A·B ÇEVRESİ', R.x + 20, R.y + 238, { size: 11.2, family: 'mono', weight: 600, color: vi, ls: 1.2 });
    const exps = [la, lb, (la + lb) % 255];
    for (let row = 0; row < 3; row++) {
      const e = exps[row];
      const y = R.y + 256 + row * 38;
      D.roundRect(ctx, R.x + 20, y, R.w - 40, 30, 8); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill();
      ctx.strokeStyle = withAlpha([cy, vi, acc][row], 0.3); ctx.lineWidth = 1; ctx.stroke();
      text(ctx, ['A', 'B', 'A·B'][row], R.x + 32, y + 20, { size: 10.4, family: 'mono', weight: 700, color: [cy, vi, acc][row] });
      text(ctx, `α^${e} = 0x${hex2(GF_EXP[e])}`, R.x + 74, y + 20, { size: 11.8, family: 'mono', weight: 600, color: '#f3f8ff' });
      text(ctx, `log = ${e}`, R.x + R.w - 32, y + 20, { size: 11.4, family: 'mono', color: 'rgba(214,228,246,0.68)', align: 'right' });
    }
    // Bilgi kartı
    D.roundRect(ctx, R.x + 20, R.y + 384, R.w - 40, 88, 12);
    ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.stroke();
    D.paragraph(ctx, 'Toplama = XOR; her eleman kendisinin tersidir (a⊕a=0). Çarpma = polinom çarpımı mod 0x11D. α = 2 ilkel elemanı 255 sıfırdan farklı elemanı gezer: α²⁵⁵ = 1. AES’in 0x11B polinomu ilkel değildir; karıştırmayın.', R.x + 32, R.y + 402, R.w - 64, { size: 11.2, family: 'body', weight: 500, color: 'rgba(214,228,246,0.72)', lh: 1.46, maxLines: 4 });
  }

  function drawBlock(t) {
    const acc = '#fbbf24', cy = '#6ee7b7', vi = '#a78bfa', ro = '#fb7185';
    const d = blockData();
    const isEra = state.mode === 'era';
    const cap = isEra ? NSYM : 16;
    setRO(root, 'ro-a', isEra ? `Silinme: ${d.positions.length} / 32` : `Hata: ${d.positions.length} / 16`);
    setRO(root, 'ro-b', `Sendrom: ${d.res.syndromes.filter((x) => x !== 0).length} / 32 sıfır dışı`);
    setRO(root, 'ro-op', isEra ? `Çözüm: ${d.res.ok ? d.res.magnitudes.length : '—'} konum` : `Hata bulucu derecesi: ${d.res.lambda ? d.res.lambda.length - 1 : '—'}`);
    setRO(root, 'ro-status', d.ok ? 'Blok onarıldı ✓' : (isEra ? 'Kapasite aşıldı (silinme > 32)' : 'Çözülemedi / yanlış'));
    setRO(root, 'ro-extra', d.ok ? `Kalan bayt hatası: 0` : `Kalan bayt hatası: ${d.errorsAfter}`);

    // ---- Sol: 255 baytlık blok ----
    const L = { x: 18, y: 14, w: 864, h: 492 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    text(ctx, isEra ? 'RS(255,223) — SİLİNME ONARMA (BİLİNEN KONUMLAR)' : 'RS(255,223) — BERLEKAMP-MASSEY · CHIEN · FORNEY', L.x + 22, L.y + 28, { size: 11.5, family: 'mono', weight: 600, color: acc, ls: 1.25 });
    text(ctx, `223 bilgi + 32 parite · t=16 hata / 32 silinme · oran 223/255 ≈ 0.875`, L.x + L.w - 22, L.y + 28, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.62)', align: 'right' });
    // 255 hücre: 17 sütun × 15 satır
    const cols = 17, cell = 21, gap = 3, gx = L.x + 26, gy = L.y + 58;
    const posSet = new Set(d.positions);
    const correctedSet = new Set();
    if (d.ok) {
      if (isEra) d.positions.forEach((p) => correctedSet.add(p));
      else (d.res.errorPositions || []).forEach((p) => correctedSet.add(p));
    }
    // Chien tarama imleci
    const scanIdx = Math.floor((t * 42) % 255);
    const useScan = !isEra;
    for (let i = 0; i < N; i++) {
      const c = i % cols, rw = Math.floor(i / cols);
      const x = gx + c * (cell + gap), y = gy + rw * (cell + gap);
      const isParity = i >= K;
      const isPos = posSet.has(i);
      const isCorr = correctedSet.has(i);
      const isScan = useScan && Math.abs(scanIdx - i) < 2;
      let col = isParity ? '#5ad7e8' : '#2f6f63';
      let fillA = 0.22 + (d.cw[i] / 255) * 0.35;
      if (isParity) fillA = 0.25 + (d.cw[i] / 255) * 0.4;
      if (isPos) col = isEra ? vi : ro;
      D.roundRect(ctx, x, y, cell, cell, 4);
      ctx.fillStyle = withAlpha(col, isPos ? 0.55 : fillA); ctx.fill();
      if (isScan) { ctx.strokeStyle = withAlpha(acc, 0.95); ctx.lineWidth = 1.8; ctx.stroke(); }
      else if (isCorr) { ctx.strokeStyle = withAlpha(cy, 0.9); ctx.lineWidth = 1.2; ctx.stroke(); }
      if (isPos) {
        const pul = pulse(t, 5, i * 0.4);
        text(ctx, isEra ? '?' : '×', x + cell / 2, y + cell / 2 + 1, { size: 12, family: 'mono', weight: 700, color: '#fff', align: 'center', baseline: 'middle', alpha: 0.75 + 0.25 * pul });
        if (isCorr) D.glowDot(ctx, x + cell - 3, y + 3, 2.2, cy, 8, 0.95);
      }
    }
    // lejant
    const lgY = gy + 15 * (cell + gap) + 18;
    [['Bilgi baytı (0–222)', '#2f6f63'], ['Parite (223–254)', '#5ad7e8'], [isEra ? 'Silinme — konum bilinir' : 'Hata — konum bilinmez', isEra ? vi : ro], ...(d.ok ? [['Onarılan hücre', cy]] : [])].forEach(([l, c], i) => {
      const lx = L.x + 26 + i * 186;
      D.roundRect(ctx, lx, lgY - 9, 12, 12, 3); ctx.fillStyle = withAlpha(c, 0.75); ctx.fill();
      text(ctx, l, lx + 18, lgY + 1, { size: 10.3, family: 'mono', color: 'rgba(214,228,246,0.7)' });
    });

    // Sağ taraf: pipeline + özet
    const Px = L.x + 470, Py = L.y + 56;
    const steps = isEra
      ? [
        { n: '1', t: 'SENDROM', d: 'S_i = r(α^i), i=0…31', ok: d.res.syndromes.some((x) => x !== 0) },
        { n: '2', t: 'KONUM → ÜS', d: 'X_j = α^(254−p_j)', ok: d.positions.length <= NSYM },
        { n: '3', t: 'DOĞRUSAL ÇÖZÜM', d: 'S_i = Σ e_j X_j^i (Gauss, GF(256))', ok: d.res.solvable },
        { n: '4', t: 'ONARIM', d: 'r_p ⊕= e_j · sendromu doğrula', ok: d.ok },
      ]
      : [
        { n: '1', t: 'SENDROM', d: 'S_i = r(α^i) — hata varsa sıfır dışı', ok: d.res.syndromes.some((x) => x !== 0) },
        { n: '2', t: 'BERLEKAMP-MASSEY', d: 'Λ(x) hata bulucu polinom (LFSR)', ok: !!d.res.lambda && d.res.lambda.length > 1 },
        { n: '3', t: 'CHIEN ARAMASI', d: 'Λ(X⁻¹)=0 kökleri → hata konumları', ok: d.res.steps ? d.res.steps.chien.length > 0 : false },
        { n: '4', t: 'FORNEY', d: 'e = X·Ω(X⁻¹)/Λ′(X⁻¹) → sembolü düzelt', ok: d.ok },
      ];
    const activeStep = Math.floor((t * 0.9) % steps.length);
    steps.forEach((st, i) => {
      const y = Py + i * 62;
      const on = i === activeStep;
      D.roundRect(ctx, Px, y, 344, 52, 11);
      ctx.fillStyle = on ? withAlpha(i === steps.length - 1 && d.ok ? cy : acc, 0.12) : 'rgba(255,255,255,0.03)'; ctx.fill();
      ctx.strokeStyle = on ? withAlpha(i === steps.length - 1 && d.ok ? cy : acc, 0.5) : 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
      D.circle(ctx, Px + 20, y + 26, 11, { fill: withAlpha(acc, 0.18), stroke: withAlpha(acc, 0.6), lw: 1.2 });
      text(ctx, st.n, Px + 20, y + 27, { size: 11.4, family: 'mono', weight: 700, color: acc, align: 'center', baseline: 'middle' });
      text(ctx, st.t, Px + 40, y + 19, { size: 10.8, family: 'mono', weight: 700, color: on ? '#f5f9ff' : 'rgba(222,234,248,0.82)', ls: 0.6 });
      text(ctx, st.d, Px + 40, y + 36, { size: 9.8, family: 'body', color: 'rgba(214,228,246,0.62)' });
      if (i < steps.length - 1) D.arrow(ctx, Px + 20, y + 40, Px + 20, y + 61, { color: withAlpha(acc, 0.35), lw: 1.3, head: 6 });
      if (on) flowDots(ctx, (s) => [Px + 20, y + 40 + s * 22], t, { count: 2, speed: 0.7, color: acc, r: 2.4 });
    });
    // Sonuç kutusu
    const bx = Px, by = Py + 4 * 62 + 4, bw = 344, bh = 82;
    const okCol = d.ok ? cy : ro;
    D.roundRect(ctx, bx, by, bw, bh, 12);
    ctx.fillStyle = withAlpha(okCol, 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(okCol, 0.45); ctx.lineWidth = 1.3; ctx.stroke();
    if (d.ok) {
      text(ctx, isEra ? `${d.res.magnitudes.length} silinme onarıldı ✓` : `${d.res.errorPositions.length} hata düzeltildi ✓`, bx + 16, by + 28, { size: 15, family: 'display', weight: 600, color: okCol });
      text(ctx, isEra ? '2t = 32 silinme kapasitesi kullanıldı; sendromlar sıfırlandı.' : `t = 16 hata kapasitesi içinde; ${d.positions.length} hata bulundu, sendromlar sıfırlandı.`, bx + 16, by + 50, { size: 10.6, family: 'body', color: 'rgba(220,234,248,0.75)', maxWidth: bw - 32 });
      text(ctx, `Düzeltilen konumlar: ${(isEra ? d.positions : d.res.errorPositions).slice(0, 8).join(', ')}${(isEra ? d.positions : d.res.errorPositions).length > 8 ? '…' : ''}`, bx + 16, by + 68, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.62)' });
    } else {
      text(ctx, isEra ? 'Kapasite aşıldı — onarılamadı ✗' : `Çözülemedi / yanlış ✗ (${d.positions.length} hata > t=16)`, bx + 16, by + 28, { size: 14.2, family: 'display', weight: 600, color: ro });
      text(ctx, isEra ? '33 ve üzeri silinmeyi 32 denklem belirleyemez: denklem sistemi tekil kalır, sendromlar sıfırlanmaz.' : 't = 16 üzerindeki hata desenlerinde BM yanlış konum üretebilir ya da adım başarısız olur; kalan hatalar görülür.', bx + 16, by + 56, { size: 10.4, family: 'body', color: 'rgba(220,234,248,0.75)', maxWidth: bw - 32 });
      text(ctx, `Kalan bayt farkı: ${d.errorsAfter} — Reed-Solomon listesi değil, sınırlı mesafe kodudur.`, bx + 16, by + 76, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.62)' });
    }

    // ---- Sağ panel: hex özet + formül ----
    const R = { x: 896, y: 14, w: 366, h: 492 };
    D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    text(ctx, 'BAYT DÜZEYİNDE ÖZET', R.x + 20, R.y + 28, { size: 11.2, family: 'mono', weight: 600, color: cy, ls: 1.2 });
    text(ctx, 'Blok başı (ilk 12 bayt)', R.x + 20, R.y + 56, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.5)' });
    // ham 12 bayt hex hücreleri
    const showN = 12;
    for (let i = 0; i < showN; i++) {
      const col = i % 6, row = Math.floor(i / 6);
      const x = R.x + 20 + col * 54, y = R.y + 66 + row * 32;
      const isErr = posSet.has(i);
      const isCorr = correctedSet.has(i);
      D.roundRect(ctx, x, y, 48, 24, 6);
      ctx.fillStyle = withAlpha(isErr ? (isEra ? vi : ro) : cy, isErr ? 0.22 : 0.07); ctx.fill();
      ctx.strokeStyle = withAlpha(isErr ? (isEra ? vi : ro) : cy, isCorr ? 0.8 : 0.25); ctx.lineWidth = 1; ctx.stroke();
      text(ctx, hex2(d.ok ? d.res.corrected[i] : d.rx[i]), x + 24, y + 16, { size: 11.2, family: 'mono', weight: 600, color: isErr ? '#fff' : '#e8f2fc', align: 'center' });
    }
    text(ctx, 'Gönderilen ↔ alınan farkı', R.x + 20, R.y + 142, { size: 9.8, family: 'mono', color: 'rgba(214,228,246,0.5)' });
    // farklı bayt sayısı
    const diff = d.rx.reduce((a, b, i) => a + (b !== d.cw[i] ? 1 : 0), 0);
    text(ctx, `${diff} bayt bozuk gönderildi`, R.x + 20, R.y + 164, { size: 12, family: 'mono', weight: 600, color: diff ? acc : cy });
    text(ctx, `Oransal bozulma: ${fmtNum((diff / 255) * 100, 1)}% bayt`, R.x + 20, R.y + 184, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.62)' });
    D.line(ctx, R.x + 20, R.y + 202, R.x + R.w - 20, R.y + 202, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    text(ctx, 'NEDEN ÇALIŞIR?', R.x + 20, R.y + 226, { size: 10.4, family: 'mono', weight: 600, color: acc, ls: 1.1 });
    D.paragraph(ctx, 'RS(255,223), GF(256) üzerinde 33 minimum mesafeli bir MDS kodudur: n−k+1 = 33. 2t = 32 parite sembolü t = 16 hatayı ya da 2t = 32 bilinen silinmeyi onarır; ikisi karışırsa 2e + s ≤ 32 koşulu geçerlidir.', R.x + 20, R.y + 246, R.w - 40, { size: 11.4, family: 'body', weight: 500, color: 'rgba(214,228,246,0.74)', lh: 1.52, maxLines: 5 });
    text(ctx, 'g(x) = Πⱼ₌₀³¹ (x − αʲ)', R.x + 20, R.y + 340, { size: 12.4, family: 'mono', weight: 600, color: '#f3f8ff' });
    D.paragraph(ctx, 'Üretici polinom 32 köke sahiptir; geçerli her kod kelimesi bu köklerde sıfır verir. Sendromların sıfırdan sapması hatanın parmak izidir.', R.x + 20, R.y + 362, R.w - 40, { size: 11, family: 'body', weight: 500, color: 'rgba(214,228,246,0.66)', lh: 1.5, maxLines: 4 });
    // alt bilgi: CD/DVD
    D.roundRect(ctx, R.x + 20, R.y + 420, R.w - 40, 54, 10);
    ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = withAlpha(vi, 0.25); ctx.lineWidth = 1; ctx.stroke();
    D.paragraph(ctx, 'CD: CIRC (32,28)+(28,24) · DVD: (208,192)×(182,172) · QR: GF(256) RS · Voyager: RS(255,223)', R.x + 30, R.y + 436, R.w - 60, { size: 10, family: 'mono', weight: 500, color: 'rgba(214,228,246,0.68)', lh: 1.45, maxLines: 2 });
  }

  function draw(t) {
    prepare();
    labBg(ctx, '#fbbf24', '#6ee7b7');
    if (state.mode === 'calc') drawCalc(t); else drawBlock(t);
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw(Math.max(0, (now - t0) / 1000)); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
