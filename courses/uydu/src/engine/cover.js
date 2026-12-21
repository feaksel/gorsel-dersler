// ---------------------------------------------------------------------------
// cover.js — Kapak ekranı için canlı "yörünge sahnesi": gerçek ölçekli Dünya,
// alçak yörünge halkası, uydular, yer istasyonu ve Doppler geçiş eğrisi.
// ---------------------------------------------------------------------------
import * as D from './draw.js';
import { drawEarth, drawSat, drawDish } from './orbit.js';

const { W, H, TAU, clamp, lerp, rand, withAlpha, mod } = D;

const STARS = (() => {
  const arr = [];
  for (let i = 0; i < 170; i++) {
    arr.push({
      x: rand(i * 2.13 + 1) * W,
      y: rand(i * 5.71 + 3) * H,
      r: 0.6 + rand(i * 3.3) * 1.5,
      ph: rand(i * 7.7) * TAU,
      sp: 0.4 + rand(i * 9.1) * 1.6,
      c: i % 4,
    });
  }
  return arr;
})();

const LEO_SATS = [
  { a: 0.35, speed: 0.52, r: 1.085, col: 0 },
  { a: 2.15, speed: 0.46, r: 1.07, col: 1 },
  { a: 4.05, speed: 0.58, r: 1.1, col: 2 },
  { a: 5.25, speed: 0.5, r: 1.075, col: 0 },
];

