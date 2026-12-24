// Bölüm 00 — Belirsizlik Neden Kaçınılmazdır? (4 sahne)
import * as D from '../engine/draw.js';
import { C, TAU, clamp, lerp, ease, prog, ep, withAlpha, mod, drawBell, gaussPair, metricCard } from './helpers.js';

const READINGS = [10020, 9987, 10006, 9994, 10012, 9982, 10003, 10015, 9991, 9990];

// SAHNE 1 — Kusursuz Ölçüm Efsanesi
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Kusursuz Ölçüm Efsanesi', 'Sabit bir hedefi aynı sensörle 10 kez ölçün: termal gürültü ve atmosfer 10 farklı sayı üretir.');

  // Üst düzenek: Lazer telemetre → Işın → Sabit hedef
  D.panel(ctx, 80, 175, 1440, 210, { fill: C.card, stroke: 'rgba(255,255,255,0.1)', r: 20 });
  // Sensör kutusu
  D.panel(ctx, 118, 232, 185, 96, { fill: '#0b1628', stroke: withAlpha(a, 0.55), r: 14 });
  D.text(ctx, 'LAZER / RADAR', 210, 268, { size: 12, family: 'mono', weight: 700, color: a, align: 'center' });
  D.text(ctx, 'TELEMETRE', 210, 294, { size: 17, family: 'display', weight: 600, color: C.white, align: 'center' });
  D.glowDot(ctx, 303, 280, 5, a, 16, 1);

  // Sabit hedef
  const tx = 1355, ty = 280;
  D.circle(ctx, tx, ty, 38, { fill: 'rgba(245,158,11,0.12)', stroke: b, lw: 2.2 });
  D.circle(ctx, tx, ty, 20, { stroke: withAlpha(b, 0.65), lw: 1.6 });
  D.glowDot(ctx, tx, ty, 5.5, b, 18, 1);
  D.text(ctx, 'GERÇEK MESAFE = 10 000 m', tx, 344, { size: 11.5, family: 'mono', weight: 600, color: b, align: 'center' });

  // Gidip dönen gürültülü ışın + ortam bozucu halkaları
  D.plot(ctx, (uu) => Math.sin(TAU * 10 * uu - (reduced ? 0 : t * 7)) * 0.25 + Math.sin(TAU * 23 * uu + (reduced ? 0 : t * 11)) * 0.14, {
    x: 310, y: 280, w: 1005, amp: 24, color: a, lw: 2.2, samples: 220, alpha: 0.78, glow: 10,
  });
  const pulsePos = reduced ? 0.55 : mod(t * 0.55, 1);
  const px = lerp(312, 1312, pulsePos < 0.5 ? pulsePos * 2 : (1 - pulsePos) * 2);
  D.glowDot(ctx, px, 280, 6.5, pulsePos < 0.5 ? a : C.mint, 20, 1);

  // 4 fiziksel gürültü kaynağı etiketi ışın üstünde
  const noises = [
    ['TERMAL GÜRÜLTÜ', 'k_B · T · B', 475, C.rose],
    ['ATMOSFER KIRILMASI', 'Δn(t) dalgalanması', 705, a],
    ['SAAT JİTERİ', 'Δt · c/2 ≈ 0,15 m/ns', 945, C.violet],
    ['KUANTİZASYON', 'Δ / √12', 1170, b],
  ];
  noises.forEach(([nm, fm, nx, col], i) => {
    const al = ep(u, 0.1 + i * 0.08, 0.22 + i * 0.08);
    D.tag(ctx, nx, 212, nm, { color: col, bg: withAlpha(col, 0.12), border: withAlpha(col, 0.35), size: 11, align: 'center', alpha: 0.35 + 0.65 * al });
    D.text(ctx, fm, nx, 348, { size: 11, family: 'mono', color: C.dim, align: 'center', alpha: 0.35 + 0.65 * al });
  });

  // Alt sol: 10 ölçüm ekranı (sırayla belirir + canlı aktif satır)
  D.panel(ctx, 80, 412, 860, 336, { fill: C.card, stroke: 'rgba(255,255,255,0.1)', r: 20 });
  D.text(ctx, '10 ARDIŞIK ÖLÇÜM ÇIKTISI (AYNI SABİT HEDEF)', 110, 446, { size: 12, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const shown = Math.max(3, Math.min(10, Math.floor(lerp(3, 10.9, ep(u, 0.05, 0.72)))));
  const liveIdx = reduced ? shown - 1 : Math.floor(mod(t * 1.4, shown));
  READINGS.forEach((val, i) => {
    const col = i < 5 ? 0 : 1;
    const row = i % 5;
    const rx = 110 + col * 412, ry = 466 + row * 52;
    const vis = i < shown ? 1 : 0.18;
    const isLive = i === liveIdx;
    const err = val - 10000;
    D.panel(ctx, rx, ry, 386, 42, {
      fill: isLive ? withAlpha(a, 0.16) : 'rgba(255,255,255,0.035)',
      stroke: isLive ? withAlpha(a, 0.65) : 'rgba(255,255,255,0.08)', r: 10, alpha: vis,
    });
    D.text(ctx, `#${String(i + 1).padStart(2, '0')}`, rx + 16, ry + 26, { size: 12.5, family: 'mono', weight: 700, color: C.dim, alpha: vis });
    D.text(ctx, `${val.toLocaleString('tr-TR')} m`, rx + 76, ry + 26, { size: 16, family: 'mono', weight: 700, color: C.white, alpha: vis });
    const eCol = Math.abs(err) <= 10 ? C.mint : b;
    D.text(ctx, `${err >= 0 ? '+' : ''}${err} m`, rx + 368, ry + 26, { size: 13.5, family: 'mono', weight: 700, color: eCol, align: 'right', alpha: vis });
  });

  // Alt sağ: Gerçek eksende saçılım noktaları ve canlı istatistik
  D.panel(ctx, 968, 412, 552, 336, { fill: C.card, stroke: withAlpha(b, 0.25), r: 20 });
  D.text(ctx, 'SAÇILIM EKSENİ VE ANLIK İSTATİSTİK', 998, 446, { size: 12, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const gx = 1005, gy = 480, gw = 478, gh = 130;
  drawBell(ctx, gx, gy, gw, gh, { xMin: -30, xMax: 30, mu: 0, sig: 12, color: a, fillAlpha: 0.15, alpha: ep(u, 0.35, 0.65) });
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.28)', lw: 1.6 });
  D.line(ctx, gx + gw / 2, gy + 8, gx + gw / 2, gy + gh + 10, { color: b, lw: 1.6, dash: [4, 4] });
  READINGS.slice(0, shown).forEach((val, i) => {
    const err = val - 10000;
    const dx = gx + ((err + 30) / 60) * gw;
    D.glowDot(ctx, dx, gy + gh - 8 - (i % 3) * 10, i === liveIdx ? 5.5 : 4, i === liveIdx ? b : a, 12, 0.92);
  });
  D.text(ctx, '−30 m', gx, gy + gh + 22, { size: 11, family: 'mono', color: C.dim });
  D.text(ctx, '10 000 m', gx + gw / 2, gy + gh + 22, { size: 11, family: 'mono', weight: 700, color: b, align: 'center' });
  D.text(ctx, '+30 m', gx + gw, gy + gh + 22, { size: 11, family: 'mono', color: C.dim, align: 'right' });

  metricCard(ctx, 998, 646, 236, 84, 'ÖRNEKLEM ORTALAMA', '10 000 m', 'μ ≈ gerçek değer', C.mint, 1);
  metricCard(ctx, 1252, 646, 238, 84, 'STANDART SAPMA (1σ)', '≈ 12,2 m', '3σ zarfı ≈ ±36,6 m', a, 1);
}

// SAHNE 2 — Tek Sayıdan Dağılıma Geçiş
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Tek Sayıdan Dağılıma Geçiş', 'Deterministik "tek nokta" idealdir; gerçek mühendislik olasılık yoğunluğu ve 1σ–3σ zarflarıyla çalışır.');

  // Sol panel: Deterministik düşünce
  D.panel(ctx, 80, 182, 660, 560, { fill: C.card, stroke: 'rgba(255,255,255,0.11)', r: 22 });
  D.tag(ctx, 114, 224, 'DETERMİNİSTİK BAKIŞ (DERS KİTABI)', { color: C.dim, bg: 'rgba(255,255,255,0.06)', border: 'rgba(255,255,255,0.14)', size: 11.5 });
  D.text(ctx, 'R = 10 000 m', 114, 294, { size: 42, family: 'display', weight: 600, color: C.white });
  D.paragraph(ctx, 'Hedefin tam tek bir noktada olduğu varsayılır. Arama penceresi, yanlış alarm veya kaçırma olasılığı tanımlı değildir.', 114, 330, 580, { size: 16, color: C.soft });

  // Tek Dirac iğnesi grafiği
  const lx = 128, ly = 415, lw = 564, lh = 220;
  D.axes(ctx, lx, ly, lw, lh, { xLabel: 'MENZİL (m)', yLabel: 'P', gridX: 4, gridY: 3 });
  const midL = lx + lw * 0.5;
  D.line(ctx, midL, ly + 22, midL, ly + lh, { color: C.white, lw: 3.4 });
  D.glowDot(ctx, midL, ly + 22, 6, C.white, 16, 1);
  D.text(ctx, 'δ(x − 10 000)', midL + 14, ly + 42, { size: 13, family: 'mono', color: C.soft });
  D.tag(ctx, 410, 698, 'SAHADA TEK BİR SAPMA SİSTEMİ KÖR EDER', { color: C.rose, bg: withAlpha(C.rose, 0.12), border: withAlpha(C.rose, 0.35), size: 11.5, align: 'center' });

  // Geçiş oku
  D.arrow(ctx, 756, 462, 842, 462, { color: a, lw: 3.2, head: 13, progress: ep(u, 0.1, 0.35) });
  D.text(ctx, 'GERÇEK', 799, 444, { size: 11, family: 'mono', weight: 700, color: a, align: 'center' });
  D.text(ctx, 'SENSÖR', 799, 488, { size: 11, family: 'mono', weight: 700, color: a, align: 'center' });

  // Sağ panel: Olasılıksal düşünce
  const kR = ep(u, 0.15, 0.45);
  D.panel(ctx, 860, 182, 660, 560, { fill: D.mix('#070f1d', a, 0.06), stroke: withAlpha(a, 0.42), r: 22, alpha: 0.4 + 0.6 * kR });
  D.tag(ctx, 894, 224, 'OLASILIKSAL MÜHENDİSLİK (GERÇEK DÜNYA)', { color: a, bg: withAlpha(a, 0.14), border: withAlpha(a, 0.4), size: 11.5 });
  D.text(ctx, 'R ~ N(10 000 m, σ²)', 894, 294, { size: 38, family: 'display', weight: 600, color: C.white });
  D.paragraph(ctx, 'Konum bir olasılık bulutudur: 1σ, 2σ ve 3σ zarfları arama kapısını, uçuş koridorunu ve kilitlenme olasılığını belirler.', 894, 330, 580, { size: 16, color: C.soft });

  const rx = 908, ry = 415, rw = 564, rh = 220;
  D.axes(ctx, rx, ry, rw, rh, { xLabel: 'KONUM HATASI', yLabel: 'f(x)', gridX: 5, gridY: 3 });
  const breath = reduced ? 1 : 1 + 0.12 * Math.sin(t * 1.1);
  drawBell(ctx, rx, ry, rw, rh, { xMin: -4, xMax: 4, mu: 0, sig: breath, color: a, shade: [-3 * breath, 3 * breath], shadeColor: b, shadeAlpha: 0.14, lw: 2.2 });
  drawBell(ctx, rx, ry, rw, rh, { xMin: -4, xMax: 4, mu: 0, sig: breath, color: a, shade: [-2 * breath, 2 * breath], shadeColor: a, shadeAlpha: 0.18, lw: 2.2 });
  const { px } = drawBell(ctx, rx, ry, rw, rh, { xMin: -4, xMax: 4, mu: 0, sig: breath, color: a, shade: [-1 * breath, 1 * breath], shadeColor: C.mint, shadeAlpha: 0.25, lw: 3.0 });

  // Canlı örneklem yağmuru eksen üstünde
  for (let i = 0; i < 28; i++) {
    const [gx] = gaussPair(i + Math.floor((reduced ? 0 : t) * 1.2) * 37);
    const sx = px(clamp(gx * breath, -3.8, 3.8));
    D.circle(ctx, sx, ry + rh - 6 - (i % 4) * 5, 2.8, { fill: Math.abs(gx) <= 1 ? C.mint : Math.abs(gx) <= 2 ? a : b, alpha: 0.8 });
  }
  D.tag(ctx, 1190, 698, '1σ (%68,3)  ·  2σ (%95,4)  ·  3σ (%99,73) ZARFLARI', { color: C.mint, bg: withAlpha(C.mint, 0.12), border: withAlpha(C.mint, 0.35), size: 11.5, align: 'center' });
}

// SAHNE 3 — Ceres Yörüngesinden Hata Bütçesine (Gerçek Arşiv Fotoğrafları: Gauss + Ceres)
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Ceres Yörüngesinden Hata Bütçesine', '1801’de Gauss, gürültülü gözlemlerden Ceres’i en küçük karelerle buldu — modern hata kuramı doğdu.');

  // Sol: Carl Friedrich Gauss ve Ceres gerçek arşiv fotoğrafları
  D.photoCard(ctx, 'img/history/gauss.webp', 80, 182, 260, 318, {
    accent: a, t, alignY: 0.18, badge: '1801 · GAUSS', caption: 'C. F. Gauss (1840) · PD · Commons',
  });
  D.photoCard(ctx, 'img/history/ceres.webp', 80, 520, 260, 224, {
    accent: b, t: t + 1.5, alignY: 0.5, badge: 'CERES · NASA DAWN', caption: 'Cüce gezegen Ceres · PD · Commons',
  });

  // Orta-üst: Güneş etrafında Ceres yörüngesi + gürültülü gözlemler + en küçük kareler uyumu
  D.panel(ctx, 368, 182, 1152, 370, { fill: C.card, stroke: withAlpha(a, 0.25), r: 22 });
  D.text(ctx, '1801 CERES YÖRÜNGE KESTİRİMİ — EN KÜÇÜK KARELER YÖNTEMİ', 400, 218, { size: 12, family: 'mono', weight: 600, color: a, ls: 1.1 });

  const ox = 935, oy = 372, rx = 430, ry = 128;
  // Eliptik yörünge (kesikli)
  ctx.save();
  ctx.strokeStyle = withAlpha(a, 0.35); ctx.lineWidth = 2; ctx.setLineDash([6, 6]);
  ctx.beginPath(); ctx.ellipse(ox, oy, rx, ry, -0.06, 0, TAU); ctx.stroke();
  ctx.restore();
  // Güneş
  D.glowDot(ctx, ox - 120, oy + 8, 13, b, 28, 1);
  D.text(ctx, 'GÜNEŞ', ox - 120, oy + 38, { size: 11, family: 'mono', weight: 700, color: b, align: 'center' });

  // İlk 40 günlük gürültülü gözlem noktaları (sol yay)
  const obsAngles = [-2.65, -2.55, -2.45, -2.35, -2.25, -2.15, -2.05];
  obsAngles.forEach((ang, i) => {
    const bx = ox + rx * Math.cos(ang), by = oy + ry * Math.sin(ang);
    const jx = (Math.sin(i * 17.3) * 14), jy = (Math.cos(i * 11.7) * 14);
    D.line(ctx, bx, by, bx + jx, by + jy, { color: withAlpha(C.rose, 0.75), lw: 1.6 });
    D.circle(ctx, bx + jx, by + jy, 4.5, { fill: C.rose, stroke: '#fff', lw: 1 });
  });
  D.tag(ctx, 555, 492, '40 GÜNLÜK GÜRÜLTÜLÜ GÖZLEM (PİAZZİ)', { color: C.rose, bg: withAlpha(C.rose, 0.14), border: withAlpha(C.rose, 0.4), size: 10.8, align: 'center' });

  // Gauss'un öngördüğü yeniden doğuş konumu ve hareket eden Ceres
  const orbT = reduced ? 0.65 : mod(t * 0.14, 1);
  const cAng = lerp(-2.65, 0.35, orbT);
  const cx = ox + rx * Math.cos(cAng), cy = oy + ry * Math.sin(cAng);
  D.glowDot(ctx, cx, cy, 7.5, C.white, 18, 1);
  D.text(ctx, 'CERES', cx + 14, cy - 12, { size: 11.5, family: 'mono', weight: 700, color: C.white });

  // Yeniden keşif hedef çemberi (sağ taraf)
  const rxP = ox + rx * Math.cos(-0.2), ryP = oy + ry * Math.sin(-0.2);
  D.circle(ctx, rxP, ryP, 30, { fill: withAlpha(C.mint, 0.12), stroke: C.mint, lw: 2, dash: [4, 4] });
  D.glowDot(ctx, rxP, ryP, 5, C.mint, 14, 1);
  D.tag(ctx, rxP - 110, ryP - 54, 'GAUSS ÖNGÖRÜSÜ (< 0,5° HATA)', { color: C.mint, bg: withAlpha(C.mint, 0.14), border: withAlpha(C.mint, 0.45), size: 11, align: 'center' });

  // Alt tarih şeridi: 1801 → 2026
  const steps = [
    ['1801', 'En Küçük Kareler', 'Ceres & Gauss dağılımı', a],
    ['1850–1945', 'Topçu & Jeodezi', 'CEP ve dairesel saçılma', b],
    ['1960', 'Kalman & Uzay', 'Kovaryans izleme ve INS', C.violet],
    ['2026', '3σ Hata Bütçesi', 'AESA · Monte Carlo · TİD', C.mint],
  ];
  steps.forEach(([yr, ttl, sub, col], i) => {
    const sx = 368 + i * 292;
    const al = ep(u, 0.25 + i * 0.12, 0.42 + i * 0.12);
    metricCard(ctx, sx, 574, 274, 170, yr, ttl, sub, col, 0.3 + 0.7 * al);
  });
}

