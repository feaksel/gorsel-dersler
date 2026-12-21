// Bölüm 02 — Doğrusal Blok Kodlar (5 sahne)
import * as D from '../engine/draw.js';
import { bitRow, bitCell, drawMatrix, flowDots, clamp, withAlpha, roundRect, text, TAU, mod, pulse } from '../engine/code-vis.js';

const { appear } = D;

// (5,2) örnek kod: G = [I₂ | P], P = [[1,1,0],[0,1,1]]
const G52 = [[1, 0, 1, 1, 0], [0, 1, 0, 1, 1]];
const H52 = [[1, 0, 1, 0, 0], [1, 1, 0, 1, 0], [0, 1, 0, 0, 1]];
const CW52 = [[0, 0, 0, 0, 0], [1, 0, 1, 1, 0], [0, 1, 0, 1, 1], [1, 1, 1, 0, 1]];

// ---------- Sahne 1: GF(2) ----------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('GF(2): İki Elemanlı Dünya', 'Toplama XOR, çarpma AND: bitler iki elemanlı bir cisimde vektör olur.');
  const am = '#fbbf24', ro = '#fb7185';
  // Sol: doğruluk tablosu
  const L = { x: 52, y: 170, w: 650, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'GF(2) İŞLEMLERİ — 2 ELEMAN, 4 DURUM', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.3 });
  const idx = Math.floor((t * 0.55) % 4);
  const combos = [[0, 0], [0, 1], [1, 0], [1, 1]];
  // başlıklar
  const colX = [L.x + 84, L.x + 172, L.x + 310, L.x + 448];
  ['a', 'b', 'a ⊕ b (XOR)', 'a · b (AND)'].forEach((lb, i) => text(ctx, lb, colX[i], L.y + 74, { size: 11.4, family: 'mono', weight: 600, color: i < 2 ? 'rgba(214,228,246,0.62)' : (i === 2 ? a : am), align: 'center' }));
  combos.forEach(([x1, y1], r) => {
    const y = L.y + 104 + r * 62;
    const on = r === idx;
    D.roundRect(ctx, L.x + 30, y - 10, L.w - 60, 52, 11);
    ctx.fillStyle = on ? withAlpha(a, 0.1) : 'rgba(255,255,255,0.02)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(a, 0.42) : 'rgba(255,255,255,0.06)'; ctx.lineWidth = on ? 1.3 : 1; ctx.stroke();
    bitCell(ctx, colX[0] - 17, y, 34, 34, x1, { color: a, size: 16, glow: on ? 10 : 4, r: 8 });
    bitCell(ctx, colX[1] - 17, y, 34, 34, y1, { color: b, size: 16, glow: on ? 10 : 4, r: 8 });
    bitCell(ctx, colX[2] - 17, y, 34, 34, x1 ^ y1, { color: a, size: 16, glow: on ? 12 : 4, r: 8, fill: on ? withAlpha(a, 0.2) : null });
    bitCell(ctx, colX[3] - 17, y, 34, 34, x1 & y1, { color: am, size: 16, glow: on ? 12 : 4, r: 8, fill: on ? withAlpha(am, 0.2) : null });
  });
  // özellik kartları
  const pgY = L.y + 366;
  D.line(ctx, L.x + 24, pgY, L.x + L.w - 24, pgY, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  const props = [
    ['a ⊕ a = 0', 'Her eleman kendinin tersi: karakteristik 2', a],
    ['a ⊕ 0 = a', '0 toplamsal birim; 1 çarpımsal birim', b],
    ['a · (b ⊕ c) = ab ⊕ ac', 'Dağılma → doğrusal kodların cebiri', am],
  ];
  props.forEach(([k, d, c], i) => {
    const y = pgY + 32 + i * 56;
    D.circle(ctx, L.x + 44, y - 4, 5, { fill: c });
    text(ctx, k, L.x + 62, y, { size: 15.4, family: 'mono', weight: 600, color: '#f4f8fd' });
    text(ctx, d, L.x + 62, y + 21, { size: 11.8, family: 'body', color: 'rgba(214,228,246,0.64)' });
  });

  // Sağ: ağırlık ve Hamming uzaklığı
  const R = { x: 724, y: 170, w: 824, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'HAMMING AĞIRLIĞI VE UZAKLIĞI', R.x + 24, R.y + 32, { size: 11.2, family: 'mono', weight: 600, color: b, ls: 1.3 });
  const xRow = [1, 0, 1, 1, 0], yRow = [0, 1, 1, 0, 0];
  const diff = xRow.map((v, i) => v ^ yRow[i]);
  const scan = Math.floor((t * 2.2) % 5);
  const cell = 56, gap = 12;
  text(ctx, 'x = 10110', R.x + 40, R.y + 84, { size: 12.6, family: 'mono', weight: 600, color: a });
  text(ctx, 'w(x) = 1 sayısı = 3', R.x + R.w - 40, R.y + 84, { size: 12.4, family: 'mono', weight: 600, color: a, align: 'right' });
  bitRow(ctx, R.x + 110, R.y + 100, xRow, { cell, gap, color: a, size: 24, r: 12, active: scan, activeColor: '#fff', glow: 8 });
  text(ctx, 'y = 01100', R.x + 40, R.y + 202, { size: 12.6, family: 'mono', weight: 600, color: b });
  text(ctx, 'w(y) = 2', R.x + R.w - 40, R.y + 202, { size: 12.4, family: 'mono', weight: 600, color: b, align: 'right' });
  bitRow(ctx, R.x + 110, R.y + 218, yRow, { cell, gap, color: b, size: 24, r: 12, active: scan, activeColor: '#fff', glow: 8 });
  // x⊕y
  const dy0 = R.y + 322;
  text(ctx, 'x ⊕ y = fark vektörü', R.x + 40, dy0 - 18, { size: 12.2, family: 'mono', weight: 600, color: am });
  const diffCells = bitRow(ctx, R.x + 110, dy0, diff, { cell, gap, color: am, size: 24, r: 12, active: scan, activeColor: '#fff', glow: 10, fill: withAlpha(am, 0.12) });
  diff.forEach((v, i) => { if (v) { ctx.save(); ctx.strokeStyle = withAlpha(am, 0.9); ctx.lineWidth = 2; D.roundRect(ctx, diffCells[i].left - 3, diffCells[i].top - 3, cell + 6, cell + 6, 14); ctx.stroke(); ctx.restore(); } });
  text(ctx, 'd(x, y) = w(x ⊕ y) = 3', R.x + R.w - 40, dy0 + 30, { size: 18, family: 'display', weight: 600, color: '#f4f8fd', align: 'right' });
  // alt: grafik
  const gy = R.y + 426;
  D.roundRect(ctx, R.x + 24, gy, R.w - 48, 118, 14); ctx.fillStyle = withAlpha(b, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.22); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'UZAKLIK = KAÇ KONUMDA FARKLI?', R.x + 40, gy + 26, { size: 10.4, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const barX = R.x + 40, barY = gy + 48, barW = R.w - 80, seg = barW / 5;
  for (let i = 0; i < 5; i++) {
    const on = i === scan;
    D.roundRect(ctx, barX + i * seg + 3, barY, seg - 6, 26, 8);
    ctx.fillStyle = diff[i] ? withAlpha(am, on ? 0.95 : 0.55) : (on ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.06)'); ctx.fill();
    text(ctx, String(i + 1), barX + i * seg + seg / 2, barY + 17, { size: 10.4, family: 'mono', weight: 600, color: diff[i] ? '#1c1304' : 'rgba(214,228,246,0.5)', align: 'center', baseline: 'middle' });
  }
  text(ctx, '3 konum farklı → d = 3. Hamming uzaklığı, hata düzeltmenin geometrisidir.', R.x + 40, gy + 98, { size: 12, family: 'body', color: 'rgba(214,228,246,0.72)' });
  flowDots(ctx, (s) => [R.x + 110 + s * (cell + gap) * 4, gy - 10], t, { count: 3, speed: 0.22, color: am, r: 2.2, alpha: 0.6 });
}

// ---------- Sahne 2: Alt Uzay Olarak Kod ----------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Doğrusal Kod: Bir Alt Uzay', 'k bitlik mesaj, k×n üretici matrisle n bitlik kod kelimesine eşlenir; 2ᵏ kelime bir alt uzay kurar.');
  const am = '#fbbf24', vi = '#a78bfa';
  // sol: kodlayıcı animasyonu
  const L = { x: 52, y: 170, w: 716, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'SİSTEMLİ KODLAYICI — (5,2) ÖRNEK', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.3 });
  const msgIdx = Math.floor((t * 0.42) % 4);
  const msg = CW52[msgIdx].slice(0, 2);
  const cw = CW52[msgIdx];
  // mesaj
  text(ctx, 'm (k = 2)', L.x + 56, L.y + 86, { size: 11.6, family: 'mono', color: 'rgba(214,228,246,0.62)' });
  bitRow(ctx, L.x + 56, L.y + 98, msg, { cell: 48, gap: 10, color: a, size: 22, r: 11, glow: 10 });
  text(ctx, '×', L.x + 196, L.y + 130, { size: 30, family: 'display', weight: 500, color: 'rgba(214,228,246,0.6)', align: 'center' });
  // G matrisi
  drawMatrix(ctx, L.x + 236, L.y + 88, G52, { cell: 34, gap: 6, color: a, size: 18, bracket: true, alpha: 0.98 });
  const cwX = L.x + 470;
  text(ctx, '= c = m·G (n = 5)', cwX - 42, L.y + 86, { size: 11.6, family: 'mono', color: 'rgba(214,228,246,0.62)' });
  bitRow(ctx, cwX, L.y + 98, cw, { cell: 40, gap: 7, color: am, size: 19, r: 9, glow: 10 });
  text(ctx, 'sistemli biçim: ilk 2 bit mesajın aynısı', L.x + 236, L.y + 206, { size: 11.8, family: 'body', color: 'rgba(214,228,246,0.66)' });
  // G vurgu
  const gx = L.x + 236, gy = L.y + 88, mCell = 34, mGap = 6;
  ctx.save(); ctx.strokeStyle = withAlpha(am, 0.65); ctx.lineWidth = 2;
  D.roundRect(ctx, gx - 4, gy - 4, gx + 2 * (mCell + mGap) - mGap + 8, 2 * (mCell + mGap) - mGap + 8, 8); ctx.stroke();
  D.roundRect(ctx, gx + 2 * (mCell + mGap) - 4, gy - 4, 3 * (mCell + mGap) - mGap + 8, 2 * (mCell + mGap) - mGap + 8, 8); ctx.stroke();
  ctx.restore();
  text(ctx, 'I₂', gx + (2 * (mCell + mGap)) / 2 - 3, gy - 12, { size: 10.6, family: 'mono', weight: 600, color: am, align: 'center' });
  text(ctx, 'P (2×3)', gx + 2 * (mCell + mGap) + (3 * (mCell + mGap)) / 2 - 4, gy - 12, { size: 10.6, family: 'mono', weight: 600, color: am, align: 'center' });
  // tüm kod kelimeleri tablosu
  const tbY = L.y + 250;
  text(ctx, '2ᵏ = 4 KOD KELİMESİ — TAMAMI BİR ALT UZAY', L.x + 24, tbY, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.15 });
  CW52.forEach((c, i) => {
    const y = tbY + 24 + i * 62;
    const on = i === msgIdx;
    D.roundRect(ctx, L.x + 24, y, L.w - 48, 50, 12);
    ctx.fillStyle = on ? withAlpha(a, 0.1) : 'rgba(255,255,255,0.025)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(a, 0.5) : 'rgba(255,255,255,0.06)'; ctx.lineWidth = on ? 1.4 : 1; ctx.stroke();
    text(ctx, `m = ${c.slice(0, 2).join('')}`, L.x + 42, y + 30, { size: 13.4, family: 'mono', weight: 600, color: on ? a : 'rgba(214,228,246,0.72)' });
    text(ctx, '→', L.x + 144, y + 30, { size: 15, family: 'mono', color: 'rgba(214,228,246,0.45)' });
    bitRow(ctx, L.x + 176, y + 7, c, { cell: 34, gap: 6, color: on ? am : 'rgba(214,228,246,0.62)', size: 15, r: 7, glow: on ? 8 : 0 });
    const w = c.reduce((p, q) => p + q, 0);
    text(ctx, `ağırlık ${w}`, L.x + L.w - 42, y + 30, { size: 11.4, family: 'mono', weight: 600, color: w === 0 ? 'rgba(214,228,246,0.42)' : (on ? a : 'rgba(214,228,246,0.62)'), align: 'right' });
  });
  text(ctx, '4 kelimenin herhangi ikisinin XOR’u yine listede: 10110 ⊕ 01011 = 11101 ✓', L.x + 24, L.y + 540, { size: 11.8, family: 'mono', color: withAlpha(a, 0.85) });

  // sağ: alt uzay geometrisi
  const R = { x: 792, y: 170, w: 756, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'ALT UZAY DÜZLEMİ — KAPALI VE DOĞRUSAL', R.x + 24, R.y + 32, { size: 11.2, family: 'mono', weight: 600, color: vi, ls: 1.25 });
  const O = { x: R.x + 176, y: R.y + 436 };
  const g1 = { x: 236, y: -58 }, g2 = { x: 132, y: 104 }; // iki üretici vektör görüntüsü
  const P0 = O, P1 = { x: O.x + g1.x, y: O.y + g1.y }, P2 = { x: O.x + g2.x, y: O.y + g2.y }, P3 = { x: O.x + g1.x + g2.x, y: O.y + g1.y + g2.y };
  // paralelkenar
  ctx.save(); ctx.beginPath(); ctx.moveTo(P0.x, P0.y); ctx.lineTo(P1.x, P1.y); ctx.lineTo(P3.x, P3.y); ctx.lineTo(P2.x, P2.y); ctx.closePath();
  const pg = ctx.createLinearGradient(P0.x, P0.y, P3.x, P3.y); pg.addColorStop(0, withAlpha(vi, 0.2)); pg.addColorStop(1, withAlpha(b, 0.1)); ctx.fillStyle = pg; ctx.fill();
  ctx.strokeStyle = withAlpha(vi, 0.5); ctx.lineWidth = 1.6; ctx.setLineDash([7, 6]); ctx.stroke(); ctx.restore();
  // üretici oklar
  D.arrow(ctx, P0.x, P0.y, P1.x, P1.y, { color: a, lw: 2.4, head: 11 });
  D.arrow(ctx, P0.x, P0.y, P2.x, P2.y, { color: b, lw: 2.4, head: 11 });
  text(ctx, 'g₁ = 10110', P1.x - 6, P1.y - 16, { size: 11.4, family: 'mono', weight: 600, color: a, align: 'center' });
  text(ctx, 'g₂ = 01011', P2.x + 18, P2.y + 24, { size: 11.4, family: 'mono', weight: 600, color: b });
  // köşe noktaları
  [{ p: P0, l: '00000', c: 'rgba(214,228,246,0.66)' }, { p: P1, l: '10110', c: a }, { p: P2, l: '01011', c: b }, { p: P3, l: '11101', c: am }].forEach((n, i) => {
    const pul = 0.5 + 0.5 * Math.sin(t * 1.8 + i * 1.1);
    D.glowDot(ctx, n.p.x, n.p.y, 7 + pul * 1.5, n.c, 16, 0.95);
    D.circle(ctx, n.p.x, n.p.y, 11, { fill: 'rgba(8,15,27,0.95)', stroke: withAlpha(n.c, 0.85), lw: 1.8 });
    text(ctx, n.l, n.p.x, n.p.y + 30, { size: 11.6, family: 'mono', weight: 600, color: n.c, align: 'center' });
  });
  // m·g₁ ⊕ g₂ örneği: 10110 ⊕ 01011 = 11101 akışı P1→P3 ve P2→P3
  flowDots(ctx, (s) => [P1.x + (P3.x - P1.x) * s, P1.y + (P3.y - P1.y) * s], t, { count: 3, speed: 0.3, color: am, r: 2.6 });
  flowDots(ctx, (s) => [P2.x + (P3.x - P2.x) * s, P2.y + (P3.y - P2.y) * s], t, { count: 3, speed: 0.3, color: am, r: 2.6, offset: 0.3 });
  // sağ alt bilgi
  const bx = R.x + 430, by = R.y + 84;
  D.roundRect(ctx, bx, by, 286, 146, 14); ctx.fillStyle = withAlpha(vi, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(vi, 0.25); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'NEDEN DOĞRUSAL?', bx + 16, by + 26, { size: 10.2, family: 'mono', weight: 600, color: withAlpha(vi, 0.9), ls: 1.1 });
  D.paragraph(ctx, 'C, GF(2)ⁿ uzayının k boyutlu bir alt uzayıdır: |C| = 2ᵏ. İki kod kelimesinin XOR’u yine alt uzayda kalır. Bu yüzden 2ᵏ kelimeyi tek tek saklamak yerine k×n matrisle üretmek yeterlidir.', bx + 16, by + 48, 254, { size: 11.6, family: 'body', weight: 500, color: 'rgba(214,228,246,0.74)', lh: 1.48, maxLines: 6 });
  // matris çarpımı pulse: G → c
  for (let i = 0; i < 2; i++) {
    flowDots(ctx, (s) => [L.x + 236 + s * 190, L.y + 120 + i * 40], t, { count: 2, speed: 0.35, color: am, r: 2.2, offset: i * 0.4 });
  }
}

