// Bölüm 01 — Yörünge Mekaniği (5 sahne)
import * as D from '../engine/draw.js';
import * as O from '../engine/orbit.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// --- s1 Kepler --------------------------------------------------------------
function scene1(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.header('Kepler’in Üç Yasası', 'Elips, eşit alan ve T² ∝ a³: üç yasa tüm yörüngelerin grameridir.');
  const fx = 505, fy = 468, A = 240, e = 0.55, B = A * Math.sqrt(1 - e * e);
  const pos = (M) => {
    const st = O.keplerState(A, e, M);
    return { x: fx + st.x, y: fy - st.y, st };
  };
  // Elips
  ctx.save();
  ctx.beginPath(); ctx.ellipse(fx - A * e, fy, A, B, 0, 0, TAU);
  ctx.strokeStyle = withAlpha(b, 0.5); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = 'rgba(90,215,232,0.025)'; ctx.fill();
  ctx.restore();
  // Eşit zaman → eşit alan sektörleri (M aralıkları eşit)
  const sector = (m0, m1, col) => {
    const pts = [[fx, fy]];
    for (let i = 0; i <= 20; i++) { const p = pos(lerp(m0, m1, i / 20)); pts.push([p.x, p.y]); }
    D.polygon(ctx, pts, { fill: withAlpha(col, 0.2), stroke: withAlpha(col, 0.5), lw: 1.2 });
  };
  sector(-0.36, 0.36, '#f6b64e');
  sector(Math.PI - 0.36, Math.PI + 0.36, '#a78bfa');
  // Odak: Dünya (şematik boyut)
  O.drawEarth(ctx, fx, fy, 26, { spin: t * 0.1, tilt: -0.2, accent: a, accent2: b, atmosphere: true, grid: false });
  D.text(ctx, 'Dünya (odak)', fx, fy + 44, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.7)', align: 'center' });

  // Uydu (Kepler denklemi ile canlı)
  const M = mod(t * 0.62, TAU);
  const p = pos(M);
  // İz
  for (let k = 1; k <= 10; k++) { const q = pos(M - k * 0.035); D.circle(ctx, q.x, q.y, 3.6 - k * 0.28, { fill: a, alpha: 0.22 * (1 - k / 12) }); }
  // Yarıçap vektörü
  D.line(ctx, fx, fy, p.x, p.y, { color: withAlpha('#f6b64e', 0.75), lw: 1.8, dash: [5, 4] });
  O.drawSat(ctx, p.x, p.y, 0.52, { color: a, color2: b, rot: Math.atan2(-p.st.vy, p.st.vx), t, glow: true });
  // Etiketler
  D.tag(ctx, 640, 492, 'PERİJEE · hızlı', { color: '#08111f', bg: '#f6b64e', size: 10.8, weight: 700, upper: false });
  D.tag(ctx, 132, 318, 'APOJEE · yavaş', { color: '#08111f', bg: '#c4b5fd', size: 10.8, weight: 700, upper: false });
  D.text(ctx, 'eşit zaman → eşit alan', 210, 690, { size: 11, family: 'mono', color: 'rgba(246,182,78,0.78)' });
  D.text(ctx, 'eşit zaman → eşit alan', 320, 232, { size: 11, family: 'mono', color: 'rgba(196,181,253,0.88)' });

  // Sağ panel: üç yasa
  const P = { x: 890, y: 176, w: 648, h: 566 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.8)', stroke: 'rgba(255,255,255,0.1)', r: 22, shadow: true });
  const active = Math.floor(mod(t * 0.24, 3));
  const laws = [
    { n: '01', t: 'ELİPS YASASI', f: 'r = a(1 − e²) / (1 + e cos ν)', d: 'Gezegen/uydu, odaklarından birinde merkezî kütle bulunan bir elips çizer.', col: a },
    { n: '02', t: 'ALANLAR YASASI', f: 'dA / dt = L / 2m = sabit', d: 'Yarıçap vektörü eşit zamanlarda eşit alan süpürür: perijede hızlı, apojede yavaş.', col: '#f6b64e' },
    { n: '03', t: 'PERİYOTLAR YASASI', f: 'T² = 4π² a³ / μ', d: 'Periyodun karesi yarı büyük eksenin küpüyle orantılıdır; μ tüm yörüngeler için sabittir.', col: '#c4b5fd' },
  ];
  laws.forEach((L, i) => {
    const y = P.y + 22 + i * 152, on = i === active;
    D.panel(ctx, P.x + 18, y, P.w - 36, 138, {
      fill: on ? D.mix('#0a1222', L.col, 0.1) : 'rgba(255,255,255,0.026)',
      stroke: on ? withAlpha(L.col, 0.42) : 'rgba(255,255,255,0.06)', r: 16,
    });
    D.text(ctx, L.n, P.x + 38, y + 32, { size: 12, family: 'mono', weight: 700, color: L.col });
    D.text(ctx, L.t, P.x + 68, y + 32, { size: 13, family: 'mono', weight: 600, color: on ? '#f6f9fd' : 'rgba(230,240,252,0.72)', ls: 0.9 });
    D.text(ctx, L.f, P.x + 38, y + 68, { size: 21, family: 'display', weight: 600, color: on ? '#f8fafd' : 'rgba(236,244,253,0.82)', ls: -0.2 });
    D.paragraph(ctx, L.d, P.x + 38, y + 94, P.w - 76, { size: 12.4, weight: 500, color: 'rgba(214,228,246,0.68)', lh: 1.45, maxLines: 2 });
  });
  // Canlı değerler
  const rp = A * (1 - e), ra = A * (1 + e);
  const vals = [
    ['Anlık gerçek anomali ν', `${(p.st.nu * 180 / Math.PI).toFixed(1)}°`],
    ['Anlık uzaklık r', `${Math.round(p.st.r / A * 26554).toLocaleString('tr-TR')} km`],
    ['Örnek a = 26 554 km', 'T = 11,96 sa'],
  ];
  vals.forEach((v, i) => {
    const xx = P.x + 34 + i * 204, yy = P.y + 494;
    D.text(ctx, v[0], xx, yy, { size: 9.8, family: 'mono', color: 'rgba(202,220,244,0.5)', ls: 0.4 });
    D.text(ctx, v[1], xx, yy + 24, { size: 15.5, family: 'display', weight: 600, color: '#f5f9fe', maxWidth: 190 });
  });
  D.text(ctx, 'r_p = a(1−e) = 0,45 a  ·  r_a = a(1+e) = 1,55 a  ·  oran r_a/r_p = 3,44', P.x + 34, P.y + 548, { size: 11, family: 'mono', color: withAlpha(b, 0.75) });
}

