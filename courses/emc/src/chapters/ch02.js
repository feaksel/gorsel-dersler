// Bölüm 02 — Emisyon Ölçümü ve Standartlar (4 sahne)
import * as D from '../engine/draw.js';
import * as H from './helpers.js';

const { clamp, lerp, withAlpha, mod, TAU, C } = H;

// ---------------------------------------------------------------------------
// Sahne 1 — Kural Kitabı
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Kural Kitabı: CISPR, EN 55032, FCC', 'Emisyon ölçümü bir standardın tarif ettiği düzenekle yapılır: CISPR 32 / EN 55032, FCC Part 15 ve AB EMC Direktifi aynı soruya farklı bölgelerden cevap verir.');

  const cards = [
    { t: 'CISPR 32 / EN 55032', c: accent, d: 'Çoklu ortam cihazları emisyonu. Sınıf B (yaşam alanı) ve Sınıf A (endüstriyel). EN 55032:2015 + A11:2020.', tag: 'ULUSLARARASI / AB' },
    { t: 'FCC Part 15', c: accent2, d: 'ABD’de telsiz frekansı cihazları; Subpart B sınıf B cihazlar için iletim ve ışıma sınırları.', tag: 'ABD' },
    { t: 'EMC Direktifi 2014/30/EU', c: C.green, d: 'AB’de emisyon + bağışıklık; radyo ekipmanı için Kırmızı Direktif 2014/53/EU. CE uygunluk beyanı.', tag: 'AB' },
  ];
  cards.forEach((c, i) => {
    const x = 70 + i * 500, y = 195, w = 460, h = 170;
    const a = H.ep(u, 0.03 + i * 0.07, 0.16 + i * 0.07);
    H.card(ctx, x, y, w, h, { stroke: withAlpha(c.c, 0.3), alpha: a });
    H.kicker(ctx, x + 22, y + 30, c.tag, c.c, { alpha: a, size: 10.5 });
    D.text(ctx, c.t, x + 22, y + 68, { size: 23, family: 'display', weight: 600, color: '#f5f8fd', alpha: a, maxWidth: w - 44 });
    D.paragraph(ctx, c.d, x + 22, y + 96, w - 44, { size: 12.4, weight: 500, color: withAlpha(C.soft, 0.92 * a), lh: 1.48, maxLines: 3 });
    // hareketli alt çizgi
    D.roundRect(ctx, x + 22, y + h - 16, w - 44, 3, 1.5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, x + 22, y + h - 16, (w - 44) * (0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.1 + i * 1.6), 2)), 3, 1.5); ctx.fillStyle = withAlpha(c.c, 0.8 * a); ctx.fill();
  });

  // Limit tablosu (CISPR 32 sınıf B tipik)
  const L = { x: 70, y: 392, w: 860, h: 400 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'CISPR 32 / EN 55032 SINIF B — ÖZET LİMİTLER', accent);
  D.text(ctx, 'Sınıf A tipik olarak 10 dB daha gevşektir (iletimde 13 dB’ye kadar fark).', L.x + L.w - 24, L.y + 32, { size: 11, family: 'mono', color: C.dim, align: 'right' });
  // Tablo başlıkları
  const cols = [L.x + 26, L.x + 260, L.x + 430, L.x + 600, L.x + 730];
  const heads = ['Ölçüm', 'Frekans', 'Kuazi-tepe', 'Ortalama', 'Mesafe'];
  heads.forEach((h, i) => D.text(ctx, h, cols[i], L.y + 74, { size: 11.5, family: 'mono', weight: 700, color: accent2 }));
  D.line(ctx, L.x + 24, L.y + 86, L.x + L.w - 24, L.y + 86, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  const rows = [
    ['İletim (AC şebeke)', '0,15 – 0,5 MHz', '66 → 56 dBµV', '56 → 46 dBµV', 'LISN'],
    ['İletim (AC şebeke)', '0,5 – 5 MHz', '56 dBµV', '46 dBµV', 'LISN'],
    ['İletim (AC şebeke)', '5 – 30 MHz', '60 dBµV', '50 dBµV', 'LISN'],
    ['Işıma', '30 – 230 MHz', '40 dBµV/m', '—', '3 m (10 m: 30)'],
    ['Işıma', '230 – 1000 MHz', '47 dBµV/m', '—', '3 m (10 m: 37)'],
    ['Işıma (> 1 GHz)', '1 – 3 GHz', '74 dBµV/m tepe', '54 dBµV/m', '3 m, RBW 1 MHz'],
    ['Işıma (> 1 GHz)', '3 – 6 GHz', '74 dBµV/m tepe', '54 dBµV/m', '3 m, RBW 1 MHz'],
  ];
  rows.forEach((r, i) => {
    const y = L.y + 114 + i * 36;
    const hl = (Math.floor(mod(t * 0.45, rows.length)) === i) ? 1 : 0;
    const a = H.ep(u, 0.12 + i * 0.04, 0.24 + i * 0.04);
    if (hl) { D.roundRect(ctx, L.x + 14, y - 20, L.w - 28, 30, 8); ctx.fillStyle = withAlpha(accent, 0.1 * a); ctx.fill(); }
    r.forEach((cell, k) => D.text(ctx, cell, cols[k], y, { size: 12.6, family: k === 0 ? 'body' : 'mono', weight: k === 0 ? 650 : 500, color: withAlpha(k === 2 || k === 3 ? '#f5f8fd' : C.soft, (0.72 + 0.28 * a)), alpha: a }));
    D.line(ctx, L.x + 24, y + 12, L.x + L.w - 24, y + 12, { color: 'rgba(255,255,255,0.05)', lw: 1 });
  });
  D.text(ctx, 'QP: kuazi-tepe dedektörü · AV: ortalama dedektör · Ölçüm ayarları (RBW, dedektör) standarda göre değişir.', L.x + 26, L.y + L.h - 16, { size: 10.8, family: 'mono', color: C.dim });

  // Sağ: sınıf karşılaştırma grafiği (animasyonlu) + uyarı
  const R = { x: 960, y: 392, w: 570, h: 400 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'SINIF B vs SINIF A — GÖRSEL FARK', accent2);
  const bars = [
    { l: 'İletim 0,5–5 MHz (QP)', b: 56, a: 73, u: 'dBµV' },
    { l: 'Işıma 30–230 MHz (3 m)', b: 40, a: 50, u: 'dBµV/m' },
    { l: 'Işıma 230 MHz–1 GHz (3 m)', b: 47, a: 57, u: 'dBµV/m' },
  ];
  bars.forEach((b, i) => {
    const y = R.y + 88 + i * 78;
    D.text(ctx, b.l, R.x + 24, y, { size: 12, family: 'body', weight: 650, color: '#f3f7fc' });
    const bx = R.x + 24, bw = R.w - 110;
    D.roundRect(ctx, bx, y + 14, bw, 16, 5); ctx.fillStyle = withAlpha(C.cyan, 0.22); ctx.fill();
    D.roundRect(ctx, bx, y + 14, bw * (b.b / 90), 16, 5); ctx.fillStyle = withAlpha(accent, 0.82); ctx.fill();
    D.text(ctx, `B: ${b.b}`, bx + 8, y + 27, { size: 10.5, family: 'mono', weight: 700, color: '#fff', baseline: 'middle' });
    D.text(ctx, `A: ${b.a}`, bx + bw + 8, y + 27, { size: 11, family: 'mono', weight: 600, color: C.cyan, baseline: 'middle' });
    // sınıf B sınırında hareketli işaretçi
    const px = bx + bw * (b.b / 90);
    D.line(ctx, px, y + 10, px, y + 34, { color: '#fff', lw: 1.6, dash: [3, 3] });
  });
  // Uyarı notu
  H.card(ctx, R.x + 24, R.y + 322, R.w - 48, 56, { fill: withAlpha(accent2, 0.06), stroke: withAlpha(accent2, 0.22), r: 11 });
  D.paragraph(ctx, 'Bu dersteki değerler eğitim amaçlı özettir; sertifikasyon için geçerli standart sürümü, cihaz sınıfı ve akredite laboratuvar esastır.', R.x + 38, R.y + 344, R.w - 76, { size: 11.4, weight: 500, color: withAlpha(C.soft, 0.92), lh: 1.46, maxLines: 2 });
}

