// Bölüm 12 — Donanımda Kodlayıcılar (4 sahne)
import * as D from '../engine/draw.js';
import { bitRow, bitCell, flowDots, clamp, withAlpha, roundRect, text, TAU, mod, pulse } from '../engine/code-vis.js';
import { H_SYS, CHECK_ADJ, VAR_ADJ } from '../labs/cores/ldpc.js';

const { appear } = D;
const AM = '#fbbf24', VI = '#a78bfa', RO = '#fb7185', CY = '#5ad7e8', MINT = '#6ee7b7';

// 8 basamaklı LFSR (x⁸ + x⁴ + x³ + x² + 1 → geri besleme tap 7,3,2,1 indeksli)
function lfsrSeq(n = 24) {
  let reg = 0b10110101;
  const out = [];
  for (let k = 0; k < n; k++) {
    const fb = ((reg >> 7) ^ (reg >> 4) ^ (reg >> 3) ^ (reg >> 1)) & 1;
    out.push(reg >> 7 & 1);
    reg = ((reg << 1) | fb) & 0xff;
  }
  return { out, reg };
}

// ---------- Sahne 1: LFSR ----------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('LFSR: Kayan Yazmaç Kalbi', 'Flip-flop’lar ve XOR kapıları: her saat vuruşunda bitler kayar, geri besleme boşalan yere yeni bit yazar. Konvolüsyon, CRC ve karıştırıcıların ortak atası.');
  const seq = lfsrSeq(28);
  const clock = Math.floor(t * 1.5) % 26;
  const L = { x: 52, y: 170, w: 1000, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, '8 BASAMAKLI GERİ BESLEMELİ KAYAN YAZMAÇ (FIBONACCI)', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.18 });
  text(ctx, 'p(x) = x⁸ + x⁴ + x³ + x² + 1  ·  her vuruşta 1 bit çıkar', L.x + L.w - 24, L.y + 32, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'right' });
  // yazmaç kutuları: 8 hücre
  const cw = 84, cg = 20, x0 = L.x + 62, y0 = L.y + 122;
  // durum: seq çıktısı geçmişinden hesapla; basit görsel: hücrelerde seq'in kayan penceresi
  const cells = [];
  for (let i = 0; i < 8; i++) {
    const x = x0 + i * (cw + cg);
    const idx = mod(clock - 7 + i, seq.out.length);
    const bit = seq.out[idx];
    const tap = [1, 2, 3, 4, 7].includes(i);
    ctx.save();
    if (tap) { ctx.strokeStyle = withAlpha(AM, 0.7); ctx.lineWidth = 2; D.roundRect(ctx, x - 5, y0 - 5, cw + 10, 92 + 10, 14); ctx.stroke(); }
    ctx.restore();
    D.roundRect(ctx, x, y0, cw, 92, 14); ctx.fillStyle = withAlpha(tap ? AM : a, tap ? 0.12 : 0.07); ctx.fill();
    ctx.strokeStyle = withAlpha(tap ? AM : a, tap ? 0.75 : 0.45); ctx.lineWidth = 1.6; ctx.stroke();
    text(ctx, String(bit), x + cw / 2, y0 + 48, { size: 34, family: 'display', weight: 600, color: '#f4f9fe', align: 'center' });
    text(ctx, `FF${i + 1}`, x + cw / 2, y0 + 78, { size: 9.6, family: 'mono', color: withAlpha(tap ? AM : 'rgba(214,228,246)', 0.62), align: 'center' });
    if (i < 7) D.arrow(ctx, x + cw + 3, y0 + 46, x + cw + cg - 3, y0 + 46, { color: 'rgba(214,228,246,0.42)', lw: 1.8, head: 7 });
    cells.push({ x, y: y0, bit });
  }
  // geri besleme hattı: tap'lerden XOR'a, XOR'dan ilk hücreye
  const xorY = L.y + 268, xorX = x0 + 4 * (cw + cg) - cg / 2 - 10;
  [1, 2, 3, 4, 7].forEach((i, k) => {
    const cx = cells[i].x + cw / 2;
    const xjoin = x0 + 2 * (cw + cg) - cg / 2;
    ctx.save(); ctx.strokeStyle = withAlpha(AM, 0.5); ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(cx, y0 + 92); ctx.quadraticCurveTo(cx, xorY, xjoin - k * 2, xorY); ctx.stroke(); ctx.restore();
    if (i === 7) text(ctx, '⊕', xjoin, xorY + 2, { size: 20, family: 'mono', weight: 600, color: AM, align: 'center', baseline: 'middle' });
  });
  // geri besleme dönüşü
  const fb = 0; // değer görsel
  ctx.save(); ctx.strokeStyle = withAlpha(AM, 0.65); ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(x0 + 2 * (cw + cg) - cg / 2, xorY); ctx.lineTo(x0 + 20, xorY); ctx.bezierCurveTo(x0 - 6, xorY, x0 - 6, y0 + 46, x0 - 2, y0 + 46); ctx.stroke(); ctx.restore();
  D.arrow(ctx, x0 - 10, y0 + 46, x0 - 1, y0 + 46, { color: AM, lw: 2.2, head: 8 });
  const pulseX = mod(t * 1.5, 1) * (x0 + 2 * (cw + cg) - x0 - 20);
  D.glowDot(ctx, x0 + 20 + pulseX, xorY, 4.2, AM, 12, 0.85);
  text(ctx, 'geri besleme: FF8 ⊕ FF5 ⊕ FF4 ⊕ FF3 ⊕ FF2 → FF1’e', L.x + 72, xorY + 26, { size: 11.4, family: 'mono', weight: 600, color: withAlpha(AM, 0.86) });
  // çıkış dizisi
  const oy = L.y + 346;
  text(ctx, 'ÇIKIŞ DİZİSİ (m-dizisi — neredeyse rastgele, periyot 2⁸−1 = 255)', L.x + 44, oy, { size: 11, family: 'mono', weight: 600, color: b });
  bitRow(ctx, L.x + 44, oy + 14, seq.out, { cell: 31, gap: 5, color: b, size: 14, r: 7, active: clock, activeColor: AM, glow: 8 });
  // alt kartlar
  const facts = [
    ['KONVOLÜSYON', 'Kaydırmalı yazmaç + XOR = evrişimli kodlayıcı (Bölüm 05).', a],
    ['CRC', 'Mesaj polinomu g(x)’e bölünür; kalan CRC bitleri LFSR’de hesaplanır.', b],
    ['SCRAMBLER', 'Veri m-dizisiyle XOR’lanır: uzun sıfır/tekrar dizileri kırılır, spektrum düzleşir.', MINT],
  ];
  facts.forEach(([k, d, c], i) => {
    const x = L.x + 34 + i * 318, y = L.y + 464, w = 306, h = 88;
    D.roundRect(ctx, x, y, w, h, 12); ctx.fillStyle = withAlpha(c, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.22); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, k, x + 14, y + 24, { size: 10.4, family: 'mono', weight: 600, color: c, ls: 0.8 });
    D.paragraph(ctx, d, x + 14, y + 42, w - 28, { size: 11, family: 'body', weight: 500, color: 'rgba(216,229,245,0.72)', lh: 1.36, maxLines: 3 });
  });

  // Sağ: 5G NR Gold ve CRC polinomları
  const R = { x: 1076, y: 170, w: 472, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, '5G NR’DE LFSR — GOLD DİZİSİ VE CRC', R.x + 24, R.y + 32, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.15 });
  // Gold şeması
  D.roundRect(ctx, R.x + 24, R.y + 54, R.w - 48, 160, 14); ctx.fillStyle = withAlpha(b, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.24); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, '31 DERECELİ İKİ m-DİZİSİ → ALTIN DİZİ', R.x + 40, R.y + 80, { size: 10.2, family: 'mono', weight: 600, color: b, ls: 0.9 });
  text(ctx, 'x₁(n+31) = x₁(n+3) ⊕ x₁(n)', R.x + 40, R.y + 108, { size: 12.6, family: 'mono', weight: 600, color: '#f4f9fe' });
  text(ctx, 'x₂(n+31) = x₂(n+3) ⊕ x₂(n+2) ⊕ x₂(n+1) ⊕ x₂(n)', R.x + 40, R.y + 130, { size: 12.2, family: 'mono', weight: 600, color: '#f4f9fe' });
  text(ctx, 'c(n) = (x₁(n+Nc) ⊕ x₂(n+Nc)) mod 2', R.x + 40, R.y + 154, { size: 12.4, family: 'mono', color: a });
  text(ctx, 'x₁(0)=1, 1≤n≤30: 0 · x₂ tohumu c_init · Nc=1600', R.x + 40, R.y + 178, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.64)' });
  text(ctx, 'TS 38.211 §5.2.1 — senkronizasyon, pilot, karıştırma (scrambling)', R.x + 40, R.y + 198, { size: 10.2, family: 'body', color: 'rgba(214,228,246,0.58)' });
  // CRC polinomları
  text(ctx, 'CRC ÜRETİCİ POLİNOMLARI — 5G NR (TS 38.212 §5.1)', R.x + 24, R.y + 240, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 1.0 });
  const crcs = [
    ['CRC-24A', '0x1864CFB', 'TB (taşıma bloğu)', a],
    ['CRC-24B', '0x1800063', 'CB (kod bloğu, L=24)', b],
    ['CRC-24C', '0x1B2B117', 'BCH / DCI / Polar kontrol', AM],
    ['CRC-16', '0x11021', 'Küçük BCH / yardımcı', VI],
    ['CRC-11', '0xE21', 'UCI A ≥ 20 (Polar)', MINT],
    ['CRC-6', '0x61', 'UCI 12 ≤ A ≤ 19', '#f472b6'],
  ];
  crcs.forEach(([k, v, u2, c], i) => {
    const y = R.y + 262 + i * 44;
    D.roundRect(ctx, R.x + 24, y, R.w - 48, 36, 9); ctx.fillStyle = withAlpha(c, 0.055); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.22); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, k, R.x + 38, y + 23, { size: 11.2, family: 'mono', weight: 700, color: c });
    text(ctx, v, R.x + 128, y + 23, { size: 12.2, family: 'mono', weight: 600, color: '#f4f9fe' });
    text(ctx, u2, R.x + R.w - 38, y + 23, { size: 9.8, family: 'mono', color: 'rgba(214,228,246,0.62)', align: 'right' });
  });
  text(ctx, 'CRC, mesaj D(x)·xᴸ’in G(x)’e bölümünden kalandır: LFSR’de bir saatlik iş.', R.x + 24, R.y + 548, { size: 10.8, family: 'body', color: 'rgba(214,228,246,0.64)' });
}

