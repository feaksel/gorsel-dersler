// Bölüm 10 — EMC ve Sinyal Temizliği (4 sahne)
import * as D from '../engine/draw.js';
import * as P from '../engine/pcb.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// ===========================================================================
// SAHNE 1 — Yayılan Emisyon: İz Anten Olur
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Yayılan Emisyon: İz Anten Olur', 'Her akım çevrimi biraz anten gibidir: ışıma çevrim alanı, akım ve frekansın karesiyle büyür. Küçük çevrim ve dikiş via’ları gürültüyü hapseder.');
  const c = clock;

  // Sol üst: büyük çevrim → ışıma
  D.panel(ctx, 60, 200, 780, 236, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 230, 'BÜYÜK ÇEVRİM → ANTEN', { color: '#ffe4e6', bg: 'rgba(251,113,133,0.2)', border: 'rgba(251,113,133,0.5)', size: 10.5, weight: 700, padX: 9, padY: 5, upper: true, ls: 0.6 });
  // çevrim: giden iz yukarıda, dönüş uzakta aşağıda
  const lx = 130, ly = 286, lw2 = 420;
  D.roundRect(ctx, lx, ly, lw2, 118, 10); ctx.fillStyle = 'rgba(47,95,60,0.35)'; ctx.fill(); ctx.strokeStyle = 'rgba(163,230,53,0.25)'; ctx.lineWidth = 1.2; ctx.stroke();
  D.line(ctx, lx + 24, ly + 28, lx + lw2 - 24, ly + 28, { color: '#f6b64e', lw: 5 });
  D.line(ctx, lx + 24, ly + 90, lx + lw2 - 24, ly + 90, { color: a, lw: 5 });
  P.flowAlong(ctx, [[lx + 24, ly + 28], [lx + lw2 - 24, ly + 28]], c, { count: 4, speed: 0.34, color: '#fff', size: 3.6, shape: 'arrow' });
  P.flowAlong(ctx, [[lx + lw2 - 24, ly + 90], [lx + 24, ly + 90]], c, { count: 4, speed: 0.34, color: '#fff', size: 3.6, shape: 'arrow' });
  const areaPulse = 0.5 + 0.5 * Math.sin(c * 1.8);
  ctx.save(); ctx.fillStyle = withAlpha('#fb7185', 0.08 + 0.08 * areaPulse); D.roundRect(ctx, lx + 24, ly + 30, lw2 - 48, 58, 6); ctx.fill(); ctx.restore();
  D.text(ctx, 'çevrim alanı A büyük', lx + lw2 / 2, ly + 64, { size: 12, family: 'mono', weight: 600, color: '#ffd0d8', align: 'center' });
  // ışıma dalgaları
  for (let i = 0; i < 5; i++) {
    const ph = mod(c * 0.4 + i / 5, 1);
    D.circle(ctx, lx + lw2 / 2, ly + 58, 80 + ph * 190, { stroke: withAlpha('#fb7185', (1 - ph) * 0.4), lw: 2 });
  }
  D.text(ctx, 'E_ışıma ∝ f² · A · I / r', 620, 300, { size: 15, family: 'mono', weight: 700, color: '#fb7185' });
  D.text(ctx, 'f iki katına → ışıma dört katına', 620, 328, { size: 11, family: 'body', color: 'rgba(214,228,246,0.68)' });

  // Sol alt: küçük çevrim + dikiş via'ları → sessiz
  D.panel(ctx, 60, 452, 780, 238, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 482, 'KÜÇÜK ÇEVRİM + DİKİŞ VİALARI → SESSİZ', { color: '#06140a', bg: a, size: 10.5, weight: 700, padX: 9, padY: 5, upper: true, ls: 0.6 });
  // kart kenarı ve düzlem içeri çekilmiş
  D.roundRect(ctx, 110, 514, 470, 132, 10); ctx.fillStyle = 'rgba(18,58,72,0.6)'; ctx.fill(); ctx.strokeStyle = 'rgba(90,215,232,0.4)'; ctx.lineWidth = 1.2; ctx.stroke();
  D.line(ctx, 136, 548, 520, 548, { color: '#f6b64e', lw: 5 });
  D.line(ctx, 136, 574, 520, 574, { color: a, lw: 5 });
  P.flowAlong(ctx, [[136, 548], [520, 548]], c, { count: 4, speed: 0.34, color: '#fff', size: 3.4, shape: 'arrow' });
  P.flowAlong(ctx, [[520, 574], [136, 574]], c, { count: 4, speed: 0.34, color: '#fff', size: 3.4, shape: 'arrow' });
  D.text(ctx, 'dönüş hemen altında: A küçük', 345, 610, { size: 11.5, family: 'mono', weight: 600, color: a, align: 'center' });
  // dikiş via'ları kenar boyunca
  for (let i = 0; i < 11; i++) {
    const vx = 126 + i * 44, vy = 638;
    P.via(ctx, vx, vy, { r: 6, t: c + i, color: '#f6d36b', cross: 0 });
  }
  D.text(ctx, 'dikiş via’ları: λ/20 aralıkla', 126, 664, { size: 10.5, family: 'mono', color: '#f6d36b' });
  D.text(ctx, 'ışıma bastırıldı', 604, 610, { size: 12, family: 'mono', weight: 700, color: a });
  D.paragraph(ctx, 'Düzlemler kart kenarından içeri çekilir; kenar boyunca toprak via’ları düzlemleri diker.', 604, 630, 220, { size: 10.6, color: 'rgba(214,228,246,0.66)', lh: 1.4, maxLines: 3 });

  // Sağ: λ/20 tablosu ve kurallar
  D.panel(ctx, 864, 200, 676, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'DİKİŞ VİASI ARALIĞI — λ / 20', 888, 236, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  D.text(ctx, 'λ = c / f   ·   v = c / √εeff ≈ 1,5–2×10⁸ m/s', 888, 266, { size: 12.5, family: 'mono', color: 'rgba(236,244,254,0.86)' });
  const rows = [
    ['100 MHz', 'λ ≈ 3,00 m (boşluk)', 'λ/20 ≈ 15 cm'],
    ['500 MHz', 'λ ≈ 60 cm', 'λ/20 ≈ 3 cm'],
    ['1 GHz', 'λ ≈ 30 cm', 'λ/20 ≈ 1,5 cm'],
    ['2,4 GHz', 'λ ≈ 12,5 cm', 'λ/20 ≈ 6 mm'],
  ];
  const cols = [888, 1090, 1320];
  ['Frekans', 'Boşlukta λ', 'Önerilen aralık'].forEach((h, i) => D.text(ctx, h, cols[i], 304, { size: 10, family: 'mono', weight: 700, color: 'rgba(206,224,244,0.52)', ls: 0.6 }));
  D.line(ctx, 888, 314, 1516, 314, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  rows.forEach((row, i) => {
    const y = 344 + i * 38;
    const ap = ep(u, 0.08 + i * 0.06, 0.26 + i * 0.06);
    ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * ap;
    D.text(ctx, row[0], cols[0], y, { size: 12, family: 'mono', weight: 700, color: a });
    D.text(ctx, row[1], cols[1], y, { size: 11.8, family: 'mono', color: 'rgba(222,234,248,0.8)' });
    D.text(ctx, row[2], cols[2], y, { size: 12, family: 'mono', weight: 600, color: '#f6d36b' });
    ctx.restore();
  });
  // kartlar
  const cards = [
    ['Küçük çevrim', 'İzin altında kesintisiz dönüş düzlemi; yarık yok.', a],
    ['Kenar yayılımı', 'Güç/toprak düzlemleri kart kenarından 0,5–1 mm içeride.', b],
    ['Dikiş via’ları', 'Kenar ve ekran çevresinde λ/20 aralıktan sık.', '#f6d36b'],
    ['Yavaş kenar', 'Gereksiz hızlı kenarlar yüksek frekans üretir; sürüş hızını sınırla.', '#a78bfa'],
  ];
  cards.forEach(([k, d, col], i) => {
    const x = 888 + (i % 2) * 318, y = 506 + Math.floor(i / 2) * 86;
    const ap = ep(u, 0.12 + i * 0.06, 0.3 + i * 0.06);
    D.panel(ctx, x, y, 304, 76, { fill: D.mix('#08101c', col, 0.06), stroke: withAlpha(col, 0.3), r: 11, alpha: 0.3 + 0.7 * ap });
    D.text(ctx, k, x + 14, y + 26, { size: 12, family: 'mono', weight: 700, color: col, alpha: 0.3 + 0.7 * ap });
    D.paragraph(ctx, d, x + 14, y + 46, 278, { size: 10.6, color: 'rgba(218,232,248,0.74)', lh: 1.35, maxLines: 2, alpha: 0.3 + 0.65 * ap });
  });
}

// ===========================================================================
// SAHNE 2 — Filtre ve Ferrit: Gürültüyü Kapatmak
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Filtre ve Ferrit: Gürültüyü Kapatmak', 'Ferrit boncuk yüksek frekansı ısıya çevirir, kondansatör toprağa yönlendirir; pi filtre ve ortak mod şok bobini gürültüyü kaynağında keser.');
  const c = clock;

  // Sol üst: pi filtre devresi
  D.panel(ctx, 60, 200, 820, 250, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, 'Pİ FİLTRE — GÜÇ HATTI TEMİZLEME', { color: '#07120a', bg: a, size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.6 });
  const yTop = 320, xL = 110, xR = 840;
  D.line(ctx, xL, yTop, 260, yTop, { color: '#fb7185', lw: 3 });
  D.text(ctx, 'gürültülü giriş', xL, yTop - 14, { size: 10.5, family: 'mono', weight: 600, color: '#fb7185' });
  // C1 (giriş kondansatörü)
  const capDraw = (x, label, col = b) => {
    D.line(ctx, x, yTop, x, yTop + 42, { color: '#9fb4cc', lw: 2 });
    D.line(ctx, x - 18, yTop + 42, x + 18, yTop + 42, { color: col, lw: 3.4 });
    D.line(ctx, x - 18, yTop + 54, x + 18, yTop + 54, { color: col, lw: 3.4 });
    D.line(ctx, x, yTop + 54, x, yTop + 86, { color: '#9fb4cc', lw: 2 });
    D.circle(ctx, x, yTop + 86, 4, { fill: '#94a3b8' });
    D.text(ctx, label, x, yTop + 106, { size: 10.5, family: 'mono', weight: 700, color: col, align: 'center' });
  };
  capDraw(260, 'C1 · 100 nF');
  D.line(ctx, 260, yTop, 310, yTop, { color: '#9fb4cc', lw: 2.4 });
  // ferrit boncuk (dikdörtgen + çizgi)
  D.roundRect(ctx, 310, yTop - 16, 310, 32, 8); ctx.fillStyle = 'rgba(8,14,25,0.95)'; ctx.fill(); ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2.4; ctx.stroke();
  // bobin kıvrımları
  ctx.save(); ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2; ctx.beginPath();
  for (let k = 0; k < 6; k++) { ctx.moveTo(330 + k * 44, yTop - 8); ctx.quadraticCurveTo(341 + k * 44, yTop - 20, 352 + k * 44, yTop - 8); }
  ctx.stroke(); ctx.restore();
  D.text(ctx, 'FB1 · ferrit boncuk 600 Ω @ 100 MHz', 465, yTop - 28, { size: 10.5, family: 'mono', weight: 700, color: '#fbbf24', align: 'center' });
  D.line(ctx, 620, yTop, 690, yTop, { color: '#9fb4cc', lw: 2.4 });
  capDraw(690, 'C2 · 10 µF');
  D.line(ctx, 690, yTop, 840, yTop, { color: a, lw: 3 });
  D.text(ctx, 'temiz çıkış', xR, yTop - 14, { size: 10.5, family: 'mono', weight: 600, color: a, align: 'right' });
  // akım noktaları
  P.flowAlong(ctx, [[xL, yTop], [xR, yTop]], c, { count: 6, speed: 0.26, color: '#fff', size: 3.4, sizeEnds: false });
  D.text(ctx, 'DC akım neredeyse kayıpsız geçer · yüksek frekans gürültüsü söner', 110, 428, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.66)' });

  // Sol alt: osiloskop — filtre öncesi / sonrası
  P.scopeBox(ctx, 60, 468, 820, 222, { label: 'OSİLOSKOP · GÜRÜLTÜ: ÖNCE / SONRA', accent: a });
  const ox = 96, ow = 748;
  // önce (kırmızı): yüksek frekanslı gürültü
  D.text(ctx, 'önce', ox + 6, 516, { size: 10.5, family: 'mono', weight: 700, color: '#fb7185' });
  ctx.save(); ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 2; ctx.globalAlpha = 0.9;
  ctx.beginPath();
  for (let i = 0; i <= 300; i++) {
    const s = i / 300;
    const env = 0.35 + 0.65 * Math.sin(TAU * 2.2 * s - c * 1.1) ** 2;
    const Y = 556 - (Math.sin(TAU * 24 * s - c * 5) * 0.6 + Math.sin(TAU * 41 * s + c * 7) * 0.4) * 18 * env;
    const X = ox + s * ow * 0.44;
    if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
  }
  ctx.stroke(); ctx.restore();
  // sonra (yeşil): neredeyse düz
  D.text(ctx, 'sonra', ox + ow * 0.52 + 6, 516, { size: 10.5, family: 'mono', weight: 700, color: a });
  ctx.save(); ctx.strokeStyle = a; ctx.lineWidth = 2.2; ctx.shadowColor = a; ctx.shadowBlur = 8;
  ctx.beginPath();
  for (let i = 0; i <= 300; i++) {
    const s = i / 300;
    const Y = 556 - Math.sin(TAU * 24 * s - c * 5) * 1.6 - Math.sin(TAU * 2 * s) * 2;
    const X = ox + ow * 0.52 + s * ow * 0.44;
    if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
  }
  ctx.stroke(); ctx.restore();
  D.line(ctx, ox + ow * 0.48, 496, ox + ow * 0.48, 620, { color: 'rgba(255,255,255,0.14)', lw: 1.2, dash: [4, 5] });
  D.text(ctx, '20 dB/on yıl zayıflama; ferrit + kondansatör rezonansı iyi ayarlanmalı', ox + ow / 2, 660, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.62)', align: 'center' });

  // Sağ: ortak mod şok bobini + kurallar
  D.panel(ctx, 904, 200, 636, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'ORTAK MOD ŞOK BOBİNİ', 928, 236, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  // toroid çekirdek + iki sargı
  const tx = 1040, ty = 330;
  ctx.save(); ctx.strokeStyle = 'rgba(148,163,184,0.7)'; ctx.lineWidth = 18; ctx.beginPath(); ctx.ellipse(tx, ty, 58, 42, 0, 0, TAU); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.strokeStyle = '#5ad7e8'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.ellipse(tx - 8, ty - 4, 62, 46, 0.25, -0.9, 0.9); ctx.stroke();
  ctx.strokeStyle = '#fb7185'; ctx.beginPath(); ctx.ellipse(tx + 8, ty + 4, 62, 46, 0.25, Math.PI - 0.9, Math.PI + 0.9); ctx.stroke(); ctx.restore();
  D.text(ctx, 'D+', 958, 300, { size: 11, family: 'mono', weight: 700, color: '#5ad7e8' });
  D.text(ctx, 'D−', 958, 364, { size: 11, family: 'mono', weight: 700, color: '#fb7185' });
  // diferansiyel akım: zıt yön → akı sıfır
  P.flowAlong(ctx, [[980, 296], [1090, 296]], c, { count: 2, speed: 0.4, color: '#d9fbff', size: 3, shape: 'arrow' });
  P.flowAlong(ctx, [[1090, 368], [980, 368]], c, { count: 2, speed: 0.4, color: '#ffd0d8', size: 3, shape: 'arrow' });
  D.panel(ctx, 1140, 268, 376, 66, { fill: 'rgba(74,222,128,0.08)', stroke: 'rgba(74,222,128,0.34)', r: 11 });
  D.text(ctx, 'Diferansiyel akım: zıt yön', 1156, 292, { size: 11.8, family: 'mono', weight: 700, color: '#4ade80' });
  D.text(ctx, 'çekirdekte manyetik akı birbirini götürür → geçer', 1156, 314, { size: 10.8, family: 'body', color: 'rgba(218,232,248,0.78)' });
  D.panel(ctx, 1140, 346, 376, 66, { fill: 'rgba(251,113,133,0.08)', stroke: 'rgba(251,113,133,0.34)', r: 11 });
  D.text(ctx, 'Ortak mod gürültü: aynı yön', 1156, 370, { size: 11.8, family: 'mono', weight: 700, color: '#fb7185' });
  D.text(ctx, 'akılar toplanır → yüksek empedans, bastırılır', 1156, 392, { size: 10.8, family: 'body', color: 'rgba(218,232,248,0.78)' });
  // yerleşim kuralları
  D.text(ctx, 'FİLTRE YERLEŞİM KURALLARI', 928, 456, { size: 10.5, family: 'mono', weight: 700, color: a, ls: 0.9 });
  const rules = [
    ['Kondansatör toprağı kısa', 'Filtre kondansatörünün toprak viası kısa ve geniş olmalı; uzun yol endüktansı filtreyi bozar.'],
    ['Giriş–çıkış ayrı', 'Filtre öncesi ve sonrası bakır alanlar birbirine kuplaj yapmayacak kadar ayrık.'],
    ['Konnektör yanı', 'Giriş filtresi konnektörün hemen arkasında; gürültü kart içine girmeden söndürülür.'],
    ['Doğru aralık', 'Ferrit doyma akımı ve DC direnci yük akımına uygun; kesme frekansı gürültüye göre.'],
  ];
  rules.forEach(([k, d], i) => {
    const y = 484 + i * 48;
    const ap = ep(u, 0.08 + i * 0.06, 0.26 + i * 0.06);
    D.circle(ctx, 938, y - 4, 4.5, { fill: a, alpha: 0.35 + 0.65 * ap });
    D.text(ctx, k, 952, y, { size: 11.8, family: 'mono', weight: 700, color: '#f4f8fd', alpha: 0.35 + 0.65 * ap });
    D.text(ctx, d, 952, y + 17, { size: 10.4, family: 'body', color: 'rgba(214,228,246,0.66)', alpha: 0.35 + 0.65 * ap, maxWidth: 566 });
  });
}

// ===========================================================================
// SAHNE 3 — Ekranlama ve Topraklama
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Ekranlama ve Topraklama', 'Metal kutu alanı hapseder; ama her yarık ve delik bir kaçış kapısıdır. Uzun yarık anten olur, küçük delikler ise neredeyse görünmez.');
  const c = clock;

  // Sol üst: ekranlı bölüm — uzun yarık vs küçük delikler
  D.panel(ctx, 60, 200, 900, 490, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, 'EKRAN KUTUSU — YARIK vs KÜÇÜK DELİKLER', { color: '#0b0a1f', bg: '#a78bfa', size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.6 });
  // iki kutu yan yana
  const drawBox = (x, y, w, h, longSlot) => {
    D.roundRect(ctx, x, y, w, h, 12); ctx.fillStyle = 'rgba(30,42,58,0.85)'; ctx.fill(); ctx.strokeStyle = 'rgba(203,213,225,0.6)'; ctx.lineWidth = 2.4; ctx.stroke();
    D.text(ctx, 'EKRAN (metal kutu)', x + 14, y + 24, { size: 10, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.72)' });
    // iç devre
    P.chip(ctx, x + w * 0.5, y + h * 0.56, 62, 44, { color: longSlot ? '#fb7185' : a, label: 'RF', font: 10, pins: 4 });
    if (longSlot) {
      // uzun yarık (kapı)
      const sx = x + w - 62;
      ctx.fillStyle = '#04080e'; ctx.fillRect(sx, y + 34, 16, h - 62);
      ctx.strokeStyle = 'rgba(251,113,133,0.7)'; ctx.lineWidth = 1.4; ctx.strokeRect(sx, y + 34, 16, h - 62);
      // sızan dalgalar
      for (let i = 0; i < 5; i++) {
        const ph = mod(c * 0.5 + i / 5, 1);
        D.circle(ctx, sx + 8, y + 34 + (h - 62) / 2, 20 + ph * 90, { stroke: withAlpha('#fb7185', (1 - ph) * 0.15), lw: 1.5 });
      }
      for (let i = 0; i < 4; i++) {
        const ph = mod(c * 0.42 + i / 4, 1);
        const yy = y + 44 + i * ((h - 76) / 3);
        D.glowDot(ctx, sx + 8 + ph * 70, yy, 3.4, '#fb7185', 12, (1 - ph) * 0.95);
      }
      D.text(ctx, 'uzun yarık ≈ λ/2 → anten gibi ışır', x + 14, y + h - 14, { size: 10.5, family: 'mono', weight: 600, color: '#fb7185' });
    } else {
      // küçük yuvarlak delik matrisi
      for (let r = 0; r < 4; r++) for (let k = 0; k < 5; k++) {
        const hx = x + w - 86 + k * 14, hy = y + 44 + r * 14;
        D.circle(ctx, hx, hy, 4, { fill: '#04080e', stroke: 'rgba(163,230,53,0.55)', lw: 1 });
      }
      // zayıf sızıntı
      for (let i = 0; i < 2; i++) {
        const ph = mod(c * 0.35 + i / 2, 1);
        D.glowDot(ctx, x + w - 58 + ph * 28, y + 70 + i * 20, 2.2, a, 8, (1 - ph) * 0.5);
      }
      D.text(ctx, 'küçük yuvarlak delikler ≪ λ/20 → sızıntı yok', x + 14, y + h - 14, { size: 10.5, family: 'mono', weight: 600, color: a });
    }
  };
  drawBox(96, 264, 380, 290, true);
  drawBox(520, 264, 400, 290, false);
  // gelen dalga okları (soldan)
  for (let i = 0; i < 3; i++) P.flowArrow(ctx, 60 + i * 10, 300 + i * 90, 92 + i * 10, 300 + i * 90, c, { color: '#f472b6', lw: 2, alpha: 0.7, count: 1, dash: [4, 4], head: 7 });
  D.text(ctx, 'gelen EMI', 74, 250, { size: 10, family: 'mono', weight: 600, color: '#f472b6' });
  // ekran etkinliği ölçer
  D.panel(ctx, 96, 576, 824, 94, { fill: 'rgba(5,10,18,0.66)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
  D.text(ctx, 'EKRAN ETKİNLİĞİ (SE) [dB] = 20·log₁₀(E_gelen / E_geçen)', 116, 604, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(236,244,254,0.86)' });
  const seBar = (lb, val, max, col) => {
    const y = 634;
    D.text(ctx, lb, 116, y, { size: 10.5, family: 'mono', weight: 600, color: col });
    D.roundRect(ctx, 250, y - 10, 420, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    const w = clamp(val / max, 0.05, 1) * 420 * (0.78 + 0.22 * Math.sin(c * 1.4));
    D.roundRect(ctx, 250, y - 10, w, 12, 6); ctx.fillStyle = withAlpha(col, 0.88); ctx.fill();
    D.text(ctx, `${val} dB`, 888, y, { size: 12, family: 'mono', weight: 700, color: col, align: 'right' });
  };
  // iki satır tek bar yerine: yarık düşük SE, küçük delik yüksek SE
  D.text(ctx, 'yarıklı kutu: SE düşük (~12 dB)', 116, 640, { size: 10.5, family: 'mono', weight: 600, color: '#fb7185' });
  D.text(ctx, 'küçük delikli: SE yüksek (~42 dB)', 480, 640, { size: 10.5, family: 'mono', weight: 600, color: a });

  // Sağ: kurallar
  D.panel(ctx, 984, 200, 556, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'EKRANLAMA VE TOPRAKLAMA KURALLARI', 1006, 236, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 0.9 });
  const cards = [
    ['Açıklık boyutu', 'En uzun açıklık λ/20’nin çok altında kalmalı; havalandırma küçük yuvarlak deliklerle.', b],
    ['Ekran toprağı', 'Kutu kart toprağına kenar boyunca sık temas eder; dikiş via’ları akımı yönlendirir.', a],
    ['Yarık yönü', 'Yarık, yüksek frekanslı akım yoluna dik olacak şekilde yerleştirilir.', '#fbbf24'],
    ['Guard ring', 'Hassas düğüm çevresinde düşük empedanslı toprak halka; yüzey kaçağını keser.', '#a78bfa'],
    ['Kavite rezonansı', 'Düzlemler arası boşluk rezonans yapmasın diye dikiş via’ları ve uygun dielektrik.', '#f472b6'],
  ];
  cards.forEach(([k, d, col], i) => {
    const y = 258 + i * 82;
    const ap = ep(u, 0.06 + i * 0.06, 0.24 + i * 0.06);
    D.panel(ctx, 1006, y, 512, 70, { fill: D.mix('#08101c', col, 0.06), stroke: withAlpha(col, 0.3), r: 11, alpha: 0.3 + 0.7 * ap });
    D.roundRect(ctx, 1018, y + 14, 4, 42, 2); ctx.fillStyle = col; ctx.fill();
    D.text(ctx, k, 1032, y + 27, { size: 12.4, family: 'mono', weight: 700, color: col, alpha: 0.3 + 0.7 * ap });
    D.paragraph(ctx, d, 1032, y + 47, 470, { size: 10.8, color: 'rgba(218,232,248,0.74)', lh: 1.35, maxLines: 2, alpha: 0.3 + 0.65 * ap });
  });
}

// ===========================================================================
// SAHNE 4 — ESD ve Koruma
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('ESD ve Koruma', 'Statik boşalma nanosaatler içinde otuz amper mertebesinde akım üretir. TVS diyodu konnektörün hemen girişinde darbeyi toprağa boşaltır.');
  const c = clock;

  // Sol: koruma zinciri
  D.panel(ctx, 60, 200, 900, 250, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, 'ESD KORUMA ZİNCİRİ — KONNEKTÖRDEN YONGAYA', { color: '#ffe4e6', bg: 'rgba(251,113,133,0.2)', border: 'rgba(251,113,133,0.5)', size: 10.5, weight: 700, padX: 9, padY: 5, upper: true, ls: 0.6 });
  // hat
  const yL = 314;
  D.line(ctx, 120, yL, 850, yL, { color: '#f6b64e', lw: 5 });
  P.flowAlong(ctx, [[120, yL], [850, yL]], c, { count: 5, speed: 0.32, color: '#fff', size: 3.6 });
  // konnektör
  D.roundRect(ctx, 104, yL - 34, 76, 68, 8); ctx.fillStyle = '#0d1826'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.7); ctx.lineWidth = 2; ctx.stroke();
  D.text(ctx, 'USB-C', 142, yL + 4, { size: 11, family: 'mono', weight: 700, color: b, align: 'center' });
  // TVS
  const tvsX = 300;
  D.line(ctx, tvsX, yL, tvsX, yL + 40, { color: '#9fb4cc', lw: 2.4 });
  // diyot üçgeni + bar
  ctx.save(); ctx.fillStyle = '#fb7185'; ctx.beginPath(); ctx.moveTo(tvsX - 18, yL + 40); ctx.lineTo(tvsX + 18, yL + 40); ctx.lineTo(tvsX, yL + 64); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(tvsX - 20, yL + 66); ctx.lineTo(tvsX + 20, yL + 66); ctx.stroke(); ctx.restore();
  D.line(ctx, tvsX, yL + 66, tvsX, yL + 84, { color: '#9fb4cc', lw: 2.4 });
  D.circle(ctx, tvsX, yL + 90, 4, { fill: '#94a3b8' });
  D.text(ctx, 'TVS', tvsX + 30, yL + 46, { size: 12, family: 'mono', weight: 700, color: '#fb7185' });
  D.text(ctx, 'konnektörün hemen yanında', tvsX + 30, yL + 64, { size: 10.2, family: 'mono', weight: 600, color: '#fb7185' });
  // seri direnç
  D.roundRect(ctx, 470, yL - 15, 70, 30, 5); ctx.fillStyle = 'rgba(8,14,25,0.94)'; ctx.fill(); ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2.2; ctx.stroke();
  D.text(ctx, '22 Ω', 505, yL + 4, { size: 11, family: 'mono', weight: 700, color: '#fbbf24', align: 'center' });
  D.text(ctx, 'seri sınırlama', 505, yL - 26, { size: 10, family: 'mono', weight: 600, color: '#fbbf24', align: 'center' });
  // yonga
  P.chip(ctx, 760, yL, 150, 96, { color: a, label: 'IC', sub: 'ESD diyotları', pins: 5, font: 15, glow: 8 });
  // darbe animasyonu: konnektörden gelen kırmızı darbe TVS'te toprağa sapar
  const ph = mod(c * 0.55, 1);
  const px = lerp(142, 300, clamp(ph * 3, 0, 1));
  if (ph < 0.4) {
    D.glowDot(ctx, px, yL, 6, '#fb7185', 18, 1);
    D.circle(ctx, px, yL, 12 + 4 * Math.sin(c * 8), { stroke: withAlpha('#fb7185', 0.5), lw: 1.6 });
  } else {
    const k = clamp((ph - 0.4) / 0.25, 0, 1);
    D.glowDot(ctx, tvsX, yL + 20 + k * 66, 5, '#fb7185', 16, 1 - k * 0.6);
    D.glowDot(ctx, lerp(300, 470, k), yL, 3.2, '#fff', 10, 0.8 * (1 - k * 0.5));
  }
  D.text(ctx, 'darbe gerilimi kıstırılır, akım toprağa boşalır', 120, 436, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.66)' });

  // Sol alt: TVS yakın vs uzak
  D.panel(ctx, 60, 468, 900, 222, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.text(ctx, 'NEDEN KONNEKTÖRE YAKIN? — Bağlantı endüktansı kıstırma gerilimini yükseltir', 84, 500, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 0.5 });
  // iki mini yerleşim
  const drawPlace = (x, good) => {
    D.panel(ctx, x, 520, 400, 146, { fill: 'rgba(255,255,255,0.03)', stroke: good ? withAlpha(a, 0.38) : withAlpha('#fb7185', 0.4), r: 12 });
    D.text(ctx, good ? 'DOĞRU: TVS konnektör dibinde' : 'YANLIŞ: TVS uzakta, hat uzun', x + 14, 546, { size: 10.5, family: 'mono', weight: 700, color: good ? a : '#fb7185' });
    // konnektör ve IC
    D.roundRect(ctx, x + 18, 580, 46, 40, 5); ctx.fillStyle = '#0d1826'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.7); ctx.lineWidth = 1.6; ctx.stroke();
    D.text(ctx, 'J1', x + 41, 605, { size: 10, family: 'mono', weight: 700, color: b, align: 'center' });
    D.roundRect(ctx, x + 330, 580, 50, 40, 5); ctx.fillStyle = '#0d1826'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.7); ctx.lineWidth = 1.6; ctx.stroke();
    D.text(ctx, 'IC', x + 355, 605, { size: 10, family: 'mono', weight: 700, color: a, align: 'center' });
    // TVS konumu
    const tpos = good ? x + 96 : x + 286;
    D.line(ctx, x + 64, 600, x + 330, 600, { color: '#f6b64e', lw: 3 });
    D.circle(ctx, tpos, 600, 8, { fill: '#fb7185' });
    D.text(ctx, 'TVS', tpos, 582, { size: 9.5, family: 'mono', weight: 700, color: '#fb7185', align: 'center' });
    // uzun/kısa toprak yolu
    D.line(ctx, tpos, 608, tpos, 634, { color: '#fb7185', lw: 2.4 });
    D.text(ctx, good ? 'L ≈ 1 nH → ek gerilim ≈ 30 V' : 'L ≈ 10 nH → ek gerilim ≈ 300 V!', x + 14, 654, { size: 10.5, family: 'mono', weight: 600, color: good ? a : '#fb7185' });
  };
  drawPlace(84, true);
  drawPlace(508, false);

  // Sağ: IEC 61000-4-2 + koruma kartları
  D.panel(ctx, 984, 200, 556, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'IEC 61000-4-2 — ESD DARBESİ', 1006, 236, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1 });
  // darbe dalga formu
  P.scopeBox(ctx, 1006, 252, 512, 140, { label: null, accent: '#fb7185' });
  ctx.save(); ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.shadowColor = '#fb7185'; ctx.shadowBlur = 10;
  ctx.beginPath();
  for (let i = 0; i <= 200; i++) {
    const s = i / 200; const tt = s * 1.0; // 0..1 (ilk 100 ns görsel)
    const v = (tt < 0.02 ? tt / 0.02 : Math.exp(-(tt - 0.02) * 5.2)) * (1 + 0.12 * Math.sin(tt * 120));
    const X = 1026 + s * 472, Y = 372 - v * 92;
    if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
  }
  ctx.stroke(); ctx.restore();
  D.text(ctx, 'tepe ≈ 30 A', 1042, 286, { size: 10.5, family: 'mono', weight: 600, color: '#fb7185' });
  D.text(ctx, 'yükselme 0,7–1 ns · sönüm ~60 ns', 1042, 382, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.6)' });
  const facts = [
    ['Temas deşarjı', '+8 kV (tipik) · +4 kV / +8 kV / ±15 kV hava'],
    ['Deşarj ağı', '150 pF kondansatör + 330 Ω direnç'],
    ['Tepe akım', '8 kV temas → ~30 A'],
    ['Yükselme süresi', '0,7–1,0 ns'],
  ];
  facts.forEach(([k, v], i) => {
    const y = 420 + i * 30;
    D.text(ctx, k, 1008, y, { size: 11.5, family: 'body', color: 'rgba(214,228,246,0.66)' });
    D.text(ctx, v, 1518, y, { size: 11.4, family: 'mono', weight: 600, color: '#f4f8fd', align: 'right' });
    D.line(ctx, 1008, y + 10, 1518, y + 10, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });
  // koruma katmanları
  D.text(ctx, 'SAVUNMA KATMANLARI', 1008, 562, { size: 10.5, family: 'mono', weight: 700, color: a, ls: 0.9 });
  const layers = [
    ['1 · TVS diyot', 'Hızlı, yüksek akım: darbeyi toprağa boşaltır.', '#fb7185'],
    ['2 · Seri R / ferrit', 'Kalan akımı sınırlar; yonga içi diyotlara pay bırakır.', '#fbbf24'],
    ['3 · Konnektör + GND', 'Kalkan toprağı ve kısa TVS dönüşü parazitik L’yi düşürür.', a],
  ];
  layers.forEach(([k, d, col], i) => {
    const y = 582 + i * 34;
    D.circle(ctx, 1018, y - 4, 4.5, { fill: col });
    D.text(ctx, k, 1032, y, { size: 11, family: 'mono', weight: 700, color: col });
    D.text(ctx, d, 1188, y, { size: 10.3, family: 'body', color: 'rgba(218,232,248,0.76)', maxWidth: 332 });
  });
}

export function renderCh10(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
