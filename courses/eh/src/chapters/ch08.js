// Bölüm 08 — Konum Bulma ve Hedefleme (4 sahne)
import * as D from '../engine/draw.js';
import { PAL, drawPpi, drawWave, drawSatellite, drawBlock, pulseAlong, statCard, eqCard, panelTitle, drawTruck } from './eh-helpers.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand } = D;

function scene1(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('AOA ve İnterferometri', 'İki anten arasındaki faz farkı geliş açısını verir; geniş taban çözünürlüğü artırır ama belirsizlik yaratır.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol: interferometre geometrisi
  const Lx = 70, Ly = 184, Lw = 900, Lh = 356;
  D.panel(ctx, Lx, Ly, Lw, Lh, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'İKİ ANTENLİ İNTERFEROMETRE · FAZ FARKI → AÇI', Lx + 22, Ly + 27, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 0.92 });
  const a1x = Lx + 250, a1y = Ly + 258, a2x = Lx + 590, a2y = Ly + 258;
  const basePx = a2x - a1x;
  // gelen dalga yönü (açı θ sağdan)
  const theta = 0.42 + 0.28 * Math.sin(t * 0.5); // rad from broadside? yukarıdan gelen
  const dirx = Math.sin(theta), diry = -Math.cos(theta); // geliş yönü (aşağı doğru)
  // dalga cepheleri (dik çizgiler)
  ctx.save();
  ctx.beginPath(); ctx.rect(Lx + 20, Ly + 44, Lw - 40, Lh - 96); ctx.clip();
  for (let k = 0; k < 9; k++) {
    const ph = mod(t * 0.24 + k / 9, 1);
    const cx = Lx + 520 - dirx * (ph * 460 - 80), cy = Ly + 70 - diry * (ph * 460 - 80);
    // cephe çizgisi yöne dik
    const px = [-diry, dirx];
    D.line(ctx, cx - px[0] * 220, cy - px[1] * 220, cx + px[0] * 220, cy + px[1] * 220, { color: withAlpha(cyan, (1 - ph) * 0.38), lw: 1.6 });
  }
  ctx.restore();
  // gelen ışın oku
  const sx = Lx + 620, sy = Ly + 76;
  D.arrow(ctx, sx, sy, sx - dirx * 120, sy - diry * 120, { color: cyan, lw: 2.2, head: 8 });
  D.text(ctx, 'gelen düzlem dalga', sx - 60, sy - 8, { size: 9.6, family: 'mono', weight: 600, color: cyan });
  // antenler
  [a1x, a2x].forEach((ax, i) => {
    D.line(ctx, ax, a1y - 26, ax, a1y + 26, { color: i ? amber : cyan, lw: 3 });
    D.circle(ctx, ax, a1y, 6, { fill: withAlpha(i ? amber : cyan, 0.4), stroke: i ? amber : cyan, lw: 2 });
    D.text(ctx, i ? 'ANTEN 2' : 'ANTEN 1', ax, a1y + 46, { size: 9.2, family: 'mono', weight: 600, color: i ? amber : cyan, align: 'center' });
  });
  // taban çizgisi
  D.line(ctx, a1x, a1y, a2x, a2y, { color: 'rgba(255,255,255,0.35)', lw: 1.6 });
  D.arrow(ctx, a1x, a1y + 30, a2x, a2y + 30, { color: 'rgba(255,255,255,0.45)', lw: 1.4, head: 6, double: true });
  D.text(ctx, 'taban d', (a1x + a2x) / 2, a1y + 50, { size: 10, family: 'mono', weight: 600, color: '#eaf3ff', align: 'center' });
  // yol farkı (geometri): d sinθ
  const lagX = a1x + Math.sin(theta) * 44;
  D.line(ctx, a1x, a1y - 34, a1x + Math.sin(theta) * 86, a1y - 34 + Math.cos(theta) * 86, { color: withAlpha(amber, 0.8), lw: 2, dash: [4, 3] });
  D.text(ctx, 'yol farkı = d·sinθ', a1x - 10, a1y - 58, { size: 9.8, family: 'mono', weight: 600, color: amber, align: 'center' });
  D.text(ctx, 'Δφ = 2π·(d/λ)·sinθ', Lx + 22, Ly + Lh - 18, { size: 11, family: 'mono', weight: 600, color: '#f2f7fe' });
  void lagX;

  // Sağ: faz farkı – açı eğrisi & belirsizlik
  const Rx = 996, Ry = 184, Rw = 534, Rh = 356;
  D.panel(ctx, Rx, Ry, Rw, Rh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(amber, 0.26), r: 18, alpha: al });
  D.text(ctx, 'FAZ ÖLÇÜMÜ · BELİRSİZLİK İKİLEMİ', Rx + 20, Ry + 27, { size: 10.2, family: 'mono', weight: 600, color: amber, ls: 0.9 });
  const gx = Rx + 44, gy = Ry + 62, gw = Rw - 78, gh = 166;
  D.line(ctx, gx, gy + gh / 2, gx + gw, gy + gh / 2, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  // eğri: Δφ sarımlı (d/λ = 2.5 örneği)
  const dLam = 2.5;
  const X = (deg) => gx + ((deg + 90) / 180) * gw;
  const Y = (phase) => gy + gh / 2 - (phase / (2 * Math.PI * 2.5)) * gh * 0.45;
  D.text(ctx, 'Δφ', gx, gy - 8, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.46)' });
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 180; i++) {
    const deg = -90 + (i / 180) * 180;
    const ph = TAU * dLam * Math.sin((deg * Math.PI) / 180);
    const xx = X(deg), yy = gy + gh / 2 - (Math.sin(ph) * 0.5 + 0.5 * Math.sin(ph * 0.5)) * gh * 0.42;
    if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  ctx.strokeStyle = violet; ctx.lineWidth = 2.2; ctx.stroke(); ctx.restore();
  D.text(ctx, 'd/λ = 2,5 → birden çok çözüm (gratür lobları)', gx, gy + gh + 18, { size: 9, family: 'mono', color: violet });
  const curDeg = (theta * 180) / Math.PI;
  D.line(ctx, X(curDeg), gy, X(curDeg), gy + gh, { color: withAlpha(cyan, 0.45), lw: 1.3, dash: [3, 4] });
  D.glowDot(ctx, X(curDeg), gy + gh / 2 - (Math.sin(TAU * dLam * Math.sin(theta)) * 0.5 + 0.5 * Math.sin(TAU * dLam * Math.sin(theta) * 0.5)) * gh * 0.42, 4, cyan, 10, 0.95);
  // iki taban karşılaştırma
  const rows = [
    ['Kısa taban (d < λ/2)', 'belirsizlik yok · düşük çözünürlük', green],
    ['Uzun taban (d ≫ λ/2)', 'yüksek çözünürlük · çok çözüm', amber],
    ['Çoklu taban', 'kısa + uzun birlikte → kesin açı', cyan],
  ];
  rows.forEach(([k, v, c], i) => {
    const yy = Ry + 272 + i * 26;
    D.text(ctx, k, Rx + 20, yy, { size: 9.4, family: 'mono', weight: 600, color: c });
    D.text(ctx, v, Rx + 186, yy, { size: 9.4, family: 'mono', color: 'rgba(214,228,247,0.66)' });
  });
  // Alt kartlar
  const cards = [
    { l: 'AOA', v: 'geliş açısı', s: 'Tek sensör yön verir; konum için kesişim gerekir', c: cyan },
    { l: 'FAZ FARKI', v: 'Δφ = 2π d sinθ / λ', s: 'Antenler arası yol farkından doğar', c: amber },
    { l: 'ÇOKLU TABAN', v: 'kısa + uzun anten', s: 'Belirsizliği çözer, çözünürlüğü korur', c: violet },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.24 + i * 0.09, 0.1);
    statCard(ctx, 70 + i * 496, 562, 476, 162, { label: cd.l, value: cd.v, sub: cd.s, color: cd.c, alpha: a2, valueSize: 21 });
  });
  void red; void drawPpi; void drawWave;
}