// ---------- Sahne 2: Paralel Viterbi ----------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Paralel Viterbi ve ACS Dizileri', 'K=7 kafesinde 64 durum vardır: 64 topla-karşılaştır-seç (ACS) birimi paralel çalışır. Her saat 128 dal adayından 64’ü hayatta kalır.');
  const AM = '#fbbf24', VI = '#a78bfa', RO = '#fb7185', CY = '#5ad7e8', MINT = '#6ee7b7';
  const L = { x: 52, y: 170, w: 900, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'ACS DİZİSİ — 64 DURUM (8×8) PARALEL İŞLEM', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.18 });
  text(ctx, 'her birim: iki aday metrik → daha küçüğü seç → hayatta kalanı sakla', L.x + L.w - 24, L.y + 32, { size: 10.8, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'right' });
  const gx0 = L.x + 48, gy0 = L.y + 70, cw = 92, ch = 46, gxGap = 9, gyGap = 8;
  const wave = (t * 1.2) % 1;
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const st = r * 8 + c;
    const x = gx0 + c * (cw + gxGap), y = gy0 + r * (ch + gyGap);
    const ph = mod(wave - (c + r) * 0.045 + 1, 1);
    const active = ph < 0.22;
    const col = active ? AM : (b);
    D.roundRect(ctx, x, y, cw, ch, 9); ctx.fillStyle = withAlpha(col, active ? 0.22 : 0.06); ctx.fill();
    ctx.strokeStyle = withAlpha(col, active ? 0.9 : 0.25); ctx.lineWidth = active ? 1.8 : 1; ctx.stroke();
    text(ctx, `s${st.toString().padStart(2, '0')}`, x + 9, y + 18, { size: 9.2, family: 'mono', weight: 600, color: active ? '#fff' : withAlpha(b, 0.8) });
    text(ctx, active ? 'cmp' : 'ACS', x + cw - 9, y + 18, { size: 8.6, family: 'mono', color: active ? AM : 'rgba(214,228,246,0.42)', align: 'right' });
    // mini metrik çubukları: iki aday
    const m1 = 12 + ((st * 37) % 26), m2 = 12 + ((st * 53 + 9) % 26);
    D.roundRect(ctx, x + 9, y + 27, m1, 5, 2.5); ctx.fillStyle = withAlpha(CY, active ? 0.85 : 0.45); ctx.fill();
    D.roundRect(ctx, x + 9, y + 35, m2, 5, 2.5); ctx.fillStyle = withAlpha(RO, active ? 0.85 : 0.4); ctx.fill();
    D.circle(ctx, x + cw - 14, y + 32, 5, { fill: withAlpha(m1 < m2 ? MINT : RO, active ? 0.95 : 0.45) });
  }
  // survivor memory bandı
  const sy = L.y + 486;
  D.roundRect(ctx, L.x + 34, sy, L.w - 68, 62, 12); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'SURVIVOR MEMORY (izleme belleği) — her durum için seçilen önceki durum + girdi biti', L.x + 48, sy + 22, { size: 10.4, family: 'mono', weight: 600, color: MINT });
  for (let k = 0; k < 30; k++) {
    const on = mod(k + t * 6, 30) < 7;
    D.roundRect(ctx, L.x + 48 + k * 24, sy + 32, 18, 16, 4); ctx.fillStyle = withAlpha(on ? MINT : b, on ? 0.75 : 0.2); ctx.fill();
  }
  text(ctx, '128 dal → 64 hayatta kalan', L.x + L.w - 48, sy + 45, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.66)', align: 'right' });
  text(ctx, `dalga ilerliyor: sütun ${Math.floor(wave * 15)} / 15 — saat başına 1 ACS adımı`, L.x + 40, L.y + 560, { size: 11.2, family: 'mono', weight: 600, color: AM });

  // Sağ: pipeline ve sayılar
  const R = { x: 976, y: 170, w: 572, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'MİMARİ — GECİKME, ALAN, İŞLEM HATTI', R.x + 24, R.y + 32, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.15 });
  // pipeline görseli: 4 aşama
  const stages = ['ADD', 'CMP', 'SEL', 'TRACEBACK'];
  stages.forEach((st, i) => {
    const x = R.x + 30 + i * 128, y = R.y + 66;
    D.roundRect(ctx, x, y, 112, 50, 10); ctx.fillStyle = withAlpha([b, CY, AM, MINT][i], 0.12); ctx.fill(); ctx.strokeStyle = withAlpha([b, CY, AM, MINT][i], 0.6); ctx.lineWidth = 1.4; ctx.stroke();
    text(ctx, st, x + 56, y + 30, { size: 11.2, family: 'mono', weight: 600, color: [b, CY, AM, MINT][i], align: 'center' });
    if (i < 3) D.arrow(ctx, x + 113, y + 25, x + 127, y + 25, { color: 'rgba(214,228,246,0.4)', lw: 1.5, head: 6 });
    // akan veri
    for (let k = 0; k < 2; k++) {
      const s = mod(t * 0.8 + k * 0.5 + i * 0.2, 1);
      D.glowDot(ctx, x + 8 + s * 98, y + 40, 2.6, [b, CY, AM, MINT][i], 8, 0.7 * Math.sin(s * Math.PI));
    }
  });
  // pipeline diyagramı (kabarcık)
  const py0 = R.y + 148, pw = R.w - 56, cells = 20;
  text(ctx, 'İŞLEM HATTI DOLUMU (her saat 1 yeni kare)', R.x + 28, py0, { size: 10.2, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.64)', ls: 0.8 });
  for (let s2 = 0; s2 < 5; s2++) for (let k = 0; k < cells; k++) {
    const stageActive = k >= s2 && k < s2 + 12;
    const x = R.x + 28 + k * ((pw - 10) / cells), y = py0 + 14 + s2 * 20;
    D.roundRect(ctx, x, y, 14, 14, 3);
    ctx.fillStyle = stageActive ? withAlpha([b, CY, AM, MINT, VI][s2], 0.32 + 0.3 * Math.sin((t * 2 + k * 0.3))) : 'rgba(255,255,255,0.035)'; ctx.fill();
  }
  // sayısal kartlar
  const stats = [
    ['64', 'durum', 'K=7 için 2^(K−1)'],
    ['128', 'dal / saat', 'durum başına 2 aday'],
    ['~35', 'izleme derinliği', '≈ 5K — tekrar birleşme'],
    ['1/bit', 'sabit iş/sembol', 'uzunlukla doğrusal'],
  ];
  stats.forEach(([v, l, sub], i) => {
    const x = R.x + 26 + (i % 2) * 268, y = R.y + 268 + Math.floor(i / 2) * 104, w = 256, h = 94;
    D.roundRect(ctx, x, y, w, h, 13); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.22); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, v, x + 16, y + 40, { size: 28, family: 'display', weight: 600, color: a });
    text(ctx, l, x + 16, y + 62, { size: 11.4, family: 'mono', weight: 600, color: '#f4f9fe' });
    text(ctx, sub, x + 16, y + 82, { size: 9.8, family: 'mono', color: 'rgba(214,228,246,0.56)' });
  });
  D.roundRect(ctx, R.x + 24, R.y + 480, R.w - 48, 70, 12); ctx.fillStyle = withAlpha(b, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.24); ctx.lineWidth = 1; ctx.stroke();
  D.paragraph(ctx, 'Paralellik ölçeklenir: daha yüksek hız için daha çok ACS birimi; ama durum sayısı 2^(K−1) sabit olduğundan gecikme ve alan K ile üstel büyür. Bu yüzden pratikte K = 3–9 arasıdır.', R.x + 40, R.y + 500, R.w - 80, { size: 11.4, family: 'body', weight: 500, color: 'rgba(216,229,245,0.72)', lh: 1.44, maxLines: 3 });
}

