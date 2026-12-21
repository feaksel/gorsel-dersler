// ---------------------------------------------------------------------------
// cover.js — Kapak ekranı için canlı "piksel laboratuvarı" animasyonu:
// gerçek Dünya örneğinden 24×12 mozaik, FFT spektrumu, histogram, SAR sinc'i
// ---------------------------------------------------------------------------
import * as D from './draw.js';

const { W, H, TAU, clamp, lerp, rand, withAlpha, mod, mix } = D;

export const COVER_ACCENT = '#f472b6';
export const COVER_ACCENT2 = '#7cc4ff';

const COLS = 24, ROWS = 12;
let paletteCache = { img: null, raw: null, lum: null, spec: null };

function proceduralRaw() {
  const raw = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const u = c / (COLS - 1), v = r / (ROWS - 1);
      const dx = u - 0.56, dy = v - 0.48;
      const rr = Math.sqrt(dx * dx + dy * dy);
      let col;
      if (rr < 0.34 && !(rr > 0.29 && rand(c * 3.1 + r * 7.7) > 0.55)) {
        const k = 0.5 + 0.5 * Math.sin(u * 13 + v * 7 + rand(c + r * 31) * 5);
        col = [Math.round(lerp(70, 130, k)), Math.round(lerp(140, 235, k)), Math.round(lerp(220, 255, k))];
      } else if (rr < 0.36) {
        col = [125, 205, 255];
      } else {
        const band = Math.sin(v * 18 + u * 4) * 0.5 + 0.5;
        col = [Math.round(lerp(18, 54, v * 0.7 + band * 0.3)), Math.round(lerp(22, 40, v)), Math.round(lerp(58, 108, u * 0.8 + band * 0.2))];
      }
      raw.push(col);
    }
  }
  return raw;
}

