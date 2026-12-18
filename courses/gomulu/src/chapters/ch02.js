// Bölüm 02 — İlk Program: Startup, Linker, Kayıtlar (5 sahne)
import * as D from '../engine/draw.js';
import * as X from '../engine/embed.js';

const { TAU, clamp, lerp, prog, appear, withAlpha, mod, text, tag, panel, line, circle, arrow, roundRect, paragraph, photoCard } = D;
const ease = D.ease;
const { C, ep, pTitle, panelCard, rr, flowLine, flowDots, pulseRings, bitsRow, registerBox, chip, scope, digitalLane, stackWords, terminal, flowNode, statCard, progressBar, led } = X;

// ===========================================================================
// SAHNE 1 — Çıplak Metalden İlk Işık: Araç Zinciri
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Çıplak Metalden İlk Işık: Araç Zinciri', 'Derle → bağla → dönüştür → SWD ile yükle → reset. Her halkada bir şey ters gidebilir.', { leadWidth: 520 });

  // Üst: zincir
  const chain = [
    ['main.c', 'C kaynağı', a],
    ['main.o', 'nesne + semboller', b],
    ['firmware.elf', 'linker script', C.violet],
    ['firmware.bin', 'objcopy · ham ikili', C.green],
    ['SWD / ST-Link', 'Flash’a yaz', C.sky],
    ['Reset', 'vektör → main', C.amber],
  ];
  const active = Math.floor(mod(t * 0.65, chain.length));
  chain.forEach((c, i) => {
    const x = 70 + i * 246;
    flowNode(ctx, x + 108, 214, 208, 58, c[0], c[1], { color: c[2], active: i === active, t, size: 13 });
    if (i < chain.length - 1) {
      arrow(ctx, x + 214, 214, x + 242, 214, { color: withAlpha(c[2], 0.7), lw: 2, head: 8 });
      flowDots(ctx, (s) => [lerp(x + 214, x + 242, s), 214], t, { count: 1, speed: 0.5, color: c[2], size: 3, offset: i * 0.1 });
    }
  });

  // Sol: derleme günlüğü
  panelCard(ctx, 60, 292, 720, 458, { accent: b });
  const lines = [
    { prefix: '$', text: 'arm-none-eabi-gcc -c -O2 -mcpu=cortex-m4 main.c -o main.o', color: '#e8f1fc' },
    { prefix: '$', text: 'arm-none-eabi-gcc -T STM32F446RE_FLASH.ld startup.o main.o -o firmware.elf', color: '#e8f1fc' },
    { prefix: '$', text: 'arm-none-eabi-size firmware.elf', color: '#e8f1fc' },
    { prefix: ' ', text: '   text    data     bss     dec     hex filename', color: 'rgba(204,222,246,0.62)' },
    { prefix: ' ', text: '  12480     320    1856   14656    3940 firmware.elf', color: C.green },
    { prefix: '$', text: 'arm-none-eabi-objcopy -O binary firmware.elf firmware.bin', color: '#e8f1fc' },
    { prefix: '$', text: 'st-flash write firmware.bin 0x08000000', color: '#e8f1fc' },
    { prefix: '✓', text: 'Wrote 13056 bytes @ 0x08000000 · reset & run', color: C.green },
  ];
  terminal(ctx, 82, 320, 676, 356, lines, { title: 'build — arm-none-eabi-gcc', accent: b, reveal: mod(t * 0.16, 1.15), t, lineH: 30, fontSize: 11.6 });
  const steps = ['derle', 'bağla', 'boyut', 'kopyala', 'yükle'];
  steps.forEach((s, i) => {
    const on = Math.floor(mod(t * 1.1, steps.length)) === i;
    text(ctx, `0${i + 1} ${s}`, 90 + i * 134, 722, { size: 11, family: 'mono', weight: 600, color: on ? b : 'rgba(198,216,240,0.42)' });
  });

  // Orta: bellek kullanımı
  panelCard(ctx, 800, 292, 390, 458, { accent: a });
  pTitle(ctx, 824, 324, 'BELLEK KULLANIMI', a);
  const bars = [
    ['.isr_vector', '256 B', 0.02, C.violet],
    ['.text + .rodata', '12,48 KB', 0.76, a],
    ['.data', '320 B', 0.1, b],
    ['.bss', '1,86 KB', 0.22, C.green],
  ];
  bars.forEach((r, i) => {
    const yy = 360 + i * 78;
    const g = ep(u, 0.05 + i * 0.05, 0.12 + i * 0.05);
    text(ctx, r[0], 824, yy, { size: 12.2, family: 'mono', weight: 600, color: 'rgba(224,236,250,0.84)' });
    text(ctx, r[1], 1166, yy, { size: 12.2, family: 'mono', weight: 700, color: r[3], align: 'right' });
    rr(ctx, 824, yy + 12, 342, 12, 6, 'rgba(255,255,255,0.07)');
    rr(ctx, 824, yy + 12, Math.max(6, 342 * r[2] * g), 12, 6, withAlpha(r[3], 0.88));
    text(ctx, i < 2 ? 'Flash' : 'Flash kopya + SRAM', 824, yy + 42, { size: 10, family: 'mono', color: 'rgba(198,216,240,0.5)' });
  });
  rr(ctx, 824, 676, 342, 52, 10, withAlpha(b, 0.09), withAlpha(b, 0.3), 1.1);
  text(ctx, '14 656 B = %2,8 Flash · %1,7 SRAM', 842, 699, { size: 12, family: 'mono', weight: 600, color: b });
  text(ctx, '128 KB SRAM yığın + heap için bol', 842, 718, { size: 10.5, family: 'mono', color: 'rgba(204,222,246,0.6)' });

  // Sağ: fotoğraf + not
  photoCard(ctx, 'img/history/stm32f1.webp', 1210, 292, 330, 210, {
    accent: b, t, badge: 'GERÇEK KART', caption: 'STM32F103C8T6 "Blue Pill" — Popolon, CC BY-SA 4.0', alignY: 0.5, tint: 0.16,
  });
  panelCard(ctx, 1210, 518, 330, 232, { accent: C.green });
  pTitle(ctx, 1230, 548, 'ZİNCİRDE NELER BOZULUR?', C.green);
  const errs = [
    ['include eksik', 'derleme hatası'],
    ['tanımsız sembol', 'bağlama hatası'],
    ['bölüm taşması', 'linker: region overflow'],
    ['yanlış vektör adresi', 'reset sonrası kilit'],
    ['bağlanmamış kristal', 'PLL kilidi yok'],
  ];
  errs.forEach((e, i) => {
    const yy = 574 + i * 33;
    circle(ctx, 1238, yy - 4, 3, { fill: withAlpha(i % 2 ? b : a, 0.85) });
    text(ctx, e[0], 1250, yy, { size: 11.8, family: 'mono', weight: 600, color: 'rgba(226,237,251,0.86)' });
    text(ctx, e[1], 1524, yy, { size: 10.5, family: 'mono', color: 'rgba(200,218,242,0.55)', align: 'right' });
  });
}

