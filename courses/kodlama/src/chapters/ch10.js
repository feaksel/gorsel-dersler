// Bölüm 10 — Modülasyon ve Kodlama Birlikte (4 sahne)
import * as D from '../engine/draw.js';
import { bitRow, bitCell, flowDots, clamp, withAlpha, roundRect, text, TAU, mod, pulse } from '../engine/code-vis.js';

const { appear } = D;
const AM = '#fbbf24', VI = '#a78bfa', RO = '#fb7185', CY = '#5ad7e8', MINT = '#6ee7b7', PK = '#f472b6';

// ---------- Sahne 1: BICM ----------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('BICM: Ayrık Ama Yumuşak', 'Bit serpiştirmeli kodlanmış modülasyon: kodlayıcı → bit serpiştirici → QAM eşleyici → kanal → yumuşak demapper (LLR) → çözücü.');
  const L = { x: 52, y: 170, w: 1496, h: 430 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'BICM VERİCİ + ALICI ZİNCİRİ — BİT ↔ SEMBOL ↔ YUMUŞAK BİLGİ', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.25 });
  text(ctx, 'Caire, Taricco, Biglieri (1998) · Wi-Fi, LTE, 5G, DVB-S2 mimarisi', L.x + L.w - 24, L.y + 32, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.58)', align: 'right' });
  const stages = [
    { k: 'KODLAYICI', s: 'FEC · bit dizisi', c: a },
    { k: 'BİT SERPİŞTİRME', s: 'π ile karıştır', c: PK },
    { k: 'QAM EŞLEME', s: 'Gray · sembol', c: b },
    { k: 'KANAL', s: 'AWGN · yumuşak', c: RO },
    { k: 'DEMAPPER', s: 'yumuşak LLR', c: AM },
    { k: 'DEINTERLEAVE', s: 'LLR ters π⁻¹', c: VI },
    { k: 'KOD ÇÖZÜCÜ', s: 'Viterbi/Turbo/LDPC', c: MINT },
  ];
  const bw = 176, gap = 19, x0 = L.x + 34, y0 = L.y + 78;
  stages.forEach((st, i) => {
    const x = x0 + i * (bw + gap);
    const on = Math.floor((t * 0.7) % stages.length) === i;
    D.roundRect(ctx, x, y0, bw, 112, 14); ctx.fillStyle = withAlpha(st.c, on ? 0.2 : 0.07); ctx.fill();
    ctx.strokeStyle = withAlpha(st.c, on ? 0.85 : 0.3); ctx.lineWidth = on ? 1.8 : 1.2; ctx.stroke();
    text(ctx, st.k, x + bw / 2, y0 + 34, { size: 11.6, family: 'mono', weight: 600, color: st.c, align: 'center' });
    text(ctx, st.s, x + bw / 2, y0 + 58, { size: 10.4, family: 'body', color: 'rgba(226,236,250,0.8)', align: 'center' });
    // iç görsel: bit / sembol / LLR
    if (i <= 1) {
      for (let k = 0; k < 5; k++) bitCell(ctx, x + 26 + k * 26, y0 + 72, 20, 24, (k + i) % 2, { color: st.c, size: 10, r: 5 });
    } else if (i === 2) {
      for (let k = 0; k < 4; k++) {
        const px = x + 38 + (k % 2) * 60, py = y0 + 80 + Math.floor(k / 2) * 0;
        D.circle(ctx, px, py, 7, { fill: withAlpha(st.c, 0.25 + 0.2 * Math.sin(t * 3 + k)), stroke: withAlpha(st.c, 0.8), lw: 1.4 });
      }
      text(ctx, 'I/Q', x + bw - 28, y0 + 88, { size: 10, family: 'mono', color: withAlpha(st.c, 0.8) });
    } else if (i === 3) {
      D.plot(ctx, (uu) => Math.sin(TAU * 4 * uu + t * 3) * Math.sin(uu * Math.PI), { x: x + 22, y: y0 + 88, w: bw - 44, amp: -12, color: st.c, lw: 1.6, samples: 60 });
    } else if (i === 4) {
      [-2.4, 1.8, 3.2, -0.7].forEach((v, k) => text(ctx, (v > 0 ? '+' : '') + v.toFixed(1).replace('.', ','), x + 34 + k * 36, y0 + 92, { size: 10.4, family: 'mono', weight: 600, color: st.c, align: 'center' }));
    } else if (i === 5) {
      for (let k = 0; k < 5; k++) D.roundRect(ctx, x + 26 + k * 26, y0 + 74 + ((k + Math.floor(t * 3)) % 2) * 8, 18, 14, 4), ctx.fillStyle = withAlpha(st.c, 0.55), ctx.fill();
    } else {
      D.plot(ctx, (uu) => -Math.exp(-uu * 4) * Math.sin(TAU * 2.2 * uu) * 0.9, { x: x + 22, y: y0 + 84, w: bw - 44, amp: -14, color: st.c, lw: 1.8, samples: 60 });
    }
    if (i < stages.length - 1) D.arrow(ctx, x + bw + 2, y0 + 56, x + bw + gap - 2, y0 + 56, { color: withAlpha(st.c, 0.55), lw: 1.8, head: 7 });
  });
  // akan bilgi tipleri: bit → sembol → LLR (renk ve şekil dönüşümü)
  flowDots(ctx, (s) => [x0 + 20 + s * (7 * (bw + gap) - 80), y0 + 140 - Math.sin(s * Math.PI) * 14], t, { count: 10, speed: 0.14, color: a, color2: AM, r: 2.8 });
  // alt: katmanların açıklaması
  const notes = [
    ['BİT DÜZEYİ', 'Kodlayıcı ve serpiştirici bitlerle çalışır; hata düzeltme gücü buradan gelir.', a],
    ['SEMBOL DÜZEYİ', 'QAM eşleyici bitleri Gray etiketli I/Q noktalarına eşler; bant genişliği verimi buradan.', b],
    ['YUMUŞAK ARAYÜZ', 'Demapper her bit için LLR üretir; çözücü bunları ölçüt olarak kullanır. Ayrık tasarımın sırrı bu arayüzdür.', AM],
  ];
  notes.forEach(([k, d, c], i) => {
    const x = L.x + 34 + i * 488, y = L.y + 300, w = 470, h = 108;
    D.roundRect(ctx, x, y, w, h, 14); ctx.fillStyle = withAlpha(c, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.24); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, k, x + 18, y + 30, { size: 11, family: 'mono', weight: 600, color: c, ls: 1.1 });
    D.paragraph(ctx, d, x + 18, y + 54, w - 36, { size: 12, family: 'body', weight: 500, color: 'rgba(216,229,245,0.74)', lh: 1.46, maxLines: 3 });
  });

  // Sağ alt: TCM vs BICM karşılaştırması (tam genişlik kart)
  const R = { x: 52, y: 614, w: 1496, h: 130 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  const comp = [
    ['TCM (Ungerboeck, 1982)', 'Kodlayıcı ve eşleyici tek blok; kafes üzerinden birleşik çözüm. Yüksek hızda tasarım karmaşık.', VI],
    ['BICM (1998)', 'Kod ve modülasyon ayrı; serpiştirici sayesinde çeşitleme; aynı çözücü her takımyıldızla çalışır.', a],
    ['BICM-ID', 'Demapper ile çözücü arasında geri besleme: Gray olmayan eşlemeyle kazanç; yineleme maliyeti.', AM],
  ];
  comp.forEach(([k, d, c], i) => {
    const x = R.x + 26 + i * 490, y = R.y + 30;
    text(ctx, k, x, y, { size: 13.4, family: 'display', weight: 600, color: c });
    D.paragraph(ctx, d, x, y + 24, 455, { size: 11.4, family: 'body', weight: 500, color: 'rgba(216,229,245,0.7)', lh: 1.42, maxLines: 3 });
  });
}

