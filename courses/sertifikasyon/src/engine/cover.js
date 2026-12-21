// ---------------------------------------------------------------------------
// cover.js — Kapak: uçak silueti, sertifikasyon mührü ve kanıt hattı
// ---------------------------------------------------------------------------
import * as D from './draw.js';

const { W, H, TAU, clamp, lerp, rand, withAlpha, mod } = D;

const STDS = [
  { label: 'ARP4754A', ang: -2.55, color: 0 },
  { label: 'ARP4761A', ang: -1.75, color: 1 },
  { label: 'DO-178C', ang: -0.95, color: 0 },
  { label: 'DO-254', ang: -0.18, color: 1 },
  { label: 'DO-160G', ang: 0.62, color: 0 },
  { label: 'EWIS', ang: 1.42, color: 2 },
  { label: 'TSO / ETSO', ang: 2.2, color: 1 },
  { label: 'DAL A–E', ang: 2.95, color: 0 },
];

const NODES = (() => {
  const pts = [];
  for (let i = 0; i < 46; i++) {
    pts.push({ x: 940 + rand(i * 3.1 + 1) * 500, y: 130 + rand(i * 7.7 + 4) * 520, r: 0.8 + rand(i * 1.9) * 1.5, sp: 3 + rand(i * 2.3) * 8, ph: rand(i * 4.1) * TAU });
  }
  return pts;
})();

function drawSeal(ctx, cx, cy, R, t, accent, accent2, reduced) {
  // dış ışıma
  const halo = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, R * 1.9);
  halo.addColorStop(0, withAlpha(accent2, 0.2));
  halo.addColorStop(0.45, withAlpha(accent, 0.08));
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo; ctx.fillRect(cx - R * 2.1, cy - R * 2.1, R * 4.2, R * 4.2);

  // dış dişli çember (rozet)
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(reduced ? 0 : t * 0.06);
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * TAU;
    const r1 = R * 1.02, r2 = R * (i % 4 === 0 ? 1.1 : 1.065);
    ctx.strokeStyle = withAlpha(i % 4 === 0 ? accent2 : accent, i % 4 === 0 ? 0.55 : 0.32);
    ctx.lineWidth = i % 4 === 0 ? 2.2 : 1.4;
    ctx.beginPath(); ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1); ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2); ctx.stroke();
  }
  ctx.restore();

  // iç halkalar
  D.circle(ctx, cx, cy, R, { fill: 'rgba(8,13,24,0.92)', stroke: withAlpha(accent, 0.7), lw: 2.4 });
  D.circle(ctx, cx, cy, R * 0.86, { stroke: withAlpha(accent2, 0.35), lw: 1.4, dash: [3, 7] });
  D.circle(ctx, cx, cy, R * 0.68, { stroke: withAlpha(accent, 0.25), lw: 1.2 });

  // dönen tarama yayı
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(reduced ? 0.4 : t * 0.55);
  ctx.strokeStyle = withAlpha(accent2, 0.75); ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.shadowColor = accent2; ctx.shadowBlur = 14;
  ctx.beginPath(); ctx.arc(0, 0, R * 0.86, 0, 0.9); ctx.stroke();
  ctx.restore();

  // merkez onay işareti (kalkan + tik)
  ctx.save();
  ctx.translate(cx, cy - 2);
  D.glowOn(ctx, withAlpha(accent2, 0.5), 16);
  ctx.strokeStyle = accent2; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-R * 0.24, -R * 0.16); ctx.lineTo(-R * 0.06, R * 0.04); ctx.lineTo(R * 0.27, -R * 0.26);
  ctx.stroke();
  D.glowOff(ctx);
  ctx.restore();
  D.text(ctx, 'SERTİFİKASYON', cx, cy + R * 0.38, { size: 12.5, family: 'mono', weight: 700, color: withAlpha(accent, 0.9), align: 'center', ls: 2.2 });
  D.text(ctx, 'KANIT ZİNCİRİ', cx, cy + R * 0.52, { size: 8.6, family: 'mono', weight: 600, color: 'rgba(212,226,244,0.54)', align: 'center', ls: 1.6 });
}

