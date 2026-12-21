// Bölüm 06 — Diferansiyel Çiftler ve Yüksek Hız (5 sahne)
import * as D from '../engine/draw.js';
import * as P from '../engine/pcb.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// ===========================================================================
// SAHNE 1 — Diferansiyel Mod ve Ortak Mod
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Diferansiyel Mod ve Ortak Mod', 'İki izden zıt yönde sinyal gider; alıcı farkı ölçer, iki hatta aynı yönde binen ortak mod gürültüyü reddeder.');
  const c = clock;

  // Sol üst: dalga formları
  D.panel(ctx, 60, 200, 880, 320, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, 'D+ / D− / ORTAK MOD — ZAMAN EKSENİ', { color: '#0b0a1f', bg: '#a78bfa', size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.7 });
  const gx = 120, gw = 780;
  const rows = [
    { y: 300, label: 'D+', col: '#c4b5fd', fn: (s) => 0.55 * Math.tanh(4 * Math.sin(TAU * 3 * s - c * 1.2)) + 0.16 * Math.sin(TAU * 17 * s - c * 2.2) },
    { y: 392, label: 'D−', col: '#5ad7e8', fn: (s) => -0.55 * Math.tanh(4 * Math.sin(TAU * 3 * s - c * 1.2)) + 0.16 * Math.sin(TAU * 17 * s - c * 2.2) },
    { y: 482, label: 'D+ − D−', col: a, fn: (s) => 1.1 * Math.tanh(4 * Math.sin(TAU * 3 * s - c * 1.2)) },
  ];
  rows.forEach((r, ri) => {
    D.text(ctx, r.label, gx - 12, r.y + 4, { size: 12.5, family: 'mono', weight: 700, color: r.col, align: 'right' });
    D.line(ctx, gx, r.y, gx + gw, r.y, { color: 'rgba(255,255,255,0.1)', lw: 1 });
    ctx.save(); ctx.strokeStyle = r.col; ctx.lineWidth = ri === 2 ? 3 : 2.4; ctx.lineJoin = 'round'; ctx.shadowColor = r.col; ctx.shadowBlur = ri === 2 ? 12 : 6;
    ctx.beginPath();
    for (let i = 0; i <= 300; i++) { const s = i / 300; const X = gx + s * gw, Y = r.y - r.fn(s) * (ri === 2 ? 28 : 34); if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
    ctx.stroke(); ctx.restore();
  });
  // gürültü patlaması işareti (ortak mod)
  D.tag(ctx, gx + gw - 6, 300 + 28, 'aynı yönde gürültü +0,16', { color: '#ffe4e6', bg: 'rgba(251,113,133,0.16)', border: 'rgba(251,113,133,0.4)', size: 9.8, padX: 8, padY: 4, alpha: ep(u, 0.3, 0.45) });
  D.text(ctx, 'fark: gürültü silinir → göz açık', gx + gw / 2, 528 - 0, { size: 11, family: 'mono', color: withAlpha(a, 0.85), align: 'center' });

  // Sol alt: çiftin üstten görünümü ve alan
  D.panel(ctx, 60, 540, 880, 150, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  const tx = 100, ty = 584, tw = 610;
  D.roundRect(ctx, tx, ty, tw, 68, 10); ctx.fillStyle = 'rgba(47,95,60,0.4)'; ctx.fill(); ctx.strokeStyle = 'rgba(163,230,53,0.28)'; ctx.lineWidth = 1.2; ctx.stroke();
  D.roundRect(ctx, tx + 20, ty + 14, tw - 40, 12, 3); ctx.fillStyle = '#c4b5fd'; ctx.fill();
  D.roundRect(ctx, tx + 20, ty + 42, tw - 40, 12, 3); ctx.fillStyle = '#5ad7e8'; ctx.fill();
  P.flowAlong(ctx, [[tx + 30, ty + 20], [tx + tw - 30, ty + 20]], c, { count: 4, speed: 0.34, color: '#fff', size: 3.2, shape: 'arrow' });
  P.flowAlong(ctx, [[tx + tw - 30, ty + 48], [tx + 30, ty + 48]], c, { count: 4, speed: 0.34, color: '#fff', size: 3.2, shape: 'arrow' });
  D.text(ctx, 'D+', tx + 26, ty - 8, { size: 10.5, family: 'mono', weight: 700, color: '#c4b5fd' });
  D.text(ctx, 'D−', tx + 26, ty + 82, { size: 10.5, family: 'mono', weight: 700, color: '#5ad7e8' });
  // alıcı
  D.panel(ctx, 750, 572, 160, 96, { fill: 'rgba(8,14,25,0.94)', stroke: withAlpha(a, 0.5), r: 12 });
  D.text(ctx, 'ALICI', 830, 604, { size: 14, family: 'mono', weight: 700, color: a, align: 'center' });
  D.text(ctx, 'farkı ölçer', 830, 630, { size: 11, family: 'body', color: 'rgba(214,228,246,0.68)', align: 'center' });
  D.text(ctx, '+', 742, 608, { size: 15, family: 'mono', weight: 700, color: '#c4b5fd' });
  D.text(ctx, '−', 742, 644, { size: 15, family: 'mono', weight: 700, color: '#5ad7e8' });

  // Sağ: tanımlar ve modlar
  D.panel(ctx, 964, 200, 576, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'İKİ MOD, İKİ EMPEDANS', 988, 236, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const defs = [
    { k: 'Diferansiyel mod', f: 'V_diff = V+ − V−', d: 'Bilgi taşır. Zıt yönlü akımlar; Z_diff ≈ 2·Z_odd.', col: '#a78bfa' },
    { k: 'Ortak mod', f: 'V_cm = (V+ + V−) / 2', d: 'Gürültü ve kayma bileşeni. Alıcı bunu reddeder; yayılan emisyonun kaynağıdır.', col: '#fb7185' },
    { k: 'Mod dönüşümü', f: 'simetri bozulursa → V_cm', d: 'Uzunluk farkı, farklı via sayısı veya asimetrik referans diferansiyel enerjiyi ortak moda kaçırır.', col: '#fbbf24' },
  ];
  defs.forEach((df, i) => {
    const y = 258 + i * 104;
    const ap = ep(u, 0.06 + i * 0.08, 0.24 + i * 0.08);
    D.panel(ctx, 988, y, 528, 92, { fill: D.mix('#08101c', df.col, 0.07), stroke: withAlpha(df.col, 0.34), r: 14, alpha: 0.35 + 0.65 * ap });
    D.text(ctx, df.k, 1006, y + 26, { size: 11, family: 'mono', weight: 700, color: df.col, ls: 0.7, alpha: 0.35 + 0.65 * ap });
    D.text(ctx, df.f, 1500, y + 26, { size: 12.5, family: 'mono', weight: 600, color: '#f5f9fe', align: 'right', alpha: 0.35 + 0.65 * ap });
    D.paragraph(ctx, df.d, 1006, y + 50, 492, { size: 11.6, color: 'rgba(218,232,248,0.76)', lh: 1.4, maxLines: 2, alpha: 0.35 + 0.65 * ap });
  });
  // CMRR mini gösterge
  D.panel(ctx, 988, 584, 528, 82, { fill: 'rgba(5,10,18,0.66)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
  D.text(ctx, 'Ortak mod bastırma (CMRR)', 1006, 612, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.68)' });
  D.text(ctx, 'CMRR = 20·log₁₀( A_diff / A_cm )', 1006, 644, { size: 16, family: 'mono', weight: 600, color: a });
  const cmrrBar = 0.6 + 0.3 * Math.sin(c * 1.3);
  D.roundRect(ctx, 1300, 636, 190, 7, 3.5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  D.roundRect(ctx, 1300, 636, 190 * cmrrBar, 7, 3.5); ctx.fillStyle = withAlpha(a, 0.85); ctx.fill();
  D.text(ctx, 'iyi simetri → yüksek CMRR', 1300, 660, { size: 9.6, family: 'mono', color: 'rgba(206,224,244,0.55)' });
}

// ===========================================================================
// SAHNE 2 — Uzunluk Eşleme ve Skew
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Uzunluk Eşleme ve Skew', 'İki iz aynı anda varmalıdır. FR-4’te her milimetre ~6 ps’dir; 5 mm fark 30 ps skew yaratır, meander bunu kapatır.');
  const c = clock;

  // Sol: iki iz ve meander
  D.panel(ctx, 60, 200, 940, 490, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, 'UZUNLUK EŞLEME — MEANDER / TROMBONE', { color: '#0b0a1f', bg: '#a78bfa', size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.7 });
  // D+ düz yol (üst), D− uzun yol (alt, meanderli)
  const yP = 330, yM = 470, x0 = 120, x1 = 900;
  const tune = ep(u, 0.08, 0.55);
  // D+ yolu
  const pPath = [[x0, yP], [x1, yP]];
  P.strokePolyline(ctx, pPath, { color: withAlpha('#c4b5fd', 0.25), lw: 14 });
  P.strokePolyline(ctx, pPath, { color: '#c4b5fd', lw: 3.4, glow: 8 });
  // D− meander geometrisi: kıvrım genliği tune ile artar
  const amp = 52 * tune;
  const meander = [];
  meander.push([x0, yM], [260, yM]);
  const turns = 5;
  for (let i = 0; i < turns; i++) {
    const bx = 260 + i * 64;
    meander.push([bx, yM - amp], [bx + 32, yM - amp], [bx + 32, yM], [bx + 64, yM]);
  }
  meander.push([x1, yM]);
  P.strokePolyline(ctx, meander, { color: withAlpha('#5ad7e8', 0.25), lw: 14 });
  P.strokePolyline(ctx, meander, { color: '#5ad7e8', lw: 3.4, glow: 8 });
  // kaynak ve alıcı
  D.panel(ctx, 62, 360, 58, 120, { fill: 'rgba(8,14,25,0.94)', stroke: withAlpha(a, 0.5), r: 10 });
  D.text(ctx, 'TX', 91, 424, { size: 14, family: 'mono', weight: 700, color: a, align: 'center' });
  D.panel(ctx, 900, 360, 60, 120, { fill: 'rgba(8,14,25,0.94)', stroke: withAlpha(b, 0.5), r: 10 });
  D.text(ctx, 'RX', 930, 424, { size: 14, family: 'mono', weight: 700, color: b, align: 'center' });
  D.text(ctx, 'D+ · L = 100,0 mm', 130, yP - 18, { size: 11.5, family: 'mono', weight: 600, color: '#c4b5fd' });
  D.text(ctx, 'D− · L = 95,0 mm → meander ile 100,0 mm', 130, yM + 96, { size: 11.5, family: 'mono', weight: 600, color: '#5ad7e8' });
  // akan sinyaller: D+ düz, D− meanderde
  P.flowAlong(ctx, pPath, c, { count: 3, speed: 0.28, color: '#f0eaff', size: 3.8 });
  P.flowAlong(ctx, meander, c, { count: 3, speed: 0.28, color: '#dcfbff', size: 3.8 });
  // meander kuralı: kıvrımlar arası boşluk
  D.line(ctx, 260, 540, 292, 540, { color: a, lw: 1.4 });
  D.line(ctx, 260, 534, 260, 546, { color: a, lw: 1.4 });
  D.line(ctx, 292, 534, 292, 546, { color: a, lw: 1.4 });
  D.text(ctx, 'kıvrım aralığı ≥ 3·w (kendi kendine kuplaj olmasın)', 304, 544, { size: 10.8, family: 'mono', color: 'rgba(214,228,246,0.65)' });
  // skew göstergesi
  const skewPs = Math.max(0, 30 * (1 - tune) + 1.2 * (1 + Math.sin(c * 1.2)));
  D.panel(ctx, 84, 578, 400, 84, { fill: 'rgba(5,10,18,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 12 });
  D.text(ctx, 'KALAN SKEW', 102, 604, { size: 10.5, family: 'mono', weight: 700, color: a, ls: 0.8 });
  D.text(ctx, `Δt = ${skewPs.toFixed(1).replace('.', ',')} ps`, 102, 642, { size: 26, family: 'display', weight: 600, color: skewPs < 8 ? '#4ade80' : '#fb7185' });
  D.text(ctx, 'hedef: < 5 ps', 466, 640, { size: 11, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.58)', align: 'right' });
  // mini göz: skew azaldıkça açılır
  P.scopeBox(ctx, 510, 578, 468, 84, { label: null, accent: a });
  const eyeOpen = 1 - clamp(skewPs / 40, 0, 0.85);
  ctx.save(); ctx.strokeStyle = withAlpha(a, 0.85); ctx.lineWidth = 1.8;
  for (let k = 0; k < 2; k++) {
    const ex = 532 + k * 210;
    const w = 190, h = 56 * eyeOpen + 6;
    ctx.beginPath();
    ctx.moveTo(ex, 620 - h);
    ctx.bezierCurveTo(ex + w * 0.35, 620 - h, ex + w * 0.35, 620 + h, ex + w * 0.5, 620 + h);
    ctx.bezierCurveTo(ex + w * 0.65, 620 + h, ex + w * 0.65, 620 - h, ex + w, 620 - h);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(ex, 620 + h);
    ctx.bezierCurveTo(ex + w * 0.35, 620 + h, ex + w * 0.35, 620 - h, ex + w * 0.5, 620 - h);
    ctx.bezierCurveTo(ex + w * 0.65, 620 - h, ex + w * 0.65, 620 + h, ex + w, 620 + h);
    ctx.stroke();
  }
  ctx.restore();
  D.text(ctx, 'göz açıklığı', 744, 652, { size: 9.5, family: 'mono', color: 'rgba(214,228,246,0.55)', align: 'center' });

  // Sağ: sayısal kartlar
  D.panel(ctx, 1024, 200, 516, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'GECİKME → SKEW → BÜTÇE', 1048, 236, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const rows = [
    ['Mikroşerit (εeff 3,22)', '5,99 ps/mm', '#a3e635'],
    ['Stripline (εr 4,30)', '6,92 ps/mm', '#5ad7e8'],
    ['5 mm uzunluk farkı', '≈ 30 ps', '#a78bfa'],
    ['10 mm uzunluk farkı', '≈ 60–69 ps', '#fb7185'],
  ];
  rows.forEach(([k, v, col], i) => {
    const y = 274 + i * 44;
    const ap = ep(u, 0.08 + i * 0.06, 0.26 + i * 0.06);
    D.circle(ctx, 1054, y - 4, 4.5, { fill: col, alpha: 0.35 + 0.65 * ap });
    D.text(ctx, k, 1068, y, { size: 12.5, family: 'body', weight: 500, color: 'rgba(222,234,248,0.8)', alpha: 0.35 + 0.65 * ap });
    D.text(ctx, v, 1518, y, { size: 13, family: 'mono', weight: 700, color: col, align: 'right', alpha: 0.35 + 0.65 * ap });
  });
  D.panel(ctx, 1048, 452, 468, 76, { fill: 'rgba(5,10,18,0.66)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
  D.text(ctx, 'Δt = ΔL · t_pd', 1066, 488, { size: 20, family: 'mono', weight: 600, color: '#f5f9fe' });
  D.text(ctx, '5 mm × 6 ps/mm = 30 ps', 1066, 514, { size: 12, family: 'mono', color: 'rgba(214,228,246,0.7)' });
  // hedef kartları
  const goals = [
    ['USB 2.0 HS', 'UI 2,08 ns · skew < ~50 ps'],
    ['PCIe / Ethernet', 'çift içi eşleme sıkı; hat arası bütçe ayrı'],
    ['DDR bellek', 'veri + strobe aynı gecikme penceresinde'],
  ];
  goals.forEach(([k, v], i) => {
    const y = 548 + i * 44;
    D.panel(ctx, 1048, y, 468, 38, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.06)', r: 9 });
    D.text(ctx, k, 1062, y + 24, { size: 11, family: 'mono', weight: 700, color: b });
    D.text(ctx, v, 1502, y + 24, { size: 10.6, family: 'body', color: 'rgba(218,232,248,0.72)', align: 'right' });
  });
}

// ===========================================================================
// SAHNE 3 — Via Stub ve Geri Yansıma
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Via Stub ve Geri Yansıma', 'Kullanılmayan via gövdesi açık uçlu bir hat gibi davranır: çeyrek dalgada rezonansa girip sinyali geri yansıtır. Back-drilling stub’ı keser.');
  const c = clock;
  const stubL = 2.0, er = 4.3;
  const v = 299792458 / Math.sqrt(er);
  const fNotch = v / (4 * stubL * 1e-3) / 1e9; // GHz → 18.07

  // Sol: PCB kesiti + via
  D.panel(ctx, 60, 200, 660, 490, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, '16 KATMANLI KART · VIA STUB', { color: '#0b0a1f', bg: '#a78bfa', size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.7 });
  // katmanlar
  const lx = 110, lw = 330, lTop = 272, lBot = 612;
  const layers = 8;
  for (let i = 0; i < layers; i++) {
    const yy = lTop + i * ((lBot - lTop) / (layers - 1));
    ctx.fillStyle = i === 1 || i === 4 || i === 7 ? withAlpha(b, 0.65) : 'rgba(246,182,78,0.78)';
    ctx.fillRect(lx, yy - 3, lw, 6);
    D.text(ctx, `L${i + 1}`, lx - 12, yy + 4, { size: 9.5, family: 'mono', weight: 600, color: i === 1 ? b : 'rgba(214,228,246,0.5)', align: 'right' });
  }
  // dielektrik
  ctx.save(); ctx.globalCompositeOperation = 'destination-over';
  ctx.fillStyle = 'rgba(56,40,18,0.55)'; ctx.fillRect(lx, lTop, lw, lBot - lTop);
  ctx.restore();
  const vx = lx + 180;
  const l1y = lTop, l3y = lTop + 2 * ((lBot - lTop) / 7), l8y = lBot;
  // sinyal viası (L1 → L3), stub L3 → L8
  const drill = 9 * ep(u, 0.5, 0.72); // back-drill ilerlemesi
  ctx.save();
  D.roundRect(ctx, vx - 6, l1y - 6, 12, l8y - l1y + 12, 3); ctx.fillStyle = 'rgba(246,182,78,0.85)'; ctx.fill();
  // matkap boşluğu (içi koyu) — üst kısım L1..L3 arası sinyal geçer, alt kısım stub
  D.roundRect(ctx, vx - 3, l1y - 6, 6, l3y - l1y + 6, 2); ctx.fillStyle = '#f6b64e'; ctx.fill();
  // stub kısmı (L3→L8)
  const stubEnd = l8y - drill * (l8y - l3y) / 40 * 40 / 1; // geri delme yukarıdan aşağı değil, alttan yukarı
  ctx.restore();
  // stub gövdesi: L3'ten aşağıya, back-drill ile kısalır
  const stubBottom = lerp(l8y, l3y + 10, ep(u, 0.52, 0.78));
  ctx.save();
  D.roundRect(ctx, vx - 6, l3y, 12, stubBottom - l3y, 3); ctx.fillStyle = withAlpha('#a78bfa', 0.85); ctx.fill();
  ctx.restore();
  // izler
  D.line(ctx, lx - 40, l1y, vx, l1y, { color: '#f6b64e', lw: 6 });
  D.line(ctx, vx, l3y, lx + lw + 40, l3y, { color: '#f6b64e', lw: 6 });
  D.text(ctx, 'giriş L1', lx - 44, l1y - 16, { size: 10, family: 'mono', weight: 600, color: '#f6d36b' });
  D.text(ctx, 'çıkış L3', lx + lw + 44, l3y - 16, { size: 10, family: 'mono', weight: 600, color: '#f6d36b', align: 'right' });
  // akan sinyal + stub'a giren yansıma
  P.flowAlong(ctx, [[lx - 40, l1y], [vx, l1y], [vx, l3y], [lx + lw + 40, l3y]], c, { count: 4, speed: 0.3, color: '#fff3c8', size: 3.6 });
  if (u < 0.5 || stubBottom > l3y + 40) {
    const sp = mod(c * 0.5, 1);
    if (sp < 0.5) D.glowDot(ctx, vx, lerp(l3y, stubBottom, sp * 2), 3.6, '#c4b5fd', 12, 0.9);
    else D.glowDot(ctx, vx, lerp(stubBottom, l3y, (sp - 0.5) * 2), 3.6, '#fb7185', 12, 0.9);
  }
  // stub uzunluğu ölçüsü
  D.line(ctx, vx + 42, l3y, vx + 42, stubBottom, { color: a, lw: 1.4 });
  D.line(ctx, vx + 36, l3y, vx + 48, l3y, { color: a, lw: 1.4 });
  D.line(ctx, vx + 36, stubBottom, vx + 48, stubBottom, { color: a, lw: 1.4 });
  D.text(ctx, `stub ≈ ${((stubBottom - l3y) / (l8y - l3y) * 2).toFixed(1).replace('.', ',')} mm`, vx + 58, (l3y + stubBottom) / 2 + 4, { size: 11, family: 'mono', weight: 600, color: a });
  D.text(ctx, 'açık uç → tam yansıma (Γ = +1)', vx + 58, l3y + 24, { size: 10.2, family: 'mono', color: '#fb7185' });
  // back-drill etiketi
  D.tag(ctx, vx, l8y + 26, 'BACK-DRILL: stub kesiliyor', { color: '#1a1204', bg: '#fbbf24', size: 10, weight: 700, padX: 8, padY: 4, alpha: ep(u, 0.46, 0.6) });
  D.text(ctx, 'f_çentik = c / (4 · L_stub · √εr)', 110, 656, { size: 12.5, family: 'mono', weight: 600, color: 'rgba(236,244,254,0.85)' });
  D.text(ctx, `L = 2 mm, εr = 4,3 → f ≈ ${fNotch.toFixed(1).replace('.', ',')} GHz`, 110, 678, { size: 11.5, family: 'mono', color: a });

  // Orta: aktarım eğrisi (S21) stub'lı vs stub'sız
  D.panel(ctx, 744, 200, 430, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'AKTARIM (S21) — STUB ETKİSİ', 766, 232, { size: 11, family: 'mono', weight: 600, color: b, ls: 0.9 });
  const gx = 790, gy = 268, gw = 352, gh = 300;
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.28)', lw: 1.2 });
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.28)', lw: 1.2 });
  const fmax = 30; // GHz
  const mapX = (f) => gx + (f / fmax) * gw;
  const mapY = (db) => gy + gh - clamp((db + 50) / 50, 0, 1) * gh;
  [0, 10, 20, 30].forEach((f) => D.text(ctx, `${f}`, mapX(f), gy + gh + 18, { size: 9.8, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'center' }));
  ['0 dB', '−10', '−20', '−30', '−40', '−50'].forEach((l, i) => D.text(ctx, l, gx - 8, mapY(-i * 10), { size: 9.4, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'right', baseline: 'middle' }));
  D.text(ctx, 'f (GHz)', gx + gw, gy + gh + 34, { size: 9.8, family: 'mono', color: 'rgba(214,228,246,0.5)', align: 'right' });
  // stub'sız: yumuşak düşüş
  const s21Clean = (f) => -0.22 * f - 2.2 * (1 - Math.exp(-f / 12));
  // stub'lı: 18.1 GHz'de derin çentik
  const s21Stub = (f) => s21Clean(f) - 26 * Math.exp(-Math.pow((f - fNotch) / 1.4, 2)) - 4 * Math.exp(-Math.pow((f - 3 * fNotch) / 2.2, 2));
  const plotS = (fn, col, lw, glow) => {
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; if (glow) { ctx.shadowColor = col; ctx.shadowBlur = glow; }
    ctx.beginPath();
    for (let i = 0; i <= 180; i++) { const f = (i / 180) * fmax; const X = mapX(f), Y = mapY(Math.max(-50, fn(f))); if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
    ctx.stroke(); ctx.restore();
  };
  plotS(s21Clean, a, 2.6, 8);
  plotS(s21Stub, '#fb7185', 2.8, 10);
  D.line(ctx, mapX(fNotch), gy, mapX(fNotch), gy + gh, { color: 'rgba(251,113,133,0.45)', lw: 1.2, dash: [4, 4] });
  D.tag(ctx, mapX(fNotch) + 6, gy + 34, 'çeyrek dalga çentiği', { color: '#ffe4e6', bg: 'rgba(251,113,133,0.18)', border: 'rgba(251,113,133,0.45)', size: 9.6, weight: 700, padX: 7, padY: 4 });
  D.text(ctx, 'stub’lı', mapX(24), mapY(s21Stub(24)) - 12, { size: 10.5, family: 'mono', weight: 600, color: '#fb7185', align: 'center' });
  D.text(ctx, 'back-drill sonrası', mapX(16), mapY(s21Clean(16)) - 12, { size: 10.5, family: 'mono', weight: 600, color: a, align: 'center' });
  D.paragraph(ctx, 'Stub çeyrek dalga boyunda açık devre gibi davranır: sinyal geri yansır, aktarım çöker. Back-drilling veya mikro-via çözümdür.', 766, 630, 386, { size: 11.3, color: 'rgba(214,228,246,0.68)', lh: 1.42, maxLines: 3 });

  // Sağ: çözüm kartları
  D.panel(ctx, 1194, 200, 346, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'ÇÖZÜM SEÇENEKLERİ', 1216, 232, { size: 11, family: 'mono', weight: 600, color: a, ls: 1 });
  const sols = [
    ['Back-drilling', 'Kontrollü derinlikte matkapla stub alttan kesilir.', '#fbbf24'],
    ['Mikro-via / HDI', 'Via yalnızca gerekli katmanlar arasında açılır; stub oluşmaz.', '#5ad7e8'],
    ['Gömülü via', 'Sinyal yalnızca L1–L3 arasında bağlanır, alt gövde yoktur.', '#a78bfa'],
    ['Katman seçimi', 'Sinyali ince prepreg çiftleri arasında tutmak stub’ı kısaltır.', '#a3e635'],
  ];
  sols.forEach(([k, d, col], i) => {
    const y = 258 + i * 100;
    const ap = ep(u, 0.08 + i * 0.07, 0.26 + i * 0.07);
    D.panel(ctx, 1216, y, 302, 88, { fill: D.mix('#08101c', col, 0.06), stroke: withAlpha(col, 0.32), r: 12, alpha: 0.35 + 0.65 * ap });
    D.text(ctx, k, 1232, y + 28, { size: 13, family: 'mono', weight: 700, color: col, alpha: 0.35 + 0.65 * ap });
    D.paragraph(ctx, d, 1232, y + 50, 272, { size: 10.8, color: 'rgba(218,232,248,0.74)', lh: 1.4, maxLines: 2, alpha: 0.35 + 0.65 * ap });
  });
  D.text(ctx, 'Sinyal hızı ↑ → via sayısı ve tipi başlı başına tasarım kararı.', 1216, 668, { size: 10.4, family: 'body', color: 'rgba(206,224,244,0.56)', maxWidth: 304 });
}

// ===========================================================================
// SAHNE 4 — Sonlandırma: Yansımayı Söndürmek
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Sonlandırma: Yansımayı Söndürmek', 'Yük hattın empedansına eşit değilse dalga geri yansır: Γ = (Z_L − Z₀)/(Z_L + Z₀). Sonlandırma yansımayı kaynağında veya uçta emer.');
  const c = clock;

  // Sol: şema + yansıma diyagramı
  D.panel(ctx, 60, 200, 940, 490, { fill: 'rgba(7,13,24,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.tag(ctx, 84, 232, 'İLETİM HATTI VE YANSIMA MERDİVENİ', { color: '#07120a', bg: a, size: 11, weight: 700, padX: 10, padY: 5, upper: true, ls: 0.7 });
  // üst: devre
  const sy = 300;
  D.circle(ctx, 126, sy, 18, { fill: 'rgba(8,14,25,0.9)', stroke: a, lw: 2 }); D.text(ctx, 'Vs', 126, sy + 4, { size: 11, family: 'mono', weight: 700, color: a, align: 'center' });
  D.roundRect(ctx, 168, sy - 16, 52, 32, 4); ctx.fillStyle = 'rgba(8,14,25,0.9)'; ctx.fill(); ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2; ctx.stroke();
  D.text(ctx, 'Rs', 194, sy - 24, { size: 10.5, family: 'mono', weight: 700, color: '#fbbf24', align: 'center' });
  // hat
  D.line(ctx, 220, sy, 230, sy, { color: '#9fb4cc', lw: 2.4 });
  D.line(ctx, 230, sy - 14, 700, sy - 14, { color: a, lw: 2.6 });
  D.line(ctx, 230, sy + 14, 700, sy + 14, { color: a, lw: 2.6 });
  D.line(ctx, 700, sy, 748, sy, { color: '#9fb4cc', lw: 2.4 });
  D.text(ctx, 'Z₀ = 50 Ω', 465, sy - 28, { size: 12.5, family: 'mono', weight: 700, color: a, align: 'center' });
  // yük
  D.roundRect(ctx, 748, sy - 16, 56, 32, 4); ctx.fillStyle = 'rgba(8,14,25,0.9)'; ctx.fill(); ctx.strokeStyle = b; ctx.lineWidth = 2; ctx.stroke();
  D.text(ctx, 'Z_L', 776, sy - 24, { size: 11, family: 'mono', weight: 700, color: b, align: 'center' });
  D.text(ctx, 'R_L / C ile', 776, sy + 36, { size: 9.8, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'center' });
  // ileri/geri dalga okları
  P.flowAlong(ctx, [[240, sy - 2], [690, sy - 2]], c, { count: 3, speed: 0.32, color: '#eaffc8', size: 3.8, shape: 'arrow' });
  P.flowAlong(ctx, [[690, sy + 30], [240, sy + 30]], c, { count: 2, speed: 0.26, color: '#ffd0d8', size: 3.4, shape: 'arrow', offset: 0.3 });
  D.text(ctx, 'ileri dalga', 300, sy + 50, { size: 10, family: 'mono', weight: 600, color: a });
  D.text(ctx, 'yansıyan dalga', 640, sy + 50, { size: 10, family: 'mono', weight: 600, color: '#fb7185', align: 'right' });

  // alt: yansıma merdiveni (bounce diagram)
  const bx0 = 140, bx1 = 840, by0 = 404, by1 = 640;
  D.line(ctx, bx0, by0, bx0, by1, { color: 'rgba(255,255,255,0.25)', lw: 1.2 });
  D.line(ctx, bx1, by0, bx1, by1, { color: 'rgba(255,255,255,0.25)', lw: 1.2 });
  D.text(ctx, 'kaynak (x=0)', bx0, by1 + 20, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.55)', align: 'center' });
  D.text(ctx, 'yük (x=ℓ)', bx1, by1 + 20, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.55)', align: 'center' });
  // zikzak dalga yolu
  const reflL = 0.35, reflR = 0.8; // kaynakta Γs, yükte ΓL örnek
  let xa = bx0, ya = by0, amp = 1;
  const pts = [[xa, ya]];
  for (let k = 0; k < 7; k++) {
    xa = k % 2 === 0 ? bx1 : bx0;
    ya += 30;
    amp *= k % 2 === 0 ? reflR : reflL;
    pts.push([xa, ya]);
  }
  P.strokePolyline(ctx, pts, { color: '#9fb4cc', lw: 1.8, dash: [5, 5] });
  // ilerleyen darbe
  const ph = mod(c * 0.28, 1) * (pts.length - 1);
  const si = Math.floor(ph), sf = ph - si;
  if (si < pts.length - 1) {
    const px = lerp(pts[si][0], pts[si + 1][0], sf), py = lerp(pts[si][1], pts[si + 1][1], sf);
    const ampNow = Math.pow(reflL * reflR, si / 2) * (si % 2 ? reflR : 1);
    D.glowDot(ctx, px, py, 4 + ampNow * 4, si % 2 ? '#fb7185' : a, 14, 0.95);
  }
  D.text(ctx, 'yansıma her turda Γ_s·Γ_L kadar zayıflar; uyumlu uçta Γ = 0 → tek darbe', 140, 683, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.66)' });

  // Sağ: sonlandırma türleri
  D.panel(ctx, 1024, 200, 516, 490, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'SONLANDIRMA TÜRLERİ', 1048, 236, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const kinds = [
    { t: 'Seri (kaynakta)', f: 'R_s = Z₀ − R_out', d: 'Sürücünün çıkışına eklenir; ilk yansımayı kaynakta emer. Düşük güç, tek yönlü hatlarda yaygın.', col: '#a3e635', icon: 'S' },
    { t: 'Paralel (uçta)', f: 'R_L = Z₀', d: 'Hattın ucunda toprağa 50 Ω; her iki uçta yansıma yok. Sürekli güç tüketir, yüksek hızlı saatlerde tercih edilir.', col: '#5ad7e8', icon: 'P' },
    { t: 'Thevenin / AC', f: 'R1 ∥ R2 = Z₀ · C ile DC kes', d: 'İki dirençle eşdeğer empedans; seri kondansatör DC akımı keser, alıcı ön gerilimini korur.', col: '#fbbf24', icon: 'T' },
  ];
  kinds.forEach((k, i) => {
    const y = 258 + i * 104;
    const ap = ep(u, 0.06 + i * 0.08, 0.24 + i * 0.08);
    D.panel(ctx, 1048, y, 468, 92, { fill: D.mix('#08101c', k.col, 0.07), stroke: withAlpha(k.col, 0.34), r: 13, alpha: 0.35 + 0.65 * ap });
    D.circle(ctx, 1076, y + 30, 14, { fill: withAlpha(k.col, 0.16), stroke: withAlpha(k.col, 0.6), lw: 1.4, alpha: 0.35 + 0.65 * ap });
    D.text(ctx, k.icon, 1076, y + 35, { size: 12, family: 'mono', weight: 700, color: k.col, align: 'center', alpha: 0.35 + 0.65 * ap });
    D.text(ctx, k.t, 1100, y + 25, { size: 13.2, family: 'body', weight: 700, color: '#f5f9fe', alpha: 0.35 + 0.65 * ap });
    D.text(ctx, k.f, 1100, y + 45, { size: 11.2, family: 'mono', weight: 600, color: k.col, alpha: 0.35 + 0.65 * ap });
    D.paragraph(ctx, k.d, 1100, y + 63, 400, { size: 10.2, color: 'rgba(218,232,248,0.72)', lh: 1.32, maxLines: 2, alpha: 0.35 + 0.65 * ap });
  });
  // Γ formül kutusu
  D.panel(ctx, 1048, 580, 468, 86, { fill: 'rgba(5,10,18,0.66)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
  D.text(ctx, 'Γ = (Z_L − Z₀) / (Z_L + Z₀)', 1066, 614, { size: 16.5, family: 'mono', weight: 600, color: '#f5f9fe' });
  D.text(ctx, 'açık uç Γ = +1 · kısa devre Γ = −1 · uyumlu yük Γ = 0', 1066, 644, { size: 10.5, family: 'mono', color: 'rgba(214,228,246,0.66)' });
}

// ===========================================================================
// SAHNE 5 — Göz Diyagramı ve Jitter
// ===========================================================================
function buildEye(ctx, x, y, w, h, opts) {
  const { noise = 0.06, jitter = 0.04, bits = 22, t = 0, col = '#a3e635', accent = '#a3e635', label = '', sub = '', frac = 1 } = opts;
  D.panel(ctx, x, y, w, h, { fill: 'rgba(4,9,17,0.86)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
  ctx.save();
  D.roundRect(ctx, x, y, w, h, 16); ctx.clip();
  // ızgara
  ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 1;
  for (let i = 1; i < 8; i++) { const gx = x + (w * i) / 8; ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke(); }
  for (let i = 1; i < 4; i++) { const gy = y + (h * i) / 4; ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke(); }
  ctx.restore();
  const cy = y + h * 0.52, amp = h * 0.26, ui = w / 2.2;
  // merkez eksen
  D.line(ctx, x + 14, cy, x + w - 14, cy, { color: 'rgba(255,255,255,0.1)', lw: 1, dash: [3, 5] });
  // sembol dizisi
  const seq = [];
  for (let i = 0; i < bits; i++) seq.push(rand(i * 7.3 + 1.7) > 0.5 ? 1 : -1);
  const nTraces = Math.round(84 * frac);
  ctx.save();
  for (let tr = 0; tr < nTraces; tr++) {
    const off = rand(tr * 3.7 + 9) * 2 - 1;
    const bitOff = (rand(tr * 5.1 + 3) * seq.length) | 0;
    ctx.strokeStyle = withAlpha(tr % 5 === 0 ? accent : col, 0.11);
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    for (let px = 0; px <= ui * 2; px += 4) {
      const u = px / ui; // 0..2 (iki UI)
      const idx = (bitOff + Math.floor(u)) % seq.length;
      const b0 = seq[idx], b1 = seq[(idx + 1) % seq.length];
      let v = b0;
      // geçiş: 0.5 civarında yumuşak
      const sj = jitter * off * 2.2;
      const trPos = ((u % 1) - 0.5 - sj) / 0.14;
      if (b0 !== b1) v = lerp(b0, b1, 0.5 + 0.5 * Math.tanh(trPos));
      else v = b0;
      // yükselme/aşma hafif
      const n = (rand(tr * 1.3 + px * 0.37) - 0.5) * noise * 2 + Math.sin(px * 0.14 + tr + t * 3) * noise * 0.5;
      const X = x + 26 + (px / (ui * 2)) * (w - 52);
      const Y = cy - (v * amp + n * amp * 2);
      if (px === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
    }
    ctx.stroke();
  }
  ctx.restore();
  // göz maskesi (altın yasak bölge)
  const mw = ui * 0.42, mh = amp * (1.05 - noise * 3 - jitter * 4);
  ctx.save(); ctx.fillStyle = 'rgba(251,191,36,0.1)'; ctx.strokeStyle = 'rgba(251,191,36,0.55)'; ctx.lineWidth = 1.3; ctx.setLineDash([5, 4]);
  D.roundRect(ctx, x + w / 2 - mw / 2, cy - mh / 2, mw, mh, 8); ctx.fill(); ctx.stroke(); ctx.restore();
  // etiketler
  if (label) D.tag(ctx, x + 16, y + 24, label, { color: '#07120a', bg: accent, size: 10.5, weight: 700, padX: 9, padY: 4.5, upper: true, ls: 0.6 });
  if (sub) D.text(ctx, sub, x + w - 16, y + 28, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.65)', align: 'right' });
  return { cy, amp, mw, mh, ui };
}

function scene5(E) {
  const { ctx, u, t, clock, accent: a, accent2: b } = E;
  E.header('Göz Diyagramı ve Jitter', 'Ardışık sembolleri birim aralık boyunca üst üste bindirince göz açılır: yüksekliği gürültü, genişliği jitter belirler.');
  const c = clock;

  // Sol: temiz göz
  const e1 = buildEye(ctx, 60, 200, 560, 300, { noise: 0.035, jitter: 0.018, t: c, col: a, accent: a, label: 'TEMİZ GÖZ', sub: 'USB 2.0 HS · UI 2,08 ns', frac: ep(u, 0.02, 0.3) });
  // Orta: gürültülü / jitter'lı göz
  const e2 = buildEye(ctx, 640, 200, 560, 300, { noise: 0.1, jitter: 0.075, t: c, col: '#fb7185', accent: '#fb7185', label: 'GÜRÜLTÜ + JİTTER', sub: 'göz kapanıyor', frac: ep(u, 0.08, 0.38) });
  // Sağ: metrikler
  D.panel(ctx, 1220, 200, 320, 300, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
  D.text(ctx, 'ÖLÇÜTLER', 1242, 232, { size: 11, family: 'mono', weight: 600, color: a, ls: 1 });
  const met = [
    ['Göz yüksekliği', '%72', a], ['Göz genişliği', '%81 UI', a],
    ['RJ (rms)', '1,2 ps', b], ['DJ (pp)', '8 ps', '#fbbf24'],
  ];
  met.forEach(([k, v, col], i) => {
    const y = 270 + i * 48;
    D.text(ctx, k, 1242, y, { size: 11.5, family: 'body', color: 'rgba(214,228,246,0.64)' });
    D.text(ctx, v, 1518, y, { size: 17, family: 'mono', weight: 700, color: col, align: 'right' });
    D.line(ctx, 1242, y + 14, 1518, y + 14, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });
  D.text(ctx, 'Göz maskesi: yasak bölge (altın)', 1242, 480, { size: 10.5, family: 'mono', color: '#fbbf24' });

  // Alt sol: jitter bileşenleri
  D.panel(ctx, 60, 520, 700, 170, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
  D.text(ctx, 'JITTER BİLEŞENLERİ', 84, 552, { size: 11, family: 'mono', weight: 600, color: a, ls: 1 });
  const jit = [
    ['RJ · rastgele', 'Isıl gürültü, Gauss dağılımı; sınırsız kuyruk, BER ile ölçülür.', b],
    ['DJ · deterministik', 'Desen ve kanal kaynaklı; sınırlı genlik (ISI, DCD, PWM).', '#fbbf24'],
    ['DCD', 'Yükselen/düşen kenar süresi farkı → göz yatayda simetrik kapanır.', '#fb7185'],
  ];
  jit.forEach(([k, d, col], i) => {
    const y = 584 + i * 34;
    D.circle(ctx, 94, y - 4, 4.5, { fill: col });
    D.text(ctx, k, 106, y, { size: 11.8, family: 'mono', weight: 700, color: col });
    D.text(ctx, d, 250, y, { size: 11.5, family: 'body', color: 'rgba(218,232,248,0.76)', maxWidth: 490 });
  });

  // Alt orta: bathtub eğrisi
  D.panel(ctx, 784, 520, 756, 170, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
  D.text(ctx, 'BER HAVUZU (BATHTUB) — ÖRNEKLEME ANI vs HATA ORANI', 806, 552, { size: 11, family: 'mono', weight: 600, color: a, ls: 0.8 });
  const bx = 850, by = 574, bw = 588, bh = 86;
  D.line(ctx, bx, by, bx, by + bh, { color: 'rgba(255,255,255,0.25)', lw: 1.2 });
  D.line(ctx, bx, by + bh, bx + bw, by + bh, { color: 'rgba(255,255,255,0.25)', lw: 1.2 });
  // BER havuzu: gözün ortasında hata oranı tabana iner (10^-12), kenarlarda yükselir
  const berNorm = (s) => {
    const x = Math.abs(s - 0.5) * 2; // 0 merkez .. 1 kenar
    const d = clamp(x / 0.42, 0, 1);
    return Math.pow(d, 2.6) * (3 - 2 * d) + 0.02; // 0..1 (log ölçekli gösterim)
  };
  ctx.save(); ctx.strokeStyle = b; ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.shadowColor = b; ctx.shadowBlur = 8;
  ctx.beginPath();
  for (let i = 0; i <= 180; i++) { const s = i / 180; const X = bx + s * bw, Y = by + bh - berNorm(s) * bh; if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.restore();
  // örnekleme anı
  const sOpt = 0.5 + Math.sin(c * 0.9) * 0.03;
  D.line(ctx, bx + sOpt * bw, by, bx + sOpt * bw, by + bh, { color: withAlpha(a, 0.6), lw: 1.3, dash: [4, 4] });
  D.glowDot(ctx, bx + sOpt * bw, by + bh - berNorm(sOpt) * bh, 4.5, a, 12, 1);
  D.text(ctx, '10⁻¹² hedef (göz ortası)', bx + bw - 6, by + 12, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.62)', align: 'right' });
  D.text(ctx, '10⁻² kenar', bx + 6, by + 12, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.5)' });
  D.text(ctx, 'örnekleme anı', bx + sOpt * bw, by + bh + 20, { size: 10, family: 'mono', weight: 600, color: a, align: 'center' });
  D.text(ctx, 'gözün ortası', bx + 4, by + bh + 20, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.5)' });
}

export function renderCh06(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else if (E.sceneIndex === 3) scene4(E);
  else scene5(E);
}
