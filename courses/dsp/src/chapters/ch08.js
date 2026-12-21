// Bölüm 08 — Çoklu Hız İşleme (4 sahne)
import * as D from '../engine/draw.js';
import { TAU, clamp, lerp, mod, withAlpha } from '../engine/draw.js';
import { spectrum, windowValues, firLowpass, firFilter, randnGen } from '../engine/dsp.js';
import { COL, panelTitle, gridBox, curve, stemPlot, blockFlow, photo, smooth01 } from '../engine/scene.js';

const T = (E, title, lead) => { E.backdrop(); E.header(title, lead); };
const db = (m) => 20 * Math.log10(Math.max(m, 1e-9));

// ---------------------------------------------------------------------------
// S1 — Desimasyon: Hız Düşürme
// ---------------------------------------------------------------------------
const S1_FS = 24000, S1_N = 240, S1_M = 3;
const S1_X = Array.from({ length: S1_N }, (_, n) => 0.7 * Math.sin(TAU * 1000 * n / S1_FS + 0.3) + 0.55 * Math.sin(TAU * 9000 * n / S1_FS + 1.0));
const S1_H = firLowpass(65, 4000 / S1_FS, 'hamming'); // kesim 4 kHz @ 24k
const S1_XF = firFilter(S1_X, S1_H);
const S1_DEC_RAW = S1_X.filter((_, i) => i % S1_M === 0); // 80 örnek @ 8k
const S1_DEC = S1_XF.filter((_, i) => i % S1_M === 0);
const S1_SPEC = (arr, fs, N) => Array.from(spectrum(arr.slice(0, Math.min(arr.length, N)), { window: windowValues('hann', Math.min(arr.length, N)) }));
const S1_S_RAW = S1_SPEC(S1_DEC_RAW, 8000, 80);
const S1_S_OK = S1_SPEC(S1_DEC, 8000, 80);
function scene1(E) {
  const { ctx, t, u } = E;
  T(E, 'Desimasyon: Hız Düşürme', 'M = 3: 24 kHz → 8 kHz. Örnek atmadan önce kesimi π/M olan LPF şart; yoksa 9 kHz → 1 kHz hayaleti doğar.');
  // Sol: foto + bilgi
  photo(ctx, 'img/history/compact-disc.webp', 68, 188, 240, 230, { t, badge: '44,1 kHz · 16 bit', caption: 'CD: dijital sesin kitle zaferi', alignY: 0.5 });
  D.text(ctx, 'M = 3', 68, 470, { size: 34, family: 'mono', weight: 700, color: COL.accent });
  D.text(ctx, '24 kHz → 8 kHz', 68, 502, { size: 17, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, 'Yeni Nyquist: 4 kHz', 68, 532, { size: 12.5, family: 'mono', color: COL.amber });
  D.text(ctx, 'LPF kesimi: 8 kHz / 2M = 4 kHz', 68, 556, { size: 12.5, family: 'mono', color: 'rgba(210,226,248,0.68)' });
  D.text(ctx, 'Filtresiz: 9 kHz → |9k−8k| = 1 kHz', 68, 592, { size: 12.5, family: 'mono', weight: 600, color: COL.red });
  D.text(ctx, 'Filtreli: 9 kHz bastırılır, 1 kHz temiz kalır', 68, 616, { size: 12.5, family: 'mono', weight: 600, color: COL.green });
  // sağ üst: gerçek spektrumlar
  const P = { x: 344, y: 188, w: 1188, h: 300 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'DESİMASYON SONRASI SPEKTRUM (fs = 8 kHz, 80 örnek, Hann) · FİLTRESİZ vs FİLTRELİ', COL.accent);
  const half = (gridX, gridY, gridW, gridH, mags, opts) => {
    gridBox(ctx, gridX, gridY, gridW, gridH, { nx: 8, ny: 4, xLabel: 'frekans (kHz) →', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: '1k' }, { p: 0.5, l: '2k' }, { p: 0.75, l: '3k' }, { p: 1, l: '4k' }], ...opts });
    const N = mags.length; const maxDb = 4, minDb = -90;
    curve(ctx, gridX, gridY, gridW, gridH, (uu) => clamp((db(mags[Math.round(uu * (N - 1))]) - minDb) / (maxDb - minDb), 0, 1), { color: opts.color, lw: 2.3, vMin: 0, vMax: 1, glow: 6, samples: 180, fill: null });
  };
  half(P.x + 62, P.y + 58, 500, 180, S1_S_RAW, { color: COL.red, yLabel: 'dB' });
  half(P.x + 646, P.y + 58, 500, 180, S1_S_OK, { color: COL.accent, yLabel: 'dB' });
  D.text(ctx, 'FİLTRESİZ ↓3', P.x + 86, P.y + 46, { size: 11.5, family: 'mono', weight: 600, color: COL.red });
  D.text(ctx, '1 kHz + sahte 1 kHz üst üste', P.x + 86, P.y + 262, { size: 11.8, family: 'mono', color: 'rgba(255,200,193,0.85)' });
  D.text(ctx, 'LPF (4 kHz) + ↓3', P.x + 670, P.y + 46, { size: 11.5, family: 'mono', weight: 600, color: COL.accent });
  D.text(ctx, 'yalnız gerçek 1 kHz — alias yok', P.x + 670, P.y + 262, { size: 11.8, family: 'mono', color: withAlpha(COL.accent, 0.9) });
  D.text(ctx, '9 kHz girişim', P.x + 646 + 500 * 0.42, P.y + 86, { size: 10.8, family: 'mono', color: withAlpha(COL.red, 0.75) });

  // Alt: spektrum genişlemesi diyagramı + akış
  const B = { x: 68, y: 508, w: 1464, h: 180 };
  panelTitle(ctx, B.x, B.y, B.w, B.h, 'SPEKTRUM GENİŞLEMESİ & ZİNCİR', COL.accent2);
  // solda kopyalar: fs=24k önce dar, fs=8k sonra geniş
  const dx = B.x + 36, dw = 660, dy = B.y + 70, dh = 56;
  const map1 = (fk) => dx + dw * ((fk + 12000) / 24000);
  D.text(ctx, '24 kHz: kopyalar ±24k (çakışma yok)', dx, dy - 10, { size: 10.8, family: 'mono', color: 'rgba(210,226,248,0.62)' });
  D.line(ctx, dx, dy + dh, dx + dw, dy + dh, { color: 'rgba(255,255,255,0.22)', lw: 1.1 });
  [[-9000, COL.accent2], [-1000, COL.accent], [1000, COL.accent], [9000, COL.red]].forEach(([fk, c]) => {
    const px = map1(fk);
    for (let i = 0; i < 5; i++) { const hh = 12 + 8 * Math.abs(Math.sin(t * 2 + i + fk)); D.line(ctx, px, dy + dh, px, dy + dh - hh, { color: c, lw: 2 }); }
  });
  const dy2 = B.y + 130;
  const map2 = (fk) => dx + dw * ((fk + 4000) / 8000);
  D.text(ctx, '8 kHz: kopyalar ±8k; 9 kHz filtresiz 1 kHz’e katlanır', dx, dy2 + dh + 8, { size: 10.8, family: 'mono', color: 'rgba(210,226,248,0.62)' });
  D.line(ctx, dx, dy2 + 44, dx + dw, dy2 + 44, { color: 'rgba(255,255,255,0.22)', lw: 1.1 });
  [[-1000, COL.accent], [1000, COL.accent]].forEach(([fk, c]) => { const px = map2(fk); for (let i = 0; i < 5; i++) { const hh = 12 + 8 * Math.abs(Math.sin(t * 2 + i)); D.line(ctx, px, dy2 + 44, px, dy2 + 44 - hh, { color: c, lw: 2 }); } });
  // sağ akış blokları
  const blocks = [
    { title: 'x[n] @ 24k', sub: '1k + 9k', note: 'giriş', color: COL.accent2 },
    { title: 'LPF π/M', sub: 'kesim 4 kHz', note: 'alias önler', color: COL.amber },
    { title: '↓ M = 3', sub: 'her 3.’yü tut', note: '80 örnek', color: COL.violet },
    { title: 'x_d[n] @ 8k', sub: 'temiz 1 kHz', note: 'polifazla verimli', color: COL.accent },
  ];
  blockFlow(ctx, 764, B.y + 44, 664, 110, blocks, t, { gap: 20, speed: 0.35 });
  void u; void biquadFilter_unused();
}
function biquadFilter_unused() { return null; }

