// Ortak EH sahne görsel yardımcıları — tüm bölümler aynı görsel dili konuşur
import * as D from '../engine/draw.js';

const { TAU, clamp, lerp, mod, withAlpha, rand } = D;

export const PAL = {
  red: '#ff5d73', amber: '#ffb347', cyan: '#7ee0ff', green: '#6ee7a8',
  violet: '#c4a1ff', white: '#f2f6fc', pink: '#ff9db0', gold: '#ffd166', blue: '#6aa9ff', dim: 'rgba(212,226,246,0.62)',
};

export function bez(p0, p1, p2, s) {
  const m = 1 - s;
  return [m * m * p0[0] + 2 * m * s * p1[0] + s * s * p2[0], m * m * p0[1] + 2 * m * s * p1[1] + s * s * p2[1]];
}

export function panelTitle(ctx, x, y, title, color = PAL.amber, tag = null, panelW = 0) {
  D.text(ctx, title, x + 18, y + 24, { size: 10.6, family: 'mono', weight: 600, color, ls: 1.05 });
  if (tag) D.tag(ctx, panelW ? x + panelW - 16 : x + 18, y + 24, tag, { color, bg: withAlpha(color, 0.1), border: withAlpha(color, 0.25), size: 8.8, align: panelW ? 'right' : 'left' });
}

export function statCard(ctx, x, y, w, h, o = {}) {
  const { label, value, sub = '', color = PAL.amber, alpha = 1, accentSide = true, valueSize = 24, bg = 'rgba(8,14,26,0.72)' } = o;
  if (alpha <= 0.001) return;
  D.panel(ctx, x, y, w, h, { fill: bg, stroke: withAlpha(color, 0.26), r: 14, alpha });
  if (accentSide) { D.roundRect(ctx, x + 12, y + 13, 4, h - 26, 2); ctx.fillStyle = withAlpha(color, alpha); ctx.fill(); }
  D.text(ctx, label, x + 26, y + 23, { size: 9.6, family: 'mono', weight: 600, color: withAlpha(color, alpha), ls: 0.8, maxWidth: w - 40 });
  D.text(ctx, value, x + 26, y + h - (sub ? 26 : 14), { size: valueSize, family: 'display', weight: 600, color: '#f6f9fe', alpha, maxWidth: w - 40, ls: -0.5 });
  if (sub) D.text(ctx, sub, x + 26, y + h - 10, { size: 10.4, family: 'mono', color: 'rgba(212,226,246,0.56)', alpha, maxWidth: w - 40 });
}

export function eqCard(ctx, x, y, w, h, o = {}) {
  const { title, eq, lines = [], result = '', color = PAL.amber, alpha = 1 } = o;
  if (alpha <= 0.001) return;
  D.panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(color, 0.22), r: 14, alpha });
  D.text(ctx, title, x + 16, y + 22, { size: 9.4, family: 'mono', weight: 600, color, ls: 0.9, alpha, maxWidth: w - 32 });
  let yy = y + 46;
  if (eq) { D.text(ctx, eq, x + 16, yy, { size: 13.2, family: 'mono', weight: 500, color: '#f0f6fe', alpha, maxWidth: w - 32 }); yy += 23; }
  lines.forEach((ln) => {
    D.text(ctx, ln, x + 16, yy, { size: 10.4, family: 'mono', color: 'rgba(212,226,246,0.64)', alpha, maxWidth: w - 32 });
    yy += 18;
  });
  if (result) D.text(ctx, result, x + w - 16, y + h - 14, { size: 13.4, family: 'mono', weight: 600, color, align: 'right', alpha, maxWidth: w - 32 });
}

