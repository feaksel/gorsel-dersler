// Bölüm 11 — Yarının Radarı ve Büyük Sentez (4 sahne)
import * as D from '../engine/draw.js';
import * as R from '../engine/radar.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand, text, paragraph, panel, line, circle, glowDot, tag, arrow, plot } = D;
const { ep, sx, fade, kpi, eqBox, chip, block, shipSide, shipTop, jetTop, missileTop, beamWedge, cellGrid } = R;

// ===========================================================================
// SAHNE 1 — Radarın Sonraki On Yılı
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Radarın Sonraki On Yılı', 'Daha büyük antenlerden çok daha akıllı, bağlı ve uyarlanabilir sistemler: radarın geleceği.');
  const techs = [
    { t: 'GaN → Ga₂O₃ / Elmas', c: '#38bdf8', s: 'Daha geniş bant aralığı, daha yüksek güç yoğunluğu ve sıcaklık dayanımı araştırılıyor; üretim maliyeti hâlâ soru işareti.', m: 'mat' },
    { t: 'Yazılım tanımlı radar', c: '#a78bfa', s: 'Hüzmeleme, filtreleme ve dalga biçimi üretimi yazılıma taşınır; aynı donanım farklı görevlere dönüşür.', m: 'code' },
    { t: 'MIMO & dağıtık diziler', c: '#f472b6', s: 'Birden çok platformun antenleri faz-koherent birleşir: daha büyük sentetik açıklık, çok statik görüş.', m: 'net' },
    { t: 'Çok fonksiyonlu RF', c: '#fbbf24', s: 'Radar, elektronik harp ve haberleşme aynı AESA donanımında zaman/frekans paylaşımıyla yürütülür.', m: 'rf' },
    { t: 'Bilişsel radar & YZ', c: '#6ee7a8', s: 'Spektrumu dinler, frekans/PRF/dalga biçimini uyarlar; YZ tespit ve kaynak yönetiminde rol alır (hesap verebilirlik şart).', m: 'loop' },
    { t: 'Uzay tabanlı & pasif ağlar', c: '#c084fc', s: 'SAR uyduları ve pasif radar ağları geniş alanı kesintisiz gözetler; kuantum radarı hâlâ araştırma aşamasında.', m: 'orbit' },
  ];
  const cw = 464, ch = 200, gap = 24, x0 = 80, y0 = 204;
  const cur = Math.floor(clamp((u - 0.03) / 0.84) * techs.length);
  techs.forEach((tc, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = x0 + col * (cw + gap), y = y0 + row * (ch + 20);
    const isCur = i === cur; const on = u > 0.02 + i * 0.1;
    panel(ctx, x, y, cw, ch, { fill: isCur ? withAlpha(tc.c, 0.1) : 'rgba(8,14,26,0.72)', stroke: withAlpha(tc.c, isCur ? 0.85 : 0.24), r: 16, alpha: on ? 1 : 0.4, lw: isCur ? 2 : 1.3 });
    chip(ctx, x + 18, y + 30, tc.t, tc.c, { size: 10.5 });
    paragraph(ctx, tc.s, x + 18, y + 66, cw - 100, { size: 12.5, family: 'body', color: 'rgba(218,231,247,0.78)', lh: 1.45, maxLines: 5 });
    const mx = x + cw - 50, my = y + 132;
    if (tc.m === 'mat') { for (let k = 0; k < 3; k++) for (let j = 0; j < 3; j++) { circle(ctx, mx - 12 + k * 12, my - 12 + j * 12, 3.4, { fill: withAlpha(tc.c, 0.35 + 0.5 * (0.5 + 0.5 * Math.sin(t * 2 + k + j))), stroke: withAlpha(tc.c, 0.4), lw: 1 }); } }
    else if (tc.m === 'code') { text(ctx, '</>', mx, my - 8, { size: 26, family: 'mono', weight: 700, color: withAlpha(tc.c, 0.85), align: 'center' }); line(ctx, mx - 30, my + 10, mx + 30, my + 10, { color: withAlpha(tc.c, 0.4), lw: 1.4 }); }
    else if (tc.m === 'net') { const pts = [[-24, -14], [0, 14], [26, -10], [4, -20]]; pts.forEach((pp, k) => { circle(ctx, mx + pp[0], my + pp[1], 5, { fill: withAlpha(tc.c, 0.8) }); if (k > 0) line(ctx, mx + pts[k - 1][0], my + pts[k - 1][1], mx + pp[0], my + pp[1], { color: withAlpha(tc.c, 0.4), lw: 1.2, dash: [3, 3] }); }); }
    else if (tc.m === 'rf') { for (let k = 0; k < 4; k++) { const yy = my - 18 + k * 12; D.roundRect(ctx, mx - 30 + (k % 2) * 8, yy, 52, 7, 3); ctx.fillStyle = withAlpha(tc.c, 0.3 + 0.4 * Math.max(0, Math.sin(t * 2 + k))); ctx.fill(); } }
    else if (tc.m === 'loop') { circle(ctx, mx, my, 24, { stroke: withAlpha(tc.c, 0.5), lw: 2, dash: [5, 4] }); arrow(ctx, mx + 18, my - 16, mx + 25, my + 2, { color: tc.c, lw: 2, head: 7 }); text(ctx, 'AI', mx, my + 7, { size: 16, family: 'mono', weight: 700, color: tc.c, align: 'center' }); }
    else { circle(ctx, mx, my, 22, { stroke: withAlpha(tc.c, 0.4), lw: 1.4 }); circle(ctx, mx, my, 8, { fill: withAlpha(tc.c, 0.8) }); const an = t * 1.4; glowDot(ctx, mx + Math.cos(an) * 26, my + Math.sin(an) * 14, 3.5, tc.c, 8, 1); }
  });
  // Alt şerit
  panel(ctx, 80, 646, 1440, 86, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.22), r: 16 });
  text(ctx, 'DEĞİŞMEYEN ÜÇLÜ', 104, 674, { size: 10.5, family: 'mono', weight: 600, color: b, ls: 1.0 });
  const tri = ['Elektromanyetizma', 'Zaman & belirsizlik', 'Bilgi & karar'];
  tri.forEach((s, i) => { text(ctx, s, 104 + i * 300, 708, { size: 20, family: 'display', weight: 600, color: '#f5f8fd' }); if (i < 2) text(ctx, '×', 324 + i * 300, 708, { size: 18, family: 'mono', color: 'rgba(205,222,244,0.4)' }); });
  text(ctx, 'Hangi malzeme, hangi algoritma gelirse gelsin: radar, enerjiyi yönlendirip dönen yankının bilgisini çıkarma sanatıdır.', 1498, 700, { size: 11.5, family: 'body', color: 'rgba(205,222,244,0.6)', align: 'right', maxWidth: 470 });
}

