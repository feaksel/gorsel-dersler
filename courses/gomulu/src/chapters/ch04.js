// Bölüm 04 — Kesmeler ve Olaylar (4 sahne)
import * as D from '../engine/draw.js';
import * as X from '../engine/embed.js';

const { TAU, clamp, lerp, prog, appear, withAlpha, mod, text, tag, panel, line, circle, arrow, roundRect, paragraph } = D;
const ease = D.ease;
const { C, ep, pTitle, panelCard, rr, flowLine, flowDots, pulseRings, bitsRow, registerBox, chip, scope, digitalLane, stackWords, flowNode, statCard, progressBar, led } = X;

function ganttRow(ctx, x, y, w, h, label, color, blocks, opts = {}) {
  const { labelW = 150, t = 0, cursorS = null } = opts;
  text(ctx, label, x, y + h / 2 + 1, { size: 11.8, family: 'mono', weight: 700, color: withAlpha(color, 0.95), baseline: 'middle' });
  rr(ctx, x + labelW, y, w - labelW, h, 7, 'rgba(255,255,255,0.035)', 'rgba(255,255,255,0.06)', 1);
  const trackX = x + labelW, trackW = w - labelW;
  blocks.forEach((b) => {
    const bx = trackX + b.a * trackW, bw = Math.max(3, (b.b - b.a) * trackW);
    rr(ctx, bx, y + 3, bw, h - 6, 6, withAlpha(b.c || color, b.pending ? 0.14 : 0.82), withAlpha(b.c || color, 0.9), 1, 1);
    if (b.pending) {
      for (let k = 0; k < bw; k += 8) {
        line(ctx, bx + k, y + h - 4, Math.min(bx + bw, bx + k + (h - 8)), y + 4, { color: withAlpha(b.c || color, 0.5), lw: 1.2 });
      }
    }
    if (b.l && bw > 30) text(ctx, b.l, bx + 7, y + h / 2 + 1, { size: 10, family: 'mono', weight: 700, color: b.pending ? (b.c || color) : C.ink, baseline: 'middle' });
  });
  if (cursorS != null) {
    const cx = trackX + clamp(cursorS, 0, 1) * trackW;
    line(ctx, cx, y - 5, cx, y + h + 5, { color: '#ffffff', lw: 1.6, alpha: 0.75 });
    circle(ctx, cx, y - 5, 3.2, { fill: '#fff' });
  }
}

