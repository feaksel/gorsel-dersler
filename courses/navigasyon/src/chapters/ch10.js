// Bölüm 10 — EKF, UKF ve Hata Durumlu Kalman (4 sahne)
import * as D from '../engine/draw.js';
import { C, TAU, clamp, lerp, ep, withAlpha, mod, rand, fmt, fmtSigned, tag, panelTitle, gauss, ellipsePx, blockArrow, readoutBox } from './kit.js';
import { ekf2dPredict, ekf2dUpdate, posEllipse } from '../labs/kalman-core.js';

const cloneP = (P) => P.map((r) => r.slice());
const cloneV = (v) => v.slice();

// ---------- Sahne 1: EKF — Doğrusallaştırma ----------
function scene1(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Doğrusal Olmayan Dünyada Kalman: EKF', 'EKF, doğrusal olmayan fonksiyonu çalışma noktasında Taylor açılımıyla doğrusallaştırır: F = ∂f/∂x, H = ∂h/∂x. Aynı Kalman denklemleri Jacobian’larla çalışır.');

  const L = { x: 44, y: 196, w: 780, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'DOĞRUSALLAŞTIRMA: EĞRİYE TEĞET, BELİRSİZLİK YAYILIMI', a);
  // fonksiyon: h(x) = 0.16 x² + 2 (menzil benzeri)
  const gx = L.x + 62, gy = L.y + 64, gw = 520, gh = 360;
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,.2)', lw: 1.2 });
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,.2)', lw: 1.2 });
  const xMin = -4, xMax = 12, yMin = 0, yMax = 24;
  const px = (x) => gx + ((x - xMin) / (xMax - xMin)) * gw;
  const py = (y) => gy + gh - ((y - yMin) / (yMax - yMin)) * gh;
  const fn = (x) => 0.145 * x * x + 2.2;
  const dfn = (x) => 0.29 * x;
  const mu = 7.5 + 2.2 * Math.sin(t * 0.45);
  const sig = 1.25;
  // eğri
  const pts = [];
  for (let i = 0; i <= 140; i++) { const x = xMin + (i / 140) * (xMax - xMin); pts.push([px(x), py(fn(x))]); }
  D.polygon(ctx, pts, { stroke: '#f4f8fd', lw: 2.8, closed: false });
  D.text(ctx, 'h(x)', gx + gw - 8, py(fn(xMax)) - 14, { size: 11, family: 'mono', weight: 600, color: '#f4f8fd' });
  // teğet (EKF doğrusallaştırması)
  const slope = dfn(mu);
  const tanX1 = mu - 3.2, tanX2 = mu + 3.2;
  D.line(ctx, px(tanX1), py(fn(mu) + slope * (tanX1 - mu)), px(tanX2), py(fn(mu) + slope * (tanX2 - mu)), { color: C.AM, lw: 2.6 });
  D.text(ctx, 'EKF teğeti: h(x̂) + H·(x−x̂)', px(tanX2) - 6, py(fn(mu) + slope * (tanX2 - mu)) - 12, { size: 10, family: 'mono', weight: 600, color: C.AM, align: 'right' });
  // önsel Gauss (x ekseninde) ve yayılmış dağılım
  const hScale = 1 / Math.sqrt(TAU * sig * sig) * 88;
  for (let i = 0; i < 70; i++) {
    const z = (rand(i * 3.1 + 1) + rand(i * 5.7 + 2) - 1) * 2.4;
    const x = mu + z * sig;
    const yTrue = fn(x);
    const yLin = fn(mu) + slope * (x - mu);
    if (i < 22) D.circle(ctx, px(x), py(yLinearSafe(yLin)), 2, { fill: withAlpha(C.AM, 0.28) });
    else D.circle(ctx, px(x), py(yTrue), 2.2, { fill: withAlpha(a, 0.55) });
  }
  function yLinearSafe(y) { return y; }
  // belirsizlik bantları: gerçek yayılım vs EKF doğrusal
  const yTrue1 = fn(mu - sig), yTrue2 = fn(mu + sig), yLin1 = fn(mu) - Math.abs(slope) * sig, yLin2 = fn(mu) + Math.abs(slope) * sig;
  D.line(ctx, px(mu), py(fn(mu)) - 126, px(mu), py(fn(mu)), { color: withAlpha(a, 0.8), lw: 1.8 });
  D.glowDot(ctx, px(mu), py(fn(mu)), 5.4, a, 14, 1);
  D.text(ctx, 'x̂', px(mu), py(fn(mu)) - 136, { size: 11.4, family: 'mono', weight: 600, color: a, align: 'center' });
  D.tag(ctx, px(mu) - 150, gy + 34, 'gerçek yayılım (mor noktalar)', { color: a, bg: 'rgba(8,13,24,.86)', border: withAlpha(a, 0.3), size: 9.6, upper: false, padX: 8, padY: 4.5 });
  D.tag(ctx, px(mu) - 150, gy + 60, 'EKF doğrusal yayılımı (sarı)', { color: C.AM, bg: 'rgba(8,13,24,.86)', border: withAlpha(C.AM, 0.3), size: 9.6, upper: false, padX: 8, padY: 4.5 });
  // önsel dağılım eğrisi (x ekseninde dikey)
  const priorPts = [];
  for (let i = 0; i <= 40; i++) { const x = mu - 3.6 * sig + (i / 40) * 7.2 * sig; priorPts.push([gx + 18 + (1 / Math.sqrt(TAU * sig * sig)) * Math.exp(-0.5 * (x - mu) ** 2 / (sig * sig)) * 108, 0]); }
  const priorCurve = priorPts.map(([len], i) => { const x = mu - 3.6 * sig + (i / 40) * 7.2 * sig; return [px(x), py(fn(mu)) - 6 + 0]; });
  // x ekseninde çan eğrisi (basit)
  const bell = [];
  for (let i = 0; i <= 50; i++) { const x = mu - 3.4 * sig + (i / 50) * 6.8 * sig; bell.push([px(x), gy + gh - 6 - (1 / Math.sqrt(TAU * sig * sig)) * Math.exp(-0.5 * (x - mu) ** 2 / (sig * sig)) * 104]); }
  D.polygon(ctx, bell, { stroke: withAlpha(b, 0.75), lw: 1.8, closed: false });
  D.text(ctx, 'önsel p(x)', px(mu), gy + gh - 126, { size: 9.6, family: 'mono', color: b, align: 'center' });
  // çıktı eksenindeki iki Gauss
  const gY1 = fn(mu), sLin = Math.abs(slope) * sig;
  const gY2 = 0.145 * (mu * mu + sig * sig) + 2.2;
  const gY = (muY, sY) => { const arr = []; for (let i = 0; i <= 40; i++) { const y = muY - 3.2 * sY + (i / 40) * 6.4 * sY; arr.push([px(mu) + 20 + (1 / Math.sqrt(TAU * sY * sY)) * Math.exp(-0.5 * (y - muY) ** 2 / (sY * sY)) * 86, py(y)]); } return arr; };
  D.polygon(ctx, gY(gY2, Math.sqrt((0.145 * mu) ** 2 * 2 * sig * sig + 0.145 * 0.145 * 2 * sig ** 4)), { stroke: a, lw: 2.2, closed: false });
  D.polygon(ctx, gY(gY1, sLin), { stroke: C.AM, lw: 1.8, closed: false, dash: [5, 4] });
  D.text(ctx, 'y koordinatı →', gx + gw, gy + gh + 20, { size: 9.6, family: 'mono', color: C.FAINT, align: 'right' });
  D.text(ctx, 'çıktı dağılımı: eğrilik büyükse EKF yanlı (ortalamayı gerçekten kaydırır)', L.x + 24, L.y + 484, { size: 10, family: 'mono', color: C.DIM });

  // Sağ: EKF denklemleri
  const R = { x: 840, y: 196, w: 716, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'EKF DENKLEMLERİ: HER ADIMDA YEREL DOĞRUSALLAŞTIRMA', b);
  const blocks = [
    ['TAHMİN (predict)', ['x̂⁻ = f(x̂, u)', 'F = ∂f/∂x | x̂', 'P⁻ = F P Fᵀ + Q'], a, C.CY],
    ['DÜZELT (update)', ['y = z − h(x̂⁻)', 'H = ∂h/∂x | x̂⁻', 'S = H P⁻ Hᵀ + R', 'K = P⁻ Hᵀ S⁻¹', 'x̂ = x̂⁻ + K y'], b, C.AM],
  ];
  blocks.forEach(([title, eqs, col, col2], i) => {
    const x = R.x + 22 + i * 342, y = R.y + 50, w = 330, h = 216;
    D.panel(ctx, x, y, w, h, { fill: withAlpha(col, 0.05), stroke: withAlpha(col, 0.24), r: 13 });
    D.text(ctx, title, x + 16, y + 26, { size: 9.8, family: 'mono', weight: 600, color: col2, ls: 0.5 });
    eqs.forEach((eq, j) => D.text(ctx, eq, x + 16, y + 56 + j * 28, { size: 13.2, family: 'mono', weight: 600, color: '#eef4fd' }));
  });
  // canlı Jacobian değerleri
  D.panel(ctx, R.x + 22, R.y + 282, R.w - 44, 94, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(b, 0.22), r: 12 });
  D.text(ctx, 'CANLI ÖRNEK: h(x) = 0,145x² + 2,2', R.x + 38, R.y + 306, { size: 9.6, family: 'mono', weight: 600, color: b, ls: 0.5 });
  D.text(ctx, `x̂ = ${fmt(mu, 2)}  →  H = dh/dx = 0,29·x̂ = ${fmt(dfn(mu), 3)}  ·  h(x̂) = ${fmt(fn(mu), 2)}`, R.x + 38, R.y + 336, { size: 12, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, `EKF doğrusal σ_y = |H|·σ_x = ${fmt(Math.abs(slope) * sig, 2)}  ·  gerçek eğri yayılımı daha geniş/yamuk`, R.x + 38, R.y + 360, { size: 10.2, family: 'mono', color: C.DIM });
  // uyarı
  D.panel(ctx, R.x + 22, R.y + 392, R.w - 44, 96, { fill: withAlpha(C.AM, 0.055), stroke: withAlpha(C.AM, 0.22), r: 12 });
  D.text(ctx, 'NE ZAMAN YANILTIR?', R.x + 38, R.y + 416, { size: 9.6, family: 'mono', weight: 600, color: C.AM, ls: 0.5 });
  D.text(ctx, '• Belirsizlik büyükse teğet eğriyi temsil etmez (güçlü eğrilik).', R.x + 38, R.y + 442, { size: 10.2, family: 'body', color: 'rgba(222,234,248,.78)' });
  D.text(ctx, '• Çok modlu / simetrik dağılımlar tek Gauss’a sıkıştırılamaz.', R.x + 38, R.y + 462, { size: 10.2, family: 'body', color: 'rgba(222,234,248,.78)' });
  D.text(ctx, '• Çözüm: daha küçük adım, iterasyonlu EKF (IEKF), UKF veya parçacık filtresi.', R.x + 38, R.y + 482, { size: 10.2, family: 'body', color: 'rgba(222,234,248,.78)' });
}

