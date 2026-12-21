// ---------------------------------------------------------------------------
// cover.js — Kapak ekranı için canlı "Dünya + yörünge uyduları + rota izi"
// animasyonu (Sıfırdan Navigasyona)
// ---------------------------------------------------------------------------
import * as D from './draw.js';

const { W, H, TAU, clamp, lerp, rand, withAlpha, mod } = D;

// Dünya üzerindeki kara benzeri benekler (birim küre, deterministik)
const LAND_DOTS = (() => {
  const pts = [];
  const N = 920;
  const golden = Math.PI * (3 - Math.sqrt(5));
  const landNoise = (x, y, z) => {
    const a = Math.sin(x * 2.3 + 0.7) * Math.cos(y * 2.1 - 0.4) + Math.sin(z * 2.8 + 1.2) * 0.6;
    const b = Math.sin((x + y) * 4.1 + 0.3) * 0.35 + Math.cos((z - x) * 3.7) * 0.25;
    const c = Math.sin(x * 7.3 - z * 6.1) * 0.14;
    return a + b + c;
  };
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const th = golden * i;
    const x = Math.cos(th) * r, z = Math.sin(th) * r;
    const land = landNoise(x, y, z);
    if (land > 0.12) {
      pts.push({ x, y, z, h: rand(i * 2.17 + 1), big: land > 0.65 });
    }
  }
  return pts;
})();

// Yörünge uyduları
const SATS = [
  { tilt: -0.38, ecc: 0.34, speed: 0.5, off: 0.3, r: 1.42, col: 0 },
  { tilt: 0.5, ecc: 0.4, speed: -0.35, off: 2.4, r: 1.62, col: 1 },
  { tilt: 0.1, ecc: 0.2, speed: 0.27, off: 4.4, r: 1.28, col: 2 },
];

const STARFIELD = (() => {
  const stars = [];
  for (let i = 0; i < 90; i++) stars.push({ x: rand(31 + i * 1.7) * W, y: rand(47 + i * 2.3) * H * 0.8, r: 0.6 + rand(67 + i * 3.1) * 1.2, ph: rand(89 + i * 4.1) * TAU });
  return stars;
})();

