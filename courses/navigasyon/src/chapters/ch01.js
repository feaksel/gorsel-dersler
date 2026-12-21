// Bölüm 01 — Koordinat Sistemleri ve Kinematik (4 sahne)
import * as D from '../engine/draw.js';
import { C, TAU, clamp, lerp, ep, withAlpha, mod, fmt, fmtSigned, tag, panelTitle, blockArrow, readoutBox, globe, compassRose } from './kit.js';

const D2R = Math.PI / 180;

// ---------- Sahne 1: ECEF ve Jeodezik Koordinatlar ----------
function scene1(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('ECEF ve Jeodezik Koordinatlar', 'Enlem, boylam ve yükseklik WGS-84 elipsoidinde X, Y, Z’ye nasıl dönüşür? Elipsoidin basıklığı ve normal yarıçapı işin içine girer.');

  // Sol: elipsoit kesiti
  const L = { x: 44, y: 196, w: 752, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'ELİPSOİT KESİTİ — JEODEZİK ENLEM φ VE NORMAL N', a);
  const cx = 400, cy = 496, rx = 228, ry = 206;
  // gök / uzay arka planı
  ctx.save();
  for (let i = 0; i < 26; i++) D.circle(ctx, L.x + 30 + ((i * 97) % 680), L.y + 54 + ((i * 53) % 200), 1.1, { fill: 'rgba(220,232,250,.25)' });
  ctx.restore();
  // elipsoit gövdesi
  const eg = ctx.createRadialGradient(cx - 60, cy - 80, 30, cx, cy, 260);
  eg.addColorStop(0, 'rgba(52,78,132,0.5)'); eg.addColorStop(0.6, 'rgba(20,34,64,0.55)'); eg.addColorStop(1, 'rgba(8,14,28,0.6)');
  ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU); ctx.fillStyle = eg; ctx.fill();
  ctx.strokeStyle = withAlpha(b, 0.55); ctx.lineWidth = 2; ctx.stroke();
  // dönme ekseni & ekvator
  D.line(ctx, cx, cy - ry - 22, cx, cy + 42, { color: withAlpha('#dbe8ff', 0.32), lw: 1.4, dash: [6, 6] });
  D.line(ctx, cx - rx - 30, cy, cx + rx + 30, cy, { color: withAlpha('#dbe8ff', 0.32), lw: 1.4, dash: [6, 6] });
  D.text(ctx, 'dönme ekseni (Z)', cx + 12, cy - ry - 10, { size: 10, family: 'mono', color: C.FAINT });
  D.text(ctx, 'ekvator düzlemi', cx + rx + 8, cy - 8, { size: 10, family: 'mono', color: C.FAINT });
  D.text(ctx, 'kuzey kutbu', cx - 8, cy - ry - 28, { size: 10, family: 'mono', color: C.FAINT, align: 'center' });
  // dönme animasyonu (meridyen tarama)
  ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU); ctx.clip();
  for (let k = 0; k < 3; k++) {
    const yy = cy - 150 + k * 90 + 18 * Math.sin(t * 0.7 + k);
    D.line(ctx, cx - rx, yy, cx + rx, yy, { color: withAlpha(b, 0.08), lw: 1 });
  }
  ctx.restore();
  // nokta ve normal
  const phi = 39.9334 * D2R;
  const px = cx + rx * Math.cos(phi), py = cy - ry * Math.sin(phi);
  // elipsoit normali: yüzey normali (x/a², y/b²) yönü; basıklık farkı küçük, görsel olarak hafif eğik çiz
  const nx = Math.cos(phi) / rx, ny = -Math.sin(phi) / ry;
  const nl = Math.hypot(nx, ny);
  const ux = nx / nl, uy = ny / nl;
  // normalin ekvatoru kestiği nokta + N
  const tEq = (cy - py) / uy;
  const qx = px + ux * tEq;
  D.line(ctx, px, py, qx, cy, { color: C.AM, lw: 2, dash: [6, 5] });
  D.text(ctx, 'normal', (px + qx) / 2 + 14, (py + cy) / 2 + 2, { size: 10.6, family: 'mono', weight: 600, color: C.AM });
  // N ölçüsü (q noktasından dönme eksenine)
  D.line(ctx, qx, cy, cx, cy, { color: withAlpha(C.AM, 0.8), lw: 4 });
  D.text(ctx, 'N', (qx + cx) / 2, cy + 22, { size: 13, family: 'mono', weight: 600, color: C.AM, align: 'center' });
  // φ açı yayı (ekvator ile normal arası)
  const angEq = Math.atan2(cy - py, qx - px) * 2; // görsel yay için
  ctx.save(); ctx.strokeStyle = C.VI; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(qx, cy, 54, -Math.PI, -Math.PI + 0.77 + 0.05 * Math.sin(t)); ctx.stroke(); ctx.restore();
  D.text(ctx, `φ = ${fmt(39.9334, 4)}°`, cx - 154, cy - 28, { size: 13, family: 'mono', weight: 600, color: C.VI });
  // yükseklik h (abartılı ofset)
  const hOff = 18;
  D.line(ctx, px, py, px + ux * hOff, py + uy * hOff, { color: C.PK, lw: 4 });
  D.glowDot(ctx, px + ux * hOff, py + uy * hOff, 5.2, C.PK, 14, 1);
  D.text(ctx, `h = 890 m`, px + 38, py - 16, { size: 11.4, family: 'mono', weight: 600, color: C.PK });
  D.text(ctx, 'Ankara', px + 32, py + 2, { size: 10.4, family: 'mono', color: C.DIM });
  // alt formül kartı
  const F = { x: L.x + 20, y: L.y + 396, w: L.w - 40, h: 96 };
  D.panel(ctx, F.x, F.y, F.w, F.h, { fill: 'rgba(5,10,20,.86)', stroke: 'rgba(255,255,255,.075)', r: 13 });
  D.text(ctx, 'N(φ) = a / √(1 − e² sin²φ)   ·   X = (N+h) cosφ cosλ   ·   Y = (N+h) cosφ sinλ', F.x + 16, F.y + 23, { size: 10.6, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'Z = (N(1−e²)+h) sinφ   ·   e² = 2f − f² = 0,00669438   ·   b = 6 356 752,314 m', F.x + 16, F.y + 44, { size: 10.2, family: 'mono', color: C.DIM });
  D.text(ctx, 'WGS-84:  a = 6 378 137 m   ·   f = 1/298,257223563', F.x + 16, F.y + 65, { size: 10.2, family: 'mono', color: C.DIM });
  D.text(ctx, 'Enlem jeodeziktir: yüzey normali ile ekvator düzlemi arasındaki açıdır (jeosantrikten ~0,19° farklı).', F.x + 16, F.y + 86, { size: 10.2, family: 'body', color: 'rgba(214,228,246,.66)' });

  // Sağ: dönen Dünya ve ECEF çıktısı
  const R = { x: 812, y: 196, w: 744, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'DÜNYA MERKEZLİ ECEF ÇERÇEVESİ', b);
  globe(ctx, R.x + 230, R.y + 252, 142, t, {
    spin: 0.2, tilt: -0.34, accent: a, accent2: b,
    axes: [{ v: [1, 0, 0], label: 'X', color: C.PK }, { v: [0, 1, 0], label: 'Y', color: C.CY }, { v: [0, 0, 1], label: 'Z', color: C.AM }],
    marker: { lat: 39.9334, lon: 32.8597, color: a, label: 'Ankara', size: 5.2 },
  });
  D.text(ctx, 'X: Greenwich meridyeni (λ = 0°)', R.x + 34, R.y + 426, { size: 10.4, family: 'mono', color: C.PK });
  D.text(ctx, 'Y: doğu boylamı 90°', R.x + 34, R.y + 446, { size: 10.4, family: 'mono', color: C.CY });
  D.text(ctx, 'Z: kuzey kutbu · çerçeve Dünya’yla döner', R.x + 34, R.y + 466, { size: 10.4, family: 'mono', color: C.AM });
  // sayısal okumalar
  const vals = [
    ['X  (km)', '4 114,446', C.PK], ['Y  (km)', '2 657,651', C.CY], ['Z  (km)', '4 072,889', C.AM],
  ];
  vals.forEach(([l, v, col], i) => {
    const yy = R.y + 60 + i * 58;
    readoutBox(ctx, R.x + 404, yy, 316, 48, l, v, col, { size: 16 });
  });
  D.panel(ctx, R.x + 404, R.y + 238, 316, 108, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(b, 0.22), r: 12 });
  D.text(ctx, 'ANKARA İÇİN ARA DEĞERLER', R.x + 420, R.y + 260, { size: 9.6, family: 'mono', weight: 600, color: b, ls: 0.7 });
  D.text(ctx, 'φ = 39,9334° K · λ = 32,8597° D · h = 890 m', R.x + 420, R.y + 282, { size: 10.2, family: 'mono', color: 'rgba(222,234,248,.78)' });
  D.text(ctx, 'N = 6 386,952 km', R.x + 420, R.y + 304, { size: 12, family: 'mono', weight: 600, color: C.GR });
  D.text(ctx, '|r| = 6 468,8 km (merkezden uzaklık)', R.x + 420, R.y + 326, { size: 10.2, family: 'mono', color: C.DIM });
  // dönüşüm akışı
  D.panel(ctx, R.x + 404, R.y + 362, 316, 104, { fill: 'rgba(255,255,255,.025)', stroke: 'rgba(255,255,255,.07)', r: 12 });
  D.text(ctx, 'Ters dönüşüm (ECEF → φ, λ, h)', R.x + 420, R.y + 382, { size: 9.6, family: 'mono', weight: 600, color: a, ls: 0.6 });
  D.text(ctx, 'λ = atan2(Y, X)', R.x + 420, R.y + 402, { size: 10.4, family: 'mono', color: C.DIM });
  D.text(ctx, 'φ = atan2(Z + e²N sinφ, p),  p = √(X²+Y²)', R.x + 420, R.y + 421, { size: 10, family: 'mono', color: C.DIM });
  D.text(ctx, 'h = p / cosφ − N  (yinelemeli, 3–4 turda yakınsar)', R.x + 420, R.y + 440, { size: 9.6, family: 'mono', color: C.DIM });
  D.text(ctx, `t = ${fmt(mod(t, 60), 1)} s  ·  canlı yörünge entegrasyonu`, R.x + 420, R.y + 458, { size: 9.4, family: 'mono', color: withAlpha(C.FAINT, 0.7) });
}

