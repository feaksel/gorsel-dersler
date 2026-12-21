// Sertifikasyon dersine özgü sahne yardımcıları (1600×900 dünya)
import * as D from '../engine/draw.js';

export const { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand } = D;
export const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
export const between = (u, a, b) => clamp((u - a) / (b - a), 0, 1);

export function bez(p0, p1, p2, s) {
  const m = 1 - s;
  return [m * m * p0[0] + 2 * m * s * p1[0] + s * s * p2[0], m * m * p0[1] + 2 * m * s * p1[1] + s * s * p2[1]];
}

/** Poliline üzerinde akan paketler + isteğe bağlı taban çizgi. */
export function flow(ctx, pts, t, opts = {}) {
  const { color = '#f6b64e', lw = 2, count = 5, speed = 0.22, size = 3.4, alpha = 1, dash = null, base = 0.22, offset = 0, tail = 2, reverse = false, progress = 1 } = opts;
  if (alpha <= 0.001 || pts.length < 2) return;
  const segLens = [];
  let totalLen = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    segLens.push(l); totalLen += l;
  }
  const at = (s) => {
    let d = clamp(s) * totalLen;
    for (let i = 0; i < segLens.length; i++) {
      if (d <= segLens[i] || i === segLens.length - 1) {
        const k = segLens[i] > 0 ? clamp(d / segLens[i]) : 0;
        return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)];
      }
      d -= segLens[i];
    }
    return pts[pts.length - 1];
  };
  // taban çizgi
  if (base > 0) {
    ctx.save();
    ctx.strokeStyle = withAlpha(color, base * alpha);
    ctx.lineWidth = lw;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    const n = 64, pCount = Math.max(2, Math.round(n * progress));
    for (let i = 0; i <= pCount; i++) {
      const q = at((i / pCount) * progress);
      if (i === 0) ctx.moveTo(q[0], q[1]); else ctx.lineTo(q[0], q[1]);
    }
    ctx.stroke();
    ctx.restore();
  }
  // paketler
  if (count > 0) {
    for (let i = 0; i < count; i++) {
      let s = mod(t * speed + i / count + offset, 1);
      if (reverse) s = 1 - s;
      if (s > progress) continue;
      const [x, y] = at(s);
      const fade = Math.min(1, s * 8, (1 - s) * 8);
      for (let k = 1; k <= tail; k++) {
        const sk = mod(s - k * 0.014 * (reverse ? -1 : 1), 1);
        const [tx, ty] = at(sk);
        D.circle(ctx, tx, ty, size * (1 - k / (tail + 2)), { fill: color, alpha: alpha * fade * 0.2 * (1 - k / (tail + 1)) });
      }
      D.glowDot(ctx, x, y, size, color, 12, alpha * fade);
    }
  }
}

/** Düz ok + akan paketler. */
export function arrowFlow(ctx, x1, y1, x2, y2, t, opts = {}) {
  const { color = '#f6b64e', lw = 2.2, alpha = 1, count = 3, speed = 0.24, size = 3.2, head = 10, dash = null, progress = 1, base = 0.26 } = opts;
  if (alpha <= 0.001) return;
  const pts = [];
  const n = 24;
  for (let i = 0; i <= n; i++) pts.push([lerp(x1, x2, i / n), lerp(y1, y2, i / n)]);
  if (base > 0) {
    ctx.save();
    ctx.strokeStyle = withAlpha(color, base * alpha); ctx.lineWidth = lw; ctx.lineCap = 'round';
    if (dash) ctx.setLineDash(dash);
    const ex = lerp(x1, x2, progress), ey = lerp(y1, y2, progress);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.restore();
    if (progress > 0.2) {
      const ang = Math.atan2(y2 - y1, x2 - x1);
      ctx.save(); ctx.fillStyle = withAlpha(color, alpha * 0.85); ctx.globalAlpha *= 1;
      ctx.beginPath();
      ctx.moveTo(ex, ey);
      ctx.lineTo(ex - head * Math.cos(ang - 0.42), ey - head * Math.sin(ang - 0.42));
      ctx.lineTo(ex - head * Math.cos(ang + 0.42), ey - head * Math.sin(ang + 0.42));
      ctx.closePath(); ctx.fill(); ctx.restore();
    }
  }
  if (count > 0) flow(ctx, pts, t, { color, lw, count, speed, size, alpha, base: 0, progress });
}