function drawStandardOrbit(ctx, cx, cy, R, t, accent, accent2, reduced) {
  const rr = R * 1.5;
  ctx.save();
  ctx.strokeStyle = withAlpha(accent2, 0.16); ctx.lineWidth = 1.3; ctx.setLineDash([3, 9]);
  ctx.beginPath(); ctx.ellipse(cx, cy, rr, rr * 0.82, -0.25, 0, TAU); ctx.stroke();
  ctx.restore();
  STDS.forEach((s, i) => {
    const ang = s.ang + (reduced ? 0 : Math.sin(t * 0.18 + i) * 0.05);
    const ex = cx + Math.cos(ang) * rr * 0.96, ey = cy + Math.sin(ang) * rr * 0.79;
    const rot = Math.sin(t * 0.22 + i) * 0.04;
    ctx.save();
    ctx.translate(ex, ey); ctx.rotate(rot);
    const col = s.color === 0 ? accent : s.color === 1 ? accent2 : '#dfe9ff';
    const tw = s.label.length * 7.4 + 20;
    D.panel(ctx, -tw / 2, -13, tw, 26, { fill: 'rgba(8,13,24,0.88)', stroke: withAlpha(col, 0.4), r: 8, lw: 1.2 });
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(-tw / 2 + 9, 0, 2.6, 0, TAU); ctx.fill();
    D.text(ctx, s.label, 2, 4, { size: 11.2, family: 'mono', weight: 600, color: 'rgba(238,245,255,0.92)', align: 'center' });
    ctx.restore();
    // mühürden yıldıza ince bağlantı
    ctx.save();
    ctx.strokeStyle = withAlpha(col, 0.14); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(cx + Math.cos(ang) * R * 0.98, cy + Math.sin(ang) * R * 0.98); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.restore();
    if (!reduced) {
      const p = mod(t * 0.3 + i * 0.13, 1);
      const px = lerp(cx + Math.cos(ang) * R, ex, p), py = lerp(cy + Math.sin(ang) * R, ey, p);
      D.glowDot(ctx, px, py, 2.5, col, 10, 0.7 * Math.sin(Math.PI * p));
    }
  });
}

function drawAircraft(ctx, cx, cy, t, accent, accent2, reduced) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.16);
  const L = 330; // burun yönü yukarı, merkez
  // gölge/ışıma
  const halo = ctx.createRadialGradient(0, 0, 20, 0, 0, 290);
  halo.addColorStop(0, withAlpha(accent2, 0.14)); halo.addColorStop(0.6, withAlpha(accent, 0.04)); halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo; ctx.fillRect(-320, -320, 640, 640);

  // gövde (üstten görünüm, burun yukarı)
  const bodyG = ctx.createLinearGradient(-40, 0, 40, 0);
  bodyG.addColorStop(0, 'rgba(28,40,62,0.96)'); bodyG.addColorStop(0.5, 'rgba(52,64,88,0.98)'); bodyG.addColorStop(1, 'rgba(22,32,52,0.96)');
  ctx.fillStyle = bodyG;
  ctx.strokeStyle = withAlpha(accent, 0.66); ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -L);
  ctx.bezierCurveTo(26, -L + 38, 34, -L + 110, 36, -60);
  ctx.bezierCurveTo(38, 60, 26, 190, 16, 262);
  ctx.lineTo(-16, 262);
  ctx.bezierCurveTo(-26, 190, -38, 60, -36, -60);
  ctx.bezierCurveTo(-34, -L + 110, -26, -L + 38, 0, -L);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  // kanatlar
  ctx.fillStyle = 'rgba(38,52,78,0.96)';
  ctx.beginPath();
  ctx.moveTo(-34, -42); ctx.lineTo(-268, 72); ctx.lineTo(-268, 106); ctx.lineTo(-34, 86); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(34, -42); ctx.lineTo(268, 72); ctx.lineTo(268, 106); ctx.lineTo(34, 86); ctx.closePath(); ctx.fill(); ctx.stroke();
  // kuyruk yüzeyleri
  ctx.beginPath();
  ctx.moveTo(-14, 214); ctx.lineTo(-112, 300); ctx.lineTo(-112, 322); ctx.lineTo(-12, 282); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(14, 214); ctx.lineTo(112, 300); ctx.lineTo(112, 322); ctx.lineTo(12, 282); ctx.closePath(); ctx.fill(); ctx.stroke();

  // motorlar
  [-104, 104].forEach((mx, mi) => {
    D.roundRect(ctx, mx - 22, 96, 44, 62, 16); ctx.fillStyle = 'rgba(20,30,48,0.98)'; ctx.fill(); ctx.strokeStyle = withAlpha(accent, 0.5); ctx.lineWidth = 1.6; ctx.stroke();
    const glow = 0.35 + 0.3 * Math.sin(t * 2 + mi * 1.4);
    D.circle(ctx, mx, 144, 9, { fill: withAlpha(accent2, glow) });
  });

  // kokpit camı
  ctx.beginPath();
  ctx.moveTo(-13, -L + 42); ctx.quadraticCurveTo(0, -L + 28, 13, -L + 42); ctx.lineTo(10, -L + 72); ctx.lineTo(-10, -L + 72); ctx.closePath();
  ctx.fillStyle = withAlpha(accent2, 0.45); ctx.fill();
  ctx.strokeStyle = withAlpha(accent2, 0.8); ctx.lineWidth = 1.4; ctx.stroke();

  // sistem düğümleri (izlenebilirlik ağı)
  const nodes = [
    { x: 219, y: 4, c: accent2, l: 'DO-178C' },
    { x: 0, y: -22, c: accent, l: 'ARP4754A' },
    { x: -219, y: 4, c: '#7fb8ff', l: 'DO-254' },
    { x: 0, y: 118, c: '#9fe6b0', l: 'DO-160G' },
    { x: 0, y: 252, c: '#b8a5ff', l: 'EWIS' },
  ];
  // bağlantı çizgileri
  ctx.save();
  ctx.lineWidth = 1.4;
  for (let i = 0; i < nodes.length - 1; i++) {
    const a = nodes[i], b = nodes[i + 1];
    ctx.strokeStyle = withAlpha(accent2, 0.24);
    ctx.setLineDash([4, 6]);
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo((a.x + b.x) / 2, (a.y + b.y) / 2 - 36, b.x, b.y); ctx.stroke();
  }
  ctx.restore();
  nodes.forEach((n, i) => {
    const pulse = reduced ? 1 : 0.72 + 0.28 * Math.sin(t * 1.9 + i * 1.1);
    D.glowDot(ctx, n.x, n.y, 5.2, n.c, 18, pulse);
    D.circle(ctx, n.x, n.y, 13, { stroke: withAlpha(n.c, 0.42), lw: 1.2 });
    if (!reduced) {
      const s = mod(t * 0.26 + i * 0.2, 1);
      const nxt = nodes[(i + 1) % nodes.length];
      const mx = (n.x + nxt.x) / 2, my = (n.y + nxt.y) / 2 - 30;
      const m = 1 - s;
      const px = m * m * n.x + 2 * m * s * mx + s * s * nxt.x;
      const py = m * m * n.y + 2 * m * s * my + s * s * nxt.y;
      D.glowDot(ctx, px, py, 3.2, n.c, 12, Math.sin(Math.PI * s) * 0.9);
    }
  });

  // tarama çizgisi (hafif)
  if (!reduced) {
    const sy = -L + mod(t * 34, L * 2);
    const sg = ctx.createLinearGradient(0, sy - 26, 0, sy + 8);
    sg.addColorStop(0, withAlpha(accent2, 0)); sg.addColorStop(0.8, withAlpha(accent2, 0.24)); sg.addColorStop(1, withAlpha(accent2, 0));
    ctx.fillStyle = sg;
    ctx.fillRect(-275, sy - 26, 550, 34);
  }
  ctx.restore();
}

