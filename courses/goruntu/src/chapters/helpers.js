// Sahne çizimleri için ortak yardımcılar: gerçek görsel kırpımları, histogram, matris
import * as D from '../engine/draw.js';
import * as I from '../labs/imgproc.js';

export const PAL = {
  pink: '#f472b6', blue: '#7cc4ff', green: '#6ee7a8', amber: '#fbbf24', violet: '#a78bfa',
  red: '#fb7185', orange: '#ff8f6b', white: '#f5f8fd', muted: 'rgba(214,228,246,0.74)', dim: 'rgba(204,220,244,0.52)',
  panel: 'rgba(8,14,26,0.78)', panelStroke: 'rgba(255,255,255,0.11)',
};
export { I };

const thumbCache = new Map();

/** Gerçek görselden kare kırpım (RGBA + gri + canvas). Görsel yüklenmemişse null. */
export function thumb(rel, size = 96) {
  const key = `${rel}@${size}`;
  if (thumbCache.has(key)) return thumbCache.get(key);
  const img = D.getImage(rel);
  if (!img) { thumbCache.set(key, null); return null; }
  const cv = document.createElement('canvas');
  cv.width = size; cv.height = size;
  const cx = cv.getContext('2d', { willReadFrequently: true });
  const iw = img.naturalWidth, ih = img.naturalHeight;
  const side = Math.min(iw, ih);
  cx.drawImage(img, (iw - side) / 2, (ih - side) / 2, side, side, 0, 0, size, size);
  const rgba = cx.getImageData(0, 0, size, size).data;
  const gray = I.rgbToGray(rgba, size, size);
  const entry = { rgba, gray, w: size, h: size, canvas: cv, img };
  thumbCache.set(key, entry);
  return entry;
}

const procCache = new Map();
/** Kırpılmış gerçek görüntüye saf fonksiyon uygulayıp canvas önbelleğine yazar. */
export function procThumb(key, rel, size, fn) {
  const ck = `${key}:${rel}:${size}`;
  if (procCache.has(ck)) return procCache.get(ck);
  const src = thumb(rel, size);
  if (!src) { procCache.set(ck, null); return null; }
  const out = fn(src.rgba, size, size, src.gray);
  const data = out && out.length === size * size * 4 ? out : I.grayToRgb(out, size, size);
  const cv = document.createElement('canvas'); cv.width = size; cv.height = size;
  const cx = cv.getContext('2d');
  cx.putImageData(new ImageData(new Uint8ClampedArray(data), size, size), 0, 0);
  procCache.set(ck, cv);
  return cv;
}

