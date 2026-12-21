// ---------------------------------------------------------------------------
// cover.js — Kapak ekranı: canlı osiloskop + spektrum + Smith şeridi
// ---------------------------------------------------------------------------
import * as D from './draw.js';

const { W, H, TAU, clamp, lerp, withAlpha, mod } = D;

function drawScope(ctx, t, accent, accent2, reduced) {
  const x = 976, y = 166, w = 508, h = 300;
  // Gövde
  D.panel(ctx, x - 26, y - 22, w + 52, h + 76, {
    r: 26, fill: 'rgba(8,13,24,0.9)', stroke: 'rgba(255,255,255,0.16)', lw: 1.6, shadow: true,
  });
  D.roundRect(ctx, x - 10, y - 8, w + 20, h + 16, 14);
  ctx.strokeStyle = withAlpha(accent, 0.28); ctx.lineWidth = 1.2; ctx.stroke();

  // Ekran zemini
  const sg = ctx.createLinearGradient(x, y, x, y + h);
  sg.addColorStop(0, '#071322'); sg.addColorStop(1, '#040b15');
  ctx.save();
  D.roundRect(ctx, x, y, w, h, 10); ctx.clip();
  ctx.fillStyle = sg; ctx.fillRect(x, y, w, h);

  // Izgara (8 dikey × 10 yatay bölme)
  const cols = 10, rows = 8;
  ctx.strokeStyle = 'rgba(120,190,220,0.14)'; ctx.lineWidth = 1;
  for (let i = 1; i < cols; i++) { const gx = x + (w * i) / cols; ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke(); }
  for (let j = 1; j < rows; j++) { const gy = y + (h * j) / rows; ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(120,190,220,0.22)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2); ctx.stroke();

  // Taranan ışık
  if (!reduced) {
    const sx = x + mod(t * 0.16, 1) * w;
    const lg = ctx.createLinearGradient(sx - 90, 0, sx + 20, 0);
    lg.addColorStop(0, withAlpha(accent2, 0)); lg.addColorStop(1, withAlpha(accent2, 0.075));
    ctx.fillStyle = lg; ctx.fillRect(sx - 90, y, 110, h);
  }

  // CH1 sinüzoid + hafif harmonik, canlı faz
  const cy = y + h * 0.5;
  const ph = t * 1.35;
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i <= 260; i++) {
    const u = i / 260;
    const env = 0.86 + 0.14 * Math.sin(TAU * (u * 0.9 - t * 0.14));
    const v = Math.sin(TAU * (u * 2.35 - t * 0.3)) + 0.12 * Math.sin(TAU * (u * 7.05 - t * 0.9) + 0.7);
    const px = x + u * w;
    const py = cy - v * env * (h * 0.21);
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = accent; ctx.lineWidth = 3; ctx.lineJoin = 'round';
  ctx.shadowColor = accent; ctx.shadowBlur = 18; ctx.stroke();
  ctx.shadowBlur = 0;

  // CH2 ikinci iz (gürültülü darbe dizisi)
  ctx.beginPath();
  for (let i = 0; i <= 200; i++) {
    const u = i / 200;
    const base = Math.tanh(Math.sin(TAU * (u * 3.2 - t * 0.25)) * 5) * 0.42;
    const harm = Math.sin(TAU * u * 9 - t * 1.3) * 0.07;
    const px = x + u * w;
    const py = y + h * 0.7 - (base + harm) * (h * 0.2);
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = withAlpha(accent2, 0.72); ctx.lineWidth = 1.8; ctx.stroke();

  // İmleç çizgileri (canlı)
  const cx1 = x + w * (0.32 + 0.04 * Math.sin(t * 0.5));
  const cx2 = x + w * (0.68 + 0.03 * Math.cos(t * 0.42));
  ctx.setLineDash([5, 6]);
  ctx.strokeStyle = withAlpha(accent2, 0.5); ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(cx1, y); ctx.lineTo(cx1, y + h); ctx.moveTo(cx2, y); ctx.lineTo(cx2, y + h); ctx.stroke();
  ctx.setLineDash([]);
  D.tag(ctx, cx1 + 8, y + 52, `Δt ${(Math.abs(cx2 - cx1) / (w / cols) * 0.5).toFixed(2)} ms`, { color: '#dff6fb', bg: withAlpha(accent2, 0.16), border: withAlpha(accent2, 0.4), size: 10, padX: 7, padY: 4, r: 5 });

  // Üst HUD şeridi
  ctx.fillStyle = 'rgba(4,10,18,0.68)'; ctx.fillRect(x, y, w, 34);
  D.text(ctx, 'TEK', x + 14, y + 22, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1 });
  D.text(ctx, '• RUN', x + 54, y + 22, { size: 10.5, family: 'mono', weight: 600, color: '#7ef0a7' });
  D.text(ctx, 'CH1 2.00 V/div   CH2 500 mV/div   1.00 ms/div', x + w - 12, y + 22, { size: 9.6, family: 'mono', weight: 500, color: 'rgba(214,236,250,0.72)', align: 'right' });

  // Ölçüm kutusu (sağ üst)
  D.panel(ctx, x + w - 142, y + 44, 130, 74, { r: 8, fill: 'rgba(3,9,16,0.78)', stroke: withAlpha(accent, 0.28), lw: 1 });
  D.text(ctx, 'Vpp', x + w - 132, y + 62, { size: 9, family: 'mono', color: 'rgba(204,226,244,0.62)', ls: 0.6 });
  D.text(ctx, `${(4.0 + 0.02 * Math.sin(t * 0.9)).toFixed(2)} V`, x + w - 22, y + 66, { size: 17, family: 'mono', weight: 700, color: accent, align: 'right' });
  D.text(ctx, 'f', x + w - 132, y + 86, { size: 9, family: 'mono', color: 'rgba(204,226,244,0.62)', ls: 0.6 });
  D.text(ctx, '1.000 kHz', x + w - 22, y + 90, { size: 13, family: 'mono', weight: 600, color: '#eaf6ff', align: 'right' });
  D.text(ctx, `${(ph * 0 + 12.5).toFixed(1)} °C`, x + w - 132, y + 108, { size: 9, family: 'mono', color: 'rgba(204,226,244,0.42)' });
  D.text(ctx, 'TRIG ↑ 0.00 V', x + w - 22, y + 108, { size: 9.5, family: 'mono', color: withAlpha(accent2, 0.85), align: 'right' });

  ctx.restore();
  ctx.restore();

  // Düğmeler (alt panel)
  for (let i = 0; i < 4; i++) {
    const bx = x + 12 + i * 34, by = y + h + 26;
    D.circle(ctx, bx, by, 8, { fill: 'rgba(255,255,255,0.05)', stroke: 'rgba(255,255,255,0.16)', lw: 1.2 });
    D.line(ctx, bx, by, bx + Math.cos(t * 0.2 + i) * 4.5, by + Math.sin(t * 0.2 + i) * 4.5, { color: withAlpha(accent, 0.65), lw: 1.6 });
  }
  D.text(ctx, 'SINIF I · 100 MHz · 1 GSa/s', x + w - 12, y + h + 31, { size: 9.5, family: 'mono', weight: 500, color: 'rgba(200,220,240,0.45)', align: 'right' });
}