// ===========================================================================
// SAHNE 1 — Kesme Nedir? Anlık Müdahale
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Kesme Nedir? Anlık Müdahale', 'Yoklama (polling) işlemciyi meşgul eder; kesme, olayı donanımda yakalayıp anında işleyiciye atlar.', { leadWidth: 540 });

  // Sol: polling
  panelCard(ctx, 60, 165, 720, 300, { accent: C.sky });
  pTitle(ctx, 84, 197, 'YOKLAMA · POLLING', C.sky);
  stopwatchTimeline(ctx, 84, 224, 650, 120, t, false, C.sky);
  text(ctx, 'olay', 448, 366, { size: 10.5, family: 'mono', weight: 600, color: C.amber });
  text(ctx, 'algılandı: +180 ms', 606, 392, { size: 12, family: 'mono', weight: 700, color: C.red, align: 'right' });
  text(ctx, 'Döngü olayı fark edene kadar geçen süre işleyici uzunluğuna bağlı; işlemci sürekli meşgul.', 84, 424, { size: 11.5, fontFamily: 'mono', family: 'mono', color: 'rgba(206,222,246,0.62)' });
  rr(ctx, 84, 438, 660, 12, 6, 'rgba(255,255,255,0.07)');
  rr(ctx, 84, 438, 660 * 0.78, 12, 6, withAlpha(C.red, 0.7));
  text(ctx, 'boşa harcanan işlemci: ~%78', 96, 434, { size: 10, family: 'mono', weight: 600, color: 'rgba(255,180,190,0.85)' });

  // Sağ: kesme
  panelCard(ctx, 800, 165, 740, 300, { accent: a });
  pTitle(ctx, 824, 197, 'KESME · INTERRUPT', a);
  interruptTimeline(ctx, 824, 224, 670, 120, t, a, b);
  text(ctx, 'gecikme ≈ 1–2 µs', 1494, 392, { size: 12, family: 'mono', weight: 700, color: C.green, align: 'right' });
  text(ctx, 'Olay donanımı keser; çekirdek bağlamı saklar, kısa ISR çalışır ve kaldığı yere döner.', 824, 424, { size: 11.5, family: 'mono', color: 'rgba(206,222,246,0.62)' });
  rr(ctx, 824, 438, 680, 12, 6, 'rgba(255,255,255,0.07)');
  rr(ctx, 824, 438, 680 * 0.08, 12, 6, withAlpha(C.green, 0.8));
  text(ctx, 'işlemci boşta uyuyabilir (WFI)', 836, 434, { size: 10, family: 'mono', weight: 600, color: withAlpha(C.green, 0.9) });

  // Alt sol: gecikme şelalesi
  panelCard(ctx, 60, 485, 720, 265, { accent: b });
  pTitle(ctx, 84, 517, 'KESME GECİKMESİ BÜTÇESİ', b);
  const segs = [
    ['olay senkronu', 0.1, C.sky],
    ['donanım girişi · 12 çevrim', 0.22, a],
    ['yığınlama + Flash WS', 0.28, b],
    ['bekleme (uzun ISR)', 0.4, C.violet],
  ];
  let sx = 84;
  const totalW = 672;
  segs.forEach((s, i) => {
    const sw = totalW * s[1];
    const active = Math.floor(mod(t * 0.8, 4)) === i;
    rr(ctx, sx, 544, sw - 4, 44, 8, withAlpha(s[2], active ? 0.85 : 0.3), withAlpha(s[2], 0.8), 1.1);
    text(ctx, s[0], sx + (sw - 4) / 2, 571, { size: 10, family: 'mono', weight: 700, color: active ? C.ink : '#f2f7fd', align: 'center' });
    sx += sw;
  });
  const lat = (0.35 + 0.08 * Math.sin(t * 1.4)).toFixed(2);
  text(ctx, `ölçülen gecikme: ${lat} µs`, 84, 632, { size: 21, family: 'display', weight: 600, color: '#f6f9fe' });
  text(ctx, '180 MHz’de 12 çevrim = 66,7 ns; ölçülen süre yığın + Flash + öncelik maskesini içerir.', 84, 662, { size: 11.5, family: 'body', color: 'rgba(214,228,248,0.72)' });
  rr(ctx, 84, 682, 672, 44, 10, 'rgba(255,255,255,0.035)', 'rgba(255,255,255,0.08)', 1.1);
  text(ctx, 'DWT_CYCCNT · işleyici giriş/çıkışında GPIO işaretle → osiloskop', 100, 709, { size: 11.2, family: 'mono', weight: 600, color: withAlpha(b, 0.9) });

  // Alt sağ: akış
  panelCard(ctx, 800, 485, 740, 265, { accent: C.green });
  pTitle(ctx, 824, 517, 'KESME AKIŞI', C.green);
  const steps = [
    ['OLAY', 'kenar / RXNE', C.amber],
    ['NVIC', 'bekleyen bit', a],
    ['YIĞINLA', '8 kelime', b],
    ['ISR', 'kısa iş', C.green],
    ['GERİ DÖN', 'EXC_RETURN', C.violet],
  ];
  const act = Math.floor(mod(t * 1.3, steps.length));
  steps.forEach((s, i) => {
    const x = 830 + i * 138;
    flowNode(ctx, x + 60, 576, 120, 58, s[0], s[1], { color: s[2], active: i === act, t, size: 11.5 });
    if (i < steps.length - 1) flowDots(ctx, (s2) => [lerp(x + 120, x + 138, s2), 576], t, { count: 1, speed: 0.7, color: s[2], size: 3, offset: i * 0.15 });
  });
  flowLine(ctx, 900, 610, 900, 660, C.violet, t, { alpha: 0.5, lw: 1.8 });
  line(ctx, 900, 660, 1420, 660, { color: withAlpha(C.violet, 0.4), lw: 1.8 });
  text(ctx, 'ana döngü kaldığı yerden devam eder', 1160, 688, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(214,228,248,0.72)', align: 'center' });
  circle(ctx, 1420, 660, 4, { fill: withAlpha(C.violet, 0.9) });
  text(ctx, 'Kesme = donanımın “şimdi!” diyebilme yeteneği', 824, 726, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(C.green, 0.85) });
}

