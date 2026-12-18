// Bölüm 09 — Atış Kontrolünden Göklere: AKREP ve Millî Radar Ailesi (5 sahne)
import * as D from '../engine/draw.js';
import * as R from '../engine/radar.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand, text, paragraph, panel, line, circle, glowDot, tag, arrow, plot } = D;
const { ep, sx, fade, kpi, eqBox, chip, block, shipSide, shipTop, jetTop, droneTop, missileTop, beamWedge, cellGrid } = R;

// ===========================================================================
// SAHNE 1 — AKREP: Atış Kontrolünün İğnesi
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('AKREP: Atış Kontrolünün İğnesi', 'Arama radarı bulur; AKREP kilitlenir, hassas 3B iz üretir, EO ile füzyon yapar ve silahı yönlendirir.');
  // Sol: angajman zinciri
  panel(ctx, 80, 196, 760, 430, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.22), r: 18 });
  chip(ctx, 102, 224, 'HEDEF → AKREP → SİLAH: ATIŞ KONTROL DÖNGÜSÜ', a);
  // gemi
  const shX = 214, shY = 520;
  shipSide(ctx, shX, shY, 0.62, a, { t, radarOn: true });
  // AKREP anteni (çanak) gemi direğinde; hedefe döner
  const antX = shX + 10, antY = shY - 58;
  const tgtX = 690 + 20 * Math.sin(t * 0.5), tgtY = 330;
  const ang = Math.atan2(tgtY - antY, tgtX - antX);
  // hedef uçağı
  jetTop(ctx, tgtX, tgtY, 0.8, '#fbbf24', { angle: -0.15 });
  const locked = u > 0.25;
  const lockP = ep(u, 0.22, 0.35);
  // kilit hüzmesi
  if (locked) {
    beamWedge(ctx, antX, antY, ang, 0.022, 440, '#f472b6', { fillA: 0.24 * lockP });
    line(ctx, antX, antY, tgtX - 20, tgtY + 12, { color: withAlpha('#f472b6', 0.7 * lockP), lw: 1.8, dash: [5, 4] });
  }
  // EO konisi (pasif)
  if (u > 0.45) {
    const eoP = ep(u, 0.42, 0.55);
    beamWedge(ctx, 300, 440, ang - 0.08, 0.03, 430, '#6ee7a8', { fillA: 0.14 * eoP });
  }
  // kilit kutusu
  if (locked) {
    const bs = 36 + 18 * (1 - lockP);
    ctx.save(); ctx.globalAlpha = lockP; ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2.4; ctx.setLineDash([8, 5]);
    ctx.strokeRect(tgtX - bs, tgtY - bs * 0.7, bs * 2, bs * 1.4); ctx.restore();
    tag(ctx, tgtX, tgtY - 52, 'KİLİT · 3B iz · yüksek güncelleme', { color: '#1b1304', bg: '#fbbf24', size: 10.5, family: 'mono', weight: 700, align: 'center' });
  }
  // anten çanak görünümü
  ctx.save(); ctx.translate(antX, antY); ctx.rotate(ang);
  ctx.beginPath(); ctx.ellipse(0, 0, 12, 24, 0, 0, TAU); ctx.fillStyle = withAlpha(a, 0.35); ctx.fill(); ctx.strokeStyle = a; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  // EO paketi etiketi
  tag(ctx, 300, 408, 'EO: IR + gündüz + lazer', { color: '#6ee7a8', bg: 'rgba(7,13,24,0.86)', border: withAlpha('#6ee7a8', 0.3), size: 10, family: 'mono', align: 'center' });
  // RF / EO füzyon göstergesi
  const fusion = locked ? 1 : 0.3;
  text(ctx, 'RF + EO füzyon takibi', 102, 588, { size: 11.5, family: 'mono', weight: 600, color: '#fbbf24', alpha: fusion });
  line(ctx, 102, 600, 238, 600, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  D.roundRect(ctx, 102, 600, 136 * ep(u, 0.35, 0.7), 6, 3); ctx.fillStyle = '#6ee7a8'; ctx.fill();
  text(ctx, 'Tespit → kilit → 3B iz → silah çözümü', 102, 616, { size: 11.5, family: 'body', color: 'rgba(205,222,244,0.62)' });
  // silah (füze) ikonu
  if (u > 0.6) { const mp = ep(u, 0.6, 0.72); R.missileTop(ctx, lerp(350, 560, mp), lerp(560, 380, mp), 0.62, '#f472b6', { angle: -0.65 }); }

  // Sağ: AKREP ailesi
  const fam = [
    { n: 'AKREP 100-G', hub: 'KARA', band: 'bant yayımlanmadı', range: '—', note: 'KORKUT 35 mm · monopulse + darbe sıkıştırma · hareket hâlinde', c: '#fb923c' },
    { n: 'AKREP 100-N', hub: 'DENİZ', band: 'Ku', range: '30 km', note: 'EO paketi · GÖKDENİZ/ADKG · zarif bozulma · pasif takip', c: b },
    { n: 'AKREP 300-N', hub: 'DENİZ', band: 'X + Ka', range: '120 km', note: 'Çift monopulse reflektör · CW aydınlatma (ESSM) · TCG İstanbul', c: a },
    { n: 'AKREP-NI', hub: 'DENİZ', band: 'X (CW)', range: '150 km', note: 'Aydınlatma radarı · ESSM tüm modlar · FCR’ye entegre', c: '#f472b6' },
  ];
  fam.forEach((m, i) => {
    const y = 196 + i * 108, x = 864, w = 656, h = 96;
    const al = ep(u, 0.04 + i * 0.1, 0.16 + i * 0.1);
    panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.74)', stroke: withAlpha(m.c, 0.28), r: 14, alpha: 0.4 + 0.6 * al });
    text(ctx, m.n, x + 18, y + 30, { size: 17, family: 'display', weight: 700, color: '#f5f8fd' });
    tag(ctx, x + w - 18, y + 26, m.hub, { color: m.c, bg: withAlpha(m.c, 0.12), border: withAlpha(m.c, 0.3), size: 10, family: 'mono', align: 'right' });
    text(ctx, `${m.band}  ·  ${m.range}`, x + 18, y + 54, { size: 12, family: 'mono', weight: 600, color: m.c });
    text(ctx, m.note, x + 18, y + 78, { size: 11.2, family: 'body', color: 'rgba(214,228,246,0.68)', maxWidth: w - 36 });
  });
  // 1000-G notu
  panel(ctx, 864, 630, 656, 84, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha('#fbbf24', 0.24), r: 14 });
  text(ctx, 'AKREP 1000-G', 882, 660, { size: 14, family: 'display', weight: 600, color: '#fbbf24' });
  text(ctx, 'Çok fonksiyonlu atış kontrol radarı (ÇFAKR): AESA, döner veya durağan çalışır; arama + hassas takip.', 882, 682, { size: 11, family: 'body', color: 'rgba(214,228,246,0.68)', maxWidth: 620 });

  // Alt: yetenek kartları
  const cards = [
    { l: 'HEDEF YOĞUNLUĞU', v: 'yüksek güncelleme', s: 'miliradyan düzeyinde açı, 3B iz; manevralı hedef takibi', c: a },
    { l: 'TRACK SPLIT', v: 'ayrılan hedefe kilit', s: 'uçak bomba bırakır veya füze atarsa yeni hızlı hedefe otomatik kilit', c: '#fbbf24' },
    { l: 'PASİF MOD', v: 'EO ile takip', s: 'RF yayın kesilip kızılötesi/gündüz kamerası + lazerle izleme', c: '#6ee7a8' },
  ];
  cards.forEach((cd, i) => { kpi(ctx, 80 + i * 488, 642, 464, 88, cd.l, cd.v, cd.s, cd.c, { valueSize: 19, alpha: ep(u, 0.1 + i * 0.12, 0.22 + i * 0.12) }); });
}

