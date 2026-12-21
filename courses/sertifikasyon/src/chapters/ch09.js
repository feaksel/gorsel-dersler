// Bölüm 09 — TSO, ETSO ve Cihaz Onayı (4 sahne)
import * as D from '../engine/draw.js';
import { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand, ep, bez, flow, arrowFlow, hudCard, nodeBox, photoPanel, checkDot, sweep, biArrow, bolt } from './kit.js';

const A = '#9fc6ff', G = '#f6b64e', B = '#6fd6ff', GD = '#6ee7a8', BD = '#ff7a6b', V = '#b8a5ff', BL = '#7fb8ff';

// ===========================================================================
// SAHNE 1 — TSO Nedir?
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('TSO Nedir?', '14 CFR 21.601: TSO asgari performans standardı; TSOA tasarım + üretim onayı; LODA yalnızca tasarım onayı.');
  photoPanel(ctx, 'img/history/transponder.webp', 80, 186, 380, 230, t, {
    accent: a, badge: 'AVİYONİK CİHAZ', caption: 'Cessna ARC RT-359A transponder paneli · Wikimedia Commons · Public domain', alpha: ep(u, 0.02, 0.12), alignY: 0.45,
  });
  sweep(ctx, 80, 186, 380, 230, t, a, 0.1);
  // Sol alt: kavram kartları
  D.panel(ctx, 80, 436, 380, 262, { fill: 'rgba(8,13,24,0.86)', stroke: withAlpha(b, 0.3), r: 16 });
  D.text(ctx, '14 CFR PART 21 SUBPART O', 100, 461, { size: 10, family: 'mono', weight: 700, color: b, ls: 0.7 });
  const defs = [
    ['TSO', 'Minimum performans standardı', G],
    ['TSOA', 'Tasarım + üretim onayı (üretici)', GD],
    ['LODA', 'Yalnızca tasarım onayı (yabancı üretici)', V],
  ];
  defs.forEach(([k, s, c], i) => {
    const y = 478 + i * 62;
    const on = Math.floor(prog(u, 0.04, 0.84) * 3 + 0.001) % 3 === i;
    D.panel(ctx, 98, y, 344, 52, { fill: D.mix('rgba(255,255,255,0.025)', c, on ? 0.12 : 0.03), stroke: withAlpha(c, on ? 0.6 : 0.16), r: 10, lw: on ? 1.7 : 1 });
    D.text(ctx, k, 114, y + 33, { size: 19, family: 'display', weight: 700, color: c });
    D.text(ctx, s, 188, y + 27, { size: 11.2, family: 'body', weight: 600, color: '#eef6fd' });
    if (on) flow(ctx, [[114, y + 43], [426, y + 43]], t, { color: c, count: 3, speed: 0.4, size: 2.2, lw: 1.4, base: 0.12 });
  });
  D.text(ctx, 'TSO bir cihaz sınıfının asgari performansını tanımlar.', 100, 682, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.6)' });

  // Sağ: TSO → tasarım uygunluğu → yetkilendirme → işaret
  const rx = 492, rw = 1028, ry = 186, rh = 512;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.3), r: 18 });
  D.text(ctx, 'TSO YETKİLENDİRME AKIŞI', rx + 22, ry + 28, { size: 10.4, family: 'mono', weight: 700, color: b, ls: 0.7 });
  const nodes = [
    { k: 'TSO ŞARTNAMESİ', s: 'Belirli cihaz sınıfı · ör. Mode S transponder', c: G },
    { k: 'TASARIM UYGUNLUĞU', s: 'Performans + çevresel + yazılım/donanım atıfları', c: B },
    { k: 'ÜRETİM UYGUNLUĞU', s: 'Kalite sistemi · konformite · izlenebilirlik', c: V },
    { k: 'TSO YETKİLENDİRMESİ', s: 'TSOA (tasarım + üretim) / LODA (tasarım)', c: GD },
    { k: 'CİHAZ İŞARETİ', s: 'TSO no · parça no · seri no · üretici', c: a },
  ];
  const act = Math.floor(prog(u, 0.05, 0.88) * nodes.length + 0.001) % nodes.length;
  nodes.forEach((n, i) => {
    const x = rx + 24, y = ry + 50 + i * 75, w = rw - 48, h = 58;
    const on = i <= act, cur = i === act;
    D.panel(ctx, x, y, w, h, { fill: D.mix('#08101c', n.c, on ? 0.09 : 0.02), stroke: withAlpha(n.c, cur ? 0.72 : on ? 0.36 : 0.14), r: 12, lw: cur ? 1.9 : 1.1 });
    D.tag(ctx, x + 16, y + h / 2, `0${i + 1}`, { color: '#08101a', bg: withAlpha(n.c, on ? 0.92 : 0.35), size: 10.4, weight: 700, padX: 7, padY: 3.5 });
    D.text(ctx, n.k, x + 68, y + h / 2 - 3, { size: 14.4, family: 'display', weight: 600, color: on ? '#f5f9fe' : 'rgba(214,230,248,0.58)', maxWidth: w - 90 });
    D.text(ctx, n.s, x + 68, y + h / 2 + 17, { size: 10.4, family: 'mono', color: 'rgba(204,222,246,0.66)', maxWidth: w - 90 });
    if (on) flow(ctx, [[x + 12, y + h - 9], [x + w - 12, y + h - 9]], t, { color: n.c, count: 4, speed: 0.42, size: 2.3, lw: 1.3, base: 0.14 });
    if (i < nodes.length - 1) arrowFlow(ctx, x + w / 2, y + h + 2, x + w / 2, y + h + 15, t, { color: n.c, lw: 1.8, count: 1, speed: 0.5, size: 2.5, head: 6, alpha: on ? 0.9 : 0.3 });
  });
  // alt not: onay C of A değil
  D.panel(ctx, rx + 24, ry + 432, rw - 48, 64, { fill: 'rgba(246,182,78,0.06)', stroke: withAlpha(G, 0.24), r: 12 });
  D.text(ctx, 'UNUTMA', rx + 42, ry + 455, { size: 9.2, family: 'mono', weight: 700, color: G });
  D.text(ctx, 'TSO/TSOA cihaz performansını onaylar. Cihazın uçağa kurulumu STC veya tip değişikliği kapsamında ayrıca değerlendirilir.', rx + 42, ry + 479, { size: 11.2, family: 'body', color: 'rgba(226,238,250,0.82)', maxWidth: rw - 84 });
}

