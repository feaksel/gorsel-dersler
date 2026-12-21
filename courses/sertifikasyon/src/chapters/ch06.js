// Bölüm 06 — DO-254 Donanım (4 sahne)
import * as D from '../engine/draw.js';
import { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand, ep, bez, flow, arrowFlow, hudCard, nodeBox, photoPanel, checkDot, sweep, biArrow } from './kit.js';

const A = '#7ee0b8', G = '#f6b64e', B = '#7fb8ff', BD = '#ff7a6b', V = '#b8a5ff', GD = '#6ee7a8';

// ===========================================================================
// SAHNE 1 — DO-254 Kimin İçin?
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('DO-254 Kimin İçin?', 'FPGA, ASIC, devre kartı, LRU ve COTS: hava aracı elektronik donanımı için tasarım güvencesi.');
  // Sol: kapsam listesi
  const lx = 80, ly = 186, lw = 410, lh = 512;
  D.panel(ctx, lx, ly, lw, lh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.3), r: 18 });
  D.text(ctx, 'KAPSAM · HAVA ARACI ELEKTRONİK DONANIMI', lx + 20, ly + 28, { size: 10, family: 'mono', weight: 700, color: a, ls: 0.7 });
  const scope = [
    ['FPGA / PLD', 'Özel mikro kodlanmış', 'complex'],
    ['ASIC', 'Uygulamaya özel tümleşik devre', 'complex'],
    ['Devre kartı (CBA)', 'Bileşenler + arayüzler', 'complex'],
    ['LRU', 'Hat değiştirilebilir birim', 'complex'],
    ['Hibrit / MCM', 'Çoklu çip modülü', 'complex'],
    ['COTS bileşen', 'Ticari hazır parça', 'assess'],
    ['Önceki donanım / IP', 'Yeniden kullanım kanıtı', 'assess'],
  ];
  const act = Math.floor(prog(u, 0.04, 0.84) * scope.length + 0.001) % scope.length;
  scope.forEach(([k, s, tag], i) => {
    const y = ly + 50 + i * 62;
    const on = i === act;
    D.panel(ctx, lx + 18, y, lw - 36, 52, { fill: D.mix('rgba(255,255,255,0.025)', a, on ? 0.11 : 0.02), stroke: withAlpha(a, on ? 0.55 : 0.12), r: 11, lw: on ? 1.7 : 1 });
    D.text(ctx, k, lx + 34, y + 23, { size: 14.4, family: 'display', weight: 600, color: on ? '#fff' : '#e9f3fc' });
    D.text(ctx, s, lx + 34, y + 41, { size: 10.2, family: 'mono', color: 'rgba(206,226,244,0.62)' });
    D.tag(ctx, lx + lw - 32, y + 26, tag === 'complex' ? 'KARMAŞIK ADAYI' : 'DEĞERLENDİR', { color: tag === 'complex' ? a : b, bg: withAlpha(tag === 'complex' ? a : b, 0.09), border: withAlpha(tag === 'complex' ? a : b, 0.28), size: 8.2, align: 'right', weight: 700 });
  });

  // Orta: FPGA/ASIC çipi görseli
  const cx = 712, cy = 408;
  const cw = 316, ch = 264, chipX = cx - cw / 2, chipY = cy - ch / 2;
  D.panel(ctx, 500, 186, 424, 512, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.26), r: 18 });
  D.text(ctx, 'DONANIM KALEMİ', 522, 214, { size: 10, family: 'mono', weight: 700, color: b, ls: 0.8 });
  // pinler
  for (let i = 0; i < 11; i++) {
    const px = chipX + 24 + i * 26;
    D.line(ctx, px, chipY - 14, px, chipY, { color: withAlpha(a, 0.5), lw: 2 });
    D.line(ctx, px, chipY + ch, px, chipY + ch + 14, { color: withAlpha(a, 0.5), lw: 2 });
  }
  for (let i = 0; i < 9; i++) {
    const py = chipY + 22 + i * 26;
    D.line(ctx, chipX - 14, py, chipX, py, { color: withAlpha(a, 0.5), lw: 2 });
    D.line(ctx, chipX + cw, py, chipX + cw + 14, py, { color: withAlpha(a, 0.5), lw: 2 });
  }
  D.glowOn(ctx, withAlpha(a, 0.32), 22);
  D.roundRect(ctx, chipX, chipY, cw, ch, 18); ctx.fillStyle = 'rgba(9,16,28,0.96)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.7); ctx.lineWidth = 2.2; ctx.stroke();
  D.glowOff(ctx);
  const blocks = [
    ['CPU / IŞLEMCİ', 24, 20, 142, 74], ['FILTRE', 184, 20, 104, 74], ['FIFO', 24, 108, 100, 60],
    ['DURUM MAKİNESİ', 140, 108, 148, 60], ['G/Ç & ZAMANLAMA', 24, 182, 264, 58],
  ];
  blocks.forEach(([l, dx, dy, bw, bh], i) => {
    D.roundRect(ctx, chipX + dx, chipY + dy, bw, bh, 8); ctx.fillStyle = withAlpha(B, 0.09); ctx.fill(); ctx.strokeStyle = withAlpha(B, 0.38); ctx.lineWidth = 1.4; ctx.stroke();
    D.text(ctx, l, chipX + dx + bw / 2, chipY + dy + bh / 2 + 4, { size: 9.8, family: 'mono', weight: 600, color: 'rgba(232,244,253,0.88)', align: 'center' });
  });
  // iç sinyal akışları
  flow(ctx, [[chipX + 166, chipY + 57], [chipX + 184, chipY + 57]], t, { color: a, count: 2, speed: 0.5, size: 2.6, base: 0 });
  flow(ctx, [[chipX + 96, chipY + 94], [chipX + 96, chipY + 108]], t, { color: a, count: 2, speed: 0.5, size: 2.6, base: 0 });
  flow(ctx, [[chipX + 124, chipY + 138], [chipX + 140, chipY + 138]], t, { color: a, count: 2, speed: 0.5, size: 2.6, base: 0 });
  flow(ctx, [[chipX + 214, chipY + 168], [chipX + 214, chipY + 182]], t, { color: a, count: 2, speed: 0.5, size: 2.6, base: 0 });
  flow(ctx, [[chipX + 24, chipY + 138], [chipX + 12, chipY + 138]], t, { color: b, count: 2, speed: 0.5, size: 2.6, base: 0 });
  D.text(ctx, 'FPGA / ASIC · sentezlenen mantık', 522, 484, { size: 11, family: 'mono', color: 'rgba(206,224,246,0.62)' });
  D.text(ctx, 'DO-254', 522, 520, { size: 34, family: 'display', weight: 700, color: '#f5f9fe' });
  D.text(ctx, 'ED-80 · 19 Nisan 2000', 522, 548, { size: 11.6, family: 'mono', color: withAlpha(a, 0.9) });
  D.paragraph(ctx, 'FAA AC 20-152A (2022) · EASA AMC 20-152A (2020) ile tanınır. DO-254A / ED-80A geliştiriliyor.', 522, 580, 380, { size: 11, color: 'rgba(214,230,248,0.7)', lh: 1.45, maxLines: 3 });
  // alt durum
  D.panel(ctx, 522, 638, 380, 42, { fill: 'rgba(255,122,107,0.07)', stroke: withAlpha(BD, 0.3), r: 10 });
  D.text(ctx, 'Güncel yayımlanmış sürüm: DO-254 (2000)', 536, 664, { size: 11, family: 'mono', weight: 600, color: withAlpha(BD, 0.92) });

  // Sağ: basit vs karmaşık
  const rx = 948, rw = 572, ry = 186, rh = 512;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.3), r: 18 });
  D.text(ctx, 'BASİT Mİ, KARMAŞIK MI?', rx + 20, ry + 28, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.8 });
  // basit
  D.panel(ctx, rx + 20, ry + 50, rw - 40, 150, { fill: 'rgba(110,231,168,0.06)', stroke: withAlpha(GD, 0.34), r: 14 });
  D.text(ctx, 'BASİT DONANIM (SEH)', rx + 38, ry + 78, { size: 10.4, family: 'mono', weight: 700, color: GD });
  D.paragraph(ctx, 'Davranışı tüm öngörülebilir koşullarda kapsamlı belirlenimci test ve analizle kanıtlanabilir.', rx + 38, ry + 102, rw - 76, { size: 12.2, color: 'rgba(224,244,236,0.84)', lh: 1.42, maxLines: 2 });
  D.text(ctx, 'Örn. küçük kod çözücü · sabit mantık bloğu', rx + 38, ry + 154, { size: 11, family: 'mono', color: 'rgba(190,240,216,0.7)' });
  D.text(ctx, 'Yine de kapsamlı doğrulama + kapsama gerekçesi', rx + 38, ry + 178, { size: 10.6, family: 'mono', color: withAlpha(GD, 0.8) });
  // karmaşık
  D.panel(ctx, rx + 20, ry + 220, rw - 40, 162, { fill: 'rgba(126,224,184,0.07)', stroke: withAlpha(a, 0.44), r: 14 });
  D.text(ctx, 'KARMAŞIK DONANIM', rx + 38, ry + 248, { size: 10.4, family: 'mono', weight: 700, color: a });
  D.paragraph(ctx, 'Doğru işlev, test ve analizle tek başına gösterilemez; tasarım sürecinin kendisi kanıtın parçasıdır.', rx + 38, ry + 272, rw - 76, { size: 12.2, color: 'rgba(224,244,236,0.84)', lh: 1.42, maxLines: 2 });
  D.text(ctx, 'Örn. FPGA, PLD, ASIC, karmaşık CBA', rx + 38, ry + 326, { size: 11, family: 'mono', color: 'rgba(190,240,216,0.7)' });
  D.text(ctx, 'Tam DO-254 yaşam döngüsü + doğrulama hedefleri', rx + 38, ry + 350, { size: 10.6, family: 'mono', color: withAlpha(a, 0.85) });
  // karar akışı
  const dy = ry + 400;
  nodeBox(ctx, rx + 20, dy, 250, 76, 'Belirlenimci test + analiz yeterli mi?', { color: b, active: 0.85, size: 12.6, sub: 'Tüm öngörülebilir koşullar?' });
  arrowFlow(ctx, rx + 274, dy + 26, rx + 330, dy + 26, t, { color: GD, lw: 1.8, count: 1, speed: 0.4, size: 2.4, head: 6 });
  D.text(ctx, 'EVET', rx + 302, dy + 17, { size: 9.4, family: 'mono', weight: 700, color: GD, align: 'center' });
  nodeBox(ctx, rx + 334, dy, 214, 34, 'Basit donanım', { color: GD, active: 0.75, size: 11.8 });
  arrowFlow(ctx, rx + 274, dy + 54, rx + 330, dy + 70, t, { color: BD, lw: 1.8, count: 1, speed: 0.4, size: 2.4, head: 6 });
  D.text(ctx, 'HAYIR', rx + 302, dy + 78, { size: 9.4, family: 'mono', weight: 700, color: BD, align: 'center' });
  nodeBox(ctx, rx + 334, dy + 50, 214, 34, 'Karmaşık donanım', { color: a, active: 0.75, size: 11.8 });
}

