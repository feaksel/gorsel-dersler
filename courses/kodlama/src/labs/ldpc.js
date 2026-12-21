// Lab 05 — LDPC İnanç Yayılımı: (20,8) düzenli kod, Tanner çizgesi, sum-product / min-sum
import * as D from '../engine/draw.js';
import { bitRow, bitCell, clamp, withAlpha, roundRect, text, TAU, pulse, flowDots } from '../engine/code-vis.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';
import { ldpcEncode, ldpcDecodeBP, H_REG, H_SYS, CHECK_ADJ, VAR_ADJ, H_SYS as HS, makeRng, awgnLlrFromBits, LDPC_N, LDPC_K } from './cores/ldpc.js';

const MSGS = ['10110011', '01101001', '11001100'];

function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="LDPC inanç yayılımı ve Tanner çizgesi laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-msg', '8 bitlik mesaj', MSGS.map((m) => ({ v: m, l: m })), MSGS[0])}
      ${ctlSlider('r-snr', 'Kanal Eb/N₀', 1, 8, 0.5, 3.5, (v) => `${fmtNum(v, 1)} dB`)}
      ${ctlSeg('seg-mode', 'Denetim güncellemesi', [{ v: 'sum-product', l: 'Sum-product (tanh)' }, { v: 'min-sum', l: 'Min-sum (α=0,75)' }], 'sum-product')}
      ${ctlSlider('r-iter', 'Görüntülenen yineleme (0 = otomatik)', 0, 20, 1, 0, (v) => (Number(v) === 0 ? 'otomatik' : `${v}. tur`))}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-chan', l: 'Kanalda sert hata' },
        { id: 'ro-iter', l: 'Yakınsama', big: true },
        { id: 'ro-syn', l: 'Sendrom ağırlığı' },
        { id: 'ro-out', l: 'Çözülen 8 bit', big: true },
        { id: 'ro-llr', l: 'Ortalama |LLR|' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { msg: MSGS[0], snr: 3.5, mode: 'sum-product', iter: 0 };
  let cache = { key: '', data: null };
  bindSeg(root, 'seg-msg', state, 'msg');
  bindSeg(root, 'seg-mode', state, 'mode');
  bindRange(root, 'r-snr', state, 'snr', (v) => `${fmtNum(v, 1)} dB`);
  bindRange(root, 'r-iter', state, 'iter', (v) => (Number(v) === 0 ? 'otomatik' : `${v}. tur`));

  function compute() {
    const key = `${state.msg}|${state.snr.toFixed(1)}|${state.mode}`;
    if (cache.key === key) return cache.data;
    const msg = state.msg.split('').map(Number);
    const cw = ldpcEncode(msg);
    const R = LDPC_K / LDPC_N;
    const gamma = Math.pow(10, state.snr / 10);
    const sigma = Math.sqrt(1 / (2 * R * gamma)); // BPSK, σ² = 1/(2Rγ)
    const rng = makeRng(hash(key) || 7);
    const llr = awgnLlrFromBits(cw, sigma, rng);
    const dec = ldpcDecodeBP(llr, { maxIter: 24, mode: state.mode === 'min-sum' ? 'min-sum' : 'sum-product', alpha: 0.75 });
    const rxHard = llr.map((x) => (x < 0 ? 1 : 0));
    const chanErr = rxHard.reduce((a, b, i) => a + (b !== cw[i] ? 1 : 0), 0);
    const decMsg = dec.hard.slice(0, LDPC_K);
    const msgOk = decMsg.join('') === state.msg;
    const data = { key, msg, cw, llr, dec, rxHard, chanErr, decMsg, msgOk };
    cache = { key, data };
    return data;
  }

  function draw(t) {
    prepare();
    labBg(ctx, '#34d399', '#38bdf8');
    const d = compute();
    const acc = '#34d399', cy = '#38bdf8', am = '#fbbf24', ro = '#fb7185', vi = '#a78bfa';
    const hist = d.dec.history;
    const lastIdx = hist.length - 1;
    const totalIters = d.dec.iterations;
    const auto = state.iter === 0;
    const autoPeriod = totalIters + 4;
    const dispIter = auto
      ? (totalIters === 0 ? 0 : Math.min(totalIters, Math.floor((t * 0.8) % autoPeriod)))
      : Math.min(Number(state.iter), totalIters);
    const snap = hist[Math.min(dispIter, lastIdx)];
    const synW = snap.syndrome.reduce((a, b) => a + b, 0);
    const avgAbs = snap.totalLlr.reduce((a, b) => a + Math.abs(b), 0) / LDPC_N;
    setRO(root, 'ro-chan', `${d.chanErr} / 20 bit`);
    setRO(root, 'ro-iter', totalIters === 0 ? '0 tur · kanal zaten geçerli' : `${totalIters} tur · ${d.dec.ok ? 'yakınsadı ✓' : 'yakınsamadı'} · görüntülenen: ${dispIter}`);
    setRO(root, 'ro-syn', `${synW} / 12 denklem ihlal`);
    setRO(root, 'ro-out', d.decMsg.join('') + (d.msgOk ? ' ✓' : ' ✗'));
    setRO(root, 'ro-llr', `${fmtNum(avgAbs, 2)}`);

    // ================= SOL: TANNER ÇİZGESİ =================
    const L = { x: 18, y: 14, w: 886, h: 492 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    text(ctx, 'TANNER ÇİZGESİ — İNANÇ YAYILIMI', L.x + 22, L.y + 28, { size: 11.5, family: 'mono', weight: 600, color: acc, ls: 1.3 });
    text(ctx, `(20,8) düzenli LDPC · dv=3, dc=5 · girth 6 · R ≥ 0,4 · ${state.mode === 'min-sum' ? 'min-sum α=0,75' : 'sum-product'}`, L.x + L.w - 22, L.y + 28, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.62)', align: 'right' });

    // düğüm konumları: 20 değişken (iki sıra 10+10), 12 denetim (tek sıra)
    const varPos = [];
    for (let v = 0; v < 20; v++) {
      const row = v < 10 ? 0 : 1;
      const col = v % 10;
      varPos.push({ x: L.x + 68 + col * 82 + (row ? 22 : 0), y: L.y + 82 + row * 56 });
    }
    const chkPos = [];
    for (let c = 0; c < 12; c++) chkPos.push({ x: L.x + 66 + c * 68, y: L.y + 322 });

    // kenarlar: c2v mesajı (denetim c → değişken v) olarak göster
    const edges = [];
    for (let c = 0; c < 12; c++) {
      CHECK_ADJ[c].forEach((v, k) => {
        const M = snap.c2v[c][k];
        edges.push({ c, v, m: M });
      });
    }
    const dir = Math.floor(t * 0.65) % 2; // 0: denetim→değişken, 1: değişken→denetim
    edges.forEach((e, idx) => {
      const pv = varPos[e.v], pc = chkPos[e.c];
      const mag = Math.min(1, Math.abs(e.m) / 7);
      const col = Math.abs(e.m) < 0.05 ? 'rgba(160,180,205,0.18)' : (e.m > 0 ? acc : ro);
      ctx.save();
      ctx.strokeStyle = withAlpha(col, Math.abs(e.m) < 0.05 ? 1 : 0.18 + 0.5 * mag);
      ctx.lineWidth = 0.9 + 2.2 * mag;
      if (mag > 0.45) { ctx.shadowColor = col; ctx.shadowBlur = 8 * mag; }
      ctx.beginPath();
      const mx = (pv.x + pc.x) / 2, my = (pv.y + pc.y) / 2 - 12;
      ctx.moveTo(pv.x, pv.y + 17); ctx.quadraticCurveTo(mx, my + 14, pc.x, pc.y - 14); ctx.stroke();
      ctx.restore();
      if (mag > 0.3) {
        // mesajın yönünde hareketli nokta
        const s = ((t * 0.35 + idx * 0.137) % 1);
        const u = dir === 0 ? s : 1 - s;
        const q = D.TAU;
        const x = (1 - u) * (1 - u) * pv.x + 2 * (1 - u) * u * mx + u * u * pc.x;
        const y = (1 - u) * (1 - u) * (pv.y + 17) + 2 * (1 - u) * u * (my + 14) + u * u * (pc.y - 14);
        D.glowDot(ctx, x, y, 2.4 + mag * 1.4, col, 8, 0.9);
      }
    });
    // değişken düğümleri
    for (let v = 0; v < 20; v++) {
      const p = varPos[v];
      const bit = snap.hard[v];
      const isInfo = v < 8;
      const col = snap.totalLlr[v] < 0 ? ro : acc;
      const conf = Math.min(1, Math.abs(snap.totalLlr[v]) / 8);
      D.circle(ctx, p.x, p.y, 16, { fill: withAlpha(col, 0.18 + 0.35 * conf), stroke: withAlpha(isInfo ? am : cy, 0.85), lw: isInfo ? 2.4 : 1.6 });
      if (isInfo) { ctx.save(); ctx.strokeStyle = withAlpha(am, 0.3); ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(p.x, p.y, 20.5, 0, TAU); ctx.stroke(); ctx.restore(); }
      text(ctx, String(bit), p.x, p.y + 1, { size: 13.5, family: 'mono', weight: 700, color: '#f6faff', align: 'center', baseline: 'middle' });
      text(ctx, `v${v}`, p.x, p.y + 31, { size: 8.6, family: 'mono', color: isInfo ? am : 'rgba(206,222,244,0.5)', align: 'center' });
    }
    // denetim düğümleri
    for (let c = 0; c < 12; c++) {
      const p = chkPos[c];
      const bad = snap.syndrome[c] === 1;
      const col = bad ? ro : acc;
      const pul = bad ? 0.5 + 0.5 * Math.sin(t * 5 + c) : 0;
      ctx.save(); if (bad) { ctx.shadowColor = ro; ctx.shadowBlur = 10 + 8 * pul; }
      D.roundRect(ctx, p.x - 13, p.y - 13, 26, 26, 7);
      ctx.fillStyle = bad ? withAlpha(ro, 0.35) : withAlpha(acc, 0.16); ctx.fill();
      ctx.strokeStyle = withAlpha(col, bad ? 0.95 : 0.55); ctx.lineWidth = bad ? 2 : 1.4; ctx.stroke();
      ctx.restore();
      text(ctx, bad ? '1' : '0', p.x, p.y + 1, { size: 12, family: 'mono', weight: 700, color: bad ? '#fff' : withAlpha(acc, 0.9), align: 'center', baseline: 'middle' });
      text(ctx, `c${c}`, p.x, p.y + 27, { size: 8.6, family: 'mono', color: bad ? ro : 'rgba(206,222,244,0.5)', align: 'center' });
    }
    // lejant
    const ly = L.y + 388;
    const legend = [
      ['Değişken düğüm (kod biti) — altın çerçeve: bilgi biti', am],
      ['Denetim düğümü — 1: sendrom ihlali', ro],
      ['Kenar mesajı c→v — yeşil: 0’ı, kırmızı: 1’i destekler', acc],
    ];
    legend.forEach(([l, c], i) => {
      const lx = L.x + 28 + (i % 2) * 430, lly = ly + Math.floor(i / 2) * 22;
      D.circle(ctx, lx + 5, lly - 4, 4.5, { fill: withAlpha(c, 0.7) });
      text(ctx, l, lx + 16, lly, { size: 10.2, family: 'body', color: 'rgba(214,228,246,0.68)' });
    });
    // yineleme göstergesi
    const stepX = L.x + 28, stepY = L.y + 448;
    text(ctx, 'YİNELEME', stepX, stepY, { size: 9.6, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.52)', ls: 1.1 });
    for (let k = 0; k <= Math.max(totalIters, 1); k++) {
      const bx = stepX + 92 + k * 20;
      const cur = k === dispIter;
      const done = k <= totalIters && hist[k] && hist[k].ok;
      D.roundRect(ctx, bx, stepY - 11, 13, 13, 4);
      ctx.fillStyle = k > totalIters ? 'rgba(255,255,255,0.05)' : cur ? withAlpha(am, 0.95) : (done ? withAlpha(acc, 0.75) : withAlpha(cy, 0.25 + 0.35 * (k / Math.max(1, totalIters)))); ctx.fill();
      if (cur) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.3; ctx.stroke(); }
    }
    text(ctx, `${dispIter}. tur / ${totalIters}`, stepX + 510, stepY, { size: 11, family: 'mono', weight: 600, color: am, align: 'right' });

    // ================= SAĞ PANEL =================
    const R = { x: 918, y: 14, w: 344, h: 492 };
    D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    text(ctx, 'PARİTE MATRİSİ H (SİSTEMLİ 12×20)', R.x + 20, R.y + 28, { size: 10.4, family: 'mono', weight: 600, color: cy, ls: 1.1 });
    // mini H matrisi: 20 sütun × 12 satır nokta matrisi
    const hx = R.x + 34, hy = R.y + 42, hcell = 11.4, hgap = 1.2;
    for (let rI = 0; rI < 12; rI++) {
      const bad = snap.syndrome[rI] === 1;
      if (bad) { D.roundRect(ctx, hx - 4, hy + rI * (hcell + hgap) - 2, 20 * (hcell + hgap) + 6, hcell + 3, 3); ctx.fillStyle = withAlpha(ro, 0.14); ctx.fill(); }
      for (let cI = 0; cI < 20; cI++) {
        const v = HS[rI][cI];
        const x = hx + cI * (hcell + hgap), y = hy + rI * (hcell + hgap);
        D.circle(ctx, x + hcell / 2, y + hcell / 2, v ? 3.1 : 0.9, { fill: v ? (cI < 8 ? am : cy) : 'rgba(255,255,255,0.07)' });
      }
    }
    text(ctx, 'turuncu sütun: bilgi (8) · mavi: parite (12) · kırmızı satır: ihlal', hx, hy + 12 * (hcell + hgap) + 11, { size: 9.2, family: 'mono', color: 'rgba(214,228,246,0.5)' });

    // LLR çubukları
    const llrY = R.y + 228;
    text(ctx, 'KANAL LLR → SONSAL LLR', R.x + 20, llrY, { size: 9.6, family: 'mono', weight: 600, color: acc, ls: 0.9 });
    text(ctx, '↑ 0’ı, ↓ 1’i destekler', R.x + R.w - 20, llrY, { size: 9.2, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'right' });
    const barX = R.x + 24, barW = 296, midY = llrY + 66, maxAbs = 8;
    D.line(ctx, barX, midY, barX + barW, midY, { color: 'rgba(255,255,255,0.16)', lw: 1 });
    const bw = barW / 20;
    for (let v = 0; v < 20; v++) {
      const cx = barX + (v + 0.5) * bw;
      const c = clamp(d.llr[v] / maxAbs, -1, 1), p = clamp(snap.totalLlr[v] / maxAbs, -1, 1);
      D.roundRect(ctx, cx - bw * 0.38, midY - Math.max(0, c) * 26, bw * 0.3, Math.abs(c) * 26, 2.5); ctx.fillStyle = withAlpha(cy, 0.5); ctx.fill();
      D.roundRect(ctx, cx - bw * 0.38, midY, bw * 0.3, Math.max(0, -c) * 26, 2.5); ctx.fillStyle = withAlpha(cy, 0.5); ctx.fill();
      const col = snap.totalLlr[v] >= 0 ? acc : ro;
      D.roundRect(ctx, cx - bw * 0.04, midY - Math.max(0, p) * 30, bw * 0.38, Math.abs(p) * 30, 2.5); ctx.fillStyle = withAlpha(col, 0.92); ctx.fill();
      D.roundRect(ctx, cx - bw * 0.04, midY, bw * 0.38, Math.max(0, -p) * 30, 2.5); ctx.fillStyle = withAlpha(col, 0.92); ctx.fill();
      text(ctx, String(snap.hard[v]), cx + bw * 0.14, midY + 44, { size: 8.4, family: 'mono', weight: 700, color: v < 8 ? am : 'rgba(214,228,246,0.6)', align: 'center' });
      text(ctx, String(v), cx + bw * 0.14, midY + 54, { size: 7, family: 'mono', color: 'rgba(214,228,246,0.34)', align: 'center' });
    }

    // Sonuç kutusu
    const bx = R.x + 20, by = R.y + 380, bw2 = R.w - 40, bh = 94;
    const ok = d.msgOk;
    D.roundRect(ctx, bx, by, bw2, bh, 12);
    ctx.fillStyle = withAlpha(ok ? acc : ro, 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(ok ? acc : ro, 0.45); ctx.lineWidth = 1.2; ctx.stroke();
    text(ctx, ok ? 'Mesaj kurtarıldı ✓' : 'Yakınsamadı — hata kaldı ✗', bx + 14, by + 28, { size: 14.2, family: 'display', weight: 600, color: ok ? acc : ro });
    text(ctx, `Gönderilen: ${state.msg}  →  çözülen: ${d.decMsg.join('')}`, bx + 14, by + 54, { size: 10.8, family: 'mono', weight: 600, color: '#eef4fd' });
    text(ctx, `${totalIters} yineleme · ${d.chanErr} kanal bit hatası · sendrom ${d.dec.ok ? '0' : d.dec.history[lastIdx].syndrome.reduce((a, b) => a + b, 0)}`, bx + 14, by + 78, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.66)' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw(Math.max(0, (now - t0) / 1000)); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}

function llrOf(x) { return x; }