// ---------- Sahne 2: Yerel Düzlem NED ve ENU ----------
function scene2(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Yerel Düzlem: NED ve ENU', 'ECEF farkı, referans noktanın teğet düzlemine döndürülür. Ankara’dan İstanbul’a 350 km, NED’de N ve E bileşenlerine ayrılır; D bileşeni eğriliği ele verir.');

  const L = { x: 44, y: 196, w: 760, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'YEREL TEĞET DÜZLEM — ANKARA → İSTANBUL', a);
  const ox = 390, oy = 492;
  // dünya eğriliği
  ctx.save();
  ctx.strokeStyle = withAlpha(b, 0.28); ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.ellipse(390, 1480, 1250, 1010, 0, -Math.PI / 2 - 0.52, -Math.PI / 2 + 0.52); ctx.stroke();
  ctx.restore();
  D.text(ctx, 'Dünya yüzeyi (yerel eğrilik)', L.x + 556, L.y + 456, { size: 9.8, family: 'mono', color: withAlpha(b, 0.55) });
  // teğet düzlem
  const nV = [0.34, -0.62], eV = [0.94, 0.2];
  const sc = 0.56; // km → px (350 km → 196 px)
  const P = (n, e, dOff = 0) => [ox + (n * nV[0] + e * eV[0]) * sc, oy + (n * nV[1] + e * eV[1]) * sc + dOff];
  const planePts = [P(-280, -360), P(280, -360), P(280, 360), P(-280, 360)];
  D.polygon(ctx, planePts, { fill: withAlpha(b, 0.055), stroke: withAlpha(b, 0.34), lw: 1.5 });
  for (let k = -200; k <= 200; k += 100) {
    D.line(ctx, ...P(k, -360), ...P(k, 360), { color: withAlpha(b, 0.12), lw: 1 });
    D.line(ctx, ...P(-280, k), ...P(280, k), { color: withAlpha(b, 0.12), lw: 1 });
  }
  // eksenler
  blockArrow(ctx, ox, oy, ...P(270, 0), { col: C.CY, lw: 3, head: 11, label: 'N (kuzey)', labelDy: -10 });
  blockArrow(ctx, ox, oy, ...P(0, 340), { col: a, lw: 3, head: 11, label: 'E (doğu)', labelDy: 18 });
  blockArrow(ctx, ox, oy, ox, oy + 98, { col: C.AM, lw: 2.8, head: 10, label: 'D (aşağı)', labelDy: 2, labelCol: C.AM });
  // vektör: N=126.4, E=-326.3, D=+10.4 (D görsel olarak abartılı çizilir)
  const pulse = 1 + 0.03 * Math.sin(t * 2);
  const endN = 126.44 * pulse, endE = -326.27 * pulse;
  const tip = P(endN, endE, 10.45 * 1.6);
  const baseProj = P(endN, endE, 0);
  // düşey projeksiyon
  D.line(ctx, baseProj[0], baseProj[1], tip[0], tip[1], { color: C.AM, lw: 2.4 });
  const nProj = P(endN, 0, 0), eProj = P(0, endE, 0);
  D.line(ctx, ox, oy, nProj[0], nProj[1], { color: withAlpha(C.CY, 0.5), lw: 1.6, dash: [5, 5] });
  D.line(ctx, nProj[0], nProj[1], tip[0], tip[1] - 16.7, { color: withAlpha(a, 0.42), lw: 1.6, dash: [5, 5] });
  D.line(ctx, ox, oy, eProj[0], eProj[1], { color: withAlpha(a, 0.4), lw: 1.6, dash: [5, 5] });
  D.line(ctx, eProj[0], eProj[1], tip[0], tip[1], { color: withAlpha(C.CY, 0.42), lw: 1.6, dash: [5, 5] });
  blockArrow(ctx, ox, oy, tip[0], tip[1], { col: a, lw: 3.4, head: 13 });
  D.glowDot(ctx, tip[0], tip[1], 5.4, a, 16, 1);
  D.text(ctx, 'İstanbul', tip[0] + 12, tip[1] - 12, { size: 11.4, family: 'mono', weight: 600, color: a });
  D.glowDot(ctx, ox, oy, 5, b, 12, 1);
  D.text(ctx, 'Ankara (referans)', ox - 16, oy + 26, { size: 10.4, family: 'mono', weight: 600, color: b, align: 'center' });
  // okumalar
  D.tag(ctx, L.x + 24, L.y + 62, 'ΔN = +126,44 km', { color: C.CY, bg: withAlpha(C.CY, 0.1), border: withAlpha(C.CY, 0.3), size: 10.6, upper: false, padX: 9, padY: 5 });
  D.tag(ctx, L.x + 24, L.y + 92, 'ΔE = −326,27 km', { color: a, bg: withAlpha(a, 0.1), border: withAlpha(a, 0.3), size: 10.6, upper: false, padX: 9, padY: 5 });
  D.tag(ctx, L.x + 24, L.y + 122, 'ΔD = +10,45 km  (eğrilik)', { color: C.AM, bg: withAlpha(C.AM, 0.1), border: withAlpha(C.AM, 0.3), size: 10.6, upper: false, padX: 9, padY: 5 });
  D.text(ctx, `yatay uzaklık ${fmt(350.07, 1)} km`, L.x + 24, L.y + 160, { size: 12, family: 'mono', weight: 600, color: C.GR });
  // ENU hayaleti
  const enuP = [P(-360, -280), P(360, -280), P(360, 280), P(-360, 280)];
  D.polygon(ctx, enuP, { stroke: withAlpha(C.GR, 0.18), lw: 1.2, closed: true, dash: [4, 6] });
  D.text(ctx, 'kesikli yeşil: aynı düzlemin ENU çerçevesi', L.x + L.w - 24, L.y + 476, { size: 9.8, family: 'mono', color: withAlpha(C.GR, 0.6), align: 'right' });

  // Sağ: dönüşüm matrisi
  const R = { x: 820, y: 196, w: 736, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'ECEF → NED DÖNDÜRME MATRİSİ (ANKARA)', b);
  const phi = 39.9334 * D2R, lam = 32.8597 * D2R;
  const sp = Math.sin(phi), cp = Math.cos(phi), sl = Math.sin(lam), cl = Math.cos(lam);
  const M = [
    [-sp * cl, -sp * sl, cp],
    [-sl, cl, 0],
    [-cp * cl, -cp * sl, -sp],
  ];
  const mx = R.x + 54, my = R.y + 78, cellW = 112, cellH = 44;
  const rowCols = [C.CY, a, C.AM];
  ['N', 'E', 'D'].forEach((rl, i) => D.text(ctx, rl, mx - 22, my + i * (cellH + 8) + 28, { size: 14, family: 'display', weight: 600, color: rowCols[i] }));
  M.forEach((row, i) => row.forEach((v, j) => {
    const x = mx + j * (cellW + 8), y = my + i * (cellH + 8);
    D.panel(ctx, x, y, cellW, cellH, { fill: withAlpha(rowCols[i], 0.06), stroke: withAlpha(rowCols[i], 0.22), r: 9 });
    D.text(ctx, fmtSigned(v, 4), x + cellW / 2, y + 28, { size: 14, family: 'mono', weight: 600, color: '#f4f8fd', align: 'center' });
  }));
  // sağda denklem
  D.text(ctx, 'R_NED = [ −sφ cλ  −sφ sλ  cφ ;', R.x + 486, R.y + 102, { size: 10.6, family: 'mono', color: C.DIM });
  D.text(ctx, '          −sλ      cλ     0 ;', R.x + 486, R.y + 122, { size: 10.6, family: 'mono', color: C.DIM });
  D.text(ctx, '          −cφ cλ  −cφ sλ  −sφ ]', R.x + 486, R.y + 142, { size: 10.6, family: 'mono', color: C.DIM });
  D.text(ctx, 'φ = 39,9334°  λ = 32,8597°', R.x + 486, R.y + 170, { size: 10, family: 'mono', color: C.FAINT });
  D.text(ctx, '[ΔN, ΔE, ΔD]ᵀ = R_NED · [ΔX, ΔY, ΔZ]ᵀ', R.x + 54, R.y + 238, { size: 12.4, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.text(ctx, 'R_NED ortogonaldir: R⁻¹ = Rᵀ; ters dönüşüm için transpoz alınır.', R.x + 54, R.y + 262, { size: 10.4, family: 'mono', color: C.FAINT });
  // NED vs ENU karşılaştırma
  const active = Math.floor(mod(t / 2.6, 2));
  const C1 = { x: R.x + 472, y: R.y + 300, w: 242, h: 178 };
  const boxes = [
    { title: 'NED', sub: 'Kuzey · Doğu · Aşağı', col: C.CY, vals: [['N', '+126,44 km'], ['E', '−326,27 km'], ['D', '+10,45 km']], x: R.x + 22 },
    { title: 'ENU', sub: 'Doğu · Kuzey · Yukarı', col: C.GR, vals: [['E', '−326,27 km'], ['N', '+126,44 km'], ['U', '−10,45 km']], x: R.x + 374 },
  ];
  boxes.forEach((bx, i) => {
    const on = i === active;
    const X = bx.x, Y = R.y + 288, W = 338, H = 186;
    D.panel(ctx, X, Y, W, H, { fill: on ? withAlpha(bx.col, 0.1) : 'rgba(255,255,255,.025)', stroke: on ? withAlpha(bx.col, 0.55) : 'rgba(255,255,255,.07)', r: 14, shadow: on });
    D.text(ctx, bx.title, X + 18, Y + 30, { size: 20, family: 'display', weight: 600, color: bx.col });
    D.text(ctx, bx.sub, X + 78, Y + 28, { size: 10.4, family: 'mono', color: C.DIM });
    bx.vals.forEach(([k, v], j) => {
      const yy = Y + 60 + j * 34;
      D.text(ctx, k, X + 20, yy + 16, { size: 12.5, family: 'mono', weight: 600, color: bx.col });
      D.text(ctx, v, X + 50, yy + 16, { size: 13.5, family: 'mono', weight: 600, color: '#f4f8fd' });
    });
    if (on) D.circle(ctx, X + W - 22, Y + 24, 4.5, { fill: bx.col });
  });
  D.text(ctx, 'Aynı vektör: yalnızca D ↔ −U işareti ve N/E sırası değişir.', R.x + 22, R.y + 492, { size: 10.2, family: 'mono', color: C.FAINT });
}

// ---------- Sahne 3: Euler, DCM ve Kuaterniyon ----------
function scene3(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Euler, DCM ve Kuaterniyon', 'Roll–pitch–yaw sezgiseldir ama pitch ±90°’de kilitlenir. Kuaterniyon dört birim sayıyla tekilliği kaldırır ve yumuşak geçiş sağlar.');

  const roll = 20 * Math.sin(t * 0.7), pitch = 18 * Math.sin(t * 0.45 + 0.6), yaw = (t * 22) % 360;

  // Sol: uçan gövde (3B tel kafes)
  const L = { x: 44, y: 196, w: 520, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'TUTUM: ROLL · PITCH · YAW', a);
  const cx = L.x + 264, cy = L.y + 246;
  // yapay ufuk
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, 128, 0, TAU); ctx.clip();
  ctx.translate(cx, cy); ctx.rotate(roll * D2R);
  ctx.fillStyle = 'rgba(90,215,232,.16)'; ctx.fillRect(-200, -260 + pitch * 2.4, 400, 260);
  ctx.fillStyle = 'rgba(10,16,30,.55)'; ctx.fillRect(-200, pitch * 2.4, 400, 300);
  D.line(ctx, -200, pitch * 2.4, 200, pitch * 2.4, { color: 'rgba(240,248,255,.65)', lw: 2 });
  for (let k = -80; k <= 80; k += 40) { if (k === 0) continue; D.line(ctx, -30, k * 0.9 + pitch * 2.4, 30, k * 0.9 + pitch * 2.4, { color: 'rgba(226,238,252,.35)', lw: 1.4 }); }
  ctx.restore();
  D.circle(ctx, cx, cy, 128, { stroke: withAlpha(b, 0.45), lw: 2 });
  D.circle(ctx, cx, cy, 118, { stroke: withAlpha(b, 0.18), lw: 1, dash: [4, 6] });
  // sabit uçak referansı
  ctx.save(); ctx.translate(cx, cy);
  ctx.strokeStyle = C.VI; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-64, 0); ctx.lineTo(-18, 0); ctx.moveTo(18, 0); ctx.lineTo(64, 0); ctx.moveTo(0, -18); ctx.lineTo(0, -8); ctx.stroke();
  ctx.fillStyle = C.VI; ctx.beginPath(); ctx.arc(0, 0, 5, 0, TAU); ctx.fill();
  ctx.restore();
  // gövde eksenleri (yaw döner)
  const yr = yaw * D2R;
  const bx = Math.sin(yr), by = -Math.cos(yr);
  blockArrow(ctx, cx, cy + 104, cx + bx * 78, cy + 104 + by * 78, { col: C.PK, lw: 2.8, head: 10, label: 'x_b', labelDy: -8 });
  // okumalar
  [['ROLL φ', `${fmtSigned(roll, 1)}°`, C.CY], ['PITCH θ', `${fmtSigned(pitch, 1)}°`, a], ['YAW ψ', `${fmt(Math.round(yaw * 10) / 10, 1)}°`, C.AM]].forEach(([lb, v, col], i) => {
    readoutBox(ctx, L.x + 20 + i * 162, L.y + 408, 152, 62, lb, v, col, { size: 15 });
  });
  D.text(ctx, 'Z-Y-X sırası: R = R_z(ψ) · R_y(θ) · R_x(φ)', L.x + 22, L.y + 490, { size: 10.4, family: 'mono', color: C.DIM });

  // Orta: gimbal lock
  const M = { x: 580, y: 196, w: 388, h: 508 };
  D.panel(ctx, M.x, M.y, M.w, M.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, M.x + 22, M.y + 28, 'GIMBAL LOCK — PITCH = ±90°', a);
  const lockPitch = 90 * Math.pow(Math.max(0, Math.sin(t * 0.45)), 4);
  const gcx = M.x + 194, gcy = M.y + 236;
  // üç halka
  const drawRing = (rx, ry, rot, col, lw) => {
    ctx.save(); ctx.translate(gcx, gcy); ctx.rotate(rot);
    ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, TAU); ctx.stroke(); ctx.restore();
  };
  drawRing(116, 114, 0.2 + t * 0.3, withAlpha(C.AM, 0.75), 3);       // dış: yaw
  drawRing(90, 88, (90 - lockPitch) * D2R * 0.5, withAlpha(C.CY, 0.8), 3); // orta: pitch
  drawRing(62, 60, 0.5 + t * 0.3, withAlpha(a, 0.85), 3);           // iç: roll
  D.circle(ctx, gcx, gcy, 8, { fill: '#0a1322', stroke: '#dbe8ff', lw: 1.8 });
  const nearLock = lockPitch > 72;
  if (nearLock) {
    ctx.save(); ctx.strokeStyle = withAlpha(C.RED, 0.5 + 0.3 * Math.sin(t * 6)); ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(gcx, gcy, 132, 0, TAU); ctx.stroke(); ctx.restore();
  }
  D.text(ctx, `pitch = ${fmt(lockPitch, 1)}°`, M.x + 194, M.y + 398, { size: 17, family: 'mono', weight: 600, color: nearLock ? C.RED : C.CY, align: 'center' });
  D.text(ctx, nearLock ? '⚠ yaw ve roll eksenleri çakıştı' : 'üç eksen bağımsız', M.x + 194, M.y + 422, { size: 11, family: 'mono', weight: 600, color: nearLock ? '#fecdd3' : C.DIM, align: 'center' });
  D.text(ctx, 'Aynı yönelimi sonsuz farklı', M.x + 22, M.y + 456, { size: 10.4, family: 'mono', color: C.DIM });
  D.text(ctx, '(ψ, φ) çifti temsil eder; türevler ıraksar.', M.x + 22, M.y + 476, { size: 10.4, family: 'mono', color: C.DIM });

  // Sağ: kuaterniyon
  const R = { x: 984, y: 196, w: 572, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'KUATERNİYON: q = q_w + q_x i + q_y j + q_z k', b);
  const qw = Math.cos(0.5 * (0.8 + 0.3 * Math.sin(t * 0.4))) * Math.cos(0.5 * (pitch * D2R));
  const ax = 0.55 * Math.sin(t * 0.5) + 0.2, ay = 0.45, az = 0.35 * Math.cos(t * 0.4);
  const an = Math.hypot(ax, ay, az) || 1;
  const halfA = 0.7 + 0.35 * Math.sin(t * 0.55);
  const q = [Math.cos(halfA), Math.sin(halfA) * ax / an, Math.sin(halfA) * ay / an, Math.sin(halfA) * az / an];
  // birim küre
  const scx = R.x + 160, scy = R.y + 222, sr = 104;
  ctx.save();
  ctx.strokeStyle = withAlpha(b, 0.35); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(scx, scy, sr, 0, TAU); ctx.stroke();
  ctx.strokeStyle = withAlpha(b, 0.16); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.ellipse(scx, scy, sr, sr * 0.32, 0, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(scx, scy, sr * 0.32, sr, 0, 0, TAU); ctx.stroke();
  // slerp yayı
  const pA = [-Math.sin(halfA), 0, 0], pB = [0, Math.sin(halfA), 0];
  ctx.strokeStyle = withAlpha(a, 0.7); ctx.lineWidth = 2.4; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.arc(scx, scy, sr, -1.9, -0.9); ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
  // q noktası
  const qAng = t * 0.4;
  const projQ = [q[1] * 1.0 + q[2] * 0.4, -q[3] * 0.9 - q[2] * 0.35];
  D.glowDot(ctx, scx + projQ[0] * sr * 1.25, scy + projQ[1] * sr * 1.25, 5.2, a, 14, 1);
  D.text(ctx, 'birim küre  ‖q‖ = 1', scx, scy + sr + 22, { size: 10.2, family: 'mono', color: C.DIM, align: 'center' });
  // bileşenler
  [['q_w', q[0], C.CY], ['q_x', q[1], a], ['q_y', q[2], C.GR], ['q_z', q[3], C.AM]].forEach(([lb, v, col], i) => {
    const yy = R.y + 88 + i * 44;
    D.text(ctx, lb, R.x + 286, yy + 12, { size: 12.4, family: 'mono', weight: 600, color: col });
    D.roundRect(ctx, R.x + 328, yy + 2, 148, 12, 6); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
    const frac = (v + 1) / 2;
    D.roundRect(ctx, R.x + 328, yy + 2, 148 * frac, 12, 6); ctx.fillStyle = col; ctx.fill();
    D.text(ctx, fmtSigned(v, 3), R.x + 490, yy + 13, { size: 12.4, family: 'mono', weight: 600, color: '#f4f8fd', align: 'right' });
  });
  D.text(ctx, `‖q‖ = ${fmt(Math.hypot(...q), 4)}  ✓`, R.x + 490, R.y + 260, { size: 11.4, family: 'mono', weight: 600, color: C.GR, align: 'right' });
  D.text(ctx, 'q̇ = ½ · q ⊗ [0, ω_x, ω_y, ω_z]', R.x + 286, R.y + 286, { size: 11.8, family: 'mono', weight: 600, color: '#eef4fd' });
  // karşılaştırma tablosu
  const rows = [
    ['Parametre', 'Euler (3)', 'DCM (9)', 'Kuaterniyon (4)'],
    ['Tekillik', 'Var (±90°)', 'Yok', 'Yok'],
    ['Norm/kısıt', '—', 'RᵀR = I', '‖q‖ = 1'],
    ['Geçiş', 'Açı enterp.', 'Ortogonalize', 'Slerp (yorumsuz)'],
  ];
  const tx = R.x + 22, ty = R.y + 318, cw = [142, 126, 120, 140];
  rows.forEach((row, ri) => {
    let xx = tx;
    row.forEach((cell, ci) => {
      D.text(ctx, cell, xx + (ci === 0 ? 0 : cw[ci] / 2), ty + ri * 30, { size: ri === 0 ? 9.6 : 10.2, family: ri === 0 ? 'mono' : 'mono', weight: ri === 0 ? 600 : 500, color: ri === 0 ? [C.DIM, C.AM, C.CY, a][ci] : 'rgba(222,234,248,.78)', align: ci === 0 ? 'left' : 'center' });
      xx += cw[ci];
    });
    if (ri < rows.length - 1) D.line(ctx, tx, ty + ri * 30 + 13, tx + 528, ty + ri * 30 + 13, { color: 'rgba(255,255,255,.06)', lw: 1 });
  });
  D.text(ctx, 'Yönelim gösterimi: içeride kuaterniyon/DCM, kullanıcıya Euler açıları.', R.x + 22, R.y + 482, { size: 10.4, family: 'mono', color: C.FAINT });
}

