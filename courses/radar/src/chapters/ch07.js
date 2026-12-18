// Bölüm 07 — Denizlerin Dijital Gözleri (5 sahne)
import * as D from '../engine/draw.js';
import * as R from '../engine/radar.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand, text, paragraph, panel, line, circle, glowDot, tag, arrow, plot } = D;
const { ep, sx, fade, kpi, eqBox, chip, block, shipSide, shipTop, jetTop, droneTop, missileTop, beamWedge, scopePPI } = R;

// ===========================================================================
// SAHNE 1 — Ufuk Bir Duvardır
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Ufuk Bir Duvardır', 'Dünyanın eğriliği ve atmosfer kırılması, gemi radarının menzilini yüksekliğe bağlar.');
  // Sol: menzil–irtifa kapsama (√h ölçekli)
  panel(ctx, 80, 196, 900, 440, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.2), r: 18 });
  chip(ctx, 102, 224, 'GÖRÜŞ GEOMETRİSİ — menzil × irtifa (√h ölçekli, şematik)', a);
  const ax = 154, ay = 268, aw = 790, ah = 288;
  const maxR = 500, maxS = Math.sqrt(15000);
  const xPix = (km) => ax + clamp(km / maxR, 0, 1) * aw;
  const yPix = (alt) => ay + ah - (Math.sqrt(Math.max(alt, 0)) / maxS) * ah;
  // deniz şeridi
  ctx.save(); const sg = ctx.createLinearGradient(0, ay + ah - 20, 0, ay + ah + 8); sg.addColorStop(0, 'rgba(45,212,191,0)'); sg.addColorStop(1, 'rgba(45,212,191,0.16)'); ctx.fillStyle = sg; ctx.fillRect(ax, ay + ah - 20, aw, 28); ctx.restore();
  // ızgara
  for (let km = 0; km <= 500; km += 100) { const xx = xPix(km); line(ctx, xx, ay, xx, ay + ah, { color: 'rgba(255,255,255,0.055)', lw: 1 }); text(ctx, `${km}`, xx, ay + ah + 22, { size: 11, family: 'mono', color: 'rgba(205,222,244,0.55)', align: 'center' }); }
  text(ctx, 'menzil (km)', ax + aw, ay + ah + 40, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.5)', align: 'right' });
  [0, 10, 100, 1000, 4000, 10000, 15000].forEach((h) => { const yy = yPix(h); line(ctx, ax, yy, ax + aw, yy, { color: 'rgba(255,255,255,0.05)', lw: 1 }); text(ctx, h === 0 ? '0' : h >= 1000 ? `${h / 1000} km` : `${h} m`, ax - 10, yy + 4, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.55)', align: 'right' }); });
  text(ctx, 'hedef irtifası', ax - 10, ay - 8, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.5)', align: 'right' });
  // mast 30 m
  const mast = 30, fac = 4.12;
  const rAt = (alt) => fac * (Math.sqrt(mast) + Math.sqrt(alt));
  // görünür alan
  ctx.save(); ctx.beginPath(); ctx.moveTo(ax, ay + ah);
  for (let i = 0; i <= 160; i++) { const alt = Math.pow((i / 160) * maxS, 2); ctx.lineTo(xPix(Math.min(maxR, rAt(alt))), yPix(alt)); }
  ctx.lineTo(xPix(Math.min(maxR, rAt(15000))), ay + ah); ctx.closePath();
  const vg = ctx.createLinearGradient(ax, ay, ax + aw, ay + ah); vg.addColorStop(0, withAlpha('#6ee7a8', 0.14)); vg.addColorStop(1, withAlpha('#6ee7a8', 0.03)); ctx.fillStyle = vg; ctx.fill(); ctx.restore();
  // ufuk çizgisi
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 160; i++) { const alt = Math.pow((i / 160) * maxS, 2); const xx = xPix(Math.min(maxR, rAt(alt))), yy = yPix(alt); if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = '#6ee7a8'; ctx.lineWidth = 3; ctx.shadowColor = '#6ee7a8'; ctx.shadowBlur = 14; ctx.stroke(); ctx.restore();
  // 1) 10 m seyir füzesi @ 36 km
  const pSea = [xPix(36), yPix(10)];
  glowDot(ctx, ...pSea, 5.5, '#fbbf24', 12, 1); R.missileTop(ctx, pSea[0] + 14, pSea[1] - 8, 0.55, '#fbbf24', { angle: -0.2 });
  tag(ctx, xPix(36) + 96, yPix(10) - 26, '10 m · 36 km → ufkun hemen üstünde', { color: '#1b1304', bg: '#fbbf24', size: 10.5, family: 'mono', weight: 700, align: 'center' });
  // 2) 10 km uçağı @ 435 km
  const pAir = [xPix(435), yPix(10000)];
  glowDot(ctx, ...pAir, 5.5, b, 12, 1); R.jetTop(ctx, pAir[0] - 12, pAir[1] + 6, 0.72, b, { angle: Math.PI + 0.15 });
  tag(ctx, pAir[0] - 108, pAir[1] - 22, '10 km · 435 km görünür', { color: '#07101c', bg: b, size: 10.5, family: 'mono', weight: 700, align: 'center' });
  // gemi
  shipSide(ctx, 150, ay + ah + 14, 0.34, a, { t, radarOn: true });
  text(ctx, 'direk 30 m', 150, ay + ah - 60, { size: 10.5, family: 'mono', color: a, align: 'center' });
  text(ctx, 'GÖRÜŞ HATTI', xPix(200), ay + 30, { size: 11, family: 'mono', weight: 600, color: '#6ee7a8', ls: 0.8 });
  text(ctx, 'UFUK ENGELİ', xPix(440), ay + 84, { size: 11, family: 'mono', weight: 600, color: 'rgba(248,113,113,0.85)', ls: 0.8, align: 'right' });

  // Sağ: formül + KPI
  panel(ctx, 1004, 196, 516, 440, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.2), r: 18 });
  chip(ctx, 1026, 224, 'RADAR UFKU DENKLEMİ', b);
  eqBox(ctx, 1026, 246, 472, 118, '', 'd ≈ 4,12·(√h_r + √h_t) km', 'h metre cinsinden; 4,12 katsayısı 4/3 Dünya yarıçapı kırılmasını içerir.', b, { formulaSize: 23 });
  const rows = [
    ['Geminin kendi ufku (30 m)', '22,6 km', a],
    ['+ 10 m füze ufku', '35,6 km', '#fbbf24'],
    ['+ 100 m İHA ufku', '63,8 km', '#6ee7a8'],
    ['+ 10 km uçak ufku', '434,6 km', b],
  ];
  rows.forEach((r, i) => {
    const yy = 388 + i * 36;
    text(ctx, r[0], 1030, yy, { size: 12.5, family: 'mono', color: 'rgba(222,235,250,0.82)' });
    text(ctx, r[1], 1494, yy, { size: 13.5, family: 'mono', weight: 700, color: r[2], align: 'right' });
    line(ctx, 1026, yy + 12, 1498, yy + 12, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });
  text(ctx, 'Kırılmasız (geometrik) ufuk: 3,57·(√h_r + √h_t) km', 1026, 546, { size: 11, family: 'mono', color: 'rgba(205,222,244,0.55)' });
  text(ctx, 'Atmosferik kanal (ducting): sıcaklık/nem terselmesi ışını deniz yüzeyine hapsederek menzili olağanüstü uzatabilir.', 1026, 578, { size: 11.5, family: 'body', color: 'rgba(205,222,244,0.62)', maxWidth: 470 });

  // Alt üç kart
  const cards = [
    { l: 'UFUK = YÜKSEKLİK', v: 'd ∝ √h', s: 'Direği 2× yükseltmek kendi ufkunu yalnızca √2 ≈ 1,41× uzatır; hedef yüksekliği çoğu zaman daha belirleyicidir.', c: a },
    { l: 'ALÇAK HEDEF', v: 'sea-skimmer', s: '10 m’de uçan füze, 400 km enstrümantasyon menzilli radara bile ~36 km’de görünür.', c: '#fbbf24' },
    { l: 'ÇÖZÜM', v: 'yüksek direk + ileri gözcü', s: 'Denizde ufkun ötesini görmek için uçan platform, uydu ya da başka bir gemiyle veri paylaşımı gerekir.', c: '#6ee7a8' },
  ];
  cards.forEach((cd, i) => {
    const x = 80 + i * 488, y = 652, w = 464, h = 82;
    panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(cd.c, 0.26), r: 14 });
    text(ctx, cd.l + '  ·  ' + cd.v, x + 16, y + 24, { size: 12, family: 'display', weight: 600, color: cd.v === 'sea-skimmer' || cd.v === 'd ∝ √h' ? cd.c : '#f5f8fd' });
    text(ctx, cd.s, x + 16, y + 62, { size: 10.8, family: 'body', color: 'rgba(205,222,244,0.68)', maxWidth: w - 32 });
  });
}

