// Bölüm 06 — Turbo Kodlar (4 sahne)
import * as D from '../engine/draw.js';
import { bitRow, bitCell, berChart, flowDots, clamp, withAlpha, roundRect, text, TAU, mod, pulse } from '../engine/code-vis.js';
import { bpskBer } from '../labs/cores/ber.js';

const { appear } = D;
const AM = '#fbbf24', VI = '#a78bfa', RO = '#fb7185', CY = '#5ad7e8';

const uncodedPts = Array.from({ length: 49 }, (_, i) => { const x = -1 + i * 10 / 48; return [x, bpskBer(Math.max(0, x))]; }).filter((p) => p[1] > 1e-11);

// ---------- Sahne 1: 1993 ----------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('1993: Sınırın Kapısı Aralanıyor', 'Berrou, Glavieux ve Thitimajshima, ICC 1993 Cenevre: yarım oranlı turbo kod, 10⁻⁵ BER’e 0,7 dB’de ulaştı.');
  const L = { x: 52, y: 170, w: 760, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'ICC ’93 · CENEVRE BİLDİRİSİ', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.25 });
  // makale kapağı
  D.roundRect(ctx, L.x + 30, L.y + 56, L.w - 60, 214, 16); ctx.fillStyle = withAlpha(a, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.3); ctx.lineWidth = 1.4; ctx.stroke();
  text(ctx, '“Near Shannon Limit Error-Correcting Coding', L.x + 52, L.y + 100, { size: 23, family: 'display', weight: 600, color: '#f4f9fe' });
  text(ctx, 'and Decoding: Turbo-Codes”', L.x + 52, L.y + 134, { size: 23, family: 'display', weight: 600, color: '#f4f9fe' });
  text(ctx, 'C. Berrou, A. Glavieux, P. Thitimajshima', L.x + 52, L.y + 174, { size: 13.4, family: 'mono', weight: 600, color: withAlpha(a, 0.92) });
  text(ctx, 'ENST Bretagne · IEEE ICC 1993, Cenevre · Bildiri No. 1', L.x + 52, L.y + 200, { size: 11.6, family: 'mono', color: 'rgba(214,228,246,0.64)' });
  // turbo amblemi (özgün çizim: geri beslemeli döngü)
  const cx = L.x + 636, cy = L.y + 140, rr = 42;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 0.5);
  for (let k = 0; k < 2; k++) {
    ctx.strokeStyle = withAlpha(k ? b : AM, 0.85); ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, rr, k * Math.PI + 0.25, k * Math.PI + Math.PI - 0.45); ctx.stroke();
    const ang = k * Math.PI + Math.PI - 0.55;
    ctx.fillStyle = withAlpha(k ? b : AM, 0.9);
    ctx.beginPath(); ctx.moveTo(Math.cos(ang - 0.25) * rr, Math.sin(ang - 0.25) * rr);
    ctx.lineTo(Math.cos(ang + 0.32) * (rr + 13), Math.sin(ang + 0.32) * (rr + 13));
    ctx.lineTo(Math.cos(ang + 0.05) * (rr - 13), Math.sin(ang + 0.05) * (rr - 13)); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  text(ctx, 'TURBO', cx, cy + 6, { size: 17, family: 'display', weight: 700, color: '#f4f9fe', align: 'center' });
  text(ctx, 'geri beslemeli', cx, cy + 24, { size: 9.2, family: 'mono', color: 'rgba(214,228,246,0.65)', align: 'center' });
  // sayısal kartlar
  const facts = [
    ['K = 5', 'üretici (37, 21)₈', 'iki RSC · 16 durum', b],
    ['65 536 bit', 'blok ve serpiştirici', '256 × 256 matris', VI],
    ['0,7 dB', 'BER = 10⁻⁵', '18 yinelemede', AM],
    ['~0,5 dB', 'ikili modülasyon sınırına', 'Shannon sınırı 0 dB', a],
  ];
  facts.forEach(([v, l1, l2, c], i) => {
    const x = L.x + 30 + (i % 2) * 356, y = L.y + 292 + Math.floor(i / 2) * 110, w = 340, h = 96;
    D.roundRect(ctx, x, y, w, h, 14); ctx.fillStyle = withAlpha(c, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.26); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, v, x + 18, y + 40, { size: 28, family: 'display', weight: 600, color: c });
    text(ctx, l1, x + 18, y + 64, { size: 12, family: 'mono', weight: 600, color: 'rgba(232,240,252,0.86)' });
    text(ctx, l2, x + 18, y + 84, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.56)' });
  });
  text(ctx, 'Bildiri, o güne kadar “pratikte imkânsız” sanılan sınıra yarım desibelden yakın bir sonuç gösterdi.', L.x + 30, L.y + 538, { size: 12, family: 'body', color: 'rgba(214,228,246,0.68)' });

  // Sağ: BER grafiği
  const R = { x: 836, y: 170, w: 712, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'SINIRIN KAPISI AÇILIYOR — BER EĞRİSİ', R.x + 24, R.y + 32, { size: 11.2, family: 'mono', weight: 600, color: AM, ls: 1.2 });
  const rev = clamp(u * 1.6, 0, 1);
  const chart = berChart(ctx, R.x + 16, R.y + 50, R.w - 32, 420, {
    xMin: -1, xMax: 10, yTop: 0, yBot: -6, pad: { l: 60, r: 20, t: 26, b: 48 }, gridX: 1, gridY: 1,
    curves: [
      { pts: uncodedPts, color: b, lw: 2.4, dash: [5, 5], reveal: rev, points: false },
      { pts: [[0.7, 1e-5], [1.2, 2e-7]], color: a, lw: 3.4, glow: 14, reveal: rev, points: true },
    ],
    markers: rev > 0.9 ? [
      { x: 0, ber: 0.5, vline: true, color: VI, alpha: 0.85, r: 0.01, label: '', dy: 0 },
      { x: 0.7, ber: 1e-5, color: AM, label: 'turbo: 0,7 dB @ 10⁻⁵', dx: 12, dy: -12, r: 6.4 },
    ] : [],
    showFrame: false, xLabel: 'Eb/N₀ (dB)', yLabel: '',
  });
  if (chart) {
    text(ctx, 'BER (log)', chart.plot.x - 48, chart.plot.y - 10, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.55)' });
    // Shannon sınırı etiketi
    const sx = chart.px(0);
    D.roundRect(ctx, sx + 8, chart.py(0.35) - 4, 214, 28, 8); ctx.fillStyle = 'rgba(8,15,27,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha(VI, 0.45); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, 'Shannon sınırı R=1/2: 0 dB', sx + 20, chart.py(0.35) + 14, { size: 10.6, family: 'mono', weight: 600, color: VI });
    text(ctx, 'kodlanmamış BPSK', chart.px(7.6), chart.py(bpskBer(7.6)) - 14, { size: 10.6, family: 'mono', color: b });
    text(ctx, 'turbo kod', chart.px(2.6), chart.py(2e-7) + 16, { size: 11.4, family: 'mono', weight: 600, color: a });
    // eski teknoloji kıyası
    D.roundRect(ctx, chart.px(3.6), chart.py(1e-4) - 12, 190, 46, 10); ctx.fillStyle = 'rgba(8,15,27,0.86)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 1; ctx.stroke();
    text(ctx, 'O güne dek en iyi pratik kodlar', chart.px(3.74), chart.py(1e-4) + 4, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.8)' });
    text(ctx, '(RS + Viterbi) Shannon’dan ~2,5–3 dB uzaktaydı', chart.px(3.74), chart.py(1e-4) + 22, { size: 9.6, family: 'mono', color: 'rgba(214,228,246,0.56)' });
  }
  D.paragraph(ctx, 'İddia ilk duyulduğunda inanılmadı: pek çok uzman “benzetimde hata olmalı” dedi. Oysa iki basit RSC kodlayıcı arasında gezdirilen yumuşak bilgi, kırk yıllık sınır boşluğunu bir çırpıda kapatmıştı.', R.x + 26, R.y + 486, R.w - 52, { size: 12, family: 'body', weight: 500, color: 'rgba(216,229,245,0.72)', lh: 1.5, maxLines: 3 });
}

