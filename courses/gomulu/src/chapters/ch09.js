// Bölüm 09 — Gerçek Zamanlılık ve RTOS (5 sahne)
import * as D from '../engine/draw.js';
import * as X from '../engine/embed.js';

const { TAU, clamp, lerp, prog, appear, withAlpha, mod, text, tag, panel, line, circle, arrow, roundRect, paragraph, photoCard } = D;
const ease = D.ease;
const { C, ep, pTitle, panelCard, rr, flowLine, flowDots, pulseRings, bitsRow, registerBox, chip, scope, digitalLane, stackWords, flowNode, statCard, progressBar, terminal, miniPlot, battery } = X;

function barRow(ctx, x, y, w, frac, color, alpha = 1) {
  rr(ctx, x, y, w, 12, 6, 'rgba(255,255,255,0.07)', null, 0, alpha);
  if (frac > 0.005) rr(ctx, x, y, Math.max(6, w * clamp(frac, 0, 1)), 12, 6, withAlpha(color, 0.86), null, 0, alpha);
}

// ===========================================================================
// SAHNE 1 — Gerçek Zaman Nedir? Deadline ve Determinizm
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Gerçek Zaman Nedir? Deadline ve Determinizm', 'Ortalama hız değil, en kötü durumda son teslim süresi: U = Σ C_i / T_i ≤ 1 ve öngörülebilir zamanlama.', { leadWidth: 540 });

  // Üst: periyodik görev zaman çizelgesi
  panelCard(ctx, 60, 165, 1480, 300, { accent: a });
  pTitle(ctx, 84, 197, 'PERİYODİK GÖREVLER · 20 ms PENCERE · U = 0,20 + 0,15 + 0,15 = 0,50', a);
  const tx = 178, ty = 232, tw = 1230, th = 196, ms = 20;
  // grid
  for (let i = 0; i <= 20; i++) {
    const xx = tx + (i / ms) * tw;
    line(ctx, xx, ty, xx, ty + th, { color: 'rgba(255,255,255,0.045)', lw: 1 });
    if (i % 2 === 0) text(ctx, `${i}`, xx, ty + th + 20, { size: 9.5, family: 'mono', color: 'rgba(196,214,240,0.45)', align: 'center' });
  }
  const rows = [
    { name: 'A · 2 ms', color: a, y: ty + 14, h: 34, period: 2, c: 0.4 },
    { name: 'B · 4 ms', color: b, y: ty + 68, h: 34, period: 4, c: 0.6 },
    { name: 'C · 10 ms', color: C.green, y: ty + 122, h: 34, period: 10, c: 1.5 },
  ];
  const cursorMs = mod(t * 0.7, ms);
  rows.forEach((r, ri) => {
    text(ctx, r.name, tx - 10, r.y + 22, { size: 11.5, family: 'mono', weight: 700, color: r.color, align: 'right' });
    for (let k = 0; k < ms; k += r.period) {
      const jit = Math.abs(Math.sin(t * 0.6 + k + ri)) * 0.28;
      const start = k + 0.15 + jit;
      const x0 = tx + (start / ms) * tw, x1 = tx + ((start + r.c) / ms) * tw;
      const missed = ri === 0 && k === 16 && mod(t, 6) > 4.4;
      rr(ctx, x0, r.y, Math.max(4, x1 - x0), r.h, 6, withAlpha(missed ? C.red : r.color, missed ? 0.85 : 0.82), withAlpha('#fff', 0.3), 1);
      // deadline oku
      const dx = tx + ((k + r.period) / ms) * tw;
      line(ctx, dx, r.y + r.h, dx, r.y + r.h + 8, { color: withAlpha(r.color, 0.55), lw: 1.6 });
    }
    text(ctx, `C=${r.c} ms`, tx + tw + 10, r.y + 22, { size: 10, family: 'mono', weight: 600, color: withAlpha(r.color, 0.8) });
  });
  const sweepX = tx + mod(t * 0.16, 1) * tw;
  const swg = ctx.createLinearGradient(sweepX - 70, 0, sweepX + 70, 0);
  swg.addColorStop(0, withAlpha(a, 0)); swg.addColorStop(0.5, withAlpha(a, 0.09)); swg.addColorStop(1, withAlpha(a, 0));
  ctx.fillStyle = swg; ctx.fillRect(sweepX - 70, ty - 6, 140, th + 12);
  line(ctx, tx + (cursorMs / ms) * tw, ty - 4, tx + (cursorMs / ms) * tw, ty + th + 4, { color: '#fff', lw: 1.6, alpha: 0.7 });
  circle(ctx, tx + (cursorMs / ms) * tw, ty - 4, 4, { fill: '#fff' });
  text(ctx, 'deadline kaçırıldı!', tx + (17 / ms) * tw, ty + 62, { size: 11, family: 'mono', weight: 700, color: C.red, align: 'center', alpha: mod(t, 6) > 4.4 ? 1 : 0.25 });
  text(ctx, 'zaman (ms) →', tx + tw, ty + th + 36, { size: 9.5, family: 'mono', color: 'rgba(196,214,240,0.45)', align: 'right' });

  // Alt sol: kullanım & RM
  panelCard(ctx, 60, 485, 760, 265, { accent: b });
  pTitle(ctx, 84, 517, 'İŞLEMCİ KULLANIMI & ORAN MONOTONİK SINIR', b);
  text(ctx, 'U = 0,4/2 + 0,6/4 + 1,5/10', 84, 556, { size: 18, family: 'mono', weight: 700, color: '#f6f9fe' });
  text(ctx, '= 0,20 + 0,15 + 0,15 = 0,50', 84, 588, { size: 18, family: 'mono', weight: 700, color: C.green });
  const items = [
    ['U (kullanım)', 0.5, C.green, '50%'],
    ['RM yeterli sınır (n=3)', 0.78, b, '0,780'],
    ['Kalan pay', 0.22, a, '22%'],
  ];
  items.forEach((it, i) => {
    const yy = 618 + i * 38;
    text(ctx, it[0], 84, yy + 10, { size: 11.2, family: 'mono', weight: 600, color: 'rgba(220,234,250,0.82)' });
    barRow(ctx, 330, yy, 360, it[1], it[2]);
    text(ctx, it[3], 780, yy + 10, { size: 11.5, family: 'mono', weight: 700, color: it[2], align: 'right' });
  });
  text(ctx, 'RM önceliği: kısa periyot → yüksek öncelik (A > B > C)', 84, 734, { size: 11, family: 'mono', color: 'rgba(206,222,246,0.6)' });

  // Alt sağ: gerçek zaman türleri
  panelCard(ctx, 850, 485, 690, 265, { accent: C.violet });
  pTitle(ctx, 874, 517, 'GERÇEK ZAMAN TÜRLERİ', C.violet);
  const kinds = [
    ['SERT', 'Hard', 'deadline kaçarsa sistem başarısız', 'fren · hava yastığı · uçuş kontrolü', C.red],
    ['YUMUŞAK', 'Soft', 'gecikme kaliteyi düşürür', 'ses / video akışı', b],
    ['SABIRLI', 'Firm', 'nadir gecikme tolere edilir, sınır aşılırsa hata', 'sensör kaydı · telemetri', C.green],
  ];
  kinds.forEach((k, i) => {
    const yy = 542 + i * 54;
    const on = Math.floor(mod(t * 0.6, 3)) === i;
    rr(ctx, 874, yy, 642, 44, 10, on ? withAlpha(k[4], 0.15) : 'rgba(255,255,255,0.03)', withAlpha(k[4], on ? 0.6 : 0.18), 1.1);
    text(ctx, k[0], 890, yy + 19, { size: 11.5, family: 'mono', weight: 700, color: k[4] });
    text(ctx, k[2], 890, yy + 36, { size: 10.2, family: 'body', color: 'rgba(214,228,248,0.72)' });
    text(ctx, k[3], 1502, yy + 26, { size: 10, family: 'mono', color: 'rgba(206,222,246,0.56)', align: 'right' });
  });
  text(ctx, 'Jitter: periyodun kendisi kadar kritik olabilir (örnekleme, PWM, haberleşme).', 874, 726, { size: 11, family: 'mono', color: 'rgba(206,222,246,0.6)' });
}

