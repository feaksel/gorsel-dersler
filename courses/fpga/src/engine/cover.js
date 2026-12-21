// ---------------------------------------------------------------------------
// cover.js — "Sıfırdan FPGA'e" kapak animasyonu: yapılandırılabilir ada denizi,
// yönlendirme kanallarında akan sinyal darbeleri, G/Ç pedleri ve saat nehri
// ---------------------------------------------------------------------------
import * as D from './draw.js';

const { W, H, TAU, clamp, lerp, withAlpha, mod } = D;

const COLS = 5, ROWS = 5, TILE = 74, GAP = 18;
const FAB_W = COLS * TILE + (COLS - 1) * GAP;
const FAB_H = ROWS * TILE + (ROWS - 1) * GAP;

function hash(i, j, k = 0) {
  const x = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453;
  return x - Math.floor(x);
}

// Kanallar boyunca tanımlı Manhattan yolları (die içi koordinatlar)
function buildRoutes(cx, cy) {
  const x0 = cx - FAB_W / 2, y0 = cy - FAB_H / 2;
  const chX = [];
  const chY = [];
  for (let i = 0; i < COLS - 1; i++) chX.push(x0 + (i + 1) * TILE + i * GAP + GAP / 2);
  for (let j = 0; j < ROWS - 1; j++) chY.push(y0 + (j + 1) * TILE + j * GAP + GAP / 2);
  const routes = [];
  const startPts = [
    [x0 - 58, y0 + TILE * 0.5], [x0 - 58, y0 + 2 * (TILE + GAP) + TILE * 0.5],
    [x0 - 58, y0 + 4 * (TILE + GAP) + TILE * 0.5],
    [x0 + FAB_W + 58, y0 + TILE * 0.5], [x0 + FAB_W + 58, y0 + 2 * (TILE + GAP) + TILE * 0.45],
    [x0 + FAB_W + 58, y0 + 4 * (TILE + GAP) + TILE * 0.5],
    [cx - TILE * 0.6, y0 - 54], [cx + TILE * 1.2, y0 - 54], [cx - TILE * 2.0, y0 - 54],
    [cx - TILE * 0.6, y0 + FAB_H + 54], [cx + TILE * 1.4, y0 + FAB_H + 54],
  ];
  for (let r = 0; r < startPts.length; r++) {
    const sp = startPts[r];
    const isTop = sp[1] < y0;
    const isBottom = sp[1] > y0 + FAB_H;
    let pts = [sp];
    if (sp[0] < x0) {
      const gy = chY[(r + 1) % chY.length];
      const gx = chX[(r * 2 + 1) % chX.length];
      pts.push([x0 - 22, sp[1]], [gx, sp[1]], [gx, gy], [x0 + FAB_W + 110, gy]);
    } else if (sp[0] > x0 + FAB_W) {
      const gy = chY[(r + 2) % chY.length];
      const gx = chX[(r * 2) % chX.length];
      pts.push([x0 + FAB_W + 22, sp[1]], [gx, sp[1]], [gx, gy], [x0 - 90, gy]);
    } else if (isTop) {
      const gx = chX[(r * 2 + 1) % chX.length];
      const gy = chY[(r + 2) % chY.length];
      pts.push([sp[0], y0 - 22], [gx, y0 - 22], [gx, gy], [x0 + FAB_W + 84, gy]);
    } else {
      const gx = chX[(r * 2) % chX.length];
      const gy = chY[(r + 1) % chY.length];
      pts.push([sp[0], y0 + FAB_H + 22], [gx, y0 + FAB_H + 22], [gx, gy], [x0 - 84, gy]);
    }
    routes.push(pts);
  }
  return { x0, y0, chX, chY, routes };
}

function pointOnPolyline(pts, s) {
  let total = 0;
  const lens = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    lens.push(l); total += l;
  }
  let d = clamp(s, 0, 1) * total;
  for (let i = 0; i < lens.length; i++) {
    if (d <= lens[i] || i === lens.length - 1) {
      const k = lens[i] ? clamp(d / lens[i], 0, 1) : 0;
      return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)];
    }
    d -= lens[i];
  }
  return pts[pts.length - 1];
}

