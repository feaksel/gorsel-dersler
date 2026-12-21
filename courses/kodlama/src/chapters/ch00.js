// Bölüm 00 — Neden Kodluyoruz? (3 sahne)
import * as D from '../engine/draw.js';
import { bitRow, bitCell, berChart, flowDots, qbez, lpt, clamp, withAlpha, roundRect, text, TAU, mod, pulse } from '../engine/code-vis.js';

const { W, H, ease, prog, appear, rand } = D;

function statCard(ctx, x, y, w, h, kicker, value, sub, color, alpha = 1, t = 0) {
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  D.panel(ctx, x, y, w, h, { fill: 'rgba(8,15,27,0.78)', stroke: withAlpha(color, 0.28), r: 16 });
  D.roundRect(ctx, x, y, 4, h, 2); ctx.fillStyle = color; ctx.fill();
  text(ctx, kicker, x + 20, y + 26, { size: 10.6, family: 'mono', weight: 600, color: withAlpha(color, 0.85), ls: 1.2 });
  text(ctx, value, x + 20, y + 62, { size: 26, family: 'display', weight: 600, color: '#f5f9ff', ls: -0.4 });
  text(ctx, sub, x + 20, y + h - 16, { size: 12, family: 'body', color: 'rgba(216,228,244,0.68)' });
  ctx.restore();
}

