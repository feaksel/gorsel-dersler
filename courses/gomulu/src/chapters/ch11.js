// Bölüm 11 — Düşük Güç, Güvenlik ve Ürünleşme (4 sahne)
import * as D from '../engine/draw.js';
import * as X from '../engine/embed.js';

const { TAU, clamp, lerp, prog, appear, withAlpha, mod, text, tag, panel, line, circle, arrow, roundRect, paragraph, photoCard } = D;
const ease = D.ease;
const { C, ep, pTitle, panelCard, rr, flowLine, flowDots, pulseRings, bitsRow, registerBox, chip, scope, digitalLane, stackWords, flowNode, statCard, progressBar, battery, miniPlot, hexDump, board } = X;

// ===========================================================================
// SAHNE 1 — Pil Ömrü Mühendisliği: Enerji Bütçesi
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Pil Ömrü Mühendisliği: Enerji Bütçesi', 'I_ort = Σ I_i·t_i / T; 9,9 s uyku (10 µA) + 0,1 s aktif (30 mA) → 309,9 µA → 220 mAh pil ≈ 29,6 gün.', { leadWidth: 560 });

  // Üst: görev döngüsü profili
  panelCard(ctx, 60, 165, 1480, 300, { accent: a });
  pTitle(ctx, 84, 197, 'GÖREV DÖNGÜSÜ · 10 SANİYELİK PERİYOT · AKIM (LOG ÖLÇEK)', a);
  const gx = 100, gy = 238, gw = 1400, gh = 160;
  // grid
  for (let i = 0; i <= 10; i++) {
    const xx = gx + (i / 10) * gw;
    line(ctx, xx, gy, xx, gy + gh, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    text(ctx, `${i} s`, xx, gy + gh + 20, { size: 9.6, family: 'mono', color: 'rgba(196,214,240,0.45)', align: 'center' });
  }
  // log ölçek: 10 µA → y=370, 30 mA → y=270
  const ySleep = gy + gh - 38, yActive = gy + 40;
  // uyku çizgisi
  rr(ctx, gx, ySleep - 3, gw * 0.99, 6, 3, withAlpha(C.sky, 0.55));
  // uyanık darbe (son %1)
  const ax = gx + gw * 0.99;
  ctx.save();
  ctx.fillStyle = withAlpha(a, 0.2);
  ctx.beginPath(); ctx.moveTo(gx + gw * 0.97, ySleep); ctx.lineTo(ax, ySleep); ctx.lineTo(ax + 2, yActive); ctx.lineTo(gx + gw, yActive); ctx.lineTo(gx + gw, ySleep); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = a; ctx.lineWidth = 2.6; ctx.beginPath();
  ctx.moveTo(gx, ySleep);
  for (let i = 0; i < 200; i++) { const s = i / 200; ctx.lineTo(gx + gw * 0.99 * s, ySleep + Math.sin(t * 3 + s * 30) * 1.4); }
  ctx.stroke();
  ctx.strokeStyle = a; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(gx + gw * 0.97, ySleep); ctx.lineTo(ax, ySleep); ctx.lineTo(ax, yActive); ctx.stroke();
  ctx.restore();
  D.glowDot(ctx, ax, yActive, 5, a, 18, 0.95);
  text(ctx, 'UYKU · 10 µA · 9,9 s', gx + 20, ySleep - 12, { size: 12, family: 'mono', weight: 700, color: withAlpha(C.sky, 0.9) });
  text(ctx, 'AKTİF · 30 mA · 0,1 s', 1458, 334, { size: 12, family: 'mono', weight: 700, color: a, align: 'right' });
  // zoom kartı
  rr(ctx, 1120, 230, 340, 84, 12, 'rgba(7,12,23,0.9)', withAlpha(a, 0.4), 1.3);
  text(ctx, '0,1 s aktif pencere (büyütülmüş)', 1136, 254, { size: 10.2, family: 'mono', weight: 600, color: 'rgba(206,222,246,0.66)' });
  rr(ctx, 1136, 270, 60, 28, 5, withAlpha(a, 0.85));
  text(ctx, '30 mA', 1204, 290, { size: 12, family: 'mono', weight: 700, color: a });
  text(ctx, '= sensör + radyo + CPU', 1204, 290, { size: 11, family: 'body', color: 'rgba(214,228,248,0.7)' });
  // imleç
  const cs = mod(t * 0.14, 1);
  const cx = gx + cs * gw;
  line(ctx, cx, gy - 2, cx, gy + gh + 2, { color: '#fff', lw: 1.4, alpha: 0.55 });
  circle(ctx, cx, cs < 0.99 ? ySleep : yActive, 4.5, { fill: '#fff' });
  // alt bilgi
  text(ctx, 'ortalama akım = alan / periyot', 84, 448, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(214,228,248,0.68)' });
  text(ctx, 'I_ort = (10 µA × 9,9 s + 30 mA × 0,1 s) / 10 s = 309,9 µA', 1508, 448, { size: 13, family: 'mono', weight: 700, color: C.green, align: 'right' });

  // Alt sol: hesap & pil
  panelCard(ctx, 60, 485, 720, 265, { accent: C.green });
  pTitle(ctx, 84, 517, 'PİL ÖMRÜ HESABI', C.green);
  text(ctx, '220 mAh / 0,3099 mA = 709,9 saat', 84, 560, { size: 21, family: 'display', weight: 600, color: '#f6f9fe' });
  text(ctx, '≈ 29,6 gün · CR2032 düğme pil', 84, 592, { size: 13, family: 'mono', weight: 700, color: C.green });
  // pil görseli (yavaşça boşalıyor)
  const lvl = 0.92 - 0.1 * mod(t / 14, 1);
  battery(ctx, 96, 660, 220, 62, lvl, { color: C.green, label: `220 mAh · %${Math.round(lvl * 100)}`, t });
  const usage = [
    ['Uyku payı', '9,9 µA', 0.03, C.sky],
    ['Aktif payı', '300 µA', 0.97, a],
  ];
  usage.forEach((r, i) => {
    const yy = 632 + i * 44;
    text(ctx, r[0], 370, yy + 9, { size: 11, family: 'mono', weight: 600, color: 'rgba(220,234,250,0.8)' });
    rr(ctx, 480, yy - 3, 260, 12, 6, 'rgba(255,255,255,0.07)');
    rr(ctx, 480, yy - 3, Math.max(5, 260 * r[2]), 12, 6, withAlpha(r[3], 0.86));
    text(ctx, r[1], 764, yy + 9, { size: 11, family: 'mono', weight: 700, color: r[3], align: 'right' });
  });
  text(ctx, 'ortalama akımın %97’si kısa aktif pencereden geliyor!', 370, 736, { size: 10.8, family: 'mono', weight: 600, color: withAlpha(a, 0.86) });

  // Alt sağ: iyileştirme
  panelCard(ctx, 800, 485, 740, 265, { accent: b });
  pTitle(ctx, 824, 517, 'AKTİF SÜREYİ KISMANIN ETKİSİ', b);
  const opt = [
    ['0,10 s aktif', '309,9 µA', '≈ 29,6 gün', a, 0.74],
    ['0,05 s aktif', '159,9 µA', '≈ 57,3 gün', b, 0.38],
    ['0,02 s aktif', '70,0 µA', '≈ 131,0 gün', C.green, 0.17],
  ];
  opt.forEach((r, i) => {
    const yy = 548 + i * 48;
    const on = Math.floor(mod(t * 0.6, 3)) === i;
    rr(ctx, 824, yy, 692, 40, 10, on ? withAlpha(r[3], 0.13) : 'rgba(255,255,255,0.03)', withAlpha(r[3], on ? 0.55 : 0.16), 1.1);
    text(ctx, r[0], 840, yy + 25, { size: 11.5, family: 'mono', weight: 700, color: r[3] });
    text(ctx, r[1], 1040, yy + 25, { size: 12, family: 'mono', weight: 600, color: '#f5f8fd' });
    text(ctx, r[2], 1500, yy + 25, { size: 11.5, family: 'mono', weight: 700, color: r[3], align: 'right' });
  });
  text(ctx, 'Kaldıraçlar: uyanma süresini kısalt · sensörleri güç kapısıyla kapat ·', 824, 704, { size: 10.8, family: 'mono', color: 'rgba(206,222,246,0.62)' });
  text(ctx, 'regülatörün kendi tüketimini (Iq) düşür · kullanılmayan pinleri sabitle.', 824, 726, { size: 10.8, family: 'mono', color: 'rgba(206,222,246,0.62)' });
}

// ===========================================================================
// SAHNE 2 — Güvenli Önyükleme ve Güven Kökü
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Güvenli Önyükleme ve Güven Kökü', 'Değiştirilemez ROM → imzası doğrulanmış bootloader → imzası doğrulanmış uygulama; doğrulanamayan kod çalışmaz.', { leadWidth: 540 });

  // Üst: güven zinciri
  panelCard(ctx, 60, 165, 1480, 300, { accent: a });
  pTitle(ctx, 84, 197, 'ZİNCİR: KÖK GÜVENDEN UYGULAMAYA', a);
  const chain = [
    ['BOOT ROM', 'değiştirilemez · kök güven', 195, C.violet],
    ['BOOTLOADER', 'Flash 0x08000000 · 32 KB', 545, a],
    ['UYGULAMA A', '0x08008000 · v1.4', 895, C.green],
    ['UYGULAMA B', '0x08040000 · v1.5', 1255, b],
  ];
  const verifyStep = Math.floor(mod(t * 0.7, 3));
  chain.forEach((c, i) => {
    const on = i === verifyStep || i === 0;
    flowNode(ctx, c[2], 292, 250, 76, c[0], c[1], { color: c[3], active: on, t, size: 13.5 });
    if (i < chain.length - 1) {
      const x1 = c[2] + 127, x2 = chain[i + 1][2] - 127;
      arrow(ctx, x1, 292, x2, 292, { color: withAlpha(C.green, 0.65), lw: 2.4, head: 9 });
      text(ctx, 'hash + imza', (x1 + x2) / 2, 274, { size: 10.2, family: 'mono', weight: 700, color: C.green, align: 'center' });
      flowDots(ctx, (s) => [lerp(x1, x2, s), 292], t, { count: 2, speed: 0.55, color: C.green, size: 3.6, offset: i * 0.2 });
    }
  });
  // saldırgan paketi engellenir
  const attY = 388;
  const attackX = 970;
  line(ctx, attackX, 330, attackX, 372, { color: withAlpha(C.red, 0.5), lw: 1.8, dash: [4, 5] });
  rr(ctx, attackX - 110, 372, 220, 34, 8, withAlpha(C.red, 0.14), withAlpha(C.red, 0.55), 1.3);
  text(ctx, '✕ imzasız paket', attackX, 394, { size: 11.5, family: 'mono', weight: 700, color: C.red, align: 'center' });
  text(ctx, 'doğrulama başarısız → çalıştırılmaz', 1110, 394, { size: 11, family: 'mono', color: 'rgba(206,222,246,0.62)' });
  text(ctx, 'Her halka bir sonrakini çalıştırmadan önce SHA-256 özetini ve ECDSA P-256 / Ed25519 imzasını doğrular.', 84, 438, { size: 12, family: 'mono', weight: 600, color: 'rgba(214,228,248,0.74)' });

  // Alt sol: RDP seviyeleri
  panelCard(ctx, 60, 485, 720, 265, { accent: C.red });
  pTitle(ctx, 84, 517, 'STM32F4 OKUMA KORUMASI · RDP SEVİYELERİ', C.red);
  const levels = [
    ['Seviye 0', 'Açık', 'SWD ve Flash okuma serbest', 'geliştirme', C.green],
    ['Seviye 1', 'Kilitli', 'SWD kısıtlı; toplu silme ile geri alınır (cihaz sıfırlanır)', 'üretim', b],
    ['Seviye 2', 'Kalıcı', 'SWD kalıcı kapanır; geri dönüş yok', 'yalnız güvenli OTA', C.red],
  ];
  levels.forEach((l, i) => {
    const yy = 540 + i * 62;
    const on = Math.floor(mod(t * 0.55, 3)) === i;
    rr(ctx, 84, yy, 672, 52, 11, on ? withAlpha(l[4], 0.16) : 'rgba(255,255,255,0.03)', withAlpha(l[4], on ? 0.65 : 0.2), on ? 1.6 : 1.1);
    text(ctx, l[0], 100, yy + 21, { size: 12.5, family: 'mono', weight: 700, color: l[4] });
    text(ctx, l[1], 100, yy + 40, { size: 10, family: 'mono', weight: 600, color: 'rgba(206,222,246,0.6)' });
    text(ctx, l[2], 250, yy + 21, { size: 11, family: 'body', color: 'rgba(224,236,250,0.84)' });
    text(ctx, l[3], 742, yy + 40, { size: 9.8, family: 'mono', color: 'rgba(206,222,246,0.56)', align: 'right' });
  });
  text(ctx, 'Seviye 2’yi yalnızca güvenli güncelleme yolunuz varsa üretimde açın.', 84, 736, { size: 10.8, family: 'mono', color: 'rgba(206,222,246,0.6)' });

  // Alt sağ: smartcard foto + notlar
  photoCard(ctx, 'img/history/smartcard.webp', 800, 485, 300, 265, {
    accent: C.violet, t, badge: 'GÜVENLİ ÖĞE', caption: 'Akıllı kart çipi — Rolf Süssbrich, CC BY-SA 4.0', alignY: 0.45, tint: 0.16,
  });
  panelCard(ctx, 1120, 485, 420, 265, { accent: C.violet });
  pTitle(ctx, 1144, 517, 'ANAHTAR & İZOLASYON', C.violet);
  const notes = [
    ['Genel anahtar', 'OTP / opsiyon baytı / güvenli öğe'],
    ['Güvenli öğe', 'kurtarma saldırısına dayanıklı anahtar'],
    ['TrustZone-M', 'Cortex-M23 / M33 · güvenli dünya'],
    ['PSA Certified / SESIP', 'bağımsız güvenlik değerlendirmesi'],
    ['MPU', 'Cortex-M4’te görev izolasyonu'],
  ];
  notes.forEach((n, i) => {
    const yy = 544 + i * 39;
    circle(ctx, 1152, yy - 4, 3, { fill: withAlpha(C.violet, 0.85) });
    text(ctx, n[0], 1164, yy, { size: 11.5, family: 'mono', weight: 700, color: 'rgba(232,241,252,0.88)' });
    text(ctx, n[1], 1164, yy + 16, { size: 9.8, family: 'mono', color: 'rgba(206,222,246,0.58)' });
  });
}

