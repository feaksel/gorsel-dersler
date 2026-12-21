// Bölüm 02 — Pusula ve Manyetik (3 sahne)
import * as D from '../engine/draw.js';
import { C, TAU, clamp, lerp, ep, withAlpha, mod, rand, fmt, fmtSigned, tag, panelTitle, ellipsePx, compassRose, blockArrow, readoutBox, globe } from './kit.js';

// ---------- Sahne 1: Dünya Manyetik Alanı ve Manyetometre ----------
function scene1(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Dünya Manyetik Alanı ve Manyetometre', 'Dünyanın sıvı dış çekirdeği dev bir mıknatıs gibi davranır. Üç eksenli manyetometre bu alanın gövde eksenlerine düşen bileşenlerini ölçer.');

  // Sol: dipol ve alan çizgileri
  const L = { x: 44, y: 196, w: 604, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'JEOMANYETİK DİPOL — ALAN ÇİZGİLERİ', a);
  const cx = L.x + 302, cy = L.y + 260;
  // alan çizgileri (dipol)
  const dipole = (k, progT) => {
    const pts = [];
    for (let i = 0; i <= 60; i++) {
      const s = i / 60;
      const ang = -Math.PI / 2 + s * Math.PI; // güneyden kuzeye
      const r = 148 + k * 38;
      const x = cx + Math.sin(ang) * r * (1 + 0.22 * Math.pow(Math.abs(Math.sin(ang)), 2) * k * 0.2);
      const y = cy - Math.cos(ang) * r * 1.18;
      pts.push([x, y]);
    }
    return pts;
  };
  for (let side = -1; side <= 1; side += 1) {
    for (let k = 0; k < 4; k++) {
      const pts = [];
      for (let i = 0; i <= 48; i++) {
        const s = i / 48;
        const ang = -Math.PI / 2 + s * Math.PI;
        const rx = (120 + k * 44) * (1 + 0.35 * Math.sin(s * Math.PI));
        const ry = (208 + k * 36);
        const x = cx + side * Math.cos(ang) * rx;
        const y = cy - Math.sin(ang) * ry * 0.82;
        pts.push([x, y]);
      }
      D.polygon(ctx, pts, { stroke: withAlpha(a, 0.3 - k * 0.045), lw: 1.4, closed: false, dash: side > 0 ? [5, 6] : null });
      // akan parçacık
      const s = mod(t * 0.16 + k * 0.21 + (side > 0 ? 0.5 : 0), 1);
      const idx = Math.min(47, Math.floor(s * 48));
      const p0 = pts[idx], p1 = pts[Math.min(48, idx + 1)];
      const f = D.clamp((p1[0] - p0[0]) / 1, 0, 1);
      D.glowDot(ctx, lerp(p0[0], p1[0], f), lerp(p0[1], p1[1], f), 2.8, side > 0 ? b : a, 10, 0.8);
    }
  }
  // Dünya
  globe(ctx, cx, cy, 96, t, { spin: 0.12, tilt: -0.25, accent: a, accent2: b, marker: { lat: 39.9, lon: 32.9, color: '#fff', size: 3.6 } });
  // dipol ekseni (11° eğik) + çubuk mıknatıs
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(0.19);
  D.line(ctx, 0, -178, 0, 178, { color: withAlpha(C.AM, 0.55), lw: 1.6, dash: [6, 5] });
  D.roundRect(ctx, -12, -46, 24, 92, 6); ctx.fillStyle = withAlpha(C.RED, 0.75); ctx.fill();
  D.roundRect(ctx, -12, 0, 24, 46, 6); ctx.fillStyle = withAlpha(b, 0.75); ctx.fill();
  D.text(ctx, 'S', 0, -58, { size: 12, family: 'mono', weight: 600, color: C.RED, align: 'center' });
  D.text(ctx, 'N', 0, 72, { size: 12, family: 'mono', weight: 600, color: b, align: 'center' });
  ctx.restore();
  D.text(ctx, 'coğrafi kuzey', cx - 94, L.y + 62, { size: 10, family: 'mono', color: C.DIM });
  D.text(ctx, 'manyetik kutup (≈11° sapık)', cx + 120, L.y + 78, { size: 10, family: 'mono', color: withAlpha(C.AM, 0.8) });
  // pusula iğnesi (yüzeyde)
  const nx = cx + 40, ny = cy - 132;
  D.circle(ctx, nx, ny, 26, { fill: 'rgba(8,13,24,.85)', stroke: withAlpha(b, 0.5), lw: 1.4 });
  const na = 0.2 * Math.sin(t * 1.8);
  ctx.save(); ctx.translate(nx, ny); ctx.rotate(na + 0.12);
  ctx.fillStyle = a; ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(6, 0); ctx.lineTo(-6, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(220,232,247,.5)'; ctx.beginPath(); ctx.moveTo(0, 20); ctx.lineTo(6, 0); ctx.lineTo(-6, 0); ctx.closePath(); ctx.fill();
  ctx.restore();
  D.text(ctx, 'pusula iğnesi', nx + 34, ny + 4, { size: 9.8, family: 'mono', color: C.DIM });
  // alt bilgi
  D.text(ctx, 'Dipol ekseni dönme ekseninden ~11° sapıktır; kutuplar zamanla yer değiştirir (seküler değişim).', L.x + 22, L.y + 446, { size: 10.8, family: 'body', color: 'rgba(220,232,247,.7)' });
  D.text(ctx, 'Yüzeyde |B| ≈ 25–65 µT   ·   Ankara: |B| ≈ 48 µT, eğim I ≈ 56°', L.x + 22, L.y + 472, { size: 10.8, family: 'mono', weight: 600, color: b });

  // Sağ: vektör bileşenleri + fotoğraf
  const R = { x: 664, y: 196, w: 892, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'ÜÇ EKSENLİ MANYETOMETRE — GÖVDE BİLEŞENLERİ', b);
  // 3B vektör kutusu
  const vx = R.x + 190, vy = R.y + 266;
  D.panel(ctx, R.x + 24, R.y + 52, 334, 306, { fill: 'rgba(255,255,255,.025)', stroke: 'rgba(255,255,255,.07)', r: 14 });
  D.line(ctx, vx, vy, vx + 112, vy + 42, { color: withAlpha(C.PK, 0.7), lw: 2.2 });
  D.line(ctx, vx, vy, vx - 96, vy + 46, { color: withAlpha(C.GR, 0.7), lw: 2.2 });
  D.line(ctx, vx, vy, vx, vy + 106, { color: withAlpha(C.AM, 0.7), lw: 2.2 });
  D.text(ctx, 'x_b', vx + 120, vy + 44, { size: 11, family: 'mono', weight: 600, color: C.PK });
  D.text(ctx, 'y_b', vx - 112, vy + 54, { size: 11, family: 'mono', weight: 600, color: C.GR });
  D.text(ctx, 'z_b', vx + 12, vy + 116, { size: 11, family: 'mono', weight: 600, color: C.AM });
  // alan vektörü (dönen)
  const sw = 0.16 * Math.sin(t * 0.8), sw2 = 0.1 * Math.cos(t * 0.6);
  const tip = [vx + 64 + 34 * Math.sin(sw * 4), vy - 34 + 20 * Math.sin(t * 0.9)];
  blockArrow(ctx, vx, vy, tip[0], tip[1], { col: a, lw: 3.6, head: 13 });
  D.glowDot(ctx, tip[0], tip[1], 5, a, 14, 1);
  D.text(ctx, 'B_meas', tip[0] + 12, tip[1] - 10, { size: 12, family: 'mono', weight: 600, color: a });
  // bileşen barları
  const Bx = 17.2 + 1.2 * Math.sin(t * 0.9), By = -13.8 + 1.1 * Math.cos(t * 0.8), Bz = -41.9 + 0.9 * Math.sin(t * 1.1);
  const comps = [['B_x', Bx, C.PK], ['B_y', By, C.GR], ['B_z', Bz, C.AM]];
  comps.forEach(([lb, v, col], i) => {
    const yy = R.y + 86 + i * 78;
    D.text(ctx, lb, R.x + 392, yy + 14, { size: 13, family: 'mono', weight: 600, color: col });
    D.roundRect(ctx, R.x + 432, yy, 160, 18, 9); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
    const frac = D.clamp(Math.abs(v) / 48, 0, 1);
    if (v >= 0) D.roundRect(ctx, R.x + 512, yy, 80 * frac, 18, 9); else D.roundRect(ctx, R.x + 512 - 80 * frac, yy, 80 * frac, 18, 9);
    ctx.fillStyle = col; ctx.fill();
    D.line(ctx, R.x + 512, yy - 4, R.x + 512, yy + 22, { color: 'rgba(255,255,255,.35)', lw: 1 });
    D.text(ctx, `${fmtSigned(v, 1)} µT`, R.x + 606, yy + 14, { size: 13, family: 'mono', weight: 600, color: '#f4f8fd', align: 'right' });
  });
  const Btot = Math.hypot(Bx, By, Bz);
  D.text(ctx, `|B| = ${fmt(Btot, 1)} µT`, R.x + 392, R.y + 330, { size: 17, family: 'mono', weight: 600, color: b });
  // sağ: formüller + fotoğraf
  D.panel(ctx, R.x + 376, R.y + 50, 492, 152, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 13 });
  D.text(ctx, '|B| = √(B_x² + B_y² + B_z²)', R.x + 392, R.y + 78, { size: 13, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'H = B · cos I   ·   Z = B · sin I', R.x + 392, R.y + 104, { size: 12.4, family: 'mono', color: C.DIM });
  D.text(ctx, 'Ankara: I ≈ 56° → H ≈ 26,8 µT, Z ≈ 39,8 µT', R.x + 392, R.y + 130, { size: 11.2, family: 'mono', color: b });
  D.text(ctx, 'Manyetometre gövde eksenlerindeki bileşenleri ölçer; yön', R.x + 392, R.y + 156, { size: 10.4, family: 'body', color: 'rgba(220,232,247,.66)' });
  D.text(ctx, 'bulmak için tilt dengeleme ve kalibrasyon gerekir.', R.x + 392, R.y + 174, { size: 10.4, family: 'body', color: 'rgba(220,232,247,.66)' });
  D.photoCard(ctx, 'img/history/magnetometer.webp', R.x + 376, R.y + 216, 250, 142, {
    r: 12, accent: b, stroke: withAlpha(b, 0.35), alignY: 0.45, t, kenBurns: 0.035, badge: 'FLUXGATE', caption: 'Apollo dönemi fluxgate · CC0', tint: 0.1, shadow: false,
  });
  D.text(ctx, 'Fluxgate manyetometre, manyetik çekirdeğin', R.x + 642, R.y + 240, { size: 10.4, family: 'body', color: 'rgba(220,232,247,.66)' });
  D.text(ctx, 'doyma akışını ölçerek alanı duyarlı biçimde', R.x + 642, R.y + 258, { size: 10.4, family: 'body', color: 'rgba(220,232,247,.66)' });
  D.text(ctx, 'belirler. MEMS sistemlerde Hall/AMR/GMR', R.x + 642, R.y + 276, { size: 10.4, family: 'body', color: 'rgba(220,232,247,.66)' });
  D.text(ctx, 'algılayıcıları kullanılır.', R.x + 642, R.y + 294, { size: 10.4, family: 'body', color: 'rgba(220,232,247,.66)' });
  D.text(ctx, 'Kaynak: Wikimedia Commons · Daderot · CC0', R.x + 642, R.y + 322, { size: 9.4, family: 'mono', color: C.FAINT });
  // alt bant
  D.panel(ctx, R.x + 24, R.y + 376, R.w - 48, 106, { fill: 'rgba(255,255,255,.025)', stroke: 'rgba(255,255,255,.07)', r: 13 });
  D.text(ctx, 'ÖLÇÜM DENKLEMİ', R.x + 40, R.y + 400, { size: 9.8, family: 'mono', weight: 600, color: a, ls: 0.7 });
  D.text(ctx, 'B_meas = A · B_Dünya(gövde) + b_hard + ε', R.x + 40, R.y + 428, { size: 14, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'A: soft iron + ölçek (3×3)   ·   b_hard: sabit ofset   ·   ε: gürültü. Gerçek alan yönü ancak kalibrasyonla geri kazanılır.', R.x + 40, R.y + 456, { size: 10.6, family: 'body', color: 'rgba(220,232,247,.68)' });
}

// ---------- Sahne 2: Sapma, Eğim ve Hakiki Kuzey ----------
function scene2(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Sapma, Eğim ve Hakiki Kuzey', 'Pusula manyetik kuzeyi gösterir; harita hakiki kuzeyi ister. Sapma D, eğim I ve yatay bileşen H, yön hatasının kaynağıdır.');

  // Sol: pusula gülü + eğim diyagramı
  const L = { x: 44, y: 196, w: 620, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'HAKİKİ KUZEY · MANYETİK KUZEY · SAPMA D', a);
  const ccx = L.x + 206, ccy = L.y + 244, cr = 128;
  // coğrafi kuzey (sabit yukarı)
  blockArrow(ctx, ccx, ccy, ccx, ccy - cr - 34, { col: '#f4f8fd', lw: 3, head: 12 });
  D.text(ctx, 'HAKİKİ K', ccx, ccy - cr - 46, { size: 11.5, family: 'mono', weight: 600, color: '#f4f8fd', align: 'center' });
  // manyetik kuzey D=+5.5° doğu, hafif salınım
  const Ddeg = 5.5 + 0.4 * Math.sin(t * 1.2);
  const mr = (Ddeg * Math.PI) / 180;
  const mxp = ccx + Math.sin(mr) * (cr + 26), myp = ccy - Math.cos(mr) * (cr + 26);
  blockArrow(ctx, ccx, ccy, mxp, myp, { col: a, lw: 3.4, head: 12 });
  D.text(ctx, 'MANYETİK K', mxp + 16, myp - 6, { size: 11.5, family: 'mono', weight: 600, color: a });
  ctx.save(); ctx.strokeStyle = C.AM; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(ccx, ccy, 92, -Math.PI / 2, -Math.PI / 2 + Math.max(0.03, mr)); ctx.stroke();
  ctx.restore();
  D.text(ctx, `D = +${fmt(Ddeg, 1)}° D`, ccx + 42, ccy - 104, { size: 12.5, family: 'mono', weight: 600, color: C.AM });
  compassRose(ctx, ccx, ccy, cr, t, { col: b, col2: a, heading: Ddeg, labels: false, ticks: 36, alpha: 0.82 });
  D.text(ctx, 'D pozitif = manyetik kuzey hakiki kuzeyin doğusunda', L.x + 22, L.y + 440, { size: 10.6, family: 'mono', color: C.DIM });
  // eğim (dip) diyagramı
  const ex = L.x + 466, ey = L.y + 286;
  D.panel(ctx, L.x + 376, L.y + 70, 222, 330, { fill: 'rgba(255,255,255,.025)', stroke: 'rgba(255,255,255,.07)', r: 13 });
  D.text(ctx, 'EĞİM (DIP) I', L.x + 392, L.y + 94, { size: 10, family: 'mono', weight: 600, color: b, ls: 0.7 });
  // yatay düzlem ve düşey
  D.line(ctx, ex - 74, ey + 46, ex + 64, ey + 46, { color: withAlpha('#dbe8ff', 0.45), lw: 1.6 });
  D.line(ctx, ex, ey - 92, ex, ey + 106, { color: withAlpha('#dbe8ff', 0.35), lw: 1.4, dash: [5, 5] });
  const Iang = 56 * (Math.PI / 180) + 0.03 * Math.sin(t);
  const blen = 104;
  const bx = ex + Math.cos(Iang) * 0 - Math.cos(Iang) * 0; // B yönü: aşağı ve kuzeye (ekranda yukarı-kuzey, aşağı-dip)
  const tipx = ex + Math.sin(Iang) * 0; // kuzeye yatay H sağa değil, yukarı çizelim
  // görsel: H sağa değil kuzeye (yukarı) ama 2B'de sağa yatay alalım: H sağa, Z aşağı
  const Hx = ex + Math.cos(Iang) * blen, Hy = ey + 46;
  const Zy = ey + 46 + Math.sin(Iang) * blen;
  // B vektörü: yatay H (sağ, cyan) ve düşey Z (aşağı, amber) bileşenleri
  blockArrow(ctx, ex, ey + 46, Hx, Hy, { col: b, lw: 2.8, head: 10, label: 'H', labelDy: -12 });
  D.line(ctx, Hx, Hy, Hx, Zy, { color: withAlpha(C.AM, 0.5), lw: 1.4, dash: [4, 4] });
  D.line(ctx, ex, ey + 46, ex, Zy, { color: withAlpha(C.AM, 0.65), lw: 2.4 });
  D.text(ctx, 'Z', ex - 14, ey + 46 + (Zy - ey - 46) / 2, { size: 12, family: 'mono', weight: 600, color: C.AM, align: 'right' });
  blockArrow(ctx, ex, ey + 46, Hx, Zy, { col: a, lw: 3.2, head: 12 });
  D.glowDot(ctx, Hx, Zy, 4.8, a, 12, 1);
  D.text(ctx, 'B', Hx + 12, Zy + 4, { size: 12.5, family: 'mono', weight: 600, color: a });
  ctx.save(); ctx.strokeStyle = C.GR; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(ex, ey + 46, 52, 0, Iang); ctx.stroke(); ctx.restore();
  D.text(ctx, `I = ${fmt(56, 0)}°`, ex + 30, ey + 86, { size: 11.4, family: 'mono', weight: 600, color: C.GR });
  D.text(ctx, `H = B·cos I = ${fmt(48 * Math.cos(Iang), 1)} µT`, L.x + 392, L.y + 348, { size: 10.4, family: 'mono', color: b });
  D.text(ctx, `Z = B·sin I = ${fmt(48 * Math.sin(Iang), 1)} µT`, L.x + 392, L.y + 368, { size: 10.4, family: 'mono', color: C.AM });
  D.text(ctx, 'I → 90°: H → 0, yön gürültüye boğulur', L.x + 392, L.y + 390, { size: 9.4, family: 'mono', color: C.FAINT });

  // Sağ: tilt dengeleme hattı
  const R = { x: 680, y: 196, w: 876, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'TILT DENGELEMELİ BAŞ AÇISI HESABI', b);
  const steps = [
    { n: '1', t: 'Gövde ölçümü', m: 'B_b = [B_x, B_y, B_z]ᵀ', col: a },
    { n: '2', t: 'Yatay düzleme döndür', m: 'h = R_y(θ)·R_x(φ)·B_b', col: C.CY },
    { n: '3', t: 'Manyetik baş açısı', m: 'ψ_mag = atan2(−h_y, h_x)', col: C.GR },
    { n: '4', t: 'Sapma düzeltmesi', m: 'ψ_hakiki = ψ_mag − D', col: C.AM },
  ];
  const active = Math.floor(mod(t / 2.2, 4));
  steps.forEach((st, i) => {
    const sx = R.x + 24 + i * 208, sy = R.y + 58;
    const on = i === active;
    D.panel(ctx, sx, sy, 192, 112, { fill: on ? withAlpha(st.col, 0.13) : 'rgba(255,255,255,.03)', stroke: on ? withAlpha(st.col, 0.6) : 'rgba(255,255,255,.075)', r: 13, shadow: on });
    D.circle(ctx, sx + 24, sy + 24, 12, { fill: on ? st.col : 'rgba(255,255,255,.08)' });
    D.text(ctx, st.n, sx + 24, sy + 28, { size: 11.5, family: 'mono', weight: 600, color: on ? '#081018' : C.DIM, align: 'center' });
    D.text(ctx, st.t, sx + 44, sy + 28, { size: 11.4, family: 'mono', weight: 600, color: on ? '#f6f9fd' : 'rgba(226,238,252,.78)' });
    D.text(ctx, st.m, sx + 14, sy + 64, { size: 10.4, family: 'mono', weight: 600, color: on ? st.col : C.DIM });
    if (i < 3) D.arrow(ctx, sx + 194, sy + 56, sx + 206, sy + 56, { color: 'rgba(255,255,255,.28)', lw: 1.6, head: 7 });
  });
  // canlı sayısal örnek
  const roll = 12 + 8 * Math.sin(t * 0.8), pitch = -8 + 6 * Math.cos(t * 0.7);
  const Ddeg2 = 5.5;
  const Bx = 16.4 + 2.2 * Math.sin(t * 0.9), By = -11.2 + 1.8 * Math.cos(t * 0.8), Bz = -43.6 + 1.2 * Math.sin(t * 1.1);
  const rr = roll * Math.PI / 180, pp = pitch * Math.PI / 180;
  // R_y(pitch) R_x(roll) B
  const bx1 = Bx, by1 = By * Math.cos(rr) - Bz * Math.sin(rr), bz1 = By * Math.sin(rr) + Bz * Math.cos(rr);
  const hx = bx1 * Math.cos(pp) + bz1 * Math.sin(pp), hy = by1;
  let psiMag = Math.atan2(-hy, hx) * 180 / Math.PI; if (psiMag < 0) psiMag += 360;
  const psiTrue = (psiMag - Ddeg2 + 360) % 360;
  D.panel(ctx, R.x + 24, R.y + 194, 480, 280, { fill: 'rgba(255,255,255,.025)', stroke: 'rgba(255,255,255,.075)', r: 14 });
  D.text(ctx, 'CANLI ÖRNEK — EĞİK SENSÖR, ANKARA', R.x + 40, R.y + 218, { size: 10, family: 'mono', weight: 600, color: a, ls: 0.8 });
  D.text(ctx, `roll φ = ${fmtSigned(roll, 1)}°   ·   pitch θ = ${fmtSigned(pitch, 1)}°`, R.x + 40, R.y + 246, { size: 12.4, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, `B_b = [${fmtSigned(Bx, 1)}, ${fmtSigned(By, 1)}, ${fmtSigned(Bz, 1)}] µT`, R.x + 40, R.y + 274, { size: 11.6, family: 'mono', color: C.DIM });
  D.text(ctx, '↓  R_y(θ)·R_x(φ)', R.x + 40, R.y + 300, { size: 11, family: 'mono', color: C.CY });
  D.text(ctx, `h = [${fmtSigned(hx, 1)}, ${fmtSigned(hy, 1)}, ${fmtSigned(bz1, 1)}] µT`, R.x + 40, R.y + 326, { size: 11.6, family: 'mono', color: C.CY });
  D.text(ctx, `ψ_mag = atan2(−h_y, h_x) = ${fmt(psiMag, 1)}°`, R.x + 40, R.y + 358, { size: 12.4, family: 'mono', weight: 600, color: C.GR });
  D.text(ctx, `D = +${fmt(Ddeg2, 1)}° → ψ_hakiki = ${fmt(psiTrue, 1)}°`, R.x + 40, R.y + 386, { size: 13.6, family: 'mono', weight: 600, color: C.AM });
  D.text(ctx, `Sapma ihmal edilirse ${fmt(Ddeg2, 1)}° sistematik yön hatası oluşur (≈${fmt(Ddeg2 * 111.32 * 0.01, 1)} km / 10 km’de).`, R.x + 40, R.y + 416, { size: 10.4, family: 'body', color: 'rgba(220,232,247,.66)' });
  D.text(ctx, `Sensörün tilti bir manyetometre çözümünde çıkarılmalıdır; aksi hâlde hata ${fmt(Math.abs(roll) * 0.4, 0)}–${fmt(Math.abs(roll) * 0.8, 0)}°’ye çıkar.`, R.x + 40, R.y + 442, { size: 10.4, family: 'body', color: 'rgba(220,232,247,.66)' });
  // Sağ: dünya sapma haritası benzeri + uyarılar
  D.panel(ctx, R.x + 520, R.y + 194, 332, 280, { fill: 'rgba(255,255,255,.025)', stroke: 'rgba(255,255,255,.075)', r: 14 });
  D.text(ctx, 'SAPMA MODELİ (WMM / IGRF)', R.x + 536, R.y + 218, { size: 10, family: 'mono', weight: 600, color: b, ls: 0.8 });
  globe(ctx, R.x + 686, R.y + 322, 68, t, { spin: 0.16, tilt: -0.3, accent: a, accent2: b, grid: true, land: true, axes: [{ v: [0, 0, 1], label: 'K', color: C.AM }], marker: { lat: 39.9, lon: 32.9, color: '#fff', size: 3.8 } });
  D.text(ctx, 'Sapma her yerde farklıdır ve yıllık', R.x + 536, R.y + 420, { size: 10.4, family: 'mono', color: C.DIM });
  D.text(ctx, 'değişir (yaklaşık 0,1–0,2°/yıl).', R.x + 536, R.y + 438, { size: 10.4, family: 'mono', color: C.DIM });
  D.text(ctx, 'Ankara 2026: D ≈ +5,5° doğu', R.x + 536, R.y + 460, { size: 10.8, family: 'mono', weight: 600, color: C.AM });
  // alt not
  D.panel(ctx, R.x + 24, R.y + 488, R.w - 48, 0, {});
  D.text(ctx, 'Kutuplara yaklaştıkça eğim 90°’ye gider, yatay bileşen H küçülür ve manyetometre tek başına yön veremez.', R.x + 24, R.y + 496, { size: 10.8, family: 'body', color: 'rgba(220,232,247,.7)' });
}

// ---------- Sahne 3: Hard Iron, Soft Iron ve Kalibrasyon ----------
function scene3(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Hard Iron, Soft Iron ve Kalibrasyon', 'Sensör çevresindeki demir aksam ölçüm küresini kaydırır (hard iron) ve elipsoide büker (soft iron). Sekiz çizme kalibrasyonu bu bozulmayı çözer.');

  const L = { x: 44, y: 196, w: 700, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'HAM ÖLÇÜM BULUTU → KALİBRE EDİLMİŞ KÜRE (µT)', a);
  const ox = L.x + 350, oy = L.y + 252, sc = 3.2; // µT → px
  const hardX = 18.5, hardY = -11.5; // µT
  const rot = 0.42, rawA = 56, rawB = 41; // ham elipsoit yarı eksenleri (µT)
  const B0 = 48;
  // eksenler
  D.line(ctx, L.x + 34, oy, L.x + L.w - 34, oy, { color: 'rgba(255,255,255,.18)', lw: 1.2 });
  D.line(ctx, ox, L.y + 56, ox, L.y + L.h - 136, { color: 'rgba(255,255,255,.18)', lw: 1.2 });
  for (let k = -3; k <= 3; k++) {
    if (k === 0) continue;
    D.line(ctx, ox + k * 40, oy - 4, ox + k * 40, oy + 4, { color: 'rgba(255,255,255,.3)', lw: 1 });
    D.line(ctx, ox - 4, oy - k * 40, ox + 4, oy - k * 40, { color: 'rgba(255,255,255,.3)', lw: 1 });
  }
  D.text(ctx, 'B_x', L.x + L.w - 40, oy - 10, { size: 10, family: 'mono', color: C.DIM });
  D.text(ctx, 'B_y', ox + 10, L.y + 66, { size: 10, family: 'mono', color: C.DIM });
  // kalibrasyon ilerlemesi
  const prog = mod(t * 0.055, 1);
  const nPts = 110;
  const rawPoint = (ang) => {
    const ex = rawA * Math.cos(ang), ey = rawB * Math.sin(ang);
    const x = hardX + ex * Math.cos(rot) - ey * Math.sin(rot);
    const y = hardY + ex * Math.sin(rot) + ey * Math.cos(rot);
    return [ox + x * sc, oy - y * sc];
  };
  // ham elipsoit (soluk kesikli)
  const rawPts = [];
  for (let i = 0; i <= 80; i++) rawPts.push(rawPoint((i / 80) * TAU));
  D.polygon(ctx, rawPts, { stroke: withAlpha(a, 0.32), lw: 1.4, closed: true, dash: [5, 5] });
  // ofset vektörü
  const hpx = ox + hardX * sc, hpy = oy - hardY * sc;
  blockArrow(ctx, ox, oy, hpx, hpy, { col: C.AM, lw: 2.4, head: 10, dash: [5, 4] });
  D.text(ctx, 'b_hard = (+18,5, −11,5) µT', hpx + 12, hpy - 14, { size: 10.4, family: 'mono', weight: 600, color: C.AM });
  D.circle(ctx, hpx, hpy, 4.5, { fill: C.AM });
  // ham ölçüm noktaları (birikerek)
  for (let i = 0; i < nPts; i++) {
    const ang = (i / nPts) * TAU;
    const active = i / nPts < prog;
    const [x, y] = rawPoint(ang + 0.02 * Math.sin(t * 0.7));
    D.circle(ctx, x, y, active ? 2.9 : 1.6, { fill: withAlpha(a, active ? 0.86 : 0.24) });
  }
  // kalibre küre
  const calR = B0 * sc;
  ellipsePx(ctx, ox, oy, calR, calR, 0, { stroke: withAlpha(b, 0.85), fill: withAlpha(b, 0.05), lw: 2.2 });
  ellipsePx(ctx, ox, oy, calR * 0.58, calR, 0, { stroke: withAlpha(b, 0.2), lw: 1.1 });
  const calProg = D.clamp((prog - 0.45) / 0.55, 0, 1);
  for (let i = 0; i < nPts; i++) {
    if (i / nPts > calProg) continue;
    const ang = (i / nPts) * TAU + Math.PI / 2;
    D.circle(ctx, ox + Math.cos(ang) * calR, oy - Math.sin(ang) * calR, 2.4, { fill: withAlpha(b, 0.85) });
  }
  D.glowDot(ctx, ox + calR * Math.cos(t * 0.8), oy - calR * Math.sin(t * 0.8), 4.2, b, 12, 1);
  D.text(ctx, 'kalibre: merkez (0,0), |B| = 48 µT', ox - 150, oy + calR + 20, { size: 10.4, family: 'mono', weight: 600, color: b });
  D.text(ctx, 'ham: merkez kaymış, elipsoit', ox - 232, oy - 186, { size: 10.2, family: 'mono', color: withAlpha(a, 0.9) });
  // alt bilgi
  D.panel(ctx, L.x + 20, L.y + 448, L.w - 40, 50, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 12 });
  D.text(ctx, 'Kalibrasyon: elipsoit oturtma → (A, b) → B_true = A⁻¹(B_meas − b_hard),  ‖B_true‖ = 48 µT', L.x + 32, L.y + 470, { size: 10.4, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'Yön hatası: ham ~23° → kalibre ~1,8° (tipik saha sonucu)', L.x + 32, L.y + 488, { size: 9.8, family: 'mono', color: C.FAINT });

  // Sağ: model + adımlar
  const R = { x: 760, y: 196, w: 796, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'BOZULMA MODELİ VE KALİBRASYON ADIMLARI', b);
  // denklem
  D.panel(ctx, R.x + 22, R.y + 52, R.w - 44, 96, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(b, 0.2), r: 13 });
  D.text(ctx, 'B_meas = A · B_true + b_hard + ε', R.x + 40, R.y + 86, { size: 20, family: 'mono', weight: 600, color: '#f6f9fd' });
  D.text(ctx, 'A = [[1,12  0,03  −0,02], [0,03  0,94  0,01], [−0,02  0,01  1,04]]  (soft iron + ölçek)', R.x + 40, R.y + 116, { size: 10.8, family: 'mono', color: C.DIM });
  D.text(ctx, 'b_hard = [+18,0  −12,0  +9,0] µT  (sabit ofset)', R.x + 40, R.y + 136, { size: 10.8, family: 'mono', color: C.AM });
  // bozulma türleri iki kart
  const cards = [
    { t: 'HARD IRON', s: 'Sabit mıknatıslanmış demir (hoparlör, pil, çelik vida)', v: 'Küreyi kaydırır → merkez ofseti', col: C.AM },
    { t: 'SOFT IRON', s: 'Ferromanyetik malzeme alanı yönlü büker', v: 'Küreyi elipsoide çevirir → 3×3 matris', col: a },
  ];
  cards.forEach((cd, i) => {
    const x = R.x + 22 + i * 382, y = R.y + 162, w = 370, h = 104;
    D.panel(ctx, x, y, w, h, { fill: withAlpha(cd.col, 0.055), stroke: withAlpha(cd.col, 0.25), r: 13 });
    D.text(ctx, cd.t, x + 16, y + 26, { size: 11.4, family: 'mono', weight: 600, color: cd.col, ls: 0.8 });
    D.text(ctx, cd.s, x + 16, y + 54, { size: 10.6, family: 'body', color: 'rgba(222,234,248,.76)', maxWidth: w - 32 });
    D.text(ctx, cd.v, x + 16, y + 82, { size: 10.6, family: 'mono', weight: 600, color: '#f4f8fd' });
  });
  // adımlar
  const steps = [
    ['1', 'Sensörü 8 çizer gibi 3B döndür', 'Her yönde yeterli örnek topla (en az ~30–50 yön)'],
    ['2', 'Elipsoit oturt (6 parametre: merkez + eksenler)', 'Artık hata = ‖B‖ − B_ort; aykırı noktaları ele'],
    ['3', 'b_hard ve A matrisini çöz', 'En küçük kareler / cebirsel elipsoit fit'],
    ['4', 'Çalışma sırasında düzelt', 'B_true = A⁻¹(B_meas − b) → tilt dengeleme'],
  ];
  steps.forEach(([n, tt, sub], i) => {
    const y = R.y + 284 + i * 48;
    const on = Math.floor(mod(t / 1.6, 4)) === i;
    D.circle(ctx, R.x + 42, y + 16, 12, { fill: on ? b : 'rgba(255,255,255,.07)' });
    D.text(ctx, n, R.x + 42, y + 20, { size: 11.5, family: 'mono', weight: 600, color: on ? '#071018' : C.DIM, align: 'center' });
    D.text(ctx, tt, R.x + 66, y + 12, { size: 12.4, family: 'mono', weight: on ? 600 : 500, color: on ? '#f6f9fd' : 'rgba(226,238,252,.76)' });
    D.text(ctx, sub, R.x + 66, y + 31, { size: 10.2, family: 'mono', color: on ? withAlpha(b, 0.9) : C.FAINT });
    if (i < 3) D.line(ctx, R.x + 42, y + 28, R.x + 42, y + 44, { color: 'rgba(255,255,255,.16)', lw: 1.4 });
  });
  D.text(ctx, 'Sıcaklık ve pil akımı değişince ofset kayar: periyodik yeniden kalibrasyon önerilir.', R.x + 22, R.y + 490, { size: 10.4, family: 'body', color: 'rgba(220,232,247,.66)' });
}

export function renderCh02(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else scene3(E);
}
