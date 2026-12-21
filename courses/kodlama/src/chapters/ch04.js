// Bölüm 04 — Galois Cisimleri ve Reed-Solomon (5 sahne)
import * as D from '../engine/draw.js';
import { bitRow, bitCell, flowDots, clamp, withAlpha, roundRect, text, TAU, mod, pulse } from '../engine/code-vis.js';
import { GF_EXP, GF_LOG, gfMul, gfInv, gfPow, hex2, rsGenerator } from '../labs/cores/gf256.js';
import { rsEncode, rsDecodeErrors, pseudoRandomBytes, rsSyndromes } from '../labs/cores/rs.js';

const { appear } = D;
const AM = '#fbbf24', VI = '#a78bfa', RO = '#fb7185', CY = '#5ad7e8';

// RS(7,3) kısa örnek (nsym=4)
const M7 = [0x12, 0x34, 0x56];
const CW7 = rsEncode(M7, 4); // 12 34 56 37 E6 78 D9
const G7 = rsGenerator(4); // 5 katsayı
// RS(255,223) gerçek demo: 6 hata
const RS_DEMO = (() => {
  const msg = pseudoRandomBytes(223, 5);
  const cw = rsEncode(msg, 32);
  const rx = cw.slice();
  const errs = [7, 44, 88, 133, 177, 220];
  errs.forEach((p, i) => { rx[p] ^= 0x11 + i * 23; });
  const dec = rsDecodeErrors(rx, 32, 255);
  return { msg, cw, rx, dec, errs };
})();

// ---------- Sahne 1: Baytlar ve Patlama Hataları ----------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Baytlar ve Patlama Hataları', 'Bir çizik art arda bitleri vurur. Bitleri bayt sembollere toplayınca patlama, birkaç sembol hatasına dönüşür.');
  // 24 bitlik bant, kayan patlama
  const nBits = 24;
  const bitVals = Array.from({ length: nBits }, (_, i) => (Math.sin(i * 3.7 + 2) > 0 ? 1 : 0));
  const burstStart = 4 + Math.floor((t * 0.55) % 10); // 4..13
  const burstLen = 9;
  const errSet = new Set();
  for (let i = burstStart; i < Math.min(nBits, burstStart + burstLen); i++) errSet.add(i);
  const L = { x: 52, y: 170, w: 1496, h: 290 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'KANALDA PATLAMA HATASI — 24 BİT (3 BAYT)', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.3 });
  text(ctx, `9 ardışık bit bozuk (kırmızı bölge)`, L.x + L.w - 24, L.y + 32, { size: 12, family: 'mono', weight: 600, color: RO, align: 'right' });
  const cell = 50, gap = 9, x0 = L.x + 40;
  // bant gradyanı
  const bg = ctx.createLinearGradient(0, L.y + 66, 0, L.y + 142);
  bg.addColorStop(0, 'rgba(255,255,255,0.02)'); bg.addColorStop(1, 'rgba(255,255,255,0.05)');
  D.roundRect(ctx, L.x + 32, L.y + 62, nBits * (cell + gap) - gap + 16, 96, 14); ctx.fillStyle = bg; ctx.fill();
  const rxBits = bitVals.map((v, i) => (errSet.has(i) ? 1 - v : v));
  const centers = bitRow(ctx, x0, L.y + 84, rxBits, { cell, gap, color: b, error: errSet, size: 22, r: 11, glow: 8 });
  // bayt sınırları
  for (let by = 0; by < 3; by++) {
    const bx0 = x0 + by * 8 * (cell + gap) - 6;
    const bxw = 8 * (cell + gap) - gap + 12;
    ctx.save(); ctx.strokeStyle = withAlpha(a, 0.5); ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.moveTo(bx0, L.y + 152); ctx.lineTo(bx0 + bxw, L.y + 152); ctx.lineTo(bx0 + bxw, L.y + 184); ctx.moveTo(bx0 + bxw, L.y + 170); ctx.lineTo(bx0, L.y + 170); ctx.lineTo(bx0, L.y + 152); ctx.stroke(); ctx.restore();
    const hit = [...errSet].some((i) => Math.floor(i / 8) === by);
    text(ctx, `bayt ${by + 1}`, bx0 + bxw / 2, L.y + 206, { size: 11.4, family: 'mono', weight: 600, color: hit ? RO : a, align: 'center' });
  }
  text(ctx, 'Kayan patlama penceresi: bir çizik 9 biti birden bozar', x0, L.y + 244, { size: 12.2, family: 'body', color: 'rgba(214,228,246,0.68)' });
  text(ctx, 'Bit düzeyinde 9 hata → sembol düzeyinde yalnızca 2–3 bayt hata', L.x + L.w - 24, L.y + 244, { size: 12.4, family: 'mono', weight: 600, color: a, align: 'right' });

  // Alt sol: Hamming sınırı vs RS
  const P1 = { x: 52, y: 480, w: 730, h: 264 };
  D.panel(ctx, P1.x, P1.y, P1.w, P1.h, { fill: 'rgba(8,15,27,0.78)', stroke: withAlpha(RO, 0.22), r: 20 });
  text(ctx, 'BİT DÜZEYİNDE KOD: HAMMING', P1.x + 24, P1.y + 32, { size: 11, family: 'mono', weight: 600, color: RO, ls: 1.2 });
  text(ctx, 'Her hata ayrı bit sayılır; 9 ardışık hata 2–3 kod kelimesini birden devirir.', P1.x + 24, P1.y + 62, { size: 12.2, family: 'body', color: 'rgba(214,228,246,0.7)' });
  for (let k = 0; k < 9; k++) {
    const bx = P1.x + 28 + k * 44;
    bitCell(ctx, bx, P1.y + 82, 36, 36, 1, { color: RO, size: 17, r: 8, glow: 6, error: true });
  }
  text(ctx, '9 ayrı bit hatası → t = 1 sınırının çok üstünde ✗', P1.x + 28, P1.y + 154, { size: 13, family: 'mono', weight: 600, color: RO });
  D.paragraph(ctx, 'Hamming(7,4) 7 bitlik kelimede 1 bit düzeltir; patlama hatalarına karşı çaresizdir. Çözüm: bit gruplarını geniş bir cisimde sembol saymak.', P1.x + 28, P1.y + 184, P1.w - 56, { size: 11.8, family: 'body', color: 'rgba(214,228,246,0.68)', lh: 1.4, maxLines: 2 });

  // Alt sağ: RS yolu
  const P2 = { x: 808, y: 480, w: 740, h: 264 };
  D.panel(ctx, P2.x, P2.y, P2.w, P2.h, { fill: 'rgba(8,15,27,0.78)', stroke: withAlpha(a, 0.26), r: 20 });
  text(ctx, 'SEMBOL DÜZEYİNDE KOD: REED-SOLOMON', P2.x + 24, P2.y + 32, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.2 });
  text(ctx, 'Bir bayt = GF(256)’da bir sembol; 9 bitlik patlama en fazla 2–3 sembolü bozar.', P2.x + 24, P2.y + 62, { size: 12.2, family: 'body', color: 'rgba(214,228,246,0.7)' });
  for (let s = 0; s < 3; s++) {
    const bx = P2.x + 30 + s * 176;
    const hit = s !== 1;
    D.roundRect(ctx, bx, P2.y + 82, 164, 58, 12); ctx.fillStyle = hit ? withAlpha(RO, 0.13) : withAlpha(a, 0.1); ctx.fill();
    ctx.strokeStyle = hit ? withAlpha(RO, 0.6) : withAlpha(a, 0.5); ctx.lineWidth = 1.6; ctx.stroke();
    text(ctx, hit ? '× bozuk bayt' : 'sağlam bayt', bx + 82, P2.y + 106, { size: 13, family: 'display', weight: 600, color: hit ? RO : a, align: 'center' });
    text(ctx, `sembol ${s + 1}`, bx + 82, P2.y + 128, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.58)', align: 'center' });
  }
  text(ctx, '3 sembol hatası → RS(255,223) t = 16 sınırı içinde rahatça düzeltilir ✓', P2.x + 28, P2.y + 170, { size: 13, family: 'mono', weight: 600, color: a });
  D.paragraph(ctx, 'RS, n = 2ᵐ − 1 = 255 sembollük blokta n − k = 2t denetim sembolüyle t sembol hatası düzeltir: her sembol m bit taşır.', P2.x + 28, P2.y + 196, P2.w - 56, { size: 11.8, family: 'body', color: 'rgba(214,228,246,0.68)', lh: 1.38, maxLines: 2 });
  flowDots(ctx, (s) => [x0 + s * (nBits * (cell + gap) - gap), L.y + 132], t, { count: 6, speed: 0.14, color: b, color2: RO, r: 2.6 });
}

