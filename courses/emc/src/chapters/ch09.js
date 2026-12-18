// Bölüm 09 — Havacılık ve Savunma: DO-160G, MIL-STD-461G (5 sahne)
import * as D from '../engine/draw.js';
import * as H from './helpers.js';

const { clamp, lerp, withAlpha, mod, TAU, C } = H;

// ---------------------------------------------------------------------------
// Sahne 1 — Havacılıkta EMC: DO-160G Haritası (fotoğraflı)
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Havacılıkta EMC: DO-160G Haritası', 'RTCA DO-160, havacılık ekipmanının çevresel ve elektromanyetik dayanımını tek belgede toplar (ilk sürüm 1975; G sürümü Aralık 2010). EMC başlıkları 15–25 arasındaki bölümlerde yer alır.');

  // SOL: uçak ve bölgeler
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'UÇAKTA ELEKTROMANYETİK ORTAM — BÖLÜM HARİTASI', accent);
  const cx = L.x + 370, cy = L.y + 170;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(1.35, 1.35);
  const body = 'M-155 0 C-140 -16 -70 -26 20 -24 L78 -22 L118 -64 L142 -62 L122 -18 L150 -12 L158 0 L150 12 L122 18 L142 62 L118 64 L78 22 L20 24 C-70 26 -140 16 -155 0 Z';
  ctx.fillStyle = 'rgba(140,160,195,0.18)'; ctx.fill(new Path2D(body)); ctx.strokeStyle = withAlpha(accent2, 0.8); ctx.lineWidth = 1.8; ctx.stroke(new Path2D(body));
  ctx.restore();
  // antenler ve yaylar
  const antX = cx + 126, antY = cy - 26;
  D.line(ctx, antX, antY, antX, antY - 34, { color: accent, lw: 2.6 });
  H.emitter(ctx, antX, antY - 34, 4.5, accent, t, { reach: 60, rings: 4, spread: 0.65 });
  // bölge etiketleri
  const zones = [
    { x: cx - 150, y: cy + 4, l: 'L · elektronik bölme', c: C.green, a: -1 },
    { x: cx - 50, y: cy - 44, l: 'M · kokpit / kabin', c: accent2, a: 1 },
    { x: cx + 150, y: cy + 62, l: 'H · dış gövde / anten görüşü', c: accent, a: 1 },
  ];
  zones.forEach((z) => {
    D.glowDot(ctx, z.x, z.y, 4.5, z.c, 12, 0.9);
    const tx = z.a < 0 ? z.x - 16 : z.x + 16;
    D.text(ctx, z.l, tx, z.y + 4, { size: 11, family: 'mono', weight: 600, color: z.c, align: z.a < 0 ? 'right' : 'left' });
  });
  // alt: fotoğraf + not
  H.photo(ctx, 'img/history/avionics.webp', L.x + 24, L.y + 316, 310, 190, { t, badge: 'AVİYONİK', caption: 'Aviyonik bakım tezgâhı (temsili)', credit: 'Fil22plm, CC BY-SA 4.0', alignY: 0.45 });
  D.text(ctx, 'DO-160G nasıl okunur?', L.x + 356, L.y + 340, { size: 15.5, family: 'display', weight: 600, color: '#f5f8fd' });
  const notes = [
    'Bölüm 15: manyetik etki',
    'Bölüm 16–17: güç girişi ve gerilim darbeleri',
    'Bölüm 18–19: ses frek. iletim & endüksiyon bağışıklığı',
    'Bölüm 20–21: RF bağışıklığı ve RF emisyonu',
    'Bölüm 22–23: endüklenen ve doğrudan yıldırım',
    'Bölüm 25: elektrostatik deşarj (ESD)',
  ];
  notes.forEach((n, i) => {
    D.circle(ctx, L.x + 362, L.y + 368 + i * 25, 2.8, { fill: withAlpha(accent2, 0.85) });
    D.text(ctx, n, L.x + 372, L.y + 373 + i * 25, { size: 11.2, family: 'body', weight: 500, color: C.soft, maxWidth: L.w - 400 });
  });
  D.text(ctx, 'Ayrıca Böl. 3–14, 24, 26: sıcaklık, titreşim, nem, tuz, mantar, buzlanma, yangın.', L.x + 24, L.y + 548, { size: 10.4, family: 'mono', color: C.dim, maxWidth: L.w - 48 });
  D.text(ctx, 'Uygulanacak bölüm ve kategori, ekipmanın uçaktaki konumuna göre test planında belirlenir.', L.x + 24, L.y + 570, { size: 10.4, family: 'mono', color: C.dim, maxWidth: L.w - 48 });

  // SAĞ: bölüm ızgarası
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'DO-160G BÖLÜM HARİTASI — EMC ODAKLI', accent2);
  const emc = ['15', '16', '17', '18', '19', '20', '21', '22', '23', '25'];
  const all = [];
  for (let i = 3; i <= 26; i++) all.push(String(i));
  all.forEach((n, i) => {
    const col = i % 6, row = Math.floor(i / 6);
    const bx = R.x + 26 + col * 104, by = R.y + 56 + row * 88;
    const isEmc = emc.includes(n);
    const hot = Math.floor(mod(t * 0.35, 10)) === emc.indexOf(n);
    D.panel(ctx, bx, by, 94, 74, { fill: isEmc ? withAlpha(hot ? accent : accent2, hot ? 0.2 : 0.08) : 'rgba(255,255,255,0.018)', stroke: isEmc ? withAlpha(hot ? accent : accent2, hot ? 0.75 : 0.28) : 'rgba(255,255,255,0.06)', r: 10, lw: hot ? 2 : 1.4 });
    D.text(ctx, `Böl. ${n}`, bx + 47, by + 34, { size: 14, family: 'mono', weight: 700, color: isEmc ? (hot ? '#fff' : accent2) : 'rgba(200,216,240,0.3)', align: 'center' });
    D.text(ctx, isEmc ? 'EMC' : 'çevresel', bx + 47, by + 54, { size: 9.5, family: 'mono', color: isEmc ? withAlpha(C.soft, 0.75) : 'rgba(200,216,240,0.25)', align: 'center' });
  });
  // Açıklama alt kartları
  H.card(ctx, R.x + 24, R.y + 440, R.w - 48, 124, { fill: withAlpha(accent2, 0.05), stroke: withAlpha(accent2, 0.2), r: 13 });
  H.kicker(ctx, R.x + 44, R.y + 466, 'BÖLÜM 20–22 ARASI — EN YOĞUN EMC BLOĞU', accent2, { size: 10.5 });
  D.paragraph(ctx, 'Bölüm 20 RF bağışıklığı ve 21 RF emisyonu birbirinin aynadaki eşidir: biri cihazın dış alana dayanmasını, diğeri çevreye ne kadar alan yaydığını ölçer. Bölüm 22 yıldırımın kablolara endüklediği geçicileri, Bölüm 25 ise personel kaynaklı ESD’yi ele alır.', R.x + 44, R.y + 490, R.w - 88, { size: 11.8, weight: 500, color: C.soft, lh: 1.46, maxLines: 3 });
}

