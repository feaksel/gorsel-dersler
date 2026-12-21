// Bölüm 04 — DFT ve FFT: Spektrumun Mikroskobu (5 sahne)
import * as D from '../engine/draw.js';
import { TAU, clamp, lerp, mod, withAlpha } from '../engine/draw.js';
import { spectrum, windowValues, randnGen, fft } from '../engine/dsp.js';
import { COL, panelTitle, gridBox, curve, stemPlot, photo, smooth01 } from '../engine/scene.js';
// (fotoğraf ch04-s5'te kullanılır)

const T = (E, title, lead) => { E.backdrop(); E.header(title, lead); };
const db = (m) => 20 * Math.log10(Math.max(m, 1e-9));

function dbPlot(ctx, x, y, w, h, mags, o = {}) {
  const { minDb = -80, maxDb = 6, color = COL.accent, lw = 2.2, alpha = 1, dash = null, glow = 6, from = 0, to = null, samples = 240 } = o;
  const n = mags.length; const toI = to === null ? n - 1 : to;
  curve(ctx, x, y, w, h, (uu) => {
    const i = Math.round(lerp(from, toI, uu));
    return (clamp(db(mags[i]), minDb, maxDb) - minDb) / (maxDb - minDb);
  }, { color, lw, vMin: 0, vMax: 1, alpha, dash, glow, samples });
}