// ---------- Sahne 3: Sendrom ----------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Sendrom: Hatanın Parmak İzi', 's = r·Hᵀ = e·Hᵀ: alıcı hatayı değil, H sütunlarının toplamını görür. Sütunlar adres gibidir.');
  const am = '#fbbf24', ro = '#fb7185', vi = '#a78bfa';
  // sol: H matrisi ve sendrom
  const L = { x: 52, y: 170, w: 820, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, '(5,2) KODU — H PARİTE DENETİM MATRİSİ (3×5)', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.25 });
  // hata konumu 0..5 döngüsü (0 = hata yok)
  const errPos = Math.floor((t * 0.38) % 6); // 0..5; 1..5 hatayı konumu
  const base = [1, 0, 1, 1, 0];
  const rx = base.slice(); if (errPos >= 1) rx[errPos - 1] ^= 1;
  const syn = [0, 1, 2].map((ri) => H52[ri].reduce((s, v, ci) => s ^ (v & rx[ci]), 0));
  const synVal = syn[0] + 2 * syn[1] + 4 * syn[2];
  const mX = L.x + 96, mY = L.y + 78;
  const hl = [];
  if (errPos >= 1) for (let ri = 0; ri < 3; ri++) if (H52[ri][errPos - 1]) hl.push([ri, errPos - 1]);
  drawMatrix(ctx, mX, mY, H52, {
    cell: 46, gap: 10, color: b, hlCells: hl, hlColor: am,
    rowLabels: ['s₁', 's₂', 's₄'], colLabels: ['1', '2', '3', '4', '5'], labelSize: 12.5,
    activeCol: errPos >= 1 ? errPos - 1 : -1, rowLabelW: 40, colLabelH: 22, size: 20,
  });
  // matris yanı: sütun adresleri
  text(ctx, 'Hᵀ =', mX - 32, mY - 32, { size: 12, family: 'mono', color: 'rgba(214,228,246,0.6)' });
  text(ctx, '3 satır = 3 denklem · 5 sütun = 5 bit konumu', mX, mY + 182, { size: 11.4, family: 'body', color: 'rgba(214,228,246,0.62)' });
  // alınan vektör ve hata vektörü
  const rxY = L.y + 326;
  text(ctx, 'Alınan r = c ⊕ e', L.x + 44, rxY - 16, { size: 11.4, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.62)' });
  const errSet = new Set(errPos >= 1 ? [errPos - 1] : []);
  bitRow(ctx, L.x + 44, rxY, rx, { cell: 40, gap: 8, color: b, error: errSet, size: 18, r: 9, glow: 8 });
  text(ctx, `e: ${errPos >= 1 ? `konum ${errPos}’te 1` : 'hata yok (00000)'}`, L.x + 44 + 5 * 48 + 20, rxY + 26, { size: 12.4, family: 'mono', weight: 600, color: errPos >= 1 ? ro : a });
  // sendrom birikimi
  const syX = L.x + 600, syY = L.y + 86;
  D.roundRect(ctx, syX, syY, 190, 190, 14); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = withAlpha(am, 0.3); ctx.lineWidth = 1.2; ctx.stroke();
  text(ctx, 'SENDROM s', syX + 18, syY + 28, { size: 11, family: 'mono', weight: 600, color: am, ls: 1.1 });
  syn.forEach((v, i) => bitCell(ctx, syX + 24 + i * 46, syY + 48, 38, 38, v, { color: am, glow: v ? 12 : 3, size: 18, r: 9, fill: v ? withAlpha(am, 0.22) : null }));
  text(ctx, ['s₁', 's₂', 's₄'][0], syX + 43, syY + 104, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.55)', align: 'center' });
  text(ctx, ['s₁', 's₂', 's₄'][1], syX + 89, syY + 104, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.55)', align: 'center' });
  text(ctx, ['s₁', 's₂', 's₄'][2], syX + 135, syY + 104, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.55)', align: 'center' });
  text(ctx, `s = ${syn.join('')}₂ = ${synVal}`, syX + 95, syY + 136, { size: 15.4, family: 'mono', weight: 600, color: '#f4f8fd', align: 'center' });
  text(ctx, errPos >= 1 ? `H sütun ${errPos} = ${H52.map((r) => r[errPos - 1]).join('')}₂` : 's = 000₂', syX + 95, syY + 164, { size: 11.4, family: 'mono', weight: 600, color: errPos >= 1 ? am : a, align: 'center' });
  // alt: düzeltme sonucu
  const fixY = L.y + 452;
  D.line(ctx, L.x + 44, fixY - 18, L.x + L.w - 44, fixY - 18, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  text(ctx, 'HATA KONUMU → DÜZELT', L.x + 44, fixY + 4, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const corrected = rx.slice(); if (errPos >= 1) corrected[errPos - 1] ^= 1;
  bitRow(ctx, L.x + 44, fixY + 20, corrected, { cell: 40, gap: 8, color: a, hl: new Set([2, 3, 4].filter((i) => i < 5)), size: 18, r: 9, glow: 6 });
  text(ctx, errPos >= 1 ? `sütun ${errPos} → ${errPos}. bit çevrildi → geçerli kod kelimesi ✓` : 'sendrom sıfır → kelime geçerli (ya da sezilemeyen bir kod kelimesi kadar hata)', L.x + 44, fixY + 92, { size: 12.4, family: 'body', weight: 500, color: errPos >= 1 ? a : 'rgba(214,228,246,0.68)' });
  // sağ: sendrom tablosu
  const R = { x: 896, y: 170, w: 652, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'SENDROM TABLOSU — H SÜTUNLARI', R.x + 24, R.y + 32, { size: 11.2, family: 'mono', weight: 600, color: vi, ls: 1.25 });
  const cols = Array.from({ length: 5 }, (_, ci) => H52.map((r) => r[ci]));
  cols.forEach((col, ci) => {
    const x = R.x + 28 + ci * 120, y = R.y + 66;
    const on = errPos === ci + 1;
    D.roundRect(ctx, x, y, 106, 138, 12); ctx.fillStyle = on ? withAlpha(am, 0.14) : 'rgba(255,255,255,0.025)'; ctx.fill(); ctx.strokeStyle = on ? withAlpha(am, 0.65) : 'rgba(255,255,255,0.07)'; ctx.lineWidth = on ? 1.8 : 1; ctx.stroke();
    text(ctx, `konum ${ci + 1}`, x + 53, y + 22, { size: 10.8, family: 'mono', weight: 600, color: on ? am : 'rgba(214,228,246,0.65)', align: 'center' });
    col.forEach((v, ri) => bitCell(ctx, x + 22, y + 34 + ri * 30, 26, 26, v, { color: on ? am : b, size: 13, r: 6, glow: on && v ? 8 : 0 }));
    text(ctx, `s = ${col.join('')}`, x + 56, y + 52, { size: 10.4, family: 'mono', weight: 600, color: on ? '#f4f8fd' : 'rgba(214,228,246,0.7)' });
    text(ctx, `sütun ${ci + 1}`, x + 56, y + 116, { size: 9.6, family: 'mono', color: 'rgba(214,228,246,0.45)' });
  });
  text(ctx, 'Sıfır olmayan 5 farklı sendrom · 5 konumun her birini tek başına tanır', R.x + 24, R.y + 236, { size: 12, family: 'mono', color: withAlpha(a, 0.86) });
  // sezilemeyen durum kutusu
  const nx = R.x + 24, ny = R.y + 266;
  D.roundRect(ctx, nx, ny, R.w - 48, 100, 14); ctx.fillStyle = withAlpha(ro, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(ro, 0.28); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'NE ZAMAN SEZİLMEZ?', nx + 18, ny + 26, { size: 10.4, family: 'mono', weight: 600, color: withAlpha(ro, 0.9), ls: 1.1 });
  D.paragraph(ctx, 'Sendrom s = 0 ise ya hata yoktur ya da hata deseni bir kod kelimesinin ta kendisidir (e ∈ C). Böyle hatalar geçerli başka bir kelimeye götürür ve sezilmez.', nx + 18, ny + 48, R.w - 84, { size: 11.8, family: 'body', weight: 500, color: 'rgba(214,228,246,0.74)', lh: 1.46, maxLines: 3 });
  // formül kutusu
  D.roundRect(ctx, R.x + 24, R.y + 388, R.w - 48, 158, 14); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'NEDEN ÇALIŞIR?', R.x + 42, R.y + 414, { size: 10.4, family: 'mono', weight: 600, color: b, ls: 1.1 });
  text(ctx, 'r = c ⊕ e   ve   c·Hᵀ = 0', R.x + 42, R.y + 444, { size: 16.4, family: 'mono', weight: 600, color: '#f4f8fd' });
  text(ctx, '⇒  s = r·Hᵀ = c·Hᵀ ⊕ e·Hᵀ = e·Hᵀ', R.x + 42, R.y + 474, { size: 16.4, family: 'mono', weight: 600, color: a });
  text(ctx, 'Sendrom yalnızca hataya bağlıdır: kod kelimesi c denklemin dışında kalır.', R.x + 42, R.y + 508, { size: 12.2, family: 'body', color: 'rgba(214,228,246,0.68)' });
  flowDots(ctx, (s) => [L.x + 560 + s * 60, L.y + 180 + Math.sin(s * Math.PI) * 10], t, { count: 2, speed: 0.3, color: am, r: 2.2, alpha: 0.6 });
}

// ---------- Sahne 4: Minimum Mesafe ve Küre Paketleme ----------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Minimum Mesafe ve Küre Paketleme', 'd_min = 3 → t = 1 hata düzelt, 2 hata sez. Küreler üst üste binemez; Hamming(7,4) boşluğu tam doldurur.');
  const am = '#fbbf24', ro = '#fb7185', vi = '#a78bfa';
  // sol: kod uzayında küreler
  const L = { x: 52, y: 170, w: 730, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'KOD KELİMELERİ VE HAMMING KÜRELERİ (t = 1)', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.22 });
  // (5,2) kod: 4 merkez
  const centers = [
    { x: L.x + 140, y: L.y + 150, l: '00000', c: 'rgba(214,228,246,0.7)' },
    { x: L.x + 440, y: L.y + 122, l: '10110', c: a },
    { x: L.x + 300, y: L.y + 380, l: '01011', c: b },
    { x: L.x + 592, y: L.y + 330, l: '11101', c: am },
  ];
  const rad = 86;
  centers.forEach((c, i) => {
    // küre (yörünge + iç noktalar)
    const rot = t * 0.25 + i;
    D.circle(ctx, c.x, c.y, rad, { fill: withAlpha(c.c, 0.055), stroke: withAlpha(c.c, 0.5), lw: 1.8, dash: [5, 5] });
    for (let k = 0; k < 5; k++) {
      const ang = rot + k * (TAU / 5);
      D.circle(ctx, c.x + Math.cos(ang) * rad * 0.62, c.y + Math.sin(ang) * rad * 0.62, 3.6, { fill: withAlpha(c.c, 0.55) });
    }
    D.glowDot(ctx, c.x, c.y, 7.5, c.c, 16, 0.95);
    D.circle(ctx, c.x, c.y, 11, { fill: 'rgba(8,15,27,0.95)', stroke: withAlpha(c.c, 0.9), lw: 1.8 });
    text(ctx, c.l, c.x, c.y + rad + 22, { size: 11.6, family: 'mono', weight: 600, color: c.c, align: 'center' });
  });
  // hata vektörü çatışması: bir kod kelimesinden diğerine uçuş
  const flyPath = (s) => [centers[1].x + (centers[2].x - centers[1].x) * s, centers[1].y + (centers[2].y - centers[1].y) * s - Math.sin(Math.PI * s) * 60];
  for (let k = 0; k < 3; k++) {
    const s = mod(t * 0.22 + k / 3, 1);
    const [px, py] = flyPath(s);
    D.glowDot(ctx, px, py, 4.2, ro, 12, 0.85 * Math.min(1, s * 8, (1 - s) * 8));
  }
  text(ctx, 'd(c₁, c₂) = 3: iki küre arasında 1 bit’lik güvenli bölge kalır (2 bit hata sezilir)', L.x + 24, L.y + 530, { size: 12.4, family: 'body', weight: 500, color: 'rgba(214,228,246,0.74)' });
  // sağ: küre paketleme sınırı ve Hamming(7,4)
  const R = { x: 806, y: 170, w: 742, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'KÜRE PAKETLEME SINIRI VE KUSURSUZ KOD', R.x + 24, R.y + 32, { size: 11.2, family: 'mono', weight: 600, color: vi, ls: 1.2 });
  text(ctx, '2ᵏ · Σᵢ₌₀ᵗ C(n, i)  ≤  2ⁿ', R.x + 24, R.y + 76, { size: 22, family: 'mono', weight: 600, color: '#f4f8fd' });
  text(ctx, 't = ⌊(d−1)/2⌋  ·  sezilen hata: u = d − 1', R.x + R.w - 24, R.y + 74, { size: 12, family: 'mono', color: 'rgba(214,228,246,0.65)', align: 'right' });
  // 128 hücreli dünya: 16 küme × 8
  const gx0 = R.x + 28, gy0 = R.y + 112, cell = 39, gap = 4;
  const filled = Math.floor(clamp(t * 0.25, 0, 1) * 128);
  for (let blk = 0; blk < 16; blk++) {
    const bx = gx0 + (blk % 4) * (2 * cell + 14 + 10);
    const by = gy0 + Math.floor(blk / 4) * 78;
    for (let k = 0; k < 8; k++) {
      const cx = bx + (k % 2) * (cell + gap), cy = by + Math.floor(k / 2) * (cell * 0.55 + gap);
      const idx = blk * 8 + k;
      const lit = idx < filled;
      const col = blk % 2 === 0 ? a : b;
      D.roundRect(ctx, cx, cy, cell - 4, cell * 0.55 - 3, 4);
      ctx.fillStyle = lit ? withAlpha(k === 0 ? vi : col, k === 0 ? 0.85 : 0.35) : 'rgba(255,255,255,0.04)';
      ctx.fill();
      ctx.strokeStyle = k === 0 ? withAlpha(vi, 0.8) : 'rgba(255,255,255,0.07)'; ctx.lineWidth = k === 0 ? 1.4 : 0.8;
      if (k === 0) ctx.stroke();
      if (idx >= 120 && idx < 128) { ctx.fillStyle = withAlpha(am, lit ? 0.8 : 0.2); ctx.fill(); }
    }
  }
  text(ctx, '16 kod kelimesi × (1 + 7) = 16 × 8 = 128 = 2⁷', R.x + 28, R.y + 450, { size: 15.6, family: 'mono', weight: 600, color: a });
  text(ctx, 'Her küre 1 merkez + 7 tek-bit komşusu · 128 olası 7 bitlik kelimenin tamamı dolu → kusursuz kod', R.x + 28, R.y + 476, { size: 11.8, family: 'body', color: 'rgba(214,228,246,0.68)' });
  const info = [
    ['d_min = 3', 't = 1 düzelt · 2 sez', a],
    ['d_min = 4', 't = 1 düzelt · 3 sez (SECDED)', am],
    ['d_min = 5', 't = 2 düzelt · 4 sez', b],
  ];
  info.forEach(([k, v, c], i) => {
    const x = R.x + 28 + i * 230, y = R.y + 504;
    D.roundRect(ctx, x, y, 218, 48, 10); ctx.fillStyle = withAlpha(c, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.28); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, k, x + 12, y + 20, { size: 12, family: 'mono', weight: 600, color: c });
    text(ctx, v, x + 12, y + 38, { size: 10.6, family: 'body', color: 'rgba(214,228,246,0.68)' });
  });
  flowDots(ctx, (s) => [L.x + 60 + s * (L.w - 120), L.y + 492], t, { count: 4, speed: 0.16, color: am, r: 2.2, alpha: 0.45 });
}