// ===========================================================================
// SAHNE 2 — Seviyeler ve Yaşam Döngüsü
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Seviyeler ve Yaşam Döngüsü', 'A’dan E’ye tasarım güvencesi; PHAC, HVP, HCI ve HAS ile donanım kanıt dosyası.');
  // Sol: seviye tablosu
  const lx = 80, ly = 186, lw = 470, lh = 512;
  D.panel(ctx, lx, ly, lw, lh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.3), r: 18 });
  D.text(ctx, 'TASARIM GÜVENCESİ SEVİYELERİ', lx + 20, ly + 28, { size: 10.2, family: 'mono', weight: 700, color: a, ls: 0.7 });
  const lv = [
    { k: 'A', n: 'Felaket', d: 'En yüksek rigor · bağımsız doğrulama', c: BD },
    { k: 'B', d: 'Bağımsız doğrulama + ileri kapsam', n: 'Tehlikeli', c: G },
    { k: 'C', n: 'Büyük', d: 'Doğrulama hedefleri (azaltılmış)', c: B },
    { k: 'D', n: 'Küçük', d: 'Temel gereksinim + doğrulama', c: GD },
    { k: 'E', n: 'Etkisiz', d: 'DO-254 hedefi yok', c: V },
  ];
  const act = Math.floor(prog(u, 0.05, 0.86) * 5 + 0.001) % 5;
  lv.forEach((r, i) => {
    const y = ly + 52 + i * 86;
    const on = i === act;
    D.panel(ctx, lx + 16, y, lw - 32, 74, { fill: D.mix('rgba(255,255,255,0.025)', r.c, on ? 0.12 : 0.02), stroke: withAlpha(r.c, on ? 0.62 : 0.14), r: 12, lw: on ? 1.8 : 1 });
    D.text(ctx, r.k, lx + 40, y + 42, { size: 27, family: 'display', weight: 700, color: r.c });
    D.text(ctx, r.n, lx + 76, y + 28, { size: 14.6, family: 'display', weight: 600, color: on ? '#fff' : '#e8f2fb' });
    D.text(ctx, r.d, lx + 76, y + 52, { size: 11, family: 'body', color: 'rgba(214,230,248,0.72)' });
    if (on) flow(ctx, [[lx + 76, y + 62], [lx + lw - 30, y + 62]], t, { color: r.c, count: 4, speed: 0.4, size: 2.4, lw: 1.5, base: 0.14 });
  });

  // Sağ: 7 adımlı yaşam döngüsü
  const rx = 586, rw = 934, ry = 186, rh = 336;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.3), r: 18 });
  D.text(ctx, 'DO-254 YAŞAM DÖNGÜSÜ · DÖNGÜSEL AKIŞ', rx + 20, ry + 28, { size: 10.4, family: 'mono', weight: 700, color: b, ls: 0.8 });
  const steps = ['Planlama\nPHAC', 'Gereksinim\nzenginleştirme', 'Kavramsal\ntasarım', 'Ayrıntılı\ntasarım', 'Gerçekleştirme\nsentez / P&R', 'Üretime geçiş\ntest', 'Doğrulama\nsimülasyon / test'];
  const sw = 112, sg = 18, sx0 = rx + 26, sy = ry + 142;
  const passed = prog(u, 0.06, 0.86) * 7;
  steps.forEach((s, i) => {
    const x = sx0 + i * (sw + sg);
    const on = passed >= i + 1;
    const cur = Math.floor(passed) === i;
    const col = cur ? G : a;
    D.panel(ctx, x, sy, sw, 108, { fill: on ? withAlpha(col, 0.1) : 'rgba(255,255,255,0.03)', stroke: withAlpha(col, on ? 0.6 : 0.16), r: 12, lw: on ? 1.8 : 1.1 });
    D.circle(ctx, x + sw / 2, sy + 26, 13, { fill: on ? withAlpha(col, 0.9) : 'rgba(255,255,255,0.05)', stroke: withAlpha(col, on ? 0.9 : 0.32), lw: 1.6 });
    D.text(ctx, String(i + 1), x + sw / 2, sy + 31, { size: 12, family: 'mono', weight: 700, color: on ? '#06110b' : 'rgba(214,230,248,0.6)', align: 'center' });
    s.split('\n').forEach((line, li) => D.text(ctx, line, x + sw / 2, sy + 58 + li * 16, { size: 10.2, family: 'mono', weight: 600, color: on ? '#f2f9fd' : 'rgba(214,230,248,0.58)', align: 'center' }));
    if (i < 6) arrowFlow(ctx, x + sw + 1, sy + 54, x + sw + sg - 1, sy + 54, t, { color: col, lw: 1.8, count: 1, speed: 0.5, size: 2.4, head: 6, alpha: on ? 1 : 0.3 });
    if (cur) {
      const p = mod(t * 0.9, 1);
      D.circle(ctx, x + sw / 2, sy + 54, 44 + p * 12, { stroke: withAlpha(G, (1 - p) * 0.4), lw: 1.6 });
    }
  });
  // alt destek süreçleri
  const supY = ry + 276;
  const sups = [['Konfigürasyon Yönetimi', V], ['Süreç Güvencesi', V], ['Sertifikasyon İrtibatı', G]];
  sups.forEach(([k, c], i) => {
    const x = rx + 26 + i * 300;
    D.panel(ctx, x, supY, 282, 40, { fill: withAlpha(c, 0.06), stroke: withAlpha(c, 0.26), r: 9 });
    D.text(ctx, k, x + 140, supY + 26, { size: 11.4, family: 'mono', weight: 600, color: 'rgba(236,244,253,0.84)', align: 'center' });
  });
  D.text(ctx, 'Süreçler birbirini besler: gereksinim → tasarım → üretim → doğrulama → geri bildirim.', rx + 26, ry + 330, { size: 10.8, family: 'mono', color: 'rgba(206,222,244,0.58)' });

  // Alt sağ: kanıt verileri
  const dy = 546, dh = 152;
  D.panel(ctx, rx, dy, rw, dh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.26), r: 18 });
  D.text(ctx, 'SERTİFİKASYON VERİLERİ', rx + 20, dy + 26, { size: 10.2, family: 'mono', weight: 700, color: a, ls: 0.7 });
  const docs = [
    ['PHAC', 'Plan for Hardware Aspects of Certification', 'Seviye, yaşam döngüsü, araç stratejisi', a],
    ['HVP', 'Hardware Verification Plan', 'Yöntem, bağımsızlık, kapsam hedefleri', b],
    ['HCI', 'Hardware Configuration Index', 'Onaylı parça ve sürüm listesi', V],
    ['HAS', 'Hardware Accomplishment Summary', 'Hedeflerin karşılığı ve kalan konular', G],
  ];
  docs.forEach(([k, en, s, c], i) => {
    const x = rx + 20 + i * 224;
    D.panel(ctx, x, dy + 42, 208, 92, { fill: D.mix('rgba(255,255,255,0.025)', c, 0.05), stroke: withAlpha(c, 0.32), r: 11 });
    D.tag(ctx, x + 12, dy + 62, k, { color: '#08101a', bg: c, size: 10, weight: 700 });
    D.text(ctx, en, x + 12, dy + 92, { size: 9.4, family: 'mono', color: 'rgba(222,236,250,0.78)', maxWidth: 186 });
    D.text(ctx, s, x + 12, dy + 118, { size: 9.8, family: 'body', color: 'rgba(206,222,244,0.58)', maxWidth: 184 });
  });
}