// ---------- Sahne 2: Paralel Birleştirme ve İki RSC ----------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Paralel Birleştirme ve İki RSC', 'Aynı mesaj iki 8 durumlu RSC kodlayıcıya gider; ikinciden önce serpiştirici sırayı karıştırır. Çıkış: sistemli + 2 parite.');
  const bits = [1, 0, 1, 1, 0, 0, 1, 0];
  // serpiştirme permütasyonu
  const perm = [0, 3, 6, 1, 4, 7, 2, 5];
  const permBits = perm.map((i) => bits[i]);
  const L = { x: 52, y: 170, w: 1040, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'TURBO KODLAYICI — PARALEL BİRLEŞTİRME', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.25 });
  text(ctx, 'doğal oran 1/3 · p parite bitleri delinirse 1/2', L.x + L.w - 24, L.y + 32, { size: 11.4, family: 'mono', color: 'rgba(214,228,246,0.62)', align: 'right' });
  // giriş mesajı
  const mx = L.x + 44, my = L.y + 230;
  text(ctx, 'mesaj u (8 bit)', mx, my - 14, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.62)' });
  bitRow(ctx, mx, my, bits, { cell: 38, gap: 7, color: a, size: 17, r: 9, glow: 6 });
  // RSC1 (üst) ve RSC2 (alt)
  function rscBox(x, y, title, col, inputBits) {
    D.roundRect(ctx, x, y, 244, 128, 15); ctx.fillStyle = withAlpha(col, 0.08); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.45); ctx.lineWidth = 1.5; ctx.stroke();
    text(ctx, title, x + 16, y + 26, { size: 11.2, family: 'mono', weight: 600, color: col, ls: 0.9 });
    // 3 bellek kutusu + geri besleme
    for (let k = 0; k < 3; k++) {
      const bx = x + 24 + k * 46;
      D.roundRect(ctx, bx, y + 48, 32, 32, 7); ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.5); ctx.lineWidth = 1.2; ctx.stroke();
      const idx = Math.floor((t * 1.4 + k + (title.includes('2') ? 1 : 0)) % inputBits.length);
      text(ctx, String(inputBits[idx]), bx + 16, y + 69, { size: 14, family: 'mono', weight: 700, color: col, align: 'center' });
    }
    D.arrow(ctx, x + 216, y + 96, x + 44, y + 96, { color: withAlpha(col, 0.45), lw: 1.5, head: 7, curve: -0.25 });
    text(ctx, 'geri besleme', x + 130, y + 116, { size: 9.2, family: 'mono', color: 'rgba(214,228,246,0.55)', align: 'center' });
    text(ctx, '3 bellek → 8 durum', x + 228, y + 26, { size: 9.8, family: 'mono', color: 'rgba(214,228,246,0.58)', align: 'right' });
  }
  rscBox(L.x + 560, L.y + 66, 'RSC 1 · (1, 13/15)₈', b, bits);
  rscBox(L.x + 560, L.y + 340, 'RSC 2 · (1, 13/15)₈', VI, permBits);
  // serpiştirici kutusu (orta alt)
  const ix = L.x + 402, iy = L.y + 330;
  D.roundRect(ctx, ix, iy, 128, 140, 14); ctx.fillStyle = withAlpha(AM, 0.08); ctx.fill(); ctx.strokeStyle = withAlpha(AM, 0.4); ctx.lineWidth = 1.4; ctx.stroke();
  text(ctx, 'π SERPİŞTİRİCİ', ix + 64, iy + 24, { size: 10.6, family: 'mono', weight: 600, color: AM, align: 'center' });
  // karışan indeksler
  for (let k = 0; k < 8; k++) {
    const col = k % 4, row = Math.floor(k / 4);
    const bx = ix + 14 + col * 26, by = iy + 38 + row * 46;
    const moving = Math.sin(t * 2.2 + k * 0.7) > 0.55;
    D.roundRect(ctx, bx, by, 22, 34, 6); ctx.fillStyle = withAlpha(AM, moving ? 0.34 : 0.12); ctx.fill();
    text(ctx, String(permBits[k]), bx + 11, by + 22, { size: 13, family: 'mono', weight: 700, color: '#fff', align: 'center' });
  }
  text(ctx, `[${perm.join(',')}]`, ix + 64, iy + 132, { size: 9.2, family: 'mono', color: 'rgba(214,228,246,0.54)', align: 'center' });
  // bağlantı okları
  D.arrow(ctx, mx + 8 * 45 + 12, my + 40, L.x + 556, L.y + 118, { color: b, lw: 2, head: 9, curve: 0.1 });
  D.arrow(ctx, mx + 8 * 45 + 12, my + 44, ix - 6, iy + 62, { color: AM, lw: 2, head: 9, curve: 0.14 });
  D.arrow(ctx, ix + 128, iy + 76, L.x + 556, L.y + 396, { color: VI, lw: 2, head: 9, curve: -0.08 });
  // çıkışlar (sağ üst & sağ alt)
  const outX = L.x + 834;
  text(ctx, 'sistemli u', outX, L.y + 82, { size: 11, family: 'mono', weight: 600, color: a });
  bitRow(ctx, outX, L.y + 92, bits, { cell: 22, gap: 4, color: a, size: 11, r: 5 });
  text(ctx, 'parite p₁', outX, L.y + 146, { size: 11, family: 'mono', weight: 600, color: b });
  bitRow(ctx, outX, L.y + 156, [1, 1, 0, 1, 0, 1, 1, 0], { cell: 22, gap: 4, color: b, size: 11, r: 5 });
  text(ctx, 'parite p₂', outX, L.y + 356, { size: 11, family: 'mono', weight: 600, color: VI });
  bitRow(ctx, outX, L.y + 366, [1, 0, 1, 0, 1, 1, 0, 1], { cell: 22, gap: 4, color: VI, size: 11, r: 5 });
  D.arrow(ctx, L.x + 806, L.y + 118, outX - 6, L.y + 102, { color: b, lw: 1.6, head: 7 });
  D.arrow(ctx, L.x + 806, L.y + 392, outX - 6, L.y + 376, { color: VI, lw: 1.6, head: 7 });
  // alt bilgi
  D.roundRect(ctx, L.x + 34, L.y + 496, L.w - 68, 58, 12); ctx.fillStyle = withAlpha(a, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.22); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'Serpiştirici, iki kodlayıcının zayıf noktalarını ayırır: uzun ve rastgele görünümlü tek bir blok kodu doğar.', L.x + 52, L.y + 530, { size: 12.4, family: 'body', color: 'rgba(220,232,248,0.78)' });

  // Sağ panel: LTE RSC formula + oran
  const R = { x: 1116, y: 170, w: 432, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, '8 DURUMLU RSC — LTE/LTE-A STANDARDI', R.x + 24, R.y + 32, { size: 10.8, family: 'mono', weight: 600, color: VI, ls: 1.05 });
  text(ctx, 'G(D) = [ 1 ,  g₁(D)/g₀(D) ]', R.x + 24, R.y + 74, { size: 15.4, family: 'mono', weight: 600, color: '#f4f9fe' });
  text(ctx, 'g₀(D) = 1 + D² + D³  (15₈)', R.x + 24, R.y + 104, { size: 12.6, family: 'mono', color: 'rgba(222,234,248,0.82)' });
  text(ctx, 'g₁(D) = 1 + D + D³   (13₈)', R.x + 24, R.y + 128, { size: 12.6, family: 'mono', color: 'rgba(222,234,248,0.82)' });
  D.paragraph(ctx, 'Geri besleme, tek bir 1 bitinin bile uzun süre etkili olmasını sağlar: sistemli çıkış bir ağırlık-2 girdide bile çok sayıda parite biti üretir. İç serpiştirici LTE’de cebirsel QPP (quadratic permutation polynomial) ile contention-free çalışır.', R.x + 24, R.y + 154, R.w - 48, { size: 11.8, family: 'body', weight: 500, color: 'rgba(216,229,245,0.72)', lh: 1.48, maxLines: 6 });
  const st = [['8', 'durum', b], ['1/3', 'doğal oran', a], ['2', 'RSC kopyası', VI]];
  st.forEach(([v, l, c], i) => {
    const x = R.x + 24 + i * 130, y = R.y + 344;
    D.roundRect(ctx, x, y, 118, 76, 12); ctx.fillStyle = withAlpha(c, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.26); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, v, x + 14, y + 36, { size: 24, family: 'display', weight: 600, color: c });
    text(ctx, l, x + 14, y + 58, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.62)' });
  });
  D.roundRect(ctx, R.x + 24, R.y + 444, R.w - 48, 108, 14); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'TRELLIS TERMİNASYONU', R.x + 40, R.y + 470, { size: 10.4, family: 'mono', weight: 600, color: AM, ls: 1.05 });
  D.paragraph(ctx, 'Kuyruk bitleri iki kodlayıcının da sıfır durumunda kapanmasını sağlar; böylece blok sonunda çözücü bilinen durumdan başlar.', R.x + 40, R.y + 492, R.w - 80, { size: 11.4, family: 'body', weight: 500, color: 'rgba(214,228,246,0.68)', lh: 1.44, maxLines: 3 });
  flowDots(ctx, (s) => [L.x + 500 + s * 330, L.y + 500 + (s < 0.5 ? 9 : 9)], t, { count: 4, speed: 0.14, color: AM, r: 2.4 });
}

