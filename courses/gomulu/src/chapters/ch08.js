// Bölüm 08 — DMA, Bellek ve Hata Ayıklama (4 sahne)
import * as D from '../engine/draw.js';
import * as X from '../engine/embed.js';

const { TAU, clamp, lerp, prog, appear, withAlpha, mod, text, tag, panel, line, circle, arrow, roundRect, paragraph, photoCard } = D;
const ease = D.ease;
const { C, ep, pTitle, panelCard, rr, flowLine, flowDots, pulseRings, bitsRow, registerBox, chip, scope, digitalLane, stackWords, flowNode, statCard, progressBar, terminal, hexDump, miniPlot, bitStream } = X;

// ===========================================================================
// SAHNE 1 — DMA: CPU'ya El Sıkışmadan Veri Taşımak
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header("DMA: CPU'ya El Sıkışmadan Veri Taşımak", 'ADC → DR → DMA2 → SRAM dairesel tampon; CPU yalnızca yarım/tam tampon kesmesiyle uyanır.', { leadWidth: 540 });

  // Sol üst: veri yolu
  panelCard(ctx, 60, 165, 770, 350, { accent: a });
  pTitle(ctx, 84, 197, 'DMA VERİ YOLU · ADC → SRAM', a);
  flowNode(ctx, 185, 290, 180, 66, 'ADC1', 'DR · 0x4001 204C', { color: b, active: true, t, size: 13 });
  flowNode(ctx, 430, 290, 200, 70, 'DMA2_S0', 'PAR → M0AR', { color: a, active: Math.sin(t * 5) > -0.2, t, size: 13 });
  flowNode(ctx, 680, 290, 180, 66, 'SRAM', 'buf[256]', { color: C.green, active: Math.sin(t * 5 + 1) > 0, t, size: 13 });
  [[276, 328, b], [531, 588, a]].forEach(([x1, x2, c], i) => {
    arrow(ctx, x1, 290, x2, 290, { color: 'rgba(210,226,248,0.5)', lw: 2.2, head: 8 });
    flowDots(ctx, (s) => [lerp(x1, x2, s), 290], t, { count: 3, speed: 0.6, color: c, size: 3.4, offset: i * 0.18 });
  });
  // Tampon hücreleri
  for (let i = 0; i < 20; i++) {
    const xx = 100 + i * 34;
    const on = mod(t * 4 - i * 0.35, 20) < 3.4;
    rr(ctx, xx, 404, 28, 34, 6, on ? withAlpha(C.green, 0.8) : 'rgba(255,255,255,0.05)', withAlpha(C.green, on ? 0.9 : 0.2), 1.1);
    if (on) text(ctx, Math.floor(mod(t * 37 + i * 13, 256)).toString(16).toUpperCase().padStart(2, '0'), xx + 14, 425, { size: 9, family: 'mono', weight: 700, color: C.ink, align: 'center' });
  }
  text(ctx, 'dairesel tampon (CIRC = 1) · NDTR her aktarımda −1', 100, 472, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(C.green, 0.86) });
  // CPU'ya kesme oku
  flowLine(ctx, 680, 356, 680, 384, C.violet, t, { alpha: 0.5, lw: 1.6, dash: [4, 6] });
  text(ctx, 'HT / TC kesmesi (seyrek)', 600, 398, { size: 10, family: 'mono', color: withAlpha(C.violet, 0.85), align: 'right' });

  // Sağ üst: CPU özgür
  panelCard(ctx, 850, 165, 690, 350, { accent: b });
  pTitle(ctx, 874, 197, 'CPU NE YAPIYOR?', b);
  text(ctx, 'DMA çalışırken çekirdek filtre ve PID hesaplıyor:', 874, 228, { size: 11.8, family: 'mono', color: 'rgba(214,228,248,0.72)' });
  scope(ctx, 874, 242, 642, 128, [
    { fn: (s, tt) => 0.55 * Math.sin(TAU * (s * 2.5 - tt * 0.4)) + 0.16 * Math.sin(TAU * (s * 9 + tt * 1.2)), color: b, lw: 2.2, glow: 8 },
    { fn: (s, tt) => 0.55 * Math.sin(TAU * (s * 2.5 - tt * 0.4 - 0.03)), color: C.green, lw: 2.2, alpha: 0.8 },
  ], { accent: b, label: null, gridX: 8, gridY: 4, t });
  // CPU yük karşılaştırma
  const comp = [
    ['Bayt başına kesme', 0.9, C.red, '90%+ yük'],
    ['DMA + tampon kesmesi', 0.047, C.green, '%4,7 yük'],
  ];
  comp.forEach((r, i) => {
    const yy = 400 + i * 44;
    text(ctx, r[0], 874, yy + 5, { size: 11.2, family: 'mono', weight: 600, color: 'rgba(220,234,250,0.82)' });
    rr(ctx, 1100, yy - 7, 280, 14, 7, 'rgba(255,255,255,0.07)');
    rr(ctx, 1100, yy - 7, Math.max(6, 280 * r[1]), 14, 7, withAlpha(r[2], 0.85));
    text(ctx, r[3], 1516, yy + 5, { size: 11.5, family: 'mono', weight: 700, color: r[2], align: 'right' });
  });
  text(ctx, 'bayt başına kesme: 30 000 kesme/s · DMA: 4,3 ms’de bir yarım tampon', 874, 494, { size: 10.8, family: 'mono', color: 'rgba(206,222,246,0.58)' });

  // Alt sol: DMA kaydı
  registerBox(ctx, 60, 535, 770, {
    name: 'DMA2_S0CR', addr: '0x4002 6410', accent: a, highlight: 'CIRC', t, fieldH: 42, titleH: 30,
    fields: [
      { name: 'EN', bits: 1, color: C.green, bitsText: '1' },
      { name: 'res', bits: 7, color: 'rgba(150,170,198,0.5)' },
      { name: 'CIRC', bits: 1, color: a, bitsText: '1' },
      { name: 'PINC', bits: 1, color: C.pink, bitsText: '0' },
      { name: 'MINC', bits: 1, color: C.sky, bitsText: '1' },
      { name: 'PSIZE', bits: 2, color: C.violet, bitsText: '01' },
      { name: 'MSIZE', bits: 2, color: C.violet, bitsText: '01' },
      { name: 'reserved', bits: 17, color: 'rgba(150,170,198,0.5)' },
    ],
    note: 'EN(0) · CIRC(8) · DIR[7:6] · PINC(9) · MINC(10) · PSIZE[14:13] · MSIZE[12:11]',
  });

  // Alt sağ: NDTR & stats
  panelCard(ctx, 850, 535, 690, 212, { accent: C.green });
  pTitle(ctx, 874, 565, 'AKIŞ DURUMU', C.green);
  const ndtr = Math.floor(mod(t * 60, 256));
  const cards = [
    ['NDTR', `${256 - ndtr} / 256`, 'kalan aktarım', a],
    ['Tampon', '25,6 ms', '256 örnek @ 10 kHz', C.green],
    ['CPU yükü', '%4,7', '128 örnek işleme', b],
    ['Kesme', '2 / tampon', 'HT + TC', C.violet],
  ];
  cards.forEach((c, i) => {
    const xx = 874 + (i % 2) * 326, yy = 584 + Math.floor(i / 2) * 74;
    rr(ctx, xx, yy, 312, 62, 11, 'rgba(255,255,255,0.032)', withAlpha(c[3], 0.26), 1.1);
    text(ctx, c[0], xx + 12, yy + 20, { size: 9.8, family: 'mono', weight: 600, color: withAlpha(c[3], 0.86) });
    text(ctx, c[1], xx + 12, yy + 43, { size: 16, family: 'mono', weight: 700, color: '#f5f8fd' });
    text(ctx, c[2], xx + 300, yy + 42, { size: 9.8, family: 'mono', color: 'rgba(206,222,246,0.56)', align: 'right' });
  });
}

