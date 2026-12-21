// Bölüm 08 — Kanal Kodlama ve Çerçeveleme (4 sahne)
import * as D from '../engine/draw.js';
import * as DSP from '../engine/dsp.js';
import * as K from '../engine/sdr-kit.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, arrow, tag } = D;
const { COL } = K;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const HDR = (E, title, lead) => E.header(title, title.length > 30 ? null : lead);
const hammingEncode = (d) => {
  const [d1, d2, d3, d4] = d;
  const p1 = d1 ^ d2 ^ d4, p2 = d1 ^ d3 ^ d4, p4 = d2 ^ d3 ^ d4;
  return [p1, p2, d1, p4, d2, d3, d4];
};
const hammingSyndrome = (r) => {
  const s1 = r[0] ^ r[2] ^ r[4] ^ r[6];
  const s2 = r[1] ^ r[2] ^ r[5] ^ r[6];
  const s4 = r[3] ^ r[4] ^ r[5] ^ r[6];
  return s1 + 2 * s2 + 4 * s4;
};

// ---------- Sahne 1: FEC ve Kodlama Kazancı ----------
function scene1(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'FEC ve Kodlama Kazancı', 'Yedeklilik ekle, hatayı yakala ve düzelt: kod oranı R = k/n.');
  const frames = [
    [1, 0, 1, 1], [0, 1, 1, 0], [1, 1, 0, 1], [0, 0, 1, 0],
  ];
  const fi = Math.floor(t / 2.6) % frames.length;
  const d = frames[fi];
  const cw = hammingEncode(d);
  const errPos = 1 + (Math.floor(t / 2.6 * 7) % 7); // 1..7 hangi bit bozulacak
  const rx = cw.map((v, i) => (i === errPos - 1 ? v ^ 1 : v));
  const syn = hammingSyndrome(rx);
  const corrected = rx.slice(); if (syn >= 1 && syn <= 7) corrected[syn - 1] ^= 1;
  const rec = [corrected[2], corrected[4], corrected[5], corrected[6]];
  const ok = rec.every((v, i) => v === d[i]);

  const P = { x: 60, y: 186, w: 800, h: 540 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: a });
  K.panelHead(ctx, P.x + 24, P.y + 32, 'HAMMING(7,4) — CANLI DÜZELTME', '4 veri + 3 denetim biti · tek bit hatayı düzeltir', a);
  const cell = 64, x0 = P.x + 118;
  const drawRow = (label, bits, y, opts = {}) => {
    const { color = a, parityMask = [], flipIdx = -1, sub = null } = opts;
    text(ctx, label, P.x + 24, y + 30, { size: 10.8, family: 'mono', weight: 700, color: 'rgba(208,224,246,0.62)' });
    if (sub) text(ctx, sub, P.x + 24, y + 47, { size: 9.6, family: 'mono', color: 'rgba(208,224,246,0.42)' });
    bits.forEach((v, i) => {
      const x = x0 + i * (cell + 6);
      const isFlip = i === flipIdx;
      const isParity = parityMask[i];
      D.roundRect(ctx, x, y, cell, 40, 9);
      ctx.fillStyle = isFlip ? withAlpha(COL.coral, 0.32) : isParity ? withAlpha(COL.amber, 0.16) : withAlpha(color, 0.13); ctx.fill();
      ctx.strokeStyle = isFlip ? COL.coral : isParity ? withAlpha(COL.amber, 0.55) : withAlpha(color, 0.35); ctx.lineWidth = isFlip ? 2.2 : 1.1; ctx.stroke();
      text(ctx, String(v), x + cell / 2, y + 27, { size: 21, family: 'mono', weight: 700, color: isFlip ? '#fff' : '#f4f8fd', align: 'center' });
      text(ctx, `${i + 1}`, x + cell / 2, y - 7, { size: 9.4, family: 'mono', color: 'rgba(208,224,246,0.4)', align: 'center' });
    });
  };
  drawRow('VERİ BİTLERİ', d, P.y + 86, { color: COL.cyan, sub: 'd1 d2 d3 d4' });
  drawRow('KOD SÖZCÜĞÜ', cw, P.y + 162, { color: a, parityMask: [true, true, false, true, false, false, false], sub: 'p1 p2 d1 p4 d2 d3 d4' });
  drawRow('KANAL ÇIKIŞI', rx, P.y + 244, { color: b, parityMask: [true, true, false, true, false, false, false], flipIdx: errPos - 1, sub: `1 bit hata: konum ${errPos}` });
  line(ctx, P.x + 24, P.y + 304, P.x + P.w - 24, P.y + 304, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  // sendrom hesabı
  const s1 = rx[0] ^ rx[2] ^ rx[4] ^ rx[6], s2 = rx[1] ^ rx[2] ^ rx[5] ^ rx[6], s4 = rx[3] ^ rx[4] ^ rx[5] ^ rx[6];
  text(ctx, 'SENDROM', P.x + 24, P.y + 338, { size: 10.8, family: 'mono', weight: 700, color: COL.amber });
  text(ctx, `s1 = r1⊕r3⊕r5⊕r7 = ${s1}   ·   s2 = r2⊕r3⊕r6⊕r7 = ${s2}   ·   s4 = r4⊕r5⊕r6⊕r7 = ${s4}`, P.x + 104, P.y + 338, { size: 12.4, family: 'mono', weight: 600, color: '#f4f8fd' });
  text(ctx, `hata konumu = s1 + 2·s2 + 4·s4 = ${syn}  →  ${syn === 0 ? 'hata yok' : `${syn}. bit düzeltildi`}`, P.x + 104, P.y + 366, { size: 12.8, family: 'mono', weight: 700, color: COL.green });
  drawRow('DÜZELTİLMİŞ', corrected, P.y + 396, { color: COL.green, parityMask: [true, true, false, true, false, false, false], sub: 'hata temizlendi' });
  const chipY = P.y + P.h - 40;
  K.readout(ctx, P.x + 24, chipY, 172, 52, 'KOD ORANI', '4 / 7 = 0,571', { color: a });
  K.readout(ctx, P.x + 208, chipY, 172, 52, 'EN KÜÇÜK UZAKLIK', 'd_min = 3', { color: COL.amber });
  K.readout(ctx, P.x + 392, chipY, 172, 52, 'DÜZELTME', 't = 1 bit', { color: COL.green });
  K.readout(ctx, P.x + 576, chipY, 200, 52, 'VERİ KURTARILDI', ok ? `${rec.join('')} ✓` : `${rec.join('')} ✗`, { color: ok ? COL.green : COL.coral });

  // Sağ üst: kod aileleri
  const R = { x: 884, y: 186, w: 656, h: 264 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: b });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'FEC AİLELERİ — GÜÇ ve GECİKME', null, b);
  const fam = [
    ['Hamming(7,4)', 'tek bit düzeltir · blok kod', 0.57, COL.amber],
    ['Evrişimli + Viterbi', 'ardışık hata · akış kodu', 0.5, a],
    ['LDPC / Turbo', 'Shannon’a yakın · 5G, Wi-Fi, uydu', 0.8, b],
    ['Polar', 'kanal kutuplaşması · 5G kontrol', 0.78, COL.green],
  ];
  fam.forEach(([n, d2, r, c], i) => {
    const y = R.y + 60 + i * 46;
    text(ctx, n, R.x + 24, y + 18, { size: 13, family: 'display', weight: 600, color: c });
    text(ctx, d2, R.x + 24, y + 34, { size: 10.4, family: 'mono', color: 'rgba(208,224,246,0.55)' });
    K.meter(ctx, R.x + 430, y + 14, 190, 8, r, { color: c });
    text(ctx, `R≈${K.fmt(r, 2)}`, R.x + R.w - 22, y + 22, { size: 10.6, family: 'mono', weight: 700, color: c, align: 'right' });
  });
  text(ctx, 'Kodlama kazancı: aynı BER, daha düşük Eb/N₀ — bedeli bant ve gecikme.', R.x + 22, R.y + R.h - 14, { size: 11, family: 'body', color: 'rgba(208,224,246,0.62)' });

  // Sağ alt: canlı Monte Carlo (tek bit hata düzeltme sayacı)
  const Q = { x: 884, y: 470, w: 656, h: 256 };
  K.frame(ctx, Q.x, Q.y, Q.w, Q.h, { corners: COL.green });
  K.panelHead(ctx, Q.x + 22, Q.y + 30, 'KODLAMA KAZANCI — HAMMING(7,4) DENEYİ', null, COL.green);
  const trial = Math.floor(t * 1.3);
  let totalErr = 0, fixedErr = 0, blocks = 60;
  for (let n = 0; n < blocks; n++) {
    const dd = [Math.floor(DSP.rand(10 + n * 3.1) * 2), Math.floor(DSP.rand(20 + n * 4.3) * 2), Math.floor(DSP.rand(30 + n * 5.7) * 2), Math.floor(DSP.rand(40 + n * 6.1) * 2)];
    const cc = hammingEncode(dd);
    const pErr = 0.18;
    for (let e = 0; e < 7; e++) {
      if (DSP.rand(100 + n * 7.3 + e * 2.9 + trial * 0.13) < pErr / 7 * 3.2) {
        totalErr++;
        const rr = cc.slice(); rr[e] ^= 1;
        const ss = hammingSyndrome(rr);
        const corr = rr.slice(); if (ss >= 1 && ss <= 7) corr[ss - 1] ^= 1;
        const recD = [corr[2], corr[4], corr[5], corr[6]];
        if (recD.every((v, i) => v === dd[i])) fixedErr++;
        break; // blok başına en fazla 1 hata senaryosu
      }
    }
  }
  K.bigStat(ctx, Q.x + 24, Q.y + 68, 'BOZULAN BLOK', String(totalErr), `/ ${blocks}`, { color: COL.coral, size: 30 });
  K.bigStat(ctx, Q.x + 232, Q.y + 68, 'DÜZELTİLEN', String(fixedErr), '', { color: COL.green, size: 30 });
  K.bigStat(ctx, Q.x + 412, Q.y + 68, 'BAŞARI', `%${totalErr ? Math.round(100 * fixedErr / totalErr) : 100}`, '', { color: COL.green, size: 30 });
  K.meter(ctx, Q.x + 24, Q.y + 136, Q.w - 48, 8, totalErr ? fixedErr / totalErr : 1, { color: COL.green });
  text(ctx, 'Tek bit hata senaryosunda Hamming(7,4) hatanın tamamını düzeltir.', Q.x + 24, Q.y + 170, { size: 11.6, family: 'body', color: 'rgba(220,232,247,0.72)' });
  text(ctx, 'İki bit aynı blokta bozulursa sendrom yanlış yeri gösterir → düzeltilemez.', Q.x + 24, Q.y + 194, { size: 11.4, family: 'body', color: 'rgba(208,224,246,0.58)' });
  text(ctx, 'Deney: 60 blok, blok başına en fazla 1 hata, p ≈ 0,18.', Q.x + 24, Q.y + Q.h - 14, { size: 10.2, family: 'mono', color: 'rgba(208,224,246,0.45)' });
}

