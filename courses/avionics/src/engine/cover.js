// ---------------------------------------------------------------------------
// cover.js — Telden Göreve kapak animasyonu: 38999 konnektörü, uçak silueti ve
// üzerinden sinyal darbeleri akan harness telleri.
// ---------------------------------------------------------------------------
import * as D from './draw.js';
import { connectorFace, wire, polyAt, aircraftTop } from './kit.js';

const { W, H, TAU, clamp, lerp, withAlpha, mod, rand, roundRect } = D;

const WIRES = [
  { pts: [[1258, 466], [1340, 484], [1424, 540], [1494, 598]], color: '#5ad7e8', ph: 0.00, w: 7 },
  { pts: [[1272, 504], [1360, 558], [1420, 646], [1528, 672]], color: '#f6b64e', ph: 0.23, w: 8 },
  { pts: [[1262, 540], [1288, 616], [1320, 692], [1408, 730]], color: '#c084fc', ph: 0.47, w: 6 },
  { pts: [[1260, 566], [1226, 648], [1136, 710], [1008, 738]], color: '#f472b6', ph: 0.66, w: 6 },
  { pts: [[1276, 430], [1348, 410], [1432, 386], [1518, 394]], color: '#6ee7a8', ph: 0.84, w: 6 },
];

function drawBackdrop(ctx, t, accent, accent2, reduced) {
  const g = ctx.createLinearGradient(0, 0, W * 0.42, H);
  g.addColorStop(0, '#070c18'); g.addColorStop(0.55, '#050912'); g.addColorStop(1, '#04070d');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  let rg = ctx.createRadialGradient(W * 0.73, H * 0.44, 0, W * 0.73, H * 0.44, 720);
  rg.addColorStop(0, withAlpha(accent2, 0.16)); rg.addColorStop(0.52, withAlpha(accent2, 0.04)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  rg = ctx.createRadialGradient(W * 0.05, H * 0.96, 0, W * 0.05, H * 0.96, 760);
  rg.addColorStop(0, withAlpha(accent, 0.15)); rg.addColorStop(0.5, withAlpha(accent, 0.04)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);

  // ince mühendislik ızgarası
  ctx.save();
  ctx.strokeStyle = 'rgba(190,215,255,0.045)'; ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 64) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 64) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  // nokta matrisi
  ctx.fillStyle = 'rgba(215,232,255,0.10)';
  for (let y = 32; y < H; y += 64) for (let x = 32; x < W; x += 64) {
    const ex = Math.abs(x - W * 0.7) / (W * 0.55), ey = Math.abs(y - H * 0.45) / (H * 0.6);
    if (ex * ex + ey * ey < 1.2 && x > 780) { ctx.beginPath(); ctx.arc(x, y, 1.15, 0, TAU); ctx.fill(); }
  }
  ctx.restore();

  // sol tarafta başlık için koyu okunabilirlik perdesi
  const lg = ctx.createLinearGradient(0, 0, W * 0.64, 0);
  lg.addColorStop(0, 'rgba(4,7,13,0.90)'); lg.addColorStop(0.55, 'rgba(4,7,13,0.48)'); lg.addColorStop(1, 'rgba(4,7,13,0)');
  ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);

  // yüzen parçacıklar / veri kıvılcımları
  if (!reduced) {
    for (let i = 0; i < 46; i++) {
      const sp = 0.25 + rand(i * 3.1) * 0.9;
      const bx = 760 + rand(i * 5.7 + 1) * 780;
      const by = rand(i * 7.3 + 2) * 830;
      const yy = mod(by - t * 14 * sp, 830);
      const a = 0.10 + 0.34 * (0.5 + 0.5 * Math.sin(t * 1.4 + i * 1.9));
      ctx.fillStyle = withAlpha(i % 3 === 0 ? accent : i % 3 === 1 ? accent2 : '#e8f2ff', a);
      ctx.beginPath(); ctx.arc(bx + Math.sin(t * 0.6 + i) * 8, yy, 1 + rand(i * 2.3) * 1.8, 0, TAU); ctx.fill();
    }
  }
}