// ===========================================================================
// SAHNE 2 — Elektronik Harp: Görünmez Düello
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Elektronik Harp: Görünmez Düello', 'Gürültü, aldatma ve anti-radyasyon füzelerine karşı: frekans atlama, boşluk, EMCON ve karşı önlem.');
  // Sol: düello
  panel(ctx, 80, 196, 780, 430, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.22), r: 18 });
  chip(ctx, 102, 224, 'DÜELLO — radar ↔ karıştırıcı / DRFM', a);
  // radar gemi
  shipSide(ctx, 208, 532, 0.56, a, { t, radarOn: true });
  const rx = 214, ry = 458;
  // jammer uçak
  const jx = 690, jy = 336;
  jetTop(ctx, jx, jy, 0.85, '#f87171', { angle: Math.PI - 0.1 });
  tag(ctx, jx, jy - 44, 'karıştırıcı uçak', { color: '#1b0808', bg: '#f87171', size: 10.5, family: 'mono', weight: 700, align: 'center' });
  // jammer gürültü konisi
  const jamp = 0.55 + 0.25 * Math.sin(t * 2.2);
  beamWedge(ctx, jx - 24, jy, Math.PI - 0.05, 0.4, 430, '#f87171', { fillA: 0.07 * jamp + 0.04 });
  // radar arama hüzmesi (frekans atlıyor)
  const swp = -0.25 + 0.35 * Math.sin(t * 0.6);
  const hop = Math.floor(mod(t * 1.3, 1) * 4);
  beamWedge(ctx, rx, ry, swp, 0.06, 430, a, { fillA: 0.18 });
  tag(ctx, rx + 150 + hop * 12, ry - 42 - hop * 8, `f_${hop + 1} · atlama`, { color: '#07101c', bg: a, size: 9.8, family: 'mono', weight: 700, align: 'center' });
  // hedef (gerçek)
  const tx = 560, ty = 474;
  jetTop(ctx, tx, ty, 0.56, '#fbbf24', { angle: 0.1 });
  tag(ctx, tx + 6, ty + 36, 'gerçek hedef', { color: '#1b1304', bg: '#fbbf24', size: 9.8, family: 'mono', weight: 700, align: 'center' });
  // hayalet hedefler (DRFM)
  [[420, 356], [466, 392], [500, 338]].forEach((g, i) => {
    const vis = Math.sin(t * 2.2 + i * 1.4) > -0.1;
    if (!vis) return;
    circle(ctx, g[0], g[1], 11, { stroke: withAlpha('#f87171', 0.65), lw: 1.6, dash: [3, 3] });
    glowDot(ctx, g[0], g[1], 3.2, '#f87171', 10, 0.75);
    text(ctx, 'hayalet', g[0], g[1] - 16, { size: 9.2, family: 'mono', color: '#f87171', align: 'center' });
  });
  // home-on-jam: radar karıştırıcıya kilitleniyor
  if (u > 0.48) {
    const hj = ep(u, 0.48, 0.66);
    line(ctx, rx + 20, ry - 10, lerp(rx + 20, jx - 40, hj), lerp(ry - 10, jy + 20, hj), { color: '#6ee7a8', lw: 2.4, dash: [6, 4] });
    glowDot(ctx, lerp(rx + 20, jx - 40, hj), lerp(ry - 10, jy + 20, hj), 4.5, '#6ee7a8', 12, 1);
    tag(ctx, 420, 556, 'HOME-ON-JAM: karıştırıcının yayınına kilitlen', { color: '#052015', bg: '#6ee7a8', size: 10, family: 'mono', weight: 700, align: 'center' });
  }
  // anti-radyasyon füzesi uyarısı
  if (u > 0.72) { tag(ctx, 102, 600, 'ARM tehdidi: yayın kes (EMCON), hüzme yönet, tuzak yayıcı kullan', { color: '#1b0808', bg: '#fbbf24', size: 10, family: 'mono', weight: 700 }); }

  // Sağ: tehdit–önlem tablosu
  panel(ctx, 884, 196, 636, 430, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.22), r: 18 });
  chip(ctx, 906, 224, 'TEHDİT → KARŞI TEDBİR', b);
  const rows = [
    ['Gürültü karıştırma', 'Gürültü tabanını yükseltir', 'Frekans atlama · dar hüzme · home-on-jam', '#f87171'],
    ['DRFM aldatma', 'Sahte yankı ve hayalet iz', 'Darbe/frekans çeşitleme · kinematik tutarlılık', '#fbbf24'],
    ['Yan lob karıştırma', 'Yan lobdan güçlü sızma', 'Düşük yan lob · SLB · adaptif null', '#a78bfa'],
    ['Anti-radyasyon füzesi', 'Yayına pasif kilitlenir', 'EMCON · hüzme yönetimi · tuzak yayıcılar', '#6ee7a8'],
  ];
  rows.forEach((r, i) => {
    const y = 256 + i * 86;
    const al = ep(u, 0.06 + i * 0.1, 0.2 + i * 0.1);
    panel(ctx, 906, y, 592, 74, { fill: 'rgba(7,13,24,0.68)', stroke: withAlpha(r[3], 0.26), r: 12, alpha: 0.4 + 0.6 * al });
    circle(ctx, 926, y + 24, 4, { fill: r[3] });
    text(ctx, r[0], 940, y + 28, { size: 13.5, family: 'display', weight: 600, color: '#f5f8fd' });
    text(ctx, r[1], 940, y + 48, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.55)' });
    text(ctx, '→ ' + r[2], 1484, y + 48, { size: 10.5, family: 'mono', weight: 600, color: r[3], align: 'right', maxWidth: 370 });
  });
  text(ctx, 'Pasif taraf da kritik: ESM düşman yayınlarını dinler, yön ve frekans ölçer; radar “sessizlik” ile “gözetleme” arasında denge kurar.', 906, 616, { size: 10.5, family: 'body', color: 'rgba(205,222,244,0.58)', maxWidth: 592 });

  // Alt KPI
  const cards = [
    { l: 'LPI', v: 'görülmeden görmek', s: 'düşük güç yoğunluğu, geniş bant, frekans atlama', c: '#6ee7a8' },
    { l: 'AESA + ECCM', v: 'hüzme çevikliği', s: 'arama sürerken karıştırıcıyı izle, boşluk aç', c: a },
    { l: 'YARIŞ', v: 'ölçüm ↔ karşı ölçüm', s: 'sihirli çözüm yok; uyum hızı ve spektrum yönetimi kazanır', c: b },
  ];
  cards.forEach((cd, i) => { kpi(ctx, 80 + i * 488, 642, 464, 88, cd.l, cd.v, cd.s, cd.c, { valueSize: 19, alpha: ep(u, 0.1 + i * 0.12, 0.22 + i * 0.12) }); });
}