// ===========================================================================
// SAHNE 2 — Görevler, Durumlar ve Zamanlayıcı
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Görevler, Durumlar ve Zamanlayıcı', 'Running, Ready, Blocked, Suspended; SysTick tikleri ve PendSV ile bağlam değişimi. Tick = 1 ms.', { leadWidth: 540 });

  // Sol: durum makinesi
  panelCard(ctx, 60, 165, 640, 570, { accent: a });
  pTitle(ctx, 84, 197, 'FREERTOS GÖREV DURUMLARI', a);
  const nodes = [
    ['RUNNING', 'çalışıyor', 380, 286, a],
    ['READY', 'hazır kuyrukta', 210, 470, b],
    ['BLOCKED', 'zaman/kuyruk bekliyor', 520, 470, C.violet],
    ['SUSPENDED', 'vTaskSuspend', 380, 646, C.red],
  ];
  const phase = mod(t * 0.3, 1);
  const stateIdx = Math.floor(phase * 4);
  nodes.forEach((n, i) => {
    flowNode(ctx, n[2], n[3], 210, 66, n[0], n[1], { color: n[4], active: i === stateIdx, t, size: 13 });
  });
  // geçiş okları
  const arrows = [
    [380, 320, 240, 436, 'vTaskDelay bitince / kesme', b],
    [300, 486, 346, 320, 'zamanlayıcı seçer', a],
    [420, 320, 490, 436, 'vTaskDelay / kuyruk bekle', C.violet],
    [500, 486, 420, 320, 'zaman aşımı / veri geldi', a],
    [380, 610, 380, 530, 'vTaskResume', C.red],
  ];
  arrows.forEach((ar) => {
    arrow(ctx, ar[0], ar[1], ar[2], ar[3], { color: withAlpha(ar[4], 0.55), lw: 2, head: 8 });
  });
  text(ctx, 'vTaskDelay → Blocked (göreceli) · vTaskDelayUntil → periyodik', 84, 566, { size: 11.2, family: 'mono', weight: 600, color: withAlpha(b, 0.86) });
  text(ctx, 'Running → Ready: zaman dilimi / daha yüksek öncelik hazır oldu', 84, 592, { size: 11.2, family: 'mono', color: 'rgba(206,222,246,0.62)' });
  text(ctx, 'Suspended: zamanlayıcı asla seçmez; yalnızca vTaskResume açar', 84, 618, { size: 11.2, family: 'mono', color: 'rgba(206,222,246,0.62)' });
  // tick göstergesi
  const tick = Math.floor(t * 1000);
  text(ctx, `tick: ${(1000 + tick).toLocaleString('tr-TR')}`, 84, 706, { size: 17, family: 'mono', weight: 700, color: C.green });
  text(ctx, '1 ms', 656, 706, { size: 11, family: 'mono', color: 'rgba(206,222,246,0.58)', align: 'right' });

  // Sağ üst: PendSV bağlam değişimi
  panelCard(ctx, 720, 165, 820, 330, { accent: b });
  pTitle(ctx, 744, 197, 'BAĞLAM DEĞİŞİMİ · SysTick → PendSV', b);
  digitalLane(ctx, 744, 222, 772, 36, (s, tt) => (mod(s * 8 - tt * 0.35, 1) > 0.5 ? 1 : 0), { color: C.green, label: 'SysTick', labelW: 66, t });
  digitalLane(ctx, 744, 268, 772, 36, (s, tt) => (mod(s * 8 - tt * 0.35 + 0.14, 1) > 0.82 ? 1 : 0), { color: a, label: 'PendSV', labelW: 66, t });
  // Task A / Task B blokları
  flowNode(ctx, 850, 378, 200, 62, 'Görev A', 'Running · PSP_A', { color: a, active: Math.sin(t * 2) > 0, t, size: 12 });
  flowNode(ctx, 1410, 378, 200, 62, 'Görev B', 'Ready · PSP_B', { color: b, active: Math.sin(t * 2) <= 0, t, size: 12 });
  rr(ctx, 1020, 346, 240, 66, 12, 'rgba(255,255,255,0.035)', withAlpha(b, 0.3), 1.2);
  text(ctx, 'PendSV_Handler', 1140, 374, { size: 11.5, family: 'mono', weight: 700, color: b, align: 'center' });
  text(ctx, 'R4–R11 · PSP · LR kaydet / yükle', 1140, 396, { size: 9.8, family: 'mono', color: 'rgba(206,222,246,0.62)', align: 'center' });
  arrow(ctx, 954, 378, 1016, 378, { color: withAlpha(a, 0.6), lw: 2, head: 8 });
  arrow(ctx, 1264, 378, 1306, 378, { color: withAlpha(b, 0.6), lw: 2, head: 8 });
  flowDots(ctx, (s) => [lerp(954, 1306, s), 378], t, { count: 3, speed: 0.55, color: b, size: 3.2 });
  text(ctx, 'PendSV en düşük öncelikli istisna (14): tüm kesmeler bittikten sonra güvenle çalışır.', 744, 466, { size: 11.2, family: 'mono', color: 'rgba(206,222,246,0.62)' });

  // Sağ alt: kod
  panelCard(ctx, 720, 515, 820, 220, { accent: C.violet });
  pTitle(ctx, 744, 547, 'xTaskCreate & YAPILANDIRMA', C.violet);
  const code = [
    'xTaskCreate(kontrol_task, "ctrl", 256, NULL, 4, NULL);',
    'xTaskCreate(haberlesme_task, "comm", 256, NULL, 3, NULL);',
    'xTaskCreate(gunluk_task, "log", 128, NULL, 1, NULL);',
    'vTaskStartScheduler();',
  ];
  code.forEach((c, i) => {
    const on = Math.floor(mod(t * 1.2, 4)) === i;
    rr(ctx, 744, 566 + i * 34, 772, 28, 7, on ? withAlpha(C.violet, 0.13) : 'transparent');
    text(ctx, c, 758, 585 + i * 34, { size: 12, family: 'mono', weight: on ? 700 : 500, color: on ? '#fff' : 'rgba(226,238,252,0.82)' });
  });
  text(ctx, 'configTICK_RATE_HZ = 1000 · configMINIMAL_STACK_SIZE · heap_4 · öncelik 0 = IDLE', 744, 720, { size: 10.8, family: 'mono', color: 'rgba(206,222,246,0.6)' });
}

