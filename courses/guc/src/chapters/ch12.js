// Bölüm 12 — Gücün Geleceği (4 sahne)
import * as D from '../engine/draw.js';
import * as P from '../engine/power.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, text, tag, panel, roundRect, line, circle, glowDot, arrow, plot } = D;
const { scope, trace, refLine, cursorLine, flow, photo, block, coil, cap, mosfet, diode, transformer, motor, meter, legend, sin, gateBi } = P;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

export function renderCh12(E) {
  E.backdrop();
  const s = E.sceneIndex;
  if (s === 0) scene1(E);
  else if (s === 1) scene2(E);
  else if (s === 2) scene3(E);
  else scene4(E);
}

// ---------------------------------------------------------------------------
// 12-1 SiC ve GaN
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('SiC ve GaN Çağı', 'Geniş bant aralığı: 1200 V SiC ve 650 V GaN, daha küçük, hafif ve verimli güç dönüştürücüleri.');
  // SOL ÜST: iki foto
  photo(ctx, 'img/history/sic-wafer.webp', 70, 196, 350, 214, { badge: 'SiC GÖFRET', caption: '6 inç SiC gofretleri · Wikimedia Commons', accent, t, alignY: 0.45 });
  photo(ctx, 'img/history/gan-hemt.webp', 436, 196, 350, 214, { badge: 'GaN HEMT', caption: 'GaN HEMT çipleri · Wikimedia Commons', accent: accent2, t: t + 0.8, alignY: 0.45 });

  // ORTA ÜST: malzeme kıyaslama
  panel(ctx, 806, 196, 724, 214, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'GENİŞ BANT ARALIĞI · SİSTEM ETKİSİ', 828, 226, { size: 10.8, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  const bars = [
    ['Bant aralığı E_g', 'Si 1,12 eV', 1.12 / 3.4, '#94a3b8', 'eV'],
    ['', 'SiC 3,26 eV', 3.26 / 3.4, accent, ''],
    ['', 'GaN 3,4 eV', 3.4 / 3.4, accent2, ''],
  ];
  bars.forEach(([l, n, f, c, unit], i) => {
    const y = 258 + i * 36;
    text(ctx, l, 828, y + 14, { size: 10.4, family: 'mono', weight: 700, color: 'rgba(204,222,244,0.6)' });
    text(ctx, n, 946, y + 14, { size: 11, family: 'mono', weight: 600, color: '#f4f8fd' });
    roundRect(ctx, 1078, y + 3, 250, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    roundRect(ctx, 1078, y + 3, 250 * f * ep(u, 0.1 + i * 0.05, 0.35 + i * 0.05), 12, 6); ctx.fillStyle = c; ctx.fill();
  });
  // sağ taraf: uygulama bantları
  text(ctx, 'SiC MOSFET · 650–1700 V', 1352, 270, { size: 10.6, family: 'mono', weight: 700, color: accent });
  text(ctx, 'EV çekiş inverteri 800 V · DC hızlı şarj', 1352, 290, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.58)' });
  text(ctx, 'PV string inverter · tren · rüzgâr', 1352, 308, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.58)' });
  text(ctx, 'GaN HEMT · ≤ 650 V · 1–3 MHz', 1352, 342, { size: 10.6, family: 'mono', weight: 700, color: accent2 });
  text(ctx, 'Veri merkezi PSU · USB-PD · LiDAR', 1352, 362, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.58)' });
  text(ctx, 'Kritik alan ~10× → ince sürüklenme bölgesi', 828, 394, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.55)' });

  // SOL ALT: sistem kazanımları
  panel(ctx, 70, 434, 780, 328, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'SİSTEM KAZANIMI · Si IGBT ↔ SiC ↔ GaN', 92, 464, { size: 10.8, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  const items = [
    ['Anahtarlama frekansı', '20 kHz', '200 kHz', '2 MHz', accent2],
    ['Hacim (aynı güç)', '100%', '55%', '35%', '#fde68a'],
    ['Kayıp (aynı güç)', '100%', '60%', '50%', '#86efac'],
  ];
  items.forEach(([l, a, b, c, col], i) => {
    const y = 492 + i * 86;
    text(ctx, l, 92, y + 14, { size: 11.4, family: 'body', weight: 600, color: 'rgba(214,227,245,0.76)' });
    [['Si', a, 1, '#94a3b8'], ['SiC', b, 0.55, accent], ['GaN', c, 0.35, accent2]].forEach(([n, v, w, cc], j) => {
      const yy = y + j * 20;
      text(ctx, n, 300, yy + 12, { size: 9.8, family: 'mono', weight: 700, color: cc });
      roundRect(ctx, 344, yy + 2, 280, 10, 5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
      roundRect(ctx, 344, yy + 2, 280 * w * ep(u, 0.15 + i * 0.08, 0.4 + i * 0.08), 10, 5); ctx.fillStyle = cc; ctx.fill();
      text(ctx, v, 640, yy + 12, { size: 10.4, family: 'mono', weight: 600, color: cc });
    });
  });
  // dalga formu kıyası
  text(ctx, 'HIZLI KENAR = KÜÇÜK MANYETİK', 92, 742, { size: 10, family: 'mono', weight: 600, color: 'rgba(204,222,244,0.58)' });
  D.plot(ctx, (uu) => 0.45 * Math.tanh(4 * Math.sin(TAU * (uu * 5 + t * 0.3))), { x: 700, y: 720, w: 128, amp: -18, color: accent2, lw: 2, samples: 100 });
  D.plot(ctx, (uu) => 0.45 * Math.tanh(1.5 * Math.sin(TAU * (uu * 2 + t * 0.12))), { x: 700, y: 748, w: 128, amp: -14, color: '#94a3b8', lw: 1.8, samples: 100 });

  // SAĞ ALT: zorluklar / paketleme
  panel(ctx, 870, 434, 660, 328, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'PAKETLEME VE ZORLUKLAR', 892, 464, { size: 10.8, family: 'mono', weight: 700, color: '#fb7185', ls: 1.1 });
  const cards = [
    ['Gümüş sinterleme', 'Lehimden yüksek termal iletkenlik ve güç çevrimi dayanımı', '#86efac'],
    ['Çift taraflı soğutma', 'Gömülü çip / üst alt soğutucu: termal direnç düşer', accent2],
    ['Hassas kapı sürme', 'GaN’da dar pencere; negatif kapanma, düşük endüktans', '#fde68a'],
    ['Hızlı kenar EMI', 'dv/dt ve di/dt daha yüksek → yerleşim ve filtre kritik', '#fb7185'],
    ['Maliyet & veri', 'Wafer maliyeti, güvenilirlik verisi ve arz zinciri', '#c084fc'],
  ];
  cards.forEach(([n, d, c], i) => {
    const y = 492 + i * 50;
    roundRect(ctx, 892, y - 10, 4, 30, 2); ctx.fillStyle = c; ctx.fill();
    text(ctx, n, 908, y, { size: 12.2, family: 'display', weight: 600, color: c });
    text(ctx, d, 908, y + 17, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.58)' });
  });
}

// ---------------------------------------------------------------------------
// 12-2 Kablosuz güç
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Kablosuz Güç Transferi', 'Manyetik kuplaj k: M = k·√(L1L2). Hava aralığı büyürse k düşer; rezonans kompanzasyonu verimi yükseltir.');
  // SOL: bobinler ve alan
  panel(ctx, 70, 196, 720, 566, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'ENDÜKTİF KABLOSUZ TRANSFER · SERİ-SERİ REZONANS', 92, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  // verici bobin (yatay yassı spiral, perspektif)
  const drawSpiral = (cx, cy, rx, ry, col, label, sub) => {
    for (let k = 0; k < 5; k++) {
      ctx.save(); ctx.strokeStyle = withAlpha(col, 0.85 - k * 0.1); ctx.lineWidth = 3.2; ctx.shadowColor = col; ctx.shadowBlur = 8;
      ctx.beginPath(); ctx.ellipse(cx, cy, rx - k * 10, ry - k * 4, 0, 0.15, TAU - 0.15); ctx.stroke(); ctx.restore();
    }
    // canlı akım noktaları
    for (let i = 0; i < 6; i++) {
      const a = mod(i / 6 + t * 0.35, 1) * TAU;
      glowDot(ctx, cx + Math.cos(a) * (rx - 16), cy + Math.sin(a) * (ry - 7), 3.6, col, 10, 0.9);
    }
    text(ctx, label, cx, cy + ry + 28, { size: 11, family: 'mono', weight: 700, color: col, align: 'center' });
    text(ctx, sub, cx, cy + ry + 46, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.55)', align: 'center' });
  };
  drawSpiral(300, 330, 140, 46, accent, 'VERİCİ BOBİN', 'L1 = 100 µH · 85 kHz · rezonans C1');
  drawSpiral(520, 330, 120, 40, accent2, 'ALICI BOBİN', 'L2 = 100 µH · yük R_L = 10 Ω');
  // hava aralığı ölçüsü
  const gap = 42 + 16 * Math.sin(t * 0.5);
  D.arrow(ctx, 420, 330, 420 + gap, 330, { color: '#fde68a', lw: 2.4, head: 9, double: true });
  text(ctx, `hava aralığı ≈ ${(gap / 10).toFixed(0)} cm`, 420 + gap / 2, 306, { size: 9.6, family: 'mono', weight: 700, color: '#fde68a', align: 'center' });
  // manyetik alan çizgileri (vericiden alıcıya yaylar)
  for (let k = 0; k < 5; k++) {
    const ph = mod(k / 5 + t * 0.25, 1);
    const a = Math.PI * (0.15 + 0.7 * (k / 4));
    const x1 = 300 + Math.cos(a) * 120, y1 = 330 - Math.sin(a) * 40;
    const x2 = 520 + Math.cos(a) * 100, y2 = 330 - Math.sin(a) * 34;
    ctx.save(); ctx.strokeStyle = withAlpha('#c084fc', 0.18 + 0.25 * Math.sin(Math.PI * ph)); ctx.lineWidth = 1.8; ctx.setLineDash([5, 6]);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.bezierCurveTo(x1 + 60, y1 - 90, x2 - 60, y2 - 90, x2, y2); ctx.stroke(); ctx.restore();
    for (let m = 0; m < 2; m++) {
      const s = mod(ph + m * 0.5, 1);
      const bx = (1 - s) ** 3 * x1 + 3 * (1 - s) ** 2 * s * (x1 + 60) + 3 * (1 - s) * s * s * (x2 - 60) + s ** 3 * x2;
      const by = (1 - s) ** 3 * y1 + 3 * (1 - s) ** 2 * s * (y1 - 90) + 3 * (1 - s) * s * s * (y2 - 90) + s ** 3 * y2;
      glowDot(ctx, bx, by, 3, '#c084fc', 10, 0.85 * Math.sin(Math.PI * s));
    }
  }
  // güç akışı
  flow(ctx, 164, 330, 446, 330, { color: accent, t, count: 5, speed: 0.65, size: 3.2 });
  // alıcı → batarya
  roundRect(ctx, 282, 470, 160, 56, 12); ctx.fillStyle = withAlpha('#86efac', 0.12); ctx.fill(); ctx.strokeStyle = withAlpha('#86efac', 0.5); ctx.lineWidth = 1.6; ctx.stroke();
  text(ctx, 'ALICI → BATARYA', 362, 502, { size: 10.4, family: 'mono', weight: 700, color: '#86efac', align: 'center' });
  text(ctx, 'Telefon: 5–15 W · EV: 11–22 kW', 362, 546, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.58)', align: 'center' });
  text(ctx, 'M = k·√(L1·L2)  ·  ω0 = 1/√(L·C)  ·  η = (ωM)²·R_L / [(R2+R_L)·(R1(R2+R_L)+(ωM)²)]', 92, 694, { size: 10.6, family: 'mono', weight: 600, color: '#f4f8fd' });
  text(ctx, 'Verici ve alıcı aynı rezonans frekansına ayarlanır; kaçak reaktanslar kompanze edilir.', 92, 720, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.58)' });
  text(ctx, 'Yabancı cisim algılama (metal ısınması) + ICNIRP maruziyet sınırları zorunludur.', 92, 742, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.5)' });

  // SAĞ ÜST: verim ↔ kuplaj
  panel(ctx, 810, 196, 720, 310, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'VERİM ↔ KUPLAJ KATSAYISI k', 832, 226, { size: 11, family: 'mono', weight: 700, color: accent2, ls: 1.2 });
  const gx = 870, gy = 252, gw = 620, gh = 180;
  const mapX = (k) => gx + (k / 0.6) * gw;
  const mapY = (e) => gy + gh - ((e - 40) / 60) * gh;
  roundRect(ctx, gx, gy, gw, gh, 10); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  [0.1, 0.2, 0.3, 0.4, 0.5, 0.6].forEach((k) => { D.line(ctx, mapX(k), gy, mapX(k), gy + gh, { color: 'rgba(160,205,220,0.08)', lw: 1 }); text(ctx, `k=${k.toFixed(1)}`, mapX(k), gy + gh + 16, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'center' }); });
  [50, 60, 70, 80, 90, 100].forEach((e) => { D.line(ctx, gx, mapY(e), gx + gw, mapY(e), { color: 'rgba(160,205,220,0.08)', lw: 1 }); text(ctx, `%${e}`, gx - 8, mapY(e) + 3, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right' }); });
  // η(k) eğrisi: L=100µH, f=85k, R_L=10, R1=R2=0.5
  const w = TAU * 85e3;
  const effK = (k) => { const M = k * 100e-6; const wm2 = (w * M) ** 2; return 100 * (wm2 * 10) / (10.5 * (0.5 * 10.5 + wm2)); };
  ctx.save(); ctx.strokeStyle = accent2; ctx.lineWidth = 3.2; ctx.lineJoin = 'round'; ctx.shadowColor = accent2; ctx.shadowBlur = 12; ctx.beginPath();
  for (let i = 0; i <= 160; i++) { const k = (i / 160) * 0.6; const X = mapX(k), Y = mapY(effK(k)); if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.restore();
  // canlı nokta k=0.10..0.30
  const kNow = 0.12 + 0.14 * (0.5 + 0.5 * Math.sin(t * 0.45));
  glowDot(ctx, mapX(kNow), mapY(effK(kNow)), 6, '#fff', 14, 1);
  D.tag(ctx, mapX(kNow) + 14, mapY(effK(kNow)) - 22, `k = ${kNow.toFixed(2)} → η = %${effK(kNow).toFixed(1)}`, { color: '#07101a', bg: '#fde68a', size: 10, family: 'mono', weight: 700 });
  D.line(ctx, mapX(0.2), gy, mapX(0.2), gy + gh, { color: 'rgba(253,230,138,0.4)', lw: 1.4, dash: [4, 4] });
  text(ctx, 'k = 0,20 → M = 20 µH → η = %91,0', gx + 10, gy + 20, { size: 10.4, family: 'mono', weight: 600, color: '#f4f8fd' });
  text(ctx, 'k = 0,10 → M = 10 µH → η = %80,4', gx + 10, gy + 38, { size: 10.4, family: 'mono', weight: 600, color: 'rgba(204,222,244,0.7)' });
  text(ctx, 'Hizalama bozuldukça k düşer; verici/alıcı rezonans ve empedans uyumu buna göre tasarlanır.', 832, 480, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.56)' });

  // SAĞ ALT: güvenlik ve gelecek
  const cards = [
    ['YABANCI CİSİM ALGILAMA', 'Metal para/anahtar alanı emip ısınır; FOD algılar ve gücü keser.', '#fb7185'],
    ['MARUZİYET · ICNIRP', 'Manyetik alan insan sınırları; güvenlik mesafesi ve kaçak alan ölçümü.', '#fde68a'],
    ['STATİK → DİNAMİK', 'Otopark statik şarj → otoyolda hareket halinde indüktif şarj araştırması.', '#c084fc'],
  ];
  cards.forEach(([n, d, c], i) => {
    const x = 810 + i * 244, y = 524, w = 232, h = 238;
    panel(ctx, x, y, w, h, { fill: 'rgba(9,15,27,0.72)', stroke: withAlpha(c, 0.22), r: 16 });
    text(ctx, n, x + 16, y + 30, { size: 10.4, family: 'mono', weight: 700, color: c, ls: 0.8 });
    D.paragraph(ctx, d, x + 16, y + 62, w - 32, { size: 11.2, weight: 500, color: 'rgba(214,227,245,0.68)', lh: 1.52, maxLines: 5 });
    // mini bobin
    for (let k = 0; k < 3; k++) { ctx.save(); ctx.strokeStyle = withAlpha(c, 0.55); ctx.lineWidth = 2.2; ctx.beginPath(); ctx.ellipse(x + w / 2, y + 196, 52 - k * 12, 14 - k * 3, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
  });
}

// ---------------------------------------------------------------------------
// 12-3 Elektrikli araçlar, V2G, batarya
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Elektrikli Araçlar, V2G ve Batarya', '800 V mimari aynı güçte akımı yarıya indirir: 150 kW şarjda kayıp 7 kW’tan 1,8 kW’a düşer.');
  // SOL: iki foto
  photo(ctx, 'img/history/ev-charging.webp', 70, 196, 404, 250, { badge: 'EV ŞARJ', caption: 'Elektrikli araç şarj istasyonları · Wikimedia Commons', accent, t, alignY: 0.42 });
  photo(ctx, 'img/history/battery-pack.webp', 70, 464, 404, 250, { badge: 'BATARYA & GÜÇ ELEKTRONİĞİ', caption: 'Batarya paketi güç elektroniği · Wikimedia Commons', accent: accent2, t: t + 0.7, alignY: 0.45 });

  // ORTA: araç mimarisi
  panel(ctx, 500, 196, 520, 300, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'ARAÇ İÇİ MİMARİ · 400 V ↔ 800 V', 522, 226, { size: 10.8, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  block(ctx, 522, 252, 140, 58, { label: 'ŞEBEKE AC', sub: '11 / 22 kW', color: '#94a3b8', on: 1, r: 12, labelSize: 12 });
  block(ctx, 700, 252, 150, 58, { label: 'OBC', sub: 'çift yönlü AC-DC', color: '#c084fc', on: 1, r: 12, labelSize: 13 });
  block(ctx, 886, 252, 110, 58, { label: 'BATARYA', sub: '400/800 V', color: '#86efac', on: 1, r: 12, labelSize: 12 });
  block(ctx, 700, 382, 150, 58, { label: 'INVERTER', sub: 'SiC · 300–500 kW', color: accent, on: 1, r: 12, labelSize: 13 });
  block(ctx, 886, 382, 110, 58, { label: 'MOTOR', sub: 'PMSM', color: '#fde68a', on: 1, r: 12, labelSize: 12 });
  // oklar
  const dirV2G = mod(t, 6) > 3;
  arrow(ctx, 662, 281, 696, 281, { color: withAlpha('#c084fc', 0.75), lw: 2.2, head: 9 });
  arrow(ctx, 850, 281, 882, 281, { color: withAlpha('#86efac', 0.75), lw: 2.2, head: 9 });
  D.line(ctx, 940, 310, 940, 340, { color: 'rgba(134,239,172,0.55)', lw: 2.4 });
  D.line(ctx, 940, 340, 776, 340, { color: 'rgba(134,239,172,0.55)', lw: 2.4 });
  arrow(ctx, 776, 340, 776, 378, { color: withAlpha(accent, 0.75), lw: 2.2, head: 9 });
  arrow(ctx, 852, 411, 882, 411, { color: withAlpha('#fde68a', 0.75), lw: 2.2, head: 9 });
  flow(ctx, 664, 281, 696, 281, { color: '#c084fc', t, count: 2, speed: 0.8, size: 3 });
  flow(ctx, 852, 281, 882, 281, { color: '#86efac', t, count: 2, speed: 0.8, size: 3 });
  flow(ctx, 852, 411, 882, 411, { color: '#fde68a', t, count: 2, speed: 1.0, size: 3 });
  tag(ctx, 522, 366, dirV2G ? '↔ V2G: batarya → şebeke' : '→ ŞARJ: şebeke → batarya', { color: '#07101a', bg: dirV2G ? '#86efac' : '#c084fc', size: 9.8, family: 'mono', weight: 700 });
  text(ctx, 'Çift yönlü OBC + inverter, aracı hareketli bir depolama birimine çevirir.', 522, 448, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.58)' });
  text(ctx, 'Motor inverteri 300–500 kW: 800 V’ta 375–625 A tepe', 522, 470, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.5)' });

  // SAĞ ÜST: CC-CV şarj eğrisi
  panel(ctx, 1040, 196, 490, 300, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'BATARYA ŞARJI · CC → CV', 1062, 226, { size: 10.8, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  const gx = 1090, gy = 250, gw = 416, gh = 160;
  const mapX = (soc) => gx + (soc / 100) * gw;
  const mapY = (v) => gy + gh - v * gh;
  roundRect(ctx, gx, gy, gw, gh, 10); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  // %20-80 bandı
  ctx.fillStyle = withAlpha('#86efac', 0.06); ctx.fillRect(mapX(20), gy, mapX(80) - mapX(20), gh);
  [20, 50, 80].forEach((s) => { D.line(ctx, mapX(s), gy, mapX(s), gy + gh, { color: 'rgba(160,205,220,0.08)', lw: 1 }); text(ctx, `%${s}`, mapX(s), gy + gh + 16, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'center' }); });
  // gerilim (yükselen, CV'de sabit) ve akım (CC'de sabit, CV'de düşen)
  ctx.save(); ctx.strokeStyle = accent2; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = accent2; ctx.shadowBlur = 10; ctx.beginPath();
  for (let i = 0; i <= 160; i++) { const soc = (i / 160) * 100; const v = soc < 80 ? 0.42 + 0.38 * (soc / 80) : 0.8 + 0.1 * ((soc - 80) / 20) * 0.3; const X = mapX(soc), Y = mapY(v); if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.restore();
  ctx.save(); ctx.strokeStyle = accent; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = accent; ctx.shadowBlur = 10; ctx.beginPath();
  for (let i = 0; i <= 160; i++) { const soc = (i / 160) * 100; const c = soc < 80 ? 0.72 : 0.72 * Math.max(0.06, 1 - (soc - 80) / 20 * 0.94); const X = mapX(soc), Y = mapY(c); if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.restore();
  D.line(ctx, mapX(80), gy, mapX(80), gy + gh, { color: 'rgba(253,230,138,0.55)', lw: 1.4, dash: [4, 4] });
  text(ctx, 'CC: sabit akım', mapX(36), gy + 24, { size: 9.6, family: 'mono', weight: 700, color: accent, align: 'center' });
  text(ctx, 'CV: sabit gerilim', mapX(90), gy + 24, { size: 9.2, family: 'mono', weight: 700, color: accent2, align: 'center' });
  text(ctx, 'V (mavi) · I (turuncu) · %20→%80 hızlı bölge', 1062, 448, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.6)' });
  text(ctx, 'BMS: hücre gerilimi, sıcaklık, denge, SoC/SoH; 100 kW’da 36 kWh ≈ 22 dk ideal', 1062, 472, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.52)' });

  // ORTA/SOL ALT: 400 V vs 800 V
  panel(ctx, 500, 512, 520, 250, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, '400 V ↔ 800 V · AYNI 150 kW ŞARJ', 522, 542, { size: 10.8, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  [['400 V', 375, 7.03, '#94a3b8'], ['800 V', 187.5, 1.76, '#86efac']].forEach(([l, I, loss, c], i) => {
    const y = 576 + i * 86;
    text(ctx, l, 522, y + 10, { size: 13, family: 'display', weight: 600, color: c });
    text(ctx, `I = ${I} A`, 610, y + 2, { size: 11.4, family: 'mono', weight: 600, color: '#f4f8fd' });
    text(ctx, `kablo + konnektör kaybı (0,05 Ω): ${loss} kW`, 610, y + 20, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.58)' });
    roundRect(ctx, 610, y + 32, 370, 10, 5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    roundRect(ctx, 610, y + 32, 370 * (i === 0 ? 1 : 0.25), 10, 5); ctx.fillStyle = c; ctx.fill();
  });
  text(ctx, 'Akım yarıya → I²R kaybı dörtte bire. Bedeli: 1200 V SiC, yalıtım, kısmi deşarj, dv/dt EMI.', 522, 744, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.56)' });

  // SAĞ ALT: V2G hizmetleri
  panel(ctx, 1040, 512, 490, 250, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'ARAÇTAN ŞEBEKEYE (V2G)', 1062, 542, { size: 10.8, family: 'mono', weight: 700, color: '#86efac', ls: 1.1 });
  const v2g = [
    ['Frekans desteği', 'f düşerse deşarj, yükselirse şarj'],
    ['Tepe tıraşlama', 'Akşam pikinde aracı boşaltma'],
    ['Yedek güç', 'Ada modunda evi/V2H besleme'],
    ['İkinci ömür', 'Batarya %80 kapasitede depolamaya'],
  ];
  v2g.forEach(([n, d], i) => {
    const y = 574 + i * 40;
    circle(ctx, 1070, y - 4, 4, { fill: '#86efac' });
    text(ctx, n, 1084, y, { size: 11.8, family: 'display', weight: 600, color: '#f4f8fd' });
    text(ctx, d, 1084, y + 16, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.56)' });
  });
  text(ctx, 'CCS / ISO 15118 ile çift yönlü iletişim; batarya sağlığı için sınırlı döngü.', 1062, 744, { size: 9.6, family: 'mono', color: 'rgba(204,222,244,0.5)' });
}

// ---------------------------------------------------------------------------
// 12-4 Şebekede ölçek
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Şebekede Ölçek: Veri Merkezleri, HVDC ve Uzay', '1 MW yük 48 V’ta 20.833 A, 800 V’ta 1.250 A: I²R kaybı 278× azalır. HVDC ±500 kV’ta %2 kayıp.');
  // SOL ÜST: veri merkezi dağıtımı
  panel(ctx, 70, 196, 900, 330, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'VERİ MERKEZİ · 1 MW RAF YÜKÜ İÇİN DAĞITIM', 92, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  // iki mimari karşılaştırma
  const archs = [
    { name: '48 V DC raf', V: 48, col: '#94a3b8', y: 268 },
    { name: '800 V DC bara', V: 800, col: '#86efac', y: 396 },
  ];
  archs.forEach((a, i) => {
    const I = 1e6 / a.V;
    text(ctx, a.name, 92, a.y + 20, { size: 15, family: 'display', weight: 600, color: a.col });
    // bloklar
    const blocks = ['ŞEBEKE', 'TRAFO', i ? 'AC/DC 800 V' : 'AC/DC 48 V', 'RAF YÜKÜ 1 MW'];
    blocks.forEach((b, j) => { const x = 250 + j * 152; roundRect(ctx, x, a.y, 132, 46, 9); ctx.fillStyle = withAlpha(a.col, i ? 0.12 : 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(a.col, 0.45); ctx.lineWidth = 1.4; ctx.stroke(); text(ctx, b, x + 66, a.y + 27, { size: 9.8, family: 'mono', weight: 700, color: '#f4f8fd', align: 'center' }); if (j < 3) arrow(ctx, x + 134, a.y + 23, x + 150, a.y + 23, { color: withAlpha(a.col, 0.6), lw: 2, head: 7 }); });
    // kayıp barı
    text(ctx, `I = ${I.toLocaleString('tr-TR', { maximumFractionDigits: 0 })} A`, 250, a.y + 70, { size: 11, family: 'mono', weight: 700, color: a.col });
    const frac = i ? 1 / 278 : 1;
    roundRect(ctx, 420, a.y + 61, 400, 10, 5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    roundRect(ctx, 420, a.y + 61, Math.max(3, 400 * frac), 10, 5); ctx.fillStyle = a.col; ctx.fill();
    text(ctx, i ? 'bağıl kayıp 1×' : 'bağıl kayıp 278×', 832, a.y + 70, { size: 10, family: 'mono', weight: 600, color: a.col, align: 'right' });
  });
  // akan akım noktaları
  flow(ctx, 250, 291, 830, 291, { color: '#94a3b8', t, count: 6, speed: 0.4, size: 2.8 });
  flow(ctx, 250, 419, 830, 419, { color: '#86efac', t, count: 3, speed: 0.4, size: 2.8 });
  // alt not
  text(ctx, '48 V: 20.833 A → devasa bakır, I²R kaybı ve gerilim düşümü · 800 V DC: 1.250 A → aynı iletkende 278× az kayıp', 92, 484, { size: 10.4, family: 'mono', weight: 600, color: 'rgba(204,222,244,0.66)' });
  text(ctx, 'Katı hal transformatörü (SST), orta frekanslı transformatör + SiC dönüştürücülerle 800 V DC dağıtımı mümkün kılar.', 92, 508, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.52)' });

  // SAĞ ÜST: foto ISS
  photo(ctx, 'img/history/iss-solar.webp', 990, 196, 540, 330, { badge: 'UZAY GÜCÜ · ARŞİV', caption: 'Uluslararası Uzay İstasyonu ve güneş panelleri · NASA · Wikimedia Commons', accent: accent2, t, alignY: 0.46 });

  // SOL ALT: HVDC bağlantısı
  panel(ctx, 70, 542, 900, 220, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'HVDC · ±500 kV BİPOLAR 1000 MW ÖRNEĞİ', 92, 572, { size: 10.8, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  // iki kutup hattı
  [0, 1].forEach((pole) => {
    const y = 608 + pole * 62;
    roundRect(ctx, 100, y - 22, 120, 44, 10); ctx.fillStyle = withAlpha(accent, 0.12); ctx.fill(); ctx.strokeStyle = withAlpha(accent, 0.5); ctx.lineWidth = 1.5; ctx.stroke();
    text(ctx, pole ? 'DC −500 kV' : 'DC +500 kV', 160, y + 5, { size: 10, family: 'mono', weight: 700, color: '#fde68a', align: 'center' });
    // hat: 1000 km
    for (let k = 0; k < 9; k++) { const x = 250 + k * 58; D.line(ctx, x, y, x + 58, y, { color: 'rgba(253,230,138,0.35)', lw: 2.4 }); D.line(ctx, x + 18, y, x + 18, y - 26, { color: 'rgba(253,230,138,0.28)', lw: 2 }); D.line(ctx, x + 36, y, x + 36, y - 26, { color: 'rgba(253,230,138,0.28)', lw: 2 }); D.line(ctx, x + 14, y - 26, x + 40, y - 26, { color: 'rgba(253,230,138,0.28)', lw: 2 }); }
    flow(ctx, 226, y, 760, y, { color: '#fde68a', t: t + pole * 0.4, count: 5, speed: 0.4, size: 3 });
    roundRect(ctx, 770, y - 22, 150, 44, 10); ctx.fillStyle = withAlpha(accent2, 0.12); ctx.fill(); ctx.strokeStyle = withAlpha(accent2, 0.5); ctx.lineWidth = 1.5; ctx.stroke();
    text(ctx, 'İNVERTER', 845, y + 5, { size: 10, family: 'mono', weight: 700, color: accent2, align: 'center' });
  });
  text(ctx, 'I = 1000 MW / (2 × 500 kV) = 1000 A · R = 10 Ω/kutup → kayıp 2·I²R = 20 MW (%2) · ΔV = 10 kV (%2)', 92, 736, { size: 10.4, family: 'mono', weight: 600, color: 'rgba(204,222,244,0.64)' });
  text(ctx, 'Tristör vanalı LCC (olgun, GW sınıfı) ↔ IGBT/SiC VSC (zayıf şebeke, deniz üstü rüzgâr, grid-forming)', 92, 756, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.52)' });

  // SAĞ ALT: gelecek kartları
  panel(ctx, 990, 542, 540, 220, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'YARININ ŞEBEKESİ', 1012, 572, { size: 10.8, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  const fut = [
    ['Grid-forming & depolama', 'İnverter tabanlı kaynaklar atalet ve gerilim desteği sağlar'],
    ['Katı hal transformatörü', 'Orta frekans + SiC → kompakt AC/DC dağıtım'],
    ['Uzay gücü', 'Güneş panelleri + DC-DC + iyon itici: yüz kilovatlar'],
  ];
  fut.forEach(([n, d], i) => {
    const y = 602 + i * 52;
    circle(ctx, 1020, y - 4, 4.4, { fill: [accent2, '#fde68a', '#86efac'][i] });
    text(ctx, n, 1034, y, { size: 12.2, family: 'display', weight: 600, color: '#f4f8fd' });
    text(ctx, d, 1034, y + 17, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.58)' });
  });
  text(ctx, 'Bu yolculukta öğrendiğiniz her denklem, yarının şebekesini kurmanıza yardım edecek.', 1012, 752, { size: 9.8, family: 'mono', color: withAlpha(accent, 0.85) });
}