// ---------- Sahne 2: EKF 2B Konum ----------
const EKF_SIM = (() => {
  const N = 60, DT = 1, q = 0.8, R = [[4, 0], [0, 4]];
  const truth = (tt) => {
    const x = 140 * Math.sin(0.055 * tt) + 35 * Math.sin(0.16 * tt);
    const y = 95 * Math.sin(0.08 * tt + 0.4) + 22 * Math.sin(0.13 * tt - 0.5);
    const vx = 140 * 0.055 * Math.cos(0.055 * tt) + 35 * 0.16 * Math.cos(0.16 * tt);
    const vy = 95 * 0.08 * Math.cos(0.08 * tt + 0.4) + 22 * 0.13 * Math.cos(0.13 * tt - 0.5);
    return [x, y, vx, vy];
  };
  const tr0 = truth(0);
  let x = [tr0[0] + 6, tr0[1] - 5, tr0[2] + 1.2, tr0[3] - 0.8];
  let P = [[25, 0, 0, 0], [0, 25, 0, 0], [0, 0, 4, 0], [0, 0, 0, 4]];
  const steps = [];
  const fixes = [];
  const OUT_A = 24, OUT_B = 36;
  for (let k = 0; k <= N; k++) {
    const tt = k * DT;
    let updated = false, y = null, z = null, xPre = cloneV(x), PPre = cloneP(P), K = null;
    if (k > 0) {
      const pr = ekf2dPredict(x, P, DT, q);
      x = pr.x; P = pr.P; xPre = cloneV(x); PPre = cloneP(P);
      if (!(tt >= OUT_A && tt <= OUT_B)) {
        const tr = truth(tt);
        z = [tr[0] + (rand(k * 3.7 + 1) + rand(k * 5.1 + 2) - 1) * 4.1, tr[1] + (rand(k * 7.3 + 3) + rand(k * 9.1 + 4) - 1) * 4.1];
        const up = ekf2dUpdate(x, P, z, R);
        x = up.x; P = up.P; updated = true; y = up.y; K = up.K;
        fixes.push({ k, z, t: tt });
      }
    }
    steps.push({ t: tt, true: truth(tt), x: cloneV(x), P: cloneP(P), xPre, PPre, updated, y, z, K });
  }
  return { steps, fixes, OUT_A, OUT_B };
})();

