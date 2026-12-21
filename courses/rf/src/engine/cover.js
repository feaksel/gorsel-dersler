// ---------------------------------------------------------------------------
// cover.js — Sıfırdan RF'e kapak animasyonu: gerçek Smith chart dönüşümü,
// dönen empedans noktası, canlı Γ/VSWR okumaları ve duran dalga şeridi.
// ---------------------------------------------------------------------------
import * as D from './draw.js';

const { W, H, TAU, clamp, lerp, withAlpha, mod } = D;

/** Normalize z = r + jx → Γ = (z−1)/(z+1) (karmaşık düzlem). */
function gammaOf(r, x) {
  const den = (r + 1) * (r + 1) + x * x;
  return [(r * r + x * x - 1) / den, (2 * x) / den];
}

// Smith chart ızgarasını gerçek koordinat dönüşümüyle çizer.
function drawSmithGrid(ctx, cx, cy, R, accent, accent2, t, reduced) {
  ctx.save();
  // Dış halka ışıması
  const halo = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, R * 1.75);
  halo.addColorStop(0, withAlpha(accent, 0.12));
  halo.addColorStop(0.55, withAlpha(accent2, 0.05));
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(cx - R * 1.9, cy - R * 1.9, R * 3.8, R * 3.8);

  // Birim disk zemini
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU);
  const bg = ctx.createRadialGradient(cx - R * 0.25, cy - R * 0.3, R * 0.1, cx, cy, R);
  bg.addColorStop(0, 'rgba(14,24,44,0.78)'); bg.addColorStop(1, 'rgba(6,11,22,0.86)');
  ctx.fillStyle = bg; ctx.fill();
  ctx.save(); ctx.clip();

  // Sabit r çemberleri: merkez r/(1+r), yarıçap 1/(1+r)
  const rVals = [0.2, 0.5, 1, 2, 5];
  rVals.forEach((r, idx) => {
    const gcx = cx + (r / (1 + r)) * R, gcy = cy;
    const rr = R / (1 + r);
    ctx.beginPath(); ctx.arc(gcx, gcy, rr, 0, TAU);
    ctx.strokeStyle = idx === 2 ? withAlpha(accent, 0.42) : withAlpha(accent, 0.19);
    ctx.lineWidth = idx === 2 ? 1.7 : 1.1;
    ctx.stroke();
  });
  // Sabit x yayları: Γ(r, x) eğrisi, r: 0 → ∞
  const xVals = [0.2, 0.5, 1, 2, 5];
  xVals.forEach((xv, idx) => {
    [xv, -xv].forEach((x) => {
      ctx.beginPath();
      let started = false;
      for (let k = 0; k <= 90; k++) {
        const u = k / 90;
        const r = u >= 0.985 ? 1e4 : Math.tan(u * Math.PI * 0.495) * 2.2;
        const [gx, gy] = gammaOf(r, x);
        const px = cx + gx * R, py = cy - gy * R;
        if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = x > 0 ? withAlpha(accent2, 0.22) : withAlpha('#7dd3fc', 0.16);
      ctx.lineWidth = idx === 2 ? 1.4 : 0.95;
      ctx.stroke();
    });
  });
  // Reel eksen
  ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy);
  ctx.strokeStyle = withAlpha('#e6f1ff', 0.3); ctx.lineWidth = 1.2; ctx.stroke();
  // Sanal eksen yayı (r=0 dış çember)
  ctx.restore();

  // Birim çember
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU);
  ctx.strokeStyle = withAlpha('#dcecff', 0.42); ctx.lineWidth = 1.8; ctx.stroke();

  // Açı tikleri
  for (let deg = -180; deg <= 180; deg += 15) {
    const a = (deg * Math.PI) / 180;
    const r1 = R + 7, r2 = R + (deg % 45 === 0 ? 17 : 12);
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
    ctx.strokeStyle = withAlpha(accent, deg % 45 === 0 ? 0.48 : 0.24);
    ctx.lineWidth = 1.1; ctx.stroke();
  }

  // Sabit |Γ| (VSWR) çemberi + jeneratöre doğru dönen nokta
  const gR = 0.46;
  ctx.beginPath(); ctx.arc(cx, cy, gR * R, 0, TAU);
  ctx.strokeStyle = withAlpha(accent, 0.4); ctx.lineWidth = 1.5; ctx.setLineDash([5, 7]); ctx.stroke(); ctx.setLineDash([]);

  // Hareketli yük noktası: sabit |Γ| çemberinde saat yönünde (jeneratöre doğru)
  const omega = reduced ? 0 : 1;
  const th = 2.25 + t * 0.34 * omega;
  const gx = gR * Math.cos(th), gy = gR * Math.sin(th);
  // İz
  for (let k = 1; k <= 22; k++) {
    const tk = th - k * 0.045;
    const px = cx + gR * Math.cos(tk) * R, py = cy - gR * Math.sin(tk) * R;
    D.circle(ctx, px, py, 3.2 * (1 - k / 30), { fill: accent, alpha: 0.5 * (1 - k / 24) });
  }
  // Yarıçap çizgisi
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + gx * R, cy - gy * R);
  ctx.strokeStyle = withAlpha(accent2, 0.45); ctx.lineWidth = 1.3; ctx.stroke();
  // Nokta + hedef halkası
  D.glowDot(ctx, cx + gx * R, cy - gy * R, 6.5, accent, 22, 1);
  D.circle(ctx, cx + gx * R, cy - gy * R, 15 + 2.5 * Math.sin(t * 2.4), { stroke: withAlpha(accent, 0.42), lw: 1.5 });

  // Merkez (50 Ω) işareti
  D.circle(ctx, cx, cy, 4, { fill: '#f5f9ff' });
  D.circle(ctx, cx, cy, 10, { stroke: withAlpha('#f5f9ff', 0.45), lw: 1.3 });
  // Kısa devre (−1) ve açık devre (+1) uçları
  D.circle(ctx, cx - R, cy, 4, { fill: accent2 });
  D.circle(ctx, cx + R, cy, 4, { fill: '#ffd166' });

  // Etiketler
  D.text(ctx, '−1  kısa', cx - R, cy + 30, { size: 11.5, family: 'mono', color: withAlpha(accent2, 0.82), align: 'center' });
  D.text(ctx, '+1  açık', cx + R, cy + 30, { size: 11.5, family: 'mono', color: 'rgba(255,209,102,0.85)', align: 'center' });
  D.text(ctx, '50 Ω', cx, cy - 18, { size: 11.5, family: 'mono', color: 'rgba(236,244,255,0.8)', align: 'center' });
  D.text(ctx, 'r = 1', cx + R * 0.5, cy - R * 0.5 + 4, { size: 10.5, family: 'mono', color: withAlpha(accent, 0.58), align: 'center' });
  D.text(ctx, 'x = +1', cx + R * 0.44, cy - R * 0.56, { size: 10.5, family: 'mono', color: withAlpha(accent2, 0.62), align: 'center' });
  D.text(ctx, 'x = −1', cx + R * 0.44, cy + R * 0.56, { size: 10.5, family: 'mono', color: withAlpha('#7dd3fc', 0.55), align: 'center' });

  // Dönen dış yay (canlı tarama)
  ctx.save();
  ctx.translate(cx, cy); ctx.rotate(t * 0.18 * omega + 0.4);
  ctx.beginPath(); ctx.arc(0, 0, R + 34, -0.55, 0.55);
  ctx.strokeStyle = withAlpha(accent, 0.5); ctx.lineWidth = 2.2; ctx.shadowColor = accent; ctx.shadowBlur = 16; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, R + 46, 2.2, 2.9);
  ctx.strokeStyle = withAlpha(accent2, 0.42); ctx.lineWidth = 1.8; ctx.stroke();
  ctx.restore();

  // Yörünge sinyal noktaları
  if (!reduced) {
    for (let i = 0; i < 3; i++) {
      const a = t * 0.42 + (i * TAU) / 3;
      const sx = cx + Math.cos(a) * (R + 34), sy = cy + Math.sin(a) * (R + 34);
      D.glowDot(ctx, sx, sy, 3.4, i % 2 ? accent2 : accent, 14, 0.85);
    }
  }
  ctx.restore();

  // Canlı okuma
  const vswr = (1 + gR) / (1 - gR);
  const z = (1 + gx) / (1 - gx); // x=0 ⇒ r; ama okuma için normalize r
  const zr = Number.isFinite(z) ? clamp(z, 0.15, 12) : 12;
  const zx = (2 * gy) / ((1 - gx) * (1 - gx) + gy * gy);
  const readX = cx + R + 34;
  D.panel(ctx, readX, cy - 86, 176, 172, { fill: 'rgba(7,12,23,0.78)', stroke: withAlpha(accent, 0.22), r: 16 });
  D.text(ctx, 'CANLI EMPEDANS', readX + 16, cy - 58, { size: 9.4, family: 'mono', weight: 600, color: accent, ls: 1.2 });
  D.text(ctx, `z = ${zr.toFixed(2)} ${zx >= 0 ? '+' : '−'} j${Math.abs(zx).toFixed(2)}`, readX + 16, cy - 28, { size: 15.5, family: 'mono', weight: 600, color: '#f5f9fe' });
  D.line(ctx, readX + 16, cy - 14, readX + 160, cy - 14, { color: 'rgba(255,255,255,0.09)', lw: 1 });
  const rows = [
    ['|Γ|', gR.toFixed(3)],
    ['VSWR', vswr.toFixed(2)],
    ['Z (50 Ω)', `${(zr * 50).toFixed(1)} Ω`],
    ['faz', `${((th * 180) / Math.PI % 360).toFixed(0)}°`],
  ];
  rows.forEach(([k, v], i) => {
    D.text(ctx, k, readX + 16, cy + 12 + i * 22, { size: 11, family: 'mono', color: 'rgba(206,223,246,0.56)' });
    D.text(ctx, v, readX + 160, cy + 12 + i * 22, { size: 12.5, family: 'mono', weight: 600, color: i === 0 ? accent : '#f3f8fe', align: 'right' });
  });
}