// ---------- Sahne 2: Serpilme ----------
function scene2(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Serpilme (Interleaving) ve Sönümleme', 'Topak hataları koda yay: yaz satır satır, oku sütun sütun.');
  const R = 6, C = 8, total = R * C;
  const cyc = mod(t, 9) / 9;
  // veri matrisi
  const grid = [];
  const frame = Math.floor(t / 9);
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) grid.push(Math.floor(DSP.rand(100 + frame * 3.7 + r * 11 + c * 5.3) * 2));
  // okuma sırası: sütun sütun
  const readOrder = [];
  for (let c = 0; c < C; c++) for (let r = 0; r < R; r++) readOrder.push(r * C + c);
  const burstStart = 14, burstLen = 6; // ardışık 6 iletim biti bozulur
  const errReadIdx = new Set(); for (let k = 0; k < burstLen; k++) errReadIdx.add(burstStart + k); // okuma sırasındaki indeksler
  const errCells = new Set(); readOrder.forEach((cellIdx, ri) => { if (errReadIdx.has(ri)) errCells.add(cellIdx); });

  const P = { x: 60, y: 186, w: 860, h: 540 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: a });
  K.panelHead(ctx, P.x + 24, P.y + 32, 'SERPİLME MATRİSİ — 8 × 6 BLOK', 'Yazma: satır · Okuma: sütun', a);
  const cs = 58, gx = P.x + 132, gy = P.y + 92;
  for (let c = 0; c < C; c++) text(ctx, c + 1, gx + c * cs + cs / 2, gy - 12, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.45)', align: 'center' });
  for (let r = 0; r < R; r++) text(ctx, r + 1, gx - 18, gy + r * cs + cs / 2 + 4, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.45)', align: 'right' });
  const writeIdx = Math.min(total - 1, Math.floor(clamp(cyc / 0.32, 0, 1) * total));
  const readIdx = Math.floor(clamp((cyc - 0.38) / 0.3, 0, 1) * total);
  const showErrors = cyc > 0.68;
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
    const idx = r * C + c;
    const x = gx + c * cs, y = gy + r * cs;
    const isErr = showErrors && errCells.has(idx);
    const isReadActive = cyc > 0.38 && cyc <= 0.70 && readOrder[readIdx] === idx;
    const isWriteActive = cyc <= 0.34 && idx === writeIdx;
    D.roundRect(ctx, x + 3, y + 3, cs - 6, cs - 6, 10);
    ctx.fillStyle = isErr ? withAlpha(COL.coral, 0.3) : isWriteActive ? withAlpha(COL.cyan, 0.3) : isReadActive ? withAlpha(COL.amber, 0.28) : idx < writeIdx ? withAlpha(a, 0.09) : 'rgba(255,255,255,0.025)';
    ctx.fill();
    ctx.strokeStyle = isErr ? COL.coral : isWriteActive ? COL.cyan : isReadActive ? COL.amber : 'rgba(255,255,255,0.09)';
    ctx.lineWidth = isErr || isWriteActive || isReadActive ? 1.8 : 1; ctx.stroke();
    const v = grid[idx];
    if (idx < writeIdx) text(ctx, String(v), x + cs / 2, y + cs / 2 + 6, { size: 16, family: 'mono', weight: 700, color: isErr ? '#fff' : 'rgba(220,232,247,0.72)', align: 'center' });
  }
  // okuma sırası oku (sütun)
  if (cyc > 0.38 && cyc <= 0.7) {
    const cellIdx = readOrder[readIdx], rr = Math.floor(cellIdx / C), cc2 = cellIdx % C;
    const px = gx + cc2 * cs + cs - 4, py = gy + rr * cs + cs / 2;
    K.flowLine(ctx, px, py, P.x + P.w - 20, py, { color: COL.amber, t, speed: 0.8, dots: 2, size: 2.8, dashed: false, alpha: 0.5 });
  }
  // aşama etiketi
  const phase = cyc <= 0.34 ? '1 · YAZ (satır satır)' : cyc <= 0.70 ? '2 · OKU (sütun sütun → kanal)' : '3 · KANALDE TOPAK HATA → ALICIDA DAĞILIR';
  text(ctx, phase, P.x + 24, P.y + P.h - 78, { size: 13.5, family: 'mono', weight: 700, color: cyc <= 0.34 ? COL.cyan : cyc <= 0.7 ? COL.amber : COL.coral });
  text(ctx, `Kanaldaki patlama: iletim sırası ${burstStart + 1}–${burstStart + burstLen} (art arda ${burstLen} bit)`, P.x + 24, P.y + P.h - 50, { size: 11.4, family: 'mono', color: 'rgba(208,224,246,0.62)' });
  text(ctx, `Alıcıda dağılım: ${burstLen} hata, ${Math.min(R, burstLen)} farklı satıra tek tük düştü → FEC düzeltir.`, P.x + 24, P.y + P.h - 24, { size: 11.4, family: 'body', color: 'rgba(220,232,247,0.72)' });

  // Sağ üst: kanal üzerinde topak hata
  const Rr = { x: 944, y: 186, w: 596, h: 250 };
  K.frame(ctx, Rr.x, Rr.y, Rr.w, Rr.h, { corners: COL.coral });
  K.panelHead(ctx, Rr.x + 22, Rr.y + 30, 'İLETİM SIRASI — 48 BİT', 'Topak hata art arda 6 biti vurur', COL.coral);
  const readBits = readOrder.map((idx) => grid[idx]);
  const bx = Rr.x + 26, by = Rr.y + 86, bw = Rr.w - 52;
  const bcell = bw / total;
  // iki satır halinde 24+24
  for (let row = 0; row < 2; row++) {
    for (let k = 0; k < 24; k++) {
      const ri = row * 24 + k;
      const x = bx + k * (bw / 24), y = by + row * 58;
      const isRot = errReadIdx.has(ri);
      D.roundRect(ctx, x + 1.5, y, bw / 24 - 3, 44, 6);
      ctx.fillStyle = isRot ? withAlpha(COL.coral, 0.5) : 'rgba(255,255,255,0.05)'; ctx.fill();
      ctx.strokeStyle = isRot ? COL.coral : 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1; ctx.stroke();
      text(ctx, String(readBits[ri]), x + bw / 48, y + 28, { size: 13, family: 'mono', weight: 700, color: isRot ? '#fff' : 'rgba(220,232,247,0.65)', align: 'center' });
    }
  }
  text(ctx, 'bozulan topak', bx + (burstStart + burstLen / 2) * bcell + 2, by + 132, { size: 10.4, family: 'mono', weight: 700, color: COL.coral, align: 'center' });
  text(ctx, 'Kısa sönümleme veya darbe → art arda hatalar; kod buna hazırlıksız yakalanır.', Rr.x + 22, Rr.y + Rr.h - 14, { size: 11, family: 'body', color: 'rgba(208,224,246,0.62)' });

  // Sağ alt: kazanç ve bedel
  const Q = { x: 944, y: 456, w: 596, h: 270 };
  K.frame(ctx, Q.x, Q.y, Q.w, Q.h, { corners: b });
  K.panelHead(ctx, Q.x + 22, Q.y + 30, 'SERPİLME — NE KAZANDIRIR, NEYE MAL OLUR?', null, b);
  const rows = [
    ['+', 'Topak hata → tek tük hata', 'blok kodu kapasitesi içinde kalır', COL.green],
    ['+', 'Basit, bellekten ibaret', 'çarpma yok, yalnızca adresleme', a],
    ['−', 'Gecikme artar', 'R × C blok boyu kadar bekleme', COL.amber],
    ['−', 'Bellek ister', 'matris alıcıda da saklanır', COL.coral],
  ];
  rows.forEach(([sign, tt, ss, c], i) => {
    const y = Q.y + 62 + i * 46;
    roundRect(ctx, Q.x + 22, y, Q.w - 44, 38, 10); ctx.fillStyle = withAlpha(c, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.18); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, sign, Q.x + 38, y + 25, { size: 19, family: 'mono', weight: 700, color: c });
    text(ctx, tt, Q.x + 62, y + 17, { size: 12.6, family: 'display', weight: 600, color: '#f4f8fd' });
    text(ctx, ss, Q.x + 62, y + 32, { size: 10.4, family: 'mono', color: 'rgba(208,224,246,0.58)' });
  });
  text(ctx, 'Derinlik N: hata en az N sembol arayla dağılır. LTE, Wi-Fi ve DVB’de blok/evrişimli serpiliciler vardır.', Q.x + 22, Q.y + Q.h - 14, { size: 10.8, family: 'body', color: 'rgba(208,224,246,0.6)', maxWidth: Q.w - 44 });
}

