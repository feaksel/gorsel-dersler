// Bölüm 11 — Kod Kazancı ve BER Analizi (4 sahne)
import * as D from '../engine/draw.js';
import { bitRow, bitCell, berChart, flowDots, clamp, withAlpha, roundRect, text, TAU, mod, pulse } from '../engine/code-vis.js';
import { bpskBer, qfunc, hamming74HardTheory, shannonLimitDb, simulateScheme } from '../labs/cores/ber.js';

const { appear } = D;
const AM = '#fbbf24', VI = '#a78bfa', RO = '#fb7185', CY = '#5ad7e8', MINT = '#6ee7b7';

// Teorik eğriler
const uncCurve = [];
for (let db = 0; db <= 13; db += 0.25) { const v = bpskBer(db); if (v > 1e-11) uncCurve.push([db, v]); }
const hamCurve = [];
for (let db = 1; db <= 12; db += 0.25) { const v = hamming74HardTheory(db); if (v > 1e-11 && v < 1) hamCurve.push([db, v]); }

// Sahne 4: gerçek küçük benzetim (tembel)
let cmpCache = null;
function getCompare() {
  if (cmpCache) return cmpCache;
  const dbs = [2, 3, 4, 5, 6, 7];
  const mk = (scheme, bits, seed, shift) => dbs.map((db) => {
    const r = simulateScheme(scheme, db + shift, bits, seed + db);
    return [db, r.errors > 0 ? r.ber : 1 / (r.bits * 2)];
  });
  cmpCache = {
    convSoft: mk('conv-soft', 7000, 21, 0),
    convHard: mk('conv-hard', 7000, 37, 0),
    hamSim: mk('hamming74', 8000, 53, 0),
    uncSim: mk('uncoded', 9000, 67, 0),
  };
  return cmpCache;
}

