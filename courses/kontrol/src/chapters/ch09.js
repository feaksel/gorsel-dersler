// Bölüm 09 — Gözlemciler ve Kestiriciler (4 sahne)
import * as K from './kit.js';
const D = K.draw;
const { TAU, clamp, lerp, withAlpha, mod, ep, fmt, panel, pTitle, chip, formula, chart, series, area, refY, refX, cursor, flow, block, sumNode, photo, head, rk4 } = K;
const warm = '#ffb86b';

// ---------------------------------------------------------------------------
function unmeasurable(E) {
  head(E, 'Durumun Tamamı Ölçülemez', 'Enkoder açıyı verir, hızı vermez. Sayısal türev gürültüyü büyütür; gözlemci modeli kullanarak ölçülemeyeni kestirir.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // ---- SOL: Kalman portresi + not
  photo(E, 'img/history/kalman.webp', 80, 180, 300, 300, { badge: 'RUDOLF E. KALMAN · 1930–2016', caption: 'Rudolf Kalman · Wikimedia Commons', alignY: 0.25 });
  D.text(c, 'Foto: Gert-Martin Greuel · CC BY-SA 2.0 DE', 80, 498, { size: 12, family: 'mono', color: 'rgba(204,220,242,0.5)' });
  panel(E, 80, 522, 300, 226);
  pTitle(E, 100, 552, 'KALMAN’IN KATKISI', a);
  D.paragraph(c, '1960’ta yayımladığı “A New Approach to Linear Filtering and Prediction Problems” ile Kalman filtresi doğdu: kontrol teorisi, olasılık ve sinyal işleme tek çatı altında birleşti.', 100, 580, 262, { size: 14, weight: 500, color: 'rgba(218,231,247,0.8)', lh: 1.5, maxLines: 5 });
  D.text(c, 'Apollo, GPS, telefon, İHA…', 100, 724, { size: 15, family: 'mono', weight: 600, color: good });

  // ---- ORTA: motor + sensör durumu
  const mx = 410, my = 180, mw = 540, mh = 330;
  panel(E, mx, my, mw, mh);
  pTitle(E, mx + 22, my + 32, 'ÖLÇÜLEN vs GİZLİ DURUM', a2);
  // motor ikonu (basit)
  const cx = mx + 112, cy = my + 142;
  D.circle(c, cx, cy, 58, { fill: 'rgba(12,20,38,0.95)', stroke: withAlpha(a, 0.8), lw: 3 });
  D.circle(c, cx, cy, 20, { fill: '#0b1222', stroke: '#eaf2fd', lw: 3 });
  D.line(c, cx, cy, cx + 44, cy - 32, { color: warm, lw: 6, cap: 'round' });
  D.glowDot(c, cx + 44, cy - 32, 6, warm, 14, 1);
  D.text(c, 'θ  (açı)', cx, cy + 88, { size: 21, family: 'display', weight: 600, color: good, align: 'center' });
  D.text(c, 'enkoderle ÖLÇÜLÜR', cx, cy + 110, { size: 13.5, family: 'mono', weight: 600, color: good, align: 'center' });
  // hız (ölçülmez)
  D.text(c, 'ω = dθ/dt  (hız)', mx + 196, my + 78, { size: 21, family: 'display', weight: 600, color: bad });
  D.text(c, 'ölçülmez → türev + gürültü', mx + 196, my + 102, { size: 13.5, family: 'mono', weight: 600, color: bad });
  // türev şeması
  D.panel(c, mx + 194, my + 118, 326, 112, { fill: withAlpha(bad, 0.07), stroke: withAlpha(bad, 0.3), r: 12 });
  D.text(c, 'θ[k] → [ (· − ·)/T ] → ω̂', mx + 212, my + 156, { size: 18, family: 'mono', weight: 600, color: '#f2f7fe' });
  D.text(c, 'gürültü T’ye bölünür', mx + 212, my + 184, { size: 14, family: 'mono', color: 'rgba(255,200,192,0.8)' });
  D.text(c, 'küçük T → büyük gürültü', mx + 212, my + 208, { size: 13.5, family: 'mono', color: 'rgba(255,200,192,0.7)' });
  // alt bilgi: gözlemci kutusu
  D.panel(c, mx + 24, my + 262, mw - 48, 62, { fill: withAlpha(good, 0.07), stroke: withAlpha(good, 0.3), r: 14 });
  D.text(c, 'GÖZLEMCİ: model + θ ölçümü → θ̂ ve ω̂ birlikte kestirilir', mx + 40, my + 288, { size: 15, family: 'display', weight: 600, color: good });
  D.text(c, 'gürültüyü filtreler, türev yerine model dinamiğini kullanır', mx + 40, my + 310, { size: 13, family: 'mono', color: 'rgba(218,231,247,0.74)' });

  // ---- SAĞ: gürültülü türev vs gözlemci
  const rx = 970, rw = 550;
  const g = chart(E, { x: rx, y: 180, w: rw, h: 316, xMin: 0, xMax: 4, yMin: -6, yMax: 6, xTicks: 4, yTicks: 4, title: 'HIZ KESTİRİMİ — sayısal türev vs gözlemci', accent: good, padT: 78, padB: 46, padL: 54, padR: 16, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 0) });
  refY(E, g, 0, 'rgba(255,255,255,0.2)', null, { dash: [4, 6] });
  const T = 0.05; const rawD = [], obsD = [], trueD = [];
  let xh = 0, wh = 0;
  const L1 = 2.2, L2 = 12;
  for (let k = 0; k < 80; k++) {
    const t = k * T;
    const y = Math.sin(1.2 * t) + 0.012 * Math.sin(k * 7.3) + 0.008 * Math.sin(k * 13.1 + 1); // ölçülen açı (gürültülü)
    const yPrev = Math.sin(1.2 * (t - T)) + 0.012 * Math.sin((k - 1) * 7.3) + 0.008 * Math.sin((k - 1) * 13.1 + 1);
    const d = k === 0 ? 0 : (y - yPrev) / T;
    // sürekli gözlemci: θ̂' = ω̂ + L1(y−θ̂), ω̂' = −0.5θ̂ − ... basit: hız kestirimi L2(y−θ̂) ile düzeltilir
    const e = y - xh;
    xh += (wh + L1 * e) * T; wh += (L2 * e) * T;
    rawD.push([t, clamp(d, -6, 6)]); obsD.push([t, clamp(wh, -6, 6)]); trueD.push([t, 1.2 * Math.cos(1.2 * t)]);
  }
  series(E, g, trueD, 'rgba(255,255,255,0.5)', { lw: 2, dash: [6, 6] });
  series(E, g, rawD, withAlpha(bad, 0.75), { lw: 1.8 });
  series(E, g, obsD, good, { lw: 3.4, glow: 10 });
  const tc = mod(E.clock * 0.32, 1) * 4;
  const iC = clamp(Math.round(tc / T), 0, 79);
  cursor(E, g, tc, [{ y: rawD[iC][1], color: bad }, { y: obsD[iC][1], color: good }], { color: a2, label: `t=${fmt(tc, 2)} sn` });
  D.text(c, '— gerçek hız', rx + 22, 240, { size: 13, family: 'mono', weight: 600, color: 'rgba(230,240,252,0.78)' });
  D.text(c, '— sayısal türev: gürültü ±6', rx + 146, 240, { size: 13, family: 'mono', weight: 600, color: bad });
  D.text(c, '— gözlemci kestirimi', rx + 366, 240, { size: 13, family: 'mono', weight: 600, color: good });

  // ---- SAĞ ALT: iki aile
  panel(E, rx, 512, rw, 236);
  pTitle(E, rx + 22, 546, 'İKİ BÜYÜK AİLE', a2);
  D.panel(c, rx + 20, 566, 246, 160, { fill: withAlpha(a, 0.08), stroke: withAlpha(a, 0.32), r: 13 });
  D.text(c, 'Luenberger', rx + 36, 602, { size: 23, family: 'display', weight: 600, color: a });
  D.paragraph(c, 'Deterministik model + ölçüm farkı. Gürültüyü istatistiksel modellemez; kutup atayarak hız–gürültü dengesi kurulur.', rx + 36, 628, 214, { size: 13.5, weight: 500, color: 'rgba(218,231,247,0.8)', lh: 1.45, maxLines: 4 });
  D.panel(c, rx + 282, 566, 248, 160, { fill: withAlpha(good, 0.08), stroke: withAlpha(good, 0.32), r: 13 });
  D.text(c, 'Kalman', rx + 298, 602, { size: 23, family: 'display', weight: 600, color: good });
  D.paragraph(c, 'Süreç ve ölçüm gürültüsünü varyanslarıyla tartar (Q, R). Belirsizliği (kovaryans) adım adım günceller: en iyi doğrusal kestirim.', rx + 298, 628, 216, { size: 13.5, weight: 500, color: 'rgba(218,231,247,0.8)', lh: 1.45, maxLines: 4 });
}

