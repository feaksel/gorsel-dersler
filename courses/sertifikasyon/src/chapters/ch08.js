// Bölüm 08 — EWIS ve 14 CFR 25.1701 (4 sahne)
import * as D from '../engine/draw.js';
import { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand, ep, bez, flow, arrowFlow, hudCard, nodeBox, photoPanel, checkDot, sweep, biArrow } from './kit.js';

const A = '#f6b64e', G = '#ffd166', B = '#b8d16a', GD = '#6ee7a8', BD = '#ff7a6b', V = '#b8a5ff', BL = '#7fb8ff';

// ===========================================================================
// SAHNE 1 — EWIS Nedir?
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('EWIS Nedir?', '14 CFR 25.1701: tel, konnektör, kelepçe, koruma, ek ve bağlantıların bütünü tek bir sistemdir.');
  photoPanel(ctx, 'img/history/wiring-harness.webp', 80, 186, 430, 272, t, {
    accent: b, badge: 'KABLO DEMETİ', caption: 'Convair kablo demeti · San Diego Air & Space Museum Archives · Wikimedia Commons · Public domain', alpha: ep(u, 0.02, 0.12), alignY: 0.45,
  });
  sweep(ctx, 80, 186, 430, 272, t, b, 0.1);
  // Sol alt tanım
  D.panel(ctx, 80, 478, 430, 220, { fill: 'rgba(8,13,24,0.86)', stroke: withAlpha(a, 0.32), r: 16 });
  D.text(ctx, '14 CFR 25.1701 · TANIM', 100, 506, { size: 10, family: 'mono', weight: 700, color: a, ls: 0.7 });
  D.paragraph(ctx, '“Her tel, kablaj cihazı (konnektör, terminal, ek, kelepçe, koruma) ve bunların uçak içindeki bağlantıları — elektrik kablaj ara bağlantı sistemi (EWIS) tek bir sistem olarak ele alınır.”', 100, 534, 390, { size: 12.8, color: 'rgba(226,238,250,0.86)', lh: 1.5, maxLines: 5 });
  D.text(ctx, '2007 EAPAS düzenlemesi · 14 CFR Part 25 Subpart H', 100, 674, { size: 10.6, family: 'mono', weight: 600, color: withAlpha(a, 0.88) });

  // Sağ: sistem haritası — çoklu bileşenler
  const rx = 546, rw = 974, ry = 186, rh = 512;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.3), r: 18 });
  D.text(ctx, 'EWIS = TEK TEK TELLER DEĞİL, BÜTÜNLEŞİK SİSTEM', rx + 22, ry + 28, { size: 10.4, family: 'mono', weight: 700, color: b, ls: 0.7 });
  // çekirdek demet
  const mx = rx + 22, my = ry + 56, mw = rw - 44, mh = 372;
  D.panel(ctx, mx, my, mw, mh, { fill: 'rgba(255,255,255,0.022)', stroke: 'rgba(255,255,255,0.07)', r: 14 });
  // ana demet (eğri)
  const bundle = [[mx + 40, my + 186], [mx + 220, my + 140], [mx + 460, my + 190], [mx + 690, my + 130], [mx + 860, my + 170]];
  // demet teli
  ctx.save(); ctx.strokeStyle = withAlpha(b, 0.55); ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); bundle.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]))); ctx.stroke();
  ctx.strokeStyle = withAlpha(a, 0.7); ctx.lineWidth = 2.4;
  for (let k = -2; k <= 2; k++) { ctx.beginPath(); bundle.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1] + k * 2.2) : ctx.lineTo(p[0], p[1] + k * 2.2))); ctx.stroke(); }
  ctx.restore();
  const bPath = (s) => {
    const f = clamp(s, 0, 1) * (bundle.length - 1), i = Math.min(bundle.length - 2, Math.floor(f)), k = f - i;
    return [lerp(bundle[i][0], bundle[i + 1][0], k), lerp(bundle[i][1], bundle[i + 1][1], k)];
  };
  flow(ctx, bundle, t, { color: a, count: 7, speed: 0.13, size: 3.4, base: 0, tail: 3 });
  // bileşen çağrı kutuları
  const comps = [
    { k: 'TEL / İLETKEN', s: 'AWG kesit · izolasyon', x: mx + 26, y: my + 28, px: 150, py: 152, c: b },
    { k: 'KONNEKTÖR', s: 'pin · kilit · sızdırmazlık', x: mx + 208, y: my + 252, px: 260, py: 168, c: BL },
    { k: 'KELEPÇE', s: 'aralık · tork · yalıtım', x: mx + 412, y: my + 34, px: 430, py: 142, c: V },
    { k: 'KORUMA', s: 'manşon · kanal · örgü', x: mx + 566, y: my + 246, px: 600, py: 176, c: GD },
    { k: 'EK / SPLICE', s: 'krimp · kayıt · erişim', x: mx + 344, y: my + 294, px: 370, py: 216, c: G },
    { k: 'TOPRAKLAMA', s: 'bonding · yıldırım yolu', x: mx + 714, y: my + 34, px: 790, py: 138, c: BD },
  ];
  comps.forEach((c, i) => {
    D.line(ctx, c.px, c.py, c.x + 88, c.y + 24, { color: withAlpha(c.c, 0.35), lw: 1.4, dash: [4, 5] });
    // demet üzerindeki bağlantı noktası
    const hit = bPath((c.px - (mx + 40)) / (bundle[bundle.length - 1][0] - (mx + 40)));
    const pulse = 0.6 + 0.4 * Math.sin(t * 2.4 + i);
    if (hit[1] > my + 20 && hit[1] < my + mh - 20 && hit[0] > mx + 20 && hit[0] < mx + mw - 20) {
      D.glowDot(ctx, hit[0], hit[1], 4.4, c.c, 14, 0.65 + 0.35 * pulse);
    }
    const on = Math.floor(prog(u, 0.05, 0.86) * comps.length + 0.001) % comps.length === i;
    D.panel(ctx, c.x, c.y, 180, 54, { fill: D.mix('#08101c', c.c, on ? 0.16 : 0.06), stroke: withAlpha(c.c, on ? 0.72 : 0.3), r: 11, lw: on ? 1.8 : 1.1 });
    D.text(ctx, c.k, c.x + 12, c.y + 22, { size: 10.8, family: 'mono', weight: 700, color: c.c });
    D.text(ctx, c.s, c.x + 12, c.y + 40, { size: 9.4, family: 'mono', color: 'rgba(212,228,248,0.66)' });
  });
  // alt üç ilke
  const labels = [['Ayrım', 'Kritik kanallar farklı güzergâh'], ['Tanımlama', 'Kalıcı ve okunabilir işaret'], ['Koruma', 'Sürtünme, ısı, sıvı, yangın']];
  labels.forEach(([k, s], i) => {
    const x = mx + 20 + i * 296, y = my + mh - 48;
    D.panel(ctx, x, y, 276, 38, { fill: 'rgba(246,182,78,0.06)', stroke: withAlpha(a, 0.24), r: 9 });
    D.text(ctx, k, x + 12, y + 24, { size: 10.8, family: 'mono', weight: 700, color: a });
    D.text(ctx, s, x + 100, y + 24, { size: 10.2, family: 'body', color: 'rgba(224,236,250,0.78)', maxWidth: 168 });
  });
  D.text(ctx, 'Kablaj, sistemlerin arkasında unutulan bir ayrıntı değil; uçağın sinir sistemidir.', rx + 22, ry + rh - 28, { size: 11.2, family: 'mono', weight: 600, color: 'rgba(226,238,250,0.8)' });
}