function stopwatchTimeline(ctx, x, y, w, h, t, active, color) {
  // ana döngü blokları + olayın geç fark edilmesi
  const blocks = 4, bw = w / blocks;
  for (let i = 0; i < blocks; i++) {
    rr(ctx, x + i * bw + 3, y, bw - 6, 52, 8, withAlpha(color, 0.16), withAlpha(color, 0.36), 1.2);
    text(ctx, `döngü ${i + 1}`, x + i * bw + bw / 2, y + 30, { size: 11, family: 'mono', weight: 600, color: 'rgba(220,234,250,0.78)', align: 'center' });
  }
  // olay noktası
  const ex = x + w * 0.42;
  line(ctx, ex, y - 14, ex, y + 116, { color: C.amber, lw: 2.2, dash: [5, 5] });
  circle(ctx, ex, y + 60, 6, { fill: C.amber });
  text(ctx, 'OLAY', ex, y - 20, { size: 11, family: 'mono', weight: 700, color: C.amber, align: 'center' });
  // algılama noktası (sonraki döngü başı)
  const dx = x + w * 0.74;
  line(ctx, dx, y + 58, dx, y + 116, { color: C.red, lw: 2 });
  braceH(ctx, ex, dx, y + 84, C.red, '+180 ms gecikme');
  // tarama imleci
  const cur = x + mod(t * 0.14, 1) * w;
  circle(ctx, cur, y + 66, 4, { fill: '#fff' });
  line(ctx, cur, y + 66, cur, y + 104, { color: withAlpha('#fff', 0.4), lw: 1.4 });
}

function interruptTimeline(ctx, x, y, w, h, t, a, b) {
  const ey = y + 26;
  // main loop uzun blok
  const ex = x + w * 0.42;
  rr(ctx, x, y, w, 52, 8, withAlpha(b, 0.14), withAlpha(b, 0.34), 1.2);
  text(ctx, 'ana döngü', x + 12, y + 30, { size: 11, family: 'mono', weight: 600, color: 'rgba(220,234,250,0.78)' });
  // ISR bloğu olaydan hemen sonra
  rr(ctx, ex + 4, y, 82, 52, 8, withAlpha(a, 0.85), '#fff', 1.2);
  text(ctx, 'ISR', ex + 45, y + 30, { size: 12.5, family: 'mono', weight: 700, color: C.ink, align: 'center' });
  // main devam
  text(ctx, '…', ex + 104, y + 32, { size: 16, family: 'mono', color: 'rgba(220,234,250,0.7)' });
  line(ctx, ex, y - 14, ex, y + 116, { color: C.amber, lw: 2.2, dash: [5, 5] });
  circle(ctx, ex, y + 62, 6, { fill: C.amber });
  text(ctx, 'OLAY', ex, y - 20, { size: 11, family: 'mono', weight: 700, color: C.amber, align: 'center' });
  braceH(ctx, ex, ex + 6, y + 84, C.green, '≈ µs');
  pulseRings(ctx, ex, y + 62, 8, t, C.amber, { count: 2, grow: 26, alpha: 0.4, lw: 1.4 });
  const cur = x + mod(t * 0.14 + 0.2, 1) * w;
  circle(ctx, cur, y + 66, 4, { fill: '#fff' });
  line(ctx, cur, y + 66, cur, y + 104, { color: withAlpha('#fff', 0.4), lw: 1.4 });
}

function braceH(ctx, x1, x2, y, color, label) {
  const mid = (x1 + x2) / 2;
  line(ctx, x1, y, x2, y, { color, lw: 1.6 });
  line(ctx, x1, y - 5, x1, y + 5, { color, lw: 1.6 });
  line(ctx, x2, y - 5, x2, y + 5, { color, lw: 1.6 });
  text(ctx, label, mid, y + 20, { size: 11, family: 'mono', weight: 700, color, align: 'center' });
}

