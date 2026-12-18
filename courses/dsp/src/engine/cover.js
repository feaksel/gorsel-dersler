// ---------------------------------------------------------------------------
// cover.js — Kapak: z-düzlemi, canlı gerçek FFT spektrumu ve örneklenen sinyal
// ---------------------------------------------------------------------------
import * as D from './draw.js';
import { spectrum, windowValues, randnGen, TAU as PTAU } from './dsp.js';

const { W, H, TAU, clamp, lerp, rand, withAlpha, mod } = D;

// Kapak spektrumu: gerçek sinyal (iki ton + hafif gürültü) → gerçek FFT
const SPEC_N = 256;
const SPEC_MAG = (() => {
  const rnd = randnGen(4242);
  const x = new Array(SPEC_N);
  const w = windowValues('hann', SPEC_N);
  for (let n = 0; n < SPEC_N; n++) {
    const t = n / SPEC_N;
    x[n] = 0.62 * Math.sin(PTAU * 13 * t + 0.4) + 0.34 * Math.sin(PTAU * 37 * t + 1.3) + 0.045 * rnd() + 0.015 * Math.sin(PTAU * 71 * t);
  }
  return Array.from(spectrum(x, { window: w })).slice(0, SPEC_N / 2);
})();

const DUST = Array.from({ length: 46 }, (_, i) => ({
  x: rand(i * 2.1 + 1) * W, y: rand(i * 3.7 + 4) * H,
  r: 0.7 + rand(i * 5.3 + 2) * 1.6, sp: 5 + rand(i * 7.1 + 3) * 12,
  ph: rand(i * 9.7 + 5) * TAU, c: i % 3,
}));

