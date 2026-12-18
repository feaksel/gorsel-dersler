// Bölüm 06 — Radarın Dijital Devrimi (5 sahne)
import * as D from '../engine/draw.js';
import * as R from '../engine/radar.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand, text, paragraph, panel, line, circle, glowDot, tag, arrow, plot } = D;
const { ep, sx, fade, kpi, eqBox, chip, block, cellGrid } = R;

// ===========================================================================
// SAHNE 1 — T/R Modülünün İçi
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('T/R Modülünün İçi', 'Küçük bir radar gibi çalışan tek yonga: faz kaydır, yükselt, koru ve dinle.');
  panel(ctx, 80, 196, 1440, 398, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.2), r: 18 });
  chip(ctx, 102, 224, 'GÖNDERME ZİNCİRİ (TX)', b);
  chip(ctx, 102, 446, 'ALMA ZİNCİRİ (RX)', '#6ee7a8');
  // TX blokları
  const yTx = 268, yRx = 444, bh = 68;
  block(ctx, 140, yTx, 232, bh, 'Faz kaydırıcı', 'β ile hüzme yönlendir', b, { titleSize: 15, subSize: 10.5 });
  block(ctx, 400, yTx, 232, bh, 'Zayıflatıcı', 'genlik / yan lob kontrolü', b, { titleSize: 15, subSize: 10.5 });
  block(ctx, 660, yTx, 232, bh, 'Güç yükselteci (PA)', 'GaN / GaAs MMIC', '#fbbf24', { titleSize: 15, subSize: 10.5 });
  block(ctx, 920, yTx, 232, bh, 'Sirkülatör', 'TX ↔ RX paylaşımı', '#a78bfa', { titleSize: 15, subSize: 10.5 });
  // RX blokları (sağdan sola)
  block(ctx, 920, yRx, 232, bh, 'Limitleyici', 'LNA’yı TX darbesinden koru', '#f472b6', { titleSize: 15, subSize: 10.5 });
  block(ctx, 660, yRx, 232, bh, 'LNA', 'düşük gürültülü yükselteç', '#6ee7a8', { titleSize: 15, subSize: 10.5 });
  block(ctx, 400, yRx, 232, bh, 'Faz / Genlik', 'alım hüzmesi şekillendirme', '#6ee7a8', { titleSize: 15, subSize: 10.5 });
  block(ctx, 140, yRx, 232, bh, 'Alıcı / ADC', 'sayısallaştırma', '#6ee7a8', { titleSize: 15, subSize: 10.5 });
  // anten elemanı
  const ax = 1300, ay = 388;
  line(ctx, ax - 150, yTx + bh / 2, ax - 74, yTx + bh / 2, { color: withAlpha(b, 0.5), lw: 2.2 });
  line(ctx, ax - 74, yTx + bh / 2, ax - 74, ay, { color: withAlpha(b, 0.5), lw: 2.2 });
  line(ctx, ax - 150, ay, ax - 74, ay, { color: withAlpha('#6ee7a8', 0.5), lw: 2.2 });
  line(ctx, ax - 74, ay, ax - 74, yRx + bh / 2, { color: withAlpha('#6ee7a8', 0.5), lw: 2.2 });
  line(ctx, ax - 150, yRx + bh / 2, ax - 74, yRx + bh / 2, { color: withAlpha('#6ee7a8', 0.5), lw: 2.2 });
  D.roundRect(ctx, ax - 62, ay - 44, 86, 88, 14); ctx.fillStyle = 'rgba(10,20,36,0.95)'; ctx.fill(); ctx.strokeStyle = a; ctx.lineWidth = 2.4; ctx.stroke();
  for (let k = 0; k < 2; k++) { const ph = mod(t * 0.5 + k / 2, 1); circle(ctx, ax - 20, ay, 14 + ph * 34, { stroke: withAlpha(a, (1 - ph) * 0.5), lw: 2 }); }
  glowDot(ctx, ax - 20, ay, 5, a, 12, 1);
  text(ctx, 'anten elemanı', ax - 20, ay + 78, { size: 11, family: 'mono', color: 'rgba(205,222,244,0.6)', align: 'center' });
  // bağlantı okları (TX soldan sağa)
  [376, 636, 896].forEach((x) => arrow(ctx, x, yTx + bh / 2, x + 20, yTx + bh / 2, { color: withAlpha(b, 0.65), lw: 1.8, head: 8 }));
  // RX sağdan sola
  [920, 660, 400].forEach((x) => arrow(ctx, x, yRx + bh / 2, x - 22, yRx + bh / 2, { color: withAlpha('#6ee7a8', 0.65), lw: 1.8, head: 8 }));
  // hareketli TX darbesi (üst zincir) ve RX yankısı (alt zincir)
  const txP = mod(t * 0.28, 1);
  const txX = lerp(130, 1010, clamp(txP / 0.55, 0, 1));
  if (txP < 0.56) { glowDot(ctx, txX, yTx + bh / 2, 5.5, b, 14, 1); }
  else { glowDot(ctx, ax - 20, ay, 6, b, 16, 0.9 * (1 - (txP - 0.56) / 0.1)); }
  const rxP = clamp((t * 0.28 + 0.12) % 1, 0, 1);
  if (rxP > 0.56) { const rxX = lerp(1120, 250, (rxP - 0.56) / 0.44); glowDot(ctx, rxX, yRx + bh / 2 + 34, 4.6, '#6ee7a8', 14, 0.9); }
  // açıklama etiketleri
  tag(ctx, 1190, 268, 'T/R modülü ≈ MMIC', { color: b, bg: 'rgba(7,13,24,0.85)', border: withAlpha(b, 0.3), size: 11, family: 'mono' });
  tag(ctx, 1190, 504, 'yanıt süresi: μs altı', { color: '#6ee7a8', bg: 'rgba(7,13,24,0.85)', border: withAlpha('#6ee7a8', 0.3), size: 11, family: 'mono' });

  const cards = [
    { l: 'GÖNDERME (TX)', v: 'Faz + Genlik + PA', s: 'Her eleman kendi RF gücünü üretir; PA verimi ve doğrusallığı kritik.', c: b },
    { l: 'KORUMA', v: 'Sirkülatör + Limiter', s: 'Aynı anteni TX/RX arasında paylaştırır; hassas LNA’yı yüksek güçten korur.', c: '#a78bfa' },
    { l: 'ALMA (RX)', v: 'LNA + Faz/Genlik + ADC', s: 'Çok düşük gürültüyle yükseltir; hüzme ağırlıkları analog ya da sayısal uygulanır.', c: '#6ee7a8' },
  ];
  cards.forEach((cd, i) => {
    const x = 80 + i * 488, y = 624, w = 464, h = 102;
    kpi(ctx, x, y, w, h, cd.l, cd.v, cd.s, cd.c, { valueSize: 18, alpha: ep(u, 0.1 + i * 0.12, 0.22 + i * 0.12) });
  });
}

