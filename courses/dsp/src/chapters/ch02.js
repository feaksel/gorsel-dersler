// Bölüm 02 — Ayrık Zaman Sistemleri ve Konvolüsyon (4 sahne)
import * as D from '../engine/draw.js';
import { TAU, clamp, lerp, mod, withAlpha } from '../engine/draw.js';
import { convolve } from '../engine/dsp.js';
import { COL, panelTitle, gridBox, curve, stemPlot, blockFlow, smooth01 } from '../engine/scene.js';

const T = (E, title, lead) => { E.backdrop(); E.header(title, lead); };

// ---------------------------------------------------------------------------
// S1 — Ayrık Zaman Sinyalleri
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, t, u } = E;
  T(E, 'Ayrık Zaman Sinyalleri', 'x[n] yalnızca tam sayı anlarda tanımlıdır; ayrık sinüzoidler 2π periyodiktir, benzersiz frekanslar [0, π] aralığındadır.');
  const P = { x: 68, y: 184, w: 920, h: 376 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'AYRIK SİNÜZOİD · x[n] = 0,85·cos(0,42·n + φ)', COL.accent);
  const gx = P.x + 40, gy = P.y + 58, gw = P.w - 80, gh = 244;
  gridBox(ctx, gx, gy, gw, gh, { nx: 12, ny: 4, zero: 0.5, xLabel: 'örnek indeksi n', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: '5' }, { p: 0.5, l: '10' }, { p: 0.75, l: '15' }, { p: 1, l: '20' }], yTicks: [{ p: 0.5, l: '0' }, { p: 0.92, l: '+1' }, { p: 0.08, l: '−1' }] });
  const w = 0.42, phi = mod(t * 0.45, TAU);
  const vals = Array.from({ length: 22 }, (_, n) => 0.85 * Math.cos(w * n + phi));
  // zarf (cos sürekli eğrisi referans olarak kesikli)
  curve(ctx, gx, gy, gw, gh, (uu) => 0.85 * Math.cos(w * (uu * 21) + phi), { color: withAlpha(COL.accent2, 0.4), lw: 1.6, vMin: -1.1, vMax: 1.1, dash: [3, 5], samples: 220 });
  const cur = Math.floor(mod(t * 3.2, 22));
  stemPlot(ctx, gx, gy, gw, gh, vals, { color: COL.accent, yMin: -1.1, yMax: 1.1, r: 4.4, lw: 1.8, highlight: cur, highlightColor: COL.amber });
  D.text(ctx, 'ω = 0,42 rad/örnek  ·  benzersiz aralık [0, π]', gx, P.y + P.h - 18, { size: 12, family: 'mono', color: 'rgba(210,226,248,0.66)' });
  D.text(ctx, `n = ${String(cur).padStart(2, '0')} → x[n] = ${(0.85 * Math.cos(w * cur + phi)).toFixed(3)}`, gx + gw, P.y + P.h - 18, { size: 12, family: 'mono', weight: 600, color: COL.amber, align: 'right' });

  // Sağ: temel diziler
  const R = { x: 1012, y: 184, w: 520, h: 376 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, 'TEMEL DİZİLER', COL.accent2);
  // δ[n]
  const sx1 = R.x + 26, sy1 = R.y + 54, sw1 = 220, sh1 = 108;
  D.panel(ctx, sx1, sy1, sw1, sh1, { fill: 'rgba(5,10,19,0.68)', stroke: 'rgba(255,255,255,0.08)', r: 10 });
  D.text(ctx, 'birim dürtü δ[n]', sx1 + 12, sy1 + 20, { size: 11.5, family: 'mono', weight: 600, color: COL.amber });
  stemPlot(ctx, sx1 + 14, sy1 + 30, sw1 - 28, sh1 - 44, [0, 0, 1, 0, 0, 0], { color: COL.amber, yMin: -0.15, yMax: 1.15, r: 3.4, lw: 1.6, alpha: 0.95 });
  // u[n]
  const sx2 = R.x + 270, sy2 = R.y + 54;
  D.panel(ctx, sx2, sy2, sw1, sh1, { fill: 'rgba(5,10,19,0.68)', stroke: 'rgba(255,255,255,0.08)', r: 10 });
  D.text(ctx, 'birim basamak u[n]', sx2 + 12, sy2 + 20, { size: 11.5, family: 'mono', weight: 600, color: COL.accent2 });
  stemPlot(ctx, sx2 + 14, sy2 + 30, sw1 - 28, sh1 - 44, [0, 1, 1, 1, 1, 1], { color: COL.accent2, yMin: -0.15, yMax: 1.15, r: 3.4, lw: 1.6 });
  // Ayrıştırma formülü
  D.panel(ctx, R.x + 26, R.y + 180, R.w - 52, 74, { fill: 'rgba(63,224,197,0.06)', stroke: withAlpha(COL.accent, 0.22), r: 12 });
  D.text(ctx, 'x[n] = Σ x[k] · δ[n − k]', R.x + 46, R.y + 214, { size: 21, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, 'Her dizi, kaydırılmış dürtülerin ağırlıklı toplamıdır.', R.x + 46, R.y + 240, { size: 12, color: 'rgba(214,228,246,0.66)' });
  // 2π periyodiklik mini
  const sx3 = R.x + 26, sy3 = R.y + 270, sw3 = R.w - 52, sh3 = 78;
  D.panel(ctx, sx3, sy3, sw3, sh3, { fill: 'rgba(5,10,19,0.68)', stroke: 'rgba(255,255,255,0.08)', r: 10 });
  D.text(ctx, 'ω = 0,25π ve ω = 2,25π aynı diziyi verir', sx3 + 12, sy3 + 19, { size: 11.5, family: 'mono', weight: 600, color: COL.violet });
  const vA = Array.from({ length: 14 }, (_, n) => Math.cos(0.25 * Math.PI * n));
  const vB = Array.from({ length: 14 }, (_, n) => Math.cos(2.25 * Math.PI * n));
  stemPlot(ctx, sx3 + 16, sy3 + 26, sw3 - 32, sh3 - 34, vA, { color: COL.violet, yMin: -1.1, yMax: 1.1, r: 2.6, lw: 1.3 });
  vB.forEach((v, i) => { const px = sx3 + 16 + ((sw3 - 32) * (i + 0.5)) / vB.length; const py = sy3 + 26 + (sh3 - 34) * (1 - (v + 1.1) / 2.2); D.circle(ctx, px, py, 1.8, { fill: withAlpha(COL.amber, 0.9) }); });

  // Alt şerit: enerji / güç ve benzersizlik
  const B = { x: 68, y: 596, w: 1464, h: 134 };
  panelTitle(ctx, B.x, B.y, B.w, B.h, 'AYRIK ZAMANIN ÜÇ ALTIN KURALI', COL.accent);
  [['1', 'İndeks tam sayı', 'n ∈ ℤ; x[n] sadece bu anlarda tanımlı'], ['2', '2π periyodiklik', 'e^{j(ω+2π)n} = e^{jωn} → aynı dizi'], ['3', 'Benzersiz bant', 'ω ∈ [0, π]; π en hızlı salınım (−1)ⁿ']].forEach(([n, tt, sub], i) => {
    const x = B.x + 34 + i * 476;
    D.text(ctx, n.padStart(2, '0'), x, B.y + 76, { size: 26, family: 'display', weight: 600, color: withAlpha(COL.accent, 0.4) });
    D.text(ctx, tt, x + 44, B.y + 64, { size: 16, family: 'display', weight: 600, color: '#f4f8fe' });
    D.text(ctx, sub, x + 44, B.y + 90, { size: 12, family: 'mono', color: 'rgba(214,228,246,0.62)' });
  });
  D.text(ctx, 'Enerji: E = Σ |x[n]|²  ·  Ortalama güç: P = lim (1/N) Σ |x[n]|²', 102, 752, { size: 12.5, family: 'mono', color: 'rgba(206,224,246,0.6)' });
  void u;
}