// ---------- Sahne 3: QC-LDPC Donanımı ----------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('QC-LDPC Donanımı', 'Yarı döngüsel H: taban matrisin her biri Z×Z döngüsel ötelemeli birim matrise açılır. Katmanlı çözümlemede kaydırıcı + min-sum kontrol düğümü birimi (CNU) döner.');
  const AM = '#fbbf24', VI = '#a78bfa', RO = '#fb7185', CY = '#5ad7e8', MINT = '#6ee7b7';
  const L = { x: 52, y: 170, w: 1010, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'QC-LDPC YÜKSELTME VE KATMANLI ÇÖZÜCÜ', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.18 });
  text(ctx, 'H = taban matris ⊗ Z×Z dairesel kaydırma · 5G NR Z ≤ 384', L.x + L.w - 24, L.y + 32, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'right' });
  // Sol üst: çekirdek H tablosu (12×20) noktaları ve katman taraması
  const hx = L.x + 44, hy = L.y + 68, hc = 14, hg = 3.4;
  const layer = Math.floor((t * 1.1) % 12);
  for (let r = 0; r < 12; r++) for (let c = 0; c < 20; c++) {
    const v = H_SYS[r][c];
    const x = hx + c * (hc + hg), y = hy + r * (hc + hg);
    const onRow = r === layer;
    if (v) { D.roundRect(ctx, x, y, hc, hc, 3); ctx.fillStyle = withAlpha(onRow ? AM : (c < 8 ? MINT : CY), onRow ? 0.95 : 0.55); ctx.fill(); }
    else { D.roundRect(ctx, x, y, hc, hc, 3); ctx.fillStyle = 'rgba(255,255,255,0.028)'; ctx.fill(); }
  }
  text(ctx, 'H_SYS (12×20) — katmanlı çözümleme satırları sırayla işler', hx, hy + 12 * (hc + hg) + 16, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.58)' });
  // Sağ üst: Z×Z döngüsel kaydırma gösterimi
  const gx = L.x + 420, gy = L.y + 66;
  text(ctx, 'BİR = Z×Z ÖTELEMELİ BİRİM MATRİS (Z = 8, kaydırma 3)', gx, gy - 4, { size: 10.4, family: 'mono', weight: 600, color: b });
  const Z = 8, zc = 22, zg = 3;
  const shift = Math.floor((t * 0.9) % Z);
  for (let r = 0; r < Z; r++) for (let c = 0; c < Z; c++) {
    const x = gx + c * (zc + zg), y = gy + 14 + r * (zc + zg);
    const isOne = ((c - r - shift + Z * 2) % Z) === 0;
    D.roundRect(ctx, x, y, zc, zc, 4); ctx.fillStyle = isOne ? withAlpha(CY, 0.85) : 'rgba(255,255,255,0.035)'; ctx.fill();
    if (isOne) text(ctx, '1', x + zc / 2, y + 15, { size: 11, family: 'mono', weight: 700, color: '#06131c', align: 'center' });
  }
  const bx = gx + Z * (zc + zg) + 22;
  D.roundRect(ctx, bx, gy + 14, 132, 74, 10); ctx.fillStyle = withAlpha(AM, 0.08); ctx.fill(); ctx.strokeStyle = withAlpha(AM, 0.35); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'kaydırma', bx + 66, gy + 38, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.62)', align: 'center' });
  text(ctx, `s = ${shift}`, bx + 66, gy + 68, { size: 24, family: 'display', weight: 600, color: AM, align: 'center' });
  text(ctx, 'varil kaydırıcı (barrel shifter)', bx + 66, gy + 108, { size: 9.4, family: 'mono', color: 'rgba(214,228,246,0.56)', align: 'center' });
  // Alt: veri yolu blok diyagramı
  const dy = L.y + 302;
  D.line(ctx, L.x + 34, dy - 14, L.x + L.w - 34, dy - 14, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  text(ctx, 'KATMANLI ÇÖZÜCÜ VERİ YOLU — LLR BANK → KAYDIRICI → CNU → GERİ YAZ', L.x + 34, dy + 8, { size: 10.4, family: 'mono', weight: 600, color: MINT, ls: 0.9 });
  const blocks = [
    ['LLR RAM\n(banklar)', 'Z genişliğinde paralel erişim', b],
    ['BARREL\nSHIFTER', 'öteleme s = P[i,j]', CY],
    ['CNU\n(min-sum)', 'işaret XOR · min ağacı · α=0,75', AM],
    ['LLR GÜNCELLE', 'L = Lch + Σ Lc→v', MINT],
  ];
  blocks.forEach(([k, sub, c], i) => {
    const bw = 224, x = L.x + 36 + i * (bw + 24), y = dy + 28;
    const on = Math.floor((t * 1.5) % 4) === i;
    D.roundRect(ctx, x, y, bw, 86, 13); ctx.fillStyle = withAlpha(c, on ? 0.16 : 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(c, on ? 0.8 : 0.28); ctx.lineWidth = on ? 1.8 : 1.1; ctx.stroke();
    k.split('\n').forEach((ln, li) => text(ctx, ln, x + 16, y + 30 + li * 20, { size: 12.8, family: 'mono', weight: 600, color: c }));
    text(ctx, sub, x + 16, y + 72, { size: 9.6, family: 'mono', color: 'rgba(214,228,246,0.58)' });
    if (i < 3) D.arrow(ctx, x + bw + 3, y + 43, x + bw + 21, y + 43, { color: withAlpha(c, 0.55), lw: 1.8, head: 7 });
  });
  // geri besleme
  const fbY = dy + 142;
  ctx.save(); ctx.strokeStyle = withAlpha(AM, 0.5); ctx.lineWidth = 1.8; ctx.setLineDash([5, 5]);
  ctx.beginPath(); ctx.moveTo(L.x + 36 + 3 * 248 + 112, dy + 114); ctx.bezierCurveTo(L.x + 36 + 3 * 248 + 112, fbY + 16, L.x + 148, fbY + 16, L.x + 148, dy + 114); ctx.stroke(); ctx.restore();
  text(ctx, 'güncellenen LLR sonraki katman için banklara döner — 1–4 yinelemede yakınsama', L.x + L.w / 2, fbY + 28, { size: 10.8, family: 'mono', color: withAlpha(AM, 0.8), align: 'center' });
  flowDots(ctx, (s) => [L.x + 40 + s * (L.w - 80), dy + 42], t, { count: 6, speed: 0.2, color: AM, r: 2.6 });

  // Sağ panel: sayılar
  const R = { x: 1086, y: 170, w: 462, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, '5G NR LDPC DONANIM NOTLARI', R.x + 24, R.y + 32, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.15 });
  const notes = [
    ['İki taban matris', 'BG1 46×68, BG2 42×52; 8 yükseltme kümesi, Z = 2…384.', a],
    ['Paralel Z', 'Her birim Z×Z: tek saatte Z yumuşak LLR işlenir. Z = 384 için 384 paralel yol.', b],
    ['Min-sum CNU', 'Tanh çarpımı yerine işaret XOR + en küçük |L| + α ölçekleme; çok daha küçük alan.', AM],
    ['Hardiware dostu', 'Yarı döngüsel yapı, bellek bankalarının çakışmasız erişimini ve boru hattını mümkün kılar.', MINT],
  ];
  notes.forEach(([k, d, c], i) => {
    const y = R.y + 62 + i * 102;
    D.roundRect(ctx, R.x + 24, y, R.w - 48, 88, 12); ctx.fillStyle = withAlpha(c, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.22); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, k, R.x + 40, y + 25, { size: 12.6, family: 'display', weight: 600, color: c });
    D.paragraph(ctx, d, R.x + 40, y + 44, R.w - 80, { size: 11, family: 'body', weight: 500, color: 'rgba(216,229,245,0.72)', lh: 1.4, maxLines: 3 });
  });
  D.roundRect(ctx, R.x + 24, R.y + 478, R.w - 48, 72, 12); ctx.fillStyle = withAlpha(VI, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(VI, 0.24); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'Kodlayıcı tarafı: H’nin sistemli biçimi + dairesel kaydırıcılar', R.x + 40, R.y + 504, { size: 11.2, family: 'mono', weight: 600, color: VI });
  text(ctx, '5G NR’de tek bir LDPC çekirdeği, Z değiştirilerek 8448 bitlik bloktan küçük bloklara ölçeklenir.', R.x + 40, R.y + 526, { size: 10.6, family: 'body', color: 'rgba(214,228,246,0.68)' });
}