function drawStars(ctx, t, reduced) {
  ctx.save();
  for (const s of STARS) {
    const tw = reduced ? 0.8 : 0.55 + 0.45 * Math.sin(t * s.sp + s.ph);
    const col = s.c === 0 ? '#cfe0ff' : s.c === 1 ? '#9fe8f5' : s.c === 2 ? '#ffffff' : '#b9c8ff';
    ctx.globalAlpha = 0.22 + 0.55 * tw;
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

function drawOrbitArc(ctx, cx, cy, r, tilt, a0, a1, color, lw = 1.4, alpha = 0.35, dash = null) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(tilt);
  ctx.strokeStyle = withAlpha(color, alpha);
  ctx.lineWidth = lw;
  if (dash) ctx.setLineDash(dash);
  ctx.beginPath();
  ctx.ellipse(0, 0, r, r * 0.52, 0, a0, a1);
  ctx.stroke();
  ctx.restore();
}

function drawPassStrip(ctx, t, accent, accent2, reduced) {
  const x0 = 74, x1 = W - 74, y = 850, w = x1 - x0;
  // Eğri: Doppler S profili (üstte) ve yer istasyonu sinyal noktaları
  ctx.save();
  const lg = ctx.createLinearGradient(x0, 0, x1, 0);
  lg.addColorStop(0, 'rgba(255,255,255,0)');
  lg.addColorStop(0.1, withAlpha(accent, 0.45));
  lg.addColorStop(0.5, withAlpha(accent2, 0.7));
  lg.addColorStop(0.9, withAlpha(accent, 0.45));
  lg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.strokeStyle = lg; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();

  // Zaman işaretleri
  for (let i = 0; i <= 8; i++) {
    const x = x0 + (w * i) / 8;
    D.line(ctx, x, y - 5, x, y + 5, { color: 'rgba(255,255,255,0.18)', lw: 1 });
  }
  D.text(ctx, 'AOS', x0 + 4, y + 18, { size: 9.5, family: 'mono', color: withAlpha(accent2, 0.6), ls: 1.2 });
  D.text(ctx, 'TCA', x0 + w / 2, y + 18, { size: 9.5, family: 'mono', color: 'rgba(220,232,248,0.5)', align: 'center', ls: 1.2 });
  D.text(ctx, 'LOS', x1 - 4, y + 18, { size: 9.5, family: 'mono', color: withAlpha(accent, 0.6), align: 'right', ls: 1.2 });

  // S profili (Doppler ölçekli eğri)
  ctx.beginPath();
  for (let i = 0; i <= 220; i++) {
    const u = i / 220;
    const s = (u - 0.5) * 2;
    const v = -s / Math.sqrt(0.16 + s * s * 1.2); // yaklaşırken +, uzaklaşırken −
    const env = Math.sin(Math.PI * clamp(u)) ** 0.55;
    const yy = y - v * 30 * env * (0.7 + 0.3 * env);
    const xx = lerp(x0, x1, u);
    if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  const sg = ctx.createLinearGradient(x0, 0, x1, 0);
  sg.addColorStop(0, withAlpha(accent, 0.1));
  sg.addColorStop(0.25, withAlpha(accent, 0.8));
  sg.addColorStop(0.5, withAlpha(accent2, 0.9));
  sg.addColorStop(0.75, withAlpha(accent, 0.8));
  sg.addColorStop(1, withAlpha(accent, 0.1));
  ctx.strokeStyle = sg; ctx.lineWidth = 2.2; ctx.shadowColor = accent2; ctx.shadowBlur = 14;
  ctx.stroke();
  ctx.shadowBlur = 0;

  // Geçişte ilerleyen uydu noktası
  const u = reduced ? 0.5 : mod(t * 0.045 + 0.12, 1);
  const s = (u - 0.5) * 2;
  const v = -s / Math.sqrt(0.16 + s * s * 1.2);
  const env = Math.sin(Math.PI * clamp(u)) ** 0.55;
  const px = lerp(x0, x1, u), py = y - v * 30 * env * (0.7 + 0.3 * env);
  // İz
  for (let k = 1; k <= 5; k++) {
    const uu = clamp(u - k * 0.012, 0, 1);
    const ss = (uu - 0.5) * 2;
    const vv = -ss / Math.sqrt(0.16 + ss * ss * 1.2);
    const ee = Math.sin(Math.PI * clamp(uu)) ** 0.55;
    D.circle(ctx, lerp(x0, x1, uu), y - vv * 30 * ee * (0.7 + 0.3 * ee), 4.2 - k * 0.6, { fill: accent2, alpha: 0.28 * (1 - k / 6) });
  }
  D.glowDot(ctx, px, py, 5, accent2, 18, 1);
  ctx.restore();
}

function drawMiniHud(ctx, t, accent, accent2, reduced) {
  const cards = [
    { l: 'YÖRÜNGE', v: 'LEO · 550 km', s: 'v = 7,59 km/s · T = 95,5 dk', x: 1088, y: 92, w: 244 },
    { l: 'GEÇİŞ', v: 'maks el 48°', s: 'AOS 00:00 · LOS 09:42', x: 1338, y: 168, w: 222 },
    { l: 'LİNK BÜTÇESİ', v: 'C/N₀ 75,7 dB-Hz', s: 'EIRP 10 dBW · G/T 8 dB/K', x: 1088, y: 640, w: 266 },
  ];
  cards.forEach((c, i) => {
    const pulse = reduced ? 0.7 : 0.55 + 0.45 * Math.sin(t * 1.4 + i * 1.9);
    D.panel(ctx, c.x, c.y, c.w, 62, { fill: 'rgba(7,12,24,0.72)', stroke: withAlpha(i === 2 ? accent : accent2, 0.22 + 0.2 * pulse), r: 14 });
    D.text(ctx, c.l, c.x + 14, c.y + 19, { size: 8.8, family: 'mono', weight: 600, color: withAlpha(i === 2 ? accent : accent2, 0.9), ls: 1.3 });
    D.text(ctx, c.v, c.x + 14, c.y + 37, { size: 15, family: 'display', weight: 600, color: '#f4f8fd' });
    D.text(ctx, c.s, c.x + 14, c.y + 52, { size: 9.4, family: 'mono', color: 'rgba(208,224,246,0.56)' });
    D.circle(ctx, c.x + c.w - 16, c.y + 16, 3.2, { fill: i === 2 ? accent : accent2, alpha: 0.5 + 0.4 * pulse });
  });
}

export function drawCover(canvas, t, opts = {}) {
  const { accent = '#6c8cff', accent2 = '#5ad7e8', reduced = false } = opts;
  const ctx = canvas.getContext('2d');
  const cw = canvas.clientWidth || 1440, ch = canvas.clientHeight || 900;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
    canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const scale = Math.max(cw / W, ch / H);
  const ox = (cw - W * scale) / 2, oy = (ch - H * scale) / 2;
  ctx.fillStyle = '#04070e'; ctx.fillRect(0, 0, cw, ch);
  ctx.save();
  ctx.translate(ox, oy); ctx.scale(scale, scale);

  // Arka plan gradyanı
  const g = ctx.createLinearGradient(0, 0, W * 0.5, H);
  g.addColorStop(0, '#080e1e');
  g.addColorStop(0.5, '#050a16');
  g.addColorStop(1, '#03060d');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  // Nebula ışımaları
  let rg = ctx.createRadialGradient(W * 0.72, H * 0.48, 0, W * 0.72, H * 0.48, 660);
  rg.addColorStop(0, withAlpha(accent2, 0.16));
  rg.addColorStop(0.5, withAlpha(accent, 0.06));
  rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  rg = ctx.createRadialGradient(W * 0.05, H * 0.95, 0, W * 0.05, H * 0.95, 720);
  rg.addColorStop(0, withAlpha(accent, 0.16)); rg.addColorStop(0.5, withAlpha(accent, 0.04)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);

  // Yıldızlar
  drawStars(ctx, t, reduced);

  // İnce teknik ızgara
  ctx.save();
  ctx.strokeStyle = 'rgba(180,215,255,0.038)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.restore();

  // Sol okunabilirlik perdesi
  const lg = ctx.createLinearGradient(0, 0, W * 0.64, 0);
  lg.addColorStop(0, 'rgba(4,7,14,0.92)');
  lg.addColorStop(0.55, 'rgba(4,7,14,0.55)');
  lg.addColorStop(1, 'rgba(4,7,14,0)');
  ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);

  // ---- Dünya ve yörüngeler ----
  const cx = 1168, cy = 430, R = 188;
  // GEO perspektif yayı (uzak yörünge izi)
  drawOrbitArc(ctx, cx, cy, 430, -0.38, Math.PI * 0.08, Math.PI * 0.92, accent, 1.4, 0.22, [5, 10]);
  drawOrbitArc(ctx, cx, cy, 560, -0.22, Math.PI * 0.15, Math.PI * 0.85, accent2, 1.2, 0.14, [2, 9]);
  // LEO halkası (gerçek ölçek: 6771/6371 ≈ 1,063 × R)
  const spin = t * 0.11;
  drawEarth(ctx, cx, cy, R, {
    spin, tilt: -0.34, sunAngle: -0.75 + Math.sin(t * 0.12) * 0.12,
    accent, accent2, night: true, atmosphere: true, grid: true,
  });
  // LEO halkası: Dünya'yı çevreleyen ince perspektif halka
  ctx.save();
  ctx.translate(cx, cy + 4);
  ctx.rotate(-0.22);
  ctx.strokeStyle = withAlpha(accent2, 0.34); ctx.lineWidth = 1.3; ctx.setLineDash([3, 8]);
  ctx.beginPath(); ctx.ellipse(0, 0, R * 1.16, R * 0.44, 0, 0, TAU); ctx.stroke();
  ctx.restore();
  // LEO uyduları
  LEO_SATS.forEach((s, i) => {
    const ang = reduced ? s.a : t * s.speed + s.a;
    const ex = Math.cos(ang) * R * 1.16, ey = Math.sin(ang) * R * 0.44;
    const rot = -0.22;
    const sx = cx + ex * Math.cos(rot) - ey * Math.sin(rot);
    const sy = cy + 4 + ex * Math.sin(rot) + ey * Math.cos(rot);
    const front = Math.sin(ang) > -0.1;
    const col = s.col === 0 ? accent : s.col === 1 ? accent2 : '#eaf2ff';
    ctx.save();
    ctx.globalAlpha = front ? 1 : 0.55;
    D.glowDot(ctx, sx, sy, 3.4, col, 16, 0.9);
    const sc = 0.42 + 0.1 * Math.sin(ang + 0.6);
    drawSat(ctx, sx, sy, sc, { color: col, color2: accent2, rot: ang + Math.PI / 2 + 0.3, glow: false, t: reduced ? 0 : t + i });
    // Yer istasyonuna inen sinyal çizgisi (ilk uydu)
    if (i === 0) {
      const gx = 1298, gy = 722;
      ctx.save();
      ctx.strokeStyle = withAlpha(accent2, 0.28); ctx.lineWidth = 1.3; ctx.setLineDash([4, 7]);
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(gx, gy); ctx.stroke();
      ctx.restore();
      for (let k = 0; k < 4; k++) {
        const uu = reduced ? 0.5 : mod(t * 0.28 + k / 4, 1);
        D.glowDot(ctx, lerp(sx, gx, uu), lerp(sy, gy, uu), 2.6, k % 2 ? accent : accent2, 10, Math.min(1, uu * 7, (1 - uu) * 7) * 0.9);
      }
    }
    ctx.restore();
  });

  // GEO uydusu (sağ üstte büyük yay üzerinde)
  const geoAng = reduced ? 2.25 : 2.26 + Math.sin(t * 0.07) * 0.045;
  const gx0 = cx + Math.cos(geoAng) * 430, gy0 = cy + Math.sin(geoAng) * 430 * 0.52;
  const grx = (gx0 - cx) * Math.cos(-0.38) - (gy0 - cy) * Math.sin(-0.38);
  const gry = (gx0 - cx) * Math.sin(-0.38) + (gy0 - cy) * Math.cos(-0.38);
  const gsx = cx + grx, gsy = cy + gry;
  drawSat(ctx, gsx, gsy, 0.72, { color: accent, color2: accent2, rot: 0.5, t: reduced ? 0 : t });
  D.tag(ctx, gsx, gsy - 32, 'GEO · 35 786 km · 3,07 km/s', {
    color: withAlpha('#dbe9ff', 0.86), bg: 'rgba(6,11,22,0.78)', border: withAlpha(accent, 0.28), size: 9.4, align: 'center', upper: true, ls: 0.5,
  });

  // Yer istasyonu (sağ alt)
  const dishX = 1298, dishY = 724;
  const pulse = reduced ? 0.5 : mod(t * 0.34, 1);
  for (let k = 0; k < 2; k++) {
    const p = mod(pulse + k * 0.5, 1);
    D.circle(ctx, dishX, dishY - 20, 16 + p * 66, { stroke: withAlpha(accent2, (1 - p) * 0.22), lw: 1.4 });
  }
  drawDish(ctx, dishX, dishY, 1.55, { color: accent2, color2: accent, rot: -0.72, beam: false });
  D.tag(ctx, dishX - 10, dishY + 58, 'YER İSTASYONU · 12 GHz', {
    color: 'rgba(226,238,252,0.86)', bg: 'rgba(6,11,22,0.82)', border: withAlpha(accent2, 0.3), size: 9.6, align: 'center', upper: true, ls: 0.5,
  });

  // HUD kartları
  drawMiniHud(ctx, t, accent, accent2, reduced);

  // Alt geçiş / Doppler şeridi
  drawPassStrip(ctx, t, accent, accent2, reduced);

  // Dış çerçeve & köşe işaretleri
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1;
  ctx.strokeRect(34, 30, W - 68, H - 60);
  ctx.strokeStyle = withAlpha(accent, 0.55); ctx.lineWidth = 2;
  const L = 26;
  [[34, 30, 1, 1], [W - 34, 30, -1, 1], [W - 34, H - 30, -1, -1], [34, H - 30, 1, -1]].forEach(([x, y, sx, sy]) => {
    ctx.beginPath(); ctx.moveTo(x, y + sy * L); ctx.lineTo(x, y); ctx.lineTo(x + sx * L, y); ctx.stroke();
  });
  ctx.restore();

  ctx.restore();
}