// ---------------------------------------------------------------------------
// S2 — LTI Sistemler ve Dürtü Yanıtı
// ---------------------------------------------------------------------------
const S2_X = [0, 1.2, 2.2, 1.5, 0.6, 0, 0, 0];
const S2_H = [1, 0.7, 0.42, 0.2, 0.08];
const S2_Y = convolve(S2_X, S2_H);
function scene2(E) {
  const { ctx, t, u } = E;
  T(E, 'LTI Sistemler ve Dürtü Yanıtı', 'Doğrusallık + zamanla değişmezlik: sistemin tek parmak izi h[n], tüm davranışı belirler.');
  // Üst blok diyagramı
  const blocks = [
    { title: 'GİRİŞ x[n]', sub: 'keyfi dizi', note: 'ör. darbe dizisi', color: COL.accent2 },
    { title: 'LTI SİSTEM', sub: 'doğrusal · zamanla değişmez', note: 'yalnızca h[n] ile tanımlı', color: COL.accent },
    { title: 'ÇIKIŞ y[n]', sub: 'y = x ∗ h', note: 'süperpozisyon', color: COL.amber },
  ];
  blockFlow(ctx, 68, 178, 1464, 92, blocks, t, { speed: 0.34, gap: 60 });

  // Sol: dürtü yanıtı
  const P = { x: 68, y: 298, w: 690, h: 366 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'DÜRTÜ YANITI h[n] · SİSTEMİN PARMAK İZİ', COL.accent);
  const hx = P.x + 34, hy = P.y + 62, hw = P.w - 68, hh = 226;
  gridBox(ctx, hx, hy, hw, hh, { nx: 7, ny: 4, zero: 0.88, xLabel: 'n', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: '1' }, { p: 0.5, l: '2' }, { p: 0.75, l: '3' }, { p: 1, l: '4' }], yTicks: [{ p: 1, l: '1' }, { p: 0.45, l: '0,5' }] });
  const cur = Math.floor(mod(t * 1.5, S2_H.length));
  const pyh = (v) => hy + hh * (1 - v / 1.12);
  S2_H.forEach((v, n) => {
    const px = hx + hw * ((n + 0.5) / (S2_H.length + 0.4));
    D.line(ctx, px, pyh(0), px, pyh(v), { color: n === cur ? COL.amber : COL.accent, lw: 2.6 });
    const rr = 5.4 + (n === cur ? 2 : 0);
    D.circle(ctx, px, pyh(v), rr, { fill: n === cur ? COL.amber : '#08111f', stroke: n === cur ? '#fff' : COL.accent, lw: 2 });
    D.text(ctx, `h[${n}]=${v}`, px, pyh(v) - 18, { size: 11.5, family: 'mono', weight: 600, color: n === cur ? COL.amber : 'rgba(214,230,248,0.7)', align: 'center' });
  });
  D.text(ctx, 'h[n] = {1; 0,7; 0,42; 0,2; 0,08} → üstel sönüm, FIR (sonlu destek)', hx, P.y + P.h - 44, { size: 12.5, family: 'mono', color: 'rgba(210,226,248,0.68)' });
  D.text(ctx, 'Sistemin içini açmadan, yalnızca birim dürtüye verdiği yanıtı ölçmek yeterlidir.', hx, P.y + P.h - 20, { size: 12.5, color: 'rgba(214,228,246,0.6)' });

  // Sağ: süperpozisyon (gerçek konvolüsyon çıktısı)
  const R = { x: 786, y: 298, w: 746, h: 366 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, 'SÜPERPOZİSYON · x[n] → y[n] (GERÇEK KONVOLÜSYON)', COL.amber);
  const gx = R.x + 36, gy = R.y + 62, gw = R.w - 72, ghY = 118;
  D.text(ctx, 'GİRİŞ x[n]', gx, gy - 12, { size: 11, family: 'mono', weight: 600, color: COL.accent2 });
  stemPlot(ctx, gx, gy, gw, ghY, S2_X, { color: COL.accent2, yMin: -0.3, yMax: 2.5, r: 3.6, lw: 1.6, highlight: Math.floor(mod(t * 2.2, S2_X.length)), highlightColor: COL.amber });
  D.text(ctx, 'ÇIKIŞ y[n] = Σ x[k] · h[n − k]', gx, gy + 152, { size: 11, family: 'mono', weight: 600, color: COL.amber });
  const yMax = Math.max(...S2_Y) * 1.15;
  stemPlot(ctx, gx, gy + 164, gw, 122, S2_Y, { color: COL.amber, yMin: -0.3, yMax, r: 4.2, lw: 1.8, highlight: Math.floor(mod(t * 2.2, S2_Y.length)), highlightColor: '#ffffff' });
  const nIdx = Math.floor(mod(t * 2.2, S2_Y.length));
  D.text(ctx, `n = ${nIdx}  →  y[${nIdx}] = ${S2_Y[nIdx].toFixed(2)}  ·  uzunluk ${S2_X.length}+${S2_H.length}−1 = ${S2_Y.length}`, gx, R.y + R.h - 18, { size: 12, family: 'mono', weight: 600, color: 'rgba(210,226,248,0.72)' });

  // Alt şerit: iki kural
  const B = { x: 68, y: 684, w: 1464, h: 100 };
  D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(6,12,23,0.7)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  const laws = [
    ['DOĞRUSALLIK', 'T{a·x₁ + b·x₂} = a·T{x₁} + b·T{x₂}', COL.accent],
    ['ZAMANLA DEĞİŞMEZLİK', 'x[n − n₀] → y[n − n₀]', COL.accent2],
  ];
  laws.forEach(([tt, eq, c], i) => {
    const x = B.x + 34 + i * 724;
    D.text(ctx, tt, x, B.y + 38, { size: 11, family: 'mono', weight: 600, color: c, ls: 1.1 });
    D.text(ctx, eq, x, B.y + 72, { size: 20, family: 'mono', weight: 600, color: '#f4f8fe' });
  });
  // akan noktalar
  for (let i = 0; i < 8; i++) {
    const s = mod(t * 0.3 + i / 8, 1);
    D.glowDot(ctx, 780 + Math.sin(s * TAU) * 10, B.y + 52 + Math.sin(s * TAU * 2) * 16, 2.6, COL.accent, 10, 0.6 * Math.sin(Math.PI * s));
  }
  void u; void smooth01;
}