// ---------- Sahne 1: Sinyalin İçindeki Hata ----------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Sinyalin İçindeki Hata', 'Gürültü her biti tehdit eder; kanal kodlama gürültünün içinden doğru biti yeniden inşa eder.');
  const ro = '#fb7185', am = '#fbbf24';
  const bitsA = [1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1];
  const bitsB = bitsA.slice(); bitsB[1] ^= 1; bitsB[6] ^= 1; bitsB[10] ^= 1; // 3 hata
  const errSet = new Set([1, 6, 10]);

  // Sol: gönderilen
  const L = { x: 64, y: 176, w: 380, h: 262 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.76)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'GÖNDERİLEN BİTLER', L.x + 22, L.y + 30, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.3 });
  text(ctx, 'Kaynak → verici', L.x + L.w - 22, L.y + 30, { size: 11, family: 'body', color: 'rgba(214,228,246,0.55)', align: 'right' });
  bitRow(ctx, L.x + 44, L.y + 66, bitsA.slice(0, 6), { cell: 40, gap: 9, color: a, size: 19, r: 9, glow: 6 });
  bitRow(ctx, L.x + 44, L.y + 128, bitsA.slice(6), { cell: 40, gap: 9, color: a, size: 19, r: 9, glow: 6 });
  D.text(ctx, '101100 101101', L.x + 44, L.y + 208, { size: 12, family: 'mono', color: 'rgba(214,228,246,0.55)' });
  D.text(ctx, 'Güvenilir kaynak, kusurlu kanal', L.x + 44, L.y + 232, { size: 12.5, family: 'body', color: 'rgba(214,228,246,0.62)' });

  // Sağ: alınan
  const R = { x: 1156, y: 176, w: 380, h: 262 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.76)', stroke: withAlpha(ro, 0.25), r: 18 });
  text(ctx, 'ALINAN BİTLER', R.x + 22, R.y + 30, { size: 11, family: 'mono', weight: 600, color: ro, ls: 1.3 });
  text(ctx, '3 / 12 bit bozuk', R.x + R.w - 22, R.y + 30, { size: 11, family: 'mono', weight: 600, color: ro, align: 'right' });
  bitRow(ctx, R.x + 44, R.y + 66, bitsB.slice(0, 6), { cell: 40, gap: 9, color: b, error: new Set([1, 6].filter((i) => i < 6)), size: 19, r: 9, glow: 8 });
  bitRow(ctx, R.x + 44, R.y + 128, bitsB.slice(6), { cell: 40, gap: 9, color: b, error: new Set([10 - 6]), size: 19, r: 9, glow: 8 });
  D.text(ctx, '010100 101111', R.x + 44, R.y + 208, { size: 12, family: 'mono', color: 'rgba(214,228,246,0.55)' });
  D.text(ctx, 'Mesaj tanınmaz hâle geldi ✗', R.x + 44, R.y + 232, { size: 12.5, family: 'body', color: withAlpha(ro, 0.9) });

  // Orta: gürültülü kanal
  const C = { x: 476, y: 164, w: 648, h: 292 };
  const cg = ctx.createLinearGradient(C.x, C.y, C.x + C.w, C.y + C.h);
  cg.addColorStop(0, 'rgba(251,113,133,0.08)'); cg.addColorStop(0.5, 'rgba(8,15,27,0.86)'); cg.addColorStop(1, 'rgba(251,191,36,0.07)');
  D.roundRect(ctx, C.x, C.y, C.w, C.h, 24); ctx.fillStyle = cg; ctx.fill();
  ctx.strokeStyle = withAlpha(ro, 0.28); ctx.lineWidth = 1.4; ctx.stroke();
  text(ctx, 'GÜRÜLTÜLÜ KANAL', C.x + 24, C.y + 30, { size: 11.5, family: 'mono', weight: 600, color: ro, ls: 1.4 });
  text(ctx, 'ısıl gürültü · girişim · sönümleme · donanım kusuru', C.x + C.w - 24, C.y + 30, { size: 11, family: 'body', color: 'rgba(214,228,246,0.58)', align: 'right' });
  // dalgalar
  for (let k = 0; k < 3; k++) {
    D.plot(ctx, (uu) => Math.sin(TAU * (2.2 + k * 0.8) * uu + t * (1.4 + k * 0.5)) * Math.sin(uu * Math.PI) * (0.46 + 0.1 * k), {
      x: C.x + 34, y: C.y + 150 + k * 18, w: C.w - 68, amp: -38, color: k === 0 ? ro : (k === 1 ? am : b), lw: 1.8, alpha: 0.34 - k * 0.07, samples: 180,
    });
  }
  // gürültü parçacıkları
  for (let i = 0; i < 46; i++) {
    const px = C.x + 30 + mod(rand(i * 3.7 + 1) * (C.w - 60) + Math.sin(t * (0.5 + rand(i) * 0.6) + i) * 26, C.w - 60);
    const py = C.y + 58 + rand(i * 5.3 + 2) * (C.h - 100) + Math.cos(t * (0.4 + rand(i * 2) * 0.5) + i * 1.3) * 14;
    const pr = 1.2 + rand(i * 7.1) * 2.4;
    D.circle(ctx, px, py, pr, { fill: withAlpha(i % 3 === 0 ? ro : (i % 3 === 1 ? am : '#dbeafe'), 0.22 + 0.3 * (0.5 + 0.5 * Math.sin(t * 2 + i))) });
  }
  // akan bit paketleri soldan sağa
  const pathFn = (s) => [C.x - 46 + s * (C.w + 92), C.y + 152 + Math.sin(s * Math.PI * 2 + t * 0.8) * 22 * Math.sin(s * Math.PI) + Math.sin(s * 9 + t * 3) * 4 * Math.sin(s * Math.PI)];
  for (let i = 0; i < 7; i++) {
    const s = mod(t * 0.14 + i / 7, 1);
    const [px, py] = pathFn(s);
    const idx = (i + Math.floor(t * 0.14 + i / 7)) % bitsA.length;
    const inNoise = s > 0.3 && s < 0.75;
    const corrupted = inNoise && (i % 3 === 0);
    const col = corrupted ? ro : (inNoise ? am : a);
    const fade = Math.min(1, s * 9, (1 - s) * 9);
    ctx.save(); ctx.globalAlpha = fade;
    D.glowDot(ctx, px, py, 4.2, col, 14, 0.95);
    text(ctx, String(corrupted ? 1 - bitsA[idx] : bitsA[idx]), px, py - 15, { size: 13, family: 'mono', weight: 700, color: col, align: 'center' });
    ctx.restore();
  }
  // kanal içi büyük soru işareti / sürpriz halkası
  const pr = 0.5 + 0.5 * Math.sin(t * 2.2);
  D.circle(ctx, C.x + C.w - 84, C.y + 100, 24 + pr * 4, { stroke: withAlpha(ro, 0.3 + 0.2 * pr), lw: 2 });
  text(ctx, '?', C.x + C.w - 84, C.y + 109, { size: 32, family: 'display', weight: 600, color: withAlpha('#fda4af', 0.8), align: 'center', baseline: 'middle' });

  // Alt şerit: problem → çözüm
  const cards = [
    { k: 'SORUN', v: 'Gürültü bitleri çevirir', s: 'Tek bitlik hata bile mesajı anlamsız kılar', c: ro },
    { k: 'BEDEL', v: 'Artıklık = fazladan bit', s: 'Kod oranı R = k/n birden küçülür', c: am },
    { k: 'ÖDÜL', v: 'Kod kazancı', s: 'Aynı hata oranı, daha düşük güçle', c: a },
    { k: 'SINIR', v: 'Shannon kapasitesi', s: 'Ulaşılabilir en yüksek güvenilir hız', c: b },
  ];
  cards.forEach((c, i) => {
    const al = appear(u, 0.10 + i * 0.07, 0.06);
    statCard(ctx, 64 + i * 376, 560, 348, 138, c.k, c.v, c.s, c.c, al, t);
  });
  // sürekli ilerleme çizgisi
  const progW = 1472 * clamp(t * 0.06, 0, 1);
  D.line(ctx, 64, 724, 1536, 724, { color: 'rgba(255,255,255,0.08)', lw: 1.4 });
  D.roundRect(ctx, 64, 722, Math.max(4, progW), 4, 2); ctx.fillStyle = withAlpha(a, 0.7); ctx.fill();
  flowDots(ctx, (s) => [64 + s * 1472, 724], t, { count: 7, speed: 0.07, color: a, color2: b, r: 2.6 });
}

