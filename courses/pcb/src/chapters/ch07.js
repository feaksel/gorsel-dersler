// Bölüm 07 — Yerleşim ve Yönlendirme (4 sahne)
import * as D from '../engine/draw.js';
import * as P from '../engine/pcb.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// ===========================================================================
// SAHNE 1 — Yerleşim: Önce Yer, Sonra Yol
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Yerleşim: Önce Yer, Sonra Yol', 'İyi yerleşim yönlendirmenin yarısını çözer: konnektör kenarda, decoupling pin yanında, kristal saat pinine en yakın yerde.');
  const c = clock;

  // Sol: kart üzerinde bileşenler
  const bx = 60, by = 200, bw = 900, bh = 490;
  P.board(ctx, bx, by, bw, bh, { color: a, fill: '#091b13', r: 20, lw: 2 });
  P.miniGrid(ctx, bx + 26, by + 26, bw - 52, bh - 52, { step: 28, color: 'rgba(163,230,53,0.07)' });
  const settle = ep(u, 0.04, 0.46);
  const parts = [
    { id: 'J1', name: 'USB-C', w: 72, h: 104, fx: 112, fy: 440, sx: 250, sy: 260, col: b, kind: 'conn' },
    { id: 'U1', name: 'MCU', w: 150, h: 150, fx: 480, fy: 420, sx: 560, sy: 520, col: a, kind: 'ic' },
    { id: 'Y1', name: '8 MHz', w: 58, h: 34, fx: 480, fy: 286, sx: 760, sy: 300, col: '#fbbf24', kind: 'xtal' },
    { id: 'C1', name: '100 nF', w: 30, h: 16, fx: 590, fy: 360, sx: 330, sy: 580, col: '#f6d36b', kind: 'cap' },
    { id: 'C2', name: '100 nF', w: 30, h: 16, fx: 590, fy: 386, sx: 700, sy: 560, col: '#f6d36b', kind: 'cap' },
    { id: 'C3', name: '100 nF', w: 30, h: 16, fx: 590, fy: 412, sx: 820, sy: 420, col: '#f6d36b', kind: 'cap' },
    { id: 'U2', name: 'LDO', w: 74, h: 48, fx: 300, fy: 610, sx: 250, sy: 520, col: '#fb7185', kind: 'ic' },
    { id: 'U3', name: 'SENSÖR', w: 88, h: 66, fx: 800, fy: 590, sx: 480, sy: 260, col: '#a78bfa', kind: 'ic' },
    { id: 'J2', name: 'SWD', w: 52, h: 44, fx: 846, fy: 286, sx: 820, sy: 520, col: b, kind: 'conn' },
  ];
  const posOf = (p) => {
    const k = ease.inOutCubic(clamp(settle * 1.15 - (p.fx % 7) * 0.012, 0, 1));
    return [lerp(p.sx, p.fx, k), lerp(p.sy, p.fy, k)];
  };
  // ratsnest (yerleşim oturunca kısalır)
  const links = [['J1', 'U1'], ['U1', 'C1'], ['U1', 'C2'], ['U1', 'C3'], ['U1', 'Y1'], ['U2', 'U1'], ['U1', 'U3'], ['U1', 'J2'], ['J1', 'U2']];
  const byId = Object.fromEntries(parts.map((p) => [p.id, p]));
  links.forEach(([a1, b1], i) => {
    const p1 = posOf(byId[a1]), p2 = posOf(byId[b1]);
    const highlight = i % 3 === 0;
    D.line(ctx, p1[0], p1[1], p2[0], p2[1], { color: withAlpha(highlight ? b : '#f6d36b', 0.22 + 0.22 * (1 - settle)), lw: highlight ? 1.8 : 1.2, dash: [5, 6] });
    if (highlight) P.flowAlong(ctx, [p1, p2], c, { count: 1, speed: 0.5, color: b, size: 3, offset: i * 0.17, sizeEnds: false });
  });
  // bileşenler
  parts.forEach((p) => {
    const [x, y] = posOf(p);
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 6;
    D.roundRect(ctx, x - p.w / 2, y - p.h / 2, p.w, p.h, p.kind === 'conn' ? 8 : 10);
    ctx.fillStyle = p.kind === 'cap' ? '#c9b48c' : '#08101b'; ctx.fill();
    ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
    ctx.strokeStyle = withAlpha(p.col, 0.75); ctx.lineWidth = 1.8; ctx.stroke();
    ctx.restore();
    if (p.kind === 'cap') {
      ctx.fillStyle = '#f6d36b'; ctx.fillRect(x - p.w / 2, y - p.h / 2, p.w * 0.24, p.h); ctx.fillRect(x + p.w / 2 - p.w * 0.24, y - p.h / 2, p.w * 0.24, p.h);
      ctx.fillStyle = '#1a2230'; ctx.fillRect(x - p.w * 0.22, y - p.h / 2 + 1, p.w * 0.44, p.h - 2);
    } else if (p.kind === 'ic') {
      // pinler
      ctx.fillStyle = withAlpha('#f6d36b', 0.8);
      for (let k = 0; k < 5; k++) {
        const py = y - p.h / 2 + 10 + k * ((p.h - 20) / 4);
        ctx.fillRect(x - p.w / 2 - 5, py - 1.3, 5, 2.6); ctx.fillRect(x + p.w / 2, py - 1.3, 5, 2.6);
      }
      D.text(ctx, p.name, x, y + 4, { size: p.w > 80 ? 13 : 11, family: 'mono', weight: 700, color: p.col, align: 'center' });
      D.text(ctx, p.id, x, y + 22, { size: 9.5, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'center' });
    } else if (p.kind === 'conn') {
      D.text(ctx, p.name, x, y - 4, { size: 10.5, family: 'mono', weight: 700, color: p.col, align: 'center' });
      D.text(ctx, p.id, x, y + 12, { size: 9.5, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'center' });
    } else {
      D.text(ctx, p.name, x, y + 4, { size: 10, family: 'mono', weight: 700, color: p.col, align: 'center' });
      D.text(ctx, p.id, x, y + 22, { size: 9.5, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'center' });
    }
    // yerleştirme hedefi halkası
    if (settle > 0.92) {
      const pl = 0.5 + 0.5 * Math.sin(c * 2 + p.fx * 0.03);
      if (p.id === 'U1' || p.id === 'Y1') D.roundRect(ctx, x - p.w / 2 - 8, y - p.h / 2 - 8, p.w + 16, p.h + 16, 14), ctx.strokeStyle = withAlpha(p.col, 0.16 + 0.2 * pl), ctx.lineWidth = 1.4, ctx.setLineDash([4, 5]), ctx.stroke();
    }
  });
  // bölge etiketleri
  D.tag(ctx, 96, 240, 'KONNEKTÖRLER KENARDA', { color: '#06101a', bg: b, size: 9.6, weight: 700, padX: 8, padY: 4, upper: true, ls: 0.5, alpha: settle });
  D.tag(ctx, 500, 640, 'DECOUPLING PİN YANINDA', { color: '#1a1204', bg: '#f6d36b', size: 9.6, weight: 700, padX: 8, padY: 4, upper: true, ls: 0.5, alpha: settle });
  D.tag(ctx, 690, 240, 'ANALOG / SENSÖR AYRI', { color: '#ede9fe', bg: 'rgba(167,139,250,0.2)', border: 'rgba(167,139,250,0.45)', size: 9.6, weight: 700, padX: 8, padY: 4, upper: true, ls: 0.5, alpha: settle });
  // ratsnest uzunluk göstergesi
  const len0 = 1180, lenNow = Math.round(lerp(len0, 342, settle));
  D.text(ctx, `ratsnest toplam: ${lenNow} mm`, bx + 24, 668, { size: 11.5, family: 'mono', weight: 600, color: settle > 0.8 ? a : '#f6d36b' });

  // Sağ: yerleşim ilkeleri
  D.panel(ctx, 984, 200, 556, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'YERLEŞİM SIRASI', 1006, 236, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const rules = [
    ['01', 'Mekanik çerçeve', 'Kart kenarı, montaj delikleri, konnektör ve anten keepout alanları ilk çizilir.', '#94a3b8'],
    ['02', 'Güç girişi ve regülatörler', 'Besledikleri yüklerin yakınına; geniş bakır alan ve termal via için yer bırakılır.', '#fb7185'],
    ['03', 'Merkezî yongalar', 'MCU/FPGA merkeze; decoupling kondansatörleri güç pinlerinin hemen yanına.', a],
    ['04', 'Saat ve hassas analog', 'Kristal saat pinine en yakın; analog bölge dijitalden ayrılır.', '#fbbf24'],
  ];
  rules.forEach(([no, ttl, d, col], i) => {
    const y = 260 + i * 94;
    const ap = ep(u, 0.06 + i * 0.07, 0.24 + i * 0.07);
    D.panel(ctx, 1006, y, 512, 82, { fill: D.mix('#08101c', col, 0.06), stroke: withAlpha(col, 0.3), r: 13, alpha: 0.3 + 0.7 * ap });
    D.text(ctx, no, 1024, y + 34, { size: 17, family: 'display', weight: 600, color: col, alpha: 0.3 + 0.7 * ap });
    D.text(ctx, ttl, 1062, y + 28, { size: 14, family: 'body', weight: 700, color: '#f5f9fe', alpha: 0.3 + 0.7 * ap });
    D.paragraph(ctx, d, 1062, y + 50, 440, { size: 11.4, color: 'rgba(218,232,248,0.72)', lh: 1.4, maxLines: 2, alpha: 0.3 + 0.65 * ap });
  });
  D.panel(ctx, 1006, 640, 512, 32, { fill: 'rgba(163,230,53,0.07)', stroke: 'rgba(163,230,53,0.24)', r: 9 });
  D.text(ctx, 'Yerleşim oturunca yönlendirme kısa ve doğal tamamlanır.', 1262, 660, { size: 11.4, family: 'mono', weight: 600, color: a, align: 'center' });
}

