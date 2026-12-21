// ---------------------------------------------------------------------------
// cover.js — Kapak ekranı için canlı "kök yer eğrisi + basamak cevabı" animasyonu
// Sağda s-düzleminde kazançla ilerleyen kapalı çevrim kutupları ve açık çevrim
// kutup-sıfır haritası; altta zamanla ilerleyen referans/basamak cevabı şeridi.
// ---------------------------------------------------------------------------
import * as D from './draw.js';

const { W, H, TAU, clamp, lerp, withAlpha, mod } = D;

// Karmaşık kök bulucu (Durand–Kerner) — 1/(s(s+2)(s+4)) + K karakteristiği
function roots(coeffs) {
  // coeffs: [a_n ... a_0]
  let c = coeffs.map((v) => v / coeffs[0]);
  const n = c.length - 1;
  let r = [];
  for (let i = 0; i < n; i++) {
    const a = TAU * i / n + 0.4;
    r.push({ re: Math.cos(a) * (1.2 + i * 0.15), im: Math.sin(a) * (1.2 + i * 0.15) });
  }
  const cmul = (a, b) => ({ re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re });
  const csub = (a, b) => ({ re: a.re - b.re, im: a.im - b.im });
  const cdiv = (a, b) => {
    const d = b.re * b.re + b.im * b.im || 1e-9;
    return { re: (a.re * b.re + a.im * b.im) / d, im: (a.im * b.re - a.re * b.im) / d };
  };
  for (let it = 0; it < 60; it++) {
    for (let i = 0; i < n; i++) {
      let p = { re: c[0], im: 0 };
      for (let k = 1; k <= n; k++) p = { re: p.re * r[i].re - p.im * r[i].im + c[k], im: p.re * r[i].im + p.im * r[i].re };
      let den = { re: 1, im: 0 };
      for (let j = 0; j < n; j++) if (j !== i) den = cmul(den, csub(r[i], r[j]));
      r[i] = csub(r[i], cdiv(p, den));
    }
  }
  return r;
}

// rlocus örnekleri: K ∈ [0, 70], payda s(s+2)(s+4) = s³+6s²+8s
const KMAX = 70, STEPS = 70;
const RL = [];
for (let i = 0; i <= STEPS; i++) {
  const K = (i / STEPS) * KMAX;
  RL.push(roots([1, 6, 8, K]));
}

// s-düzlemi eşlemesi
const CX = 1150, CY = 420, SC = 57;
const sx = (re) => CX + re * SC;
const sy = (im) => CY - im * SC;

