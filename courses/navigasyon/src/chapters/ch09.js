// Bölüm 09 — Kalman Filtresi (5 sahne)
import * as D from '../engine/draw.js';
import { C, TAU, clamp, lerp, ep, withAlpha, mod, rand, fmt, fmtSigned, tag, panelTitle, gauss, ellipsePx, blockArrow, readoutBox } from './kit.js';

// ---------- Sahne 1: Tahmin + Düzeltme Sezgisi ----------
function scene1(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Tahmin + Düzeltme Sezgisi', 'Kalman filtresi sihirli bir formül değil: önce tahmini ilerlet, sonra ölçümle çarp. İki Gauss’un çarpımı her ikisinden de kesin bir sonsal dağılım verir.');

  const L = { x: 44, y: 196, w: 760, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'İKİ GAUSS’UN ÇARPIMI: KAZANÇ = KAYMA AĞIRLIĞI', a);
  const gx = L.x + 50, gy = L.y + 76, gw = L.w - 92, gh = 290, baseY = gy + gh;
  const lo = -28, hi = 32;
  const gpx = (v) => gx + ((v - lo) / (hi - lo)) * gw;
  const zCur = 10 + 0.8 * Math.sin(t * 0.8);
  const P0 = 100, s0 = 10, Rm = 4, sz = 2;
  const K = P0 / (P0 + Rm);
  const muPost = K * zCur, Ppost = (1 - K) * P0;
  const hScale = 232 / (1 / Math.sqrt(TAU * Rm));
  D.line(ctx, gx, baseY, gx + gw, baseY, { color: 'rgba(255,255,255,.28)', lw: 1.4 });
  D.line(ctx, gpx(0), gy, gpx(0), baseY, { color: 'rgba(255,255,255,.13)', lw: 1, dash: [4, 5] });
  // eğriler
  const pts = (mu, sig) => {
    const arr = [];
    for (let i = 0; i <= 160; i++) { const v = lo + (i / 160) * (hi - lo); arr.push([gpx(v), baseY - (1 / Math.sqrt(TAU * sig * sig)) * Math.exp(-0.5 * (v - mu) ** 2 / (sig * sig)) * hScale]); }
    return arr;
  };
  const priorPts = pts(0, s0), likePts = pts(zCur, sz), postPts = pts(muPost, Math.sqrt(Ppost));
  D.polygon(ctx, [...postPts, [gpx(hi), baseY], [gpx(lo), baseY]], { fill: withAlpha(a, 0.14), closed: true });
  D.polygon(ctx, priorPts, { stroke: b, lw: 2.4, closed: false, dash: [6, 5] });
  D.polygon(ctx, likePts, { stroke: C.AM, lw: 2.4, closed: false });
  D.polygon(ctx, postPts, { stroke: a, lw: 3.2, closed: false });
  // yenilik oku
  D.arrow(ctx, gpx(0), baseY - 22, gpx(zCur), baseY - 22, { color: C.GR, lw: 2.4, head: 9 });
  D.text(ctx, `yenilik y = ${fmt(zCur, 1)} m`, (gpx(0) + gpx(zCur)) / 2, baseY - 32, { size: 10.4, family: 'mono', weight: 600, color: C.GR, align: 'center' });
  D.glowDot(ctx, gpx(muPost), baseY - 204 * 0.92, 5, '#fff', 12, 1);
  D.text(ctx, `x̂ = x̂⁻ + K·y = ${fmt(muPost, 2)} m`, gpx(muPost) + 12, baseY - 226, { size: 11.4, family: 'mono', weight: 600, color: '#f6f9fd' });
  D.text(ctx, 'önsel N(0, 10²)', gpx(-25), baseY - 60, { size: 10.6, family: 'mono', weight: 600, color: b });
  D.text(ctx, 'ölçüm N(z, 2²)', gpx(zCur) + 14, baseY - 186, { size: 10.6, family: 'mono', weight: 600, color: C.AM });
  [-20, -10, 0, 10, 20, 30].forEach((v) => D.text(ctx, `${v}`, gpx(v), baseY + 20, { size: 9.4, family: 'mono', color: C.DIM, align: 'center' }));
  D.text(ctx, 'konum (m)', gx + gw, baseY + 38, { size: 9.6, family: 'mono', color: C.FAINT, align: 'right' });
  // kazanç çubuğu
  D.text(ctx, `K = P⁻/(P⁻+R) = ${fmt(K, 4)}`, L.x + 28, L.y + 428, { size: 12.4, family: 'mono', weight: 600, color: a });
  D.roundRect(ctx, L.x + 28, L.y + 440, 350, 14, 7); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
  D.roundRect(ctx, L.x + 28, L.y + 440, 350 * K, 14, 7); ctx.fillStyle = a; ctx.fill();
  D.text(ctx, '0 · modele güven', L.x + 28, L.y + 472, { size: 9.4, family: 'mono', color: C.FAINT });
  D.text(ctx, '1 · ölçüme güven', L.x + 378, L.y + 472, { size: 9.4, family: 'mono', color: C.FAINT, align: 'right' });
  D.text(ctx, `P: 100 → ${fmt(Ppost, 2)} m²  ·  σ: 10 → ${fmt(Math.sqrt(Ppost), 2)} m`, L.x + 406, L.y + 450, { size: 11.4, family: 'mono', weight: 600, color: C.GR });
  D.text(ctx, 'Sonsal, iki eğrinin kesişim bölgesidir; kesinlik artar.', L.x + 406, L.y + 474, { size: 9.8, family: 'mono', color: C.FAINT });

  // Sağ: fotoğraf + döngü
  const R = { x: 820, y: 196, w: 736, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'TAHMİN ET → DÜZELT → TEKRARLA', b);
  D.photoCard(ctx, 'img/history/kalman.webp', R.x + 24, R.y + 50, 250, 190, {
    r: 12, accent: a, stroke: withAlpha(a, 0.35), alignY: 0.35, t, kenBurns: 0.045, badge: 'RUDOLF E. KALMAN', caption: 'G.-M. Greuel · CC BY-SA 2.0 DE', tint: 0.1, shadow: false,
  });
  D.text(ctx, 'Rudolf E. Kalman (1930–2016)', R.x + 290, R.y + 78, { size: 12.4, family: 'mono', weight: 600, color: '#f4f8fd' });
  D.text(ctx, '1960: “A New Approach to Linear Filtering', R.x + 290, R.y + 104, { size: 10.2, family: 'body', color: 'rgba(220,232,247,.72)' });
  D.text(ctx, 'and Prediction Problems” — özyinelemeli', R.x + 290, R.y + 122, { size: 10.2, family: 'body', color: 'rgba(220,232,247,.72)' });
  D.text(ctx, 'tahmin-düzeltme filtresi.', R.x + 290, R.y + 140, { size: 10.2, family: 'body', color: 'rgba(220,232,247,.72)' });
  D.text(ctx, 'Apollo → GPS → otonom araçlar.', R.x + 290, R.y + 170, { size: 10.4, family: 'mono', weight: 600, color: a });
  D.text(ctx, 'Kaynak: Wikimedia Commons', R.x + 290, R.y + 200, { size: 9.2, family: 'mono', color: C.FAINT });
  // döngü diyagramı
  const cx = R.x + 360, cy = R.y + 350, rr = 106;
  ctx.save();
  ctx.strokeStyle = withAlpha(a, 0.28); ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
  ctx.beginPath(); ctx.arc(cx, cy, rr + 26, 0, TAU); ctx.stroke(); ctx.restore();
  // dönen nokta
  const ang = -Math.PI / 2 + mod(t * 0.5, 1) * TAU;
  D.glowDot(ctx, cx + Math.cos(ang) * (rr + 26), cy + Math.sin(ang) * (rr + 26), 4.6, C.AM, 12, 1);
  D.panel(ctx, cx - 128, cy - 76, 120, 64, { fill: withAlpha(b, 0.14), stroke: withAlpha(b, 0.6), r: 12 });
  D.text(ctx, 'TAHMİN', cx - 68, cy - 48, { size: 12, family: 'mono', weight: 600, color: b, align: 'center' });
  D.text(ctx, 'x⁻, P⁻', cx - 68, cy - 28, { size: 10.4, family: 'mono', color: C.DIM, align: 'center' });
  D.panel(ctx, cx + 10, cy - 76, 130, 64, { fill: withAlpha(a, 0.14), stroke: withAlpha(a, 0.6), r: 12 });
  D.text(ctx, 'DÜZELT', cx + 75, cy - 48, { size: 12, family: 'mono', weight: 600, color: a, align: 'center' });
  D.text(ctx, 'x̂, P', cx + 75, cy - 28, { size: 10.4, family: 'mono', color: C.DIM, align: 'center' });
  blockArrow(ctx, cx - 6, cy - 44, cx + 8, cy - 44, { col: '#fff', lw: 2.2, head: 8 });
  blockArrow(ctx, cx + 70, cy + 30, cx - 64, cy + 30, { col: C.AM, lw: 2.2, head: 8, curve: 0.25, label: 'ölçüm z geldiğinde', labelDy: 22, labelSize: 9.6 });
  D.text(ctx, 'öngörü + belirsizliği taşı', cx - 68, cy + 68, { size: 9.4, family: 'mono', color: C.DIM, align: 'center' });
  D.text(ctx, 'yenilikle kovaryansı küçült', cx + 75, cy + 68, { size: 9.4, family: 'mono', color: C.DIM, align: 'center' });
  // sağ kutu
  D.panel(ctx, R.x + 530, R.y + 250, 184, 198, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 12 });
  D.text(ctx, 'ÜÇ İLKE', R.x + 544, R.y + 274, { size: 9.6, family: 'mono', weight: 600, color: a, ls: 0.6 });
  const ils = ['1 · Belirsizliği taşı', '2 · Yenilik = z − x̂⁻', '3 · Kazançla ağırlıkla', '4 · Kovaryansı güncelle', '5 · Tekrarla (özyineleme)'];
  ils.forEach((s, i) => {
    const on = Math.floor(mod(t / 1.4, 5)) === i;
    D.text(ctx, s, R.x + 544, R.y + 302 + i * 28, { size: 9.8, family: 'mono', weight: on ? 600 : 500, color: on ? '#f4f8fd' : 'rgba(210,224,244,.55)' });
  });
  D.text(ctx, 'Geçmişi saklamak gerekmez: her adımda yalnızca x̂ ve P taşınır.', R.x + 22, R.y + 484, { size: 10.4, family: 'body', color: 'rgba(220,232,247,.68)' });
}

