// Bölüm 07 — Haberleşme: UART, SPI, I²C, CAN (5 sahne)
import * as D from '../engine/draw.js';
import * as X from '../engine/embed.js';

const { TAU, clamp, lerp, prog, appear, withAlpha, mod, text, tag, panel, line, circle, arrow, roundRect, paragraph, photoCard } = D;
const ease = D.ease;
const { C, ep, pTitle, panelCard, rr, flowLine, flowDots, pulseRings, bitsRow, registerBox, chip, scope, digitalLane, stackWords, flowNode, statCard, progressBar, terminal, hexDump } = X;

// ===========================================================================
// SAHNE 1 — UART: Seri Hattın ABC'si
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header("UART: Seri Hattın ABC'si", 'Boşta yüksek; START(0) + 8 veri (LSB önce) + STOP(1). 115200 baud 8N1 → saniyede 11 520 bayt.', { leadWidth: 540 });

  // Üst: UART çerçevesi
  panelCard(ctx, 60, 165, 1480, 300, { accent: a });
  pTitle(ctx, 84, 197, 'UART ÇERÇEVESİ · 0x41 = “A” · 8N1 · 115200 BAUD', a);
  const bits = [0, 1, 0, 0, 0, 0, 0, 1, 0, 1];
  const labels = ['START', 'D0', 'D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'STOP'];
  const vals = ['0', '1', '0', '0', '0', '0', '0', '1', '0', '1'];
  const x0 = 110, w = 1380, cw = w / 10;
  const hiY = 250, loY = 358;
  const phase = mod(t * 0.45, 1);
  const curBit = Math.min(9, Math.floor(phase * 10));
  // Hücreler
  for (let i = 0; i < 10; i++) {
    const cx0 = x0 + i * cw;
    const hi = bits[i] === 1;
    const on = i === curBit;
    rr(ctx, cx0 + 2, 228, cw - 4, 166, 9, on ? withAlpha(C.sky, 0.13) : hi ? withAlpha(C.green, 0.08) : withAlpha(a, 0.07), on ? withAlpha(C.sky, 0.8) : hi ? withAlpha(C.green, 0.25) : withAlpha(a, 0.22), on ? 1.8 : 1);
    if (on) {
      const g = ctx.createLinearGradient(cx0, 0, cx0 + cw, 0);
      g.addColorStop(0, withAlpha(C.sky, 0)); g.addColorStop(0.5, withAlpha(C.sky, 0.10)); g.addColorStop(1, withAlpha(C.sky, 0));
      ctx.fillStyle = g; ctx.fillRect(cx0 + 4, 230, cw - 8, 162);
    }
    line(ctx, cx0 + 2, hi ? hiY : loY, cx0 + cw - 2, hi ? hiY : loY, { color: hi ? C.green : a, lw: on ? 4 : 3.2 });
    if (i > 0 && bits[i] !== bits[i - 1]) {
      line(ctx, cx0, hi ? loY : hiY, cx0, hi ? hiY : loY, { color: 'rgba(226,238,252,0.7)', lw: 2.6 });
    }
    text(ctx, labels[i], cx0 + cw / 2, 278, { size: 11, family: 'mono', weight: 700, color: on ? '#fff' : hi ? C.green : a, align: 'center' });
    text(ctx, vals[i], cx0 + cw / 2, 324, { size: 22, family: 'mono', weight: 700, color: '#f7faff', align: 'center' });
    // 16x örnekleme tikleri
    for (let k = 1; k < 4; k++) line(ctx, cx0 + (cw * k) / 4, 396, cx0 + (cw * k) / 4, 404, { color: on ? withAlpha(C.sky, 0.65) : 'rgba(198,216,240,0.3)', lw: 1 });
  }
  line(ctx, x0, loY, x0, hiY, { color: 'rgba(226,238,252,0.7)', lw: 2.6 });
  line(ctx, x0 + w, loY, x0 + w, bits[9] ? hiY : loY, { color: 'rgba(226,238,252,0.7)', lw: 2.6 });
  // Örnekleme imleci
  const sx = x0 + phase * w;
  line(ctx, sx, 222, sx, 408, { color: withAlpha(b, 0.75), lw: 1.6, dash: [4, 4] });
  const bitAt = bits[curBit];
  pulseRings(ctx, sx, bitAt ? hiY : loY, 7, t, C.sky, { count: 2, grow: 26, alpha: 0.4, lw: 1.6 });
  D.glowDot(ctx, sx, bitAt ? hiY : loY, 5, C.sky, 14, 0.95);
  circle(ctx, sx, 410, 4.5, { fill: b });
  // ilerleme şeridi
  rr(ctx, x0, 414, w, 6, 3, 'rgba(255,255,255,0.08)');
  rr(ctx, x0, 414, w * phase, 6, 3, withAlpha(C.sky, 0.85));
  text(ctx, '16× oversampling · her bitin ortasında örnekle', x0, 448, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(b, 0.86) });
  text(ctx, `bit ${curBit + 1} / 10 · çözülen: 0x41 “A”`, 1490, 448, { size: 12.5, family: 'mono', weight: 700, color: C.green, align: 'right' });

  // Alt sol: BRR
  registerBox(ctx, 60, 485, 760, {
    name: 'USART1_BRR', addr: '0x4001 1008', accent: b, highlight: 'DIV_Fraction', t, fieldH: 46, titleH: 30,
    fields: [
      { name: 'DIV_Mantissa[11:0]', bits: 12, color: b, bitsText: '48 (0x30)' },
      { name: 'DIV_Fraction[3:0]', bits: 4, color: a, bitsText: '13 (0xD)' },
      { name: 'reserved', bits: 16, color: 'rgba(150,170,198,0.5)' },
    ],
    note: 'USARTDIV = 90 MHz / (16 × 115200) = 48,828 → BRR = 0x030D (781) → 115 236,9 baud · hata +%0,032',
  });
  // BRR küçük hesap kartı
  panelCard(ctx, 60, 632, 760, 112, { accent: C.green });
  const small = [
    ['8N1 çerçeve', '10 bit / bayt', C.sky],
    ['Saniye', '11 520 bayt/s', C.green],
    ['Bayt süresi', '86,81 µs', a],
    ['Oversampling', '16× · OVER8 = 0', b],
  ];
  small.forEach((r, i) => {
    const xx = 84 + i * 184;
    text(ctx, r[0], xx, 662, { size: 9.8, family: 'mono', weight: 600, color: 'rgba(204,222,246,0.58)' });
    text(ctx, r[1], xx, 690, { size: 15.5, family: 'mono', weight: 700, color: r[2] });
    text(ctx, r[3] || '', xx, 716, { size: 10, family: 'mono', color: 'rgba(206,222,246,0.5)' });
  });

  // Sağ alt: terminal + foto
  terminal(ctx, 840, 485, 440, 260, [
    { prefix: '>', text: 'AT', color: '#eaf2fc' },
    { prefix: '<', text: 'OK', color: C.green },
    { prefix: '>', text: 'Merhaba Gömülü!', color: '#eaf2fc' },
    { prefix: '<', text: 'Merhaba Gömülü!', color: C.green },
    { prefix: '#', text: 'TX: 0x41 0x54 0x0D 0x0A', color: withAlpha(b, 0.9) },
  ], { title: 'USART1 · 115200 8N1', accent: a, reveal: mod(t * 0.22, 1.2), t, lineH: 34, fontSize: 12.5 });
  photoCard(ctx, 'img/history/logic-analyzer.webp', 1298, 485, 242, 260, {
    accent: b, t, badge: 'MANTIK ANALİZÖRÜ', caption: 'Tektronix TLA5204 — Vonvon, CC BY-SA 3.0', alignY: 0.5, tint: 0.15,
  });
}

