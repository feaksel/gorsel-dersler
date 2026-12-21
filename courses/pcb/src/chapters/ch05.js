// Bölüm 05 — Güç Bütünlüğü (4 sahne)
import * as D from '../engine/draw.js';
import * as P from '../engine/pcb.js';
import * as EM from '../engine/em.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const fmt = (n, d = 1) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d }).replace('-', '−');

// ===========================================================================
// SAHNE 1 — PDN: Güç Bir İletim Hattıdır
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('PDN: Güç Bir İletim Hattıdır', 'Regülatörden yonganın çekirdeğine uzanan güç yolu; düzlemler, viaslar ve kondansatörlerle pasif bir devre gibi tasarlanır.');
  const c = clock;
  const y0 = 300;

  // Zincir: VRM → bulk → düzlemler → decoupling → yonga
  const nodes = [
    { x: 128, w: 150, label: 'VRM', sub: '12 V → 1,0 V', col: '#fb7185' },
    { x: 330, w: 158, label: 'TOPLU KAP.', sub: '470 µF · ESR 20 mΩ', col: '#fbbf24' },
    { x: 540, w: 236, label: 'GÜÇ / GND DÜZLEMİ', sub: 'L3 1V2 · L2 GND · geniş bakır', col: a },
    { x: 832, w: 190, label: 'DECOUPLING', sub: '100 nF × 12 · 1 µF × 4', col: b },
    { x: 1082, w: 170, label: 'VIA’lar', sub: 'kısa · çok sayıda', col: '#f6d36b' },
    { x: 1310, w: 196, label: 'YONGA', sub: 'çekirdek yükü · 10 A', col: '#a78bfa' },
  ];
  // ana güç hattı
  D.line(ctx, 88, y0, 1512, y0, { color: withAlpha(a, 0.28), lw: 16 });
  D.line(ctx, 88, y0, 1512, y0, { color: '#f6b64e', lw: 3.4, glow: 10 });
  const mainPath = [[88, y0], [1512, y0]];
  P.flowAlong(ctx, mainPath, c, { count: 14, speed: 0.18, color: '#fff6d8', size: 4.2, tail: 3, sizeEnds: false });
  // dönüş hattı
  D.line(ctx, 88, y0 + 96, 1512, y0 + 96, { color: withAlpha(b, 0.3), lw: 12 });
  D.line(ctx, 88, y0 + 96, 1512, y0 + 96, { color: b, lw: 2.4 });
  P.flowAlong(ctx, [[1512, y0 + 96], [88, y0 + 96]], c, { count: 10, speed: 0.18, color: '#d6fbff', size: 3.6, tail: 2, sizeEnds: false });
  D.text(ctx, 'dönüş akımı (GND)', 1512, y0 + 128, { size: 11, family: 'mono', weight: 600, color: b, align: 'right' });

  nodes.forEach((n, i) => {
    const ap = ep(u, 0.03 + i * 0.07, 0.22 + i * 0.07);
    D.panel(ctx, n.x, 222, n.w, 62, { fill: D.mix('#08101c', n.col, 0.1), stroke: withAlpha(n.col, 0.5), r: 12, alpha: 0.3 + 0.7 * ap });
    D.text(ctx, n.label, n.x + n.w / 2, 248, { size: 12.5, family: 'mono', weight: 700, color: n.col, align: 'center', alpha: 0.3 + 0.7 * ap });
    D.text(ctx, n.sub, n.x + n.w / 2, 268, { size: 10.2, family: 'body', color: 'rgba(218,232,248,0.7)', align: 'center', alpha: 0.3 + 0.7 * ap });
    D.line(ctx, n.x + n.w / 2, 284, n.x + n.w / 2, y0, { color: withAlpha(n.col, 0.45), lw: 1.4, dash: [4, 4], alpha: 0.3 + 0.7 * ap });
    // dala bağlantı noktası
    D.circle(ctx, n.x + n.w / 2, y0, 6, { fill: '#0a121e', stroke: n.col, lw: 2, alpha: 0.3 + 0.7 * ap });
    const pulse = 0.5 + 0.5 * Math.sin(c * 2.4 - i * 0.9);
    D.circle(ctx, n.x + n.w / 2, y0, 10 + 5 * pulse, { stroke: withAlpha(n.col, 0.35 * (1 - pulse) + 0.1), lw: 1.4 });
  });

  // Alt sol: empedans eğrisi
  D.panel(ctx, 60, 476, 900, 214, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
  D.text(ctx, 'PDN EMPEDANSI vs FREKANS (log-log)', 82, 504, { size: 11, family: 'mono', weight: 600, color: a, ls: 0.8 });
  const gx = 108, gy = 520, gw = 560, gh = 132;
  // eksenler
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.28)', lw: 1.3 });
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.28)', lw: 1.3 });
  // hedef empedans çizgisi 5 mΩ
  const logZ = (z) => clamp((Math.log10(z) - Math.log10(0.001)) / 3, 0, 1); // 1 mΩ..1 Ω
  const ty = gy + gh - logZ(0.005) * gh;
  D.line(ctx, gx, ty, gx + gw, ty, { color: withAlpha('#fb7185', 0.8), lw: 1.6, dash: [6, 5] });
  D.text(ctx, 'Z_hedef = 5 mΩ', gx + gw - 4, ty - 8, { size: 10.5, family: 'mono', weight: 700, color: '#fb7185', align: 'right' });
  // PDN eğrisi: kapasitif düşüş, düzlem rezonansları, endüktif yükseliş
  const fMin = 1e3, fMax = 1e9;
  const mapX = (f) => gx + (Math.log10(f / fMin) / 6) * gw;
  const zPdn = (f) => {
    const fk = f / 1e3;
    const zc = 0.06 / Math.pow(fk, 0.72); // toplu + seramik
    const zl = 0.0012 * Math.pow(fk, 0.72); // via + paket endüktansı
    const res = 1 + 3.4 * Math.exp(-Math.pow((Math.log10(f) - 7.15) / 0.22, 2)) + 1.6 * Math.exp(-Math.pow((Math.log10(f) - 8.1) / 0.18, 2));
    return Math.max(0.0022, Math.sqrt(zc * zl) * res + 0.0022);
  };
  ctx.save(); ctx.strokeStyle = b; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = b; ctx.shadowBlur = 10;
  ctx.beginPath();
  for (let i = 0; i <= 220; i++) {
    const f = fMin * Math.pow(fMax / fMin, i / 220);
    const z = Math.min(zPdn(f), 1.2);
    const px = mapX(f), py = gy + gh - logZ(z) * gh;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke(); ctx.restore();
  // frekans işaretçisi
  const fm = fMin * Math.pow(fMax / fMin, 0.15 + mod(c * 0.05, 0.75));
  const zm = Math.min(zPdn(fm), 1.2);
  D.line(ctx, mapX(fm), gy, mapX(fm), gy + gh, { color: 'rgba(255,255,255,0.25)', lw: 1, dash: [3, 4] });
  D.glowDot(ctx, mapX(fm), gy + gh - logZ(zm) * gh, 4.6, '#fff', 12, 1);
  ['1 kHz', '1 MHz', '1 GHz'].forEach((l, i) => D.text(ctx, l, gx + [0, 280, 560][i], gy + gh + 20, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.5)', align: i === 0 ? 'left' : i === 2 ? 'right' : 'center' }));
  D.text(ctx, '|Z|', gx - 8, gy + 10, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'right' });
  // sağ not
  D.text(ctx, 'Bölge bölge', 704, 534, { size: 11, family: 'mono', weight: 700, color: a, ls: 0.7 });
  const legends = [
    ['1 kHz–100 kHz', 'VRM + toplu kondansatör', '#fb7185'],
    ['100 kHz–10 MHz', 'seramik decoupling', '#fbbf24'],
    ['10–300 MHz', 'düzlem kapasitansı + via', b],
    ['> 300 MHz', 'paket + yonga üstü C', '#a78bfa'],
  ];
  legends.forEach(([f, s, col], i) => {
    D.circle(ctx, 712, 560 + i * 28, 4.5, { fill: col });
    D.text(ctx, f, 724, 564 + i * 28, { size: 10.5, family: 'mono', weight: 600, color: col });
    D.text(ctx, s, 858, 564 + i * 28, { size: 11, family: 'body', color: 'rgba(218,232,248,0.72)' });
  });

  // Alt sağ: tasarım kuralları
  D.panel(ctx, 984, 476, 556, 214, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
  D.text(ctx, 'PDN TASARIM İLKELERİ', 1006, 504, { size: 11, family: 'mono', weight: 600, color: a, ls: 0.9 });
  const rules = [
    'Güç düzlemini kesintisiz ve geniş tut; dar boyunlardan kaçın.',
    'Kondansatörü yonganın güç pininin hemen yanına koy.',
    'Her kondansatöre kısa, geniş ve ayrı via’lar ver.',
    'Via ve ped endüktansı, kondansatörün kendi ESL’si kadar önemlidir.',
  ];
  rules.forEach((r, i) => {
    const y = 540 + i * 34;
    D.circle(ctx, 1014, y - 4, 8.5, { fill: withAlpha(a, 0.14), stroke: withAlpha(a, 0.5), lw: 1.2 });
    D.text(ctx, `${i + 1}`, 1014, y, { size: 9.5, family: 'mono', weight: 700, color: a, align: 'center' });
    D.text(ctx, r, 1034, y, { size: 11.8, family: 'body', color: 'rgba(224,236,250,0.82)', maxWidth: 492 });
  });
}

// ===========================================================================
// SAHNE 2 — Decoupling: Kapasitörün Frekans Dansı
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Decoupling: Kapasitörün Frekans Dansı', 'Gerçek kondansatör C, ESR ve ESL’nin seri birleşimidir; rezonansın altında kapasitif, üstünde endüktiftir.');
  const c = clock;
  const caps = [
    { name: '100 nF', C: 100e-9, ESR: 0.01, ESL: 0.5e-9, col: b },
    { name: '1 µF', C: 1e-6, ESR: 0.02, ESL: 0.7e-9, col: a },
    { name: '10 µF', C: 10e-6, ESR: 0.03, ESL: 1.0e-9, col: '#fbbf24' },
  ];

  // Sol: fiziksel model + yerleşim
  D.panel(ctx, 60, 200, 560, 490, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, 'GERÇEK KONDANSATÖR MODELİ', { color: '#06101a', bg: b, size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.7 });
  // seri devre: ESL - ESR - C
  const sy = 320, x0 = 104;
  D.line(ctx, x0, sy, 150, sy, { color: '#9fb4cc', lw: 2.4 });
  // ESL bobin
  ctx.save(); ctx.strokeStyle = '#a78bfa'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(162 + k * 24, sy, 12, Math.PI, 0); ctx.stroke(); }
  ctx.restore();
  D.text(ctx, 'ESL', 200, sy - 26, { size: 13, family: 'mono', weight: 700, color: '#a78bfa', align: 'center' });
  D.text(ctx, '0,5 nH', 200, sy + 30, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.7)', align: 'center' });
  D.line(ctx, 258, sy, 300, sy, { color: '#9fb4cc', lw: 2.4 });
  // ESR
  D.roundRect(ctx, 300, sy - 12, 60, 24, 4); ctx.fillStyle = 'rgba(8,14,25,0.9)'; ctx.fill(); ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 2.4; ctx.stroke();
  D.text(ctx, 'ESR', 330, sy - 26, { size: 13, family: 'mono', weight: 700, color: '#fb7185', align: 'center' });
  D.text(ctx, '10 mΩ', 330, sy + 34, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.7)', align: 'center' });
  D.line(ctx, 360, sy, 408, sy, { color: '#9fb4cc', lw: 2.4 });
  // C
  D.line(ctx, 408, sy - 24, 408, sy + 24, { color: b, lw: 4 });
  D.line(ctx, 430, sy - 24, 430, sy + 24, { color: b, lw: 4 });
  D.line(ctx, 430, sy, 482, sy, { color: '#9fb4cc', lw: 2.4 });
  D.text(ctx, 'C', 419, sy - 40, { size: 13, family: 'mono', weight: 700, color: b, align: 'center' });
  D.text(ctx, '100 nF', 419, sy + 48, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.7)', align: 'center' });

  // Empedans formülü
  D.panel(ctx, 84, 404, 512, 76, { fill: 'rgba(5,10,18,0.66)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
  D.text(ctx, 'Z(f) = ESR + j( 2πf·ESL − 1/(2πf·C) )', 102, 438, { size: 15.5, family: 'mono', weight: 600, color: '#f5f9fe' });
  D.text(ctx, 'SRF = 1 / (2π√(ESL·C))   →   bu noktada |Z| = ESR', 102, 464, { size: 12, family: 'mono', color: 'rgba(214,228,246,0.7)' });

  // Montaj döngüsü: doğru vs yanlış yerleşim
  const drawMount = (x, good) => {
    const yy = 524;
    D.panel(ctx, x, 500, 232, 180, { fill: 'rgba(255,255,255,0.03)', stroke: good ? withAlpha(a, 0.4) : withAlpha('#fb7185', 0.4), r: 12 });
    D.text(ctx, good ? 'DOĞRU: kısa döngü' : 'YANLIŞ: uzun döngü', x + 14, yy - 4, { size: 10.5, family: 'mono', weight: 700, color: good ? a : '#fb7185' });
    // pad'ler ve via'lar
    const padY = yy + 32;
    D.roundRect(ctx, x + 30, padY, 34, 16, 3); ctx.fillStyle = '#f6d36b'; ctx.fill();
    D.roundRect(ctx, x + 112, padY, 34, 16, 3); ctx.fillStyle = '#f6d36b'; ctx.fill();
    // düzlem
    D.roundRect(ctx, x + 22, padY + 62, 190, 14, 4); ctx.fillStyle = 'rgba(90,215,232,0.25)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.5); ctx.lineWidth = 1; ctx.stroke();
    D.text(ctx, 'GND düzlemi', x + 26, padY + 94, { size: 9.5, family: 'mono', color: b });
    if (good) {
      D.line(ctx, x + 47, padY + 16, x + 47, padY + 62, { color: a, lw: 5 });
      D.line(ctx, x + 129, padY + 16, x + 129, padY + 62, { color: a, lw: 5 });
    } else {
      // uzun dolambaçlı yollar
      P.strokePolyline(ctx, [[x + 47, padY + 16], [x + 47, padY + 38], [x + 190, padY + 38], [x + 190, padY + 62]], { color: '#fb7185', lw: 3, dash: [5, 4] });
      P.strokePolyline(ctx, [[x + 129, padY + 16], [x + 129, padY + 50], [x + 204, padY + 50], [x + 204, padY + 62]], { color: '#fb7185', lw: 3, dash: [5, 4] });
    }
    P.flowAlong(ctx, good ? [[x + 47, padY + 16], [x + 47, padY + 62]] : [[x + 47, padY + 16], [x + 47, padY + 38], [x + 190, padY + 38], [x + 190, padY + 62]], c, { count: 2, speed: 0.45, color: '#fff', size: 2.8 });
    D.text(ctx, good ? 'ΔL küçük → C işini yapar' : 'via/ped L’si → C etkisiz', x + 14, padY + 118, { size: 10, family: 'body', color: 'rgba(214,228,246,0.66)' });
  };
  drawMount(84, true);
  drawMount(332, false);

  // Sağ: |Z| - frekans grafiği (log-log)
  D.panel(ctx, 640, 200, 900, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'KONDANSATÖR EMPEDANSI |Z| — FREKANS', 664, 232, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const gx = 706, gy = 262, gw = 780, gh = 316;
  // ızgara
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1;
  for (let d = 0; d <= 6; d++) { const x = gx + (d / 6) * gw; ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x, gy + gh); ctx.stroke(); }
  for (let d = 0; d <= 5; d++) { const y = gy + (d / 5) * gh; ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx + gw, y); ctx.stroke(); }
  ctx.restore();
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  const f0 = 1e3, f1 = 1e9;
  const mapX = (f) => gx + (Math.log10(f / f0) / 6) * gw;
  const z0 = 0.01, z1 = 100;
  const mapY = (z) => gy + gh - (clamp((Math.log10(z) - Math.log10(z0)) / (Math.log10(z1) - Math.log10(z0)), 0, 1)) * gh;
  // eksen etiketleri
  ['1 kHz', '10 kHz', '100 kHz', '1 MHz', '10 MHz', '100 MHz', '1 GHz'].forEach((l, i) => D.text(ctx, l, gx + (i / 6) * gw, gy + gh + 20, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'center' }));
  ['0,01 Ω', '0,1 Ω', '1 Ω', '10 Ω', '100 Ω'].forEach((l, i) => D.text(ctx, l, gx - 10, gy + gh - (i / 4) * gh, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'right', baseline: 'middle' }));
  // eğriler
  caps.forEach((cp, i) => {
    ctx.save(); ctx.strokeStyle = cp.col; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = cp.col; ctx.shadowBlur = 8;
    ctx.beginPath();
    for (let k = 0; k <= 200; k++) {
      const f = f0 * Math.pow(f1 / f0, k / 200);
      const z = EM.capImpedance(cp, f);
      const px = mapX(f), py = mapY(z);
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke(); ctx.restore();
    // SRF işaretçisi
    const srf = EM.capSrf(cp.C, cp.ESL);
    D.line(ctx, mapX(srf), mapY(cp.ESR), mapX(srf), gy + gh, { color: withAlpha(cp.col, 0.35), lw: 1.2, dash: [4, 5] });
    D.circle(ctx, mapX(srf), mapY(cp.ESR), 5.5, { fill: cp.col, stroke: '#fff', lw: 1.4 });
    D.tag(ctx, mapX(srf), mapY(cp.ESR) + (i === 1 ? 26 : -22), `${cp.name} · SRF ${fmt(srf / 1e6, srf < 2e6 ? 2 : 1)} MHz`, { color: '#08101a', bg: cp.col, size: 9.6, weight: 700, align: 'center', padX: 7, padY: 4, r: 6 });
  });
  // endüktif bölge taraması
  const sweep = mod(c * 0.06, 1);
  const fSw = f0 * Math.pow(f1 / f0, 0.3 + sweep * 0.65);
  D.line(ctx, mapX(fSw), gy, mapX(fSw), gy + gh, { color: 'rgba(255,255,255,0.22)', lw: 1.1, dash: [3, 5] });
  // bölge etiketleri
  D.text(ctx, 'kapasitif bölge  ( |Z| ∝ 1/f )', gx + 16, gy + 22, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.62)' });
  D.text(ctx, 'endüktif bölge  ( |Z| ∝ f )', gx + gw - 16, gy + 22, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.62)', align: 'right' });
  D.text(ctx, 'Farklı değerler paralel: geniş bantta düşük empedans', gx + gw / 2, gy + gh + 44, { size: 12, family: 'mono', color: 'rgba(214,228,246,0.62)', align: 'center' });
  D.text(ctx, 'ESL (0,5 nH) → SRF 22,5 MHz   ·   100 nF’ın üstünde endüktans baskın olur', 664, 668, { size: 11, family: 'mono', color: 'rgba(206,224,244,0.55)' });
}

