// Bölüm 03 — Empedans Uyumlama (5 sahne)
import * as D from '../engine/draw.js';
import {
  TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, tag, arrow, glowDot,
  flowDots, fmt, drawSmithGrid, smithPoint, gammaOfZ, smithPath, photoWithCredit, responseCurve, hudCorners,
} from './rf-common.js';
import {
  gammaOfVswr, gammaOfZ as gOfZ, vswrOfGamma, returnLossDb, mismatchLossDb, lNetworkValues, quarterWaveZ0,
  zinLossless, singleStubSolutions, cMul, cDiv, cAdd,
} from '../data/rf-math.js';

const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// ===========================================================================
// SAHNE 1 — Neden Uyumlama? Yansıma, Güç ve 50 Ω
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Neden Uyumlama? Yansıma, Güç ve 50 Ω', 'Yansıyan güç kaynağa geri döner, PA’yı ısıtır ve yüke ulaşamaz. VSWR 2’de gücün %11’i boşa gider.');
  const s = 0.5 - 0.5 * Math.cos(t * 0.36);
  const vswr = lerp(1.2, 4.0, s);
  const gabs = gammaOfVswr(vswr);
  const reflPct = gabs * gabs * 100;
  const ml = mismatchLossDb(gabs);

  // Sol üst: PA → hat → anten
  const P = { x: 80, y: 212, w: 840, h: 258 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'VERİCİ → HAT → ANTEN', P.x + 24, P.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.1 });
  text(ctx, `VSWR = ${fmt(vswr, 2)}`, P.x + P.w - 24, P.y + 32, { size: 13, family: 'mono', weight: 600, color: '#fb7185', align: 'right' });
  // PA kutusu
  const paX = P.x + 36, paY = P.y + 82;
  roundRect(ctx, paX, paY, 128, 112, 14); ctx.fillStyle = D.mix('#0b1424', '#fbbf24', 0.12 + 0.1 * s); ctx.fill();
  ctx.strokeStyle = withAlpha('#fbbf24', 0.6 + 0.3 * s); ctx.lineWidth = 2; ctx.stroke();
  text(ctx, 'PA', paX + 64, paY + 44, { size: 26, family: 'display', weight: 600, color: '#f7fafe', align: 'center' });
  text(ctx, 'güç yükselteci', paX + 64, paY + 70, { size: 10.5, family: 'mono', color: 'rgba(255,209,102,0.8)', align: 'center' });
  // ısı dalgaları
  for (let i = 0; i < 3; i++) {
    const hp = mod(t * 0.5 + i / 3, 1);
    circle(ctx, paX + 42 + i * 22, paY - 6 - hp * 14, 6 + hp * 10, { stroke: withAlpha('#fb7185', (1 - hp) * 0.65 * s), lw: 2 });
  }
  // hat
  const lx0 = paX + 128, lx1 = P.x + P.w - 190;
  line(ctx, lx0, paY + 56, lx1, paY + 56, { color: 'rgba(226,238,254,0.55)', lw: 3 });
  line(ctx, lx0, paY + 84, lx1, paY + 84, { color: 'rgba(226,238,254,0.22)', lw: 2 });
  text(ctx, '50 Ω iletim hattı', (lx0 + lx1) / 2, paY + 112, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  // ileri ve yansıyan akış
  flowDots(ctx, (s2) => [lerp(lx0, lx1, s2), paY + 56], t, { count: 7, speed: 0.32, size: 4.2, color: a, tail: 3 });
  flowDots(ctx, (s2) => [lerp(lx1, lx0, s2), paY + 84], t, { count: 6, speed: 0.28, size: 2.2 + 2.4 * gabs, color: '#fb7185', tail: 2, offset: 0.2 });
  // anten
  const ax = lx1 + 18, ay = paY + 60;
  line(ctx, ax, ay + 40, ax + 44, ay + 40, { color: 'rgba(226,238,254,0.5)', lw: 2 });
  line(ctx, ax + 22, ay + 40, ax + 22, ay - 26, { color: a, lw: 3.4 });
  circle(ctx, ax + 22, ay - 28, 5, { fill: a });
  for (let i = 0; i < 3; i++) {
    const rp = mod(t * 0.7 + i / 3, 1);
    circle(ctx, ax + 22, ay - 28, 18 + rp * 58, { stroke: withAlpha(a, (1 - rp) * 0.45), lw: 2 });
  }
  const t1 = `yansıyan %${fmt(reflPct, 1)}`, t2 = `kayıp ${fmt(ml, 2)} dB`;
  const w1 = D.measureTag(ctx, t1, { size: 11, padX: 8, upper: false });
  const w2 = D.measureTag(ctx, t2, { size: 11, padX: 8, upper: false });
  tag(ctx, clamp(ax + 22 - w1 / 2, P.x + 12, P.x + P.w - w1 - 12), paY + 120, t1, { color: '#3b0a10', bg: '#fb7185', size: 11, weight: 700, upper: false, padX: 8, padY: 4.5 });
  tag(ctx, clamp(ax + 22 - w2 / 2, P.x + 12, P.x + P.w - w2 - 12), paY + 146, t2, { color: '#07101a', bg: a, size: 11, weight: 700, upper: false, padX: 8, padY: 4.5 });

  // Sağ üst: VSWR tablosu
  const T = { x: 940, y: 212, w: 580, h: 258 };
  panel(ctx, T.x, T.y, T.w, T.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'VSWR → YANSIMA VE KAYIP', T.x + 22, T.y + 31, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const cols = [['VSWR', 22], ['|Γ|', 118], ['Yansıyan güç', 210], ['Dönüş kaybı', 352], ['Uyumsuzluk kaybı', 462]];
  cols.forEach(([l, dx]) => text(ctx, l, T.x + dx, T.y + 62, { size: 9.8, family: 'mono', weight: 600, color: 'rgba(204,222,244,0.5)' }));
  [1.5, 2, 3, 4].forEach((v, i) => {
    const ga = gammaOfVswr(v);
    const rowY = T.y + 88 + i * 40;
    const cur = Math.abs(vswr - v) < 0.23;
    roundRect(ctx, T.x + 14, rowY - 20, T.w - 28, 34, 9); ctx.fillStyle = cur ? withAlpha('#fb7185', 0.16) : 'rgba(255,255,255,0.025)'; ctx.fill();
    if (cur) { ctx.strokeStyle = withAlpha('#fb7185', 0.55); ctx.lineWidth = 1.4; ctx.stroke(); }
    text(ctx, fmt(v, 1), T.x + 30, rowY + 2, { size: 13.5, family: 'mono', weight: 600, color: cur ? '#fb7185' : '#f6f9fe' });
    text(ctx, fmt(ga, 3), T.x + 118, rowY + 2, { size: 12.5, family: 'mono', color: 'rgba(226,238,252,0.85)' });
    text(ctx, `%${fmt(ga * ga * 100, ga * ga > 0.1 ? 1 : 2)}`, T.x + 228, rowY + 2, { size: 12.5, family: 'mono', color: withAlpha('#fbbf24', 0.9) });
    text(ctx, `${fmt(returnLossDb(ga), 2)} dB`, T.x + 354, rowY + 2, { size: 12.5, family: 'mono', color: 'rgba(226,238,252,0.85)' });
    text(ctx, `${fmt(mismatchLossDb(ga), 2)} dB`, T.x + 480, rowY + 2, { size: 12.5, family: 'mono', color: withAlpha(a, 0.9) });
  });

  // Sol alt: 50 Ω uzlaşması
  const B = { x: 80, y: 490, w: 840, h: 230 };
  panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(7,13,24,0.7)', stroke: withAlpha('#fbbf24', 0.16), r: 20 });
  text(ctx, 'NEDEN 50 Ω?  KOAKSİYELDE TARİHSEL UZLAŞMA', B.x + 24, B.y + 32, { size: 10.8, family: 'mono', weight: 600, color: '#fbbf24', ls: 0.9 });
  const nx0 = B.x + 60, nx1 = B.x + B.w - 60, ny = B.y + 122;
  const ohmX = (o) => nx0 + ((o - 25) / 60) * (nx1 - nx0);
  line(ctx, nx0, ny, nx1, ny, { color: 'rgba(255,255,255,0.2)', lw: 2 });
  [25, 30, 50, 85].forEach((o) => {
    const px = ohmX(o);
    line(ctx, px, ny - 7, px, ny + 7, { color: 'rgba(255,255,255,0.35)', lw: 1.3 });
    text(ctx, `${o}`, px, ny + 24, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.6)', align: 'center' });
  });
  [60, 75, 77].forEach((o) => line(ctx, ohmX(o), ny - 7, ohmX(o), ny + 7, { color: 'rgba(255,255,255,0.35)', lw: 1.3 }));
  const markers = [
    [30, 'maks. güç', '#34d399', -56, 0], [50, '50 Ω standardı', a, -56, 0], [60, 'maks. gerilim', '#fb7185', -92, 0], [75, '75 Ω yayın/video', '#fbbf24', -92, 0], [77, '77 Ω · min. kayıp', b, -56, 8],
  ];
  markers.forEach(([o, lab, col, dy, right]) => {
    const px = ohmX(o);
    line(ctx, px, ny, px, ny + dy, { color: withAlpha(col, 0.65), lw: 1.5 });
    circle(ctx, px, ny, 5, { fill: col });
    const wT = D.measureTag(ctx, lab, { size: 10.2, padX: 8, upper: false });
    const tx = right ? clamp(px + right, B.x + 12, B.x + B.w - wT - 12) : clamp(px - wT / 2, B.x + 12, B.x + B.w - wT - 12);
    tag(ctx, tx, ny + dy - 4, lab, { color: '#07101a', bg: col, size: 10.2, weight: 700, upper: false, padX: 8, padY: 4 });
  });
  text(ctx, 'Güç taşıma ~30 Ω’ta, gerilim dayanımı ~60 Ω’ta, en düşük kayıp ~77 Ω’ta en iyidir. 50 Ω, RF ekipmanının ortak uzlaşmasıdır.', B.x + 24, B.y + B.h - 24, { size: 11.4, family: 'body', weight: 500, color: 'rgba(212,226,246,0.7)', maxWidth: B.w - 48 });

  // Sağ alt: formüller ve güç payı
  const F = { x: 940, y: 490, w: 580, h: 230 };
  panel(ctx, F.x, F.y, F.w, F.h, { fill: 'rgba(7,13,24,0.7)', stroke: withAlpha(a, 0.16), r: 20 });
  text(ctx, 'GÜÇ PAYI VE EŞLENİK UYUMLAMA', F.x + 24, F.y + 32, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 0.9 });
  text(ctx, 'L_uyumsuz = −10 log₁₀(1 − |Γ|²)', F.x + 24, F.y + 68, { size: 15.5, family: 'mono', weight: 600, color: '#f6f9fe' });
  text(ctx, 'eşlenik uyum:  ZL = Z₀*', F.x + 24, F.y + 98, { size: 14, family: 'mono', color: withAlpha(b, 0.9) });
  // teslim edilen / yansıyan bar
  const bx = F.x + 24, bw = F.w - 48, by = F.y + 126;
  roundRect(ctx, bx, by, bw, 22, 8); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
  const delFrac = 1 - gabs * gabs;
  roundRect(ctx, bx, by, bw * delFrac, 22, 8); ctx.fillStyle = withAlpha(a, 0.82); ctx.fill();
  roundRect(ctx, bx + bw * delFrac, by, bw * gabs * gabs, 22, 8); ctx.fillStyle = withAlpha('#fb7185', 0.88); ctx.fill();
  text(ctx, `yüke ulaşan %${fmt(delFrac * 100, 1)}`, bx + 12, by + 15, { size: 10.5, family: 'mono', weight: 700, color: '#06101c' });
  text(ctx, `yansıyan %${fmt(reflPct, 1)}`, bx + bw - 12, by + 15, { size: 10.5, family: 'mono', weight: 700, color: '#3b0a10', align: 'right' });
  text(ctx, 'Yüksek güçlü PA’larda yansıma koruma devresi, izolatör veya sirkülatör ister.', F.x + 24, F.y + F.h - 30, { size: 11.4, family: 'body', weight: 500, color: 'rgba(212,226,246,0.7)' });
  void u;
}