function roundStroke(ctx, x, y, w, h, r, stroke, lw = 1.2, fill = null) {
  D.roundRect(ctx, x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}

function drawFabric(ctx, cx, cy, t, accent, accent2, reduced) {
  const tt = reduced ? 1.2 : t;
  const { x0, y0, chX, chY, routes } = buildRoutes(cx, cy);

  // Hale
  let halo = ctx.createRadialGradient(cx, cy, 40, cx, cy, 470);
  halo.addColorStop(0, withAlpha(accent2, 0.17));
  halo.addColorStop(0.45, withAlpha(accent, 0.07));
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(cx - 500, cy - 500, 1000, 1000);

  // Dış çerçeve / yörünge yayları
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(tt * 0.03);
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(0, 0, 352 + i * 30, 0.2 + i * 1.7, 0.2 + i * 1.7 + Math.PI * 1.15);
    ctx.strokeStyle = withAlpha(i % 2 ? accent : accent2, 0.13 - i * 0.03);
    ctx.lineWidth = 1.3;
    ctx.setLineDash(i === 1 ? [3, 9] : []);
    ctx.stroke();
  }
  ctx.restore();

  // Çip gövdesi
  const dieX = x0 - 78, dieY = y0 - 84, dieW = FAB_W + 156, dieH = FAB_H + 168;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.6)';
  ctx.shadowBlur = 60;
  ctx.shadowOffsetY = 24;
  D.roundRect(ctx, dieX, dieY, dieW, dieH, 34);
  const dg = ctx.createLinearGradient(dieX, dieY, dieX + dieW, dieY + dieH);
  dg.addColorStop(0, '#0b1224');
  dg.addColorStop(0.5, '#070c19');
  dg.addColorStop(1, '#050912');
  ctx.fillStyle = dg;
  ctx.fill();
  ctx.restore();
  D.roundRect(ctx, dieX, dieY, dieW, dieH, 34);
  ctx.strokeStyle = withAlpha(accent, 0.45);
  ctx.lineWidth = 1.8;
  ctx.stroke();
  D.roundRect(ctx, dieX + 8, dieY + 8, dieW - 16, dieH - 16, 28);
  ctx.strokeStyle = 'rgba(255,255,255,0.055)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // G/Ç pedleri + pinler
  const padPulse = (i, side) => (reduced ? 0.6 : 0.45 + 0.55 * Math.max(0, Math.sin(tt * 1.5 + i * 0.9 + side * 1.3)));
  for (let side = 0; side < 4; side++) {
    const n = 7;
    for (let i = 0; i < n; i++) {
      const k = (i + 0.5) / n;
      let px, py, pinDx = 0, pinDy = 0;
      if (side === 0) { px = dieX + 46 + k * (dieW - 92); py = dieY; pinDy = -1; }
      else if (side === 1) { px = dieX + 46 + k * (dieW - 92); py = dieY + dieH; pinDy = 1; }
      else if (side === 2) { px = dieX; py = dieY + 46 + k * (dieH - 92); pinDx = -1; }
      else { px = dieX + dieW; py = dieY + 46 + k * (dieH - 92); pinDx = 1; }
      const on = padPulse(i, side);
      ctx.strokeStyle = withAlpha(accent2, 0.18 + 0.3 * on);
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(px + pinDx * 12, py + pinDy * 12);
      ctx.lineTo(px + pinDx * 34, py + pinDy * 34);
      ctx.stroke();
      D.roundRect(ctx, px - 8, py - 8, 16, 16, 4);
      ctx.fillStyle = withAlpha(on > 0.7 ? accent : accent2, 0.22 + 0.5 * on);
      ctx.fill();
      ctx.strokeStyle = withAlpha(accent2, 0.4);
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  // Yönlendirme kanalları
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.075)';
  ctx.lineWidth = 1.2;
  for (const yy of chY) { ctx.beginPath(); ctx.moveTo(x0 - 42, yy); ctx.lineTo(x0 + FAB_W + 42, yy); ctx.stroke(); }
  for (const xx of chX) { ctx.beginPath(); ctx.moveTo(xx, y0 - 42); ctx.lineTo(xx, y0 + FAB_H + 42); ctx.stroke(); }
  // Anahtar kutuları
  for (const xx of chX) for (const yy of chY) {
    const gl = reduced ? 0.4 : 0.35 + 0.4 * Math.max(0, Math.sin(tt * 1.2 + xx * 0.05 + yy * 0.03));
    D.roundRect(ctx, xx - 6, yy - 6, 12, 12, 3);
    ctx.fillStyle = withAlpha('#0a1122', 0.95); ctx.fill();
    ctx.strokeStyle = withAlpha(accent, 0.35 + 0.35 * gl); ctx.lineWidth = 1.2; ctx.stroke();
  }
  ctx.restore();

  // Mantık adaları (LUT + FF)
  for (let j = 0; j < ROWS; j++) {
    for (let i = 0; i < COLS; i++) {
      const tx = x0 + i * (TILE + GAP), ty = y0 + j * (TILE + GAP);
      const h = hash(i, j, 3), ph = hash(i, j, 7) * TAU;
      const wave = reduced ? 0.55 : 0.5 + 0.5 * Math.sin(tt * (0.8 + h * 1.4) + ph);
      const active = clamp(wave * 1.25 - 0.2, 0, 1);
      const isCore = i === 2 && j === 2;
      D.roundRect(ctx, tx, ty, TILE, TILE, 11);
      ctx.fillStyle = isCore ? D.mix('#0d1430', accent, 0.2 + 0.16 * active) : D.mix('#0c1426', accent, 0.05 + 0.1 * active);
      ctx.fill();
      ctx.strokeStyle = isCore ? withAlpha(accent, 0.72) : withAlpha(accent, 0.2 + 0.28 * active);
      ctx.lineWidth = isCore ? 1.8 : 1.2;
      ctx.stroke();
      // LUT karesi
      const lutX = tx + 10, lutY = ty + 11, lutS = 28;
      D.roundRect(ctx, lutX, lutY, lutS, lutS, 6);
      ctx.fillStyle = withAlpha(accent2, 0.08 + 0.2 * active);
      ctx.fill();
      ctx.strokeStyle = withAlpha(accent2, 0.35 + 0.3 * active);
      ctx.lineWidth = 1;
      ctx.stroke();
      // LUT içi minik doğruluk tablosu noktaları
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
        const bit = (hash(i * 7 + c, j * 5 + r, 11) + active * 0.4) % 1 > 0.42;
        ctx.fillStyle = withAlpha(bit ? accent2 : '#ffffff', bit ? 0.8 : 0.16);
        ctx.beginPath();
        ctx.arc(lutX + 6 + c * 8, lutY + 6 + r * 8, 1.7, 0, TAU);
        ctx.fill();
      }
      // FF + çıkış
      const ffX = tx + 46, ffY = ty + 12;
      D.roundRect(ctx, ffX, ffY, 18, 26, 4);
      ctx.fillStyle = withAlpha(accent, 0.1 + 0.35 * active); ctx.fill();
      ctx.strokeStyle = withAlpha(accent, 0.45 + 0.35 * active); ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = withAlpha('#ffffff', 0.2 + 0.3 * active);
      ctx.fillRect(ffX + 4, ffY + 19, 10, 2);
      // Alt çubuk (yönlendirme bağlantısı)
      D.line(ctx, tx + 12, ty + TILE - 14, tx + TILE - 12, ty + TILE - 14, { color: withAlpha(accent, 0.16 + 0.3 * active), lw: 2 });
      if (isCore) {
        D.text(ctx, 'RV32I', tx + TILE / 2, ty + TILE - 21, { size: 10.5, family: 'mono', weight: 700, color: withAlpha('#ffffff', 0.8), align: 'center', ls: 1.2 });
      }
      // Aktif adanın minik parlaması
      if (active > 0.72) {
        D.glowDot(ctx, tx + TILE - 12, ty + 12, 2.4, accent2, 12, (active - 0.72) * 3);
      }
    }
  }

  // Yollardaki sinyal darbeleri (izli)
  routes.forEach((pts, ri) => {
    const col = ri % 2 ? accent : accent2;
    const speed = 0.11 + hash(ri, 3, 1) * 0.08;
    const count = 2;
    for (let k = 0; k < count; k++) {
      const s = mod(tt * speed + k / count + ri * 0.17, 1);
      const fade = Math.min(1, s * 9, (1 - s) * 9);
      for (let tail = 4; tail >= 0; tail--) {
        const s2 = clamp(s - tail * 0.012, 0, 1);
        const [tx, ty] = pointOnPolyline(pts, s2);
        const a = fade * (tail === 0 ? 1 : (1 - tail / 5) * 0.32);
        if (tail === 0) D.glowDot(ctx, tx, ty, 3.6, col, 16, a);
        else { D.circle(ctx, tx, ty, 3.6 - tail * 0.5, { fill: col, alpha: a }); }
      }
    }
  });

  // Çip etiketi
  D.text(ctx, 'PROGRAMLANABİLİR MANTIK KUMAŞI', x0 - 10, dieY + 30, { size: 10.5, family: 'mono', weight: 600, color: withAlpha(accent, 0.72), ls: 2.0 });
  D.text(ctx, 'LUT · FF · BRAM · DSP', x0 + FAB_W + 10, dieY + dieH - 22, { size: 10.5, family: 'mono', weight: 600, color: withAlpha(accent2, 0.62), align: 'right', ls: 1.6 });
  D.text(ctx, 'I/O', dieX + 24, dieY + 48, { size: 10, family: 'mono', weight: 600, color: withAlpha(accent2, 0.45) });
}

