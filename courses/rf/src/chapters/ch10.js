// Bölüm 10 — Mikrodalga ve Yeni Sınırlar (4 sahne)
import * as D from '../engine/draw.js';
import {
  TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, tag, arrow, glowDot,
  flowDots, fmt, photoWithCredit,
} from './rf-common.js';
import {
  C0, microstripZ0, microstripWoverH, wgCutoffGHz, wgLambdaGuide, fsplDb,
} from '../data/rf-math.js';

const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// ===========================================================================
// SAHNE 1 — Mikroşerit ve Planar Hatlar
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Mikroşerit ve Planar Hatlar', 'Şerit genişliği / tabaka kalınlığı oranı Z₀’ı belirler: FR-4’te 50 Ω için w/h ≈ 1,93; εeff ≈ 3,33 (εr = 4,4).');
  // Sol: 3B mikroşerit
  const P = { x: 80, y: 212, w: 720, h: 358 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'MİKROŞERİT HAT  ·  ALAN DAĞILIMI', P.x + 24, P.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.8 });
  const ox = P.x + 150, oy = P.y + 250, sk = 0.42;
  const iso = (xx, yy, zz = 0) => [ox + xx + yy * sk, oy - yy * 0.55 - zz];
  // toprak düzlemi
  const g0 = [iso(-30, -20), iso(330, -20), iso(330, 190), iso(-30, 190)];
  ctx.beginPath(); g0.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y))); ctx.closePath();
  ctx.fillStyle = 'rgba(160,176,200,0.16)'; ctx.fill(); ctx.strokeStyle = 'rgba(200,216,240,0.4)'; ctx.lineWidth = 1.6; ctx.stroke();
  // dielektrik blok
  const hpx = 64;
  const top = [iso(0, 0, hpx), iso(300, 0, hpx), iso(300, 164, hpx), iso(0, 164, hpx)];
  const bot = [iso(0, 0, 0), iso(300, 0, 0), iso(300, 164, 0), iso(0, 164, 0)];
  ctx.beginPath(); ctx.moveTo(bot[0][0], bot[0][1]); ctx.lineTo(bot[1][0], bot[1][1]); ctx.lineTo(top[1][0], top[1][1]); ctx.lineTo(top[0][0], top[0][1]); ctx.closePath();
  ctx.fillStyle = D.mix('#0d1a30', b, 0.24); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.4); ctx.lineWidth = 1.2; ctx.stroke();
  ctx.beginPath(); top.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y))); ctx.closePath();
  ctx.fillStyle = D.mix('#0d1a30', b, 0.3); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.6); ctx.lineWidth = 1.4; ctx.stroke();
  // şerit (w genişlik, x=40..260 boyunca)
  const tr = [iso(50, 108, hpx + 5), iso(270, 108, hpx + 5), iso(270, 132, hpx + 5), iso(50, 132, hpx + 5)];
  ctx.beginPath(); tr.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y))); ctx.closePath();
  const tg = ctx.createLinearGradient(tr[0][0], tr[0][1], tr[2][0], tr[2][1]);
  tg.addColorStop(0, D.mix('#24446c', a, 0.5)); tg.addColorStop(1, D.mix('#16304f', a, 0.2));
  ctx.fillStyle = tg; ctx.fill(); ctx.strokeStyle = a; ctx.lineWidth = 2.2; ctx.stroke();
  // E alan çizgileri: şeritten toprak düzlemine (bir kısmı havada yayılıyor)
  for (let k = 0; k < 6; k++) {
    const xx = 80 + k * 34;
    const [sx, sy] = iso(xx, 120, hpx + 5);
    const [gx, gy] = iso(xx, 120, 0);
    const pulse = 0.5 + 0.5 * Math.sin(t * 3 - k * 0.7);
    line(ctx, sx, sy, gx, gy, { color: withAlpha('#fbbf24', 0.25 + 0.45 * pulse), lw: 1.6 });
    // havada yayılan kenar alanı
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx - 34, (sy + gy) / 2 + 6, gx - 22, gy); ctx.strokeStyle = withAlpha(a, 0.28 + 0.3 * pulse); ctx.lineWidth = 1.5; ctx.stroke();
    const e = mod(t * 0.8 + k * 0.16, 1);
    glowDot(ctx, lerp(sx, gx, e), lerp(sy, gy, e), 2.4, '#fbbf24', 8, 0.85);
  }
  // ilerleyen dalga noktaları şerit üzerinde
  flowDots(ctx, (s) => iso(lerp(50, 270, s), 120, hpx + 5), t, { count: 5, speed: 0.32, size: 3.2, color: '#fff', tail: 2 });
  // ölçüler
  text(ctx, 'w', P.x + 440, P.y + 150, { size: 12, family: 'mono', weight: 600, color: a });
  text(ctx, 'şerit', P.x + 440, P.y + 170, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.6)' });
  text(ctx, 'h', iso(20, 160, 30)[0] + 16, iso(20, 160, 30)[1], { size: 12, family: 'mono', weight: 600, color: b });
  text(ctx, 'dielektrik εr', P.x + 430, P.y + 258, { size: 10.2, family: 'mono', color: withAlpha(b, 0.85) });
  text(ctx, 'toprak düzlemi', P.x + 148, P.y + 314, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  text(ctx, 'Alanın bir kısmı havada, bir kısmı dielektrikte → εeff', P.x + 24, P.y + P.h - 18, { size: 10.6, family: 'body', weight: 500, color: 'rgba(212,226,246,0.7)' });

  // Sağ: Z0 vs w/h grafiği
  const R = { x: 820, y: 212, w: 700, h: 358 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'KARAKTERİSTİK EMPEDANS  ·  w/h ORANI (HAMMERSTAD YAKLAŞIMI)', R.x + 22, R.y + 30, { size: 9.8, family: 'mono', weight: 600, color: b, ls: 0.4 });
  const gx0 = R.x + 66, gx1 = R.x + R.w - 36, gy0 = R.y + 62, gy1 = R.y + R.h - 58;
  const px = (w) => gx0 + ((w - 0.2) / 4.8) * (gx1 - gx0);
  const py = (z) => gy1 - ((z - 15) / 105) * (gy1 - gy0);
  for (const w of [0.5, 1, 2, 3, 4, 5]) {
    line(ctx, px(w), gy0, px(w), gy1, { color: 'rgba(255,255,255,0.055)', lw: 1 });
    text(ctx, fmt(w, 1), px(w), gy1 + 18, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  }
  for (const z of [25, 50, 75, 100]) {
    line(ctx, gx0, py(z), gx1, py(z), { color: z === 50 ? 'rgba(251,191,36,0.28)' : 'rgba(255,255,255,0.055)', lw: 1, dash: z === 50 ? [5, 5] : null });
    text(ctx, z, gx0 - 10, py(z) + 4, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  }
  text(ctx, 'Ω', gx0 - 10, gy0 - 12, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  text(ctx, 'w/h', gx1, gy1 + 34, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  const ers = [{ er: 4.4, col: a, l: 'FR-4 (εr 4,4)' }, { er: 3.55, col: '#34d399', l: 'RO4003C (3,55)' }, { er: 2.2, col: b, l: 'PTFE (2,2)' }];
  ers.forEach((c) => {
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const w = 0.2 + (i / 120) * 4.8;
      const { z0 } = microstripZ0(w, c.er);
      const qx = px(w), qy = py(z0);
      if (i === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
    }
    ctx.strokeStyle = c.col; ctx.lineWidth = 2.6; ctx.stroke();
  });
  // 50Ω noktaları
  const w50f4 = microstripWoverH(50, 4.4), w50r = microstripWoverH(50, 3.55), w50p = microstripWoverH(50,2.2);
  [[w50f4, a, 'FR-4 1,93'], [w50r, '#34d399', '3,55 → 2,25'], [w50p, b, '2,2 → 3,11']].forEach(([w, col, l], i) => {
    glowDot(ctx, px(w), py(50), 5, col, 10, 1);
    text(ctx, l, px(w) + 8, py(50) - 20 - i * 16, { size: 9.4, family: 'mono', weight: 600, color: col });
  });
  // canlı imleç FR-4
  const wCur = lerp(0.5, 4, 0.5 - 0.5 * Math.cos(t * 0.3));
  const ms = microstripZ0(wCur, 4.4);
  line(ctx, px(wCur), gy0, px(wCur), gy1, { color: 'rgba(255,255,255,0.35)', lw: 1.2, dash: [4, 4] });
  glowDot(ctx, px(wCur), py(ms.z0), 5, '#fff', 12, 1);
  // lejant + okuma
  ers.forEach((c, i) => {
    const lx = R.x + 250 + i * 150, ly = R.y + 52;
    line(ctx, lx, ly - 4, lx + 16, ly - 4, { color: c.col, lw: 3 });
    text(ctx, c.l, lx + 22, ly, { size: 9.6, family: 'mono', weight: 600, color: c.col });
  });
  text(ctx, `w/h = ${fmt(wCur, 2)} → Z₀ = ${fmt(ms.z0, 1)} Ω · εeff = ${fmt(ms.ee, 2)}`, R.x + 22, R.y + R.h - 16, { size: 11.4, family: 'mono', weight: 600, color: '#f6f9fe' });

  // Alt bilgi kartları
  const cards = [
    ['PLANAR AİLE', 'Mikroşerit, şerit hat (stripline), koplanar dalga kılavuzu (CPW): PCB üzerinde ucuz, tekrarlanabilir RF.', a],
    ['KAYIPLAR', 'İletken kaybı (deri etkisi), dielektrik kaybı (tan δ), ışıma ve yüzey dalgası. Yüksek frekansta dielektrik öne çıkar.', '#fbbf24'],
    ['SÜREKSİZLİKLER', 'Köşe, geçiş deliği (via), toprak yarığı ve konnektör geçişi empedans sıçraması ve yansıma yaratır.', b],
  ];
  cards.forEach(([ti, sub, col], i) => {
    const x = 80 + i * 488, y = 592, w = 470, h = 128;
    panel(ctx, x, y, w, h, { fill: D.mix('#08101d', col, 0.055), stroke: withAlpha(col, 0.22), r: 16 });
    roundRect(ctx, x + 18, y + 18, 4, 24, 2); ctx.fillStyle = col; ctx.fill();
    text(ctx, ti, x + 32, y + 34, { size: 10.4, family: 'mono', weight: 700, color: col, ls: 0.5 });
    D.paragraph(ctx, sub, x + 22, y + 62, w - 44, { size: 11.5, weight: 500, color: 'rgba(214,228,247,0.76)', lh: 1.46, maxLines: 4 });
  });
  void u;
}

// ===========================================================================
// SAHNE 2 — Dalga Kılavuzları ve Modlar
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Dalga Kılavuzları ve Modlar', 'WR-90 (a = 22,86 mm): TE10 kesim frekansı 6,56 GHz; tek mod 6,56–13,1 GHz, önerilen bant 8,2–12,4 GHz. 10 GHz’de λg = 39,8 mm.');
  const aM = 0.02286, fc = wgCutoffGHz(aM); // 6.557 GHz
  // Sol üst: foto
  photoWithCredit(ctx, 'img/history/waveguide.webp', 80, 212, 340, 228, 'Wikimedia Commons · Public domain', {
    accent: a, t, alignY: 0.5, kenBurns: 0.045, badge: 'DALGA KILAVUZU', caption: 'WR-90 dirsek, twisted ve adaptörler',
  });
  // Orta üst: 3B kılavuz + TE10 alanı
  const P = { x: 440, y: 212, w: 440, h: 228 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'TE₁₀ MODU  ·  E DİKEY, H DÖNGÜSEL', P.x + 20, P.y + 28, { size: 10, family: 'mono', weight: 600, color: a, ls: 0.6 });
  // kılavuz ön yüzü (a × b)
  const wgX = P.x + 62, wgY = P.y + 78, wgW = 316, wgH = 96;
  // arka yüz (perspektif)
  const depth = 44;
  ctx.beginPath(); ctx.rect(wgX + depth * 0.55, wgY - depth * 0.35, wgW, wgH); ctx.fillStyle = 'rgba(12,20,36,0.6)'; ctx.fill(); ctx.strokeStyle = 'rgba(190,210,240,0.2)'; ctx.lineWidth = 1.2; ctx.stroke();
  line(ctx, wgX, wgY, wgX + depth * 0.55, wgY - depth * 0.35, { color: 'rgba(190,210,240,0.25)', lw: 1.2 });
  line(ctx, wgX, wgY + wgH, wgX + depth * 0.55, wgY + wgH - depth * 0.35, { color: 'rgba(190,210,240,0.25)', lw: 1.2 });
  line(ctx, wgX + wgW, wgY, wgX + wgW + depth * 0.55, wgY - depth * 0.35, { color: 'rgba(190,210,240,0.25)', lw: 1.2 });
  line(ctx, wgX + wgW, wgY + wgH, wgX + wgW + depth * 0.55, wgY + wgH - depth * 0.35, { color: 'rgba(190,210,240,0.25)', lw: 1.2 });
  // ön yüz
  ctx.beginPath(); ctx.rect(wgX, wgY, wgW, wgH); ctx.fillStyle = 'rgba(9,15,28,0.8)'; ctx.fill(); ctx.strokeStyle = 'rgba(200,218,244,0.6)'; ctx.lineWidth = 2.2; ctx.stroke();
  // E alan okları: ortada max, kenarlarda 0 (sin(πx/a))
  for (let k = 1; k < 10; k++) {
    const uu = k / 10, ex = wgX + uu * wgW;
    const amp = Math.sin(Math.PI * uu) * (0.55 + 0.45 * Math.sin(t * 3 - k * 0.6));
    line(ctx, ex, wgY + wgH / 2 - amp * 40, ex, wgY + wgH / 2 + amp * 40, { color: withAlpha('#fbbf24', 0.35 + 0.5 * Math.abs(amp)), lw: 2 });
    glowDot(ctx, ex, wgY + wgH / 2 + amp * 40, 2.4, '#fbbf24', 6, 0.8);
  }
  // H döngüleri (x-z düzleminde yatay)
  for (let k = 0; k < 3; k++) {
    const px = wgX + 40 + mod(t * 34 + k * 90, 240);
    ctx.beginPath(); ctx.ellipse(px, wgY + wgH / 2, 22, 26, 0, 0, TAU); ctx.strokeStyle = withAlpha(b, 0.35); ctx.lineWidth = 1.6; ctx.stroke();
  }
  // a ve b etiketleri
  line(ctx, wgX, wgY - 16, wgX + wgW, wgY - 16, { color: 'rgba(255,255,255,0.35)', lw: 1.2 });
  text(ctx, 'a = 22,86 mm', wgX + wgW / 2, wgY - 24, { size: 9.8, family: 'mono', weight: 600, color: '#f7fafe', align: 'center' });
  line(ctx, wgX - 14, wgY, wgX - 14, wgY + wgH, { color: 'rgba(255,255,255,0.35)', lw: 1.2 });
  text(ctx, 'b', wgX - 24, wgY + wgH / 2, { size: 10, family: 'mono', weight: 600, color: '#f7fafe', align: 'right' });
  text(ctx, 'E', P.x + 20, wgY + wgH / 2, { size: 12, family: 'mono', weight: 700, color: '#fbbf24' });

  // Sağ üst: formüller
  const F = { x: 900, y: 212, w: 620, h: 228 };
  panel(ctx, F.x, F.y, F.w, F.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'KESİM FREKANSI VE KILAVUZ DALGA BOYU', F.x + 22, F.y + 28, { size: 10, family: 'mono', weight: 600, color: b, ls: 0.6 });
  text(ctx, 'f_c = c / 2a  (TE₁₀)', F.x + 22, F.y + 68, { size: 19, family: 'mono', weight: 600, color: '#f6f9fe' });
  text(ctx, 'λ_g = λ₀ / √(1 − (f_c/f)²)', F.x + 22, F.y + 102, { size: 16, family: 'mono', weight: 600, color: a });
  text(ctx, 'v_p · v_g = c²   ·   v_g = c√(1 − (f_c/f)²)', F.x + 22, F.y + 132, { size: 11.8, family: 'mono', color: 'rgba(214,228,247,0.8)' });
  const fTest = lerp(7.0, 13.0, 0.5 - 0.5 * Math.cos(t * 0.3));
  const lam0 = C0 / (fTest * 1e9), lamg = wgLambdaGuide(fTest * 1e9, fc * 1e9);
  const vp = C0 / Math.sqrt(1 - Math.pow(fc / fTest, 2));
  text(ctx, `WR-90: f_c = ${fmt(fc, 2)} GHz · tek mod 6,56–13,1 GHz · önerilen 8,2–12,4 GHz`, F.x + 22, F.y + 164, { size: 10.4, family: 'mono', color: withAlpha('#fbbf24', 0.86) });
  text(ctx, `f = ${fmt(fTest, 2)} GHz → λ₀ = ${fmt(lam0 * 1000, 1)} mm → λ_g = ${fmt(lamg * 1000, 1)} mm`, F.x + 22, F.y + 196, { size: 12.5, family: 'mono', weight: 600, color: '#f6f9fe' });

  // Alt: λg ve hız grafiği
  const C = { x: 80, y: 460, w: 800, h: 260 };
  panel(ctx, C.x, C.y, C.w, C.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'WR-90’DA λ_g/λ₀, v_p/c VE v_g/c  ·  f/f_c = 1–2,2', C.x + 24, C.y + 28, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 0.6 });
  const gx0 = C.x + 66, gx1 = C.x + C.w - 110, gy0 = C.y + 52, gy1 = C.y + C.h - 44;
  const px = (r) => gx0 + ((r - 1.02) / 1.18) * (gx1 - gx0);
  const py = (v) => gy1 - (v / 4.5) * (gy1 - gy0);
  for (const r of [1.1, 1.3, 1.5, 1.7, 1.9, 2.1]) {
    line(ctx, px(r), gy0, px(r), gy1, { color: 'rgba(255,255,255,0.055)', lw: 1 });
    text(ctx, fmt(r, 1), px(r), gy1 + 18, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  }
  for (const v of [0, 1, 2, 3, 4]) {
    line(ctx, gx0, py(v), gx1, py(v), { color: v === 1 ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.055)', lw: 1 });
    text(ctx, fmt(v, 0), gx0 - 10, py(v) + 4, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  }
  const curves2 = [
    { fn: (r) => 1 / Math.sqrt(1 - 1 / (r * r)), col: a, l: 'λ_g/λ₀ = v_p/c' },
    { fn: (r) => Math.sqrt(1 - 1 / (r * r)), col: '#34d399', l: 'v_g/c' },
  ];
  curves2.forEach((c) => {
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const r = 1.03 + (i / 120) * 1.15;
      const qx = px(r), qy = py(Math.min(4.4, c.fn(r)));
      if (i === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
    }
    ctx.strokeStyle = c.col; ctx.lineWidth = 2.6; ctx.stroke();
  });
  const rCur = fTest / fc;
  line(ctx, px(rCur), gy0, px(rCur), gy1, { color: 'rgba(255,255,255,0.4)', lw: 1.2, dash: [4, 4] });
  glowDot(ctx, px(rCur), py(1 / Math.sqrt(1 - 1 / (rCur * rCur))), 4.5, a, 10, 1);
  glowDot(ctx, px(rCur), py(Math.sqrt(1 - 1 / (rCur * rCur))), 4.5, '#34d399', 10, 1);
  // lejant
  curves2.forEach((c, i) => {
    const lx = gx1 + 14, ly = C.y + 76 + i * 34;
    line(ctx, lx, ly - 4, lx + 14, ly - 4, { color: c.col, lw: 3 });
    text(ctx, c.l, lx, ly + 12, { size: 9.2, family: 'mono', weight: 600, color: c.col });
  });
  text(ctx, `f/f_c = ${fmt(rCur, 2)} → λ_g = ${fmt(lamg * 1000, 1)} mm · v_p = ${fmt(vp / C0, 2)}c`, C.x + 24, C.y + C.h - 14, { size: 10.8, family: 'mono', weight: 600, color: '#f6f9fe' });

  // Alt sağ: notlar
  const B = { x: 900, y: 460, w: 620, h: 260 };
  panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(b, 0.16), r: 20 });
  text(ctx, 'MODLAR VE KULLANIM', B.x + 24, B.y + 30, { size: 10.4, family: 'mono', weight: 600, color: b, ls: 0.7 });
  const notes = [
    ['TE10 / TM', 'Dikdörtgen kılavuzda tek modlu bant f_c ile 2f_c arasıdır; üstünde TE20/TE01 başlar.'],
    ['Dairesel kılavuz', 'Düşük kayıp ve döner bağlantı (radar); mod ayrışması ve polarizasyon kontrolü gerekir.'],
    ['Koaksiyel modlar', 'Temel TEM modu; yüksek frekansta TE11 yüksek modu uyarılır (üst frekans sınırı).'],
    ['Kullanım', 'Radar vericileri, uydu besleme zincirleri, yüksek güçlü mikrodalga ölçüm ve filtreler.'],
  ];
  notes.forEach(([k, v], i) => {
    const yy = B.y + 58 + i * 48;
    roundRect(ctx, B.x + 24, yy + 2, 4, 32, 2); ctx.fillStyle = i === 0 ? a : b; ctx.fill();
    text(ctx, k, B.x + 40, yy + 12, { size: 10.4, family: 'mono', weight: 700, color: i === 0 ? a : b, ls: 0.3 });
    text(ctx, v, B.x + 40, yy + 30, { size: 10.6, family: 'body', weight: 500, color: 'rgba(214,228,247,0.76)', maxWidth: B.w - 64 });
  });
  void u;
}

// ===========================================================================
// SAHNE 3 — Metamalzeme, DGS ve Yapısal Yüzeyler
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Metamalzeme, DGS ve Yapısal Yüzeyler', 'Veselago (1968) ve Pendry (2000): halka rezonatörler + teller negatif ε ve μ verir; faz hızı ters yöne bakar. RIS, FSS ve EBG bunun mühendislik hali.');
  // Sol: SRR hücresi + rezonans eğrisi
  const P = { x: 80, y: 212, w: 700, h: 508 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'SPLIT-RING REZONATÖR (SRR) HÜCRESİ', P.x + 24, P.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.7 });
  const cx = P.x + 190, cy = P.y + 178;
  [92, 64, 38].forEach((r, i) => {
    ctx.beginPath(); ctx.arc(cx, cy, r, 0.28, TAU - 0.28);
    ctx.strokeStyle = withAlpha(i === 1 ? b : a, 0.7 - i * 0.12); ctx.lineWidth = i === 1 ? 7 : 5;
    ctx.shadowColor = i === 1 ? b : a; ctx.shadowBlur = 8; ctx.stroke(); ctx.shadowBlur = 0;
    // yarık boşluğu
  });
  // akım okları (halka üzerinde dönen)
  for (let k = 0; k < 3; k++) {
    const ang = t * 1.1 + k * (TAU / 3) + 0.28;
    const r = 80;
    glowDot(ctx, cx + Math.cos(ang) * r, cy + Math.sin(ang) * r, 4, '#fff', 8, 0.85);
  }
  // elektrik ve manyetik alan gösterimi
  arrow(ctx, cx, cy - 138, cx, cy - 108, { color: '#fbbf24', lw: 2.2, head: 8 });
  text(ctx, 'E', cx + 10, cy - 132, { size: 11, family: 'mono', weight: 700, color: '#fbbf24' });
  text(ctx, 'H', cx + 10, cy + 130, { size: 11, family: 'mono', weight: 700, color: b });
  text(ctx, 'halka akımı', cx + 118, cy + 40, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.62)' });
  text(ctx, 'manyetik rezonans → μ < 0', cx, P.y + 304, { size: 10.6, family: 'mono', weight: 600, color: b, align: 'center' });
  text(ctx, 'tel ızgarası → ε < 0  ⇒  n = −√(εr μr) < 0', cx, P.y + 330, { size: 10.2, family: 'mono', color: 'rgba(214,228,247,0.76)', align: 'center' });
  // rezonans eğrisi (transmisyon dip)
  const gx0 = P.x + 60, gx1 = P.x + P.w - 40, gy0 = P.y + 366, gy1 = P.y + P.h - 36;
  line(ctx, gx0, gy1, gx1, gy1, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
  text(ctx, 'T(f) — bant sönümleme', gx0, gy0 - 8, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  const fRes = 0.5 + 0.12 * Math.sin(t * 0.45);
  ctx.beginPath();
  for (let i = 0; i <= 160; i++) {
    const uu = i / 160;
    const trans = 1 - 0.85 * Math.exp(-Math.pow((uu - fRes) / 0.045, 2));
    const qx = gx0 + uu * (gx1 - gx0), qy = gy1 - trans * (gy1 - gy0 - 12) - 6;
    if (i === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
  }
  ctx.strokeStyle = a; ctx.lineWidth = 2.6; ctx.stroke();
  glowDot(ctx, gx0 + fRes * (gx1 - gx0), gy0 + 12, 4.5, '#fb7185', 10, 1);
  text(ctx, 'rezonans dibi: enerji hücrede hapsolur', gx1, gy0 + 4, { size: 9.4, family: 'mono', color: 'rgba(251,113,133,0.8)', align: 'right' });

  // Orta üst: negatif kırılma
  const N = { x: 800, y: 212, w: 300, h: 240 };
  panel(ctx, N.x, N.y, N.w, N.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(b, 0.16), r: 18 });
  text(ctx, 'NEGATİF KIRILMA', N.x + 18, N.y + 26, { size: 10, family: 'mono', weight: 600, color: b, ls: 0.5 });
  const ix = N.x + 150, iy = N.y + 130;
  line(ctx, ix, N.y + 50, ix, N.y + N.h - 20, { color: 'rgba(255,255,255,0.3)', lw: 1.6 });
  line(ctx, ix - 110, iy, ix + 110, iy, { color: 'rgba(255,255,255,0.2)', lw: 1.2, dash: [4, 4] });
  // gelen ışın (sol üstten) → negatif kırılan (sağ üst değil, normalin aynı tarafında: sağ-alt? standart: gelen sol üstten normalin sağ tarafına iner; negatif kırılmada aynı tarafa, yani normalin soluna? Let's draw refracted going down-right but staying on same side of normal as incident: incident direction vector (1, -0.6) hits origin; normal +x. Incident lies above axis coming from left; refracted for n<0 goes below axis but on left side of normal? Classic diagram: incident from upper-left, normal vertical; refracted bends to same side of normal (upper-right? Hmm). Let's make interface horizontal? Use interface vertical and incident from left-above (slope down-right), normal horizontal dashed. Positive refraction would go down-right beyond dashed normal (below horizontal). Negative refraction bends up-right? Wait interface vertical at x=ix; normal horizontal (x-axis). Incident travels in +x,+y? Let's simplify visual: interface vertical; incident ray from upper-left going toward origin (down-right). Normal is horizontal. Positive n: continues down-right (below normal/horizontal, to the right). Negative n: goes up-right? Actually negative refraction: transmitted ray is on same side of normal as incident ray: incident is above horizontal; so refracted goes up-right, not down-right. That looks like reflection but transmitted wavevector has positive x and positive y (same side of normal as incident). Draw both: dashed grey "normal kırılma (n>0)" down-right, bright "negatif kırılma (n<0)" up-right. Wavefronts animated both. Good.
  const ox = ix, oy = iy;
  line(ctx, N.x + 20, oy - 70, ox, oy, { color: a, lw: 2.6, arrowEnd: true });
  arrow(ctx, N.x + 40, oy - 55, ox - 4, oy - 2, { color: a, lw: 2.6, head: 9 });
  text(ctx, 'gelen', N.x + 28, oy - 70, { size: 9.4, family: 'mono', color: a });
  // pozitif kırılma (beklenen)
  line(ctx, ox, oy, N.x + 280, oy + 62, { color: 'rgba(255,255,255,0.28)', lw: 2, dash: [5, 4] });
  text(ctx, 'n>0 (beklenen)', N.x + 280, oy + 82, { size: 8.8, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  // negatif kırılma
  arrow(ctx, ox + 3, oy - 2, N.x + 278, oy - 70, { color: '#34d399', lw: 2.8, head: 9 });
  text(ctx, 'n<0', N.x + 278, oy - 78, { size: 10.5, family: 'mono', weight: 700, color: '#34d399', align: 'right' });
  for (let k = 0; k < 3; k++) {
    const s = mod(t * 0.5 + k / 3, 1);
    glowDot(ctx, lerp(ox + 30, N.x + 270, s), lerp(oy - 12, oy - 66, s), 3, '#34d399', 8, 0.85);
  }
  text(ctx, 'faz hızı ters yön', N.x + 18, N.y + N.h - 14, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.58)' });

  // Sağ üst: RIS
  const R = { x: 1120, y: 212, w: 400, h: 240 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha('#fbbf24', 0.18), r: 18 });
  text(ctx, 'YENİDEN YAPILANDIRILABİLİR AKILLI YÜZEY (RIS)', R.x + 18, R.y + 26, { size: 9.4, family: 'mono', weight: 600, color: '#fbbf24', ls: 0.3 });
  // Tx, engel, RIS paneli, kullanıcı
  const txX = R.x + 42, ty = R.y + 118, pnx = R.x + 234;
  circle(ctx, txX, ty, 7, { fill: a }); text(ctx, 'Tx', txX, ty - 16, { size: 9.4, family: 'mono', weight: 700, color: a, align: 'center' });
  // RIS yüzeyi dikey
  line(ctx, pnx, R.y + 64, pnx, R.y + 182, { color: '#fbbf24', lw: 5 });
  for (let k = 0; k < 6; k++) {
    const py = R.y + 74 + k * 19;
    const ph = 0.5 + 0.5 * Math.sin(t * 2.4 + k * 0.7);
    roundRect(ctx, pnx - 8, py - 6, 16, 12, 3); ctx.fillStyle = D.mix('#1a2a44', '#fbbf24', 0.3 + 0.4 * ph); ctx.fill();
  }
  // engel
  roundRect(ctx, pnx + 54, ty - 22, 22, 44, 5); ctx.fillStyle = 'rgba(251,113,133,0.3)'; ctx.fill(); ctx.strokeStyle = 'rgba(251,113,133,0.6)'; ctx.lineWidth = 1.4; ctx.stroke();
  text(ctx, 'engel', pnx + 65, ty + 40, { size: 8.6, family: 'mono', color: 'rgba(251,113,133,0.8)', align: 'center' });
  // kullanıcı
  const ux = R.x + 340, uy = R.y + 106;
  circle(ctx, ux, uy - 16, 7, { fill: 'none', stroke: b, lw: 2 }); line(ctx, ux, uy - 8, ux, uy + 12, { color: b, lw: 2 }); line(ctx, ux - 9, uy + 2, ux + 9, uy + 2, { color: b, lw: 2 });
  text(ctx, 'kullanıcı', ux, uy + 30, { size: 8.8, family: 'mono', color: b, align: 'center' });
  // gelen ve yansıyan ışınlar
  line(ctx, txX + 8, ty, pnx - 4, ty - 18, { color: withAlpha(a, 0.7), lw: 2.2 });
  line(ctx, pnx + 4, ty - 12, ux - 8, uy - 8, { color: withAlpha('#fbbf24', 0.75), lw: 2.2 });
  flowDots(ctx, (s) => [lerp(txX + 8, pnx - 4, s), lerp(ty, ty - 18, s)], t, { count: 3, speed: 0.45, size: 2.8, color: a, tail: 1 });
  flowDots(ctx, (s) => [lerp(pnx + 4, ux - 8, s), lerp(ty - 12, uy - 8, s)], t, { count: 3, speed: 0.45, size: 2.8, color: '#fbbf24', tail: 1 });
  // faz profili çubukları
  const ph0 = R.x + 18, py0 = R.y + R.h - 18;
  for (let k = 0; k < 12; k++) {
    const hh = 8 + 14 * (0.5 + 0.5 * Math.sin(t * 2 + k * 0.55));
    line(ctx, ph0 + k * 11, py0, ph0 + k * 11, py0 - hh, { color: withAlpha('#fbbf24', 0.5), lw: 4 });
  }
  text(ctx, 'her hücre faz kaydırır → ışın yönlenir', R.x + 160, R.y + R.h - 14, { size: 9, family: 'mono', color: 'rgba(214,228,247,0.7)' });

  // Sağ alt: kartlar
  const cards = [
    ['KÖKEN', 'Veselago (1968) negatif kırılmayı öngördü; Pendry (2000) SRR + tel ile mikrodalgada gösterdi.', b],
    ['UYGULAMALAR', 'RIS, frekans seçici yüzey (FSS), elektromanyetik bant aralığı (EBG), DGS ve anten miniaturizasyonu.', a],
    ['KISITLAR', 'Dar bant, dielektrik/iletken kayıp, üretim toleransı ve maliyet; yüksek frekansta daha da zor.', '#fbbf24'],
  ];
  cards.forEach(([ti, sub, col], i) => {
    const x = 800 + i * 246, y = 472, w = 234, h = 248;
    panel(ctx, x, y, w, h, { fill: D.mix('#08101d', col, 0.055), stroke: withAlpha(col, 0.22), r: 16 });
    roundRect(ctx, x + 16, y + 18, 4, 26, 2); ctx.fillStyle = col; ctx.fill();
    text(ctx, ti, x + 28, y + 36, { size: 10.4, family: 'mono', weight: 700, color: col, ls: 0.5 });
    D.paragraph(ctx, sub, x + 16, y + 72, w - 32, { size: 12, weight: 500, color: 'rgba(214,228,247,0.76)', lh: 1.5, maxLines: 6 });
  });
  void u;
}

// ===========================================================================
// SAHNE 4 — Milimetre Dalga, Terahertz ve Fotonik
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Milimetre Dalga, Terahertz ve Fotonik', '30–300 GHz mmWave; 0,1–10 THz terahertz boşluğu. 140 GHz’de 1 km FSPL 135,4 dB; 140 ve 220 GHz atmosfer pencereleri.');
  const fCur = Math.pow(10, lerp(Math.log10(1e9), Math.log10(10e12), mod(t * 0.045, 1)));
  const lamCur = C0 / fCur;
  // Üst: spektrum
  const P = { x: 80, y: 212, w: 1440, h: 210 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'MİLİMETRE DALGA → TERAHERTZ  ·  1 GHz – 10 THz', P.x + 24, P.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 0.7 });
  const sx0 = P.x + 70, sx1 = P.x + P.w - 70, sy = P.y + 106;
  const xOf = (f) => sx0 + (Math.log10(f / 1e9) / 4) * (sx1 - sx0);
  // bölgeler
  const regions = [
    [1e9, 30e9, 'RF / mikrodalga', '#60a5fa', 0.25],
    [30e9, 300e9, 'mmWave (30–300 GHz)', '#fbbf24', 0.5],
    [100e9, 300e9, 'sub-THz', '#f472b6', 0.45],
    [1e11, 1e13, 'TERAHERTZ BOŞLUĞU (0,1–10 THz)', '#a78bfa', 0.4],
  ];
  regions.forEach(([f0, f1, l, col, al], i) => {
    const x0 = xOf(f0), x1 = xOf(f1);
    roundRect(ctx, x0, sy - 20 - (i > 1 ? 28 : 0), x1 - x0 - 3, 28, 7); ctx.fillStyle = withAlpha(col, al * 0.6); ctx.fill();
    ctx.strokeStyle = withAlpha(col, 0.6); ctx.lineWidth = 1.2; ctx.stroke();
  });
  text(ctx, 'RF / mikrodalga', xOf(5e9), sy + 2, { size: 9.6, family: 'mono', color: '#93c5fd' });
  text(ctx, 'mmWave 30–300 GHz', (xOf(30e9) + xOf(300e9)) / 2, sy + 2, { size: 10, family: 'mono', weight: 600, color: '#fbbf24', align: 'center' });
  text(ctx, 'sub-THz', (xOf(100e9) + xOf(300e9)) / 2, sy - 38, { size: 9.2, family: 'mono', color: '#f9a8d4', align: 'center' });
  text(ctx, 'TERAHERTZ BOŞLUĞU 0,1–10 THz', (xOf(1e11) + xOf(1e13)) / 2, sy - 38, { size: 10, family: 'mono', weight: 700, color: '#c4b5fd', align: 'center' });
  // atmosfer pencereleri
  [140e9, 220e9, 300e9].forEach((ff) => {
    const px = xOf(ff);
    line(ctx, px, sy - 66, px, sy + 42, { color: 'rgba(52,211,153,0.5)', lw: 1.2, dash: [3, 4] });
    text(ctx, `${Math.round(ff / 1e9)}G`, px, sy + 58, { size: 9.2, family: 'mono', color: '#34d399', align: 'center' });
  });
  // eksen
  line(ctx, sx0, sy + 20, sx1, sy + 20, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
  [1e9, 10e9, 100e9, 1e12, 10e12].forEach((ff) => {
    const px = xOf(ff);
    line(ctx, px, sy + 20, px, sy + 28, { color: 'rgba(255,255,255,0.3)', lw: 1.2 });
    text(ctx, ff >= 1e12 ? `${ff / 1e12} THz` : `${ff / 1e9} GHz`, px, sy + 44, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  });
  // canlı imleç
  const cx = xOf(fCur);
  line(ctx, cx, sy - 52, cx, sy + 62, { color: '#fff', lw: 1.4, alpha: 0.8 });
  glowDot(ctx, cx, sy, 5.5, '#fff', 12, 1);
  const fLabel = fCur >= 1e12 ? `${fmt(fCur / 1e12, 2)} THz` : fCur >= 1e9 ? `${fmt(fCur / 1e9, fCur < 10e9 ? 1 : 0)} GHz` : `${fmt(fCur / 1e6, 0)} MHz`;
  const lamLabel = lamCur >= 1e-3 ? `${fmt(lamCur * 1000, 2)} mm` : lamCur >= 1e-6 ? `${fmt(lamCur * 1e6, 1)} µm` : `${fmt(lamCur, 1)} m`;
  tag(ctx, clamp(cx - 90, P.x + 10, P.x + P.w - 190), P.y + 48, `f = ${fLabel} · λ = ${lamLabel}`, { color: '#07101a', bg: '#f7fafe', size: 10.8, weight: 700, upper: false, padX: 9, padY: 4.5 });

  // Alt sol: FSPL vs f
  const G = { x: 80, y: 442, w: 820, h: 278 };
  panel(ctx, G.x, G.y, G.w, G.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, '1 km SERBEST UZAY YOL KAYBI (dB)', G.x + 24, G.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 0.7 });
  const gx0 = G.x + 72, gx1 = G.x + G.w - 36, gy0 = G.y + 58, gy1 = G.y + G.h - 46;
  const px = (f) => gx0 + (Math.log10(f / 1e9) / 3.4) * (gx1 - gx0);
  const py = (v) => gy1 - ((v - 90) / 70) * (gy1 - gy0);
  [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2500].forEach((ff) => {
    const qx = px(ff * 1e9);
    line(ctx, qx, gy0, qx, gy1, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    if ([1, 10, 100, 1000].includes(ff)) text(ctx, ff >= 1000 ? `${ff / 1000} THz` : `${ff}G`, qx, gy1 + 18, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  });
  [100, 110, 120, 130, 140, 150].forEach((v) => {
    line(ctx, gx0, py(v), gx1, py(v), { color: 'rgba(255,255,255,0.05)', lw: 1 });
    text(ctx, v, gx0 - 10, py(v) + 4, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  });
  ctx.beginPath();
  for (let i = 0; i <= 140; i++) {
    const ff = 1e9 * Math.pow(10, (i / 140) * 3.4);
    const db = fsplDb(ff / 1e6, 1);
    const qx = px(ff), qy = py(db);
    if (i === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
  }
  ctx.strokeStyle = a; ctx.lineWidth = 2.8; ctx.shadowColor = a; ctx.shadowBlur = 10; ctx.stroke(); ctx.shadowBlur = 0;
  const fCap = Math.min(fCur, 2500e9);
  const dbCur = fsplDb(fCap / 1e6, 1);
  line(ctx, px(fCap), gy0, px(fCap), gy1, { color: 'rgba(255,255,255,0.4)', lw: 1.2, dash: [4, 4] });
  glowDot(ctx, px(fCap), py(dbCur), 5.2, '#fff', 12, 1);
  tag(ctx, clamp(px(fCap) - 120, gx0, gx1 - 220), gy0 + 22, `FSPL(1 km) = ${fmt(dbCur, 1)} dB`, { color: '#07101a', bg: a, size: 10.4, weight: 700, upper: false, padX: 8, padY: 4 });
  // örnek işaretler
  [[3.5, '3,5G'], [28, '28G'], [140, '140G'], [300, '300G']].forEach(([g, l]) => {
    const ff = g * 1e9, db = fsplDb(g * 1000, 1);
    if (ff <= 2500e9) { circle(ctx, px(ff), py(db), 3.4, { fill: '#fbbf24' }); text(ctx, l, px(ff), py(db) - 10, { size: 8.8, family: 'mono', color: 'rgba(251,191,36,0.85)', align: 'center' }); }
  });

  // Alt sağ: fotonik THz kaynağı + uygulamalar
  const R = { x: 920, y: 442, w: 600, h: 278 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'FOTONİK DESTEKLİ TERAHERTZ KAYNAĞI', R.x + 24, R.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.6 });
  const by = R.y + 92;
  const blocks = [['CW LAZER', '#fbbf24'], ['MODÜLATÖR', b], ['UTC-PD', '#34d399'], ['THz ANTEN', a]];
  blocks.forEach(([ti, col], i) => {
    const bx = R.x + 24 + i * 138, bw = 118, bh = 54;
    const act = mod(t * 0.26 - i * 0.1, 1) < 0.34;
    roundRect(ctx, bx, by, bw, bh, 10); ctx.fillStyle = act ? D.mix('#0b1424', col, 0.18) : 'rgba(9,15,27,0.8)'; ctx.fill(); ctx.strokeStyle = withAlpha(col, act ? 0.8 : 0.32); ctx.lineWidth = act ? 2 : 1.3; ctx.stroke();
    text(ctx, ti, bx + bw / 2, by + 32, { size: 11.2, family: 'mono', weight: 700, color: '#f7fafe', align: 'center' });
    if (i < blocks.length - 1) arrow(ctx, bx + bw + 2, by + bh / 2, bx + bw + 16, by + bh / 2, { color: 'rgba(220,235,255,0.45)', lw: 1.6, head: 6 });
  });
  // optik darbe ve THz dalgaları
  flowDots(ctx, (s) => [lerp(R.x + 40, R.x + 300, s), by - 14], t, { count: 4, speed: 0.5, size: 3, color: '#fbbf24', tail: 1 });
  for (let k = 0; k < 5; k++) {
    const rp = mod(t * 0.44 + k / 5, 1);
    ctx.beginPath(); ctx.arc(R.x + 470, by + 27, 14 + rp * 78, -0.55, 0.55);
    ctx.strokeStyle = withAlpha(a, (1 - rp) * 0.55); ctx.lineWidth = 2; ctx.stroke();
  }
  text(ctx, 'optik darbe', R.x + 140, by - 24, { size: 9.2, family: 'mono', color: 'rgba(251,191,36,0.8)' });
  text(ctx, 'THz ışıma', R.x + 498, by + 6, { size: 9.2, family: 'mono', color: a });
  // uygulama çipleri
  const apps = ['Yüksek çözünürlüklü görüntüleme', 'Madde / spektroskopi', 'ISAC: algılama + iletişim', '6G sub-THz araştırmaları'];
  apps.forEach((s, i) => {
    const bx = R.x + 24 + (i % 2) * 276, byy = R.y + 176 + Math.floor(i / 2) * 36;
    circle(ctx, bx + 6, byy - 4, 2.6, { fill: i < 2 ? '#34d399' : b });
    text(ctx, s, bx + 18, byy, { size: 11, family: 'body', weight: 600, color: 'rgba(222,234,250,0.84)' });
  });
  text(ctx, 'THz boşluğu: klasik elektronik güç üretemez, optik yöntemler verimli tespit edemez.', R.x + 24, R.y + R.h - 16, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.56)' });
  void u;
}

export function renderCh10(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