// ---------- Sahne 2: Tahmin Adımı ----------
function scene2(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Tahmin Adımı: Belirsizliği Taşımak', 'Tahmin adımı bilgiyi geleceğe taşır: x⁻ = F x + B u ve P⁻ = F P Fᵀ + Q. Hareket belirsizliği taşır, gerer ve süreç gürültüsü ekler.');

  // 1B sabit hızlı model: durum [x, v], dt=1
  const dt = 1, Qa = 0.1;
  const F = [[1, dt], [0, 1]];
  // P taşıma: k adım sonra P_k = F^k P0 (F^k)^T + Q birikimi
  const P0 = [[4, 0], [0, 1]];
  const sim = [];
  let P = P0.map((r) => r.slice());
  for (let k = 0; k <= 6; k++) {
    sim.push({ x: 2 + 2 * k, P: P.map((r) => r.slice()) });
    const FPFt = [
      [P[0][0] + dt * (P[0][1] + P[1][0]) + dt * dt * P[1][1] + Qa, P[0][1] + dt * P[1][1]],
      [P[1][0] + dt * P[1][1], P[1][1] + Qa * 0.2],
    ];
    P = FPFt;
  }

  const L = { x: 44, y: 196, w: 780, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'BELİRSİZLİK YOL BOYUNCA NASIL BÜYÜR? (1B SABİT HIZ)', a);
  const baseY = L.y + 340, x0 = L.x + 60, scaleX = 96;
  D.line(ctx, L.x + 30, baseY, L.x + L.w - 30, baseY, { color: 'rgba(255,255,255,.2)', lw: 1.4 });
  D.text(ctx, 'konum x (m)', L.x + L.w - 34, baseY + 22, { size: 9.6, family: 'mono', color: C.FAINT, align: 'right' });
  // belirsizlik konileri / elipsler
  const cur = Math.floor(mod(t * 0.35, 6.5));
  sim.forEach((st, k) => {
    if (k > 6) return;
    const cx = x0 + k * 102, cy = baseY - 58;
    const sx = Math.sqrt(st.P[0][0]) * 7.5;
    const on = k === cur || k === cur + 1;
    ellipsePx(ctx, cx, cy, sx, 16, 0, { stroke: withAlpha(k <= cur ? a : b, on ? 0.95 : 0.42), fill: withAlpha(k <= cur ? a : b, on ? 0.16 : 0.05), lw: on ? 2.4 : 1.5 });
    D.glowDot(ctx, cx, cy, on ? 5 : 3.4, on ? '#fff' : withAlpha('#fff', 0.5), 10, 1);
    D.text(ctx, `k${k === 0 ? '' : '+' + k}`, cx, baseY + 24, { size: 9.8, family: 'mono', weight: on ? 600 : 500, color: on ? '#f4f8fd' : C.DIM, align: 'center' });
    D.text(ctx, `σ=${fmt(Math.sqrt(st.P[0][0]), 2)}`, cx, cy - 30, { size: 8.8, family: 'mono', color: on ? a : C.FAINT, align: 'center' });
    if (k < 6) {
      const nx = x0 + (k + 1) * 102;
      D.arrow(ctx, cx + sx + 6, cy, nx - Math.sqrt(sim[k + 1].P[0][0]) * 7.5 - 6, cy, { color: withAlpha(C.AM, 0.55), lw: 1.8, head: 7 });
    }
  });
  D.text(ctx, 'F hareketi taşır → elips hız yönünde uzar; +Q her adımda ek belirsizlik katar.', L.x + 24, L.y + 404, { size: 10.6, family: 'mono', color: C.DIM });
  // formül kartı
  D.panel(ctx, L.x + 22, L.y + 424, L.w - 44, 64, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(b, 0.22), r: 12 });
  D.text(ctx, 'x⁻(k) = F · x(k−1) + B · u(k)      P⁻(k) = F · P(k−1) · Fᵀ + Q', L.x + 38, L.y + 452, { size: 13.4, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'Q = 0 olursa model kusursuz sanılır; gerçek manevralar elipsin dışında kalır.', L.x + 38, L.y + 476, { size: 9.8, family: 'mono', color: C.FAINT });

  // Sağ: sayısal taşıma ve F matrisi
  const R = { x: 840, y: 196, w: 716, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'SAYISAL TAŞIMA: F, P VE Q', b);
  D.panel(ctx, R.x + 22, R.y + 50, 320, 130, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(b, 0.2), r: 12 });
  D.text(ctx, 'F (Δt = 1 s)', R.x + 38, R.y + 74, { size: 9.6, family: 'mono', weight: 600, color: b, ls: 0.5 });
  const Fm = [[1, 1], [0, 1]];
  Fm.forEach((row, i) => row.forEach((v, j) => {
    D.panel(ctx, R.x + 42 + j * 96, R.y + 86 + i * 40, 88, 34, { fill: withAlpha(i === 0 && j === 1 ? C.AM : b, 0.08), stroke: withAlpha(i === 0 && j === 1 ? C.AM : b, 0.28), r: 7 });
    D.text(ctx, String(v), R.x + 86 + j * 96, R.y + 108 + i * 40, { size: 13, family: 'mono', weight: 600, color: '#f4f8fd', align: 'center' });
  }));
  D.text(ctx, 'x_k = [konum; hız]', R.x + 252, R.y + 112, { size: 10, family: 'mono', color: C.DIM });
  D.text(ctx, 'Her adım: x += v·Δt', R.x + 252, R.y + 134, { size: 10, family: 'mono', color: C.DIM });
  D.text(ctx, 'x⁻ = [x + v·Δt ; v]', R.x + 252, R.y + 156, { size: 10, family: 'mono', weight: 600, color: '#eef4fd' });
  // P evrimi tablosu
  D.panel(ctx, R.x + 22, R.y + 198, R.w - 44, 190, { fill: 'rgba(255,255,255,.025)', stroke: 'rgba(255,255,255,.07)', r: 12 });
  D.text(ctx, 'KOVARYANS P_k = [[P_xx, P_xv],[P_xv, P_vv]] (m², m²/s, m²/s²)', R.x + 38, R.y + 222, { size: 9.6, family: 'mono', weight: 600, color: a, ls: 0.4 });
  sim.slice(0, 7).forEach((st, k) => {
    const x = R.x + 40 + k * 92;
    const on = k === cur;
    D.panel(ctx, x, R.y + 238, 84, 128, { fill: on ? withAlpha(a, 0.14) : 'rgba(255,255,255,.025)', stroke: on ? withAlpha(a, 0.6) : 'rgba(255,255,255,.06)', r: 9 });
    D.text(ctx, `k=${k}`, x + 42, R.y + 254, { size: 9.4, family: 'mono', weight: 600, color: on ? a : C.DIM, align: 'center' });
    const pxx = st.P[0][0], pxv = st.P[0][1], pvv = st.P[1][1];
    [['σ_x', Math.sqrt(pxx)], ['σ_v', Math.sqrt(pvv)], ['P_xx', pxx]].forEach(([lb, v], j) => {
      D.text(ctx, lb, x + 10, R.y + 278 + j * 20, { size: 8.4, family: 'mono', color: C.FAINT });
      D.text(ctx, fmt(v, 2), x + 74, R.y + 278 + j * 20, { size: 8.6, family: 'mono', weight: 600, color: '#f4f8fd', align: 'right' });
    });
    D.roundRect(ctx, x + 10, R.y + 348, 64, 6, 3); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
    D.roundRect(ctx, x + 10, R.y + 348, 64 * D.clamp(pxx / 60, 0, 1), 6, 3); ctx.fillStyle = a; ctx.fill();
  });
  D.text(ctx, 'Δt² terimi hız belirsizliğini konuma katar: σ_x her adımda hızlanarak büyür.', R.x + 22, R.y + 420, { size: 10.4, family: 'body', color: 'rgba(220,232,247,.7)' });
  D.panel(ctx, R.x + 22, R.y + 436, R.w - 44, 54, { fill: withAlpha(C.AM, 0.06), stroke: withAlpha(C.AM, 0.22), r: 11 });
  D.text(ctx, 'Q, modelin “bilmediğim ivmeler” için ödediği bedeldir: büyük Q → cesur, küçük Q → temkinli filtre.', R.x + 38, R.y + 468, { size: 10.2, family: 'mono', weight: 600, color: '#fde68a' });
}

