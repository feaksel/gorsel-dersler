// ---------------------------------------------------------------------------
// cover.js — Sıfırdan SDR'a kapak animasyonu: canlı spektrum + waterfall,
// dönen fazör halkası ve yörüngedeki uydu; tüm spektrum gerçek FFT ile hesaplanır.
// ---------------------------------------------------------------------------
import * as D from './draw.js';
import * as DSP from './dsp.js';
import * as K from './sdr-kit.js';

const { W, H, TAU, clamp, lerp, rand, withAlpha, mod, text, circle, line, roundRect } = D;
const { COL } = K;

/** Kapak için deterministik karma sinyal çerçevesi (fs = 1 birim). */
function coverFrame(time, N) {
  const out = new Array(N);
  const t = Math.max(0, time);
  const burstOn = mod(t * 0.42, 1) < 0.36;
  const burstEnv = burstOn ? Math.min(1, mod(t * 0.42, 1) * 12, (0.36 - mod(t * 0.42, 1)) * 12) : 0;
  const chirpF = 0.355 + 0.055 * Math.sin(t * 0.55);
  for (let k = 0; k < N; k++) {
    let re = 0, im = 0;
    // 1) Güçlü yayın taşıyıcısı (hafif faz modülasyonuyla kalınlaşan çizgi)
    let a = TAU * 0.205 * k + 0.55 * Math.sin(TAU * 0.045 * k + t * 1.7) + 1.6 * Math.sin(t * 0.8);
    re += 0.95 * Math.cos(a); im += 0.95 * Math.sin(a);
    // 2) İkinci sabit taşıyıcı
    a = TAU * (-0.265) * k + 3.2 * Math.sin(t * 0.45);
    re += 0.58 * Math.cos(a); im += 0.58 * Math.sin(a);
    // 3) Atlamalı paket darbesi
    if (burstEnv > 0.01) {
      const fb = 0.062 + 0.018 * Math.floor(mod(t * 0.21, 1) * 3);
      a = TAU * fb * k + t * 5.2;
      re += 0.82 * burstEnv * Math.cos(a); im += 0.82 * burstEnv * Math.sin(a);
    }
    // 4) Yavaşça salınan chirp izi
    a = TAU * chirpF * k + 0.9 * Math.sin(t * 0.9);
    re += 0.42 * Math.cos(a); im += 0.42 * Math.sin(a);
    // 5) Geniş bant gürültü tabanı
    const seed = 5000 + Math.floor(t * 37) * 3.17 + k * 1.71;
    re += DSP.gauss(seed) * 0.045; im += DSP.gauss(seed + 51.3) * 0.045;
    out[k] = [re, im];
  }
  return out;
}