// ---------- Sahne 3: BCJR ve Yumuşak Bilgi Alışverişi ----------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('BCJR ve Yumuşak Bilgi Alışverişi', 'İki SISO çözücü yalnızca “dışsal” bilgiyi el değiştirir: L(u) = La(u) + Lc·ys + Le(u). Yineleme her turda hataları eritir.');
  const am = '#fbbf24', vi = '#a78bfa', ro = '#fb7185';
  const iter = 1 + Math.floor((t * 0.55) % 6);
  const L = { x: 52, y: 170, w: 1010, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'YİNELEMELİ TURBO ÇÖZÜCÜ — İKİ SISO ARASINDA DÖNGÜ', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.22 });
  text(ctx, `yineleme ${iter} / 6 · dışsal bilgi (extrinsic) el değiştiriyor`, L.x + L.w - 24, L.y + 32, { size: 11.6, family: 'mono', weight: 600, color: AM, align: 'right' });
  // DEC1 ve DEC2 kutuları
  const siso = (x, y, title, sub, col, alpha) => {
    D.roundRect(ctx, x, y, 290, 194, 16); ctx.fillStyle = withAlpha(col, 0.08); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.5 * alpha); ctx.lineWidth = 1.6; ctx.stroke();
    text(ctx, title, x + 18, y + 30, { size: 12.4, family: 'mono', weight: 600, color: col });
    text(ctx, sub, x + 18, y + 50, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.6)' });
    // iç BCJR: ileri/geri dalgaları
    const gy = y + 120;
    D.plot(ctx, (uu) => (uu - 0.5) * 1.2, { x: x + 24, y: gy, w: 104, amp: -30, color: withAlpha(col, 0.65), lw: 2, samples: 24 });
    D.plot(ctx, (uu) => (0.5 - uu) * 1.2, { x: x + 162, y: gy, w: 104, amp: -30, color: withAlpha('#ffffff', 0.45), lw: 2, samples: 24 });
    text(ctx, 'α ileri', x + 76, gy + 44, { size: 9.6, family: 'mono', color: withAlpha(col, 0.85), align: 'center' });
    text(ctx, 'β geri', x + 214, gy + 44, { size: 9.6, family: 'mono', color: 'rgba(222,234,248,0.7)', align: 'center' });
    text(ctx, 'γ dal ölçütüyle MAP', x + 145, y + 178, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.62)', align: 'center' });
  };
  siso(L.x + 60, L.y + 84, 'SISO 1 · BCJR', 'kanal + sistemli + parite p₁', b, 1);
  siso(L.x + 660, L.y + 84, 'SISO 2 · BCJR', 'serpiştirilmiş girdi + p₂', a, 1);
  // serpiştiriciler (üst π, alt π⁻¹)
  const piBox = (x, y, label, col) => {
    D.roundRect(ctx, x, y, 170, 60, 12); ctx.fillStyle = withAlpha(col, 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.5); ctx.lineWidth = 1.3; ctx.stroke();
    text(ctx, label, x + 85, y + 36, { size: 14, family: 'mono', weight: 600, color: col, align: 'center' });
  };
  piBox(L.x + 420, L.y + 70, 'π  serpiştirici', AM);
  piBox(L.x + 420, L.y + 248, 'π⁻¹  ters serpiştirici', AM);
  // dönüş okları
  D.arrow(ctx, L.x + 352, L.y + 118, L.x + 416, L.y + 102, { color: AM, lw: 2, head: 8 });
  D.arrow(ctx, L.x + 594, L.y + 102, L.x + 656, L.y + 138, { color: AM, lw: 2, head: 8 });
  D.arrow(ctx, L.x + 656, L.y + 218, L.x + 594, L.y + 276, { color: VI, lw: 2, head: 8 });
  D.arrow(ctx, L.x + 416, L.y + 280, L.x + 352, L.y + 242, { color: VI, lw: 2, head: 8 });
  // akan LLR paketleri (üst gidiş, alt dönüş)
  const flowLLR = (def, col, off) => flowDots(ctx, (s) => def(s), t, { count: 4, speed: 0.32, color: col, r: 3.4, offset: off });
  flowLLR((s) => [L.x + 352 + s * 304, L.y + 100 + Math.sin(s * Math.PI) * -24], AM, 0);
  flowLLR((s) => [L.x + 656 - s * 304, L.y + 276 + Math.sin(s * Math.PI) * 24], VI, 0.2);
  // Le ve La etiketleri
  text(ctx, 'Le₁ → La₂ (dışsal)', L.x + 504, L.y + 60, { size: 10.6, family: 'mono', weight: 600, color: AM, align: 'center' });
  text(ctx, 'Le₂ → La₁ (dışsal)', L.x + 504, L.y + 334, { size: 10.6, family: 'mono', weight: 600, color: VI, align: 'center' });
  // LLR güven grafiği (yineleme ilerledikçe büyüyen)
  const gy = L.y + 372;
  D.line(ctx, L.x + 44, gy - 12, L.x + L.w - 44, gy - 12, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  text(ctx, 'BİT GÜVENİ |LLR| — YİNELEMELER İLERLEDİKÇE', L.x + 44, gy + 12, { size: 10.4, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const bitsT = 24;
  for (let i = 0; i < bitsT; i++) {
    const x = L.x + 52 + i * 37;
    const wrong = i === 5 || i === 14 || i === 19;
    const conf = 1 - Math.exp(-(iter + (Math.sin(i * 3.7) + 1) * 0.6) / 2.4);
    const h = 14 + conf * 84;
    const col = wrong ? (conf > 0.7 ? a : ro) : a;
    D.roundRect(ctx, x, gy + 132 - h, 24, h, 5);
    ctx.fillStyle = withAlpha(col, 0.35 + 0.55 * conf); ctx.fill();
    if (wrong) { ctx.strokeStyle = withAlpha(AM, 0.8); ctx.lineWidth = 1.4; ctx.stroke(); }
  }
  text(ctx, `tur ${iter}: dışsal bilgi kristalleşiyor → işaretler doğru biti göstermeye başlıyor`, L.x + 44, gy + 158, { size: 12, family: 'body', color: 'rgba(214,228,246,0.68)' });

  // Sağ: formül paneli
  const R = { x: 1086, y: 170, w: 462, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'SISO ÇÖZÜCÜNÜN KALBİ', R.x + 24, R.y + 32, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.15 });
  D.roundRect(ctx, R.x + 24, R.y + 52, R.w - 48, 112, 14); ctx.fillStyle = withAlpha(am, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(am, 0.25); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'L(u) = La(u) + Lc·ys + Le(u)', R.x + 42, R.y + 88, { size: 16.4, family: 'mono', weight: 600, color: '#f4f9fe' });
  text(ctx, 'La: önsel · Lc·ys: kanal · Le: dışsal', R.x + 42, R.y + 118, { size: 11.2, family: 'mono', color: 'rgba(214,228,246,0.66)' });
  text(ctx, 'Le = L(u) − La − Lc·ys', R.x + 42, R.y + 144, { size: 13, family: 'mono', weight: 600, color: AM });
  D.paragraph(ctx, 'BCJR (Bahl–Cocke–Jelinek–Raviv, 1974): kafeste ileri α ve geri β olasılıklarını hesaplar, γ dal ölçütüyle her bitin MAP olasılığını çıkarır. Turbo çözücü bu algoritmayı log-MAP veya hızlı max-log-MAP biçiminde iki kez çalıştırır.', R.x + 24, R.y + 186, R.w - 48, { size: 12, family: 'body', weight: 500, color: 'rgba(216,229,245,0.74)', lh: 1.5, maxLines: 6 });
  // 3 kart: dışsal / yineleme / sıra
  const steps = [
    ['1', 'SISO 1 hesaplar', 'Le₁ üretilir, La₂’ye gider', b],
    ['2', 'SISO 2 hesaplar', 'Le₂ üretilir, π⁻¹ ile geri döner', a],
    ['3', 'Karar', 'Son turda sert karar / CRC kontrolü', AM],
  ];
  steps.forEach(([no, t1, t2, c], i) => {
    const y = R.y + 360 + i * 64;
    D.roundRect(ctx, R.x + 24, y, R.w - 48, 54, 11); ctx.fillStyle = withAlpha(c, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.22); ctx.lineWidth = 1; ctx.stroke();
    D.circle(ctx, R.x + 44, y + 27, 12, { fill: withAlpha(c, 0.2), stroke: withAlpha(c, 0.6), lw: 1.1 });
    text(ctx, no, R.x + 44, y + 28, { size: 11, family: 'mono', weight: 700, color: c, align: 'center', baseline: 'middle' });
    text(ctx, t1, R.x + 66, y + 23, { size: 12.4, family: 'display', weight: 600, color: '#f4f9fe' });
    text(ctx, t2, R.x + 66, y + 42, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.62)' });
  });
}

// ---------- Sahne 4: Turbo Kazancı, Bedeli ve Mirası ----------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Turbo Kazancı, Bedeli ve Mirası', 'Yineleme sayısı arttıkça BER şelale gibi düşer; bedeli gecikme ve işlem yüküdür. UMTS’ten LTE’ye, kablo ve uydudan derin uzaya.');
  const am = '#fbbf24', vi = '#a78bfa', ro = '#fb7185';
  // Sol: temsili yakınsama grafiği
  const L = { x: 52, y: 170, w: 760, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'YAKINSAMA — YİNELEME BAŞINA BER (ŞEMATİK)', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.2 });
  text(ctx, '0,7 dB’de 1. yinelemeden 18. yinelemeye düşüş', L.x + L.w - 24, L.y + 32, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'right' });
  const gx0 = L.x + 72, gx1 = L.x + L.w - 40, gy0 = L.y + 78, gy1 = L.y + 380;
  const px = (it) => gx0 + ((it - 1) / 17) * (gx1 - gx0);
  const py = (db) => gy1 - ((db + 9) / 9) * (gy1 - gy0);
  for (let k = 0; k <= 3; k++) {
    const db = -3 * k;
    D.line(ctx, gx0, py(db), gx1, py(db), { color: 'rgba(255,255,255,0.06)', lw: 1 });
    text(ctx, `10${['⁰', '⁻³', '⁻⁶', '⁻⁹'][k]}`, gx0 - 12, py(db) + 4, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.52)', align: 'right' });
  }
  for (let it = 1; it <= 18; it += 2) {
    D.line(ctx, px(it), gy0, px(it), gy1, { color: 'rgba(255,255,255,0.04)', lw: 1 });
    text(ctx, String(it), px(it), gy1 + 22, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'center' });
  }
  D.line(ctx, gx0, gy1, gx1, gy1, { color: 'rgba(255,255,255,0.28)', lw: 1.4 });
  D.line(ctx, gx0, gy0, gx0, gy1, { color: 'rgba(255,255,255,0.28)', lw: 1.4 });
  // yakınsama eğrisi: iterasyona göre düşen log-BER (şematik)
  const itNow = 1 + Math.floor((t * 0.8) % 18);
  const curveAt = (it) => { // dB (negatif log10 BER)
    if (it <= 1) return -1.2;
    return -1.2 - 7.3 * (1 - Math.exp(-(it - 1) / 3.2)) * (it > 12 ? 1 : 0.97);
  };
  ctx.save(); ctx.beginPath();
  for (let it = 1; it <= 18; it++) { const X = px(it), Y = py(curveAt(it)); if (it === 1) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.strokeStyle = a; ctx.lineWidth = 3.2; ctx.lineJoin = 'round'; ctx.shadowColor = a; ctx.shadowBlur = 14; ctx.stroke(); ctx.restore();
  // canlı nokta
  const cx = px(itNow), cy = py(curveAt(itNow));
  D.glowDot(ctx, cx, cy, 7, '#fff', 16, 1);
  text(ctx, `yineleme ${itNow}: BER ≈ 10${itNow > 12 ? '⁻⁸' : itNow > 8 ? '⁻⁷' : itNow > 5 ? '⁻⁶' : itNow > 3 ? '⁻⁴' : '⁻²'}`, clamp(cx - 60, gx0 + 8, gx1 - 198), Math.max(gy0 + 18, cy - 34), { size: 11.6, family: 'mono', weight: 600, color: '#f4f9fe' });
  text(ctx, 'bir yineleme = 2 SISO geçişi (her blok baştan işlenir)', L.x + 72, L.y + 424, { size: 11.6, family: 'mono', color: 'rgba(214,228,246,0.64)' });
  // Bedel/ödül kartları
  const cards = [
    ['KAZANÇ', 'Shannon’a ~0,5 dB', 'uzun blok · 10⁻⁵', a],
    ['BEDEL', 'Gecikme & güç', '6–8 yineleme tipik', ro],
    ['TABAN', 'Düşük ağırlıklı kelimeler', 'düşük BER’de hata tabanı', AM],
    ['BLOK', 'Uzun serpiştirici', 'kısa blokta zayıflar', vi],
  ];
  cards.forEach(([k, v, sub, c], i) => {
    const x = L.x + 24 + (i % 2) * 360, y = L.y + 446 + Math.floor(i / 2) * 54, w = 344, h = 46;
    D.roundRect(ctx, x, y, w, h, 10); ctx.fillStyle = withAlpha(c, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.22); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, k, x + 12, y + 29, { size: 9.6, family: 'mono', weight: 700, color: c, ls: 0.7 });
    text(ctx, v, x + 66, y + 21, { size: 11.8, family: 'display', weight: 600, color: '#f4f9fe' });
    text(ctx, sub, x + 66, y + 38, { size: 9.8, family: 'mono', color: 'rgba(214,228,246,0.58)' });
  });

  // Sağ: miras zaman çizelgesi
  const R = { x: 836, y: 170, w: 712, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'TURBO MİRASI — OTUZ YIL SONRA', R.x + 24, R.y + 32, { size: 11.2, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const apps = [
    ['1999', 'UMTS / WCDMA', '3G ses-veri: turbo kod ilk kitlesel kullanım', b],
    ['2003', 'DVB-RCS', 'Uydu dönüş yolu: turbo kod standardı', AM],
    ['2008', 'LTE (3GPP)', 'Tüm veri kanalları turbo + QPP serpiştirici', a],
    ['2005', 'CCSDS Turbo', 'Derin uzay: kısa blok turbo kodlar', vi],
    ['2020', '5G NR', 'Veri → LDPC, kontrol → Polar; Turbo değil', ro],
  ];
  apps.forEach(([yr, name, desc, c], i) => {
    const y = R.y + 66 + i * 86;
    const on = i === Math.floor((t * 0.45) % apps.length);
    D.line(ctx, R.x + 56, y + 12, R.x + 56, y + 86, { color: 'rgba(255,255,255,0.1)', lw: 1.6 });
    D.circle(ctx, R.x + 56, y + 24, on ? 9 : 6.5, { fill: on ? c : 'rgba(8,15,27,0.95)', stroke: withAlpha(c, 0.8), lw: 1.6 });
    D.roundRect(ctx, R.x + 82, y, R.w - 110, 66, 12); ctx.fillStyle = on ? withAlpha(c, 0.1) : 'rgba(255,255,255,0.025)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(c, 0.45) : 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1; ctx.stroke();
    text(ctx, yr, R.x + 98, y + 28, { size: 14.4, family: 'mono', weight: 700, color: c });
    text(ctx, name, R.x + 168, y + 28, { size: 14.4, family: 'display', weight: 600, color: '#f4f9fe' });
    text(ctx, desc, R.x + 98, y + 50, { size: 11.2, family: 'body', color: 'rgba(214,228,246,0.68)' });
  });
  const nx = R.x + 24, ny = R.y + 504;
  D.roundRect(ctx, nx, ny, R.w - 48, 50, 12); ctx.fillStyle = withAlpha(ro, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(ro, 0.28); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, '2000’lerde veri kanallarının kralı turbo koddu; ama 2016’da 5G NR veride LDPC’yi, kontrolde Polar’ı seçti.', R.x + 42, ny + 30, { size: 11.8, family: 'body', color: 'rgba(232,240,252,0.82)' });
  flowDots(ctx, (s) => [R.x + 50, R.y + 70 + s * 400], t, { count: 4, speed: 0.1, color: AM, r: 2.2, alpha: 0.5 });
}

export function renderCh06(E) {
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}