function scene2(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('EKF Örneği: 2B Hareket ve GNSS', 'Dört durumlu sabit hızlı model: konum ve hız. Her saniye tahmin elipsi hız yönünde gerilir; GNSS ölçümü yenilik vektörüyle elipsi ölçüme çeker ve küçültür.');

  const L = { x: 44, y: 196, w: 840, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'EKF KONUM TAKİBİ: TAHMİN, GNSS GÜNCELLEMESİ, KESİNTİ', a);
  const mx0 = L.x + 34, my0 = L.y + 66, mw = L.w - 52, mh = 388;
  const scale = 1.42, ox = mx0 + mw / 2, oy = my0 + mh / 2 + 6;
  const px = (x) => ox + x * scale, py = (y) => oy - y * scale;
  ctx.save(); ctx.beginPath(); ctx.rect(mx0, my0, mw, mh); ctx.clip();
  // ızgara
  ctx.strokeStyle = 'rgba(255,255,255,.045)'; ctx.lineWidth = 1;
  for (let x = -250; x <= 250; x += 50) { ctx.beginPath(); ctx.moveTo(px(x), py(-140)); ctx.lineTo(px(x), py(140)); ctx.stroke(); }
  for (let y = -140; y <= 140; y += 50) { ctx.beginPath(); ctx.moveTo(px(-250), py(y)); ctx.lineTo(px(250), py(y)); ctx.stroke(); }
  // kesinti bölgesi
  const seg = [];
  for (let i = EKF_SIM.OUT_A; i <= EKF_SIM.OUT_B; i++) { const s = EKF_SIM.steps[i]; if (s) seg.push([px(s.true[0]), py(s.true[1])]); }
  if (seg.length > 1) D.polygon(ctx, seg, { stroke: withAlpha(C.AM, 0.28), lw: 12, closed: false });
  // gerçek yörünge
  const truePts = EKF_SIM.steps.map((s) => [px(s.true[0]), py(s.true[1])]);
  D.polygon(ctx, truePts, { stroke: 'rgba(232,240,252,.35)', lw: 1.6, closed: false, dash: [5, 6] });
  const k = Math.min(60, Math.floor(mod(t * 0.075, 1) * 60));
  const S = EKF_SIM.steps[k];
  // geçmiş elipsler (her 6 s)
  for (let i = 6; i <= k; i += 6) {
    const sn = EKF_SIM.steps[i]; const e = posEllipse(sn.P);
    ellipsePx(ctx, px(sn.x[0]), py(sn.x[1]), e.a * scale, e.b * scale, -e.angle, { stroke: withAlpha(a, 0.35), fill: withAlpha(a, 0.045), lw: 1 });
  }
  // GNSS noktaları
  EKF_SIM.fixes.filter((f) => f.k <= k).forEach((f) => D.circle(ctx, px(f.z[0]), py(f.z[1]), 2.8, { fill: withAlpha(b, 0.85) }));
  // EKF yolu
  const estPts = EKF_SIM.steps.slice(0, k + 1).map((s) => [px(s.x[0]), py(s.x[1])]);
  if (estPts.length > 1) D.polygon(ctx, estPts, { stroke: a, lw: 2.7, closed: false });
  // son güncelleme yenilik oku
  const lastFix = [...EKF_SIM.fixes].reverse().find((f) => f.k <= k);
  if (lastFix && k - lastFix.k <= 1 && S.updated) {
    const st = EKF_SIM.steps[lastFix.k];
    D.arrow(ctx, px(st.xPre[0]), py(st.xPre[1]), px(st.z[0]), py(st.z[1]), { color: C.GR, lw: 2.4, head: 9 });
  }
  // öngörülen ve güncel elips
  const ePre = posEllipse(S.PPre), ePost = posEllipse(S.P);
  ellipsePx(ctx, px(S.xPre[0]), py(S.xPre[1]), ePre.a * scale, ePre.b * scale, -ePre.angle, { stroke: withAlpha(b, 0.55), lw: 1.3, dash: [4, 4] });
  ellipsePx(ctx, px(S.x[0]), py(S.x[1]), ePost.a * scale, ePost.b * scale, -ePost.angle, { stroke: a, fill: withAlpha(a, 0.18), lw: 2.2 });
  ellipsePx(ctx, px(S.x[0]), py(S.x[1]), ePost.a * 2 * scale, ePost.b * 2 * scale, -ePost.angle, { stroke: withAlpha(a, 0.3), lw: 1.1, dash: [2, 4] });
  D.circle(ctx, px(S.true[0]), py(S.true[1]), 5, { stroke: '#fff', lw: 1.8 });
  D.glowDot(ctx, px(S.x[0]), py(S.x[1]), 4.8, a, 14, 1);
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,.1)'; ctx.lineWidth = 1.2; ctx.strokeRect(mx0, my0, mw, mh);
  // kesinti etiketi
  if (k >= EKF_SIM.OUT_A && k <= EKF_SIM.OUT_B) D.tag(ctx, L.x + L.w - 26, my0 + 22, 'GNSS KESİNTİSİ — yalnız tahmin', { color: '#fde68a', bg: 'rgba(251,191,36,.14)', border: 'rgba(251,191,36,.4)', size: 9.8, align: 'right', upper: false, padX: 9, padY: 5 });
  // efsane
  D.line(ctx, L.x + 450, L.y + 22, L.x + 470, L.y + 22, { color: 'rgba(232,240,252,.5)', lw: 1.6, dash: [4, 4] }); D.text(ctx, 'gerçek', L.x + 476, L.y + 26, { size: 9.4, family: 'mono', color: C.DIM });
  D.line(ctx, L.x + 532, L.y + 22, L.x + 552, L.y + 22, { color: a, lw: 2.6 }); D.text(ctx, 'EKF', L.x + 558, L.y + 26, { size: 9.4, family: 'mono', color: C.DIM });
  D.circle(ctx, L.x + 600, L.y + 22, 2.8, { fill: b }); D.text(ctx, 'GNSS', L.x + 607, L.y + 26, { size: 9.4, family: 'mono', color: C.DIM });
  const errPos = Math.hypot(S.x[0] - S.true[0], S.x[1] - S.true[1]);
  D.text(ctx, `t = ${fmt(S.t, 0)} s   ·   hata = ${fmt(errPos, 2)} m   ·   iz(P) = ${fmt(S.P[0][0] + S.P[1][1] + S.P[2][2] + S.P[3][3], 2)}   ·   ${S.updated ? 'GNSS güncellemesi ✓' : 'tahmin adımı'}`, L.x + 24, L.y + 490, { size: 10.6, family: 'mono', weight: 600, color: '#eef4fd' });

  // Sağ: durum ve matrisler
  const R = { x: 900, y: 196, w: 656, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'DURUM, MATRİSLER VE YENİLİK', b);
  // durum vektörü
  D.panel(ctx, R.x + 22, R.y + 48, R.w - 44, 78, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 12 });
  D.text(ctx, 'x̂ = [ p_x, p_y, v_x, v_y ]ᵀ', R.x + 38, R.y + 74, { size: 11, family: 'mono', weight: 600, color: b });
  const vals = [['p_x', S.x[0], 'm'], ['p_y', S.x[1], 'm'], ['v_x', S.x[2], 'm/s'], ['v_y', S.x[3], 'm/s']];
  vals.forEach(([lb, v, unit], i) => {
    const x = R.x + 36 + i * 146;
    D.text(ctx, lb, x, R.y + 96, { size: 9.2, family: 'mono', color: C.DIM });
    D.text(ctx, `${fmt(v, 1)} ${unit}`, x + 26, R.y + 112, { size: 11.4, family: 'mono', weight: 600, color: '#f4f8fd' });
  });
  // F ve H matrisleri
  const drawMat = (x, y, mat, title, col, cellW = 38, cellH = 24) => {
    D.text(ctx, title, x, y - 10, { size: 9.4, family: 'mono', weight: 600, color: col, ls: 0.4 });
    mat.forEach((row, i) => row.forEach((v, j) => {
      D.panel(ctx, x + j * (cellW + 3), y + i * (cellH + 3), cellW, cellH, { fill: withAlpha(col, Math.abs(v) > 0.001 ? 0.1 : 0.03), stroke: 'rgba(255,255,255,.09)', r: 4 });
      D.text(ctx, Math.abs(v) < 0.001 ? '0' : (Number.isInteger(v) ? String(v) : fmt(v, 2)), x + j * (cellW + 3) + cellW / 2, y + i * (cellH + 3) + 16, { size: 8.8, family: 'mono', weight: 600, color: Math.abs(v) < 0.001 ? C.FAINT : '#eef4fd', align: 'center' });
    }));
  };
  drawMat(R.x + 30, R.y + 160, [[1, 0, 1, 0], [0, 1, 0, 1], [0, 0, 1, 0], [0, 0, 0, 1]], 'F (sabit hız, Δt=1 s)', C.CY, 42, 23);
  drawMat(R.x + 250, R.y + 160, [[1, 0, 0, 0], [0, 1, 0, 0]], 'H (konum ölçümü)', C.AM, 42, 23);
  D.text(ctx, 'Q: süreç gürültüsü (ivme)', R.x + 250, R.y + 244, { size: 9, family: 'mono', color: C.FAINT });
  D.text(ctx, 'R: GNSS kovaryansı (σ²I)', R.x + 250, R.y + 260, { size: 9, family: 'mono', color: C.FAINT });
  // kovaryans elips ölçüleri + yenilik
  D.panel(ctx, R.x + 22, R.y + 286, R.w - 44, 96, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(a, 0.22), r: 12 });
  D.text(ctx, 'KOVARYANS ELİPSİ (1σ)', R.x + 38, R.y + 310, { size: 9.6, family: 'mono', weight: 600, color: a, ls: 0.5 });
  D.text(ctx, `a = ${fmt(ePost.a, 2)} m  ·  b = ${fmt(Math.sqrt(ePost.l2), 2)} m  ·  yön = ${fmt((-ePost.angle * 180) / Math.PI, 0)}°`, R.x + 38, R.y + 334, { size: 11.6, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, `öngörülen P⁻ elipsi: ${fmt(ePre.a, 2)} × ${fmt(Math.sqrt(ePre.l2), 2)} m  ·  ${S.updated && S.y ? `|yenilik| = ${fmt(Math.hypot(S.y[0], S.y[1]), 2)} m` : 'güncelleme yok'}`, R.x + 38, R.y + 358, { size: 10, family: 'mono', color: C.DIM });
  // mini K matrisi
  if (S.K) {
    D.text(ctx, 'K (4×2) — konum ölçümünün hız kestirimine etkisi', R.x + 22, R.y + 408, { size: 9.4, family: 'mono', weight: 600, color: C.AM, ls: 0.4 });
    S.K.forEach((row, i) => row.forEach((v, j) => {
      D.panel(ctx, R.x + 30 + j * 92, R.y + 414 + i * 17, 86, 15, { fill: withAlpha(C.AM, 0.07), stroke: 'rgba(255,255,255,.08)', r: 4 });
      D.text(ctx, fmt(v, 3), R.x + 73 + j * 92, R.y + 425 + i * 17, { size: 8, family: 'mono', weight: 600, color: '#eef4fd', align: 'center' });
    }));
    D.text(ctx, '× [y]', R.x + 230, R.y + 444, { size: 10, family: 'mono', color: C.DIM });
  }
  // açıklama
  D.text(ctx, 'Sabit hız modeli dönüşlerde geride kalır; Q manevrayı ne kadar öngörürse elips o kadar canlıdır.', R.x + 22, R.y + 494, { size: 9.8, family: 'mono', color: C.FAINT });
}