function drawZPlane(ctx, cx, cy, R, t, accent, accent2, reduced) {
  // arka ışıma
  const halo = ctx.createRadialGradient(cx, cy, R * 0.15, cx, cy, R * 1.85);
  halo.addColorStop(0, withAlpha(accent, 0.16));
  halo.addColorStop(0.42, withAlpha(accent2, 0.07));
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(cx - R * 2, cy - R * 2, R * 4, R * 4);

  // eksenler
  ctx.save();
  ctx.strokeStyle = 'rgba(205,225,255,0.16)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(cx - R - 26, cy); ctx.lineTo(cx + R + 26, cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, cy - R - 26); ctx.lineTo(cx, cy + R + 26); ctx.stroke();
  ctx.fillStyle = 'rgba(205,225,255,0.26)';
  for (let i = -1; i <= 1; i += 0.5) {
    if (i === 0) continue;
    ctx.beginPath(); ctx.arc(cx + i * R, cy, 1.8, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy + i * R, 1.8, 0, TAU); ctx.fill();
  }
  ctx.restore();

  // birim çember + iç eşmerkezli halkalar
  ctx.save();
  ctx.strokeStyle = withAlpha(accent2, 0.34); ctx.lineWidth = 1.4; ctx.setLineDash([4, 7]);
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = 'rgba(160,195,240,0.11)'; ctx.lineWidth = 1;
  for (const rr of [0.25, 0.5, 0.75]) { ctx.beginPath(); ctx.arc(cx, cy, R * rr, 0, TAU); ctx.stroke(); }
  // açı işaretleri
  ctx.strokeStyle = withAlpha(accent2, 0.55); ctx.lineWidth = 2;
  for (let k = 0; k < 48; k++) {
    const a = (k / 48) * TAU;
    const r0 = R - (k % 4 === 0 ? 11 : 5);
    ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); ctx.stroke();
  }
  ctx.restore();

  // taranan nokta e^{+jω}
  const sweepA = reduced ? -0.9 : -t * 0.55;
  const sx = cx + Math.cos(sweepA) * R, sy = cy + Math.sin(sweepA) * R;
  // kutuplar (kararlı eşlenik çift, yarıçap 0.72) ve sıfırlar
  const pR = 0.72, pA = 0.66, zR = 0.96, zA = 0.4;
  const poles = [{ x: cx + Math.cos(pA) * pR * R, y: cy - Math.sin(pA) * pR * R }, { x: cx + Math.cos(pA) * pR * R, y: cy + Math.sin(pA) * pR * R }];
  const zeros = [{ x: cx + Math.cos(zA) * zR * R, y: cy - Math.sin(zA) * zR * R }, { x: cx + Math.cos(zA) * zR * R, y: cy + Math.sin(zA) * zR * R }, { x: cx - R * 0.42, y: cy }];

  // kutuplardan tarama noktasına uzaklık vektörleri (|H| = ∏|z-z_i| / ∏|z-p_i|)
  ctx.save();
  ctx.strokeStyle = withAlpha(accent, 0.2); ctx.lineWidth = 1.2; ctx.setLineDash([3, 5]);
  poles.forEach((p) => { ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(sx, sy); ctx.stroke(); });
  ctx.strokeStyle = withAlpha(sweepA < 0 ? accent : accent2, 0.16);
  zeros.forEach((z) => { ctx.beginPath(); ctx.moveTo(z.x, z.y); ctx.lineTo(sx, sy); ctx.stroke(); });
  ctx.restore();

  // birim çember üzerinde frekans yanıtı izi (gerçek |H| hesabı)
  const Hmag = (a) => {
    const px = Math.cos(a), py = -Math.sin(a);
    let num = 1, den = 1;
    zeros.forEach((z) => { num *= Math.hypot(px * R - (z.x - cx), py * R - (z.y - cy)) / R; });
    poles.forEach((p) => { den *= Math.hypot(px * R - (p.x - cx), py * R - (p.y - cy)) / R; });
    return num / den;
  };
  ctx.save();
  ctx.strokeStyle = withAlpha(accent, 0.9); ctx.lineWidth = 2.6; ctx.shadowColor = accent; ctx.shadowBlur = 14;
  ctx.beginPath();
  for (let i = 0; i <= 180; i++) {
    const a = (i / 180) * TAU;
    const rr = R * (1.04 + 0.34 * clamp(Hmag(a) * 0.55, 0, 1));
    const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke(); ctx.restore();

  // kutuplar: amber ×; sıfırlar: mavi ○
  poles.forEach((p) => {
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(Math.PI / 4);
    ctx.shadowColor = '#ffc266'; ctx.shadowBlur = 16; ctx.fillStyle = '#ffc266';
    ctx.fillRect(-8, -8, 16, 16); ctx.restore();
    D.circle(ctx, p.x, p.y, 15, { stroke: withAlpha('#ffc266', 0.35), lw: 1.2 });
  });
  zeros.forEach((z) => {
    D.circle(ctx, z.x, z.y, 8.5, { fill: '#081120', stroke: accent2, lw: 2.6 });
    D.circle(ctx, z.x, z.y, 14, { stroke: withAlpha(accent2, 0.28), lw: 1.2 });
  });

  // yarıçap çizgisi + parlak tarama noktası
  D.line(ctx, cx, cy, sx, sy, { color: withAlpha('#ffffff', 0.28), lw: 1.4, dash: [5, 5] });
  D.glowDot(ctx, sx, sy, 5.2, '#ffffff', 20, 1);
  D.glowDot(ctx, cx, cy, 3.4, accent, 12, 0.9);

  // yörüngedeki örnek noktaları
  if (!reduced) {
    for (let i = 0; i < 14; i++) {
      const a = t * 0.22 + (i / 14) * TAU;
      const rr = R * 1.34 + Math.sin(t * 0.7 + i * 1.7) * 6;
      const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr * 0.96;
      D.circle(ctx, x, y, 2.4, { fill: i % 3 === 0 ? '#ffc266' : accent2, alpha: 0.3 + 0.45 * (0.5 + 0.5 * Math.sin(t * 1.3 + i)) });
    }
  }

  // etiketler
  D.text(ctx, 'Re{z}', cx + R + 34, cy + 4, { size: 12, family: 'mono', color: 'rgba(210,228,252,0.58)', align: 'right' });
  D.text(ctx, 'Im{z}', cx + 8, cy - R - 32, { size: 12, family: 'mono', color: 'rgba(210,228,252,0.58)' });
  D.text(ctx, '|z| = 1', cx - R * 0.74, cy + R * 0.74, { size: 12.5, family: 'mono', weight: 600, color: accent2 });
  D.tag(ctx, cx + R + 26, cy - R + 10, 'KUTUP 0.72∠±38°', { color: '#ffd28a', bg: 'rgba(24,18,8,0.82)', border: withAlpha('#ffc266', 0.35), size: 10.5, align: 'left', upper: true });
  D.tag(ctx, cx + R + 26, cy - R + 42, 'SIFIR ○ · KARARLI', { color: '#a9d8ff', bg: 'rgba(8,15,26,0.82)', border: withAlpha(accent2, 0.3), size: 10.5, align: 'left', upper: true });
  D.text(ctx, 'H(z) = B(z) / A(z)', cx - R - 30, cy + R + 26, { size: 13, family: 'mono', weight: 600, color: 'rgba(222,238,255,0.78)' });
}