// ---------- Sahne 2: LLR ----------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('LLR: Yumuşak Bilginin Dili', 'L = ln[P(b=0|y)/P(b=1|y)]. İşaret kararı, büyüklük güveni verir. BPSK’da L = 2y/σ².');
  const AM = '#fbbf24', VI = '#a78bfa', RO = '#fb7185', CY = '#5ad7e8', MINT = '#6ee7b7';
  const L = { x: 52, y: 170, w: 780, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'BPSK ALICI — İKİ GAUSS EĞRİSİ VE KARAR EŞİĞİ', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.2 });
  // PDF grafiği: x ekseni y [-2.6, 2.6], iki gauss; 0.8 dikey
  const gx0 = L.x + 54, gx1 = L.x + L.w - 36, gy0 = L.y + 80, gy1 = L.y + 380;
  const yMin = -2.6, yMax = 2.6;
  const px = (y) => gx0 + ((y - yMin) / (yMax - yMin)) * (gx1 - gx0);
  const sigma = 0.5;
  const pdf = (y, mu) => Math.exp(-((y - mu) ** 2) / (2 * sigma * sigma)) / (sigma * Math.sqrt(TAU));
  const py = (v) => gy1 - (v / 1.05) * (gy1 - gy0);
  for (let k = 0; k <= 4; k++) {
    D.line(ctx, gx0, gy0 + (k / 4) * (gy1 - gy0), gx1, gy0 + (k / 4) * (gy1 - gy0), { color: 'rgba(255,255,255,0.055)', lw: 1 });
  }
  for (let k = -2; k <= 2; k++) {
    if (k === 0) continue;
    D.line(ctx, px(k), gy0, px(k), gy1, { color: 'rgba(255,255,255,0.045)', lw: 1 });
    text(ctx, `${k > 0 ? '+' : '−'}${Math.abs(k)},0`, px(k), gy1 + 22, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.52)', align: 'center' });
  }
  D.line(ctx, gx0, gy1, gx1, gy1, { color: 'rgba(255,255,255,0.28)', lw: 1.4 }); D.line(ctx, gx0, gy0, gx0, gy1, { color: 'rgba(255,255,255,0.28)', lw: 1.4 });
  // eğriler
  const drawPdf = (mu, col) => {
    ctx.save(); ctx.beginPath();
    for (let i = 0; i <= 140; i++) { const y = yMin + (i / 140) * (yMax - yMin); const X = px(y), Y = py(pdf(y, mu)); if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
    ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
  };
  // altı dolgu (sembol 0 → +1 yeşil; 1 → −1 kırmızı)
  const fillPdf = (mu, col, from, to) => {
    ctx.save(); ctx.beginPath(); ctx.moveTo(px(from), gy1);
    for (let i = 0; i <= 80; i++) { const y = from + (i / 80) * (to - from); ctx.lineTo(px(y), py(pdf(y, mu))); }
    ctx.lineTo(px(to), gy1); ctx.closePath(); ctx.fillStyle = withAlpha(col, 0.13); ctx.fill(); ctx.restore();
  };
  fillPdf(1, MINT, -2.6, 0); fillPdf(-1, RO, 0, 2.6);
  drawPdf(1, MINT); drawPdf(-1, RO);
  // karar eşiği y=0
  D.line(ctx, px(0), gy0 - 6, px(0), gy1, { color: 'rgba(255,255,255,0.4)', lw: 1.6, dash: [5, 5] });
  text(ctx, 'karar eşiği y = 0', px(0), gy0 - 12, { size: 10.8, family: 'mono', weight: 600, color: 'rgba(230,240,252,0.8)', align: 'center' });
  // canlı alınan y
  const yNow = clamp(0.8 + Math.sin(t * 0.9) * 0.22, -1.9, 2.1);
  D.line(ctx, px(yNow), gy0, px(yNow), gy1, { color: withAlpha(AM, 0.7), lw: 2, dash: [4, 4] });
  D.glowDot(ctx, px(yNow), py(pdf(yNow, yNow > 0 ? 1 : -1)), 6.4, AM, 16, 1);
  text(ctx, `y = ${yNow >= 0 ? '+' : '−'}${Math.abs(yNow).toFixed(2).replace('.', ',')}`, px(yNow), gy0 - 34, { size: 12.4, family: 'mono', weight: 600, color: AM, align: 'center' });
  // eğri etiketleri
  text(ctx, 'sembol 0 (+1)', px(1.85), py(0.14), { size: 11.6, family: 'mono', weight: 600, color: MINT });
  text(ctx, 'sembol 1 (−1)', px(-2.35), py(0.14), { size: 11.6, family: 'mono', weight: 600, color: RO });
  // alt hesap şeridi
  const calcY = L.y + 408;
  D.roundRect(ctx, L.x + 28, calcY, L.w - 56, 132, 14); ctx.fillStyle = withAlpha(AM, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(AM, 0.26); ctx.lineWidth = 1; ctx.stroke();
  // LLR sayı doğrusu
  text(ctx, 'LLR = 2y / σ²', L.x + 50, calcY + 34, { size: 15.4, family: 'mono', weight: 600, color: '#f4f9fe' });
  const lNow = 2 * yNow / (sigma * sigma);
  const lx0 = L.x + 50, lx1 = L.x + L.w - 50, ly = calcY + 86;
  D.line(ctx, lx0, ly, lx1, ly, { color: 'rgba(255,255,255,0.2)', lw: 1.6 });
  const lpx = (v) => lx0 + ((clamp(v, -12, 12) + 12) / 24) * (lx1 - lx0);
  D.line(ctx, lpx(0), ly - 8, lpx(0), ly + 8, { color: '#fff', lw: 1.4 });
  [-12, -6, 0, 6, 12].forEach((v) => { D.line(ctx, lpx(v), ly - 4, lpx(v), ly + 4, { color: 'rgba(255,255,255,0.3)', lw: 1.4 }); text(ctx, v === 0 ? '0' : (v > 0 ? `+${v}` : `−${Math.abs(v)}`), lpx(v), ly + 22, { size: 9.8, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'center' }); });
  D.glowDot(ctx, lpx(lNow), ly, 7, lNow > 0 ? MINT : RO, 16, 1);
  text(ctx, `L = ${lNow >= 0 ? '+' : '−'}${Math.abs(lNow).toFixed(2).replace('.', ',')}`, lpx(lNow), ly - 20, { size: 12.6, family: 'mono', weight: 600, color: lNow > 0 ? MINT : RO, align: 'center' });
  text(ctx, 'negatif → bit 1', lx0, ly + 46, { size: 10.6, family: 'mono', color: RO });
  text(ctx, 'pozitif → bit 0', lx1, ly + 46, { size: 10.6, family: 'mono', color: MINT, align: 'right' });
  text(ctx, `σ² = ${(sigma * sigma).toFixed(2).replace('.', ',')} · y = ${yNow.toFixed(2).replace('.', ',')} → L ≈ ${lNow.toFixed(2).replace('.', ',')}  ·  P(bit 0) = σ(L) = ${(1 / (1 + Math.exp(-lNow))).toFixed(3).replace('.', ',')}`, L.x + 50, calcY + 112, { size: 10.8, family: 'mono', color: 'rgba(214,228,246,0.72)' });

  // Sağ: karar tablosu + yüksek mertebe
  const R = { x: 856, y: 170, w: 692, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'LLR NASIL OKUNUR? — İŞARET + BÜYÜKLÜK', R.x + 24, R.y + 32, { size: 11.2, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const rows = [
    ['L = +3,2', 'güçlü 0', 'P(0) ≈ 0,96', MINT],
    ['L = +0,4', 'zayıf 0', 'P(0) ≈ 0,60', withAlpha(MINT, 0.8)],
    ['L = −0,7', 'zayıf 1', 'P(0) ≈ 0,33', withAlpha(RO, 0.8)],
    ['L = −3,8', 'güçlü 1', 'P(0) ≈ 0,022', RO],
  ];
  rows.forEach(([l, kar, p, c], i) => {
    const y = R.y + 66 + i * 56;
    const on = Math.abs(lNow - [3.2, 0.4, -0.7, -3.8][i]) < 0.5;
    D.roundRect(ctx, R.x + 24, y, R.w - 48, 44, 10); ctx.fillStyle = on ? withAlpha(c, 0.16) : 'rgba(255,255,255,0.025)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(c, 0.6) : 'rgba(255,255,255,0.06)'; ctx.lineWidth = on ? 1.4 : 1; ctx.stroke();
    text(ctx, l, R.x + 40, y + 28, { size: 13, family: 'mono', weight: 600, color: c });
    text(ctx, kar, R.x + 170, y + 28, { size: 12, family: 'display', weight: 600, color: '#f4f9fe' });
    text(ctx, p, R.x + R.w - 40, y + 28, { size: 11.4, family: 'mono', color: 'rgba(214,228,246,0.68)', align: 'right' });
  });
  // QAM'de LLR yaklaşımı
  D.roundRect(ctx, R.x + 24, R.y + 300, R.w - 48, 124, 14); ctx.fillStyle = withAlpha(AM, 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(AM, 0.24); ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'YÜKSEK MERTEBE QAM — MAX-LOG YAKLAŞIMI', R.x + 40, R.y + 326, { size: 10.4, family: 'mono', weight: 600, color: AM, ls: 1.05 });
  text(ctx, 'L(b) ≈ (1/σ²) · [ min_{s:b=1}|y−s|² − min_{s:b=0}|y−s|² ]', R.x + 40, R.y + 360, { size: 13.6, family: 'mono', weight: 600, color: '#f4f9fe' });
  text(ctx, 'Yalnızca en yakın iki aday işaret yeterli olur; BICM demapper donanımı böyle ucuzlar.', R.x + 40, R.y + 390, { size: 11.2, family: 'body', color: 'rgba(214,228,246,0.68)' });
  // giriş kutusu
  D.roundRect(ctx, R.x + 24, R.y + 440, R.w - 48, 108, 14); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'NEDEN DEĞERLİ?', R.x + 40, R.y + 466, { size: 10.4, family: 'mono', weight: 600, color: b, ls: 1.05 });
  D.paragraph(ctx, 'Sert karar 0/1 + güveni atardı. LLR, güveni gerçek bir sayı olarak taşır: Viterbi korelasyonu, Turbo BCJR, LDPC tanh kuralı ve Polar SC hep bu sayıları işler. Aynı arayüz, farklı çözücüler.', R.x + 40, R.y + 488, R.w - 80, { size: 11.6, family: 'body', weight: 500, color: 'rgba(216,229,245,0.72)', lh: 1.46, maxLines: 3 });
}

// ---------- Sahne 3: Takımyıldızlar ----------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Takımyıldızlar: QPSK’dan 256-QAM’e', 'Gray eşleme komşuları tek bit farkla etiketler. Nokta sayısı 4 katına çıkınca boyut küçülür, SNR ihtiyacı ~6 dB artar; 16→256-QAM ~12 dB.');
  const AM = '#fbbf24', VI = '#a78bfa', RO = '#fb7185', CY = '#5ad7e8', MINT = '#6ee7b7';
  const L = { x: 52, y: 170, w: 780, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, '16-QAM GRAY TAKIMYILDIZI — GÜRÜLTÜLÜ ALIM', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.2 });
  text(ctx, '4 bit/sembol · I ve Q’da 2’şer bit · sabit ortalama güç', L.x + L.w - 24, L.y + 32, { size: 10.8, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'right' });
  const cx = L.x + 320, cy = L.y + 292, R = 170;
  // ızgara/eksen
  D.line(ctx, cx - R - 24, cy, cx + R + 24, cy, { color: 'rgba(255,255,255,0.16)', lw: 1.4 });
  D.line(ctx, cx, cy - R - 24, cx, cy + R + 24, { color: 'rgba(255,255,255,0.16)', lw: 1.4 });
  text(ctx, 'I', cx + R + 34, cy + 4, { size: 12, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.62)' });
  text(ctx, 'Q', cx + 10, cy - R - 30, { size: 12, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.62)' });
  // karar sınırları
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.13)'; ctx.lineWidth = 1.2; ctx.setLineDash([5, 5]);
  [-R / 2, R / 2].forEach((off) => {
    ctx.beginPath(); ctx.moveTo(cx + off, cy - R); ctx.lineTo(cx + off, cy + R); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - R, cy + off); ctx.lineTo(cx + R, cy + off); ctx.stroke();
  });
  ctx.restore();
  // Gray etiketler: I bit çifti (b0 b1), Q (b2 b3)
  const gray2 = ['00', '01', '11', '10'];
  const levels = [-1, -1 / 3, 1 / 3, 1];
  const pts = [];
  for (let qi = 0; qi < 4; qi++) for (let ii = 0; ii < 4; ii++) {
    const lx = cx + levels[ii] * R, ly = cy - levels[qi] * R;
    const lab = gray2[ii] + gray2[qi];
    pts.push({ x: lx, y: ly, lab, ii, qi });
    D.circle(ctx, lx, ly, 4.6, { fill: 'rgba(8,15,27,0.95)', stroke: withAlpha(b, 0.8), lw: 1.4 });
    text(ctx, lab, lx + (ii > 1 ? 18 : -18), ly + (qi > 1 ? 16 : -10), { size: 9.2, family: 'mono', weight: 600, color: 'rgba(222,234,248,0.7)', align: ii > 1 ? 'left' : 'right' });
  }
  // gürültü bulutu (canlı hareket) around a moving symbol
  const symIdx = Math.floor((t * 0.8) % 16);
  const sp = pts[symIdx];
  for (let k = 0; k < 22; k++) {
    const ang = k * 2.399 + t * (0.6 + (k % 3) * 0.2);
    const rr = 8 + (k % 5) * 8 + Math.sin(t * 2 + k) * 3;
    const px2 = sp.x + Math.cos(ang) * rr, py2 = sp.y + Math.sin(ang) * rr * 0.8;
    D.circle(ctx, px2, py2, 2.4, { fill: withAlpha(k % 4 === 0 ? RO : AM, 0.55) });
  }
  const pulseA = 0.5 + 0.5 * Math.sin(t * 3);
  D.circle(ctx, sp.x, sp.y, 11 + pulseA * 3, { stroke: withAlpha(AM, 0.9), lw: 2.2 });
  text(ctx, `sembol #${symIdx} = ${sp.lab}`, L.x + 44, L.y + 512, { size: 14.4, family: 'mono', weight: 600, color: AM });
  text(ctx, 'Gray: komşu noktalar tek bit farklı → çoğu sembol hatası tek bit hatası', L.x + 44, L.y + 540, { size: 11.6, family: 'body', color: 'rgba(214,228,246,0.68)' });

  // Sağ: kademeler ve bit/sembol
  const R2 = { x: 856, y: 170, w: 692, h: 574 };
  D.panel(ctx, R2.x, R2.y, R2.w, R2.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'MERDİVEN: HER 4 KAT NOKTA ≈ +6 dB', R2.x + 24, R2.y + 32, { size: 11.2, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const mods = [
    { n: 'QPSK', M: 4, b: 2, g: 4, c: CY, pts: [[-1, -1], [1, -1], [1, 1], [-1, 1]] },
    { n: '16-QAM', M: 16, b: 4, g: 16, c: b, pts: null },
    { n: '64-QAM', M: 64, b: 6, g: 64, c: AM, pts: null },
    { n: '256-QAM', M: 256, b: 8, g: 256, c: a, pts: null },
  ];
  mods.forEach((m, i) => {
    const x = R2.x + 26 + (i % 2) * 330, y = R2.y + 62 + Math.floor(i / 2) * 186, w = 310, h = 166;
    const on = i === Math.floor((t * 0.5) % 4);
    D.roundRect(ctx, x, y, w, h, 14); ctx.fillStyle = withAlpha(m.c, on ? 0.12 : 0.05); ctx.fill();
    ctx.strokeStyle = withAlpha(m.c, on ? 0.75 : 0.24); ctx.lineWidth = on ? 1.8 : 1; ctx.stroke();
    text(ctx, m.n, x + 18, y + 30, { size: 19, family: 'display', weight: 600, color: m.c });
    text(ctx, `${m.b} bit/sembol · M = ${m.M}`, x + w - 18, y + 28, { size: 11.2, family: 'mono', weight: 600, color: 'rgba(226,236,250,0.82)', align: 'right' });
    // mini takımyıldız
    const mc = x + 76, mcy = y + 102, mr = 48;
    const gridN = Math.sqrt(m.M);
    if (gridN === 2) {
      m.pts.forEach(([px, py]) => D.circle(ctx, mc + px * mr * 0.62, mcy + py * mr * 0.62, 5, { fill: withAlpha(m.c, 0.85) }));
    } else {
      const stepN = Math.min(gridN, 16);
      for (let r = 0; r < stepN; r++) for (let c = 0; c < stepN; c++) {
        const px = mc - mr + (c / (stepN - 1)) * 2 * mr, py = mcy - mr + (r / (stepN - 1)) * 2 * mr;
        D.circle(ctx, px, py, gridN > 8 ? 1.5 : gridN > 4 ? 2.1 : 3, { fill: withAlpha(m.c, 0.6 + 0.3 * Math.sin(t * 2 + r + c)) });
      }
    }
    // SNR ihtiyacı çubuğu
    const barX = x + 150, barY = y + 82, barW = 138;
    text(ctx, 'göreli SNR ihtiyacı', barX, barY - 12, { size: 9.4, family: 'mono', color: 'rgba(214,228,246,0.52)' });
    D.roundRect(ctx, barX, barY, barW, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    D.roundRect(ctx, barX, barY, barW * Math.log2(m.g) / 8, 12, 6); ctx.fillStyle = withAlpha(m.c, 0.85); ctx.fill();
    text(ctx, `≈ ${Math.round(10 * Math.log10((m.M - 1) / 15) * 10) / 10} dB*`.replace('.', ','), barX, barY + 36, { size: 11.6, family: 'mono', weight: 600, color: m.c });
    text(ctx, '*16-QAM’e göre (M−1)/15 oranı, kodlanmamış yaklaşım', barX, barY + 56, { size: 8.6, family: 'mono', color: 'rgba(214,228,246,0.46)' });
  });
  text(ctx, '5G NR: QPSK, 16-QAM, 64-QAM, 256-QAM (DL) · Wi-Fi 7: 4096-QAM’e kadar', R2.x + 24, R2.y + 468, { size: 11.6, family: 'mono', weight: 600, color: b });
  D.paragraph(ctx, 'Her 4 kat nokta, boyutu yarıya indirir: aynı hata oranı için ~6 dB daha fazla SNR gerekir. Yüksek QAM hızlı ama kırılgandır; uyarlamalı modülasyon bu yüzden kanal kalitesine göre kademe seçer.', R2.x + 24, R2.y + 492, R2.w - 48, { size: 11.6, family: 'body', weight: 500, color: 'rgba(216,229,245,0.72)', lh: 1.46, maxLines: 3 });
}

// ---------- Sahne 4: Kodlama, Modülasyon ve Kazanç ----------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Kodlama, Modülasyon ve Kazanç', 'MCS tablosu modülasyon mertebesini ve kod oranını birleştirir: spektral verim = log₂(M) × R. Kanal iyiyse yukarı, kötüyse aşağı.');
  const AM = '#fbbf24', VI = '#a78bfa', RO = '#fb7185', CY = '#5ad7e8', MINT = '#6ee7b7';
  // Sol: MCS merdiveni
  const L = { x: 52, y: 170, w: 880, h: 574 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'MCS TABLOSU — MODÜLASYON × KOD ORANI', L.x + 24, L.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.2 });
  text(ctx, 'spektral verim η = log₂(M) · R  (bit/sembol)', L.x + L.w - 24, L.y + 32, { size: 11.4, family: 'mono', color: 'rgba(214,228,246,0.64)', align: 'right' });
  const mods = [['QPSK', 2, CY], ['16-QAM', 4, b], ['64-QAM', 6, AM], ['256-QAM', 8, a]];
  const rates = [0.5, 2 / 3, 0.75, 5 / 6];
  const gx0 = L.x + 164, gy0 = L.y + 88, cw = 150, ch = 72, gap = 10;
  rates.forEach((r, ci) => text(ctx, `R = ${r === 0.5 ? '1/2' : r === 0.75 ? '3/4' : r === 2 / 3 ? '2/3' : '5/6'}`, gx0 + ci * (cw + gap) + cw / 2, gy0 - 14, { size: 11.4, family: 'mono', weight: 600, color: 'rgba(222,234,248,0.76)', align: 'center' }));
  // SNR ilerlemesi: aktivite köşegeni üst sağa doğru gezinsin
  const climb = 0.5 + 0.5 * Math.sin(t * 0.45 - 1.2);
  const activeCell = Math.min(15, Math.floor(climb * 16));
  for (let ri = 0; ri < 4; ri++) {
    const [mn, bits, mc] = mods[ri];
    const y = gy0 + ri * (ch + gap);
    text(ctx, mn, L.x + 34, y + 30, { size: 13.6, family: 'display', weight: 600, color: mc });
    text(ctx, `${bits} bit/sembol`, L.x + 34, y + 52, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.56)' });
    rates.forEach((r, ci) => {
      const x = gx0 + ci * (cw + gap);
      const idx = ri * 4 + ci;
      const on = idx === activeCell;
      const eta = bits * r;
      D.roundRect(ctx, x, y, cw, ch, 12); ctx.fillStyle = withAlpha(mc, on ? 0.25 : 0.06 + ri * 0.015); ctx.fill();
      ctx.strokeStyle = withAlpha(mc, on ? 0.95 : 0.24); ctx.lineWidth = on ? 2.2 : 1; ctx.stroke();
      text(ctx, `η = ${eta.toFixed(2).replace('.', ',')}`, x + cw / 2, y + 32, { size: 17, family: 'mono', weight: 600, color: on ? '#fff' : withAlpha(mc, 0.92), align: 'center' });
      text(ctx, 'bit/sembol', x + cw / 2, y + 52, { size: 9.2, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'center' });
    });
  }
  // uyarlama oku
  const ar = activeCell % 4, ac = Math.floor(activeCell / 4);
  const ax = gx0 + ar * (cw + gap) + cw / 2, ay = gy0 + ac * (ch + gap) + ch;
  D.arrow(ctx, ax, ay + 4, ax, ay + 26, { color: withAlpha('#fff', 0.5), lw: 2, head: 7 });
  text(ctx, `SNR ${climb > 0.5 ? 'yükseliyor ↑' : 'düşüyor ↓'} — MCS ${activeCell + 1}`, L.x + L.w - 24, L.y + 464, { size: 12.4, family: 'mono', weight: 600, color: AM, align: 'right' });
  text(ctx, 'Kanal kalitesi (CQI) ölçülür → MCS indeksi seçilir → verici modülasyon+oranı değiştirir.', L.x + 34, L.y + 464, { size: 11.6, family: 'body', color: 'rgba(214,228,246,0.68)' });
  D.paragraph(ctx, 'Aynı bant genişliğinde: 256-QAM 5/6 (η = 6,67) QPSK 1/2’nin (η = 1,0) 6,7 katı hız taşır; ama ~12–15 dB daha fazla SNR ve daha güçlü kod ister. Uyarlamalı sistem, hız ile ulaşılabilirlik arasında her an dengeyi seçer.', L.x + 34, L.y + 492, L.w - 68, { size: 11.8, family: 'body', weight: 500, color: 'rgba(216,229,245,0.68)', lh: 1.46, maxLines: 3 });

  // Sağ: gerçek getiri
  const R = { x: 956, y: 170, w: 592, h: 574 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(8,15,27,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'ÖRNEK BİRLEŞİMLER — AYNI 20 MHz’DE', R.x + 24, R.y + 32, { size: 11.2, family: 'mono', weight: 600, color: b, ls: 1.15 });
  // 5 örnek: mcs, η, info hız 20MHz
  const ex = [
    ['QPSK 1/2', 1.0, '20 Mbit/s', 2, CY],
    ['16-QAM 1/2', 2.0, '40 Mbit/s', 8, b],
    ['16-QAM 3/4', 3.0, '60 Mbit/s', 12, b],
    ['64-QAM 3/4', 4.5, '90 Mbit/s', 17, AM],
    ['256-QAM 5/6', 6.67, '133 Mbit/s', 24, a],
  ];
  ex.forEach(([n, eta, cap, db, c], i) => {
    const y = R.y + 66 + i * 62;
    const on = Math.floor((t * 0.5) % 5) === i;
    D.roundRect(ctx, R.x + 24, y, R.w - 48, 52, 11); ctx.fillStyle = withAlpha(c, on ? 0.16 : 0.05); ctx.fill();
    ctx.strokeStyle = withAlpha(c, on ? 0.75 : 0.22); ctx.lineWidth = on ? 1.6 : 1; ctx.stroke();
    text(ctx, n, R.x + 40, y + 31, { size: 12.8, family: 'display', weight: 600, color: c });
    text(ctx, `η ${eta.toFixed(1).replace('.', ',')}`, R.x + 198, y + 31, { size: 11.4, family: 'mono', color: 'rgba(222,234,248,0.78)' });
    text(ctx, cap, R.x + 310, y + 31, { size: 12.2, family: 'mono', weight: 600, color: '#f4f9fe' });
    // SNR bar
    const bw = 132, bx = R.x + R.w - 180;
    D.roundRect(ctx, bx, y + 20, bw, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    D.roundRect(ctx, bx, y + 20, bw * (db / 28), 12, 6); ctx.fillStyle = withAlpha(c, 0.85); ctx.fill();
    text(ctx, `≈${db} dB`, R.x + R.w - 40, y + 32, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.62)', align: 'right' });
  });
  // alt not
  D.roundRect(ctx, R.x + 24, R.y + 388, R.w - 48, 158, 14); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.stroke();
  text(ctx, 'KOD KAZANCI NEREDE?', R.x + 40, R.y + 414, { size: 10.4, family: 'mono', weight: 600, color: AM, ls: 1.05 });
  D.paragraph(ctx, 'Kodlama olmadan 256-QAM 5/6’yı 20 MHz’de güvenilir kılmak için çok yüksek SNR gerekirdi. FEC, aynı η’da ~5–6 dB kazanç sağlar; bu yüzden yüksek mertebe QAM ancak iyi bir kodla anlamlıdır. 20 MHz × η değerleri teorik tepe hızdır; pilot, kontrol ve koruma payı düşülünce gerçek hız %70–80’ine iner.', R.x + 40, R.y + 436, R.w - 80, { size: 11.4, family: 'body', weight: 500, color: 'rgba(216,229,245,0.72)', lh: 1.48, maxLines: 5 });
  flowDots(ctx, (s) => [R.x + 30 + s * (R.w - 60), R.y + 562], t, { count: 4, speed: 0.15, color: AM, r: 2.2, alpha: 0.5 });
}

export function renderCh10(E) {
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