// ===========================================================================
// SAHNE 2 — SPI: Saatle Uçan Bitler
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('SPI: Saatle Uçan Bitler', 'SCK, MOSI, MISO, NSS: iki kaydırmalı yazmaç saatle tam çift yönlü veri değişir; CPOL/CPHA dört kip tanımlar.', { leadWidth: 560 });

  // Sol: kaydırmalı yazmaç
  panelCard(ctx, 60, 165, 770, 350, { accent: a });
  pTitle(ctx, 84, 197, 'KAYDIRMALI YAZMAÇLAR · MASTER ↔ SLAVE', a);
  flowNode(ctx, 230, 268, 250, 70, 'MASTER (STM32)', 'SPI1 · MOSI → 0xA5', { color: a, active: true, t, size: 13 });
  flowNode(ctx, 640, 268, 250, 70, 'SLAVE (sensör)', 'MISO → 0x3C', { color: b, active: Math.sin(t * 3) > 0, t, size: 13 });
  // SCK & CS hatları
  flowLine(ctx, 356, 250, 514, 250, b, t, { alpha: 0.6, lw: 1.8, dash: [4, 6] });
  text(ctx, 'SCK', 435, 240, { size: 10, family: 'mono', weight: 700, color: b, align: 'center' });
  text(ctx, 'NSS = 0 (seçili)', 435, 300, { size: 10, family: 'mono', weight: 600, color: C.green, align: 'center' });
  // İki kaydırma dizisi
  const mBits = '10100101'.split(''); // 0xA5 MSB first
  const sBits = '00111100'.split(''); // 0x3C
  const shift = Math.floor(mod(t * 1.4, 8));
  const rowM = [], rowS = [];
  for (let i = 0; i < 8; i++) { rowM.push(mBits[(i + shift) % 8]); rowS.push(sBits[(i + shift) % 8]); }
  bitsRow(ctx, 112, 356, 320, 40, { bits: rowM, labels: rowM.map((_, i) => (i === 0 ? 'MOSI →' : '')), highlight: [0], t, size: 14, activeColor: a });
  bitsRow(ctx, 462, 356, 320, 40, { bits: rowS, labels: rowS.map((_, i) => (i === 7 ? '← MISO' : '')), highlight: [7], t, size: 14, activeColor: b });
  arrow(ctx, 438, 376, 458, 376, { color: withAlpha(a, 0.8), lw: 2.2, head: 7 });
  text(ctx, 'her SCK kenarında bir bit kayar: 8 darbe = 1 bayt', 112, 430, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(214,228,248,0.72)' });
  // SCK darbeleri
  digitalLane(ctx, 112, 450, 670, 40, (s, tt) => (Math.sin(TAU * (s * 8 - tt * 1.4)) > 0 ? 1 : 0), { color: b, label: 'SCK', labelW: 46, t });
  text(ctx, 'gönderilen: 0xA5', 112, 508, { size: 11.5, family: 'mono', weight: 700, color: a });
  text(ctx, 'alınan: 0x3C', 782, 508, { size: 11.5, family: 'mono', weight: 700, color: b, align: 'right' });

  // Sağ: 4 kip
  panelCard(ctx, 850, 165, 690, 350, { accent: b });
  pTitle(ctx, 874, 197, 'DÖRT SPI KİPİ · CPOL / CPHA', b);
  const modes = [['Kip 0', 0, 0], ['Kip 1', 0, 1], ['Kip 2', 1, 0], ['Kip 3', 1, 1]];
  const activeMode = Math.floor(mod(t * 0.6, 4));
  modes.forEach((m, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 874 + col * 324, y = 218 + row * 140;
    const on = i === activeMode;
    rr(ctx, x, y, 306, 126, 11, on ? withAlpha(C.violet, 0.14) : 'rgba(255,255,255,0.03)', withAlpha(on ? C.violet : C.soft, on ? 0.65 : 0.16), on ? 1.6 : 1.1);
    text(ctx, `${m[0]} · CPOL=${m[1]} CPHA=${m[2]}`, x + 12, y + 22, { size: 11, family: 'mono', weight: 700, color: on ? '#fff' : 'rgba(214,228,248,0.8)' });
    // SCK
    const sc = (s) => {
      const base = Math.sin(TAU * (s * 4 - t * 0.3)) > 0 ? 1 : 0;
      return (m[1] ? 1 - base : base);
    };
    digitalLane(ctx, x + 12, y + 32, 282, 34, sc, { color: b, label: 'SCK', labelW: 36, t, labelSize: 9.5 });
    // DATA: CPHA=0 ilk kenarda, CPHA=1 ikinci kenarda değişir
    const d0 = (s) => {
      const ph = mod(s * 4 - t * 0.3, 1);
      const edge = m[2] ? 0.5 : 0.0;
      if (m[1]) return mod(s * 4, 1) >= 0.5 ? 1 : 0;
      return (mod(s * 8, 1) > (m[2] ? 0.5 : 0.25) ? 1 : 0);
    };
    digitalLane(ctx, x + 12, y + 72, 282, 34, d0, { color: a, label: 'DATA', labelW: 40, t, labelSize: 9.5 });
    text(ctx, m[2] ? 'ikinci kenarda örnekle' : 'ilk kenarda örnekle', x + 294, y + 116, { size: 9.2, family: 'mono', color: 'rgba(206,222,246,0.55)', align: 'right' });
  });

  // Alt sol: CR1
  registerBox(ctx, 60, 532, 760, {
    name: 'SPI1_CR1', addr: '0x4001 3000', accent: a, highlight: 'BR', t, fieldH: 42, titleH: 30,
    fields: [
      { name: 'CPHA', bits: 1, color: C.sky, bitsText: '0' },
      { name: 'CPOL', bits: 1, color: b, bitsText: '0' },
      { name: 'MSTR', bits: 1, color: C.green, bitsText: '1' },
      { name: 'BR[2:0]', bits: 3, color: a, bitsText: '011' },
      { name: 'SPE', bits: 1, color: C.green, bitsText: '1' },
      { name: 'LSBFIRST', bits: 1, color: C.violet, bitsText: '0' },
      { name: 'reserved', bits: 24, color: 'rgba(150,170,198,0.5)' },
    ],
    note: 'CPOL/CPHA kip · MSTR ana · BR=011 → /16 · SPE aç · LSBFIRST=0 (MSB önce)',
  });

  // Alt sağ: osiloskop & hesap
  panelCard(ctx, 850, 532, 690, 212, { accent: C.green });
  pTitle(ctx, 874, 562, 'OSİLOSKOP · KİP 0 · 5,625 MHz', C.green);
  digitalLane(ctx, 874, 576, 642, 30, (s, tt) => (Math.sin(TAU * (s * 9 - tt * 0.7)) > 0 ? 1 : 0), { color: b, label: 'SCK', labelW: 42, t });
  digitalLane(ctx, 874, 610, 642, 30, (s) => (mod(s * 4.5, 1) > 0.28 ? 1 : 0), { color: a, label: 'MOSI', labelW: 42, t });
  digitalLane(ctx, 874, 644, 642, 30, (s) => (mod(s * 4.5 + 0.15, 1) > 0.35 ? 1 : 0), { color: C.violet, label: 'MISO', labelW: 42, t });
  text(ctx, 'f_SCK = 90 MHz / 2^(3+1) = 5,625 MHz · 8 bit = 1,42 µs', 874, 706, { size: 12.5, family: 'mono', weight: 700, color: '#f5f8fd' });
  text(ctx, 'SPI_SR: RXNE(0) · TXE(1) · BSY(7)', 1540, 706, { size: 10.5, family: 'mono', color: 'rgba(206,222,246,0.6)', align: 'right' });
}