// ---------- Sahne 2: GF(256) Aritmetiği ----------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('GF(256) Aritmetiği', 'Baytlar x⁸+x⁴+x³+x²+1 (0x11D) modunda polinom; toplama XOR, çarpma log toplamı (mod 255).');
  const A = 0x57, B = 0x83;
  const la = GF_LOG[A], lb = GF_LOG[B], lc = (la + lb) % 255;
  const prod = gfMul(A, B), sum = A ^ B, inv = gfInv(A);
  const L = { x: 52, y: 170, w: 800, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'α ÇARPMA ÇEMBERİ — 255 SIFIRDIŞI ELEMAN', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.25 });
  // byte satırları
  const rows = [
    ['A', A, la, b], ['B', B, lb, VI],
  ];
  rows.forEach(([lb2, v, lg, c], i) => {
    const y = L.y + 62 + i * 54;
    text(ctx, `${lb2} = 0x${hex2(v)} = α^${lg}`, L.x + 30, y + 22, { size: 12.6, family: 'mono', weight: 600, color: c });
    const bits = Array.from({ length: 8 }, (_, k) => (v >> (7 - k)) & 1);
    bitRow(ctx, L.x + 250, y, bits, { cell: 28, gap: 5, color: c, size: 13, r: 6 });
  });
  // Çember
  const cx = L.x + 330, cy = L.y + 334, rad = 118;
  D.circle(ctx, cx, cy, rad, { stroke: 'rgba(255,255,255,0.16)', lw: 1.6 });
  D.circle(ctx, cx, cy, rad - 20, { stroke: 'rgba(255,255,255,0.06)', lw: 1 });
  const ang = (e) => -Math.PI / 2 + (e / 255) * TAU;
  for (let e = 0; e < 255; e += 5) {
    const x1 = cx + Math.cos(ang(e)) * (rad - 5), y1 = cy + Math.sin(ang(e)) * (rad - 5);
    const x2 = cx + Math.cos(ang(e)) * (rad + 4), y2 = cy + Math.sin(ang(e)) * (rad + 4);
    D.line(ctx, x1, y1, x2, y2, { color: e % 25 === 0 ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.13)', lw: e % 25 === 0 ? 1.4 : 1 });
  }
  // dönen dış tarama yayı
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 0.5);
  ctx.strokeStyle = withAlpha(a, 0.35); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(0, 0, rad + 16, 0, 0.7); ctx.stroke();
  ctx.restore();
  const marker = (e, col, label, rr = 6) => {
    const x = cx + Math.cos(ang(e)) * rad, y = cy + Math.sin(ang(e)) * rad;
    D.glowDot(ctx, x, y, rr, col, 16, 1);
    text(ctx, label, cx + Math.cos(ang(e)) * (rad + 34), cy + Math.sin(ang(e)) * (rad + 34), { size: 11.4, family: 'mono', weight: 600, color: col, align: 'center', baseline: 'middle' });
  };
  marker(0, 'rgba(255,255,255,0.65)', '1');
  marker(la, b, `A α^${la}`);
  marker(lb, VI, `B α^${lb}`);
  marker(lc, a, `A·B α^${lc}`, 7);
  // yaylar
  const arc = (e0, e1, col, lw) => {
    const d = ((e1 - e0) % 255 + 255) % 255;
    ctx.save(); ctx.strokeStyle = withAlpha(col, 0.55); ctx.lineWidth = lw;
    ctx.beginPath(); ctx.arc(cx, cy, rad, ang(e0), ang(e0 + Math.max(0.03, d))); ctx.stroke(); ctx.restore();
  };
  arc(la, lc, b, 2.4);
  arc(lb, lc, VI, 2.4);
  flowDots(ctx, (s) => { const e = la + (((lc - la) % 255 + 255) % 255) * s; return [cx + Math.cos(ang(e)) * rad, cy + Math.sin(ang(e)) * rad]; }, t, { count: 3, speed: 0.35, color: b, r: 2.4 });
  // log toplamı (çember altı)
  text(ctx, `α^${la} · α^${lb} = α^(${la}+${lb}) = α^(436 mod 255) = α^${lc}`, cx, cy + rad + 62, { size: 12.2, family: 'mono', weight: 600, color: '#f4f8fd', align: 'center' });
  text(ctx, `→ 0x${hex2(prod)}`, cx, cy + rad + 94, { size: 25, family: 'display', weight: 600, color: a, align: 'center' });

  // Sağ: kurallar ve hesap kartları
  const R = { x: 876, y: 170, w: 672, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'CİSİM ARİTMETİĞİ — ÜÇ SATIRDA', R.x + 24, R.y + 32, { size: 11.2, family: 'mono', weight: 600, color: b, ls: 1.25 });
  // Toplama
  const card = (y, h, title, col, fn) => {
    D.roundRect(ctx, R.x + 24, y, R.w - 48, h, 14); ctx.fillStyle = withAlpha(col, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.24); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, title, R.x + 42, y + 28, { size: 10.6, family: 'mono', weight: 600, color: col, ls: 1.1 });
    fn(y + 42);
  };
  card(R.y + 54, 118, '1 · TOPLAMA = XOR (bit düzeyinde)', b, (y) => {
    text(ctx, '0x57 ⊕ 0x83 = 0xD4', R.x + 42, y + 30, { size: 22, family: 'mono', weight: 600, color: '#f4f8fd' });
    text(ctx, 'Her eleman kendinin tersi: a ⊕ a = 0. Taşıma yok, bitler bağımsız.', R.x + 42, y + 58, { size: 12, family: 'body', color: 'rgba(214,228,246,0.68)' });
  });
  card(R.y + 188, 168, '2 · ÇARPMA = LOG TOPLAMA (mod 255)', a, (y) => {
    text(ctx, 'log(0x57)=189, log(0x83)=247', R.x + 42, y + 26, { size: 15, family: 'mono', weight: 600, color: '#f4f8fd' });
    text(ctx, '(189 + 247) mod 255 = 181 → α¹⁸¹ = 0x31', R.x + 42, y + 56, { size: 15, family: 'mono', weight: 600, color: a });
    text(ctx, 'α²⁵⁵ = 1 olduğundan üsler mod 255 toplanır; çarpma donanımda tablo + toplayıcıdır.', R.x + 42, y + 86, { size: 11.8, family: 'body', color: 'rgba(214,228,246,0.66)' });
    text(ctx, '0x57 · 0x83 = 0x31', R.x + 42, y + 112, { size: 17, family: 'mono', weight: 600, color: b });
  });
  card(R.y + 372, 116, '3 · TERS = α^(255 − log a)', VI, (y) => {
    text(ctx, `0x57⁻¹ = α^${(255 - la) % 255} = 0x${hex2(inv)}  →  0x57 · 0x${hex2(inv)} = 0x01`, R.x + 42, y + 28, { size: 14.4, family: 'mono', weight: 600, color: '#f4f8fd' });
    text(ctx, 'a²⁵⁴ = a⁻¹; sıfırın tersi yoktur. Bölme = ters ile çarpma.', R.x + 42, y + 54, { size: 11.8, family: 'body', color: 'rgba(214,228,246,0.66)' });
  });
  text(ctx, 'İlkel polinom: p(x) = x⁸ + x⁴ + x³ + x² + 1 = 0x11D · AES polinomu 0x11B ilkel değildir, karıştırılmaz.', R.x + 24, R.y + 530, { size: 11.4, family: 'mono', color: 'rgba(214,228,246,0.62)' });
}