function buildPalette() {
  const img = D.getImage('img/samples/earth.webp');
  if (paletteCache.img === img && paletteCache.raw) return paletteCache;
  let raw = null;
  if (img) {
    const cv = document.createElement('canvas');
    cv.width = COLS; cv.height = ROWS;
    const cx = cv.getContext('2d');
    // Kare görüntünün ortasından yatay 2:1 bölge kırp
    const s = img.naturalHeight;
    const sy = (s - s / 2) / 2;
    cx.drawImage(img, 0, sy, img.naturalWidth, s / 2, 0, 0, COLS, ROWS);
    const data = cx.getImageData(0, 0, COLS, ROWS).data;
    raw = [];
    for (let i = 0; i < COLS * ROWS; i++) raw.push([data[i * 4], data[i * 4 + 1], data[i * 4 + 2]]);
  }
  if (!raw) raw = proceduralRaw();
  // Mozaikte renkleri canlandır (doygunluk +1,35)
  raw = raw.map(([r, g, b]) => {
    const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return [clamp(l + (r - l) * 1.38, 0, 255), clamp(l + (g - l) * 1.38, 0, 255), clamp(l + (b - l) * 1.38, 0, 255)].map(Math.round);
  });
  const lum = raw.map(([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b);
  // Küçük görüntünün gerçek 2B DFT genliği (merkezlenmiş, log ölçekli)
  const spec = new Float32Array(COLS * ROWS);
  let maxS = 1e-6;
  for (let k = 0; k < ROWS; k++) {
    for (let l = 0; l < COLS; l++) {
      let re = 0, im = 0;
      for (let m = 0; m < ROWS; m++) {
        for (let n = 0; n < COLS; n++) {
          const a = -TAU * ((k * m) / ROWS + (l * n) / COLS);
          const val = lum[m * COLS + n] - 110;
          re += val * Math.cos(a); im += val * Math.sin(a);
        }
      }
      const mag = Math.log1p(Math.hypot(re, im));
      const kk = (k + Math.floor(ROWS / 2)) % ROWS, ll = (l + Math.floor(COLS / 2)) % COLS;
      spec[kk * COLS + ll] = mag;
      if (mag > maxS) maxS = mag;
    }
  }
  for (let i = 0; i < spec.length; i++) spec[i] /= maxS;
  paletteCache = { img, raw, lum, spec };
  return paletteCache;
}

function cellColor([r, g, b], edge, processMix) {
  // processMix=0 ham renk, 1 işlenmiş (kenar + doygunluk + gamma)
  if (processMix <= 0.001) return [r, g, b];
  const gam = (v) => Math.pow(clamp(v / 255, 0, 1), 0.82) * 255;
  const k = clamp(edge * 1.4, 0, 0.86) * (0.45 + 0.4 * processMix);
  const pr = lerp(gam(r), 244, k);
  const pg = lerp(gam(g), 114, k);
  const pb = lerp(gam(b), 182, k);
  const boost = 1 + 0.16 * processMix;
  return [
    Math.round(clamp(lerp(r, pr * boost, processMix), 0, 255)),
    Math.round(clamp(lerp(g, pg * boost, processMix), 0, 255)),
    Math.round(clamp(lerp(b, pb * boost, processMix), 0, 255)),
  ];
}

function edgeAt(lum, c, r) {
  const at = (cc, rr) => lum[clamp(rr, 0, ROWS - 1) * COLS + clamp(cc, 0, COLS - 1)];
  const gx = (at(c + 1, r - 1) + 2 * at(c + 1, r) + at(c + 1, r + 1)) - (at(c - 1, r - 1) + 2 * at(c - 1, r) + at(c - 1, r + 1));
  const gy = (at(c - 1, r + 1) + 2 * at(c, r + 1) + at(c + 1, r + 1)) - (at(c - 1, r - 1) + 2 * at(c, r - 1) + at(c + 1, r - 1));
  return clamp(Math.hypot(gx, gy) / 420, 0, 1);
}

function drawPixelLab(ctx, t, palette, accent, accent2, reduced) {
  const fx = 956, fy = 150, fw = 560, fh = 360;
  // Çerçeve
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 16;
  D.roundRect(ctx, fx, fy, fw, fh, 22);
  ctx.fillStyle = 'rgba(7,12,23,0.82)'; ctx.fill();
  ctx.restore();
  D.roundRect(ctx, fx, fy, fw, fh, 22);
  ctx.strokeStyle = 'rgba(255,255,255,0.13)'; ctx.lineWidth = 1.4; ctx.stroke();
  // Başlık
  D.text(ctx, 'CANLI GÖRÜNTÜ · 24×12 PİKSEL', fx + 20, fy + 31, { size: 11.5, family: 'mono', weight: 600, color: accent, ls: 1.5 });
  for (let i = 0; i < 3; i++) D.circle(ctx, fx + fw - 22 - i * 15, fy + 27, 3.4, { fill: i === 0 ? accent : 'rgba(255,255,255,0.22)' });
  D.line(ctx, fx + 18, fy + 44, fx + fw - 18, fy + 44, { color: 'rgba(255,255,255,0.08)', lw: 1 });

  const gx = fx + 22, gy = fy + 58, cell = 21.2, gap = 2.1;
  const sweep = mod(t * 0.07, 1) * 1.32 - 0.16; // 0..1 tarama
  const { raw, lum } = palette;

  // Izgara arka planı
  D.panel(ctx, gx - 6, gy - 6, COLS * cell + 12, ROWS * cell + 12, { fill: 'rgba(3,7,14,0.85)', stroke: 'rgba(255,255,255,0.06)', r: 10 });

  // Hücreler
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const idx = r * COLS + c;
      const u = c / (COLS - 1);
      const edge = edgeAt(lum, c, r);
      const dist = u - sweep;
      const processMix = clamp(0.5 - dist / 0.16, 0, 1);
      const [cr, cg, cb] = cellColor(raw[idx], edge, processMix);
      const x = gx + c * cell, y = gy + r * cell;
      const active = Math.abs(u - sweep) < 0.05;
      ctx.save();
      if (active) { ctx.shadowColor = accent; ctx.shadowBlur = 14; }
      D.roundRect(ctx, x + gap / 2, y + gap / 2, cell - gap, cell - gap, 3.6);
      ctx.fillStyle = `rgb(${cr},${cg},${cb})`;
      ctx.fill();
      ctx.restore();
      // Tarama çizgisi yakınında parlaklık
      if (Math.abs(u - sweep) < 0.055) {
        D.roundRect(ctx, x + gap / 2, y + gap / 2, cell - gap, cell - gap, 3.6);
        ctx.fillStyle = withAlpha('#ffffff', 0.12 + 0.12 * Math.sin(t * 5 + r));
        ctx.fill();
      }
    }
  }
  // Kaydıran 3×3 çekirdek penceresi
  const kc = Math.floor(mod(t * 0.24, COLS - 3) + 0.0);
  const kr = Math.round((ROWS - 3) / 2 + Math.sin(t * 0.82) * 2.2);
  const kx = gx + kc * cell + gap / 2 - 2, ky = gy + clamp(kr, 0, ROWS - 3) * cell + gap / 2 - 2;
  ctx.save();
  D.roundRect(ctx, kx + 2, ky + 2, cell * 3 - gap + 4, cell * 3 - gap + 4, 8);
  ctx.strokeStyle = accent; ctx.lineWidth = 2.2; ctx.shadowColor = accent; ctx.shadowBlur = 16; ctx.stroke();
  ctx.restore();
  const kLabelX = kx + cell * 3 + 8 < fx + fw - 120 ? kx + cell * 3 + 8 : kx - 112;
  D.tag(ctx, clamp(kLabelX, fx + 8, fx + fw - 118), clamp(ky - 24, fy + 44, fy + fh - 26), 'K 3×3', {
    color: '#0a0714', bg: accent, size: 10.5, weight: 700, padX: 7, padY: 4, r: 6, ls: 0.6,
  });

  // Tarama çizgisi + etiket
  const sx = gx + sweep * (COLS - 1) * cell + cell / 2;
  if (sx > gx - 4 && sx < gx + COLS * cell + 4) {
    ctx.save();
    const lg = ctx.createLinearGradient(0, gy - 10, 0, gy + ROWS * cell + 10);
    lg.addColorStop(0, withAlpha(accent2, 0)); lg.addColorStop(0.5, withAlpha(accent2, 0.9)); lg.addColorStop(1, withAlpha(accent2, 0));
    ctx.strokeStyle = lg; ctx.lineWidth = 2; ctx.shadowColor = accent2; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.moveTo(sx, gy - 10); ctx.lineTo(sx, gy + ROWS * cell + 10); ctx.stroke();
    ctx.restore();
  }
  // Alt durum satırı
  const status = sweep < 0.35 ? 'HAM PİKSEL' : sweep < 0.7 ? 'KONVOLÜSYON + KESKİNLEŞTİRME' : 'KENAR HARİTASI';
  D.text(ctx, 'İŞLEM:', gx, fy + fh - 18, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.5)', ls: 1.2 });
  D.text(ctx, status, gx + 58, fy + fh - 18, { size: 11.5, family: 'mono', weight: 600, color: accent2, ls: 0.6 });

  // Frekans spektrumu paneli (sol üstte yüzer)
  drawSpectrum(ctx, 772, 108, palette, t, accent, accent2, reduced);

  // Histogram paneli (sol alt)
  drawHistogram(ctx, 780, 548, palette, t, accent, accent2);

  // SAR sinc paneli (sağ alt)
  drawSinc(ctx, 1112, 552, t, accent, accent2, reduced);

  // Akış eğrisi: görüntü → çıkarım panelleri
  const flowPath = (s) => {
    const x = lerp(fx + 24, 1090, s);
    const y = 532 + Math.sin(s * Math.PI * 2 + t * 1.2) * 7 + s * 12;
    return [x, y];
  };
  ctx.save();
  ctx.strokeStyle = withAlpha(accent2, 0.22); ctx.lineWidth = 1.4; ctx.setLineDash([4, 7]);
  ctx.beginPath();
  for (let i = 0; i <= 40; i++) { const [x, y] = flowPath(i / 40); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
  ctx.stroke(); ctx.restore();
  if (!reduced) {
    for (let i = 0; i < 5; i++) {
      const s = mod(t * 0.16 + i / 5, 1);
      const [x, y] = flowPath(s);
      D.glowDot(ctx, x, y, 3.2, i % 2 ? accent : accent2, 12, Math.min(1, s * 6, (1 - s) * 6));
    }
  }
}

function drawSpectrum(ctx, x, y, palette, t, accent, accent2, reduced) {
  const w = 172, h = 196;
  D.panel(ctx, x, y, w, h, { fill: 'rgba(7,12,23,0.88)', stroke: 'rgba(255,255,255,0.12)', r: 16, shadow: false });
  D.text(ctx, '2B FFT · |F|', x + 12, y + 22, { size: 9.5, family: 'mono', weight: 600, color: accent2, ls: 1.1 });
  const gx = x + 12, gy = y + 34, cw = w - 24, ch = h - 52;
  const cellW = cw / COLS, cellH = ch / ROWS;
  const spec = palette.spec;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const v = Math.pow(clamp(spec[r * COLS + c] * (0.82 + 0.18 * Math.sin(t * 1.3 + c * 0.4 + r * 0.5)), 0, 1), 0.8);
      let col;
      if (v < 0.45) col = mix('#081226', accent2, v / 0.45 * 0.55);
      else col = mix(accent2, '#ffe6f3', (v - 0.45) / 0.55);
      ctx.fillStyle = col;
      ctx.fillRect(gx + c * cellW, gy + r * cellH, cellW - 0.8, cellH - 0.8);
    }
  }
  // Çentik halkası (eşlenik simetrik iki tepe çevresinde)
  const cx = gx + cw * (0.5 + 0.26 * Math.sin(t * 0.35)), cy = gy + ch * (0.5 - 0.2 * Math.cos(t * 0.42));
  ctx.save();
  ctx.strokeStyle = accent; ctx.lineWidth = 1.6; ctx.setLineDash([3, 4]);
  ctx.shadowColor = accent; ctx.shadowBlur = 8;
  ctx.beginPath(); ctx.arc(cx, cy, 8 + 2 * Math.sin(t * 2), 0, TAU); ctx.stroke();
  const cx2 = 2 * (gx + cw / 2) - cx, cy2 = 2 * (gy + ch / 2) - cy;
  ctx.beginPath(); ctx.arc(cx2, cy2, 8 + 2 * Math.sin(t * 2), 0, TAU); ctx.stroke();
  ctx.restore();
  D.line(ctx, gx + cw / 2, gy, gx + cw / 2, gy + ch, { color: 'rgba(255,255,255,0.14)', lw: 1, dash: [2, 4] });
  D.line(ctx, gx, gy + ch / 2, gx + cw, gy + ch / 2, { color: 'rgba(255,255,255,0.14)', lw: 1, dash: [2, 4] });
  D.text(ctx, 'DC', gx + cw / 2 + 3, gy + ch / 2 - 4, { size: 7.5, family: 'mono', color: 'rgba(220,234,252,0.62)' });
}

