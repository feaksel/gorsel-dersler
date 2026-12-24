// ---------------------------------------------------------------------------
// cover.js — Kapak ekranı için canlı "3σ kovaryans elipsoidi + Gauss çan nehri" animasyonu
// ---------------------------------------------------------------------------
import * as D from './draw.js';

const { W, H, TAU, clamp, lerp, rand, withAlpha, mod } = D;

// 2D/3D Gauss nokta bulutu (deterministik Box-Muller)
const CLOUD = (() => {
  const pts = [];
  for (let i = 0; i < 420; i++) {
    const u1 = Math.max(1e-5, rand(i * 3.17 + 1.1));
    const u2 = rand(i * 7.31 + 2.7);
    const u3 = Math.max(1e-5, rand(i * 11.13 + 5.3));
    const u4 = rand(i * 13.7 + 8.9);
    const r1 = Math.sqrt(-2 * Math.log(u1));
    const gx = r1 * Math.cos(TAU * u2);
    const gy = r1 * Math.sin(TAU * u2);
    const gz = Math.sqrt(-2 * Math.log(u3)) * Math.cos(TAU * u4);
    const d = Math.hypot(gx, gy, gz);
    pts.push({ x: gx, y: gy, z: gz, d, h: rand(i * 5.19) });
  }
  return pts;
})();

function drawEllipsoidCluster(ctx, cx, cy, R, t, accent, accent2, reduced) {
  const rotY = reduced ? 0.35 : t * 0.22;
  const tiltX = -0.38;
  const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
  const cosX = Math.cos(tiltX), sinX = Math.sin(tiltX);

  // Arka ışıma
  const halo = ctx.createRadialGradient(cx, cy, R * 0.08, cx, cy, R * 2.1);
  halo.addColorStop(0, withAlpha(accent, 0.24));
  halo.addColorStop(0.45, withAlpha(accent2, 0.09));
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(cx - R * 2.3, cy - R * 2.3, R * 4.6, R * 4.6);

  // Arayıcı FOV çemberi ve nişangâh
  ctx.save();
  ctx.strokeStyle = withAlpha(accent2, 0.22);
  ctx.lineWidth = 1.4;
  ctx.setLineDash([5, 8]);
  ctx.beginPath();
  ctx.arc(cx, cy, R * 1.18, 0, TAU);
  ctx.stroke();
  ctx.setLineDash([]);
  // Eksen kılavuzları
  ctx.strokeStyle = 'rgba(210,232,255,0.14)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cx - R * 1.38, cy); ctx.lineTo(cx + R * 1.38, cy);
  ctx.moveTo(cx, cy - R * 1.32); ctx.lineTo(cx, cy + R * 1.32);
  ctx.stroke();
  // Dönen tarama radarı yayı
  const sweep = reduced ? -0.55 : mod(t * 0.55, TAU);
  const sg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.18);
  sg.addColorStop(0, withAlpha(accent, 0.22));
  sg.addColorStop(1, withAlpha(accent, 0.02));
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.arc(cx, cy, R * 1.18, sweep - 0.38, sweep);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = withAlpha(accent, 0.65);
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(sweep) * R * 1.18, cy + Math.sin(sweep) * R * 1.18);
  ctx.stroke();
  ctx.restore();

  // Elipsoid eksenleri (anizotropik çapraz-menzil elipsoidi)
  const sx = 1.0, sy = 0.62, sz = 0.42;
  const proj = (x, y, z) => {
    const px = x * sx, py = y * sy, pz = z * sz;
    const x1 = px * cosY - pz * sinY;
    const z1 = px * sinY + pz * cosY;
    const y2 = py * cosX - z1 * sinX;
    const z2 = py * sinX + z1 * cosX;
    // Hafif 2D korelasyon eğimi
    const ang = -0.34;
    const xr = x1 * Math.cos(ang) - y2 * Math.sin(ang);
    const yr = x1 * Math.sin(ang) + y2 * Math.cos(ang);
    return { x: xr, y: yr, z: z2 };
  };

  // 1σ, 2σ, 3σ tel kafes elips halkaları
  const rings = [
    { k: 1, col: '#6ee7a8', alpha: 0.72, lw: 2.0, label: '1σ' },
    { k: 2, col: accent, alpha: 0.58, lw: 1.7, label: '2σ' },
    { k: 3, col: accent2, alpha: 0.62, lw: 1.8, label: '3σ' },
  ];
  rings.forEach((rg) => {
    const scale = (rg.k / 3) * R;
    ctx.save();
    ctx.strokeStyle = withAlpha(rg.col, rg.alpha);
    ctx.lineWidth = rg.lw;
    if (rg.k === 3) { ctx.shadowColor = rg.col; ctx.shadowBlur = 14; }
    // Ekvator halkası
    ctx.beginPath();
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * TAU;
      const q = proj(Math.cos(a), Math.sin(a), 0);
      const px = cx + q.x * scale, py = cy - q.y * scale;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
    // Meridyen halkası
    ctx.globalAlpha = 0.48;
    ctx.beginPath();
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * TAU;
      const q = proj(Math.cos(a), 0, Math.sin(a));
      const px = cx + q.x * scale, py = cy - q.y * scale;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
  });

  // 3B Gauss örnek noktaları
  ctx.save();
  for (const p of CLOUD) {
    const q = proj(p.x / 3, p.y / 3, p.z / 3);
    const sx2 = cx + q.x * R, sy2 = cy - q.y * R;
    const depth = clamp((q.z + 1) / 2, 0.15, 1);
    const pulse = reduced ? 1 : 0.76 + 0.24 * Math.sin(t * 2.1 + p.h * 19);
    const col = p.d <= 1.2 ? '#6ee7a8' : p.d <= 2.2 ? accent : p.d <= 3.1 ? accent2 : '#fb7185';
    ctx.globalAlpha = (0.16 + depth * 0.64) * pulse;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(sx2, sy2, 1.3 + depth * 1.8, 0, TAU);
    ctx.fill();
  }
  ctx.restore();

  // Özvektör okları ve hedef merkezi
  const e1 = proj(1.05, 0, 0), e2 = proj(0, 1.05, 0);
  D.arrow(ctx, cx, cy, cx + e1.x * R, cy - e1.y * R, { color: accent, lw: 2.2, head: 9, alpha: 0.78 });
  D.arrow(ctx, cx, cy, cx + e2.x * R, cy - e2.y * R, { color: '#6ee7a8', lw: 2.0, head: 8, alpha: 0.72 });
  D.glowDot(ctx, cx, cy, 4.5, '#ffffff', 16, 0.95);

  // Zarif HUD etiketleri
  D.tag(ctx, cx + R * 0.86, cy - R * 0.76, '3σ KOVARYANS ELİPSOİDİ', {
    color: accent2, bg: 'rgba(6,11,22,0.82)', border: withAlpha(accent2, 0.42), size: 11, align: 'center', padX: 9, padY: 5,
  });
  D.tag(ctx, cx + R * 0.72, cy + R * 0.82, 'P(3σ · 1B) = %99,73', {
    color: '#bae6fd', bg: 'rgba(6,11,22,0.82)', border: withAlpha(accent, 0.35), size: 11, align: 'center', padX: 9, padY: 5,
  });
}

