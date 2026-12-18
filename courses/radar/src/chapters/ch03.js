// Bölüm 03 — Zamanın İçinden Gelen Yankı (4 sahne)
import * as D from '../engine/draw.js';
import * as R from '../engine/radar.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand, text, paragraph, panel, line, circle, glowDot, tag, arrow, plot } = D;
const { ep, sx, fade, kpi, eqBox, chip, hBars, aScopeBase, noiseTrace } = R;

// ===========================================================================
// SAHNE 1 — Giden Darbe, Dönen Yankı
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Giden Darbe, Dönen Yankı', 'Yankının dönüş süresi mesafeye dönüşür: her mikrosaniye 150 metre demektir.');
  // Sol: A-ölçeği
  panel(ctx, 80, 196, 700, 390, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.2), r: 18 });
  chip(ctx, 102, 224, 'A-ÖLÇEĞİ — genlik / menzil', a);
  const sc = aScopeBase(ctx, 104, 252, 652, 300, { color: a, xLabel: 'menzil (km) →', yLabel: 'yankı genliği' });
  // hedefler: 30 km (güçlü), 90 km (zayıf)
  const maxKm = 120;
  const px = (km) => sc.bx + (km / maxKm) * sc.bw;
  [0, 30, 60, 90, 120].forEach((km) => text(ctx, String(km), px(km), sc.by + sc.bh + 26, { size: 11, family: 'mono', color: 'rgba(205,222,244,0.55)', align: 'center' }));
  noiseTrace(ctx, sc.bx, sc.by, sc.bw, sc.bh, { color: 'rgba(120,160,190,0.45)', lw: 1.5, seed: 5, floor: 0.06, amp: 0.05, t });
  // yankı tepeleri (genişlik darbe süresine göre küçük)
  const drawEcho = (km, amp, col, label) => {
    const x = px(km);
    ctx.save(); ctx.globalAlpha = 0.95; ctx.beginPath();
    for (let i = -30; i <= 30; i++) {
      const v = 0.06 + amp * Math.exp(-Math.pow(i / 8, 2));
      const yy = sc.by + sc.bh * (1 - clamp(v, 0, 1));
      const xx = x + i * 1.6;
      if (i === -30) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
    }
    ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.shadowColor = col; ctx.shadowBlur = 12; ctx.stroke(); ctx.restore();
    glowDot(ctx, x, sc.by + sc.bh * (1 - (0.06 + amp)), 4.5, col, 12, 1);
    tag(ctx, x, sc.by + sc.bh * (1 - (0.06 + amp)) - 22, label, { color: '#07101c', bg: col, size: 10.5, align: 'center', family: 'mono', weight: 700 });
  };
  const sw = ep(u, 0.05, 0.75);
  if (sw > 0.05) drawEcho(30, 0.78 * ep(sw, 0.1, 0.2) + 0.01, a, '30 km · 200 µs');
  if (sw > 0.35) drawEcho(90, 0.44 * ep(sw, 0.35, 0.5) + 0.01, b, '90 km · 600 µs');
  // tarama çizgisi
  const curKm = mod(t * 40, maxKm);
  line(ctx, px(curKm), sc.by, px(curKm), sc.by + sc.bh, { color: withAlpha('#ffffff', 0.2), lw: 1.3 });
  text(ctx, 'Δt = 2R / c  ·  30 km → 200 µs  ·  90 km → 600 µs', 104, 568, { size: 11.5, family: 'mono', color: 'rgba(205,222,244,0.62)' });

  // Sağ: gidiş-dönüş sahnesi
  panel(ctx, 800, 196, 720, 390, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.2), r: 18 });
  chip(ctx, 822, 224, 'DARBE YOLCULUĞU — 30 km hedef', b);
  const shipX = 862, tgtX = 1370, midY = 388;
  // hedef uçak
  R.jetTop(ctx, tgtX, 352, 0.86, b, { angle: Math.PI });
  R.shipSide(ctx, shipX, 420, 0.54, a, { t, radarOn: true });
  line(ctx, shipX, 452, tgtX, 452, { color: 'rgba(255,255,255,0.18)', lw: 1.4, dash: [5, 6] });
  line(ctx, shipX, 444, shipX, 460, { color: 'rgba(255,255,255,0.32)', lw: 1.4 }); line(ctx, tgtX, 444, tgtX, 460, { color: 'rgba(255,255,255,0.32)', lw: 1.4 });
  tag(ctx, (shipX + tgtX) / 2, 452, 'R = 30 km', { color: '#f5f8fd', bg: 'rgba(7,13,24,0.92)', border: 'rgba(255,255,255,0.16)', size: 11.5, align: 'center', family: 'mono' });
  // Giden darbe
  const cycle = mod(t * 0.35, 1);
  const out = clamp(cycle / 0.42, 0, 1), back = clamp((cycle - 0.5) / 0.42, 0, 1);
  if (cycle < 0.46) {
    const x = lerp(shipX + 34, tgtX - 26, ease.inOutQuad(out));
    for (let k = 0; k < 3; k++) circle(ctx, x, 340, 12 + k * 10, { stroke: withAlpha(a, (1 - k / 3) * 0.45), lw: 1.8 });
    glowDot(ctx, x, 340, 5.5, a, 14, 1);
    tag(ctx, x, 292, 'TX · 1 µs', { color: '#08131a', bg: a, size: 10.5, align: 'center', family: 'mono', weight: 700 });
  }
  if (cycle > 0.54) {
    const x = lerp(tgtX - 18, shipX + 44, ease.inOutQuad(back));
    for (let k = 0; k < 3; k++) circle(ctx, x, 400, 10 + k * 8, { stroke: withAlpha(b, (1 - k / 3) * 0.45), lw: 1.8 });
    glowDot(ctx, x, 400, 4.5, b, 14, 1);
    tag(ctx, x, 506, 'YANKI · 200 µs sonra', { color: b, bg: 'rgba(7,13,24,0.9)', border: withAlpha(b, 0.35), size: 10.5, align: 'center', family: 'mono' });
  }
  // ölçek kartı
  eqBox(ctx, 822, 522, 676, 48, '', 'R = c · Δt / 2', null, b, { formulaSize: 21, alpha: 1 });
  // dönüşüm tablosu küçük
  const conv = [['1 µs', '150 m'], ['10 µs', '1,5 km'], ['100 µs', '15 km']];
  conv.forEach((c, i) => {
    const x = 822 + i * 228;
    D.roundRect(ctx, x, 522, 0, 0, 0);
    text(ctx, c[0], 908 + i * 0, 0, { size: 0.1, alpha: 0 });
  });

  // Alt KPI kartları
  const cards = [
    { l: 'DARBE SÜRESİ', v: '1 µs', s: 'uzayda 300 m’lik darbe paketi', c: a },
    { l: 'GİDİŞ-DÖNÜŞ', v: '2 µs / km', s: '30 km → 200 µs', c: b },
    { l: 'MENZİL ÖLÇEĞİ', v: '150 m / µs', s: 'c/2 ≈ 0,15 km/µs', c: '#6ee7a8' },
    { l: 'ÇÖZÜNÜRLÜK', v: '150 m', s: 'ΔR = c·τ/2 (τ = 1 µs)', c: '#fbbf24' },
  ];
  cards.forEach((cd, i) => {
    const x = 80 + i * 366, y = 610, w = 342, h = 96;
    kpi(ctx, x, y, w, h, cd.l, cd.v, cd.s, cd.c, { valueSize: 24, alpha: ep(u, 0.1 + i * 0.12, 0.22 + i * 0.12) });
  });
}