function drawSPlane(ctx, t, accent, accent2, reduced) {
  // Sol yarı düzlem (kararlı bölge) hafif vurgu
  ctx.save();
  ctx.beginPath(); ctx.rect(CX - 5.4 * SC, CY - 4.4 * SC, 5.4 * SC, 8.8 * SC);
  const g = ctx.createLinearGradient(CX - 5.4 * SC, 0, CX, 0);
  g.addColorStop(0, withAlpha(accent, 0.0));
  g.addColorStop(1, withAlpha(accent, 0.11));
  ctx.fillStyle = g; ctx.fill();
  ctx.restore();

  // Izgara (tam sayı çizgileri)
  ctx.save();
  ctx.strokeStyle = 'rgba(200,220,255,0.055)'; ctx.lineWidth = 1;
  for (let re = -5; re <= 2; re++) { ctx.beginPath(); ctx.moveTo(sx(re), CY - 4.3 * SC); ctx.lineTo(sx(re), CY + 4.3 * SC); ctx.stroke(); }
  for (let im = -4; im <= 4; im++) { ctx.beginPath(); ctx.moveTo(CX - 5.4 * SC, sy(im)); ctx.lineTo(CX + 2.1 * SC, sy(im)); ctx.stroke(); }
  ctx.restore();

  // Eksenler — net etiketli: Re ve Im
  ctx.save();
  ctx.strokeStyle = 'rgba(226,238,253,0.55)'; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(CX - 5.3 * SC, CY); ctx.lineTo(CX + 2.05 * SC, CY); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(CX, CY + 4.25 * SC); ctx.lineTo(CX, CY - 4.25 * SC); ctx.stroke();
  // Ok başları
  const ah = (x, y, dx, dy) => { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 10 * dx - 5 * dy, y - 10 * dy + 5 * dx); ctx.lineTo(x - 10 * dx + 5 * dy, y - 10 * dy - 5 * dx); ctx.closePath(); ctx.fillStyle = 'rgba(226,238,253,0.6)'; ctx.fill(); };
  ah(CX + 2.05 * SC, CY, 1, 0); ah(CX, CY - 4.25 * SC, 0, -1);
  ctx.restore();
  D.text(ctx, 'Re', CX + 2.05 * SC + 10, CY + 5, { size: 15, family: 'mono', weight: 600, color: 'rgba(230,240,252,0.72)' });
  D.text(ctx, 'Im', CX + 12, CY - 4.25 * SC - 6, { size: 15, family: 'mono', weight: 600, color: 'rgba(230,240,252,0.72)' });
  D.text(ctx, 'jω', CX + 14, CY - 3.25 * SC, { size: 13, family: 'mono', weight: 600, color: withAlpha(accent2, 0.85) });
  // Gerçek eksen sayıları
  [-4, -2, 2].forEach((re) => {
    D.line(ctx, sx(re), CY - 4, sx(re), CY + 4, { color: 'rgba(226,238,253,0.5)', lw: 1.4 });
    D.text(ctx, String(re), sx(re), CY + 20, { size: 11.5, family: 'mono', color: 'rgba(210,224,244,0.5)', align: 'center' });
  });
  // jω eksen işaretleri ±2, ±4
  [2, 4].forEach((im) => {
    [im, -im].forEach((v) => {
      D.line(ctx, CX - 4, sy(v), CX + 4, sy(v), { color: 'rgba(226,238,253,0.5)', lw: 1.4 });
      D.text(ctx, `${v > 0 ? '' : '−'}j${Math.abs(v)}`, CX - 12, sy(v) + 4, { size: 11, family: 'mono', color: withAlpha(accent2, 0.62), align: 'right' });
    });
  });
  // Kararlılık sınırı notu
  D.text(ctx, 'KARARLI BÖLGE  Re < 0', CX - 5.15 * SC, CY - 4.0 * SC, { size: 10.5, family: 'mono', weight: 600, color: withAlpha(accent, 0.68), ls: 1.4 });
  D.text(ctx, 's-DÜZLEMİ', CX + 2.0 * SC, CY - 4.0 * SC, { size: 11, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.55)', align: 'right', ls: 1.3 });

  // Kök yer eğrisi dalları (statik soluk iz + akış)
  ctx.save();
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = withAlpha(accent, 0.52);
  for (let b = 0; b < 3; b++) {
    ctx.beginPath();
    for (let i = 0; i <= STEPS; i++) {
      const p = RL[i][b];
      if (i === 0) ctx.moveTo(sx(p.re), sy(p.im)); else ctx.lineTo(sx(p.re), sy(p.im));
    }
    ctx.stroke();
  }
  ctx.restore();

  // K(t): sinüs benzeri yumuşak tarama; sanal eksen geçişi (K=48) civarında özel işaret
  const kFrac = reduced ? 0.62 : 0.5 - 0.42 * Math.cos(t * 0.34);
  const K = kFrac * KMAX;
  // Derece işaretli kazanç oku (renkli yay)
  const idx = Math.min(STEPS, Math.round((K / KMAX) * STEPS));
  const cur = RL[idx];
  // Dallar üzerinde parlayan kutuplar
  for (let b = 0; b < 3; b++) {
    const p = cur[b];
    const isR = p.re > 0.02;
    const col = isR ? '#ff7a8a' : (b === 1 ? accent : accent2);
    D.circle(ctx, sx(p.re), sy(p.im), 14, { fill: withAlpha(col, 0.12), stroke: withAlpha(col, 0.36), lw: 1.2 });
    D.glowDot(ctx, sx(p.re), sy(p.im), 6.2, col, 20, 1);
  }
  // Açık çevrim kutupları (×) ve sanal eksen geçiş halkası
  [0, -2, -4].forEach((re) => {
    const x = sx(re), y = CY;
    D.line(ctx, x - 7, y - 7, x + 7, y + 7, { color: '#f4f8ff', lw: 2.6 });
    D.line(ctx, x - 7, y + 7, x + 7, y - 7, { color: '#f4f8ff', lw: 2.6 });
  });
  // K = 48 sanal eksen geçişi işareti
  const wc = Math.sqrt(8);
  [wc, -wc].forEach((im) => {
    D.circle(ctx, CX, sy(im), 11 + 1.5 * Math.sin(t * 2.2), { stroke: withAlpha('#ffb86b', 0.85), lw: 2 });
    D.glowDot(ctx, CX, sy(im), 4.2, '#ffb86b', 16, 1);
  });
  D.tag(ctx, cxTag(), sy(wc) - 44, 'K = 48 · s = ±j2,83', { color: '#ffd9a8', bg: 'rgba(8,13,24,0.86)', border: withAlpha('#ffb86b', 0.42), size: 11.5, padX: 9, padY: 5, align: 'center' });

  // Kazanç göstergesi (sağ üst)
  const bx = CX + 0.95 * SC, by = CY + 3.3 * SC;
  D.text(ctx, `K = ${K.toFixed(1).replace('.', ',')}`, bx, by, { size: 14, family: 'mono', weight: 600, color: '#f4f8ff', align: 'right' });
  D.roundRect(ctx, bx - 150, by + 9, 150, 4, 2); ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fill();
  const kg = ctx.createLinearGradient(bx - 150, 0, bx, 0); kg.addColorStop(0, accent2); kg.addColorStop(0.7, accent); kg.addColorStop(1, '#ff9a8a');
  D.roundRect(ctx, bx - 150, by + 9, Math.max(3, 150 * kFrac), 4, 2); ctx.fillStyle = kg; ctx.fill();

  // Yörünge parçacıkları (dallar boyunca akan enerji)
  if (!reduced) {
    for (let j = 0; j < 3; j++) {
      const s = mod(t * 0.11 + j * 0.27, 1);
      const k = Math.round(s * STEPS);
      const p = RL[k][j];
      D.glowDot(ctx, sx(p.re), sy(p.im), 2.8, '#ffffff', 10, 0.55 * Math.min(1, s * 8, (1 - s) * 8));
    }
  }
}
function cxTag() { return CX - 1.25 * SC; }

