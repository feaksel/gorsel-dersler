// Bölüm 12 — Navigasyon Uygulamaları (4 sahne)
import * as D from '../engine/draw.js';
import { C, TAU, clamp, lerp, ep, withAlpha, mod, rand, fmt, fmtSigned, tag, panelTitle, ellipsePx, blockArrow, readoutBox, globe, satIcon, compassRose } from './kit.js';

// ---------- Sahne 1: İHA, Sürü ve Otonom Araç ----------
function scene1(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('İHA, Sürü ve Otonom Araç', 'Dört rotorlu bir İHA saniyede yüzlerce kez tutum ve konum kestirir. Otonom araçta ise RTK GNSS, IMU, LiDAR, kamera ve harita katmanları birlikte çalışır.');

  const L = { x: 44, y: 196, w: 780, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'İHA SENSÖR HALKASI: HER KATMAN AYRI BİR EKSİĞİ KAPATIR', a);
  const cx = L.x + 360, cy = L.y + 250;
  // sensör halkaları (nabız)
  const rings = [[178, C.CY, 'GNSS'], [142, a, 'IMU'], [106, C.GR, 'BARO'], [70, C.AM, 'OPTİK AKIŞ']];
  rings.forEach(([r, col, lb], i) => {
    const pulse = 0.5 + 0.5 * Math.sin(t * 1.4 - i * 0.8);
    ellipsePx(ctx, cx, cy, r + pulse * 5, (r + pulse * 5) * 0.86, 0.1 * Math.sin(t * 0.3 + i), { stroke: withAlpha(col, 0.35 + 0.3 * pulse), lw: i === 0 ? 2 : 1.4, dash: i % 2 ? [6, 6] : null });
    const ang = 0.6 + i * 1.45;
    D.text(ctx, lb, cx + Math.cos(ang) * (r + 16), cy + Math.sin(ang) * (r + 16) * 0.86, { size: 9.6, family: 'mono', weight: 600, color: col, align: 'center' });
  });
  // dört rotorlu İHA (üstten)
  const hdg = 25 * Math.sin(t * 0.5);
  ctx.save(); ctx.translate(cx, cy); ctx.rotate((hdg * Math.PI) / 180);
  // kollar
  for (let k = 0; k < 4; k++) {
    const ang = k * Math.PI / 2 + Math.PI / 4;
    const ex = Math.cos(ang) * 74, ey = Math.sin(ang) * 74;
    D.line(ctx, 0, 0, ex, ey, { color: withAlpha('#dbe8ff', 0.5), lw: 3.4 });
    // pervane diski
    const p = 0.55 + 0.35 * Math.sin(t * 22 + k * 1.7);
    D.circle(ctx, ex, ey, 28, { stroke: withAlpha(b, 0.28 + 0.25 * p), lw: 1.4 });
    D.circle(ctx, ex, ey, 21, { stroke: withAlpha(b, 0.18 + 0.3 * p), lw: 2, dash: [8, 5] });
    D.circle(ctx, ex, ey, 5, { fill: '#eef4fc' });
  }
  // gövde
  D.roundRect(ctx, -30, -20, 60, 44, 12); ctx.fillStyle = 'rgba(12,22,40,.95)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.85); ctx.lineWidth = 2; ctx.stroke();
  // ön ok
  ctx.fillStyle = a; ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(10, -18); ctx.lineTo(-10, -18); ctx.closePath(); ctx.fill();
  D.circle(ctx, 0, 0, 14, { fill: withAlpha(a, 0.2), stroke: a, lw: 1.6 });
  D.circle(ctx, 0, 0, 4, { fill: '#fff' });
  ctx.restore();
  // konum izi
  const trail = [];
  for (let i = 0; i < 24; i++) { const ang = 0.3 + i * 0.11 + t * 0.05; const r = 228 - i * 1.5; trail.push([cx + Math.cos(ang) * r, cy + Math.sin(ang) * r * 0.7 + 6 * Math.sin(ang * 2)]); }
  D.polygon(ctx, trail, { stroke: withAlpha(a, 0.22), lw: 1.8, closed: false, dash: [4, 6] });
  // alt okumalar
  const vals = [['tutum', '120 Hz', C.CY], ['konum', '±1,5 m', a], ['irtifa', '±0,5 m', C.GR], ['hız (optik)', '±0,2 m/s', C.AM]];
  vals.forEach(([lb, v, col], i) => {
    const x = L.x + 24 + i * 186;
    D.panel(ctx, x, L.y + 448, 172, 44, { fill: withAlpha(col, 0.05), stroke: withAlpha(col, 0.22), r: 10 });
    D.text(ctx, lb, x + 12, L.y + 466, { size: 8.8, family: 'mono', color: C.DIM });
    D.text(ctx, v, x + 160, L.y + 482, { size: 10.4, family: 'mono', weight: 600, color: col, align: 'right' });
  });
  D.text(ctx, 'Sürü: komşular arası göreli konum paylaşımı → bir İHA’nın GNSS’i kesilse de sürü geometrisi korunur.', L.x + 24, L.y + 62, { size: 9.8, family: 'mono', color: C.FAINT });

  // Sağ: fotoğraflar + mimari
  const R = { x: 840, y: 196, w: 716, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'İHA VE OTONOM ARAÇ: FOTOĞRAF + SENSÖR YIĞINI', b);
  D.photoCard(ctx, 'img/history/drone.webp', R.x + 24, R.y + 50, 320, 172, {
    r: 12, accent: C.CY, stroke: withAlpha(C.CY, 0.35), alignY: 0.45, t, kenBurns: 0.045, badge: 'KAMERA İHA’SI', caption: 'Josh Sorenson · CC0 · Wikimedia Commons', tint: 0.1, shadow: false,
  });
  D.photoCard(ctx, 'img/history/waymo.webp', R.x + 362, R.y + 50, 330, 172, {
    r: 12, accent: a, stroke: withAlpha(a, 0.35), alignY: 0.45, t: t + 2, kenBurns: 0.045, badge: 'OTONOM ARAÇ', caption: 'Grendelkhan · CC BY-SA 4.0 · Wikimedia Commons', tint: 0.1, shadow: false,
  });
  // iki sütun
  const cols = [
    ['İHA (çok rotorlu)', ['IMU 100–1000 Hz: tutum iç döngüsü', 'GNSS + barometre: konum & irtifa', 'Manyetometre: baş açısı (kalibreli)', 'Optik akış / VIO: GNSS’siz konum'], C.CY],
    ['Otonom araç', ['RTK GNSS: harita koordinatı (cm)', 'Yüksek kaliteli IMU + tekerlek odometrisi', 'LiDAR + kamera: nesne, şerit, harita', 'Hata izleme + yedekli mimari (fail-operational)'], a],
  ];
  cols.forEach(([h, items, col], i) => {
    const x = R.x + 22 + i * 344, y = R.y + 236;
    D.panel(ctx, x, y, 330, 190, { fill: withAlpha(col, 0.05), stroke: withAlpha(col, 0.22), r: 13 });
    D.text(ctx, h, x + 16, y + 26, { size: 11.4, family: 'mono', weight: 600, color: col });
    items.forEach((it, j) => {
      D.circle(ctx, x + 22, y + 56 + j * 31, 3, { fill: col });
      D.text(ctx, it, x + 34, y + 60 + j * 31, { size: 10.2, family: 'mono', color: 'rgba(222,234,248,.8)' });
    });
  });
  D.panel(ctx, R.x + 22, R.y + 440, R.w - 44, 50, { fill: withAlpha(C.AM, 0.06), stroke: withAlpha(C.AM, 0.22), r: 11 });
  D.text(ctx, 'Amaç yalnızca konumu bilmek değil: belirsizliği bilmek, hata sınırını garanti etmek ve kesintide güvenle devam etmek.', R.x + 38, R.y + 470, { size: 10.4, family: 'mono', weight: 600, color: '#fde68a' });
}