// ===========================================================================
// SAHNE 3 — I²C: İki Telle Onlarca Cihaz
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('I²C: İki Telle Onlarca Cihaz', 'Açık toplayıcı SDA/SCL; START → adres + R/W → ACK → kayıt → tekrar START → veri → NACK → STOP.', { leadWidth: 560 });

  // Üst: I²C çerçevesi (SDA/SCL)
  panelCard(ctx, 60, 165, 1480, 345, { accent: a });
  pTitle(ctx, 84, 197, 'I²C İŞLEMİ · MPU-6050 (0x68) WHO_AM_I (0x75) OKUMA · 100 kHz', a);
  // Zaman dilimleri: START, addrW 8, ACK, reg 8, ACK, RSTART, addrR 8, ACK, data 8, NACK, STOP
  const segs = [
    { l: 'START', bits: '', w: 1.0, c: C.sky },
    { l: '0xD0', bits: '11010000', w: 2.3, c: a, sub: 'adres 0x68 + W' },
    { l: 'ACK', bits: '0', w: 0.7, c: C.green },
    { l: '0x75', bits: '01110101', w: 2.3, c: b, sub: 'kayıt adresi' },
    { l: 'ACK', bits: '0', w: 0.7, c: C.green },
    { l: 'S', bits: '', w: 0.9, c: C.sky, sub: 'tekrar START' },
    { l: '0xD1', bits: '11010001', w: 2.3, c: a, sub: 'adres 0x68 + R' },
    { l: 'ACK', bits: '0', w: 0.7, c: C.green },
    { l: '0x68', bits: '01101000', w: 2.3, c: C.violet, sub: 'WHO_AM_I verisi' },
    { l: 'NACK', bits: '1', w: 0.7, c: C.red },
    { l: 'STOP', bits: '', w: 1.0, c: C.sky },
  ];
  const totalW = segs.reduce((s, x) => s + x.w, 0);
  const tx0 = 92, tw = 1416;
  const cursor = mod(t * 0.07, 1) * totalW;
  let acc = 0;
  segs.forEach((sg, si) => {
    const sx = tx0 + (acc / totalW) * tw, sw = (sg.w / totalW) * tw;
    const active = cursor >= acc && cursor < acc + sg.w;
    rr(ctx, sx + 2, 222, sw - 4, 46, 8, active ? withAlpha(sg.c, 0.42) : withAlpha(sg.c, 0.09), withAlpha(sg.c, active ? 0.95 : 0.25), active ? 1.8 : 1);
    text(ctx, sg.l, sx + sw / 2, 240, { size: sg.l.length > 4 ? 10 : 11.5, family: 'mono', weight: 700, color: sg.c, align: 'center' });
    if (sg.sub) text(ctx, sg.sub, sx + sw / 2, 258, { size: 9.2, family: 'mono', color: 'rgba(206,222,246,0.58)', align: 'center' });
    // bit hücreleri
    if (sg.bits) {
      const bw = (sw - 8) / sg.bits.length;
      for (let k = 0; k < sg.bits.length; k++) {
        const v = sg.bits[k] === '1';
        rr(ctx, sx + 4 + k * bw, 286, bw - 2, 34, 5, v ? withAlpha(sg.c, 0.22) : 'rgba(255,255,255,0.04)', withAlpha(sg.c, 0.3), 1);
        text(ctx, sg.bits[k], sx + 4 + k * bw + bw / 2, 304, { size: 12, family: 'mono', weight: 700, color: v ? sg.c : 'rgba(206,222,246,0.6)', align: 'center' });
      }
    }
    acc += sg.w;
  });
  const curX = tx0 + (cursor / totalW) * tw;
  const beam = ctx.createLinearGradient(curX - 36, 0, curX + 36, 0);
  beam.addColorStop(0, 'rgba(255,255,255,0)'); beam.addColorStop(0.5, withAlpha(C.sky, 0.10)); beam.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = beam; ctx.fillRect(curX - 36, 216, 72, 118);
  line(ctx, curX, 214, curX, 334, { color: 'rgba(255,255,255,0.72)', lw: 1.6 });
  circle(ctx, curX, 334, 4.5, { fill: '#fff' });
  rr(ctx, tx0, 328, tw, 7, 3.5, 'rgba(255,255,255,0.08)');
  rr(ctx, tx0, 328, tw * (cursor / totalW), 7, 3.5, withAlpha(C.sky, 0.85));
  // SDA ve SCL dalgaları (şematik)
  const sdaY1 = 356, sdaY2 = 392, sclY1 = 436, sclY2 = 472;
  // SDA: çoğunlukla yüksek, bit hücrelerine göre alçalır
  ctx.save();
  ctx.strokeStyle = withAlpha(a, 0.9); ctx.lineWidth = 2.6; ctx.beginPath();
  ctx.moveTo(tx0, sdaY1);
  ctx.lineTo(tx0 + 20, sdaY1); ctx.lineTo(tx0 + 20, sdaY2); ctx.lineTo(tx0 + 78, sdaY2); ctx.lineTo(tx0 + 78, sdaY1);
  ctx.stroke();
  // SCL kare dalgalar
  ctx.strokeStyle = withAlpha(b, 0.85); ctx.lineWidth = 2.4; ctx.beginPath();
  ctx.moveTo(tx0, sclY1);
  for (let i = 0; i < 46; i++) {
    const xx = tx0 + 30 + i * 30;
    if (xx > 1504) break;
    ctx.lineTo(xx, sclY1); ctx.lineTo(xx, sclY2); ctx.lineTo(xx + 15, sclY2); ctx.lineTo(xx + 15, sclY1);
  }
  ctx.stroke();
  ctx.restore();
  text(ctx, 'SDA', 92, sdaY2 + 2, { size: 10.5, family: 'mono', weight: 700, color: a });
  text(ctx, 'SCL', 92, sclY2 + 2, { size: 10.5, family: 'mono', weight: 700, color: b });
  text(ctx, 'START: SCL yüksekken SDA düşer', 160, 402, { size: 10.2, family: 'mono', color: withAlpha(C.sky, 0.8) });
  text(ctx, 'her bayttan sonra 9. saatte ACK/NACK', 1260, 402, { size: 10.2, family: 'mono', weight: 600, color: withAlpha(C.green, 0.86), align: 'right' });
  text(ctx, '9 saat / bayt · 100 kHz’de bit 10 µs · adres+ACK 90 µs', 92, 502, { size: 11.2, family: 'mono', color: 'rgba(206,222,246,0.6)' });
  text(ctx, `ilerleme: %${Math.round((cursor / totalW) * 100)} · kayıt okuma sırası 0xD0→0x75→0xD1→0x68`, 1508, 502, { size: 11.2, family: 'mono', weight: 600, color: withAlpha(b, 0.86), align: 'right' });

  // Alt sol: açık toplayıcı devre
  panelCard(ctx, 60, 530, 720, 214, { accent: C.sky });
  pTitle(ctx, 84, 560, 'AÇIK TOPLAYICI HAT · PULL-UP', C.sky);
  // VDD ve direnç
  line(ctx, 110, 592, 630, 592, { color: withAlpha(C.sky, 0.8), lw: 2.4 });
  text(ctx, 'VDD 3.3 V', 110, 584, { size: 10.5, family: 'mono', weight: 700, color: C.sky });
  rr(ctx, 300, 580, 54, 24, 5, 'rgba(10,17,30,0.9)', withAlpha(C.sky, 0.8), 1.6);
  text(ctx, '4.7 kΩ', 327, 597, { size: 9.5, family: 'mono', weight: 700, color: C.sky, align: 'center' });
  line(ctx, 327, 592, 327, 630, { color: withAlpha(C.sky, 0.6), lw: 2 });
  line(ctx, 327, 630, 600, 630, { color: withAlpha(a, 0.8), lw: 2.6 });
  text(ctx, 'SDA', 610, 634, { size: 10.5, family: 'mono', weight: 700, color: a });
  // Transistörler
  const pull1 = Math.sin(t * 3) > 0.2, pull2 = Math.sin(t * 3 + 2) > 0.4;
  [[200, pull1, 'MASTER'], [450, pull2, 'SLAVE']].forEach(([tx, on, lab], i) => {
    line(ctx, tx, 630, tx, 654, { color: withAlpha(C.sky, 0.6), lw: 2 });
    circle(ctx, tx, 670, 16, { fill: on ? withAlpha(C.green, 0.28) : 'rgba(255,255,255,0.05)', stroke: withAlpha(on ? C.green : C.soft, 0.7), lw: 1.6 });
    text(ctx, 'FET', tx, 674, { size: 9, family: 'mono', weight: 700, color: on ? C.green : 'rgba(214,228,248,0.7)', align: 'center' });
    line(ctx, tx, 686, tx, 702, { color: 'rgba(210,226,248,0.4)', lw: 2 });
    line(ctx, tx - 12, 702, tx + 12, 702, { color: 'rgba(210,226,248,0.4)', lw: 2 });
    text(ctx, lab, tx, 724, { size: 9.8, family: 'mono', weight: 600, color: on ? C.green : 'rgba(206,222,246,0.55)', align: 'center' });
  });
  text(ctx, 'hattı yalnızca aşağı çeker; yüksek = direnç', 630, 686, { size: 10.5, family: 'mono', color: 'rgba(206,222,246,0.62)', align: 'right' });
  text(ctx, 't_r ≈ 0,8473 × 4,7 kΩ × 100 pF = 398 ns', 630, 712, { size: 10.8, family: 'mono', weight: 600, color: withAlpha(C.sky, 0.86), align: 'right' });

  // Alt sağ: I2C_CR1 & çözüm
  registerBox(ctx, 800, 530, 740, {
    name: 'I2C1_CR1', addr: '0x4000 5400', accent: b, highlight: 'START', t, fieldH: 42, titleH: 30,
    fields: [
      { name: 'PE', bits: 1, color: C.green, bitsText: '1' },
      { name: 'res', bits: 7, color: 'rgba(150,170,198,0.5)' },
      { name: 'START', bits: 1, color: b, bitsText: '1' },
      { name: 'STOP', bits: 1, color: C.red, bitsText: '0' },
      { name: 'ACK', bits: 1, color: C.green, bitsText: '1' },
      { name: 'reserved', bits: 21, color: 'rgba(150,170,198,0.5)' },
    ],
    note: 'PE(0) çevre birimini açar · START(8) işlemi başlatır · STOP(9) durdurur · ACK(10) onay üretir',
  });
  panelCard(ctx, 800, 676, 740, 68, { accent: C.green });
  text(ctx, 'I2C1_SR1: SB(0) ADDR(1) BTF(2) RXNE(6) AF(10) · I2C1_DR(0x4000 5410)', 822, 704, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.86)' });
  text(ctx, 'AF (NACK) bayrağı yanlış adres veya bağlantı yokluğunu bildirir', 822, 726, { size: 10.5, family: 'mono', color: 'rgba(206,222,246,0.58)' });
}