// ---------------------------------------------------------------------------
// Sahne 2 — DO-160G Bölüm 21: Emisyon Kategorileri (fotoğraflı)
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('DO-160G Bölüm 21: Emisyon Kategorileri', 'Bölüm 21, ekipmanın iletim ve ışıma emisyonlarını sınırlar: iletim 150 kHz’den başlar, ışıma 100 MHz’den 6 GHz’e uzanır ve alıcı bantlarında çentikler bırakır. Kategori, ekipmanın uçaktaki konumuna göre seçilir.');

  // SOL: fotoğraf + kategoriler
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'BÖLÜM 21 KATEGORİLERİ — KONUMA GÖRE', accent);
  H.photo(ctx, 'img/history/do160-1975.webp', L.x + 24, L.y + 54, 230, 300, { t, badge: 'DO-160 · 1975', caption: 'İlk sürüm kapağı (1975)', credit: 'Pchene, CC BY-SA 3.0', alignY: 0.3 });
  const cats = [
    { k: 'B', d: 'Girişimi tolere edilebilir düzeyde tutmak isteyen genel ekipman', c: C.dim },
    { k: 'L', d: 'Antenlerden ve açıklıklardan uzak; tipik elektronik bölme', c: C.green },
    { k: 'M', d: 'Pencere gibi açıklıkların önemli olduğu kokpit / kabin', c: accent2 },
    { k: 'H', d: 'Alıcı antenin doğrudan görüşünde; tipik dış gövde', c: accent },
    { k: 'P / Q', d: 'HF, VHF veya GPS antenlerine yakın ekipman / kablaj', c: C.cyan },
  ];
  cats.forEach((c, i) => {
    const y = L.y + 60 + i * 62;
    const a = H.ep(u, 0.08 + i * 0.06, 0.22 + i * 0.06);
    H.card(ctx, L.x + 274, y, L.w - 298, 54, { fill: withAlpha(c.c, 0.05), stroke: withAlpha(c.c, 0.24), r: 11, alpha: a });
    D.text(ctx, c.k, L.x + 288, y + 34, { size: 20, family: 'display', weight: 600, color: c.c, alpha: a });
    D.text(ctx, c.d, L.x + 344, y + 26, { size: 11.2, family: 'body', weight: 500, color: withAlpha(C.soft, 0.92 * a), maxWidth: L.w - 380, alpha: a });
    D.text(ctx, `Böl. 21 kategori ${c.k.replace(' ', '')}`, L.x + 344, y + 43, { size: 9.4, family: 'mono', color: withAlpha(C.dim, a), alpha: a });
  });
  // Alt bilgi
  H.card(ctx, L.x + 24, L.y + 376, L.w - 48, 190, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  H.kicker(ctx, L.x + 44, L.y + 402, 'BANTLAR VE ÇENTİKLER', accent2, { size: 10.5 });
  const bands = [
    ['İletim', '150 kHz – 152 MHz', 'RF güç ve sinyal hatları', C.cyan],
    ['Işıma', '100 MHz – 6 GHz', 'Alıcı bantlarında çentikler (ör. VHF, GPS)', accent2],
  ];
  bands.forEach(([a1, b1, d1, c1], i) => {
    const y = L.y + 430 + i * 64;
    D.text(ctx, a1, L.x + 44, y + 12, { size: 12.5, family: 'mono', weight: 700, color: c1 });
    D.text(ctx, b1, L.x + 44, y + 32, { size: 13, family: 'mono', weight: 600, color: '#f5f8fd' });
    D.text(ctx, d1, L.x + 240, y + 26, { size: 11.2, family: 'body', weight: 500, color: C.soft, maxWidth: L.w - 290 });
    // bant çubuğu animasyonlu
    D.roundRect(ctx, L.x + 240, y + 36, L.w - 290, 5, 2.5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    D.roundRect(ctx, L.x + 240, y + 36, (L.w - 290) * (0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.2 + i * 2), 2)), 5, 2.5); ctx.fillStyle = withAlpha(c1, 0.8); ctx.fill();
  });
  D.text(ctx, 'Çentikler, uçağın haberleşme ve seyrüsefer alıcılarını korumak için limitin gevşetildiği dar frekans pencereleridir.', L.x + 44, L.y + 552, { size: 10.4, family: 'mono', color: C.dim, maxWidth: L.w - 88 });

  // SAĞ: uçak kesiti ve bölgeler
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'KATEGORİ SEÇİMİ — KONUM VE ANTEN GÖRÜŞÜ', accent2);
  // uçak yan görünüş
  const cx = R.x + 300, cy = R.y + 190;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(1.15, 1.15);
  ctx.fillStyle = 'rgba(140,160,195,0.16)'; ctx.fill(new Path2D('M-155 0 C-140 -16 -70 -26 20 -24 L78 -22 L118 -64 L142 -62 L122 -18 L150 -12 L158 0 L150 12 L122 18 L142 62 L118 64 L78 22 L20 24 C-70 26 -140 16 -155 0 Z'));
  ctx.strokeStyle = withAlpha(accent2, 0.7); ctx.lineWidth = 1.8; ctx.stroke(new Path2D('M-155 0 C-140 -16 -70 -26 20 -24 L78 -22 L118 -64 L142 -62 L122 -18 L150 -12 L158 0 L150 12 L122 18 L142 62 L118 64 L78 22 L20 24 C-70 26 -140 16 -155 0 Z'));
  ctx.restore();
  // anten
  const ax = cx + 110, ay = cy - 18;
  D.line(ctx, ax, ay, ax, ay - 30, { color: accent, lw: 2.6 });
  D.glowDot(ctx, ax, ay - 30, 4, accent, 12, 0.9);
  H.emitter(ctx, ax, ay - 30, 4, accent, t, { reach: 76, rings: 4 });
  // görüş konisi (H)
  ctx.save(); ctx.globalAlpha = 0.1; ctx.fillStyle = accent;
  ctx.beginPath(); ctx.moveTo(ax, ay - 30); ctx.lineTo(ax + 160, ay - 110); ctx.lineTo(ax + 160, ay + 20); ctx.closePath(); ctx.fill(); ctx.restore();
  // bölgeler
  const pts = [
    { x: cx - 100, y: cy + 2, l: 'L', c: C.green, t: 'elektronik bölme — antenlerden uzak' },
    { x: cx - 10, y: cy - 20, l: 'M', c: accent2, t: 'kabin / kokpit — açıklıklar önemli' },
    { x: cx + 138, y: cy - 4, l: 'H', c: accent, t: 'anten görüşü — en sıkı profil' },
    { x: ax, y: ay - 30, l: 'P/Q', c: C.cyan, t: 'antene çok yakın — özel koruma' },
  ];
  pts.forEach((p, i) => {
    const pulse = 1 + 0.18 * Math.sin(t * 2.5 + i);
    D.circle(ctx, p.x, p.y, 12 * pulse, { fill: withAlpha(p.c, 0.18), stroke: withAlpha(p.c, 0.8), lw: 1.8 });
    D.text(ctx, p.l, p.x, p.y + 4, { size: 10, family: 'mono', weight: 700, color: p.c, align: 'center' });
  });
  // açıklama tablosu
  const rows2 = [
    ['L', 'Elektronik bölme — antenlerden uzak', C.green],
    ['M', 'Kokpit / kabin — açıklıklar önemli', accent2],
    ['H', 'Dış gövde / antenin doğrudan görüşü', accent],
    ['P / Q', 'HF / VHF / GPS antenine yakın', C.cyan],
  ];
  rows2.forEach(([k, d, c], i) => {
    const y = R.y + 318 + i * 46;
    D.tag(ctx, R.x + 36, y, k, c, { size: 11.5 });
    D.text(ctx, d, R.x + 112, y + 4, { size: 12, family: 'body', weight: 500, color: C.soft });
    D.roundRect(ctx, R.x + 34, y + 14, R.w - 80, 3, 1.5); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    D.roundRect(ctx, R.x + 34, y + 14, (R.w - 80) * [0.45, 0.62, 0.92, 0.98][i] * (0.8 + 0.2 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.1 + i * 1.4), 2)), 3, 1.5); ctx.fillStyle = withAlpha(c, 0.75); ctx.fill();
  });
  // Alt not
  H.card(ctx, R.x + 24, R.y + 502, R.w - 48, 64, { fill: withAlpha(accent, 0.06), stroke: withAlpha(accent, 0.22), r: 12 });
  D.text(ctx, 'Kategori seçimi uçak tipine ve kablajın antene yakınlığına göre yapılır; yanlış kategori gereksiz maliyet ya da sahada girişim demektir.', R.x + 40, R.y + 528, { size: 10.8, family: 'mono', color: C.soft, maxWidth: R.w - 80 });
  D.text(ctx, 'Eğitim amaçlı özet — resmi profil DO-160G ve test planına göre belirlenir.', R.x + 40, R.y + 548, { size: 10, family: 'mono', color: C.dim, maxWidth: R.w - 80 });
}

