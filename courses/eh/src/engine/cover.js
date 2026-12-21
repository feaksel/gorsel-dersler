// ---------------------------------------------------------------------------
// cover.js — Kapak ekranı için canlı "radar PPI + spektrum + karıştırma" sahnesi
// ---------------------------------------------------------------------------
import * as D from './draw.js';

const { W, H, TAU, clamp, lerp, rand, withAlpha, mod } = D;

function drawRadar(ctx, cx, cy, R, t, accent, accent2, reduced) {
  const tt = reduced ? 0.6 : t;

  // Arka ışıma
  let halo = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R * 1.85);
  halo.addColorStop(0, withAlpha(accent, 0.18));
  halo.addColorStop(0.45, withAlpha(accent2, 0.06));
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(cx - R * 2.2, cy - R * 2.2, R * 4.4, R * 4.4);

  // Dış çerçeve
  ctx.save();
  ctx.strokeStyle = withAlpha(accent2, 0.18);
  ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(cx, cy, R * 1.08, 0, TAU); ctx.stroke();
  ctx.setLineDash([2, 9]);
  ctx.beginPath(); ctx.arc(cx, cy, R * 1.17, 0, TAU); ctx.stroke();
  ctx.restore();

  // PPI zemini
  const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
  bg.addColorStop(0, withAlpha(accent, 0.09));
  bg.addColorStop(0.65, 'rgba(8,13,24,0.55)');
  bg.addColorStop(1, 'rgba(5,9,17,0.82)');
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fillStyle = bg; ctx.fill();
  ctx.clip();

  // Menzil halkaları
  for (let i = 1; i <= 4; i++) {
    ctx.beginPath(); ctx.arc(cx, cy, (R * i) / 4, 0, TAU);
    ctx.strokeStyle = withAlpha(accent2, i === 4 ? 0.32 : 0.14);
    ctx.lineWidth = i === 4 ? 1.6 : 1;
    ctx.stroke();
  }
  // Yön çizgileri
  for (let a = 0; a < 360; a += 30) {
    const rad = (a * Math.PI) / 180;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(rad) * 18, cy + Math.sin(rad) * 18);
    ctx.lineTo(cx + Math.cos(rad) * R, cy + Math.sin(rad) * R);
    ctx.strokeStyle = 'rgba(220,235,255,0.07)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Karıştırma sektörü (gürültü yelpazesi)
  const jamAz = (38 * Math.PI) / 180;
  const jamHalf = (17 * Math.PI) / 180;
  const jamG = ctx.createRadialGradient(cx, cy, R * 0.28, cx, cy, R);
  jamG.addColorStop(0, withAlpha(accent2, 0.02));
  jamG.addColorStop(0.55, withAlpha(accent2, 0.16));
  jamG.addColorStop(1, withAlpha(accent2, 0.05));
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.arc(cx, cy, R, jamAz - jamHalf, jamAz + jamHalf);
  ctx.closePath();
  ctx.fillStyle = jamG;
  ctx.fill();
  // Gürültü parçacıkları
  for (let i = 0; i < 46; i++) {
    const rr = R * (0.3 + 0.68 * rand(i * 3.7 + 1));
    const aa = jamAz + (rand(i * 5.3 + 2) * 2 - 1) * jamHalf;
    const flick = 0.25 + 0.65 * Math.abs(Math.sin(tt * (5.5 + (i % 5) * 1.3) + i * 1.7));
    const x = cx + Math.cos(aa) * rr + (rand(i * 9.1) - 0.5) * 10;
    const y = cy + Math.sin(aa) * rr + (rand(i * 7.3) - 0.5) * 10;
    ctx.fillStyle = withAlpha(i % 3 ? accent2 : '#fff1d6', flick * 0.75);
    ctx.fillRect(x - 1.3, y - 1.3, 2.6 + (i % 2), 2.6 + (i % 2));
  }
  ctx.restore();

  // Chaff bulutu (yavaşça sürüklenen dipol kümesi)
  const chAff = (214 * Math.PI) / 180;
  const cloudR = R * 0.62;
  ctx.save();
  for (let i = 0; i < 30; i++) {
    const spread = (rand(i * 2.3 + 7) - 0.5) * 0.72;
    const drift = ((tt * 0.018 + rand(i * 4.7 + 3) * 0.3) % 0.62) * 0.34;
    const aa = chAff + spread + drift;
    const rr = cloudR + (rand(i * 6.1 + 1) - 0.5) * R * 0.38 + Math.sin(tt * 0.5 + i) * 3;
    const x = cx + Math.cos(aa) * rr, y = cy + Math.sin(aa) * rr;
    const tw = 0.28 + 0.4 * Math.abs(Math.sin(tt * 0.9 + i * 0.8));
    ctx.fillStyle = withAlpha('#ffe5c2', tw * 0.75);
    ctx.beginPath(); ctx.arc(x, y, 1.3 + rand(i * 1.7) * 1.4, 0, TAU); ctx.fill();
  }
  ctx.restore();

  // Dönen tarama hüzmesi (konik iz)
  const sweepAng = mod(tt * 0.95, TAU) - Math.PI / 2;
  const trail = 0.72;
  const N = 26;
  for (let k = 0; k < N; k++) {
    const a0 = sweepAng - (k / N) * trail;
    const a1 = sweepAng - ((k - 1) / N) * trail;
    const al = Math.pow(1 - k / N, 2.1) * 0.22;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, R, Math.min(a0, a1), Math.max(a0, a1));
    ctx.closePath();
    ctx.fillStyle = withAlpha(accent2, al);
    ctx.fill();
  }
  // Hüzme ön kenarı
  ctx.save();
  ctx.strokeStyle = withAlpha(accent2, 0.85);
  ctx.lineWidth = 2.2;
  ctx.shadowColor = accent2; ctx.shadowBlur = 16;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(sweepAng) * R, cy + Math.sin(sweepAng) * R);
  ctx.stroke();
  ctx.restore();

  // Hedefler: yörünge + tarama vurgulu blip + iz
  const targets = [
    { r: 0.56, w: 0.24, ph: 0.4, col: '#ff9d6e', size: 4.2 },
    { r: 0.74, w: -0.16, ph: 2.1, col: '#7ee0ff', size: 3.6 },
    { r: 0.42, w: 0.36, ph: 4.2, col: '#ffd166', size: 3.4 },
  ];
  targets.forEach((tg, idx) => {
    const ang = tg.ph + tt * tg.w;
    const rr = R * tg.r * (1 + 0.08 * Math.sin(tt * 0.6 + idx));
    const tx = cx + Math.cos(ang) * rr, ty = cy + Math.sin(ang) * rr;
    // İz (geçmiş konumlar)
    for (let k = 8; k >= 1; k--) {
      const a2 = ang - tg.w * k * 0.42;
      const x2 = cx + Math.cos(a2) * rr, y2 = cy + Math.sin(a2) * rr;
      ctx.fillStyle = withAlpha(tg.col, 0.24 * (1 - k / 9));
      ctx.beginPath(); ctx.arc(x2, y2, 1.6, 0, TAU); ctx.fill();
    }
    // Tarama geçişinden beri geçen açı → parlaklık
    const dAng = mod(sweepAng - ang, TAU);
    const lit = Math.exp(-dAng * 0.85) * 0.75 + 0.25;
    ctx.save();
    const ring = 8 + 4 * Math.sin(tt * 3 + idx);
    ctx.strokeStyle = withAlpha(tg.col, 0.35 * lit);
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(tx, ty, ring, 0, TAU); ctx.stroke();
    ctx.restore();
    D.glowDot(ctx, tx, ty, tg.size, tg.col, 16, 0.55 + 0.45 * lit);
  });

  // Merkez işareti
  D.circle(ctx, cx, cy, 5, { fill: accent, alpha: 0.9 });
  ctx.save();
  ctx.strokeStyle = withAlpha(accent, 0.55); ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(cx - 18, cy); ctx.lineTo(cx - 7, cy);
  ctx.moveTo(cx + 7, cy); ctx.lineTo(cx + 18, cy);
  ctx.moveTo(cx, cy - 18); ctx.lineTo(cx, cy - 7);
  ctx.moveTo(cx, cy + 7); ctx.lineTo(cx, cy + 18);
  ctx.stroke();
  ctx.restore();
  ctx.restore();

  // Kadran üzerinde açı etiketleri
  ctx.save();
  ['000', '090', '180', '270'].forEach((lb, i) => {
    const a = (i * 90 * Math.PI) / 180 - Math.PI / 2;
    const lx = cx + Math.cos(a) * (R + 27), ly = cy + Math.sin(a) * (R + 27);
    D.text(ctx, lb, lx, ly, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(accent2, 0.66), align: 'center', baseline: 'middle' });
  });
  // Dış ince tikler
  for (let a = 0; a < 360; a += 15) {
    const rad = (a * Math.PI) / 180 - Math.PI / 2;
    const r1 = R * 1.08, r2 = R * (a % 45 === 0 ? 1.135 : 1.105);
    D.line(ctx, cx + Math.cos(rad) * r1, cy + Math.sin(rad) * r1, cx + Math.cos(rad) * r2, cy + Math.sin(rad) * r2,
      { color: withAlpha(accent2, a % 45 === 0 ? 0.5 : 0.25), lw: a % 45 === 0 ? 1.4 : 1 });
  }
  ctx.restore();
}