// ---------- Sahne 2: Artıklık ve Kod Kazancı ----------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Artıklık ve Kod Kazancı', 'Değerli veri artıklıkla korunur: oran düşer, karşılığında kod kazancı doğar.');
  const am = '#fbbf24';
  // Sol panel: paket + oran
  const P = { x: 64, y: 172, w: 800, h: 560 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'VERİ + DENETİM BİTLERİ = KORUMALI PAKET', P.x + 24, P.y + 32, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.3 });
  // Veri hücreleri
  const dataBits = [1, 0, 1, 1, 0, 0, 1, 0];
  text(ctx, 'Veri (k = 8)', P.x + 28, P.y + 72, { size: 12, family: 'mono', color: 'rgba(214,228,246,0.62)' });
  bitRow(ctx, P.x + 28, P.y + 84, dataBits, { cell: 44, gap: 10, color: a, size: 20, r: 10, glow: 6 });
  // Parite hücreleri (animasyonla açığa çıkan)
  const parN = 8;
  text(ctx, 'Denetim / parite bitleri (n − k)', P.x + 28, P.y + 158, { size: 12, family: 'mono', color: 'rgba(214,228,246,0.62)' });
  const parBits = [1, 1, 0, 1, 0, 1, 1, 0];
  for (let i = 0; i < parN; i++) {
    const ap = appear(u, 0.12 + i * 0.03, 0.06);
    const x = P.x + 28 + i * 54;
    if (ap > 0.01) {
      ctx.save(); ctx.globalAlpha = ap;
      bitCell(ctx, x, P.y + 170 + (1 - ap) * 8, 44, 44, parBits[i], { color: am, glow: 10, size: 20, r: 10, fill: withAlpha(am, 0.14) });
      ctx.restore();
    } else {
      D.roundRect(ctx, x, P.y + 170, 44, 44, 10); ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 1.4; ctx.setLineDash([4, 5]); ctx.stroke();
    }
  }
  // Oran göstergesi: R = k/n = 8/16 = 1/2
  const gx = P.x + 28, gy = P.y + 270, gw = P.w - 56;
  text(ctx, 'KOD ORANI  R = k / n', gx, gy, { size: 10.5, family: 'mono', weight: 600, color: withAlpha(a, 0.8), ls: 1.2 });
  D.roundRect(ctx, gx, gy + 16, gw, 26, 13); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
  const rateAnim = 0.5 + 0.5 * Math.cos(t * 0.55); // 1 ↔ 0.5 dalgalanma (sürekli)
  const kFrac = 0.32 + 0.18 * rateAnim; // veri payı
  const dataW = gw * kFrac, parityW = gw * (1 - kFrac);
  ctx.save(); ctx.shadowColor = a; ctx.shadowBlur = 12;
  D.roundRect(ctx, gx + 2, gy + 18, dataW - 4, 22, 10); ctx.fillStyle = withAlpha(a, 0.88); ctx.fill(); ctx.restore();
  D.roundRect(ctx, gx + dataW + 2, gy + 18, parityW - 4, 22, 10); ctx.fillStyle = withAlpha(am, 0.72); ctx.fill();
  text(ctx, `veri ${(kFrac * 100).toFixed(0)}%`, gx + dataW / 2, gy + 33, { size: 10.6, family: 'mono', weight: 700, color: '#06181a', align: 'center', baseline: 'middle' });
  text(ctx, `parite ${((1 - kFrac) * 100).toFixed(0)}%`, gx + dataW + parityW / 2, gy + 33, { size: 10.6, family: 'mono', weight: 700, color: '#231a05', align: 'center', baseline: 'middle' });
  text(ctx, `R = 8 / 16 = 0,50   ·   artıklık %50`, gx, gy + 66, { size: 13, family: 'mono', weight: 600, color: '#f2f7fd' });
  D.paragraph(ctx, 'Koruma köpüğü gibi: her bilgi bitinin yanına hesapla üretilmiş denetim bitleri eklenir. Alıcı, gürültünün bozduğu bitleri bu denklemleri kullanarak bulur ve düzeltir. Eklenen bit sayısı arttıkça düzeltme gücü artar; hız düşer.', gx, gy + 92, gw, { size: 13, family: 'body', weight: 500, color: 'rgba(216,229,245,0.72)', lh: 1.5, maxLines: 4 });
  // akan kıvılcımlar
  flowDots(ctx, (s) => [P.x + 28 + s * (gw), P.y + 236], t, { count: 5, speed: 0.16, color: a, color2: am, r: 2.8 });
  // Alt: artıklığın kalıcı bedeli/ödülü
  const bx = P.x + 28, by = P.y + 438;
  D.roundRect(ctx, bx, by, 356, 96, 14); ctx.fillStyle = withAlpha(am, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(am, 0.25); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'BEDELİ', bx + 18, by + 26, { size: 10.5, family: 'mono', weight: 600, color: am, ls: 1.2 });
  text(ctx, 'Daha çok bit, daha az faydalı hız', bx + 18, by + 50, { size: 14, family: 'display', weight: 600, color: '#f5f9ff' });
  text(ctx, 'Aynı sürede daha az bilgi ya da daha geniş bant gerekir.', bx + 18, by + 74, { size: 11.6, family: 'body', color: 'rgba(214,228,246,0.68)' });
  D.roundRect(ctx, bx + 380, by, 356, 96, 14); ctx.fillStyle = withAlpha(a, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.25); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'ÖDÜLÜ', bx + 398, by + 26, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.2 });
  text(ctx, 'Kod kazancı: aynı BER, daha az güç', bx + 398, by + 50, { size: 14, family: 'display', weight: 600, color: '#f5f9ff' });
  text(ctx, 'Yatay eksende dB kazancı: şelale eğrisi sola kayar.', bx + 398, by + 74, { size: 11.6, family: 'body', color: 'rgba(214,228,246,0.68)' });

  // Sağ panel: Shannon fotoğrafı + mini kazanç grafiği
  const R = { x: 892, y: 172, w: 644, h: 560 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.photoCard(ctx, 'img/history/shannon.webp', R.x + 24, R.y + 26, 236, 214, {
    accent: a, t, badge: 'ARŞİV · 1975', caption: 'Claude Shannon · Oberwolfach (Foto: Wikimedia Commons · CC BY-SA 2.0 DE)',
  });
  text(ctx, 'CLAUDE E. SHANNON', R.x + 284, R.y + 56, { size: 12, family: 'mono', weight: 600, color: a, ls: 1.4 });
  text(ctx, '1948', R.x + 284, R.y + 112, { size: 44, family: 'display', weight: 600, color: '#f5f9ff', ls: -1 });
  D.paragraph(ctx, '“A Mathematical Theory of Communication”: bit, entropi ve kanal kapasitesi. Sınırı çizdi; koda giden yolu açık bıraktı.', R.x + 284, R.y + 140, R.w - 308, { size: 13, family: 'body', weight: 500, color: 'rgba(214,228,246,0.74)', lh: 1.5, maxLines: 4 });
  // Mini grafik: eğri kayması
  const unc = [], cod = [];
  const curve = (x, shift) => 0.5 * Math.pow(10, -Math.pow((x + shift) / 2.2, 1.6));
  for (let x = 0; x <= 10; x += 0.25) {
    unc.push([x, curve(x, 0)]);
    cod.push([x, curve(x, 4)]);
  }
  const reveal = clamp((u - 0.2) / 0.4, 0, 1);
  const chart = berChart(ctx, R.x + 18, R.y + 268, R.w - 36, 278, {
    xMin: 0, xMax: 10, yTop: 0, yBot: -6, pad: { l: 58, r: 18, t: 30, b: 48 }, xLabel: '', yLabel: '',
    curves: [
      { pts: unc, color: b, lw: 2.4, dash: [5, 5], points: false, reveal },
      { pts: cod, color: a, lw: 3.0, glow: 10, points: false, reveal },
    ],
    markers: reveal > 0.92 ? [{ x: 6.2, ber: curve(6.2, 0), color: am, label: '', r: 4 }, { x: 2.2, ber: curve(2.2, 4), color: a, r: 4 }] : [],
    showFrame: false, alpha: 0.95,
  });
  if (chart) {
    // yatay kazanç oku
    const y0 = chart.py(curve(6.2, 0));
    const xL = chart.px(2.2), xR = chart.px(6.2);
    D.arrow(ctx, xR, y0 - 14, xL + 4, y0 - 14, { color: am, lw: 2.4, head: 10, double: true, alpha: reveal });
    D.roundRect(ctx, (xL + xR) / 2 - 62, y0 - 52, 124, 28, 9); ctx.fillStyle = 'rgba(8,15,27,0.92)'; ctx.fill(); ctx.strokeStyle = withAlpha(am, 0.5); ctx.stroke();
    text(ctx, 'KOD KAZANCI', (xL + xR) / 2, y0 - 34, { size: 10.8, family: 'mono', weight: 700, color: am, align: 'center' });
    text(ctx, 'kodlamasız', chart.px(5.0), chart.py(curve(5.0, 0)) - 14, { size: 10.6, family: 'mono', color: b, align: 'left' });
    text(ctx, 'kodlu', chart.px(1.2), chart.py(curve(1.2, 4)) - 14, { size: 10.6, family: 'mono', weight: 600, color: a, align: 'left' });
    text(ctx, 'Eb/N₀ (dB)', chart.plot.x + chart.plot.w, chart.plot.y + chart.plot.h + 34, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.55)', align: 'right' });
    text(ctx, 'BER (log)', chart.plot.x - 40, chart.plot.y - 10, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.55)' });
  }
}