function drawSpectrum(ctx, x, y, w, h, t, accent, accent2, reduced) {
  D.panel(ctx, x, y, w, h, { fill: 'rgba(6,12,23,0.8)', stroke: 'rgba(255,255,255,0.11)', r: 18 });
  D.text(ctx, 'GERÇEK FFT · iki ton + gürültü · Hann', x + 18, y + 24, { size: 10.5, family: 'mono', weight: 600, color: withAlpha(accent2, 0.9), ls: 1.1 });
  const gx = x + 18, gy = y + 38, gw = w - 36, gh = h - 64;
  // ızgara
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
  for (let i = 1; i < 4; i++) { const yy = gy + (gh * i) / 4; ctx.beginPath(); ctx.moveTo(gx, yy); ctx.lineTo(gx + gw, yy); ctx.stroke(); }
  ctx.restore();
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
  const maxDb = 0, minDb = -72;
  const nBars = SPEC_MAG.length;
  const bw = gw / nBars;
  // dB ölçeği: gerçek FFT genliklerinden
  for (let k = 1; k < nBars; k++) {
    const db = 20 * Math.log10(Math.max(SPEC_MAG[k], 1e-6));
    const p = clamp((db - minDb) / (maxDb - minDb), 0, 1);
    const bh = Math.max(2, p * gh);
    const active = !reduced && Math.abs(((t * 0.16) % 1) * nBars - k) < 8;
    ctx.fillStyle = withAlpha(k < 10 ? accent2 : accent, active ? 0.96 : 0.56 + 0.22 * p);
    ctx.fillRect(gx + k * bw, gy + gh - bh, Math.max(1.6, bw - 1.4), bh);
  }
  // tavan frekans işaretleri
  const peaks = [];
  for (let k = 2; k < nBars - 1; k++) if (SPEC_MAG[k] > SPEC_MAG[k - 1] && SPEC_MAG[k] > SPEC_MAG[k + 1] && SPEC_MAG[k] > 0.08) peaks.push(k);
  peaks.slice(0, 3).forEach((k) => {
    const db = 20 * Math.log10(Math.max(SPEC_MAG[k], 1e-6));
    const px = gx + k * bw + bw / 2, py = gy + gh - clamp((db - minDb) / (maxDb - minDb), 0, 1) * gh;
    D.line(ctx, px, py - 14, px, py - 4, { color: '#ffc266', lw: 1.6 });
    D.circle(ctx, px, py - 17, 3.2, { fill: '#ffc266' });
  });
  D.text(ctx, '0', gx, y + h - 12, { size: 10, family: 'mono', color: 'rgba(200,220,244,0.5)' });
  D.text(ctx, 'fs/2 →', gx + gw, y + h - 12, { size: 10, family: 'mono', color: 'rgba(200,220,244,0.5)', align: 'right' });
  D.text(ctx, '-72 dB', gx + gw, gy + 4, { size: 10, family: 'mono', color: 'rgba(200,220,244,0.45)', align: 'right' });
  // canlı tarama çizgisi
  if (!reduced) {
    const sx = gx + mod(t * 0.16, 1) * gw;
    const g = ctx.createLinearGradient(sx - 20, 0, sx + 6, 0);
    g.addColorStop(0, withAlpha(accent2, 0)); g.addColorStop(1, withAlpha(accent2, 0.28));
    ctx.fillStyle = g; ctx.fillRect(sx - 20, gy, 26, gh);
    D.line(ctx, sx, gy, sx, gy + gh, { color: withAlpha(accent2, 0.7), lw: 1.4 });
  }
}

