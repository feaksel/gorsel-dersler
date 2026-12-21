// ---------------------------------------------------------------------------
// cover.js — Kapak için canlı "kanal kodlama ağı + bit akışı" animasyonu
// (Tanner çizgesi halkası, akan kod bitleri, gürültüde düzeltilen hatalar)
// ---------------------------------------------------------------------------
import * as D from './draw.js';

const { W, H, TAU, clamp, mod, rand, withAlpha, roundRect, text } = D;

// Halka üzerindeki düğümler: dış halka değişken (kod biti), iç halka denetim
const VARS = Array.from({ length: 16 }, (_, i) => {
  const a = (i / 16) * TAU - Math.PI / 2;
  return { i, a, x: Math.cos(a), y: Math.sin(a), bit: i % 3 === 0 ? 1 : (i % 5 === 0 ? 1 : 0) };
});
const CHKS = Array.from({ length: 8 }, (_, i) => {
  const a = (i / 8) * TAU - Math.PI / 2 + 0.2;
  return { i, a, x: Math.cos(a) * 0.56, y: Math.sin(a) * 0.56 };
});
// Seyrek bağlantılar (her değişken 2 denetime bağlı; deterministik)
const EDGES = [];
for (let i = 0; i < VARS.length; i++) {
  const c1 = Math.floor(rand(i * 3.17 + 1.3) * 8);
  let c2 = Math.floor(rand(i * 5.21 + 7.7) * 8);
  if (c2 === c1) c2 = (c2 + 3) % 8;
  EDGES.push([i, c1], [i, c2]);
}

function drawTannerRing(ctx, cx, cy, R, t, accent, accent2, reduced) {
  const halo = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R * 1.7);
  halo.addColorStop(0, withAlpha(accent, 0.16));
  halo.addColorStop(0.45, withAlpha(accent2, 0.06));
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(cx - R * 1.9, cy - R * 1.9, R * 3.8, R * 3.8);

  // dış halkalar
  ctx.save();
  for (let k = 0; k < 3; k++) {
    ctx.beginPath(); ctx.arc(cx, cy, R * (1.0 + k * 0.09), 0, TAU);
    ctx.strokeStyle = withAlpha(k === 0 ? accent : accent2, k === 0 ? 0.3 : 0.13);
    ctx.lineWidth = k === 0 ? 1.6 : 1.1;
    ctx.setLineDash(k === 1 ? [3, 9] : []);
    ctx.stroke();
  }
  ctx.restore();
  // yavaş dönen dış ölçüm yayları
  ctx.save();
  ctx.translate(cx, cy); ctx.rotate(t * 0.09);
  for (let k = 0; k < 4; k++) {
    ctx.beginPath(); ctx.arc(0, 0, R * 1.2, k * TAU / 4 + 0.25, k * TAU / 4 + 1.05);
    ctx.strokeStyle = withAlpha(k % 2 ? accent2 : accent, 0.28 - k * 0.03);
    ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.stroke();
  }
  ctx.restore();

  // kenarlar
  const drift = Math.sin(t * 0.22) * 0.02;
  const pos = (u) => ({ x: cx + (u.x * Math.cos(drift) - u.y * Math.sin(drift)) * R, y: cy + (u.x * Math.sin(drift) + u.y * Math.cos(drift)) * R });
  EDGES.forEach(([vi, ci], idx) => {
    const v = VARS[vi], c = CHKS[ci];
    const pv = { x: v.x * R, y: v.y * R }; // drift küçük; okunurluk için sabit halka
    const pc = { x: c.x * R, y: c.y * R };
    const p1 = pos(v), p2 = { x: cx + pc.x, y: cy + pc.y };
    const mx = (p1.x + p2.x) / 2 + (p2.y - p1.y) * 0.11;
    const my = (p1.y + p2.y) / 2 - (p2.x - p1.x) * 0.11;
    ctx.save();
    ctx.strokeStyle = withAlpha(idx % 3 === 0 ? accent : accent2, 0.11);
    ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.quadraticCurveTo(mx, my, p2.x, p2.y); ctx.stroke();
    ctx.restore();
    if (!reduced) {
      const s = mod(t * 0.16 + idx * 0.137, 1);
      const m = 1 - s;
      const px = m * m * p1.x + 2 * m * s * mx + s * s * p2.x;
      const py = m * m * p1.y + 2 * m * s * my + s * s * p2.y;
      D.glowDot(ctx, px, py, 2.1, idx % 3 === 0 ? accent : accent2, 8, 0.5 * Math.min(1, s * 6, (1 - s) * 6));
    }
  });

  // içerideki dönen H matrisi (seyrek noktalar)
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.sin(t * 0.14) * 0.12);
  const cells = 7, cs = 21, gap = 5, s0 = -(cells * (cs + gap) - gap) / 2;
  const ones = [[0, 2], [0, 5], [1, 0], [1, 4], [2, 1], [2, 6], [3, 3], [4, 0], [4, 5], [5, 2], [5, 6], [6, 1], [6, 4]];
  const oneSet = new Set(ones.map(([r, c]) => `${r},${c}`));
  for (let r = 0; r < cells; r++) for (let c = 0; c < cells; c++) {
    const x = s0 + c * (cs + gap), y = s0 + r * (cs + gap);
    if (oneSet.has(`${r},${c}`)) {
      const ph = Math.sin(t * 1.1 + r * 0.7 + c * 0.5);
      roundRect(ctx, x, y, cs, cs, 5);
      ctx.fillStyle = withAlpha((r + c) % 3 === 0 ? accent2 : accent, 0.35 + 0.35 * (0.5 + 0.5 * ph));
      ctx.fill();
      ctx.strokeStyle = withAlpha('#ffffff', 0.22); ctx.lineWidth = 1; ctx.stroke();
    } else {
      roundRect(ctx, x, y, cs, cs, 5);
      ctx.fillStyle = 'rgba(255,255,255,0.035)';
      ctx.fill();
    }
  }
  ctx.restore();

  // denetim düğümleri (iç halka)
  CHKS.forEach((c, i) => {
    const p = pos(c);
    const pul = 0.55 + 0.45 * Math.sin(t * 1.4 + i * 0.9);
    D.circle(ctx, p.x, p.y, 12, { fill: withAlpha('#07101c', 0.92), stroke: withAlpha(accent2, 0.55 + 0.25 * pul), lw: 1.6 });
    D.circle(ctx, p.x, p.y, 4.2, { fill: withAlpha(accent2, 0.65 + 0.3 * pul) });
  });
  // değişken düğümleri (dış halka)
  VARS.forEach((v, i) => {
    const p = pos(v);
    const pul = 0.5 + 0.5 * Math.sin(t * 1.25 + i * 0.8);
    const col = v.bit ? accent : accent2;
    D.glowDot(ctx, p.x, p.y, 7 + pul * 1.6, col, 16, 0.95);
    D.circle(ctx, p.x, p.y, 12.5, { fill: withAlpha('#07101c', 0.94), stroke: withAlpha(col, 0.8), lw: 1.8 });
    text(ctx, String(v.bit), p.x, p.y + 1.5, { size: 12.5, family: 'mono', weight: 700, color: '#f6faff', align: 'center', baseline: 'middle' });
  });
}

