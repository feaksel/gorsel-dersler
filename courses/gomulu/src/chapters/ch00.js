// Bölüm 00 — Gömülü Sistem Nedir? (3 sahne)
import * as D from '../engine/draw.js';
import * as X from '../engine/embed.js';

const { TAU, clamp, lerp, prog, appear, withAlpha, mod, text, tag, panel, line, circle, arrow, roundRect, paragraph, photoCard } = D;
const ease = D.ease;
const { C, ep, pTitle, panelCard, rr, flowLine, flowDots, pulseRings, chip, board, led, scope, digitalLane, stackWords, hexDump, statCard, flowNode, miniPlot, progressBar } = X;

// ===========================================================================
// SAHNE 1 — Enerji Verildiği An
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, W, H, accent: a, accent2: b } = E;
  E.header('Enerji Verildiği An', 'Reset bırakıldığında çekirdek vektör tablosundaki ilk iki kelimeyi okur: MSP ve Reset_Handler.', { leadWidth: 500 });

  // ----- Sol: güç rayı ve reset -----
  panelCard(ctx, 70, 165, 520, 505, { accent: a });
  pTitle(ctx, 94, 197, 'GÜÇ RAYI · VDD', a);
  text(ctx, '3.30 V', 94, 258, { size: 46, family: 'display', weight: 700, color: '#f7faff', ls: -1 });
  const ripple = 0.012 * Math.sin(t * 5.2);
  text(ctx, `ripple ${(ripple * 1000).toFixed(0).padStart(2, '0')} mV`, 94, 286, { size: 12.5, family: 'mono', color: 'rgba(206,222,246,0.62)' });
  scope(ctx, 90, 304, 480, 150, [
    { fn: (s) => 0.36 + 0.045 * Math.sin(TAU * (s * 3 - t * 0.45)) + 0.015 * Math.sin(TAU * (s * 11 + t * 1.3)), color: a, lw: 2.6, glow: 10 },
    { fn: (s) => 0.88 + 0.02 * Math.sin(TAU * (s * 4 - t * 0.5)), color: withAlpha(b, 0.6), lw: 1.6, dash: [4, 5] },
  ], { accent: a, centerLine: false, label: null, gridX: 8, gridY: 4 });
  text(ctx, '3.3 V', 576, 360, { size: 11, family: 'mono', color: withAlpha(b, 0.85), align: 'right' });
  text(ctx, 'VDD', 580, 412, { size: 10.5, family: 'mono', color: withAlpha(a, 0.8), align: 'right' });

  // NRST ve saat izleri
  pTitle(ctx, 94, 490, 'RESET & SAAT', b);
  digitalLane(ctx, 94, 504, 470, 38, (s) => (s > 0.24 ? 1 : 0), { color: a, label: 'NRST', labelW: 66, t });
  digitalLane(ctx, 94, 556, 470, 38, (s, tt) => (s > 0.3 ? (Math.sin(TAU * (s * 10 - tt * 0.8)) > 0 ? 1 : 0) : 0), { color: b, label: 'SYSCLK', labelW: 66, t });
  text(ctx, '16 MHz HSI', 502, 630, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(b, 0.86), align: 'right' });
  text(ctx, 'Reset sonrası varsayılan', 94, 646, { size: 11.5, family: 'mono', color: 'rgba(204,222,246,0.55)' });

  // ----- Merkez: çip -----
  flowLine(ctx, 590, 300, 730, 360, a, t, { alpha: 0.5, lw: 1.8 });
  flowLine(ctx, 590, 560, 730, 480, b, t, { alpha: 0.45, lw: 1.8 });
  flowDots(ctx, (s) => [lerp(590, 730, s), lerp(300, 360, s)], t, { count: 3, speed: 0.28, color: a, size: 3.6 });
  flowDots(ctx, (s) => [lerp(590, 730, s), lerp(560, 480, s)], t, { count: 3, speed: 0.24, color: b, size: 3.6, offset: 0.4 });
  chip(ctx, 860, 415, 240, 240, 'STM32', { color: a, sub: 'F446RE · Cortex-M4F', pins: 10, t, labelSize: 34, alive: true, glow: 24 });
  pulseRings(ctx, 860, 415, 150, t, a, { count: 3, grow: 90, alpha: 0.28, lw: 1.6 });
  const pc = 0x080001a5 + Math.floor(mod(t * 180, 4096)) * 2;
  tag(ctx, 860, 610, `PC = 0x${pc.toString(16).toUpperCase().padStart(8, '0')}`, { color: b, bg: 'rgba(8,14,26,0.9)', border: withAlpha(b, 0.38), size: 13, align: 'center', upper: false, ls: 0.6 });

  // ----- Sağ üst: vektör tablosu -----
  panelCard(ctx, 1100, 165, 430, 250, { accent: b });
  pTitle(ctx, 1124, 197, 'VEKTÖR TABLOSU · FLASH 0x08000000', b);
  const vt = [
    ['0x08000000', '0x20020000', '_estack (MSP)', a],
    ['0x08000004', '0x080001A5', 'Reset_Handler', b],
    ['0x08000008', '0x080002C1', 'NMI_Handler', null],
    ['0x0800000C', '0x080002D1', 'HardFault_Handler', null],
  ];
  const activeRow = Math.floor(mod(t * 0.55, vt.length));
  vt.forEach((r, i) => {
    const yy = 220 + i * 44;
    const on = i === activeRow;
    rr(ctx, 1122, yy, 386, 36, 9, on ? withAlpha(r[3] || b, 0.2) : 'rgba(255,255,255,0.035)', on ? withAlpha(r[3] || b, 0.55) : 'rgba(255,255,255,0.07)', 1.2);
    text(ctx, r[0], 1134, yy + 23, { size: 11.5, family: 'mono', weight: 600, color: on ? '#fff' : 'rgba(206,222,246,0.62)' });
    text(ctx, r[1], 1252, yy + 23, { size: 11.5, family: 'mono', weight: 600, color: on ? (r[3] || b) : 'rgba(206,222,246,0.55)' });
    text(ctx, r[2], 1496, yy + 23, { size: 10.5, family: 'mono', weight: 600, color: on ? '#f5f8fd' : 'rgba(206,222,246,0.45)', align: 'right' });
    if (on) circle(ctx, 1128, yy + 18, 3.2, { fill: withAlpha(r[3] || b, 0.95) });
  });

  // ----- Sağ alt: gerçek fotoğraf -----
  photoCard(ctx, 'img/history/breadboard.webp', 1100, 432, 430, 200, {
    accent: a, t, badge: 'GERÇEK DONANIM', caption: 'Ekmek tahtası devresi — Toluaj, CC BY-SA 3.0', alignY: 0.45, tint: 0.18,
  });
  text(ctx, 'Enerji verildiği an donanımın ilk okuduğu iki kelime:', 1100, 668, { size: 12.5, family: 'body', color: 'rgba(214,228,248,0.66)' });
  text(ctx, 'MSP = 0x20020000  ·  Reset vektörü = 0x080001A5', 1100, 692, { size: 12.5, family: 'mono', weight: 600, color: b });

  // ----- Alt telemetri -----
  const cards = [
    ['BESLEME', '3.30 V', 'VDD · ripple < 15 mV', a],
    ['ÇEKİRDEK SAATİ', '16 MHz', 'HSI · reset varsayılanı', b],
    ['İLK OKUMA', '0x08000000', 'MSP + Reset_Handler', C.violet],
    ['SONRAKİ ADIM', 'Reset_Handler', '.data kopya · .bss sıfırla', C.green],
  ];
  cards.forEach((c, i) => statCard(ctx, 70 + i * 356, 688, 338, 64, c[0], c[1], c[2], { color: c[3], alpha: 0.72 + 0.28 * ep(u, i * 0.08, i * 0.08 + 0.15), valueSize: 20, active: i === activeRow % 4, t }));
}