function drawSpectrum(ctx, t, accent, accent2, reduced) {
  const x = 944, y = 540, w = 350, h = 128;
  D.panel(ctx, x, y, w, h, { r: 14, fill: 'rgba(7,12,22,0.86)', stroke: 'rgba(255,255,255,0.12)', lw: 1.2, shadow: true });
  D.text(ctx, 'SPEKTRUM', x + 12, y + 18, { size: 9, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  D.text(ctx, 'RBW 10 kHz · REF 0 dBm', x + w - 10, y + 18, { size: 8.6, family: 'mono', color: 'rgba(206,228,246,0.5)', align: 'right' });
  const bx = x + 12, by = y + 30, bw = w - 24, bh = h - 44;
  // Izgara
  ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
  for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(bx, by + (bh * i) / 4); ctx.lineTo(bx + bw, by + (bh * i) / 4); ctx.stroke(); }
  // Taban gürültüsü + iki ton + harmonik
  const bins = 96;
  for (let i = 0; i < bins; i++) {
    const u = i / (bins - 1);
    const noise = 0.1 + 0.045 * Math.sin(i * 12.7 + t * 3.1) + 0.035 * Math.sin(i * 5.3 - t * 2.2);
    const peak = (c, wd, hh) => hh * Math.exp(-((u - c) ** 2) / (wd * wd));
    let v = noise + peak(0.3, 0.022, 0.72) + peak(0.62, 0.018, 0.46) + peak(0.86, 0.014, 0.22);
    v = clamp(v, 0.04, 0.94);
    const bheight = v * bh;
    const col = v > 0.55 ? accent : withAlpha(accent2, 0.78);
    ctx.fillStyle = col;
    ctx.fillRect(bx + (i / bins) * bw + 0.6, by + bh - bheight, bw / bins - 1.2, bheight);
  }
  D.text(ctx, '1.000 GHz', bx + bw * 0.3, y + h - 4, { size: 8.4, family: 'mono', color: withAlpha(accent, 0.85), align: 'center' });
  D.text(ctx, '1.002 GHz', bx + bw * 0.62, y + h - 4, { size: 8.4, family: 'mono', color: withAlpha(accent2, 0.8), align: 'center' });
}

function drawSmithMini(ctx, cx, cy, R, t, accent, accent2, reduced) {
  // Dış halka
  D.circle(ctx, cx, cy, R + 16, { fill: 'rgba(6,11,21,0.72)', stroke: 'rgba(255,255,255,0.13)', lw: 1.4 });
  D.circle(ctx, cx, cy, R, { stroke: withAlpha(accent2, 0.36), lw: 2 });
  // Smith eş direnç/empedans yayları
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip();
  for (let i = 0; i < 5; i++) {
    const r = (i + 1) / 5;
    const ccx = cx + R * (r / (1 + r));
    D.circle(ctx, ccx, cy, (R / (1 + r)) * 1.0, { stroke: withAlpha(accent2, 0.16), lw: 1 });
    D.circle(ctx, cx - R, cy + (i - 2) * R * 0.38, R * 1.2, { stroke: withAlpha(accent, 0.09), lw: 1 });
  }
  D.line(ctx, cx - R, cy, cx + R, cy, { color: 'rgba(255,255,255,0.18)', lw: 1 });
  // Yük noktası yörüngesi (75 Ω + reaktans salınımı → merkeze doğru eşleme)
  const s = reduced ? 0.5 : 0.5 + 0.5 * Math.sin(t * 0.45);
  const gx = lerp(cx - R * 0.42, cx + R * 0.18, s);
  const gy = cy + Math.sin(t * 0.6) * R * 0.12 * (1 - s * 0.4);
  // Eşleme yayı
  ctx.strokeStyle = withAlpha(accent, 0.55); ctx.lineWidth = 1.8; ctx.setLineDash([4, 4]);
  ctx.beginPath(); ctx.moveTo(cx - R * 0.42, cy); ctx.quadraticCurveTo(cx - R * 0.1, cy - R * 0.5, gx, gy); ctx.stroke();
  ctx.setLineDash([]);
  D.glowDot(ctx, gx, gy, 5.5, accent, 16, 1);
  D.glowDot(ctx, cx, cy, 3.2, accent2, 10, 0.9);
  // Dönen tarama ibresi
  if (!reduced) {
    const a = t * 0.7;
    D.line(ctx, cx, cy, cx + Math.cos(a) * R, cy + Math.sin(a) * R, { color: withAlpha(accent2, 0.25), lw: 1.2 });
  }
  ctx.restore();
  D.tag(ctx, cx, cy + R + 34, 'S11  0.447 ∠ 26.6°', { color: '#eaf7ff', bg: 'rgba(7,13,23,0.85)', border: withAlpha(accent2, 0.34), size: 9.4, padX: 8, padY: 4.5, r: 6, align: 'center' });
}

function drawRiver(ctx, t, accent, accent2, reduced) {
  const yBase = 842, x0 = 70, x1 = W - 70, ww = x1 - x0;
  ctx.save();
  const lg = ctx.createLinearGradient(x0, 0, x1, 0);
  lg.addColorStop(0, 'rgba(255,255,255,0)');
  lg.addColorStop(0.1, withAlpha(accent, 0.42));
  lg.addColorStop(0.5, withAlpha(accent2, 0.72));
  lg.addColorStop(0.9, withAlpha(accent, 0.42));
  lg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.strokeStyle = lg; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(x0, yBase); ctx.lineTo(x1, yBase); ctx.stroke();

  // Modülasyonlu taşıyıcı → kuantize darbe dizisi → göz diyagramı
  for (let layer = 0; layer < 3; layer++) {
    const alpha = layer === 0 ? 0.95 : layer === 1 ? 0.22 : 0.11;
    const amp = layer === 0 ? 24 : layer === 1 ? 38 : 52;
    const lw = layer === 0 ? 2.8 : 1.4;
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i <= 320; i++) {
      const u = i / 320;
      const env = Math.sin(Math.PI * clamp(u)) ** 0.68;
      const ph = u * 6.0 - t * 0.42;
      const carrier = Math.sin(TAU * ph);
      const dig = Math.tanh(Math.sin(TAU * (u * 3.0 - t * 0.08)) * 5) * 0.72;
      const blend = 0.5 + 0.5 * Math.sin(t * 0.21);
      const v = lerp(carrier, dig, 0.34 + 0.28 * blend) * (0.9 + 0.1 * Math.sin(TAU * u * 1.7 + t * 0.3));
      const y = yBase - 4 + amp * env * v * (layer === 0 ? 1 : 0.72);
      if (i === 0) ctx.moveTo(x0, y); else ctx.lineTo(lerp(x0, x1, u), y);
    }
    const sg = ctx.createLinearGradient(x0, 0, x1, 0);
    sg.addColorStop(0, withAlpha(accent, 0)); sg.addColorStop(0.15, withAlpha(accent, alpha));
    sg.addColorStop(0.5, withAlpha(accent2, alpha)); sg.addColorStop(0.85, withAlpha(accent, alpha)); sg.addColorStop(1, withAlpha(accent, 0));
    ctx.strokeStyle = sg; ctx.lineWidth = lw;
    if (layer === 0) { ctx.shadowColor = accent2; ctx.shadowBlur = 20; }
    ctx.stroke(); ctx.restore();
  }
  if (!reduced) {
    for (let i = 0; i < 8; i++) {
      const u = mod(i / 8 + t * 0.04, 1);
      const env = Math.sin(Math.PI * clamp(u)) ** 0.8;
      const ph = u * 6.0 - t * 0.42;
      const y = yBase - 4 + 24 * env * Math.sin(TAU * ph);
      D.glowDot(ctx, lerp(x0, x1, u), y, 3.0, i % 2 ? accent : accent2, 14, 0.8 * Math.min(1, u * 9, (1 - u) * 9));
    }
  }
  ctx.restore();
}