export function drawPpi(ctx, cx, cy, R, t, o = {}) {
  const {
    accent = PAL.red, accent2 = PAL.amber, sweepSpeed = 0.9, bg = 'rgba(6,11,21,0.72)',
    blips = [], jammer = null, chaff = null, rings = 4, ticks = true, sweepAlpha = 0.85, labels = true,
    sweepOn = true, noise = 0,
  } = o;
  // ışıma
  const halo = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R * 1.45);
  halo.addColorStop(0, withAlpha(accent2, 0.1)); halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo; ctx.fillRect(cx - R * 1.5, cy - R * 1.5, R * 3, R * 3);
  const bgG = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
  bgG.addColorStop(0, withAlpha(accent, 0.09)); bgG.addColorStop(0.7, bg); bgG.addColorStop(1, 'rgba(5,9,17,0.86)');
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fillStyle = bgG; ctx.fill(); ctx.clip();
  for (let i = 1; i <= rings; i++) {
    ctx.beginPath(); ctx.arc(cx, cy, (R * i) / rings, 0, TAU);
    ctx.strokeStyle = withAlpha(accent2, i === rings ? 0.34 : 0.13); ctx.lineWidth = i === rings ? 1.6 : 1; ctx.stroke();
  }
  for (let a = 0; a < 360; a += 30) {
    const rad = (a * Math.PI) / 180;
    D.line(ctx, cx + Math.cos(rad) * 14, cy + Math.sin(rad) * 14, cx + Math.cos(rad) * R, cy + Math.sin(rad) * R, { color: 'rgba(220,235,255,0.06)', lw: 1 });
  }
  // jammer sektörü
  if (jammer) {
    const az = (jammer.azDeg * Math.PI) / 180 - Math.PI / 2;
    const half = ((jammer.halfDeg || 16) * Math.PI) / 180;
    const r0 = R * (jammer.r0 ?? 0.25), r1 = R * (jammer.r1 ?? 1);
    const jg = ctx.createRadialGradient(cx, cy, r0, cx, cy, r1);
    jg.addColorStop(0, withAlpha(accent2, 0.02)); jg.addColorStop(0.55, withAlpha(accent2, 0.2 * (jammer.strength ?? 1))); jg.addColorStop(1, withAlpha(accent2, 0.04));
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r1, az - half, az + half); ctx.closePath();
    ctx.fillStyle = jg; ctx.fill();
    if (jammer.noiseDots !== false) {
      for (let i = 0; i < 34; i++) {
        const rr = r0 + (r1 - r0) * (0.15 + 0.85 * rand(i * 3.7 + 1));
        const aa = az + (rand(i * 5.1 + 2) * 2 - 1) * half;
        const fl = 0.25 + 0.65 * Math.abs(Math.sin(t * (5 + (i % 5) * 1.2) + i));
        ctx.fillStyle = withAlpha(i % 3 ? accent2 : '#fff0d4', fl * 0.7);
        const dx = cx + Math.cos(aa) * rr, dy = cy + Math.sin(aa) * rr;
        ctx.fillRect(dx - 1.2, dy - 1.2, 2.6, 2.6);
      }
    }
  }
  // chaff bulutu
  if (chaff) {
    const ca = (chaff.azDeg * Math.PI) / 180 - Math.PI / 2;
    const cr = R * (chaff.r ?? 0.62);
    const spread = chaff.spread ?? 0.42;
    const cnt = chaff.count ?? 26;
    const drift = chaff.drift ?? 0.03;
    for (let i = 0; i < cnt; i++) {
      const aa = ca + (rand(i * 2.3 + 7) - 0.5) * spread + mod(t * drift + rand(i * 4.7) * 0.2, 0.3) * 0.2;
      const rr = cr + (rand(i * 6.1 + 1) - 0.5) * R * 0.34 + Math.sin(t * 0.5 + i) * 2.5;
      const x = cx + Math.cos(aa) * rr, y = cy + Math.sin(aa) * rr;
      const tw = 0.25 + 0.45 * Math.abs(Math.sin(t * 1.1 + i * 0.8));
      ctx.fillStyle = withAlpha(chaff.color || '#ffe3bd', tw * (chaff.alpha ?? 0.8));
      ctx.beginPath(); ctx.arc(x, y, 1.2 + rand(i * 1.7) * 1.3, 0, TAU); ctx.fill();
    }
  }
  // tarama
  const sweepAng = mod(t * sweepSpeed, TAU) - Math.PI / 2;
  if (sweepOn) {
    const N = 24;
    for (let k = 0; k < N; k++) {
      const a0 = sweepAng - (k / N) * 0.74, a1 = sweepAng - ((k - 1) / N) * 0.74;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, Math.min(a0, a1), Math.max(a0, a1)); ctx.closePath();
      ctx.fillStyle = withAlpha(accent2, Math.pow(1 - k / N, 2.1) * 0.2); ctx.fill();
    }
    ctx.save(); ctx.strokeStyle = withAlpha(accent2, sweepAlpha); ctx.lineWidth = 2; ctx.shadowColor = accent2; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(sweepAng) * R, cy + Math.sin(sweepAng) * R); ctx.stroke(); ctx.restore();
  }
  if (noise > 0) {
    for (let i = 0; i < 28; i++) {
      const rr = R * Math.sqrt(rand(i * 2.1 + Math.floor(t * 5) * 0.7)), aa = rand(i * 4.3 + 2) * TAU;
      ctx.fillStyle = withAlpha('#ffffff', noise * 0.4 * rand(i * 7.1 + Math.floor(t * 9) * 0.3));
      ctx.fillRect(cx + Math.cos(aa) * rr, cy + Math.sin(aa) * rr, 1.6, 1.6);
    }
  }
  // bliplar
  blips.forEach((b, idx) => {
    const ang = (b.azDeg != null ? (b.azDeg * Math.PI) / 180 - Math.PI / 2 : b.ang ?? 0);
    const rr = R * (b.r ?? 0.6);
    const bx = cx + Math.cos(ang) * rr, by = cy + Math.sin(ang) * rr;
    const col = b.color || (idx % 2 ? accent : accent2);
    if (b.trail !== 0) {
      const tn = b.trail ?? 6;
      const tr = b.trailRate ?? 0.35;
      for (let k = tn; k >= 1; k--) {
        const a2 = ang - k * tr * 0.12, r2 = rr * (1 + 0.02 * Math.sin(t * 0.6 + idx));
        ctx.fillStyle = withAlpha(col, 0.22 * (1 - k / (tn + 1)));
        ctx.beginPath(); ctx.arc(cx + Math.cos(a2) * r2, cy + Math.sin(a2) * r2, 1.5, 0, TAU); ctx.fill();
      }
    }
    const lit = b.lit ?? 0.85;
    if (b.ring) D.circle(ctx, bx, by, (b.ring || 8) + 2 * Math.sin(t * 3 + idx), { stroke: withAlpha(col, 0.35 * lit), lw: 1.2 });
    D.glowDot(ctx, bx, by, b.size || 4, col, 14, 0.55 + 0.45 * lit);
    if (b.label) D.text(ctx, b.label, bx + 10, by - 8, { size: b.labelSize || 9.4, family: 'mono', weight: 600, color: col });
  });
  // merkez
  D.circle(ctx, cx, cy, 4.5, { fill: accent, alpha: 0.9 });
  ctx.restore();
  D.circle(ctx, cx, cy, R, { stroke: withAlpha(accent2, 0.3), lw: 1.4 });
  if (ticks) {
    for (let a = 0; a < 360; a += 15) {
      const rad = (a * Math.PI) / 180 - Math.PI / 2;
      const r1 = R, r2 = R * (a % 45 === 0 ? 1.06 : 1.03);
      D.line(ctx, cx + Math.cos(rad) * r1, cy + Math.sin(rad) * r1, cx + Math.cos(rad) * r2, cy + Math.sin(rad) * r2,
        { color: withAlpha(accent2, a % 45 === 0 ? 0.5 : 0.24), lw: a % 45 === 0 ? 1.4 : 1 });
    }
  }
  if (labels) {
    ['000', '090', '180', '270'].forEach((lb, i) => {
      const a = (i * 90 * Math.PI) / 180 - Math.PI / 2;
      D.text(ctx, lb, cx + Math.cos(a) * (R + 17), cy + Math.sin(a) * (R + 17), { size: 9.6, family: 'mono', weight: 600, color: withAlpha(accent2, 0.62), align: 'center', baseline: 'middle' });
    });
  }
}

