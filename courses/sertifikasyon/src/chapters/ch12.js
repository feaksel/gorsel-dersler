// Bölüm 12 — Vaka: Bir Kartın Sertifikasyonu (5 sahne)
import * as D from '../engine/draw.js';
import { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand, ep, bez, flow, arrowFlow, hudCard, nodeBox, photoPanel, checkDot, sweep, biArrow } from './kit.js';

const A = '#f6b64e', G = '#ffd166', B = '#7ee0b8', GD = '#6ee7a8', BD = '#ff7a6b', V = '#b8a5ff', BL = '#7fb8ff';

// ===========================================================================
// SAHNE 1 — Görev Tanımı ve DAL
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Görev Tanımı ve DAL', 'Temsilî vaka: yunuslama ekseni uçuş kontrol kartı. Tehlikeli arıza etkisi → FDAL B → IDAL B.');
  photoPanel(ctx, 'img/history/flight-test.webp', 80, 186, 420, 268, t, {
    accent: b, badge: 'UÇUŞ TESTİ', caption: 'NASA F-15B uçuş testi ve F-18B refakat uçağı · NASA/Jim Ross · Wikimedia Commons · Public domain', alpha: ep(u, 0.02, 0.12), alignY: 0.45,
  });
  sweep(ctx, 80, 186, 420, 268, t, b, 0.1);
  // Sol alt: temsilî vaka notu
  D.panel(ctx, 80, 470, 420, 228, { fill: 'rgba(8,13,24,0.86)', stroke: withAlpha(a, 0.32), r: 16 });
  D.text(ctx, 'TEMSİLÎ VAKA · HAYALÎ PROGRAM', 100, 498, { size: 10, family: 'mono', weight: 700, color: a, ls: 0.7 });
  D.paragraph(ctx, 'Gerçek bir uçak, üretici veya sertifikasyon programına ait değildir. Amaç; ARP4754A, ARP4761A, DO-178C, DO-254, DO-160G, EWIS ve TSO akışını tek kart üzerinde birleştirmektir.', 100, 524, 378, { size: 12.2, color: 'rgba(222,236,250,0.84)', lh: 1.48, maxLines: 5 });
  D.text(ctx, 'Kapsam: eğitim ve farkındalık.', 100, 674, { size: 10.6, family: 'mono', weight: 600, color: withAlpha(b, 0.85) });

  // Sağ: görev kartı ve DAL zinciri
  const rx = 530, rw = 990, ry = 186, rh = 512;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.3), r: 18 });
  D.text(ctx, 'GÖREV TANIMI · UÇUŞ KONTROL KARTI', rx + 22, ry + 28, { size: 10.4, family: 'mono', weight: 700, color: b, ls: 0.7 });
  // görev blokları
  const funcs = [
    ['YUNUSLAMA TUTUM KORUMA', 'Pitch attitude hold · komut takibi', a],
    ['SENSÖR GEÇERLİLİK', 'CRC + aralık + tazelik denetimi', BL],
    ['AKTÜATÖR KOMUTU', 'Limit + kırpma + güvenli çıkış', V],
  ];
  funcs.forEach(([k, s, c], i) => {
    const x = rx + 24 + i * 316, y = ry + 52;
    nodeBox(ctx, x, y, 296, 84, k, { color: c, active: 0.85, sub: s, size: 12.4 });
    flow(ctx, [[x + 16, y + 72], [x + 280, y + 72]], t, { color: c, count: 3, speed: 0.4, size: 2.3, lw: 1.4, base: 0.14, offset: i * 0.2 });
  });
  // FHA → DAL zinciri
  const chain = [
    { k: 'FONKSİYON', s: 'Uçuş kontrolü', c: a },
    { k: 'ARIZA ETKİSİ', s: 'Tehlikeli (Hazardous)', c: '#ff9f7a' },
    { k: 'FDAL', s: 'B · hedef ≤ 10⁻⁷ /sa', c: b },
    { k: 'MİMARİ', s: 'İki kanal + CCA', c: V },
    { k: 'IDAL', s: 'Yazılım B · Donanım B', c: GD },
  ];
  const cy = ry + 172, cw = 172, cg = 22;
  const act = Math.floor(prog(u, 0.05, 0.86) * chain.length + 0.001) % chain.length;
  chain.forEach((c, i) => {
    const x = rx + 26 + i * (cw + cg);
    const on = i <= act;
    nodeBox(ctx, x, cy, cw, 82, c.k, { color: c.c, active: on ? 0.88 : 0.1, sub: c.s, size: 13.6, alpha: on ? 1 : 0.5 });
    if (i < chain.length - 1) arrowFlow(ctx, x + cw + 2, cy + 41, x + cw + cg - 2, cy + 41, t, { color: c.c, lw: 1.8, count: 1, speed: 0.45, size: 2.5, head: 6, alpha: on ? 0.95 : 0.3 });
  });
  // alt: kanıt sayıları
  const stats = [
    ['DO-178C SEVİYE B', '69 hedef · 18 bağımsız', 'Deyim + karar kapsaması', B],
    ['DO-254 LEVEL B', 'Bağımsız doğrulama', 'Kapı seviyesi simülasyon + test', GD],
    ['DO-160G', 'A1 / S / Seviye 3–4', 'Sıcaklık, titreşim, EMC, yıldırım', a],
  ];
  stats.forEach(([k, v, s, c], i) => {
    const x = rx + 24 + i * 316, y = ry + 286;
    D.panel(ctx, x, y, 296, 102, { fill: D.mix('rgba(255,255,255,0.025)', c, 0.06), stroke: withAlpha(c, 0.28), r: 12 });
    D.text(ctx, k, x + 14, y + 24, { size: 9.8, family: 'mono', weight: 700, color: c });
    D.text(ctx, v, x + 14, y + 52, { size: 16, family: 'display', weight: 600, color: '#f4f9fe' });
    D.text(ctx, s, x + 14, y + 76, { size: 10.2, family: 'mono', color: 'rgba(206,224,246,0.64)' });
    flow(ctx, [[x + 14, y + 90], [x + 282, y + 90]], t, { color: c, count: 3, speed: 0.38, size: 2.2, lw: 1.3, base: 0.14 });
  });
  // alt hedef bandı
  D.panel(ctx, rx + 24, ry + 410, rw - 48, 78, { fill: 'rgba(246,182,78,0.06)', stroke: withAlpha(a, 0.24), r: 12 });
  D.text(ctx, 'HEDEF: 10⁻⁷ / UÇUŞ SAATİ', rx + 42, ry + 438, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.6 });
  D.text(ctx, 'İki bağımsız kanal: (2×10⁻⁵)² = 4×10⁻¹⁰ + ortak neden 5×10⁻⁸ ≈ 5,04×10⁻⁸ /sa → hedefin altında.', rx + 42, ry + 466, { size: 12, family: 'body', color: 'rgba(232,242,252,0.84)' });
}