// ===========================================================================
// SAHNE 2 — ALPER: Sessiz Göz ve LPI
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('ALPER: Sessiz Göz ve LPI', 'Görülmeden görmek: düşük tepe gücü, geniş bant ve frekans atlama, düşman ESM’ini zorlar.');
  // Sol: LPI karşılaştırması
  panel(ctx, 80, 196, 760, 430, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.22), r: 18 });
  chip(ctx, 102, 224, 'ESM ALICISI NE GÖRÜR? — klasik darbe vs LPI', a);
  const gx = 118, gy = 266, gw = 684, gh = 118;
  // ESM algılama eşiği
  const thY = gy + gh * 0.45;
  line(ctx, gx, thY, gx + gw, thY, { color: '#f87171', lw: 1.8, dash: [6, 5] });
  text(ctx, 'ESM tespit eşiği', gx + gw, thY - 8, { size: 10.5, family: 'mono', color: '#f87171', align: 'right' });
  // klasik darbeli radar sinyali: yüksek ince dikmeler
  text(ctx, 'KLASİK DARBELİ RADAR', 118, 252, { size: 11, family: 'mono', weight: 700, color: '#fbbf24' });
  for (let k = 0; k < 3; k++) {
    const xx = gx + 70 + k * 72;
    const h = gh * 0.8 * (0.6 + 0.4 * Math.max(0, Math.sin(t * 3 + k)));
    D.roundRect(ctx, xx - 3, gy + gh - h, 6, h, 3); ctx.fillStyle = '#fbbf24'; ctx.fill();
    // kesikli çizgiler: tespit edildi
    text(ctx, '✓ tespit', xx, gy + gh - h - 10, { size: 9.5, family: 'mono', color: '#f87171', align: 'center' });
  }
  // ALPER LPI: düşük geniş mush + frekans atlamaları
  text(ctx, 'ALPER LPI (FMCW / frekans atlama)', gx + 350, 252, { size: 11, family: 'mono', weight: 700, color: '#6ee7a8', align: 'right' });
  ctx.save();
  const hopSet = [0.16, 0.24, 0.2, 0.3, 0.18, 0.26, 0.22, 0.29];
  for (let k = 0; k < 8; k++) {
    const xx = gx + 350 + k * 40, hh = gh * hopSet[Math.floor(mod(t * 2 + k, 8))] * 0.42;
    D.roundRect(ctx, xx, gy + gh - hh, 34, hh, 4); ctx.fillStyle = withAlpha('#6ee7a8', 0.42); ctx.fill();
    // ESM eşiği altında mı?
    const above = hh > gh - (thY - gy);
    if (above) { line(ctx, xx, thY - 6, xx + 34, thY - 6, { color: '#f87171', lw: 1.2 }); }
  }
  ctx.restore();
  text(ctx, 'güç zaman-frekans üzerine yayılır → eşiğin altında kalır', gx + 674, gy + gh + 22, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.55)', align: 'right' });
  // zaman-frekans küçük kareleri
  const tfX = 118, tfY = 430, cols = 26, rows = 7;
  cellGrid(ctx, tfX, tfY, cols, rows, 17, 12, (i, j) => {
    const isHop = j === Math.floor(mod(t * 5, rows));
    const on = (i >= 12) ? isHop : (j === 3 && i % 4 === 0);
    return { color: on ? (i >= 12 ? withAlpha('#6ee7a8', 0.8) : withAlpha('#fbbf24', 0.85)) : 'rgba(255,255,255,0.04)' };
  });
  text(ctx, 'zaman-frekans doluluğu: darbe (sol) enerjiyi tek kanalda toplar; LPI (sağ) geniş banda yayar ve atlar.', 118, 566, { size: 11, family: 'body', color: 'rgba(205,222,244,0.62)' });
  text(ctx, 'gizli ama görünmez değil: modern ESM geniş bantta uzun süreli enerjiyi yine de fark edebilir.', 118, 588, { size: 11, family: 'mono', color: '#fbbf24' });

  // Sağ: ALPER ailesi
  const alps = [
    { n: 'ALPER 100-N', up: 'SU ÜSTÜ', wf: 'X-bandı FMCW · frekans atlama', rng: '36 deniz mili', d: '1 mW – 1 W seçilebilir çıkış; 12/24/36 NM menzil modları; yüksek menzil çözünürlüğü', c: '#6ee7a8' },
    { n: 'ALPER 200-N', up: 'SU ÜSTÜ', wf: 'Darbeli LPI · frekans atlama', rng: 'yüzey gözetleme', d: 'Seyir radarlarıyla birlikte gizlilik gerektiren görevlerde; TCG İstanbul’da entegre', c: b },
    { n: 'ALPER 210-N', up: 'DENİZALTI', wf: 'Özel darbeli LPI · frekans atlama', rng: '48 deniz mili', d: '15 m çözünürlük · 1–200 W · 100 iz ARPA · (W)AIS · 60 bara dayanıklı anten seçeneği', c: '#a78bfa' },
  ];
  alps.forEach((m, i) => {
    const y = 196 + i * 146, x = 864, w = 656, h = 132;
    const al = ep(u, 0.05 + i * 0.12, 0.2 + i * 0.12);
    panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.74)', stroke: withAlpha(m.c, 0.3), r: 15, alpha: 0.4 + 0.6 * al });
    text(ctx, m.n, x + 18, y + 32, { size: 17, family: 'display', weight: 700, color: '#f5f8fd' });
    tag(ctx, x + w - 18, y + 28, m.up, { color: m.c, bg: withAlpha(m.c, 0.12), border: withAlpha(m.c, 0.3), size: 10, family: 'mono', align: 'right' });
    text(ctx, `${m.wf}  ·  ${m.rng}`, x + 18, y + 58, { size: 12, family: 'mono', weight: 600, color: m.c });
    paragraph(ctx, m.d, x + 18, y + 82, w - 36, { size: 11.3, family: 'body', color: 'rgba(214,228,246,0.7)', lh: 1.4, maxLines: 2 });
  });
  // DALYAN notu
  panel(ctx, 864, 640, 656, 74, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha('#a78bfa', 0.24), r: 14 });
  text(ctx, 'MİRAS: DALYAN', 882, 668, { size: 12.5, family: 'mono', weight: 700, color: '#a78bfa' });
  text(ctx, 'Denizaltılar için geliştirilen ilk millî LPI radar; ALPER 210-N bu hattın devamıdır.', 882, 692, { size: 11, family: 'body', color: 'rgba(214,228,246,0.66)' });

  // Alt KPI
  const cards = [
    { l: 'FMCW', v: 'sürekli düşük güç', s: 'kısa süreli parlak darbe yerine uzun, yayvan yayın', c: '#6ee7a8' },
    { l: 'FREKANS ATLAMA', v: 'geniş bant', s: 'ESM’nin frekans takibini ve karıştırmayı zorlaştırır', c: b },
    { l: 'ALPER 210-N', v: 'denizaltı direği', s: '48 NM · 15 m çözünürlük · 60 bar anten seçeneği', c: '#a78bfa' },
  ];
  cards.forEach((cd, i) => { kpi(ctx, 80 + i * 488, 642, 464, 88, cd.l, cd.v, cd.s, cd.c, { valueSize: 19, alpha: ep(u, 0.1 + i * 0.12, 0.22 + i * 0.12) }); });
}