// ===========================================================================
// SAHNE 2 — L-Network: İki Elemanla Dönüştürmek
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('L-Network: İki Elemanla Dönüştürmek', '50 Ω → 200 Ω: Q = √3 = 1,73; seri Xs = 86,6 Ω, paralel Xp = 115,5 Ω. 100 MHz’de L = 137,8 nH, C = 13,8 pF.');
  const lv = lNetworkValues(50, 200, 100e6);
  // Sol üst: şema
  const P = { x: 80, y: 212, w: 800, h: 262 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'L-NETWORK (ALÇAK GEÇİREN)  ·  f = 100 MHz', P.x + 24, P.y + 32, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.0 });
  const ly = P.y + 150, sx = P.x + 60;
  // kaynak
  text(ctx, '50 Ω', sx + 14, ly - 36, { size: 12, family: 'mono', weight: 600, color: a, align: 'center' });
  circle(ctx, sx + 14, ly, 18, { stroke: withAlpha(a, 0.65), lw: 2, fill: 'rgba(10,18,32,0.9)' });
  line(ctx, sx + 14, ly - 12, sx + 14, ly + 12, { color: a, lw: 2 });
  line(ctx, sx + 32, ly, sx + 90, ly, { color: 'rgba(226,238,254,0.55)', lw: 3 });
  // seri bobin L
  const l0 = sx + 96;
  for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(l0 + k * 15 + 7.5, ly, 7.5, Math.PI, 0, false); ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2.4; ctx.stroke(); }
  text(ctx, 'L = 137,8 nH', l0 + 40, ly - 26, { size: 11.5, family: 'mono', weight: 600, color: '#fbbf24', align: 'center' });
  text(ctx, '+j86,6 Ω', l0 + 40, ly + 34, { size: 11, family: 'mono', color: 'rgba(255,209,102,0.78)', align: 'center' });
  const nodeX = l0 + 104;
  line(ctx, nodeX - 26, ly, P.x + P.w - 170, ly, { color: 'rgba(226,238,254,0.55)', lw: 3 });
  // paralel C
  const cxC = nodeX + 22;
  line(ctx, cxC, ly, cxC, ly + 44, { color: 'rgba(226,238,254,0.55)', lw: 2.4 });
  line(ctx, cxC - 20, ly + 44, cxC + 20, ly + 44, { color: b, lw: 3 });
  line(ctx, cxC - 20, ly + 54, cxC + 20, ly + 54, { color: b, lw: 3 });
  line(ctx, cxC, ly + 54, cxC, ly + 78, { color: 'rgba(226,238,254,0.55)', lw: 2.4 });
  for (let k = 0; k < 3; k++) line(ctx, cxC - 16 + k * 16, ly + 78, cxC - 8 + k * 16, ly + 78 + (k === 1 ? 8 : 0), { color: 'rgba(226,238,254,0.45)', lw: 1.6 });
  line(ctx, cxC - 22, ly + 86, cxC + 22, ly + 86, { color: 'rgba(226,238,254,0.45)', lw: 1.6 });
  text(ctx, 'C = 13,8 pF', cxC + 110, ly + 36, { size: 11.5, family: 'mono', weight: 600, color: b });
  text(ctx, 'Xp = 115,5 Ω', cxC + 110, ly + 58, { size: 11, family: 'mono', color: withAlpha(b, 0.8) });
  // yük 200 Ω
  const rx = P.x + P.w - 168;
  line(ctx, P.x + P.w - 178, ly, rx + 6, ly, { color: 'rgba(226,238,254,0.55)', lw: 3 });
  roundRect(ctx, rx + 6, ly - 26, 118, 76, 12); ctx.fillStyle = D.mix('#0a1322', '#34d399', 0.12); ctx.fill(); ctx.strokeStyle = withAlpha('#34d399', 0.65); ctx.lineWidth = 2; ctx.stroke();
  text(ctx, '200 Ω', rx + 65, ly + 4, { size: 19, family: 'display', weight: 600, color: '#f7fafe', align: 'center' });
  text(ctx, 'yük', rx + 65, ly + 30, { size: 10.5, family: 'mono', color: 'rgba(110,231,168,0.85)', align: 'center' });
  // akış noktaları
  flowDots(ctx, (s) => { if (s < 0.6) return [lerp(sx + 32, nodeX, s / 0.6), ly]; return [lerp(nodeX, rx, (s - 0.6) / 0.4), ly]; }, t, { count: 6, speed: 0.3, size: 3.8, color: a, tail: 2 });
  // düğüm etiketi
  tag(ctx, nodeX + 8, ly - 58, 'buradan bakış: 50 − j86,6 Ω', { color: 'rgba(226,238,252,0.82)', bg: 'rgba(255,255,255,0.06)', border: 'rgba(255,255,255,0.14)', size: 10, upper: false, padX: 8, padY: 4 });

  // Sol alt: hesap
  const F = { x: 80, y: 494, w: 800, h: 226 };
  panel(ctx, F.x, F.y, F.w, F.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'TASARIM ADIMLARI', F.x + 24, F.y + 32, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const rows = [
    ['1 · Q', 'Q = √(R_yüksek / R_düşük − 1) = √(200/50 − 1) = 1,73'],
    ['2 · Seri reaktans', 'Xs = Q · R_düşük = 1,73 · 50 = 86,6 Ω  →  L = Xs/ω = 137,8 nH'],
    ['3 · Paralel reaktans', 'Xp = R_yüksek / Q = 200 / 1,73 = 115,5 Ω  →  C = 1/(ωXp) = 13,8 pF'],
    ['4 · Bant genişliği', 'FBW ≈ 1/Q = %58  ·  Q ↑ → seçicilik ↑, bant ↓'],
  ];
  rows.forEach(([k, v], i) => {
    const yy = F.y + 66 + i * 36;
    roundRect(ctx, F.x + 24, yy - 19, F.w - 48, 30, 8); ctx.fillStyle = i === 3 ? withAlpha('#34d399', 0.08) : 'rgba(255,255,255,0.03)'; ctx.fill();
    text(ctx, k, F.x + 36, yy, { size: 11.2, family: 'mono', weight: 700, color: i === 3 ? '#34d399' : a });
    text(ctx, v, F.x + 184, yy, { size: 11.8, family: 'mono', color: 'rgba(230,240,252,0.9)', maxWidth: F.w - 220 });
  });

  // Sağ: Smith chart + okumalar
  const S = { x: 900, y: 212, w: 620, h: 508 };
  panel(ctx, S.x, S.y, S.w, S.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'SMITH CHART’TA L-NETWORK YOLU', S.x + 22, S.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 0.9 });
  const cx = S.x + 262, cy = S.y + 266, rad = 176;
  drawSmithGrid(ctx, cx, cy, rad, { accent: a, accent2: b, rVals: [0.5, 1, 2, 4], xVals: [0.5, 1, 2], labels: true, rLabelSize: 9.5, showMatch: true });
  // yol: z=4 → (paralel C, g=0.25 sabit) z=1−j1.732 → (seri L, r=1 sabit) z=1
  const pathPts = [];
  for (let k = 0; k <= 36; k++) {
    const bb = lerp(0, 0.4330, k / 36);
    const yy = { re: 0.25, im: bb };
    // z = 1/y
    const den = yy.re * yy.re + yy.im * yy.im;
    pathPts.push([yy.re / den, -yy.im / den]);
  }
  for (let k = 1; k <= 30; k++) pathPts.push([1, lerp(-1.73205, 0, k / 30)]);
  const xyPts = pathPts.map(([r, x]) => { const g = gammaOfZ(r, x); return [cx + g.re * rad, cy - g.im * rad]; });
  ctx.beginPath(); xyPts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
  ctx.strokeStyle = withAlpha('#fbbf24', 0.32); ctx.lineWidth = 2.2; ctx.setLineDash([4, 5]); ctx.stroke(); ctx.setLineDash([]);
  const ph = mod(t * 0.2, 1);
  const progP = ph < 0.55 ? ease.inOutCubic(ph / 0.55) * 0.5 : 0.5 + ease.inOutCubic((ph - 0.55) / 0.3) * 0.5;
  const curIdx = Math.min(xyPts.length - 1, Math.round(progP * (xyPts.length - 1)));
  ctx.beginPath(); for (let i = 0; i <= curIdx; i++) { const [px, py] = xyPts[i]; if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
  ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 3; ctx.shadowColor = '#fbbf24'; ctx.shadowBlur = 12; ctx.stroke(); ctx.shadowBlur = 0;
  smithPoint(ctx, cx, cy, rad, 4, 0, { color: '#34d399', label: '200 Ω', labelOff: [-60, -24], radius: 4.5 });
  const curZ = pathPts[curIdx];
  const gcur = gammaOfZ(curZ[0], curZ[1]);
  glowDot(ctx, cx + gcur.re * rad, cy - gcur.im * rad, 5.6, '#fbbf24', 14, 1);
  tag(ctx, cx + gcur.re * rad + 10, cy - gcur.im * rad - 18, curIdx <= 36 ? 'paralel C' : 'seri L', {
    color: '#1b1303', bg: curIdx <= 36 ? b : '#fbbf24', size: 10, weight: 700, upper: false, padX: 7, padY: 3.5,
  });
  text(ctx, 'g = 0,25 → seri L ile r = 1 → merkez', cx, S.y + S.h - 20, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.58)', align: 'center' });
  // sağ okuma sütunu
  const colX = S.x + 470;
  const vals = [['Q', '1,73'], ['Xs', '86,6 Ω'], ['Xp', '115,5 Ω'], ['L', '137,8 nH'], ['C', '13,8 pF'], ['FBW', '≈ %58']];
  vals.forEach(([k, v], i) => {
    const yy = S.y + 78 + i * 66;
    text(ctx, k, colX, yy, { size: 10.5, family: 'mono', color: 'rgba(204,222,244,0.55)' });
    text(ctx, v, colX, yy + 24, { size: 16, family: 'mono', weight: 600, color: i < 3 ? a : i === 5 ? '#34d399' : '#f6f9fe' });
  });
  void u;
}