// ===========================================================================
// SAHNE 4 — CAN: Dayanıklı Sayaç Ağı
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('CAN: Dayanıklı Sayaç Ağı', 'Diferansiyel CAN_H/CAN_L, bit düzeyinde hakemlik, CRC-15 ve ACK. 500 kbit/s = 2 µs/bit, 18 tq @ 45 MHz.', { leadWidth: 560 });

  // Üst: CAN çerçevesi + diferansiyel
  panelCard(ctx, 60, 165, 1480, 290, { accent: a });
  pTitle(ctx, 84, 197, 'CAN 2.0A ÇERÇEVESİ · 11 BİT TANIMLAYICI · 500 kbit/s', a);
  const fields = [
    ['SOF', 1, a], ['ID[10:0]', 11, b], ['RTR', 1, C.violet], ['IDE', 1, C.violet], ['r0', 1, 'rgba(160,180,210,0.7)'],
    ['DLC', 4, C.green], ['DATA (0–8 B)', 26, C.sky], ['CRC-15', 15, C.amber], ['ACK', 2, C.green], ['EOF', 7, C.violet], ['IFS', 3, 'rgba(160,180,210,0.6)'],
  ];
  const totalBits = fields.reduce((s, f) => s + f[1], 0);
  const bx0 = 90, bw = 1420;
  let acc = 0;
  const bitPos = mod(t * 14, totalBits);
  fields.forEach((f, i) => {
    const fx = bx0 + (acc / totalBits) * bw, fw = (f[1] / totalBits) * bw;
    const active = bitPos >= acc && bitPos < acc + f[1];
    rr(ctx, fx + 1.5, 218, fw - 3, 42, 6, active ? withAlpha(f[2], 0.85) : withAlpha(f[2], 0.13), withAlpha(f[2], active ? 0.95 : 0.34), active ? 1.6 : 1);
    if (fw > 46) text(ctx, f[0], fx + fw / 2, 244, { size: 10, family: 'mono', weight: 700, color: active ? C.ink : f[2], align: 'center' });
    text(ctx, String(f[1]), fx + fw / 2, 276, { size: 9.2, family: 'mono', color: 'rgba(206,222,246,0.52)', align: 'center' });
    acc += f[1];
  });
  // diferansiyel grafik
  scope(ctx, 84, 292, 1416, 132, [
    { fn: (s, tt) => { const bit = Math.sin(TAU * (s * 12 - tt * 0.7)) > 0.15 ? 1 : 0; return bit ? 0.5 : -0.5; }, color: a, lw: 2.2 },
    { fn: (s, tt) => { const bit = Math.sin(TAU * (s * 12 - tt * 0.7)) > 0.15 ? 1 : 0; return bit ? -0.5 : 0.5; }, color: b, lw: 2.2 },
    { fn: (s, tt) => { const bit = Math.sin(TAU * (s * 12 - tt * 0.7)) > 0.15 ? 1 : 0; return bit ? 0.72 : -0.72; }, color: withAlpha(C.green, 0.8), lw: 1.8, dash: [5, 4] },
  ], { accent: a, label: null, gridX: 12, gridY: 4, centerLine: true, t });
  text(ctx, 'SOF → ID → kontrol → DLC → veri → CRC-15 → ACK → EOF', 100, 430, { size: 11.2, family: 'mono', weight: 600, color: 'rgba(214,228,248,0.7)' });

  // Alt sol: hakemlik
  panelCard(ctx, 60, 475, 720, 280, { accent: b });
  pTitle(ctx, 84, 507, 'BİT DÜZEYİNDE HAKEMLİK · 0x123 vs 0x122', b);
  const idA = '00100100011', idB = '00100100010';
  text(ctx, 'Düğüm A · 0x123', 96, 544, { size: 11, family: 'mono', weight: 700, color: a });
  text(ctx, 'Düğüm B · 0x122', 96, 590, { size: 11, family: 'mono', weight: 700, color: C.green });
  for (let i = 0; i < 11; i++) {
    const xx = 236 + i * 48;
    const aBit = idA[i], bBit = idB[i];
    const wired = aBit === '0' || bBit === '0' ? '0' : '1';
    const diff = aBit !== bBit;
    const hi = Math.floor(mod(t * 0.9, 11));
    rr(ctx, xx, 526, 42, 30, 6, withAlpha(a, diff ? 0.85 : 0.18), withAlpha(a, 0.5), 1);
    text(ctx, aBit, xx + 21, 546, { size: 12, family: 'mono', weight: 700, color: diff ? C.ink : a, align: 'center' });
    rr(ctx, xx, 572, 42, 30, 6, withAlpha(C.green, diff ? 0.85 : 0.18), withAlpha(C.green, 0.5), 1);
    text(ctx, bBit, xx + 21, 592, { size: 12, family: 'mono', weight: 700, color: diff ? C.ink : C.green, align: 'center' });
    rr(ctx, xx, 622, 42, 30, 6, i === hi ? withAlpha(b, 0.7) : 'rgba(255,255,255,0.05)', withAlpha(b, 0.34), 1);
    text(ctx, wired, xx + 21, 642, { size: 12, family: 'mono', weight: 700, color: '#f5f8fd', align: 'center' });
    if (diff) {
      text(ctx, 'A çekilir', xx + 21, 684, { size: 10, fontFamily: 'mono', family: 'mono', weight: 700, color: a, align: 'center' });
      text(ctx, 'B kazanır', xx + 21, 704, { size: 10, family: 'mono', weight: 700, color: C.green, align: 'center' });
    }
  }
  text(ctx, 'hat', 96, 642, { size: 11, family: 'mono', weight: 700, color: b });
  text(ctx, 'Hatta baskın 0 (dominant) belirler: 0baskın, 1 çekinik. Küçük ID = yüksek öncelik.', 84, 736, { size: 10.8, family: 'mono', color: 'rgba(206,222,246,0.6)' });

  // Alt sağ: bit timing
  panelCard(ctx, 800, 475, 740, 280, { accent: C.green });
  pTitle(ctx, 824, 507, 'BİT ZAMANLAMA · 18 tq · ÖRNEKLEME %88,9', C.green);
  const segs = [
    ['SYNC', 1, C.sky],
    ['BS1 = 15 tq', 15, a],
    ['BS2 = 2 tq', 2, b],
  ];
  let sx = 824;
  const sw0 = 692;
  segs.forEach((sg, i) => {
    const sw = (sg[1] / 18) * sw0;
    rr(ctx, sx, 534, sw - 4, 46, 8, withAlpha(sg[2], 0.3), withAlpha(sg[2], 0.7), 1.2);
    if (sw > 70) text(ctx, sg[0], sx + (sw - 4) / 2, 562, { size: 11.5, family: 'mono', weight: 700, color: sg[2], align: 'center' });
    sx += sw;
  });
  const spX = 824 + (16 / 18) * sw0;
  line(ctx, spX, 524, spX, 596, { color: C.green, lw: 2.2 });
  text(ctx, 'örnekleme noktası: 16/18 = %88,9', spX - 8, 614, { size: 11, family: 'mono', weight: 700, color: C.green, align: 'right' });
  const tt = [
    ['t_q', 'BRP 5 / 45 MHz = 111,11 ns', b],
    ['t_bit', '18 × 111,11 ns = 2,00 µs → 500 kbit/s', a],
    ['CAN_BTR', 'BRP=4 · TS1=14 · TS2=1 · SJW=1', C.violet],
    ['8 baytlık çerçeve', '≈ 111–130 bit → 222–260 µs', C.sky],
  ];
  tt.forEach((r, i) => {
    const yy = 622 + i * 28;
    text(ctx, r[0], 824, yy + 18, { size: 11, family: 'mono', weight: 700, color: r[2] });
    text(ctx, r[1], 1540, yy + 18, { size: 11, family: 'mono', color: 'rgba(224,236,250,0.82)', align: 'right' });
  });
  text(ctx, 'stuff bit: 5 aynı bit üst üste gelince bir zıt bit eklenir', 824, 744, { size: 10.2, family: 'mono', color: 'rgba(206,222,246,0.55)' });
}