// ===========================================================================
// SAHNE 2 — Startup ve Vektör Tablosu
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Startup ve Vektör Tablosu', 'İlk kelime MSP, ikinci kelime Reset_Handler; startup .data’yı kopyalar, .bss’yi sıfırlar.', { leadWidth: 540 });

  // Sol: vektör tablosu
  panelCard(ctx, 60, 165, 520, 580, { accent: a });
  pTitle(ctx, 84, 197, 'VEKTÖR TABLOSU · FLASH BAŞI', a);
  const vecs = [
    ['0', '0x08000000', '0x20020000', 'başlangıç MSP', a],
    ['1', '0x08000004', '0x080001A5', 'Reset_Handler', a],
    ['2', '0x08000008', '0x080002C1', 'NMI_Handler', null],
    ['3', '0x0800000C', '0x080002D1', 'HardFault_Handler', C.red],
    ['4', '0x08000010', '0x080002E1', 'MemManage_Handler', null],
    ['5', '0x08000014', '0x080002F1', 'BusFault_Handler', null],
    ['6', '0x08000018', '0x08000301', 'UsageFault_Handler', null],
    ['11', '0x0800002C', '0x08000321', 'SVCall_Handler', C.violet],
    ['15', '0x0800003C', '0x08000361', 'SysTick_Handler', C.sky],
    ['16', '0x08000040', '0x08000381', 'EXTI0_IRQHandler', C.green],
  ];
  const activeIdx = Math.floor(mod(t * 0.8, vecs.length));
  vecs.forEach((v, i) => {
    const yy = 220 + i * 47;
    const on = i === activeIdx;
    rr(ctx, 84, yy, 472, 40, 9, on ? withAlpha(v[4] || b, 0.2) : 'rgba(255,255,255,0.03)', withAlpha(v[4] || b, on ? 0.6 : 0.1), 1.1);
    text(ctx, v[0], 96, yy + 26, { size: 11.5, family: 'mono', weight: 700, color: on ? '#fff' : 'rgba(206,222,246,0.55)' });
    text(ctx, v[1], 134, yy + 26, { size: 11, family: 'mono', color: 'rgba(206,222,246,0.62)' });
    text(ctx, v[2], 286, yy + 26, { size: 12, family: 'mono', weight: 700, color: on ? (v[4] || b) : 'rgba(236,243,252,0.86)' });
    text(ctx, v[3], 542, yy + 26, { size: 10.2, family: 'mono', color: on ? '#fff' : 'rgba(198,216,240,0.5)', align: 'right' });
  });
  text(ctx, 'KEEP(*(.isr_vector)) ile Flash’a sabitlenir', 84, 720, { size: 11, family: 'mono', color: 'rgba(206,222,246,0.55)' });

  // Sağ üst: akış
  panelCard(ctx, 610, 165, 930, 286, { accent: b });
  pTitle(ctx, 634, 197, 'RESET’TEN main’e · STARTUP AKIŞI', b);
  const flow = [
    ['Reset', 'çekirdek uyanır', a],
    ['MSP yükle', 'vektör[0]', a],
    ['.data kopyala', 'Flash → SRAM', b],
    ['.bss sıfırla', 'SRAM = 0', C.green],
    ['SystemInit', 'FPU · saat', C.violet],
    ['main()', 'sizin kodunuz', C.amber],
  ];
  const activeStep = Math.floor(mod(t * 0.85, flow.length));
  flow.forEach((f, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 634 + col * 306, y = 232 + row * 96;
    flowNode(ctx, x + 136, y + 32, 262, 62, f[0], f[1], { color: f[2], active: i === activeStep, t, size: 13 });
    if (i === 2) { arrow(ctx, x + 272, y + 32, x + 306, y + 32, { color: withAlpha(b, 0.5), lw: 2, head: 8 }); }
    if (i < 2) { arrow(ctx, x + 272, y + 32, x + 300, y + 32, { color: withAlpha(b, 0.5), lw: 2, head: 8 }); }
  });
  progressBar(ctx, 634, 420, 880, 8, mod(t * 0.85, flow.length) / flow.length, { color: a, right: 'adım ' + (activeStep + 1) + ' / 6' });

  // Sağ alt: kopyalama görseli
  panelCard(ctx, 610, 468, 930, 277, { accent: C.green });
  pTitle(ctx, 634, 500, '.data KOPYALAMA & .bss SIFIRLAMA', C.green);
  // Flash kolonu
  text(ctx, 'FLASH', 640, 538, { size: 11, family: 'mono', weight: 700, color: a });
  rr(ctx, 640, 550, 240, 160, 11, 'rgba(255,255,255,0.03)', withAlpha(a, 0.28), 1.2);
  rr(ctx, 650, 560, 220, 44, 8, withAlpha(a, 0.16), withAlpha(a, 0.4), 1.1);
  text(ctx, '.text / .rodata', 662, 587, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(226,237,251,0.84)' });
  const dataFlashY = 612;
  rr(ctx, 650, dataFlashY, 220, 86, 8, withAlpha(b, 0.18), withAlpha(b, 0.55), 1.2);
  text(ctx, '.data başlangıç değerleri (LMA)', 662, dataFlashY + 24, { size: 11, family: 'mono', weight: 600, color: b });
  text(ctx, '_sidata → 0x0800 31C0', 662, dataFlashY + 46, { size: 10.5, family: 'mono', color: 'rgba(214,228,248,0.68)' });
  // SRAM kolonu
  text(ctx, 'SRAM', 990, 538, { size: 11, family: 'mono', weight: 700, color: C.green });
  rr(ctx, 990, 550, 250, 160, 11, 'rgba(255,255,255,0.03)', withAlpha(C.green, 0.3), 1.2);
  rr(ctx, 1000, 560, 230, 52, 8, withAlpha(b, 0.14), withAlpha(b, 0.45), 1.1);
  text(ctx, '.data @ 0x2000 0000', 1012, 583, { size: 11.5, family: 'mono', weight: 600, color: b });
  text(ctx, '_sdata→_edata · 320 B', 1012, 601, { size: 10.2, family: 'mono', color: 'rgba(214,228,248,0.64)' });
  rr(ctx, 1000, 620, 230, 78, 8, withAlpha(C.green, 0.12), withAlpha(C.green, 0.42), 1.1);
  text(ctx, '.bss @ 0x2000 0140', 1012, 644, { size: 11.5, family: 'mono', weight: 600, color: C.green });
  text(ctx, '_sbss→_ebss · 1856 B = 0', 1012, 665, { size: 10.2, family: 'mono', color: 'rgba(214,228,248,0.64)' });
  // Kopyalama okları ve akan baytlar
  flowLine(ctx, 880, 646, 990, 588, b, t, { alpha: 0.7, lw: 2.2 });
  flowDots(ctx, (s) => [lerp(880, 990, s), lerp(646, 588, s)], t, { count: 5, speed: 0.4, color: b, size: 4 });
  text(ctx, 'kopyala', 930, 632, { size: 10, family: 'mono', color: withAlpha(b, 0.85), align: 'center' });
  // Sıfırlama akışı
  flowDots(ctx, (s) => [lerp(1260, 1260, s), lerp(610, 700, s)], t, { count: 4, speed: 0.36, color: C.green, size: 3.4 });
  text(ctx, '0', 1244, 668, { size: 20, family: 'mono', weight: 700, color: withAlpha(C.green, 0.85), align: 'center' });
  text(ctx, '8 bayt', 1350, 684, { size: 11, family: 'mono', color: 'rgba(206,222,246,0.58)' });
  text(ctx, 'MSP başlangıcı = _estack = 0x2002 0000', 640, 728, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(214,228,248,0.72)' });
}

// ===========================================================================
// SAHNE 3 — Linker Script
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Linker Script: Belleği Bir Haritaya Yazmak', 'MEMORY bölgeleri, SECTIONS yerleşimi; .data’nın Flash’taki LMA’sı ile SRAM’daki VMA’sı ayrıdır.', { leadWidth: 560 });

  // Sol: script
  panelCard(ctx, 60, 165, 590, 580, { accent: b });
  pTitle(ctx, 84, 197, 'STM32F446RE_FLASH.ld', b);
  const code = [
    'MEMORY {',
    '  FLASH (rx)  : ORIGIN = 0x08000000, LENGTH = 512K',
    '  RAM   (rwx) : ORIGIN = 0x20000000, LENGTH = 128K',
    '}',
    'SECTIONS {',
    '  .isr_vector : { KEEP(*(.isr_vector)) } >FLASH',
    '  .text : { *(.text*) *(.rodata*) } >FLASH',
    '  _sidata = LOADADDR(.data);',
    '  .data : { _sdata = .; *(.data*) _edata = .; } >RAM AT> FLASH',
    '  .bss  : { _sbss = .; *(.bss*) _ebss = .; } >RAM',
    '  _estack = ORIGIN(RAM) + LENGTH(RAM);',
    '}',
  ];
  const activeLine = Math.floor(mod(t * 0.7, code.length));
  code.forEach((ln, i) => {
    const yy = 226 + i * 41;
    const on = i === activeLine;
    if (on) { rr(ctx, 78, yy - 24, 554, 31, 7, withAlpha(b, 0.14), withAlpha(b, 0.28), 1); }
    text(ctx, String(i + 1).padStart(2, ' '), 90, yy, { size: 10.5, family: 'mono', color: 'rgba(180,200,228,0.35)' });
    let col = 'rgba(222,234,250,0.86)';
    if (/MEMORY|SECTIONS/.test(ln)) col = a;
    if (/FLASH|RAM/.test(ln)) col = b;
    if (/^  \./.test(ln)) col = C.green;
    if (/_sidata|_sdata|_estack/.test(ln)) col = C.violet;
    text(ctx, ln, 122, yy, { size: 12.2, family: 'mono', weight: on ? 700 : 500, color: on ? '#fff' : col });
  });
  rr(ctx, 84, 682, 242, 40, 9, withAlpha(C.violet, 0.12), withAlpha(C.violet, 0.36), 1.1);
  text(ctx, 'AT> FLASH = LMA', 100, 707, { size: 12, family: 'mono', weight: 700, color: C.violet });
  text(ctx, 'çalışma adresi SRAM’de (VMA)', 342, 707, { size: 11.5, fontFamily: 'mono', family: 'mono', color: 'rgba(214,228,248,0.72)' });

  // Sağ üst: bellek haritası
  panelCard(ctx, 680, 165, 860, 360, { accent: a });
  pTitle(ctx, 704, 197, 'YERLEŞİM · FLASH (LMA) → SRAM (VMA)', a);
  // Flash sütunu
  rr(ctx, 704, 214, 350, 286, 12, 'rgba(255,255,255,0.028)', withAlpha(a, 0.28), 1.2);
  text(ctx, 'FLASH 0x08000000 · 512 KB', 720, 238, { size: 11, family: 'mono', weight: 700, color: a });
  const flashSecs = [
    ['.isr_vector', '256 B', '0x08000000', 0.1, C.violet],
    ['.text + .rodata', '12 480 B', '0x08000100', 0.46, a],
    ['.data (kopya)', '320 B', '0x080031C0', 0.18, b],
  ];
  let fy = 250;
  flashSecs.forEach((s, i) => {
    const h = 70 + i * 12;
    rr(ctx, 720, fy, 318, h, 9, withAlpha(s[4], 0.16), withAlpha(s[4], 0.48), 1.2);
    text(ctx, s[0], 732, fy + 24, { size: 12, family: 'mono', weight: 700, color: s[4] });
    text(ctx, s[1], 1026, fy + 24, { size: 11, family: 'mono', color: 'rgba(224,236,250,0.82)', align: 'right' });
    text(ctx, s[2], 732, fy + 45, { size: 10.5, family: 'mono', color: 'rgba(206,222,246,0.58)' });
    fy += h + 6;
  });
  rr(ctx, 720, fy + 4, 318, 42, 9, 'rgba(255,255,255,0.03)', 'rgba(255,255,255,0.08)', 1, 1);
  text(ctx, 'boş Flash', 732, fy + 30, { size: 11, family: 'mono', color: 'rgba(198,216,240,0.45)' });
  text(ctx, '≈ 499 KB boş', 1026, fy + 30, { size: 10.5, family: 'mono', color: 'rgba(198,216,240,0.45)', align: 'right' });

  // SRAM sütunu
  rr(ctx, 1190, 214, 330, 286, 12, 'rgba(255,255,255,0.028)', withAlpha(C.green, 0.28), 1.2);
  text(ctx, 'SRAM 0x20000000 · 128 KB', 1206, 238, { size: 11, family: 'mono', weight: 700, color: C.green });
  const sramSecs = [
    ['.data', '320 B', '0x20000000', b, 74],
    ['.bss', '1 856 B', '0x20000140', C.green, 96],
    ['heap →', 'büyür', '', C.violet, 44],
  ];
  let sy = 250;
  sramSecs.forEach((s, i) => {
    rr(ctx, 1206, sy, 298, s[4], 9, withAlpha(s[3], i === 2 ? 0.07 : 0.16), withAlpha(s[3], i === 2 ? 0.24 : 0.48), 1.2, 1);
    text(ctx, s[0], 1218, sy + 25, { size: 12, family: 'mono', weight: 700, color: s[3] });
    text(ctx, s[1], 1492, sy + 25, { size: 11, family: 'mono', color: 'rgba(224,236,250,0.82)', align: 'right' });
    if (s[2]) text(ctx, s[2], 1218, sy + 46, { size: 10.5, family: 'mono', color: 'rgba(206,222,246,0.58)' });
    sy += s[4] + 6;
  });
  // Stack yukarıdan aşağı
  rr(ctx, 1206, 454, 298, 36, 9, withAlpha(C.sky, 0.12), withAlpha(C.sky, 0.45), 1.2);
  text(ctx, 'stack ↓  _estack = 0x20020000', 1218, 477, { size: 11, family: 'mono', weight: 600, color: C.sky });
  // Kopyalama oku
  flowLine(ctx, 1038, 428, 1206, 286, b, t, { alpha: 0.8, lw: 2.4 });
  flowDots(ctx, (s) => [lerp(1038, 1206, s), lerp(428, 286, s)], t, { count: 4, speed: 0.42, color: b, size: 4, tail: 2 });
  text(ctx, 'startup kopyalar', 1126, 400, { size: 10.5, family: 'mono', weight: 600, color: withAlpha(b, 0.9), align: 'center' });

  // Sağ alt: semboller
  panelCard(ctx, 680, 545, 860, 200, { accent: C.violet });
  pTitle(ctx, 704, 575, 'STARTUP’IN KULLANDIĞI SEMBOLLER', C.violet);
  const syms = [
    ['_sidata', '0x080031C0', 'Flash’taki .data kopyası', b],
    ['_sdata', '0x20000000', 'SRAM .data başı', b],
    ['_edata', '0x20000140', 'SRAM .data sonu', b],
    ['_sbss', '0x20000140', '.bss başı', C.green],
    ['_ebss', '0x20000880', '.bss sonu', C.green],
    ['_estack', '0x20020000', 'başlangıç MSP', C.sky],
  ];
  syms.forEach((s, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 704 + col * 274, y = 592 + row * 68;
    rr(ctx, x, y, 256, 56, 10, withAlpha(s[3], 0.08), withAlpha(s[3], 0.3), 1.1);
    text(ctx, s[0], x + 12, y + 21, { size: 12, family: 'mono', weight: 700, color: s[3] });
    text(ctx, s[1], x + 244, y + 21, { size: 11.5, family: 'mono', weight: 600, color: '#f5f8fd', align: 'right' });
    text(ctx, s[2], x + 12, y + 41, { size: 10.2, family: 'mono', color: 'rgba(206,222,246,0.58)' });
  });
}