function drawWaveRibbon(ctx, t, accent, accent2, reduced) {
  // Sağ alt köşede: sürekli sinüs → örneklenen sinyal geçişi
  const x0 = 64, x1 = 900, yb = 808, ww = x1 - x0;
  const cycle = mod(t / 16, 1);
  const morph = cycle < 0.5 ? 0 : cycle < 0.72 ? (cycle - 0.5) / 0.22 : 1 - (cycle - 0.72) / 0.28;
  const m = clamp(morph);
  ctx.save();
  const lg = ctx.createLinearGradient(x0, 0, x1, 0);
  lg.addColorStop(0, 'rgba(255,255,255,0)'); lg.addColorStop(0.12, withAlpha(accent2, 0.5));
  lg.addColorStop(0.86, withAlpha(accent, 0.55)); lg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.strokeStyle = lg; ctx.lineWidth = 2.2; ctx.shadowColor = accent; ctx.shadowBlur = 12;
  ctx.beginPath();
  for (let i = 0; i <= 280; i++) {
    const u = i / 280;
    const env = Math.pow(Math.sin(Math.PI * u), 0.7);
    const ph = u * 11 - (reduced ? 0 : t * 0.5);
    const val = Math.sin(ph) * (1 - m * 0.55);
    const x = lerp(x0, x1, u), y = yb - env * 62 * val;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  // örneklenen saplar (m arttıkça belirginleşir)
  const nStems = 34;
  for (let k = 1; k < nStems; k++) {
    const u = k / nStems;
    const env = Math.pow(Math.sin(Math.PI * u), 0.7);
    const ph = u * 11 - (reduced ? 0 : t * 0.5);
    const v = Math.sin(Math.PI * 2 * 0.5 * ph); // alias örneği: f_s = 4f değil -> basit tutuldu
    const sv = Math.sin(ph);
    const x = lerp(x0, x1, u), y = yb - env * 62 * sv;
    D.line(ctx, x, yb, x, lerp(yb, y, m), { color: withAlpha('#ffc266', 0.16 + 0.62 * m), lw: 1.6 });
    D.circle(ctx, x, lerp(yb, y, m), 3.2, { fill: '#0a1424', stroke: '#ffc266', lw: 1.6, alpha: 0.25 + 0.75 * m });
    void v;
  }
  ctx.restore();
  D.text(ctx, 'sürekli x(t)', x0 + 10, yb + 44, { size: 10.5, family: 'mono', color: withAlpha(accent2, 0.55) });
  D.text(ctx, 'örnekler x[n]', x1 - 10, yb + 44, { size: 10.5, family: 'mono', color: withAlpha('#ffc266', 0.7), align: 'right' });
}

export function drawCover(canvas, t, opts = {}) {
  const { accent = '#3fe0c5', accent2 = '#7cc4ff', reduced = false } = opts;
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

  // arka plan
  const g = ctx.createLinearGradient(0, 0, W * 0.4, H);
  g.addColorStop(0, '#07111e');
  g.addColorStop(0.55, '#050a14');
  g.addColorStop(1, '#04070d');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  let rg = ctx.createRadialGradient(W * 0.76, H * 0.4, 0, W * 0.76, H * 0.4, 720);
  rg.addColorStop(0, withAlpha(accent, 0.16)); rg.addColorStop(0.55, withAlpha(accent2, 0.05)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  rg = ctx.createRadialGradient(W * 0.04, H * 0.96, 0, W * 0.04, H * 0.96, 760);
  rg.addColorStop(0, withAlpha(accent2, 0.13)); rg.addColorStop(0.5, withAlpha(accent, 0.04)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);

  // nokta ızgarası
  ctx.save();
  ctx.fillStyle = 'rgba(205,228,255,0.075)';
  for (let y = 30; y < H; y += 44) for (let x = 24; x < W; x += 44) {
    const ex = Math.abs(x - W * 0.62) / (W * 0.6), ey = Math.abs(y - H * 0.5) / (H * 0.55);
    if (ex * ex + ey * ey < 1.35) { ctx.beginPath(); ctx.arc(x, y, 1.1, 0, TAU); ctx.fill(); }
  }
  ctx.restore();

  // sol okunabilirlik perdesi
  const lg = ctx.createLinearGradient(0, 0, W * 0.66, 0);
  lg.addColorStop(0, 'rgba(4,7,13,0.94)');
  lg.addColorStop(0.52, 'rgba(4,7,13,0.72)');
  lg.addColorStop(0.82, 'rgba(4,7,13,0.2)');
  lg.addColorStop(1, 'rgba(4,7,13,0)');
  ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);

  // toz parçacıkları
  if (!reduced) {
    ctx.save();
    for (const p of DUST) {
      const y = mod(p.y - t * p.sp, H + 40) - 20;
      const x = p.x + Math.sin(t * 0.22 + p.ph) * 14;
      ctx.fillStyle = withAlpha(p.c === 0 ? accent : p.c === 1 ? accent2 : '#ffffff', 0.25);
      ctx.beginPath(); ctx.arc(x, y, p.r, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  drawZPlane(ctx, 1205, 356, 226, t, accent, accent2, reduced);
  drawSpectrum(ctx, 972, 630, 572, 208, t, accent, accent2, reduced);
  drawWaveRibbon(ctx, t, accent, accent2, reduced);

  // ince çerçeve & köşe işaretleri
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1;
  ctx.strokeRect(34, 30, W - 68, H - 60);
  ctx.strokeStyle = withAlpha(accent, 0.6); ctx.lineWidth = 2;
  const L = 26;
  [[34, 30, 1, 1], [W - 34, 30, -1, 1], [W - 34, H - 30, -1, -1], [34, H - 30, 1, -1]].forEach(([x, y, sx, sy]) => {
    ctx.beginPath(); ctx.moveTo(x, y + sy * L); ctx.lineTo(x, y); ctx.lineTo(x + sx * L, y); ctx.stroke();
  });
  ctx.restore();

  ctx.restore();
}