/** Sağ üst köşede canlı "HUD" okuma paneli. */
export function hudCard(ctx, x, y, w, h, title, value, sub, color, opts = {}) {
  const { alpha = 1, fill = 'rgba(8,13,24,0.82)' } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  const p = opts.panel !== false;
  if (p) D.panel(ctx, x, y, w, h, { fill, stroke: withAlpha(color, 0.3), r: 14, lw: 1.2 });
  D.roundRect(ctx, x + 12, y + 14, 4, h - 28, 2); ctx.fillStyle = withAlpha(color, 0.95); ctx.fill();
  D.text(ctx, title, x + 26, y + 23, { size: 10.2, family: 'mono', weight: 600, color: withAlpha(color, 0.92), ls: 0.9, upper: true });
  D.text(ctx, value, x + 26, y + Math.min(h - 22, 52), { size: opts.valueSize || 21, family: 'display', weight: 600, color: '#f4f9fe', maxWidth: w - 34 });
  if (sub) D.text(ctx, sub, x + 26, y + h - 11, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.58)', maxWidth: w - 34 });
  ctx.restore();
}

/** Etiketli kutu (süreç adımı / düğüm). */
export function nodeBox(ctx, x, y, w, h, label, opts = {}) {
  const { color = '#f6b64e', active = 1, sub = null, size = 14, fill = 'rgba(8,14,26,0.88)', align = 'center', radius = 11, lw = 1.5, alpha = 1, tag: tagTxt = null } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  if (active > 0.02) {
    ctx.shadowColor = withAlpha(color, 0.4 * active); ctx.shadowBlur = 16;
  }
  D.roundRect(ctx, x, y, w, h, radius);
  ctx.fillStyle = fill; ctx.fill();
  ctx.shadowBlur = 0; ctx.shadowColor = 'transparent';
  ctx.strokeStyle = withAlpha(color, 0.25 + 0.55 * active); ctx.lineWidth = lw + active * 0.7;
  ctx.stroke();
  ctx.restore();
  const tx = align === 'center' ? x + w / 2 : x + 14;
  const ty = sub ? y + h / 2 - 4 : y + h / 2 + 1;
  const a = align === 'center' ? 'center' : 'left';
  D.text(ctx, label, tx, ty, { size, family: 'display', weight: 600, color: '#f3f8fd', align: a, baseline: 'middle', maxWidth: w - 18, alpha });
  if (sub) D.text(ctx, sub, tx, ty + 18, { size: 10.2, family: 'mono', color: withAlpha(color, 0.82), align: a, baseline: 'middle', maxWidth: w - 18, alpha });
  if (tagTxt) D.tag(ctx, x + 8, y + 14, tagTxt, { color, bg: withAlpha(color, 0.1), border: withAlpha(color, 0.28), size: 8.8, padX: 6, padY: 3, r: 5, alpha, weight: 700 });
}

/** Gerçek fotoğraf kartı + kaynak atfı. */
export function photoPanel(ctx, rel, x, y, w, h, t, opts = {}) {
  const { accent = '#f6b64e', badge = null, caption = null, alpha = 1, alignY = 0.4, tint = 0.14, kenBurns = 0.035 } = opts;
  if (alpha <= 0.001) return;
  D.photoCard(ctx, rel, x, y, w, h, {
    accent, badge, caption, alpha, alignY, tint, t, kenBurns,
    stroke: withAlpha(accent, 0.42), r: 14,
  });
}

/** Küçük onay işareti dairesi. */
export function checkDot(ctx, x, y, r, on, color = '#6ee7a8', alpha = 1) {
  D.circle(ctx, x, y, r, { fill: on ? withAlpha(color, 0.9) : 'rgba(255,255,255,0.05)', stroke: withAlpha(on ? color : 'rgba(255,255,255,0.28)', 0.9), lw: 1.6, alpha });
  if (on) D.text(ctx, '✓', x, y + r * 0.36, { size: r * 1.25, family: 'body', weight: 700, color: '#06110b', align: 'center', alpha });
}

/** Yatay tarayıcı ışık şeridi. */
export function sweep(ctx, x, y, w, h, t, color = '#f6b64e', alpha = 0.12, speed = 0.09) {
  const yy = y + mod(t * speed, 1) * (h + 70) - 70;
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  const g = ctx.createLinearGradient(0, yy - 35, 0, yy + 35);
  g.addColorStop(0, withAlpha(color, 0)); g.addColorStop(0.5, withAlpha(color, alpha)); g.addColorStop(1, withAlpha(color, 0));
  ctx.fillStyle = g; ctx.fillRect(x, yy - 35, w, 70);
  ctx.restore();
}