// ===========================================================================
// SAHNE 2 — Çözünürlük: İki Hedefi Ayırmak
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Çözünürlük: İki Hedefi Ayırmak', 'İki yankı ancak darbe uzunluğundan — ya da bant genişliğinin tersinden — daha ayrıksa seçilir.');
  // Sol üst: uzun darbe → birleşik; sol alt: kısa/sıkıştırılmış → ayrık
  const rows = [
    { y: 196, title: 'UZUN DARBE · τ = 10 µs', sub: 'ΔR = cτ/2 = 1 500 m → 400 m arayla iki hedef tek tepe', wide: true, col: '#fbbf24', signal: a },
    { y: 420, title: 'KISA DARBE / SIKIŞTIRILMIŞ · B = 10 MHz', sub: 'ΔR = c/(2B) = 15 m → iki hedef net ayrılır', wide: false, col: '#6ee7a8', signal: b },
  ];
  rows.forEach((r, idx) => {
    const y = r.y, h = 212, w = 930;
    const al = ep(u, 0.03 + idx * 0.3, 0.16 + idx * 0.3);
    panel(ctx, 80, y, w, h, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(r.col, 0.25), r: 18, alpha: 0.35 + 0.65 * al });
    chip(ctx, 102, y + 26, r.title, r.col, { alpha: al });
    text(ctx, r.sub, 102, y + h - 14, { size: 11.5, family: 'mono', color: 'rgba(222,235,250,0.72)' });
    // A-ölçeği mini
    const ax = 102, ay = y + 46, aw = 760, ah = 98;
    line(ctx, ax, ay + ah, ax + aw, ay + ah, { color: 'rgba(255,255,255,0.2)', lw: 1.4 });
    for (let k = 0; k <= 6; k++) line(ctx, ax + (aw * k) / 6, ay + ah, ax + (aw * k) / 6, ay + ah + 5, { color: 'rgba(255,255,255,0.18)', lw: 1 });
    // iki hedef: %46 ve %54 (400 m arayla ~ 12 km pencerede)
    const x1 = ax + aw * 0.46, x2 = ax + aw * 0.54;
    // eğri
    ctx.save(); ctx.beginPath();
    const sigPx = r.wide ? 44 : 5;
    for (let i = 0; i <= 300; i++) {
      const xx = ax + (aw * i) / 300;
      const g1 = 0.72 * Math.exp(-Math.pow((xx - x1) / sigPx, 2));
      const g2 = 0.6 * Math.exp(-Math.pow((xx - x2) / sigPx, 2));
      const v = 0.05 + (g1 + g2) * al;
      const yy = ay + ah - clamp(v, 0, 1) * (ah - 8);
      if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
    }
    ctx.strokeStyle = r.signal; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = r.signal; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
    [x1, x2].forEach((xx, i) => { line(ctx, xx, ay, xx, ay + ah, { color: withAlpha('#ffffff', 0.25), lw: 1.2, dash: [3, 4] }); text(ctx, i === 0 ? 'Hedef 1' : 'Hedef 2', xx, ay + 12 + i * 0, { size: 10, family: 'mono', color: 'rgba(222,235,250,0.7)', align: 'center' }); });
    if (r.wide) { const mx = (x1 + x2) / 2; line(ctx, mx, ay + 34, mx, ay + ah, { color: '#f87171', lw: 1.4 }); tag(ctx, mx, ay + 48, 'tek tepe: ayrılmıyor ✗', { color: '#1b0808', bg: '#f87171', size: 10, align: 'center', family: 'mono', weight: 700 }); }
    else { const mx = (x1 + x2) / 2; tag(ctx, mx, ay + 40, 'çukur: ayrıldı ✓', { color: '#052015', bg: '#6ee7a8', size: 10, align: 'center', family: 'mono', weight: 700 }); }
  });

  // Sağ: formül ve ödünleşim
  panel(ctx, 1040, 200, 480, 490, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.22), r: 18 });
  chip(ctx, 1062, 230, 'ÇÖZÜNÜRLÜK BAĞINTILARI', b);
  eqBox(ctx, 1062, 254, 436, 98, '', 'ΔR = c · τ / 2', null, '#fbbf24', { formulaSize: 24 });
  eqBox(ctx, 1062, 362, 436, 98, '', 'ΔR = c / (2 · B)', null, '#6ee7a8', { formulaSize: 24 });
  text(ctx, 'İki formül aynı şeyi söyler: sıkıştırmasız darbede bant ≈ 1/τ, sıkıştırılan darbede bant B’dir.', 1062, 488, { size: 11.5, family: 'body', color: 'rgba(216,229,246,0.68)', maxWidth: 436 });
  // ödünleşim görseli: enerji vs çözünürlük
  const bx = 1062, by = 516, bw = 436;
  text(ctx, 'ÖDÜNLEŞİM: τ ↓ → çözünürlük ↑, enerji ↓', 1062, 528, { size: 11, family: 'mono', weight: 600, color: a });
  D.roundRect(ctx, bx, 540, bw, 16, 6); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
  D.roundRect(ctx, bx, 540, bw * 0.28, 16, 6); ctx.fillStyle = withAlpha('#6ee7a8', 0.8); ctx.fill();
  text(ctx, 'kısa darbe: iyi ΔR, az enerji → kısa menzil', bx, 576, { size: 11, family: 'mono', color: '#6ee7a8' });
  D.roundRect(ctx, bx, 594, bw, 16, 6); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
  D.roundRect(ctx, bx, 594, bw * 0.88, 16, 6); ctx.fillStyle = withAlpha('#fbbf24', 0.8); ctx.fill();
  text(ctx, 'uzun darbe: çok enerji, kötü ΔR → sıkıştırma şart', bx, 630, { size: 11, family: 'mono', color: '#fbbf24' });
  text(ctx, '10 µs / 1 MHz: ΔR = 1 500 m   ·   1 µs / 10 MHz: ΔR = 150 m / 15 m', 1062, 664, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.55)' });

  // Alt KPI
  const cards = [
    { l: '10 µs DARBE', v: '1,5 km', s: 'ΔR = cτ/2', c: '#fbbf24' },
    { l: '1 µs DARBE', v: '150 m', s: 'ΔR = cτ/2', c: '#fb923c' },
    { l: '10 MHz BANT', v: '15 m', s: 'ΔR = c/(2B)', c: '#6ee7a8' },
    { l: '100 MHz BANT', v: '1,5 m', s: 'yüksek çözünürlüklü SAR/ISAR', c: b },
  ];
  cards.forEach((cd, i) => {
    const x = 80 + i * 236, y = 642, w = 220, h = 78;
    kpi(ctx, x, y, w, h, cd.l, cd.v, cd.s, cd.c, { valueSize: 19, alpha: ep(u, 0.1 + i * 0.1, 0.2 + i * 0.1) });
  });
}

