// Bölüm 12 — Derin Uzay ve Gelecek (4 sahne)
import * as D from '../engine/draw.js';
import * as O from '../engine/orbit.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// --- s1 Mars ışık süresi -----------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Işık Hızı ve Mars: Derin Uzay Gecikmesi', 'Dünya–Mars 55–400 milyon km: tek yönlü 3–22 dakika, gidiş-dönüş 6–44 dakika.');
  const L = { x: 70, y: 186, w: 840, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'GÖRECE YÖRÜNGELER · GÜNEŞ MERKEZLİ (ÖLÇEKLİ DEĞİL)', L.x + 24, L.y + 30, { size: 10.4, family: 'mono', weight: 600, color: b, ls: 1.0 });
  ctx.save();
  D.roundRect(ctx, L.x + 1, L.y + 1, L.w - 2, L.h - 2, 20); ctx.clip();
  const sx = L.x + 272, sy = L.y + 268, AU = 165;
  // Güneş
  const sg = ctx.createRadialGradient(sx, sy, 4, sx, sy, 72);
  sg.addColorStop(0, 'rgba(255,236,180,1)'); sg.addColorStop(0.4, 'rgba(255,190,90,0.6)'); sg.addColorStop(1, 'rgba(255,150,60,0)');
  ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(sx, sy, 72, 0, TAU); ctx.fill();
  D.circle(ctx, sx, sy, 24, { fill: '#ffd98a' });
  D.text(ctx, 'Güneş', sx, sy + 44, { size: 10.4, family: 'mono', color: '#ffd98a', align: 'center' });
  // Yörünge elipsleri (görece: Dünya 1 AU, Mars ≈1,5 AU)
  const eOrb = { rx: AU, ry: 135 }, mOrb = { rx: 250, ry: 205 };
  ctx.save();
  ctx.strokeStyle = withAlpha(b, 0.32); ctx.lineWidth = 1.4; ctx.setLineDash([4, 6]);
  ctx.beginPath(); ctx.ellipse(sx, sy, eOrb.rx, eOrb.ry, 0, 0, TAU); ctx.stroke();
  ctx.strokeStyle = withAlpha('#ff9b6a', 0.32);
  ctx.beginPath(); ctx.ellipse(sx, sy, mOrb.rx, mOrb.ry, 0, 0, TAU); ctx.stroke();
  ctx.restore();
  // Gezegen konumları (yörünge hızları farklı; görece)
  const eAng = -0.3 + t * 0.28, mAng = 0.5 + t * 0.15;
  const ex = sx + Math.cos(eAng) * eOrb.rx, ey = sy + Math.sin(eAng) * eOrb.ry;
  const mx = sx + Math.cos(mAng) * mOrb.rx, my = sy + Math.sin(mAng) * mOrb.ry;
  // Mesafe hesabı: görece dairesel model; gerçek eliptik yörüngelerde 55–400 milyon km
  const distPx = Math.hypot(mx - ex, my - ey);
  const distMkm = distPx / AU * 149.6;
  const lightMin = distMkm * 1e6 / O.C_LIGHT / 60;
  // Işık hattı
  D.line(ctx, ex, ey, mx, my, { color: withAlpha('#ff9b6a', 0.35), lw: 1.8, dash: [6, 6] });
  for (let k = 0; k < 5; k++) {
    const ph = mod(t * 0.25 + k / 5, 1);
    D.glowDot(ctx, lerp(ex, mx, ph), lerp(ey, my, ph), 3.4, ph < 0.5 ? b : '#ffb454', 12, Math.min(1, ph * 7, (1 - ph) * 7) * 0.9);
  }
  // Dünya & Mars
  O.drawEarth(ctx, ex, ey, 24, { spin: t * 0.15, tilt: -0.2, accent: a, accent2: b, grid: false, atmosphere: true });
  D.tag(ctx, ex, ey + 48, 'DÜNYA', { color: '#06131c', bg: b, size: 9.6, weight: 700, upper: true, align: 'center' });
  D.circle(ctx, mx, my, 18, { fill: '#c9613a', stroke: '#ffb18c', lw: 1.6 });
  D.circle(ctx, mx - 5, my - 4, 4, { fill: 'rgba(255,220,190,0.45)' });
  D.circle(ctx, mx + 6, my + 5, 3, { fill: 'rgba(120,40,20,0.45)' });
  D.tag(ctx, mx, my - 32, 'MARS', { color: '#1a0c08', bg: '#ff9b6a', size: 9.6, weight: 700, upper: true, align: 'center' });
  // Mesafe etiketi
  D.tag(ctx, (ex + mx) / 2, (ey + my) / 2 - 26, `${distMkm.toFixed(0)} milyon km · ışık ${lightMin.toFixed(1)} dk`, { color: '#eef5ff', bg: 'rgba(8,13,24,0.92)', border: withAlpha(b, 0.35), size: 10.4, align: 'center', upper: false });
  ctx.restore();
  // Alt bilgi
  D.text(ctx, 'En yakın 55 milyon km (≈ 3,1 dk) · en uzak 400 milyon km (≈ 22,2 dk) → gidiş-dönüş 6–44 dk', L.x + 24, L.y + 512, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.62)' });

  // Sağ: sayaç + fotoğraf
  const P = { x: 940, y: 178, w: 600, h: 268 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 22 });
  D.text(ctx, 'IŞIK SÜRESİ = d / c', P.x + 26, P.y + 34, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  D.text(ctx, `${distMkm.toFixed(0)} milyon km`, P.x + 26, P.y + 82, { size: 32, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.5 });
  const cards = [
    ['TEK YÖNLÜ', `${lightMin.toFixed(1)} dk`],
    ['GİDİŞ-DÖNÜŞ', `${(lightMin * 2).toFixed(1)} dk`],
  ];
  cards.forEach((c, i) => {
    const xx = P.x + 26 + i * 272, yy = P.y + 108;
    D.panel(ctx, xx, yy, 256, 72, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
    D.text(ctx, c[0], xx + 16, yy + 24, { size: 9.4, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.55)', ls: 0.6 });
    D.text(ctx, c[1], xx + 16, yy + 54, { size: 25, family: 'display', weight: 600, color: '#f5f9fe' });
  });
  D.text(ctx, 'Gerçek zamanlı joystick imkânsız: araç otonom, komutlar önceden gönderilir.', P.x + 26, P.y + 218, { size: 10.8, family: 'mono', color: 'rgba(206,222,244,0.62)' });
  D.text(ctx, 'NASA DSN: Goldstone · Madrid · Canberra çanakları kesintisiz bağlantı kurar.', P.x + 26, P.y + 242, { size: 10.4, family: 'mono', color: b });
  // Fotoğraf: Earthrise
  const F = { x: 940, y: 470, w: 600, h: 274 };
  D.panel(ctx, F.x, F.y, F.w, F.h, { fill: 'rgba(6,11,22,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.photoCard(ctx, 'img/history/earthrise.webp', F.x + 12, F.y + 12, 278, 200, {
    r: 12, accent: b, stroke: withAlpha(b, 0.35), alignY: 0.45, t, kenBurns: 0.05, badge: 'APOLLO 8 · 1968', shadow: false,
  });
  D.text(ctx, 'Earthrise', F.x + 308, F.y + 46, { size: 22, family: 'display', weight: 600, color: '#f6f9fd', ls: -0.4 });
  D.paragraph(ctx, 'Apollo 8 mürettebatının 24 Aralık 1968’de Ay yörüngesinden çektiği “Doğuş”: Dünya’nın kırılganlığını gösteren derin uzay perspektifi.', F.x + 308, F.y + 78, 268, { size: 12, weight: 500, color: 'rgba(220,232,247,0.8)', lh: 1.5, maxLines: 5 });
  D.text(ctx, 'Foto: NASA / Apollo 8 (Bill Anders) · Public domain, Wikimedia Commons', F.x + 308, F.y + 236, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.52)', maxWidth: 268 });
  D.text(ctx, 'Derin uzayda ışık hızı bile sabır ister.', F.x + 16, F.y + 246, { size: 10.8, family: 'mono', color: withAlpha(b, 0.8) });
}

// --- s2 Lazer haberleşme -----------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Lazer Haberleşme: Işıkla Veri Taşımak', 'Aynı çapta optik hüzme radyodan on binlerce kat dar; DSOC 31 milyon km’den 267 Mbit/s gösterdi.');
  // Sol: uzay-yer lazer bağı
  const L = { x: 70, y: 186, w: 830, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(4,8,17,0.88)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'OPTİK BAĞ: DAR HÜZME, YÜKSEK HIZ', L.x + 24, L.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 1.1 });
  // yıldızlar
  for (let i = 0; i < 46; i++) D.circle(ctx, L.x + 20 + rand(i * 3.1) * (L.w - 40), L.y + 60 + rand(i * 5.3) * 400, 0.8 + rand(i * 2.1), { fill: '#dfe9ff', alpha: 0.16 + 0.14 * Math.sin(t * 1.2 + i) });
  // Yer istasyonu teleskobu
  const sx = L.x + 130, sy = L.y + 448;
  D.polygon(ctx, [[sx, sy], [sx + 64, sy - 74], [sx + 92, sy - 74], [sx + 60, sy]], { fill: 'rgba(120,150,200,0.3)', stroke: 'rgba(226,238,253,0.5)', lw: 1.6 });
  D.circle(ctx, sx + 78, sy - 74, 28, { fill: 'rgba(12,22,40,0.95)', stroke: b, lw: 2 });
  D.circle(ctx, sx + 78, sy - 74, 13, { fill: 'rgba(90,215,232,0.35)', stroke: b, lw: 1.4 });
  D.text(ctx, 'yer teleskobu · D = 20 cm', sx + 10, sy + 28, { size: 10.4, family: 'mono', weight: 600, color: b });
  // Uzay aracı
  const px = L.x + 660, py = L.y + 150;
  D.polygon(ctx, [[px - 32, py - 20], [px + 24, py - 28], [px + 38, py + 12], [px - 20, py + 26]], { fill: 'rgba(20,36,64,0.95)', stroke: a, lw: 2 });
  D.roundRect(ctx, px - 44, py + 18, 44, 20, 4); ctx.fillStyle = 'rgba(108,140,255,0.3)'; ctx.fill(); ctx.strokeStyle = a; ctx.lineWidth = 1.2; ctx.stroke();
  D.roundRect(ctx, px + 18, py + 20, 44, 20, 4); ctx.fillStyle = 'rgba(108,140,255,0.3)'; ctx.fill(); ctx.strokeStyle = a; ctx.lineWidth = 1.2; ctx.stroke();
  D.text(ctx, 'Psyche · DSOC terminali', px, py - 44, { size: 10.6, family: 'mono', weight: 600, color: a, align: 'center' });
  // RF geniş hüzme hayaleti
  ctx.save();
  ctx.beginPath(); ctx.moveTo(sx + 78, sy - 74);
  ctx.lineTo(px - 40, py - 150); ctx.lineTo(px + 170, py + 100); ctx.closePath();
  ctx.fillStyle = withAlpha('#ff9b6a', 0.05); ctx.strokeStyle = withAlpha('#ff9b6a', 0.25); ctx.setLineDash([5, 7]); ctx.lineWidth = 1.3; ctx.stroke();
  ctx.restore();
  D.text(ctx, 'radyo hüzmesi (geniş)', px + 128, py + 92, { size: 10, family: 'mono', color: 'rgba(255,177,140,0.72)' });
  // Optik dar hüzme
  D.line(ctx, sx + 78, sy - 74, px - 10, py + 2, { color: withAlpha(b, 0.65), lw: 3.2 });
  D.line(ctx, sx + 78, sy - 74, px - 10, py + 2, { color: '#fff', lw: 1, alpha: 0.75, dash: [3, 8] });
  for (let k = 0; k < 6; k++) {
    const ph = mod(t * 0.42 + k / 6, 1);
    D.glowDot(ctx, lerp(sx + 78, px - 10, ph), lerp(sy - 74, py + 2, ph), 2.8, k % 2 ? b : '#fff', 12, Math.min(1, ph * 8, (1 - ph) * 8));
  }
  // bulut geçişi (sönümlenme döngüsü)
  const cloud = mod(t / 10, 1);
  if (cloud < 0.32) {
    const cxx = sx + 70 + cloud * 120, cyy = sy - 170;
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(cxx + i * 34, cyy + (i % 2) * 8, 28, 0, TAU); ctx.fillStyle = 'rgba(140,165,205,0.32)'; ctx.fill(); }
    D.text(ctx, 'bulut → optik bağ kesilir', sx + 40, sy - 214, { size: 10, family: 'mono', color: 'rgba(255,177,140,0.8)' });
  }
  // uydu yönelim titremesi
  const jitter = 0.5 + 0.5 * Math.sin(t * 3.1);
  D.panel(ctx, L.x + 24, L.y + 454, 330, 70, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
  D.text(ctx, 'HÜZME SAPMASI θ ≈ λ / D', L.x + 40, L.y + 480, { size: 9.6, family: 'mono', weight: 600, color: b });
  D.text(ctx, '1 550 nm / 20 cm = 7,75 µrad (radyonun ~25 000 katı dar)', L.x + 40, L.y + 506, { size: 9.8, family: 'mono', color: 'rgba(226,238,252,0.8)' });
  D.text(ctx, 'hizalama titremesi', L.x + 540, L.y + 490, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.58)' });
  D.roundRect(ctx, L.x + 540, L.y + 500, 200, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  D.roundRect(ctx, L.x + 540, L.y + 500, 200 * (0.15 + 0.5 * jitter * 0.6), 8, 4); ctx.fillStyle = '#f6b64e'; ctx.fill();

  // Sağ üst: DSN fotoğrafı
  const ph = { x: 930, y: 186, w: 610, h: 258 };
  D.panel(ctx, ph.x, ph.y, ph.w, ph.h, { fill: 'rgba(6,11,22,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.photoCard(ctx, 'img/history/dsn.webp', ph.x + 12, ph.y + 12, ph.w - 24, 200, {
    r: 12, accent: a, stroke: withAlpha(b, 0.35), alignY: 0.45, t: t + 1.4, kenBurns: 0.05, badge: 'DSN · 70 m', caption: 'Derin Uzay Ağı çanakları radyo ve optik altyapıyı taşır', shadow: false,
  });
  D.text(ctx, 'Foto: NASA · Goldstone Deep Space Communications Complex · Public domain, Wikimedia Commons', ph.x + 16, ph.y + 236, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.52)' });

  // Sağ alt: karşılaştırma
  const P = { x: 930, y: 464, w: 610, h: 280 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 20 });
  D.text(ctx, 'RADYO vs OPTİK · VERİ HIZI KARŞILAŞTIRMASI', P.x + 24, P.y + 30, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 1.0 });
  const bars = [
    { l: 'X bandı radyo (tipik derin uzay)', v: 0.3, txt: '≈ 0,1–1 Mbit/s', c: '#ff9b6a' },
    { l: 'DSOC optik (2023, 31 milyon km)', v: 267, txt: '267 Mbit/s', c: b },
  ];
  bars.forEach((bar, i) => {
    const yy = P.y + 58 + i * 62;
    D.text(ctx, bar.l, P.x + 26, yy + 18, { size: 11, family: 'mono', weight: 600, color: 'rgba(232,242,254,0.86)' });
    D.text(ctx, bar.txt, P.x + P.w - 26, yy + 18, { size: 12.4, family: 'mono', weight: 700, color: bar.c, align: 'right' });
    D.roundRect(ctx, P.x + 26, yy + 28, P.w - 52, 14, 7); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    const w = (P.w - 52) * clamp(Math.log10(bar.v + 0.1) / Math.log10(300), 0.04, 1) * (0.97 + 0.03 * Math.sin(t * 2 + i));
    const grad = ctx.createLinearGradient(P.x + 26, 0, P.x + 26 + w, 0); grad.addColorStop(0, withAlpha(bar.c, 0.5)); grad.addColorStop(1, withAlpha(bar.c, 0.9));
    D.roundRect(ctx, P.x + 26, yy + 28, w, 14, 7); ctx.fillStyle = grad; ctx.fill();
  });
  D.text(ctx, '11 Aralık 2023: 19 milyon mil (31 milyon km) uzaktan 267 Mbit/s video aktarımı.', P.x + 24, P.y + 190, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.66)' });
  D.text(ctx, 'Optik: Tek foton dedektörleri + dar hüzme; zorluk: bulut, hizalama, arka plan ışığı.', P.x + 24, P.y + 212, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.58)' });
  D.text(ctx, 'Gelecekte radyo + optik birlikte: Mars görevlerine yüksek çözünürlüklü video.', P.x + 24, P.y + 242, { size: 10.6, family: 'mono', weight: 600, color: b });
}

