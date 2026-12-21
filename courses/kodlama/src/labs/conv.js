// Lab 03 — Evrişimli Kod & Viterbi Çözücü
import * as D from '../engine/draw.js';
import { bitRow, bitCell, clamp, withAlpha, roundRect, text, TAU, pulse, flowDots } from '../engine/code-vis.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';
import { convEncode, viterbiDecode, freeDistance, buildTrellis, makeRng, genBits, stateMask } from './cores/conv.js';

const CONFIGS = {
  3: { K: 3, g1: 0o7, g2: 0o5, label: 'K=3 · (7,5)₈' },
  4: { K: 4, g1: 0o15, g2: 0o17, label: 'K=4 · (15,17)₈' },
  5: { K: 5, g1: 0o23, g2: 0o35, label: 'K=5 · (23,35)₈' },
};

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Evrişimli kod ve Viterbi çözücü laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-k', 'Kısıt uzunluğu K ve üreticiler', [{ v: '3', l: 'K=3 (7,5)₈' }, { v: '4', l: 'K=4 (15,17)₈' }, { v: '5', l: 'K=5 (23,35)₈' }], '3')}
      ${ctlSeg('seg-msg', 'Gönderilen 8 bit', [{ v: '10110100', l: '10110100' }, { v: '11001010', l: '11001010' }, { v: '00101101', l: '00101101' }], '10110100')}
      ${ctlSeg('seg-dec', 'Viterbi kararı', [{ v: 'soft', l: 'Yumuşak (LLR)' }, { v: 'hard', l: 'Sert (Hamming)' }], 'soft')}
      ${ctlSlider('r-snr', 'Kanal Eb/N₀', 0, 9, 0.5, 3.5, (v) => `${fmtNum(v, 1)} dB`)}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-k', l: 'K / durum sayısı' },
        { id: 'ro-dfree', l: 'Serbest mesafe d_free', big: true },
        { id: 'ro-chan', l: 'Kanaldaki bit hatası' },
        { id: 'ro-err', l: 'Çözüm sonrası bilgi hatası', big: true },
        { id: 'ro-status', l: 'Çerçeve' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { K: 3, msg: '10110100', dec: 'soft', snr: 3.5 };
  bindSeg(root, 'seg-k', state, 'K', () => sync(), Number);
  bindSeg(root, 'seg-msg', state, 'msg', () => sync());
  bindSeg(root, 'seg-dec', state, 'dec', () => sync());
  bindRange(root, 'r-snr', state, 'snr', (v) => `${fmtNum(v, 1)} dB`, () => sync());

  function hashSeed(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  function compute() {
    const cfg = CONFIGS[state.K];
    const { K, g1, g2 } = cfg;
    const msg = state.msg.split('').map(Number);
    const { coded, states } = convEncode(msg, K, g1, g2, { terminate: true });
    const gamma = Math.pow(10, state.snr / 10);
    const sigma = Math.sqrt(1 / gamma); // R=1/2 → σ² = 1/γ
    const rng = makeRng(hashSeed(`${state.K}|${state.msg}|${state.snr.toFixed(1)}`));
    const rxSoft = coded.map((b) => (b ? -1 : 1) + sigma * rng.gauss());
    const rxHard = rxSoft.map((v) => (v < 0 ? 1 : 0));
    const decSoft = viterbiDecode(rxSoft, K, g1, g2, { terminated: true, hard: false });
    const decHard = viterbiDecode(rxHard, K, g1, g2, { terminated: true, hard: true });
    const dec = state.dec === 'soft' ? decSoft : decHard;
    const decBits = dec.bits.slice(0, msg.length);
    const bitErrs = decBits.reduce((a, b, i) => a + (b !== msg[i] ? 1 : 0), 0);
    const chanErrs = rxHard.reduce((a, b, i) => a + (b !== coded[i] ? 1 : 0), 0);
    const dFree = freeDistance(K, g1, g2);
    const trellis = buildTrellis(K, g1, g2);
    const other = state.dec === 'soft' ? decHard : decSoft;
    const otherErrs = other.bits.slice(0, msg.length).reduce((a, b, i) => a + (b !== msg[i] ? 1 : 0), 0);
    return { cfg, K, g1, g2, msg, coded, states, rxSoft, rxHard, dec, decSoft, decHard, decBits, bitErrs, chanErrs, dFree, trellis, otherErrs };
  }

  function sync() { /* draw loop okur; okuma alanları çizimde güncellenir */ }

  function draw(t) {
    prepare();
    labBg(ctx, '#38bdf8', '#a78bfa');
    const r = compute();
    const acc = '#38bdf8', acc2 = '#a78bfa', mint = '#6ee7b7', am = '#fbbf24', ro = '#fb7185';
    setRO(root, 'ro-k', `K=${r.K} · ${r.K} → ${r.trellis.S} durum`);
    setRO(root, 'ro-dfree', `${r.dFree}`);
    setRO(root, 'ro-chan', `${r.chanErrs} / ${r.coded.length} bit`);
    setRO(root, 'ro-err', `${r.bitErrs} / ${r.msg.length} bit`);
    setRO(root, 'ro-status', r.bitErrs === 0 ? 'Kusursuz çözüldü ✓' : 'Hatalı çözüm');
    const L = Math.floor(r.coded.length / 2);

    // ================= PANEL A: KODLAYICI =================
    const A = { x: 18, y: 14, w: 1244, h: 178 };
    D.panel(ctx, A.x, A.y, A.w, A.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    text(ctx, 'KODLAYICI — KAYDIRMALI YAZMAÇ', A.x + 22, A.y + 26, { size: 11.5, family: 'mono', weight: 600, color: acc, ls: 1.3 });
    text(ctx, r.cfg.label, A.x + A.w - 22, A.y + 26, { size: 12, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.7)', align: 'right' });
    const stepIdx = Math.floor(t * 0.9) % L; // animasyon: hangi girdi biti işleniyor
    // girdi bitleri
    text(ctx, 'GİRDİ u', A.x + 24, A.y + 52, { size: 10, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.5)' });
    const msgCells = bitRow(ctx, A.x + 24, A.y + 62, r.msg, { cell: 28, gap: 5, color: mint, active: stepIdx, activeColor: am, size: 14, r: 7, glow: 10 });
    // yazmaç (K−1 bellek): animasyonlu içerik = states[stepIdx]
    const regX = A.x + 330, regY = A.y + 62, regCell = 34, regGap = 8;
    text(ctx, `BELLEK (K−1 = ${r.K - 1})`, regX, A.y + 52, { size: 10, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.5)' });
    const st = r.states[stepIdx] || 0;
    for (let i = 0; i < r.K - 1; i++) {
      const bit = (st >> (r.K - 2 - i)) & 1;
      bitCell(ctx, regX + i * (regCell + regGap), regY, regCell, regCell, bit, { color: acc2, glow: 8, size: 15, r: 8 });
    }
    // g1, g2 toplayıcılar
    const tapX = regX + (r.K - 1) * (regCell + regGap) + 34;
    const bits1 = genBits(r.g1, r.K), bits2 = genBits(r.g2, r.K);
    const uNow = r.msg[stepIdx];
    const outNow = [r.coded[2 * stepIdx], r.coded[2 * stepIdx + 1]];
    [{ y: A.y + 70, g: r.g1, out: outNow[0], col: acc, name: 'g₁' }, { y: A.y + 118, g: r.g2, out: outNow[1], col: acc2, name: 'g₂' }].forEach((row, ri) => {
      // bağlantı çizgileri: girdi ve uygun bellek kutusu → XOR düğümü
      const xorX = tapX + 62, xorY = row.y;
      ctx.save(); ctx.strokeStyle = withAlpha(row.col, 0.3); ctx.lineWidth = 1.3;
      const taps = [0, ...Array.from({ length: r.K - 1 }, (_, i) => i + 1)].filter((i) => (ri === 0 ? bits1 : bits2)[i]);
      taps.forEach((ti) => {
        const sx = ti === 0 ? A.x + 24 + stepIdx * 33 + 14 : regX + (ti - 1) * (regCell + regGap) + regCell / 2;
        const sy = ti === 0 ? A.y + 90 : regY + regCell / 2;
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.bezierCurveTo(sx, sy + 20, xorX, xorY - 16, xorX, xorY); ctx.stroke();
      });
      ctx.restore();
      D.circle(ctx, xorX, xorY, 15, { fill: 'rgba(7,12,22,0.95)', stroke: withAlpha(row.col, 0.8), lw: 2 });
      text(ctx, '+', xorX, xorY + 1, { size: 17, family: 'mono', weight: 600, color: row.col, align: 'center', baseline: 'middle' });
      text(ctx, `${row.name} = ${row.g.toString(8)}₈`, xorX, xorY + 32, { size: 9.6, family: 'mono', color: withAlpha(row.col, 0.8), align: 'center' });
      // ok ve çıktı biti
      D.arrow(ctx, xorX + 16, xorY, xorX + 50, xorY, { color: row.col, lw: 1.8, head: 8 });
      bitCell(ctx, xorX + 56, xorY - 12, 24, 24, row.out, { color: row.col, glow: 10, size: 12, r: 6 });
    });
    // çıkış çiftleri ve kanal çıkışı
    const outX = A.x + 758;
    text(ctx, 'KOD ÇIKIŞI (2L = ' + r.coded.length + ' bit)', outX, A.y + 52, { size: 10, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.5)' });
    const cw = Math.floor((A.w - 758 - 112) / r.coded.length) - 2;
    const cCell = clamp(cw, 13, 20);
    bitRow(ctx, outX, A.y + 62, r.coded, { cell: cCell, gap: 2, color: acc, size: 9.5, r: 3, hl: new Set([2 * stepIdx, 2 * stepIdx + 1]), glow: 8 });
    bitRow(ctx, outX, A.y + 112, r.rxHard, { cell: cCell, gap: 2, color: 'rgba(214,228,246,0.75)', size: 9.5, r: 3, error: new Set(r.rxHard.map((b, i) => (b !== r.coded[i] ? i : -1)).filter((i) => i >= 0)) });
    text(ctx, 'alınan (sert)', outX, A.y + 160, { size: 9.6, family: 'mono', color: 'rgba(214,228,246,0.5)' });
    // d_free kutusu
    const dfX = A.x + A.w - 102, dfY = A.y + 66;
    D.panel(ctx, dfX - 38, dfY - 28, 118, 78, { fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(mint, 0.32), r: 12 });
    text(ctx, 'd_free', dfX + 21, dfY - 8, { size: 9.6, family: 'mono', weight: 600, color: withAlpha(mint, 0.8), align: 'center', ls: 1 });
    text(ctx, String(r.dFree), dfX + 21, dfY + 26, { size: 30, family: 'display', weight: 600, color: mint, align: 'center' });

    // ================= PANEL B: KAFES =================
    const B = { x: 18, y: 202, w: 886, h: 302 };
    D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    text(ctx, 'KAFES (TRELLIS) — VİTERBİ BİRİKİMLİ ÖLÇÜTLER', B.x + 22, B.y + 26, { size: 11.5, family: 'mono', weight: 600, color: acc2, ls: 1.3 });
    text(ctx, state.dec === 'soft' ? 'Yumuşak metrik: beklenen işaret · rx korelasyonu' : 'Sert metrik: Hamming uzaklığı', B.x + B.w - 22, B.y + 26, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.62)', align: 'right' });
    const S = r.trellis.S;
    const gx0 = B.x + 104, gx1 = B.x + B.w - 28, gy0 = B.y + 56, gy1 = B.y + 250;
    const stageW = (gx1 - gx0) / L;
    const rowY = (s) => gy1 - (S === 4 ? (s / (S - 1)) : (s + 0.5) / S) * (gy1 - gy0);
    const rowGap = S === 4 ? (gy1 - gy0) / 3 : (gy1 - gy0) / S;
    // durum etiketleri
    for (let s = 0; s < S; s++) {
      text(ctx, String(s).padStart(Math.ceil(Math.log2(S)), '0'), gx0 - 12, rowY(s), { size: S > 8 ? 8.6 : 10, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right', baseline: 'middle' });
    }
    text(ctx, 'durum', gx0 - 12, B.y + 44, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.4)', align: 'right' });
    // zaman ızgarası ve adım etiketleri
    for (let k = 0; k <= L; k++) {
      const x = gx0 + k * stageW;
      D.line(ctx, x, gy0 - 6, x, gy1 + 10, { color: 'rgba(255,255,255,0.05)', lw: 1 });
      text(ctx, k === 0 ? 't=0' : `t${k}`, x, gy1 + 24, { size: 9, family: 'mono', color: 'rgba(206,222,244,0.45)', align: 'center' });
    }
    // geçişler: her adım için hayatta kalan seçimler
    const surv = r.dec.steps;
    const bestSet = new Set();
    for (let k = 0; k < L; k++) bestSet.add(`${k}:${r.dec.bestPath[k]}:${r.dec.bestPath[k + 1]}`);
    const cursor = (t * 0.55) % 1;
    const curStage = Math.floor(cursor * L);
    for (let k = 0; k < L; k++) {
      const x0 = gx0 + k * stageW, x1 = gx0 + (k + 1) * stageW;
      const onCursor = k === curStage;
      for (let s = 0; s < S; s++) {
        for (let u = 0; u < 2; u++) {
          const tr = r.trellis.trans[s][u];
          const isBest = bestSet.has(`${k}:${s}:${tr.next}`);
          ctx.save();
          ctx.strokeStyle = isBest ? withAlpha(mint, onCursor ? 0.95 : 0.6) : withAlpha(acc, onCursor ? 0.22 : 0.1);
          ctx.lineWidth = isBest ? (onCursor ? 2.2 : 1.5) : 0.9;
          if (isBest && onCursor) { ctx.shadowColor = mint; ctx.shadowBlur = 8; }
          ctx.beginPath();
          ctx.moveTo(x0, rowY(s));
          ctx.bezierCurveTo(x0 + stageW * 0.45, rowY(s), x1 - stageW * 0.45, rowY(tr.next), x1, rowY(tr.next));
          ctx.stroke();
          ctx.restore();
        }
      }
      // düğümler ve ölçüt sayıları
      for (let s = 0; s < S; s++) {
        const m = surv[k].metrics[s];
        if (!Number.isFinite(m)) continue;
        const onBest = r.dec.bestPath[k + 1] === s;
        const isCursor = onCursor;
        ctx.save();
        if (isCursor) { ctx.shadowColor = acc2; ctx.shadowBlur = 10; }
        D.circle(ctx, gx0 + (k + 1) * stageW, rowY(s), S > 8 ? 3.2 : 4.4, {
          fill: onBest ? mint : (isCursor ? withAlpha(acc2, 0.85) : 'rgba(10,18,32,0.9)'),
          stroke: onBest ? mint : withAlpha(acc2, isCursor ? 0.9 : 0.4), lw: 1.2,
        });
        ctx.restore();
        if (S <= 8) {
          text(ctx, fmtNum(m, 1), gx0 + (k + 1) * stageW + 6, rowY(s) - 5, { size: 8.2, family: 'mono', color: onBest ? mint : 'rgba(206,222,244,0.5)' });
        }
      }
    }
    // başlangıç düğümü
    D.circle(ctx, gx0, rowY(0), 5, { fill: mint, stroke: '#fff', lw: 1.2 });
    // ilerleyen tarama çizgisi
    const scanX = gx0 + ((t * 0.55) % 1) * (gx1 - gx0);
    ctx.save(); ctx.strokeStyle = withAlpha(am, 0.45); ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(scanX, gy0 - 8); ctx.lineTo(scanX, gy1 + 12); ctx.stroke(); ctx.restore();
    text(ctx, 'hayatta kalan yol', gx1 - 6, B.y + 44, { size: 9.6, family: 'mono', color: withAlpha(mint, 0.75), align: 'right' });

    // ================= PANEL C: SONUÇ =================
    const C = { x: 916, y: 202, w: 346, h: 302 };
    D.panel(ctx, C.x, C.y, C.w, C.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    text(ctx, 'ÇÖZÜM SONUCU', C.x + 20, C.y + 26, { size: 11.5, family: 'mono', weight: 600, color: mint, ls: 1.3 });
    text(ctx, 'Gönderilen bilgi', C.x + 20, C.y + 56, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.52)' });
    bitRow(ctx, C.x + 20, C.y + 66, r.msg, { cell: 31, gap: 8, color: acc, size: 15, r: 7 });
    text(ctx, `Çözülen (${state.dec === 'soft' ? 'yumuşak' : 'sert'})`, C.x + 20, C.y + 118, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.52)' });
    const errSet = new Set(); r.decBits.forEach((b, i) => { if (b !== r.msg[i]) errSet.add(i); });
    bitRow(ctx, C.x + 20, C.y + 128, r.decBits, { cell: 31, gap: 8, color: mint, error: errSet, size: 15, r: 7 });
    D.line(ctx, C.x + 20, C.y + 180, C.x + C.w - 20, C.y + 180, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    const rows = [
      ['Kanal hatası', `${r.chanErrs} / ${r.coded.length} bit`, r.chanErrs ? am : mint],
      ['Çözüm sonrası', `${r.bitErrs} / ${r.msg.length} bilgi biti`, r.bitErrs ? ro : mint],
      ['Diğer karar türü', `${r.otherErrs} hata (${state.dec === 'soft' ? 'sert' : 'yumuşak'})`, 'rgba(214,228,246,0.72)'],
      ['Kod oranı', '1/2 · kuyruk bitli', 'rgba(214,228,246,0.72)'],
    ];
    rows.forEach(([k, v, c], i) => {
      const y = C.y + 204 + i * 23;
      text(ctx, k, C.x + 20, y, { size: 11.2, family: 'body', color: 'rgba(214,228,246,0.62)' });
      text(ctx, v, C.x + C.w - 20, y, { size: 11.2, family: 'mono', weight: 600, color: c, align: 'right' });
    });
    const pul = pulse(t, 3);
    D.circle(ctx, C.x + 24, C.y + 282, 4 + pul * 1.4, { fill: withAlpha(r.bitErrs === 0 ? mint : ro, 0.6) });
    text(ctx, r.bitErrs === 0 ? 'Viterbi en olası yolu buldu' : 'Gürültü çok yüksek — SNR’ı artırın', C.x + 34, C.y + 286, { size: 10.8, family: 'mono', weight: 600, color: r.bitErrs === 0 ? mint : ro });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw(Math.max(0, (now - t0) / 1000)); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
