// Bölüm 00 — Neredeyim? (3 sahne)
import * as D from '../engine/draw.js';
import { C, TAU, clamp, lerp, ep, withAlpha, mod, fmt, fmtSigned, tag, panelTitle, gauss, ellipsePx, compassRose, satIcon, blockArrow, readoutBox, globe } from './kit.js';

const PHOTOS = [
  { file: 'img/history/compass.webp', badge: 'MÖ 2. yy', title: 'Manyetik yön bulma', text: 'Çin’de Han döneminde mıknatıslı taşlarla güneyi gösteren araçlar yön bulmada kullanıldı; pusula Song döneminde denizciliğe girdi.', credit: 'Foto: Wikimedia Commons · CC BY 4.0', col: C.VI },
  { file: 'img/history/harrison-h4.webp', badge: '1761', title: 'Harrison H4 kronometresi', text: 'Denizde boylamı bulmak için Greenwich saatini koruyan H4, günler süren yolculuklarda dakikalar mertebesinde hata verdi. 1 saat = 15° boylam.', credit: 'Foto: Wikimedia Commons · CC BY-SA 3.0', col: C.CY },
  { file: 'img/history/gyrocompass.webp', badge: '1908', title: 'Sperry jiroskop pusulası', text: 'Dönen rotorun açısal momentumu hakiki kuzeyi bulur; manyetik bozulmalardan etkilenmez. Görsel: gemi jiroskop pusulası.', credit: 'Foto: Wikimedia Commons · CC BY-SA 3.0', col: C.GR },
  { file: 'img/history/kalman.webp', badge: '1960', title: 'Kalman filtresi', text: 'Rudolf E. Kalman’ın özyinelemeli tahmin-düzeltme filtresi, gürültülü ölçümlerle belirsiz dinamik sistemleri birleştirmenin ortak dili oldu.', credit: 'Foto: Wikimedia Commons · CC BY-SA 2.0 DE', col: C.AM },
  { file: 'img/history/navstar.webp', badge: '1978', title: 'GPS uyduları (Navstar)', text: 'İlk GPS uydusu 1978’de fırlatıldı; 1995’te 24 uyduyla tam çalışır hâle geldi. Görsel: modern kuşak Navstar IIF.', credit: 'Foto: Wikimedia Commons · Public domain', col: C.PK },
];