// ===========================================================================
// SAHNE 3 — Doğrulama: Simülasyon, Analiz, Test
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Doğrulama: Simülasyon, Analiz, Test', 'İnceleme, analiz, simülasyon ve hedef test birlikte; A/B’de bağımsızlık ve derin kapsama.');
  // Sol: yöntemler
  const lx = 80, ly = 186, lw = 470, lh = 512;
  D.panel(ctx, lx, ly, lw, lh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.3), r: 18 });
  D.text(ctx, 'DOĞRULAMA YÖNTEMLERİ', lx + 20, ly + 28, { size: 10.2, family: 'mono', weight: 700, color: a, ls: 0.8 });
  const methods = [
    ['İNCELEME', 'Gereksinim, tasarım, doküman gözden geçirme', 'check', GD],
    ['ANALİZ', 'Zamanlama, güç, eşdeğerlik, statik analiz', 'wave', B],
    ['SİMÜLASYON', 'RTL ve kapı seviyesi, kapsama, formal', 'layers', V],
    ['TEST', 'Hedef donanım / kart üzerinde fonksiyon', 'check', G],
  ];
  methods.forEach(([k, s, ic, c], i) => {
    const y = ly + 52 + i * 104;
    const on = Math.floor(prog(u, 0.05, 0.85) * 4 + 0.001) % 4 === i;
    D.panel(ctx, lx + 18, y, lw - 36, 88, { fill: D.mix('rgba(255,255,255,0.025)', c, on ? 0.12 : 0.025), stroke: withAlpha(c, on ? 0.62 : 0.16), r: 13, lw: on ? 1.8 : 1.05 });
    D.text(ctx, k, lx + 36, y + 32, { size: 18, family: 'display', weight: 600, color: on ? '#fff' : '#ebf4fc' });
    D.text(ctx, s, lx + 36, y + 58, { size: 11.2, family: 'mono', color: 'rgba(210,228,246,0.68)', maxWidth: lw - 100 });
    // küçük görsel
    const ix = lx + lw - 62, iy = y + 44;
    D.circle(ctx, ix, iy, 22, { fill: withAlpha(c, on ? 0.16 : 0.05), stroke: withAlpha(c, on ? 0.6 : 0.24), lw: 1.5 });
    if (i === 0) { D.roundRect(ctx, ix - 9, iy - 11, 18, 22, 4); ctx.strokeStyle = withAlpha(c, 0.85); ctx.lineWidth = 1.6; ctx.stroke(); }
    else if (i === 1) { D.plot(ctx, (uu) => Math.sin(uu * TAU * 2.2 + t * 2.2), { x: ix - 13, y: iy, w: 26, amp: 7, color: c, lw: 1.8, samples: 30 }); }
    else if (i === 2) { for (let k2 = 0; k2 < 3; k2++) { D.roundRect(ctx, ix - 12, iy - 11 + k2 * 8, 24, 5, 2); ctx.fillStyle = withAlpha(c, 0.6 - k2 * 0.12); ctx.fill(); } }
    else { D.text(ctx, '✓', ix, iy + 7, { size: 20, family: 'body', weight: 700, color: c, align: 'center' }); }
    if (on) flow(ctx, [[lx + 36, y + 76], [lx + lw - 96, y + 76]], t, { color: c, count: 3, speed: 0.4, size: 2.4, lw: 1.5, base: 0.16 });
  });

  // Sağ üst: kapı seviyesi simülasyon dalga formu
  const rx = 586, rw = 934, ry = 186, rh = 256;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.3), r: 18 });
  D.text(ctx, 'SENTEZ SONRASI KAPI SEVİYESİ SİMÜLASYONU', rx + 20, ry + 28, { size: 10.2, family: 'mono', weight: 700, color: b, ls: 0.7 });
  // saat ve sinyal dalgaları
  const gx0 = rx + 24, gx1 = rx + rw - 24, gy0 = ry + 68, gw = gx1 - gx0;
  const sigs = [['CLK', V, 24], ['REQ', B, 76], ['GRANT', a, 128], ['SAFE_EXIT', GD, 180]];
  sigs.forEach(([l, c, dy], i) => {
    const y = gy0 + dy - 34;
    D.text(ctx, l, gx0, y + 4, { size: 9.4, family: 'mono', weight: 700, color: withAlpha(c, 0.85) });
    D.line(ctx, gx0 + 62, y + 16, gx1, y + 16, { color: 'rgba(255,255,255,0.07)', lw: 1 });
    // kare dalga
    ctx.save(); ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.lineJoin = 'miter'; ctx.beginPath();
    const seg = gw - 84, n = 26;
    for (let k = 0; k <= n; k++) {
      const uu = k / n, xx = gx0 + 72 + uu * seg;
      let hi = false;
      if (i === 0) hi = Math.sin(uu * TAU * 5 - t * 1.2) > 0;
      else if (i === 1) hi = (uu > 0.14 && uu < 0.34);
      else if (i === 2) hi = (uu > 0.36 && uu < 0.78);
      else hi = (uu > 0.5 && uu < 0.92);
      const yy = y + 18 - (hi ? 20 : 0);
      if (k === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
    }
    ctx.stroke(); ctx.restore();
    // zaman imleci
    const cur = mod(t * 0.16, 1);
    if (i === 0) {
      D.line(ctx, gx0 + 72 + cur * (gw - 84), gy0 - 20, gx0 + 72 + cur * (gw - 84), gy0 + 196, { color: withAlpha(b, 0.35), lw: 1.4, dash: [4, 4] });
    }
  });
  // alt açıklama
  D.text(ctx, 'Sentez/yerleştirme sonrası ağ listesi gerçek gecikmelerle doğrulanır; kapsam hedefi seviyeye bağlıdır.', rx + 24, ry + rh - 14, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.58)' });

  // Sağ alt: kapsama ölçer + bağımsızlık
  const cy = 466, ch = 232;
  D.panel(ctx, rx, cy, 566, ch, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.28), r: 18 });
  D.text(ctx, 'KAPSAMA VE BAĞIMSIZLIK', rx + 20, cy + 28, { size: 10.2, family: 'mono', weight: 700, color: a, ls: 0.7 });
  // halka %95
  const hx = rx + 118, hy = cy + 126, hr = 62;
  const pct = 0.95;
  D.circle(ctx, hx, hy, hr, { stroke: 'rgba(255,255,255,0.08)', lw: 13 });
  ctx.save(); ctx.strokeStyle = a; ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(hx, hy, hr, -Math.PI / 2, -Math.PI / 2 + pct * TAU * (0.97 + 0.03 * Math.sin(t * 2))); ctx.stroke(); ctx.restore();
  D.text(ctx, '%95', hx, hy + 5, { size: 27, family: 'display', weight: 600, color: '#f5f9fe', align: 'center', baseline: 'middle' });
  D.text(ctx, '1.140 / 1.200 nokta', hx, hy + 26, { size: 9, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  // sağ liste
  const items = [['Bağımsız doğrulama', 'Seviye A / B’de zorunlu', GD], ['Kapı seviyesi simülasyon', 'Sentez sonrası ağ listesi', B], ['Yapılandırılmış doğrulama', 'Rastgele + kısıtlı + formal', V], ['Kalan 60 nokta', 'Test veya analizle gerekçelenir', BD]];
  items.forEach(([k, s, c], i) => {
    const y = cy + 58 + i * 40;
    D.circle(ctx, rx + 236, y + 8, 4.6, { fill: withAlpha(c, 0.9) });
    D.text(ctx, k, rx + 252, y + 4, { size: 12.6, family: 'display', weight: 600, color: '#f1f8fd' });
    D.text(ctx, s, rx + 252, y + 22, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.6)' });
  });
  const p = mod(t * 0.5, 1);
  D.glowDot(ctx, rx + 236, cy + 64 + p * 156, 2.8, a, 10, 0.5);

  // Sağ alt yan: not
  const nx = 1172, nw = 348;
  D.panel(ctx, nx, cy, nw, ch, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(G, 0.28), r: 18 });
  D.text(ctx, 'SEVİYEYE GÖRE DERİNLİK', nx + 18, cy + 28, { size: 10, family: 'mono', weight: 700, color: G, ls: 0.7 });
  const depth = [['A', 'En yüksek rigor', BD], ['B', 'Bağımsız + ileri kapsam', G], ['C', 'Azaltılmış hedefler', B], ['D', 'Temel doğrulama', GD], ['E', 'Hedef yok', V]];
  depth.forEach(([k, s, c], i) => {
    const y = cy + 54 + i * 34;
    D.tag(ctx, nx + 18, y, k, { color: '#08101a', bg: c, size: 9.6, weight: 700, padX: 7, padY: 3.5 });
    D.text(ctx, s, nx + 52, y + 4, { size: 11.2, family: 'body', color: 'rgba(222,236,250,0.8)' });
  });
}