// ===========================================================================
// SAHNE 2 — Tasarım Kuralları: Ayrım ve Emniyet
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Tasarım Kuralları: Ayrım ve Emniyet', '25.1707: yedekli kanallar aynı güzergâhtan geçmemeli; yakıt, hidrolik ve sıcak yüzeylerden ayrılmalı.');
  // Sol: kural kartları
  const lx = 80, ly = 186, lw = 484, lh = 512;
  D.panel(ctx, lx, ly, lw, lh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.3), r: 18 });
  D.text(ctx, '14 CFR PART 25 SUBPART H · TASARIM', lx + 20, ly + 28, { size: 10, family: 'mono', weight: 700, color: a, ls: 0.7 });
  const rules = [
    ['25.1703', 'İşlev ve kurulum', 'Uygun tür, güvenli montaj, doğru destek'],
    ['25.1705', 'Sistemler ve işlevler', 'EWIS hangi sistemleri destekliyor?'],
    ['25.1707', 'Sistem ayrımı', 'Tek arıza iki kanalı birlikte etkilememeli'],
    ['25.1709', 'Sistem emniyeti', 'Yangın, ark, sıvı ve hasar senaryoları'],
    ['25.1713 / .1715', 'Yangın · bağlama · yıldırım', 'Alev dayanımı, bonding, statik boşalma'],
    ['25.1717 / .1721', 'Devre koruma · kargo', 'Seçici koruma, kargo bölmesi emniyeti'],
  ];
  const act = Math.floor(prog(u, 0.05, 0.86) * rules.length + 0.001) % rules.length;
  rules.forEach(([n, tt, s], i) => {
    const y = ly + 50 + i * 70;
    const on = i === act;
    D.panel(ctx, lx + 16, y, lw - 32, 58, { fill: D.mix('rgba(255,255,255,0.025)', a, on ? 0.12 : 0.02), stroke: withAlpha(a, on ? 0.58 : 0.14), r: 11, lw: on ? 1.7 : 1 });
    D.tag(ctx, lx + 28, y + 22, n, { color: on ? '#08101a' : a, bg: on ? a : withAlpha(a, 0.1), border: withAlpha(a, on ? 0 : 0.28), size: 9.6, weight: 700, padX: 7 });
    D.text(ctx, tt, lx + 132, y + 24, { size: 13.2, family: 'display', weight: 600, color: '#f3f9fd' });
    D.text(ctx, s, lx + 132, y + 44, { size: 10.4, family: 'mono', color: 'rgba(210,226,246,0.66)', maxWidth: lw - 160 });
    if (on) flow(ctx, [[lx + 132, y + 51], [lx + lw - 26, y + 51]], t, { color: a, count: 3, speed: 0.42, size: 2.2, lw: 1.4, base: 0.12 });
  });

  // Sağ: güzergâh ayrımı görseli
  const rx = 592, rw = 928, ry = 186, rh = 512;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.3), r: 18 });
  D.text(ctx, 'GÖVDE KESİTİ · İKİ YEDEK KANALIN AYRIMI', rx + 22, ry + 28, { size: 10.4, family: 'mono', weight: 700, color: b, ls: 0.7 });
  // kesit büyük oval
  const cutX = rx + 50, cutY = ry + 62, cutW = rw - 100, cutH = 292;
  ctx.save();
  ctx.beginPath(); ctx.ellipse(cutX + cutW / 2, cutY + cutH / 2, cutW / 2, cutH / 2, 0, 0, TAU);
  ctx.fillStyle = 'rgba(15,25,42,0.86)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.46); ctx.lineWidth = 2.2; ctx.stroke();
  ctx.restore();
  // yakıt hattı (kırmızı) ve hidrolik (mavi)
  const fuelY = cutY + 92, hydY = cutY + 188;
  D.line(ctx, cutX + 80, fuelY, cutX + cutW - 80, fuelY, { color: withAlpha(BD, 0.5), lw: 7 });
  D.line(ctx, cutX + 80, fuelY, cutX + cutW - 80, fuelY, { color: withAlpha(BD, 0.9), lw: 1.6, dash: [8, 6] });
  D.text(ctx, 'YAKIT HATTI', cutX + 96, fuelY - 12, { size: 9.2, family: 'mono', weight: 700, color: BD, ls: 0.5 });
  D.line(ctx, cutX + 80, hydY, cutX + cutW - 80, hydY, { color: withAlpha(BL, 0.55), lw: 6 });
  D.text(ctx, 'HİDROLİK / SICAK BÖLGE', cutX + 96, hydY + 20, { size: 9.2, family: 'mono', weight: 700, color: BL, ls: 0.5 });
  // güvenli üst güzergâh (Kanal A) ve alt güzergâh (Kanal B)
  const chA = [[cutX + 46, cutY + 40], [cutX + 180, cutY + 32], [cutX + 360, cutY + 40], [cutX + 560, cutY + 32], [cutX + 730, cutY + 46]];
  const chB = [[cutX + 46, cutY + 246], [cutX + 180, cutY + 254], [cutX + 360, cutY + 246], [cutX + 560, cutY + 254], [cutX + 730, cutY + 244]];
  [[chA, G, 'KANAL A'], [chB, GD, 'KANAL B']].forEach(([pts, c, l], i) => {
    ctx.save(); ctx.strokeStyle = withAlpha(c, 0.55); ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); pts.forEach((p, k) => (k === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]))); ctx.stroke();
    ctx.strokeStyle = withAlpha('#08101a', 0.9); ctx.lineWidth = 3.4; ctx.stroke();
    ctx.restore();
    flow(ctx, pts, t, { color: c, count: 6, speed: 0.14, size: 3.2, base: 0, tail: 2, offset: i * 0.3 });
    D.tag(ctx, pts[0][0] + 8, pts[0][1] + (i === 0 ? -20 : 20), l, { color: '#08101a', bg: c, size: 9.4, weight: 700, padX: 7, padY: 3 });
  });
  // yanlış paylaşılan güzergâh (kesikli kırmızı, hayalet) — engellenen
  const bad = [[cutX + 300, cutY + 80], [cutX + 300, cutY + 130], [cutX + 300, cutY + 190], [cutX + 300, cutY + 226]];
  D.line(ctx, bad[0][0], bad[0][1], bad[1][0], bad[1][1], { color: withAlpha(BD, 0.35), lw: 2, dash: [5, 5] });
  D.circle(ctx, cutX + 300, cutY + 140, 14, { fill: 'rgba(24,8,10,0.9)', stroke: BD, lw: 1.8 });
  D.text(ctx, '✕', cutX + 300, cutY + 146, { size: 14, family: 'body', weight: 700, color: BD, align: 'center' });
  D.text(ctx, 'ortak güzergâh yasak', cutX + 322, cutY + 142, { size: 9.4, family: 'mono', color: withAlpha(BD, 0.85) });
  // fiziksel ayrım okları
  [cutX + 200, cutX + 470].forEach((x, i) => {
    D.line(ctx, x, cutY + 46, x, cutY + 70, { color: withAlpha(BD, 0.5), lw: 1.6, dash: [3, 4] });
    D.text(ctx, 'ayrım', x, cutY + 84, { size: 8.4, family: 'mono', color: 'rgba(255,196,188,0.7)', align: 'center' });
  });

  // Alt: risk senaryosu ve koruma yöntemleri
  const by = ry + 372, bh = 116;
  D.panel(ctx, rx + 24, by, rw - 48, bh, { fill: 'rgba(255,255,255,0.026)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
  D.text(ctx, 'AYRIMI KORUYAN ÖNLEMLER', rx + 44, by + 26, { size: 9.8, family: 'mono', weight: 700, color: a, ls: 0.6 });
  const prot = [['Farklı güzergâh', 'A/B kanalları ayrı demetlerde'], ['Koruma manşonu', 'Kenar, sıcak yüzey, hareketli parça'], ['Bağlama/topraklama', 'Yıldırım ve statik akım yolu'], ['Seçici koruma', 'Sigorta/kesici koordinasyonu']];
  prot.forEach(([k, s], i) => {
    const x = rx + 40 + i * 216;
    D.circle(ctx, x + 6, by + 52, 4.4, { fill: withAlpha(b, 0.9) });
    D.text(ctx, k, x + 18, by + 56, { size: 11.4, family: 'display', weight: 600, color: '#f1f8fd' });
    D.text(ctx, s, x + 18, by + 76, { size: 9.2, family: 'mono', color: 'rgba(208,226,246,0.62)', maxWidth: 190 });
    D.text(ctx, s, x + 18, by + 92, { size: 9.2, family: 'mono', color: 'rgba(208,226,246,0.62)', maxWidth: 190 });
  });
  D.text(ctx, 'Ayrım fiziksel bir önlemdir; çizimdeki renk farkı değil, gerçek mesafe ve koruma önemlidir.', rx + 24, ry + rh - 14, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.56)' });
}

// ===========================================================================
// SAHNE 3 — Tanımlama, Bağlantı ve Bakım
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Tanımlama, Bağlantı ve Bakım', '25.1711 kalıcı işaretleme, 25.1719 erişim, 25.1729 bakım programı: bulunabilen ve sökülebilen kablaj.');
  photoPanel(ctx, 'img/history/cable-lacing.webp', 80, 186, 420, 262, t, {
    accent: b, badge: 'KABLO BAĞLAMA', caption: 'Kablo bağlama maketi · David J. Fred (Dfred) · Wikimedia Commons · CC BY-SA 2.5', alpha: ep(u, 0.02, 0.12), alignY: 0.45,
  });
  sweep(ctx, 80, 186, 420, 262, t, b, 0.1);
  // Sol alt: etiket örneği
  D.panel(ctx, 80, 468, 420, 230, { fill: 'rgba(8,13,24,0.86)', stroke: withAlpha(a, 0.3), r: 16 });
  D.text(ctx, 'TANIMLAMA · KALICI ETİKET', 100, 496, { size: 10, family: 'mono', weight: 700, color: a, ls: 0.7 });
  // kablo + etiketler
  const wy = 548;
  D.line(ctx, 104, wy, 476, wy, { color: withAlpha(b, 0.6), lw: 8 });
  const tags = [['W12-A', 144, G], ['J4', 244, BL], ['SP-07', 350, V]];
  tags.forEach(([l, x, c], i) => {
    D.line(ctx, x, wy - 5, x, wy - 26, { color: withAlpha(c, 0.5), lw: 1.4 });
    D.panel(ctx, x - 34, wy - 50, 68, 26, { fill: 'rgba(8,13,24,0.94)', stroke: withAlpha(c, 0.7), r: 5, lw: 1.5 });
    D.text(ctx, l, x, wy - 33, { size: 10.6, family: 'mono', weight: 700, color: c, align: 'center' });
    checkDot(ctx, x, wy + 26, 9, true, GD);
  });
  D.text(ctx, 'Kablo numarası · konnektör kodu · pin', 104, 608, { size: 11, family: 'mono', color: 'rgba(214,230,248,0.72)' });
  D.text(ctx, 'Bakımda yanlış kablo eşleştirmesini önler.', 104, 632, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.56)' });
  flow(ctx, [[104, 652], [476, 652]], t, { color: b, count: 4, speed: 0.35, size: 2.6, lw: 1.8, base: 0.2 });
  D.text(ctx, 'İşaret silinirse bakım körleşir.', 104, 680, { size: 10.4, family: 'mono', weight: 600, color: withAlpha(BD, 0.85) });

  // Sağ: bükülme yarıçapı ve kelepçe şeması
  const rx = 536, rw = 984, ry = 186, rh = 310;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.3), r: 18 });
  D.text(ctx, 'BAĞLANTI KURALLARI · BÜKÜLME YARIÇAPI VE KELEPÇE', rx + 22, ry + 28, { size: 10.2, family: 'mono', weight: 700, color: b, ls: 0.6 });
  // bükülme görseli
  const bx = rx + 44, by = ry + 70, bw = 380, bh = 190;
  D.panel(ctx, bx, by, bw, bh, { fill: 'rgba(255,255,255,0.026)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
  // demet yolu: yatay → 90° dirsek → dikey
  const elbow = [[bx + 40, by + 74], [bx + 190, by + 74]];
  // dirsek yayı
  ctx.save(); ctx.strokeStyle = withAlpha(b, 0.7); ctx.lineWidth = 14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(bx + 190, by + 74); ctx.quadraticCurveTo(bx + 262, by + 74, bx + 262, by + 146); ctx.lineTo(bx + 262, by + 166); ctx.stroke();
  ctx.strokeStyle = 'rgba(8,13,24,0.9)'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(bx + 190, by + 74); ctx.quadraticCurveTo(bx + 262, by + 74, bx + 262, by + 146); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.strokeStyle = withAlpha(b, 0.55); ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(bx + 40, by + 74); ctx.lineTo(bx + 190, by + 74); ctx.stroke(); ctx.restore();
  // yarıçap oku
  D.line(ctx, bx + 262, by + 74, bx + 262, by + 130, { color: withAlpha(a, 0.6), lw: 1.4, dash: [3, 4] });
  D.line(ctx, bx + 204, by + 74, bx + 204, by + 74, { color: a, lw: 1.4 });
  D.text(ctx, 'R ≥ min bükülme yarıçapı', bx + 272, by + 112, { size: 10, family: 'mono', weight: 600, color: a });
  D.text(ctx, 'keskin dirsek → izolasyon / iletken hasarı', bx + 20, by + 170, { size: 9.4, family: 'mono', color: 'rgba(206,224,246,0.6)' });
  flow(ctx, [[bx + 40, by + 74], [bx + 190, by + 74]], t, { color: b, count: 3, speed: 0.45, size: 2.6, base: 0 });
  // kelepçe görseli
  const cx2 = rx + 470, cy2 = ry + 70, cw2 = 480, ch2 = 190;
  D.panel(ctx, cx2, cy2, cw2, ch2, { fill: 'rgba(255,255,255,0.026)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
  const cy = cy2 + 92;
  D.line(ctx, cx2 + 30, cy, cx2 + cw2 - 30, cy, { color: withAlpha(b, 0.55), lw: 10 });
  for (let i = 0; i < 5; i++) {
    const x = cx2 + 54 + i * 96;
    D.roundRect(ctx, x - 9, cy - 18, 18, 36, 4); ctx.fillStyle = withAlpha(a, 0.22); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.7); ctx.lineWidth = 1.4; ctx.stroke();
    D.line(ctx, x, cy - 30, x, cy - 18, { color: withAlpha(a, 0.5), lw: 1.2 });
  }
  D.line(ctx, cx2 + 54, cy + 34, cx2 + 422, cy + 34, { color: withAlpha(a, 0.45), lw: 1.4, dash: [4, 4] });
  D.text(ctx, 'kelepçe aralığı titreşim bölgesine göre', cx2 + 238, cy + 56, { size: 9.8, family: 'mono', color: withAlpha(a, 0.8), align: 'center' });
  D.text(ctx, 'titreşim bölgesinde daha sık destek · yalıtım manşonu · tork', cx2 + 24, cy2 + 172, { size: 9.6, family: 'mono', color: 'rgba(206,224,246,0.6)' });
  flow(ctx, [[cx2 + 30, cy], [cx2 + cw2 - 30, cy]], t, { color: b, count: 5, speed: 0.4, size: 2.6, base: 0 });

  // Sağ alt: bakım ve erişim
  const my = 514, mh = 184;
  D.panel(ctx, rx, my, rw, mh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.28), r: 18 });
  D.text(ctx, 'ERİŞİM VE BAKIM · 25.1719 / 25.1729', rx + 22, my + 28, { size: 10.2, family: 'mono', weight: 700, color: a, ls: 0.6 });
  const maint = [
    ['25.1711 · Tanımlama', 'Kalıcı, okunabilir, doğru işaretleme; değişiklikte güncelleme.', BL],
    ['25.1719 · Erişilebilirlik', 'Denetim, test ve onarım için paneller ve erişim kapakları.', G],
    ['25.1729 · ICA', 'Sürekli uçuşa elverişlilik talimatlarında EWIS denetim programı.', GD],
    ['Bakım pratiği', 'Görsel denetim · yalıtım direnci · onaylı onarım şemaları.', V],
  ];
  maint.forEach(([k, s, c], i) => {
    const x = rx + 24 + (i % 2) * 478, y = my + 46 + Math.floor(i / 2) * 64;
    D.panel(ctx, x, y, 458, 54, { fill: D.mix('rgba(255,255,255,0.025)', c, 0.05), stroke: withAlpha(c, 0.22), r: 10 });
    D.text(ctx, k, x + 14, y + 21, { size: 11.4, family: 'mono', weight: 700, color: c });
    D.text(ctx, s, x + 14, y + 40, { size: 10.8, family: 'body', color: 'rgba(218,232,248,0.76)', maxWidth: 430 });
    const on = Math.floor(mod(t * 0.8, 4)) === i;
    if (on) flow(ctx, [[x + 14, y + 48], [x + 444, y + 48]], t, { color: c, count: 2, speed: 0.4, size: 2.2, lw: 1.3, base: 0.12 });
  });
}