// ===========================================================================
// SAHNE 3 — MURAD, ALP ve KALKAN: Gökyüzü ve Kara
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('MURAD, ALP ve KALKAN: Gökyüzü ve Kara', 'Aynı teknoloji tabanı üç farklı dünyada: avcı uçağının burnunda, erken ihbar hattında ve hava savunma ağında.');
  const cols = [
    { t: 'MURAD 100-A', sub: 'AESA BURUN RADARI', c: '#38bdf8', motif: 'jet',
      rows: [['Sınıf', 'AESA · geniş bant · GaN'], ['Hüzme', 'çevik + alt dizi DBF'], ['Modlar', 'BVR güdüm, MTT, SAR, GMTI'], ['Platform', 'F-16 Özgür · Kızılelma']],
      note: '2025 faaliyet raporu: GÖKDOĞAN ile test; Kızılelma’da radar güdümlü BVR atışı.' },
    { t: 'ALP 100-G / 300-G', sub: 'GÖZETLEME & ERKEN İHBAR', c: '#f97316', motif: 'truck',
      rows: [['Bant', 'S-bandı AESA + DBF'], ['ALP 100-G', '>100 NM · 8×8 mobil'], ['ALP 300-G', 'uzun menzil · düşük RKA · ARM'], ['Güvenilirlik', '3000 sa MTBCF · %99,9']],
      note: 'ALP 500-G sabit SEİRS üyesi; entegre Mode 5 IFF, karıştırıcı yön bulma, C-RAM.' },
    { t: 'KALKAN 100-G', sub: 'HAVA SAVUNMA ARAMA', c: '#6ee7a8', motif: 'mobile',
      rows: [['Bant', 'X-bandı · çok hüzmeli AESA'], ['Menzil', '70+ km etkin'], ['Yetenek', '3B iz · DBF · entegre IFF'], ['Entegrasyon', 'AKREP 100-G · CRAM']],
      note: 'KALKAN 050-G kompakt AESA; KALKAN 200-G ve 400-G aileyle büyür.' },
  ];
  const cw = 464, ch = 424;
  cols.forEach((cd, i) => {
    const x = 80 + i * 488, y = 196;
    const al = ep(u, 0.05 + i * 0.12, 0.22 + i * 0.12);
    panel(ctx, x, y, cw, ch, { fill: 'rgba(8,14,26,0.74)', stroke: withAlpha(cd.c, 0.3), r: 18, alpha: 0.4 + 0.6 * al });
    chip(ctx, x + 20, y + 30, cd.t, cd.c, { alpha: al });
    text(ctx, cd.sub, x + cw - 20, y + 34, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.58)', align: 'right', alpha: al });
    const mx = x + cw / 2, my = y + 136;
    if (cd.motif === 'jet') {
      R.jetTop(ctx, mx, my, 1.25, cd.c, { angle: 0 });
      // burun radar dalgaları
      for (let k = 0; k < 4; k++) { const ph = mod(t * 0.4 + k / 4, 1); circle(ctx, mx + 40, my, 10 + ph * 56, { stroke: withAlpha(cd.c, (1 - ph) * 0.5), lw: 1.8 }); }
      beamWedge(ctx, mx + 38, my, 0.2, 0.16, 120, cd.c, { fillA: 0.16 });
      text(ctx, 'burun AESA dizisi', mx + 68, my + 56, { size: 10, family: 'mono', color: withAlpha(cd.c, 0.75) });
    } else if (cd.motif === 'truck') {
      // mobil radar aracı + büyük dizi
      D.roundRect(ctx, mx - 116, my + 8, 112, 40, 8); ctx.fillStyle = 'rgba(11,20,36,0.95)'; ctx.fill(); ctx.strokeStyle = cd.c; ctx.lineWidth = 2; ctx.stroke();
      circle(ctx, mx - 88, my + 52, 10, { fill: '#0b1526', stroke: cd.c, lw: 2 }); circle(ctx, mx - 36, my + 52, 10, { fill: '#0b1526', stroke: cd.c, lw: 2 });
      ctx.save(); ctx.translate(mx - 8, my + 2); ctx.rotate(-0.18); D.roundRect(ctx, -26, -34, 52, 68, 6); ctx.fillStyle = withAlpha(cd.c, 0.26); ctx.fill(); ctx.strokeStyle = cd.c; ctx.lineWidth = 2.2; ctx.stroke(); for (let k = 0; k < 4; k++) line(ctx, -16, -22 + k * 15, 16, -22 + k * 15, { color: withAlpha(cd.c, 0.4), lw: 1.2 }); ctx.restore();
      for (let k = 0; k < 4; k++) { const ph = mod(t * 0.35 + k / 4, 1); ctx.beginPath(); ctx.arc(mx - 8, my - 2, 34 + ph * 130, -0.85, 0.04); ctx.strokeStyle = withAlpha(cd.c, (1 - ph) * 0.45); ctx.lineWidth = 2; ctx.stroke(); }
      text(ctx, 'S-bandı AESA + sayısal hüzmeleme', mx + 16, my + 78, { size: 10, family: 'mono', color: withAlpha(cd.c, 0.75), align: 'center' });
    } else {
      // mobil arama radarı
      D.roundRect(ctx, mx - 98, my + 26, 106, 34, 7); ctx.fillStyle = 'rgba(11,20,36,0.95)'; ctx.fill(); ctx.strokeStyle = cd.c; ctx.lineWidth = 2; ctx.stroke();
      circle(ctx, mx - 72, my + 64, 9, { fill: '#0b1526', stroke: cd.c, lw: 2 }); circle(ctx, mx - 22, my + 64, 9, { fill: '#0b1526', stroke: cd.c, lw: 2 });
      line(ctx, mx + 4, my + 28, mx + 4, my - 12, { color: cd.c, lw: 2.4 });
      const rot = Math.sin(t * 0.9) * 0.5;
      ctx.save(); ctx.translate(mx + 4, my - 22); ctx.rotate(rot); D.roundRect(ctx, -36, -8, 72, 16, 4); ctx.fillStyle = withAlpha(cd.c, 0.3); ctx.fill(); ctx.strokeStyle = cd.c; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      for (let k = 0; k < 3; k++) { const ph = mod(t * 0.4 + k / 3, 1); ctx.beginPath(); ctx.arc(mx + 4, my - 22, 26 + ph * 94, -1.1 + rot, -0.15 + rot); ctx.strokeStyle = withAlpha(cd.c, (1 - ph) * 0.45); ctx.lineWidth = 2; ctx.stroke(); }
      text(ctx, 'çok hüzmeli AESA · taret entegrasyonu', mx, my + 86, { size: 10, family: 'mono', color: withAlpha(cd.c, 0.75), align: 'center' });
    }
    cd.rows.forEach((r, k) => {
      const yy = y + 230 + k * 32;
      text(ctx, r[0], x + 20, yy, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.55)' });
      text(ctx, r[1], x + cw - 20, yy, { size: 12, family: 'mono', weight: 600, color: '#f5f8fd', align: 'right', maxWidth: cw - 156 });
      line(ctx, x + 20, yy + 11, x + cw - 20, yy + 11, { color: 'rgba(255,255,255,0.055)', lw: 1 });
    });
    panel(ctx, x + 16, y + ch - 66, cw - 32, 52, { fill: withAlpha(cd.c, 0.09), stroke: withAlpha(cd.c, 0.25), r: 10 });
    paragraph(ctx, cd.note, x + 28, y + ch - 46, cw - 56, { size: 10.8, family: 'body', color: 'rgba(222,235,250,0.78)', lh: 1.38, maxLines: 2 });
  });

  // Alt: diğer sistemler şeridi
  panel(ctx, 80, 636, 1440, 96, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.22), r: 16 });
  chip(ctx, 102, 664, 'AYNI EKOSİSTEMİN DİĞER HALKALARI', b, { size: 10.5 });
  const others = ['FULMAR 200-A / 500-A — SAR & gözetleme podu', 'SERDAR 100-Co — kıyı gözetleme radarı', 'ACAR 100/300/400-G — kara gözetleme', 'STR 400/700-G — silah yer tespiti', 'HTRS 100 — hava trafik radarı', 'YENER 100-G — mayın tespiti'];
  others.forEach((o, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 102 + col * 468, y = 690 + row * 24;
    circle(ctx, x + 6, y - 4, 2.5, { fill: withAlpha(b, 0.85) });
    text(ctx, o, x + 16, y, { size: 10.8, family: 'mono', color: 'rgba(222,235,250,0.78)', maxWidth: 440 });
  });
}

