// Bölüm 06 — ADC/DAC ve Analog Arayüz (4 sahne)
import * as D from '../engine/draw.js';
import * as X from '../engine/embed.js';

const { TAU, clamp, lerp, prog, appear, withAlpha, mod, text, tag, panel, line, circle, arrow, roundRect, paragraph } = D;
const ease = D.ease;
const { C, ep, pTitle, panelCard, rr, flowLine, flowDots, pulseRings, bitsRow, registerBox, chip, scope, digitalLane, stackWords, flowNode, statCard, progressBar, miniPlot } = X;

// ===========================================================================
// SAHNE 1 — ADC: Analogu Sayıya Çevirmek
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('ADC: Analogu Sayıya Çevirmek', '12 bit SAR ADC: 3,3 V referansta 4096 basamak, LSB = 805,7 µV; 1,65 V → kod 2048.', { leadWidth: 520 });

  // Sol: analog → dijital basamaklar
  panelCard(ctx, 60, 165, 700, 352, { accent: a });
  pTitle(ctx, 84, 197, 'ÖRNEKLEME & KUANTİZASYON · 12 BİT', a);
  scope(ctx, 84, 212, 652, 208, [
    { fn: (s, tt) => 0.62 * Math.sin(TAU * (s * 1.5 - tt * 0.1)), color: a, lw: 2.4, alpha: 0.8, glow: 8 },
    { fn: (s, tt) => Math.round(0.62 * Math.sin(TAU * (s * 1.5 - tt * 0.1)) * 7) / 7, color: b, lw: 2.2 },
  ], { accent: a, label: null, gridX: 12, gridY: 5, t });
  text(ctx, 'analog giriş', 100, 444, { size: 10.5, family: 'mono', color: withAlpha(a, 0.85) });
  text(ctx, 'sayısal basamaklar (8 seviye gösterim)', 240, 444, { size: 10.5, family: 'mono', color: withAlpha(b, 0.9) });
  text(ctx, 'LSB = 3,3 V / 4096 = 805,7 µV', 84, 484, { size: 14, family: 'mono', weight: 700, color: '#f5f8fd' });
  text(ctx, '0–4095 kodu · giriş 0…V_REF+', 712, 484, { size: 11.5, family: 'mono', color: 'rgba(206,222,246,0.62)', align: 'right' });

  // Sağ: SAR ikili arama
  panelCard(ctx, 790, 165, 750, 352, { accent: b });
  pTitle(ctx, 814, 197, 'SAR DÖNÜŞÜMÜ · 12 BİT İKİLİ ARAMA', b);
  const bitPhase = mod(t * 0.55, 12); // 12 adım döngüsü
  const decided = Math.floor(bitPhase);
  const bits = new Array(12).fill(0);
  bits[0] = 1; // 2048 = 1000 0000 0000
  const display = bits.map((v, i) => (i <= decided ? String(v) : '?'));
  bitsRow(ctx, 824, 230, 682, 46, {
    bits: display, labels: bits.map((_, i) => `b${11 - i}`), highlight: [decided], t, size: 16, activeColor: b,
    colors: display.map((v, i) => (i === 0 ? a : b)),
  });
  text(ctx, `deneme: bit ${11 - decided} → DAC çıkışı ile Vin karşılaştırılıyor`, 824, 314, { size: 12, family: 'mono', weight: 600, color: withAlpha(b, 0.88) });
  // karşılaştırma çubukları
  const trialCode = 2048; // 1.65V yarım ölçek
  const rows = [
    ['Vin', '1,650 V', 0.5, a],
    ['V_DAC (deneme)', '1,650 V', 0.5 + 0.02 * Math.sin(t * 3), b],
    ['sonuç DR', '0x0800 = 2048', 0.5, C.green],
  ];
  rows.forEach((r, i) => {
    const yy = 344 + i * 46;
    text(ctx, r[0], 824, yy + 10, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(220,234,250,0.8)' });
    rr(ctx, 1010, yy - 4, 320, 14, 7, 'rgba(255,255,255,0.07)');
    rr(ctx, 1010, yy - 4, 320 * r[2], 14, 7, withAlpha(r[3], 0.86));
    text(ctx, r[1], 1504, yy + 8, { size: 13, family: 'mono', weight: 700, color: r[3], align: 'right' });
  });
  text(ctx, 'Kod ≈ Vin / Vref × 4095 = 0,5 × 4095 ≈ 2048', 824, 496, { size: 12.5, family: 'mono', weight: 600, color: C.green });

  // Alt sol: ADC_CR2
  registerBox(ctx, 60, 532, 700, {
    name: 'ADC1_CR2', addr: '0x4001 2008', accent: C.violet, highlight: 'SWSTART', t, fieldH: 40, titleH: 30,
    fields: [
      { name: 'ADON', bits: 1, color: C.green, bitsText: '1' },
      { name: 'CONT', bits: 1, color: C.violet, bitsText: '0' },
      { name: 'DMA', bits: 1, color: C.sky, bitsText: '1' },
      { name: 'res', bits: 5, color: 'rgba(150,170,198,0.5)' },
      { name: 'EXTEN', bits: 2, color: C.amber, bitsText: '01' },
      { name: 'SWSTART', bits: 1, color: a, bitsText: '1' },
      { name: 'reserved', bits: 21, color: 'rgba(150,170,198,0.5)' },
    ],
    note: 'ADON açar · SWSTART yazılım tetiklemesi · EXTEN donanım tetiklemesi',
  });
  // Alt sağ: dönüşüm zamanı
  panelCard(ctx, 790, 532, 750, 214, { accent: C.green });
  pTitle(ctx, 814, 562, 'DÖNÜŞÜM SÜRESİ · 22,5 MHz ADC SAATİ', C.green);
  text(ctx, 't_conv = (15 + 12) / 22,5 MHz = 1,20 µs', 814, 606, { size: 22, family: 'display', weight: 600, color: '#f6f9fe' });
  text(ctx, '≈ 833 ksample/s (tek kanal)', 814, 640, { size: 13, family: 'mono', weight: 700, color: C.green });
  text(ctx, 'Örnekleme süresi SMPR1/2 ile kanal başına 3…480 çevrim seçilir.', 814, 672, { size: 11.5, family: 'mono', color: 'rgba(206,222,246,0.64)' });
  text(ctx, 'Yüksek kaynak empedansı → daha uzun örnekleme gerekir.', 814, 696, { size: 11.5, family: 'mono', color: 'rgba(206,222,246,0.64)' });
  text(ctx, 'SQR1.L = 3 kanal · SMPR1.SMP0 = 010 (15 çevrim)', 814, 722, { size: 11, family: 'mono', weight: 600, color: withAlpha(C.violet, 0.86) });
}