// --- s2 Altı eleman ---------------------------------------------------------
function scene2(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.header('Yörüngeyi Tanımlayan Altı Sayı', 'a, e, i, Ω, ω, ν: altı parametre yörüngeyi uzayda sabitler.');
  const cx = 520, cy = 470, A = 300, B = 118, TILT = -0.46, e = 0.32;
  // Ekvator düzlemi
  ctx.save();
  ctx.translate(cx, cy); ctx.rotate(-0.08);
  ctx.strokeStyle = withAlpha(b, 0.34); ctx.lineWidth = 1.4; ctx.setLineDash([4, 7]);
  ctx.beginPath(); ctx.ellipse(0, 0, 330, 92, 0, 0, TAU); ctx.stroke();
  ctx.restore();
  D.text(ctx, 'ekvator düzlemi', 768, 556, { size: 11, family: 'mono', color: withAlpha(b, 0.68) });
  // Referans doğrultusu
  D.arrow(ctx, cx, cy, cx + 205, cy + 52, { color: 'rgba(255,255,255,0.35)', lw: 1.3, head: 7, dash: [3, 5] });
  D.text(ctx, 'referans (γ)', cx + 214, cy + 64, { size: 10.5, family: 'mono', color: 'rgba(214,228,246,0.55)' });
  // Yörünge elipsi (döndürülmüş)
  const satPos = (M) => {
    const st = O.keplerState(A, e, M);
    const x0 = st.x, y0 = st.y;
    const xr = x0 * Math.cos(TILT) - y0 * Math.sin(TILT);
    const yr = x0 * Math.sin(TILT) + y0 * Math.cos(TILT);
    return { x: cx + xr, y: cy - yr * 0.42, st };
  };
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i <= 120; i++) {
    const q = satPos((i / 120) * TAU);
    if (i === 0) ctx.moveTo(q.x, q.y); else ctx.lineTo(q.x, q.y);
  }
  ctx.closePath();
  ctx.fillStyle = withAlpha(a, 0.05); ctx.fill();
  ctx.strokeStyle = withAlpha(a, 0.7); ctx.lineWidth = 2.2; ctx.stroke();
  ctx.restore();
  // Düğüm hattı (ekvatorla kesişim): yatay eksen boyunca
  const nodeX = cx + A * Math.cos(TILT) * 1.0, nodeY = cy - 0;
  D.circle(ctx, cx + A * 0.86 * Math.cos(TILT), cy - 4, 6, { fill: '#f6b64e' });
  D.text(ctx, 'Ω yükselen düğüm', cx + A * 0.86 * Math.cos(TILT) + 14, cy - 16, { size: 11, family: 'mono', color: '#f6b64e', weight: 600 });
  // Perijee yönü
  const peri = satPos(0);
  const perAngle = Math.atan2(peri.y - cy, peri.x - cx);
  D.arrow(ctx, cx, cy, peri.x, peri.y, { color: 'rgba(255,255,255,0.45)', lw: 1.5, head: 8 });
  D.text(ctx, 'ω · perijee', peri.x + 6, peri.y - 12, { size: 11, family: 'mono', color: 'rgba(235,243,255,0.78)' });
  // Uydu ve yarıçap vektörü
  const M = mod(t * 0.55, TAU);
  const p = satPos(M);
  D.line(ctx, cx, cy, p.x, p.y, { color: withAlpha('#c4b5fd', 0.7), lw: 1.8, dash: [5, 4] });
  O.drawSat(ctx, p.x, p.y, 0.62, { color: a, color2: b, rot: perAngle + 0.5, t });
  D.tag(ctx, p.x + 10, p.y - 32, 'ν · gerçek anomali', { color: '#0a1220', bg: '#c4b5fd', size: 10.5, weight: 700, upper: false });
  // Dünya
  O.drawEarth(ctx, cx, cy, 44, { spin: t * 0.08, tilt: -0.2, accent: a, accent2: b, grid: false });
  // Eğim açısı yayı
  ctx.save();
  ctx.strokeStyle = withAlpha('#f6b64e', 0.8); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(cx, cy, 90, TILT, -0.08, false); ctx.stroke();
  ctx.restore();
  D.text(ctx, 'i = 63,4°', cx + 96, cy - 44, { size: 12.5, family: 'mono', weight: 600, color: '#f6b64e' });

  // TLE örneği (sol alt)
  D.panel(ctx, 70, 636, 760, 104, { fill: 'rgba(6,11,22,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 14 });
  D.text(ctx, 'TLE · İKİ SATIRLI ELEMAN KÜMESİ (ÖRNEK)', 86, 660, { size: 10, family: 'mono', weight: 600, color: b, ls: 1.1 });
  D.text(ctx, '1 25544U 98067A   24001.50000000  .00016717  00000-0  10270-3 0  9005', 86, 686, { size: 11.2, family: 'mono', color: 'rgba(224,236,251,0.82)' });
  D.text(ctx, '2 25544  51.6400 208.9163 0006317  69.9862  25.2906 15.49508651  1234', 86, 708, { size: 11.2, family: 'mono', color: 'rgba(224,236,251,0.82)' });

  // Sağ panel: altı eleman tablosu
  const P = { x: 900, y: 176, w: 638, h: 566 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.82)', stroke: 'rgba(255,255,255,0.1)', r: 20, shadow: true });
  D.text(ctx, 'YÖRÜNGE ELEMANLARI', P.x + 26, P.y + 34, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.4 });
  D.text(ctx, 'Örnek: Molniya benzeri yüksek eksantrikli yörünge', P.x + 26, P.y + 58, { size: 12, family: 'body', color: 'rgba(212,226,246,0.6)' });
  const rows = [
    ['a', 'Yarı büyük eksen', '26 554 km', 'Boyut ve periyot'],
    ['e', 'Eksantriklik', '0,74', 'Elipsin basıklığı'],
    ['i', 'Eğim', '63,4°', 'Ekvatorla açı'],
    ['Ω', 'Çıkış düğümü açıklığı', '120,0°', 'Düzlemin yönü'],
    ['ω', 'Perijee argümanı', '270,0°', 'En yakın nokta yönü'],
    ['ν', 'Gerçek anomali', `${(p.st.nu * 180 / Math.PI).toFixed(1)}°`, 'Anlık konum'],
  ];
  const hi = Math.floor(mod(t * 0.3, 6));
  rows.forEach((r, i) => {
    const y = P.y + 84 + i * 74, on = i === hi;
    D.panel(ctx, P.x + 18, y, P.w - 36, 64, {
      fill: on ? D.mix('#0a1222', a, 0.14) : 'rgba(255,255,255,0.025)',
      stroke: on ? withAlpha(a, 0.45) : 'rgba(255,255,255,0.055)', r: 13,
    });
    D.text(ctx, r[0], P.x + 40, y + 40, { size: 26, family: 'display', weight: 600, color: on ? a : 'rgba(230,240,252,0.72)', align: 'center' });
    D.text(ctx, r[1], P.x + 78, y + 28, { size: 14.5, family: 'display', weight: 600, color: on ? '#f7f9fd' : 'rgba(236,244,253,0.85)' });
    D.text(ctx, r[3], P.x + 78, y + 47, { size: 11, family: 'mono', color: 'rgba(204,220,244,0.55)' });
    D.text(ctx, r[2], P.x + P.w - 38, y + 39, { size: 16, family: 'mono', weight: 600, color: on ? b : 'rgba(224,238,252,0.8)', align: 'right' });
  });
}

