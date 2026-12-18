// ---------------------------------------------------------------------------
// cover.js — Kapak ekranı: canlı PPI taraması, yankı izi ve sinyal morph'u
// ---------------------------------------------------------------------------
import * as D from './draw.js';

const { W, H, TAU, clamp, lerp, rand, withAlpha, mod } = D;

function drawPPI(ctx, cx, cy, R, t, accent, accent2, reduced) {
  // Dış hale
  const halo = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R * 1.75);
  halo.addColorStop(0, withAlpha(accent2, 0.2));
  halo.addColorStop(0.45, withAlpha(accent, 0.06));
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(cx - R * 2, cy - R * 2, R * 4, R * 4);

  // Ekran zemini
  const g = ctx.createRadialGradient(cx, cy, R * 0.04, cx, cy, R);
  g.addColorStop(0, 'rgba(14,34,48,0.96)');
  g.addColorStop(0.62, 'rgba(6,16,26,0.96)');
  g.addColorStop(1, 'rgba(3,8,14,0.98)');
  D.circle(ctx, cx, cy, R, { fill: g, stroke: withAlpha(accent2, 0.5), lw: 2.2 });

  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R - 2, 0, TAU); ctx.clip();
  // Menzil halkaları
  for (let i = 1; i <= 5; i++) {
    D.circle(ctx, cx, cy, (R * i) / 5, { stroke: withAlpha(accent2, i === 5 ? 0.2 : 0.12), lw: 1 });
    if (i < 5) D.text(ctx, `${i * 50}`, cx + 6, cy - (R * i) / 5 + 13, { size: 9.5, family: 'mono', color: withAlpha(accent2, 0.42) });
  }
  // İstikamet çizgileri
  for (let a = 0; a < 24; a++) {
    const ang = (a / 24) * TAU;
    D.line(ctx, cx, cy, cx + Math.sin(ang) * R, cy - Math.cos(ang) * R, { color: withAlpha(accent2, a % 6 === 0 ? 0.18 : 0.06), lw: 1 });
  }
  // Tarama konisi
  const sw = mod(t * 0.55, 1) * TAU;
  for (let i = 0; i < 34; i++) {
    const a = sw - i * 0.022, a2 = a - 0.026;
    ctx.beginPath(); ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, R, a - Math.PI / 2, a2 - Math.PI / 2, true); ctx.closePath();
    ctx.fillStyle = withAlpha(accent2, 0.3 * Math.pow(1 - i / 34, 2.2));
    ctx.fill();
  }
  D.line(ctx, cx, cy, cx + Math.sin(sw) * R, cy - Math.cos(sw) * R, { color: withAlpha(accent2, 0.95), lw: 2.4 });

  // Clutter bulutları (deniz/kara yankıları — düşük parlaklık)
  for (let i = 0; i < 26; i++) {
    const rr = (0.45 + 0.5 * rand(i * 3.3 + 1)) * R;
    const an = rand(i * 7.1 + 2) * TAU;
    const ang = an;
    const diff = mod(sw - ang, TAU);
    const fresh = Math.exp(-diff / 0.7);
    const bx = cx + Math.sin(ang) * rr, by = cy - Math.cos(ang) * rr;
    D.glowDot(ctx, bx, by, 2 + rand(i * 2.1) * 2.4, accent, 8, 0.16 + 0.38 * fresh);
  }
  // Hedefler (blip) — taranınca parlar
  const blips = [
    { r: 0.42, a: 0.62, col: accent, label: 'HEDEF 01', note: '42 km · 210 m/s', sz: 5.5 },
    { r: 0.74, a: 2.35, col: '#f472b6', label: 'HEDEF 02', note: '74 km · 95 m/s', sz: 6 },
    { r: 0.9, a: 4.1, col: '#6ee7a8', label: 'HEDEF 03', note: '90 km · 12 m/s', sz: 4.8 },
    { r: 0.58, a: 5.15, col: '#fbbf24', label: 'HEDEF 04', note: '58 km · 300 m/s', sz: 5.2 },
  ];
  for (const bl of blips) {
    const diff = mod(sw - bl.a, TAU);
    const fresh = Math.exp(-diff / 0.8);
    const rr = bl.r * R;
    const bx = cx + Math.sin(bl.a) * rr, by = cy - Math.cos(bl.a) * rr;
    // iz
    for (let k = 1; k <= 4; k++) {
      const ta = bl.a - k * 0.045;
      D.circle(ctx, cx + Math.sin(ta) * rr, cy - Math.cos(ta) * rr, bl.sz * 0.55, { fill: bl.col, alpha: fresh * 0.18 * (1 - k / 5) });
    }
    D.glowDot(ctx, bx, by, bl.sz, bl.col, 20, 0.28 + 0.72 * fresh);
    // kilit kutusu (yeni tarandığında)
    if (fresh > 0.55) {
      ctx.save(); ctx.globalAlpha = (fresh - 0.55) * 1.8;
      ctx.strokeStyle = bl.col; ctx.lineWidth = 1.6;
      const s = 13 + (1 - fresh) * 16;
      ctx.strokeRect(bx - s, by - s, s * 2, s * 2);
      ctx.restore();
    }
    D.text(ctx, bl.label, bx + 14, by - 8, { size: 10.5, family: 'mono', weight: 700, color: withAlpha(bl.col, 0.5 + 0.45 * fresh), ls: 0.8 });
    if (fresh > 0.45) D.text(ctx, bl.note, bx + 14, by + 6, { size: 9, family: 'mono', color: withAlpha('#dfe9ff', (fresh - 0.45) * 0.9) });
  }
  // Merkez gemi işareti
  D.glowDot(ctx, cx, cy, 4.5, '#ffffff', 14, 0.95);
  D.circle(ctx, cx, cy, 10, { stroke: withAlpha('#ffffff', 0.55), lw: 1.4 });
  ctx.restore();

  // Dış çerçeve tırnakları
  for (let a = 0; a < 72; a++) {
    const ang = (a / 72) * TAU;
    const r1 = R + 5, r2 = R + (a % 6 === 0 ? 17 : 10);
    D.line(ctx, cx + Math.sin(ang) * r1, cy - Math.cos(ang) * r1, cx + Math.sin(ang) * r2, cy - Math.cos(ang) * r2, { color: withAlpha(accent2, a % 6 === 0 ? 0.62 : 0.26), lw: 1.2 });
  }
  // Üstte küçük HUD etiketleri
  D.tag(ctx, cx - R * 0.72, cy - R - 26, 'PPI · 200 km · X-BANDI', { color: accent2, bg: 'rgba(7,13,24,0.86)', border: withAlpha(accent2, 0.35), size: 11, family: 'mono', ls: 0.8 });
  D.tag(ctx, cx + R * 0.72, cy - R - 26, 'DEMO TARAMA', { color: accent, bg: 'rgba(7,13,24,0.86)', border: withAlpha(accent, 0.35), size: 11, family: 'mono', ls: 0.8, align: 'right' });

  // Sağ altta gemi silüeti (küçük)
  ctx.save(); ctx.translate(cx + R * 0.78, cy + R * 0.66); ctx.scale(0.56, 0.56);
  ctx.beginPath(); ctx.moveTo(-70, 8); ctx.lineTo(60, 8); ctx.lineTo(84, -8); ctx.lineTo(-58, -10); ctx.closePath();
  ctx.fillStyle = 'rgba(8,16,30,0.92)'; ctx.fill(); ctx.strokeStyle = withAlpha(accent, 0.8); ctx.lineWidth = 2.2; ctx.stroke();
  D.roundRect(ctx, -24, -32, 46, 24, 4); ctx.fillStyle = 'rgba(10,20,36,0.95)'; ctx.fill(); ctx.strokeStyle = withAlpha(accent, 0.8); ctx.lineWidth = 1.8; ctx.stroke();
  D.line(ctx, 0, -32, 0, -60, { color: accent, lw: 2.4 });
  D.roundRect(ctx, -16, -70, 32, 10, 3); ctx.fillStyle = accent; ctx.fill();
  ctx.restore();
}