// ===========================================================================
// SAHNE 2 — Ring Buffer: Kesme ile Ana Döngü Arasında
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Ring Buffer: Kesme ile Ana Döngü Arasında', 'Tek üretici (ISR) + tek tüketici (ana döngü): head/tail modülo N; taşma en eski veriyi ezer.', { leadWidth: 540 });

  // Sol: halka tampon
  panelCard(ctx, 60, 165, 850, 410, { accent: a });
  pTitle(ctx, 84, 197, 'DAİRESEL TAMPON · 16 YUVA (ÖRNEK)', a);
  const cx = 420, cy = 382, R = 132, N = 16;
  // Üretici / tüketici konumları (döngüsel senaryo: 0..9 sn)
  const cyc = mod(t, 10);
  const capacity = 12; // 16 yuvadan 12 kullanılabilir (boş yuva kuralı basitleştirilmiş görsel)
  let head = Math.floor(cyc * 2.4) % N;
  let tail = Math.floor(Math.max(0, cyc - 1.2) * 2.0) % N;
  const overrun = cyc > 7.4 && cyc < 9.2;
  if (cyc > 8.9) tail = Math.floor((cyc - 8.9) * 5) % N;
  const occupied = (head - tail + N) % N;
  // halka
  circle(ctx, cx, cy, R + 28, { stroke: withAlpha(a, 0.18), lw: 1.4 });
  circle(ctx, cx, cy, R - 26, { stroke: withAlpha(a, 0.12), lw: 1.2 });
  for (let i = 0; i < N; i++) {
    const ang = -Math.PI / 2 + (i / N) * TAU;
    const x = cx + Math.cos(ang) * R, y = cy + Math.sin(ang) * R;
    const isHead = i === head, isTail = i === tail;
    const inUse = (i - tail + N) % N < occupied;
    const bad = overrun && inUse && ((i - tail + N) % N) < 2;
    rr(ctx, x - 26, y - 18, 52, 36, 9, isHead ? withAlpha(a, 0.85) : isTail ? withAlpha(C.green, 0.8) : inUse ? (bad ? withAlpha(C.red, 0.55) : withAlpha(b, 0.28)) : 'rgba(255,255,255,0.045)', withAlpha(bad ? C.red : isHead ? a : isTail ? C.green : b, 0.5), 1.2);
    text(ctx, String(i).padStart(2, '0'), x, y + 4, { size: 11.5, family: 'mono', weight: 700, color: isHead || isTail ? C.ink : inUse ? '#f5f8fd' : 'rgba(206,222,246,0.45)', align: 'center' });
    if (isHead) text(ctx, 'head', x, y - 28, { size: 10, family: 'mono', weight: 700, color: a, align: 'center' });
    if (isTail) text(ctx, 'tail', x, y + 38, { size: 10, family: 'mono', weight: 700, color: C.green, align: 'center' });
  }
  // Merkez bilgi
  text(ctx, `${occupied}`, cx, cy - 4, { size: 40, family: 'display', weight: 600, color: '#f8faff', align: 'center' });
  text(ctx, 'dolu yuva', cx, cy + 20, { size: 10.5, family: 'mono', color: 'rgba(206,222,246,0.6)', align: 'center' });
  // Üretici / tüketici etiketleri
  flowNode(ctx, 160, 250, 150, 48, 'ISR · yaz', 'head++', { color: a, active: !overrun, t, size: 11.5 });
  flowNode(ctx, 160, 520, 150, 48, 'Ana döngü', 'tail++', { color: C.green, active: true, t, size: 11.5 });
  flowLine(ctx, 236, 266, cx - 70, cy - 108, a, t, { alpha: 0.4, lw: 1.6, dash: [4, 6] });
  flowLine(ctx, 236, 504, cx - 70, cy + 108, C.green, t, { alpha: 0.4, lw: 1.6, dash: [4, 6] });
  text(ctx, 'üretici yalnızca head’i, tüketici yalnızca tail’i değiştirir → kilit gerekmez', 84, 556, { size: 11.2, family: 'mono', color: 'rgba(206,222,246,0.62)' });

  // Sağ: doluluk & hesap
  panelCard(ctx, 940, 165, 600, 410, { accent: b });
  pTitle(ctx, 964, 197, 'DOLULUK & TAMPON PAYI', b);
  progressBar(ctx, 964, 240, 550, 14, occupied / N, { color: overrun ? C.red : a, label: 'doluluk', right: `${Math.round(occupied / N * 100)}%` });
  const stat = [
    ['Bayt süresi', '86,81 µs', '115200 baud · 8N1', a],
    ['64 bayt tampon', '5,56 ms', 'tam yükte pay', C.green],
    ['Tüketim > 5,56 ms', 'TAŞMA', 'eski veri ezilir', C.red],
    ['64 baytta kesme', '1 / 64 bayt', 'ISR yükü düşer', b],
  ];
  stat.forEach((r, i) => {
    const yy = 288 + i * 60;
    const alert = i === 2 && overrun;
    rr(ctx, 964, yy, 550, 48, 10, alert ? withAlpha(C.red, 0.16) : 'rgba(255,255,255,0.032)', withAlpha(alert ? C.red : r[3], alert ? 0.7 : 0.24), alert ? 1.5 : 1.1);
    text(ctx, r[0], 978, yy + 20, { size: 10.6, family: 'mono', weight: 600, color: 'rgba(206,222,246,0.62)' });
    text(ctx, r[1], 1500, yy + 21, { size: 13, family: 'mono', weight: 700, color: alert ? C.red : r[3], align: 'right' });
    text(ctx, r[2], 978, yy + 38, { size: 9.8, family: 'mono', color: 'rgba(206,222,246,0.52)' });
  });
  // durum
  rr(ctx, 964, 534, 550, 32, 9, overrun ? withAlpha(C.red, 0.16) : withAlpha(C.green, 0.1), withAlpha(overrun ? C.red : C.green, 0.45), 1.1);
  text(ctx, overrun ? '⚠ TAŞMA: tüketici geride kaldı — overrun sayacı artıyor' : '✓ akış dengede: üretici ve tüketici birlikte ilerliyor', 1239, 555, { size: 11.5, family: 'mono', weight: 700, color: overrun ? C.red : C.green, align: 'center' });

  // Alt: kod & kurallar
  panelCard(ctx, 60, 592, 760, 158, { accent: C.violet });
  pTitle(ctx, 84, 620, 'KİLİTSİZ SPSC DESENİ', C.violet);
  const code = [
    '// ISR (üretici)',
    'if (count < N) { buf[head] = RX; head = (head + 1) % N; count++; }',
    '// ana döngü (tüketici)',
    'while (count > 0) { uint8_t b = buf[tail]; tail = (tail + 1) % N; count--; }',
  ];
  code.forEach((c, i) => text(ctx, c, 84, 652 + i * 25, { size: 11.5, family: 'mono', weight: i === 1 || i === 3 ? 600 : 500, color: i === 1 ? a : i === 3 ? C.green : 'rgba(206,222,246,0.6)' }));
  panelCard(ctx, 850, 592, 690, 158, { accent: C.green });
  pTitle(ctx, 874, 620, 'KURALLAR', C.green);
  const rules = ['volatile head / tail / count', 'tek üretici + tek tüketici', '64 bit veride atomik kopya', 'DMB / DSB bellek bariyeri', 'taşma sayacını izle'];
  rules.forEach((r, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const xx = 874 + col * 330, yy = 646 + row * 30;
    circle(ctx, xx + 5, yy - 3, 3.2, { fill: withAlpha(C.green, 0.85) });
    text(ctx, r, xx + 16, yy, { size: 11.2, family: 'mono', weight: 600, color: 'rgba(220,234,250,0.82)' });
  });
}