// ===========================================================================
// SAHNE 2 — Gereksinimlerden Mimariye
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Gereksinimlerden Mimariye', 'ICD arayüzleri sabitler; FPGA deterministik G/Ç ve zamanlama yapar, kontrol yasası yazılımda çalışır.');
  // Sol: HLR / LLR örnekleri
  const lx = 80, ly = 186, lw = 540, lh = 512;
  D.panel(ctx, lx, ly, lw, lh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.3), r: 18 });
  D.text(ctx, 'GEREKSİNİM ÖRNEKLERİ', lx + 20, ly + 28, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.7 });
  const hlrs = [
    ['HLR-01', 'Yunuslama açısı ±0,5° izlenir'],
    ['HLR-02', 'Geçersiz sensör verisi reddedilir'],
    ['HLR-03', 'Arızada 100 ms içinde güvenli çıkış'],
    ['HLR-04', 'Aktüatör komutu limiti aşmaz'],
  ];
  hlrs.forEach(([k, s], i) => {
    const y = ly + 52 + i * 58;
    const on = Math.floor(prog(u, 0.05, 0.84) * 4 + 0.001) % 4 === i;
    D.panel(ctx, lx + 20, y, lw - 40, 46, { fill: D.mix('rgba(255,255,255,0.026)', B, on ? 0.12 : 0.03), stroke: withAlpha(B, on ? 0.6 : 0.16), r: 10, lw: on ? 1.7 : 1 });
    D.tag(ctx, lx + 34, y + 23, k, { color: '#08101a', bg: B, size: 9.6, weight: 700, padX: 7, padY: 3 });
    D.text(ctx, s, lx + 112, y + 28, { size: 12.2, family: 'body', color: '#f2f8fd' });
    if (on) flow(ctx, [[lx + 112, y + 38], [lx + lw - 34, y + 38]], t, { color: B, count: 3, speed: 0.4, size: 2.2, lw: 1.3, base: 0.12 });
  });
  D.text(ctx, 'LLR ÖRNEKLERİ', lx + 20, ly + 304, { size: 9.8, family: 'mono', weight: 700, color: V, ls: 0.6 });
  const llrs = ['Filtre katsayıları · örnekleme 50 Hz', 'CRC-16 + aralık + tazelik penceresi', 'Watchdog görevi + çıkış maskesi', 'Doyum sınırı ±15° · kırpma'];
  llrs.forEach((s, i) => {
    const y = ly + 326 + i * 34;
    D.circle(ctx, lx + 34, y - 3, 2.8, { fill: V });
    D.text(ctx, s, lx + 48, y + 1, { size: 11.4, family: 'body', color: 'rgba(222,236,250,0.82)' });
  });
  D.panel(ctx, lx + 20, ly + 460, lw - 40, 36, { fill: 'rgba(184,165,255,0.06)', stroke: withAlpha(V, 0.24), r: 9 });
  D.text(ctx, 'Türetilmiş gereksinimler sistem seviyesine geri bildirilir.', lx + 34, ly + 483, { size: 10.6, family: 'mono', weight: 600, color: 'rgba(226,218,252,0.86)' });

  // Sağ: kart blok diyagramı
  const rx = 656, rw = 864, ry = 186, rh = 512;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.3), r: 18 });
  D.text(ctx, 'UÇUŞ KONTROL KARTI · MİMARİ', rx + 22, ry + 28, { size: 10.4, family: 'mono', weight: 700, color: b, ls: 0.7 });
  // sol: sensörler
  const sensors = [['IMU', ry + 68, BL], ['ADC', ry + 140, BL], ['ARINC 429', ry + 212, BL]];
  sensors.forEach(([l, y, c]) => {
    nodeBox(ctx, rx + 24, y, 122, 30, l, { color: c, active: 0.7, size: 10.2 });
    flow(ctx, [[rx + 148, y + 15], [rx + 214, y + 15]], t, { color: c, count: 2, speed: 0.45, size: 2.4, base: 0.24 });
  });
  // kart gövdesi
  const cardX = rx + 220, cardY = ry + 54, cardW = 392, cardH = 246;
  D.panel(ctx, cardX, cardY, cardW, cardH, { fill: 'rgba(126,224,184,0.045)', stroke: withAlpha(b, 0.6), r: 16, lw: 2 });
  D.text(ctx, 'UÇUŞ KONTROL KARTI (2 KANAL)', cardX + 16, cardY + 24, { size: 10, family: 'mono', weight: 700, color: b, ls: 0.5 });
  // CPU kutusu
  D.panel(ctx, cardX + 18, cardY + 44, 168, 152, { fill: 'rgba(127,184,255,0.08)', stroke: withAlpha(BL, 0.5), r: 12 });
  D.text(ctx, 'CPU · YAZILIM', cardX + 102, cardY + 68, { size: 12.4, family: 'mono', weight: 700, color: BL, align: 'center' });
  ['Kontrol yasası', 'Watchdog', 'Güvenli çıkış', 'BIT / kayıt'].forEach((s, i) => {
    D.roundRect(ctx, cardX + 32, cardY + 84 + i * 26, 140, 20, 5); ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = withAlpha(BL, 0.24); ctx.lineWidth = 1; ctx.stroke();
    D.text(ctx, s, cardX + 102, cardY + 98 + i * 26, { size: 9.4, family: 'mono', color: 'rgba(226,244,255,0.86)', align: 'center' });
  });
  // FPGA kutusu
  D.panel(ctx, cardX + 206, cardY + 44, 168, 152, { fill: 'rgba(184,165,255,0.08)', stroke: withAlpha(V, 0.5), r: 12 });
  D.text(ctx, 'FPGA · G/Ç', cardX + 290, cardY + 68, { size: 12.4, family: 'mono', weight: 700, color: V, align: 'center' });
  ['ARINC 429 I/F', 'Zamanlama', 'Ayrık G/Ç', 'Saat / watchdog'].forEach((s, i) => {
    D.roundRect(ctx, cardX + 220, cardY + 84 + i * 26, 140, 20, 5); ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = withAlpha(V, 0.24); ctx.lineWidth = 1; ctx.stroke();
    D.text(ctx, s, cardX + 290, cardY + 98 + i * 26, { size: 9.4, family: 'mono', color: 'rgba(240,236,255,0.86)', align: 'center' });
  });
  // CPU ↔ FPGA
  biArrow(ctx, cardX + 188, cardY + 120, cardX + 204, cardY + 120, t, { color: a, lw: 1.8, size: 8.4, label: 'SPI' });
  // iç sinyal
  flow(ctx, [[cardX + 20, cardY + 222], [cardX + 372, cardY + 222]], t, { color: b, count: 4, speed: 0.42, size: 2.5, lw: 1.8, base: 0.22, offset: 0.3 });
  D.text(ctx, 'Kanal A / B: ayrı güç + farklı güzergâh', cardX + 196, cardY + 236, { size: 9.2, family: 'mono', color: 'rgba(206,234,246,0.62)', align: 'center' });
  // sağ: aktüatör
  nodeBox(ctx, rx + 672, ry + 148, 160, 76, 'AKTÜATÖR', { color: a, active: 0.85, sub: 'komut ±15° sınırı', size: 13.2 });
  flow(ctx, [[cardX + cardW + 2, ry + 176], [rx + 672, ry + 176]], t, { color: a, count: 3, speed: 0.42, size: 2.8, base: 0.28 });
  D.text(ctx, 'ICD', rx + 672 - 30, ry + 160, { size: 10, family: 'mono', weight: 700, color: a });
  // alt: ICD şeridi
  const iy = ry + 328;
  D.panel(ctx, rx + 24, iy, rw - 48, 160, { fill: 'rgba(255,255,255,0.026)', stroke: withAlpha(a, 0.2), r: 12 });
  D.text(ctx, 'ARAYÜZ KONTROL DOKÜMANI (ICD) · SÖZLEŞME', rx + 42, iy + 24, { size: 9.8, family: 'mono', weight: 700, color: a, ls: 0.5 });
  const icdRows = [
    ['ARINC 429', '32-bit etiket · 100 kbit/s', 'CRC hata → reddet'],
    ['PITCH_CMD', 'derece · ±15° · 50 Hz', 'son değeri tut'],
    ['Güç', '28 V DC · 22–32 V', 'kesintide güvenli çıkış'],
    ['Zamanlama', '100 ms watchdog penceresi', 'aşımda çıkış maskesi'],
  ];
  icdRows.forEach((r, i) => {
    const y = iy + 42 + i * 28;
    if (i % 2 === 0) { D.roundRect(ctx, rx + 36, y - 14, rw - 72, 26, 7); ctx.fillStyle = 'rgba(255,255,255,0.026)'; ctx.fill(); }
    D.text(ctx, r[0], rx + 48, y + 4, { size: 10.6, family: 'mono', weight: 700, color: a });
    D.text(ctx, r[1], rx + 200, y + 4, { size: 10.6, family: 'mono', color: 'rgba(222,236,250,0.82)' });
    D.text(ctx, r[2], rx + 510, y + 4, { size: 10.6, family: 'mono', color: 'rgba(206,224,246,0.64)' });
  });
  // tarama
  sweep(ctx, rx + 24, iy, rw - 48, 160, t, a, 0.07, 0.16);
}