// ---------- Sahne 1: BER Eğrisini Okumak ----------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('BER Eğrisini Okumak', 'Yatayda Eb/N₀ (dB, doğrusal), dikeyde BER (log): eğri dik düşerse şelale bölgesi. Kodlanmamış BPSK’da Pb = Q(√(2·Eb/N₀)).');
  const L = { x: 52, y: 170, w: 1496, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'KODLANMAMIŞ BPSK — AWGN KANALI', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.2 });
  text(ctx, 'Pb = Q(√(2·Eb/N₀))  ·  10⁻⁵ → 9,59 dB   ·   10⁻⁶ → 10,53 dB   ·   10⁻⁹ → 12,55 dB', L.x + L.w - 24, L.y + 32, { size: 12.2, family: 'mono', weight: 600, color: 'rgba(226,236,250,0.84)', align: 'right' });
  const scan = 6 + (t * 0.6) % 5;
  const scanBer = bpskBer(scan);
  const ch = berChart(ctx, L.x + 30, L.y + 54, 1030, 486, {
    xMin: 0, xMax: 13, yTop: 0, yBot: -10, pad: { l: 66, r: 24, t: 30, b: 50 }, gridX: 1, gridY: 1,
    curves: [
      { pts: uncCurve, color: b, lw: 3.4, glow: 14, points: false },
    ],
    markers: [
      ...(scanBer > 1e-11 ? [{ x: scan, ber: scanBer, color: '#fff', r: 7 }] : []),
      { x: 9.59, ber: 1e-5, color: AM, r: 5.4, label: '10⁻⁵ → 9,59 dB', dx: 10, dy: 20, align: 'right' },
      { x: 10.53, ber: 1e-6, color: AM, r: 5.4, label: '10⁻⁶ → 10,53 dB', dx: 10, dy: 20, align: 'left' },
      { x: 12.55, ber: 1e-9, color: AM, r: 5.4, label: '10⁻⁹ → 12,55 dB', dx: -8, dy: 22, align: 'right' },
    ],
    showFrame: false, xLabel: 'Eb/N₀ (dB)', yLabel: '',
    zones: [{ x0: 7.5, x1: 13, color: b, label: 'ŞELALE BÖLGESİ — eğri dik düşer' }],
  });
  if (ch) {
    text(ctx, 'BER (log ölçek)', ch.plot.x - 50, ch.plot.y - 12, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.56)' });
    // canlı okuma
    const bx = ch.px(clamp(scan, 7.4, 12.9)), byy = ch.py(Math.max(1e-10, scanBer));
    if (scanBer > 1e-10) {
      D.glowDot(ctx, bx, byy, 7.5, '#fff', 16, 1);
      D.roundRect(ctx, clamp(bx - 150, ch.plot.x + 4, ch.plot.x + ch.plot.w - 190), clamp(byy - 52, ch.plot.y + 40, ch.plot.y + ch.plot.h - 40), 190, 34, 9);
      ctx.fillStyle = 'rgba(6,11,22,0.92)'; ctx.fill(); ctx.strokeStyle = withAlpha(AM, 0.5); ctx.lineWidth = 1; ctx.stroke();
      text(ctx, `Eb/N₀ ${scan.toFixed(1).replace('.', ',')} dB → BER ${scanBer < 1e-4 ? scanBer.toExponential(1).replace('.', ',') : scanBer.toFixed(4).replace('.', ',')}`, clamp(bx - 150, ch.plot.x + 4, ch.plot.x + ch.plot.w - 190) + 95, clamp(byy - 52, ch.plot.y + 40, ch.plot.y + ch.plot.h - 40) + 22, { size: 10.6, family: 'mono', weight: 600, color: '#f4f9fe', align: 'center' });
    }
    text(ctx, 'Q(x) = 0,5·erfc(x/√2) : kuyruk olasılığı; her +1 dB yüksek SNR’da BER’i ~bir büyüklük mertebesi azaltır', ch.plot.x, ch.plot.y + ch.plot.h + 38, { size: 11.6, family: 'mono', color: 'rgba(214,228,246,0.64)' });
  }
  // Sağ özet kartları
  const R = { x: 1096, y: 170, w: 452, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'GRAFİĞİ OKUMA KILAVUZU', R.x + 24, R.y + 32, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.15 });
  const guide = [
    ['Yatay eksen', 'Eb/N₀ (dB): bilgi biti başına enerjinin gürültü yoğunluğuna oranı. Desibel = 10·log₁₀(oran).', CY],
    ['Dikey eksen', 'BER = hatalı bit / toplam bit. Logaritmik: her çentik 10 kat demektir. 10⁻⁶, milyonda bir hatadır.', a],
    ['Şelale bölgesi', 'Kodun gücünü gösteren dik iniş. Sağa kayarsa kod daha fazla güç istiyor demektir.', AM],
    ['Karşılaştırma', 'Aynı BER ve aynı bilgi hızında bakılır; noktalar arası yatay fark kod kazancıdır.', MINT],
  ];
  guide.forEach(([k, d, c], i) => {
    const y = R.y + 64 + i * 114;
    D.roundRect(ctx, R.x + 24, y, R.w - 48, 100, 13); ctx.fillStyle = withAlpha(c, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.24); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, k, R.x + 40, y + 27, { size: 12.8, family: 'display', weight: 600, color: c });
    D.paragraph(ctx, d, R.x + 40, y + 46, R.w - 80, { size: 11.2, family: 'body', weight: 500, color: 'rgba(216,229,245,0.72)', lh: 1.42, maxLines: 3 });
  });
  D.roundRect(ctx, R.x + 24, R.y + 526, R.w - 48, 28, 8); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill();
  text(ctx, 'Q(x) için x = 4,265 → Q = 10⁻⁵; √(2γ) = 4,265 → γ ≈ 9,1 = 9,59 dB', R.x + 38, R.y + 545, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.66)' });
}