// ---------- Sahne 3: Reed-Solomon Kodları (1960) ----------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Reed-Solomon Kodları (1960)', 'Mesajı polinom say, noktalarda değerlendir: g(x) kökleri olan her kod kelimesi “sıfır sendrom” verir. Kısaltılmış RS(7,3) örneği.');
  // Döngü: hata yok / konum 1..7'de 1 hata
  const cyc = Math.floor((t * 0.34) % 8);
  const errP = cyc === 0 ? -1 : cyc - 1;
  const rx = CW7.slice(); if (errP >= 0) rx[errP] ^= 0x5a;
  const syn = rsSyndromes(rx, 4, 0);

  const L = { x: 52, y: 170, w: 900, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'SİSTEMLİ RS(7,3) — 3 SEMBOL MESAJ + 4 PARİTE', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.22 });
  // mesaj polinomu
  text(ctx, 'Mesaj m(x) = 0x12·x² + 0x34·x + 0x56', L.x + 36, L.y + 72, { size: 13.2, family: 'mono', color: 'rgba(226,236,250,0.82)' });
  // kod kelimesi hücreleri (hex)
  const n = 7, cwCell = 78, cwGap = 16, cx0 = L.x + 38, cy0 = L.y + 114;
  text(ctx, 'KOD KELİMESİ c = [ m₀ m₁ m₂ | r₀ r₁ r₂ r₃ ]  (alınan r durumu)', L.x + 38, cy0 - 12, { size: 10.8, family: 'mono', color: 'rgba(214,228,246,0.58)' });
  for (let i = 0; i < n; i++) {
    const x = cx0 + i * (cwCell + cwGap);
    const isData = i < 3;
    const onErr = i === errP;
    const col = onErr ? RO : (isData ? a : CY);
    D.roundRect(ctx, x, cy0, cwCell, 70, 12); ctx.fillStyle = withAlpha(col, onErr ? 0.2 : 0.1); ctx.fill();
    ctx.strokeStyle = withAlpha(col, onErr ? 0.9 : 0.5); ctx.lineWidth = onErr ? 2 : 1.4; ctx.stroke();
    text(ctx, `0x${hex2(rx[i])}`, x + cwCell / 2, cy0 + 38, { size: 19, family: 'mono', weight: 600, color: onErr ? '#ffe4e6' : '#f4f9fe', align: 'center' });
    text(ctx, isData ? `m${i}` : `p${i - 3}`, x + cwCell / 2, cy0 + 88, { size: 10.8, family: 'mono', weight: 600, color: col, align: 'center' });
    text(ctx, `x^${n - 1 - i}`, x + cwCell / 2, cy0 + 104, { size: 9.4, family: 'mono', color: 'rgba(214,228,246,0.42)', align: 'center' });
  }
  text(ctx, errP >= 0 ? `hata: sembol ${errP + 1} (0x${hex2(CW7[errP])} → 0x${hex2(rx[errP])})` : 'hata yok', L.x + L.w - 36, cy0 + 38, { size: 12, family: 'mono', weight: 600, color: errP >= 0 ? RO : a, align: 'right' });
  // üretici polinom
  text(ctx, 'Üretici g(x) = (x−α⁰)(x−α¹)(x−α²)(x−α³)', L.x + 36, L.y + 254, { size: 12.6, family: 'mono', weight: 500, color: 'rgba(226,236,250,0.8)' });
  for (let i = 0; i < G7.length; i++) {
    const x = L.x + 38 + i * 74;
    D.roundRect(ctx, x, L.y + 268, 62, 42, 9); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.stroke();
    text(ctx, hex2(G7[i]), x + 31, L.y + 295, { size: 14, family: 'mono', weight: 600, color: '#eaf2fc', align: 'center' });
  }
  text(ctx, 'g(x) katsayıları (azalan derece) · 4. derece → 4 kök', L.x + 440, L.y + 294, { size: 11.4, family: 'mono', color: 'rgba(214,228,246,0.6)' });
  // değerlendirme tablosu (sendromlar)
  const ty = L.y + 334;
  text(ctx, 'KÖKLERDE DEĞERLENDİRME — SENDROM S_j = r(αʲ),  j = 0…3', L.x + 36, ty, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.05 });
  const rowX = L.x + 38, rowW = L.w - 76;
  for (let j = 0; j < 4; j++) {
    const bx = rowX + j * (rowW / 4 + 2), bw = rowW / 4 - 8, by = ty + 14;
    const zero = syn[j] === 0;
    D.roundRect(ctx, bx, by, bw, 74, 11); ctx.fillStyle = withAlpha(zero ? a : RO, 0.08 + 0.06 * Math.sin(t * 4 + j)); ctx.fill();
    ctx.strokeStyle = withAlpha(zero ? a : RO, zero ? 0.35 : 0.6); ctx.lineWidth = 1.2; ctx.stroke();
    text(ctx, `r(α^${j})`, bx + 14, by + 24, { size: 11.4, family: 'mono', weight: 600, color: zero ? a : RO });
    text(ctx, `0x${hex2(syn[j])}`, bx + 14, by + 52, { size: 19, family: 'mono', weight: 600, color: '#f4f9fe' });
    text(ctx, zero ? '✓ 0' : '≠ 0', bx + bw - 14, by + 52, { size: 13, family: 'mono', weight: 600, color: zero ? a : RO, align: 'right' });
  }
  // alt: hata yakalama yorumu
  const ey = L.y + 458;
  D.roundRect(ctx, L.x + 36, ey, L.w - 72, 86, 14);
  ctx.fillStyle = withAlpha(errP >= 0 ? RO : a, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(errP >= 0 ? RO : a, 0.3); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, errP >= 0 ? 'SENDROM SIFIR DEĞİL → HATA VAR! Değerler tek bir hata deseninin imzasıdır.' : 'SENDROM SIFIR → ALINAN KELİME GEÇERLİ BİR KOD KELİMESİ ✓', L.x + 54, ey + 32, { size: 14.6, family: 'display', weight: 600, color: errP >= 0 ? RO : a });
  text(ctx, errP >= 0 ? '4 sendrom, bilinmeyen konum + büyüklük (2 bilinmeyen) için fazlasıyla yeter: evet 4 = 2t.' : 'Hata yokken tüm değerlendirmeler sıfırdır; c(αʲ) = m(αʲ)g(αʲ) = 0.', L.x + 54, ey + 60, { size: 12, family: 'body', color: 'rgba(214,228,246,0.68)' });
  flowDots(ctx, (s) => [cx0 + s * (7 * (cwCell + cwGap) - cwGap), cy0 + 34], t, { count: 4, speed: 0.14, color: b, color2: RO, r: 2.4 });

  // Sağ: nokta değerlendirme kavramı
  const R = { x: 976, y: 170, w: 572, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'KAVRAM: DEĞERLERDEN POLİNOMU GERİ KUR', R.x + 24, R.y + 32, { size: 11.2, family: 'mono', weight: 600, color: VI, ls: 1.15 });
  // α^j düğümleri etrafında
  const cx = R.x + R.w / 2, cy = R.y + 208, rr = 108;
  D.circle(ctx, cx, cy, rr, { stroke: 'rgba(255,255,255,0.12)', lw: 1.4, dash: [4, 6] });
  for (let j = 0; j < 7; j++) {
    const ang = -Math.PI / 2 + (j / 7) * TAU;
    const x = cx + Math.cos(ang) * rr, y = cy + Math.sin(ang) * rr;
    const isPoint = j < 4;
    D.circle(ctx, x, y, 22, { fill: withAlpha(isPoint ? b : a, 0.14), stroke: withAlpha(isPoint ? b : a, 0.7), lw: 1.6 });
    text(ctx, `α^${j}`, x, y + 5, { size: 11.4, family: 'mono', weight: 600, color: isPoint ? b : a, align: 'center' });
  }
  // merkez polinom
  D.circle(ctx, cx, cy, 50, { fill: 'rgba(8,15,27,0.92)', stroke: withAlpha(a, 0.55), lw: 1.8 });
  text(ctx, 'c(x)', cx, cy + 2, { size: 24, family: 'display', weight: 600, color: '#f4f9fe', align: 'center' });
  text(ctx, 'derece < 7', cx, cy + 24, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'center' });
  flowDots(ctx, (s) => [cx + Math.cos(TAU * s) * rr, cy + Math.sin(TAU * s) * rr], t, { count: 5, speed: 0.1, color: b, r: 2.4 });
  // alt metinler
  D.paragraph(ctx, 'Bir RS kod kelimesi, derecesi n’den küçük bir c(x) polinomunun n = 2ᵐ − 1 noktadaki değerleridir. 2t bozuk değer bile, k dereceli doğru polinomu benzersiz belirlemeye yetmez mi? Tam tersi: noktaları birleştiren polinomu bulmak için fazlalık yeterlidir.', R.x + 26, R.y + 344, R.w - 52, { size: 12.2, family: 'body', weight: 500, color: 'rgba(216,229,245,0.74)', lh: 1.5, maxLines: 5 });
  D.roundRect(ctx, R.x + 24, R.y + 468, R.w - 48, 84, 14); ctx.fillStyle = withAlpha(a, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.22); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'Reed & Solomon, 1960 · “Polynomial Codes over Certain Finite Fields”', R.x + 42, R.y + 496, { size: 11.6, family: 'mono', weight: 600, color: a });
  text(ctx, 'SIAM Journal · n = 2ᵐ − 1, d_min = n − k + 1 (MDS)', R.x + 42, R.y + 520, { size: 11.4, family: 'mono', color: 'rgba(214,228,246,0.66)' });
}