// ===========================================================================
// SAHNE 2 — Mikrodenetleyici mi, Bilgisayar mı?
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header("Mikrodenetleyici mi, Bilgisayar mı?", 'Bilgisayar hızla doğru sonucu arar; gömülü sistem doğru sonucu tam zamanında üretir.', { leadWidth: 520 });

  // ----- Sol: masaüstü PC -----
  panelCard(ctx, 60, 165, 560, 300, { accent: C.sky });
  pTitle(ctx, 84, 197, 'MASAÜSTÜ BİLGİSAYAR · AYRI BİLEŞENLER', C.sky);
  const pcBlocks = [
    { x: 90, y: 225, w: 150, h: 70, l: 'CPU', s: 'çekirdek + önbellek', c: C.sky },
    { x: 270, y: 225, w: 150, h: 70, l: 'RAM', s: 'harici DDR', c: C.sky },
    { x: 450, y: 225, w: 145, h: 70, l: 'SSD', s: 'depolama', c: C.sky },
    { x: 90, y: 340, w: 150, h: 70, l: 'GPU', s: 'grafik', c: C.violet },
    { x: 270, y: 340, w: 150, h: 70, l: 'PCIe / USB', s: 'genişletme', c: C.violet },
    { x: 450, y: 340, w: 145, h: 70, l: 'İşletim sistemi', s: 'zamanlayıcı, sürücüler', c: C.amber },
  ];
  pcBlocks.forEach((bl, i) => flowNode(ctx, bl.x + bl.w / 2, bl.y + bl.h / 2, bl.w, bl.h, bl.l, bl.s, { color: bl.c, size: 13, active: Math.floor(mod(t * 0.5 + i * 0.2, 6)) === i, t }));
  // Veri yolu
  flowLine(ctx, 90, 315, 595, 315, C.sky, t, { alpha: 0.55, lw: 2 });
  flowLine(ctx, 90, 430, 595, 430, C.sky, t, { alpha: 0.4, lw: 2 });
  flowDots(ctx, (s) => [90 + 505 * s, 315], t, { count: 5, speed: 0.3, color: C.sky, size: 3.4 });
  text(ctx, 'OS zamanlaması + önbellek + DDR gecikmesi → belirsiz tepki', 84, 446, { size: 11.5, family: 'mono', color: 'rgba(204,222,246,0.58)' });

  // ----- Sağ: MCU -----
  panelCard(ctx, 980, 165, 560, 300, { accent: a });
  pTitle(ctx, 1004, 197, 'MİKRODENETLEYİCİ · TEK YONGA', a);
  rr(ctx, 1012, 216, 496, 214, 16, 'rgba(9,15,28,0.88)', withAlpha(a, 0.45), 1.6);
  const inner = [
    { x: 1030, y: 238, w: 140, h: 76, l: 'CORTEX-M4F', s: 'çekirdek', c: a },
    { x: 1190, y: 238, w: 140, h: 76, l: 'FLASH', s: '512 KB', c: b },
    { x: 1350, y: 238, w: 140, h: 76, l: 'SRAM', s: '128 KB', c: b },
    { x: 1030, y: 336, w: 140, h: 76, l: 'TIMERS', s: 'PWM · capture', c: C.green },
    { x: 1190, y: 336, w: 140, h: 76, l: 'ADC / DAC', s: 'analog', c: C.violet },
    { x: 1350, y: 336, w: 140, h: 76, l: 'GPIO · UART · SPI', s: 'çevre birimleri', c: C.green },
  ];
  inner.forEach((bl, i) => {
    rr(ctx, bl.x, bl.y, bl.w, bl.h, 10, withAlpha(bl.c, 0.12), withAlpha(bl.c, 0.42), 1.2);
    text(ctx, bl.l, bl.x + bl.w / 2, bl.y + 31, { size: 12.5, family: 'mono', weight: 700, color: '#f5f8fd', align: 'center' });
    text(ctx, bl.s, bl.x + bl.w / 2, bl.y + 52, { size: 10.5, family: 'mono', color: withAlpha(bl.c, 0.88), align: 'center' });
  });
  // İç veri yolu
  flowLine(ctx, 1040, 324, 1480, 324, b, t, { alpha: 0.45, lw: 2 });
  flowDots(ctx, (s) => [1040 + 440 * s, 324], t, { count: 4, speed: 0.35, color: b, size: 3.2 });
  text(ctx, 'Flash, SRAM ve çevre birimleri aynı çipte → kısa, ölçülebilir gecikme', 1004, 450, { size: 11.5, family: 'mono', color: 'rgba(204,222,246,0.58)' });

  // ----- Orta VS -----
  const vsPulse = 1 + 0.05 * Math.sin(t * 3);
  circle(ctx, 800, 315, 46 * vsPulse, { fill: 'rgba(8,13,24,0.94)', stroke: withAlpha(b, 0.6), lw: 2 });
  pulseRings(ctx, 800, 315, 48, t, b, { count: 3, grow: 44, alpha: 0.3, lw: 1.6 });
  text(ctx, 'VS', 800, 323, { size: 24, family: 'display', weight: 700, color: '#fff', align: 'center' });

  // ----- Alt sol: karşılaştırma barları -----
  panelCard(ctx, 60, 492, 700, 248, { accent: a });
  pTitle(ctx, 84, 524, 'MÜHENDİSLİK DENGE CETVELİ', a);
  const rows = [
    ['Gecikme determinizmi', 0.92, 0.34, a],
    ['Enerji verimliliği', 0.88, 0.28, b],
    ['Kart alanı & maliyet', 0.9, 0.24, C.green],
    ['Ham hesap gücü', 0.3, 0.88, C.sky],
  ];
  rows.forEach((r, i) => {
    const yy = 552 + i * 44;
    const grow = ep(u, 0.05 + i * 0.05, 0.3 + i * 0.05);
    text(ctx, r[0], 84, yy + 4, { size: 12.5, family: 'mono', weight: 600, color: 'rgba(224,236,250,0.82)' });
    rr(ctx, 300, yy - 8, 270, 12, 6, 'rgba(255,255,255,0.07)');
    rr(ctx, 300, yy - 8, 270 * r[1] * grow, 12, 6, withAlpha(r[3], 0.88));
    rr(ctx, 588, yy - 8, 148, 12, 6, 'rgba(255,255,255,0.07)');
    rr(ctx, 588, yy - 8, Math.max(4, 148 * r[2] * grow), 12, 6, withAlpha(C.sky, 0.8));
    text(ctx, `MCU %${Math.round(r[1] * 100)}`, 300, yy - 14, { size: 9.5, family: 'mono', color: withAlpha(r[3], 0.8) });
    text(ctx, i === 3 ? 'PC üstün' : 'MCU üstün', 736, yy - 14, { size: 9.5, family: 'mono', color: i === 3 ? withAlpha(C.sky, 0.85) : withAlpha(r[3], 0.8), align: 'right' });
  });
  // Legend
  circle(ctx, 304, 724, 4, { fill: a }); text(ctx, 'MCU', 314, 728, { size: 10.5, family: 'mono', color: 'rgba(214,228,248,0.7)' });
  circle(ctx, 592, 724, 4, { fill: C.sky }); text(ctx, 'Masaüstü bilgisayar', 602, 728, { size: 10.5, family: 'mono', color: 'rgba(214,228,248,0.7)' });

  // ----- Alt sağ: kritik fark kartları -----
  panelCard(ctx, 780, 492, 760, 248, { accent: b });
  pTitle(ctx, 804, 524, 'NEDEN DETERMİNİZM?', b);
  const facts = [
    ['Tepki süresi', 'ns – µs', 'kesme gecikmesi ölçülebilir ve tekrarlanabilir', a],
    ['Uyku tüketimi', 'µA altı', 'kullanılmayan çevre birimlerinin saati kapatılır', b],
    ['Başlatma', 'milisaniye', 'işletim sistemi yükleme yok; doğrudan vektör tablosu', C.green],
    ['BOM', 'tek çip', 'harici RAM/SSD/regülatör derdi yok', C.violet],
  ];
  facts.forEach((f, i) => {
    const yy = 548 + i * 44;
    const on = Math.floor(mod(t * 0.45, 4)) === i;
    rr(ctx, 804, yy, 712, 36, 10, on ? withAlpha(f[3], 0.14) : 'rgba(255,255,255,0.028)', on ? withAlpha(f[3], 0.5) : 'rgba(255,255,255,0.07)', 1.1);
    text(ctx, f[0], 820, yy + 23, { size: 12.5, family: 'mono', weight: 700, color: withAlpha(f[3], 0.92) });
    text(ctx, f[1], 960, yy + 23, { size: 13, family: 'mono', weight: 700, color: '#f5f8fd' });
    text(ctx, f[2], 1080, yy + 23, { size: 11.8, family: 'body', color: 'rgba(214,228,248,0.72)' });
  });
}