// ===========================================================================
// SAHNE 3 — SAR ve ISAR
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('SAR ve ISAR: Işıkla Fotoğraf Çekmek', 'Küçük anten, uçuş boyunca toplanan yankılarla dev bir sentetik açıklığa dönüşür; hedefin şekli görünür.');
  // Sol: SAR geometrisi
  panel(ctx, 80, 196, 780, 430, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.22), r: 18 });
  chip(ctx, 102, 224, 'SAR — UÇUŞ BOYUNCA SENTETİK AÇIKLIK', a);
  // uçak yolu
  const pathY = 292, xFrom = 160, xTo = 730;
  line(ctx, xFrom, pathY, xTo, pathY, { color: 'rgba(255,255,255,0.16)', lw: 1.6, dash: [6, 6] });
  const progU = clamp(0.12 + 0.78 * mod(u * 0.9 + t * 0.03, 1), 0, 1);
  const ax = lerp(xFrom, xTo, progU);
  R.jetTop(ctx, ax, pathY, 0.8, a, { angle: 0 });
  // açıklık ölçüsü
  line(ctx, xFrom, pathY - 34, ax, pathY - 34, { color: withAlpha(b, 0.7), lw: 2 });
  line(ctx, xFrom, pathY - 40, xFrom, pathY - 28, { color: b, lw: 2 }); line(ctx, ax, pathY - 40, ax, pathY - 28, { color: b, lw: 2 });
  text(ctx, `sentetik açıklık L_s = v·T  (${(140 + progU * 420).toFixed(0)} m)`, (xFrom + ax) / 2, pathY - 44, { size: 11, family: 'mono', weight: 600, color: b, align: 'center' });
  // ışın ve yer şeridi
  const groundY = 540;
  beamWedge(ctx, ax, pathY + 14, Math.PI / 2 - 0.25, 0.2, 250, b, { fillA: 0.14 });
  // zemin şeridi
  ctx.save(); const gg = ctx.createLinearGradient(0, groundY - 26, 0, groundY + 62); gg.addColorStop(0, 'rgba(192,132,252,0.14)'); gg.addColorStop(1, 'rgba(192,132,252,0.03)'); ctx.fillStyle = gg; ctx.fillRect(130, groundY - 26, 660, 88); ctx.restore();
  // yeryüzü hücreleri / oluşan görüntü
  const cols = 28, rows = 4;
  cellGrid(ctx, 142, groundY - 14, cols, rows, 21, 15, (i, j) => {
    const lit = i / cols < progU;
    const val = D.rand(i * 2.7 + j * 5.1 + 3);
    const col = val > 0.72 ? '#fbbf24' : val > 0.45 ? '#c084fc' : '#1e3a5f';
    return { color: lit ? withAlpha(col, 0.35 + val * 0.55) : 'rgba(255,255,255,0.04)', glow: lit && val > 0.8 ? 4 : 0 };
  });
  text(ctx, 'yeryüzü şeridi — yankılar biriktikçe yüksek çözünürlüklü görüntü oluşur', 142, groundY + 82, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.55)' });
  text(ctx, 'menzil çözünürlüğü: c / (2B)   ·   yan açı: δ_az ≈ R·λ / (2·L_s)  (ideal D / 2)', 102, 612, { size: 11.5, family: 'mono', color: withAlpha(a, 0.85) });

  // Sağ üst: formüller ve karşılaştırma
  panel(ctx, 884, 196, 636, 236, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.22), r: 18 });
  chip(ctx, 906, 224, 'ÇÖZÜNÜRLÜK — gerçek açıklık vs sentetik', b);
  eqBox(ctx, 906, 244, 592, 78, '', 'δ_r = c/(2B)   δ_az ≈ R·λ/(2·L_s)   δ_az^ideal ≈ D/2', null, b, { formulaSize: 17 });
  text(ctx, 'Gerçek açıklıkta δ_az = R·λ/D menzille büyür; SAR’da D/2 (ideal) menzilden bağımsızdır!', 906, 348, { size: 11.5, family: 'mono', color: '#f5f8fd' });
  text(ctx, 'Daha küçük anten → daha geniş hüzme → daha uzun sentetik açıklık → daha ince çözünürlük (bedeli: hareket telafisi).', 906, 372, { size: 11, family: 'body', color: 'rgba(205,222,244,0.6)', maxWidth: 592 });
  // 3 küçük faktör
  const facs = [['Hareket telafisi', 'autofocus kritik'], ['Koherent işleme', 'faz geçmişi'], ['Bant genişliği', 'menzil çözünürlüğü']];
  facs.forEach((f, i) => { const x = 906 + i * 200; text(ctx, f[0], x, 406, { size: 10.5, family: 'mono', weight: 600, color: b }); text(ctx, f[1], x, 422, { size: 9.5, family: 'mono', color: 'rgba(205,222,244,0.5)' }); });

  // Sağ alt: ISAR
  panel(ctx, 884, 452, 636, 174, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha('#f472b6', 0.22), r: 18 });
  chip(ctx, 906, 480, 'ISAR — HEDEFİN KENDİ HAREKETİYLE GÖRÜNTÜ', '#f472b6');
  // dönen gemi
  const scx = 990, scy = 566;
  circle(ctx, scx, scy, 44, { stroke: 'rgba(255,255,255,0.1)', lw: 1.2, dash: [4, 5] });
  ctx.save(); ctx.translate(scx, scy); ctx.rotate(Math.sin(t * 0.7) * 0.28);
  R.shipTop(ctx, 0, 0, 0.42, '#f472b6', { angle: 0, radar: false });
  ctx.restore();
  arrow(ctx, scx + 44, scy - 26, scx + 68, scy - 40, { color: '#f472b6', lw: 1.8, head: 7, curve: 0.3 });
  text(ctx, 'gemi dönmesi → farklı bakış açıları', scx, scy + 58, { size: 9.8, family: 'mono', color: 'rgba(205,222,244,0.55)', align: 'center' });
  // ISAR görüntüsü (hayali gemi silueti pikselleri)
  cellGrid(ctx, 1110, 508, 22, 9, 10, 8, (i, j) => {
    const shipShape = (i >= 3 && i <= 18 && j >= 3 && j <= 5) || (i >= 7 && i <= 12 && j >= 1 && j <= 6) || (i >= 14 && i <= 16 && j >= 2 && j <= 4);
    const val = D.rand(i * 3.1 + j * 7.7 + 2);
    const lit = shipShape && val > 0.2 + 0.2 * Math.sin(t * 1.5 + i);
    return { color: lit ? withAlpha(['#f472b6', '#fbbf24', '#c084fc'][j % 3], 0.8) : 'rgba(255,255,255,0.035)', glow: lit ? 3 : 0 };
  });
  text(ctx, 'menzil–Doppler görüntüsü: hedefin şekli ve sınıfı okunur', 1124, 616, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.6)' });

  // Alt KPI şeridi
  panel(ctx, 80, 642, 1440, 90, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.22), r: 16 });
  const items = [
    ['SAR', 'uçan platformdan yüksek çözünürlüklü yer görüntüsü; FULMAR 200-A / 500-A, MURAD hava-yer modları'],
    ['ISAR', 'deniz/ hava hedeflerinin döner hareketiyle 2B görüntü; sınıflandırma ve hedef tanıma'],
    ['GMTI', 'yer hareketli hedefleri sabit zemin clutter’ından ayırma (MURAD hava-yer modları)'],
  ];
  items.forEach((it, i) => {
    const x = 104 + i * 470;
    text(ctx, it[0], x, 672, { size: 14, family: 'mono', weight: 700, color: a });
    text(ctx, it[1], x, 694, { size: 10.8, family: 'body', color: 'rgba(218,231,247,0.76)', maxWidth: 444 });
  });
  text(ctx, 'Görüntüleme, radarı nokta izleyiciden “göz”e dönüştürür; bedeli yüksek bant genişliği, hareket telafisi ve işlem gücüdür.', 104, 718, { size: 10.8, family: 'body', color: 'rgba(205,222,244,0.55)' });
}

