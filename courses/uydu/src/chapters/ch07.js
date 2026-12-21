// Bölüm 07 — Yer İstasyonu ve Antenler (5 sahne)
import * as D from '../engine/draw.js';
import * as O from '../engine/orbit.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// --- s1 Parabol aynanın fiziği ----------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Parabol Aynanın Fiziği', 'Paraboloit gelen düzlem dalgayı odakta toplar; çap/dalga boyu kazancı, hüzme genişliğini belirler.');
  // Sol: büyük parabol kesiti
  const L = { x: 70, y: 186, w: 820, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.8)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'PARABOL YANSITICI KESİTİ · IŞIN İZLEME', L.x + 24, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const vx = L.x + 250, vy = L.y + 288, f = 54;
  const xOfY = (yy) => vx + (yy * yy) / (4 * f);
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i <= 80; i++) { const yy = lerp(-172, 172, i / 80); const xx = xOfY(yy); if (i === 0) ctx.moveTo(xx, vy + yy); else ctx.lineTo(xx, vy + yy); }
  for (let i = 80; i >= 0; i--) { const yy = lerp(-172, 172, i / 80); const xx = xOfY(yy) + 14; ctx.lineTo(xx, vy + yy); }
  ctx.closePath(); ctx.fillStyle = 'rgba(108,140,255,0.16)'; ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i <= 80; i++) { const yy = lerp(-172, 172, i / 80); const xx = xOfY(yy); if (i === 0) ctx.moveTo(xx, vy + yy); else ctx.lineTo(xx, vy + yy); }
  ctx.strokeStyle = a; ctx.lineWidth = 4; ctx.shadowColor = a; ctx.shadowBlur = 16; ctx.stroke();
  ctx.restore();
  const fx = vx + f, fy = vy;
  D.line(ctx, vx, fy, fx, fy, { color: 'rgba(255,255,255,0.3)', lw: 1.3, dash: [4, 4] });
  D.text(ctx, 'f', (vx + fx) / 2, fy - 12, { size: 12.6, family: 'mono', weight: 600, color: '#f4f8fd', align: 'center' });
  D.roundRect(ctx, fx - 10, fy - 16, 20, 32, 6); ctx.fillStyle = '#f6b64e'; ctx.fill();
  D.text(ctx, 'besleme / LNB', fx, fy + 42, { size: 10.6, family: 'mono', weight: 600, color: '#f6b64e', align: 'center' });
  // Gelen ışınlar
  const rayYs = [-136, -92, -48, 0, 48, 92, 136];
  rayYs.forEach((yy, i) => {
    const sx = L.x + L.w - 26, sy = vy + yy;
    const hitX = xOfY(yy) + 2, hitY = vy + yy;
    const ph = mod(t * 0.34 + i * 0.075, 1);
    D.line(ctx, sx, sy, hitX, hitY, { color: withAlpha(b, 0.26), lw: 1.4, dash: [6, 7] });
    D.line(ctx, hitX, hitY, fx, fy, { color: withAlpha('#f6b64e', 0.32), lw: 1.4 });
    const seg = ph < 0.6 ? lerp(sx, hitX, ph / 0.6) : lerp(hitX, fx, (ph - 0.6) / 0.4);
    const py = ph < 0.6 ? sy : lerp(hitY, fy, (ph - 0.6) / 0.4);
    D.glowDot(ctx, seg, py, 3.4, ph < 0.6 ? b : '#f6b64e', 10, 0.9);
  });
  // D ve f/D
  D.arrow(ctx, L.x + 618, vy - 172, L.x + 618, vy + 172, { color: 'rgba(234,244,255,0.62)', lw: 1.6, head: 8, double: true });
  D.tag(ctx, L.x + 618, vy - 192, 'D = 2,4 m', { color: '#07101a', bg: '#e9f2ff', size: 10.6, weight: 700, upper: false, align: 'center' });
  D.text(ctx, 'yüzey hassasiyeti ≪ λ', L.x + 24, L.y + 500, { size: 11.4, family: 'mono', weight: 600, color: b });
  D.text(ctx, 'Ka bandında λ ≈ 1 cm → milimetre mertebesi yüzey ve hizalama gerekir', L.x + 24, L.y + 524, { size: 10.8, family: 'mono', color: 'rgba(206,222,244,0.62)' });
  D.tag(ctx, L.x + 600, vy + 206, 'f / D oranı: besleme düzeni + yan loblar', { color: 'rgba(232,242,254,0.8)', bg: 'rgba(8,13,24,0.85)', border: 'rgba(255,255,255,0.16)', size: 9.8, upper: false, align: 'center' });

  // Sağ üst: DSN fotoğrafı
  const ph = { x: 920, y: 186, w: 620, h: 272 };
  D.panel(ctx, ph.x, ph.y, ph.w, ph.h, { fill: 'rgba(6,11,22,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.photoCard(ctx, 'img/history/dsn.webp', ph.x + 12, ph.y + 12, ph.w - 24, 214, {
    r: 12, accent: a, stroke: withAlpha(b, 0.35), alignY: 0.45, t, kenBurns: 0.055,
    badge: 'DSN · GOLDSTONE', caption: 'Derin Uzay Ağzı 70 m sınıfı çanaklar · NASA/JPL', shadow: false,
  });
  D.text(ctx, 'Foto: NASA · Goldstone Deep Space Communications Complex · Public domain, Wikimedia Commons', ph.x + 16, ph.y + 252, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.52)' });

  // Sağ alt: formüller
  const P = { x: 920, y: 478, w: 620, h: 254 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: withAlpha(a, 0.28), r: 18 });
  D.text(ctx, 'KAZANÇ · HÜZME · ÇÖZÜNÜRLÜK', P.x + 24, P.y + 32, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.1 });
  D.text(ctx, 'G = η · ( π D / λ )²', P.x + 24, P.y + 78, { size: 30, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.4 });
  D.text(ctx, 'θ₃dB ≈ 70° · λ / D', P.x + 24, P.y + 124, { size: 21, family: 'mono', weight: 600, color: b });
  const lines = [
    '12 GHz: λ = 2,50 cm · D = 2,4 m · η = 0,65',
    'πD/λ = 301,9 → G = 59 241 ≈ 47,7 dBi',
    'θ₃dB ≈ 70° × 0,02498 / 2,4 = 0,73°',
  ];
  lines.forEach((l, i) => D.text(ctx, l, P.x + 24, P.y + 164 + i * 26, { size: 12.2, family: 'mono', color: 'rgba(226,238,252,0.82)' }));
}

