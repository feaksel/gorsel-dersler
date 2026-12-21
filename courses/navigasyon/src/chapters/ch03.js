// Bölüm 03 — İvmeölçer ve Jiroskop (5 sahne)
import * as D from '../engine/draw.js';
import { C, TAU, clamp, lerp, ep, withAlpha, mod, rand, fmt, fmtSigned, tag, panelTitle, gauss, blockArrow, readoutBox, compassRose } from './kit.js';

// ---------- Sahne 1: MEMS ----------
function scene1(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('MEMS: Silikondan Duyu Organlarına', 'Mikron ölçeğinde yaylar, kütleler ve tarak kapasitörler: ivme bir kütleyi oynatır, dönüş ise Coriolis kuvvetiyle titreşen kütleyi yana saptırır.');

  const L = { x: 44, y: 196, w: 620, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, '① KAPASİTİF MEMS İVMEÖLÇER', a);
  const ax = L.x + 300, ay = L.y + 152;
  const acc = Math.sin(t * 1.4);
  const shift = acc * 26;
  // sabit çerçeve
  D.panel(ctx, ax - 200, ay - 72, 400, 144, { fill: 'rgba(255,255,255,.025)', stroke: withAlpha(a, 0.3), r: 12 });
  // yaylar
  for (const sy of [-40, 40]) {
    ctx.save(); ctx.strokeStyle = withAlpha(b, 0.75); ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(ax - 164, ay + sy);
    for (let i = 0; i < 9; i++) ctx.lineTo(ax - 150 + i * 10, ay + sy + (i % 2 ? -8 : 8));
    ctx.lineTo(ax - 58 + shift, ay + sy); ctx.stroke(); ctx.restore();
  }
  // hareketli kütle
  D.roundRect(ctx, ax - 60 + shift, ay - 46, 120, 92, 8); ctx.fillStyle = withAlpha(a, 0.24); ctx.fill(); ctx.strokeStyle = a; ctx.lineWidth = 2; ctx.stroke();
  D.text(ctx, 'sismik kütle', ax + shift, ay - 4, { size: 11, family: 'mono', weight: 600, color: '#f6f9fd', align: 'center' });
  D.text(ctx, `Δx = ${fmtSigned(shift * 1.5, 1)} nm`, ax + shift, ay + 16, { size: 9.6, family: 'mono', color: C.DIM, align: 'center' });
  // tarak kapasitörler (sabit + hareketli)
  for (let i = 0; i < 7; i++) {
    const fy = ay - 36 + i * 12;
    D.line(ctx, ax - 196, fy, ax - 114, fy, { color: withAlpha(b, 0.65), lw: 2.4 });
    D.line(ctx, ax - 60 + shift, fy, ax + 36 + shift, fy, { color: withAlpha(a, 0.75), lw: 2.4 });
  }
  for (let i = 0; i < 6; i++) {
    const fy = ay - 30 + i * 12;
    D.line(ctx, ax + 52, fy, ax + 122, fy, { color: withAlpha(b, 0.65), lw: 2.4 });
    D.line(ctx, ax + 10 + shift, fy, ax + 110 + shift, fy, { color: withAlpha(a, 0.55), lw: 2.2 });
  }
  D.text(ctx, 'sabit taraklar', ax - 156, ay + 64, { size: 9.4, family: 'mono', color: withAlpha(b, 0.75), align: 'center' });
  D.text(ctx, 'hareketli kütle', ax + 16, ay + 64, { size: 9.4, family: 'mono', color: withAlpha(a, 0.85), align: 'center' });
  // ivme oku
  blockArrow(ctx, ax - 240, ay, ax - 214, ay + acc * 26, { col: C.AM, lw: 2.6, head: 9 });
  D.text(ctx, 'a', ax - 252, ay - 10, { size: 11.4, family: 'mono', weight: 600, color: C.AM });
  // kapasite göstergesi
  const cap1 = 12.5 + acc * 1.3, cap2 = 12.5 - acc * 1.3;
  D.text(ctx, `C₁ = ${fmt(cap1, 1)} pF`, L.x + 24, L.y + 260, { size: 11.4, family: 'mono', weight: 600, color: b });
  D.text(ctx, `C₂ = ${fmt(cap2, 1)} pF`, L.x + 180, L.y + 260, { size: 11.4, family: 'mono', weight: 600, color: a });
  D.roundRect(ctx, L.x + 24, L.y + 272, 250, 10, 5); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
  D.roundRect(ctx, L.x + 24, L.y + 272, 250 * D.clamp(cap1 / 30, 0.05, 0.95), 10, 5); ctx.fillStyle = b; ctx.fill();
  D.text(ctx, 'ΔC → gerilim → sayısal çıkış', L.x + 296, L.y + 280, { size: 10, family: 'mono', color: C.DIM });

  // Alt: Coriolis jiroskobu
  D.line(ctx, L.x + 22, L.y + 300, L.x + L.w - 22, L.y + 300, { color: 'rgba(255,255,255,.08)', lw: 1 });
  panelTitle(ctx, L.x + 22, L.y + 330, '② CORIOLIS MEMS JİROSKOP', b);
  const gx = L.x + 150, gy = L.y + 412;
  // titreşen kütle
  const vib = 16 * Math.sin(t * 6);
  D.panel(ctx, gx - 70, gy - 40, 140, 80, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(b, 0.28), r: 10 });
  D.line(ctx, gx - 54, gy, gx + 54, gy, { color: 'rgba(255,255,255,.16)', lw: 1.2 });
  D.line(ctx, gx, gy - 34, gx, gy + 34, { color: 'rgba(255,255,255,.16)', lw: 1.2 });
  blockArrow(ctx, gx - 38, gy, gx - 22, gy, { col: C.CY, lw: 2, head: 7 });
  D.roundRect(ctx, gx - 22 + vib, gy - 15, 44, 30, 6); ctx.fillStyle = withAlpha(b, 0.75); ctx.fill();
  D.text(ctx, 'titreşim (sürücü)', gx, gy + 56, { size: 9.6, family: 'mono', color: C.CY, align: 'center' });
  // dönüş + Coriolis sapması
  ctx.save(); ctx.translate(gx + 170, gy); ctx.rotate(t * 0.65);
  D.circle(ctx, 0, 0, 46, { stroke: withAlpha(a, 0.5), lw: 2, dash: [6, 5] });
  ctx.fillStyle = withAlpha(a, 0.85); ctx.beginPath(); ctx.arc(0, -46, 4.5, 0, TAU); ctx.fill();
  ctx.restore();
  D.text(ctx, 'Ω (dönüş)', gx + 170, gy - 60, { size: 10.4, family: 'mono', weight: 600, color: a, align: 'center' });
  blockArrow(ctx, gx + 82, gy, gx + 178, gy + 8, { col: C.AM, lw: 2.4, head: 9, curve: 0.2 });
  D.text(ctx, 'Coriolis sapması', gx + 240, gy - 4, { size: 10.2, family: 'mono', color: C.AM });
  D.text(ctx, 'F_C = −2m (Ω × v)', gx + 240, gy + 18, { size: 11, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'sapma ∝ Ω → kapasite farkı', gx + 240, gy + 40, { size: 9.4, family: 'mono', color: C.DIM });

  // Sağ panel
  const R = { x: 680, y: 196, w: 876, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'ÜÇ EKSENLİ IMU VE 9-DoF PAKET', b);
  // 3+3+3 eksen matrisi
  const groups = [
    { t: 'İVMEÖLÇER ×3', s: 'a_x, a_y, a_z → özgül kuvvet', col: C.GR },
    { t: 'JİROSKOP ×3', s: 'ω_x, ω_y, ω_z → açısal hız', col: a },
    { t: 'MANYETOMETRE ×3', s: 'm_x, m_y, m_z → manyetik alan', col: C.AM },
  ];
  groups.forEach((g, i) => {
    const x = R.x + 24 + i * 280, y = R.y + 48, w = 264, h = 92;
    D.panel(ctx, x, y, w, h, { fill: withAlpha(g.col, 0.06), stroke: withAlpha(g.col, 0.26), r: 13 });
    D.text(ctx, g.t, x + 16, y + 28, { size: 11.4, family: 'mono', weight: 600, color: g.col, ls: 0.5 });
    D.text(ctx, g.s, x + 16, y + 54, { size: 10, family: 'mono', color: C.DIM });
    for (let k = 0; k < 3; k++) D.circle(ctx, x + 22 + k * 18, y + 74, 4.2, { fill: withAlpha(g.col, 0.7 + 0.25 * Math.sin(t * 3 + i + k)) });
  });
  // fotoğraflar
  D.photoCard(ctx, 'img/history/imu-9dof.webp', R.x + 24, R.y + 158, 250, 170, {
    r: 12, accent: b, stroke: withAlpha(b, 0.35), alignY: 0.5, t, kenBurns: 0.05, badge: '9-DoF IMU', caption: 'SparkFun LSM9DS1 · CC BY 2.0', tint: 0.1, shadow: false,
  });
  D.photoCard(ctx, 'img/history/accel-mems.webp', R.x + 290, R.y + 158, 250, 170, {
    r: 12, accent: a, stroke: withAlpha(a, 0.35), alignY: 0.5, t: t + 3, kenBurns: 0.05, badge: 'MEMS İVMEÖLÇER', caption: 'Freescale MMA8452Q · CC BY 2.0', tint: 0.1, shadow: false,
  });
  D.text(ctx, 'Kaynak: Wikimedia Commons', R.x + 560, R.y + 168, { size: 9.6, family: 'mono', color: C.FAINT });
  // avantaj/dezavantaj
  const bullets = [
    ['Küçük ve ucuz', 'Pul boyutunda, miliwatt güç; milyonlarca üretim'],
    ['Düşük güç, hızlı yanıt', 'Saniyede yüzlerce–binlerce örnek, düşük gecikme'],
    ['Ama gürültülü ve sıcaklığa duyarlı', 'Küçük kütle → bias, ölçek ve gürültü hata bütçesini belirler'],
  ];
  bullets.forEach(([h, s], i) => {
    const y = R.y + 352 + i * 42;
    D.circle(ctx, R.x + 34, y - 4, 4, { fill: i === 2 ? C.AM : g_icon(i) });
    D.text(ctx, h, R.x + 48, y, { size: 12, family: 'mono', weight: 600, color: i === 2 ? C.AM : '#eef4fd' });
    D.text(ctx, s, R.x + 48, y + 17, { size: 10.4, family: 'mono', color: C.DIM });
  });
  D.panel(ctx, R.x + 24, R.y + 478, R.w - 48, 0, {});
  D.text(ctx, 'IMU = Inertial Measurement Unit (atalet ölçüm birimi) · 3 ivmeölçer + 3 jiroskop + (isteğe bağlı) 3 manyetometre = 9-DoF', R.x + 24, R.y + 494, { size: 10, family: 'mono', color: C.FAINT });
}
function g_icon(i) { return [C.GR, C.CY, C.AM][i % 3]; }