function hash01(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function drawBitStream(ctx, t, accent, accent2, reduced) {
  const y = 742, x0 = 640, x1 = 1560, cell = 34, gap = 7;
  const total = cell + gap;
  const n = Math.ceil((x1 - x0) / total) + 2;
  const scroll = t * 46; // px/s → sürekli akan bitler
  const noiseX0 = 790, noiseX1 = 1010, correctX = 1120;
  // akış hattı
  const lg = ctx.createLinearGradient(x0, 0, x1, 0);
  lg.addColorStop(0, 'rgba(5,9,16,0)'); lg.addColorStop(0.18, withAlpha(accent, 0.25)); lg.addColorStop(0.5, withAlpha(accent2, 0.4)); lg.addColorStop(0.9, withAlpha(accent, 0.3)); lg.addColorStop(1, 'rgba(5,9,16,0)');
  ctx.save(); ctx.strokeStyle = lg; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x0, y - 28); ctx.lineTo(x1, y - 28); ctx.moveTo(x0, y + 28); ctx.lineTo(x1, y + 28); ctx.stroke(); ctx.restore();
  // gürültü bölgesi işareti
  ctx.save();
  const nzg = ctx.createLinearGradient(noiseX0, 0, noiseX1, 0);
  nzg.addColorStop(0, 'rgba(251,113,133,0)'); nzg.addColorStop(0.5, 'rgba(251,113,133,0.13)'); nzg.addColorStop(1, 'rgba(251,113,133,0)');
  ctx.fillStyle = nzg; ctx.fillRect(noiseX0, y - 34, noiseX1 - noiseX0, 68);
  ctx.restore();
  const inv = (i) => i - Math.floor(scroll / total);
  const first = inv(0) - 1;
  for (let k = 0; k < n + 1; k++) {
    const idx = first + k;
    const x = x0 + (idx * total + scroll) - Math.floor(scroll / total) * 0 + (scroll % total) - ((scroll % total));
    // basitçe: ekran x'i = x0 + k*total - (scroll % total)
    const sx = x0 + k * total - (scroll % total);
    if (sx < x0 - total || sx > x1) continue;
    const id = idx + Math.floor(scroll / 700);
    const bit = hash01(id * 1.31 + 5.7) > 0.5 ? 1 : 0;
    const inNoise = sx + cell / 2 > noiseX0 && sx + cell / 2 < noiseX1;
    const after = sx > correctX;
    const flipSeed = hash01(id * 2.17 + 9.1);
    const isErr = inNoise && flipSeed > 0.62;
    const corrected = after && hash01(id * 2.17 + 9.1) > 0.62;
    let col = accent, shown = bit, err = false;
    if (isErr) { col = '#fb7185'; err = true; shown = 1 - bit; }
    else if (corrected) { col = '#fbbf24'; shown = bit; }
    else if (inNoise) { col = accent2; }
    const fade = clamp(Math.min((sx - x0) / 70, (x1 - sx) / 70), 0, 1);
    D.roundRect(ctx, sx, y - 17, cell, 34, 8);
    ctx.save(); ctx.globalAlpha *= fade;
    ctx.fillStyle = withAlpha(col, err ? 0.28 : 0.1); ctx.fill();
    ctx.strokeStyle = withAlpha(col, err ? 0.95 : 0.45); ctx.lineWidth = err ? 1.8 : 1.2; ctx.stroke();
    text(ctx, String(shown), sx + cell / 2, y + 1, { size: 17, family: 'mono', weight: 700, color: err ? '#ffe4e6' : '#f2f8ff', align: 'center', baseline: 'middle' });
    if (isErr) {
      // kırmızı hata kıvılcımı
      const sp = 0.5 + 0.5 * Math.sin(t * 7 + id);
      D.circle(ctx, sx + cell / 2, y - 17, 2.4 + sp * 1.4, { fill: withAlpha('#fb7185', 0.65 + 0.3 * sp) });
    }
    ctx.restore();
  }
  // düzeltme kapısı (tarayıcı dikey ışık)
  const gx = correctX;
  const gg = ctx.createLinearGradient(gx - 16, 0, gx + 16, 0);
  gg.addColorStop(0, 'rgba(251,191,36,0)'); gg.addColorStop(0.5, 'rgba(251,191,36,0.34)'); gg.addColorStop(1, 'rgba(251,191,36,0)');
  ctx.save(); ctx.fillStyle = gg; ctx.fillRect(gx - 16, y - 34, 32, 68); ctx.restore();
  text(ctx, 'GÜRÜLTÜ', (noiseX0 + noiseX1) / 2, y + 48, { size: 10, family: 'mono', weight: 600, color: 'rgba(251,113,133,0.72)', align: 'center', ls: 1.4 });
  text(ctx, 'DÜZELTME', gx, y + 48, { size: 10, family: 'mono', weight: 600, color: 'rgba(251,191,36,0.72)', align: 'center', ls: 1.4 });
  // sürekli akış noktaları (alt çizgi üzerinde)
  if (!reduced) {
    for (let i = 0; i < 6; i++) {
      const u = mod(t * 0.055 + i / 6, 1);
      const px = x0 + 20 + u * (x1 - x0 - 40);
      D.glowDot(ctx, px, y + 66, 2.2, i % 2 ? accent2 : accent, 10, 0.5 * Math.min(1, u * 8, (1 - u) * 8));
    }
  }
}