function drawSpectrumBand(ctx, x, y, w, h, t, accent, accent2, reduced) {
  const tt = reduced ? 1.4 : t;
  D.panel(ctx, x, y, w, h, { fill: 'rgba(7,12,23,0.78)', stroke: 'rgba(255,255,255,0.10)', r: 16 });
  ctx.save();
  D.roundRect(ctx, x, y, w, h, 16); ctx.clip();
  // Izgara
  for (let i = 1; i < 10; i++) {
    const gx = x + (w * i) / 10;
    D.line(ctx, gx, y + 26, gx, y + h - 6, { color: 'rgba(255,255,255,0.045)', lw: 1 });
  }
  D.line(ctx, x + 12, y + h - 44, x + w - 12, y + h - 44, { color: 'rgba(255,255,255,0.10)', lw: 1 });

  // Gürültü tabanı
  const base = y + h - 48;
  ctx.beginPath();
  ctx.moveTo(x + 12, base);
  const pts = 180;
  for (let i = 0; i <= pts; i++) {
    const u = i / pts;
    const jag = 0.25 + 0.45 * rand(i * 1.93 + Math.floor(tt * 8) * 0.37) + 0.3 * Math.abs(Math.sin(u * 34 + tt * 5.2));
    const env = Math.exp(-Math.pow((u - 0.62) / 0.2, 2)) * 0.78 + 0.12;
    ctx.lineTo(x + 12 + (w - 24) * u, base - env * jag * (h * 0.46));
  }
  ctx.lineTo(x + w - 12, base);
  ctx.closePath();
  ctx.fillStyle = withAlpha(accent2, 0.15);
  ctx.fill();

  // Frekans atlamalı dar bant sinyaller
  const hop = Math.floor(tt * 1.1);
  for (let s = 0; s < 4; s++) {
    const seed = hop * 7.3 + s * 11.1;
    const fx = x + 26 + (w - 52) * (0.1 + 0.8 * rand(seed));
    const fh = 16 + rand(seed + 3.1) * 30;
    const g = ctx.createLinearGradient(0, base - fh, 0, base);
    g.addColorStop(0, withAlpha(accent, 0.95));
    g.addColorStop(1, withAlpha(accent, 0.08));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(fx - 7, base);
    ctx.lineTo(fx - 2, base - fh);
    ctx.lineTo(fx + 2, base - fh);
    ctx.lineTo(fx + 7, base);
    ctx.closePath();
    ctx.fill();
    D.glowDot(ctx, fx, base - fh, 2.2, accent, 10, 0.9);
  }

  // Alt: kayan waterfalls şeridi
  const rows = 3, rowH = (h - 16) / rows - 5;
  for (let r = 0; r < rows; r++) {
    const ry = y + 12 + r * (rowH + 5);
    for (let i = 0; i < 46; i++) {
      const u = i / 45;
      const v = Math.abs(Math.sin(u * 26 + r * 1.7 + tt * (0.6 + r * 0.22) + rand(i + r * 13) * 1.4));
      const al = 0.08 + v * 0.28;
      const col = v > 0.65 ? accent2 : accent;
      ctx.fillStyle = withAlpha(col, al * 0.75);
      ctx.fillRect(x + 14 + (w - 28) * u, ry, (w - 28) / 46 - 1.5, rowH);
    }
  }
  ctx.restore();
  D.text(ctx, 'SPEKTRUM  ·  FREKANS ATLAMA  vs.  GÜRÜLTÜ', x + 16, y + 17, { size: 9.8, family: 'mono', weight: 600, color: withAlpha(accent2, 0.72), ls: 1.1 });
}