// ---------- Sahne 3: UKF ----------
function scene3(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('UKF: Sigma Noktalarıyla Doğrusallaştırma', 'UKF, Gauss dağılımını 2n+1 sigma noktasıyla temsil eder ve bu noktaları doğrusal olmayan fonksiyondan geçirir. Jacobian gerekmez; eğrilik daha iyi yakalanır.');

  const L = { x: 44, y: 196, w: 780, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'UNSCENTED DÖNÜŞÜM: 5 SİGMA NOKTASI → EĞRİDEN GEÇİŞ', a);
  const gx = L.x + 60, gy = L.y + 64, gw = 500, gh = 350;
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,.2)', lw: 1.2 });
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,.2)', lw: 1.2 });
  const xMin = -4, xMax = 6, yMin = 0, yMax = 10;
  const px = (x) => gx + ((x - xMin) / (xMax - xMin)) * gw;
  const py = (y) => gy + gh - ((y - yMin) / (yMax - yMin)) * gh;
  const fn = (x) => 0.28 * x * x + 0.4 * x + 1.0;
  const mu = 1.1 + 0.3 * Math.sin(t * 0.6);
  const sig = 1.35;
  const pts = [];
  for (let i = 0; i <= 120; i++) { const x = xMin + (i / 120) * (xMax - xMin); pts.push([px(x), py(fn(x))]); }
  D.polygon(ctx, pts, { stroke: '#f4f8fd', lw: 2.8, closed: false });
  D.text(ctx, 'h(x)', gx + gw - 6, py(fn(xMax)) - 12, { size: 11, family: 'mono', weight: 600, color: '#f4f8fd' });
  // UKF sigma noktaları (n=1 → 3; burada 2B görselleştirme için 5 nokta)
  const lam = 1.2;
  const xs = [mu, mu + Math.sqrt(1 + lam) * sig, mu - Math.sqrt(1 + lam) * sig, mu + 0.7 * sig, mu - 0.7 * sig];
  const ws = [lam / (1 + lam), 0.5 / (1 + lam), 0.5 / (1 + lam), 0.12, 0.12];
  // önsel Gauss (x ekseni)
  const bell = [];
  for (let i = 0; i <= 50; i++) { const x = mu - 3.3 * sig + (i / 50) * 6.6 * sig; bell.push([px(x), gy + gh - 4 - (1 / Math.sqrt(TAU * sig * sig)) * Math.exp(-0.5 * (x - mu) ** 2 / (sig * sig)) * 92]); }
  D.polygon(ctx, bell, { stroke: withAlpha(b, 0.7), lw: 1.8, closed: false });
  // noktalar ve yayılım
  const ys = xs.map(fn);
  const muY = ys.reduce((s, v, i) => s + v * ws[i], 0);
  const varY = ys.reduce((s, v, i) => s + ws[i] * (v - muY) ** 2, 0);
  xs.forEach((x, i) => {
    const y = fn(x);
    D.line(ctx, px(x), py(y), px(x), gy + gh, { color: withAlpha(i < 3 ? a : C.AM, 0.24), lw: 1.1, dash: [3, 4] });
    D.glowDot(ctx, px(x), py(y), i === 0 ? 6 : 4.4, i === 0 ? '#fff' : (i < 3 ? a : C.AM), 12, 1);
    D.circle(ctx, px(x), gy + gh - 4, 4, { fill: i === 0 ? '#fff' : (i < 3 ? a : C.AM) });
  });
  // yayılmış ortalama
  D.line(ctx, px(mu) - 10, py(muY), px(mu) + 180, py(muY), { color: C.GR, lw: 1.8, dash: [5, 4] });
  D.glowDot(ctx, px(mu) + 20, py(muY), 4.6, C.GR, 12, 1);
  D.text(ctx, `μ_y = ${fmt(muY, 2)}`, px(mu) + 24, py(muY) - 10, { size: 10.4, family: 'mono', weight: 600, color: C.GR });
  D.text(ctx, `σ_y = ${fmt(Math.sqrt(varY), 2)}`, px(mu) + 24, py(muY) + 18, { size: 10.4, family: 'mono', weight: 600, color: C.GR });
  // EKF doğrusal tahmini karşılaştırma
  const slope = 0.56 * mu + 0.4;
  D.line(ctx, px(mu - 2.6), py(fn(mu) + slope * (mu - 2.6 - mu)), px(mu + 2.6), py(fn(mu) + slope * (mu + 2.6 - mu)), { color: C.AM, lw: 2.2 });
  D.text(ctx, 'EKF teğeti (sarı)', px(mu + 2.6), py(fn(mu) + slope * 2.6) - 10, { size: 9.6, family: 'mono', weight: 600, color: C.AM, align: 'right' });
  D.text(ctx, `n=1 için 2n+1 = 3 sigma noktası (burada ağırlıklı 5 nokta gösterimi)`, L.x + 24, L.y + 444, { size: 10, family: 'mono', color: C.FAINT });
  D.text(ctx, `UKF ortalaması gerçek eğri üzerinden: μ_y = ${fmt(muY, 2)}, σ_y = ${fmt(Math.sqrt(varY), 2)} — teğet doğrusal ${fmt(fn(mu) + slope * 0, 2)}’dan farklı.`, L.x + 24, L.y + 470, { size: 10, family: 'mono', color: C.DIM });
  D.text(ctx, 'Sigma noktaları dağılımın ortalama ve kovaryansını tam korur; f’den geçince 2. mertebe doğruluk.', L.x + 24, L.y + 492, { size: 9.6, family: 'body', color: 'rgba(220,232,247,.62)' });

  // Sağ: ağırlıklar + karşılaştırma
  const R = { x: 840, y: 196, w: 716, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'SIGMA NOKTALARI VE AĞIRLIKLARI', b);
  D.panel(ctx, R.x + 22, R.y + 50, R.w - 44, 122, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(b, 0.22), r: 12 });
  D.text(ctx, 'λ = α²(n + κ) − n   ·   χ₀ = x̂,   χ_i = x̂ ± √((n+λ)P)_i', R.x + 38, R.y + 80, { size: 11.6, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'Wₘ⁰ = λ/(n+λ)   ·   W_c⁰ = λ/(n+λ) + (1−α²+β)   ·   W_i = 1/(2(n+λ))', R.x + 38, R.y + 108, { size: 11, family: 'mono', color: a });
  D.text(ctx, 'Tipik: α = 10⁻³, κ = 0, β = 2 (Gauss için optimal); kare kök Cholesky ile alınır.', R.x + 38, R.y + 136, { size: 9.8, family: 'mono', color: C.DIM });
  D.text(ctx, 'Σ w_i = 1 → ortalama ve kovaryans tam korunur.', R.x + 38, R.y + 158, { size: 9.8, family: 'mono', color: C.FAINT });
  // karşılaştırma tablosu
  const rows = [
    ['ÖZELLİK', 'EKF', 'UKF'],
    ['Türev / Jacobian', 'Gerekli (zahmetli, hataya açık)', 'Gerekmez'],
    ['Doğruluk mertebesi', '1. derece Taylor', '2. derece ort., 3. kov.'],
    ['Hesap maliyeti', 'Düşük (matris çarpımı)', '2n+1 fonksiyon çağrısı'],
    ['Güçlü eğrilik', 'Yanlı olabilir', 'Daha doğru'],
    ['Uygulama', 'GPS/INS, EKF tabanlı ürünler', 'Hassas füzyon, robotik'],
  ];
  const tx = R.x + 26, ty = R.y + 200, cw = [150, 250, 270];
  rows.forEach((row, ri) => {
    let xx = tx;
    row.forEach((cell, ci) => {
      D.text(ctx, cell, xx, ty + ri * 42, { size: ri === 0 ? 9.4 : 10.2, family: 'mono', weight: ri === 0 ? 600 : ci === 0 ? 600 : 500, color: ri === 0 ? [C.DIM, C.AM, a][ci] : ci === 0 ? '#f4f8fd' : 'rgba(222,234,248,.78)' });
      xx += cw[ci];
    });
    if (ri < rows.length - 1) D.line(ctx, tx, ty + ri * 42 + 14, R.x + R.w - 24, ty + ri * 42 + 14, { color: 'rgba(255,255,255,.06)', lw: 1 });
  });
  // not
  D.panel(ctx, R.x + 22, R.y + 434, R.w - 44, 54, { fill: withAlpha(a, 0.06), stroke: withAlpha(a, 0.22), r: 11 });
  D.text(ctx, 'UKF bir “sigma-nokta” filtresidir; kare kök UKF (SR-UKF) sayısal kararlılığı artırır.', R.x + 38, R.y + 466, { size: 10.2, family: 'mono', weight: 600, color: '#eef4fd' });
}