export function drawPulseTrain(ctx, x, y, w, h, t, o = {}) {
  const { color = PAL.cyan, pulseColor = null, pri = 0.28, pw = 0.1, speed = 0.12, label = null, alpha = 1, base = true, ghost = null } = o;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  if (base) D.line(ctx, x, y + h, x + w, y + h, { color: 'rgba(255,255,255,0.14)', lw: 1.2 });
  const period = pri * w;
  const pwPx = Math.max(2, pw * w);
  const off = mod(t * speed * w, period);
  for (let px = x - off; px < x + w + period; px += period) {
    const x1 = Math.max(x, px), x2 = Math.min(x + w, px + pwPx);
    if (x2 > x1) {
      const g = ctx.createLinearGradient(0, y, 0, y + h);
      const col = pulseColor || color;
      g.addColorStop(0, withAlpha(col, 0.9)); g.addColorStop(1, withAlpha(col, 0.16));
      ctx.fillStyle = g;
      ctx.fillRect(x1, y, x2 - x1, h);
      D.glowDot(ctx, x2 - 1, y, 1.8, col, 8, 0.85);
    }
  }
  if (ghost) {
    const gOff = mod(t * (ghost.speed ?? speed) * w + (ghost.delay ?? 0.07) * w, period);
    for (let px = x - gOff; px < x + w + period; px += period) {
      const gx = px + (ghost.offset ?? 0) * w;
      const x1 = Math.max(x, gx), x2 = Math.min(x + w, gx + pwPx * (ghost.width ?? 1));
      if (x2 > x1) {
        const col = ghost.color || PAL.amber;
        ctx.fillStyle = withAlpha(col, 0.6 * (ghost.alpha ?? 1));
        ctx.fillRect(x1, y + h * 0.25, x2 - x1, h * 0.7);
      }
    }
  }
  if (label) D.text(ctx, label, x, y - 8, { size: 9.2, family: 'mono', color: withAlpha(color, 0.7), ls: 0.5 });
  ctx.restore();
}

