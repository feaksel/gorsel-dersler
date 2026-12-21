// ---------------------------------------------------------------------------
// cover.js — Kapak ekranı için canlı "çip + devre izleri + sinyal nehri" animasyonu
// ---------------------------------------------------------------------------
import * as D from './draw.js';

const { W, H, TAU, clamp, lerp, rand, withAlpha, mod } = D;

// Devre kartı izleri: çip çevresinden sağ yarıdaki düğümlere uzanan PCB yolları
function makeTraces() {
  const specs = [
    { pts: [[1010, 300], [1010, 230], [960, 190]], c: 0 },
    { pts: [[1010, 540], [1010, 600], [925, 610]], c: 1 },
    { pts: [[1060, 560], [1060, 650], [1030, 690]], c: 0 },
    { pts: [[1290, 560], [1290, 610], [1300, 640]], c: 1 },
    { pts: [[1310, 500], [1420, 500], [1470, 540], [1500, 560]], c: 0 },
    { pts: [[1290, 320], [1290, 262], [1350, 235]], c: 1 },
    { pts: [[1175, 310], [1175, 150], [1310, 120], [1370, 120]], c: 0 },
    { pts: [[1430, 150], [1470, 170], [1505, 185]], c: 1 },
    { pts: [[1010, 420], [900, 420], [860, 460], [700, 460]], c: 0 },
    { pts: [[1010, 480], [920, 520], [760, 520]], c: 1 },
  ];
  return specs.map((sp, i) => ({ ...sp, off: rand(i * 2.7 + 1) }));
}
const TRACES = makeTraces();

// Düğümler yalnızca metin sütununun (x ≤ ~760) sağında: başlık/paragrafı kapatmaz
const NODES = [
  { x: 960, y: 190, label: 'GPIO', sub: 'PA5 · BSRR', c: 0 },
  { x: 925, y: 610, label: 'NVIC', sub: 'öncelik', c: 1 },
  { x: 1030, y: 690, label: 'ADC', sub: 'DMA', c: 0 },
  { x: 1300, y: 640, label: 'CRC', sub: '0xCBF43926', c: 1 },
  { x: 1370, y: 120, label: 'UART', sub: '115200', c: 0 },
  { x: 1505, y: 185, label: 'CAN', sub: '500 kbit/s', c: 1 },
  { x: 1500, y: 560, label: 'RTOS', sub: 'FreeRTOS', c: 0 },
  { x: 1350, y: 235, label: 'SWD', sub: 'debug', c: 1 },
];

function polyPoint(pts, s) {
  const lens = [];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    lens.push(l); total += l;
  }
  let d = clamp(s, 0, 1) * total;
  for (let i = 0; i < lens.length; i++) {
    if (d <= lens[i]) {
      const f = d / lens[i];
      return [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)];
    }
    d -= lens[i];
  }
  return pts[pts.length - 1];
}