function drawGaussRiver(ctx, t, accent, accent2, reduced) {
  const yBase = 790;
  const x0 = 64, x1 = W - 64;
  ctx.save();
  // Referans taban çizgisi
  const lg = ctx.createLinearGradient(x0, 0, x1, 0);
  lg.addColorStop(0, 'rgba(255,255,255,0)');
  lg.addColorStop(0.12, withAlpha(accent, 0.42));
  lg.addColorStop(0.5, withAlpha(accent2, 0.62));
  lg.addColorStop(0.88, withAlpha(accent, 0.42));
  lg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.strokeStyle = lg; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(x0, yBase); ctx.lineTo(x1, yBase); ctx.stroke();

  // 3 katmanlı nefes alan Gauss çan eğrileri (dar yüksek hassasiyetli → geniş 3σ zarf)
  const breathe = reduced ? 0 : Math.sin(t * 0.55);
  const curves = [
    { mu: 0.52 + 0.03 * breathe, sig: 0.095 + 0.012 * breathe, h: 122, col: accent, alpha: 0.92, lw: 2.8, fill: 0.12 },
    { mu: 0.52 - 0.02 * breathe, sig: 0.145 - 0.01 * breathe, h: 82, col: accent2, alpha: 0.48, lw: 1.9, fill: 0.06 },
    { mu: 0.52, sig: 0.21, h: 52, col: '#6ee7a8', alpha: 0.28, lw: 1.4, fill: 0.03 },
  ];
  curves.forEach((cv, idx) => {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x0, yBase);
    for (let i = 0; i <= 260; i++) {
      const u = i / 260;
      const z = (u - cv.mu) / cv.sig;
      const y = yBase - cv.h * Math.exp(-0.5 * z * z);
      ctx.lineTo(lerp(x0, x1, u), y);
    }
    ctx.lineTo(x1, yBase);
    ctx.closePath();
    ctx.fillStyle = withAlpha(cv.col, cv.fill);
    ctx.fill();

    ctx.beginPath();
    for (let i = 0; i <= 260; i++) {
      const u = i / 260;
      const z = (u - cv.mu) / cv.sig;
      const y = yBase - cv.h * Math.exp(-0.5 * z * z);
      if (i === 0) ctx.moveTo(lerp(x0, x1, u), y); else ctx.lineTo(lerp(x0, x1, u), y);
    }
    ctx.strokeStyle = withAlpha(cv.col, cv.alpha);
    ctx.lineWidth = cv.lw;
    if (idx === 0) { ctx.shadowColor = cv.col; ctx.shadowBlur = 18; }
    ctx.stroke();
    ctx.restore();
  });

  // 1σ, 2σ, 3σ dikey işaret çizgileri (ana eğri üzerinde)
  const main = curves[0];
  [-3, -2, -1, 1, 2, 3].forEach((k) => {
    const u = main.mu + k * main.sig;
    if (u <= 0.06 || u >= 0.94) return;
    const px = lerp(x0, x1, u);
    const py = yBase - main.h * Math.exp(-0.5 * k * k);
    D.line(ctx, px, yBase, px, py, { color: withAlpha(Math.abs(k) === 1 ? '#6ee7a8' : Math.abs(k) === 2 ? accent : accent2, 0.42), lw: 1.2, dash: [3, 4] });
    D.text(ctx, `${k > 0 ? '+' : ''}${k}σ`, px, yBase + 18, { size: 11, family: 'mono', weight: 600, color: 'rgba(205,224,248,0.55)', align: 'center' });
  });

  // Eğri boyunca akan olasılık parçacıkları
  if (!reduced) {
    for (let i = 0; i < 6; i++) {
      const u = mod(i / 6 + t * 0.04, 1);
      const z = (u - main.mu) / main.sig;
      const px = lerp(x0, x1, u);
      const py = yBase - main.h * Math.exp(-0.5 * z * z);
      D.glowDot(ctx, px, py, 3.1, i % 2 ? accent : accent2, 14, 0.85 * Math.min(1, u * 10, (1 - u) * 10));
    }
  }
  ctx.restore();
}