// ===========================================================================
// SAHNE 2 — Örnekleme, Tarama ve DMA ile ADC
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Örnekleme, Tarama ve DMA ile ADC', 'Timer TRGO → 3 kanal tarama → DMA dairesel tampon; CPU bayt başına kesme almaz.', { leadWidth: 520 });

  // Sol: zincir
  panelCard(ctx, 60, 165, 760, 356, { accent: a });
  pTitle(ctx, 84, 197, 'DONANIM ZİNCİRİ · TRGO İLE SENKRON ÖRNEKLEME', a);
  flowNode(ctx, 160, 268, 152, 58, 'TIM2 TRGO', '10 kHz', { color: b, active: true, t, size: 12 });
  flowNode(ctx, 370, 268, 168, 58, 'ADC1 TARAMA', 'IN0 · IN1 · IN2', { color: C.sky, active: Math.sin(t * 4) > 0, t, size: 11.5 });
  flowNode(ctx, 580, 268, 120, 58, 'DR', '0x4001 204C', { color: C.violet, active: Math.sin(t * 4 + 1) > 0.3, t, size: 12 });
  flowNode(ctx, 752, 268, 112, 58, 'DMA2', 'Sx', { color: C.green, active: true, t, size: 12 });
  [[236, 286, b], [454, 520, C.sky], [640, 696, C.violet]].forEach(([x1, x2, c], i) => {
    arrow(ctx, x1, 268, x2, 268, { color: 'rgba(210,226,248,0.5)', lw: 2, head: 7 });
    flowDots(ctx, (s) => [lerp(x1, x2, s), 268], t, { count: 1, speed: 0.7, color: c, size: 3, offset: i * 0.2 });
  });
  // DMA'dan SRAM ring'e
  flowLine(ctx, 752, 298, 752, 380, C.green, t, { alpha: 0.6, lw: 2 });
  flowLine(ctx, 752, 380, 360, 380, C.green, t, { alpha: 0.6, lw: 2 });
  flowLine(ctx, 360, 380, 360, 404, C.green, t, { alpha: 0.6, lw: 2 });
  flowDots(ctx, (s) => { if (s < 0.33) return [752, lerp(298, 380, s / 0.33)]; if (s < 0.66) return [lerp(752, 360, (s - 0.33) / 0.33), 380]; return [360, lerp(380, 404, (s - 0.66) / 0.34)]; }, t, { count: 3, speed: 0.45, color: C.green, size: 3.4 });
  // SRAM hücreleri akan
  text(ctx, 'SRAM · dairesel tampon (uint16_t buf[256])', 360, 404, { size: 10.8, family: 'mono', weight: 600, color: C.green });
  for (let i = 0; i < 24; i++) {
    const xx = 110 + i * 26;
    const on = mod(t * 3.2 - i * 0.22, 24) < 4;
    rr(ctx, xx, 418, 22, 26, 5, on ? withAlpha(C.green, 0.8) : 'rgba(255,255,255,0.05)', withAlpha(C.green, on ? 0.9 : 0.22), 1);
  }
  text(ctx, 'yarım tampon (HT) ve tam tampon (TC) kesmeleri → CPU 128 örnek işler', 110, 476, { size: 11.2, family: 'mono', color: 'rgba(206,222,246,0.64)' });

  // Sağ: örnekleme süresi & hız
  panelCard(ctx, 840, 165, 700, 356, { accent: b });
  pTitle(ctx, 864, 197, 'ÖRNEKLEME SÜRESİ vs KAYNAK EMPEDANSI', b);
  // grafik: R kΩ → gerekli çevrim
  const chart = { x: 884, y: 236, w: 420, h: 170 };
  rr(ctx, chart.x, chart.y, chart.w, chart.h, 10, 'rgba(255,255,255,0.028)', 'rgba(255,255,255,0.08)', 1);
  miniPlot(ctx, chart.x, chart.y, chart.w, chart.h, (s) => clamp(1 - Math.pow(s, 0.45) * 0.86, -0.72, 0.72), { color: b, lw: 2.6, glow: 8, grid: 5 });
  const mk = mod(t * 0.12, 1);
  circle(ctx, chart.x + chart.w * mk, chart.y + chart.h * (0.5 + 0.43 * clamp(1 - Math.pow(mk, 0.45) * 0.86, -0.72, 0.72) * 0.5), 6, { fill: '#fff', stroke: b, lw: 2 });
  text(ctx, 'kaynak direnci R_src →', chart.x + chart.w, chart.y + chart.h + 20, { size: 10.2, family: 'mono', color: 'rgba(198,216,240,0.52)', align: 'right' });
  text(ctx, 'örnekleme süresi', chart.x, chart.y - 8, { size: 10.2, family: 'mono', color: 'rgba(198,216,240,0.52)' });
  const info = [
    ['f_s', '10 kHz', 'örnekler arası 100 µs', a],
    ['3 kanal', '3 × 1,2 µs', 'dönüşüm bütçesi %3,6', C.sky],
    ['480 çevrim', '21,9 µs', 'yüksek empedans: bütçe %66', C.amber],
    ['DMA', '256 örnek', '25,6 ms’de bir tampon', C.green],
  ];
  info.forEach((r, i) => {
    const xx = 1320, yy = 240 + i * 62;
    rr(ctx, xx, yy, 196, 52, 10, 'rgba(255,255,255,0.032)', withAlpha(r[3], 0.26), 1.1);
    text(ctx, r[0], xx + 12, yy + 19, { size: 10, family: 'mono', weight: 700, color: r[3] });
    text(ctx, r[1], xx + 184, yy + 20, { size: 13, family: 'mono', weight: 700, color: '#f5f8fd', align: 'right' });
    text(ctx, r[2], xx + 12, yy + 39, { size: 9.6, family: 'mono', color: 'rgba(206,222,246,0.58)' });
  });
  text(ctx, 'Anti-alias RC süzgeci ADC öncesinde zorunludur.', 864, 498, { size: 11.5, family: 'mono', color: 'rgba(206,222,246,0.62)' });

  // Alt: DMA ayarı
  registerBox(ctx, 60, 540, 760, {
    name: 'DMA2_S0CR', addr: '0x4002 6410', accent: C.green, highlight: 'CIRC', t, fieldH: 42, titleH: 30,
    fields: [
      { name: 'EN', bits: 1, color: C.green, bitsText: '1' },
      { name: 'res', bits: 7, color: 'rgba(150,170,198,0.5)' },
      { name: 'CIRC', bits: 1, color: C.green, bitsText: '1' },
      { name: 'PINC', bits: 1, color: C.pink, bitsText: '0' },
      { name: 'MINC', bits: 1, color: C.blue || C.sky, bitsText: '1' },
      { name: 'PSIZE', bits: 2, color: C.violet, bitsText: '01' },
      { name: 'MSIZE', bits: 2, color: C.violet, bitsText: '01' },
      { name: 'reserved', bits: 17, color: 'rgba(150,170,198,0.5)' },
    ],
    note: 'CIRC = 1 dairesel tampon · PINC = 0 (DR sabit) · MINC = 1 (bellek artar) · PSIZE = MSIZE = 16 bit',
  });
  panelCard(ctx, 850, 540, 690, 206, { accent: C.violet });
  pTitle(ctx, 874, 572, 'DMA AKIŞ PARAMETRELERİ', C.violet);
  const dma = [
    ['PAR', '0x4001 204C', 'ADC1_DR adresi'],
    ['M0AR', '0x2000 1000', 'uint16_t buf[256]'],
    ['NDTR', '256 → 0', 'her aktarımda −1'],
    ['Kesme', 'HTIF / TCIF / TEIF', 'yarı · tam · hata'],
  ];
  dma.forEach((r, i) => {
    const yy = 592 + i * 36;
    const on = Math.floor(mod(t * 0.8, 4)) === i;
    rr(ctx, 874, yy, 642, 30, 8, on ? withAlpha(C.violet, 0.14) : 'rgba(255,255,255,0.028)', withAlpha(C.violet, on ? 0.5 : 0.14), 1);
    text(ctx, r[0], 888, yy + 20, { size: 11.5, family: 'mono', weight: 700, color: C.violet });
    text(ctx, r[1], 1030, yy + 20, { size: 11.5, family: 'mono', weight: 600, color: '#f3f7fd' });
    text(ctx, r[2], 1502, yy + 20, { size: 10.2, family: 'mono', color: 'rgba(206,222,246,0.6)', align: 'right' });
  });
  text(ctx, 'T_tampon = 256 / 30 000 örnek/s ≈ 8,5 ms (3 kanal) · yarım tampon 4,3 ms', 874, 734, { size: 10.8, family: 'mono', weight: 600, color: withAlpha(C.green, 0.86) });
}