// ===========================================================================
// SAHNE 2 — Binlerce Küçük Radar
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Binlerce Küçük Radar', 'AESA’nın gücü ölçeklenir: modül kaybı zarifçe karşılanır, hüzme görevler arasında paylaşılır.');
  // Sol: AESA yüzeyi + zaman paylaşımlı hüzme
  panel(ctx, 80, 196, 760, 424, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.2), r: 18 });
  chip(ctx, 102, 224, 'AESA YÜZEYİ — MODÜLLER VE GÖREV ZAMANLAMASI', a);
  const cols = 18, rows = 12, cw = 22, chh = 22, gx = 126, gy = 262;
  const failed = new Set([3 * cols + 4, 6 * cols + 12, 8 * cols + 7, 1 * cols + 15, 10 * cols + 9]);
  const slot = Math.floor(mod(t * 0.55, 1) * 4); // 4 görev dilimi
  const beamTargets = [{ ang: -0.5, label: 'HACİM ARAMA', c: a }, { ang: 0.25, label: 'HEDEF TAKİP', c: '#6ee7a8' }, { ang: 0.62, label: 'HASSAS TAKİP', c: b }, { ang: -0.16, label: 'AYDINLATMA', c: '#f472b6' }];
  cellGrid(ctx, gx, gy, cols, rows, cw, chh, (i, j) => {
    const idx = j * cols + i;
    if (failed.has(idx)) return { color: 'rgba(248,113,113,0.35)', stroke: 'rgba(248,113,113,0.5)' };
    const wave = 0.35 + 0.55 * Math.max(0, Math.sin(i * 0.35 + j * 0.5 - t * 2.2));
    return { color: withAlpha(a, wave), glow: wave > 0.78 ? 6 : 0 };
  });
  // hüzme (soldan sağa doğru yüzeyden çıkan)
  const bt = beamTargets[slot];
  const bx = gx + cols * (cw + 3) + 4, by = gy + rows * (chh + 3) / 2;
  R.beamWedge(ctx, bx, by, bt.ang, 0.1, 178, bt.c, { fillA: 0.2 });
  tag(ctx, gx + 18, gy + rows * (chh + 3) + 30, `aktif görev: ${bt.label}`, { color: '#07101c', bg: bt.c, size: 11, family: 'mono', weight: 700 });
  // zaman dilimi şeridi
  const stx = gx, sty = gy + rows * (chh + 3) + 50, stw = 640;
  beamTargets.forEach((b2, k) => {
    const x = stx + (stw * k) / 4;
    D.roundRect(ctx, x + 2, sty, stw / 4 - 4, 16, 5); ctx.fillStyle = k === slot ? withAlpha(b2.c, 0.85) : withAlpha(b2.c, 0.18); ctx.fill();
    text(ctx, b2.label.split(' ')[0], x + stw / 8, sty + 12, { size: 8.8, family: 'mono', weight: 600, color: k === slot ? '#07101c' : withAlpha(b2.c, 0.75), align: 'center' });
  });
  text(ctx, 'Hüzme mikrosaniyeler içinde görevler arasında atlar; arama hiç durmaz.', 102, 592, { size: 11.5, family: 'body', color: 'rgba(205,222,244,0.62)' });

  // Sağ: zarif bozulma eğrisi
  panel(ctx, 864, 196, 656, 424, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha('#6ee7a8', 0.2), r: 18 });
  chip(ctx, 886, 224, 'ZARİF BOZULMA — modül kaybı', '#6ee7a8');
  const gx2 = 930, gy2 = 276, gw2 = 548, gh2 = 210;
  line(ctx, gx2, gy2 + gh2, gx2 + gw2, gy2 + gh2, { color: 'rgba(255,255,255,0.22)', lw: 1.3 });
  line(ctx, gx2, gy2, gx2, gy2 + gh2, { color: 'rgba(255,255,255,0.22)', lw: 1.3 });
  for (let p = 0; p <= 50; p += 10) { const xx = gx2 + (p / 50) * gw2; line(ctx, xx, gy2, xx, gy2 + gh2, { color: 'rgba(255,255,255,0.05)', lw: 1 }); text(ctx, `${p}%`, xx, gy2 + gh2 + 20, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.55)', align: 'center' }); }
  [-6, -4, -2, 0].forEach((db) => { const yy = gy2 + (Math.abs(db) / 7) * gh2; line(ctx, gx2, yy, gx2 + gw2, yy, { color: 'rgba(255,255,255,0.055)', lw: 1 }); text(ctx, `${db} dB`, gx2 - 8, yy + 4, { size: 10, family: 'mono', color: 'rgba(205,222,244,0.5)', align: 'right' }); });
  text(ctx, 'modül arızası', gx2 + gw2, gy2 + gh2 + 38, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.5)', align: 'right' });
  // eğri: 10log10(1-f)
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 100; i++) { const f = (i / 100) * 0.5; const db = 10 * Math.log10(1 - f); const xx = gx2 + f * 2 * gw2, yy = gy2 + (Math.abs(db) / 7) * gh2; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = '#6ee7a8'; ctx.lineWidth = 2.8; ctx.shadowColor = '#6ee7a8'; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
  [[0.05, '-0,22 dB'], [0.10, '-0,46 dB'], [0.30, '-1,55 dB']].forEach(([f, lbl]) => {
    const xx = gx2 + f * 2 * gw2, yy = gy2 + (Math.abs(10 * Math.log10(1 - f)) / 7) * gh2;
    circle(ctx, xx, yy, 5, { fill: '#07101c', stroke: '#6ee7a8', lw: 2 }); glowDot(ctx, xx, yy, 3, '#6ee7a8', 10, 1);
    tag(ctx, xx, yy - 18 - (f === 0.1 ? 22 : 0), lbl, { color: '#052015', bg: '#6ee7a8', size: 10, align: 'center', family: 'mono', weight: 700 });
  });
  eqBox(ctx, 886, 532, 612, 70, '', 'ΔG = 10·log₁₀(1 − N_f / N)      N=1000, %5 arıza → −0,22 dB', null, a, { formulaSize: 15.5 });
  text(ctx, 'Birkaç modül kapanır, radar çalışmaya devam eder; PESA’da tek verici arızası radarı susturur.', 886, 606, { size: 10.8, family: 'body', color: 'rgba(205,222,244,0.58)', maxWidth: 610 });

  // Alt KPI
  const cards = [
    { l: 'HÜZME ATMA', v: 'μs altı', s: 'elektronik faz kontrolü', c: b },
    { l: 'ÇOKLU GÖREV', v: 'arama + takip + güdüm', s: 'zaman paylaşımı', c: a },
    { l: 'GÜVENİLİRLİK', v: 'yüksek MTBF', s: 'dağıtık T/R modülleri', c: '#6ee7a8' },
    { l: 'BEDELİ', v: 'maliyet + ısı', s: 'binlerce modül ve soğutma', c: '#f472b6' },
  ];
  cards.forEach((cd, i) => { kpi(ctx, 80 + i * 366, 640, 342, 86, cd.l, cd.v, cd.s, cd.c, { valueSize: 20, alpha: ep(u, 0.1 + i * 0.1, 0.2 + i * 0.1) }); });
}