// Duran dalga şeridi: ileri + yansıyan dalga, akan enerji noktaları
function drawStandingWave(ctx, t, accent, accent2, reduced) {
  const y0 = 808, x0 = 70, x1 = W - 70, ww = x1 - x0;
  ctx.save();
  const g = ctx.createLinearGradient(0, 730, 0, H);
  g.addColorStop(0, 'rgba(4,7,13,0)'); g.addColorStop(1, 'rgba(4,7,13,0.66)');
  ctx.fillStyle = g; ctx.fillRect(0, 730, W, H - 730);

  // Zarf |1 + Γe^{2jβz}|
  const gr = 0.42;
  const env = (u) => Math.sqrt(1 + gr * gr + 2 * gr * Math.cos(TAU * 3 * u + t * 0.55));

  // Duran dalga zarf eğrileri
  ctx.beginPath();
  for (let i = 0; i <= 220; i++) {
    const u = i / 220, px = x0 + u * ww, py = y0 - (env(u) - 0.6) * 64;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  for (let i = 220; i >= 0; i--) {
    const u = i / 220, px = x0 + u * ww, py = y0 + (env(u) - 0.6) * 64;
    ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = withAlpha(accent2, 0.08); ctx.fill();

  // Anlık gerilim dalgası
  ctx.beginPath();
  for (let i = 0; i <= 320; i++) {
    const u = i / 320, px = x0 + u * ww;
    const ph = TAU * 4.5 * u + (reduced ? 0 : -t * 2.6);
    const py = y0 + 46 * Math.sin(ph) * env(u) * 0.72;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = withAlpha(accent, 0.86); ctx.lineWidth = 2.4;
  ctx.shadowColor = accent; ctx.shadowBlur = 16; ctx.stroke();
  ctx.shadowBlur = 0;

  // İleri giden zarflar (yavaş kayma)
  if (!reduced) {
    for (let i = 0; i < 6; i++) {
      const u = mod(i / 6 + t * 0.05, 1);
      const px = x0 + u * ww;
      const py = y0 + 46 * Math.sin(TAU * 4.5 * u - t * 2.6) * env(u) * 0.72;
      D.glowDot(ctx, px, py, 3.1, i % 2 ? accent : accent2, 14, 0.8 * Math.min(1, u * 10, (1 - u) * 10));
    }
  }
  // Ölçek etiketleri (alt sağda, başlık/buton alanından uzak)
  D.text(ctx, 'Vmax', x1, y0 - 60, { size: 9.8, family: 'mono', color: withAlpha(accent2, 0.55), align: 'right' });
  D.text(ctx, 'Vmin', x1, y0 + 78, { size: 9.8, family: 'mono', color: withAlpha(accent2, 0.55), align: 'right' });
  ctx.restore();
}

export function drawCover(canvas, t, opts = {}) {
  const { accent = '#7cc4ff', accent2 = '#b48cff', reduced = false } = opts;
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
  g.addColorStop(0, '#070d1b'); g.addColorStop(0.55, '#050913'); g.addColorStop(1, '#04070d');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  let rg = ctx.createRadialGradient(W * 0.72, H * 0.45, 0, W * 0.72, H * 0.45, 720);
  rg.addColorStop(0, withAlpha(accent2, 0.16)); rg.addColorStop(0.55, withAlpha(accent2, 0.04)); rg.addColorStop(1, 'rgba(0,0,0,0)');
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
  ctx.restore();

  // Sol okunabilirlik perdesi
  const lg = ctx.createLinearGradient(0, 0, W * 0.64, 0);
  lg.addColorStop(0, 'rgba(4,7,13,0.9)'); lg.addColorStop(0.55, 'rgba(4,7,13,0.48)'); lg.addColorStop(1, 'rgba(4,7,13,0)');
  ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);

  // Sağda gerçek Smith chart
  drawSmithGrid(ctx, 1030, 386, 252, accent, accent2, t, reduced);

  // Alt duran dalga
  drawStandingWave(ctx, t, accent, accent2, reduced);

  // İnce çerçeve & köşe işaretleri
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