// ---------- Sahne 3: CRC ----------
const ADSB_GOOD = '8D4840D6202CC371C32CE0576098';
function scene3(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'CRC: Döngüsel Artıklık Denetimi', 'Bit dizisini polinoma böl: kalan sıfırsa çerçeve sağlam.');
  const bits = DSP.hexToBits(ADSB_GOOD, 112);
  const cyc = mod(t, 12) / 12;
  const step = Math.min(112, Math.floor(cyc * 116));
  let reg = 0;
  for (let i = 0; i < step; i++) {
    const fb = ((reg >> 23) & 1) ^ bits[i];
    reg = (reg << 1) & 0xFFFFFF;
    if (fb) reg ^= DSP.MODE_S_POLY_LOW;
  }
  const done = step >= 112;
  const regHex = reg.toString(16).toUpperCase().padStart(6, '0');
  const parity = bits.slice(88, 112);
  const parityHex = DSP.bitsToHex(parity);

  const P = { x: 60, y: 186, w: 900, h: 310 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: done ? COL.green : a });
  K.panelHead(ctx, P.x + 24, P.y + 32, 'MODE S CRC-24 — CANLI KAYDIRMA YAZMACI', 'Örnek: DF17 KLM1023 çerçevesi (112 bit)', done ? COL.green : a);
  // bit akışı: mevcut bit çevresi ±12
  const curIdx = done ? 111 : step;
  const bx0 = P.x + 24, by0 = P.y + 76, bwBit = 20;
  for (let k = -11; k <= 12; k++) {
    const idx = curIdx + k;
    if (idx < 0 || idx >= 112) continue;
    const x = bx0 + (k + 11) * 23, y = by0;
    const isCur = idx === curIdx && !done;
    const isParity = idx >= 88;
    D.roundRect(ctx, x, y, bwBit, 30, 5);
    ctx.fillStyle = isCur ? a : isParity ? withAlpha(COL.amber, 0.16) : 'rgba(255,255,255,0.05)'; ctx.fill();
    ctx.strokeStyle = isCur ? '#fff' : withAlpha(isParity ? COL.amber : '#cfe3ff', 0.3); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, String(bits[idx]), x + bwBit / 2, y + 20, { size: 12.5, family: 'mono', weight: 700, color: isCur ? '#06101c' : 'rgba(224,236,250,0.8)', align: 'center' });
  }
  D.text(ctx, '0..87 veri + adres + yük → 88..111 CRC (parity)', bx0 + 23 * 23 + 24, by0 + 20, { size: 10.2, family: 'mono', color: 'rgba(208,224,246,0.52)' });
  // register 6 hex hücresi
  text(ctx, '24 BİT KAYDIRMA YAZMACI (XOR geri beslemeli)', P.x + 24, P.y + 140, { size: 10.4, family: 'mono', weight: 700, color: 'rgba(208,224,246,0.55)', ls: 0.8 });
  for (let i = 0; i < 6; i++) {
    const x = P.x + 24 + i * 128, y = P.y + 154;
    D.roundRect(ctx, x, y, 116, 56, 12); ctx.fillStyle = 'rgba(8,14,27,0.86)'; ctx.fill(); ctx.strokeStyle = withAlpha(done ? COL.green : a, 0.5); ctx.lineWidth = 1.4; ctx.stroke();
    text(ctx, regHex[i], x + 58, y + 38, { size: 30, family: 'mono', weight: 700, color: done ? COL.green : '#f4f8fd', align: 'center' });
  }
  // ilerleme
  const progFrac = Math.min(1, step / 112);
  K.meter(ctx, P.x + 24, P.y + 228, P.w - 48, 7, progFrac, { color: done ? COL.green : a });
  text(ctx, `işlenen bit: ${Math.min(step, 112)} / 112`, P.x + 24, P.y + 250, { size: 11, family: 'mono', color: 'rgba(208,224,246,0.6)' });
  text(ctx, `Çerçevedeki CRC: 0x${parityHex}  →  yazmaç: 0x${regHex}`, P.x + P.w - 24, P.y + 250, { size: 11, family: 'mono', weight: 600, color: 'rgba(208,224,246,0.6)', align: 'right' });
  tag(ctx, P.x + 24, P.y + 282, done ? 'KALAN 0x000000 · CRC DOĞRU ✓' : 'hesaplanıyor…', { color: done ? '#062016' : '#06101c', bg: done ? COL.green : a, size: 11.5, weight: 700, upper: false, ls: 0.5 });
  text(ctx, 'G(x) = 0x1FFF409  (25 bit)  →  x²⁴+x²³+…+x¹²+x¹⁰+x³+1', P.x + 270, P.y + 286, { size: 10.8, family: 'mono', color: b });

  // Sağ üst: bozuk çerçeve testi
  const R = { x: 984, y: 186, w: 556, h: 310 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: COL.coral });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'BOZULMUŞ ÇERÇEVE TESTİ — GERÇEK CRC', 'Tek bit hatası kalanı sıfırdan ayırır', COL.coral);
  const badBit = 40 + (Math.floor(t / 2.6) % 20);
  const badBits = bits.slice(); badBits[badBit] ^= 1;
  const rGood = DSP.crc24ModeS(bits), rBad = DSP.crc24ModeS(badBits);
  const row = (label, hex, rem, ok, y, col) => {
    roundRect(ctx, R.x + 22, y, R.w - 44, 74, 12); ctx.fillStyle = withAlpha(col, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.3); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, label, R.x + 36, y + 24, { size: 10.4, family: 'mono', weight: 700, color: col, ls: 0.7 });
    text(ctx, hex, R.x + 36, y + 52, { size: 12.4, family: 'mono', weight: 600, color: '#f4f8fd' });
    text(ctx, `kalan 0x${rem.toString(16).toUpperCase().padStart(6, '0')}`, R.x + R.w - 36, y + 34, { size: 11.6, family: 'mono', weight: 700, color: ok ? COL.green : COL.coral, align: 'right' });
    text(ctx, ok ? 'CRC ✓' : 'CRC ✗ — çerçeve atılır', R.x + R.w - 36, y + 56, { size: 12, family: 'mono', weight: 700, color: ok ? COL.green : COL.coral, align: 'right' });
  };
  row('SAĞLAM ÇERÇEVE', ADSB_GOOD, rGood, rGood === 0, R.y + 66, COL.green);
  row(`BOZUK: bit ${badBit} ters çevrildi`, `${ADSB_GOOD.slice(0, 10)}…${ADSB_GOOD.slice(-6)}`, rBad, rBad === 0, R.y + 156, COL.coral);
  text(ctx, 'CRC-24: 24 bit = 6 hex hane ek yük', R.x + 22, R.y + 262, { size: 11, family: 'mono', color: 'rgba(208,224,246,0.6)' });
  text(ctx, 'Uçak adresi DF17 içinde taşınır; CRC tüm çerçeveyi doğrular.', R.x + 22, R.y + 286, { size: 11, family: 'body', color: 'rgba(208,224,246,0.6)' });

  // Alt sol: kavram kartları
  const cards = [
    ['Bölme = kaydırma + XOR', 'İkili alanda toplama ve çıkarma aynıdır: XOR. Donanımda tek yazmaç yeter.', a],
    ['Yakalar, düzeltmez', 'CRC hatayı fark eder; düzeltme için FEC ya da yeniden gönderim (ARQ) gerekir.', COL.amber],
    ['Pekiştirme gücü', 'n bit CRC, 2^−n’den daha iyi rastgele hata yakalama; kısa topaklarda neredeyse kesin.', b],
  ];
  cards.forEach(([tt, ss, c], i) => {
    const x = 60 + i * 498, y = 514, w = 482, h = 212;
    roundRect(ctx, x, y, w, h, 18); ctx.fillStyle = 'rgba(8,14,27,0.74)'; ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.24); ctx.lineWidth = 1.2; ctx.stroke();
    K.flowLine(ctx, x + 24, y + 30, x + w - 24, y + 30, { color: c, t: t + i, speed: 0.4, dots: 3, size: 2.4, dashed: false, alpha: 0.35 });
    text(ctx, tt, x + 24, y + 70, { size: 17, family: 'display', weight: 600, color: c });
    D.paragraph(ctx, ss, x + 24, y + 100, w - 48, { size: 12.6, color: 'rgba(220,232,247,0.74)', lh: 1.5, maxLines: 4 });
    text(ctx, ['XOR', 'HATA', '2^−n'][i], x + w - 24, y + h - 22, { size: 12, family: 'mono', weight: 700, color: withAlpha(c, 0.75), align: 'right' });
  });
}