// ===========================================================================
// SAHNE 4 — RCC ve GPIO Kayıtları: Kapıları Açmak
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('RCC ve GPIO Kayıtları: Kapıları Açmak', 'Önce RCC_AHB1ENR.GPIOAEN = 1; sonra MODER[11:10] = 01 ve BSRR ile atomik set/reset.', { leadWidth: 560 });

  registerBox(ctx, 60, 165, 900, {
    name: 'RCC_AHB1ENR', addr: '0x4002 3830', accent: a, highlight: 'GPIOAEN', t,
    fields: [
      { name: 'GPIOAEN', bits: 1, color: a, bitsText: '1' },
      { name: 'GPIOBEN', bits: 1, color: C.violet },
      { name: 'GPIOCEN', bits: 1, color: C.violet },
      { name: 'GPIODEN', bits: 1, color: C.violet },
      { name: 'res', bits: 4, color: 'rgba(150,170,198,0.7)' },
      { name: 'DMA1EN', bits: 1, color: C.green },
      { name: 'DMA2EN', bits: 1, color: C.green },
      { name: 'reserved', bits: 22, color: 'rgba(150,170,198,0.6)' },
    ],
    note: 'bit 0 = GPIOAEN: “1” yazılınca GPIOA saat kapısı açılır',
  });
  registerBox(ctx, 60, 322, 900, {
    name: 'GPIOA_MODER', addr: '0x4002 0000', accent: b, highlight: 'PA5', t,
    fields: [
      { name: 'PA0–PA4', bits: 10, color: C.violet },
      { name: 'PA5', bits: 2, color: b, bitsText: '01 = çıkış' },
      { name: 'PA6–PA15', bits: 20, color: C.violet },
    ],
    note: 'her pin 2 bit · 00 giriş · 01 çıkış · 10 alternatif işlev · 11 analog',
  });
  registerBox(ctx, 60, 479, 900, {
    name: 'GPIOA_BSRR', addr: '0x4002 0018', accent: C.green, highlight: Math.sin(t * 2.4) > 0 ? 'BS[15:0]' : 'BR[15:0]', t,
    fields: [
      { name: 'BS[15:0]', bits: 16, color: C.green, bitsText: 'SET · PA5 = bit 5' },
      { name: 'BR[15:0]', bits: 16, color: C.pink, bitsText: 'RESET · PA5 = bit 21' },
    ],
    note: 'tek yazma atomiktir: alt 16 bit set, üst 16 bit reset (yaz-1-etki)',
  });

  // Sağ: pin & LED
  panelCard(ctx, 1010, 165, 530, 520, { accent: b });
  pTitle(ctx, 1034, 197, 'PA5 · ÇIKIŞ PINİ', b);
  // Pin yolu
  const on = Math.sin(t * 3.2) > 0;
  line(ctx, 1070, 300, 1220, 300, { color: withAlpha(a, 0.6), lw: 2.6 });
  text(ctx, 'GPIOA', 1070, 286, { size: 11, family: 'mono', weight: 700, color: a });
  flowDots(ctx, (s) => [lerp(1070, 1220, s), 300], t, { count: 3, speed: 0.5, color: on ? C.green : a, size: 3.6 });
  led(ctx, 1270, 300, 34, on ? 1 : 0, C.green, { label: 'LD2 · PA5', alpha: 1 });
  // Osiloskop: PA5 kare dalga
  panelCard(ctx, 1034, 384, 482, 160, { accent: C.green });
  periphScope(ctx, 1052, 398, 446, 132, t, on);
  // Kayıt değerleri
  const regs = [
    ['AHB1ENR bit0', '1', C.green],
    ['MODER[11:10]', '01', b],
    ['BSRR', on ? '0x00000020' : '0x00200000', on ? C.green : a],
    ['LED durumu', on ? 'YANIYOR' : 'SÖNÜK', on ? C.green : 'rgba(206,222,246,0.6)'],
  ];
  regs.forEach((r, i) => {
    const xx = 1034 + (i % 2) * 244, yy = 562 + Math.floor(i / 2) * 54;
    rr(ctx, xx, yy, 234, 44, 10, 'rgba(255,255,255,0.035)', 'rgba(255,255,255,0.08)', 1);
    text(ctx, r[0], xx + 12, yy + 27, { size: 10.8, family: 'mono', weight: 600, color: 'rgba(206,222,246,0.64)' });
    text(ctx, r[1], xx + 222, yy + 28, { size: 13, family: 'mono', weight: 700, color: r[2], align: 'right' });
  });

  // Alt adım şeridi
  panelCard(ctx, 60, 636, 1480, 108, { accent: C.violet });
  pTitle(ctx, 84, 664, 'KAYIT SEVİYESİ AÇILIŞ SIRASI', C.violet);
  const steps = [
    ['1', 'RCC_AHB1ENR', 'GPIOAEN = 1 — saat kapısı açılır'],
    ['2', 'GPIOA_MODER', 'PA5[11:10] = 01 — genel çıkış'],
    ['3', 'GPIOA_OSPEEDR / PUPDR', 'hız seç · pull yok (00)'],
    ['4', 'GPIOA_BSRR', 'BS5 = 1 yak · BR5 = 1 söndür'],
  ];
  steps.forEach((s, i) => {
    const xx = 84 + i * 360;
    const active = Math.floor(mod(t * 0.8, 4)) === i;
    rr(ctx, xx, 680, 342, 46, 10, active ? withAlpha(C.violet, 0.16) : 'rgba(255,255,255,0.03)', withAlpha(C.violet, active ? 0.55 : 0.18), 1.1);
    circle(ctx, xx + 22, 703, 12, { fill: withAlpha(C.violet, active ? 0.85 : 0.2) });
    text(ctx, s[0], xx + 22, 707, { size: 12, family: 'mono', weight: 700, color: active ? C.ink : C.violet, align: 'center' });
    text(ctx, s[1], xx + 44, 697, { size: 11.5, family: 'mono', weight: 700, color: active ? '#fff' : 'rgba(224,236,250,0.84)' });
    text(ctx, s[2], xx + 44, 715, { size: 10.2, family: 'mono', color: 'rgba(200,218,242,0.58)' });
  });
}