function drawChip(ctx, cx, cy, size, t, accent, accent2, reduced) {
  const s = size, half = s / 2;
  // Arka ışıma
  const halo = ctx.createRadialGradient(cx, cy, s * 0.1, cx, cy, s * 1.7);
  halo.addColorStop(0, withAlpha(accent, 0.22));
  halo.addColorStop(0.45, withAlpha(accent2, 0.08));
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(cx - s * 1.8, cy - s * 1.8, s * 3.6, s * 3.6);

  // Dış halkalar
  ctx.save();
  ctx.strokeStyle = withAlpha(accent2, 0.16);
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(cx, cy, s * (0.78 + i * 0.13), 0, TAU);
    ctx.setLineDash(i === 1 ? [3, 10] : []);
    ctx.stroke();
  }
  ctx.restore();

  // Pinler (4 taraf × 12)
  const pins = 12, pinLen = 30;
  const span = s * 0.78;
  for (const side of ['top', 'bottom', 'left', 'right']) {
    for (let i = 0; i < pins; i++) {
      const off = -span / 2 + (span / (pins - 1)) * i;
      let x0, y0, x1, y1;
      if (side === 'top') { x0 = cx + off; y0 = cy - half; x1 = x0; y1 = y0 - pinLen; }
      else if (side === 'bottom') { x0 = cx + off; y0 = cy + half; x1 = x0; y1 = y0 + pinLen; }
      else if (side === 'left') { x0 = cx - half; y0 = cy + off; x1 = x0 - pinLen; y1 = y0; }
      else { x0 = cx + half; y0 = cy + off; x1 = x0 + pinLen; y1 = y0; }
      const lit = Math.sin(t * 2.6 + i * 1.7 + side.length * 2.1) > 0.15;
      ctx.strokeStyle = lit ? withAlpha(accent, 0.9) : 'rgba(200,218,244,0.32)';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      if (!reduced && lit) {
        const p = mod(t * 0.7 + i * 0.13 + (side === 'left' ? 0.4 : 0), 1);
        D.glowDot(ctx, lerp(x1, x0, p), lerp(y1, y0, p), 2.8, accent2, 10, Math.sin(Math.PI * p) * 0.9);
      }
    }
  }

  // Gövde
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 46;
  ctx.shadowOffsetY = 18;
  D.roundRect(ctx, cx - half, cy - half, s, s, 26);
  ctx.fillStyle = '#0a1120';
  ctx.fill();
  ctx.restore();
  const bodyG = ctx.createLinearGradient(cx - half, cy - half, cx + half, cy + half);
  bodyG.addColorStop(0, 'rgba(255,125,156,0.14)');
  bodyG.addColorStop(0.5, 'rgba(9,15,28,0)');
  bodyG.addColorStop(1, 'rgba(255,179,71,0.12)');
  D.roundRect(ctx, cx - half, cy - half, s, s, 26);
  ctx.fillStyle = bodyG; ctx.fill();
  ctx.strokeStyle = withAlpha(accent, 0.8); ctx.lineWidth = 3; ctx.stroke();
  D.roundRect(ctx, cx - half + 12, cy - half + 12, s - 24, s - 24, 17);
  ctx.strokeStyle = withAlpha(accent, 0.22); ctx.lineWidth = 1.2; ctx.stroke();

  // Pin-1 noktası
  D.circle(ctx, cx - half + 34, cy - half + 32, 7, { fill: withAlpha(accent, 0.85) });

  // İç devre hatları
  ctx.save();
  ctx.strokeStyle = withAlpha(accent2, 0.22);
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 5; i++) {
    const yy = cy - s * 0.2 + i * s * 0.1;
    ctx.beginPath(); ctx.moveTo(cx - s * 0.34, yy); ctx.lineTo(cx - s * 0.16, yy); ctx.lineTo(cx - s * 0.11, yy + 10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + s * 0.34, yy); ctx.lineTo(cx + s * 0.16, yy); ctx.lineTo(cx + s * 0.11, yy - 10); ctx.stroke();
  }
  ctx.restore();

  // Çekirdek yazısı
  D.text(ctx, 'CORTEX-M4F', cx, cy - 18, { size: 12, family: 'mono', weight: 600, color: withAlpha(accent2, 0.95), align: 'center', ls: 2.4 });
  D.text(ctx, 'STM32', cx, cy + 34, { size: 62, family: 'display', weight: 700, color: '#f8faff', align: 'center', ls: -1.5, shadow: { color: 'rgba(0,0,0,0.5)', blur: 18, y: 6 } });
  D.text(ctx, 'F446RE · 180 MHz', cx, cy + 68, { size: 14, family: 'mono', weight: 600, color: withAlpha(accent, 0.9), align: 'center', ls: 1.2 });

  // Canlı tarama ışığı
  if (!reduced) {
    const sy = cy - half + mod(t * 0.32, 1) * s;
    const g = ctx.createLinearGradient(0, sy - 34, 0, sy + 34);
    g.addColorStop(0, withAlpha(accent, 0)); g.addColorStop(0.5, withAlpha(accent, 0.15)); g.addColorStop(1, withAlpha(accent, 0));
    ctx.save(); D.roundRect(ctx, cx - half, cy - half, s, s, 26); ctx.clip();
    ctx.fillStyle = g; ctx.fillRect(cx - half, sy - 34, s, 68);
    ctx.restore();
  }
}

