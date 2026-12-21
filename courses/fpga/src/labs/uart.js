// Lab 06 — UART/SPI & Zamanlama Raporu: bit zamanlaması, 16× örnekleme, baud bölücü ve sentez alan/frekans
import * as D from '../engine/draw.js';
import * as K from '../chapters/kit.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const BYTES = [{ v: 'A5', l: '0xA5' }, { v: '55', l: '0x55' }, { v: '3C', l: '0x3C' }, { v: '81', l: '0x81' }, { v: '00', l: '0x00' }, { v: 'FF', l: '0xFF' }];
const BAUDS = [{ v: '9600', l: '9600' }, { v: '115200', l: '115200' }, { v: '1000000', l: '1 Mbaud' }];
const OPTS = {
  alan: { l: 'Alan', lut: 2100, ff: 1400, dsp: 0, fmax: 118, note: 'kaynak paylaşımı, küçük alan' },
  dengeli: { l: 'Dengeli', lut: 3400, ff: 1900, dsp: 2, fmax: 154, note: 'dengeli boru hattı' },
  hiz: { l: 'Hız', lut: 5200, ff: 2600, dsp: 3, fmax: 208, note: 'paralel + pipeline' },
};

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="UART, SPI ve zamanlama raporu laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-sysclk', 'Sistem saati (MHz)', 12, 120, 2, 50, (v) => `${v} MHz`)}
      ${ctlSeg('seg-baud', 'Baud hızı', BAUDS, '115200')}
      ${ctlSeg('seg-byte', 'Veri baytı', BYTES, 'A5')}
      ${ctlSeg('seg-opt', 'Sentez önceliği', Object.entries(OPTS).map(([k, o]) => ({ v: k, l: o.l })), 'dengeli')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([{ id: 'ro-div', l: 'Bit bölücüsü', big: true }, { id: 'ro-actual', l: 'Gerçek baud' }, { id: 'ro-err', l: 'Baud hatası' }, { id: 'ro-ticks', l: '16× tik / bit' }, { id: 'ro-lut', l: 'LUT' }, { id: 'ro-ff', l: 'FF' }, { id: 'ro-fmax', l: 'Fmax' }, { id: 'ro-slack', l: '100 MHz slack', big: true }])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { fclk: 50, baud: '115200', byte: 'A5', opt: 'dengeli' };
  bindRange(root, 'r-sysclk', state, 'fclk', (v) => `${v} MHz`, () => refresh());
  bindSeg(root, 'seg-baud', state, 'baud', () => refresh());
  bindSeg(root, 'seg-byte', state, 'byte', () => refresh());
  bindSeg(root, 'seg-opt', state, 'opt', () => refresh());

  function calc() {
    const fHz = state.fclk * 1e6, baud = Number(state.baud);
    const div = Math.max(1, Math.round(fHz / baud));
    const actual = fHz / div;
    const err = ((actual - baud) / baud) * 100;
    const bitUs = (div / state.fclk);
    const ticks = div / 16;
    const o = OPTS[state.opt];
    const slack = 10 - 1000 / o.fmax;
    return { div, actual, err, bitUs, ticks, o, slack, byteVal: parseInt(state.byte, 16) };
  }
  let lastKey = '';
  function refresh() {
    const c = calc();
    const key = `${state.fclk}|${state.baud}|${state.byte}|${state.opt}`;
    if (key === lastKey) return;
    lastKey = key;
    setRO(root, 'ro-div', `${c.div}`);
    setRO(root, 'ro-actual', `${fmtNum(c.actual, 1)} baud`);
    setRO(root, 'ro-err', `${c.err >= 0 ? '+' : '−'}${fmtNum(Math.abs(c.err), 3)} %`);
    setRO(root, 'ro-ticks', `${fmtNum(c.ticks, 3)} saat/bit`);
    setRO(root, 'ro-lut', `${c.o.lut} / 20800`);
    setRO(root, 'ro-ff', `${c.o.ff} / 41600`);
    setRO(root, 'ro-fmax', `${c.o.fmax} MHz`);
    setRO(root, 'ro-slack', `${c.slack >= 0 ? '+' : '−'}${fmtNum(Math.abs(c.slack), 2)} ns`);
  }

  function draw(t) {
    prepare();
    labBg(ctx, '#8f8cff', '#5ad7e8');
    const c = calc(); refresh();
    const bits = [0, ...Array.from({ length: 8 }, (_, i) => (c.byteVal >> i) & 1), 1];
    const labels = ['START', 'D0', 'D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'STOP'];

    // ---- Sol üst: UART çerçevesi ----
    D.panel(ctx, 20, 16, 812, 254, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, `UART 8N1 — 0x${state.byte} · ${state.baud === '1000000' ? '1 Mbaud' : state.baud + ' baud'} · ${fmtNum(c.bitUs, 2)} µs/bit`, 40, 42, { size: 11.2, family: 'mono', weight: 600, color: '#8f8cff', ls: 1.05 });
    D.text(ctx, `çerçeve 10 bit = ${fmtNum(c.bitUs * 10, 2)} µs`, 812, 42, { size: 11, family: 'mono', weight: 600, color: '#5ad7e8', align: 'right' });
    const x0 = 92, x1 = 804, w = x1 - x0, cell = w / 10;
    const yHi = 86, yLo = 146;
    for (let i = 0; i < 10; i++) {
      const cx0 = x0 + i * cell;
      D.roundRect(ctx, cx0 + 1, 66, cell - 2, 122, 5);
      ctx.fillStyle = i === 0 || i === 9 ? 'rgba(255,255,255,0.025)' : D.withAlpha('#8f8cff', 0.045); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.lineWidth = 1; ctx.stroke();
      D.text(ctx, labels[i], cx0 + cell / 2, 80, { size: 9.2, family: 'mono', weight: 600, color: i === 0 ? '#fbbf24' : i === 9 ? '#6ee7a8' : D.withAlpha('#dfe8f8', 0.55), align: 'center' });
      // 16× tik işaretleri
      for (let k = 0; k <= 16; k++) {
        const tx = cx0 + (k / 16) * cell;
        const big = k === 0 || k === 16 || k === 8;
        D.line(ctx, tx, 176, tx, big ? 188 : 182, { color: D.withAlpha(big ? '#5ad7e8' : '#dfe8f8', big ? 0.55 : 0.22), lw: big ? 1.4 : 1 });
      }
      D.text(ctx, String(bits[i]), cx0 + cell / 2, 202, { size: 11.5, family: 'mono', weight: 700, color: bits[i] ? '#8f8cff' : D.withAlpha('#dfe8f8', 0.4), align: 'center' });
    }
    // UART dalgası
    ctx.save(); ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2.8; ctx.lineJoin = 'miter'; ctx.shadowColor = '#fbbf24'; ctx.shadowBlur = 8;
    ctx.beginPath(); ctx.moveTo(x0, yHi);
    let prev = 1;
    for (let i = 0; i < 10; i++) {
      const yy = bits[i] ? yHi : yLo, xa = x0 + i * cell, xb = xa + cell;
      if (bits[i] !== prev) ctx.lineTo(xa, yy);
      ctx.lineTo(xb, yy); prev = bits[i];
    }
    ctx.lineTo(x1, yHi); ctx.stroke(); ctx.restore();
    // örnekleme noktaları (bit ortası = 8. tik)
    const curPos = (t * 0.32) % 1 * 10; // 0..10 bit
    for (let i = 0; i < 10; i++) {
      const sx = x0 + (i + 0.5) * cell, sy = bits[i] ? yHi : yLo;
      const reached = curPos >= i + 0.5;
      D.glowDot(ctx, sx, sy, reached ? 4.6 : 3.4, '#6ee7a8', reached ? 12 : 6, reached ? 1 : 0.55);
      D.line(ctx, sx, yHi - 14, sx, yLo + 14, { color: D.withAlpha('#6ee7a8', reached ? 0.55 : 0.2), lw: 1.2, dash: [3, 3] });
    }
    // imleç
    const cxp = x0 + (curPos / 10) * w;
    K.cursorLine(ctx, cxp, 60, 192, { color: '#ffffff', alpha: 0.65 });
    // çözülen bayt
    const sampled = bits.slice(1, 9).reduce((a, b2, i) => a | (b2 << i), 0);
    D.text(ctx, `LSB önce · alınan bayt: 0x${sampled.toString(16).toUpperCase().padStart(2, '0')} · ${reachedAll(curPos) ? 'çerçeve tamam' : `${fmtNum(Math.min(curPos, 10), 1)} / 10 bit`}`, 40, 232, { size: 11.2, family: 'mono', weight: 600, color: '#6ee7a8' });
    D.text(ctx, 'boş = 1 · başlangıç 0 · 8 veri LSB önce · durdurma 1', 812, 232, { size: 10.5, family: 'mono', color: D.withAlpha('#dfe8f8', 0.5), align: 'right' });

    // ---- Sol alt: SPI mode 0 ----
    D.panel(ctx, 20, 282, 812, 222, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'SPI MOD 0 (CPOL=0, CPHA=0) — 0xA5 BENZERİ BAYT MSB ÖNCE · YÜKSELEN KENARDA ÖRNEKLE', 40, 306, { size: 10.5, family: 'mono', weight: 600, color: '#5ad7e8', ls: 0.95 });
    const sx0 = 100, sx1 = 804, sw = sx1 - sx0, NC = 8;
    const uxs = (cl) => sx0 + (cl / NC) * sw;
    K.rowLabel(ctx, 'CS_N', sx0 - 14, 334, { color: '#fbbf24', size: 10.5 });
    K.bitWave(ctx, sx0, 334, sw, 12, [{ from: 0, to: 8, v: 0 }], NC, { color: '#fbbf24', lw: 2 });
    K.rowLabel(ctx, 'SCLK', sx0 - 14, 366, { color: '#5ad7e8', size: 10.5 });
    K.clockWave(ctx, sx0, 366, sw, 16, NC, { phase: 0, color: '#5ad7e8', lw: 2.2, glow: 4 });
    K.rowLabel(ctx, 'MOSI', sx0 - 14, 400, { color: '#8f8cff', size: 10.5 });
    const mosi = Array.from({ length: 8 }, (_, i) => ({ from: i, to: i + 1, v: (c.byteVal >> (7 - i)) & 1 }));
    K.bitWave(ctx, sx0, 400, sw, 16, mosi, NC, { color: '#8f8cff', lw: 2.4, glow: 5 });
    const curSpi = Math.floor((t * 1.1) % NC);
    for (let i = 0; i < 8; i++) {
      const bit = (c.byteVal >> (7 - i)) & 1;
      const dotY = 400 - (bit ? 8 : -8);
      const on = i === curSpi;
      D.glowDot(ctx, uxs(i + 0.5), dotY, on ? 4.6 : 3.2, '#6ee7a8', on ? 14 : 6, on ? 1 : 0.6);
      D.text(ctx, String(bit), uxs(i + 0.5), 432, { size: 10.5, family: 'mono', weight: 700, color: on ? '#fff' : bit ? '#8f8cff' : D.withAlpha('#dfe8f8', 0.35), align: 'center' });
    }
    D.text(ctx, 'UART LSB önce gönderir; SPI MSB önce gönderir ve yükselen kenarda örnekler.', 40, 458, { size: 10.8, family: 'mono', color: D.withAlpha('#dfe8f8', 0.55) });
    D.text(ctx, 'SPI tam çift yönlü ve senkrondur: veri yükselen kenarda örneklenir, düşen kenarda kaydırılır.', 40, 484, { size: 11, family: 'mono', color: D.withAlpha('#dfe8f8', 0.6) });

    // ---- Sağ: sentez zamanlama raporu ----
    D.panel(ctx, 852, 16, 408, 488, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    D.text(ctx, 'SENTEZ SONRASI ZAMANLAMA RAPORU', 872, 42, { size: 11, family: 'mono', weight: 600, color: '#6ee7a8', ls: 1.05 });
    D.text(ctx, `hedef 100 MHz (10 ns) · öncelik: ${c.o.l}`, 872, 64, { size: 10.8, family: 'mono', color: D.withAlpha('#dfe8f8', 0.55) });
    // kaynak çubukları
    const res = [
      ['LUT6', c.o.lut, 20800, '#8f8cff'], ['FF', c.o.ff, 41600, '#5ad7e8'], ['DSP48', c.o.dsp, 90, '#fbbf24'], ['Fmax', c.o.fmax, 250, '#6ee7a8'],
    ];
    res.forEach(([nm, v, max, col], i) => {
      const yy = 92 + i * 58;
      const animated = Math.min(1, v / max) * (0.35 + 0.65 * Math.min(1, ((t * 0.7) + 1) % 3 / 1.5 + 0.3));
      D.text(ctx, nm, 872, yy + 14, { size: 11.5, family: 'mono', weight: 700, color: col });
      D.text(ctx, nm === 'Fmax' ? `${v} MHz` : nm === 'DSP48' ? `${v} / ${max}` : `${v.toLocaleString('tr-TR')}`, 1240, yy + 14, { size: 11.5, family: 'mono', weight: 600, color: '#f6f9ff', align: 'right' });
      K.meter(ctx, 872, yy + 24, 368, 12, Math.max(0.02, Math.min(1, v / max)) * 0.6 + Math.min(1, v / max) * 0.4 * Math.min(1, 0.6 + 0.4 * Math.sin(t * 1.5 + i)), { color: col, bg: 'rgba(255,255,255,0.06)' });
    });
    // slack kutusu
    const ok = c.slack >= 0;
    D.panel(ctx, 872, 328, 368, 86, { fill: D.withAlpha(ok ? '#6ee7a8' : '#ff7a6b', 0.09), stroke: D.withAlpha(ok ? '#6ee7a8' : '#ff7a6b', 0.42), r: 12 });
    D.text(ctx, 'KURULUM SLACK (100 MHz)', 888, 352, { size: 10, family: 'mono', weight: 600, color: D.withAlpha('#dfe8f8', 0.55), ls: 1.1 });
    D.text(ctx, `${c.slack >= 0 ? '+' : '−'}${fmtNum(Math.abs(c.slack), 2)} ns`, 888, 392, { size: 27, family: 'mono', weight: 600, color: ok ? '#6ee7a8' : '#ff7a6b' });
    D.text(ctx, `T_min = ${fmtNum(1000 / c.o.fmax, 2)} ns`, 1224, 392, { size: 11, family: 'mono', color: D.withAlpha('#dfe8f8', 0.6), align: 'right' });
    // baud hesabı
    D.text(ctx, 'BAUD BÖLÜCÜSÜ', 872, 442, { size: 10.5, family: 'mono', weight: 600, color: '#5ad7e8', ls: 1.1 });
    D.text(ctx, `${state.fclk} MHz ÷ ${state.baud} = ${fmtNum(state.fclk * 1e6 / Number(state.baud), 2)} → ${c.div}`, 872, 466, { size: 12.5, family: 'mono', weight: 600, color: '#f6f9ff' });
    D.text(ctx, `gerçek ${fmtNum(c.actual, 1)} baud · hata ${c.err >= 0 ? '+' : '−'}${fmtNum(Math.abs(c.err), 3)}% · 16× tik ${fmtNum(c.ticks, 3)}`, 872, 488, { size: 10.5, family: 'mono', color: c.err >= 0 && c.err < 2 ? '#6ee7a8' : '#ff9c91' });
    void t;
  }
  function reachedAll(p) { return p >= 9.5; }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  window.__lab = { id: 'uart', snapshot: () => { const c = calc(); return { ...state, div: c.div, actual: c.actual, err: c.err, ticks: c.ticks, lut: c.o.lut, ff: c.o.ff, fmax: c.o.fmax, slack: c.slack }; } };
  return { destroy() { cancelAnimationFrame(raf); if (window.__lab && window.__lab.id === 'uart') window.__lab = null; } };
}