/** Yıldırım kıvılcımı (Bölüm 22 / yıldırım sahneleri). */
export function bolt(ctx, x1, y1, x2, y2, t, color = '#f6b64e', alpha = 1, seed = 1, amp = 16) {
  if (alpha <= 0.001) return;
  const n = 7;
  ctx.save(); ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color; ctx.lineWidth = 2.4; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.shadowColor = color; ctx.shadowBlur = 14;
  ctx.beginPath(); ctx.moveTo(x1, y1);
  const nx = -(y2 - y1), ny = x2 - x1, len = Math.hypot(nx, ny) || 1;
  for (let i = 1; i < n; i++) {
    const s = i / n;
    const off = Math.sin(s * Math.PI) * amp * (rand(seed + i * 3.7 + Math.floor(t * 9)) - 0.5) * 2;
    ctx.lineTo(lerp(x1, x2, s) + (nx / len) * off, lerp(y1, y2, s) + (ny / len) * off);
  }
  ctx.lineTo(x2, y2); ctx.stroke();
  ctx.restore();
}

/** Akan çift yönlü ok (validation/verification gibi). */
export function biArrow(ctx, x1, y1, x2, y2, t, opts = {}) {
  const { color = '#6fd6ff', lw = 2, label = null, size = 11, alpha = 1 } = opts;
  D.arrow(ctx, x1, y1, x2, y2, { color, lw, head: 9, double: true, alpha });
  const pts = []; for (let i = 0; i <= 20; i++) pts.push([lerp(x1, x2, i / 20), lerp(y1, y2, i / 20)]);
  flow(ctx, pts, t, { color, count: 3, speed: 0.26, size: 2.6, alpha, base: 0 });
  flow(ctx, pts, t, { color, count: 3, speed: 0.26, size: 2.6, alpha: alpha * 0.9, base: 0, reverse: true, offset: 0.5 });
  if (label) D.tag(ctx, (x1 + x2) / 2, (y1 + y2) / 2 - 16, label, { color, bg: 'rgba(8,14,26,0.88)', border: withAlpha(color, 0.3), size, align: 'center', weight: 600, padX: 8, padY: 4, r: 6 });
}

/** Basit hava aracı üstten silueti (izlenebilirlik / sistem ağı sahneleri). */
export function planeSilhouette(ctx, cx, cy, scale, accent, accent2, opts = {}) {
  const { alpha = 1, rot = 0, fill = 'rgba(18,28,46,0.92)' } = opts;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(cx, cy); ctx.rotate(rot); ctx.scale(scale, scale);
  ctx.fillStyle = fill; ctx.strokeStyle = withAlpha(accent, 0.6); ctx.lineWidth = 1.7 / scale;
  // gövde
  ctx.beginPath();
  ctx.moveTo(0, -170);
  ctx.bezierCurveTo(14, -140, 18, -92, 18, -34);
  ctx.bezierCurveTo(19, 46, 13, 104, 8, 142);
  ctx.lineTo(-8, 142);
  ctx.bezierCurveTo(-13, 104, -19, 46, -18, -34);
  ctx.bezierCurveTo(-18, -92, -14, -140, 0, -170);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  // kanatlar
  ctx.beginPath(); ctx.moveTo(-17, -30); ctx.lineTo(-138, 40); ctx.lineTo(-138, 62); ctx.lineTo(-17, 50); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(17, -30); ctx.lineTo(138, 40); ctx.lineTo(138, 62); ctx.lineTo(17, 50); ctx.closePath(); ctx.fill(); ctx.stroke();
  // kuyruk
  ctx.beginPath(); ctx.moveTo(-8, 112); ctx.lineTo(-60, 158); ctx.lineTo(-60, 172); ctx.lineTo(-7, 148); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(8, 112); ctx.lineTo(60, 158); ctx.lineTo(60, 172); ctx.lineTo(7, 148); ctx.closePath(); ctx.fill(); ctx.stroke();
  // kokpit
  ctx.beginPath(); ctx.moveTo(-7, -140); ctx.quadraticCurveTo(0, -152, 7, -140); ctx.lineTo(5, -122); ctx.lineTo(-5, -122); ctx.closePath();
  ctx.fillStyle = withAlpha(accent2, 0.5); ctx.fill();
  ctx.restore();
}