// ---------- Sahne 2: Gemi, Denizaltı, Kutup ----------
function scene2(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Gemi, Denizaltı ve Kutup Navigasyonu', 'Denizde jiroskop pusulası, INS ve GNSS birlikte çalışır. Denizaltı dalışta yalnız kalır: INS, seyir hesabı ve gerektiğinde yıldız/akustik yardımcılar. Kutuplarda kuzey yeniden tanımlanır.');

  const L = { x: 44, y: 196, w: 800, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'YÜZEY GEMİSİ + DALIŞTA DENİZALTI (KESİT)', a);
  const seaY = L.y + 190;
  // gökyüzü + deniz
  ctx.save(); ctx.fillStyle = 'rgba(8,20,38,.45)'; ctx.fillRect(L.x + 20, L.y + 50, L.w - 40, seaY - L.y - 50);
  const og = ctx.createLinearGradient(0, seaY, 0, L.y + L.h - 20);
  og.addColorStop(0, 'rgba(22,60,96,.5)'); og.addColorStop(1, 'rgba(4,12,26,.8)');
  ctx.fillStyle = og; ctx.fillRect(L.x + 20, seaY, L.w - 40, L.y + L.h - 20 - seaY);
  ctx.restore();
  D.line(ctx, L.x + 20, seaY, L.x + L.w - 20, seaY, { color: withAlpha(C.CY, 0.55), lw: 2 });
  // dalga animasyonu
  for (let k = 0; k < 2; k++) {
    const pts = [];
    for (let i = 0; i <= 60; i++) { const x = L.x + 24 + (i / 60) * (L.w - 48); pts.push([x, seaY + Math.sin(i * 0.45 + t * 1.8 + k * 1.5) * 3.5 + k * 8]); }
    D.polygon(ctx, pts, { stroke: withAlpha(C.CY, 0.25 - k * 0.1), lw: 1.4, closed: false });
  }
  // uydu + GNSS sinyali
  satIcon(ctx, L.x + 396, L.y + 80, 13, C.CY, t, 1);
  D.line(ctx, L.x + 396, L.y + 94, L.x + 214, seaY - 36, { color: withAlpha(C.CY, 0.4), lw: 1.6, dash: [5, 6] });
  const gs = mod(t * 0.4, 1);
  D.glowDot(ctx, lerp(L.x + 396, L.x + 214, gs), lerp(L.y + 94, seaY - 36, gs), 3.6, C.CY, 10, 0.9);
  // gemi
  const sx = L.x + 180 + 20 * Math.sin(t * 0.3), sy = seaY + 2;
  ctx.save(); ctx.translate(sx, sy); ctx.rotate(0.03 * Math.sin(t * 1.1));
  D.polygon(ctx, [[-86, 0], [86, 0], [62, 30], [-64, 30]], { fill: 'rgba(24,40,68,.95)', stroke: withAlpha(a, 0.75), lw: 2 });
  D.roundRect(ctx, -34, -30, 70, 30, 4); ctx.fillStyle = 'rgba(18,30,54,.95)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.6); ctx.lineWidth = 1.6; ctx.stroke();
  D.line(ctx, 0, -30, 0, -72, { color: withAlpha(a, 0.8), lw: 2.4 });
  D.line(ctx, -18, -58, 18, -58, { color: withAlpha(a, 0.7), lw: 2 });
  for (let k = 0; k < 3; k++) D.roundRect(ctx, -22 + k * 17, -22, 11, 9, 2), ctx.fillStyle = withAlpha(C.AM, 0.5 + 0.3 * Math.sin(t * 2 + k)), ctx.fill();
  // jiroskop pusulası göstergesi
  D.circle(ctx, 0, 20, 12, { fill: 'rgba(8,14,26,.9)', stroke: C.AM, lw: 1.6 });
  ctx.restore();
  D.text(ctx, 'Yüzey gemisi: jiroskop pusulası + INS + GNSS', sx, sy + 52, { size: 9.8, family: 'mono', weight: 600, color: a, align: 'center' });
  D.text(ctx, 'yüzeyde GNSS düzeltmesi ✓', sx, seaY - 86, { size: 9.2, family: 'mono', color: C.CY, align: 'center' });
  // denizaltı
  const subX = L.x + 552 + 26 * Math.sin(t * 0.2), subY = L.y + 316 + 8 * Math.sin(t * 0.5);
  ctx.save(); ctx.translate(subX, subY);
  D.roundRect(ctx, -92, -24, 184, 48, 22); ctx.fillStyle = 'rgba(16,30,52,.96)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.75); ctx.lineWidth = 2; ctx.stroke();
  D.roundRect(ctx, -24, -52, 44, 32, 8); ctx.fillStyle = 'rgba(20,38,64,.96)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.7); ctx.lineWidth = 1.8; ctx.stroke();
  D.line(ctx, 0, -52, 0, -78, { color: withAlpha(b, 0.75), lw: 2.2 });
  D.circle(ctx, -60, 0, 7, { fill: withAlpha(C.AM, 0.7) });
  for (let k = 0; k < 3; k++) D.circle(ctx, -92 - 12 - k * 12, (k - 1) * 7, 3.4 - k * 0.6, { fill: withAlpha(C.CY, 0.5 - k * 0.14) });
  ctx.restore();
  D.text(ctx, 'Denizaltı: dalışta GNSS yok → INS + seyir hesabı', subX, subY + 76, { size: 9.8, family: 'mono', weight: 600, color: b, align: 'center' });
  // derinlik çizgisi
  D.line(ctx, L.x + 490, seaY + 12, L.x + 490, subY + 26, { color: 'rgba(255,255,255,.12)', lw: 1, dash: [4, 6] });
  // kutup / yıldız yardımı
  D.text(ctx, '★ yıldız gözlemi · akustik konum · deniz tabanı haritası', subX, subY + 94, { size: 8.8, family: 'mono', color: C.FAINT, align: 'center' });
  // alt bilgi: kutup
  D.panel(ctx, L.x + 20, L.y + 440, L.w - 40, 52, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(C.AM, 0.22), r: 11 });
  D.text(ctx, 'Kutuplarda boylam çizgileri kutuplarda birleşir; hakiki kuzey tanımsızlaşır → grid kuzeyi veya ataletsel çerçeve.', L.x + 34, L.y + 462, { size: 10, family: 'mono', weight: 600, color: '#fde68a' });
  D.text(ctx, 'Pusula hatları (loxodrome) kutuplara yakın anlamını yitirir; seyir büyük daire / grid rotasıyla yapılır.', L.x + 34, L.y + 480, { size: 9.4, family: 'mono', color: C.FAINT });

  // Sağ: köprüüstü fotoğrafı + görev tablosu
  const R = { x: 860, y: 196, w: 696, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: withAlpha(b, 0.26), r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'KÖPRÜÜSTÜ, DALIŞ PROFİLİ VE KUTUP', b);
  D.photoCard(ctx, 'img/history/ship-bridge.webp', R.x + 24, R.y + 50, 320, 172, {
    r: 12, accent: C.AM, stroke: withAlpha(C.AM, 0.35), alignY: 0.45, t, kenBurns: 0.045, badge: 'SEYİR KÖPRÜSÜ', caption: 'U.S. Navy · Public domain · Wikimedia Commons', tint: 0.1, shadow: false,
  });
  // dalış profili
  D.panel(ctx, R.x + 362, R.y + 50, 310, 172, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 12 });
  D.text(ctx, 'DENİZALTI GÖREV PROFİLİ', R.x + 378, R.y + 74, { size: 9.6, family: 'mono', weight: 600, color: b, ls: 0.5 });
  const dgx = R.x + 382, dgy = R.y + 96, dgw = 270, dgh = 104;
  D.line(ctx, dgx, dgy, dgx, dgy + dgh, { color: 'rgba(255,255,255,.2)', lw: 1.1 });
  D.line(ctx, dgx, dgy + 22, dgx + dgw, dgy + 22, { color: withAlpha(C.CY, 0.4), lw: 1.2, dash: [4, 4] });
  const prof = [];
  for (let i = 0; i <= 70; i++) {
    const u2 = i / 70;
    let depth = 0;
    if (u2 > 0.16 && u2 < 0.34) depth = (u2 - 0.16) / 0.18;
    else if (u2 >= 0.34 && u2 < 0.8) depth = 1;
    else if (u2 >= 0.8) depth = 1 - (u2 - 0.8) / 0.2;
    prof.push([dgx + u2 * dgw, dgy + 22 + depth * 82]);
  }
  D.polygon(ctx, prof, { stroke: a, lw: 2.4, closed: false });
  D.text(ctx, 'yüzey: GNSS fix', dgx + 4, dgy + 12, { size: 8.4, family: 'mono', color: C.CY });
  D.text(ctx, 'INS + seyir + yıldız/akustik', dgx + dgw / 2, dgy + 124, { size: 8.4, family: 'mono', color: a, align: 'center' });
  D.text(ctx, 'yüzey: GNSS fix', dgx + dgw - 4, dgy + 12, { size: 8.4, family: 'mono', color: C.CY, align: 'right' });
  // üç bilgi kartı
  const cards = [
    ['GEMİ', 'Jiroskop pusulası hakiki kuzeyi verir; GNSS + INS + radar ile çift kontrol.', C.AM],
    ['DENİZALTI', 'Saatlerce dalışta INS sürüklenmesi sınırlı kalmalı; periyodik yıldız/akustik düzeltme.', a],
    ['KUTUP', 'Meridyenler kutuplarda birleşir; grid kuzeyi, ataletsel çerçeve ve büyük daire rotası.', C.CY],
  ];
  cards.forEach(([h, s, col], i) => {
    const y = R.y + 238 + i * 72;
    D.panel(ctx, R.x + 24, y, R.w - 48, 62, { fill: withAlpha(col, 0.05), stroke: withAlpha(col, 0.22), r: 11 });
    D.roundRect(ctx, R.x + 34, y + 12, 4, 38, 2); ctx.fillStyle = col; ctx.fill();
    D.text(ctx, h, R.x + 48, y + 25, { size: 10.4, family: 'mono', weight: 600, color: col });
    D.text(ctx, s, R.x + 48, y + 46, { size: 9.8, family: 'body', color: 'rgba(222,234,248,.76)' });
  });
  D.text(ctx, 'Her ortam farklı hata kaynağını öne çıkarır: gemi yavaş döner, denizaltı susar, kutup pusulayı şaşırtır.', R.x + 24, R.y + 492, { size: 9.8, family: 'mono', color: C.FAINT });
}

