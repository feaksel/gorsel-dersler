// Bölüm 08 — Millî Gözün Doğuşu: CENK ve ÇAFRAD (5 sahne)
import * as D from '../engine/draw.js';
import * as R from '../engine/radar.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand, text, paragraph, panel, line, circle, glowDot, tag, arrow, plot } = D;
const { ep, sx, fade, kpi, eqBox, chip, block, shipSide, shipTop, jetTop, missileTop, beamWedge } = R;

// ===========================================================================
// SAHNE 1 — Millî Radarın Yolculuğu
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Millî Radarın Yolculuğu', '1991’deki karardan bugünkü katmanlı ekosisteme: otuz yılı aşan kararlı yatırım.');
  // Sol üst: kurumsal anlatı
  panel(ctx, 80, 196, 400, 224, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.24), r: 18 });
  chip(ctx, 102, 224, '1991 · ASELSAN REHİS', a);
  text(ctx, 'Radar Teknoloji Merkezi', 102, 270, { size: 23, family: 'display', weight: 600, color: '#f5f8fd' });
  paragraph(ctx, 'Savunma Sanayi İcra Komitesi kararıyla radar, ulusal teknoloji önceliği ilan edildi. Otuz yılda tek üründen katmanlı bir ekosisteme geçildi.', 102, 300, 356, { size: 13.5, family: 'body', color: 'rgba(216,229,246,0.76)', lh: 1.5, maxLines: 5 });
  text(ctx, 'SMART-S Mk2 üretimi → ALPER → MAR-D / CENK → ÇAFRAD → MURAD', 102, 394, { size: 10.5, family: 'mono', color: withAlpha(b, 0.85), maxWidth: 356 });

  // Sağ üst: zaman tüneli
  panel(ctx, 504, 196, 1016, 224, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.2), r: 18 });
  chip(ctx, 526, 224, 'DÖNÜM NOKTALARI', b);
  const stops = [
    { y: '1991', t: 'Karar', s: 'Radar ulusal öncelik', c: a },
    { y: '2000’ler', t: 'İlk millî sistemler', s: 'ALPER LPI, MAR-D mirası', c: '#f97316' },
    { y: '2018', t: 'ÇAFRAD Faz-1', s: 'TCG Göksu · ESSM canlı atış', c: b },
    { y: '2024', t: 'TCG İstanbul', s: 'CENK 400-N + AKREP + ALPER', c: '#ef4444' },
    { y: '2025 →', t: 'MURAD & ÇAFRAD METE', s: 'Saha testleri, ihracat, TF-2000', c: '#fbbf24' },
  ];
  const x0 = 540, step = 190;
  line(ctx, x0, 304, x0 + step * 4, 304, { color: 'rgba(255,255,255,0.16)', lw: 2 });
  const progLine = clamp((u - 0.05) / 0.75, 0, 1) * step * 4;
  line(ctx, x0, 304, x0 + progLine, 304, { color: a, lw: 3 });
  stops.forEach((s, i) => {
    const x = x0 + i * step;
    const on = u > 0.05 + i * 0.13;
    circle(ctx, x, 304, 9, { fill: on ? s.c : '#0b1424', stroke: s.c, lw: 2, alpha: on ? 1 : 0.35 });
    glowDot(ctx, x, 304, on ? 3.5 : 2, s.c, 10, on ? 1 : 0.3);
    text(ctx, s.y, x, 274, { size: 15, family: 'mono', weight: 700, color: on ? s.c : 'rgba(205,222,244,0.35)', align: 'center' });
    text(ctx, s.t, x, 344, { size: 13.5, family: 'display', weight: 600, color: on ? '#f5f8fd' : 'rgba(205,220,240,0.4)', align: 'center', maxWidth: 176 });
    paragraph(ctx, s.s, x - 86, 366, 172, { size: 10.2, family: 'mono', color: `rgba(205,222,244,${on ? 0.62 : 0.3})`, lh: 1.3, align: 'center', maxLines: 2 });
  });

  // Alt: ekosistem kartları
  chip(ctx, 80, 452, 'BUGÜNÜN KATMANLI EKOSİSTEMİ', '#6ee7a8');
  const eco = [
    { d: 'DENİZ', c: '#2dd4bf', l: ['CENK 200/300/400-N · 500/600/700-N', 'ÇAFRAD · ÇAFRAD METE', 'AKREP 100-N · 300-N · AKREP-NI', 'ALPER 100-N · 200-N · 210-N'], n: 4 },
    { d: 'KARA', c: '#f97316', l: ['ALP 100-G · 300-G · 500-G SEİRS', 'KALKAN 050/100/200-G · KALKAN-II', 'AKREP 100-G · 1000-G', 'STR 400-G · 700-G · ACAR'], n: 4 },
    { d: 'HAVA & KIYI', c: '#38bdf8', l: ['MURAD 100-A AESA burun radarı', 'FULMAR 200-A · 500-A SAR', 'SERDAR 100-Co kıyı gözetleme', 'HTRS 100 hava trafik radarı'], n: 4 },
  ];
  eco.forEach((e, i) => {
    const x = 80 + i * 488, y = 476, w = 464, h = 206;
    const al = ep(u, 0.12 + i * 0.16, 0.3 + i * 0.16);
    panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(e.c, 0.28), r: 16, alpha: 0.35 + 0.65 * al });
    chip(ctx, x + 18, y + 30, e.d, e.c, { alpha: al });
    e.l.forEach((ln, k) => { circle(ctx, x + 24, y + 64 + k * 32, 2.6, { fill: withAlpha(e.c, 0.9) }); text(ctx, ln, x + 36, y + 68 + k * 32, { size: 12, family: 'mono', color: 'rgba(224,236,250,0.84)', alpha: al }); });
    // mini sayı
    text(ctx, `${e.n}+`, x + w - 18, y + 34, { size: 24, family: 'display', weight: 700, color: withAlpha(e.c, 0.75), align: 'right', alpha: al });
  });
  text(ctx, 'ASELSAN REHİS radar ve elektronik harp sistemleri · HAVELSAN savaş yönetimi (ADVENT) · STM gemi entegrasyonu · ROKETSAN silahlar', 80, 708, { size: 11.5, family: 'body', color: 'rgba(205,222,244,0.55)' });
}