// ===========================================================================
// SAHNE 2 — NVIC: Öncelik, Preemption ve Alt Öncelik
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('NVIC: Öncelik, Preemption ve Alt Öncelik', 'Küçük değer yüksek öncelik; yüksek grup önceliği düşük işleyiciyi keser, alt öncelik yalnızca sıra belirler.', { leadWidth: 560 });

  // Üst: Gantt
  panelCard(ctx, 60, 165, 1480, 320, { accent: a });
  pTitle(ctx, 84, 197, 'ÖNCELİKLİ KESME ZAMAN ÇİZELGESİ · PRIGROUP = 5 (2 grup + 2 alt)', a);
  const gx = 84, gw = 1432;
  const cursor = mod(t * 0.085, 1);
  // zaman ekseni
  for (let i = 0; i <= 10; i++) {
    const xx = gx + 150 + ((gw - 150) * i) / 10;
    line(ctx, xx, 214, xx, 452, { color: 'rgba(255,255,255,0.045)', lw: 1 });
    text(ctx, `${i * 10} µs`, xx, 470, { size: 9.2, family: 'mono', color: 'rgba(196,214,240,0.4)', align: 'center' });
  }
  ganttRow(ctx, gx, 224, gw, 32, 'Ana döngü', C.soft, [{ a: 0.0, b: 1.0, c: 'rgba(180,200,228,0.35)' }], { cursorS: cursor });
  ganttRow(ctx, gx, 264, gw, 40, 'IRQ B · 0x80', b, [
    { a: 0.12, b: 0.3, l: 'B' }, { a: 0.46, b: 0.62, l: 'B kaldı' },
  ], { cursorS: cursor });
  ganttRow(ctx, gx, 312, gw, 40, 'IRQ A · 0x40', a, [
    { a: 0.3, b: 0.46, l: 'A · preemption' },
  ], { cursorS: cursor });
  ganttRow(ctx, gx, 360, gw, 40, 'IRQ C · 0xC0', C.sky, [
    { a: 0.34, b: 0.64, c: C.sky, pending: true, l: 'C bekliyor (pending)' },
    { a: 0.64, b: 0.78, c: C.sky, l: 'C · tail-chaining' },
  ], { cursorS: cursor });
  ganttRow(ctx, gx, 408, gw, 34, 'NVIC_ISPR0', C.violet, [
    { a: 0.34, b: 0.64, c: C.sky, pending: true, l: 'bit 2 = 1 (C pending)' },
  ], { cursorS: cursor });
  text(ctx, 'A gelince B kesilir; C düşük öncelikli olduğu için A ve B bitene kadar bekler.', 100, 440, { size: 11.5, fontFamily: 'mono', family: 'mono', color: 'rgba(206,222,246,0.62)' });
  text(ctx, 'zaman →', 1500, 470, { size: 9.5, family: 'mono', color: 'rgba(196,214,240,0.45)', align: 'right' });

  // Alt sol: IPR
  registerBox(ctx, 60, 505, 760, {
    name: 'NVIC_IPR0..3', addr: '0xE000 E400', accent: b, highlight: ['IRQ0', 'IRQ6', 'IRQ28', 'IRQ40'][Math.floor(mod(t * 0.8, 4))], t,
    fields: [
      { name: 'IRQ0', bits: 8, color: a, bitsText: '0x40 · grup 1' },
      { name: 'IRQ6', bits: 8, color: b, bitsText: '0x80 · grup 2' },
      { name: 'IRQ28', bits: 8, color: C.green, bitsText: '0xC0 · grup 3' },
      { name: 'IRQ40', bits: 8, color: C.sky, bitsText: '0x20 · grup 0' },
    ],
    note: 'üst 4 bit öncelik (STM32F4: __NVIC_PRIO_BITS = 4) · 0 en yüksek öncelik',
  });
  // Alt sol alt: ISER/ISPR canlı
  panelCard(ctx, 60, 632, 760, 112, { accent: C.green });
  pTitle(ctx, 84, 660, 'ETKİNLEŞTİRME & BEKLEYEN BİTLER', C.green);
  const iser = new Array(16).fill(0); [0, 6, 28 % 16, 8].forEach((v) => (iser[v] = 1));
  bitsRow(ctx, 84, 674, 330, 24, { bits: iser, labels: [], highlight: [0, 6, 8], t, size: 8.5, activeColor: C.green });
  text(ctx, 'ISER0', 426, 692, { size: 10, family: 'mono', weight: 700, color: C.green });
  const pendingBits = new Array(16).fill(0);
  const cPending = cursor > 0.34 && cursor < 0.64;
  if (cPending) pendingBits[2] = 1;
  bitsRow(ctx, 500, 674, 300, 24, { bits: pendingBits, labels: [], highlight: cPending ? [2] : [], t, size: 8.5, activeColor: C.sky });
  text(ctx, 'ISPR0 · bit2 = C', 812, 692, { size: 10, family: 'mono', weight: 700, color: C.sky });

  // Alt sağ: öncelik gruplama
  panelCard(ctx, 850, 505, 690, 239, { accent: C.violet });
  pTitle(ctx, 874, 537, 'PRIGROUP · 4 BİTİ NASIL BÖLER?', C.violet);
  const g = Math.floor(mod(t * 0.32, 5)); // grup bit sayısı 0..4
  const prigroup = 7 - g;
  text(ctx, `PRIGROUP = ${prigroup}`, 904, 578, { size: 20, family: 'display', weight: 600, color: '#f5f8fd' });
  text(ctx, `grup (preemption): ${g} bit · ${1 << g} düzey`, 1160, 574, { size: 12, family: 'mono', weight: 600, color: a });
  text(ctx, `alt öncelik: ${4 - g} bit · ${1 << (4 - g)} düzey`, 1220, 598, { size: 11.5, family: 'mono', weight: 600, color: b });
  // 4 bit görseli
  for (let i = 0; i < 4; i++) {
    const xx = 904 + i * 118;
    const isGrp = i < g;
    rr(ctx, xx, 620, 104, 54, 10, withAlpha(isGrp ? a : b, isGrp ? 0.82 : 0.3), withAlpha(isGrp ? '#fff' : b, 0.5), 1.3);
    text(ctx, ['7', '6', '5', '4'][i], xx + 52, 644, { size: 16, family: 'mono', weight: 700, color: isGrp ? C.ink : '#f4f8fd', align: 'center' });
    text(ctx, isGrp ? 'GRUP' : 'ALT', xx + 52, 663, { size: 9.5, family: 'mono', weight: 700, color: isGrp ? 'rgba(8,12,20,0.78)' : withAlpha(b, 0.9), align: 'center' });
  }
  text(ctx, g === 0 ? 'grup yok: hiçbir kesme diğerini kesemez, yalnızca sıraya girer' : g === 4 ? 'tüm bitler grup: 16 öncelik düzeyi, alt öncelik yok' : `${1 << g} grup × ${1 << (4 - g)} alt = 16 düzey; aynı gruptakiler birbirini kesmez`, 904, 704, { size: 11.2, family: 'mono', color: 'rgba(214,228,248,0.72)' });
  line(ctx, 904, 720, 1482, 720, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  text(ctx, 'SCB_AIRCR = 0x05FA0000 | (PRIGROUP << 8)', 904, 738, { size: 11, family: 'mono', weight: 600, color: withAlpha(C.violet, 0.88) });
}