// ===========================================================================
// SAHNE 2 — ETSO ve Avrupa Yolu
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('ETSO ve Avrupa Yolu', 'Part-21 Subpart O ve CS-ETSO: ETSO yetkilendirmesi, revizyonlar ve BASA ile karşılıklı tanıma.');
  photoPanel(ctx, 'img/history/altitude-encoder.webp', 80, 186, 360, 260, t, {
    accent: a, badge: 'İRTİFA KODLAYICI', caption: 'ACK A-30 irtifa kodlayıcısı · BaronVonQuattro · Wikimedia Commons · CC BY-SA 3.0', alpha: ep(u, 0.02, 0.12), alignY: 0.45,
  });
  sweep(ctx, 80, 186, 360, 260, t, a, 0.1);
  // Sol alt: ETSO yapısı
  D.panel(ctx, 80, 466, 360, 232, { fill: 'rgba(8,13,24,0.86)', stroke: withAlpha(b, 0.3), r: 16 });
  D.text(ctx, 'EASA · PART-21 SUBPART O', 100, 494, { size: 10, family: 'mono', weight: 700, color: b, ls: 0.7 });
  const rows = [['ETSO', 'Avrupa teknik standart emri'], ['CS-ETSO', 'Şartnamelerin numaralı ekleri'], ['ETSOA', 'Tasarım + üretim yetkilendirmesi'], ['BASA', 'FAA ↔ EASA karşılıklı tanıma']];
  rows.forEach(([k, s], i) => {
    const y = 516 + i * 40;
    D.tag(ctx, 100, y, k, { color: a, bg: withAlpha(a, 0.1), border: withAlpha(a, 0.28), size: 9.8, weight: 700, padX: 7, padY: 3.5 });
    D.text(ctx, s, 184, y + 4, { size: 11.4, family: 'body', color: 'rgba(220,234,250,0.84)' });
  });
  D.text(ctx, 'Örn. ETSO-C153a: IMA platform ve modülleri', 100, 680, { size: 10.4, family: 'mono', weight: 600, color: withAlpha(a, 0.82) });

  // Sağ: ETSO işareti anatomisi
  const rx = 472, rw = 1048, ry = 186, rh = 250;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.3), r: 18 });
  D.text(ctx, 'ETSO İŞARETİNİ OKUMAK', rx + 22, ry + 28, { size: 10.4, family: 'mono', weight: 700, color: b, ls: 0.7 });
  D.panel(ctx, rx + 34, ry + 56, 360, 110, { fill: 'rgba(255,255,255,0.035)', stroke: withAlpha(a, 0.5), r: 14 });
  D.text(ctx, 'ETSO-C153a', rx + 214, ry + 122, { size: 36, family: 'display', weight: 700, color: '#f5f9fe', align: 'center' });
  // etiket çizgileri
  const parts = [
    { x: rx + 92, l: 'ETSO', s: 'Avrupa teknik standart emri', c: B },
    { x: rx + 232, l: 'C153', s: 'Cihaz ailesi / şartname no', c: G },
    { x: rx + 330, l: 'a', s: 'Şartname revizyonu', c: GD },
  ];
  parts.forEach((p, i) => {
    const lx = rx + 430 + i * 196;
    D.line(ctx, p.x, ry + 168, p.x, ry + 196, { color: withAlpha(p.c, 0.5), lw: 1.4, dash: [3, 4] });
    D.line(ctx, p.x, ry + 196, lx + 70, ry + 196, { color: withAlpha(p.c, 0.35), lw: 1.4 });
    D.text(ctx, p.l, lx + 70, ry + 222, { size: 11.6, family: 'mono', weight: 700, color: p.c, align: 'center' });
    D.text(ctx, p.s, lx + 70, ry + 240, { size: 9.4, family: 'mono', color: 'rgba(206,224,246,0.6)', align: 'center', maxWidth: 176 });
  });

  // Orta: BASA köprüsü
  const by = 456, bh = 150;
  D.panel(ctx, rx, by, rw, bh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(G, 0.28), r: 18 });
  D.text(ctx, 'İKİ PAZAR, İKİ YOL', rx + 22, by + 28, { size: 10.2, family: 'mono', weight: 700, color: G, ls: 0.7 });
  nodeBox(ctx, rx + 34, by + 50, 290, 72, 'FAA · TSOA / LODA', { color: G, active: 0.85, sub: '14 CFR Part 21 Subpart O', size: 14 });
  nodeBox(ctx, rx + rw - 324, by + 50, 290, 72, 'EASA · ETSOA', { color: B, active: 0.85, sub: 'Part-21 Subpart O · CS-ETSO', size: 14 });
  biArrow(ctx, rx + 332, by + 86, rx + rw - 332, by + 86, t, { color: GD, lw: 2.4, label: 'BASA · karşılıklı kabul', size: 11 });

  // Alt: değişiklik sınıfları + örnekler
  const cy = 626, ch = 72;
  D.panel(ctx, rx, cy, rw, ch, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.24), r: 14 });
  const ex = [['Küçük değişiklik', 'Üretici kontrol eder · kayıt', GD], ['Büyük değişiklik', 'Yeni yetkilendirme gerekir', BD], ['ETSO-C112e/f', 'Mode S transponder revizyonları', B], ['ETSO-C153a', 'IMA platform ve modülleri', V]];
  ex.forEach(([k, s, c], i) => {
    const x = rx + 26 + i * 250;
    D.circle(ctx, x + 6, cy + 24, 4.4, { fill: withAlpha(c, 0.9) });
    D.text(ctx, k, x + 18, cy + 28, { size: 11.4, family: 'display', weight: 600, color: '#f2f8fd' });
    D.text(ctx, s, x + 18, cy + 48, { size: 9.6, family: 'mono', color: 'rgba(206,224,246,0.62)', maxWidth: 224 });
  });
}