export function drawSpectrum(ctx, x, y, w, h, t, o = {}) {
  const {
    accent = PAL.red, accent2 = PAL.amber, peaks = [], bands = [], noise = 0.18, markers = [], yLabel = null, xLabels = null,
    alpha = 1, bg = true,
  } = o;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  if (bg) D.panel(ctx, x, y, w, h, { fill: 'rgba(6,11,21,0.68)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  const gx = x + 22, gy = y + 26, gw = w - 44, gh = h - 54;
  // ızgara
  for (let i = 0; i <= 8; i++) {
    const xx = gx + (i / 8) * gw;
    D.line(ctx, xx, gy, xx, gy + gh, { color: 'rgba(255,255,255,0.045)', lw: 1 });
  }
  for (let i = 0; i <= 3; i++) {
    const yy = gy + (i / 3) * gh;
    D.line(ctx, gx, yy, gx + gw, yy, { color: 'rgba(255,255,255,0.045)', lw: 1 });
  }
  const base = gy + gh;
  // bantlar
  bands.forEach((b) => {
    const x1 = gx + b.f0 * gw, x2 = gx + b.f1 * gw;
    ctx.fillStyle = withAlpha(b.color || accent2, b.alpha ?? 0.12);
    ctx.fillRect(x1, gy, x2 - x1, gh);
    if (b.stroke !== false) { ctx.strokeStyle = withAlpha(b.color || accent2, b.strokeAlpha ?? 0.32); ctx.lineWidth = 1; ctx.strokeRect(x1, gy, x2 - x1, gh); }
    if (b.label) D.text(ctx, b.label, (x1 + x2) / 2, gy + 13, { size: 8.8, family: 'mono', weight: 600, color: withAlpha(b.color || accent2, 0.86), align: 'center', maxWidth: Math.max(40, x2 - x1 - 6) });
  });
  // gürültü tabanı
  ctx.beginPath();
  const N = 170;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const yy = base - (noise * 0.35 + noise * 0.45 * Math.abs(Math.sin(u * 37 + t * 3.1)) + noise * 0.3 * rand(i * 2.7 + Math.floor(t * 8) * 0.4)) * gh;
    if (i === 0) ctx.moveTo(gx, yy); else ctx.lineTo(gx + u * gw, yy);
  }
  ctx.strokeStyle = withAlpha(accent2, 0.55); ctx.lineWidth = 1.3; ctx.stroke();
  // tepe sinyaller
  peaks.forEach((pk, idx) => {
    const f = pk.f;
    const amp = pk.a * (0.82 + 0.18 * Math.abs(Math.sin(t * (2.2 + idx * 0.7) + idx * 1.4)));
    const wFrac = pk.w ?? 0.018;
    const xC = gx + f * gw;
    const col = pk.color || accent;
    ctx.save();
    const gg = ctx.createLinearGradient(0, base - amp * gh, 0, base);
    gg.addColorStop(0, withAlpha(col, 0.9)); gg.addColorStop(1, withAlpha(col, 0.06));
    ctx.fillStyle = gg;
    ctx.beginPath();
    ctx.moveTo(xC - wFrac * gw, base);
    ctx.quadraticCurveTo(xC - wFrac * gw * 0.3, base - amp * gh * 0.5, xC, base - amp * gh);
    ctx.quadraticCurveTo(xC + wFrac * gw * 0.3, base - amp * gh * 0.5, xC + wFrac * gw, base);
    ctx.closePath(); ctx.fill();
    D.glowDot(ctx, xC, base - amp * gh, 2.4, col, 10, 0.9);
    if (pk.label) D.text(ctx, pk.label, xC, Math.max(gy + 11, base - amp * gh - 12), { size: 9, family: 'mono', weight: 600, color: col, align: 'center', maxWidth: 120 });
    ctx.restore();
  });
  // işaretçiler
  markers.forEach((m) => {
    const mx = gx + m.f * gw;
    D.line(ctx, mx, gy, mx, base, { color: withAlpha(m.color || PAL.cyan, 0.5), lw: 1.3, dash: [4, 4] });
    if (m.label) D.text(ctx, m.label, mx, base + 16, { size: 8.8, family: 'mono', weight: 600, color: m.color || PAL.cyan, align: 'center' });
  });
  if (yLabel) D.text(ctx, yLabel, gx, gy - 8, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.48)' });
  if (xLabels) xLabels.forEach((lb) => D.text(ctx, lb, gx + lb.p * gw, base + 16, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'center' }));
  ctx.restore();
}