// ---------- Sahne 4: Bir Çerçevenin Anatomisi ----------
function scene4(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Bir Çerçevenin Anatomisi', 'Başlangıç, başlık, yük, sağlama: alıcı çerçeveyi nasıl bulur ve çözer?');
  const info = DSP.decodeModeS(ADSB_GOOD);
  const pulse = mod(t * 0.55, 1);
  // --- ADS-B ---
  const P = { x: 60, y: 186, w: 1480, h: 176 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: a });
  K.panelHead(ctx, P.x + 22, P.y + 28, 'ADS-B DF17 — 112 BİT (1090 MHz, 1 Mbit/s PPM)', '8 µs preamble + 112 × 1 µs = 120 µs', a);
  const flds = [
    { name: 'DF', bits: 5, col: COL.amber, hex: '8D' },
    { name: 'CA', bits: 3, col: COL.amber, hex: '' },
    { name: 'ICAO', bits: 24, col: COL.cyan, hex: info.icao },
    { name: 'ME · TC=' + info.tc, bits: 56, col: b, hex: '202CC371C32CE057' },
    { name: 'CRC-24', bits: 24, col: COL.green, hex: '6098' },
  ];
  // preamble kutusu ayrı
  const bx0 = P.x + 22, by0 = P.y + 62, bw = P.w - 44, bh = 46;
  let xcur = bx0;
  roundRect(ctx, xcur, by0, 86, bh, 8); ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'PREAMBLE', xcur + 43, by0 + 21, { size: 9.6, family: 'mono', weight: 700, color: 'rgba(220,232,247,0.8)', align: 'center' });
  text(ctx, '8 µs', xcur + 43, by0 + 36, { size: 9.6, family: 'mono', color: 'rgba(208,224,246,0.55)', align: 'center' });
  xcur += 92;
  const avail = bx0 + bw - xcur;
  const activeField = Math.floor(pulse * flds.length) % flds.length;
  flds.forEach((f, i) => {
    const fw = (f.bits / 112) * avail;
    const on = i === activeField;
    D.roundRect(ctx, xcur, by0, fw - 3, bh, 8);
    ctx.fillStyle = withAlpha(f.col, on ? 0.42 : 0.16); ctx.fill();
    ctx.strokeStyle = withAlpha(f.col, on ? 0.95 : 0.4); ctx.lineWidth = on ? 1.8 : 1; ctx.stroke();
    const label = f.bits >= 24 || on ? f.name : '';
    if (label) text(ctx, label, xcur + fw / 2, by0 + 20, { size: f.bits >= 56 ? 11.2 : 10.2, family: 'mono', weight: 700, color: on ? '#fff' : 'rgba(232,240,252,0.86)', align: 'center', maxWidth: fw - 12 });
    text(ctx, `${f.bits} bit`, xcur + fw / 2, by0 + 36, { size: 9.2, family: 'mono', color: 'rgba(220,232,247,0.62)', align: 'center' });
    if (f.bits < 24) text(ctx, f.name, xcur + fw / 2, by0 - 10, { size: 9.4, family: 'mono', weight: 700, color: f.col, align: 'center' });
    xcur += fw;
  });
  // hex satırı
  text(ctx, 'hex', P.x + 24, P.y + 138, { size: 10.2, family: 'mono', color: 'rgba(208,224,246,0.5)' });
  text(ctx, ADSB_GOOD.slice(0, 2) + ' ' + ADSB_GOOD.slice(2, 8) + ' ' + ADSB_GOOD.slice(8, 22) + ' ' + ADSB_GOOD.slice(22, 36), P.x + 64, P.y + 138, { size: 13.2, family: 'mono', weight: 600, color: '#f4f8fd' });
  text(ctx, `ICAO ${info.icao}  ·  çağrı işareti ${info.callsign}  ·  CRC ✓`, P.x + P.w - 24, P.y + 138, { size: 12, family: 'mono', weight: 700, color: COL.green, align: 'right' });
  // tarama imleci
  const scanX = bx0 + 92 + mod(t * 0.16, 1) * avail;
  line(ctx, scanX, by0 - 4, scanX, by0 + bh + 4, { color: '#fff', lw: 1.6, alpha: 0.7 });

  // --- APT satırı ---
  const Q = { x: 60, y: 378, w: 1480, h: 172 };
  K.frame(ctx, Q.x, Q.y, Q.w, Q.h, { corners: b });
  K.panelHead(ctx, Q.x + 22, Q.y + 28, 'NOAA APT SATIRI — 2080 PİKSEL (0,5 sn, 4160 piksel/sn)', 'İki görüntü kanalı + senkron + telemetri', b);
  const aptF = [
    { n: 'Sync A', p: 39, c: COL.amber, full: true },
    { n: 'Space A', p: 47, c: '#3a4760' },
    { n: 'Video A · 909 px', p: 909, c: COL.cyan, full: true },
    { n: 'Telem A', p: 45, c: COL.violet },
    { n: 'Sync B', p: 39, c: COL.amber, full: true },
    { n: 'Space B', p: 47, c: '#3a4760' },
    { n: 'Video B · 909 px', p: 909, c: COL.green, full: true },
    { n: 'Telem B', p: 45, c: COL.violet },
  ];
  let ax = Q.x + 22; const aw = Q.w - 44, ay = Q.y + 74, ah = 44;
  const aptScan = mod(t * 0.5, 1);
  aptF.forEach((f, i) => {
    const fw = (f.p / 2080) * aw;
    D.roundRect(ctx, ax, ay, fw - 1.5, ah, 5);
    ctx.fillStyle = withAlpha(f.c, f.full ? 0.3 : 0.22); ctx.fill();
    ctx.strokeStyle = withAlpha(f.c, 0.6); ctx.lineWidth = 1; ctx.stroke();
    if (fw > 60) text(ctx, f.n, ax + fw / 2, ay + 27, { size: 10.2, family: 'mono', weight: 700, color: '#f4f8fd', align: 'center', maxWidth: fw - 8 });
    else {
      const ly = i % 2 ? ay - 12 : ay + ah + 18;
      line(ctx, ax + fw / 2, ay + (i % 2 ? 0 : ah), ax + fw / 2, ly + (i % 2 ? 4 : -10), { color: withAlpha(f.c, 0.55), lw: 1 });
      text(ctx, f.n.replace(' · 909 px', ''), ax + fw / 2, ly, { size: 9.2, family: 'mono', weight: 700, color: f.c, align: 'center' });
    }
    ax += fw;
  });
  const aptX = Q.x + 22 + aptScan * aw;
  line(ctx, aptX, ay - 6, aptX, ay + ah + 6, { color: '#fff', lw: 2 });
  const aptPhase = aptF.find((f, i) => { let acc = 0; for (let j = 0; j <= i; j++) { const ff = aptF[j]; if (aptScan * 2080 >= acc && aptScan * 2080 < acc + ff.p) return true; acc += ff.p; } return false; });
  text(ctx, 'Sync A: 7 çevrim 1040 Hz kare dalga (39 px)  ·  Sync B: 7 darbe 832 darbe/sn (39 px)', Q.x + 22, Q.y + Q.h - 20, { size: 11.2, family: 'mono', color: 'rgba(208,224,246,0.62)' });
  text(ctx, `şu anki alan: ${aptPhase ? aptPhase.n : '—'}`, Q.x + Q.w - 24, Q.y + Q.h - 20, { size: 11.6, family: 'mono', weight: 700, color: '#f4f8fd', align: 'right' });

  // --- Alt: preamble ve PPM bit ---
  const B = { x: 60, y: 566, w: 1480, h: 174 };
  K.frame(ctx, B.x, B.y, B.w, B.h, { corners: COL.green });
  K.panelHead(ctx, B.x + 22, B.y + 28, 'PREAMBLE (8 µs) ve PPM SEMBOLÜ (1 µs/bit)', 'Darbe ilk yarıda → 1 · ikinci yarıda → 0', COL.green);
  // preamble zaman çizgisi 0..8 µs → 0..440 px
  const px0 = B.x + 36, py0 = B.y + 78, sc = 54; // px/µs
  line(ctx, px0, py0 + 34, px0 + 8 * sc, py0 + 34, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  [0, 1, 3.5, 4.5].forEach((us, i) => {
    const x = px0 + us * sc;
    ctx.fillStyle = withAlpha(a, 0.7 + 0.25 * Math.sin(t * 4 + i)); ctx.fillRect(x, py0, sc * 0.5, 34);
    text(ctx, `${K.fmt(us, 1)} µs`, x + sc * 0.25, py0 + 52, { size: 9.8, family: 'mono', weight: 600, color: 'rgba(208,224,246,0.62)', align: 'center' });
  });
  for (let us = 0; us <= 8; us++) { const x = px0 + us * sc; line(ctx, x, py0 + 30, x, py0 + 38, { color: 'rgba(255,255,255,0.25)', lw: 1 }); }
  text(ctx, '0.5 µs darbeler: 0 · 1.0 · 3.5 · 4.5 µs', px0, py0 - 10, { size: 10.6, family: 'mono', weight: 700, color: a });
  // PPM bit örnekleri
  const bx1 = B.x + 560;
  const ppmBit = (x, bit, label) => {
    const y = B.y + 66, w = 170, h = 56;
    roundRect(ctx, x, y, w, h, 10); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1; ctx.stroke();
    const half = w / 2;
    line(ctx, x + half, y + 6, x + half, y + h - 6, { color: withAlpha(COL.amber, 0.5), lw: 1.2, dash: [4, 4] });
    ctx.fillStyle = COL.green; ctx.fillRect(x + (bit ? 14 : half + 14), y + 12, 56, 32);
    text(ctx, label, x + w / 2, y + h + 20, { size: 11, family: 'mono', weight: 700, color: COL.green, align: 'center' });
  };
  text(ctx, 'PPM SEMBOLÜ', bx1 - 190, B.y + 72, { size: 10.4, family: 'mono', weight: 700, color: 'rgba(208,224,246,0.55)' });
  ppmBit(bx1, 1, 'bit 1 → ilk yarı');
  ppmBit(bx1 + 190, 0, 'bit 0 → ikinci yarı');
  // akan bitler
  const fx = B.x + 1000, fy = B.y + 88;
  const flowBits = [1, 0, 0, 0, 1, 1, 0, 1, 1, 0, 1, 0];
  flowBits.forEach((bb, i) => {
    const s = mod(t * 0.5 + i / flowBits.length, 1);
    const x = fx + s * 420, y = fy + Math.sin(s * TAU * 2 + i) * 8;
    const fade = Math.min(1, s * 8, (1 - s) * 8);
    D.glowDot(ctx, x, y, 3.4, bb ? COL.green : COL.amber, 10, fade);
    if (fade > 0.4) text(ctx, String(bb), x, y - 12, { size: 10.6, family: 'mono', weight: 700, color: bb ? COL.green : COL.amber, align: 'center', alpha: fade });
  });
  text(ctx, 'çerçeve akışı →', fx + 420, fy + 26, { size: 10.4, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'right' });
  text(ctx, 'Alıcı: eşsiz sözcük/başlangıç deseni ara → uzunluğu oku → topla → CRC/FEC sına → çöz.', B.x + 22, B.y + B.h - 14, { size: 11.2, family: 'body', color: 'rgba(208,224,246,0.62)' });
}

export function renderCh08(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