// ===========================================================================
// SAHNE 2 — CENK: Dönen 4D Göz
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('CENK: Dönen 4D Göz', 'Tek yüzey 360° dönerken hüzme elektronik olarak önden bakar: mekanik + elektronik tarama.');
  // Sol: dönen radar
  panel(ctx, 80, 196, 660, 430, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.22), r: 18 });
  chip(ctx, 102, 224, 'CENK 400-N — DÖNEN 2 EKSEN AESA', a);
  const cx = 408, cy = 450, R = 176;
  const rot = mod(t * 0.35, 1) * TAU;
  // menzil halkaları
  for (let k = 1; k <= 3; k++) circle(ctx, cx, cy, R * k / 3, { stroke: withAlpha(a, 0.12), lw: 1.2, dash: [4, 6] });
  // hacim taraması: dönen hüzmenin yukarı doğru yelpazesi (S-band geniş)
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
  const bg = ctx.createLinearGradient(0, 0, -R, 0); bg.addColorStop(0, withAlpha(a, 0.32)); bg.addColorStop(1, withAlpha(a, 0.02));
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-R, -50); ctx.lineTo(-R, 50); ctx.closePath(); ctx.fillStyle = bg; ctx.fill();
  ctx.strokeStyle = withAlpha(a, 0.35); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-R, -50); ctx.moveTo(0, 0); ctx.lineTo(-R, 50); ctx.stroke();
  // elektronik öne bakış: dönüş yönünden +60° ileride ikinci hüzme (X-bandı değil, aynı radarın elektronik sektörü)
  const eOff = 0.55;
  ctx.save(); ctx.rotate(-eOff);
  const eg = ctx.createLinearGradient(0, 0, -R * 0.9, 0); eg.addColorStop(0, withAlpha(b, 0.28)); eg.addColorStop(1, withAlpha(b, 0));
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-R * 0.92, -16); ctx.lineTo(-R * 0.92, 16); ctx.closePath(); ctx.fillStyle = eg; ctx.fill();
  ctx.strokeStyle = withAlpha(b, 0.65); ctx.lineWidth = 1.6; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-R * 0.92, -16); ctx.moveTo(0, 0); ctx.lineTo(-R * 0.92, 16); ctx.stroke(); ctx.restore();
  ctx.restore();
  // dönen anten yüzeyi
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
  D.roundRect(ctx, -14, -58, 28, 116, 6); ctx.fillStyle = withAlpha(a, 0.3); ctx.fill(); ctx.strokeStyle = a; ctx.lineWidth = 2.4; ctx.stroke();
  for (let k = -2; k <= 2; k++) line(ctx, -8, k * 20, 8, k * 20, { color: withAlpha(a, 0.45), lw: 1.2 });
  ctx.restore();
  shipTop(ctx, cx, cy, 1.05, a, { angle: 0, radar: false });
  // etiketler
  tag(ctx, 102, 270, '360° mekanik dönüş · 30 rpm', { color: '#f5f8fd', bg: 'rgba(7,13,24,0.86)', border: 'rgba(255,255,255,0.16)', size: 10.5, family: 'mono' });
  tag(ctx, 102, 304, '100° elektronik tarama sektörü (±50°)', { color: b, bg: 'rgba(7,13,24,0.86)', border: withAlpha(b, 0.3), size: 10.5, family: 'mono' });
  tag(ctx, 102, 338, '70° irtifa (izlemede 80°)', { color: a, bg: 'rgba(7,13,24,0.86)', border: withAlpha(a, 0.3), size: 10.5, family: 'mono' });
  text(ctx, 'Hedefler: A uçağı, B seyir füzesi', 102, 590, { size: 11, family: 'mono', color: 'rgba(205,222,244,0.6)' });
  // hedefler
  jetTop(ctx, cx + 138, cy - 112, 0.62, b, { angle: -0.4 });
  missileTop(ctx, cx - 150, cy + 38, 0.62, '#6ee7a8', { angle: 0.1 });
  text(ctx, '4D: menzil + yan açı + yükseliş + Doppler/zaman', 102, 612, { size: 11.5, family: 'mono', color: withAlpha(b, 0.85) });

  // Sağ: CENK ailesi kartları
  const models = [
    { n: 'CENK 200-N', band: 'X-bandı', rows: [['Menzil', '100 km etkin'], ['İrtifa / dönüş', '70° · 15/30/60 rpm'], ['İz / ağırlık', '200 iz · <450 kg'], ['Soğutma', 'hava']], c: '#fb923c' },
    { n: 'CENK 300-N', band: 'S-bandı', rows: [['Menzil', 'resmî sayfada yok'], ['İrtifa / dönüş', '70° · 30 rpm'], ['İz / ağırlık', '1000 iz · <900 kg'], ['Soğutma', 'sıvı']], c: '#38bdf8' },
    { n: 'CENK 400-N', band: 'S-bandı · GaN', rows: [['Menzil', '400 km enstr.* · >160 km avcı*'], ['İrtifa / dönüş', '70° (80°) · 30 rpm'], ['İz / ağırlık', '1000 iz** · <1,8 t'], ['Soğutma / özellik', 'sıvı · 2 eksen AESA']], c: a },
  ];
  models.forEach((m, i) => {
    const x = 764 + (i === 2 ? 0 : 0), w = 0;
  });
  // Üstte 400-N büyük, altta 200/300 yan yana
  const big = models[2];
  panel(ctx, 764, 196, 756, 208, { fill: withAlpha(a, 0.08), stroke: withAlpha(a, 0.5), r: 18 });
  chip(ctx, 786, 226, `AMİRAL GEMİSİ · ${big.n} · ${big.band}`, a);
  big.rows.forEach((r, i) => {
    const x = 786 + (i % 2) * 362, y = 262 + Math.floor(i / 2) * 58;
    text(ctx, r[0], x, y + 14, { size: 10, family: 'mono', color: 'rgba(205,222,244,0.55)' });
    text(ctx, r[1], x, y + 38, { size: 16, family: 'mono', weight: 600, color: '#f5f8fd' });
  });
  text(ctx, 'TCG İstanbul’un ana arama radarı · 2022 broşürü: 400 km enstr., >160 km avcı, 360° mek. + ~100° elektronik.', 786, 386, { size: 10.5, family: 'body', color: 'rgba(205,222,244,0.6)' });
  models.slice(0, 2).forEach((m, i) => {
    const x = 764 + i * 384, y = 424, w = 372, h = 202;
    panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(m.c, 0.28), r: 16 });
    chip(ctx, x + 18, y + 28, `${m.n} · ${m.band}`, m.c, { size: 10.5 });
    m.rows.forEach((r, k) => {
      const yy = y + 62 + k * 31;
      text(ctx, r[0], x + 18, yy, { size: 11, family: 'mono', color: 'rgba(205,222,244,0.55)' });
      text(ctx, r[1], x + w - 18, yy, { size: 12.5, family: 'mono', weight: 600, color: '#f5f8fd', align: 'right' });
    });
    if (i === 0) text(ctx, 'Basında MAR-D adıyla anılan radarın devamı', x + 18, y + h - 14, { size: 10, family: 'mono', color: 'rgba(205,222,244,0.48)' });
    else text(ctx, 'Orta sınıf gemi için S-bandı seçeneği', x + 18, y + h - 14, { size: 10, family: 'mono', color: 'rgba(205,222,244,0.48)' });
  });

  // Alt not + KPI
  text(ctx, '* 2022 tarihli üretici broşürü; güncel web sayfası bu değerleri tekrarlamaz.  ** Broşür sürümüne göre 500 veya 1000 iz. Tüm değerlerde ±%10 tolerans.', 80, 652, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.5)' });
  const cards = [
    { l: 'MİMARİ', v: '2 eksen AESA', s: 'mekanik + elektronik tarama', c: a },
    { l: 'T/R MODÜLÜ', v: 'GaN', s: 'yüksek güç yoğunluğu, sıvı soğutma', c: b },
    { l: 'AİLE', v: '200 → 700-N', s: 'X ve S bant, IFF süiti dahil', c: '#38bdf8' },
    { l: 'KULLANIM', v: 'İstif sınıfı', s: 'TCG İstanbul · ihracat (CENK 200-N)', c: '#6ee7a8' },
  ];
  cards.forEach((cd, i) => { kpi(ctx, 80 + i * 366, 664, 342, 74, cd.l, cd.v, cd.s, cd.c, { valueSize: 18, alpha: ep(u, 0.1 + i * 0.1, 0.2 + i * 0.1) }); });
}