export function drawWave(ctx, x, y, w, amp, t, o = {}) {
  const { color = PAL.cyan, cycles = 4, speed = 1, lw = 2.2, alpha = 1, phase = 0, fn = null, glow = 0, dashed = false, label = null } = o;
  if (alpha <= 0.001) return;
  D.plot(ctx, fn || ((u) => Math.sin(TAU * cycles * u - t * speed + phase)), {
    x, y, w, amp, color, lw, samples: 180, alpha, glow, dash: dashed ? [5, 4] : null,
  });
  if (label) D.text(ctx, label, x + w, y + amp + 17, { size: 9, family: 'mono', color: withAlpha(color, 0.7), align: 'right' });
}

export function photo(ctx, rel, x, y, w, h, o = {}) {
  const { t = 0, accent = PAL.red, badge = null, credit = 'Wikimedia Commons', r = 14, alpha = 1, tilt = 0, border = null } = o;
  ctx.save();
  if (tilt) { ctx.translate(x + w / 2, y + h / 2); ctx.rotate(tilt); ctx.translate(-(x + w / 2), -(y + h / 2)); }
  D.photoCard(ctx, rel, x, y, w, h, { r, accent, badge, alpha, t, stroke: border || 'rgba(255,255,255,0.2)', kenBurns: 0.04 });
  if (credit) {
    ctx.save();
    ctx.globalAlpha *= alpha;
    const tw = D.measureText(ctx, credit, { size: 8.4, family: 'mono', weight: 600 }) + 14;
    D.roundRect(ctx, x + w - tw - 8, y + h - 24, tw, 17, 6);
    ctx.fillStyle = 'rgba(5,9,18,0.72)'; ctx.fill();
    D.text(ctx, credit, x + w - 15, y + h - 15.5, { size: 8.4, family: 'mono', weight: 600, color: 'rgba(232,241,253,0.82)', align: 'right' });
    ctx.restore();
  }
  ctx.restore();
}