// ===========================================================================
// SAHNE 2 — Gemi Radar Süiti
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Gemi Radar Süiti: Kim Neye Bakar?', 'Arama, yüzey, atış kontrolü, aydınlatma, IFF ve EO; hepsi savaş yönetiminde tek resimde birleşir.');
  // Sol: gemi + hüzme demeti
  panel(ctx, 80, 196, 760, 430, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.2), r: 18 });
  chip(ctx, 102, 224, 'ÇOK SENSÖRLÜ GEMİ — GÖREV PAYLAŞIMI', a);
  const sx = 380, sy = 452;
  // deniz halkaları
  for (let k = 0; k < 3; k++) circle(ctx, sx, sy, 80 + k * 58, { stroke: withAlpha(a, 0.08), lw: 1.2, dash: [4, 7] });
  // S-bandı geniş hacim araması (yukarı-sağ geniş koni, yavaş salınım)
  beamWedge(ctx, sx, sy - 30, -0.9 + 0.15 * Math.sin(t * 0.4), 0.26, 310, '#5ad7e8', { fillA: 0.1 });
  // X-bandı ufuk/yüzey (sağ aşağı, dar)
  beamWedge(ctx, sx, sy - 18, 0.24 + 0.06 * Math.sin(t * 0.6), 0.09, 320, b, { fillA: 0.14 });
  // atış kontrol + aydınlatma (tek hedefe kilitli, sağ üst)
  const tgtA = -0.58;
  const tx = sx + Math.cos(tgtA) * 270, ty = sy - 30 + Math.sin(tgtA) * 270;
  beamWedge(ctx, sx + 12, sy - 38, tgtA, 0.03, 300, '#f472b6', { fillA: 0.22 });
  beamWedge(ctx, sx - 12, sy - 38, tgtA, 0.022, 300, '#fbbf24', { fillA: 0.16 });
  line(ctx, sx + 12, sy - 38, tx, ty, { color: withAlpha('#f472b6', 0.7), lw: 1.8, dash: [5, 4] });
  // hedefler
  jetTop(ctx, tx, ty, 0.74, '#f472b6', { angle: tgtA });
  glowDot(ctx, tx, ty, 4, '#f472b6', 12, 1);
  tag(ctx, tx + 2, ty - 30, 'Hava hedefi', { color: '#f472b6', bg: 'rgba(7,13,24,0.86)', border: withAlpha('#f472b6', 0.32), size: 10.5, align: 'center', family: 'mono' });
  // sea-skimmer (sağ alt)
  const skx = sx + Math.cos(0.24) * 310, sky = sy - 18 + Math.sin(0.24) * 310;
  missileTop(ctx, skx, sky, 0.62, b, { angle: 0.24 });
  tag(ctx, skx - 74, sky + 26, 'Sea-skimmer', { color: b, bg: 'rgba(7,13,24,0.86)', border: withAlpha(b, 0.32), size: 10.5, align: 'center', family: 'mono' });
  // uzak uçak (yukarı sol)
  const fx = sx + Math.cos(-0.94) * 300, fy = sy - 30 + Math.sin(-0.94) * 300;
  jetTop(ctx, fx, fy, 0.6, '#5ad7e8', { angle: -0.94 });
  tag(ctx, fx + 6, fy - 28, 'Uzak hava hedefi', { color: '#5ad7e8', bg: 'rgba(7,13,24,0.86)', border: withAlpha('#5ad7e8', 0.32), size: 10.5, align: 'center', family: 'mono' });
  // gemi
  shipTop(ctx, sx, sy, 1.28, a, { angle: 0, radar: true, t, label: null });
  // CMS kutusu
  panel(ctx, 102, 578, 716, 32, { fill: 'rgba(7,13,24,0.85)', stroke: withAlpha(a, 0.3), r: 10 });
  text(ctx, 'SAVAŞ YÖNETİM SİSTEMİ (CMS) — iz füzyonu, tehdit değerlendirme, silah atama', 460, 599, { size: 11.5, family: 'mono', weight: 600, color: a, align: 'center' });

  // Sağ: sensör süiti tablosu
  panel(ctx, 864, 196, 656, 430, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.2), r: 18 });
  chip(ctx, 886, 224, 'GÖREV → BANT → SENSÖR', b);
  const rows = [
    { n: 'Uzun menzil / hacim', bnd: 'L · S', who: 'Dönen veya 4 yüzeyli AESA', c: '#5ad7e8' },
    { n: 'Çok fonksiyonlu arama-takip', bnd: 'S · X', who: '4 sabit yüzeyli AESA', c: a },
    { n: 'Yüzey / ufuk araması', bnd: 'X', who: 'AESA + LPI (FMCW/darbe)', c: b },
    { n: 'Atış kontrol (FCR)', bnd: 'X · Ku · Ka', who: 'Monopulse + EO paketi', c: '#f472b6' },
    { n: 'Aydınlatma', bnd: 'X (CW)', who: 'Yarı aktif füze için sürekli dalga', c: '#fbbf24' },
    { n: 'IFF + ESM + EO/IRST', bnd: 'çeşitli', who: 'Kimlik, pasif dinleme, görüntü', c: '#a78bfa' },
  ];
  rows.forEach((r, i) => {
    const yy = 268 + i * 56;
    const al = ep(u, 0.06 + i * 0.09, 0.18 + i * 0.09);
    panel(ctx, 886, yy, 612, 46, { fill: 'rgba(7,13,24,0.68)', stroke: withAlpha(r.c, 0.25), r: 10, alpha: 0.4 + 0.6 * al });
    circle(ctx, 906, yy + 23, 4, { fill: r.c });
    text(ctx, r.n, 920, yy + 20, { size: 12.5, family: 'display', weight: 600, color: '#f3f8fd' });
    text(ctx, `${r.bnd}  ·  ${r.who}`, 920, yy + 37, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.6)' });
    tag(ctx, 1488, yy + 23, r.bnd, { color: r.c, bg: withAlpha(r.c, 0.12), border: withAlpha(r.c, 0.3), size: 10, family: 'mono', align: 'right' });
  });

  // Alt KPI
  const cards = [
    { l: 'FÜZYON', v: 'tek hava resmi', s: 'radar + EO + ESM izleri CMS’de birleşir', c: a },
    { l: 'GECİKME', v: 'sensör → karar', s: 'veri bağlantısı ve operatör yükü belirleyici', c: b },
    { l: 'GÖREV DAĞILIMI', v: 'bant + mimari seçimi', s: 'uzun menzil S, hassas takip X, güdüm CW', c: '#fbbf24' },
  ];
  cards.forEach((cd, i) => { kpi(ctx, 80 + i * 488, 646, 464, 88, cd.l, cd.v, cd.s, cd.c, { valueSize: 20, alpha: ep(u, 0.1 + i * 0.12, 0.22 + i * 0.12) }); });
}