function drawOrbit(ctx, cx, cy, R, t, accent, accent2, reduced) {
  ctx.save();
  // dönen kesikli yörünge halkaları
  const rot = reduced ? 0 : t * 0.05;
  ctx.strokeStyle = withAlpha(accent2, 0.20); ctx.lineWidth = 1.3; ctx.setLineDash([4, 12]);
  ctx.beginPath(); ctx.arc(cx, cy, R * 1.26, rot, rot + TAU); ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = withAlpha(accent, 0.18); ctx.lineWidth = 1.2;
  for (let i = 0; i < 3; i++) {
    const a0 = rot * 1.8 + i * (TAU / 3) + 0.2;
    ctx.beginPath(); ctx.arc(cx, cy, R * 1.38, a0, a0 + 0.52); ctx.stroke();
  }
  // HUD derece çizgileri
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * TAU + rot * 0.4;
    const long = i % 6 === 0;
    const r1 = R * 1.14, r2 = R * (long ? 1.185 : 1.158);
    ctx.strokeStyle = withAlpha(long ? accent : '#dce9ff', long ? 0.5 : 0.22); ctx.lineWidth = long ? 1.6 : 1;
    ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2); ctx.stroke();
  }
  // dış yay vurguları
  ctx.lineWidth = 2.2; ctx.strokeStyle = withAlpha(accent, 0.55); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(cx, cy, R * 1.32, -2.5 + rot, -1.9 + rot); ctx.stroke();
  ctx.strokeStyle = withAlpha(accent2, 0.55);
  ctx.beginPath(); ctx.arc(cx, cy, R * 1.32, 0.65 + rot, 1.25 + rot); ctx.stroke();
  ctx.restore();
}

function drawAircraft(ctx, t, accent2, reduced) {
  ctx.save();
  // tarama çizgisi için klip bölgesi
  aircraftTop(ctx, 1150, 422, 248, { color: accent2, fill: 'rgba(90,215,232,0.025)', alpha: 0.19, lw: 1.8, rot: -0.30 });
  // ikinci hafif dış hat
  aircraftTop(ctx, 1150, 422, 248, { color: '#e9f4ff', fill: null, alpha: 0.06, lw: 1.3, rot: -0.30 });
  if (!reduced) {
    const sy = mod(t * 30, 900);
    ctx.strokeStyle = withAlpha(accent2, 0.22); ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(820, sy); ctx.lineTo(1540, sy); ctx.stroke();
  }
  ctx.restore();
}

function drawHarness(ctx, t, accent, accent2, reduced) {
  // Konnektörden çıkan tellerin gölge/alt katmanı
  WIRES.forEach((wr, idx) => {
    wire(ctx, wr.pts, { color: '#060a12', w: wr.w + 6, alpha: 0.55 });
    wire(ctx, wr.pts, { color: withAlpha(wr.color, 0.20), w: wr.w + 12, alpha: 0.45, glow: 16 });
    wire(ctx, wr.pts, { color: wr.color, w: wr.w, alpha: 0.92, glow: 8 });
    wire(ctx, wr.pts, { color: 'rgba(255,255,255,0.22)', w: Math.max(1.4, wr.w * 0.22), alpha: 0.7 });
    // uç pad
    const end = wr.pts[wr.pts.length - 1];
    D.circle(ctx, end[0], end[1], 9, { fill: '#09101d', stroke: withAlpha(wr.color, 0.85), lw: 2.2 });
    D.circle(ctx, end[0], end[1], 3.4, { fill: wr.color });
  });
  // hareket eden sinyal darbeleri
  WIRES.forEach((wr, idx) => {
    const n = wr.pts.length > 5 ? 3 : 2;
    for (let k = 0; k < n; k++) {
      const s = reduced ? 0.5 : mod(t * (0.16 + idx * 0.012) + wr.ph + k / n, 1);
      const p = polyAt(wr.pts, s);
      const env = Math.min(1, s * 8, (1 - s) * 8);
      D.glowDot(ctx, p[0], p[1], 4.6, '#fff6df', 18, env * 0.95);
      D.glowDot(ctx, p[0], p[1], 7.5, wr.color, 22, env * 0.28);
    }
  });
}

