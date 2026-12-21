// Bölüm 01 — Cortex-M Mimarisi (4 sahne)
import * as D from '../engine/draw.js';
import * as X from '../engine/embed.js';

const { TAU, clamp, lerp, prog, appear, withAlpha, mod, text, tag, panel, line, circle, arrow, roundRect, paragraph, photoCard } = D;
const ease = D.ease;
const { C, ep, pTitle, panelCard, rr, flowLine, flowDots, pulseRings, bitsRow, registerBox, chip, scope, digitalLane, flowNode, miniPlot } = X;

// ===========================================================================
// SAHNE 1 — ARMv7-M ve Cortex-M Çekirdeği
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('ARMv7-M ve Cortex-M4 Çekirdeği', 'Değiştirilmiş Harvard yapısı, Thumb-2 ve çevresinde NVIC, MPU, FPU ve SWD.', { leadWidth: 520 });

  // Sol üst: ARM1 fotoğrafı
  photoCard(ctx, 'img/history/arm1.webp', 60, 165, 310, 196, {
    accent: b, t, badge: '1985 · ARM1', caption: 'Acorn ARM Değerlendirme Sistemi — Flibble, CC BY-SA 3.0', alignY: 0.45, tint: 0.15,
  });

  // Sol alt: boru hattı
  panelCard(ctx, 60, 378, 310, 232, { accent: a });
  pTitle(ctx, 82, 408, 'BORU HATTI · 3 AŞAMA', a);
  const stages = [['GETİR', 'Fetch', a], ['ÇÖZ', 'Decode', b], ['YÜRÜT', 'Execute', C.green]];
  stages.forEach((s, i) => {
    const yy = 432 + i * 54;
    const active = Math.floor(mod(t * 2.2, 3)) === i;
    flowNode(ctx, 215, yy + 20, 250, 42, s[0], s[1], { color: s[2], active, t, size: 12 });
    if (i < 2) flowLine(ctx, 215, yy + 43, 215, yy + 52, s[2], t, { alpha: 0.6, lw: 2 });
  });
  const tok = mod(t * 0.55, 1);
  flowDots(ctx, (s) => [90 + s * 250, 590], t, { count: 1, speed: 0.55, color: b, size: 4 });

  // Orta: çekirdek içi
  panelCard(ctx, 400, 165, 520, 445, { accent: a });
  pTitle(ctx, 424, 197, 'CORTEX-M4 ÇEKİRDEĞİ · ARMv7E-M', a);
  rr(ctx, 424, 216, 472, 366, 16, 'rgba(6,11,21,0.72)', withAlpha(a, 0.26), 1.2);
  const coreBlocks = [
    ['GETİR / ÇÖZ', 'Thumb-2: 16 + 32 bit', 440, 236, 210, 64, a],
    ['YÜRÜT', 'ALU · namlu kaydırıcı', 664, 236, 216, 64, b],
    ['REGISTER BANK', 'R0–R12 · MSP · PSP · LR · PC', 440, 318, 210, 64, C.violet],
    ['DSP + FPU', 'MAC · tek duyarlık kayan nokta', 664, 318, 216, 64, C.green],
    ['HATA & KORUMA', 'HardFault · MPU · yığın izleme', 440, 400, 210, 64, C.red],
    ['HATA AYIKLAMA', 'SWD · FPB · DWT · ITM', 664, 400, 216, 64, C.sky],
  ];
  coreBlocks.forEach((bl, i) => {
    rr(ctx, bl[2], bl[3], bl[4], bl[5], 11, withAlpha(bl[6], 0.12), withAlpha(bl[6], 0.44), 1.3);
    text(ctx, bl[0], bl[2] + 14, bl[3] + 26, { size: 12.5, family: 'mono', weight: 700, color: withAlpha(bl[6], 0.96) });
    text(ctx, bl[1], bl[2] + 14, bl[3] + 47, { size: 11, family: 'mono', color: 'rgba(214,228,248,0.68)' });
  });
  flowLine(ctx, 440, 300, 880, 300, b, t, { alpha: 0.4, lw: 1.8 });
  flowLine(ctx, 440, 382, 880, 382, b, t, { alpha: 0.4, lw: 1.8 });
  flowDots(ctx, (s) => [440 + 440 * s, 300], t, { count: 3, speed: 0.4, color: b, size: 3 });
  flowDots(ctx, (s) => [440 + 440 * s, 382], t, { count: 3, speed: 0.36, color: C.violet, size: 3, offset: 0.4 });
  // FPU / DSP dalgaları
  miniPlot(ctx, 452, 486, 416, 76, (s, tt) => 0.65 * Math.sin(TAU * (s * 3 - tt * 0.6)) + 0.25 * Math.sin(TAU * (s * 7 + tt * 0.4)), { color: C.green, lw: 2.2, glow: 8, grid: 4, t });
  text(ctx, 'DSP / FPU işlem hattı', 456, 512, { size: 10.5, family: 'mono', color: withAlpha(C.green, 0.8) });

  // Sağ: çevre birim blokları
  panelCard(ctx, 950, 165, 590, 445, { accent: b });
  pTitle(ctx, 974, 197, 'ÇEKİRDEK ÇEVRESİ · VERİ YOLLARI', b);
  const periph = [
    ['ICode / DCode', 'Flash komut + veri erişimi', '0x00000000', a],
    ['System Bus', 'SRAM ve çevre birimleri', '0x20000000+', b],
    ['NVIC', '16 öncelik · 82 kesme (STM32F446)', '0xE000E100', C.red],
    ['MPU', '8 bölge bellek koruması', '0xE000ED90', C.violet],
    ['SWD / Debug', '2 pin: SWDIO + SWCLK', '0xE0040000', C.sky],
    ['FPU (M4F)', '30 komut · tek duyarlık', 'SCB_CPACR', C.green],
  ];
  periph.forEach((p, i) => {
    const yy = 222 + i * 58;
    const on = Math.floor(mod(t * 0.45 + i * 0.2, periph.length)) === i;
    flowNode(ctx, 1060, yy + 18, 172, 44, p[0], null, { color: p[3], active: on, t, size: 12 });
    rr(ctx, 1162, yy, 356, 40, 10, on ? withAlpha(p[3], 0.1) : 'rgba(255,255,255,0.03)', withAlpha(p[3], on ? 0.42 : 0.16), 1.1);
    text(ctx, p[1], 1176, yy + 18, { size: 11.8, family: 'body', color: 'rgba(224,236,250,0.82)' });
    text(ctx, p[2], 1176, yy + 34, { size: 10.2, family: 'mono', weight: 600, color: withAlpha(p[3], 0.82) });
    flowLine(ctx, 946, yy + 18, 974, yy + 18, p[3], t, { alpha: 0.4, lw: 1.5, dash: [3, 6] });
    flowDots(ctx, (s) => [lerp(660, 974, s), lerp(400, yy + 18, s)], t, { count: 1, speed: 0.45, color: p[3], size: 2.8, offset: i * 0.15 });
  });

  // Alt bilgi kartları
  const facts = [
    ['MİMARİ', 'ARMv7E-M', '32 bit · Thumb-2', a],
    ['İSTİSNA GİRİŞİ', '12 çevrim', 'donanım yığınlama', b],
    ['YIĞIN ÇERÇEVESİ', '8 kelime', 'R0–R3, R12, LR, PC, xPSR', C.violet],
    ['HATA AYIKLAMA', 'SWD 2 pin', 'SWDIO · SWCLK', C.sky],
  ];
  facts.forEach((f, i) => {
    const x = 60 + i * 374;
    panelCard(ctx, x, 636, 354, 104, { accent: f[3] });
    pTitle(ctx, x + 20, 664, f[0], f[3]);
    text(ctx, f[1], x + 20, 700, { size: 25, family: 'display', weight: 600, color: '#f6f9fe' });
    text(ctx, f[2], x + 20, 724, { size: 11.2, family: 'mono', color: 'rgba(206,222,246,0.62)' });
  });
}