// ===========================================================================
// SAHNE 3 — Deniz Clutter'ı ve Alçak İrtifa
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Deniz Clutter’ı ve Alçak İrtifa', 'Alçak hedefte direkt ve denizden yansıyan ışın girişir: bazı açılarda parlar, bazılarında kaybolur.');
  // Sol: multipath geometrisi
  panel(ctx, 80, 196, 740, 428, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.2), r: 18 });
  chip(ctx, 102, 224, 'ÇOK YOLLU YAYILMA — direkt + deniz yansıması', a);
  const seaY = 534, rx = 198, tx = 700;
  // deniz
  ctx.save(); const sg = ctx.createLinearGradient(0, seaY - 10, 0, seaY + 120); sg.addColorStop(0, 'rgba(45,212,191,0.02)'); sg.addColorStop(1, 'rgba(45,212,191,0.2)'); ctx.fillStyle = sg; ctx.fillRect(96, seaY, 710, 110); ctx.restore();
  for (let i = 0; i < 4; i++) { ctx.beginPath(); for (let x = 96; x <= 806; x += 8) { const yy = seaY + 8 + i * 15 + Math.sin(x * 0.05 + t * 1.8 + i) * 2.4; if (x === 96) ctx.moveTo(x, yy); else ctx.lineTo(x, yy); } ctx.strokeStyle = withAlpha(a, 0.3 - i * 0.05); ctx.lineWidth = 1.4; ctx.stroke(); }
  // gemi
  shipSide(ctx, rx, 516, 0.5, a, { t, radarOn: true });
  const mastX = rx, mastY = 434; // anten yüksekliği
  // hedef füze: alçak irtifa, ileri geri hareket
  const mX = 660 + 30 * Math.sin(t * 0.4), mY = 480;
  missileTop(ctx, mX, mY, 0.8, '#fbbf24', { angle: 0.02 });
  const hyp1 = Math.hypot(mX - mastX, mY - mastY);
  // direkt ışın
  line(ctx, mastX, mastY, mX, mY, { color: '#fbbf24', lw: 2.2 });
  // yansıyan ışın: denizde yansıma noktası (mast ile hedef arasında, yüksekliklerine göre)
  const reflX = lerp(mastX, mX, 0.5), reflY = seaY + 4;
  line(ctx, mastX, mastY, reflX, reflY, { color: b, lw: 2, dash: [6, 4] });
  line(ctx, reflX, reflY, mX, mY, { color: b, lw: 2, dash: [6, 4] });
  glowDot(ctx, reflX, reflY, 4, b, 10, 1);
  tag(ctx, reflX, reflY + 24, 'denizden yansıma', { color: b, bg: 'rgba(7,13,24,0.86)', border: withAlpha(b, 0.3), size: 10, family: 'mono', align: 'center' });
  tag(ctx, (mastX + mX) / 2 + 6, (mastY + mY) / 2 - 16, 'direkt ışın', { color: '#fbbf24', bg: 'rgba(7,13,24,0.86)', border: withAlpha('#fbbf24', 0.3), size: 10, family: 'mono', align: 'center' });
  // yol farkı
  const pathDiff = (Math.hypot(reflX - mastX, reflY - mastY) + Math.hypot(mX - reflX, mY - reflY) - hyp1);
  text(ctx, 'ΔR ≈ 2·h_r·sinθ  (yansıyan ışın faz farkıyla girişir)', 102, 592, { size: 11.5, family: 'mono', color: 'rgba(222,235,250,0.72)' });

  // Sağ üst: lob deseni (yükseklik açısına göre)
  panel(ctx, 844, 196, 676, 300, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.2), r: 18 });
  chip(ctx, 866, 224, 'GİRİŞİM LOBLARI — 3 GHz, h_r = 30 m (şematik)', b);
  const gx = 896, gy = 268, gw = 592, gh = 170;
  const gx0 = gx, gy0 = gy + gh / 2;
  line(ctx, gx, gy0, gx + gw, gy0, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  // desen: cos²(2π h sinθ / λ); S-bandında (λ=10 cm) loblar ~0,1° aralıkla dizilir (X-bandında daha sık)
  const hr = 30, lam = 0.1, degMax = 0.9;
  const lob = (deg) => { const th = (deg * Math.PI) / 180; return Math.pow(Math.cos((TAU * hr * Math.sin(th)) / lam), 2); };
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 540; i++) { const deg = (i / 540) * degMax; const v = 0.1 + 0.82 * lob(deg) * ep(u, 0.05, 0.4); const xx = gx + (deg / degMax) * gw, yy = gy + gh - v * gh; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = b; ctx.lineWidth = 2.4; ctx.shadowColor = b; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
  for (let d = 0; d <= 9; d += 1) { const deg = d * 0.1; const xx = gx + (deg / degMax) * gw; line(ctx, xx, gy + gh, xx, gy + gh + 5, { color: 'rgba(255,255,255,0.22)', lw: 1 }); text(ctx, `${deg.toFixed(1)}°`, xx, gy + gh + 20, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.55)', align: 'center' }); }
  text(ctx, 'yükseklik açısı (X-bandında loblar daha da sıklaşır)', gx + gw, gy + gh + 38, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.5)', align: 'right' });
  text(ctx, 'parlak lob', gx + gw - 170, gy + 22, { size: 10, family: 'mono', color: b });
  text(ctx, 'sönüm çukuru', gx + gw - 54, gy + 22, { size: 10, family: 'mono', color: '#f87171' });
  // hedef açısı göstergesi (çok küçük açı)
  const tDeg = 0.2 + 0.09 * Math.sin(t * 0.6);
  const txx = gx + (tDeg / degMax) * gw, tyy = gy + gh - (0.1 + 0.82 * lob(tDeg)) * gh;
  line(ctx, txx, gy, txx, gy + gh, { color: withAlpha('#fbbf24', 0.6), lw: 1.5, dash: [3, 4] });
  glowDot(ctx, txx, tyy, 4.5, '#fbbf24', 10, 1);
  tag(ctx, txx, gy + 44, `hedef ${tDeg.toFixed(2)}° — sinyal ${lob(tDeg) > 0.5 ? 'güçlü' : lob(tDeg) > 0.15 ? 'zayıf' : 'kayıp!'}`, { color: '#1b1304', bg: '#fbbf24', size: 10, align: 'center', family: 'mono', weight: 700 });

  // Sağ alt: zorluklar + çözümler
  const cols = [
    { t: 'CLUTTER', c: '#fbbf24', l: ['Deniz yüzeyi + dalga tepeleri (sea spike)', 'Hücre alanı ↓ = dar hüzme + kısa darbe', 'CFAR eşiği yerel gürültüyle yükselir'] },
    { t: 'ÇÖZÜMLER', c: '#6ee7a8', l: ['Yüksek PRF + uzun CPI → Doppler görünür', 'Frekans çeşitleme → lob sönümüne direnç', 'MTD + CFAR + EO/IRST füzyonu'] },
  ];
  cols.forEach((cd, i) => {
    const x = 844 + i * 346, y = 512, w = 330, h = 172;
    panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(cd.c, 0.26), r: 16 });
    chip(ctx, x + 16, y + 28, cd.t, cd.c, { size: 10.5 });
    cd.l.forEach((ln, k) => { circle(ctx, x + 22, y + 60 + k * 34, 2.4, { fill: cd.c }); paragraph(ctx, ln, x + 32, y + 56 + k * 34, w - 48, { size: 11.2, family: 'body', color: 'rgba(218,231,247,0.78)', lh: 1.3, maxLines: 2 }); });
  });

  // Alt KPI
  const cards = [
    { l: 'ÇOK YOLLU LOB', v: 'bazı açılarda söner', s: 'ΔR ≈ 2h_r sinθ → cos² girişim deseni', c: b },
    { l: 'DENİZ CLUTTER’I', v: 'σ⁰ ve sea spike', s: 'rüzgâr, dalga, polarizasyon ve geliş açısına bağlı', c: '#fbbf24' },
    { l: 'ALÇAK HEDEF', v: 'yüksek PRF + MTD', s: 'dar hüzme, darbe sıkıştırma, CFAR ve EO desteği', c: '#6ee7a8' },
  ];
  cards.forEach((cd, i) => { kpi(ctx, 80 + i * 488, 640, 464, 94, cd.l, cd.v, cd.s, cd.c, { valueSize: 19, alpha: ep(u, 0.1 + i * 0.12, 0.22 + i * 0.12) }); });
}