// ===========================================================================
// SAHNE 3 — GaN, Isı ve Soğutma
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('GaN, Isı ve Soğutma', 'Daha çok güç daha çok ısı: GaN’ın vaadi, termal tasarımın imtihanıdır.');
  // Sol: GaAs vs GaN
  panel(ctx, 80, 196, 610, 424, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.2), r: 18 });
  chip(ctx, 102, 224, 'GaAs → GaN: MALZEME SIÇRAMASI', a);
  const comp = [
    { l: 'Bant aralığı (eV)', gaas: 1.42, gan: 3.4, max: 3.6, f: (v) => `${v.toFixed(2)} eV` },
    { l: 'Kırılma alanı (bağıl)', gaas: 0.4, gan: 3.3, max: 3.5, f: (v) => `${v.toFixed(1)}×` },
    { l: 'Güç yoğunluğu', gaas: 0.35, gan: 1.0, max: 1, f: (v) => (v === 0.35 ? 'orta' : 'çok yüksek') },
    { l: 'PA verimi', gaas: 0.45, gan: 0.65, max: 1, f: (v) => `%${Math.round(v * 100)}` },
    { l: 'Termal zorluk', gaas: 0.35, gan: 0.9, max: 1, f: (v) => (v < 0.5 ? 'düşük' : 'yüksek') },
  ];
  comp.forEach((c, i) => {
    const yy = 268 + i * 58;
    text(ctx, c.l, 102, yy, { size: 12.5, family: 'mono', color: 'rgba(224,236,250,0.84)' });
    // GaAs bar
    D.roundRect(ctx, 330, yy - 11, 300, 11, 4); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    D.roundRect(ctx, 330, yy - 11, 300 * clamp(c.gaas / c.max) * ep(u, 0.05 + i * 0.09, 0.25 + i * 0.09), 11, 4); ctx.fillStyle = 'rgba(148,163,184,0.7)'; ctx.fill();
    // GaN bar
    D.roundRect(ctx, 330, yy + 3, 300, 11, 4); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    const gg = ctx.createLinearGradient(330, 0, 630, 0); gg.addColorStop(0, withAlpha(a, 0.5)); gg.addColorStop(1, a);
    D.roundRect(ctx, 330, yy + 3, 300 * clamp(c.gan / c.max) * ep(u, 0.05 + i * 0.09, 0.25 + i * 0.09), 11, 4); ctx.fillStyle = gg; ctx.fill();
    text(ctx, c.f(c.gaas), 640, yy - 2, { size: 10, family: 'mono', color: 'rgba(180,195,215,0.7)', align: 'left' });
    text(ctx, c.f(c.gan), 660, yy + 13, { size: 11, family: 'mono', weight: 700, color: a, align: 'left' });
  });
  // legend
  text(ctx, '■ GaAs', 102, 586, { size: 11, family: 'mono', color: 'rgba(160,175,195,0.8)' });
  text(ctx, '■ GaN', 178, 586, { size: 11, family: 'mono', color: a });

  // Sağ: ısı akışı ve soğutma
  panel(ctx, 710, 196, 810, 424, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha('#f472b6', 0.2), r: 18 });
  chip(ctx, 732, 224, 'ISI YÜKÜ VE SOĞUTMA DÖNGÜSÜ', '#f472b6');
  // modül dizisi ısı haritası
  const hx = 748, hy = 268, hcw = 15, hch = 15;
  cellGrid(ctx, hx, hy, 14, 9, hcw, hch, (i, j) => {
    const heat = clamp(0.35 + 0.45 * Math.sin(i * 0.6 + j * 0.5 + t * 1.2) * 0.5 + 0.3 + (i === 6 && j === 4 ? 0.35 : 0), 0, 1);
    const col = heat > 0.75 ? '#f87171' : heat > 0.5 ? '#fbbf24' : '#38bdf8';
    return { color: withAlpha(col, 0.55 + heat * 0.4), glow: heat > 0.75 ? 6 : 0 };
  });
  text(ctx, 'T/R modül dizisi (sıcaklık dağılımı)', hx, hy + 9 * (hch + 3) + 20, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.55)' });
  // ısı akışı: modüller → soğuk plaka → sıvı döngü
  const cyc = 330;
  arrow(ctx, hx + 270, cyc, hx + 320, cyc, { color: '#f87171', lw: 2.6, head: 10 });
  panel(ctx, hx + 330, cyc - 56, 190, 112, { fill: 'rgba(7,13,24,0.8)', stroke: withAlpha('#f472b6', 0.35), r: 14 });
  text(ctx, 'Soğuk plaka', hx + 346, cyc - 28, { size: 13, family: 'display', weight: 600, color: '#f5f8fd' });
  text(ctx, 'sıvı soğutma (glikol-su)', hx + 346, cyc - 8, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.6)' });
  // döngü çizgisi + akan soğutucu
  D.roundRect(ctx, hx + 346, cyc + 14, 158, 8, 4); ctx.fillStyle = 'rgba(90,215,232,0.18)'; ctx.fill();
  for (let k = 0; k < 3; k++) glowDot(ctx, hx + 356 + mod(t * 0.35 + k / 3, 1) * 138, cyc + 18, 3.2, '#5ad7e8', 8, 0.8);
  // ısı eşanjörü
  panel(ctx, hx + 560, cyc - 56, 206, 112, { fill: 'rgba(7,13,24,0.8)', stroke: withAlpha('#5ad7e8', 0.35), r: 14 });
  text(ctx, 'Isı eşanjörü', hx + 576, cyc - 28, { size: 13, family: 'display', weight: 600, color: '#f5f8fd' });
  text(ctx, 'deniz suyu / hava', hx + 576, cyc - 8, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.6)' });
  for (let k = 0; k < 3; k++) { const ph = mod(t * 0.3 + k / 3, 1); arrow(ctx, hx + 592 + ph * 30, cyc + 34 + k * 10, hx + 612 + ph * 30, cyc + 34 + k * 10, { color: withAlpha('#f87171', 0.6 * (1 - ph)), lw: 2, head: 6 }); }
  arrow(ctx, hx + 524, cyc, hx + 556, cyc, { color: withAlpha('#5ad7e8', 0.7), lw: 2.4, head: 9 });

  // Sağ alt: sayısal ısı bütçesi
  panel(ctx, 732, 478, 766, 122, { fill: 'rgba(7,13,24,0.82)', stroke: withAlpha('#fbbf24', 0.25), r: 14 });
  text(ctx, 'ÖRNEK: 1000 modül × 20 W tepe, %10 görev döngüsü, %35 PA verimi', 750, 504, { size: 11.5, family: 'mono', weight: 600, color: '#fbbf24' });
  const flow = [['Tepe RF', '20 kW', b], ['Ortalama RF', '2 kW', a], ['DC giriş', '5,7 kW', '#f472b6'], ['Atık ısı', '≈ 3,7 kW', '#f87171']];
  flow.forEach((f, i) => {
    const x = 750 + i * 184, y = 522, w = 168, h = 62;
    panel(ctx, x, y, w, h, { fill: 'rgba(10,18,32,0.8)', stroke: withAlpha(f[2], 0.3), r: 10 });
    text(ctx, f[0], x + 10, y + 20, { size: 9.6, family: 'mono', color: 'rgba(205,222,244,0.58)' });
    text(ctx, f[1], x + 10, y + 47, { size: 19, family: 'mono', weight: 700, color: f[2] });
    if (i < 3) text(ctx, '→', x + w + 9, y + 38, { size: 14, family: 'mono', color: 'rgba(205,222,244,0.45)', align: 'center' });
  });
  text(ctx, 'Sıcaklık ↑ → PA kazancı ve verimi ↓ → termal tasarım RF tasarımla eşzamanlı yürütülür.', 102, 644, { size: 11.5, family: 'body', color: 'rgba(205,222,244,0.62)' });

  // Alt KPI
  const cards = [
    { l: 'NEDEN GaN?', v: 'daha çok güç / verim', s: 'aynı alanda daha uzun menzil veya daha az modül', c: a },
    { l: 'GEMİDE', v: 'sıvı soğutma', s: 'soğuk plaka + deniz suyu eşanjörü', c: '#5ad7e8' },
    { l: 'UÇAKTA', v: 'yakıt / hava', s: 'ağırlık ve hacim sınırlı termal tasarım', c: b },
  ];
  cards.forEach((cd, i) => { kpi(ctx, 80 + i * 488, 630, 464, 92, cd.l, cd.v, cd.s, cd.c, { valueSize: 21, alpha: ep(u, 0.1 + i * 0.12, 0.22 + i * 0.12) }); });
}