// --- s2 LNB, BUC, G/T -------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('LNB, BUC ve G/T: Alıcıyı Sessizleştirmek', 'LNB sinyali L bandına indirir, BUC yukarı frekansa çıkarır; G/T sessiz alıcının başarısıdır.');
  // Sol: uydu çanağı fotoğrafı
  const ph = { x: 70, y: 186, w: 430, h: 546 };
  D.panel(ctx, ph.x, ph.y, ph.w, ph.h, { fill: 'rgba(6,11,22,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.photoCard(ctx, 'img/history/dish.webp', ph.x + 12, ph.y + 12, ph.w - 24, 400, {
    r: 14, accent: b, stroke: withAlpha(b, 0.35), alignY: 0.45, t, kenBurns: 0.06,
    badge: 'UYDU TV ÇANAĞI + LNB', caption: 'Uydu yayın çanağı ve odağındaki LNB', shadow: false,
  });
  D.text(ctx, 'Foto: Unuplusunu · CC0, Wikimedia Commons', ph.x + 16, ph.y + 438, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  D.paragraph(ctx, 'Çanak odağında LNB oturur: gelen zayıf Ku bandı sinyali birkaç dB gürültüyle yükseltilir ve L bandına indirilir. LNB çanağa yakın olmalıdır ki kablo kaybı gürültüyü büyütmesin.', ph.x + 16, ph.y + 466, ph.w - 32, { size: 12, weight: 500, color: 'rgba(218,230,247,0.78)', lh: 1.5, maxLines: 4 });

  // Sağ üst: aşağı/yukarı zincir
  const T = { x: 526, y: 186, w: 1014, h: 286 };
  D.panel(ctx, T.x, T.y, T.w, T.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 20 });
  D.text(ctx, 'FREKANS DÖNÜŞTÜRME: AŞAĞI YÖN (LNB) VE YUKARI YÖN (BUC)', T.x + 24, T.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const row = (y, label, boxData, col) => {
    D.text(ctx, label, T.x + 24, y - 20, { size: 10, family: 'mono', weight: 700, color: col, ls: 0.8 });
    boxData.forEach((bk, i) => {
      const x = T.x + 24 + i * 246;
      D.panel(ctx, x, y, 210, 72, { fill: 'rgba(10,18,32,0.92)', stroke: withAlpha(col, 0.38), r: 12 });
      D.text(ctx, bk.t, x + 14, y + 24, { size: 12.4, family: 'mono', weight: 700, color: col });
      D.text(ctx, bk.s, x + 14, y + 46, { size: 10.4, family: 'mono', color: 'rgba(226,238,252,0.78)' });
      D.text(ctx, bk.f, x + 14, y + 62, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.55)' });
      if (i < boxData.length - 1) D.arrow(ctx, x + 214, y + 36, x + 242, y + 36, { color: withAlpha(col, 0.65), lw: 2, head: 7 });
    });
  };
  row(T.y + 82, 'AŞAĞI YÖN · uydu → yer', [
    { t: 'ÇANAK', s: '12,2 GHz zayıf sinyal', f: 'Ku bandı' },
    { t: 'LNB', s: '12,2 → 1,45 GHz', f: 'T_LNB ≈ 60 K' },
    { t: 'KOAKSİYEL', s: 'L bandı · düşük kayıp', f: '950–2150 MHz' },
    { t: 'MODEM', s: 'demodülasyon + FEC', f: 'sayısal veri' },
  ], b);
  row(T.y + 200, 'YUKARI YÖN · yer → uydu', [
    { t: 'MODEM', s: 'modülasyon + FEC', f: 'L bandı çıkış' },
    { t: 'BUC', s: '1,4 → 14,0 GHz', f: 'yükselteç + karıştırıcı' },
    { t: 'DALGA KILAVUZU', s: 'düşük kayıplı taşıma', f: 'WR-75 / WR-62' },
    { t: 'BESLEME', s: 'çanağa ışıma', f: '14 GHz uplink' },
  ], '#f6b64e');
  // Hareketli sinyal noktaları
  for (let i = 0; i < 5; i++) {
    const ph2 = mod(t * 0.4 + i / 5, 1);
    D.glowDot(ctx, T.x + 40 + ph2 * (T.w - 180), T.y + 82 + 36, 3, b, 10, 0.8 * Math.sin(ph2 * Math.PI));
  }
  for (let i = 0; i < 5; i++) {
    const ph2 = mod(t * 0.4 + i / 5, 1);
    D.glowDot(ctx, T.x + 40 + (1 - ph2) * (T.w - 180), T.y + 200 + 36, 3, '#ffb454', 10, 0.8 * Math.sin(ph2 * Math.PI));
  }

  // Sağ alt: G/T hesabı
  const B = { x: 526, y: 492, w: 1014, h: 240 };
  D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 20 });
  D.text(ctx, 'G/T = G_anten − 10log₁₀(T_sistem)', B.x + 24, B.y + 32, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.1 });
  D.text(ctx, 'T_sistem = T_ant + T_LNB + (L − 1)·290 K + …', B.x + 24, B.y + 68, { size: 19, family: 'display', weight: 600, color: '#f7f9fd' });
  const parts = [
    { l: 'Anten gürültüsü', v: 40, c: '#8fb4ff' },
    { l: 'LNB gürültüsü', v: 60, c: '#5ad7e8' },
    { l: '0,5 dB kablo kaybı', v: 35, c: '#f6b64e' },
  ];
  const total = 135;
  let acc = 0;
  const bx = B.x + 28, by = B.y + 100, bw = B.w - 350;
  D.text(ctx, 'SİSTEM GÜRÜLTÜ SICAKLIĞI (K) · toplam 135 K', bx, by - 4, { size: 9.8, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.58)', ls: 0.6 });
  parts.forEach((p, i) => {
    const wPx = (p.v / 180) * bw;
    D.roundRect(ctx, bx + acc, by + 12, wPx - 3, 22, 5); ctx.fillStyle = withAlpha(p.c, 0.78); ctx.fill();
    D.text(ctx, `${p.v} K`, bx + acc + 8, by + 28, { size: 10.4, family: 'mono', weight: 700, color: '#07101a' });
    acc += wPx;
  });
  parts.forEach((p, i) => {
    D.circle(ctx, bx + 10 + i * 186, by + 58, 4.5, { fill: p.c });
    D.text(ctx, `${p.l} · ${p.v} K`, bx + 20 + i * 186, by + 62, { size: 10.6, family: 'mono', color: 'rgba(226,238,252,0.8)' });
  });
  D.text(ctx, '10log₁₀(135) = 21,3 dB/K → G/T = 47,7 − 21,3 = 26,4 dB/K', bx, by + 98, { size: 13.5, family: 'mono', weight: 600, color: b });
  D.text(ctx, 'Kablo kaybı 0,5 → 1,5 dB olursa: ek +84 K, G/T ≈ 24,3 dB/K (−2,1 dB)', bx, by + 124, { size: 10.8, family: 'mono', color: 'rgba(255,180,150,0.82)' });
  // sağ özet kutusu
  D.panel(ctx, B.x + B.w - 290, B.y + 58, 266, 156, { fill: 'rgba(90,215,232,0.06)', stroke: withAlpha(b, 0.28), r: 14 });
  D.text(ctx, 'NEDEN ÖNEMLİ?', B.x + B.w - 272, B.y + 86, { size: 9.6, family: 'mono', weight: 600, color: b, ls: 0.8 });
  D.paragraph(ctx, 'LNB’den önce gelen her 0,1 dB kayıp sisteme yaklaşık 7 K ekler. Bu yüzden LNB çanağın odağında, kısa ve kaliteli kablo ile bağlanır.', B.x + B.w - 272, B.y + 110, 230, { size: 11.2, weight: 500, color: 'rgba(220,232,247,0.8)', lh: 1.48, maxLines: 5 });
}

