// Bölüm 00 — Uydu Neden Düşmez? (3 sahne)
import * as D from '../engine/draw.js';
import * as O from '../engine/orbit.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// Newton top gediği: yüzeyden yatay fırlatılan cisimlerin yörüngeleri (gerçek ölçek)
function simulateShot(vRatio) {
  const vc = Math.sqrt(O.MU / O.RE); // yüzeyde dairesel hız
  const th0 = 112 * O.DEG; // dağın açısal konumu
  const x0 = O.RE * Math.cos(th0), y0 = O.RE * Math.sin(th0);
  // Saat yönünün tersi yörünge yönü: teğet vektör (-sin, cos) yerine sağa doğru: (sin, -cos)
  const tx = Math.sin(th0) * 0.35 + 0.94, ty = -Math.cos(th0) * 0.35 + 0.33;
  const tl = Math.hypot(tx, ty);
  let x = x0, y = y0, vx = (tx / tl) * vc * vRatio, vy = (ty / tl) * vc * vRatio;
  const pts = [[x, y]];
  const dt = 4;
  let impact = false;
  for (let i = 0; i < 1500; i++) {
    const r2 = x * x + y * y;
    const r = Math.sqrt(r2);
    const ax = -O.MU * x / (r2 * r), ay = -O.MU * y / (r2 * r);
    vx += ax * dt; vy += ay * dt;
    x += vx * dt; y += vy * dt;
    pts.push([x, y]);
    if (r < O.RE) { impact = true; break; }
    if (i > 40 && Math.hypot(x - x0, y - y0) < 120 && vRatio >= 0.99) break;
  }
  return { pts, impact };
}
const SHOTS = [
  { r: 0.5, col: '#ff9b6a', label: '4,0 km/s' },
  { r: 0.7, col: '#f6b64e', label: '5,5 km/s' },
  { r: 0.86, col: '#a78bfa', label: '6,8 km/s' },
  { r: 1.0, col: '#5ad7e8', label: '7,9 km/s' },
].map((s) => ({ ...s, sim: simulateShot(s.r) }));