export function drawCover(canvas, t, opts = {}) {
  const { accent = '#ffd166', accent2 = '#5ad7e8', reduced = false } = opts;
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
  g.addColorStop(0, '#070c18'); g.addColorStop(0.55, '#050912'); g.addColorStop(1, '#04070d');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  let rg = ctx.createRadialGradient(W * 0.76, H * 0.44, 0, W * 0.76, H * 0.44, 720);
  rg.addColorStop(0, withAlpha(accent2, 0.15)); rg.addColorStop(0.55, withAlpha(accent2, 0.04)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  rg = ctx.createRadialGradient(W * 0.05, H * 0.95, 0, W * 0.05, H * 0.95, 760);
  rg.addColorStop(0, withAlpha(accent, 0.15)); rg.addColorStop(0.5, withAlpha(accent, 0.04)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);

  // Izgara
  ctx.save();
  ctx.strokeStyle = 'rgba(200,220,255,0.045)'; ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.strokeStyle = withAlpha(accent2, 0.07);
  for (let y = 140; y < H; y += 240) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.restore();

  // Sol okunabilirlik perdesi
  const lg = ctx.createLinearGradient(0, 0, W * 0.64, 0);
  lg.addColorStop(0, 'rgba(4,7,13,0.9)'); lg.addColorStop(0.55, 'rgba(4,7,13,0.5)'); lg.addColorStop(1, 'rgba(4,7,13,0)');
  ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);

  // Sağdaki enstrüman kümesi
  drawSmithMini(ctx, 1420, 598, 64, t, accent, accent2, reduced);
  drawScope(ctx, t, accent, accent2, reduced);
  drawSpectrum(ctx, t, accent, accent2, reduced);

  // Alt canlı sinyal şeridi
  drawRiver(ctx, t, accent, accent2, reduced);

  // Köşe HUD etiketi
  if (!reduced) {
    const blip = 0.55 + 0.45 * Math.sin(t * 2.2);
    D.glowDot(ctx, 1034, 520, 3.2, accent, 12, blip);
  }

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
