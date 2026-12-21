// Bölüm 05 — Yönelim ve Dead Reckoning (4 sahne)
import * as D from '../engine/draw.js';
import { C, TAU, clamp, lerp, ep, ease, withAlpha, mod, rand, fmt, fmtSigned, tag, panelTitle, blockArrow, readoutBox, compassRose } from './kit.js';

const D2R = Math.PI / 180;

// ---------- Sahne 1: Tutum Entegrasyonu ----------
function scene1(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Tutum Entegrasyonu: Jiroskoptan Yönelime', 'Jiroskopun ölçtüğü açısal hız kuaterniyon türevine girer: q̇ = ½ q ⊗ [0, ω]. Norm korunur ve tutum tekillik olmadan ilerler.');

  const L = { x: 44, y: 196, w: 700, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'GÖVDE EKSENLERİ: GERÇEK VE ENTEGRE TUTUM', a);
  const cx = L.x + 300, cy = L.y + 258;
  // dünya referansı (sabit çerçeve)
  D.line(ctx, cx - 190, cy, cx + 190, cy, { color: 'rgba(255,255,255,.14)', lw: 1.2, dash: [5, 6] });
  D.line(ctx, cx, cy - 176, cx, cy + 176, { color: 'rgba(255,255,255,.14)', lw: 1.2, dash: [5, 6] });
  D.text(ctx, 'K', cx, cy - 190, { size: 11, family: 'mono', weight: 600, color: 'rgba(226,238,252,.55)', align: 'center' });
  D.text(ctx, 'D', cx + 204, cy + 4, { size: 11, family: 'mono', weight: 600, color: 'rgba(226,238,252,.55)' });
  // hareketli tutum: roll, pitch, yaw zamanla
  const yaw = 40 + 50 * Math.sin(t * 0.55);
  const pitch = 24 * Math.sin(t * 0.8 + 0.5);
  const roll = 30 * Math.sin(t * 1.05);
  // drift: entegre biraz kayar
  const drift = 4 + 2.5 * Math.sin(t * 0.4);
  const drawBody = (yawD, pitchD, rollD, col, lw, fill = null) => {
    const y = yawD * D2R, p = pitchD * D2R, r = rollD * D2R;
    const Rz = [[Math.cos(y), -Math.sin(y), 0], [Math.sin(y), Math.cos(y), 0], [0, 0, 1]];
    const Ry = [[Math.cos(p), 0, Math.sin(p)], [0, 1, 0], [-Math.sin(p), 0, Math.cos(p)]];
    const Rx = [[1, 0, 0], [0, Math.cos(r), -Math.sin(r)], [0, Math.sin(r), Math.cos(r)]];
    const mul = (A, B) => A.map((row) => [0, 1, 2].map((j) => row[0] * B[0][j] + row[1] * B[1][j] + row[2] * B[2][j]));
    const R = mul(mul(Rz, Ry), Rx);
    // ekranda K sağ? K yukarı (x_n kuzey → ekran yukarı), E sağ (y_n doğu), D aşağı (z_n ekran aşağı)
    const proj = (v) => [cx + v[1] * 150, cy - v[0] * 150 + v[2] * 70];
    const axes = [[R[0][0], R[1][0], R[2][0]], [R[0][1], R[1][1], R[2][1]], [R[0][2], R[1][2], R[2][2]]];
    const [ox, oy] = proj([0, 0, 0]);
    axes.forEach((ax, i) => {
      const [ex, ey] = proj(ax);
      D.line(ctx, ox, oy, ex, ey, { color: col, lw, alpha: 0.95 });
      D.circle(ctx, ex, ey, 5, { fill: col });
      if (fill === null) D.text(ctx, ['x_b', 'y_b', 'z_b'][i], ex + 9, ey - 8, { size: 10.4, family: 'mono', weight: 600, color: col });
    });
    // gövde düzlemi (x-y)
    const corners = [[1, 0, 0], [0, 1, 0], [-1, 0, 0], [0, -1, 0]].map((v) => proj([R[0][0] * v[0] + R[0][1] * v[1], R[1][0] * v[0] + R[1][1] * v[1], R[2][0] * v[0] + R[2][1] * v[1]]));
    D.polygon(ctx, corners, { stroke: withAlpha(col, 0.35), lw: 1.3, closed: true, fill: fill ? withAlpha(col, 0.06) : null });
  };
  drawBody(yaw + drift, pitch - 2, roll + 3, C.AM, 1.8); // entegre (kayan)
  drawBody(yaw, pitch, roll, a, 2.8);                    // gerçek
  D.circle(ctx, cx, cy, 6, { fill: '#0a1322', stroke: '#fff', lw: 1.6 });
  // efsane
  D.line(ctx, L.x + 26, L.y + 444, L.x + 50, L.y + 444, { color: a, lw: 2.8 });
  D.text(ctx, 'gerçek tutum', L.x + 58, L.y + 448, { size: 10.6, family: 'mono', color: 'rgba(232,242,253,.8)' });
  D.line(ctx, L.x + 190, L.y + 444, L.x + 214, L.y + 444, { color: C.AM, lw: 1.8, dash: [5, 4] });
  D.text(ctx, `entegre (sürüklenme +${fmt(drift, 1)}°)`, L.x + 222, L.y + 448, { size: 10.6, family: 'mono', color: C.AM });
  D.text(ctx, 'Sayısal entegrasyonda her adımda kuaterniyon birim uzunluğa normalize edilir (‖q‖ = 1);', L.x + 24, L.y + 476, { size: 10.4, family: 'mono', color: C.FAINT });
  D.text(ctx, 'yuvarlama hataları aksi hâlde normu kaydırır ve dönüş matrisi bozulur.', L.x + 24, L.y + 494, { size: 10.4, family: 'mono', color: C.FAINT });

  // Sağ: akış ve kuaterniyon
  const R = { x: 760, y: 196, w: 796, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'ENTEGRASYON DÖNGÜSÜ VE KUATERNİYON', b);
  const steps = [
    { t: 'ω_b', s: 'jiroskop (rad/s)', c: C.CY },
    { t: 'q̇ = ½ q⊗ω', s: 'kuaterniyon türevi', c: a },
    { t: 'q ← normalize', s: '‖q‖ = 1', c: C.GR },
    { t: 'R_bn', s: 'dönüş matrisi', c: C.AM },
  ];
  steps.forEach((st, i) => {
    const x = R.x + 24 + i * 192, y = R.y + 58;
    const on = Math.floor(mod(t / 1.2, 4)) === i;
    D.panel(ctx, x, y, 176, 78, { fill: on ? withAlpha(st.c, 0.14) : 'rgba(255,255,255,.03)', stroke: on ? withAlpha(st.c, 0.6) : 'rgba(255,255,255,.075)', r: 12, shadow: on });
    D.text(ctx, st.t, x + 88, y + 32, { size: 14.5, family: 'mono', weight: 600, color: on ? '#f6f9fd' : st.c, align: 'center' });
    D.text(ctx, st.s, x + 88, y + 56, { size: 9.8, family: 'mono', color: C.DIM, align: 'center' });
    if (i < 3) D.arrow(ctx, x + 178, y + 39, x + 190, y + 39, { color: 'rgba(255,255,255,.3)', lw: 1.6, head: 7 });
  });
  // q bileşenleri
  const half = 0.55 + 0.25 * Math.sin(t * 0.7);
  const ax = 0.5 * Math.sin(t * 0.45), ay = 0.5, az = 0.35 * Math.cos(t * 0.5);
  const an = Math.hypot(ax, ay, az);
  const q = [Math.cos(half), Math.sin(half) * ax / an, Math.sin(half) * ay / an, Math.sin(half) * az / an];
  const qx = R.x + 26, qy = R.y + 162;
  D.panel(ctx, qx, qy, 374, 190, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 13 });
  D.text(ctx, 'KUATERNİYON BİLEŞENLERİ', qx + 16, qy + 24, { size: 9.8, family: 'mono', weight: 600, color: a, ls: 0.6 });
  [['q_w', q[0], C.CY], ['q_x', q[1], a], ['q_y', q[2], C.GR], ['q_z', q[3], C.AM]].forEach(([lb, v, col], i) => {
    const y = qy + 46 + i * 33;
    D.text(ctx, lb, qx + 18, y + 12, { size: 11, family: 'mono', weight: 600, color: col });
    D.roundRect(ctx, qx + 58, y + 2, 148, 11, 5.5); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
    D.roundRect(ctx, qx + 58, y + 2, 148 * ((v + 1) / 2), 11, 5.5); ctx.fillStyle = col; ctx.fill();
    D.text(ctx, fmtSigned(v, 3), qx + 282, y + 13, { size: 10.6, family: 'mono', weight: 600, color: '#f4f8fd', align: 'right' });
    D.text(ctx, fmtSigned(v, 2), qx + 350, y + 13, { size: 9.6, family: 'mono', color: C.FAINT, align: 'right' });
  });
  D.text(ctx, `‖q‖ = ${fmt(Math.hypot(...q), 4)}`, qx + 18, qy + 180, { size: 11, family: 'mono', weight: 600, color: C.GR });
  // sağ: formül ve DCM
  D.panel(ctx, R.x + 416, R.y + 162, R.w - 440, 190, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(b, 0.2), r: 13 });
  D.text(ctx, 'SÜREKLİ ZAMAN', R.x + 432, R.y + 186, { size: 9.4, family: 'mono', weight: 600, color: b, ls: 0.6 });
  D.text(ctx, 'dR/dt = R · [ω]×', R.x + 432, R.y + 216, { size: 17, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'dq/dt = ½ · q ⊗ [0, ω]', R.x + 432, R.y + 248, { size: 17, family: 'mono', weight: 600, color: a });
  D.text(ctx, 'Ayrık adım (Δt):', R.x + 432, R.y + 280, { size: 10, family: 'mono', color: C.DIM });
  D.text(ctx, 'q(k+1) = q(k) ⊗ exp(½ ω Δt)', R.x + 432, R.y + 302, { size: 11.4, family: 'mono', weight: 600, color: C.CY });
  D.text(ctx, 'Yüksek dönüşte alt adımlar (substep) kullan.', R.x + 432, R.y + 330, { size: 9.4, family: 'mono', color: C.FAINT });
  // alt şerit
  D.panel(ctx, R.x + 22, R.y + 366, R.w - 44, 118, { fill: withAlpha(a, 0.05), stroke: withAlpha(a, 0.2), r: 13 });
  D.text(ctx, 'NED GÖVDE→NAV DÖNÜŞÜ (Z-Y-X)', R.x + 38, R.y + 390, { size: 9.6, family: 'mono', weight: 600, color: a, ls: 0.6 });
  D.text(ctx, 'R_bn = R_z(ψ) · R_y(θ) · R_x(φ)', R.x + 38, R.y + 420, { size: 15, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'x_b = [cosθ cosψ, cosθ sinψ, −sinθ]ᵀ  →  pozitif pitch burun yukarı', R.x + 38, R.y + 448, { size: 10.4, family: 'mono', color: C.DIM });
  D.text(ctx, 'x_b, y_b, z_b sütunları gövde eksenlerinin NED’deki birim vektörleridir.', R.x + 38, R.y + 468, { size: 10, family: 'body', color: 'rgba(220,232,247,.62)' });
}

// ---------- Sahne 2: Dead Reckoning ----------
function scene2(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Dead Reckoning: Ölü Hesap', 'Bilinen bir noktadan ivmeyi iki kez entegre etmek konumu verir. Ama küçük bir bias konum hatasını zamanın karesiyle büyütür: 60 saniyede 18 metre, bir saatte 64,8 kilometre.');

  const L = { x: 44, y: 196, w: 760, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'ÖLÜ HESAP: GERÇEK YOL VE SÜRÜKLENEN KESTİRİM', a);
  const ox = L.x + 110, oy = L.y + 400;
  const sc = 3.0; // m → px (60 s'de ~18 m sapma)
  const gx = ox, gy = oy;
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.05)'; ctx.lineWidth = 1;
  for (let i = 0; i <= 16; i++) { ctx.beginPath(); ctx.moveTo(ox + i * 42, L.y + 66); ctx.lineTo(ox + i * 42, oy + 70); ctx.stroke(); }
  for (let i = 0; i <= 7; i++) { ctx.beginPath(); ctx.moveTo(ox - 30, oy - i * 46); ctx.lineTo(ox + 660, oy - i * 46); ctx.stroke(); }
  ctx.restore();
  // gerçek rota (kuzeydoğuya kıvrılan)
  const truePt = (s) => [ox + s * 560, oy - s * 240 - 60 * Math.sin(s * Math.PI)];
  const truePts = [];
  for (let i = 0; i <= 60; i++) truePts.push(truePt(i / 60));
  D.polygon(ctx, truePts, { stroke: withAlpha('#dbe8ff', 0.55), lw: 2.4, closed: false });
  // ölü hesap yolu: gerçek + bias kaynaklı sapma (sağa doğru eğrilir)
  const sCursor = mod(t * 0.05, 1);
  const biasA = 0.01; // m/s²
  const drPt = (s) => {
    const tt = s * 60;
    const [tx, ty] = truePt(s);
    const err = 0.5 * biasA * tt * tt * sc * 0.55;
    return [tx + err * 0.55 * s, ty + err * 0.5];
  };
  const drPts = [];
  for (let i = 0; i <= Math.floor(sCursor * 60); i++) drPts.push(drPt(i / 60));
  if (drPts.length > 1) D.polygon(ctx, drPts, { stroke: a, lw: 2.8, closed: false });
  // kestirim belirsizlik elipsi
  const cur = drPt(sCursor);
  const tcur = sCursor * 60;
  const errM = 0.5 * biasA * tcur * tcur;
  ctx.save();
  ctx.beginPath(); ctx.ellipse(cur[0] + 10, cur[1] + 4, 20 + tcur * 0.65, 14 + tcur * 0.36, 0.6, 0, TAU);
  ctx.fillStyle = withAlpha(a, 0.14); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.75); ctx.lineWidth = 1.8; ctx.stroke(); ctx.restore();
  const [tx, ty] = truePt(sCursor);
  D.glowDot(ctx, tx, ty, 5, b, 12, 1);
  D.glowDot(ctx, cur[0], cur[1], 5, a, 12, 1);
  D.line(ctx, tx, ty, cur[0], cur[1], { color: C.AM, lw: 1.6, dash: [4, 4] });
  D.text(ctx, `gerçek`, tx + 10, ty - 10, { size: 10.4, family: 'mono', weight: 600, color: b });
  D.text(ctx, `DR kestirimi`, cur[0] + 12, cur[1] + 14, { size: 10.4, family: 'mono', weight: 600, color: a });
  D.text(ctx, `t = ${fmt(tcur, 0)} s  ·  sapma ≈ ${fmt(errM, 2)} m`, L.x + 24, L.y + 444, { size: 13, family: 'mono', weight: 600, color: '#f6f9fd' });
  D.text(ctx, 'a_meas → (−g) → a_net → ∫dt → v → ∫dt → p : zincirde bias kalıcı hata üretir', L.x + 24, L.y + 470, { size: 10.2, family: 'mono', color: C.DIM });
  D.text(ctx, 'grafik: 60 s’lik koşu, ivme biası 0,01 m/s² (≈1 mg)', L.x + 24, L.y + 490, { size: 9.6, family: 'mono', color: C.FAINT });

  // Sağ: hata büyümesi ve entegrasyon zinciri
  const R = { x: 820, y: 196, w: 736, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'HATA BÜYÜMESİ: t² VE t³ TEHLİKESİ', b);
  // zincir
  const chain = [['İvmeölçer', 'f_b (m/s²)', C.CY], ['− yerçekimi', 'a = R f + g', C.GR], ['∫ dt', 'hız v', C.AM], ['∫ dt', 'konum p', a]];
  chain.forEach(([t1, t2, col], i) => {
    const x = R.x + 22 + i * 176, y = R.y + 52;
    D.panel(ctx, x, y, 160, 68, { fill: withAlpha(col, 0.06), stroke: withAlpha(col, 0.25), r: 11 });
    D.text(ctx, t1, x + 80, y + 26, { size: 11, family: 'mono', weight: 600, color: col, align: 'center' });
    D.text(ctx, t2, x + 80, y + 46, { size: 10, family: 'mono', color: C.DIM, align: 'center' });
    if (i < 3) D.arrow(ctx, x + 162, y + 34, x + 174, y + 34, { color: 'rgba(255,255,255,.3)', lw: 1.5, head: 6 });
  });
  // grafik
  const gx2 = R.x + 70, gy2 = R.y + 158, gw2 = R.w - 104, gh2 = 220;
  D.line(ctx, gx2, gy2, gx2, gy2 + gh2, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  D.line(ctx, gx2, gy2 + gh2, gx2 + gw2, gy2 + gh2, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  const px = (m) => gx2 + (m / 60) * gw2;
  const py = (err) => gy2 + gh2 - D.clamp(err / 70, 0, 1) * gh2;
  const fAccel = (m) => { const s = m * 60; return 0.5 * 0.01 * s * s; };
  const fGyro = (m) => { const s = m * 60; const bRad = 1 / 3600 * D2R; return 9.80665 * bRad * Math.pow(s, 3) / 6; };
  [[fAccel, C.AM, 'ivme biası 0,01 m/s² (∝ t²)'], [fGyro, a, 'gyro biası 1 °/h → tilt (∝ t³)']].forEach(([fn, col, lb]) => {
    const pts = [];
    for (let m = 0; m <= 60; m += 1) { const v = fn(m); if (v > 72) break; pts.push([px(m), py(v)]); }
    if (pts.length > 1) D.polygon(ctx, pts, { stroke: col, lw: 2.8, closed: false });
    D.glowDot(ctx, px(Math.min(60, Math.pow(70 / (fn === fAccel ? 0.5 * 0.01 * 3600 : 9.80665 * (1 / 3600 * D2R) / 6), 1 / (fn === fAccel ? 2 : 3)))), py(70), 3.6, col, 10, 0.9);
  });
  [0, 15, 30, 45, 60].forEach((m) => D.text(ctx, `${m} dk`, px(m), gy2 + gh2 + 18, { size: 9.4, family: 'mono', color: C.DIM, align: 'center' }));
  [0, 20, 40, 60].forEach((v) => D.text(ctx, `${v} m`, gx2 - 10, py(v) + 3, { size: 9.4, family: 'mono', color: C.DIM, align: 'right' }));
  D.line(ctx, gx2 + 18, gy2 + 14, gx2 + 38, gy2 + 14, { color: C.AM, lw: 2.6 });
  D.text(ctx, '0,01 m/s² ivme biası: 60 s’de 18 m', gx2 + 44, gy2 + 18, { size: 10, family: 'mono', weight: 600, color: C.AM });
  D.line(ctx, gx2 + 18, gy2 + 36, gx2 + 38, gy2 + 36, { color: a, lw: 2.6 });
  D.text(ctx, '1 °/h gyro biası: 1 saatte >60 m (tilt etkisiyle)', gx2 + 44, gy2 + 40, { size: 10, family: 'mono', weight: 600, color: a });
  D.panel(ctx, R.x + 22, R.y + 424, R.w - 44, 62, { fill: withAlpha(b, 0.06), stroke: withAlpha(b, 0.22), r: 12 });
  D.text(ctx, '60 s: ½·0,01·60² = 18 m   ·   1 saat: ½·0,01·3600² = 64 800 m = 64,8 km', R.x + 38, R.y + 450, { size: 11.4, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'Ölü hesap kısa süreli köprüdür: mutlak referans (GNSS/yıldız) gelene kadar güvenilir.', R.x + 38, R.y + 472, { size: 10, family: 'body', color: 'rgba(220,232,247,.68)' });
}

// ---------- Sahne 3: Gimbal Lock ----------
function scene3(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Gimbal Lock, Euler ve Kuaterniyon', 'Pitch 90°’ye yaklaşırken yaw ve roll eksenleri çakışır; Euler türevleri sonsuza gider. Kuaterniyon tekillik taşımaz, slerp yumuşak geçiş verir.');

  const L = { x: 44, y: 196, w: 620, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'ÜÇ EKSENLİ GİMBAL: PITCH 0° → 90°', a);
  const lock = Math.pow(Math.max(0, Math.sin(t * 0.42)), 4);
  const pitch = 90 * lock;
  const cx = L.x + 310, cy = L.y + 250;
  const ring = (rx, ry, rot, col, lw, label) => {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
    ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, TAU); ctx.stroke();
    D.circle(ctx, rx, 0, 4.5, { fill: col });
    ctx.restore();
    D.text(ctx, label, cx + Math.cos(rot) * rx + 10, cy + Math.sin(rot) * rx - 8, { size: 9.4, family: 'mono', weight: 600, color: col });
  };
  // dış çerçeve: yaw (yatay düzlemde döner — elips)
  ring(152, 66, 0.15 + 0.2 * Math.sin(t * 0.3), withAlpha(C.AM, 0.85), 3.2, 'yaw');
  // orta: pitch — pitch 90'a yaklaşınca dikey hale gelir
  ring(112, 112, (pitch * D2R), withAlpha(C.CY, 0.85), 3.2, 'pitch');
  // iç: roll — pitch ile aynı düzleme gelir (kilit)
  ring(78, 78, 0.3 + t * 0.4, withAlpha(a, 0.9), 3.2, 'roll');
  D.circle(ctx, cx, cy, 44, { fill: 'rgba(8,13,24,.88)', stroke: '#dbe8ff', lw: 1.8 });
  D.text(ctx, `${fmt(pitch, 0)}°`, cx, cy + 7, { size: 18, family: 'mono', weight: 600, color: lock > 0.8 ? C.RED : '#f6f9fd', align: 'center' });
  const near = lock > 0.72;
  if (near) {
    ctx.save(); ctx.strokeStyle = withAlpha(C.RED, 0.45 + 0.35 * Math.sin(t * 5)); ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(cx, cy, 172, 0, TAU); ctx.stroke(); ctx.restore();
    D.tag(ctx, L.x + L.w / 2, L.y + 428, '⚠ GIMBAL LOCK — yaw ↔ roll belirsiz, açı hızları ıraksıyor', { color: '#fecdd3', bg: 'rgba(251,113,133,.14)', border: 'rgba(251,113,133,.45)', size: 10.6, align: 'center', upper: false, padX: 12, padY: 6 });
  } else {
    D.text(ctx, 'pitch arttıkça dış ve iç halkalar aynı düzleme yaklaşır', L.x + L.w / 2, L.y + 428, { size: 10.4, family: 'mono', color: C.DIM, align: 'center' });
  }
  D.text(ctx, 'Kutuplarda yaw/roll ayrımı bozulur; türevler sinθ bölü cosθ ile patlar.', L.x + 22, L.y + 468, { size: 10.4, family: 'body', color: 'rgba(220,232,247,.66)' });

  // Orta: Euler hız grafiği
  const M = { x: 684, y: 196, w: 424, h: 508 };
  D.panel(ctx, M.x, M.y, M.w, M.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, M.x + 22, M.y + 28, 'EULER AÇI HIZI: cosθ → 0', b);
  const gx = M.x + 58, gy = M.y + 76, gw = M.w - 96, gh = 250;
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  const px = (deg) => gx + (deg / 90) * gw;
  // eğri: 1/cos(pitch) ölçekli
  const pts = [];
  for (let d = 0; d <= 89; d += 1) { const v = 1 / Math.max(0.04, Math.cos(d * D2R)); pts.push([px(d), gy + gh - D.clamp(Math.log10(v) / Math.log10(25), 0, 1) * gh]); }
  D.polygon(ctx, pts, { stroke: a, lw: 3, closed: false });
  const curDeg = pitch;
  const curY = gy + gh - D.clamp(Math.log10(1 / Math.max(0.04, Math.cos(curDeg * D2R))) / Math.log10(25), 0, 1) * gh;
  D.line(ctx, px(curDeg), gy, px(curDeg), gy + gh, { color: withAlpha(C.AM, 0.5), lw: 1.3, dash: [4, 5] });
  D.glowDot(ctx, px(curDeg), curY, 4.4, '#fff', 10, 1);
  [0, 30, 60, 90].forEach((d) => D.text(ctx, `${d}°`, px(d), gy + gh + 18, { size: 9.6, family: 'mono', color: C.DIM, align: 'center' }));
  D.text(ctx, 'göreli açı hızı ∝ 1 / cos(pitch)', gx + 8, gy + 20, { size: 10.4, family: 'mono', weight: 600, color: a });
  D.text(ctx, 'pitch = 89° → 57× ; 89,9° → 573× büyüme', M.x + 22, M.y + 384, { size: 10.4, family: 'mono', color: C.DIM });
  D.panel(ctx, M.x + 22, M.y + 406, M.w - 44, 80, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 12 });
  D.text(ctx, 'q = [cos(θ/2), n·sin(θ/2)]', M.x + 38, M.y + 432, { size: 12, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, '4 bileşen, ‖q‖ = 1, tekillik yok', M.x + 38, M.y + 456, { size: 10.4, family: 'mono', color: C.GR });
  D.text(ctx, 'q ile −q aynı dönüşü temsil eder', M.x + 38, M.y + 474, { size: 9.6, family: 'mono', color: C.FAINT });

  // Sağ: kuaterniyon ve slerp
  const R = { x: 1128, y: 196, w: 428, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'SLERP: YÖNELİMLER ARASI GEÇİŞ', a);
  const scx = R.x + 214, scy = R.y + 210, sr = 118;
  ctx.save();
  ctx.strokeStyle = withAlpha(b, 0.38); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(scx, scy, sr, 0, TAU); ctx.stroke();
  ctx.strokeStyle = withAlpha(b, 0.16); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.ellipse(scx, scy, sr, sr * 0.34, 0, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(scx, scy, sr * 0.34, sr, 0, 0, TAU); ctx.stroke();
  ctx.restore();
  // iki yönelim noktası + slerp yayı
  const angA = -2.3, angB = -0.7;
  const ax = scx + Math.cos(angA) * sr, ay = scy + Math.sin(angA) * sr;
  const bx = scx + Math.cos(angB) * sr, by = scy + Math.sin(angB) * sr;
  ctx.save(); ctx.strokeStyle = withAlpha(a, 0.85); ctx.lineWidth = 2.6; ctx.setLineDash([6, 5]);
  ctx.beginPath(); ctx.arc(scx, scy, sr, angA, angB); ctx.stroke(); ctx.restore();
  D.glowDot(ctx, ax, ay, 5, C.CY, 12, 1);
  D.glowDot(ctx, bx, by, 5, C.AM, 12, 1);
  D.text(ctx, 'q₀', ax - 10, ay + 24, { size: 12, family: 'mono', weight: 600, color: C.CY });
  D.text(ctx, 'q₁', bx + 4, by + 24, { size: 12, family: 'mono', weight: 600, color: C.AM });
  const s = mod(t * 0.25, 1);
  const angS = angA + (angB - angA) * ease.inOutQuad(s);
  const sx = scx + Math.cos(angS) * sr, sy = scy + Math.sin(angS) * sr;
  D.glowDot(ctx, sx, sy, 6.2, '#ffffff', 16, 1);
  D.text(ctx, 'slerp(q₀, q₁, u)', scx, scy, { size: 12, family: 'mono', weight: 600, color: a, align: 'center' });
  D.text(ctx, `u = ${fmt(s, 2)}`, scx, scy + 22, { size: 10.4, family: 'mono', color: C.DIM, align: 'center' });
  D.text(ctx, 'sin((1−u)Ω)/sinΩ · q₀ + sin(uΩ)/sinΩ · q₁', R.x + 22, R.y + 372, { size: 10.2, family: 'mono', weight: 600, color: '#eef4fd' });
  D.panel(ctx, R.x + 22, R.y + 392, R.w - 44, 94, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 12 });
  D.text(ctx, 'EULER vs KUATERNİYON', R.x + 36, R.y + 414, { size: 9.6, family: 'mono', weight: 600, color: b, ls: 0.6 });
  D.text(ctx, 'Euler: 3 sayı, sezgisel, ±90° tekillik', R.x + 36, R.y + 440, { size: 10.4, family: 'mono', color: C.DIM });
  D.text(ctx, 'Kuaterniyon: 4 sayı, tekilliksiz, slerp', R.x + 36, R.y + 462, { size: 10.4, family: 'mono', color: C.GR });
}

// ---------- Sahne 4: Tamamlayıcı Filtre ----------
function scene4(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Tamamlayıcı Filtre: Madgwick ve Mahony', 'Jiroskop kısa vadede hızlı ama sürüklenir; ivmeölçer ve manyetometre mutlak ama gürültülü. Alfa ağırlığı ikisini alçak/yüksek geçiren birleşimiyle birleştirir.');

  // sinyaller
  const alpha = 0.98, dt = 0.01;
  const tau = alpha * dt / (1 - alpha);
  const fc = 1 / (2 * Math.PI * tau);
  const T = 30;
  const sim = (() => {
    // deterministik basit cos/sin ile örnek sinyaller (hafif)
    let fused = 0, gyro = 0, drift = 0;
    const arr = [];
    for (let k = 0; k <= 300; k++) {
      const tt = (k / 300) * T;
      const truth = 22 * Math.sin(0.5 * tt) + 8 * Math.sin(1.7 * tt);
      const omega = 11 * Math.cos(0.5 * tt) + 13.6 * Math.cos(1.7 * tt);
      const noiseA = 2.5 * (Math.sin(tt * 13.1) * 0.6 + Math.sin(tt * 7.3 + 1) * 0.4);
      const acc = truth + noiseA;
      if (k === 0) { fused = acc; gyro = 0; drift = 0; }
      else {
        const step = T / 300;
        gyro += (omega + 0.4) * step*3.5; // bias sürüklenmesi
        fused = alpha * (fused + (omega + 0.4) * step*3.5) + (1 - alpha) * acc;
      }
      arr.push({ tt, truth, acc, gyro, fused });
    }
    return arr;
  })();

  const L = { x: 44, y: 196, w: 660, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'BLOK DİYAGRAM: ALÇAK + YÜKSEK GEÇİREN', a);
  const bx = L.x + 24, by = L.y + 64;
  // girişler
  const node = (x, y, w, h, title, sub, col, on = false) => {
    D.panel(ctx, x, y, w, h, { fill: on ? withAlpha(col, 0.14) : 'rgba(255,255,255,.03)', stroke: withAlpha(col, on ? 0.65 : 0.3), r: 12, shadow: on });
    D.text(ctx, title, x + w / 2, y + h / 2 - 2, { size: 11.4, family: 'mono', weight: 600, color: col, align: 'center' });
    D.text(ctx, sub, x + w / 2, y + h / 2 + 16, { size: 9.2, family: 'mono', color: C.DIM, align: 'center' });
  };
  // üst kol: jiroskop → ∫ → H_high
  node(L.x + 24, by + 36, 128, 62, 'JİROSKOP', 'ω (°/s)', C.CY, true);
  node(L.x + 208, by + 36, 120, 62, '∫ ω dt', 'yüksek geçiren', a, true);
  // alt kol: ivmeölçer/mag → L_low
  node(L.x + 24, by + 180, 128, 62, 'İVME + MAG', 'θ_acc, ψ_mag', C.GR, true);
  node(L.x + 208, by + 180, 120, 62, 'L_low', '1 − α', C.GR, true);
  // toplam düğümü
  D.circle(ctx, L.x + 404, by + 138, 24, { fill: 'rgba(10,18,32,.9)', stroke: a, lw: 2.2 });
  D.text(ctx, '+', L.x + 404, by + 146, { size: 24, family: 'mono', weight: 600, color: '#f6f9fd', align: 'center' });
  node(L.x + 462, by + 108, 170, 62, 'FİLTRELENMİŞ', 'θ̂, φ̂, ψ̂', C.AM, true);
  // oklar + akan noktalar
  const arrowWithDots = (x1, y1, x2, y2, col, speed = 0.6) => {
    blockArrow(ctx, x1, y1, x2, y2, { col, lw: 2.4, head: 9 });
    const s = mod(t * speed, 1);
    D.glowDot(ctx, lerp(x1, x2, s), lerp(y1, y2, s), 3.4, col, 10, 0.9);
  };
  arrowWithDots(L.x + 154, by + 67, L.x + 206, by + 67, C.CY);
  arrowWithDots(L.x + 330, by + 67, L.x + 378, by + 128, a);
  arrowWithDots(L.x + 154, by + 211, L.x + 206, by + 211, C.GR, 0.5);
  arrowWithDots(L.x + 330, by + 211, L.x + 378, by + 148, C.GR, 0.45);
  arrowWithDots(L.x + 428, by + 138, L.x + 460, by + 138, C.AM, 0.8);
  // geri besleme
  ctx.save(); ctx.strokeStyle = withAlpha(C.AM, 0.3); ctx.lineWidth = 1.6; ctx.setLineDash([5, 5]);
  ctx.beginPath(); ctx.moveTo(L.x + 548, by + 170); ctx.lineTo(L.x + 548, by + 278); ctx.lineTo(L.x + 268, by + 278); ctx.lineTo(L.x + 268, by + 244); ctx.stroke(); ctx.restore();
  D.text(ctx, 'geri besleme yok — tek geçişli, hafif', L.x + 300, by + 296, { size: 9.2, family: 'mono', color: C.FAINT });
  // notlar
  D.panel(ctx, L.x + 24, L.y + 408, L.w - 48, 80, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(b, 0.2), r: 12 });
  D.text(ctx, 'θ̂(k) = α (θ̂(k−1) + ω(k)·Δt) + (1 − α)·θ_acc(k)', L.x + 40, L.y + 434, { size: 12.8, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, `α = ${fmt(alpha, 2)} · Δt = 0,01 s → τ = ${fmt(tau, 3)} s · f_c ≈ ${fmt(fc, 3)} Hz`, L.x + 40, L.y + 460, { size: 10.6, family: 'mono', color: b });
  D.text(ctx, 'Mahony / Madgwick: bu fikri 3B’de hata vektörü geri beslemesiyle uygular.', L.x + 40, L.y + 478, { size: 9.8, family: 'mono', color: C.FAINT });

  // Sağ üst: frekans yanıtı
  const R = { x: 720, y: 196, w: 836, h: 246 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'FREKANS YANITI: ALÇAK / YÜKSEK GEÇİREN AYIRIMI', b);
  const fx = R.x + 62, fy = R.y + 62, fw = 500, fh = 136;
  const fMin = 0.03, fMax = 20;
  const fxP = (f) => fx + (Math.log10(f / fMin) / Math.log10(fMax / fMin)) * fw;
  const fyP = (m) => fy + fh - D.clamp(m, 0, 1.04) * fh;
  D.line(ctx, fx, fy + fh, fx + fw + 6, fy + fh, { color: 'rgba(255,255,255,.24)', lw: 1.2 });
  D.line(ctx, fx, fy - 4, fx, fy + fh, { color: 'rgba(255,255,255,.24)', lw: 1.2 });
  const hLow = (f) => { const w = TAU * f * dt; return (1 - alpha) / Math.sqrt(1 + alpha * alpha - 2 * alpha * Math.cos(w)); };
  const hHigh = (f) => { const w = TAU * f * dt; const re = Math.cos(w), im = Math.sin(w); const den = 1 - 2 * alpha * re + alpha * alpha; const lr = (1 - alpha) * (1 - alpha * re) / den; const li = -(1 - alpha) * alpha * im / den; return Math.hypot(1 - lr, -li); };
  const lpPts = [], hpPts = [];
  for (let i = 0; i <= 120; i++) { const f = fMin * Math.pow(fMax / fMin, i / 120); lpPts.push([fxP(f), fyP(hLow(f))]); hpPts.push([fxP(f), fyP(hHigh(f))]); }
  D.polygon(ctx, lpPts, { stroke: C.GR, lw: 2.6, closed: false });
  D.polygon(ctx, hpPts, { stroke: a, lw: 2.6, closed: false });
  const fcv = fxP(D.clamp(fc, fMin, fMax));
  D.line(ctx, fcv, fy, fcv, fy + fh, { color: withAlpha(C.AM, 0.65), lw: 1.4, dash: [4, 4] });
  D.text(ctx, `f_c ≈ ${fmt(fc, 2)} Hz`, fcv, fy - 2, { size: 10.2, family: 'mono', weight: 600, color: C.AM, align: 'center' });
  [0.1, 1, 10].forEach((f) => D.text(ctx, `${f} Hz`, fxP(f), fy + fh + 18, { size: 9.4, family: 'mono', color: C.DIM, align: 'center' }));
  D.text(ctx, 'alçak geçiren: ivme/mag', fx + fw * 0.05, fy + fh - 8, { size: 10, family: 'mono', weight: 600, color: C.GR });
  D.text(ctx, 'yüksek geçiren: jiroskop', fx + fw * 0.58, fy + 22, { size: 10, family: 'mono', weight: 600, color: a });
  // sağ kutu
  D.panel(ctx, R.x + 590, R.y + 52, R.w - 614, 172, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 13 });
  D.text(ctx, 'AYAR ÖZETİ', R.x + 606, R.y + 76, { size: 9.6, family: 'mono', weight: 600, color: a, ls: 0.6 });
  D.text(ctx, `α = ${fmt(alpha, 2)}`, R.x + 606, R.y + 104, { size: 16, family: 'mono', weight: 600, color: '#f6f9fd' });
  D.text(ctx, `τ = ${fmt(tau, 2)} s`, R.x + 606, R.y + 130, { size: 12, family: 'mono', color: b });
  D.text(ctx, `f_c ≈ ${fmt(fc, 3)} Hz`, R.x + 606, R.y + 154, { size: 12, family: 'mono', color: C.AM });
  D.text(ctx, 'α↑ → jiroskopa güven ↑', R.x + 606, R.y + 182, { size: 9.6, family: 'mono', color: C.DIM });
  D.text(ctx, 'τ = αΔt/(1−α)', R.x + 606, R.y + 202, { size: 9.6, family: 'mono', color: C.FAINT });

  // Sağ alt: zaman serisi
  const RB = { x: 720, y: 462, w: 836, h: 242 };
  D.panel(ctx, RB.x, RB.y, RB.w, RB.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, RB.x + 22, RB.y + 28, 'ROLL: ÖLÇÜMLER VE FİLTRELENMİŞ ÇIKTI (30 s)', a);
  const gx2 = RB.x + 54, gy2 = RB.y + 54, gw2 = 500, gh2 = 142;
  D.line(ctx, gx2, gy2, gx2, gy2 + gh2, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  D.line(ctx, gx2, gy2 + gh2, gx2 + gw2, gy2 + gh2, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  const ty = (v) => gy2 + gh2 / 2 - (D.clamp(v, -45, 45) / 45) * (gh2 / 2);
  const tx = (tt) => gx2 + (tt / T) * gw2;
  const lineOf = (key, col, lw, dash = null, cls = '') => {
    const pts = sim.map((s) => [tx(s.tt), ty(s[key])]);
    D.polygon(ctx, pts, { stroke: col, lw, closed: false, dash });
  };
  // ivme ölçüm noktaları
  for (let i = 0; i < sim.length; i += 3) D.circle(ctx, tx(sim[i].tt), ty(sim[i].acc), 1.5, { fill: withAlpha(C.GR, 0.4) });
  lineOf('gyro', withAlpha(C.CY, 0.85), 1.8, [5, 5]);
  lineOf('truth', '#f4f8fd', 2);
  lineOf('fused', a, 2.8);
  const cur = sim[Math.min(sim.length - 1, Math.floor(mod(t * 0.1, 1) * (sim.length - 1)))];
  D.line(ctx, tx(cur.tt), gy2, tx(cur.tt), gy2 + gh2, { color: 'rgba(255,255,255,.18)', lw: 1.1 });
  D.glowDot(ctx, tx(cur.tt), ty(cur.fused), 4.2, a, 10, 1);
  // efsane + metrikler
  D.line(ctx, RB.x + 580, RB.y + 74, RB.x + 598, RB.y + 74, { color: '#f4f8fd', lw: 2 });
  D.text(ctx, 'gerçek roll', RB.x + 604, RB.y + 78, { size: 9.8, family: 'mono', color: 'rgba(226,238,252,.78)' });
  D.line(ctx, RB.x + 580, RB.y + 98, RB.x + 598, RB.y + 98, { color: a, lw: 2.6 });
  D.text(ctx, 'tamamlayıcı filtre', RB.x + 604, RB.y + 102, { size: 9.8, family: 'mono', color: 'rgba(226,238,252,.78)' });
  D.line(ctx, RB.x + 580, RB.y + 122, RB.x + 598, RB.y + 122, { color: C.CY, lw: 1.8, dash: [4, 3] });
  D.text(ctx, 'jiroskop (biaslı)', RB.x + 604, RB.y + 126, { size: 9.8, family: 'mono', color: 'rgba(226,238,252,.78)' });
  D.circle(ctx, RB.x + 590, RB.y + 145, 2, { fill: C.GR });
  D.text(ctx, 'ivmeölçer (gürültülü)', RB.x + 604, RB.y + 149, { size: 9.8, family: 'mono', color: 'rgba(226,238,252,.78)' });
  D.text(ctx, `gyro-only hata: ${fmtSigned(sim[300].gyro - sim[300].truth, 1)}°`, RB.x + 580, RB.y + 180, { size: 10.4, family: 'mono', weight: 600, color: C.CY });
  D.text(ctx, `filtre hatası: ${fmtSigned(cur.fused - cur.truth, 2)}°`, RB.x + 580, RB.y + 202, { size: 10.4, family: 'mono', weight: 600, color: a });
}

export function renderCh05(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