// ---------- Sahne 1: Navigasyon Problemi ----------
function scene1(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Navigasyon Problemi', 'Dokuz büyüklük, dört sensör: nerede olduğunu, nereye gittiğini ve hangi yöne baktığını tek bir tutarlı durumda birleştirmek.');

  // Sol: canlı rota haritası
  const L = { x: 44, y: 196, w: 744, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'CANLI ROTA VE KONUM KESTİRİMİ', a);
  const mx = 62, my = 222, mw = 708, mh = 410;
  ctx.save();
  ctx.beginPath(); ctx.rect(mx, my, mw, mh); ctx.clip();
  ctx.strokeStyle = 'rgba(255,255,255,.05)'; ctx.lineWidth = 1;
  for (let x = mx; x <= mx + mw; x += 42) { ctx.beginPath(); ctx.moveTo(x, my); ctx.lineTo(x, my + mh); ctx.stroke(); }
  for (let y = my; y <= my + mh; y += 42) { ctx.beginPath(); ctx.moveTo(mx, y); ctx.lineTo(mx + mw, y); ctx.stroke(); }
  // yollar / nehir dekoru
  const routePt = (s) => {
    const p0 = [104, 590], p1 = [280, 330], p2 = [520, 520], p3 = [700, 300];
    const m = 1 - s;
    return [
      m * m * m * p0[0] + 3 * m * m * s * p1[0] + 3 * m * s * s * p2[0] + s * s * s * p3[0],
      m * m * m * p0[1] + 3 * m * m * s * p1[1] + 3 * m * s * s * p2[1] + s * s * s * p3[1],
    ];
  };
  const pts = [];
  for (let i = 0; i <= 80; i++) pts.push(routePt(i / 80));
  D.polygon(ctx, pts, { stroke: withAlpha('#dbe8ff', 0.16), lw: 22, closed: false });
  D.polygon(ctx, pts, { stroke: withAlpha(b, 0.22), lw: 2, closed: false, dash: [7, 7] });
  // hareket eden araç
  const s = mod(t * 0.038, 1);
  const sPrev = (s - 0.004 + 1) % 1;
  const [vx, vy] = routePt(s), [px0, py0] = routePt(sPrev);
  const heading = Math.atan2(vx - px0, -(vy - py0)) * 180 / Math.PI;
  // geçilen iz
  const trail = [];
  for (let i = 0; i <= 40; i++) { const ss = mod(s - (i / 40) * 0.18, 1); if (ss <= s || s < 0.18) trail.push(routePt(ss)); }
  if (trail.length > 1) D.polygon(ctx, trail, { stroke: withAlpha(a, 0.75), lw: 3, closed: false });
  // konum vektörü
  D.line(ctx, 104, 590, vx, vy, { color: withAlpha(b, 0.5), lw: 1.6, dash: [4, 5] });
  // kovaryans elipsleri
  const breath = 1 + 0.1 * Math.sin(t * 1.6);
  ellipsePx(ctx, vx, vy, 58 * breath, 34 * breath, -0.5 + 0.1 * Math.sin(t * 0.7), { stroke: withAlpha(a, 0.85), fill: withAlpha(a, 0.16), lw: 2 });
  ellipsePx(ctx, vx, vy, 90 * breath, 54 * breath, -0.5 + 0.1 * Math.sin(t * 0.7), { stroke: withAlpha(a, 0.3), lw: 1.2, dash: [5, 5] });
  // araç oku
  ctx.save();
  ctx.translate(vx, vy); ctx.rotate((heading * Math.PI) / 180);
  ctx.fillStyle = '#f6f9fd'; ctx.shadowColor = a; ctx.shadowBlur = 16;
  ctx.beginPath(); ctx.moveTo(0, -15); ctx.lineTo(10, 11); ctx.lineTo(0, 6); ctx.lineTo(-10, 11); ctx.closePath(); ctx.fill();
  ctx.restore();
  D.glowDot(ctx, 104, 590, 4.4, b, 12, 1);
  D.text(ctx, 'başlangıç (x₀)', 108, 614, { size: 9.8, family: 'mono', color: withAlpha('#dbe8ff', 0.6) });
  ['K', 'D', 'G', 'B'].forEach((lb, i) => {
    const aa = (i * Math.PI) / 2;
    D.text(ctx, lb, mx + 24 + Math.sin(aa) * 0, my + 24, { size: 1, alpha: 0 });
  });
  D.arrow(ctx, mx + 28, my + 54, mx + 28, my + 22, { color: 'rgba(226,238,252,.7)', lw: 1.6, head: 7 });
  D.text(ctx, 'K', mx + 28, my + 15, { size: 10, family: 'mono', weight: 600, color: 'rgba(226,238,252,.7)', align: 'center' });
  compassRose(ctx, mx + mw - 56, my + mh - 58, 34, t, { col: b, col2: a, heading, labels: false, ticks: 24, alpha: 0.85 });
  ctx.restore();
  // alt okumalar
  const speed = 12.4 + 0.5 * Math.sin(t * 1.3);
  const dist = 240 + s * 760;
  D.text(ctx, `yer hızı ${fmt(speed, 1)} m/s`, L.x + 24, L.y + 468, { size: 13, family: 'mono', weight: 600, color: b });
  D.text(ctx, `rota açısı ${fmt((heading + 360) % 360, 0)}°`, L.x + 190, L.y + 468, { size: 13, family: 'mono', weight: 600, color: a });
  D.text(ctx, `kat edilen ${fmt(dist, 0)} m`, L.x + 370, L.y + 468, { size: 13, family: 'mono', weight: 600, color: C.GR });
  D.text(ctx, '1σ / 2σ kovaryans elipsi: kestirimin belirsizliği', L.x + L.w - 24, L.y + 468, { size: 10.2, family: 'mono', color: C.FAINT, align: 'right' });

  // Sağ üst: durum vektörü
  const R1 = { x: 808, y: 196, w: 748, h: 188 };
  D.panel(ctx, R1.x, R1.y, R1.w, R1.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R1.x + 22, R1.y + 28, 'DURUM VEKTÖRÜ  x = [ p, v, θ ]ᵀ  ∈ ℝ⁹', b);
  D.tag(ctx, R1.x + R1.w - 22, R1.y + 26, 'CANLI OKUMA', { color: '#b7f7d8', bg: 'rgba(52,211,153,.1)', border: 'rgba(52,211,153,.3)', size: 9.2, align: 'right', upper: true, ls: 0.6, padX: 8, padY: 4.5, r: 6 });
  const rows = [
    { l: 'KONUM p (m)', col: a, vals: [fmt(4200 + vx * 0.8, 1), fmt(2650 + (600 - vy) * 0.9, 1), fmt(890 + 4 * Math.sin(t), 1)] },
    { l: 'HIZ v (m/s)', col: b, vals: [fmtSigned(speed * Math.cos((heading * Math.PI) / 180), 1), fmtSigned(speed * Math.sin((heading * Math.PI) / 180) + 0.3 * Math.sin(t * 2), 1), fmt(0.12 * Math.sin(t * 1.4), 2)] },
    { l: 'TUTUM θ (°)', col: C.GR, vals: [fmt(2.1 * Math.sin(t * 0.9), 1), fmt(1.4 * Math.cos(t * 1.1), 1), fmt((heading + 360) % 360, 1)] },
  ];
  rows.forEach((r, i) => {
    const yy = R1.y + 54 + i * 42;
    D.text(ctx, r.l, R1.x + 24, yy + 22, { size: 11.4, family: 'mono', weight: 600, color: r.col });
    r.vals.forEach((v, j) => {
      const bx = R1.x + 190 + j * 178;
      D.panel(ctx, bx, yy, 166, 32, { fill: 'rgba(255,255,255,.035)', stroke: withAlpha(r.col, 0.2), r: 9 });
      D.text(ctx, v, bx + 83, yy + 21, { size: 13, family: 'mono', weight: 600, color: '#f4f8fd', align: 'center' });
    });
  });

  // Sağ alt: dört sensör
  const R2 = { x: 808, y: 398, w: 748, h: 306 };
  D.panel(ctx, R2.x, R2.y, R2.w, R2.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R2.x + 22, R2.y + 28, 'DÖRT SENSÖR — AYNI GERÇEĞE DÖRT BAKIŞ', a);
  const tiles = [
    { n: 'PUSULA', c: C.PK, v: `${fmt((heading + 5.4 + 1.2 * Math.sin(t * 1.7) + 360) % 360, 1)}°`, s: 'manyetik yön + sapma' },
    { n: 'İVMEÖLÇER', c: C.GR, v: `${fmtSigned(0.42 * Math.sin(t * 2.2), 2)} m/s²`, s: 'özgül kuvvet a − g' },
    { n: 'JİROSKOP', c: C.AM, v: `${fmtSigned(11.8 * Math.sin(t * 0.8 + 0.7), 2)} °/s`, s: 'açısal hız ω' },
    { n: 'GNSS', c: C.CY, v: `${fmt(4 + 1.8 * Math.sin(t * 1.1), 1)} m ±`, s: 'mutlak konum, gürültülü' },
  ];
  tiles.forEach((tl, i) => {
    const tx = R2.x + 22 + (i % 2) * 358, ty = R2.y + 48 + Math.floor(i / 2) * 112;
    D.panel(ctx, tx, ty, 344, 100, { fill: withAlpha(tl.c, 0.045), stroke: withAlpha(tl.c, 0.22), r: 14 });
    // ikon
    const ix = tx + 44, iy = ty + 50;
    if (i === 0) {
      D.circle(ctx, ix, iy, 26, { fill: 'rgba(8,13,24,.8)', stroke: withAlpha(tl.c, 0.55), lw: 1.6 });
      const ang = ((heading + 5.4 + 1.2 * Math.sin(t * 1.7)) * Math.PI) / 180;
      ctx.save(); ctx.translate(ix, iy); ctx.rotate(ang);
      ctx.fillStyle = tl.c; ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(6, 0); ctx.lineTo(-6, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(220,232,247,.45)'; ctx.beginPath(); ctx.moveTo(0, 20); ctx.lineTo(6, 0); ctx.lineTo(-6, 0); ctx.closePath(); ctx.fill();
      ctx.restore();
      D.circle(ctx, ix, iy, 3, { fill: '#fff' });
    } else if (i === 1) {
      D.panel(ctx, ix - 28, iy - 22, 56, 44, { fill: 'rgba(8,13,24,.8)', stroke: withAlpha(tl.c, 0.5), r: 7 });
      const off = 7 * Math.sin(t * 2.2);
      D.circle(ctx, ix + off, iy, 7, { fill: tl.c });
      for (let k = 0; k < 4; k++) D.line(ctx, ix - 22 + k * 15, iy + 22, ix - 22 + k * 15, iy + 30, { color: withAlpha(tl.c, 0.5), lw: 1.4 });
    } else if (i === 2) {
      D.circle(ctx, ix, iy, 24, { stroke: withAlpha(tl.c, 0.5), lw: 1.8, dash: [4, 4] });
      ctx.save(); ctx.translate(ix, iy); ctx.rotate(t * 1.8);
      D.roundRect(ctx, -17, -5, 34, 10, 5); ctx.fillStyle = tl.c; ctx.fill();
      D.circle(ctx, 0, 0, 3.2, { fill: '#0a1220' });
      ctx.restore();
      D.arrow(ctx, ix - 30, iy - 16, ix - 34, iy - 28, { color: withAlpha(tl.c, 0.6), lw: 1.4, head: 6, curve: 0.4 });
    } else {
      const sx = ix - 12 + 3 * Math.sin(t * 0.5), sy = iy - 16;
      satIcon(ctx, sx, sy, 11, tl.c, t, 1);
      for (let k = 0; k < 2; k++) {
        const ph = mod(t * 0.5 + k * 0.5, 1);
        ctx.strokeStyle = withAlpha(tl.c, 0.5 * (1 - ph)); ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(ix, iy + 22, 8 + ph * 24, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
      }
    }
    D.text(ctx, tl.n, tx + 88, ty + 32, { size: 11, family: 'mono', weight: 600, color: tl.c, ls: 1 });
    D.text(ctx, tl.v, tx + 88, ty + 60, { size: 19, family: 'display', weight: 600, color: '#f6f9fd' });
    D.text(ctx, tl.s, tx + 88, ty + 82, { size: 10.2, family: 'mono', color: C.DIM });
  });
  D.text(ctx, 'Sensör füzyonu: gürültülü ölçümler → tek, tutarlı ve belirsizliği bilinen durum kestirimi', R2.x + 24, R2.y + 286, { size: 11.6, family: 'body', weight: 600, color: withAlpha('#e8f1fc', 0.82) });
  D.tag(ctx, R2.x + R2.w - 22, R2.y + 281, '→ Kalman filtresi', { color: a, bg: withAlpha(a, 0.1), border: withAlpha(a, 0.32), size: 10, align: 'right', upper: false, ls: 0.2 });
}

// ---------- Sahne 2: Referans Çerçeveleri ----------
function scene2(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Referans Çerçeveleri', 'Aynı hız vektörü her çerçevede farklı görünür. ECI, ECEF, NED/ENU ve gövde eksenlerini doğru bağlamak navigasyonun ilk şartıdır.');

  // Sol: Dünya + ECI/ECEF
  const L = { x: 44, y: 196, w: 460, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.58)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'ECI (sabit) vs ECEF (Dünya ile döner)', a);
  const gcx = L.x + 230, gcy = L.y + 246, gR = 132;
  // ECI sabit eksenleri
  const tilt = -0.36, cosT = Math.cos(tilt), sinT = Math.sin(tilt);
  const fixed = (v) => {
    const y2 = v[1] * cosT - v[2] * sinT;
    const z2 = v[1] * sinT + v[2] * cosT;
    return [gcx + v[0] * gR * 1.5, gcy - y2 * gR * 1.5];
  };
  const eciAxes = [[[1, 0, 0], 'X_ECI', C.IND], [[0, 0, 1], 'Z_ECI', C.AM], [[0, 1, 0], 'Y_ECI', C.TEAL]];
  eciAxes.forEach(([v, lb, col]) => {
    const p = fixed(v);
    D.line(ctx, gcx, gcy, p[0], p[1], { color: withAlpha(col, 0.34), lw: 1.4, dash: [5, 5] });
    D.text(ctx, lb, p[0] + 6, p[1] - 6, { size: 9.6, family: 'mono', color: withAlpha(col, 0.75) });
  });
  globe(ctx, gcx, gcy, gR, t, {
    spin: 0.32, tilt, accent: a, accent2: b,
    axes: [{ v: [1, 0, 0], label: 'X', color: C.PK }, { v: [0, 1, 0], label: 'Y', color: C.CY }, { v: [0, 0, 1], label: 'Z', color: C.AM }],
    marker: { lat: 39.9, lon: 32.9, color: a, label: 'Ankara', size: 4.6 },
  });
  D.text(ctx, 'ECI: yıldızlara göre hareketsiz', L.x + 24, L.y + 432, { size: 11, family: 'mono', weight: 600, color: C.IND });
  D.text(ctx, 'ECEF: Dünya’yla döner, X Greenwich’ten geçer', L.x + 24, L.y + 454, { size: 11, family: 'mono', weight: 600, color: C.PK });
  D.text(ctx, `ω_E = 7,292115×10⁻⁵ rad/s ≈ 15,041 °/h`, L.x + 24, L.y + 478, { size: 10.4, family: 'mono', color: C.FAINT });

  // Orta: yerel teğet düzlem ve gövde çerçevesi
  const M = { x: 520, y: 196, w: 428, h: 508 };
  D.panel(ctx, M.x, M.y, M.w, M.h, { fill: 'rgba(5,10,20,0.58)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  panelTitle(ctx, M.x + 22, M.y + 28, 'YEREL DÜZLEM: NED / ENU + GÖVDE', b);
  const ox = M.x + 214, oy = M.y + 282;
  // yatay düzlem (paralelkenar)
  const nV = [0.42, -0.66], eV = [0.92, 0.24], sc = 142;
  const P = (n, e) => [ox + (n * nV[0] + e * eV[0]) * sc, oy + (n * nV[1] + e * eV[1]) * sc];
  const c00 = P(-1, -1), c10 = P(1, -1), c11 = P(1, 1), c01 = P(-1, 1);
  D.polygon(ctx, [c00, c10, c11, c01], { fill: withAlpha(b, 0.06), stroke: withAlpha(b, 0.28), lw: 1.4 });
  for (let k = -0.5; k <= 0.5; k += 0.5) {
    D.line(ctx, ...P(k, -1), ...P(k, 1), { color: withAlpha(b, 0.12), lw: 1 });
    D.line(ctx, ...P(-1, k), ...P(1, k), { color: withAlpha(b, 0.12), lw: 1 });
  }
  // NED eksenleri
  blockArrow(ctx, ox, oy, ...P(1.22, 0), { col: C.CY, lw: 3, head: 11, label: 'N (kuzey)', labelDy: -8 });
  blockArrow(ctx, ox, oy, ...P(0, 1.24), { col: a, lw: 3, head: 11, label: 'E (doğu)', labelDy: 18 });
  // D aşağı, U yukarı
  blockArrow(ctx, ox, oy, ox + 8, oy + 112, { col: C.AM, lw: 2.8, head: 10, label: 'D (aşağı)', labelDy: 2, labelCol: C.AM });
  blockArrow(ctx, ox - 18, oy, ox - 18, oy - 112, { col: C.GR, lw: 2.2, head: 9, dash: [6, 5], label: 'U (yukarı · ENU)', labelDy: 0, labelCol: C.GR, labelSize: 9.6 });
  // gövde çerçevesi (heading salınır)
  const hdg = 35 + 12 * Math.sin(t * 0.8);
  const hr = (hdg * Math.PI) / 180;
  const bx = ox + 16, by = oy - 10;
  ctx.save();
  ctx.translate(bx, by);
  // gövde eksenleri
  const fx = Math.sin(hr), fy = -Math.cos(hr);
  const rx = Math.cos(hr), ry = Math.sin(hr);
  blockArrow(ctx, 0, 0, fx * 92, fy * 92 * 0.86 + 8, { col: C.PK, lw: 3, head: 10, label: 'x_b', labelDy: -8 });
  blockArrow(ctx, 0, 0, rx * 70 - 8, ry * 70 + 16, { col: C.GR, lw: 3, head: 10, label: 'y_b', labelDy: 18 });
  blockArrow(ctx, 0, 0, 0, 62, { col: C.AM, lw: 2.4, head: 9, label: 'z_b', labelDy: 0, labelSize: 9.8 });
  D.circle(ctx, 0, 0, 9, { fill: 'rgba(10,18,32,.92)', stroke: '#e8f0fc', lw: 1.8 });
  ctx.restore();
  D.text(ctx, 'gövde çerçevesi (x ileri · y sağ · z aşağı)', M.x + 22, M.y + 448, { size: 10.8, family: 'mono', weight: 600, color: C.PK });
  D.text(ctx, '[v_N, v_E, v_D]ᵀ = R_z(ψ)R_y(θ)R_x(φ) · v_body', M.x + 22, M.y + 474, { size: 9.6, family: 'mono', color: C.DIM });

  // Sağ: çerçeve tablosu + örnek dönüşüm
  const R = { x: 966, y: 196, w: 590, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.58)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'HANGİ ÇERÇEVE, HANGİ İŞ İÇİN?', a);
  const frames = [
    ['ECI', 'Merkez: Dünya · yıldızlara sabit', 'Uydu yörüngeleri, Newton denklemleri', C.IND],
    ['ECEF', 'Merkez: Dünya · Dünya ile döner', 'Uydu konumu, GPS çözümü, harita', C.PK],
    ['NED', 'Teğet düzlem: K, D, Aşağı', 'Tutum, hız, rota açısı, GPS alıcısı', C.CY],
    ['ENU', 'Teğet düzlem: D, K, Yukarı', 'Harita, nokta bulutu, jeodezik yazılım', C.GR],
    ['GÖVDE', 'Araca sabit: x ileri, y sağ, z aşağı', 'IMU ölçümleri, kontrol yasaları', C.AM],
  ];
  const active = Math.floor(mod(t / 3.4, frames.length));
  frames.forEach(([n, desc, use, col], i) => {
    const yy = R.y + 50 + i * 58;
    const on = i === active;
    D.panel(ctx, R.x + 20, yy, R.w - 40, 50, { fill: on ? withAlpha(col, 0.12) : 'rgba(255,255,255,.025)', stroke: on ? withAlpha(col, 0.55) : 'rgba(255,255,255,.07)', r: 12, shadow: on });
    D.roundRect(ctx, R.x + 32, yy + 12, 4, 26, 2); ctx.fillStyle = col; ctx.fill();
    D.text(ctx, n, R.x + 48, yy + 31, { size: 13.5, family: 'display', weight: 600, color: on ? '#f6f9fd' : 'rgba(230,238,250,.82)' });
    D.text(ctx, desc, R.x + 146, yy + 21, { size: 10.4, family: 'mono', color: on ? 'rgba(232,242,253,.86)' : 'rgba(206,222,244,.54)' });
    D.text(ctx, use, R.x + 146, yy + 38, { size: 10.4, family: 'mono', color: on ? withAlpha(col, 0.95) : 'rgba(206,222,244,.42)' });
    if (on) D.circle(ctx, R.x + R.w - 40, yy + 25, 4, { fill: col });
  });
  // Örnek dönüşüm kutusu
  const ey = R.y + 354;
  D.panel(ctx, R.x + 20, ey, R.w - 40, 128, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(b, 0.18), r: 13 });
  D.text(ctx, 'ÖRNEK: ANKARA → İSTANBUL (ECEF → NED)', R.x + 36, ey + 24, { size: 10, family: 'mono', weight: 600, color: b, ls: 0.8 });
  D.text(ctx, `N = +${fmt(126.44, 1)} km`, R.x + 36, ey + 54, { size: 14.5, family: 'mono', weight: 600, color: C.CY });
  D.text(ctx, `E = ${fmt(-326.27, 1)} km`, R.x + 214, ey + 54, { size: 14.5, family: 'mono', weight: 600, color: a });
  D.text(ctx, `D = +${fmt(10.45, 2)} km`, R.x + 396, ey + 54, { size: 14.5, family: 'mono', weight: 600, color: C.AM });
  D.text(ctx, 'Yatay uzaklık 350,1 km. D bileşeninin +10,4 km çıkması Dünya’nın eğriliğinden gelir: düz bir teğet düzlemde İstanbul ufkun altında kalır.', R.x + 36, ey + 82, R.w - 72, { size: 11, family: 'body', weight: 500, color: 'rgba(220,232,247,.72)', lh: 1.4, maxLines: 3 });
}

// ---------- Sahne 3: Pusuladan Kalman'a ----------
function scene3(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header("Pusuladan Kalman'a", 'İki bin yıllık zincir: manyetik yön bulmadan kalibrasyona, jiroskoptan uydulara ve Kalman filtresinin özyinelemeli kestirimine.');
  const active = Math.floor(mod(t / 4.2, PHOTOS.length));
  const cardW = 280, cardH = 232, gap = 18, y0 = 210;
  PHOTOS.forEach((p, i) => {
    const x = 44 + i * (cardW + gap);
    const on = i === active;
    const rise = on ? -8 : 0;
    ctx.save();
    if (!on) ctx.globalAlpha *= 0.72;
    D.panel(ctx, x, y0 + rise, cardW, cardH, { fill: 'rgba(8,13,24,0.8)', stroke: on ? withAlpha(p.col, 0.65) : 'rgba(255,255,255,.1)', r: 16, shadow: on });
    D.photoCard(ctx, p.file, x + 10, y0 + 10 + rise, cardW - 20, cardH - 20, {
      r: 11, accent: p.col, stroke: withAlpha(p.col, on ? 0.5 : 0.15), alignY: 0.4, t, kenBurns: on ? 0.06 : 0.025, badge: p.badge, caption: p.credit, shadow: false, tint: on ? 0.12 : 0.04,
    });
    if (on) {
      ctx.save(); ctx.strokeStyle = withAlpha(p.col, 0.75); ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(x + cardW - 8, y0 + 30 + rise, 5 + 2 * Math.sin(t * 4), 0, TAU); ctx.stroke(); ctx.restore();
    }
    ctx.restore();
  });
  // zincir
  const cy = 474;
  const nodes = ['Pusula', 'Kronometre', 'Jiroskop', 'V-2', 'Apollo', 'GPS', 'Kalman', 'MEMS', 'RTK'];
  D.line(ctx, 88, cy, 1512, cy, { color: 'rgba(255,255,255,.12)', lw: 2 });
  const fillW = ep(u, 0, 1) * (1512 - 88);
  D.line(ctx, 88, cy, 88 + fillW, cy, { color: withAlpha(a, 0.7), lw: 2.4 });
  const activeNode = [0, 1, 2, 6, 5][active];
  nodes.forEach((n, i) => {
    const nx = 88 + (i / (nodes.length - 1)) * (1512 - 88);
    const on = i === activeNode || i === activeNode - 1;
    D.circle(ctx, nx, cy, 5.5, { fill: on ? a : '#0a1322', stroke: on ? withAlpha('#ffffff', 0.7) : withAlpha(a, 0.55), lw: 1.6 });
    D.text(ctx, n, nx, cy + 22, { size: 9.6, family: 'mono', weight: 600, color: on ? 'rgba(236,244,254,.82)' : 'rgba(206,222,244,.42)', align: 'center' });
  });
  const pulseX = 88 + mod(t * 0.11, 1) * (1512 - 88);
  D.glowDot(ctx, pulseX, cy, 4, b, 14, 0.9);
  // detay paneli
  const p = PHOTOS[active];
  const P = { x: 44, y: 520, w: 1472, h: 184 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(5,10,20,0.62)', stroke: withAlpha(p.col, 0.25), r: 18 });
  D.tag(ctx, P.x + 24, P.y + 34, p.badge, { color: p.col, bg: withAlpha(p.col, 0.12), border: withAlpha(p.col, 0.34), size: 11.5, upper: false, ls: 0.4, padX: 11, padY: 6 });
  D.text(ctx, p.title, P.x + 122, P.y + 42, { size: 24, family: 'display', weight: 600, color: '#f6f9fd' });
  D.paragraph(ctx, p.text, P.x + 24, P.y + 78, P.w - 330, { size: 14.5, weight: 500, color: 'rgba(222,234,247,.8)', lh: 1.5, maxLines: 3 });
  // mini diyagram: pusula → kalman
  const dx = P.x + P.w - 286;
  D.panel(ctx, dx, P.y + 20, 262, P.h - 40, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.07)', r: 12 });
  D.text(ctx, 'ÖLÇ → TAHMİN → DÜZELT', dx + 16, P.y + 44, { size: 9.6, family: 'mono', weight: 600, color: b, ls: 0.8 });
  const steps = ['sensör ölçümü', 'tahmin (model)', 'yenilik + kazanç', 'güncel durum'];
  steps.forEach((s, i) => {
    const sy = P.y + 64 + i * 26;
    const on = Math.floor(mod(t / 1.6, 4)) === i;
    D.circle(ctx, dx + 24, sy - 4, 4.2, { fill: on ? a : 'rgba(255,255,255,.16)', stroke: on ? '#fff' : null, lw: 1.2 });
    if (i < 3) D.line(ctx, dx + 24, sy + 2, dx + 24, sy + 18, { color: 'rgba(255,255,255,.16)', lw: 1.4 });
    D.text(ctx, s, dx + 40, sy, { size: 11.4, family: 'mono', weight: on ? 600 : 500, color: on ? '#f4f8fd' : 'rgba(210,224,244,.55)' });
  });
  D.text(ctx, 'Not: görseldeki 5 durak; tam zaman çizelgesi Ansiklopedi → Tarihçe’de (16 durak).', P.x + 24, P.y + P.h - 16, { size: 10, family: 'mono', color: C.FAINT });
}

export function renderCh00(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else scene3(E);
}
