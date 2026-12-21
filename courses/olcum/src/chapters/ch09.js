// Bölüm 09 — EMC Ön Ölçüm ve Saha Testi (4 sahne)
import * as D from '../engine/draw.js';
import * as H from '../engine/hud.js';

const { TAU, clamp, lerp, mod, withAlpha, text, circle, line, roundRect, panel, glowDot, arrow } = D;
const { amber: A, cyan: B, green: G, red: R, violet: V, white } = H.C;

function scene1(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('EMC ve LISN', 'İletilen emisyonlar 150 kHz–30 MHz’te LISN ile ölçülür. CISPR 32 Sınıf B: 66→56 dBµV (0,15–0,5 MHz), 56 dBµV (0,5–5 MHz), 60 dBµV (5–30 MHz). 56 dBµV = 50 Ω’da −51,0 dBm.');

  // Sol: LISN fotoğrafı + devre
  H.photo(ctx, 'img/history/lisn.webp', 90, 222, 370, 190, {
    badge: 'CISPR 16 LISN', caption: 'Schwarzbeck NSLK 8127', credit: 'Schwarzbeck · CC BY-SA 3.0', t, accent: A,
  });
  H.chip(ctx, 90, 424, 'GERÇEK FOTOĞRAF · WIKIMEDIA COMMONS', { color: B, size: 8.8 });
  panel(ctx, 90, 456, 370, 220, { r: 16, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.11)', lw: 1.2 });
  text(ctx, 'LISN · 50 µH ∥ 50 Ω', 110, 482, { size: 10, family: 'mono', weight: 700, color: A, ls: 0.8 });
  // EUT → LISN → alıcı
  H.block(ctx, 106, 500, 100, 58, 'EUT', 'gürültü', { color: A, active: 0.6, titleSize: 12 });
  H.block(ctx, 232, 500, 106, 58, 'LISN', 'ayır + uyarla', { color: B, active: 0.6, titleSize: 12 });
  H.block(ctx, 350, 500, 94, 58, 'ALICI', '50 Ω', { color: G, active: 0.6, titleSize: 12 });
  H.flow(ctx, 208, 529, 230, 529, t, { color: A, speed: 0.5, dots: 1, lw: 1.6 });
  H.flow(ctx, 340, 529, 348, 529, t, { color: B, speed: 0.5, dots: 1, lw: 1.6 });
  // şebeke bağlantısı
  line(ctx, 285, 560, 285, 602, { color: 'rgba(220,236,252,0.4)', lw: 2 });
  text(ctx, 'şebeke 230 V · 50 Hz', 285, 622, { size: 9.2, family: 'mono', color: 'rgba(206,226,246,0.55)', align: 'center' });
  ctx.save(); ctx.strokeStyle = withAlpha(B, 0.6); ctx.lineWidth = 1.8; ctx.beginPath();
  for (let i = 0; i < 5; i++) ctx.lineTo(272 + i * 7, 584 + (i % 2 ? -6 : 6));
  ctx.stroke(); ctx.restore();
  text(ctx, 'gürültü 150 kHz – 30 MHz', 110, 652, { size: 9.4, family: 'mono', color: 'rgba(214,232,248,0.6)' });

  // Sağ: iletken emisyon spektrumu + limit çizgileri
  const sc = H.screen(ctx, 490, 218, 1020, 356, { label: 'İLETKEN EMİSYONLAR · QP / AVG', sub: '150 kHz – 30 MHz · log frekans', color: B, cols: 10, rows: 8 });
  const fMap = (u) => 10 ** (Math.log10(0.15) + u * 2.301); // 0.15 .. 30 MHz
  const qpLimit = (f) => {
    const lf = Math.log10(f);
    if (f < 0.5) return 66 - (10 / Math.log10(0.5 / 0.15)) * (lf - Math.log10(0.15));
    if (f < 5) return 56;
    return 60;
  };
  const avgLimit = (f) => qpLimit(f) - 10;
  // dBµV ekseni 0..80
  const dbMap = (db) => sc.y + sc.h - (clamp(db, 0, 80) / 80) * sc.h;
  // ızgara & eksen
  [0, 20, 40, 60, 80].forEach((db) => {
    const y = dbMap(db);
    line(ctx, sc.x, y, sc.x + sc.w, y, { color: 'rgba(255,255,255,0.055)', lw: 1 });
    text(ctx, `${db}`, sc.x + 5, y + 11, { size: 8.8, family: 'mono', color: 'rgba(206,226,246,0.45)' });
  });
  [0.15, 0.5, 1, 5, 10, 30].forEach((f, i, arr) => {
    const p = Math.log10(f / 0.15) / Math.log10(30 / 0.15);
    const x = sc.x + p * sc.w;
    line(ctx, x, sc.y, x, sc.y + sc.h, { color: 'rgba(255,255,255,0.06)', lw: 1 });
    const align = i === 0 ? 'left' : i === arr.length - 1 ? 'right' : 'center';
    const tx = i === 0 ? sc.x + 3 : i === arr.length - 1 ? sc.x + sc.w - 3 : x;
    text(ctx, f < 1 ? `${f} MHz` : `${f}`, tx, sc.y + sc.h - 10, { size: 8.6, family: 'mono', color: 'rgba(206,226,246,0.55)', align });
  });
  // QP ve AVG limit eğrileri
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 150; i++) { const f = fMap(i / 150); const x = sc.x + (i / 150) * sc.w; const y = dbMap(qpLimit(f)); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
  ctx.strokeStyle = G; ctx.lineWidth = 2; ctx.setLineDash([7, 5]); ctx.stroke();
  ctx.beginPath();
  for (let i = 0; i <= 150; i++) { const f = fMap(i / 150); const x = sc.x + (i / 150) * sc.w; const y = dbMap(avgLimit(f)); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
  ctx.strokeStyle = withAlpha(A, 0.8); ctx.lineWidth = 1.6; ctx.setLineDash([3, 4]); ctx.stroke(); ctx.restore();
  text(ctx, 'QP limiti', sc.x + sc.w * 0.47, dbMap(56) - 8, { size: 9.4, family: 'mono', weight: 600, color: G });
  text(ctx, 'AVG limiti', sc.x + sc.w * 0.47, dbMap(46) - 8, { size: 9.4, family: 'mono', weight: 600, color: A });
  // emisyon izi
  const peak = (f, fc, amp, w) => amp * Math.exp(-((Math.log10(f) - Math.log10(fc)) ** 2) / (2 * w * w));
  const emis = (f) => {
    const noise = 24 + 3 * Math.sin(f * 97 + t * 3.5) + 2 * Math.sin(f * 213 - t * 2.1);
    return noise + peak(f, 0.4, 30, 0.06) + peak(f, 1.2, 36, 0.04) + peak(f, 3.6, 21, 0.035) + peak(f, 12, 18, 0.05) + peak(f, 22, 12, 0.04);
  };
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 200; i++) { const f = fMap(i / 200); const x = sc.x + (i / 200) * sc.w; const y = dbMap(emis(f)); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
  ctx.strokeStyle = B; ctx.lineWidth = 2.2; ctx.shadowColor = B; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
  // canlı tarama çizgisi
  const sweepU = mod(t * 0.2, 1);
  const sx = sc.x + sweepU * sc.w;
  line(ctx, sx, sc.y, sx, sc.y + sc.h, { color: withAlpha(A, 0.55), lw: 1.4 });
  glowDot(ctx, sx, dbMap(emis(fMap(sweepU))), 4, A, 12, 0.9);

  // Alt okumalar
  const cards = [
    { l: '56 dBµV KARŞILIĞI', v: '0,631 mV · −51,0 dBm', s: 'V = 631 µV · P = V²/50', c: A },
    { l: 'SINIF B · 0,15–0,5 MHz', v: '66 → 56 dBµV', s: 'QP · logaritmik doğrusal azalma', c: B },
    { l: 'SINIF B · 0,5–5 MHz', v: '56 dBµV', s: 'AVG limiti 10 dB daha düşük (46)', c: G },
    { l: 'SINIF B · 5–30 MHz', v: '60 dBµV', s: 'QP · AVG 50 dBµV', c: V },
  ];
  cards.forEach((c, i) => H.readout(ctx, 90 + i * 358, 584, 340, 96, c.l, c.v, { color: c.c, sub: c.s, size: i === 0 ? 18 : 20 }));
}

function scene2(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Antenler, Alan ve Yayılan Emisyon', 'Uzak alanda E = √(30·P·G)/d. 10 mW kaynak 3 m’de 0,183 V/m = 105,2 dBµV/m üretir; 10 m’de 10,5 dB düşer. Sınıf B yayılan sınırı 10 m’de 30 / 37 dBµV/m’dir.');

  // Sol: anten yayılım diyagramı
  panel(ctx, 90, 222, 760, 340, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'YAYILAN ALAN · 10 mW · d = 3 m', 114, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 0.9 });
  const ax = 240, ay = 400;
  // verici anten (dipol)
  line(ctx, ax, ay - 46, ax, ay + 46, { color: A, lw: 4 });
  line(ctx, ax, ay + 46, ax, ay + 86, { color: 'rgba(220,236,252,0.4)', lw: 2 });
  circle(ctx, ax, ay, 5, { fill: A });
  // yayılan halkalar
  for (let i = 0; i < 4; i++) {
    const s = mod(t * 0.45 + i / 4, 1);
    circle(ctx, ax, ay, 40 + s * 300, { stroke: withAlpha(B, 0.42 * (1 - s)), lw: 2.2 });
  }
  // alıcı anten (log-periyodik benzeri)
  const rx = 660;
  for (let i = 0; i < 4; i++) {
    const hh = 34 - i * 6;
    line(ctx, rx + i * 14, ay - hh, rx + i * 14, ay + hh, { color: G, lw: 2 });
  }
  line(ctx, rx, ay, rx + 56, ay, { color: G, lw: 2.4 });
  // mesafe oku
  line(ctx, ax + 20, ay + 132, rx - 20, ay + 132, { color: 'rgba(255,255,255,0.3)', lw: 1.3 });
  arrow(ctx, rx - 20, ay + 132, ax + 20, ay + 132, { color: 'rgba(255,255,255,0.4)', lw: 1.3, head: 7, double: true });
  text(ctx, 'd = 3,0 m', (ax + rx) / 2, ay + 156, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(214,232,248,0.72)', align: 'center' });
  text(ctx, 'P = 10 mW · G = 1 (0 dBi)', ax, ay + 110, { size: 10, family: 'mono', weight: 600, color: A, align: 'center' });
  // alan vektörü
  const arrowPulse = 0.5 + 0.5 * Math.sin(t * 2.2);
  glowDot(ctx, rx, ay - 60, 4 + arrowPulse * 1.5, G, 12, 0.85);
  text(ctx, 'E = 0,183 V/m', rx - 20, ay - 92, { size: 11, family: 'mono', weight: 700, color: G, align: 'center' });
  // E alanı canlı dalga
  for (let i = 0; i < 5; i++) {
    const s = mod(t * 0.35 + i / 5, 1);
    glowDot(ctx, lerp(ax + 50, rx - 20, s), ay + 60 + 18 * Math.sin(s * 12 + t * 3), 2.8, withAlpha(B, 0.8), 8, Math.sin(s * Math.PI) * 0.7);
  }
  text(ctx, 'E = √(30 · P · G) / d', 114, 538, { size: 13, family: 'mono', weight: 700, color: '#f4f8fd' });

  // Sağ: mesafe grafiği + sınırlar
  panel(ctx, 880, 222, 630, 340, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'ALAN ŞİDDETİ – MESAFE', 904, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 0.9 });
  const gx = 950, gy = 280, gw = 520, gh = 210;
  line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.22)', lw: 1.3 });
  line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.22)', lw: 1.3 });
  // y: 60..120 dBµV/m, x: 1..30 m log
  const mapX = (d) => gx + ((Math.log10(d) - Math.log10(1)) / Math.log10(30)) * gw;
  const mapY = (db) => gy + gh - ((clamp(db, 60, 120) - 60) / 60) * gh;
  [60, 80, 100, 120].forEach((db) => { const y = mapY(db); line(ctx, gx, y, gx + gw, y, { color: 'rgba(255,255,255,0.05)', lw: 1 }); text(ctx, `${db}`, gx - 8, y + 4, { size: 8.8, family: 'mono', color: 'rgba(206,226,246,0.5)', align: 'right' }); });
  [1, 3, 10, 30].forEach((d) => { const x = mapX(d); line(ctx, x, gy + gh, x, gy + gh + 5, { color: 'rgba(255,255,255,0.3)', lw: 1 }); text(ctx, `${d} m`, x, gy + gh + 20, { size: 9, family: 'mono', color: 'rgba(206,226,246,0.55)', align: 'center' }); });
  // E(d) = 105.2 - 20log(d/3) dBµV/m = 20log(√(0.3)/d /1e-6)
  const Edb = (d) => 20 * Math.log10(Math.sqrt(30 * 0.01) / d / 1e-6);
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 100; i++) { const d = 10 ** (i / 100 * Math.log10(30)); const px = mapX(d), py = mapY(Edb(d)); if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
  ctx.strokeStyle = B; ctx.lineWidth = 2.8; ctx.shadowColor = B; ctx.shadowBlur = 12; ctx.stroke(); ctx.restore();
  // sınır çizgileri 30 ve 37 dBµV/m (10m)
  line(ctx, gx, mapY(37), gx + gw, mapY(37), { color: withAlpha(R, 0.65), lw: 1.5, dash: [5, 4] });
  text(ctx, 'Sınıf B 10 m: 30 / 37 dBµV/m', gx + gw - 8, mapY(37) - 8, { size: 9.6, family: 'mono', weight: 600, color: R, align: 'right' });
  // 3 m ve 10 m noktaları
  glowDot(ctx, mapX(3), mapY(Edb(3)), 4.8, G, 12, 1);
  text(ctx, '3 m: 105,2', mapX(3) + 8, mapY(Edb(3)) - 10, { size: 9.8, family: 'mono', weight: 600, color: G });
  glowDot(ctx, mapX(10), mapY(Edb(10)), 4.8, A, 12, 1);
  text(ctx, '10 m: 94,8', mapX(10) + 8, mapY(Edb(10)) - 10, { size: 9.8, family: 'mono', weight: 600, color: A });
  // canlı tarama
  const scanD = 10 ** (mod(t * 0.12, 1) * Math.log10(30));
  glowDot(ctx, mapX(Math.max(1, scanD)), mapY(Edb(Math.max(1, scanD))), 3, withAlpha(B, 0.85), 8, 0.8);
  // anten notu
  text(ctx, 'Çift konili (30–300 MHz) · log-periyodik (300 MHz–1 GHz) · boynuz anten', 904, 548, { size: 10, family: 'mono', color: 'rgba(214,232,248,0.65)' });

  // Alt kartlar
  const cards = [
    { l: '10 mW · 3 m', v: '0,183 V/m', s: '105,2 dBµV/m · E = √0,3 / 3', c: G },
    { l: '10 mW · 10 m', v: '0,0548 V/m', s: '94,8 dBµV/m · mesafe 3,33× → −10,5 dB', c: A },
    { l: '3 m SINIRI (10 m’den)', v: '40,5 / 47,5 dBµV/m', s: '30/37 dBµV/m + 10,5 dB (20·log 10/3)', c: R },
    { l: 'UZAK ALAN', v: 'd > 2D²/λ', s: 'ışın bölgesi; E ve H dik, E/H = 377 Ω', c: B },
  ];
  cards.forEach((c, i) => H.readout(ctx, 90 + i * 358, 584, 340, 96, c.l, c.v, { color: c.c, sub: c.s, size: i === 2 ? 17 : 20 }));
}