function drawClockRiver(ctx, t, accent, accent2, reduced) {
  const tt = reduced ? 0.6 : t;
  const x0 = 800, x1 = 1556, yBase = 772, amp = 30, w = x1 - x0;
  // Işık hüzmesi
  const bg = ctx.createLinearGradient(x0, 0, x1, 0);
  bg.addColorStop(0, withAlpha(accent2, 0));
  bg.addColorStop(0.16, withAlpha(accent2, 0.08));
  bg.addColorStop(0.8, withAlpha(accent, 0.07));
  bg.addColorStop(1, withAlpha(accent, 0));
  ctx.fillStyle = bg;
  ctx.fillRect(x0, yBase - amp - 26, w, amp * 2 + 58);

  // Saat kare dalgası (kayan)
  const period = 42, scroll = mod(tt * 38, period);
  ctx.save();
  ctx.beginPath();
  let first = true;
  for (let x = -scroll; x <= w + period; x += period / 2) {
    const lvl = Math.round((x + scroll) / (period / 2)) % 2 === 0 ? -1 : 1;
    const px = x0 + x;
    if (px < x0 - 2 || px > x1 + 2) continue;
    const py = yBase + lvl * amp * 0.55 * Math.sin(Math.PI * clamp((px - x0) / w));
    if (first) { ctx.moveTo(px, py); first = false; } else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = withAlpha(accent2, 0.85);
  ctx.lineWidth = 2.6;
  ctx.lineJoin = 'round';
  ctx.shadowColor = accent2;
  ctx.shadowBlur = 16;
  ctx.stroke();
  ctx.restore();

  // Dikey kenar işaretleri ve akan veri bitleri
  const edgeShift = mod(tt * 38, period / 2);
  for (let x = -edgeShift; x < w + 20; x += period / 2) {
    const px = x0 + x;
    if (px < x0 || px > x1) continue;
    const env = Math.sin(Math.PI * clamp((px - x0) / w));
    ctx.strokeStyle = withAlpha(accent, 0.14 * env);
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(px, yBase - amp - 16); ctx.lineTo(px, yBase + amp + 20); ctx.stroke();
  }
  // Bit otobüsü
  const busBits = [1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 1, 0, 0, 1, 0, 1];
  const cell = 36, busY = yBase + amp + 4;
  const shift = mod(tt * 26, cell * busBits.length);
  for (let x = -shift; x < w + cell; x += cell) {
    const px = x0 + x;
    if (px < x0 - cell || px > x1) continue;
    const idx = Math.floor(mod((x + shift) / cell, busBits.length));
    const env = Math.sin(Math.PI * clamp((px - x0 + cell / 2) / w));
    const b = busBits[idx];
    D.text(ctx, String(b), px + cell / 2, busY, { size: 13, family: 'mono', weight: 700, color: withAlpha(b ? accent : accent2, 0.3 + 0.55 * env), align: 'center', baseline: 'middle' });
    D.line(ctx, px, busY - 11, px, busY + 11, { color: withAlpha('#ffffff', 0.06 * env), lw: 1 });
  }
  D.text(ctx, 'CLK', x0 - 8, yBase + 4, { size: 11, family: 'mono', weight: 600, color: withAlpha(accent2, 0.72), align: 'right' });
  D.text(ctx, '1 BIT AKIŞI', x0 - 8, busY + 1, { size: 10, family: 'mono', weight: 600, color: withAlpha(accent, 0.55), align: 'right' });

  // Nehirden kumaşa yükselen parçacıklar
  for (let i = 0; i < 12; i++) {
    const life = mod(tt * 0.16 + i / 12 + hash(i, 2, 4) * 0.3, 1);
    const px = lerp(820 + hash(i, 5, 1) * 660, 1040 + hash(i, 9, 2) * 260, life);
    const py = lerp(yBase - 8, 672 + hash(i, 4, 4) * 40, Math.pow(life, 1.4));
    const a = Math.sin(Math.PI * life) * 0.7;
    if (a > 0.03) D.glowDot(ctx, px, py, 2.2, i % 2 ? accent2 : accent, 10, a);
  }
}

export function drawCover(canvas, t, opts = {}) {
  const { accent = '#8f8cff', accent2 = '#5ad7e8', reduced = false } = opts;
  const ctx = canvas.getContext('2d');
  const cw = canvas.clientWidth || 1440, ch = canvas.clientHeight || 900;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const scale = Math.max(cw / W, ch / H);
  const ox = (cw - W * scale) / 2, oy = (ch - H * scale) / 2;
  ctx.fillStyle = '#05070d';
  ctx.fillRect(0, 0, cw, ch);
  ctx.save();
  ctx.translate(ox, oy);
  ctx.scale(scale, scale);

  // Arka plan
  const g = ctx.createLinearGradient(0, 0, W * 0.45, H);
  g.addColorStop(0, '#080c1a');
  g.addColorStop(0.55, '#050912');
  g.addColorStop(1, '#04070d');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  let rg = ctx.createRadialGradient(W * 0.73, H * 0.46, 0, W * 0.73, H * 0.46, 720);
  rg.addColorStop(0, withAlpha(accent2, 0.13));
  rg.addColorStop(0.5, withAlpha(accent, 0.055));
  rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, W, H);
  rg = ctx.createRadialGradient(W * 0.05, H * 0.96, 0, W * 0.05, H * 0.96, 760);
  rg.addColorStop(0, withAlpha(accent, 0.16));
  rg.addColorStop(0.5, withAlpha(accent, 0.04));
  rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, W, H);

  // İnce devre ızgarası
  ctx.save();
  ctx.strokeStyle = 'rgba(170,190,255,0.04)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.strokeStyle = withAlpha(accent2, 0.055);
  for (let y = 120; y < H; y += 240) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  // Seyrek nokta matrisi
  ctx.fillStyle = 'rgba(200,220,255,0.09)';
  for (let y = 20; y < H; y += 40) for (let x = 20; x < W; x += 40) {
    if ((x + y) % 120 === 0) { ctx.beginPath(); ctx.arc(x, y, 1.1, 0, TAU); ctx.fill(); }
  }
  ctx.restore();

  // Sol tarafta başlık için okunabilirlik perdesi
  const lg = ctx.createLinearGradient(0, 0, W * 0.66, 0);
  lg.addColorStop(0, 'rgba(4,7,13,0.9)');
  lg.addColorStop(0.52, 'rgba(4,7,13,0.62)');
  lg.addColorStop(1, 'rgba(4,7,13,0)');
  ctx.fillStyle = lg;
  ctx.fillRect(0, 0, W, H);

  // Fabric + saat nehri (dikey/dar ekranlarda nehir gizlenir, zemin metin için karartılır)
  const narrow = (cw / ch) < 1.15;
  drawFabric(ctx, 1168, 438, t, accent, accent2, reduced);
  if (!narrow) drawClockRiver(ctx, t, accent, accent2, reduced);
  else { ctx.fillStyle = 'rgba(4,7,13,0.56)'; ctx.fillRect(0, 0, W, H); }

  // İnce çerçeve & köşe işaretleri
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.075)';
  ctx.lineWidth = 1;
  ctx.strokeRect(34, 30, W - 68, H - 60);
  ctx.strokeStyle = withAlpha(accent, 0.6);
  ctx.lineWidth = 2;
  const L = 26;
  [[34, 30, 1, 1], [W - 34, 30, -1, 1], [W - 34, H - 30, -1, -1], [34, H - 30, 1, -1]].forEach(([x, y, sx, sy]) => {
    ctx.beginPath(); ctx.moveTo(x, y + sy * L); ctx.lineTo(x, y); ctx.lineTo(x + sx * L, y); ctx.stroke();
  });
  ctx.restore();
  ctx.restore();
}