// ===========================================================================
// SAHNE 3 — Çeyrek Dalga ve Dağıtılmış Trafolar
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Çeyrek Dalga ve Dağıtılmış Trafolar', 'λ/4 bölüm empedansı ters çevirir: Z₀′ = √(50·100) = 70,7 Ω. 1 GHz’de VF 0,66 → l = 4,95 cm.');
  const z0 = 50, zl = 100, zq = quarterWaveZ0(50, 100); // 70.71
  const lLam = mod(t * 0.09, 1) * 0.5; // 0..0.5 λ (design frequency; electrical length)
  const theta = 2 * Math.PI * lLam;
  // λ/4 bölümün giriş empedansı (normalize Z0'=zq, yük zl)
  const zinQ = zinLossless({ re: zl, im: 0 }, zq, theta);
  const zin50 = zinLossless(zinQ, 50, 0); // 50Ω hat parçası yok say → aynı
  void zin50;
  const gIn = (() => { const re = (zinQ.re - 50) / (zinQ.re + 50), im = zinQ.im / (zinQ.re + 50); return { re, im }; })();
  const gabs = Math.hypot(gIn.re, gIn.im);
  const vswr50 = (1 + gabs) / (1 - gabs);

  // Sol üst: şema
  const P = { x: 80, y: 212, w: 840, h: 300 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'ÇEYREK DALGA TRAFO  ·  50 Ω → 100 Ω', P.x + 24, P.y + 32, { size: 11.2, family: 'mono', weight: 600, color: a, ls: 1.0 });
  text(ctx, `l = ${fmt(lLam, 3)} λ₀  (VF 0,66: ${fmt(lLam * 19.8, 2)} cm)`, P.x + P.w - 24, P.y + 32, { size: 12, family: 'mono', weight: 600, color: '#fbbf24', align: 'right' });
  const ly = P.y + 150, sx = P.x + 64;
  // jeneratör 50 Ω
  circle(ctx, sx, ly, 20, { stroke: withAlpha(a, 0.65), lw: 2, fill: 'rgba(10,18,32,0.9)' });
  text(ctx, '50 Ω', sx, ly - 36, { size: 12, family: 'mono', weight: 600, color: a, align: 'center' });
  // 50Ω hat
  line(ctx, sx + 20, ly, P.x + 250, ly, { color: 'rgba(226,238,254,0.55)', lw: 3 });
  line(ctx, sx + 20, ly + 28, P.x + 250, ly + 28, { color: 'rgba(226,238,254,0.22)', lw: 2 });
  // λ/4 bölüm (genişletilmiş)
  const qx0 = P.x + 250, qx1 = P.x + 600;
  const grad = ctx.createLinearGradient(qx0, 0, qx1, 0);
  grad.addColorStop(0, withAlpha(b, 0.18)); grad.addColorStop(0.5, withAlpha(b, 0.4)); grad.addColorStop(1, withAlpha(b, 0.18));
  roundRect(ctx, qx0, ly - 12, qx1 - qx0, 52, 10); ctx.fillStyle = grad; ctx.fill();
  ctx.strokeStyle = withAlpha(b, 0.75); ctx.lineWidth = 2.4; ctx.stroke();
  // duran dalga zarfı (bölüm içinde)
  ctx.beginPath();
  for (let i = 0; i <= 120; i++) {
    const uu = i / 120, px = qx0 + uu * (qx1 - qx0);
    const env = Math.sqrt(1 + 0.2 * 0.2 + 0.4 * Math.cos(2 * Math.PI * (uu * 0.5) * 2));
    const py = ly + 14 - 25 * env * Math.sin(Math.PI * 0.5 + 0) * 0.9;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = withAlpha('#fbbf24', 0.55); ctx.lineWidth = 1.8; ctx.stroke();
  text(ctx, "Z₀′ = 70,7 Ω", (qx0 + qx1) / 2, ly - 30, { size: 17, family: 'mono', weight: 600, color: b, align: 'center' });
  text(ctx, 'λ/4 bölüm', (qx0 + qx1) / 2, ly + 68, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(b, 0.85), align: 'center' });
  // turuncu imleç elektriksel uzunluk
  const cxL = qx0 + (lLam / 0.5) * (qx1 - qx0);
  line(ctx, cxL, ly - 54, cxL, ly + 84, { color: '#fff', lw: 1.4, alpha: 0.65, dash: [4, 4] });
  glowDot(ctx, cxL, ly + 14, 5, '#fff', 12, 1);
  // yük 100Ω
  const rx = P.x + P.w - 168;
  roundRect(ctx, rx, ly - 20, 128, 68, 12); ctx.fillStyle = D.mix('#0a1322', '#34d399', 0.12); ctx.fill(); ctx.strokeStyle = withAlpha('#34d399', 0.65); ctx.lineWidth = 2; ctx.stroke();
  text(ctx, '100 Ω', rx + 64, ly + 10, { size: 19, family: 'display', weight: 600, color: '#f7fafe', align: 'center' });
  text(ctx, 'yük', rx + 64, ly + 34, { size: 10.5, family: 'mono', color: 'rgba(110,231,168,0.85)', align: 'center' });
  line(ctx, qx1, ly + 14, rx, ly + 14, { color: 'rgba(226,238,254,0.4)', lw: 2 });
  // λ/4 vurgu etiketi
  tag(ctx, (qx0 + qx1) / 2, ly + 102, 'λ/4: Zin = Z₀′² / ZL = 50 Ω → uyum', { color: '#07101a', bg: '#34d399', size: 10.6, weight: 700, align: 'center', upper: false, padX: 9, padY: 4.5, alpha: Math.abs(lLam - 0.25) < 0.02 ? 1 : 0.45 });

  // Sol alt: formüller
  const F = { x: 80, y: 532, w: 840, h: 188 };
  panel(ctx, F.x, F.y, F.w, F.h, { fill: 'rgba(7,13,24,0.7)', stroke: withAlpha(b, 0.16), r: 20 });
  text(ctx, 'TASARIM', F.x + 24, F.y + 32, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.0 });
  text(ctx, "Z₀′ = √(Z₀ · ZL) = √(50 · 100) = 70,7 Ω", F.x + 24, F.y + 72, { size: 19, family: 'mono', weight: 600, color: '#f6f9fe' });
  text(ctx, '1 GHz · VF 0,66 → λg = 19,8 cm → l = λg/4 = 4,95 cm', F.x + 24, F.y + 108, { size: 13, family: 'mono', color: withAlpha(a, 0.9) });
  text(ctx, 'Dar bant: elektriksel uzunluk frekansla kayar. Bant genişletmek için çok kademeli (binomial / Chebyshev) trafolar kullanılır.', F.x + 24, F.y + 140, { size: 11.6, family: 'body', weight: 500, color: 'rgba(212,226,246,0.7)', maxWidth: F.w - 48 });
  text(ctx, 'Wilkinson güç bölücü de iki çeyrek dalga koldan oluşur.', F.x + 24, F.y + 164, { size: 11.2, family: 'mono', color: 'rgba(206,222,244,0.55)' });

  // Sağ: Smith chart (Z0' = 70.7 normalize)
  const S = { x: 940, y: 212, w: 580, h: 508 };
  panel(ctx, S.x, S.y, S.w, S.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'Γ DÖNÜŞÜ  ·  Z₀′ = 70,7 Ω’A GÖRE NORMALİZE', S.x + 22, S.y + 30, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 0.7 });
  const cx = S.x + 190, cy = S.y + 262, rad = 148;
  drawSmithGrid(ctx, cx, cy, rad, { accent: a, accent2: b, rVals: [0.5, 1, 2], xVals: [0.5, 1, 2], labels: true, rLabelSize: 8.8, showMatch: true });
  const zLoadN = zl / zq; // 1.414
  const gL = gammaOfZ(zLoadN, 0);
  const gm = Math.hypot(gL.re, gL.im);
  circle(ctx, cx, cy, gm * rad, { stroke: 'rgba(251,191,36,0.55)', lw: 1.5, dash: [5, 5] });
  smithPoint(ctx, cx, cy, rad, zLoadN, 0, { color: '#34d399', label: 'zL = 1,41', labelOff: [8, 16], radius: 4.5 });
  // point at l rotating clockwise by theta: Γ(l)=ΓL e^{-2jθ}
  const ang = Math.atan2(gL.im, gL.re) - 2 * theta;
  const gcur = { re: gm * Math.cos(ang), im: gm * Math.sin(ang) };
  const px = cx + gcur.re * rad, py = cy - gcur.im * rad;
  line(ctx, cx, cy, px, py, { color: withAlpha(a, 0.65), lw: 1.6 });
  glowDot(ctx, px, py, 5.6, a, 14, 1);
  // yay izi
  for (let k = 1; k <= 18; k++) {
    const ak = ang + k * 0.05;
    circle(ctx, cx + Math.cos(ak) * gm * rad, cy - Math.sin(ak) * gm * rad, 2.4, { fill: a, alpha: 0.28 * (1 - k / 20) });
  }
  // okumalar
  const rows = [
    ['Zin (50 Ω hatta)', `${fmt(zinQ.re, 1)} ${zinQ.im >= 0 ? '+' : '−'} j${fmt(Math.abs(zinQ.im), 1)} Ω`, a],
    ['VSWR', fmt(vswr50, 2), vswr50 < 1.2 ? '#34d399' : '#fbbf24'],
    ['|Γ|', fmt(gabs, 3), b],
    ['RL', `${fmt(gabs > 0.0001 ? returnLossDb(gabs) : 40, 1)} dB`, '#f6f9fe'],
  ];
  rows.forEach(([k, v, col], i) => {
    const yy = S.y + 90 + i * 70;
    text(ctx, k, S.x + 362, yy, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.55)' });
    text(ctx, v, S.x + 362, yy + 26, { size: 15.5, family: 'mono', weight: 600, color: col, maxWidth: 200 });
  });
  text(ctx, 'λ/4’te Γ işaret değiştirir: z = 0,707 → 50 Ω', S.x + 362, S.y + S.h - 40, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.6)', maxWidth: 196 });
  void u; void cMul; void cDiv; void cAdd;
}