// ---------- Sahne 3: Füzeler, Uçaklar, Uzay ----------
function scene3(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Füzeler, Uçaklar ve Uzay Araçları', 'Dışarıdan düzeltme almayan balistik füze, atalet güdümüyle uçar. Uçak IRS + GNSS + baro + yer istasyonlarını birleştirir; uzay aracı yıldız izleyici ve radyo ölçümleriyle desteklenir.');

  const L = { x: 44, y: 196, w: 780, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'ÜÇ ORTAM: BALİSTİK YAY, UÇUŞ ROTASI, YÖRÜNGE', a);
  // sol: balistik yay
  const groundY = L.y + 346;
  D.line(ctx, L.x + 24, groundY, L.x + 756, groundY, { color: 'rgba(255,255,255,.2)', lw: 1.6 });
  // yay
  const launchX = L.x + 86, impactX = L.x + 460, apexY = L.y + 78;
  const ball = [];
  for (let i = 0; i <= 80; i++) { const u2 = i / 80; ball.push([lerp(launchX, impactX, u2), groundY - 4 * u2 * (1 - u2) * (groundY - apexY)]); }
  D.polygon(ctx, ball, { stroke: a, lw: 2.8, closed: false });
  // fazlar
  const uCur = mod(t * 0.12, 1);
  const pos = (i) => ball[Math.round(i * 80)];
  const pNow = pos(uCur);
  D.glowDot(ctx, pNow[0], pNow[1], 5.4, '#fff', 14, 1);
  // itki kesilme noktası
  D.line(ctx, L.x + 150, groundY, L.x + 150, apexY, { color: withAlpha(C.AM, 0.3), lw: 1.2, dash: [4, 4] });
  D.tag(ctx, L.x + 150, groundY + 22, 'itki kesimi', { color: C.AM, bg: 'rgba(8,13,24,.88)', border: withAlpha(C.AM, 0.3), size: 8.8, align: 'center', upper: false, padX: 7, padY: 4 });
  D.text(ctx, 'güdümlü itki (INS entegrasyonu)', L.x + 36, L.y + 312, { size: 9, family: 'mono', color: C.AM });
  D.text(ctx, 'serbest atalet uçuşu — dış düzeltme yok', L.x + 230, apexY - 8, { size: 9, family: 'mono', color: a });
  D.text(ctx, 'hedef', L.x + 468, groundY - 8, { size: 9.2, family: 'mono', color: C.DIM });
  // uçak rotası (sağ üst)
  D.panel(ctx, L.x + 506, L.y + 54, 252, 148, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(C.CY, 0.22), r: 12 });
  D.text(ctx, 'UÇAK: IRS + GNSS + BARO', L.x + 522, L.y + 78, { size: 9.4, family: 'mono', weight: 600, color: C.CY });
  const ap = [];
  for (let i = 0; i <= 30; i++) { const u2 = i / 30; ap.push([L.x + 526 + u2 * 210, L.y + 156 - 44 * Math.sin(u2 * Math.PI * 0.85)]); }
  D.polygon(ctx, ap, { stroke: withAlpha(C.CY, 0.75), lw: 2.2, closed: false, dash: [5, 4] });
  const us = mod(t * 0.25, 1);
  const ix = Math.round(us * 30);
  // uçak ikonu
  const plane = ap[ix];
  ctx.save(); ctx.translate(plane[0], plane[1]); ctx.rotate(0.1 - 0.4 * (us - 0.4));
  D.polygon(ctx, [[14, 0], [-8, -7], [-4, 0], [-8, 7]], { fill: '#f4f8fd' });
  ctx.restore();
  D.glowDot(ctx, plane[0], plane[1], 3.4, C.CY, 10, 0.9);
  D.text(ctx, 'PBN / RNP: hata sınırı garanti', L.x + 526, L.y + 186, { size: 8.6, family: 'mono', color: C.FAINT });
  D.text(ctx, 'ILS / VOR / DME', L.x + 656, L.y + 186, { size: 8.6, family: 'mono', color: C.FAINT, align: 'right' });
  // Apollo/kutup yörüngesi (sağ alt)
  D.panel(ctx, L.x + 506, L.y + 216, 252, 118, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(b, 0.22), r: 12 });
  D.text(ctx, 'UZAY: IMU + YILDIZ İZLEYİCİ + DSN', L.x + 522, L.y + 240, { size: 9.2, family: 'mono', weight: 600, color: b });
  // dünya ve yörünge
  globe(ctx, L.x + 574, L.y + 292, 30, t, { spin: 0.25, tilt: -0.3, accent: b, accent2: C.CY });
  ellipsePx(ctx, L.x + 594, L.y + 292, 62, 30, -0.3, { stroke: withAlpha(b, 0.6), lw: 1.5, dash: [4, 4] });
  const oa = t * 0.7;
  const oxp = L.x + 594 + Math.cos(oa) * 62 * Math.cos(-0.3) - Math.sin(oa) * 30 * Math.sin(-0.3);
  const oyp = L.y + 292 + Math.cos(oa) * 62 * Math.sin(-0.3) + Math.sin(oa) * 30 * Math.cos(-0.3);
  D.glowDot(ctx, oxp, oyp, 4, b, 10, 1);
  D.text(ctx, 'Apollo AGC + star tracker', L.x + 650, L.y + 286, { size: 8.4, family: 'mono', color: C.DIM });
  D.text(ctx, 'Dünya istasyonları radyo ölçümü', L.x + 650, L.y + 304, { size: 8.4, family: 'mono', color: C.FAINT });
  // alt bilgi
  D.panel(ctx, L.x + 20, L.y + 376, L.w - 40, 112, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 12 });
  D.text(ctx, 'ORTAM KARŞILAŞTIRMASI', L.x + 36, L.y + 400, { size: 9.6, family: 'mono', weight: 600, color: b, ls: 0.5 });
  const cmp = [['Füze', 'Atalet güdümü, GNSS yok; karıştırmaya bağışık', C.RED], ['Uçak', 'IRS + GNSS + baro + yer yardımcıları; bütünlük şart', C.CY], ['Uzay', 'IMU + yıldız izleyici + DSN; otonom yörünge kestirimi', C.AM]];
  cmp.forEach(([k, v, col], i) => {
    const y = L.y + 422 + i * 22;
    D.text(ctx, k, L.x + 36, y, { size: 9.8, family: 'mono', weight: 600, color: col });
    D.text(ctx, v, L.x + 92, y, { size: 9.8, family: 'mono', color: 'rgba(222,234,248,.76)' });
  });
  D.text(ctx, 'Ortak ders: güvenilir navigasyon, birbirini denetleyen farklı fiziksel ölçümlere dayanır.', L.x + 22, L.y + 496, { size: 10, family: 'mono', color: C.FAINT });

  // Sağ: fotoğraflar + ilke
  const R = { x: 840, y: 196, w: 716, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: withAlpha(a, 0.26), r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'APOLLO MİRASI VE ATALET GÜDÜMÜNÜN SINAVI', b);
  D.photoCard(ctx, 'img/history/apollo-agc.webp', R.x + 24, R.y + 50, 324, 178, {
    r: 12, accent: b, stroke: withAlpha(b, 0.35), alignY: 0.45, t, kenBurns: 0.045, badge: 'APOLLO AGC', caption: 'Steve Jurvetson · CC BY 2.0 · Wikimedia Commons', tint: 0.1, shadow: false,
  });
  D.photoCard(ctx, 'img/history/v2.webp', R.x + 366, R.y + 50, 326, 178, {
    r: 12, accent: a, stroke: withAlpha(a, 0.35), alignY: 0.45, t: t + 2, kenBurns: 0.045, badge: 'V-2 · 1942–44', caption: 'Ian Dunster · Public domain · Wikimedia Commons', tint: 0.1, shadow: false,
  });
  // ilkeler
  const items = [
    ['Atalet güdümü', 'V-2’den bugüne: gyro + ivmeölçer entegrasyonu, dış sinyal gerektirmez.', C.AM],
    ['Çoklu ölçüm', 'Apollo: IMU + AGC + yıldız gözlemi + Dünya takibi; tek hata noktası yok.', b],
    ['Bütünlük', 'Uçakta RAIM/ABAS; füzede radyasyon-sertleştirilmiş, sıkı test edilmiş donanım.', C.CY],
    ['Zamanlama', 'AGC 2 MHz civarı saatle, sınırlı bellekle gerçek zamanlı yörünge çözdü.', C.GR],
  ];
  items.forEach(([h, s, col], i) => {
    const x = R.x + 24 + (i % 2) * 342, y = R.y + 248 + Math.floor(i / 2) * 98;
    D.panel(ctx, x, y, 326, 86, { fill: withAlpha(col, 0.055), stroke: withAlpha(col, 0.22), r: 12 });
    D.text(ctx, h, x + 16, y + 26, { size: 11.2, family: 'mono', weight: 600, color: col });
    D.paragraph(ctx, s, x + 16, y + 48, 296, { size: 10, weight: 500, color: 'rgba(222,234,248,.76)', lh: 1.35, maxLines: 2 });
  });
  D.panel(ctx, R.x + 22, R.y + 448, R.w - 44, 44, { fill: withAlpha(a, 0.06), stroke: withAlpha(a, 0.22), r: 10 });
  D.text(ctx, 'Tek sensöre güvenmeyen mimari: farklı fizik ilkeleriyle ölçen sistemler birbirini denetler.', R.x + 38, R.y + 475, { size: 10.2, family: 'mono', weight: 600, color: '#fde68a' });
}