// ===========================================================================
// SAHNE 3 — Ürünleşme: Test, Kalibrasyon ve Üretim
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Ürünleşme: Test, Kalibrasyon ve Üretim', 'Fabrika akışı: yükleme → seri no & kalibrasyon → POST → akım/EMC testi → paketleme; her kart izlenebilir.', { leadWidth: 540 });

  // Üst: üretim hattı
  panelCard(ctx, 60, 165, 1480, 300, { accent: a });
  pTitle(ctx, 84, 197, 'ÜRETİM HATTI · TEST FİKSTÜRÜ VE İSTASYONLAR', a);
  const stations = [
    ['1 · PROGRAMLAMA', 'SWD / pogo · firmware + bootloader', a],
    ['2 · SERİ NO & KALİBRASYON', 'ofset/kazanç Flash’a + CRC', b],
    ['3 · POST', 'GPIO · ADC ref · saat · I²C ID', C.green],
    ['4 · AKIM & RF TESTİ', 'uyku/aktif akım sınırları', C.violet],
    ['5 · PAKETLEME', 'etiket · kayıt · sevkiyat', C.sky],
  ];
  const beltY = 360;
  line(ctx, 100, beltY, 1500, beltY, { color: 'rgba(210,226,248,0.25)', lw: 3 });
  // hareketli bant çizgileri
  for (let i = 0; i < 26; i++) {
    const xx = 100 + mod(t * 60 + i * 56, 1400);
    line(ctx, xx, beltY + 6, xx + 18, beltY + 6, { color: 'rgba(210,226,248,0.2)', lw: 2 });
  }
  const moving = mod(t * 0.22, 1);
  const boardX = 120 + moving * 1340;
  const curStation = Math.min(4, Math.floor(((boardX - 120) / 1340) * 5));
  stations.forEach((s, i) => {
    const xx = 84 + i * 292;
    const on = i === curStation;
    flowNode(ctx, xx + 138, 258, 264, 68, s[0], s[1], { color: s[2], active: on, t, size: 11.5 });
    line(ctx, xx + 138, 292, xx + 138, beltY - 22, { color: withAlpha(s[2], on ? 0.8 : 0.25), lw: 1.8, dash: [4, 5] });
    // istasyon lambası
    circle(ctx, xx + 138, beltY - 20, 5, { fill: withAlpha(on ? C.green : s[2], on ? 0.95 : 0.4) });
  });
  // hareket eden kart
  board(ctx, boardX - 46, beltY - 30, 92, 44, { color: a, label: 'PCB', ledOn: curStation >= 3, t, mcu: 'MCU', sub: '' });
  text(ctx, 'kart', boardX, beltY + 34, { size: 9.8, family: 'mono', weight: 600, color: 'rgba(206,222,246,0.6)', align: 'center' });
  // geçti/kaldı sayaçları
  const pass = 1240 + Math.floor(t * 1.6) % 50;
  rr(ctx, 92, 402, 660, 48, 11, 'rgba(255,255,255,0.032)', withAlpha(C.green, 0.32), 1.1);
  text(ctx, `PASS: ${pass}`, 112, 433, { size: 15, family: 'mono', weight: 700, color: C.green });
  text(ctx, 'FAIL: 3  (kalibrasyon dışı · akım sınırı)', 440, 433, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(C.red, 0.9) });
  text(ctx, 'her kartın yazılım sürümü, test sonucu ve kalibrasyon verisi veritabanına işlenir → izlenebilirlik', 1508, 432, { size: 10.8, family: 'mono', color: 'rgba(206,222,246,0.58)', align: 'right' });

  // Alt sol: POST
  panelCard(ctx, 60, 485, 720, 265, { accent: C.green });
  pTitle(ctx, 84, 517, 'KENDİ KENDİNİ TEST · POST', C.green);
  const post = [
    ['GPIO loopback', 'PA0 → PA1 = 1', true],
    ['ADC referansı', 'kalibre kısa: 2048 ± 12', true],
    ['Saat', 'SYSCLK 180,0 MHz', true],
    ['I²C kimlik', 'WHO_AM_I = 0x68 (ACK)', true],
    ['Akım', 'uyku 12 µA · aktif 34 mA', true],
    ['Kalibrasyon CRC', 'Flash bloğu doğrulandı', true],
  ];
  post.forEach((r, i) => {
    const yy = 544 + i * 33;
    const ok = mod(t * 0.5, 6) > i || mod(t * 0.5, 6) < 0.4;
    circle(ctx, 96, yy - 4, 5, { fill: withAlpha(ok ? C.green : C.amber, 0.85) });
    text(ctx, r[0], 112, yy, { size: 11.5, family: 'mono', weight: 700, color: 'rgba(232,241,252,0.88)' });
    text(ctx, r[1], 752, yy, { size: 10.8, family: 'mono', color: 'rgba(206,222,246,0.62)', align: 'right' });
    text(ctx, ok ? 'GEÇTİ' : 'test…', 660, yy, { size: 10, family: 'mono', weight: 700, color: ok ? C.green : C.amber, align: 'right' });
  });

  // Alt orta: kalibrasyon
  panelCard(ctx, 800, 485, 440, 265, { accent: b });
  pTitle(ctx, 824, 517, 'İKİ NOKTALI KALİBRASYON', b);
  text(ctx, '0 °C → kod 402', 824, 556, { size: 12, family: 'mono', weight: 600, color: 'rgba(224,236,250,0.84)' });
  text(ctx, '100 °C → kod 3686', 824, 580, { size: 12, family: 'mono', weight: 600, color: 'rgba(224,236,250,0.84)' });
  text(ctx, 'k = 100 / (3686 − 402) = 0,03045 °C/kod', 824, 614, { size: 11.2, family: 'mono', weight: 700, color: b });
  text(ctx, 'T = 0,03045 × kod − 12,24', 824, 642, { size: 13, family: 'mono', weight: 700, color: '#f5f8fd' });
  miniPlot(ctx, 824, 656, 392, 54, (s) => s * 1.5 - 0.75, { color: b, lw: 2.2, grid: 4 });
  text(ctx, '8 bayt sabit + CRC-16', 824, 736, { size: 10.2, family: 'mono', color: 'rgba(206,222,246,0.58)' });

  // Alt sağ: foto
  photoCard(ctx, 'img/history/nucleo.webp', 1260, 485, 280, 265, {
    accent: C.green, t, badge: 'ÜRETİM ÖNCESİ', caption: 'STM32 Nucleo-F401RE — Ordercrazy, CC0', alignY: 0.42, tint: 0.14,
  });
}