// ===========================================================================
// SAHNE 3 — Cihaz Kalifikasyonu ve Kullanım
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Cihaz Kalifikasyonu ve Kullanım', 'TSO atıfları: DO-160G çevre, DO-178C yazılım, DO-254 karmaşık donanım — kurulum ise ayrı bir onaydır.');
  // Sol: TSO atıfları
  const lx = 80, ly = 186, lw = 600, lh = 512;
  D.panel(ctx, lx, ly, lw, lh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.3), r: 18 });
  D.text(ctx, 'TSO/ETSO EKİNDE HANGİ ATIFLAR OLABİLİR?', lx + 20, ly + 28, { size: 10.2, family: 'mono', weight: 700, color: a, ls: 0.6 });
  const refs = [
    { k: 'DO-160G', t: 'Çevresel dayanım', s: 'Sıcaklık, titreşim, EMC, yıldırım', c: G },
    { k: 'DO-178C', t: 'Yazılım güvencesi', s: 'TSO’nun belirttiği seviye (ör. B)', c: BL },
    { k: 'DO-254', t: 'Karmaşık donanım', s: 'FPGA / ASIC tasarım güvencesi', c: GD },
  ];
  refs.forEach((r, i) => {
    const y = ly + 54 + i * 112;
    const on = Math.floor(prog(u, 0.05, 0.85) * 4 + 0.001) % 4 === i;
    D.panel(ctx, lx + 20, y, lw - 40, 94, { fill: D.mix('rgba(255,255,255,0.025)', r.c, on ? 0.12 : 0.03), stroke: withAlpha(r.c, on ? 0.62 : 0.16), r: 13, lw: on ? 1.8 : 1 });
    D.text(ctx, r.k, lx + 40, y + 34, { size: 22, family: 'display', weight: 700, color: r.c });
    D.text(ctx, r.t, lx + 168, y + 30, { size: 14.2, family: 'display', weight: 600, color: '#f3f9fd' });
    D.text(ctx, r.s, lx + 168, y + 54, { size: 11, family: 'mono', color: 'rgba(210,226,246,0.66)' });
    if (on) flow(ctx, [[lx + 40, y + 74], [lx + lw - 40, y + 74]], t, { color: r.c, count: 4, speed: 0.4, size: 2.4, lw: 1.5, base: 0.14 });
  });
  // TSO kutusu
  nodeBox(ctx, lx + 20, ly + 396, lw - 40, 88, 'TSO / ETSO · CİHAZ PERFORMANSI', { color: b, active: 0.9, sub: 'Asgari performans + işaretleme + sapmalar', size: 16 });
  // atıf okları
  refs.forEach((r, i) => {
    const y = ly + 54 + i * 112 + 48;
    flow(ctx, [[lx + lw - 20, y], [lx + lw + 10, y], [lx + lw + 10, ly + 440], [lx + 20 + lw - 20, ly + 440]], t, { color: r.c, count: 2, speed: 0.45, size: 2.5, base: 0.22, alpha: 0.75 });
  });

  // Sağ: kurulum ayrı onay
  const rx = 720, rw = 800, ry = 186, rh = 512;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.3), r: 18 });
  D.text(ctx, 'KURULUM ONAYI AYRI BİR UYGUNLULUKTUR', rx + 22, ry + 28, { size: 10.2, family: 'mono', weight: 700, color: b, ls: 0.6 });
  // ayrım görseli: TSO'lu cihaz → uçak?
  const devX = rx + 36, devY = ry + 58;
  D.panel(ctx, devX, devY, 240, 150, { fill: 'rgba(159,198,255,0.08)', stroke: withAlpha(a, 0.56), r: 14, lw: 1.8 });
  D.roundRect(ctx, devX + 58, devY + 26, 124, 66, 8); ctx.fillStyle = 'rgba(10,16,28,0.94)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.7); ctx.lineWidth = 1.8; ctx.stroke();
  D.text(ctx, 'LRU', devX + 120, devY + 60, { size: 18, family: 'mono', weight: 700, color: '#f3f9fd', align: 'center' });
  D.text(ctx, 'TSO’lu cihaz', devX + 120, devY + 116, { size: 12.6, fontFamily: 'mono', family: 'mono', weight: 700, color: a, align: 'center' });
  D.text(ctx, '✓ performans', devX + 120, devY + 136, { size: 10.2, family: 'mono', color: withAlpha(GD, 0.85), align: 'center' });
  // büyük soru işareti / kurulum kapısı
  const gateX = rx + 326, gateY = ry + 88;
  D.text(ctx, '?', gateX + 46, gateY + 48, { size: 52, family: 'display', weight: 700, color: withAlpha(b, 0.6), align: 'center' });
  arrowFlow(ctx, devX + 246, gateY + 34, gateX - 4, gateY + 34, t, { color: b, lw: 2, count: 2, speed: 0.4, size: 2.6, head: 7 });
  // uçak silueti
  const plX = rx + 480, plY = ry + 124;
  ctx.save(); ctx.translate(plX, plY); ctx.rotate(-0.08);
  ctx.fillStyle = withAlpha(a, 0.12); ctx.strokeStyle = withAlpha(a, 0.7); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, -72); ctx.bezierCurveTo(14, -48, 16, -8, 15, 34); ctx.lineTo(-15, 34); ctx.bezierCurveTo(-16, -8, -14, -48, 0, -72); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-14, -8); ctx.lineTo(-92, 30); ctx.lineTo(-92, 46); ctx.lineTo(-14, 30); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(14, -8); ctx.lineTo(92, 30); ctx.lineTo(92, 46); ctx.lineTo(14, 30); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-10, 26); ctx.lineTo(-40, 58); ctx.lineTo(-40, 68); ctx.lineTo(-8, 46); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(10, 26); ctx.lineTo(40, 58); ctx.lineTo(40, 68); ctx.lineTo(8, 46); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
  D.text(ctx, 'uçak + kurulum', plX, ry + 208, { size: 12, family: 'mono', weight: 700, color: a, align: 'center' });
  D.text(ctx, 'STC / tip değişikliği', plX, ry + 228, { size: 10.4, family: 'mono', color: withAlpha(b, 0.86), align: 'center' });

  // Alt: kurulum kontrol listesi
  const ky = ry + 256;
  D.text(ctx, 'KURULUMDA AYRICA DEĞERLENDİRİLİR', rx + 22, ky, { size: 10, family: 'mono', weight: 700, color: a, ls: 0.6 });
  const checks = [
    ['Güç bütçesi ve gerilim darbeleri', G], ['Soğutma ve sıcaklık sınırları', B], ['Arayüzler (ARINC 429, ayrık G/Ç)', BL],
    ['RF yayım / duyarlılık etkileşimi', V], ['Kablaj · EWIS ayrımı ve tanımlama', GD], ['Kokpit yerleşimi ve insan faktörleri', a],
  ];
  checks.forEach(([s, c], i) => {
    const x = rx + 24 + (i % 2) * 384, y = ky + 18 + Math.floor(i / 2) * 46;
    const on = ep(u, 0.1 + i * 0.05, 0.2 + i * 0.05) > 0.35;
    D.panel(ctx, x, y, 372, 36, { fill: 'rgba(255,255,255,0.028)', stroke: withAlpha(c, 0.22), r: 9 });
    checkDot(ctx, x + 20, y + 18, 8, on, c, 1);
    D.text(ctx, s, x + 38, y + 22, { size: 11.2, family: 'body', color: on ? '#f1f8fd' : 'rgba(214,230,248,0.65)' });
  });
  D.panel(ctx, rx + 24, ky + 164, rw - 48, 44, { fill: 'rgba(255,122,107,0.07)', stroke: withAlpha(BD, 0.3), r: 10 });
  D.text(ctx, 'TSO’lu cihaz takmak tek başına uçağı onaylı yapmaz; kurulum kanıtı ayrıdır.', rx + 40, ky + 191, { size: 11.4, family: 'mono', weight: 600, color: withAlpha(BD, 0.92) });
  D.text(ctx, 'IMA örneği: ETSO-C153a modülü, platform entegrasyonuyla birlikte değerlendirilir (DO-297 ilgili olabilir).', rx + 24, ry + rh - 18, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.5)' });
}