function scene3(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Alan Probu ve Ön Uygunluk', 'Yakın alan probu PCB üzerindeki kaynakları haritalar. Ön uygunlukta E = V + AF + CL: 20 + 15 + 2 = 37 dBµV/m; 40,5 sınırına marj 3,5 dB, 6 dB hedef için 2,5 dB iyileştirme gerekir.');

  // Sol: PCB yakın alan taraması
  panel(ctx, 90, 222, 720, 330, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'YAKIN ALAN TARAMASI · PCB', 114, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  const bx = 130, by = 280, bw = 420, bh = 236;
  roundRect(ctx, bx, by, bw, bh, 10); ctx.fillStyle = 'rgba(10,30,28,0.92)'; ctx.fill(); ctx.strokeStyle = 'rgba(110,231,168,0.32)'; ctx.lineWidth = 1.4; ctx.stroke();
  // yollar ve çipler
  for (let i = 0; i < 4; i++) line(ctx, bx + 20, by + 44 + i * 48, bx + bw - 20, by + 44 + i * 48, { color: i === 1 ? withAlpha(A, 0.7) : 'rgba(255,255,255,0.14)', lw: i === 1 ? 3 : 1.6 });
  roundRect(ctx, bx + 90, by + 70, 80, 54, 6); ctx.fillStyle = 'rgba(9,14,24,0.95)'; ctx.fill(); ctx.strokeStyle = 'rgba(206,226,246,0.35)'; ctx.lineWidth = 1.2; ctx.stroke();
  roundRect(ctx, bx + 250, by + 126, 96, 44, 6); ctx.fillStyle = 'rgba(9,14,24,0.95)'; ctx.fill(); ctx.strokeStyle = 'rgba(206,226,246,0.3)'; ctx.lineWidth = 1.2; ctx.stroke();
  text(ctx, 'CLK', bx + 130, by + 102, { size: 9.4, family: 'mono', weight: 600, color: 'rgba(214,232,248,0.7)', align: 'center' });
  // sıcak noktalar
  const spots = [[bx + 130, by + 92, 48, A, 0.55], [bx + 300, by + 150, 56, R, 0.48], [bx + 330, by + 66, 34, B, 0.32]];
  spots.forEach(([sx, sy, r, c, a], i) => H.heatSpot(ctx, sx, sy, r * (0.88 + 0.12 * Math.sin(t * 1.6 + i)), c, a * (0.78 + 0.22 * Math.sin(t * 2 + i))));
  // tarama probu (canlı hareket)
  const px = bx + 40 + mod(t * 0.22, 1) * (bw - 80);
  const py = by + 40 + 80 * (0.5 + 0.5 * Math.sin(t * 0.65));
  circle(ctx, px, py, 12, { stroke: withAlpha(G, 0.8), lw: 2.2 });
  glowDot(ctx, px, py, 3.6, G, 12, 0.9);
  line(ctx, px + 12, py - 8, px + 80, py - 54, { color: withAlpha(G, 0.55), lw: 2 });
  text(ctx, 'H-probu', px + 88, py - 60, { size: 9.4, family: 'mono', weight: 600, color: G });
  // sağ: spektrum mini penceresi
  const sc = H.screen(ctx, 590, 280, 196, 236, { label: 'ÖN TARAMA', sub: '30–300 MHz', color: B, cols: 4, rows: 6 });
  const spec = (u) => Math.max(-70 + 4 * Math.sin(u * 60 + t * 5), 30 * Math.exp(-((u - 0.35) ** 2) / 0.006)) - 42;
  H.trace(ctx, { ...sc }, (x) => clamp(spec(x) / 60, -1, 1), { color: A, lw: 2, amp: sc.h * 0.36, glow: 8 });

  // Sağ: anten faktörü hesabı
  H.resultBox(ctx, 840, 222, 670, 104, 'ANTEN FAKTÖRÜ İLE ALAN', 'E = V + AF + CL', { color: A, accent: B, sub: 'dBµV/m = dBµV + dB/m + dB' });
  H.readout(ctx, 840, 340, 214, 86, 'ALICI OKUMASI', '20,0 dBµV', { color: B, size: 19 });
  H.readout(ctx, 1066, 340, 214, 86, 'ANTEN FAKTÖRÜ', '15,0 dB/m', { color: V, size: 19 });
  H.readout(ctx, 1292, 340, 218, 86, 'KABLO KAYBI', '2,0 dB', { color: G, size: 20 });
  H.readout(ctx, 840, 440, 670, 92, 'HESAPLANAN ALAN', '20 + 15 + 2 = 37,0 dBµV/m', { color: A, sub: 'sınır 40,5 dBµV/m → marj yalnızca 3,5 dB', size: 22 });
  // marj çubuğu
  panel(ctx, 840, 548, 670, 132, { r: 16, fill: 'rgba(9,15,27,0.86)', stroke: withAlpha(R, 0.3), lw: 1.2 });
  text(ctx, 'ÖN UYGUNLUK MARJI · HEDEF ≥ 6 dB', 862, 576, { size: 10, family: 'mono', weight: 700, color: A, ls: 0.8 });
  const barX = 862, barW = 520, barY = 596;
  roundRect(ctx, barX, barY, barW, 18, 9); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
  const emFrac = 37 / 45;
  roundRect(ctx, barX, barY, barW * emFrac, 18, 9); ctx.fillStyle = withAlpha(R, 0.72); ctx.fill();
  const targetFrac = (40.5 - 6) / 45;
  line(ctx, barX + barW * targetFrac, barY - 8, barX + barW * targetFrac, barY + 26, { color: G, lw: 2 });
  text(ctx, '6 dB hedef: 34,5 dBµV/m', barX + barW * targetFrac, barY + 42, { size: 9.6, family: 'mono', weight: 600, color: G, align: 'center' });
  text(ctx, 'ölçülen 37,0 → 2,5 dB daha düşmeli', barX + 4, barY + 42, { size: 9.6, family: 'mono', weight: 600, color: R });
  text(ctx, 'sınır 40,5 dBµV/m', barX + barW, barY + 42, { size: 9.6, family: 'mono', weight: 600, color: 'rgba(214,232,248,0.7)', align: 'right' });

  // Alt kartlar
  const cards = [
    { l: 'YAKIN ALAN PROBU', v: 'H / E probu', s: 'PCB üzerinde kaynak haritası · hızlı ön tarama', c: G },
    { l: 'ANTEN FAKTÖRÜ', v: 'AF = E / V', s: 'dBµV/m = dBµV + dB/m + kablo kaybı', c: V },
    { l: 'MARJ', v: '3,5 dB < 6 dB', s: 'ön uygunluk hedefi sağlanmadı', c: R },
    { l: 'AKREDİTE TEST', v: 'ön uygunluk ≠ sertifikasyon', s: 'risk azaltır, nihai testin yerini tutmaz', c: B },
  ];
  cards.forEach((c, i) => H.readout(ctx, 90 + i * 358, 584, 340, 96, c.l, c.v, { color: c.c, sub: c.s, size: 19 }));
}

function scene4(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Saha Testi ve Ölçüm Belirsizliği', 'Alan probu farklı yönlerden gelen alanları toplar. Beş noktanın okuması 2,1 · 2,4 · 2,0 · 2,6 · 2,4 V/m ise ortalama 2,3, etkin değer 2,31 V/m olur; karar belirsizlikle birlikte verilir.');

  // Sol: saha ölçüm haritası
  panel(ctx, 90, 222, 760, 340, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'SAHA ÖLÇÜMÜ · 5 NOKTA', 114, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  const gx = 130, gy = 286, gw = 440, gh = 226;
  roundRect(ctx, gx, gy, gw, gh, 12); ctx.fillStyle = 'rgba(7,22,26,0.9)'; ctx.fill(); ctx.strokeStyle = 'rgba(90,215,232,0.22)'; ctx.lineWidth = 1.2; ctx.stroke();
  for (let i = 1; i < 6; i++) { line(ctx, gx + (gw * i) / 6, gy, gx + (gw * i) / 6, gy + gh, { color: 'rgba(255,255,255,0.05)', lw: 1 }); line(ctx, gx, gy + (gh * i) / 6, gx + gw, gy + (gh * i) / 6, { color: 'rgba(255,255,255,0.05)', lw: 1 }); }
  const pts = [
    { x: 0.18, y: 0.3, v: 2.1 }, { x: 0.44, y: 0.18, v: 2.4 }, { x: 0.36, y: 0.68, v: 2.0 },
    { x: 0.72, y: 0.38, v: 2.6 }, { x: 0.84, y: 0.76, v: 2.4 },
  ];
  pts.forEach((p, i) => {
    const px = gx + p.x * gw, py = gy + p.y * gh;
    const on = Math.abs(mod(t * 0.25 + i / 5, 1) - 0.5) < 0.14;
    H.heatSpot(ctx, px, py, on ? 54 : 40, p.v >= 2.6 ? A : B, on ? 0.45 : 0.26);
    circle(ctx, px, py, on ? 8 : 6, { fill: withAlpha(p.v >= 2.6 ? A : B, 0.92), stroke: '#fff', lw: 1.2 });
    text(ctx, `${H.num(p.v, 1)} V/m`, px, py - 18, { size: 10.5, family: 'mono', weight: 700, color: '#eef7ff', align: 'center' });
  });
  // gezici alan probu (canlı)
  const u = mod(t * 0.16, 1);
  const px = gx + 0.1 * gw + u * 0.82 * gw;
  const py = gy + gh * 0.5 + 0.3 * gh * Math.sin(u * TAU * 1.5);
  circle(ctx, px, py, 16, { stroke: withAlpha(G, 0.8), lw: 2 });
  glowDot(ctx, px, py, 3, G, 10, 0.9);
  text(ctx, 'izotropik prob', px + 20, py - 16, { size: 9.2, family: 'mono', weight: 600, color: G });

  // Sağ: istatistik ve belirsizlik
  H.resultBox(ctx, 880, 222, 630, 100, 'ORTALAMA ALAN', '2,30 V/m', { color: B, accent: A, sub: '(2,1 + 2,4 + 2,0 + 2,6 + 2,4) / 5 = 2,30 V/m' });
  H.readout(ctx, 880, 336, 305, 96, 'ETKİN DEĞER (RMS)', '2,31 V/m', { color: A, sub: '√((2,1²+2,4²+2,0²+2,6²+2,4²)/5) = √5,338', size: 24 });
  H.readout(ctx, 1197, 336, 313, 96, 'GENİŞLETİLMİŞ BELİRSİZLİK', 'U = 1,4 dB (k=2)', { color: V, sub: 'prob + alıcı + konumlandırma', size: 19 });
  // karar bandı
  panel(ctx, 880, 448, 630, 114, { r: 16, fill: 'rgba(9,15,27,0.86)', stroke: withAlpha(G, 0.28), lw: 1.2 });
  text(ctx, 'KARAR KURALI · KORUMA BANTLI', 902, 474, { size: 10, family: 'mono', weight: 700, color: A, ls: 0.8 });
  const barX = 902, barW = 586, barY = 494;
  // ölçüm 2.31 V/m, limit 3.0 V/m (örnek) with uncertainty band
  roundRect(ctx, barX, barY, barW, 16, 8); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
  const limitFrac = 0.86;
  roundRect(ctx, barX, barY, barW * limitFrac, 16, 8); ctx.fillStyle = withAlpha(G, 0.28); ctx.fill();
  line(ctx, barX + barW * limitFrac, barY - 6, barX + barW * limitFrac, barY + 24, { color: R, lw: 2 });
  const valFrac = 0.62 + 0.02 * Math.sin(t * 1.4);
  glowDot(ctx, barX + barW * valFrac, barY + 8, 5, B, 12, 1);
  // belirsizlik bandı (±%)
  const bandPx = 0.05 * barW;
  ctx.save(); ctx.strokeStyle = withAlpha(V, 0.85); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(barX + barW * valFrac - bandPx, barY + 8); ctx.lineTo(barX + barW * valFrac + bandPx, barY + 8); ctx.stroke(); ctx.restore();
  text(ctx, 'ölçüm ± U', barX + barW * valFrac, barY + 40, { size: 9.4, family: 'mono', weight: 600, color: V, align: 'center' });
  text(ctx, 'teslim limiti', barX + barW * limitFrac, barY - 12, { size: 9.2, family: 'mono', weight: 600, color: R, align: 'right' });

  // Alt kartlar
  const cards = [
    { l: 'NOKTA OKUMALARI', v: '2,1 · 2,4 · 2,0 · 2,6 · 2,4', s: 'V/m · beş nokta', c: B },
    { l: 'ORTALAMA / RMS', v: '2,30 / 2,31 V/m', s: 'RMS her zaman ortalamadan büyüktür', c: G },
    { l: 'BELİRSİZLİK', v: 'U = 1,4 dB', s: 'k=2 · prob kalibrasyonu + alıcı + konum', c: V },
    { l: 'KORUMA BANDI', v: 'kararı güvenli kıl', s: 'belirsizlik sınırın yakınındaysa iddia etme', c: A },
  ];
  cards.forEach((c, i) => H.readout(ctx, 90 + i * 358, 584, 340, 96, c.l, c.v, { color: c.c, sub: c.s, size: i === 0 ? 16 : 20 }));
}

export function renderCh09(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