// --- s3 Vis-viva ------------------------------------------------------------
function scene3(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.header('Vis-Viva: Hız ve Enerji', 'v² = μ (2/r − 1/a): hız yalnızca bulunduğunuz yarıçapa ve yörünge boyutuna bağlıdır.');
  const x0 = 96, y0 = 226, w = 820, h = 430;
  const hMin = 200, hMax = 40000;
  const xOf = (hkm) => x0 + ((Math.log10(hkm) - Math.log10(hMin)) / (Math.log10(hMax) - Math.log10(hMin))) * w;
  const yOf = (v) => y0 + h - (v / 11.5) * h;
  // Izgara
  D.panel(ctx, x0 - 30, y0 - 28, w + 62, h + 86, { fill: 'rgba(6,11,22,0.72)', stroke: 'rgba(255,255,255,0.08)', r: 18 });
  D.text(ctx, 'HIZ – İRTİFA (Dünya çevresi, dairesel ve kaçış)', x0 - 6, y0 - 6, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.1 });
  [200, 400, 550, 2000, 10000, 20200, 35786, 40000].forEach((hl) => {
    const xx = xOf(hl);
    D.line(ctx, xx, y0, xx, y0 + h, { color: 'rgba(255,255,255,0.055)', lw: 1 });
    D.text(ctx, hl >= 1000 ? `${hl / 1000}k` : `${hl}`, xx, y0 + h + 22, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.52)', align: 'center' });
  });
  [0, 2, 4, 6, 8, 10, 11.2].forEach((v) => {
    const yy = yOf(v);
    D.line(ctx, x0, yy, x0 + w, yy, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    D.text(ctx, `${v}`, x0 - 10, yy, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right', baseline: 'middle' });
  });
  D.text(ctx, 'irtifa h (km, log ölçek)', x0 + w, y0 + h + 46, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  D.text(ctx, 'hız (km/s)', x0 - 14, y0 - 16, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  // Eğriler
  const N = 160, circ = [], esc = [];
  for (let i = 0; i <= N; i++) {
    const hkm = Math.pow(10, lerp(Math.log10(hMin), Math.log10(hMax), i / N));
    const r = O.RE + hkm;
    circ.push([xOf(hkm), yOf(O.circularSpeed(r))]);
    esc.push([xOf(hkm), yOf(O.escapeSpeed(r))]);
  }
  D.polygon(ctx, esc, { fill: null, stroke: 'rgba(255,155,106,0.55)', lw: 2, dash: [6, 6] });
  D.polygon(ctx, circ, { fill: null, stroke: b, lw: 3 });
  D.text(ctx, 'kaçış hızı √(2μ/r)', x0 + w * 0.2, yOf(O.escapeSpeed(O.RE + 400)) - 24, { size: 11.5, family: 'mono', color: '#ff9b6a', weight: 600 });
  D.text(ctx, 'dairesel hız √(μ/r)', x0 + w * 0.62, yOf(O.circularSpeed(O.RE + 1500)) + 30, { size: 11.5, family: 'mono', color: b, weight: 600 });
  // Sabit noktalar
  const marks = [
    { h: 400, l: 'LEO 400 km', v: O.circularSpeed(O.RE + 400), c: '#f6b64e', dx: 0, dy: -28 },
    { h: 20200, l: 'MEO 20 200 km', v: O.circularSpeed(O.RE + 20200), c: '#c4b5fd', dx: 0, dy: -28 },
    { h: 35786, l: 'GEO 35 786 km', v: O.circularSpeed(O.RE + 35786), c: '#6ee7a8', dx: 0, dy: -28 },
  ];
  marks.forEach((m) => {
    const xx = xOf(m.h), yy = yOf(m.v);
    D.circle(ctx, xx, yy, 6, { fill: m.c, stroke: '#07101a', lw: 1.5 });
    D.text(ctx, `${m.l} · ${m.v.toFixed(2)} km/s`, xx + m.dx, yy + m.dy, { size: 11.3, family: 'mono', weight: 600, color: m.c, align: m.h > 15000 ? 'right' : 'center' });
  });
  // Canlı gezinen nokta
  const hNow = Math.pow(10, lerp(Math.log10(300), Math.log10(38000), 0.5 + 0.5 * Math.sin(t * 0.35)));
  const vNow = O.circularSpeed(O.RE + hNow);
  const nx = xOf(hNow), ny = yOf(vNow);
  D.line(ctx, nx, y0, nx, y0 + h, { color: withAlpha(a, 0.28), lw: 1, dash: [3, 5] });
  D.glowDot(ctx, nx, ny, 5.2, a, 16, 1);
  D.tag(ctx, nx, y0 + 18, `h = ${Math.round(hNow).toLocaleString('tr-TR')} km · v = ${vNow.toFixed(2)} km/s`, {
    color: '#eef5ff', bg: 'rgba(8,13,24,0.92)', border: withAlpha(a, 0.34), size: 10.5, align: 'center', upper: false,
  });

  // Sağ panel: formül + enerji
  const P = { x: 976, y: 184, w: 562, h: 552 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.82)', stroke: 'rgba(255,255,255,0.1)', r: 22, shadow: true });
  D.text(ctx, 'VIS-VIVA VE ÖZGÜL ENERJİ', P.x + 26, P.y + 34, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.3 });
  D.text(ctx, 'v²  =  μ · ( 2/r  −  1/a )', P.x + 26, P.y + 86, { size: 33, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.4 });
  D.text(ctx, 'ε = v²/2 − μ/r = − μ / (2a)', P.x + 26, P.y + 130, { size: 21, family: 'mono', weight: 600, color: b });
  D.line(ctx, P.x + 26, P.y + 154, P.x + P.w - 26, P.y + 154, { color: 'rgba(255,255,255,0.09)', lw: 1 });
  D.text(ctx, 'ÖZGÜL ENERJİ (km²/s²) — sıfıra yaklaşmak = yükselmek', P.x + 26, P.y + 182, { size: 10.2, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.62)', ls: 0.8 });
  const orbits = [
    { l: 'LEO 400 km', r: 6771, c: '#f6b64e' },
    { l: 'MEO 20 200 km', r: 26571, c: '#c4b5fd' },
    { l: 'GEO 35 786 km', r: 42157, c: '#6ee7a8' },
  ];
  const zeroX = P.x + P.w - 44, barMax = P.w - 150;
  D.line(ctx, zeroX, P.y + 206, zeroX, P.y + 406, { color: 'rgba(255,255,255,0.25)', lw: 1.4 });
  D.text(ctx, '0', zeroX, P.y + 202, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'center' });
  orbits.forEach((o, i) => {
    const eps = -O.MU / (2 * o.r);
    const yy = P.y + 236 + i * 62;
    const bw = (Math.abs(eps) / 32) * barMax;
    D.text(ctx, o.l, zeroX - barMax - 14, yy + 5, { size: 11.5, family: 'mono', weight: 600, color: o.c, align: 'left' });
    D.roundRect(ctx, zeroX - bw, yy - 10, bw, 20, 5); ctx.fillStyle = withAlpha(o.c, 0.26); ctx.fill();
    D.roundRect(ctx, zeroX - bw, yy - 10, Math.max(4, bw * (0.25 + 0.02 * Math.sin(t * 2 + i))), 20, 5); ctx.fillStyle = withAlpha(o.c, 0.8); ctx.fill();
    D.text(ctx, `ε = ${eps.toFixed(2)}`, zeroX - bw - 10, yy + 4, { size: 11, family: 'mono', weight: 600, color: '#f2f7fd', align: 'right' });
  });
  // Sayısal özet kartları
  const cards = [
    ['Yüzeyde dairesel', '7,91 km/s'],
    ['Yüzeyde kaçış', '11,19 km/s'],
    ['400 km dairesel', '7,67 km/s'],
    ['GEO dairesel', '3,07 km/s'],
  ];
  cards.forEach((c, i) => {
    const xx = P.x + 26 + (i % 2) * 262, yy = P.y + 430 + Math.floor(i / 2) * 52;
    D.panel(ctx, xx, yy, 246, 42, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.06)', r: 10 });
    D.text(ctx, c[0], xx + 12, yy + 17, { size: 10.2, family: 'mono', color: 'rgba(202,220,244,0.55)' });
    D.text(ctx, c[1], xx + 234, yy + 30, { size: 15.5, family: 'display', weight: 600, color: '#f5f9fe', align: 'right' });
  });
}

// --- s4 Gerçek ölçekli yörünge aileleri -------------------------------------
function scene4(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.header('LEO, MEO, GEO: Gerçek Ölçekli Yörüngeler', 'Aynı ölçekte Dünya ve üç yörünge ailesi: irtifa büyüdükçe periyot uzar, hız düşer.');
  const cx = 520, cy = 474, R = 44; // Dünya R=6371 km → 44 px (1 px ≈ 144,8 km)
  const scale = R / O.RE;
  const rLEO = (O.RE + 400) * scale, rGPS = (O.RE + 20200) * scale, rGEO = (O.RE + 35786) * scale;
  // Yörünge halkaları
  D.circle(ctx, cx, cy, rLEO, { stroke: withAlpha('#f6b64e', 0.6), lw: 1.6 });
  D.circle(ctx, cx, cy, rGPS, { stroke: withAlpha('#c4b5fd', 0.5), lw: 1.6, dash: [5, 6] });
  D.circle(ctx, cx, cy, rGEO, { stroke: withAlpha('#6ee7a8', 0.58), lw: 1.8 });
  O.drawEarth(ctx, cx, cy, R, { spin: t * 0.05, tilt: -0.24, sunAngle: -0.45 + 0.2 * Math.sin(t * 0.12), accent: a, accent2: b });
  // LEO uyduları (hızlı)
  for (let i = 0; i < 8; i++) {
    const ang = t * 0.95 + i * (TAU / 8);
    D.circle(ctx, cx + Math.cos(ang) * rLEO, cy + Math.sin(ang) * rLEO, 2.2, { fill: '#f6b64e', alpha: 0.9 });
  }
  // GPS uyduları (6 düzlem)
  for (let i = 0; i < 6; i++) {
    const ang = -t * 0.3 + i * (TAU / 6);
    const x = cx + Math.cos(ang) * rGPS, y = cy + Math.sin(ang) * rGPS;
    D.circle(ctx, x, y, 4.2, { fill: '#c4b5fd', stroke: '#0a1120', lw: 1 });
    D.glowDot(ctx, x, y, 2.6, '#c4b5fd', 10, 0.9);
  }
  // GEO uyduları (yavaş)
  for (let i = 0; i < 2; i++) {
    const ang = -0.5 + i * Math.PI + Math.sin(t * 0.2) * 0.05;
    const x = cx + Math.cos(ang) * rGEO, y = cy + Math.sin(ang) * rGEO;
    O.drawSat(ctx, x, y, 0.48, { color: '#6ee7a8', color2: b, rot: ang + 0.6, t, panels: true });
  }
  // Etiketler + kılavuz çizgiler
  const lbl = [
    { p: [cx + Math.cos(2.5) * rLEO, cy + Math.sin(2.5) * rLEO], l: [250, 240], t: 'LEO · 400 km', s: 'r = 6 771 km · T = 92,4 dk · v = 7,67 km/s', c: '#f6b64e' },
    { p: [cx + Math.cos(0.55) * rGPS, cy + Math.sin(0.55) * rGPS], l: [720, 240], t: 'MEO · GPS 20 200 km', s: 'r = 26 571 km · T = 11 sa 58 dk · v = 3,87 km/s', c: '#c4b5fd' },
    { p: [cx + Math.cos(3.6) * rGEO, cy + Math.sin(3.6) * rGEO], l: [130, 700], t: 'GEO · 35 786 km', s: 'r = 42 157 km · T = 23 sa 56 dk · v = 3,07 km/s', c: '#6ee7a8' },
  ];
  lbl.forEach((L) => {
    D.line(ctx, L.p[0], L.p[1], L.l[0], L.l[1], { color: withAlpha(L.c, 0.45), lw: 1.1, dash: [3, 4] });
    D.circle(ctx, L.p[0], L.p[1], 3.6, { fill: L.c });
    D.panel(ctx, L.l[0] - 10, L.l[1] - 24, 254, 52, { fill: 'rgba(6,11,22,0.86)', stroke: withAlpha(L.c, 0.36), r: 10 });
    D.text(ctx, L.t, L.l[0] + 4, L.l[1] - 4, { size: 12.5, family: 'mono', weight: 700, color: L.c });
    D.text(ctx, L.s, L.l[0] + 4, L.l[1] + 14, { size: 9.6, family: 'mono', color: 'rgba(222,234,248,0.74)' });
  });
  const barPx = 2000 * scale;
  D.line(ctx, 84, 716, 84 + barPx, 716, { color: 'rgba(230,240,255,0.65)', lw: 2 });
  D.line(ctx, 84, 710, 84, 722, { color: 'rgba(230,240,255,0.65)', lw: 2 });
  D.line(ctx, 84 + barPx, 710, 84 + barPx, 722, { color: 'rgba(230,240,255,0.65)', lw: 2 });
  D.text(ctx, '2000 km · Dünya R = 44 px = 6371 km (1 px ≈ 145 km)', 84, 700, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.52)' });

  // Sağ panel: aile kartları
  const P = { x: 960, y: 176, w: 578, h: 566 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.82)', stroke: 'rgba(255,255,255,0.1)', r: 22, shadow: true });
  D.text(ctx, 'YÖRÜNGE AİLELERİ · KARŞILAŞTIRMA', P.x + 24, P.y + 34, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const active = Math.floor(mod(t * 0.2, 3));
  const fam = [
    { n: 'LEO', sub: 'Alçak Dünya Yörüngesi', alt: '160 – 2 000 km', per: '84 – 127 dk', hiz: '≈ 7,8 – 6,9 km/s', gec: '≈ 4 – 15 ms', c: '#f6b64e', or: 'ISS, gözlem, Starlink, CubeSat' },
    { n: 'MEO', sub: 'Orta Dünya Yörüngesi', alt: '2 000 – 35 786 km', per: '127 dk – 24 sa', hiz: '≈ 6,9 – 3,1 km/s', gec: '≈ 50 – 130 ms', c: '#c4b5fd', or: 'GPS 20 200 km, Galileo, BeiDou' },
    { n: 'GEO', sub: 'Jeostasyoner Yörünge', alt: '35 786 km (ekvator)', per: '23 sa 56 dk 4 s', hiz: '3,07 km/s', gec: '≈ 239 ms (RTT)', c: '#6ee7a8', or: 'TV yayını, sabit VSAT, meteoroloji' },
  ];
  fam.forEach((f, i) => {
    const y = P.y + 58 + i * 162, on = i === active;
    D.panel(ctx, P.x + 18, y, P.w - 36, 146, {
      fill: on ? D.mix('#0a1222', f.c, 0.11) : 'rgba(255,255,255,0.026)',
      stroke: on ? withAlpha(f.c, 0.45) : 'rgba(255,255,255,0.06)', r: 16,
    });
    D.text(ctx, f.n, P.x + 38, y + 40, { size: 30, family: 'display', weight: 600, color: f.c, ls: -0.5 });
    D.text(ctx, f.sub, P.x + 114, y + 30, { size: 14.5, family: 'display', weight: 600, color: on ? '#f7f9fd' : 'rgba(236,244,253,0.86)' });
    D.text(ctx, f.or, P.x + 114, y + 48, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.56)' });
    const cols = [
      ['İRTİFA', f.alt], ['PERİYOT', f.per], ['HIZ', f.hiz], ['GECİKME', f.gec],
    ];
    cols.forEach((cc, k) => {
      const xx = P.x + 38 + (k % 2) * 250, yy = y + 78 + Math.floor(k / 2) * 34;
      D.text(ctx, cc[0], xx, yy, { size: 9, family: 'mono', color: 'rgba(202,220,244,0.48)', ls: 0.7 });
      D.text(ctx, cc[1], xx + 62, yy, { size: 12.2, family: 'mono', weight: 600, color: '#f2f7fd' });
    });
  });
}

// --- s5 Hohmann transfer ----------------------------------------------------
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Hohmann Transferi: Yörünge Değiştirmek', 'İki teğetsel darbe: LEO’dan (200 km) GEO’ya (35 786 km) yarı eliptik transfer.');
  const cx = 470, cy = 480, R = 42; // Dünya
  const scale = R / O.RE;
  const r1 = (O.RE + 200) * scale, r2 = (O.RE + 35786) * scale;
  // Dış GEO ve iç LEO yörüngeleri
  D.circle(ctx, cx, cy, r2, { stroke: withAlpha('#6ee7a8', 0.5), lw: 1.8, dash: [6, 6] });
  D.circle(ctx, cx, cy, r1, { stroke: withAlpha('#f6b64e', 0.8), lw: 2 });
  // Transfer elipsi: odak Dünya'da; perijee sağda r1, apojee solda r2
  const At = (r1 + r2) / 2, Bt = Math.sqrt(r1 * r2), ectr = cx + (r2 - r1) / 2 - r2; // merkez x = cx + (r1 - r2)/2
  const centerX = cx + (r1 - r2) / 2, centerY = cy;
  ctx.save();
  ctx.beginPath(); ctx.ellipse(centerX, centerY, At, Bt, 0, 0, TAU);
  ctx.strokeStyle = withAlpha(a, 0.85); ctx.lineWidth = 2.4; ctx.setLineDash([9, 6]);
  ctx.stroke();
  ctx.restore();
  O.drawEarth(ctx, cx, cy, R, { spin: t * 0.06, tilt: -0.24, sunAngle: -0.4 + 0.2 * Math.sin(t * 0.1), accent: a, accent2: b, grid: false });
  // Transfer aracı (Kepler hareketi; gerçek elips üzerinde)
  const eT = (r2 - r1) / (r2 + r1);
  const M = mod(t * 0.42, TAU);
  const st = O.keplerState(At, eT, M);
  const px = cx + st.x, py = cy - st.y;
  // İz
  for (let k = 1; k <= 14; k++) {
    const s2 = O.keplerState(At, eT, M - k * 0.03);
    D.circle(ctx, cx + s2.x, cy - s2.y, 3.2 - k * 0.16, { fill: a, alpha: 0.28 * (1 - k / 16) });
  }
  O.drawSat(ctx, px, py, 0.64, { color: a, color2: b, rot: M + 0.4, t });
  // Perijee ve apojee etiketleri + darbe okları
  const perX = cx + r1, apX = cx - r2;
  const pulse = 0.5 + 0.5 * Math.sin(t * 3.2);
  D.glowDot(ctx, perX, cy, 5.5 + pulse * 1.5, '#f6b64e', 16, 1);
  D.glowDot(ctx, apX, cy, 5.5 + pulse * 1.5, '#6ee7a8', 16, 1);
  D.tag(ctx, perX + 16, cy - 42, '① perijee ateşi · Δv₁ = 2,46 km/s', { color: '#07101a', bg: '#f6b64e', size: 10.8, weight: 700, upper: false });
  D.tag(ctx, apX + 6, cy + 48, '② apojee ateşi · Δv₂ = 1,48 km/s', { color: '#07101a', bg: '#6ee7a8', size: 10.8, weight: 700, upper: false });
  // LEO ve GEO yörünge etiketleri
  D.text(ctx, 'LEO 200 km', cx + r1 + 8, cy + 30, { size: 10.8, family: 'mono', weight: 600, color: '#f6b64e' });
  D.text(ctx, 'GEO 35 786 km', cx - r2 - 8, cy - 12, { size: 10.8, family: 'mono', weight: 600, color: '#6ee7a8' });
  D.text(ctx, 'transfer elipsi (GTO)', cx + 40, cy - Bt - 14, { size: 11, family: 'mono', color: withAlpha(a, 0.9), weight: 600 });
  // Ölçek notu
  D.text(ctx, `gerçek ölçek · 1 px ≈ ${(O.RE / R).toFixed(0)} km`, 80, 716, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.52)' });

  // Sağ panel
  const P = { x: 880, y: 178, w: 658, h: 562 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.82)', stroke: 'rgba(255,255,255,0.1)', r: 22, shadow: true });
  D.text(ctx, 'İKİ DARBE, ÜÇ YÖRÜNGE', P.x + 26, P.y + 34, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.3 });
  const steps = [
    { n: '01', t: 'LEO park yörüngesi', s: 'r₁ = 6 571 km · v_c1 = 7,79 km/s', c: '#f6b64e' },
    { n: '02', t: 'Perijede Δv₁ ateşi', s: 'v_p = 10,25 km/s → Δv₁ = 2,46 km/s', c: '#6c8cff' },
    { n: '03', t: 'Transfer elipsi (GTO)', s: 'a = 24 364 km · e = 0,731 · süre ≈ 5 sa 15 dk', c: '#5ad7e8' },
    { n: '04', t: 'Apojede Δv₂ ateşi', s: 'v_a = 1,60 → v_GEO = 3,07 km/s · Δv₂ = 1,48 km/s', c: '#6ee7a8' },
  ];
  steps.forEach((st2, i) => {
    const y = P.y + 58 + i * 94;
    D.panel(ctx, P.x + 20, y, P.w - 40, 82, { fill: 'rgba(255,255,255,0.028)', stroke: withAlpha(st2.c, 0.2), r: 14 });
    D.roundRect(ctx, P.x + 34, y + 16, 4, 50, 2); ctx.fillStyle = st2.c; ctx.fill();
    D.text(ctx, st2.n, P.x + 50, y + 30, { size: 11, family: 'mono', weight: 700, color: st2.c });
    D.text(ctx, st2.t, P.x + 82, y + 32, { size: 16, family: 'display', weight: 600, color: '#f6f9fd', ls: -0.2 });
    D.text(ctx, st2.s, P.x + 50, y + 60, { size: 11.8, family: 'mono', color: 'rgba(216,230,247,0.7)' });
  });
  // Toplam Δv
  D.panel(ctx, P.x + 20, P.y + 446, P.w - 40, 88, { fill: 'rgba(108,140,255,0.08)', stroke: withAlpha(a, 0.32), r: 14 });
  D.text(ctx, 'TOPLAM HIZ KAZANCI (eğim değişimi hariç)', P.x + 40, P.y + 474, { size: 10.2, family: 'mono', weight: 600, color: 'rgba(212,226,246,0.62)', ls: 0.8 });
  D.text(ctx, 'Δv = 2,457 + 1,478 = 3,935 km/s', P.x + 40, P.y + 510, { size: 25, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.3 });
}

export function renderCh01(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