// ===========================================================================
// SAHNE 2 — Register'lar: R0–R15 ve Özel Kayıtlar
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header("Register'lar: R0–R15 ve Özel Kayıtlar", 'On üç genel kayıt + SP, LR, PC; xPSR bayrakları ve kontrol kayıtları.', { leadWidth: 520 });

  // Sol: R0–R15 grid
  panelCard(ctx, 60, 165, 840, 450, { accent: a });
  pTitle(ctx, 84, 197, 'ÇEKİRDEK REGISTER DOSYASI', a);
  const special = { 13: ['SP', 'R13 · yığın işaretçisi', a], 14: ['LR', 'R14 · dönüş adresi', b], 15: ['PC', 'R15 · program sayacı', C.sky] };
  const tick = Math.floor(t * 1.5);
  for (let i = 0; i < 16; i++) {
    const col = i % 4, row = Math.floor(i / 4);
    const x = 84 + col * 202, y = 220 + row * 94;
    const sp = special[i];
    const colr = sp ? sp[2] : 'rgba(200,218,242,0.72)';
    const active = Math.floor(mod(t * 0.7 + i * 0.11, 16)) === i;
    let val;
    if (i === 13) val = '0x2001FFE0';
    else if (i === 14) val = '0x08001235';
    else if (i === 15) val = `0x08000A${(0x6C + Math.floor(t * 2) * 2 % 32).toString(16).toUpperCase().padStart(2, '0')}`;
    else if (i === 0) val = `0x${(0x20000000 + (tick * 4) % 256).toString(16).toUpperCase().padStart(8, '0')}`;
    else if (i === 1) val = `0x${(0x40020000 + (tick * 2) % 32).toString(16).toUpperCase().padStart(8, '0')}`;
    else if (i === 2) val = `0x000000${((tick * 7) % 200).toString(16).toUpperCase().padStart(2, '0')}`;
    else val = `0x${((0x1000 * (i + 1) + (tick * (i + 3)) % 4096)).toString(16).toUpperCase().padStart(8, '0')}`;
    rr(ctx, x, y, 186, 78, 12, active || sp ? withAlpha(sp ? sp[2] : a, 0.13) : 'rgba(255,255,255,0.032)', withAlpha(sp ? sp[2] : a, active ? 0.7 : sp ? 0.5 : 0.12), active ? 1.8 : 1.2);
    text(ctx, `R${i}`, x + 14, y + 28, { size: 17, family: 'display', weight: 700, color: sp ? sp[2] : '#f5f8fd' });
    if (sp) text(ctx, sp[0], x + 172, y + 27, { size: 11.5, family: 'mono', weight: 700, color: sp[2], align: 'right' });
    text(ctx, val, x + 14, y + 52, { size: 13, family: 'mono', weight: 600, color: sp ? '#f8fbff' : 'rgba(214,228,248,0.82)' });
    const role = sp ? sp[1] : i < 4 ? 'geçici · argüman/dönüş' : i === 12 ? 'IP · geçici' : 'kalıcı · callee-saved';
    text(ctx, role, x + 14, y + 69, { size: 9.6, family: 'mono', color: 'rgba(196,214,240,0.52)' });
  }

  // Sağ üst: xPSR
  panelCard(ctx, 920, 165, 620, 196, { accent: b });
  pTitle(ctx, 944, 197, 'xPSR · PROGRAM DURUM KAYDI', b);
  const flagIdx = Math.floor(mod(t * 0.8, 5));
  const flags = [['N', 0], ['Z', 1], ['C', 2], ['V', 3], ['Q', 4]];
  // Bayrak kutuları
  flags.forEach((f, i) => {
    const xx = 944 + i * 54;
    const on = i === flagIdx || (i === 1 && Math.sin(t * 2.1) > 0.6);
    rr(ctx, xx, 214, 44, 42, 9, on ? withAlpha(b, 0.85) : 'rgba(255,255,255,0.05)', withAlpha(b, on ? 0.9 : 0.28), 1.2);
    text(ctx, f[0], xx + 22, 236, { size: 19, family: 'mono', weight: 700, color: on ? C.ink : withAlpha(b, 0.9), align: 'center' });
    text(ctx, String(31 - f[1]), xx + 22, 268, { size: 9.6, family: 'mono', color: 'rgba(198,216,240,0.46)', align: 'center' });
  });
  const info = [
    ['T', 'Thumb', 'bit 24 = 1', C.green],
    ['IPSR', 'istisna no', 'bit [8:0]', a],
    ['ICI/IT', 'koşullu blok', 'bit [26:25]', C.violet],
    ['GE', 'SIMD bayrağı', 'bit [19:16]', C.sky],
  ];
  info.forEach((f, i) => {
    const xx = 944 + i * 148;
    rr(ctx, xx, 286, 136, 58, 10, withAlpha(f[3], 0.09), withAlpha(f[3], 0.32), 1.1);
    text(ctx, f[0], xx + 12, 308, { size: 13.5, family: 'mono', weight: 700, color: f[3] });
    text(ctx, f[1], xx + 124, 308, { size: 10, family: 'mono', color: 'rgba(210,226,247,0.66)', align: 'right' });
    text(ctx, f[2], xx + 12, 330, { size: 10.2, family: 'mono', color: 'rgba(198,216,240,0.58)' });
  });

  // Sağ alt: özel kontrol kayıtları
  panelCard(ctx, 920, 378, 620, 237, { accent: C.violet });
  pTitle(ctx, 944, 410, 'ÖZEL KONTROL KAYITLARI', C.violet);
  const ctrl = [
    ['PRIMASK', '1 bit', 'tüm maskelenebilir kesmeleri kapat', 0, a],
    ['BASEPRI', '8 bit', 'öncelik eşiği ve altını maskele', 0x40, C.violet],
    ['FAULTMASK', '1 bit', 'NMI dışındaki hataları da maskele', 0, C.red],
    ['CONTROL', '2 bit', 'nPRIV(0) · SPSEL(1) = PSP seçimi', 0x02, C.green],
  ];
  ctrl.forEach((c, i) => {
    const yy = 430 + i * 43;
    const active = Math.floor(mod(t * 0.6 + i * 0.25, 4)) === i;
    rr(ctx, 944, yy, 572, 35, 9, active ? withAlpha(c[4], 0.12) : 'rgba(255,255,255,0.03)', withAlpha(c[4], active ? 0.5 : 0.14), 1.1);
    text(ctx, c[0], 958, yy + 23, { size: 12.8, family: 'mono', weight: 700, color: withAlpha(c[4], 0.95) });
    text(ctx, c[1], 1090, yy + 23, { size: 10.5, family: 'mono', color: 'rgba(198,216,240,0.6)' });
    text(ctx, c[2], 1150, yy + 23, { size: 11.5, family: 'body', color: 'rgba(222,234,250,0.78)' });
    text(ctx, `0x${c[3].toString(16).toUpperCase().padStart(2, '0')}`, 1504, yy + 23, { size: 12, family: 'mono', weight: 700, color: c[4], align: 'right' });
  });

  // Alt şerit: ABI şeridi
  panelCard(ctx, 60, 635, 1480, 108, { accent: a });
  pTitle(ctx, 84, 663, 'ARM EABI ÇAĞRI SÖZLEŞMESİ · KİM SAKLAR?', a);
  const abi = [
    ['R0–R3', 'argüman / dönüş', a],
    ['R4–R11', 'kalıcı (callee-saved)', b],
    ['R12 (IP)', 'geçici', C.violet],
    ['R13 (SP)', 'MSP / PSP · 8B hizalı', C.green],
    ['R14 (LR)', 'dönüş / EXC_RETURN', C.sky],
    ['R15 (PC)', 'Thumb: bit0 = 1', C.amber],
  ];
  abi.forEach((x, i) => {
    const xx = 84 + i * 240;
    const active = Math.floor(mod(t * 0.5 + i * 0.16, 6)) === i;
    rr(ctx, xx, 682, 228, 44, 10, active ? withAlpha(x[2], 0.18) : 'rgba(255,255,255,0.035)', withAlpha(x[2], active ? 0.6 : 0.22), 1.2);
    text(ctx, x[0], xx + 12, 709, { size: 12.8, family: 'mono', weight: 700, color: x[2] });
    text(ctx, x[1], xx + 94, 709, { size: 10.5, family: 'mono', color: 'rgba(214,228,248,0.7)' });
  });
}

