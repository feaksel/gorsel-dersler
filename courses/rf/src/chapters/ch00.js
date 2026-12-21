// Bölüm 00 — RF'e Giriş ve Elektromanyetik Spektrum (3 sahne)
import * as D from '../engine/draw.js';
import {
  TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, tag, arrow, glowDot,
  flowDots, block, photoWithCredit, fmt, hudCorners,
} from './rf-common.js';
import { C0 } from '../data/rf-math.js';

const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

function lambdaLabel(lam) {
  if (lam >= 1000) return `${fmt(lam / 1000, 2)} km`;
  if (lam >= 1) return `${fmt(lam, lam < 10 ? 2 : 1)} m`;
  if (lam >= 0.01) return `${fmt(lam * 100, lam * 100 < 10 ? 2 : 1)} cm`;
  if (lam >= 1e-4) return `${fmt(lam * 1000, lam * 1000 < 10 ? 2 : 1)} mm`;
  return `${fmt(lam * 1e6, 1)} µm`;
}
function freqLabel(f) {
  if (f >= 1e9) return `${fmt(f / 1e9, f < 3 ? 1 : 2)} GHz`;
  if (f >= 1e6) return `${fmt(f / 1e6, f < 10 ? 1 : 0)} MHz`;
  return `${fmt(f / 1e3, f < 10 ? 1 : 0)} kHz`;
}

