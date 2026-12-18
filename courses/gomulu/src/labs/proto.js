// Lab 04 — UART/SPI/I²C Protokol Çözücü
// Mantık analizörü tarzı iz: UART çerçevesi, SPI kipleri, I²C adres/ACK; hata enjeksiyonu ve bayt çözümü.
import * as D from '../engine/draw.js';
import * as X from '../engine/embed.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, ctlToggle, readoutHtml, labTip, bindRange, bindSeg, bindToggle, setRO, fmtNum } from './common.js';

const { TAU, clamp, lerp, withAlpha, text, line, circle, arrow, panel, roundRect, mod } = D;
const { C, pTitle, panelCard, rr, digitalLane, bitsRow } = X;

const hex2 = (n) => `0x${Number(n).toString(16).toUpperCase().padStart(2, '0')}`;
const byteBitsLSB = (v) => Array.from({ length: 8 }, (_, i) => (v >> i) & 1);
const byteBitsMSB = (v) => Array.from({ length: 8 }, (_, i) => (v >> (7 - i)) & 1);

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Protokol çözücü mantık analizörü izi"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-proto', 'Protokol', [{ v: 'uart', l: 'UART' }, { v: 'spi', l: 'SPI' }, { v: 'i2c', l: 'I²C' }], 'uart')}
      <div class="ctl" data-proto="uart">${ctlSlider('r-ubyte', 'UART veri baytı', 32, 126, 1, 65, (v) => `${hex2(v)} '${String.fromCharCode(v)}'`)}</div>
      <div class="ctl" data-proto="uart">${ctlSeg('seg-baud', 'Baud hızı', [{ v: 9600, l: '9600' }, { v: 115200, l: '115200' }, { v: 921600, l: '921600' }], 115200)}</div>
      <div class="ctl" data-proto="uart">${ctlToggle('sw-uerr', 'Hata enjekte et', false, 'STOP biti 0 → framing hatası')}</div>
      <div class="ctl" data-proto="spi">${ctlSeg('seg-spi-mode', 'SPI kipi', [{ v: 0, l: '0 · 0/0' }, { v: 1, l: '1 · 0/1' }, { v: 2, l: '2 · 1/0' }, { v: 3, l: '3 · 1/1' }], 0)}</div>
      <div class="ctl" data-proto="spi">${ctlSlider('r-spibyte', 'MOSI veri baytı', 0, 255, 1, 165, (v) => hex2(v))}</div>
      <div class="ctl" data-proto="spi">${ctlToggle('sw-spierr', 'Köle kipi uyuşmazlığı', false, 'köle farklı CPHA kipinde')}</div>
      <div class="ctl" data-proto="i2c">${ctlSeg('seg-i2c-addr', 'Köle adresi', [{ v: 104, l: '0x68 (doğru)' }, { v: 105, l: '0x69 (yanlış)' }], 104)}</div>
      <div class="ctl" data-proto="i2c">${ctlSlider('r-i2creg', 'Kayıt adresi', 0, 127, 1, 117, (v) => hex2(v))}</div>
      <div class="ctl" data-proto="i2c">${ctlToggle('sw-i2cerr', 'Köle yanıt vermiyor', false, 'ilk adres baytı NACK')}</div>
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-frame', l: 'Çerçeve', big: true }, { id: 'ro-bytes', l: 'Çözülen baytlar', big: true },
        { id: 'ro-time', l: 'Zamanlama' }, { id: 'ro-reg', l: 'Kayıt / ayar' }, { id: 'ro-status', l: 'Durum' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = {
    proto: 'uart', ubyte: 65, baud: 115200, uerr: false,
    spiMode: 0, spibyte: 165, spierr: false,
    i2cAddr: 104, i2cReg: 117, i2cErr: false, simT: 0,
  };
  const $ = (s) => root.querySelector(s);
  function showProto() {
    root.querySelectorAll('[data-proto]').forEach((el) => { el.style.display = el.dataset.proto === state.proto ? '' : 'none'; });
  }
  bindSeg(root, 'seg-proto', state, 'proto', showProto);
  bindRange(root, 'r-ubyte', state, 'ubyte', (v) => `${hex2(v)} '${String.fromCharCode(v)}'`);
  bindSeg(root, 'seg-baud', state, 'baud', () => {}, (v) => Number(v));
  bindToggle(root, 'sw-uerr', state, 'uerr');
  bindSeg(root, 'seg-spi-mode', state, 'spiMode', () => {}, (v) => Number(v));
  bindRange(root, 'r-spibyte', state, 'spibyte', (v) => hex2(v));
  bindToggle(root, 'sw-spierr', state, 'spierr');
  bindSeg(root, 'seg-i2c-addr', state, 'i2cAddr', () => {}, (v) => Number(v));
  bindRange(root, 'r-i2creg', state, 'i2cReg', (v) => hex2(v));
  bindToggle(root, 'sw-i2cerr', state, 'i2cErr');
  showProto();

  let raf = 0, last = performance.now();
  const loop = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    state.simT += dt;
    if (state.proto === 'uart') computeUart();
    else if (state.proto === 'spi') computeSpi();
    else computeI2c();
    draw(state.simT);
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop); last = performance.now();

  function computeUart() {
    const bits = [0, ...byteBitsLSB(state.ubyte), state.uerr ? 0 : 1];
    const baud = state.baud;
    const byteTime = 10 / baud * 1000;
    const div = 90e6 / (16 * baud);
    const brr = ((Math.floor(div) << 4) | Math.round((div - Math.floor(div)) * 16)) & 0xffff;
    const actual = 90e6 / brr;
    setRO(root, 'ro-frame', `0x${state.ubyte.toString(16).toUpperCase().padStart(2, '0')} '${String.fromCharCode(state.ubyte)}'`);
    setRO(root, 'ro-bytes', state.uerr ? 'HATA: çerçeve reddedildi' : `0x${state.ubyte.toString(16).toUpperCase().padStart(2, '0')}`);
    setRO(root, 'ro-time', `${(1000 / baud).toFixed(2)} µs/bit · ${byteTime.toFixed(2)} ms/bayt`);
    setRO(root, 'ro-reg', `BRR=0x${brr.toString(16).toUpperCase().padStart(4, '0')} · ${Math.round(actual)} baud (hata %${((actual - baud) / baud * 100).toFixed(3)})`);
    setRO(root, 'ro-status', state.uerr ? 'FRAMING ERROR: STOP=0' : '8N1 çerçeve geçerli');
  }
  function computeSpi() {
    const fSck = 90e6 / 16;
    const rx = state.spierr ? ((state.spibyte ^ 0xff) & 0xff) : 0x3c;
    setRO(root, 'ro-frame', `MOSI ${hex2(state.spibyte)} → MISO ${state.spierr ? '0x??' : hex2(rx)}`);
    setRO(root, 'ro-bytes', state.spierr ? `hatalı ${hex2(rx)} (kip uyuşmazlığı)` : `TX ${hex2(state.spibyte)} · RX ${hex2(rx)}`);
    setRO(root, 'ro-time', `${fmtNum(fSck / 1e6, 3)} MHz SCK · ${fmtNum(8 / fSck * 1e6, 2)} µs/bayt`);
    setRO(root, 'ro-reg', `SPI1_CR1: CPOL=${state.spiMode >> 1} CPHA=${state.spiMode & 1} MSTR=1 BR=011 (/16)`);
    setRO(root, 'ro-status', state.spierr ? 'KİP UYUŞMAZLIĞI: yanlış örnekleme' : `Kip ${state.spiMode} · tam çift yönlü`);
  }
  function i2cSeq() {
    const addrW = (state.i2cAddr << 1) | 0, addrR = (state.i2cAddr << 1) | 1;
    const seq = [{ t: 'S' }];
    if (state.i2cErr) {
      seq.push({ t: 'byte', val: addrW, ack: false, label: hex2(addrW) }); seq.push({ t: 'P' });
      return { seq, data: null, ok: false, reason: 'NACK: adres baytı onaylanmadı' };
    }
    seq.push({ t: 'byte', val: addrW, ack: true, label: hex2(addrW) });
    seq.push({ t: 'byte', val: state.i2cReg, ack: true, label: hex2(state.i2cReg) });
    seq.push({ t: 'Sr' });
    seq.push({ t: 'byte', val: addrR, ack: true, label: hex2(addrR) });
    if (state.i2cAddr === 0x68) {
      const data = state.i2cReg === 0x75 ? 0x68 : 0x00;
      seq.push({ t: 'byte', val: data, ack: false, label: hex2(data) });
      return { seq, data, ok: true, reason: 'işlem tamam (NACK = okuma sonu)' };
    }
    seq.push({ t: 'P' });
    return { seq, data: null, ok: false, reason: 'NACK: tanınmayan adres' };
  }
  function computeI2c() {
    const r = i2cSeq();
    const bytes = r.seq.filter((s) => s.t === 'byte');
    if (r.ok) {
      setRO(root, 'ro-frame', `S · ${hex2((state.i2cAddr << 1))} · ${hex2(state.i2cReg)} · Sr · ${hex2((state.i2cAddr << 1) | 1)} · ${hex2(r.data)} · NACK · P`);
      setRO(root, 'ro-bytes', `${hex2((state.i2cAddr << 1) | 1)} → ${hex2(r.data)} (WHO_AM_I)`);
      setRO(root, 'ro-time', `100 kHz · bit 10 µs · ${bytes.length} bayt + adres ≈ ${bytes.length * 90 + 30} µs`);
      setRO(root, 'ro-reg', `7-bit adres ${hex2(state.i2cAddr)} → yaz ${hex2(state.i2cAddr << 1)} / oku ${hex2((state.i2cAddr << 1) | 1)}`);
      setRO(root, 'ro-status', 'ACK alındı · veri geçerli');
    } else {
      setRO(root, 'ro-frame', `S · ${hex2((state.i2cAddr << 1))} · NACK · P`);
      setRO(root, 'ro-bytes', '— (işlem durduruldu)');
      setRO(root, 'ro-time', `100 kHz · ≈ 120 µs sonra STOP`);
      setRO(root, 'ro-reg', `7-bit adres ${hex2(state.i2cAddr)} → ${hex2(state.i2cAddr << 1)}`);
      setRO(root, 'ro-status', r.reason);
    }
  }

  function draw(t) {
    prepare();
    labBg(ctx, '#fb7185', '#67e8f9');
    if (state.proto === 'uart') drawUart(t);
    else if (state.proto === 'spi') drawSpi(t);
    else drawI2c(t);
  }

  function sidePanel(title, rows, accent, extra = null) {
    panelCard(ctx, 820, 14, 442, 492, { accent });
    pTitle(ctx, 842, 44, title, accent);
    rows.forEach((r, i) => {
      const yy = 74 + i * 62;
      rr(ctx, 842, yy, 398, 52, 10, 'rgba(255,255,255,0.032)', withAlpha(accent, 0.2), 1.1);
      text(ctx, r[0], 856, yy + 20, { size: 9.8, family: 'mono', weight: 600, color: 'rgba(204,222,246,0.6)' });
      text(ctx, r[1], 1226, yy + 22, { size: 13.5, family: 'mono', weight: 700, color: r[2] || '#f5f8fd', align: 'right' });
      if (r[3]) text(ctx, r[3], 856, yy + 41, { size: 9.6, family: 'mono', color: 'rgba(206,222,246,0.52)' });
    });
    if (extra) extra();
  }

  function drawUart(t) {
    panelCard(ctx, 18, 14, 786, 492, { accent: C.pink });
    pTitle(ctx, 40, 44, 'UART TX · 8N1 · BİT HÜCRELERİ VE 16× ÖRNEKLEME', C.pink);
    const bits = [0, ...byteBitsLSB(state.ubyte), state.uerr ? 0 : 1];
    const labels = ['START', 'D0', 'D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', state.uerr ? 'STOP!' : 'STOP'];
    const x0 = 50, w = 720, cw = w / 10;
    const hiY = 150, loY = 286;
    const curBit = Math.floor(mod(t * 0.38, 1) * 10);
    // idle seviyesi ve hücreler
    line(ctx, 30, hiY, x0, hiY, { color: 'rgba(226,238,252,0.75)', lw: 3 });
    for (let i = 0; i < 10; i++) {
      const cx0 = x0 + i * cw;
      const hi = bits[i] === 1;
      const error = state.uerr && i === 9;
      const on = i === curBit;
      rr(ctx, cx0 + 2, 104, cw - 4, 250, 8, on ? withAlpha(error ? C.red : C.pink, 0.11) : 'rgba(255,255,255,0.018)', withAlpha(error ? C.red : C.pink, on ? 0.55 : 0.14), 1.2);
      line(ctx, cx0 + 2, hi ? hiY : loY, cx0 + cw - 2, hi ? hiY : loY, { color: error ? C.red : hi ? C.green : C.pink, lw: 3.4 });
      if (i > 0 && bits[i] !== bits[i - 1]) line(ctx, cx0, hi ? loY : hiY, cx0, hi ? hiY : loY, { color: 'rgba(226,238,252,0.75)', lw: 2.8 });
      text(ctx, labels[i], cx0 + cw / 2, 124, { size: 10.2, family: 'mono', weight: 700, color: error ? C.red : hi ? C.green : C.pink, align: 'center' });
      text(ctx, String(bits[i]), cx0 + cw / 2, 214, { size: 22, family: 'mono', weight: 700, color: '#f8faff', align: 'center' });
      for (let k = 1; k < 8; k++) line(ctx, cx0 + (cw * k) / 8, 332, cx0 + (cw * k) / 8, 342, { color: k === 4 ? withAlpha(C.sky, 0.8) : 'rgba(198,216,240,0.28)', lw: k === 4 ? 2 : 1 });
      if (on) {
        // örnekleme noktası: bitin ortası
        const sxm = cx0 + cw / 2;
        line(ctx, sxm, 96, sxm, 360, { color: withAlpha(C.sky, 0.8), lw: 1.8, dash: [4, 4] });
        circle(ctx, sxm, bits[i] ? hiY : loY, 6, { fill: C.sky });
      }
    }
    line(ctx, x0 + w, bits[9] ? hiY : loY, x0 + w + 20, hiY, { color: 'rgba(226,238,252,0.75)', lw: 3 });
    text(ctx, '16× oversampling: her bitin ortasında örnekle', 50, 380, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(C.sky, 0.86) });
    // çerçeve özeti
    const valid = !state.uerr;
    rr(ctx, 50, 398, 720, 82, 12, withAlpha(valid ? C.green : C.red, 0.1), withAlpha(valid ? C.green : C.red, 0.44), 1.3);
    text(ctx, valid ? `ÇÖZÜLEN BAYT: ${hex2(state.ubyte)} · '${String.fromCharCode(state.ubyte)}'` : 'ÇERÇEVE HATASI · STOP BİTİ 0 GELDİ', 68, 432, { size: 17, family: 'mono', weight: 700, color: valid ? C.green : C.red });
    text(ctx, valid ? 'başlangıç(0) + 8 veri (LSB önce) + durdurma(1) · 10 bit/bayt' : 'alıcı çerçeveyi reddeder; hata bayrağı (FE) yükselir', 68, 458, { size: 10.6, family: 'mono', color: 'rgba(214,228,248,0.7)' });
    const baud = state.baud, div = 90e6 / (16 * baud);
    const brr = ((Math.floor(div) << 4) | Math.round((div - Math.floor(div)) * 16));
    sidePanel('UART ÇÖZÜM & REGISTER', [
      ['Veri baytı', `${hex2(state.ubyte)} '${String.fromCharCode(state.ubyte)}'`, C.pink, 'kullanıcı kaydırıcısı'],
      ['Baud / çerçeve', `${baud} · 8N1`, C.sky, '10 bit = 1 bayt'],
      ['Bayt süresi', `${(10 / baud * 1e6).toFixed(1)} µs`, C.green, `saniyede ${Math.round(baud / 10)} bayt`],
      ['USARTDIV', fmtNum(div, 4), C.amber, '90 MHz PCLK2 / (16 × baud)'],
      ['USART1_BRR', `0x${brr.toString(16).toUpperCase().padStart(4, '0')}`, C.violet, `gerçek ${Math.round(90e6 / brr)} baud`],
      ['Durum', state.uerr ? 'FRAMING ERROR' : 'GEÇERLİ', state.uerr ? C.red : C.green],
    ], C.pink);
  }

  function drawSpi(t) {
    panelCard(ctx, 18, 14, 786, 492, { accent: C.sky });
    const mode = state.spiMode, cpol = mode >> 1, cpha = mode & 1;
    pTitle(ctx, 40, 44, `SPI · KİP ${mode} (CPOL=${cpol}, CPHA=${cpha}) · MOSI ${hex2(state.spibyte)} · MISO 0x3C`, C.sky);
    const x0 = 116, w = 652, yCs = 86, ySck = 158, yMosi = 250, yMiso = 342;
    digitalLane(ctx, 46, yCs, 720, 42, (s) => (s > 0.05 && s < 0.97 ? 0 : 1), { color: C.pink, label: 'CS', labelW: 52, t });
    // SCK: 8 darbe; CPOL boşta ona göre
    const bitW = w / 8;
    const sckFn = (s, tt) => {
      if (s < 0.07 || s > 0.95) return cpol;
      const u = (s - 0.07) / 0.88 * 8;
      const ph = mod(u, 1);
      const first = ph < 0.5 ? cpol : 1 - cpol;
      return first;
    };
    digitalLane(ctx, 46, ySck, 720, 44, sckFn, { color: C.sky, label: 'SCK', labelW: 52, t, lw: 2.6 });
    // bit hücreleri
    const mBits = byteBitsMSB(state.spibyte);
    const sBits = byteBitsMSB(0x3c);
    for (let i = 0; i < 8; i++) {
      const bx = x0 + i * bitW;
      const activeBit = Math.floor(mod(t * 0.5, 1) * 8);
      rr(ctx, bx + 2, 112, bitW - 4, 48, 7, i === activeBit ? withAlpha(C.sky, 0.16) : 'rgba(255,255,255,0.028)', withAlpha(C.sky, i === activeBit ? 0.55 : 0.14), 1.1);
      text(ctx, `b${7 - i}`, bx + 10, 130, { size: 8.8, family: 'mono', color: 'rgba(206,222,246,0.5)' });
      text(ctx, String(mBits[i]), bx + bitW / 2, 146, { size: 14, family: 'mono', weight: 700, color: C.amber, align: 'center' });
    }
    // MOSI / MISO dalgaları
    const dataLane = (y, bits, label, color) => {
      digitalLane(ctx, 46, y, 720, 50, (s) => {
        if (s < 0.07 || s > 0.95) return 0.5;
        const idx = Math.min(7, Math.floor(((s - 0.07) / 0.88) * 8));
        return bits[idx];
      }, { color, label, labelW: 52, t, lw: 2.6 });
      text(ctx, '0', 116, y + 12, { size: 8.8, family: 'mono', color: 'rgba(206,222,246,0.4)' });
    };
    dataLane(yMosi, mBits, 'MOSI', C.amber);
    dataLane(yMiso, sBits, 'MISO', C.green);
    // örnekleme işaretleri
    for (let i = 0; i < 8; i++) {
      const edgePhase = cpha ? 0.75 : 0.25; // ilk/ikinci kenar
      const sx = x0 + (i + edgePhase) * bitW;
      line(ctx, sx, 196, sx, 396, { color: withAlpha(C.amber, 0.35), lw: 1.3, dash: [4, 4] });
      circle(ctx, sx, yMosi + 24, 4, { fill: C.amber });
    }
    text(ctx, `örnekleme: ${cpha ? 'ikinci' : 'ilk'} SCK kenarı (CPHA=${cpha})`, 46, 424, { size: 11, family: 'mono', weight: 600, color: withAlpha(C.amber, 0.86) });
    // decode kutusu
    const rxOk = !state.spierr;
    rr(ctx, 46, 440, 720, 50, 11, withAlpha(rxOk ? C.green : C.red, 0.1), withAlpha(rxOk ? C.green : C.red, 0.42), 1.2);
    text(ctx, rxOk ? `TX 0xA5 → RX 0x3C · tam çift yönlü · 8 SCK darbesi` : 'KÖLE FARKLI KİPTE: MISO baytı yanlış örneklenir (0x??)', 62, 471, { size: 12.5, family: 'mono', weight: 700, color: rxOk ? C.green : C.red });
    sidePanel('SPI ÇÖZÜM & REGISTER', [
      ['Kip', `CPOL=${cpol} · CPHA=${cpha}`, C.sky, `boşta SCK ${cpol ? 'yüksek' : 'düşük'} · ${cpha ? 'ikinci' : 'ilk'} kenar`],
      ['MOSI (TX)', hex2(state.spibyte), C.amber, 'MSB önce, 8 bit'],
      ['MISO (RX)', rxOk ? '0x3C' : '0x?? (hata)', rxOk ? C.green : C.red, state.spierr ? 'köle CPHA uyuşmuyor' : 'köle yanıtı'],
      ['SCK frekansı', `${fmtNum(90e6 / 16 / 1e6, 3)} MHz`, C.violet, 'BR=011 → 90 MHz / 2^(3+1)'],
      ['Bayt süresi', `${fmtNum(8 / (90e6 / 16) * 1e6, 2)} µs`, C.green, '8 bit / SCK'],
      ['Durum', state.spierr ? 'KİP HATASI' : 'GEÇERLİ', state.spierr ? C.red : C.green],
    ], C.sky);
  }

  function drawI2c(t) {
    panelCard(ctx, 18, 14, 786, 492, { accent: C.green });
    const { seq, ok, reason, data } = i2cSeq();
    pTitle(ctx, 40, 44, `I²C · 100 kHz · ${hex2(state.i2cAddr)} ADRESİ · KAYIT ${hex2(state.i2cReg)}`, C.green);
    // zaman dilimlerini hesapla: her bit 1 birim, byte 9 birim (8+ack), S/Sr/P 2 birim
    const units = seq.reduce((s, seg) => s + (seg.t === 'byte' ? 9 : 2), 0);
    const x0 = 52, w = 716;
    const uw = w / units;
    let clockIdx = 0;
    const clocks = [];
    let cursor = 0;
    seq.forEach((seg) => {
      if (seg.t === 'byte') {
        const bits = byteBitsMSB(seg.val);
        for (let i = 0; i < 8; i++) clocks.push({ kind: 'bit', v: bits[i], seg, cursor });
        clocks.push({ kind: 'ack', v: seg.ack ? 0 : 1, seg, cursor });
      } else {
        clocks.push({ kind: seg.t, v: 1, seg, cursor });
      }
      cursor += seg.t === 'byte' ? 9 : 2;
    });
    // SCL: her bit hücresinde 1 darbe (S/Sr/P için özel)
    const sclFn = (s) => {
      const u = s * units;
      // hangi hücredeyiz
      const c = clocks.find((cl) => u >= cl.cursor && u < cl.cursor + (cl.kind === 'bit' || cl.kind === 'ack' ? 1 : 2));
      if (!c) return 1;
      if (c.kind === 'bit' || c.kind === 'ack') {
        const ph = u - c.cursor;
        return ph > 0.15 && ph < 0.7 ? 1 : 0;
      }
      // start/stop: SCL yüksek
      if (c.kind === 'S' || c.kind === 'P') return (u - c.cursor) > 0.35 && (u - c.cursor) < 0.95 ? 1 : 0;
      return 1;
    };
    const sdaFn = (s) => {
      const u = s * units;
      const c = clocks.find((cl) => u >= cl.cursor && u < cl.cursor + (cl.kind === 'bit' || cl.kind === 'ack' ? 1 : 2));
      if (!c) return 1;
      if (c.kind === 'bit' || c.kind === 'ack') return c.v;
      if (c.kind === 'S') { const ph = u - c.cursor; return ph > 0.55 ? 0 : 1; }
      if (c.kind === 'P') { const ph = u - c.cursor; return ph > 0.55 ? 1 : 0; }
      // Sr: SDA yükselt sonra düşür
      const ph = u - c.cursor; return (ph > 0.3 && ph < 0.75) ? 1 : 0;
    };
    // SCL & SDA
    digitalLane(ctx, 46, 120, 722, 96, sclFn, { color: C.sky, label: 'SCL', labelW: 50, t, lw: 3, samples: 600 });
    digitalLane(ctx, 46, 226, 722, 96, sdaFn, { color: C.green, label: 'SDA', labelW: 50, t, lw: 3, samples: 600 });
    // bayt / koşul etiketleri
    let ubase = 0;
    seq.forEach((seg) => {
      const sx = x0 + ubase * uw;
      const sw = (seg.t === 'byte' ? 9 : 2) * uw;
      const active = mod(t * 6, units) >= ubase && mod(t * 6, units) < ubase + (seg.t === 'byte' ? 9 : 2);
      if (seg.t === 'byte') {
        rr(ctx, sx + 2, 70, sw - 4, 38, 7, active ? withAlpha(C.pink, 0.22) : 'rgba(255,255,255,0.03)', withAlpha(C.pink, active ? 0.6 : 0.18), 1.1);
        text(ctx, `${seg.label}${seg.ack ? ' +ACK' : ' +NACK'}`, sx + sw / 2, 94, { size: 10.5, family: 'mono', weight: 700, color: seg.ack ? C.green : C.pink, align: 'center' });
        // bit hücreleri
        const bb = byteBitsMSB(seg.val);
        for (let k = 0; k < 8; k++) {
          const cx = sx + k * uw;
          text(ctx, String(bb[k]), cx + uw / 2, 352, { size: 8.2, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.8)', align: 'center' });
        }
        text(ctx, seg.ack ? 'ACK' : 'NACK', sx + 8.5 * uw, 352, { size: 7.8, family: 'mono', weight: 700, color: seg.ack ? C.green : C.pink, align: 'center' });
        line(ctx, sx, 328, sx, 364, { color: 'rgba(255,255,255,0.12)', lw: 1 });
      } else {
        rr(ctx, sx + 1, 70, sw - 2, 38, 7, active ? withAlpha(C.violet, 0.28) : 'rgba(255,255,255,0.03)', withAlpha(C.violet, 0.4), 1);
        text(ctx, seg.t, sx + sw / 2, 94, { size: 10, family: 'mono', weight: 700, color: C.violet, align: 'center' });
      }
      ubase += seg.t === 'byte' ? 9 : 2;
    });
    // imleç
    const curX = x0 + mod(t * 6, units) * uw;
    line(ctx, curX, 64, curX, 368, { color: 'rgba(255,255,255,0.55)', lw: 1.4 });
    // decode kutusu
    rr(ctx, 46, 388, 722, 100, 12, withAlpha(ok ? C.green : C.red, 0.09), withAlpha(ok ? C.green : C.red, 0.42), 1.2);
    text(ctx, ok ? `OKUMA: ${hex2(state.i2cReg)} → ${hex2(data)}${state.i2cReg === 0x75 ? '  (WHO_AM_I = 0x68)' : '  (bu kayıt 0x00 döndü)'}` : reason, 62, 422, { size: 15.5, family: 'mono', weight: 700, color: ok ? C.green : C.red });
    text(ctx, 'S → addr+W → ACK → reg → ACK → Sr → addr+R → ACK → data → NACK → P', 62, 448, { size: 10.5, family: 'mono', color: 'rgba(214,228,248,0.72)' });
    text(ctx, `saat: ${ok ? '5 bayt' : '1 bayt'} + onay · 100 kHz'de bit 10 µs`, 62, 472, { size: 10.5, family: 'mono', weight: 600, color: withAlpha(C.sky, 0.85) });
    sidePanel('I²C ÇÖZÜM & REGISTER', [
      ['Adres (7 bit)', hex2(state.i2cAddr), C.green, `yaz ${hex2(state.i2cAddr << 1)} · oku ${hex2((state.i2cAddr << 1) | 1)}`],
      ['Kayıt adresi', hex2(state.i2cReg), C.violet, state.i2cReg === 0x75 ? 'WHO_AM_I' : 'MPU-6050 diğer kayıt'],
      ['Okunan veri', ok ? hex2(data) : '—', ok ? C.green : C.red, state.i2cReg === 0x75 ? 'beklenen 0x68' : '—'],
      ['Hız / bit süresi', '100 kHz · 10 µs', C.sky, 'standart kip'],
      ['Yükselme süresi', '≈ 398 ns', C.amber, '0,8473 × 4,7 kΩ × 100 pF'],
      ['Durum', ok ? 'ACK · GEÇERLİ' : 'NACK · DURDURULDU', ok ? C.green : C.red],
    ], C.green);
  }

  return { destroy() { cancelAnimationFrame(raf); } };
}

void TAU; void arrow; void circle; void roundRect; void bitsRow;