// ---------------------------------------------------------------------------
// Sahne 2 — İletim Bandı
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('İletim Bandı: 150 kHz – 30 MHz', 'Cihazın güç portundan kabloya verdiği RF gerilimini ölçeriz: LISN standart 50 Ω yükü tanımlar, EMI alıcısı 9 kHz RBW ile kuazi-tepe ve ortalama değerleri tarar.');

  const L = { x: 70, y: 190, w: 720, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'İLETİM ÖLÇÜM DÜZENEĞİ', accent);
  // EUT ve masa
  const y0 = L.y + 280;
  D.line(ctx, 116, y0 + 84, 760, y0 + 84, { color: 'rgba(255,255,255,0.25)', lw: 2, dash: [8, 6] });
  D.text(ctx, 'referans toprak düzlemi (tabla yüksekliği 0,8 m)', 116, y0 + 104, { size: 10.5, family: 'mono', color: C.dim });
  H.box(ctx, 128, y0 - 42, 150, 126, 'EUT', 'test edilen cihaz', accent, { size: 18 });
  // EUT içi gürültü
  H.noiseWave(ctx, 148, y0 + 60, 110, 11, t, { color: accent, cycles: 3, noise: 0.35, lw: 1.8 });
  // Güç kablosu EUT → LISN
  D.line(ctx, 278, y0 + 24, 430, y0 + 24, { color: withAlpha(accent, 0.7), lw: 3 });
  H.flow(ctx, (s) => [lerp(278, 430, s), y0 + 24], t, { count: 5, speed: 0.3, size: 3.6, color: accent });
  D.text(ctx, 'güç kablosu', 354, y0 + 4, { size: 10.5, family: 'mono', color: C.dim, align: 'center' });
  // LISN kutusu
  H.box(ctx, 430, y0 - 36, 138, 118, 'LISN', '50 µH / 50 Ω', accent2, { size: 18, subSize: 10.5 });
  // LISN → alıcı
  D.line(ctx, 568, y0 + 22, 660, y0 + 22, { color: withAlpha(accent2, 0.7), lw: 3 });
  H.flow(ctx, (s) => [lerp(568, 660, s), y0 + 22], t, { count: 4, speed: 0.34, size: 3.6, color: accent2 });
  D.text(ctx, '50 Ω', 614, y0 + 4, { size: 10.5, family: 'mono', color: C.dim, align: 'center' });
  // Alıcı kutusu
  H.box(ctx, 660, y0 - 50, 104, 144, 'EMI', 'alıcı', C.cyan, { size: 18, subSize: 10 });
  // Alıcı ekranı
  D.roundRect(ctx, 670, y0 + 24, 84, 40, 5); ctx.fillStyle = 'rgba(4,8,16,0.95)'; ctx.fill();
  D.plot(ctx, (s) => Math.abs(Math.sin(s * TAU * 3 + t * 2)) * Math.exp(-s * 1.2) * 0.9 - 0.3, { x: 672, y: y0 + 54, w: 80, amp: -28, color: C.green, lw: 1.6, samples: 60 });
  // Şebeke
  D.line(ctx, 499, y0 + 82, 499, y0 + 122, { color: 'rgba(255,255,255,0.35)', lw: 2, dash: [4, 4] });
  D.text(ctx, 'AC şebeke (filtre)', 512, y0 + 118, { size: 10.5, family: 'mono', color: C.dim });

  // LISN fotoğrafı
  H.photo(ctx, 'img/history/lisn.webp', L.x + 24, L.y + 404, 322, 132, { t, badge: 'LISN · CISPR 16', caption: 'Schwarzbeck NSLK 8127 V-ağı', credit: 'Foto: Wikimedia Commons · CC BY-SA 3.0', alignY: 0.45 });
  // Notlar
  D.text(ctx, 'LISN ne yapar?', L.x + 372, L.y + 424, { size: 14, family: 'display', weight: 600, color: '#f5f8fd' });
  const notes = [
    'EUT portuna standart 50 Ω empedans sunar',
    'Şebeke gürültüsünü bloke eder, EUT gürültüsünü alıcıya verir',
    'Toprağı referans düzlemine kısa ve geniş bağlanır',
    'RBW 9 kHz · QP (şarj 1 ms) ve AV dedektörleri ayrı taranır',
  ];
  notes.forEach((n, i) => {
    D.circle(ctx, L.x + 378, L.y + 452 + i * 28, 3, { fill: withAlpha(accent2, 0.85) });
    D.text(ctx, n, L.x + 390, L.y + 457 + i * 28, { size: 11.6, family: 'body', weight: 500, color: C.soft, maxWidth: L.w - 410 });
  });

  // SAĞ: spektrum + limitler
  const R = { x: 820, y: 190, w: 710, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'CISPR 32 SINIF B — İLETİM LİMİTLERİ (AC ŞEBEKE)', accent2);
  const gx = R.x + 62, gy = R.y + 72, gw = R.w - 100, gh = 300;
  const fMin = 1.5e5, fMax = 3e7, vMax = 80;
  const { px, py } = H.logAxis(ctx, gx, gy, gw, gh, fMin, fMax, {
    ticks: [{ f: 1.5e5, l: '0,15' }, { f: 5e5, l: '0,5' }, { f: 5e6, l: '5' }, { f: 3e7, l: '30 MHz', align: 'right' }],
    yTicks: [{ v: 0, l: '0' }, { v: 20, l: '20' }, { v: 40, l: '40' }, { v: 60, l: '60' }, { v: 80, l: '80' }], yMax: vMax, yMin: 0,
  });
  D.text(ctx, 'dBµV', gx - 10, gy - 14, { size: 11, family: 'mono', color: C.dim, align: 'right' });
  // Limit eğrileri: QP ve AV
  const qpLimit = (f) => (f < 5e5 ? 66 - (20 / Math.log10(10 / 3)) * Math.log10(f / 1.5e5) : f < 5e6 ? 56 : 60);
  const avLimit = (f) => qpLimit(f) - 10;
  const drawLim = (fn, col, label, dy) => {
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.shadowColor = col; ctx.shadowBlur = 10;
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) { const f = fMin * Math.pow(fMax / fMin, i / 120); const y = py(fn(f)); if (i === 0) ctx.moveTo(px(f), y); else ctx.lineTo(px(f), y); }
    ctx.stroke(); ctx.restore();
    D.text(ctx, label, gx + gw - 4, py(fn(fMax)) - 10 + dy, { size: 11, family: 'mono', weight: 700, color: col, align: 'right' });
  };
  drawLim(qpLimit, C.red, 'QP limiti', 0);
  drawLim(avLimit, C.amber, 'AV limiti', 0);
  // Ölçülen iz: 100 kHz anahtarlama harmonikleri (QP limit altında)
  const peaks = [0.2, 0.34, 0.5, 0.66, 0.8].map((p, i) => ({ p, a: 0.48 + 0.14 * Math.sin(i * 1.7), w: 0.014 }));
  H.spectrum(ctx, gx, gy, gw, gh, t, { accent: C.cyan, accent2: C.cyan, peaks, floor: 0.24, scan: true, alpha: H.ep(u, 0.1, 0.3) });
  // Limite göre ölçüm noktası
  const fMark = 1.2e6;
  const mx = px(fMark), mq = py(qpLimit(fMark) - 9), ma = py(avLimit(fMark) + 4);
  D.line(ctx, mx, gy, mx, gy + gh, { color: 'rgba(255,255,255,0.14)', lw: 1.2, dash: [4, 5] });
  D.glowDot(ctx, mx, mq, 5.5, C.cyan, 14, 1); D.glowDot(ctx, mx, ma, 5.5, C.amber, 14, 1);
  H.chip(ctx, mx + 12, mq - 4, 'QP 47 dBµV', C.cyan, { size: 10.5 });
  H.chip(ctx, mx + 12, ma + 38, 'AV 36 dBµV', C.amber, { size: 10.5 });
  D.text(ctx, 'marj: 9 dB', mx + 12, mq + 26, { size: 10.5, family: 'mono', weight: 600, color: C.green });
  // Alt bilgi kartları
  const info = [
    ['Bant', '150 kHz – 30 MHz'],
    ['RBW', '9 kHz'],
    ['Dedektör', 'QP + AV (ayrı tarama)'],
  ];
  info.forEach(([a, b], i) => {
    const x = R.x + 24 + i * 222;
    H.card(ctx, x, R.y + 424, 206, 68, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
    D.text(ctx, a, x + 14, R.y + 450, { size: 10.5, family: 'mono', weight: 600, color: C.dim });
    D.text(ctx, b, x + 14, R.y + 476, { size: 15, family: 'display', weight: 600, color: '#f5f8fd' });
  });
  H.strip(ctx, R.x + 24, R.y + 512, R.w - 48, 'Sınıf B: 0,5–5 MHz’de QP 56 dBµV, AV 46 dBµV; 5–30 MHz’de QP 60, AV 50 dBµV.', accent, { size: 12.5, h: 44 });
}