function periphScope(ctx, x, y, w, h, t, on) {
  // küçük kare dalga gösterici
  panel(ctx, x, y, w, h, { fill: 'rgba(5,10,19,0.72)', stroke: withAlpha(C.green, 0.25), r: 12, lw: 1.2 });
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
  for (let i = 1; i < 6; i++) { const xx = x + 14 + ((w - 28) * i) / 6; ctx.beginPath(); ctx.moveTo(xx, y + 12); ctx.lineTo(xx, y + h - 12); ctx.stroke(); }
  ctx.beginPath();
  const x0 = x + 14, gw = w - 28, hi = y + 26, lo = y + h - 26;
  const phase = mod(t * 1.6, 1);
  for (let i = 0; i <= 240; i++) {
    const s = i / 240;
    const v = Math.sin(TAU * (s * 4 - phase)) > 0;
    const px = x0 + gw * s, py = v ? hi : lo;
    if (i === 0) ctx.moveTo(px, py);
    else {
      const prev = Math.sin(TAU * ((s - 1 / 240) * 4 - phase)) > 0;
      if (v !== prev) { ctx.lineTo(px, prev ? hi : lo); ctx.lineTo(px, py); } else ctx.lineTo(px, py);
    }
  }
  ctx.strokeStyle = C.green; ctx.lineWidth = 2.4; ctx.lineJoin = 'round'; ctx.shadowColor = C.green; ctx.shadowBlur = 10;
  ctx.stroke();
  ctx.restore();
  text(ctx, 'PA5 · osiloskop', x + 14, y + 20, { size: 10, family: 'mono', weight: 600, color: withAlpha(C.green, 0.85) });
}