// ===========================================================================
// SAHNE 3 — EXTI ve GPIO Kenarı: Dış Dünyadan Olay
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('EXTI ve GPIO Kenarı: Dış Dünyadan Olay', 'PC13 → SYSCFG_EXTICR4 → EXTI (RTSR/FTSR/IMR/PR) → NVIC IRQ40 → ISR; PR bitini yaz-1-temizle.', { leadWidth: 580 });

  // Sol üst: buton ve zıplama
  panelCard(ctx, 60, 165, 760, 310, { accent: b });
  pTitle(ctx, 84, 197, 'B1 DÜĞMESİ · PC13 (AKTİF DÜŞÜK)', b);
  // Buton çizimi
  const pressed = mod(t * 1.1, 1) < 0.5;
  rr(ctx, 90, 224, 150, 76, 12, 'rgba(255,255,255,0.035)', withAlpha(b, 0.32), 1.3);
  line(ctx, 110, 246, 190, 246, { color: withAlpha(b, 0.8), lw: 3 });
  line(ctx, 110, 278, 190, 278, { color: withAlpha(b, 0.8), lw: 3 });
  circle(ctx, 150, pressed ? 258 : 250, 9, { fill: withAlpha(pressed ? C.green : a, 0.85) });
  text(ctx, pressed ? 'BASILI → 0' : 'BIRAKILDI → 1', 165, 326, { size: 10.5, family: 'mono', weight: 700, color: pressed ? C.green : a, align: 'center' });
  text(ctx, 'pull-up dahili', 105, 342, { size: 9.5, family: 'mono', color: 'rgba(198,216,240,0.5)' });
  // Sıçrayan sinyal ve süzülmüş sinyal
  digitalLane(ctx, 280, 228, 516, 42, (s, tt) => {
    const ph = mod(s * 1.6 - tt * 0.02, 1);
    if (ph > 0.42 && ph < 0.56) {
      const k = Math.floor((ph - 0.42) * 240);
      return k % 2 === 0 ? 1 : 0;
    }
    return ph > 0.5 ? 0 : 1;
  }, { color: C.amber, label: 'RAW', labelW: 48, t });
  digitalLane(ctx, 280, 286, 516, 42, (s, tt) => (mod(s * 1.6 - tt * 0.02, 1) > 0.52 ? 0 : 1), { color: C.green, label: 'TEMİZ', labelW: 48, t });
  text(ctx, '5–20 ms zıplama', 336, 360, { size: 10.8, family: 'mono', weight: 600, color: C.amber });
  text(ctx, 'debounce: 20 ms sonra tekrar oku', 796, 360, { size: 10.8, family: 'mono', weight: 600, color: C.green, align: 'right' });

  // Sağ üst: SYSCFG_EXTICR4
  registerBox(ctx, 850, 165, 690, {
    name: 'SYSCFG_EXTICR4', addr: '0x4001 3814', accent: C.violet, highlight: 'EXTI13', t, fieldH: 54,
    fields: [
      { name: 'EXTI12', bits: 4, color: C.violet, bitsText: '0000 A' },
      { name: 'EXTI13', bits: 4, color: a, bitsText: '0010 = C' },
      { name: 'EXTI14', bits: 4, color: C.violet, bitsText: '0000 A' },
      { name: 'EXTI15', bits: 4, color: C.violet, bitsText: '0000 A' },
      { name: 'reserved', bits: 16, color: 'rgba(150,170,198,0.55)' },
    ],
    note: '0000 = Port A · 0001 = Port B · 0010 = Port C · EXTI13 alanı bit [23:20]',
  });
  // EXTI mask/edge özet
  panelCard(ctx, 850, 318, 690, 157, { accent: a });
  pTitle(ctx, 874, 346, 'EXTI MASKE & KENAR SEÇİMİ (bit 13)', a);
  const edgeRows = [
    ['EXTI_RTSR', '0', 'yükselen kenar kapalı', C.sky],
    ['EXTI_FTSR', '1', 'düşen kenar açık', a],
    ['EXTI_IMR', '1', 'kesme maskesi açık', C.green],
  ];
  edgeRows.forEach((r, i) => {
    const yy = 362 + i * 34;
    rr(ctx, 874, yy, 642, 28, 8, 'rgba(255,255,255,0.032)', withAlpha(r[3], 0.22), 1);
    text(ctx, r[0], 888, yy + 19, { size: 11.5, family: 'mono', weight: 700, color: r[3] });
    text(ctx, r[1], 1030, yy + 19, { size: 13, family: 'mono', weight: 700, color: r[1] === '1' ? C.green : 'rgba(206,222,246,0.5)' });
    text(ctx, r[2], 1500, yy + 19, { size: 10.8, family: 'mono', color: 'rgba(214,228,248,0.7)', align: 'right' });
  });

  // Alt sol: zincir
  panelCard(ctx, 60, 495, 760, 250, { accent: C.green });
  pTitle(ctx, 84, 527, 'PC13’TEN ISR’YE', C.green);
  const chain = [
    ['PC13', 'GPIO giriş', b],
    ['EXTI13', 'kenar algıla', a],
    ['PR', 'bekleyen bit', C.amber],
    ['NVIC', 'IRQ40', C.violet],
    ['ISR', 'LED toggle', C.green],
  ];
  const act = Math.floor(mod(t * 1.2, chain.length));
  chain.forEach((s, i) => {
    const x = 86 + i * 148;
    flowNode(ctx, x + 64, 590, 128, 54, s[0], s[1], { color: s[2], active: i === act, t, size: 12 });
    if (i < chain.length - 1) flowDots(ctx, (s2) => [lerp(x + 128, x + 148, s2), 590], t, { count: 1, speed: 0.8, color: s[2], size: 3, offset: i * 0.2 });
  });
  const flash = Math.sin(t * 3.4) > 0;
  text(ctx, 'EXTI15_10_IRQn = 40 · NVIC_ISER1 bit 8', 86, 654, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(C.violet, 0.88) });
  text(ctx, 'ISR içinde EXTI_PR |= (1u << 13); // yaz-1-temizle', 86, 684, { size: 12, family: 'mono', weight: 700, color: flash ? C.green : '#f5f8fd' });
  text(ctx, 'Temizlenmezse kesme sürekli yeniden girer.', 86, 714, { size: 11, family: 'mono', color: 'rgba(206,222,246,0.58)' });

  // Alt sağ: PR & LED
  panelCard(ctx, 850, 490, 690, 255, { accent: a });
  pTitle(ctx, 874, 522, 'EXTI_PR · BEKLEYEN BİT (yaz-1-temizle)', a);
  const prBits = new Array(16).fill(0);
  const pulsePhase = mod(t * 1.1, 1);
  const prOn = pulsePhase < 0.44;
  if (prOn) prBits[13] = 1;
  bitsRow(ctx, 878, 546, 634, 38, { bits: prBits, labels: prBits.map((_, i) => (i === 13 ? 'EXTI13' : i === 0 || i === 15 ? `bit ${i}` : '')), highlight: prOn ? [13] : [], t, size: 11.5, activeColor: C.amber });
  const ledOn = mod(t * 1.1, 1.1) > 0.55;
  led(ctx, 960, 660, 26, ledOn ? 1 : 0, C.green, { label: 'LD2 (PA5) toggle', alpha: 1 });
  text(ctx, 'her düşen kenarda ISR çalışır ve LED durumunu değiştirir', 1040, 654, { size: 11.5, family: 'body', color: 'rgba(214,228,248,0.76)' });
  text(ctx, 'kenar sayacı: ' + Math.floor(t * 1.0 + 3).toString().padStart(2, '0'), 1040, 678, { size: 12, family: 'mono', weight: 600, color: withAlpha(b, 0.88) });
  text(ctx, 'Not: EXTI hatları 0–15 için port seçimi yapılır; aynı numaralı pinler (PA0/PB0) aynı hattı paylaşır.', 874, 720, { size: 10.4, family: 'mono', color: 'rgba(206,222,246,0.56)' });
}

