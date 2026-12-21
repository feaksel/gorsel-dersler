// Bölüm 00 — Güç Elektroniğine Giriş (3 sahne)
import * as D from '../engine/draw.js';
import * as P from '../engine/power.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, text, tag, panel, roundRect, line, circle, glowDot, arrow, plot } = D;
const { scope, trace, flow, photo, block, coil, cap, mosfet, meter, legend, sin, gateBi, triWave } = P;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

export function renderCh00(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else scene3(E);
}

// ---------------------------------------------------------------------------
// 00-1 Neden Anahtarlamalı?
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Neden Anahtarlamalı?', '12 V → 5 V / 3 A: lineer regülatör 21 W’ı ısıya çevirir; anahtarlamalı buck 0,43 W’da kalır.');
  const A = ep(u, 0.02, 0.22), B = ep(u, 0.16, 0.4);
  const pulse = reduced ? 0.8 : 0.6 + 0.4 * Math.sin(t * 6);

  // SOL: lineer regülatör
  panel(ctx, 70, 196, 710, 380, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  roundRect(ctx, 92, 218, 4, 26, 2); ctx.fillStyle = '#fb7185'; ctx.fill();
  text(ctx, 'LİNEER REGÜLATÖR', 106, 234, { size: 13, family: 'mono', weight: 700, color: '#fb7185', ls: 1.4 });
  tag(ctx, 756, 228, '21 W ISIL KAYIP', { color: '#fee2e2', bg: 'rgba(251,113,133,0.16)', border: 'rgba(251,113,133,0.4)', size: 11, align: 'right', family: 'mono', weight: 700 });

  // devre: 12V kaynak → ayarlı direnç (transistör) → 5V yük
  const cy = 388;
  line(ctx, 110, cy, 190, cy, { color: withAlpha(accent, 0.7), lw: 3 });
  // kaynak
  circle(ctx, 122, cy - 54, 4, { fill: accent }); circle(ctx, 122, cy + 54, 4, { fill: 'rgba(160,180,210,0.7)' });
  line(ctx, 122, cy - 54, 122, cy, { color: withAlpha(accent, 0.5), lw: 2 });
  line(ctx, 110, cy, 122, cy, { color: withAlpha(accent, 0.6), lw: 2 });
  line(ctx, 122, cy + 54, 660, cy + 54, { color: 'rgba(160,180,210,0.25)', lw: 2 });
  text(ctx, '12 V', 122, cy - 68, { size: 12, family: 'mono', weight: 700, color: accent, align: 'center' });
  text(ctx, '3 A', 152, cy - 12, { size: 12, family: 'mono', weight: 600, color: 'rgba(220,232,247,0.7)' });

  // transistör (ayarlı direnç) + ısı
  ctx.save();
  ctx.translate(310, cy);
  const hot = 0.6 + 0.4 * Math.sin(t * 4.5);
  ctx.shadowColor = '#fb7185'; ctx.shadowBlur = 26 + 14 * hot;
  roundRect(ctx, -58, -42, 116, 84, 14); ctx.fillStyle = D.mix('#1a1016', '#fb7185', 0.24 + 0.15 * hot); ctx.fill();
  ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(251,113,133,0.85)'; ctx.lineWidth = 2.2; ctx.stroke();
  text(ctx, 'Q', 0, -2, { size: 20, family: 'display', weight: 600, color: '#fff', align: 'center' });
  text(ctx, 'ayarlı direnç', 0, 22, { size: 10.5, family: 'mono', color: 'rgba(255,210,215,0.8)', align: 'center' });
  ctx.restore();
  // yükselen ısı dalgaları
  for (let i = 0; i < 4; i++) {
    const ph = mod(t * 0.55 + i * 0.25, 1);
    const hx = 250 + i * 40;
    const hy = cy - 52 - ph * 86;
    ctx.save();
    ctx.strokeStyle = withAlpha('#fb7185', (1 - ph) * 0.55);
    ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx, hy); ctx.quadraticCurveTo(hx + 8 * Math.sin(t * 6 + i), hy - 16, hx, hy - 30); ctx.stroke();
    ctx.restore();
    text(ctx, 'ısı', 310 + 84, cy - 30 - ph * 60, { size: 10, family: 'mono', color: withAlpha('#fda4af', (1 - ph) * 0.7), align: 'center' });
  }
  // yük direnci
  line(ctx, 420, cy, 520, cy, { color: withAlpha('#ffd166', 0.65), lw: 3 });
  ctx.save();
  ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(520, cy);
  for (let i = 0; i <= 8; i++) ctx.lineTo(520 + i * 12, cy + (i % 2 ? -12 : 12));
  ctx.stroke(); ctx.restore();
  line(ctx, 616, cy, 668, cy, { color: withAlpha('#ffd166', 0.65), lw: 3 });
  line(ctx, 668, cy, 668, cy + 54, { color: 'rgba(160,180,210,0.35)', lw: 2 });
  line(ctx, 122, cy + 54, 668, cy + 54, { color: 'rgba(160,180,210,0.25)', lw: 2 });
  text(ctx, '5 V · 3 A yük', 590, cy - 24, { size: 12.5, family: 'mono', weight: 600, color: '#ffd166', align: 'center' });

  // akım noktaları (sürekli 3 A)
  D.packetsAlong(ctx, (s) => [lerp(130, 660, s), cy + 54 - 0], t, { count: 5, speed: 0.12, size: 3.4, color: withAlpha('#94a3b8', 0.8), shape: 'dot' });
  // giriş/çıkış güç okları
  meter(ctx, 110, 520, 630, { frac: 1, label: 'GİRİŞ GÜCÜ 36 W', value: '36 W', color: withAlpha('#94a3b8', 0.8), h: 9, alpha: A });
  meter(ctx, 110, 556, 630, { frac: 15 / 36, label: 'ÇIKIŞ GÜCÜ 15 W  ·  VERİM %41,7', value: '15 W', color: '#fb7185', h: 9, alpha: A });

  // SAĞ: anahtarlamalı buck
  panel(ctx, 810, 196, 720, 380, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  roundRect(ctx, 832, 218, 4, 26, 2); ctx.fillStyle = accent; ctx.fill();
  text(ctx, 'ANAHTARLAMALI BUCK (SENKRON)', 846, 234, { size: 13, family: 'mono', weight: 700, color: accent, ls: 1.3 });
  tag(ctx, 1510, 228, '0,43 W KAYIP · %97,2', { color: '#052e1a', bg: '#6ee7a8', size: 11, align: 'right', family: 'mono', weight: 700 });

  // anahtar düğümü + darbe izi
  const sc = scope(ctx, { x: 836, y: 258, w: 668, h: 150, cols: 10, rows: 4, t, reduced, title: 'V_SW · 200 kHz PWM', accent, accent2, chans: [{ label: 'D = %25', color: accent }] });
  trace(sc, (uu) => (mod(uu * 2.2 + t * 0.22, 1) < 0.25 ? 0.62 : -0.62), { color: accent, lw: 2.6, glow: 10 });
  // devre elemanları
  const by = 500;
  mosfet(ctx, 890, by, 62, { on: true, color: accent, sub: 'Q1', t });
  mosfet(ctx, 890, by + 66, 62, { on: false, color: accent2, sub: 'Q2', t: t + 0.5 });
  coil(ctx, 1002 + 40, by + 10, 96, { color: '#ffd166', t, amp: 13, turns: 4, label: 'L' });
  cap(ctx, 1215, by + 14, 64, { color: accent2, charge: 0.7 + 0.2 * Math.sin(t * 3), label: 'C_out' });
  const railTop = by - 42, railBot = by + 104;
  line(ctx, 852, railTop, 1300, railTop, { color: withAlpha(accent, 0.7), lw: 2.4 });
  line(ctx, 852, railBot, 1300, railBot, { color: 'rgba(160,180,210,0.35)', lw: 2.2 });
  text(ctx, '12 V', 852, railTop - 10, { size: 11.5, family: 'mono', weight: 700, color: accent });
  line(ctx, 975, by + 10, 1030, by + 10, { color: withAlpha('#ffd166', 0.6), lw: 2.4 });
  line(ctx, 1100, by + 10, 1215, by + 10, { color: withAlpha('#ffd166', 0.6), lw: 2.4 });
  line(ctx, 1215, by - 18, 1215, by + 10, { color: withAlpha(accent2, 0.5), lw: 2 });
  line(ctx, 1250, by + 10, 1320, by + 10, { color: withAlpha(accent2, 0.6), lw: 2.4 });
  line(ctx, 1320, by + 10, 1320, railBot, { color: 'rgba(160,180,210,0.3)', lw: 2 });
  text(ctx, '5 V · 3 A', 1322, by - 4, { size: 12, family: 'mono', weight: 700, color: '#ffd166' });
  // akan enerji noktaları
  flow(ctx, 860, railTop, 965, by + 10, { color: accent, t, count: 4, speed: 0.55, curve: 0.12 });
  flow(ctx, 1030, by + 10, 1230, by + 10, { color: '#ffd166', t, count: 5, speed: 0.5 });
  flow(ctx, 1240, railBot, 860, railBot, { color: withAlpha(accent2, 0.6), t, count: 3, speed: 0.3, reverse: true });

  // alt karşılaştırma şeridi
  const sy = 640;
  const items = [
    ['KAYIP', '21 W', '0,43 W', '#fb7185', accent2, 21 / 21, 0.43 / 21],
    ['VERİM', '%41,7', '%97,2', '#fb7185', '#6ee7a8', 0.417, 0.972],
    ['ISI (ΔT)', '~85 °C soğutucu gerekir', 'PCB bakırı yeterli', '#fb7185', accent2, 1, 0.04],
  ];
  items.forEach(([lab, v1, v2, c1, c2, f1, f2], i) => {
    const x = 70 + i * 500;
    const al = ep(u, 0.25 + i * 0.08, 0.45 + i * 0.08);
    panel(ctx, x, sy, 470, 100, { fill: 'rgba(9,15,27,0.6)', stroke: 'rgba(255,255,255,0.08)', r: 14, alpha: 0.4 + 0.6 * al });
    text(ctx, lab, x + 18, sy + 26, { size: 10.5, family: 'mono', weight: 700, color: 'rgba(204,222,244,0.55)', ls: 1.2, alpha: al });
    text(ctx, `Lineer: ${v1}`, x + 18, sy + 54, { size: 14.5, family: 'display', weight: 600, color: c1, alpha: al });
    text(ctx, `Buck: ${v2}`, x + 18, sy + 80, { size: 14.5, family: 'display', weight: 600, color: c2, alpha: al });
    // mini çubuklar
    roundRect(ctx, x + 280, sy + 36, 170, 7, 3.5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    roundRect(ctx, x + 280, sy + 36, Math.max(3, 170 * f1), 7, 3.5); ctx.fillStyle = withAlpha(c1, 0.85); ctx.fill();
    roundRect(ctx, x + 280, sy + 68, 170, 7, 3.5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    roundRect(ctx, x + 280, sy + 68, Math.max(3, 170 * f2), 7, 3.5); ctx.fillStyle = c2; ctx.fill();
  });
}

// ---------------------------------------------------------------------------
// 00-2 Güç Dönüşümünün Haritası
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Güç Dönüşümünün Haritası', 'Dört dönüşüm, mikrowattlardan gigawattlara: DC-DC, DC-AC, AC-DC ve AC-AC.');
  const cards = [
    { x: 70, y: 196, t: 'DC → DC', sub: 'Gerilim seviyesi değişimi', col: accent, icon: 'dcdc', ex: 'Cihaz şarjı · EV DC-DC · PV MPPT', rng: 'mW – MW' },
    { x: 490, y: 196, t: 'DC → AC', sub: 'Evirici (inverter)', col: '#ffd166', icon: 'dcac', ex: 'PV/batarya şebekesi · AC motor · UPS', rng: 'W – GW' },
    { x: 70, y: 424, t: 'AC → DC', sub: 'Doğrultucu / PFC', col: '#fb923c', icon: 'acdc', ex: 'Şarj adaptörü · HVDC · EV şarj', rng: 'W – GW' },
    { x: 490, y: 424, t: 'AC → AC', sub: 'Frekans / gerilim dönüşümü', col: '#f472b6', icon: 'acac', ex: 'Matris dönüştürücü · endüstriyel sürücü', rng: 'kW – MW' },
  ];
  cards.forEach((c, i) => {
    const al = ep(u, 0.02 + i * 0.07, 0.22 + i * 0.07);
    ctx.save(); ctx.globalAlpha *= al;
    const lift = (1 - al) * 18;
    panel(ctx, c.x, c.y - lift, 400, 206, { fill: 'rgba(9,15,27,0.76)', stroke: withAlpha(c.col, 0.22), r: 18 });
    roundRect(ctx, c.x + 18, c.y + 20 - lift, 4, 26, 2); ctx.fillStyle = c.col; ctx.fill();
    text(ctx, c.t, c.x + 32, c.y + 39 - lift, { size: 23, family: 'display', weight: 600, color: '#f7fafd' });
    text(ctx, c.sub, c.x + 32, c.y + 60 - lift, { size: 11.5, family: 'mono', color: withAlpha(c.col, 0.85) });
    tag(ctx, c.x + 382, c.y + 30 - lift, c.rng, { color: c.col, bg: withAlpha(c.col, 0.1), border: withAlpha(c.col, 0.28), size: 10, align: 'right', family: 'mono', weight: 700 });
    text(ctx, c.ex, c.x + 20, c.y + 188 - lift, { size: 11.2, family: 'mono', color: 'rgba(208,224,242,0.6)' });
    // mini animasyon
    const ix = c.x + 60, iy = c.y + 118 - lift, iw = 280;
    const col = c.col;
    if (c.icon === 'dcdc') {
      // darbe → filtre → düz çizgi
      plot(ctx, (uu) => (mod(uu * 5 + t * 0.25, 1) < 0.5 ? 0.7 : -0.7), { x: ix, y: iy, w: iw * 0.46, amp: -26, color: col, lw: 2.2, samples: 100 });
      arrow(ctx, ix + iw * 0.5, iy, ix + iw * 0.56, iy, { color: withAlpha(col, 0.7), lw: 2, head: 8 });
      plot(ctx, (uu) => 0.18 * Math.sin(TAU * (uu * 2 - t * 0.5)), { x: ix + iw * 0.58, y: iy, w: iw * 0.4, amp: -26, color: col, lw: 2.4, samples: 80 });
    } else if (c.icon === 'dcac') {
      // düz çizgi → sinüs
      plot(ctx, () => 0.62, { x: ix, y: iy, w: iw * 0.34, amp: -26, color: col, lw: 2.4, samples: 10 });
      arrow(ctx, ix + iw * 0.38, iy, ix + iw * 0.44, iy, { color: withAlpha(col, 0.7), lw: 2, head: 8 });
      plot(ctx, (uu) => Math.sin(TAU * (uu * 2 - t * 0.45)), { x: ix + iw * 0.46, y: iy, w: iw * 0.52, amp: -26, color: col, lw: 2.6, samples: 120, glow: 10 });
    } else if (c.icon === 'acdc') {
      // sinüs → doğrultulmuş sinüs
      plot(ctx, (uu) => Math.sin(TAU * (uu * 2 - t * 0.45)), { x: ix, y: iy, w: iw * 0.38, amp: -26, color: col, lw: 2.4, samples: 100 });
      arrow(ctx, ix + iw * 0.42, iy, ix + iw * 0.48, iy, { color: withAlpha(col, 0.7), lw: 2, head: 8 });
      plot(ctx, (uu) => Math.abs(Math.sin(TAU * (uu * 2 - t * 0.45))) - 0.3, { x: ix + iw * 0.5, y: iy, w: iw * 0.48, amp: -26, color: col, lw: 2.6, samples: 120, glow: 10 });
    } else {
      // frekans değiştirme: 3 çevrim → 6 çevrim
      plot(ctx, (uu) => Math.sin(TAU * (uu * 2.2 - t * 0.4)), { x: ix, y: iy, w: iw * 0.38, amp: -24, color: withAlpha(col, 0.7), lw: 2.2, samples: 100 });
      arrow(ctx, ix + iw * 0.42, iy, ix + iw * 0.48, iy, { color: withAlpha(col, 0.7), lw: 2, head: 8 });
      plot(ctx, (uu) => Math.sin(TAU * (uu * 4.6 - t * 0.8)), { x: ix + iw * 0.5, y: iy, w: iw * 0.48, amp: -24, color: col, lw: 2.4, samples: 140, glow: 8 });
    }
    ctx.restore();
  });

  // merkez bağlantı rozeti
  const ca = ep(u, 0.3, 0.5);
  circle(ctx, 480, 414, 36, { fill: 'rgba(8,13,24,0.95)', stroke: withAlpha(accent, 0.45), lw: 1.6, alpha: ca });
  text(ctx, '4', 480, 420, { size: 26, family: 'display', weight: 600, color: accent, align: 'center', alpha: ca });

  // güç ölçeği
  const sa = ep(u, 0.35, 0.6);
  ctx.save(); ctx.globalAlpha *= sa;
  const sx = 70, sy = 668, sw = 820;
  text(ctx, 'GÜÇ ÖLÇEĞİ', sx, sy - 12, { size: 10.5, family: 'mono', weight: 700, color: withAlpha(accent, 0.85), ls: 1.3 });
  for (let i = 0; i <= 40; i++) {
    const x = sx + (sw * i) / 40;
    const hh = i % 10 === 0 ? 16 : i % 5 === 0 ? 10 : 5;
    line(ctx, x, sy + 18, x, sy + 18 + hh, { color: withAlpha(accent2, i % 10 === 0 ? 0.6 : 0.25), lw: 1.4 });
  }
  line(ctx, sx, sy + 18, sx + sw, sy + 18, { color: 'rgba(255,255,255,0.22)', lw: 1.4 });
  [['µW', 0], ['mW', 0.2], ['W', 0.4], ['kW', 0.6], ['MW', 0.8], ['GW', 1]].forEach(([l, p]) => {
    text(ctx, l, sx + p * sw, sy + 52, { size: 11, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.68)', align: 'center' });
  });
  const mark = sx + sw * (0.42 + 0.05 * Math.sin(t * 0.9));
  glowDot(ctx, mark, sy + 18, 5, accent, 14, 0.9);
  text(ctx, 'bu dersin odağı: 10 W – 10 MW', mark, sy + 80, { size: 10.5, family: 'mono', color: withAlpha(accent, 0.85), align: 'center' });
  ctx.restore();

  // SAĞ: gerçek arşiv fotoğrafları
  const pa = ep(u, 0.2, 0.42);
  photo(ctx, 'img/history/edison-dynamo.webp', 930, 196, 600, 240, { badge: '1882 · ARŞİV', caption: 'Edison dinamosu — DC çağı', accent, t, alpha: pa, alignY: 0.42 });
  photo(ctx, 'img/history/tesla.webp', 930, 456, 600, 240, { badge: '1888 · ARŞİV', caption: 'Nikola Tesla ve çok fazlı AC mirası', accent: accent2, t: t + 1.2, alpha: ep(u, 0.3, 0.52), alignY: 0.38 });
  text(ctx, 'Fotoğraflar: Wikimedia Commons · lisans ve atıf için KAYNAKCA', 930, 722, { size: 9.8, family: 'mono', color: 'rgba(200,218,240,0.42)', alpha: pa });
}

// ---------------------------------------------------------------------------
// 00-3 Dört Yapı Taşı
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Dört Yapı Taşı', 'Anahtar, enerji deposu, kontrol ve koruma: her ölçekte tekrarlanan dörtlü.');
  const cards = [
    { t: '01 · ANAHTAR', s: 'MOSFET · IGBT · SiC/GaN', col: accent, d: 'Ya tam açık ya tam kapalı; düşük kayıpla gerilim blokajı ve akım iletimi.' },
    { t: '02 · ENERJİ DEPOSU', s: 'Endüktör · Transformatör · Kondansatör', col: '#ffd166', d: 'Akımı ve gerilimi şekillendirir; enerjiyi manyetik ve elektrik alanda saklar.' },
    { t: '03 · KONTROL', s: 'PWM · Geri besleme · Döngü', col: '#6ee7a8', d: 'Sensörlerden ölçer, PWM üretir, görev oranını ve frekansı ayarlar.' },
    { t: '04 · KORUMA & ISI', s: 'Aşırı akım · dv/dt · Termal', col: '#60a5fa', d: 'Arızayı yakalar, ısıyı dışarı taşır; güvenilirliği belirler.' },
  ];
  cards.forEach((c, i) => {
    const al = ep(u, 0.02 + i * 0.09, 0.24 + i * 0.09);
    const x = 70 + i * 370, y = 200, w = 340, h = 560;
    ctx.save(); ctx.globalAlpha *= al;
    const yy = y + (1 - al) * 20;
    panel(ctx, x, yy, w, h, { fill: 'rgba(9,15,27,0.74)', stroke: withAlpha(c.col, 0.2), r: 20 });
    roundRect(ctx, x + 20, yy + 20, w - 40, 3, 2); ctx.fillStyle = withAlpha(c.col, 0.5); ctx.fill();
    text(ctx, c.t, x + 22, yy + 50, { size: 14.5, family: 'mono', weight: 700, color: c.col, ls: 1.2 });
    text(ctx, c.s, x + 22, yy + 74, { size: 11, family: 'mono', color: 'rgba(204,222,244,0.55)' });
    // görsel alan
    const gx = x + w / 2, gy = yy + 250;
    if (i === 0) {
      // MOSFET anahtarlama + darbe
      mosfet(ctx, gx, gy - 12, 132, { on: mod(t * 1.4, 1) < 0.55, color: c.col, sub: 'Q', t });
      const sc = { sx: x + 36, sy: yy + 350, sw: w - 72, sh: 70, fx: (uu) => x + 36 + uu * (w - 72), fy: (v) => yy + 385 - v * 28 };
      line(ctx, sc.sx, yy + 385, sc.sx + sc.sw, yy + 385, { color: 'rgba(255,255,255,0.14)', lw: 1.2 });
      ctx.save();
      ctx.strokeStyle = c.col; ctx.lineWidth = 2.4; ctx.lineJoin = 'round'; ctx.shadowColor = c.col; ctx.shadowBlur = 8;
      ctx.beginPath();
      for (let k = 0; k <= 180; k++) {
        const uu = k / 180; const v = mod(uu * 3 + t * 0.35, 1) < 0.5 ? 22 : -22;
        const X = sc.sx + uu * sc.sw, Y = yy + 385 - v;
        if (!k) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
      }
      ctx.stroke(); ctx.restore();
      text(ctx, 'V_GS darbe dizisi', x + 36, yy + 448, { size: 10, family: 'mono', color: withAlpha(c.col, 0.8) });
    } else if (i === 1) {
      // endüktör + kondansatör
      coil(ctx, gx - 30, gy - 18, 150, { color: '#ffd166', t, amp: 20, turns: 4, lw: 3 });
      flow(ctx, gx - 110, gy - 18, gx + 100, gy - 18, { color: '#ffd166', t, count: 5, speed: 0.4, size: 4 });
      cap(ctx, gx, gy + 84, 60, { color: accent2, charge: 0.5 + 0.35 * Math.sin(t * 2.2) });
      // enerji dalgası
      plot(ctx, (uu) => 0.4 * Math.sin(TAU * (uu * 2 - t * 0.4)) * Math.exp(-((uu - 0.5) ** 2) * 8), { x: x + 40, y: yy + 430, w: w - 80, amp: -22, color: '#ffd166', lw: 2, samples: 100, alpha: 0.75 });
      text(ctx, 'E = ½ L I²  +  ½ C V²', x + w / 2, yy + 478, { size: 11.5, family: 'mono', weight: 600, color: withAlpha('#ffd166', 0.85), align: 'center' });
    } else if (i === 2) {
      // kapalı döngü: referans → hata → PWM → güç katı → geri besleme
      const R = 104;
      circle(ctx, gx, gy - 6, R, { stroke: withAlpha(c.col, 0.25), lw: 1.4, dash: [5, 6] });
      const ang = -Math.PI / 2 + t * 0.65;
      glowDot(ctx, gx + Math.cos(ang) * R, gy - 6 + Math.sin(ang) * R, 5.5, c.col, 14, 1);
      block(ctx, gx - 118, gy - 30, 86, 46, { label: 'HATA', sub: 'PI', color: c.col, on: 1, r: 10, labelSize: 12, mono: true });
      block(ctx, gx + 32, gy - 30, 86, 46, { label: 'PWM', sub: 'D', color: c.col, on: 1, r: 10, labelSize: 12, mono: true });
      block(ctx, gx - 44, gy - 84, 88, 42, { label: 'GÜÇ', sub: 'KATI', color: c.col, on: 1, r: 10, labelSize: 12, mono: true });
      arrow(ctx, gx - 30, gy - 6, gx + 28, gy - 6, { color: withAlpha(c.col, 0.7), lw: 2, head: 8 });
      arrow(ctx, gx + 75, gy - 32, gx + 40, gy - 44, { color: withAlpha(c.col, 0.7), lw: 2, head: 8 });
      arrow(ctx, gx + 76, gy - 42, gx + 80, gy - 42, { color: 'transparent', lw: 1 });
      // geri besleme oku (alt yay)
      ctx.save(); ctx.strokeStyle = withAlpha(c.col, 0.6); ctx.lineWidth = 2; ctx.setLineDash([4, 5]);
      ctx.beginPath(); ctx.moveTo(gx + 40, gy + 18); ctx.quadraticCurveTo(gx, gy + 96, gx - 76, gy + 18); ctx.stroke(); ctx.restore();
      text(ctx, 'gerçek çıkışı ölç → referansla karşılaştır', x + w / 2, yy + 462, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.55)', align: 'center' });
    } else {
      // termometre + koruma kalkanı + arıza darbesi
      const bx = gx - 46, by = gy - 96, bh = 178;
      roundRect(ctx, bx, by, 20, bh - 30, 10); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 1.4; ctx.stroke();
      circle(ctx, bx + 10, by + bh - 22, 17, { fill: c.col, alpha: 0.85 });
      const lvl = 0.42 + 0.3 * Math.sin(t * 1.5);
      roundRect(ctx, bx + 5, by + bh - 30 - (bh - 44) * lvl, 10, (bh - 44) * lvl, 5); ctx.fillStyle = c.col; ctx.fill();
      text(ctx, `${Math.round(45 + 50 * lvl)} °C`, bx + 52, by + 60, { size: 24, family: 'display', weight: 600, color: '#f7fafd' });
      text(ctx, 'T_j = T_a + P·R_θ', bx + 52, by + 84, { size: 10.5, family: 'mono', color: 'rgba(204,222,244,0.6)' });
      // koruma darbesi: sıcaklık yükselince kırpılan akım
      const sc = { sx: x + 36, sy: yy + 402, sw: w - 72, sh: 62 };
      line(ctx, sc.sx, yy + 438, sc.sx + sc.sw, yy + 434, { color: withAlpha('#fb7185', 0.5), lw: 1.2, dash: [5, 5] });
      ctx.save();
      ctx.strokeStyle = c.col; ctx.lineWidth = 2.4; ctx.lineJoin = 'round'; ctx.shadowColor = c.col; ctx.shadowBlur = 8;
      ctx.beginPath();
      for (let k = 0; k <= 160; k++) {
        const uu = k / 160; const base = 0.55 * Math.sin(TAU * (uu * 2 - t * 0.35));
        const trip = mod(uu + t * 0.12, 1) > 0.72 ? 0.12 : 1;
        const X = sc.sx + uu * sc.sw, Y = yy + 438 - base * trip * 30;
        if (!k) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
      }
      ctx.stroke(); ctx.restore();
      text(ctx, 'arıza algıla → sınırla / kapat', x + w / 2, yy + 484, { size: 10.2, family: 'mono', color: withAlpha(c.col, 0.8), align: 'center' });
    }
    // açıklama
    D.paragraph(ctx, c.d, x + 22, yy + 508, w - 44, { size: 12.2, weight: 500, color: 'rgba(214,227,245,0.68)', lh: 1.5, maxLines: 3 });
    ctx.restore();
    if (i < 3) {
      arrow(ctx, x + w + 4, 470, x + w + 24, 470, { color: withAlpha(accent, 0.4 * ep(u, 0.2 + i * 0.08, 0.4 + i * 0.08)), lw: 2, head: 8 });
    }
  });
}