// ===========================================================================
// SAHNE 3 — CRC ve Bütünlük: Hataları Yakalamak
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('CRC ve Bütünlük: Hataları Yakalamak', 'GF(2)’de polinom bölmesi: “123456789” için CRC-8 0xF4, CRC-16 0x29B1, CRC-32 0xCBF43926.', { leadWidth: 540 });

  // Üst: LFSR animasyonu
  panelCard(ctx, 60, 165, 1480, 300, { accent: a });
  pTitle(ctx, 84, 197, 'LFSR · CRC-16/CCITT-FALSE · POLİNOM 0x1021 · BAŞLANGIÇ 0xFFFF', a);
  const shift = Math.floor(mod(t * 3, 16));
  const reg = [];
  for (let i = 0; i < 16; i++) reg.push(((shift * 7 + i * 5) ^ (i > 9 ? 1 : 0)) % 3 === 0 ? 1 : 0);
  bitsRow(ctx, 96, 236, 1408, 44, { bits: reg.map(String), labels: reg.map((_, i) => (i === 0 || i === 15 ? (i === 0 ? 'bit15' : 'bit0') : '')), highlight: [shift % 16], t, size: 13, activeColor: b });
  // XOR kapıları
  [4, 12, 13].forEach((bit, k) => {
    const xx = 96 + ((1408 + 2) / 16) * (15 - bit) + 40;
    line(ctx, xx, 286, xx, 316, { color: withAlpha(b, 0.6), lw: 1.6 });
    circle(ctx, xx, 324, 9, { fill: 'rgba(8,14,26,0.9)', stroke: withAlpha(b, 0.8), lw: 1.6 });
    text(ctx, '+', xx, 329, { size: 12, family: 'mono', weight: 700, color: b, align: 'center' });
    text(ctx, `x^${bit}`, xx, 352, { size: 9.5, family: 'mono', color: 'rgba(206,222,246,0.55)', align: 'center' });
  });
  // Veri akışı
  const dataBits = '00110001001100100011001100110100'; // '1234'
  bitStream(ctx, 96, 392, dataBits, { cellW: 28, cellH: 26, color: a, t, speed: 5, window: 16 });
  text(ctx, 'veri bitleri', 100, 440, { size: 10.5, family: 'mono', weight: 600, color: a });
  text(ctx, 'her bit: crc ← (crc << 1) ⊕ 0x1021 (MSB = 1 ise)', 760, 440, { size: 12, family: 'mono', weight: 600, color: withAlpha(b, 0.86), align: 'center' });
  text(ctx, 'CRC = kalan (remainder)', 1500, 440, { size: 11.5, family: 'mono', weight: 700, color: C.green, align: 'right' });

  // Alt sol: sonuç kartları
  panelCard(ctx, 60, 485, 760, 265, { accent: C.green });
  pTitle(ctx, 84, 517, '“123456789” TEST DİZGİSİ · DOĞRULANMIŞ KONTROL DEĞERLERİ', C.green);
  const crcs = [
    ['CRC-8 · poly 0x07 · init 0x00', '0xF4', a],
    ['CRC-16/CCITT-FALSE · 0x1021 · init 0xFFFF', '0x29B1', b],
    ['CRC-32/ISO-HDLC · 0x04C11DB7 · refl. · xorout', '0xCBF43926', C.violet],
  ];
  const activeCrc = Math.floor(mod(t * 0.7, 3));
  crcs.forEach((c, i) => {
    const yy = 544 + i * 60;
    const on = i === activeCrc;
    rr(ctx, 84, yy, 712, 48, 11, on ? withAlpha(c[2], 0.2) : 'rgba(255,255,255,0.03)', withAlpha(c[2], on ? 0.7 : 0.24), on ? 1.6 : 1.1);
    text(ctx, c[0], 100, yy + 29, { size: 11.5, family: 'mono', weight: 600, color: on ? '#fff' : 'rgba(214,228,248,0.78)' });
    text(ctx, c[1], 778, yy + 30, { size: 17, family: 'mono', weight: 700, color: c[2], align: 'right' });
    if (on) text(ctx, '✓', 94, yy + 29, { size: 12, fontFamily: 'mono', family: 'mono', weight: 700, color: C.green });
  });
  text(ctx, 'Aynı sonuç donanım CRC birimi veya tablo tabanlı yazılımla üretilmelidir.', 84, 738, { size: 11, family: 'mono', color: 'rgba(206,222,246,0.58)' });

  // Alt sağ: bozulmuş paket
  panelCard(ctx, 850, 485, 690, 265, { accent: C.red });
  pTitle(ctx, 874, 517, 'BOZULMUŞ PAKETİ YAKALAMAK', C.red);
  const corrupt = mod(t / 4, 1) > 0.55;
  const bytes = [0x01, 0x03, 0x00, 0x00, corrupt ? 0x0B : 0x0A, 0xC5, 0xCD];
  hexDump(ctx, 886, 542, 620, bytes, { cellW: 44, cellH: 36, gap: 6, colors: a, t, highlight: corrupt ? [4] : [], fontSize: 13.5 });
  text(ctx, 'veri + CRC-16 (küçük sonlu) · bayt 4 bozulursa', 886, 602, { size: 10.5, family: 'mono', color: 'rgba(206,222,246,0.6)' });
  text(ctx, corrupt ? 'CRC uyuşmazlığı → paket RED' : 'CRC uyuşuyor → paket kabul', 886, 650, { size: 17, family: 'mono', weight: 700, color: corrupt ? C.red : C.green });
  text(ctx, corrupt ? 'tek bit hatası CRC-16 tarafından kesin yakalanır' : 'alıcı kendi CRC’sini hesaplayıp çerçevedekiyle karşılaştırır', 886, 684, { size: 11, family: 'mono', color: 'rgba(214,228,248,0.72)' });
  text(ctx, 'CRC hata sezgisidir, düzeltmez; hatalı paket yeniden istenir.', 886, 716, { size: 10.5, family: 'mono', color: 'rgba(206,222,246,0.55)' });
}