// ---------- Sahne 3: Düzeltme Adımı ----------
function scene3(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Düzeltme Adımı: Yenilik ve Kazanç', 'Yenilik y = z − H x̂⁻ ölçümün yeni bilgisidir. S = H P⁻ Hᵀ + R, K = P⁻ Hᵀ S⁻¹. Kazanç, tahmin ile ölçüm arasındaki ağırlıktır.');

  // canlı R değişimi: R 1..16 arası
  const Rm = 8.5 - 7 * Math.cos(t * 0.5) * 0.9; // ~1.2..15.8
  const Pp = 4, xp = 0;
  const S = Pp + Rm;
  const K = Pp / S;
  const z = 10 + 0.6 * Math.sin(t * 0.7);
  const y = z - xp;
  const xHat = xp + K * y;
  const Ppost = (1 - K) * Pp;

  const L = { x: 44, y: 196, w: 760, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'YENİLİK VE KAZANÇ: ÖLÇÜM GÜRÜLTÜSÜ R DEĞİŞİRKEN', a);
  const gx = L.x + 54, gy = L.y + 76, gw = L.w - 96, gh = 276, baseY = gy + gh;
  const lo = -16, hi = 20;
  const gpx = (v) => gx + ((v - lo) / (hi - lo)) * gw;
  const maxPeak = 1 / Math.sqrt(TAU * Pp);
  const hScale = 222 / maxPeak;
  const pts = (mu, sig, col, opts = {}) => {
    const arr = [];
    for (let i = 0; i <= 150; i++) { const v = lo + (i / 150) * (hi - lo); arr.push([gpx(v), baseY - (1 / Math.sqrt(TAU * sig * sig)) * Math.exp(-0.5 * (v - mu) ** 2 / (sig * sig)) * hScale]); }
    D.polygon(ctx, arr, { stroke: col, lw: 2.6, closed: false, ...opts });
    return arr;
  };
  D.line(ctx, gx, baseY, gx + gw, baseY, { color: 'rgba(255,255,255,.28)', lw: 1.4 });
  // posterior
  const postArr = pts(xHat, Math.sqrt(Ppost), a, { lw: 3.2 });
  D.polygon(ctx, [...postArr, [gpx(hi), baseY], [gpx(lo), baseY]], { fill: withAlpha(a, 0.13), closed: true });
  pts(xp, Math.sqrt(Pp), b, { dash: [6, 5] });
  pts(z, Math.sqrt(Rm), C.AM);
  D.line(ctx, gpx(xp), baseY, gpx(xp), baseY - 120, { color: withAlpha(b, 0.6), lw: 1.3, dash: [4, 4] });
  D.line(ctx, gpx(z), baseY, gpx(z), baseY - 170, { color: withAlpha(C.AM, 0.65), lw: 1.3, dash: [4, 4] });
  D.line(ctx, gpx(xHat), baseY, gpx(xHat), baseY - 170, { color: withAlpha(a, 0.9), lw: 1.7 });
  D.arrow(ctx, gpx(xp), baseY - 18, gpx(z), baseY - 18, { color: C.GR, lw: 2.4, head: 9 });
  D.text(ctx, `y = z − x̂⁻ = ${fmt(y, 2)} m`, (gpx(xp) + gpx(z)) / 2, baseY - 28, { size: 10.4, family: 'mono', weight: 600, color: C.GR, align: 'center' });
  D.glowDot(ctx, gpx(xHat), baseY - 196, 4.8, '#fff', 12, 1);
  D.text(ctx, `x̂ = ${fmt(xHat, 2)} m`, gpx(xHat) + 12, baseY - 208, { size: 11.4, family: 'mono', weight: 600, color: '#f6f9fd' });
  D.text(ctx, 'önceki tahmin x̂⁻ (P⁻ = 4)', gpx(-14), baseY - 64, { size: 9.8, family: 'mono', weight: 600, color: b });
  D.text(ctx, `ölçüm z (R = ${fmt(Rm, 1)})`, gpx(z) + 10, baseY - 178, { size: 9.8, family: 'mono', weight: 600, color: C.AM });
  D.text(ctx, 'sonsal x̂ (P)', gpx(xHat) - 4, baseY - 224, { size: 9.8, family: 'mono', weight: 600, color: a, align: 'center' });
  [-15, -10, -5, 0, 5, 10, 15, 20].forEach((v) => D.text(ctx, `${v}`, gpx(v), baseY + 20, { size: 9.2, family: 'mono', color: C.DIM, align: 'center' }));
  // K ve S göstergeleri
  D.text(ctx, `K = ${fmt(K, 3)}`, L.x + 28, L.y + 420, { size: 18, family: 'display', weight: 600, color: a });
  D.roundRect(ctx, L.x + 28, L.y + 436, 380, 15, 7.5); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
  D.roundRect(ctx, L.x + 28, L.y + 436, 380 * K, 15, 7.5); ctx.fillStyle = a; ctx.fill();
  D.text(ctx, 'K = P⁻ / (P⁻ + R)', L.x + 28, L.y + 472, { size: 10.4, family: 'mono', color: C.DIM });
  D.text(ctx, `S = P⁻ + R = ${fmt(S, 2)} m²`, L.x + 232, L.y + 472, { size: 10.4, family: 'mono', color: C.DIM });
  D.text(ctx, `P = (1−K)P⁻ = ${fmt(Ppost, 2)} m²`, L.x + 420, L.y + 420, { size: 12, family: 'mono', weight: 600, color: C.GR });
  D.text(ctx, `NIS = y²/S = ${fmt(y * y / S, 2)}`, L.x + 420, L.y + 444, { size: 12, family: 'mono', weight: 600, color: C.AM });
  D.text(ctx, Rm > 8 ? 'R büyük → K küçük → modele güven' : 'R küçük → K büyük → ölçüme güven', L.x + 420, L.y + 474, { size: 10, family: 'mono', weight: 600, color: withAlpha(a, 0.9) });

  // Sağ: beş denklem
  const R = { x: 820, y: 196, w: 736, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'KALMAN DÜZELTME DENKLEMLERİ (BEŞ SATIR)', b);
  const eqs = [
    ['1', 'Yenilik', 'y = z − H x̂⁻', C.GR, `y = ${fmt(y, 2)} m`],
    ['2', 'Yenilik kovaryansı', 'S = H P⁻ Hᵀ + R', C.AM, `S = ${fmt(S, 2)} m²`],
    ['3', 'Kalman kazancı', 'K = P⁻ Hᵀ S⁻¹', a, `K = ${fmt(K, 3)}`],
    ['4', 'Durum güncellemesi', 'x̂ = x̂⁻ + K y', C.CY, `x̂ = ${fmt(xHat, 2)} m`],
    ['5', 'Kovaryans güncellemesi', 'P = (I − K H) P⁻', b, `P = ${fmt(Ppost, 2)} m²`],
  ];
  eqs.forEach(([n, lb, eq, col, val], i) => {
    const y0 = R.y + 54 + i * 70;
    const on = i === 2;
    D.panel(ctx, R.x + 22, y0, R.w - 44, 60, { fill: on ? withAlpha(col, 0.12) : 'rgba(255,255,255,.028)', stroke: on ? withAlpha(col, 0.55) : 'rgba(255,255,255,.07)', r: 11 });
    D.circle(ctx, R.x + 46, y0 + 30, 12, { fill: withAlpha(col, 0.18), stroke: col, lw: 1.4 });
    D.text(ctx, n, R.x + 46, y0 + 34, { size: 10.6, family: 'mono', weight: 600, color: col, align: 'center' });
    D.text(ctx, lb, R.x + 68, y0 + 24, { size: 9.4, family: 'mono', color: C.DIM });
    D.text(ctx, eq, R.x + 68, y0 + 46, { size: 14.5, family: 'mono', weight: 600, color: '#eef4fd' });
    D.text(ctx, val, R.x + R.w - 38, y0 + 38, { size: 12, family: 'mono', weight: 600, color: col, align: 'right' });
  });
  D.text(ctx, 'Sayısal kararlılık için kovaryans Joseph formuyla: P = (I−KH)P⁻(I−KH)ᵀ + K R Kᵀ.', R.x + 22, R.y + 430, { size: 10.2, family: 'mono', color: C.DIM });
  D.text(ctx, 'NIS = yᵀS⁻¹y, tutarlı filtrede beklenen değeri ölçüm boyutuna (burada 1) eşittir.', R.x + 22, R.y + 456, { size: 10.2, family: 'body', color: 'rgba(220,232,247,.68)' });
  D.text(ctx, 'K → 1: neredeyse tamamen ölçüm; K → 0: neredeyse tamamen model.', R.x + 22, R.y + 484, { size: 10.4, family: 'mono', weight: 600, color: a });
}

