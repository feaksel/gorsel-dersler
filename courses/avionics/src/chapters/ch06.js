// Bölüm 06 — Harness: Demetten Sisteme (4 sahne)
import * as D from '../engine/draw.js';
import * as K from '../engine/kit.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

function partial(pts, f) {
  const L = K.polyLen(pts), target = clamp(f, 0, 1) * L;
  const out = [pts[0]]; let acc = 0;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (acc + d <= target) { out.push(b); acc += d; }
    else { const t = d > 0 ? (target - acc) / d : 0; out.push([lerp(a[0], b[0], t), lerp(a[1], b[1], t)]); break; }
  }
  return out.length > 1 ? out : [pts[0], pts[0]];
}

function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Şemadan Formboard’a', 'Harness rastgele bir demet değildir: şema, kablo listesi ve formboard üzerinde gerçek boyutlu güzergâh. Her telin kimliği, boyu ve hedefi baştan bellidir.');
  // SOL: şema
  D.panel(ctx, 78, 204, 444, 392, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'ŞEMA · MANTIKSAL BAĞLANTI', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  K.chip(ctx, 110, 288, 142, 62, 'LRU-A', 'AVİYONİK', { color: b, active: 0.7 });
  K.chip(ctx, 110, 470, 142, 62, 'LRU-B', 'AVİYONİK', { color: b, active: 0.7 });
  K.chip(ctx, 370, 380, 126, 62, 'SENSÖR', 'GİRİŞ', { color: a, active: 0.7 });
  // bağlantılar
  K.wire(ctx, [[252, 318], [320, 318], [320, 400], [370, 400]], { color: '#5ad7e8', w: 3, label: '' });
  K.wire(ctx, [[252, 500], [312, 500], [312, 420], [370, 420]], { color: '#f472b6', w: 3 });
  K.wire(ctx, [[252, 340], [280, 340], [280, 480], [252, 480]], { color: '#facc15', w: 2.5, dash: [5, 5] });
  [[[252, 318], [320, 318], [320, 400], [370, 400]], [[252, 500], [312, 500], [312, 420], [370, 420]]].forEach((pts, k) => K.pulseDot(ctx, pts, mod(t * 0.4 + k * 0.5, 1), k ? '#f472b6' : b, { r: 4, glow: 12 }));
  D.text(ctx, 'Sinyal adı · pim · kesit', 300, 570, { size: 11.5, color: 'rgba(210,226,247,0.65)', align: 'center' });
  D.text(ctx, 'şema neyi, nereye bağlar?', 102, 570, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.45)' });

  // SAĞ: formboard
  D.panel(ctx, 548, 204, 974, 392, { r: 22, fill: 'rgba(10,17,29,0.86)', stroke: 'rgba(255,255,255,0.09)' });
  D.text(ctx, 'FORMBOARD · FİZİKSEL GÜZERGÂH', 572, 236, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.2 });
  // tahta noktaları
  ctx.save(); ctx.fillStyle = 'rgba(210,228,250,0.14)';
  for (let x = 578; x <= 1500; x += 32) for (let y = 258; y <= 578; y += 32) { ctx.beginPath(); ctx.arc(x, y, 1.1, 0, TAU); ctx.fill(); }
  ctx.restore();
  // konnektör ayak izleri
  const foot = [
    { x: 610, y: 288, l: 'P1 · 17-26', n: 26, c: b }, { x: 1390, y: 288, l: 'P2 · 17-26', n: 26, c: b },
    { x: 610, y: 528, l: 'P3 · 15-15', n: 15, c: a }, { x: 1390, y: 528, l: 'P4 · 15-15', n: 15, c: a },
  ];
  foot.forEach((f) => {
    D.roundRect(ctx, f.x - 56, f.y - 30, 112, 60, 10); ctx.fillStyle = 'rgba(12,20,35,0.92)'; ctx.fill(); ctx.strokeStyle = withAlpha(f.c, 0.72); ctx.lineWidth = 2; ctx.stroke();
    for (let i = 0; i < 10; i++) D.circle(ctx, f.x - 42 + (i % 5) * 21, f.y - 10 + Math.floor(i / 5) * 20, 4, { fill: f.c });
    D.text(ctx, f.l, f.x, f.y + 48, { size: 10.3, family: 'mono', weight: 600, color: withAlpha(f.c, 0.85), align: 'center' });
  });
  // kablo güzergâhları
  const wh = [
    { pts: [[666, 288], [900, 268], [1100, 268], [1334, 288]], c: b, w: 5 },
    { pts: [[666, 528], [900, 552], [1140, 552], [1334, 528]], c: a, w: 5 },
    { pts: [[640, 318], [680, 400], [880, 410], [1100, 404], [1380, 318]], c: '#f472b6', w: 4 },
    { pts: [[640, 498], [700, 440], [900, 456], [1120, 448], [1380, 498]], c: '#6ee7a8', w: 4 },
    { pts: [[640, 308], [820, 320], [920, 380], [1010, 420], [1010, 470], [900, 520], [690, 512]], c: '#c084fc', w: 4 },
  ];
  const progU = ep(u, 0.12, 0.64);
  wh.forEach((wr, i) => {
    const pp = partial(wr.pts, clamp(progU * 1.15 - i * 0.03, 0, 1));
    if (pp.length > 1) {
      K.wire(ctx, pp, { color: withAlpha(wr.c, 0.24), w: wr.w + 8 });
      K.wire(ctx, pp, { color: wr.c, w: wr.w, glow: 6 });
    }
  });
  // dal noktası
  D.circle(ctx, 1010, 438, 13, { fill: '#0a1322', stroke: a, lw: 2.2 });
  D.circle(ctx, 1010, 438, 4.5, { fill: a });
  D.line(ctx, 1010, 438, 1048, 474, { color: withAlpha(a, 0.6), lw: 1.2, dash: [3, 4] });
  D.tag(ctx, 1054, 478, 'DAL NOKTASI (BREAKOUT)', { color: a, bg: 'rgba(8,13,24,0.92)', border: withAlpha(a, 0.3), size: 9.8 });
  // yaylar / ölçü
  D.text(ctx, '28 V GÜÇ', 980, 250, { size: 9.2, family: 'mono', weight: 600, color: b, align: 'center' });
  D.text(ctx, 'SENSÖR HATTI', 1000, 572, { size: 9.2, family: 'mono', weight: 600, color: a, align: 'center' });
  // formboard etiketi
  D.tag(ctx, 1460, 250, 'ÖLÇEK 1:1', { color: '#07101b', bg: a, size: 9.6, weight: 700 });
  // parlayan kalem
  const cur = clamp(progU, 0, 1);
  D.glowDot(ctx, 1486, 236, 4, a, 15, 0.6 + 0.4 * Math.sin(t * 6));

  // ALT: kablo listesi
  D.panel(ctx, 78, 608, 1444, 124, { r: 18, fill: 'rgba(8,14,26,0.8)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'KABLO LİSTESİ (FROM-TO) · ÖRNEK SATIRLAR', 102, 630, { size: 10.2, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const rows = [
    ['W101', 'P1-1', 'P2-14', '28V_PWR_A', '16 AWG', 'BEYAZ', '2,45 m'],
    ['W102', 'P1-2', 'P2-26', '28V_RTN_A', '16 AWG', 'MAVİ', '2,45 m'],
    ['W110', 'P3-4', 'P2-7', 'SENS_TEMP+', '22 AWG', 'SARI', '1,90 m'],
    ['W111', 'P3-5', 'P2-8', 'SENS_TEMP−', '22 AWG', 'TURUNCU', '1,90 m'],
    ['W120', 'P1-9', 'P4-3', 'ARINC429_A', '24 AWG', 'EKRANLI ÇİFT', '2,80 m'],
  ];
  const cols = [104, 196, 292, 424, 636, 892, 1360];
  ['TEL', 'KAYNAK', 'HEDEF', 'SİNYAL', 'KABLO / KESİT', 'RENK', 'BOY'].forEach((h, i) => D.text(ctx, h, cols[i], 650, { size: 8.8, family: 'mono', weight: 700, color: a, ls: 0.7 }));
  D.line(ctx, 102, 656, 1498, 656, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  rows.forEach((r, ri) => {
    const ap = ep(u, 0.42 + ri * 0.05, 0.56 + ri * 0.05);
    r.forEach((c, ci) => D.text(ctx, c, cols[ci], 670 + ri * 13.8, { size: 9.6, family: 'mono', weight: ci === 0 ? 700 : 500, color: ci === 0 ? a : 'rgba(220,233,249,0.78)', alpha: ap }));
  });
}

function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Demet Çapı ve Doluluk', 'Demet çapı, tellerin dış çapları ve doluluk oranıyla tahmin edilir. Bükülme yarıçapı ise NASA-STD-8739.4’te içeriğe göre 3×, 6× veya 10×OD’dir.');
  // SOL: demet kesiti
  D.panel(ctx, 78, 204, 548, 508, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'DEMET KESİTİ · DOLULUK', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const cx = 330, cy = 424, R = 138;
  // dış kılıf
  D.circle(ctx, cx, cy, R, { fill: 'rgba(15,26,44,0.9)', stroke: withAlpha(a, 0.65), lw: 3 });
  D.circle(ctx, cx, cy, R - 10, { fill: 'rgba(6,11,20,0.8)', stroke: 'rgba(255,255,255,0.08)', lw: 1.2 });
  // teller (deterministik paket)
  const cols = ['#5ad7e8', '#f6b64e', '#f472b6', '#6ee7a8', '#c084fc', '#dfe9fa', '#e0a15e', '#fb7185'];
  const wires = [];
  const rings = [[0, 1, 21], [1, 7, 20], [2, 14, 20]];
  rings.forEach(([ri, n, rad]) => {
    const rr = ri === 0 ? 0 : ri === 1 ? 48 : 94;
    for (let i = 0; i < n; i++) { const ang = (i / n) * TAU + ri * 0.3; wires.push({ x: cx + Math.cos(ang) * rr, y: cy + Math.sin(ang) * rr, r: rad, c: cols[(i + ri * 3) % cols.length] }); }
  });
  wires.forEach((wr, i) => {
    const ap = ep(u, 0.04 + (i % 9) * 0.025, 0.16 + (i % 9) * 0.025);
    D.circle(ctx, wr.x, wr.y, wr.r, { fill: withAlpha(wr.c, 0.3), stroke: withAlpha(wr.c, 0.9), lw: 2, alpha: ap });
    D.circle(ctx, wr.x, wr.y, wr.r * 0.45, { fill: withAlpha(wr.c, 0.8), alpha: ap });
  });
  // ölçü çizgisi
  K.dimension(ctx, cx - R, cx + R, 336, 'D_demet', { color: a, size: 11, alpha: 0.3 + 0.7 * ep(u, 0.2, 0.34) });
  // istatistikler
  const stats = [
    ['D ≈ √(Σd_i² / f) + 2t', 'f ≈ 0,65–0,75 (kılıfsız)'],
    ['Örnek: 22 tel · 20–22 AWG', 'OD ≈ 12,4 mm'],
    ['Doluluk: ~%72', 'dengeli esneklik + koruma'],
    ['R_min = 6×OD = 74 mm', 'R_opt = 10×OD = 124 mm'],
  ];
  stats.forEach(([ti, su], i) => {
    const x = 102 + (i % 2) * 260, y = 604 + Math.floor(i / 2) * 46;
    D.text(ctx, ti, x, y, { size: 11.6, family: 'mono', weight: 700, color: i === 3 ? '#6ee7a8' : '#eef5ff' });
    D.text(ctx, su, x, y + 17, { size: 9.8, family: 'mono', color: 'rgba(206,224,246,0.52)' });
  });

  // SAĞ: bükülme yarıçapı
  D.panel(ctx, 650, 204, 872, 508, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'BÜKÜLME YARIÇAPI · NASA-STD-8739.4A TABLO 7-1', 674, 236, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.1 });
  // üç kavis karşılaştırması
  const demos = [
    { x: 744, r: 26, c: '#fb7185', l: 'ÇOK SIKI', s: 'R < minimum', bad: true },
    { x: 1018, r: 54, c: '#fbbf24', l: 'MİNİMUM', s: '3×OD (küçük tel, koaksiyelsiz)', bad: false },
    { x: 1316, r: 88, c: '#6ee7a8', l: 'OPTİMUM', s: '10×OD · hedef', bad: false },
  ];
  demos.forEach((d2, i) => {
    const ap = ep(u, 0.08 + i * 0.1, 0.22 + i * 0.1);
    ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * ap;
    // 90° kavis tüpü: merkez (x, y+r)
    const mx = d2.x, my = 410;
    ctx.strokeStyle = d2.c; ctx.lineWidth = 20; ctx.lineCap = 'butt'; ctx.shadowColor = d2.c; ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.arc(mx, my, d2.r, Math.PI, Math.PI * 1.5); ctx.stroke();
    ctx.shadowBlur = 0;
    // düz devamlar
    D.line(ctx, mx - d2.r, my, mx - d2.r, my - 28, { color: d2.c, lw: 20, cap: 'butt' });
    D.line(ctx, mx - d2.r, my, mx - d2.r - 28, my, { color: d2.c, lw: 20, cap: 'butt' });
    D.line(ctx, mx, my - d2.r, mx + 28, my - d2.r, { color: d2.c, lw: 20, cap: 'butt' });
    // yarıçap oku
    D.arrow(ctx, mx, my, mx - d2.r * 0.707, my - d2.r * 0.707, { color: '#f4f8fd', lw: 1.6, head: 6 });
    D.text(ctx, 'R', mx - 12, my - 12, { size: 11, family: 'mono', weight: 700, color: '#f4f8fd' });
    D.circle(ctx, mx, my, 3.5, { fill: d2.c });
    // etiket
    D.text(ctx, d2.l, d2.x + 12, 452, { size: 13, family: 'mono', weight: 700, color: d2.c, align: 'center' });
    D.text(ctx, d2.s, d2.x + 12, 470, { size: 10.2, family: 'mono', color: 'rgba(212,227,247,0.58)', align: 'center' });
    if (d2.bad) { D.circle(ctx, d2.x + 56, 322, 13, { fill: 'rgba(251,113,133,0.2)', stroke: '#fb7185', lw: 1.8 }); D.text(ctx, '✕', d2.x + 56, 327, { size: 13, weight: 800, color: '#fb7185', align: 'center' }); }
    else { D.circle(ctx, d2.x + 56, 322, 13, { fill: 'rgba(110,231,168,0.18)', stroke: '#6ee7a8', lw: 1.8 }); D.text(ctx, '✓', d2.x + 56, 327, { size: 13, weight: 800, color: '#6ee7a8', align: 'center' }); }
    ctx.restore();
  });
  // kurallar tablosu
  const rows = [
    ['Koaksiyel veya 8 AWG+ içeren harness', '10×OD', '6×OD', a],
    ['10 AWG ve daha ince, koaksiyelsiz', '10×OD', '3×OD', '#6ee7a8'],
    ['Poliimid (Kapton) yalıtımlı tel', '15×OD', '10×OD', '#f472b6'],
  ];
  D.text(ctx, 'TÜR', 676, 518, { size: 9.2, family: 'mono', weight: 700, color: 'rgba(206,224,246,0.55)', ls: 0.6 });
  D.text(ctx, 'OPTİMUM', 1300, 518, { size: 9.2, family: 'mono', weight: 700, color: 'rgba(206,224,246,0.55)', ls: 0.6 });
  D.text(ctx, 'MİNİMUM', 1428, 518, { size: 9.2, family: 'mono', weight: 700, color: 'rgba(206,224,246,0.55)', ls: 0.6 });
  D.line(ctx, 674, 528, 1498, 528, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  rows.forEach(([ti, opt, min, c], i) => {
    const y = 554 + i * 38;
    const ap = ep(u, 0.3 + i * 0.08, 0.44 + i * 0.08);
    D.circle(ctx, 680, y - 4, 4, { fill: c, alpha: ap });
    D.text(ctx, ti, 696, y, { size: 12.6, color: 'rgba(224,236,250,0.86)', alpha: ap });
    D.text(ctx, opt, 1320, y, { size: 13, family: 'mono', weight: 700, color: c, align: 'center', alpha: ap });
    D.text(ctx, min, 1452, y, { size: 13, family: 'mono', weight: 700, color: '#f4f8fd', align: 'center', alpha: ap });
  });
  D.text(ctx, 'OD = dış çap. Kurulu harnessın kalıcı bükülmeleri içindir; kablo üreticisinin daha sıkı sınırı varsa o esas alınır.', 676, 686, { size: 11, color: 'rgba(208,224,246,0.6)' });
  D.tag(ctx, 1484, 494, 'Kenet aralığı: titreşim bölgesine göre çizimde belirlenir (yaygın pratik 150–300 mm)', { color: 'rgba(222,236,252,0.8)', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', size: 9.5, align: 'right', alpha: ep(u, 0.5, 0.64) });
}

function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Ayırma, Kenetleme, Aşınma', 'Güç, sinyal, RF ve piroteknik hatlar ayrılır; demet yeterli sıklıkta ve yumuşak tamponla kenetlenir; keskin kenar, ısı ve sürtünme ayrıca korunur.');
  // SOL: güzergâh haritası
  D.panel(ctx, 78, 204, 1000, 508, { r: 22, fill: 'rgba(8,14,26,0.76)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'GÜZERGÂH · AYIRMA VE KORUMA', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  // yapı elemanları
  // sıcak kanal (üst)
  D.roundRect(ctx, 470, 306, 230, 34, 8); ctx.fillStyle = 'rgba(251,146,60,0.16)'; ctx.fill(); ctx.strokeStyle = 'rgba(251,146,60,0.6)'; ctx.lineWidth = 1.6; ctx.stroke();
  D.text(ctx, 'SICAK KANAL / MOTOR BÖLGESİ', 585, 328, { size: 9.6, family: 'mono', weight: 600, color: '#fdba74', align: 'center' });
  // yakıt hattı (alt)
  D.roundRect(ctx, 340, 592, 240, 26, 8); ctx.fillStyle = 'rgba(250,204,21,0.12)'; ctx.fill(); ctx.strokeStyle = 'rgba(250,204,21,0.45)'; ctx.lineWidth = 1.6; ctx.stroke();
  D.text(ctx, 'YAKIT HATTI', 460, 610, { size: 9.4, family: 'mono', weight: 600, color: '#fde68a', align: 'center' });
  // keskin dirsek
  ctx.save(); ctx.fillStyle = '#fb7185'; ctx.beginPath(); ctx.moveTo(800, 380); ctx.lineTo(842, 348); ctx.lineTo(848, 360); ctx.lineTo(816, 386); ctx.closePath(); ctx.fill(); ctx.restore();

  const lanes = [
    { y: 372, c: '#f6b64e', l: 'GÜÇ · 28 VDC / 115 VAC' },
    { y: 430, c: '#5ad7e8', l: 'DÜŞÜK SEVİYE SİNYAL' },
    { y: 488, c: '#f472b6', l: 'RF / KOAKSİYEL' },
    { y: 546, c: '#c084fc', l: 'PİROTEKNİK' },
  ];
  lanes.forEach((ln, i) => {
    const pts = [[120, ln.y], [280, ln.y], [420, ln.y - 34 + i * 6], [700, ln.y - 34 + i * 6], [860, ln.y - 12], [1020, ln.y - 12]];
    K.wire(ctx, pts, { color: withAlpha(ln.c, 0.45), w: 10 });
    K.wire(ctx, pts, { color: ln.c, w: 3.2, glow: 6 });
    K.pulseDot(ctx, pts, mod(t * 0.3 + i * 0.23, 1), ln.c, { r: 4.2, glow: 12 });
    D.text(ctx, ln.l, 120, ln.y - 16, { size: 9.4, family: 'mono', weight: 700, color: ln.c, ls: 0.4 });
  });
  // kenetler (dikey çubuklar + tampon)
  [300, 650, 980].forEach((x, i) => {
    const ap = ep(u, 0.14 + i * 0.1, 0.28 + i * 0.1);
    D.roundRect(ctx, x, 318, 20, 268, 7); ctx.fillStyle = '#33435e'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.8); ctx.lineWidth = 1.8; ctx.stroke();
    D.roundRect(ctx, x + 4, 326, 12, 252, 5); ctx.fillStyle = 'rgba(90,215,232,0.2)'; ctx.fill();
    D.circle(ctx, x + 10, 310, 8, { fill: '#0b1322', stroke: b, lw: 1.6, alpha: ap });
  });
  D.text(ctx, 'kenet + yumuşak tampon', 310, 600, { size: 9.6, family: 'mono', weight: 600, color: b });
  // koruma dirseği
  ctx.save(); const gx = 796, gy = 432, ga = ep(u, 0.36, 0.5);
  ctx.globalAlpha = ga; ctx.strokeStyle = '#34d399'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(gx + 26, gy - 10, 32, 0.5, 2.6); ctx.stroke(); ctx.restore();
  D.tag(ctx, 860, 408, 'KESKİN KENAR KORUMASI', { color: '#d1fae5', bg: 'rgba(8,22,18,0.92)', border: 'rgba(52,211,153,0.4)', size: 9.8, alpha: ep(u, 0.4, 0.54) });
  // drip loop (sol alt)
  const drip = [[150, 470], [150, 640], [210, 690], [270, 640], [280, 580]];
  K.wire(ctx, drip, { color: 'rgba(90,215,232,0.35)', w: 8 });
  D.text(ctx, 'drip loop', 214, 688, { size: 9.5, family: 'mono', weight: 600, color: b, align: 'center', alpha: ep(u, 0.5, 0.62) });
  // ayırma ölçüsü
  K.dimension(ctx, 116, 1020, 690, 'güç ↔ sinyal ↔ RF ↔ piroteknik: ayrı demet / ayrı güzergâh', { color: 'rgba(210,226,246,0.55)', size: 9.6, alpha: 0.7 });

  // SAĞ: 3 kural kartı
  const rules = [
    ['AYIR', 'Güç, düşük seviyeli sinyal, RF ve piroteknik hatlar birbirinden ayrılır. Zorunlu yakınlıkta mesafe, yön, ekran ve filtre değerlendirilir.', '#f6b64e'],
    ['KENETLE', 'Demet yapıya yakın ve yeterli sıklıkta desteklenir. Kenet çapı yanlışsa kablo ezilir ya da titreşimde serbest kalır.', b],
    ['KORU', 'Keskin kenar, vida dişi, menteşe, sıcak yüzey ve sürtünme noktaları örgü, spiral, conduit veya yönlendirmeyle korunur.', '#6ee7a8'],
  ];
  rules.forEach(([ti, tx, c], i) => {
    const y = 236 + i * 142;
    const ap = ep(u, 0.08 + i * 0.1, 0.24 + i * 0.1);
    ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * ap;
    D.panel(ctx, 1102, y, 420, 124, { r: 18, fill: 'rgba(8,14,26,0.8)', stroke: withAlpha(c, 0.3) });
    D.text(ctx, `0${i + 1}`, 1122, y + 32, { size: 11, family: 'mono', weight: 700, color: c, ls: 0.8 });
    D.text(ctx, ti, 1122, y + 66, { size: 25, family: 'display', weight: 600, color: '#f6f9fe' });
    D.paragraph(ctx, tx, 1122, y + 86, 378, { size: 11.8, color: 'rgba(216,230,248,0.76)', lh: 1.48, maxLines: 3 });
    ctx.restore();
  });
  D.tag(ctx, 1102, 684, 'Güzergâh kararı elektriksel olduğu kadar fizikseldir.', { color: 'rgba(222,236,252,0.82)', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', size: 10.6, align: 'center', alpha: ep(u, 0.46, 0.6) });
}

function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Etiket, İzlenebilirlik, Değişiklik', 'Her telin okunabilir bir kimliği, her işlemin bir kaydı ve her değişikliğin onaylı bir izi olmalıdır. Kayıt dışı onarım güvenilirliği yok eder.');
  // SOL: tel kimliği ve etiketler
  D.panel(ctx, 78, 204, 734, 508, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'TEL KİMLİĞİ VE ETİKETLEME', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  // tel
  K.cableSeg(ctx, 108, 390, 788, 390, { color: '#1e2c44', core: '#e0a15e', w: 42, strands: 7 });
  // baskı kodu
  ctx.save(); ctx.font = '600 14px "JetBrains Mono Variable", Consolas, monospace'; ctx.fillStyle = '#dbe9fb'; ctx.textAlign = 'left';
  for (let i = 0; i < 3; i++) ctx.fillText('M22759/32-20-9-2-4', 136, 396 + i * 0);
  ctx.restore();
  D.line(ctx, 134, 344, 134, 436, { color: 'rgba(255,255,255,0.25)', lw: 1, dash: [4, 4] });
  // sleeve etiket
  ctx.save(); D.roundRect(ctx, 344, 352, 156, 76, 10); ctx.fillStyle = '#f3f7fd'; ctx.fill(); ctx.strokeStyle = a; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#0a1220'; ctx.font = '700 15px "JetBrains Mono Variable", Consolas, monospace'; ctx.textAlign = 'center';
  ctx.fillText('W101', 422, 384); ctx.font = '600 11px "JetBrains Mono Variable", Consolas, monospace'; ctx.fillText('P1-1 → P2-14', 422, 404); ctx.restore();
  // konnektör etiketi
  ctx.save(); D.roundRect(ctx, 574, 344, 168, 92, 12); ctx.fillStyle = '#26344b'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.7); ctx.lineWidth = 2; ctx.stroke();
  D.text(ctx, 'P1', 594, 374, { size: 19, family: 'display', weight: 600, color: '#f5f9fe' });
  D.text(ctx, '38999 · 17-26', 594, 394, { size: 10.5, family: 'mono', weight: 600, color: b });
  D.text(ctx, 'ANA HARNESS', 594, 414, { size: 9.2, family: 'mono', color: 'rgba(220,234,250,0.6)' });
  ctx.restore();
  // calloutlar
  K.callout(ctx, 102, 300, 'KABLO BASKI KODU', { color: '#dfe9fa', to: [206, 368], size: 11, alpha: ep(u, 0.08, 0.2) });
  K.callout(ctx, 364, 300, 'TEL ETİKETİ (SLEEVE)', { color: a, to: [422, 352], size: 11, alpha: ep(u, 0.16, 0.28) });
  K.callout(ctx, 588, 300, 'KONNEKTÖR ETİKETİ', { color: b, to: [650, 344], size: 11, alpha: ep(u, 0.24, 0.36) });
  // kurallar
  const rules = [
    ['Kalıcı ve okunabilir', 'Isı, yakıt, sıvı ve aşınmaya dayanıklı malzeme'],
    ['Kablo boyunu değiştirmez', 'Esnekliği azaltmaz, konnektör çıkışını zorlamaz'],
    ['İki uçtan da doğrulanabilir', 'Kaynak-hedef pim ve sinyal adı açıkça yazılır'],
    ['MIL-STD-681 renk/çizgi sistemi', 'Baskı veya sleeve ile birlikte kullanılabilir'],
  ];
  rules.forEach(([ti, su], i) => {
    const y = 500 + i * 48;
    const ap = ep(u, 0.3 + i * 0.06, 0.44 + i * 0.06);
    D.circle(ctx, 118, y - 4, 9, { fill: withAlpha(a, 0.16), stroke: a, lw: 1.5, alpha: ap });
    D.text(ctx, '✓', 118, y, { size: 10, weight: 800, color: a, align: 'center', alpha: ap });
    D.text(ctx, ti, 138, y, { size: 13, weight: 600, color: '#eef5ff', alpha: ap });
    D.text(ctx, su, 356, y, { size: 11.2, color: 'rgba(208,224,246,0.6)', alpha: ap });
  });

  // SAĞ: izlenebilirlik zinciri + ECN
  D.panel(ctx, 838, 204, 684, 508, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'İZLENEBİLİRLİK ZİNCİRİ', 862, 236, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const chain = [
    ['01', 'MALZEME LOTU', 'kablo · konnektör · kontak sertifikası', b],
    ['02', 'KRİMP KAYDI', 'alet · ayar · operatör · mastar', a],
    ['03', 'TEST', 'süreklilik · IR · ekran · sinyal', '#6ee7a8'],
    ['04', 'AS-BUILT', 'onaylı çizim revizyonuyla eşleşme', '#c084fc'],
    ['05', 'UÇUŞ / SAHA', 'kurulum · muayene · geri bildirim', '#f472b6'],
  ];
  chain.forEach(([n, ti, su, c], i) => {
    const y = 262 + i * 72;
    const ap = ep(u, 0.06 + i * 0.08, 0.2 + i * 0.08);
    if (i < chain.length - 1) D.line(ctx, 904, y + 46, 904, y + 74, { color: 'rgba(255,255,255,0.2)', lw: 2, alpha: ap });
    ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * ap;
    D.panel(ctx, 872, y, 620, 62, { r: 14, fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(c, 0.26) });
    D.circle(ctx, 904, y + 31, 15, { fill: withAlpha(c, 0.16), stroke: c, lw: 1.8 });
    D.text(ctx, n, 904, y + 35, { size: 10.5, family: 'mono', weight: 700, color: c, align: 'center' });
    D.text(ctx, ti, 934, y + 27, { size: 13.5, family: 'display', weight: 600, color: '#f4f8fd', ls: 0.3 });
    D.text(ctx, su, 934, y + 46, { size: 11, color: 'rgba(210,225,246,0.62)' });
    ctx.restore();
    K.pulseDot(ctx, [[904, 340], [904, 628]], mod(t * 0.25 + i * 0.18, 1), c, { r: 3.6, glow: 12, alpha: 0.55 });
  });
  // ECN kutusu
  D.panel(ctx, 1040, 610, 452, 82, { r: 14, fill: 'rgba(246,182,78,0.06)', stroke: 'rgba(246,182,78,0.3)' });
  D.text(ctx, 'DEĞİŞİKLİK YÖNETİMİ', 1058, 634, { size: 10, family: 'mono', weight: 700, color: a, ls: 0.9 });
  D.text(ctx, 'ECN → çizim/kablo listesi Rev B → as-built → FAI (gerekirse)', 1058, 658, { size: 11.5, color: 'rgba(255,240,218,0.86)' });
  D.text(ctx, 'Kayıt dışı onarım veya değişiklik = izlenebilirlik kaybı', 1058, 678, { size: 10.5, color: 'rgba(255,196,202,0.75)' });
  D.tag(ctx, 862, 660, 'Rev A → Rev B', { color: '#07101b', bg: a, size: 10.5, weight: 700 });
}

export function renderCh06(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
