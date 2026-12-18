// Bölüm 00 — Sinyal Nedir? Sürekli ve Ayrık Dünya (3 sahne)
import * as D from '../engine/draw.js';
import { TAU, clamp, lerp, mod, withAlpha } from '../engine/draw.js';
import { spectrum, windowValues, randnGen, q15 } from '../engine/dsp.js';
import { COL, panelTitle, gridBox, curve, stemPlot, spectrumPlot, blockFlow, miniScope, photo, smooth01 } from '../engine/scene.js';

const T = (E, title, lead) => { E.backdrop(); E.header(title, lead); };

// ---------------------------------------------------------------------------
// S1 — Sinyalin Dili
// ---------------------------------------------------------------------------
const S1_N = 96;
const S1_SPEC = (() => {
  const x = Array.from({ length: S1_N }, (_, n) => 0.55 * Math.sin(TAU * 5 * n / S1_N + 0.4) + 0.3 * Math.sin(TAU * 15 * n / S1_N + 1.1) + 0.2 * Math.sin(TAU * 25 * n / S1_N));
  return Array.from(spectrum(x, { window: windowValues('hann', S1_N) }));
})();

function scene1(E) {
  const { ctx, t, u } = E;
  T(E, 'Sinyalin Dili', 'Ses, gerilim, veri: her sinyal bir büyüklüğün zaman içindeki haritasıdır.');
  // Sol: Fourier portresi + formül kartı
  photo(ctx, 'img/history/fourier.webp', 68, 188, 236, 286, { t, badge: 'J. FOURIER · 1822', caption: 'Théorie analytique de la chaleur', alignY: 0.25 });
  D.text(ctx, '“Her sinyal, sinüzoidlerin toplamıdır.”', 68, 510, { size: 16, family: 'display', weight: 600, color: '#eaf2fd', maxWidth: 390 });
  D.text(ctx, 'Jean-Baptiste Joseph Fourier', 68, 536, { size: 12, family: 'mono', color: 'rgba(206,224,246,0.55)' });

  // Formül kartı
  panelTitle(ctx, 68, 566, 392, 196, 'TEMEL SİNÜZOİD', COL.accent);
  D.text(ctx, 'x(t) = A · cos(2πft + φ)', 92, 634, { size: 24, family: 'mono', weight: 600, color: '#f5f9fe' });
  [['A', 'genlik', 'birim'], ['f', 'frekans', 'Hz'], ['φ', 'faz', 'rad']].forEach(([s, n, b], i) => {
    const x = 92 + i * 122;
    D.tag(ctx, x, 680, `${s} → ${n}`, { color: COL.accent, bg: withAlpha(COL.accent, 0.09), border: withAlpha(COL.accent, 0.28), size: 11, upper: false });
    D.text(ctx, b, x + 6, 714, { size: 11, family: 'mono', color: 'rgba(200,220,244,0.5)' });
  });
  D.text(ctx, 'Şebeke: 50 Hz · La notası: 440 Hz · İnsan sesi: 85–255 Hz', 92, 744, { size: 11.5, family: 'mono', color: 'rgba(210,226,248,0.62)' });

  // Sağ: zaman alanı bileşenleri + toplam
  const P = { x: 492, y: 188, w: 1040, h: 430 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'ZAMAN ALANI · 50 Hz + 150 Hz + 250 Hz → TEK DALGA', COL.accent2);
  gridBox(ctx, P.x + 30, P.y + 58, P.w - 60, 306, { nx: 12, ny: 4, zero: 0.5, xLabel: 't (ms)', xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: '5' }, { p: 0.5, l: '10' }, { p: 0.75, l: '15' }, { p: 1, l: '20' }], yTicks: [{ p: 0.5, l: '0' }, { p: 0.94, l: '+1' }, { p: 0.06, l: '−1' }] });
  const ph = t * 0.55;
  const comps = [
    { c: COL.accent, fn: (u) => 0.55 * Math.sin(TAU * 1 * u + ph + 0.4), amp: 1 },
    { c: COL.accent2, fn: (u) => 0.30 * Math.sin(TAU * 3 * u + ph * 1.5 + 1.1), amp: 1 },
    { c: COL.violet, fn: (u) => 0.20 * Math.sin(TAU * 5 * u + ph * 2.1), amp: 1 },
  ];
  comps.forEach((cm, i) => curve(ctx, P.x + 30, P.y + 58, P.w - 60, 306, cm.fn, { color: cm.c, lw: 1.6, alpha: 0.55, vMin: -1.1, vMax: 1.1, samples: 240 }));
  curve(ctx, P.x + 30, P.y + 58, P.w - 60, 306, (u) => comps.reduce((s, cm) => s + cm.fn(u), 0), { color: '#f5f9fe', lw: 2.8, vMin: -1.1, vMax: 1.1, glow: 12, samples: 300 });
  // sağ üstte canlı efsane
  let lx = P.x + 30;
  [['x₁ 50 Hz', COL.accent], ['x₂ 150 Hz', COL.accent2], ['x₃ 250 Hz', COL.violet], ['Σ x(t)', '#f5f9fe']].forEach(([lab, c]) => {
    D.line(ctx, lx, P.y + 52, lx + 18, P.y + 52, { color: c, lw: 2.6 });
    lx += 24 + D.text(ctx, lab, lx + 24, P.y + 56, { size: 11.5, family: 'mono', color: 'rgba(214,230,248,0.72)' }) + 20;
  });

  // Sağ alt: spektrum (gerçek FFT) + zaman örnekleri
  panelTitle(ctx, 492, 638, 500, 148, 'FREKANS ALANI · GERÇEK DFT (N=96)', COL.accent);
  gridBox(ctx, 520, 678, 444, 68, { nx: 10, ny: 2, xTicks: [{ p: 0, l: '0' }, { p: 0.2, l: '50' }, { p: 0.4, l: '100' }, { p: 0.6, l: '150' }, { p: 0.8, l: '200' }, { p: 1, l: '250 Hz' }] });
  spectrumPlot(ctx, 520, 678, 444, 68, S1_SPEC, { db: true, minDb: -70, color: COL.accent, asLine: true, lw: 2.2, showGrid: false });
  [5, 15, 25].forEach((k, i) => {
    const px = 520 + (444 * k) / (S1_SPEC.length - 1);
    const cols = [COL.accent, COL.accent2, COL.violet];
    D.line(ctx, px, 678, px, 746, { color: withAlpha(cols[i], 0.28), lw: 1.2, dash: [3, 4] });
  });

  panelTitle(ctx, 1016, 638, 516, 148, 'ÖRNEKLENMİŞ x[n] · 96 ÖRNEK', COL.amber);
  const samples = Array.from({ length: 48 }, (_, n) => { const uu = n / 48; return 0.55 * Math.sin(TAU * 1 * uu + ph + 0.4) + 0.30 * Math.sin(TAU * 3 * uu + ph * 1.5 + 1.1) + 0.20 * Math.sin(TAU * 5 * uu + ph * 2.1); });
  stemPlot(ctx, 1038, 676, 472, 72, samples, { color: COL.amber, yMin: -1.1, yMax: 1.1, r: 2.4, lw: 1.4, highlight: Math.floor(mod(t * 10, 48)) });
  D.text(ctx, 'sürekli zaman → ayrık indeks n', 1512, 762, { size: 10.8, family: 'mono', color: 'rgba(200,220,244,0.5)', align: 'right' });
  // sürekli tarama çizgisi
  const sx = P.x + 30 + mod(t * 0.09, 1) * (P.w - 60);
  D.line(ctx, sx, P.y + 58, sx, P.y + 364, { color: withAlpha('#ffffff', 0.28), lw: 1.3 });
  D.glowDot(ctx, sx, P.y + 58 + 153, 3.4, '#ffffff', 12, 0.85);
  void u;
}