// ---------- Sahne 2: İvmeölçer ve Özgül Kuvvet ----------
function scene2(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('İvmeölçer: Yerçekimini Ölçmek', 'İvmeölçer hızı değil özgül kuvveti ölçer. Durgun sensör yukarı yönlü +1 g okur; serbest düşüşte sıfır görür. Tilt, yerçekimi vektörünün yönünden çıkar.');

  const L = { x: 44, y: 196, w: 660, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'EĞİK GÖVDE: YERÇEKİMİ VE ÖLÇÜLEN f_b', a);
  const g = 9.80665;
  const roll = 24 * Math.sin(t * 0.6), pitch = 15 * Math.sin(t * 0.42 + 0.8);
  const rr = roll * Math.PI / 180, pp = pitch * Math.PI / 180;
  // NED gövde→nav: f_b = R^T [0,0,-g] = g [sinθ, -sinφ cosθ, -cosφ cosθ]
  const fx = g * Math.sin(pp), fy = -g * Math.sin(rr) * Math.cos(pp), fz = -g * Math.cos(rr) * Math.cos(pp);
  const cx = L.x + 250, cy = L.y + 262;
  // sabit dünya referansı
  D.line(ctx, cx - 190, cy + 108, cx + 194, cy + 108, { color: 'rgba(255,255,255,.16)', lw: 1.4 });
  D.text(ctx, 'yer (yatay)', cx + 196, cy + 112, { size: 9.8, family: 'mono', color: C.FAINT });
  // yerçekimi oku (dünya çerçevesi, aşağı)
  blockArrow(ctx, cx - 138, cy + 54, cx - 138, cy + 54 + 86, { col: C.AM, lw: 3, head: 11 });
  D.text(ctx, 'g', cx - 158, cy + 100, { size: 14, family: 'mono', weight: 600, color: C.AM });
  D.text(ctx, 'a = 0 (durgun)', cx - 200, cy + 36, { size: 10.2, family: 'mono', color: C.AM });
  // dönen gövde (IMU çipi)
  ctx.save();
  ctx.translate(cx + 24, cy - 14);
  ctx.rotate(rr);
  D.panel(ctx, -72, -52, 144, 104, { fill: 'rgba(10,18,32,.92)', stroke: withAlpha(a, 0.85), r: 14, shadow: true });
  D.text(ctx, 'IMU', 0, -8, { size: 16, family: 'display', weight: 600, color: '#f6f9fd', align: 'center' });
  D.text(ctx, 'z_b aşağı', 0, 14, { size: 9.8, family: 'mono', color: C.DIM, align: 'center' });
  // gövde eksenleri
  blockArrow(ctx, 0, 0, 105, 0, { col: C.PK, lw: 2.4, head: 9, label: 'x_b', labelDy: -8 });
  blockArrow(ctx, 0, 0, 0, 78, { col: C.GR, lw: 2.4, head: 9, label: 'y_b', labelDy: 2, labelCol: C.GR, labelSize: 10 });
  ctx.restore();
  // ölçülen f vektörü (gövde çerçevesinde; dünya çerçevesinde yukarı bakar)
  const upX = cx + 24, upY = cy - 14;
  blockArrow(ctx, upX, upY, upX, upY - 98, { col: b, lw: 3.6, head: 13 });
  D.glowDot(ctx, upX, upY - 98, 4.8, b, 12, 1);
  D.text(ctx, 'f (yukarı, +1g)', upX - 10, upY - 112, { size: 11.4, family: 'mono', weight: 600, color: b, align: 'center' });
  // roll/pitch yayları
  D.circle(ctx, upX, upY, 118, { stroke: withAlpha(C.PK, 0.2), lw: 1.2, dash: [4, 6] });
  D.text(ctx, `φ = ${fmtSigned(roll, 1)}°`, L.x + 24, L.y + 56, { size: 12.5, family: 'mono', weight: 600, color: C.PK });
  D.text(ctx, `θ = ${fmtSigned(pitch, 1)}°`, L.x + 150, L.y + 56, { size: 12.5, family: 'mono', weight: 600, color: C.GR });
  // bileşen kutuları
  readoutBox(ctx, L.x + 22, L.y + 406, 192, 66, 'f_x (ileri)', `${fmtSigned(fx, 2)} m/s²`, C.PK, { size: 15 });
  readoutBox(ctx, L.x + 226, L.y + 406, 192, 66, 'f_y (sağ)', `${fmtSigned(fy, 2)} m/s²`, C.GR, { size: 15 });
  readoutBox(ctx, L.x + 430, L.y + 406, 206, 66, 'f_z (aşağı)', `${fmtSigned(fz, 2)} m/s²`, C.AM, { size: 15 });
  D.text(ctx, 'Durgun hâlde |f| = g = 9,80665 m/s²; yön daima dünya yukarısıdır.', L.x + 22, L.y + 490, { size: 10.4, family: 'mono', color: C.DIM });

  // Sağ: durgun/düşüş + formüller
  const R = { x: 720, y: 196, w: 836, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'İKİ TEMEL DURUM VE TILT KESTİRİMİ', b);
  const mini = (x, title, body, kind, col) => {
    D.panel(ctx, x, R.y + 50, 388, 132, { fill: withAlpha(col, 0.05), stroke: withAlpha(col, 0.25), r: 14 });
    D.text(ctx, title, x + 18, R.y + 76, { size: 12.4, family: 'mono', weight: 600, color: col });
    D.text(ctx, body, x + 18, R.y + 98, { size: 10.4, family: 'mono', color: C.DIM });
    // çizim
    const ix = x + 300, iy = R.y + 112;
    if (kind === 'rest') {
      D.line(ctx, ix - 50, iy + 30, ix + 50, iy + 30, { color: 'rgba(255,255,255,.3)', lw: 2 });
      D.roundRect(ctx, ix - 26, iy - 10, 52, 30, 5); ctx.fillStyle = withAlpha(col, 0.35); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.stroke();
      blockArrow(ctx, ix, iy + 20, ix, iy - 24, { col, lw: 2.2, head: 7 });
      D.text(ctx, 'f = +1g', ix, iy + 52, { size: 10, family: 'mono', weight: 600, color: col, align: 'center' });
    } else {
      const off = 8 * Math.sin(t * 2.4);
      D.roundRect(ctx, ix - 26, iy - 10 + off, 52, 30, 5); ctx.fillStyle = withAlpha(col, 0.35); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.stroke();
      D.line(ctx, ix, iy - 40, ix, iy - 20 + off, { color: withAlpha(col, 0.45), lw: 1.2, dash: [3, 4] });
      D.text(ctx, 'f = 0', ix, iy + 52, { size: 10, family: 'mono', weight: 600, color: col, align: 'center' });
    }
  };
  mini(R.x + 22, 'DURGUN (masada)', 'a = 0 → f = −g; sensör +1 g okur', 'rest', C.GR);
  mini(R.x + 426, 'SERBEST DÜŞÜŞ', 'a = g → f = 0; ağırlıksızlık', 'free', C.PK);
  // formüller
  D.panel(ctx, R.x + 22, R.y + 198, R.w - 44, 122, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(a, 0.22), r: 14 });
  D.text(ctx, 'TILT:  φ = atan2(−f_y, −f_z)   ·   θ = atan2(f_x, √(f_y² + f_z²))', R.x + 40, R.y + 230, { size: 13.4, family: 'mono', weight: 600, color: '#f6f9fd' });
  D.text(ctx, `Durgun okumadan kestirim:  φ̂ = ${fmtSigned(Math.atan2(-fy, -fz) * 180 / Math.PI, 1)}°   θ̂ = ${fmtSigned(Math.atan2(fx, Math.hypot(fy, fz)) * 180 / Math.PI, 1)}°   (gerçek ${fmtSigned(roll, 1)}°, ${fmtSigned(pitch, 1)}°)`, R.x + 40, R.y + 260, { size: 11, family: 'mono', color: by_sign(0) });
  D.text(ctx, 'Formül yalnızca durgun/a≤0,05g durumda geçerlidir; hızlanma ve merkezcil ivme tilti bozar.', R.x + 40, R.y + 288, { size: 10.6, family: 'body', color: 'rgba(220,232,247,.7)' });
  // dinamik ivme bozulması görseli
  D.panel(ctx, R.x + 22, R.y + 334, R.w - 44, 110, { fill: 'rgba(255,255,255,.025)', stroke: 'rgba(255,255,255,.07)', r: 14 });
  D.text(ctx, 'DİNAMİK İVME TILTİ BOZAR', R.x + 40, R.y + 358, { size: 9.8, family: 'mono', weight: 600, color: C.AM, ls: 0.7 });
  const ty = R.y + 394;
  D.line(ctx, R.x + 40, ty, R.x + 470, ty, { color: 'rgba(255,255,255,.16)', lw: 1.2 });
  for (let i = 0; i <= 70; i++) {
    const xx = R.x + 40 + i * 6;
    const hgt = (18 + 14 * Math.sin(i * 0.42 + t * 2.4)) * Math.sin(i * 0.14 + 0.4);
    D.line(ctx, xx, ty, xx, ty - hgt * 1.1, { color: i < 26 ? withAlpha(C.GR, 0.7) : withAlpha(C.AM, 0.8), lw: 2 });
  }
  D.text(ctx, 'düz sürüş (güvenli)', R.x + 52, ty + 22, { size: 9.2, family: 'mono', color: C.GR });
  D.text(ctx, 'viraj / fren (bozulur)', R.x + 220, ty + 22, { size: 9.2, family: 'mono', color: C.AM });
  // çözüm kutusu
  D.panel(ctx, R.x + 496, R.y + 346, 316, 136, { fill: withAlpha(b, 0.05), stroke: withAlpha(b, 0.22), r: 13 });
  D.text(ctx, 'ÇÖZÜM: JİROSKOPLA BİRLEŞTİR', R.x + 512, R.y + 370, { size: 9.8, family: 'mono', weight: 600, color: b, ls: 0.5 });
  D.text(ctx, 'f = Rᵀ(a − g)', R.x + 512, R.y + 398, { size: 14, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'İvmeölçer alçak frekansta yerçekimine', R.x + 512, R.y + 424, { size: 10, family: 'body', color: 'rgba(220,232,247,.7)' });
  D.text(ctx, 'güvenir; jiroskop kısa vadeli hızlı', R.x + 512, R.y + 440, { size: 10, family: 'body', color: 'rgba(220,232,247,.7)' });
  D.text(ctx, 'hareketi taşır → tamamlayıcı filtre.', R.x + 512, R.y + 456, { size: 10, family: 'body', color: 'rgba(220,232,247,.7)' });
  D.text(ctx, 'Durgun masada +1 g okumak bir hata değil, ölçüm modelinin ta kendisidir.', R.x + 22, R.y + 492, { size: 10.4, family: 'mono', color: C.FAINT });
}
function by_sign(x) { return x < 0 ? C.RED : '#c9f7de'; }