function drawStepStrip(ctx, t, accent, accent2, reduced) {
  const x0 = 850, x1 = 1512, baseY = 790, topY = 742;
  const xt0 = 1050, xt1 = x1 - 54, ww = xt1 - xt0;
  // alt çizgi + ızgara
  ctx.save();
  ctx.strokeStyle = withAlpha(accent2, 0.24); ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(x0 - 8, baseY + 28); ctx.lineTo(x1, baseY + 28); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.055)';
  for (let i = 1; i < 6; i++) { const gx = xt0 + (ww * i) / 6; ctx.beginPath(); ctx.moveTo(gx, topY - 8); ctx.lineTo(gx, baseY + 8); ctx.stroke(); }
  ctx.restore();
  // sol etiket sütunu
  D.text(ctx, 'BASAMAK CEVABI', x0, 712, { size: 11, family: 'mono', weight: 600, color: withAlpha(accent, 0.88), ls: 1.4 });
  D.text(ctx, 'G(s) = 1 / [s(s+2)(s+4)]', x0, 734, { size: 11.5, family: 'mono', color: 'rgba(226,238,252,0.68)' });
  D.text(ctx, 'kapalı çevrim · K = 48 sınırı', x0, 755, { size: 10.2, family: 'mono', color: withAlpha(accent2, 0.74) });
  // eksenler
  D.line(ctx, xt0, baseY + 6, xt0, topY - 10, { color: 'rgba(226,238,252,0.3)', lw: 1.2 });
  D.line(ctx, xt0, baseY + 6, xt1 + 6, baseY + 6, { color: 'rgba(226,238,252,0.3)', lw: 1.2 });
  [0, 1, 2, 3, 4, 5].forEach((sec) => D.text(ctx, `${sec} sn`, xt0 + (ww * sec) / 6, baseY + 21, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.44)', align: sec === 0 ? 'left' : 'center' }));
  const yOf = (v) => baseY - v * 46;
  D.text(ctx, '1,0', xt0 - 8, yOf(1) + 3, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.44)', align: 'right' });
  // referans ve cevap
  D.line(ctx, xt0, yOf(1), xt1, yOf(1), { color: 'rgba(255,255,255,0.24)', lw: 1.2, dash: [5, 6] });
  const curve = (tau) => clamp(1 - Math.exp(-0.62 * tau) * (Math.cos(2.25 * tau) + 0.18 * Math.sin(2.25 * tau)), -0.05, 1.35);
  const cursor = reduced ? 0.7 : mod(t * 0.075, 1.22);
  const span = 6;
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 180; i++) {
    const u = (i / 180) * Math.min(1, cursor);
    const tau = u * span; const px = xt0 + ((u * span) / 6) * ww; const py = yOf(curve(tau) * 0.9);
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = accent; ctx.lineWidth = 2.2; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.shadowColor = accent; ctx.shadowBlur = 12; ctx.stroke();
  ctx.restore();
  const uEnd = Math.min(1, cursor), tauEnd = uEnd * span;
  const cxp = xt0 + uEnd * ww, cyp = yOf(curve(tauEnd) * 0.9);
  D.line(ctx, cxp, topY - 12, cxp, baseY + 6, { color: withAlpha(accent2, 0.5), lw: 1.1, dash: [3, 5] });
  D.glowDot(ctx, cxp, cyp, 4.2, '#ffffff', 14, 1);
  D.glowDot(ctx, cxp, cyp, 2.1, accent2, 8, 1);
  // akan sinyal noktaları
  if (!reduced) {
    for (let i = 0; i < 3; i++) {
      const u = mod(t * 0.075 + i / 3, 1); const tt = u * span;
      const px = xt0 + ((u * span) / 6) * ww, py = yOf(curve(tt) * 0.9);
      D.glowDot(ctx, px, py, 2.3, i % 2 ? accent2 : accent, 10, 0.45 * Math.min(1, u * 10, (1 - u) * 10));
    }
  }
  D.text(ctx, `t = ${tauEnd.toFixed(2).replace('.', ',')} sn`, xt1, 738, { size: 9.6, family: 'mono', color: 'rgba(226,238,252,0.54)', align: 'right' });
}