// ===========================================================================
// SAHNE 5 — İlk Blink: Kayıt Seviyesi GPIO
// ===========================================================================
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('İlk Blink: Kayıt Seviyesi GPIO', 'BSRR ile PA5’i set/reset et; gecikme döngüsü kaba bir kare dalga üretir.', { leadWidth: 540 });

  // Sol: kod
  panelCard(ctx, 60, 165, 620, 460, { accent: b });
  pTitle(ctx, 84, 197, 'main.c · KAYIT SEVİYESİ BLINK', b);
  const code = [
    ['#include "stm32f446xx.h"', 'rgba(198,216,240,0.7)'],
    ['int main(void) {', 'rgba(224,236,250,0.9)'],
    ['  RCC->AHB1ENR |= (1u << 0);        // GPIOA saati', C.green],
    ['  GPIOA->MODER &= ~(3u << 10);', 'rgba(224,236,250,0.9)'],
    ['  GPIOA->MODER |=  (1u << 10);      // PA5 çıkış', b],
    ['  GPIOA->PUPDR &= ~(3u << 10);', 'rgba(224,236,250,0.9)'],
    ['  for (;;) {', 'rgba(224,236,250,0.9)'],
    ['    GPIOA->BSRR = (1u << 5);        // LED YAN', C.green],
    ['    delay_kaba();', 'rgba(198,216,240,0.72)'],
    ['    GPIOA->BSRR = (1u << (5+16));   // LED SÖN', a],
    ['    delay_kaba();', 'rgba(198,216,240,0.72)'],
    ['  }', 'rgba(224,236,250,0.9)'],
    ['}', 'rgba(224,236,250,0.9)'],
  ];
  const cycle = Math.floor(mod(t * 2.2, code.length));
  code.forEach((ln, i) => {
    const yy = 230 + i * 27;
    const on = i === cycle || (cycle >= 7 && i === cycle - 7 && false);
    if (on) { rr(ctx, 78, yy - 18, 584, 25, 6, withAlpha(b, 0.13)); }
    text(ctx, ln[0], 92, yy, { size: 11.8, family: 'mono', weight: on ? 700 : 500, color: on ? '#fff' : ln[1] });
  });
  text(ctx, 'Not: gerçek projede gecikme için donanım zamanlayıcısı kullanın (Bölüm 05).', 84, 602, { size: 11, family: 'mono', color: 'rgba(206,222,246,0.55)' });

  // Sağ üst: sinyal yolu + LED
  panelCard(ctx, 710, 165, 830, 300, { accent: a });
  pTitle(ctx, 734, 197, 'GPIOA → PA5 → LD2', a);
  flowNode(ctx, 800, 286, 128, 54, 'RCC', 'GPIOAEN=1', { color: a, active: true, t, size: 12 });
  flowNode(ctx, 980, 286, 144, 54, 'GPIOA', 'MODER=01', { color: b, active: Math.sin(t * 3.1) > 0, t, size: 12 });
  flowLine(ctx, 864, 286, 908, 286, a, t, { alpha: 0.6, lw: 2 });
  flowLine(ctx, 1052, 286, 1160, 286, b, t, { alpha: 0.6, lw: 2 });
  flowDots(ctx, (s) => [lerp(1052, 1160, s), 286], t, { count: 3, speed: 0.55, color: C.green, size: 3.6 });
  const ledOn = Math.sin(t * 3.1) > 0;
  led(ctx, 1230, 286, 42, ledOn ? 1 : 0, C.green, { label: ledOn ? 'PA5 = 1 · YANIYOR' : 'PA5 = 0 · SÖNÜK', alpha: 1 });
  // BSRR yazma darbeleri
  const writes = [
    [ledOn ? 'BSRR = 0x00000020' : 'BSRR = 0x00200000', ledOn ? 'SET' : 'RESET', ledOn ? C.green : a],
  ];
  rr(ctx, 1370, 234, 148, 104, 12, 'rgba(255,255,255,0.035)', 'rgba(255,255,255,0.09)', 1.1);
  text(ctx, 'SON YAZMA', 1384, 258, { size: 9.8, family: 'mono', weight: 600, color: 'rgba(200,218,242,0.55)' });
  text(ctx, writes[0][1], 1384, 288, { size: 22, family: 'display', weight: 700, color: writes[0][2] });
  text(ctx, writes[0][0], 1384, 314, { size: 10.2, family: 'mono', color: 'rgba(214,228,248,0.75)' });
  text(ctx, 'PA5 pininde ölçülen kare dalga', 734, 430, { size: 11.5, family: 'mono', color: 'rgba(206,222,246,0.6)' });
  text(ctx, 'BSRR atomik yazma · kesme güvenli', 1210, 430, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(b, 0.85), align: 'right' });

  // Sağ alt: osiloskop + fotoğraf
  panelCard(ctx, 710, 480, 540, 265, { accent: C.green });
  scope(ctx, 726, 496, 508, 188, [
    { fn: (s, tt) => (Math.sin(TAU * (s * 2.5 - tt * 0.45)) > 0 ? 0.66 : -0.66), color: C.green, lw: 2.6, glow: 10 },
    { fn: (s, tt) => 0.2 * Math.sin(TAU * (s * 19 - tt * 2)), color: withAlpha(a, 0.25), lw: 1.2 },
  ], { accent: C.green, label: 'PA5 · OSİLOSKOP', sub: '16 MHz HSI · kaba gecikme', gridX: 10, gridY: 4, t });
  text(ctx, 'set → bekle → reset → bekle', 742, 724, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(C.green, 0.86) });
  photoCard(ctx, 'img/history/stm32f1.webp', 1266, 480, 274, 265, {
    accent: b, t, badge: 'NUCLEO / BLUE PILL', caption: 'STM32F103C8T6 — Popolon, CC BY-SA 4.0', alignY: 0.5, tint: 0.16,
  });
}

export function renderCh02(E) {
  E.backdrop();
  const fns = [scene1, scene2, scene3, scene4, scene5];
  (fns[E.sceneIndex] || fns[0])(E);
}
