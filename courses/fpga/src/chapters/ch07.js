// Bölüm 07 — Simülasyon ve Doğrulama (4 sahne)
import * as K from './kit.js';
const { D, C, T, tag, panel, ep, withAlpha, mod, clamp, lerp, TAU, polyline, pulsesAlong, clockWave, bitWave, busWave, shadeWindow, vLine, cursorLine, rowLabel, meter, led, statCard, pill } = K;

function box(ctx, x, y, w, h, title, sub, color, opts = {}) {
  const { alpha = 1, active = 0, dash = null } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  D.roundRect(ctx, x, y, w, h, 13); ctx.fillStyle = withAlpha(color, 0.09 + 0.06 * active); ctx.fill();
  ctx.strokeStyle = withAlpha(color, 0.45 + 0.4 * active); ctx.lineWidth = 1.6; if (dash) ctx.setLineDash(dash); ctx.stroke(); ctx.setLineDash([]);
  T(ctx, title, x + w / 2, y + h / 2 - (sub ? 8 : -1), { size: 15, family: 'display', weight: 600, color: '#f5f9fe', align: 'center', baseline: 'middle' });
  if (sub) T(ctx, sub, x + w / 2, y + h / 2 + 14, { size: 10.5, family: 'mono', weight: 600, color, align: 'center', baseline: 'middle' });
  ctx.restore();
}