export function drawAircraft(ctx, x, y, scale, color, o = {}) {
  const { rot = 0, alpha = 1, fillA = 0.2, twin = false, jet = true } = o;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(scale, scale);
  ctx.beginPath();
  if (jet) {
    ctx.moveTo(42, 0); ctx.lineTo(16, -6); ctx.lineTo(4, -7); ctx.lineTo(-8, -26); ctx.lineTo(-16, -26); ctx.lineTo(-12, -7);
    ctx.lineTo(-30, -6); ctx.lineTo(-38, -18); ctx.lineTo(-43, -18); ctx.lineTo(-40, -5); ctx.lineTo(-44, 0); ctx.lineTo(-40, 5);
    ctx.lineTo(-43, 18); ctx.lineTo(-38, 18); ctx.lineTo(-30, 6); ctx.lineTo(-12, 7); ctx.lineTo(-16, 26); ctx.lineTo(-8, 26);
    ctx.lineTo(4, 7); ctx.lineTo(16, 6); ctx.closePath();
    if (twin) { D.roundRect(ctx, -26, -30, 8, 12, 2); ctx.fillStyle = withAlpha(color, fillA); ctx.fill(); ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.stroke(); ctx.beginPath(); }
  } else {
    ctx.moveTo(40, 0); ctx.lineTo(12, -5); ctx.lineTo(-4, -6); ctx.lineTo(-22, -30); ctx.lineTo(-30, -30); ctx.lineTo(-20, -6);
    ctx.lineTo(-36, -5); ctx.lineTo(-46, -14); ctx.lineTo(-50, -14); ctx.lineTo(-46, 0); ctx.lineTo(-50, 14); ctx.lineTo(-46, 14);
    ctx.lineTo(-36, 5); ctx.lineTo(-20, 6); ctx.lineTo(-30, 30); ctx.lineTo(-22, 30); ctx.lineTo(-4, 6); ctx.lineTo(12, 5); ctx.closePath();
  }
  ctx.fillStyle = withAlpha(color, fillA); ctx.fill();
  ctx.strokeStyle = color; ctx.lineWidth = 2.1; ctx.lineJoin = 'round'; ctx.stroke();
  if (jet) { D.roundRect(ctx, 14, -4, 12, 8, 3); ctx.fillStyle = withAlpha(color, 0.5); ctx.fill(); }
  ctx.restore();
}

export function drawShip(ctx, x, y, scale, color, o = {}) {
  const { alpha = 1, rot = 0 } = o;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(scale, scale);
  ctx.beginPath();
  ctx.moveTo(-70, 0); ctx.lineTo(74, 0); ctx.lineTo(56, 18); ctx.lineTo(-52, 18); ctx.closePath();
  ctx.fillStyle = withAlpha(color, 0.18); ctx.fill(); ctx.strokeStyle = color; ctx.lineWidth = 2.2; ctx.stroke();
  D.roundRect(ctx, -24, -18, 46, 18, 3); ctx.fillStyle = withAlpha(color, 0.2); ctx.fill(); ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.stroke();
  D.roundRect(ctx, 2, -32, 14, 14, 2); ctx.fillStyle = withAlpha(color, 0.2); ctx.fill(); ctx.stroke();
  D.line(ctx, -6, -18, -6, -46, { color, lw: 2 });
  D.line(ctx, -18, -40, 8, -40, { color, lw: 1.6 });
  D.circle(ctx, -6, -48, 3, { fill: color });
  // köprü radar paneli
  D.polygon(ctx, [[-20, -18], [-14, -28], [-8, -28], [-14, -18]], { fill: withAlpha(color, 0.35), stroke: color, lw: 1.4 });
  ctx.restore();
}