// ===========================================================================
// SAHNE 4 — Dijital Hüzmeleme ve Bilişsel Radar
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Dijital Hüzmeleme ve Bilişsel Radar', 'Her elemanın çıkışı sayısallaşınca hüzme bir yazılım işlemine dönüşür: aynı anda çok hüzme, adaptif boşluk.');
  // Sol: DBF konsepti
  panel(ctx, 80, 196, 780, 430, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.2), r: 18 });
  chip(ctx, 102, 224, 'DİJİTAL HÜZMELEME — eleman → ADC → yazılım', a);
  // elemanlar
  const ex = 140, ey0 = 300, N = 10, sp = 28;
  for (let k = 0; k < N; k++) {
    const yy = ey0 + k * sp;
    circle(ctx, ex, yy, 7, { fill: '#0b1526', stroke: a, lw: 1.8 });
    glowDot(ctx, ex, yy, 2.8, a, 8, 0.9);
    arrow(ctx, ex + 10, yy, ex + 62, yy, { color: withAlpha(a, 0.35), lw: 1.4, head: 6 });
    D.roundRect(ctx, ex + 64, yy - 10, 46, 20, 5); ctx.fillStyle = withAlpha(b, 0.16); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.45); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, 'ADC', ex + 87, yy + 4, { size: 8.2, family: 'mono', weight: 600, color: b, align: 'center' });
  }
  // sayısal işlemci kutusu
  panel(ctx, 300, 300, 186, 250, { fill: 'rgba(7,13,24,0.86)', stroke: withAlpha('#6ee7a8', 0.4), r: 14 });
  text(ctx, 'Sayısal hüzme', 393, 334, { size: 15, family: 'display', weight: 600, color: '#f5f8fd', align: 'center' });
  text(ctx, 'oluşturucu', 393, 354, { size: 15, family: 'display', weight: 600, color: '#f5f8fd', align: 'center' });
  text(ctx, 'y_m(t) = Σ w*ₘ,ₙ xₙ(t)', 393, 388, { size: 11, family: 'mono', color: '#6ee7a8', align: 'center' });
  // çok hüzme çıktıları
  const beams = [{ ang: -0.45, c: a, l: 'Hüzme 1' }, { ang: 0.02, c: '#6ee7a8', l: 'Hüzme 2' }, { ang: 0.42, c: b, l: 'Hüzme 3' }];
  beams.forEach((bm, i) => {
    const originX = 486, originY = 390 + i * 28;
    R.beamWedge(ctx, originX, originY, bm.ang, 0.075, 210, bm.c, { fillA: 0.18 });
    // hareketli dalga halkaları
    for (let k = 0; k < 3; k++) { const ph = mod(t * 0.4 + k / 3, 1); const d = 30 + ph * 150; const px = originX + Math.cos(bm.ang) * d, py = originY + Math.sin(bm.ang) * d; line(ctx, px + Math.sin(bm.ang) * 20, py - Math.cos(bm.ang) * 20, px - Math.sin(bm.ang) * 20, py + Math.cos(bm.ang) * 20, { color: withAlpha(bm.c, (1 - ph) * 0.55), lw: 2 }); }
    text(ctx, bm.l, originX + 150 + Math.cos(bm.ang) * 20, originY - 34 + i * 26, { size: 10.5, family: 'mono', weight: 600, color: bm.c, align: 'center' });
  });
  text(ctx, 'Aynı anda birden çok alım hüzmesi; her biri bağımsız ağırlık ve boşluk (null) ile.', 102, 608, { size: 11.5, family: 'body', color: 'rgba(205,222,244,0.62)' });

  // Sağ üst: yazılım tanımlı radar görev zamanlaması
  panel(ctx, 884, 196, 636, 250, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.2), r: 18 });
  chip(ctx, 906, 224, 'YAZILIM TANIMLI RADAR — GÖREV ZAMANLAMASI', b);
  const modes = [
    { l: 'Hacim araması', c: a }, { l: 'Çoklu takip', c: '#6ee7a8' }, { l: 'SAR / görüntüleme', c: b }, { l: 'Elektronik harp', c: '#f472b6' }, { l: 'Haberleşme', c: '#a78bfa' },
  ];
  const slotW = 566 / modes.length;
  modes.forEach((m, i) => {
    const x = 916 + i * slotW;
    const active = Math.floor(mod(t * 0.4, 1) * modes.length) === i;
    D.roundRect(ctx, x + 3, 268, slotW - 6, 108, 10); ctx.fillStyle = withAlpha(m.c, active ? 0.3 : 0.08); ctx.fill();
    ctx.strokeStyle = withAlpha(m.c, active ? 0.8 : 0.25); ctx.lineWidth = 1.3; ctx.stroke();
    for (let k = 0; k < 5; k++) { const ph = mod(t * 0.8 + k / 5 + i * 0.2, 1); circle(ctx, x + slotW / 2, 322, 10 + ph * 30, { stroke: withAlpha(m.c, (1 - ph) * (active ? 0.6 : 0.2)), lw: 1.6 }); }
    text(ctx, m.l, x + slotW / 2, 400, { size: 10.2, family: 'mono', color: active ? m.c : 'rgba(205,222,244,0.55)', align: 'center', weight: 600 });
  });
  text(ctx, 'Aynı AESA donanımı farklı dalga biçimleriyle görev değiştirir: radar, EH ve haberleşme iç içe geçer.', 906, 428, { size: 10.8, family: 'body', color: 'rgba(205,222,244,0.6)' });

  // Sağ alt: MIMO / bilişsel
  const cards = [
    { t: 'MIMO RADAR', c: a, s: 'Dik dalga biçimleriyle Nt×Nr sanal dizi; daha yüksek uzaysal çözünürlük ve parametre kestirimi.' },
    { t: 'BİLİŞSEL RADAR', c: '#6ee7a8', s: 'Spektrumu dinler; frekans, PRF, dalga biçimi ve bakış süresini ortama göre değiştirir (LJF).' },
    { t: 'ADAPTİF BOŞLUK', c: b, s: 'Karıştırıcı yönünde hüzme sıfırı; yan lobları bastırır, hedefi gürültüde korur.' },
  ];
  cards.forEach((cd, i) => {
    const x = 884 + i * 216, y = 462, w = 204, h = 164;
    panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(cd.c, 0.28), r: 15, alpha: ep(u, 0.1 + i * 0.15, 0.22 + i * 0.15) });
    chip(ctx, x + 14, y + 26, cd.t, cd.c, { size: 9.8 });
    paragraph(ctx, cd.s, x + 14, y + 58, w - 28, { size: 11.5, family: 'body', color: 'rgba(218,231,247,0.78)', lh: 1.4, maxLines: 6 });
  });

  // Alt formül
  eqBox(ctx, 80, 644, 1440, 78, '', 'DBF:  y_m(t) = Σₙ w*ₘ,ₙ · xₙ(t)   ·   Hüzme ağırlıkları yazılımla güncellenir → adaptif boşluk, çoklu alım hüzmesi', null, a, { formulaSize: 17 });
}