// ---------- Sahne 4: Hız, İvme ve Rota Açısı ----------
function scene4(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Hız, İvme ve Rota Açısı', 'Heading burnun baktığı yön, rota açısı ise gerçekte izlenen yoldur. Rüzgâr vektörü ikisini ayırır; ivmeölçer ise özgül kuvvet ölçer.');

  // Kinematik hesap
  const psi = 62 + 8 * Math.sin(0.5 * t);
  const va = 28 + 3 * Math.sin(0.8 * t);
  const wN = 2.5 * Math.sin(0.3 * t), wE = 9 + 2 * Math.sin(0.4 * t);
  const vn = va * Math.cos(psi * D2R) + wN;
  const ve = va * Math.sin(psi * D2R) + wE;
  const gs = Math.hypot(vn, ve);
  let chi = Math.atan2(ve, vn) / D2R; if (chi < 0) chi += 360;
  const drift = ((chi - psi) % 360 + 540) % 360 - 180;

  const L = { x: 44, y: 196, w: 760, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'VEKTÖR ÜÇGENİ — HEADING, RÜZGÂR, ROTA', a);
  const ox = L.x + 360, oy = L.y + 372;
  const sc = 8.2; // m/s → px
  const airTip = [ox + ve * 0 + va * Math.sin(psi * D2R) * sc, oy - va * Math.cos(psi * D2R) * sc];
  // taban çizgileri
  grid: {
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.05)'; ctx.lineWidth = 1;
    for (let x = L.x + 40; x < L.x + L.w - 20; x += 40) { ctx.beginPath(); ctx.moveTo(x, L.y + 58); ctx.lineTo(x, L.y + 420); ctx.stroke(); }
    for (let y = L.y + 60; y < L.y + 420; y += 40) { ctx.beginPath(); ctx.moveTo(L.x + 20, y); ctx.lineTo(L.x + L.w - 20, y); ctx.stroke(); }
    ctx.restore();
  }
  const windTip = [airTip[0] + wE * sc, airTip[1] - wN * sc];
  const gsTip = [ox + ve * sc, oy - vn * sc];
  // rüzgâr vektörü (hava vektörünün ucundan)
  blockArrow(ctx, airTip[0], airTip[1], windTip[0], windTip[1], { col: C.AM, lw: 2.8, head: 10, dash: [7, 5] });
  D.text(ctx, `rüzgâr ${fmt(Math.hypot(wN, wE), 1)} m/s`, (airTip[0] + windTip[0]) / 2 + 8, (airTip[1] + windTip[1]) / 2 - 10, { size: 10.4, family: 'mono', weight: 600, color: C.AM });
  // hava hızı (heading)
  blockArrow(ctx, ox, oy, airTip[0], airTip[1], { col: a, lw: 3.2, head: 12 });
  // yer hızı (rota)
  blockArrow(ctx, ox, oy, gsTip[0], gsTip[1], { col: b, lw: 3.6, head: 14 });
  D.glowDot(ctx, gsTip[0], gsTip[1], 5, b, 14, 1);
  D.text(ctx, `heading ψ = ${fmt(psi, 1)}°`, airTip[0] + 10, airTip[1] + 4, { size: 11, family: 'mono', weight: 600, color: a });
  D.text(ctx, `rota χ = ${fmt(chi, 1)}°`, gsTip[0] + 12, gsTip[1] + 10, { size: 11.4, family: 'mono', weight: 600, color: b });
  // uçak simgesi
  ctx.save(); ctx.translate(ox, oy); ctx.rotate(psi * D2R);
  ctx.fillStyle = '#f4f8fd'; ctx.shadowColor = a; ctx.shadowBlur = 12;
  ctx.beginPath(); ctx.moveTo(0, -17); ctx.lineTo(8, 9); ctx.lineTo(0, 4); ctx.lineTo(-8, 9); ctx.closePath(); ctx.fill();
  ctx.restore();
  // kuzey ref
  blockArrow(ctx, ox, oy, ox, oy - 152, { col: withAlpha('#dbe8ff', 0.45), lw: 1.6, head: 8, dash: [4, 6] });
  D.text(ctx, 'K', ox, oy - 162, { size: 11, family: 'mono', weight: 600, color: 'rgba(226,238,252,.7)', align: 'center' });
  compassRose(ctx, L.x + 668, L.y + 126, 44, t, { col: b, col2: a, heading: chi, labels: false, ticks: 24, alpha: 0.9 });
  // ölçüm kutuları
  readoutBox(ctx, L.x + 22, L.y + 404, 172, 64, 'YER HIZI  √(v_N²+v_E²)', `${fmt(gs, 1)} m/s`, b, { size: 15 });
  readoutBox(ctx, L.x + 204, L.y + 404, 172, 64, 'ROTA AÇISI  χ', `${fmt(chi, 1)}°`, a, { size: 15 });
  readoutBox(ctx, L.x + 386, L.y + 404, 182, 64, 'SÜRÜKLENME  χ − ψ', `${fmtSigned(drift, 1)}°`, drift >= 0 ? C.GR : C.AM, { size: 15 });
  D.text(ctx, `v_N = ${fmt(vn, 1)} m/s   ·   v_E = ${fmt(ve, 1)} m/s`, L.x + 588, L.y + 432, { size: 11, family: 'mono', weight: 600, color: C.DIM });
  D.text(ctx, 'rüzgâr yönü', L.x + 588, L.y + 452, { size: 9.6, family: 'mono', color: C.FAINT });

  // Sağ üst: canlı grafik
  const R1 = { x: 820, y: 196, w: 736, h: 244 };
  D.panel(ctx, R1.x, R1.y, R1.w, R1.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R1.x + 22, R1.y + 28, 'CANLI SEYİR — SON 24 SANİYE', b);
  const gx = R1.x + 54, gy = R1.y + 58, gw = R1.w - 84, gh = 150;
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  const series = (fn, minV, maxV) => {
    const pts = [];
    for (let i = 0; i <= 120; i++) {
      const tt = t - 24 + (i / 120) * 24;
      const v = fn(tt);
      pts.push([gx + (i / 120) * gw, gy + gh - ((v - minV) / (maxV - minV)) * gh]);
    }
    return pts;
  };
  const gsSeries = (tt) => {
    const p2 = 62 + 8 * Math.sin(0.5 * tt), va2 = 28 + 3 * Math.sin(0.8 * tt), wn2 = 2.5 * Math.sin(0.3 * tt), we2 = 9 + 2 * Math.sin(0.4 * tt);
    return Math.hypot(va2 * Math.cos(p2 * D2R) + wn2, va2 * Math.sin(p2 * D2R) + we2);
  };
  const chiSeries = (tt) => {
    const p2 = 62 + 8 * Math.sin(0.5 * tt), va2 = 28 + 3 * Math.sin(0.8 * tt), wn2 = 2.5 * Math.sin(0.3 * tt), we2 = 9 + 2 * Math.sin(0.4 * tt);
    const vn2 = va2 * Math.cos(p2 * D2R) + wn2, ve2 = va2 * Math.sin(p2 * D2R) + we2;
    let c2 = Math.atan2(ve2, vn2) / D2R; if (c2 < 0) c2 += 360; return c2;
  };
  const pGS = series(gsSeries, 20, 40), pChi = series(chiSeries, 40, 75);
  D.polygon(ctx, pGS, { stroke: b, lw: 2.6, closed: false });
  D.polygon(ctx, pChi, { stroke: a, lw: 2.2, closed: false, dash: [5, 4] });
  D.glowDot(ctx, pGS[120][0], pGS[120][1], 4, b, 12, 1);
  D.glowDot(ctx, pChi[120][0], pChi[120][1], 4, a, 12, 1);
  D.text(ctx, '40', gx, gy - 4, { size: 9.4, family: 'mono', color: C.FAINT });
  D.text(ctx, 'Yer hızı (m/s)', gx + 66, R1.y + 50, { size: 10.2, family: 'mono', color: b });
  D.text(ctx, 'Rota açısı (°)', gx + 190, R1.y + 50, { size: 10.2, family: 'mono', color: a });
  ['20', '28', '36', '44'].forEach((v, i) => D.text(ctx, v, gx + (i / 3) * gw, gy + gh + 16, { size: 9.2, family: 'mono', color: C.FAINT, align: 'center' }));

  // Sağ alt: kinematik + ivmeölçer
  const R2 = { x: 820, y: 458, w: 736, h: 246 };
  D.panel(ctx, R2.x, R2.y, R2.w, R2.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R2.x + 22, R2.y + 28, 'İVMEÖLÇER VE ÖZGÜL KUVVET', a);
  const mini = (x, title, sub, kind, col) => {
    D.panel(ctx, x, R2.y + 46, 216, 122, { fill: withAlpha(col, 0.05), stroke: withAlpha(col, 0.24), r: 13 });
    D.text(ctx, title, x + 14, R2.y + 68, { size: 10.2, family: 'mono', weight: 600, color: col });
    const ix = x + 108, iy = R2.y + 116;
    D.panel(ctx, ix - 46, iy - 24, 92, 48, { fill: 'rgba(8,13,24,.85)', stroke: withAlpha(col, 0.4), r: 8 });
    const off = kind === 'rest' ? 4 * Math.sin(t * 2.2) : 10 * Math.sin(t * 1.6);
    D.circle(ctx, ix + off, iy, 7.5, { fill: col });
    D.line(ctx, ix - 36, iy + 24, ix - 30, iy + 34, { color: withAlpha(col, 0.4), lw: 2 });
    blockArrow(ctx, ix + 58, iy, ix + 78, iy, { col: withAlpha(col, 0.75), lw: 2, head: 6 });
    if (kind === 'rest') blockArrow(ctx, ix, iy, ix, iy - 32, { col: C.GR, lw: 2.2, head: 7 });
    D.text(ctx, sub, x + 14, R2.y + 160, { size: 10, family: 'mono', color: C.DIM });
  };
  mini(R2.x + 22, 'DURGUN: f = −g', 'okuma +1 g (yukarı)', 'rest', C.GR);
  mini(R2.x + 250, 'SERBEST DÜŞÜŞ: f = 0', 'asansörde ağırlıksızlık', 'free', C.PK);
  D.panel(ctx, R2.x + 478, R2.y + 46, 236, 122, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 13 });
  D.text(ctx, 'f = Rᵀ(a − g)', R2.x + 492, R2.y + 70, { size: 13, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'v(k+1) = v(k) + (R f(k) + g) Δt', R2.x + 492, R2.y + 96, { size: 10.2, family: 'mono', color: C.DIM });
  D.text(ctx, 'p(k+1) = p(k) + v(k) Δt + ½ a Δt²', R2.x + 492, R2.y + 118, { size: 10.2, family: 'mono', color: C.DIM });
  D.text(ctx, 'Yerçekimi çıkarılmazsa hata t² ile büyür.', R2.x + 492, R2.y + 146, { size: 9.6, family: 'mono', color: C.FAINT });
  D.text(ctx, 'χ = atan2(v_E, v_N) kuzeyden saat yönünde; heading ile farkı sürüklenme açısıdır.', R2.x + 22, R2.y + 204, { size: 11, family: 'body', color: 'rgba(220,232,247,.72)' });
  D.text(ctx, 'Dünya dönüşü ve Coriolis terimleri yüksek hızlı uzun uçuşlarda eklenir.', R2.x + 22, R2.y + 226, { size: 10.4, family: 'mono', color: C.FAINT });
}

export function renderCh01(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