// ===========================================================================
// SAHNE 3 — Kuyruk, Semafor ve Mutex
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Kuyruk, Semafor ve Mutex', 'Kuyruk veri taşır, semafor olay bildirir, mutex kaynağı korur ve sahibini hatırlar.', { leadWidth: 520 });

  // 1) Kuyruk
  panelCard(ctx, 60, 165, 480, 425, { accent: a });
  pTitle(ctx, 84, 197, 'KUYRUK · QUEUE', a);
  flowNode(ctx, 150, 262, 132, 52, 'Üretici', 'ISR / görev', { color: a, active: true, t, size: 12 });
  flowNode(ctx, 450, 262, 132, 52, 'Tüketici', 'görev', { color: C.green, active: true, t, size: 12 });
  const qSlots = 5;
  const flowing = Math.floor(mod(t * 1.6, qSlots + 2));
  for (let i = 0; i < qSlots; i++) {
    const xx = 118 + i * 76, yy = 336;
    const has = i < Math.min(qSlots, flowing);
    rr(ctx, xx, yy, 64, 50, 9, has ? withAlpha(b, 0.28) : 'rgba(255,255,255,0.04)', withAlpha(b, has ? 0.7 : 0.2), 1.2);
    text(ctx, has ? `0x${(0xa0 + i * 7).toString(16).toUpperCase()}` : '—', xx + 32, yy + 31, { size: 12, family: 'mono', weight: 700, color: has ? '#f5fdff' : 'rgba(206,222,246,0.35)', align: 'center' });
  }
  flowLine(ctx, 216, 262, 256, 330, a, t, { alpha: 0.5, lw: 1.8 });
  flowDots(ctx, (s) => [lerp(216, 256, s), lerp(262, 330, s)], t, { count: 2, speed: 0.5, color: a, size: 3 });
  flowDots(ctx, (s) => [lerp(398, 430, s), lerp(336, 290, s)], t, { count: 2, speed: 0.5, color: C.green, size: 3 });
  text(ctx, 'FIFO · sabit boyutlu eleman', 118, 414, { size: 10.8, family: 'mono', color: 'rgba(206,222,246,0.6)' });
  text(ctx, 'xQueueSend / xQueueReceive', 84, 470, { size: 12.5, family: 'mono', weight: 700, color: a });
  text(ctx, 'xQueueSendFromISR / ReceiveFromISR', 84, 498, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(b, 0.88) });
  text(ctx, 'dolu kuyruğa yazma / boştan okuma görevi bloklar;', 84, 532, { size: 11, family: 'body', color: 'rgba(214,228,248,0.72)' });
  text(ctx, 'büyük veri için işaretçi kuyruğu kullan.', 84, 552, { size: 11, family: 'body', color: 'rgba(214,228,248,0.72)' });

  // 2) Semafor
  panelCard(ctx, 560, 165, 480, 425, { accent: b });
  pTitle(ctx, 584, 197, 'İKİLİ SEMAFOR · BINARY SEMAPHORE', b);
  flowNode(ctx, 660, 270, 128, 52, 'ISR', 'veri geldi', { color: C.amber, active: Math.sin(t * 3) > 0, t, size: 12 });
  flowNode(ctx, 912, 270, 150, 52, 'Bekleyen görev', 'xSemaphoreTake', { color: C.green, active: Math.sin(t * 3 + 2) > 0, t, size: 11 });
  flowLine(ctx, 726, 270, 836, 270, b, t, { alpha: 0.5, lw: 1.8 });
  // token
  const tokS = mod(t * 0.5, 1);
  const tx = lerp(730, 838, tokS);
  D.glowDot(ctx, tx, 270, 7, b, 16, 0.95);
  text(ctx, 'give', 790, 254, { size: 10, family: 'mono', weight: 700, color: b, align: 'center' });
  rr(ctx, 620, 344, 360, 70, 12, 'rgba(255,255,255,0.032)', withAlpha(b, 0.3), 1.2);
  text(ctx, 'semafor sayacı: 1 ↔ 0', 800, 374, { size: 13, family: 'mono', weight: 700, color: withAlpha(b, 0.92), align: 'center' });
  text(ctx, 'xSemaphoreGiveFromISR', 800, 397, { size: 10.5, family: 'mono', color: 'rgba(206,222,246,0.62)', align: 'center' });
  text(ctx, 'Sayma semaforu: kaynak havuzu sayımı (0…N)', 584, 448, { size: 11.2, family: 'mono', weight: 600, color: withAlpha(b, 0.86) });
  text(ctx, 'Semaforun sahibi yoktur; yalnızca sinyal taşır.', 584, 476, { size: 11, family: 'body', color: 'rgba(214,228,248,0.72)' });
  text(ctx, 'ISR → görev uyandırma için en hafif yol.', 584, 498, { size: 11, family: 'body', color: 'rgba(214,228,248,0.72)' });
  text(ctx, 'Sayma semaforu: xSemaphoreCreateCounting()', 584, 532, { size: 11, family: 'mono', color: 'rgba(206,222,246,0.6)' });

  // 3) Mutex
  panelCard(ctx, 1060, 165, 480, 425, { accent: C.violet });
  pTitle(ctx, 1084, 197, 'MUTEX · KARŞILIKLI DIŞLAMA', C.violet);
  // kilitli kaynak
  const locked = mod(t, 4) > 0.6;
  flowNode(ctx, 1160, 264, 140, 52, 'Görev L', 'düşük öncelik', { color: C.green, active: !locked, t, size: 12 });
  flowNode(ctx, 1440, 264, 140, 52, 'Görev H', 'yüksek öncelik', { color: a, active: locked, t, size: 12 });
  rr(ctx, 1236, 340, 180, 82, 14, locked ? withAlpha(C.red, 0.14) : withAlpha(C.violet, 0.12), withAlpha(locked ? C.red : C.violet, 0.6), 1.5);
  text(ctx, locked ? '🔒 KİLİTLİ' : '🔓 AÇIK', 1326, 376, { size: 13, family: 'mono', weight: 700, color: locked ? C.red : C.violet, align: 'center' });
  text(ctx, 'I²C1 veri yolu', 1326, 400, { size: 10.5, family: 'mono', color: 'rgba(206,222,246,0.64)', align: 'center' });
  line(ctx, 1230, 290, 1280, 338, { color: withAlpha(C.violet, 0.5), lw: 1.8 });
  line(ctx, 1370, 290, 1320, 338, { color: withAlpha(C.violet, 0.5), lw: 1.8 });
  text(ctx, locked ? 'H bekliyor · L kilidi tutuyor' : 'L erişiyor, sonra bırakıyor', 1326, 456, { size: 11.5, family: 'mono', weight: 600, color: locked ? a : C.green, align: 'center' });
  text(ctx, 'xSemaphoreCreateMutex() · Take / Give', 1084, 498, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(C.violet, 0.88) });
  text(ctx, 'Sahibi vardır → priority inheritance destekler.', 1084, 526, { size: 11, family: 'body', color: 'rgba(214,228,248,0.72)' });
  text(ctx, 'Kritik bölgeyi kısa tut; iç içe kilitlemede sıraya dikkat et.', 1084, 550, { size: 11, family: 'body', color: 'rgba(214,228,248,0.72)' });

  // Alt karşılaştırma
  panelCard(ctx, 60, 610, 1480, 145, { accent: C.green });
  pTitle(ctx, 84, 638, 'HANGİ NESNE NE ZAMAN?', C.green);
  const comp = [
    ['Kuyruk', 'veri / komut taşıma', 'yok', '—', a],
    ['İkili semafor', 'olay bildirimi, ISR→görev', 'yok', '—', b],
    ['Sayma semaforu', 'N kaynaklı havuz sayımı', 'yok', '—', C.amber],
    ['Mutex', 'paylaşılan kaynağa erişim', 'var', 'var (sahip yükselir)', C.violet],
  ];
  comp.forEach((r, i) => {
    const yy = 654 + i * 23;
    text(ctx, r[0], 84, yy, { size: 11.2, family: 'mono', weight: 700, color: r[4] });
    text(ctx, r[1], 260, yy, { size: 11, family: 'body', color: 'rgba(220,234,250,0.82)' });
    text(ctx, r[2], 760, yy, { size: 10.8, family: 'mono', color: 'rgba(206,222,246,0.68)' });
    text(ctx, r[3], 940, yy, { size: 10.8, family: 'mono', weight: 600, color: r[3].startsWith('var') ? withAlpha(C.violet, 0.9) : 'rgba(206,222,246,0.5)' });
  });
  text(ctx, 'FromISR API’leri kesme içinde güvenlidir; pxHigherPriorityTaskWoken ile bağlam değişimi istenir.', 84, 738, { size: 10.8, family: 'mono', color: 'rgba(206,222,246,0.58)' });
}