// ---------------------------------------------------------------------------
// S3 — Konvolüsyon
// ---------------------------------------------------------------------------
const S3_X = [1, 2, 3, 1];
const S3_H = [1, 0.5, 0.25];
const S3_Y = convolve(S3_X, S3_H); // [1, 2.5, 4.25, 3.25, 1.25, 0.25]
function scene3(E) {
  const { ctx, t, u } = E;
  T(E, 'Konvolüsyon', 'y[n] = Σ x[k]·h[n−k]: dürtü yanıtını ters çevir, kaydır, çarp ve topla.');
  const nx = S3_X.length, nh = S3_H.length, ny = S3_Y.length;
  const n = Math.floor(mod(t * 0.34, ny));
  const kShift = clamp(n, 0, nx + nh - 2);

  // Sol büyük panel: kayan şablon
  const P = { x: 68, y: 184, w: 980, h: 396 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'KAYAN PENCERE · TERS ÇEVİR → KAYDIR → ÇARP → TOPLA', COL.accent);
  const cols = nx + nh + 2; // 9 sütun
  const gx = P.x + 46, gy = P.y + 62, gw = P.w - 92;
  const colW = gw / cols;
  const y0 = P.y + 330; // sıfır ekseni
  const mapY = (v) => y0 - v * 46;
  // dikey kılavuzlar
  for (let c = 0; c < cols; c++) {
    const x = gx + (c + 0.5) * colW;
    D.line(ctx, x, P.y + 54, x, P.y + 360, { color: 'rgba(255,255,255,0.045)', lw: 1 });
    D.text(ctx, String(c).padStart(2, '0'), x, P.y + 382, { size: 10.5, family: 'mono', color: 'rgba(204,222,246,0.42)', align: 'center' });
  }
  D.line(ctx, gx, y0, gx + gw, y0, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });

  // x[k] sabit (mavi) sütun 0..nx-1
  D.text(ctx, 'x[k]', gx + 4, gy - 6, { size: 11.5, family: 'mono', weight: 600, color: COL.accent2 });
  S3_X.forEach((v, k) => {
    const px = gx + (k + 0.5) * colW;
    D.roundRect(ctx, px - 15, mapY(v), 30, y0 - mapY(v), 5); ctx.fillStyle = withAlpha(COL.accent2, 0.26); ctx.fill();
    ctx.strokeStyle = withAlpha(COL.accent2, 0.75); ctx.lineWidth = 1.5; ctx.stroke();
    D.text(ctx, String(v), px, mapY(v) - 9, { size: 13, family: 'mono', weight: 600, color: COL.accent2, align: 'center' });
  });
  // h[n-k] ters çevrilmiş & kaydırılmış (amber saplar), k=0..nh-1 -> sütun n-k
  D.text(ctx, 'h[n−k]', gx + 4, gy + 12, { size: 11.5, family: 'mono', weight: 600, color: COL.amber });
  const prod = [];
  for (let k = 0; k < nx; k++) {
    const hk = (n - k >= 0 && n - k < nh) ? S3_H[n - k] : 0;
    const col = n - k;
    if (col >= 0 && col < cols - 1) {
      const px = gx + (col + 0.5) * colW;
      if (hk > 0 || true) {
        D.line(ctx, px, y0, px, mapY(hk), { color: COL.amber, lw: 2.4 });
        D.circle(ctx, px, mapY(hk), 5, { fill: hk > 0 ? COL.amber : '#08111f', stroke: COL.amber, lw: 1.8, alpha: hk > 0 ? 1 : 0.35 });
      }
      const pv = S3_X[k] * hk;
      prod.push({ col, k, pv, hk });
    }
  }
  // çarpım değerleri (mor) küçük etiketler
  prod.forEach((pr) => {
    if (pr.pv === 0) return;
    const px = gx + (pr.col + 0.32) * colW;
    D.text(ctx, `${S3_X[pr.k]}×${pr.hk}`, px, y0 + 16, { size: 10.5, family: 'mono', color: COL.violet, align: 'center' });
  });
  // toplam vurgusu
  const sum = S3_Y[n];
  // kayan pencere çerçevesi n üzerinde (h[n-k] aktif sütunları)
  const lo = Math.max(0, n - nh + 1), hi = Math.min(nx - 1, n);
  if (hi >= lo) {
    const bx = gx + lo * colW + 4, bw = (hi - lo + 1) * colW - 8;
    D.roundRect(ctx, bx, P.y + 82, bw, 248, 12); ctx.strokeStyle = withAlpha(COL.amber, 0.6); ctx.lineWidth = 1.6; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.setLineDash([]);
  }
  // efsane
  let lx = P.x + 46;
  [['giriş x[k]', COL.accent2, 'box'], ['ters-kaydırılmış h[n−k]', COL.amber, 'stem'], ['çarpımlar x[k]·h[n−k]', COL.violet, 'text']].forEach(([lab, c, kind]) => {
    if (kind === 'box') { ctx.fillStyle = withAlpha(c, 0.3); ctx.fillRect(lx, P.y + 366, 14, 10); ctx.strokeStyle = c; ctx.strokeRect(lx, P.y + 366, 14, 10); }
    else if (kind === 'stem') { D.line(ctx, lx + 7, P.y + 362, lx + 7, P.y + 376, { color: c, lw: 2 }); D.circle(ctx, lx + 7, P.y + 362, 3, { fill: c }); }
    else D.text(ctx, '×', lx + 3, P.y + 374, { size: 13, family: 'mono', weight: 700, color: c });
    lx += 26 + D.text(ctx, lab, lx + 24, P.y + 374, { size: 11.5, family: 'mono', color: 'rgba(212,228,246,0.68)' }) + 22;
  });
  // sağ üstte büyük anlık hesap
  D.tag(ctx, P.x + P.w - 24, P.y + P.h - 24, `n = ${n}`, { color: COL.amber, bg: 'rgba(255,194,102,0.1)', border: withAlpha(COL.amber, 0.35), size: 13, align: 'right', upper: false });

  // Sağ: çıkış dizisi
  const R = { x: 1076, y: 184, w: 456, h: 396 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, 'ÇIKIŞ DİZİSİ y[n]', COL.accent);
  const yx = R.x + 34, yy = R.y + 64, yw = R.w - 68, yh = 190;
  gridBox(ctx, yx, yy, yw, yh, { nx: ny, ny: 4, xLabel: 'n', xTicks: S3_Y.map((_, i) => ({ p: (i + 0.5) / ny, l: String(i) })), yTicks: [{ p: 1, l: '5' }, { p: 0.5, l: '2,5' }] });
  const ymap = (v) => yy + yh * (1 - v / 5.2);
  S3_Y.forEach((v, i) => {
    const px = yx + yw * ((i + 0.5) / ny);
    const hot = i === n;
    D.line(ctx, px, ymap(0), px, ymap(v), { color: hot ? COL.amber : COL.accent, lw: hot ? 3 : 2 });
    D.circle(ctx, px, ymap(v), hot ? 6 : 4.2, { fill: hot ? COL.amber : '#08111f', stroke: hot ? '#fff' : COL.accent, lw: 2 });
    D.text(ctx, v.toFixed(2).replace('.', ','), px, ymap(v) - 15, { size: 11, family: 'mono', weight: 600, color: hot ? COL.amber : 'rgba(214,230,248,0.72)', align: 'center' });
  });
  // anlık toplam formülü
  D.panel(ctx, R.x + 24, R.y + 274, R.w - 48, 98, { fill: 'rgba(63,224,197,0.06)', stroke: withAlpha(COL.accent, 0.22), r: 12 });
  D.text(ctx, `y[${n}] = Σ x[k]·h[${n}−k]`, R.x + 40, R.y + 304, { size: 16, family: 'mono', weight: 600, color: '#f4f8fe' });
  const terms = [];
  for (let k = 0; k < nx; k++) { const hk = (n - k >= 0 && n - k < nh) ? S3_H[n - k] : 0; if (hk > 0) terms.push(`${S3_X[k]}·${hk}`); }
  D.text(ctx, `${terms.join(' + ') || '0'} = ${sum}`, R.x + 40, R.y + 336, { size: 16, family: 'mono', weight: 600, color: COL.amber });
  D.text(ctx, `uzunluk: ${nx} + ${nh} − 1 = ${ny}  ·  değişme özelliği: x∗h = h∗x`, R.x + 40, R.y + 360, { size: 11, family: 'mono', color: 'rgba(206,224,246,0.56)' });

  // Alt: adım adım tablo
  const B = { x: 68, y: 600, w: 1464, h: 140 };
  panelTitle(ctx, B.x, B.y, B.w, B.h, 'ADIM ADIM · n = ' + n, COL.accent2);
  for (let k = 0; k < nx; k++) {
    const x = B.x + 34 + k * 236;
    const hk = (n - k >= 0 && n - k < nh) ? S3_H[n - k] : 0;
    D.panel(ctx, x, B.y + 46, 212, 72, { fill: hk > 0 ? 'rgba(255,194,102,0.07)' : 'rgba(255,255,255,0.025)', stroke: hk > 0 ? withAlpha(COL.amber, 0.3) : 'rgba(255,255,255,0.07)', r: 11 });
    D.text(ctx, `k=${k}`, x + 14, B.y + 72, { size: 12, family: 'mono', weight: 600, color: COL.accent2 });
    D.text(ctx, `x[${k}]=${S3_X[k]} · h[${n - k}]=${hk}`, x + 14, B.y + 98, { size: 13, family: 'mono', color: hk > 0 ? '#f4f8fe' : 'rgba(206,224,246,0.5)' });
    D.text(ctx, hk > 0 ? `= ${S3_X[k] * hk}` : '0', x + 196, B.y + 72, { size: 14, family: 'mono', weight: 600, color: hk > 0 ? COL.amber : 'rgba(206,224,246,0.4)', align: 'right' });
  }
  D.text(ctx, `TOPLAM y[${n}] = ${sum}`, B.x + B.w - 34, B.y + 96, { size: 17, family: 'mono', weight: 700, color: COL.amber, align: 'right' });
  void u; void kShift;
}