// ===========================================================================
// SAHNE 2 — Katman Ataması ve Yönlendirme
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Katman Ataması ve Yönlendirme', 'Üst katman yatay, alt katman dikey; önce güç ve saat, sonra diferansiyel çiftler, en son yavaş sinyaller çizilir.');
  const c = clock;

  // Sol: üst katman ve alt katman görünümü
  const drawLayerView = (x, y, w, h, kind) => {
    const isTop = kind === 'top';
    const col = isTop ? a : b;
    D.panel(ctx, x, y, w, h, { fill: isTop ? 'rgba(10,28,18,0.86)' : 'rgba(8,22,34,0.86)', stroke: withAlpha(col, 0.35), r: 16 });
    D.tag(ctx, x + 18, y + 26, isTop ? 'L1 · ÜST KATMAN — YATAY AĞIRLIKLI' : 'L4 · ALT KATMAN — DİKEY AĞIRLIKLI', { color: isTop ? '#07120a' : '#06101a', bg: col, size: 10, weight: 700, padX: 8, padY: 4.5, upper: true, ls: 0.5 });
    const gx = x + 26, gy = y + 52, gw = w - 52, gh = h - 76;
    // yönlendirme çizgileri: üst yatay, alt dikey
    const paths = isTop ? [
      [[gx + 10, gy + 40], [gx + gw * 0.38, gy + 40], [gx + gw * 0.46, gy + 78], [gx + gw * 0.9, gy + 78]],
      [[gx + 10, gy + 110], [gx + gw * 0.25, gy + 110], [gx + gw * 0.33, gy + 148], [gx + gw * 0.86, gy + 148]],
      [[gx + 60, gy + 180], [gx + gw * 0.7, gy + 180], [gx + gw * 0.78, gy + 212], [gx + gw * 0.92, gy + 212]],
    ] : [
      [[gx + 50, gy + 10], [gx + 50, gy + gh * 0.42], [gx + 84, gy + gh * 0.52], [gx + 84, gy + gh * 0.9]],
      [[gx + 170, gy + 10], [gx + 170, gy + gh * 0.3], [gx + 204, gy + gh * 0.4], [gx + 204, gy + gh * 0.88]],
      [[gx + 300, gy + 10], [gx + 300, gy + gh * 0.55], [gx + 334, gy + gh * 0.65], [gx + 334, gy + gh * 0.92]],
    ];
    return { paths, gx, gy, gw, gh, col };
  };
  const top = drawLayerView(60, 200, 450, 300, 'top');
  const bot = drawLayerView(520, 200, 450, 300, 'bot');
  const rp = ep(u, 0.05, 0.42);
  const drawPaths = (view, speedBase, seed) => {
    view.paths.forEach((pts, i) => {
      const pr = clamp(rp * 1.4 - i * 0.14, 0, 1);
      P.strokePolyline(ctx, pts, { color: withAlpha(view.col, 0.25), lw: 10, progress: pr });
      P.strokePolyline(ctx, pts, { color: view.col, lw: 3, glow: 8, progress: pr });
      if (pr >= 1) P.flowAlong(ctx, pts, c, { count: 2, speed: speedBase + i * 0.02, color: '#ffffff', size: 3.2, offset: i * 0.21 + seed });
    });
    // via noktaları
    for (let i = 0; i < 4; i++) {
      const vx = view.gx + 40 + i * 84, vy = view.gy + view.gh - 22;
      P.via(ctx, vx, vy, { r: 6.5, t: c + i, color: '#f6d36b', alpha: rp });
    }
  };
  drawPaths(top, 0.3, 0);
  drawPaths(bot, 0.26, 0.2);
  // direksiyon okları
  D.text(ctx, '→ yatay', 300, 484, { size: 10, family: 'mono', color: withAlpha(a, 0.8), align: 'center' });
  D.text(ctx, '↑ ↓ dikey', 780, 484, { size: 10, family: 'mono', color: withAlpha(b, 0.8), align: 'center' });

  // Sol alt: katman yığını özeti
  D.panel(ctx, 60, 520, 910, 170, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
  D.text(ctx, '4 KATMANLI ATAMA — HER SİNYALİN BİR REFERANSI VAR', 84, 552, { size: 11, family: 'mono', weight: 600, color: a, ls: 0.8 });
  const rows = [
    ['L1', 'Üst sinyal', 'yatay ağırlıklı · mikroşerit → L2 referansı', a],
    ['L2', 'GND düzlemi', 'kesintisiz dönüş akımı · ekranlama', b],
    ['L3', 'Güç düzlemi', '3V3 / 1V2 bölgeleri · decoupling dönüşü', '#fbbf24'],
    ['L4', 'Alt sinyal', 'dikey ağırlıklı · mikroşerit → L3 referansı', b],
  ];
  rows.forEach(([n, nm, d, col], i) => {
    const y = 584 + i * 26;
    D.text(ctx, n, 86, y, { size: 11.5, family: 'mono', weight: 700, color: col });
    D.text(ctx, nm, 122, y, { size: 11.5, family: 'body', weight: 700, color: '#f5f9fe' });
    D.text(ctx, d, 250, y, { size: 11.2, family: 'body', color: 'rgba(214,228,246,0.68)' });
  });

  // Sağ: yönlendirme sırası
  D.panel(ctx, 994, 200, 546, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'YÖNLENDİRME SIRASI', 1018, 236, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const order = [
    ['1', 'Güç hatları', 'Geniş bakır, kısa ve doğrudan; via sayısı fazla.', '#fb7185'],
    ['2', 'Saat sinyalleri', 'Kısa, korumalı, altında toprak düzlemi; terminasyon planlı.', '#fbbf24'],
    ['3', 'Diferansiyel çiftler', 'Birlikte, simetrik, referans değiştirmeden; dönüş viası yanında.', '#a78bfa'],
    ['4', 'Yavaş / kontrol hatları', 'En son ve en esnek; boşluklara serbestçe yürütülür.', a],
  ];
  order.forEach(([no, ttl, d, col], i) => {
    const y = 260 + i * 84;
    const ap = ep(u, 0.08 + i * 0.07, 0.26 + i * 0.07);
    const active = Math.floor((c * 0.4) % 4) === i;
    D.panel(ctx, 1018, y, 498, 72, { fill: D.mix('#08101c', col, active ? 0.12 : 0.05), stroke: withAlpha(col, active ? 0.6 : 0.28), r: 12, alpha: 0.3 + 0.7 * ap });
    D.circle(ctx, 1044, y + 36, 14, { fill: withAlpha(col, 0.18), stroke: withAlpha(col, 0.65), lw: 1.4, alpha: 0.3 + 0.7 * ap });
    D.text(ctx, no, 1044, y + 41, { size: 12.5, family: 'mono', weight: 700, color: col, align: 'center', alpha: 0.3 + 0.7 * ap });
    D.text(ctx, ttl, 1070, y + 30, { size: 13.5, family: 'body', weight: 700, color: '#f5f9fe', alpha: 0.3 + 0.7 * ap });
    D.text(ctx, d, 1070, y + 52, { size: 11.2, family: 'body', color: 'rgba(218,232,248,0.72)', alpha: 0.3 + 0.7 * ap, maxWidth: 432 });
  });
  D.panel(ctx, 1018, 604, 498, 64, { fill: 'rgba(5,10,18,0.66)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
  D.text(ctx, '45° dönüş kuralı', 1036, 630, { size: 11.5, family: 'mono', weight: 700, color: a });
  D.text(ctx, '90° keskin köşe = gereksiz kapasitans + asit tuzağı riski', 1036, 652, { size: 11.2, family: 'body', color: 'rgba(218,232,248,0.74)' });
}

// ===========================================================================
// SAHNE 3 — Net Sınıfları ve Tasarım Kuralları
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Net Sınıfları ve Tasarım Kuralları', 'Her netin kendi kuralı vardır: güç geniş bakır, yüksek hız 50 Ω, diferansiyel çift hedef empedans ve eşleme; kural motoru hepsini denetler.');
  const c = clock;

  // Sol üst: net sınıfı tablosu
  D.panel(ctx, 60, 200, 900, 260, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, 'NET SINIFLARI — KURAL TABLOSU', { color: '#06101a', bg: b, size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.7 });
  const cols = [84, 250, 400, 500, 610, 730, 860];
  ['Sınıf', 'İz (mm)', 'Boşluk', 'Via', 'Empedans', 'Kural'].forEach((h, i) => D.text(ctx, h, cols[i], 274, { size: 10.3, family: 'mono', weight: 600, color: 'rgba(206,224,244,0.52)', ls: 0.6 }));
  D.line(ctx, 84, 284, 936, 284, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  const classes = [
    ['GÜÇ (PWR)', '0,80', '0,20', '0,60 / 0,30', '—', 'geniş · çok via', '#fb7185'],
    ['YÜKSEK HIZ', '0,335', '0,15', '0,30 / 0,15', '50 Ω ± %10', 'kuplonla TDR', '#fbbf24'],
    ['DİF. ÇİFT (USB)', '0,25', '0,15', '0,30 / 0,15', '90 Ω ± %10', 's = 0,15 · eşleme', '#a78bfa'],
    ['YAVAŞ / GPIO', '0,15', '0,15', '0,30 / 0,15', '—', 'min üretim', a],
  ];
  classes.forEach((row, i) => {
    const y = 316 + i * 34;
    const ap = ep(u, 0.06 + i * 0.07, 0.24 + i * 0.07);
    const hi = Math.floor((c * 0.5) % 4) === i;
    ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * ap;
    if (hi) { D.roundRect(ctx, 76, y - 19, 868, 30, 7); ctx.fillStyle = withAlpha(row[6], 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(row[6], 0.35); ctx.lineWidth = 1; ctx.stroke(); }
    D.circle(ctx, cols[0] + 4, y - 4, 4, { fill: row[6] });
    D.text(ctx, row[0], cols[0] + 14, y, { size: 11.2, family: 'mono', weight: 700, color: row[6] });
    ['1', '2', '3', '4', '5'].forEach((ci, k) => D.text(ctx, row[+ci], cols[+ci], y, { size: 11.2, family: 'mono', weight: 500, color: k === 4 ? '#f4f8fd' : 'rgba(222,234,248,0.8)' }));
    ctx.restore();
  });
  D.text(ctx, 'Kural tabanı üreticinin yetenek dosyasından gelir: min iz 0,15 mm · min boşluk 0,15 mm · min via 0,30/0,15 mm.', 84, 442, { size: 11, family: 'mono', color: 'rgba(206,224,244,0.58)' });

  // Sol alt: canlı iz genişliği karşılaştırması
  D.panel(ctx, 60, 476, 900, 214, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
  D.text(ctx, 'AYNI KURAL MOTORU, FARKLI GENİŞLİKLER', 84, 506, { size: 11, family: 'mono', weight: 600, color: a, ls: 0.8 });
  const lanes = [
    { name: 'GÜÇ 0,80 mm', w: 26, col: '#fb7185', y: 536, cur: 3.0 },
    { name: 'HS 0,335 mm', w: 12, col: '#fbbf24', y: 578, cur: 1.4 },
    { name: 'DİF 0,15 mm boşluk', w: 8, col: '#a78bfa', y: 614, cur: 1.1, pair: true },
    { name: 'GPIO 0,15 mm', w: 5, col: a, y: 652, cur: 0.6 },
  ];
  lanes.forEach((ln, i) => {
    const x0 = 100, x1 = 640;
    D.text(ctx, ln.name, 84, ln.y - 16, { size: 10.2, family: 'mono', weight: 600, color: ln.col });
    if (ln.pair) {
      D.line(ctx, x0, ln.y, x1, ln.y - 4, { color: ln.col, lw: ln.w });
      D.line(ctx, x0, ln.y + 14, x1, ln.y + 10, { color: ln.col, lw: ln.w });
      P.flowAlong(ctx, [[x0, ln.y], [x1, ln.y - 4]], c, { count: 3, speed: 0.22, color: '#fff', size: 2.8 });
      P.flowAlong(ctx, [[x1, ln.y + 10], [x0, ln.y + 14]], c, { count: 3, speed: 0.22, color: '#fff', size: 2.8 });
    } else {
      D.line(ctx, x0, ln.y, x1, ln.y, { color: withAlpha(ln.col, 0.22), lw: ln.w + 6 });
      D.line(ctx, x0, ln.y, x1, ln.y, { color: ln.col, lw: ln.w });
      P.flowAlong(ctx, [[x0, ln.y], [x1, ln.y]], c, { count: Math.round(2 + ln.w / 8), speed: 0.2, color: '#fff', size: Math.max(2.2, ln.w / 5), tail: 2 });
    }
    // akım etiketi
    D.text(ctx, i === 0 ? '≈ 2,4 A @ ΔT 10 °C (1 oz dış iz)' : i === 1 ? '50 Ω ± %10' : i === 2 ? '90 Ω ± %10 · s 0,15' : 'min üretim: 0,15 mm', 890, ln.y + 4, { size: 10.5, family: 'mono', weight: 600, color: withAlpha(ln.col, 0.85), align: 'right' });
  });

  // Sağ: kural motoru denetimi
  D.panel(ctx, 984, 200, 556, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'KURAL MOTORU — CANLI DENETİM', 1006, 236, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1 });
  const checks = [
    ['Güç izi 0,80 mm ≥ 0,15', true, 'akım + düşük endüktans'],
    ['Via 0,30/0,15 mm ≥ min', true, '0,15 mm halka genişliği'],
    ['Diferansiyel boşluk 0,15 mm', true, 'üretici min boşluğunda'],
    ['Silkscreen ped üzerinde değil', true, 'montaj öncesi temiz'],
    ['Yarık üzerinden HS iz yok', true, 'referans düzlemi kesintisiz'],
    ['Test noktası eksik: TP3', false, '3V3 rayı ölçülemiyor'],
  ];
  checks.forEach(([k, ok, note], i) => {
    const y = 268 + i * 54;
    const ap = ep(u, 0.1 + i * 0.06, 0.28 + i * 0.06);
    const col = ok ? '#4ade80' : '#fb7185';
    D.panel(ctx, 1006, y, 512, 44, { fill: withAlpha(col, 0.07), stroke: withAlpha(col, 0.28), r: 10, alpha: 0.35 + 0.65 * ap });
    D.circle(ctx, 1030, y + 22, 10, { fill: withAlpha(col, 0.18), stroke: withAlpha(col, 0.65), lw: 1.4 });
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.beginPath();
    if (ok) { ctx.moveTo(1025, y + 22); ctx.lineTo(1029, y + 26); ctx.lineTo(1036, y + 18); } else { ctx.moveTo(1025, y + 17); ctx.lineTo(1035, y + 27); ctx.moveTo(1035, y + 17); ctx.lineTo(1025, y + 27); }
    ctx.stroke(); ctx.restore();
    D.text(ctx, k, 1050, y + 19, { size: 11.8, family: 'body', weight: 600, color: '#f4f8fd', alpha: 0.35 + 0.65 * ap });
    D.text(ctx, note, 1050, y + 35, { size: 10.2, family: 'mono', color: withAlpha(col, 0.8), alpha: 0.35 + 0.65 * ap });
  });
  // kural özeti
  D.panel(ctx, 1006, 604, 512, 64, { fill: 'rgba(5,10,18,0.66)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
  D.text(ctx, 'Kural seti baştan doğruysa her hamle anında denetlenir;', 1024, 630, { size: 11.4, family: 'body', color: 'rgba(218,232,248,0.76)' });
  D.text(ctx, 'sürpriz DRC hataları yönlendirme sonunda değil, o anda yakalanır.', 1024, 650, { size: 11.4, family: 'body', color: 'rgba(218,232,248,0.76)' });
}

// ===========================================================================
// SAHNE 4 — Uzunluk Ayarı ve Eşleme
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Uzunluk Ayarı ve Eşleme', 'DDR ve paralel yollarda bitler aynı saatle örneklenir: kısa izler meander ile uzatılır, skew raporu son sözü söyler.');
  const c = clock;

  // Sol: 4 hatlı veri yolu + saat
  D.panel(ctx, 60, 200, 940, 490, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, 'PARALEL VERİ YOLU — UZUNLUK AYARI', { color: '#06101a', bg: b, size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.7 });
  const tune = ep(u, 0.06, 0.52);
  const lanes = [
    { name: 'DQ0', base: 78, col: '#a3e635', y: 288, need: 22 },
    { name: 'DQ1', base: 96, col: '#5ad7e8', y: 350, need: 4 },
    { name: 'DQ2', base: 74, col: '#fbbf24', y: 412, need: 26 },
    { name: 'DQ3', base: 92, col: '#a78bfa', y: 474, need: 8 },
  ];
  const x0 = 132, x1 = 880;
  lanes.forEach((ln, li) => {
    const target = 100;
    const cur = lerp(ln.base, target, tune * (0.75 + 0.1 * li));
    // meander miktarı: hedefe kalan farka orantılı
    const extra = cur - ln.base;
    const ampMax = 26;
    const waves = Math.max(0, Math.round(extra / 5));
    const pts = [[x0, ln.y]];
    const startM = x0 + 120, endM = startM + Math.min(330, extra * 12);
    pts.push([startM, ln.y]);
    const turns = Math.max(1, Math.round(waves / 2));
    for (let k = 0; k < turns && extra > 1.5; k++) {
      const bx = startM + k * ((endM - startM) / Math.max(1, turns));
      const amp = ampMax * clamp(extra / 20, 0.25, 1);
      pts.push([bx + 6, ln.y - amp], [bx + 24, ln.y - amp], [bx + 24, ln.y], [bx + 44, ln.y]);
    }
    pts.push([x1, ln.y]);
    P.strokePolyline(ctx, pts, { color: withAlpha(ln.col, 0.22), lw: 12 });
    P.strokePolyline(ctx, pts, { color: ln.col, lw: 3, glow: 8 });
    P.flowAlong(ctx, pts, c, { count: 3, speed: 0.26, color: '#ffffff', size: 3.4, offset: li * 0.13 });
    D.text(ctx, ln.name, 100, ln.y + 4, { size: 12, family: 'mono', weight: 700, color: ln.col, align: 'right' });
    D.text(ctx, `${cur.toFixed(1).replace('.', ',')} mm`, x1 + 12, ln.y + 4, { size: 11.5, family: 'mono', weight: 600, color: ln.col });
  });
  // saat hattı (referans)
  D.line(ctx, x0 - 30, 550, x1 + 30, 550, { color: withAlpha('#ffffff', 0.35), lw: 3, dash: [10, 6] });
  D.text(ctx, 'DQS / CLK · referans 100,0 mm', x0 - 30, 574, { size: 11, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.72)' });
  P.flowAlong(ctx, [[x0 - 30, 550], [x1 + 30, 550]], c, { count: 4, speed: 0.28, color: '#fff', size: 3.2 });
  // hedef çizgisi
  D.line(ctx, x1, 268, x1, 590, { color: withAlpha(a, 0.55), lw: 1.4, dash: [5, 5] });
  D.text(ctx, 'hedef 100 mm', x1, 604, { size: 10.5, family: 'mono', weight: 600, color: a, align: 'center' });

  // Sağ: skew raporu + formül
  D.panel(ctx, 1024, 200, 516, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'SKEW RAPORU', 1048, 236, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  // formül
  D.panel(ctx, 1048, 252, 468, 62, { fill: 'rgba(5,10,18,0.66)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
  D.text(ctx, 'Δt = ΔL · t_pd  →  ΔL 5 mm × 6,7 ps/mm ≈ 33,5 ps', 1066, 290, { size: 12.6, family: 'mono', weight: 600, color: '#f5f9fe' });
  // her hat için skew bar
  const pd = 6.7;
  lanes.forEach((ln, i) => {
    const y = 344 + i * 62;
    const cur = lerp(ln.base, 100, tune * (0.75 + 0.1 * i));
    const skew = Math.abs(100 - cur) * pd;
    const col = skew < 12 ? '#4ade80' : skew < 45 ? '#fbbf24' : '#fb7185';
    const ap = ep(u, 0.1 + i * 0.06, 0.28 + i * 0.06);
    D.text(ctx, ln.name, 1048, y + 4, { size: 12, family: 'mono', weight: 700, color: ln.col, alpha: 0.35 + 0.65 * ap });
    D.text(ctx, `${cur.toFixed(1).replace('.', ',')} mm`, 1126, y + 4, { size: 11.2, family: 'mono', color: 'rgba(214,228,246,0.65)', alpha: 0.35 + 0.65 * ap });
    D.roundRect(ctx, 1210, y - 8, 190, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    const w = clamp(skew / 120, 0.02, 1) * 190;
    ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 8; D.roundRect(ctx, 1210, y - 8, w, 12, 6); ctx.fillStyle = withAlpha(col, 0.9); ctx.fill(); ctx.restore();
    D.text(ctx, `${skew.toFixed(1).replace('.', ',')} ps`, 1518, y + 4, { size: 12, family: 'mono', weight: 700, color: col, align: 'right', alpha: 0.35 + 0.65 * ap });
    D.line(ctx, 1048, y + 22, 1518, y + 22, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });
  // bütçe sonucu
  const maxSkew = Math.max(...lanes.map((ln, i) => Math.abs(100 - lerp(ln.base, 100, tune * (0.75 + 0.1 * i))) * pd));
  const pass = maxSkew < 15;
  D.panel(ctx, 1048, 604, 468, 64, { fill: pass ? 'rgba(74,222,128,0.08)' : 'rgba(251,191,36,0.08)', stroke: pass ? 'rgba(74,222,128,0.36)' : 'rgba(251,191,36,0.36)', r: 12 });
  D.text(ctx, pass ? '✓  BÜTÇE İÇİNDE' : '◷  AYAR SÜRÜYOR', 1066, 630, { size: 11.5, family: 'mono', weight: 700, color: pass ? '#4ade80' : '#fbbf24', ls: 0.8 });
  D.text(ctx, `en büyük skew: ${maxSkew.toFixed(1).replace('.', ',')} ps  ·  hedef < 15 ps`, 1066, 652, { size: 11.4, family: 'mono', color: 'rgba(222,234,248,0.8)' });
}

export function renderCh07(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