function drawPulseStrip(ctx, x, y, w, t, accent, accent2) {
  // Üst sağ: canlı darbe treni / karıştırma izi
  D.text(ctx, 'DARBE TRENİ · ESM', x, y - 14, { size: 10, family: 'mono', weight: 600, color: withAlpha(accent2, 0.62), ls: 1.2 });
  D.line(ctx, x, y, x + w, y, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  const period = 26, pw = 8;
  const off = mod(t * 26, period);
  for (let px = x - off; px < x + w; px += period) {
    if (px + pw > x && px < x + w) {
      const g = ctx.createLinearGradient(0, y - 26, 0, y);
      g.addColorStop(0, withAlpha(accent, 0.8));
      g.addColorStop(1, withAlpha(accent, 0.12));
      ctx.fillStyle = g;
      ctx.fillRect(Math.max(x, px), y - 24, Math.min(pw, x + w - Math.max(x, px)), 24);
    }
  }
  // Aldatıcı kopya darbeleri (gecikmeli)
  for (let i = 0; i < 3; i++) {
    const px = x + mod(t * 13 + i * 19, period * 2.4);
    D.glowDot(ctx, px, y - 8, 1.8, accent2, 8, 0.65);
  }
}

export function drawCover(canvas, t, opts = {}) {
  const { accent = '#ff5d73', accent2 = '#ffb347', reduced = false } = opts;
  const ctx = canvas.getContext('2d');
  const cw = canvas.clientWidth || 1440, ch = canvas.clientHeight || 900;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
    canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const scale = Math.max(cw / W, ch / H);
  const ox = (cw - W * scale) / 2, oy = (ch - H * scale) / 2;
  ctx.fillStyle = '#050810'; ctx.fillRect(0, 0, cw, ch);
  ctx.save();
  ctx.translate(ox, oy); ctx.scale(scale, scale);

  // Arka plan
  const g = ctx.createLinearGradient(0, 0, W * 0.45, H);
  g.addColorStop(0, '#080c18');
  g.addColorStop(0.55, '#050912');
  g.addColorStop(1, '#04070d');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  let rg = ctx.createRadialGradient(W * 0.76, H * 0.44, 0, W * 0.76, H * 0.44, 690);
  rg.addColorStop(0, withAlpha(accent2, 0.13)); rg.addColorStop(0.55, withAlpha(accent, 0.05)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  rg = ctx.createRadialGradient(W * 0.04, H * 0.95, 0, W * 0.04, H * 0.95, 760);
  rg.addColorStop(0, withAlpha(accent, 0.16)); rg.addColorStop(0.5, withAlpha(accent, 0.04)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);

  // Izgara
  ctx.save();
  ctx.strokeStyle = 'rgba(200,220,255,0.04)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.strokeStyle = withAlpha(accent2, 0.06);
  for (let y = 140; y < H; y += 240) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.restore();

  // Sol okunabilirlik perdesi
  const lg = ctx.createLinearGradient(0, 0, W * 0.66, 0);
  lg.addColorStop(0, 'rgba(4,7,13,0.92)');
  lg.addColorStop(0.55, 'rgba(4,7,13,0.54)');
  lg.addColorStop(1, 'rgba(4,7,13,0)');
  ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);

  // Sağ sahne: üst darbe şeridi + radar PPI + alt spektrum bandı
  drawPulseStrip(ctx, 1050, 118, 460, t, accent, accent2);
  drawRadar(ctx, 1205, 438, 224, t, accent, accent2, reduced);
  drawSpectrumBand(ctx, 980, 696, 536, 138, t, accent, accent2, reduced);

  // İnce çerçeve & köşe işaretleri
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 1;
  ctx.strokeRect(34, 30, W - 68, H - 60);
  ctx.strokeStyle = withAlpha(accent, 0.55);
  ctx.lineWidth = 2;
  const L = 26;
  [[34, 30, 1, 1], [W - 34, 30, -1, 1], [W - 34, H - 30, -1, -1], [34, H - 30, 1, -1]].forEach(([x, y, sx, sy]) => {
    ctx.beginPath(); ctx.moveTo(x, y + sy * L); ctx.lineTo(x, y); ctx.lineTo(x + sx * L, y); ctx.stroke();
  });
  ctx.restore();

  ctx.restore();
}