// ---------------------------------------------------------------------------
// Sahne 3 — DO-160G Bölüm 20 ve 22 (fotoğraflı)
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('DO-160G Bölüm 20 ve 22: Bağışıklık ve Yıldırım', 'Bölüm 20, RF alanına ve kabloya binen RF akımlarına dayanımı kategorilerle ölçer. Bölüm 22 ise yıldırımın endüklediği geçicileri pin enjeksiyonu ve kablo demeti testleriyle sınar.');

  // SOL: Bölüm 20 RF bağışıklığı
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'BÖLÜM 20 — RF BAĞIŞIKLIĞI (IŞIMA + İLETİM)', accent2);
  // alan seviyesi grafiği (Category B örneği, 20/25 V/m) — doğrulanmış Tablo 20-3'ten Cat B
  const gx = L.x + 64, gy = L.y + 76, gw = L.w - 108, gh = 210;
  D.line(ctx, gx, gy - 6, gx, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  D.line(ctx, gx, gy + gh, gx + gw + 8, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  const freqs = ['100–200', '200–400', '400–700', '0,7–1 GHz', '1–2 GHz', '2–4 GHz', '4–6 GHz', '6–8 GHz', '8–12 GHz', '12–18 GHz'];
  // Cat B değerleri (Tablo 20-3): 20,20,20,20,25,25,25,25,38,25 V/m
  const catB = [20, 20, 20, 20, 25, 25, 25, 25, 38, 25];
  const maxV = 50;
  const bw = gw / freqs.length;
  freqs.forEach((f, i) => {
    const v = catB[i];
    const h = (v / maxV) * gh;
    const a = H.ep(u, 0.06 + i * 0.03, 0.2 + i * 0.03);
    const x = gx + i * bw + 12;
    ctx.save(); ctx.shadowColor = accent2; ctx.shadowBlur = 8;
    D.roundRect(ctx, x, gy + gh - h, bw - 24, h, 6); ctx.fillStyle = withAlpha(i === 8 ? accent : accent2, 0.72 * a); ctx.fill(); ctx.restore();
    D.text(ctx, `${v}`, x + (bw - 24) / 2, gy + gh - h - 8, { size: 10.5, family: 'mono', weight: 600, color: i === 8 ? accent : accent2, align: 'center', alpha: a });
    D.text(ctx, f, x + (bw - 24) / 2, gy + gh + 18, { size: 8.6, family: 'mono', color: C.dim, align: 'center', alpha: a });
  });
  D.text(ctx, 'V/m', gx - 10, gy - 12, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });
  D.text(ctx, 'Kategori B ışıma bağışıklık seviyeleri (Tablo 20-3 özeti) — diğer kategoriler daha yüksek seviyeler içerir.', L.x + 64, L.y + 344, { size: 10.2, family: 'mono', color: C.dim, maxWidth: L.w - 108 });
  // İletim bağışıklığı + kategori notu
  H.card(ctx, L.x + 24, L.y + 366, L.w - 48, 200, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  H.kicker(ctx, L.x + 44, L.y + 394, 'BÖLÜM 20 KATEGORİLERİ — HARFLERLE TANIMLANIR', accent2, { size: 10.5 });
  D.paragraph(ctx, 'Işıma bağışıklığı kategorileri B, D, F, G, L, R, S, T, W ve Y gibi harflerle; iletim (kablo enjeksiyonu) seviyeleri M, O, R, S, T, W ve Y gibi harflerle tanımlanır. Seviyeler frekansa göre değişir ve kategori 100 MHz – 18 GHz aralığında uygulanır.', L.x + 44, L.y + 418, L.w - 88, { size: 11.8, weight: 500, color: C.soft, lh: 1.46, maxLines: 3 });
  // kategori çipleri
  ['B', 'D', 'F', 'G', 'L', 'R', 'S', 'T', 'W', 'Y'].forEach((k, i) => {
    const x = L.x + 44 + i * 66, y = L.y + 494;
    const hot = Math.floor(mod(t * 0.4, 10)) === i;
    H.chip(ctx, x, y, `Cat ${k}`, hot ? accent : accent2, { size: 10.2, alpha: hot ? 1 : 0.75 });
  });
  D.text(ctx, 'Uygulanacak kategori, uçak tipi ve ekipman konumuna göre test planında belirlenir.', L.x + 44, L.y + 544, { size: 10.2, family: 'mono', color: C.dim });

  // SAĞ: Bölüm 22 yıldırım
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'BÖLÜM 22 — YILDIRIM ENDÜKLENEN GEÇİCİLER', accent);
  H.photo(ctx, 'img/history/lightning.webp', R.x + 24, R.y + 54, 310, 162, { t, badge: 'YILDIRIM', caption: 'Yıldırım: doğrudan ve endüklenen etkiler', credit: 'Jules Verne Times Two, CC BY-SA 4.0', alignY: 0.45 });
  // kategori kodu şeması (B3G4L3 örneği)
  D.text(ctx, 'Kategori kodu: 6 karakter', R.x + 356, R.y + 80, { size: 13.5, family: 'body', weight: 700, color: '#f3f7fc' });
  const chars = [['B', 'pin dalga seti', C.cyan], ['3', 'pin seviyesi', accent2], ['G', 'kablo tek/çoklu darbe seti', C.green], ['4', 'kablo darbe seviyesi', accent2], ['L', 'çoklu patlama seti', C.violet], ['3', 'patlama seviyesi', accent2]];
  chars.forEach(([ch, lab, c], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const bx = R.x + 356 + col * 98, by = R.y + 96 + row * 76;
    const hot = Math.floor(mod(t * 0.6, 6)) === i;
    H.card(ctx, bx, by, 88, 64, { fill: withAlpha(c, hot ? 0.18 : 0.06), stroke: withAlpha(c, hot ? 0.7 : 0.25), r: 10 });
    D.text(ctx, ch, bx + 44, by + 34, { size: 24, family: 'display', weight: 600, color: c, align: 'center' });
    D.text(ctx, lab, bx + 44, by + 54, { size: 8.2, family: 'mono', color: C.dim, align: 'center', maxWidth: 82 });
  });
  // Dalga setleri ve seviyeler
  H.card(ctx, R.x + 24, R.y + 242, R.w - 48, 168, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  H.kicker(ctx, R.x + 44, R.y + 268, 'DALGA SETLERİ VE SEVİYE MANTIĞI', accent2, { size: 10.5 });
  const wv = [
    ['Pin enjeksiyonu', 'Set A / B · dalga 3/3, 4/1, 5A/5A · hasar dayanımı'],
    ['Kablo tek darbe', 'Set C–F · dalga 2/3, 1/3, 3/5A · işlevsel bozulma'],
    ['Çoklu darbe / patlama', 'Set G–M · tekrarlı vuruşlar ve 1 MHz mertebesi patlamalar'],
    ['Seviye 1–5', '1: iyi korunmuş ortam → 5: şiddetli elektromanyetik ortam'],
  ];
  wv.forEach(([a1, b1], i) => {
    const y = R.y + 296 + i * 27;
    D.text(ctx, a1, R.x + 44, y, { size: 10.6, family: 'mono', weight: 700, color: i === 3 ? accent2 : accent, maxWidth: 158 });
    D.text(ctx, b1, R.x + 212, y, { size: 10.6, family: 'body', weight: 500, color: C.soft, maxWidth: R.w - 256 });
  });
  // Dalga görseli (sönümlü sinüzoidal)
  const gx2 = R.x + 44, gy2 = R.y + 434, gw2 = R.w - 88, gh2 = 70;
  D.line(ctx, gx2, gy2 + gh2 / 2, gx2 + gw2, gy2 + gh2 / 2, { color: 'rgba(255,255,255,0.12)', lw: 1.2 });
  D.plot(ctx, (s) => Math.sin(s * TAU * 3.5 - t * 3) * Math.exp(-s * 3.2), { x: gx2, y: gy2 + gh2 / 2, w: gw2, amp: -gh2 * 0.46, color: accent, lw: 2.4, samples: 160, glow: 8 });
  D.text(ctx, 'sönümlü sinüzoidal geçici (temsili)', gx2 + gw2, gy2 - 4, { size: 10, family: 'mono', color: C.dim, align: 'right' });
  // Örnek seviye tablosu (doğrulanmış Tablo 22-2/22-3)
  H.card(ctx, R.x + 24, R.y + 524, R.w - 48, 44, { fill: withAlpha(accent2, 0.06), stroke: withAlpha(accent2, 0.2), r: 10 });
  D.text(ctx, 'Örnek: pin 3/3 Seviye 3 = 600 V / 24 A · kablo tek darbe 3/3 Seviye 3 = 600 V / 120 A (1/2 Ω)', R.x + 40, R.y + 550, { size: 10.2, family: 'mono', color: C.soft, maxWidth: R.w - 80 });
}

// ---------------------------------------------------------------------------
// Sahne 4 — MIL-STD-461G: On Dokuz Test
// ---------------------------------------------------------------------------
const MIL_TESTS = [
  ['CE101', 'İletim emisyonu · güç hatları', '30 Hz – 10 kHz', 'CE'],
  ['CE102', 'İletim emisyonu · güç hatları', '10 kHz – 10 MHz', 'CE'],
  ['CE106', 'İletim emisyonu · anten portu', '10 kHz – 40 GHz', 'CE'],
  ['CS101', 'İletim bağışıklığı · güç hatları', '30 Hz – 150 kHz', 'CS'],
  ['CS103', 'Anten portu intermodülasyon', '15 kHz – 10 GHz', 'CS'],
  ['CS104', 'Anten portu istenmeyen sinyal reddi', '30 Hz – 20 GHz', 'CS'],
  ['CS105', 'Anten portu çapraz modülasyon', '30 Hz – 20 GHz', 'CS'],
  ['CS109', 'Gövde akımı bağışıklığı', '60 Hz – 100 kHz', 'CS'],
  ['CS114', 'Toplu kablo enjeksiyonu', '10 kHz – 200 MHz', 'CS'],
  ['CS115', 'Toplu kablo darbe uyarması', 'impuls', 'CS'],
  ['CS116', 'Sönümlü sinüzoidal geçiciler', '10 kHz – 100 MHz', 'CS'],
  ['CS117', 'Yıldırım kaynaklı geçiciler', 'geçici', 'CS'],
  ['CS118', 'Personel kaynaklı ESD', 'ESD', 'CS'],
  ['RE101', 'Işıma emisyonu · manyetik alan', '30 Hz – 100 kHz', 'RE'],
  ['RE102', 'Işıma emisyonu · elektrik alan', '10 kHz – 18 GHz', 'RE'],
  ['RE103', 'Işıma emisyonu · anten harmonikleri', '10 kHz – 40 GHz', 'RE'],
  ['RS101', 'Işıma bağışıklığı · manyetik alan', '30 Hz – 100 kHz', 'RS'],
  ['RS103', 'Işıma bağışıklığı · elektrik alan', '10 kHz – 40 GHz', 'RS'],
  ['RS105', 'Işıma bağışıklığı · geçici EM alan', 'darbe', 'RS'],
];
const MIL_PLAT = [
  ['Yüzey gemisi', 'A A L A S L S L A S A L S A A L L A L'],
  ['Denizaltı', 'A A L A S L S L A S L S S A A L L A L'],
  ['Askeri uçak (Hv.K.)', '— A L A S S S — A A A L A — A L — A —'],
  ['Uzay aracı', '— A L A S S S — A A A L — — A L — A —'],
  ['Kara (Kara K.)', '— A L A S S S — A A A S A — A L L A —'],
];

function scene4(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('MIL-STD-461G: On Dokuz Test', 'MIL-STD-461G (Aralık 2015) askeri platformlarda EMI kontrolünü düzenler: 3 iletim emisyonu, 10 iletim bağışıklığı, 3 ışıma emisyonu ve 3 ışıma bağışıklığı testi. G sürümü CS117 ve CS118’i ekledi, CS106’yı kaldırdı.');

  // Üst: test matrisi (19 test)
  const top = { x: 70, y: 190, w: 1460, h: 420 };
  H.card(ctx, top.x, top.y, top.w, top.h);
  H.kicker(ctx, top.x + 24, top.y + 32, 'TEST AİLELERİ — CE (İLETİM EMİSYON) · CS (İLETİM BAĞIŞIKLIK) · RE (IŞIMA EMİSYON) · RS (IŞIMA BAĞIŞIKLIK)', accent);
  const famCol = { CE: accent, CS: accent2, RE: C.cyan, RS: C.green };
  const cols = 5, cw = (top.w - 48 - (cols - 1) * 8) / cols, chH = 62;
  MIL_TESTS.forEach(([code, desc, range, fam], i) => {
    const col = i % cols, row = Math.floor(i / cols);
    const bx = top.x + 24 + col * (cw + 8), by = top.y + 52 + row * (chH + 8);
    const c = famCol[fam];
    const hot = Math.floor(mod(t * 0.5, MIL_TESTS.length)) === i;
    H.card(ctx, bx, by, cw, chH, { fill: withAlpha(c, hot ? 0.2 : 0.05), stroke: withAlpha(c, hot ? 0.85 : 0.22), r: 10, lw: hot ? 2 : 1.4 });
    D.text(ctx, code, bx + 12, by + 22, { size: 13.5, family: 'mono', weight: 700, color: c });
    D.text(ctx, range, bx + cw - 10, by + 22, { size: 9.6, family: 'mono', color: withAlpha(C.soft, 0.8), align: 'right' });
    D.text(ctx, desc, bx + 12, by + 42, { size: 10.2, family: 'body', weight: 500, color: C.soft, maxWidth: cw - 22 });
    D.text(ctx, fam, bx + 12, by + 57, { size: 8.6, family: 'mono', weight: 700, color: c, alpha: 0.85 });
  });
  // 20. hücre: bilgi
  const ix = top.x + 24 + 4 * (cw + 8), iy = top.y + 52 + 3 * (chH + 8);
  H.card(ctx, ix, iy, cw, chH, { fill: withAlpha(accent2, 0.05), stroke: withAlpha(accent2, 0.22), r: 10 });
  D.text(ctx, 'CS106 kaldırıldı', ix + 12, iy + 24, { size: 11, family: 'mono', weight: 700, color: accent2 });
  D.text(ctx, 'Yerine CS117 (yıldırım) ve CS118 (ESD) eklendi.', ix + 12, iy + 44, { size: 9.6, family: 'body', weight: 500, color: C.soft, maxWidth: cw - 22 });
  // Not
  D.text(ctx, 'CS103/104/105/106/RE103 anten portu testleridir (alıcı/verici ekipmanlar için). Güncel sürüm H (Nisan 2026) olabilir; sözleşmede hangi sürüm yazıyorsa o esastır.', top.x + 24, top.y + top.h - 14, { size: 10.4, family: 'mono', color: C.dim, maxWidth: top.w - 48 });

  // Alt sol: platform matrisi özeti
  const botL = { x: 70, y: 626, w: 870, h: 154 };
  H.card(ctx, botL.x, botL.y, botL.w, botL.h);
  H.kicker(ctx, botL.x + 20, botL.y + 26, 'PLATFORM MATRİSİ (TABLO V ÖZETİ) — A: UYGULANIR · L: SINIRLI · S: ŞARTNAME', accent2, { size: 9.6 });
  D.text(ctx, 'Test →', botL.x + 164, botL.y + 52, { size: 8.4, family: 'mono', color: C.dim });
  MIL_TESTS.forEach(([code], j) => D.text(ctx, code.replace('CE', 'C').replace('CS', 'S').replace('RE', 'R').replace('RS', 'S'), botL.x + 206 + j * 34, botL.y + 52, { size: 7.4, family: 'mono', color: C.dim, align: 'center' }));
  MIL_PLAT.forEach(([name, vals], i) => {
    const y = botL.y + 68 + i * 17;
    D.text(ctx, name, botL.x + 20, y + 4, { size: 9.4, family: 'body', weight: 600, color: C.soft });
    vals.split(' ').forEach((v, j) => {
      const col = v === 'A' ? C.green : v === 'L' ? accent2 : v === 'S' ? C.cyan : 'rgba(200,216,240,0.25)';
      D.text(ctx, v, botL.x + 206 + j * 34, y + 4, { size: 8.8, family: 'mono', weight: 700, color: col, align: 'center' });
    });
  });

  // Alt sağ: özet
  const botR = { x: 960, y: 626, w: 570, h: 154 };
  H.card(ctx, botR.x, botR.y, botR.w, botR.h, { fill: withAlpha(accent, 0.05), stroke: withAlpha(accent, 0.22) });
  H.kicker(ctx, botR.x + 20, botR.y + 28, 'NASIL OKUNMALI?', accent, { size: 10 });
  D.paragraph(ctx, 'Hangi testlerin uygulanacağı platforma ve tedarik şartnamesine bağlıdır. Örneğin uzay ve hava platformlarında bazı testler sınırlı ya da şartnameye bağlıdır. Bu ders eğitim ve farkındalık amaçlıdır; “geçer” iddiası içermez.', botR.x + 20, botR.y + 52, botR.w - 40, { size: 11.4, weight: 500, color: C.soft, lh: 1.46, maxLines: 4 });
  H.strip(ctx, botR.x + 20, botR.y + 106, botR.w - 40, 'Deneyin: “DO-160G / MIL-STD-461G Profil Seçici” laboratuvarı (L)', C.cyan, { size: 11, h: 34 });
}

// ---------------------------------------------------------------------------
// Sahne 5 — Test Kurulumu: LISN, Anten, Alan (fotoğraflı)
// ---------------------------------------------------------------------------
function scene5(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Test Kurulumu: LISN, Anten, Alan', 'Askeri ve havacılık testleri tanımlı düzenekler ister: topraklanmış zemin düzlemi, LISN ve alıcı, frekansa göre seçilen antenler, RS103 için kalibre edilmiş düzgün alan ve standart kablolaj.');

  // SOL: gerçek uydu EMC testi fotoğrafı
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'GERÇEK DÜNYADA EMI/EMC TESTİ — UYDU', accent);
  H.photo(ctx, 'img/history/goes-emi.webp', L.x + 24, L.y + 54, L.w - 48, 310, { t, badge: 'GOES-U EMI/EMC TESTİ · 2023', caption: 'Uydu, dev EMI/EMC odasında fırlatma öncesi testte', credit: 'NOAA Satellites, Public domain, Wikimedia Commons', alignY: 0.45 });
  // Tarama çizgisi
  const sx = L.x + 24 + mod(t * 0.08, 1) * (L.w - 48);
  D.line(ctx, sx, L.y + 54, sx, L.y + 364, { color: withAlpha(accent2, 0.4), lw: 1.2 });
  // Alt notlar
  const notes = [
    ['Amaç', 'Uydu, fırlatma öncesi kendi alıcı/vericileriyle ve çevresiyle uyumlu mu?'],
    ['Yöntem', 'Odada ışıma emisyonu ve bağışıklık; iletim ölçümleri LISN ve probla'],
    ['Sonuç', 'Limit üstü tepeler belirlenir, filtre/ekran düzeltmeleri doğrulanır'],
  ];
  notes.forEach(([a1, b1], i) => {
    const y = L.y + 398 + i * 56;
    D.text(ctx, a1, L.x + 24, y + 14, { size: 12, family: 'mono', weight: 700, color: accent2, maxWidth: 90 });
    D.text(ctx, b1, L.x + 122, y + 14, { size: 11.8, family: 'body', weight: 500, color: C.soft, maxWidth: L.w - 150 });
    D.line(ctx, L.x + 24, y + 32, L.x + L.w - 24, y + 32, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });

  // SAĞ: MIL-STD test düzeneği
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'MIL-STD-461 DÜZENEĞİ — ŞEMATİK', accent2);
  // perdeli oda
  const bx = R.x + 30, by = R.y + 60, bw = R.w - 60, bh = 300;
  D.roundRect(ctx, bx, by, bw, bh, 12); ctx.fillStyle = 'rgba(255,255,255,0.02)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1.6; ctx.stroke();
  D.text(ctx, 'perdeli test odası', bx + 12, by + 20, { size: 10.2, family: 'mono', color: C.dim });
  // zemin düzlemi
  const gY = by + bh - 52;
  D.line(ctx, bx + 16, gY, bx + bw - 16, gY, { color: 'rgba(160,178,210,0.65)', lw: 4 });
  D.text(ctx, 'topraklama düzlemi', bx + bw - 18, gY + 18, { size: 9.8, family: 'mono', color: C.dim, align: 'right' });
  // EUT
  H.box(ctx, bx + 54, gY - 80, 108, 76, 'EUT', 'ekipman', accent, { size: 15, subSize: 9.5 });
  D.line(ctx, bx + 54, gY - 4, bx + 162, gY - 4, { color: C.soft, lw: 2 });
  D.line(ctx, bx + 162, gY - 4, bx + 200, gY, { color: C.soft, lw: 2 });
  // LISN
  H.box(ctx, bx + 200, gY - 54, 86, 50, 'LISN', '50 µH', accent2, { size: 13, subSize: 8.8 });
  D.line(ctx, bx + 286, gY - 30, bx + 356, gY - 30, { color: withAlpha(accent2, 0.6), lw: 2.4 });
  H.flow(ctx, (s) => [lerp(bx + 286, bx + 356, s), gY - 30], t, { count: 4, speed: 0.3, size: 3, color: accent2, fadeEnds: false });
  // alıcı
  H.box(ctx, bx + 356, gY - 64, 96, 70, 'ALICI', 'EMI', C.cyan, { size: 14, subSize: 9 });
  D.roundRect(ctx, bx + 368, gY - 40, 72, 26, 4); ctx.fillStyle = 'rgba(4,8,16,0.95)'; ctx.fill();
  D.plot(ctx, (s) => Math.abs(Math.sin(s * TAU * 3 + t * 2.2)) * Math.exp(-s * 1.1) - 0.25, { x: bx + 370, y: gY - 24, w: 68, amp: -20, color: C.green, lw: 1.6, samples: 50 });
  // anten (sağda, 1 m)
  const ax = bx + bw - 76, aBase = gY;
  D.line(ctx, ax, aBase, ax, gY - 150, { color: C.cyan, lw: 2.6 });
  for (let k = 0; k < 4; k++) { const ww = 56 - k * 9; D.line(ctx, ax - ww / 2, gY - 150 + k * 12, ax + ww / 2, gY - 150 + k * 12, { color: C.cyan, lw: 2.2 }); }
  D.glowDot(ctx, ax, gY - 156, 4, C.cyan, 12, 0.9);
  D.text(ctx, 'anten (1 m)', ax, gY + 18, { size: 9.8, family: 'mono', color: C.cyan, align: 'center' });
  // 1 m ölçü
  D.line(ctx, bx + 162, gY - 112, ax, gY - 112, { color: 'rgba(255,255,255,0.25)', lw: 1.2, dash: [4, 4] });
  D.tag(ctx, (bx + 162 + ax) / 2, gY - 112, '1 m (RE102 / RS103)', { color: '#f5f8fd', bg: 'rgba(8,13,24,0.9)', border: 'rgba(255,255,255,0.16)', size: 9.6, align: 'center' });
  // alan dalgaları (RS103)
  for (let k = 0; k < 4; k++) {
    const ph = mod(t * 0.5 + k / 4, 1);
    ctx.save(); ctx.globalAlpha = (1 - ph) * 0.55; ctx.strokeStyle = accent; ctx.lineWidth = 2.2; ctx.shadowColor = accent; ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.arc(ax, gY - 140, 16 + ph * 120, Math.PI * 0.62, Math.PI * 1.38); ctx.stroke(); ctx.restore();
  }
  D.text(ctx, 'RS103: kalibre edilmiş düzgün alan', bx + 220, by + 54, { size: 10.4, family: 'mono', weight: 600, color: withAlpha(accent, 0.9) });
  // kablo demeti (standart yükseklik)
  D.plot(ctx, (s) => Math.sin(s * TAU * 3 + t * 3) * 0.5, { x: bx + 162, y: gY - 20, w: 40, amp: -8, color: withAlpha(accent2, 0.8), lw: 1.8, samples: 40 });

  // Alt: anten seçimi ve kurulum notları
  const info = [
    ['Anten seçimi', 'Çubuk (LF/MF), bikonik (30–200 MHz), log-periyodik (200 MHz–1 GHz), boynuz (1–18/40 GHz)'],
    ['Kablolaj', 'Standart uzunluk, yükseklik ve yönlendirme; tekrarlanabilirlik için şablon kullanılır'],
    ['Bağışıklık', 'RS103 alanı ekipman hacminde kalibre edilir; test sırasında işlevler izlenir'],
  ];
  info.forEach(([a1, b1], i) => {
    const y = R.y + 382 + i * 58;
    D.text(ctx, a1, R.x + 24, y + 14, { size: 11.8, family: 'mono', weight: 700, color: accent2, maxWidth: 116 });
    D.text(ctx, b1, R.x + 144, y + 14, { size: 11.2, family: 'body', weight: 500, color: C.soft, maxWidth: R.w - 172, maxLines: 2 });
    D.line(ctx, R.x + 24, y + 34, R.x + R.w - 24, y + 34, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });
  D.text(ctx, 'Bu şema eğitim amaçlıdır; resmi test kurulumu geçerli standart ve yetkili laboratuvar prosedürlerine göre yapılır.', R.x + 24, R.y + 570, { size: 9.8, family: 'mono', color: C.dim, maxWidth: R.w - 48 });
}

export function renderCh09(E) {
  E.backdrop();
  [scene1, scene2, scene3, scene4, scene5][Math.min(4, E.sc)](E);
}