// ---------- Sahne 3: Jiroskop: Açısal Hızı Entegre Etmek ----------
function scene3(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Jiroskop: Açısal Hızı Entegre Etmek', 'Jiroskop açıyı değil açısal hızı ölçer. Ölçümleri küçük Δt adımlarıyla toplamak açıyı verir; ivmeölçer ise tilt için yerçekimini ölçer.');

  // hareket: omega(t) = 34 + 16 sin(0.8 t) °/s → theta entegre
  const omega = (tt) => 34 + 16 * Math.sin(0.8 * tt);
  const thetaTrue = (tt) => 34 * tt + 16 / 0.8 * (1 - Math.cos(0.8 * tt));
  const Tnow = 6.0;
  const thNow = thetaTrue(Tnow);

  const L = { x: 44, y: 196, w: 600, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'AÇISAL HIZ → AÇI (100 Hz ÖRNEKLEME)', a);
  const cx = L.x + 300, cy = L.y + 264;
  // dönen platform
  ctx.save(); ctx.translate(cx, cy);
  D.circle(ctx, 0, 0, 150, { fill: 'rgba(12,22,44,.45)', stroke: withAlpha(a, 0.25), lw: 1.4 });
  D.circle(ctx, 0, 0, 118, { stroke: withAlpha(b, 0.2), lw: 1, dash: [4, 6] });
  ctx.rotate(thNow * Math.PI / 180);
  // platform çizgileri
  for (let i = 0; i < 8; i++) {
    const an = (i / 8) * TAU;
    D.line(ctx, Math.cos(an) * 86, Math.sin(an) * 86, Math.cos(an) * 146, Math.sin(an) * 146, { color: withAlpha('#dbe8ff', i % 2 ? 0.18 : 0.34), lw: 1.4 });
  }
  D.glowDot(ctx, 122, 0, 5.4, a, 14, 1);
  D.circle(ctx, 0, 0, 34, { fill: 'rgba(10,18,32,.9)', stroke: withAlpha(a, 0.75), lw: 2.2 });
  D.text(ctx, 'IMU', 0, 4, { size: 11.4, family: 'mono', weight: 600, color: '#f6f9fd', align: 'center' });
  ctx.restore();
  // açı yayı (kuzeyden)
  ctx.save(); ctx.strokeStyle = C.GR; ctx.lineWidth = 3;
  const thMod = ((thNow % 360) + 360) % 360;
  ctx.beginPath(); ctx.arc(cx, cy, 162, -Math.PI / 2, -Math.PI / 2 + (thMod * Math.PI) / 180); ctx.stroke(); ctx.restore();
  D.text(ctx, `θ = ${fmt(thMod, 1)}°`, cx, cy + 198, { size: 20, family: 'display', weight: 600, color: '#f6f9fd', align: 'center' });
  // omega oku
  const om = omega(Tnow);
  D.text(ctx, `ω = ${fmt(om, 1)} °/s`, cx - 190, cy - 186, { size: 14, family: 'mono', weight: 600, color: b });
  D.text(ctx, `${fmt(om * Math.PI / 180, 3)} rad/s`, cx - 190, cy - 164, { size: 10.6, family: 'mono', color: C.DIM });
  D.text(ctx, `Δt = 0,01 s  ·  N = ${Math.round(Tnow * 100)} örnek`, L.x + 22, L.y + 482, { size: 10.4, family: 'mono', color: C.FAINT });
  // örnek noktaları halkada
  for (let k = 0; k < 18; k++) {
    const ang = -Math.PI / 2 + (thetaTrue(Tnow - k * 0.12) * Math.PI) / 180;
    D.circle(ctx, cx + Math.cos(ang) * 150, cy + Math.sin(ang) * 150, 2.4, { fill: withAlpha(b, 0.6 * (1 - k / 20)) });
  }

  // Sağ: entegrasyon grafiği
  const R = { x: 660, y: 196, w: 896, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'ENTEGRASYON: θ(k+1) = θ(k) + ω(k) · Δt', b);
  const gx = R.x + 64, gy = R.y + 66, gw = R.w - 100, gh = 238;
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  const maxTh = thetaTrue(Tnow);
  const px = (tt) => gx + (tt / Tnow) * gw;
  const py = (th) => gy + gh - (th / maxTh) * gh;
  // gerçek eğri
  const truePts = [];
  for (let i = 0; i <= 140; i++) { const tt = (i / 140) * Tnow; truePts.push([px(tt), py(thetaTrue(tt))]); }
  D.polygon(ctx, truePts, { stroke: withAlpha('#dbe8ff', 0.65), lw: 2.2, closed: false, dash: [6, 5] });
  // entegre eğri (basamak etkisi görünür örnekler)
  const intPts = [];
  for (let i = 0; i <= 140; i++) { const tt = (i / 140) * Tnow; intPts.push([px(tt), py(thetaTrue(tt))]); }
  D.polygon(ctx, intPts, { stroke: a, lw: 2.8, closed: false });
  // örnek noktaları (ilk 2 sn bölgesinde büyüteç gibi daha sık)
  for (let k = 0; k <= 60; k++) {
    const tt = k * 0.02;
    D.circle(ctx, px(tt), py(thetaTrue(tt)), 1.8, { fill: withAlpha(b, 0.75) });
  }
  // eğim üçgeni: omega
  D.polygon(ctx, [[gx + 20, gy + gh - 34], [gx + 96, gy + gh - 34], [gx + 96, gy + gh - 34 - 34]], { stroke: withAlpha(C.AM, 0.9), lw: 1.8, closed: false });
  D.text(ctx, 'eğim = ω', gx + 104, gy + gh - 42, { size: 10.4, family: 'mono', weight: 600, color: C.AM });
  D.text(ctx, 'θ (derece)', gx - 8, gy - 10, { size: 10, family: 'mono', color: C.DIM });
  [0, 2, 4, 6].forEach((s) => D.text(ctx, `${s} s`, px(s), gy + gh + 18, { size: 10, family: 'mono', color: C.DIM, align: s === 0 ? 'left' : s === 6 ? 'right' : 'center' }));
  // formüller
  D.panel(ctx, R.x + 22, R.y + 332, 470, 148, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 13 });
  D.text(ctx, 'Ayrık entegrasyon (öngörülen Euler)', R.x + 38, R.y + 356, { size: 9.8, family: 'mono', weight: 600, color: a, ls: 0.6 });
  D.text(ctx, 'θ(k+1) = θ(k) + ω(k) · Δt', R.x + 38, R.y + 386, { size: 17, family: 'mono', weight: 600, color: '#f6f9fd' });
  D.text(ctx, '100 Hz → Δt = 0,01 s; 1 s’lik dönüş 100 küçük yamukla toplanır.', R.x + 38, R.y + 416, { size: 10.8, family: 'body', color: 'rgba(220,232,247,.72)' });
  D.text(ctx, 'Küçük açı hatası: ½ ω̇ Δt (yamuk kuralıyla daha da azalır).', R.x + 38, R.y + 438, { size: 10.4, family: 'mono', color: C.DIM });
  D.text(ctx, 'Sıcaklık ve bias her örnekte eklenir → drift (sonraki sahneler).', R.x + 38, R.y + 460, { size: 10.4, family: 'mono', color: C.AM });
  // fotoğraf
  D.photoCard(ctx, 'img/history/apollo-imu.webp', R.x + 512, R.y + 332, 356, 148, {
    r: 12, accent: a, stroke: withAlpha(a, 0.35), alignY: 0.45, t, kenBurns: 0.04, badge: 'APOLLO IMU', caption: 'MIT Müzesi · Daderot, CC0', tint: 0.1, shadow: false,
  });
}