function drawTraces(ctx, t, accent, accent2, reduced) {
  TRACES.forEach((tr, i) => {
    const col = tr.c === 0 ? accent : accent2;
    // Yol
    ctx.save();
    ctx.strokeStyle = withAlpha(col, 0.3);
    ctx.lineWidth = 2;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    tr.pts.forEach((p, k) => (k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.stroke();
    ctx.restore();
    // Akan veri noktaları
    if (!reduced) {
      for (let k = 0; k < 5; k++) {
        const s = mod(t * 0.2 + k / 5 + tr.off, 1);
        const [px, py] = polyPoint(tr.pts, s);
        const fade = Math.min(1, s * 8, (1 - s) * 8);
        D.glowDot(ctx, px, py, 3.4, col, 12, fade * 0.95);
      }
    }
    // Uç düğümü
    const end = tr.pts[tr.pts.length - 1];
    D.circle(ctx, end[0], end[1], 5, { fill: '#0a1120', stroke: withAlpha(col, 0.75), lw: 1.8 });
  });
}

function drawNodes(ctx, t, accent, accent2) {
  NODES.forEach((n, i) => {
    const col = n.c === 0 ? accent : accent2;
    const pulse = 0.5 + 0.5 * Math.sin(t * 1.8 + i * 1.4);
    ctx.save();
    ctx.shadowColor = withAlpha(col, 0.5); ctx.shadowBlur = 12 + pulse * 10;
    D.roundRect(ctx, n.x - 60, n.y - 30, 120, 60, 12);
    ctx.fillStyle = 'rgba(7,12,22,0.9)'; ctx.fill();
    ctx.strokeStyle = withAlpha(col, 0.4 + 0.3 * pulse); ctx.lineWidth = 1.6; ctx.stroke();
    ctx.restore();
    D.text(ctx, n.label, n.x, n.y - 3, { size: 14, family: 'mono', weight: 700, color: '#f5f8fd', align: 'center' });
    D.text(ctx, n.sub, n.x, n.y + 15, { size: 10.5, family: 'mono', weight: 500, color: withAlpha(col, 0.9), align: 'center' });
  });
}

function drawSignalRiver(ctx, t, accent, accent2, reduced) {
  const yBase = 856;
  const x0 = 70, x1 = W - 70, ww = x1 - x0;
  ctx.save();
  const lg = ctx.createLinearGradient(x0, 0, x1, 0);
  lg.addColorStop(0, 'rgba(255,255,255,0)');
  lg.addColorStop(0.1, withAlpha(accent, 0.45));
  lg.addColorStop(0.5, withAlpha(accent2, 0.7));
  lg.addColorStop(0.9, withAlpha(accent, 0.45));
  lg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.strokeStyle = lg; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(x0, yBase); ctx.lineTo(x1, yBase); ctx.stroke();
  ctx.restore();

  // Dalga biçimi: sinüs → PWM → dijital bit akışı (döngüsel)
  const cycle = mod(t / 20, 1);
  const morph = cycle < 0.5 ? 0 : cycle < 0.78 ? (cycle - 0.5) / 0.28 : 1 - (cycle - 0.78) / 0.22;
  for (let layer = 0; layer < 2; layer++) {
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i <= 360; i++) {
      const u = i / 360;
      const env = Math.pow(Math.sin(Math.PI * clamp(u)), 0.6) * clamp((u - 0.34) / 0.24, 0, 1);
      const ph = u * 14 - t * 0.7;
      const sine = Math.sin(TAU * ph);
      const pwm = Math.tanh(sine * 6) * 0.72;
      const bit = (Math.sin(TAU * (u * 9 - t * 0.25)) > 0 ? 1 : -1) * 0.55;
      const a = sine * (1 - morph) + pwm * morph;
      const v = lerp(a, bit, clamp((morph - 0.62) * 2.5)) * env;
      const yy = yBase - 8 - v * (layer === 0 ? 36 : 22);
      if (i === 0) ctx.moveTo(lerp(x0, x1, u), yy); else ctx.lineTo(lerp(x0, x1, u), yy);
    }
    const sg = ctx.createLinearGradient(x0, 0, x1, 0);
    sg.addColorStop(0, withAlpha(accent, 0)); sg.addColorStop(0.15, withAlpha(accent, layer ? 0.35 : 0.95));
    sg.addColorStop(0.5, withAlpha(accent2, layer ? 0.35 : 0.95)); sg.addColorStop(0.85, withAlpha(accent, layer ? 0.35 : 0.95)); sg.addColorStop(1, withAlpha(accent, 0));
    ctx.strokeStyle = sg; ctx.lineWidth = layer ? 1.4 : 2.8; ctx.lineJoin = 'round';
    if (!layer) { ctx.shadowColor = accent2; ctx.shadowBlur = 22; }
    ctx.stroke();
    ctx.restore();
  }
  // Akan ışık noktaları
  if (!reduced) {
    for (let i = 0; i < 7; i++) {
      const u = mod(i / 7 + t * 0.05, 1);
      const env = Math.pow(Math.sin(Math.PI * clamp(u)), 0.75) * clamp((u - 0.34) / 0.24, 0, 1);
      const ph = u * 14 - t * 0.7;
      const v = Math.sin(TAU * ph) * (1 - morph) + Math.tanh(Math.sin(TAU * ph) * 6) * 0.72 * morph;
      const px = lerp(x0, x1, u), py = yBase - 8 - v * env * 36;
      D.glowDot(ctx, px, py, 3.2, i % 2 ? accent : accent2, 14, 0.85 * Math.min(1, u * 9, (1 - u) * 9));
    }
  }
}

export function drawCover(canvas, t, opts = {}) {
  const { accent = '#ff7d9c', accent2 = '#ffb347', reduced = false } = opts;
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
  const g = ctx.createLinearGradient(0, 0, W * 0.4, H);
  g.addColorStop(0, '#0a0d1a');
  g.addColorStop(0.55, '#050912');
  g.addColorStop(1, '#04070d');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  let rg = ctx.createRadialGradient(W * 0.74, H * 0.46, 0, W * 0.74, H * 0.46, 700);
  rg.addColorStop(0, withAlpha(accent, 0.16)); rg.addColorStop(0.55, withAlpha(accent2, 0.05)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  rg = ctx.createRadialGradient(W * 0.05, H * 0.95, 0, W * 0.05, H * 0.95, 760);
  rg.addColorStop(0, withAlpha(accent2, 0.13)); rg.addColorStop(0.5, withAlpha(accent, 0.04)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);

  // PCB ızgarası
  ctx.save();
  ctx.strokeStyle = 'rgba(200,220,255,0.045)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.strokeStyle = withAlpha(accent2, 0.06);
  for (let y = 140; y < H; y += 240) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  // Via noktaları
  ctx.fillStyle = withAlpha(accent, 0.14);
  for (let y = 60; y < H; y += 160) for (let x = 100; x < W; x += 160) {
    ctx.beginPath(); ctx.arc(x + (y % 320 ? 40 : 0), y, 3, 0, TAU); ctx.fill();
  }
  ctx.restore();

  // Sol tarafta başlık için koyu okunabilirlik perdesi
  const lg = ctx.createLinearGradient(0, 0, W * 0.65, 0);
  lg.addColorStop(0, 'rgba(4,7,13,0.92)');
  lg.addColorStop(0.5, 'rgba(4,7,13,0.66)');
  lg.addColorStop(0.82, 'rgba(4,7,13,0.12)');
  lg.addColorStop(1, 'rgba(4,7,13,0)');
  ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);

  // İzler ve düğümler
  drawTraces(ctx, t, accent, accent2, reduced);
  drawNodes(ctx, t, accent, accent2);

  // Merkez çip
  drawChip(ctx, 1175, 430, 236, t, accent, accent2, reduced);

  // Sinyal nehri (alt)
  drawSignalRiver(ctx, t, accent, accent2, reduced);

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
