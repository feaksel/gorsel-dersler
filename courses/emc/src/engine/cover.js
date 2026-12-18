// ---------------------------------------------------------------------------
// cover.js — Kapak ekranı: canlı "ekranlanmış kafes + spektrum" animasyonu
// Dışarıdan gelen elektromanyetik dalgalar kafese çarpar, içeride sönümlenir;
// alttaki spektrum çizgisi gürültü tepelerini limit çizgisinin altına indirir.
// ---------------------------------------------------------------------------
import * as D from './draw.js';

const { W, H, TAU, clamp, lerp, rand, withAlpha, mod } = D;

// Kafes çevresinde dönen yük noktaları
const CHARGES = Array.from({ length: 16 }, (_, i) => ({
  a: (i / 16) * TAU,
  r: 1.0,
  h: rand(i * 3.1 + 0.4),
  sp: 0.3 + rand(i * 5.7) * 0.5,
}));

function drawShield(ctx, cx, cy, R, t, accent, accent2, reduced) {
  const rot = reduced ? 0 : t * 0.05;
  // Arka ışıma
  const halo = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R * 1.95);
  halo.addColorStop(0, withAlpha(accent2, 0.2));
  halo.addColorStop(0.45, withAlpha(accent, 0.09));
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(cx - R * 2.2, cy - R * 2.2, R * 4.4, R * 4.4);

  // Dış halkalar
  ctx.save();
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = withAlpha(i === 0 ? accent : accent2, 0.17 - i * 0.035);
    ctx.lineWidth = 1.2;
    ctx.setLineDash(i === 1 ? [3, 10] : []);
    ctx.beginPath();
    ctx.arc(cx, cy, R * (1.12 + i * 0.12), 0, TAU);
    ctx.stroke();
  }
  ctx.restore();

  // Dışarıdan gelen elektromanyetik dalgalar (soldan ve sağdan kafese çarpar)
  if (!reduced) {
    for (let side = 0; side < 2; side++) {
      const dir = side === 0 ? 1 : -1;
      const baseX = cx + dir * (R * 1.05);
      for (let k = 0; k < 3; k++) {
        const ph = mod(t * 0.55 + k / 3, 1);
        const dist = 340 * (1 - ph) + 40;
        const x0 = baseX + dir * dist;
        const alpha = 0.5 * Math.sin(Math.PI * Math.min(1, ph * 1.1)) ** 0.7;
        if (alpha <= 0.01) continue;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = k === 1 ? accent2 : accent;
        ctx.lineWidth = k === 1 ? 2.4 : 1.6;
        ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 12;
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const s = i / 60;
          const yy = cy + (s - 0.5) * R * (1.55 + k * 0.38);
          const xx = x0 + dir * Math.sin(s * TAU * 3 + t * 5 + k) * 16 * Math.sin(Math.PI * s);
          if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
        }
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  // Kafes gövdesi (yuvarlatılmış altıgen)
  const cageR = R;
  const pts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + Math.PI / 6 + rot * 0.1;
    pts.push([cx + Math.cos(a) * cageR, cy + Math.sin(a) * cageR]);
  }
  ctx.save();
  ctx.shadowColor = withAlpha(accent, 0.55); ctx.shadowBlur = 28;
  D.polygon(ctx, pts, { fill: 'rgba(7,12,22,0.82)', stroke: withAlpha(accent, 0.85), lw: 2.6 });
  ctx.restore();

  // İç mesh (ince çizgiler)
  ctx.save();
  ctx.beginPath();
  pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
  ctx.closePath();
  ctx.clip();
  ctx.strokeStyle = withAlpha(accent2, 0.15);
  ctx.lineWidth = 1;
  const step = 30;
  for (let d = -cageR * 2; d <= cageR * 2; d += step) {
    ctx.beginPath(); ctx.moveTo(cx + d + (reduced ? 0 : Math.sin(t * 0.25) * 8), cy - cageR * 2); ctx.lineTo(cx + d + 140, cy + cageR * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + d, cy - cageR * 2); ctx.lineTo(cx + d - 140, cy + cageR * 2); ctx.stroke();
  }
  // İçerideki dingin sinyal: neredeyse düz, hafif nefes alan
  const innerW = cageR * 1.16;
  D.plot(ctx, (s) => Math.sin(s * TAU * 2.2 - t * 1.4) * 0.11 * (1 + 0.25 * Math.sin(t * 0.8)), {
    x: cx - innerW / 2, y: cy + 6, w: innerW, amp: 44, color: '#6ee7a8', lw: 2.4, samples: 120, glow: 12, alpha: 0.95,
  });
  D.plot(ctx, (s) => Math.sin(s * TAU * 7 - t * 2.1) * 0.035, {
    x: cx - innerW / 2, y: cy + 6, w: innerW, amp: 44, color: withAlpha('#ffffff', 0.35), lw: 1.2, samples: 120, alpha: 0.6,
  });
  ctx.restore();

  // Kafes yüzeyindeki yükler: gelen dalgayla salınan parlak noktalar
  CHARGES.forEach((c, i) => {
    const ang = c.a + rot * (0.6 + c.sp * 0.4);
    const rr = lerp(cageR * 0.7, cageR, 0.86 + 0.12 * Math.sin(t * (1.2 + c.sp) + c.h * 9));
    const x = cx + Math.cos(ang) * rr;
    const y = cy + Math.sin(ang) * rr;
    const pulse = reduced ? 0.5 : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * (2 + c.sp * 3) + i));
    D.glowDot(ctx, x, y, 2.4 + pulse * 2.2, i % 3 === 0 ? accent : accent2, 12, 0.35 + pulse * 0.6);
  });

  // İçteki sıcak nokta (korunan devre)
  D.glowDot(ctx, cx, cy - cageR * 0.34, 5, '#6ee7a8', 18, 0.9);
  D.tag(ctx, cx, cy - cageR * 0.58, 'SE 60 dB', {
    color: '#6ee7a8', bg: 'rgba(8,16,20,0.8)', border: withAlpha('#6ee7a8', 0.4), size: 11, align: 'center', ls: 0.8, weight: 700,
  });

  // Yörünge üzerindeki etiket noktaları (dış alan)
  if (!reduced) {
    for (let i = 0; i < 5; i++) {
      const a = t * (0.35 + i * 0.04) + i * 1.27;
      const rr = R * (1.36 + 0.16 * Math.sin(t * 0.4 + i));
      const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr * 0.9;
      D.glowDot(ctx, x, y, 2.6, i % 2 ? accent : accent2, 12, 0.55);
    }
  }
}