// ===========================================================================
// SAHNE 3 — PRF ve Menzil Belirsizliği
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('PRF ve Menzil Belirsizliği', 'Yüksek PRF daha çok enerji ve Doppler verir; bedeli belirsiz menzil ve tutulmadır.');
  // Üst: zaman çizelgesi
  panel(ctx, 80, 196, 1440, 252, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.2), r: 18 });
  chip(ctx, 102, 224, 'ZAMAN EKSENİ — PRF = 10 kHz (PRI = 100 µs, R_belirsiz = 15 km)', a);
  const tx0 = 132, tw = 1340, ty = 336;
  const totalUs = 200;
  const tToX = (us) => tx0 + (us / totalUs) * tw;
  line(ctx, tx0, ty, tx0 + tw, ty, { color: 'rgba(255,255,255,0.24)', lw: 1.5 });
  for (let k = 0; k <= 4; k++) { const xx = tx0 + (tw * k) / 4; line(ctx, xx, ty - 5, xx, ty + 5, { color: 'rgba(255,255,255,0.28)', lw: 1.2 }); text(ctx, `${k * 50} µs`, xx, ty + 22, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.55)', align: 'center' }); }
  // TX darbeleri 0, 100, 200
  for (let k = 0; k < 3; k++) {
    const px = tToX(k * 100);
    D.roundRect(ctx, px, ty - 30, Math.min(14, (1 / 100) * tw + 4), 16, 3); ctx.fillStyle = '#fbbf24'; ctx.fill();
    // tutulma
    ctx.save(); ctx.fillStyle = withAlpha('#f87171', 0.13); ctx.fillRect(px, ty - 6, 20, 66); ctx.restore();
    if (k < 2) text(ctx, 'TX · tutulma', px + 26, ty - 22, { size: 10, family: 'mono', color: '#fbbf24' });
  }
  // yakın hedef (6 km → 40 µs): PRI içinde
  const e1 = tToX(40), e2 = tToX(40 + 100);
  glowDot(ctx, e1, ty - 12, 5, '#6ee7a8', 12, 1); text(ctx, 'yakın hedef 6 km · 40 µs ✓', e1 + 8, ty - 16, { size: 10.5, family: 'mono', color: '#6ee7a8' });
  // uzak hedef (24 km → 160 µs): ikinci aralıkta, bir sonraki darbeden sonra döner → katlanır
  const eFar = tToX(160), eFarFold = tToX(60);
  ctx.save(); ctx.setLineDash([5, 4]); line(ctx, eFarFold, ty + 34, eFarFold, ty + 58, { color: '#f472b6', lw: 1.8 }); ctx.restore();
  glowDot(ctx, eFarFold, ty + 42, 5, '#f472b6', 12, 1);
  D.arrow(ctx, eFar, ty - 46, eFarFold, ty + 30, { color: withAlpha('#f472b6', 0.6), lw: 1.6, head: 8, dash: [4, 4], curve: -0.15 });
  tag(ctx, eFarFold, ty + 74, '24 km → 60 µs görünür (katlanmış!)', { color: '#f472b6', bg: 'rgba(7,13,24,0.9)', border: withAlpha('#f472b6', 0.35), size: 10.5, align: 'center', family: 'mono' });
  tag(ctx, tToX(180), ty - 46, 'gerçek yankı 160 µs’de gelir (2. PRI\'ye taşar)', { color: '#f472b6', bg: 'rgba(7,13,24,0.9)', border: withAlpha('#f472b6', 0.35), size: 10.5, align: 'right', family: 'mono' });
  // hareketli darbe başı
  const scanX = tToX(mod(t * 60, totalUs));
  line(ctx, scanX, ty - 52, scanX, ty + 52, { color: withAlpha('#ffffff', 0.25), lw: 1.4 });

  // Alt sol: formül + örnek tablo
  panel(ctx, 80, 466, 700, 260, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.2), r: 18 });
  chip(ctx, 102, 494, 'BELİRSİZ OLMAYAN MENZİL', b);
  eqBox(ctx, 102, 516, 656, 92, '', 'R_belirsiz = c / (2 · PRF)', null, b, { formulaSize: 25 });
  const prfs = [['10 kHz', '15 km', '#6ee7a8'], ['5 kHz', '30 km', b], ['2 kHz', '75 km', '#a78bfa'], ['1 kHz', '150 km', a]];
  prfs.forEach((p, i) => {
    const x = 102 + i * 166;
    panel(ctx, x, 622, 152, 76, { fill: 'rgba(7,13,24,0.7)', stroke: withAlpha(p[2], 0.25), r: 12 });
    text(ctx, `PRF ${p[0]}`, x + 14, 648, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.62)' });
    text(ctx, p[1], x + 14, 680, { size: 22, family: 'mono', weight: 700, color: p[2] });
  });

  // Alt sağ: PRF ödünleşim
  panel(ctx, 800, 466, 720, 260, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha('#fbbf24', 0.22), r: 18 });
  chip(ctx, 822, 494, 'PRF ÖDÜNLEŞİMİ', '#fbbf24');
  const trade = [
    { t: 'DÜŞÜK PRF', c: '#6ee7a8', l: ['Menzil: geniş, belirsizsiz', 'Hız: katlanmalı, zayıf Doppler', 'Kullanım: uzun menzil arama'] },
    { t: 'ORTA PRF', c: b, l: ['Menzil: kısmen belirsiz', 'Hız: kısmen belirsiz', 'Kullanım: çok fonksiyonlu AESA'] },
    { t: 'YÜKSEK PRF', c: '#f472b6', l: ['Menzil: kısa, çok belirsiz', 'Hız: geniş, belirsizsiz', 'Kullanım: sea-skimmer, pulse Doppler'] },
  ];
  trade.forEach((tr, i) => {
    const x = 822 + i * 232, y = 520, w = 216, h = 186;
    panel(ctx, x, y, w, h, { fill: 'rgba(7,13,24,0.7)', stroke: withAlpha(tr.c, 0.28), r: 13 });
    text(ctx, tr.t, x + 14, y + 28, { size: 12.5, family: 'mono', weight: 700, color: tr.c });
    tr.l.forEach((ln, k) => paragraph(ctx, ln, x + 14, y + 58 + k * 42, w - 28, { size: 11.5, family: 'body', color: 'rgba(216,229,246,0.76)', lh: 1.35, maxLines: 2 }));
  });
}