export function drawCover(canvas, t, opts = {}) {
  const { accent = '#6ee7b7', accent2 = '#5ad7e8', reduced = false } = opts;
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
  g.addColorStop(0, '#070d18');
  g.addColorStop(0.55, '#050912');
  g.addColorStop(1, '#04070d');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  let rg = ctx.createRadialGradient(W * 0.78, H * 0.36, 0, W * 0.78, H * 0.36, 640);
  rg.addColorStop(0, withAlpha(accent, 0.14)); rg.addColorStop(0.55, withAlpha(accent, 0.035)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  rg = ctx.createRadialGradient(W * 0.05, H * 0.95, 0, W * 0.05, H * 0.95, 760);
  rg.addColorStop(0, withAlpha(accent2, 0.14)); rg.addColorStop(0.5, withAlpha(accent2, 0.04)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);

  // Izgara
  ctx.save();
  ctx.strokeStyle = 'rgba(200,225,255,0.04)'; ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.strokeStyle = withAlpha(accent2, 0.06);
  for (let y = 150; y < H; y += 230) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  // nokta matrisi (sağ yarı)
  ctx.fillStyle = 'rgba(210,232,255,0.06)';
  for (let y = 26; y < H; y += 46) for (let x = 60; x < W; x += 46) {
    if (x < 620) continue;
    ctx.beginPath(); ctx.arc(x, y, 1.05, 0, TAU); ctx.fill();
  }
  ctx.restore();

  // Sol tarafta başlık için koyu okunabilirlik perdesi
  const lg = ctx.createLinearGradient(0, 0, W * 0.66, 0);
  lg.addColorStop(0, 'rgba(4,7,13,0.9)');
  lg.addColorStop(0.55, 'rgba(4,7,13,0.56)');
  lg.addColorStop(1, 'rgba(4,7,13,0)');
  ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);

  // Tanner halkası
  drawTannerRing(ctx, 1225, 352, 208, t, accent, accent2, reduced);
  // akan bit hattı
  drawBitStream(ctx, t, accent, accent2, reduced);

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