// ===========================================================================
// SAHNE 3 — DAC ve Analog Çıkış
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('DAC ve Analog Çıkış', '12 bit DAC: Vout = D/4095 × Vref; zamanlayıcı + DMA sinüs tablosu akıtır, RC süzgeç yumuşatır.', { leadWidth: 540 });

  // Sol: tablo + dalga
  panelCard(ctx, 60, 165, 760, 356, { accent: a });
  pTitle(ctx, 84, 197, 'SİNÜS TABLOSU → BASAMAKLI ÇIKIŞ → SÜZÜLMÜŞ', a);
  // Tablo çubukları
  for (let i = 0; i < 32; i++) {
    const v = 0.5 + 0.5 * Math.sin((i / 32) * TAU + t * 1.4);
    const xx = 90 + i * 21.5;
    const hh = 12 + v * 78;
    rr(ctx, xx, 336 - hh, 15, hh, 4, withAlpha(i % 4 === 0 ? b : a, 0.4 + v * 0.45));
  }
  text(ctx, 'D[0..31] LUT', 90, 352, { size: 10, family: 'mono', weight: 600, color: 'rgba(206,222,246,0.58)' });
  // Osiloskop: merdiven + süzülmüş
  scope(ctx, 84, 368, 712, 132, [
    { fn: (s, tt) => Math.round(Math.sin(TAU * (s * 2 - tt * 0.35)) * 8) / 8 * 0.68, color: a, lw: 2.2, alpha: 0.95, glow: 8 },
    { fn: (s, tt) => Math.sin(TAU * (s * 2 - tt * 0.35)) * 0.68, color: C.green, lw: 2.4, alpha: 0.9 },
  ], { accent: a, label: null, gridX: 10, gridY: 4, t });
  text(ctx, 'basamaklı DAC çıkışı', 100, 486, { size: 10.2, family: 'mono', color: withAlpha(a, 0.86) });
  text(ctx, 'RC sonrası yumuşak sinüs', 260, 486, { size: 10.2, family: 'mono', color: withAlpha(C.green, 0.9) });

  // Sağ: DAC kaydı & hesap
  registerBox(ctx, 850, 165, 690, {
    name: 'DAC_DHR12R1', addr: '0x4000 7408', accent: b, highlight: 'DACC1DHR', t, fieldH: 46, titleH: 30,
    fields: [
      { name: 'DACC1DHR[11:0]', bits: 12, color: b, bitsText: '0x800 → 1,65 V' },
      { name: 'reserved', bits: 20, color: 'rgba(150,170,198,0.5)' },
    ],
    note: 'yazılan değer tampon üzerinden DAC_DOR1 çıkış kaydına aktarılır',
  });
  panelCard(ctx, 850, 318, 690, 203, { accent: C.green });
  pTitle(ctx, 874, 348, 'HESAP', C.green);
  text(ctx, 'V_out = D / 4095 × V_REF', 874, 388, { size: 20, family: 'mono', weight: 700, color: '#f6f9fe' });
  text(ctx, '2048 / 4095 × 3,3 V ≈ 1,650 V', 874, 422, { size: 14, family: 'mono', weight: 600, color: C.green });
  text(ctx, '1 LSB = 805,7 µV · 12 bit çözünürlük', 874, 454, { size: 11.8, family: 'mono', color: 'rgba(214,228,248,0.74)' });
  text(ctx, 'DAC_DHR12R1 → DOR1 → tampon → RC → V_out', 874, 486, { size: 11.2, family: 'mono', weight: 600, color: withAlpha(b, 0.86) });

  // Alt: DMA + TIM tetik & RC hesabı & foto yok
  panelCard(ctx, 60, 540, 720, 208, { accent: C.violet });
  pTitle(ctx, 84, 572, 'ZAMANLAYICI + DMA İLE TABLO AKITMA', C.violet);
  const steps = [
    ['TIM6 TRGO', '44,1 kHz'],
    ['DMA', 'LUT → DHR12R1'],
    ['DAC', 'basamaklı çıkış'],
    ['RC filtre', 'f_c = 1,59 kHz'],
  ];
  steps.forEach((s, i) => {
    const xx = 84 + i * 172;
    flowNode(ctx, xx + 74, 632, 144, 56, s[0], s[1], { color: [C.violet, a, b, C.green][i], active: Math.floor(mod(t * 1.1, 4)) === i, t, size: 11.5 });
  });
  text(ctx, 'f_c = 1 / (2π × 1 kΩ × 100 nF) = 1 591,5 Hz', 84, 700, { size: 13, family: 'mono', weight: 700, color: '#f5f8fd' });
  text(ctx, 'N_tablo = f_sample / f_çıkış = 44 100 / 440 ≈ 100 nokta', 84, 728, { size: 11.2, family: 'mono', color: 'rgba(206,222,246,0.62)' });

  panelCard(ctx, 800, 540, 740, 208, { accent: C.green });
  pTitle(ctx, 824, 572, 'ÇIKIŞ SİNYALİ ÖLÇÜMÜ', C.green);
  const read = [
    ['f_çıkış', '440,0 Hz', 'La notası'],
    ['f_sample', '44,1 kHz', 'TIM6 tetikleme'],
    ['V_tepe', '1,65 V', 'orta ölçek 0x800'],
    ['harmonik bastırma', '≈ −16 dB', '10 kHz girişim (f_c 1,59 kHz)'],
  ];
  read.forEach((r, i) => {
    const xx = 824 + (i % 2) * 360, yy = 592 + Math.floor(i / 2) * 68;
    rr(ctx, xx, yy, 344, 56, 10, 'rgba(255,255,255,0.032)', withAlpha(C.green, 0.24), 1.1);
    text(ctx, r[0], xx + 12, yy + 23, { size: 10.2, family: 'mono', weight: 600, color: 'rgba(204,222,246,0.62)' });
    text(ctx, r[1], xx + 332, yy + 24, { size: 14, family: 'mono', weight: 700, color: C.green, align: 'right' });
    text(ctx, r[2], xx + 12, yy + 44, { size: 10, family: 'mono', color: 'rgba(206,222,246,0.55)' });
  });
}