// ===========================================================================
// SAHNE 4 — Darbe Sıkıştırma
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Darbe Sıkıştırma: Uzun Darbenin Sihri', 'Uzun LFM darbesi enerjiyi taşır; eşleşmiş filtre onu kısacık bir yankıya sıkıştırır.');
  // Sol üst: chirp dalga biçimi (frekansı zamanla artan sinüs)
  panel(ctx, 80, 196, 700, 250, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.22), r: 18 });
  chip(ctx, 102, 224, 'GÖNDERİLEN LFM CHIRP — 100 µs, 10 MHz', a);
  // dalga: artan frekans (faz = 2π*(f0*t + 0.5*k*t²))
  const wx = 110, wy = 352, ww = 640, wh = 94;
  line(ctx, wx, wy, wx + ww, wy, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 600; i++) {
    const uu = i / 600;
    const ph = TAU * (2 * uu + 22 * uu * uu) - t * 2;
    const xx = wx + uu * ww, yy = wy - Math.sin(ph) * wh * 0.55 * Math.sin(Math.PI * clamp(uu * 1.02)) ** 0.25;
    if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  ctx.strokeStyle = a; ctx.lineWidth = 2.2; ctx.stroke(); ctx.restore();
  // frekans rampası
  line(ctx, wx, 438, wx + ww, 438, { color: 'rgba(255,255,255,0.2)', lw: 1.4 });
  line(ctx, wx, 438, wx + ww, 418, { color: withAlpha(b, 0.8), lw: 2.4 });
  text(ctx, 'f(t): f₀ → f₀ + B', wx + ww, 464, { size: 11, family: 'mono', color: b, align: 'right' });
  text(ctx, 'τ = 100 µs', wx, 464, { size: 11, family: 'mono', color: 'rgba(205,222,244,0.6)' });
  arrow(ctx, 986, 352, 1084, 352, { color: '#fbbf24', lw: 2.4, head: 11 });
  text(ctx, 'eşleşmiş filtre', 1036, 336, { size: 11, family: 'mono', color: '#fbbf24', align: 'center' });
  text(ctx, '⊗  s*(-t)', 1036, 376, { size: 12, family: 'mono', color: 'rgba(222,235,250,0.75)', align: 'center' });

  // Sağ üst: sıkıştırılmış darbe
  panel(ctx, 1100, 196, 420, 250, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.22), r: 18 });
  chip(ctx, 1122, 224, 'SIKIŞMIŞ YANKI — GENLİK / ZAMAN', b);
  const cs = aScopeBase(ctx, 1122, 254, 376, 170, { color: b, xLabel: 'zaman (0,1 µs/kare) →', yLabel: 'genlik' });
  const comp = ep(u, 0.25, 0.62);
  // sinc benzeri darbe
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 300; i++) {
    const xx = cs.bx + (cs.bw * i) / 300;
    const xr = (i - 150) / 9;
    const env = Math.abs(xr) < 1e-4 ? 1 : Math.sin(xr * 1.6) / (xr * 1.6);
    const v = 0.04 + Math.max(0, Math.abs(env)) * 0.82 * comp * (0.35 + 0.65 * comp);
    const yy = cs.by + cs.bh - clamp(v, 0, 1) * cs.bh;
    if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  ctx.strokeStyle = b; ctx.lineWidth = 2.6; ctx.shadowColor = b; ctx.shadowBlur = 12; ctx.stroke(); ctx.restore();
  if (comp > 0.3) {
    const [sx1, sy1] = [cs.bx + cs.bw / 2, cs.by + 12];
    tag(ctx, cs.bx + cs.bw / 2, cs.by - 2 + 18, '≈ 0,1 µs (1/B)', { color: '#07101c', bg: b, size: 10.5, align: 'center', family: 'mono', weight: 700 });
    // yan lob işaretleri
    for (const dxs of [-46, 46]) { const xx = cs.bx + cs.bw / 2 + dxs; line(ctx, xx, cs.by + cs.bh - 0.22 * cs.bh, xx, cs.by + cs.bh, { color: withAlpha('#fbbf24', 0.6), lw: 1.4, dash: [3, 4] }); }
    text(ctx, 'yan loblar ≈ −13 dB', cs.bx + cs.bw - 6, cs.by + 20, { size: 10, family: 'mono', color: '#fbbf24', align: 'right' });
  }

  // Alt sol: ödünleşim görseli
  panel(ctx, 80, 466, 700, 260, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha('#6ee7a8', 0.22), r: 18 });
  chip(ctx, 102, 494, 'ENERJİ & ÇÖZÜNÜRLÜK — İKİSİ BİRDEN', '#6ee7a8');
  const items = [
    { l: 'Sıkıştırmasız kısa darbe (0,1 µs)', v: 0.14, r: '15 m', s: 'az enerji', c: '#fbbf24' },
    { l: 'Uzun darbe (100 µs, 10 MHz)', v: 0.95, r: '15 m*', s: 'çok enerji, sıkıştırılmamışsa 15 km', c: '#6ee7a8' },
  ];
  text(ctx, 'ENERJİ (darbe başına)', 102, 536, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.55)' });
  items.forEach((it, i) => {
    const yy = 560 + i * 64;
    text(ctx, it.l, 102, yy, { size: 12, family: 'mono', color: 'rgba(224,236,250,0.86)' });
    D.roundRect(ctx, 102, yy + 10, 560, 16, 6); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    D.roundRect(ctx, 102, yy + 10, 560 * it.v * (0.35 + 0.65 * ep(u, 0.1 + i * 0.2, 0.4 + i * 0.2)), 16, 6); ctx.fillStyle = withAlpha(it.c, 0.82); ctx.fill();
    text(ctx, `${it.s} · ΔR ${it.r}`, 678, yy, { size: 11, family: 'mono', color: it.c, align: 'right' });
  });
  text(ctx, '*Sıkıştırma sonrası: 100 µs’lik darbe 1000× sıkışır, genişliği 0,1 µs olur.', 102, 706, { size: 11, family: 'body', color: 'rgba(205,222,244,0.6)' });

  // Alt sağ: formüller
  panel(ctx, 804, 466, 716, 260, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha('#fbbf24', 0.22), r: 18 });
  chip(ctx, 826, 494, 'SAYILARLA SIKIŞTIRMA', '#fbbf24');
  eqBox(ctx, 826, 514, 672, 86, '', 'BT = 10 MHz × 100 µs = 1000  →  30 dB kazanç', null, '#fbbf24', { formulaSize: 17 });
  const stats = [
    { l: 'Sıkıştırma oranı', v: '1000×', s: 'BT = B·τ', c: '#fbbf24' },
    { l: 'Genişlik', v: '100 µs → 0,1 µs', s: '≈ 1/B', c: b },
    { l: 'Çözünürlük', v: '15 m', s: 'ΔR = c/(2B)', c: '#6ee7a8' },
    { l: 'Yan lob', v: '−13,2 dB', s: 'Hamming ile ≈ −43 dB', c: '#a78bfa' },
  ];
  stats.forEach((st, i) => {
    const x = 826 + (i % 2) * 342, y = 612 + Math.floor(i / 2) * 52, w = 330, h = 44;
    panel(ctx, x, y, w, h, { fill: 'rgba(7,13,24,0.7)', stroke: withAlpha(st.c, 0.22), r: 10 });
    text(ctx, st.l, x + 12, y + 28, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.6)' });
    text(ctx, st.v, x + w - 12, y + 28, { size: 13.5, family: 'mono', weight: 700, color: st.c, align: 'right' });
  });
}

export function renderCh03(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