// ===========================================================================
// SAHNE 5 — Protokol Seçimi: Hangi Tel, Ne Zaman?
// ===========================================================================
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Protokol Seçimi: Hangi Tel, Ne Zaman?', 'Hız, pin, mesafe, çoklu cihaz ve hata sezgisi: doğru protokol gereksinime en temiz karşılık verendir.', { leadWidth: 540 });

  const cards = [
    {
      n: 'UART', c: a, wires: '2 tel · TX/RX', speed: '9,6 k – 1 Mbit/s', topo: 'nokta-nokta, asenkron', err: 'eşlik (zayıf)', use: 'terminal, GPS, modem',
      wave: (s, tt) => (mod(s * 3 - tt * 0.22, 1) > 0.5 ? 1 : 0),
    },
    {
      n: 'SPI', c: b, wires: '4 tel + CS / köle', speed: '1 – 50 Mbit/s', topo: 'ana-köle, senkron', err: 'yok (uygulama)', use: 'ekran, SD, ADC, IMU',
      wave: (s, tt) => (Math.sin(TAU * (s * 8 - tt * 0.7)) > 0 ? 1 : 0),
    },
    {
      n: 'I²C', c: C.green, wires: '2 tel · SDA/SCL', speed: '100 k – 3,4 Mbit/s', topo: 'adresli çoklu cihaz', err: 'ACK / NACK', use: 'sensörler, EEPROM',
      wave: (s, tt) => (Math.sin(TAU * (s * 5 - tt * 0.4)) > 0.1 ? 1 : 0),
    },
    {
      n: 'CAN', c: C.violet, wires: '2 tel diferansiyel', speed: '125 k – 1 Mbit/s', topo: 'çoklu ana · hakemlik', err: 'CRC-15 · ACK · stuff', use: 'otomotiv, robot, fabrika',
      wave: (s, tt) => (Math.sin(TAU * (s * 4 - tt * 0.5)) > 0.25 ? 1 : 0),
    },
  ];
  const active = Math.floor(mod(t * 0.42, cards.length));
  cards.forEach((cd, i) => {
    const x = 60 + i * 375;
    const on = i === active;
    panelCard(ctx, x, 165, 355, 400, { accent: cd.c, fill: on ? D.mix('#08101c', cd.c, 0.1) : 'rgba(7,12,22,0.78)' });
    if (on) {
      ctx.save(); ctx.shadowColor = cd.c; ctx.shadowBlur = 20; ctx.strokeStyle = withAlpha(cd.c, 0.7); ctx.lineWidth = 1.8;
      roundRect(ctx, x, 165, 355, 400, 18); ctx.stroke(); ctx.restore();
    }
    text(ctx, cd.n, x + 22, 208, { size: 27, family: 'display', weight: 700, color: '#f7faff' });
    text(ctx, `0${i + 1}`, x + 333, 204, { size: 13, family: 'mono', weight: 700, color: cd.c, align: 'right' });
    rr(ctx, x + 20, 224, 315, 96, 12, 'rgba(5,10,19,0.75)', withAlpha(cd.c, 0.22), 1.1);
    // mini dalga
    const pts = [];
    ctx.save();
    ctx.strokeStyle = cd.c; ctx.lineWidth = 2.2; ctx.lineJoin = 'round'; ctx.shadowColor = cd.c; ctx.shadowBlur = 8;
    ctx.beginPath();
    for (let k = 0; k <= 120; k++) {
      const s = k / 120;
      const v = cd.wave(s, t) >= 0.5;
      const px = x + 32 + s * 290, py = v ? 246 : 296;
      if (k === 0) ctx.moveTo(px, py);
      else {
        const pv = cd.wave((k - 1) / 120, t) >= 0.5;
        if (v !== pv) { ctx.lineTo(px, pv ? 246 : 296); ctx.lineTo(px, py); } else ctx.lineTo(px, py);
      }
    }
    ctx.stroke(); ctx.restore();
    const rows = [['Tel', cd.wires], ['Hız', cd.speed], ['Topoloji', cd.topo], ['Hata', cd.err], ['Kullanım', cd.use]];
    rows.forEach((r, k) => {
      const yy = 340 + k * 42;
      text(ctx, r[0], x + 22, yy, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(198,216,240,0.55)' });
      text(ctx, r[1], x + 22, yy + 18, { size: 12.2, family: 'mono', weight: 600, color: k === 4 ? cd.c : 'rgba(232,241,252,0.88)' });
      if (k < 4) line(ctx, x + 22, yy + 27, x + 333, yy + 27, { color: 'rgba(255,255,255,0.06)', lw: 1 });
    });
  });

  // Alt: karar şeridi
  panelCard(ctx, 60, 585, 1480, 160, { accent: b });
  pTitle(ctx, 84, 615, 'KARAR AKIŞI', b);
  const flow = [
    ['Çok düğüm + gürültü?', 'CAN', C.violet],
    ['En yüksek hız, az cihaz?', 'SPI', b],
    ['Az pin, çok sensör?', 'I²C', C.green],
    ['Basit nokta-nokta?', 'UART', a],
  ];
  flow.forEach((f, i) => {
    const xx = 84 + i * 360;
    const on = i === active || Math.floor(mod(t * 0.42, 4)) === i;
    rr(ctx, xx, 636, 340, 62, 12, withAlpha(f[2], on ? 0.2 : 0.08), withAlpha(f[2], on ? 0.65 : 0.25), on ? 1.5 : 1.1);
    text(ctx, f[0], xx + 16, 660, { size: 12, family: 'body', color: 'rgba(226,238,252,0.86)' });
    text(ctx, `→ ${f[1]}`, xx + 16, 686, { size: 15, family: 'mono', weight: 700, color: f[2] });
    if (i < 3) arrow(ctx, xx + 342, 667, xx + 358, 667, { color: 'rgba(210,226,248,0.4)', lw: 2, head: 6 });
  });
  text(ctx, 'Karar ölçütleri: hız · tel sayısı · mesafe · çoklu cihaz · hata denetimi · yazılım karmaşıklığı', 84, 730, { size: 11.5, family: 'mono', color: 'rgba(206,222,246,0.62)' });
}

export function renderCh07(E) {
  E.backdrop();
  const fns = [scene1, scene2, scene3, scene4, scene5];
  (fns[E.sceneIndex] || fns[0])(E);
}