// ===========================================================================
// SAHNE 4 — ISR Kuralları ve Gecikme Bütçesi
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('ISR Kuralları ve Gecikme Bütçesi', 'Kısa, bloklamayan, volatile uyumlu ISR; ağır işi ana döngüye veya göreve devret.', { leadWidth: 540 });

  // Sol: kötü ISR
  panelCard(ctx, 60, 165, 480, 330, { accent: C.red });
  pTitle(ctx, 84, 197, 'KÖTÜ ISR · UZUN VE BLOKLAYAN', C.red);
  rr(ctx, 84, 222, 432, 80, 12, withAlpha(C.red, 0.14), withAlpha(C.red, 0.5), 1.4);
  text(ctx, 'printf(...)', 100, 254, { size: 13, family: 'mono', weight: 700, color: '#fda4af' });
  text(ctx, 'HAL_Delay(10)', 100, 278, { size: 13, family: 'mono', weight: 700, color: '#fda4af' });
  text(ctx, 'malloc(64) · while(1)', 250, 266, { size: 12.5, family: 'mono', weight: 700, color: '#fda4af' });
  text(ctx, 'ISR süresi: 10 ms+', 100, 320, { size: 13, family: 'mono', weight: 700, color: C.red });
  progressBar(ctx, 84, 366, 432, 10, 0.92, { color: C.red, label: 'kesme hattı bloke', right: 'diğer kesmeler bekler' });
  // Bekleyen kesmeler çarpı işaretli
  ['TIM2', 'UART RX', 'ADC'].forEach((s, i) => {
    const xx = 100 + i * 140;
    rr(ctx, xx, 392, 116, 34, 9, withAlpha(C.red, 0.1), withAlpha(C.red, 0.3), 1);
    text(ctx, s, xx + 58, 414, { size: 11.5, family: 'mono', weight: 600, color: '#fecdd3', align: 'center' });
    line(ctx, xx + 20, 394, xx + 96, 424, { color: withAlpha(C.red, 0.75), lw: 2 });
  });
  text(ctx, '✕ sistem yanıt veremez', 84, 470, { size: 13, family: 'mono', weight: 700, color: C.red });

  // Orta: iyi ISR
  panelCard(ctx, 560, 165, 440, 330, { accent: C.green });
  pTitle(ctx, 584, 197, 'İYİ ISR · KISA VE DEVİREN', C.green);
  rr(ctx, 584, 222, 392, 80, 12, withAlpha(C.green, 0.12), withAlpha(C.green, 0.5), 1.4);
  text(ctx, 'bayrak = 1;', 600, 254, { size: 13.5, family: 'mono', weight: 700, color: C.green });
  text(ctx, 'EXTI_PR = (1u << 13);', 600, 280, { size: 13, family: 'mono', weight: 700, color: C.green });
  text(ctx, 'ISR süresi: ~40 çevrim', 600, 320, { size: 13, family: 'mono', weight: 700, color: C.green });
  progressBar(ctx, 584, 366, 392, 10, 0.08, { color: C.green, label: 'kesme hattı açık', right: 'diğer kesmeler çalışır' });
  flowNode(ctx, 680, 412, 170, 44, 'Ana döngü', 'filtre · protokol · ekran', { color: b, active: true, t, size: 11.5 });
  arrow(ctx, 770, 430, 810, 430, { color: withAlpha(b, 0.7), lw: 2, head: 8 });
  flowLine(ctx, 600, 302, 640, 392, C.green, t, { alpha: 0.6, lw: 1.8 });
  text(ctx, '✓ determinist zamanlama', 584, 470, { size: 13, family: 'mono', weight: 700, color: C.green });

  // Sağ: DWT ölçümü
  panelCard(ctx, 1020, 165, 520, 330, { accent: b });
  pTitle(ctx, 1044, 197, 'DWT_CYCCNT İLE GECİKME ÖLÇÜMÜ', b);
  digitalLane(ctx, 1044, 230, 472, 44, (s, tt) => (mod(s * 1.5 - tt * 0.04, 1) > 0.3 && mod(s * 1.5 - tt * 0.04, 1) < 0.42 ? 1 : 0), { color: C.amber, label: 'OLAY', labelW: 64, t });
  digitalLane(ctx, 1044, 288, 472, 44, (s, tt) => { const p = mod(s * 1.5 - tt * 0.04, 1); return p > 0.34 && p < 0.56 ? 1 : 0; }, { color: C.green, label: 'ISR_PIN', labelW: 64, t });
  // işaretler
  const markX = 1044 + 64 + (472 - 64) * 0.34;
  line(ctx, markX, 262, markX, 344, { color: withAlpha(C.green, 0.6), lw: 1.4, dash: [4, 4] });
  text(ctx, '12 çevrim + bekleme', markX + 8, 360, { size: 10.5, family: 'mono', weight: 600, color: C.green });
  const cyc = 256 + Math.round(20 * Math.sin(t * 1.7));
  text(ctx, `${cyc} çevrim`, 1044, 400, { size: 25, family: 'display', weight: 600, color: '#f5f8fd' });
  text(ctx, `= ${(cyc / 180).toFixed(2)} µs @ 180 MHz`, 1240, 400, { size: 13, family: 'mono', weight: 600, color: b });
  text(ctx, 'ISR girişinde pin set, çıkışında reset → osiloskopta ölç.', 1044, 436, { size: 11.2, family: 'mono', color: 'rgba(206,222,246,0.62)' });
  text(ctx, 'Kurallar: kısa · volatile · bloklamayan · kritik bölge minimum', 1044, 464, { size: 11, family: 'mono', weight: 600, color: withAlpha(b, 0.86) });

  // Alt: bütçe şeridi
  panelCard(ctx, 60, 515, 1480, 230, { accent: C.violet });
  pTitle(ctx, 84, 547, 'ÖRNEK GECİKME BÜTÇESİ · 180 MHz · 20 kHz MOTOR DÖNGÜSÜ (50 µs PERİYOT)', C.violet);
  const segs = [
    ['senkronizasyon', '0–3 çevrim', C.sky, 0.08],
    ['donanım girişi', '12 çevrim = 66,7 ns', a, 0.16],
    ['yığın + Flash WS', '~0,5–1 µs', b, 0.2],
    ['bekleme (uzun ISR)', 'bütçeyi asıl yiyen', C.violet, 0.44],
    ['pay', '%12', C.green, 0.12],
  ];
  let sx = 84;
  const tw = 1420;
  segs.forEach((s, i) => {
    const sw = tw * s[3];
    const active = Math.floor(mod(t * 0.7, 5)) === i;
    rr(ctx, sx, 570, sw - 5, 58, 10, withAlpha(s[2], active ? 0.85 : 0.24), withAlpha(s[2], 0.75), 1.2);
    text(ctx, s[0], sx + (sw - 5) / 2, 596, { size: 11.5, family: 'mono', weight: 700, color: active ? C.ink : '#f2f7fd', align: 'center' });
    text(ctx, s[1], sx + (sw - 5) / 2, 615, { size: 10.2, family: 'mono', color: active ? 'rgba(8,12,20,0.78)' : 'rgba(214,228,248,0.72)', align: 'center' });
    sx += sw;
  });
  const rules = [
    ['ISR kısa tut', 'bayrak set et, gerisini ana döngüye bırak', C.green],
    ['Kritik bölge minimum', 'PRIMASK / BASEPRI ile sadece gerekli yeri kapat', b],
    ['Paylaşılan veri volatile', '64 bit veride atomik kopya veya kritik bölge', a],
    ['RTOS: *FromISR API', 'portYIELD_FROM_ISR ile bağlam değişimi', C.violet],
  ];
  rules.forEach((r, i) => {
    const xx = 84 + i * 356;
    rr(ctx, xx, 650, 340, 70, 11, 'rgba(255,255,255,0.03)', withAlpha(r[2], 0.24), 1.1);
    text(ctx, r[0], xx + 14, 676, { size: 12, family: 'mono', weight: 700, color: r[2] });
    text(ctx, r[1], xx + 14, 700, { size: 10.5, family: 'body', color: 'rgba(214,228,248,0.72)' });
  });
}

export function renderCh04(E) {
  E.backdrop();
  const fns = [scene1, scene2, scene3, scene4];
  (fns[E.sceneIndex] || fns[0])(E);
}
