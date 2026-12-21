// Bölüm 05 — FPGA Mimarisi (4 sahne)
import * as K from './kit.js';
const { D, C, T, tag, panel, ep, withAlpha, mod, clamp, lerp, TAU, polyline, pulsesAlong, clockWave, bitWave, rowLabel, meter, led, chip, statCard, pill, stagePhoto } = K;

// ---------------------------------------------------------------------------
// s1 — Ada Denizi: LUT ve FF
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Ada Denizi: LUT ve FF', 'Yapılandırılabilir mantık adaları, anahtarlama kutuları ve SRAM hücrelerine yüklenen bit akışı.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.32);

  // Sol: ada denizi
  const P = { x: 60, y: 200, w: 920, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'ADA DENİZİ — CLB + YÖNLENDİRME KANALLARI', P.x + 22, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const cols = 5, rows = 4, tile = 86, gap = 28;
  const ox = P.x + 70, oy = P.y + 80;
  const cx = (c) => ox + c * (tile + gap), cy = (r) => oy + r * (tile + gap);
  // kanallar
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1.2;
  for (let c = 0; c < cols - 1; c++) { const xx = cx(c) + tile + gap / 2; ctx.beginPath(); ctx.moveTo(xx, oy - 20); ctx.lineTo(xx, cy(rows - 1) + tile + 20); ctx.stroke(); }
  for (let r = 0; r < rows - 1; r++) { const yy = cy(r) + tile + gap / 2; ctx.beginPath(); ctx.moveTo(ox - 20, yy); ctx.lineTo(cx(cols - 1) + tile + 20, yy); ctx.stroke(); }
  ctx.restore();
  // yollar ve darbeler
  const routes = [
    [[cx(0) + 43, oy - 26], [cx(0) + 43, cy(1) + tile + gap / 2], [cx(3) + tile + 14, cy(1) + tile + gap / 2], [cx(3) + tile + 14, cy(3) + 30]],
    [[cx(4) + tile + 26, cy(0) + 43], [cx(2) + tile + gap / 2, cy(0) + 43], [cx(2) + tile + gap / 2, cy(2) + tile + 14], [cx(1) + 20, cy(2) + tile + 14]],
    [[ox - 26, cy(2) + 60], [cx(1) + tile + gap / 2, cy(2) + 60], [cx(1) + tile + gap / 2, cy(0) + tile + 20], [cx(4) + 40, cy(0) + tile + 20]],
  ];
  routes.forEach((rt, i) => pulsesAlong(ctx, rt, clock, { count: 2, speed: 0.22 + i * 0.04, size: 4.2, color: i % 2 ? b : a, tail: 0.05 }));
  // adalar
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = cx(c), y = cy(r);
    const h = K.rand(r * 7 + c * 13 + 1), act = 0.5 + 0.5 * Math.sin(clock * (1 + h) + h * 9);
    const hot = r === 1 && c === 2;
    D.roundRect(ctx, x, y, tile, tile, 10);
    ctx.fillStyle = hot ? D.mix('#0d1430', a, 0.2 + 0.14 * act) : D.mix('#0b1324', a, 0.04 + 0.1 * act); ctx.fill();
    ctx.strokeStyle = hot ? withAlpha(a, 0.9) : withAlpha(a, 0.22 + 0.25 * act); ctx.lineWidth = hot ? 2 : 1.2; ctx.stroke();
    // LUT + FF
    D.roundRect(ctx, x + 10, y + 12, 34, 34, 6); ctx.fillStyle = withAlpha(b, 0.1 + 0.18 * act); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.5); ctx.lineWidth = 1; ctx.stroke();
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { ctx.fillStyle = withAlpha(b, K.rand(c * 31 + i * 7 + r * 11 + j) > 0.45 ? 0.8 : 0.18); ctx.beginPath(); ctx.arc(x + 18 + i * 9, y + 20 + j * 9, 1.8, 0, TAU); ctx.fill(); }
    D.roundRect(ctx, x + 56, y + 14, 20, 28, 4); ctx.fillStyle = withAlpha(a, 0.12 + 0.3 * act); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.6); ctx.lineWidth = 1; ctx.stroke();
    T(ctx, 'LUT', x + 27, y + 62, { size: 8.8, family: 'mono', weight: 600, color: b, align: 'center' });
    T(ctx, 'FF', x + 66, y + 62, { size: 8.8, family: 'mono', weight: 600, color: a, align: 'center' });
    D.line(ctx, x + 12, y + tile - 12, x + tile - 12, y + tile - 12, { color: withAlpha(a, 0.16 + 0.25 * act), lw: 2 });
  }
  // anahtarlama kutuları
  for (let c = 0; c < cols - 1; c++) for (let r = 0; r < rows - 1; r++) {
    const sx = cx(c) + tile + gap / 2, sy = cy(r) + tile + gap / 2;
    const gl = 0.4 + 0.5 * Math.max(0, Math.sin(clock * 1.6 + c * 1.1 + r * 0.7));
    D.roundRect(ctx, sx - 8, sy - 8, 16, 16, 4); ctx.fillStyle = '#0a1222'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.35 + 0.45 * gl); ctx.lineWidth = 1.4; ctx.stroke();
    D.circle(ctx, sx, sy, 2.2, { fill: withAlpha(gl > 0.7 ? b : a, 0.8) });
  }
  // seçili ada vurgusu + bağlantı ok
  const hx = cx(2) + tile, hy = cy(1) + tile / 2;
  D.arrow(ctx, hx + 8, hy, P.x + P.w - 226, hy, { color: withAlpha(a, 0.85), lw: 2, head: 8 });
  T(ctx, 'seçili CLB', (hx + P.x + P.w - 226) / 2, hy - 10, { size: 10.5, family: 'mono', weight: 600, color: a, align: 'center' });

  // Sağ panel: seçili CLB yakın planı + fotoğraf
  const R = { x: 1010, y: 200, w: 530, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'CLB’NİN İÇİ — LUT + FF + MUX', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.1 });
  stagePhoto(E, 'img/history/fpga-module.webp', R.x + 22, R.y + 46, 190, 160, { badge: '2014 · ENCLUSTRA', caption: 'FPGA standı · Ordercrazy · CC0', alpha: k1, alignY: 0.5 });
  // açıklama
  T(ctx, 'SRAM hücreleri', R.x + 232, R.y + 68, { size: 12, family: 'mono', weight: 600, color: a });
  T(ctx, 'yapılandırma bitlerini', R.x + 232, R.y + 90, { size: 11.5, color: C.dim });
  T(ctx, 've bağlantıları tutar.', R.x + 232, R.y + 110, { size: 11.5, color: C.dim });
  T(ctx, 'Güç kesilince silinir;', R.x + 232, R.y + 136, { size: 11.5, color: C.dim });
  T(ctx, 'açılışta bit akışı yüklenir.', R.x + 232, R.y + 156, { size: 11.5, color: C.dim });
  // yağan yapılandırma bitleri
  for (let i = 0; i < 14; i++) {
    const life = mod(clock * (0.35 + K.rand(i * 3.3) * 0.4) + K.rand(i * 7.1), 1);
    const px = R.x + 40 + K.rand(i * 5.7) * 420, py = R.y + 198 + life * 70;
    D.text(ctx, K.rand(i * 2.1) > 0.5 ? '1' : '0', px, py, { size: 11, family: 'mono', weight: 600, color: withAlpha(i % 2 ? a : b, Math.sin(Math.PI * life) * 0.55), align: 'center' });
  }
  // CLB blok diyagramı
  const bx = R.x + 26, by = R.y + 274;
  D.roundRect(ctx, bx, by, R.w - 52, 130, 14); ctx.fillStyle = 'rgba(5,10,20,0.75)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.28); ctx.lineWidth = 1.3; ctx.stroke();
  // 6 giriş
  for (let i = 0; i < 5; i++) D.line(ctx, bx + 18, by + 28 + i * 16, bx + 74, by + 28 + i * 16, { color: withAlpha(b, 0.65), lw: 1.8 });
  T(ctx, '5 giriş', bx + 18, by + 120, { size: 9.5, family: 'mono', color: C.faint });
  D.roundRect(ctx, bx + 74, by + 18, 106, 86, 10); ctx.fillStyle = withAlpha(b, 0.12 + 0.06 * Math.sin(clock * 3)); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.7); ctx.lineWidth = 1.6; ctx.stroke();
  T(ctx, 'LUT5', bx + 127, by + 56, { size: 18, family: 'display', weight: 600, color: '#f4f8ff', align: 'center' });
  T(ctx, '32 bit', bx + 127, by + 78, { size: 10.5, family: 'mono', weight: 600, color: b, align: 'center' });
  D.arrow(ctx, bx + 182, by + 60, bx + 230, by + 60, { color: withAlpha(a, 0.85), lw: 2.2, head: 8 });
  D.roundRect(ctx, bx + 232, by + 34, 86, 54, 9); ctx.fillStyle = withAlpha(a, 0.14); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.7); ctx.lineWidth = 1.5; ctx.stroke();
  T(ctx, 'FF', bx + 275, by + 56, { size: 17, family: 'display', weight: 600, color: '#f4f8ff', align: 'center' });
  T(ctx, 'Q', bx + 275, by + 76, { size: 11, family: 'mono', weight: 600, color: a, align: 'center' });
  D.roundRect(ctx, bx + 336, by + 44, 96, 34, 8); ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 1.2; ctx.stroke();
  T(ctx, 'MUX2', bx + 384, by + 62, { size: 12, family: 'mono', weight: 600, color: C.dim, align: 'center', baseline: 'middle' });
  D.arrow(ctx, bx + 318, by + 60, bx + 336, by + 60, { color: 'rgba(255,255,255,0.4)', lw: 1.8, head: 7 });
  D.arrow(ctx, bx + 432, by + 60, bx + R.w - 74, by + 60, { color: withAlpha(C.mint, 0.85), lw: 2.2, head: 8 });
  T(ctx, 'çıkış', bx + R.w - 70, by + 64, { size: 10.5, family: 'mono', color: C.mint });
  pulsesAlong(ctx, [[bx + 18, by + 60], [bx + 74, by + 60], [bx + 180, by + 60], [bx + 232, by + 60], [bx + 432, by + 60], [bx + R.w - 74, by + 60]], clock, { count: 2, speed: 0.45, size: 3.6, color: '#ffffff', tail: 0.05 });
  void k2;

  // Alt kartlar
  const cards = [
    ['YAPILANDIRILABİLİR MANTIK', 'LUT + FF adaları', 'Her ada bir ya da birkaç LUT ve flip-flop içerir', a, ep(u, 0.04, 0.16)],
    ['YÖNLENDİRME', 'Anahtarlama kutuları', 'Hangi telin hangi tele bağlanacağını SRAM bitleri seçer', b, ep(u, 0.14, 0.3)],
    ['YAPILANDIRMA', 'Bit akışı (bitstream)', 'Güç açılışında SRAM hücrelerine yüklenir; yeniden yazılabilir', C.mint, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s2 — LUT: 64 Bitlik Doğruluk Tablosu
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('LUT: 64 Bitlik Doğruluk Tablosu', '6 girişli bir LUT, 64 SRAM hücresinin adreslenmesiyle her 6 değişkenli fonksiyonu hesaplar.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.32);
  const addr = Math.floor(clock * 2.2) % 64;
  const fn = (x) => ((((x >> 5) & 1) & ((x >> 4) & 1)) | (((x >> 3) & 1) ^ ((x >> 2) & 1)) | (((x >> 1) & 1) & (((x) & 1) ^ 1))) & 1;
  const out = fn(addr);

  // Sol: 64 hücreli LUT
  const P = { x: 60, y: 200, w: 880, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, '64 BİT SRAM — ADRES = 6 GİRİŞ (A B C D E F)', P.x + 22, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.15 });
  // 8x8 hücre ızgarası
  const cw = 46, ch = 34, gx = P.x + 56, gy = P.y + 92;
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const x = gx + c * cw, y = gy + r * ch, idx = r * 8 + c;
    const bit = fn(idx), on = idx === addr;
    D.roundRect(ctx, x + 1, y + 1, cw - 3, ch - 3, 5);
    ctx.fillStyle = on ? withAlpha(C.amber, 0.42) : bit ? withAlpha(a, 0.2) : 'rgba(255,255,255,0.035)'; ctx.fill();
    ctx.strokeStyle = on ? '#ffffff' : bit ? withAlpha(a, 0.5) : 'rgba(255,255,255,0.085)'; ctx.lineWidth = on ? 2 : 1; ctx.stroke();
    T(ctx, String(bit), x + cw / 2 - 1, y + ch / 2 + 1, { size: 15, family: 'mono', weight: 700, color: on ? '#fff' : bit ? '#e9e7ff' : C.faint, align: 'center', baseline: 'middle' });
  }
  // adres etiketleri
  T(ctx, `adres = ${addr.toString(2).padStart(6, '0')}₂ = ${addr}`, gx, P.y + 74, { size: 13, family: 'mono', weight: 600, color: C.amber });
  T(ctx, 'her hücre 1 bit: fonksiyonun doğruluk tablosu', gx + 8 * cw, P.y + 74, { size: 11, family: 'mono', color: C.faint, align: 'right' });
  // 6 giriş kutusu
  const bits = []; for (let i = 0; i < 6; i++) bits.push((addr >> (5 - i)) & 1);
  bits.forEach((v, i) => {
    const bx = gx + i * 62, by = P.y + 356;
    D.roundRect(ctx, bx, by, 44, 30, 7); ctx.fillStyle = v ? withAlpha(b, 0.28) : 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.65); ctx.lineWidth = 1.3; ctx.stroke();
    T(ctx, String(v), bx + 22, by + 15, { size: 14, family: 'mono', weight: 700, color: v ? '#fff' : C.dim, align: 'center', baseline: 'middle' });
    T(ctx, 'ABCDEF'[i], bx + 22, by - 8, { size: 11, family: 'mono', weight: 600, color: b, align: 'center' });
  });
  D.arrow(ctx, gx + 6 * 62 + 18, P.y + 371, P.x + P.w - 120, P.y + 371, { color: withAlpha(b, 0.8), lw: 2.2, head: 8 });
  T(ctx, '64:1 MUX', P.x + P.w - 200, P.y + 348, { size: 11.5, family: 'mono', weight: 600, color: b, align: 'center' });
  led(ctx, P.x + P.w - 74, P.y + 370, 16, out, C.mint, 1);
  T(ctx, 'çıkış', P.x + P.w - 74, P.y + 400, { size: 11, family: 'mono', weight: 600, color: C.dim, align: 'center' });
  T(ctx, `F(${addr.toString(2).padStart(6, '0')}) = ${out}`, P.x + P.w - 110, P.y + 371, { size: 12.5, family: 'mono', weight: 600, color: out ? C.mint : C.dim, align: 'right', baseline: 'middle' });
  // tablo değerleri stream (kayan dizi)
  K.bitStream(ctx, gx, P.y + 300, 720, clock * 0.2, { count: 22, cell: 30, height: 22, bits: Array.from({ length: 64 }, (_, i) => fn(i)).join(''), color: a, alpha: 0.85 });
  T(ctx, 'LUT içeriği (64 bit akar)', gx, P.y + 274, { size: 10.5, family: 'mono', color: C.faint });

  // Sağ: kapasite karşılaştırması
  const R = { x: 964, y: 200, w: 576, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'LUT KAPASİTESİ — 2ⁿ BİT, 2^(2ⁿ) FONKSİYON', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.05 });
  const rows = [
    ['4-LUT', '2⁴ = 16 bit', '65.536 fonksiyon', '2¹⁶', 16, a, 0.35],
    ['5-LUT', '2⁵ = 32 bit', '4,29 milyar fonksiyon', '2³²', 32, C.amber, 0.5],
    ['6-LUT', '2⁶ = 64 bit', '1,84×10¹⁹ fonksiyon', '2⁶⁴', 64, b, 0.8],
  ];
  rows.forEach(([nm, bitsTxt, fnTxt, exp, nbits, col, frac], i) => {
    const yy = R.y + 58 + i * 96;
    D.roundRect(ctx, R.x + 22, yy, R.w - 44, 82, 13); ctx.fillStyle = withAlpha(col, 0.08); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.38); ctx.lineWidth = 1.3; ctx.stroke();
    T(ctx, nm, R.x + 38, yy + 32, { size: 21, family: 'display', weight: 600, color: col });
    T(ctx, bitsTxt, R.x + 150, yy + 28, { size: 14, family: 'mono', weight: 600, color: '#f5f9fe' });
    T(ctx, fnTxt, R.x + 150, yy + 50, { size: 11.5, family: 'mono', color: C.dim });
    T(ctx, exp, R.x + 150, yy + 70, { size: 11.5, family: 'mono', weight: 600, color: col });
    meter(ctx, R.x + R.w - 230, yy + 34, 190, 12, frac * (0.5 + 0.5 * k2), { color: col });
    T(ctx, `${nbits} hücre`, R.x + R.w - 40, yy + 28, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });
  });
  T(ctx, 'Bir 6-LUT; iki 5-LUT veya bir 5-LUT + ayrı çıkış olarak kullanılabilir.', R.x + 22, R.y + 360, { size: 11.5, color: C.dim });
  T(ctx, 'Sentezci, mantığı en az LUT ve en sığ seviyeyle eşler.', R.x + 22, R.y + 384, { size: 11.5, color: C.faint });
  void k1;

  // Alt kartlar
  const cards = [
    ['6-GİRİŞLİ LUT', '64 SRAM hücresi', 'Girişler adres olur; seçilen hücredeki bit çıkışa gelir', b, ep(u, 0.04, 0.16)],
    ['FONKSİYON SAYISI', '2⁶⁴ ≈ 1,84×10¹⁹', '6 değişkenli her Boolean fonksiyonu tek LUT’a sığar', a, ep(u, 0.14, 0.3)],
    ['EŞLEME', 'doğruluk tablosu + MUX', 'Herhangi bir 6 girişli fonksiyon aynı gecikmeyle hesaplanır', C.mint, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s3 — Blok RAM ve DSP48
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Blok RAM ve DSP48', 'SRAM ve çarpıcı dizilerini kumaşa gömmek: yoğun bellek ve çarp-topla işlemleri için özel bloklar.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.32);

  // Sol: BRAM
  const P = { x: 60, y: 200, w: 780, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'BLOK RAM — 36 Kb ÇİFT KAPILI SENKRON BELLEK', P.x + 22, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.15 });
  const bx = P.x + 190, by = P.y + 84, bw = 280, bh = 210;
  D.roundRect(ctx, bx, by, bw, bh, 14); ctx.fillStyle = D.mix('#0a1222', a, 0.12); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.75); ctx.lineWidth = 2; ctx.stroke();
  T(ctx, '36 Kb', bx + bw / 2, by + 42, { size: 30, family: 'display', weight: 600, color: '#f5f9fe', align: 'center' });
  T(ctx, '36 864 bit', bx + bw / 2, by + 66, { size: 12, family: 'mono', weight: 600, color: a, align: 'center' });
  // iç ızgara
  for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) {
    const act = 0.5 + 0.5 * Math.sin(clock * 2.6 + r * 1.3 + c * 0.6);
    D.roundRect(ctx, bx + 26 + c * 29, by + 86 + r * 26, 23, 19, 3);
    ctx.fillStyle = withAlpha(b, 0.08 + 0.24 * act); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.32); ctx.lineWidth = 1; ctx.stroke();
  }
  T(ctx, 'Port A', bx - 14, by + 56, { size: 12, family: 'mono', weight: 600, color: C.amber, align: 'right' });
  T(ctx, 'Port B', bx + bw + 14, by + 56, { size: 12, family: 'mono', weight: 600, color: C.mint });
  // port okları
  const aPts = [[P.x + 36, by + 76], [bx, by + 76]];
  const aPts2 = [[bx, by + 146], [P.x + 14, by + 146]];
  const bPts = [[bx + bw, by + 76], [P.x + P.w - 24, by + 76]];
  const bPts2 = [[P.x + P.w - 10, by + 146], [bx + bw, by + 146]];
  [aPts, aPts2].forEach((p) => polyline(ctx, p, { color: withAlpha(C.amber, 0.6), lw: 2.2 }));
  [bPts, bPts2].forEach((p) => polyline(ctx, p, { color: withAlpha(C.mint, 0.6), lw: 2.2 }));
  pulsesAlong(ctx, aPts, clock, { count: 2, speed: 0.5, size: 3.8, color: C.amber, tail: 0.05 });
  pulsesAlong(ctx, bPts2, clock, { count: 2, speed: 0.5, size: 3.8, color: C.mint, tail: 0.05 });
  T(ctx, 'yaz', P.x + 36, by + 62, { size: 10, family: 'mono', color: C.amber });
  T(ctx, 'adres/veri', P.x + 36, by + 166, { size: 10, family: 'mono', color: C.amber });
  T(ctx, 'oku', P.x + P.w - 24, by + 62, { size: 10, family: 'mono', color: C.mint, align: 'right' });
  T(ctx, 'veri (1 çevrim)', P.x + P.w - 14, by + 166, { size: 10, family: 'mono', color: C.mint, align: 'right' });
  T(ctx, 'iki port bağımsız çalışır', bx + bw / 2, by + bh + 24, { size: 12, family: 'mono', weight: 600, color: C.dim, align: 'center' });
  // yapılandırma tablosu
  const cfgs = [['32K × 1', 0], ['16K × 2', 1], ['8K × 4', 2], ['4K × 9', 3], ['2K × 18', 4], ['1K × 36', 5]];
  const actC = Math.floor(clock * 0.8) % 6;
  T(ctx, 'YAPILANDIRMA (genişlik × derinlik)', P.x + 22, P.y + 336, { size: 10.5, family: 'mono', weight: 600, color: C.dim });
  cfgs.forEach(([l], i) => {
    const cx2 = P.x + 22 + (i % 3) * 128, cy2 = P.y + 350 + Math.floor(i / 3) * 30;
    const on = i === actC;
    D.roundRect(ctx, cx2, cy2, 116, 24, 6); ctx.fillStyle = on ? withAlpha(a, 0.26) : 'rgba(255,255,255,0.035)'; ctx.fill(); ctx.strokeStyle = on ? withAlpha(a, 0.8) : 'rgba(255,255,255,0.09)'; ctx.lineWidth = 1; ctx.stroke();
    T(ctx, l, cx2 + 58, cy2 + 12, { size: 11.5, family: 'mono', weight: 600, color: on ? '#fff' : C.dim, align: 'center', baseline: 'middle' });
  });
  T(ctx, '50 blok × 36 Kb = 1.800 Kb', P.x + P.w - 22, P.y + P.h - 14, { size: 11.5, family: 'mono', weight: 600, color: a, align: 'right' });

  // Sağ: DSP48E1
  const R = { x: 864, y: 200, w: 676, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'DSP48E1 — 25×18 ÇARPICI + 48 BİT AKÜMÜLATÖR', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.05 });
  // akış: A,B → ön toplayıcı → çarpıcı → akümülatör
  const boxes = [
    ['ÖN TOPLA', '25 bit', R.x + 22, C.amber], ['ÇARPI', '25 × 18', R.x + 166, a], ['+ AKÜ', '48 bit', R.x + 322, C.mint],
  ];
  boxes.forEach(([l, sub, x, col]) => {
    D.roundRect(ctx, x, R.y + 66, 124, 76, 12); ctx.fillStyle = withAlpha(col, 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.65); ctx.lineWidth = 1.6; ctx.stroke();
    T(ctx, l, x + 62, R.y + 96, { size: 13, family: 'mono', weight: 700, color: col, align: 'center' });
    T(ctx, sub, x + 62, R.y + 120, { size: 12, family: 'mono', weight: 600, color: '#f4f8ff', align: 'center' });
  });
  D.arrow(ctx, R.x + 146, R.y + 104, R.x + 166, R.y + 104, { color: withAlpha(b, 0.8), lw: 2, head: 7 });
  D.arrow(ctx, R.x + 290, R.y + 104, R.x + 322, R.y + 104, { color: withAlpha(b, 0.8), lw: 2, head: 7 });
  // akümülatör geri besleme
  ctx.save(); ctx.strokeStyle = withAlpha(C.mint, 0.65); ctx.lineWidth = 2.2; ctx.setLineDash([6, 5]);
  ctx.beginPath(); ctx.moveTo(R.x + 384, R.y + 142); ctx.lineTo(R.x + 384, R.y + 178); ctx.lineTo(R.x + 300, R.y + 178); ctx.lineTo(R.x + 300, R.y + 142); ctx.stroke(); ctx.restore();
  D.arrow(ctx, R.x + 300, R.y + 178, R.x + 300, R.y + 144, { color: C.mint, lw: 2, head: 7 });
  T(ctx, 'geri besleme', R.x + 344, R.y + 196, { size: 10.5, family: 'mono', weight: 600, color: C.mint });
  // çıkış
  D.arrow(ctx, R.x + 446, R.y + 104, R.x + 520, R.y + 104, { color: withAlpha(C.mint, 0.8), lw: 2.2, head: 8 });
  T(ctx, 'acc', R.x + 548, R.y + 108, { size: 13, family: 'mono', weight: 600, color: C.mint, align: 'center', baseline: 'middle' });
  // canlı MAC
  const sample = Math.round((0.5 + 0.5 * Math.sin(clock * 1.6)) * 99);
  const coeff = 3;
  const acc = Math.round(mod(clock * 0.55, 1) * 255);
  T(ctx, `a = ${sample}`, R.x + 22, R.y + 236, { size: 12.5, family: 'mono', weight: 600, color: C.amber });
  T(ctx, `b = ${coeff}`, R.x + 150, R.y + 236, { size: 12.5, family: 'mono', weight: 600, color: a });
  T(ctx, '→ acc ← acc + a·b', R.x + 266, R.y + 236, { size: 12.5, family: 'mono', weight: 600, color: C.mint });
  // MAC dalgası (basamaklı örnek)
  const wy = R.y + 300, wx = R.x + 32, ww = R.w - 64;
  D.line(ctx, wx, wy + 34, wx + ww, wy + 34, { color: 'rgba(255,255,255,0.1)', lw: 1.2 });
  ctx.save(); ctx.strokeStyle = C.mint; ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.shadowColor = C.mint; ctx.shadowBlur = 8;
  ctx.beginPath();
  const nS = 24, kNow = Math.floor(mod(clock * 0.55, 1) * nS);
  for (let i = 0; i <= kNow; i++) {
    const x = wx + (i / nS) * ww, y = wy + 34 - ((i * 17 + 11) % 44) * 0.78 - 4;
    if (i === 0) ctx.moveTo(x, y); else { ctx.lineTo(x, y); ctx.lineTo(x + ww / nS, y); }
  }
  ctx.stroke(); ctx.restore();
  T(ctx, 'MAC çıkışı — her saat çevriminde bir örnek', wx, wy - 22, { size: 10.5, family: 'mono', color: C.faint });
  // verim
  T(ctx, '90 dilim × 100 MHz = 9 GMAC/s = 18 GOP/s', R.x + 22, R.y + R.h - 20, { size: 13, family: 'mono', weight: 600, color: '#f5f9fe' });
  void k1; void k2;

  // Alt kartlar
  const cards = [
    ['BLOK RAM', '36 Kb · çift kapılı', '1, 2, 4, 9, 18, 36 bit genişlik; senkron okuma (1 çevrim)', a, ep(u, 0.04, 0.16)],
    ['DSP48E1', '25×18 + 48 bit akü', 'Ön toplayıcı · çarpıcı · desen dedektörü; her çevrimde MAC', b, ep(u, 0.14, 0.3)],
    ['XC7A35T', '90 DSP · 50 BRAM', '50 × 36 Kb = 1.800 Kb blok RAM; 9 GMAC/s @100 MHz', C.mint, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s4 — Yönlendirme, Saat Ağacı ve Aileler
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Yönlendirme, Saat Ağacı ve Aileler', 'FPGA’da gecikme çoğunlukla tellerden gelir; saat özel bir ağla dengelenir.');
  const k1 = ep(u, 0.03, 0.15), k2 = ep(u, 0.14, 0.3);

  // Sol: gecikme bütçesi + saat ağacı
  const P = { x: 60, y: 200, w: 820, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'BİR YOLUN GECİKMESİ — YÖNLENDİRME BASKIN', P.x + 22, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.15 });
  // yığın çubuk: FF %15, LUT %20, yönlendirme %65
  const parts = [['FF t_cq+t_su', 0.15, b], ['LUT gecikmesi', 0.20, a], ['yönlendirme telleri', 0.65, C.amber]];
  const bx = P.x + 26, by = P.y + 82, bw = P.w - 52;
  let px = bx;
  parts.forEach(([l, f, col], i) => {
    const ww = f * bw * (0.55 + 0.45 * k1);
    D.roundRect(ctx, px, by, Math.max(4, ww - 4), 44, 9); ctx.fillStyle = withAlpha(col, 0.35 + 0.12 * Math.sin(clock * 3 + i)); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.85); ctx.lineWidth = 1.5; ctx.stroke();
    T(ctx, `${Math.round(f * 100)}%`, px + ww / 2, by + 27, { size: 15, family: 'mono', weight: 700, color: '#fff', align: 'center' });
    T(ctx, l, px + ww / 2, by + 62, { size: 10.5, family: 'mono', weight: 600, color: col, align: 'center' });
    px += ww;
  });
  // iki ada arası yol animasyonu
  const wy = P.y + 178;
  D.roundRect(ctx, P.x + 36, wy - 26, 96, 52, 10); ctx.fillStyle = withAlpha(b, 0.12); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.6); ctx.lineWidth = 1.5; ctx.stroke();
  T(ctx, 'LUT', P.x + 84, wy + 1, { size: 16, family: 'display', weight: 600, color: '#f4f8ff', align: 'center', baseline: 'middle' });
  D.roundRect(ctx, P.x + P.w - 132, wy - 26, 96, 52, 10); ctx.fillStyle = withAlpha(a, 0.12); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.6); ctx.lineWidth = 1.5; ctx.stroke();
  T(ctx, 'FF', P.x + P.w - 84, wy + 1, { size: 16, family: 'display', weight: 600, color: '#f4f8ff', align: 'center', baseline: 'middle' });
  const wirePts = [[P.x + 132, wy], [P.x + 250, wy - 30], [P.x + 360, wy + 26], [P.x + 500, wy - 20], [P.x + 620, wy + 12], [P.x + P.w - 132, wy]];
  polyline(ctx, wirePts, { color: withAlpha(C.amber, 0.55), lw: 2.6 });
  pulsesAlong(ctx, wirePts, clock, { count: 3, speed: 0.35, size: 4.4, color: C.amber, tail: 0.06 });
  T(ctx, 'yönlendirme: birkaç atlama, uzun tel', P.x + P.w / 2, wy - 50, { size: 11, family: 'mono', color: C.faint, align: 'center' });
  // saat ağacı (H ağacı)
  const ty = P.y + 250;
  D.line(ctx, P.x + 22, ty, P.x + P.w - 22, ty, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  T(ctx, 'SAAT AĞACI — DENGELİ DAĞITIM', P.x + 22, ty + 26, { size: 10.5, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const rootX = P.x + 96, rootY = ty + 74;
  D.roundRect(ctx, P.x + 24, rootY - 22, 112, 44, 10); ctx.fillStyle = withAlpha(C.amber, 0.14); ctx.fill(); ctx.strokeStyle = withAlpha(C.amber, 0.65); ctx.lineWidth = 1.5; ctx.stroke();
  T(ctx, 'PLL/MMCM', P.x + 80, rootY + 1, { size: 11.5, family: 'mono', weight: 700, color: C.amber, align: 'center', baseline: 'middle' });
  const leaves = [P.x + 290, P.x + 430, P.x + 570, P.x + 710];
  D.line(ctx, rootX + 112, rootY, P.x + 240, rootY, { color: withAlpha(b, 0.65), lw: 2.4 });
  D.line(ctx, P.x + 240, rootY - 34, P.x + 240, rootY + 34, { color: withAlpha(b, 0.65), lw: 2.4 });
  leaves.forEach((lx, i) => {
    const ly = rootY + (i % 2 ? 34 : -34);
    D.line(ctx, P.x + 240, ly, lx, ly, { color: withAlpha(b, 0.5), lw: 2 });
    D.line(ctx, lx, ly, lx, rootY + 68, { color: withAlpha(b, 0.5), lw: 2 });
    D.roundRect(ctx, lx - 38, rootY + 68, 76, 28, 7); ctx.fillStyle = withAlpha(b, 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.5); ctx.lineWidth = 1.2; ctx.stroke();
    T(ctx, `FF ${i + 1}`, lx, rootY + 83, { size: 10.5, family: 'mono', weight: 600, color: C.dim, align: 'center', baseline: 'middle' });
  });
  pulsesAlong(ctx, [[rootX + 112, rootY], [P.x + 240, rootY], [P.x + 240, rootY - 34], [P.x + 560, rootY - 34], [P.x + 560, rootY + 68]], clock, { count: 2, speed: 0.3, size: 3.8, color: b, tail: 0.05 });
  T(ctx, 'düşük skew · jitter temizleme', P.x + P.w - 24, rootY + 116, { size: 11, family: 'mono', color: C.faint, align: 'right' });

  // Sağ: foto + aileler
  const R = { x: 904, y: 200, w: 636, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, '7 SERİSİ AİLELER — MALİYET / PERFORMANS', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.1 });
  stagePhoto(E, 'img/history/zedboard.webp', R.x + 22, R.y + 46, 250, 156, { badge: 'ZYNQ-7000 SOC', caption: 'ZedBoard · Ordercrazy · CC0', alpha: k2, alignY: 0.5 });
  T(ctx, 'Basys 3 · XC7A35T', R.x + 292, R.y + 74, { size: 17, family: 'display', weight: 600, color: '#f5f9fe' });
  T(ctx, '20.800 LUT6 · 41.600 FF', R.x + 292, R.y + 98, { size: 11.5, family: 'mono', weight: 600, color: a });
  T(ctx, '90 DSP · 50 × 36 Kb BRAM', R.x + 292, R.y + 118, { size: 11.5, family: 'mono', weight: 600, color: a });
  T(ctx, '1.800 Kb blok RAM · 5 CMT', R.x + 292, R.y + 138, { size: 11.5, family: 'mono', weight: 600, color: a });
  T(ctx, '100 MHz osilatör · 33.280 hücre', R.x + 292, R.y + 158, { size: 11.5, family: 'mono', weight: 600, color: C.dim });
  // aile çubukları
  const fam = [
    ['Spartan-7', 'en düşük maliyet', 0.24, C.mint],
    ['Artix-7', 'düşük maliyet / güç', 0.42, a],
    ['Kintex-7', 'fiyat / performans', 0.66, b],
    ['Virtex-7', 'üst performans', 0.92, C.amber],
    ['Zynq-7000', 'ARM + FPGA SoC', 0.72, C.pink],
  ];
  fam.forEach(([nm, sub, frac, col], i) => {
    const yy = R.y + 222 + i * 36;
    T(ctx, nm, R.x + 24, yy + 13, { size: 12, family: 'mono', weight: 600, color: col });
    T(ctx, sub, R.x + 132, yy + 13, { size: 10.5, family: 'mono', color: C.faint });
    meter(ctx, R.x + 310, yy + 5, 290, 12, frac * (0.5 + 0.5 * k2), { color: col });
  });
  void k1;

  // Alt kartlar
  const cards = [
    ['YÖNLENDİRME', '%65’e kadar gecikme', 'LUT’un kendisi ~0,1 ns; teller ve anahtarlar baskın', C.amber, ep(u, 0.04, 0.16)],
    ['SAAT AĞACI', 'PLL / MMCM', 'Dengeli dağıtım, düşük skew; jitter temizleme', b, ep(u, 0.14, 0.3)],
    ['AİLE SEÇİMİ', 'maliyet ↔ performans', 'Spartan/Artix uygun fiyat, Kintex/Virtex yüksek hız, Zynq SoC', a, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

export function renderCh05(E) {
  const s = E.sc ?? E.sceneIndex ?? 0;
  if (s === 0) scene1(E); else if (s === 1) scene2(E); else if (s === 2) scene3(E); else scene4(E);
}