// ---------- Sahne 4: Berlekamp-Massey, Chien, Forney ----------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Berlekamp-Massey, Chien, Forney', 'Cebirsel dedektiflik: sendromlar → hata bulucu polinom → kökler → hata büyüklükleri. Örnek: RS(255,223)’te 6 bayt hata.');
  const d = RS_DEMO.dec;
  const active = Math.floor((t * 0.45) % 4);
  const L = { x: 52, y: 170, w: 1010, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'DÖRT ADIM — GERÇEK RS(255,223) ÇÖZÜMÜ (6 HATA)', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.2 });
  text(ctx, 'GF(256) · 0x11D · 32 sendrom · t = 16', L.x + L.w - 24, L.y + 32, { size: 11.6, family: 'mono', color: 'rgba(214,228,246,0.62)', align: 'right' });
  const steps = [
    { no: '1', ttl: 'SENDROM', sub: 'S_j = r(αʲ), j = 0…31', col: b },
    { no: '2', ttl: 'BERLEKAMP–MASSEY', sub: 'Λ(x) hata bulucu polinom', col: VI },
    { no: '3', ttl: 'CHIEN ARAMASI', sub: 'Λ(X⁻¹)=0 kökleri = konumlar', col: a },
    { no: '4', ttl: 'FORNEY', sub: 'e = X·Ω(X⁻¹)/Λ′(X⁻¹)', col: '#fbbf24' },
  ];
  const stepY0 = L.y + 54, stepH = 96, stepGap = 8;
  steps.forEach((st, i) => {
    const y = stepY0 + i * (stepH + stepGap);
    const on = i === active;
    D.roundRect(ctx, L.x + 24, y, L.w - 48, stepH, 14);
    ctx.fillStyle = on ? withAlpha(st.col, 0.1) : 'rgba(255,255,255,0.025)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(st.col, 0.55) : 'rgba(255,255,255,0.07)'; ctx.lineWidth = on ? 1.6 : 1; ctx.stroke();
    D.circle(ctx, L.x + 58, y + 36, 17, { fill: withAlpha(st.col, 0.18), stroke: withAlpha(st.col, 0.7), lw: 1.4 });
    text(ctx, st.no, L.x + 58, y + 37, { size: 14, family: 'mono', weight: 700, color: st.col, align: 'center', baseline: 'middle' });
    text(ctx, st.ttl, L.x + 88, y + 34, { size: 13.8, family: 'display', weight: 600, color: '#f4f9fe' });
    text(ctx, st.sub, L.x + 88, y + 56, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.62)' });

    if (i === 0) {
      // sendromlardan 8 örnek
      for (let j = 0; j < 8; j++) {
        const bx = L.x + 340 + j * 62;
        D.roundRect(ctx, bx, y + 16, 52, 28, 7); ctx.fillStyle = withAlpha(d.syndromes[j] === 0 ? 'rgba(255,255,255,0.06)' : b, 0.16 + 0.1 * (Math.sin(t * 3 + j) > 0 ? 1 : 0)); ctx.fill();
        ctx.strokeStyle = withAlpha(b, 0.3); ctx.lineWidth = 1; ctx.stroke();
        text(ctx, hex2(d.syndromes[j]), bx + 26, y + 35, { size: 11.4, family: 'mono', weight: 600, color: '#eff6ff', align: 'center' });
      }
      text(ctx, 'ilk 8 sendrom (32’den) — çoğu sıfır dışı', L.x + 340, y + 78, { size: 11, family: 'body', color: 'rgba(214,228,246,0.62)' });
    } else if (i === 1) {
      // Λ katsayıları
      for (let k = 0; k < d.lambda.length; k++) {
        const bx = L.x + 340 + k * 76;
        D.roundRect(ctx, bx, y + 12, 64, 32, 8); ctx.fillStyle = withAlpha(VI, 0.16); ctx.fill(); ctx.strokeStyle = withAlpha(VI, 0.35); ctx.stroke();
        text(ctx, hex2(d.lambda[k]), bx + 32, y + 33, { size: 13, family: 'mono', weight: 600, color: '#f4f9fe', align: 'center' });
        text(ctx, k === 0 ? '1' : `λ${k}`, bx + 32, y + 58, { size: 9.2, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'center' });
      }
      text(ctx, `derece L = ${d.lambda.length - 1} = hata sayısı · çizge (LFSR) en kısa bağlantı polinomu`, L.x + 340, y + 82, { size: 11, family: 'body', color: 'rgba(214,228,246,0.64)' });
    } else if (i === 2) {
      // bulunan konumlar
      d.errorPositions.forEach((p, k) => {
        const bx = L.x + 340 + k * 108;
        D.roundRect(ctx, bx, y + 16, 96, 32, 8); ctx.fillStyle = withAlpha(a, 0.16); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.4); ctx.stroke();
        text(ctx, `konum ${p}`, bx + 48, y + 37, { size: 12, family: 'mono', weight: 600, color: '#f4f9fe', align: 'center' });
      });
      text(ctx, 'X_k = α^(254−p) · Λ(X_k⁻¹)=0 olan 255 konum taranır', L.x + 340, y + 80, { size: 11, family: 'body', color: 'rgba(214,228,246,0.64)' });
    } else {
      // büyüklükler
      d.steps.magnitudes.forEach((m, k) => {
        const bx = L.x + 340 + k * 108;
        D.roundRect(ctx, bx, y + 16, 96, 32, 8); ctx.fillStyle = withAlpha('#fbbf24', 0.16); ctx.fill(); ctx.strokeStyle = withAlpha('#fbbf24', 0.4); ctx.stroke();
        text(ctx, `e = 0x${hex2(m)}`, bx + 48, y + 37, { size: 12, family: 'mono', weight: 600, color: '#f4f9fe', align: 'center' });
      });
      text(ctx, '6 hata büyüklüğü hesaplandı; r ⊕ e sendromları sıfırladı ✓', L.x + 340, y + 80, { size: 11, family: 'mono', weight: 600, color: withAlpha(a, 0.88) });
    }
    if (i < 3) {
      D.arrow(ctx, L.x + 58, y + stepH + 1, L.x + 58, y + stepH + stepGap - 1, { color: withAlpha(steps[i].col, 0.5), lw: 1.4, head: 7 });
    }
  });
  // alt özet kutusu
  const fy = L.y + 478;
  D.roundRect(ctx, L.x + 24, fy, L.w - 48, 70, 14); ctx.fillStyle = withAlpha(a, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.24); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, `6 hata bulundu: konum ${d.errorPositions.join(', ')} → düzeltildi ✓  (t = 16 kapasitesi içinde)`, L.x + 42, fy + 30, { size: 13.2, family: 'mono', weight: 600, color: '#f4f9fe' });
  text(ctx, 'Silinmeler (erasure): konumu bilinen sembollerde hata bulucu yerine bilinen konumlar eklenir; 2t = 32’ye kadar silinme onarılır.', L.x + 42, fy + 54, { size: 11.4, family: 'body', color: 'rgba(214,228,246,0.66)' });
  flowDots(ctx, (s) => [L.x + 40, L.y + 68 + s * 4 * (stepH + stepGap) - 40], t, { count: 2, speed: 0.12, color: a, r: 2.2, alpha: 0.5 });

  // Sağ: arşiv fotoğrafı + uygulama özeti
  const R = { x: 1086, y: 170, w: 462, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.photoCard(ctx, 'img/history/cd.webp', R.x + 22, R.y + 22, R.w - 44, 224, {
    accent: a, t, badge: 'ARŞİV · CD', caption: 'Compact Disc (Foto: Wikimedia Commons · CC BY-SA 2.5)',
  });
  text(ctx, 'CD’DEN DVD’YE: RS-PC VE CIRC', R.x + 24, R.y + 276, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.1 });
  D.paragraph(ctx, 'CD’de çapraz geçmeli iki kısaltılmış RS kodu çalışır: içte RS(32,28), dışta RS(28,24) — her biri d_min = 5. DVD ise satırda (182,172), sütunda (208,192) iki RS kodundan bir “çarpım kodu” kurar.', R.x + 24, R.y + 298, R.w - 48, { size: 11.8, family: 'body', weight: 500, color: 'rgba(216,229,245,0.74)', lh: 1.48, maxLines: 5 });
  D.roundRect(ctx, R.x + 22, R.y + 408, R.w - 44, 74, 12); ctx.fillStyle = withAlpha(b, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.24); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'CIRC oranı: (28/32)·(24/28) = 3/4', R.x + 38, R.y + 436, { size: 12.2, family: 'mono', weight: 600, color: '#f4f9fe' });
  text(ctx, 'DVD RS-PC oranı: (172·192)/(182·208) ≈ 0,872', R.x + 38, R.y + 460, { size: 11.6, family: 'mono', color: withAlpha(b, 0.9) });
  text(ctx, 'RS kodu 1980’lerden itibaren derin uzay, uydu ve optik disklerin standart kalkanı oldu.', R.x + 24, R.y + 518, { size: 11.4, family: 'body', color: 'rgba(214,228,246,0.64)' });
}