// ===========================================================================
// SAHNE 4 — IP, COTS ve Araçlar
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('IP, COTS ve Araçlar', 'Hazır bloklar, ticari bileşenler ve sentez araçları: kanıt yükümlülüğü devam eder.');
  photoPanel(ctx, 'img/history/avionics-repair.webp', 80, 186, 356, 250, t, {
    accent: a, badge: 'AVİYONİK BAKIM', caption: 'Askerî aviyonik bakımı · Wikimedia Commons · CC0', alpha: ep(u, 0.02, 0.12), alignY: 0.45,
  });
  sweep(ctx, 80, 186, 356, 250, t, a, 0.1);
  // Sol alt: IP/COTS kanıt listesi
  D.panel(ctx, 80, 456, 356, 242, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.28), r: 16 });
  D.text(ctx, 'HAZIR BLOK KULLANIMI', 100, 484, { size: 10, family: 'mono', weight: 700, color: b, ls: 0.7 });
  const ipItems = ['Kullanım gerekçesi ve seviye', 'Tedarikçi verileri / sertifikalar', 'Saha deneyimi ve errata', 'Entegrasyon doğrulaması'];
  ipItems.forEach((s, i) => {
    const y = 514 + i * 36;
    const on = ep(u, 0.08 + i * 0.06, 0.18 + i * 0.06) > 0.3;
    checkDot(ctx, 108, y, 9, on, b, 1);
    D.text(ctx, s, 128, y + 4, { size: 12.2, family: 'body', color: on ? '#f2f8fd' : 'rgba(214,230,248,0.6)' });
  });
  D.text(ctx, 'Kanıt yükümlülüğü devam eder.', 100, 678, { size: 10.8, family: 'mono', weight: 600, color: withAlpha(b, 0.84) });
  flow(ctx, [[100, 686], [416, 686]], t, { color: b, count: 3, speed: 0.35, size: 2.4, lw: 1.5, base: 0.16 });

  // Sağ: araç nitelendirme karar ağacı (DO-254)
  const rx = 462, ry = 186, rw = 1058, rh = 512;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.3), r: 18 });
  D.text(ctx, 'ARAÇ NİTELENDİRME KARARI · DO-254', rx + 22, ry + 28, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.8 });
  // soru kutusu (sol)
  nodeBox(ctx, rx + 28, ry + 54, 436, 88, 'Aracın çıktısı bağımsız olarak değerlendiriliyor mu?', { color: b, active: 0.9, sub: 'Simülasyon, eşdeğerlik denetimi veya hedef test ile', size: 14 });
  // EVET → sağ üst kutu
  arrowFlow(ctx, rx + 468, ry + 98, rx + 490, ry + 98, t, { color: GD, lw: 2, count: 2, speed: 0.45, size: 2.6, head: 7 });
  D.text(ctx, 'EVET', rx + 479, ry + 86, { size: 9.4, family: 'mono', weight: 700, color: GD, align: 'center' });
  nodeBox(ctx, rx + 496, ry + 54, rw - 524, 86, 'Nitelendirme gerekmez', { color: GD, active: 0.85, size: 16, sub: 'Araç sürümü ve ayarları konfigürasyona kaydedilir.' });
  // HAYIR → alt soru kutusu
  arrowFlow(ctx, rx + 246, ry + 144, rx + 246, ry + 174, t, { color: BD, lw: 2, count: 2, speed: 0.45, size: 2.6, head: 7 });
  D.text(ctx, 'HAYIR', rx + 262, ry + 164, { size: 9.4, family: 'mono', weight: 700, color: BD });
  nodeBox(ctx, rx + 28, ry + 178, 436, 78, 'Araç türü ve seviye ne?', { color: a, active: 0.9, sub: 'Tasarım aracı mı, doğrulama aracı mı?', size: 14 });
  // iki sonuç kartı (sağ)
  const two = [
    { k: 'TASARIM ARACI · sentez / P&R', s: 'Seviye A, B, C → araç nitelendirmesi gerekir', t: 'TQL rehberi: A→1 · B→2 · C→3', c: BD, y: ry + 162 },
    { k: 'DOĞRULAMA ARACI · simülasyon / analiz', s: 'Seviye A, B → araç değerlendirmesi gerekir', t: 'Seviye C, D → hafif değerlendirme', c: B, y: ry + 278 },
  ];
  two.forEach((c, i) => {
    const cx2 = rx + 496, cw2 = rw - 524;
    D.panel(ctx, cx2, c.y, cw2, 104, { fill: D.mix('#08101c', c.c, 0.08), stroke: withAlpha(c.c, 0.42), r: 14 });
    D.text(ctx, c.k, cx2 + 18, c.y + 27, { size: 10.8, family: 'mono', weight: 700, color: c.c });
    D.text(ctx, c.s, cx2 + 18, c.y + 54, { size: 12.4, family: 'body', weight: 500, color: 'rgba(226,238,252,0.84)', maxWidth: cw2 - 36 });
    D.text(ctx, c.t, cx2 + 18, c.y + 80, { size: 10.8, family: 'mono', weight: 600, color: withAlpha(c.c, 0.9) });
    flow(ctx, [[cx2 + 18, c.y + 92], [cx2 + cw2 - 18, c.y + 92]], t, { color: c.c, count: 3, speed: 0.38, size: 2.4, lw: 1.5, base: 0.14 });
    const sy = ry + 217;
    flow(ctx, [[rx + 464, sy], [rx + 480, sy], [rx + 480, c.y + 52], [rx + 494, c.y + 52]], t, { color: c.c, count: 2, speed: 0.4, size: 2.6, base: 0.28, alpha: 0.9 });
  });
  // alt: araç akışı paneli
  const py = ry + 398, ph2 = 100;
  D.panel(ctx, rx + 28, py, rw - 56, ph2, { fill: 'rgba(255,255,255,0.026)', stroke: withAlpha(a, 0.2), r: 13 });
  D.text(ctx, 'ARAÇ AKIŞI ÖRNEĞİ: RTL → SENTEZ → YERLEŞTİRME → ZAMANLAMA → HEDEF TEST', rx + 46, py + 22, { size: 9.6, family: 'mono', weight: 700, color: a, ls: 0.5 });
  const pipe = ['RTL tasarım', 'Sentez (araç)', 'Yerleştirme', 'Zamanlama analizi', 'Hedef test'];
  const p0 = py + 32, pw = 176, pg = 16;
  pipe.forEach((s, i) => {
    const x = rx + 46 + i * (pw + pg);
    const on = i <= Math.floor(prog(u, 0.08, 0.85) * 5);
    nodeBox(ctx, x, p0, pw, 42, s, { color: i === 1 ? BD : a, active: on ? 0.82 : 0.1, size: 11, alpha: on ? 1 : 0.5 });
    if (i < 4) arrowFlow(ctx, x + pw + 1, p0 + 21, x + pw + pg - 1, p0 + 21, t, { color: a, lw: 1.5, count: 1, speed: 0.45, size: 2.2, head: 5, alpha: on ? 0.9 : 0.3 });
  });
  D.text(ctx, 'DO-330 TQL seviyeleri DO-254 araç değerlendirmesinde kılavuzdur; nihai kapsam seviyeye bağlıdır.', rx + 46, py + 90, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.58)' });
}

export function renderCh06(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