// ---------- Sahne 4: Hata Durumlu Kalman (ESKF) ----------
function scene4(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Hata Durumlu Kalman ve Tutum', 'Nominal durum doğrusal olmayan denklemlerle ilerler; küçük hata terimleri doğrusal Kalman filtresiyle kestirilir. Güncellemeden sonra hata nominele enjekte edilir ve sıfırlanır.');

  const L = { x: 44, y: 196, w: 760, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'NOMİNAL YÖRÜNGE + HATA BULUTU + ENJEKSİYON', a);
  // nominal yörünge ve hata bulutu
  const gx = L.x + 46, gy = L.y + 70, gw = L.w - 92, gh = 250;
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,.14)', lw: 1.2 });
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,.14)', lw: 1.2 });
  const px = (u2) => gx + u2 * gw;
  const py = (v2) => gy + gh - v2 * gh;
  const path = (u2) => 0.2 + 0.55 * u2 + 0.08 * Math.sin(u2 * 7);
  const pathPts = [];
  for (let i = 0; i <= 120; i++) pathPts.push([px(i / 120), py(path(i / 120))]);
  D.polygon(ctx, pathPts, { stroke: '#f4f8fd', lw: 2.8, closed: false });
  // hata bulutu (yörünge boyunca büyüyen, güncellemelerde sıfırlanan) — panel içine kırpılır
  ctx.save();
  ctx.beginPath(); ctx.rect(L.x + 18, L.y + 54, L.w - 36, gh); ctx.clip();
  const updates = [0.3, 0.58, 0.84];
  for (let i = 0; i <= 90; i++) {
    const u2 = i / 90;
    const lastUp = Math.max(0, ...updates.filter((v) => v <= u2), 0);
    const growth = (u2 - lastUp) * 4.0;
    const spread = 0.03 + growth;
    const cx = px(u2), cy = py(path(u2));
    const eA = 10 + spread * 68, eB = 5 + spread * 28;
    if (i % 10 === 0) ellipsePx(ctx, cx, cy, eA, eB, -0.5, { stroke: withAlpha(a, 0.4), fill: withAlpha(a, 0.05), lw: 1.2 });
    for (let k = 0; k < 3; k++) {
      const an = rand(i * 3.1 + k * 5.7) * TAU, rr = rand(i * 7.3 + k * 2.9);
      D.circle(ctx, cx + Math.cos(an) * eA * rr * 0.8, cy + Math.sin(an) * eB * rr * 0.8, 1.8, { fill: withAlpha(a, 0.45) });
    }
  }
  ctx.restore();
  // enjeksiyon anları
  updates.forEach((u2, idx) => {
    const x = px(u2), y = py(path(u2));
    const pulse = 0.6 + 0.4 * Math.sin(t * 3 + idx);
    D.line(ctx, x, gy, x, gy + gh, { color: withAlpha(C.GR, 0.35), lw: 1.3, dash: [4, 5] });
    D.circle(ctx, x, gy + gh + 14, 9, { fill: withAlpha(C.GR, 0.2 * pulse), stroke: C.GR, lw: 1.6 });
    D.text(ctx, '⊕', x, gy + gh + 19, { size: 12, family: 'mono', weight: 600, color: C.GR, align: 'center' });
    D.text(ctx, 'enjekte', x, gy + gh + 38, { size: 8.6, family: 'mono', color: C.GR, align: 'center' });
  });
  const uAnim = mod(t * 0.14, 1);
  D.glowDot(ctx, px(uAnim), py(path(uAnim)), 5.2, '#fff', 12, 1);
  D.tag(ctx, gx + 8, gy + 14, 'nominal yörünge', { color: '#f4f8fd', bg: 'rgba(8,13,24,.9)', border: 'rgba(255,255,255,.22)', size: 9.2, upper: false, padX: 8, padY: 4.5 });
  D.tag(ctx, gx + 150, gy + 14, 'hata bulutu δx: ölçümler arasında büyür, enjeksiyonda sıfırlanır', { color: a, bg: 'rgba(8,13,24,.9)', border: withAlpha(a, 0.3), size: 9.2, upper: false, padX: 8, padY: 4.5 });
  // 15 boyutlu hata durumu
  const dims = [
    ['δp', 3, C.CY, 'konum'],
    ['δv', 3, a, 'hız'],
    ['δθ', 3, C.AM, 'tutum (SO(3))'],
    ['δb_a', 3, C.GR, 'ivme biası'],
    ['δb_g', 3, C.RED, 'jiro biası'],
  ];
  let dx = L.x + 24;
  D.text(ctx, '15 BOYUTLU HATA DURUMU δx', L.x + 24, L.y + 356, { size: 9.6, family: 'mono', weight: 600, color: b, ls: 0.6 });
  dims.forEach(([lb, cnt, col, sub], gi) => {
    const w = cnt * 30 + 42;
    const on = Math.floor(mod(t / 1.4, 5)) === gi;
    D.panel(ctx, dx, L.y + 368, w, 66, { fill: on ? withAlpha(col, 0.13) : 'rgba(255,255,255,.028)', stroke: on ? withAlpha(col, 0.55) : 'rgba(255,255,255,.07)', r: 10 });
    for (let j = 0; j < cnt; j++) D.circle(ctx, dx + 16 + j * 26, L.y + 390, 5, { fill: withAlpha(col, on ? 0.9 : 0.4) });
    D.text(ctx, lb, dx + 12, L.y + 414, { size: 10.4, family: 'mono', weight: 600, color: col });
    D.text(ctx, sub, dx + w - 10, L.y + 414, { size: 8.2, family: 'mono', color: C.FAINT, align: 'right' });
    dx += w + 10;
    if (gi === 2) { /* satır taşmasın diye */ }
  });
  D.text(ctx, 'δx = [δp(3), δv(3), δθ(3), δb_a(3), δb_g(3)]ᵀ  ∈ ℝ¹⁵', L.x + 24, L.y + 468, { size: 11.2, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'Tutum hatası 3 boyutlu dönme vektörüdür; kuaterniyona çarpımsal uygulanır → tekillik yok.', L.x + 24, L.y + 492, { size: 9.8, family: 'mono', color: C.FAINT });

  // Sağ: adımlar
  const R = { x: 820, y: 196, w: 736, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'ESKF DÖNGÜSÜ: NOMİNAL, HATA, GÜNCELLE, ENJEKTE ET', b);
  const steps = [
    ['1 · NOMİNAL İLERLET', 'x̄ ← f(x̄, u)   (kuaterniyon, konum, hız)', C.CY],
    ['2 · HATA KOVARYANSINI TAŞI', 'δx⁻ = F δx + w;  P⁻ = F P Fᵀ + Q', a],
    ['3 · ÖLÇÜMLE GÜNCELLE', 'K = P⁻Hᵀ(HP⁻Hᵀ+R)⁻¹;  δx̂ = K y', C.AM],
    ['4 · ENJEKTE ET: x̄ ← x̄ ⊕ δx̂', 'tutum: q ← q ⊗ exp(δθ̂); konum/hız/bias +=', C.GR],
    ['5 · HATAYI SIFIRLA', 'δx ← 0;  kovaryansı yeniden başlat', C.RED],
  ];
  steps.forEach(([h, s, col], i) => {
    const y = R.y + 52 + i * 72;
    const on = Math.floor(mod(t / 1.3, 5)) === i;
    D.panel(ctx, R.x + 22, y, R.w - 44, 62, { fill: on ? withAlpha(col, 0.13) : 'rgba(255,255,255,.028)', stroke: on ? withAlpha(col, 0.55) : 'rgba(255,255,255,.07)', r: 11, shadow: on });
    D.circle(ctx, R.x + 46, y + 31, 12, { fill: on ? col : 'rgba(255,255,255,.08)' });
    D.text(ctx, String(i + 1), R.x + 46, y + 35, { size: 11, family: 'mono', weight: 600, color: on ? '#081018' : C.DIM, align: 'center' });
    D.text(ctx, h, R.x + 68, y + 26, { size: 11.4, family: 'mono', weight: 600, color: on ? '#f6f9fd' : 'rgba(226,238,252,.78)' });
    D.text(ctx, s, R.x + 68, y + 46, { size: 9.8, family: 'mono', color: on ? col : C.FAINT });
    if (i < 4) D.arrow(ctx, R.x + 46, y + 54, R.x + 46, y + 70, { color: 'rgba(255,255,255,.22)', lw: 1.6, head: 6 });
  });
  D.text(ctx, 'Neden hata durumu? Küçük hatalar doğrusal Kalman için mükemmel; büyük yönelimler nominal durumda kalır.', R.x + 22, R.y + 426, { size: 10.2, family: 'body', color: 'rgba(220,232,247,.72)' });
  D.text(ctx, 'Çarpımsal güncelleme: q_true = q_nominal ⊗ δq, δq ≈ [1, δθ/2] → SO(3) geometrisine saygılı.', R.x + 22, R.y + 452, { size: 10, family: 'mono', color: C.DIM });
  D.text(ctx, 'Modern INS/GNSS yazılımlarının çoğu 15 durumlu ESKF veya faktör grafiği kullanır.', R.x + 22, R.y + 478, { size: 10, family: 'mono', weight: 600, color: a });
}

export function renderCh10(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
