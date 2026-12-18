// Bölüm 08 — Haberleşme Omurgası: Veri Yolları ve Kablolar (4 sahne)
import * as D from '../engine/draw.js';
import * as K from '../engine/kit.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

function packet(ctx, x, y, label, color, w = 58) {
  D.roundRect(ctx, x - w / 2, y - 11, w, 22, 6); ctx.fillStyle = 'rgba(7,12,22,0.94)'; ctx.fill(); ctx.strokeStyle = color; ctx.lineWidth = 1.6; ctx.stroke();
  D.text(ctx, label, x, y + 4, { size: 9.2, family: 'mono', weight: 700, color, align: 'center' });
}

function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('ARINC 429', 'Tek yönlü, yayın esaslı ve şaşırtıcı derecede basit: bir verici, 78 Ω ekranlı burgulu çift üzerinden en fazla 20 alıcıya 32 bitlik kelimeler yayınlar.');
  // ÜST: topoloji
  D.panel(ctx, 78, 204, 1444, 300, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'SIMPLEX YAYIN · 1 VERİCİ → 20 ALICIYA KADAR', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  K.chip(ctx, 108, 328, 144, 104, 'TX', 'VERİCİ · kaynak', { color: a, active: 0.85 });
  // ekranlı çift
  D.roundRect(ctx, 300, 296, 744, 170, 18); ctx.setLineDash([7, 7]); ctx.strokeStyle = withAlpha(b, 0.38); ctx.lineWidth = 1.6; ctx.stroke(); ctx.setLineDash([]);
  K.wire(ctx, [[260, 356], [1180, 356]], { color: '#f6b64e', w: 5, glow: 6 });
  K.wire(ctx, [[260, 400], [1180, 400]], { color: '#8ea3c2', w: 4.4 });
  D.text(ctx, '78 Ω ekranlı burgulu çift', 472, 332, { size: 12.5, family: 'mono', weight: 700, color: b });
  D.text(ctx, 'ekran her iki uçta + ara noktalarda topraklı', 302, 468, { size: 10.2, family: 'mono', color: 'rgba(204,230,248,0.6)' });
  D.text(ctx, 'tek yönlü: alıcılar yalnızca dinler; onay (ACK) yoktur', 302, 490, { size: 10.2, family: 'mono', color: 'rgba(204,230,248,0.5)' });
  D.tag(ctx, 100, 462, 'Çift yönlü konuşma = iki ayrı hat', { color: 'rgba(226,238,252,0.82)', bg: 'rgba(255,255,255,0.045)', border: 'rgba(255,255,255,0.11)', size: 10.5 });

  D.text(ctx, '12,5 kbps veya 100 kbps', 974, 236, { size: 10.5, family: 'mono', weight: 700, color: a });
  // alıcılar
  ['RX 1', 'RX 2', 'RX 3', 'RX 20'].forEach((r, i) => {
    const y = 288 + i * 48;
    D.line(ctx, 1180, 378, 1230, y + 18, { color: withAlpha(b, 0.32), lw: 2 });
    D.roundRect(ctx, 1230, y, 118, 34, 9); ctx.fillStyle = 'rgba(10,18,32,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, i === 3 ? 0.3 : 0.65); ctx.lineWidth = 1.6; ctx.stroke();
    D.text(ctx, r, 1289, y + 22, { size: 11.5, family: 'mono', weight: 700, color: i === 3 ? 'rgba(206,224,246,0.55)' : '#e8f4ff', align: 'center' });
  });
  // sinyal darbeleri (hepsi aynı anda)
  for (let k = 0; k < 5; k++) K.pulseDot(ctx, [[260, 356], [1180, 356]], mod(t * 0.28 + k / 5, 1), a, { r: 4.2, glow: 12 });

  // ALT SOL: 32-bit kelime
  D.panel(ctx, 78, 522, 900, 202, { r: 20, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, '32 BİTLİK KELİME YAPISI', 102, 552, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const segs = [
    ['ETİKET', 8, '#5ad7e8'], ['SDI', 2, '#c084fc'], ['VERİ (BNR / BCD)', 19, '#f6b64e'], ['SSM', 2, '#f472b6'], ['P', 1, '#6ee7a8'],
  ];
  const bx = 104, bw = 848, by = 576, bh = 62;
  let cx = bx;
  segs.forEach(([lab, bits, c], i) => {
    const w = (bits / 32) * bw;
    const ap = ep(u, 0.12 + i * 0.07, 0.26 + i * 0.07);
    ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * ap;
    D.roundRect(ctx, cx + 1, by, w - 2, bh, 8); ctx.fillStyle = withAlpha(c, 0.2); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.7); ctx.lineWidth = 1.6; ctx.stroke();
    D.text(ctx, lab, cx + w / 2, by + 27, { size: bits <= 2 ? 10 : 13, family: 'mono', weight: 700, color: c, align: 'center' });
    D.text(ctx, `${bits} bit`, cx + w / 2, by + 47, { size: 10.2, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.72)', align: 'center' });
    ctx.restore();
    cx += w;
  });
  D.text(ctx, 'Etiket 8 bit · SDI 2 bit · veri 19 bit · SSM 2 bit · tek eşlik biti (32. bit)', 104, 676, { size: 11.4, color: 'rgba(212,227,247,0.68)' });
  D.text(ctx, 'Kelimeler arasında en az 4 bit süresi NULL (0 V) boşluk bulunur.', 104, 698, { size: 11.4, color: 'rgba(212,227,247,0.52)' });

  // ALT SAĞ: BPRZ dalga formu
  D.panel(ctx, 998, 522, 524, 202, { r: 20, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'BIPOLAR RZ · +10 V / 0 / −10 V', 1022, 552, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.1 });
  D.text(ctx, 'her bit 2. yarıda 0 V’a döner → kendinden saatli', 1498, 552, { size: 9.4, family: 'mono', color: 'rgba(206,228,246,0.55)', align: 'right' });
  const bits = [1, 0, 1, 1, 0];
  const gx = 1040, gy = 628, cellW = 82, half = 34;
  D.line(ctx, 1028, gy, 1482, gy, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  D.text(ctx, '+10 V', 1024, gy - half + 4, { size: 9.2, family: 'mono', color: 'rgba(206,224,246,0.5)', align: 'right' });
  D.text(ctx, '−10 V', 1024, gy + half + 4, { size: 9.2, family: 'mono', color: 'rgba(206,224,246,0.5)', align: 'right' });
  D.text(ctx, '0', 1024, gy + 4, { size: 9.2, family: 'mono', color: 'rgba(206,224,246,0.5)', align: 'right' });
  bits.forEach((bit, i) => {
    const x = gx + i * cellW, yP = bit ? gy - half : gy + half, col = bit ? a : '#f472b6';
    D.line(ctx, x, gy, x + half, gy, { color: col, lw: 3 }); D.line(ctx, x + half, gy, x + half, yP, { color: col, lw: 3 });
    D.line(ctx, x + half, yP, x + cellW, yP, { color: col, lw: 3 }); D.line(ctx, x + cellW, yP, x + cellW, gy, { color: col, lw: 3 });
    D.text(ctx, String(bit), x + cellW / 2, gy + 62, { size: 11.5, family: 'mono', weight: 700, color: col, align: 'center' });
    if (i === 0) D.line(ctx, x + cellW, gy - 62, x + cellW, gy + 44, { color: 'rgba(255,255,255,0.14)', lw: 1, dash: [3, 4] });
  });
  D.text(ctx, 'her bit ilk yarıda ±10 V, ikinci yarıda 0 V', 1234, 696, { size: 9.4, family: 'mono', color: 'rgba(206,228,246,0.45)', align: 'center' });
}

function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('MIL-STD-1553B', 'Komut-yanıt esaslı, çift yedekli veri yolu: 1 Mbps Manchester II, 78 Ω twinax, 31 uzak terminale kadar, her iki uçta 78 Ω sonlandırma ve tipik olarak 20 ft’yi aşmayan transformatörlü stub.');
  // ÜST: topoloji
  D.panel(ctx, 78, 204, 1444, 278, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'ÇİFT YEDEKLİ VERİ YOLU · A / B', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  // terminatörler ve hatlar
  ['A', 'B'].forEach((nm, i) => {
    const y = 300 + i * 64, c = i === 0 ? a : b;
    D.line(ctx, 150, y, 1450, y, { color: c, lw: 5, glow: 6 });
    D.roundRect(ctx, 102, y - 19, 48, 38, 8); ctx.fillStyle = '#1a2639'; ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 1.8; ctx.stroke();
    D.text(ctx, '78Ω', 126, y + 4, { size: 10, family: 'mono', weight: 700, color: c, align: 'center' });
    D.roundRect(ctx, 1450, y - 19, 48, 38, 8); ctx.fillStyle = '#1a2639'; ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 1.8; ctx.stroke();
    D.text(ctx, '78Ω', 1474, y + 4, { size: 10, family: 'mono', weight: 700, color: c, align: 'center' });
    D.text(ctx, `HAT ${nm}`, 168, y - 14, { size: 9.8, family: 'mono', weight: 700, color: c, ls: 0.8 });
  });
  // BC, BM, RT'ler + kuplaj düğümleri
  const rts = [
    { x: 480, l: 'RT 1' }, { x: 820, l: 'RT 2' }, { x: 1180, l: 'RT 3' },
  ];
  // BC
  D.line(ctx, 236, 400, 236, 348, { color: a, lw: 3 }); D.circle(ctx, 236, 300, 7, { fill: a }); D.circle(ctx, 236, 364, 7, { fill: b });
  K.chip(ctx, 150, 404, 148, 58, 'BC', 'Bus Controller', { color: a, active: 0.85 });
  // BM
  D.line(ctx, 790, 400, 790, 364, { color: b, lw: 2.4, dash: [5, 5] }); D.circle(ctx, 790, 300, 6, { fill: withAlpha(a, 0.5) });
  K.chip(ctx, 718, 404, 144, 58, 'BM', 'Bus Monitor', { color: '#94a3b8', active: 0.45 });
  rts.forEach((rt, i) => {
    [300, 364].forEach((y, k) => { D.line(ctx, rt.x, 424, rt.x, y + 8, { color: k === 0 ? a : b, lw: 3 }); D.circle(ctx, rt.x, y, 7, { fill: '#0b1424', stroke: k === 0 ? a : b, lw: 2 }); });
    K.chip(ctx, rt.x - 74, 424, 148, 46, rt.l, 'Remote Terminal', { color: i === 0 ? a : b, active: i === 0 ? 0.9 : 0.55 });
    D.tag(ctx, rt.x, 404, 'stub ≤ 20 ft', { color: 'rgba(220,234,250,0.72)', bg: 'rgba(8,13,24,0.9)', border: 'rgba(255,255,255,0.12)', size: 8.8, padX: 8, padY: 4 });
  });
  // komut/yanıt animasyonu (A sonra B)
  const cyc = mod(t * 0.22, 1);
  if (cyc < 0.5) {
    const c1 = cyc / 0.5;
    if (c1 < 0.45) {
      const p = K.polyAt([[236, 300], [480, 300], [480, 420]], ease.inOutCubic(c1 / 0.45));
      packet(ctx, p[0], p[1], 'KOMUT', a, 56);
    } else if (c1 > 0.62) {
      const q = (c1 - 0.62) / 0.38;
      const p = K.polyAt([[480, 420], [480, 300], [236, 300]], ease.inOutCubic(q));
      packet(ctx, p[0], p[1], 'YANIT', '#6ee7a8', 52);
    }
  } else {
    D.tag(ctx, 666, 270, 'A hattı → B hattı yedeklilik', { color: '#07101b', bg: b, size: 9.8, weight: 700, alpha: 0.9 });
  }
  D.text(ctx, '1 Mbps · Manchester II · tek BC + 31 RT’ye kadar + BM', 1498, 470, { size: 10.6, family: 'mono', color: 'rgba(208,224,246,0.58)', align: 'right' });

  // ALT SOL: kuplaj kutusu
  D.panel(ctx, 78, 500, 690, 224, { r: 20, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'KUPLAJ KUTUSU · İZOLASYON VE EMPEDANS', 102, 530, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1 });
  // ana hat (soldan sağa) ve stub (aşağı)
  D.line(ctx, 116, 610, 420, 610, { color: '#f6b64e', lw: 5 });
  D.line(ctx, 420, 610, 730, 610, { color: '#f6b64e', lw: 5 });
  D.circle(ctx, 420, 610, 9, { fill: '#0b1424', stroke: a, lw: 2.4 });
  // transformatör
  D.line(ctx, 420, 610, 420, 578, { color: a, lw: 3 });
  ctx.save(); ctx.strokeStyle = b; ctx.lineWidth = 2.6;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(420, 566, 8 + i * 0, 0, 0); }
  D.line(ctx, 398, 558, 398, 584, { color: b, lw: 4 }); D.line(ctx, 442, 558, 442, 584, { color: b, lw: 4 }); ctx.restore();
  D.text(ctx, '1:1,41', 420, 548, { size: 11, family: 'mono', weight: 700, color: b, align: 'center' });
  D.line(ctx, 442, 572, 560, 572, { color: b, lw: 3 }); D.line(ctx, 560, 572, 560, 650, { color: b, lw: 3 });
  // izolasyon dirençleri
  [[494, 594], [530, 594]].forEach(([x, y]) => { D.roundRect(ctx, x - 16, y - 8, 34, 16, 4); ctx.fillStyle = '#243248'; ctx.fill(); ctx.strokeStyle = a; ctx.lineWidth = 1.6; ctx.stroke(); });
  D.text(ctx, '0,75·Z₀ arıza izolasyon dirençleri', 580, 534, { size: 10, family: 'mono', weight: 600, color: a });
  D.tag(ctx, 580, 646, 'STUB → RT (≤ 20 ft)', { color: '#dceeff', bg: 'rgba(90,215,232,0.1)', border: 'rgba(90,215,232,0.3)', size: 10 });
  D.text(ctx, 'Stub kısa devre olsa bile ana hat çalışmaya devam eder.', 102, 704, { size: 11.2, color: 'rgba(212,227,247,0.68)' });

  // ALT SAĞ: özellik kartları
  D.panel(ctx, 788, 500, 734, 224, { r: 20, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'FİZİKSEL KATMAN ÖZETİ', 812, 530, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1 });
  const specs = [
    ['Kablo', 'Ekranlı twinax · 70–85 Ω (tipik 78 Ω @ 1 MHz)'],
    ['Sonlandırma', 'Her iki uçta 78 Ω ± %2 terminatör'],
    ['Stub', 'Transformatörlü tipik ≤ 20 ft · doğrudan < 1 ft'],
    ['Kapasitans / burgu', '≤ 30 pF/ft · ≥ 4 burgu/ft · zayıflama ≤ 1,5 dB/100 ft @ 1 MHz'],
    ['Kodlama / hız', 'Manchester II · 1 Mbps · 16 veri biti + eşlik'],
  ];
  specs.forEach(([k, v], i) => {
    const y = 562 + i * 30;
    D.text(ctx, k, 812, y, { size: 10.5, family: 'mono', weight: 700, color: a });
    D.text(ctx, v, 970, y, { size: 11.1, color: 'rgba(222,235,250,0.82)' });
  });
}

function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Ethernet, AFDX ve Fiber', 'AFDX/ARINC 664 Part 7, ticari Ethernet’i sanal bağlantılar ve trafik şekillendirmeyle belirlenimci hale getirir. Fiziksel katmanda 100 Ω quadrax ya da fiber optik kullanılır.');
  // SOL: AFDX ağı
  D.panel(ctx, 78, 204, 744, 318, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'AFDX · ÇİFT YEDEKLİ ANAHTARLAMALI AĞ', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.1 });
  // ES kutuları
  K.chip(ctx, 104, 276, 134, 64, 'ES 1', 'End System', { color: b, active: 0.8 });
  K.chip(ctx, 104, 386, 134, 64, 'ES 2', 'End System', { color: b, active: 0.8 });
  K.chip(ctx, 670, 330, 132, 64, 'ES 3', 'End System', { color: b, active: 0.8 });
  // anahtarlar
  K.chip(ctx, 354, 264, 146, 58, 'SWITCH A', 'A ağı', { color: a, active: 0.85 });
  K.chip(ctx, 354, 398, 146, 58, 'SWITCH B', 'B ağı', { color: '#f472b6', active: 0.85 });
  // bağlantılar
  const links = [
    [[238, 302], [354, 293], a], [[238, 412], [354, 427], '#f472b6'],
    [[500, 293], [670, 354], a], [[500, 427], [670, 372], '#f472b6'],
    [[238, 318], [354, 416], 'rgba(255,255,255,0.2)'], [[500, 412], [670, 364], 'rgba(255,255,255,0.2)'],
  ];
  links.forEach(([p0, p1, c], i) => {
    K.wire(ctx, [p0, p1], { color: c, w: 3.2, dash: i >= 4 ? [4, 6] : null, alpha: 0.7 });
    if (i < 4) K.pulseDot(ctx, [p0, p1], mod(t * 0.35 + i * 0.22, 1), c, { r: 4.2, glow: 12 });
  });
  // aynı çerçeve iki ağda
  D.tag(ctx, 378, 486, 'A + B ağına eşzamanlı kopya', { color: 'rgba(228,240,252,0.82)', bg: 'rgba(255,255,255,0.045)', border: 'rgba(255,255,255,0.12)', size: 9.6, align: 'center' });
  D.tag(ctx, 104, 466, '100 Mbps · tam çift yönlü', { color: a, bg: withAlpha(a, 0.1), border: withAlpha(a, 0.3), size: 9.4 });

  // SAĞ: fiber optik
  D.panel(ctx, 842, 204, 680, 318, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'FİBER · ARINC 801 TERMINUS', 866, 236, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.1 });
  K.chip(ctx, 872, 318, 118, 72, 'E/O', 'elektrik → ışık', { color: b, active: 0.8 });
  // fiber kablo
  K.wire(ctx, [[990, 354], [1200, 354]], { color: '#1e2c44', w: 24 });
  K.wire(ctx, [[990, 354], [1200, 354]], { color: '#5ad7e8', w: 4, glow: 8 });
  for (let k = 0; k < 4; k++) K.pulseDot(ctx, [[990, 354], [1200, 354]], mod(t * 0.42 + k / 4, 1), '#e0f7ff', { r: 4.2, glow: 16 });
  D.text(ctx, 'fiber', 1094, 384, { size: 10, family: 'mono', color: 'rgba(204,232,248,0.55)', align: 'center' });
  // ARINC 801 terminus kesiti
  K.contact(ctx, 1220, 354, { len: 244, h: 34, color: '#dfb866' });
  // seramik ferrule
  D.roundRect(ctx, 1214, 344, 54, 20, 8); ctx.fillStyle = '#e8eefc'; ctx.fill(); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.4; ctx.stroke();
  // yay
  ctx.save(); ctx.strokeStyle = '#93c5fd'; ctx.lineWidth = 2.2; ctx.beginPath();
  for (let i = 0; i < 8; i++) { const x = 1290 + i * 8; ctx.lineTo(x, 354 + (i % 2 ? -9 : 9)); } ctx.stroke(); ctx.restore();
  D.tag(ctx, 1238, 314, '1,25 mm seramik ferrule', { color: '#e8f1ff', bg: 'rgba(8,13,24,0.9)', border: 'rgba(255,255,255,0.16)', size: 9.4, align: 'center' });
  D.tag(ctx, 1394, 408, 'cinsiyetsiz #16 termini', { color: a, bg: 'rgba(8,13,24,0.9)', border: withAlpha(a, 0.3), size: 9.4, align: 'center' });
  D.text(ctx, '850/1300 nm (MM) · 1310/1550 nm (SM) · PC / UPC / APC', 866, 482, { size: 10.2, family: 'mono', color: 'rgba(206,230,248,0.6)' });
  D.text(ctx, 'Temizlik + sonlandırma + IL/RL ölçümü zorunludur.', 866, 502, { size: 10.5, color: 'rgba(212,227,247,0.55)' });

  // ALT: kartlar
  const cards = [
    ['AFDX / ARINC 664 P7', 'Sanal bağlantı (VL) · BAG 1–128 ms · çift yedekli A/B · 100 Mbps', a],
    ['1000BASE-T / 10GBASE-T', 'Dört çiftli 100 Ω kablolar (Cat5e/6A/8 sınıfı havacılık eşdeğerleri) veya fiber', b],
    ['QUADRAX · 100 Ω', 'İki diferansiyel çift tek kabloda · MIL-DTL-38999 size 8 kontak · laser stripping', '#6ee7a8'],
  ];
  cards.forEach(([ti, su, c], i) => {
    const x = 78 + i * 484, w = 472;
    const ap = ep(u, 0.18 + i * 0.1, 0.32 + i * 0.1);
    ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * ap;
    D.panel(ctx, x, 544, w, 180, { r: 20, fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(c, 0.28) });
    D.roundRect(ctx, x + 22, 574, 48, 34, 8); ctx.fillStyle = withAlpha(c, 0.16); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.stroke();
    D.text(ctx, ti, x + 24, 642, { size: 18, family: 'display', weight: 600, color: '#f5f9fe' });
    D.paragraph(ctx, su, x + 24, 670, w - 48, { size: 12.6, color: 'rgba(218,232,249,0.8)', lh: 1.55, maxLines: 3 });
    ctx.restore();
  });
}