function drawGlobe(ctx, cx, cy, R, t, accent, accent2, reduced) {
  const ry = t * 0.13;
  const cosY = Math.cos(ry), sinY = Math.sin(ry);
  const tilt = -0.33, cosT = Math.cos(tilt), sinT = Math.sin(tilt);
  const proj = (p) => {
    const x1 = p.x * cosY - p.z * sinY;
    const z1 = p.x * sinY + p.z * cosY;
    const y2 = p.y * cosT - z1 * sinT;
    const z2 = p.y * sinT + z1 * cosT;
    return { x: x1, y: y2, z: z2 };
  };

  // Arka ışıma
  const halo = ctx.createRadialGradient(cx, cy, R * 0.08, cx, cy, R * 2.0);
  halo.addColorStop(0, withAlpha(accent2, 0.2));
  halo.addColorStop(0.42, withAlpha(accent, 0.09));
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(cx - R * 2.2, cy - R * 2.2, R * 4.4, R * 4.4);

  // Pusula gülü halkası (yavaş döner)
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(t * 0.03);
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * TAU;
    const major = i % 6 === 0;
    const r1 = R * 1.2;
    const r2 = R * (major ? 1.29 : 1.245);
    ctx.strokeStyle = withAlpha(major ? accent : accent2, major ? 0.42 : 0.2);
    ctx.lineWidth = major ? 1.7 : 1;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
    ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
    ctx.stroke();
  }
  for (const deg of [0, 90, 180, 270]) {
    const a = (deg / 360) * TAU - Math.PI / 2;
    const lx = Math.cos(a) * R * 1.36, ly = Math.sin(a) * R * 1.36;
    D.text(ctx, ['N', 'E', 'S', 'W'][deg / 90], lx, ly, { size: 14, family: 'mono', weight: 600, color: withAlpha('#e8eefb', 0.66), align: 'center', baseline: 'middle' });
  }
  // pusula iğnesi
  const needleA = -0.9 + Math.sin(t * 0.23) * 0.06;
  ctx.save();
  ctx.rotate(needleA);
  ctx.beginPath();
  ctx.moveTo(R * 1.17, 0);
  ctx.lineTo(R * 1.03, -8);
  ctx.lineTo(R * 1.06, 0);
  ctx.lineTo(R * 1.03, 8);
  ctx.closePath();
  ctx.fillStyle = withAlpha(accent, 0.9);
  ctx.shadowColor = accent; ctx.shadowBlur = 14;
  ctx.fill();
  ctx.restore();
  ctx.restore();

  // Dış teknik halkalar
  ctx.save();
  ctx.strokeStyle = withAlpha(accent2, 0.14);
  ctx.lineWidth = 1.1;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(cx, cy, R * (1.05 + i * 0.09), 0, TAU);
    ctx.setLineDash(i === 1 ? [3, 10] : []);
    ctx.stroke();
  }
  ctx.restore();

  // Dünya atmosferi ve disk
  const disc = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.1, cx, cy, R);
  disc.addColorStop(0, 'rgba(28,48,86,0.42)');
  disc.addColorStop(0.62, 'rgba(10,20,40,0.5)');
  disc.addColorStop(1, 'rgba(5,10,22,0.72)');
  ctx.fillStyle = disc;
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fill();
  ctx.strokeStyle = withAlpha(accent2, 0.3);
  ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.stroke();

  // Enlem / boylam çizgileri
  ctx.save();
  ctx.lineWidth = 1;
  for (let lat = -60; lat <= 60; lat += 30) {
    const la = (lat * Math.PI) / 180;
    const rr = Math.cos(la), yy = Math.sin(la);
    ctx.beginPath();
    let started = false;
    for (let a = 0; a <= 88; a++) {
      const th = (a / 88) * TAU;
      const q = proj({ x: Math.cos(th) * rr, y: yy, z: Math.sin(th) * rr });
      if (q.z > 0.02) {
        const sx = cx + q.x * R, sy = cy - q.y * R;
        if (!started) { ctx.moveTo(sx, sy); started = true; } else ctx.lineTo(sx, sy);
      } else started = false;
    }
    ctx.strokeStyle = withAlpha(accent2, 0.13);
    ctx.stroke();
  }
  for (let lon = 0; lon < 180; lon += 30) {
    const lo = (lon * Math.PI) / 180;
    ctx.beginPath();
    let started = false;
    for (let a = 0; a <= 88; a++) {
      const th = (a / 88) * TAU;
      const q = proj({ x: Math.cos(th) * Math.cos(lo), y: Math.sin(th), z: Math.cos(th) * Math.sin(lo) });
      if (q.z > 0.02) {
        const sx = cx + q.x * R, sy = cy - q.y * R;
        if (!started) { ctx.moveTo(sx, sy); started = true; } else ctx.lineTo(sx, sy);
      } else started = false;
    }
    ctx.strokeStyle = withAlpha(accent, 0.11);
    ctx.stroke();
  }
  ctx.restore();

  // Kara benekleri
  ctx.save();
  for (const p of LAND_DOTS) {
    const q = proj(p);
    if (q.z < -0.05) continue;
    const depth = clamp((q.z + 0.15) / 1.15, 0, 1);
    const sx = cx + q.x * R, sy = cy - q.y * R;
    const tw = reduced ? 1 : 0.78 + 0.22 * Math.sin(t * 1.4 + p.h * 16);
    ctx.globalAlpha = (0.18 + depth * 0.68) * tw;
    ctx.fillStyle = p.big ? (p.h > 0.5 ? accent : accent2) : (p.h > 0.6 ? '#dbe8ff' : accent2);
    ctx.beginPath();
    ctx.arc(sx, sy, (p.big ? 1.5 : 1.05) + depth * 1.2, 0, TAU);
    ctx.fill();
  }
  ctx.restore();

  // Kutuplar / ufuk parlaması
  ctx.save();
  ctx.strokeStyle = withAlpha(accent2, 0.5);
  ctx.lineWidth = 1.8;
  ctx.shadowColor = accent2; ctx.shadowBlur = 14;
  ctx.beginPath();
  ctx.ellipse(cx, cy, R * 1.0, R * 0.2, -0.08, 0.12, Math.PI - 0.12);
  ctx.stroke();
  ctx.restore();

  // Yörüngeler + uydular + sinyal huzmeleri
  const target = { x: cx - R * 0.12, y: cy - R * 0.1 };
  SATS.forEach((s, i) => {
    const rr = R * s.r;
    const rot = s.tilt * 0.42;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.strokeStyle = withAlpha(i === 0 ? accent : accent2, 0.22);
    ctx.lineWidth = 1.15;
    ctx.setLineDash([2, 8]);
    ctx.beginPath();
    ctx.ellipse(0, 0, rr, rr * s.ecc, 0, 0, TAU);
    ctx.stroke();
    ctx.restore();

    const ang = t * s.speed + s.off;
    const ex = rr * Math.cos(ang), ey = rr * s.ecc * Math.sin(ang);
    const sx = cx + ex * Math.cos(rot) - ey * Math.sin(rot);
    const sy = cy + ex * Math.sin(rot) + ey * Math.cos(rot);
    const col = s.col === 0 ? accent : s.col === 1 ? accent2 : '#ffffff';
    // Uydudan hedefe kesik huzme + akan darbe
    ctx.save();
    const lg = ctx.createLinearGradient(sx, sy, target.x, target.y);
    lg.addColorStop(0, withAlpha(col, 0.55));
    lg.addColorStop(1, withAlpha(col, 0.08));
    ctx.strokeStyle = lg;
    ctx.lineWidth = 1.3;
    ctx.setLineDash([4, 7]);
    ctx.lineDashOffset = reduced ? 0 : -t * 26;
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(target.x, target.y); ctx.stroke();
    ctx.restore();
    if (!reduced) {
      const u = mod(t * 0.42 + i * 0.31, 1);
      const pop = 0.7 + 0.3 * Math.sin(t * 4 + i);
      D.glowDot(ctx, lerp(sx, target.x, u), lerp(sy, target.y, u), 3.4 * pop, col, 14, Math.min(1, u * 8, (1 - u) * 8));
    }
    // Uydu gövdesi
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(rot * 0.4 + 0.3);
    D.glowDot(ctx, 0, 0, 3.8, col, 18, 1);
    ctx.fillStyle = withAlpha(col, 0.82);
    ctx.fillRect(-11, -2.2, 7, 4.4);
    ctx.fillRect(4, -2.2, 7, 4.4);
    ctx.restore();
  });

  // Yer işaretçisi: konum + kovaryans elipsleri + darbe
  ctx.save();
  for (let k = 0; k < 3; k++) {
    const phase = mod(t * 0.4 + k / 3, 1);
    const rx = 16 + phase * 46;
    const ry2 = (16 + phase * 46) * 0.72;
    ctx.strokeStyle = withAlpha(accent, (1 - phase) * 0.55);
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(target.x, target.y, rx, ry2, -0.35, 0, TAU); ctx.stroke();
  }
  // sabit kovaryans elipsi (nefes alır)
  const breath = 1 + 0.08 * Math.sin(t * 1.3);
  ctx.strokeStyle = withAlpha(accent2, 0.75);
  ctx.fillStyle = withAlpha(accent2, 0.1);
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.ellipse(target.x, target.y, 30 * breath, 20 * breath, -0.35, 0, TAU); ctx.fill(); ctx.stroke();
  D.glowDot(ctx, target.x, target.y, 5.2, '#ffffff', 18, 1);
  ctx.restore();
  D.tag(ctx, target.x + 42, target.y + 58, 'KONUM KESTİRİMİ', {
    color: '#f4f9ff', bg: 'rgba(7,12,22,0.82)', border: withAlpha(accent2, 0.45), size: 10.2, weight: 600, ls: 0.6, upper: true, padX: 8, padY: 4.5, r: 6,
  });
  // elips lejantı
  ctx.save();
  ctx.strokeStyle = withAlpha(accent, 0.45);
  ctx.lineWidth = 1.2;
  ctx.setLineDash([4, 4]);
  ctx.beginPath(); ctx.moveTo(target.x + 72, target.y - 18); ctx.lineTo(target.x + 120, target.y - 42); ctx.stroke();
  ctx.restore();
  D.text(ctx, '1σ / 2σ kovaryans', target.x + 124, target.y - 39, { size: 10.5, family: 'mono', weight: 600, color: withAlpha(accent, 0.9) });

  // Dünya çevresinde dönen iz noktaları (yörünge izi)
  if (!reduced) {
    for (let i = 0; i < 16; i++) {
      const a = t * 0.35 + i * 0.14;
      const rr = R * 1.22;
      const px = cx + Math.cos(a) * rr, py = cy + Math.sin(a) * rr * 0.42;
      if (Math.cos(a) < -0.5) continue;
      D.circle(ctx, px, py, 2.1, { fill: withAlpha(i % 2 ? accent : accent2, 0.55) });
    }
  }
}