function drawEvidenceBus(ctx, t, accent, accent2, reduced) {
  const yBase = 760;
  const x0 = 72, x1 = W - 72, ww = x1 - x0;
  ctx.save();
  const lg = ctx.createLinearGradient(x0, 0, x1, 0);
  lg.addColorStop(0, 'rgba(255,255,255,0)');
  lg.addColorStop(0.08, withAlpha(accent, 0.45));
  lg.addColorStop(0.5, withAlpha(accent2, 0.75));
  lg.addColorStop(0.92, withAlpha(accent, 0.45));
  lg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.strokeStyle = lg; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(x0, yBase); ctx.lineTo(x1, yBase); ctx.stroke();
  // dijital darbe dizisi (canlı veri hattı)
  for (let layer = 0; layer < 2; layer++) {
    ctx.save();
    ctx.strokeStyle = withAlpha(layer === 0 ? accent2 : accent, layer === 0 ? 0.9 : 0.25);
    ctx.lineWidth = layer === 0 ? 2.6 : 1.4;
    if (layer === 0) { ctx.shadowColor = accent2; ctx.shadowBlur = 16; }
    ctx.beginPath();
    const segs = 46;
    for (let i = 0; i <= segs; i++) {
      const u = i / segs;
      const env = Math.sin(Math.PI * clamp(u)) ** 0.7;
      const ph = u * 11 - t * 0.42 + layer * 0.4;
      const bit = Math.sin(TAU * ph) + 0.45 * Math.sin(TAU * ph * 2.7 + 1.2);
      const lvl = bit > 0.35 ? 1 : bit < -0.35 ? -1 : 0;
      const yy = yBase - 8 + lvl * 26 * env * (layer === 0 ? 1 : 0.65);
      const xx = lerp(x0, x1, u);
      if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
      if (i < segs) {
        const un = (i + 1) / segs;
        const envN = Math.sin(Math.PI * clamp(un)) ** 0.7;
        const phN = un * 11 - t * 0.42 + layer * 0.4;
        const bitN = Math.sin(TAU * phN) + 0.45 * Math.sin(TAU * phN * 2.7 + 1.2);
        const lvlN = bitN > 0.35 ? 1 : bitN < -0.35 ? -1 : 0;
        ctx.lineTo(lerp(x0, x1, un), yBase - 8 + lvlN * 26 * envN * (layer === 0 ? 1 : 0.65));
      }
    }
    ctx.stroke(); ctx.restore();
  }
  if (!reduced) {
    for (let i = 0; i < 8; i++) {
      const u = mod(i / 8 + t * 0.05, 1);
      const env = Math.sin(Math.PI * clamp(u)) ** 0.8;
      const px = lerp(x0, x1, u), py = yBase - 8 - env * 18 * Math.sin(u * 9 - t * 1.2);
      D.glowDot(ctx, px, py, 3, i % 2 ? accent : accent2, 15, 0.85 * Math.min(1, u * 9, (1 - u) * 9));
    }
  }
  ctx.restore();
}