// ===========================================================================
// SAHNE 4 — Katman Katman Millî Hava Savunma Ağı
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Katman Katman Millî Hava Savunma Ağı', 'Dıştan içe erken ihbar → arama → atış kontrolü; denizde ve havada aynı ağın düğümleri.');
  // Sol: katmanlı kapsama
  panel(ctx, 80, 196, 1000, 440, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.22), r: 18 });
  chip(ctx, 102, 224, 'KATMANLI SAVUNMA — kapsama yarıçapları şematik', a);
  const cx = 580, cy = 690;
  // zemin
  ctx.save(); const gg = ctx.createLinearGradient(0, cy - 60, 0, 636); gg.addColorStop(0, 'rgba(249,115,22,0.0)'); gg.addColorStop(1, 'rgba(249,115,22,0.14)'); ctx.fillStyle = gg; ctx.fillRect(96, cy - 60, 968, 90); ctx.restore();
  const rings = [
    { r: 420, c: '#5ad7e8', l: 'ALP 300-G / 500-G · erken ihbar', a0: -2.6, a1: -0.5 },
    { r: 300, c: '#f97316', l: 'ALP 100-G / KALKAN · arama', a0: -2.3, a1: -0.8 },
    { r: 180, c: '#fbbf24', l: 'AKREP 1000-G / 100-G · atış kontrol', a0: -2.0, a1: -1.1 },
    { r: 90, c: '#f472b6', l: 'HİSAR / SİPER / KORKUT', a0: -1.85, a1: -1.3 },
  ];
  rings.forEach((rg, i) => {
    const al = ep(u, 0.05 + i * 0.15, 0.25 + i * 0.15);
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, rg.r, -Math.PI * 0.98, -Math.PI * 0.02); ctx.strokeStyle = withAlpha(rg.c, 0.35 + 0.4 * al); ctx.lineWidth = 2.4; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, rg.r, -Math.PI, -Math.PI * 0.98); ctx.restore();
    // yarı saydam yay
    ctx.save(); ctx.globalAlpha = 0.05 + 0.08 * al; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, rg.r, -Math.PI, 0); ctx.closePath(); ctx.fillStyle = rg.c; ctx.fill(); ctx.restore();
    // etiket
    const mid = (rg.a0 + rg.a1) / 2;
    const lx = cx + Math.cos(-0.55 - i * 0.42) * (rg.r - 6), ly = cy + Math.sin(-0.55 - i * 0.42) * (rg.r - 6);
    tag(ctx, lx, ly, rg.l, { color: '#07101c', bg: rg.c, size: 10, family: 'mono', weight: 700, align: 'center', alpha: al });
  });
  // tehditler: dıştan içe
  const threats = [
    { x: 1020, y: 300, l: 'Balistik', c: '#a78bfa', d: 0.05 },
    { x: 900, y: 328, l: 'Avcı uçağı', c: '#f97316', d: 0.12 },
    { x: 770, y: 352, l: 'İHA', c: '#6ee7a8', d: 0.2 },
  ];
  threats.forEach((th, i) => {
    const p = mod(t * 0.08 + th.d, 1);
    const rx = lerp(th.x, cx + 30 + i * 20, p), ry = lerp(th.y, cy - 90 - i * 24, p);
    if (i === 0) R.missileTop(ctx, rx, ry, 0.55, th.c, { angle: 2.4 });
    else if (i === 1) R.jetTop(ctx, rx, ry, 0.55, th.c, { angle: 2.4 });
    else R.droneTop(ctx, rx, ry, 0.62, th.c, { angle: 2.4 });
    tag(ctx, rx, ry - 28, th.l, { color: '#07101c', bg: th.c, size: 9.5, family: 'mono', weight: 700, align: 'center' });
  });
  // merkez tesis
  R.block(ctx, cx - 78, cy - 44, 156, 38, 'Komuta / Ateş Knt.', 'HİSAR · SİPER · KORKUT', '#f5f8fd', { titleSize: 11, subSize: 8 });
  // iz akışı
  for (let k = 0; k < 3; k++) { const ph = mod(t * 0.5 + k / 3, 1); glowDot(ctx, lerp(1000, cx + 60, ph), lerp(310, cy - 80, ph), 3.4, '#ffffff', 10, (1 - ph) * 0.8); }

  // Sağ: deniz + hava + ağ
  const right = [
    { t: 'DENİZ KATMANI', c: '#2dd4bf', lines: ['CENK 400-N · uzun/orta menzil arama', 'ÇFR · hassas takip ve sea-skimmer', 'AKREP 300-N + AYR · atış kontrol ve aydınlatma', 'ALPER · sessiz yüzey gözetlemesi'] },
    { t: 'HAVA KATMANI', c: '#38bdf8', lines: ['MURAD 100-A · avcı uçağı AESA burun radarı', 'FULMAR · SAR ve deniz gözetleme', 'Hava-hava ve hava-yer görevleri zaman paylaşımlı'] },
    { t: 'AĞ & FÜZYON', c: '#fbbf24', lines: ['Radar izleri veri bağlantılarıyla paylaşılır', 'ADVENT / komuta kontrol · tek hava resmi', 'Bir radarın görmediğini diğeri görür'] },
  ];
  right.forEach((cd, i) => {
    const x = 1104, y = 196 + i * 148, w = 416, h = 136;
    const al = ep(u, 0.1 + i * 0.14, 0.25 + i * 0.14);
    panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.74)', stroke: withAlpha(cd.c, 0.28), r: 15, alpha: 0.4 + 0.6 * al });
    chip(ctx, x + 16, y + 28, cd.t, cd.c, { size: 10 });
    cd.lines.forEach((ln, k) => { circle(ctx, x + 22, y + 58 + k * 24, 2.4, { fill: cd.c }); text(ctx, ln, x + 32, y + 62 + k * 24, { size: 11, family: 'body', color: 'rgba(222,235,250,0.78)', maxWidth: w - 48 }); });
  });

  // Alt şerit
  panel(ctx, 80, 648, 1440, 86, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.22), r: 16 });
  text(ctx, 'Katmanlar birbirine veri verir: erken ihbar radarı hedefi arama radarına, arama radarı atış kontrolüne, atış kontrolü de silaha devreder.', 104, 678, { size: 13, family: 'body', color: 'rgba(222,235,250,0.82)' });
  text(ctx, 'Asıl güç tek tek sistemlerde değil, izlerin ortak resimde birleştirildiği füzyon ağındadır.', 104, 706, { size: 13, family: 'display', weight: 600, color: a });
}