function drawHistogram(ctx, x, y, palette, t, accent, accent2) {
  const w = 304, h = 156;
  D.panel(ctx, x, y, w, h, { fill: 'rgba(7,12,23,0.86)', stroke: 'rgba(255,255,255,0.11)', r: 18 });
  D.text(ctx, 'HİSTOGRAM', x + 16, y + 24, { size: 10.5, family: 'mono', weight: 600, color: accent, ls: 1.4 });
  D.text(ctx, 'gri seviye 0–255', x + w - 16, y + 24, { size: 9.5, family: 'mono', color: 'rgba(200,218,242,0.45)', align: 'right' });
  const bins = 32, hist = new Float32Array(bins);
  for (const l of palette.lum) hist[Math.min(bins - 1, Math.floor(l / 256 * bins))]++;
  let hmax = 1; for (const v of hist) if (v > hmax) hmax = v;
  const gx = x + 16, gy = y + 38, cw = w - 32, ch = h - 58;
  const bw = cw / bins;
  for (let i = 0; i < bins; i++) {
    const wob = 1 + 0.08 * Math.sin(t * 1.7 + i * 0.6);
    const bh = Math.max(2, (hist[i] / hmax) * ch * 0.86 * wob);
    const tt = i / (bins - 1);
    const col = tt < 0.55 ? mix(accent2, accent, tt / 0.55) : mix(accent, '#ffe1ef', (tt - 0.55) / 0.45);
    ctx.fillStyle = withAlpha(col, 0.85);
    D.roundRect(ctx, gx + i * bw + 1, gy + ch - bh, bw - 2.2, bh, 2.5);
    ctx.fill();
  }
  D.line(ctx, gx, gy + ch, gx + cw, gy + ch, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  // Hareketli eşik çizgisi
  const tx = gx + cw * (0.38 + 0.24 * Math.sin(t * 0.5));
  D.line(ctx, tx, gy - 2, tx, gy + ch, { color: '#ffe6f3', lw: 1.4, dash: [4, 4] });
  D.tag(ctx, tx + 6, gy + 8, `T = ${Math.round(((tx - gx) / cw) * 255)}`, { color: '#0a0714', bg: '#ffe6f3', size: 9.5, weight: 700, padX: 5, padY: 3, r: 5 });
}

function drawSinc(ctx, x, y, t, accent, accent2, reduced) {
  const w = 392, h = 164;
  D.panel(ctx, x, y, w, h, { fill: 'rgba(7,12,23,0.86)', stroke: 'rgba(255,255,255,0.11)', r: 18 });
  D.text(ctx, 'SAR ODAKLAMA · |sinc|', x + 16, y + 24, { size: 10.5, family: 'mono', weight: 600, color: accent2, ls: 1.4 });
  D.text(ctx, 'PSLR −13,2 dB', x + w - 16, y + 24, { size: 9.5, family: 'mono', color: 'rgba(200,218,242,0.5)', align: 'right' });
  const gx = x + 16, gy = y + 34, cw = w - 32, ch = h - 52, yc = gy + ch * 0.56;
  D.line(ctx, gx, yc, gx + cw, yc, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  const centers = [0.24, 0.55, 0.82];
  const drift = reduced ? 0 : t * 0.02;
  centers.forEach((c0, idx) => {
    const center = mod(c0 + drift * (idx === 1 ? -1 : 1), 1);
    const amp = idx === 1 ? 39 : 24;
    D.plot(ctx, (u) => {
      const dx = (u - center) * cw * 0.42;
      const env = Math.exp(-Math.pow(dx * 0.16, 2));
      const v = dx === 0 ? 1 : Math.sin(dx * 2.4) / (dx * 2.4);
      return -v * env * (0.55 + 0.45 * Math.cos(t * 1.1 + idx));
    }, { x: gx, y: yc, w: cw, amp, color: idx === 1 ? accent : accent2, lw: idx === 1 ? 2.4 : 1.7, alpha: idx === 1 ? 0.95 : 0.62, glow: idx === 1 ? 12 : 0, samples: 220 });
    if (!reduced) {
      const px = gx + center * cw;
      D.glowDot(ctx, px, yc - amp * 0.92, 2.8, idx === 1 ? accent : accent2, 10, 0.8);
    }
  });
  D.text(ctx, 'menzil ↑   azimut →', x + w - 16, y + h - 12, { size: 9, family: 'mono', color: 'rgba(200,218,242,0.38)', align: 'right' });
}

export function drawCover(canvas, t, opts = {}) {
  const { accent = COVER_ACCENT, accent2 = COVER_ACCENT2, reduced = false } = opts;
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
  const g = ctx.createLinearGradient(0, 0, W * 0.45, H);
  g.addColorStop(0, '#090d1c'); g.addColorStop(0.55, '#060a14'); g.addColorStop(1, '#04070e');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  let rg = ctx.createRadialGradient(W * 0.72, H * 0.44, 0, W * 0.72, H * 0.44, 700);
  rg.addColorStop(0, withAlpha(accent2, 0.13)); rg.addColorStop(0.55, withAlpha(accent2, 0.03)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  rg = ctx.createRadialGradient(W * 0.04, H * 0.95, 0, W * 0.04, H * 0.95, 760);
  rg.addColorStop(0, withAlpha(accent, 0.15)); rg.addColorStop(0.5, withAlpha(accent, 0.04)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);

  // Izgara
  ctx.save();
  ctx.strokeStyle = 'rgba(200,220,255,0.04)'; ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.restore();

  // Sol taraf okunabilirlik perdesi
  const lg = ctx.createLinearGradient(0, 0, W * 0.6, 0);
  lg.addColorStop(0, 'rgba(4,7,13,0.92)'); lg.addColorStop(0.5, 'rgba(4,7,13,0.72)'); lg.addColorStop(0.82, 'rgba(4,7,13,0.18)'); lg.addColorStop(1, 'rgba(4,7,13,0)');
  ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);

  // Sağ üst dekoratif yaylar
  ctx.save();
  ctx.translate(W - 10, 20);
  const rot = reduced ? 0.2 : t * 0.02;
  ctx.rotate(rot);
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.arc(0, 0, 320 + i * 80, 0.25, Math.PI * 0.6);
    ctx.strokeStyle = withAlpha(i % 2 ? accent : accent2, 0.09 - i * 0.02); ctx.lineWidth = 1.3; ctx.stroke();
  }
  ctx.restore();

  // Sağ yarıda süzülen piksel parçacıkları
  if (!reduced) {
    for (let i = 0; i < 26; i++) {
      const px = 800 + rand(i * 2.13 + 1) * 760;
      const py = mod(rand(i * 4.71 + 3) * 900 - t * (8 + rand(i) * 16), 920) - 10;
      const col = i % 3 === 0 ? accent : i % 3 === 1 ? accent2 : '#ffffff';
      ctx.fillStyle = withAlpha(col, 0.18 + 0.12 * Math.sin(t * 1.6 + i));
      const s = 2 + rand(i * 7.1) * 2.4;
      ctx.fillRect(px, py, s, s);
    }
  }

  // Piksel laboratuvarı
  const palette = buildPalette();
  drawPixelLab(ctx, t, palette, accent, accent2, reduced);

  // İnce çerçeve & köşe işaretleri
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