export function drawSatellite(ctx, x, y, scale, color, o = {}) {
  const { alpha = 1, rot = 0 } = o;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(scale, scale);
  D.roundRect(ctx, -16, -12, 32, 24, 4); ctx.fillStyle = withAlpha(color, 0.22); ctx.fill(); ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.stroke();
  [-1, 1].forEach((s) => {
    D.roundRect(ctx, s === 1 ? 18 : -50, -10, 32, 20, 3); ctx.fillStyle = withAlpha(PAL.cyan, 0.18); ctx.fill(); ctx.strokeStyle = withAlpha(PAL.cyan, 0.8); ctx.lineWidth = 1.6; ctx.stroke();
    for (let k = 1; k < 3; k++) D.line(ctx, (s === 1 ? 18 : -50) + k * 10.7, -10, (s === 1 ? 18 : -50) + k * 10.7, 10, { color: withAlpha(PAL.cyan, 0.4), lw: 1 });
  });
  D.line(ctx, 0, -12, 0, -22, { color, lw: 2 });
  D.circle(ctx, 0, -25, 4, { fill: withAlpha(color, 0.4), stroke: color, lw: 1.4 });
  ctx.restore();
}

export function drawTruck(ctx, x, y, scale, color, o = {}) {
  const { alpha = 1, antenna = true } = o;
  if (alpha <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.scale(scale, scale);
  D.roundRect(ctx, -42, -18, 58, 24, 4); ctx.fillStyle = withAlpha(color, 0.18); ctx.fill(); ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.stroke();
  D.roundRect(ctx, 18, -10, 22, 16, 4); ctx.fillStyle = withAlpha(color, 0.22); ctx.fill(); ctx.stroke();
  D.circle(ctx, -26, 10, 7, { fill: 'rgba(8,14,26,0.9)', stroke: color, lw: 1.8 });
  D.circle(ctx, 26, 10, 7, { fill: 'rgba(8,14,26,0.9)', stroke: color, lw: 1.8 });
  if (antenna) {
    D.line(ctx, -8, -18, -8, -52, { color, lw: 2.2 });
    D.line(ctx, -20, -46, 4, -46, { color, lw: 1.6 });
    D.circle(ctx, -8, -54, 3, { fill: color });
  }
  ctx.restore();
}

export function drawBlock(ctx, x, y, w, h, o = {}) {
  const { title = '', sub = '', color = PAL.amber, active = 1, alpha = 1, icon = null } = o;
  if (alpha <= 0.001) return;
  D.panel(ctx, x, y, w, h, { fill: withAlpha(color, 0.06 + 0.08 * active), stroke: withAlpha(color, 0.28 + 0.4 * active), r: 12, alpha });
  if (icon) icon(ctx, x + w / 2, y + h * 0.42, Math.min(w, h) * 0.24, color);
  D.text(ctx, title, x + w / 2, y + (icon ? h * 0.78 : h * 0.44), { size: 12, family: 'mono', weight: 600, color, align: 'center', alpha, maxWidth: w - 10 });
  if (sub) D.text(ctx, sub, x + w / 2, y + h * 0.72 + (icon ? 4 : 0), { size: 9.4, family: 'mono', color: 'rgba(212,226,246,0.58)', align: 'center', alpha, maxWidth: w - 10 });
}

export function pulseAlong(ctx, pathFn, t, o = {}) {
  const { count = 6, speed = 0.2, color = PAL.cyan, size = 2.8, alpha = 1, phase = 0, shape = 'dot' } = o;
  if (alpha <= 0.001) return;
  for (let i = 0; i < count; i++) {
    const s = mod(t * speed + i / count + phase, 1);
    const [x, y] = pathFn(s);
    const fade = Math.min(1, s * 8, (1 - s) * 8);
    if (shape === 'square') {
      ctx.save(); ctx.globalAlpha *= alpha * fade; ctx.fillStyle = color; ctx.shadowColor = color; ctx.shadowBlur = 10;
      D.roundRect(ctx, x - size, y - size, size * 2, size * 2, 2); ctx.fill(); ctx.restore();
    } else {
      D.glowDot(ctx, x, y, size, color, 10, alpha * fade);
    }
  }
}

export function creditsRow(ctx, x, y, items, o = {}) {
  // items: [{l, v, c}]
  const { alpha = 1 } = o;
  items.forEach((it, i) => {
    const ox = x + i * 226;
    D.text(ctx, it.l, ox, y, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.48)', alpha, ls: 0.5 });
    D.text(ctx, it.v, ox, y + 19, { size: 13, family: 'mono', weight: 600, color: it.c || PAL.amber, alpha, maxWidth: 212 });
  });
}