// ===========================================================================
// SAHNE 3 — Ferrit, LDO ve Güç Ağacı
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Ferrit, LDO ve Güç Ağacı', 'Giriş geriliminden yonga raylarına inen hiyerarşide anahtarlamalı regülatörler verimi, LDO ve ferritler temizliği sağlar.');
  const c = clock;

  // Sol: güç ağacı
  D.panel(ctx, 60, 200, 700, 490, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, 'GÜÇ AĞACI — 12 V GİRİŞTEN YONGA RAYLARINA', { color: '#07120a', bg: a, size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.7 });
  const boxes = [
    { x: 100, y: 300, w: 128, h: 54, t: '12 V GİRİŞ', s: 'adaptör', col: '#94a3b8' },
    { x: 296, y: 280, w: 140, h: 54, t: 'BUCK 5 V', s: 'η ≈ %92', col: '#fb7185' },
    { x: 508, y: 280, w: 150, h: 54, t: 'BUCK 1,2 V', s: 'çekirdek · 8 A', col: '#fb923c' },
    { x: 300, y: 452, w: 138, h: 54, t: 'LDO 3,3 V', s: 'PSRR 60 dB', col: b },
    { x: 540, y: 452, w: 158, h: 54, t: 'SENSÖR 3,3 V', s: 'ferrit + 10 µF', col: a },
  ];
  // bağlantı yolları
  const wires = [
    { pts: [[228, 327], [296, 307]], col: '#fb7185' },
    { pts: [[436, 307], [508, 307]], col: '#fb923c' },
    { pts: [[366, 334], [366, 452]], col: b },
    { pts: [[438, 479], [540, 479]], col: a },
  ];
  wires.forEach((w, i) => {
    P.strokePolyline(ctx, w.pts, { color: w.col, lw: 4 });
    P.flowAlong(ctx, w.pts, c, { count: 3, speed: 0.3 + i * 0.04, color: '#fff', size: 3.4, offset: i * 0.2 });
  });
  boxes.forEach((bx, i) => {
    const ap = ep(u, 0.04 + i * 0.07, 0.22 + i * 0.07);
    D.panel(ctx, bx.x, bx.y, bx.w, bx.h, { fill: D.mix('#08101c', bx.col, 0.1), stroke: withAlpha(bx.col, 0.5), r: 12, alpha: 0.3 + 0.7 * ap });
    D.text(ctx, bx.t, bx.x + bx.w / 2, bx.y + 25, { size: 13, family: 'mono', weight: 700, color: bx.col, align: 'center', alpha: 0.3 + 0.7 * ap });
    D.text(ctx, bx.s, bx.x + bx.w / 2, bx.y + 43, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.66)', align: 'center', alpha: 0.3 + 0.7 * ap });
  });
  // yük okları
  D.text(ctx, '5 V: USB / LED', 366, 370, { size: 10.5, family: 'mono', color: '#fb7185', align: 'center' });
  D.text(ctx, '1,2 V: MCU çekirdeği', 583, 264, { size: 10.5, family: 'mono', color: '#fb923c', align: 'center' });
  D.panel(ctx, 84, 578, 652, 90, { fill: 'rgba(90,215,232,0.06)', stroke: 'rgba(90,215,232,0.22)', r: 12 });
  D.text(ctx, 'LDO NEDEN?', 102, 604, { size: 10.5, family: 'mono', weight: 700, color: b, ls: 0.9 });
  D.paragraph(ctx, 'Doğrusal regülatör verimli değildir; (3,3 − 3,0) × akım kadar ısı üretir. Ama anahtarlama gürültüsü olmadan yüksek PSRR ve düşük dalgalanma verir: saat, ADC ve sensör raylarının favorisi.', 102, 624, 610, { size: 11.6, color: 'rgba(220,234,250,0.78)', lh: 1.45, maxLines: 2 });

  // Orta: ferrit boncuk empedans grafiği
  D.panel(ctx, 780, 200, 380, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'FERRİT BONCUK |Z| — FREKANS', 802, 232, { size: 11, family: 'mono', weight: 600, color: '#fbbf24', ls: 0.9 });
  const gx = 826, gy = 268, gw = 306, gh = 250;
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.28)', lw: 1.2 });
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.28)', lw: 1.2 });
  const fmap = (f) => gx + (Math.log10(f / 1e6) / Math.log10(1000)) * gw; // 1 MHz..1 GHz
  const zmap = (z) => gy + gh - (Math.log10(z + 0.05) / Math.log10(1000)) * gh; // 0.05..~1000 Ω
  // eğri: düşük f'de R_dc, sonra endüktif yükseliş, tepe, kayıplı plato
  const zFer = (f) => {
    const x = Math.log10(f);
    const rise = 0.08 + 0.4 * Math.pow(f / 1e6, 0.5) + Math.pow(f / 40e6, 2) * 0.2;
    const peak = 600 / (1 + Math.pow(f / 110e6, 1.7) * 0.12) * (1 - Math.exp(-Math.pow(f / 35e6, 1.6)));
    return Math.max(0.08, rise + peak * 0.55);
  };
  ctx.save(); ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = '#fbbf24'; ctx.shadowBlur = 10;
  ctx.beginPath();
  for (let i = 0; i <= 120; i++) {
    const f = 1e6 * Math.pow(1000, i / 120);
    const px = fmap(f), py = zmap(zFer(f));
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke(); ctx.restore();
  ['1 MHz', '10 MHz', '100 MHz', '1 GHz'].forEach((l, i) => D.text(ctx, l, gx + (i / 3) * gw, gy + gh + 18, { size: 9.5, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'center' }));
  D.text(ctx, '100 Ω', gx - 8, zmap(100), { size: 9.5, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'right', baseline: 'middle' });
  D.text(ctx, '10 Ω', gx - 8, zmap(10), { size: 9.5, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'right', baseline: 'middle' });
  D.text(ctx, '1 Ω', gx - 8, zmap(1), { size: 9.5, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'right', baseline: 'middle' });
  const fmk = 1e6 * Math.pow(1000, 0.2 + 0.65 * (0.5 + 0.5 * Math.sin(c * 0.7)));
  D.line(ctx, fmap(fmk), gy, fmap(fmk), gy + gh, { color: 'rgba(255,255,255,0.2)', lw: 1, dash: [3, 4] });
  D.glowDot(ctx, fmap(fmk), zmap(zFer(fmk)), 4.6, '#fff', 12, 1);
  D.tag(ctx, fmap(fmk), gy + 18, `|Z| ≈ ${fmt(zFer(fmk), 0)} Ω`, { color: '#1a1204', bg: '#fbbf24', size: 9.6, weight: 700, align: 'center', padX: 7, padY: 4, r: 6 });
  const ferRows = [
    ['DC direnci', '0,08 Ω · kayıp yok'],
    ['100 MHz', '≈ 600 Ω hedefi'],
    ['Görevi', 'HF gürültüyü ısıya çevirir'],
  ];
  ferRows.forEach(([k, v], i) => {
    const y = 580 + i * 32;
    D.text(ctx, k, 802, y, { size: 11, family: 'mono', weight: 600, color: 'rgba(206,224,244,0.56)' });
    D.text(ctx, v, 1138, y, { size: 11.5, family: 'mono', weight: 600, color: '#f5f9fe', align: 'right' });
  });

  // Sağ: LDO PSRR
  D.panel(ctx, 1184, 200, 356, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'LDO PSRR — GÜRÜLTÜ BASTIRMA', 1206, 232, { size: 11, family: 'mono', weight: 600, color: b, ls: 0.9 });
  const px = 1230, py = 268, pw = 286, ph = 236;
  D.line(ctx, px, py, px, py + ph, { color: 'rgba(255,255,255,0.28)', lw: 1.2 });
  D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.28)', lw: 1.2 });
  const psrr = (f) => 66 - 20 * clamp(Math.log10(f / 10) / 5, 0, 1) - 6 * Math.exp(-Math.pow((Math.log10(f) - 3.2) / 0.5, 2));
  const mapPx = (f) => px + (Math.log10(f / 10) / 6) * pw;
  const mapPy = (db) => py + ph - (clamp(db / 80, 0, 1)) * ph;
  ctx.save(); ctx.strokeStyle = b; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = b; ctx.shadowBlur = 10;
  ctx.beginPath();
  for (let i = 0; i <= 100; i++) {
    const f = 10 * Math.pow(1e6, i / 100);
    const X = mapPx(f), Y = mapPy(psrr(f));
    if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
  }
  ctx.stroke(); ctx.restore();
  ['10 Hz', '1 kHz', '100 kHz', '10 MHz'].forEach((l, i) => D.text(ctx, l, px + (i / 3) * pw, py + ph + 18, { size: 9.5, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'center' }));
  ['60 dB', '40 dB', '20 dB', '0 dB'].forEach((l, i) => D.text(ctx, l, px - 8, mapPy(i * 20), { size: 9.5, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'right', baseline: 'middle' }));
  for (let i = 0; i < 8; i++) {
    const f = 10 * Math.pow(1e6, mod(c * 0.12 + i / 8, 1));
    D.circle(ctx, mapPx(f), py + ph + 6, 2.2, { fill: withAlpha(b, 0.6) });
  }
  D.text(ctx, 'Düşük frekansta 60 dB bastırma;', 1206, 562, { size: 11.8, family: 'body', color: 'rgba(222,234,248,0.8)' });
  D.text(ctx, 'yükseldikçe PSRR düşer → çıkışa', 1206, 582, { size: 11.8, family: 'body', color: 'rgba(222,234,248,0.8)' });
  D.text(ctx, '10 µF + 100 nF decoupling eklenir.', 1206, 602, { size: 11.8, family: 'body', color: 'rgba(222,234,248,0.8)' });
  D.panel(ctx, 1206, 620, 312, 48, { fill: 'rgba(90,215,232,0.07)', stroke: 'rgba(90,215,232,0.25)', r: 10 });
  D.text(ctx, 'PSRR = 20·log₁₀(ΔV_in / ΔV_out)', 1222, 650, { size: 12.5, family: 'mono', weight: 600, color: b });
}

