// ---------------------------------------------------------------------------
// cover.js — Kapak ekranı için canlı "telekom küresi + sinyal nehri" animasyonu
// ---------------------------------------------------------------------------
import * as D from './draw.js';

const { W, H, TAU, clamp, lerp, rand, withAlpha, mod } = D;

// Küre üzerindeki noktalar (birim küre)
const DOTS = (() => {
  const pts = [];
  const N = 520;
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const th = golden * i;
    pts.push({ x: Math.cos(th) * r, y, z: Math.sin(th) * r, h: rand(i * 3.7) });
  }
  return pts;
})();

// Yörünge uyduları
const SATS = [
  { tilt: -0.42, ecc: 0.32, speed: 0.55, off: 0.1, r: 1.42, color: 0 },
  { tilt: 0.55, ecc: 0.42, speed: -0.38, off: 2.2, r: 1.62, color: 1 },
  { tilt: 0.12, ecc: 0.18, speed: 0.28, off: 4.3, r: 1.28, color: 2 },
];

function drawGlobe(ctx, cx, cy, R, t, accent, accent2, reduced) {
  const ry = t * 0.16;
  const cosY = Math.cos(ry), sinY = Math.sin(ry);
  const tilt = -0.34, cosT = Math.cos(tilt), sinT = Math.sin(tilt);

  // Arka ışıma
  const halo = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R * 1.9);
  halo.addColorStop(0, withAlpha(accent2, 0.22));
  halo.addColorStop(0.4, withAlpha(accent, 0.08));
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(cx - R * 2.2, cy - R * 2.2, R * 4.4, R * 4.4);

  // Dış çemberler
  ctx.save();
  ctx.strokeStyle = withAlpha(accent2, 0.16);
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(cx, cy, R * (1.06 + i * 0.11), 0, TAU);
    ctx.setLineDash(i === 1 ? [3, 10] : []);
    ctx.stroke();
  }
  ctx.restore();

  // Küre noktaları (ön yüz)
  const proj = (p) => {
    // Y ekseni etrafında dönüş
    const x1 = p.x * cosY - p.z * sinY;
    const z1 = p.x * sinY + p.z * cosY;
    // X ekseni etrafında eğim
    const y2 = p.y * cosT - z1 * sinT;
    const z2 = p.y * sinT + z1 * cosT;
    return { x: x1, y: y2, z: z2 };
  };

  // İnce enlem/boylam çizgileri
  ctx.save();
  ctx.lineWidth = 1;
  for (let lat = -60; lat <= 60; lat += 30) {
    const la = (lat * Math.PI) / 180;
    const rr = Math.cos(la), yy = Math.sin(la);
    ctx.beginPath();
    let started = false;
    for (let a = 0; a <= 80; a++) {
      const th = (a / 80) * TAU;
      const q = proj({ x: Math.cos(th) * rr, y: yy, z: Math.sin(th) * rr });
      if (q.z > 0.02) {
        const sx = cx + q.x * R, sy = cy - q.y * R;
        if (!started) { ctx.moveTo(sx, sy); started = true; } else ctx.lineTo(sx, sy);
      } else { started = false; }
    }
    ctx.strokeStyle = withAlpha(accent2, 0.11);
    ctx.stroke();
  }
  ctx.restore();

  // Noktalar
  ctx.save();
  D.glowOn(ctx, withAlpha(accent2, 0.5), 8);
  for (const p of DOTS) {
    const q = proj(p);
    if (q.z < -0.12) continue;
    const depth = clamp((q.z + 0.25) / 1.25, 0, 1);
    const sx = cx + q.x * R, sy = cy - q.y * R;
    const tw = reduced ? 1 : 0.72 + 0.28 * Math.sin(t * 1.5 + p.h * 18);
    ctx.globalAlpha = (0.12 + depth * 0.62) * tw;
    ctx.fillStyle = p.h > 0.82 ? accent : (p.h > 0.45 ? accent2 : '#dfe9ff');
    ctx.beginPath();
    ctx.arc(sx, sy, 1.1 + depth * 1.9 + (p.h > 0.9 ? 0.8 : 0), 0, TAU);
    ctx.fill();
  }
  ctx.restore();

  // Bağlantı yayları (canlı rotalar)
  const arcs = [
    [{ x: -0.7, y: 0.45, z: 0.4 }, { x: 0.35, y: 0.2, z: 0.85 }],
    [{ x: 0.2, y: -0.5, z: 0.8 }, { x: 0.85, y: 0.25, z: 0.3 }],
    [{ x: -0.35, y: -0.15, z: 0.9 }, { x: 0.3, y: 0.72, z: 0.55 }],
  ];
  arcs.forEach(([a, b], idx) => {
    const pa = proj(a), pb = proj(b);
    if (pa.z < -0.05 || pb.z < -0.05) return;
    const ax = cx + pa.x * R, ay = cy - pa.y * R, bx = cx + pb.x * R, by = cy - pb.y * R;
    const mx = (ax + bx) / 2, my = (ay + by) / 2;
    const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy) || 1;
    const lift = len * 0.28;
    const qx = mx - (dy / len) * lift, qy = my + (dx / len) * lift;
    ctx.save();
    ctx.strokeStyle = withAlpha(accent, 0.5);
    ctx.lineWidth = 1.6;
    ctx.shadowColor = accent; ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.quadraticCurveTo(qx, qy, bx, by);
    ctx.stroke();
    ctx.restore();
    // Yay üzerinde hareket eden sinyal
    if (!reduced) {
      const s = mod(t * 0.42 + idx * 0.31, 1);
      const m = 1 - s;
      const px = m * m * ax + 2 * m * s * qx + s * s * bx;
      const py = m * m * ay + 2 * m * s * qy + s * s * by;
      D.glowDot(ctx, px, py, 3.8, accent, 16, Math.min(1, s * 7, (1 - s) * 7));
    }
  });

  // Yörünge halkaları + uydular
  SATS.forEach((s, i) => {
    const rr = R * s.r;
    const rot = t * 0.05 + i * 0.9;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(s.tilt * 0.4);
    ctx.strokeStyle = withAlpha(i === 0 ? accent : accent2, 0.2);
    ctx.lineWidth = 1.2;
    ctx.setLineDash([2, 8]);
    ctx.beginPath();
    ctx.ellipse(0, 0, rr, rr * s.ecc, 0, 0, TAU);
    ctx.stroke();
    ctx.restore();

    const ang = t * s.speed + s.off;
    const ex = rr * Math.cos(ang), ey = rr * s.ecc * Math.sin(ang);
    const rotT = s.tilt * 0.4;
    const sx = cx + ex * Math.cos(rotT) - ey * Math.sin(rotT);
    const sy = cy + ex * Math.sin(rotT) + ey * Math.cos(rotT);
    const col = s.color === 0 ? accent : s.color === 1 ? accent2 : '#ffffff';
    // Uydu izi
    D.circle(ctx, sx, sy, 10, { fill: withAlpha(col, 0.14), stroke: withAlpha(col, 0.45), lw: 1.2 });
    D.glowDot(ctx, sx, sy, 4, col, 18, 1);
    // İnce bağlantı çizgisi (hafif)
    ctx.save();
    ctx.strokeStyle = withAlpha(col, 0.16);
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 7]);
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(cx + Math.sin(ang * 0.5) * 12, cy + Math.cos(ang * 0.3) * 10); ctx.stroke();
    ctx.restore();
  });

  // Ekvator çizgisi (parlak ön yay)
  ctx.save();
  ctx.strokeStyle = withAlpha(accent2, 0.55);
  ctx.lineWidth = 2;
  ctx.shadowColor = accent2; ctx.shadowBlur = 18;
  ctx.beginPath();
  ctx.ellipse(cx, cy, R * 1.0, R * 0.22, -0.1, 0.1, Math.PI - 0.1);
  ctx.stroke();
  ctx.restore();
}

