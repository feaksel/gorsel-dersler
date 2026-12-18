// Bölüm 12 — Donanımda DSP ve Gerçek Zaman (4 sahne)
import * as D from '../engine/draw.js';
import { TAU, clamp, lerp, mod, withAlpha } from '../engine/draw.js';
import { q15, mulberry32 } from '../engine/dsp.js';
import { COL, panelTitle, gridBox, curve, stemPlot, blockFlow, photo, smooth01 } from '../engine/scene.js';

const T = (E, title, lead) => { E.backdrop(); E.header(title, lead); };

// ---------------------------------------------------------------------------
// S1 — Kayan Nokta ve Sabit Nokta
// ---------------------------------------------------------------------------
const S1_N = 48;
const S1_X = Array.from({ length: S1_N }, (_, n) => 0.92 * Math.sin(TAU * 1.5 * n / S1_N + 0.4));
const S1_Q = S1_X.map((v) => q15(v));
function scene1(E) {
  const { ctx, t, u } = E;
  T(E, 'Kayan Nokta ve Sabit Nokta', 'float32: geniş aralık, ~7 basamak; Q1.15: [-1, 1−2⁻¹⁵], adım 3,05×10⁻⁵. Çarpım genişler, akümülatör koruma biti ister.');
  // Sol: Q1.15 kuantizasyon dalgası + hata
  const P = { x: 68, y: 184, w: 900, h: 376 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'Q1.15 KUANTİZASYON · 1 İŞARET + 15 KESİR BİTİ (1/32768)', COL.accent);
  const gx = P.x + 54, gy = P.y + 60, gw = P.w - 92, gh = 176;
  gridBox(ctx, gx, gy, gw, gh, { nx: 8, ny: 4, zero: 0.5, xLabel: 'örnek n (48)', yLabel: 'genlik', yTicks: [{ p: 0.92, l: '+1' }, { p: 0.5, l: '0' }, { p: 0.08, l: '−1' }] });
  curve(ctx, gx, gy, gw, gh, (uu) => S1_X[Math.round(uu * (S1_N - 1))], { color: COL.accent2, lw: 2.2, vMin: -1.1, vMax: 1.1, samples: 280 });
  // Q basamakları (yüksek seviyede yuvarlanmış)
  const nq = 32, qS = Array.from({ length: nq }, (_, k) => q15(0.92 * Math.sin(TAU * 1.5 * (k / (nq - 1)) + 0.4)).val);
  stemPlot(ctx, gx, gy, gw, gh, qS, { color: COL.amber, yMin: -1.1, yMax: 1.1, r: 2.6, lw: 1.5 });
  // hata
  const ey = P.y + 280, eh = 60;
  gridBox(ctx, gx, ey, gw, eh, { nx: 8, ny: 1, zero: 0.5, xLabel: 'hata e[n] = Q(x) − x  (en fazla ±2⁻¹⁶ ≈ ±1,5×10⁻⁵)', xTicks: [] });
  curve(ctx, gx, ey, gw, eh, (uu) => (S1_Q[Math.round(uu * (S1_N - 1))].val - S1_X[Math.round(uu * (S1_N - 1))]) / (1 / 32768), { color: COL.red, lw: 1.8, vMin: -1.2, vMax: 1.2, samples: 140 });
  const cur = Math.floor(mod(t * 14, S1_N));
  D.line(ctx, gx + gw * (cur / (S1_N - 1)), gy, gx + gw * (cur / (S1_N - 1)), gy + gh, { color: withAlpha('#ffffff', 0.28), lw: 1.1 });
  D.glowDot(ctx, gx + gw * (cur / (S1_N - 1)), gy + gh * (1 - (S1_X[cur] + 1.1) / 2.2), 4.2, COL.accent2, 12, 0.95);
  D.text(ctx, `x = ${S1_X[cur].toFixed(6)} → int ${S1_Q[cur].int} → Q = ${S1_Q[cur].val.toFixed(6)} · hata ${((S1_Q[cur].val - S1_X[cur]) * 32768).toFixed(2)} LSB`, gx, P.y + P.h - 14, { size: 12.5, family: 'mono', weight: 600, color: '#f4f8fe' });

  // Sağ: bit alanı + çarpım
  const R = { x: 996, y: 184, w: 536, h: 376 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, 'Q1.15 BİT ALANI & ÇARPMA', COL.accent2);
  // 16 bit hücreleri
  const bx = R.x + 30, by = R.y + 60, cell = 29;
  D.text(ctx, 'bit 15 · işaret', bx, by - 8, { size: 10.5, family: 'mono', color: COL.red });
  D.text(ctx, 'bit 14 … bit 0 · kesir (2⁻¹…2⁻¹⁵)', bx + 16 * cell, by - 8, { size: 10.5, family: 'mono', color: COL.accent, align: 'right' });
  for (let i = 0; i < 16; i++) {
    D.panel(ctx, bx + i * cell, by + 4, cell - 3, 30, { fill: i === 0 ? withAlpha(COL.red, 0.16) : withAlpha(COL.accent, 0.08), stroke: withAlpha(i === 0 ? COL.red : COL.accent, 0.35), r: 5 });
    D.text(ctx, i === 0 ? 'S' : `f${15 - i}`, bx + i * cell + (cell - 3) / 2, by + 24, { size: 8.6, family: 'mono', weight: 600, color: i === 0 ? '#ffb4aa' : 'rgba(190,240,230,0.85)', align: 'center' });
  }
  D.text(ctx, 'aralık: [−1 , +1 − 2⁻¹⁵] = [−1 ; 0,999969]', R.x + 30, R.y + 126, { size: 12.5, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, 'adım (LSB) = 2⁻¹⁵ ≈ 3,052×10⁻⁵', R.x + 30, R.y + 150, { size: 12.5, family: 'mono', color: COL.amber });
  // çarpma diyagramı
  const aQ = q15(0.5).int, bQ = q15(0.2).int;
  D.panel(ctx, R.x + 24, R.y + 174, R.w - 48, 100, { fill: 'rgba(5,10,19,0.7)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
  D.text(ctx, '0,5 × 0,2  (Q1.15 × Q1.15)', R.x + 40, R.y + 202, { size: 11.5, family: 'mono', weight: 600, color: COL.accent2 });
  const prod = aQ * bQ;
  D.text(ctx, `${aQ} × ${bQ} = ${prod}`, R.x + 40, R.y + 228, { size: 14, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, `Q2.30 → >>15 → ${Math.round(prod / 32768)} (Q1.15) ≈ ${(Math.round(prod / 32768) / 32768).toFixed(5)}`, R.x + 40, R.y + 254, { size: 12.2, family: 'mono', weight: 600, color: COL.amber });
  D.text(ctx, 'Çarpım 2× genişler (Q2.30), toplam koruma biti ister (32–48 bit akümülatör).', R.x + 30, R.y + R.h - 62, { size: 11.8, color: 'rgba(214,228,246,0.72)' });
  D.text(ctx, 'float32: ~7 ondalık basamak, çok geniş aralık, daha çok güç/alan.', R.x + 30, R.y + R.h - 36, { size: 11.8, color: 'rgba(214,228,246,0.72)' });
  D.text(ctx, 'doyum (satürasyon) ≠ sarmalama (wrap-around)', R.x + 30, R.y + R.h - 14, { size: 11.8, family: 'mono', weight: 600, color: COL.red });

  // Alt: karşılaştırma kartları
  const cards = [
    ['KAYAN NOKTA', 'float32: 1 işaret + 8 üs + 23 kesir. Dinamik aralık devasa, yuvarlama göreli ~1,2×10⁻⁷.', COL.accent2],
    ['SABİT NOKTA', 'Q1.15: 32768 seviye. Az güç, ucuz MAC; ölçekleme ve taşma denetimi mühendisin işi.', COL.amber],
    ['DOYUM & KORUMA', 'Taşmada en büyük değere kırp; ara toplamlar için 32–48 bit akümülatör kullan.', COL.green],
  ];
  cards.forEach(([tt, sub, c], i) => {
    const x = 68 + i * 492;
    D.panel(ctx, x, 584, 466, 104, { fill: withAlpha(c, 0.06), stroke: withAlpha(c, 0.24), r: 14 });
    D.text(ctx, tt, x + 16, 614, { size: 12, family: 'mono', weight: 700, color: c, ls: 0.7 });
    D.text(ctx, sub, x + 16, 644, { size: 12, color: 'rgba(218,232,249,0.78)', maxWidth: 430, lh: 1.45 });
  });
  void u;
}

// ---------------------------------------------------------------------------
// S2 — DSP Çekirdekleri ve Ölçekleme
// ---------------------------------------------------------------------------
const S2_X = [q15(0.5).int, q15(-0.25).int, q15(0.75).int, q15(0.1).int];
const S2_H = [q15(0.25).int, q15(0.5).int, q15(-0.125).int, q15(0.0625).int];
function scene2(E) {
  const { ctx, t, u } = E;
  T(E, 'DSP Çekirdekleri ve Ölçekleme', 'MAC: 25×18 çarpıcı + 48 bit akümülatör; değiştirilmiş Harvard, sıfır ek yükümlü döngü ve dairesel adresleme.');
  // Sol: MAC veri yolu
  const P = { x: 68, y: 184, w: 820, h: 390 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'MAC VERİ YOLU · TEK ÇEVRİMDE ÇARP-TOPLA (GERÇEK Q1.15 ÇARPIMLARI)', COL.accent);
  // bellek kutuları
  D.panel(ctx, P.x + 30, P.y + 68, 150, 118, { fill: 'rgba(124,196,255,0.06)', stroke: withAlpha(COL.accent2, 0.35), r: 12 });
  D.text(ctx, 'X BELLEK', P.x + 46, P.y + 94, { size: 11.5, family: 'mono', weight: 600, color: COL.accent2 });
  S2_X.forEach((v, i) => D.text(ctx, `x${i} = ${v}`, P.x + 46, P.y + 118 + i * 17, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.78)' }));
  D.panel(ctx, P.x + 30, P.y + 214, 150, 118, { fill: 'rgba(255,194,102,0.05)', stroke: withAlpha(COL.amber, 0.35), r: 12 });
  D.text(ctx, 'H BELLEK', P.x + 46, P.y + 240, { size: 11.5, family: 'mono', weight: 600, color: COL.amber });
  S2_H.forEach((v, i) => D.text(ctx, `h${i} = ${v}`, P.x + 46, P.y + 264 + i * 17, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.78)' }));
  // çarpıcı
  const mx = P.x + 272, my = P.y + 128;
  D.panel(ctx, mx, my, 172, 118, { fill: 'rgba(8,16,30,0.9)', stroke: withAlpha(COL.violet, 0.5), r: 14 });
  D.text(ctx, 'ÇARPICI', mx + 86, my + 30, { size: 11, family: 'mono', weight: 600, color: COL.violet, align: 'center' });
  D.text(ctx, '25 × 18 bit', mx + 86, my + 58, { size: 13, family: 'mono', weight: 600, color: '#f4f8fe', align: 'center' });
  D.text(ctx, 'tek çevrim', mx + 86, my + 84, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.58)', align: 'center' });
  const arrx = P.x + 470, ax = P.x + 540, ay = P.y + 128;
  D.panel(ctx, ax, ay, 194, 118, { fill: 'rgba(63,224,197,0.06)', stroke: withAlpha(COL.accent, 0.45), r: 14 });
  D.text(ctx, 'AKÜMÜLATÖR', ax + 97, ay + 30, { size: 11, family: 'mono', weight: 600, color: COL.accent, align: 'center' });
  D.text(ctx, '48 bit (+ koruma)', ax + 97, ay + 58, { size: 12.5, family: 'mono', weight: 600, color: '#f4f8fe', align: 'center' });
  D.text(ctx, 'ACC ← ACC + P', ax + 97, ay + 84, { size: 10.8, family: 'mono', color: 'rgba(206,224,246,0.62)', align: 'center' });
  // oklar
  D.arrow(ctx, P.x + 184, P.y + 128, mx - 8, P.y + 158, { color: withAlpha(COL.accent2, 0.7), lw: 2 });
  D.arrow(ctx, P.x + 184, P.y + 272, mx - 8, P.y + 222, { color: withAlpha(COL.amber, 0.7), lw: 2 });
  D.arrow(ctx, mx + 176, P.y + 187, ax - 8, P.y + 187, { color: withAlpha(COL.violet, 0.8), lw: 2.4 });
  D.arrow(ctx, ax + 198, P.y + 187, P.x + 772, P.y + 187, { color: COL.accent, lw: 2.4 });
  D.text(ctx, 'y = Σ h·x', P.x + 768, P.y + 166, { size: 12, family: 'mono', weight: 600, color: COL.accent, align: 'right' });
  // canlı hesap: 4 taps MAC döngüsü
  const k = Math.floor(mod(t * 2.6, 4));
  let acc = 0; for (let i = 0; i <= k; i++) acc += S2_X[i] * S2_H[i];
  D.text(ctx, `çevrim ${k + 1}/4: P = x${k}·h${k} = ${S2_X[k]}×${S2_H[k]} = ${S2_X[k] * S2_H[k]}  ·  ACC = ${acc}`, P.x + 30, P.y + 96, { size: 12.5, family: 'mono', weight: 600, color: COL.violet });
  D.text(ctx, `Q2.30 toplam → >>15 → y = ${(acc / 32768).toFixed(4)} (Q15)`, P.x + 30, P.y + P.h - 46, { size: 13, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, 'Döngü sayacı, dallanma ve adresleme donanımda: sıfır ek yükümlü döngü.', P.x + 30, P.y + P.h - 20, { size: 11.5, color: 'rgba(214,228,246,0.64)' });
  // akan veri noktaları
  for (let i = 0; i < 4; i++) {
    const s = mod(t * 0.6 + i / 4, 1);
    D.glowDot(ctx, lerp(mx + 176, ax, s), P.y + 187, 3.4, COL.violet, 10, Math.sin(Math.PI * s));
    const s2 = mod(t * 0.6 + i / 4 + 0.5, 1);
    D.glowDot(ctx, lerp(ax + 198, P.x + 772, s2), P.y + 187, 3.4, COL.accent, 10, Math.sin(Math.PI * s2));
  }

  // Sağ üst: 3 tarihsel foto
  photo(ctx, 'img/history/tms32020.webp', 916, 184, 208, 164, { t, badge: 'TMS32020 · 1985', caption: '2. nesil 16-bit DSP (K. Lanzet)', alignY: 0.45 });
  photo(ctx, 'img/history/dsp32010.webp', 1136, 184, 208, 164, { t, badge: 'DSP32010 · 1983', caption: 'TMS32010 kalıbı (P. Rautakorpi)', alignY: 0.45 });
  photo(ctx, 'img/history/dsp-guitar.webp', 1356, 184, 176, 164, { t, badge: 'TMS320 · efekt', caption: 'Gitar efekt DSP’si', alignY: 0.45 });

  // Sağ alt: kartlar
  const cards = [
    ['TMS32010 (1983)', '16 bit sabit nokta, değiştirilmiş Harvard, tek çevrim MAC; ilk büyük DSP ailesi.', COL.amber],
    ['DSP48 dilimi', '25×18 çarpıcı, 48 bit akümülatör; FPGA’de paralel filtre ve FFT.', COL.violet],
    ['Dairesel adresleme', 'Kayan pencere ve gecikme hattı kopyalanmadan; katsayı/bellek erişimi tek çevrim.', COL.accent2],
    ['DMA & çift tampon', 'Çevirici verisi CPU’ya uğramadan akar; çakışma önlenir.', COL.accent],
  ];
  cards.forEach(([tt, sub, c], i) => {
    const x = 916 + (i % 2) * 314, y = 368 + Math.floor(i / 2) * 108;
    D.panel(ctx, x, y, 298, 96, { fill: withAlpha(c, 0.055), stroke: withAlpha(c, 0.24), r: 13 });
    D.text(ctx, tt, x + 14, y + 28, { size: 12, family: 'mono', weight: 600, color: c });
    D.text(ctx, sub, x + 14, y + 52, { size: 11, color: 'rgba(218,232,249,0.76)', maxWidth: 270, lh: 1.4, maxLines: 3 });
  });

  // Alt: özet şerit
  D.panel(ctx, 916, 592, 616, 96, { fill: 'rgba(6,12,23,0.72)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  D.text(ctx, 'DSP = HIZLI MAC + AYRI KOMUT/VERİ YOLU + ADRESLEME', 940, 624, { size: 11, family: 'mono', weight: 600, color: COL.accent, ls: 0.8 });
  D.text(ctx, 'Saniyede milyarlarca çarp-topla: FIR/IIR, FFT, korelasyon, DDC.', 940, 656, { size: 12.5, color: 'rgba(218,232,249,0.78)' });
  void u;
}

// ---------------------------------------------------------------------------
// S3 — Gerçek Zaman, Gecikme ve Bütçe
// ---------------------------------------------------------------------------
const S3_STAGES = [
  { n: 'ADC', ms: 0.10, c: COL.accent2, note: 'örnekleme + dönüşüm' },
  { n: 'TAMPON (64 örnek)', ms: 1.333, c: COL.amber, note: 'blok dolumu' },
  { n: 'DSP (WCET)', ms: 0.40, c: COL.accent, note: 'filtre + demod' },
  { n: 'DAC', ms: 0.15, c: COL.violet, note: 'çıkış' },
];
const S3_TOTAL = S3_STAGES.reduce((a, b) => a + b.ms, 0);
const S3_SIZES = [16, 32, 64, 128, 256, 512].map((N) => ({ N, buf: (N / 48000) * 1000, total: (N / 48000) * 1000 + 0.65 }));
function scene3(E) {
  const { ctx, t, u } = E;
  T(E, 'Gerçek Zaman, Gecikme ve Bütçe', 'Blok boyu 64 @ 48 kHz = 1,333 ms tampon; toplam gecikme ~1,98 ms. WCET blok süresini aşmamalı.');
  // Sol: gecikme gantt şeridi
  const P = { x: 68, y: 184, w: 940, h: 360 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'GECİKME BÜTÇESİ · 48 kHz, BLOK = 64 ÖRNEK (TOPLAM ≈ 1,98 ms)', COL.accent);
  const gx = P.x + 56, gy = P.y + 70, gw = P.w - 100;
  const scale = gw / 2.2; // 0..2.2 ms
  D.line(ctx, gx, gy + 176, gx + gw, gy + 176, { color: 'rgba(255,255,255,0.25)', lw: 1.2 });
  for (let ms = 0; ms <= 2.2; ms += 0.2) {
    const px = gx + ms * scale;
    D.line(ctx, px, gy + 176, px, gy + 182, { color: 'rgba(255,255,255,0.3)', lw: 1 });
    D.text(ctx, ms.toFixed(1), px, gy + 200, { size: 10.3, family: 'mono', color: 'rgba(206,224,246,0.55)', align: 'center' });
  }
  D.text(ctx, 'zaman (ms)', gx + gw, gy + 222, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.5)', align: 'right' });
  // yığılmış yatay barlar (iki satır: bir blok ve sonraki)
  let cum = 0;
  S3_STAGES.forEach((st, i) => {
    const x0 = gx + cum * scale, ww = Math.max(3, st.ms * scale);
    S3_STAGES.slice(0, i + 1); // no-op
    const yy = gy + 34 + (i % 2) * 42;
    D.panel(ctx, x0, yy, ww, 32, { fill: withAlpha(st.c, 0.18), stroke: withAlpha(st.c, 0.55), r: 7 });
    D.text(ctx, `${st.n} · ${st.ms.toFixed(2)} ms`, x0 + 8, yy + 21, { size: 10.4, family: 'mono', weight: 600, color: st.c });
    D.text(ctx, st.note, x0 + 4, yy - 4, { size: 9.6, family: 'mono', color: 'rgba(206,224,246,0.5)' });
    // bağlantı çizgileri
    cum += st.ms;
    if (i < S3_STAGES.length - 1) {
      D.line(ctx, x0 + ww, yy + 16, gx + cum * scale, gy + 34 + ((i + 1) % 2) * 42 + 16, { color: 'rgba(255,255,255,0.2)', lw: 1.1, dash: [3, 3] });
    }
  });
  // toplam işaretçisi
  const tx = gx + S3_TOTAL * scale;
  D.line(ctx, tx, gy + 24, tx, gy + 152, { color: COL.red, lw: 1.8, dash: [5, 4] });
  D.text(ctx, `toplam ${S3_TOTAL.toFixed(2)} ms`, tx + 8, gy + 150, { size: 12, family: 'mono', weight: 600, color: COL.red });
  // örnek periyodu 20,83 µs (görsel için 0.1 ms'ye dair etiket)
  const sx = gx + 0.1 * scale;
  D.text(ctx, 'örnek periyodu 1/48000 = 20,83 µs (blok içinde 64 örnek)', gx, P.y + P.h - 20, { size: 12, family: 'mono', color: 'rgba(210,226,248,0.68)' });
  const play = gx + mod(t * 0.35, 1) * gw;
  D.line(ctx, play, gy + 4, play, gy + 168, { color: withAlpha('#ffffff', 0.35), lw: 1.3 });
  D.glowDot(ctx, play, gy + 16, 4, '#ffffff', 12, 0.9);

  // Sağ: blok boyu ödünü (gerçek hesap)
  const R = { x: 1036, y: 184, w: 496, h: 360 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, 'BLOK BOYU ↔ GECİKME (sabit 0,65 ms + N/fs)', COL.amber);
  const rx = R.x + 40, ry = R.y + 68, rw = R.w - 76, rh = 200;
  const maxT = 12;
  gridBox(ctx, rx, ry, rw, rh, { nx: 6, ny: 4, xLabel: 'blok N', yLabel: 'gecikme ms', xTicks: S3_SIZES.map((s, i) => ({ p: (i + 0.5) / 6, l: String(s.N) })), yTicks: [{ p: 1, l: String(maxT) }, { p: 0.5, l: '6' }, { p: 0, l: '0' }] });
  S3_SIZES.forEach((s, i) => {
    const x = rx + rw * ((i + 0.5) / 6), hh = clamp(s.total / maxT, 0, 1) * rh;
    const act = Math.floor(mod(t * 1.8, 6)) === i;
    D.roundRect(ctx, x - 24, ry + rh - hh, 48, hh, 6); ctx.fillStyle = withAlpha(act ? COL.amber : COL.accent, act ? 0.85 : 0.45); ctx.fill();
    D.text(ctx, s.total.toFixed(2), x, ry + rh - hh - 8, { size: 10.5, family: 'mono', weight: 600, color: act ? COL.amber : '#f4f8fe', align: 'center' });
  });
  D.text(ctx, 'N=64: 1,98 ms · N=256: 5,98 ms · N=16: 0,98 ms', R.x + 30, R.y + R.h - 40, { size: 11.8, family: 'mono', color: 'rgba(214,228,246,0.72)' });
  D.text(ctx, 'WCET < N/fs olmalı; aksi hâlde örnek kaybı!', R.x + 30, R.y + R.h - 18, { size: 12, family: 'mono', weight: 600, color: COL.red });

  // Alt: kartlar
  const cards = [['Örnek başına', 'En düşük gecikme; kesinti yükü yüksek. 1/fs bütçesi (20,8 µs).', COL.accent2], ['Blok işleme', 'Verimli; N/fs tampon gecikmesi ekler. DMA ile çift tampon.', COL.amber], ['WCET', 'Ortalama değil en kötü çalışma süresi; önbellek ve dallanma payı.', COL.accent], ['Gerçek zamanlılık', 'Süreklilik için çıktı girdiden geri kalmamalı; çift tamponlama şart.', COL.green]];
  cards.forEach(([tt, sub, c], i) => {
    const x = 68 + i * 368.5;
    D.panel(ctx, x, 572, 342, 116, { fill: withAlpha(c, 0.055), stroke: withAlpha(c, 0.24), r: 14 });
    D.text(ctx, tt, x + 16, 602, { size: 13.5, family: 'display', weight: 600, color: c });
    D.text(ctx, sub, x + 16, 630, { size: 11.7, color: 'rgba(218,232,249,0.78)', maxWidth: 312, lh: 1.45 });
    // canlı blok tampon görseli
    for (let k = 0; k < 14; k++) {
      const act = k === Math.floor(mod(t * 9, 14));
      ctx.fillStyle = act ? c : withAlpha(c, 0.22); ctx.fillRect(x + 214 + k * 8, 684, 6, 16);
    }
  });
  void u; void smooth01;
}

// ---------------------------------------------------------------------------
// S4 — Sinyal Zincirinden SDR’ye
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, t, u } = E;
  T(E, 'Sinyal Zincirinden SDR’ye', 'Sensör/anten → analog koşullandırma → ADC → DSP → DAC/bitler: tüm ders tek zincirde birleşir.');
  // Üst: tam zincir
  const blocks = [
    { title: 'SENSÖR / ANTEN', sub: 'fiziksel dünya', note: 'sürekli büyüklük', color: COL.accent2 },
    { title: 'ANALOG + ANTI-ALIAS', sub: 'yükseltme, bant sınırı', note: 'aliasing’i önler', color: COL.amber },
    { title: 'ADC', sub: 'örnekle + kuantize', note: 'fs, B bit', color: COL.violet },
    { title: 'DSP', sub: 'FIR/IIR · FFT · LMS', note: 'DDC + demod', color: COL.accent },
    { title: 'DAC / BİTLER', sub: 'yeniden kurma veya karar', note: 'çıktı biçimi', color: COL.accent2 },
    { title: 'DÜNYA / UYGULAMA', sub: 'ses, veri, kontrol', note: 'geri dönüş', color: COL.green },
  ];
  blockFlow(ctx, 68, 178, 1464, 100, blocks, t, { gap: 20, speed: 0.34 });

  // Orta: dersin 6 kavram kartı
  const cards = [
    ['01 · ÖRNEKLEME', 'fs > 2fm; alias katlanır; anti-alias önce gelir.', COL.accent2, 'ds'],
    ['04–10 · SPEKTRUM', 'DFT/FFT, pencere, sızıntı, Welch, AR: sinyali frekansta oku.', COL.amber, 'spec'],
    ['02–08 · FİLTRELER', 'FIR doğrusal faz, IIR verimli; çoklu hız polifazı.', COL.accent, 'filt'],
    ['09 · ADAPTİF', 'LMS/NLMS: katsayılar veriden öğrenir; eko ve gürültü iptali.', COL.violet, 'lms'],
    ['03–11 · Z & IQ', 'Kutuplar kararlılığı; I/Q karma sinyal ve DDC.', COL.red, 'iq'],
    ['12 · DONANIM', 'Q1.15, MAC, WCET, tampon: matematik gerçek zamanda çalışır.', COL.green, 'hw'],
  ];
  cards.forEach(([tt, sub, c, kind], i) => {
    const x = 68 + (i % 3) * 492, y = 300 + Math.floor(i / 3) * 156;
    D.panel(ctx, x, y, 466, 140, { fill: 'rgba(8,15,28,0.78)', stroke: withAlpha(c, 0.28), r: 16 });
    D.text(ctx, tt, x + 16, y + 28, { size: 11.5, family: 'mono', weight: 700, color: c, ls: 0.6 });
    D.text(ctx, sub, x + 16, y + 54, { size: 12.2, color: 'rgba(218,232,249,0.8)', maxWidth: 430, lh: 1.45 });
    // mini canlı görsel
    const mx = x + 300, my = y + 74, mw = 148, mh = 50;
    if (kind === 'ds') {
      gridBox(ctx, mx, my, mw, mh, { nx: 6, ny: 1, zero: 0.5 });
      curve(ctx, mx, my, mw, mh, (uu) => Math.sin(TAU * 2 * uu + t * 2), { color: c, lw: 1.8, vMin: -1.1, vMax: 1.1, samples: 90 });
      for (let k = 0; k < 9; k++) D.circle(ctx, mx + (mw * k) / 8, my + mh / 2 * (1 - Math.sin(TAU * 2 * (k / 8) + t * 2)), 2.4, { fill: COL.amber });
    } else if (kind === 'spec') {
      for (let k = 0; k < 22; k++) {
        const hh = 6 + 40 * Math.abs(Math.sin(k * 0.37 + 0.5)) * (0.35 + 0.65 * Math.abs(Math.sin(t * 1.4 + k * 0.5)));
        D.roundRect(ctx, mx + k * 6.6, my + mh - hh, 4.4, hh, 1.4); ctx.fillStyle = withAlpha(c, 0.75); ctx.fill();
      }
    } else if (kind === 'filt') {
      gridBox(ctx, mx, my, mw, mh, { nx: 5, ny: 2 });
      curve(ctx, mx, my, mw, mh, (uu) => clamp(1 / (1 + Math.pow(uu * 2.6, 6)), 0, 1), { color: c, lw: 2.2, vMin: 0, vMax: 1, samples: 100 });
    } else if (kind === 'lms') {
      gridBox(ctx, mx, my, mw, mh, { nx: 5, ny: 2, zero: 0.8 });
      curve(ctx, mx, my, mw, mh, (uu) => Math.exp(-uu * 4) * (0.85 + 0.15 * Math.sin(t * 3 + uu * 20)), { color: c, lw: 2.2, vMin: 0, vMax: 1, samples: 100 });
    } else if (kind === 'iq') {
      const ccx = mx + mw / 2, ccy = my + mh / 2 + 10;
      D.circle(ctx, ccx, ccy, 22, { stroke: withAlpha(c, 0.45), lw: 1.3, dash: [3, 4] });
      const a = t * 1.3;
      D.line(ctx, ccx, ccy, ccx + Math.cos(a) * 22, ccy - Math.sin(a) * 22, { color: c, lw: 2 });
      D.circle(ctx, ccx + Math.cos(a) * 22, ccy - Math.sin(a) * 22, 3.2, { fill: COL.amber });
    } else {
      for (let k = 0; k < 8; k++) {
        const act = Math.floor(mod(t * 2.2, 8)) === k;
        D.roundRect(ctx, mx + k * 18, my + 8, 14, 34, 3); ctx.fillStyle = act ? withAlpha(c, 0.8) : withAlpha(c, 0.22); ctx.fill();
      }
    }
  });

  // Alt: kapanış + foto
  const B = { x: 68, y: 636, w: 1464, h: 128 };
  D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(6,12,23,0.72)', stroke: 'rgba(255,255,255,0.08)', r: 16 });
  photo(ctx, 'img/history/usb-sdr.webp', B.x + 14, B.y + 12, 164, 104, { t, badge: 'USB SDR', caption: 'SDR stick', alignY: 0.45 });
  photo(ctx, 'img/history/dsp-chip.webp', B.x + 188, B.y + 12, 164, 104, { t, badge: 'DSP', caption: 'DSP çipi', alignY: 0.45 });
  D.text(ctx, 'Sıfırdan Sinyale — artık sinyali görüyorsunuz.', B.x + 388, B.y + 52, { size: 25, family: 'display', weight: 600, color: '#f4f8fe' });
  D.text(ctx, 'Bir sonraki adım: laboratuvarlarda kendi filtrenizi tasarlayın, kendi spektrumunuzu ölçün, kendi SDR zincirinizi kurun.', B.x + 388, B.y + 84, { size: 13.2, color: 'rgba(218,232,249,0.76)', maxWidth: 1030 });
  D.text(ctx, 'DSP Formül Föyü ve 6 laboratuvar her zaman elinizin altında.', B.x + B.w - 24, B.y + B.h - 18, { size: 11.5, family: 'mono', color: 'rgba(206,224,246,0.52)', align: 'right' });
  void u;
}

export function renderCh12(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