// ---------------------------------------------------------------------------
// Sahne 3 — Işıma Bandı
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Işıma Bandı: 30 MHz – 1 GHz', 'Işınan emisyon yarı yansımasız odada ölçülür: cihaz dönen masa üzerinde 360° çevrilir, anten 1–4 m yükseklikte taranır, en yüksek emisyon yatay ve dikey kutuplanmada yakalanır.');

  // SOL: oda kesiti
  const L = { x: 70, y: 190, w: 720, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'YARI YANSIMASIZ ODA — 3 m ÖLÇÜM', accent);
  // Oda duvarları (soğurucu dişler)
  const rx = L.x + 40, ry = L.y + 74, rw = L.w - 80, rh = 370;
  ctx.save();
  ctx.fillStyle = 'rgba(255,255,255,0.025)'; ctx.fillRect(rx, ry, rw, rh);
  ctx.strokeStyle = withAlpha(C.cyan, 0.35); ctx.lineWidth = 1.6; ctx.strokeRect(rx, ry, rw, rh);
  // piramit soğurucular (üst ve yan)
  for (let i = 0; i < 22; i++) {
    const px = rx + 16 + i * ((rw - 32) / 21);
    D.polygon(ctx, [[px - 9, ry], [px + 9, ry], [px, ry + 24 + 4 * Math.sin(i * 1.7)]], { fill: withAlpha(C.cyan, 0.18), stroke: withAlpha(C.cyan, 0.35), lw: 1 });
  }
  for (let j = 0; j < 8; j++) {
    const py2 = ry + 34 + j * 40;
    D.polygon(ctx, [[rx, py2 - 9], [rx, py2 + 9], [rx + 26, py2]], { fill: withAlpha(C.cyan, 0.18), stroke: withAlpha(C.cyan, 0.35), lw: 1 });
    D.polygon(ctx, [[rx + rw, py2 - 9], [rx + rw, py2 + 9], [rx + rw - 26, py2]], { fill: withAlpha(C.cyan, 0.18), stroke: withAlpha(C.cyan, 0.35), lw: 1 });
  }
  ctx.restore();
  D.text(ctx, 'piramit soğurucu + ferrit karolar', rx + 34, ry + 20, { size: 10.5, family: 'mono', color: withAlpha(C.cyan, 0.75) });
  // Zemin (iletken düzlem)
  const groundY = ry + rh - 58;
  D.line(ctx, rx + 8, groundY, rx + rw - 8, groundY, { color: 'rgba(255,255,255,0.35)', lw: 3 });
  D.text(ctx, 'iletken zemin (yansıtıcı)', rx + rw - 12, groundY + 20, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });

  // EUT + dönen masa
  const tx = rx + 120, ty = groundY;
  D.line(ctx, tx, ty, tx, ty - 64, { color: 'rgba(255,255,255,0.35)', lw: 2 });
  D.roundRect(ctx, tx - 52, ty - 70, 104, 8, 3); ctx.fillStyle = 'rgba(180,196,224,0.5)'; ctx.fill();
  H.box(ctx, tx - 34, ty - 128, 68, 56, 'EUT', '0,8 m', accent, { size: 13, subSize: 9 });
  // dönme oku
  ctx.save(); ctx.strokeStyle = withAlpha(accent2, 0.8); ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
  ctx.beginPath(); ctx.ellipse(tx, groundY - 2, 58, 12, 0, 0, TAU); ctx.stroke(); ctx.restore();
  H.flow(ctx, (s) => { const a = s * TAU + t * 0.9; return [tx + Math.cos(a) * 58, groundY - 2 + Math.sin(a) * 12]; }, t, { count: 2, speed: 0.25, size: 3.6, color: accent2, fadeEnds: false });
  D.text(ctx, 'dönen masa 360°', tx, groundY + 24, { size: 10.5, family: 'mono', color: C.dim, align: 'center' });

  // Anten (3 m uzakta, yukarı-aşağı tarama)
  const ax = rx + rw - 170;
  const scanY = groundY - 150 - 80 * (0.5 + 0.5 * Math.sin(t * 0.55));
  D.line(ctx, ax, groundY, ax, scanY, { color: 'rgba(255,255,255,0.35)', lw: 3 });
  // anten elemanları (log-periyodik)
  for (let k = 0; k < 5; k++) {
    const yy = scanY - 4 - k * 10;
    const ww = 46 - k * 6;
    D.line(ctx, ax - ww / 2, yy, ax + ww / 2, yy, { color: C.cyan, lw: 2.4 });
  }
  D.line(ctx, ax, scanY - 50, ax, scanY + 6, { color: C.cyan, lw: 2.6 });
  D.glowDot(ctx, ax, scanY + 4, 4.5, C.cyan, 12, 0.9);
  D.text(ctx, 'anten 1–4 m tarama', ax, groundY + 24, { size: 10.5, family: 'mono', color: withAlpha(C.cyan, 0.85), align: 'center' });
  // mesafe oku
  const dy = groundY - 30;
  D.line(ctx, tx + 40, dy, ax - 10, dy, { color: 'rgba(255,255,255,0.35)', lw: 1.4 });
  D.line(ctx, tx + 40, dy - 6, tx + 40, dy + 6, { color: 'rgba(255,255,255,0.35)', lw: 1.4 });
  D.line(ctx, ax - 10, dy - 6, ax - 10, dy + 6, { color: 'rgba(255,255,255,0.35)', lw: 1.4 });
  D.tag(ctx, (tx + ax) / 2, dy, '3 m (veya 10 m)', { color: '#f5f8fd', bg: 'rgba(8,13,24,0.9)', border: 'rgba(255,255,255,0.16)', size: 10.5, align: 'center' });

  // Yayılan dalgalar (EUT → anten) ve zemin yansıması
  for (let k = 0; k < 4; k++) {
    const ph = mod(t * 0.5 + k / 4, 1);
    const rr = 34 + ph * 180;
    ctx.save(); ctx.globalAlpha = (1 - ph) * 0.55; ctx.strokeStyle = accent; ctx.lineWidth = 2.2; ctx.shadowColor = accent; ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.arc(tx, ty - 100, rr, -0.55, 0.55); ctx.stroke(); ctx.restore();
  }
  // zemin yansıması (kesikli yol)
  ctx.save(); ctx.strokeStyle = withAlpha(accent2, 0.45); ctx.lineWidth = 1.6; ctx.setLineDash([5, 6]);
  ctx.beginPath(); ctx.moveTo(tx + 10, groundY); ctx.lineTo((tx + ax) / 2, groundY); ctx.lineTo(ax, scanY); ctx.stroke(); ctx.restore();
  D.text(ctx, 'doğrudan + zemin yansıması', (tx + ax) / 2 + 30, groundY - 54, { size: 10.2, family: 'mono', color: withAlpha(accent2, 0.75), align: 'center' });
  // alıcı kablosu → sağ alt kutu
  D.line(ctx, ax, scanY + 4, rx + rw - 60, ry + rh - 14, { color: 'rgba(255,255,255,0.2)', lw: 2, dash: [4, 5] });
  D.text(ctx, 'alıcıya', rx + rw - 64, ry + rh - 22, { size: 10, family: 'mono', color: C.dim, align: 'right' });

  // Alt bilgi
  H.strip(ctx, L.x + 24, L.y + 484, L.w - 48, 'SAC (yarı yansımasız oda) veya OATS; geçerlilik NSA ölçümüyle doğrulanır.', accent2, { size: 12.5, h: 42 });
  D.text(ctx, 'CISPR 16-1-4 / ANSI C63.4 düzenekleri', L.x + 24, L.y + 556, { size: 10.8, family: 'mono', color: C.dim });

  // SAĞ: ışıma limitleri
  const R = { x: 820, y: 190, w: 710, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'CISPR 32 SINIF B — IŞIMA LİMİTLERİ (3 m, QP)', accent2);
  const gx = R.x + 62, gy = R.y + 72, gw = R.w - 100, gh = 300;
  const fMin = 3e7, fMax = 6e9, vMax = 90;
  const { px, py } = H.logAxis(ctx, gx, gy, gw, gh, fMin, fMax, {
    ticks: [{ f: 3e7, l: '30' }, { f: 1e8, l: '100' }, { f: 2.3e8, l: '230' }, { f: 1e9, l: '1 GHz' }, { f: 6e9, l: '6 GHz', align: 'right' }],
    yTicks: [{ v: 0, l: '0' }, { v: 30, l: '30' }, { v: 60, l: '60' }, { v: 90, l: '90' }], yMax: vMax, yMin: 0,
  });
  D.text(ctx, 'dBµV/m', gx - 10, gy - 14, { size: 11, family: 'mono', color: C.dim, align: 'right' });
  D.text(ctx, 'MHz / GHz', gx + gw, gy + gh + 22, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });
  // QP eğrisi: 30-230: 40, 230-1G: 47, >1G: 54 AV / 74 tepe
  const limQP = (f) => (f < 2.3e8 ? 40 : f <= 1e9 ? 47 : null);
  const limAV = (f) => (f > 1e9 ? 54 : null);
  ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 2.6; ctx.shadowColor = C.red; ctx.shadowBlur = 10;
  ctx.beginPath(); let started = false;
  for (let i = 0; i <= 140; i++) { const f = fMin * Math.pow(fMax / fMin, i / 140); const v = limQP(f); if (v === null) { started = false; continue; } const x = px(f), y = py(v); if (!started) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y); }
  ctx.stroke(); ctx.restore();
  ctx.save(); ctx.strokeStyle = C.amber; ctx.lineWidth = 2.2; ctx.setLineDash([6, 5]);
  ctx.beginPath(); for (let i = 0; i <= 140; i++) { const f = fMin * Math.pow(fMax / fMin, i / 140); if (f < 1e9) continue; const x = px(f), y = py(54); if (i === 0 || f / Math.pow(fMax / fMin, 1 / 140) < 1e9) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
  ctx.stroke(); ctx.restore();
  // 1 GHz üstü tepe limiti 74 ince çizgi
  D.line(ctx, px(1e9), py(74), px(6e9), py(74), { color: withAlpha(C.amber, 0.5), lw: 1.4, dash: [3, 5] });
  D.text(ctx, 'QP 40', px(7e7), py(40) - 10, { size: 11, family: 'mono', weight: 700, color: C.red, align: 'center' });
  D.text(ctx, 'QP 47', px(4.5e8), py(47) - 10, { size: 11, family: 'mono', weight: 700, color: C.red, align: 'center' });
  D.text(ctx, 'AV 54 / tepe 74', px(6e9) - 4, py(74) - 10, { size: 10.8, family: 'mono', weight: 600, color: C.amber, align: 'right' });
  // Ölçülen iz: dar bant tepeler limitin altında
  const peaks = [{ p: 0.2, a: 0.3, w: 0.02 }, { p: 0.43, a: 0.44, w: 0.016 }, { p: 0.62, a: 0.52, w: 0.018 }, { p: 0.82, a: 0.42, w: 0.022 }];
  H.spectrum(ctx, gx, gy, gw, gh, t, { accent: C.cyan, accent2: C.cyan, peaks, floor: 0.14, alpha: H.ep(u, 0.1, 0.28) });
  D.text(ctx, 'ölçülen emisyon', gx + 10, gy + 18, { size: 11, family: 'mono', weight: 600, color: C.cyan });
  // Alt bilgi kartları
  const cards2 = [
    ['Bant', '30 MHz – 1 GHz (üst sınır cihaza göre 5–6 GHz’e kadar)'],
    ['RBW', '120 kHz (< 1 GHz) · 1 MHz (> 1 GHz)'],
    ['Ölçüm', 'Yatay + dikey kutuplanma, anten 1–4 m, masa 360°'],
  ];
  cards2.forEach(([a, b], i) => {
    const y = R.y + 424 + i * 44;
    D.text(ctx, a, R.x + 26, y + 4, { size: 11.2, family: 'mono', weight: 700, color: accent2 });
    D.text(ctx, b, R.x + 142, y + 4, { size: 11.4, family: 'body', weight: 500, color: C.soft, maxWidth: R.w - 170 });
  });
  H.strip(ctx, R.x + 24, R.y + 558, R.w - 48, '10 m ölçümde limitler 10 dB daha düşüktür (30 / 37 dBµV/m).', accent, { size: 12.2, h: 26 });
}

