// ---------------------------------------------------------------------------
// cover.js — Kapak: canlı osiloskop ekranı + yarım köprü güç katı + akı halkaları
// ---------------------------------------------------------------------------
import * as D from './draw.js';

const { W, H, TAU, clamp, lerp, withAlpha, mod, rand } = D;

const SPECKS = Array.from({ length: 42 }, (_, i) => ({
  x: rand(i * 1.7 + 2) * W,
  y: rand(i * 2.9 + 5) * H,
  r: 0.8 + rand(i * 4.1 + 1) * 1.8,
  sp: 8 + rand(i * 5.3 + 4) * 18,
  ph: rand(i * 6.7) * TAU,
  c: i % 3,
}));

function pwm(u, duty, shift) {
  return mod(u - shift, 1) < duty ? 1 : -1;
}

function drawBackdrop(ctx, accent, accent2, t) {
  const g = ctx.createLinearGradient(0, 0, W * 0.45, H);
  g.addColorStop(0, '#080d18');
  g.addColorStop(0.55, '#050912');
  g.addColorStop(1, '#04070d');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  let rg = ctx.createRadialGradient(W * 0.76, H * 0.4, 0, W * 0.76, H * 0.4, 720);
  rg.addColorStop(0, withAlpha(accent2, 0.15));
  rg.addColorStop(0.55, withAlpha(accent2, 0.04));
  rg.addColorStop(1, withAlpha(accent2, 0));
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, W, H);
  rg = ctx.createRadialGradient(W * 0.08, H * 0.92, 0, W * 0.08, H * 0.92, 760);
  rg.addColorStop(0, withAlpha(accent, 0.16));
  rg.addColorStop(0.55, withAlpha(accent, 0.045));
  rg.addColorStop(1, withAlpha(accent, 0));
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, W, H);

  // nokta ızgarası
  ctx.save();
  ctx.fillStyle = 'rgba(210,228,250,0.055)';
  for (let y = 24; y < H; y += 44) for (let x = 24; x < W; x += 44) {
    ctx.beginPath(); ctx.arc(x, y, 1.1, 0, TAU); ctx.fill();
  }
  ctx.restore();
  // sağ üstte dönen yaylar
  ctx.save();
  ctx.translate(W - 30, 20);
  ctx.rotate(t * 0.014);
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.arc(0, 0, 230 + i * 88, 0.25, Math.PI * 0.7);
    ctx.strokeStyle = withAlpha(i % 2 ? accent : accent2, 0.075 - i * 0.012);
    ctx.lineWidth = 1.2; ctx.stroke();
  }
  ctx.restore();
  // parçacıklar
  ctx.save();
  for (const p of SPECKS) {
    const y = mod(p.y - t * p.sp, H + 30) - 15;
    const x = p.x + Math.sin(t * 0.2 + p.ph) * 16;
    ctx.fillStyle = withAlpha(p.c === 0 ? accent : p.c === 1 ? accent2 : '#ffffff', 0.28);
    ctx.beginPath(); ctx.arc(x, y, p.r, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

function drawScope(ctx, x, y, w, h, t, accent, accent2, reduced) {
  // Çerçeve
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 44; ctx.shadowOffsetY = 16;
  D.roundRect(ctx, x, y, w, h, 24);
  ctx.fillStyle = 'rgba(7,12,22,0.93)'; ctx.fill();
  ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  D.roundRect(ctx, x, y, w, h, 24);
  ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 1.8; ctx.stroke();

  // Başlık
  D.text(ctx, 'OSİLOSKOP · CANLI', x + 26, y + 32, { size: 12.5, family: 'mono', weight: 700, color: accent, ls: 1.6 });
  D.text(ctx, '20 kHz · 2 ms/div', x + w - 26, y + 32, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(202,220,244,0.5)', align: 'right', ls: 0.6 });
  const blink = reduced ? 1 : 0.55 + 0.45 * Math.sin(t * 4);
  D.circle(ctx, x + w - 188, y + 27.5, 4.6, { fill: '#4ade80', alpha: 0.5 + 0.5 * blink });
  D.text(ctx, 'RUN', x + w - 178, y + 32, { size: 11, family: 'mono', weight: 700, color: '#86efac', ls: 1 });

  // Ekran
  const sx = x + 26, sy = y + 50, sw = w - 52, sh = h - 82;
  D.roundRect(ctx, sx, sy, sw, sh, 10);
  const sg = ctx.createRadialGradient(sx + sw / 2, sy + sh / 2, 20, sx + sw / 2, sy + sh / 2, sw * 0.7);
  sg.addColorStop(0, '#08141d'); sg.addColorStop(1, '#040a10');
  ctx.fillStyle = sg; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.09)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.save();
  D.roundRect(ctx, sx, sy, sw, sh, 10);
  ctx.clip();
  // Izgara 10×8
  const cols = 10, rows = 8, cw = sw / cols, chh = sh / rows;
  for (let i = 0; i <= cols; i++) D.line(ctx, sx + i * cw, sy, sx + i * cw, sy + sh, { color: withAlpha(accent2, i === 0 || i === cols ? 0.28 : 0.12), lw: 1 });
  for (let j = 0; j <= rows; j++) D.line(ctx, sx, sy + j * chh, sx + sw, sy + j * chh, { color: withAlpha(accent2, j === 0 || j === rows ? 0.28 : 0.12), lw: 1 });
  for (let i = 0; i < cols; i++) for (let k = 1; k < 5; k++) D.line(ctx, sx + i * cw + (cw * k) / 5, sy + sh / 2 - 5, sx + i * cw + (cw * k) / 5, sy + sh / 2 + 5, { color: withAlpha(accent2, 0.26), lw: 1 });
  for (let j = 0; j < rows; j++) for (let k = 1; k < 5; k++) D.line(ctx, sx + sw / 2 - 5, sy + j * chh + (chh * k) / 5, sx + sw / 2 + 5, sy + j * chh + (chh * k) / 5, { color: withAlpha(accent2, 0.26), lw: 1 });
  D.line(ctx, sx, sy + sh / 2, sx + sw, sy + sh / 2, { color: withAlpha(accent2, 0.24), lw: 1.4 });

  // Yeşil fosfor parıltısı
  const pulse = reduced ? 1 : 0.85 + 0.15 * Math.sin(t * 1.8);
  const draw = (fn, color, lw, glow, shift = 0) => {
    ctx.save();
    ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.shadowColor = color; ctx.shadowBlur = glow; ctx.globalAlpha *= pulse;
    ctx.beginPath();
    const N = 260;
    for (let i = 0; i <= N; i++) {
      const u = i / N;
      const px = sx + u * sw;
      const py = sy + sh / 2 - (fn(u, t) + shift) * sh * 0.38;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();
  };
  // 3 iz: PWM kapı (üstte), endüktör akımı (ortada), sinüs çıkış + şebeke (altta)
  const scroll = t * 0.11;
  draw((u) => 0.62 * pwm(u * 3.2 + scroll, 0.42, 0), withAlpha(accent, 0.95), 2.6, 12, 0.55);
  draw((u) => {
    const ph = mod(u * 3.2 + scroll, 1);
    return 0.26 * (ph < 0.42 ? -0.5 + 2.4 * ph : 0.5 - 2.4 * (ph - 0.42) / 0.58);
  }, withAlpha('#6fd8c9', 0.95), 2.8, 12, 0);
  draw((u) => 0.4 * Math.sin(TAU * (u * 2 + scroll * 0.35)) + 0.05, withAlpha('#ffe2b8', 0.92), 2.8, 14, -0.62);
  draw((u) => 0.16 * Math.sin(TAU * (u * 2 + scroll * 0.35) + 0.5) - 0.1, withAlpha(accent2, 0.45), 1.8, 8, -0.62);
  // tarama ışığı
  if (!reduced) {
    const bx = sx + mod(t * 0.2, 1) * sw;
    const bg = ctx.createLinearGradient(bx - 50, 0, bx + 8, 0);
    bg.addColorStop(0, withAlpha(accent2, 0)); bg.addColorStop(1, withAlpha(accent2, 0.09));
    ctx.fillStyle = bg; ctx.fillRect(bx - 50, sy, 58, sh);
  }
  ctx.restore();

  // Kanal etiketleri
  D.tag(ctx, sx + sw - 12, sy + 18, 'V_GS', { color: accent, bg: 'rgba(4,9,16,0.82)', border: withAlpha(accent, 0.35), size: 10.5, align: 'right', padX: 8, padY: 4, r: 6, family: 'mono', weight: 700 });
  D.tag(ctx, sx + sw - 72, sy + 18, 'i_L', { color: '#6fd8c9', bg: 'rgba(4,9,16,0.82)', border: 'rgba(111,216,201,0.35)', size: 10.5, align: 'right', padX: 8, padY: 4, r: 6, family: 'mono', weight: 700 });
  D.tag(ctx, sx + sw - 122, sy + 18, 'v_AC', { color: '#ffe2b8', bg: 'rgba(4,9,16,0.82)', border: 'rgba(255,226,184,0.3)', size: 10.5, align: 'right', padX: 8, padY: 4, r: 6, family: 'mono', weight: 700 });
  D.text(ctx, 'CH1 50 V/div   CH2 10 A/div   CH3 100 V/div', sx + 4, sy + sh + 20, { size: 10, family: 'mono', color: 'rgba(196,216,238,0.46)', ls: 0.4 });
  ctx.restore();
}

function drawStage(ctx, t, accent, accent2, reduced) {
  // Alt güç katı: DC kaynak → yarım köprü → endüktör → şebeke/AC
  const y0 = 680;
  const gx = 860, gw = 640;
  ctx.save();
  D.panel(ctx, gx, 620, gw, 205, { fill: 'rgba(8,13,24,0.72)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'GÜÇ KATI · 48 V DC → 230 V AC', gx + 22, 648, { size: 10.8, family: 'mono', weight: 700, color: accent, ls: 1.3 });

  const railY = y0 + 12;
  const xL = gx + 36, xR = gx + gw - 30;
  // DC raylar
  D.line(ctx, xL, railY - 24, gx + 180, railY - 24, { color: withAlpha(accent, 0.75), lw: 2.4 });
  D.line(ctx, xL, railY + 40, gx + 180, railY + 40, { color: 'rgba(160,180,210,0.5)', lw: 2.4 });
  // DC kaynak sembolü (batarya)
  for (let i = 0; i < 3; i++) {
    D.line(ctx, xL + 22, railY - 14 + i * 14, xL + 22 + (i % 2 ? 26 : 16), railY - 14 + i * 14, { color: withAlpha(accent, 0.75), lw: 2.4 });
  }
  D.text(ctx, '48 V', xL + 36, railY + 22, { size: 11, family: 'mono', weight: 700, color: accent, align: 'center' });
  D.text(ctx, '+', xL - 10, railY - 20, { size: 13, family: 'mono', weight: 700, color: accent });
  D.text(ctx, '−', xL - 10, railY + 46, { size: 15, family: 'mono', weight: 700, color: 'rgba(170,190,215,0.75)' });

  // Yarım köprü kolu
  const legX = gx + 190;
  const d = 0.42;
  const phase = mod(t * 0.85, 1);
  const highOn = mod(t * 0.85, 1) < d * 0.5 || mod(t * 0.85 + 0.5, 1) < d * 0.5;
  const lowOn = !highOn;
  [railY - 24, railY + 40].forEach((y, i) => D.line(ctx, xL, y, xR, y, { color: withAlpha(i ? '#9fb2ca' : accent, i ? 0.42 : 0.7), lw: 2.4 }));
  // anahtar blokları
  const hs = [[legX, railY - 4, highOn, accent], [legX, railY + 22, lowOn, accent2]];
  hs.forEach(([hx, hy, on, col], i) => {
    ctx.save();
    if (on) { ctx.shadowColor = col; ctx.shadowBlur = 18; }
    D.roundRect(ctx, hx - 18, hy - 11, 36, 22, 6);
    ctx.fillStyle = on ? withAlpha(col, 0.26) : 'rgba(9,15,27,0.92)'; ctx.fill();
    ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0;
    ctx.strokeStyle = withAlpha(col, on ? 0.95 : 0.34); ctx.lineWidth = 1.8; ctx.stroke();
    D.text(ctx, i ? 'Q2' : 'Q1', hx, hy + 4.5, { size: 10.5, family: 'mono', weight: 700, color: on ? '#fff' : 'rgba(210,225,244,0.6)', align: 'center' });
    ctx.restore();
  });
  D.line(ctx, legX, railY - 24, legX, railY - 15, { color: withAlpha(accent, 0.7), lw: 2.2 });
  D.line(ctx, legX, railY - 15, legX, railY + 11, { color: 'rgba(210,225,245,0.4)', lw: 2.2, dash: [3, 4] });
  D.line(ctx, legX, railY + 11, legX, railY + 40, { color: 'rgba(190,208,230,0.4)', lw: 2.2 });
  // switch node
  D.circle(ctx, legX, railY + 16, 5, { fill: '#fff', stroke: accent, lw: 2 });
  D.line(ctx, legX, railY + 16, gx + 252, railY + 16, { color: withAlpha('#ffe2b8', 0.65), lw: 2.4 });
  // endüktör bobini
  ctx.save();
  ctx.strokeStyle = withAlpha(accent, 0.9); ctx.lineWidth = 2.8; ctx.lineCap = 'round'; ctx.shadowColor = accent; ctx.shadowBlur = 12;
  ctx.beginPath();
  for (let i = 0; i <= 60; i++) {
    const u = i / 60; const px = gx + 252 + u * 78; const py = railY + 16 - Math.abs(Math.sin(u * Math.PI * 3)) * 16;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.restore();
  D.text(ctx, 'L', gx + 291, railY - 8, { size: 11, family: 'mono', weight: 700, color: accent, align: 'center' });
  // kondansatör
  const capX = gx + 348;
  D.line(ctx, gx + 330, railY + 16, capX, railY + 16, { color: withAlpha('#ffe2b8', 0.6), lw: 2.2 });
  D.line(ctx, capX - 12, railY + 4, capX + 12, railY + 4, { color: withAlpha(accent2, 0.85), lw: 3 });
  D.line(ctx, capX - 12, railY + 20, capX + 12, railY + 20, { color: withAlpha(accent2, 0.85), lw: 3 });
  D.line(ctx, capX, railY + 20, capX, railY + 40, { color: 'rgba(170,190,215,0.5)', lw: 2.2 });
  D.text(ctx, 'C', capX + 22, railY + 18, { size: 11, family: 'mono', weight: 700, color: accent2 });
  // çıkış AC sinüs
  const acX = gx + 384, acW = 120;
  D.line(ctx, capX, railY + 12, acX, railY + 12, { color: withAlpha('#ffe2b8', 0.6), lw: 2.2 });
  ctx.save();
  ctx.strokeStyle = withAlpha('#ffe2b8', 0.9); ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.shadowColor = '#ffe2b8'; ctx.shadowBlur = 10;
  ctx.beginPath();
  for (let i = 0; i <= 80; i++) {
    const u = i / 80; const px = acX + u * acW; const py = railY + 12 - Math.sin(TAU * (u * 1.5 - t * 0.22)) * 17;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.restore();
  D.line(ctx, acX + acW, railY + 12, acX + acW, railY + 40, { color: 'rgba(170,190,215,0.5)', lw: 2.2 });
  D.text(ctx, 'AC', acX + acW + 14, railY + 16, { size: 11, family: 'mono', weight: 700, color: '#ffe2b8' });

  // akan parçacıklar
  if (!reduced) {
    for (let i = 0; i < 9; i++) {
      const s = mod(t * 0.42 + i / 9, 1);
      let px, py;
      if (s < 0.3) { px = lerp(xL + 6, legX, s / 0.3); py = railY - 24; }
      else if (s < 0.5) { px = legX; py = lerp(railY - 24, railY + 16, (s - 0.3) / 0.2); }
      else if (s < 0.82) { px = lerp(legX, gx + 330, (s - 0.5) / 0.32); py = railY + 16 - (s < 0.66 ? Math.abs(Math.sin(((s - 0.5) / 0.16) * Math.PI * 1.5)) * 12 : 0); }
      else { px = lerp(gx + 330, acX + acW, (s - 0.82) / 0.18); py = railY + 12 - Math.sin((s - 0.82) / 0.18 * Math.PI) * 14; }
      const col = s < 0.5 ? accent : s < 0.82 ? '#ffd08a' : '#ffe2b8';
      D.glowDot(ctx, px, py, 3.4, col, 14, Math.sin(Math.PI * clamp(s * 3, 0, 1)) * 0.9 + 0.1);
    }
  }
  ctx.restore();
}

function drawMagnetics(ctx, t, accent, accent2, reduced) {
  // Sağ altta dönen toroid / akı halkaları
  const cx = 1466, cy = 742, R = 62;
  ctx.save();
  const halo = ctx.createRadialGradient(cx, cy, 6, cx, cy, R * 2.1);
  halo.addColorStop(0, withAlpha(accent, 0.24)); halo.addColorStop(1, withAlpha(accent, 0));
  ctx.fillStyle = halo; ctx.fillRect(cx - R * 2.2, cy - R * 2.2, R * 4.4, R * 4.4);
  // dış çekirdek
  ctx.strokeStyle = withAlpha('#e0c08a', 0.42); ctx.lineWidth = 9;
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.stroke();
  ctx.strokeStyle = withAlpha('#0b1320', 0.9); ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.stroke();
  // sargılar
  const turns = 14;
  for (let i = 0; i < turns; i++) {
    const a = (i / turns) * TAU + t * 0.35;
    ctx.save();
    ctx.translate(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
    ctx.rotate(a + Math.PI / 2);
    const glow = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * 3 + i * 0.7));
    ctx.strokeStyle = withAlpha(accent, 0.5 + 0.4 * glow);
    ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    ctx.shadowColor = accent; ctx.shadowBlur = 8 * glow;
    ctx.beginPath(); ctx.moveTo(-9, 0); ctx.lineTo(9, 0); ctx.stroke();
    ctx.restore();
  }
  // merkez akı çizgileri
  for (let i = 0; i < 3; i++) {
    const ph = mod(t * 0.4 + i / 3, 1);
    ctx.strokeStyle = withAlpha(accent2, 0.25 + 0.4 * Math.sin(Math.PI * ph));
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(cx, cy, R * 0.55, R * 0.24, 0.5 + i * 1.05, 0, TAU);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawCover(canvas, t, opts = {}) {
  const { accent = '#ffb347', accent2 = '#ff7a4d', reduced = false } = opts;
  const ctx = canvas.getContext('2d');
  const cw = canvas.clientWidth || 1440, ch = canvas.clientHeight || 900;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const scale = Math.max(cw / W, ch / H);
  const ox = (cw - W * scale) / 2, oy = (ch - H * scale) / 2;
  ctx.fillStyle = '#050810'; ctx.fillRect(0, 0, cw, ch);
  ctx.save();
  ctx.translate(ox, oy); ctx.scale(scale, scale);

  drawBackdrop(ctx, accent, accent2, t);

  // Sol tarafta başlık için okunabilirlik perdesi
  const lg = ctx.createLinearGradient(0, 0, W * 0.62, 0);
  lg.addColorStop(0, 'rgba(4,7,13,0.9)');
  lg.addColorStop(0.55, 'rgba(4,7,13,0.5)');
  lg.addColorStop(1, 'rgba(4,7,13,0)');
  ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);

  // Sağ üst: osiloskop
  drawScope(ctx, 830, 128, 690, 452, t, accent, accent2, reduced);
  // Sağ alt: güç katı + toroid
  drawStage(ctx, t, accent, accent2, reduced);
  drawMagnetics(ctx, t, accent, accent2, reduced);

  // Yüzen teknik etiketler (sağ üst osiloskop çevresi)
  D.tag(ctx, 826, 108, 'PWM 20 kHz', { color: '#07101a', bg: accent, size: 11, weight: 700, family: 'mono', padX: 9, padY: 5, r: 7, ls: 0.6 });
  D.tag(ctx, 1524, 606, 'ZVS · SiC', { color: accent, bg: 'rgba(8,13,24,0.9)', border: withAlpha(accent, 0.38), size: 11, weight: 700, family: 'mono', padX: 9, padY: 5, r: 7, ls: 0.6, align: 'right' });
  D.tag(ctx, 1180, 606, 'CHB · çok seviyeli', { color: '#c084fc', bg: 'rgba(8,13,24,0.9)', border: 'rgba(192,132,252,0.35)', size: 11, weight: 700, family: 'mono', padX: 9, padY: 5, r: 7, ls: 0.6 });

  // Çerçeve & köşe işaretleri
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.strokeRect(34, 30, W - 68, H - 60);
  ctx.strokeStyle = withAlpha(accent, 0.55); ctx.lineWidth = 2;
  const L = 26;
  [[34, 30, 1, 1], [W - 34, 30, -1, 1], [W - 34, H - 30, -1, -1], [34, H - 30, 1, -1]].forEach(([x, y, sx, sy]) => {
    ctx.beginPath(); ctx.moveTo(x, y + sy * L); ctx.lineTo(x, y); ctx.lineTo(x + sx * L, y); ctx.stroke();
  });
  ctx.restore();

  ctx.restore();
}