function drawRouteRibbon(ctx, t, accent, accent2, reduced) {
  const x0 = 846, x1 = 1544, yBase = 782;
  const pts = [];
  const N = 44;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const x = lerp(x0, x1, u);
    const y = yBase + Math.sin(u * 9.5 + t * 0.35) * 16 * Math.sin(Math.PI * u) - 12 * Math.sin(u * Math.PI);
    pts.push([x, y]);
  }
  // rota çizgisi
  ctx.save();
  const lg = ctx.createLinearGradient(x0, 0, x1, 0);
  lg.addColorStop(0, withAlpha(accent, 0));
  lg.addColorStop(0.12, withAlpha(accent, 0.65));
  lg.addColorStop(0.55, withAlpha(accent2, 0.75));
  lg.addColorStop(0.92, withAlpha(accent, 0.5));
  lg.addColorStop(1, withAlpha(accent, 0));
  ctx.strokeStyle = lg;
  ctx.lineWidth = 2.2;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
  ctx.stroke();
  // soluk ikinci iz
  ctx.strokeStyle = withAlpha(accent2, 0.16);
  ctx.lineWidth = 5;
  ctx.setLineDash([2, 12]);
  ctx.lineDashOffset = reduced ? 0 : -t * 18;
  ctx.stroke();
  ctx.restore();
  // ara noktalar
  [0.14, 0.32, 0.5, 0.68, 0.86].forEach((u, i) => {
    const idx = Math.round(u * N);
    const [px, py] = pts[idx];
    D.circle(ctx, px, py, 5, { fill: 'rgba(7,12,22,0.9)', stroke: withAlpha(i % 2 ? accent2 : accent, 0.75), lw: 1.6 });
    D.circle(ctx, px, py, 1.6, { fill: withAlpha(i % 2 ? accent2 : accent, 0.95) });
  });
  // hareket eden araç noktası + kovaryans elipsi
  const s = mod(t * 0.055, 1);
  const idxF = s * N;
  const i0 = Math.floor(idxF), f = idxF - i0;
  const p0 = pts[Math.min(N, i0)], p1 = pts[Math.min(N, i0 + 1)];
  const vx = lerp(p0[0], p1[0], f), vy = lerp(p0[1], p1[1], f);
  const fade = Math.min(1, s * 8, (1 - s) * 8);
  ctx.save();
  ctx.globalAlpha = fade;
  // kuyruk
  for (let k = 1; k <= 12; k++) {
    const ss = mod(s - k * 0.012, 1);
    const fi = ss * N, ii = Math.floor(fi), ff = fi - ii;
    const a0 = pts[Math.min(N, ii)], a1 = pts[Math.min(N, ii + 1)];
    D.circle(ctx, lerp(a0[0], a1[0], ff), lerp(a0[1], a1[1], ff), 3.2 - k * 0.18, { fill: withAlpha(accent, 0.5 * (1 - k / 13)) });
  }
  ctx.strokeStyle = withAlpha(accent2, 0.8);
  ctx.fillStyle = withAlpha(accent2, 0.09);
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.ellipse(vx, vy, 22, 13, -0.25, 0, TAU); ctx.fill(); ctx.stroke();
  D.glowDot(ctx, vx, vy, 4.4, accent, 16, 1);
  ctx.restore();
  // etiketler
  D.text(ctx, 'ROTA · HIZ · TUTUM', x0 + 8, yBase - 42, { size: 10.5, family: 'mono', weight: 600, color: withAlpha('#dfe9fb', 0.5), ls: 1.2 });
  D.text(ctx, 'NED', x1 - 8, yBase - 42, { size: 10.5, family: 'mono', weight: 600, color: withAlpha(accent2, 0.8), align: 'right', ls: 1.2 });
}