function drawSignalRiver(ctx, t, accent, accent2, reduced) {
  const yBase = 742;
  const x0 = 70, x1 = W - 70, ww = x1 - x0;
  ctx.save();
  // Hat
  const lg = ctx.createLinearGradient(x0, 0, x1, 0);
  lg.addColorStop(0, 'rgba(255,255,255,0)');
  lg.addColorStop(0.08, withAlpha(accent, 0.4));
  lg.addColorStop(0.5, withAlpha(accent2, 0.7));
  lg.addColorStop(0.92, withAlpha(accent, 0.4));
  lg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.strokeStyle = lg; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(x0, yBase); ctx.lineTo(x1, yBase); ctx.stroke();

  // Morph: sinüzoid → kuantize → darbe
  const cycle = mod(t / 22, 1);
  const morph = cycle < 0.55 ? 0 : cycle < 0.78 ? (cycle - 0.55) / 0.23 : 1 - (cycle - 0.78) / 0.22;
  const sig = (u, tt) => {
    const ph = u * 9 - tt * 0.55;
    const s = Math.sin(TAU * ph);
    const q = Math.round(s * 2.5) / 2.5;
    const square = Math.tanh(s * 6);
    const mixed = lerp(s, q, clamp(morph * 2)) * lerp(1, 0.55, clamp(morph * 1.4)) + square * 0.45 * clamp((morph - 0.5) * 2);
    return mixed;
  };
  for (let layer = 0; layer < 3; layer++) {
    const alpha = layer === 0 ? 0.95 : layer === 1 ? 0.24 : 0.12;
    const amp = layer === 0 ? 58 : layer === 1 ? 86 : 112;
    const lw = layer === 0 ? 2.8 : 1.4;
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i <= 320; i++) {
      const u = i / 320;
      const env = Math.sin(Math.PI * clamp(u)) ** 0.65; // kenarlara doğru sönüm
      const y = yBase - 6 + amp * env * sig(u, t) * (layer === 0 ? 1 : 0.75);
      if (i === 0) ctx.moveTo(lerp(x0, x1, u), y); else ctx.lineTo(lerp(x0, x1, u), y);
    }
    const strokeG = ctx.createLinearGradient(x0, 0, x1, 0);
    strokeG.addColorStop(0, withAlpha(accent, 0));
    strokeG.addColorStop(0.15, withAlpha(accent, alpha));
    strokeG.addColorStop(0.5, withAlpha(accent2, alpha));
    strokeG.addColorStop(0.85, withAlpha(accent, alpha));
    strokeG.addColorStop(1, withAlpha(accent, 0));
    ctx.strokeStyle = strokeG;
    ctx.globalAlpha = 1;
    ctx.lineWidth = lw;
    if (layer === 0) { ctx.shadowColor = accent2; ctx.shadowBlur = 22; }
    ctx.stroke();
    ctx.restore();
  }
  // Sinyal üzerinde parlayan veri noktaları (hat boyunca akan ışıklar)
  if (!reduced) {
    for (let i = 0; i < 7; i++) {
      const u = mod(i / 7 + t * 0.045, 1);
      const env = Math.sin(Math.PI * clamp(u)) ** 0.8;
      const px = lerp(x0, x1, u), py = yBase - 6 + 58 * env * sig(u, t);
      D.glowDot(ctx, px, py, 3.2, i % 2 ? accent : accent2, 16, 0.85 * Math.min(1, u * 9, (1 - u) * 9));
    }
  }
  ctx.restore();
}

