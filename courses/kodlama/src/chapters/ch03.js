// Bölüm 03 — Hamming ve Sendrom Çözme (4 sahne)
import * as D from '../engine/draw.js';
import { bitRow, bitCell, drawMatrix, flowDots, clamp, withAlpha, roundRect, text, TAU, mod, pulse } from '../engine/code-vis.js';
import { hamming74Encode, hamming74Decode, hamming84Encode, hamming84Decode, hamming74Syndrome } from '../labs/cores/hamming.js';

const { appear } = D;
const P = '#5ad7e8', V = '#a78bfa', AM = '#fbbf24', RO = '#fb7185';

function chip(ctx, x, y, label, color, alpha = 1) {
  ctx.save(); ctx.globalAlpha *= alpha;
  D.roundRect(ctx, x, y, 150, 28, 8); ctx.fillStyle = withAlpha(color, 0.12); ctx.fill(); ctx.strokeStyle = withAlpha(color, 0.4); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, label, x + 75, y + 18, { size: 11, family: 'mono', weight: 600, color, align: 'center' });
  ctx.restore();
}

// ---------- Sahne 1: Hamming ve Durup Kalan Makine ----------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Richard Hamming ve Durup Kalan Makine', '1947: “Makine hatayı seziyorsa neden yerini bulup düzeltemiyor?” 1950 makalesi: Hamming kodu.');
  // Sol: hikâye + arşiv
  const L = { x: 52, y: 170, w: 540, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'BELL LABORATUVARLARI — RÖLELİ MAKİNE · ERKEN HESAP ÇAĞI', L.x + 24, L.y + 32, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.2 });
  // arşiv fotoğrafı
  D.photoCard(ctx, 'img/history/eniac.webp', L.x + 24, L.y + 52, L.w - 48, 250, {
    accent: a, t, badge: 'ARŞİV · 1940’lar', caption: 'ENIAC başında Glen Beck ve Betty Snyder (Foto: Wikimedia Commons · ABD Ordusu/PD)',
  });
  // zaman çizgisi
  const tl = [
    ['1947', 'Röleli makine hata bulunca tüm işi durdurup kartları yeniden okuyordu.', AM],
    ['1947–48', 'Hamming sordu: sezebilen makine neden yerini de bulup düzeltemiyor?', b],
    ['1950', '“Error Detecting and Error Correcting Codes”, BSTJ — Hamming(7,4) doğdu.', a],
  ];
  tl.forEach(([yr, txt, c], i) => {
    const y = L.y + 330 + i * 76;
    D.circle(ctx, L.x + 44, y + 8, 5.5, { fill: c });
    if (i < 2) D.line(ctx, L.x + 44, y + 14, L.x + 44, y + 70, { color: 'rgba(255,255,255,0.12)', lw: 1.4 });
    text(ctx, yr, L.x + 64, y + 4, { size: 12.4, family: 'mono', weight: 600, color: c });
    D.paragraph(ctx, txt, L.x + 64, y + 24, L.w - 100, { size: 12, family: 'body', weight: 500, color: 'rgba(216,229,245,0.74)', lh: 1.4, maxLines: 2 });
  });

  // Orta: makine paneli, bit hatası ve durma
  const C = { x: 616, y: 170, w: 480, h: 574 };
  D.panel(ctx, C.x, C.y, C.w, C.h, { fill: 'rgba(8,15,27,0.78)', stroke: withAlpha(RO, 0.25), r: 20 });
  text(ctx, 'SEZ → DUR!  vs  SEZ → BUL → DÜZELT', C.x + 24, C.y + 32, { size: 11, family: 'mono', weight: 600, color: AM, ls: 1.1 });
  // 7 bitlik kart
  const bits = [0, 1, 1, 0, 0, 1, 1];
  const errI = Math.floor((t * 0.55) % 7);
  const rx = bits.slice(); rx[errI] ^= 1;
  const y = C.y + 72;
  text(ctx, 'Veri kartı — 7 bitlik kelime', C.x + 24, y, { size: 11.6, family: 'mono', color: 'rgba(214,228,246,0.62)' });
  bitRow(ctx, C.x + 56, y + 12, bits, { cell: 44, gap: 8, color: a, size: 20, r: 10, glow: 6 });
  text(ctx, 'Makineye giren (1 bit bozuldu)', C.x + 24, y + 86, { size: 11.6, family: 'mono', color: 'rgba(214,228,246,0.62)' });
  bitRow(ctx, C.x + 56, y + 98, rx, { cell: 44, gap: 8, color: b, error: new Set([errI]), size: 20, r: 10, glow: 10 });
  // durma alarmı
  const stateA = u < 0.3;
  D.roundRect(ctx, C.x + 24, C.y + 258, C.w - 48, 112, 14);
  ctx.fillStyle = stateA ? withAlpha(RO, 0.1) : withAlpha(a, 0.08); ctx.fill();
  ctx.strokeStyle = stateA ? withAlpha(RO, 0.45) : withAlpha(a, 0.35); ctx.lineWidth = 1.4; ctx.stroke();
  text(ctx, stateA ? 'DURUM: HATA SEZİLDİ → MAKİNE DURUR' : 'DURUM: SENDROM ADRESİ → HATA DÜZELTİLİR', C.x + 40, C.y + 284, { size: 11.4, family: 'mono', weight: 600, color: stateA ? RO : a, ls: 0.8 });
  const syn = hamming74Syndrome(rx);
  text(ctx, stateA ? 'Hamming: “Neden sadece duruyoruz?”' : `Hesapla: s = ${syn.s1}${syn.s2}${syn.s4} = ${syn.value} → ${syn.value}. bit bozuk`, C.x + 40, C.y + 318, { size: 13.4, family: 'display', weight: 600, color: '#f4f8fd' });
  text(ctx, stateA ? 'Bütün iş durur, kart baştan okunur; vakit ve güvenilirlik kaybı.' : 'İkili adres doğrudan hatayı gösterir; yeniden gönderim gerekmez.', C.x + 40, C.y + 344, { size: 11.4, family: 'body', color: 'rgba(214,228,246,0.66)' });
  // ikili arama mantığı
  const qy = C.y + 400;
  text(ctx, 'FİKİR: HATAYI İKİLİ ADRESLE BUL', C.x + 24, qy, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const rows = [
    ['LSB = 1?', [1, 3, 5, 7], syn.s1, P],
    ['2. bit = 1?', [2, 3, 6, 7], syn.s2, V],
    ['4. bit = 1?', [4, 5, 6, 7], syn.s4, AM],
  ];
  rows.forEach(([lb, pos, v, c], i) => {
    const yy = qy + 22 + i * 40;
    D.roundRect(ctx, C.x + 24, yy, C.w - 48, 34, 9); ctx.fillStyle = withAlpha(c, 0.06 + (v ? 0.1 : 0)); ctx.fill(); ctx.strokeStyle = withAlpha(c, v ? 0.5 : 0.15); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, lb, C.x + 40, yy + 22, { size: 11.6, family: 'mono', weight: 600, color: c });
    text(ctx, `konum ${pos.join(', ')}`, C.x + 162, yy + 22, { size: 11.2, family: 'mono', color: 'rgba(214,228,246,0.66)' });
    text(ctx, v ? 'evet → 1' : 'hayır → 0', C.x + C.w - 40, yy + 22, { size: 11.6, family: 'mono', weight: 600, color: v ? c : 'rgba(214,228,246,0.5)', align: 'right' });
  });

  // Sağ: 7 konumun ikili adresi
  const R = { x: 1120, y: 170, w: 428, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'HER KONUMUN İKİLİ ADRESİ', R.x + 24, R.y + 32, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const colsH = [[1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
  colsH.forEach((col, ci) => {
    const y = R.y + 56 + ci * 48;
    const on = ci === errI;
    const val = col[0] + 2 * col[1] + 4 * col[2];
    D.roundRect(ctx, R.x + 24, y, R.w - 48, 40, 10); ctx.fillStyle = on ? withAlpha(AM, 0.14) : 'rgba(255,255,255,0.025)'; ctx.fill(); ctx.strokeStyle = on ? withAlpha(AM, 0.6) : 'rgba(255,255,255,0.06)'; ctx.lineWidth = on ? 1.5 : 1; ctx.stroke();
    text(ctx, `konum ${ci + 1}`, R.x + 38, y + 25, { size: 11.6, family: 'mono', weight: 600, color: on ? AM : 'rgba(214,228,246,0.72)' });
    col.forEach((v, k) => bitCell(ctx, R.x + 166 + k * 34, y + 7, 26, 26, v, { color: on ? AM : [P, V, AM][k], size: 13, r: 6, glow: on && v ? 8 : 0 }));
    text(ctx, `= ${val}`, R.x + R.w - 40, y + 26, { size: 12.4, family: 'mono', weight: 600, color: on ? AM : 'rgba(214,228,246,0.68)', align: 'right' });
  });
  text(ctx, 'Sütunlar = 1..7’nin ikili yazımı (s₁ en az anlamlı bit)', R.x + 24, R.y + 408, { size: 11.4, family: 'body', color: 'rgba(214,228,246,0.64)' });
  D.roundRect(ctx, R.x + 24, R.y + 428, R.w - 48, 116, 14); ctx.fillStyle = withAlpha(a, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.24); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'KUSURSUZ KOD', R.x + 40, R.y + 452, { size: 10.2, family: 'mono', weight: 600, color: a, ls: 1.1 });
  D.paragraph(ctx, '8 sendrom olasılığı (000 = hata yok + 7 tek hata) 8 farklı duruma birebir oturur. 2³ = 8 olduğu için kod kusursuzdur.', R.x + 40, R.y + 474, R.w - 80, { size: 11.6, family: 'body', weight: 500, color: 'rgba(214,228,246,0.74)', lh: 1.45, maxLines: 4 });
  flowDots(ctx, (s) => [C.x + 56 + s * (7 * 52 - 8), C.y + 88 + Math.sin(s * 4 + t) * 2], t, { count: 3, speed: 0.2, color: AM, r: 2.2, alpha: 0.5 });
}

// ---------- Sahne 2: Hamming(7,4) Kodlayıcı ----------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Hamming(7,4) Kodlayıcı', '4 veri biti + 3 denetim biti → 7 bit. Denetim bitleri 1, 2 ve 4 numaralı (ikinin kuvveti) konumlara yerleşir.');
  const data = [1, 0, 1, 1];
  const cw = hamming74Encode(data); // [0,1,1,0,0,1,1]
  const eqs = [
    { name: 'p₁', pos: 1, c: P, taps: [2, 4, 6], expr: 'd₁ ⊕ d₂ ⊕ d₄ = 1 ⊕ 0 ⊕ 1 = 0', val: cw[0] },
    { name: 'p₂', pos: 2, c: V, taps: [2, 5, 6], expr: 'd₁ ⊕ d₃ ⊕ d₄ = 1 ⊕ 1 ⊕ 1 = 1', val: cw[1] },
    { name: 'p₄', pos: 4, c: AM, taps: [3, 4, 5, 6], expr: 'd₂ ⊕ d₃ ⊕ d₄ = 0 ⊕ 1 ⊕ 1 = 0', val: cw[3] },
  ];
  // Sol: kodlama paneli
  const L = { x: 52, y: 170, w: 950, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'SİSTEMLİ HAMMING(7,4) — KODLAYICI', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.3 });
  // üst: veri bitleri
  const dY = L.y + 82;
  text(ctx, 'GİRİŞ MESAJI  m = 1011', L.x + 40, dY, { size: 12, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.66)' });
  const dCells = bitRow(ctx, L.x + 40, dY + 16, data, { cell: 56, gap: 22, color: a, size: 24, r: 12, glow: 10 });
  ['d₁', 'd₂', 'd₃', 'd₄'].forEach((l, i) => text(ctx, l, dCells[i].x, dY + 94, { size: 12, family: 'mono', weight: 600, color: a, align: 'center' }));
  // denklemler (sağ üst)
  const eqX = L.x + 430, eqY = L.y + 72;
  const act = Math.floor((t * 0.55) % 3);
  eqs.forEach((eq, i) => {
    const y = eqY + i * 48;
    const on = i === act;
    D.roundRect(ctx, eqX, y, 476, 38, 10); ctx.fillStyle = on ? withAlpha(eq.c, 0.13) : 'rgba(255,255,255,0.025)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(eq.c, 0.55) : 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1; ctx.stroke();
    text(ctx, eq.name, eqX + 14, y + 24, { size: 13, family: 'mono', weight: 700, color: eq.c });
    text(ctx, eq.expr, eqX + 48, y + 24, { size: 12, family: 'mono', weight: 500, color: on ? '#f5f9ff' : 'rgba(214,228,246,0.72)' });
    bitCell(ctx, eqX + 436, y + 6, 26, 26, eq.val, { color: eq.c, size: 14, r: 6, glow: on ? 10 : 3, fill: withAlpha(eq.c, 0.2) });
  });
  // bağlantılar: veri sütunu → denklem (aktif olan)
  if (eqs[act]) {
    const dCells2 = dCells;
    const activeTaps = eqs[act].taps.map((tp) => dCells2[tp - 2] || dCells2[0]);
    const baseX = dCells2[0]; // konumsal olarak 4 veri hücresi
    const targets = [dCells2[0], dCells2[1], dCells2[2], dCells2[3]];
    eqs[act].taps.forEach((tp) => {
      const di = tp === 2 ? 0 : tp === 4 ? 1 : tp === 5 ? 2 : tp === 6 ? 3 : 0;
      const from = dCells[di];
      ctx.save(); ctx.strokeStyle = withAlpha(eqs[act].c, 0.4); ctx.lineWidth = 1.6; ctx.setLineDash([4, 5]);
      ctx.beginPath(); ctx.moveTo(from.x, from.y + 28); ctx.bezierCurveTo(from.x, from.y + 120, eqX - 30, eqY + 40, eqX - 4, eqY + 40); ctx.stroke(); ctx.restore();
    });
  }
  // alt: 7 bitlik kod kelimesi ve konum adresleri
  const cY = L.y + 268;
  text(ctx, 'KOD KELİMESİ  c = (p₁, p₂, d₁, p₄, d₂, d₃, d₄)', L.x + 40, cY, { size: 12, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.66)' });
  const labels = ['P1', 'P2', 'D1', 'P4', 'D2', 'D3', 'D4'];
  const pcols = [P, V, a, AM, a, a, a];
  const cwCells = bitRow(ctx, L.x + 56, cY + 18, cw, { cell: 64, gap: 28, color: a, size: 28, r: 14, glow: 8 });
  cw.forEach((bitV, i) => {
    const cc = cwCells[i];
    const isP = [0, 1, 3].includes(i);
    // renkli çerçeve
    ctx.save(); ctx.strokeStyle = withAlpha(pcols[i], isP ? 0.85 : 0.35); ctx.lineWidth = isP ? 2.4 : 1.4;
    D.roundRect(ctx, cc.left - 4, cc.top - 4, 64 + 8, 64 + 8, 16); ctx.stroke(); ctx.restore();
    text(ctx, labels[i], cc.x, cY + 116, { size: 12.4, family: 'mono', weight: 700, color: pcols[i], align: 'center' });
    text(ctx, `konum ${i + 1}`, cc.x, cY + 134, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'center' });
    const bin = (i + 1).toString(2).padStart(3, '0');
    text(ctx, bin, cc.x, cY + 152, { size: 10.4, family: 'mono', weight: 600, color: withAlpha(pcols[i], 0.75), align: 'center' });
    if (isP) {
      // parite denetim yayları (gövdeden denetime akan noktalar)
      const eqIdx = i === 0 ? 0 : i === 1 ? 1 : 2;
      const on = eqIdx === act;
      const cues = eqs[eqIdx].taps;
      cues.forEach((tp) => {
        const dIndex = tp === 2 ? 0 : tp === 4 ? 1 : tp === 5 ? 2 : tp === 6 ? 3 : 0;
        const from = dCells[dIndex];
        if (on) {
          ctx.save(); ctx.strokeStyle = withAlpha(pcols[i], 0.22); ctx.lineWidth = 1.2;
          const midX = (from.x + cc.x) / 2, midY = Math.min(from.y, cc.top) - 36 - (Math.abs(tp - 4)) * 3;
          ctx.beginPath(); ctx.moveTo(from.x, from.y + 28); ctx.quadraticCurveTo(midX, midY, cc.x, cc.top - 4); ctx.stroke(); ctx.restore();
          flowDots(ctx, (s) => [from.x + (cc.x - from.x) * s, (1 - s) * (1 - s) * (from.y + 28) + 2 * (1 - s) * s * midY + s * s * (cc.top - 4)], t, { count: 2, speed: 0.5, color: pcols[i], r: 2.4 });
        }
      });
    }
  });
  // alt not
  D.roundRect(ctx, L.x + 40, L.y + 470, L.w - 80, 74, 14); ctx.fillStyle = withAlpha(a, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.22); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'Kural: 2ʲ numaralı konumlar (1, 2, 4) denetimdir; her denetim, adresinde o bit set olan konumları çift yapar.', L.x + 58, L.y + 498, { size: 12.6, family: 'mono', weight: 600, color: '#f4f8fd' });
  text(ctx, 'R = 4/7 ≈ 0,571 · d_min = 3 · 16 kod kelimesi · 1 hata düzeltir, 2 hata sezer', L.x + 58, L.y + 524, { size: 12.2, family: 'mono', color: withAlpha(a, 0.85) });

  // Sağ: konum–denetim tablosu
  const R = { x: 1020, y: 170, w: 528, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'KONUM ADRESİ → DENETİM ÜYELİĞİ', R.x + 24, R.y + 32, { size: 11.2, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const scanPos = Math.floor((t * 1.1) % 7);
  // başlıklar
  text(ctx, 'konum', R.x + 34, R.y + 76, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.55)' });
  ['s₁', 's₂', 's₄'].forEach((lb, i) => text(ctx, lb, R.x + 190 + i * 62, R.y + 76, { size: 11, family: 'mono', weight: 600, color: [P, V, AM][i], align: 'center' }));
  text(ctx, 'rol', R.x + R.w - 36, R.y + 76, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.55)', align: 'right' });
  const membership = [[1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
  membership.forEach((m, ci) => {
    const y = R.y + 88 + ci * 56;
    const on = ci === scanPos;
    D.roundRect(ctx, R.x + 24, y, R.w - 48, 46, 10);
    ctx.fillStyle = on ? withAlpha(a, 0.1) : 'rgba(255,255,255,0.025)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(a, 0.45) : 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1; ctx.stroke();
    text(ctx, `${ci + 1}`, R.x + 46, y + 28, { size: 14, family: 'mono', weight: 700, color: on ? a : 'rgba(214,228,246,0.72)' });
    text(ctx, (ci + 1).toString(2).padStart(3, '0'), R.x + 112, y + 28, { size: 12.4, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.72)' });
    m.forEach((v, k) => bitCell(ctx, R.x + 176 + k * 62, y + 10, 26, 26, v, { color: [P, V, AM][k], size: 13, r: 6, glow: on && v ? 8 : 0, fill: v ? withAlpha([P, V, AM][k], on ? 0.28 : 0.12) : null }));
    const role = [0, 1, 3].includes(ci) ? ['P1', 'P2', '', 'P4'][ci] || 'denetim' : 'veri';
    text(ctx, role, R.x + R.w - 36, y + 28, { size: 11, family: 'mono', weight: 600, color: [0, 1, 3].includes(ci) ? [P, V, AM][[0, 1, 3].indexOf(ci)] : 'rgba(214,228,246,0.6)', align: 'right' });
  });
  text(ctx, 'Bir konum, hangi parite denetimlerinde 1 görünüyorsa o denetimlere katılır. Böylece her hata tek bir 3 bitlik sendrom bırakır.', R.x + 24, R.y + 508, { size: 11.6, family: 'body', color: 'rgba(214,228,246,0.64)' });
  text(ctx, '16 × (1 + 7) = 128 = 2⁷ → kusursuz', R.x + R.w - 24, R.y + 540, { size: 13, family: 'mono', weight: 600, color: a, align: 'right' });
  flowDots(ctx, (s) => [L.x + 56 + s * (7 * 92 - 28), cY + 98], t, { count: 4, speed: 0.16, color: AM, r: 2.4, alpha: 0.55 });
}

// ---------- Sahne 3: Sendromla Tek Bit Düzeltme ----------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Sendromla Tek Bit Düzeltme', 'Gönderilen 0110011, alınan 0110111: sendrom 101₂ = 5 → 5. bit bozuk. Çevir, 1011 mesajını oku.');
  // Döngü: hata konumu 1..7 + hata yok
  const cycle = Math.floor((t * 0.36) % 8);
  const errPos = cycle === 7 ? 0 : cycle + 1;
  const sent = [0, 1, 1, 0, 0, 1, 1];
  const rx = sent.slice(); if (errPos) rx[errPos - 1] ^= 1;
  const syn = hamming74Syndrome(rx);
  const corrected = rx.slice(); if (syn.value) corrected[syn.value - 1] ^= 1;
  const dataOut = [corrected[2], corrected[4], corrected[5], corrected[6]];

  const L = { x: 52, y: 170, w: 1000, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'SENDROM → ADRES → DÜZELTME → VERİ', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.3 });
  text(ctx, errPos ? `senaryo: ${errPos}. bit bozuldu` : 'senaryo: hata yok', L.x + L.w - 24, L.y + 32, { size: 12, family: 'mono', weight: 600, color: errPos ? AM : a, align: 'right' });
  // Alınan kelime
  const y1 = L.y + 176;
  text(ctx, 'ALINAN r (7 bit)', L.x + 44, y1, { size: 11.6, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.62)' });
  const rCells = bitRow(ctx, L.x + 44, y1 + 14, rx, { cell: 74, gap: 30, color: b, error: new Set(errPos ? [errPos - 1] : []), size: 32, r: 16, glow: 10 });
  // bit konum numaraları
  rx.forEach((_, i) => text(ctx, `${i + 1}`, rCells[i].x, y1 + 116, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.42)', align: 'center' }));
  // Denetim yayları (s1, s2, s4)
  const checks = [
    { s: 's₁', idx: [0, 2, 4, 6], v: syn.s1, c: P, dy: 0 },
    { s: 's₂', idx: [1, 2, 5, 6], v: syn.s2, c: V, dy: 1 },
    { s: 's₄', idx: [3, 4, 5, 6], v: syn.s4, c: AM, dy: 2 },
  ];
  checks.forEach((ck, ci) => {
    const xs = ck.idx.map((i) => rCells[i].x);
    const minX = Math.min(...xs), maxX = Math.max(...xs);
    const arcY = y1 - 36 - ci * 22;
    ctx.save();
    ctx.strokeStyle = withAlpha(ck.c, 0.35 + 0.3 * (ci === Math.floor((t * 0.55) % 3) ? 1 : 0)); ctx.lineWidth = 1.8; ctx.setLineDash(ci === 1 ? [5, 4] : []);
    ctx.beginPath(); ctx.moveTo(minX, y1 + 8); ctx.quadraticCurveTo((minX + maxX) / 2, arcY - 42, maxX, y1 + 8); ctx.stroke(); ctx.restore();
    ck.idx.forEach((i) => {
      D.line(ctx, rCells[i].x, rCells[i].top - 6, rCells[i].x, arcY + 6 - ci * 2, { color: withAlpha(ck.c, 0.2), lw: 1, dash: [2, 4] });
    });
    D.roundRect(ctx, (minX + maxX) / 2 - 46, arcY - 30, 92, 26, 8); ctx.fillStyle = 'rgba(8,15,27,0.92)'; ctx.fill(); ctx.strokeStyle = withAlpha(ck.c, 0.55); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, `${ck.s} = ${ck.v}`, (minX + maxX) / 2, arcY - 13, { size: 12, family: 'mono', weight: 600, color: ck.c, align: 'center' });
  });
  // Sendrom kutusu (sağ orta)
  const synX = L.x + 790, synY = L.y + 128;
  D.roundRect(ctx, synX, synY, 178, 142, 14); ctx.fillStyle = withAlpha(AM, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(AM, 0.35); ctx.lineWidth = 1.3; ctx.stroke();
  text(ctx, 'SENDROM', synX + 89, synY + 26, { size: 10.6, family: 'mono', weight: 600, color: AM, align: 'center', ls: 1.2 });
  [syn.s1, syn.s2, syn.s4].forEach((v, i) => bitCell(ctx, synX + 32 + i * 42, synY + 40, 34, 34, v, { color: AM, size: 17, r: 8, glow: v ? 10 : 2, fill: v ? withAlpha(AM, 0.22) : null }));
  text(ctx, `= ${syn.value}`, synX + 89, synY + 100, { size: 21, family: 'display', weight: 600, color: '#f4f9fe', align: 'center' });
  text(ctx, syn.value ? `→ ${syn.value}. bit` : 'hata yok', synX + 89, synY + 124, { size: 12, family: 'mono', weight: 600, color: AM, align: 'center' });
  // orta alt: düzeltme adımı
  const fixY = L.y + 336;
  D.line(ctx, L.x + 44, fixY - 22, L.x + L.w - 44, fixY - 22, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  text(ctx, 'DÜZELTİLMİŞ c (7 bit)', L.x + 44, fixY, { size: 11.6, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.62)' });
  bitRow(ctx, L.x + 44, fixY + 14, corrected, { cell: 52, gap: 12, color: a, hl: new Set([2, 4, 5, 6]), size: 23, r: 11, glow: 8 });
  if (errPos && syn.value) {
    // hedef bit işareti
    const tgt = rCells[syn.value - 1];
    const tgt2 = { left: L.x + 44 + (syn.value - 1) * 64, top: fixY + 14 };
    const pul = 0.5 + 0.5 * Math.sin(t * 5);
    ctx.save(); ctx.strokeStyle = withAlpha(AM, 0.5 + 0.4 * pul); ctx.lineWidth = 2;
    D.roundRect(ctx, tgt.left - 4, tgt.top - 4, 52 + 8, 52 + 8, 14); ctx.stroke(); ctx.restore();
  }
  // veri çıkarımı
  text(ctx, 'VERİ (konum 3, 5, 6, 7)', L.x + 560, L.y + 386, { size: 11.4, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.62)' });
  const dataCells = bitRow(ctx, L.x + 560, L.y + 398, dataOut, { cell: 48, gap: 12, color: AM, size: 22, r: 11, glow: 10 });
  ['d₁', 'd₂', 'd₃', 'd₄'].forEach((l, i) => text(ctx, l, dataCells[i].x, L.y + 470, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.55)', align: 'center' }));
  // konumlardan veriye eğri
  [2, 4, 5, 6].forEach((ci, k) => {
    const fromX = L.x + 44 + ci * 64 + 26, fromY = fixY + 14 + 26;
    const to = dataCells[k];
    const other = [2, 4, 5, 6].indexOf(syn.value - 1) === k || syn.value === 0;
    ctx.save(); ctx.strokeStyle = withAlpha(AM, other ? 0.45 : 0.2); ctx.lineWidth = 1.5; ctx.setLineDash([4, 5]);
    ctx.beginPath(); ctx.moveTo(fromX, fromY + 26); ctx.bezierCurveTo(fromX, fromY + 80, to.x, to.y - 70, to.x, to.y - 26); ctx.stroke(); ctx.restore();
  });
  flowDots(ctx, (s) => [L.x + 44 + 6 * 64 + s * 60, fixY + 66], t, { count: 2, speed: 0.4, color: AM, r: 2.2, alpha: 0.6 });
  // Verdict
  const ok = dataOut.join('') === '1011';
  D.roundRect(ctx, L.x + 44, L.y + 478, L.w - 88, 68, 14); ctx.fillStyle = withAlpha(ok ? a : RO, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(ok ? a : RO, 0.28); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, ok ? `Kurtarılan mesaj: ${dataOut.join('')} ✓  (sendrom 000 → hata yok / geçerli)` : `Yanlış düzeltme: sendrom ${syn.value} → konum dışı`, L.x + 62, L.y + 506, { size: 14.4, family: 'mono', weight: 600, color: ok ? '#f4f8fd' : RO });
  text(ctx, 'Sendrom yalnızca hataya bağlıdır (s = e·Hᵀ); ALU’da üç XOR ağacı yeter, yeniden gönderim yok.', L.x + 62, L.y + 530, { size: 11.8, family: 'body', color: 'rgba(214,228,246,0.68)' });

  // Sağ: ozet kart
  const R = { x: 1070, y: 170, w: 478, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'SENDROM TABLOSU — 3 XOR DENKLEMİ', R.x + 24, R.y + 32, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.15 });
  const eqs = [
    ['s₁ = r₁ ⊕ r₃ ⊕ r₅ ⊕ r₇', syn.s1, P],
    ['s₂ = r₂ ⊕ r₃ ⊕ r₆ ⊕ r₇', syn.s2, V],
    ['s₄ = r₄ ⊕ r₅ ⊕ r₆ ⊕ r₇', syn.s4, AM],
  ];
  eqs.forEach(([e, v, c], i) => {
    const y = R.y + 60 + i * 50;
    D.roundRect(ctx, R.x + 24, y, R.w - 48, 40, 10); ctx.fillStyle = withAlpha(c, v ? 0.12 : 0.04); ctx.fill(); ctx.strokeStyle = withAlpha(c, v ? 0.5 : 0.14); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, e, R.x + 38, y + 25, { size: 12.2, family: 'mono', weight: 500, color: 'rgba(232,240,252,0.86)' });
    bitCell(ctx, R.x + R.w - 68, y + 8, 24, 24, v, { color: c, size: 12.6, r: 6, glow: v ? 8 : 0 });
  });
  // adres yorumu
  text(ctx, 'S = s₁s₂s₄ (ikili) → onluk konum', R.x + 24, R.y + 232, { size: 11.4, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.62)' });
  for (let v = 0; v <= 7; v++) {
    const col = v % 2, row = Math.floor(v / 2);
    const bx = R.x + 24 + col * 216, by = R.y + 246 + row * 46;
    const on = syn.value === v;
    D.roundRect(ctx, bx, by, 202, 36, 9); ctx.fillStyle = on ? withAlpha(AM, 0.16) : 'rgba(255,255,255,0.025)'; ctx.fill(); ctx.strokeStyle = on ? withAlpha(AM, 0.6) : 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1; ctx.stroke();
    text(ctx, `${v.toString(2).padStart(3, '0')}₂`, bx + 14, by + 23, { size: 12, family: 'mono', weight: 600, color: on ? AM : 'rgba(214,228,246,0.68)' });
    text(ctx, v === 0 ? 'hata yok' : `konum ${v}`, bx + 92, by + 23, { size: 11.6, family: 'mono', weight: 500, color: on ? '#f4f8fd' : 'rgba(214,228,246,0.62)' });
  }
  D.roundRect(ctx, R.x + 24, R.y + 446, R.w - 48, 104, 14); ctx.fillStyle = withAlpha(a, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.22); ctx.lineWidth = 1; ctx.stroke();
  const m = /[01]{3}/.test(dataOut.join('')) ? dataOut.join('') : '';
  text(ctx, `1012 = 5 → 5. bit çevrilir → mesaj ${dataOut.join('')}`, R.x + 42, R.y + 478, { size: 13, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.paragraph(ctx, 'Sendrom 0 ise kelime geçerli sayılır; sezilemeyen hatalar bir kod kelimesini başka bir kod kelimesine götüren desenlerdir.', R.x + 42, R.y + 500, R.w - 84, { size: 11.6, family: 'body', weight: 500, color: 'rgba(214,228,246,0.68)', lh: 1.44, maxLines: 3 });
}

// ---------- Sahne 4: Genişletilmiş Kod ve SECDED ----------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Genişletilmiş (8,4) ve SECDED', 'Genel çiftlik biti p₀ eklenir: d_min 3 → 4. Tek hata düzeltilir, çift hata kesinlikle sezilir.');
  const data = [1, 0, 1, 1];
  const cw8 = hamming84Encode(data);
  // İki hata senaryosu döngüsü: 1 hata (r=0..7) ve 2 hata çiftleri
  const phase = Math.floor((t * 0.34) % 10);
  let errs = [];
  let label = '';
  if (phase < 6) { errs = [phase]; label = `Tek hata: konum ${phase + 1}`; }
  else if (phase === 6) { errs = []; label = 'Hata yok'; }
  else { const pairs = [[1, 5], [2, 6], [0, 7]]; errs = pairs[phase - 7]; label = `Çift hata: konum ${errs[0] + 1} ve ${errs[1] + 1}`; }
  const rx = cw8.slice(); errs.forEach((e) => { rx[e] ^= 1; });
  const dec = hamming84Decode(rx);
  const isDouble = dec.kind === 'double';
  const fixed = dec.kind === 'single' || dec.kind === 'none';
  const dataOut = fixed ? dec.data : null;
  const ok = fixed && dataOut.join('') === data.join('');

  const L = { x: 52, y: 170, w: 1030, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'GENİŞLETİLMİŞ HAMMING(8,4) — 8 BİT, d_min = 4', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.25 });
  text(ctx, label, L.x + L.w - 24, L.y + 32, { size: 12.4, family: 'mono', weight: 600, color: errs.length ? (isDouble ? RO : AM) : a, align: 'right' });
  // üst: 8 bit kelime
  const y0 = L.y + 86;
  text(ctx, 'ALINAN 8 BİT  (P1, P2, D1, P4, D2, D3, D4, P0)', L.x + 44, y0, { size: 12, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.64)' });
  const cells = bitRow(ctx, L.x + 44, y0 + 16, rx, { cell: 72, gap: 24, color: b, error: new Set(errs), size: 30, r: 15, glow: 10 });
  const labels = ['P1', 'P2', 'D1', 'P4', 'D2', 'D3', 'D4', 'P0'];
  rx.forEach((_, i) => {
    const cc = cells[i];
    if (i === 7) { ctx.save(); ctx.strokeStyle = withAlpha(RO, 0.6); ctx.lineWidth = 1.8; D.roundRect(ctx, cc.left - 6, cc.top - 6, 72 + 12, 72 + 12, 18); ctx.stroke(); ctx.restore(); }
    text(ctx, labels[i], cc.x, y0 + 120, { size: 12, family: 'mono', weight: 700, color: i === 7 ? RO : (i < 4 ? [P, V, a, AM][i] : a), align: 'center' });
    text(ctx, `${i + 1}`, cc.x, y0 + 138, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.45)', align: 'center' });
  });
  // genel çiftlik bağı: tüm 8 bitin XOR'u 0 olmalı
  const overall = rx.reduce((s, v) => s ^ v, 0);
  D.line(ctx, L.x + 44, L.y + 300, L.x + L.w - 44, L.y + 300, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  text(ctx, 'GENEL ÇİFTLİK DENETİMİ', L.x + 44, L.y + 330, { size: 11, family: 'mono', weight: 600, color: RO, ls: 1.15 });
  text(ctx, 'p₀ = p₁⊕p₂⊕d₁⊕p₄⊕d₂⊕d₃⊕d₄  →  tüm 8 bitin XOR’u 0 olmalı', L.x + 44, L.y + 360, { size: 13.6, family: 'mono', weight: 500, color: '#f4f8fd' });
  const ovCells = rx.map((v, i) => bitCell(ctx, L.x + 44 + i * 40, L.y + 376, 28, 28, v, { color: v ? RO : 'rgba(214,228,246,0.5)', size: 13, r: 6, glow: 0 }));
  text(ctx, '⊕', L.x + 372, L.y + 396, { size: 18, family: 'mono', color: 'rgba(214,228,246,0.5)' });
  bitCell(ctx, L.x + 400, L.y + 376, 34, 34, overall, { color: overall ? RO : a, size: 16, r: 8, glow: overall ? 14 : 6, fill: withAlpha(overall ? RO : a, 0.2) });
  text(ctx, overall ? '= 1 → genel çiftlik BOZUK' : '= 0 → genel çiftlik SAĞLAM', L.x + 450, L.y + 398, { size: 13.2, family: 'mono', weight: 600, color: overall ? RO : a });

  // 3 denetim + sendrom
  const s1 = dec.syndrome.s1, s2 = dec.syndrome.s2, s4 = dec.syndrome.s4, sv = dec.syndrome.value;
  const syY = L.y + 446;
  text(ctx, 'H İÇ SENDROMU (s₁,s₂,s₄)', L.x + 44, syY, { size: 10.6, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.6)' });
  [s1, s2, s4].forEach((v, i) => bitCell(ctx, L.x + 44 + i * 42, syY + 14, 32, 32, v, { color: [P, V, AM][i], size: 15, r: 8, glow: v ? 8 : 0 }));
  text(ctx, `= ${sv}`, L.x + 182, syY + 37, { size: 18, family: 'display', weight: 600, color: '#f4f9fe' });
  // Karar kutusu
  const dx = L.x + 300, dy = L.y + 432, dw = L.w - 344, dh = 88;
  D.roundRect(ctx, dx, dy, dw, dh, 14); ctx.fillStyle = withAlpha(ok ? a : RO, 0.08); ctx.fill(); ctx.strokeStyle = withAlpha(ok ? a : RO, 0.4); ctx.lineWidth = 1.4; ctx.stroke();
  let verdict, vsub;
  if (dec.kind === 'none') { verdict = 'HATA YOK — kelime geçerli ✓'; vsub = 'sendrom 0 · genel çiftlik sağlam'; }
  else if (dec.kind === 'single') { verdict = `TEK HATA (konum ${dec.errorPos}) DÜZELTİLDİ ✓`; vsub = 'genel çiftlik bozuk · sendrom konumu verdi'; }
  else { verdict = 'ÇİFT HATA SEZİLDİ — DÜZELTİLEMEZ'; vsub = 'genel çiftlik sağlam görünür ama sendrom sıfır değil'; }
  text(ctx, verdict, dx + 18, dy + 34, { size: 17.4, family: 'display', weight: 600, color: ok ? '#f4f9fe' : RO });
  text(ctx, `${vsub}${ok ? ` → veri ${dataOut.join('')}` : ''}`, dx + 18, dy + 62, { size: 12, family: 'mono', color: 'rgba(214,228,246,0.7)' });
  // alt bilgi: neden SECDED
  const fy = L.y + 540;
  text(ctx, 'NEDEN d_min = 4?  7 bitlik koda genel çiftlik eklenince her kod kelimesinin ağırlığı çift olur; en küçük sıfırdan farklı ağırlık 4’e çıkar.', L.x + 44, fy, { size: 11.8, family: 'body', color: 'rgba(214,228,246,0.68)' });

  // Sağ panel: 2×2 karar matrisi
  const R = { x: 1100, y: 170, w: 448, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'SECDED KARAR TABLOSU', R.x + 24, R.y + 32, { size: 11.2, family: 'mono', weight: 600, color: b, ls: 1.25 });
  text(ctx, 'Genel çiftlik (tüm 8 bit)', R.x + 24, R.y + 62, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.55)' });
  text(ctx, 'SAĞLAM (0)', R.x + 167, R.y + 62, { size: 10.8, family: 'mono', weight: 600, color: a, align: 'center' });
  text(ctx, 'BOZUK (1)', R.x + 331, R.y + 62, { size: 10.8, family: 'mono', weight: 600, color: RO, align: 'center' });
  const inPlay = (r) => (dec.kind === 'none' ? r === 0 : dec.kind === 'double' ? r === 1 : r === 2);
  const rows = [
    { k: 's = 000', c: a, a1: ['Hata yok', 'geçerli kod'], a2: ['p₀ bozuk', '8. bit düzeltilir'], match: 0 },
    { k: 's ≠ 000', c: AM, a1: ['Çift hata', 'SEZİLDİ — düzeltilemez'], a2: ['Tek hata', 'sendrom konumu düzeltir'], match: 1 },
  ];
  rows.forEach((rw, ri) => {
    const y = R.y + 82 + ri * 128;
    text(ctx, rw.k, R.x + 26, y + 60, { size: 11.6, family: 'mono', weight: 600, color: rw.c });
    [[R.x + 92, rw.a1, 0], [R.x + 256, rw.a2, 1]].forEach(([bx, cell, ci]) => {
      const on = (ri === 0 && ci === 0 && dec.kind === 'none') || (ri === 0 && ci === 1 && dec.kind === 'single' && dec.errorPos === 8) || (ri === 1 && ci === 0 && dec.kind === 'double') || (ri === 1 && ci === 1 && dec.kind === 'single' && dec.errorPos !== 8);
      const known = (ri === 0 && ci === 1) ? 'p₀ bozuk · 8. bit düzeltilir' : (ri === 1 && ci === 0) ? 'Çift hata sezilir' : (ri === 1 && ci === 1) ? 'Tek hata düzeltilir' : 'Hata yok';
      const sub = (ri === 0 && ci === 1) ? 'genel çiftlik bozuk, sıfır sendrom' : (ri === 1 && ci === 0) ? 'genel çiftlik sağlam, sendrom ≠ 0' : (ri === 1 && ci === 1) ? 'genel çiftlik bozuk, sendrom ≠ 0' : 'sendrom 0, genel sağlam';
      D.roundRect(ctx, bx, y, 150, 104, 12);
      ctx.fillStyle = on ? withAlpha(ri === 1 && ci === 0 ? RO : a, 0.13) : 'rgba(255,255,255,0.025)'; ctx.fill();
      ctx.strokeStyle = on ? withAlpha(ri === 1 && ci === 0 ? RO : a, 0.6) : 'rgba(255,255,255,0.07)'; ctx.lineWidth = on ? 1.8 : 1; ctx.stroke();
      text(ctx, known, bx + 12, y + 32, { size: 12.2, family: 'display', weight: 600, color: on ? '#f4f9fe' : 'rgba(222,234,248,0.76)' });
      D.paragraph(ctx, sub, bx + 12, y + 56, 130, { size: 10.2, family: 'body', color: 'rgba(214,228,246,0.62)', lh: 1.38, maxLines: 3 });
    });
  });
  D.roundRect(ctx, R.x + 24, R.y + 356, R.w - 48, 174, 14); ctx.fillStyle = withAlpha(b, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.24); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'SUNUCU ECC BELLEKLERİ', R.x + 42, R.y + 382, { size: 10.4, family: 'mono', weight: 600, color: b, ls: 1.1 });
  D.paragraph(ctx, 'Her bellek satırına bir genel çiftlik biti eklenir. Tek bit düzeltilir (SEC), çift bit sezilir (DED) — “SECDED DIMM”. Sık görülen çift bit hataları sessiz veri bozulmasına dönüşmeden yakalanır. Oran R = 4/8 = 1/2, d_min = 4.', R.x + 42, R.y + 404, R.w - 84, { size: 11.8, family: 'body', weight: 500, color: 'rgba(214,228,246,0.74)', lh: 1.48, maxLines: 6 });
  flowDots(ctx, (s) => [L.x + 44 + s * (8 * 96 - 24), y0 + 44], t, { count: 4, speed: 0.16, color: AM, r: 2.4, alpha: 0.5 });
}

export function renderCh03(E) {
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