// ===========================================================================
// SAHNE 4 — Hata Ayıklama: SWD, RTT ve İzleyici
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Hata Ayıklama: SWD, RTT ve İzleyici', 'printf yerine SWD: 2 pin ile durdurma, kırılma noktası, DWT sayacı, RTT günlük akışı ve HardFault analizi.', { leadWidth: 560 });

  // Sol üst: SWD bağlantısı
  panelCard(ctx, 60, 165, 640, 350, { accent: b });
  pTitle(ctx, 84, 197, 'SWD · 2 PİN · ST-LINK ↔ HEDEF', b);
  chip(ctx, 500, 342, 150, 150, 'HEDEF', { color: a, sub: 'STM32F446', pins: 7, t, labelSize: 18 });
  rr(ctx, 100, 282, 180, 120, 14, 'rgba(9,15,28,0.9)', withAlpha(b, 0.5), 1.5);
  text(ctx, 'ST-LINK', 190, 326, { size: 14, family: 'mono', weight: 700, color: b, align: 'center' });
  text(ctx, 'SWD probe', 190, 348, { size: 10.5, family: 'mono', color: 'rgba(206,222,246,0.62)', align: 'center' });
  circle(ctx, 190, 374, 5 + Math.sin(t * 4) * 1.4, { fill: C.green });
  // SWDIO & SWCLK
  flowLine(ctx, 280, 320, 400, 320, b, t, { alpha: 0.7, lw: 2.2 });
  flowLine(ctx, 280, 368, 400, 368, a, t, { alpha: 0.7, lw: 2.2 });
  text(ctx, 'SWDIO', 340, 310, { size: 10.5, family: 'mono', weight: 700, color: b, align: 'center' });
  text(ctx, 'SWCLK', 340, 390, { size: 10.5, family: 'mono', weight: 700, color: a, align: 'center' });
  flowDots(ctx, (s) => [lerp(280, 420, s), 320], t, { count: 3, speed: 0.55, color: b, size: 3.4 });
  flowDots(ctx, (s) => [lerp(280, 420, s), 368], t, { count: 3, speed: 0.55, color: a, size: 3.4, offset: 0.3 });
  // SWD paket bitleri
  text(ctx, 'SWD isteği: start · APnDP · RnW · A[2:3] · parity · stop · park', 84, 446, { size: 10.8, family: 'mono', color: 'rgba(206,222,246,0.62)' });
  bitStream(ctx, 84, 456, '10011101001011010010110100101101', { cellW: 24, cellH: 26, color: b, t, speed: 5, window: 20 });
  text(ctx, '✓ bellek oku/yaz · durdur · tek adım · kırılma noktası', 84, 502, { size: 10.8, family: 'mono', weight: 600, color: withAlpha(C.green, 0.86) });

  // Sağ üst: RTT terminal
  panelCard(ctx, 720, 165, 820, 350, { accent: C.green });
  pTitle(ctx, 744, 197, 'RTT · GERÇEK ZAMANLI GÜNLÜK (UART GEREKMEZ)', C.green);
  const tick = Math.floor(t * 4);
  const rttLines = [
    { prefix: '0.482s', text: 'IMU okundu: acc=(0.02, -0.01, 0.99) gyro=(0.4, -0.2, 0.1)', color: '#e6f0fb' },
    { prefix: '0.483s', text: 'PID çıkışı: M1=42% M2=44% M3=41% M4=43%', color: C.green },
    { prefix: '0.484s', text: `loop jitter: ${(12 + 4 * Math.sin(t * 2.1)).toFixed(1)} µs · stack HW: 318 B`, color: withAlpha(b, 0.9) },
    { prefix: '0.485s', text: `RX ring: count=${12 + (tick % 9)} head=${(tick * 3) % 64} tail=${(tick * 3) % 58}`, color: '#e6f0fb' },
    { prefix: '0.486s', text: `ticks=${1000 + tick * 4} · mode=ARMED · bat=12.4V`, color: withAlpha(a, 0.9) },
    { prefix: '0.487s', text: 'ekran güncellendi (10 Hz task) · queue boş', color: 'rgba(214,228,248,0.7)' },
  ];
  terminal(ctx, 744, 212, 772, 282, rttLines, { title: 'J-Link RTT Viewer · ch0', accent: C.green, reveal: 1, t, lineH: 39, fontSize: 12.2 });

  // Alt sol: HardFault çözümleme
  panelCard(ctx, 60, 535, 760, 212, { accent: C.red });
  pTitle(ctx, 84, 565, 'HARDFAULT ÇÖZÜMLEME · YIĞIN ÇERÇEVESİ', C.red);
  const frame = [['R0', '0x20000004'], ['R1', '0x00000000'], ['R2', '0x40020018'], ['R3', '0x00000000'], ['R12', '0x00000000'], ['LR', '0x08000F21'], ['PC', '0x08001A2E'], ['xPSR', '0x61000000']];
  frame.forEach((f, i) => {
    const xx = 84 + (i % 4) * 182, yy = 584 + Math.floor(i / 4) * 50;
    const hot = f[0] === 'PC' || f[0] === 'LR';
    rr(ctx, xx, yy, 170, 40, 8, hot ? withAlpha(C.red, 0.22) : 'rgba(255,255,255,0.032)', withAlpha(hot ? C.red : C.soft, hot ? 0.7 : 0.18), hot ? 1.5 : 1);
    text(ctx, f[0], xx + 10, yy + 16, { size: 9.8, family: 'mono', weight: 700, color: hot ? C.red : 'rgba(206,222,246,0.62)' });
    text(ctx, f[1], xx + 10, yy + 33, { size: 11.5, family: 'mono', weight: 600, color: '#f5f8fd' });
  });
  text(ctx, 'SCB->CFSR: IMPRECISERR · PC = 0x08001A2E → addr2line: main.c:142 (hizalı olmayan erişim)', 84, 700, { size: 11.2, family: 'mono', weight: 600, color: withAlpha(C.green, 0.88) });
  text(ctx, 'DWT_CYCCNT döngü sayar · FPB donanım kırılma noktası · DWT izleme noktası', 84, 728, { size: 10.8, family: 'mono', color: 'rgba(206,222,246,0.6)' });

  // Alt sağ: foto + araçlar
  photoCard(ctx, 'img/history/jtag.webp', 850, 535, 280, 212, {
    accent: b, t, badge: 'JTAG / İZLEME', caption: 'JTAG logic analyzer — Mhinner, Public domain', alignY: 0.45, tint: 0.14,
  });
  panelCard(ctx, 1150, 535, 390, 212, { accent: C.violet });
  pTitle(ctx, 1170, 565, 'NEDEN printf DEĞİL?', C.violet);
  const why = [
    ['Zamanlamayı bozar', 'seri çıktı µs ekler'],
    ['Hata anında çalışmaz', 'kilitte port da kilitlenir'],
    ['Pin ve UART harcar', 'RTT yalnızca debug hattı'],
    ['Kayıt tutmaz', 'RTT tamponla geçmiş saklar'],
  ];
  why.forEach((w, i) => {
    const yy = 590 + i * 36;
    circle(ctx, 1176, yy - 4, 3, { fill: withAlpha(C.violet, 0.85) });
    text(ctx, w[0], 1188, yy, { size: 11.2, family: 'mono', weight: 700, color: 'rgba(232,241,252,0.88)' });
    text(ctx, w[1], 1528, yy, { size: 9.8, family: 'mono', color: 'rgba(206,222,246,0.56)', align: 'right' });
  });
}

export function renderCh08(E) {
  E.backdrop();
  const fns = [scene1, scene2, scene3, scene4];
  (fns[E.sceneIndex] || fns[0])(E);
}