// ===========================================================================
// SAHNE 3 — Bellek Haritası ve Bus Matrisi
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Bellek Haritası ve Bus Matrisi', '4 GB adres uzayı mimari olarak tanımlıdır; her kayıt bir adres gibi okunur ve yazılır.', { leadWidth: 540 });

  // Sol: 4GB harita
  panelCard(ctx, 60, 165, 430, 580, { accent: a });
  pTitle(ctx, 84, 197, 'CORTEX-M 4 GB ADRES UZAYI', a);
  const regions = [
    ['CODE', '0x0000 0000 – 0x1FFF FFFF', 'Flash 0x0800 0000 · 512 KB', a, 0.17],
    ['SRAM', '0x2000 0000 – 0x3FFF FFFF', 'SRAM 0x2000 0000 · 128 KB', b, 0.17],
    ['PERIPHERAL', '0x4000 0000 – 0x5FFF FFFF', 'APB1 · APB2 · AHB1', C.green, 0.17],
    ['EXTERNAL RAM', '0x6000 0000 – 0x9FFF FFFF', 'FSMC / harici bellek', C.violet, 0.13],
    ['SYSTEM / PPB', '0xE000 0000 – 0xE00F FFFF', 'NVIC · SysTick · DWT · MPU', C.sky, 0.14],
  ];
  let ry = 218;
  const activeReg = Math.floor(mod(t * 0.42, regions.length));
  regions.forEach((r, i) => {
    const h = 420 * r[4];
    const on = i === activeReg;
    rr(ctx, 84, ry, 382, h - 3, 10, withAlpha(r[3], on ? 0.24 : 0.1), withAlpha(r[3], on ? 0.8 : 0.3), on ? 1.8 : 1.1);
    text(ctx, r[0], 98, ry + 24, { size: 13, family: 'mono', weight: 700, color: r[3] });
    text(ctx, r[1], 452, ry + 24, { size: 10.2, family: 'mono', color: 'rgba(204,222,246,0.55)', align: 'right' });
    text(ctx, r[2], 98, ry + 46, { size: 11.2, family: 'mono', color: 'rgba(222,234,250,0.78)' });
    if (on) {
      const sweep = mod(t * 0.5, 1);
      rr(ctx, 84 + 6, ry + 6 + sweep * (h - 22), 370, 5, 2.5, withAlpha(r[3], 0.5));
    }
    ry += h;
  });

  // Orta: bus matrisi
  panelCard(ctx, 520, 165, 500, 580, { accent: b });
  pTitle(ctx, 544, 197, 'BUS MATRİSİ · EŞZAMANLI ERİŞİM', b);
  const masters = [
    ['CORTEX-M4', 'ICode / DCode / System', 544, 232, a],
    ['DMA1 / DMA2', 'bellek ↔ çevre birimi', 544, 306, C.violet],
  ];
  masters.forEach((m, i) => {
    flowNode(ctx, 620, m[3] + 24, 150, 48, m[0], m[1], { color: m[4], active: Math.floor(mod(t * 0.8 + i * 0.5, 2)) === i, t, size: 11.5 });
  });
  const targets = [
    ['FLASH', '0x0800 0000', 168, a],
    ['SRAM', '0x2000 0000', 232, b],
    ['AHB1', '0x4002 0000 · GPIOA', 296, C.green],
    ['APB2', '0x4001 0000 · USART1/ADC1', 360, C.amber],
    ['APB1', '0x4000 0000 · TIM2/I²C1/CAN1', 424, C.pink],
    ['SCS', '0xE000 E000 · NVIC/SysTick', 488, C.sky],
  ];
  targets.forEach((tg, i) => {
    const yy = 222 + i * 64;
    flowNode(ctx, 900, yy + 22, 208, 46, tg[0], tg[1], { color: tg[3], active: false, t, size: 11.5 });
    flowLine(ctx, 700, 280, 792, yy + 22, tg[3], t, { alpha: 0.28, lw: 1.5, dash: [4, 7] });
    flowDots(ctx, (s) => [lerp(696, 796, s), lerp(280, yy + 22, s)], t, { count: 2, speed: 0.38, color: tg[3], size: 3, offset: i * 0.13 });
  });
  // Bus matrix kutusu
  rr(ctx, 724, 238, 72, 300, 14, 'rgba(9,15,28,0.94)', withAlpha(b, 0.5), 1.6);
  text(ctx, 'BUS', 760, 384, { size: 12, family: 'mono', weight: 700, color: b, align: 'center' });
  text(ctx, 'MATRIX', 760, 402, { size: 12, family: 'mono', weight: 700, color: b, align: 'center' });
  text(ctx, 'çapraz anahtar', 760, 426, { size: 9.5, family: 'mono', color: 'rgba(204,222,246,0.55)', align: 'center' });
  // Canlı işlem sayacı
  const txCount = Math.floor(t * 37 + 128);
  text(ctx, `eşzamanlı işlem: ${txCount.toLocaleString('tr-TR')}`, 544, 712, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(b, 0.85) });

  // Sağ: STM32F446 detay haritası
  panelCard(ctx, 1050, 165, 490, 350, { accent: C.green });
  pTitle(ctx, 1074, 197, 'STM32F446RE · GERÇEK ADRESLER', C.green);
  const map = [
    ['Flash', '0x0800 0000', '512 KB', a],
    ['SRAM', '0x2000 0000', '128 KB', b],
    ['AHB1', '0x4002 0000', 'GPIOA / DMA', C.green],
    ['APB2', '0x4001 0000', 'USART1 / ADC1 / TIM1', C.amber],
    ['APB1', '0x4000 0000', 'TIM2 / I2C1 / CAN1', C.pink],
    ['SCS', '0xE000 E000', 'NVIC / SysTick / VTOR', C.sky],
  ];
  map.forEach((m, i) => {
    const yy = 220 + i * 44;
    const on = Math.floor(mod(t * 0.55, 6)) === i;
    rr(ctx, 1074, yy, 442, 36, 9, on ? withAlpha(m[3], 0.14) : 'rgba(255,255,255,0.03)', withAlpha(m[3], on ? 0.55 : 0.14), 1.1);
    text(ctx, m[0], 1088, yy + 23, { size: 12.5, family: 'mono', weight: 700, color: m[3] });
    text(ctx, m[1], 1202, yy + 23, { size: 11.8, family: 'mono', weight: 600, color: '#f3f7fd' });
    text(ctx, m[2], 1504, yy + 23, { size: 10.8, family: 'mono', color: 'rgba(206,222,246,0.62)', align: 'right' });
  });

  // Sağ alt: little-endian
  panelCard(ctx, 1050, 535, 490, 210, { accent: C.violet });
  pTitle(ctx, 1074, 567, 'LITTLE-ENDIAN · 0x12345678 @ 0x20000000', C.violet);
  bitsRow(ctx, 1074, 586, 200, 38, { bits: ['78', '56', '34', '12'], labels: ['+0', '+1', '+2', '+3'], colors: [C.violet, C.violet, C.violet, C.violet], highlight: Math.floor(mod(t * 2, 4)), t, size: 15, activeColor: C.violet });
  text(ctx, 'en önemsiz bayt en düşük adreste', 1290, 600, { size: 11.5, family: 'mono', color: 'rgba(214,228,248,0.72)' });
  text(ctx, 'Her yazmaç 32 bit kelime; adres çifti erişimlerde hizalama kuralı geçerli.', 1290, 622, { size: 11.2, family: 'body', color: 'rgba(204,222,246,0.58)', maxWidth: 228 });
  rr(ctx, 1074, 652, 442, 72, 11, 'rgba(255,255,255,0.035)', 'rgba(255,255,255,0.08)', 1.1);
  text(ctx, '*(volatile uint32_t*)0x40020018 = 1u << 5;', 1090, 684, { size: 13, family: 'mono', weight: 600, color: C.green });
  text(ctx, 'GPIOA_BSRR → PA5 SET (bellek eşlemeli G/Ç)', 1090, 708, { size: 11, family: 'mono', color: 'rgba(206,222,246,0.62)' });
}