function scene2(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('TDOA: Varış Zamanı Farkı', 'İki sensör arasındaki zaman farkı bir hiperbol verir; üçüncü sensör hiperbolleri kesiştirir.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  const Lx = 70, Ly = 184, Lw = 900, Lh = 470;
  D.panel(ctx, Lx, Ly, Lw, Lh, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'TDOA HARİTASI · 4 SENSÖR, 3 HİPERBOL', Lx + 22, Ly + 27, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 0.92 });
  // dünya koordinatları 0..100 x 0..70
  const mx = Lx + 46, my = Ly + 54, mw = Lw - 84, mh = Lh - 100;
  const WX = (x) => mx + (x / 100) * mw;
  const WY = (y) => my + (1 - y / 70) * mh;
  ctx.save(); ctx.beginPath(); ctx.rect(mx, my, mw, mh); ctx.clip();
  for (let x = 0; x <= 100; x += 10) D.line(ctx, WX(x), my, WX(x), my + mh, { color: x % 50 === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.035)', lw: 1 });
  for (let y = 0; y <= 70; y += 10) D.line(ctx, mx, WY(y), mx + mw, WY(y), { color: y % 50 === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.035)', lw: 1 });
  const sensors = [{ x: 18, y: 14 }, { x: 82, y: 12 }, { x: 78, y: 58 }, { x: 20, y: 56 }];
  const em = { x: 52, y: 34 };
  const cKms = 299792.458;
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  // hiperboller (animasyonlu çizim: sweep çizgisi ile çizilir)
  const cols = [cyan, violet, amber];
  for (let i = 0; i < 3; i++) {
    const S0 = sensors[0], Si = sensors[i + 1];
    const dx = Si.x - S0.x, dy = Si.y - S0.y, base = Math.hypot(dx, dy);
    const d = dist(em, Si) - dist(em, S0);
    const a = Math.abs(d) / 2, c = base / 2;
    if (a >= c) continue;
    const b = Math.sqrt(c * c - a * a);
    const mxx = (S0.x + Si.x) / 2, myy = (S0.y + Si.y) / 2;
    const ux = dx / base, uy = dy / base;
    const sign = -Math.sign(d);
    const reveal = clamp((t * 0.35 + 0.2) % 1.4, 0.15, 1);
    ctx.save(); ctx.beginPath();
    let started = false;
    const N = Math.round(120 * reveal);
    for (let k = 0; k <= N; k++) {
      const uu = -1.6 + (k / 120) * 3.2;
      const lx = sign * a * Math.cosh(uu), ly = b * Math.sinh(uu);
      const wx = mxx + lx * ux - ly * uy, wy = myy + lx * uy + ly * ux;
      const px = WX(wx), py = WY(wy);
      if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = withAlpha(cols[i], 0.68); ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.stroke();
    ctx.restore();
  }
  // sensörler
  sensors.forEach((s, i) => {
    const sn = WX(s.x), sy = WY(s.y);
    D.circle(ctx, sn, sy, 11, { fill: 'rgba(8,14,26,0.94)', stroke: i === 0 ? amber : cyan, lw: 2 });
    D.line(ctx, sn, sy + 6, sn, sy - 8, { color: i === 0 ? amber : cyan, lw: 2 });
    D.circle(ctx, sn, sy - 9, 2.4, { fill: i === 0 ? amber : cyan });
    D.text(ctx, `S${i}`, sn, sy + 24, { size: 9.6, family: 'mono', weight: 600, color: i === 0 ? amber : cyan, align: 'center' });
  });
  // yayıcı
  const ex = WX(em.x), ey = WY(em.y);
  for (let k = 0; k < 3; k++) { const ph = mod(t * 0.5 + k / 3, 1); D.circle(ctx, ex, ey, 8 + ph * 60, { stroke: withAlpha(red, (1 - ph) * 0.4), lw: 1.4 }); }
  D.circle(ctx, ex, ey, 9, { fill: withAlpha(red, 0.25), stroke: red, lw: 2.2 });
  D.glowDot(ctx, ex, ey, 4, red, 12, 0.95);
  D.text(ctx, 'YAYICI', ex, ey - 20, { size: 9.6, family: 'mono', weight: 600, color: red, align: 'center' });
  // sensörlere varış dalgaları (farklı gecikmelerle)
  sensors.forEach((s, i) => {
    const dd = dist(em, s); // km
    const tau = dd / cKms; // s
    const anim = mod(t * 0.6 - tau * 12, 1);
    const px = lerp(ex, WX(s.x), anim), py = lerp(ey, WY(s.y), anim);
    D.glowDot(ctx, px, py, 2.6, i === 0 ? amber : cyan, 8, 0.75 * Math.min(1, anim * 7, (1 - anim) * 6));
  });
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 1.2; ctx.strokeRect(mx, my, mw, mh);
  D.text(ctx, 'S0 referans sensör → her S_i ile yol farkı Δd = c·Δt bir hiperbol (kesikli eğri)', Lx + 22, Ly + Lh - 16, { size: 10.2, family: 'mono', color: 'rgba(214,228,247,0.68)' });

  // Sağ: TDOA değerleri & formüller
  const Rx = 996, Ry = 184, Rw = 534, Rh = 470;
  D.panel(ctx, Rx, Ry, Rw, Rh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(amber, 0.26), r: 18, alpha: al });
  D.text(ctx, 'ÖLÇÜM & BELİRSİZLİK', Rx + 20, Ry + 27, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 0.9 });
  const vals = [1, 2, 3].map((i) => ({ i, d: dist(em, sensors[i]) - dist(em, sensors[0]) }));
  D.text(ctx, 'YOL FARKI Δd = r_i − r_0', Rx + 20, Ry + 62, { size: 9.4, family: 'mono', weight: 600, color: cyan, ls: 0.5 });
  vals.forEach((v, idx) => {
    const yy = Ry + 88 + idx * 34;
    D.roundRect(ctx, Rx + 20, yy - 20, Rw - 40, 28, 8); ctx.fillStyle = withAlpha(cols[idx], 0.07); ctx.fill();
    D.text(ctx, `S${v.i} − S0`, Rx + 34, yy, { size: 10.2, family: 'mono', weight: 600, color: cols[idx] });
    D.text(ctx, `Δt = ${(v.d / cKms * 1e6).toFixed(2)} µs   ·   Δd = ${v.d.toFixed(2)} km`, Rx + Rw - 34, yy, { size: 10, family: 'mono', color: '#eaf3ff', align: 'right' });
  });
  D.line(ctx, Rx + 20, Ry + 194, Rx + Rw - 20, Ry + 194, { color: 'rgba(255,255,255,0.09)', lw: 1 });
  D.text(ctx, 'Saat senkronizasyonu', Rx + 20, Ry + 220, { size: 9.6, family: 'mono', weight: 600, color: amber, ls: 0.5 });
  D.text(ctx, '1 ns hata → c·1 ns = 30 cm yol farkı', Rx + 20, Ry + 244, { size: 12, family: 'mono', weight: 600, color: '#f2f7fe' });
  D.text(ctx, '100 ns → 30 m; GNSS ortak zamanı veya yüksek kararlı osilatör gerekir.', Rx + 20, Ry + 266, { size: 9.8, family: 'mono', color: 'rgba(214,228,247,0.66)', maxWidth: Rw - 40 });
  D.line(ctx, Rx + 20, Ry + 288, Rx + Rw - 20, Ry + 288, { color: 'rgba(255,255,255,0.09)', lw: 1 });
  // GDOP görselleri: iyi vs kötü geometri
  D.text(ctx, 'GEOMETRİ (GDOP)', Rx + 20, Ry + 314, { size: 9.6, family: 'mono', weight: 600, color: amber, ls: 0.5 });
  const drawGeom = (ox, oy, good) => {
    const pts = good ? [[-22, -16], [22, -16], [22, 16], [-22, 16]] : [[-30, 0], [-10, 0], [10, 0], [30, 0]];
    pts.forEach(([dx, dy]) => {
      D.circle(ctx, ox + dx, oy + dy, 5, { stroke: good ? green : red, lw: 1.6 });
    });
    D.glowDot(ctx, ox + 2, oy + 2, 2.8, cyan, 8, 0.9);
    ctx.save(); ctx.translate(ox + 2, oy + 2);
    ctx.beginPath(); ctx.ellipse(0, 0, good ? 18 : 46, good ? 13 : 14, 0.4, 0, TAU);
    ctx.strokeStyle = withAlpha(cyan, 0.7); ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]); ctx.stroke(); ctx.restore();
    D.text(ctx, good ? 'iyi: küçük elips' : 'kötü: tek hat', ox, oy + 46, { size: 8.8, family: 'mono', weight: 600, color: good ? green : red, align: 'center' });
  };
  drawGeom(Rx + 140, Ry + 394, true);
  drawGeom(Rx + 380, Ry + 394, false);
  // Alt kartlar
  const cards = [
    { l: 'HİPERBOL', v: 'sabit Δd eğrisi', s: 'Her sensör çifti bir eğri verir', c: cyan },
    { l: 'EN AZ 3 SENSÖR', v: '2B konum için', s: 'İki eğri kesişince nokta belirir', c: green },
    { l: 'ZAMAN SENKRONU', v: '1 ns = 30 cm', s: 'Saat hatası doğrudan konuma yansır', c: amber },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.24 + i * 0.09, 0.1);
    statCard(ctx, 70 + i * 496, 672, 476, 82, { label: cd.l, value: cd.v, sub: cd.s, color: cd.c, alpha: a2, valueSize: 19 });
  });
  void eqCard; void panelTitle;
}

