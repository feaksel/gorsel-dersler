// Bölüm 00 — Elektriğin ABC'si (4 sahne)
import * as D from '../engine/draw.js';
import * as X from '../engine/elec.js';

const { TAU, clamp, lerp, withAlpha, mod, ease, prog } = D;
const { panel, roundRect, text, circle, line, glowDot, arrow, paragraph, photoCard } = D;
const wf = X.wire, flow = X.flow;

function scene1(E) {
  const { ctx, t, u, dur, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Pilden Devreye', 'Volta yığınından kapalı devreye: yük, gerilim ve akım aynı çevrimde.');

  // Tarihî fotoğraf
  photoCard(ctx, 'img/history/voltaic-pile.webp', 78, 200, 286, 456, {
    t, accent: a, badge: '1800 · VOLTA YIĞINI', caption: 'Foto: Wikimedia Commons · D. Daderot · PD', alignY: 0.42, kenBurns: 0.05, r: 18,
  });

  // Devre çevrimi
  const L = 480, R = 1390, T = 316, B = 620;
  const bx = 670, rx = 910, rlen = 150;
  // teller
  wf(ctx, [[L, T], [bx - 74, T]], { color: X.COL.wire, lw: 3 });
  wf(ctx, [[bx + 74, T], [R, T], [R, 430]], { color: X.COL.wire, lw: 3 });
  wf(ctx, [[R, 522], [R, B], [rx + rlen / 2, B]], { color: X.COL.wire, lw: 3 });
  wf(ctx, [[rx - rlen / 2, B], [L, B], [L, T]], { color: X.COL.wire, lw: 3 });
  // Düğümler
  [[L, T], [R, T], [R, B], [L, B]].forEach(([x, y]) => X.nodeDot(ctx, x, y, { r: 5.5 }));

  // Akım yolu
  const loopPts = [[L, T], [R, T], [R, B], [L, B], [L, T]];
  flow(ctx, loopPts, t, { count: 18, speed: 170, color: X.COL.i, size: 4.4, alpha: 0.95 });

  // Pil
  X.battery(ctx, bx, T, { value: 'V = 12 V', label: 'DC KAYNAK', color: b, size: 1.02 });

  // Direnç
  const heat = 0.55 + 0.35 * Math.sin(t * 2.4);
  X.resistor(ctx, rx, B, rlen, { label: 'R', value: '4 Ω', color: '#dbe7fb', active: heat });
  // Isı dalgaları
  for (let i = 0; i < 5; i++) {
    const ph = mod(t * 0.55 + i / 5, 1);
    const hx = rx - 46 + i * 23 + Math.sin(t * 1.4 + i) * 6;
    const hy = B - 26 - ph * 66;
    circle(ctx, hx, hy, 3.4, { fill: withAlpha('#ff9f43', (1 - ph) * 0.55) });
  }

  // Lamba
  const lit = 0.72 + 0.28 * Math.sin(t * 2.4);
  X.lamp(ctx, R, 476, { r: 38, lit, label: 'YÜK' });
  const rg = ctx.createRadialGradient(R, 476, 6, R, 476, 150);
  rg.addColorStop(0, withAlpha('#ffd166', 0.24 * lit)); rg.addColorStop(1, withAlpha('#ffd166', 0));
  ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(R, 476, 150, 0, TAU); ctx.fill();

  // Yön oku ve akım etiketi
  D.arrow(ctx, 1130, T, 1214, T, { color: X.COL.i, lw: 2.6, head: 11 });
  D.tag(ctx, 1172, T - 36, 'I = 3,00 A', { color: X.COL.i, bg: withAlpha(X.COL.i, 0.09), border: withAlpha(X.COL.i, 0.26), size: 13, weight: 600, align: 'center' });
  D.tag(ctx, 640, 560, 'elektron akışı ↺', { color: withAlpha('#e9f1fc', 0.6), bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', size: 11.5, weight: 500, align: 'center' });

  // Alt okuma kutuları
  const boxes = [
    { l: 'YÜK — 1 COULOMB', v: '6,242×10¹⁸ e⁻', s: 'başlangıç' },
    { l: 'GERİLİM — 1 VOLT', v: '1 J / C', s: 'enerji / yük' },
    { l: 'AKIM — 1 AMPER', v: '1 C / s', s: 'yük / saniye' },
  ];
  boxes.forEach((bx2, i) => {
    const xx = 480 + i * 310;
    X.readoutBox(ctx, xx, 672, 292, 86, bx2.l, bx2.v, { accent: i === 2 ? X.COL.i : b, sub: bx2.s, alpha: 0.6 + 0.4 * D.appear(u, 0.08 + i * 0.1, 0.1) });
  });

  // Formül ipucu
  D.tag(ctx, 1388, 704, 'V = W / Q', { color: withAlpha(a, 0.9), bg: withAlpha(a, 0.08), border: withAlpha(a, 0.24), size: 12, weight: 600, align: 'right' });
  D.tag(ctx, 1388, 742, 'I = Q / t', { color: withAlpha(X.COL.i, 0.9), bg: withAlpha(X.COL.i, 0.08), border: withAlpha(X.COL.i, 0.24), size: 12, weight: 600, align: 'right' });
}

function scene2(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Ohm Yasası: Üçlü Denge', 'Gerilim, akım ve direnç tek bir oranda kilitlidir: I = V / R.');

  // Sol devre paneli
  panel(ctx, 80, 186, 640, 570, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  text(ctx, 'DEVRE — CANLI ÖLÇÜM', 106, 222, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.4 });

  const Rval = 4;
  // Değişen gerilim: 3..11 V arasında nefes gibi salınır
  const Vnow = 7 + 4 * Math.sin(t * 0.72 - 0.4);
  const Inow = Vnow / Rval;

  const L = 150, R = 628, T = 318, B = 556;
  const bx = 270, ry = 437;
  wf(ctx, [[L, T], [bx - 78, T]], { color: X.COL.wire, lw: 3 });
  wf(ctx, [[bx + 78, T], [R, T], [R, ry - 78]], { color: X.COL.wire, lw: 3 });
  wf(ctx, [[R, ry + 78], [R, B], [L, B], [L, T]], { color: X.COL.wire, lw: 3 });
  [[L, T], [R, T], [R, B], [L, B]].forEach(([x, y]) => X.nodeDot(ctx, x, y));
  flow(ctx, [[L, T], [R, T], [R, B], [L, B], [L, T]], t, { count: 13, speed: 60 + Inow * 42, color: X.COL.i, size: 4.2 });
  X.battery(ctx, bx, T, { value: `V = ${X.fmtTr(Vnow, 2)} V`, label: 'KAYNAK', color: b, size: 0.98 });
  X.resistor(ctx, R, ry, 150, { orient: 'v', label: 'R', value: '4 Ω', color: '#dbe7fb', active: 0.45 + 0.3 * Math.sin(t * 1.6) });
  // Ampermetre
  circle(ctx, L, 437, 32, { fill: 'rgba(9,15,27,0.95)', stroke: X.COL.i, lw: 2.4 });
  text(ctx, 'A', L, 438, { size: 22, family: 'mono', weight: 700, color: X.COL.i, align: 'center', baseline: 'middle' });
  wf(ctx, [[L, T], [L, 405]], { color: X.COL.wire, lw: 3 });
  wf(ctx, [[L, 469], [L, B]], { color: X.COL.wire, lw: 3 });
  text(ctx, 'I', 186, 422, { size: 13, family: 'mono', weight: 600, color: X.COL.i });
  // Gerilim oku
  D.line(ctx, 600, 330, 660, 330, { color: withAlpha(b, 0.5), lw: 1.4, dash: [4, 5] });
  D.line(ctx, 600, 544, 660, 544, { color: withAlpha(b, 0.5), lw: 1.4, dash: [4, 5] });
  D.arrow(ctx, 660, 436, 660, 336, { color: b, lw: 2.2, head: 9, double: true, alpha: 0.85 });
  text(ctx, 'V', 680, 442, { size: 17, family: 'mono', weight: 700, color: b, align: 'center' });

  // Büyük denklem
  panel(ctx, 124, 600, 552, 122, { fill: 'rgba(10,17,31,0.84)', stroke: withAlpha(a, 0.24), r: 16 });
  text(ctx, 'I = V / R', 152, 650, { size: 30, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.5 });
  text(ctx, `${X.fmtTr(Vnow, 2)} V ÷ 4 Ω = ${X.fmtTr(Inow, 2)} A`, 152, 692, { size: 17, family: 'mono', weight: 600, color: X.COL.i });
  text(ctx, 'grafikteki eğim = 1 / R', 656, 636, { size: 11, family: 'mono', color: X.COL.dim, align: 'right' });

  // Sağ grafik
  panel(ctx, 758, 186, 762, 660, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  text(ctx, 'AKIM – GERİLİM GRAFİĞİ', 786, 222, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.4 });
  const gx = 850, gy = 258, gw = 600, gh = 392;
  X.graphFrame(ctx, gx, gy, gw, gh, {
    xLabel: 'V (volt)', yLabel: 'I (amper)', gridX: 6, gridY: 4, zeroY: 0,
    xTicks: [0, 3, 6, 9, 12].map((v) => ({ p: v / 12, l: `${v}` })),
    yTicks: [0, 1, 2, 3, 4].map((v) => ({ p: v / 4, l: `${v}` })),
  });
  const px = (V) => gx + (V / 12) * gw;
  const py = (I) => gy + gh - (I / 4) * gh;
  // 2Ω, 8Ω hatları
  X.plotXY(ctx, gx, gy, gw, gh, (V) => V / 2, { xMin: 0, xMax: 12, yMin: 0, yMax: 4, color: withAlpha('#9fb6d8', 0.38), lw: 1.8, dash: [5, 6] });
  X.plotXY(ctx, gx, gy, gw, gh, (V) => V / 8, { xMin: 0, xMax: 12, yMin: 0, yMax: 4, color: withAlpha('#9fb6d8', 0.38), lw: 1.8, dash: [5, 6] });
  X.plotXY(ctx, gx, gy, gw, gh, (V) => V / 4, { xMin: 0, xMax: 12, yMin: 0, yMax: 4, color: X.COL.i, lw: 3.4, glow: 14 });
  text(ctx, '2 Ω', px(9.2), py(4.9) + 10, { size: 12, family: 'mono', weight: 600, color: 'rgba(190,208,234,0.62)' });
  text(ctx, '8 Ω', px(11.4), py(1.55), { size: 12, family: 'mono', weight: 600, color: 'rgba(190,208,234,0.62)' });
  text(ctx, '4 Ω', px(8.4), py(2.35), { size: 13, family: 'mono', weight: 700, color: X.COL.i });
  // çalışma noktası
  const cx = px(Vnow), cy = py(Inow);
  D.line(ctx, cx, gy + gh, cx, cy, { color: withAlpha(b, 0.5), lw: 1.4, dash: [4, 5] });
  D.line(ctx, gx, cy, cx, cy, { color: withAlpha(b, 0.5), lw: 1.4, dash: [4, 5] });
  glowDot(ctx, cx, cy, 7, '#ffffff', 22, 1);
  circle(ctx, cx, cy, 14 + 4 * Math.sin(t * 3), { stroke: withAlpha(b, 0.4), lw: 1.6 });
  // teğet/üçgen ipucu
  paragraph(ctx, 'Doğru ne kadar dikse direnç o kadar küçüktür; eğim iletkenliktir. Aynı doğru üzerinde V ile I birlikte büyür.', 786, 706, 700, { size: 13, weight: 500, color: 'rgba(212,226,244,0.66)', lh: 1.5, maxLines: 2 });
  // okuma kartları
  const ro = [
    { x: 1030, y: 660, w: 150, h: 66, l: 'V', v: `${X.fmtTr(Vnow, 2)} V`, c: b },
    { x: 1190, y: 660, w: 150, h: 66, l: 'R', v: '4 Ω', c: '#e9f1fc' },
    { x: 1350, y: 660, w: 148, h: 66, l: 'I', v: `${X.fmtTr(Inow, 2)} A`, c: X.COL.i },
  ];
  ro.forEach((r) => {
    roundRect(ctx, r.x, r.y, r.w, r.h, 12); ctx.fillStyle = 'rgba(9,15,28,0.86)'; ctx.fill(); ctx.strokeStyle = withAlpha(r.c, 0.3); ctx.lineWidth = 1.2; ctx.stroke();
    text(ctx, r.l, r.x + 14, r.y + 22, { size: 10.5, family: 'mono', weight: 600, color: withAlpha(r.c, 0.72) });
    text(ctx, r.v, r.x + 14, r.y + 49, { size: 21, family: 'display', weight: 600, color: '#f7f9fd' });
  });
}

function scene3(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Güç ve Isı', 'P = V·I: 12 V, 4 Ω ve 3 A bir direnci 36 W ısıtır.');

  // Sol panel: direnç ve ısı
  panel(ctx, 80, 186, 660, 580, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  text(ctx, 'DİRENÇTE HARCANAN GÜÇ', 106, 222, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.4 });
  const T = 320, B = 604, L = 140, R = 676;
  const rx = 420, rlen = 230;
  wf(ctx, [[L, T], [rx - 78, T], [rx - rlen / 2, T]], { color: X.COL.wire, lw: 3 });
  wf(ctx, [[rx + rlen / 2, T], [R, T], [R, B]], { color: X.COL.wire, lw: 3 });
  wf(ctx, [[R, B], [L, B], [L, T]], { color: X.COL.wire, lw: 3 });
  flow(ctx, [[L, T], [R, T], [R, B], [L, B], [L, T]], t, { count: 16, speed: 155, color: X.COL.i, size: 4.3 });
  X.battery(ctx, 150, T, { orient: 'v', value: null, label: null, color: b, size: 0.95 });
  // dikey pil için etiket
  text(ctx, '12 V', 112, 312 + 96, { size: 15, family: 'mono', weight: 600, color: b, align: 'center' });
  X.resistor(ctx, rx, T, rlen, { label: 'R', value: '4 Ω', color: '#dbe7fb', active: 0.78 + 0.2 * Math.sin(t * 3.2) });
  // sıcak hale
  const pulse = 0.78 + 0.22 * Math.sin(t * 3.2);
  const rg = ctx.createRadialGradient(rx, T, 10, rx, T, 170);
  rg.addColorStop(0, withAlpha('#ff7a52', 0.2 * pulse)); rg.addColorStop(1, withAlpha('#ff7a52', 0));
  ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(rx, T, 170, 0, TAU); ctx.fill();
  // ısı parçacıkları
  for (let i = 0; i < 16; i++) {
    const ph = mod(t * (0.35 + (i % 3) * 0.08) + i / 16, 1);
    const hx = rx - 86 + (i % 8) * 24 + Math.sin(t * 1.9 + i) * 10;
    const hy = T - 26 - ph * 98;
    const c = i % 3 === 0 ? '#ffd166' : '#ff8f6b';
    glowDot(ctx, hx, hy, 2.6 + (i % 2) * 0.8, c, 10, (1 - ph) * 0.75);
  }
  // okuma kutuları
  const ro = [
    { x: 114, y: 392, w: 190, h: 82, l: 'GERİLİM V', v: '12,0 V', c: b },
    { x: 114, y: 492, w: 190, h: 82, l: 'AKIM I', v: '3,00 A', c: X.COL.i },
    { x: 116, y: 604, w: 188, h: 92, l: 'GÜÇ P', v: '36,0 W', c: '#ff8f6b', big: true },
  ];
  ro.forEach((r) => X.readoutBox(ctx, r.x, r.y, r.w, r.h, r.l, r.v, { accent: r.c, big: r.big }));
  // ampul / sıcaklık göstergesi
  const temp = 0.3 + 0.7 * pulse;
  roundRect(ctx, 360, 520, 340, 16, 8); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  const tg = ctx.createLinearGradient(360, 0, 700, 0); tg.addColorStop(0, '#ffd166'); tg.addColorStop(1, '#ff6b6b');
  roundRect(ctx, 360, 520, 340 * temp, 16, 8); ctx.fillStyle = tg; ctx.fill();
  text(ctx, 'ısınma', 360, 512, { size: 11, family: 'mono', color: X.COL.dim });
  text(ctx, `${Math.round(38 + 92 * temp)} °C`, 700, 512, { size: 12.5, family: 'mono', weight: 600, color: '#ffb08a', align: 'right' });
  text(ctx, 'Direnç gücü: 0,25 W tipik bir çeyrek vatlık direnç 36 W taşıyamaz — anında yanar.', 360, 574, { size: 12.5, family: 'body', weight: 500, color: 'rgba(212,226,244,0.64)', maxWidth: 340 });

  // Sağ üst: güç formülleri
  panel(ctx, 768, 186, 752, 264, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  text(ctx, 'ÜÇ EŞDEĞER İFADE', 794, 222, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.4 });
  const rows = [
    ['P = V · I', '12 V × 3 A = 36 W', 0.0],
    ['P = I² · R', '9 A² × 4 Ω = 36 W', 0.12],
    ['P = V² / R', '144 V² ÷ 4 Ω = 36 W', 0.24],
  ];
  rows.forEach(([f, s, d], i) => {
    const yy = 264 + i * 56;
    const al = D.appear(E.u, d, 0.08);
    roundRect(ctx, 792, yy, 704, 46, 12); ctx.fillStyle = `rgba(255,255,255,${0.03 + 0.03 * (i === 0 ? 1 : 0)})`; ctx.fill();
    ctx.strokeStyle = withAlpha(i === 0 ? a : 'rgba(255,255,255,0.09)', i === 0 ? 0.32 : 0.09); ctx.lineWidth = 1.2; ctx.stroke();
    text(ctx, f, 812, yy + 30, { size: 20, family: 'mono', weight: 600, color: i === 0 ? a : '#f2f6fc', alpha: al });
    text(ctx, s, 1478, yy + 30, { size: 14.5, family: 'mono', weight: 500, color: 'rgba(214,228,246,0.7)', align: 'right', alpha: al });
  });

  // Sağ alt: pil enerjisi
  panel(ctx, 768, 474, 752, 292, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  text(ctx, 'ENERJİ: WATT-SAAT → JOULE', 794, 510, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.4 });
  // pil çizimi
  roundRect(ctx, 800, 548, 176, 88, 12); ctx.strokeStyle = withAlpha(b, 0.8); ctx.lineWidth = 2.4; ctx.fillStyle = 'rgba(255,209,102,0.06)'; ctx.fill(); ctx.stroke();
  roundRect(ctx, 976, 574, 12, 36, 4); ctx.fillStyle = withAlpha(b, 0.8); ctx.fill();
  const level = 0.5 + 0.42 * Math.sin(t * 0.6);
  const bg2 = ctx.createLinearGradient(808, 0, 968, 0); bg2.addColorStop(0, withAlpha(b, 0.75)); bg2.addColorStop(1, withAlpha(a, 0.75));
  roundRect(ctx, 810, 558, 156 * level, 68, 8); ctx.fillStyle = bg2; ctx.fill();
  text(ctx, '9 V', 888, 600, { size: 24, family: 'display', weight: 600, color: '#0a101c', align: 'center' });
  text(ctx, '500 mAh', 888, 668, { size: 13, family: 'mono', weight: 600, color: b, align: 'center' });
  const calc = [
    ['E = V · Q', '9 V × 0,5 Ah'],
    ['= 4,5 Wh', 'vat-saat'],
    ['= 16,2 kJ', '1 Wh = 3.600 J'],
  ];
  calc.forEach(([f, s], i) => {
    const yy = 566 + i * 54;
    text(ctx, f, 1040, yy, { size: 21, family: 'display', weight: 600, color: i === 2 ? '#f7f9fd' : b });
    text(ctx, s, 1478, yy - 2, { size: 12.5, family: 'mono', weight: 500, color: 'rgba(212,226,244,0.58)', align: 'right' });
    if (i < 2) D.line(ctx, 1040, yy + 14, 1478, yy + 14, { color: 'rgba(255,255,255,0.07)', lw: 1 });
  });
  paragraph(ctx, 'Enerji, gücün çalışma süresiyle çarpımıdır: 1 W · 1 s = 1 J. Watt-saat günlük hayatta daha kullanışlıdır.', 1040, 728, 436, { size: 12.2, weight: 500, color: 'rgba(210,225,244,0.62)', lh: 1.45, maxLines: 2 });
}

function scene4(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Ölçmek: Multimetre', 'Voltmetre paralel, ampermetre seri; ölçüm devreyi değiştirmemeli.');

  photoCard(ctx, 'img/history/bench-psu.webp', 78, 198, 274, 428, {
    t, accent: b, badge: 'TEZGÂH KAYNAĞI', caption: 'Foto: Wikimedia Commons · D. Parker · CC0', alignY: 0.3, kenBurns: 0.05, r: 18,
  });
  // Foto altı not
  panel(ctx, 78, 642, 274, 108, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.08)', r: 16 });
  text(ctx, 'GÜVENLİ ÖLÇÜM', 96, 668, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.2 });
  D.paragraph(ctx, 'Akım girişi sigortalıdır; önce voltaj/Ω kademesi, akım için seri prize geç.', 96, 692, 238, { size: 12, weight: 500, color: 'rgba(214,228,246,0.72)', lh: 1.42, maxLines: 3 });

  // Panel A: voltmetre
  panel(ctx, 380, 186, 556, 276, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'VOLTMETRE — PARALEL', 404, 220, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.3 });
  text(ctx, 'Rin ≈ 10 MΩ', 910, 220, { size: 11.5, family: 'mono', weight: 600, color: X.COL.dim, align: 'right' });
  // devre
  const vT = 300, vB = 392, vL = 430, vR = 890;
  wf(ctx, [[vL, vT], [vL, vB], [550, vB]], { color: X.COL.wire, lw: 2.6 });
  wf(ctx, [[650, vB], [vR, vB], [vR, vT], [700, vT]], { color: X.COL.wire, lw: 2.6 });
  wf(ctx, [[vL, vT], [500, vT]], { color: X.COL.wire, lw: 2.6 });
  wf(ctx, [[600, vT], [vR, vT]], { color: X.COL.wire, lw: 2.6 });
  X.battery(ctx, 550, vB, { orient: 'h', value: null, label: null, color: b, size: 0.7 });
  text(ctx, '12 V', 550, vB + 42, { size: 12.5, family: 'mono', weight: 600, color: b, align: 'center' });
  X.resistor(ctx, 550, vT, 100, { label: '', value: '', color: '#dbe7fb', active: 0.3 });
  text(ctx, '4 Ω', 550, vT - 34, { size: 13, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  // voltmetre dalı
  const vmX = 740;
  wf(ctx, [[vmX, vT], [vmX, 318]], { color: withAlpha(b, 0.85), lw: 2.2 });
  wf(ctx, [[vmX, 374], [vmX, vB]], { color: withAlpha(b, 0.85), lw: 2.2 });
  X.nodeDot(ctx, vmX, vT, { r: 4.5 });
  X.nodeDot(ctx, vmX, vB, { r: 4.5 });
  circle(ctx, vmX, 346, 27, { fill: 'rgba(9,15,27,0.96)', stroke: b, lw: 2.4 });
  text(ctx, 'V', vmX, 347, { size: 20, family: 'mono', weight: 700, color: b, align: 'center', baseline: 'middle' });
  // prob uçları akan
  for (let i = 0; i < 3; i++) {
    const ph = mod(t * 0.75 + i / 3, 1);
    glowDot(ctx, vmX, lerp(vT, 318, ph), 2.8, b, 10, (1 - Math.abs(ph - 0.5) * 2) * 0.8);
    glowDot(ctx, vmX, lerp(374, vB, ph), 2.8, b, 10, (1 - Math.abs(ph - 0.5) * 2) * 0.8);
  }
  flow(ctx, [[vL, vT], [vR, vT]], t, { count: 5, speed: 90, color: X.COL.i, size: 3.4 });
  flow(ctx, [[vL, vB], [vR, vB]], t, { count: 5, speed: 90, color: X.COL.i, size: 3.4 });
  text(ctx, 'Okuma: 12,00 V', 406, 444, { size: 13, family: 'mono', weight: 600, color: b });
  text(ctx, 'paralel · yüksek direnç', 406, 460, { size: 10, family: 'mono', color: X.COL.dim });

  // Panel B: ampermetre
  panel(ctx, 380, 478, 556, 276, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  text(ctx, 'AMPERMETRE — SERİ', 404, 512, { size: 11.5, family: 'mono', weight: 600, color: X.COL.i, ls: 1.3 });
  text(ctx, 'Rsh ≈ 0,01 Ω', 910, 512, { size: 11.5, family: 'mono', weight: 600, color: X.COL.dim, align: 'right' });
  const aT = 592, aB = 688, aL = 430, aR = 890;
  wf(ctx, [[aL, aT], [548, aT]], { color: X.COL.wire, lw: 2.6 });
  wf(ctx, [[604, aT], [aR, aT], [aR, aB], [650, aB]], { color: X.COL.wire, lw: 2.6 });
  wf(ctx, [[550, aB], [aL, aB], [aL, aT]], { color: X.COL.wire, lw: 2.6 });
  wf(ctx, [[aL, aT], [430, aT]], { color: X.COL.wire, lw: 2.6 });
  X.battery(ctx, 600, aB, { value: null, label: null, color: b, size: 0.7 });
  text(ctx, '12 V', 600, aB - 20, { size: 12.5, family: 'mono', weight: 600, color: b, align: 'center' });
  circle(ctx, 576, aT, 27, { fill: 'rgba(9,15,27,0.96)', stroke: X.COL.i, lw: 2.4 });
  text(ctx, 'A', 576, aT + 1, { size: 20, family: 'mono', weight: 700, color: X.COL.i, align: 'center', baseline: 'middle' });
  X.resistor(ctx, 780, aT, 100, { label: '', value: '', color: '#dbe7fb', active: 0.3 });
  text(ctx, '4 Ω', 780, aT - 34, { size: 13, family: 'mono', weight: 600, color: '#e9f1fc', align: 'center' });
  flow(ctx, [[aL, aT], [aR, aT], [aR, aB], [aL, aB], [aL, aT]], t, { count: 12, speed: 140, color: X.COL.i, size: 3.8 });
  text(ctx, 'Okuma: 3,00 A', 406, 736, { size: 13, family: 'mono', weight: 600, color: X.COL.i });
  text(ctx, 'seri · aynı akım', 560, 736, { size: 10, family: 'mono', color: X.COL.dim });

  // Sağ: multimetre ve önekler
  panel(ctx, 964, 186, 556, 568, { fill: 'rgba(7,12,22,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 22 });
  // cihaz gövdesi
  roundRect(ctx, 992, 214, 236, 330, 20); ctx.fillStyle = '#152033'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 2; ctx.stroke();
  roundRect(ctx, 1010, 232, 200, 82, 10); ctx.fillStyle = '#0a1a20'; ctx.fill(); ctx.strokeStyle = withAlpha(X.COL.good, 0.35); ctx.lineWidth = 1.4; ctx.stroke();
  const modes = ['V⎓', 'V~', 'A', 'Ω', '•))'];
  const modeIdx = Math.floor(mod(t * 0.28, modes.length));
  text(ctx, '12.00', 1110, 272, { size: 34, family: 'mono', weight: 600, color: '#8ef0c0', align: 'center' });
  text(ctx, 'DC VOLT', 1110, 298, { size: 10.5, family: 'mono', weight: 600, color: withAlpha('#8ef0c0', 0.72), align: 'center', ls: 1.2 });
  // kadran
  const dialX = 1110, dialY = 418, dialR = 62;
  circle(ctx, dialX, dialY, dialR, { fill: '#0b1322', stroke: 'rgba(255,255,255,0.22)', lw: 2 });
  modes.forEach((m, i) => {
    const ang = -Math.PI * 0.75 + (i / (modes.length - 1)) * Math.PI * 1.5;
    const px = dialX + Math.cos(ang) * (dialR - 14), py = dialY + Math.sin(ang) * (dialR - 14);
    text(ctx, m, px, py + 4, { size: 11, family: 'mono', weight: 600, color: i === modeIdx ? b : 'rgba(206,222,244,0.55)', align: 'center' });
  });
  const needleAng = -Math.PI * 0.75 + (modeIdx / (modes.length - 1)) * Math.PI * 1.5 + Math.sin(t * 4) * 0.03;
  D.line(ctx, dialX, dialY, dialX + Math.cos(needleAng) * (dialR - 20), dialY + Math.sin(needleAng) * (dialR - 20), { color: a, lw: 3 });
  circle(ctx, dialX, dialY, 8, { fill: '#e9f1fc' });
  // problar
  roundRect(ctx, 1016, 500, 188, 26, 13); ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fill();
  circle(ctx, 1034, 513, 7, { fill: '#ff6b6b' }); circle(ctx, 1186, 513, 7, { fill: '#1c2432', stroke: '#9fb6d8', lw: 1.2 });
  text(ctx, 'VΩ  COM', 1110, 517, { size: 9.5, family: 'mono', color: X.COL.dim, align: 'center' });

  // Önek tablosu
  const pre = [
    ['M', 'mega', '10⁶', '2,2 MΩ'],
    ['k', 'kilo', '10³', '4,7 kΩ'],
    ['m', 'mili', '10⁻³', '15 mA'],
    ['µ', 'mikro', '10⁻⁶', '100 µF'],
  ];
  text(ctx, 'ÖNEKLER', 1254, 244, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.3 });
  pre.forEach(([sym, name, pow, ex], i) => {
    const yy = 272 + i * 62;
    roundRect(ctx, 1250, yy, 244, 52, 11); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.lineWidth = 1; ctx.stroke();
    text(ctx, sym, 1266, yy + 32, { size: 24, family: 'display', weight: 600, color: b });
    text(ctx, name, 1298, yy + 22, { size: 12.5, weight: 600, color: '#eef4fd' });
    text(ctx, pow, 1298, yy + 40, { size: 10.5, family: 'mono', color: X.COL.dim });
    text(ctx, ex, 1480, yy + 31, { size: 12, family: 'mono', weight: 600, color: X.COL.i, align: 'right' });
  });
  // Büyük prob uyarısı
  panel(ctx, 992, 566, 502, 160, { fill: 'rgba(255,143,107,0.07)', stroke: withAlpha(a, 0.24), r: 14 });
  text(ctx, 'AKIM PROBU = KISA DEVRE', 1012, 594, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.1 });
  D.paragraph(ctx, 'Kırmızı probu voltaj/ohm girişinden çıkarmadan akım ölçmeye kalkarsanız, düşük dirençli akım girişi devreyi kısa devre eder. Sigorta korur; doğru sıra: önce enerjiyi kes, probu taşı, sonra bağla.', 1012, 620, 462, { size: 12.5, weight: 500, color: 'rgba(220,232,247,0.78)', lh: 1.5, maxLines: 4 });
}

export function renderCh00(E) {
  const idx = E.sceneIndex;
  const fns = [scene1, scene2, scene3, scene4];
  (fns[idx] || scene1)(E);
}