// ===========================================================================
// SAHNE 3 — Kanıt Üretimi: Yazılım ve Donanım
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Kanıt Üretimi: Yazılım ve Donanım', 'Planlar, gereksinim testleri, kapsama, PHAC/HVP, DO-160G profili, EWIS ve TSO kanıtları tek dosyada.');
  // 3 sütun kart
  const cols = [
    {
      k: 'YAZILIM · DO-178C SEVİYE B', c: B,
      items: [['Planlar', 'PSAC · SDP · SVP · SCMP · SQAP', GD], ['69 hedef', '18’i bağımsız doğrulama', GD], ['Test', 'Normal + sağlamlık · izlenebilirlik', GD], ['Kapsama', 'Deyim + karar → %100 hedef', G]],
    },
    {
      k: 'DONANIM · DO-254 LEVEL B', c: V,
      items: [['PHAC + HVP', 'Plan ve doğrulama stratejisi', GD], ['Tasarım', 'Gereksinim → kavramsal → ayrıntılı', GD], ['Doğrulama', 'Simülasyon + eşdeğerlik + hedef test', GD], ['IP / COTS', 'Kullanım gerekçesi + veri', G]],
    },
    {
      k: 'ÇEVRE + KURULUM', c: a,
      items: [['DO-160G', 'A1 · S · Seviye 3/4 · EMC', GD], ['EWIS', 'Ayrım · tanımlama · bağlama', GD], ['TSO / ETSO', 'Kullanılan hazır cihazlar', GD], ['Kurulum', 'Soğutma · güç · STC', G]],
    },
  ];
  const cw = 456, cg = 28, x0 = 80, y0 = 186, ch = 356;
  const act = Math.floor(prog(u, 0.05, 0.86) * 3 + 0.001) % 3;
  cols.forEach((c, i) => {
    const x = x0 + i * (cw + cg);
    const on = i === act;
    D.panel(ctx, x, y0, cw, ch, { fill: D.mix('#08101c', c.c, on ? 0.1 : 0.03), stroke: withAlpha(c.c, on ? 0.64 : 0.2), r: 17, lw: on ? 2 : 1.1 });
    D.text(ctx, c.k, x + 20, y0 + 30, { size: 10.2, family: 'mono', weight: 700, color: c.c, ls: 0.5 });
    c.items.forEach(([k, s, cc], k2) => {
      const y = y0 + 56 + k2 * 72;
      const done = ep(u, 0.08 + i * 0.08 + k2 * 0.05, 0.18 + i * 0.08 + k2 * 0.05) > 0.3;
      D.panel(ctx, x + 16, y, cw - 32, 60, { fill: 'rgba(255,255,255,0.028)', stroke: withAlpha(cc, 0.2 + (on ? 0.16 : 0)), r: 11 });
      checkDot(ctx, x + 38, y + 30, 10, done, cc, 1);
      D.text(ctx, k, x + 60, y + 26, { size: 13, family: 'display', weight: 600, color: done ? '#f2f9fe' : 'rgba(214,230,248,0.6)' });
      D.text(ctx, s, x + 60, y + 45, { size: 9.8, family: 'mono', color: 'rgba(206,224,246,0.64)', maxWidth: cw - 86 });
      if (done) flow(ctx, [[x + 60, y + 52], [x + cw - 28, y + 52]], t, { color: cc, count: 2, speed: 0.42, size: 2.2, lw: 1.3, base: 0.12, offset: k2 * 0.22 });
    });
    if (on) sweep(ctx, x, y0 + 6, cw, ch - 12, t, c.c, 0.06, 0.14);
  });

  // Alt: izlenebilirlik + problem raporu + SAS/HAS
  const by = 566, bh = 132;
  D.panel(ctx, 80, by, 1440, bh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.28), r: 18 });
  D.text(ctx, 'KANIT ZİNCİRİ · İZLENEBİLİRLİK MATRİSİ + PROBLEM RAPORLARI → SAS / HAS', 104, by + 28, { size: 10.2, family: 'mono', weight: 700, color: b, ls: 0.6 });
  const trace = ['HLR', 'LLR', 'KOD', 'TEST', 'SONUÇ'];
  const tc = [G, BL, V, GD, a];
  trace.forEach((s, i) => {
    const x = 104 + i * 176;
    nodeBox(ctx, x, by + 48, 144, 54, s, { color: tc[i], active: 0.85, size: 13 });
    if (i < trace.length - 1) arrowFlow(ctx, x + 148, by + 75, x + 172, by + 75, t, { color: tc[i], lw: 1.8, count: 1, speed: 0.45, size: 2.4, head: 6 });
  });
  // PR akışı
  flow(ctx, [[104, by + 114], [956, by + 114]], t, { color: B, count: 5, speed: 0.38, size: 2.4, lw: 1.4, base: 0.16 });
  D.text(ctx, 'PR-0142 açıldı → düzeltildi → regresyon → kapatıldı', 104, by + 122, { size: 10, family: 'mono', color: 'rgba(206,224,246,0.62)' });
  // SAS/HAS kartı
  D.panel(ctx, 1060, by + 44, 440, 76, { fill: withAlpha(a, 0.07), stroke: withAlpha(a, 0.36), r: 12 });
  D.text(ctx, 'SAS + HAS + HCI · SAS onayına hazırlık', 1080, by + 72, { size: 12.4, family: 'display', weight: 600, color: '#f6fbff' });
  D.text(ctx, 'Açık bulgu yok · konfigürasyon indeksi sabit', 1080, by + 96, { size: 10.2, family: 'mono', color: 'rgba(252,238,206,0.8)' });
  D.panel(ctx, 1060, by + 44, 6, 76, { fill: withAlpha(a, 0.9), r: 3 });
}