// ---------------------------------------------------------------------------
// S2 — İnterpolasyon: Hız Yükseltme
// ---------------------------------------------------------------------------
const S2_FS = 8000, S2_L = 6, S2_N = 24;
const S2_X = Array.from({ length: S2_N }, (_, n) => 0.7 * Math.sin(TAU * 1000 * n / S2_FS + 0.3) + 0.5 * Math.sin(TAU * 2500 * n / S2_FS + 1.2));
// sıfır ekleme: örneği yerine koy, araya 5 sıfır (değerler ölçeklenmez); filtre kazancı L = 6
const S2_UP_RAW = new Array(S2_N * S2_L).fill(0); S2_X.forEach((v, n) => { S2_UP_RAW[n * S2_L] = v; });
const S2_H = firLowpass(145, 4000 / 48000, 'hamming').map((v) => v * S2_L);
const S2_Y = firFilter(S2_UP_RAW, S2_H);
const S2_SPEC_RAW = Array.from(spectrum(S2_UP_RAW.slice(0, 144), { window: windowValues('hann', 144) }));
const S2_SPEC_OUT = Array.from(spectrum(S2_Y.slice(0, 144), { window: windowValues('hann', 144) }));
function scene2(E) {
  const { ctx, t, u } = E;
  T(E, 'İnterpolasyon: Hız Yükseltme', 'L = 6: 8 kHz → 48 kHz. Araya 5 sıfır koy, kazancı L olan LPF ile görüntüleri sil.');
  // Sol üst: zaman alanı sıfır eklenmiş + filtrelenmiş
  const A = { x: 68, y: 184, w: 860, h: 360 };
  panelTitle(ctx, A.x, A.y, A.w, A.h, 'ZAMAN ALANI · 8 kHz ÖRNEKLER → 48 kHz (siyah: sıfır eklenmiş, turkuaz: LPF çıkışı)', COL.accent);
  const gx = A.x + 36, gy = A.y + 62, gw = A.w - 72, gh = 212;
  gridBox(ctx, gx, gy, gw, gh, { nx: 8, ny: 4, zero: 0.5, xLabel: 'n @ 48 kHz (ilk 144 örnek)', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: '36' }, { p: 0.5, l: '72' }, { p: 0.75, l: '108' }, { p: 1, l: '144' }], yTicks: [{ p: 0.5, l: '0' }, { p: 0.92, l: '+1' }] });
  // sıfır eklenmiş (seyrek saplar; ölçeklenmemiş ham örnekler)
  const upShow = S2_UP_RAW;
  stemPlot(ctx, gx, gy, gw, gh, upShow, { color: withAlpha(COL.gray, 0.65), yMin: -1.2, yMax: 1.2, r: 1.6, lw: 1.0 });
  // filtrelenmiş y (çizgi)
  curve(ctx, gx, gy, gw, gh, (uu) => S2_Y[Math.round(uu * 143)], { color: COL.accent, lw: 2.6, vMin: -1.2, vMax: 1.2, glow: 8, samples: 300 });
  // ilk 24 örneği canlı tara
  const cur = Math.floor(mod(t * 36, 144));
  D.line(ctx, gx + gw * (cur / 143), gy, gx + gw * (cur / 143), gy + gh, { color: withAlpha('#ffffff', 0.3), lw: 1.2 });
  D.glowDot(ctx, gx + gw * (cur / 143), gy + gh * (1 - (clamp(S2_Y[cur], -1.2, 1.2) + 1.2) / 2.4), 4.2, '#ffffff', 12, 0.9);
  D.text(ctx, `L = 6 → ara hız 8 kHz × 6 = 48 kHz · filtre kazancı L = 6 · kesim 4 kHz`, gx, A.y + A.h - 18, { size: 12, family: 'mono', color: 'rgba(210,226,248,0.68)' });

  // Sağ: gerçek spektrumlar (görüntüler vs temiz)
  const B = { x: 956, y: 184, w: 576, h: 360 };
  panelTitle(ctx, B.x, B.y, B.w, B.h, 'SPEKTRUM · SIFIR EKLEME GÖRÜNTÜLERİ (üst) vs LPF SONRASI (alt)', COL.accent2);
  const drawSpec = (y, mags, col, title) => {
    D.text(ctx, title, B.x + 44, y - 4, { size: 10.4, family: 'mono', weight: 600, color: col });
    const px = B.x + 50, py = y + 6, pw = B.w - 86, ph = 92;
    // ızgara + eksen
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
    for (let i = 1; i < 8; i++) { const xx = px + (pw * i) / 8; ctx.beginPath(); ctx.moveTo(xx, py); ctx.lineTo(xx, py + ph); ctx.stroke(); }
    ctx.restore();
    D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.22)', lw: 1.1 });
    curve(ctx, px, py, pw, ph, (uu) => { const m = mags[Math.round(uu * (mags.length - 1))]; return clamp((db(m) + 70) / 74, 0, 1); }, { color: col, lw: 2.2, vMin: 0, vMax: 1, samples: 220 });
    [0, 0.25, 0.5, 0.75, 1].forEach((p, i) => D.text(ctx, ['0', '6k', '12k', '18k', '24k'][i], px + pw * p, py + ph + 14, { size: 9.4, family: 'mono', color: 'rgba(206,224,246,0.55)', align: i === 0 ? 'left' : i === 4 ? 'right' : 'center' }));
  };
  drawSpec(B.y + 76, S2_SPEC_RAW, COL.red, 'sıfır eklenmiş: 1k & 2,5k + görüntüler (2,5→5,5k, 1→7k, 2,5→10,5k…)');
  drawSpec(B.y + 206, S2_SPEC_OUT, COL.accent, 'LPF sonrası: yalnız 1 kHz & 2,5 kHz — görüntüler silindi');
  D.text(ctx, 'Görüntüler eski fs = 8 kHz’in katlarında (8k ± f) belirir.', B.x + 44, B.y + B.h - 12, { size: 10.8, family: 'mono', color: 'rgba(206,224,246,0.58)' });

  // Alt: akış
  const blocks = [
    { title: 'x[n] @ 8k', sub: '1k + 2,5k', note: 'giriş', color: COL.accent2 },
    { title: '↑ L = 6', sub: 'araya 5 sıfır', note: 'spektrum sıkışır', color: COL.violet },
    { title: 'LPF (π/L)', sub: 'kesim 4 kHz', note: 'kazanç = L = 6', color: COL.amber },
    { title: 'y[m] @ 48k', sub: 'pürüzsüz', note: 'görüntüsüz', color: COL.accent },
  ];
  blockFlow(ctx, 68, 576, 1464, 108, blocks, t, { gap: 36, speed: 0.34 });
  D.text(ctx, 'Sıfır eklemek ortalama genliği 1/L’ye indirir; filtre kazancı L olmazsa çıkış L kat zayıf kalır.', 68, 746, { size: 14.5, family: 'display', weight: 500, color: 'rgba(222,235,250,0.78)' });
  void u; void smooth01;
}