// ---------------------------------------------------------------------------
// Sahne 4 — Ölçüm Odası: Sessiz Laboratuvar (fotoğraflı)
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Ölçüm Odası: Sessiz Laboratuvar', 'Doğru ışıma ölçümü dış dünyadan yalıtılmış bir ortam ister: soğurucu kaplı yarı yansımasız oda, iletken zemin, gezinen anten ve kalibre edilmiş alıcı.');

  // Sol: gerçek fotoğraf (Ken Burns)
  const a = H.ep(u, 0.02, 0.14);
  H.photo(ctx, 'img/history/emc-chamber.webp', 70, 198, 760, 440, {
    t, badge: 'EMC TEST ODASI · NEMKO NORVEÇ', caption: 'Yarı yansımasız oda: duvar ve tavan soğurucuları, zeminde iletken düzlem', credit: 'Foto: Grethe Spongsveen, CC BY-SA 4.0, Wikimedia Commons', alignY: 0.42,
  });

  // Fotoğraf üzerine tarama çizgisi ve köşe işaretleri
  const scanX = 70 + mod(t * 0.09, 1) * 760;
  ctx.save(); ctx.globalAlpha = 0.35; const lg = ctx.createLinearGradient(scanX - 60, 0, scanX, 0);
  lg.addColorStop(0, 'rgba(255,179,71,0)'); lg.addColorStop(1, 'rgba(255,179,71,0.28)'); ctx.fillStyle = lg; ctx.fillRect(scanX - 60, 198, 60, 440); ctx.restore();
  D.line(ctx, scanX, 198, scanX, 638, { color: withAlpha(accent2, 0.5), lw: 1.2 });

  // Fotoğraf altı: mimari seçenekler
  const opts = [
    { t: 'SAC (yarı yansımasız)', d: 'Ferrit + piramit soğurucular; zemini iletken. 3 m veya 10 m ölçüm.', c: accent },
    { t: 'OATS (açık saha)', d: 'Yansımasız açık zemin; hava koşullarına duyarlı, tarihsel referans.', c: accent2 },
    { t: 'GTEM / TEM hücre', d: 'Kompakt, masa başı ön uyumluluk ve bağışıklık taraması; sınırlı hacim.', c: C.cyan },
  ];
  opts.forEach((o, i) => {
    const x = 70 + i * 256, y = 676, w = 244, h = 110;
    const aa = H.ep(u, 0.2 + i * 0.08, 0.34 + i * 0.08);
    H.card(ctx, x, y, w, h, { stroke: withAlpha(o.c, 0.25), alpha: aa, r: 14 });
    D.text(ctx, o.t, x + 14, y + 28, { size: 14.2, family: 'display', weight: 600, color: o.c, alpha: aa, maxWidth: w - 28 });
    D.paragraph(ctx, o.d, x + 14, y + 50, w - 28, { size: 11, weight: 500, color: withAlpha(C.soft, 0.9 * aa), lh: 1.42, maxLines: 3 });
  });

  // Sağ: oda doğrulama ve alıcı zinciri
  const R = { x: 870, y: 198, w: 660, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'ÖLÇÜM ZİNCİRİ VE GEÇERLİLİK', accent2);
  const steps = [
    ['01', 'Anten', 'Bikonik / log-periyodik / boynuz; kutuplanma yatay + dikey'],
    ['02', 'Kablo + ön yükselteç', 'Kablo kaybı ve kazanç kalibre edilir; sıkışma kontrol edilir'],
    ['03', 'EMI alıcısı', 'RBW, dedektör (tepe / QP / AV), tarama süresi standarda göre'],
    ['04', 'Düzeltme', 'Saha şiddeti = alıcı seviyesi + anten faktörü + kablo kaybı − kazanç'],
  ];
  steps.forEach(([n, t1, d], i) => {
    const y = R.y + 64 + i * 82;
    const aa = H.ep(u, 0.06 + i * 0.06, 0.2 + i * 0.06);
    D.glowDot(ctx, R.x + 44, y + 26, 2.8, accent, 10, aa);
    if (i < steps.length - 1) D.line(ctx, R.x + 44, y + 32, R.x + 44, y + 78, { color: withAlpha(accent, 0.3), lw: 1.6 });
    D.text(ctx, n, R.x + 64, y + 22, { size: 11, family: 'mono', weight: 700, color: accent, alpha: aa });
    D.text(ctx, t1, R.x + 94, y + 24, { size: 15.5, family: 'display', weight: 600, color: '#f5f8fd', alpha: aa });
    D.text(ctx, d, R.x + 94, y + 46, { size: 11.6, family: 'body', weight: 500, color: withAlpha(C.soft, 0.9 * aa), maxWidth: R.w - 120 });
    // veri akışı noktası
    if (i < steps.length - 1) H.flow(ctx, (s) => [R.x + 44, lerp(y + 34, y + 78, s)], t + i * 0.3, { count: 1, speed: 0.5, size: 3, color: accent2, fadeEnds: false });
  });

  // Geçerlilik kartı: NSA
  const vy = R.y + 402;
  H.card(ctx, R.x + 24, vy, R.w - 48, 164, { fill: withAlpha(C.cyan, 0.05), stroke: withAlpha(C.cyan, 0.22), r: 14 });
  H.kicker(ctx, R.x + 44, vy + 28, 'ODA GEÇERLİLİĞİ — NSA (NORMALİZE SAHA ZAYIFLAMASI)', C.cyan, { size: 10.2 });
  D.paragraph(ctx, 'Odanın ölçümü doğru yansıtıp yansıtmadığı, bilinen bir kaynakla normalize saha zayıflaması ölçülerek düzenli aralıklarla doğrulanır. Ortam gürültüsü limitlerin en az 6 dB altında olmalıdır; aksi halde ölçüm belirsizliği büyür.', R.x + 44, vy + 54, R.w - 88, { size: 12.4, weight: 500, color: C.soft, lh: 1.5, maxLines: 3 });
  // Mini NSA eğrisi (animasyonlu tarama)
  const nx = R.x + 44, ny = vy + 108, nw = R.w - 88, nh = 40;
  D.line(ctx, nx, ny + nh, nx + nw, ny + nh, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  D.plot(ctx, (s) => Math.sin(s * TAU * 2.2 - t * 2.4) * 0.35 + (s < 0.5 ? 0 : 0.25), { x: nx, y: ny + nh / 2, w: nw, amp: -nh / 2, color: C.cyan, lw: 2, samples: 120, alpha: 0.85 });
  D.text(ctx, 'ölçülen NSA — tolerans bandı içinde', nx + nw, ny + nh + 16, { size: 10, family: 'mono', color: withAlpha(C.cyan, 0.75), align: 'right' });
}

export function renderCh02(E) {
  E.backdrop();
  [scene1, scene2, scene3, scene4][Math.min(3, E.sc)](E);
}