// ===========================================================================
// SAHNE 3 — ÇAFRAD: Dört Parçalı Dijital Kalkan
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('ÇAFRAD: Dört Parçalı Dijital Kalkan', 'UMR + ÇFR + AYR + IFF: tek süit içinde erken ihbar, hassas takip, aydınlatma ve kimlik.');
  // Sol: TF-2000 şematik
  panel(ctx, 80, 196, 560, 436, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.22), r: 18 });
  chip(ctx, 102, 224, 'ÇAFRAD SÜİTİ — TF-2000 ŞEMATİK', a);
  const cx = 344, cy = 428;
  // kapsama halkaları
  for (let k = 1; k <= 3; k++) circle(ctx, cx, cy, 52 + k * 44, { stroke: withAlpha(a, 0.1), lw: 1.2, dash: [4, 6] });
  // UMR S-bandı uzun menzil: geniş yelpaze (dört yöne, çok geniş) - iki büyük panel
  for (let k = 0; k < 4; k++) {
    const ang = (k * Math.PI) / 2 + Math.PI / 4;
    beamWedge(ctx, cx + Math.cos(ang) * 44, cy + Math.sin(ang) * 44, ang, 0.24, 190, '#5ad7e8', { fillA: 0.11 });
  }
  // ÇFR X-bandı: dört sabit yüz (daha dar, parlak tarama)
  for (let k = 0; k < 4; k++) {
    const ang = (k * Math.PI) / 2;
    const px = cx + Math.cos(ang) * 34, py = cy + Math.sin(ang) * 34;
    const scan = 0.3 * Math.sin(t * 0.9 + k * 1.6);
    beamWedge(ctx, px, py, ang + scan, 0.055, 150, b, { fillA: 0.22 });
    ctx.save(); ctx.translate(px, py); ctx.rotate(ang + Math.PI / 2); D.roundRect(ctx, -22, -5, 44, 10, 3); ctx.fillStyle = withAlpha(b, 0.7); ctx.fill(); ctx.restore();
  }
  // AYR aydınlatma: tek hedefe sürekli ışın (sürekli dar ışın)
  const tx = cx + Math.cos(-0.7) * 170, ty = cy + Math.sin(-0.7) * 170;
  line(ctx, cx + 18, cy - 24, tx, ty, { color: '#f472b6', lw: 2.4 });
  beamWedge(ctx, cx + 18, cy - 24, -0.7, 0.025, 170, '#f472b6', { fillA: 0.16 });
  jetTop(ctx, tx, ty, 0.58, '#f472b6', { angle: -0.7 });
  tag(ctx, tx + 6, ty - 26, 'AYR aydınlatma', { color: '#f472b6', bg: 'rgba(7,13,24,0.86)', border: withAlpha('#f472b6', 0.3), size: 9.8, family: 'mono', align: 'center' });
  // sea-skimmer
  const sx2 = cx + Math.cos(0.16) * 200, sy2 = cy + Math.sin(0.16) * 200;
  missileTop(ctx, sx2, sy2, 0.6, '#6ee7a8', { angle: 0.16 });
  tag(ctx, sx2 - 24, sy2 + 26, 'sea-skimmer', { color: '#6ee7a8', bg: 'rgba(7,13,24,0.86)', border: withAlpha('#6ee7a8', 0.3), size: 9.8, family: 'mono', align: 'center' });
  shipTop(ctx, cx, cy, 1.1, a, { angle: 0, radar: true, t });
  text(ctx, 'IFF anteni: dönmeyen, 450 km, STANAG 4193', 102, 586, { size: 10.8, family: 'mono', color: '#a78bfa' });
  text(ctx, 'Tek direkte toplanabilir veya gövdeye dağıtık yerleştirilebilir.', 102, 608, { size: 10.5, family: 'body', color: 'rgba(205,222,244,0.55)' });

  // Sağ: 4 alt sistem kartı (2×2)
  const subs = [
    { n: 'UMR', t: 'Uzun Menzilli Radar', band: 'S-bandı', range: '450 km', tracks: '>2000 iz', role: 'Uzun menzilli hacim araması; hava/suüstü tespit, takip, sınıflandırma', c: '#5ad7e8' },
    { n: 'ÇFR', t: 'Çok Fonksiyonlu Radar', band: 'X-bandı', range: '150 km', tracks: '>1000 iz', role: 'Hacim + ufuk hattı araması; satha yakın hızlı/küçük hedef takibi', c: b },
    { n: 'AYR', t: 'Aydınlatma Radarı', band: 'X-bandı', range: '150 km', tracks: 'yarı aktif güdüm', role: 'Yarı aktif füzeler (ör. ESSM) için hedef aydınlatma', c: '#f472b6' },
    { n: 'IFF', t: 'Dost-Düşman Tanıma', band: 'dönmeyen AESA', range: '450 km', tracks: 'Mod 1/2/3/C/S/5', role: 'STANAG 4193 uyumlu sorgulama; dostu düşmandan ayırır', c: '#a78bfa' },
  ];
  subs.forEach((s, i) => {
    const x = 660 + (i % 2) * 434, y = 196 + Math.floor(i / 2) * 222, w = 420, h = 206;
    const al = ep(u, 0.06 + i * 0.1, 0.2 + i * 0.1);
    panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.74)', stroke: withAlpha(s.c, 0.32), r: 16, alpha: 0.4 + 0.6 * al });
    tag(ctx, x + 18, y + 34, s.n, { color: '#07101c', bg: s.c, size: 12.5, family: 'mono', weight: 800 });
    text(ctx, s.t, x + 84, y + 39, { size: 12.5, family: 'display', weight: 600, color: '#f5f8fd' });
    text(ctx, s.band, x + w - 18, y + 39, { size: 10.5, family: 'mono', color: withAlpha(s.c, 0.85), align: 'right' });
    line(ctx, x + 18, y + 58, x + w - 18, y + 58, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    text(ctx, s.range, x + 18, y + 92, { size: 24, family: 'mono', weight: 700, color: s.c });
    text(ctx, s.tracks, x + w - 18, y + 92, { size: 13, family: 'mono', weight: 600, color: '#f5f8fd', align: 'right' });
    paragraph(ctx, s.role, x + 18, y + 122, w - 36, { size: 12, family: 'body', color: 'rgba(216,229,246,0.72)', lh: 1.42, maxLines: 3 });
  });

  // Alt: yolculuk şeridi
  panel(ctx, 80, 646, 1440, 88, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.22), r: 16 });
  const phases = [
    ['2012', 'Faz-1 başlangıcı', 'SSİK kararı · tek yüz ÇFR/AYR prototipi'],
    ['2018', 'TCG Göksu canlı atış', 'ÇFR takip + AYR güdümü → ESSM hedefi vurdu'],
    ['Faz-2', 'Çok yüzlü sürüm + UMR', 'TF-2000 entegrasyonu hedefleniyor'],
    ['2025/26', 'ÇAFRAD METE', '4 sabit panel, X-bandı, 360°, >1000 iz'],
  ];
  phases.forEach((p, i) => {
    const x = 104 + i * 350;
    text(ctx, p[0], x, 678, { size: 16, family: 'mono', weight: 700, color: [b, '#6ee7a8', '#5ad7e8', a][i] });
    text(ctx, p[1], x + 82, 678, { size: 13, family: 'display', weight: 600, color: '#f5f8fd' });
    text(ctx, p[2], x, 704, { size: 10.5, family: 'body', color: 'rgba(205,222,244,0.62)', maxWidth: 324 });
  });
}