// ---------- Sahne 2: Kod Kazancı Nasıl Hesaplanır? ----------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Kod Kazancı Nasıl Hesaplanır?', 'Kod kazancı = kodlanmamış sistemin gerektirdiği Eb/N₀ − kodlu sisteminki (aynı BER, aynı bilgi hızı). Temsili 4 dB’lik bir kod.');
  const AM = '#fbbf24', VI = '#a78bfa', RO = '#fb7185', CY = '#5ad7e8', MINT = '#6ee7b7';
  const gainDb = 4;
  const codCurve = uncCurve.map(([x, v]) => [Math.max(0, x - gainDb), v]).filter((p) => p[0] >= 0 && p[1] > 1e-10);
  const L = { x: 52, y: 170, w: 940, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'AYNI BER’DE YATAY MESAFE = KOD KAZANCI', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.2 });
  text(ctx, 'kodlu eğri: temsili 4,0 dB kazanç · aynı oran ve bilgi hızı', L.x + L.w - 24, L.y + 32, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'right' });
  const caliper = 1e-5; // hedef BER
  // hedef BER'de gereken Eb/N0 (teorik eğriden interpolasyon)
  const interp = (curve, target) => {
    for (let i = 1; i < curve.length; i++) {
      const [x0, y0] = curve[i - 1], [x1, y1] = curve[i];
      const l0 = Math.log10(y0), l1 = Math.log10(y1), lt = Math.log10(target);
      if ((l0 - lt) * (l1 - lt) <= 0 && l0 !== l1) return x0 + (x1 - x0) * (l0 - lt) / (l0 - l1);
    }
    return null;
  };
  const xUnc = interp(uncCurve, caliper), xCod = interp(codCurve, caliper);
  const ch = berChart(ctx, L.x + 26, L.y + 52, 888, 430, {
    xMin: 0, xMax: 12, yTop: 0, yBot: -8, pad: { l: 62, r: 22, t: 28, b: 48 }, gridX: 1, gridY: 1,
    curves: [
      { pts: uncCurve, color: b, lw: 3, points: false },
      { pts: codCurve, color: a, lw: 3.4, glow: 16, points: false },
    ],
    markers: [
      { x: xUnc, ber: caliper, vline: true, color: b, alpha: 0.8, r: 5, label: `kodlanmamış ${xUnc.toFixed(2).replace('.', ',')} dB`, dx: 8, dy: -12, align: 'left' },
      { x: xCod, ber: caliper, vline: true, color: a, alpha: 0.8, r: 5, label: `kodlu ${xCod.toFixed(2).replace('.', ',')} dB`, dx: -8, dy: 22, align: 'right' },
    ],
    showFrame: false, xLabel: 'Eb/N₀ (dB)', yLabel: '',
  });
  if (ch) {
    text(ctx, 'BER (log)', ch.plot.x - 46, ch.plot.y - 10, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.56)' });
    // kazanç oku
    const y = ch.py(caliper) - 16;
    const xa = ch.px(xCod), xb = ch.px(xUnc);
    D.arrow(ctx, xa, y, xb, y, { color: AM, lw: 3, head: 12, double: true });
    D.roundRect(ctx, (xa + xb) / 2 - 84, y - 46, 168, 38, 10); ctx.fillStyle = 'rgba(6,11,22,0.94)'; ctx.fill(); ctx.strokeStyle = withAlpha(AM, 0.6); ctx.lineWidth = 1.2; ctx.stroke();
    text(ctx, `KOD KAZANCI ${(xUnc - xCod).toFixed(1).replace('.', ',')} dB`, (xa + xb) / 2, y - 22, { size: 13.2, family: 'mono', weight: 700, color: AM, align: 'center' });
    text(ctx, 'kodlanmamış BPSK', ch.px(10.6), ch.py(bpskBer(10.6)) - 12, { size: 11, family: 'mono', weight: 600, color: b, align: 'right' });
    text(ctx, 'kodlu (temsili)', ch.px(4.4), ch.py(bpskBer(8.4)) - 12, { size: 11, family: 'mono', weight: 600, color: a });
    text(ctx, 'Hedef BER = 10⁻⁵', ch.plot.x + 8, ch.py(caliper) + 22, { size: 10.8, family: 'mono', weight: 600, color: 'rgba(230,240,252,0.8)' });
  }
  // alt: üç kural
  const rules = [
    ['1 · AYNI HIZ', 'Kodlu sistemin bit enerjisi: Ec = R·Eb. Eb/N₀ bilgi biti başına tanımlanır; kod oranıyla ölçeklenir.', b],
    ['2 · AYNI BER', 'Şelale bölgesinin dik kısmında karşılaştır; yarım desibel bile önemli olabilir.', a],
    ['3 · AYNI KARAR', 'Sert ve yumuşak karar eğrileri aynı grafikte karıştırılmaz. Yumuşak ~2 dB avantajlıdır.', MINT],
  ];
  rules.forEach(([k, d, c], i) => {
    const x = L.x + 26 + i * 300, y = L.y + 490;
    D.roundRect(ctx, x, y, 286, 70, 11); ctx.fillStyle = withAlpha(c, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.22); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, k, x + 12, y + 23, { size: 10.4, family: 'mono', weight: 600, color: c, ls: 0.8 });
    text(ctx, d, x + 12, y + 42, { size: 10.4, family: 'body', color: 'rgba(216,229,245,0.72)', maxWidth: 262 });
    text(ctx, d.length > 74 ? d.slice(74) : '', x + 12, y + 58, { size: 10.4, family: 'body', color: 'rgba(216,229,245,0.72)', maxWidth: 262 });
  });

  // Sağ: birlik sınırı & benzetim
  const R = { x: 1016, y: 170, w: 532, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'BİRLEŞİM SINIRI (UNION BOUND)', R.x + 24, R.y + 32, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.15 });
  D.roundRect(ctx, R.x + 24, R.y + 52, R.w - 48, 136, 14); ctx.fillStyle = withAlpha(b, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.24); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'Pb ≤ (1/k) · Σ_w A_w · Q(√(2·R·w·Eb/N₀))', R.x + 40, R.y + 90, { size: 14.4, family: 'mono', weight: 600, color: '#f4f9fe' });
  D.paragraph(ctx, 'A_w: w ağırlıklı kod kelimesi sayısı. Her olası hatalı kelimenin w bitini yanlış sayıp toplar; yüksek SNR’da en küçük w (d_min) terim baskındır.', R.x + 40, R.y + 112, R.w - 80, { size: 11.4, family: 'body', weight: 500, color: 'rgba(216,229,245,0.72)', lh: 1.44, maxLines: 3 });
  // küçük tablo: (7,4) Hamming ağırlık sayacı
  text(ctx, 'ÖRNEK: HAMMING(7,4) AĞIRLIK SAYACI', R.x + 24, R.y + 222, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 1.05 });
  const we = [['w', '0', '3', '4', '7'], ['A_w', '1', '7', '7', '1']];
  we.forEach((row, ri) => row.forEach((v, ci) => {
    const x = R.x + 30 + ci * 66, y = R.y + 238 + ri * 34;
    D.roundRect(ctx, x, y, 58, 28, 7); ctx.fillStyle = ri === 0 ? 'rgba(255,255,255,0.06)' : withAlpha(a, 0.1); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1; ctx.stroke();
    text(ctx, v, x + 29, y + 19, { size: 11.8, family: 'mono', weight: 600, color: ri === 0 ? 'rgba(214,228,246,0.7)' : '#f4f9fe', align: 'center' });
  }));
  D.paragraph(ctx, 'Kod kelimesi sayısı 2ᵏ = 16; sıfır dışı 15 kelimenin ağırlıkları 3, 4 ve 7’dir. d_min = 3 olduğu için toplamda en fazla 1 hata düzeltilir; asimptotik eğim Q(√(2·(4/7)·3·Eb/N₀)) olur.', R.x + 24, R.y + 318, R.w - 48, { size: 11.4, family: 'body', weight: 500, color: 'rgba(216,229,245,0.7)', lh: 1.46, maxLines: 4 });
  // benzetim vs teori
  D.roundRect(ctx, R.x + 24, R.y + 398, R.w - 48, 150, 14); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'ANALİTİK SINIR + MONTE CARLO', R.x + 40, R.y + 424, { size: 10.4, family: 'mono', weight: 600, color: MINT, ls: 1.05 });
  D.paragraph(ctx, 'Benzetim gerçek bitleri gürültüye sokup sayar; 10⁻⁶’yı görmek için ≥10⁷ bit gerekir. Sınır ise düşük hata oranlarına ekstrapolasyon sağlar. İkisi birlikte: sınır güvenli üst çerçeve, benzetim gerçekçi çapa. Fark büyükse kodda beklenmeyen hata mekanizması vardır.', R.x + 40, R.y + 446, R.w - 80, { size: 11.4, family: 'body', weight: 500, color: 'rgba(216,229,245,0.72)', lh: 1.46, maxLines: 5 });
}

