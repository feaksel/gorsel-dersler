// Lab 05 — FIFO & El Sıkışma: yuvarlak tampon, işaretçiler, bayraklar, Gray kod, geri basınç
import * as D from '../engine/draw.js';
import * as K from '../chapters/kit.js';
import { labHeader, setupCanvas, labBg, ctlSlider, readoutHtml, labTip, bindRange, setRO, fmtNum } from './common.js';

const DEPTH = 8;
const gray = (n) => n ^ (n >> 1);

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="FIFO ve el sıkışma laboratuvarı"></canvas></div>
    <div class="lab-controls">
      <div class="ctl"><div class="ctl-top"><span class="ctl-label">Yazma / Okuma</span><span class="ctl-val" data-val="op">—</span></div>
        <div class="btn-row" style="margin-top:4px">
          <button type="button" class="mini-btn primary" id="btn-wr">⬇ Yaz (wr_en)</button>
          <button type="button" class="mini-btn" id="btn-rd">⬆ Oku (rd_en)</button>
          <button type="button" class="mini-btn" id="btn-both">⇅ Aynı anda</button>
        </div></div>
      ${ctlSlider('r-thr', 'almost_full eşiği (dolu ≥)', 1, 7, 1, 6, (v) => `${v} / 8`)}
      <div class="ctl"><div class="ctl-top"><span class="ctl-label">Akış</span><span class="ctl-val" data-val="auto">kapalı</span></div>
        <div class="btn-row" style="margin-top:4px"><button type="button" class="mini-btn" id="btn-auto-fifo">▶ Otomatik akış</button><button type="button" class="mini-btn danger" id="btn-reset-fifo">↺ Sıfırla</button></div></div>
    </div>
    <div class="lab-readouts">
      ${readoutHtml([{ id: 'ro-count', l: 'Doluluk', big: true }, { id: 'ro-flags', l: 'Bayraklar' }, { id: 'ro-wptr', l: 'wptr (ikili · Gray)' }, { id: 'ro-rptr', l: 'rptr (ikili · Gray)' }, { id: 'ro-wr', l: 'Yazma' }, { id: 'ro-rd', l: 'Okuma' }, { id: 'ro-ovf', l: 'Taşma / boşalma' }])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { mem: new Array(DEPTH).fill(null), wptr: 0, rptr: 0, count: 0, seq: 1, totalW: 0, totalR: 0, ovf: 0, unf: 0, thr: 6, auto: false, hist: [], lastOp: '—' };
  bindRange(root, 'r-thr', state, 'thr', (v) => `${v} / 8`, () => refreshDom());

  function record(op, w, r) {
    state.hist.push({ w, r, count: state.count, countBefore: state.count, op, flags: { full: state.count === DEPTH, empty: state.count === 0, almost: state.count >= state.thr && state.count < DEPTH } });
    if (state.hist.length > 24) state.hist.shift();
    state.lastOp = op;
    refreshDom();
  }
  function push() {
    const wasFull = state.count === DEPTH;
    if (wasFull) { state.ovf++; record('YAZ reddedildi (FULL)', 0, 0); return false; }
    state.mem[state.wptr % DEPTH] = `D${state.seq++}`;
    state.wptr++; state.count++; state.totalW++;
    record(`yaz: ${state.mem[(state.wptr - 1) % DEPTH]}`, 1, 0);
    return true;
  }
  function pop() {
    const wasEmpty = state.count === 0;
    if (wasEmpty) { state.unf++; record('OKU reddedildi (EMPTY)', 0, 0); return false; }
    const val = state.mem[state.rptr % DEPTH];
    state.mem[state.rptr % DEPTH] = null;
    state.rptr++; state.count--; state.totalR++;
    record(`oku: ${val}`, 0, 1);
    return true;
  }
  function both() {
    if (state.count === 0) { push(); return; }
    if (state.count === DEPTH) { pop(); push(); return; }
    // aynı çevrim: önce yaz sonra oku (doluluk sabit)
    const wOk = true;
    state.mem[state.wptr % DEPTH] = `D${state.seq++}`; state.wptr++; state.totalW++;
    const val = state.mem[state.rptr % DEPTH]; state.mem[state.rptr % DEPTH] = null; state.rptr++; state.totalR++;
    void wOk;
    record(`eşzamanlı: +${state.mem ? '' : ''}yaz / oku ${val}`, 1, 1);
  }
  function reset() {
    state.mem.fill(null); state.wptr = 0; state.rptr = 0; state.count = 0; state.seq = 1; state.totalW = 0; state.totalR = 0; state.ovf = 0; state.unf = 0; state.hist = []; state.lastOp = '—'; refreshDom();
  }
  function refreshDom() {
    const flags = [state.count === DEPTH ? 'FULL' : null, state.count === 0 ? 'EMPTY' : null, state.count >= state.thr && state.count < DEPTH ? 'ALMOST_FULL' : null].filter(Boolean).join(' · ') || '—';
    setRO(root, 'ro-count', `${state.count} / ${DEPTH}`);
    setRO(root, 'ro-flags', flags);
    setRO(root, 'ro-wptr', `${state.wptr % 16} (${(state.wptr % 16).toString(2).padStart(4, '0')}) · G:${gray(state.wptr % 16).toString(2).padStart(4, '0')}`);
    setRO(root, 'ro-rptr', `${state.rptr % 16} (${(state.rptr % 16).toString(2).padStart(4, '0')}) · G:${gray(state.rptr % 16).toString(2).padStart(4, '0')}`);
    setRO(root, 'ro-wr', String(state.totalW)); setRO(root, 'ro-rd', String(state.totalR));
    setRO(root, 'ro-ovf', `${state.ovf} taşma · ${state.unf} boşalma`);
    const ov = root.querySelector('[data-val="op"]'); if (ov) ov.textContent = state.lastOp;
    const av = root.querySelector('[data-val="auto"]'); if (av) av.textContent = state.auto ? 'açık (0,8 sn)' : 'kapalı';
  }
  root.querySelector('#btn-wr').addEventListener('click', push);
  root.querySelector('#btn-rd').addEventListener('click', pop);
  root.querySelector('#btn-both').addEventListener('click', both);
  root.querySelector('#btn-reset-fifo').addEventListener('click', reset);
  root.querySelector('#btn-auto-fifo').addEventListener('click', () => { state.auto = !state.auto; refreshDom(); });
  refreshDom();

  function draw(t) {
    prepare();
    labBg(ctx, '#8f8cff', '#5ad7e8');
    const cnt = state.count, w = state.wptr % DEPTH, r = state.rptr % DEPTH;
    // ---- Sol: halka ----
    D.panel(ctx, 20, 16, 648, 488, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'YUVARLAK TAMPON — 8 GÖZ · YAZMA (W) / OKUMA (R) İŞARETÇİLERİ', 40, 42, { size: 11, family: 'mono', weight: 600, color: '#8f8cff', ls: 1.05 });
    const cx = 344, cy = 236, R = 148;
    D.circle(ctx, cx, cy, R + 40, { stroke: 'rgba(255,255,255,0.07)', lw: 1.6 });
    for (let i = 0; i < DEPTH; i++) {
      const ang = -Math.PI / 2 + (i / DEPTH) * Math.PI * 2;
      const sx = cx + Math.cos(ang) * R, sy = cy + Math.sin(ang) * R;
      const offset = (i - r + DEPTH) % DEPTH;
      const inQ = cnt > 0 && offset < cnt;
      const isW = i === w, isR = i === r;
      D.circle(ctx, sx, sy, 40, { fill: inQ ? D.withAlpha('#8f8cff', 0.26) : 'rgba(10,16,30,0.9)', stroke: D.withAlpha(inQ ? '#8f8cff' : '#9aa8c4', inQ ? 0.85 : 0.28), lw: inQ ? 2.2 : 1.2 });
      D.text(ctx, inQ ? state.mem[i] : `g${i}`, sx, sy - 3, { size: 15, family: 'mono', weight: 700, color: inQ ? '#fff' : D.withAlpha('#dfe8f8', 0.3), align: 'center' });
      D.text(ctx, `#${i}`, sx, sy + 15, { size: 9.5, family: 'mono', color: D.withAlpha('#dfe8f8', inQ ? 0.6 : 0.3), align: 'center' });
      if (isW) { D.circle(ctx, sx, sy, 49 + 2 * Math.sin(t * 5), { stroke: D.withAlpha('#fbbf24', 0.9), lw: 2.2 }); D.text(ctx, 'W', sx + 38, sy - 34, { size: 12, family: 'mono', weight: 700, color: '#fbbf24' }); }
      if (isR) { D.circle(ctx, sx, sy, 55, { stroke: D.withAlpha('#6ee7a8', 0.85), lw: 2 }); D.text(ctx, 'R', sx - 38, sy + 36, { size: 12, family: 'mono', weight: 700, color: '#6ee7a8' }); }
    }
    D.text(ctx, String(cnt), cx, cy - 6, { size: 58, family: 'display', weight: 600, color: cnt === DEPTH ? '#fbbf24' : cnt === 0 ? '#5ad7e8' : '#f5f9ff', align: 'center' });
    D.text(ctx, `/ ${DEPTH} dolu`, cx, cy + 24, { size: 13, family: 'mono', weight: 600, color: D.withAlpha('#dfe8f8', 0.6), align: 'center' });
    // bayraklar
    const fl = [['EMPTY', cnt === 0, '#5ad7e8'], ['ALMOST_FULL', cnt >= state.thr && cnt < DEPTH, '#fbbf24'], ['FULL', cnt === DEPTH, '#ff7a6b']];
    fl.forEach(([nm, on, col], i) => {
      const fx = 42 + i * 202, fy = 438;
      D.roundRect(ctx, fx, fy, 192, 44, 10); ctx.fillStyle = on ? D.withAlpha(col, 0.24) : 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = on ? col : 'rgba(255,255,255,0.1)'; ctx.lineWidth = on ? 1.6 : 1; ctx.stroke();
      K.led(ctx, fx + 24, fy + 22, 8, on, col, 1);
      D.text(ctx, nm, fx + 44, fy + 23, { size: 11.5, family: 'mono', weight: 700, color: on ? '#fff' : D.withAlpha('#dfe8f8', 0.5), baseline: 'middle' });
    });
    D.text(ctx, `wptr=${state.wptr % 16}  rptr=${state.rptr % 16}  ·  full: wptr[3] ≠ rptr[3] ve wptr[2:0] == rptr[2:0]`, 40, 498, { size: 10.5, family: 'mono', color: D.withAlpha('#dfe8f8', 0.55) });

    // ---- Sağ: dalga formu + Gray ----
    D.panel(ctx, 684, 16, 576, 488, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'SON İŞLEMLER — wr_en · rd_en · DOLULUK · BAYRAKLAR', 704, 42, { size: 11, family: 'mono', weight: 600, color: '#5ad7e8', ls: 1.05 });
    const NC = 12;
    const h = state.hist.slice(-NC);
    const x0 = 764, x1 = 1238, ww = x1 - x0;
    const rows = { clk: 82, wr: 120, rd: 156, cnt: 200, full: 246, af: 280, em: 314 };
    for (let i = 0; i <= NC; i++) D.line(ctx, x0 + (i / NC) * ww, 60, x0 + (i / NC) * ww, 332, { color: 'rgba(255,255,255,0.055)', lw: 1 });
    K.rowLabel(ctx, 'CLK', x0 - 12, rows.clk, { color: '#5ad7e8', size: 10.5 });
    K.clockWave(ctx, x0, rows.clk, ww, 14, NC, { phase: 0.2, color: '#5ad7e8', lw: 2, glow: 3 });
    K.rowLabel(ctx, 'wr_en', x0 - 12, rows.wr, { color: '#fbbf24', size: 10.5 });
    K.bitWave(ctx, x0, rows.wr, ww, 14, h.map((e, i) => ({ from: i, to: i + 1, v: e.w })), NC, { color: '#fbbf24', lw: 2.2, glow: 5 });
    K.rowLabel(ctx, 'rd_en', x0 - 12, rows.rd, { color: '#6ee7a8', size: 10.5 });
    K.bitWave(ctx, x0, rows.rd, ww, 14, h.map((e, i) => ({ from: i, to: i + 1, v: e.r })), NC, { color: '#6ee7a8', lw: 2.2, glow: 5 });
    K.rowLabel(ctx, 'count', x0 - 12, rows.cnt, { color: '#8f8cff', size: 10.5 });
    K.busWave(ctx, x0, rows.cnt, ww, 22, h.map((e, i) => ({ from: i, to: i + 1, label: String(e.count), color: '#8f8cff' })), NC, { color: '#8f8cff', size: 10, fillAlpha: 0.1 });
    K.rowLabel(ctx, 'full', x0 - 12, rows.full, { color: '#ff7a6b', size: 10.5 });
    K.bitWave(ctx, x0, rows.full, ww, 12, h.map((e, i) => ({ from: i, to: i + 1, v: e.flags.full ? 1 : 0 })), NC, { color: '#ff7a6b', lw: 2, glow: 4 });
    K.rowLabel(ctx, 'almost', x0 - 12, rows.af, { color: '#fbbf24', size: 10.5 });
    K.bitWave(ctx, x0, rows.af, ww, 12, h.map((e, i) => ({ from: i, to: i + 1, v: e.flags.almost ? 1 : 0 })), NC, { color: '#fbbf24', lw: 2, glow: 4 });
    K.rowLabel(ctx, 'empty', x0 - 12, rows.em, { color: '#5ad7e8', size: 10.5 });
    K.bitWave(ctx, x0, rows.em, ww, 12, h.map((e, i) => ({ from: i, to: i + 1, v: e.flags.empty ? 1 : 0 })), NC, { color: '#5ad7e8', lw: 2, glow: 4 });
    if (!h.length) D.text(ctx, 'Henüz işlem yok — “Yaz” veya “Oku” ile başlayın.', x0, 170, { size: 12, family: 'mono', color: D.withAlpha('#dfe8f8', 0.55) });

    // alt bilgi: Gray ve el sıkışma
    D.line(ctx, 704, 348, 1238, 348, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    D.text(ctx, 'GRAY KODLU İŞARETÇİLER (CDC)', 704, 372, { size: 10.5, family: 'mono', weight: 600, color: '#a78bfa', ls: 1.1 });
    for (let i = 0; i < 8; i++) {
      const gx = 706 + i * 66;
      const on = i === (r & 7) || i === (w & 7);
      D.roundRect(ctx, gx, 384, 58, 38, 7); ctx.fillStyle = on ? D.withAlpha('#a78bfa', 0.24) : 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = on ? D.withAlpha('#a78bfa', 0.75) : 'rgba(255,255,255,0.09)'; ctx.lineWidth = 1; ctx.stroke();
      D.text(ctx, String(i), gx + 29, 398, { size: 9.5, family: 'mono', color: D.withAlpha('#dfe8f8', 0.5), align: 'center' });
      D.text(ctx, gray(i).toString(2).padStart(3, '0'), gx + 29, 413, { size: 11.5, family: 'mono', weight: 700, color: on ? '#fff' : '#c8bdf8', align: 'center' });
    }
    D.text(ctx, 'Her adımda tek bit değişir → 2-FF senkronizatör güvenle örnekler.', 704, 440, { size: 11, family: 'mono', color: D.withAlpha('#dfe8f8', 0.55) });
    D.text(ctx, 'VALID/READY: dolu iken yazma → READY=0 (geri basınç); boş iken okuma → READY=0.', 704, 462, { size: 11, family: 'mono', color: D.withAlpha('#dfe8f8', 0.6) });
    D.text(ctx, 'eşzamanlı okuma+yazma doluluğu sabit tutar (0 < count < 8).', 704, 484, { size: 11, family: 'mono', color: D.withAlpha('#dfe8f8', 0.45) });
    void fmtNum;

    // otomatik akış
    if (state.auto && state.hist) {
      const nowS = t;
      if (nowS - (draw._lastAuto || nowS) > 0.8) {
        draw._lastAuto = nowS;
        const seq = ['w', 'w', 'r', 'w', 'w', 'w', 'r', 'r', 'w', 'r', 'w', 'b', 'r', 'r'];
        const op = seq[(state.totalW + state.totalR + state.ovf + state.unf) % seq.length];
        if (op === 'w') push(); else if (op === 'r') pop(); else both();
      }
    } else draw._lastAuto = t;
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  window.__lab = { id: 'fifo', snapshot: () => ({ count: state.count, wptr: state.wptr % 16, rptr: state.rptr % 16, totalW: state.totalW, totalR: state.totalR, ovf: state.ovf, unf: state.unf, thr: state.thr, auto: state.auto }) };
  return { destroy() { cancelAnimationFrame(raf); if (window.__lab && window.__lab.id === 'fifo') window.__lab = null; } };
}