// ---------------------------------------------------------------------------
// S1 — DFT: Sonlu Kayıttan Spektruma
// ---------------------------------------------------------------------------
const S1_N = 64;
const S1_X = Array.from({ length: S1_N }, (_, n) => 0.62 * Math.cos(TAU * 4 * n / S1_N + 0.3) + 0.36 * Math.cos(TAU * 11 * n / S1_N + 1.2) + 0.22 * Math.cos(TAU * 19 * n / S1_N + 2.1));
const S1_MAG = Array.from(spectrum(S1_X, { window: windowValues('rect', S1_N) })); // 0..32
function scene1(E) {
  const { ctx, t, u } = E;
  T(E, 'DFT: Sonlu Kayıttan Spektruma', 'N örnek → N karmaşık kutu: X[k] = Σ x[n]·e^(−j2πkn/N), kutu genişliği Δf = fs/N.');
  // Sol: zaman kaydı x[n]
  const P = { x: 68, y: 184, w: 720, h: 384 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'SONLU KAYIT · x[n], N = 64 ÖRNEK (fs = 8 kHz → 8 ms)', COL.accent2);
  const gx = P.x + 34, gy = P.y + 60, gw = P.w - 68, gh = 232;
  gridBox(ctx, gx, gy, gw, gh, { nx: 8, ny: 4, zero: 0.5, xLabel: 'n', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: '16' }, { p: 0.5, l: '32' }, { p: 0.75, l: '48' }, { p: 1, l: '64' }], yTicks: [{ p: 0.5, l: '0' }, { p: 0.92, l: '+1' }] });
  const curN = Math.floor(mod(t * 8, S1_N));
  stemPlot(ctx, gx, gy, gw, gh, S1_X, { color: COL.accent2, yMin: -1.15, yMax: 1.15, r: 1.8, lw: 1.0, highlight: curN, highlightColor: COL.amber });
  D.text(ctx, 'x[n] = 0,62·cos(2π·4n/64) + 0,36·cos(2π·11n/64) + 0,22·cos(2π·19n/64)', gx, P.y + P.h - 38, { size: 11.8, family: 'mono', color: 'rgba(210,226,248,0.68)' });
  D.text(ctx, 'Tüm bileşenler 64 örneğe tam sığar → dikdörtgen pencerede bile sızıntı yok.', gx, P.y + P.h - 16, { size: 12, color: 'rgba(214,228,246,0.6)' });
  D.text(ctx, `n = ${curN}`, gx + gw, P.y + 50, { size: 11.5, family: 'mono', weight: 600, color: COL.amber, align: 'right' });

  // Sağ: tek taraflı genlik spektrumu (gerçek DFT)
  const R = { x: 816, y: 184, w: 716, h: 384 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, 'TEK TARAFLI GENLİK |X[k]| · k = 0..32', COL.accent);
  const sx = R.x + 54, sy = R.y + 62, sw = R.w - 88, sh = 236;
  gridBox(ctx, sx, sy, sw, sh, { nx: 16, ny: 4, xLabel: 'kutu k (Δf = 125 Hz)', xTicks: [0, 4, 8, 12, 16, 20, 24, 28, 32].map((k) => ({ p: k / 32, l: String(k) })), yLabel: '|X[k]|', yTicks: [{ p: 1, l: '0,6' }, { p: 0.5, l: '0,3' }, { p: 0, l: '0' }] });
  const maxM = Math.max(...S1_MAG) || 1;
  const bw = sw / S1_MAG.length;
  let pkBins = [];
  for (let k = 1; k < S1_MAG.length - 1; k++) if (S1_MAG[k] > S1_MAG[k - 1] && S1_MAG[k] > S1_MAG[k + 1] && S1_MAG[k] > 0.05) pkBins.push(k);
  const curK = Math.floor(mod(t * 5.2, S1_MAG.length));
  for (let k = 0; k < S1_MAG.length; k++) {
    const hh = (S1_MAG[k] / maxM) * sh * 0.94;
    const hot = k === curK;
    ctx.fillStyle = hot ? '#ffffff' : withAlpha(pkBins.includes(k) ? COL.amber : COL.accent, 0.82);
    ctx.fillRect(sx + k * bw + 1, sy + sh - Math.max(2, hh), Math.max(2, bw - 2), Math.max(2, hh));
  }
  pkBins.forEach((k) => {
    const px = sx + (k + 0.5) * bw;
    D.text(ctx, `k=${k} · ${k * 125} Hz`, px, sy + sh - (S1_MAG[k] / maxM) * sh * 0.94 - 10, { size: 10.8, family: 'mono', weight: 600, color: COL.amber, align: k > 26 ? 'right' : 'center' });
  });
  D.line(ctx, sx + (curK + 0.5) * bw, sy, sx + (curK + 0.5) * bw, sy + sh, { color: withAlpha('#ffffff', 0.45), lw: 1.4 });
  D.text(ctx, `k = ${curK}  →  f_k = ${curK * 125} Hz`, sx, R.y + R.h - 50, { size: 14, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, `|X[${curK}]| = ${S1_MAG[curK].toFixed(4)}  ·  ${db(S1_MAG[curK]).toFixed(1)} dB`, sx, R.y + R.h - 24, { size: 12.5, family: 'mono', weight: 600, color: COL.amber });
  D.text(ctx, 'X[N−k] = X*[k] (eşlenik simetri)', sx + sw, R.y + R.h - 24, { size: 11.5, family: 'mono', color: 'rgba(206,224,246,0.56)', align: 'right' });

  // Alt: DFT denklemi ve kutu eşlemesi
  const B = { x: 68, y: 590, w: 1464, h: 150 };
  panelTitle(ctx, B.x, B.y, B.w, B.h, 'DFT DENKLEMİ & KUTU HARİTASI', COL.accent);
  D.text(ctx, 'X[k] = Σₙ₌₀ᴺ⁻¹ x[n] · e^(−j2πkn/N)', B.x + 34, B.y + 82, { size: 24, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, 'N = 64 · fs = 8 kHz · Δf = fs/N = 125 Hz · T = N/fs = 8 ms', B.x + 34, B.y + 116, { size: 13, family: 'mono', color: 'rgba(210,226,248,0.68)' });
  // kutu şeridi
  const bx = B.x + 720, bwid = B.w - 754, by = B.y + 62;
  for (let k = 0; k < 16; k++) {
    const xx = bx + k * (bwid / 16);
    const freq = k * 125;
    const active = Math.round((curK % 16)) === k;
    ctx.fillStyle = active ? withAlpha(COL.amber, 0.35) : withAlpha(COL.accent, 0.08);
    ctx.fillRect(xx + 1, by, bwid / 16 - 2, 34);
    if (k % 4 === 0) D.text(ctx, `${freq}`, xx + bwid / 32, by + 52, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.58)', align: 'center' });
  }
  D.text(ctx, 'k: 0..31 → 0..3875 Hz', bx + bwid, by + 72, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.5)', align: 'right' });
  void u;
}

// ---------------------------------------------------------------------------
// S2 — FFT: Kelebek Hızı
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, t, u } = E;
  T(E, 'FFT: Kelebek Hızı', 'Cooley–Tukey radix-2: N² işlemden N·log₂N işleme; 1024 örnekte ~200× hızlanma.');
  // Sol: N=8 kelebek diyagramı (3 aşama)
  const P = { x: 68, y: 184, w: 900, h: 396 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'RADIX-2 KELEBEK · N = 8 → log₂8 = 3 AŞAMA, AŞAMA BAŞINA 4 KELEBEK', COL.accent);
  const stages = 3, nodes = 8;
  const x0 = P.x + 80, dx = (P.w - 150) / stages, top = P.y + 92, dy = 30;
  // bit-reversed giriş sırası: [0,4,2,6,1,5,3,7]? Algoritma aşamalar arası klasik sıralama: giriş bit-reversed [0,4,2,6,1,5,3,7], çıkış doğal [0..7]
  const bitrev = [0, 4, 2, 6, 1, 5, 3, 7];
  // aşama çizgileri
  const pos = (st, i) => [x0 + st * dx, top + i * dy];
  // hatlar
  for (let st = 0; st < stages; st++) {
    const span = 1 << st;
    for (let i = 0; i < nodes; i++) {
      const j = i ^ span;
      if (j > i) {
        const [ax, ay] = pos(st, i), [bx2, by2] = pos(st + 1, i);
        const [cx, cy] = pos(st, j), [ex, ey] = pos(st + 1, j);
        D.line(ctx, ax, ay, bx2, by2, { color: 'rgba(124,196,255,0.42)', lw: 1.5 });
        D.line(ctx, cx, cy, ex, ey, { color: 'rgba(124,196,255,0.42)', lw: 1.5 });
        D.line(ctx, ax, ay, ex, ey, { color: 'rgba(255,194,102,0.5)', lw: 1.5 });
        D.line(ctx, cx, cy, bx2, by2, { color: 'rgba(255,194,102,0.5)', lw: 1.5 });
        // kelebek vurgu ve akan nokta
        const activeStage = Math.floor(mod(t * 0.7, stages));
        if (st === activeStage) {
          const s = mod(t * 1.4 + (i + j) * 0.13, 1);
          D.glowDot(ctx, lerp(ax, ex, s), lerp(ay, ey, s), 3, COL.amber, 8, Math.sin(Math.PI * s));
          D.glowDot(ctx, lerp(cx, bx2, s), lerp(cy, by2, s), 3, COL.accent2, 8, Math.sin(Math.PI * s));
        }
      }
    }
  }
  // düğümler
  for (let st = 0; st <= stages; st++) {
    for (let i = 0; i < nodes; i++) {
      const [px, py] = pos(st, i);
      const active = st === Math.floor(mod(t * 0.7, stages)) || st === (Math.floor(mod(t * 0.7, stages)) + 1);
      D.circle(ctx, px, py, active ? 7 : 5.4, { fill: '#08111f', stroke: active ? COL.accent : 'rgba(180,210,245,0.5)', lw: 1.8 });
    }
    // etiketler
    if (st === 0) bitrev.forEach((b, i) => D.text(ctx, `x[${b}]`, x0 - 14, top + i * dy + 4, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.62)', align: 'right' }));
    else if (st === stages) Array.from({ length: 8 }, (_, i) => i).forEach((i) => D.text(ctx, `X[${i}]`, x0 + stages * dx + 14, top + i * dy + 4, { size: 10.5, family: 'mono', weight: 600, color: COL.amber }));
  }
  D.text(ctx, 'bit-reversal', x0, top - 34, { size: 11, family: 'mono', weight: 600, color: COL.accent2, align: 'center' });
  for (let st = 0; st < stages; st++) D.text(ctx, `AŞAMA ${st + 1}`, x0 + (st + 0.5) * dx, top - 34, { size: 11, family: 'mono', weight: 600, color: 'rgba(206,224,246,0.62)', align: 'center' });
  D.text(ctx, 'X[p] ← X[p] + W·X[q]   ·   X[q] ← X[p] − W·X[q]', P.x + 30, P.y + P.h - 22, { size: 13, family: 'mono', weight: 600, color: '#eaf2fd' });

  // Sağ üst: karmaşıklık karşılaştırması (gerçek hesap)
  const R = { x: 996, y: 184, w: 536, h: 396 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, 'İŞLEM SAYISI · N² vs N·log₂N', COL.amber);
  const gx = R.x + 62, gy = R.y + 62, gw = R.w - 96, gh = 210;
  gridBox(ctx, gx, gy, gw, gh, { nx: 4, ny: 4, xLabel: 'log₂ N', xTicks: [{ p: 0, l: '8' }, { p: 0.333, l: '64' }, { p: 0.667, l: '1024' }, { p: 1, l: '8192' }], yLabel: 'log işlem', yTicks: [{ p: 0.95, l: '10⁶' }, { p: 0.62, l: '10⁴' }, { p: 0.3, l: '10²' }] });
  // eksen: N=2^k, log10 işlem; k=3..13
  const kmin = 3, kmax = 13;
  const mapV = (ops) => clamp((Math.log10(ops) - 1) / (6.5 - 1), 0, 1);
  curve(ctx, gx, gy, gw, gh, (uu) => { const k = kmin + uu * (kmax - kmin); return mapV(Math.pow(2, k) * k); }, { color: COL.accent, lw: 2.8, vMin: 0, vMax: 1, glow: 8, samples: 160 });
  curve(ctx, gx, gy, gw, gh, (uu) => { const k = kmin + uu * (kmax - kmin); return mapV(Math.pow(4, k)); }, { color: COL.red, lw: 2.6, vMin: 0, vMax: 1, glow: 6, samples: 160 });
  D.line(ctx, gx, gy + gh * (1 - mapV(1048576)), gx + gw, gy + gh * (1 - mapV(1048576)), { color: 'rgba(255,122,107,0.25)', lw: 1, dash: [3, 4] });
  D.text(ctx, 'DFT: N²', gx + gw - 8, gy + 20, { size: 12, family: 'mono', weight: 600, color: COL.red, align: 'right' });
  D.text(ctx, 'FFT: N·log₂N', gx + gw - 8, gy + 42, { size: 12, family: 'mono', weight: 600, color: COL.accent, align: 'right' });
  // N=1024 vurgusu
  const p1024 = Math.log2(1024);
  const xx1024 = gx + gw * ((p1024 - kmin) / (kmax - kmin));
  D.line(ctx, xx1024, gy, xx1024, gy + gh, { color: withAlpha('#ffffff', 0.28), lw: 1.2 });
  D.circle(ctx, xx1024, gy + gh * (1 - mapV(1048576)), 5, { fill: COL.red });
  D.circle(ctx, xx1024, gy + gh * (1 - mapV(1024 * 10)), 5, { fill: COL.accent });
  D.text(ctx, `N=1024: DFT ${(1024 * 1024).toLocaleString('tr-TR')} · FFT ${(1024 * 10).toLocaleString('tr-TR')}`, R.x + 30, R.y + R.h - 74, { size: 12.5, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, `FFT'de ${(1024 * 10 / 2).toLocaleString('tr-TR')} kelebek · hızlanma ≈ ${(1024 * 1024 / (1024 * 10)).toFixed(0)}×`, R.x + 30, R.y + R.h - 48, { size: 12, family: 'mono', color: COL.amber });
  // alt: aşama animasyon vurgusu
  D.panel(ctx, 68, 600, 1464, 140, { fill: 'rgba(6,12,23,0.72)', stroke: 'rgba(255,255,255,0.08)', r: 16 });
  D.text(ctx, 'NEDEN BU KADAR HIZLI?', 92, 630, { size: 11, family: 'mono', weight: 600, color: COL.accent, ls: 1.1 });
  const st = Math.floor(mod(t * 0.7, 3));
  const stageInfo = [
    ['AŞAMA 1 · 4 kelebek', 'Uzaklık 1: ikili komşular birleşir; W = 1.', COL.accent2],
    ['AŞAMA 2 · 4 kelebek', 'Uzaklık 2: ikili gruplar birleşir; W = e^{−jπ/4} çarpanı.', COL.amber],
    ['AŞAMA 3 · 4 kelebek', 'Uzaklık 4: iki yarı birleşir; tam DFT elde edilir.', COL.accent],
  ];
  stageInfo.forEach(([tt, sub, c], i) => {
    const x = 92 + i * 476;
    const act = i === st;
    D.panel(ctx, x, 644, 448, 76, { fill: act ? withAlpha(c, 0.1) : 'rgba(255,255,255,0.025)', stroke: withAlpha(c, act ? 0.4 : 0.12), r: 12 });
    D.text(ctx, tt, x + 16, 668, { size: 12.5, family: 'mono', weight: 600, color: c });
    D.text(ctx, sub, x + 16, 696, { size: 12.2, color: 'rgba(218,232,249,0.76)' });
  });
  void u;
}

// ---------------------------------------------------------------------------
// S3 — Sızıntı ve Pencereleme
// ---------------------------------------------------------------------------
const S3_N = 64, S3_F = 7.4; // kutu dışı
const S3_X = Array.from({ length: S3_N }, (_, n) => Math.cos(TAU * S3_F * n / S3_N + 0.2));
const S3_WINS = [
  { id: 'rect', name: 'Dikdörtgen', color: COL.red, lob: 2, yan: -13.3 },
  { id: 'hann', name: 'Hann', color: COL.accent, lob: 4, yan: -31.5 },
  { id: 'hamming', name: 'Hamming', color: COL.accent2, lob: 4, yan: -42.8 },
  { id: 'blackman', name: 'Blackman', color: COL.violet, lob: 6, yan: -58.1 },
];
const S3_SPECS = S3_WINS.map((w) => ({ ...w, mag: Array.from(spectrum(S3_X, { window: windowValues(w.id, S3_N) })).slice(0, 24), win: windowValues(w.id, S3_N) }));
function scene3(E) {
  const { ctx, t, u } = E;
  T(E, 'Sızıntı ve Pencereleme', 'Kaydı kesmek dikdörtgen pencereyle çarpmaktır; ton kutuya oturmuyorsa enerji komşu kutulara sızar.');
  // Sol: dB spektrumları üst üste (gerçek FFT)
  const P = { x: 68, y: 184, w: 980, h: 396 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'SPEKTRUM · 7,4 KUTULUK TON, N = 64 → 4 PENCERE (dB)', COL.accent);
  const gx = P.x + 60, gy = P.y + 58, gw = P.w - 100, gh = 250;
  gridBox(ctx, gx, gy, gw, gh, { nx: 12, ny: 4, xLabel: 'kutu k (0..23)', xTicks: [0, 4, 8, 12, 16, 20, 23].map((k) => ({ p: k / 23, l: String(k) })), yLabel: 'dB (tepe = 0)', yTicks: [{ p: 1, l: '0' }, { p: 0.5, l: '−50' }, { p: 0.05, l: '−95' }] });
  const activeWin = Math.floor(mod(t * 0.5, 4));
  S3_SPECS.forEach((s, i) => {
    const act = i === activeWin;
    dbPlot(ctx, gx, gy, gw, gh, s.mag, { minDb: -100, maxDb: 4, color: s.color, lw: act ? 3 : 1.6, alpha: act ? 1 : 0.55, glow: act ? 10 : 0, samples: 260 });
  });
  // tepe işaretçisi k=7.4
  const pkx = gx + gw * (7.4 / 23);
  D.line(ctx, pkx, gy, pkx, gy + gh, { color: withAlpha(COL.amber, 0.6), lw: 1.4, dash: [4, 4] });
  D.text(ctx, 'k = 7,4 (kutu dışı)', pkx, gy - 8, { size: 11.5, family: 'mono', weight: 600, color: COL.amber, align: 'center' });
  // efsane
  let lx = P.x + 60;
  S3_SPECS.forEach((s, i) => {
    D.line(ctx, lx, P.y + P.h - 22, lx + 20, P.y + P.h - 22, { color: s.color, lw: i === activeWin ? 3 : 2 });
    lx += 26 + D.text(ctx, s.name, lx + 24, P.y + P.h - 18, { size: 11.8, family: 'mono', weight: i === activeWin ? 700 : 500, color: i === activeWin ? s.color : 'rgba(212,228,246,0.68)' }) + 22;
  });

  // Sağ: pencere şekilleri + tablo
  const R = { x: 1076, y: 184, w: 456, h: 396 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, 'PENCERELER · ZAMAN ALANI & ÖZELLİKLER', COL.accent2);
  const cells = 4, cw = (R.w - 48 - (cells - 1) * 8) / cells;
  S3_SPECS.forEach((s, i) => {
    const cx = R.x + 24 + i * (cw + 8), cy = R.y + 50;
    D.panel(ctx, cx, cy, cw, 88, { fill: 'rgba(5,10,19,0.7)', stroke: withAlpha(s.color, i === activeWin ? 0.5 : 0.16), r: 10 });
    curve(ctx, cx + 10, cy + 12, cw - 20, 48, (uu) => s.win[Math.round(uu * (S3_N - 1))], { color: s.color, lw: 1.9, vMin: -0.08, vMax: 1.08, samples: 100, glow: i === activeWin ? 5 : 0 });
    D.text(ctx, s.name, cx + cw / 2, cy + 78, { size: 10.2, family: 'mono', weight: 600, color: s.color, align: 'center' });
  });
  // tablo
  const rows = [['Pencere', 'Ana lob', 'Yan lob'], ...S3_SPECS.map((s) => [s.name, `${s.lob} kutu`, `${s.yan.toFixed(1)} dB`])];
  rows.forEach((r, ri) => {
    const yy = R.y + 168 + ri * 38;
    if (ri === 0) {
      D.text(ctx, r[0], R.x + 30, yy, { size: 10.8, family: 'mono', weight: 600, color: COL.accent, ls: 0.6 });
      D.text(ctx, r[1], R.x + 296, yy, { size: 10.8, family: 'mono', weight: 600, color: COL.accent, ls: 0.6, align: 'center' });
      D.text(ctx, r[2], R.x + R.w - 30, yy, { size: 10.8, family: 'mono', weight: 600, color: COL.accent, ls: 0.6, align: 'right' });
    } else {
      const s = S3_SPECS[ri - 1];
      if (ri - 1 === activeWin) D.panel(ctx, R.x + 20, yy - 22, R.w - 40, 34, { fill: withAlpha(s.color, 0.1), stroke: withAlpha(s.color, 0.3), r: 8 });
      D.text(ctx, r[0], R.x + 30, yy, { size: 12.5, family: 'mono', weight: 600, color: s.color });
      D.text(ctx, r[1], R.x + 296, yy, { size: 12.5, family: 'mono', color: '#f4f8fe', align: 'center' });
      D.text(ctx, r[2], R.x + R.w - 30, yy, { size: 12.5, family: 'mono', color: '#f4f8fe', align: 'right' });
    }
  });
  D.text(ctx, 'Pencere kenarları yumuşatır: yan lob ↓, ana lob ↑', R.x + 24, R.y + R.h - 46, { size: 11.8, color: 'rgba(214,228,246,0.66)' });
  D.text(ctx, 'Seçim: sızıntı bastırma ↔ çözünürlük.', R.x + 24, R.y + R.h - 24, { size: 11.8, color: 'rgba(214,228,246,0.66)' });

  // Alt: sızıntının zaman alanı nedeni
  const B = { x: 68, y: 600, w: 1464, h: 140 };
  panelTitle(ctx, B.x, B.y, B.w, B.h, 'NEDEN SIZIYOR? · PERİYODİK UZATMA KENARDA DİKİŞ YARASI BIRAKIR', COL.amber);
  const ax = B.x + 40, ay = B.y + 70, aw = 640, ah = 44;
  curve(ctx, ax, ay, aw, ah, (uu) => { const n = uu * (S3_N * 1.5); return Math.cos(TAU * S3_F * n / S3_N + 0.2); }, { color: COL.amber, lw: 2.1, vMin: -1.2, vMax: 1.2, samples: 240 });
  D.line(ctx, ax + aw / 1.5, ay - 8, ax + aw / 1.5, ay + ah + 6, { color: COL.red, lw: 1.6, dash: [4, 4] });
  D.text(ctx, 'N. örnekten sonra kayıt tekrar başa sarılır (periyodik varsayım)', ax, ay + ah + 32, { size: 11.5, family: 'mono', color: 'rgba(210,226,248,0.62)' });
  D.panel(ctx, B.x + 730, B.y + 44, 706, 78, { fill: withAlpha(COL.amber, 0.07), stroke: withAlpha(COL.amber, 0.25), r: 12 });
  D.text(ctx, 'Çözüm 1: pencere (Hann/Hamming/Blackman) — kenarları sıfıra indir.', B.x + 750, B.y + 72, { size: 12.5, color: 'rgba(222,235,250,0.82)' });
  D.text(ctx, 'Çözüm 2: kayıt periyodunu tambölecek pencere/ölçüm süresi seç.', B.x + 750, B.y + 98, { size: 12.5, color: 'rgba(222,235,250,0.82)' });
  void u;
}

// ---------------------------------------------------------------------------
// S4 — Çözünürlük ve Pencere Seçimi
// ---------------------------------------------------------------------------
const S4_FS = 48000, S4_F1 = 1000, S4_F2 = 1125; // 125 Hz ayrım (Δf=46.875 → ~2.7 kutu)
function S4_sig(n, N) { return Math.cos(TAU * S4_F1 * n / S4_FS + 0.2) + 0.85 * Math.cos(TAU * S4_F2 * n / S4_FS + 1.1); }
function makeSpec(N, pad, winName) {
  const x = Array.from({ length: N }, (_, n) => S4_sig(n, N));
  if (pad > 1) {
    const y = new Array(N * pad).fill(0); for (let i = 0; i < N; i++) y[i] = x[i] * windowValues(winName, N)[i];
    const re = Float64Array.from(y), im = new Float64Array(y.length); fft(re, im);
    const half = y.length >> 1; const mag = new Float64Array(half + 1);
    const wsum = windowValues(winName, N).reduce((a, b) => a + b, 0) || 1;
    for (let k = 0; k <= half; k++) mag[k] = (k === 0 || k === half) ? Math.abs(re[k]) / wsum : 2 * Math.hypot(re[k], im[k]) / wsum;
    return Array.from(mag);
  }
  return Array.from(spectrum(x, { window: windowValues(winName, N) }));
}
const S4_A = makeSpec(1024, 1, 'hann');
const S4_B = makeSpec(1024, 4, 'hann');
const S4_C = makeSpec(4096, 1, 'hann');
function scene4(E) {
  const { ctx, t, u } = E;
  T(E, 'Çözünürlük ve Pencere Seçimi', 'Δf = fs/N = 1/T; sıfır eklemek tepeyi pürüzsüzleştirir ama gerçek çözünürlüğü artırmaz.');
  const panels = [
    { x: 68, y: 184, w: 468, h: 330, title: 'A · N = 1024 HAM KAYIT', sub: 'Δf = 46,9 Hz · T = 21,3 ms', mag: S4_A, N: 1024, ok: false, color: COL.red, note: 'İki ton (1,0 + 1,125 kHz) tek tepe gibi' },
    { x: 566, y: 184, w: 468, h: 330, title: 'B · N = 1024 + 4× ZERO PAD', sub: 'Δf_grid = 11,7 Hz ama T aynı!', mag: S4_B, pad: 4, N: 1024, ok: false, color: COL.amber, note: 'Sadece daha sık örneklenmiş geniş tepe' },
    { x: 1064, y: 184, w: 468, h: 330, title: 'C · N = 4096 GERÇEK KAYIT', sub: 'Δf = 11,7 Hz · T = 85,3 ms', mag: S4_C, N: 4096, ok: true, color: COL.accent, note: 'İki ton belirgin ayrı iki tepe' },
  ];
  panels.forEach((p, pi) => {
    panelTitle(ctx, p.x, p.y, p.w, p.h, p.title, p.color);
    D.text(ctx, p.sub, p.x + 18, p.y + 48, { size: 11.5, family: 'mono', color: 'rgba(206,224,246,0.62)' });
    const gx = p.x + 24, gy = p.y + 66, gw = p.w - 48, gh = 186;
    // frekans ekseni 900..1225 Hz
    const lo = 900, hi = 1225, fmin = 900, fmax = 1250;
    const fgrid = p.mag.length - 1;
    const toNorm = (f) => (clamp(f, fmin, fmax) - fmin) / (fmax - fmin);
    gridBox(ctx, gx, gy, gw, gh, { nx: 4, ny: 3, xLabel: 'frekans (Hz)', xTicks: [{ p: 0, l: '900' }, { p: 0.4, l: '1040' }, { p: 0.8, l: '1180' }, { p: 1, l: '1250' }] });
    // normalize edilmiş lineer eğri (tepe gücüne göre)
    const norm = (m) => { const dbi = db(m); return clamp((dbi + 30) / 30, 0, 1); };
    curve(ctx, gx, gy, gw, gh, (uu) => {
      const f = fmin + uu * (fmax - fmin);
      const k = Math.round(toNorm(f) * fgrid);
      return norm(p.mag[Math.min(fgrid, k)]);
    }, { color: p.color, lw: 2.6, vMin: 0, vMax: 1, glow: 8, samples: 260 });
    // gerçek ton konumları
    [S4_F1, S4_F2].forEach((f, i) => {
      const x = gx + gw * toNorm(f);
      D.line(ctx, x, gy, x, gy + gh, { color: withAlpha('#ffffff', 0.3), lw: 1.2, dash: [3, 4] });
      D.text(ctx, i === 0 ? '1000' : '1125', x, gy + gh + 34, { size: 10.2, family: 'mono', color: 'rgba(220,234,250,0.65)', align: 'left' });
    });
    // durum etiketi
    const yq = p.y + p.h - 54;
    D.panel(ctx, p.x + 18, yq - 6, p.w - 36, 44, { fill: withAlpha(p.ok ? COL.green : p.color, 0.08), stroke: withAlpha(p.ok ? COL.green : p.color, 0.28), r: 10 });
    D.text(ctx, p.ok ? '✓ ÇÖZÜLDÜ' : '✕ AYRILMADI', p.x + 30, yq + 20, { size: 12, family: 'mono', weight: 700, color: p.ok ? COL.green : p.color });
    D.text(ctx, p.note, p.x + 140, yq + 20, { size: 11.2, color: 'rgba(220,234,250,0.8)' });
    void pi;
  });

  // Alt: formül + canlı hesaplayıcı
  const B = { x: 68, y: 534, w: 1464, h: 210 };
  panelTitle(ctx, B.x, B.y, B.w, B.h, 'ÇÖZÜNÜRLÜK DENKLEMİ & SEÇİM REHBERİ', COL.accent);
  D.text(ctx, 'Δf = fs / N = 1 / T', B.x + 34, B.y + 86, { size: 28, family: 'mono', weight: 700, color: '#f4f8fe' });
  D.text(ctx, 'İki tepe ayrımı için: kayıt süresi T > 1 / ayrım (pratikte 2–4× pay)', B.x + 34, B.y + 118, { size: 13, family: 'mono', color: 'rgba(210,226,248,0.68)' });
  D.text(ctx, 'Zero padding: aynı DTFT, daha sık grid — çözünürlük değil, enterpolasyon.', B.x + 34, B.y + 142, { size: 13, family: 'mono', color: withAlpha(COL.amber, 0.88) });
  // sağda tablo
  const rows = [
    ['Pencere', 'Ana lob', 'Kullanım'],
    ['Dikdörtgen', '2 kutu', 'Tam kutuya oturan periyodik sinyaller'],
    ['Hann', '4 kutu', 'Genel spektrum analizi (standart)'],
    ['Hamming', '4 kutu', 'Daha düşük ilk yan lob (−43 dB)'],
    ['Blackman', '6 kutu', 'Zayıf tonları güçlü komşudan ayırma'],
  ];
  rows.forEach((r, ri) => {
    const yy = B.y + 50 + ri * 30;
    D.text(ctx, r[0], B.x + 820, yy, { size: 11.5, family: 'mono', weight: ri === 0 ? 600 : 600, color: ri === 0 ? COL.accent : '#f4f8fe' });
    D.text(ctx, r[1], B.x + 970, yy, { size: 11.5, family: 'mono', color: ri === 0 ? COL.accent : COL.amber });
    D.text(ctx, r[2], B.x + 1080, yy, { size: 11.5, color: ri === 0 ? COL.accent : 'rgba(214,228,246,0.72)' });
  });
  // canlı vurgu
  const ri = 1 + Math.floor(mod(t * 0.5, 4));
  D.panel(ctx, B.x + 808, B.y + 38 + ri * 30, B.w - 840, 28, { fill: withAlpha(COL.accent, 0.07), stroke: withAlpha(COL.accent, 0.22), r: 8 });
  void u;
}

// ---------------------------------------------------------------------------
// S5 — Spektrumları Okumak
// ---------------------------------------------------------------------------
const S5_FS = 8000, S5_N = 1024;
const S5_X = (() => {
  const rnd = randnGen(99);
  const arr = [];
  for (let n = 0; n < S5_N; n++) {
    arr.push(0.62 * Math.cos(TAU * 1000 * n / S5_FS + 0.4) + 0.16 * Math.cos(TAU * 2500 * n / S5_FS + 1.0) + 0.035 * rnd());
  }
  return arr;
})();
const S5_MAG = Array.from(spectrum(S5_X, { window: windowValues('hann', S5_N) }));
const S5_SPECOF = S5_MAG.map((m) => m / Math.max(...S5_MAG)); // 0 dB tepe
const S5_NOISE = (() => {
  const vals = [];
  for (let k = 30; k < S5_MAG.length; k++) if (Math.abs(k - 128) > 6 && Math.abs(k - 320) > 6) vals.push(db(S5_MAG[k] / Math.max(...S5_MAG)));
  return vals.reduce((a, b) => a + b, 0) / vals.length;
})();
function scene5(E) {
  const { ctx, t, u } = E;
  T(E, 'Spektrumları Okumak', 'Desibel, dBFS, gürültü tabanı ve işleme kazancı: spektrumun eksenlerini ve birimlerini doğru okumak.');
  photo(ctx, 'img/history/spectrum-analyzer.webp', 68, 188, 430, 268, { t, badge: 'SPEKTRUM ANALİZÖRÜ', caption: '868,8 MHz spektrum analizörü (G. Alessandroni, CC BY-SA 4.0)', alignY: 0.42 });
  // dB kartı
  const C = { x: 68, y: 470, w: 430, h: 252 };
  panelTitle(ctx, C.x, C.y, C.w, C.h, 'DESİBEL & dBFS', COL.amber);
  D.text(ctx, 'dB = 20 · log₁₀( |X| / |X|ref )', C.x + 24, C.y + 74, { size: 18, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, 'Genlik için 20·log₁₀ · güç için 10·log₁₀', C.x + 24, C.y + 104, { size: 12, family: 'mono', color: 'rgba(210,226,248,0.66)' });
  [['0 dBFS', 'tam ölçek genlik = 1,0'], ['−3,1 dBFS', 'genlik 0,7'], ['−6 dB', 'genlik yarıya iner'], ['−20 dB', 'genlik 0,1’i']].forEach(([a, b], i) => {
    const yy = C.y + 138 + i * 28;
    D.text(ctx, a, C.x + 24, yy, { size: 12.5, family: 'mono', weight: 600, color: i === 1 ? COL.amber : COL.accent2 });
    D.text(ctx, b, C.x + 130, yy, { size: 12, color: 'rgba(214,228,246,0.75)' });
  });

  // Sağ: gerçek FFT spektrumu dB
  const R = { x: 522, y: 188, w: 1010, h: 360 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, 'GERÇEK FFT · fs = 8 kHz, N = 1024, Hann · 1 kHz (0,62) + 2,5 kHz (0,16) + gürültü (σ=0,035)', COL.accent);
  const gx = R.x + 64, gy = R.y + 62, gw = R.w - 104, gh = 218;
  gridBox(ctx, gx, gy, gw, gh, { nx: 16, ny: 4, xLabel: 'frekans (Hz) — 500 Hz/kutu', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: '1k' }, { p: 0.5, l: '2k' }, { p: 0.75, l: '3k' }, { p: 1, l: '4k' }], yLabel: 'dBFS', yTicks: [{ p: 1, l: '0' }, { p: 0.5, l: '−45' }, { p: 0.04, l: '−90' }] });
  dbPlot(ctx, gx, gy, gw, gh, S5_SPECOF, { minDb: -95, maxDb: 0, color: COL.accent, lw: 2.2, glow: 6, samples: 600 });
  // gürültü tabanı ortalaması (dBFS ~ ham genlik referansıyla)
  const nfNorm = clamp((S5_NOISE + 95) / 95, 0, 1);
  D.line(ctx, gx, gy + gh * (1 - nfNorm), gx + gw, gy + gh * (1 - nfNorm), { color: withAlpha(COL.gray, 0.85), lw: 1.4, dash: [6, 5] });
  D.text(ctx, `ort. gürültü tabanı ≈ ${S5_NOISE.toFixed(1)} dB (tepeye göre)`, gx + 12, gy + gh * (1 - nfNorm) - 8, { size: 11.5, family: 'mono', color: COL.gray });
  // tepe etiketleri
  [[1000, '1 kHz · 0,62 → −4,2 dBFS', 8, 'left', 18], [2500, '2,5 kHz · 0,16 → −15,9 dBFS', 8, 'left', 38]].forEach(([f, lab, dx, align, ly]) => {
    const px = gx + gw * (f / 4000);
    D.line(ctx, px, gy, px, gy + gh, { color: withAlpha(COL.amber, 0.5), lw: 1.2, dash: [4, 4] });
    D.text(ctx, lab, px + dx, gy + ly, { size: 11.5, family: 'mono', weight: 600, color: COL.amber, align });
  });
  // canlı tarama
  const swp = mod(t * 0.12, 1);
  D.line(ctx, gx + gw * swp, gy, gx + gw * swp, gy + gh, { color: withAlpha('#ffffff', 0.3), lw: 1.3 });
  D.text(ctx, `${(swp * 4000).toFixed(0)} Hz`, gx + gw * swp, gy + gh - 8, { size: 11, family: 'mono', weight: 600, color: '#fff', align: swp > 0.9 ? 'right' : 'center' });

  // Alt: Parseval ve işleme kazancı (gerçek hesaplar)
  const B = { x: 522, y: 566, w: 1010, h: 156 };
  panelTitle(ctx, B.x, B.y, B.w, B.h, 'PARSEVAL KONTROLÜ & İŞLEME KAZANCI', COL.accent2);
  const timePow = S5_X.reduce((a, b) => a + b * b, 0) / S5_N;
  const Xfull = (() => { const re = Float64Array.from(S5_X), im = new Float64Array(S5_N); fft(re, im); let s = 0; for (let k = 0; k < S5_N; k++) s += re[k] * re[k] + im[k] * im[k]; return s / (S5_N * S5_N); })();
  const pgRaw = db(0.62) - db(1); // 0.62 amplitude vs full scale
  const facts = [
    ['Zaman gücü (1/N)Σx²', `${timePow.toFixed(5)}`],
    ['Frekans gücü (1/N²)Σ|X|²', `${Xfull.toFixed(5)}`],
    ['Δf = fs/N', `${(S5_FS / S5_N).toFixed(2)} Hz`],
    ['İşleme kazancı ~ 10·log₁₀(N/2)', `${(10 * Math.log10(S5_N / 2)).toFixed(1)} dB`],
  ];
  facts.forEach(([k, v], i) => {
    const x = B.x + 26 + (i % 2) * 490, y = B.y + 58 + Math.floor(i / 2) * 42;
    D.text(ctx, k, x, y, { size: 12, family: 'mono', color: 'rgba(206,224,246,0.62)' });
    D.text(ctx, v, x, y + 22, { size: 15, family: 'mono', weight: 600, color: i < 2 ? COL.accent : COL.amber });
  });
  D.text(ctx, `Parseval farkı: ${Math.abs(timePow - Xfull).toExponential(1)} (kayan nokta yuvarlaması)`, B.x + B.w - 24, B.y + B.h - 18, { size: 11, family: 'mono', color: 'rgba(206,224,246,0.5)', align: 'right' });
  // alt sol not
  D.text(ctx, 'Tepe genliği 0,62 → 20·log₁₀(0,62) = −4,2 dBFS', 92, 758, { size: 12, family: 'mono', color: 'rgba(210,226,248,0.7)' });
  void u; void pgRaw; void smooth01;
}

export function renderCh04(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