// ===========================================================================
// SAHNE 4 — Büyük Sentez: Bir Yankının On İlkesi
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Büyük Sentez: Bir Yankının On İlkesi', 'Bütün yolculuk on ilkede: denklemden sahaya, millî ekosisteme kadar.');
  const principles = [
    ['Radar denklemi', 'Güç ve açıklık R⁴ etkisiyle; menzil dördüncü kökle ölçeklenir.', '#fbbf24'],
    ['Çözünürlük = bant', 'Darbe sıkıştırma enerji ile çözünürlüğü barıştırır.', '#5ad7e8'],
    ['PRF ödünleşimi', 'Menzil, hız ve tutulma arasında denge kurulur.', '#6ee7a8'],
    ['Doppler gücü', 'Hareketi görünür kılar, clutter’ı bastırır.', '#f472b6'],
    ['Hüzme disiplini', 'Açıklık ve λ; yan lob ve grating lob yönetimi.', '#a78bfa'],
    ['AESA devrimi', 'Dağıtık T/R: hız, zarif bozulma, çoklu görev; bedeli ısı.', '#38bdf8'],
    ['Tespit istatistiktir', 'CFAR, entegrasyon ve P_d/P_fa dengesi.', '#fb923c'],
    ['Deniz fiziği', 'Ufuk, multipath lobing ve deniz clutter’ı belirler.', '#2dd4bf'],
    ['Gemi = süit', 'Arama + takip + atış kontrolü + aydınlatma + CMS.', '#f97316'],
    ['Türkiye sahnede', 'CENK, ÇAFRAD, AKREP, ALPER, MURAD, ALP, KALKAN…', '#ef4444'],
  ];
  const cw = 272, ch = 198, gap = 16, x0 = 80, y0 = 200;
  const cur = Math.floor(clamp((u - 0.02) / 0.82) * principles.length);
  principles.forEach((p, i) => {
    const col = i % 5, row = Math.floor(i / 5);
    const x = x0 + col * (cw + gap), y = y0 + row * (ch + 16);
    const isCur = i === cur; const on = u > 0.02 + i * 0.08;
    panel(ctx, x, y, cw, ch, { fill: isCur ? withAlpha(p[2], 0.12) : 'rgba(8,14,26,0.72)', stroke: withAlpha(p[2], isCur ? 0.85 : 0.24), r: 16, alpha: on ? 1 : 0.4, lw: isCur ? 2 : 1.3 });
    text(ctx, String(i + 1).padStart(2, '0'), x + 16, y + 40, { size: 26, family: 'display', weight: 700, color: p[2], alpha: on ? 1 : 0.45 });
    text(ctx, p[0], x + 16, y + 74, { size: 16.5, family: 'display', weight: 600, color: '#f5f8fd', alpha: on ? 1 : 0.45, maxWidth: cw - 32 });
    paragraph(ctx, p[1], x + 16, y + 102, cw - 32, { size: 11.8, family: 'body', color: `rgba(218,231,247,${0.78 * (on ? 1 : 0.45)})`, lh: 1.45, maxLines: 4 });
    // mini motif noktası
    for (let k = 0; k < 3; k++) circle(ctx, x + cw - 22 - k * 10, y + 26, 2.4, { fill: withAlpha(p[2], (0.25 + 0.25 * k) * (on ? 1 : 0.4)) });
  });

  // Alt final bandı
  panel(ctx, 80, 636, 1440, 98, { fill: 'rgba(8,14,26,0.8)', stroke: withAlpha(a, 0.32), r: 16 });
  const chain = ['dalga', 'anten', 'darbe', 'Doppler', 'dizi', 'T/R', 'gemi', 'CENK/ÇAFRAD', 'AKREP', 'MURAD', 'ALP/KALKAN'];
  let xx = 104;
  chain.forEach((s, i) => {
    const on = mod(t * 0.25 + i / chain.length, 1) < 0.82;
    const c = [b, '#5ad7e8', '#6ee7a8', '#f472b6', '#a78bfa', '#38bdf8', '#2dd4bf', '#ef4444', '#f97316', '#38bdf8', '#6ee7a8'][i];
    const w = D.measureText(ctx, s, { size: 13, family: 'mono', weight: 600 }).width;
    text(ctx, s, xx, 674, { size: 13, family: 'mono', weight: 600, color: withAlpha(c, on ? 0.95 : 0.35) });
    xx += w + 10;
    if (i < chain.length - 1) { text(ctx, '→', xx, 674, { size: 12, family: 'mono', color: 'rgba(205,222,244,0.35)' }); xx += 24; }
  });
  text(ctx, 'Bir yankı daha gönderin; yolculuk devam ediyor.', 104, 712, { size: 22, family: 'display', weight: 600, color: '#f5f8fd' });
  text(ctx, 'Sıfırdan Radara · yankıdan AESA’ya, denizlerin dijital gözlerine', 1498, 712, { size: 11.5, family: 'mono', color: 'rgba(205,222,244,0.55)', align: 'right' });
}

export function renderCh11(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