// ---------- Sahne 5: RS(255,223): Derin Uzayın Kalkanı ----------
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('RS(255,223): Derin Uzayın Kalkanı', '255 baytlık blokta 223 veri + 32 parite: 16 bayt hata ya da 32 silinme onarılır; oran ≈ 0,875, en küçük mesafe 33.');
  const N = 255, K = 223;
  const cols = 17, cell = 44, cellH = 20, gap = 5;
  // hata konumları (16 = t) ve silinme gösterimi ayrı katman
  const errPos = new Set([12, 33, 51, 78, 90, 111, 133, 145, 160, 177, 190, 203, 215, 224, 237, 250]);
  const L = { x: 52, y: 170, w: 920, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, '255 BAYTLIK BLOK — 223 VERİ (YEŞİL) + 32 PARİTE (MAVİ)', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.18 });
  text(ctx, '16 bayt hata (kırmızı) · t = 16', L.x + L.w - 24, L.y + 32, { size: 11.6, family: 'mono', weight: 600, color: RO, align: 'right' });
  const gx = L.x + 36, gy = L.y + 52;
  const scanI = Math.floor((t * 34) % N);
  const showErr = Math.floor((t * 0.4) % 2) === 0;
  for (let i = 0; i < N; i++) {
    const c = i % cols, r = Math.floor(i / cols);
    const x = gx + c * (cell + gap), y = gy + r * (cellH + gap);
    const isPar = i >= K;
    const isErr = showErr && errPos.has(i);
    const isScan = Math.abs(scanI - i) < 1.5;
    const col = isErr ? RO : (isPar ? CY : '#34d399');
    ctx.save();
    if (isErr) { ctx.shadowColor = RO; ctx.shadowBlur = 12 + 4 * Math.sin(t * 5 + i); }
    D.roundRect(ctx, x, y, cell, cellH, 5);
    ctx.fillStyle = withAlpha(col, isErr ? 0.62 : (isPar ? 0.28 : 0.2 + 0.2 * ((i * 37) % 7) / 7)); ctx.fill();
    if (isScan) { ctx.strokeStyle = withAlpha('#fff', 0.9); ctx.lineWidth = 1.8; ctx.stroke(); }
    else if (isErr) { ctx.strokeStyle = withAlpha('#ffe4e6', 0.85); ctx.lineWidth = 1.4; ctx.stroke(); }
    ctx.restore();
    if (isErr) text(ctx, '×', x + cell / 2, y + cellH / 2 + 6, { size: 17, family: 'mono', weight: 700, color: '#fff', align: 'center' });
  }
  // lejant ve bar
  const ly = gy + 15 * (cellH + gap) + 12;
  [['Veri baytı (0–222)', '#34d399'], ['Parite (223–254)', CY], ['Hata (≤16 bayt)', RO]].forEach(([l, c], i) => {
    const lx = L.x + 30 + i * 210;
    D.roundRect(ctx, lx, ly - 10, 13, 13, 3); ctx.fillStyle = withAlpha(c, 0.8); ctx.fill();
    text(ctx, l, lx + 19, ly + 1, { size: 11, family: 'mono', color: 'rgba(222,234,248,0.74)' });
  });
  // oran barı
  const by = L.y + 466, bw = L.w - 60;
  text(ctx, 'KOD ORANI R = 223 / 255 ≈ 0,8745  (artıklık %12,5)', L.x + 30, by - 10, { size: 11.2, family: 'mono', weight: 600, color: a });
  D.roundRect(ctx, L.x + 30, by, bw, 18, 9); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
  D.roundRect(ctx, L.x + 30, by, bw * (223 / 255), 18, 9); ctx.fillStyle = withAlpha('#34d399', 0.8); ctx.fill();
  D.roundRect(ctx, L.x + 30 + bw * (223 / 255) + 2, by, bw * (32 / 255) - 4, 18, 9); ctx.fillStyle = withAlpha(CY, 0.8); ctx.fill();
  text(ctx, `223 veri`, L.x + 42, by + 13, { size: 10.4, family: 'mono', weight: 600, color: '#06231a', baseline: 'middle' });
  text(ctx, '32', L.x + 30 + bw * (223 / 255) + bw * (16 / 255), by + 13, { size: 10.4, family: 'mono', weight: 700, color: '#06222b', align: 'center', baseline: 'middle' });
  D.paragraph(ctx, 'Her blok 255 bayt; 223 bayt bilgi taşır. 32 parite baytı, 16 baytlık rastgele hatayı ya da 32 baytlık bilinen silinmeyi onarır.', L.x + 30, L.y + 514, L.w - 60, { size: 12, family: 'body', color: 'rgba(214,228,246,0.7)', lh: 1.4, maxLines: 2 });

  // Sağ: Voyager + kapasite
  const R = { x: 996, y: 170, w: 552, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.photoCard(ctx, 'img/history/voyager.webp', R.x + 22, R.y + 22, R.w - 44, 196, {
    accent: b, t, badge: 'ARŞİV · 1977', caption: 'Voyager uzay aracı modeli (Foto: Wikimedia Commons · NASA/PD)',
  });
  text(ctx, 'DÜZELTME KAPASİTESİ', R.x + 24, R.y + 250, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.15 });
  // 16 hata / 32 silinme kartları
  const capCards = [
    ['16', 'rastgele bayt hatası', '2t = 32 parite' + ' ÷ 2', RO],
    ['32', 'bilinen silinme', '2t = 32 parite', VI],
    ['17+', 'kapasite dışı', 'yanlış düzeltme riski', 'rgba(214,228,246,0.55)'],
  ];
  capCards.forEach(([big, l1, l2, c], i) => {
    const x = R.x + 24 + i * 170, y = R.y + 264, w = 156, h = 118;
    D.roundRect(ctx, x, y, w, h, 13); ctx.fillStyle = withAlpha(c, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.28); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, big, x + 14, y + 42, { size: 30, family: 'display', weight: 600, color: c });
    text(ctx, l1, x + 14, y + 66, { size: 10.8, family: 'mono', weight: 600, color: 'rgba(230,240,252,0.86)' });
    text(ctx, l2, x + 14, y + 88, { size: 9.8, family: 'mono', color: 'rgba(214,228,246,0.56)' });
  });
  // 2e + s ≤ 32 formülü
  D.roundRect(ctx, R.x + 24, R.y + 398, R.w - 48, 56, 12); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.09)'; ctx.lineWidth = 1; ctx.stroke();
  text(ctx, '2e + s ≤ 2t = 32   ·   d_min = n − k + 1 = 33 (MDS)', R.x + 40, R.y + 431, { size: 12.4, family: 'mono', weight: 600, color: '#f4f9fe' });
  D.paragraph(ctx, 'Voyager 2, 1986 Uranüs ve 1989 Neptün karşılaşmalarında içte K=7 evrişimli kod, dışta RS(255,223) kullandı. CCSDS standardı da bu kodu 16 hata (ve sonradan 8 hata, RS(255,239)) seçenekleriyle benimsedi.', R.x + 24, R.y + 476, R.w - 48, { size: 11.6, family: 'body', weight: 500, color: 'rgba(216,229,245,0.7)', lh: 1.46, maxLines: 5 });
  flowDots(ctx, (s) => [gx + s * (cols * (cell + gap) - gap), gy + 15 * (cellH + gap) + 4], t, { count: 5, speed: 0.16, color: a, r: 2.4 });
}

export function renderCh04(E) {
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else if (E.sceneIndex === 3) scene4(E);
  else scene5(E);
}
