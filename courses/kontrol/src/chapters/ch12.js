// Bölüm 12 — Gerçek Sistemler: Gimbal, Quadrotor, Füze (4 sahne)
import * as K from './kit.js';
const D = K.draw;
const { TAU, clamp, lerp, withAlpha, mod, ep, fmt, panel, pTitle, chip, formula, chart, series, area, refY, refX, cursor, flow, block, sumNode, photo, head, rk4 } = K;

// ---------------------------------------------------------------------------
function gimbal(E) {
  head(E, 'İki Eksenli Gimbal', 'Taşıyıcı gövde sarsılırken bakış ekseni sabit kalmalı. Jiroskop + PID + gövde hızı ileri beslemesi hüzme hatasını sıfırlar.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // ---- SOL: foto + kart
  photo(E, 'img/history/dji-gimbal.webp', 80, 180, 340, 240, { badge: '3 EKSENLİ KAMERA GIMBALİ', caption: 'Kamera ve gimbal · Wikimedia Commons', alignY: 0.4 });
  D.text(c, 'Foto: WEi WEi · CC BY 2.0', 80, 438, { size: 12, family: 'mono', color: 'rgba(204,220,242,0.5)' });
  panel(E, 80, 462, 340, 286);
  pTitle(E, 102, 494, 'GIMBAL DENKLEMİ (eksen başına)', a2);
  formula(E, 'J θ̈ + b θ̇ = Kₜ u + d(t)', 102, 548, { size: 23, color: '#f6f9fe' });
  D.text(c, 'd(t): gövde ivmesinden gelen bozucu tork', 102, 580, { size: 13.5, family: 'mono', color: 'rgba(218,231,247,0.7)' });
  D.text(c, 'İleri besleme (base-rate gyro):', 102, 620, { size: 15, family: 'mono', weight: 600, color: good });
  formula(E, 'u_ff = −(J ω̇_b + b ω_b)/Kₜ', 102, 656, { size: 21, color: good });
  D.text(c, 'FF = 1 → bozucu iptal; PID artığı temizler', 102, 700, { size: 13.5, family: 'mono', color: 'rgba(218,231,247,0.72)' });
  D.text(c, 'İki eksen: az (yaw) ve el (pitch)', 102, 728, { size: 14.5, family: 'mono', weight: 600, color: withAlpha(warn, 0.88) });

  // ---- ORTA: canlı gimbal illüstrasyonu
  const gx = 444, gy = 180, gw = 470, gh = 568;
  panel(E, gx, gy, gw, gh);
  pTitle(E, gx + 22, gy + 32, 'GÖVDE SARSILIR, BAKIŞ SABİT KALIR', a);
  const cx = gx + 180, cy = gy + 300;
  // gövde (taşıyıcı) — sallanır
  const baseAng = 0.22 * Math.sin(E.clock * 2.3) + 0.08 * Math.sin(E.clock * 4.1 + 0.5);
  c.save(); c.translate(cx, cy); c.rotate(baseAng);
  D.roundRect(c, -160, -90, 320, 190, 22); c.fillStyle = 'rgba(20,28,52,0.95)'; c.fill(); c.strokeStyle = withAlpha(warn, 0.75); c.lineWidth = 2.6; c.stroke();
  D.text(c, 'TAŞIYICI GÖVDE', 0, 86, { size: 15, family: 'mono', weight: 600, color: withAlpha(warn, 0.85), align: 'center' });
  // dönüş oku (gövde hareketi)
  D.arrow(c, -138, -62, -138 + 44 * Math.sin(E.clock * 2.3 + 0.8), -62, { color: warn, lw: 3, head: 11 });
  c.restore();
  // gimbal çerçevesi (dünyaya göre sabit!) — dış halka
  D.circle(c, cx, cy, 104, { stroke: withAlpha(a2, 0.85), lw: 5, dash: [] });
  D.circle(c, cx, cy, 86, { stroke: withAlpha(a, 0.65), lw: 3 });
  // motor göbekleri
  [[cx, cy - 104], [cx, cy + 104], [cx - 104, cy], [cx + 104, cy]].forEach(([mx, my]) => D.circle(c, mx, my, 11, { fill: '#0c1426', stroke: a2, lw: 2.6 }));
  // kamera kutusu (sabit)
  D.roundRect(c, cx - 54, cy - 38, 108, 76, 14); c.fillStyle = '#131c34'; c.fill(); c.strokeStyle = withAlpha(good, 0.9); c.lineWidth = 2.8; c.stroke();
  D.circle(c, cx, cy, 20, { fill: '#070c18', stroke: good, lw: 3 });
  D.glowDot(c, cx, cy, 6, good, 18, 1);
  D.text(c, 'kamera', cx, cy + 58, { size: 14, family: 'mono', weight: 600, color: good, align: 'center' });
  // hüzme: kamera merkezinden sağ üstteki hedefe (sabit!)
  const tx = gx + 400, ty = gy + 140;
  D.line(c, cx + 20, cy - 6, tx, ty, { color: withAlpha(a2, 0.75), lw: 2.6, dash: [8, 6] });
  // hedef retikülü
  [12, 22, 32].forEach((r) => D.circle(c, tx, ty, r, { stroke: withAlpha(good, 0.55), lw: 1.6 }));
  D.line(c, tx - 12, ty, tx + 12, ty, { color: good, lw: 2 }); D.line(c, tx, ty - 12, tx, ty + 12, { color: good, lw: 2 });
  D.glowDot(c, tx, ty, 4, good, 12, 1);
  // akan fotonlar
  flow(E, [[cx + 20, cy - 6], [tx, ty]], { color: a2, count: 3, speed: 0.45, size: 4.5, lw: 0 });
  // durum etiketleri
  D.text(c, `gövde salınımı: ${fmt((baseAng * 180) / Math.PI, 1)}°`, gx + 24, gy + gh - 62, { size: 15, family: 'mono', weight: 600, color: warn });
  D.text(c, 'bakış hatası: ≈ 0,1 mrad', gx + 24, gy + gh - 34, { size: 15, family: 'mono', weight: 600, color: good });
  D.text(c, 'eksen devri: ters yönde eşit açı', gx + gw - 24, gy + gh - 34, { size: 13, family: 'mono', color: 'rgba(218,231,247,0.6)', align: 'right' });

  // ---- SAĞ: hata grafiği
  const rx = 938, rw = 582;
  const g = chart(E, { x: rx, y: 180, w: rw, h: 350, xMin: 0, xMax: 6, yMin: -2.6, yMax: 2.6, xTicks: 6, yTicks: 4, title: 'BAKIŞ HATASI (mrad) — ileri besleme yok vs tam', xLabel: 'zaman (sn)', yLabel: 'hata (mrad)', accent: good, padT: 48, padB: 50, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  refY(E, g, 0, 'rgba(255,255,255,0.22)', null, { dash: [4, 6] });
  const noFF = (t) => 1.75 * Math.sin(2 * Math.PI * 0.55 * t) + 0.75 * Math.sin(2 * Math.PI * 1.35 * t + 0.6);
  const ffOn = (t) => 0.14 * Math.sin(2 * Math.PI * 0.55 * t + 0.3) + 0.06 * Math.sin(2 * Math.PI * 1.35 * t + 1.0);
  const p1 = [], p2 = []; for (let t = 0; t <= 6; t += 0.02) { p1.push([t, noFF(t)]); p2.push([t, ffOn(t)]); }
  series(E, g, p1, bad, { lw: 3, glow: 4 });
  series(E, g, p2, good, { lw: 3.6, glow: 12 });
  const tc = mod(E.clock * 0.36, 1) * 6;
  cursor(E, g, tc, [{ fn: noFF, color: bad, clamp: [-2.6, 2.6] }, { fn: ffOn, color: good, clamp: [-2.6, 2.6] }], { color: a2, label: `t=${fmt(tc, 2)} sn` });
  D.text(c, 'FF yok: gövde hareketi hüzme hatasına dönüşür', rx + 22, 562, { size: 14.5, family: 'mono', weight: 600, color: bad });
  D.text(c, 'FF tam: iptal; kalan artık PID tarafından temizlenir', rx + 22, 586, { size: 14.5, family: 'mono', weight: 600, color: good });

  // ---- SAĞ ALT: kartlar
  panel(E, rx, 612, rw, 136);
  pTitle(E, rx + 22, 642, 'NEDEN İKİ KATMAN?', a);
  const cards = [['Jiroskop', 'gövde ve eksen açısal hızını ölçer'], ['İleri besleme', 'bozucuyu hata büyümeden iptal eder'], ['PID', 'model hatası + sürtünme + kablo torku']];
  cards.forEach((cd, i) => {
    const x = rx + 22 + i * 186;
    D.text(c, cd[0], x, 680, { size: 17.5, family: 'display', weight: 600, color: [a2, good, a][i] });
    D.paragraph(c, cd[1], x, 702, 168, { size: 12.5, weight: 500, color: 'rgba(218,231,247,0.74)', lh: 1.38, maxLines: 2 });
  });
}

// ---------------------------------------------------------------------------
function quadrotor(E) {
  head(E, 'Quadrotor: Dört Motor, Altı Serbestlik', 'Dört pervanenin toplam itkisi ve devir farkları yön verir. Altı serbestlik derecesi, dört komut: eksik eylemlendirilmiş, kaskad kontrollü bir sistem.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // ---- SOL ÜST: gerçek fotoğraf
  photo(E, 'img/history/dji-phantom.webp', 80, 180, 300, 190, { badge: 'QUADROTOR', caption: 'DJI Phantom 3 Advanced · Wikimedia Commons', alignY: 0.42 });
  D.text(c, 'Foto: Jacek Halicki · CC BY-SA 4.0', 80, 388, { size: 12, family: 'mono', color: 'rgba(204,220,242,0.5)' });

  // ---- SOL: canlı quadrotor görseli
  const lx = 80, ly = 416, lw = 560, lh = 332;
  panel(E, lx, ly, lw, lh);
  pTitle(E, lx + 22, ly + 32, 'İTKE VE TORKLAR — dört motor, tek gövde', a2);
  const cx = lx + 200, cy = ly + 176;
  // gövde eksenleri
  D.arrow(c, cx, cy, cx + 124, cy, { color: 'rgba(255,255,255,0.35)', lw: 2, head: 10 });
  D.arrow(c, cx, cy, cx, cy - 88, { color: 'rgba(255,255,255,0.35)', lw: 2, head: 10 });
  D.text(c, 'x (öne)', cx + 132, cy + 5, { size: 12.5, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.65)' });
  D.text(c, 'z (yukarı)', cx, cy - 96, { size: 12.5, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.65)', align: 'center' });
  // quad X düzeni: motorlar 1..4, dönüş yönleri
  const R = 72; const motors = [[R, R, 1, 'M1', true], [R, -R, 2, 'M2', false], [-R, -R, 3, 'M3', true], [-R, R, 4, 'M4', false]];
  // kollar
  motors.forEach(([dx, dy]) => D.line(c, cx, cy, cx + dx, cy + dy, { color: 'rgba(232,241,253,0.7)', lw: 6, cap: 'round' }));
  // gövde
  D.roundRect(c, cx - 22, cy - 22, 44, 44, 11); c.fillStyle = '#1b2548'; c.fill(); c.strokeStyle = withAlpha(a, 0.9); c.lineWidth = 2.4; c.stroke();
  // motorlar + dönen pervaneler
  const spinPh = E.clock * 9;
  motors.forEach(([dx, dy, idx, nm, ccw], i) => {
    const mx = cx + dx, my = cy + dy;
    const wob = 1 + 0.12 * Math.sin(E.clock * 1.7 + i * 1.5);
    D.circle(c, mx, my, 30 * wob, { stroke: withAlpha(i < 2 ? a : a2, 0.35), lw: 2, dash: [6, 6] });
    const ang = spinPh * (ccw ? 1 : -1) + i;
    c.save(); c.translate(mx, my); c.rotate(ang);
    D.roundRect(c, -32, -4.5, 64, 9, 4.5); c.fillStyle = ccw ? withAlpha(a, 0.75) : withAlpha(a2, 0.75); c.fill();
    c.restore();
    D.circle(c, mx, my, 8, { fill: '#0c1426', stroke: '#fff', lw: 2 });
    D.text(c, nm, mx + (dx > 0 ? 14 : -14), my + (dy > 0 ? 21 : -10), { size: 12.5, family: 'mono', weight: 600, color: ccw ? a : a2, align: dx > 0 ? 'left' : 'right' });
    const Tlen = 16 + 14 * (1 + 0.3 * Math.sin(E.clock * 1.7 + i * 1.5));
    D.arrow(c, mx - 26, my - 16, mx - 26, my - 16 - Tlen, { color: withAlpha(good, 0.75), lw: 2.4, head: 8 });
  });
  // tork özeti (iki satır)
  D.text(c, 'T = b·Σωᵢ²  ·  τ_yunus = d·b(ω₄² − ω₂²)', lx + 22, ly + lh - 38, { size: 12.2, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.72)' });
  D.text(c, 'τ_yalpa = d·b(ω₃² − ω₁²)  ·  τ_sapma = k(ω₁²+ω₃²−ω₂²−ω₄²)', lx + 22, ly + lh - 14, { size: 12.2, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.72)' });

  // ---- SAĞ ÜST: kaskad mimarisi
  const rx = 660, rw = 860;
  panel(E, rx, 180, rw, 250);
  pTitle(E, rx + 22, 212, 'KASKAD KONTROL MİMARİSİ — dıştan içe', a);
  block(E, rx + 22, 248, 136, 64, 'Konum', { sub: 'x, y, z', color: a2, size: 21, subSize: 12 });
  block(E, rx + 190, 248, 136, 64, 'Hız', { sub: 'v', color: a2, size: 21, subSize: 12 });
  block(E, rx + 358, 248, 150, 64, 'Açı', { sub: 'roll, pitch, yaw', color: a, size: 21, subSize: 11.5 });
  block(E, rx + 540, 248, 150, 64, 'Açısal hız', { sub: 'p, q, r', color: a, size: 21, subSize: 12 });
  block(E, rx + 722, 248, 114, 64, 'Mikser', { sub: '4 motor', color: good, size: 21, subSize: 12 });
  [160, 328, 510, 692].forEach((dx) => D.arrow(c, rx + dx, 280, rx + dx + 26, 280, { color: withAlpha(a2, 0.7), lw: 2.4, head: 9 }));
  // iç döngü geri beslemesi: Mikser → Açı (ölçülen açı)
  D.line(c, rx + 779, 312, rx + 779, 336, { color: withAlpha(warn, 0.75), lw: 2.4 });
  D.line(c, rx + 779, 336, rx + 433, 336, { color: withAlpha(warn, 0.75), lw: 2.4 });
  D.arrow(c, rx + 433, 336, rx + 433, 316, { color: withAlpha(warn, 0.75), lw: 2.4, head: 10 });
  D.text(c, 'geri besleme: ölçülen açı', rx + 600, 329, { size: 12.5, family: 'mono', weight: 600, color: withAlpha(warn, 0.85) });
  D.text(c, 'iç döngü: 1 kHz jiroskop + ivmeölçer füzyonu', rx + 24, 356, { size: 15, family: 'mono', weight: 600, color: good });
  D.text(c, '✓ dış döngüler 10–100 Hz · iç döngü 250–1000 Hz · bant genişlikleri ayrık', rx + 24, 386, { size: 14, family: 'mono', color: 'rgba(218,231,247,0.72)' });
  D.text(c, 'eksik eylemlendirilmiş: 6 DOF, 4 motor → yatay hareket için önce yatmak gerekir', rx + 24, 412, { size: 14, family: 'mono', weight: 600, color: warn });

  // ---- SAĞ ORTA: 6-DOF model
  panel(E, rx, 442, rw, 180);
  pTitle(E, rx + 22, 474, '6 SERBESTLİK DERECESİ — iki katı', a2);
  const dofs = [['x, y, z', 'konum', a2], ['φ, θ, ψ', 'roll, pitch, yaw', a], ['u, v, w', 'doğrusal hız', a2], ['p, q, r', 'açısal hız', a]];
  dofs.forEach((df, i) => {
    const x = rx + 24 + i * 208, y = 496;
    D.panel(c, x, y, 192, 62, { fill: withAlpha(df[2], 0.07), stroke: withAlpha(df[2], 0.3), r: 12 });
    D.text(c, df[0], x + 14, y + 28, { size: 22, family: 'display', weight: 600, color: df[2] });
    D.text(c, df[1], x + 14, y + 50, { size: 13, family: 'mono', color: 'rgba(218,231,247,0.72)' });
  });
  D.text(c, 'T = b·Σωᵢ² · τ = d·b(fark) · m v̇ = m g e_z − T R e_z + F_d', rx + 24, 600, { size: 14, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.8)' });

  // ---- SAĞ ALT: sezgi
  panel(E, rx, 636, rw, 112);
  pTitle(E, rx + 22, 666, 'NEDEN KALMAN + PID?', good);
  D.paragraph(c, 'Gyro ve ivmeölçer gürültülüdür; açı ve açısal hız Kalman filtresiyle birleştirilir. Pervane akışı ve esnek gövde modele tam girmediğinden iç döngüde hızlı PD/PID ve anti-windup, dış döngüde ise daha yavaş PID kullanılır. Rölanti, doyum ve motor arızası tespiti sahada ayarı belirler.', rx + 22, 690, rw - 44, { size: 14, weight: 500, color: 'rgba(218,231,247,0.8)', lh: 1.48, maxLines: 3 });
}

// ---------------------------------------------------------------------------
// Füze güdümü simülasyonu: küçük ölçekli 2D PN
const PN_SIMS = (() => {
  const run = (N) => {
    const Vm = 380, Vt = 110, dt = 0.01;
    let mx = 0, my = 0, tgx = 2600, tgy = 900, mhx = 1, mhy = 0.15; // füze başlangıç heading
    const nm = Math.hypot(mhx, mhy); mhx /= nm; mhy /= nm;
    const path = [{ x: mx, y: my }];
    let prevLam = Math.atan2(tgy - my, tgx - mx);
    let t = 0, minR = 1e9; const rAtT = [];
    for (let i = 0; i < 4000; i++) {
      const rx = tgx - mx, ry = tgy - my; const R = Math.hypot(rx, ry);
      minR = Math.min(minR, R); rAtT.push([t, R]);
      if (R < 18 || t > 12) break;
      const lam = Math.atan2(ry, rx);
      const lamDot = (lam - prevLam) / dt; prevLam = lam;
      const Vc = -(rx * Math.cos(lam) + ry * Math.sin(lam)) * -Vm / R - 0; // yaklaşma hızı ≈ Vm·cos(...) - hedefin katkısı
      const VcApprox = (Vm * Math.cos(lam - Math.atan2(mhy, mhx)) - Vt * 0); // hedef +x yönünde? hedefi yukarı (kuzey) dediğimiz yönde hareket ettirelim
      // hedef hareketi aşağıda ayrıca uygulanır: hedef (0, +1) sabit yön (kuzey), hız Vt
      const Vc2 = Vm * Math.cos(lam - Math.atan2(mhy, mhx)) - Vt * Math.sin(lam);
      const aCmd = clamp(N * Math.max(0, Vc2) * lamDot, -160, 160); // m/s² limit
      // heading döndür (ivme dik)
      const mAng = Math.atan2(mhy, mhx); const newAng = mAng + (aCmd / Vm) * dt;
      mhx = Math.cos(newAng); mhy = Math.sin(newAng);
      mx += mhx * Vm * dt; my += mhy * Vm * dt;
      tgy += Vt * dt; // hedef kuzeye
      if (i % 4 === 0) path.push({ x: mx, y: my });
      t += dt;
    }
    return { N, path, minR, t, rAtT, tgt: { x: tgx, y: tgy } };
  };
  return { n1: run(1), n3: run(3), n4: run(4), n5: run(5) };
})();

function guidance(E) {
  head(E, 'Füze Güdümü: Oransal Seyrüsefer', 'Görüş hattının dönme hızını sıfırlamak çarpışma rotasına oturmaktır. Oransal seyrüsefer: a = N · Vc · λ̇. Dış güdüm iç otopilota ivme komutu verir.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // ---- SOL: angajman görseli
  const lx = 80, ly = 180, lw = 620, lh = 568;
  panel(E, lx, ly, lw, lh);
  pTitle(E, lx + 22, ly + 32, 'ANGAJMAN — oransal seyrüsefer (N = 4)', a2);
  // dünya koordinatları: x 0..4600 m → ekran x lx+30..lx+lw-30 ; y 0..2400 → ekran y
  const W2X = (x) => lx + 34 + (x / 4400) * (lw - 68);
  const W2Y = (y) => ly + lh - 50 - (y / 2200) * (lh - 130);
  // ızgara
  for (let gx = 0; gx <= 4000; gx += 1000) { D.line(c, W2X(gx), ly + 54, W2X(gx), ly + lh - 50, { color: 'rgba(255,255,255,0.05)', lw: 1 }); D.text(c, `${gx} m`, W2X(gx), ly + lh - 28, { size: 12.5, family: 'mono', color: 'rgba(210,224,244,0.45)', align: 'center' }); }
  for (let gy = 0; gy <= 2000; gy += 500) D.line(c, W2X(0), W2Y(gy), W2X(4200), W2Y(gy), { color: 'rgba(255,255,255,0.05)', lw: 1 });
  const sim = PN_SIMS.n4;
  // yörüngeler
  [[PN_SIMS.n1, withAlpha(bad, 0.7)], [sim, good], [PN_SIMS.n5, withAlpha(a2, 0.7)]].forEach(([s, col], i) => {
    series(E, { mx: W2X, my: W2Y }, s.path.map((p) => [p.x, p.y]), col, { lw: i === 1 ? 3.6 : 2.2, glow: i === 1 ? 10 : 0, dash: i === 1 ? null : [7, 6] });
  });
  // hedef (canlı hareket) ve füze (canlı)
  const tEnd = Math.max(sim.t, 0.5);
  const tc = mod(E.clock * 0.22, 1) * tEnd;
  const pidx = clamp(Math.round((tc / tEnd) * (sim.path.length - 1)), 0, sim.path.length - 1);
  const mp = sim.path[pidx];
  const tgx = 2600, tgy = 900 + 110 * tc;
  // hedef
  D.polygon(c, [[W2X(tgx), W2Y(tgy) - 13], [W2X(tgx) + 13, W2Y(tgy)], [W2X(tgx), W2Y(tgy) + 13], [W2X(tgx) - 13, W2Y(tgy)]], { fill: withAlpha(warn, 0.9), stroke: '#fff', lw: 1.4 });
  D.text(c, 'hedef', W2X(tgx) + 18, W2Y(tgy) + 5, { size: 14.5, family: 'mono', weight: 600, color: warn });
  // görüş hattı
  D.line(c, W2X(mp.x), W2Y(mp.y), W2X(tgx), W2Y(tgy), { color: withAlpha(a2, 0.65), lw: 2, dash: [6, 6] });
  // füze
  const nextP = sim.path[Math.min(sim.path.length - 1, pidx + 1)];
  const ang = Math.atan2(-(nextP.y - mp.y), nextP.x - mp.x);
  c.save(); c.translate(W2X(mp.x), W2Y(mp.y)); c.rotate(ang);
  D.polygon(c, [[20, 0], [-12, -8], [-6, 0], [-12, 8]], { fill: good, stroke: '#fff', lw: 1.4 });
  D.glowDot(c, 12, 0, 4, good, 12, 1);
  c.restore();
  // okuma
  D.panel(c, lx + 18, ly + 48, 250, 58, { fill: 'rgba(8,13,24,0.86)', stroke: withAlpha(a2, 0.35), r: 11 });
  D.text(c, `t = ${fmt(tc, 2)} sn   R = ${fmt(Math.hypot(tgx - mp.x, tgy - mp.y), 0)} m`, lx + 32, ly + 83, { size: 15.5, family: 'mono', weight: 600, color: '#f2f7fe' });
  D.text(c, 'N=1', lx + 474, ly + 32, { size: 12.5, family: 'mono', weight: 600, color: bad });
  D.text(c, 'N=4', lx + 522, ly + 32, { size: 12.5, family: 'mono', weight: 600, color: good });
  D.text(c, 'N=5', lx + 570, ly + 32, { size: 12.5, family: 'mono', weight: 600, color: a2 });

  // ---- SAĞ ÜST: kanun
  const rx = 724, rw = 796;
  panel(E, rx, 180, rw, 240);
  pTitle(E, rx + 22, 212, 'ORANSAL SEYRÜSEFER (PROPORTIONAL NAVIGATION)', a);
  formula(E, 'a_n = N · V_c · λ̇', rx + 24, 278, { size: 52, color: '#f6f9fe' });
  D.text(c, 'N: seyrüsefer sabiti (3–5)  ·  Vc: yaklaşma hızı  ·  λ̇: görüş hattı dönme hızı', rx + 24, 322, { size: 15.5, family: 'mono', weight: 600, color: withAlpha(a2, 0.88) });
  D.text(c, 'λ̇ → 0  ⇒  görüş hattı sabit  ⇒  çarpışma rotası', rx + 24, 358, { size: 22, family: 'display', weight: 600, color: good });
  D.text(c, 'ivme, hız vektörüne DİK uygulanır (yanal ivme); hız sabit kalır', rx + 24, 392, { size: 14.5, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.7)' });

  // ---- SAĞ ORTA: ıskalama mesafesi çubukları
  panel(E, rx, 432, rw, 176);
  pTitle(E, rx + 22, 464, 'ISKALAMA MESAFESİ vs SEYRÜSEFER SABİTİ N', warn);
  const bars = [[PN_SIMS.n1, bad, 'N = 1'], [PN_SIMS.n3, a, 'N = 3'], [PN_SIMS.n4, good, 'N = 4'], [PN_SIMS.n5, a2, 'N = 5']];
  const maxMiss = Math.max(...bars.map((b) => b[0].minR));
  bars.forEach((b, i) => {
    const y = 490 + i * 28;
    D.text(c, b[2], rx + 26, y + 14, { size: 16, family: 'mono', weight: 600, color: b[1] });
    const bx = rx + 104, bw = rw - 104 - 120;
    D.roundRect(c, bx, y, bw, 17, 7); c.fillStyle = 'rgba(255,255,255,0.07)'; c.fill();
    const w = Math.max(4, (b[0].minR / maxMiss) * bw);
    const g = c.createLinearGradient(bx, 0, bx + w, 0); g.addColorStop(0, withAlpha(b[1], 0.45)); g.addColorStop(1, b[1]);
    ctxRound(c, bx, y, w, 17, 7, g, b[1]);
    D.text(c, `${b[0].minR < 18 ? '✓ ' : ''}${fmt(b[0].minR, 1)} m`, rx + rw - 24, y + 14, { size: 15.5, family: 'mono', weight: 600, color: b[0].minR < 18 ? good : '#f2f7fe', align: 'right' });
  });

  // ---- SAĞ ALT: katmanlar
  panel(E, rx, 622, rw, 126);
  pTitle(E, rx + 22, 652, 'GÜDÜM + OTOPİLOT = İKİ KATMAN', a2);
  D.text(c, 'Güdüm (dış): hedef geometrisi → ivme komutu a_c', rx + 22, 690, { size: 16.5, family: 'display', weight: 600, color: good });
  D.text(c, 'Otopilot (iç): a_c → kanatçık/dümen; PID + ileri besleme; ivme–hız sınırı', rx + 22, 718, { size: 14.5, family: 'mono', color: 'rgba(218,231,247,0.75)' });
}
function ctxRound(c, x, y, w, h, r, fill, glow) {
  c.save(); if (glow) { c.shadowColor = glow; c.shadowBlur = 10; }
  D.roundRect(c, x, y, w, h, r); c.fillStyle = fill; c.fill(); c.restore();
}

// ---------------------------------------------------------------------------
// 4) Otopilot: attitude hold simülasyonu
const AUTO = (() => {
  // θ'' + 0.9θ' = u + d(t) ; d: ani rüzgâr (t=2.5..3.3) ; PD otopilot u = -Kp θ - Kd θ'
  const run = (auto) => {
    const kp = auto ? 9 : 0, kd = auto ? 4.2 : 0;
    const out = rk4((t, s) => {
      const [th, w] = s; const d = (t > 2.5 && t < 3.4) ? 7.5 * Math.sin(Math.PI * (t - 2.5) / 0.9) : 0;
      const u = auto ? clamp(-kp * th - kd * w, -12, 12) : 0;
      return [w, -0.9 * w + u + d];
    }, [0.02, 0], 0, 6, 0.004, true);
    return out.map((o) => [o.t, o.x[0]]);
  };
  return { on: run(true), off: run(false) };
})();

function autopilot(E) {
  head(E, 'Otopilot: Gökyüzünde PID', 'Havadaki türbülans bir bozucudur; otopilot jiroskop ve hava verisiyle tutuş açısını korur. Kaskad, kazanç zamanlama ve bumpless transfer bir arada çalışır.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // ---- SOL ÜST: gerçek fotoğraf (Bayraktar TB2)
  photo(E, 'img/history/bayraktar-tb2.webp', 80, 180, 620, 248, { badge: 'OTONOM İHA · BAYRAKTAR TB2', caption: 'Bayraktar TB2 · Wikimedia Commons', alignY: 0.42 });
  D.text(c, 'Foto: Bayhaluk · CC BY-SA 4.0', 80, 446, { size: 12, family: 'mono', color: 'rgba(204,220,242,0.5)' });

  // ---- SOL ALT: yolculuğun özeti
  panel(E, 80, 470, 620, 278);
  pTitle(E, 102, 502, 'SIFIRDAN KONTROLE — YOLCULUĞUN ÖZETİ', a);
  const sum = [
    ['01 · Model', 'Sistem → ODE → transfer fonksiyonu / durum uzayı', a2],
    ['02 · Analiz', 'Kutuplar, Routh, kök yer eğrisi, Bode/Nyquist', a],
    ['03 · Tasarım', 'PID, filtre, anti-windup; kaskad, ileri besleme, zamanlama', good],
    ['04 · Modern', 'Durum geri beslemesi, LQR, gözlemci ve Kalman filtresi', warn],
  ];
  sum.forEach((r, i) => {
    const y = 538 + i * 50;
    D.text(c, r[0], 104, y, { size: 17.5, family: 'display', weight: 600, color: r[2] });
    D.text(c, r[1], 252, y, { size: 14.5, weight: 500, color: 'rgba(224,235,249,0.84)', maxWidth: 428 });
    if (i < 3) D.line(c, 104, y + 17, 678, y + 17, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });
  D.text(c, 'Soru: Çıktı ölçülüyor mu? Hata geri besleniyor mu? Kararlılık?', 102, 738, { size: 13.5, family: 'mono', weight: 600, color: withAlpha(good, 0.86) });

  // ---- SAĞ ÜST: yapay ufuk (attitude indicator) canlı
  const rx = 724, rw = 796;
  const gh = 260;
  panel(E, rx, 180, rw, gh, { fill: 'rgba(8,14,26,0.82)' });
  pTitle(E, rx + 22, 212, 'TUTUŞ AÇISI (PITCH) — bozucu rüzgârda otopilot', a2);
  // simülasyondan anlık açı
  const tc = mod(E.clock * 0.36, 1.04) * 6;
  const iC = clamp(Math.round(tc / 0.004), 0, AUTO.on.length - 1);
  const thOn = AUTO.on[iC][1] * 4.2; // dereceye abartılı ölçek
  const thOff = clamp(AUTO.off[iC][1] * 4.2, -28, 28);
  // iki mini yapay ufuk: sol açık çevrim, sağ otopilot
  const drawHorizon = (cx, cy, R, ang, label, col, ok) => {
    c.save();
    c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.clip();
    c.fillStyle = '#0d2742'; c.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    c.translate(cx, cy); c.rotate(ang * Math.PI / 180);
    c.fillStyle = '#3a2c1f'; c.fillRect(-R * 1.6, 0, R * 3.2, R * 1.6);
    c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-R, 0); c.lineTo(R, 0); c.stroke();
    for (let k = -2; k <= 2; k++) { if (k === 0) continue; c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-R * 0.38, k * R * 0.28); c.lineTo(R * 0.38, k * R * 0.28); c.stroke(); }
    c.restore();
    D.circle(c, cx, cy, R, { stroke: withAlpha(col, 0.85), lw: 3.4 });
    // uçak sembolü
    D.line(c, cx - 34, cy, cx - 10, cy, { color: '#fff', lw: 4 }); D.line(c, cx + 10, cy, cx + 34, cy, { color: '#fff', lw: 4 });
    D.circle(c, cx, cy, 5, { fill: '#fff' });
    D.text(c, label, cx, cy + R + 26, { size: 15, family: 'mono', weight: 600, color: col, align: 'center' });
    D.text(c, `${ang > 0 ? '+' : ''}${fmt(ang, 1)}°`, cx, cy - R - 12, { size: 20, family: 'display', weight: 600, color: col, align: 'center' });
    // ölçek çizgileri
    for (let k = -3; k <= 3; k++) { if (k === 0) continue; const yy = cy + k * 24; D.line(c, cx - R - 10, yy, cx - R - 2, yy, { color: 'rgba(255,255,255,0.25)', lw: 1.4 }); }
  };
  drawHorizon(rx + 136, 328, 78, thOff, 'otopilot KAPALI', bad);
  drawHorizon(rx + 356, 328, 78, thOn, 'otopilot AÇIK (PID)', good);
  // sağda açıklama
  D.paragraph(c, 'Ani rüzgâr (t = 2,5–3,4 sn) burun tutuşunu bozar. Otopilot: jiroskopla açı ve açısal hızı ölçer, PID ile elevatörü sürer; hıza göre kazanç zamanlar.', rx + 472, 292, 300, { size: 14, weight: 500, color: 'rgba(218,231,247,0.8)', lh: 1.48, maxLines: 5 });
  D.text(c, 'PID + kazanç zamanlama', rx + 472, 392, { size: 17, family: 'display', weight: 600, color: good });

  // ---- SAĞ ALT: tutuş açısı grafiği
  const g = chart(E, { x: rx, y: 452, w: rw, h: 296, xMin: 0, xMax: 6, yMin: -20, yMax: 20, xTicks: 6, yTicks: 4, title: 'TUTUŞ AÇISI SAPMASI θ(t) — bozucu rüzgâr altında', accent: good, padT: 46, padB: 48, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 0) });
  D.text(c, '— kapalı', 1272, 481, { size: 13, family: 'mono', weight: 600, color: bad });
  D.text(c, '— otopilot açık', 1350, 481, { size: 13, family: 'mono', weight: 600, color: good });
  refY(E, g, 0, 'rgba(255,255,255,0.3)', 'hedef tutuş', { dash: [5, 6], right: true });
  c.save(); c.fillStyle = withAlpha(warn, 0.08); c.fillRect(g.mx(2.5), g.py0, g.mx(3.4) - g.mx(2.5), g.ph); c.restore();
  D.text(c, 'rüzgâr', g.mx(2.95), g.py0 + 18, { size: 14, family: 'mono', weight: 600, color: warn, align: 'center' });
  const deg = (arr) => arr.map(([t, v]) => [t, v * 4.2]);
  series(E, g, deg(AUTO.off), bad, { lw: 2.8, dash: [8, 6] });
  series(E, g, deg(AUTO.on), good, { lw: 3.6, glow: 12 });
  cursor(E, g, tc, [{ y: thOn, color: good, clamp: [-20, 20] }, { y: thOff, color: bad, clamp: [-20,20] }], { color: a2, label: `t=${fmt(tc, 2)} sn` });
}

export function renderCh12(E) {
  if (E.sc === 0) gimbal(E);
  else if (E.sc === 1) quadrotor(E);
  else if (E.sc === 2) guidance(E);
  else autopilot(E);
}