// ===========================================================================
// SAHNE 4 — Sinyal Zinciri: Filtre, Offset ve Gerçek Sensör
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Sinyal Zinciri: Filtre, Offset ve Gerçek Sensör', 'Sensör → tampon → anti-alias RC → ADC → dijital süzgeç → kalibrasyon; gürültü ve offset birlikte yönetilir.', { leadWidth: 560 });

  // Üst: zincir
  panelCard(ctx, 60, 165, 1480, 286, { accent: a });
  pTitle(ctx, 84, 197, 'ÖLÇÜM ZİNCİRİ', a);
  const chain = [
    ['SENSÖR', 'NTC · 10 kΩ', a],
    ['BÖLÜCÜ / TAMPON', 'seviye uyarla', b],
    ['ANTİ-ALIAS RC', 'f_c = 1,59 kHz', C.sky],
    ['ADC1', '12 bit · 10 kHz', C.violet],
    ['IIR SÜZGEÇ', 'y[n]=αx+(1−α)y[n−1]', C.green],
    ['KALİBRASYON', 'offset + kazanç', C.amber],
  ];
  chain.forEach((s, i) => {
    const x = 84 + i * 240;
    flowNode(ctx, x + 108, 266, 202, 62, s[0], s[1], { color: s[2], active: Math.floor(mod(t * 0.9, chain.length)) === i, t, size: 12 });
    if (i < chain.length - 1) {
      arrow(ctx, x + 212, 266, x + 236, 266, { color: 'rgba(210,226,248,0.45)', lw: 2, head: 7 });
      flowDots(ctx, (s2) => [lerp(x + 212, x + 236, s2), 266], t, { count: 1, speed: 0.7, color: s[2], size: 3, offset: i * 0.15 });
    }
  });
  // formüller
  text(ctx, 'f_c = 1 / (2πRC) = 1591,5 Hz', 100, 366, { size: 14, family: 'mono', weight: 700, color: C.sky });
  text(ctx, 'α = 0,1 → yeni örneğin ağırlığı; küçük α = yavaş ama temiz', 700, 366, { size: 12, family: 'mono', weight: 600, color: withAlpha(C.green, 0.88) });
  text(ctx, 'Örnekleme 10 kHz > 2 × f_sinyal; RC süzgeç Nyquist üstünü bastırır.', 100, 400, { size: 11.5, family: 'mono', color: 'rgba(206,222,246,0.62)' });

  // Alt sol: ham vs süzülmüş
  panelCard(ctx, 60, 470, 720, 278, { accent: C.green });
  pTitle(ctx, 84, 502, 'HAM SİNYAL vs SÜZÜLMÜŞ SİNYAL', C.green);
  scope(ctx, 84, 518, 672, 168, [
    { fn: (s, tt) => 0.56 * Math.sin(TAU * (s * 2 - tt * 0.25)) + 0.12 * Math.sin(TAU * (s * 23 + tt * 2.1)) + 0.06 * Math.sin(TAU * (s * 37 - tt * 3.2)), color: withAlpha(C.amber, 0.65), lw: 1.6 },
    { fn: (s, tt) => 0.56 * Math.sin(TAU * (s * 2 - tt * 0.25 - 0.04)), color: C.green, lw: 2.6, glow: 8 },
  ], { accent: C.green, label: null, gridX: 12, gridY: 4, t });
  text(ctx, 'ham (gürültülü)', 100, 704, { size: 10.5, family: 'mono', color: withAlpha(C.amber, 0.85) });
  text(ctx, 'IIR süzülmüş (faz gecikmeli)', 240, 704, { size: 10.5, family: 'mono', color: withAlpha(C.green, 0.9) });
  text(ctx, 'hareketli ortalama N=8 → gürültü ≈ √8 ≈ 2,8× azalır', 732, 704, { size: 10.5, family: 'mono', color: 'rgba(206,222,246,0.6)', align: 'right' });

  // Alt orta: RC şeması
  panelCard(ctx, 800, 470, 360, 278, { accent: C.sky });
  pTitle(ctx, 824, 502, 'RC ALÇAK GEÇİREN', C.sky);
  // devre çizimi
  line(ctx, 824, 580, 900, 580, { color: withAlpha(C.sky, 0.8), lw: 2.4 });
  // R
  rr(ctx, 900, 566, 58, 28, 5, 'rgba(10,17,30,0.9)', withAlpha(C.sky, 0.8), 1.8);
  text(ctx, '1 kΩ', 929, 585, { size: 10, family: 'mono', weight: 700, color: C.sky, align: 'center' });
  line(ctx, 958, 580, 1030, 580, { color: withAlpha(C.sky, 0.8), lw: 2.4 });
  // C
  line(ctx, 1022, 566, 1022, 594, { color: C.amber, lw: 3 });
  line(ctx, 1034, 566, 1034, 594, { color: C.amber, lw: 3 });
  line(ctx, 1022, 580, 1034, 580, { color: withAlpha(C.sky, 0.8), lw: 2.4 });
  line(ctx, 1034, 580, 1100, 580, { color: withAlpha(C.sky, 0.8), lw: 2.4 });
  line(ctx, 1028, 594, 1028, 620, { color: 'rgba(210,226,248,0.4)', lw: 1.8 });
  line(ctx, 1012, 620, 1044, 620, { color: 'rgba(210,226,248,0.4)', lw: 1.8 });
  text(ctx, '100 nF', 1050, 614, { size: 10, family: 'mono', weight: 600, color: C.amber });
  text(ctx, 'V_in', 824, 560, { size: 10.5, family: 'mono', color: 'rgba(206,222,246,0.6)' });
  text(ctx, 'V_out → ADC', 1100, 560, { size: 10.5, family: 'mono', weight: 600, color: C.green, align: 'right' });
  // Frekans yanıtı
  miniPlot(ctx, 824, 642, 312, 70, (s) => clamp(1 / Math.sqrt(1 + Math.pow(10, (s * 4 - 1.1))), 0, 1) * 1.1 - 0.5, { color: C.sky, lw: 2.4, grid: 4 });
  text(ctx, 'f_c = 1,59 kHz', 1136, 712, { size: 10.5, family: 'mono', weight: 600, color: C.sky, align: 'right' });

  // Alt sağ: kalibrasyon
  panelCard(ctx, 1180, 470, 360, 278, { accent: b });
  pTitle(ctx, 1204, 502, 'KALİBRASYON & GÜRÜLTÜ', b);
  const cal = [
    ['offset', '−12,3 mV', 'sıfır noktası'],
    ['kazanç', '×1,032', 'referans düzeltme'],
    ['ham kod', '2048 ± 18', 'gürültü tepe-tepe'],
    ['süzülmüş', '2048 ± 5', '≈ 2,8× daha temiz'],
  ];
  cal.forEach((r, i) => {
    const yy = 522 + i * 52;
    const on = Math.floor(mod(t * 0.8, 4)) === i;
    rr(ctx, 1204, yy, 312, 42, 9, on ? withAlpha(b, 0.14) : 'rgba(255,255,255,0.03)', withAlpha(b, on ? 0.55 : 0.16), 1.1);
    text(ctx, r[0], 1218, yy + 18, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(206,222,246,0.62)' });
    text(ctx, r[1], 1502, yy + 19, { size: 12.5, family: 'mono', weight: 700, color: withAlpha(b, 0.95), align: 'right' });
    text(ctx, r[2], 1218, yy + 35, { size: 9.8, family: 'mono', color: 'rgba(206,222,246,0.52)' });
  });
}

export function renderCh06(E) {
  E.backdrop();
  const fns = [scene1, scene2, scene3, scene4];
  (fns[E.sceneIndex] || fns[0])(E);
}