// ===========================================================================
// SAHNE 4 — Denetim ve Onay
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Denetim ve Onay', 'Dört SOI kapısı, bulguların kapatılması, SAS/HAS ve sertifikasyon belgeleri: kanıtın mühürlenmesi.');
  // Sol: SOI kapıları
  const lx = 80, ly = 186, lw = 760, lh = 512;
  D.panel(ctx, lx, ly, lw, lh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.3), r: 18 });
  D.text(ctx, 'OTORİTE İNCELEME NOKTALARI · SOI', lx + 20, ly + 28, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.7 });
  const sois = [
    { k: 'SOI#1', t: 'Planlama', s: 'PSAC, PHAC, planlar, araç stratejisi', c: G },
    { k: 'SOI#2', t: 'Geliştirme', s: 'Gereksinim, tasarım, kod / RTL akışı', c: BL },
    { k: 'SOI#3', t: 'Doğrulama', s: 'Testler, kapsama, bağımsız doğrulama', c: V },
    { k: 'SOI#4', t: 'Nihai uygunluk', s: 'SAS/HAS, konfigürasyon indeksi, kapanış', c: GD },
  ];
  const act = Math.floor(prog(u, 0.05, 0.86) * 4 + 0.001) % 4;
  sois.forEach((s, i) => {
    const y = ly + 54 + i * 104;
    const on = i <= act, cur = i === act;
    D.panel(ctx, lx + 22, y, lw - 44, 86, { fill: D.mix('#08101c', s.c, on ? 0.1 : 0.025), stroke: withAlpha(s.c, cur ? 0.76 : on ? 0.38 : 0.14), r: 13, lw: cur ? 1.9 : 1.1 });
    D.text(ctx, s.k, lx + 40, y + 34, { size: 13, family: 'mono', weight: 700, color: on ? s.c : 'rgba(206,222,244,0.5)' });
    D.text(ctx, s.t, lx + 118, y + 36, { size: 18, family: 'display', weight: 600, color: on ? '#f5f9fe' : 'rgba(214,230,248,0.55)' });
    D.text(ctx, s.s, lx + 40, y + 64, { size: 11, family: 'mono', color: 'rgba(206,224,246,0.64)' });
    if (on) {
      checkDot(ctx, lx + lw - 60, y + 43, 12, true, s.c);
      flow(ctx, [[lx + 40, y + 76], [lx + lw - 46, y + 76]], t, { color: s.c, count: 4, speed: 0.4, size: 2.3, lw: 1.3, base: 0.14 });
    } else {
      D.circle(ctx, lx + lw - 60, y + 43, 12, { fill: 'rgba(255,255,255,0.04)', stroke: 'rgba(255,255,255,0.24)', lw: 1.4 });
    }
    if (i < 3) arrowFlow(ctx, lx + lw - 60, y + 60, lx + lw - 60, y + 100, t, { color: s.c, lw: 1.6, count: 1, speed: 0.5, size: 2.4, head: 6, alpha: on ? 0.8 : 0.3 });
  });

  // Sağ üst: bulgu kapanışı
  const rx = 868, ry = 186, rw = 652, rh = 224;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.3), r: 18 });
  D.text(ctx, 'BULGULAR VE KAPANIŞ', rx + 20, ry + 28, { size: 10.4, family: 'mono', weight: 700, color: b, ls: 0.7 });
  const findings = [
    ['F-01', 'Kapsama raporunda 3 karar açığı', '2 test eklendi → kapandı', GD],
    ['F-02', 'FPGA zamanlama kısıtı güncellenmedi', 'SDC dosyası revize → yeniden simüle edildi', GD],
    ['F-03', 'EWIS etiket şeması eksik', 'Kablo listesi güncellendi → kapandı', GD],
    ['F-04', 'SAS’ta araç nitelendirme gerekçesi eksik', 'DO-330 değerlendirmesi eklendi', GD],
  ];
  findings.forEach(([k, f, fix, c], i) => {
    const y = ry + 48 + i * 42;
    D.panel(ctx, rx + 18, y, rw - 36, 36, { fill: 'rgba(255,255,255,0.028)', stroke: withAlpha(c, 0.2), r: 9 });
    D.tag(ctx, rx + 30, y + 18, k, { color: '#08101a', bg: GD, size: 9, weight: 700, padX: 6, padY: 3 });
    D.text(ctx, f, rx + 84, y + 22, { size: 10.8, family: 'body', color: 'rgba(226,238,252,0.86)', maxWidth: 244 });
    D.text(ctx, fix, rx + 336, y + 22, { size: 9.8, family: 'mono', color: 'rgba(178,244,206,0.8)', maxWidth: rw - 356 });
    checkDot(ctx, rx + rw - 42, y + 18, 8, ep(u, 0.1 + i * 0.07, 0.2 + i * 0.07) > 0.3, GD);
  });

  // Sağ alt: belgeler + fotoğraf
  photoPanel(ctx, 'img/history/airworthiness-certificate.webp', 1170, 428, 350, 230, t, {
    accent: a, badge: 'UÇUŞA ELVERİŞLİLİK', caption: 'Convair 880 uçuşa elverişlilik belgesi, 1961 · SDASM Archives · Public domain', alpha: ep(u, 0.08, 0.18), alignY: 0.45,
  });
  sweep(ctx, 1170, 428, 350, 230, t, a, 0.09);
  // belgeler
  D.panel(ctx, rx, 428, 274, 270, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.3), r: 16 });
  D.text(ctx, 'ONAY BELGELERİ', rx + 18, 456, { size: 9.8, family: 'mono', weight: 700, color: a, ls: 0.6 });
  const docs = [['SAS', 'yazılım özeti'], ['HAS', 'donanım özeti'], ['HCI', 'konfig. indeksi'], ['STC', 'kurulum onayı'], ['C of A', 'uçağa özel belge']];
  docs.forEach(([k, s], i) => {
    const y = 478 + i * 42;
    const on = i <= Math.floor(prog(u, 0.2, 0.9) * 5);
    D.panel(ctx, rx + 16, y, 242, 34, { fill: on ? withAlpha(a, 0.08) : 'rgba(255,255,255,0.024)', stroke: withAlpha(a, on ? 0.36 : 0.12), r: 8 });
    D.text(ctx, k, rx + 30, y + 22, { size: 11, family: 'mono', weight: 700, color: on ? a : 'rgba(206,222,244,0.5)' });
    D.text(ctx, s, rx + 102, y + 22, { size: 10.2, family: 'body', color: on ? 'rgba(226,238,250,0.84)' : 'rgba(206,222,244,0.45)' });
    checkDot(ctx, rx + 240, y + 17, 7, on, a);
  });
  // mühür
  const sx = rx + 236, sy = 680;
  ctx.save(); ctx.translate(sx, sy); ctx.rotate(t * 0.35);
  ctx.strokeStyle = withAlpha(a, 0.5); ctx.lineWidth = 1.8; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.arc(0, 0, 24, 0, TAU); ctx.stroke(); ctx.restore();
  D.circle(ctx, sx, sy, 18, { fill: withAlpha(a, 0.14), stroke: withAlpha(a, 0.75), lw: 1.8 });
  D.text(ctx, '✓', sx, sy + 6, { size: 17, family: 'body', weight: 700, color: a, align: 'center' });
}