// ===========================================================================
// SAHNE 5 — Rakamları Okumayı Öğrenmek
// ===========================================================================
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Rakamları Okumayı Öğrenmek', 'Broşürdeki tek bir menzil sayısı yetmez: hedef, ortam, olasılık ve tanım birlikte okunur.');
  // Sol: menzil türleri
  panel(ctx, 80, 196, 760, 430, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.22), r: 18 });
  chip(ctx, 102, 224, 'AYNI RADAR, FARKLI MENZİL TANIMLARI', a);
  const rulerX = 124, rulerW = 672, rulerY = 290;
  line(ctx, rulerX, rulerY, rulerX + rulerW, rulerY, { color: 'rgba(255,255,255,0.25)', lw: 1.6 });
  for (let km = 0; km <= 400; km += 50) { const xx = rulerX + (km / 400) * rulerW; line(ctx, xx, rulerY - 5, xx, rulerY + 5, { color: 'rgba(255,255,255,0.25)', lw: 1.2 }); text(ctx, `${km}`, xx, rulerY + 22, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.55)', align: 'center' }); }
  text(ctx, 'menzil (km)', rulerX + rulerW, rulerY + 40, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.5)', align: 'right' });
  const ranges = [
    { l: 'Enstrümantasyon menzili', v: 400, s: 'Radarın ölçüm yapabildiği sistem sınırı (örn. CENK 400-N, üretici broşürü)', c: '#5ad7e8' },
    { l: 'Avcı uçağı tespiti', v: 160, s: 'Belirli RKA ve ortamda iddia edilen tespit (örn. CENK 400-N >160 km)', c: b },
    { l: 'Sea-skimmer tespiti (ufuk)', v: 36, s: '30 m direk + 10 m hedef: fiziksel ufuk ~36 km — radarın gücü ne olursa olsun!', c: '#fbbf24' },
  ];
  ranges.forEach((r, i) => {
    const yy = 356 + i * 80;
    const al = ep(u, 0.08 + i * 0.14, 0.25 + i * 0.14);
    text(ctx, r.l, 124, yy, { size: 13, family: 'mono', weight: 700, color: r.c, alpha: al });
    D.roundRect(ctx, 124, yy + 12, rulerW, 14, 6); ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fill();
    const g = ctx.createLinearGradient(124, 0, 124 + rulerW, 0); g.addColorStop(0, withAlpha(r.c, 0.4)); g.addColorStop(1, r.c);
    D.roundRect(ctx, 124, yy + 12, Math.max(10, (r.v / 400) * rulerW * al), 14, 6); ctx.fillStyle = g; ctx.fill();
    glowDot(ctx, 124 + (r.v / 400) * rulerW * al, yy + 19, 4, r.c, 10, al);
    text(ctx, `${r.v} km`, 124 + rulerW, yy - 2, { size: 12, family: 'mono', weight: 700, color: r.c, align: 'right', alpha: al });
    text(ctx, r.s, 124, yy + 44, { size: 10.8, family: 'body', color: `rgba(205,222,244,${0.6 * al})`, maxWidth: rulerW });
  });

  // Sağ: broşür okuma kontrol listesi
  panel(ctx, 864, 196, 656, 430, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.22), r: 18 });
  chip(ctx, 886, 224, 'BROŞÜR OKUMA KONTROL LİSTESİ', b);
  const checks = [
    ['Hedef nedir?', 'RKA, yükseklik, hız — “uçak” tek başına yeterli değil.'],
    ['Hangi menzil türü?', 'Enstrümantasyon, etkin veya tespit menzili mi?'],
    ['Koşullar ne?', 'Deniz durumu, clutter, yağmur, karıştırma, P_d / P_fa.'],
    ['İz ≠ angajman', 'İz kapasitesi yazılımın izleyebildiği hedef sayısıdır.'],
    ['Sürüm ve tolerans', 'Broşür tarihi, ±%10 tolerans, sayfa sürümü değişebilir.'],
    ['Yayımlanmayanlar', 'Güç, kazanç, modül sayısı yoksa “yayımlanmamış” de.'],
  ];
  checks.forEach((c, i) => {
    const yy = 266 + i * 52;
    const al = ep(u, 0.08 + i * 0.1, 0.22 + i * 0.1);
    const xx = 886, w = 612, h = 44;
    panel(ctx, xx, yy, w, h, { fill: withAlpha('#6ee7a8', 0.06), stroke: withAlpha('#6ee7a8', 0.22), r: 10, alpha: 0.4 + 0.6 * al });
    D.roundRect(ctx, xx + 12, yy + 13, 18, 18, 5); ctx.fillStyle = withAlpha('#6ee7a8', 0.85 * al); ctx.fill();
    text(ctx, '✓', xx + 21, yy + 27, { size: 12, family: 'mono', weight: 800, color: '#052015', align: 'center', alpha: al });
    text(ctx, c[0], xx + 42, yy + 20, { size: 12.5, family: 'display', weight: 600, color: '#f5f8fd', alpha: al });
    text(ctx, c[1], xx + 42, yy + 37, { size: 10.3, family: 'body', color: `rgba(205,222,244,${0.62 * al})`, maxWidth: w - 56 });
  });

  // Alt: ekosistem ve ihracat
  panel(ctx, 80, 642, 1440, 90, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha('#fbbf24', 0.22), r: 16 });
  text(ctx, 'EKOSİSTEM', 104, 668, { size: 10.5, family: 'mono', weight: 600, color: '#fbbf24', ls: 1.0 });
  text(ctx, 'SSB · ASELSAN REHİS (radar/EW) · HAVELSAN (ADVENT) · STM (gemi) · ROKETSAN (füzeler) · TÜBİTAK & üniversiteler', 104, 692, { size: 12.5, family: 'body', color: 'rgba(222,235,250,0.82)' });
  text(ctx, '2025 faaliyet raporu: CENK 200-N, ALP 100-G/300-G ve AKREP 100-G’de ilk ihracat teslimatları; MURAD ve FULMAR ihracat görüşmeleri sürüyor.', 104, 714, { size: 11, family: 'body', color: 'rgba(205,222,244,0.58)' });
  tag(ctx, 1496, 684, 'Açık kaynak → mühendislik okuryazarlığı', { color: b, bg: 'rgba(7,13,24,0.86)', border: withAlpha(b, 0.3), size: 10.5, family: 'mono', align: 'right' });
}

export function renderCh09(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