function scene3(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('FDOA ve Birleşik Konumlandırma', 'Doppler farkları TDOA hiperbollerine ikinci bir ölçüm ailesi ekler; güven elipsi küçülür.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol: TDOA only (büyük elips)
  const boxes = [
    { x: 70, title: 'YALNIZ TDOA · 3 HİPERBOL', sub: 'geniş belirsizlik elipsi', mode: 'tdoa', c: cyan },
    { x: 790, title: 'TDOA + FDOA · BİRLEŞİK', sub: 'keskinleşmiş konum elipsi', mode: 'both', c: green },
  ];
  boxes.forEach((bx, bi) => {
    const y = 184, w = 740, h = 360;
    D.panel(ctx, bx.x, y, w, h, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(bx.c, 0.26), r: 18, alpha: al });
    D.text(ctx, bx.title, bx.x + 22, y + 27, { size: 10.2, family: 'mono', weight: 600, color: bx.c, ls: 0.85 });
    D.text(ctx, bx.sub, bx.x + w - 20, y + 27, { size: 9, family: 'mono', color: 'rgba(214,228,247,0.56)', align: 'right' });
    const mx = bx.x + 28, my = y + 46, mw = w - 56, mh = h - 78;
    const WX = (x) => mx + (x / 100) * mw, WY = (yy) => my + (1 - yy / 70) * mh;
    ctx.save(); ctx.beginPath(); ctx.rect(mx, my, mw, mh); ctx.clip();
    for (let gx = 10; gx < 100; gx += 10) D.line(ctx, WX(gx), my, WX(gx), my + mh, { color: 'rgba(255,255,255,0.035)', lw: 1 });
    for (let gy = 10; gy < 70; gy += 10) D.line(ctx, mx, WY(gy), mx + mw, WY(gy), { color: 'rgba(255,255,255,0.035)', lw: 1 });
    const sensors = [{ x: 18, y: 14 }, { x: 82, y: 12 }, { x: 78, y: 58 }, { x: 20, y: 56 }];
    const em = { x: 52, y: 34 };
    const cKms = 299792.458;
    const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
    const cols = [cyan, violet, amber];
    for (let i = 0; i < 3; i++) {
      const S0 = sensors[0], Si = sensors[i + 1];
      const dx = Si.x - S0.x, dy = Si.y - S0.y, base = Math.hypot(dx, dy);
      const d = dist(em, Si) - dist(em, S0);
      const a = Math.abs(d) / 2, c = base / 2;
      if (a >= c) continue;
      const b = Math.sqrt(c * c - a * a);
      const mxx = (S0.x + Si.x) / 2, myy = (S0.y + Si.y) / 2, ux = dx / base, uy = dy / base, sign = -Math.sign(d);
      ctx.save(); ctx.beginPath();
      let started = false;
      for (let k = 0; k <= 90; k++) {
        const uu = -1.4 + (k / 90) * 2.8;
        const lx = sign * a * Math.cosh(uu), ly = b * Math.sinh(uu);
        const px = WX(mxx + lx * ux - ly * uy), py = WY(myy + lx * uy + ly * ux);
        if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = withAlpha(cols[i], 0.55); ctx.lineWidth = 1.8; ctx.setLineDash([6, 4]); ctx.stroke(); ctx.restore();
    }
    // FDOA konturları (ikinci kutuda)
    if (bx.mode === 'both') {
      // basit izo-Doppler eğrileri: emitter etrafında eğik çizgiler (şematik)
      for (let k = -4; k <= 4; k++) {
        const y0 = em.y + k * 6.5;
        ctx.save(); ctx.beginPath();
        for (let xx = 8; xx <= 92; xx += 2) {
          const yy = y0 + (xx - 50) * 0.16 + 2 * Math.sin(xx * 0.07 + k + t * 0.4);
          const px = WX(xx), py = WY(clamp(yy, 4, 66));
          if (xx === 8) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = withAlpha(amber, 0.25 + 0.08 * Math.sin(t * 2 + k)); ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore();
      }
      D.glowDot(ctx, WX(em.x + 1.4), WY(em.y - 0.8), 3, amber, 10, 0.8 + 0.2 * Math.sin(t * 4));
    }
    // sensörler
    sensors.forEach((s, i) => { D.circle(ctx, WX(s.x), WY(s.y), 6, { fill: 'rgba(8,14,26,0.94)', stroke: i === 0 ? amber : cyan, lw: 1.8 }); });
    // elipsler
    const ex = WX(em.x), ey = WY(em.y);
    ctx.save();
    ctx.beginPath(); ctx.ellipse(ex, ey, bx.mode === 'both' ? 22 : 92, bx.mode === 'both' ? 14 : 42, -0.35, 0, TAU);
    ctx.fillStyle = withAlpha(bx.c, 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(bx.c, 0.85); ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.restore();
    D.glowDot(ctx, ex, ey, 4.5, red, 12, 0.95);
    D.text(ctx, 'yayıcı', ex + 10, ey - 10, { size: 9, family: 'mono', weight: 600, color: red });
    // elips yarıçap etiketi
    D.tag(ctx, ex, ey + (bx.mode === 'both' ? 38 : 66), bx.mode === 'both' ? 'belirsizlik ≈ dar' : 'belirsizlik ≈ geniş', { color: '#eaf3ff', bg: 'rgba(8,14,26,0.88)', border: withAlpha(bx.c, 0.35), size: 8.8, align: 'center' });
    ctx.restore();
    ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 1.2; ctx.strokeRect(mx, my, mw, mh);
  });

  // Sağ/alt: FDOA formülü & örnek
  const Fx = 70, Fy = 564, Fw = 700, Fh = 166;
  D.panel(ctx, Fx, Fy, Fw, Fh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(amber, 0.26), r: 16, alpha: appear(u, 0.2, 0.1) });
  D.text(ctx, 'FDOA · DOPPLER FARKI', Fx + 20, Fy + 26, { size: 10.2, family: 'mono', weight: 600, color: amber, ls: 0.85 });
  D.text(ctx, 'f_d = −(v_r / λ) = −(f_c / c)·v_r', Fx + 20, Fy + 56, { size: 15, family: 'mono', weight: 600, color: '#f2f7fe' });
  D.text(ctx, '10 GHz’de 10 m/s radyal hız farkı ≈ 333 Hz Doppler farkı', Fx + 20, Fy + 86, { size: 10.8, family: 'mono', color: 'rgba(214,228,247,0.7)' });
  D.text(ctx, 'TDOA konumu, FDOA hız/geometri bağımsızlığı sağlar; birlikte çok daha keskin elips verir.', Fx + 20, Fy + 116, { size: 10.2, family: 'mono', color: 'rgba(214,228,247,0.62)' });
  D.text(ctx, 'Buradaki elipsler ölçek şematiktir; gerçek şekil sensör geometrisi ve hata varyanslarına bağlıdır.', Fx + 20, Fy + 142, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.45)' });
  // Sağ alt: 3 kart
  const cards = [
    { l: 'TDOA', v: 'zaman farkı', s: 'Hiperboller konumu sınırlar', c: cyan },
    { l: 'FDOA', v: 'frekans farkı', s: 'Hareketli yayıcıda Doppler farkı ölçülür', c: amber },
    { l: 'BİRLEŞİK ÇÖZÜM', v: 'daha küçük elips', s: 'Fazlalık ölçüm ve düşük hata', c: green },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.3 + i * 0.08, 0.1);
    statCard(ctx, 800 + (i % 2) * 366, 564 + Math.floor(i / 2) * 86, 350, 76, { label: cd.l, value: cd.v, sub: cd.s, color: cd.c, alpha: a2, valueSize: 18 });
  });
  // sağ altta kalan boşluğa not
  void violet; void panelTitle; void drawSatellite; void drawTruck; void drawBlock; void pulseAlong;
}