// ===========================================================================
// SAHNE 4 — Tek ve Çift Stub Eşleme
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Tek ve Çift Stub Eşleme', '100 + j100 Ω yükü tek stub ile 50 Ω’a eşleyelim: hat üzerinde g = 1 çemberine ilerle, kalan süseptansı stub iptal etsin.');
  const sol = singleStubSolutions({ re: 2, im: 2 }, 50)[0]; // hızlı çözüm
  const sol2 = singleStubSolutions({ re: 2, im: 2 }, 50)[1];
  const gL = gammaOfZ(2, 2);
  const gm = Math.hypot(gL.re, gL.im);
  const angL = Math.atan2(gL.im, gL.re);
  const angX = Math.atan2(sol.gamma.im, sol.gamma.re);
  // θ yönü: açıyı saat yönünde azalt
  let delta = angL - angX; while (delta < 0) delta += TAU; while (delta >= TAU) delta -= TAU;
  // path: yay (const |Γ|) + g=1 yolu b: bNeed → 0
  const ph = mod(t * 0.15, 1);
  let curZ, phaseLabel, onPath;
  if (ph < 0.52) {
    const e = ease.inOutCubic(ph / 0.52);
    const ang = angL - delta * e;
    const gg = { re: gm * Math.cos(ang), im: gm * Math.sin(ang) };
    // z from Γ
    const z = cDiv({ re: 1 + gg.re, im: gg.im }, { re: 1 - gg.re, im: -gg.im });
    curZ = [z.re, z.im]; phaseLabel = 'hat üzerinde jeneratöre doğru (g = 1’e)'; onPath = 1;
  } else if (ph < 0.86) {
    const e = ease.inOutCubic((ph - 0.52) / 0.34);
    const bb = lerp(sol.yNorm.im, 0, e);
    const den = 1 + bb * bb;
    curZ = [1 / den, -bb / den]; phaseLabel = 'stub süseptansı iptal ediyor'; onPath = 2;
  } else {
    curZ = [1, 0]; phaseLabel = '50 Ω uyum'; onPath = 3;
  }
  // tam yol noktaları
  const pts = [];
  for (let k = 0; k <= 40; k++) {
    const ang = angL - (delta * k) / 40;
    const gg = { re: gm * Math.cos(ang), im: gm * Math.sin(ang) };
    const z = cDiv({ re: 1 + gg.re, im: gg.im }, { re: 1 - gg.re, im: -gg.im });
    pts.push([z.re, z.im]);
  }
  for (let k = 1; k <= 30; k++) {
    const bb = lerp(sol.yNorm.im, 0, k / 30);
    const den = 1 + bb * bb;
    pts.push([1 / den, -bb / den]);
  }
  const xy = pts.map(([r, x]) => { const gg = gammaOfZ(r, x); return [0, 0, gg]; });

  // Sol chart panel
  const P = { x: 80, y: 212, w: 880, h: 520 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'TEK STUB EŞLEME  ·  ZL = 100 + j100 Ω (z = 2 + j2)', P.x + 24, P.y + 32, { size: 11, family: 'mono', weight: 600, color: a, ls: 1 });
  text(ctx, `l₁ = ${fmt(sol.l1, 4)} λ  ·  kısa stub = ${fmt(sol.lShort, 4)} λ`, P.x + P.w - 24, P.y + 32, { size: 11.5, family: 'mono', weight: 600, color: '#fbbf24', align: 'right' });
  const cx = P.x + 400, cy = P.y + 272, rad = 218;
  drawSmithGrid(ctx, cx, cy, rad, { accent: a, accent2: b, rVals: [0.5, 1, 2, 4], xVals: [0.5, 1, 2], labels: true, rLabelSize: 9.8 });
  // const |Γ| circle & g=1 circle (admitans): center −0.5R, radius 0.5R
  circle(ctx, cx, cy, gm * rad, { stroke: 'rgba(251,191,36,0.5)', lw: 1.5, dash: [5, 5] });
  circle(ctx, cx - 0.5 * rad, cy, 0.5 * rad, { stroke: withAlpha('#34d399', 0.55), lw: 1.8 });
  tag(ctx, cx - 0.5 * rad - 120, cy - 0.5 * rad - 32, 'g = 1 (admitans)', { color: '#062014', bg: '#34d399', size: 9.8, weight: 700, upper: false, padX: 7, padY: 3.5 });
  // full path
  ctx.beginPath();
  pts.forEach(([r, x], i) => { const gg = gammaOfZ(r, x); const px = cx + gg.re * rad, py = cy - gg.im * rad; if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); });
  ctx.strokeStyle = withAlpha('#fbbf24', 0.26); ctx.lineWidth = 2.2; ctx.setLineDash([4, 5]); ctx.stroke(); ctx.setLineDash([]);
  // progress
  let idx;
  if (ph < 0.52) idx = Math.round(ease.inOutCubic(ph / 0.52) * 40);
  else if (ph < 0.86) idx = 40 + Math.round(ease.inOutCubic((ph - 0.52) / 0.34) * 30);
  else idx = 70;
  ctx.beginPath(); for (let i = 0; i <= idx; i++) { const gg = xy[i][2]; const px = cx + gg.re * rad, py = cy - gg.im * rad; if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
  ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 3.2; ctx.shadowColor = '#fbbf24'; ctx.shadowBlur = 12; ctx.stroke(); ctx.shadowBlur = 0;
  // points
  smithPoint(ctx, cx, cy, rad, 2, 2, { color: '#fb7185', label: 'ZL = 2 + j2', labelOff: [14, -16], radius: 5 });
  smithPoint(ctx, cx, cy, rad, curZ[0], curZ[1], { color: '#7dd3fc', label: phaseLabel, labelOff: [10, 14], radius: 5, pulse: mod(t * 0.9, 1) });
  // clock-wise arrow
  const ar = gm * rad * 0.78;
  const a0 = 0.5, a1 = 1.15;
  ctx.beginPath(); ctx.arc(cx, cy, ar, a0, a1); ctx.strokeStyle = 'rgba(251,191,36,0.55)'; ctx.lineWidth = 2; ctx.stroke();
  arrow(ctx, cx + Math.cos(a1 - 0.22) * ar, cy + Math.sin(a1 - 0.22) * ar, cx + Math.cos(a1) * ar, cy + Math.sin(a1) * ar, { color: '#fbbf24', lw: 2, head: 8, alpha: 0.85 });
  text(ctx, 'saat yönü = jeneratöre doğru', cx, cy + rad + 42, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.58)', align: 'center' });

  // Sağ panel
  const R = { x: 980, y: 212, w: 540, h: 520 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'ADIMLAR VE STUB UZUNLUKLARI', R.x + 24, R.y + 32, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.0 });
  const steps = [
    ['1 · Yükü yaz', 'zL = 2 + j2 → ΓL = 0,538 + j0,308,  |Γ| = 0,620', a],
    ['2 · g = 1’e ilerle', `Δθ = ${fmt((delta * 180) / Math.PI, 1)}°  →  l₁ = ${fmt(sol.l1, 4)} λ`, '#fbbf24'],
    ['3 · Kalan admitans', `y = 1 + j${fmt(sol.yNorm.im, 3)}  →  stub b = −j${fmt(Math.abs(sol.bNeed), 3)} eklemeli`, '#7dd3fc'],
    ['4 · Kısa devre stub', `l₂ = ${fmt(sol.lShort, 4)} λ  (1 GHz’de ${fmt(sol.lShort * 30, 2)} cm)`, '#34d399'],
    ['5 · Açık devre stub', `l₂ = ${fmt(sol.lOpen, 4)} λ  (1 GHz’de ${fmt(sol.lOpen * 30, 2)} cm)`, '#34d399'],
  ];
  steps.forEach(([k, v, col], i) => {
    const yy = R.y + 56 + i * 52;
    panel(ctx, R.x + 24, yy, R.w - 48, 44, { fill: D.mix('#08101d', col, 0.05), stroke: withAlpha(col, 0.18), r: 11 });
    text(ctx, k, R.x + 38, yy + 19, { size: 10.2, family: 'mono', weight: 700, color: col });
    text(ctx, v, R.x + 38, yy + 36, { size: 11.4, family: 'mono', color: '#eef5fe', maxWidth: R.w - 84 });
  });
  // İkinci çözüm + çift stub
  const boxY = R.y + 330;
  panel(ctx, R.x + 24, boxY, R.w - 48, 86, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 13 });
  text(ctx, 'İKİNCİ ÇÖZÜM (daha uzun hat)', R.x + 40, boxY + 24, { size: 10, family: 'mono', weight: 700, color: '#a78bfa', ls: 0.5 });
  text(ctx, `l₁ = ${fmt(sol2.l1, 4)} λ  ·  açık stub = ${fmt(sol2.lOpen, 4)} λ`, R.x + 40, boxY + 50, { size: 12.2, family: 'mono', color: 'rgba(228,240,253,0.88)' });
  text(ctx, 'Tek stub iki çözüm verir; pratik olan seçilir.', R.x + 40, boxY + 72, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.55)' });
  // Çift stub mini şeması
  const dy = R.y + 436;
  panel(ctx, R.x + 24, dy, R.w - 48, 66, { fill: D.mix('#08101d', '#f472b6', 0.05), stroke: withAlpha('#f472b6', 0.2), r: 13 });
  text(ctx, 'ÇİFT STUB', R.x + 40, dy + 23, { size: 10, family: 'mono', weight: 700, color: '#f472b6' });
  line(ctx, R.x + 132, dy + 34, R.x + R.w - 44, dy + 34, { color: 'rgba(226,238,254,0.5)', lw: 2 });
  [170, 300].forEach((dx) => {
    line(ctx, R.x + dx, dy + 34, R.x + dx, dy + 46, { color: '#f472b6', lw: 2 });
    line(ctx, R.x + dx - 8, dy + 46, R.x + dx + 8, dy + 46, { color: '#f472b6', lw: 2.4 });
    line(ctx, R.x + dx, dy + 34, R.x + dx, dy + 20, { color: '#f472b6', lw: 2 });
  });
  text(ctx, 'sabit aralık (3λ/8 veya λ/8) → yük konumundan bağımsız eşleme', R.x + 132, dy + 58, { size: 9.6, family: 'mono', color: 'rgba(204,222,244,0.58)' });
  void u; void onPath;
}