// ---------------------------------------------------------------------------
// S2 — Analogdan Dijitale Köprü
// ---------------------------------------------------------------------------
const S2_QUANT = (() => { const rnd = randnGen(77); return Array.from({ length: 40 }, () => rnd()); })();
function scene2(E) {
  const { ctx, t, u } = E;
  T(E, 'Analogdan Dijitale Köprü', 'Sensörden aktüatöre: sürekli dünyayı sayılara çevirip geri döndüren zincir.');
  const blocks = [
    { title: 'SENSÖR', sub: 'ses · ısı · ivme', note: 'analog voltaj', color: COL.accent2 },
    { title: 'ANTİ-ALIAS LPF', sub: 'analog filtre', note: 'f < fs/2', color: COL.amber },
    { title: 'ÖRNEKLE-TUT + ADC', sub: 'zaman & genlik kesik', note: 'x[n] · 2^B seviye', color: COL.amber },
    { title: 'DSP', sub: 'filtre · analiz', note: 'gerçek zamanlı', color: COL.accent },
    { title: 'DAC', sub: 'sayı → basamak', note: 'ZOH çıkışı', color: COL.accent2 },
    { title: 'YENİDEN KURMA LPF', sub: 'analog filtre', note: 'kopyaları siler', color: COL.amber },
    { title: 'AKTÜATÖR', sub: 'hoparlör · motor', note: 'sürekli dünya', color: COL.accent2 },
  ];
  blockFlow(ctx, 66, 178, 1468, 102, blocks, t, { gap: 26, speed: 0.34 });

  // Sol büyük osiloskop: sürekli giriş, örnekler (4 bit kuantize), ZOH çıkışı
  const P = { x: 66, y: 312, w: 930, h: 382 };
  panelTitle(ctx, P.x, P.y, P.w, P.h, 'ZAMAN ALANI · GİRİŞ → ÖRNEKLE/ TUT → KUANTİZE', COL.accent);
  const gx = P.x + 34, gy = P.y + 58, gw = P.w - 68, gh = 258;
  gridBox(ctx, gx, gy, gw, gh, { nx: 10, ny: 4, zero: 0.5, xTicks: [{ p: 0, l: '0' }, { p: 0.25, l: '0,25' }, { p: 0.5, l: '0,5' }, { p: 0.75, l: '0,75' }, { p: 1, l: '1,0 s' }], yTicks: [{ p: 0.5, l: '0' }, { p: 0.94, l: '+1' }, { p: 0.06, l: '−1' }] });
  const sig = (uu) => 0.82 * Math.sin(TAU * 1.6 * uu + 0.3) + 0.12 * Math.sin(TAU * 4.1 * uu + 1.2);
  curve(ctx, gx, gy, gw, gh, sig, { color: COL.accent2, lw: 2.4, glow: 8, vMin: -1.1, vMax: 1.1, samples: 300 });
  // 4 bit kuantize seviyeler
  const bits = 4, L = 16, step = 2 / L;
  const quant = (v) => clamp(Math.round(v / step) * step, -1, 1);
  const NS = 24;
  const samples = Array.from({ length: NS + 1 }, (_, k) => { const uu = k / NS; return { uu, x: sig(uu), q: quant(sig(uu)) }; });
  const mapX = (uu) => gx + gw * uu, mapY = (v) => gy + gh * (1 - (v + 1.1) / 2.2);
  // ZOH basamakları
  ctx.save();
  ctx.strokeStyle = COL.accent; ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.shadowColor = COL.accent; ctx.shadowBlur = 9;
  ctx.beginPath();
  samples.forEach((s, k) => {
    const x0 = mapX(s.uu), x1 = mapX(k + 1 < samples.length ? samples[k + 1].uu : 1), y = mapY(s.q);
    if (k === 0) ctx.moveTo(x0, y); else ctx.lineTo(x0, y);
    ctx.lineTo(x1, y);
  });
  ctx.stroke(); ctx.restore();
  // örnek dikeyleri ve noktaları
  const cur = Math.floor(mod(t * 2.2, NS));
  samples.forEach((s, k) => {
    const sx = mapX(s.uu);
    D.line(ctx, sx, mapY(s.x), sx, mapY(s.q), { color: withAlpha(COL.amber, 0.35), lw: 1.1 });
    D.circle(ctx, sx, mapY(s.x), 3.4, { fill: '#0a1424', stroke: COL.accent2, lw: 1.7 });
    D.circle(ctx, sx, mapY(s.q), 3.2, { fill: k === cur ? '#ffffff' : COL.amber });
    if (k === cur) D.circle(ctx, sx, mapY(s.q), 8, { stroke: COL.amber, lw: 1.6, alpha: 0.7 });
  });
  // efsane
  const leg = [['sürekli giriş x(t)', COL.accent2], ['örneklenmiş & kuantize çıkış', COL.accent], ['örnek anları', COL.amber]];
  let lx = P.x + 34;
  leg.forEach(([lab, c], i) => {
    if (i === 2) D.circle(ctx, lx + 8, P.y + P.h - 26, 4, { fill: COL.amber }); else D.line(ctx, lx, P.y + P.h - 26, lx + 18, P.y + P.h - 26, { color: c, lw: 2.6 });
    lx += 26 + D.text(ctx, lab, lx + 24, P.y + P.h - 22, { size: 11.5, family: 'mono', color: 'rgba(212,228,246,0.68)' }) + 22;
  });
  D.text(ctx, 'ZOH: sıfır mertebeden tutma', P.x + P.w - 30, P.y + P.h - 22, { size: 11, family: 'mono', color: 'rgba(200,220,244,0.48)', align: 'right' });
  // tarama imleci
  const cu = ((t * 0.11) % 1 + 1) % 1;
  D.line(ctx, mapX(cu), gy, mapX(cu), gy + gh, { color: withAlpha('#ffffff', 0.25), lw: 1.2 });
  D.glowDot(ctx, mapX(cu), mapY(sig(cu)), 4, COL.accent2, 12, 0.9);

  // Sağ: kuantizasyon merdiveni + canlı sayı tablosu
  const R = { x: 1022, y: 312, w: 512, h: 382 };
  panelTitle(ctx, R.x, R.y, R.w, R.h, 'KUANTİZASYON · 4 BİT → 16 SEVİYE', COL.amber);
  const qx = R.x + 34, qy = R.y + 62, qs = 178;
  gridBox(ctx, qx, qy, qs, qs, { nx: 4, ny: 4, zero: 0.5, xLabel: 'giriş x', yLabel: 'çıkış Q(x)', xTicks: [{ p: 0, l: '−1' }, { p: 1, l: '+1' }], yTicks: [{ p: 0, l: '−1' }, { p: 1, l: '+1' }] });
  const mX = (v) => qx + qs * ((v + 1) / 2), mY = (v) => qy + qs * (1 - (v + 1) / 2);
  ctx.save(); ctx.strokeStyle = COL.amber; ctx.lineWidth = 2.2; ctx.shadowColor = COL.amber; ctx.shadowBlur = 6;
  ctx.beginPath();
  for (let i = 0; i < L; i++) {
    const lv = -1 + (i + 0.5) * step;
    const lo = Math.max(-1, lv - step / 2), hi = Math.min(1, lv + step / 2);
    const a = mX(lo), b = mX(hi), yy = mY(lv);
    if (i === 0) ctx.moveTo(a, yy); else ctx.lineTo(a, yy);
    ctx.lineTo(b, yy);
    if (i < L - 1) ctx.lineTo(b, mY(lv + step));
  }
  ctx.stroke(); ctx.restore();
  // canlı nokta (ses dalgasından gerçek örnek değeri)
  const live = sig(cu);
  const liveQ = quant(live);
  D.line(ctx, mX(live), mY(live), mX(live), mY(liveQ), { color: COL.amber, lw: 1.5, dash: [3, 3] });
  D.glowDot(ctx, mX(liveQ), mY(liveQ), 4.6, '#ffffff', 12, 1);
  D.circle(ctx, mX(live), mY(live), 4, { fill: COL.accent2 });

  // canlı okumalar
  const rx = R.x + 240;
  D.text(ctx, 'ÖRNEK', rx, R.y + 86, { size: 10.5, family: 'mono', weight: 600, color: COL.accent2, ls: 1.2 });
  D.text(ctx, `n = ${String(cur).padStart(3, '0')}`, rx, R.y + 114, { size: 19, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, 'ANALOG x[n]', rx, R.y + 150, { size: 10.5, family: 'mono', weight: 600, color: COL.accent2, ls: 1.2 });
  D.text(ctx, `${(samples[cur].x >= 0 ? '+' : '') + samples[cur].x.toFixed(3)} V`, rx, R.y + 178, { size: 19, family: 'mono', weight: 600, color: '#f4f8fe' });
  D.text(ctx, 'KUANTİZE (4 bit)', rx, R.y + 214, { size: 10.5, family: 'mono', weight: 600, color: COL.amber, ls: 1.2 });
  D.text(ctx, `${(samples[cur].q >= 0 ? '+' : '') + samples[cur].q.toFixed(3)} V`, rx, R.y + 242, { size: 19, family: 'mono', weight: 600, color: COL.amber });
  const code = Math.round(((samples[cur].q + 1) / 2) * (L - 1));
  D.text(ctx, `kod: ${code.toString(2).padStart(4, '0')}  ·  adım Δ = ${step.toFixed(3)} V`, rx, R.y + 270, { size: 11.5, family: 'mono', color: 'rgba(212,228,246,0.64)' });
  D.text(ctx, `kuantizasyon hatası: ${(samples[cur].q - samples[cur].x >= 0 ? '+' : '') + (samples[cur].q - samples[cur].x).toFixed(3)} V`, R.x + 34, R.y + 286 + 38, { size: 12, family: 'mono', color: withAlpha(COL.red, 0.92) });
  D.text(ctx, 'SQNR ≈ 6,02·B + 1,76 dB → 4 bit ≈ 25,8 dB', R.x + 34, R.y + 350, { size: 12, family: 'mono', color: 'rgba(212,228,246,0.62)' });
  // alt bilgi şeridi
  D.text(ctx, 'Zaman sürekliliği örnekleme ile, genlik sürekliliği kuantizasyon ile kesilir.', 68, 742, { size: 15, family: 'display', weight: 500, color: 'rgba(220,233,249,0.72)' });
  void u; void S2_QUANT; void q15;
}

// ---------------------------------------------------------------------------
// S3 — Neden DSP?
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, t, u } = E;
  T(E, 'Neden DSP?', 'Aynı işi analog devre de yapar; ama yazılım tekrarlanabilir, güncellenebilir ve uyarlanabilirdir.');
  // Sol: Analog devre: sıcaklık kayması ve yaşlanma (drifting response)
  const A = { x: 68, y: 184, w: 700, h: 344 };
  panelTitle(ctx, A.x, A.y, A.w, A.h, 'ANALOG FİLTRE · SICAKLIK + TOLERANS KAYMASI', COL.amber);
  gridBox(ctx, A.x + 30, A.y + 56, A.w - 60, 216, { nx: 8, ny: 4, xTicks: [{ p: 0, l: '0' }, { p: 0.5, l: 'f' }, { p: 1, l: 'fs/2' }], yLabel: '|H| dB', yTicks: [{ p: 1, l: '0' }, { p: 0.5, l: '−30' }, { p: 0.1, l: '−60' }] });
  const drift = 0.08 * Math.sin(t * 0.42) + 0.03 * Math.sin(t * 1.7);
  const fcA = 0.24 + drift;
  const analogH = (uu) => -60 * clamp((Math.log10(1 + Math.pow(uu / fcA, 4))), 0, 2) / 2;
  curve(ctx, A.x + 30, A.y + 56, A.w - 60, 216, (uu) => Math.pow(10, analogH(uu) / 20), { color: COL.amber, lw: 2.5, vMin: 0, vMax: 1, glow: 6, samples: 200 });
  // kayma izi (hayalet eğri)
  const ghostA = (uu) => Math.pow(10, (-60 * clamp(Math.log10(1 + Math.pow(uu / 0.24, 4)), 0, 2) / 2) / 20);
  curve(ctx, A.x + 30, A.y + 56, A.w - 60, 216, ghostA, { color: withAlpha(COL.amber, 0.3), lw: 1.4, vMin: 0, vMax: 1, dash: [5, 5], samples: 160 });
  D.text(ctx, `fc ≈ ${(1000 * fcA * 2).toFixed(0)} Hz  ·  sıcaklık +38 °C  ·  tolerans ±%5`, A.x + 30, A.y + 312, { size: 12, family: 'mono', color: withAlpha(COL.amber, 0.9) });
  D.text(ctx, 'Her kopyada biraz farklı; yaşlandıkça sürer, kalibrasyon ister.', A.x + 30, A.y + 336, { size: 12.5, color: 'rgba(214,228,246,0.6)' });

  // Sağ: Dijital filtre: kesin katsayılar, yazılımla yeniden yapılandırılabilir
  const B = { x: 796, y: 184, w: 736, h: 344 };
  panelTitle(ctx, B.x, B.y, B.w, B.h, 'DİJİTAL FİLTRE · AYNI KATSAYILAR, KATI TEKRARLANABİLİRLİK', COL.accent);
  gridBox(ctx, B.x + 30, B.y + 56, B.w - 60, 216, { nx: 8, ny: 4, xTicks: [{ p: 0, l: '0' }, { p: 0.5, l: 'f' }, { p: 1, l: 'fs/2' }], yLabel: '|H| dB', yTicks: [{ p: 1, l: '0' }, { p: 0.5, l: '−30' }, { p: 0.1, l: '−60' }] });
  // mod: yavaşça alçak geçiren ↔ yüksek geçiren geçişi (katsayı güncellemesi)
  const mode = 0.5 + 0.5 * Math.sin(t * 0.35 - 0.8);
  const digitalH = (uu) => {
    const a = 0.25, g = Math.pow(1 / (1 + Math.pow(uu / a, 4)), 0.5);
    const hp = Math.pow(1 / (1 + Math.pow(0.14 / Math.max(uu, 0.001), 4)), 0.5);
    return lerp(g, hp, mode);
  };
  curve(ctx, B.x + 30, B.y + 56, B.w - 60, 216, digitalH, { color: COL.accent, lw: 2.7, vMin: 0, vMax: 1, glow: 10, samples: 220 });
  D.text(ctx, `katsayı seti #${(Math.floor(t * 0.35) % 8) + 1}  ·  a = [${(0.24 + 0.005 * Math.sin(t * 3)).toFixed(3)}, 0, 0, 0.001]  ·  aynı sonuç`, B.x + 30, B.y + 312, { size: 12, family: 'mono', color: withAlpha(COL.accent, 0.92) });
  D.text(ctx, 'Katsayıları değiştirince aynı donanım yeni bir filtreye dönüşür.', B.x + 30, B.y + 336, { size: 12.5, color: 'rgba(214,228,246,0.6)' });

  // Alt avantaj kartları (4)
  const cards = [
    ['YENİDEN PROGRAMLANABİLİR', 'Tek donanım, yazılımla yeni filtre / standart.', COL.accent],
    ['TEKRARLANABİLİR', 'Bit düzeyinde aynı sonuç; sıcaklık ve yaşlanma kayması yok.', COL.accent2],
    ['ADAPTİF', 'Katsayılar ortam gürültüsüne göre canlı güncellenir.', COL.violet],
    ['ÖLÇEKLEMELİ', 'Aynı algoritma kayıtta, bulutta ya da gömülü çipte.', COL.green],
  ];
  cards.forEach(([tt, sub, c], i) => {
    const x = 68 + i * 368.5;
    D.panel(ctx, x, 552, 342, 116, { fill: 'rgba(8,15,28,0.78)', stroke: withAlpha(c, 0.3), r: 16 });
    D.roundRect(ctx, x + 16, 570, 4, 16, 2); ctx.fillStyle = c; ctx.fill();
    D.text(ctx, tt, x + 28, 584, { size: 12.5, family: 'mono', weight: 700, color: c, ls: 0.8 });
    D.text(ctx, sub, x + 16, 616, { size: 12.6, family: 'body', color: 'rgba(216,230,248,0.78)', maxWidth: 310 });
    // mini hareketli gösterge
    for (let k = 0; k < 12; k++) {
      const hh = 10 + 18 * (0.5 + 0.5 * Math.sin(t * (1.8 + i * 0.4) + k * 0.8 + i));
      D.roundRect(ctx, x + 16 + k * 11, 654 - hh, 6, hh, 2); ctx.fillStyle = withAlpha(c, 0.35 + 0.5 * (hh / 28)); ctx.fill();
    }
  });
  // Alt bant: canlı örnek sayaç + akış
  D.panel(ctx, 68, 690, 1464, 78, { fill: 'rgba(6,12,23,0.72)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  D.text(ctx, 'BEDELİ', 90, 722, { size: 11, family: 'mono', weight: 600, color: COL.red, ls: 1.2 });
  D.text(ctx, 'ADC/DAC maliyeti · saat ve güç · gecikme · sonlu bit genişliği (kuantizasyon, taşma)', 90, 748, { size: 14.5, family: 'body', weight: 500, color: 'rgba(222,234,249,0.8)' });
  for (let i = 0; i < 10; i++) {
    const s = mod(t * 0.25 + i / 10, 1);
    D.glowDot(ctx, 1110 + s * 390, 730, 3.2, i % 2 ? COL.accent : COL.accent2, 12, Math.min(1, s * 7, (1 - s) * 7) * 0.9);
  }
  D.text(ctx, `${(48000 * (t + 1)).toFixed(0)} örnek işlendi`, 1494, 752, { size: 11, family: 'mono', color: 'rgba(200,220,244,0.52)', align: 'right' });
  void u; void smooth01;
}

export function renderCh00(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else scene3(E);
}