// ---------------------------------------------------------------------------
function luenberger(E) {
  head(E, 'Luenberger Gözlemcisi', 'Sistemin kopyası modeli çalıştırılır; çıktı farkı (y − ŷ) L kazancıyla kestirime eklenir. Hata A − LC ile söner.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // ---- ÜST: blok diyagramı
  panel(E, 80, 180, 1440, 240);
  pTitle(E, 104, 212, 'GÖZLEMCİ + TESİS — paralel iki model, tek ölçüm farkı', a);
  // u → Tesis (üst dal) ve Gözlemci (alt dal)
  D.text(c, 'u', 114, 277, { size: 21, family: 'display', weight: 600, color: '#f2f7fe' });
  D.arrow(c, 134, 270, 174, 270, { color: 'rgba(226,238,252,0.55)', lw: 2.6, head: 10 });
  D.circle(c, 186, 270, 4.5, { fill: '#f2f7fe' });
  D.arrow(c, 186, 270, 216, 270, { color: 'rgba(226,238,252,0.55)', lw: 2.6, head: 10 });
  block(E, 220, 236, 200, 68, 'Tesis', { sub: 'ẋ = Ax + Bu', color: good, size: 23, subSize: 12 });
  // Tesis çıkışı y → toplam
  D.arrow(c, 424, 270, 614, 270, { color: good, lw: 2.8, head: 12 });
  D.text(c, 'y = Cx', 470, 256, { size: 18, family: 'display', weight: 600, color: good });
  // Gözlemci (alt dal)
  D.line(c, 186, 274, 186, 356, { color: 'rgba(226,238,252,0.4)', lw: 2.4, dash: [6, 5] });
  D.arrow(c, 186, 356, 216, 356, { color: 'rgba(226,238,252,0.45)', lw: 2.4, head: 10, dash: [6, 5] });
  block(E, 220, 322, 280, 68, 'Gözlemci', { sub: 'x̂̇ = Ax̂ + Bu + L(y − ŷ)', color: a, size: 22, subSize: 11.5 });
  // toplam: y − ŷ
  sumNode(E, 640, 270, 20, { signs: [[-0.7, 0, '+'], [0, 0.75, '−']] });
  D.arrow(c, 660, 270, 756, 270, { color: warn, lw: 2.6, head: 11 });
  block(E, 760, 242, 94, 56, 'L', { color: warn, size: 24, sub: 'kazanç', subSize: 11 });
  // x̂ çıkışı → ŷ dalı (toplamın − girişi) ve denetleyici
  D.line(c, 504, 356, 640, 356, { color: a, lw: 2.6 });
  D.circle(c, 640, 356, 4.5, { fill: a });
  D.arrow(c, 640, 356, 640, 294, { color: a, lw: 2.6, head: 10 });
  D.text(c, 'ŷ = Cx̂', 652, 338, { size: 13.5, family: 'mono', weight: 600, color: withAlpha(warn, 0.9) });
  D.arrow(c, 644, 356, 726, 356, { color: a, lw: 2.6, head: 11 });
  D.text(c, 'x̂ (kestirilen durum → −Kx̂)', 736, 364, { size: 16.5, family: 'display', weight: 600, color: a });
  // L düzeltmesi → gözlemci (alttan)
  D.line(c, 807, 298, 807, 402, { color: withAlpha(warn, 0.8), lw: 2.4, dash: [6, 5] });
  D.line(c, 807, 402, 360, 402, { color: withAlpha(warn, 0.8), lw: 2.4, dash: [6, 5] });
  D.arrow(c, 360, 402, 360, 394, { color: withAlpha(warn, 0.8), lw: 2.4, head: 10 });
  D.text(c, 'düzeltme: L(y − ŷ)', 574, 393, { size: 13, family: 'mono', weight: 600, color: withAlpha(warn, 0.85) });
  flow(E, [[134, 270], [174, 270]], { color: good, count: 2, speed: 0.3, size: 5, lw: 0 });
  flow(E, [[424, 270], [614, 270]], { color: good, count: 4, speed: 0.26, size: 5, lw: 0 });
  flow(E, [[504, 356], [640, 356]], { color: a, count: 3, speed: 0.28, size: 5, lw: 0 });
  flow(E, [[660, 270], [756, 270]], { color: warn, count: 2, speed: 0.3, size: 5, lw: 0 });
  D.text(c, 'L kazancı, A − LC’nin kutuplarını istenen yere taşır', 1500, 212, { size: 13.5, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.7)', align: 'right' });

  // ---- SOL ALT: hata dinamiği formülleri
  panel(E, 80, 440, 520, 308);
  pTitle(E, 102, 472, 'HATA DİNAMİĞİ', a2);
  formula(E, 'e = x̂ − x', 104, 526, { size: 30, color: '#f6f9fe' });
  formula(E, 'ė = (A − LC) e', 104, 580, { size: 34, color: good });
  D.paragraph(c, 'Ölçüm farkı doğru işlenirse hata, dış girişten bağımsız olarak kendi kutuplarıyla söner. Gözlemci kutupları genelde denetleyici kutuplarından 2–5 kat hızlı seçilir; çok hızlı gözlemci gürültüyü büyütür.', 104, 618, 472, { size: 14.5, weight: 500, color: 'rgba(218,231,247,0.8)', lh: 1.5, maxLines: 5 });
  D.text(c, 'Çift kutup p:  e(t) = (c₁ + c₂ t) e^(−p t)', 104, 724, { size: 15, family: 'mono', weight: 600, color: warn });

  // ---- SAĞ ALT: hata yakınsaması grafiği
  const g = chart(E, { x: 620, y: 440, w: 900, h: 274, xMin: 0, xMax: 3, yMin: 0, yMax: 1.1, xTicks: 6, yTicks: 4, title: 'KESTİRİM HATASI |e(t)| — gözlemci kutbu p değişirken', xLabel: 'zaman (sn)', yLabel: '‖e(t)‖ / ‖e(0)‖', accent: a, padT: 46, padB: 48, fmtX: (v) => fmt(v, 1), fmtY: (v) => fmt(v, 1) });
  D.text(c, '— p = 2', 1176, 469, { size: 13, family: 'mono', weight: 600, color: bad });
  D.text(c, '— p = 6', 1254, 469, { size: 13, family: 'mono', weight: 600, color: warn });
  D.text(c, '— p = 14', 1332, 469, { size: 13, family: 'mono', weight: 600, color: good });
  const ePts = (p) => { const out = []; for (let t = 0; t <= 3; t += 0.02) out.push([t, (1 + p * t) * Math.exp(-p * t)]); return out; };
  [[2, withAlpha(bad, 0.85), 'p = 2 (yavaş)'], [6, warn, 'p = 6'], [14, good, 'p = 14 (hızlı)']].forEach(([p, col]) => series(E, g, ePts(p), col, { lw: p === 6 ? 3.4 : 2.6, glow: p === 6 ? 8 : 0, dash: p === 6 ? null : [8, 6] }));
  const tc = mod(E.clock * 0.36, 1) * 3;
  cursor(E, g, tc, [{ fn: (x) => (1 + 6 * x) * Math.exp(-6 * x), color: warn }, { fn: (x) => (1 + 14 * x) * Math.exp(-14 * x), color: good }, { fn: (x) => (1 + 2 * x) * Math.exp(-2 * x), color: bad }], { color: a2, label: `t=${fmt(tc, 2)} sn` });
  D.text(c, 'hızlı gözlemci: hata çabuk söner — ama gürültüyü de hızlı geçirir', 640, 738, { size: 13.5, family: 'mono', weight: 600, color: good });
}

// ---------------------------------------------------------------------------
function discreteObserver(E) {
  head(E, 'Ayrık Gözlemci ve Öngörücü', 'Sayısal denetleyicide gözlemci de ayrık zamanda çalışır: x̂[k+1] = A_d x̂[k] + B_d u[k] + L(y[k] − C x̂[k]).');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // ---- SOL ÜST: zaman çizelgesi
  const lx = 80, ly = 180, lw = 700, lh = 300;
  panel(E, lx, ly, lw, lh);
  pTitle(E, lx + 22, ly + 32, 'ÖRNEKLEME ZAMAN ÇİZELGESİ — güncelleyici vs öngörücü', a2);
  const tx0 = lx + 54, tx1 = lx + lw - 40, ty = ly + 152;
  D.line(c, tx0, ty, tx1, ty, { color: 'rgba(255,255,255,0.3)', lw: 2.4 });
  [0, 1, 2, 3, 4].forEach((k) => {
    const x = lerp(tx0, tx1, k / 4);
    D.line(c, x, ty - 14, x, ty + 14, { color: 'rgba(255,255,255,0.5)', lw: 2 });
    D.text(c, `k${k > 0 ? '+' + k : ''}`, x, ty + 38, { size: 16, family: 'mono', weight: 600, color: 'rgba(220,232,248,0.72)', align: 'center' });
    D.text(c, `t=${fmt(k * 0.1, 1)}`, x, ty + 60, { size: 13, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'center' });
    D.glowDot(c, x, ty, 6, k === 2 ? a : a2, 12, 1);
  });
  // öngörücü: y[k] gelince k+1 kestirilir
  D.arrow(c, lerp(tx0, tx1, 2 / 4), ty - 34, lerp(tx0, tx1, 3 / 4), ty - 34, { color: a, lw: 2.8, head: 11, curve: -0.12 });
  D.text(c, 'öngörücü: y[k] + u[k] → x̂[k+1|k]', lerp(tx0, tx1, 2.5 / 4), ty - 58, { size: 15, family: 'mono', weight: 600, color: a, align: 'center' });
  // güncelleyici: y[k+1] gelince x̂[k+1] düzeltilir (yarım adım gecikme yok)
  D.arrow(c, lerp(tx0, tx1, 3 / 4) + 6, ty + 92, lerp(tx0, tx1, 2.5 / 4), ty + 92, { color: good, lw: 2.8, head: 11, curve: 0.1 });
  D.text(c, 'güncelleyici: y[k+1] gelince x̂[k+1] düzeltilir', lerp(tx0, tx1, 2.5 / 4), ty + 124, { size: 15, family: 'mono', weight: 600, color: good, align: 'center' });
  // akan örnekleme noktası
  const kc = Math.floor(mod(E.clock * 0.6, 1) * 4.999);
  const xs = lerp(tx0, tx1, kc / 4);
  D.circle(c, xs, ty, 16 + 3 * Math.sin(E.clock * 4), { stroke: '#fff', lw: 2.2 });

  // ---- SOL ALT: formüller
  panel(E, lx, 492, lw, 256);
  pTitle(E, lx + 22, 524, 'AYRIK GÖZLEMCİ DENKLEMİ', a);
  formula(E, 'x̂[k+1] = A_d x̂[k] + B_d u[k] + L (y[k] − C x̂[k])', lx + 24, 576, { size: 26, color: '#f6f9fe' });
  formula(E, 'e[k+1] = (A_d − L C) e[k]', lx + 24, 622, { size: 28, color: good });
  D.paragraph(c, 'Kutupsal dualite: A_d − L C’nin özdeğerleri z-düzleminde birim çemberin içine yerleştirilir. Ölü zaman (deadbeat) seçimiyle hata sonlu adımda sıfırlanabilir — ama gürültü ve model hatası bu hızı cezalandırır.', lx + 24, 660, lw - 48, { size: 14, weight: 500, color: 'rgba(218,231,247,0.8)', lh: 1.44, maxLines: 3 });
  D.text(c, 'Ayrık cebirsel Riccati denklemi (DARE) → Kalman filtresi (sonraki sahne)', lx + 24, 730, { size: 14.5, family: 'mono', weight: 600, color: withAlpha(warn, 0.88) });

  // ---- SAĞ: ayrık hata yakınsaması (kökler)
  const rx = 804, rw = 716;
  const g = chart(E, { x: rx, y: 180, w: rw, h: 360, xMin: 0, xMax: 14, yMin: 0, yMax: 1.1, xTicks: 7, yTicks: 4, title: 'AYRIK HATA |e[k]| — A_d−LC özdeğeri z = 0,8 / 0,55 / 0,25', xLabel: 'örnek k', yLabel: '‖e[k]‖ / ‖e[0]‖', accent: good, padT: 92, padB: 48, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  D.text(c, '— z = 0,8 (yavaş)', rx + 22, 240, { size: 13.5, family: 'mono', weight: 600, color: bad });
  D.text(c, '— z = 0,55 (dengeli)', rx + 190, 240, { size: 13.5, family: 'mono', weight: 600, color: warn });
  D.text(c, '— z = 0,25 (hızlı)', rx + 384, 240, { size: 13.5, family: 'mono', weight: 600, color: good });
  const stems = (z, col) => { const pts = []; for (let k = 0; k <= 14; k++) { const v = Math.pow(z, k); pts.push([k, v]); D.line(c, g.mx(k), g.py1, g.mx(k), g.my(v), { color: withAlpha(col, 0.55), lw: 2 }); D.circle(c, g.mx(k), g.my(v), 5, { fill: col, stroke: '#0a1220', lw: 1.5 }); } return pts; };
  const p1 = stems(0.8, bad), p2 = stems(0.55, warn), p3 = stems(0.25, good);
  series(E, g, p1, withAlpha(bad, 0.6), { lw: 2, dash: [5, 5] }); series(E, g, p2, withAlpha(warn, 0.7), { lw: 2, dash: [5, 5] }); series(E, g, p3, withAlpha(good, 0.7), { lw: 2, dash: [5, 5] });
  const kc2 = Math.floor(mod(E.clock * 0.5, 1) * 14.001);
  D.line(c, g.mx(kc2), g.py0, g.mx(kc2), g.py1, { color: '#fff', lw: 1.8, dash: [5, 5] });
  D.text(c, `k = ${kc2}  ·  e(k)/e(0): 0,8^k=${fmt(Math.pow(0.8, kc2), 3)} · 0,55^k=${fmt(Math.pow(0.55, kc2), 3)} · 0,25^k=${fmt(Math.pow(0.25, kc2), 3)}`, rx + 22, 562, { size: 14, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.8)' });

  // ---- SAĞ ALT: z-düzlemi (kompakt özel çizim)
  panel(E, rx, 580, rw, 168);
  pTitle(E, rx + 22, 608, 'z-DÜZLEMİ — kararlılık birim çemberi', a2, { size: 14 });
  const zx = rx + 104, zy = 670, zr = 40;
  // eksenler + birim çember
  D.line(c, zx - 56, zy, zx + 56, zy, { color: 'rgba(255,255,255,0.35)', lw: 1.6 });
  D.line(c, zx, zy - 50, zx, zy + 46, { color: 'rgba(255,255,255,0.35)', lw: 1.6 });
  D.circle(c, zx, zy, zr, { fill: withAlpha(good, 0.07), stroke: withAlpha(a2, 0.85), lw: 2.4 });
  D.text(c, 'Re', zx + 46, zy + 18, { size: 12.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.65)' });
  D.text(c, 'Im', zx + 8, zy - 38, { size: 12.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.65)' });
  D.text(c, '|z| = 1', zx + 42, zy - 26, { size: 12.5, family: 'mono', weight: 600, color: a2 });
  [0.8, 0.55, 0.25].forEach((z, i) => { const col = [bad, warn, good][i]; D.glowDot(c, zx + z * zr, zy, 6, col, 10, 1); D.circle(c, zx + z * zr, zy, 6, { fill: col, stroke: '#fff', lw: 1.4 }); });
  // açıklamalar
  const tx = rx + 186;
  D.text(c, '●  z = 0,8 — yavaş sönüm', tx, 650, { size: 14, family: 'mono', weight: 600, color: bad });
  D.text(c, '●  z = 0,55 — dengeli', tx + 236, 650, { size: 14, family: 'mono', weight: 600, color: warn });
  D.text(c, '●  z = 0,25 — hızlı (gürültüye açık)', tx, 680, { size: 14, family: 'mono', weight: 600, color: good });
  D.text(c, 'Kutuplar birim çemberin içinde → hata söner.', tx, 714, { size: 14, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.75)' });
}

// ---------------------------------------------------------------------------
function kalmanScene(E) {
  head(E, 'Kalman Filtresi: Belirsizliği Tartmak', 'Öngörü (model) + düzeltme (ölçüm). Kalman kazancı, kovaryansın ölçüm gürültüsüne oranıdır: modele mi ölçüme mi güveneyim?');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // canlı R: 0.03..0.6 ; Q sabit 0.004 ; skaler sistem x_{k+1} = 0.97 x_k + w, y = x + v
  const R = 0.03 * Math.pow(20, 0.5 + 0.5 * Math.sin(E.clock * 0.3 - 0.9)); // 0.03..0.6
  const Q = 0.004, F = 0.97;
  const N = 140, DT = 0.12;
  // deterministik gürültü dizileri
  const wSeq = [], vSeq = [];
  for (let k = 0; k < N; k++) { wSeq.push(Math.sin(k * 12.99 + 0.7) * 0.5 + Math.sin(k * 5.13 + 2.1) * 0.5); vSeq.push(Math.sin(k * 9.71 + 1.3) * 0.6 + Math.sin(k * 3.77 + 0.2) * 0.4); }
  const Ppred = [], Ppost = [], Ks = [], xhat = [], xtrue = [], ymeas = [], sig = [];
  let P = 1, xh = 0, xt = 1.0;
  for (let k = 0; k < N; k++) {
    // predict
    const xPred = F * xh; const Pp = F * F * P + Q;
    // update
    const y = xt + Math.sqrt(R) * vSeq[k];
    const S = Pp + R; const Kk = Pp / S;
    xh = xPred + Kk * (y - xPred); P = (1 - Kk) * Pp;
    Ppred.push(Pp); Ppost.push(P); Ks.push(Kk); xhat.push(xh); xtrue.push(xt); ymeas.push(y); sig.push(Math.sqrt(P));
    // next true state
    xt = F * xt + Math.sqrt(Q) * wSeq[k];
  }
  const tEnd = N * DT;
  // ---- SOL ÜST: kestirim grafiği
  const g = chart(E, { x: 80, y: 180, w: 880, h: 330, xMin: 0, xMax: 10, yMin: -0.6, yMax: 1.4, xTicks: 10, yTicks: 4, title: 'ÖNGÖRÜ + DÜZELTME — Kalman kestirimi ±2σ', xLabel: 'zaman (sn)', yLabel: 'x', padT: 48, padB: 50, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  // ±2σ bandı (kestirim çevresi) çiz
  const top = [], bot = [];
  for (let k = 0; k < N; k++) { const t = k * DT; top.push([t, xhat[k] + 2 * sig[k]]); bot.push([t, xhat[k] - 2 * sig[k]]); }
  c.save(); c.beginPath(); top.forEach(([t, v], i) => (i === 0 ? c.moveTo(g.mx(t), g.my(v)) : c.lineTo(g.mx(t), g.my(v))));
  for (let i = N - 1; i >= 0; i--) c.lineTo(g.mx(bot[i][0]), g.my(bot[i][1]));
  c.closePath(); c.fillStyle = withAlpha(good, 0.16); c.fill(); c.restore();
  series(E, g, top, withAlpha(good, 0.45), { lw: 1.8, dash: [5, 5] }); series(E, g, bot, withAlpha(good, 0.45), { lw: 1.8, dash: [5, 5] });
  for (let k = 0; k < N; k += 2) D.circle(c, g.mx(k * DT), g.my(clamp(ymeas[k], -0.6, 1.4)), 3.4, { fill: withAlpha(warn, 0.65) });
  series(E, g, xtrue.map((v, k) => [k * DT, v]), 'rgba(244,248,255,0.85)', { lw: 2.2, dash: [6, 5] });
  series(E, g, xhat.map((v, k) => [k * DT, v]), good, { lw: 3.8, glow: 14 });
  const tc = mod(E.clock * 0.34, 1) * 10;
  const iC = clamp(Math.round(tc / DT), 0, N - 1);
  cursor(E, g, tc, [{ y: clamp(xhat[iC], -0.6, 1.4), color: good }, { y: clamp(xtrue[iC], -0.6, 1.4), color: '#fff' }], { color: a2, label: `t=${fmt(tc, 1)} sn · K=${fmt(Ks[iC], 2)} · σ=${fmt(sig[iC], 3)}` });
  D.text(c, '— gerçek x', 580, 209, { size: 13.5, family: 'mono', weight: 600, color: 'rgba(240,246,253,0.85)' });
  D.text(c, '— ölçüm y', 712, 209, { size: 13.5, family: 'mono', weight: 600, color: warn });
  D.text(c, '— Kalman x̂', 828, 209, { size: 13.5, family: 'mono', weight: 600, color: good });

  // ---- SOL ALT: kovaryans ve kazanç grafiği
  const g2 = chart(E, { x: 80, y: 522, w: 880, h: 226, xMin: 0, xMax: 10, yMin: 0, yMax: 1.05, xTicks: 10, yTicks: 4, title: 'KOVARYANS P ve KAZANÇ K — ilk adımlarda hızla küçülür', accent: a2, padT: 44, padB: 46, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  D.text(c, '— K', 700, 551, { size: 13.5, family: 'mono', weight: 600, color: warn });
  D.text(c, '— √P', 784, 551, { size: 13.5, family: 'mono', weight: 600, color: a2 });
  series(E, g2, Ppost.map((v, k) => [k * DT, Math.sqrt(v)]), a2, { lw: 3, glow: 8 });
  series(E, g2, Ks.map((v, k) => [k * DT, v]), warn, { lw: 3, glow: 8 });
  cursor(E, g2, tc, [{ y: Math.sqrt(Ppost[iC]), color: a2 }, { y: Ks[iC], color: warn }], { color: a, label: `σ = ${fmt(sig[iC], 3)} · K = ${fmt(Ks[iC], 3)}` });

  // ---- SAĞ ÜST: denklemler
  const rx = 984, rw = 536;
  panel(E, rx, 180, rw, 310);
  pTitle(E, rx + 22, 212, 'KALMAN DÖNGÜSÜ', a2);
  D.text(c, 'ÖNGÖRÜ (model)', rx + 24, 250, { size: 14, family: 'mono', weight: 600, color: a2, ls: 1.2 });
  formula(E, 'x̂⁻ = F x̂ + B u', rx + 24, 288, { size: 27, color: '#f6f9fe' });
  formula(E, 'P⁻ = F P Fᵀ + Q', rx + 24, 326, { size: 27, color: '#f6f9fe' });
  D.line(c, rx + 24, 348, rx + rw - 24, 348, { color: 'rgba(255,255,255,0.09)', lw: 1.4 });
  D.text(c, 'DÜZELTME (ölçüm y)', rx + 24, 376, { size: 14, family: 'mono', weight: 600, color: good, ls: 1.2 });
  formula(E, 'K = P⁻ (P⁻ + R)⁻¹', rx + 24, 412, { size: 27, color: good });
  formula(E, 'x̂ = x̂⁻ + K (y − x̂⁻)', rx + 24, 450, { size: 25, color: '#f6f9fe' });
  formula(E, 'P = (1 − K) P⁻', rx + 260, 450, { size: 23, color: 'rgba(226,238,252,0.8)' });

  // ---- SAĞ ORTA: canlı K, Q, R kartları
  panel(E, rx, 502, rw, 120);
  pTitle(E, rx + 22, 532, 'CANLI ÖDÜNLEŞİM (skaler model)', warn);
  const cards = [['R (ölçüm gürültüsü)', fmt(R, 3), bad], ['K (güven ağırlığı)', fmt(Ks[N - 1], 3), good], ['Q (süreç gürültüsü)', fmt(Q, 3), a2]];
  cards.forEach((cd, i) => {
    const x = rx + 22 + i * 168;
    D.text(c, cd[0], x, 562, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.6)' });
    D.text(c, cd[1], x, 598, { size: 29, family: 'display', weight: 600, color: cd[2] });
  });

  // ---- SAĞ ALT: sezgi
  panel(E, rx, 634, rw, 114);
  D.paragraph(c, 'R büyük → K küçük: ölçüme az güven, modele yaslan (yumuşak ama gecikmeli). Q büyük → K büyük: modele az güven, ölçüme koş (çevik ama gürültülü). Kalman bu dengeyi kendiliğinden ve her adımda yeniden kurar.', rx + 22, 662, rw - 44, { size: 13.5, weight: 500, color: 'rgba(218,231,247,0.8)', lh: 1.46, maxLines: 3 });
}

export function renderCh09(E) {
  if (E.sc === 0) unmeasurable(E);
  else if (E.sc === 1) luenberger(E);
  else if (E.sc === 2) discreteObserver(E);
  else kalmanScene(E);
}