export function drawCover(canvas, t, opts = {}) {
  const { accent = '#b48cff', accent2 = '#5ad7e8', reduced = false } = opts;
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
  const g = ctx.createLinearGradient(0, 0, W * 0.42, H);
  g.addColorStop(0, '#090b19'); g.addColorStop(0.55, '#050813'); g.addColorStop(1, '#04070d');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  let rg = ctx.createRadialGradient(W * 0.74, H * 0.44, 0, W * 0.74, H * 0.44, 720);
  rg.addColorStop(0, withAlpha(accent2, 0.12)); rg.addColorStop(0.55, withAlpha(accent2, 0.03)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  rg = ctx.createRadialGradient(W * 0.05, H * 0.95, 0, W * 0.05, H * 0.95, 760);
  rg.addColorStop(0, withAlpha(accent, 0.17)); rg.addColorStop(0.5, withAlpha(accent, 0.04)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);

  // Izgara
  ctx.save();
  ctx.strokeStyle = 'rgba(200,220,255,0.04)'; ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.strokeStyle = withAlpha(accent2, 0.06);
  for (let y = 140; y < H; y += 240) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.restore();

  // Sol tarafta başlık için koyu okunabilirlik perdesi
  const lg = ctx.createLinearGradient(0, 0, W * 0.64, 0);
  lg.addColorStop(0, 'rgba(4,6,13,0.9)'); lg.addColorStop(0.55, 'rgba(4,6,13,0.46)'); lg.addColorStop(1, 'rgba(4,6,13,0)');
  ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);

  // Sağ: s-düzlemi kök yer eğrisi
  drawSPlane(ctx, t, accent, accent2, reduced);

  // Alt: canlı basamak cevabı şeridi
  drawStepStrip(ctx, t, accent, accent2, reduced);

  // Çerçeve & köşe işaretleri
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1;
  ctx.strokeRect(34, 30, W - 68, H - 60);
  ctx.strokeStyle = withAlpha(accent, 0.55); ctx.lineWidth = 2;
  const L = 26;
  [[34, 30, 1, 1], [W - 34, 30, -1, 1], [W - 34, H - 30, -1, -1], [34, H - 30, 1, -1]].forEach(([x, y, sx2, sy2]) => {
    ctx.beginPath(); ctx.moveTo(x, y + sy2 * L); ctx.lineTo(x, y); ctx.lineTo(x + sx2 * L, y); ctx.stroke();
  });
  ctx.restore();

  ctx.restore();
}