// ===========================================================================
// SAHNE 5 — Geniş Bant Uyumlama, Tolerans ve Bode–Fano
// ===========================================================================
const L_VALS = lNetworkValues(50, 200, 100e6);
function lnetS11(fRatio) {
  // f0 = 100 MHz, load 200 Ω ∥ C + series L, source 50 Ω
  const w = TAU * 100e6 * fRatio;
  const C = L_VALS.C, L = L_VALS.L;
  // Zp = 1/(1/200 + jwC)
  const gL = 1 / 200, bL = w * C;
  const den = gL * gL + bL * bL;
  const zp = { re: gL / den, im: -bL / den };
  const zin = { re: zp.re, im: zp.im + w * L };
  const num = { re: zin.re - 50, im: zin.im }, dn = { re: zin.re + 50, im: zin.im };
  const g = cDiv(num, dn);
  return 20 * Math.log10(Math.max(1e-4, Math.hypot(g.re, g.im)));
}
function qwaveS11(fRatio) {
  const theta = (Math.PI / 2) * fRatio;
  const zin = zinLossless({ re: 100, im: 0 }, Math.sqrt(50 * 100), theta);
  const g = cDiv({ re: zin.re - 50, im: zin.im }, { re: zin.re + 50, im: zin.im });
  return 20 * Math.log10(Math.max(1e-4, Math.hypot(g.re, g.im)));
}
const BINOM3_Z = [() => 50 * Math.exp(Math.log(2) * 1 / 8), () => 50 * Math.exp(Math.log(2) * 4 / 8), () => 50 * Math.exp(Math.log(2) * 7 / 8)];
function multiS11(fRatio, Zs) {
  const theta = (Math.PI / 2) * fRatio;
  let z = { re: 100, im: 0 };
  for (let i = Zs.length - 1; i >= 0; i--) z = zinLossless(z, Zs[i], theta);
  const g = cDiv({ re: z.re - 50, im: z.im }, { re: z.re + 50, im: z.im });
  return 20 * Math.log10(Math.max(1e-4, Math.hypot(g.re, g.im)));
}
const B3 = [BINOM3_Z[0](), BINOM3_Z[1](), BINOM3_Z[2]()];