// ===========================================================================
// SAHNE 4 — Priority Inversion ve Gerçek Zamanlı Tasarım
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Priority Inversion ve Gerçek Zamanlı Tasarım', 'L kilidi tutarken H bekler, M araya girerse H 7 ms bekler; öncelik devri bunu 2 ms’ye indirir.', { leadWidth: 540 });

  // Üst: iki Gantt
  panelCard(ctx, 60, 165, 1480, 360, { accent: a });
  pTitle(ctx, 84, 197, 'ÖNCELİK TERSİNE DÖNMESİ · H (yüksek) MUTEX BEKLİYOR · L TUTUYOR · M HAZIR', a);
  const gw = 1400, gx = 100;
  const drawCase = (y, title, boosted) => {
    text(ctx, title, gx, y - 6, { size: 11.5, family: 'mono', weight: 700, color: boosted ? C.green : C.red });
    gantt(ctx, gx, y + 2, gw, 32, 'H · öncelik 3', a, boosted
      ? [{ a: 0.16, b: 0.2, l: 'bekle' }, { a: 0.2, b: 0.36, l: 'H çalışır · 2 ms' }]
      : [{ a: 0.16, b: 0.86, c: C.red, pending: true, l: 'H bekliyor (mutex) ≈ 7 ms' }]);
    gantt(ctx, gx, y + 40, gw, 32, 'M · öncelik 2', b, boosted
      ? [{ a: 0.36, b: 0.62, l: 'M çalışır (sonra)' }]
      : [{ a: 0.3, b: 0.66, l: 'M araya girer · 5 ms' }, { a: 0.66, b: 0.74, l: 'M' }]);
    const lBlocks = boosted
      ? [{ a: 0.05, b: 0.2, c: C.green, l: 'L (3’e yükseltildi)' }, { a: 0.2, b: 0.3, l: 'L kalan' }]
      : [{ a: 0.05, b: 0.3, c: C.green, l: 'L (öncelik 1)' }, { a: 0.74, b: 0.86, l: 'L kalan 2 ms' }];
    gantt(ctx, gx, y + 78, gw, 32, 'L · öncelik 1', C.green, lBlocks);
  };
  drawCase(228, 'ÖNCELİK DEVRİ YOK · L öncelik 1’de kalır → H 7 ms bekler', false);
  drawCase(372, 'ÖNCELİK DEVRİ VAR · L geçici olarak öncelik 3’e yükselir → H 2 ms bekler', true);
  const cursor = mod(t * 0.09, 1);
  line(ctx, gx + cursor * gw, 218, gx + cursor * gw, 498, { color: 'rgba(255,255,255,0.5)', lw: 1.4 });
  for (let i = 0; i <= 10; i++) {
    const xx = gx + 130 + ((gw - 130) * i) / 10;
    line(ctx, xx, 496, xx, 502, { color: 'rgba(255,255,255,0.2)', lw: 1 });
    text(ctx, `${i} ms`, xx, 514, { size: 9, family: 'mono', color: 'rgba(196,214,240,0.42)', align: 'center' });
  }

  // Alt sol: mekanizma
  panelCard(ctx, 60, 545, 740, 215, { accent: b });
  pTitle(ctx, 84, 575, 'MARS PATHFINDER 1997 · SAHADAN DERS', b);
  const steps = [
    ['H mutex ister', 'L tutuyor → H bloklanır', a],
    ['L önceliği yükselir', 'geçici olarak 3', C.green],
    ['M araya giremez', 'L kilidi bırakır', b],
    ['H hemen çalışır', '7 ms → 2 ms', C.violet],
  ];
  steps.forEach((s, i) => {
    const xx = 84 + i * 178;
    flowNode(ctx, xx + 80, 632, 162, 54, s[0], s[1], { color: s[2], active: Math.floor(mod(t * 1.2, 4)) === i, t, size: 10.8 });
    if (i < 3) arrow(ctx, xx + 162, 632, xx + 176, 632, { color: 'rgba(210,226,248,0.45)', lw: 2, head: 7 });
  });
  text(ctx, 'Pathfinder’ın VxWorks çekirdeğinde kilit sahibi yükseltilmeyince watchdog tekrar tekrar reset attı;', 84, 690, { size: 10.8, family: 'body', color: 'rgba(214,228,248,0.74)' });
  text(ctx, 'çözüm mutex’e öncelik devri eklemek oldu. FreeRTOS mutex’leri bunu yerleşik olarak destekler.', 84, 710, { size: 10.8, family: 'body', color: 'rgba(214,228,248,0.74)' });
  text(ctx, 'U = 0,35 · kritik bölgeler kısa · ISR kısa · pay %65', 84, 738, { size: 11.2, family: 'mono', weight: 600, color: withAlpha(b, 0.86) });

  // Alt sağ: foto & kurallar
  photoCard(ctx, 'img/history/robot-arm.webp', 820, 545, 300, 215, {
    accent: a, t, badge: 'GERÇEK ZAMAN', caption: 'Endüstriyel robot kolu — S211897polito, CC BY-SA 3.0', alignY: 0.5, tint: 0.16,
  });
  panelCard(ctx, 1140, 545, 400, 215, { accent: C.green });
  pTitle(ctx, 1160, 575, 'TASARIM KURALLARI', C.green);
  const rules = ['Kısa kilit, kısa ISR', 'Öncelikleri oran monotonik ata', 'Bloklayan çağrıyı yüksek öncelikte kullanma', 'Yığınları yüksek su işaretiyle izle', 'Watchdog’u tek görevden besleme'];
  rules.forEach((r, i) => {
    circle(ctx, 1168, 602 + i * 29 - 4, 3, { fill: withAlpha(C.green, 0.85) });
    text(ctx, r, 1180, 602 + i * 29, { size: 10.6, family: 'mono', weight: 600, color: 'rgba(224,236,250,0.84)' });
  });
}

