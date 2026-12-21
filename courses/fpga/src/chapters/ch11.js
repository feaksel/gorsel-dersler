// Bölüm 11 — Riskler, Önbellek ve SoC (5 sahne)
import * as K from './kit.js';
const { D, C, T, tag, panel, ep, withAlpha, mod, clamp, lerp, TAU, polyline, pulsesAlong, clockWave, bitWave, busWave, rowLabel, meter, led, statCard, pill, stagePhoto, shadeWindow } = K;

function pipeGrid(ctx, x, y, cols, cellW, cellH, rows, opts = {}) {
  // rows: [{name, color, cells: [{c, label, color?, bubble?, flush?}]}]
  const { color = C.accent, alpha = 1 } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  for (let c = 0; c < cols; c++) {
    T(ctx, `T${c + 1}`, x + 92 + c * cellW + cellW / 2, y - 12, { size: 10.5, family: 'mono', weight: 600, color: C.faint, align: 'center' });
    D.line(ctx, x + 92 + c * cellW + cellW, y, x + 92 + c * cellW + cellW, y + rows.length * cellH, { color: 'rgba(255,255,255,0.05)', lw: 1 });
  }
  rows.forEach((r, ri) => {
    const yy = y + ri * cellH;
    T(ctx, r.name, x + 82, yy + cellH / 2 + 1, { size: 12, family: 'mono', weight: 600, color: r.color || color, align: 'right', baseline: 'middle' });
    r.cells.forEach((cell) => {
      const cx = x + 92 + cell.c * cellW + 2, cy = yy + 3, cw = cell.span ? cell.span * cellW - 5 : cellW - 5, ch = cellH - 6;
      if (cell.flush) {
        D.roundRect(ctx, cx, cy, cw, ch, 6); ctx.fillStyle = withAlpha(C.red, 0.14); ctx.fill(); ctx.setLineDash([4, 3]); ctx.strokeStyle = withAlpha(C.red, 0.65); ctx.lineWidth = 1.2; ctx.stroke(); ctx.setLineDash([]);
        T(ctx, cell.label || '✗', cx + cw / 2, cy + ch / 2 + 1, { size: 11, family: 'mono', weight: 700, color: C.red, align: 'center', baseline: 'middle' });
      } else if (cell.bubble) {
        D.roundRect(ctx, cx, cy, cw, ch, 6); ctx.fillStyle = 'rgba(255,122,107,0.08)'; ctx.fill(); ctx.strokeStyle = withAlpha(C.red, 0.4); ctx.lineWidth = 1; ctx.setLineDash([3, 3]); ctx.stroke(); ctx.setLineDash([]);
        T(ctx, cell.label || 'kabarcık', cx + cw / 2, cy + ch / 2 + 1, { size: 9.5, family: 'mono', weight: 600, color: C.red, align: 'center', baseline: 'middle' });
      } else {
        const col = cell.color || r.color || color;
        D.roundRect(ctx, cx, cy, cw, ch, 6); ctx.fillStyle = withAlpha(col, cell.dim ? 0.08 : 0.2); ctx.fill(); ctx.strokeStyle = withAlpha(col, cell.dim ? 0.28 : 0.68); ctx.lineWidth = 1.1; ctx.stroke();
        T(ctx, cell.label, cx + cw / 2, cy + ch / 2 + 1, { size: 10.5, family: 'mono', weight: 700, color: cell.dim ? C.dim : '#fff', align: 'center', baseline: 'middle' });
      }
    });
  });
  ctx.restore();
}