// ===========================================================================
// SAHNE 4 — Exception Model, NVIC ve Thumb-2
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Exception Model, NVIC ve Thumb-2', 'İstisna girişinde 8 kayıt donanımca yığına itilir; NVIC önceliğe göre vektörü seçer.', { leadWidth: 540 });

  // Sol: yığın çerçevesi
  panelCard(ctx, 60, 165, 460, 580, { accent: a });
  pTitle(ctx, 84, 197, 'İSTİSNA GİRİŞİ · DONANIM YIĞINLAMASI', a);
  text(ctx, 'MSP ↓', 96, 228, { size: 11.5, family: 'mono', weight: 700, color: withAlpha(a, 0.9) });
  const frame = [
    ['xPSR', '0x61000000', C.violet],
    ['PC', '0x08000A6E', C.sky],
    ['LR', '0x08001235', b],
    ['R12', '0x00000000', C.green],
    ['R3', '0x20000004', C.green],
    ['R2', '0x00000001', C.green],
    ['R1', '0x40020018', C.green],
    ['R0', '0x00000020', C.green],
  ];
  frame.forEach((f, i) => {
    const yy = 244 + i * 54;
    const active = Math.floor(mod(t * 1.2, 8)) === i;
    const slide = (1 - ep(u, i * 0.03, i * 0.03 + 0.12));
    rr(ctx, 146 - slide * 20, yy, 330, 46, 10, active ? withAlpha(f[2], 0.86) : withAlpha(f[2], 0.12), withAlpha(f[2], active ? 1 : 0.4), 1.2);
    text(ctx, f[0], 162 - slide * 20, yy + 29, { size: 14, family: 'mono', weight: 700, color: active ? C.ink : f[2] });
    text(ctx, f[1], 460 - slide * 20, yy + 29, { size: 13, family: 'mono', weight: 600, color: active ? C.ink : '#f3f7fd', align: 'right' });
    // Adres etiketi
    text(ctx, `0x2001FF${(0xDC + i * 4).toString(16).toUpperCase()}`, 134, yy + 26, { size: 9.6, family: 'mono', color: 'rgba(198,216,240,0.45)', align: 'right' });
  });
  text(ctx, '32 bayt · 8 kelime · 12 çevrim', 84, 716, { size: 12, family: 'mono', weight: 600, color: withAlpha(b, 0.88) });

  // Orta: vektör tablosu + Thumb-2
  panelCard(ctx, 540, 165, 480, 580, { accent: b });
  pTitle(ctx, 564, 197, 'VEKTÖR TABLOSU · İSTİSNA NUMARALARI', b);
  const vecs = [
    ['1', 'Reset', '0x080001A5', a],
    ['2', 'NMI', '0x080002C1', null],
    ['3', 'HardFault', '0x080002D1', C.red],
    ['4–6', 'MemManage / BusFault / UsageFault', '0x08000301', null],
    ['11', 'SVCall', '0x08000321', C.violet],
    ['14', 'PendSV', '0x08000341', C.violet],
    ['15', 'SysTick', '0x08000361', C.sky],
    ['16', 'IRQ0 · EXTI0', '0x08000381', C.green],
    ['40', 'IRQ40 · EXTI15_10', '0x080005A1', C.green],
  ];
  const activeVec = Math.floor(mod(t * 0.8, vecs.length));
  vecs.forEach((v, i) => {
    const yy = 218 + i * 42;
    const on = i === activeVec;
    rr(ctx, 564, yy, 432, 34, 8, on ? withAlpha(v[3] || b, 0.2) : 'rgba(255,255,255,0.028)', withAlpha(v[3] || b, on ? 0.6 : 0.1), 1.1);
    text(ctx, v[0], 578, yy + 22, { size: 12.5, family: 'mono', weight: 700, color: on ? '#fff' : 'rgba(206,222,246,0.62)' });
    text(ctx, v[1], 622, yy + 22, { size: 12, family: 'mono', weight: 600, color: on ? (v[3] || b) : 'rgba(224,236,250,0.82)' });
    text(ctx, v[2], 984, yy + 22, { size: 11.2, family: 'mono', color: on ? '#fff' : 'rgba(206,222,246,0.5)', align: 'right' });
  });
  // Thumb-2
  rr(ctx, 564, 606, 432, 118, 12, 'rgba(255,255,255,0.03)', 'rgba(255,255,255,0.08)', 1.1);
  pTitle(ctx, 580, 632, 'THUMB-2 · 16 + 32 BİT KARMA', C.green);
  const tb = Math.floor(mod(t * 3, 16));
  bitsRow(ctx, 580, 646, 400, 30, { bits: '11101 000101000 0001'.replace(/\s/g, '').split(''), labels: [], highlight: [tb], t, size: 11.5, activeColor: C.green });
  text(ctx, '16 bit: MOVS · ADDS · BNE  |  32 bit: BL · LDR.W · VADD.F32', 580, 706, { size: 10.8, family: 'mono', color: 'rgba(206,222,246,0.62)' });

  // Sağ: NVIC & SCB kayıtları
  panelCard(ctx, 1040, 165, 500, 580, { accent: C.violet });
  pTitle(ctx, 1064, 197, 'NVIC & SCB · GERÇEK KAYITLAR', C.violet);
  const iprHl = ['IRQ0', 'IRQ6', 'IRQ28', 'IRQ40'][Math.floor(mod(t * 0.7, 4))];
  registerBox(ctx, 1064, 214, 452, {
    name: 'NVIC_IPR0..3', addr: '0xE000E400', accent: C.violet, highlight: iprHl, t,
    fields: [
      { name: 'IRQ0', bits: 8, color: a, bitsText: '0x40' },
      { name: 'IRQ6', bits: 8, color: b, bitsText: '0x80' },
      { name: 'IRQ28', bits: 8, color: C.green, bitsText: '0xC0' },
      { name: 'IRQ40', bits: 8, color: C.sky, bitsText: '0x20' },
    ],
    note: 'üst 4 bit öncelik · küçük değer yüksek öncelik (0 = en yüksek)',
  });
  registerBox(ctx, 1064, 352, 452, {
    name: 'SCB_AIRCR', addr: '0xE000ED0C', accent: C.amber, highlight: 'PRIGROUP', t,
    fields: [
      { name: 'VECTKEY', bits: 16, color: C.amber, bitsText: '0x05FA' },
      { name: 'PRIGROUP', bits: 3, color: a, bitsText: '011' },
      { name: 'SYSRESETREQ', bits: 1, color: C.red },
      { name: 'reserved', bits: 12, color: 'rgba(160,180,210,0.8)' },
    ],
    note: 'VECTKEY olmadan yazma yok sayılır · PRIGROUP öncelik bitlerini böler',
  });
  // ISPR canlı bekleyen bitler
  pTitle(ctx, 1064, 512, 'NVIC_ISPR0 · BEKLEYEN KESMELER (yazılınca tetiklenir)', C.green);
  const pendBits = new Array(32).fill(0);
  const pending = [0, 6, 28];
  pending.forEach((bit, i) => { if (Math.sin(t * 1.6 + i * 2.1) > -0.25) pendBits[bit] = 1; });
  bitsRow(ctx, 1070, 528, 440, 28, { bits: pendBits, labels: [], highlight: pending.filter((_, i) => Math.sin(t * 1.6 + i * 2.1) > -0.25), t, size: 9.5, activeColor: C.green });
  const iserBits = new Array(32).fill(0); [0, 6, 28].forEach((b) => (iserBits[b] = 1));
  pTitle(ctx, 1064, 588, 'NVIC_ISER0 · ETKİN KESMELER', a);
  bitsRow(ctx, 1070, 604, 440, 28, { bits: iserBits, labels: [], highlight: [0, 6, 28], t, size: 9.5, activeColor: a });
  text(ctx, 'IRQ0: bit 0 · EXTI0   |   EXTI15_10: IRQ40   |   TIM2: IRQ28', 1064, 668, { size: 11, family: 'mono', color: 'rgba(206,222,246,0.62)' });
  text(ctx, 'Kuyruk bağlama: ardışık kesmelerde 6 çevrim tasarruf', 1064, 694, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(b, 0.88) });
  text(ctx, 'Geç varış: yığınlama sırasında gelen yüksek öncelik vektörü değiştirir', 1064, 718, { size: 10.8, family: 'mono', color: 'rgba(206,222,246,0.55)' });
}

export function renderCh01(E) {
  E.backdrop();
  const fns = [scene1, scene2, scene3, scene4];
  (fns[E.sceneIndex] || fns[0])(E);
}
