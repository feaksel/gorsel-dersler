// Lab 01 — Hamming Kodlayıcı & Sendrom Düzeltici
import * as D from '../engine/draw.js';
import { bitRow, bitCell, drawMatrix, clamp, withAlpha, roundRect, text, TAU, pulse, flowDots, qbez } from '../engine/code-vis.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';
import { hamming74Encode, hamming74Decode, hamming84Encode, hamming84Decode, H74_H } from './cores/hamming.js';

const PC = ['#5ad7e8', '#a78bfa', '#fbbf24', '#fb7185'];

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Hamming kodlayıcı ve sendrom düzeltme laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-mode', 'Kod türü', [{ v: '74', l: 'Hamming(7,4)' }, { v: '84', l: 'Genişletilmiş (8,4) SECDED' }], '74')}
      ${ctlSeg('seg-d1', 'Veri d₁', [{ v: '0', l: '0' }, { v: '1', l: '1' }], '1')}
      ${ctlSeg('seg-d2', 'Veri d₂', [{ v: '0', l: '0' }, { v: '1', l: '1' }], '0')}
      ${ctlSeg('seg-d3', 'Veri d₃', [{ v: '0', l: '0' }, { v: '1', l: '1' }], '1')}
      ${ctlSeg('seg-d4', 'Veri d₄', [{ v: '0', l: '0' }, { v: '1', l: '1' }], '1')}
      ${ctlSlider('r-e1', '1. hata konumu (0 = yok)', 0, 8, 1, 5, (v) => (Number(v) === 0 ? 'yok' : `${v}. bit`))}
      ${ctlSlider('r-e2', '2. hata (yalnız SECDED)', 0, 8, 1, 0, (v) => (Number(v) === 0 ? 'yok' : `${v}. bit`))}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-cw', l: 'Kod kelimesi', big: true },
        { id: 'ro-syn', l: 'Sendrom (s₁s₂s₄)' },
        { id: 'ro-pos', l: 'Sendrom değeri → konum' },
        { id: 'ro-status', l: 'Düzeltme durumu', big: true },
        { id: 'ro-data', l: 'Kurtarılan veri' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { mode: '74', d: [1, 0, 1, 1], e1: 5, e2: 0 };
  bindSeg(root, 'seg-mode', state, 'mode', () => sync());
  ['d1', 'd2', 'd3', 'd4'].forEach((id, i) => bindSeg(root, `seg-${id}`, state, `__d${i}`, () => sync(), Number));
  // bindSeg state[key] = parse(...) → elle data'ya taşı
  ['d1', 'd2', 'd3', 'd4'].forEach((id, i) => {
    const wrap = root.querySelector(`#seg-${id}`);
    wrap.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-v]');
      if (btn) { state.d[i] = Number(btn.dataset.v); }
    });
  });
  bindRange(root, 'r-e1', state, 'e1', (v) => (Number(v) === 0 ? 'yok' : `${v}. bit`), () => sync());
  bindRange(root, 'r-e2', state, 'e2', (v) => (Number(v) === 0 ? 'yok' : `${v}. bit`), () => sync());
  const e2Input = root.querySelector('#r-e2');
  function sync() { if (e2Input) e2Input.disabled = state.mode !== '84'; }

  function compute() {
    const ext = state.mode === '84';
    const cw = ext ? hamming84Encode(state.d) : hamming74Encode(state.d);
    const rx = cw.slice();
    const n = cw.length;
    const errors = [];
    if (state.e1 > 0 && state.e1 <= n) { rx[state.e1 - 1] ^= 1; errors.push(state.e1 - 1); }
    if (ext && state.e2 > 0 && state.e2 <= n && state.e2 !== state.e1) { rx[state.e2 - 1] ^= 1; errors.push(state.e2 - 1); }
    if (!ext) {
      const dec = hamming74Decode(rx);
      const syn = dec.syndrome;
      const text = errors.length === 0
        ? (syn.value === 0 ? 'Hata yok — kelime geçerli' : 'Düzeltildi ✓')
        : (dec.data.join('') === state.d.join('') ? 'Tek hata düzeltildi ✓' : 'Yanlış düzeltme!');
      return { ext, cw, rx, errors, dec, syn, statusText: text, p: [cw[0], cw[1], cw[3]], p0: ext ? cw[7] : null };
    }
    const dec = hamming84Decode(rx);
    let statusText = 'Hata yok ✓';
    if (errors.length === 2) statusText = 'Çift hata sezildi — düzeltilemez';
    else if (errors.length === 1) statusText = 'Tek hata düzeltildi ✓';
    return { ext, cw, rx, errors, dec, syn: dec.syndrome, statusText, p: [cw[0], cw[1], cw[3]], p0: cw[7] };
  }

  function draw(t) {
    prepare();
    labBg(ctx, '#6ee7b7', '#5ad7e8');
    const r = compute();
    const acc = '#6ee7b7', cy = '#5ad7e8', am = '#fbbf24', ro = '#fb7185';
    // Okuma değerleri
    setRO(root, 'ro-cw', r.cw.join(''));
    setRO(root, 'ro-syn', `${r.syn.s1}${r.syn.s2}${r.syn.s4} = ${r.syn.value}`);
    setRO(root, 'ro-pos', r.ext && r.dec.kind === 'double' ? 'sezildi (konum yok)' : (r.syn.value ? `${r.syn.value}. bit` : 'hata yok'));
    setRO(root, 'ro-status', r.statusText);
    setRO(root, 'ro-data', r.dec.data.join(''));

    // ================= SOL PANEL =================
    const L = { x: 22, y: 18, w: 790, h: 484 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    text(ctx, 'HAMMING KODLAYICI & SENDROM DÜZELTİCİ', L.x + 22, L.y + 28, { size: 11.5, family: 'mono', weight: 600, color: acc, ls: 1.3 });
    text(ctx, r.ext ? 'Genişletilmiş (8,4): üç çiftlik denetimi + bir genel çiftlik biti' : 'Hamming(7,4): 4 veri + 3 denetim = kusursuz tek hata düzeltme', L.x + L.w - 22, L.y + 28, { size: 11.5, family: 'body', color: 'rgba(214,228,246,0.62)', align: 'right' });

    // Veri bitleri (üst satır)
    const n = r.cw.length;
    const cwCell = 46, cwGap = 10, cwX = L.x + 36, cwY = L.y + 268;
    const dataPositions = [2, 4, 5, 6];
    const dataCenters = [];
    D.text(ctx, 'VERİ BİTLERİ', L.x + 36, L.y + 66, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.5)', ls: 1.2 });
    const dCell = 48, dGap = 70, dX = L.x + 52, dY = L.y + 86;
    for (let i = 0; i < 4; i++) {
      const x = dX + i * (dCell + dGap);
      const target = cwX + dataPositions[i] * (cwCell + cwGap) + cwCell / 2;
      // bağlantı eğrisi (veri → kod kelimesindeki D konumu)
      ctx.save(); ctx.strokeStyle = withAlpha(acc, 0.28); ctx.lineWidth = 1.5; ctx.setLineDash([4, 6]);
      ctx.beginPath(); ctx.moveTo(x + dCell / 2, dY + dCell);
      ctx.bezierCurveTo(x + dCell / 2, dY + 110, target, dY + 70, target, cwY); ctx.stroke(); ctx.restore();
      flowDots(ctx, (s) => {
        const bx = x + dCell / 2, by = dY + dCell, ex = target, ey = cwY;
        const c1x = bx, c1y = by + 110, c2x = ex, c2y = ey - 70;
        const m = 1 - s;
        return [m * m * m * bx + 3 * m * m * s * c1x + 3 * m * s * s * c2x + s * s * s * ex,
          m * m * m * by + 3 * m * m * s * c1y + 3 * m * s * s * c2y + s * s * s * ey];
      }, t, { count: 2, speed: 0.35, color: acc, r: 3, offset: i * 0.21 });
      bitCell(ctx, x, dY, dCell, dCell, state.d[i], { color: acc, glow: 10, label: `d${['₁', '₂', '₃', '₄'][i]}`, labelColor: withAlpha(acc, 0.85), size: 23, labelSize: 12, r: 11 });
      dataCenters.push({ x: x + dCell / 2, y: dY + dCell / 2 });
    }

    // Parite denklemleri (sağ üst)
    const eqX = L.x + 500, eqY = L.y + 86;
    const eqs = [
      { name: 'p₁', color: PC[0], expr: `d₁⊕d₂⊕d₄ = ${state.d[0]}⊕${state.d[1]}⊕${state.d[3]} = ${r.p[0]}`, bits: [0, 1, 3] },
      { name: 'p₂', color: PC[1], expr: `d₁⊕d₃⊕d₄ = ${state.d[0]}⊕${state.d[2]}⊕${state.d[3]} = ${r.p[1]}`, bits: [0, 2, 3] },
      { name: 'p₄', color: PC[2], expr: `d₂⊕d₃⊕d₄ = ${state.d[1]}⊕${state.d[2]}⊕${state.d[3]} = ${r.p[2]}`, bits: [1, 2, 3] },
    ];
    if (r.ext) eqs.push({ name: 'p₀', color: PC[3], expr: `p₁⊕p₂⊕d₁⊕p₄⊕d₂⊕d₃⊕d₄ = ${r.p0}`, bits: [0, 1, 2, 3] });
    const scanIdx = Math.floor((t * 0.55) % eqs.length);
    eqs.forEach((eq, i) => {
      const y = eqY + i * 36;
      const on = i === scanIdx;
      D.roundRect(ctx, eqX - 12, y - 19, 282, 30, 9);
      ctx.fillStyle = on ? withAlpha(eq.color, 0.12) : 'rgba(255,255,255,0.025)'; ctx.fill();
      ctx.strokeStyle = on ? withAlpha(eq.color, 0.5) : 'rgba(255,255,255,0.07)'; ctx.lineWidth = 1; ctx.stroke();
      text(ctx, eq.name, eqX, y + 1, { size: 14, family: 'mono', weight: 700, color: eq.color });
      text(ctx, eq.expr, eqX + 34, y + 1, { size: 11.4, family: 'mono', weight: 500, color: on ? '#f5f9ff' : 'rgba(214,228,246,0.72)' });
      // Denklemden ilgili veri bitlerine küçük bağlantı noktaları (kısa çizgi)
      if (on) {
        eq.bits.forEach((bi) => {
          const dc = dataCenters[bi];
          ctx.save(); ctx.strokeStyle = withAlpha(eq.color, 0.32); ctx.lineWidth = 1.3;
          ctx.beginPath(); ctx.moveTo(eqX - 14, y); ctx.lineTo(dc.x + 26, dc.y + 30); ctx.stroke(); ctx.restore();
        });
      }
    });

    // Kod kelimesi (orta satır)
    D.text(ctx, r.ext ? 'KOD KELİMESİ — 8 BİT (4 VERİ + 4 DENETİM)' : 'KOD KELİMESİ — 7 BİT (4 VERİ + 3 DENETİM)', cwX, cwY - 24, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.5)', ls: 1.2 });
    const posLabels = ['P1', 'P2', 'D1', 'P4', 'D2', 'D3', 'D4', ...(r.ext ? ['P0'] : [])];
    const paritySet = new Set(r.ext ? [0, 1, 3, 7] : [0, 1, 3]);
    for (let i = 0; i < n; i++) {
      const x = cwX + i * (cwCell + cwGap);
      const isP = paritySet.has(i);
      const col = isP ? PC[[0, 1, 3, 7].indexOf(i)] : acc;
      const on = (i === 0 && Math.floor(t * 0.55) % eqs.length === 0) || (i === 1 && Math.floor(t * 0.55) % eqs.length === 1) || (i === 3 && Math.floor(t * 0.55) % eqs.length === 2) || (i === 7 && Math.floor(t * 0.55) % eqs.length === 3);
      bitCell(ctx, x, cwY, cwCell, cwCell, r.cw[i], {
        color: col, glow: on ? 16 : 6, fill: isP ? withAlpha(col, 0.18) : null, size: 22, label: posLabels[i],
        labelColor: withAlpha(col, 0.95), labelSize: 11.5, r: 11,
      });
      text(ctx, String(i + 1), x + cwCell / 2, cwY + cwCell + 30, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.42)', align: 'center' });
    }
    // Kod kelimesi açıklama satırı
    text(ctx, r.ext ? 'p₀ = tüm 7 bitin XOR’u (genel çiftlik) · d_min = 4' : 'P1,P2,P4 denetim; D1,D2,D3,D4 veri · d_min = 3', cwX, cwY + cwCell + 52, { size: 12, family: 'body', weight: 500, color: 'rgba(214,228,246,0.62)' });

    // Alınan kelime & düzeltme (alt şerit)
    const rxY = L.y + 414;
    const rxX = L.x + 36;
    D.line(ctx, L.x + 22, L.y + 382, L.x + L.w - 22, L.y + 382, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    const errSet = new Set(r.errors);
    text(ctx, 'ALINAN', rxX, rxY + 15, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.52)' });
    const small = 30, sgap = 6;
    const rxC = bitRow(ctx, rxX + 74, rxY, r.rx, { cell: small, gap: sgap, color: cy, error: errSet, size: 15, r: 7 });
    // Hata varsa sendrom ok işareti ve düzeltilmiş çıktı
    const synVal = r.syn.value;
    if (synVal >= 1 && synVal <= n && !(r.ext && r.dec.kind === 'double')) {
      const target = rxC[synVal - 1];
      // parlayan hedef çerçeve
      const pul = pulse(t, 4.5);
      D.roundRect(ctx, target.left - 4, target.top - 4, small + 8, small + 8, 9);
      ctx.strokeStyle = withAlpha(am, 0.5 + 0.5 * pul); ctx.lineWidth = 2; ctx.stroke();
      text(ctx, `konum ${synVal} düzeltiliyor`, target.x, target.top - 9, { size: 10, family: 'mono', weight: 600, color: am, align: 'center' });
    }
    // Düzeltilmiş kelime küçük
    const corr = r.dec.corrected || r.rx;
    const cx0 = rxX + 74 + n * (small + sgap) + 34;
    text(ctx, 'DÜZELTİLMİŞ', cx0, rxY + 15, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.52)' });
    bitRow(ctx, cx0, rxY + 24, corr, { cell: 26, gap: 5, color: r.statusText.includes('sezildi') || r.statusText.includes('Yanlış') ? ro : acc, size: 13, r: 6, alpha: 0.95 });
    // s1,s2,s4 mini
    const synX = rxX + 74 + n * (small + sgap) + 34 + corr.length * 31 + 18;
    text(ctx, 's₁ s₂ s₄', synX, rxY + 15, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.52)' });
    [r.syn.s1, r.syn.s2, r.syn.s4].forEach((b, i) => bitCell(ctx, synX + i * 26, rxY + 24, 22, 22, b, { color: b ? am : 'rgba(255,255,255,0.3)', size: 12, r: 6, glow: b ? 8 : 0 }));

    // ================= SAĞ PANEL =================
    const R = { x: 832, y: 18, w: 426, h: 484 };
    D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    text(ctx, 'PARİTE DENETİM MATRİSİ H', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: cy, ls: 1.3 });
    text(ctx, 'H·rᵀ = s', R.x + R.w - 22, R.y + 28, { size: 12, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.66)', align: 'right' });

    let H, rowLabels, colLabels;
    if (r.ext) {
      H = [...H74_H.map((row) => [...row, 0]), [1, 1, 1, 1, 1, 1, 1, 1]];
      rowLabels = ['s₁', 's₂', 's₄', 'tüm'];
      colLabels = ['1', '2', '3', '4', '5', '6', '7', '8'];
    } else {
      H = H74_H; rowLabels = ['s₁', 's₂', 's₄']; colLabels = ['1', '2', '3', '4', '5', '6', '7'];
    }
    const activePos = r.ext ? (r.dec.kind === 'single' ? r.dec.errorPos : 0) : (r.syn.value || 0);
    const hlCells = [];
    if (r.ext && r.errors.length) r.errors.forEach((e) => {
      for (let rr = 0; rr < H.length; rr++) if (H[rr][e]) hlCells.push([rr, e]);
    });
    else if (activePos >= 1) for (let rr = 0; rr < 3; rr++) if (H[rr][activePos - 1]) hlCells.push([rr, activePos - 1]);
    const activeCol = activePos >= 1 && activePos <= n ? activePos - 1 : -1;
    drawMatrix(ctx, R.x + 26, R.y + 76, H, {
      cell: 34, gap: 7, color: cy, hlCells, hlColor: r.errors.length ? ro : am, rowLabels, colLabels, labelSize: 11,
      activeCol, activeRow: -1, rowLabelW: 46, colLabelH: 18, size: 16, alpha: 1,
    });

    // Sendrom sonucu kutusu
    const bx = R.x + 22, by = R.y + 246, bw = R.w - 44;
    D.panel(ctx, bx, by, bw, 118, { fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(am, 0.28), r: 13 });
    text(ctx, 'SENDROM → HATA ADRESİ', bx + 14, by + 23, { size: 10.5, family: 'mono', weight: 600, color: am, ls: 1.2 });
    let verdict, vcol;
    if (r.ext) {
      if (r.dec.kind === 'none') { verdict = 'Sendrom 0, genel çiftlik sağlam → hata yok'; vcol = acc; }
      else if (r.dec.kind === 'single') { verdict = `Tek hata: konum ${r.dec.errorPos} → düzeltildi ✓`; vcol = acc; }
      else { verdict = 'Genel çiftlik bozuk, sendrom ≠ 0 → çift hata sezildi'; vcol = ro; }
    } else {
      verdict = synVal === 0 ? 'Sendrom 000 → hata yok, kelime geçerli' : `Sendrom ${r.syn.s1}${r.syn.s2}${r.syn.s4}₂ = ${synVal} → ${synVal}. bit bozuk, düzeltildi ✓`;
      vcol = synVal ? acc : 'rgba(214,228,246,0.7)';
    }
    text(ctx, verdict, bx + 14, by + 52, { size: synVal === 0 && !r.ext ? 13.2 : 13.4, family: 'body', weight: 600, color: vcol, maxWidth: bw - 28 });
    text(ctx, r.ext ? 'Kural: sendrom 0 + genel bozuk → p₀ bozuk; sendrom ≠ 0 + genel bozuk → tek hata; sendrom ≠ 0 + genel sağlam → çift hata (sezilir).' : 'Her sütun 1..7’nin ikili adresidir; 7 sütunun tümü farklı ve sıfırdan farklıdır.', bx + 14, by + 76, {
      size: 10.4, family: 'body', weight: 500, color: 'rgba(214,228,246,0.62)', maxWidth: bw - 28, // 2-3 satır için paragraph kullan
    });
    // Üstteki uzun açıklamayı paragraph ile yeniden yaz (taşmayı önle)
    D.roundRect(ctx, bx + 8, by + 62, bw - 16, 48, 8); ctx.fillStyle = 'rgba(5,10,20,0.72)'; ctx.fill();
    D.paragraph(ctx, r.ext
      ? 'Sendrom 0 + genel bozuk → p₀ bozuk. Sendrom ≠ 0 + genel bozuk → tek hata düzeltilir. Sendrom ≠ 0 + genel sağlam → çift hata sezilir (SECDED).'
      : 'Her sütun 1..7’nin ikili adresidir; 7 sütunun tümü farklı ve sıfırdan farklıdır. Bu yüzden kod kusursuzdur.',
      bx + 14, by + 74, bw - 28, { size: 10.6, family: 'body', weight: 500, color: 'rgba(214,228,246,0.7)', lh: 1.42, maxLines: 3 });

    // Alt bilgi: kusursuz kod / SECDED karşılaştırma
    const fy = R.y + 384;
    D.line(ctx, R.x + 22, fy, R.x + R.w - 22, fy, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    text(ctx, r.ext ? 'SECDED: tek hata düzelt + çift hata sez' : 'Kusursuz kod: 2ᵏ·(1+n) = 16·8 = 128 = 2⁷', R.x + 24, fy + 24, { size: 12.4, family: 'mono', weight: 600, color: acc });
    D.paragraph(ctx, r.ext
      ? 'Genel çiftlik biti en küçük mesafeyi 3’ten 4’e çıkarır. Sunucu ECC bellekleri (SECDED DIMM) bu kodu kullanır: rastgele tek bit düzeltilir, iki bit hata kesin sezilir.'
      : 'Küre paketleme sınırı eşitlikle sağlanır: 16 kod kelimesinin her birinin çevresindeki 1+7=8 kelime, 128 olası 7 bitlik kelimenin tamamını kaplar.',
      R.x + 24, fy + 44, R.w - 48, { size: 11.4, family: 'body', weight: 500, color: 'rgba(212,226,245,0.66)', lh: 1.48, maxLines: 3 });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw(Math.max(0, (now - t0) / 1000)); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