/** Yuvarlatılmış çerçeve içine canvas/görsel çizer. */
export function drawCv(ctx, cv, x, y, w, h, opts = {}) {
  const { r = 12, stroke = 'rgba(255,255,255,0.22)', lw = 1.4, fit = 'cover', alpha = 1, label = null, smooth = true } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  D.roundRect(ctx, x, y, w, h, r);
  ctx.fillStyle = 'rgba(7,11,20,0.9)';
  ctx.fill();
  ctx.save();
  D.roundRect(ctx, x, y, w, h, r);
  ctx.clip();
  if (cv) {
    const cw = cv.width, ch = cv.height;
    ctx.imageSmoothingEnabled = smooth;
    if (fit === 'cover') {
      const s = Math.max(w / cw, h / ch);
      const dw = cw * s, dh = ch * s;
      ctx.drawImage(cv, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    } else {
      const s = Math.min(w / cw, h / ch);
      const dw = cw * s, dh = ch * s;
      ctx.drawImage(cv, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    }
  }
  const vg = ctx.createLinearGradient(0, y, 0, y + h);
  vg.addColorStop(0, 'rgba(4,8,16,0.05)'); vg.addColorStop(0.65, 'rgba(4,8,16,0.05)'); vg.addColorStop(1, 'rgba(4,8,16,0.5)');
  ctx.fillStyle = vg; ctx.fillRect(x, y, w, h);
  if (label) {
    D.text(ctx, label, x + 12, y + h - 12, { size: 12.5, family: 'mono', weight: 600, color: 'rgba(240,246,254,0.94)', maxWidth: w - 24, shadow: { color: 'rgba(0,0,0,0.8)', blur: 6, y: 1 } });
  }
  ctx.restore();
  D.roundRect(ctx, x, y, w, h, r);
  ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke();
  ctx.restore();
}

/** Küçük çerçeve paneli + mono başlık. */
export function box(ctx, x, y, w, h, title = null, opts = {}) {
  const { accent = PAL.pink, fill = 'rgba(8,14,26,0.78)', stroke = 'rgba(255,255,255,0.10)', r = 18, sub = null, titleColor = null, alpha = 1 } = opts;
  D.panel(ctx, x, y, w, h, { fill, stroke, r, alpha });
  if (title) {
    D.text(ctx, title, x + 18, y + 28, { size: 12, family: 'mono', weight: 600, color: titleColor || accent, ls: 1.4, alpha });
    if (sub) {
      const tW = D.measureText(ctx, title, { size: 12, weight: 600, family: 'mono', ls: 1.4 });
      const avail = w - 36 - tW - 16;
      let sText = String(sub), ss = 11;
      let sW = D.measureText(ctx, sText, { size: ss, weight: 500, family: 'mono' });
      if (sW > avail && avail > 28) {
        ss = Math.max(8.4, Math.min(11, (ss * avail) / sW));
        sW = D.measureText(ctx, sText, { size: ss, weight: 500, family: 'mono' });
        if (sW > avail) {
          while (sText.length > 2 && D.measureText(ctx, sText + '…', { size: ss, weight: 500, family: 'mono' }) > avail) sText = sText.slice(0, -1);
          sText = sText.trimEnd() + '…';
        }
        D.text(ctx, sText, x + w - 18, y + 28, { size: ss, family: 'mono', color: 'rgba(206,222,244,0.52)', align: 'right', alpha });
      } else if (avail > 20) {
        D.text(ctx, sText, x + w - 18, y + 28, { size: ss, family: 'mono', color: 'rgba(206,222,244,0.52)', align: 'right', alpha });
      }
    }
  }
}

/** Histogram çizimi (normalize 0..1 veya ham dizi). */
export function histDraw(ctx, hist, x, y, w, h, opts = {}) {
  const { color = PAL.pink, fill = null, lw = 2, alpha = 0.95, log = false, max = null, lwFill = true, baseline = true } = opts;
  const vals = log ? Array.from(hist, (v) => Math.log1p(v)) : Array.from(hist);
  const mx = max || Math.max(...vals, 1e-6);
  ctx.save(); ctx.globalAlpha *= alpha;
  ctx.beginPath();
  for (let i = 0; i < vals.length; i++) {
    const px = x + (i / (vals.length - 1)) * w;
    const py = y + h - (vals[i] / mx) * h;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  if (fill) {
    ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath();
    ctx.fillStyle = fill; ctx.fill();
    ctx.beginPath();
    for (let i = 0; i < vals.length; i++) {
      const px = x + (i / (vals.length - 1)) * w;
      const py = y + h - (vals[i] / mx) * h;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
  }
  ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineJoin = 'round';
  ctx.stroke();
  if (baseline) { ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.stroke(); }
  ctx.restore();
}

/** Küçük matris görselleştirme (kernel, DFT çekirdeği, tensör vb.). */
export function matrixDraw(ctx, rows, x, y, cell, opts = {}) {
  const { accent = PAL.pink, accent2 = PAL.blue, highlight = null, fontSize = null, fmt = (v) => (Number.isInteger(v) ? String(v) : Number(v).toFixed(2)), alpha = 1, rounded = 6, gap = 4, bg = null, textColor = '#f6f9fd' } = opts;
  const n = rows.length, m = rows[0].length;
  let maxAbs = 1e-6;
  rows.forEach((r) => r.forEach((v) => { maxAbs = Math.max(maxAbs, Math.abs(v)); }));
  const fs = fontSize || Math.min(cell * 0.4, 20);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      const v = rows[i][j];
      const cx = x + j * (cell + gap), cy = y + i * (cell + gap);
      const a = Math.min(1, Math.abs(v) / maxAbs);
      let f = bg;
      if (!f) {
        if (v > 0) f = D.withAlpha(accent2, 0.12 + 0.5 * a);
        else if (v < 0) f = D.withAlpha(accent, 0.12 + 0.5 * a);
        else f = 'rgba(255,255,255,0.035)';
      }
      D.roundRect(ctx, cx, cy, cell, cell, rounded);
      ctx.save(); ctx.globalAlpha *= alpha; ctx.fillStyle = f; ctx.fill();
      const hl = highlight && highlight(i, j);
      if (hl) { ctx.strokeStyle = hl; ctx.lineWidth = 2.2; ctx.shadowColor = hl; ctx.shadowBlur = 10; }
      else { ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 1; }
      ctx.stroke();
      ctx.restore();
      D.text(ctx, typeof v === 'number' ? fmt(v) : String(v), cx + cell / 2, cy + cell / 2 + fs * 0.34, {
        size: fs, family: 'mono', weight: 600, color: Math.abs(v) < 1e-9 ? 'rgba(206,222,244,0.4)' : textColor, align: 'center', alpha,
      });
    }
  }
}

/** Renkli etiketli ok. */
export function arrowTag(ctx, x1, y1, x2, y2, label, opts = {}) {
  const { color = PAL.blue, lw = 2.2, head = 9, size = 12, labelDy = -10, alpha = 1, curve = 0, progress = 1 } = opts;
  D.arrow(ctx, x1, y1, x2, y2, { color, lw, head, curve, alpha, progress });
  if (label && progress > 0.5) {
    const mx = (x1 + x2) / 2 - (y2 - y1) * curve * 0.5, my = (y1 + y2) / 2 + (x2 - x1) * curve * 0.5 + labelDy;
    D.text(ctx, label, mx, my, { size, family: 'mono', weight: 600, color, align: 'center', alpha });
  }
}

/** Alt bilgi şeridi — altyazı katmanı sahnenin altını kapladığı için görsel olarak çizilmez. */
export function footerNote() { /* altyazı alanıyla çakışmaması için sahne içine çizim yapılmaz */ }

/** Küçük rozet (adım numarası vs.). */
export function badge(ctx, x, y, label, opts = {}) {
  const { color = PAL.pink, size = 11.5 } = opts;
  return D.tag(ctx, x, y, label, { color, bg: D.withAlpha(color, 0.12), border: D.withAlpha(color, 0.34), size, upper: true, ls: 0.8, weight: 600 });
}

/** Tıklama/animasyon yumuşatma için yardımcılar. */
export const T = {
  sin: (t, f = 1, p = 0) => Math.sin(t * f + p),
  pulse: (t, f = 1, p = 0) => 0.5 + 0.5 * Math.sin(t * f + p),
  appear: (u, a, b) => D.ease.outCubic(D.prog(u, a, b)),
  between: (u, a, b) => D.clamp((u - a) / (b - a), 0, 1),
};

/** Gerçek görselin gri kırpımını verir (hazır değilse null). */
export function grayOf(rel, size = 128) { const t = thumb(rel, size); return t ? t.gray : null; }