// ===========================================================================
// SAHNE 1 — RF Nedir, Neden Ayrı Bir Dil?
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('RF Nedir, Neden Ayrı Bir Dil?', 'Dalga boyu devre boyutuyla yarışınca kablo bir tel değil, empedansı ve gecikmesi olan bir hattır.');
  // Log frekans taraması: 30 MHz → 60 GHz döngüsel
  const cyc = mod(t * 0.035, 1);
  const f = Math.pow(10, lerp(Math.log10(30e6), Math.log10(60e9), cyc));
  const lam = C0 / f;
  const cycles = clamp(2.2 + 5.2 * Math.log10(f / 30e6) / Math.log10(2000), 2.2, 8);
  const ui = ep(u, 0.02, 0.1);

  // Sol üst: dalga görselleştirme
  const P = { x: 84, y: 196, w: 940, h: 258 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  hudCorners(ctx, P.x + 10, P.y + 10, P.w - 20, P.h - 20, a, 0.32);
  text(ctx, 'RF DALGASI  ·  λ = c / f', P.x + 26, P.y + 34, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.3 });
  text(ctx, 'c = 299 792 458 m/s', P.x + P.w - 26, P.y + 34, { size: 11.5, family: 'mono', weight: 500, color: 'rgba(208,224,246,0.55)', align: 'right' });
  // Dalga
  const wy = P.y + 132;
  line(ctx, P.x + 34, wy, P.x + P.w - 34, wy, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  for (let i = 0; i <= 300; i++) {
    const uu = i / 300;
    const env = Math.sin(Math.PI * uu) ** 0.35;
    const px = P.x + 34 + uu * (P.w - 68);
    const py = wy + 52 * env * Math.sin(TAU * cycles * uu - t * 4.4);
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = a; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = a; ctx.shadowBlur = 16; ctx.stroke(); ctx.shadowBlur = 0;
  // İkinci harmonik iz
  ctx.beginPath();
  for (let i = 0; i <= 300; i++) {
    const uu = i / 300;
    const env = Math.sin(Math.PI * uu) ** 0.4;
    const px = P.x + 34 + uu * (P.w - 68);
    const py = wy + 30 * env * Math.sin(TAU * cycles * 2 * uu - t * 5.8 + 1.2);
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = withAlpha(b, 0.35); ctx.lineWidth = 1.5; ctx.stroke();
  // λ ölçü oku (tek dalga boyu)
  const lamPx = (P.w - 68) / cycles;
  const bx = P.x + 44;
  line(ctx, bx, wy - 76, bx + lamPx, wy - 76, { color: b, lw: 2 });
  line(ctx, bx, wy - 84, bx, wy - 68, { color: b, lw: 2 });
  line(ctx, bx + lamPx, wy - 84, bx + lamPx, wy - 68, { color: b, lw: 2 });
  tag(ctx, bx + Math.max(70, lamPx / 2), wy - 76, `λ = ${lambdaLabel(lam)}`, { color: '#07101a', bg: b, size: 12, weight: 700, align: 'center', upper: false, padX: 9, padY: 4.5 });
  // Büyük okumalar
  const readY = P.y + 226;
  text(ctx, freqLabel(f), P.x + 34, readY, { size: 38, family: 'display', weight: 600, color: '#f6f9fe', ls: -1 });
  text(ctx, 'frekans f', P.x + 38, readY + 22, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.52)', ls: 0.8 });
  text(ctx, lambdaLabel(lam), P.x + 360, readY, { size: 38, family: 'display', weight: 600, color: b, ls: -1 });
  text(ctx, 'dalga boyu λ', P.x + 364, readY + 22, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.52)', ls: 0.8 });
  text(ctx, lambdaLabel(lam / 2), P.x + 690, readY, { size: 38, family: 'display', weight: 600, color: a, ls: -1 });
  text(ctx, 'λ/2 dipol (ideal)', P.x + 694, readY + 22, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.52)', ls: 0.8 });

  // Frekans cetveli
  const R = { x: 84, y: 482, w: 940, h: 118 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.66)', stroke: 'rgba(255,255,255,0.08)', r: 18 });
  const fx = (freq) => R.x + 40 + (Math.log10(freq / 30e6) / Math.log10(2000)) * (R.w - 80);
  line(ctx, R.x + 40, R.y + 58, R.x + R.w - 40, R.y + 58, { color: 'rgba(255,255,255,0.16)', lw: 2 });
  [100e6, 1e9, 2.4e9, 5.8e9, 24e9, 60e9].forEach((mf) => {
    const px = fx(mf);
    line(ctx, px, R.y + 50, px, R.y + 66, { color: withAlpha(a, 0.65), lw: 1.6 });
    text(ctx, freqLabel(mf).replace(' ', '\n'), px, R.y + 84, { size: 10.2, family: 'mono', color: 'rgba(208,224,246,0.62)', align: 'center' });
    text(ctx, lambdaLabel(C0 / mf), px, R.y + 104, { size: 10.2, family: 'mono', color: withAlpha(b, 0.7), align: 'center' });
  });
  // Tarama imleci
  const cx = fx(f);
  glowDot(ctx, cx, R.y + 58, 5, a, 16, 1);
  line(ctx, cx, R.y + 36, cx, R.y + 80, { color: withAlpha(a, 0.55), lw: 1.2, dash: [3, 4] });

  // Alt: devre boyutu karşılaştırması
  const C = { x: 84, y: 622, w: 940, h: 104 };
  panel(ctx, C.x, C.y, C.w, C.h, { fill: 'rgba(7,13,24,0.66)', stroke: withAlpha(a, 0.16), r: 18 });
  const ratio = 0.05 / lam; // 5 cm iz / λ
  const level = ratio > 0.1 ? 'DAĞILMIŞ MODEL ŞART' : ratio > 0.03 ? 'DİKKATLİ OL' : 'TOPLU DEVRE YAKLAŞIMI';
  const col = ratio > 0.1 ? '#fbbf24' : ratio > 0.03 ? '#7cc4ff' : '#34d399';
  text(ctx, '5 cm devre izi  ≈', C.x + 24, C.y + 34, { size: 13, family: 'body', weight: 600, color: 'rgba(218,230,246,0.78)' });
  text(ctx, `${fmt(ratio, ratio < 0.1 ? 2 : 1)} λ`, C.x + 24, C.y + 74, { size: 34, family: 'display', weight: 600, color: col, ls: -0.7 });
  tag(ctx, C.x + 250, C.y + 65, level, { color: '#07101a', bg: col, size: 11.5, weight: 700, upper: true, ls: 0.8 });
  // oran çubuğu
  const barX = C.x + 520, barW = 388;
  roundRect(ctx, barX, C.y + 54, barW, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  const fillW = clamp(Math.log10(ratio / 0.005) / Math.log10(8 / 0.005), 0.02, 1) * barW;
  roundRect(ctx, barX, C.y + 54, fillW, 12, 6); ctx.fillStyle = withAlpha(col, 0.85); ctx.fill();
  [0.1, 0.03].forEach((mk) => {
    const mx = barX + clamp(Math.log10(mk / 0.005) / Math.log10(8 / 0.005), 0, 1) * barW;
    line(ctx, mx, C.y + 46, mx, C.y + 74, { color: 'rgba(255,255,255,0.4)', lw: 1.2, dash: [3, 3] });
  });
  text(ctx, 'λ/10 eşiği', barX + clamp(Math.log10(0.1 / 0.005) / Math.log10(8 / 0.005), 0, 1) * barW, C.y + 36, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.58)', align: 'center' });

  // Sağ: gerçek fotoğraf + kartlar
  const px = 1064, py = 196, pw = 452, ph = 292;
  photoWithCredit(ctx, 'img/history/marconi-spark.webp', px, py, pw, ph, 'Foto: Wikimedia Commons · Public domain', {
    accent: a, t, alignY: 0.42, kenBurns: 0.05, badge: 'GERÇEK ARŞİV · 1902', caption: 'Marconi kıvılcım vericisi — SS Minnetonka',
  });
  const cards = [
    ['3 kHz – 300 GHz', 'RF spektrumu; dalga boyu 100 km’den 1 mm’ye uzanır.', a],
    ['λ ≈ devre boyutu', 'Gerilim ve akım konuma bağlı; dağılmış parametreler devreye girer.', b],
    ['50 Ω ortak dil', 'Kaynak, hat, filtre ve antenler aynı referans empedansta konuşur.', '#fbbf24'],
  ];
  cards.forEach(([ti, sub, col], i) => {
    const yy = py + ph + 16 + i * 80;
    panel(ctx, px, yy, pw, 68, { fill: D.mix('#08101d', col, 0.07), stroke: withAlpha(col, 0.25), r: 14 });
    roundRect(ctx, px + 12, yy + 13, 4, 42, 2); ctx.fillStyle = col; ctx.fill();
    text(ctx, ti, px + 28, yy + 27, { size: 16.5, family: 'display', weight: 600, color: '#f7fafe' });
    text(ctx, sub, px + 28, yy + 49, { size: 11.6, family: 'body', weight: 500, color: 'rgba(210,226,246,0.68)', maxWidth: pw - 44 });
  });
  void ui;
}

// ===========================================================================
// SAHNE 2 — Elektromanyetik Spektrum ve Bantlar
// ===========================================================================
const BANDS = [
  { l: 'VLF', a: 3e3, b: 30e3, c: '#64748b' },
  { l: 'LF', a: 30e3, b: 300e3, c: '#94a3b8' },
  { l: 'MF', a: 300e3, b: 3e6, c: '#60a5fa' },
  { l: 'HF', a: 3e6, b: 30e6, c: '#38bdf8' },
  { l: 'VHF', a: 30e6, b: 300e6, c: '#22d3ee' },
  { l: 'UHF', a: 300e6, b: 3e9, c: '#a78bfa' },
  { l: 'SHF', a: 3e9, b: 30e9, c: '#f472b6' },
  { l: 'EHF', a: 30e9, b: 300e9, c: '#fbbf24' },
];
const APPS = [
  { f: 1.0e6, l: 'AM yayını', row: -2 },
  { f: 7.1e6, l: 'Kısa dalga', row: -1 },
  { f: 100e6, l: 'FM · 88–108 MHz', row: -2 },
  { f: 1575.42e6, l: 'GPS L1', row: -1 },
  { f: 2.45e9, l: 'Wi-Fi 2,4 GHz', row: -2 },
  { f: 3.5e9, l: '5G 3,5 GHz', row: -1 },
  { f: 12e9, l: 'Ku bant uydu', row: -2 },
  { f: 28e9, l: '5G mmWave 28 GHz', row: -1 },
  { f: 77e9, l: 'Radar 77 GHz', row: -2 },
];

function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Elektromanyetik Spektrum ve Bantlar', 'Her on kat frekans dalga boyunu on kat kısaltır; bant seçimi menzil, bant genişliği ve anten boyutunu dengeler.');
  const X0 = 96, X1 = 1504;
  const xOf = (f) => X0 + (Math.log10(f / 3e3) / Math.log10(300e9 / 3e3)) * (X1 - X0);
  // Log tarama: 3 kHz → 300 GHz
  const cyc = mod(t * 0.03, 1);
  const f = Math.pow(10, lerp(Math.log10(3e3), Math.log10(300e9), cyc));
  const lam = C0 / f;
  const band = BANDS.find((bd) => f >= bd.a && f < bd.b) || BANDS[BANDS.length - 1];

  // Üst okuma + dalga
  panel(ctx, 96, 190, 1408, 126, { fill: 'rgba(7,13,24,0.7)', stroke: withAlpha(a, 0.16), r: 18 });
  text(ctx, 'TARAMA', 120, 218, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.4 });
  text(ctx, freqLabel(f), 120, 258, { size: 36, family: 'display', weight: 600, color: '#f7fafe', ls: -0.8 });
  text(ctx, 'frekans', 122, 280, { size: 10.5, family: 'mono', color: 'rgba(204,222,244,0.5)' });
  text(ctx, lambdaLabel(lam), 430, 258, { size: 36, family: 'display', weight: 600, color: b, ls: -0.8 });
  text(ctx, 'dalga boyu λ = c/f', 432, 280, { size: 10.5, family: 'mono', color: 'rgba(204,222,244,0.5)' });
  text(ctx, band.l, 760, 258, { size: 36, family: 'display', weight: 600, color: band.c, ls: -0.8 });
  text(ctx, 'bant', 762, 280, { size: 10.5, family: 'mono', color: 'rgba(204,222,244,0.5)' });
  // Dalga
  const wx = 960, ww = 500, wy = 252;
  const ncyc = 2 + 5 * (Math.log10(f / 3e3) / Math.log10(1e8));
  ctx.beginPath();
  for (let i = 0; i <= 160; i++) {
    const uu = i / 160;
    const px = wx + uu * ww, py = wy + (30 - 12 * Math.min(1, ncyc / 7)) * Math.sin(TAU * ncyc * uu - t * 5);
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = band.c; ctx.lineWidth = 2.6; ctx.shadowColor = band.c; ctx.shadowBlur = 14; ctx.stroke(); ctx.shadowBlur = 0;

  // Spektrum ekseni
  const AX = 370;
  text(ctx, 'ELEKTROMANYETİK SPEKTRUM  ·  RF PENCERESİ (LOG ÖLÇEK)', X0, AX - 132, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.3 });
  // Bantlar
  BANDS.forEach((bd, i) => {
    const x0 = xOf(bd.a), x1 = xOf(bd.b);
    const active = bd === band;
    roundRect(ctx, x0 + 1, AX, x1 - x0 - 2, 42, 8);
    ctx.fillStyle = withAlpha(bd.c, active ? 0.62 : 0.22); ctx.fill();
    if (active) { ctx.strokeStyle = bd.c; ctx.lineWidth = 2; ctx.stroke(); }
    text(ctx, bd.l, (x0 + x1) / 2, AX + 26, { size: 12, family: 'mono', weight: 700, color: active ? '#06101c' : withAlpha(bd.c, 0.9), align: 'center', baseline: 'middle' });
  });
  // Uygulama etiketleri (üstte 2, altta 2 sıra)
  APPS.forEach((ap) => {
    const px = xOf(ap.f);
    const row = ap.row;
    const ty = row < 0 ? AX - 24 + (row + 1) * 36 : AX + 92 + (row - 1) * 36;
    const cy = row < 0 ? AX - 4 : AX + 46;
    line(ctx, px, cy, px, ty + (row < 0 ? 14 : -14), { color: 'rgba(255,255,255,0.22)', lw: 1.1 });
    const wTag = D.measureTag(ctx, ap.l, { size: 11.5, padX: 9, upper: false, ls: 0.2 });
    const tx = clamp(px - wTag / 2, X0, X1 - wTag);
    tag(ctx, tx, ty, ap.l, {
      color: '#e8f2ff', bg: 'rgba(10,18,32,0.92)', border: 'rgba(255,255,255,0.16)', size: 11.5, weight: 600, upper: false, padX: 9, padY: 5, r: 7, ls: 0.2,
    });
    circle(ctx, px, cy, 3, { fill: '#fff', alpha: 0.85 });
  });
  // Eksen tikleri
  [3e3, 30e3, 300e3, 3e6, 30e6, 300e6, 3e9, 30e9, 300e9].forEach((ff) => {
    const px = xOf(ff);
    line(ctx, px, AX + 44, px, AX + 54, { color: 'rgba(255,255,255,0.34)', lw: 1.3 });
    text(ctx, freqLabel(ff), px, AX + 70, { size: 10.2, family: 'mono', color: 'rgba(208,224,246,0.62)', align: 'center' });
  });
  line(ctx, X0, AX + 48, X1, AX + 48, { color: 'rgba(255,255,255,0.16)', lw: 1.4 });
  // Tarama imleci
  const cx = xOf(f);
  line(ctx, cx, AX - 6, cx, AX + 54, { color: '#fff', lw: 1.6, alpha: 0.8 });
  glowDot(ctx, cx, AX + 20, 5.5, '#fff', 14, 1);

  // Alt bilgi kartları
  const info = [
    ['LF / MF / HF · 3 kHz – 30 MHz', 'Dalga boyu 100 km – 10 m. Uzun dalga yer dalgasıyla, kısa dalga iyonosfer yansımasıyla kıtaları aşar.', '#60a5fa'],
    ['VHF / UHF · 30 MHz – 3 GHz', 'Dalga boyu 10 m – 10 cm. FM, TV, GSM, GPS ve Wi-Fi; bina arkası gölgeleme belirginleşir.', '#22d3ee'],
    ['SHF · 3 – 30 GHz', 'Dalga boyu 10 – 1 cm. Radar, uydu ve 5G; yağmur ve atmosferik soğurma artar.', '#f472b6'],
    ['EHF · 30 – 300 GHz', 'Dalga boyu 1 cm – 1 mm. mmWave, 77 GHz radar ve 6G araştırmaları; yüksek yol kaybı.', '#fbbf24'],
  ];
  info.forEach(([ti, sub, col], i) => {
    const x = 96 + i * 356, y = 556, w = 340, h = 176;
    panel(ctx, x, y, w, h, { fill: D.mix('#08101d', col, 0.055), stroke: withAlpha(col, 0.22), r: 18 });
    roundRect(ctx, x + 16, y + 18, 4, 32, 2); ctx.fillStyle = col; ctx.fill();
    text(ctx, ti, x + 32, y + 38, { size: 16.5, family: 'display', weight: 600, color: '#f7fafe' });
    D.paragraph(ctx, sub, x + 32, y + 68, w - 56, { size: 12.8, weight: 500, color: 'rgba(214,228,246,0.74)', lh: 1.52, maxLines: 4 });
    // mini dalga boyu ızgarası
    const bars = i === 0 ? [0.9, 0.6, 0.35] : i === 1 ? [0.7, 0.45, 0.25] : i === 2 ? [0.45, 0.28, 0.15] : [0.25, 0.15, 0.08];
    bars.forEach((bh, k) => {
      const bx = x + 32 + k * 44;
      roundRect(ctx, bx, y + h - 24 - bh * 56, 28, bh * 56, 5); ctx.fillStyle = withAlpha(col, 0.26 + k * 0.12); ctx.fill();
    });
    text(ctx, 'λ', x + 182, y + h - 28, { size: 11, family: 'mono', color: withAlpha(col, 0.75) });
    text(ctx, i === 0 ? '100 km → 10 m' : i === 1 ? '10 m → 10 cm' : i === 2 ? '10 cm → 1 cm' : '1 cm → 1 mm', x + w - 22, y + h - 30, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(col, 0.85), align: 'right' });
  });
  // Alt çizgi: bant seçim ödünleşimi
  text(ctx, 'Bant seçimi:  menzil  ↔  bant genişliği  ↔  anten boyutu  ↔  yayılım kaybı', 800, 758, { size: 12, family: 'mono', weight: 500, color: 'rgba(204,222,244,0.56)', align: 'center' });
  void u; void b;
}