// ---------- Sahne 3: Şelale ve Hata Tabanı ----------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Şelale ve Hata Tabanı', 'Şelale bölgesi kod oranı ve d_min ile iner; düşük BER’de düşük ağırlıklı kelimeler ve tuzak kümeleri düz bir taban bırakabilir. FER, BER’den daha görünürdür.');
  const AM = '#fbbf24', VI = '#a78bfa', RO = '#fb7185', CY = '#5ad7e8', MINT = '#6ee7b7';
  const L = { x: 52, y: 170, w: 940, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'ŞEMATİK BER EĞRİSİ — İKİ BÖLGE', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.2 });
  text(ctx, 'şelale: dik düşüş · taban: düzlük', L.x + L.w - 24, L.y + 32, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'right' });
  // şematik eğriler
  const xs = []; for (let db = 0; db <= 8; db += 0.25) xs.push(db);
  const wf = (db, floor) => {
    const base = Math.pow(10, -(db - 1) * 1.9);
    return Math.max(floor, base);
  };
  const curveIdeal = xs.map((db) => [db, Math.max(1e-9, Math.pow(10, -(db) * 1.9 - 0.2))]);
  const curveFloor = xs.map((db) => [db, Math.max(2e-7, wf(db, 2e-7) * 0.8 + 2e-7)]);
  const curveBad = xs.map((db) => [db, Math.max(3e-5, Math.pow(10, -(db) * 1.2 - 0.5))]);
  const ch = berChart(ctx, L.x + 26, L.y + 52, 888, 440, {
    xMin: 0, xMax: 8, yTop: 0, yBot: -8, pad: { l: 62, r: 22, t: 30, b: 48 }, gridX: 1, gridY: 1,
    curves: [
      { pts: curveIdeal, color: MINT, lw: 3, glow: 10, points: false },
      { pts: curveFloor, color: a, lw: 3.2, points: false },
      { pts: curveBad, color: RO, lw: 2.6, dash: [6, 5], points: false },
    ],
    showFrame: false, xLabel: 'Eb/N₀ (dB)', yLabel: '',
    zones: [{ x0: 3, x1: 8, ber0: 1e-6, color: AM, label: 'HATA TABANI BÖLGESİ (şematik)' }],
  });
  if (ch) {
    text(ctx, 'BER (log)', ch.plot.x - 46, ch.plot.y - 10, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.56)' });
    text(ctx, 'temiz şelale', ch.px(6.6), ch.py(1e-8) - 10, { size: 11.4, family: 'mono', weight: 600, color: MINT, align: 'right' });
    text(ctx, 'hata tabanı (tuzak küme / düşük ağırlık)', ch.px(5.8), ch.py(4e-7) - 12, { size: 11.2, family: 'mono', weight: 600, color: a });
    text(ctx, 'yüksek hata tabanı — uzun blokta FER patlar', ch.px(0.25), ch.py(3e-5) - 14, { size: 11, family: 'mono', weight: 600, color: RO });
    // canlı tarama
    const sx = ch.px(1 + ((t * 0.5) % 7));
    D.line(ctx, sx, ch.plot.y, sx, ch.plot.y + ch.plot.h, { color: 'rgba(255,255,255,0.18)', lw: 1.4, dash: [4, 6] });
  }
  // sağ panel: FER ve nedenler
  const R = { x: 1016, y: 170, w: 532, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'FER vs BER — VE TABANIN NEDENLERİ', R.x + 24, R.y + 32, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.15 });
  // blok görseli: 12 bloktan 1’i hatalı
  const blocksY = R.y + 62;
  for (let k = 0; k < 12; k++) bitCell(ctx, R.x + 26 + (k % 6) * 80, blocksY + Math.floor(k / 6) * 52, 66, 40, k === 8 ? 1 : 0, { color: k === 8 ? RO : MINT, error: k === 8, size: 16, r: 9, label: `BLK ${k + 1}`, labelSize: 8, labelColor: k === 8 ? RO : 'rgba(214,228,246,0.45)' });
  text(ctx, 'FER ≈ 1/12 blok hatalı; BER ise içindeki birkaç bit / yüzlerce bit = çok daha küçük.', R.x + 26, R.y + 176, { size: 11.4, family: 'body', color: 'rgba(216,229,245,0.72)' });
  const reasons = [
    ['Düşük ağırlıklı kod kelimeleri', 'Kodun minimum mesafesi ve A_w sayacı tabanı belirler. Dış kod / daha uzun blok yardımcı olur.', RO],
    ['Trapping setler (tuzak kümeler)', 'LDPC inanç yayılımında birkaç düğümün kilitlenip yanlış sendroma takılması. Girth ve tasarım önemli.', a],
    ['Turbo hata tabanı', 'Düşük ağırlıklı girdilerden doğan kelimeler; serpiştirici tasarımı ve post-processing azaltır.', VI],
    ['FER hedefi', 'İletişimde genellikle BLER %10 (ilk HARQ) veya 10⁻⁵ (URLLC) hedeflenir; BER tek başına yetmez.', b],
  ];
  reasons.forEach(([k, d, c], i) => {
    const y = R.y + 206 + i * 86;
    D.roundRect(ctx, R.x + 24, y, R.w - 48, 74, 12); ctx.fillStyle = withAlpha(c, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.22); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, k, R.x + 40, y + 24, { size: 12.2, family: 'display', weight: 600, color: c });
    text(ctx, d, R.x + 40, y + 45, { size: 10.6, family: 'body', color: 'rgba(216,229,245,0.7)', maxWidth: R.w - 84 });
    if (d.length > 92) text(ctx, d.slice(92), R.x + 40, y + 61, { size: 10.6, family: 'body', color: 'rgba(216,229,245,0.7)', maxWidth: R.w - 84 });
  });
  D.roundRect(ctx, R.x + 24, R.y + 540, R.w - 48, 22, 7); ctx.fillStyle = withAlpha(AM, 0.08); ctx.fill();
  text(ctx, 'FER ≈ 1 − (1 − BER)^blok uzunluğu (küçük BER’de ≈ BER × n)', R.x + 38, R.y + 556, { size: 10.2, family: 'mono', color: withAlpha(AM, 0.9) });
}