// ===========================================================================
// SAHNE 5 — Elektronik Kalkan: ECCM
// ===========================================================================
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Elektronik Kalkan: ECCM', 'Karıştırıcı gürültü ve hayalet üretir; radar frekans atlar, yan lobları kısar ve boşluk açar.');
  // Sol: tehdit
  panel(ctx, 80, 196, 660, 420, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha('#f87171', 0.22), r: 18 });
  chip(ctx, 102, 224, 'TEHDİT — KARIŞTIRMA VE ALDATMA', '#f87171');
  // karıştırıcı uçak
  R.jetTop(ctx, 590, 326, 0.9, '#f87171', { angle: Math.PI - 0.15 });
  for (let k = 0; k < 3; k++) { const ph = mod(t * 0.45 + k / 3, 1); line(ctx, 548, 330, 180, 300 + (k - 1) * 48, { color: withAlpha('#f87171', (1 - ph) * 0.35), lw: 2, dash: [4, 6] }); }
  tag(ctx, 590, 270, 'karıştırıcı uçak (gürültü + DRFM)', { color: '#1b0808', bg: '#f87171', size: 10.5, family: 'mono', weight: 700, align: 'center' });
  // radar
  R.shipSide(ctx, 176, 512, 0.52, a, { t, radarOn: true });
  // hayalet hedefler
  const ghosts = [[400, 356], [438, 392], [470, 346]];
  ghosts.forEach((g, i) => { const vis = Math.sin(t * 2 + i * 1.4) > 0.1; if (vis) { circle(ctx, g[0], g[1], 10, { stroke: withAlpha('#f87171', 0.55), lw: 1.6, dash: [3, 3] }); glowDot(ctx, g[0], g[1], 3.4, '#f87171', 10, 0.7); text(ctx, 'hayalet', g[0], g[1] - 16, { size: 9.5, family: 'mono', color: '#f87171', align: 'center' }); } });
  // DRFM darbesi
  panel(ctx, 102, 560, 612, 40, { fill: 'rgba(7,13,24,0.82)', stroke: withAlpha('#f87171', 0.22), r: 10 });
  text(ctx, 'Gürültü: gürültü tabanını yükseltir   ·   DRFM: sahte yankı / yanlış menzil-hız', 122, 585, { size: 10.8, family: 'mono', color: 'rgba(248,180,160,0.86)' });

  // Sağ üst: frekans atlama
  panel(ctx, 764, 196, 756, 250, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.2), r: 18 });
  chip(ctx, 786, 224, 'CEVAP 1 — FREKANS ATLAMA (frequency agility)', a);
  const fx0 = 820, fy0 = 268, fw = 664, fh = 132;
  line(ctx, fx0, fy0 + fh, fx0 + fw, fy0 + fh, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  // jammer band (geniş gürültü bandı): tekil bir bölge
  ctx.save(); ctx.fillStyle = withAlpha('#f87171', 0.12); ctx.fillRect(fx0 + fw * 0.38, fy0, fw * 0.3, fh); ctx.restore();
  text(ctx, 'karıştırıcı bandı', fx0 + fw * 0.53, fy0 + 18, { size: 10.5, family: 'mono', color: '#f87171', align: 'center' });
  // radar hop frekansları
  const hops = [0.14, 0.78, 0.26, 0.88, 0.56, 0.12, 0.72, 0.34];
  const cur = Math.floor(mod(t * 0.9, 1) * hops.length);
  hops.forEach((h, i) => {
    const x = fx0 + (i + 0.5) * (fw / hops.length);
    const y = fy0 + fh - h * fh * 0.85;
    const on = i === cur;
    line(ctx, x, fy0 + fh, x, y, { color: withAlpha(on ? a : a, on ? 0.95 : 0.28), lw: on ? 3 : 1.6 });
    glowDot(ctx, x, y, on ? 5 : 3, on ? a : withAlpha(a, 0.5), on ? 12 : 0, on ? 1 : 0.5);
    if (on) tag(ctx, x, y - 18, `Δf = ${(i + 1) * 17} MHz`, { color: '#07101c', bg: a, size: 10, align: 'center', family: 'mono', weight: 700 });
  });
  // görev süresi
  text(ctx, 'zaman →', fx0 + fw, fy0 + fh + 22, { size: 10, family: 'mono', color: 'rgba(205,222,244,0.5)', align: 'right' });
  text(ctx, 'Dar bantlı karıştırıcı tüm atlamaları takip edemez; radar temiz kanala kaçar.', 786, 440, { size: 10.8, family: 'body', color: 'rgba(205,222,244,0.6)' });

  // Sağ alt: adaptif boşluk ve diğer ECCM
  panel(ctx, 764, 462, 756, 154, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha('#6ee7a8', 0.2), r: 18 });
  chip(ctx, 786, 490, 'CEVAP 2 — KARIŞTIRICI YÖNÜNDE BOŞLUK (null)', '#6ee7a8');
  // polar pattern with null at 35°
  const pcx = 850, pcy = 580, pR = 62;
  const nullAngle = 35 * Math.PI / 180;
  R.polarPattern(ctx, pcx, pcy, pR, (th) => {
    const main = -Math.pow((th - 0.02) / 0.22, 2) * 22;
    const notch = -42 * Math.exp(-Math.pow((th - nullAngle) / 0.14, 2));
    return Math.max(-48, main + notch - 14 + (Math.abs(Math.sin(th * 8)) * 4 - 14));
  }, { color: '#6ee7a8', sweepDeg: 60, minDb: -45, rings: [-10, -20, -30, -40], lw: 2.2, angleLabels: false });
  glowDot(ctx, pcx + Math.sin(nullAngle) * pR * 0.92, pcy - Math.cos(nullAngle) * pR * 0.92, 4, '#f87171', 10, 1);
  text(ctx, 'karıştırıcı', pcx + 56, pcy - 42, { size: 10, family: 'mono', color: '#f87171' });
  const ecms = [
    ['Yan lob bastırma (SLB)', 'yardımcı antenle yan lob girişimini ayıklar'],
    ['LPI dalga biçimleri', 'düşük güç yoğunluğu, geniş bant, ESM’ce zor fark'],
    ['EMCON / pasif takip', 'radar susar, EO veya başka sensörle izler'],
  ];
  ecms.forEach((e, i) => {
    const yy = 522 + i * 30;
    circle(ctx, 986, yy - 4, 3, { fill: '#6ee7a8' });
    text(ctx, e[0], 998, yy, { size: 11.5, family: 'mono', weight: 600, color: '#f2f7fd' });
    text(ctx, e[1], 1180, yy, { size: 10.5, family: 'body', color: 'rgba(205,222,244,0.6)' });
  });

  // Alt KPI
  const cards = [
    { l: 'AESA + ECCM', v: 'frekans atlama + boşluk', s: 'hüzme çevikliği karşı tedbiri hızlandırır', c: a },
    { l: 'SİHİRLİ ÇÖZÜM YOK', v: 'ölçüm ↔ karşı ölçüm', s: 'her karıştırma tekniğinin bir bedeli vardır', c: b },
    { l: 'ANTİ-RADYASYON', v: 'EMCON + tuzak', s: 'yayın kesme, hüzme yönetimi, yem yayıcılar', c: '#f472b6' },
  ];
  cards.forEach((cd, i) => { kpi(ctx, 80 + i * 488, 632, 464, 92, cd.l, cd.v, cd.s, cd.c, { valueSize: 19, alpha: ep(u, 0.1 + i * 0.12, 0.22 + i * 0.12) }); });
}

export function renderCh06(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