// ===========================================================================
// SAHNE 4 — Denetim ve Saha
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Denetim ve Saha', '40 maddelik EWIS kontrol listesi; bölgesel riskler ve ağırlıklı uyum puanı.');
  // Sol: 4 kategori x 10 madde noktaları
  const lx = 80, ly = 186, lw = 660, lh = 512;
  D.panel(ctx, lx, ly, lw, lh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.3), r: 18 });
  D.text(ctx, '40 MADDELİK DENETİM LİSTESİ · KATEGORİ UYUMU', lx + 20, ly + 28, { size: 10.2, family: 'mono', weight: 700, color: a, ls: 0.7 });
  const cats = [
    { k: 'FİZİKSEL AYRIM', c: BL, ok: [1, 1, 1, 0, 1, 1, 1, 1, 0, 1] },
    { k: 'TANIMLAMA', c: G, ok: [1, 1, 1, 1, 1, 0, 1, 1, 1, 0] },
    { k: 'BAĞLANTI & KORUMA', c: V, ok: [1, 1, 1, 0, 1, 1, 0, 1, 1, 1] },
    { k: 'BAKIM & DENETİM', c: GD, ok: [1, 1, 0, 1, 1, 1, 1, 1, 0, 0] },
  ];
  const act = Math.floor(prog(u, 0.05, 0.86) * 4 + 0.001) % 4;
  cats.forEach((c, i) => {
    const y = ly + 56 + i * 110;
    const on = i === act;
    const okN = c.ok.reduce((s, x) => s + x, 0);
    D.panel(ctx, lx + 18, y, lw - 36, 92, { fill: D.mix('rgba(255,255,255,0.025)', c.c, on ? 0.11 : 0.02), stroke: withAlpha(c.c, on ? 0.6 : 0.14), r: 12, lw: on ? 1.8 : 1 });
    D.text(ctx, c.k, lx + 36, y + 28, { size: 13.8, family: 'display', weight: 600, color: '#f3f9fd' });
    D.text(ctx, `${okN}/10 · %${okN * 10}`, lx + lw - 36, y + 28, { size: 12.6, family: 'mono', weight: 700, color: c.c, align: 'right' });
    for (let j = 0; j < 10; j++) {
      const x = lx + 48 + j * 58;
      const good = c.ok[j] === 1;
      const crit = j === 3 || j === 7; // kritik madde işaretleri görsel
      const p = good ? 0 : 0.55 + 0.45 * Math.sin(t * 4 + j + i);
      D.circle(ctx, x, y + 60, 11, { fill: good ? withAlpha(GD, 0.2) : withAlpha(BD, 0.12 + 0.1 * p), stroke: good ? withAlpha(GD, 0.75) : withAlpha(BD, 0.65), lw: 1.8 });
      if (good) D.text(ctx, '✓', x, y + 64.5, { size: 12, family: 'body', weight: 700, color: GD, align: 'center' });
      else D.text(ctx, crit ? '!' : '✕', x, y + 64.5, { size: 11, family: 'body', weight: 700, color: BD, align: 'center' });
    }
    if (on) flow(ctx, [[lx + 36, y + 82], [lx + lw - 36, y + 82]], t, { color: c.c, count: 4, speed: 0.42, size: 2.3, lw: 1.4, base: 0.12 });
  });
  D.text(ctx, 'Kritik maddeler (K3) ağırlıklı puanda daha yüksek etkiye sahiptir.', lx + 22, ly + lh - 18, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.54)' });

  // Sağ: skor ve risk
  const rx = 764, rw = 756, ry = 186, rh = 512;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.3), r: 18 });
  D.text(ctx, 'AĞIRLIKLI UYUM VE RİSK DEĞERLENDİRMESİ', rx + 22, ry + 28, { size: 10.2, family: 'mono', weight: 700, color: b, ls: 0.6 });
  // halka %72 (örnek denetim)
  const cx = rx + 142, cy = ry + 152, R = 82;
  const pct = 0.72;
  D.circle(ctx, cx, cy, R, { stroke: 'rgba(255,255,255,0.08)', lw: 16 });
  ctx.save(); ctx.strokeStyle = a; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + pct * TAU * (0.96 + 0.04 * Math.sin(t * 1.8))); ctx.stroke(); ctx.restore();
  D.text(ctx, '%72', cx, cy + 4, { size: 34, family: 'display', weight: 600, color: '#f5f9fe', align: 'center', baseline: 'middle' });
  D.text(ctx, 'ağırlıklı uyum', cx, cy + 28, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  D.text(ctx, '30/40 madde uygun', cx, cy + 106, { size: 11, family: 'mono', weight: 600, color: 'rgba(214,230,248,0.72)', align: 'center' });
  // sayısal ayrıntılar
  const nums = [['Basit sayım', '30/40 = %75,0'], ['Ağırlıklı puan', 'ör. 20/27,8 = %72'], ['Açık kritik madde', '4 adet (yüksek risk)'], ['Risk seviyesi', 'YÜKSEK → kapatılmalı']];
  nums.forEach(([k, v], i) => {
    const y = ry + 60 + i * 44;
    D.panel(ctx, rx + 268, y, rw - 292, 36, { fill: 'rgba(255,255,255,0.028)', stroke: 'rgba(255,255,255,0.08)', r: 9 });
    D.text(ctx, k, rx + 282, y + 23, { size: 10.8, family: 'mono', color: 'rgba(206,222,244,0.62)' });
    D.text(ctx, v, rx + rw - 34, y + 23, { size: 11.6, family: 'mono', weight: 700, color: i === 2 || i === 3 ? BD : '#f2f8fd', align: 'right' });
  });
  // alt: açık kritik maddeler listesi
  const ay = ry + 270;
  D.panel(ctx, rx + 22, ay, rw - 44, 160, { fill: 'rgba(255,122,107,0.055)', stroke: withAlpha(BD, 0.3), r: 12 });
  D.text(ctx, 'AÇIK KRİTİK ÖRNEKLER', rx + 40, ay + 28, { size: 9.8, family: 'mono', weight: 700, color: BD, ls: 0.6 });
  const crits = [
    '#4 · Sıcak yüzeyden koruma yok → izolasyon yaşlanması',
    '#14 · Yakıt hattına yakın demet → sıvı/ark riski',
    '#27 · Devre koruma koordinasyonu doğrulanmamış',
    '#33 · Motor bölgesi özel denetimi kayıt dışı',
  ];
  crits.forEach((s, i) => {
    const y = ay + 54 + i * 26;
    D.circle(ctx, rx + 44, y - 3, 3.4, { fill: BD });
    D.text(ctx, s, rx + 58, y + 1, { size: 11, family: 'body', color: 'rgba(255,220,214,0.86)', maxWidth: rw - 110 });
  });
  // zonal harita ve ark
  const zy = ay + 178;
  D.panel(ctx, rx + 22, zy, rw - 44, 62, { fill: 'rgba(255,255,255,0.026)', stroke: 'rgba(255,255,255,0.08)', r: 11 });
  D.text(ctx, 'BÖLGESEL DENETİM: aynı bölgedeki ortak riskler + ark hatası belirtileri', rx + 40, zy + 24, { size: 10.4, family: 'mono', weight: 600, color: withAlpha(a, 0.86) });
  D.text(ctx, 'Açık kritik maddeler kapatılmadan uçuşa uygunluk kararı verilmez.', rx + 40, zy + 46, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.6)' });
  const arcP = mod(t * 0.3, 1);
  D.plot(ctx, (uu) => Math.sin(uu * TAU * 9 + t * 3) * Math.exp(-Math.pow((uu - arcP) * 9, 2)), { x: rx + rw - 190, y: zy + 36, w: 140, amp: 14, color: BD, lw: 1.8, samples: 70 });
}

export function renderCh08(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