// ===========================================================================
// SAHNE 4 — Dönen Yüz mü, Dört Sabit Yüz mü?
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Dönen Yüz mü, Dört Sabit Yüz mü?', 'Maliyet ve ağırlık mı, saniyede çok kez güncelleme ve eşzamanlı çoklu görev mi?');
  // Sol: dönen
  panel(ctx, 80, 196, 700, 420, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha('#fbbf24', 0.22), r: 18 });
  chip(ctx, 102, 224, 'DÖNEN TEK YÜZ — 30 rpm, tur ≈ 2 sn', '#fbbf24');
  const cx1 = 300, cy1 = 456;
  const rotA = mod(t * 0.55, 1) * TAU;
  for (let k = 0; k < 4; k++) { circle(ctx, cx1, cy1, 120 + k * 22, { stroke: withAlpha('#fbbf24', 0.1), lw: 1.2 }); }
  // hüzme konisi: dönen yön
  ctx.save(); ctx.translate(cx1, cy1); ctx.rotate(rotA - Math.PI / 2);
  const bg = ctx.createLinearGradient(0, 0, -180, 0); bg.addColorStop(0, withAlpha('#fbbf24', 0.35)); bg.addColorStop(1, withAlpha('#fbbf24', 0));
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-170, -24); ctx.lineTo(-170, 24); ctx.closePath(); ctx.fillStyle = bg; ctx.fill(); ctx.restore();
  shipTop(ctx, cx1, cy1, 1.1, '#fbbf24', { angle: 0, radar: false });
  // hedef blipleri
  const blips1 = [{ r: 0.5, a: 0.7, color: '#fbbf24', label: 'hedef A' }, { r: 0.72, a: 2.4, color: '#f87171', label: 'hedef B' }];
  blips1.forEach((bl) => { const bx = cx1 + Math.sin(bl.a) * bl.r * 190, by = cy1 - Math.cos(bl.a) * bl.r * 190; glowDot(ctx, bx, by, 4, bl.color, 10, 0.85); });
  text(ctx, 'her hedefe aynı yöne ~2 s’de bir bakar', cx1, cy1 + 154, { size: 11, family: 'mono', color: 'rgba(205,222,244,0.62)', align: 'center' });
  // güncelleme zaman çizelgesi
  const tlX = 500, tlY = 300, tlW = 250, tlH = 170;
  panel(ctx, tlX, tlY, tlW, tlH, { fill: 'rgba(7,13,24,0.7)', stroke: withAlpha('#fbbf24', 0.2), r: 12 });
  text(ctx, 'GÜNCELLEME', tlX + 12, tlY + 24, { size: 10, family: 'mono', color: '#fbbf24' });
  for (let k = 0; k < 5; k++) { const yy = tlY + 46 + k * 23; line(ctx, tlX + 12, yy, tlX + tlW - 12, yy, { color: 'rgba(255,255,255,0.08)', lw: 1 }); const hit = mod(t * 0.55, 1) * tlW < 0 + 20 + k * 10; text(ctx, k === 0 ? 'Arama' : k === 1 ? 'A takip' : k === 2 ? 'B takip' : k === 3 ? 'Aydınlatma' : 'Boşta', tlX + 14, yy - 3, { size: 9.2, family: 'mono', color: 'rgba(205,222,244,0.55)' }); }
  const scanBarY = 66 + mod(t * 0.55, 1) * (tlH - 80);
  line(ctx, tlX + 8, tlY + scanBarY, tlX + tlW - 8, tlY + scanBarY, { color: '#fbbf24', lw: 2 });
  text(ctx, 'güncelleme aralığı = tur süresi', 102, 588, { size: 11.5, family: 'mono', color: 'rgba(222,235,250,0.7)' });

  // Sağ: 4 yüzeyli sabit
  panel(ctx, 820, 196, 700, 420, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.22), r: 18 });
  chip(ctx, 842, 224, 'DÖRT SABİT YÜZ — 360° kesintisiz, elektronik tarama', a);
  const cx2 = 1130, cy2 = 456, sz = 128;
  for (let k = 0; k < 4; k++) {
    const ang = (k * Math.PI) / 2;
    const fx = cx2 + Math.cos(ang), fy = cy2 + Math.sin(ang);
    // panel duvarı (yüz)
    ctx.save(); ctx.translate(cx2 + Math.cos(ang) * 84, cy2 + Math.sin(ang) * 84); ctx.rotate(ang + Math.PI / 2);
    D.roundRect(ctx, -sz / 2, -10, sz, 20, 5); ctx.fillStyle = withAlpha(a, 0.28); ctx.fill(); ctx.strokeStyle = a; ctx.lineWidth = 2; ctx.stroke();
    // elektronik tarama konisi ±45° dönen yüzün normali etrafında
    const sc = 0.55 * Math.sin(t * 0.9 + k * 1.4);
    const bAng = ang + sc;
    const bx0 = cx2 + Math.cos(ang) * 84, by0 = cy2 + Math.sin(ang) * 84;
    ctx.beginPath(); ctx.moveTo(bx0, by0); ctx.lineTo(bx0 + Math.cos(bAng - 0.2) * 105, by0 + Math.sin(bAng - 0.2) * 105); ctx.lineTo(bx0 + Math.cos(bAng + 0.2) * 105, by0 + Math.sin(bAng + 0.2) * 105); ctx.closePath();
    ctx.fillStyle = withAlpha(a, 0.16); ctx.fill(); ctx.restore();
  }
  shipTop(ctx, cx2, cy2, 1.1, a, { angle: 0, radar: false });
  // hedef B'ye öncelikli hızlı hüzme
  const bt = [cx2 + 190, cy2 - 84];
  glowDot(ctx, bt[0], bt[1], 4.5, '#f87171', 12, 1);
  R.jetTop(ctx, bt[0], bt[1], 0.62, '#f87171', { angle: 0.2 });
  line(ctx, cx2 + 70, cy2 - 30, bt[0] - 12, bt[1] + 7, { color: withAlpha('#f87171', 0.55), lw: 1.6, dash: [4, 5] });
  text(ctx, 'öncelikli hedefe saniyede birkaç kez hüzme', cx2, cy2 + 154, { size: 11, family: 'mono', color: 'rgba(205,222,244,0.62)', align: 'center' });
  // sağ mini karşılaştırma
  const comp2 = [['Arama', 'sürekli', a], ['Takip', 'çok sık', a], ['Aydınlatma', 'eşzamanlı', a], ['Modül', '4×', '#fbbf24'], ['Ağırlık/Güç', 'yüksek', '#fbbf24']];
  comp2.forEach((r, i) => { const yy = 286 + i * 38; panel(ctx, 1330, yy - 20, 164, 32, { fill: 'rgba(7,13,24,0.7)', stroke: withAlpha(r[2], 0.22), r: 8 }); text(ctx, r[0], 1342, yy + 1, { size: 10, family: 'mono', color: 'rgba(205,222,244,0.65)' }); text(ctx, r[1], 1482, yy + 1, { size: 10.5, family: 'mono', weight: 700, color: r[2], align: 'right' }); });

  // Alt karşılaştırma şeridi
  panel(ctx, 80, 634, 1440, 98, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.22), r: 16 });
  const compRows = [
    ['KAPSAMA', '360° mekanik + elektronik sektör', '360° kesintisiz dört yüz'],
    ['GÜNCELLEME', 'tur süresiyle sınırlı (sn)', 'çok sık; öncelikli hedefe hüzme ayırma'],
    ['MALİYET / AĞIRLIK / ISI', '1× modül, verimli', '3–4× modül, yüksek güç ve soğutma'],
  ];
  compRows.forEach((r, i) => {
    const yy = 664 + i * 24;
    text(ctx, r[0], 104, yy, { size: 10.5, family: 'mono', weight: 600, color: b });
    text(ctx, r[1], 420, yy, { size: 11.5, family: 'body', color: 'rgba(251,191,36,0.88)' });
    text(ctx, r[2], 920, yy, { size: 11.5, family: 'body', color: 'rgba(45,212,191,0.92)' });
  });
}