// SAHNE 4 — Tek Sigmadan Sistem İsterine 6 Basamak
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Tek σ’dan Sistem İsterine 6 Basamak', 'Bu kursta bir ölçüm gürültüsünden kara kutu arayüz isterine (TİD) uzanan tam mühendislik merdivenini çıkacağız.');

  const STAIRS = [
    { n: '01', t: '1σ–2σ–3σ & Bias', s: 'B01–02 · Gauss çanı ve menzil kapısı', c: '#38bdf8' },
    { n: '02', t: '2B/3B Kovaryans', s: 'B03 · Elips, χ² olasılığı, CEP ve DRMS', c: '#818cf8' },
    { n: '03', t: 'RSS & Korelasyon', s: 'B04 · Baskın hata ve ortak hata iptali', c: '#34d399' },
    { n: '04', t: 'Açı & INS & Filtre', s: 'B05–08 · Çapraz menzil, AESA, veri yaşı', c: '#f59e0b' },
    { n: '05', t: 'Devir-Teslim 3σ', s: 'B09 · Odak düzlemi, FOV marjı, P_lock', c: '#f472b6' },
    { n: '06', t: 'Monte Carlo & TİD', s: 'B10–12 · V&V, Pareto ve kara kutu isteri', c: '#2dd4bf' },
  ];

  const activeIdx = reduced ? 5 : clamp(Math.floor(prog(u, 0.05, 0.9) * 6), 0, 5);
  STAIRS.forEach((st, i) => {
    const sx = 86 + i * 240;
    const sy = 500 - i * 56;
    const sw = 224, sh = 140;
    const reached = i <= activeIdx;
    const isCur = i === activeIdx;
    const pulse = !reduced && isCur ? 0.5 + 0.5 * Math.sin(t * 4) : 0;

    // Merdiven bağlantı çizgisi
    if (i > 0) {
      D.arrow(ctx, sx - 24, sy + 70 + 28, sx - 4, sy + 70, { color: reached ? st.c : 'rgba(255,255,255,0.16)', lw: 2.2, head: 8 });
    }
    D.panel(ctx, sx, sy, sw, sh, {
      fill: reached ? D.mix('#081120', st.c, 0.12 + 0.06 * pulse) : 'rgba(8,14,26,0.55)',
      stroke: reached ? withAlpha(st.c, isCur ? 0.85 : 0.42) : 'rgba(255,255,255,0.09)',
      r: 18, shadow: isCur, alpha: reached ? 1 : 0.55,
    });
    D.tag(ctx, sx + 16, sy + 26, `BASAMAK ${st.n}`, { color: isCur ? '#050810' : st.c, bg: isCur ? st.c : withAlpha(st.c, 0.14), size: 10.5, weight: 700 });
    D.text(ctx, st.t, sx + 16, sy + 68, { size: 19, family: 'display', weight: 600, color: C.white, maxWidth: sw - 32 });
    D.paragraph(ctx, st.s, sx + 16, sy + 94, sw - 32, { size: 12.2, color: C.soft, lh: 1.4, maxLines: 2 });
  });

  // Alt özet şeridi
  D.panel(ctx, 86, 678, 1428, 72, { fill: 'rgba(7,13,24,0.86)', stroke: withAlpha(a, 0.3), r: 16 });
  D.text(ctx, 'HEDEF ÇIKTI:', 114, 720, { size: 12.5, family: 'mono', weight: 700, color: a });
  D.text(ctx, 'Her sensör verisini 1σ → 3σ diline çevir, kovaryansı taşı, Monte Carlo ile doğrula, test edilebilir TİD yaz.', 242, 720, { size: 17, family: 'body', weight: 600, color: C.white });
}

export function renderCh00(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