// ---------------------------------------------------------------------------
// S4 — Nedensellik, Kararlılık ve Yapılar
// ---------------------------------------------------------------------------
const S4_CASES = [
  { name: 'KARARLI', sub: 'h[n] = 0,7ⁿ u[n]', color: COL.green, fn: (n) => Math.pow(0.7, n), sum: 1 / (1 - 0.7), note: 'Σ|h| = 3,33 < ∞' },
  { name: 'MARJİNAL', sub: 'h[n] = u[n]', color: COL.amber, fn: () => 1, sum: Infinity, note: 'Σ|h| → ∞ (sınırda)' },
  { name: 'KARARSIZ', sub: 'h[n] = 1,2ⁿ u[n]', color: COL.red, fn: (n) => Math.pow(1.2, n), sum: Infinity, note: 'Σ|h| → ∞ (ıraksar)' },
];
function scene4(E) {
  const { ctx, t, u } = E;
  T(E, 'Nedensellik, Kararlılık ve Yapılar', 'h[n] = 0 (n < 0) nedensellik; Σ|h[n]| < ∞ BIBO kararlılığı. FIR sonlu, IIR geri beslemeli.');
  // Sol: üç durum mini grafikleri
  S4_CASES.forEach((cs, i) => {
    const x = 68 + i * 312;
    const P = { x, y: 184, w: 296, h: 300 };
    panelTitle(ctx, P.x, P.y, P.w, P.h, cs.name, cs.color);
    const gx = P.x + 26, gy = P.y + 54, gw = P.w - 52, gh = 144;
    gridBox(ctx, gx, gy, gw, gh, { nx: 6, ny: 2, zero: 0.95 });
    const hmax = 3.6;
    const active = Math.floor(mod(t * 1.1, 10)) + 1;
    for (let n = 0; n < 10; n++) {
      const v = Math.min(hmax, cs.fn(n));
      const px = gx + gw * ((n + 0.5) / 10), py = gy + gh * (1 - v / hmax);
      const dim = n > active ? 0.25 : 1;
      D.line(ctx, px, gy + gh * 0.96, px, py, { color: withAlpha(cs.color, 0.8 * dim), lw: 2 });
      D.circle(ctx, px, py, n === active ? 5 : 3.4, { fill: n === active ? cs.color : '#08111f', stroke: cs.color, lw: 1.6, alpha: dim });
    }
    D.text(ctx, cs.sub, gx, P.y + 232, { size: 14.5, family: 'mono', weight: 600, color: '#f4f8fe' });
    D.text(ctx, cs.note, gx, P.y + 260, { size: 11.8, family: 'mono', color: withAlpha(cs.color, 0.9) });
    // canlı kısmi toplam (kararlı için gerçek, diğerleri büyüme)
    if (isFinite(cs.sum)) {
      let part = 0; for (let n = 0; n <= active; n++) part += Math.abs(cs.fn(n));
      D.text(ctx, `kısmi toplam (n=${active}): ${part.toFixed(3)} → ${cs.sum.toFixed(2)}`, gx, P.y + 282, { size: 10.8, family: 'mono', color: 'rgba(210,226,248,0.6)' });
    } else {
      D.text(ctx, `n=${active}: terim büyüklüğü ${cs.fn(active).toFixed(2)} → sınır yok`, gx, P.y + 282, { size: 10.8, family: 'mono', color: 'rgba(210,226,248,0.6)' });
    }
  });

  // Sağ: IIR fark denklemi blok diyagramı (geri beslemeli)
  const R = { x: 1010, y: 184, w: 522, h: 300 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, 'GERİ BESLEMELİ YAPI · IIR ÖRNEĞİ', COL.violet);
  D.text(ctx, 'y[n] = 0,4·x[n] + 0,5·y[n−1]', R.x + 24, R.y + 56, { size: 16, family: 'mono', weight: 600, color: '#f4f8fe' });
  // basit blok diyagram: x -> (+ ) -> y; y -> z^-1 -> 0.5 -> (+)
  const cx = R.x + 160, cy = R.y + 140;
  D.circle(ctx, cx, cy, 20, { fill: 'rgba(8,16,30,0.9)', stroke: withAlpha(COL.accent, 0.6), lw: 1.8 });
  D.text(ctx, '+', cx, cy + 7, { size: 20, family: 'mono', weight: 700, color: '#f4f8fe', align: 'center' });
  D.text(ctx, 'x[n]', R.x + 28, cy - 12, { size: 12.5, family: 'mono', color: COL.accent2 });
  D.arrow(ctx, R.x + 62, cy, cx - 22, cy, { color: COL.accent2, lw: 2 });
  D.text(ctx, '0,4', R.x + 100, cy - 12, { size: 11.5, family: 'mono', color: COL.accent2 });
  D.arrow(ctx, cx + 22, cy, R.x + 330, cy, { color: COL.amber, lw: 2 });
  D.text(ctx, 'y[n]', R.x + 338, cy - 12, { size: 12.5, family: 'mono', color: COL.amber });
  // geri besleme: y'den aşağı, z^-1, 0.5, yukarı
  D.panel(ctx, R.x + 200, cy + 92, 112, 46, { fill: 'rgba(8,16,30,0.9)', stroke: withAlpha(COL.violet, 0.5), r: 10 });
  D.text(ctx, 'z⁻¹', R.x + 256, cy + 122, { size: 17, family: 'mono', weight: 600, color: COL.violet, align: 'center' });
  D.text(ctx, '0,5', R.x + 102, cy + 120, { size: 12.5, family: 'mono', weight: 600, color: COL.violet, align: 'center' });
  ctx.save(); ctx.strokeStyle = withAlpha(COL.violet, 0.7); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(R.x + 360, cy); ctx.lineTo(R.x + 420, cy); ctx.lineTo(R.x + 420, cy + 115); ctx.lineTo(R.x + 320, cy + 115); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(R.x + 200, cy + 115); ctx.lineTo(R.x + 120, cy + 115); ctx.lineTo(R.x + 120, cy + 42); ctx.stroke(); ctx.restore();
  D.arrow(ctx, R.x + 120, cy + 66, R.x + 120, cy + 20, { color: COL.violet, lw: 2 });
  D.circle(ctx, R.x + 360, cy, 4, { fill: COL.amber });
  // akan noktalar geri besleme üzerinde
  const s = mod(t * 0.35, 1);
  const pth = s < 0.33 ? [lerp(R.x + 360, R.x + 420, s / 0.33), cy] : s < 0.66 ? [R.x + 420, lerp(cy, cy + 115, (s - 0.33) / 0.33)] : [lerp(R.x + 420, R.x + 120, (s - 0.66) / 0.34), cy + 115];
  D.glowDot(ctx, pth[0], pth[1], 3.6, COL.violet, 12, 0.95);
  D.text(ctx, 'Geri besleme: kutup 0,5 → h[n] = 0,4·0,5ⁿ u[n], ', R.x + 24, R.y + R.h - 48, { size: 11.5, family: 'mono', color: 'rgba(210,226,248,0.66)' });
  D.text(ctx, 'her zaman kararlı ve nedensel (|0,5| < 1).', R.x + 24, R.y + R.h - 26, { size: 11.5, family: 'mono', color: 'rgba(210,226,248,0.66)' });

  // Alt karşılaştırma
  const B = { x: 68, y: 508, w: 1464, h: 232 };
  panelTitle(ctx, B.x, B.y, B.w, B.h, 'FIR & IIR KARŞILAŞTIRMASI · YAPI SEÇİMİ', COL.accent);
  const head = ['', 'FIR (sonlu dürtü)', 'IIR (geri beslemeli)'];
  const rows = [
    ['Dürtü yanıtı', 'Sonlu: N katsayı', 'Sonsuz: aⁿ u[n] gibi'],
    ['Kararlılık', 'Her zaman kararlı (kutuplar z=0)', 'Kutuplar |z|<1 olmalı'],
    ['Faz', 'Simetrikse doğrusal faz', 'Genellikle doğrusal değil'],
    ['Maliyet', 'Aynı keskinlik için daha çok çarpım', 'Az katsayı, az gecikme'],
  ];
  rows.forEach((r, ri) => {
    const yy = B.y + 52 + ri * 40;
    D.text(ctx, r[0], B.x + 34, yy + 18, { size: 12, family: 'mono', weight: 600, color: COL.amber });
    D.text(ctx, r[1], B.x + 320, yy + 18, { size: 13, family: 'body', color: 'rgba(222,234,249,0.82)' });
    D.text(ctx, r[2], B.x + 880, yy + 18, { size: 13, family: 'body', color: 'rgba(222,234,249,0.82)' });
    D.line(ctx, B.x + 28, yy + 30, B.x + B.w - 28, yy + 30, { color: 'rgba(255,255,255,0.05)', lw: 1 });
  });
  ['', 'FIR (sonlu dürtü)', 'IIR (geri beslemeli)'].forEach((h, i) => { if (i) D.text(ctx, h, B.x + (i === 1 ? 320 : 880), B.y + 46, { size: 11, family: 'mono', weight: 600, color: withAlpha(COL.accent, 0.9), ls: 0.8 }); });
  // hareketli vurgu satırı
  const ri = Math.floor(mod(t * 0.5, rows.length));
  D.panel(ctx, B.x + 20, B.y + 46 + ri * 40, B.w - 40, 36, { fill: withAlpha(COL.accent, 0.07), stroke: withAlpha(COL.accent, 0.25), r: 10 });
  void u; void head;
}

export function renderCh02(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