// ---------------------------------------------------------------------------
// s1 — Testbench: Doğruluğun Aynası
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Testbench: Doğruluğun Aynası', 'Uyaran üretilir, DUT yanıt verir, monitör örnekler, skor tahtası karşılaştırır.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.32);
  const vecNo = 1 + Math.floor(clock * 2.2) % 64;
  const ok = (vecNo % 11) !== 0;

  // Sol: testbench mimarisi
  const P = { x: 60, y: 200, w: 960, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'TESTBENCH — KATMANLI DOĞRULAMA ORTAMI', P.x + 22, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.15 });
  // büyük kesikli çerçeve
  D.roundRect(ctx, P.x + 22, P.y + 48, P.w - 44, 236, 18); ctx.strokeStyle = withAlpha(a, 0.35); ctx.lineWidth = 1.6; ctx.setLineDash([8, 7]); ctx.stroke(); ctx.setLineDash([]);
  T(ctx, 'testbench.sv (sentezlenmez)', P.x + 40, P.y + 72, { size: 10.5, family: 'mono', weight: 600, color: C.faint });
  const by = P.y + 110;
  // Driver
  box(ctx, P.x + 42, by, 156, 86, 'Driver', 'saat · rst · vektör', C.amber, { active: 0.5 + 0.5 * Math.sin(clock * 3) });
  // DUT
  const dutX = P.x + 300;
  box(ctx, dutX, by - 10, 184, 106, 'DUT', 'sayaç / çekirdek', a, { active: 0.5 + 0.5 * Math.sin(clock * 3 + 1) });
  // Monitor
  box(ctx, P.x + 584, by, 156, 86, 'Monitor', 'çıkışı örnekle', b, { active: 0.5 + 0.5 * Math.sin(clock * 3 + 2) });
  // Scoreboard
  box(ctx, P.x + 792, by, 134, 86, 'Scoreboard', 'beklenen = gerçek', C.mint, { active: 0.5 + 0.5 * Math.sin(clock * 3 + 3) });
  // bağlantılar
  const links = [
    [[P.x + 198, by + 43], [dutX, by + 43]], [[dutX + 184, by + 43], [P.x + 584, by + 43]], [[P.x + 740, by + 43], [P.x + 792, by + 43]],
  ];
  links.forEach((p, i) => {
    polyline(ctx, p, { color: withAlpha([C.amber, a, b][i], 0.6), lw: 3 });
    pulsesAlong(ctx, p, clock, { count: 2, speed: 0.65, size: 4.2, color: [C.amber, a, b][i], tail: 0.06 });
  });
  // vektör paketi
  for (let i = 0; i < 5; i++) {
    const s2 = mod(clock * 0.5 + i * 0.2, 1);
    const px = lerp(P.x + 198, dutX, s2), py = by + 43 + Math.sin(s2 * Math.PI) * -10;
    D.roundRect(ctx, px - 17, py - 11, 34, 22, 5); ctx.fillStyle = withAlpha(C.amber, 0.3); ctx.fill(); ctx.strokeStyle = C.amber; ctx.lineWidth = 1.1; ctx.stroke();
    T(ctx, `v${vecNo}`, px, py + 1, { size: 9.5, family: 'mono', weight: 700, color: '#fff', align: 'center', baseline: 'middle' });
  }
  // saat/rst jeneratörü
  T(ctx, 'CLK + RST üreteci', P.x + 42, by + 120, { size: 10.5, family: 'mono', weight: 600, color: C.dim });
  clockWave(ctx, P.x + 42, by + 148, 300, 20, 6, { phase: 0.2, color: b, lw: 2.2, glow: 5 });
  // sonuç şeridi
  const res = [
    ['İşlenen vektör', `${vecNo} / 64`, a], ['Hata sayacı', ok ? '0' : '1', ok ? C.mint : C.red], ['Durum', ok ? 'PASS' : 'MISMATCH', ok ? C.mint : C.red],
  ];
  res.forEach(([l, v, col], i) => {
    const bx = P.x + 42 + i * 306, byy = P.y + 308;
    D.roundRect(ctx, bx, byy, 282, 82, 12); ctx.fillStyle = withAlpha(col, 0.09); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.38); ctx.lineWidth = 1.3; ctx.stroke();
    T(ctx, l, bx + 16, byy + 26, { size: 10.5, family: 'mono', weight: 600, color: C.dim });
    T(ctx, v, bx + 16, byy + 58, { size: 23, family: 'mono', weight: 600, color: col });
  });
  T(ctx, 'Testbench tasarımın kendisine dokunmaz; onu kullanıcı gibi sürer ve gözler.', P.x + 22, P.y + P.h - 12, { size: 11.5, color: C.dim });

  // Sağ: mini kod + doğrulama piramidi
  const R = { x: 1044, y: 200, w: 496, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'İYİ TESTBENCH’İN PARÇALARI', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const parts = [
    ['Driver', 'Saat, reset ve işlemleri üretir', C.amber, 0.92],
    ['Monitor', 'Çıkışları doğru anda örnekler', b, 0.76],
    ['Scoreboard', 'Beklenen ile gerçeği karşılaştırır', C.mint, 0.6],
    ['Assertion', 'Protokol kurallarını her an denetler', a, 0.44],
  ];
  parts.forEach(([h, s, col, frac], i) => {
    const yy = R.y + 54 + i * 68;
    D.roundRect(ctx, R.x + 22, yy, R.w - 44, 56, 11); ctx.fillStyle = withAlpha(col, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.32); ctx.lineWidth = 1.2; ctx.stroke();
    T(ctx, h, R.x + 36, yy + 24, { size: 14, family: 'display', weight: 600, color: col });
    T(ctx, s, R.x + 36, yy + 44, { size: 11.2, color: C.dim });
    meter(ctx, R.x + R.w - 100, yy + 22, 62, 8, frac, { color: col });
  });
  T(ctx, 'Hata mesajı zamanı, sinyalleri ve beklenen değeri içermeli.', R.x + 22, R.y + 356, { size: 11.5, color: C.dim });
  T(ctx, 'Simülasyonda yakalanan hata en ucuz hatadır.', R.x + 22, R.y + 382, { size: 11.5, family: 'mono', weight: 600, color: C.mint });
  void k1; void k2;

  // Alt kartlar
  const cards = [
    ['DRIVER', 'uyaranı üretir', 'Saat, reset, işlem ve veri vektörlerini uygular', C.amber, ep(u, 0.04, 0.16)],
    ['MONITOR + SCOREBOARD', 'örnekle ve karşılaştır', 'Çıkışı doğru kenarda yakalar; beklenenle otomatik kıyaslar', b, ep(u, 0.14, 0.3)],
    ['ASSERTION', 'protokolü her an denetle', 'req → ack gecikmesi gibi kuralları çevrim çevrim doğrular', C.mint, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s2 — Dalga Formu Okuma
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Dalga Formu Okuma', 'Kenarları, istek/cevap sırasını ve otobüs geçerliliğini zaman ekseninde okuyun.');
  const k1 = ep(u, 0.03, 0.15);
  // Ana dalga paneli
  const P = { x: 60, y: 200, w: 1480, h: 316 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'DALGA GÖRÜNTÜLEYİCİ — req / valid / ready / data / ack', P.x + 22, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.15 });
  const x0 = P.x + 150, x1 = P.x + P.w - 28, w = x1 - x0, NC = 10;
  const ux = (c) => x0 + (c / NC) * w;
  const rows = { clk: P.y + 58, rst: P.y + 94, req: P.y + 126, valid: P.y + 160, ready: P.y + 194, data: P.y + 238, ack: P.y + 280 };
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 1;
  for (let i = 0; i <= NC; i++) { ctx.beginPath(); ctx.moveTo(ux(i), P.y + 38); ctx.lineTo(ux(i), P.y + 300); ctx.stroke(); }
  ctx.restore();
  for (let i = 0; i < NC; i++) T(ctx, String(i + 1), ux(i + 0.5), P.y + 312, { size: 10, family: 'mono', color: C.faint, align: 'center' });
  rowLabel(ctx, 'clk', x0 - 14, rows.clk, { color: b, size: 12 });
  clockWave(ctx, x0, rows.clk, w, 18, NC, { phase: 0.15, color: b, lw: 2.4, glow: 6 });
  rowLabel(ctx, 'rst_n', x0 - 14, rows.rst, { color: C.red, size: 12 });
  bitWave(ctx, x0, rows.rst, w, 18, [{ from: 0, to: 1.2, v: 1 }, { from: 1.2, to: NC, v: 0 }], NC, { color: C.red, lw: 2.2, glow: 4 });
  rowLabel(ctx, 'req', x0 - 14, rows.req, { color: C.amber, size: 12 });
  bitWave(ctx, x0, rows.req, w, 20, [{ from: 0, to: 2.2, v: 0 }, { from: 2.2, to: 6.2, v: 1 }, { from: 6.2, to: NC, v: 0 }], NC, { color: C.amber, lw: 2.4, glow: 6 });
  rowLabel(ctx, 'valid', x0 - 14, rows.valid, { color: a, size: 12 });
  bitWave(ctx, x0, rows.valid, w, 20, [{ from: 0, to: 2.2, v: 0 }, { from: 2.2, to: 5.2, v: 1 }, { from: 5.2, to: 6.2, v: 0 }, { from: 6.2, to: NC, v: 0 }], NC, { color: a, lw: 2.4, glow: 6 });
  rowLabel(ctx, 'ready', x0 - 14, rows.ready, { color: C.mint, size: 12 });
  bitWave(ctx, x0, rows.ready, w, 20, [{ from: 0, to: 3.3, v: 0 }, { from: 3.3, to: 4.3, v: 1 }, { from: 4.3, to: 5.3, v: 0 }, { from: 5.3, to: 6.2, v: 1 }, { from: 6.2, to: NC, v: 0 }], NC, { color: C.mint, lw: 2.4, glow: 6 });
  rowLabel(ctx, 'data[7:0]', x0 - 14, rows.data, { color: C.amber, size: 11.5 });
  busWave(ctx, x0, rows.data, w, 28, [
    { from: 0, to: 2.2, label: '—', color: C.dim }, { from: 2.2, to: 4.3, label: '0xA5', color: C.amber },
    { from: 4.3, to: 5.3, label: '0xA5 (bekle)', color: C.red }, { from: 5.3, to: 6.2, label: '0xA5 ✓', color: C.mint }, { from: 6.2, to: NC, label: '—', color: C.dim },
  ], NC, { color: C.amber, size: 10.5 });
  rowLabel(ctx, 'ack', x0 - 14, rows.ack, { color: C.mint, size: 12 });
  bitWave(ctx, x0, rows.ack, w, 20, [{ from: 0, to: 6.0, v: 0 }, { from: 6.0, to: 6.8, v: 1 }, { from: 6.8, to: NC, v: 0 }], NC, { color: C.mint, lw: 2.4, glow: 6 });
  // transfer anı: valid & ready ilk kez 4.3'te (5. kenar) ve 6.2'de? İlk transfer 4.3'te: valid 2.2..5.2, ready 3.3..4.3 -> 4.3 kenarında ikisi de 1? ready 4.3'te düşüyor → 4.3 kenarında önceki değer 1, tam o kenarda transfer olur.
  const tx1 = 4.3;
  vLine(ctx, ux(tx1), rows.valid - 26, rows.ack + 26, { color: C.mint, lw: 2, dash: [5, 4] });
  T(ctx, 'VALID ∧ READY = 1 → transfer!', ux(tx1) + 8, P.y + 48, { size: 11, family: 'mono', weight: 700, color: C.mint });
  D.glowDot(ctx, ux(tx1), rows.data, 5, C.mint, 14, 1);
  // ihlal gösterimi: data 4.3'te değişiyor (ready düştükten sonra valid yüksekken veri değişti → protokol ihlali)
  vLine(ctx, ux(4.3), rows.data - 22, rows.valid + 16, { color: C.red, lw: 1.8, dash: null });
  T(ctx, '⚠ VALID düşerken data değişti', ux(4.3) - 8, rows.ack - 18, { size: 10.5, family: 'mono', weight: 700, color: C.red, align: 'right' });
  // gecikme ölçümü: req (2.2) → ack (6.0) = 3.8 çevrim
  D.arrow(ctx, ux(2.2), rows.req - 20, ux(6.0), rows.req - 20, { color: C.amber, lw: 2, head: 8 });
  T(ctx, `gecikme = 3,8 çevrim`, (ux(2.2) + ux(6.0)) / 2, rows.req - 26, { size: 11, family: 'mono', weight: 600, color: C.amber, align: 'center' });
  // imleç
  const cur = mod(clock * 0.5, 1) * NC;
  cursorLine(ctx, ux(cur), P.y + 38, P.y + 300, { color: '#fff', alpha: 0.55 });

  // Alt sol: ölçümler
  const L = { x: 60, y: 452 - 0, w: 0, h: 0 };
  void L;
  // Alt kartlar (satır 636)
  const cards = [
    ['GEÇERLİ TRANSFER', '4. çevrim kenarı', 'VALID ve READY aynı kenarda 1 iken data 0xA5 kabul edilir', C.mint, ep(u, 0.04, 0.16)],
    ['PROTOKOL İHLALİ', 'READY düşerken veri değişti', 'VALID yüksekken data sabit kalmalı; yoksa yanlış örneklenir', C.red, ep(u, 0.14, 0.3)],
    ['BEKLEME (BACKPRESSURE)', 'ready = 0 → 1 çevrim', 'Alıcı hazır değilken gönderici VALID ve veriyi sabit tutar', C.amber, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
  void k1;

  // Alt açıklama paneli (452..620)
  panel(ctx, 60, 524, 1480, 100, { fill: 'rgba(9,15,29,0.72)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
  T(ctx, 'DALGA OKUMA KONTROL LİSTESİ', 84, 550, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.3 });
  const checks = [
    ['1', 'Saat periyodunu doğrula', 'T = 10 ns (100 MHz); her çevrim bir sütun'],
    ['2', 'Reset’in bırakıldığı kenarı bul', 'rst_n 1. çevrimde düşük → 2. kenarda serbest'],
    ['3', 'İstek → onay gecikmesini say', 'req yükseldi (2.2) → ack (6.0): 3,8 çevrim'],
    ['4', 'Otobüsün geçerli aralığını kontrol et', 'valid = 1 iken data değişiyorsa protokol ihlali'],
  ];
  checks.forEach(([no, h, s], i) => {
    const bx = 84 + (i % 2) * 720, by = 566 + Math.floor(i / 2) * 28;
    D.circle(ctx, bx + 12, by + 10, 11, { fill: withAlpha(a, 0.18), stroke: withAlpha(a, 0.6), lw: 1.2 });
    T(ctx, no, bx + 12, by + 11, { size: 11, family: 'mono', weight: 700, color: a, align: 'center', baseline: 'middle' });
    T(ctx, `${h} — ${s}`, bx + 34, by + 11, { size: 11.8, family: 'mono', weight: 500, color: '#dfe8f8', baseline: 'middle' });
  });
}

// ---------------------------------------------------------------------------
// s3 — Self-Checking ve Golden Model
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Self-Checking ve Golden Model', 'Altın model bekleneni üretir, skor tahtası DUT’un çıktısıyla karşılaştırır; test kendini yargılar.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.32);
  const step = Math.floor(clock * 1.15);
  const seed = 20261218;
  const total = 48;
  const idx = step % total;
  const bad = idx === 17 || idx === 31;
  const sent = idx;
  const errs = Math.floor(idx / 18) + (idx >= 18 ? (idx === 31 ? 0 : 0) : 0);
  // Her 16 vektörde bir hata varmış gibi: 17 ve 33. vektörler hatalı, şu anki indekse göre say
  const curIdx = (step % 36) + 1;
  const errCount = curIdx >= 17 ? 1 + (curIdx >= 33 ? 1 : 0) : 0;
  const curBad = curIdx === 17 || curIdx === 33;

  // Sol: veri akışı
  const P = { x: 60, y: 200, w: 960, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'ALTIN MODEL + DUT — AYNI UYARAN, İKİ YOL', P.x + 22, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  // Driver (sol)
  box(ctx, P.x + 24, P.y + 74, 136, 82, 'Uyaran', `tohum ${seed}`, C.amber, { active: 0.5 + 0.5 * Math.sin(clock * 4) });
  T(ctx, 'rastgele (a, b)', P.x + 24, P.y + 176, { size: 10.5, family: 'mono', color: C.dim });
  // iki yol
  const gmX = P.x + 224, gmY = P.y + 54, dutY = P.y + 168;
  D.roundRect(ctx, gmX, gmY, 256, 92, 13); ctx.fillStyle = withAlpha(b, 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.65); ctx.lineWidth = 1.6; ctx.stroke();
  T(ctx, 'ALTIN MODEL (Python)', gmX + 128, gmY + 28, { size: 13.5, family: 'display', weight: 600, color: b, align: 'center' });
  T(ctx, 'expected = (a + b) & 0xFF', gmX + 128, gmY + 54, { size: 12, family: 'mono', weight: 600, color: '#f4f8ff', align: 'center' });
  T(ctx, 'bağımsız referans', gmX + 128, gmY + 76, { size: 10.5, family: 'mono', color: C.faint, align: 'center' });
  D.roundRect(ctx, gmX, dutY, 256, 92, 13); ctx.fillStyle = withAlpha(a, 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.65); ctx.lineWidth = 1.6; ctx.stroke();
  T(ctx, 'DUT (Verilog → sentez)', gmX + 128, dutY + 28, { size: 13.5, family: 'display', weight: 600, color: a, align: 'center' });
  T(ctx, '8 bit toplayıcı (RTL)', gmX + 128, dutY + 54, { size: 12, family: 'mono', weight: 600, color: '#f4f8ff', align: 'center' });
  T(ctx, 'sentezlenebilir donanım', gmX + 128, dutY + 76, { size: 10.5, family: 'mono', color: C.faint, align: 'center' });
  // uyaran dağıtımı
  const dOut = [P.x + 160, P.y + 115];
  const pA = [[dOut[0], dOut[1]], [P.x + 190, dOut[1]], [P.x + 190, gmY + 46], [gmX, gmY + 46]];
  const pB = [[dOut[0], dOut[1]], [P.x + 190, dOut[1]], [P.x + 190, dutY + 46], [gmX, dutY + 46]];
  polyline(ctx, pA, { color: withAlpha(C.amber, 0.6), lw: 2.4 }); polyline(ctx, pB, { color: withAlpha(C.amber, 0.6), lw: 2.4 });
  pulsesAlong(ctx, pA, clock, { count: 2, speed: 0.7, size: 3.8, color: C.amber, tail: 0.05 });
  pulsesAlong(ctx, pB, clock, { count: 2, speed: 0.7, size: 3.8, color: C.amber, tail: 0.05 });
  // Scoreboard
  const sbX = P.x + 590, sbY = P.y + 74, sbW = 168, sbH = 186;
  D.roundRect(ctx, sbX, sbY, sbW, sbH, 15); ctx.fillStyle = withAlpha(C.mint, 0.08); ctx.fill(); ctx.strokeStyle = withAlpha(C.mint, 0.65); ctx.lineWidth = 1.8; ctx.stroke();
  T(ctx, 'SKOR TAHTASI', sbX + sbW / 2, sbY + 28, { size: 13, family: 'mono', weight: 700, color: C.mint, align: 'center', ls: 1.1 });
  T(ctx, 'beklenen', sbX + sbW / 2, sbY + 60, { size: 10.5, family: 'mono', color: C.dim, align: 'center' });
  T(ctx, 'vs', sbX + sbW / 2, sbY + 84, { size: 11, family: 'mono', color: C.faint, align: 'center' });
  T(ctx, 'gerçek', sbX + sbW / 2, sbY + 108, { size: 10.5, family: 'mono', color: C.dim, align: 'center' });
  D.line(ctx, sbX + 24, sbY + 124, sbX + sbW - 24, sbY + 124, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  T(ctx, curBad ? 'MISMATCH' : 'MATCH', sbX + sbW / 2, sbY + 150, { size: 16, family: 'mono', weight: 700, color: curBad ? C.red : C.mint, align: 'center' });
  const q = [[sbX, sbY + 60], [sbX - 22, sbY + 60], [sbX - 22, sbY + 100], [gmX + 256, gmY + 46]];
  polyline(ctx, q, { color: withAlpha(b, 0.55), lw: 2.2 });
  polyline(ctx, [[gmX + 256, dutY + 46], [P.x + 548, dutY + 46], [P.x + 548, sbY + 100], [sbX, sbY + 100]], { color: withAlpha(a, 0.55), lw: 2.2 });
  // skor tahtasından sonuç + hata
  D.arrow(ctx, sbX + sbW, sbY + 93, sbX + sbW + 76, sbY + 93, { color: withAlpha(C.mint, 0.8), lw: 2.4, head: 9 });
  D.roundRect(ctx, sbX + sbW + 88, sbY + 48, 90, 90, 14); ctx.fillStyle = withAlpha(curBad ? C.red : C.mint, 0.14); ctx.fill(); ctx.strokeStyle = withAlpha(curBad ? C.red : C.mint, 0.7); ctx.lineWidth = 1.8; ctx.stroke();
  T(ctx, curBad ? 'FAIL' : 'PASS', sbX + sbW + 133, sbY + 86, { size: 16, family: 'mono', weight: 700, color: curBad ? C.red : C.mint, align: 'center' });
  T(ctx, 'test', sbX + sbW + 133, sbY + 108, { size: 10.5, family: 'mono', color: C.dim, align: 'center' });
  // alt: vektör ilerlemesi
  const py = P.y + 310;
  T(ctx, `vektör ${curIdx} / 36  ·  işlenen vektör: ${sent + 1}  ·  hata sayacı: ${errCount}`, P.x + 24, py, { size: 13.5, family: 'mono', weight: 600, color: curBad ? C.red : '#f4f8ff' });
  // skor tahtası kuyruğu (mini kutular)
  for (let i = 0; i < 12; i++) {
    const vi = curIdx - 11 + i;
    if (vi < 1) continue;
    const isBad = vi === 17 || vi === 33;
    const bx = P.x + 24 + i * 76, by = py + 20;
    D.roundRect(ctx, bx, by, 68, 34, 7); ctx.fillStyle = withAlpha(isBad ? C.red : C.mint, vi <= curIdx ? 0.18 : 0.04); ctx.fill(); ctx.strokeStyle = withAlpha(isBad ? C.red : C.mint, vi === curIdx ? 0.95 : 0.28); ctx.lineWidth = vi === curIdx ? 1.8 : 1; ctx.stroke();
    T(ctx, `v${vi}`, bx + 34, by + 18, { size: 11, family: 'mono', weight: 600, color: isBad ? C.red : C.dim, align: 'center', baseline: 'middle' });
  }
  T(ctx, 'Hata anında: zaman, vektör no, tohum, beklenen ve gerçek değer raporlanır.', P.x + 24, P.y + P.h - 18, { size: 11.5, color: C.dim });
  // günlük penceresi sağ üstte
  T(ctx, `tohum = ${seed}  (tekrar üretilebilir)`, P.x + P.w - 24, P.y + 28, { size: 11, family: 'mono', weight: 600, color: C.amber, align: 'right' });

  // Sağ: hata günlüğü + neden gerekli
  const R = { x: 1044, y: 200, w: 496, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'HATA GÜNLÜĞÜ (LOG)', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const logLines = [
    ['SIM LOG · tb_alu', C.dim],
    ['seed = 20261218', C.amber],
    [`#${String(1717).padStart(4, '0')}  a=200 b=100  exp=44  got=45`, C.red],
    ['        time = 3417 ns  @(posedge clk)', C.dim],
    ['        ERROR: mismatch (vektör 17)', C.red],
    ['#3417  PASS  10000 vektör tarandı', C.mint],
  ];
  logLines.forEach(([l, col], i) => T(ctx, l, R.x + 24, R.y + 62 + i * 24, { size: 10.8, family: 'mono', weight: i === 2 || i === 4 ? 600 : 500, color: col }));
  D.line(ctx, R.x + 22, R.y + 214, R.x + R.w - 22, R.y + 214, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  T(ctx, 'NEDEN ALTIN MODEL?', R.x + 22, R.y + 242, { size: 11.5, family: 'mono', weight: 600, color: C.mint, ls: 1.1 });
  T(ctx, 'Aynı formülü aynı hatayla iki yere kopyalarsanız', R.x + 22, R.y + 272, { size: 12, color: C.dim });
  T(ctx, 'test her zaman “geçer”. Referans bağımsız yazılmalı;', R.x + 22, R.y + 294, { size: 12, color: C.dim });
  T(ctx, 'mümkünse farklı dilde ve farklı kişi tarafından.', R.x + 22, R.y + 316, { size: 12, color: C.dim });
  T(ctx, 'Testin geçmesi için: hata sayacı = 0 ve', R.x + 22, R.y + 350, { size: 12, family: 'mono', weight: 600, color: '#f5f9fe' });
  T(ctx, 'beklenen işlem sayısına ulaşılmış olması gerekir.', R.x + 22, R.y + 372, { size: 12, family: 'mono', weight: 600, color: '#f5f9fe' });
  void k1; void k2; void bad; void errs;

  // Alt kartlar
  const cards = [
    ['ALTIN MODEL', 'bağımsız referans', 'Üst düzey dille yazılır; beklenen çıktıyı üretir', b, ep(u, 0.04, 0.16)],
    ['SKOR TAHTASI', 'expected ↔ actual', 'Her vektörü kıyaslar, hata sayar, ilk uyuşmazlığı raporlar', C.mint, ep(u, 0.14, 0.3)],
    ['TOHUM (SEED)', 'tekrar üretilebilirlik', 'Aynı tohum aynı diziyi verir; hata deterministik tekrarlanır', C.amber, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s4 — Kapsam ve Formal
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Kapsam ve Formal', 'Kapsam hangi durumların sınandığını ölçer; formal yöntemler durum uzayını matematiksel tarar.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.32);
  const totalBins = 24;
  const binsHit = clamp(Math.floor((0.25 + 0.72 * k2) * totalBins), 0, totalBins);
  const fillSet = new Set(); for (let i = 0; i < totalBins; i++) { const order = (i * 7) % totalBins; if (order < binsHit) fillSet.add(i); }
  const pct = Math.round((fillSet.size / totalBins) * 100);

  // Sol: kapsam ızgarası
  const P = { x: 60, y: 200, w: 780, h: 244 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'FONKSİYONEL KAPSAM — 4 KOMUT × 6 SINIR DURUMU', P.x + 22, P.y + 28, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.05 });
  T(ctx, `kapsam = %${pct}  (${fillSet.size}/${totalBins} kutu)`, P.x + P.w - 22, P.y + 28, { size: 13, family: 'mono', weight: 600, color: pct >= 95 ? C.mint : C.amber, align: 'right' });
  const ops = ['ADD', 'SUB', 'AND', 'OR'];
  const corners = ['0', 'MAX', 'NEG', 'OVF', 'Z', 'RND'];
  const gx = P.x + 112, gy = P.y + 82, cw = 104, ch = 40;
  corners.forEach((c, j) => T(ctx, c, gx + j * cw + cw / 2, gy - 12, { size: 10.2, family: 'mono', weight: 600, color: C.dim, align: 'center' }));
  ops.forEach((op, r) => {
    T(ctx, op, gx - 14, gy + r * ch + ch / 2 + 1, { size: 12, family: 'mono', weight: 600, color: b, align: 'right', baseline: 'middle' });
    for (let c = 0; c < 6; c++) {
      const i = r * 6 + c, on = fillSet.has(i);
      const x = gx + c * cw, y = gy + r * ch;
      D.roundRect(ctx, x + 3, y + 2, cw - 6, ch - 5, 7);
      ctx.fillStyle = on ? withAlpha(C.mint, 0.22 + 0.07 * Math.sin(clock * 5 + i)) : 'rgba(255,255,255,0.03)'; ctx.fill();
      ctx.strokeStyle = on ? withAlpha(C.mint, 0.75) : 'rgba(255,255,255,0.1)'; ctx.lineWidth = on ? 1.5 : 1; ctx.stroke();
      T(ctx, on ? '✓' : '·', x + cw / 2, y + ch / 2 + 1, { size: on ? 16 : 15, family: 'mono', weight: 700, color: on ? C.mint : 'rgba(214,228,246,0.25)', align: 'center', baseline: 'middle' });
    }
  });
  const missing = []; for (let i = 0; i < totalBins; i++) if (!fillSet.has(i)) missing.push(ops[Math.floor(i / 6)] + '×' + corners[i % 6]);
  T(ctx, missing.length ? 'Kalan delikler: ' + missing.slice(0, 4).join(' · ') + (missing.length > 4 ? ' …' : '') : 'Tüm kutular dolu ✓ — kapsam %100', P.x + 22, P.y + P.h - 14, { size: 11, family: 'mono', weight: 600, color: missing.length ? C.amber : C.mint });

  // Sağ: formal
  const R = { x: 864, y: 200, w: 676, h: 244 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'FORMAL DOĞRULAMA — DURUM UZAYINI TARA', R.x + 22, R.y + 28, { size: 11.2, family: 'mono', weight: 600, color: b, ls: 1.05 });
  D.roundRect(ctx, R.x + R.w - 206, R.y + 12, 186, 34, 9); ctx.fillStyle = withAlpha(C.mint, 0.12); ctx.fill(); ctx.strokeStyle = withAlpha(C.mint, 0.5); ctx.lineWidth = 1.3; ctx.stroke();
  T(ctx, '✓ İDDİA KANITLANDI', R.x + R.w - 113, R.y + 30, { size: 11.5, family: 'mono', weight: 700, color: C.mint, align: 'center', baseline: 'middle' });
  const depth = Math.floor(mod(clock * 0.25, 1) * 140) + 4;
  T(ctx, `aranan derinlik: ${depth} çevrim · iddia: req |→ ##[1:4] ack`, R.x + 22, R.y + 52, { size: 11, family: 'mono', color: C.dim });
  const sx0 = R.x + 30, sy0 = R.y + 64, cols = 16, rows = 7, cell = 25;
  const explored = clamp(Math.floor((0.18 + 0.8 * k2) * (cols * rows)), 0, cols * rows);
  for (let i = 0; i < cols * rows; i++) {
    const r = Math.floor(i / cols), c = i % cols;
    const on = i < explored, edge = on && i >= explored - 6;
    const x = sx0 + c * cell, y = sy0 + r * cell;
    D.circle(ctx, x + 8, y + 8, on ? 4.2 : 3, { fill: on ? withAlpha(edge ? C.amber : b, edge ? 1 : 0.65) : 'rgba(255,255,255,0.07)' });
    if (edge) D.circle(ctx, x + 8, y + 8, 9 + 2 * Math.sin(clock * 8 + i), { stroke: withAlpha(C.amber, 0.6), lw: 1.2 });
  }
  T(ctx, `taranan durum: ${explored}/${cols * rows} düğüm · karşı örnek yok`, R.x + R.w - 22, R.y + R.h - 16, { size: 10.8, family: 'mono', weight: 600, color: C.mint, align: 'right' });

  // Alt panel: simülasyon vs formal
  panel(ctx, 60, 456, 1480, 168, { fill: 'rgba(9,15,29,0.72)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
  T(ctx, 'SİMÜLASYON mu FORMAL mı? — BİRBİRİNİ TAMAMLAR', 84, 484, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.25 });
  const cols2 = [
    ['SİMÜLASYON', 'Hatanın varlığını gösterir', 'Sonlu sayıda uyaran dener; kapsam %100 olsa bile kanıt değildir', b],
    ['FORMAL', 'Hatanın yokluğunu kanıtlar', 'Durum uzayını sembolik tarar; ihlal varsa karşı örnek (dalga) verir', C.mint],
    ['BİRLİKTE', 'Endüstri standardı akış', 'Kontrol/FSM/protokol → formal; veri yolu ve sistem → kısıtlı rastgele + kapsam', C.amber],
  ];
  cols2.forEach(([h, v, s2, col], i) => {
    const bx = 84 + i * 484;
    D.roundRect(ctx, bx, 500, 456, 104, 12); ctx.fillStyle = withAlpha(col, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.3); ctx.lineWidth = 1.2; ctx.stroke();
    T(ctx, h, bx + 16, 524, { size: 11.2, family: 'mono', weight: 700, color: col, ls: 1.2 });
    T(ctx, v, bx + 16, 550, { size: 15, family: 'display', weight: 600, color: '#f5f9fe' });
    T(ctx, s2, bx + 16, 576, { size: 10.8, color: C.dim });
  });
  void k1;

  // Alt kartlar
  const cards = [
    ['KAPSAM', `%${pct} kapanış`, 'Sınanan durumları gösterir; delikler yeni test ister', C.mint, ep(u, 0.04, 0.16)],
    ['FORMAL', 'kanıt veya karşı örnek', 'Sembolik tarama; sınırlı derinlikte hatasızlık kanıtı', b, ep(u, 0.14, 0.3)],
    ['BOŞLUK DOLDURMA', 'kısıtlı rastgele + directed', 'Nadir köşeleri hedefleyen kısıtlar ve yönlendirilmiş testler', C.amber, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s2, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s2, color: col, alpha: 0.25 + 0.75 * al }));
}

export function renderCh07(E) {
  const s = E.sc ?? E.sceneIndex ?? 0;
  if (s === 0) scene1(E); else if (s === 1) scene2(E); else if (s === 2) scene3(E); else scene4(E);
}