// ---------- Sahne 4: 1B Örnek ----------
function scene4(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('1B Örnek: Sabit Konum Kestirimi', 'Önsel x̂ = 0, P = 100 m²; ölçüm z = 10 m, R = 4 m². K = 0,9615, x̂ = 9,615 m, P = 3,846 m². Sonraki adımlarda kazanç ve kovaryans kararlı hâle yakınsar.');

  // gerçek simülasyon: Q=0.01, R=4, önsel x=0,P=100, ölçümler
  const Q = 0.01, Rm = 4;
  const zList = [10, 10.8, 9.4, 10.3, 9.7, 10.1, 9.9, 10.05, 9.95, 10.02];
  let x = 0, P = 100;
  const steps = [];
  zList.forEach((z, i) => {
    const xp = x, Pp = P + Q;
    const S = Pp + Rm, K = Pp / S, y = z - xp;
    const xn = xp + K * y, Pn = (1 - K) * Pp;
    steps.push({ k: i + 1, z, xp, Pp, S, K, y, x: xn, P: Pn });
    x = xn; P = Pn;
  });
  // kararlı hâl
  const Pinf = (-Q + Math.sqrt(Q * Q + 4 * Q * Rm)) / 2;
  const Kinf = (Pinf + Q) / (Pinf + Q + Rm);
  const cur = Math.min(10, 1 + Math.floor(mod(t * 0.28, 10)));
  const st = steps[cur - 1];

  const L = { x: 44, y: 196, w: 780, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'ADIM ADIM: x̂, P, K, YENİLİK (Q = 0,01, R = 4)', a);
  // tablo başlıkları
  const cols = [['k', 52], ['z_k', 126], ['x̂⁻', 206], ['P⁻', 282], ['y = z−x̂⁻', 362], ['K', 448], ['x̂_k', 536], ['P_k', 628]];
  cols.forEach(([lb, dx]) => D.text(ctx, lb, L.x + dx, L.y + 66, { size: 9.8, family: 'mono', weight: 600, color: b, align: 'center' }));
  D.line(ctx, L.x + 26, L.y + 78, L.x + L.w - 26, L.y + 78, { color: 'rgba(255,255,255,.12)', lw: 1 });
  steps.forEach((s, i) => {
    const y = L.y + 94 + i * 36;
    const on = i + 1 === cur;
    if (on) { D.roundRect(ctx, L.x + 26, y - 20, L.w - 52, 32, 8); ctx.fillStyle = withAlpha(a, 0.14); ctx.fill(); }
    const vals = [String(s.k), fmt(s.z, 2), fmt(s.xp, 2), fmt(s.Pp, 2), fmtSigned(s.y, 2), fmt(s.K, 3), fmt(s.x, 3), fmt(s.P, 3)];
    vals.forEach((v, j) => D.text(ctx, v, L.x + cols[j][1], y, { size: on ? 12.4 : 10.8, family: 'mono', weight: on ? 600 : 500, color: on ? '#f6f9fd' : 'rgba(220,232,247,.64)', align: 'center' }));
  });
  // formül kutusu
  D.panel(ctx, L.x + 20, L.y + 452, L.w - 40, 42, { fill: withAlpha(C.AM, 0.06), stroke: withAlpha(C.AM, 0.22), r: 10 });
  D.text(ctx, `Adım ${cur}: K = P⁻/(P⁻+R) = ${fmt(st.K, 4)} → x̂ = ${fmt(st.xp, 2)} + ${fmt(st.K, 3)}×${fmt(st.y, 2)} = ${fmt(st.x, 3)} m, P = ${fmt(st.P, 3)} m²`, L.x + 34, L.y + 478, { size: 10.4, family: 'mono', weight: 600, color: '#eef4fd' });

  // Sağ: yakınsama
  const R = { x: 840, y: 196, w: 716, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'KAZANÇ VE KOVARYANSIN YAKINSAMASI', b);
  // K grafiği
  const gx = R.x + 60, gy = R.y + 68, gw = R.w - 100, gh = 140;
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  const kx = (k) => gx + (k / 10) * gw;
  const ky = (v) => gy + gh - (v / 1.05) * gh;
  D.line(ctx, gx, ky(Kinf), gx + gw, ky(Kinf), { color: withAlpha(C.AM, 0.5), lw: 1.3, dash: [4, 4] });
  D.text(ctx, `K∞ = ${fmt(Kinf, 4)}`, gx + gw - 4, ky(Kinf) - 6, { size: 9.8, family: 'mono', weight: 600, color: C.AM, align: 'right' });
  const kPts = steps.map((s) => [kx(s.k), ky(s.K)]);
  if (kPts.length > 1) D.polygon(ctx, kPts, { stroke: a, lw: 2.8, closed: false });
  steps.forEach((s) => { const on = s.k === cur; D.circle(ctx, kx(s.k), ky(s.K), on ? 5 : 2.8, { fill: on ? '#fff' : a }); });
  D.text(ctx, 'K_k', gx - 10, gy + 12, { size: 10.4, family: 'mono', weight: 600, color: a, align: 'right' });
  [1, 5, 10].forEach((k) => D.text(ctx, `k=${k}`, kx(k), gy + gh + 16, { size: 9.2, family: 'mono', color: C.FAINT, align: 'center' }));
  // P grafiği (log ölçek 0.1..120)
  const gy2 = R.y + 258, gh2 = 140;
  D.line(ctx, gx, gy2, gx, gy2 + gh2, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  D.line(ctx, gx, gy2 + gh2, gx + gw, gy2 + gh2, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  const py = (v) => gy2 + gh2 - (D.clamp((Math.log10(Math.max(0.05, v)) + 1) / 3.2, 0, 1)) * gh2;
  D.line(ctx, gx, py(Pinf), gx + gw, py(Pinf), { color: withAlpha(C.AM, 0.5), lw: 1.3, dash: [4, 4] });
  D.text(ctx, `P∞ = ${fmt(Pinf, 4)} m²`, gx + gw - 6, py(Pinf) - 18, { size: 9.8, family: 'mono', weight: 600, color: C.AM, align: 'right' });
  const pPts = [[gx, py(100)], ...steps.map((s) => [kx(s.k), py(s.P)])];
  D.polygon(ctx, pPts, { stroke: C.CY, lw: 2.8, closed: false });
  steps.forEach((s) => { const on = s.k === cur; D.circle(ctx, kx(s.k), py(s.P), on ? 5 : 2.8, { fill: on ? '#fff' : C.CY }); });
  D.text(ctx, 'P_k (log)', gx - 10, gy2 + 12, { size: 10.4, family: 'mono', weight: 600, color: C.CY, align: 'right' });
  D.text(ctx, '100 m²', gx - 10, py(100) + 3, { size: 8.6, family: 'mono', color: C.FAINT, align: 'right' });
  D.text(ctx, '0,1', gx - 10, py(0.1) + 3, { size: 8.6, family: 'mono', color: C.FAINT, align: 'right' });
  D.text(ctx, '1', gx - 10, py(1) + 3, { size: 8.6, family: 'mono', color: C.FAINT, align: 'right' });
  // kapanış formülü
  D.panel(ctx, R.x + 22, R.y + 420, R.w - 44, 72, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(a, 0.22), r: 12 });
  D.text(ctx, 'Kararlı hâl: P² + Q·P − Q·R = 0 → P∞ = (−Q + √(Q²+4QR))/2', R.x + 38, R.y + 446, { size: 11.4, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, `Q=0,01, R=4 → P∞ = ${fmt(Pinf, 4)} m², K∞ = ${fmt(Kinf, 4)}; ilk adımda %96 ölçüme güvenilir, sonra ~%5.`, R.x + 38, R.y + 470, { size: 10, family: 'mono', color: C.DIM });
}

// ---------- Sahne 5: Q ve R Ayarı ----------
function scene5(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Q ve R Ayarı: Filtreye Güven', 'Q modelin kusurunu, R sensörün gürültüsünü temsil eder. Q büyürse kazanç ve takip artar ama gürültü sızar; R büyürse kestirim yumuşar ama geride kalır.');

  // sentetik takip: gerçek x(t) = 20 sin(0.35 t) + 8 sin(0.9 t), ölçüm + gürültü
  const T = 40, dt = 0.1;
  const N = 400;
  const trueX = (tt) => 22 * Math.sin(0.34 * tt) + 9 * Math.sin(0.9 * tt);
  const noise = (i) => (rand(i * 3.7 + 1) + rand(i * 7.1 + 2) + rand(i * 11.3 + 3) - 1.5) * 4.4;
  const runFilter = (Qv, Rv) => {
    let x = 0, P = 9;
    const arr = [];
    for (let i = 0; i <= N; i++) {
      const tt = i * dt;
      const tr = trueX(tt);
      const z = tr + noise(i) * 1.6;
      if (i === 0) { x = z; arr.push({ tt, tr, z, x }); continue; }
      const Pp = P + Qv, S = Pp + Rv, K = Pp / S;
      x = x + K * (z - x); P = (1 - K) * Pp;
      arr.push({ tt, tr, z, x });
    }
    return arr;
  };
  const lowQ = runFilter(0.04, 16);
  const highQ = runFilter(3.5, 16);
  const lowR = runFilter(0.08, 0.8);
  const cur = Math.floor(mod(t * 0.08, 1) * N);

  const L = { x: 44, y: 196, w: 780, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'AYNI VERİ, ÜÇ AYAR: SMOOTH / HIZLI / GÜRÜLTÜLÜ', a);
  const gx = L.x + 54, gy = L.y + 68, gw = L.w - 96, gh = 250;
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,.2)', lw: 1.2 });
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,.2)', lw: 1.2 });
  const px = (i) => gx + (i / N) * gw;
  const py = (v) => gy + gh / 2 - (D.clamp(v, -42, 42) / 42) * (gh / 2);
  // ölçümler
  for (let i = 0; i <= cur; i += 3) D.circle(ctx, px(i), py(lowQ[i].z), 1.5, { fill: withAlpha(C.AM, 0.35) });
  const line = (arr, col, lw, dash = null) => {
    const pts = [];
    for (let i = 0; i <= cur; i += 2) pts.push([px(i), py(arr[i].x)]);
    if (pts.length > 1) D.polygon(ctx, pts, { stroke: col, lw, closed: false, dash });
  };
  // gerçek
  const tPts = [];
  for (let i = 0; i <= cur; i += 2) tPts.push([px(i), py(lowQ[i].tr)]);
  if (tPts.length > 1) D.polygon(ctx, tPts, { stroke: 'rgba(244,248,253,.65)', lw: 1.8, closed: false, dash: [5, 5] });
  line(lowQ, C.CY, 2.2);
  line(highQ, a, 2.2);
  line(lowR, C.RED, 1.6);
  D.line(ctx, px(cur), gy, px(cur), gy + gh, { color: 'rgba(255,255,255,.16)', lw: 1 });
  D.text(ctx, 'gerçek (kesik beyaz) · ölçümler (sarı nokta)', gx + 4, gy + 16, { size: 9.6, family: 'mono', color: C.DIM });
  // efsane
  const leg = [['küçük Q · büyük R → yumuşak, geride', C.CY], ['büyük Q → hızlı, gürültülü', a], ['küçük R → ölçümü kovalar, zıplar', C.RED]];
  leg.forEach(([lb, col], i) => {
    const y = L.y + 360 + i * 26;
    D.line(ctx, L.x + 28, y - 4, L.x + 52, y - 4, { color: col, lw: 2.6 });
    D.text(ctx, lb, L.x + 60, y, { size: 10.4, family: 'mono', weight: 600, color: 'rgba(226,238,252,.8)' });
  });
  D.panel(ctx, L.x + 22, L.y + 442, L.w - 44, 48, { fill: withAlpha(b, 0.06), stroke: withAlpha(b, 0.2), r: 11 });
  D.text(ctx, 'Q↑ → P↑ → K↑ (ölçüme koşar)    ·    R↑ → S↑ → K↓ (modele sarılır)', L.x + 38, L.y + 471, { size: 11.4, family: 'mono', weight: 600, color: '#eef4fd' });

  // Sağ: ayar rehberi + NIS
  const R = { x: 840, y: 196, w: 716, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'AYAR TEZGÂHI: YENİLİK İSTATİSTİKLERİ', b);
  // NIS göstergesi
  D.panel(ctx, R.x + 22, R.y + 50, 330, 156, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 13 });
  D.text(ctx, 'NIS ORTALAMASI (BEKLENEN = 1)', R.x + 38, R.y + 74, { size: 9.6, family: 'mono', weight: 600, color: b, ls: 0.5 });
  const nisCases = [['Q çok küçük / R çok küçük', 3.2, C.RED], ['Tutarlı ayar', 1.0, C.GR], ['Q çok büyük / R çok büyük', 0.25, C.AM]];
  nisCases.forEach(([lb, v, col], i) => {
    const y = R.y + 94 + i * 34;
    D.text(ctx, lb, R.x + 38, y + 12, { size: 9.4, family: 'mono', color: C.DIM });
    D.roundRect(ctx, R.x + 38, y + 20, 230, 8, 4); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
    D.roundRect(ctx, R.x + 38, y + 20, 230 * D.clamp(v / 3.4, 0.03, 1), 8, 4); ctx.fillStyle = col; ctx.fill();
    D.text(ctx, fmt(v, 2), R.x + 300, y + 28, { size: 11, family: 'mono', weight: 600, color: col, align: 'right' });
  });
  // NIS kabul bandı
  D.text(ctx, 'Tek adım (m=1) %95 kabul: [0,001 ; 5,02]', R.x + 38, R.y + 190, { size: 9.2, family: 'mono', color: C.FAINT });
  // Q/R denge kartı
  D.panel(ctx, R.x + 366, R.y + 50, R.w - 390, 156, { fill: withAlpha(a, 0.05), stroke: withAlpha(a, 0.22), r: 13 });
  D.text(ctx, 'Q VE R NEREDEN GELİR?', R.x + 382, R.y + 74, { size: 9.6, family: 'mono', weight: 600, color: a, ls: 0.5 });
  const src = ['R: durgun veride ölçülen sensör varyansı', 'Q: manevra/ivme değişimlerinin gücü (PSD)', 'Birimleri tutarlı tut: m², (m/s)², rad²', 'Q=0 veya R=0 verme: filtre ya kör ya deli'];
  src.forEach((s, i) => {
    const y = R.y + 100 + i * 24;
    D.circle(ctx, R.x + 386, y - 4, 2.8, { fill: a });
    D.text(ctx, s, R.x + 398, y, { size: 9.6, family: 'mono', color: 'rgba(222,234,248,.76)' });
  });
  // 1B kapanış sayıları
  D.panel(ctx, R.x + 22, R.y + 224, R.w - 44, 144, { fill: 'rgba(255,255,255,.025)', stroke: 'rgba(255,255,255,.07)', r: 13 });
  D.text(ctx, '1B SABİT KONUM: KARARLI HÂL ÇÖZÜMÜ', R.x + 38, R.y + 248, { size: 9.6, family: 'mono', weight: 600, color: C.CY, ls: 0.5 });
  D.text(ctx, 'P∞ = (−Q + √(Q² + 4QR))/2    ·    K∞ = (P∞+Q)/(P∞+Q+R)', R.x + 38, R.y + 278, { size: 11.6, family: 'mono', weight: 600, color: '#eef4fd' });
  const rows = [['Q=0,01, R=4 (dengeli)', 'P∞=0,1951', 'K∞=0,0488', C.GR], ['Q=0,20, R=4 (Q büyük)', 'P∞=0,800', 'K∞=0,200', C.AM], ['Q=0,01, R=16 (R büyük)', 'P∞=0,395', 'K∞=0,0247', C.CY]];
  rows.forEach(([a1, a2, a3, col], i) => {
    const y = R.y + 306 + i * 22;
    D.text(ctx, a1, R.x + 38, y, { size: 9.8, family: 'mono', color: C.DIM });
    D.text(ctx, a2, R.x + 300, y, { size: 9.8, family: 'mono', weight: 600, color: col });
    D.text(ctx, a3, R.x + 470, y, { size: 9.8, family: 'mono', weight: 600, color: col });
  });
  D.text(ctx, 'Laboratuvar 04 (1B Kalman & Ayar Tezgâhı) bu denklemleri canlı çalıştırır.', R.x + 22, R.y + 398, { size: 10, family: 'mono', color: C.FAINT });
  // pratik 3 adım
  const tips = ['1 · R’yi ölç, tahmin etme', '2 · Q’yu manevrayla eşle', '3 · Yenilik/NIS ile doğrula'];
  tips.forEach((s, i) => {
    const x = R.x + 22 + i * 226, y = R.y + 418;
    D.panel(ctx, x, y, 216, 48, { fill: withAlpha([C.CY, a, C.GR][i], 0.06), stroke: withAlpha([C.CY, a, C.GR][i], 0.24), r: 10 });
    D.text(ctx, s, x + 108, y + 29, { size: 9.8, family: 'mono', weight: 600, color: [C.CY, a, C.GR][i], align: 'center' });
  });
  D.text(ctx, 'Tutarlılık testi: filtre özgüveninin haklı olup olmadığını ölçer, doğruluğu değil.', R.x + 22, R.y + 492, { size: 9.6, family: 'body', color: 'rgba(220,232,247,.64)' });
}

export function renderCh09(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
