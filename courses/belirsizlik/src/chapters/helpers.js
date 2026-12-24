// Belirsizlik mühendisliği sahneleri için ortak yüksek hassasiyetli görsel yardımcılar
import * as D from '../engine/draw.js';

export const { W, H, TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand } = D;
export const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

export const C = {
  sky: '#38bdf8',
  amber: '#f59e0b',
  mint: '#34d399',
  rose: '#fb7185',
  violet: '#a78bfa',
  cyan: '#22d3ee',
  gold: '#fbbf24',
  white: '#f4f8fe',
  soft: 'rgba(218,232,250,0.78)',
  dim: 'rgba(196,214,238,0.52)',
  grid: 'rgba(215,235,255,0.08)',
  card: 'rgba(8,14,26,0.82)',
};

/** 1B Gauss yoğunluk değeri (normalize peak = 1). */
export const gauss = (x, mu = 0, sig = 1) => Math.exp(-0.5 * ((x - mu) / sig) ** 2);

/** Standart hata fonksiyonu erf(x) yaklaşımı (Abramowitz & Stegun 7.1.26, < 1.5e-7). */
export function erf(x) {
  const s = x < 0 ? -1 : 1;
  const a = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * a);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t) * Math.exp(-a * a);
  return s * y;
}

/** Standart normal CDF Φ(z). */
export const normCdf = (z) => 0.5 * (1 + erf(z / Math.SQRT2));

/** Deterministik Box-Muller 2B Gauss örneği. */
export function gaussPair(seed) {
  const u1 = Math.max(1e-6, rand(seed * 3.17 + 0.71));
  const u2 = rand(seed * 7.91 + 2.33);
  const r = Math.sqrt(-2 * Math.log(u1));
  return [r * Math.cos(TAU * u2), r * Math.sin(TAU * u2)];
}

/** 1B Gauss eğrisi + belirli [a,b] aralığını gölgelendirme. */
export function drawBell(ctx, x, y, w, h, opts = {}) {
  const {
    xMin = -4, xMax = 4, mu = 0, sig = 1, color = C.sky, fillAlpha = 0.14,
    lw = 2.8, glow = 12, shade = null, shadeColor = null, shadeAlpha = 0.28,
    alpha = 1, dash = null, peakScale = 1,
  } = opts;
  if (alpha <= 0.001) return;
  const px = (v) => x + ((v - xMin) / (xMax - xMin)) * w;
  const py = (v) => y + h - h * 0.9 * peakScale * gauss(v, mu, sig);

  ctx.save();
  ctx.globalAlpha *= alpha;

  // İsteğe bağlı gölgeli bölge [sa, sb]
  if (shade) {
    const [sa, sb] = shade;
    const a0 = clamp(sa, xMin, xMax), b0 = clamp(sb, xMin, xMax);
    if (b0 > a0) {
      ctx.beginPath();
      ctx.moveTo(px(a0), y + h);
      for (let i = 0; i <= 120; i++) {
        const v = lerp(a0, b0, i / 120);
        ctx.lineTo(px(v), py(v));
      }
      ctx.lineTo(px(b0), y + h);
      ctx.closePath();
      ctx.fillStyle = withAlpha(shadeColor || color, shadeAlpha);
      ctx.fill();
    }
  }

  // Genel hafif dolgu
  if (fillAlpha > 0) {
    ctx.beginPath();
    ctx.moveTo(px(xMin), y + h);
    for (let i = 0; i <= 180; i++) {
      const v = lerp(xMin, xMax, i / 180);
      ctx.lineTo(px(v), py(v));
    }
    ctx.lineTo(px(xMax), y + h);
    ctx.closePath();
    ctx.fillStyle = withAlpha(color, fillAlpha);
    ctx.fill();
  }

  // Eğri çizgisi
  ctx.beginPath();
  for (let i = 0; i <= 200; i++) {
    const v = lerp(xMin, xMax, i / 200);
    const xx = px(v), yy = py(v);
    if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  if (dash) ctx.setLineDash(dash);
  if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
  ctx.stroke();
  ctx.restore();
  return { px, py };
}

/** 2×2 kovaryans matrisinin özdeğer ve dönme açısını hesaplar. */
export function covEigen(sx, sy, rho) {
  const sxx = sx * sx, syy = sy * sy, sxy = rho * sx * sy;
  const tr = (sxx + syy) / 2;
  const diff = (sxx - syy) / 2;
  const disc = Math.sqrt(diff * diff + sxy * sxy);
  const l1 = Math.max(1e-9, tr + disc);
  const l2 = Math.max(1e-9, tr - disc);
  const angle = 0.5 * Math.atan2(2 * sxy, sxx - syy);
  return { l1, l2, a1: Math.sqrt(l1), a2: Math.sqrt(l2), angle };
}

/** Döndürülmüş kovaryans elipsi çizer. */
export function drawEllipse(ctx, cx, cy, rx, ry, angle, opts = {}) {
  const { stroke = C.sky, fill = null, lw = 2.2, dash = null, alpha = 1, glow = 0 } = opts;
  if (alpha <= 0.001 || rx <= 0 || ry <= 0) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(cx, cy);
  ctx.rotate(-angle);
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, TAU);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    if (dash) ctx.setLineDash(dash);
    if (glow) { ctx.shadowColor = stroke; ctx.shadowBlur = glow; }
    ctx.stroke();
  }
  ctx.restore();
}

/** Alt veya yan HUD istatistik kartı. */
export function metricCard(ctx, x, y, w, h, label, value, sub, col, alpha = 1) {
  if (alpha <= 0.001) return;
  D.panel(ctx, x, y, w, h, {
    fill: D.mix('#070e1b', col, 0.08),
    stroke: withAlpha(col, 0.34),
    r: 15, alpha,
  });
  D.roundRect(ctx, x + 13, y + 14, 4, h - 28, 2);
  ctx.save(); ctx.globalAlpha *= alpha; ctx.fillStyle = col; ctx.fill(); ctx.restore();
  D.text(ctx, label, x + 26, y + 27, { size: 10.5, family: 'mono', weight: 600, color: col, ls: 0.9, alpha, maxWidth: w - 36 });
  D.text(ctx, value, x + 26, y + 57, { size: 23, family: 'display', weight: 600, color: C.white, alpha, maxWidth: w - 36 });
  if (sub) D.text(ctx, sub, x + 26, y + h - 14, { size: 11.2, family: 'mono', color: C.dim, alpha, maxWidth: w - 36 });
}

/** Yatay yüzde / katkı çubuğu. */
export function hBar(ctx, x, y, w, h, frac, col, label, valText, alpha = 1) {
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  D.text(ctx, label, x, y - 7, { size: 12.2, family: 'mono', weight: 600, color: C.soft });
  D.text(ctx, valText, x + w, y - 7, { size: 12.2, family: 'mono', weight: 700, color: col, align: 'right' });
  D.roundRect(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fill();
  const fw = Math.max(h, w * clamp(frac, 0, 1));
  D.roundRect(ctx, x, y, fw, h, h / 2);
  ctx.fillStyle = col;
  ctx.fill();
  ctx.restore();
}
