// Bölüm 02 — Laplace ve Transfer Fonksiyonları (4 sahne)
import * as K from './kit.js';
const D = K.draw;
const { TAU, clamp, lerp, withAlpha, mod, ep, fmt, panel, pTitle, chip, formula, chart, series, area, refY, refX, cursor, flow, block, sumNode, head } = K;
const warm = '#ffb86b';

// ---------------------------------------------------------------------------
function laplace(E) {
  head(E, 'Laplace Dönüşümü: Zaman → s', 'F(s) = ∫₀∞ f(t)e^(−st) dt. Türev s’yle çarpmaya, konvolüsyon çarpıma dönüşür; diferansiyel denklem cebirleşir.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warm = '#ffb86b';
  const aa = 1.0 + 0.5 * Math.sin(E.clock * 0.5); // e^{-a t} üssü canlı
  // ---- SOL ÜST: zaman alanı
  const g = chart(E, { x: 80, y: 180, w: 600, h: 290, xMin: 0, xMax: 5, yMin: 0, yMax: 1.1, xTicks: 5, yTicks: 4, title: 'ZAMAN ALANI  f(t) = e^(−a t)', xLabel: 't (sn)', yLabel: 'f(t)', padT: 46, padB: 48, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  const fp = []; for (let t = 0; t <= 5; t += 0.04) fp.push([t, Math.exp(-aa * t)]);
  area(E, g, fp, a, { alpha: 0.16 });
  series(E, g, fp, a, { lw: 3.8, glow: 14 });
  // e^(−st) çarpanı (kesikli zarf) — a2
  const env = []; for (let t = 0; t <= 5; t += 0.04) env.push([t, Math.exp(-(aa + 0.7) * t)]);
  series(E, g, env, a2, { lw: 2.4, dash: [8, 6] });
  D.text(c, 'e^(−st) ile ağırlıkla', 420, 236, { size: 15, family: 'mono', weight: 600, color: a2 });
  const tc = mod(E.clock * 0.5, 1) * 5;
  cursor(E, g, tc, [{ fn: (x) => Math.exp(-aa * x), color: a }, { fn: (x) => Math.exp(-(aa + 0.7) * x), color: a2 }], { color: a2, label: `t = ${fmt(tc, 2)} · f = ${fmt(Math.exp(-aa * tc), 3)}` });

  // ---- SOL ALT: dönüşüm tablosu
  panel(E, 80, 486, 600, 262);
  pTitle(E, 102, 518, 'SIK KULLANILAN ÇİFTLER', a2);
  const rows = [['Darbe δ(t)', '1'], ['Basamak 1(t)', '1/s'], ['Üstel e^(−a t)', '1/(s + a)'], ['Türev f′(t)', 's F(s) − f(0)']];
  rows.forEach((r, i) => {
    const y = 556 + i * 44;
    D.text(c, r[0], 108, y, { size: 19, family: 'display', weight: 500, color: i === 2 ? '#f6f9fe' : 'rgba(228,238,252,0.85)' });
    D.text(c, '⟶', 328, y, { size: 18, family: 'mono', color: withAlpha(a, 0.75) });
    D.text(c, r[1], 372, y, { size: 21, family: 'display', weight: 600, color: i === 2 ? warm : a });
    if (i < rows.length - 1) D.line(c, 104, y + 15, 652, y + 15, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });

  // ---- ORTA: dönüşüm makinesi
  const mx = 708, my = 180, mw = 232, mh = 568;
  panel(E, mx, my, mw, mh, { fill: 'rgba(12,16,34,0.8)' });
  pTitle(E, mx + 22, my + 34, 'DÖNÜŞÜM', warm);
  formula(E, 'F(s)', mx + mw / 2, my + 108, { size: 52, color: '#f6f9fe', align: 'center' });
  formula(E, '= ∫₀∞ f(t) e^(−st) dt', mx + mw / 2, my + 152, { size: 22, color: withAlpha(warm, 0.95), align: 'center' });
  D.line(c, mx + 28, my + 178, mx + mw - 28, my + 178, { color: 'rgba(255,255,255,0.1)', lw: 1.4 });
  // animasyonlu s-kaydırıcı: gerçel eksende s = σ
  const sg = -aa;
  const sxp = mx + mw / 2 + sg * 62;
  D.text(c, 's = σ + jω', mx + mw / 2, my + 216, { size: 20, family: 'display', weight: 600, color: a2, align: 'center' });
  D.line(c, mx + 34, my + 268, mx + mw - 34, my + 268, { color: 'rgba(226,238,253,0.4)', lw: 1.8 });
  D.text(c, 'σ', mx + mw - 34, my + 262, { size: 16, family: 'mono', color: 'rgba(226,238,253,0.65)', align: 'right' });
  D.line(c, mx + mw / 2, my + 240, mx + mw / 2, my + 296, { color: 'rgba(226,238,253,0.3)', lw: 1.6 });
  D.glowDot(c, sxp, my + 268, 8, warm, 20, 1);
  K.pole(E, sxp, my + 268, { color: warm, size: 8, label: 's = −a', labelDy: 32 });
  D.text(c, `a = ${fmt(aa, 2)}`, mx + mw / 2, my + 334, { size: 15, family: 'mono', weight: 600, color: '#f2f7fe', align: 'center' });
  D.text(c, `F(s) = 1/(s + ${fmt(aa, 2)})`, mx + mw / 2, my + 358, { size: 15, family: 'mono', weight: 600, color: warm, align: 'center' });
  D.paragraph(c, 'Üstel bir işaretin Laplace dönüşümü s-düzleminde tek bir kutuptur. a büyüdükçe kutup sola kayar, işaret daha çabuk söner.', mx + 24, my + 388, mw - 48, { size: 13.2, weight: 500, color: 'rgba(214,228,246,0.72)', lh: 1.45, maxLines: 4 });
  // akan veri noktaları: zaman → makine → s
  flow(E, [[680, 300], [726, 300]], { color: a2, count: 3, speed: 0.35, size: 5.5, lw: 3 });
  flow(E, [[924, 300], [968, 300]], { color: warm, count: 3, speed: 0.35, size: 5.5, lw: 3 });

  // ---- SAĞ: özellikler
  const rx = 980, rw = 540;
  panel(E, rx, 180, rw, 270);
  pTitle(E, rx + 22, 212, 'NEDEN BU KADAR GÜÇLÜ?', a);
  const props = [['Doğrusal + türevsel → cebirsel', 'dⁿf/dtⁿ  →  sⁿF(s) − başlangıç terimleri'], ['Konvolüsyon → çarpım', '(f ∗ g)(t)  →  F(s)·G(s)'], ['Kararlılık → kutup yeri', 'e^(p t) terimleri: Re(p) < 0 ise söner']];
  props.forEach((p, i) => {
    const y = 250 + i * 66;
    D.circle(c, rx + 36, y, 5, { fill: a });
    D.text(c, p[0], rx + 52, y + 6, { size: 20, family: 'display', weight: 600, color: '#f2f7fe' });
    D.text(c, p[1], rx + 52, y + 30, { size: 15.5, family: 'mono', color: withAlpha(a2, 0.85) });
  });
  panel(E, rx, 470, rw, 278);
  pTitle(E, rx + 22, 502, 'S-DÜZLEMİ — TEK KUTUP CANLI', a2);
  const sp = K.complexPlane(E, { x: rx + 14, y: 518, w: rw - 28, h: 214, reMin: -3.5, reMax: 1.5, imMin: -1.6, imMax: 1.6, title: null, reTicks: [-3, -2, -1, 1], imTicks: [-1, 1], padL: 54, padB: 36, padT: 24 });
  // kutup s = -a ve sol taraf vurgusu, hareketli a
  const px = sp.mx(-aa), py = sp.my(0);
  K.pole(E, px, py, { color: warm, size: 10, glow: 18 });
  D.circle(c, px, py, 16 + 4 * Math.sin(E.clock * 3), { stroke: withAlpha(warm, 0.55), lw: 2 });
}

// ---------------------------------------------------------------------------
function transferFn(E) {
  head(E, 'Transfer Fonksiyonu G(s)', 'Sıfır başlangıç koşulunda Y(s)/U(s) = G(s). Sistemin içine bakmadan giriş-çıkış ilişkisini özetler.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warm = '#ffb86b';
  // ---- ÜST: blok diyagramı
  panel(E, 80, 180, 1440, 190);
  pTitle(E, 104, 212, 'GİRİŞ-ÇIKIŞ İLİŞKİSİ — s-düzleminde', a2);
  block(E, 130, 244, 180, 92, 'U(s)', { sub: 'giriş', color: a2, size: 30, subSize: 15 });
  block(E, 520, 230, 340, 120, 'G(s)', { sub: 'N(s) / D(s)', color: a, size: 42, subSize: 18, active: true, glow: 18 });
  block(E, 1290, 244, 170, 92, 'Y(s)', { sub: 'çıkış', color: good, size: 30, subSize: 15 });
  D.arrow(c, 314, 290, 512, 290, { color: a2, lw: 3.4, head: 14 });
  D.arrow(c, 864, 290, 1282, 290, { color: good, lw: 3.4, head: 14 });
  flow(E, [[316, 290], [512, 290]], { color: a2, count: 4, speed: 0.3, size: 6, lw: 0 });
  flow(E, [[870, 290], [1282, 290]], { color: good, count: 5, speed: 0.3, size: 6, lw: 0 });
  formula(E, 'Y(s) = G(s)·U(s)', 900, 264, { size: 24, color: '#f4f8ff' });
  formula(E, 'G(s) = N(s)/D(s)', 900, 306, { size: 21, color: withAlpha(a, 0.92) });
  D.text(c, 'Impulse girişi U(s)=1 → y(t) = L⁻¹{G(s)}: dürtü yanıtı g(t)', 104, 346, { size: 15, family: 'mono', color: 'rgba(214,228,246,0.62)' });

  // ---- SOL ALT: somut sistem
  panel(E, 80, 386, 470, 362);
  pTitle(E, 102, 418, 'ÖRNEK SİSTEM', a);
  formula(E, 'G(s) =', 104, 482, { size: 30, color: '#f6f9fe' });
  formula(E, '2', 232, 452, { size: 34, color: warm, align: 'center' });
  D.line(c, 196, 464, 270, 464, { color: '#f6f9fe', lw: 3 });
  formula(E, 's² + 4s + 5', 300, 500, { size: 34, color: '#f6f9fe', align: 'center' });
  D.text(c, 'payda kökleri: s = −2 ± j1  (karmaşık eşlenik)', 104, 548, { size: 15, family: 'mono', weight: 600, color: a2 });
  D.text(c, 'payda derecesi 2 ≥ pay derecesi 0 → kesin uygun (strictly proper)', 104, 576, { size: 13.5, family: 'mono', color: 'rgba(214,228,246,0.6)' });
  // dürtü yanıtı formülü
  D.panel(c, 100, 598, 430, 66, { fill: withAlpha(good, 0.08), stroke: withAlpha(good, 0.3), r: 12 });
  formula(E, 'g(t) = 2 e^(−2t) sin(t) · 1(t)', 122, 640, { size: 25, color: good });
  D.paragraph(c, 'Karmaşık kutup çifti, sönümlü bir sinüzoid üretir. Gerçek kısım sönümü, sanal kısım salınım frekansını belirler.', 104, 698, 420, { size: 14.5, weight: 500, color: 'rgba(214,228,246,0.74)', lh: 1.45, maxLines: 2 });

  // ---- SAĞ ALT: dürtü yanıtı grafiği
  const g = chart(E, { x: 576, y: 386, w: 944, h: 362, xMin: 0, xMax: 5, yMin: -0.9, yMax: 0.9, xTicks: 5, yTicks: 4, title: 'DÜRTÜ YANITI  g(t) = 2 e^(−2t) sin t', xLabel: 'zaman (sn)', yLabel: 'g(t)', accent: a2, padT: 48, padB: 50, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  refY(E, g, 0, 'rgba(255,255,255,0.24)', null, { dash: [4, 6] });
  // zarf eğrileri ±2e^{-2t}
  const envP = [], envN = [], sig = [];
  for (let t = 0; t <= 5; t += 0.02) { const e = 2 * Math.exp(-2 * t); envP.push([t, e]); envN.push([t, -e]); sig.push([t, e * Math.sin(t)]); }
  series(E, g, envP, withAlpha(warm, 0.5), { lw: 2.2, dash: [7, 6] });
  series(E, g, envN, withAlpha(warm, 0.5), { lw: 2.2, dash: [7, 6] });
  area(E, g, sig, a2, { alpha: 0.12 });
  series(E, g, sig, a2, { lw: 3.8, glow: 14 });
  const tc = mod(E.clock * 0.42, 1) * 5;
  cursor(E, g, tc, [{ fn: (x) => 2 * Math.exp(-2 * x) * Math.sin(x), color: a2 }, { fn: (x) => 2 * Math.exp(-2 * x), color: warm }, { fn: (x) => -2 * Math.exp(-2 * x), color: warm }], { color: a, label: `t=${fmt(tc, 2)} · g=${fmt(2 * Math.exp(-2 * tc) * Math.sin(tc), 3)}` });
  D.text(c, 'zarf: ±2 e^(−2t)', 1340, 470, { size: 15, family: 'mono', weight: 600, color: warm, align: 'right' });
  // küçük s-düzlemi içeriği
  const sp = { x: 596, y: 446, w: 212, h: 150 };
  // grafik üstüne minik kutup-sıfır haritası yerleştirmiyoruz; sağ üst köşede etiket
  D.panel(c, 1250, 446, 248, 82, { fill: 'rgba(8,13,24,0.86)', stroke: withAlpha(a, 0.3), r: 12 });
  D.text(c, 'kutuplar: p = −2 ± j1', 1268, 478, { size: 15, family: 'mono', weight: 600, color: a });
  D.text(c, 'sönüm ζ = 2/√5 ≈ 0,894', 1268, 504, { size: 15, family: 'mono', weight: 600, color: a2 });
}

// ---------------------------------------------------------------------------
function poleZero(E) {
  head(E, 'Kutuplar ve Sıfırlar', 'Kutuplar sistemin kişiliğidir: e^(p t) terimleri kararlılığı belirler. Sıfırlar yalnızca bazı modları bastırır.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // ---- SOL: büyük s-düzlemi
  const sp = K.complexPlane(E, { x: 80, y: 180, w: 800, h: 568, reMin: -4.5, reMax: 2.5, imMin: -3.6, imMax: 3.6, title: 's-DÜZLEMİ — ÜÇ SİSTEM, ÜÇ KADER', reTicks: [-4, -3, -2, -1, 1, 2], imTicks: [-3, -2, -1, 1, 2, 3], regionLabel: false });
  // sistem A: p=-0.8 (yeşil)
  K.pole(E, sp.mx(-0.8), sp.my(0), { color: good, size: 11, label: 'p = −0,8', labelDy: -20, labelColor: good });
  D.circle(c, sp.mx(-0.8), sp.my(0), 22 + 4 * Math.sin(E.clock * 2.4), { stroke: withAlpha(good, 0.45), lw: 2 });
  // sistem B: p=+0.6 (kırmızı)
  K.pole(E, sp.mx(0.6), sp.my(0), { color: bad, size: 11, label: 'p = +0,6', labelDy: 34, labelColor: bad });
  D.circle(c, sp.mx(0.6), sp.my(0), 22 + 4 * Math.sin(E.clock * 2.4 + 1.4), { stroke: withAlpha(bad, 0.45), lw: 2 });
  // sistem C: p=±j2 (turuncu)
  K.pole(E, sp.mx(0), sp.my(2), { color: warn, size: 11, label: 'p = ±j2', labelDx: -58, labelDy: -18, labelColor: warn });
  K.pole(E, sp.mx(0), sp.my(-2), { color: warn, size: 11, label: '−j2', labelDx: -62, labelDy: 26, labelColor: warn });
  // sıfır z=-2.2 (mavi)
  K.zero(E, sp.mx(-2.2), sp.my(0), { color: a2, size: 10, label: 'z = −2,2 (sıfır)', labelDy: 30, labelColor: a2 });
  // yörünge parçacıkları: kutuplardan dışa yayılan mod (canlı)
  D.text(c, '× kutup: modu belirler   ○ sıfır: modu bastırır', 104, 728, { size: 15, family: 'mono', weight: 600, color: 'rgba(220,232,248,0.72)' });
  // hareketli örnekleme noktası: s = jω ekseninde gezen değerlendirme
  const wScan = 2.6 * Math.sin(E.clock * 0.7);
  D.glowDot(c, sp.mx(0), sp.my(wScan), 7, a2, 18, 1);
  D.text(c, 'jω ekseninde tarama', sp.mx(0) + 14, sp.my(wScan) - 12, { size: 13.5, family: 'mono', weight: 600, color: a2 });

  // ---- SAĞ: üç zaman cevabı
  const rx = 908, rw = 612;
  const mk = (y, title, fn, col, note) => {
    const g = chart(E, { x: rx, y, w: rw, h: 180, xMin: 0, xMax: 6, yMin: -1.5, yMax: 1.5, xTicks: 6, yTicks: 3, title, accent: col, padT: 38, padB: 42, padL: 58, padR: 20, fmtX: (v) => fmt(v, 0), fmtY: (v) => v === 0 ? '0' : fmt(v, 1) });
    refY(E, g, 0, 'rgba(255,255,255,0.2)', null, { dash: [4, 6] });
    const pts = []; for (let t = 0; t <= 6; t += 0.03) pts.push([t, fn(t)]);
    series(E, g, pts, col, { lw: 3.4, glow: 10 });
    const tc = mod(E.clock * 0.42, 1) * 6;
    cursor(E, g, tc, [{ fn, color: col, clamp: [-1.5, 1.5] }], { color: col });
    D.text(c, note, rx + 20, y + 112, { size: 0.1, color: 'transparent' });
    return g;
  };
  mk(180, 'KARARLI  p = −0,8  →  e^(−0,8t)', (t) => Math.exp(-0.8 * t), good);
  mk(376, 'KARARSIZ  p = +0,6  →  e^(+0,6t)', (t) => Math.min(1.5, 0.35 * Math.exp(0.6 * t)), bad);
  mk(572, 'SANAL EKSEN  p = ±j2  →  cos(2t)', (t) => Math.cos(2 * t), warn);
  // sağ üstte etiketler
  D.text(c, 'Kararlı: söner', rx + rw - 20, 216, { size: 14, family: 'mono', weight: 600, color: good, align: 'right' });
  D.text(c, 'Kararsız: büyür', rx + rw - 20, 412, { size: 14, family: 'mono', weight: 600, color: bad, align: 'right' });
  D.text(c, 'Marjinal: sabit genlik', rx + rw - 20, 608, { size: 14, family: 'mono', weight: 600, color: warn, align: 'right' });
}

// ---------------------------------------------------------------------------
function blockReduce(E) {
  head(E, 'Blok Diyagramı İndirgeme', 'Seri bloklar çarpılır, paralel yollar toplanır; geri besleme döngüsü G/(1+GH) olur. Karmaşık şema tek kutuya iner.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  const card = (x, y, w, h, title, col, idx) => {
    panel(E, x, y, w, h);
    pTitle(E, x + 22, y + 32, `${idx} · ${title}`, col);
    return { x, y, w, h };
  };
  // ---- 1) SERİ
  const c1 = card(80, 180, 460, 270, 'SERİ BAĞLANTI', a, '1');
  block(E, 108, 252, 120, 72, 'G₁', { color: a, size: 28 }); block(E, 292, 252, 120, 72, 'G₂', { color: a, size: 28 });
  D.arrow(c, 228, 288, 288, 288, { color: a2, lw: 2.6, head: 11 });
  D.arrow(c, 48, 288, 104, 288, { color: 'rgba(255,255,255,0.4)', lw: 2.4, head: 10 });
  D.arrow(c, 416, 288, 480, 288, { color: 'rgba(255,255,255,0.4)', lw: 2.4, head: 10 });
  flow(E, [[228, 288], [292, 288]], { color: a2, count: 3, speed: 0.32, size: 5.5, lw: 0 });
  formula(E, 'G = G₁ · G₂', c1.x + 22, 380, { size: 28, color: good });
  D.text(c, 'çıkış bir sonrakinin girişi', c1.x + 22, 418, { size: 14.5, family: 'mono', color: 'rgba(214,228,246,0.62)' });

  // ---- 2) PARALEL
  const c2 = card(560, 180, 460, 270, 'PARALEL BAĞLANTI', a2, '2');
  const sx = 598, sy = 316;
  D.arrow(c, 580, sy, 618, sy, { color: 'rgba(255,255,255,0.4)', lw: 2.4, head: 10, progress: 1 });
  sumNode(E, sx, sy, 18, { signs: [[-0.5, -0.55, '+'], [-0.5, 0.55, '+']] });
  const b1 = [668, 236], b2 = [668, 352];
  flow(E, [[sx + 18, sy], [640, sy], [640, 272], [666, 272]], { color: a2, count: 2, speed: 0.32, size: 5, lw: 2.2 });
  flow(E, [[sx + 18, sy], [640, sy], [640, 388], [666, 388]], { color: a, count: 2, speed: 0.32, size: 5, lw: 2.2 });
  block(E, 668, 236, 130, 72, 'G₁', { color: a, size: 28 }); block(E, 668, 352, 130, 72, 'G₂', { color: a2, size: 28 });
  D.arrow(c, 798, 272, 866, 272, { color: a2, lw: 2.4, head: 10 }); D.arrow(c, 798, 388, 866, 388, { color: a2, lw: 2.4, head: 10 });
  sumNode(E, 886, sy, 18, { signs: [[-0.55, -0.55, '+'], [-0.55, 0.55, '+']] });
  D.arrow(c, 904, sy, 986, sy, { color: 'rgba(255,255,255,0.4)', lw: 2.4, head: 10 });
  formula(E, 'G = G₁ + G₂', c2.x + 22, 380, { size: 28, color: good });
  D.text(c, 'aynı giriş, çıkışlar toplanır', c2.x + 22, 418, { size: 14.5, family: 'mono', color: 'rgba(214,228,246,0.62)' });

  // ---- 3) GERİ BESLEME (büyük kart)
  card(1040, 180, 480, 270, 'NEGATİF GERİ BESLEME', warn, '3');
  const gx = 1120, gy = 262;
  sumNode(E, gx, gy, 20, { signs: [[-0.6, -0.6, '+'], [-0.6, 0.6, '−']] });
  D.arrow(c, 1078, gy, gx - 22, gy, { color: 'rgba(255,255,255,0.45)', lw: 2.6, head: 10 });
  D.arrow(c, gx + 20, gy, 1196, gy, { color: a2, lw: 2.6, head: 10 });
  block(E, 1198, gy - 36, 120, 72, 'G', { color: a, size: 30, active: true, glow: 12 });
  D.arrow(c, 1320, gy, 1420, gy, { color: good, lw: 2.6, head: 11 });
  flow(E, [[gx + 20, gy], [1198, gy], [1320, gy]], { color: a2, count: 4, speed: 0.3, size: 5.5, lw: 0 });
  // geri besleme yolu H
  D.line(c, 1380, gy, 1380, gy + 88, { color: withAlpha(warn, 0.85), lw: 2.6 });
  D.line(c, 1380, gy + 88, 1292, gy + 88, { color: withAlpha(warn, 0.85), lw: 2.6 });
  block(E, 1188, gy + 56, 100, 62, 'H', { color: warn, size: 26, sub: '-H', subSize: 12 });
  D.arrow(c, 1188, gy + 88, 1132, gy + 88, { color: withAlpha(warn, 0.85), lw: 2.6, head: 10 });
  D.line(c, 1132, gy + 88, 1132, gy + 20, { color: withAlpha(warn, 0.85), lw: 2.6 });
  D.arrow(c, 1132, gy + 40, gx - 6, gy + 20, { color: withAlpha(warn, 0.85), lw: 2.6, head: 10 });
  flow(E, [[1380, gy + 2], [1380, gy + 88], [1290, gy + 88]], { color: warn, count: 3, speed: 0.24, size: 5, lw: 0 });
  formula(E, 'G / (1 + G H)', 1412, 418, { size: 30, color: '#f6f9fe', align: 'center' });

  // ---- ALT: nihai indirgeme animasyonu
  panel(E, 80, 470, 1440, 278);
  pTitle(E, 104, 502, 'KAPALI ÇEVRİM TRANSFERİ — payda 1 + G H neden kararlılığın kalbidir?', a);
  // animasyon: adım adım yer değiştiren blok zinciri (seri → tek blok → geri besleme → G/(1+GH))
  const ph = mod(E.clock * 0.16, 1);
  const chain = [['R(s)', a2], ['Σ', warm], ['G₁', a], ['G₂', a], ['H', warn]];
  // büyük denklem
  formula(E, 'T(s) =', 106, 594, { size: 38, color: '#f6f9fe' });
  formula(E, 'G', 300, 562, { size: 46, color: a, align: 'center' });
  D.line(c, 258, 584, 342, 584, { color: '#f6f9fe', lw: 3.4 });
  formula(E, '1 + G H', 300, 632, { size: 42, color: good, align: 'center' });
  D.text(c, 'payda sıfırı = kapalı çevrim kutupları → karakteristik denklem 1 + G(s)H(s) = 0', 700, 580, { size: 19, family: 'display', weight: 500, color: 'rgba(232,241,253,0.9)', maxWidth: 780 });
  D.text(c, 'Kök yer eğrisi, Bode marjı ve Nyquist ölçütü hep bu tek denklemi çözer.', 700, 612, { size: 16, family: 'mono', color: withAlpha(a2, 0.82) });
  // akış: sadeleşme hattı
  const yLine = 688;
  const nodes = [[120, 'R(s)'], [330, 'G₁ G₂ H'], [560, 'G = G₁G₂'], [820, 'G / (1 + G H)'], [1150, 'Y(s)']];
  nodes.forEach(([x, lb], i) => {
    D.panel(c, x, yLine - 28, i === 2 || i === 3 ? 240 : 170, 56, { fill: i === 3 ? withAlpha(good, 0.12) : 'rgba(255,255,255,0.04)', stroke: i === 3 ? withAlpha(good, 0.5) : 'rgba(255,255,255,0.1)', r: 12 });
    D.text(c, lb, x + (i === 2 || i === 3 ? 120 : 85), yLine + 7, { size: 21, family: 'display', weight: 600, color: i === 3 ? good : '#f2f7fe', align: 'center' });
    if (i < nodes.length - 1) {
      const nx = nodes[i + 1][0], ex = x + (i === 2 || i === 3 ? 240 : 170);
      D.arrow(c, ex + 6, yLine, nx - 6, yLine, { color: withAlpha(a2, 0.6), lw: 2.4, head: 10 });
    }
  });
  flow(E, [[300, yLine], [330, yLine], [570, yLine], [820, yLine], [1060, yLine], [1150, yLine]], { color: a2, count: 5, speed: 0.16, size: 5, lw: 0 });
  D.text(c, 'hedef', 1182, yLine + 7, { size: 15, family: 'mono', color: 'rgba(214,228,246,0.55)' });
}

export function renderCh02(E) {
  if (E.sc === 0) laplace(E);
  else if (E.sc === 1) transferFn(E);
  else if (E.sc === 2) poleZero(E);
  else blockReduce(E);
}