// ===========================================================================
// SAHNE 3 — Gömülü Dünyanın Haritası
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Gömülü Dünyanın Haritası', "Çamaşır makinesinden uçuş kontrolcüsüne: sınırlı kaynakla gerçek zamanlı görev.", { leadWidth: 520 });

  // ----- Sol: kısıt kartları -----
  const cons = [
    ['GERÇEK ZAMAN', 'deadline her koşulda tutulmalı', 'son teslim süresi', a, 'T'],
    ['ENERJİ', 'pil yıllarca dayanmalı', 'µA düzeyinde uyku', b, 'E'],
    ['BELLEK', 'Flash + SRAM sınırlı', '512 KB / 128 KB', C.violet, 'B'],
  ];
  cons.forEach((c, i) => {
    const yy = 165 + i * 164;
    panelCard(ctx, 60, yy, 350, 150, { accent: c[3] });
    circle(ctx, 102, yy + 44, 22, { fill: withAlpha(c[3], 0.16), stroke: withAlpha(c[3], 0.5), lw: 1.5 });
    text(ctx, c[4], 102, yy + 51, { size: 19, family: 'display', weight: 700, color: c[3], align: 'center' });
    text(ctx, c[0], 136, yy + 38, { size: 14, family: 'mono', weight: 700, color: c[3], ls: 1 });
    text(ctx, c[1], 136, yy + 60, { size: 11.8, family: 'body', color: 'rgba(214,228,248,0.72)' });
    text(ctx, c[2], 84, yy + 102, { size: 15, family: 'mono', weight: 600, color: '#f3f7fd' });
    // Animasyon çubuğu
    const p = 0.55 + 0.4 * Math.sin(t * 1.4 + i * 1.7);
    rr(ctx, 84, yy + 120, 300, 6, 3, 'rgba(255,255,255,0.08)');
    rr(ctx, 84, yy + 120, 300 * clamp(p, 0.15, 0.98), 6, 3, withAlpha(c[3], 0.85));
  });

  // ----- Orta: uygulama haritası -----
  const cx = 830, cy = 440;
  // Yörünge halkaları
  [150, 245].forEach((r, i) => {
    ctx.save();
    ctx.strokeStyle = withAlpha(i ? b : a, 0.2);
    ctx.lineWidth = 1.4;
    ctx.setLineDash(i ? [4, 10] : []);
    ctx.beginPath(); ctx.ellipse(cx, cy, r * 1.32, r, -0.12, 0, TAU); ctx.stroke();
    ctx.restore();
  });
  chip(ctx, cx, cy, 132, 132, 'MCU', { color: a, sub: 'gerçek zaman', pins: 7, t, labelSize: 22, glow: 20 });
  const apps = [
    { ang: -2.55, l: 'MOTOR', s: 'PWM · PID', c: a },
    { ang: -1.35, l: 'SENSÖR', s: 'ADC · I²C', c: b },
    { ang: -0.35, l: 'İHA', s: 'IMU · kontrol', c: C.sky },
    { ang: 0.55, l: 'AKILLI KART', s: 'güvenli öğe', c: C.violet },
    { ang: 1.75, l: 'OTOMOTİV', s: 'CAN · güvenlik', c: C.green },
    { ang: 2.85, l: 'GİYİLEBİLİR', s: 'düşük güç', c: C.amber },
  ];
  apps.forEach((ap, i) => {
    const px = cx + Math.cos(ap.ang) * 288 * 0.95;
    const py = cy + Math.sin(ap.ang) * 210;
    const active = Math.floor(mod(t * 0.4 + i * 0.17, apps.length)) === i;
    // Bağlantı
    flowLine(ctx, cx + Math.cos(ap.ang) * 72, cy + Math.sin(ap.ang) * 72, px, py, ap.c, t, { alpha: 0.35, lw: 1.6, dash: [4, 7] });
    flowDots(ctx, (s) => [lerp(cx + Math.cos(ap.ang) * 72, px, s), lerp(cy + Math.sin(ap.ang) * 72, py, s)], t, { count: 2, speed: 0.3, color: ap.c, size: 3.2, offset: i * 0.13 });
    flowNode(ctx, px, py, 138, 56, ap.l, ap.s, { color: ap.c, active, t, size: 12.5 });
    if (active) pulseRings(ctx, px, py, 34, t, ap.c, { count: 2, grow: 30, alpha: 0.3, lw: 1.4 });
  });
  text(ctx, 'tek çekirdek · altı uygulama alanı · ortak kısıt: zamanında doğru sonuç', cx, 706, { size: 12, family: 'mono', color: 'rgba(206,222,246,0.62)', align: 'center' });

  // ----- Sağ: gerçek fotoğraflar -----
  photoCard(ctx, 'img/history/agc.webp', 1160, 165, 380, 218, {
    accent: b, t, badge: '1969 · AGC', caption: 'Apollo Guidance Computer — Autopilot, CC BY-SA 3.0', alignY: 0.42, tint: 0.16,
  });
  photoCard(ctx, 'img/history/robot-arm.webp', 1160, 400, 380, 218, {
    accent: a, t, badge: 'SAHA · GERÇEK ZAMAN', caption: 'Endüstriyel robot kolu — S211897polito, CC BY-SA 3.0', alignY: 0.5, tint: 0.16,
  });
  panelCard(ctx, 1160, 634, 380, 106, { accent: C.violet });
  pTitle(ctx, 1180, 662, 'GÖMÜLÜ TANIM', C.violet);
  paragraph(ctx, 'Görünmeyen bir bilgisayar; belirli bir görevi sınırlı kaynakla, gerçek zamanlı ve güvenilir biçimde yerine getirir.', 1180, 686, 340, { size: 12.8, lh: 1.5, color: 'rgba(218,231,247,0.8)', maxLines: 3 });
}

export function renderCh00(E) {
  E.backdrop();
  const fns = [scene1, scene2, scene3];
  (fns[E.sceneIndex] || fns[0])(E);
}