function scene4(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Konumdan Hedefe: ESM’in Rolü', 'Pasif ölçümler ortak hava resmine akar: sensörden ESM’ye, ağdan karar vericiye uzanan veri zinciri.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Üst: veri zinciri
  const Cx = 70, Cy = 184, Cw = 1460, Ch = 250;
  D.panel(ctx, Cx, Cy, Cw, Ch, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'ESM VERİ ZİNCİRİ · SENSÖRDEN ORTAK RESME', Cx + 22, Cy + 27, { size: 10.6, family: 'mono', weight: 600, color: amber, ls: 0.92 });
  const nodes = [
    { t: 'GENİŞ BANT ALICI', s: 'pasif antenler', c: cyan },
    { t: 'ESM İŞLEME', s: 'PDW · tanıma · AOA', c: amber },
    { t: 'KONUM KESTİRİMİ', s: 'TDOA / FDOA / AOA', c: violet },
    { t: 'VERİ BAĞI', s: 'ortak ağ', c: green },
    { t: 'ORTAK RESİM', s: 'karar verici', c: red },
  ];
  const bw = 236, gap = 38, by = Cy + 84, bh = 104, startX = Cx + 42;
  nodes.forEach((n, i) => {
    const x = startX + i * (bw + gap);
    D.roundRect(ctx, x, by, bw, bh, 14); ctx.fillStyle = withAlpha(n.c, 0.09); ctx.fill(); ctx.strokeStyle = withAlpha(n.c, 0.45); ctx.lineWidth = 1.6; ctx.stroke();
    D.text(ctx, n.t, x + bw / 2, by + 40, { size: 11.6, family: 'mono', weight: 600, color: n.c, align: 'center', maxWidth: bw - 14 });
    D.text(ctx, n.s, x + bw / 2, by + 62, { size: 9.4, family: 'mono', color: 'rgba(214,228,247,0.62)', align: 'center' });
    if (i < nodes.length - 1) {
      D.arrow(ctx, x + bw + 4, by + bh / 2, x + bw + gap - 5, by + bh / 2, { color: 'rgba(220,232,247,0.4)', lw: 1.8, head: 6 });
      for (let k = 0; k < 2; k++) {
        const ph = mod(t * 0.5 + i * 0.15 + k / 2, 1);
        D.glowDot(ctx, x + bw + 4 + ph * (gap - 8), by + bh / 2, 2.2, n.c, 8, 0.75 * Math.min(1, ph * 8, (1 - ph) * 8));
      }
    }
  });
  // alt bilgi akışı
  D.text(ctx, 'Pasif ölçüm → yayıcı kimliği + konum → ortak operasyon resmi: karar verici tek bir sensörün verisine bağımlı kalmaz.', Cx + 22, Cy + Ch - 18, { size: 10.2, family: 'mono', color: 'rgba(214,228,247,0.68)' });

  // Alt sol: ağ haritası
  const Mx = 70, My = 454, Mw = 760, Mh = 276;
  D.panel(ctx, Mx, My, Mw, Mh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(cyan, 0.24), r: 16, alpha: appear(u, 0.15, 0.1) });
  D.text(ctx, 'ÇOKLU PLATFORM · KONUM KESİŞİMİ (ŞEMATİK)', Mx + 20, My + 26, { size: 10.2, family: 'mono', weight: 600, color: cyan, ls: 0.85 });
  const cx = Mx + 380, cy = My + 152;
  // platformlar (uçak, gemi, kara aracı, uydu)
  const plats = [
    { x: cx - 250, y: cy - 60, l: 'HAVA ESM', c: cyan }, { x: cx + 240, y: cy - 70, l: 'UYDU', c: violet },
    { x: cx - 210, y: cy + 78, l: 'KARA ESM', c: amber }, { x: cx + 250, y: cy + 66, l: 'GEMİ ESM', c: green },
  ];
  plats.forEach((p, i) => {
    D.circle(ctx, p.x, p.y, 16, { fill: 'rgba(8,14,26,0.94)', stroke: withAlpha(p.c, 0.6), lw: 1.6 });
    D.text(ctx, p.l, p.x, p.y + 33, { size: 8.6, family: 'mono', weight: 600, color: p.c, align: 'center' });
    D.line(ctx, p.x, p.y, cx, cy, { color: withAlpha(p.c, 0.18), lw: 1.3, dash: [4, 5] });
    const ph = mod(t * 0.45 + i / 4, 1);
    D.glowDot(ctx, lerp(p.x, cx, ph), lerp(p.y, cy, ph), 2.4, p.c, 8, 0.75 * Math.min(1, ph * 7, (1 - ph) * 6));
    // her platformdan yön çizgileri (konumlandırma)
    const ang = (i * 1.3 + t * 0.25);
    D.line(ctx, p.x, p.y, p.x + Math.cos(ang) * 70, p.y + Math.sin(ang) * 46, { color: withAlpha(p.c, 0.3), lw: 1.2 });
  });
  D.glowDot(ctx, cx, cy, 4.4, red, 12, 0.9);
  D.text(ctx, 'yayıcı', cx + 10, cy - 8, { size: 9.4, family: 'mono', weight: 600, color: red });
  D.circle(ctx, cx, cy, 26 + 4 * Math.sin(t * 2), { stroke: withAlpha(red, 0.3), lw: 1.4 });

  // Alt sağ: sınırlar & not
  const Rx = 856, Ry = 454, Rw = 674, Rh = 276;
  D.panel(ctx, Rx, Ry, Rw, Rh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(amber, 0.26), r: 16, alpha: appear(u, 0.2, 0.1) });
  D.text(ctx, 'PASİF KONUMLANDIRMANIN SINIRLARI', Rx + 20, Ry + 26, { size: 10.2, family: 'mono', weight: 600, color: amber, ls: 0.85 });
  const lims = [
    ['Yayıncı sessizliği', 'Yayın kesilirse iz kaybolur; ESM kaynağı beklemek zorunda kalır.', amber],
    ['Çok yollu yansıma', 'Gecikmeli kopyalar hiperbolleri kaydırır, sahte kesişim üretir.', violet],
    ['Geometri & GDOP', 'Sensörler kötü yerleşirse elips büyür, karar gecikir.', cyan],
    ['Veri gecikmesi', 'Ağ gecikmesi ortak resmin tazeliğini azaltır.', green],
  ];
  lims.forEach(([k, v, c], i) => {
    const yy = Ry + 60 + i * 48;
    D.circle(ctx, Rx + 30, yy - 2, 4, { fill: withAlpha(c, 0.3), stroke: c, lw: 1.4 });
    D.text(ctx, k, Rx + 44, yy, { size: 10, family: 'mono', weight: 600, color: c });
    D.text(ctx, v, Rx + 44, yy + 16, { size: 9.4, family: 'mono', color: 'rgba(214,228,247,0.66)', maxWidth: Rw - 64 });
  });
  D.panel(ctx, Rx + 16, Ry + Rh - 46, Rw - 32, 32, { fill: 'rgba(255,179,71,0.08)', stroke: withAlpha(amber, 0.24), r: 8 });
  D.text(ctx, 'Kapsam: açık literatür ve eğitim; operasyonel hedefleme tarifi içermez.', Rx + Rw / 2, Ry + Rh - 25, { size: 9.2, family: 'mono', color: withAlpha(amber, 0.86), align: 'center' });
  void drawPpi; void drawWave; void drawSatellite;
}

export function renderCh08(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