// Spektrum nehri: gürültü tepeleri → filtre sonrası limitin altına iner
function drawSpectrumRiver(ctx, t, accent, accent2, reduced) {
  const x0 = 70, x1 = W - 70, yBase = 792, ww = x1 - x0, hh = 96;
  ctx.save();
  // Limit çizgisi (kırmızı kesikli)
  const limY = yBase - 58;
  const lg = ctx.createLinearGradient(x0, 0, x1, 0);
  lg.addColorStop(0, 'rgba(255,255,255,0)');
  lg.addColorStop(0.08, withAlpha(accent2, 0.55));
  lg.addColorStop(0.5, withAlpha(accent, 0.8));
  lg.addColorStop(0.92, withAlpha(accent2, 0.55));
  lg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.strokeStyle = lg; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(x0, yBase); ctx.lineTo(x1, yBase); ctx.stroke();

  ctx.setLineDash([6, 8]);
  ctx.strokeStyle = withAlpha('#fb7185', 0.55); ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(x0 + 40, limY); ctx.lineTo(x1 - 40, limY); ctx.stroke();
  ctx.setLineDash([]);
  D.text(ctx, 'LIMIT', x1 - 44, limY - 8, { size: 10.5, family: 'mono', weight: 700, color: 'rgba(251,113,133,0.8)', align: 'right', ls: 1.2 });

  // Filtre döngüsü: 0..0.55 gürültülü, 0.55..0.8 bastırılmış, 0.8..1 geri döner
  const cycle = mod(t / 18, 1);
  let filt;
  if (cycle < 0.5) filt = 0; else if (cycle < 0.62) filt = (cycle - 0.5) / 0.12; else if (cycle < 0.88) filt = 1; else filt = 1 - (cycle - 0.88) / 0.12;
  filt = clamp(filt);

  const peaks = [
    { x: 0.16, w: 0.016, h: 0.86, c: accent },
    { x: 0.29, w: 0.022, h: 0.68, c: accent2 },
    { x: 0.43, w: 0.014, h: 0.78, c: accent },
    { x: 0.58, w: 0.02, h: 0.6, c: accent2 },
    { x: 0.72, w: 0.013, h: 0.8, c: accent },
    { x: 0.84, w: 0.024, h: 0.55, c: accent2 },
  ];
  const trace = (u) => {
    const scan = Math.exp(-Math.pow((u - mod(t * 0.09, 1)) / 0.055, 2)) * 0.14;
    let v = 0.07 + 0.035 * Math.sin(u * 38 + t * 2.4) + 0.025 * Math.sin(u * 95 - t * 3.1) + scan;
    for (const p of peaks) {
      const g = Math.exp(-Math.pow((u - p.x) / p.w, 2));
      const h = p.h * (1 - filt * 0.82) * (0.9 + 0.1 * Math.sin(t * 2.2 + p.x * 30));
      v += g * h * (0.9 + 0.1 * Math.sin(u * 60 + t * 3)) * (h > 0.2 ? 1 : 1.4);
    }
    return Math.min(1.25, v);
  };

  // Dolgu
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x0, yBase);
  const N = 280;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const env = Math.sin(Math.PI * clamp(u)) ** 0.45;
    const y = yBase - trace(u) * hh * env;
    ctx.lineTo(x0 + u * ww, y);
  }
  ctx.lineTo(x1, yBase); ctx.closePath();
  const fg = ctx.createLinearGradient(0, yBase - hh, 0, yBase);
  fg.addColorStop(0, withAlpha(accent, 0.22 * (1 - filt * 0.5)));
  fg.addColorStop(1, withAlpha(accent2, 0.015));
  ctx.fillStyle = fg; ctx.fill();
  ctx.restore();

  // Çizgi
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const env = Math.sin(Math.PI * clamp(u)) ** 0.45;
    const y = yBase - trace(u) * hh * env;
    if (i === 0) ctx.moveTo(x0 + u * ww, y); else ctx.lineTo(x0 + u * ww, y);
  }
  const sg = ctx.createLinearGradient(x0, 0, x1, 0);
  sg.addColorStop(0, withAlpha(accent, 0));
  sg.addColorStop(0.12, withAlpha(accent, 0.9));
  sg.addColorStop(0.5, withAlpha(accent2, 0.95));
  sg.addColorStop(0.88, withAlpha(accent, 0.9));
  sg.addColorStop(1, withAlpha(accent, 0));
  ctx.strokeStyle = sg; ctx.lineWidth = 2.4; ctx.lineJoin = 'round';
  ctx.shadowColor = accent2; ctx.shadowBlur = 16;
  ctx.stroke();
  ctx.restore();

  // Durum etiketi
  const stateTxt = filt > 0.85 ? 'FİLTRE AÇIK · 30 dB KAZANÇ' : filt > 0.1 ? 'FİLTRE DEVREYE GİRİYOR…' : 'GÜRÜLTÜLÜ SPEKTRUM';
  const stateCol = filt > 0.85 ? '#6ee7a8' : filt > 0.1 ? accent2 : accent;
  D.tag(ctx, x0 + 46, yBase - 108, stateTxt, {
    color: stateCol, bg: 'rgba(8,13,24,0.75)', border: withAlpha(stateCol, 0.35), size: 10.5, ls: 0.9, weight: 700,
  });

  // Akan veri noktaları (tarama imleci)
  if (!reduced) {
    for (let i = 0; i < 6; i++) {
      const u = mod(i / 6 + t * 0.05, 1);
      const env = Math.sin(Math.PI * clamp(u)) ** 0.45;
      const x = x0 + u * ww, y = yBase - trace(u) * hh * env;
      D.glowDot(ctx, x, y, 2.6, i % 2 ? accent2 : accent, 14, 0.65 * Math.min(1, u * 8, (1 - u) * 8));
    }
  }
  ctx.restore();
}