// ---------------------------------------------------------------------------
// S3 — Polifaz ve Rasyonel Oranlar
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, t, u } = E;
  T(E, 'Polifaz ve Rasyonel Oranlar', 'L/M = 160/147 ile 44,1 → 48 kHz. Polifaz ayrıştırma çarpım sayısını L veya M kat azaltır.');
  // Sol: M=3 polifaz desimasyon komütatörü
  const P = { x: 68, y: 184, w: 760, h: 384 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'POLİFAZ DESİMASYON · M = 3, H(z) = E₀(z³) + z⁻¹E₁(z³) + z⁻²E₂(z³)', COL.accent);
  const cx = P.x + 130, cy = P.y + 190, R = 64;
  // komütatör
  D.circle(ctx, cx, cy, R, { stroke: withAlpha(COL.accent2, 0.5), lw: 1.6 });
  for (let k = 0; k < 3; k++) {
    const a = -Math.PI / 2 + (k * TAU) / 3;
    const px = cx + Math.cos(a) * R, py = cy + Math.sin(a) * R;
    D.circle(ctx, px, py, 7, { fill: (Math.floor(mod(t * 1.2, 3)) === k) ? COL.amber : '#08111f', stroke: COL.accent2, lw: 2 });
    // dal kutusu
    const bx2 = P.x + 300 + k * 148, by2 = P.y + 112 + k * 66;
    ctx.save(); ctx.strokeStyle = withAlpha(k === Math.floor(mod(t * 1.2, 3)) ? COL.amber : COL.accent2, 0.5); ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(px + 6, py); ctx.lineTo(bx2 - 8, by2 + 22); ctx.stroke(); ctx.restore();
    D.panel(ctx, bx2, by2, 132, 46, { fill: 'rgba(8,16,30,0.9)', stroke: withAlpha(COL.accent, 0.35), r: 10 });
    D.text(ctx, `E${k}(z)`.replace('E0', 'E₀').replace('E1', 'E₁').replace('E2', 'E₂'), bx2 + 14, by2 + 29, { size: 13, fontFamily: 'mono', family: 'mono', weight: 600, color: COL.accent });
    D.text(ctx, `h[${k}+3m]`, bx2 + 120, by2 + 29, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.58)', align: 'right' });
  }
  // dönen kol
  const ca = -Math.PI / 2 + mod(t * 1.2, 1) * TAU;
  D.line(ctx, cx, cy, cx + Math.cos(ca) * (R - 8), cy + Math.sin(ca) * (R - 8), { color: COL.amber, lw: 2.4 });
  D.glowDot(ctx, cx, cy, 4.2, COL.amber, 10, 1);
  D.text(ctx, 'x[n]', cx, cy - R - 18, { size: 12, family: 'mono', weight: 600, color: COL.accent2, align: 'center' });
  D.text(ctx, '↓3 sonrası her dal düşük hızda (8k) çalışır', P.x + 30, P.y + 64, { size: 11.5, family: 'mono', color: 'rgba(210,226,248,0.62)' });
  D.text(ctx, 'Σ → y[m] @ fs/M', P.x + P.w - 30, P.y + P.h - 28, { size: 13, family: 'mono', weight: 600, color: COL.amber, align: 'right' });

  // Sağ: rasyonel oran örnekleri
  const Q = { x: 856, y: 184, w: 676, h: 384 };
  panelTitle(ctx, Q.x, Q.y, Q.w, Q.h, 'RASYONEL ORAN L/M · UYGULAMA ÖRNEKLERİ', COL.accent2);
  const rows = [
    ['Senaryo', 'L', 'M', 'Ara hız', 'Kesim'],
    ['44,1k → 48k', '160', '147', '7,056 MHz', 'π/160'],
    ['48k → 16k', '1', '3', '48 kHz', 'π/3'],
    ['8k → 48k', '6', '1', '48 kHz', 'π/6'],
    ['48k → 44,1k', '147', '160', '7,056 MHz', 'π/160'],
  ];
  rows.forEach((r, ri) => {
    const yy = Q.y + 64 + ri * 46;
    const cols = [Q.x + 28, Q.x + 228, Q.x + 288, Q.x + 380, Q.x + 520];
    if (ri === 0) r.forEach((v, ci) => D.text(ctx, v, cols[ci], yy, { size: 10.8, family: 'mono', weight: 600, color: COL.accent, ls: 0.5 }));
    else {
      if (ri === 1) D.panel(ctx, Q.x + 20, yy - 22, Q.w - 40, 36, { fill: withAlpha(COL.accent, 0.08), stroke: withAlpha(COL.accent, 0.25), r: 8 });
      r.forEach((v, ci) => D.text(ctx, v, cols[ci], yy, { size: 12.5, family: 'mono', weight: ci === 0 ? 600 : 500, color: ci === 0 ? '#f4f8fe' : (ci === 1 || ci === 2 ? COL.amber : 'rgba(218,232,249,0.82)') }));
    }
  });
  D.panel(ctx, Q.x + 24, Q.y + 286, Q.w - 48, 76, { fill: 'rgba(255,194,102,0.06)', stroke: withAlpha(COL.amber, 0.24), r: 11 });
  D.text(ctx, 'Rasyonel dönüşüm: önce ↑L, sonra ↓M', Q.x + 40, Q.y + 314, { size: 12.5, family: 'mono', weight: 600, color: COL.amber });
  D.text(ctx, 'Tek filtre kesimi: π / max(L, M) · kazanç: L', Q.x + 40, Q.y + 340, { size: 12.2, family: 'mono', color: 'rgba(220,234,250,0.84)' });
  // akış
  const blocks = [
    { title: '↑ L', sub: 'sıfır ekle', note: 'L kat', color: COL.violet },
    { title: 'LPF', sub: 'kesim π / max(L,M)', note: 'kazanç L', color: COL.amber },
    { title: '↓ M', sub: 'M’de bir tut', note: 'M kat', color: COL.accent2 },
    { title: 'fs₂ = (L/M)·fs₁', sub: 'tam oran', note: 'ör. 160/147', color: COL.accent },
  ];
  blockFlow(ctx, 68, 592, 1464, 104, blocks, t, { gap: 36, speed: 0.32 });

  // Alt: maliyet karşılaştırması (gerçek formül: N·fs_high vs (N/M)·fs_low)
  const B = { x: 68, y: 716, w: 1464, h: 56 };
  D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(6,12,23,0.72)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
  // örnek: N=192, M=3, fs_in=48k → doğrudan 192×48000 = 9,216M MAC/s; polifaz (192/3=64 dallar) her çıkış 64 MAC @16k = 1,024M + M toplama → ~9× az?
  D.text(ctx, 'Örnek: N=192, M=3, fs_in=48k → doğrudan 192×48k = 9,22 M MAC/s; polifaz 64×16k = 1,02 M MAC/s (≈9× az!)', B.x + 24, B.y + 34, { size: 13, family: 'mono', weight: 600, color: COL.accent });
  void u;
}