// ===========================================================================
// SAHNE 5 — Dünya Deniz Radarlarına Bakış
// ===========================================================================
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Dünya Deniz Radarlarına Bakış', 'Hangi bant, kaç yüz, pasif mi aktif mi? Aynı soruya farklı mühendislik cevapları.');
  const list = [
    { n: 'AN/SPY-1D(V)', band: 'S', arch: 'PESA · 4 yüz', note: 'Aegis’in klâsik radarı', c: '#60a5fa', faces: 4, rot: false, ddof: 1, dband: [2, 4] },
    { n: 'AN/SPY-6(V)1', band: 'S', arch: 'AESA · 4 yüz', note: '37 RMA/yüz · DDG Flight III', c: '#2dd4bf', faces: 4, rot: false, ddof: 2, dband: [2, 4] },
    { n: 'Sampson', band: 'S', arch: 'AESA · 2 yüz dönen', note: 'Type 45 · Sea Viper', c: '#38bdf8', faces: 2, rot: true, ddof: 2, dband: [2, 4] },
    { n: 'Sea Fire', band: 'S', arch: 'Tam dijital AESA · 4 yüz', note: '300+ km, 800+ iz, 90° irtifa (üretici)', c: '#2dd4bf', faces: 4, rot: false, ddof: 3, dband: [2, 4] },
    { n: 'EMPAR', band: 'C', arch: 'PESA · 1 yüz dönen', note: 'Horizon/PAAMS · ASTER güdümü', c: '#a3e635', faces: 1, rot: true, ddof: 1, dband: [4, 8] },
    { n: 'APAR', band: 'X', arch: 'AESA · 4 yüz', note: 'Hollanda/Almanya fırkateynleri', c: '#fbbf24', faces: 4, rot: false, ddof: 4, dband: [8, 12] },
    { n: 'MF-STAR (ELM-2248)', band: 'S', arch: 'Dijital AESA · 4 yüz', note: 'Korvet 250+ km / fırkateyn 450+ km (üretici)', c: '#2dd4bf', faces: 4, rot: false, ddof: 2, dband: [2, 4] },
    { n: 'NS200', band: 'S', arch: 'AESA · dönen çok hüzmeli', note: 'Thales · 400 km’ye kadar (üretici)', c: '#60a5fa', faces: 1, rot: true, ddof: 2, dband: [2, 4] },
    { n: 'Kronos', band: 'C / X', arch: 'AESA · dönen veya 4 yüz', note: 'Leonardo · C arama, X StarFire', c: '#a3e635', faces: 4, rot: true, ddof: 2, dband: [4, 8] },
    { n: 'SMART-S Mk2', band: 'S', arch: 'Dönen çok hüzmeli 3D', note: 'Thales tasarımı; ASELSAN da üretir', c: '#38bdf8', faces: 1, rot: true, ddof: 1, dband: [2, 4] },
    { n: 'CENK 400-N', band: 'S', arch: 'GaN 2 eksen AESA · dönen', note: 'ASELSAN · TCG İstanbul · 400 km enstr., >160 km avcı (üretici)', c: '#ef4444', faces: 1, rot: true, ddof: 2, dband: [2, 4] },
    { n: 'ÇAFRAD', band: 'S + X', arch: 'GaN AESA süiti · UMR+ÇFR+AYR+IFF', note: 'ASELSAN · TF-2000 ana sensörü', c: '#fbbf24', faces: 4, rot: false, ddof: 4, dband: [2, 12] },
  ];
  const cw = 340, ch = 148, gx = 24, gy = 16;
  const x0 = 80, y0 = 196;
  const cur = Math.floor(clamp((u - 0.03) / 0.8) * list.length);
  list.forEach((r, i) => {
    const col = i % 4, row = Math.floor(i / 4);
    const x = x0 + col * (cw + gx), y = y0 + row * (ch + gy);
    const isCur = i === cur;
    const al = u > 0.02 + i * 0.06 ? 1 : 0.45;
    panel(ctx, x, y, cw, ch, { fill: isCur ? withAlpha(r.c, 0.1) : 'rgba(8,14,26,0.72)', stroke: withAlpha(r.c, isCur ? 0.85 : 0.24), r: 14, alpha: al, lw: isCur ? 2 : 1.3 });
    // mini motif
    const mx = x + cw - 46, my = y + 42;
    if (r.faces === 4) {
      for (let k = 0; k < 4; k++) { const an = (k * Math.PI) / 2 + Math.PI / 4; const px = mx + Math.cos(an) * 17, py = my + Math.sin(an) * 17; ctx.save(); ctx.translate(px, py); ctx.rotate(an + Math.PI / 2); D.roundRect(ctx, -10, -3.5, 20, 7, 2); ctx.fillStyle = withAlpha(r.c, isCur ? 0.95 : 0.55); ctx.fill(); ctx.restore(); }
      circle(ctx, mx, my, 3, { fill: r.c, alpha: isCur ? 1 : 0.75 });
    } else {
      ctx.save(); ctx.translate(mx, my); ctx.rotate(isCur ? t * 1.4 : 0.5 + i); D.roundRect(ctx, -19, -4.5, 38, 9, 3); ctx.fillStyle = withAlpha(r.c, isCur ? 0.95 : 0.6); ctx.fill(); ctx.restore();
      circle(ctx, mx, my, 3, { fill: r.c });
      circle(ctx, mx, my, 20, { stroke: withAlpha(r.c, 0.25), lw: 1.2, dash: [3, 4] });
    }
    text(ctx, r.n, x + 16, y + 32, { size: 16.5, family: 'display', weight: 600, color: '#f5f8fd', maxWidth: cw - 86 });
    // bant + mimari çipleri
    let tx = x + 16;
    tx += tag(ctx, tx, y + 58, `${r.band}-bandı`, { color: r.c, bg: withAlpha(r.c, 0.12), border: withAlpha(r.c, 0.3), size: 9.8, family: 'mono' }) + 6;
    tag(ctx, tx, y + 58, r.arch.split(' · ')[0], { color: 'rgba(222,235,250,0.82)', bg: 'rgba(255,255,255,0.06)', border: 'rgba(255,255,255,0.12)', size: 9.8, family: 'mono' });
    text(ctx, r.arch.split(' · ').slice(1).join(' · ') || '—', x + 16, y + 84, { size: 10.5, family: 'mono', color: withAlpha(r.c, 0.85) });
    paragraph(ctx, r.note, x + 16, y + 106, cw - 32, { size: 11.2, family: 'body', color: 'rgba(214,228,246,0.68)', lh: 1.35, maxLines: 2 });
  });
  text(ctx, 'Tablodaki değerler üretici ve açık kaynaklardan derlenmiştir; mimari sınıflandırması radarın ana tarama yüzeyine göredir. Kesin performans resmî şartnamelere bağlıdır.', 80, 704, { size: 11, family: 'body', color: 'rgba(205,222,244,0.55)' });
  tag(ctx, 1520, 704, 'Görsel: üretici / açık kaynak verileri', { color: b, bg: 'rgba(7,13,24,0.86)', border: withAlpha(b, 0.28), size: 10, family: 'mono', align: 'right' });
}

export function renderCh07(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
