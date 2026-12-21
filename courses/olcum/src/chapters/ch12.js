// Bölüm 12 — Bir Test Sisteminin Doğuşu (4 sahne)
import * as D from '../engine/draw.js';
import * as H from '../engine/hud.js';

const { TAU, clamp, lerp, mod, withAlpha, text, circle, line, roundRect, panel, glowDot, arrow, rand } = D;
const { amber: A, cyan: B, green: G, red: R, violet: V, white } = H.C;

function scene1(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Gereksinimden Test Planına', 'Gereksinimler ölçülebilir sınırlara dönüşür: 3,3 V ±%2 → 3,234–3,366 V; 25 MHz ±50 ppm → ±1,25 kHz; akım < 1,2 A. İzlenebilirlik matrisi her gereksinimi bir test maddesine bağlar.');

  // Sol: gereksinim kartları
  const reqs = [
    { l: 'BESLEME 3,3 V', spec: '±%2', limit: '3,234 – 3,366 V', test: 'T1 · DMM 6,5 hane · 10 V aralık', c: A },
    { l: 'SAAT 25 MHz', spec: '±50 ppm', limit: '±1,250 kHz', test: 'T2 · frekans sayacı · 1 s kapı', c: B },
    { l: 'AKIM TÜKETİMİ', spec: '< 1,2 A', limit: '0 – 1,200 A', test: 'T3 · şönt + osiloskop · 20 MHz BW', c: G },
  ];
  panel(ctx, 90, 222, 690, 430, { r: 18, fill: 'rgba(9,15,27,0.88)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'GEREKSİNİMLER → KABUL SINIRLARI', 114, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 0.9 });
  reqs.forEach((r, i) => {
    const y = 276 + i * 122;
    const act = 0.35 + 0.55 * Math.pow(Math.max(0, Math.sin(t * 1.5 - i * 0.7)), 2);
    panel(ctx, 112, y, 646, 106, { r: 14, fill: 'rgba(255,255,255,0.032)', stroke: withAlpha(r.c, 0.34), lw: 1.2 });
    roundRect(ctx, 112, y + 10, 4, 86, 2); ctx.fillStyle = withAlpha(r.c, 0.55 + 0.4 * act); ctx.fill();
    text(ctx, r.l, 132, y + 30, { size: 13.5, family: 'display', weight: 600, color: '#f4f8fd' });
    text(ctx, r.spec, 740, y + 30, { size: 12.5, family: 'mono', weight: 700, color: r.c, align: 'right' });
    text(ctx, r.limit, 132, y + 58, { size: 15, family: 'mono', weight: 700, color: r.c });
    text(ctx, r.test, 132, y + 84, { size: 10.4, family: 'mono', color: 'rgba(214,232,248,0.66)' });
    // canlı doluluk çizgisi
    const bwz = 200 * (0.82 + 0.18 * Math.sin(t * 1.9 + i));
    roundRect(ctx, 548, y + 48, 200, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    roundRect(ctx, 548, y + 48, bwz, 8, 4); ctx.fillStyle = withAlpha(r.c, 0.8); ctx.fill();
  });

  // Sağ: izlenebilirlik matrisi
  panel(ctx, 810, 222, 700, 430, { r: 18, fill: 'rgba(9,15,27,0.88)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'İZLENEBİLİRLİK MATRİSİ', 834, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 0.9 });
  // tablo başlıkları
  const cols = [834, 1014, 1176, 1364];
  ['GEREKSİNİM', 'TEST', 'YÖNTEM', 'DURUM'].forEach((h, i) => text(ctx, h, cols[i], 282, { size: 8.8, family: 'mono', weight: 700, color: 'rgba(206,226,246,0.55)', ls: 0.6 }));
  line(ctx, 834, 292, 1486, 292, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  const rows = [
    ['R1 · 3,3 V ±%2', 'T1', 'DMM 6,5 hane', true],
    ['R2 · 25 MHz ±50 ppm', 'T2', 'Frekans sayacı', true],
    ['R3 · I < 1,2 A', 'T3', 'Şönt + skop', false],
    ['R4 · Açılış süresi', 'T4', 'Skop + script', false],
    ['R5 · Sıcaklık 0–70 °C', 'T5', 'Termal kamera', false],
  ];
  const fillRow = Math.floor(mod(t * 0.45, rows.length + 1));
  rows.forEach((r, i) => {
    const y = 322 + i * 54;
    const done = i < fillRow;
    if (i === fillRow) { roundRect(ctx, 826, y - 22, 668, 44, 10); ctx.fillStyle = withAlpha(A, 0.08); ctx.fill(); }
    text(ctx, r[0], cols[0], y + 2, { size: 10.2, family: 'mono', weight: 600, color: 'rgba(224,236,250,0.82)' });
    text(ctx, r[1], cols[1], y + 2, { size: 10.2, family: 'mono', weight: 700, color: B });
    text(ctx, r[2], cols[2], y + 2, { size: 9.8, family: 'mono', color: 'rgba(206,226,246,0.62)' });
    H.chip(ctx, 1478, y, done ? 'PLANLANDI' : 'BEKLİYOR', { color: done ? G : 'rgba(206,226,246,0.55)', size: 8.8, align: 'right' });
    line(ctx, 834, y + 24, 1486, y + 24, { color: 'rgba(255,255,255,0.055)', lw: 1 });
  });
  text(ctx, 'Test edilebilirlik tasarımın ilk gününden itibaren düşünülür.', 834, 620, { size: 10.8, family: 'body', color: 'rgba(214,232,248,0.66)' });
  // akan noktalar
  for (let i = 0; i < 4; i++) {
    const s = mod(t * 0.22 + i / 4, 1);
    glowDot(ctx, 100 + s * 660, 664, 2.4, withAlpha(A, 0.65), 8, Math.sin(s * Math.PI) * 0.6);
  }

  // Alt ince açıklama
  text(ctx, 'Kabul sınırları ve ölçüm belirsizliği test planında baştan yazılır.', 90, 680, { size: 10.8, family: 'mono', weight: 600, color: 'rgba(214,232,248,0.62)' });
}

function scene2(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Fixture, Toprak ve Sinyal Bütünlüğü', 'Fixture ölçü aletlerini karta tekrarlanabilir bağlar. FR4’te sinyal ≈1,4·10⁸ m/s ilerler: 1 ns ≈ 140 mm. 50 Ω kontrollü hat, kısa toprak ve eşit uzunluk şarttır.');

  // Sol: fixture diyagramı
  panel(ctx, 90, 222, 790, 430, { r: 18, fill: 'rgba(9,15,27,0.88)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'TEST FIXTURE’I · DUT SOKETİNDEN ENSTRÜMANLARA', 114, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 0.9 });
  // DUT kartı
  panel(ctx, 120, 300, 190, 240, { r: 14, fill: 'rgba(13,40,38,0.9)', stroke: withAlpha(G, 0.55), lw: 1.5 });
  text(ctx, 'DUT', 215, 340, { size: 19, family: 'display', weight: 600, color: white, align: 'center' });
  text(ctx, 'test kartı', 215, 362, { size: 9.4, family: 'mono', color: 'rgba(206,226,246,0.6)', align: 'center' });
  // DUT pinleri
  for (let i = 0; i < 4; i++) {
    circle(ctx, 310, 328 + i * 46, 5, { fill: withAlpha(A, 0.9) });
    line(ctx, 246, 328 + i * 46, 310, 328 + i * 46, { color: withAlpha(A, 0.4), lw: 1.6 });
  }
  text(ctx, 'GND · kısa yay', 132, 520, { size: 9.2, family: 'mono', weight: 600, color: G });
  // röle / mux bloğu
  H.block(ctx, 390, 338, 150, 116, 'RÖLE / MUX', 'düşük kapasite', { color: V, active: 0.55, titleSize: 12.5 });
  // hatlar: DUT → mux → enstrümanlar
  for (let i = 0; i < 3; i++) {
    const y = 330 + i * 44;
    line(ctx, 312, y, 388, 370 + i * 26, { color: 'rgba(220,236,252,0.38)', lw: 1.8 });
    // hat üzerinde akan sinyal
    const s = mod(t * 0.45 + i / 3, 1);
    glowDot(ctx, lerp(312, 388, s), lerp(y, 370 + i * 26, s), 2.8, V, 8, Math.sin(s * Math.PI) * 0.7);
  }
  const insts = [
    { t: 'DMM', s: 'DC gerilim', c: A },
    { t: 'OSİLOSKOP', s: '50 Ω · 1 GHz', c: B },
    { t: 'SİNYAL ÜRETECİ', s: '25 MHz', c: G },
  ];
  insts.forEach((ins, i) => {
    const y = 296 + i * 72;
    H.block(ctx, 612, y, 230, 58, ins.t, ins.s, { color: ins.c, active: 0.45 + 0.4 * Math.pow(Math.max(0, Math.sin(t * 2 - i * 0.8)), 2), titleSize: 11.6 });
    line(ctx, 542, 396 + (i - 1) * 26, 610, y + 29, { color: 'rgba(220,236,252,0.32)', lw: 1.8 });
    const s = mod(t * 0.5 + i / 3, 1);
    glowDot(ctx, lerp(542, 610, s), lerp(396 + (i - 1) * 26, y + 29, s), 2.8, ins.c, 8, Math.sin(s * Math.PI) * 0.75);
  });
  // uzunluk eşleme uyarısı
  line(ctx, 132, 590, 580, 590, { color: withAlpha(B, 0.45), lw: 2 });
  text(ctx, 'kontrollü 50 Ω hat · uzunluk eşitliği', 132, 620, { size: 10.2, family: 'mono', weight: 600, color: B });
  text(ctx, '10 mm fark → ≈ 71 ps zamanlama kayması', 132, 642, { size: 10.2, family: 'mono', weight: 600, color: A });

  // Sağ: sinyal hızı ve kurallar
  H.resultBox(ctx, 910, 222, 600, 106, 'FR4 ÜZERİNDE YAYILMA', 'v ≈ 1,4·10⁸ m/s', { color: B, accent: G, sub: '1 ns → 140 mm · 10 cm hat → 0,71 ns gecikme' });
  H.readout(ctx, 910, 344, 292, 86, '1 ns’LİK KENAR', '140 mm kat eder', { color: A, sub: 'd = v · t = 1,4·10⁸ × 10⁻⁹', size: 19 });
  H.readout(ctx, 1218, 344, 292, 86, '10 cm HAT GECİKMESİ', '0,71 ns', { color: G, sub: 't = 0,10 / 1,4·10⁸', size: 21 });
  // kurallar listesi
  const rules = [
    { t: 'Kısa, çok noktalı toprak', c: G },
    { t: '50 Ω kontrollü empedans', c: B },
    { t: 'Eşit uzunlukta diferansiyel hatlar', c: A },
    { t: 'Düşük kapasiteli röle ve mux', c: V },
  ];
  rules.forEach((r, i) => {
    const y = 448 + i * 48;
    panel(ctx, 910, y, 600, 40, { r: 10, fill: 'rgba(9,15,27,0.82)', stroke: withAlpha(r.c, 0.25), lw: 1 });
    circle(ctx, 930, y + 20, 4.5, { fill: r.c });
    text(ctx, r.t, 946, y + 25, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(228,240,252,0.86)' });
  });
  text(ctx, 'Fixture, sistemin en çok hata üreten parçası olabilir.', 910, 658, { size: 11, family: 'body', color: 'rgba(214,230,248,0.66)' });

  // Alt tek satır
  text(ctx, 'Toprak döngüsünü küçült · probun eklediği yükü hesaba kat · fixture’ı da kalibre et', 90, 678, { size: 10.8, family: 'mono', weight: 600, color: 'rgba(214,232,248,0.62)' });
}

function scene3(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Otomatik Test İstasyonu (ATE)', 'Denetleyici Python + PyVISA ile kaynağı, röleleri ve enstrümanları yönetir. 20 test noktası × 25 ms ≈ 0,5 s; cihaz başına 350 ms çevrimle 1000 DUT ≈ 5,8 dakika.');

  // Üst: ATE blok diyagramı
  panel(ctx, 90, 222, 1420, 290, { r: 18, fill: 'rgba(9,15,27,0.88)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'OTOMATİK TEST İSTASYONU', 114, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  const blocks = [
    { t: 'DUT', s: 'test kartı', c: A },
    { t: 'FIXTURE', s: 'soket + röle', c: G },
    { t: 'ENSTRÜMANLAR', s: 'DMM · skop · VG · güç', c: B },
    { t: 'DENETLEYİCİ', s: 'Python + PyVISA', c: V },
    { t: 'VERİ TABANI', s: 'CSV / rapor', c: A },
  ];
  blocks.forEach((b, i) => {
    const x = 124 + i * 272, y = 300, w = 226, h = 104;
    const act = 0.35 + 0.55 * Math.pow(Math.max(0, Math.sin(t * 1.8 - i * 0.7)), 2);
    H.block(ctx, x, y, w, h, b.t, b.s, { color: b.c, active: act, titleSize: 13 });
    if (i < blocks.length - 1) H.flow(ctx, x + w + 4, y + h / 2, x + w + 42, y + h / 2, t, { color: b.c, speed: 0.5, dots: 2, lw: 2 });
  });
  // geri bildirim döngüsü (komut yukarıdan)
  ctx.save(); ctx.strokeStyle = withAlpha(B, 0.4); ctx.lineWidth = 1.8; ctx.setLineDash([6, 5]);
  ctx.beginPath(); ctx.moveTo(1260, 300); ctx.lineTo(1260, 274); ctx.lineTo(240, 274); ctx.lineTo(240, 298); ctx.stroke(); ctx.restore();
  text(ctx, 'SCPI komutları / tetikleme', 750, 266, { size: 9.4, family: 'mono', weight: 600, color: withAlpha(B, 0.75), align: 'center' });
  // alt akan jetonlar
  for (let i = 0; i < 5; i++) {
    const s = mod(t * 0.16 + i / 5, 1);
    glowDot(ctx, 140 + s * 1300, 456, 3.2, i % 2 ? G : A, 10, Math.sin(s * Math.PI) * 0.8);
  }
  // python mini kod
  text(ctx, 'while True:  trig(scope); v = dmm.query(":MEAS:VOLT:DC?"); check(v, limits)', 124, 486, { size: 10.2, family: 'mono', color: 'rgba(214,232,248,0.64)' });

  // Alt sol: zaman bütçesi (Gantt)
  panel(ctx, 90, 536, 800, 158, { r: 16, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.11)', lw: 1.2 });
  text(ctx, 'ÇEVRİM BÜTÇESİ · 350 ms / DUT', 114, 562, { size: 10, family: 'mono', weight: 700, color: A, ls: 0.8 });
  const tasks = [
    { l: 'Röle anahtarlama', ms: 20, c: A },
    { l: 'Kaynak + oturma', ms: 60, c: V },
    { l: 'DMM 6,5 hane (1 NPLC)', ms: 40, c: B },
    { l: 'Osiloskop + FFT', ms: 90, c: G },
    { l: 'Veri + rapor', ms: 30, c: A },
    { l: 'Marj / iletişim', ms: 110, c: 'rgba(206,226,246,0.4)' },
  ];
  let tx = 114;
  const totalMs = 350, barW = 744;
  tasks.forEach((tk, i) => {
    const w = (tk.ms / totalMs) * barW;
    const y = 582 + (i % 3) * 28;
    const row = Math.floor(i / 3);
    // tek satır daha okunur: tüm görevler iki satırda yan yana
  });
  let cx0 = 114;
  tasks.forEach((tk, i) => {
    const w = (tk.ms / totalMs) * barW;
    roundRect(ctx, cx0, 584, Math.max(6, w - 3), 26, 7); ctx.fillStyle = withAlpha(tk.c, 0.75); ctx.fill();
    if (w > 70) text(ctx, `${tk.ms} ms`, cx0 + w / 2, 601, { size: 8.8, family: 'mono', weight: 700, color: '#07101a', align: 'center' });
    cx0 += w;
  });
  text(ctx, '20 nokta × (5 ms anahtarlama + 20 ms ölçüm) = 0,50 s · gerçekleşen 350 ms', 114, 642, { size: 10.2, family: 'mono', color: 'rgba(214,232,248,0.68)' });
  // canlı ilerleme iğnesi
  const prog = mod(t * 0.22, 1);
  line(ctx, 114 + prog * barW, 576, 114 + prog * barW, 616, { color: '#fff', lw: 2 });
  glowDot(ctx, 114 + prog * barW, 584, 3.6, A, 10, 0.9);

  // Alt sağ: okumalar
  H.readout(ctx, 910, 536, 292, 74, '20 NOKTA', '0,50 s', { color: B, sub: 'teorik sıralı tarama', size: 20 });
  H.readout(ctx, 1218, 536, 292, 74, '1000 DUT', '5,8 dakika', { color: A, sub: '350 ms / cihaz', size: 20 });
  H.readout(ctx, 910, 622, 600, 72, 'GÜVENLİK', 'Altın cihaz + hata durdurma + izlenebilir log', { color: G, size: 15 });
}

function scene4(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Rapor, Karar ve Güven', 'Rapor yalnızca “geçti” demez: 9,99840 V ± 0,46 mV, tolerans ±5 mV, kalibrasyon ve izlenebilirlik birlikte yazılır. Ölçüm zinciri tamamlandı — sıradaki laboratuvar sizin.');

  // Sol: final rapor kartı
  panel(ctx, 90, 222, 780, 438, { r: 20, fill: 'rgba(9,15,27,0.9)', stroke: withAlpha(A, 0.3), lw: 1.5, shadow: true });
  roundRect(ctx, 90, 222, 780, 6, 3); ctx.fillStyle = A; ctx.fill();
  text(ctx, 'TEST RAPORU · DUT #A17-042', 118, 260, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  text(ctx, 'Besleme 3,3 V çıkışı', 118, 296, { size: 20, family: 'display', weight: 600, color: '#f4f8fd' });
  // büyük sonuç
  H.resultBox(ctx, 118, 316, 724, 128, 'ÖLÇÜM SONUCU (k=2, ≈ %95)', '9,998 40 V ± 0,000 46 V', { color: G, accent: A, sub: 'tolerans 10,000 ± 0,005 V → geniş güvenle UYGUN' });
  const rows = [
    ['Karar kuralı', 'Koruma bantlı (ILAC G8)'],
    ['Kalibrasyon', 'DMM-6500 · SN 0421 · geçerli'],
    ['İzlenebilirlik', 'NMI referansına kesintisiz'],
    ['Ölçüm koşulu', '23,4 °C · %42 RH · 10 NPLC'],
    ['Karar', 'GEÇTİ · marj 4,54 mV > U'],
  ];
  rows.forEach((r, i) => {
    const y = 474 + i * 34;
    text(ctx, r[0], 128, y, { size: 10.6, family: 'mono', weight: 600, color: 'rgba(206,226,246,0.55)' });
    text(ctx, r[1], 838, y, { size: 10.8, family: 'mono', weight: 600, color: i === 4 ? G : 'rgba(224,236,250,0.84)', align: 'right' });
    line(ctx, 122, y + 10, 838, y + 10, { color: 'rgba(255,255,255,0.055)', lw: 1 });
  });
  // mühür (sağ üst köşe — tablo satırlarına binmez)
  const seal = 0.8 + 0.2 * Math.sin(t * 1.8);
  ctx.save(); ctx.translate(798, 272); ctx.rotate(-0.14);
  circle(ctx, 0, 0, 32, { fill: withAlpha(G, 0.08), stroke: withAlpha(G, 0.75 * seal), lw: 2 });
  circle(ctx, 0, 0, 24, { stroke: withAlpha(G, 0.5), lw: 1.2, dash: [3, 3] });
  text(ctx, 'GEÇTİ', 0, 2, { size: 11, family: 'mono', weight: 700, color: G, align: 'center' });
  text(ctx, 'İZLENEBİLİR', 0, 15, { size: 5.6, family: 'mono', weight: 600, color: withAlpha(G, 0.8), align: 'center' });
  ctx.restore();

  // Sağ: ders özeti / laboratuvar rozetleri
  panel(ctx, 900, 222, 610, 438, { r: 20, fill: 'rgba(9,15,27,0.88)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'SIFIRDAN ÖLÇÜME · TAMAMLANAN ZİNCİR', 924, 256, { size: 10.2, family: 'mono', weight: 700, color: A, ls: 0.9 });
  const labs = [
    { t: 'Osiloskop Tezgâhı', s: 'timebase · trigger · alias · prob', c: A },
    { t: 'Spektrum Analizörü', s: 'RBW · DANL · ortalama', c: B },
    { t: 'VNA Kalibrasyon & S11', s: 'SOLT · Smith · port uzatma', c: G },
    { t: 'Belirsizlik Bütçesi Kurucu', s: 'GUM · k=2 · bütçe', c: V },
    { t: 'Göz Diyagramı & Jitter', s: 'maske · TIE · bathtub', c: A },
    { t: 'SCPI Komut Konsolu', s: 'sorgu · test dizisi · kayıt', c: B },
  ];
  labs.forEach((lb, i) => {
    const y = 280 + i * 52;
    const on = Math.floor(mod(t * 0.4, 6)) === i;
    panel(ctx, 922, y, 566, 44, { r: 11, fill: on ? withAlpha(lb.c, 0.12) : 'rgba(255,255,255,0.03)', stroke: on ? withAlpha(lb.c, 0.55) : 'rgba(255,255,255,0.075)', lw: on ? 1.4 : 1 });
    circle(ctx, 944, y + 22, 5, { fill: lb.c });
    text(ctx, lb.t, 962, y + 21, { size: 11.4, family: 'display', weight: 600, color: '#f4f8fd' });
    text(ctx, lb.s, 962, y + 36, { size: 8.8, family: 'mono', color: 'rgba(206,226,246,0.55)' });
    text(ctx, `${String(i + 1).padStart(2, '0')}`, 1474, y + 27, { size: 10, family: 'mono', weight: 700, color: lb.c, align: 'right' });
  });
  text(ctx, '13 bölüm · 54 sahne · 6 laboratuvar · bir ömürlük ölçüm disiplini', 924, 610, { size: 10.8, family: 'mono', weight: 600, color: 'rgba(214,232,248,0.68)' });

  // Alt şerit
  panel(ctx, 90, 674, 1420, 0, { alpha: 0 });
  text(ctx, 'Bir ölçümün neden yanlış olabileceğini bilmek, doğru ölçmekten daha değerlidir.', 90, 684, { size: 12, family: 'display', weight: 600, color: 'rgba(232,242,252,0.7)' });
  for (let i = 0; i < 5; i++) {
    const s = mod(t * 0.2 + i / 5, 1);
    glowDot(ctx, 850 + s * 640, 680, 2.4, withAlpha(A, 0.65), 8, Math.sin(s * Math.PI) * 0.6);
  }
}

export function renderCh12(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