function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Geniş Bant Uyumlama, Tolerans ve Bode–Fano', 'Bant genişliği ile düşük yansıma aynı anda sınırsız iyileştirilemez; Bode–Fano sınırı bu ödünleşmeyi çizer.');
  const fx = mod(t * 0.055, 1);
  const fr = lerp(0.5, 2.0, fx);
  // Grafik paneli
  const P = { x: 80, y: 212, w: 940, h: 368 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'DÖNÜŞ KAYBI  |S11| (dB)  —  NORMALİZE FREKANS f/f₀', P.x + 24, P.y + 32, { size: 11, family: 'mono', weight: 600, color: a, ls: 0.9 });
  const gx0 = P.x + 76, gx1 = P.x + P.w - 36, gy0 = P.y + 64, gy1 = P.y + P.h - 52;
  const px = (v) => gx0 + ((v - 0.5) / 1.5) * (gx1 - gx0);
  const py = (db) => gy0 + clamp(-db / 40, 0, 1) * (gy1 - gy0); // 0 dB üstte, −40 dB altta
  for (let db = 0; db >= -40; db -= 10) {
    line(ctx, gx0, py(db), gx1, py(db), { color: db === -20 ? withAlpha('#fbbf24', 0.35) : 'rgba(255,255,255,0.06)', lw: 1, dash: db === -20 ? [5, 5] : null });
    text(ctx, `${db}`, gx0 - 12, py(db) + 4, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  }
  for (let frr = 0.5; frr <= 2.01; frr += 0.25) {
    line(ctx, px(frr), gy0, px(frr), gy1, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    text(ctx, `${fmt(frr, 2)}`, px(frr), gy1 + 20, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  }
  text(ctx, '−20 dB hedef', gx1 - 6, py(-20) - 8, { size: 9.8, family: 'mono', color: withAlpha('#fbbf24', 0.8), align: 'right' });
  const curves = [
    { name: 'L-network', fn: lnetS11, col: '#fb7185' },
    { name: 'Tek kademe λ/4', fn: qwaveS11, col: '#fbbf24' },
    { name: '3 kademe binomial', fn: (x) => multiS11(x, B3), col: '#34d399' },
  ];
  curves.forEach((c) => {
    ctx.beginPath();
    for (let i = 0; i <= 200; i++) {
      const q = lerp(0.5, 2.0, i / 200);
      const qx = px(q), qy = py(c.fn(q));
      if (i === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
    }
    ctx.strokeStyle = c.col; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = c.col; ctx.shadowBlur = 8; ctx.stroke(); ctx.shadowBlur = 0;
  });
  // lejant (alt satır) + canlı imleç
  const cx = px(fr);
  line(ctx, cx, gy0, cx, gy1, { color: 'rgba(255,255,255,0.5)', lw: 1.2, dash: [4, 4] });
  glowDot(ctx, cx, gy0 + 6, 4, '#fff', 10, 0.9);
  curves.forEach((c, i) => {
    const db = c.fn(fr);
    const lx = P.x + 356 + i * 192, yy = P.y + P.h - 16;
    line(ctx, lx, yy - 4, lx + 20, yy - 4, { color: c.col, lw: 3 });
    text(ctx, c.name, lx + 26, yy, { size: 10, family: 'mono', weight: 600, color: 'rgba(228,239,252,0.88)' });
    text(ctx, `${fmt(Math.max(-40, db), 1)} dB`, lx + 180, yy, { size: 10.6, family: 'mono', weight: 600, color: c.col, align: 'right' });
    glowDot(ctx, cx, py(db), 3.8, c.col, 10, 1);
  });
  // alt bilgi
  text(ctx, `f = ${fmt(fr, 2)}·f₀  (${fmt(fr * 100, 0)} MHz)`, gx0, P.y + P.h - 16, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.62)' });

  // Sağ üst: Bode-Fano
  const B = { x: 1040, y: 212, w: 480, h: 232 };
  panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'BODE–FANO SINIRI', B.x + 22, B.y + 32, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.0 });
  text(ctx, '∫ ln(1/|Γ|) dω  ≤  π / (RC)', B.x + 22, B.y + 76, { size: 20, family: 'mono', weight: 600, color: '#f6f9fe' });
  D.paragraph(ctx, 'Paralel RC yükünde bant genişliğini artırmak veya |Γ|’yı düşürmek bu integrali büyütür; sınır aşılamaz. Çözüm: ağ mertebesini artırmak (çok kademeli trafo, taper hat).', B.x + 22, B.y + 110, B.w - 44, { size: 12, weight: 500, color: 'rgba(214,228,247,0.76)', lh: 1.5, maxLines: 5 });
  // ödünleşim göstergesi
  text(ctx, 'bant genişliği ↑  ⇔  |Γ| ↑', B.x + 22, B.y + B.h - 22, { size: 11.2, family: 'mono', color: withAlpha('#fbbf24', 0.85) });

  // Sağ alt: gerçek fotoğraf (anten tuner)
  photoWithCredit(ctx, 'img/history/amateur-radio.webp', 1040, 462, 480, 258, 'Foto: Wikimedia Commons · CC BY-SA 3.0', {
    accent: '#fbbf24', t, alignY: 0.5, kenBurns: 0.045, badge: 'SAHA · ANTEN TUNER', caption: 'Anten tuner’lı amatör telsiz istasyonu',
  });

  // Sol alt: tolerans kartları
  const cards = [
    ['ELEMAN TOLERANSI', '±5% L/C kayması merkez frekansta RL’yi düşürür; hassas bantlarda ±1–2% gerekir.', '#fb7185'],
    ['Q VE KAYIP', 'Gerçek bobinin Q’su sınırlıdır: ekleme kaybı ve ısınma artar, bant genişliği değişir.', '#fbbf24'],
    ['DOĞRULAMA', 'Monte Carlo analizi + VNA ölçümü: sıcaklık, güç ve montaj toleransını kapsayan doğrulama.', '#34d399'],
  ];
  cards.forEach(([ti, sub, col], i) => {
    const x = 80 + i * 318, y = 598, w = 302, h = 122;
    panel(ctx, x, y, w, h, { fill: D.mix('#08101d', col, 0.06), stroke: withAlpha(col, 0.22), r: 16 });
    roundRect(ctx, x + 16, y + 16, 4, 26, 2); ctx.fillStyle = col; ctx.fill();
    text(ctx, ti, x + 28, y + 32, { size: 10.8, family: 'mono', weight: 700, color: col, ls: 0.6 });
    D.paragraph(ctx, sub, x + 16, y + 60, w - 32, { size: 11.6, weight: 500, color: 'rgba(214,228,247,0.76)', lh: 1.45, maxLines: 4 });
  });
  void u; void ep; void hudCorners; void photoWithCredit;
}

export function renderCh03(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else if (E.sceneIndex === 3) scene4(E);
  else scene5(E);
}