// ---------- Sahne 4: Sentez ve Gelecek ----------
function scene4(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header("Pusuladan Kalman'a: Sentez ve Gelecek", 'Koordinat çerçeveleri, kalibre edilmiş sensörler, GNSS ve Kalman filtresi tek zincirin halkalarıdır. Gelecekte kuantum sensörler ve LEO PNT zinciri güçlendiriyor.');

  const L = { x: 44, y: 196, w: 800, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'ZİNCİR: PUSULADAN KALMAN’A — TEK BAKIŞ', a);
  const chain = [
    ['KOORDİNAT', 'ECEF · NED · gövde', C.CY], ['SENSÖRLER', 'manyetometre · ivme · jiro', a], ['KALİBRASYON', 'bias · ölçek · elipsoit', C.GR],
    ['GNSS', 'trilaterasyon · DOP · RTK', C.AM], ['KALMAN', 'tahmin + düzeltme', C.VI], ['FÜZYON', 'INS/GNSS/baro/ZUPT', C.PK],
  ];
  const cx0 = L.x + 120, cy0 = L.y + 110, dx = 118, r0 = 36;
  // çizgi ve düğümler
  D.line(ctx, cx0, cy0, cx0 + 5 * dx, cy0, { color: 'rgba(255,255,255,.14)', lw: 3 });
  const prog = mod(t * 0.14, 1) * 6;
  chain.forEach(([h, s, col], i) => {
    const x = cx0 + i * dx;
    const on = Math.floor(prog) === i;
    D.line(ctx, x, cy0, x, cy0 + 56, { color: withAlpha(col, 0.35), lw: 1.4 });
    D.circle(ctx, x, cy0, r0, { fill: on ? withAlpha(col, 0.28) : 'rgba(10,18,32,.95)', stroke: on ? '#fff' : col, lw: 2.2 });
    D.text(ctx, String(i + 1).padStart(2, '0'), x, cy0 + 5, { size: 13, family: 'mono', weight: 600, color: '#f6f9fd', align: 'center' });
    D.text(ctx, h, x, cy0 + 78, { size: 8.8, family: 'mono', weight: 600, color: col, align: 'center' });
    D.text(ctx, s, x, cy0 + 94, { size: 7.6, family: 'mono', color: C.DIM, align: 'center' });
  });
  // akan enerji
  D.glowDot(ctx, cx0 + Math.min(5, prog) * dx, cy0, 5, '#fff', 14, 1);
  // 6 ilke
  const principles = [
    ['01', 'Çerçeveyi bil', 'Her vektörün hangi eksende olduğunu yaz; dönüşümün yönünü ters çevirme.'],
    ['02', 'Sensörü tanı', 'Bias, ölçek, gürültü ve sıcaklık: Kalman’ın Q/R’si gerçek sensörle uyumlu olmalı.'],
    ['03', 'Belirsizliği taşı', 'Tek sayı değil, kovaryans; elipsi doğru güven düzeyiyle çiz.'],
    ['04', 'Tahmin + düzelt', 'Kalman sihir değil: iki Gauss’un çarpımı; yenilik ve kazanç sezgisi.'],
    ['05', 'Mutlak referans', 'Ölü hesap sürüklenir; GNSS, yıldız, harita veya ZUPT ile sınırla.'],
    ['06', 'Bütünlüğü garanti et', 'Doğruluk yetmez: bozuk ölçümü yakala, hata sınırını belirt, kesintide güvenle devam et.'],
  ];
  principles.forEach(([n, h, s], i) => {
    const x = L.x + 26 + (i % 2) * 384, y = L.y + 270 + Math.floor(i / 2) * 74;
    D.panel(ctx, x, y, 368, 62, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.07)', r: 11 });
    D.text(ctx, n, x + 16, y + 25, { size: 10, family: 'mono', weight: 600, color: a });
    D.text(ctx, h, x + 42, y + 25, { size: 10.8, family: 'mono', weight: 600, color: '#f4f8fd' });
    D.text(ctx, s, x + 42, y + 46, { size: 9, family: 'body', color: 'rgba(220,232,247,.66)' });
  });
  D.text(ctx, 'Sırada: 6 laboratuvarla kovaryans elipslerini, yeniliği ve kazancı kendi ellerinizle deneyin.', L.x + 24, L.y + 496, { size: 9.8, family: 'mono', color: C.FAINT });

  // Sağ: gelecek
  const R = { x: 860, y: 196, w: 696, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: withAlpha(a, 0.26), r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'UFUK: 2026 → 2035 NAVİGASYON TEKNOLOJİLERİ', b);
  // yıldızlı ufuk dekoru
  for (let i = 0; i < 28; i++) D.circle(ctx, R.x + 30 + ((i * 97) % 640), R.y + 50 + ((i * 53) % 160), 1.1 + rand(i + 3) * 1.1, { fill: withAlpha('#dbe8ff', 0.3 + 0.2 * Math.sin(t + i)) });
  const future = [
    ['Kuantum sensörler', 'Soğuk atom interferometresi: saatlerce sürüklenmeyen ivme/jiro; GNSS kesintisinde sınıf atlatır.', C.VI],
    ['Çip ölçeğinde atom saati', 'CSAC: nanosaniye zamanlama, derin uzay ve elektrik şebekesi senkronizasyonu.', C.CY],
    ['LEO PNT takımyıldızları', 'Alçak yörünge: daha güçlü sinyal (+30 dB), yeni geometri, GNSS’e yedek ve bütünlük.', C.GR],
    ['Öğrenmeye dayalı filtreler', 'Nöral atalet odometrisi ve öğrenilmiş modeller; klasik Kalman ile güvenli melez mimari.', C.AM],
  ];
  future.forEach(([h, s, col], i) => {
    const y = R.y + 54 + i * 82;
    D.panel(ctx, R.x + 22, y, R.w - 44, 72, { fill: withAlpha(col, 0.055), stroke: withAlpha(col, 0.22), r: 12 });
    D.text(ctx, h, R.x + 38, y + 26, { size: 11.6, family: 'mono', weight: 600, color: col });
    D.paragraph(ctx, s, R.x + 38, y + 48, R.w - 84, { size: 10, weight: 500, color: 'rgba(222,234,248,.76)', lh: 1.35, maxLines: 2 });
  });
  // kapanış
  D.panel(ctx, R.x + 22, R.y + 396, R.w - 44, 92, { fill: 'rgba(255,255,255,.035)', stroke: withAlpha(a, 0.24), r: 13 });
  D.text(ctx, 'TEMEL SEZGİ AYNI KALIR', R.x + 38, R.y + 420, { size: 9.6, family: 'mono', weight: 600, color: a, ls: 0.6 });
  D.text(ctx, 'Ölç → güvenme → belirsizliği hesapla → kanıtla inancını güncelle.', R.x + 38, R.y + 448, { size: 13.4, family: 'mono', weight: 600, color: '#f6f9fd' });
  D.text(ctx, 'Pusula iğnesinden Kalman filtresine, soru hep aynıydı: nerede olduğumu nasıl bilebilirim?', R.x + 38, R.y + 472, { size: 9.8, family: 'body', color: 'rgba(220,232,247,.68)' });
}

export function renderCh12(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