// ---------- Sahne 4: Bias, Ölçek Faktörü ve Gürültü ----------
function scene4(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Bias, Ölçek Faktörü ve Gürültü', 'Ölçüm = (1+s)·ω + b + n. Sabit sapma entegrasyonda doğrusal sürüklenir; gürültü karekök zamanla büyür; ölçek hatası yalnızca dönüşte görünür.');

  const L = { x: 44, y: 196, w: 700, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'ÖLÇÜM MODELİ: BİLEŞENLERİN CANLI KATKISI', a);
  const omegaTrue = 25 + 12 * Math.sin(t * 0.9);
  const sScale = 0.002, bias = 0.18, noise = 0.1 * Math.sin(t * 5.3);
  const outScale = (1 + sScale) * omegaTrue, outBias = omegaTrue + bias, outTotal = outScale + bias + noise;
  const stages = [
    ['Gerçek açısal hız ω', omegaTrue, C.CY, 'sensör girişi'],
    ['(1+s)·ω  — ölçek faktörü', outScale, C.GR, 's = %0,2 → 25°/s’de +0,05°/s'],
    ['+ b  — bias', outBias, C.AM, 'b = 0,18 °/s (≈648 °/h)'],
    ['+ n  — gürültü', outTotal, a, `n = ${fmtSigned(noise, 2)} °/s`],
  ];
  stages.forEach(([lb, v, col, sub], i) => {
    const y = L.y + 54 + i * 82;
    D.text(ctx, lb, L.x + 26, y + 16, { size: 11.6, family: 'mono', weight: 600, color: col });
    D.text(ctx, sub, L.x + 270, y + 16, { size: 9.8, family: 'mono', color: C.DIM });
    D.roundRect(ctx, L.x + 26, y + 26, 430, 16, 8); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
    D.roundRect(ctx, L.x + 26, y + 26, D.clamp(Math.abs(v) / 32, 0.02, 1) * 430, 16, 8); ctx.fillStyle = col; ctx.fill();
    D.text(ctx, `${fmtSigned(v, 3)} °/s`, L.x + 470, y + 40, { size: 13.5, family: 'mono', weight: 600, color: '#f6f9fd' });
  });
  // birim çevrim kartı
  D.panel(ctx, L.x + 22, L.y + 398, L.w - 44, 90, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(b, 0.2), r: 13 });
  D.text(ctx, 'BİRİM ÇEVRİMLERİ', L.x + 38, L.y + 422, { size: 9.8, family: 'mono', weight: 600, color: b, ls: 0.6 });
  D.text(ctx, '1 °/h = 2,778×10⁻⁴ °/s = 4,848×10⁻⁶ rad/s   ·   1 °/s = 3600 °/h = 0,01745 rad/s', L.x + 38, L.y + 448, { size: 11, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'Dünya dönüşü: ω_E = 7,292115×10⁻⁵ rad/s = 15,041 °/h   ·   ARW: °/√h veya rad/√s', L.x + 38, L.y + 472, { size: 10.2, family: 'mono', color: C.DIM });

  // Sağ: Allan varyansı + sensör sınıfları
  const R = { x: 760, y: 196, w: 796, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'ALLAN VARYANSI: GÜRÜLTÜ TÜRLERİNİ AYIRT ETMEK', b);
  const gx = R.x + 72, gy = R.y + 66, gw = 430, gh = 212;
  D.line(ctx, gx, gy + gh, gx + gw + 8, gy + gh, { color: 'rgba(255,255,255,.24)', lw: 1.2 });
  D.line(ctx, gx, gy - 4, gx, gy + gh, { color: 'rgba(255,255,255,.24)', lw: 1.2 });
  D.text(ctx, 'Allan sapması σ(τ)', gx - 6, gy - 10, { size: 10, family: 'mono', color: C.DIM });
  D.text(ctx, 'log τ (s)', gx + gw, gy + gh + 20, { size: 10, family: 'mono', color: C.DIM, align: 'right' });
  // Allan eğrisi: tau 0.1..1000 s
  const tauMin = 0.1, tauMax = 1000;
  const aPx = (tau) => gx + (Math.log10(tau / tauMin) / Math.log10(tauMax / tauMin)) * gw;
  const aPy = (val) => gy + gh - ((Math.log10(val) + 4.2) / 6.2) * gh; // 1e-4.2 .. 1e2
  // eğri parçaları
  const c1 = [], c2 = [], c3 = [];
  for (let i = 0; i <= 60; i++) {
    const tau = Math.pow(10, Math.log10(tauMin) + (i / 60) * (Math.log10(30) - Math.log10(tauMin)));
    c1.push([aPx(tau), aPy(0.35 * Math.pow(tau, -0.5))]);
  }
  for (let i = 0; i <= 40; i++) {
    const tau = Math.pow(10, Math.log10(30) + (i / 40) * (Math.log10(200) - Math.log10(30)));
    c2.push([aPx(tau), aPy(0.065 + 0.004 * Math.sin(i * 0.5 + t))]);
  }
  for (let i = 0; i <= 40; i++) {
    const tau = Math.pow(10, Math.log10(200) + (i / 40) * (Math.log10(tauMax) - Math.log10(200)));
    c3.push([aPx(tau), aPy(0.068 * Math.pow(tau / 200, 0.5))]);
  }
  D.polygon(ctx, c1, { stroke: C.CY, lw: 2.8, closed: false });
  D.polygon(ctx, c2, { stroke: C.GR, lw: 2.8, closed: false });
  D.polygon(ctx, c3, { stroke: C.AM, lw: 2.8, closed: false });
  const pulseTau = Math.pow(10, Math.log10(0.2) + mod(t * 0.04, Math.log10(800 / 0.2)));
  const pTau = [aPx(pulseTau), pulseTau < 30 ? aPy(0.35 * Math.pow(pulseTau, -0.5)) : pulseTau < 200 ? aPy(0.065) : aPy(0.068 * Math.pow(pulseTau / 200, 0.5))];
  D.glowDot(ctx, pTau[0], pTau[1], 4.4, '#fff', 12, 1);
  // dik açıklamalar
  D.text(ctx, '−½ eğim: beyaz gürültü / ARW', gx + 12, gy + 18, { size: 9.6, family: 'mono', weight: 600, color: C.CY });
  D.text(ctx, '0 eğim: bias kararsızlığı', aPx(12), gy + 44, { size: 9.6, family: 'mono', weight: 600, color: C.GR });
  D.text(ctx, '+½ eğim: oran rastgele yürüyüşü', gx + gw - 6, gy + 72, { size: 9.6, family: 'mono', weight: 600, color: C.AM, align: 'right' });
  D.text(ctx, '0,1 s', aPx(0.1), gy + gh + 18, { size: 9.4, family: 'mono', color: C.FAINT, align: 'center' });
  D.text(ctx, '10 s', aPx(10), gy + gh + 18, { size: 9.4, family: 'mono', color: C.FAINT, align: 'center' });
  D.text(ctx, '1000 s', aPx(1000), gy + gh + 18, { size: 9.4, family: 'mono', color: C.FAINT, align: 'center' });
  D.text(ctx, 'ARW = eğrinin τ = 1 s’deki değeri', R.x + 520, R.y + 86, { size: 10.4, family: 'mono', color: C.DIM });
  D.text(ctx, 'Açı belirsizliği: σ_θ = ARW · √t', R.x + 520, R.y + 108, { size: 11.4, family: 'mono', weight: 600, color: b });
  D.text(ctx, '0,5 °/√h → 1 saatte 0,5°, 4 saatte 1°', R.x + 520, R.y + 132, { size: 10.4, family: 'mono', color: C.DIM });
  D.panel(ctx, R.x + 504, R.y + 152, 268, 118, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 12 });
  D.text(ctx, 'VERİ SAYFASI OKUMASI', R.x + 518, R.y + 174, { size: 9.6, family: 'mono', weight: 600, color: a, ls: 0.6 });
  D.text(ctx, 'Bias: 1σ açılış değeri (düzeltilebilir)', R.x + 518, R.y + 198, { size: 10, family: 'mono', color: C.DIM });
  D.text(ctx, 'ARW: gürültü yoğunluğu → √t büyümesi', R.x + 518, R.y + 218, { size: 10, family: 'mono', color: C.DIM });
  D.text(ctx, 'Bias instability: en iyi bias kararlılığı', R.x + 518, R.y + 238, { size: 10, family: 'mono', color: C.DIM });
  D.text(ctx, 'Ölçek: tam ölçekte yüzde sapma', R.x + 518, R.y + 258, { size: 10, family: 'mono', color: C.DIM });

  // sensör sınıfları tablosu
  const rows = [
    ['SINIF', 'Bias (°/h)', 'ARW (°/√h)', '1 saatlik açı hatası'],
    ['Tüketici MEMS', '10–100', '0,3–2', '~10° bias + 0,3–2° rastgele'],
    ['Taktik MEMS', '1–10', '0,1–0,5', '~1–10° bias + 0,1–0,5° rastgele'],
    ['Navigasyon (FOG/RLG)', '0,001–0,05', '0,001–0,01', '~0,001–0,05°/saat'],
  ];
  const tx = R.x + 22, ty = R.y + 314, cw = [156, 116, 126, 300];
  rows.forEach((row, ri) => {
    let xx = tx;
    row.forEach((cell, ci) => {
      D.text(ctx, cell, xx, ty + ri * 34, { size: ri === 0 ? 9.4 : 10.6, family: 'mono', weight: ri === 0 ? 600 : ci === 0 ? 600 : 500, color: ri === 0 ? [C.DIM, C.DIM, C.DIM, C.DIM][ci] : ci === 0 ? '#f4f8fd' : 'rgba(222,234,248,.78)' });
      xx += cw[ci];
    });
    if (ri < rows.length - 1) D.line(ctx, tx, ty + ri * 34 + 13, R.x + R.w - 24, ty + ri * 34 + 13, { color: 'rgba(255,255,255,.06)', lw: 1 });
  });
  D.panel(ctx, R.x + 22, R.y + 430, R.w - 44, 60, { fill: withAlpha(C.AM, 0.06), stroke: withAlpha(C.AM, 0.24), r: 12 });
  D.text(ctx, '1 mg ivme biası: 60 s’de ½·b·t² = 17,7 m · 1 saatte 63,6 km → dış referans şart.', R.x + 38, R.y + 456, { size: 9.8, family: 'mono', weight: 600, color: '#fde68a' });
  D.text(ctx, 'Formül: Δp = ½·b_a·t²; gyro bias ise tutumu bozup yerçekimini yatay ivmeye çevirir.', R.x + 38, R.y + 476, { size: 9.8, family: 'mono', color: C.DIM });
}