// ===========================================================================
// SAHNE 4 — ÇAFRAD Görev Zamanlaması
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('ÇAFRAD Görev Zamanlaması', 'UMR görür, ÇFR kilitlenir, AYR aydınlatır: bantlar ve antenler bir orkestra gibi çalışır.');
  // Üst: zincir diyagramı
  panel(ctx, 80, 196, 1440, 244, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.2), r: 18 });
  chip(ctx, 102, 224, 'İPUCU ZİNCİRİ — UMR → ÇFR → ATEŞ KONTROL → AYR → FÜZE', a);
  const blocks = [
    { t: 'UMR · S-bandı', s: '450 km · hacim araması', c: '#5ad7e8' },
    { t: 'ÇFR · X-bandı', s: '150 km · hassas takip / sınıflandırma', c: b },
    { t: 'CMS / Atış Kontrol', s: 'ADVENT · tehdit değerlendirme', c: '#6ee7a8' },
    { t: 'AYR · X-bandı', s: '150 km · yarı aktif aydınlatma', c: '#f472b6' },
    { t: 'ESSM / Füze', s: 'yarı aktif güdüm · hedefe kilit', c: '#fbbf24' },
  ];
  const bw = 258, gap = 24, bx0 = 102, by = 258, bh = 122;
  const stage = Math.min(4, Math.floor(clamp((u - 0.05) / 0.8) * 5));
  blocks.forEach((bl, i) => {
    const x = bx0 + i * (bw + gap);
    const on = i <= stage, act = i === stage;
    block(ctx, x, by, bw, bh, bl.t, bl.s, bl.c, { alpha: on ? 1 : 0.4, active: act ? 1 : on ? 0.25 : 0, titleSize: 15.5, subSize: 10.5 });
    // dalga animasyonu
    if (on) { for (let k = 0; k < 2; k++) { const ph = mod(t * 0.7 + k / 2, 1); circle(ctx, x + 34 + ph * 40, by + bh - 20, 4 + ph * 10, { stroke: withAlpha(bl.c, (1 - ph) * 0.35), lw: 1.4 }); } }
    if (i < 4) arrow(ctx, x + bw + 2, by + bh / 2, x + bw + gap - 3, by + bh / 2, { color: withAlpha(bl.c, i < stage ? 0.85 : 0.22), lw: 2.2, head: 9 });
  });
  // aşağıda kaynak yönetimi zaman çizelgesi (AESA hüzme dilimleri)
  const tlX = 102, tlY = 394, tlW = 1396;
  text(ctx, 'AESA KAYNAK YÖNETİMİ — hüzme zaman dilimleri (şematik)', 102, 404, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(205,222,244,0.6)' });
  const slots = ['UMR tarama', 'ÇFR hacim', 'ÇFR takip', 'ÇFR takip', 'AYR aydınlatma', 'IFF', 'UMR tarama', 'ÇFR hassas', 'AYR aydınlatma', 'ECCM/LJF'];
  slots.forEach((s, i) => {
    const x = tlX + (i / slots.length) * tlW, w = tlW / slots.length - 4;
    const active = Math.floor(mod(t * 0.5, 1) * slots.length) === i;
    const c = s.startsWith('UMR') ? '#5ad7e8' : s.startsWith('AYR') ? '#f472b6' : s.startsWith('IFF') ? '#a78bfa' : s.startsWith('ECCM') ? '#6ee7a8' : b;
    D.roundRect(ctx, x + 2, 414, w, 16, 5); ctx.fillStyle = withAlpha(c, active ? 0.85 : 0.2); ctx.fill();
    if (active) { ctx.save(); ctx.shadowColor = c; ctx.shadowBlur = 10; ctx.fill(); ctx.restore(); }
  });

  // Alt sol: örnek senaryo adımları
  panel(ctx, 80, 458, 760, 276, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.2), r: 18 });
  chip(ctx, 102, 488, 'ÖRNEK SENARYO — SEA-SKIMMER TEHDİDİ', b);
  const steps = [
    ['T+0 s', 'UMR, 180 km’deki alçak hedefi hacim taramasında yakalar', '#5ad7e8'],
    ['T+0,3 s', 'ÇFR hüzmesi ipucu yönüne atılır; darbe sıkıştırma + Doppler ile sınıflandırır', b],
    ['T+0,8 s', 'CMS tehdit değerlendirir; IFF sorgusu dost mu diye bakar', '#6ee7a8'],
    ['T+1,2 s', 'AYR hedefe kilitlenir, sürekli dalga aydınlatması başlar', '#f472b6'],
    ['T+2,0 s', 'ESSM yarı aktif güdümle hedefe yönelir; ÇFR yeni hedefleri izlemeye devam eder', '#fbbf24'],
  ];
  steps.forEach((st, i) => {
    const yy = 526 + i * 40;
    const on = i <= stage;
    circle(ctx, 116, yy - 4, 5, { fill: on ? st[2] : 'rgba(255,255,255,0.12)' });
    text(ctx, st[0], 132, yy, { size: 11.5, family: 'mono', weight: 700, color: on ? st[2] : 'rgba(205,222,244,0.35)' });
    text(ctx, st[1], 206, yy, { size: 12, family: 'body', color: `rgba(220,234,250,${on ? 0.84 : 0.35})`, maxWidth: 618 });
    if (i < steps.length - 1) line(ctx, 116, yy + 6, 116, yy + 30, { color: 'rgba(255,255,255,0.1)', lw: 1.2 });
  });

  // Alt sağ: kritik yetenekler
  const caps = [
    { t: 'BANT AYRIMI', c: '#5ad7e8', s: 'S-bandı uzun menzil ve hacim; X-bandı çözünürlük, takip ve aydınlatma.' },
    { t: 'KAYNAK YÖNETİMİ', c: b, s: 'Hüzme, arama durmadan öncelikli hedeflere ve ateş kontrolüne ayrılır.' },
    { t: 'IFF & ECCM', c: '#a78bfa', s: 'STANAG 4193 Modes 1/2/3/C/S/5; elektronik korunma ve LJF mantığı.' },
    { t: 'DAĞITIK YERLEŞİM', c: '#6ee7a8', s: 'Unsurlar tek direkte toplanabilir ya da gövdeye dağıtılabilir.' },
  ];
  caps.forEach((cd, i) => {
    const x = 864 + (i % 2) * 334, y = 458 + Math.floor(i / 2) * 142, w = 320, h = 130;
    panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(cd.c, 0.26), r: 15, alpha: ep(u, 0.1 + i * 0.12, 0.24 + i * 0.12) });
    chip(ctx, x + 16, y + 28, cd.t, cd.c, { size: 10 });
    paragraph(ctx, cd.s, x + 16, y + 60, w - 32, { size: 12, family: 'body', color: 'rgba(218,231,247,0.76)', lh: 1.45, maxLines: 4 });
  });
}