function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Düşmeyen Taş', 'Newton’un top gediği: hız arttıkça düşüş uzar; 7,9 km/s’de Dünya’nın kavisiyle buluşur.');
  const cx = 470, cy = 490, R = 188; // Dünya yarıçapı ölçekli
  const scale = R / O.RE; // px / km

  // Yavaş dönen yıldız arka planı (dinamizm)
  for (let i = 0; i < 40; i++) {
    const x = 60 + rand(i * 3.7) * 1480, y = 160 + rand(i * 5.1) * 500;
    D.circle(ctx, x, y, 0.8 + rand(i * 2.2), { fill: '#dbe9ff', alpha: 0.12 + 0.14 * Math.sin(t * 1.3 + i) });
  }
  O.drawEarth(ctx, cx, cy, R, { spin: t * 0.06, tilt: -0.22, sunAngle: -0.5 + 0.25 * Math.sin(t * 0.12), accent: a, accent2: b });

  // Dağ ve top
  const th0 = 112 * O.DEG;
  const mx = cx + Math.cos(th0) * R, my = cy - Math.sin(th0) * R;
  D.polygon(ctx, [[mx - 26, my + 16], [mx, my - 16], [mx + 26, my + 12]], { fill: 'rgba(150, 175, 210, 0.32)', stroke: 'rgba(220,235,255,0.5)', lw: 1.2 });
  D.circle(ctx, mx, my - 12, 5, { fill: '#f4f8fd' });
  D.line(ctx, mx, my - 12, mx + 22, my - 24, { color: '#f4f8fd', lw: 3 });
  D.text(ctx, 'fırlatma noktası', mx - 6, my + 40, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.68)', align: 'center' });

  // Yörünge yolları (gerçek ölçekli entegrasyon)
  SHOTS.forEach((shot, i) => {
    const show = ep(u, 0.02 + i * 0.06, 0.14 + i * 0.06);
    if (show <= 0.01) return;
    const pts = shot.sim.pts;
    const n = Math.max(2, Math.floor(pts.length * show));
    ctx.save();
    ctx.strokeStyle = withAlpha(shot.col, i === 3 ? 0.95 : 0.72);
    ctx.lineWidth = i === 3 ? 3 : 2;
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (i === 3) { ctx.shadowColor = shot.col; ctx.shadowBlur = 14; }
    ctx.beginPath();
    for (let k = 0; k < n; k++) {
      const px = cx + pts[k][0] * scale, py = cy - pts[k][1] * scale;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();
    // Çarpışma noktası / yörünge etiketi
    if (shot.sim.impact && show > 0.95) {
      const last = pts[pts.length - 1];
      const ix = cx + last[0] * scale, iy = cy - last[1] * scale;
      const pulse = 0.5 + 0.5 * Math.sin(t * 4 + i);
      D.circle(ctx, ix, iy, 4 + pulse * 2, { fill: shot.col, alpha: 0.85 });
      D.circle(ctx, ix, iy, 10 + pulse * 6, { stroke: withAlpha(shot.col, 0.4 * (1 - pulse * 0.5)), lw: 1.4 });
    }
  });
  // Etiketler (yörünge sol üstünde hizalı)
  SHOTS.forEach((shot, i) => {
    const y = 206 + i * 28;
    const show = appear(u, 0.05 + i * 0.05, 0.06);
    D.line(ctx, 74, y - 4, 110, y - 4, { color: shot.col, lw: 3, alpha: show });
    D.text(ctx, `${shot.label} · ${shot.sim.impact ? 'yere düşer' : 'kapalı yörünge'}`, 120, y, { size: 12.5, family: 'mono', weight: 600, color: withAlpha('#e9f2fe', 0.86), alpha: show });
  });

  // Canlı yörünge uydusu (400 km, r = 6771 km → gerçek ölçek)
  const orbR = (O.RE + 400) * scale;
  const ang = t * 0.55 + 2.0;
  const sx = cx + Math.cos(ang) * orbR * Math.cos(0.25), sy = cy - Math.sin(ang) * orbR;
  D.circle(ctx, cx, cy, orbR, { stroke: withAlpha(b, 0.26), lw: 1.4, dash: [4, 7] });
  O.drawSat(ctx, sx, sy, 0.72, { color: a, color2: b, rot: ang + Math.PI / 2, t });
  D.tag(ctx, sx, sy - 34, '400 km · v = 7,67 km/s', { color: '#07101a', bg: b, size: 11.2, align: 'center', weight: 700, upper: false, ls: 0.3 });

  // Ölçek çubuğu
  const barKm = 2000, barPx = barKm * scale;
  D.line(ctx, 80, 704, 80 + barPx, 704, { color: 'rgba(230,240,255,0.65)', lw: 2 });
  D.line(ctx, 80, 698, 80, 710, { color: 'rgba(230,240,255,0.65)', lw: 2 });
  D.line(ctx, 80 + barPx, 698, 80 + barPx, 710, { color: 'rgba(230,240,255,0.65)', lw: 2 });
  D.text(ctx, `2000 km · Dünya R = 6371 km (gerçek ölçek)`, 80 + barPx + 14, 708, { size: 11, family: 'mono', color: 'rgba(210,226,248,0.62)' });

  // Sağ panel: canlı hesaplar
  const P = { x: 880, y: 182, w: 656, h: 540 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 22, shadow: true });
  D.text(ctx, 'CANLI YÖRÜNGE HESABI', P.x + 26, P.y + 34, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.4 });
  D.roundRect(ctx, P.x + 26, P.y + 50, 4, 52, 2); ctx.fillStyle = a; ctx.fill();
  D.text(ctx, 'v = √( μ / r )', P.x + 44, P.y + 76, { size: 34, family: 'display', weight: 600, color: '#f6f9fd', ls: -0.6 });
  D.text(ctx, 'Dünya’nın merkezine doğru düşüş, yatay hızla tam örtüşür.', P.x + 44, P.y + 102, { size: 13, family: 'body', color: 'rgba(214,228,246,0.66)' });

  const vals = [
    ['Dünya yarıçapı', 'R⊕ = 6 371 km'],
    ['Yörünge yarıçapı', 'r = 6 371 + 400 = 6 771 km'],
    ['Merkezcil ivme', 'g = v²/r = 8,69 m/s²'],
    ['Yörünge hızı', 'v = 7,673 km/s'],
    ['Yörünge periyodu', 'T = 92,4 dk'],
    ['Çarpışma koşulu', 'v_yatay < 7,9 km/s → düşer'],
  ];
  vals.forEach((row, i) => {
    const yy = P.y + 150 + i * 46;
    const show = appear(u, 0.08 + i * 0.04, 0.05);
    D.panel(ctx, P.x + 24, yy - 18, P.w - 48, 38, { fill: 'rgba(255,255,255,0.032)', stroke: 'rgba(255,255,255,0.06)', r: 10, alpha: show });
    D.text(ctx, row[0], P.x + 40, yy + 5, { size: 12.5, family: 'mono', color: 'rgba(206,222,244,0.62)', alpha: show });
    D.text(ctx, row[1], P.x + P.w - 40, yy + 5, { size: 13.5, family: 'mono', weight: 600, color: '#f2f7fd', align: 'right', alpha: show });
  });
  // Canlı yörünge animasyon çubuğu
  const gx = P.x + 32, gy = P.y + 452, gw = P.w - 64;
  D.text(ctx, 'DENGE: KÜTLEÇEKİM = MERKEZCİL KUVVET', gx, gy - 16, { size: 10.5, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const pulse = 0.55 + 0.45 * Math.sin(t * 2.2);
  D.roundRect(ctx, gx, gy, gw, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
  D.roundRect(ctx, gx, gy, gw * (0.72 + 0.04 * Math.sin(t * 2.2)), 12, 6);
  const bg = ctx.createLinearGradient(gx, 0, gx + gw, 0); bg.addColorStop(0, a); bg.addColorStop(0.55, b); bg.addColorStop(1, '#a78bfa');
  ctx.fillStyle = bg; ctx.fill();
  D.glowDot(ctx, gx + gw * (0.72 + 0.04 * Math.sin(t * 2.2)), gy + 6, 4.2, '#fff', 12, 0.6 + 0.4 * pulse);
  D.text(ctx, 'tek kuvvet: kütleçekim', gx + gw, gy + 32, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right' });
}

function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Kütleçekim ve Merkezcil İvme', 'Tek kuvvet kütleçekim: dairesel yörüngede μ/r² = v²/r, hız √(μ/r)’den gelir.');
  const cx = 430, cy = 492, R = 196;
  O.drawEarth(ctx, cx, cy, R, { spin: t * 0.05, tilt: -0.2, sunAngle: -0.6 + 0.2 * Math.sin(t * 0.1), accent: a, accent2: b });
  const orbR = R * ((O.RE + 400) / O.RE); // gerçek ölçek 1,063 R
  D.circle(ctx, cx, cy, orbR, { stroke: withAlpha(b, 0.42), lw: 1.6, dash: [5, 6] });
  // 400 km irtifa ölçüsü
  const thm = -1.0;
  const p1x = cx + Math.cos(thm) * R, p1y = cy + Math.sin(thm) * R;
  const p2x = cx + Math.cos(thm) * orbR, p2y = cy + Math.sin(thm) * orbR;
  D.line(ctx, p1x, p1y, p2x, p2y, { color: '#f6b64e', lw: 1.4, dash: [2, 4] });
  D.text(ctx, '400 km', (p1x + p2x) / 2 + 14, (p1y + p2y) / 2 - 2, { size: 11, family: 'mono', color: '#f6b64e', weight: 600 });

  // Uydu ve vektörler (yörünge üzerinde)
  const ang = -t * 0.75 + 0.5;
  const sx = cx + Math.cos(ang) * orbR, sy = cy + Math.sin(ang) * orbR;
  // teğet yön (saat yönü tersi): (-sin, cos) → ekran y aşağı olduğundan ters çevir
  const tx = Math.sin(ang), ty = -Math.cos(ang); // ekran teğeti
  const nx = -Math.cos(ang), ny = -Math.sin(ang); // merkeze doğru
  O.drawSat(ctx, sx, sy, 0.62, { color: a, color2: b, rot: Math.atan2(ty, tx), t });
  const pulse = 0.5 + 0.5 * Math.sin(t * 2.4);
  // Hız vektörü (teğet)
  D.arrow(ctx, sx, sy, sx + tx * (74 + 6 * pulse), sy + ty * (74 + 6 * pulse), { color: b, lw: 3, head: 10 });
  D.text(ctx, 'v (teğet)', sx + tx * 96, sy + ty * 96, { size: 12, family: 'mono', weight: 600, color: b, align: 'center' });
  // Kütleçekim vektörü
  D.arrow(ctx, sx, sy, sx + nx * 58, sy + ny * 58, { color: '#ff9b6a', lw: 3, head: 9 });
  D.text(ctx, 'F = mg', sx + nx * 82, sy + ny * 82, { size: 11.5, family: 'mono', weight: 600, color: '#ff9b6a', align: 'center' });
  // Teğet kaçış çizgisi
  ctx.save();
  ctx.strokeStyle = withAlpha('#f6b64e', 0.35); ctx.lineWidth = 1.4; ctx.setLineDash([4, 6]);
  ctx.beginPath(); ctx.moveTo(sx + tx * 34, sy + ty * 34); ctx.lineTo(sx + tx * 150, sy + ty * 150); ctx.stroke();
  ctx.restore();
  D.text(ctx, 'düz gitmek isterse', sx + tx * 160, sy + ty * 160 + 14, { size: 10.5, family: 'mono', color: 'rgba(246,182,78,0.72)', align: 'center' });

  // Sağ: denklem ve denge panosu
  const P = { x: 840, y: 180, w: 700, h: 556 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.8)', stroke: 'rgba(255,255,255,0.1)', r: 22, shadow: true });
  D.text(ctx, 'DENGE DENKLEMİ', P.x + 28, P.y + 34, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.4 });
  D.panel(ctx, P.x + 24, P.y + 52, P.w - 48, 118, { fill: 'rgba(108,140,255,0.07)', stroke: withAlpha(a, 0.26), r: 16 });
  D.text(ctx, 'v² / r = μ / r²', P.x + P.w / 2, P.y + 104, { size: 44, family: 'display', weight: 600, color: '#f7f9fd', align: 'center', ls: -1 });
  D.text(ctx, '⟹   v = √( μ / r ) ,   T = 2π √( r³ / μ )', P.x + P.w / 2, P.y + 146, { size: 17, family: 'mono', color: b, align: 'center', weight: 600 });

  // İki ivme karşılaştırma çubukları
  const bx = P.x + 40, bw = P.w - 80;
  const rows = [
    { l: 'Kütleçekim ivmesi  μ / r²', v: 8.69, col: '#ff9b6a', sub: '398 600 / 6 771² = 8,69 m/s²' },
    { l: 'Merkezcil ivme  v² / r', v: 8.69, col: b, sub: '7 673² / 6 771 000 = 8,69 m/s²' },
  ];
  rows.forEach((r, i) => {
    const yy = P.y + 214 + i * 74;
    D.text(ctx, r.l, bx, yy, { size: 13, family: 'mono', weight: 600, color: 'rgba(232,242,254,0.9)' });
    D.text(ctx, r.sub, bx + bw, yy, { size: 11.5, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
    D.roundRect(ctx, bx, yy + 14, bw, 17, 8); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    const w = bw * (r.v / 10) * (0.98 + 0.02 * Math.sin(t * 2 + i));
    ctx.save(); ctx.shadowColor = r.col; ctx.shadowBlur = 12;
    D.roundRect(ctx, bx, yy + 14, w, 17, 8); ctx.fillStyle = D.withAlpha(r.col, 0.86); ctx.fill(); ctx.restore();
    D.glowDot(ctx, bx + w, yy + 22.5, 3.6, '#fff', 10, 0.75 + 0.25 * pulse);
  });
  // 400 km sütunu
  const vals = [
    ['Yarıçap r', '6 771 km'],
    ['Hız v', '7,673 km/s'],
    ['Periyot T', '92,4 dk'],
    ['Yerçekimi g', '8,69 m/s² (yüzeyin %89’u)'],
  ];
  vals.forEach((row, i) => {
    const xx = bx + (i % 2) * (bw / 2), yy = P.y + 384 + Math.floor(i / 2) * 56;
    D.text(ctx, row[0], xx, yy, { size: 11, family: 'mono', color: 'rgba(202,220,244,0.55)', ls: 0.5 });
    D.text(ctx, row[1], xx, yy + 24, { size: 18, family: 'display', weight: 600, color: '#f5f9fe' });
  });
  // Alt not
  D.panel(ctx, bx, P.y + 480, bw, 52, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
  D.text(ctx, 'Kütleçekim yok olmaz; uydu ve içindekiler birlikte serbest düşer.', bx + 16, P.y + 511, { size: 12.8, family: 'body', color: 'rgba(222,234,248,0.78)' });
}

const HISTORY_CARDS = [
  { y: '1609', t: 'Kepler', s: 'Elips yörünge ve eşit alanlar', img: 'img/history/kepler.webp', col: '#6c8cff' },
  { y: '1687', t: 'Newton', s: 'Kütleçekim ve merkezcil kuvvet', img: 'img/history/newton.webp', col: '#8fb4ff' },
  { y: '1957', t: 'Sputnik 1', s: 'İlk yapay uydu · 20 MHz bip', img: 'img/history/sputnik.webp', col: '#5ad7e8' },
  { y: '1958', t: 'Explorer 1', s: 'Van Allen kuşakları keşfedildi', img: 'img/history/explorer1.webp', col: '#6ee7a8' },
  { y: '1962', t: 'Telstar 1', s: 'İlk canlı Atlantik ötesi TV', img: 'img/history/telstar.webp', col: '#f6b64e' },
];

function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Bir Radyo Bipinden Yörüngeye', 'Kepler’in kaleminden Sputnik’in bipine: fikir 350 yılda yörüngeye oturdu.');
  // Yavaşça parlayan bağlantı yayı
  ctx.save();
  ctx.strokeStyle = withAlpha(a, 0.14); ctx.lineWidth = 2; ctx.setLineDash([4, 10]);
  ctx.beginPath(); ctx.moveTo(90, 590); ctx.bezierCurveTo(450, 520, 1050, 620, 1500, 560); ctx.stroke();
  ctx.restore();
  // Fotoğraf kartları
  const cardW = 268, cardH = 310, gap = 20, x0 = 70, y0 = 196;
  HISTORY_CARDS.forEach((c, i) => {
    const x = x0 + i * (cardW + gap);
    const show = ep(u, 0.03 + i * 0.05, 0.12 + i * 0.05);
    if (show <= 0.01) return;
    const lift = (1 - show) * 18;
    D.panel(ctx, x, y0 + lift, cardW, cardH, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(c.col, 0.32), r: 18, alpha: show, shadow: true });
    D.photoCard(ctx, c.img, x + 10, y0 + 10 + lift, cardW - 20, 176, {
      r: 12, accent: c.col, stroke: withAlpha(c.col, 0.3), alignY: 0.32, t: t + i * 1.3, kenBurns: 0.05,
      badge: c.y, caption: null, shadow: false, alpha: show,
    });
    D.text(ctx, c.t, x + 16, y0 + 218 + lift, { size: 22, family: 'display', weight: 600, color: '#f6f9fd', alpha: show, ls: -0.4 });
    D.text(ctx, c.s, x + 16, y0 + 244 + lift, { size: 11.8, family: 'body', color: 'rgba(216,230,247,0.7)', alpha: show, maxWidth: cardW - 32 });
    D.text(ctx, `0${i + 1} / 05`, x + 16, y0 + 286 + lift, { size: 10, family: 'mono', weight: 600, color: withAlpha(c.col, 0.8), alpha: show, ls: 0.8 });
    // alt nabız çizgisi
    const px = x + cardW - 16, py = y0 + 286 + lift;
    D.circle(ctx, px, py, 4 + 2 * Math.sin(t * 3 + i), { fill: withAlpha(c.col, 0.7 * show) });
  });

  // Alt panel: Sputnik bip dalgası + tarih şeridi
  const P = { x: 70, y: 540, w: 1460, h: 186 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(6,11,22,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.text(ctx, 'SPUTNIK 1 · TAŞIYICI BİP (~20 MHz) + TARİH ŞERİDİ', P.x + 22, P.y + 28, { size: 10.5, family: 'mono', weight: 600, color: b, ls: 1.2 });
  // Bip sinyali
  const wx = P.x + 24, wy = P.y + 84, ww = 520;
  D.line(ctx, wx, wy, wx + ww, wy, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  D.plot(ctx, (uu) => Math.sin(uu * TAU * 14 - t * 7) * (0.5 + 0.5 * Math.sin(uu * TAU * 1.2 - t * 1.2)) * Math.sin(Math.PI * uu), {
    x: wx, y: wy, w: ww, amp: 28, color: b, lw: 2.2, samples: 220, glow: 10,
  });
  D.text(ctx, 'bip ... bip ... bip', wx + ww / 2, wy + 48, { size: 11, family: 'mono', color: 'rgba(144,226,240,0.65)', align: 'center' });
  // Tarih şeridi (sağ)
  const tx0 = P.x + 600, tx1 = P.x + 1410, ty = P.y + 104;
  D.line(ctx, tx0, ty, tx1, ty, { color: 'rgba(255,255,255,0.16)', lw: 2 });
  const nodes = [
    { y: '1609', l: 'Kepler', c: '#6c8cff' }, { y: '1687', l: 'Newton', c: '#8fb4ff' },
    { y: '1957', l: 'Sputnik', c: '#5ad7e8' }, { y: '1958', l: 'Explorer 1', c: '#6ee7a8' },
    { y: '1962', l: 'Telstar', c: '#f6b64e' }, { y: '2026', l: 'Binlerce uydu', c: '#c084fc' },
  ];
  const progLine = mod(t * 0.08, 1);
  nodes.forEach((n, i) => {
    const x = lerp(tx0 + 20, tx1 - 20, i / (nodes.length - 1));
    const passed = i / (nodes.length - 1) <= progLine;
    D.circle(ctx, x, ty, 7, { fill: passed ? n.c : 'rgba(255,255,255,0.15)', stroke: withAlpha(n.c, 0.7), lw: 1.4 });
    if (passed) D.glowDot(ctx, x, ty, 3.2, n.c, 12, 0.85);
    D.text(ctx, n.y, x, ty - 18, { size: 11.5, family: 'mono', weight: 600, color: passed ? n.c : 'rgba(206,222,244,0.5)', align: 'center' });
    D.text(ctx, n.l, x, ty + 28, { size: 11, family: 'mono', color: passed ? 'rgba(232,242,254,0.82)' : 'rgba(206,222,244,0.45)', align: 'center' });
    if (i < nodes.length - 1) {
      const nx = lerp(tx0 + 20, tx1 - 20, (i + 1) / (nodes.length - 1));
      const seg = clamp((progLine - i / (nodes.length - 1)) * (nodes.length - 1), 0, 1);
      D.line(ctx, x, ty, lerp(x, nx, seg), ty, { color: withAlpha(n.c, 0.7), lw: 2.4 });
    }
  });
  // İlerleyen sinyal noktası
  const mx = lerp(tx0 + 20, tx1 - 20, progLine);
  D.glowDot(ctx, mx, ty, 4.2, '#fff', 12, 0.95);
  D.text(ctx, '350 yıllık fikir zinciri · bugün 10 000+ aktif uydu', P.x + P.w - 24, P.y + P.h - 18, { size: 11.2, family: 'mono', color: 'rgba(206,222,244,0.52)', align: 'right' });
}

export function renderCh00(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else scene3(E);
}