// ===========================================================================
// SAHNE 5 — Sizden Sonra: Yaşayan Güvence
// ===========================================================================
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Sizden Sonra: Yaşayan Güvence', 'Sertifikasyon bir bitiş değil, döngüdür: izle → değiştir → etki analizi → regresyon → onay.');
  // Sol: yaşam döngüsü halkası
  const lx = 80, ly = 186, lw = 620, lh = 512;
  D.panel(ctx, lx, ly, lw, lh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.3), r: 18 });
  D.text(ctx, 'HİZMETE GİRDİKTEN SONRA', lx + 20, ly + 28, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.7 });
  const cx = lx + lw / 2, cy = ly + 264, R = 156;
  const loop = [
    { l: 'Hizmette izleme', c: GD }, { l: 'Değişiklik talebi', c: G }, { l: 'Etki analizi', c: B }, { l: 'Regresyon testi', c: V }, { l: 'Onay / kayıt', c: a }, { l: 'Bakım & EWIS denetimi', c: BL },
  ];
  D.circle(ctx, cx, cy, R, { stroke: 'rgba(255,255,255,0.1)', lw: 2, dash: [6, 7] });
  loop.forEach((s, i) => {
    const ang = -Math.PI / 2 + (i / loop.length) * TAU;
    const x = cx + Math.cos(ang) * R, y = cy + Math.sin(ang) * R;
    const on = Math.floor(prog(u, 0.05, 0.86) * loop.length + 0.001) % loop.length === i;
    const w = 174, h = 44;
    D.panel(ctx, x - w / 2, y - h / 2, w, h, { fill: D.mix('#08101c', s.c, on ? 0.22 : 0.06), stroke: withAlpha(s.c, on ? 0.8 : 0.28), r: 10, lw: on ? 1.8 : 1.1 });
    D.text(ctx, s.l, x, y + 4, { size: 10.8, family: 'mono', weight: 700, color: '#f3f9fd', align: 'center', maxWidth: w - 14 });
  });
  // dönen paket
  const pp = mod(t * 0.12, 1);
  const pa = -Math.PI / 2 + pp * TAU;
  D.glowDot(ctx, cx + Math.cos(pa) * R, cy + Math.sin(pa) * R, 4.4, b, 16, 0.95);
  const pb = -Math.PI / 2 + mod(pp + 0.33, 1) * TAU;
  D.glowDot(ctx, cx + Math.cos(pb) * R, cy + Math.sin(pb) * R, 3.6, GD, 14, 0.85);
  D.circle(ctx, cx, cy, 64, { fill: 'rgba(8,13,24,0.94)', stroke: withAlpha(a, 0.55), lw: 2 });
  D.text(ctx, '✓', cx, cy + 4, { size: 30, family: 'body', weight: 700, color: a, align: 'center' });
  D.text(ctx, 'ONAYLI KONFİG.', cx, cy + 30, { size: 8.4, family: 'mono', weight: 700, color: withAlpha(a, 0.85), align: 'center' });

  // Sağ: 5 çıkarım
  const rx = 730, rw = 790, ry = 186, rh = 512;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.3), r: 18 });
  D.text(ctx, 'BEŞ ÇIKARIM', rx + 22, ry + 28, { size: 10.4, family: 'mono', weight: 700, color: b, ls: 0.7 });
  const take = [
    ['1 · Güvenlik önce gelir', 'DAL, arıza etkisinden türetilir; kanıtın derinliğini o belirler.', GD],
    ['2 · Kanıt zinciri bütündür', 'Gereksinim → tasarım → kod → test → sonuç → konfigürasyon.', B],
    ['3 · Bağımsızlık kanıt ister', 'Yedeklilik ancak CCA ile ortak nedenler azaltılınca işe yarar.', V],
    ['4 · Standartlar canlıdır', 'DO-254A, DO-160H, ARP4754B/4761A ve YZ rehberlerini doğrula.', G],
    ['5 · Onay bir başlangıçtır', 'Hizmet boyunca değişiklik, bakım ve kayıt disiplini sürer.', a],
  ];
  take.forEach(([k, s, c], i) => {
    const y = ry + 52 + i * 68;
    const on = ep(u, 0.06 + i * 0.08, 0.16 + i * 0.08) > 0.3;
    D.panel(ctx, rx + 22, y, rw - 44, 56, { fill: D.mix('#08101c', c, on ? 0.08 : 0.02), stroke: withAlpha(c, on ? 0.42 : 0.14), r: 11, lw: on ? 1.5 : 1 });
    D.circle(ctx, rx + 46, y + 28, 5, { fill: withAlpha(c, on ? 0.9 : 0.35) });
    D.text(ctx, k, rx + 64, y + 24, { size: 13.4, family: 'display', weight: 600, color: on ? '#f5fafd' : 'rgba(214,230,248,0.6)' });
    D.text(ctx, s, rx + 64, y + 43, { size: 10.4, family: 'mono', color: 'rgba(206,224,246,0.66)', maxWidth: rw - 100 });
    if (on) flow(ctx, [[rx + 64, y + 50], [rx + rw - 44, y + 50]], t, { color: c, count: 2, speed: 0.42, size: 2.1, lw: 1.2, base: 0.12, offset: i * 0.2 });
  });
  // alt kapanış / kapsam
  D.panel(ctx, 80, 722, 1440, 70, { fill: 'rgba(246,182,78,0.06)', stroke: withAlpha(a, 0.3), r: 14 });
  D.text(ctx, 'KAPSAM UYARISI', 104, 748, { size: 9.8, family: 'mono', weight: 700, color: a, ls: 0.7 });
  D.text(ctx, 'Bu ders eğitim ve farkındalık amaçlıdır; resmî sertifikasyon eğitimi veya onaylı prosedür yerine geçmez. Laboratuvarlarla pekiştirin: DAL, yaşam döngüsü, izlenebilirlik, DO-160G, DO-254, EWIS.', 104, 772, { size: 11.8, family: 'body', color: 'rgba(232,242,252,0.82)', maxWidth: 1380 });
  flow(ctx, [[104, 786], [1496, 786]], t, { color: a, count: 7, speed: 0.3, size: 2.4, lw: 1.4, base: 0.16 });
}

export function renderCh12(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