function gantt(ctx, x, y, w, h, label, color, blocks) {
  const lw = 130;
  text(ctx, label, x, y + h / 2 + 1, { size: 10.8, family: 'mono', weight: 700, color: withAlpha(color, 0.92), baseline: 'middle' });
  rr(ctx, x + lw, y, w - lw, h, 7, 'rgba(255,255,255,0.035)', 'rgba(255,255,255,0.06)', 1);
  const tw = w - lw;
  blocks.forEach((b) => {
    const bx = x + lw + b.a * tw, bw = Math.max(4, (b.b - b.a) * tw);
    rr(ctx, bx, y + 3, bw, h - 6, 6, withAlpha(b.c || color, b.pending ? 0.14 : 0.82), withAlpha(b.c || color, 0.9), 1, 1);
    if (b.pending) for (let k = 0; k < bw; k += 8) line(ctx, bx + k, y + h - 4, Math.min(bx + bw, bx + k + (h - 8)), y + 4, { color: withAlpha(b.c || color, 0.45), lw: 1.2 });
    if (b.l && bw > 46) text(ctx, b.l, bx + 7, y + h / 2 + 1, { size: 9.4, family: 'mono', weight: 700, color: b.pending ? C.red : C.ink, baseline: 'middle' });
  });
}

// ===========================================================================
// SAHNE 5 — FreeRTOS ile Mikrodenetleyici: Gerçek Proje
// ===========================================================================
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('FreeRTOS ile Mikrodenetleyici: Gerçek Proje', 'Kontrol 1 kHz, haberleşme 20 Hz, günlük 1 Hz; kuyruklar ve mutex ile 128 KB SRAM bütçesi.', { leadWidth: 520 });

  // Üst: sistem mimarisi
  panelCard(ctx, 60, 165, 1480, 330, { accent: a });
  pTitle(ctx, 84, 197, 'GÖREV MİMARİSİ · STM32F446 + FreeRTOS', a);
  // Çekirdek
  rr(ctx, 560, 238, 420, 214, 16, 'rgba(7,12,23,0.9)', withAlpha(a, 0.45), 1.6);
  text(ctx, 'FreeRTOS ÇEKİRDEĞİ', 770, 268, { size: 14, family: 'mono', weight: 700, color: a, align: 'center' });
  const core = [['SysTick', '1 kHz tik'], ['PendSV', 'bağlam değişimi'], ['Scheduler', 'öncelikli seçim'], ['heap_4', 'yığın + kuyruk']];
  core.forEach((c, i) => {
    const xx = 580 + (i % 2) * 198, yy = 288 + Math.floor(i / 2) * 76;
    rr(ctx, xx, yy, 184, 62, 10, 'rgba(255,255,255,0.035)', withAlpha(b, 0.28), 1.1);
    text(ctx, c[0], xx + 92, yy + 26, { size: 12, family: 'mono', weight: 700, color: b, align: 'center' });
    text(ctx, c[1], xx + 92, yy + 46, { size: 10, family: 'mono', color: 'rgba(206,222,246,0.6)', align: 'center' });
  });
  // Sol görevler
  const tasks = [
    ['KONTROL', '1 kHz · öncelik 4', 'PID · PWM · IMU', a, 0.95],
    ['HABERLEŞME', '20 Hz · öncelik 3', 'UART telemetri · komut', b, 0.25],
    ['GÜNLÜK', '1 Hz · öncelik 1', 'Flash / RTT kayıt', C.violet, 0.08],
  ];
  tasks.forEach((tk, i) => {
    const yy = 226 + i * 84;
    const on = Math.floor(mod(t * 1.0, 3.2)) === i;
    flowNode(ctx, 240, yy + 30, 280, 62, tk[0], tk[1], { color: tk[3], active: on, t, size: 12 });
    line(ctx, 380, yy + 30, 558, 340, { color: withAlpha(tk[3], 0.3), lw: 1.6, dash: [4, 6] });
    flowDots(ctx, (s) => [lerp(380, 558, s), lerp(yy + 30, 340, s)], t, { count: 2, speed: 0.35, color: tk[3], size: 3, offset: i * 0.2 });
    text(ctx, tk[2], 240, yy + 78, { size: 9.8, family: 'mono', color: 'rgba(206,222,246,0.56)', align: 'center' });
  });
  // Sağ çevre birimleri
  const per = [
    ['TIM1 · PWM', '4 motor çıkışı', a],
    ['SPI1 · IMU', 'DMA okuma', b],
    ['USART1', 'telemetri 115200', C.green],
    ['I2C1 · ekran', 'mutex korumalı', C.violet],
    ['IWDG', '5 s bekçi', C.red],
  ];
  per.forEach((p, i) => {
    const yy = 218 + i * 52;
    flowNode(ctx, 1320, yy + 20, 260, 40, p[0], p[1], { color: p[2], active: Math.floor(mod(t * 0.8, 5)) === i, t, size: 11 });
    line(ctx, 982, 340, 1190, yy + 20, { color: withAlpha(p[2], 0.25), lw: 1.5, dash: [4, 6] });
    flowDots(ctx, (s) => [lerp(982, 1190, s), lerp(340, yy + 20, s)], t, { count: 2, speed: 0.38, color: p[2], size: 2.8, offset: i * 0.15 });
  });
  // Kuyruklar
  rr(ctx, 500, 462, 540, 26, 8, withAlpha(C.green, 0.12), withAlpha(C.green, 0.34), 1);
  text(ctx, 'kuyruklar: imu_q (8) · telemetry_q (4) · log_q (16)', 770, 480, { size: 10, family: 'mono', weight: 600, color: withAlpha(C.green, 0.85), align: 'center' });

  // Alt sol: canlı Gantt
  panelCard(ctx, 60, 515, 800, 235, { accent: b });
  pTitle(ctx, 84, 547, 'CANLI ZAMANLAMA · 20 ms PENCERE', b);
  const rows = [
    ['Kontrol 1 kHz', a, 1, 0.09],
    ['Haberleşme 20 Hz', b, 4, 0.05],
    ['Günlük 1 Hz', C.violet, 20, 0.16],
    ['IDLE', 'rgba(160,180,210,0.6)', 1, 0],
  ];
  const gx = 84, gw = 752, gx0 = gx + 140, gt = gw - 140;
  for (let i = 0; i <= 5; i++) {
    const xx = gx0 + (i / 5) * gt;
    line(ctx, xx, 562, xx, 726, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    text(ctx, `${i * 4} ms`, xx, 740, { size: 9, family: 'mono', color: 'rgba(196,214,240,0.42)', align: 'center' });
  }
  rows.forEach((r, ri) => {
    const yy = 570 + ri * 38;
    text(ctx, r[0], gx, yy + 17, { size: 10.8, family: 'mono', weight: 700, color: r[1], baseline: 'middle' });
    rr(ctx, gx0, yy, gt, 26, 6, 'rgba(255,255,255,0.035)');
    if (ri !== 3) {
      for (let k = 0; k < 20; k += r[2]) {
        const start = k + 0.2 + (ri === 2 ? 8 : 0);
        if (start > 20) continue;
        const bx = gx0 + (start / 20) * gt, bw = Math.max(3, (r[3] / 20) * gt);
        rr(ctx, bx, yy + 3, bw, 20, 5, withAlpha(r[1], 0.82));
      }
    }
  });
  const cx = gx0 + mod(t * 1.6, 20) / 20 * gt;
  line(ctx, cx, 564, cx, 728, { color: 'rgba(255,255,255,0.45)', lw: 1.3 });

  // Alt sağ: SRAM bütçesi
  panelCard(ctx, 880, 515, 660, 235, { accent: C.green });
  pTitle(ctx, 904, 547, 'SRAM BÜTÇESİ · 128 KB', C.green);
  const sram = [
    ['.data + .bss', 18, C.amber],
    ['FreeRTOS heap (20 KB)', 20, b],
    ['Görev yığınları (5 KB)', 5, a],
    ['DMA / ring tamponlar (12 KB)', 12, C.violet],
    ['Boş', 73, 'rgba(255,255,255,0.18)'],
  ];
  let sx = 904;
  const sw = 612;
  sram.forEach((s, i) => {
    const w0 = (s[1] / 128) * sw;
    rr(ctx, sx, 568, w0 - 2, 22, 5, withAlpha(s[2], 0.86));
    sx += w0;
  });
  const leg = [['.data/.bss', '18 KB', C.amber], ['heap', '20 KB', b], ['yığınlar', '5 KB', a], ['DMA', '12 KB', C.violet], ['boş', '73 KB', 'rgba(200,218,242,0.6)']];
  leg.forEach((l, i) => {
    const xx = 904 + (i % 3) * 206, yy = 620 + Math.floor(i / 3) * 28;
    circle(ctx, xx + 4, yy - 4, 4, { fill: withAlpha(l[2], 0.9) });
    text(ctx, `${l[0]} · ${l[1]}`, xx + 16, yy, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(214,228,248,0.8)' });
  });
  text(ctx, 'uxTaskGetStackHighWaterMark: kontrol 96 B · comm 132 B · log 54 B (pay güvenli)', 904, 704, { size: 10.6, family: 'mono', weight: 600, color: withAlpha(C.green, 0.86) });
  text(ctx, 'SystemView izleme: görev çalışma süreleri ve bağlam değişimleri kayıt altında.', 904, 730, { size: 10.4, family: 'mono', color: 'rgba(206,222,246,0.58)' });
}

export function renderCh09(E) {
  E.backdrop();
  const fns = [scene1, scene2, scene3, scene4, scene5];
  (fns[E.sceneIndex] || fns[0])(E);
}
