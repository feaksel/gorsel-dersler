// Bölüm 03 — Empedans Kontrollü Yollar (5 sahne)
import * as D from '../engine/draw.js';
import * as P from '../engine/pcb.js';
import * as EM from '../engine/em.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const fmt = (n, d = 1) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d }).replace('-', '−');

// ===========================================================================
// SAHNE 1 — Empedans: Z₀ = √(L/C)
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Empedans: Z₀ = √(L/C)', 'Dağıtılmış endüktans ve kapasitans merdiveninde ilerleyen dalganın gördüğü gerilim/akım oranı.');
  const c = clock;

  // Sol: iletim hattı + LC merdiveni
  D.panel(ctx, 60, 200, 930, 490, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.text(ctx, 'DAĞITILMIŞ LC MODELİ — HER MİLİMETRE BİR KÜÇÜK MERDİVEN', 84, 234, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  // üst iletken
  const x0 = 130, x1 = 900, yTop = 318, yBot = 520;
  D.line(ctx, x0, yTop, x1, yTop, { color: withAlpha(a, 0.45), lw: 8 });
  D.line(ctx, x0, yTop, x1, yTop, { color: a, lw: 2.2, glow: 8 });
  D.line(ctx, x0, yBot, x1, yBot, { color: 'rgba(214,228,246,0.5)', lw: 5 });
  D.text(ctx, 'İZ (sinyal)', x0, yTop - 18, { size: 11, family: 'mono', weight: 600, color: a });
  D.text(ctx, 'REFERANS DÜZLEMİ (toprak)', x0, yBot + 24, { size: 11, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.6)' });

  // 6 hücre: seri L + paralel C
  const N = 6;
  const segW = (x1 - x0) / N;
  const pulse = ep(u, 0.03, 0.3);
  for (let i = 0; i < N; i++) {
    const cx0 = x0 + i * segW, cx1 = cx0 + segW;
    const active = (c * 0.35) % 1 > i / N - 0.12 && (c * 0.35) % 1 < i / N + 0.22;
    // seri endüktans (bobin)
    ctx.save();
    ctx.strokeStyle = active ? '#fff2b8' : withAlpha(a, 0.82); ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    if (active) { ctx.shadowColor = a; ctx.shadowBlur = 12; }
    for (let k = 0; k < 3; k++) {
      const ax = cx0 + 18 + k * 26;
      ctx.beginPath(); ctx.arc(ax + 12, yTop, 12, Math.PI, 0, false); ctx.stroke();
    }
    ctx.restore();
    D.text(ctx, 'L', cx0 + segW / 2, yTop - 14, { size: 12, family: 'mono', weight: 700, color: '#f6f4d2', align: 'center' });
    // paralel kapasitör
    const py = yBot - 74;
    const midX = (cx0 + cx1) / 2;
    D.line(ctx, cx0 + 70, yTop + 2, cx0 + 70, py - 12, { color: 'rgba(214,228,246,0.35)', lw: 1.6 });
    D.line(ctx, midX - 16, py - 8, midX + 16, py - 8, { color: b, lw: 3 });
    D.line(ctx, midX - 16, py + 8, midX + 16, py + 8, { color: b, lw: 3 });
    D.line(ctx, midX, py + 10, midX, yBot, { color: 'rgba(214,228,246,0.35)', lw: 1.6 });
    if (active) D.circle(ctx, midX, py, 20, { stroke: withAlpha(b, 0.35), lw: 1.4 });
    D.text(ctx, 'C', midX + 24, py + 4, { size: 12, family: 'mono', weight: 700, color: '#c8f6ff' });
  }
  // ilerleyen dalga paketi
  const wp = mod(c * 0.22, 1.15) - 0.05;
  const wpx = lerp(x0, x1, clamp(wp));
  if (wp > 0 && wp < 1.02) {
    const g = ctx.createLinearGradient(wpx - 90, 0, wpx + 20, 0);
    g.addColorStop(0, withAlpha(a, 0)); g.addColorStop(1, withAlpha(a, 0.55));
    ctx.fillStyle = g; ctx.fillRect(wpx - 90, yTop - 7, 110, 14);
    D.glowDot(ctx, wpx, yTop, 5.5, '#f6ffd0', 18, 1);
    D.line(ctx, wpx, yTop - 26, wpx, yBot + 6, { color: withAlpha(a, 0.28), lw: 1.2, dash: [4, 5] });
  }
  // sinyal kaynağı + yük
  D.panel(ctx, x0 - 56, 292, 74, 54, { fill: 'rgba(8,14,25,0.9)', stroke: withAlpha(a, 0.45), r: 10 });
  D.text(ctx, 'V_s', x0 - 19, 323, { size: 13, family: 'mono', weight: 700, color: a, align: 'center' });
  D.panel(ctx, x1 - 16, yBot - 100, 78, 150, { fill: 'rgba(8,14,25,0.9)', stroke: withAlpha(b, 0.4), r: 10 });
  D.text(ctx, 'Z_L', x1 + 23, yBot - 64, { size: 14, family: 'mono', weight: 700, color: b, align: 'center' });
  D.text(ctx, '= Z₀', x1 + 23, yBot - 42, { size: 14, family: 'mono', weight: 700, color: b, align: 'center' });
  D.text(ctx, 'yansıma yok', x1 + 23, yBot - 18, { size: 9.5, family: 'body', color: 'rgba(214,228,246,0.6)', align: 'center' });
  D.text(ctx, 'Z₀ = V / I', 500, 600, { size: 24, family: 'display', weight: 600, color: '#f5f9fe', align: 'center' });
  D.text(ctx, 'Kayıpsız hat: Z₀ = √(L/C)   ·   v = 1/√(LC) = c/√εeff', 500, 634, { size: 13, family: 'mono', weight: 500, color: 'rgba(214,228,246,0.72)', align: 'center' });
  D.text(ctx, 'L: birim uzunluk endüktansı (H/m)   ·   C: birim uzunluk kapasitansı (F/m)', 500, 662, { size: 11.5, family: 'mono', color: 'rgba(206,224,244,0.52)', align: 'center' });

  // Sağ: formül ve sezgi kartları
  D.panel(ctx, 1020, 200, 520, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.tag(ctx, 1044, 232, 'EMPEDANSIN İKİ KOLU', { color: '#1a1204', bg: '#f6d36b', size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.7 });
  // iki kart: w artarsa, h artarsa
  const effects = [
    { k: 'w (iz genişliği) ↑', res: 'C ↑  →  Z₀ ↓', d: 'İz genişler, düzleme karşı kapasitans artar; empedans düşer.', col: a },
    { k: 'h (dielektrik kalınlığı) ↑', res: 'C ↓  →  Z₀ ↑', d: 'İz düzlemden uzaklaşır, kapasitans azalır; empedans yükselir.', col: b },
  ];
  effects.forEach((ef, i) => {
    const y = 266 + i * 104;
    const ap = ep(u, 0.08 + i * 0.08, 0.26 + i * 0.08);
    D.panel(ctx, 1044, y, 472, 88, { fill: D.mix('#08101c', ef.col, 0.07), stroke: withAlpha(ef.col, 0.34), r: 14, alpha: 0.35 + 0.65 * ap });
    D.text(ctx, ef.k, 1064, y + 30, { size: 14, family: 'mono', weight: 700, color: ef.col, alpha: 0.35 + 0.65 * ap });
    D.text(ctx, ef.res, 1496, y + 30, { size: 15, family: 'mono', weight: 700, color: '#f5f9fe', align: 'right', alpha: 0.35 + 0.65 * ap });
    D.text(ctx, ef.d, 1064, y + 58, { size: 12, family: 'body', color: 'rgba(216,230,247,0.72)', alpha: 0.35 + 0.65 * ap, maxWidth: 432 });
  });
  // Ne zaman iletim hattı?
  D.panel(ctx, 1044, 486, 472, 182, { fill: 'rgba(5,10,18,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 14 });
  D.text(ctx, 'NE ZAMAN İLETİM HATTI?', 1064, 514, { size: 11, family: 'mono', weight: 600, color: '#f6d36b', ls: 1.1 });
  const lines = [
    ['Elektriksel uzunluk', 'ℓ > λ / 10  veya  t_r < 2·t_pd'],
    ['Örnek: 100 mm mikroşerit', 't_pd ≈ 6 ps/mm → 600 ps'],
    ['300 ps kenarlı sinyal', '600 ps gecikme → dağıtılmış model şart'],
    ['Sonuç', 'İz artık direnç değil, empedans!'],
  ];
  lines.forEach(([k, v], i) => {
    const y = 542 + i * 30;
    D.text(ctx, k, 1064, y, { size: 11.5, body: 600, family: 'body', color: 'rgba(214,228,246,0.62)', maxWidth: 160 });
    D.text(ctx, v, 1234, y, { size: 11.5, family: 'mono', weight: 600, color: i === 3 ? a : 'rgba(238,245,254,0.86)' });
  });
}

// ===========================================================================
// SAHNE 2 — Mikroşerit: Hava ve FR-4 Arasında
// ===========================================================================
function microstripSection(ctx, x, y, w, h, opts = {}) {
  // Kesit: x,y sol-üst; genişlik w, toplam yükseklik h
  const { traceW = 0.34, thick = 0.035, er = 4.3, alpha = 1, t = 0, showFields = true, labelCol = '#fbbf24' } = opts;
  const scaleX = w / 1.1; // 1.1 mm genişlik pencere
  const subTop = y + 70, subBot = y + h;
  ctx.save(); ctx.globalAlpha *= alpha;
  // hava bölgesi arka planı
  ctx.fillStyle = 'rgba(90,215,232,0.035)'; ctx.fillRect(x, y, w, 70);
  // substrat
  const sg = ctx.createLinearGradient(0, subTop, 0, subBot);
  sg.addColorStop(0, 'rgba(120,86,36,0.85)'); sg.addColorStop(1, 'rgba(60,42,18,0.9)');
  ctx.fillStyle = sg; ctx.fillRect(x, subTop, w, subBot - subTop);
  // dokuma
  ctx.strokeStyle = 'rgba(255,235,190,0.12)'; ctx.lineWidth = 1;
  for (let yy = subTop + 16; yy < subBot; yy += 16) { ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke(); }
  // alt toprak düzlemi
  ctx.fillStyle = '#f6d36b'; ctx.fillRect(x, subBot, w, 18);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x, subBot + 14, w, 4);
  // dielektrik kalınlık çizgisi
  const traceX = x + w * 0.5, tw = traceW * scaleX * 0.82;
  const traceH = Math.max(8, thick * scaleX * 2.4);
  // iz
  ctx.fillStyle = '#f6b64e'; ctx.fillRect(traceX - tw / 2, subTop - traceH, tw, traceH);
  ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(traceX - tw / 2, subTop - traceH, tw, 2);
  // maske
  ctx.fillStyle = 'rgba(47,143,78,0.75)'; ctx.fillRect(x, subTop - 6, w, 6);
  ctx.fillStyle = 'rgba(47,143,78,0.9)'; ctx.fillRect(traceX - tw / 2 - 4, subTop - traceH - 3, tw + 8, 3);
  // alan çizgileri (animasyonlu)
  if (showFields) {
    for (let i = 0; i < 7; i++) {
      const s = (i + 0.5) / 7;
      const fade = 0.35 + 0.35 * Math.sin(t * 2 + i * 1.2);
      const side = i % 2 === 0 ? -1 : 1;
      // havadaki yay
      ctx.strokeStyle = withAlpha('#5ad7e8', fade);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(traceX + side * tw / 2, subTop - traceH / 2);
      ctx.quadraticCurveTo(traceX + side * (tw / 2 + 40 + i * 9), subTop - 40 - i * 3, traceX + side * (tw / 2 + 70 + i * 12), subBot);
      ctx.stroke();
      // dielektrikteki yay
      ctx.strokeStyle = withAlpha('#c9a66b', fade * 0.9);
      ctx.beginPath();
      ctx.moveTo(traceX + side * tw / 2, subTop);
      ctx.quadraticCurveTo(traceX + side * (tw / 2 + 30 + i * 6), subTop + 60, traceX + side * (tw / 2 + 50 + i * 9), subBot);
      ctx.stroke();
    }
  }
  // boyut okları
  D.line(ctx, traceX - tw / 2, subTop - traceH - 22, traceX + tw / 2, subTop - traceH - 22, { color: labelCol, lw: 1.4 });
  D.line(ctx, traceX - tw / 2, subTop - traceH - 28, traceX - tw / 2, subTop - traceH - 16, { color: labelCol, lw: 1.4 });
  D.line(ctx, traceX + tw / 2, subTop - traceH - 28, traceX + tw / 2, subTop - traceH - 16, { color: labelCol, lw: 1.4 });
  D.text(ctx, 'w', traceX, subTop - traceH - 30, { size: 13, family: 'mono', weight: 700, color: labelCol, align: 'center' });
  // h oku (sağ kenar)
  ctx.restore();
}

function scene2(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Mikroşerit: Hava ve FR-4 Arasında', 'Dış katman izi alanının bir kısmını havada, bir kısmını dielektrikte taşır; εeff ikisinin ağırlıklı ortalamasıdır.');
  const c = clock;
  const ex = { w: 0.335, h: 0.2, t: 0.035, er: 4.3 };
  const z0 = EM.microstripZ0(ex);
  const eeff = EM.microstripEeff(ex);
  const tpd = EM.propDelayPsPerMm(eeff);

  // Sol: kesit
  D.panel(ctx, 60, 200, 640, 490, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, 'MİKROŞERİT KESİTİ', { color: '#1a1204', bg: '#fbbf24', size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.7 });
  microstripSection(ctx, 110, 270, 540, 300, { traceW: ex.w, thick: ex.t, er: ex.er, t: c, alpha: ep(u, 0.02, 0.2) });
  // etiketler
  D.text(ctx, 'HAVA · εr = 1', 130, 292, { size: 11, family: 'mono', weight: 600, color: b });
  D.text(ctx, 'FR-4 · εr = 4,3', 130, 440, { size: 11, family: 'mono', weight: 600, color: '#f0d6a5' });
  D.text(ctx, 'Toprak düzlemi (L2)', 130, 596, { size: 11, family: 'mono', weight: 600, color: '#f6d36b' });
  // h ölçüsü
  D.line(ctx, 676, 340, 676, 570, { color: a, lw: 1.5 });
  D.line(ctx, 670, 340, 682, 340, { color: a, lw: 1.5 }); D.line(ctx, 670, 570, 682, 570, { color: a, lw: 1.5 });
  D.text(ctx, 'h = 0,20 mm', 660, 458, { size: 11.5, family: 'mono', weight: 600, color: a, align: 'right', ls: 0 });
  D.text(ctx, 'İz (L1) · t = 35 µm', 292, 332, { size: 11, family: 'mono', weight: 600, color: '#f6d36b', align: 'right' });
  // alan açıklaması
  D.panel(ctx, 84, 616, 592, 58, { fill: 'rgba(90,215,232,0.07)', stroke: 'rgba(90,215,232,0.25)', r: 12 });
  D.text(ctx, 'Alanın ~%50’si havada, ~%50’si dielektrikte → εeff ≈ (εr+1)/2 + (εr−1)/2·(1+12h/w)^−1/2', 100, 650, { size: 11.5, family: 'mono', weight: 500, color: 'rgba(226,244,252,0.86)' });

  // Orta: formüller + canlı hesap
  D.panel(ctx, 724, 200, 400, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'IPC-2141 / WADELL YAKLAŞIMI', 746, 232, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.1 });
  D.panel(ctx, 746, 248, 356, 96, { fill: 'rgba(251,191,36,0.08)', stroke: 'rgba(251,191,36,0.3)', r: 12 });
  D.text(ctx, 'Z₀ =', 762, 282, { size: 14, family: 'mono', weight: 700, color: '#fbbf24' });
  D.text(ctx, '87 / √(εr + 1,41)', 814, 280, { size: 16, family: 'mono', weight: 600, color: '#f5f9fe' });
  D.text(ctx, '× ln( 5,98·h / (0,8·w + t) )', 814, 318, { size: 15, family: 'mono', weight: 600, color: '#f5f9fe' });
  D.panel(ctx, 746, 356, 356, 78, { fill: 'rgba(90,215,232,0.07)', stroke: 'rgba(90,215,232,0.26)', r: 12 });
  D.text(ctx, 'εeff = (εr+1)/2 + (εr−1)/2 · (1 + 12h/w)^−1/2', 760, 398, { size: 12.2, family: 'mono', weight: 600, color: b, maxWidth: 332 });
  D.text(ctx, 'Hammerstad yaklaşımı', 760, 422, { size: 10.5, family: 'mono', color: 'rgba(206,224,244,0.5)' });
  // örnek hesap
  const rows = [
    ['Girdi', 'w 0,335 · h 0,20 · t 0,035 mm · εr 4,3'],
    ['Z₀', `${fmt(z0, 1)} Ω  ✓ hedef 50 Ω`],
    ['εeff', `${fmt(eeff, 3)}`],
    ['t_pd', `${fmt(tpd, 2)} ps/mm`],
  ];
  rows.forEach(([k, v], i) => {
    const y = 476 + i * 46;
    const ap = ep(u, 0.1 + i * 0.07, 0.28 + i * 0.07);
    D.text(ctx, k, 748, y, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(206,224,244,0.56)', alpha: 0.35 + 0.65 * ap });
    D.text(ctx, v, 810, y, { size: i === 1 ? 14.5 : 12.5, family: 'mono', weight: 700, color: i === 1 ? a : '#f2f7fd', alpha: 0.35 + 0.65 * ap, maxWidth: 300 });
  });
  D.text(ctx, '50 Ω mikroşerit — h = 0,20 mm, 1 oz, FR-4', 746, 664, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.55)' });

  // Sağ: Z0 - w eğrisi
  D.panel(ctx, 1148, 200, 392, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'Z₀ — İZ GENİŞLİĞİ w', 1170, 232, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const gx = 1200, gy = 268, gw = 290, gh = 290;
  D.axes(ctx, gx, gy, gw, gh, { xLabel: 'w (mm)', yLabel: 'Z₀ (Ω)', gridX: 4, gridY: 4, xTicks: [{ p: 0, l: '0,1' }, { p: 0.4, l: '0,3' }, { p: 0.8, l: '0,5' }, { p: 1, l: '0,6' }], yTicks: [{ p: 0, l: '30' }, { p: 0.5, l: '60' }, { p: 1, l: '90' }], labelColor: 'rgba(214,228,246,0.52)' });
  const wMin = 0.1, wMax = 0.6, zMin = 30, zMax = 90;
  const mapX = (w) => gx + ((w - wMin) / (wMax - wMin)) * gw;
  const mapY = (z) => gy + gh - ((z - zMin) / (zMax - zMin)) * gh;
  // 50Ω hedef çizgisi
  D.line(ctx, gx, mapY(50), gx + gw, mapY(50), { color: withAlpha(a, 0.55), lw: 1.3, dash: [5, 5] });
  D.text(ctx, '50 Ω', gx + 6, mapY(50) - 8, { size: 10.5, family: 'mono', weight: 600, color: a });
  // eğri
  ctx.save(); ctx.strokeStyle = b; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = b; ctx.shadowBlur = 10;
  ctx.beginPath();
  for (let i = 0; i <= 100; i++) {
    const w = wMin + ((wMax - wMin) * i) / 100;
    const z = EM.microstripZ0({ w, h: ex.h, t: ex.t, er: ex.er });
    const px = mapX(w), py = mapY(clamp(z, zMin, zMax));
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke(); ctx.restore();
  // çalışma noktası (hafifçe salınır)
  const wNow = ex.w + Math.sin(c * 0.9) * 0.012;
  const zNow = EM.microstripZ0({ w: wNow, h: ex.h, t: ex.t, er: ex.er });
  D.line(ctx, mapX(wNow), mapY(zNow), mapX(wNow), gy + gh, { color: 'rgba(255,255,255,0.25)', lw: 1.1, dash: [3, 4] });
  D.line(ctx, gx, mapY(zNow), mapX(wNow), mapY(zNow), { color: 'rgba(255,255,255,0.25)', lw: 1.1, dash: [3, 4] });
  D.glowDot(ctx, mapX(wNow), mapY(zNow), 5.5, '#fff', 16, 1);
  D.tag(ctx, mapX(wNow), mapY(zNow) - 22, `w ${fmt(wNow, 2)} mm → ${fmt(zNow, 1)} Ω`, { color: '#07120a', bg: a, size: 10, weight: 700, align: 'center', padX: 7, padY: 4, r: 6 });
  D.paragraph(ctx, 'h iki katına çıkarsa 50 Ω için iz genişliği de yaklaşık iki katına çıkar; Dk artarsa aynı genişlikte empedans düşer.', 1170, 626, 348, { size: 11.6, color: 'rgba(214,228,246,0.68)', lh: 1.45, maxLines: 3 });
}

// ===========================================================================
// SAHNE 3 — Stripline: İki Düzlem Arasında
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Stripline: İki Düzlem Arasında', 'İç sinyal katmanı iki referans düzleminin arasına gömülür: homojen dielektrik, mükemmel ekranlama, öngörülebilir empedans.');
  const c = clock;
  const ex = { w: 0.108, b: 0.36, t: 0.035, er: 4.3 };
  const z0 = EM.striplineZ0(ex);
  const tpd = EM.propDelayPsPerMm(ex.er);

  // Sol: kesit
  D.panel(ctx, 60, 200, 700, 490, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, 'STRIPLINE KESİTİ — İKİ DÜZLEM ARASINDA', { color: '#07120a', bg: a, size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.7 });
  const sx = 130, sy = 280, sw = 560, sh = 310;
  // dielektrik
  const sg = ctx.createLinearGradient(0, sy, 0, sy + sh);
  sg.addColorStop(0, 'rgba(110,80,34,0.86)'); sg.addColorStop(1, 'rgba(58,40,17,0.9)');
  D.roundRect(ctx, sx, sy + 20, sw, sh - 40, 4); ctx.fillStyle = sg; ctx.fill();
  ctx.save(); D.roundRect(ctx, sx, sy + 20, sw, sh - 40, 4); ctx.clip();
  ctx.strokeStyle = 'rgba(255,235,190,0.1)'; ctx.lineWidth = 1;
  for (let yy = sy + 36; yy < sy + sh - 20; yy += 18) { ctx.beginPath(); ctx.moveTo(sx, yy); ctx.lineTo(sx + sw, yy); ctx.stroke(); }
  for (let xx = sx + 20; xx < sx + sw; xx += 26) { ctx.beginPath(); ctx.moveTo(xx, sy + 20); ctx.lineTo(xx, sy + sh - 20); ctx.stroke(); }
  ctx.restore();
  // üst ve alt düzlemler
  D.roundRect(ctx, sx, sy, sw, 22, 4); ctx.fillStyle = '#f6d36b'; ctx.fill();
  D.roundRect(ctx, sx, sy + sh - 22, sw, 22, 4); ctx.fillStyle = '#f6d36b'; ctx.fill();
  D.text(ctx, 'L2 · GND düzlemi', sx + 12, sy - 10, { size: 11, family: 'mono', weight: 600, color: '#f6d36b' });
  D.text(ctx, 'L4 · PWR / GND düzlemi', sx + 12, sy + sh + 34, { size: 11, family: 'mono', weight: 600, color: '#f6d36b' });
  // orta iz
  const midY = sy + sh / 2, traceW = 60, traceH = 16;
  ctx.save(); ctx.shadowColor = '#fbbf24'; ctx.shadowBlur = 16;
  D.roundRect(ctx, sx + sw / 2 - traceW / 2, midY - traceH / 2, traceW, traceH, 2); ctx.fillStyle = '#f6b64e'; ctx.fill();
  ctx.restore();
  // alan çizgileri: tamamı dielektrikte, üst ve alt düzlemlere dik
  for (let i = 0; i < 12; i++) {
    const side = i % 2 ? 1 : -1; // üst/alt
    const k = (i + 1) / 13;
    const fade = 0.34 + 0.34 * Math.sin(c * 1.8 + i * 0.9);
    const tx = sx + sw / 2 - traceW / 2 + k * traceW;
    const targetX = sx + sw / 2 + (k - 0.5) * 250;
    ctx.strokeStyle = withAlpha('#5ad7e8', fade); ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(tx, midY + side * traceH / 2);
    ctx.quadraticCurveTo(lerp(tx, targetX, 0.4), midY + side * 70, targetX, side < 0 ? sy + 22 : sy + sh - 22);
    ctx.stroke();
  }
  // ilerleyen dalga (iz üzerinde sağa doğru)
  const wx = sx + 40 + mod(c * 0.3, 1) * (sw - 80);
  D.glowDot(ctx, wx, midY, 4.6, '#fff3c4', 16, 0.9);
  D.line(ctx, wx, sy + 26, wx, sy + sh - 26, { color: withAlpha(a, 0.16), lw: 1.2, dash: [3, 6] });
  // ölçüler
  D.line(ctx, sx - 26, sy + 22, sx - 26, sy + sh - 22, { color: a, lw: 1.5 });
  D.line(ctx, sx - 32, sy + 22, sx - 20, sy + 22, { color: a, lw: 1.5 });
  D.line(ctx, sx - 32, sy + sh - 22, sx - 20, sy + sh - 22, { color: a, lw: 1.5 });
  D.text(ctx, 'b = 0,36 mm', sx + 14, midY - 10, { size: 11.5, family: 'mono', weight: 700, color: a });
  D.text(ctx, 'w = 0,108 mm', sx + sw / 2, midY - 22, { size: 11, family: 'mono', weight: 600, color: '#f6d36b', align: 'center' });
  D.text(ctx, 't = 35 µm', sx + sw / 2 + 86, midY + 4, { size: 10.5, family: 'mono', color: 'rgba(246,211,107,0.8)' });
  D.text(ctx, 'Alan tamamen homojen dielektrikte → εeff = εr', sx + sw / 2, sy + sh + 64, { size: 12, family: 'mono', color: 'rgba(226,240,252,0.78)', align: 'center' });

  // Orta: formül ve sayısal örnek
  D.panel(ctx, 784, 200, 372, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'STRIPLINE EMPEDANSI', 806, 232, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.1 });
  D.panel(ctx, 806, 250, 328, 110, { fill: 'rgba(163,230,53,0.08)', stroke: 'rgba(163,230,53,0.3)', r: 12 });
  D.text(ctx, 'Z₀ =', 822, 284, { size: 14, family: 'mono', weight: 700, color: a });
  D.text(ctx, '60 / √εr', 870, 282, { size: 16, family: 'mono', weight: 600, color: '#f5f9fe' });
  D.text(ctx, '× ln( 4·b / (0,67·π·(0,8·w + t)) )', 822, 328, { size: 12.6, family: 'mono', weight: 600, color: '#f5f9fe', maxWidth: 300 });
  const rows = [
    ['b (düzlem arası)', '0,360 mm'],
    ['w (50 Ω için)', `${fmt(ex.w, 3)} mm`],
    ['Z₀ kontrol', `${fmt(z0, 1)} Ω`],
    ['εeff', `${fmt(ex.er, 1)} (tam dielektrik)`],
    ['t_pd', `${fmt(tpd, 2)} ps/mm`],
  ];
  rows.forEach(([k, v], i) => {
    const y = 398 + i * 42;
    const ap = ep(u, 0.1 + i * 0.07, 0.28 + i * 0.07);
    D.text(ctx, k, 808, y, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(206,224,244,0.56)', alpha: 0.35 + 0.65 * ap });
    D.text(ctx, v, 1118, y, { size: 13, family: 'mono', weight: 700, color: i === 2 ? a : '#f2f7fd', align: 'right', alpha: 0.35 + 0.65 * ap });
    D.line(ctx, 808, y + 12, 1136, y + 12, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });
  D.text(ctx, 'Daha yavaş (6,9 ps/mm) ama daha sessiz ve daha dar iz.', 806, 648, { size: 11, family: 'body', color: 'rgba(214,228,246,0.62)', maxWidth: 330 });

  // Sağ: karşılaştırma
  D.panel(ctx, 1176, 200, 364, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'MİKROŞERİT vs STRIPLINE', 1198, 232, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const comp = [
    ['Dielektrik', 'Hava + FR-4', 'Tamamen FR-4'],
    ['εeff', fmt(EM.microstripEeff({ w: 0.335, h: 0.2, er: 4.3 }), 2), '4,30'],
    ['t_pd', '5,99 ps/mm', '6,92 ps/mm'],
    ['50 Ω iz', '0,335 mm', '0,108 mm'],
    ['Ekranlama', 'Zayıf (dış yüz)', 'Mükemmel'],
    ['Yayılan EMI', 'Daha yüksek', 'Çok düşük'],
    ['Üretim', 'Tek lamine', 'Çok katman pres'],
  ];
  comp.forEach(([k, m, s], i) => {
    const y = 276 + i * 48;
    const ap = ep(u, 0.08 + i * 0.05, 0.24 + i * 0.05);
    ctx.save(); ctx.globalAlpha = 0.3 + 0.7 * ap;
    D.text(ctx, k, 1198, y, { size: 11.5, body: 600, family: 'body', color: 'rgba(214,228,246,0.62)' });
    D.text(ctx, m, 1198, y + 19, { size: 11.8, family: 'mono', weight: 600, color: '#f6d36b' });
    D.text(ctx, s, 1388, y + 19, { size: 11.8, family: 'mono', weight: 600, color: a });
    ctx.restore();
  });
  D.text(ctx, 'MİKROŞERİT', 1198, 652, { size: 10, family: 'mono', weight: 700, color: '#f6d36b', ls: 0.8 });
  D.text(ctx, 'STRIPLINE', 1388, 652, { size: 10, family: 'mono', weight: 700, color: a, ls: 0.8 });
}

// ===========================================================================
// SAHNE 4 — Diferansiyel Çift: 90 ve 100 Ω
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Diferansiyel Çift: 90 ve 100 Ω', 'İki iz zıt yönde sürülür; yakınlaştıkça kuplaj artar, diferansiyel empedans düşer. USB 90 Ω, Ethernet 100 Ω, PCIe 85 Ω ister.');
  const c = clock;
  const ex = { w: 0.25, s: 0.15, h: 0.2, t: 0.035, er: 4.3 };
  const z0 = EM.microstripZ0(ex);
  const zd = EM.diffMicrostripZdiff({ Z0: z0, s: ex.s, h: ex.h });

  // Sol: kesit + üstten görünüm
  D.panel(ctx, 60, 200, 660, 490, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, 'KENARDAN KUPLAJLI DİFERANSİYEL ÇİFT', { color: '#0b0a1f', bg: '#a78bfa', size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.7 });
  // üstten: iki iz
  const tx = 110, ty = 270, tw = 560;
  D.roundRect(ctx, tx, ty, tw, 120, 10); ctx.fillStyle = 'rgba(47,95,60,0.45)'; ctx.fill(); ctx.strokeStyle = 'rgba(163,230,53,0.3)'; ctx.lineWidth = 1.2; ctx.stroke();
  const tr1Y = ty + 36, tr2Y = ty + 76;
  ctx.save(); ctx.shadowColor = '#a78bfa'; ctx.shadowBlur = 12;
  D.roundRect(ctx, tx + 20, tr1Y, tw - 40, 16, 4); ctx.fillStyle = '#b79cff'; ctx.fill();
  D.roundRect(ctx, tx + 20, tr2Y, tw - 40, 16, 4); ctx.fillStyle = '#b79cff'; ctx.fill();
  ctx.restore();
  // zıt yönlü akım okları
  P.flowAlong(ctx, [[tx + 30, tr1Y + 8], [tx + tw - 30, tr1Y + 8]], c, { count: 4, speed: 0.34, color: '#ffffff', size: 3.6, shape: 'arrow' });
  P.flowAlong(ctx, [[tx + tw - 30, tr2Y + 8], [tx + 30, tr2Y + 8]], c, { count: 4, speed: 0.34, color: '#ffffff', size: 3.6, shape: 'arrow' });
  D.text(ctx, 'D+  →', tx + 22, tr1Y - 8, { size: 11.5, family: 'mono', weight: 700, color: '#d9ccff' });
  D.text(ctx, 'D−  ←', tx + tw - 22, tr2Y - 8, { size: 11.5, family: 'mono', weight: 700, color: '#d9ccff', align: 'right' });
  D.text(ctx, 'zıt yönlü akımlar · ortak mod gürültü reddedilir', tx + tw / 2, ty + 108, { size: 11, family: 'body', color: 'rgba(224,234,250,0.7)', align: 'center' });
  // kesit
  const cx = 130, cy = 432, cw = 520, ch = 170;
  const sg = ctx.createLinearGradient(0, cy, 0, cy + ch);
  sg.addColorStop(0, 'rgba(110,80,34,0.86)'); sg.addColorStop(1, 'rgba(58,40,17,0.9)');
  D.roundRect(ctx, cx, cy + 18, cw, ch - 36, 4); ctx.fillStyle = sg; ctx.fill();
  D.roundRect(ctx, cx, cy + ch - 18, cw, 18, 3); ctx.fillStyle = '#f6d36b'; ctx.fill();
  D.text(ctx, 'GND (L2)', cx + 10, cy + ch + 12, { size: 10.5, family: 'mono', weight: 600, color: '#f6d36b' });
  // iki iz
  const tw1 = 58, gapPx = 34, centerX = cx + cw / 2;
  ctx.save(); ctx.shadowColor = '#a78bfa'; ctx.shadowBlur = 12;
  D.roundRect(ctx, centerX - gapPx / 2 - tw1, cy + 18 - 14, tw1, 14, 2); ctx.fillStyle = '#b79cff'; ctx.fill();
  D.roundRect(ctx, centerX + gapPx / 2, cy + 18 - 14, tw1, 14, 2); ctx.fillStyle = '#b79cff'; ctx.fill();
  ctx.restore();
  // kuplaj alanı (iki iz arasında)
  for (let i = 0; i < 8; i++) {
    const yy = cy + 36 + i * 14;
    const fade = 0.3 + 0.35 * Math.sin(c * 2 + i * 0.8);
    ctx.strokeStyle = withAlpha('#a78bfa', fade); ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(centerX - gapPx / 2 + 6, cy + 5); ctx.quadraticCurveTo(centerX, yy, centerX + gapPx / 2 - 6, cy + 5); ctx.stroke();
  }
  // ölçüler
  P.dimBar(ctx, centerX - gapPx / 2 - tw1, centerX - gapPx / 2 - tw1 + tw1, cy - 34, 'w = 0,25', { color: '#a78bfa', size: 10, side: 'up' });
  P.dimBar(ctx, centerX - gapPx / 2, centerX + gapPx / 2, cy - 34, 's = 0,15', { color: a, size: 10, side: 'up' });
  D.line(ctx, cx + cw + 14, cy + 18, cx + cw + 14, cy + ch - 18, { color: a, lw: 1.4 });
  D.text(ctx, 'h = 0,20', cx + cw + 22, cy + ch / 2 + 4, { size: 10.5, family: 'mono', weight: 600, color: a });
  D.text(ctx, 'FR-4 · εr 4,3', cx + 12, cy + 90, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(240,214,165,0.8)' });

  // Orta: formül + canlı değerler
  D.panel(ctx, 744, 200, 410, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'DİFERANSİYEL EMPEDANS', 766, 232, { size: 11, family: 'mono', weight: 600, color: '#a78bfa', ls: 1.1 });
  D.panel(ctx, 766, 250, 366, 112, { fill: 'rgba(167,139,250,0.09)', stroke: 'rgba(167,139,250,0.32)', r: 12 });
  D.text(ctx, 'Zdiff = 2·Z₀·(1 − 0,48·e^(−0,96·s/h))', 782, 292, { size: 13.5, family: 'mono', weight: 600, color: '#f5f9fe', maxWidth: 334 });
  D.text(ctx, 'IPC-2141 · kenardan kuplajlı mikroşerit', 782, 322, { size: 10.2, family: 'mono', color: 'rgba(206,224,244,0.52)' });
  D.text(ctx, 'Tek iz: Z₀ = 87/√(εr+1,41)·ln(5,98h/(0,8w+t))', 782, 344, { size: 10.4, family: 'mono', color: 'rgba(206,224,244,0.6)' });
  const rows = [
    ['Tek iz Z₀ (w 0,25)', `${fmt(z0, 2)} Ω`],
    ['s/h oranı', `${fmt(ex.s / ex.h, 2)}`],
    ['Zdiff (s 0,15 mm)', `${fmt(zd, 1)} Ω ≈ 90 Ω`],
    ['Yayılma gecikmesi', `${fmt(EM.propDelayPsPerMm(EM.microstripEeff(ex)), 2)} ps/mm`],
  ];
  rows.forEach(([k, v], i) => {
    const y = 402 + i * 46;
    const ap = ep(u, 0.1 + i * 0.07, 0.28 + i * 0.07);
    D.text(ctx, k, 768, y, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(206,224,244,0.56)', alpha: 0.35 + 0.65 * ap });
    D.text(ctx, v, 1132, y, { size: 14, family: 'mono', weight: 700, color: i === 2 ? a : '#f2f7fd', align: 'right', alpha: 0.35 + 0.65 * ap });
    D.line(ctx, 768, y + 12, 1132, y + 12, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });
  D.panel(ctx, 766, 596, 366, 74, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
  D.text(ctx, 'ALTIN KURAL', 782, 620, { size: 10, family: 'mono', weight: 700, color: '#fbbf24', ls: 1 });
  D.paragraph(ctx, 's küçülürse Zdiff düşer; w büyürse Z₀ düşer, Zdiff de düşer. Hedef empedans için w ve s birlikte seçilir.', 782, 640, 336, { size: 11.2, color: 'rgba(214,228,246,0.72)', lh: 1.4, maxLines: 2 });

  // Sağ: Zdiff - s eğrisi
  D.panel(ctx, 1170, 200, 370, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'Zdiff — BOŞLUK s (h 0,20 · w 0,25)', 1190, 232, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 0.7 });
  const gx = 1218, gy = 264, gw = 276, gh = 270;
  D.axes(ctx, gx, gy, gw, gh, { xLabel: 's (mm)', yLabel: 'Zdiff (Ω)', gridX: 4, gridY: 4, xTicks: [{ p: 0, l: '0,08' }, { p: 0.5, l: '0,21' }, { p: 1, l: '0,34' }], yTicks: [{ p: 0, l: '75' }, { p: 0.5, l: '95' }, { p: 1, l: '115' }], labelColor: 'rgba(214,228,246,0.5)' });
  const sMin = 0.08, sMax = 0.34, zdMin = 75, zdMax = 115;
  const mapX = (s) => gx + ((s - sMin) / (sMax - sMin)) * gw;
  const mapY = (z) => gy + gh - ((z - zdMin) / (zdMax - zdMin)) * gh;
  [90, 100].forEach((zt, i) => {
    D.line(ctx, gx, mapY(zt), gx + gw, mapY(zt), { color: withAlpha(i ? '#f6d36b' : '#a78bfa', 0.55), lw: 1.2, dash: [4, 5] });
    D.text(ctx, `${zt} Ω`, gx + gw - 4, mapY(zt) - 6, { size: 10, family: 'mono', weight: 600, color: i ? '#f6d36b' : '#c4b5fd', align: 'right' });
  });
  ctx.save(); ctx.strokeStyle = '#a78bfa'; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = '#a78bfa'; ctx.shadowBlur = 10;
  ctx.beginPath();
  for (let i = 0; i <= 100; i++) {
    const s = sMin + ((sMax - sMin) * i) / 100;
    const z = EM.diffMicrostripZdiff({ Z0: z0, s, h: ex.h });
    const px = mapX(s), py = mapY(clamp(z, zdMin, zdMax));
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke(); ctx.restore();
  const sNow = ex.s + Math.sin(c * 0.8) * 0.018;
  const zdNow = EM.diffMicrostripZdiff({ Z0: z0, s: sNow, h: ex.h });
  D.line(ctx, mapX(sNow), mapY(zdNow), mapX(sNow), gy + gh, { color: 'rgba(255,255,255,0.22)', lw: 1, dash: [3, 4] });
  D.glowDot(ctx, mapX(sNow), mapY(zdNow), 5.2, '#fff', 14, 1);
  D.tag(ctx, mapX(sNow), mapY(zdNow) + 24, `s ${fmt(sNow, 2)} → ${fmt(zdNow, 1)} Ω`, { color: '#07120a', bg: a, size: 9.6, weight: 700, align: 'center', padX: 6, padY: 4, r: 6 });
  // hedef kartları
  const std = [['USB 2.0 HS', '90 Ω', '#a78bfa'], ['Ethernet / LVDS', '100 Ω', '#f6d36b'], ['PCIe', '85 Ω', '#5ad7e8']];
  std.forEach(([n, v, col], i) => {
    const y = 566 + i * 34;
    D.circle(ctx, 1198, y, 4.5, { fill: col });
    D.text(ctx, n, 1210, y + 4, { size: 11.2, family: 'body', weight: 600, color: 'rgba(222,234,248,0.78)' });
    D.text(ctx, v, 1518, y + 4, { size: 12, family: 'mono', weight: 700, color: col, align: 'right' });
  });
}

// ===========================================================================
// SAHNE 5 — Empedans Ölçümü ve Tolerans
// ===========================================================================
function scene5(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Empedans Ölçümü ve Tolerans', 'Üretici panel kenarındaki kuplonu TDR ile ölçer; yansıma yoksa empedans hedefte, tolerans içindedir.');
  const c = clock;

  // Sol: TDR osiloskop ekranı
  P.scopeBox(ctx, 60, 200, 900, 410, { label: 'TDR · EMPEDANS PROFİLİ', accent: b, color: b });
  const ox = 100, oy = 252, ow = 820, oh = 320;
  const zMin = 35, zMax = 65;
  const mapY = (z) => oy + oh - ((z - zMin) / (zMax - zMin)) * oh;
  // tolerans bandı ±%10 (45–55)
  ctx.save();
  ctx.fillStyle = withAlpha(a, 0.09); ctx.fillRect(ox, mapY(55), ow, mapY(45) - mapY(55));
  ctx.strokeStyle = withAlpha(a, 0.35); ctx.lineWidth = 1.2; ctx.setLineDash([6, 6]);
  ctx.beginPath(); ctx.moveTo(ox, mapY(55)); ctx.lineTo(ox + ow, mapY(55)); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(ox, mapY(45)); ctx.lineTo(ox + ow, mapY(45)); ctx.stroke();
  ctx.restore();
  D.line(ctx, ox, mapY(50), ox + ow, mapY(50), { color: withAlpha('#f6d36b', 0.55), lw: 1.4, dash: [3, 5] });
  D.text(ctx, '55 Ω', ox + 6, mapY(55) - 7, { size: 10, family: 'mono', color: a });
  D.text(ctx, '50 Ω hedef', ox + 6, mapY(50) - 7, { size: 10, family: 'mono', color: '#f6d36b' });
  D.text(ctx, '45 Ω', ox + 6, mapY(45) + 15, { size: 10, family: 'mono', color: a });
  D.text(ctx, '±%10 tolerans bandı', ox + ow - 8, mapY(55) - 8, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.55)', align: 'right' });
  // TDR eğrisi: 50Ω hattı, hafif dalgalanma, sonra via/pad süreksizliği (kapasitif dip) ve geri dönüş
  const zAt = (s) => {
    let z = 50 + Math.sin(s * 38 + c * 0.8) * 0.55 + Math.sin(s * 90) * 0.22;
    // başlangıç yükselmesi
    if (s < 0.06) z = lerp(38, 50, s / 0.06);
    // via kapasitif çentik @0.62
    z -= 3.4 * Math.exp(-Math.pow((s - 0.62) / 0.028, 2));
    // stub endüktif tepe @0.74
    z += 2.2 * Math.exp(-Math.pow((s - 0.74) / 0.03, 2));
    // son yükleme
    if (s > 0.93) z = lerp(z, 50, clamp((s - 0.93) / 0.05, 0, 1));
    return z;
  };
  const drawTdr = (sMax, col, lw, glow = 0) => {
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; if (glow) { ctx.shadowColor = col; ctx.shadowBlur = glow; }
    ctx.beginPath();
    const n = Math.round(260 * sMax);
    for (let i = 0; i <= n; i++) {
      const s = (i / 260);
      const px = ox + s * ow, py = mapY(zAt(s));
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke(); ctx.restore();
  };
  const trace = ep(u, 0.03, 0.55);
  drawTdr(trace, b, 2.8, 12);
  // ölçüm işaretçisi (akan)
  const sMark = 0.2 + mod(c * 0.08, 1) * 0.72;
  const zMark = zAt(sMark);
  D.line(ctx, ox + sMark * ow, oy, ox + sMark * ow, oy + oh, { color: 'rgba(255,255,255,0.28)', lw: 1.1, dash: [4, 4] });
  D.glowDot(ctx, ox + sMark * ow, mapY(zMark), 4.6, '#fff', 12, 1);
  // eksen etiketleri
  D.text(ctx, '0', ox, oy + oh + 24, { size: 10.5, family: 'mono', color: 'rgba(214,228,246,0.5)' });
  D.text(ctx, 'zaman / mesafe →', ox + ow, oy + oh + 24, { size: 10.5, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'right' });
  [40, 45, 50, 55, 60].forEach((z) => D.text(ctx, `${z}`, ox - 10, mapY(z), { size: 10, family: 'mono', color: 'rgba(214,228,246,0.45)', align: 'right', baseline: 'middle' }));
  // çentik açıklaması
  D.line(ctx, ox + 0.62 * ow, mapY(47) - 16, ox + 0.62 * ow + 40, oy + 40, { color: 'rgba(251,113,133,0.7)', lw: 1.2 });
  D.tag(ctx, ox + 0.62 * ow + 46, oy + 34, 'via kapasitif çentik', { color: '#ffe4e6', bg: 'rgba(251,113,133,0.16)', border: 'rgba(251,113,133,0.4)', size: 10, padX: 8, padY: 4 });
  D.line(ctx, ox + 0.74 * ow, mapY(51) - 10, ox + 0.74 * ow + 50, oy + 76, { color: 'rgba(251,191,36,0.7)', lw: 1.2 });
  D.tag(ctx, ox + 0.74 * ow + 56, oy + 72, 'stub endüktif tepe', { color: '#fff3cf', bg: 'rgba(251,191,36,0.14)', border: 'rgba(251,191,36,0.38)', size: 10, padX: 8, padY: 4 });

  // Alt: hedef tablosu
  D.panel(ctx, 60, 626, 900, 76, { fill: 'rgba(8,14,25,0.82)', stroke: 'rgba(255,255,255,0.09)', r: 14 });
  D.text(ctx, 'YAYGIN HEDEFLER', 84, 654, { size: 10.5, family: 'mono', weight: 700, color: a, ls: 1.1 });
  const tg = [['Tek uçlu', '50 Ω'], ['USB 2.0 HS', '90 Ω'], ['Ethernet / LVDS', '100 Ω'], ['PCIe', '85 Ω']];
  tg.forEach(([k, v], i) => {
    const x = 270 + i * 170;
    D.text(ctx, k, x, 654, { size: 10.5, family: 'body', color: 'rgba(214,228,246,0.62)' });
    D.text(ctx, v, x, 682, { size: 16, family: 'mono', weight: 700, color: '#f5f9fe' });
  });

  // Sağ: kuplon ve süreç
  D.panel(ctx, 990, 200, 550, 502, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'PANEL + TEST KUPLONU', 1014, 232, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.1 });
  // panel çizimi
  D.roundRect(ctx, 1014, 254, 500, 190, 12); ctx.fillStyle = 'rgba(47,95,60,0.32)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.35); ctx.lineWidth = 1.4; ctx.stroke();
  // 4 küçük kart + kuplon şeridi
  for (let i = 0; i < 4; i++) {
    const bx = 1034 + (i % 2) * 170, by = 274 + Math.floor(i / 2) * 80;
    D.roundRect(ctx, bx, by, 150, 64, 6); ctx.fillStyle = 'rgba(10,22,16,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.3); ctx.lineWidth = 1; ctx.stroke();
    D.text(ctx, `KART ${i + 1}`, bx + 10, by + 20, { size: 9.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.56)' });
    for (let k = 0; k < 3; k++) D.line(ctx, bx + 10, by + 32 + k * 8, bx + 110 - k * 14, by + 32 + k * 8, { color: withAlpha(a, 0.35), lw: 1.5 });
  }
  // kuplon (sağ şerit)
  D.roundRect(ctx, 1392, 274, 104, 144, 6); ctx.fillStyle = 'rgba(90,215,232,0.14)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.55); ctx.lineWidth = 1.2; ctx.stroke();
  D.text(ctx, 'KUPLON', 1444, 294, { size: 10, family: 'mono', weight: 700, color: b, align: 'center' });
  // kuplon üzerindeki test izleri ve akan sinyal
  const ct = [[1404, 316], [1480, 316], [1480, 344], [1404, 344], [1404, 372], [1480, 372]];
  ct.forEach((p, i) => { if (i % 2 === 0) D.line(ctx, p[0], p[1], ct[i + 1][0], ct[i + 1][1], { color: withAlpha(b, 0.8), lw: 2.4 }); });
  P.flowAlong(ctx, [[1404, 316], [1480, 316]], c, { count: 2, speed: 0.5, color: '#fff', size: 3 });
  P.flowAlong(ctx, [[1404, 344], [1480, 344]], c, { count: 2, speed: 0.5, color: '#fff', size: 3, offset: 0.3 });
  D.text(ctx, '50 Ω · 90 Ω çift · 100 Ω çift hatları', 1444, 402, { size: 8.6, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'center' });

  // süreç adımları
  const steps = [
    ['1', 'Kuplon kartlarla aynı stackup ve kurallarla çizilir.'],
    ['2', 'TDR basamak darbesi gönderir; yansımadan Z(s) profili çıkar.'],
    ['3', 'Γ = (Z_L − Z₀)/(Z_L + Z₀); yansıma büyüklüğü süreksizliği verir.'],
    ['4', 'Sonuç ±%10 (gerekirse ±%5) tolerans içinde değilse lot düzeltilir.'],
  ];
  steps.forEach(([n, txt], i) => {
    const y = 474 + i * 52;
    const ap = ep(u, 0.12 + i * 0.07, 0.3 + i * 0.07);
    D.circle(ctx, 1032, y + 4, 13, { fill: withAlpha(a, 0.14), stroke: withAlpha(a, 0.5), lw: 1.3, alpha: 0.3 + 0.7 * ap });
    D.text(ctx, n, 1032, y + 8, { size: 12, family: 'mono', weight: 700, color: a, align: 'center', alpha: 0.3 + 0.7 * ap });
    D.paragraph(ctx, txt, 1056, y + 9, 464, { size: 12, weight: 500, color: 'rgba(222,234,248,0.8)', lh: 1.4, maxLines: 2, alpha: 0.3 + 0.7 * ap });
  });
}

export function renderCh03(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else if (E.sceneIndex === 3) scene4(E);
  else scene5(E);
}