// ---------- Sahne 4: Karşılaştırma ----------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Karşılaştırma: Hamming, Viterbi, LDPC, Polar', 'Eşit oran ve eşit BER’de konuşmak şart. Uncoded BPSK 1e-5’e 9,59 dB isterken LDPC ~1 dB, yumuşak Viterbi ~4 dB civarındadır.');
  const cmp = getCompare();
  const vi = '#a78bfa', ro = '#fb7185', cy = '#5ad7e8', mint = '#6ee7b7', pnk = '#f472b6';
  const L = { x: 52, y: 170, w: 1060, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'BER KARŞILAŞTIRMASI — GERÇEK BENZETİM + TEORİ', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.2 });
  text(ctx, '7–9 bin bilgi biti/nokta · K=3 (7,5)₈ Viterbi · Hamming(7,4)', L.x + L.w - 24, L.y + 32, { size: 10.8, family: 'mono', color: 'rgba(214,228,246,0.58)', align: 'right' });
  const rev = clamp((u - 0.06) / 0.4, 0, 1);
  const ch = berChart(ctx, L.x + 26, L.y + 52, 1008, 470, {
    xMin: 0, xMax: 11, yTop: 0, yBot: -7, pad: { l: 64, r: 22, t: 30, b: 50 }, gridX: 1, gridY: 1,
    curves: [
      { pts: uncCurve, color: cy, lw: 2.6, reveal: rev, points: false },
      { pts: hamCurve, color: '#fbbf24', lw: 2.4, reveal: rev, points: false },
      { pts: cmp.convHard, color: ro, lw: 2.4, reveal: rev, points: true, dotR: 3.2 },
      { pts: cmp.convSoft, color: mint, lw: 2.6, reveal: rev, points: true, dotR: 3.2 },
    ],
    markers: [
      { x: 0, ber: 0.5, vline: true, color: vi, alpha: 0.75, r: 0.01, label: 'Shannon sınırı R=1/2: 0 dB', dx: 10, dy: 14, align: 'left' },
      { x: 1, ber: 1e-6, color: pnk, r: 6, label: 'LDPC uzun blok ≈ 1 dB', dx: 10, dy: 8, align: 'left' },
    ],
    showFrame: false, xLabel: 'Eb/N₀ (dB)', yLabel: '',
  });
  if (ch) {
    text(ctx, 'BER (log)', ch.plot.x - 46, ch.plot.y - 10, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.56)' });
    // efsane
    const leg = [['Kodlanmamış BPSK', cy], ['Hamming(7,4) sert (teori)', '#fbbf24'], ['Viterbi K=3 sert', ro], ['Viterbi K=3 yumuşak', mint]];
    leg.forEach(([l, c], i) => {
      const lx = ch.plot.x + 12 + (i % 2) * 220, ly = ch.plot.y + 18 + Math.floor(i / 2) * 22;
      D.line(ctx, lx, ly - 4, lx + 20, ly - 4, { color: c, lw: 3 });
      text(ctx, l, lx + 27, ly, { size: 10.2, family: 'mono', weight: 500, color: 'rgba(222,234,248,0.82)' });
    });
    // kazanç oku uncoded -> soft Viterbi approx
    const xUnc = 9.59 * 0 + 0; // 10^-5 uncoded 9.59 dB
    const softPt = cmp.convSoft.filter((p) => p[1] > 0 && p[1] < 1e-3).slice(-1)[0];
    if (softPt) {
      // yatay karşılaştırma notu
      const y5 = ch.py(1e-5);
      D.roundRect(ctx, ch.px(2.4), y5 + 14, 308, 54, 10); ctx.fillStyle = 'rgba(6,11,22,0.92)'; ctx.fill(); ctx.strokeStyle = withAlpha(AM, 0.45); ctx.lineWidth = 1; ctx.stroke();
      text(ctx, '10⁻⁵ hedefi: BPSK 9,59 dB → yumuşak Viterbi ~6 dB', ch.px(2.4) + 14, y5 + 36, { size: 10.4, family: 'mono', weight: 600, color: AM });
      text(ctx, 'K=7 uzun blok Viterbi ~4–5 dB; LDPC ~1 dB (temsili)', ch.px(2.4) + 14, y5 + 54, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.68)' });
    }
  }
  // Sağ: karşılaştırma kartı
  const R = { x: 1136, y: 170, w: 412, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, '10⁻⁵ CİVARI — KABA TABLO', R.x + 24, R.y + 32, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.15 });
  const table = [
    ['Kodlanmamış BPSK', 'R = 1', '≈ 9,6 dB', cy],
    ['Hamming(7,4) sert', 'R = 4/7', '≈ 9 dB (mütevazı)', '#fbbf24'],
    ['Viterbi K=3 yumuşak', 'R = 1/2', '≈ 6 dB', mint],
    ['Viterbi K=7 yumuşak', 'R = 1/2', '≈ 4–5 dB', ro],
    ['Turbo (uzun blok)', 'R = 1/2', '≈ 0,7 dB', pnk],
    ['LDPC (uzun blok)', 'R = 1/2', '≈ 1 dB', vi],
    ['Polar CA-SCL (kısa)', 'kısa blok', 'kısa blokta güçlü', a],
  ];
  table.forEach(([k, r, v, c], i) => {
    const y = R.y + 62 + i * 60;
    D.roundRect(ctx, R.x + 24, y, R.w - 48, 52, 11); ctx.fillStyle = withAlpha(c, 0.055); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.22); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, k, R.x + 38, y + 22, { size: 12, family: 'display', weight: 600, color: c });
    text(ctx, r, R.x + 38, y + 40, { size: 9.8, family: 'mono', color: 'rgba(214,228,246,0.58)' });
    text(ctx, v, R.x + R.w - 38, y + 32, { size: 11.4, family: 'mono', weight: 600, color: '#f4f9fe', align: 'right' });
  });
  text(ctx, 'Dikkat: blok uzunluğu, karar türü, delme ve yineleme', R.x + 26, R.y + 500, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.62)' });
  text(ctx, 'sayıları birkaç desibel oynatır. Tablo yön gösterir, garanti değil.', R.x + 26, R.y + 520, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.62)' });
  text(ctx, 'Ayrıntılı tablo: Ansiklopedi → Karşılaştırma sekmesi.', R.x + 26, R.y + 548, { size: 10.8, family: 'mono', weight: 600, color: a });
  flowDots(ctx, (s) => [L.x + 40 + s * (L.w - 80), L.y + 546], t, { count: 5, speed: 0.15, color: AM, r: 2.2, alpha: 0.5 });
}

export function renderCh11(E) {
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