export function drawCover(canvas, t, opts = {}) {
  const { accent = '#ff6b6b', accent2 = '#ffb347', reduced = false } = opts;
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
  g.addColorStop(0, '#0a0b14');
  g.addColorStop(0.55, '#060812');
  g.addColorStop(1, '#04060d');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  let rg = ctx.createRadialGradient(W * 0.74, H * 0.45, 0, W * 0.74, H * 0.45, 720);
  rg.addColorStop(0, withAlpha(accent2, 0.15)); rg.addColorStop(0.55, withAlpha(accent2, 0.04)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  rg = ctx.createRadialGradient(W * 0.05, H * 0.95, 0, W * 0.05, H * 0.95, 780);
  rg.addColorStop(0, withAlpha(accent, 0.16)); rg.addColorStop(0.5, withAlpha(accent, 0.04)); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);

  // Izgara
  ctx.save();
  ctx.strokeStyle = 'rgba(200,220,255,0.045)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.restore();

  // Kalkan + kafes
  drawShield(ctx, 1185, 420, 218, t, accent, accent2, reduced);

  // Spektrum şeridi (alt)
  drawSpectrumRiver(ctx, t, accent, accent2, reduced);

  // Sol tarafta başlık ve alt metin için koyu okunabilirlik perdesi (spektrumun solunu örter)
  const lg = ctx.createLinearGradient(0, 0, W * 0.66, 0);
  lg.addColorStop(0, 'rgba(4,6,13,0.94)');
  lg.addColorStop(0.52, 'rgba(4,6,13,0.5)');
  lg.addColorStop(1, 'rgba(4,6,13,0)');
  ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
  // Alt sol köşede alt bilgi yazısı için ek koyu bant
  const fb = ctx.createLinearGradient(0, 0, W * 0.62, 0);
  fb.addColorStop(0, 'rgba(4,6,13,0.96)');
  fb.addColorStop(0.55, 'rgba(4,6,13,0.86)');
  fb.addColorStop(1, 'rgba(4,6,13,0)');
  ctx.fillStyle = fb; ctx.fillRect(0, 700, W * 0.62, 200);

  // İnce çerçeve & köşe işaretleri
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 1;
  ctx.strokeRect(34, 30, W - 68, H - 60);
  ctx.strokeStyle = withAlpha(accent, 0.55);
  ctx.lineWidth = 2;
  const L = 26;
  [[34, 30, 1, 1], [W - 34, 30, -1, 1], [W - 34, H - 30, -1, -1], [34, H - 30, 1, -1]].forEach(([x, y, sx, sy]) => {
    ctx.beginPath(); ctx.moveTo(x, y + sy * L); ctx.lineTo(x, y); ctx.lineTo(x + sx * L, y); ctx.stroke();
  });
  ctx.restore();

  ctx.restore();
}