// ---------- Sahne 4: Gerçek Sistemler ve Gelecek ----------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Gerçek Sistemler ve Gelecek', 'Voyager’da RS+Viterbi, DVB-S2’de BCH+LDPC, Wi-Fi’da LDPC, 5G NR’de veri LDPC / kontrol Polar, SSD’de yumuşak LDPC. Sıra sizde.');
  const AM = '#fbbf24', VI = '#a78bfa', RO = '#fb7185', CY = '#5ad7e8', MINT = '#6ee7b7';
  const L = { x: 52, y: 170, w: 1010, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'KODLAMANIN ÇALIŞTIĞI YERLER — BİR BAKIŞTA', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const systems = [
    ['VOYAGER · DERİN UZAY', 'İçte K=7 (171,133) evrişimli + Viterbi, dışta RS(255,223). SINIR: ~2,5 dB.', MINT, 'RS + K7'],
    ['DVB-S2 · UYDU', 'BCH dış + LDPC iç (64800/16200), 11 kod oranı, QPSK…32APSK.', AM, 'BCH + LDPC'],
    ['Wi-Fi 6 / 6E / 7', 'LDPC 648/1296/1944 + BCC; 4096-QAM ve MLO ile yüksek hız.', CY, 'LDPC'],
    ['5G NR', 'Veri (PDSCH/PUSCH) LDPC BG1/BG2 + HARQ IR; kontrol Polar + CA-SCL. Pil (QR): RS.', RO, 'LDPC + Polar'],
    ['SSD / FLASH', 'Yumuşak LDPC: hücre gerilimleri LLR’ye çevrilip yüzlerce yineleme ile temizlenir.', VI, 'LDPC'],
    ['QR / CD / DVD', 'GF(256) Reed-Solomon: QR’da RS; CD’de CIRC; DVD’de RS-PC; Blu-ray’de LDC/BIS.', b, 'RS'],
  ];
  systems.forEach(([tt, d, c, badge], i) => {
    const x = L.x + 26 + (i % 2) * 482, y = L.y + 64 + Math.floor(i / 2) * 128, w = 470, h = 112;
    const on = Math.floor((t * 0.45) % 6) === i;
    D.roundRect(ctx, x, y, w, h, 14); ctx.fillStyle = withAlpha(c, on ? 0.14 : 0.055); ctx.fill();
    ctx.strokeStyle = withAlpha(c, on ? 0.8 : 0.24); ctx.lineWidth = on ? 1.8 : 1; ctx.stroke();
    text(ctx, tt, x + 18, y + 30, { size: 14.6, family: 'display', weight: 600, color: c });
    text(ctx, badge, x + w - 18, y + 28, { size: 10, family: 'mono', weight: 600, color: withAlpha(c, 0.85), align: 'right' });
    D.paragraph(ctx, d, x + 18, y + 52, w - 36, { size: 11.6, family: 'body', weight: 500, color: 'rgba(216,229,245,0.74)', lh: 1.44, maxLines: 4 });
  });
  // alt şerit: gelecek
  D.roundRect(ctx, L.x + 26, L.y + 456, L.w - 52, 100, 14); ctx.fillStyle = withAlpha(VI, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(VI, 0.24); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'SIRADAKİ DALGA — 5G-Advanced ve 6G', L.x + 44, L.y + 482, { size: 10.6, family: 'mono', weight: 600, color: VI, ls: 1.05 });
  D.paragraph(ctx, 'Daha kısa paketler, daha az gecikme, daha yüksek güvenilirlik: kısa bloklarda polar türevleri (PAC, dağıtılmış CRC), LDPC’de yeni derece dağılımları ve yumuşak çözümleme donanımları. Kodlama bir daha asla “son katman” olmayacak: her yeni nesil, Shannon sınırına biraz daha yaklaşmanın hikâyesidir.', L.x + 44, L.y + 504, L.w - 88, { size: 11.6, family: 'body', weight: 500, color: 'rgba(216,229,245,0.74)', lh: 1.46, maxLines: 3 });
  flowDots(ctx, (s) => [L.x + 40 + s * (L.w - 80), L.y + 566], t, { count: 6, speed: 0.12, color: AM, color2: a, r: 2.4 });

  // Sağ: arşiv fotoğrafları + kapanış
  const R = { x: 1086, y: 170, w: 462, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.photoCard(ctx, 'img/history/goldstone.webp', R.x + 22, R.y + 22, R.w - 44, 176, {
    accent: b, t, badge: 'ARŞİV · DSN', caption: 'Goldstone derin uzay anteni (Wikimedia Commons · NASA/PD)',
  });
  D.photoCard(ctx, 'img/history/fiber.webp', R.x + 22, R.y + 208, R.w - 44, 148, {
    accent: MINT, t, badge: 'ARŞİV · FİBER', caption: 'Optik fiber (Wikimedia Commons · CC BY-SA)',
  });
  text(ctx, 'KAPANIŞ — DOĞRU BİTİN FORMÜLÜ', R.x + 24, R.y + 384, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.05 });
  D.paragraph(ctx, 'Kodlama; cebir, olasılık ve donanımı aynı hedefe kilitler: gürültünün içinden bilgiyi kusursuza yakın çıkarmak. Hamming’in tek sendromundan Arıkan’ın kutuplaşmasına, her adım aynı sorunun yeni bir cevabıydı.', R.x + 24, R.y + 406, R.w - 48, { size: 12, family: 'body', weight: 500, color: 'rgba(216,229,245,0.74)', lh: 1.48, maxLines: 4 });
  D.roundRect(ctx, R.x + 24, R.y + 482, R.w - 48, 68, 13); ctx.fillStyle = withAlpha(a, 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.45); ctx.lineWidth = 1.4; ctx.stroke();
  text(ctx, 'Şimdi sıra sizde: bir laboratuvar açın', R.x + 42, R.y + 510, { size: 14, family: 'display', weight: 600, color: '#f4f9fe' });
  text(ctx, 'bitleri kendi ellerinizle kodlayın, bozun ve kurtarın.', R.x + 42, R.y + 532, { size: 11.6, family: 'body', color: 'rgba(214,228,246,0.72)' });
}

export function renderCh12(E) {
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