export function drawCover(canvas, t, opts = {}) {
  const { accent = '#c084fc', accent2 = '#5ad7e8', reduced = false } = opts;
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
  g.addColorStop(0, '#080c19');
  g.addColorStop(0.55, '#050912');
  g.addColorStop(1, '#04070d');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  let rg = ctx.createRadialGradient(W * 0.74, H * 0.47, 0, W * 0.74, H * 0.47, 720);
  rg.addColorStop(0, withAlpha(accent2, 0.14)); rg.addColorStop(0.55, withAlpha(accent2, 0.035)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  rg = ctx.createRadialGradient(W * 0.05, H * 0.95, 0, W * 0.05, H * 0.95, 780);
  rg.addColorStop(0, withAlpha(accent, 0.16)); rg.addColorStop(0.5, withAlpha(accent, 0.04)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);

  // Izgara
  ctx.save();
  ctx.strokeStyle = 'rgba(200,220,255,0.045)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.strokeStyle = withAlpha(accent2, 0.065);
  for (let y = 140; y < H; y += 240) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.restore();

  // Yıldızlar
  ctx.save();
  for (const s of STARFIELD) {
    const tw = reduced ? 1 : 0.55 + 0.45 * Math.sin(t * 1.1 + s.ph);
    ctx.globalAlpha = 0.28 * tw;
    ctx.fillStyle = '#dbe8ff';
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, TAU); ctx.fill();
  }
  ctx.restore();

  // Sol tarafta başlık için koyu okunabilirlik perdesi
  const lg = ctx.createLinearGradient(0, 0, W * 0.62, 0);
  lg.addColorStop(0, 'rgba(4,7,13,0.9)');
  lg.addColorStop(0.55, 'rgba(4,7,13,0.46)');
  lg.addColorStop(1, 'rgba(4,7,13,0)');
  ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);

  // Dünya + uydular
  drawGlobe(ctx, 1170, 430, 236, t, accent, accent2, reduced);

  // Rota şeridi
  drawRouteRibbon(ctx, t, accent, accent2, reduced);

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