// --- s3 Yerçekimi desteği ----------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Gezegenler Arası Yörünge ve Yerçekimi Desteği', 'Hohmann ile Mars’a ≈ 259 gün; Voyager gibi araçlar gezegen çekiminden ödünç hız alır.');
  // Sol: yerçekimi desteği sahnesi
  const L = { x: 70, y: 186, w: 800, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.86)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'YERÇEKİMİ DESTEĞİ · GEZEGEN MERKEZLİ FRAME + HELIOSENTRİK KAZANÇ', L.x + 24, L.y + 30, { size: 9.8, family: 'mono', weight: 600, color: b, ls: 0.9 });
  ctx.save();
  D.roundRect(ctx, L.x + 1, L.y + 1, L.w - 2, L.h - 2, 20); ctx.clip();
  // Güneş (sol alt)
  const sx = L.x + 110, sy = L.y + 430;
  const sg = ctx.createRadialGradient(sx, sy, 4, sx, sy, 64); sg.addColorStop(0, 'rgba(255,236,180,1)'); sg.addColorStop(1, 'rgba(255,150,60,0)');
  ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(sx, sy, 64, 0, TAU); ctx.fill();
  D.circle(ctx, sx, sy, 22, { fill: '#ffd98a' });
  D.text(ctx, 'Güneş', sx, sy + 40, { size: 10.2, family: 'mono', color: '#ffd98a', align: 'center' });
  // Gezegen yörüngesi ve gezegen
  const gy = L.y + 252, gx = L.x + 470;
  ctx.save();
  ctx.strokeStyle = withAlpha('#ff9b6a', 0.26); ctx.lineWidth = 1.4; ctx.setLineDash([5, 6]);
  ctx.beginPath(); ctx.ellipse(sx, sy, 430, 260, -0.18, 0, Math.PI * 1.25); ctx.stroke();
  ctx.restore();
  const pgx = gx + Math.sin(t * 0.2) * 8, pgy = gy + Math.cos(t * 0.2) * 5;
  const pg = ctx.createRadialGradient(pgx - 20, pgy - 20, 4, pgx, pgy, 52);
  pg.addColorStop(0, '#f4d3a6'); pg.addColorStop(0.55, '#c98d5e'); pg.addColorStop(1, '#6f4229');
  D.circle(ctx, pgx, pgy, 46, { fill: pg, stroke: 'rgba(255,220,190,0.5)', lw: 1.4 });
  // bantlar
  for (let k = -2; k <= 2; k++) D.line(ctx, pgx - 38, pgy + k * 11, pgx + 38, pgy + k * 11, { color: 'rgba(110,60,36,0.35)', lw: 2.4 });
  D.tag(ctx, pgx, pgy - 68, 'Jüpiter · v_gezegen ≈ 13 km/s', { color: '#1a0f08', bg: '#f4d3a6', size: 9.8, weight: 700, upper: false, align: 'center' });
  // Hiperbolik geçiş yolu (gezegenin arkasından)
  const pathPts = [];
  for (let i = 0; i <= 80; i++) {
    const s = i / 80;
    const ang = lerp(-2.55, 1.15, s);
    const rr = 46 + 150 / (1 + 1.4 * Math.max(0, 0.5 - s) + 0.8 * Math.abs(s - 0.45) * 1.2);
    pathPts.push([pgx + Math.cos(ang) * (rr * 1.05), pgy + Math.sin(ang) * (rr * 0.72)]);
  }
  D.polygon(ctx, pathPts, { fill: null, closed: false, stroke: withAlpha(a, 0.3), lw: 1.6, dash: [4, 6] });
  // Hareketli uzay aracı
  const progT = mod(t / 11, 1);
  const pi = Math.min(79, Math.floor(progT * 80));
  const sp = pathPts[pi];
  for (let k = 1; k <= 10; k++) { const q = pathPts[Math.max(0, pi - k)]; D.circle(ctx, q[0], q[1], 3.4 - k * 0.26, { fill: a, alpha: 0.22 * (1 - k / 12) }); }
  O.drawSat(ctx, sp[0], sp[1], 0.55, { color: '#fff', color2: b, rot: 0.4, t });
  // Hız oku ve kazanç
  const boostP = clamp((progT - 0.35) / 0.45, 0, 1);
  const vHelio = lerp(10.0, 18.5, boostP);
  const vx0 = sp[0] + 30, vy0 = sp[1] - 6;
  D.arrow(ctx, vx0, vy0, vx0 + 52 + boostP * 22, vy0 - 24, { color: '#6ee7a8', lw: 2.6, head: 8 });
  D.panel(ctx, L.x + 500, L.y + 382, 276, 118, { fill: 'rgba(110,231,168,0.07)', stroke: 'rgba(110,231,168,0.3)', r: 14 });
  D.text(ctx, 'HELIOSENTRİK HIZ', L.x + 518, L.y + 410, { size: 9.4, family: 'mono', weight: 600, color: '#6ee7a8', ls: 0.6 });
  D.text(ctx, `${vHelio.toFixed(1)} km/s`, L.x + 518, L.y + 450, { size: 32, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.5 });
  D.text(ctx, boostP < 0.5 ? 'gezegen çekim alanına giriş' : 'gezegenin arkasından çıkış: hız arttı', L.x + 518, L.y + 480, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.65)' });
  ctx.restore();
  D.text(ctx, 'Gezegen merkezli çerçevede giriş ve çıkış hızı aynıdır (v∞); yön değişimi Güneş merkezli hızı artırır.', L.x + 24, L.y + 512, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.62)' });

  // Sağ: Hohmann Earth→Mars + notlar
  const P = { x: 900, y: 178, w: 640, h: 284 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 20 });
  D.text(ctx, 'DÜNYA → MARS HOHMANN TRANSFERİ', P.x + 24, P.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const hx = P.x + 140, hy = P.y + 148;
  D.circle(ctx, hx, hy, 15, { fill: '#ffd98a' });
  D.circle(ctx, hx, hy, 66, { stroke: withAlpha(b, 0.45), lw: 1.4, dash: [4, 5] });
  D.circle(ctx, hx, hy, 100, { stroke: withAlpha('#ff9b6a', 0.45), lw: 1.4, dash: [4, 5] });
  // transfer elipsi (güneş odaklı yarım elips)
  ctx.save();
  ctx.beginPath(); ctx.ellipse(hx + 26, hy, 72, 70, 0, Math.PI * 0.72, Math.PI * 1.28); ctx.strokeStyle = a; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.restore();
  D.text(ctx, 'Dünya', hx + 48, hy - 54, { size: 10, family: 'mono', weight: 600, color: b });
  D.text(ctx, 'Mars', hx - 100, hy + 12, { size: 10, family: 'mono', weight: 600, color: '#ffb18c' });
  const phT = mod(t / 9, 1);
  const angT = lerp(Math.PI * 1.28, Math.PI * 0.72, 1 - phT * 0.5);
  D.circle(ctx, hx + 26 + Math.cos(angT) * 72, hy + Math.sin(angT) * 70, 4.5, { fill: '#fff', stroke: a, lw: 1.5 });
  D.text(ctx, '≈ 259 gün', hx, hy + 118, { size: 12, family: 'mono', weight: 600, color: '#f4f8fd', align: 'center' });
  // sağ notlar
  const notes = [
    ['Fırlatma penceresi', 'Dünya–Mars kavuşum dönemi ≈ 26 ay (780 gün)'],
    ['Hohmann süresi', 'Yarım elips ≈ 259 gün; en az enerji'],
    ['Yerçekimi desteği', 'Δv ≈ 2·v∞·sin(Δθ/2); gezegen momentumundan ödünç'],
    ['Örnekler', 'Voyager 2 · Cassini · MESSENGER · Parker Solar Probe'],
  ];
  notes.forEach((n, i) => {
    const yy = P.y + 54 + i * 50;
    D.panel(ctx, P.x + 300, yy, P.w - 324, 42, { fill: 'rgba(255,255,255,0.028)', stroke: 'rgba(255,255,255,0.06)', r: 9 });
    D.text(ctx, n[0], P.x + 312, yy + 17, { size: 9.6, family: 'mono', weight: 700, color: b });
    D.text(ctx, n[1], P.x + 312, yy + 34, { size: 9.8, family: 'mono', color: 'rgba(222,234,248,0.76)', maxWidth: P.w - 348 });
  });

  // Alt panel: formül kutusu
  const B = { x: 900, y: 476, w: 640, h: 268 };
  D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 20 });
  D.text(ctx, 'YERÇEKİMİ DESTEĞİ NASIL HESAPLANIR?', B.x + 24, B.y + 32, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.1 });
  D.text(ctx, 'Δv ≈ 2 · v∞ · sin(Δθ / 2)', B.x + 24, B.y + 76, { size: 26, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.4 });
  D.paragraph(ctx, 'Gezegene göre yaklaşma ve uzaklaşma hızı v∞ aynı büyüklüktedir; ancak yörünge bükülmesi Δθ kadar döndürür. Gezegenin Güneş çevresindeki hızıyla vektörel toplandığında aracın heliosentrik hızı değişir: gezegenin arkasından geçişte hız artar, önünden geçişte azalır.', B.x + 24, B.y + 112, B.w - 48, { size: 12.2, weight: 500, color: 'rgba(220,232,247,0.82)', lh: 1.52, maxLines: 4 });
  D.panel(ctx, B.x + 24, B.y + 196, B.w - 48, 48, { fill: 'rgba(90,215,232,0.06)', stroke: withAlpha(b, 0.24), r: 10 });
  D.text(ctx, 'Örnek: v∞ = 6 km/s, Δθ = 60° → Δv = 2·6·sin30° = 6 km/s (yakıt harcamadan!)', B.x + 40, B.y + 224, { size: 10.8, family: 'mono', weight: 600, color: b });
}