// ===========================================================================
// SAHNE 4 — OTA, Güvenlik ve Saha Güncellemeleri
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('OTA, Güvenlik ve Saha Güncellemeleri', 'İmzalı paket, dalga dalga dağıtım, kendini onaylama ve otomatik geri alma; CRA uyum takvimi 2027.', { leadWidth: 540 });

  // Üst: filo panosu
  panelCard(ctx, 60, 165, 1480, 300, { accent: a });
  pTitle(ctx, 84, 197, 'FİLO PANOSU · v1.4 → v1.5 DALGA DAĞITIMI · 48 CİHAZ', a);
  const cols = 12, rows = 4, cell = 108, gap = 8;
  const wave = mod(t / 14, 1); // 0..1: pilot → %50 → %100
  const cut = Math.floor(t / 14) % 2 === 0 ? 7 : 7; // senaryo
  const failIdx = 27;
  for (let i = 0; i < cols * rows; i++) {
    const cx0 = 90 + (i % cols) * (cell + gap), cy0 = 220 + Math.floor(i / cols) * 45;
    let state = 'old';
    if (i < 6) state = wave > 0.08 ? 'new' : 'old';
    else if (i < 24) state = wave > 0.36 ? 'new' : 'old';
    else state = wave > 0.68 ? 'new' : 'old';
    if (i === failIdx && wave > 0.74) state = 'fail';
    if (i === failIdx && wave > 0.88) state = 'rolled';
    const col = state === 'new' ? C.green : state === 'fail' ? C.red : state === 'rolled' ? b : 'rgba(170,190,216,0.55)';
    rr(ctx, cx0, cy0, cell, 38, 8, withAlpha(col, state === 'old' ? 0.08 : 0.18), withAlpha(col, state === 'old' ? 0.25 : 0.6), 1.2);
    text(ctx, String(i + 1).padStart(2, '0'), cx0 + 10, cy0 + 16, { size: 9.6, family: 'mono', weight: 700, color: col });
    text(ctx, state === 'old' || state === 'rolled' ? 'v1.4' : state === 'fail' ? 'v1.5!' : 'v1.5', cx0 + cell - 8, cy0 + 16, { size: 9.2, family: 'mono', weight: 600, color: 'rgba(224,236,250,0.82)', align: 'right' });
    text(ctx, state === 'fail' ? 'geri alınıyor' : state === 'rolled' ? 'rollback ✓' : state === 'new' ? 'onaylandı' : 'bekliyor', cx0 + 10, cy0 + 31, { size: 8.6, family: 'mono', color: 'rgba(206,222,246,0.56)' });
    if (state === 'new') circle(ctx, cx0 + cell - 14, cy0 + 29, 3.2, { fill: C.green });
  }
  const waves = [['Pilot · 6 cihaz', 0.08, '1. dalga'], ['%50 · 24 cihaz', 0.36, '2. dalga'], ['%100 · 48 cihaz', 0.68, '3. dalga']];
  waves.forEach((w, i) => {
    const xx = 90 + i * 470;
    const done = wave > w[1];
    rr(ctx, xx, 424, 450, 20, 6, 'rgba(255,255,255,0.06)');
    rr(ctx, xx, 424, 450 * clamp((wave - w[1] + 0.2) / 0.3, 0, 1), 20, 6, withAlpha(done ? C.green : b, 0.75));
    text(ctx, `${w[2]} · ${w[0]}`, xx + 6, 418, { size: 10, family: 'mono', weight: 600, color: done ? C.green : 'rgba(206,222,246,0.62)' });
  });

  // Alt sol: OTA hattı
  panelCard(ctx, 60, 485, 720, 265, { accent: b });
  pTitle(ctx, 84, 517, 'OTA YÜKSELTME HATTI', b);
  const pipe = [
    ['İMZALA', 'sunucu özel anahtar', C.violet],
    ['İNDİR', 'TLS · parçalı', b],
    ['DOĞRULA', 'imza + sürüm', C.green],
    ['B’YE YAZ', 'yedek yuva', a],
    ['REBOOT', 'kendini onayla', C.amber],
    ['ONAY / ROLLBACK', 'telemetri', C.red],
  ];
  pipe.forEach((p, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const xx = 96 + col * 228, yy = 548 + row * 84;
    flowNode(ctx, xx + 100, yy + 26, 196, 54, p[0], p[1], { color: p[2], active: Math.floor(mod(t * 0.9, 6)) === i, t, size: 11.5 });
    if (i < 2) arrow(ctx, xx + 202, yy + 26, xx + 226, yy + 26, { color: 'rgba(210,226,248,0.4)', lw: 2, head: 7 });
  });
  arrow(ctx, 530, 574, 124, 654, { color: withAlpha(C.red, 0.35), lw: 1.8, curve: 0.12, dash: [5, 5] });
  text(ctx, 'başarısız açılış → otomatik geri alma + telemetri uyarısı', 100, 706, { size: 10.8, family: 'mono', weight: 600, color: withAlpha(C.red, 0.86) });

  // Alt sağ: CRA & smartcard
  panelCard(ctx, 800, 485, 420, 265, { accent: C.green });
  pTitle(ctx, 824, 517, 'AB SİBER DAYANIKLILIK YASASI', C.green);
  const cra = [
    ['CRA · Regulation (EU) 2024/2847', 'dijital unsurlu ürünler', C.green],
    ['10 Aralık 2024', 'yürürlüğe girdi', b],
    ['11 Aralık 2027', 'ana yükümlülükler uygulanır', a],
    ['Gereksinimler', 'zafiyet yönetimi · güncelleme · SBOM', C.violet],
  ];
  cra.forEach((c, i) => {
    const yy = 544 + i * 49;
    const on = Math.floor(mod(t * 0.7, 4)) === i;
    rr(ctx, 824, yy, 372, 40, 9, on ? withAlpha(c[2], 0.14) : 'rgba(255,255,255,0.03)', withAlpha(c[2], on ? 0.55 : 0.16), 1.1);
    text(ctx, c[0], 836, yy + 17, { size: 10.4, family: 'mono', weight: 700, color: c[2] });
    text(ctx, c[1], 836, yy + 33, { size: 9.6, family: 'mono', color: 'rgba(214,228,248,0.7)' });
  });
  photoCard(ctx, 'img/history/esp32c3.webp', 1238, 485, 302, 265, {
    accent: C.violet, t, badge: 'BAĞLANTILI DÜĞÜM', caption: 'ESP32-C3 RISC-V — Popolon, CC BY-SA 4.0', alignY: 0.4, tint: 0.14,
  });
}

export function renderCh11(E) {
  E.backdrop();
  const fns = [scene1, scene2, scene3, scene4];
  (fns[E.sceneIndex] || fns[0])(E);
}
