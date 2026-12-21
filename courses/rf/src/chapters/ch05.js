// Bölüm 05 — Rezonatörler ve Filtreler (4 sahne)
import * as D from '../engine/draw.js';
import {
  TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, tag, arrow, glowDot,
  flowDots, fmt, photoWithCredit,
} from './rf-common.js';
import {
  lcResonanceHz, resonatorQ, cohnInsertionLossDb, CHEB3_01_SUM, butterworthDb, chebyshevLpDb, ellipticLpDb, besselLpDb,
} from '../data/rf-math.js';

const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// ===========================================================================
// SAHNE 1 — Rezonans ve Q Faktörü
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Rezonans ve Q Faktörü', 'L = 100 nH, C = 10 pF → f₀ = 159,15 MHz. Q = ω₀L/R: yüklü Q elli ise bant genişliği 3,18 MHz olur.');
  const L = 100e-9, C = 10e-12, f0 = lcResonanceHz(L, C), w0 = TAU * f0;
  const R = 2, Q = resonatorQ(w0, L, R); // 50
  // Sol: LC devresi + enerji salınımı
  const P = { x: 80, y: 212, w: 680, h: 348 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'LC REZONATÖRÜ  ·  ENERJİ ALANLAR ARASINDA SALINIR', P.x + 24, P.y + 32, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.8 });
  const osc = Math.cos(t * 2.6);
  const cxL = P.x + 190, cyL = P.y + 150;
  // bobin (üst kol)
  line(ctx, cxL - 90, cyL - 56, cxL - 58, cyL - 56, { color: 'rgba(226,238,254,0.55)', lw: 3 });
  for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(cxL - 58 + k * 16 + 8, cyL - 56, 8, Math.PI, 0, false); ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2.8; ctx.stroke(); }
  line(ctx, cxL + 24, cyL - 56, cxL + 58, cyL - 56, { color: 'rgba(226,238,254,0.55)', lw: 3 });
  // alan halkaları bobin çevresinde
  for (let k = 0; k < 3; k++) {
    const rad = 26 + k * 12 + 4 * Math.sin(t * 2.6);
    ctx.beginPath(); ctx.ellipse(cxL - 18, cyL - 56, rad, 14 + k * 4, 0, 0, TAU);
    ctx.strokeStyle = withAlpha('#fbbf24', (0.35 - k * 0.08) * (0.5 + 0.5 * Math.abs(osc))); ctx.lineWidth = 1.6; ctx.stroke();
  }
  // yan kollar ve kondansatör
  line(ctx, cxL - 90, cyL - 56, cxL - 90, cyL + 56, { color: 'rgba(226,238,254,0.55)', lw: 3 });
  line(ctx, cxL + 58, cyL - 56, cxL + 58, cyL + 56, { color: 'rgba(226,238,254,0.55)', lw: 3 });
  line(ctx, cxL - 90, cyL + 56, cxL - 8, cyL + 56, { color: 'rgba(226,238,254,0.55)', lw: 3 });
  line(ctx, cxL + 8, cyL + 56, cxL + 58, cyL + 56, { color: 'rgba(226,238,254,0.55)', lw: 3 });
  line(ctx, cxL - 8, cyL + 32, cxL - 8, cyL + 80, { color: b, lw: 4 });
  line(ctx, cxL + 8, cyL + 32, cxL + 8, cyL + 80, { color: b, lw: 4 });
  // yük plakaları (charge glow)
  const charge = Math.abs(osc);
  glowDot(ctx, cxL - 8, cyL + 56, 4 + 3 * charge, b, 12, 0.25 + 0.65 * charge);
  circle(ctx, cxL + 22, cyL + 56, 3, { fill: '#fb7185' });
  text(ctx, 'R = 2 Ω (kayıp)', cxL + 32, cyL + 60, { size: 9.8, family: 'mono', color: 'rgba(251,113,133,0.85)' });
  text(ctx, 'L = 100 nH', cxL - 18, cyL - 86, { size: 11.5, family: 'mono', weight: 600, color: '#fbbf24', align: 'center' });
  text(ctx, 'C = 10 pF', cxL - 44, cyL + 102, { size: 11.5, family: 'mono', weight: 600, color: b });
  // V ve I eğrileri (90° faz farkı)
  const wx = P.x + 372, ww = 278, wy = P.y + 108;
  text(ctx, 'V (kapasitör)', wx, wy - 44, { size: 10, family: 'mono', color: b });
  text(ctx, 'I (bobin)', wx, wy - 24, { size: 10, family: 'mono', color: '#fbbf24' });
  ctx.beginPath(); for (let i = 0; i <= 100; i++) { const uu = i / 100; const px = wx + uu * ww; const py = wy + 20 * Math.cos(TAU * 2.4 * uu - t * 2.6); if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
  ctx.strokeStyle = b; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.beginPath(); for (let i = 0; i <= 100; i++) { const uu = i / 100; const px = wx + uu * ww; const py = wy + 64 + 20 * Math.sin(TAU * 2.4 * uu - t * 2.6); if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
  ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2.4; ctx.stroke();
  // okumalar
  const rows = [
    ['f₀ = 1/(2π√LC)', `${fmt(f0 / 1e6, 2)} MHz`, a],
    ['Q = ω₀L/R', fmt(Q, 0), '#fbbf24'],
    ['BW = f₀/Q', `${fmt(f0 / Q / 1e6, 2)} MHz`, '#34d399'],
    ['τ = 2Q/ω₀', `${fmt((2 * Q / w0) * 1e9, 0)} ns`, b],
  ];
  rows.forEach(([k, v, col], i) => {
    const bx = P.x + 24 + (i % 2) * 314, by = P.y + 236 + Math.floor(i / 2) * 50;
    text(ctx, k, bx, by, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.58)' });
    text(ctx, v, bx, by + 22, { size: 17, family: 'mono', weight: 600, color: col });
  });

  // Sağ: frekans yanıtı Q ailesi
  const Sm = { x: 780, y: 212, w: 740, h: 348 };
  panel(ctx, Sm.x, Sm.y, Sm.w, Sm.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'REZONANS EĞRİSİ  |H(f)|  ·  Q KARŞILAŞTIRMASI', Sm.x + 24, Sm.y + 32, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 0.7 });
  const gx0 = Sm.x + 70, gx1 = Sm.x + Sm.w - 34, gy0 = Sm.y + 64, gy1 = Sm.y + Sm.h - 54;
  const px = (f) => gx0 + ((f - 0.94) / 0.12) * (gx1 - gx0);
  const py = (db) => gy0 + clamp(-db / 30, 0, 1) * (gy1 - gy0);
  for (let db = 0; db >= -30; db -= 10) {
    line(ctx, gx0, py(db), gx1, py(db), { color: db === -3 ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.06)', lw: 1, dash: db === -3 ? [4, 4] : null });
    text(ctx, db === 0 ? '0' : `−${Math.abs(db)}`, gx0 - 10, py(db) + 4, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  }
  [0.94, 0.97, 1.0, 1.03, 1.06].forEach((f) => {
    line(ctx, px(f), gy0, px(f), gy1, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    text(ctx, fmt(f, 2), px(f), gy1 + 20, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  });
  const qs = [{ q: 10, col: '#34d399' }, { q: 50, col: '#fbbf24' }, { q: 200, col: b }];
  qs.forEach(({ q: qv, col }, qi) => {
    const hl = qi === 1;
    ctx.beginPath();
    for (let i = 0; i <= 260; i++) {
      const f = lerp(0.94, 1.06, i / 260);
      const det = f - 1 / f;
      const db = -10 * Math.log10(1 + qv * qv * det * det);
      const qx = px(f), qy = py(db);
      if (i === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
    }
    ctx.strokeStyle = col; ctx.lineWidth = hl ? 3 : 2; ctx.globalAlpha = hl ? 1 : 0.72;
    if (hl) { ctx.shadowColor = col; ctx.shadowBlur = 10; }
    ctx.stroke(); ctx.shadowBlur = 0; ctx.globalAlpha = 1;
  });
  // canlı işaretçi (f0)
  glowDot(ctx, px(1), gy0 + 6, 4.5, '#fff', 10, 0.9);
  text(ctx, 'f₀', px(1), gy1 + 38, { size: 10.6, family: 'mono', weight: 600, color: '#fff', align: 'center' });
  // lejant
  qs.forEach(({ q: qv, col }, i) => {
    const lx = Sm.x + 360 + i * 122, ly = Sm.y + 54;
    line(ctx, lx, ly - 4, lx + 18, ly - 4, { color: col, lw: 3 });
    text(ctx, `Q = ${qv}`, lx + 24, ly, { size: 10.6, family: 'mono', weight: 600, color: col });
  });
  text(ctx, `BW(Q=50) = ${fmt(f0 / 50 / 1e6, 2)} MHz`, gx1 - 8, gy1 + 38, { size: 10.4, family: 'mono', weight: 600, color: '#fbbf24', align: 'right' });

  // Alt formül şeridi
  const F = { x: 80, y: 580, w: 1440, h: 140 };
  panel(ctx, F.x, F.y, F.w, F.h, { fill: 'rgba(7,13,24,0.68)', stroke: withAlpha(a, 0.15), r: 18 });
  const items = [
    ['REZONANS', 'f₀ = 1 / (2π√(LC))', 'L veya C artarsa f₀ düşer'],
    ['KALİTE FAKTÖRÜ', 'Q = ω₀L/R = (1/R)√(L/C)', 'Kayıp R ↑ → Q ↓, bant genişler'],
    ['BANT GENİŞLİĞİ', 'BW = f₀ / Q_L', 'QL yüklü Q; dış devre kaybı dahil'],
    ['SÖNÜMLENME', 'V(t) ∝ exp(−ω₀t / 2Q)', 'Q ↑ → salınım daha uzun yaşar'],
  ];
  items.forEach(([ti, eq, sub], i) => {
    const bx = F.x + 24 + i * 354;
    if (i > 0) line(ctx, bx - 16, F.y + 26, bx - 16, F.y + F.h - 24, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    text(ctx, ti, bx, F.y + 34, { size: 10.4, family: 'mono', weight: 700, color: i === 1 ? '#fbbf24' : a, ls: 0.6 });
    text(ctx, eq, bx, F.y + 76, { size: 17, family: 'mono', weight: 600, color: '#f6f9fe' });
    text(ctx, sub, bx, F.y + 108, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.62)' });
  });
  void u; void ep;
}

// ===========================================================================
// SAHNE 2 — Dağıtılmış Rezonatörler, Kristal ve Kavite
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Dağıtılmış Rezonatörler, Kristal ve Kavite', 'λ/4 kısa stub, yarım dalga hat, metal kavite ve kuvars kristal: Q binlerden milyonlara çıkar.');
  // Sol: üç rezonatör diyagramı
  const P = { x: 80, y: 212, w: 820, h: 348 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'DAĞILMIŞ REZONATÖRLER', P.x + 24, P.y + 32, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.0 });
  const cards = [
    { x: P.x + 24, ti: 'λ/4 KISA STUB', col: a },
    { x: P.x + 286, ti: 'λ/2 HAT', col: b },
    { x: P.x + 548, ti: 'KAVİTE MODU', col: '#fbbf24' },
  ];
  cards.forEach((c, i) => {
    panel(ctx, c.x, P.y + 54, 246, 270, { fill: D.mix('#08101d', c.col, 0.05), stroke: withAlpha(c.col, 0.22), r: 15 });
    text(ctx, c.ti, c.x + 16, P.y + 82, { size: 10, family: 'mono', weight: 700, color: c.col, ls: 0.5 });
    const cx = c.x + 123, base = P.y + 286;
    if (i === 0) {
      // kısa stub: bottom short, top open; V max top? short → V=0 bottom, I max bottom
      line(ctx, cx, base, cx, P.y + 116, { color: 'rgba(226,238,254,0.6)', lw: 3 });
      line(ctx, cx - 26, base, cx + 26, base, { color: 'rgba(226,238,254,0.5)', lw: 2.4 });
      for (let k = 0; k < 3; k++) line(ctx, cx - 14 + k * 14, base + 4, cx - 8 + k * 14, base + 12, { color: 'rgba(226,238,254,0.4)', lw: 1.5 });
      // standing wave voltage envelope along z (short at bottom): V ~ sin(k z)
      const env = (uu) => Math.abs(Math.sin((uu * Math.PI) / 2)); // 0 bottom → 1 top
      ctx.beginPath();
      for (let k = 0; k <= 60; k++) { const uu = k / 60; const py = base - uu * 170; const px = cx + env(uu) * 42 * Math.sin(Math.PI / 2) * (0.75 + 0.25 * Math.cos(t * 2.2)); if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
      ctx.strokeStyle = c.col; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.beginPath();
      for (let k = 0; k <= 60; k++) { const uu = k / 60; const py = base - uu * 170; const px = cx - env(uu) * 42 * (0.75 + 0.25 * Math.cos(t * 2.2)); if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
      ctx.stroke();
      text(ctx, 'üst: açık (V max)', cx + 108, P.y + 126, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.62)', align: 'right' });
      text(ctx, 'alt: kısa (V = 0)', cx + 108, P.y + 282, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.62)', align: 'right' });
      text(ctx, 'f₀ = c / 4l', c.x + 16, P.y + 308, { size: 12, family: 'mono', weight: 600, color: c.col });
    } else if (i === 1) {
      // yarım dalga: iki uç açık, ortada akım? V max uçlarda, V=0 ortada? Yarım dalga açık iki uç → V max uçlarda, V min ortada.
      const env = (uu) => Math.abs(Math.cos(Math.PI * uu));
      // çizgiler iki iletken
      line(ctx, cx - 14, base, cx - 14, P.y + 116, { color: 'rgba(226,238,254,0.45)', lw: 2 });
      line(ctx, cx + 14, base, cx + 14, P.y + 116, { color: 'rgba(226,238,254,0.45)', lw: 2 });
      ctx.beginPath();
      for (let k = 0; k <= 70; k++) { const uu = k / 70; const py = base - uu * 170; const px = cx + env(uu) * 44 * (0.75 + 0.25 * Math.cos(t * 2.2)); if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
      ctx.strokeStyle = c.col; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.beginPath();
      for (let k = 0; k <= 70; k++) { const uu = k / 70; const py = base - uu * 170; const px = cx - env(uu) * 44 * (0.75 + 0.25 * Math.cos(t * 2.2)); if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
      ctx.stroke();
      text(ctx, 'uçlar açık: V max', cx, P.y + 110, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.62)', align: 'center' });
      text(ctx, 'f₀ = c / 2l', c.x + 16, P.y + 308, { size: 12, family: 'mono', weight: 600, color: c.col });
    } else {
      // kavite dikdörtgeni + mod çizgileri
      roundRect(ctx, cx - 82, P.y + 110, 164, 176, 14); ctx.fillStyle = 'rgba(12,20,36,0.85)'; ctx.fill(); ctx.strokeStyle = withAlpha(c.col, 0.65); ctx.lineWidth = 2.2; ctx.stroke();
      for (let k = 0; k < 7; k++) {
        const xx = cx - 64 + k * 21;
        const amp = 0.55 + 0.45 * Math.sin(t * 2.2 + k * 0.7);
        ctx.beginPath(); ctx.moveTo(xx, P.y + 134); ctx.bezierCurveTo(xx + 26 * amp, P.y + 168, xx + 26 * amp, P.y + 228, xx, P.y + 262);
        ctx.strokeStyle = withAlpha(c.col, 0.25 + 0.5 * amp); ctx.lineWidth = 2; ctx.stroke();
      }
      text(ctx, 'TE₁₀₁ modu · metal duvar', cx, P.y + 302, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.62)', align: 'center' });
      text(ctx, 'Q ~ 10³–10⁵', c.x + 16, P.y + 308, { size: 12, family: 'mono', weight: 600, color: c.col });
    }
  });

  // Sağ üst: Q karşılaştırma
  const R = { x: 920, y: 212, w: 600, h: 246 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'Q DEĞERİ KARŞILAŞTIRMASI (LOG ÖLÇEK)', R.x + 24, R.y + 32, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 0.8 });
  const qs2 = [
    ['LC tank', 100, 10, 200, '#7cc4ff', 'tipik 10–200'],
    ['Kavite', 10000, 1000, 100000, '#fbbf24', '10³–10⁵'],
    ['Dielektrik DRO', 20000, 10000, 100000, '#f472b6', '~10⁴'],
    ['Kuvars kristal', 200000, 10000, 1000000, b, '10⁴–10⁶'],
  ];
  qs2.forEach(([l, v, lo, hi, col, txt], i) => {
    const yy = R.y + 68 + i * 42;
    text(ctx, l, R.x + 24, yy, { size: 11.2, family: 'body', weight: 600, color: 'rgba(224,236,250,0.85)' });
    const bx0 = R.x + 166, bw = 300;
    const xOf = (q) => bx0 + (Math.log10(q) - 1) / 5 * bw;
    line(ctx, bx0, yy - 4, bx0 + bw, yy - 4, { color: 'rgba(255,255,255,0.07)', lw: 6, cap: 'round' });
    const pulse = 0.55 + 0.45 * Math.abs(Math.sin(t * 1.4 + i));
    line(ctx, xOf(lo), yy - 4, xOf(hi), yy - 4, { color: withAlpha(col, 0.25 + 0.2 * pulse), lw: 5, cap: 'round' });
    glowDot(ctx, xOf(v), yy - 4, 4.5, col, 10, 1);
    text(ctx, txt, R.x + R.w - 22, yy, { size: 10.4, family: 'mono', color: withAlpha(col, 0.85), align: 'right' });
  });
  // eksen tikleri
  [10, 100, 1000, 10000, 100000, 1000000].forEach((q) => {
    const px = R.x + 166 + (Math.log10(q) - 1) / 5 * 300;
    text(ctx, q >= 1000 ? `10${q === 1000 ? '³' : q === 10000 ? '⁴' : q === 100000 ? '⁵' : '⁶'}` : String(q), px, R.y + R.h - 18, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'center' });
  });

  // Sağ alt: foto (magnetron)
  photoWithCredit(ctx, 'img/history/magnetron.webp', 920, 472, 600, 248, 'HCRS Home Labor Page · CC BY-SA 2.0 at', {
    accent: '#fbbf24', t, alignY: 0.5, kenBurns: 0.045, badge: 'KAVİTE MAGNETRON', caption: 'Radar vericisinin kalbi: kavite rezonatörleri',
  });

  // Sol alt: notlar
  const B = { x: 80, y: 580, w: 820, h: 140 };
  panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(7,13,24,0.68)', stroke: withAlpha(a, 0.15), r: 18 });
  const notes = [
    ['KRISTAL (BVD)', 'Seri + paralel rezonans; Q 10⁴–10⁶, frekans referansı (saat, osilatör).'],
    ['KAVİTE & DRO', 'Yüksek güç ve düşük faz gürültüsü; radar, uydu yer istasyonu, baz istasyonu.'],
    ['KAPLAMA / KUPLEJ', 'Aşırı, eksik, kritik kuplaj; yüklü Q dış devreyle belirlenir.'],
  ];
  notes.forEach(([ti, sub], i) => {
    const bx = B.x + 24 + i * 268;
    roundRect(ctx, bx, B.y + 22, 4, 24, 2); ctx.fillStyle = i === 2 ? b : a; ctx.fill();
    text(ctx, ti, bx + 14, B.y + 38, { size: 10.2, family: 'mono', weight: 700, color: i === 2 ? b : a, ls: 0.4 });
    D.paragraph(ctx, sub, bx + 14, B.y + 64, 236, { size: 10.8, weight: 500, color: 'rgba(214,228,247,0.74)', lh: 1.42, maxLines: 4 });
  });
  void u;
}

// ===========================================================================
// SAHNE 3 — Filtre Tipleri: Butterworth, Chebyshev, Eliptik
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Filtre Tipleri: Butterworth, Chebyshev, Eliptik', 'Beşinci mertebe alçak geçiren: Butterworth en düz, Chebyshev dalgalı ama dik, eliptik söndürmede sıfırlı, Bessel doğrusal fazlı.');
  const fcur = lerp(0.2, 2.2, mod(t * 0.06, 1));
  // Sol grafik
  const P = { x: 80, y: 212, w: 900, h: 392 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'NORMALİZE ALÇAK GEÇİREN YANIT (5. MERTEBE)', P.x + 24, P.y + 32, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 0.8 });
  const gx0 = P.x + 74, gx1 = P.x + P.w - 34, gy0 = P.y + 66, gy1 = P.y + P.h - 52;
  const px = (w) => gx0 + ((w) / 2.2) * (gx1 - gx0);
  const py = (db) => gy0 + clamp(-db / 60, 0, 1) * (gy1 - gy0);
  for (let db = 0; db >= -60; db -= 10) {
    line(ctx, gx0, py(db), gx1, py(db), { color: db === -3 ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.06)', lw: 1, dash: db === -3 ? [4, 4] : null });
    text(ctx, db === 0 ? '0' : `−${Math.abs(db)}`, gx0 - 10, py(db) + 4, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  }
  for (let w = 0; w <= 2.2; w += 0.2) {
    line(ctx, px(w), gy0, px(w), gy1, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    if (Math.abs(w * 2 - Math.round(w * 2)) < 0.01) text(ctx, fmt(w, 1), px(w), gy1 + 20, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  }
  text(ctx, 'ω / ωc', gx1, gy1 + 38, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  text(ctx, 'dB', gx0 - 10, gy0 - 12, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  const filt = [
    { name: 'Butterworth', fn: (w) => butterworthDb(w, 5), col: a },
    { name: 'Chebyshev 0,5 dB', fn: (w) => chebyshevLpDb(w, 5, 0.5), col: '#fbbf24' },
    { name: 'Eliptik (Cauer)', fn: (w) => ellipticLpDb(w, 5), col: '#f472b6' },
    { name: 'Bessel', fn: (w) => besselLpDb(w, 5), col: '#34d399' },
  ];
  const rev = ep(u, 0.02, 0.25) * 0.4 + 0.6 * ep(u, 0.05, 0.35);
  filt.forEach((ft) => {
    ctx.beginPath();
    const nShow = Math.max(2, Math.round(180 * clamp(rev + 0.25, 0, 1)));
    for (let i = 0; i <= nShow; i++) {
      const w = (i / 180) * 2.2;
      const db = Math.max(-60, ft.fn(w));
      const qx = px(w), qy = py(db);
      if (i === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
    }
    ctx.strokeStyle = ft.col; ctx.lineWidth = 2.7; ctx.lineJoin = 'round'; ctx.shadowColor = ft.col; ctx.shadowBlur = 8; ctx.stroke(); ctx.shadowBlur = 0;
  });
  // canlı imleç
  const cx = px(fcur);
  line(ctx, cx, gy0, cx, gy1, { color: 'rgba(255,255,255,0.45)', lw: 1.2, dash: [4, 4] });
  filt.forEach((ft, i) => {
    const db = Math.max(-60, ft.fn(fcur));
    glowDot(ctx, cx, py(db), 4, ft.col, 10, 1);
    const lx = P.x + 360 + (i % 2) * 240, ly = P.y + 58 + Math.floor(i / 2) * 22;
    line(ctx, lx, ly - 4, lx + 18, ly - 4, { color: ft.col, lw: 3 });
    text(ctx, ft.name, lx + 24, ly, { size: 10.2, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.86)' });
    text(ctx, `${fmt(db, 1)} dB`, lx + 210, ly, { size: 10.2, family: 'mono', weight: 600, color: ft.col, align: 'right' });
  });
  text(ctx, `ω/ωc = ${fmt(fcur, 2)}`, gx0, P.y + P.h - 16, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.62)' });

  // Sağ: kartlar
  const R = { x: 1000, y: 212, w: 520, h: 392 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'KARAKTERİSTİKLER', R.x + 24, R.y + 32, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 0.9 });
  const traits = [
    ['Butterworth', 'Geçirme bandı maksimum düz; monoton iniş. Basit, ılımlı seçicilik.', a],
    ['Chebyshev', 'Eşit dalgalılık (ripple) karşılığında daha dik kenar; grup gecikmesi dalgalı.', '#fbbf24'],
    ['Eliptik (Cauer)', 'Söndürme bandına sonlu sıfırlar koyar: en keskin geçiş, en kötü faz.', '#f472b6'],
    ['Bessel', 'Doğrusal faza yakın, düz grup gecikmesi; darbe ve sayısal sinyaller için ideal.', '#34d399'],
  ];
  traits.forEach(([ti, sub, col], i) => {
    const yy = R.y + 54 + i * 82;
    panel(ctx, R.x + 24, yy, R.w - 48, 70, { fill: D.mix('#08101d', col, 0.05), stroke: withAlpha(col, 0.2), r: 13 });
    roundRect(ctx, R.x + 36, yy + 14, 4, 42, 2); ctx.fillStyle = col; ctx.fill();
    text(ctx, ti, R.x + 50, yy + 24, { size: 12.6, family: 'display', weight: 600, color: col });
    D.paragraph(ctx, sub, R.x + 50, yy + 44, R.w - 102, { size: 10.9, weight: 500, color: 'rgba(214,228,247,0.76)', lh: 1.4, maxLines: 2 });
  });

  // Alt: roll-off + dönüşümler
  const B = { x: 80, y: 624, w: 1440, h: 96 };
  panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(7,13,24,0.68)', stroke: withAlpha(a, 0.15), r: 18 });
  text(ctx, 'MERTEBE VE DÖNÜŞÜM', B.x + 24, B.y + 30, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.6 });
  text(ctx, 'n. mertebe ≈ 20n dB/dekad  →  5. mertebe = 100 dB/dekad', B.x + 24, B.y + 62, { size: 14.5, family: 'mono', weight: 600, color: '#f6f9fe' });
  const conv = ['Alçak geçiren', 'Yüksek geçiren', 'Bant geçiren', 'Bant söndüren'];
  conv.forEach((c, i) => {
    const bx = B.x + 560 + i * 216, by = B.y + 24;
    panel(ctx, bx, by, 202, 50, { fill: 'rgba(255,255,255,0.035)', stroke: withAlpha(i === 0 ? a : b, 0.28), r: 10 });
    text(ctx, c, bx + 14, by + 22, { size: 11, family: 'body', weight: 700, color: '#f3f8fd' });
    // mini sparkline
    const sw = 72, sy = by + 36;
    ctx.beginPath();
    for (let k = 0; k <= 30; k++) {
      const uu = k / 30; let val;
      if (i === 0) val = 1 / (1 + Math.pow(uu * 2.4, 4));
      else if (i === 1) val = 1 / (1 + Math.pow((1 - uu) * 2.4, 4) + 1e-5);
      else if (i === 2) val = Math.exp(-Math.pow((uu - 0.5) / 0.13, 2));
      else val = 1 - Math.exp(-Math.pow((uu - 0.5) / 0.13, 2));
      const sx = bx + 118 + uu * sw, spy = sy - val * 20;
      if (k === 0) ctx.moveTo(sx, spy); else ctx.lineTo(sx, spy);
    }
    ctx.strokeStyle = i === 0 ? a : b; ctx.lineWidth = 1.8; ctx.stroke();
  });
  void u;
}

// ===========================================================================
// SAHNE 4 — Mikrodalga Filtreler, Ekleme Kaybı ve Seçicilik
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Mikrodalga Filtreler, Ekleme Kaybı ve Seçicilik', '3 kutuplu kavite filtre: Q = 1000, FBW %2 → Cohn yaklaşımıyla IL ≈ 0,70 dB. Duplexer iki bandı aynı antende birleştirir.');
  const fbwCur = lerp(0.005, 0.08, 0.5 - 0.5 * Math.cos(t * 0.32));
  const ils = [500, 1000, 2000].map((qu) => cohnInsertionLossDb(CHEB3_01_SUM, qu, fbwCur));

  // Sol: kavite filtre kesiti
  const P = { x: 80, y: 212, w: 780, h: 348 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, '3 KUTUPLU KAVİTE BANT GEÇİREN FİLTRE', P.x + 24, P.y + 32, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 0.9 });
  const body = { x: P.x + 96, y: P.y + 96, w: P.w - 192, h: 178 };
  roundRect(ctx, body.x, body.y, body.w, body.h, 16); ctx.fillStyle = 'rgba(18,26,44,0.92)'; ctx.fill(); ctx.strokeStyle = 'rgba(190,210,240,0.4)'; ctx.lineWidth = 2.4; ctx.stroke();
  // iç boşluk
  roundRect(ctx, body.x + 12, body.y + 12, body.w - 24, body.h - 24, 10); ctx.fillStyle = 'rgba(7,12,22,0.9)'; ctx.fill();
  const cavW = 128, gap = 50;
  const startX = body.x + 58;
  for (let i = 0; i < 3; i++) {
    const cx0 = startX + i * (cavW + gap);
    roundRect(ctx, cx0, body.y + 26, cavW, body.h - 52, 10); ctx.fillStyle = D.mix('#0a1424', b, 0.08); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.4); ctx.lineWidth = 1.6; ctx.stroke();
    // rezonans alan halkaları
    const pulse = 0.55 + 0.45 * Math.sin(t * 2.6 - i * 0.9);
    for (let k = 0; k < 3; k++) {
      ctx.beginPath(); ctx.ellipse(cx0 + cavW / 2, body.y + body.h / 2, 18 + k * 13 + pulse * 5, 46 - k * 7, 0, 0, TAU);
      ctx.strokeStyle = withAlpha(i === 1 ? '#fbbf24' : b, (0.5 - k * 0.12) * (0.5 + 0.5 * pulse)); ctx.lineWidth = 1.8; ctx.stroke();
    }
    glowDot(ctx, cx0 + cavW / 2, body.y + body.h / 2, 5, i === 1 ? '#fbbf24' : b, 12, 0.55 + 0.45 * pulse);
    text(ctx, `KAVİTE ${i + 1}`, cx0 + cavW / 2, body.y + body.h - 12, { size: 9.6, family: 'mono', weight: 600, color: 'rgba(214,228,247,0.7)', align: 'center' });
    // irisler (dar geçiş)
    if (i < 2) {
      const gx = cx0 + cavW + gap / 2;
      line(ctx, gx, body.y + 12, gx, body.y + body.h / 2 - 26, { color: 'rgba(190,210,240,0.55)', lw: 3 });
      line(ctx, gx, body.y + body.h / 2 + 26, gx, body.y + body.h - 12, { color: 'rgba(190,210,240,0.55)', lw: 3 });
      text(ctx, 'iris', gx, body.y + body.h - 12, { size: 9, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'center' });
    }
  }
  // giriş/çıkış probları
  line(ctx, body.x - 46, body.y + 84, body.x + 14, body.y + 84, { color: '#34d399', lw: 3 });
  line(ctx, body.x - 46, body.y + 94, body.x + 14, body.y + 94, { color: '#34d399', lw: 3 });
  text(ctx, 'IN', body.x - 50, body.y + 66, { size: 10.5, family: 'mono', weight: 700, color: '#34d399', align: 'center' });
  line(ctx, body.x + body.w - 14, body.y + 84, body.x + body.w + 46, body.y + 84, { color: '#fbbf24', lw: 3 });
  line(ctx, body.x + body.w - 14, body.y + 94, body.x + body.w + 46, body.y + 94, { color: '#fbbf24', lw: 3 });
  text(ctx, 'OUT', body.x + body.w + 50, body.y + 66, { size: 10.5, family: 'mono', weight: 700, color: '#fbbf24', align: 'center' });
  // akış noktaları
  const flowPath = (s) => {
    const px = lerp(body.x - 40, body.x + body.w + 40, s);
    return [px, body.y + 86];
  };
  flowDots(ctx, flowPath, t, { count: 5, speed: 0.28, size: 3.2, color: '#fff', tail: 2, alpha: 0.8 });
  text(ctx, 'Kavite rezonatörleri irislerle kuple edilir: bant geçiren yanıt ve keskin seçicilik.', P.x + 24, P.y + P.h - 24, { size: 11.4, family: 'body', weight: 500, color: 'rgba(212,226,246,0.7)' });

  // Sağ: Cohn kayıp eğrisi
  const C = { x: 880, y: 212, w: 640, h: 348 };
  panel(ctx, C.x, C.y, C.w, C.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'COHN YAKLAŞIMI:  IL ≈ 4,343 · Σg / (Q_u · FBW)', C.x + 24, C.y + 32, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 0.5 });
  const gx0 = C.x + 70, gx1 = C.x + C.w - 34, gy0 = C.y + 66, gy1 = C.y + C.h - 54;
  const px = (fbw) => gx0 + (Math.log10(fbw / 0.005) / Math.log10(0.08 / 0.005)) * (gx1 - gx0);
  const py = (il) => gy1 - clamp(il / 5, 0, 1) * (gy1 - gy0);
  for (const il of [0, 1, 2, 3, 4, 5]) {
    line(ctx, gx0, py(il), gx1, py(il), { color: 'rgba(255,255,255,0.06)', lw: 1 });
    text(ctx, fmt(il, 0), gx0 - 10, py(il) + 4, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  }
  [0.005, 0.01, 0.02, 0.04, 0.08].forEach((fbw) => {
    const qx = px(fbw);
    line(ctx, qx, gy0, qx, gy1, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    text(ctx, `%${fmt(fbw * 100, fbw < 0.01 ? 1 : 0)}`, qx, gy1 + 20, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  });
  text(ctx, 'IL (dB)', gx0 - 10, gy0 - 12, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  const qus = [{ qu: 500, col: '#fb7185' }, { qu: 1000, col: '#fbbf24' }, { qu: 2000, col: '#34d399' }];
  qus.forEach(({ qu, col }, i) => {
    ctx.beginPath();
    for (let k = 0; k <= 160; k++) {
      const fbw = 0.005 * Math.pow(16, k / 160);
      const il = cohnInsertionLossDb(CHEB3_01_SUM, qu, fbw);
      const qx = px(fbw), qy = py(il);
      if (k === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
    }
    ctx.strokeStyle = col; ctx.lineWidth = i === 1 ? 3 : 2; ctx.shadowColor = col; ctx.shadowBlur = i === 1 ? 10 : 0; ctx.stroke(); ctx.shadowBlur = 0;
    // lejant
    const lx = C.x + 370 + i * 90, ly = C.y + 32;
    line(ctx, lx, ly - 4, lx + 16, ly - 4, { color: col, lw: 3 });
    text(ctx, `Q${qu}`, lx + 20, ly, { size: 9.8, family: 'mono', weight: 600, color: col });
  });
  const cx = px(fbwCur);
  line(ctx, cx, gy0, cx, gy1, { color: 'rgba(255,255,255,0.45)', lw: 1.2, dash: [4, 4] });
  qus.forEach(({ qu, col }, i) => glowDot(ctx, cx, py(ils[i]), 4.5, col, 10, 1));
  tag(ctx, clamp(cx + 10, gx0, gx1 - 170), gy0 + 26, `FBW %${fmt(fbwCur * 100, 1)} · Q1000 → ${fmt(ils[1], 2)} dB`, { color: '#1b1303', bg: '#fbbf24', size: 10, weight: 700, upper: false, padX: 8, padY: 4 });

  // Alt: üç kart
  const cards = [
    ['ÖRNEK', 'Σg = 3,21 (3. mertebe Chebyshev 0,1 dB)', 'Q_u = 1000, FBW %2 → IL ≈ 0,70 dB', '#fbbf24'],
    ['SEÇİCİLİK', 'Ekleme kaybı, dönüş kaybı, durdurma', 'Şekil faktörü = Δf_durdurma / Δf_geçirme', a],
    ['UYGULAMA', 'Baz istasyonu duplexer: kavite filtre', 'Telefon: SAW / BAW · radar: kavite & dalga kılavuzu', b],
  ];
  cards.forEach(([ti, l1, l2, col], i) => {
    const x = 80 + i * 488, y = 580, w = 470, h = 140;
    panel(ctx, x, y, w, h, { fill: D.mix('#08101d', col, 0.05), stroke: withAlpha(col, 0.22), r: 16 });
    roundRect(ctx, x + 18, y + 20, 4, 26, 2); ctx.fillStyle = col; ctx.fill();
    text(ctx, ti, x + 32, y + 36, { size: 10.6, family: 'mono', weight: 700, color: col, ls: 0.6 });
    text(ctx, l1, x + 22, y + 76, { size: 13.2, family: 'mono', weight: 600, color: '#f4f8fd', maxWidth: w - 44 });
    text(ctx, l2, x + 22, y + 108, { size: 11.6, family: 'mono', color: 'rgba(210,226,246,0.7)', maxWidth: w - 44 });
  });
  void u;
}

export function renderCh05(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