// --- s4 Mega takımyıldızlar --------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Mega Takımyıldızlar ve Geleceğin Uyduları', 'Binlerce alçak yörünge uydusu lazer bağlantılarla örülü bir ağ omurgası kuruyor; yönetişim yeni sınav.');
  // Sol: takımyıldız ve mesh
  const L = { x: 70, y: 186, w: 820, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(4,8,17,0.88)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'LEO MEGA TAKIMYILDIZ · LAZER MESH + YER BAĞLANTILARI', L.x + 24, L.y + 30, { size: 10.4, family: 'mono', weight: 600, color: b, ls: 1.0 });
  const cx = L.x + 410, cy = L.y + 290, R = 96;
  O.drawEarth(ctx, cx, cy, R, { spin: t * 0.07, tilt: -0.24, sunAngle: -0.42 + 0.15 * Math.sin(t * 0.1), accent: a, accent2: b });
  // LEO kabuğu (gerçek ölçek: 550 km → 1.086R)
  const shell = R * 1.086;
  D.circle(ctx, cx, cy, shell, { stroke: withAlpha(b, 0.28), lw: 1.4, dash: [3, 5] });
  // uydular (kabuk üzerinde dağılmış, yavaş dönen)
  const sats = [];
  for (let i = 0; i < 42; i++) {
    const ang = (i / 42) * TAU + t * (0.28 + (i % 3) * 0.04);
    const rr = shell + (i % 3 === 0 ? 14 : i % 3 === 1 ? 0 : -10);
    const tilt = (i % 5) * 0.14 * Math.sin(ang * 2 + i);
    sats.push({ x: cx + Math.cos(ang) * rr, y: cy + Math.sin(ang) * rr * (0.92 + 0.08 * (i % 4) * 0.25) + tilt * 4, ang, i });
  }
  // Yer istasyonları (yüzeyde)
  const stations = [{ a: 0.5, l: 'İstanbul' }, { a: 2.4, l: 'Goldstone' }, { a: 4.3, l: 'Svalbard' }];
  const stPts = stations.map((st) => ({ x: cx + Math.cos(st.a) * R, y: cy + Math.sin(st.a) * R, l: st.l, a: st.a }));
  // ISL lazer bağlantıları (komşu uydular arası)
  for (let i = 0; i < sats.length; i++) {
    const s1 = sats[i], s2 = sats[(i + 1) % sats.length], s3 = sats[(i + 7) % sats.length];
    D.line(ctx, s1.x, s1.y, s2.x, s2.y, { color: withAlpha(a, 0.18), lw: 1 });
    D.line(ctx, s1.x, s1.y, s3.x, s3.y, { color: withAlpha(b, 0.12), lw: 1 });
    if (i % 6 === 0) {
      const ph = mod(t * 0.5 + i * 0.1, 1);
      D.glowDot(ctx, lerp(s1.x, s3.x, ph), lerp(s1.y, s3.y, ph), 2.4, b, 8, 0.8);
    }
  }
  // Uydular
  sats.forEach((s) => {
    D.circle(ctx, s.x, s.y, 2.1 + (s.i % 4 === 0 ? 1 : 0), { fill: s.i % 3 === 0 ? '#fff' : s.i % 3 === 1 ? b : a, alpha: 0.88 });
  });
  // Yer bağlantıları
  stPts.forEach((st, i) => {
    D.circle(ctx, st.x, st.y, 5, { fill: '#f6b64e', stroke: '#07101a', lw: 1.4 });
    D.text(ctx, st.l, st.x, st.y + 22, { size: 9.4, family: 'mono', weight: 600, color: '#f6b64e', align: 'center' });
    const nearest = sats.reduce((best, s) => (Math.hypot(s.x - st.x, s.y - st.y) < Math.hypot(best.x - st.x, best.y - st.y) ? s : best), sats[0]);
    D.line(ctx, st.x, st.y, nearest.x, nearest.y, { color: withAlpha('#f6b64e', 0.5), lw: 1.5, dash: [3, 4] });
    for (let k = 0; k < 2; k++) { const ph = mod(t * 0.7 + k * 0.5 + i * 0.2, 1); D.glowDot(ctx, lerp(st.x, nearest.x, ph), lerp(st.y, nearest.y, ph), 2.8, '#ffd166', 8, 0.85); }
  });
  // Doğrudan telefona uydu
  const phoneX = L.x + 128, phoneY = L.y + 352;
  D.roundRect(ctx, phoneX - 16, phoneY - 28, 32, 56, 7); ctx.fillStyle = 'rgba(10,18,32,0.95)'; ctx.fill(); ctx.strokeStyle = b; ctx.lineWidth = 1.8; ctx.stroke();
  D.roundRect(ctx, phoneX - 11, phoneY - 20, 22, 36, 3); ctx.fillStyle = withAlpha(b, 0.22); ctx.fill();
  D.line(ctx, phoneX - 6, phoneY + 21, phoneX + 6, phoneY + 21, { color: b, lw: 1.6 });
  D.text(ctx, 'doğrudan telefona uydu', phoneX, phoneY + 46, { size: 9.4, family: 'mono', weight: 600, color: b, align: 'center' });
  // küçük bağlantı yayları
  for (let i = 0; i < 3; i++) { const ph = mod(t * 0.6 + i / 3, 1); D.circle(ctx, phoneX, phoneY - 30, 10 + ph * 42, { stroke: withAlpha(b, (1 - ph) * 0.35), lw: 1.4 }); }
  D.text(ctx, 'uydular arası lazer bağlantılar (ISL): yer istasyonu olmadan yörüngede yönlendirme', L.x + 24, L.y + 512, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.62)' });

  // Sağ: gelecek kartları
  const P = { x: 920, y: 178, w: 620, h: 562 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 22 });
  D.text(ctx, 'GELECEĞİN MELEZ AĞI', P.x + 26, P.y + 34, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const statSats = 6800 + Math.floor(mod(t * 3, 400));
  D.text(ctx, `${statSats.toLocaleString('tr-TR')}+`, P.x + 26, P.y + 86, { size: 40, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.8 });
  D.text(ctx, 'aktif LEO uydu (şematik sayaç)', P.x + 26, P.y + 112, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.58)' });
  const cards = [
    { t: 'MEGA TAKIMYILDIZLAR', s: 'Starlink, OneWeb, Kuiper: binlerce LEO uydusuyla düşük gecikmeli geniş bant.', c: '#5ad7e8' },
    { t: '5G NTN & DOĞRUDAN CİHAZ', s: '3GPP Release 17+ uyduyu yer ağına ekler; telefon doğrudan uyduya bağlanabilir.', c: '#6c8cff' },
    { t: 'UYDULAR ARASI LAZER (ISL)', s: 'Yörüngede mesh omurga; okyanus ve kutuplar üzerinde yer istasyonu gerekmez.', c: '#6ee7a8' },
    { t: 'YÖNETİŞİM', s: 'Enkaz riski, astronomik ışık kirliliği, frekans koordinasyonu ve siber güvenlik.', c: '#f6b64e' },
  ];
  cards.forEach((c, i) => {
    const xx = P.x + 24 + (i % 2) * 292, yy = P.y + 140 + Math.floor(i / 2) * 118;
    D.panel(ctx, xx, yy, 280, 104, { fill: D.mix('#0a1222', c.c, 0.08), stroke: withAlpha(c.c, 0.28), r: 13 });
    D.text(ctx, c.t, xx + 16, yy + 26, { size: 10.4, family: 'mono', weight: 700, color: c.c, ls: 0.5 });
    D.paragraph(ctx, c.s, xx + 16, yy + 48, 248, { size: 11.2, weight: 500, color: 'rgba(220,232,247,0.78)', lh: 1.45, maxLines: 3 });
  });
  // Kapanış sözü
  D.panel(ctx, P.x + 24, P.y + 386, P.w - 48, 142, { fill: 'rgba(108,140,255,0.08)', stroke: withAlpha(a, 0.32), r: 16 });
  D.text(ctx, 'SON SÖZ', P.x + 44, P.y + 416, { size: 10, family: 'mono', weight: 600, color: b, ls: 1.2 });
  D.paragraph(ctx, 'Bir taşın düşmeyi reddettiği yerden başladık; bugün yörüngedeki ağlar yer altyapısını tamamlıyor. Yörüngeyi, sinyali, gücü ve sorumluluğu birlikte düşünen mühendisler bir sonraki on yılı kuracak.', P.x + 44, P.y + 444, P.w - 88, { size: 13, weight: 500, color: 'rgba(232,242,253,0.88)', lh: 1.55, maxLines: 4 });
  D.text(ctx, 'Sıfırdan Uyduya · Yörüngeden Yer İstasyonuna', P.x + 44, P.y + 514, { size: 11.4, family: 'mono', weight: 600, color: a });
}

export function renderCh12(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