export function drawCover(canvas, t, opts = {}) {
  const { accent = '#d6c7a1', accent2 = '#f6b64e', reduced = false } = opts;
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
  g.addColorStop(0, '#0a0d16');
  g.addColorStop(0.55, '#070a12');
  g.addColorStop(1, '#05070d');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  let rg = ctx.createRadialGradient(W * 0.74, H * 0.44, 0, W * 0.74, H * 0.44, 720);
  rg.addColorStop(0, withAlpha(accent2, 0.14)); rg.addColorStop(0.55, withAlpha(accent2, 0.035)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  rg = ctx.createRadialGradient(W * 0.04, H * 0.95, 0, W * 0.04, H * 0.95, 760);
  rg.addColorStop(0, withAlpha(accent, 0.16)); rg.addColorStop(0.5, withAlpha(accent, 0.04)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);

  // Izgara
  ctx.save();
  ctx.strokeStyle = 'rgba(205,220,240,0.045)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.strokeStyle = withAlpha(accent2, 0.065);
  for (let y = 140; y < H; y += 240) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.restore();

  // Yavaş süzülen parçacıklar
  if (!reduced) {
    for (const p of NODES) {
      const y = mod(p.y - t * p.sp, 620) + 110;
      const x = p.x + Math.sin(t * 0.2 + p.ph) * 12;
      ctx.fillStyle = withAlpha(accent2, 0.22);
      ctx.beginPath(); ctx.arc(x, y, p.r, 0, TAU); ctx.fill();
    }
  }

  // Sol tarafta başlık için koyu okunabilirlik perdesi
  const lg = ctx.createLinearGradient(0, 0, W * 0.64, 0);
  lg.addColorStop(0, 'rgba(5,8,14,0.9)');
  lg.addColorStop(0.55, 'rgba(5,8,14,0.46)');
  lg.addColorStop(1, 'rgba(5,8,14,0)');
  ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);

  // mühür + standart yörüngesi + uçak
  const sealX = 1010, sealY = 226, sealR = 88;
  drawStandardOrbit(ctx, sealX, sealY, sealR, t, accent, accent2, reduced);
  drawAircraft(ctx, 1168, 492, t, accent, accent2, reduced);
  drawSeal(ctx, sealX, sealY, sealR, t, accent, accent2, reduced);

  // mühürden uçağa akan kanıt ışınları
  const rays = [[sealX + 70, sealY + 50, 1080, 360], [sealX + 92, sealY + 20, 1210, 310], [sealX + 30, sealY + 78, 1010, 420]];
  rays.forEach(([x1, y1, x2, y2], i) => {
    ctx.save();
    ctx.strokeStyle = withAlpha(accent2, 0.2); ctx.lineWidth = 1.3; ctx.setLineDash([5, 8]);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo((x1 + x2) / 2 + 30, (y1 + y2) / 2 - 18, x2, y2); ctx.stroke();
    ctx.restore();
    if (!reduced) {
      const s = mod(t * 0.3 + i * 0.27, 1);
      const m = 1 - s;
      const qx = (x1 + x2) / 2 + 30, qy = (y1 + y2) / 2 - 18;
      const px = m * m * x1 + 2 * m * s * qx + s * s * x2;
      const py = m * m * y1 + 2 * m * s * qy + s * s * y2;
      D.glowDot(ctx, px, py, 3.4, i % 2 ? accent : accent2, 14, Math.sin(Math.PI * s) * 0.9);
    }
  });

  // kanıt hattı (alt)
  drawEvidenceBus(ctx, t, accent, accent2, reduced);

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