function drawEchoRiver(ctx, t, accent, accent2, reduced) {
  const yBase = 744;
  const x0 = 70, x1 = W - 70, ww = x1 - x0;
  // Hat
  const lg = ctx.createLinearGradient(x0, 0, x1, 0);
  lg.addColorStop(0, 'rgba(255,255,255,0)');
  lg.addColorStop(0.08, withAlpha(accent, 0.35));
  lg.addColorStop(0.5, withAlpha(accent2, 0.65));
  lg.addColorStop(0.92, withAlpha(accent, 0.35));
  lg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.strokeStyle = lg; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(x0, yBase); ctx.lineTo(x1, yBase); ctx.stroke();

  // Morph: sinüzoid → chirp → sıkıştırılmış darbe
  const cyc = mod(t / 26, 1);
  const morph = cyc < 0.42 ? 0 : cyc < 0.7 ? (cyc - 0.42) / 0.28 : 1; // 0 sin, 1 chirp
  const compress = cyc >= 0.7 ? (cyc - 0.7) / 0.3 : 0;
  const sig = (u, tt) => {
    if (compress > 0) {
      // chirp → darbe: genlik bir noktada toplanır
      const center = 0.5;
      const width = lerp(0.5, 0.018, Math.min(1, compress * 1.4));
      const env = Math.exp(-Math.pow((u - center) / width, 2) * 1.4);
      const win = 14;
      const ripple = Math.sin(TAU * 7 * (u - center)) * env;
      return ripple * 1.1 + Math.sin(TAU * 3 * u - tt * 0.5) * 0.25 * (1 - compress * 0.6) * Math.sin(Math.PI * clamp(u));
    }
    const inst = lerp(3.2, 15, morph);
    const ph = (inst * u + (morph * 9 * u * u)) - tt * 0.55;
    return Math.sin(TAU * ph) * Math.sin(Math.PI * clamp(u)) ** 0.55;
  };
  for (let layer = 0; layer < 3; layer++) {
    const alpha = layer === 0 ? 0.95 : layer === 1 ? 0.22 : 0.1;
    const amp = layer === 0 ? 50 : layer === 1 ? 74 : 96;
    const lw = layer === 0 ? 2.8 : 1.3;
    ctx.save(); ctx.beginPath();
    for (let i = 0; i <= 340; i++) {
      const u = i / 340;
      const env = Math.sin(Math.PI * clamp(u)) ** 0.5;
      const y = yBase - 4 + amp * env * sig(u, t) * (layer === 0 ? 1 : 0.72);
      if (i === 0) ctx.moveTo(lerp(x0, x1, u), y); else ctx.lineTo(lerp(x0, x1, u), y);
    }
    const strokeG = ctx.createLinearGradient(x0, 0, x1, 0);
    strokeG.addColorStop(0, withAlpha(accent, 0));
    strokeG.addColorStop(0.15, withAlpha(accent, alpha));
    strokeG.addColorStop(0.5, withAlpha(accent2, alpha));
    strokeG.addColorStop(0.85, withAlpha(accent, alpha));
    strokeG.addColorStop(1, withAlpha(accent, 0));
    ctx.strokeStyle = strokeG; ctx.lineWidth = lw;
    if (layer === 0) { ctx.shadowColor = accent2; ctx.shadowBlur = 20; }
    ctx.stroke(); ctx.restore();
  }
  if (!reduced) {
    for (let i = 0; i < 7; i++) {
      const u = mod(i / 7 + t * 0.04, 1);
      const env = Math.sin(Math.PI * clamp(u)) ** 0.7;
      const px = lerp(x0, x1, u), py = yBase - 4 + 50 * env * sig(u, t);
      D.glowDot(ctx, px, py, 3.2, i % 2 ? accent : accent2, 16, 0.85 * Math.min(1, u * 9, (1 - u) * 9));
    }
  }
  // küçük faz etiketi
  const phase = compress > 0 ? 'SIKIŞTIRILMIŞ YANKI' : morph > 0.5 ? 'LFM CHIRP · DARBE SIKIŞTIRMA' : 'SİNÜZOİDAL TAŞIYICI';
  D.text(ctx, phase, x1 - 90, yBase + 92, { size: 10.5, family: 'mono', color: withAlpha(accent2, 0.5), align: 'right', ls: 1.2 });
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
  let rg = ctx.createRadialGradient(W * 0.75, H * 0.45, 0, W * 0.75, H * 0.45, 700);
  rg.addColorStop(0, withAlpha(accent2, 0.15)); rg.addColorStop(0.55, withAlpha(accent2, 0.035)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  rg = ctx.createRadialGradient(W * 0.05, H * 0.95, 0, W * 0.05, H * 0.95, 760);
  rg.addColorStop(0, withAlpha(accent, 0.16)); rg.addColorStop(0.5, withAlpha(accent, 0.04)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);

  // Izgara + nokta matrisi
  ctx.save();
  ctx.strokeStyle = 'rgba(200,220,255,0.04)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.fillStyle = 'rgba(190,225,255,0.07)';
  for (let yy = 24; yy < H; yy += 52) for (let xx = 24; xx < W; xx += 52) {
    const ex = Math.abs(xx - W / 2) / (W / 2), ey = Math.abs(yy - H / 2) / (H / 2);
    ctx.globalAlpha = clamp(0.7 - 0.45 * (ex * ex + ey * ey), 0.1, 0.7);
    ctx.beginPath(); ctx.arc(xx, yy, 1, 0, TAU); ctx.fill();
  }
  ctx.restore();

  // Sol taraf okunabilirlik perdesi
  const lgn = ctx.createLinearGradient(0, 0, W * 0.66, 0);
  lgn.addColorStop(0, 'rgba(4,7,13,0.9)');
  lgn.addColorStop(0.55, 'rgba(4,7,13,0.48)');
  lgn.addColorStop(1, 'rgba(4,7,13,0)');
  ctx.fillStyle = lgn; ctx.fillRect(0, 0, W, H);

  // Ana görsel: PPI
  drawPPI(ctx, 1215, 408, 238, t, accent, accent2, reduced);

  // Alt sinyal nehri
  drawEchoRiver(ctx, t, accent, accent2, reduced);

  // Çerçeve & köşe işaretleri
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