function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Koaksiyel, Güç ve Diskret', 'Koaksiyelde 50/75 Ω empedans sürekliliği, güç hatlarında kesit ve koruma, diskret hatlarda ise dönüş yolu ve mantık seviyesi belirleyicidir.');
  // ÜST: koaksiyel aile
  D.panel(ctx, 78, 204, 1444, 180, { r: 20, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'KOAKSİYEL · EMPEDANS SÜREKLİLİĞİ', 102, 234, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.1 });
  // koaksiyel kesit yatay
  const y = 310;
  K.wire(ctx, [[116, y], [380, y]], { color: '#1e2c44', w: 46 });
  K.wire(ctx, [[116, y], [380, y]], { color: '#dfe9fa', w: 26, dash: [3, 5] });
  K.wire(ctx, [[116, y], [380, y]], { color: '#e8eefc', w: 14 });
  K.wire(ctx, [[116, y], [380, y]], { color: '#e0a15e', w: 4 });
  D.text(ctx, 'iç iletken', 116, y + 42, { size: 9, family: 'mono', color: '#e0a15e' });
  D.text(ctx, 'dielektrik', 222, y + 42, { size: 9, family: 'mono', color: '#e8eefc' });
  D.text(ctx, 'ekran', 300, y + 42, { size: 9, family: 'mono', color: '#dfe9fa' });
  const cables = [
    ['RG-316', 'M17/113 · 50 Ω · ince esnek', '~3 GHz sınıfı · dahili jumper', b],
    ['RG-400', 'M17/128 · 50 Ω · çift örgü', '~12 GHz sınıfı · anten/radyo', a],
    ['RG-402', 'M17/130 · 50 Ω · yarı sert', 'şekillendirilmiş · düşük kayıp', '#c084fc'],
  ];
  cables.forEach(([n, s1, s2, c], i) => {
    const x = 512 + i * 326;
    D.panel(ctx, x, 250, 308, 106, { r: 14, fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(c, 0.28) });
    D.text(ctx, n, x + 16, 280, { size: 16, family: 'display', weight: 600, color: c });
    D.text(ctx, s1, x + 16, 304, { size: 11, family: 'mono', color: 'rgba(224,238,252,0.82)' });
    D.text(ctx, s2, x + 16, 324, { size: 10.4, family: 'mono', color: 'rgba(208,224,246,0.55)' });
  });

  // ORTA SOL: güç hatları
  D.panel(ctx, 78, 400, 864, 196, { r: 20, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'GÜÇ HATLARI · KESİT, DÜŞÜM, KORUMA', 102, 430, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const rails = [['28 V DC', '#5ad7e8', 0.3], ['115/200 V AC · 400 Hz', '#f472b6', 0.55], ['270 V DC', '#fb7185', 0.8]];
  rails.forEach(([l, c, w], i) => {
    const yy = 468 + i * 40;
    K.wire(ctx, [[104, yy], [792, yy]], { color: withAlpha(c, 0.28), w: 12 - i * 2 });
    K.wire(ctx, [[104, yy], [792, yy]], { color: c, w: 4.2, glow: 7 });
    for (let k = 0; k < 3; k++) K.pulseDot(ctx, [[104, yy], [792, yy]], mod(t * (0.25 + i * 0.07) + k / 3, 1), c, { r: 4, glow: 12 });
    D.tag(ctx, 744, yy - 22, l, { color: c, bg: 'rgba(8,13,24,0.9)', border: withAlpha(c, 0.3), size: 9.4, align: 'right' });
  });
  D.text(ctx, '400 Hz: endüktif reaktans ve cilt etkisi 50 Hz’e göre daha belirgindir.', 102, 584, { size: 10.8, color: 'rgba(212,227,247,0.6)' });

  // ORTA SAĞ: diskret
  D.panel(ctx, 960, 400, 562, 196, { r: 20, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'DİSKRET HATLAR · AÇ / KAPA / DURUM', 984, 430, { size: 10.8, family: 'mono', weight: 600, color: '#6ee7a8', ls: 1.1 });
  const yy = 500;
  K.wire(ctx, [[986, yy], [1086, yy]], { color: '#5ad7e8', w: 4 });
  K.wire(ctx, [[1086, yy], [1180, yy]], { color: '#5ad7e8', w: 4 });
  K.wire(ctx, [[1180, yy], [1320, yy]], { color: '#e0a15e', w: 4 });
  D.circle(ctx, 986, yy, 6, { fill: b });
  D.circle(ctx, 1086, yy, 6, { fill: '#f4f8fd' }); D.line(ctx, 1086, yy, 1110, yy - 24, { color: '#f4f8fd', lw: 3.4, cap: 'round' });
  D.roundRect(ctx, 1172, yy - 14, 34, 28, 5); ctx.fillStyle = '#243248'; ctx.fill(); ctx.strokeStyle = a; ctx.lineWidth = 1.8; ctx.stroke();
  D.roundRect(ctx, 1288, yy - 20, 66, 40, 8); ctx.fillStyle = 'rgba(110,231,168,0.16)'; ctx.fill(); ctx.strokeStyle = '#6ee7a8'; ctx.lineWidth = 1.8; ctx.stroke();
  D.text(ctx, 'YÜK', 1321, yy + 4, { size: 10.5, family: 'mono', weight: 700, color: '#a7f3d0', align: 'center' });
  D.text(ctx, '+28 V', 986, yy - 28, { size: 9.8, family: 'mono', weight: 600, color: b });
  D.text(ctx, 'anahtar', 1096, yy + 42, { size: 9.5, family: 'mono', color: 'rgba(210,225,246,0.55)', align: 'center' });
  D.text(ctx, 'koruma / röle', 1189, yy + 42, { size: 9.5, family: 'mono', color: 'rgba(210,225,246,0.55)', align: 'center' });
  D.text(ctx, 'Ortak dönüş ve kısa devre koruması açıkça tanımlanır;', 984, 568, { size: 11.2, color: 'rgba(214,230,248,0.78)' });
  D.text(ctx, 'endüktif yüklerde (röle/bobin) sönümleme (flyback) eklenir.', 984, 588, { size: 11.2, color: 'rgba(214,230,248,0.6)' });

  // ALT: notlar
  D.panel(ctx, 78, 612, 1444, 112, { r: 18, fill: 'rgba(9,15,27,0.84)', stroke: 'rgba(255,255,255,0.09)' });
  const notes = [
    ['EMPEDANS', 'Konnektör + kablo + dönüş yolu birlikte 50/75 Ω sürekliliği korur; TDR ile doğrulanır.'],
    ['EKRAN', 'Koaksiyel ekran her iki uçta 360° gövdeye; bükülme yarıçapı 6×OD altına inmez.'],
    ['AYIRMA', 'RF, güç ve diskret hatlar ayrı güzergâh; zorunlu kesişimler dik açıyla ve korumalı yapılır.'],
  ];
  notes.forEach(([k, v], i) => {
    const x = 102 + i * 474;
    D.text(ctx, k, x, 650, { size: 10.2, family: 'mono', weight: 700, color: i === 0 ? b : i === 1 ? a : '#6ee7a8', ls: 0.9 });
    D.paragraph(ctx, v, x, 672, 438, { size: 12.2, color: 'rgba(220,233,249,0.8)', lh: 1.5, maxLines: 2 });
  });
}

export function renderCh08(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