// --- s3 RF zinciri ----------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('RF Zinciri: Modemden Çanağa', 'Aşağı yön: çanak → LNB → koaksiyel → modem. Yukarı yön: modem → BUC → dalga kılavuzu → besleme.');
  const P = { x: 70, y: 186, w: 1470, h: 546 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(5,10,20,0.8)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'YER İSTASYONU RF ZİNCİRİ · İKİ YÖNLÜ', P.x + 24, P.y + 30, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.2 });

  // Aşağı yön (üst sıra, sağdan sola değil: çanak solda → modem sağda)
  const down = [
    { x: 120, t: 'ÇANAK', s: 'Rx 12,2 GHz', f: '≈ −130 dBm', c: '#8fb4ff' },
    { x: 454, t: 'LNB', s: '→ 1,45 GHz', f: 'G ≈ 55 dB · NF 0,8 dB', c: '#5ad7e8' },
    { x: 788, t: 'KOAKSİYEL', s: 'L bandı', f: 'kayıp 0,5 dB', c: '#a78bfa' },
    { x: 1122, t: 'MODEM', s: 'ADC + demod + FEC', f: 'veri çıkışı', c: '#6ee7a8' },
  ];
  down.forEach((bk, i) => {
    D.panel(ctx, bk.x, P.y + 76, 286, 110, { fill: 'rgba(10,18,32,0.92)', stroke: withAlpha(bk.c, 0.42), r: 14 });
    D.text(ctx, `AŞAĞI · ${bk.t}`, bk.x + 16, P.y + 102, { size: 11.4, family: 'mono', weight: 700, color: bk.c });
    D.text(ctx, bk.s, bk.x + 16, P.y + 132, { size: 15, family: 'display', weight: 600, color: '#f5f9fe' });
    D.text(ctx, bk.f, bk.x + 16, P.y + 158, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.6)' });
    if (i < down.length - 1) {
      D.arrow(ctx, bk.x + 290, P.y + 130, down[i + 1].x - 4, P.y + 130, { color: withAlpha(bk.c, 0.6), lw: 2.2, head: 8 });
      for (let k = 0; k < 2; k++) { const ph = mod(t * 0.5 + k * 0.5 + i * 0.2, 1); D.glowDot(ctx, lerp(bk.x + 292, down[i + 1].x - 4, ph), P.y + 130, 3.2, bk.c, 10, Math.min(1, ph * 6, (1 - ph) * 6)); }
    }
  });
  // Yukarı yön (alt sıra, sağdan sola: modem → BUC → dalga kılavuzu → besleme)
  const up = [
    { x: 1122, t: 'MODEM', s: 'modülasyon · L bandı', f: '1 400 MHz · ≈ −5 dBm', c: '#6ee7a8' },
    { x: 788, t: 'BUC', s: '→ 14,0 GHz', f: 'P_out ≈ +27 dBm', c: '#f6b64e' },
    { x: 454, t: 'DALGA KILAVUZU', s: 'WR-75', f: 'kayıp 0,4 dB', c: '#a78bfa' },
    { x: 120, t: 'BESLEME', s: 'çanağa ışıma', f: '14 GHz uplink', c: '#ff9b6a' },
  ];
  up.forEach((bk, i) => {
    D.panel(ctx, bk.x, P.y + 268, 286, 110, { fill: 'rgba(10,18,32,0.92)', stroke: withAlpha(bk.c, 0.42), r: 14 });
    D.text(ctx, `YUKARI · ${bk.t}`, bk.x + 16, P.y + 294, { size: 11.4, family: 'mono', weight: 700, color: bk.c });
    D.text(ctx, bk.s, bk.x + 16, P.y + 324, { size: 15, family: 'display', weight: 600, color: '#f5f9fe' });
    D.text(ctx, bk.f, bk.x + 16, P.y + 350, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.6)' });
    if (i < up.length - 1) {
      D.arrow(ctx, bk.x - 4, P.y + 322, up[i + 1].x + 290, P.y + 322, { color: withAlpha(bk.c, 0.6), lw: 2.2, head: 8 });
      for (let k = 0; k < 2; k++) { const ph = mod(t * 0.5 + k * 0.5 + i * 0.2, 1); D.glowDot(ctx, lerp(bk.x - 4, up[i + 1].x + 290, ph), P.y + 322, 3.2, bk.c, 10, Math.min(1, ph * 6, (1 - ph) * 6)); }
    }
  });
  // Çanak ↔ besleme bağlantısı
  D.line(ctx, P.x + 120 + 143, P.y + 188, P.x + 120 + 143, P.y + 266, { color: withAlpha('#e9f2ff', 0.35), lw: 2, dash: [5, 5] });
  D.text(ctx, 'aynı çanak · aynı besleme (diplexer ile H/V ayrımı)', P.x + 143 + 14, P.y + 236, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.55)' });

  // Alt bilgi şeritleri
  const notes = [
    { t: 'POLARİZASYON', s: 'H / V (veya dairesel): uydu ve yer istasyonu aynı polarizasyonda olmalı; çapraz polarizasyon izolasyonu ~20–30 dB.', c: b },
    { t: 'KAYIP BÜTÇESİ', s: 'LNB öncesi 0,5 dB kablo = ~35 K ek gürültü. Bu yüzden LNB antene, BUC da beslemeye mümkün olduğunca yakındır.', c: '#f6b64e' },
    { t: 'ÖLÇÜM', s: 'Spektrum analizörü / SDR: taşıyıcı seviyesi, C/N₀, BER ve Doppler izi sahada kalibrasyon için kullanılır.', c: '#6ee7a8' },
  ];
  notes.forEach((n, i) => {
    const x = P.x + 100 + i * 460, y = P.y + 414;
    D.panel(ctx, x, y, 432, 108, { fill: 'rgba(255,255,255,0.028)', stroke: withAlpha(n.c, 0.2), r: 12 });
    D.text(ctx, n.t, x + 16, y + 26, { size: 10.2, family: 'mono', weight: 700, color: n.c, ls: 0.8 });
    D.paragraph(ctx, n.s, x + 16, y + 48, 400, { size: 11.4, weight: 500, color: 'rgba(216,230,247,0.78)', lh: 1.45, maxLines: 3 });
  });
}