// ===========================================================================
// SAHNE 4 — Hedef Empedans ve Gerilim Dalgalanması
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Hedef Empedans ve Gerilim Dalgalanması', 'İzin verilen dalgalanma bölü anlık akım değişimi hedef empedansı verir: 1,0 V çekirdek, %5, 10 A → 5 mΩ.');
  const c = clock;

  // Sol: yük basamağı ve gerilim çökmesi
  D.panel(ctx, 60, 200, 900, 490, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, 'YÜK BASAMAĞI → GERİLİM ÇÖKMESİ', { color: '#1c0d04', bg: '#fb923c', size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.7 });
  // üst grafik: akım
  const gx = 110, gw = 800;
  const iy0 = 300, iy1 = 400;
  D.text(ctx, 'I_yük', gx - 44, iy0 + 10, { size: 11, family: 'mono', weight: 600, color: '#fb923c' });
  D.line(ctx, gx, iy0, gx + gw, iy0, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  D.line(ctx, gx, iy1, gx + gw, iy1, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  const stepS = 0.32;
  const iWave = (s) => (s < stepS ? 0.4 : s < stepS + 0.04 ? lerp(0.4, 10, (s - stepS) / 0.04) : 10 + Math.sin(s * 90 + c * 3) * 0.5);
  // dolgu + çizgi
  const mapXi = (s) => gx + s * gw;
  const mapYi = (i) => iy1 - (i / 11) * (iy1 - iy0);
  ctx.save(); ctx.beginPath(); ctx.moveTo(mapXi(0), iy1);
  for (let i = 0; i <= 240; i++) { const s = i / 240; ctx.lineTo(mapXi(s), mapYi(iWave(s))); }
  ctx.lineTo(mapXi(1), iy1); ctx.closePath();
  const ig = ctx.createLinearGradient(0, iy0, 0, iy1); ig.addColorStop(0, 'rgba(251,146,60,0.32)'); ig.addColorStop(1, 'rgba(251,146,60,0.02)');
  ctx.fillStyle = ig; ctx.fill(); ctx.restore();
  ctx.save(); ctx.strokeStyle = '#fb923c'; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = '#fb923c'; ctx.shadowBlur = 10;
  ctx.beginPath();
  for (let i = 0; i <= 240; i++) { const s = i / 240; const X = mapXi(s), Y = mapYi(iWave(s)); if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.restore();
  D.text(ctx, '10 A', gx + gw - 6, mapYi(10) - 8, { size: 11, family: 'mono', weight: 700, color: '#fb923c', align: 'right' });
  D.text(ctx, '0 A', gx + 6, mapYi(0) + 16, { size: 10.5, family: 'mono', color: 'rgba(214,228,246,0.55)' });
  D.text(ctx, 'ΔI = 10 A basamağı · yükselme ≈ 0,5 ns', gx + gw / 2, iy0 - 12, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(255,214,180,0.85)', align: 'center' });

  // alt grafik: gerilim (1,0 V ±50 mV)
  const vyMid = 540, vScale = 260; // 50 mV → 130 px
  D.text(ctx, 'V_çekirdek', gx - 44, vyMid - 100, { size: 11, family: 'mono', weight: 600, color: b });
  // tolerans bandı ±50 mV
  ctx.save(); ctx.fillStyle = withAlpha('#fb7185', 0.09); ctx.fillRect(gx, vyMid - 130, gw, 260); ctx.restore();
  D.line(ctx, gx, vyMid - 130, gx + gw, vyMid - 130, { color: withAlpha('#fb7185', 0.6), lw: 1.3, dash: [6, 5] });
  D.line(ctx, gx, vyMid + 130, gx + gw, vyMid + 130, { color: withAlpha('#fb7185', 0.6), lw: 1.3, dash: [6, 5] });
  D.line(ctx, gx, vyMid, gx + gw, vyMid, { color: 'rgba(255,255,255,0.22)', lw: 1.2, dash: [3, 5] });
  D.text(ctx, '1,05 V', gx + gw - 4, vyMid - 136, { size: 10, family: 'mono', color: '#fb7185', align: 'right' });
  D.text(ctx, '1,00 V', gx - 8, vyMid + 4, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.55)', align: 'right' });
  D.text(ctx, '0,95 V', gx + gw - 4, vyMid + 148, { size: 10, family: 'mono', color: '#fb7185', align: 'right' });
  // gerilim dalgası: basamak anında ani çökme (paket L), seramik toparlanma, toplu, VRM
  const vDrop = (s) => {
    if (s < stepS) return 0;
    const dt = s - stepS;
    const fast = 28 * Math.exp(-dt / 0.035); // paket + seramik
    const mid = 11 * Math.exp(-dt / 0.16); // toplu
    const slow = 5.5 * Math.exp(-dt / 0.45); // VRM toparlanma
    const rip = 1.4 * Math.sin(s * 130 + c * 4) * Math.exp(-dt / 0.3);
    return -(fast + mid + slow) + rip - 3.5 * (1 - Math.exp(-dt / 0.22));
  };
  ctx.save(); ctx.strokeStyle = b; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = b; ctx.shadowBlur = 12;
  ctx.beginPath();
  for (let i = 0; i <= 300; i++) {
    const s = i / 300;
    const X = mapXi(s), Y = vyMid - vDrop(s) * 2.4;
    if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
  }
  ctx.stroke(); ctx.restore();
  // çökme işaretçisi (animasyonlu)
  const sMark = stepS + 0.018 + 0.01 * Math.sin(c * 2);
  D.line(ctx, mapXi(sMark), vyMid - 130, mapXi(sMark), vyMid + 130, { color: 'rgba(255,255,255,0.3)', lw: 1.2 });
  D.tag(ctx, mapXi(sMark) + 10, vyMid - 104, 'ani çökme ~ −45 mV', { color: '#ffe4e6', bg: 'rgba(251,113,133,0.2)', border: 'rgba(251,113,133,0.5)', size: 10, weight: 700, padX: 8, padY: 4 });
  // bölge etiketleri
  const bands = [['paket + seramik', '#5ad7e8', 0.02], ['toplu C', '#fbbf24', 0.16], ['VRM', '#fb7185', 0.42]];
  bands.forEach(([lb, col, off], i) => {
    const x = mapXi(stepS + off);
    D.text(ctx, lb, x, vyMid + 158, { size: 10, family: 'mono', weight: 600, color: col, align: i === 0 ? 'left' : 'center' });
  });

  // Sağ: hedef empedans hesabı
  D.panel(ctx, 984, 200, 556, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'HEDEF EMPEDANS', 1008, 236, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.2 });
  D.panel(ctx, 1008, 254, 508, 84, { fill: 'rgba(163,230,53,0.08)', stroke: 'rgba(163,230,53,0.32)', r: 14 });
  D.text(ctx, 'Z_hedef = ΔV_izin / ΔI_basamak', 1028, 302, { size: 20, family: 'mono', weight: 600, color: '#f5f9fe' });
  const rows = [
    ['Çekirdek gerilimi', '1,00 V'],
    ['İzin verilen dalgalanma', '%5 → 50 mV'],
    ['Anlık akım basamağı', '10 A'],
    ['Z_hedef', '50 mV / 10 A = 5 mΩ'],
  ];
  rows.forEach(([k, v], i) => {
    const y = 384 + i * 48;
    const ap = ep(u, 0.1 + i * 0.08, 0.28 + i * 0.08);
    D.text(ctx, k, 1010, y, { size: 12, family: 'body', color: 'rgba(214,228,246,0.64)', alpha: 0.35 + 0.65 * ap });
    D.text(ctx, v, 1512, y, { size: i === 3 ? 16 : 13.5, family: 'mono', weight: 700, color: i === 3 ? a : '#f4f8fd', align: 'right', alpha: 0.35 + 0.65 * ap });
    D.line(ctx, 1010, y + 14, 1512, y + 14, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });
  // katmanlı iş bölümü
  D.text(ctx, 'ZAMAN ÖLÇEĞİNE GÖRE İŞ BÖLÜMÜ', 1010, 580, { size: 10.5, family: 'mono', weight: 700, color: b, ls: 0.9 });
  const tiers = [
    ['< 1 ns', 'yonga üstü C + paket', '#a78bfa', 0.18],
    ['1–100 ns', 'seramik 100 nF (pin yanı)', b, 0.38],
    ['100 ns–10 µs', 'toplu 10–470 µF', '#fbbf24', 0.6],
    ['> 10 µs', 'VRM gerilim döngüsü', '#fb7185', 0.84],
  ];
  tiers.forEach(([tm, who, col, p], i) => {
    const y = 606 + i * 22;
    D.text(ctx, tm, 1010, y, { size: 10.5, family: 'mono', weight: 600, color: col });
    D.roundRect(ctx, 1118, y - 8, 250, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    const w = 250 * p * (0.72 + 0.28 * ep(u, 0.1 + i * 0.06, 0.3 + i * 0.06));
    ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 8; D.roundRect(ctx, 1118, y - 8, Math.max(5, w), 8, 4); ctx.fillStyle = withAlpha(col, 0.9); ctx.fill(); ctx.restore();
    D.text(ctx, who, 1380, y, { size: 10.6, family: 'body', color: 'rgba(222,234,248,0.76)' });
  });
}

export function renderCh05(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