// ---------------------------------------------------------------------------
// S4 — Filtre Bankaları ve Uygulamalar
// ---------------------------------------------------------------------------
const S4_FS = 48000, S4_N = 512;
const S4_X = (() => { const rnd = randnGen(55); return Array.from({ length: S4_N }, (_, n) => 0.7 * Math.sin(TAU * 1000 * n / S4_FS + 0.2) + 0.5 * Math.sin(TAU * 5000 * n / S4_FS + 1.1) + 0.45 * Math.sin(TAU * 12000 * n / S4_FS + 2.0) + 0.4 * Math.sin(TAU * 19000 * n / S4_FS + 0.7) + 0.03 * rnd()); })();
const S4_MAG = Array.from(spectrum(S4_X, { window: windowValues('hann', S4_N) }));
function scene4(E) {
  const { ctx, t, u } = E;
  T(E, 'Filtre Bankaları ve Uygulamalar', 'Analiz bankası sinyali alt bantlara böler ve desimasyona sokar; sentez bankası tersini yapar. OFDM de bir FFT filtre bankasıdır.');
  // Sol: analiz/sentez bankası blok diyagramı
  const P = { x: 68, y: 184, w: 1464, h: 270 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'ANALİZ BANKASI → ALT BANTLAR → SENTEZ BANKASI', COL.accent);
  // x[n]
  const inX = P.x + 40, midY = P.y + 148;
  D.tag(ctx, inX, midY, 'x[n]', { color: COL.accent2, bg: withAlpha(COL.accent2, 0.1), border: withAlpha(COL.accent2, 0.35), size: 13 });
  const bandCols = [COL.accent, COL.accent2, COL.amber];
  const labels = ['H₀ · 0–8 kHz', 'H₁ · 8–16 kHz', 'H₂ · 16–24 kHz'];
  for (let b = 0; b < 3; b++) {
    const y = P.y + 74 + b * 60;
    const hx = P.x + 190 + b * 20, h2x = P.x + 610, dxp = P.x + 760, synx = P.x + 900, sx2 = P.x + 1130;
    // dallanma
    ctx.save(); ctx.strokeStyle = withAlpha(bandCols[b], 0.6); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(inX + 50, midY); ctx.lineTo(hx - 10, midY); ctx.lineTo(hx - 10, y); ctx.lineTo(hx, y); ctx.stroke(); ctx.restore();
    // analiz filtresi
    D.panel(ctx, hx, y - 22, 154, 44, { fill: 'rgba(8,16,30,0.9)', stroke: withAlpha(bandCols[b], 0.45), r: 10 });
    D.text(ctx, labels[b], hx + 77, y + 5, { size: 12, family: 'mono', weight: 600, color: bandCols[b], align: 'center' });
    D.arrow(ctx, hx + 158, y, dxp - 8, y, { color: withAlpha(bandCols[b], 0.5), lw: 1.8 });
    // ↓M
    D.panel(ctx, dxp, y - 20, 76, 40, { fill: 'rgba(255,194,102,0.06)', stroke: withAlpha(COL.amber, 0.4), r: 9 });
    D.text(ctx, '↓ M', dxp + 38, y + 5, { size: 13, family: 'mono', weight: 600, color: COL.amber, align: 'center' });
    D.arrow(ctx, dxp + 80, y, synx - 8, y, { color: withAlpha(bandCols[b], 0.5), lw: 1.8 });
    // sentez: ↑L + birleştirme
    D.panel(ctx, synx, y - 20, 76, 40, { fill: 'rgba(167,139,250,0.06)', stroke: withAlpha(COL.violet, 0.4), r: 9 });
    D.text(ctx, '↑ L', synx + 38, y + 5, { size: 13, family: 'mono', weight: 600, color: COL.violet, align: 'center' });
    D.arrow(ctx, synx + 80, y, sx2 - 8, y, { color: withAlpha(bandCols[b], 0.5), lw: 1.8 });
    D.panel(ctx, sx2, y - 20, 132, 40, { fill: 'rgba(8,16,30,0.9)', stroke: withAlpha(bandCols[b], 0.35), r: 9 });
    D.text(ctx, `G${b} birleştir`, sx2 + 66, y + 5, { size: 12, family: 'mono', weight: 600, color: '#f4f8fe', align: 'center' });
    // akan noktalar
    for (let k = 0; k < 2; k++) {
      const s = mod(t * 0.3 + k * 0.5 + b * 0.17, 1);
      D.glowDot(ctx, lerp(hx + 158, dxp, s), y, 2.8, bandCols[b], 8, Math.sin(Math.PI * s));
      const s2 = mod(t * 0.3 + k * 0.5 + b * 0.23, 1);
      D.glowDot(ctx, lerp(synx + 80, sx2, s2), y, 2.8, COL.violet, 8, Math.sin(Math.PI * s2));
    }
  }
  D.arrow(ctx, P.x + 1262, P.y + 134, P.x + 1310, P.y + 134, { color: COL.accent, lw: 2.2 });
  D.panel(ctx, P.x + 1316, P.y + 100, 122, 68, { fill: 'rgba(63,224,197,0.1)', stroke: withAlpha(COL.accent, 0.5), r: 12 });
  D.text(ctx, 'ŷ[n]', P.x + 1377, P.y + 130, { size: 15, family: 'mono', weight: 600, color: COL.accent, align: 'center' });
  D.text(ctx, 'QMF: alias terimleri sentezde birbirini götürür', P.x + 1377, P.y + 152, { size: 9.8, family: 'mono', color: 'rgba(206,224,246,0.6)', align: 'center' });

  // Sağ alt: gerçek spektrum 3 banda bölünmüş + bilgi kartları
  const Q = { x: 68, y: 470, w: 900, h: 254 };
  panelTitle(ctx, Q.x, Q.y, Q.w, Q.h, 'ALT BANT AYRIŞTIRMA · GERÇEK SPEKTRUM (fs = 48 kHz, N = 512)', COL.accent2);
  const gx = Q.x + 54, gy = Q.y + 58, gw = Q.w - 90, gh = 138;
  gridBox(ctx, gx, gy, gw, gh, { nx: 8, ny: 3, xLabel: 'frekans (kHz)', xTicks: [{ p: 0, l: '0' }, { p: 1 / 6, l: '8k' }, { p: 2 / 6, l: '16k' }, { p: 0.5, l: '24k (fs/2)' }, { p: 0.75, l: '36k' }, { p: 1, l: '48k' }] });
  // 3 bant arka plan (0-8k, 8-16k, 16-24k) → x ekseni 0..24k tek taraflı (0..N/2 = 256 kutu = 0..24 kHz)
  const half = S4_MAG.length - 1; // 256
  [[0, 1 / 3, COL.accent], [1 / 3, 2 / 3, COL.accent2], [2 / 3, 1, COL.amber]].forEach(([a, b, c]) => {
    ctx.fillStyle = withAlpha(c, 0.07); ctx.fillRect(gx + gw * a, gy, gw * (b - a), gh);
    D.text(ctx, b <= 1 ? (b === 1 / 3 ? 'H₀ 0–8k' : b === 2 / 3 ? 'H₁ 8–16k' : 'H₂ 16–24k') : '', gx + gw * a + 8, gy + 16, { size: 10.5, family: 'mono', weight: 600, color: c });
  });
  curve(ctx, gx, gy, gw, gh, (uu) => { const m = S4_MAG[Math.round(uu * half)]; return clamp((db(m) + 75) / 80, 0, 1); }, { color: '#f4f8fe', lw: 2.2, vMin: 0, vMax: 1, glow: 6, samples: 260 });
  [[1, '1 kHz'], [5, '5 kHz'], [12, '12 kHz'], [19, '19 kHz']].forEach(([fk, lab]) => {
    const px = gx + gw * (fk / 24);
    D.text(ctx, lab, px, gy + gh - 8, { size: 10.5, family: 'mono', weight: 600, color: COL.amber, align: 'center' });
  });
  const scan = gx + gw * mod(t * 0.12, 1);
  D.line(ctx, scan, gy, scan, gy + gh, { color: withAlpha('#ffffff', 0.25), lw: 1.2 });

  // Sağ alt: uygulama kartları
  const cards = [
    ['OFDM', 'FFT = eş aralıklı DFT filtre bankası; Wi-Fi, LTE, 5G ve DAB bu prensiple çalışır.', COL.accent],
    ['Kanal ayırıcı', 'Geniş bantlı SDR akışını yüzlerce dar kanala polifaz/FFT bankasıyla böler.', COL.accent2],
    ['Ses SRC', '44,1 ↔ 48 kHz dönüşümü yarım bant + polifaz zincirlerle gerçek zamanlı yapılır.', COL.amber],
    ['Dalgacık', 'İki bantlı QMF bankasının özyinelemeli uygulanması görüntü sıkıştırma ve analizde kullanılır.', COL.violet],
  ];
  cards.forEach(([tt, sub, c], i) => {
    const x = 992 + (i % 2) * 276, y = 470 + Math.floor(i / 2) * 132;
    D.panel(ctx, x, y, 264, 116, { fill: withAlpha(c, 0.06), stroke: withAlpha(c, 0.24), r: 14 });
    D.text(ctx, tt, x + 14, y + 30, { size: 14, family: 'display', weight: 600, color: c });
    D.text(ctx, sub, x + 14, y + 54, { size: 11.3, color: 'rgba(218,232,249,0.76)', maxWidth: 236, lh: 1.42, maxLines: 3 });
    for (let k = 0; k < 12; k++) { const hh = 3 + 7 * (0.5 + 0.5 * Math.sin(t * 2.4 + k * 0.7 + i)); D.roundRect(ctx, x + 148 + k * 8, y + 104 - hh, 4.4, hh, 1.5); ctx.fillStyle = withAlpha(c, 0.65); ctx.fill(); }
  });
  void u; void S4_N;
}

export function renderCh08(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