function drawBus(ctx, t, accent, accent2, reduced) {
  // alt veri yolu / sinyal şeridi (x 640 → 1540)
  const x0 = 640, x1 = 1538, y = 806;
  const lg = ctx.createLinearGradient(x0, 0, x1, 0);
  lg.addColorStop(0, 'rgba(255,255,255,0)'); lg.addColorStop(0.12, withAlpha(accent, 0.5)); lg.addColorStop(0.55, withAlpha(accent2, 0.65)); lg.addColorStop(0.94, withAlpha(accent, 0.45)); lg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.save();
  ctx.strokeStyle = lg; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
  // üç paralel hat
  [-9, 9].forEach((oy, k) => {
    ctx.strokeStyle = withAlpha(k ? accent : accent2, 0.16); ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(x0 + 80, y + oy); ctx.lineTo(x1 - 80, y + oy); ctx.stroke();
  });
  // bit kare dalgası (küçük, HUD hissi)
  const bitStr = '1011010011010110';
  ctx.font = '600 11px "JetBrains Mono Variable", Consolas, monospace';
  ctx.fillStyle = withAlpha(accent2, 0.55); ctx.textAlign = 'left';
  const shift = reduced ? 0 : Math.floor(t * 3) % bitStr.length;
  ctx.fillText((bitStr + bitStr).slice(shift, shift + 16).split('').join(' '), 660, y - 17);
  ctx.fillStyle = withAlpha(accent, 0.75);
  ctx.fillText('HARNESS BUS  •  28 VDC  •  1553 / ARINC 429  •  KRİMP / EKRAN / TEST', 660, y + 30);
  ctx.restore();
  if (!reduced) {
    for (let i = 0; i < 8; i++) {
      const u = mod(i / 8 + t * 0.055, 1);
      const px = lerp(x0, x1, u), py = y + Math.sin(u * 14 - t * 1.6) * 5;
      const env = Math.min(1, u * 10, (1 - u) * 10);
      D.glowDot(ctx, px, py, 3.2, i % 2 ? accent : accent2, 15, env * 0.9);
    }
  }
}

function drawHud(ctx, t, accent, accent2, reduced) {
  const tags = [
    { x: 884, y: 118, text: 'MIL-DTL-38999 · SERİ III', c: accent, to: [1036, 270] },
    { x: 1392, y: 208, text: '360° EKRAN SONLANDIRMA', c: accent2, to: [1262, 276] },
    { x: 1380, y: 756, text: '20 AWG → 92 N ÇEKME', c: accent, to: [1300, 692] },
    { x: 862, y: 676, text: 'BÜKÜLME ≥ 6×OD', c: '#c084fc', to: [1006, 640] },
  ];
  tags.forEach((tg, i) => {
    const a = 0.72 + 0.22 * Math.sin(t * 1.4 + i * 1.7);
    if (tg.to) {
      ctx.save(); ctx.globalAlpha = 0.42; ctx.strokeStyle = withAlpha(tg.c, 0.6); ctx.lineWidth = 1.2; ctx.setLineDash([3, 6]);
      ctx.beginPath(); ctx.moveTo(tg.x + (tg.x > 1150 ? 0 : 175), tg.y + 4); ctx.lineTo(tg.to[0], tg.to[1]); ctx.stroke();
      D.circle(ctx, tg.to[0], tg.to[1], 3.2, { fill: tg.c }); ctx.restore();
    }
    D.tag(ctx, tg.x, tg.y, tg.text, { color: tg.c, bg: 'rgba(7,12,22,0.82)', border: withAlpha(tg.c, 0.32), size: 11.5, ls: 0.7, alpha: a });
  });
  // sol üstte teknik köşe etiketi
  D.text(ctx, 'SYS / HARNESS-01', 874, 64, { size: 11, family: 'mono', weight: 600, color: withAlpha(accent, 0.58), ls: 1.8 });
  D.text(ctx, 'REV 2026 · TR', 1532, 64, { size: 11, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.38)', align: 'right', ls: 1.8 });
  // çerçeve
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.075)'; ctx.lineWidth = 1; ctx.strokeRect(34, 30, W - 68, H - 60);
  ctx.strokeStyle = withAlpha(accent, 0.55); ctx.lineWidth = 2;
  const L = 26;
  [[34, 30, 1, 1], [W - 34, 30, -1, 1], [W - 34, H - 30, -1, -1], [34, H - 30, 1, -1]].forEach(([x, y, sx, sy]) => {
    ctx.beginPath(); ctx.moveTo(x, y + sy * L); ctx.lineTo(x, y); ctx.lineTo(x + sx * L, y); ctx.stroke();
  });
  ctx.restore();
}

export function drawCover(canvas, t, opts = {}) {
  const { accent = '#f6b64e', accent2 = '#5ad7e8', reduced = false } = opts;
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

  drawBackdrop(ctx, t, accent, accent2, reduced);

  const cx = 1110, cy = 405, R = 170;
  drawAircraft(ctx, t, accent2, reduced);
  drawOrbit(ctx, cx, cy, R, t, accent, accent2, reduced);
  drawHarness(ctx, t, accent, accent2, reduced);
  drawBus(ctx, t, accent, accent2, reduced);

  // ana konnektör
  connectorFace(ctx, cx, cy, R, {
    pins: 19, color: accent, accent: accent2, t: reduced ? null : t * 0.55 + 1.2,
    label: 'MIL-DTL-38999 · 25-20', subLabel: '360° EKRAN  •  ALTIN KONTAK',
  });

  drawHud(ctx, t, accent, accent2, reduced);
  ctx.restore();
}