// ---------- Sahne 5: Denk Matris Cebiri ----------
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Denk Matris Cebiri: G ve H', 'Sistemli G = [Iₖ | P], H = [Pᵀ | Iₙ₋ₖ] ve G·Hᵀ = 0. Minimum mesafe, H’nin en küçük bağımlı sütun kümesidir.');
  const am = '#fbbf24', ro = '#fb7185', vi = '#a78bfa';
  // Sol: G, H, G H^T = 0
  const L = { x: 52, y: 170, w: 764, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'ÜRETİCİ G (2×5) VE DENETİM H (3×5)', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.25 });
  const pulseG = 0.5 + 0.5 * Math.sin(t * 1.6);
  // G
  text(ctx, 'G = [ I₂ | P ]', L.x + 34, L.y + 82, { size: 14, family: 'mono', weight: 600, color: a });
  drawMatrix(ctx, L.x + 34, L.y + 100, G52, { cell: 38, gap: 7, color: a, size: 19, hlCells: [[0, 0], [1, 1]], hlColor: withAlpha(am, 0.6 + 0.4 * pulseG), bracket: true });
  // H
  text(ctx, 'H = [ Pᵀ | I₃ ]', L.x + 380, L.y + 82, { size: 14, family: 'mono', weight: 600, color: b });
  drawMatrix(ctx, L.x + 380, L.y + 100, H52, { cell: 38, gap: 7, color: b, size: 19, hlCells: [[0, 2], [1, 3], [2, 4]], hlColor: withAlpha(vi, 0.6 + 0.4 * pulseG), bracket: true });
  // P ve P^T vurguları
  ctx.save(); ctx.strokeStyle = withAlpha(am, 0.55); ctx.lineWidth = 1.6;
  D.roundRect(ctx, L.x + 34 + 2 * 45 - 5, L.y + 96, 3 * 45 - 7 + 10, 2 * 45 - 7 + 8, 8); ctx.stroke();
  D.roundRect(ctx, L.x + 380 - 5, L.y + 96, 2 * 45 - 7 + 10, 3 * 45 - 7 + 8, 8); ctx.stroke();
  ctx.restore();
  text(ctx, 'P', L.x + 34 + 2 * 45 + 45, L.y + 96 + 6, { size: 10.6, family: 'mono', weight: 600, color: am, align: 'center' });
  text(ctx, 'Pᵀ', L.x + 380 + 45, L.y + 96 + 6, { size: 10.6, family: 'mono', weight: 600, color: am, align: 'center' });
  // G H^T = 0 kutusu
  const ky = L.y + 238;
  D.roundRect(ctx, L.x + 34, ky, L.w - 68, 88, 14); ctx.fillStyle = withAlpha(a, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.26); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'DİKLEŞME:  G · Hᵀ = 0  (2×3 sıfır matrisi)', L.x + 54, ky + 32, { size: 15.4, family: 'mono', weight: 600, color: '#f4f8fd' });
  // canlı 2×3 sıfır matrisi
  flowDots(ctx, (s) => [L.x + 54 + s * 160, ky + 58], t, { count: 3, speed: 0.4, color: a, r: 2.2, alpha: 0.6 });
  text(ctx, 'Her kod kelimesi c = m·G için c·Hᵀ = m·(G·Hᵀ) = 0 ✓', L.x + 260, ky + 60, { size: 13, family: 'mono', weight: 500, color: withAlpha(a, 0.9) });
  // alt: nasıl dokunduğu
  const steps = [
    ['1', 'P üretici matrisin parite bloğu', 'k×(n−k) boyutunda, denetim bitlerini üretir'],
    ['2', 'H = [Pᵀ | Iₙ₋ₖ]', 'Hᵀ sütunları n konumun sendrom imzasıdır'],
    ['3', 'Sistemli kazanç', 'İlk k bit mesaj olduğu gibi koddadır; kalan n−k bit denetimdir'],
  ];
  steps.forEach(([no, k, d], i) => {
    const y = L.y + 350 + i * 70;
    D.circle(ctx, L.x + 58, y + 10, 15, { fill: withAlpha(a, 0.15), stroke: withAlpha(a, 0.55), lw: 1.3 });
    text(ctx, no, L.x + 58, y + 11, { size: 12, family: 'mono', weight: 700, color: a, align: 'center', baseline: 'middle' });
    text(ctx, k, L.x + 86, y, { size: 13.6, family: 'display', weight: 600, color: '#f4f8fd' });
    text(ctx, d, L.x + 86, y + 22, { size: 11.8, family: 'body', color: 'rgba(214,228,246,0.66)' });
  });

  // Sağ: H sütun bağımlılığı → minimum mesafe
  const R = { x: 840, y: 170, w: 708, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'H SÜTUNLARI VE MİNİMUM MESAFE', R.x + 24, R.y + 32, { size: 11.2, family: 'mono', weight: 600, color: vi, ls: 1.25 });
  // döngüsel bağımlı kümeler
  const deps = [
    { set: [0, 2, 3], label: 'c₁ ⊕ c₃ ⊕ c₄ = 0', cw: '10110', w: 3, c: a },
    { set: [1, 3, 4], label: 'c₂ ⊕ c₄ ⊕ c₅ = 0', cw: '01011', w: 3, c: b },
    { set: [0, 1, 2, 4], label: 'c₁ ⊕ c₂ ⊕ c₃ ⊕ c₅ = 0', cw: '11101', w: 4, c: am },
    { set: [], label: 'Bağımsız sütunlar · s = 0', cw: '00000', w: 0, c: 'rgba(214,228,246,0.6)' },
  ];
  const depIdx = Math.floor((t * 0.3) % deps.length);
  const dep = deps[depIdx];
  const colX0 = R.x + 52, colGap = 118;
  for (let ci = 0; ci < 5; ci++) {
    const cx = colX0 + ci * colGap + 28, cy = R.y + 106;
    const on = dep.set.includes(ci);
    D.roundRect(ctx, cx - 34, cy, 74, 150, 13);
    ctx.fillStyle = on ? withAlpha(dep.c, 0.16) : 'rgba(255,255,255,0.025)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(dep.c, 0.7) : 'rgba(255,255,255,0.07)'; ctx.lineWidth = on ? 1.8 : 1; ctx.stroke();
    text(ctx, `c${ci + 1}`, cx, cy + 22, { size: 11.8, family: 'mono', weight: 600, color: on ? dep.c : 'rgba(214,228,246,0.65)', align: 'center' });
    for (let ri = 0; ri < 3; ri++) bitCell(ctx, cx - 15, cy + 36 + ri * 34, 30, 30, H52[ri][ci], { color: on ? dep.c : b, size: 14, r: 7, glow: on && H52[ri][ci] ? 8 : 0 });
    if (ci < 4) text(ctx, '⊕', cx + 42, cy + 76, { size: 18, family: 'mono', color: 'rgba(214,228,246,0.4)', align: 'center' });
  }
  // XOR toplam kutusu
  const sx = R.x + 54, sy = R.y + 286;
  D.roundRect(ctx, sx, sy, R.w - 108, 76, 14); ctx.fillStyle = withAlpha(dep.c, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(dep.c, 0.32); ctx.lineWidth = 1.2; ctx.stroke();
  text(ctx, dep.label, sx + 20, sy + 32, { size: 17, family: 'mono', weight: 600, color: dep.set.length ? '#f4f8fd' : 'rgba(214,228,246,0.6)' });
  text(ctx, dep.set.length ? `→ ${dep.set.length} sütun birleşti → ağırlık ${dep.w} kod kelimesi ${dep.cw}` : '→ hiçbir sütun toplamı sıfır değil', sx + 20, sy + 58, { size: 12.6, family: 'mono', weight: 600, color: dep.c });
  // alt açıklama
  const ex = R.x + 24, ey = R.y + 392;
  D.roundRect(ctx, ex, ey, R.w - 48, 152, 14); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'd_min = EN KÜÇÜK BAĞIMLI SÜTUN KÜMESİ', ex + 18, ey + 28, { size: 10.6, family: 'mono', weight: 600, color: vi, ls: 1.05 });
  D.paragraph(ctx, 'Bir kod kelimesinin ağırlığı, Hᵀ’de toplamı sıfır veren sütun kümesinin boyutudur. Bu yüzden minimum mesafe, doğrusal bağımlı en küçük sütun kümesiyle bulunur.', ex + 18, ey + 52, R.w - 84, { size: 12.4, family: 'body', weight: 500, color: 'rgba(214,228,246,0.74)', lh: 1.48, maxLines: 4 });
  text(ctx, 'Bu örnekte en küçük bağımlı küme 3 sütun → d_min = 3', ex + 18, ey + 136, { size: 13, family: 'mono', weight: 600, color: a });
  flowDots(ctx, (s) => [R.x + 60 + s * (R.w - 120), R.y + 378], t, { count: 4, speed: 0.2, color: vi, r: 2.2, alpha: 0.5 });
}

export function renderCh02(E) {
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else if (E.sceneIndex === 3) scene4(E);
  else scene5(E);
}