// ---------------------------------------------------------------------------
// s1 — Veri Tehlikeleri (Data Hazard)
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Veri Tehlikeleri (Data Hazard)', 'Sonraki komut, henüz yazılmamış bir yazmacı okumak isterse pipeline beklemek zorunda kalır.');
  const k1 = ep(u, 0.03, 0.16), k2 = ep(u, 0.14, 0.32);
  const colI = [C.amber, a, b];
  const rows = [
    { name: 'add x1,x2,x3', color: colI[0], cells: [{ c: 0, label: 'IF' }, { c: 1, label: 'ID' }, { c: 2, label: 'EX' }, { c: 3, label: 'MEM' }, { c: 4, label: 'WB', label2: 'x1←' }] },
    { name: 'sub x4,x1,x5', color: colI[1], cells: [{ c: 1, label: 'IF' }, { c: 2, label: 'ID', color: C.red }, { c: 3, bubble: true }, { c: 4, bubble: true }, { c: 5, label: 'EX' }, { c: 6, label: 'MEM' }, { c: 7, label: 'WB' }] },
    { name: 'and x6,x1,x7', color: colI[2], cells: [{ c: 2, label: 'IF', color: C.red }, { c: 3, bubble: true }, { c: 4, bubble: true }, { c: 5, label: 'ID' }, { c: 6, label: 'EX' }, { c: 7, label: 'MEM' }, { c: 8, label: 'WB' }] },
  ];
  const P = { x: 60, y: 200, w: 900, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'İLERİ BESLEME YOK — İKİ KABARCIK (2 ÇEVRİM GECİKME)', P.x + 22, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  pipeGrid(ctx, P.x + 14, P.y + 86, 10, 78, 54, rows, { alpha: k1, color: a });
  // tehlike vurgusu: I1 EX → I2 ID okuma zamanı
  const exX = P.x + 14 + 92 + 2 * 78 + 39, idX = P.x + 14 + 92 + 2 * 78 + 39;
  D.arrow(ctx, exX, P.y + 86 + 54 + 2, idX, P.y + 86 + 2, { color: C.red, lw: 2.4, head: 9, curve: 0.12 });
  K.pill(ctx, P.x + P.w - 22, P.y + 62, 'RAW: x1 henüz yazılmadı', C.red, { align: 'right', solid: true, size: 11 });
  T(ctx, 'add komutu x1’i ancak 5. çevrimde (WB) yazar; sub ise 3. çevrimde (ID) okur → eski değer!', P.x + 22, P.y + 330, { size: 12, color: '#f6d9d6' });
  T(ctx, 'Bu yüzden pipeline iki çevrim durdurulur (kabarcık eklenir); ardından sub okumasını yapar.', P.x + 22, P.y + 354, { size: 12, color: C.dim });
  T(ctx, 'Toplam: 9 çevrim → 3 komut, 6 fazladan boş çevrim. İleri besleme bunu çözer.', P.x + 22, P.y + 386, { size: 12.5, family: 'mono', weight: 600, color: C.amber });

  // Sağ: x1 zaman çizelgesi + tehlike türleri
  const R = { x: 984, y: 200, w: 556, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'x1 YAZMACININ ZAMAN ÇİZELGESİ', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const tx0 = R.x + 34, tw = R.w - 68, NC = 9;
  const tx = (c) => tx0 + (c / NC) * tw;
  // zaman satırı
  D.line(ctx, tx0, R.y + 112, tx0 + tw, R.y + 112, { color: 'rgba(255,255,255,0.14)', lw: 2 });
  for (let c = 0; c < NC; c++) T(ctx, String(c + 1), tx(c + 0.5), R.y + 104, { size: 10, family: 'mono', color: C.faint, align: 'center' });
  // I1 yazma (WB) ve I2 okuma (ID)
  shadeWindow(ctx, tx(4), tx(5), R.y + 62, R.y + 160, C.mint, { alpha: 0.2 });
  T(ctx, 'WB: x1 yazılır', tx(4.5), R.y + 58, { size: 11, family: 'mono', weight: 700, color: C.mint, align: 'center' });
  shadeWindow(ctx, tx(2), tx(3), R.y + 62, R.y + 160, C.red, { alpha: 0.18 });
  T(ctx, 'ID: x1 okunur (eski!)', tx(2.5), R.y + 178, { size: 11, family: 'mono', weight: 700, color: C.red, align: 'center' });
  D.arrow(ctx, tx(2.9), R.y + 136, tx(4.1), R.y + 136, { color: C.red, lw: 2.2, head: 8 });
  T(ctx, '2 çevrim bekle', tx(3.5), R.y + 130, { size: 10.5, family: 'mono', weight: 600, color: C.red, align: 'center' });
  // yasak bölge çubuğu
  for (let c = 0; c < NC; c++) {
    const on = c >= 2 && c <= 4;
    D.roundRect(ctx, tx(c) + 2, R.y + 196, tw / NC - 4, 22, 4); ctx.fillStyle = on ? withAlpha(C.red, 0.25) : 'rgba(255,255,255,0.05)'; ctx.fill();
  }
  T(ctx, 'boşluk: x1 güvenli değil', tx(0), R.y + 238, { size: 10.5, family: 'mono', color: C.red });
  T(ctx, 'x1 güvenli (WB sonrası)', tx(8.6), R.y + 238, { size: 10.5, family: 'mono', color: C.mint, align: 'right' });
  // tehlike türleri
  D.line(ctx, R.x + 22, R.y + 256, R.x + R.w - 22, R.y + 256, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  T(ctx, 'ÜÇ BAĞIMLILIK TÜRÜ', R.x + 22, R.y + 284, { size: 11, family: 'mono', weight: 600, color: C.dim, ls: 1.1 });
  const haz = [['RAW', 'oku → yaz', 'gerçek tehlike; sıralı pipeline’da ileri besleme/durdurma'], ['WAR', 'yaz → oku', 'sıralı okuma önce yapıldığı için sorun olmaz'], ['WAW', 'yaz → yaz', 'sıralı WB sırası korunduğu için sorun olmaz']];
  haz.forEach(([h, f, s], i) => {
    const yy = R.y + 300 + i * 38;
    T(ctx, h, R.x + 24, yy + 12, { size: 13, family: 'mono', weight: 700, color: i === 0 ? C.red : C.dim });
    T(ctx, f, R.x + 84, yy + 12, { size: 10.5, family: 'mono', color: C.faint });
    T(ctx, s, R.x + 160, yy + 12, { size: 10.5, color: i === 0 ? '#f6d9d6' : C.faint });
  });
  void k2;

  // Alt kartlar
  const cards = [
    ['RAW TEHLİKESİ', 'oku → yaz bağımlılığı', 'Komut, öncekinin henüz yazmadığı yazmacı okumak ister', C.red, ep(u, 0.04, 0.16)],
    ['İLERİ BESLEME YOKSA', '+2 kabarcık', 'Sonuç WB’de yazılana kadar ID okuması bekler', C.amber, ep(u, 0.14, 0.3)],
    ['ÇÖZÜM', 'forwarding + stall', 'ALU sonucu EX’e yönlendirilir; load-use için 1 kabarcık', C.mint, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s2 — İleri Besleme ve Durdurma
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('İleri Besleme ve Durdurma', 'Sonuç, yazmaç dosyasını beklemeden EX/MEM veya MEM/WB’den doğrudan ALU’ya yönlendirilir.');
  const k1 = ep(u, 0.03, 0.16), k2 = ep(u, 0.14, 0.32);
  // Sol üst: forwarding’li pipeline
  const P = { x: 60, y: 200, w: 880, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'İLERİ BESLEME İLE — ALU-ALU BAĞIMLILIĞI 0 KABARCIK', P.x + 22, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.05 });
  const rows = [
    { name: 'add x1,x2,x3', color: C.amber, cells: [{ c: 0, label: 'IF' }, { c: 1, label: 'ID' }, { c: 2, label: 'EX' }, { c: 3, label: 'MEM' }, { c: 4, label: 'WB' }] },
    { name: 'sub x4,x1,x5', color: a, cells: [{ c: 1, label: 'IF' }, { c: 2, label: 'ID' }, { c: 3, label: 'EX' }, { c: 4, label: 'MEM' }, { c: 5, label: 'WB' }] },
    { name: 'and x6,x1,x7', color: b, cells: [{ c: 2, label: 'IF' }, { c: 3, label: 'ID' }, { c: 4, label: 'EX' }, { c: 5, label: 'MEM' }, { c: 6, label: 'WB' }] },
  ];
  pipeGrid(ctx, P.x + 14, P.y + 76, 8, 92, 50, rows, { alpha: k1, color: a });
  // bypass okları: I1 EX/MEM → I2 EX
  const cw = 92, x0 = P.x + 14 + 92;
  const aEX = [x0 + 2 * cw + cw / 2, P.y + 76 + 50 - 2], bEX = [x0 + 3 * cw + cw / 2, P.y + 76 + 50 + 4];
  D.arrow(ctx, aEX[0], aEX[1], bEX[0], bEX[1], { color: C.mint, lw: 2.8, head: 10, curve: -0.22 });
  T(ctx, 'EX/MEM → EX', aEX[0] + 30, aEX[1] - 20, { size: 11, family: 'mono', weight: 700, color: C.mint });
  // MEM/WB → EX (I1 → I3)
  const aWB = [x0 + 4 * cw - 4, P.y + 76 + 25], cEX = [x0 + 4 * cw + cw / 2, P.y + 76 + 2 * 50 + 2];
  D.arrow(ctx, aWB[0], aWB[1], cEX[0], cEX[1], { color: C.amber, lw: 2.4, head: 9, curve: 0.34 });
  T(ctx, 'MEM/WB → EX', aWB[0] - 128, P.y + 76 + 128, { size: 11, family: 'mono', weight: 700, color: C.amber });
  T(ctx, '3 komut 7 çevrimde biter (ileri beslemesiz 9 çevrim) · 2 çevrim kazanç', P.x + 22, P.y + 314, { size: 12.5, family: 'mono', weight: 600, color: C.mint });
  // alt: load-use küçük şerit
  D.roundRect(ctx, P.x + 22, P.y + 332, P.w - 44, 76, 12); ctx.fillStyle = 'rgba(20,10,10,0.5)'; ctx.fill(); ctx.strokeStyle = withAlpha(C.red, 0.32); ctx.lineWidth = 1.2; ctx.stroke();
  T(ctx, 'LOAD-USE: İLERİ BESLEME YETMEZ → 1 KABARCIK', P.x + 40, P.y + 356, { size: 10.5, family: 'mono', weight: 700, color: C.red, ls: 1.1 });
  T(ctx, 'lw x1, 0(x2)  →  add x3, x1, x4', P.x + 40, P.y + 382, { size: 14, family: 'mono', weight: 600, color: '#f5f9fe' });
  K.pill(ctx, P.x + P.w - 40, P.y + 370, 'yükleme verisi MEM sonunda hazır → 1 bubble', C.amber, { align: 'right', size: 11 });

  // Sağ: forwarding unit şeması
  const R = { x: 964, y: 200, w: 576, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'İLERİ BESLEME BİRİMİ — 3:1 SEÇİCİLER', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.05 });
  // EX aşaması
  const ex = { x: R.x + 230, y: R.y + 130, w: 150, h: 110 };
  D.roundRect(ctx, ex.x, ex.y, ex.w, ex.h, 13); ctx.fillStyle = withAlpha(a, 0.14); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.8); ctx.lineWidth = 1.8; ctx.stroke();
  T(ctx, 'EX', ex.x + ex.w / 2, ex.y + 34, { size: 24, family: 'display', weight: 600, color: '#f5f9fe', align: 'center' });
  T(ctx, 'ALU + operand MUX', ex.x + ex.w / 2, ex.y + 60, { size: 10.5, family: 'mono', weight: 600, color: a, align: 'center' });
  // operand kaynakları
  const srcs = [['RegFile', R.x + 26, R.y + 70, b], ['EX/MEM', R.x + 26, R.y + 150, C.mint], ['MEM/WB', R.x + 26, R.y + 236, C.amber]];
  srcs.forEach(([nm, sx, sy, col]) => {
    D.roundRect(ctx, sx, sy, 112, 48, 10); ctx.fillStyle = withAlpha(col, 0.12); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.6); ctx.lineWidth = 1.4; ctx.stroke();
    T(ctx, nm, sx + 56, sy + 25, { size: 12, family: 'mono', weight: 700, color: col, align: 'center', baseline: 'middle' });
    const pts = [[sx + 112, sy + 24], [ex.x - 54, sy + 24], [ex.x - 54, ex.y + 52], [ex.x, ex.y + 52]];
    polyline(ctx, pts, { color: withAlpha(col, 0.5), lw: 2.2 });
    pulsesAlong(ctx, pts, clock, { count: 2, speed: 0.6, size: 3.6, color: col, tail: 0.04 });
  });
  // seçici
  D.roundRect(ctx, ex.x - 70, ex.y + 24, 40, 76, 7); ctx.fillStyle = 'rgba(10,17,34,0.95)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.65); ctx.lineWidth = 1.4; ctx.stroke();
  T(ctx, '3:1', ex.x - 50, ex.y + 62, { size: 11, family: 'mono', weight: 700, color: a, align: 'center', baseline: 'middle' });
  // forwarding unit
  D.roundRect(ctx, R.x + 230, R.y + 284, 150, 56, 11); ctx.fillStyle = withAlpha(C.red, 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(C.red, 0.55); ctx.lineWidth = 1.4; ctx.stroke();
  T(ctx, 'Forwarding Unit', R.x + 305, R.y + 306, { size: 12, family: 'display', weight: 600, color: '#f5f9fe', align: 'center' });
  T(ctx, 'rs eşleşmesi + RegWrite', R.x + 305, R.y + 324, { size: 9.5, family: 'mono', color: C.red, align: 'center' });
  D.arrow(ctx, R.x + 305, R.y + 284, R.x + 305, ex.y + 244, { color: withAlpha(C.red, 0.7), lw: 2, head: 8 });
  T(ctx, 'seçim sinyali', R.x + 316, R.y + 268, { size: 10, family: 'mono', weight: 600, color: C.red });
  T(ctx, 'Öncelik: EX/MEM (en yeni) > MEM/WB > RegFile', R.x + 22, R.y + 374, { size: 11.5, family: 'mono', weight: 600, color: C.dim });
  T(ctx, 'Kurallar: hedef x0 ise yönlendirme yok; yükleme EX/MEM’den beslenemez.', R.x + 22, R.y + 398, { size: 11, color: C.faint });
  void k2;

  // Alt kartlar
  const cards = [
    ['İLERİ BESLEME', 'EX/MEM · MEM/WB → EX', 'Sonuç yazmaç dosyasına yazılmadan ALU girişine yönlendirilir', C.mint, ep(u, 0.04, 0.16)],
    ['DURDURMA', 'yükleme-kullanma', 'Tehlike birimi PC ve IF/ID’yi dondurur, kabarcık ekler', C.amber, ep(u, 0.14, 0.3)],
    ['CPI', '1 + stall / komut', 'İleri besleme + 1 çevrim load-use cezası: RISC-V dengesi', a, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s3 — Dal Tehlikesi ve Tahmin
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Dal Tehlikesi ve Tahmin', 'Dal yönü kesinleşene kadar getirilen komutlar boşa gidebilir; tahmin edici yönü geçmişten öğrenir.');
  const k1 = ep(u, 0.03, 0.16), k2 = ep(u, 0.14, 0.32);
  // Sol: branch resolved in EX (taken)
  const P = { x: 60, y: 200, w: 890, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'ALINAN DAL EX’TE ÇÖZÜLÜR — 2 YANLIŞ KOMUT TEMİZLENİR', P.x + 22, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.05 });
  const rows = [
    { name: 'beq x1,x2,+16', color: C.amber, cells: [{ c: 0, label: 'IF' }, { c: 1, label: 'ID' }, { c: 2, label: 'EX ✓' }, { c: 3, label: 'dal alındı', color: C.mint }] },
    { name: 'yanlış yol 1', color: C.red, cells: [{ c: 1, label: 'IF', flush: true }, { c: 2, label: 'ID', flush: true }, { c: 3, label: '✗', flush: true }] },
    { name: 'yanlış yol 2', color: C.red, cells: [{ c: 2, label: 'IF', flush: true }, { c: 3, label: '✗', flush: true }] },
    { name: 'hedef komut', color: b, cells: [{ c: 3, label: 'IF' }, { c: 4, label: 'ID' }, { c: 5, label: 'EX' }, { c: 6, label: 'MEM' }, { c: 7, label: 'WB' }] },
  ];
  pipeGrid(ctx, P.x + 14, P.y + 82, 8, 96, 48, rows, { alpha: k1, color: a });
  // açıklama
  D.line(ctx, P.x + 22, P.y + 304, P.x + P.w - 22, P.y + 304, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  T(ctx, 'Dal koşulu EX’te hesaplanır: doğruysa PC = PC + ofset; o ana dek getirilen 2 komut iptal edilir.', P.x + 22, P.y + 330, { size: 12, color: C.dim });
  T(ctx, 'Ceza = 2 çevrim (ID’de çözülürse 1, tahmin yanlışsa 2). Tahmin doğruysa ceza 0.', P.x + 22, P.y + 354, { size: 12, color: C.faint });
  T(ctx, 'Dallar komutların ~%15’i, yanlış tahmin oranı %10, ceza 2 → CPI katkısı 0,03', P.x + 22, P.y + 382, { size: 12.5, family: 'mono', weight: 600, color: C.mint });

  // Sağ: 2-bit doyuran sayaç
  const R = { x: 974, y: 200, w: 566, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, '2 BİT DOYURAN SAYAÇ — DİNAMİK TAHMİN', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.05 });
  // sonuç dizisi: T,T,N,T,N,N,T,T,T,N ...
  const outcomes = [1, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1, 1];
  const step = Math.floor(clock * 0.75);
  let state = 1; // başlangıç: 01 zayıf alınmaz
  let correct = 0, total = 0;
  const hist = [];
  for (let i = 0; i <= (step % 24); i++) {
    const out = outcomes[i % outcomes.length];
    const pred = state >= 2 ? 1 : 0;
    const ok = pred === out;
    if (ok) correct++;
    total++;
    hist.push({ pred: pred === 1 ? 'T' : 'N', out: out ? 'T' : 'N', ok });
    if (out === 1) state = Math.min(3, state + 1); else state = Math.max(0, state - 1);
  }
  const predNext = state >= 2 ? 1 : 0;
  const stNames = ['SNT', 'WNT', 'WT', 'ST'];
  const stColors = [C.red, C.amber, b, C.mint];
  const nodeY = R.y + 142, nr = 30;
  const nodesX = [R.x + 90, R.x + 216, R.x + 342, R.x + 468];
  // T (alınan) üst yaylarda sağa; N (alınmayan) alt yaylarda sola
  for (let i = 0; i < 3; i++) {
    const tx1 = nodesX[i] + 20, ty1 = nodeY - nr + 6, tx2 = nodesX[i + 1] - 22, ty2 = nodeY - nr + 6;
    ctx.save(); ctx.strokeStyle = withAlpha(C.mint, 0.7); ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(tx1, ty1); ctx.quadraticCurveTo((tx1 + tx2) / 2, nodeY - nr - 30, tx2, ty2); ctx.stroke(); ctx.restore();
    D.arrow(ctx, (tx1 + tx2) / 2, nodeY - nr - 15, tx2, ty2, { color: withAlpha(C.mint, 0.9), lw: 2.2, head: 8 });
    T(ctx, 'T', (tx1 + tx2) / 2, nodeY - nr - 28, { size: 11.5, family: 'mono', weight: 700, color: C.mint, align: 'center' });
    const bx1 = nodesX[i + 1] - 20, by1 = nodeY + nr - 6, bx2 = nodesX[i] + 22, by2 = nodeY + nr - 6;
    ctx.save(); ctx.strokeStyle = withAlpha(C.red, 0.7); ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(bx1, by1); ctx.quadraticCurveTo((bx1 + bx2) / 2, nodeY + nr + 30, bx2, by2); ctx.stroke(); ctx.restore();
    D.arrow(ctx, (bx1 + bx2) / 2, nodeY + nr + 15, bx2, by2, { color: withAlpha(C.red, 0.9), lw: 2.2, head: 8 });
    T(ctx, 'N', (bx1 + bx2) / 2, nodeY + nr + 30, { size: 11.5, family: 'mono', weight: 700, color: C.red, align: 'center' });
  }
  // SNT'de N kendine döner (sol), ST'de T kendine döner (sağ)
  ctx.save(); ctx.strokeStyle = withAlpha(C.red, 0.65); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(nodesX[0] - nr - 8, nodeY, 13, Math.PI * 0.55, Math.PI * 1.45); ctx.stroke(); ctx.restore();
  D.arrow(ctx, nodesX[0] - nr - 16, nodeY - 11, nodesX[0] - nr + 2, nodeY - 14, { color: withAlpha(C.red, 0.8), lw: 2, head: 7 });
  T(ctx, 'N', nodesX[0] - nr - 16, nodeY - 26, { size: 10.5, family: 'mono', weight: 700, color: C.red, align: 'center' });
  ctx.save(); ctx.strokeStyle = withAlpha(C.mint, 0.65); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(nodesX[3] + nr + 8, nodeY, 13, Math.PI * 1.55, Math.PI * 0.45); ctx.stroke(); ctx.restore();
  D.arrow(ctx, nodesX[3] + nr + 16, nodeY + 11, nodesX[3] + nr - 2, nodeY + 14, { color: withAlpha(C.mint, 0.8), lw: 2, head: 7 });
  T(ctx, 'T', nodesX[3] + nr + 16, nodeY - 26, { size: 10.5, family: 'mono', weight: 700, color: C.mint, align: 'center' });
  // düğümler
  stNames.forEach((nm, i) => {
    const nx = nodesX[i];
    const on = i === state;
    D.circle(ctx, nx, nodeY, nr, { fill: on ? withAlpha(stColors[i], 0.3) : 'rgba(10,16,30,0.92)', stroke: withAlpha(on ? stColors[i] : C.dim, on ? 0.95 : 0.38), lw: on ? 3 : 1.4 });
    if (on) D.circle(ctx, nx, nodeY, nr + 8 + 2 * Math.sin(clock * 6), { stroke: withAlpha(stColors[i], 0.4), lw: 1.4 });
    T(ctx, nm, nx, nodeY - 4, { size: 15, family: 'mono', weight: 700, color: on ? '#fff' : C.dim, align: 'center' });
    T(ctx, i >= 2 ? 'Al' : 'Alma', nx, nodeY + 14, { size: 9.2, family: 'mono', weight: 600, color: on ? stColors[i] : C.faint, align: 'center' });
  });
  T(ctx, 'T: alınan dal → sağa · N: alınmayan dal → sola', R.x + 22, R.y + 238, { size: 11, family: 'mono', color: C.dim });
  T(ctx, `Sonraki tahmin: ${predNext ? 'ALINIR' : 'ALINMAZ'}  ·  doğruluk: ${correct}/${total} (%${Math.round(correct / Math.max(1, total) * 100)})`, R.x + 22, R.y + 268, { size: 13, family: 'mono', weight: 600, color: predNext ? C.mint : C.amber });
  meter(ctx, R.x + 22, R.y + 282, R.w - 44, 12, correct / Math.max(1, total), { color: C.mint });
  // sonuç geçmişi
  for (let i = 0; i < Math.min(12, hist.length); i++) {
    const h = hist[hist.length - 1 - i] || hist[0];
    const bx = R.x + 22 + (11 - i) * 43, by = R.y + 310;
    D.roundRect(ctx, bx, by, 36, 34, 6); ctx.fillStyle = withAlpha(h.ok ? C.mint : C.red, 0.14); ctx.fill(); ctx.strokeStyle = withAlpha(h.ok ? C.mint : C.red, 0.45); ctx.lineWidth = 1; ctx.stroke();
    T(ctx, `${h.pred}${h.out}`, bx + 18, by + 18, { size: 10, family: 'mono', weight: 700, color: h.ok ? C.mint : C.red, align: 'center', baseline: 'middle' });
  }
  T(ctx, 'iki bit: iki ardışık yanlışta yön değişir (ST: hep al, SNT: hiç alma)', R.x + 22, R.y + 392, { size: 10.5, family: 'mono', color: C.faint });
  void k2;

  // Alt kartlar
  const cards = [
    ['DAL TEHLİKESİ', 'kontrol bağımlılığı', 'Dal çözülmeden getirilen komutlar yanlış yoldadır; temizlenir', C.red, ep(u, 0.04, 0.16)],
    ['TAHMİN', 'statik / dinamik', 'Döngü dalları hep alınır; 2-bit sayaç geçmişten öğrenir', b, ep(u, 0.14, 0.3)],
    ['BTB', 'dal hedefi tamponu', 'Hedef adresi önbelleğinden önce sağlar; ceza 1 çevrime iner', C.mint, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s4 — Önbellek: Hızın Gizli Katmanı
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Önbellek: Hızın Gizli Katmanı', '32 baytlık satırlar, 8 küme, 2 yol: adres etiket, indeks ve ofsete bölünür.');
  const k1 = ep(u, 0.03, 0.16), k2 = ep(u, 0.14, 0.32);
  // Erişim dizisi (32 B satır, 8 küme, 2 yollu)
  const seq = [0x0000, 0x0004, 0x0020, 0x0040, 0x0008, 0x1000, 0x1020, 0x0024, 0x2000, 0x0000, 0x1008, 0x3000, 0x0040, 0x2004, 0x4020, 0x0000];
  const step = Math.floor(clock * 1.05) % seq.length;
  // önbellek durumunu simüle et (LRU: her küme 2 yol)
  const sets = Array.from({ length: 8 }, () => [{ valid: false, tag: 0, ls: 0 }, { valid: false, tag: 0, ls: 0 }]);
  let hits = 0, misses = 0;
  const trace = [];
  for (let i = 0; i <= step; i++) {
    const addr = seq[i];
    const index = (addr >> 5) & 7, tag = addr >> 8;
    const set = sets[index];
    let hit = -1;
    for (let w = 0; w < 2; w++) if (set[w].valid && set[w].tag === tag) hit = w;
    if (hit >= 0) { hits++; set[hit].ls = i; }
    else {
      misses++;
      const victim = !set[0].valid ? 0 : !set[1].valid ? 1 : (set[0].ls < set[1].ls ? 0 : 1);
      set[victim] = { valid: true, tag, ls: i };
      hit = -1;
    }
    trace.push({ addr, index, tag, hit: hit >= 0, way: hit });
  }
  const cur = trace[step];
  const addr = cur.addr;
  const index = cur.index, tag = cur.tag;
  const stamp = Math.floor(mod(clock * 1.05, 1) * 100) / 100;

  // Sol: önbellek tablosu
  const P = { x: 60, y: 200, w: 940, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, '2 YOLLU ÖNBELLEK — 8 KÜME × 32 BAYT SATIR', P.x + 22, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  // adres bölümleme
  const ax = P.x + 24, ay = P.y + 52, aw = P.w - 48;
  const parts = [['ETİKET (24 bit)', 0.62, C.violet, `0x${(addr >> 8).toString(16).toUpperCase().padStart(4, '0')}`], ['İNDEKS (3 bit)', 0.16, b, String(index)], ['OFSET (5 bit)', 0.22, C.amber, `0x${(addr & 31).toString(16).toUpperCase().padStart(2, '0')}`]];
  let px = ax;
  parts.forEach(([l, f, col, v]) => {
    const ww = f * aw;
    D.roundRect(ctx, px + 1, ay, ww - 2, 40, 7); ctx.fillStyle = withAlpha(col, 0.18); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.65); ctx.lineWidth = 1.3; ctx.stroke();
    T(ctx, l, px + 10, ay + 17, { size: 9.5, family: 'mono', weight: 600, color: col });
    T(ctx, v, px + ww - 10, ay + 31, { size: 12.5, family: 'mono', weight: 700, color: '#fff', align: 'right' });
    px += ww;
  });
  // tablo başlıkları
  const tx0 = P.x + 22, ty0 = P.y + 108, setW = 50, wayW = 250, rowH = 35;
  T(ctx, 'küme', tx0 + 18, ty0, { size: 10, family: 'mono', weight: 600, color: C.dim, align: 'center' });
  T(ctx, 'YOL 0 (etiket · geçerli)', tx0 + setW + wayW / 2, ty0, { size: 10, family: 'mono', weight: 600, color: b, align: 'center' });
  T(ctx, 'YOL 1 (etiket · geçerli)', tx0 + setW + wayW * 1.5 + 10, ty0, { size: 10, family: 'mono', weight: 600, color: C.mint, align: 'center' });
  for (let s = 0; s < 8; s++) {
    const yy = ty0 + 12 + s * rowH;
    const onSet = s === index;
    D.roundRect(ctx, tx0, yy, P.w - 44, rowH - 4, 7); ctx.fillStyle = onSet ? withAlpha(a, 0.12) : s % 2 ? 'rgba(255,255,255,0.02)' : 'transparent'; ctx.fill();
    if (onSet) { ctx.strokeStyle = withAlpha(a, 0.5); ctx.lineWidth = 1.2; ctx.stroke(); }
    T(ctx, String(s), tx0 + 18, yy + rowH / 2 - 1, { size: 12, family: 'mono', weight: 700, color: onSet ? '#fff' : C.dim, align: 'center', baseline: 'middle' });
    for (let w = 0; w < 2; w++) {
      const st = sets[s][w];
      const wx = tx0 + setW + w * (wayW + 6) + 4, wy = yy + 3, ww = wayW - 8;
      const hitHere = onSet && cur.way === w;
      D.roundRect(ctx, wx, wy, ww, rowH - 10, 6);
      ctx.fillStyle = st.valid ? withAlpha(hitHere ? C.mint : (w ? C.mint : b), hitHere ? 0.28 : 0.09) : 'rgba(255,255,255,0.025)'; ctx.fill();
      ctx.strokeStyle = hitHere ? withAlpha(C.mint, 0.9) : st.valid ? withAlpha(w ? C.mint : b, 0.35) : 'rgba(255,255,255,0.07)'; ctx.lineWidth = hitHere ? 1.6 : 1; ctx.stroke();
      T(ctx, st.valid ? `V=1  etiket=0x${st.tag.toString(16).toUpperCase()}` : 'V=0  —', wx + 10, wy + (rowH - 10) / 2 + 1, { size: 10.5, family: 'mono', weight: 600, color: st.valid ? (hitHere ? '#fff' : C.dim) : C.faint, baseline: 'middle' });
      if (hitHere) T(ctx, '✓ ISABET', wx + ww - 10, wy + (rowH - 10) / 2 + 1, { size: 10, family: 'mono', weight: 700, color: C.mint, align: 'right', baseline: 'middle' });
    }
  }
  // alt bilgi
  T(ctx, `adres = 0x${addr.toString(16).toUpperCase().padStart(4, '0')} · küme ${index} · etiket 0x${tag.toString(16).toUpperCase()} · ${cur.hit ? `İSABET (yol ${cur.way})` : 'ISKALAMA → satır yüklendi'}`, P.x + 22, P.y + P.h - 16, { size: 12, family: 'mono', weight: 600, color: cur.hit ? C.mint : C.amber });

  // Sağ: AMAT + sayaçlar
  const R = { x: 1024, y: 200, w: 516, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'İSABET / ISKALAMA VE AMAT', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.1 });
  // sayaçlar
  [['İSABET', hits, C.mint], ['ISKALAMA', misses, C.amber]].forEach(([l, v, col], i) => {
    const bx = R.x + 22 + i * 244, by = R.y + 50;
    D.roundRect(ctx, bx, by, 228, 74, 11); ctx.fillStyle = withAlpha(col, 0.09); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.4); ctx.lineWidth = 1.3; ctx.stroke();
    T(ctx, l, bx + 16, by + 26, { size: 10.5, family: 'mono', weight: 600, color: C.dim });
    T(ctx, String(v), bx + 16, by + 58, { size: 28, family: 'mono', weight: 600, color: col });
  });
  const hitRate = hits / Math.max(1, hits + misses);
  T(ctx, `isabet oranı: %${Math.round(hitRate * 100)} (${hits}/${hits + misses})`, R.x + 22, R.y + 152, { size: 12.5, family: 'mono', weight: 600, color: C.dim });
  meter(ctx, R.x + 22, R.y + 164, R.w - 44, 12, hitRate, { color: C.mint });
  // AMAT hesabı
  const amatHit = 1, missRate = 0.05, penalty = 50;
  const amat = amatHit + missRate * penalty;
  D.line(ctx, R.x + 22, R.y + 198, R.x + R.w - 22, R.y + 198, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  T(ctx, 'AMAT = t_isabet + m · t_ıskalama', R.x + 22, R.y + 230, { size: 15, family: 'mono', weight: 600, color: '#f5f9fe' });
  T(ctx, `= 1 + 0,05 × 50 = ${K.fmt(amat, 1)} çevrim`, R.x + 22, R.y + 260, { size: 15, family: 'mono', weight: 600, color: C.mint });
  // örnek satır
  D.roundRect(ctx, R.x + 22, R.y + 280, R.w - 44, 82, 11); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.075)'; ctx.lineWidth = 1; ctx.stroke();
  T(ctx, 'YERELLİK', R.x + 38, R.y + 304, { size: 10.5, family: 'mono', weight: 700, color: a, ls: 1.1 });
  T(ctx, 'Zamansal: az önce kullanılan veri yine gerekir', R.x + 38, R.y + 326, { size: 11, color: C.dim });
  T(ctx, 'Uzamsal: komşu adresler aynı 32 B satıra düşer', R.x + 38, R.y + 346, { size: 11, color: C.dim });
  T(ctx, '2 yollu küme ilişkisel: çakışmaları azaltır (%5 → %2)', R.x + 22, R.y + 388, { size: 11.5, family: 'mono', weight: 600, color: C.amber });
  void k1; void k2; void stamp;

  // Alt kartlar
  const cards = [
    ['SATIR', '32 bayt · 8 kelime', 'Uzamsal yerellik; adres = etiket | indeks | blok ofseti', a, ep(u, 0.04, 0.16)],
    ['İSABET ↔ ISKALAMA', '1–4 çevrim ↔ 50–100+', 'Önbellek, DDR gecikmesini programın çoğu erişiminden gizler', C.mint, ep(u, 0.14, 0.3)],
    ['AMAT', '1 + 0,05 × 50 = 3,5', 'İsabet süresi + ıskalama oranı × ıskalama cezası', C.amber, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s5 — Soft-Core SoC: Donanım + Yazılım
// ---------------------------------------------------------------------------
function scene5(E) {
  const { ctx, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Soft-Core SoC: Donanım + Yazılım', 'FPGA kumaşına kurulan işlemci, AXI/APB veri yoluyla bellek ve çevre birimlerine bağlanır.');
  const k1 = ep(u, 0.03, 0.16), k2 = ep(u, 0.14, 0.32);
  // Sol: SoC blok diyagramı
  const P = { x: 60, y: 200, w: 880, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'SOFT-CORE SoC — VERİ YOLU VE ADRES HARİTASI', P.x + 22, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  // işlemci
  const cpuX = P.x + 34, cpuY = P.y + 92, cpuW = 186, cpuH = 150;
  D.roundRect(ctx, cpuX, cpuY, cpuW, cpuH, 15); ctx.fillStyle = D.mix('#0b1122', a, 0.16); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.8); ctx.lineWidth = 1.8; ctx.stroke();
  T(ctx, 'RISC-V', cpuX + cpuW / 2, cpuY + 38, { size: 26, family: 'display', weight: 600, color: '#f5f9fe', align: 'center' });
  T(ctx, 'soft-core CPU', cpuX + cpuW / 2, cpuY + 62, { size: 11, family: 'mono', weight: 600, color: a, align: 'center' });
  T(ctx, 'PicoRV32 / VexRiscv', cpuX + cpuW / 2, cpuY + 88, { size: 10.2, family: 'mono', color: C.dim, align: 'center' });
  T(ctx, 'RV32I · AXI master', cpuX + cpuW / 2, cpuY + 112, { size: 10.2, family: 'mono', color: C.faint, align: 'center' });
  // veri yolu (interconnect)
  const busX = P.x + 268, busY = P.y + 134, busW = P.w - 300, busH = 62;
  D.roundRect(ctx, busX, busY, busW, busH, 14); ctx.fillStyle = withAlpha(b, 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.65); ctx.lineWidth = 1.8; ctx.stroke();
  T(ctx, 'AXI / APB / Wishbone  ·  adres çözücü', busX + busW / 2, busY + 26, { size: 13, family: 'mono', weight: 700, color: '#f5f9fe', align: 'center' });
  T(ctx, 'ortak veri yolu', busX + busW / 2, busY + 46, { size: 10.5, family: 'mono', color: b, align: 'center' });
  D.arrow(ctx, cpuX + cpuW, cpuY + 75, busX, busY + 31, { color: withAlpha(a, 0.7), lw: 2.4, head: 9 });
  // çevre birimleri
  const periph = [
    ['BRAM', '0x0000_0000', 'kod + veri', C.mint], ['UART', '0x1000_1000', 'terminal', C.amber], ['GPIO', '0x1000_0000', 'LED / anahtar', b],
    ['Timer', '0x1000_2000', 'kesme / gecikme', a], ['SPI', '0x1000_3000', 'ekran / sensör', C.pink],
  ];
  periph.forEach(([nm, addr, sub, col], i) => {
    const isTop = i < 3;
    const colIdx = isTop ? i : i - 3;
    const nTop = 3, nBot = 2;
    const bw = 150, bh = 78;
    const px = isTop ? busX + 12 + colIdx * ((busW - 24 - bw) / Math.max(1, nTop - 1)) : busX + 60 + colIdx * 300;
    const py = isTop ? P.y + 38 : P.y + 246;
    const activeTx = (Math.floor(clock * 0.7) % 5) === i;
    D.roundRect(ctx, px, py, bw, bh, 11);
    ctx.fillStyle = activeTx ? withAlpha(col, 0.22) : withAlpha(col, 0.07); ctx.fill();
    ctx.strokeStyle = withAlpha(col, activeTx ? 0.9 : 0.4); ctx.lineWidth = activeTx ? 2 : 1.3; ctx.stroke();
    T(ctx, nm, px + 14, py + 26, { size: 16, family: 'display', weight: 600, color: col });
    T(ctx, addr, px + 14, py + 46, { size: 10.2, family: 'mono', weight: 600, color: '#f4f8ff' });
    T(ctx, sub, px + 14, py + 64, { size: 9.8, family: 'mono', color: C.dim });
    // bağlantı
    const pts = isTop ? [[px + bw / 2, py + bh], [px + bw / 2, busY]] : [[px + bw / 2, busY + busH], [px + bw / 2, py]];
    polyline(ctx, pts, { color: withAlpha(col, activeTx ? 0.85 : 0.3), lw: activeTx ? 2.6 : 1.8 });
    if (activeTx) pulsesAlong(ctx, pts, clock, { count: 2, speed: 0.8, size: 3.6, color: col, tail: 0.04 });
    // etiket
    T(ctx, `işlem: ${nm}`, busX + busW / 2, busY + busH + 28, { size: 12, family: 'mono', weight: 600, color: col, align: 'center' });
  });
  T(ctx, 'Yazılım C ile yazılır, RISC-V derleyicisiyle derlenir; çevre birimine erişmek bellek yazmak gibidir.', P.x + 22, P.y + P.h - 16, { size: 11.5, color: C.dim });

  // Sağ: foto + yazılım akışı
  const R = { x: 964, y: 200, w: 576, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'DONANIM + YAZILIM BİRLİKTE TASARIM', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.1 });
  stagePhoto(E, 'img/history/nanofront.webp', R.x + 22, R.y + 44, R.w - 44, 148, { badge: 'GD32VF103 · RISC-V MCU', caption: 'Sipeed Longan Nano · Popolon · CC BY-SA 4.0', alpha: k2, alignY: 0.42 });
  // yazılım akışı
  const steps = [
    ['1', 'C kaynağı', 'led.c · main()'], ['2', 'Derle', 'riscv32-unknown-elf-gcc'], ['3', '.hex üret', 'objcopy -O verilog'], ['4', 'BRAM’e yükle', '$readmemh("fw.hex")'], ['5', 'JTAG debug', 'OpenOCD + GDB'],
  ];
  T(ctx, 'YAZILIM AKIŞI', R.x + 22, R.y + 216, { size: 10.5, family: 'mono', weight: 600, color: C.dim, ls: 1.1 });
  const curS = Math.floor(clock * 0.6) % steps.length;
  steps.forEach(([no, h, s], i) => {
    const on = i === curS, done = i < curS;
    const yy = R.y + 228 + i * 34;
    D.circle(ctx, R.x + 38, yy + 13, 12, { fill: on ? withAlpha(C.mint, 0.3) : done ? withAlpha(C.mint, 0.14) : 'rgba(255,255,255,0.04)', stroke: withAlpha(on || done ? C.mint : C.dim, on ? 0.9 : 0.35), lw: 1.3 });
    T(ctx, no, R.x + 38, yy + 14, { size: 11, family: 'mono', weight: 700, color: on ? '#fff' : C.dim, align: 'center', baseline: 'middle' });
    T(ctx, h, R.x + 60, yy + 13, { size: 12.5, family: 'mono', weight: 600, color: on ? '#fff' : done ? C.mint : C.dim });
    T(ctx, s, R.x + 178, yy + 13, { size: 10.5, family: 'mono', color: on ? C.mint : C.faint });
    if (on) D.glowDot(ctx, R.x + 38, yy + 13, 3, C.mint, 10, 1);
  });
  T(ctx, 'C değişikliği Verilog’a dokunmadan yeni çevre birimini sürer.', R.x + 22, R.y + 410, { size: 11, color: C.faint });
  void k1;

  // Alt kartlar
  const cards = [
    ['SOFT-CORE', 'FPGA’da işlemci', 'PicoRV32, VexRiscv, MicroBlaze: LUT ve FF’lerden kurulur', a, ep(u, 0.04, 0.16)],
    ['VERİ YOLU', 'AXI / APB / Wishbone', 'Adres haritası çevre birimini seçer; işlemci için bellek', b, ep(u, 0.14, 0.3)],
    ['EŞ TASARIM', 'C ↔ Verilog', 'Hızlandırıcı ve yazılım aynı kartta birlikte sınanır', C.mint, ep(u, 0.28, 0.44)],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

export function renderCh11(E) {
  const s = E.sc ?? E.sceneIndex ?? 0;
  if (s === 0) scene1(E); else if (s === 1) scene2(E); else if (s === 2) scene3(E); else if (s === 3) scene4(E); else scene5(E);
}