function drawBackdrop(ctx, t, accent, accent2, reduced) {
  const g = ctx.createLinearGradient(0, 0, W * 0.45, H);
  g.addColorStop(0, '#070d1a'); g.addColorStop(0.55, '#050912'); g.addColorStop(1, '#04070e');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  let rg = ctx.createRadialGradient(W * 0.76, H * 0.46, 0, W * 0.76, H * 0.46, 760);
  rg.addColorStop(0, withAlpha(accent, 0.18)); rg.addColorStop(0.45, withAlpha(accent2, 0.08)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  rg = ctx.createRadialGradient(W * 0.04, H * 0.96, 0, W * 0.04, H * 0.96, 760);
  rg.addColorStop(0, withAlpha(accent2, 0.14)); rg.addColorStop(0.5, withAlpha(accent2, 0.035)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  // ince ızgara
  ctx.save();
  ctx.strokeStyle = 'rgba(190,220,255,0.035)'; ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  // sol taraf okunabilirlik perdesi
  const lg = ctx.createLinearGradient(0, 0, W * 0.64, 0);
  lg.addColorStop(0, 'rgba(4,7,13,0.9)'); lg.addColorStop(0.55, 'rgba(4,7,13,0.55)'); lg.addColorStop(1, 'rgba(4,7,13,0)');
  ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
  // yavaşça yukarı akan veri noktaları
  if (!reduced) {
    for (let i = 0; i < 26; i++) {
      const x = rand(i * 3.7 + 1) * W;
      const y = mod(rand(i * 5.1 + 8) * H - t * (8 + rand(i * 2.2) * 14), H);
      const c = i % 3 === 0 ? accent : i % 3 === 1 ? accent2 : '#ffffff';
      ctx.fillStyle = withAlpha(c, 0.16);
      ctx.beginPath(); ctx.arc(x, y, 1 + rand(i * 7.3) * 1.4, 0, TAU); ctx.fill();
    }
  }
  ctx.restore();
}

/** Sağdaki cam gösterge: canlı FFT spektrumu + gerçek FFT waterfall. */
function drawScope(ctx, t, accent, accent2, reduced) {
  const P = { x: 846, y: 150, w: 678, h: 540 };
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 48; ctx.shadowOffsetY = 22;
  roundRect(ctx, P.x, P.y, P.w, P.h, 26); ctx.fillStyle = 'rgba(6,11,22,0.82)'; ctx.fill();
  ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  const glass = ctx.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h);
  glass.addColorStop(0, withAlpha(accent, 0.11)); glass.addColorStop(0.5, 'rgba(8,14,28,0.25)'); glass.addColorStop(1, withAlpha(accent2, 0.10));
  roundRect(ctx, P.x, P.y, P.w, P.h, 26); ctx.fillStyle = glass; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.restore();

  // Üst şerit: başlık + canlı durum
  text(ctx, 'CANLI SPEKTRUM & WATERFALL', P.x + 24, P.y + 32, { size: 11.5, family: 'mono', weight: 700, color: accent, ls: 1.5 });
  text(ctx, 'FC 100.000 MHz  ·  FS 2.40 MS/s  ·  RBW 18.75 kHz', P.x + P.w - 24, P.y + 32, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(208,224,246,0.56)', align: 'right' });
  line(ctx, P.x + 24, P.y + 46, P.x + P.w - 24, P.y + 46, { color: 'rgba(255,255,255,0.08)', lw: 1 });

  // Spektrum (256 noktalı, gerçek FFT)
  const N = 256;
  const bins = DSP.spectrumDb(coverFrame(t, N), { fftSize: N, window: 'hann' });
  const sx = P.x + 24, sy = P.y + 62, sw = P.w - 48, sh = 208;
  const minDb = -92, maxDb = -4;
  // çerçeve + yatay çizgiler
  ctx.save();
  for (let i = 0; i <= 4; i++) {
    const yy = sy + (sh * i) / 4;
    ctx.strokeStyle = i === 4 ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(sx, yy); ctx.lineTo(sx + sw, yy); ctx.stroke();
    text(ctx, `${Math.round(maxDb - ((maxDb - minDb) * i) / 4)}`, sx - 6, yy + 3.5, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.42)', align: 'right' });
  }
  for (let i = 1; i < 8; i++) {
    const xx = sx + (sw * i) / 8;
    ctx.strokeStyle = 'rgba(255,255,255,0.04)'; ctx.beginPath(); ctx.moveTo(xx, sy); ctx.lineTo(xx, sy + sh); ctx.stroke();
  }
  ctx.restore();
  K.spectrumPlot(ctx, sx, sy, sw, sh, bins, { minDb, maxDb, color: accent, lw: 2.4, glow: 16, fillAlpha: 0.26 });
  // tepe işaretçileri
  const peaks = [];
  for (let i = 3; i < N - 3; i++) {
    if (bins[i] > bins[i - 1] && bins[i] > bins[i + 1] && bins[i] > -56) {
      if (!peaks.length || bins[i] > peaks[peaks.length - 1].v) peaks.push({ i, v: bins[i] }); else if (bins[i] > peaks[0].v * 0) peaks.push({ i, v: bins[i] });
    }
  }
  const topPeaks = [];
  for (let i = 4; i < N - 4; i++) {
    if (bins[i] > bins[i - 1] && bins[i] >= bins[i + 1] && bins[i] > -58) {
      if (!topPeaks.some((p) => Math.abs(p.i - i) < 4)) topPeaks.push({ i, v: bins[i] });
    }
  }
  topPeaks.slice(0, 5).forEach((p, idx) => {
    const px = sx + (p.i / (N - 1)) * sw;
    const py = sy + sh - clamp((p.v - minDb) / (maxDb - minDb), 0, 1) * sh;
    line(ctx, px, py, px, sy + sh, { color: withAlpha(accent2, 0.28), lw: 1, dash: [2, 4] });
    D.glowDot(ctx, px, py, 3.2, idx % 2 ? accent2 : accent, 10, 0.95);
    circle(ctx, px, py, 6.5, { stroke: withAlpha(idx % 2 ? accent2 : accent, 0.45), lw: 1.2 });
  });
  text(ctx, '−1.2 MHz', sx, sy + sh + 16, { size: 9.5, family: 'mono', color: 'rgba(206,222,244,0.42)' });
  text(ctx, '0', sx + sw / 2, sy + sh + 16, { size: 9.5, family: 'mono', color: 'rgba(206,222,244,0.42)', align: 'center' });
  text(ctx, '+1.2 MHz', sx + sw, sy + sh + 16, { size: 9.5, family: 'mono', color: 'rgba(206,222,244,0.42)', align: 'right' });

  // Waterfall (gerçek FFT satırları)
  const wx = P.x + 24, wy = P.y + 306, ww = P.w - 48, wh = 188;
  const wfT = reduced ? 0 : t;
  const rows = K.waterfallRows(wfT, { nBins: 128, nRows: 40, dt: 0.055, window: 'hann', makeFrame: coverFrame });
  K.drawWaterfall(ctx, wx, wy, ww, wh, rows, { minDb: -82, maxDb: -24, border: 'rgba(255,255,255,0.12)', smooth: true });
  // en yeni satır vurgusu
  line(ctx, wx, wy + 2, wx + ww, wy + 2, { color: withAlpha('#ffffff', 0.35), lw: 1 });
  text(ctx, 'WATERFALL · 40 satır · zaman ↓', wx, wy + wh + 17, { size: 9.5, family: 'mono', color: 'rgba(206,222,244,0.42)' });
  text(ctx, 'FFT 256 / Hann', wx + ww, wy + wh + 17, { size: 9.5, family: 'mono', color: 'rgba(206,222,244,0.42)', align: 'right' });

  // Köşe işaretleri
  ctx.save(); ctx.strokeStyle = withAlpha(accent, 0.75); ctx.lineWidth = 2; ctx.lineCap = 'round';
  const L = 20;
  [[P.x, P.y, 1, 1], [P.x + P.w, P.y, -1, 1], [P.x + P.w, P.y + P.h, -1, -1], [P.x, P.y + P.h, 1, -1]].forEach(([x, y, dx, dy]) => {
    ctx.beginPath(); ctx.moveTo(x + dx * (L + 8), y + dy * 8); ctx.lineTo(x + dx * 8, y + dy * 8); ctx.lineTo(x + dx * 8, y + dy * (L + 8)); ctx.stroke();
  });
  ctx.restore();
}

/** Panelin çevresinde dönen yörünge halkası + uydu. */
function drawOrbit(ctx, t, accent, accent2, reduced) {
  const cx = 1185, cy = 425, R = 372;
  const tt = reduced ? 0 : t;
  ctx.save();
  ctx.translate(cx, cy);
  // dış halka
  ctx.strokeStyle = withAlpha(accent, 0.16); ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.stroke();
  ctx.strokeStyle = withAlpha(accent2, 0.12); ctx.lineWidth = 1.2; ctx.setLineDash([3, 12]);
  ctx.beginPath(); ctx.arc(0, 0, R + 22, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
  // derece çentikleri (yavaş dönerek canlılık)
  const rot = tt * 0.035;
  for (let i = 0; i < 72; i++) {
    const a = rot + (i / 72) * TAU;
    const r1 = R - (i % 6 === 0 ? 12 : 6), r2 = R;
    ctx.strokeStyle = withAlpha(i % 6 === 0 ? accent : '#cfe3ff', i % 6 === 0 ? 0.4 : 0.16);
    ctx.lineWidth = i % 6 === 0 ? 1.8 : 1;
    ctx.beginPath(); ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1); ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2); ctx.stroke();
  }
  // dönen yaylar
  ctx.lineCap = 'round';
  for (let k = 0; k < 3; k++) {
    const a0 = tt * (0.22 + k * 0.07) + k * 2.1;
    ctx.strokeStyle = withAlpha(k === 1 ? accent2 : accent, 0.42); ctx.lineWidth = k === 1 ? 2.4 : 1.8;
    ctx.shadowColor = k === 1 ? accent2 : accent; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.arc(0, 0, R + 2, a0, a0 + 0.55 + k * 0.18); ctx.stroke();
  }
  ctx.shadowBlur = 0;
  // yörüngedeki uydu
  const a = tt * 0.26 + 0.45;
  const sx = Math.cos(a) * R, sy = Math.sin(a) * (R * 0.42);
  const sat = { x0: cx + Math.cos(a) * R, y0: cy + Math.sin(a) * R * 0.42 };
  ctx.restore();
  // uydu gövdesi ve panelleri
  ctx.save();
  ctx.translate(sat.x0, sat.y0);
  ctx.rotate(a + Math.PI / 2);
  ctx.fillStyle = withAlpha(accent, 0.2); ctx.strokeStyle = withAlpha(accent, 0.85); ctx.lineWidth = 1.4;
  roundRect(ctx, -7, -7, 14, 14, 3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = withAlpha(accent2, 0.3);
  [-30, 12].forEach((ox) => { roundRect(ctx, ox, -5, 18, 10, 2); ctx.fill(); ctx.stroke(); });
  ctx.restore();
  // uyduya doğru giden sinyal yayları
  for (let i = 0; i < 3; i++) {
    const rr = 10 + i * 8 + mod(tt * 16, 8);
    circle(ctx, sat.x0, sat.y0, rr, { stroke: withAlpha(accent, 0.24 - i * 0.06), lw: 1.2 });
  }
}

/** Alt taraftaki SDR zinciri: anten → LNA → ADC → DDC → demod. */
function drawChain(ctx, t, accent, accent2, reduced) {
  const y = 748;
  const items = [
    ['ANTEN', '137 MHz – 6 GHz'],
    ['LNA', 'RF ön uç'],
    ['ADC', '8–14 bit'],
    ['DDC', 'NCO + FIR'],
    ['DEMOD', 'yazılım'],
    ['BİT / SES', 'çıktı'],
  ];
  const x0 = 846, bw = 104, gap = 6.8;
  const tt = reduced ? 0 : t;
  items.forEach(([title, sub], i) => {
    const x = x0 + i * (bw + gap);
    const act = 0.55 + 0.45 * Math.sin(tt * 1.8 - i * 0.75);
    roundRect(ctx, x, y, bw, 52, 12);
    ctx.fillStyle = `rgba(8,14,27,${0.74 + 0.1 * act})`; ctx.fill();
    ctx.strokeStyle = withAlpha(i % 2 ? accent2 : accent, 0.26 + 0.22 * act); ctx.lineWidth = 1.2; ctx.stroke();
    text(ctx, title, x + 11, y + 22, { size: 11.5, family: 'mono', weight: 700, color: i % 2 ? accent2 : accent, ls: 0.8 });
    text(ctx, sub, x + 11, y + 39, { size: 9.4, family: 'mono', color: 'rgba(208,224,246,0.52)' });
    if (i < items.length - 1) {
      const lx = x + bw + gap / 2;
      line(ctx, x + bw + 1, y + 26, x + bw + gap - 1, y + 26, { color: 'rgba(255,255,255,0.18)', lw: 1.2 });
      const sp = mod(tt * 0.9 + i * 0.17, 1);
      D.glowDot(ctx, lerp(x + bw, x + bw + gap, sp), y + 26, 2.4, i % 2 ? accent2 : accent, 8, 0.9);
    }
  });
  // başlık
  text(ctx, 'SDR ALIM ZİNCİRİ', x0, y - 12, { size: 10, family: 'mono', weight: 700, color: 'rgba(206,222,244,0.5)', ls: 1.4 });
}

export function drawCover(canvas, t, opts = {}) {
  const { accent = '#4cc9f0', accent2 = '#b48cff', reduced = false } = opts;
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

  drawBackdrop(ctx, t, accent, accent2, reduced);
  drawOrbit(ctx, t, accent, accent2, reduced);
  drawScope(ctx, t, accent, accent2, reduced);
  drawChain(ctx, t, accent, accent2, reduced);

  // çerçeve & köşe işaretleri
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.lineWidth = 1;
  ctx.strokeRect(34, 30, W - 68, H - 60);
  ctx.strokeStyle = withAlpha(accent, 0.6); ctx.lineWidth = 2; ctx.lineCap = 'round';
  const L = 26;
  [[34, 30, 1, 1], [W - 34, 30, -1, 1], [W - 34, H - 30, -1, -1], [34, H - 30, 1, -1]].forEach(([x, y, sx, sy]) => {
    ctx.beginPath(); ctx.moveTo(x, y + sy * L); ctx.lineTo(x, y); ctx.lineTo(x + sx * L, y); ctx.stroke();
  });
  ctx.restore();

  ctx.restore();
}