// ---------- Sahne 5: Entegrasyon ve Sürüklenme ----------
function scene5(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Entegrasyon ve Sürüklenme', 'Her örnekteki küçük bias toplanarak büyür: 1 °/h sapma bir saatte 1°, 10 °/h sapma altı dakikada 1° hata demektir. Gürültü ise karekök zamanla büyür.');

  const L = { x: 44, y: 196, w: 760, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'BİR SAATLİK ENTEGRASYON: BIAS VE ARW', a);
  const gx = L.x + 66, gy = L.y + 74, gw = L.w - 106, gh = 300;
  const drain = mod(t * 0.065, 1);
  const tx = gx + drain * gw; // 0..60 dk
  const px = (min) => gx + (min / 60) * gw;
  const yMax = 12;
  const py = (deg) => gy + gh / 2 - (deg / yMax) * (gh / 2);
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  D.line(ctx, gx, py(0), gx + gw, py(0), { color: 'rgba(255,255,255,.25)', lw: 1.2 });
  for (let k = 1; k <= 4; k++) D.text(ctx, `${k * 3}°`, gx - 10, py(k * 3) + 3, { size: 9.8, family: 'mono', color: C.DIM, align: 'right' });
  [0, 15, 30, 45, 60].forEach((m) => D.text(ctx, `${m} dk`, px(m), gy + gh + 18, { size: 9.8, family: 'mono', color: C.DIM, align: 'center' }));
  // ARW zarfı (ARW=0.5 °/√h)
  const envPts = [];
  for (let i = 0; i <= 60; i++) { const min = i; const band = 0.5 * Math.sqrt(min / 60); envPts.push([px(min), py(band)]); }
  const envNeg = envPts.map(([x, y]) => [x, 2 * py(0) - y]);
  D.polygon(ctx, [...envPts, ...envNeg.reverse()], { fill: withAlpha(b, 0.12), closed: true });
  D.polygon(ctx, envPts, { stroke: withAlpha(b, 0.75), lw: 1.8, closed: false, dash: [5, 4] });
  // bias çizgileri (1, 5, 10 °/h) — cursor süresine kadar
  const biasLines = [[1, C.GR], [5, C.AM], [10, C.RED]];
  biasLines.forEach(([bh, col]) => {
    const pts = [];
    const maxMin = drain * 60;
    for (let i = 0; i <= maxMin; i += 0.5) pts.push([px(i), py((bh * i) / 60)]);
    if (pts.length > 1) D.polygon(ctx, pts, { stroke: col, lw: bh === 5 ? 3 : 2, closed: false });
    D.glowDot(ctx, px(maxMin), py((bh * maxMin) / 60), bh === 5 ? 4.6 : 3.4, col, 12, 1);
  });
  // efsane
  D.text(ctx, 'BIAS ETKİSİ', L.x + 24, L.y + 416, { size: 9.8, family: 'mono', weight: 600, color: a, ls: 0.7 });
  [['1 °/h', C.GR], ['5 °/h', C.AM], ['10 °/h', C.RED]].forEach(([lb, col], i) => {
    D.line(ctx, L.x + 24 + i * 110, L.y + 440, L.x + 44 + i * 110, L.y + 440, { color: col, lw: 2.6 });
    D.text(ctx, lb, L.x + 50 + i * 110, L.y + 444, { size: 10.6, family: 'mono', weight: 600, color: col });
  });
  D.line(ctx, L.x + 372, L.y + 440, L.x + 394, L.y + 440, { color: b, lw: 2, dash: [4, 4] });
  D.text(ctx, '±ARW·√t (0,5 °/√h)', L.x + 400, L.y + 444, { size: 10.2, family: 'mono', color: b });
  D.text(ctx, 'Süre: ' + fmt(drain * 60, 0) + ' dk  ·  aralık ±3°, 5° hata 60 dk’da oluşur', L.x + 24, L.y + 478, { size: 10.4, family: 'mono', color: C.FAINT });

  // Sağ: diyal + çözümler
  const R = { x: 820, y: 196, w: 736, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'DRIFT: GERÇEK VE ENTEGRE YÖN', b);
  const cx = R.x + 224, cy = R.y + 208, cr = 104;
  const trueHeading = 240;
  const driftDeg = 5 * drain * 60 / 60 + 0.7 * Math.sin(t * 0.9); // 5°/h * saat
  compassRose(ctx, cx, cy, cr, t, { col: a, col2: a, heading: trueHeading + driftDeg, labels: false, ticks: 36, alpha: 0.9 });
  ctx.save(); ctx.translate(cx, cy);
  const drawNeedle = (deg, col, len, lw) => {
    const an = (deg * Math.PI) / 180;
    ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(an) * len, -Math.cos(an) * len); ctx.stroke();
  };
  drawNeedle(trueHeading, C.GR, cr * 0.86, 3.6);
  drawNeedle(trueHeading + driftDeg, a, cr * 0.78, 3.2);
  ctx.restore();
  D.text(ctx, `gerçek ${fmt(trueHeading, 0)}°`, cx - 100, cy + cr + 28, { size: 11, family: 'mono', weight: 600, color: C.GR, align: 'center' });
  D.text(ctx, `entegre ${fmt(trueHeading + driftDeg, 1)}°`, cx + 100, cy + cr + 28, { size: 11, family: 'mono', weight: 600, color: a, align: 'center' });
  D.text(ctx, `hata ${fmtSigned(driftDeg, 2)}°`, cx, cy + cr + 50, { size: 12.4, family: 'mono', weight: 600, color: C.AM, align: 'center' });
  // sağ taraf: üç çözüm kartı
  const fixes = [
    ['Durgun bias kestirimi', 'Açılışta ω = 0 → ortalama bias; hatayı %80–90 azaltır', C.AM],
    ['Tamamlayıcı filtre', 'İvmeölçer/manyetometreyle uzun vadeli sapmayı düzeltir', C.CY],
    ['Mutlak referans', 'GNSS, yıldız izleyici, transit: sürüklenmeyi sıfırlar', C.GR],
  ];
  fixes.forEach(([h, s, col], i) => {
    const x = R.x + 386, y = R.y + 62 + i * 96, w = 330, hh = 84;
    D.panel(ctx, x, y, w, hh, { fill: withAlpha(col, 0.055), stroke: withAlpha(col, 0.24), r: 13 });
    D.circle(ctx, x + 24, y + 24, 10, { fill: withAlpha(col, 0.2), stroke: col, lw: 1.4 });
    D.text(ctx, String(i + 1), x + 24, y + 28, { size: 10.6, family: 'mono', weight: 600, color: col, align: 'center' });
    D.text(ctx, h, x + 44, y + 28, { size: 12.2, family: 'mono', weight: 600, color: '#f4f8fd' });
    D.paragraph(ctx, s, x + 16, y + 52, w - 32, { size: 10.2, weight: 500, color: 'rgba(220,232,247,.72)', lh: 1.35, maxLines: 2 });
  });
  // alt formül
  D.panel(ctx, R.x + 22, R.y + 386, R.w - 44, 100, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 13 });
  D.text(ctx, 'θ_int(t) = θ_gerçek(t) + b·t + √t · ARW · w(t)', R.x + 40, R.y + 416, { size: 14, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'Hata = doğrusal bias sürüklenmesi + karekök zamanla büyüyen rastgele yürüyüş', R.x + 40, R.y + 444, { size: 11, family: 'body', color: 'rgba(220,232,247,.72)' });
  D.text(ctx, '10 °/h → 1° hata 6 dakikada  ·  1 °/h → 1° hata 60 dakikada', R.x + 40, R.y + 468, { size: 10.6, family: 'mono', weight: 600, color: C.AM });
}

export function renderCh03(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