// ---------- Sahne 3: Hamming'den LDPC'ye Harita ----------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header("Hamming'den LDPC'ye Yol Haritası", 'Beş büyük fikir, sekiz durak ve 5G NR’ye uzanan bir zincir.');
  const am = '#fbbf24', vi = '#a78bfa', ro = '#fb7185';
  // foto (5G kulesi) sağ üst
  D.photoCard(ctx, 'img/history/tower5g.webp', 1290, 150, 252, 136, { accent: b, t, badge: 'ARŞİV · 5G', caption: '5G baz istasyonu · Münih (Wikimedia Commons · CC BY-SA 4.0)' });
  D.roundRect(ctx, 1226, 296, 316, 78, 13); ctx.fillStyle = 'rgba(8,15,27,0.82)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.28); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, '5G NR İŞ BÖLÜMÜ · TS 38.212', 1242, 318, { size: 10, family: 'mono', weight: 600, color: b, ls: 1.1 });
  text(ctx, 'Veri → LDPC  ·  Kontrol → Polar', 1242, 342, { size: 13.2, family: 'display', weight: 600, color: '#f5f9ff' });
  text(ctx, '2016 3GPP kararı · 2018 ilk tam sürüm', 1242, 361, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.62)' });

  const nodes = [
    { year: '1948', name: 'Entropi & Kapasite', who: 'Shannon', ch: '01', c: b },
    { year: '1950', name: 'Hamming(7,4)', who: 'Hamming', ch: '02–03', c: a },
    { year: '1960', name: 'Reed-Solomon', who: 'Reed & Solomon', ch: '04', c: am },
    { year: '1967', name: 'Viterbi', who: 'Viterbi', ch: '05', c: b },
    { year: '1993', name: 'Turbo Kodlar', who: 'Berrou', ch: '06', c: ro },
    { year: '1996', name: 'LDPC Yeniden', who: 'Gallager → MacKay', ch: '07', c: a },
    { year: '2009', name: 'Polar Kodlar', who: 'Erdal Arıkan', ch: '08', c: vi },
    { year: '2018', name: '5G NR', who: 'LDPC + Polar', ch: '08–12', c: b },
  ];
  const x0 = 150, x1 = 1460, y = 470, n = nodes.length;
  const span = x1 - x0;
  // yol
  ctx.save();
  const lg = ctx.createLinearGradient(x0, 0, x1, 0);
  lg.addColorStop(0, withAlpha(a, 0.35)); lg.addColorStop(0.5, withAlpha(vi, 0.5)); lg.addColorStop(1, withAlpha(b, 0.5));
  ctx.strokeStyle = lg; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
  ctx.setLineDash([3, 13]); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.2)';
  ctx.beginPath(); ctx.moveTo(x0, y + 18); ctx.lineTo(x1, y + 18); ctx.stroke();
  ctx.restore();
  // dalga ilerleyişi
  const wave = mod(t * 0.085, 1);
  const wx = x0 + wave * span;
  for (let i = 0; i < 3; i++) {
    const wv = mod(t * 0.085 - i * 0.035 + 1, 1);
    D.glowDot(ctx, x0 + wv * span, y, 6 - i * 1.1, i === 0 ? '#ffffff' : a, 16, 0.9 - i * 0.25);
  }
  nodes.forEach((nd, i) => {
    const nx = x0 + (i / (n - 1)) * span;
    const lit = appear(u, 0.06 + i * 0.075, 0.05);
    const active = Math.abs(wx - nx) < span / (n - 1) * 0.55;
    const pul = active ? 0.5 + 0.5 * Math.sin(t * 5) : 0;
    // bağlantı çubuğu
    D.line(ctx, nx, y - 6, nx, y - 34 - pul * 6, { color: withAlpha(nd.c, 0.35 + 0.4 * pul), lw: 2 });
    // düğüm
    ctx.save(); if (active) { ctx.shadowColor = nd.c; ctx.shadowBlur = 22; }
    D.circle(ctx, nx, y, 17 + pul * 3, { fill: withAlpha(nd.c, 0.18 + 0.25 * lit), stroke: withAlpha(nd.c, 0.85), lw: 2.2 });
    D.circle(ctx, nx, y, 5.5 + pul * 1.5, { fill: nd.c });
    ctx.restore();
    // yıl üstte
    text(ctx, nd.year, nx, y - 58, { size: 20, family: 'display', weight: 600, color: active ? '#ffffff' : withAlpha(nd.c, 0.95), align: 'center', ls: -0.3 });
    // isim altta (dönüşümlü yükseklik)
    const dy = y + 48 + (i % 2) * 46;
    D.line(ctx, nx, y + 18, nx, dy - 24, { color: withAlpha(nd.c, 0.25), lw: 1.3, dash: [3, 4] });
    D.roundRect(ctx, nx - 92, dy - 22, 184, 56, 11); ctx.fillStyle = 'rgba(8,15,27,0.8)'; ctx.fill();
    ctx.strokeStyle = withAlpha(nd.c, active ? 0.65 : 0.25); ctx.lineWidth = active ? 1.6 : 1; ctx.stroke();
    text(ctx, nd.name, nx, dy, { size: 13.5, family: 'display', weight: 600, color: '#f4f8fd', align: 'center' });
    text(ctx, nd.who, nx, dy + 17, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.62)', align: 'center' });
    text(ctx, `BÖLÜM ${nd.ch}`, nx, dy + 31, { size: 8.8, family: 'mono', weight: 600, color: withAlpha(nd.c, 0.85), align: 'center', ls: 0.8 });
  });
  // Alt: 5 fikir şeridi
  const ideas = [
    ['01', 'Kapasite sınırı', 'Entropi · Shannon limiti', b],
    ['02', 'Cebirsel bloklar', 'GF(2) · Hamming · RS', a],
    ['03', 'Hafıza & kafes', 'Evrişimli · Viterbi', b],
    ['04', 'Yinelemeli & seyrek', 'Turbo · LDPC · BP', ro],
    ['05', 'Kutuplaşma & sistem', 'Polar · 5G · donanım', vi],
  ];
  ideas.forEach(([no, tt, sub, c], i) => {
    const al = appear(u, 0.14 + i * 0.06, 0.05);
    if (al <= 0.01) return;
    const ix = 80 + i * 292, iy = 712;
    ctx.save(); ctx.globalAlpha = al;
    D.roundRect(ctx, ix, iy - 26, 276, 48, 12); ctx.fillStyle = 'rgba(8,15,27,0.74)'; ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.3); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, no, ix + 14, iy + 4, { size: 11, family: 'mono', weight: 700, color: c });
    text(ctx, tt, ix + 40, iy - 2, { size: 13, family: 'display', weight: 600, color: '#f5f9ff' });
    text(ctx, sub, ix + 40, iy + 15, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.62)' });
    ctx.restore();
  });
  flowDots(ctx, (s) => [x0 + s * span, y + 18], t, { count: 8, speed: 0.09, color: am, color2: a, r: 2.4 });
}

export function renderCh00(E) {
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else scene3(E);
}
