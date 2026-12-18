// Lab 06 — Ring Buffer & CRC
// Üretici (ISR) ↔ tüketici (ana döngü) bayt akışı; taşma, doluluk ve CRC-8/16/32 paket doğrulama.
import * as D from '../engine/draw.js';
import * as X from '../engine/embed.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, ctlToggle, readoutHtml, labTip, bindRange, bindSeg, bindToggle, setRO } from './common.js';

const { clamp, withAlpha, text, line, circle, arrow, mod } = D;
const { C, pTitle, panelCard, rr, progressBar, hexDump } = X;

function crc8(bytes, poly = 0x07) {
  let c = 0;
  for (const b of bytes) {
    c ^= b;
    for (let i = 0; i < 8; i++) c = (c & 0x80) ? ((c << 1) ^ poly) & 0xff : (c << 1) & 0xff;
  }
  return c;
}
function crc16(bytes, poly = 0x1021, init = 0xffff) {
  let c = init;
  for (const b of bytes) {
    c ^= b << 8;
    for (let i = 0; i < 8; i++) c = (c & 0x8000) ? ((c << 1) ^ poly) & 0xffff : (c << 1) & 0xffff;
  }
  return c;
}
function crc32(bytes) {
  let c = 0xffffffff;
  for (const b of bytes) {
    c ^= b;
    for (let i = 0; i < 8; i++) c = (c & 1) ? ((c >>> 1) ^ 0xedb88320) : (c >>> 1);
  }
  return (c ^ 0xffffffff) >>> 0;
}
const hex = (v, w) => '0x' + Number(v).toString(16).toUpperCase().padStart(w, '0');

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Dairesel tampon doluluk görseli ve CRC hesaplama sonuçları"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-prod', 'Üretici hızı (ISR)', 10, 300, 5, 120, (v) => `${v} B/s`)}
      ${ctlSlider('r-cons', 'Tüketici hızı (ana döngü)', 10, 300, 5, 80, (v) => `${v} B/s`)}
      ${ctlSeg('seg-cap', 'Tampon kapasitesi', [{ v: 16, l: '16 B' }, { v: 32, l: '32 B' }, { v: 64, l: '64 B' }, { v: 128, l: '128 B' }], 64)}
      ${ctlToggle('sw-corrupt', 'Paketi boz (1 bit çevir)', false, 'CRC uyuşmazlığı üretir')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-fill', l: 'Doluluk', big: true }, { id: 'ro-bytes', l: 'Dolu / kapasite' }, { id: 'ro-overrun', l: 'Taşma (overrun)' },
        { id: 'ro-crc8', l: 'CRC-8' }, { id: 'ro-crc16', l: 'CRC-16 / CCITT-FALSE', big: true }, { id: 'ro-crc32', l: 'CRC-32', big: true }, { id: 'ro-status', l: 'Paket doğrulama' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const TEST = Array.from('123456789', (c) => c.charCodeAt(0));
  const state = {
    prod: 120, cons: 80, cap: 64, corrupt: false,
    capN: 64, buf: new Array(64).fill(null), head: 0, tail: 0, count: 0, overrun: 0, produced: 0, consumed: 0, starve: 0,
    prodAcc: 0, consAcc: 0, simT: 0, hist: [], overrunFlash: 0, lastGen: 0,
  };
  function resetRing(cap = state.cap) {
    state.capN = cap;
    state.buf = new Array(cap).fill(null);
    state.head = 0; state.tail = 0; state.count = 0; state.overrun = 0; state.produced = 0; state.consumed = 0; state.starve = 0;
    state.prodAcc = 0; state.consAcc = 0; state.hist = []; state.overrunFlash = 0;
  }
  resetRing(state.cap);

  bindRange(root, 'r-prod', state, 'prod', (v) => `${v} B/s`);
  bindRange(root, 'r-cons', state, 'cons', (v) => `${v} B/s`);
  bindSeg(root, 'seg-cap', state, 'cap', () => resetRing(state.cap), (v) => Number(v));
  bindToggle(root, 'sw-corrupt', state, 'corrupt');

  const expected = { c8: crc8(TEST), c16: crc16(TEST), c32: crc32(TEST) };

  function step(dt) {
    state.simT += dt;
    const T = state;
    // üretim
    T.prodAcc += T.prod * dt;
    while (T.prodAcc >= 1) {
      T.prodAcc -= 1;
      const val = (T.produced++ * 37 + 11) & 0xff;
      T.lastGen = val;
      if (T.count < T.capN) {
        T.buf[T.head] = { v: val, fresh: 1 };
        T.head = (T.head + 1) % T.capN;
        T.count++;
      } else {
        // taşma: en eski veri ezilir
        T.overrun++;
        T.overrunFlash = 1;
        T.buf[T.head] = { v: val, fresh: 1, lost: true };
        T.head = (T.head + 1) % T.capN;
        T.tail = (T.tail + 1) % T.capN;
      }
    }
    // tüketim
    T.consAcc += T.cons * dt;
    while (T.consAcc >= 1) {
      T.consAcc -= 1;
      if (T.count > 0) {
        T.buf[T.tail] = null;
        T.tail = (T.tail + 1) % T.capN;
        T.count--;
        T.consumed++;
      } else T.starve++;
    }
    for (let i = 0; i < T.capN; i++) { if (T.buf[i]) { T.buf[i].fresh *= Math.max(0, 1 - dt * 2.5); if (T.overrunFlash > 0) T.overrunFlash = Math.max(0, T.overrunFlash - dt * 1.2); } }
    T.hist.push(T.count / T.capN);
    if (T.hist.length > 240) T.hist.shift();
    // readouts
    const data = T.corrupt ? TEST.map((b, i) => (i === 4 ? b ^ 0x01 : b)) : TEST;
    const c8 = crc8(data), c16 = crc16(data), c32 = crc32(data);
    const ok = c8 === expected.c8 && c16 === expected.c16 && c32 === expected.c32;
    setRO(root, 'ro-fill', `%${Math.round(T.count / T.capN * 100)}`);
    setRO(root, 'ro-bytes', `${T.count} / ${T.capN} B`);
    setRO(root, 'ro-overrun', `${T.overrun}`);
    setRO(root, 'ro-crc8', hex(c8, 2));
    setRO(root, 'ro-crc16', hex(c16, 4));
    setRO(root, 'ro-crc32', hex(c32, 8));
    setRO(root, 'ro-status', ok ? 'GEÇERLİ ✓' : 'RED — CRC uyuşmazlığı');
  }

  let raf = 0, last = performance.now();
  const loop = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    step(dt);
    draw();
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop); last = performance.now();

  function draw() {
    prepare();
    labBg(ctx, '#a78bfa', '#ff7d9c');
    const T = state;
    // ---- Sol: ring buffer ----
    panelCard(ctx, 18, 14, 650, 492, { accent: C.violet });
    pTitle(ctx, 38, 42, `RING BUFFER · kapasite ${T.capN} B · SPSC (ISR üretici → ana döngü tüketici)`, C.violet);
    // doluluk çubuğu
    progressBar(ctx, 38, 72, 610, 12, T.count / T.capN, { color: T.overrunFlash > 0.05 ? C.red : C.violet, label: `doluluk: ${T.count} / ${T.capN} bayt`, right: `%${Math.round(T.count / T.capN * 100)} · taşma ${T.overrun}` });
    // grid
    const cols = 16;
    const rowsN = Math.ceil(T.capN / cols);
    const areaX = 50, areaY = 112, areaW = 586, areaH = 236;
    const cw = (areaW - (cols - 1) * 4) / cols;
    const ch = Math.min(40, (areaH - (rowsN - 1) * 5) / rowsN);
    for (let i = 0; i < T.capN; i++) {
      const r = Math.floor(i / cols), c = i % cols;
      const x = areaX + c * (cw + 4), y = areaY + r * (ch + 5);
      const cell = T.buf[i];
      const isHead = i === T.head, isTail = i === T.tail;
      const filled = !!cell;
      const col = filled ? (cell.lost && T.overrunFlash > 0.15 ? C.red : C.violet) : 'rgba(170,190,216,0.5)';
      rr(ctx, x, y, cw, ch, 6, filled ? withAlpha(col, 0.2 + 0.35 * (cell.fresh || 0)) : 'rgba(255,255,255,0.03)', withAlpha(isHead ? C.pink : isTail ? C.green : col, isHead || isTail ? 0.95 : 0.26), isHead || isTail ? 2 : 1);
      if (filled) text(ctx, cell.v.toString(16).toUpperCase().padStart(2, '0'), x + cw / 2, y + ch / 2 + 1, { size: cw > 30 ? 11 : 8.5, family: 'mono', weight: 700, color: '#f5f8fd', align: 'center' });
      if (T.capN <= 64 && T.count > 0) {
        if (isHead) text(ctx, 'head', x + cw - 4, y + 8, { size: 7.2, family: 'mono', weight: 700, color: C.pink, align: 'right' });
        if (isTail) text(ctx, 'tail', x + 3, y + ch - 3, { size: 7.2, family: 'mono', weight: 700, color: C.green });
      }
    }
    // head / tail göstergesi
    const hy = areaY + Math.floor(T.head / cols) * (ch + 5) + ch + 4;
    const ty = areaY + Math.floor(T.tail / cols) * (ch + 5) + ch + 4;
    // üretici & tüketici akışları
    text(ctx, `üretici (ISR): ${T.prod} B/s → head ${T.head}`, 40, 366, { size: 11, family: 'mono', weight: 700, color: C.pink });
    text(ctx, `tüketici (ana döngü): ${T.cons} B/s → tail ${T.tail}`, 40, 386, { size: 11, family: 'mono', weight: 700, color: C.green });
    const starve = T.starve > 0 && T.cons > T.prod;
    text(ctx, T.overrun > 0 && T.prod > T.cons ? `⚠ TAŞMA: üretici tüketiciden hızlı — ${T.overrun} bayt ezildi` : starve ? `tüketici aç kalıyor (boş okuma: ${T.starve})` : T.prod === T.cons ? 'akış dengede' : 'tampon güvenli aralıkta', 660, 386, { size: 10.2, family: 'mono', weight: 700, color: T.overrun > 0 && T.prod > T.cons ? C.red : starve ? C.amber : C.green, align: 'right' });
    // doluluk geçmişi grafiği
    rr(ctx, 38, 402, 610, 82, 10, 'rgba(5,10,19,0.7)', withAlpha(C.violet, 0.22), 1.1);
    const hx = 48, hy0 = 410, hw = 590, hh = 66;
    for (let i = 1; i < T.hist.length; i++) {
      const x0 = hx + ((i - 1) / 240) * hw, x1 = hx + (i / 240) * hw;
      const y0 = hy0 + hh - T.hist[i - 1] * hh, y1 = hy0 + hh - T.hist[i] * hh;
      line(ctx, x0, y0, x1, y1, { color: T.hist[i] > 0.95 ? C.red : C.violet, lw: 2 });
    }
    line(ctx, hx, hy0 + 4, hx + hw, hy0 + 4, { color: withAlpha(C.red, 0.35), lw: 1, dash: [5, 5] });
    text(ctx, 'doluluk geçmişi · kesikli çizgi = taşma sınırı', 48, 498, { size: 9.2, family: 'mono', color: 'rgba(206,222,246,0.55)' });
    text(ctx, `üretilen ${T.produced} · tüketilen ${T.consumed}`, 648, 498, { size: 9.2, family: 'mono', color: 'rgba(206,222,246,0.55)', align: 'right' });

    // ---- Sağ: CRC ----
    panelCard(ctx, 686, 14, 576, 492, { accent: C.green });
    pTitle(ctx, 706, 42, 'CRC & PAKET DOĞRULAMA · TEST DİZGİSİ “123456789”', C.green);
    const data = T.corrupt ? TEST.map((b, i) => (i === 4 ? b ^ 0x01 : b)) : TEST;
    const c8 = crc8(data), c16 = crc16(data), c32 = crc32(data);
    const ok = c8 === expected.c8 && c16 === expected.c16 && c32 === expected.c32;
    // baytlar
    hexDump(ctx, 706, 62, 536, data, { cellW: 50, cellH: 42, gap: 6, colors: T.corrupt ? C.red : C.green, t: T.simT, highlight: T.corrupt ? [4] : [Math.floor(mod(T.simT * 2, 9))], fontSize: 15 });
    text(ctx, T.corrupt ? 'byte[4] bozuldu: 0x35 → 0x34' : 'ASCII baytları: 0x31…0x39', 706, 124, { size: 10.2, family: 'mono', weight: 600, color: T.corrupt ? C.red : 'rgba(206,222,246,0.62)' });
    const cards = [
      ['CRC-8', 'poly 0x07 · init 0x00 · refin yok', hex(c8, 2), hex(expected.c8, 2), C.pink],
      ['CRC-16 / CCITT-FALSE', 'poly 0x1021 · init 0xFFFF · refin yok', hex(c16, 4), hex(expected.c16, 4), C.amber],
      ['CRC-32 / ISO-HDLC', 'poly 0x04C11DB7 · init 0xFFFFFFFF · yansıtmalı · xorout', hex(c32, 8), hex(expected.c32, 8), C.violet],
    ];
    cards.forEach((c, i) => {
      const yy = 146 + i * 88;
      const good = c[2] === c[3];
      rr(ctx, 706, yy, 536, 74, 12, withAlpha(good ? c[4] : C.red, 0.1), withAlpha(good ? c[4] : C.red, 0.42), 1.3);
      text(ctx, c[0], 722, yy + 24, { size: 12.5, family: 'mono', weight: 700, color: good ? c[4] : C.red });
      text(ctx, c[1], 722, yy + 44, { size: 8.8, family: 'mono', color: 'rgba(206,222,246,0.55)' });
      text(ctx, c[2], 1226, yy + 30, { size: 20, family: 'mono', weight: 700, color: '#f7faff', align: 'right' });
      text(ctx, good ? 'beklenen: ' + c[3] + ' ✓' : 'beklenen: ' + c[3] + ' ✕', 1226, yy + 54, { size: 9.6, family: 'mono', weight: 700, color: good ? C.green : C.red, align: 'right' });
    });
    // sonuç
    rr(ctx, 706, 420, 536, 70, 12, withAlpha(ok ? C.green : C.red, 0.12), withAlpha(ok ? C.green : C.red, 0.55), 1.5);
    text(ctx, ok ? 'PAKET GEÇERLİ ✓' : 'PAKET RED ✕  CRC uyuşmazlığı', 724, 452, { size: 17, family: 'mono', weight: 700, color: ok ? C.green : C.red });
    text(ctx, ok ? 'alıcı hesapladığı CRC’yi çerçevedekiyle karşılaştırdı: eşleşti' : 'tek bit hatası CRC-8/16/32’nin tümünde farklı sonuç üretti', 724, 474, { size: 10.2, family: 'mono', color: 'rgba(214,228,248,0.72)' });
    text(ctx, 'RTL: 115200 baud 8N1 → 11520 B/s → 64 B ring = 5,56 ms pay', 706, 506, { size: 9.4, family: 'mono', color: 'rgba(206,222,246,0.5)' });
  }

  return { destroy() { cancelAnimationFrame(raf); } };
}

void arrow; void circle;