export function drawCover(canvas, t, opts = {}) {
  const { accent = '#38bdf8', accent2 = '#f59e0b', reduced = false } = opts;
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

  // Gece laboratuvarı arka planı
  const g = ctx.createLinearGradient(0, 0, W * 0.42, H);
  g.addColorStop(0, '#071122');
  g.addColorStop(0.55, '#050a14');
  g.addColorStop(1, '#04070d');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  let rg = ctx.createRadialGradient(W * 0.74, H * 0.44, 0, W * 0.74, H * 0.44, 680);
  rg.addColorStop(0, withAlpha(accent, 0.16)); rg.addColorStop(0.55, withAlpha(accent, 0.04)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  rg = ctx.createRadialGradient(W * 0.08, H * 0.92, 0, W * 0.08, H * 0.92, 740);
  rg.addColorStop(0, withAlpha(accent2, 0.13)); rg.addColorStop(0.5, withAlpha(accent2, 0.035)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);

  // Hassas milimetrik ızgara
  ctx.save();
  ctx.strokeStyle = 'rgba(186,230,253,0.045)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.restore();

  // Sol başlık okunabilirlik perdesi
  const lg = ctx.createLinearGradient(0, 0, W * 0.62, 0);
  lg.addColorStop(0, 'rgba(4,7,13,0.88)');
  lg.addColorStop(0.56, 'rgba(4,7,13,0.44)');
  lg.addColorStop(1, 'rgba(4,7,13,0)');
  ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);

  // Sağda 3σ kovaryans elipsoidi + tarama + bulut
  drawEllipsoidCluster(ctx, 1185, 425, 245, t, accent, accent2, reduced);

  // Altta canlı Gauss çan nehri
  drawGaussRiver(ctx, t, accent, accent2, reduced);

  // Çerçeve ve köşe işaretleri
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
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