// ===========================================================================
// SAHNE 4 — Onay Ailesi: TC, STC, TSOA, PMA
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Onay Ailesi: TC, STC, TSOA, PMA', 'Her belge farklı bir soruya cevap verir; hangi onayın gerektiği değişikliğin kapsamına bağlıdır.');
  const cards = [
    { k: 'TC', t: 'Tip sertifikası', s: 'Uçak / motor / pervane modelinin tasarımı', who: 'FAA · EASA · SHGM', ex: 'Yeni uçak modeli', c: G },
    { k: 'STC', t: 'Ek tip sertifikası', s: 'Onaylı tasarımda büyük değişiklik', who: 'FAA · EASA · SHGM', ex: 'Cam kokpit yenileme', c: B },
    { k: 'TSOA / ETSOA', t: 'Cihaz yetkilendirmesi', s: 'Belirli cihazın asgari performansı', who: 'FAA (TSOA) · EASA (ETSOA)', ex: 'Mode S transponder', c: V },
    { k: 'LODA', t: 'TSO tasarım onayı', s: 'Yabancı üretici için tasarım onayı', who: 'FAA', ex: 'Üretim onayı değildir', c: '#9fc6ff' },
    { k: 'PC', t: 'Üretim sertifikası', s: 'Seri üretim onaylı tasarıma uygun', who: 'FAA · EASA (POA)', ex: 'Montaj hattı', c: GD },
    { k: 'PMA', t: 'Parça üretim onayı', s: 'Onaylı tasarımın yerine yedek parça', who: 'FAA', ex: 'İkiz kaynaklı parça', c: a },
  ];
  const cw = 460, ch = 152, cg = 24, x0 = 80, y0 = 186;
  const act = Math.floor(prog(u, 0.05, 0.86) * cards.length + 0.001) % cards.length;
  cards.forEach((c, i) => {
    const x = x0 + (i % 3) * (cw + cg), y = y0 + Math.floor(i / 3) * (ch + cg);
    const on = i === act;
    D.panel(ctx, x, y, cw, ch, { fill: D.mix('#08101c', c.c, on ? 0.13 : 0.03), stroke: withAlpha(c.c, on ? 0.7 : 0.2), r: 16, lw: on ? 2 : 1.1 });
    D.tag(ctx, x + 18, y + 28, c.k, { color: on ? '#08101a' : c.c, bg: on ? c.c : withAlpha(c.c, 0.11), border: on ? null : withAlpha(c.c, 0.3), size: 11.6, weight: 700 });
    D.text(ctx, c.t, x + 18, y + 66, { size: 19, family: 'display', weight: 600, color: '#f5f9fe' });
    D.text(ctx, c.s, x + 18, y + 92, { size: 11.8, family: 'body', color: 'rgba(218,234,250,0.78)', maxWidth: cw - 36 });
    D.text(ctx, c.who, x + 18, y + 116, { size: 10, family: 'mono', color: withAlpha(c.c, 0.8) });
    D.text(ctx, c.ex, x + cw - 18, y + 116, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.58)', align: 'right' });
    if (on) flow(ctx, [[x + 18, y + ch - 12], [x + cw - 18, y + ch - 12]], t, { color: c.c, count: 4, speed: 0.4, size: 2.4, lw: 1.4, base: 0.14 });
  });

  // Alt: karar akışı
  const dy = 556, dh = 142;
  D.panel(ctx, 80, dy, 1440, dh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.26), r: 18 });
  D.text(ctx, 'HANGİ ONAY? KARAR AKIŞI', 104, dy + 28, { size: 10.2, family: 'mono', weight: 700, color: a, ls: 0.6 });
  const flowCards = [
    { k: 'Yeni uçak / motor / pervane tasarımı', v: 'TC', c: G },
    { k: 'Mevcut tasarımda büyük değişiklik', v: 'STC', c: B },
    { k: 'Yeni aviyonik cihaz (asgari performans)', v: 'TSO / ETSO', c: V },
    { k: 'Uçağa kurulum', v: 'STC / tip değişikliği', c: GD },
  ];
  flowCards.forEach((f, i) => {
    const x = 104 + i * 296;
    D.panel(ctx, x, dy + 44, 272, 74, { fill: D.mix('rgba(255,255,255,0.028)', f.c, 0.06), stroke: withAlpha(f.c, 0.34), r: 11 });
    D.text(ctx, f.k, x + 14, dy + 68, { size: 10, family: 'body', color: 'rgba(218,234,250,0.76)', maxWidth: 248 });
    D.text(ctx, f.v, x + 14, dy + 100, { size: 16, family: 'display', weight: 700, color: f.c, maxWidth: 248 });
    if (i < 3) arrowFlow(ctx, x + 276, dy + 81, x + 294, dy + 81, t, { color: f.c, lw: 1.8, count: 1, speed: 0.45, size: 2.4, head: 6 });
  });
  // final C of A
  D.panel(ctx, 1298, dy + 38, 202, 86, { fill: withAlpha(a, 0.08), stroke: withAlpha(a, 0.5), r: 12 });
  D.text(ctx, 'C of A', 1399, dy + 72, { size: 22, family: 'display', weight: 700, color: a, align: 'center' });
  D.text(ctx, 'her uçağa ayrı', 1399, dy + 98, { size: 9.6, family: 'mono', color: 'rgba(220,232,248,0.68)', align: 'center' });
}

export function renderCh09(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