export function drawCover(canvas, t, opts = {}) {
  const { accent = '#f5b74f', accent2 = '#58d6e8', reduced = false } = opts;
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
  g.addColorStop(0, '#070c18');
  g.addColorStop(0.55, '#050912');
  g.addColorStop(1, '#04070d');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  let rg = ctx.createRadialGradient(W * 0.74, H * 0.46, 0, W * 0.74, H * 0.46, 700);
  rg.addColorStop(0, withAlpha(accent2, 0.14)); rg.addColorStop(0.55, withAlpha(accent2, 0.035)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  rg = ctx.createRadialGradient(W * 0.05, H * 0.95, 0, W * 0.05, H * 0.95, 760);
  rg.addColorStop(0, withAlpha(accent, 0.15)); rg.addColorStop(0.5, withAlpha(accent, 0.04)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);

  // Izgara
  ctx.save();
  ctx.strokeStyle = 'rgba(200,220,255,0.045)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  // Yatay vurgu çizgileri
  ctx.strokeStyle = withAlpha(accent2, 0.07);
  for (let y = 140; y < H; y += 240) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.restore();

  // Sol tarafta başlık için koyu okunabilirlik perdesi
  const lg = ctx.createLinearGradient(0, 0, W * 0.62, 0);
  lg.addColorStop(0, 'rgba(4,7,13,0.86)');
  lg.addColorStop(0.55, 'rgba(4,7,13,0.42)');
  lg.addColorStop(1, 'rgba(4,7,13,0)');
  ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);

  // Küre
  drawGlobe(ctx, 1175, 438, 248, t, accent, accent2, reduced);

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