// ===========================================================================
// SAHNE 5 — CENK mi ÇAFRAD mı?
// ===========================================================================
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('CENK mi ÇAFRAD mı? Birlikte Nasıl Çalışırlar?', 'Rakip değil, farklı platform ve görevlerin iki cevabı: dönen 4D arama ve dört yüzeyli çok görevli süit.');
  // Sol: İstif sınıfı / TCG İstanbul
  panel(ctx, 80, 196, 700, 420, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha('#f97316', 0.24), r: 18 });
  chip(ctx, 102, 224, 'İSTİF SINIFI · TCG İSTANBUL (F-515)', '#f97316');
  shipSide(ctx, 236, 580, 0.86, '#f97316', { t, radarOn: true });
  // sensör işaretleri
  const labels = [
    ['CENK 400-N', 'ana arama radarı', 236, 448, a],
    ['AKREP 300-N ×2', 'atış kontrol', 386, 500, '#fb923c'],
    ['ALPER 200-N', 'LPI yüzey radarı', 396, 538, '#38bdf8'],
    ['AKREP-NI', 'ESSM aydınlatma', 462, 566, '#f472b6'],
  ];
  labels.forEach((l, i) => {
    const al = ep(u, 0.1 + i * 0.12, 0.25 + i * 0.12);
    if (i === 0) { line(ctx, 236, 442, 236, 350, { color: withAlpha(l[4], 0.6), lw: 1.5 }); circle(ctx, 236, 352, 12, { stroke: withAlpha(l[4], 0.8), lw: 1.8, alpha: al }); }
    text(ctx, l[0], l[2], l[3], { size: 13, family: 'mono', weight: 700, color: l[4], alpha: al });
    text(ctx, l[1], l[2] + D.measureText(ctx, l[0], { size: 13, family: 'mono', weight: 700 }).width + 10, l[3], { size: 10.8, family: 'mono', color: `rgba(214,228,246,${0.6 * al})` });
  });
  // sensör listesi alt
  const istif = ['CENK 400-N · S-bandı GaN 2 eksen AESA arama', 'AKREP 300-N · X+Ka atış kontrol + AKREP-NI · X CW aydınlatma', 'ALPER 200-N · darbeli LPI yüzey radarı', 'ADVENT savaş yönetimi · MİDLAS/HİSAR-D · GÖKDENİZ'];
  istif.forEach((s, i) => { text(ctx, '▸ ' + s, 102, 378 + i * 22, { size: 11.2, family: 'mono', color: 'rgba(222,235,250,0.72)', alpha: ep(u, 0.15 + i * 0.08, 0.3 + i * 0.08), maxWidth: 650 }); });

  // Sağ: TF-2000 / ÇAFRAD
  panel(ctx, 820, 196, 700, 420, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.26), r: 18 });
  chip(ctx, 842, 224, 'TF-2000 HAVA SAVUNMA MUHRİBİ · ÇAFRAD', a);
  const cx = 1170, cy = 486;
  for (let k = 0; k < 4; k++) { const an = (k * Math.PI) / 2 + Math.PI / 4; beamWedge(ctx, cx + Math.cos(an) * 50, cy + Math.sin(an) * 50, an, 0.22, 130, '#5ad7e8', { fillA: 0.13 }); }
  for (let k = 0; k < 4; k++) {
    const an = (k * Math.PI) / 2, px = cx + Math.cos(an) * 38, py = cy + Math.sin(an) * 38;
    beamWedge(ctx, px, py, an + 0.3 * Math.sin(t * 0.8 + k), 0.05, 112, b, { fillA: 0.22 });
    ctx.save(); ctx.translate(px, py); ctx.rotate(an + Math.PI / 2); D.roundRect(ctx, -20, -4.5, 40, 9, 3); ctx.fillStyle = withAlpha(b, 0.75); ctx.fill(); ctx.restore();
  }
  shipTop(ctx, cx, cy, 1.18, a, { angle: 0, radar: true, t });
  const cfrad = ['UMR · S-bandı · 450 km · >2000 iz · hacim araması', 'ÇFR · X-bandı · 150 km · >1000 iz · hassas takip', 'AYR · X-bandı · 150 km · yarı aktif aydınlatma', 'IFF · dönmeyen AESA · STANAG 4193 · 450 km'];
  cfrad.forEach((s, i) => { text(ctx, '▸ ' + s, 842, 378 + i * 22, { size: 11.2, family: 'mono', color: 'rgba(222,235,250,0.72)', alpha: ep(u, 0.2 + i * 0.08, 0.35 + i * 0.08), maxWidth: 650 }); });
  tag(ctx, 842, 286, 'ÇAFRAD METE: 4 sabit X-bandı panel, 360°, >1000 iz', { color: a, bg: 'rgba(7,13,24,0.86)', border: withAlpha(a, 0.32), size: 10.5, family: 'mono' });

  // Orta: VS rozeti
  circle(ctx, 800, 406, 26, { fill: '#07101c', stroke: 'rgba(255,255,255,0.2)', lw: 1.5 });
  text(ctx, 'VS', 800, 412, { size: 15, family: 'mono', weight: 700, color: 'rgba(230,240,252,0.8)', align: 'center' });

  // Alt: karşılaştırma + doğru soru
  const compare = [
    ['MİMARİ', 'Dönen 2 eksen AESA (tek yüz)', 'Çok yüzlü/dağıtık AESA süiti (S+X)'],
    ['GÖREV', 'Arama + iz takibi, maliyet etkin', 'Erken ihbar + hassas takip + füze güdümü'],
    ['PLATFORM', 'İstif sınıfı fırkateyn', 'TF-2000 hava savunma muhribi'],
    ['ÖLÇEK', 'Fırkateyn ölçeği · düşük maliyet/güç', 'Bölge hava savunması · yüksek güç/ağırlık'],
  ];
  panel(ctx, 80, 632, 1040, 100, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.22), r: 16 });
  compare.forEach((r, i) => {
    const yy = 660 + i * 20;
    text(ctx, r[0], 102, yy, { size: 10, family: 'mono', weight: 600, color: b });
    text(ctx, r[1], 230, yy, { size: 11, family: 'body', color: 'rgba(251,191,36,0.88)' });
    text(ctx, r[2], 650, yy, { size: 11, family: 'body', color: 'rgba(239,120,120,0.95)' });
  });
  panel(ctx, 1136, 632, 384, 100, { fill: withAlpha(a, 0.1), stroke: withAlpha(a, 0.4), r: 16 });
  text(ctx, 'DOĞRU SORU', 1156, 660, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.0 });
  paragraph(ctx, '“Hangisi daha iyi?” değil: hangi platform, hangi görevi kaç saniyede yapmalı?', 1156, 686, 346, { size: 13.2, family: 'display', weight: 600, color: '#f5f8fd', lh: 1.35, maxLines: 3 });
}

export function renderCh08(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
