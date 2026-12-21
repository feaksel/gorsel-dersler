// Bölüm 01 — Sistem Modelleme (5 sahne)
import * as K from './kit.js';
const D = K.draw;
const { TAU, clamp, lerp, withAlpha, mod, ep, fmt, panel, pTitle, chip, formula, chart, series, area, refY, refX, cursor, flow, block, sumNode, photo, head, secondOrderStep } = K;
const warm = '#ffb86b';

// ---------------------------------------------------------------------------
function springDamper(E) {
  head(E, 'Kütle-Yay-Damper', 'Üç terim, tek denklem: eylemsizlik (m), sönüm (b) ve geri çağırma (k). Basamak kuvvete cevap sönerek oturur.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warm = '#ffb86b';
  // ---- SOL ÜST: mekanizma animasyonu
  const mx = 80, my = 180, mw = 700, mh = 270;
  panel(E, mx, my, mw, mh);
  pTitle(E, mx + 22, my + 32, 'MEKANİZMA — basamak kuvvete canlı cevap', a2);
  const y0 = my + 168; // denge çizgisi
  // duvar
  D.line(c, mx + 54, my + 70, mx + 54, my + 232, { color: 'rgba(230,240,252,0.65)', lw: 6 });
  for (let i = 0; i < 6; i++) D.line(c, mx + 34, my + 84 + i * 26, mx + 54, my + 74 + i * 26, { color: 'rgba(230,240,252,0.3)', lw: 2 });
  // hidrolik damper (üstte)
  const bx0 = mx + 54, rest = 470; // x=0 konumu (bloğun sol kenarı)
  // canlı zaman: 0..8 sn döngüsü
  const tcyc = mod(E.clock * 0.42, 1.0) * 8;
  const resp = (z) => secondOrderStep(z, 1.6, 8, 200);
  const r15 = resp(0.15);
  const xAt = (arr, tt) => { const i = clamp(Math.round((tt / 8) * 200), 0, 200); return arr.ys[i]; };
  const disp = xAt(r15, tcyc); // 0..~1.7
  const blockX = rest + disp * 78;
  // yay (duvardan bloğa)
  const coilX0 = bx0 + 6, coilX1 = blockX - 8;
  const coils = 12, midY = y0;
  c.save(); c.strokeStyle = withAlpha(a, 0.95); c.lineWidth = 4; c.lineJoin = 'round'; c.shadowColor = a; c.shadowBlur = 10;
  c.beginPath(); c.moveTo(coilX0, midY);
  for (let i = 1; i <= coils * 2; i++) {
    const xx = lerp(coilX0, coilX1, i / (coils * 2 + 1));
    c.lineTo(xx, midY + (i % 2 ? -20 : 20));
  }
  c.lineTo(coilX1, midY); c.stroke(); c.restore();
  D.text(c, 'yay k', (coilX0 + coilX1) / 2, midY + 46, { size: 15, family: 'mono', weight: 600, color: a, align: 'center' });
  // damper (üst seviyede)
  const dy = y0 - 62;
  D.roundRect(c, bx0 + 4, dy - 16, 128, 32, 6); c.fillStyle = 'rgba(255,255,255,0.07)'; c.fill(); c.strokeStyle = withAlpha(a2, 0.8); c.lineWidth = 3; c.stroke();
  const pistonX = clamp(blockX - 96, bx0 + 20, bx0 + 250);
  D.line(c, bx0 + 4, dy, pistonX, dy, { color: withAlpha(a2, 0.9), lw: 5 });
  D.line(c, pistonX, dy - 16, pistonX, dy + 16, { color: a2, lw: 7 });
  D.line(c, pistonX, dy, blockX - 8, dy, { color: withAlpha(a2, 0.5), lw: 3 });
  D.text(c, 'damper b', bx0 + 68, dy - 28, { size: 15, family: 'mono', weight: 600, color: a2, align: 'center' });
  // kütle bloğu
  c.save(); c.shadowColor = withAlpha(a, 0.5); c.shadowBlur = 24;
  const bg = c.createLinearGradient(blockX - 8, y0 - 48, blockX + 110, y0 + 48); bg.addColorStop(0, '#3a2a66'); bg.addColorStop(0.6, '#241a44'); bg.addColorStop(1, '#16102c');
  D.roundRect(c, blockX - 8, y0 - 48, 116, 96, 16); c.fillStyle = bg; c.fill(); c.restore();
  D.roundRect(c, blockX - 8, y0 - 48, 116, 96, 16); c.strokeStyle = withAlpha(a, 0.9); c.lineWidth = 2.6; c.stroke();
  D.text(c, 'm', blockX + 50, y0 + 12, { size: 40, family: 'display', weight: 600, color: '#f6f9fe', align: 'center' });
  D.text(c, 'kütle', blockX + 50, y0 + 34, { size: 13, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'center' });
  // zemin ve denge işareti
  D.line(c, mx + 54, y0 + 54, mx + mw - 30, y0 + 54, { color: 'rgba(255,255,255,0.16)', lw: 2 });
  D.line(c, rest + 50, y0 - 58, rest + 50, y0 + 58, { color: 'rgba(255,255,255,0.22)', lw: 1.6, dash: [4, 6] });
  D.text(c, 'denge x=0', rest + 50, y0 + 78, { size: 13, family: 'mono', color: 'rgba(210,224,244,0.5)', align: 'center' });
  // kuvvet oku (basamak F)
  const fLen = 70;
  D.arrow(c, blockX + 128, y0, blockX + 128 + fLen, y0, { color: warm, lw: 5, head: 16 });
  D.text(c, 'F(t)', blockX + 150, y0 - 18, { size: 20, family: 'display', weight: 600, color: warm, align: 'center' });
  // yer değiştirme oku
  D.text(c, `x(t) = ${fmt(Math.max(0, disp - 1), 2)}`, mx + mw - 26, my + mh - 18, { size: 15, family: 'mono', weight: 600, color: a2, align: 'right' });

  // ---- SOL ALT: denklem + parametreler
  panel(E, mx, 468, mw, 280);
  pTitle(E, mx + 22, 498, 'HAREKET DENKLEMİ', a);
  formula(E, 'm ẍ + b ẋ + k x = F(t)', mx + 40, 564, { size: 44, color: '#f6f9fe' });
  formula(E, 'm s² X(s) + b s X(s) + k X(s) = F(s)', mx + 40, 614, { size: 24, color: withAlpha(a2, 0.92) });
  const chips = [['m = 1 kg', 'eylemsizlik'], ['k = 2,56 N/m', 'yay'], ['b = 0,48 N·s/m', 'ζ = 0,15'], ['F = 1 N', 'basamak']];
  chips.forEach((ch, i) => {
    const x = mx + 28 + i * 168;
    D.panel(c, x, 650, 152, 72, { fill: 'rgba(255,255,255,0.035)', stroke: 'rgba(255,255,255,0.09)', r: 12 });
    D.text(c, ch[0], x + 12, 680, { size: 15, family: 'mono', weight: 600, color: i === 3 ? warm : '#f0f6fe' });
    D.text(c, ch[1], x + 12, 704, { size: 13, family: 'mono', color: 'rgba(210,224,244,0.55)' });
  });

  // ---- SAĞ: zaman cevabı
  const rx = 812, rw = 708;
  const g = chart(E, { x: rx, y: 180, w: rw, h: 420, xMin: 0, xMax: 8, yMin: 0, yMax: 1.9, xTicks: 8, yTicks: 4, title: 'BASAMAK CEVABI  x(t) — farklı sönümler', xLabel: 'zaman (sn)', yLabel: 'x (normalize)', padT: 48, padB: 52, fmtX: (v) => fmt(v, 0) });
  refY(E, g, 1.0, 'rgba(255,255,255,0.4)', 'son değer 1,0', { dash: [5, 7], right: true });
  const curves = [
    { z: 0.15, col: a, lb: 'ζ = 0,15  az sönüm' },
    { z: 0.45, col: a2, lb: 'ζ = 0,45' },
    { z: 1.0, col: good, lb: 'ζ = 1,0  kritik' },
  ];
  curves.forEach((cv) => {
    const r = secondOrderStep(cv.z, 1.6, 8, 220);
    series(E, g, r.ts.map((t, i) => [t, r.ys[i]]), cv.col, { lw: cv.z === 1 ? 2.8 : 3.2, glow: cv.z === 0.15 ? 10 : 4, dash: cv.z === 1 ? [9, 7] : null });
  });
  // canlı imleç
  const iC = clamp(Math.round((tcyc / 8) * 200), 0, 200);
  cursor(E, g, tcyc, curves.map((cv) => ({ y: xAt(resp(cv.z), tcyc), color: cv.col })), { color: a2, label: `t = ${fmt(tcyc, 2)} sn` });
  // efsane
  curves.forEach((cv, i) => {
    const lx = rx + 28 + i * 218, ly = 636;
    D.line(c, lx, ly - 5, lx + 34, ly - 5, { color: cv.col, lw: 4, dash: cv.z === 1 ? [6, 5] : null });
    D.text(c, cv.lb, lx + 44, ly, { size: 15, family: 'mono', weight: 600, color: cv.col });
  });
  // ---- SAĞ ALT: sezgi kartları
  const cards = [['Kütle m', 'Eylemsizlik: ivmeye direnir', a], ['Damper b', 'Hızla orantılı kuvvet: enerjiyi söndürür', a2], ['Yay k', 'Konumla orantılı: eski dengeye çeker', good]];
  cards.forEach((cd, i) => {
    const x = rx + i * 240, y = 664;
    D.panel(c, x, y, 224, 84, { fill: withAlpha(cd[2], 0.07), stroke: withAlpha(cd[2], 0.3), r: 14 });
    D.text(c, cd[0], x + 16, y + 30, { size: 20, family: 'display', weight: 600, color: cd[2] });
    D.paragraph(c, cd[1], x + 16, y + 52, 194, { size: 12.5, weight: 500, color: 'rgba(214,228,246,0.72)', lh: 1.35, maxLines: 2 });
  });
}

// ---------------------------------------------------------------------------
function rcCircuit(E) {
  head(E, 'RC Devresi ve Zaman Sabiti', 'Kondansatör anında dolmaz: direnç akımı sınırlar. τ = R·C, yükselişin hızını belirler.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warm = '#ffb86b';
  // ---- SOL: devre şeması + animasyon
  const mx = 80, my = 180, mw = 640, mh = 440;
  panel(E, mx, my, mw, mh);
  pTitle(E, mx + 22, my + 32, 'RC YÜKLEME DEVRESİ — canlı akım', a2);
  // devre çerçevesi: sol kaynak, üst R, sağ C
  const L = mx + 110, R = mx + 540, T = my + 120, B = my + 350;
  const tau = 1.0; // sn
  const tcyc = mod(E.clock * 0.55, 1.0) * 5; // 0..5 sn
  const vc = 1 - Math.exp(-tcyc / tau);
  const cur = Math.exp(-tcyc / tau);
  // kablolar
  const wire = (x1, y1, x2, y2) => D.line(c, x1, y1, x2, y2, { color: 'rgba(230,240,252,0.55)', lw: 4 });
  wire(L, T + 40, L, T); wire(L, T, mx + 190, T); wire(mx + 330, T, R, T); wire(R, T, R, my + 220); wire(R, my + 300, R, B); wire(R, B, L + 60, B); wire(L + 60, B, L, B); wire(L, B, L, B - 40);
  // kaynak (sol): pil / basamak
  D.line(c, L, B - 40, L, T + 40, { color: 'rgba(230,240,252,0.55)', lw: 4 });
  D.circle(c, L, (T + B) / 2, 34, { fill: 'rgba(9,15,28,0.95)', stroke: withAlpha(warm, 0.8), lw: 3 });
  D.text(c, 'V₀', L, (T + B) / 2 + 7, { size: 22, family: 'display', weight: 600, color: warm, align: 'center' });
  // anahtar
  const swX = L + 34, swY = T;
  D.circle(c, swX, swY, 6, { fill: '#eaf2fd' }); D.circle(c, swX + 56, swY, 6, { fill: '#eaf2fd' });
  D.line(c, swX, swY, swX + 44, swY - 26, { color: '#eaf2fd', lw: 4 });
  D.text(c, 't = 0′da kapanır', swX + 6, swY - 36, { size: 13.5, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.7)' });
  // direnç (üstte, 190→330)
  c.save(); c.strokeStyle = withAlpha(a, 0.95); c.lineWidth = 4; c.lineJoin = 'round'; c.shadowColor = a; c.shadowBlur = 10;
  c.beginPath(); c.moveTo(mx + 190, T);
  for (let i = 0; i < 8; i++) c.lineTo(mx + 190 + 17.5 * (i + 0.5), T + (i % 2 ? 20 : -20));
  c.lineTo(mx + 330, T); c.stroke(); c.restore();
  D.text(c, 'R', mx + 260, T - 34, { size: 26, family: 'display', weight: 600, color: a, align: 'center' });
  // kondansatör (sağda)
  const cy = my + 262;
  D.line(c, R - 34, cy - 14, R + 34, cy - 14, { color: '#eaf2fd', lw: 6 });
  D.line(c, R - 34, cy + 14, R + 34, cy + 14, { color: '#eaf2fd', lw: 6 });
  // yük dolgusu (plakalar arası)
  const qh = vc * 28;
  c.save(); c.fillStyle = withAlpha(a, 0.55); c.fillRect(R - 32, cy - 14, 64, 14 * vc); c.fillStyle = withAlpha(warm, 0.55); c.fillRect(R - 32, cy + 14 - 14 * vc, 64, 14 * vc); c.restore();
  D.text(c, 'C', R + 50, cy - 2, { size: 26, family: 'display', weight: 600, color: a2 });
  D.text(c, '+', R - 50, cy - 20, { size: 20, family: 'mono', weight: 600, color: warm });
  D.text(c, '−', R - 50, cy + 26, { size: 20, family: 'mono', weight: 600, color: a2 });
  // akan yük noktaları (soldan sağa, akım şiddeti cur ile)
  const path = [[L, T], [mx + 190, T], [mx + 330, T], [R, T], [R, cy - 20]];
  flow(E, path, { color: warm, count: 6, speed: 0.4, size: 6, lw: 0, alpha: 0.25 + 0.75 * cur });
  flow(E, [[R, cy + 20], [R, B], [L, B], [L, B - 40]], { color: a2, count: 4, speed: 0.3, size: 5, lw: 0, alpha: 0.2 + 0.3 * cur });
  // akım oku
  D.arrow(c, mx + 350, T + 40, mx + 350 + 56 * (0.3 + 0.7 * cur), T + 40, { color: warm, lw: 3, head: 12 });
  D.text(c, 'i(t) = (V₀/R)·e^(−t/τ)', mx + 356, T + 66, { size: 15, family: 'mono', weight: 600, color: withAlpha(warm, 0.9) });
  // büyük okumalar
  D.text(c, `t = ${fmt(tcyc, 2)} sn`, mx + 28, my + mh - 66, { size: 17, family: 'mono', weight: 600, color: '#eaf2fd' });
  D.text(c, `v_C = ${fmt(vc, 3)} V₀  (${fmt(vc * 100, 1)}%)`, mx + 28, my + mh - 38, { size: 17, family: 'mono', weight: 600, color: a2 });
  D.text(c, `i = ${fmt(cur, 3)} V₀/R`, mx + mw - 24, my + mh - 38, { size: 17, family: 'mono', weight: 600, color: warm, align: 'right' });

  // ---- SAĞ: üstel eğri
  const rx = 752, rw = 768;
  const g = chart(E, { x: rx, y: 180, w: rw, h: 430, xMin: 0, xMax: 5, yMin: 0, yMax: 1.1, xTicks: 5, yTicks: 5, title: 'KONDANSATÖR GERİLİMİ  v_C(t)/V₀', xLabel: 'zaman (sn)', yLabel: 'V / V₀', padT: 48, padB: 52, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  refY(E, g, 1.0, 'rgba(255,255,255,0.38)', 'V₀', { dash: [5, 7], right: true });
  // τ işaretleri
  [[1, '1τ · %63,2'], [2, '2τ · %86,5'], [3, '3τ · %95,0'], [5, '5τ · %99,3']].forEach(([tv, lb], i) => {
    const yv = 1 - Math.exp(-tv / tau);
    refX(E, g, tv, withAlpha(i === 0 ? good : a, 0.55), null, { dash: [4, 7] });
    D.circle(c, g.mx(tv), g.my(yv), 6, { fill: '#0a1220', stroke: i === 0 ? good : a, lw: 2.6 });
    D.text(c, lb, g.mx(tv) + 6, g.my(yv) - 16, { size: 14, family: 'mono', weight: 600, color: i === 0 ? good : a, align: i === 3 ? 'right' : 'left' });
  });
  // farklı τ eğrileri
  const taus = [[0.5, withAlpha(a, 0.55), 'τ = 0,5 sn'], [1.0, a, 'τ = 1 sn'], [2.0, a2, 'τ = 2 sn']];
  taus.forEach(([tv, col]) => {
    const pts = []; for (let t = 0; t <= 5; t += 0.04) pts.push([t, 1 - Math.exp(-t / tv)]);
    series(E, g, pts, col, { lw: tv === 1 ? 3.6 : 2.6, glow: tv === 1 ? 12 : 0, dash: tv === 1 ? null : [9, 6] });
  });
  const vcur = 1 - Math.exp(-tcyc / tau);
  cursor(E, g, tcyc, [{ y: vcur, color: a }], { color: a2, label: `v_C = ${fmt(vcur, 3)}` });
  // formül ve sezgi kutuları
  const fy = 626;
  panel(E, rx, fy, 360, 122);
  pTitle(E, rx + 20, fy + 30, 'ZAMAN SABİTİ', good);
  formula(E, 'τ = R · C', rx + 22, fy + 78, { size: 38, color: '#f6f9fe' });
  D.text(c, 'R = 1 kΩ, C = 1 mF → τ = 1 sn', rx + 22, fy + 108, { size: 14.5, family: 'mono', color: 'rgba(214,228,246,0.65)' });
  panel(E, rx + 376, fy, 392, 122);
  pTitle(E, rx + 396, fy + 30, 'NEDEN ÖNEMLİ?', a2);
  D.paragraph(c, 'Tek kutuplu her sistem (ısıtıcı, motor sargısı, sensör filtresi) aynı üstel şablonu izler. τ büyükse yavaş; küçükse çevik ama gürültüye açık.', rx + 396, fy + 54, 352, { size: 14.5, weight: 500, color: 'rgba(214,228,246,0.76)', lh: 1.45, maxLines: 3 });
}

// ---------------------------------------------------------------------------
function dcMotor(E) {
  head(E, 'DC Motor: Elektrikten Dönmeye', 'Gerilim akımı, akım torku, tork dönüşü doğurur; dönüş ise zıt elektromotor kuvvetle geri beslenir.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warm = '#ffb86b', bad = '#ff7a8a';
  // ---- SOL ÜST: gerçek fotoğraf
  photo(E, 'img/history/dc-motor.webp', 80, 180, 350, 226, { badge: 'DC MOTOR', caption: 'DC motor rotor ve stator · Wikimedia Commons', alignY: 0.45 });
  D.text(c, 'Foto: toshinori baba · Public domain', 80, 424, { size: 12, family: 'mono', color: 'rgba(204,220,242,0.5)' });
  // ---- SOL ALT: motor kesiti animasyonu
  const mx = 80, my = 440, mw = 350, mh = 308;
  panel(E, mx, my, mw, mh);
  pTitle(E, mx + 20, my + 30, 'KESİT — dönen rotor', a2);
  const cx = mx + 175, cy = my + 178, Rr = 86;
  // stator kutupları N / S
  D.roundRect(c, cx - 128, cy - 70, 34, 140, 10); c.fillStyle = withAlpha(bad, 0.35); c.fill(); c.strokeStyle = withAlpha(bad, 0.7); c.lineWidth = 2; c.stroke();
  D.roundRect(c, cx + 94, cy - 70, 34, 140, 10); c.fillStyle = withAlpha(a2, 0.32); c.fill(); c.strokeStyle = withAlpha(a2, 0.7); c.lineWidth = 2; c.stroke();
  D.text(c, 'N', cx - 111, cy + 8, { size: 25, family: 'display', weight: 600, color: '#ffd3cf', align: 'center' });
  D.text(c, 'S', cx + 111, cy + 8, { size: 25, family: 'display', weight: 600, color: '#c9f2fb', align: 'center' });
  // alan çizgileri
  for (let i = -2; i <= 2; i++) {
    const yy = cy + i * 30;
    D.arrow(c, cx - 90, yy, cx - 30 + 6 * Math.sin(E.clock * 3 + i), yy, { color: withAlpha(a2, 0.25), lw: 1.6, head: 8 });
  }
  // rotor (hızla döner; yük altında yavaşlar)
  const loadPulse = 0.5 + 0.5 * Math.sin(E.clock * 0.8);
  const spin = E.clock * (5.2 - 1.4 * loadPulse);
  c.save(); c.translate(cx, cy); c.rotate(spin);
  D.circle(c, 0, 0, Rr, { fill: 'rgba(12,20,38,0.95)', stroke: withAlpha(a, 0.85), lw: 3 });
  // bobin kolları
  [0, Math.PI].forEach((ang) => {
    c.save(); c.rotate(ang);
    D.roundRect(c, 10, -15, Rr - 22, 30, 8); c.fillStyle = withAlpha(warm, 0.28); c.fill(); c.strokeStyle = withAlpha(warm, 0.85); c.lineWidth = 2.4; c.stroke();
    for (let k = 0; k < 4; k++) D.line(c, 22 + k * 13, -13, 22 + k * 13, 13, { color: withAlpha(warm, 0.4), lw: 1.6 });
    c.restore();
  });
  D.circle(c, 0, 0, 16, { fill: '#0b1222', stroke: '#eaf2fd', lw: 3 });
  D.text(c, 'N', 0, Rr - 16, { size: 20, font: '', family: 'display', weight: 600, color: '#ffd3cf', align: 'center' });
  c.restore();
  D.circle(c, cx, cy, Rr + 16, { stroke: 'rgba(255,255,255,0.12)', lw: 1.6, dash: [5, 7] });
  // tork yayı
  D.text(c, `ω = ${fmt(52 - 14 * loadPulse, 1)} rad/s`, mx + mw - 18, my + mh - 18, { size: 14.5, family: 'mono', weight: 600, color: a, align: 'right' });
  D.text(c, `yük torku T_L ${loadPulse > 0.5 ? '↑' : '↓'}`, mx + 18, my + mh - 18, { size: 13.5, family: 'mono', weight: 600, color: withAlpha(warm, 0.8) });

  // ---- SAĞ ÜST: denklemler ve blok şeması
  const rx = 460, ry = 180, rw = 620, rh = 266;
  panel(E, rx, ry, rw, rh);
  pTitle(E, rx + 22, ry + 32, 'ELEKTROMEKANİK MODEL', a);
  formula(E, 'V = R i + L di/dt + Kₑ ω', rx + 26, ry + 84, { size: 27, color: '#f4f8ff' });
  formula(E, 'T = Kₜ i', rx + 26, ry + 126, { size: 27, color: warm });
  formula(E, 'J ω̇ = T − b ω − T_L', rx + 26, ry + 168, { size: 27, color: a2 });
  // transfer fonksiyonu kutusu
  D.panel(c, rx + 330, ry + 54, 266, 132, { fill: withAlpha(a, 0.07), stroke: withAlpha(a, 0.32), r: 14 });
  D.text(c, 'HIZ TRANSFERİ', rx + 346, ry + 82, { size: 13, family: 'mono', weight: 600, color: withAlpha(a, 0.85), ls: 1.2 });
  formula(E, 'Ω(s)/V(s) ≈ K / (τ_m s + 1)', rx + 346, ry + 122, { size: 21, color: '#f4f8ff' });
  D.text(c, 'τ_e ≪ τ_m ise birinci mertebe', rx + 346, ry + 152, { size: 13.5, family: 'mono', color: 'rgba(214,228,246,0.62)' });
  D.text(c, 'Elektriksel zaman sabiti τ_e = L/R (ms) · mekanik τ_m = J/b (yüzlerce ms)', rx + 22, ry + 236, { size: 13.5, family: 'mono', color: 'rgba(210,224,244,0.6)' });

  // ---- SAĞ ALT: hız & akım grafiği
  const gy = 458, gh = 290;
  const g = chart(E, { x: 460, y: gy, w: 660, h: gh, xMin: 0, xMax: 5, yMin: 0, yMax: 1.25, xTicks: 5, yTicks: 5, title: 'BASAMAK GERİLİM CEVABI — hız ω (düz) ve akım i (kesikli)', xLabel: 'zaman (sn)', yLabel: 'norm.', padT: 46, padB: 48, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  const tauM = 0.55;
  const speed = []; const curI = []; const tcyc = mod(E.clock * 0.55, 1) * 5;
  for (let t = 0; t <= 5; t += 0.025) {
    const ld = Math.round(t * 10) / 10; // yük 2.6 sn'de artar
    const w0 = 1 - Math.exp(-t / tauM);
    const sp = t < 2.6 ? w0 : w0 - 0.28 * (1 - Math.exp(-(t - 2.6) / 0.35));
    speed.push([t, sp]);
    const di = t < 2.6 ? Math.exp(-t / 0.22) * 0.95 + 0.25 : 0.25 + 0.62 + 0.5 * Math.exp(-(t - 2.6) / 0.22);
    curI.push([t, di]);
  }
  refY(E, g, 1.0, 'rgba(255,255,255,0.32)', 'hedef hız', { dash: [5, 7], right: true });
  area(E, g, speed, a, { alpha: 0.1 });
  series(E, g, speed, a, { lw: 3.6, glow: 12 });
  series(E, g, curI, warm, { lw: 2.8, dash: [8, 6] });
  refX(E, g, 2.6, withAlpha(warm, 0.55), 'yük torku arttı', { dash: [4, 6] });
  const spAt = (t) => { const i = clamp(Math.round(t / 0.025), 0, 200); return speed[i][1]; };
  const iAt = (t) => { const i = clamp(Math.round(t / 0.025), 0, 200); return curI[i][1]; };
  cursor(E, g, tcyc, [{ fn: spAt, color: a }, { fn: iAt, color: warm }], { color: a2, label: `t=${fmt(tcyc, 2)} · ω=${fmt(spAt(tcyc), 2)} · i=${fmt(iAt(tcyc), 2)}` });
  D.line(c, 940, g.py0 + 22, 972, g.py0 + 22, { color: a, lw: 4 }); D.text(c, 'hız ω', 980, g.py0 + 27, { size: 14.5, family: 'mono', weight: 600, color: a });
  D.line(c, 1040, g.py0 + 22, 1072, g.py0 + 22, { color: warm, lw: 3, dash: [6, 4] }); D.text(c, 'akım i', 1080, g.py0 + 27, { size: 14.5, family: 'mono', weight: 600, color: warm });
  // ---- SAĞ ALT yan kart: zıt EMK
  panel(E, 1134, 458, 386, 290);
  pTitle(E, 1156, 490, 'NEDEN KENDİ KENDİNE DÜZELİR?', good);
  D.paragraph(c, 'Motor hızlandıkça zıt elektromotor kuvvet Kₑω büyür ve akımı kısar. Bu doğal geri besleme, yüksüz motorun hızını sınırlar; yük artınca hız düşer, akım ve tork otomatik artar.', 1156, 524, 342, { size: 15, weight: 500, color: 'rgba(222,234,248,0.82)', lh: 1.52, maxLines: 6 });
  // mini geri besleme döngüsü
  const loop = [[1176, 700], [1262, 700], [1340, 660], [1410, 660], [1470, 700]];
  D.text(c, 'V → i → T → ω', 1176, 736, { size: 18, family: 'display', weight: 600, color: '#f2f7fe' });
  flow(E, loop, { color: good, count: 5, speed: 0.22, size: 5, lw: 2, dash: [5, 6] });
  D.text(c, 'Kₑ ω', 1428, 648, { size: 15, family: 'mono', weight: 600, color: good });
}

// ---------------------------------------------------------------------------
function linearize(E) {
  head(E, 'Lineerleştirme: Küçük Sinyal', 'Eğriyi bir çalışma noktasında teğetiyle değiştirmek: sin θ ≈ θ. Model yalnızca o nokta ve küçük sapmalar için geçerli.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warm = '#ffb86b', bad = '#ff7a8a';
  // ---- SOL: f(θ)=sin θ ve teğet
  const g = chart(E, { x: 80, y: 180, w: 720, h: 440, xMin: -0.4, xMax: 2.0, yMin: -0.4, yMax: 1.25, xTicks: 6, yTicks: 5, title: 'DOĞRUSAL OLMAYAN f(θ) = sin θ ve TEĞET DOĞRUSU', xLabel: 'θ (rad)', yLabel: 'f(θ)', padT: 48, padB: 52, fmtX: (v) => fmt(v, 2), fmtY: (v) => fmt(v, 1) });
  const th0 = 0.45 + 0.35 * Math.sin(E.clock * 0.5); // çalışma noktası geziniyor
  const slope = Math.cos(th0), f0 = Math.sin(th0);
  // küçük sapma bandı
  const bw = 0.28;
  c.save(); c.fillStyle = withAlpha(good, 0.1); c.fillRect(g.mx(th0 - bw), g.py0, g.mx(th0 + bw) - g.mx(th0 - bw), g.ph); c.restore();
  D.text(c, 'geçerli bölge', g.mx(th0 - bw) + 8, g.py0 + 24, { size: 13.5, family: 'mono', weight: 600, color: withAlpha(good, 0.85) });
  // doğrusal olmayan eğri
  const curve = []; for (let th = -0.4; th <= 2.0; th += 0.02) curve.push([th, Math.sin(th)]);
  series(E, g, curve, a, { lw: 4, glow: 14 });
  // teğet
  const tanPts = []; for (let th = th0 - 0.75; th <= th0 + 0.75; th += 0.03) tanPts.push([th, f0 + slope * (th - th0)]);
  series(E, g, tanPts, warm, { lw: 3.4, dash: [10, 6], glow: 8 });
  series(E, g, [[th0 - 0.9, th0 - 0.9], [th0 + 0.9, th0 + 0.9]], good, { lw: 2.4, dash: [3, 7], alpha: 0.7 });
  D.text(c, 'sin θ', 600, 286, { size: 19, family: 'display', italic: true, weight: 600, color: a });
  D.text(c, 'θ (küçük açı)', 334, 520, { size: 16, family: 'display', italic: true, color: good, align: 'right' });
  // çalışma noktası
  refX(E, g, th0, withAlpha(warm, 0.6), `θ₀ = ${fmt(th0, 2)} rad`, { dash: [5, 6] });
  D.glowDot(c, g.mx(th0), g.my(f0), 8, warm, 20, 1);
  D.circle(c, g.mx(th0), g.my(f0), 13 + 2 * Math.sin(E.clock * 3), { stroke: withAlpha(warm, 0.6), lw: 1.8 });
  D.text(c, `eğim = cos θ₀ = ${fmt(slope, 3)}`, g.mx(th0) + 16, g.my(f0) + 42, { size: 15, family: 'mono', weight: 600, color: warm });
  D.text(c, 'teğet: y ≈ f(θ₀) + cos θ₀ · (θ − θ₀)', 826, 600, { size: 15, family: 'mono', weight: 600, color: withAlpha(warm, 0.9) });
  // ---- SOL ALT: formül + küçük açı
  panel(E, 80, 636, 720, 112);
  formula(E, 'f(θ) ≈ f(θ₀) + f′(θ₀)(θ − θ₀)', 106, 690, { size: 28, color: '#f6f9fe' });
  D.text(c, 'birinci derece Taylor açılımı; θ₀ çevresinde küçük sapmalar için', 106, 724, { size: 14, family: 'mono', color: 'rgba(214,228,246,0.62)' });
  D.text(c, 'sin θ ≈ θ   (θ ≪ 1 rad)', 772, 694, { size: 22, family: 'display', weight: 600, color: good, align: 'right' });

  // ---- SAĞ: hata karşılaştırması (sin θ vs θ)
  const g2 = chart(E, { x: 830, y: 180, w: 690, h: 330, xMin: 0, xMax: 1.5, yMin: 0, yMax: 0.5, xTicks: 5, yTicks: 5, title: 'YAKLAŞIM HATASI  |sin θ − θ|', xLabel: 'θ (rad)', yLabel: 'hata (rad)', accent: a2, padT: 46, padB: 50, fmtX: (v) => fmt(v, 1), fmtY: (v) => fmt(v, 2) });
  const errPts = []; for (let th = 0; th <= 1.5; th += 0.02) errPts.push([th, Math.abs(th - Math.sin(th))]);
  area(E, g2, errPts, a2, { alpha: 0.14 });
  series(E, g2, errPts, a2, { lw: 3.6, glow: 12 });
  refX(E, g2, 0.35, withAlpha(good, 0.6), 'θ = 0,35 → hata %0,7', { dash: [4, 6] });
  const thQ = 0.5 + 0.24 * Math.sin(E.clock * 0.7);
  cursor(E, g2, thQ, [{ y: Math.abs(thQ - Math.sin(thQ)), color: a2 }], { color: a, label: `θ=${fmt(thQ, 2)} → hata ${fmt(Math.abs(thQ - Math.sin(thQ)) * 100, 2)}%` });

  // ---- SAĞ ALT: ne zaman geçerli?
  panel(E, 830, 524, 690, 224);
  pTitle(E, 852, 556, 'ÜÇ KURAL', a);
  const rules = [['Çalışma noktası seç', 'Sistem hangi denge/durum çevresinde çalışacak?'], ['Küçük sapma varsay', 'Sapma yeterince küçükse eğri teğetiyle örtüşür.'], ['Sınırı bil', 'Büyük bozucuda model bozulur: kazanç zamanlama veya doğrusal olmayan kontrol gerekir.']];
  rules.forEach((r, i) => {
    const y = 596 + i * 46;
    D.circle(c, 862, y - 4, 14, { fill: withAlpha(a, 0.16), stroke: withAlpha(a, 0.6), lw: 1.6 });
    D.text(c, String(i + 1), 862, y + 2, { size: 15, family: 'mono', weight: 600, color: a, align: 'center' });
    D.text(c, r[0], 886, y, { size: 17, family: 'display', weight: 600, color: '#f2f7fe' });
    D.text(c, r[1], 886, y + 19, { size: 12.5, weight: 500, color: 'rgba(214,228,246,0.66)', maxWidth: 610 });
  });
}

// ---------------------------------------------------------------------------
function invertedPendulum(E) {
  head(E, 'Ters Sarkaç: Kararsızın Modeli', 'Yerçekimi her sapmayı büyütür: kutup +√(g/l) sağ yarı düzlemdedir. Çubuğu tepede tutmak için hızlı geri besleme şarttır.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warm = '#ffb86b', bad = '#ff7a8a';
  // ---- SOL: gerçek fotoğraf + model
  photo(E, 'img/history/inverted-pendulum.webp', 80, 180, 150, 248, { caption: 'Denge arabası + ters sarkaç', alignY: 0.9, kenBurns: 0.03 });
  D.text(c, 'Foto: ClarkH · CC BY-SA 3.0 · Wikimedia Commons', 80, 448, { size: 11.5, family: 'mono', color: 'rgba(204,220,242,0.5)' });
  panel(E, 246, 180, 274, 248);
  pTitle(E, 266, 212, 'GERÇEK DENEY — TERS SARKAÇ', a2);
  D.paragraph(c, 'Ray üzerindeki araba, uzun bir çubuğun tepesinde duran kadehi dengede tutuyor. Kontrolcü çubuğun açısını ve açısal hızını okuyup arabayı doğru yöne sürüyor.', 266, 242, 234, { size: 14, weight: 500, color: 'rgba(218,231,247,0.84)', lh: 1.5, maxLines: 6 });
  D.text(c, 'Açık çevrimde çubuk düşer; başarı geri beslemededir.', 266, 400, { size: 12.5, family: 'mono', weight: 600, color: good, maxWidth: 234 });
  // hareket denklemi
  panel(E, 80, 474, 440, 274);
  pTitle(E, 102, 506, 'KÜÇÜK AÇI MODELİ', a);
  formula(E, 'θ̈ = (g / l) · θ  −  (u / (m l))', 104, 560, { size: 27, color: '#f6f9fe' });
  formula(E, 's² − g/l = 0  →  s = ±√(g/l)', 104, 606, { size: 25, color: warm });
  D.text(c, 'g = 9,81 m/s² · l = 0,60 m → √(g/l) = 4,04 rad/s', 104, 642, { size: 14.5, family: 'mono', weight: 600, color: withAlpha(a2, 0.85) });
  D.paragraph(c, 'Artı kök sağ yarı düzlemde bir kararsız kutup demektir: açık çevrimde 0,1°’lik sapma saniyeler içinde katlanır. Geri besleme bu kutbu sol yarı düzleme taşır.', 104, 672, 392, { size: 14, weight: 500, color: 'rgba(214,228,246,0.74)', lh: 1.45, maxLines: 3 });

  // ---- ORTA: cart-pole animasyonu
  const mx = 548, my = 180, mw = 500, mh = 300;
  panel(E, mx, my, mw, mh);
  pTitle(E, mx + 22, my + 32, 'ARABA + ÇUBUK — kapalı çevrim', a2);
  // ray
  const railY = my + 232;
  D.line(c, mx + 36, railY, mx + mw - 36, railY, { color: 'rgba(255,255,255,0.28)', lw: 4 });
  for (let i = 0; i < 20; i++) D.line(c, mx + 44 + i * 21, railY + 8, mx + 54 + i * 21, railY + 2, { color: 'rgba(255,255,255,0.14)', lw: 1.5 });
  // kapalı çevrim stabilizasyon: küçük salınım, araba ters yönde
  const th = 0.09 * Math.sin(E.clock * 2.1); // çubuk açısı (küçük)
  const cartX = mx + mw / 2 - 22 * Math.sin(E.clock * 2.1 + 0.5);
  const Lp = 158;
  const tipX = cartX + Math.sin(th) * Lp, tipY = railY - 42 - Math.cos(th) * Lp;
  // araba
  D.roundRect(c, cartX - 52, railY - 40, 104, 36, 9); c.fillStyle = '#241f4d'; c.fill(); c.strokeStyle = withAlpha(a, 0.9); c.lineWidth = 2.6; c.stroke();
  D.circle(c, cartX - 30, railY - 2, 9, { fill: '#0b1222', stroke: '#cfd9ee', lw: 2.4 });
  D.circle(c, cartX + 30, railY - 2, 9, { fill: '#0b1222', stroke: '#cfd9ee', lw: 2.4 });
  // çubuk
  D.line(c, cartX, railY - 42, tipX, tipY, { color: warm, lw: 9, cap: 'round' });
  D.glowDot(c, tipX, tipY, 9, warm, 18, 1);
  D.circle(c, cartX, railY - 42, 8, { fill: '#0b1222', stroke: '#fff', lw: 2.4 });
  // itki oku (u = −Kx)
  const u = -Math.sin(E.clock * 2.1 + 0.5);
  D.arrow(c, cartX, railY + 30, cartX + u * 46, railY + 30, { color: good, lw: 4, head: 12 });
  D.text(c, 'itki u = −K₁θ − K₂θ̇', mx + mw - 20, my + mh - 16, { size: 14, family: 'mono', weight: 600, color: good, align: 'right' });
  D.text(c, `θ = ${fmt(th * 57.3, 1)}°`, mx + 22, my + mh - 16, { size: 14, family: 'mono', weight: 600, color: warm });

  // ---- ORTA ALT: zaman cevabı açık vs kapalı
  const g = chart(E, { x: 548, y: 494, w: 500, h: 254, xMin: 0, xMax: 4, yMin: -1.6, yMax: 1.6, xTicks: 4, yTicks: 4, title: 'AÇI θ(t) — açık çevrim kaçar, kapalı çevrim kalır', xLabel: 'zaman (sn)', yLabel: 'θ (rad)', accent: a2, padT: 44, padB: 46, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  const openP = []; const closedP = [];
  for (let t = 0; t <= 4; t += 0.03) {
    openP.push([t, Math.min(1.6, 0.08 * Math.exp(1.9 * t))]);
    closedP.push([t, 0.22 * Math.exp(-0.55 * t) * Math.cos(4.1 * t)]);
  }
  refY(E, g, 0, 'rgba(255,255,255,0.2)', null, { dash: [4, 6] });
  series(E, g, openP, bad, { lw: 3.2, glow: 10 });
  series(E, g, closedP, good, { lw: 3.2, glow: 10 });
  D.text(c, 'açık çevrim: e^(+4,04 t)', g.px0 + 12, g.py0 + 20, { size: 13.5, family: 'mono', weight: 600, color: bad });
  D.text(c, 'kapalı çevrim: θ söner', g.px0 + 12, g.py0 + 44, { size: 13.5, family: 'mono', weight: 600, color: good });
  const tCur = mod(E.clock * 0.5, 1) * 4;
  cursor(E, g, tCur, [{ fn: (x) => Math.min(1.6, 0.08 * Math.exp(1.9 * x)), color: bad, clamp: [-1.6, 1.6] }, { fn: (x) => 0.22 * Math.exp(-0.55 * x) * Math.cos(4.1 * x), color: good }], { color: a2 });

  // ---- SAĞ: s-düzlemi
  const sp = K.complexPlane(E, { x: 1072, y: 180, w: 448, h: 330, reMin: -5, reMax: 4, imMin: -4, imMax: 4, title: 's-DÜZLEMİ — kutup göçü', reTicks: [-4, -2, 2, 4], imTicks: [-2, 2] });
  // açık çevrim kutupları ±4,04 (ölçek: 1 birim = 40px varsayımıyla yerleşim)
  K.pole(E, sp.mx(4.04), sp.my(0), { color: bad, size: 10, label: '+√(g/l)', labelDy: -18, labelColor: bad });
  K.pole(E, sp.mx(-4.04), sp.my(0), { color: '#f5f8fd', size: 10, label: '−√(g/l)', labelDy: 26, labelColor: 'rgba(226,238,252,0.8)' });
  // hedef kapalı çevrim kutupları
  const z = 0.55, wn = 3.4, wd = wn * Math.sqrt(1 - z * z);
  [wd, -wd].forEach((im) => {
    K.zero(E, sp.mx(-z * wn), sp.my(im), { color: good, size: 10, glow: 16 });
  });
  const ring = 18 + 4 * Math.sin(E.clock * 2.2);
  D.circle(c, sp.mx(-z * wn), sp.my(wd), ring, { stroke: withAlpha(good, 0.5), lw: 2 });
  D.circle(c, sp.mx(-z * wn), sp.my(-wd), ring, { stroke: withAlpha(good, 0.5), lw: 2 });
  // göç yolu okları
  D.arrow(c, sp.mx(4.0), sp.my(0.35), sp.mx(-0.8), sp.my(2.2), { color: withAlpha(a, 0.6), lw: 2.4, head: 12, curve: 0.28, dash: [6, 6] });
  D.text(c, 'açık çevrim: 1 kararsız kutup', 1096, 236, { size: 13, family: 'mono', weight: 600, color: bad });
  D.text(c, 'kapalı çevrim hedefi: ζ = 0,55 · ωn = 3,4', 1096, 258, { size: 13, family: 'mono', weight: 600, color: good });

  // ---- SAĞ ALT: model parametreleri
  panel(E, 1072, 524, 448, 224);
  pTitle(E, 1094, 556, 'TERS SARKACIN DERSİ', warm);
  const rows = [['Kararsız kutup', 'Sağ yarı düzlemde kutup varsa geri besleme zorunludur.'], ['Hızlı gözlemci', 'Açı ve açısal hız ölçülür ya da kestirilir.'], ['Kutup atama', 'u = −Kx ile kutuplar istenen yere taşınır (Bölüm 08).']];
  rows.forEach((r, i) => {
    const y = 594 + i * 48;
    D.line(c, 1098, y - 12, 1112, y - 12, { color: i === 0 ? warm : a2, lw: 3 });
    D.text(c, r[0], 1122, y, { size: 16.5, family: 'display', weight: 600, color: '#f2f7fe' });
    D.text(c, r[1], 1122, y + 19, { size: 12.5, weight: 500, color: 'rgba(214,228,246,0.66)', maxWidth: 384 });
  });
}

export function renderCh01(E) {
  if (E.sc === 0) springDamper(E);
  else if (E.sc === 1) rcCircuit(E);
  else if (E.sc === 2) dcMotor(E);
  else if (E.sc === 3) linearize(E);
  else invertedPendulum(E);
}