// ===========================================================================
// SAHNE 3 — RF Sisteminin Anatomisi
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('RF Sisteminin Anatomisi', 'Verici üretir, yükseltir, filtreler ve ışır; alıcı toplar, yükseltir, karıştırır ve sayısallaştırır. Ortak dil desibeldir.');
  const packetsOn = ep(u, 0.03, 0.14);
  const tx = [
    ['Osilatör', '24,000 GHz taşıyıcı', '#7cc4ff'],
    ['Modülatör', 'I/Q · QAM sembolleri', '#a78bfa'],
    ['PA', '+12 dB güç', '#fbbf24'],
    ['Filtre', '−1,5 dB · harmonik süzgeci', '#f472b6'],
    ['Anten', '+8 dBi · 50 Ω', '#34d399'],
  ];
  const rx = [
    ['Anten', 'toplama · 50 Ω', '#34d399'],
    ['LNA', 'NF 1,2 dB · +14 dB', '#22d3ee'],
    ['Karıştırıcı', 'LO 24 GHz → IF', '#a78bfa'],
    ['IF Filtre', 'kanal seçimi', '#f472b6'],
    ['ADC + DSP', 'örnekle · çöz', '#fbbf24'],
  ];
  // Üst sıra TX
  text(ctx, 'VERİCİ ZİNCİRİ (TX)', 92, 206, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.3 });
  tx.forEach(([ti, sub, col], i) => {
    const x = 88 + i * 164, y = 224, w = 150, h = 86;
    const active = mod(t * 0.16 - i * 0.08, 1) < 0.26 ? 1 : 0.45;
    block(ctx, x, y, w, h, ti, sub, { color: col, active, titleSize: 16, subSize: 9.6, r: 13 });
    if (i < tx.length - 1) arrow(ctx, x + w + 2, y + h / 2, x + w + 13, y + h / 2, { color: 'rgba(220,235,255,0.45)', lw: 1.8, head: 6 });
  });
  // Alt sıra RX
  text(ctx, 'ALICI ZİNCİRİ (RX)', 92, 498, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.3 });
  rx.forEach(([ti, sub, col], i) => {
    const x = 88 + i * 164, y = 516, w = 150, h = 86;
    const active = mod(t * 0.16 - (i + 5) * 0.08, 1) < 0.26 ? 1 : 0.45;
    block(ctx, x, y, w, h, ti, sub, { color: col, active, titleSize: 16, subSize: 9.6, r: 13 });
    if (i < rx.length - 1) arrow(ctx, x + w + 2, y + h / 2, x + w + 13, y + h / 2, { color: 'rgba(220,235,255,0.45)', lw: 1.8, head: 6 });
  });
  // Kanal kutusu
  panel(ctx, 900, 248, 136, 330, { fill: 'rgba(8,14,26,0.7)', stroke: withAlpha('#fbbf24', 0.3), r: 18 });
  text(ctx, 'KANAL', 968, 282, { size: 13, family: 'display', weight: 600, color: '#fbbf24', align: 'center' });
  text(ctx, 'hava / kablo', 968, 300, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.55)', align: 'center' });
  // bağlantı yolları: TX anten → kanal → RX anten
  const pathT = (s) => {
    if (s < 0.25) return [lerp(798, 900, s / 0.25), 267];
    if (s < 0.75) return [968, lerp(267, 559, (s - 0.25) / 0.5)];
    return [lerp(968, 798, (s - 0.75) / 0.25), 559];
  };
  // Yolu çiz
  ctx.save();
  ctx.strokeStyle = withAlpha('#fbbf24', 0.34); ctx.lineWidth = 2.2; ctx.setLineDash([6, 7]);
  ctx.beginPath(); ctx.moveTo(798, 267); ctx.lineTo(900, 267); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(798, 559); ctx.lineTo(900, 559); ctx.stroke(); ctx.restore();
  if (packetsOn > 0.02) {
    flowDots(ctx, pathT, t, { count: 5, speed: 0.36, size: 4.4, color: '#fbbf24', alpha: packetsOn, tail: 3 });
  }
  // Kanal içinde zayıflama + gürültü
  for (let i = 0; i < 14; i++) {
    const yy = 330 + i * 16;
    const wob = Math.sin(t * 2.4 + i * 1.7) * 22;
    line(ctx, 914, yy, 914 + 108 * clamp(1 - i / 18, 0.25, 1), yy, { color: withAlpha('#fbbf24', 0.16), lw: 1 });
    circle(ctx, 968 + wob + Math.sin(i * 2.1) * 20, yy, 1.6 + 1.2 * Math.abs(Math.sin(t * 3 + i)), { fill: 'rgba(255,220,150,0.55)' });
  }
  text(ctx, '−80 dB', 968, 522, { size: 18, family: 'mono', weight: 600, color: '#fbbf24', align: 'center' });
  text(ctx, 'serbest uzay + gürültü', 968, 542, { size: 9.6, family: 'mono', color: 'rgba(206,224,246,0.55)', align: 'center' });

  // Sağ panel: dB / dBm bütçesi
  const Rx = 1070, Ry = 196, Rw = 448, Rh = 548;
  panel(ctx, Rx, Ry, Rw, Rh, { fill: 'rgba(7,13,24,0.78)', stroke: withAlpha(a, 0.2), r: 20, shadow: true });
  text(ctx, 'CANLI GÜÇ BÜTÇESİ · 24 GHz', Rx + 22, Ry + 32, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const stages = [
    ['Osilatör çıkışı', 0, '#7cc4ff'],
    ['PA kazancı', 12, '#fbbf24'],
    ['Filtre kaybı', -1.5, '#f472b6'],
    ['Anten kazancı (EIRP)', 8, '#34d399'],
    ['Kanal + FSPL', -80, '#fb7185'],
    ['LNA kazancı', 14, '#22d3ee'],
    ['IF + ADC', 6, '#a78bfa'],
  ];
  let acc = 20;
  const baseY = Ry + 68;
  stages.forEach(([l, d, col], i) => {
    if (i > 0) acc += d;
    const yy = baseY + i * 56;
    const vis = clamp((u - 0.06 - i * 0.075) / 0.08, 0, 1);
    if (vis <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= vis;
    text(ctx, l, Rx + 22, yy, { size: 12.5, family: 'body', weight: 600, color: 'rgba(226,237,250,0.86)' });
    text(ctx, `${d > 0 ? '+' : ''}${fmt(d, d % 1 ? 1 : 0)} dB`, Rx + Rw - 110, yy, { size: 12, family: 'mono', weight: 600, color: col, align: 'right' });
    text(ctx, `${acc > 0 ? '+' : acc < 0 ? '−' : ''}${fmt(Math.abs(acc), 1)} dBm`, Rx + Rw - 22, yy, { size: 13.5, family: 'mono', weight: 600, color: '#f7fafe', align: 'right' });
    // bar: -100..+45 dBm
    const bx = Rx + 22, bw = Rw - 44, by = yy + 9;
    roundRect(ctx, bx, by, bw, 6, 3); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    const frac = clamp((acc + 100) / 145, 0, 1);
    roundRect(ctx, bx, by, Math.max(3, bw * frac), 6, 3); ctx.fillStyle = withAlpha(col, 0.82); ctx.fill();
    ctx.restore();
  });
  // Alt dBm kutusu
  const by = Ry + 468;
  panel(ctx, Rx + 18, by, Rw - 36, 62, { fill: 'rgba(255,255,255,0.035)', stroke: 'rgba(255,255,255,0.08)', r: 13 });
  text(ctx, '0 dBm = 1 mW', Rx + 34, by + 25, { size: 12.5, family: 'mono', weight: 600, color: '#f7fafe' });
  text(ctx, '30 dBm = 1 W', Rx + 178, by + 25, { size: 12.5, family: 'mono', weight: 600, color: '#f7fafe' });
  text(ctx, '−30 dBm = 1 µW', Rx + 312, by + 25, { size: 12.5, family: 'mono', weight: 600, color: '#f7fafe' });
  text(ctx, 'desibel = güç oranının logaritması · kazançlar toplanır, kayıplar çıkarılır', Rx + 34, by + 47, { size: 10.5, family: 'mono', color: 'rgba(204,222,244,0.55)' });

  // Alt bilgi çipleri (sol)
  const chips = [
    ['ÜRET · YÜKSELT · FİLTRELE · IŞI', a],
    ['TOPLA · YÜKSELT · KARIŞTIR · ÖRNEKLE', b],
    ['DESİBEL: ORTAK DİL', '#fbbf24'],
  ];
  chips.forEach(([s, col], i) => {
    tag(ctx, 88 + i * 272, 690, s, { color: '#07101a', bg: col, size: 10.6, weight: 700, upper: true, ls: 0.6, padX: 11, padY: 6 });
    void i;
  });
  // Akış noktaları (TX ve RX zinciri boyunca)
  if (packetsOn > 0.02) {
    const yT = 267, yR = 559;
    flowDots(ctx, (s) => [lerp(98, 798, s), yT], t, { count: 4, speed: 0.22, size: 3.2, color: a, alpha: 0.85 * packetsOn, tail: 2 });
    flowDots(ctx, (s) => [lerp(798, 98, s), yR], t, { count: 4, speed: 0.2, size: 3.2, color: b, alpha: 0.85 * packetsOn, tail: 2, offset: 0.3 });
  }
}

export function renderCh00(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else scene3(E);
}