// --- s4 Takip ---------------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Takip: Azimut, Elevasyon ve Kutup Koordinatları', 'Geçişte çanak azimut–elevasyon tablosunu izler; AOS’tan TCA’ya, oradan LOS’a.');
  const alt = 550, elMax = 62;
  // Geçiş penceresi: elevasyon 0° olduğu t değerlerini tara
  let tA = -1400, tB = 1400;
  for (let i = 0; i < 900; i++) {
    const tau = -2200 + i * 5;
    const st = O.passState(tau, alt, elMax);
    if (st.el >= 0) { tA = tau; break; }
  }
  for (let i = 899; i >= 0; i--) {
    const tau = -2200 + i * 5;
    const st = O.passState(tau, alt, elMax);
    if (st.el >= 0) { tB = tau; break; }
  }
  // Sol: kutup diyagramı
  const L = { x: 70, y: 186, w: 720, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'GÖKYÜZÜ KUTUP DİYAGRAMI · AZİMUT / ELEVASYON', L.x + 24, L.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const cx = L.x + 360, cy = L.y + 274, Rmax = 188;
  const polar = (el, az) => { const r = ((90 - el) / 90) * Rmax; const azr = az * Math.PI / 180; return [cx + Math.sin(azr) * r, cy - Math.cos(azr) * r]; };
  [0, 30, 60].forEach((el) => {
    const r = ((90 - el) / 90) * Rmax;
    D.circle(ctx, cx, cy, r, { stroke: el === 0 ? 'rgba(226,238,252,0.4)' : 'rgba(255,255,255,0.1)', lw: el === 0 ? 1.8 : 1 });
    D.text(ctx, `${el}°`, cx + 6, cy - r - 6, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.5)' });
  });
  ['K', 'D', 'G', 'B'].forEach((dir, i) => {
    const ang = i * Math.PI / 2;
    D.line(ctx, cx, cy, cx + Math.sin(ang) * Rmax, cy - Math.cos(ang) * Rmax, { color: 'rgba(255,255,255,0.1)', lw: 1 });
    D.text(ctx, dir, cx + Math.sin(ang) * (Rmax + 18), cy - Math.cos(ang) * (Rmax + 18) + 4, { size: 11.5, family: 'mono', weight: 700, color: 'rgba(230,240,252,0.7)', align: 'center' });
  });
  // Geçiş yayı
  const arcPts = [];
  for (let i = 0; i <= 120; i++) {
    const tau = lerp(tA, tB, i / 120);
    const st = O.passState(tau, alt, elMax);
    if (st.el >= 0) arcPts.push(polar(st.el, st.az));
  }
  if (arcPts.length > 2) D.polygon(ctx, arcPts, { fill: null, closed: false, stroke: withAlpha(a, 0.85), lw: 3 });
  // AOS / TCA / LOS
  const stA = O.passState(tA, alt, elMax), stT = O.passState(0, alt, elMax), stB = O.passState(tB, alt, elMax);
  [[stA, 'AOS'], [stT, 'TCA'], [stB, 'LOS']].forEach(([st, l]) => {
    const [px, py] = polar(Math.max(0, st.el), st.az);
    D.circle(ctx, px, py, 6, { fill: l === 'TCA' ? '#6ee7a8' : b, stroke: '#07101a', lw: 1.6 });
    D.text(ctx, l, px + (l === 'LOS' ? -12 : 12), py + (l === 'TCA' ? -14 : 4), { size: 10.6, family: 'mono', weight: 700, color: l === 'TCA' ? '#6ee7a8' : b, align: l === 'LOS' ? 'right' : 'left' });
  });
  // Canlı uydu
  const tauNow = lerp(tA, tB, mod(t / 10, 1));
  const stNow = O.passState(tauNow, alt, elMax);
  const [sx, sy] = polar(Math.max(0, stNow.el), stNow.az);
  O.drawSat(ctx, sx, sy, 0.5, { color: '#fff', color2: b, rot: 0.4, t, glow: true });
  // Çanak yönü oku
  D.line(ctx, cx, cy, sx, sy, { color: withAlpha('#f6b64e', 0.55), lw: 1.8, dash: [4, 4] });
  O.drawDish(ctx, cx, cy + 6, 0.85, { color: '#f6b64e', color2: b, rot: -0.4 });
  D.text(ctx, `az ${stNow.az.toFixed(0)}° · el ${stNow.el.toFixed(1)}°`, sx, sy - 26, { size: 10.4, family: 'mono', weight: 600, color: '#f6f9fd', align: 'center' });
  D.text(ctx, `geçiş süresi ≈ ${((tB - tA) / 60).toFixed(1)} dk · azami elevasyon ${elMax}°`, L.x + 24, L.y + 512, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.62)' });

  // Sağ: elevasyon-zaman ve canlı değerler
  const P = { x: 820, y: 178, w: 720, h: 562 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 22, shadow: true });
  D.text(ctx, 'GEÇİŞ PROFİLİ · ELEVASYON (t)', P.x + 26, P.y + 34, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const gx = P.x + 70, gy = P.y + 64, gw = P.w - 108, gh = 190;
  D.panel(ctx, gx - 40, gy - 14, gw + 56, gh + 52, { fill: 'rgba(4,8,16,0.5)', stroke: 'rgba(255,255,255,0.06)', r: 14 });
  [0, 20, 40, 60, 80].forEach((el) => {
    const yy = gy + gh - (el / 80) * gh;
    D.line(ctx, gx, yy, gx + gw, yy, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    D.text(ctx, `${el}°`, gx - 8, yy, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.46)', align: 'right', baseline: 'middle' });
  });
  const xOfTau = (tau) => gx + ((tau - tA) / (tB - tA)) * gw;
  const ptsEl = [];
  for (let i = 0; i <= 120; i++) { const tau = lerp(tA, tB, i / 120); const st = O.passState(tau, alt, elMax); ptsEl.push([xOfTau(tau), gy + gh - (Math.max(0, st.el) / 80) * gh]); }
  D.polygon(ctx, ptsEl, { fill: null, closed: false, stroke: b, lw: 2.8 });
  // TCA dikey çizgi
  const tcaX = xOfTau(0);
  D.line(ctx, tcaX, gy, tcaX, gy + gh, { color: withAlpha('#6ee7a8', 0.5), lw: 1.3, dash: [4, 5] });
  D.text(ctx, 'TCA', tcaX, gy + 14, { size: 10, family: 'mono', weight: 700, color: '#6ee7a8', align: 'center' });
  D.text(ctx, `AOS ${(tA / 60).toFixed(1)} dk`, gx, gy + gh + 20, { size: 9.8, family: 'mono', color: b });
  D.text(ctx, `LOS ${(tB / 60).toFixed(1)} dk`, gx + gw, gy + gh + 20, { size: 9.8, family: 'mono', color: b, align: 'right' });
  // canlı imleç
  const nx = xOfTau(tauNow), ny = gy + gh - (Math.max(0, stNow.el) / 80) * gh;
  D.line(ctx, nx, gy, nx, gy + gh, { color: 'rgba(255,255,255,0.18)', lw: 1 });
  D.glowDot(ctx, nx, ny, 4.6, a, 12, 1);

  // Sayısal okumalar
  const rttLbl = 'menzil';
  const stats = [
    ['Azimut', `${stNow.az.toFixed(1)}°`],
    ['Elevasyon', `${stNow.el.toFixed(1)}°`],
    ['Eğik menzil ρ', `${stNow.rho.toFixed(0)} km`],
    ['Radyal hız v_r', `${stNow.vr >= 0 ? '+' : ''}${stNow.vr.toFixed(2)} km/s`],
    ['Doppler @437 MHz', `${(-stNow.vr / O.C_LIGHT * 437e6 / 1000).toFixed(1)} kHz`],
    ['Doppler @12 GHz', `${(-stNow.vr / O.C_LIGHT * 12e9 / 1000).toFixed(0)} kHz`],
  ];
  stats.forEach((s, i) => {
    const xx = P.x + 26 + (i % 3) * 226, yy = P.y + 344 + Math.floor(i / 3) * 66;
    D.panel(ctx, xx, yy, 210, 54, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.07)', r: 10 });
    D.text(ctx, s[0], xx + 12, yy + 18, { size: 9.4, family: 'mono', color: 'rgba(202,220,244,0.55)', ls: 0.4 });
    D.text(ctx, s[1], xx + 12, yy + 42, { size: 17, family: 'display', weight: 600, color: '#f5f9fe', ls: -0.3 });
  });
  D.text(ctx, 'TLE’den hesaplanan az/el tablosu sürücüye akar; kapalı çevrim takip sapmayı düzeltir.', P.x + 26, P.y + 516, { size: 10.8, family: 'mono', color: 'rgba(206,222,244,0.6)' });
  D.text(ctx, 'Sürücü hız sınırı: zenit geçişlerinde yüksek açısal hız gerekir.', P.x + 26, P.y + 538, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.5)' });
}

// --- s5 SDR alıcı -----------------------------------------------------------
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('SDR Alıcı: Sinyali Yazılıma İndirmek', 'LNB → ADC → yazılım: filtre, Doppler ön-düzeltmesi, demodülasyon ve çözme artık kodda.');
  // Sol panel: zincir
  const L = { x: 70, y: 186, w: 500, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.82)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'SDR ALICI ZİNCİRİ', L.x + 24, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const blocks = [
    { t: 'ANTEN + LNB', s: '12,2 GHz → 1,45 GHz', c: '#8fb4ff' },
    { t: 'SDR (ADC)', s: '2,4 MS/s · 16 bit I/Q örnek', c: '#5ad7e8' },
    { t: 'SAYISAL AŞAĞI DÖNÜŞTÜRME', s: 'kanal filtresi + kazanç', c: '#6c8cff' },
    { t: 'DOPPLER + DEMOD', s: 'ön-düzeltme · BPSK/QPSK', c: '#6ee7a8' },
    { t: 'ÇERÇEVE ÇÖZÜCÜ', s: 'CRC · telemetri paketleri', c: '#f6b64e' },
  ];
  blocks.forEach((bk, i) => {
    const y = L.y + 56 + i * 92;
    D.panel(ctx, L.x + 24, y, L.w - 48, 74, { fill: 'rgba(10,18,32,0.92)', stroke: withAlpha(bk.c, 0.4), r: 13 });
    D.text(ctx, bk.t, L.x + 42, y + 28, { size: 12.6, family: 'mono', weight: 700, color: bk.c });
    D.text(ctx, bk.s, L.x + 42, y + 52, { size: 11.4, family: 'mono', color: 'rgba(226,238,252,0.82)' });
    if (i < blocks.length - 1) D.arrow(ctx, L.x + L.w / 2, y + 76, L.x + L.w / 2, y + 90, { color: withAlpha(bk.c, 0.55), lw: 1.8, head: 6 });
    for (let k = 0; k < 2; k++) { const ph = mod(t * 0.6 + k * 0.5 + i * 0.15, 1); D.glowDot(ctx, L.x + L.w / 2, y + 76 + ph * 14, 2.8, bk.c, 8, 0.8); }
  });
  D.text(ctx, 'Örnekleme: 2,4 MS/s → 2 MHz bant · L bandı içinde kanal seçimi yazılımda', L.x + 24, L.y + 520, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.58)' });

  // Sağ panel: waterfall
  const P = { x: 596, y: 178, w: 944, h: 562 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(5,10,20,0.86)', stroke: 'rgba(255,255,255,0.1)', r: 22, shadow: true });
  D.text(ctx, 'SPEKTRUM ŞELALESİ · DOPPLER İZİ', P.x + 26, P.y + 32, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  // FFT üstte
  const gx = P.x + 48, gy = P.y + 62, gw = P.w - 96, fftH = 86;
  D.panel(ctx, gx - 12, gy - 10, gw + 24, fftH + 22, { fill: 'rgba(4,8,16,0.66)', stroke: 'rgba(255,255,255,0.07)', r: 10 });
  // Spektrum eğrisi (zamanla kayan tepe)
  const peakPos = 0.5 + 0.22 * Math.sin(t * 0.35);
  const bins = 140;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(gx, gy + fftH);
  for (let i = 0; i <= bins; i++) {
    const uu = i / bins;
    const noise = 10 + 14 * rand(i * 3.7 + Math.floor(t * 6) * 0.13);
    const peak = 54 * Math.exp(-Math.pow((uu - peakPos) / 0.022, 2));
    const x = gx + uu * gw, y = gy + fftH - (noise + peak);
    ctx.lineTo(x, y);
  }
  ctx.lineTo(gx + gw, gy + fftH); ctx.closePath();
  ctx.fillStyle = withAlpha(b, 0.26); ctx.fill();
  ctx.strokeStyle = b; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.restore();
  D.text(ctx, 'FFT · anlık güç', gx, gy + 4, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  D.text(ctx, `tepe: ${(1450 + (peakPos - 0.5) * 20).toFixed(2)} MHz`, gx + gw, gy + 4, { size: 9.8, family: 'mono', weight: 600, color: b, align: 'right' });

  // Şelale
  const wy = gy + fftH + 24, wh = 300;
  ctx.save();
  ctx.beginPath(); ctx.roundRect(gx, wy, gw, wh, 10); ctx.clip();
  ctx.fillStyle = '#030812'; ctx.fillRect(gx, wy, gw, wh);
  // arka plan gürültüsü + S izi (zaman aşağı akar)
  const cols = 110, rows = 54;
  for (let r = 0; r < rows; r++) {
    const rowT = t * 0.24 - r * 0.06;
    // S-eğrisi: yaklaşırken +, TCA 0, uzaklaşırken −
    const s = Math.tanh(rowT * 0.6);
    const trace = 0.5 - s * 0.23;
    for (let c = 0; c < cols; c++) {
      const uu = c / (cols - 1);
      const d = uu - trace;
      const sig = Math.exp(-(d * d) / 0.0005) * (0.9 - 0.25 * Math.abs(s));
      const noise = 0.1 * rand(r * 7.3 + c * 1.9);
      const val = clamp(sig + noise * 0.35, 0, 1);
      if (val > 0.12) {
        const alpha = clamp((val - 0.1) * 1.1, 0, 1);
        const col = sig > 0.35 ? `rgba(90,215,232,${alpha})` : `rgba(108,140,255,${alpha * 0.8})`;
        ctx.fillStyle = col;
        ctx.fillRect(gx + (c / cols) * gw, wy + (r / rows) * wh, gw / cols + 1, wh / rows + 1);
      }
    }
  }
  // ince tarama çizgisi
  const scanY = wy + mod(t * 60, wh);
  ctx.fillStyle = 'rgba(255,255,255,0.055)'; ctx.fillRect(gx, scanY, gw, 2);
  // ızgara ve kenar etiketleri
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1;
  for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(gx + (gw * k) / 4, wy); ctx.lineTo(gx + (gw * k) / 4, wy + wh); ctx.stroke(); }
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.roundRect(gx, wy, gw, wh, 10); ctx.stroke();
  ['−1 MHz', '−0,5', '0', '+0,5', '+1 MHz'].forEach((l, i) => D.text(ctx, l, gx + (gw * i) / 4, wy + wh + 22, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'center' }));
  D.text(ctx, 'merkez 1 450 MHz · span 2 MHz', gx, wy - 10, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  D.text(ctx, 'zaman ↓', gx - 30, wy + wh / 2, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.45)', align: 'center' });

  // Alt okumalar
  const cards = [
    ['MERKEZ FREKANS', '1 450 MHz', 'L bandı IF'],
    ['ÖRNEKLEME', '2,4 MS/s', '16 bit I/Q'],
    ['DOPPLER @437 MHz', '±11,1 kHz', 'UHF kurtarma'],
    ['DOPPLER @12 GHz', '±304 kHz', 'Ku aşağı yön'],
  ];
  cards.forEach((c, i) => {
    const xx = P.x + 26 + i * 226, yy = P.y + 478;
    D.panel(ctx, xx, yy, 212, 60, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.07)', r: 10 });
    D.text(ctx, c[0], xx + 12, yy + 18, { size: 8.8, family: 'mono', color: 'rgba(202,220,244,0.55)', ls: 0.4 });
    D.text(ctx, c[1], xx + 12, yy + 40, { size: 17, family: 'display', weight: 600, color: '#f5f9fe' });
    D.text(ctx, c[2], xx + 200, yy + 42, { size: 9, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right' });
  });
}

export function renderCh07(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
