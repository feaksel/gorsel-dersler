// Bölüm 00 — Dijital Dünyaya Giriş (3 sahne)
import * as K from './kit.js';
const { D, C, T, TAU, clamp, lerp, ep, bt, withAlpha, mod, tag, text, panel, fpgaBoard, led, chip, stagePhoto, statCard, meter, bitStream } = K;

// ---------------------------------------------------------------------------
// s1 — Analog Dünyadan Bitlere
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, t, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Analog Dünyadan Bitlere', 'Sürekli gerilim örneklenir, kuantize edilir ve bitlere kodlanır.');
  const k1 = ep(u, 0.02, 0.14), k2 = ep(u, 0.14, 0.28), k3 = ep(u, 0.34, 0.52);

  // Sol panel: analog dalga + örnekler + basamaklı çıkış
  const P = { x: 60, y: 200, w: 980, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, 'ZAMAN ALANI — SÜREKLİ GERİLİM, ÖRNEKLER VE KOD', P.x + 22, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.4 });
  const x0 = P.x + 78, x1 = P.x + P.w - 34, w = x1 - x0, yc = P.y + 214, amp = 118;
  // Izgara
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1;
  for (let i = 0; i <= 10; i++) { const xx = x0 + (w * i) / 10; ctx.beginPath(); ctx.moveTo(xx, P.y + 52); ctx.lineTo(xx, yc + amp + 26); ctx.stroke(); }
  for (let j = -3; j <= 3; j++) { const yy = yc - (amp * j) / 3; ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x1, yy); ctx.stroke(); }
  ctx.restore();
  D.line(ctx, x0, yc, x1, yc, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  T(ctx, '+1 V', x0 - 12, yc - amp - 2, { size: 11, family: 'mono', color: C.faint, align: 'right' });
  T(ctx, '0 V', x0 - 12, yc + 4, { size: 11, family: 'mono', color: C.faint, align: 'right' });
  T(ctx, '−1 V', x0 - 12, yc + amp + 10, { size: 11, family: 'mono', color: C.faint, align: 'right' });

  // Sürekli analog dalga (kayar)
  const scroll = clock * 0.16;
  const analog = (s) => {
    const ph = s * 4.2 - scroll;
    return (Math.sin(ph * TAU) * 0.62 + Math.sin(ph * TAU * 2.37 + 1.4) * 0.2 + Math.sin(ph * TAU * 5.1 + 0.3) * 0.07);
  };
  D.plot(ctx, (s) => analog(s), { x: x0, y: yc, w, amp: -amp, color: b, lw: 2.6, samples: 420, glow: 10, alpha: 0.95 * k1 });
  T(ctx, 'analog x(t) — sonsuz olası değer', x0 + 8, P.y + 56, { size: 11.5, family: 'mono', color: withAlpha(b, 0.82 * k1) });

  // Örnekleme işaretleri ve örnek değerleri
  const N = 22;
  const step = w / N;
  const sampleShift = mod(scroll * 0.8, 1);
  for (let i = 0; i < N; i++) {
    const s = clamp((i + sampleShift) / N, 0, 1);
    const sx = x0 + s * w;
    const v = analog(s);
    const q = Math.round(v * 16) / 16;
    const sy = yc - v * amp;
    const qy = yc - q * amp;
    const hit = (i + Math.floor(clock * 1.5)) % N;
    D.line(ctx, sx, P.y + 56, sx, yc + amp + 26, { color: 'rgba(214,228,246,0.06)', lw: 1 });
    D.line(ctx, sx, yc, sx, sy, { color: withAlpha(C.amber, 0.34 * k2), lw: 1.4 });
    D.circle(ctx, sx, sy, 4.6, { fill: '#0a1220', stroke: C.amber, lw: 2, alpha: k2 });
    // kuantize seviye
    if (i % 2 === 0) D.circle(ctx, sx, qy, 2.6, { fill: withAlpha(a, 0.85 * k3) });
  }
  // Basamaklı (kuantize) çıkış
  ctx.save();
  ctx.strokeStyle = withAlpha(a, 0.9 * k3); ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.shadowColor = a; ctx.shadowBlur = 10;
  ctx.beginPath();
  let first = true;
  for (let i = 0; i < N; i++) {
    const s0 = clamp((i + sampleShift) / N, 0, 1), s1 = clamp((i + 1 + sampleShift) / N, 0, 1);
    if (s1 > 1) break;
    const q = Math.round(analog((i + 0.5 + sampleShift) / N) * 16) / 16;
    const yy = yc - q * amp;
    const sx0 = x0 + s0 * w, sx1 = x0 + s1 * w;
    if (first) { ctx.moveTo(sx0, yy); first = false; } else ctx.lineTo(sx0, yy);
    ctx.lineTo(sx1, yy);
  }
  ctx.stroke(); ctx.restore();
  T(ctx, 'kuantize basamak q(t)', x0 + 8, P.y + 84, { size: 11.5, family: 'mono', color: withAlpha(a, 0.8 * k3) });

  // Gezinen örnekleme imleci
  const curS = mod(clock * 0.24, 1);
  const curX = x0 + curS * w;
  D.line(ctx, curX, P.y + 50, curX, yc + amp + 26, { color: withAlpha('#ffffff', 0.55), lw: 1.6, dash: [4, 5] });
  D.glowDot(ctx, curX, yc - analog(curS) * amp, 5, C.amber, 14, 1);
  // Zaman ekseni etiketi
  T(ctx, 't →', x1, P.y + P.h - 14, { size: 12, family: 'mono', color: C.faint, align: 'right' });
  T(ctx, `örnekleme aralığı T_s = 1 / 44 100 s ≈ 22,7 µs`, x0, P.y + P.h - 14, { size: 11.5, family: 'mono', color: C.dim });

  // Sağ panel: ADC + canlı okuma
  const R = { x: 1062, y: 200, w: 478, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'ANALOG-DİJİTAL ÇEVİRİCİ', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.4 });
  // Mikrofon dalgası → ADC çipi → bitler
  const liveS = mod(clock * 0.24 + 0.04, 1);
  const liveV = analog(liveS);
  const code = Math.round(((liveV + 1) / 2) * 65535) & 0xffff;
  chip(ctx, R.x + 176, R.y + 58, 126, 78, { label: 'ADC', sub: '16 bit', color: b, pins: 5, pulseT: clock, alpha: 0.95 });
  D.plot(ctx, (s) => Math.sin(s * TAU * 2.4 - clock * 5) * 0.7, { x: R.x + 26, y: R.y + 96, w: 130, amp: 24, color: C.amber, lw: 2, samples: 80, alpha: 0.9 });
  T(ctx, 'x(t)', R.x + 26, R.y + 148, { size: 11, family: 'mono', color: withAlpha(C.amber, 0.7) });
  // Bit akışı
  for (let i = 0; i < 8; i++) {
    const bit = (code >> (15 - i)) & 1;
    const bx = R.x + 318 + (i % 4) * 36, by = R.y + 72 + Math.floor(i / 4) * 34;
    D.roundRect(ctx, bx, by, 28, 24, 6);
    ctx.fillStyle = bit ? withAlpha(a, 0.26) : 'rgba(255,255,255,0.04)'; ctx.fill();
    ctx.strokeStyle = bit ? withAlpha(a, 0.7) : 'rgba(255,255,255,0.14)'; ctx.lineWidth = 1.1; ctx.stroke();
    T(ctx, String(bit), bx + 14, by + 13, { size: 12, family: 'mono', weight: 700, color: bit ? '#fff' : C.faint, align: 'center', baseline: 'middle' });
  }
  T(ctx, 'MSB', R.x + 314, R.y + 150, { size: 9.5, family: 'mono', color: C.faint });
  T(ctx, '16 bitlik kod', R.x + 432, R.y + 150, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });

  // Canlı okumalar
  const rows = [
    ['Anlık gerilim', `${K.fmt(liveV * 1.65, 3)} V`, C.amber],
    ['Kuantize seviye', `${String(Math.round(((liveV + 1) / 2) * 65535)).padStart(5, ' ')} / 65536`, a],
    ['Dijital kod', `0x${code.toString(16).toUpperCase().padStart(4, '0')}`, b],
  ];
  rows.forEach(([l, v, col], i) => {
    const ry = R.y + 200 + i * 54;
    panel(ctx, R.x + 22, ry, R.w - 44, 44, { fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(col, 0.22), r: 10 });
    T(ctx, l, R.x + 36, ry + 27, { size: 11.5, family: 'mono', color: C.dim });
    T(ctx, v, R.x + R.w - 36, ry + 28, { size: 17, family: 'mono', weight: 600, color: col, align: 'right' });
  });

  // Alt kartlar
  const cards = [
    ['ÖRNEKLEME HIZI', '44,1 kHz', 'CD sesi · Nyquist 22,05 kHz', b, k1],
    ['ÇÖZÜNÜRLÜK', '16 bit', '65.536 ayrı seviye', a, k2],
    ['TEORİK SQNR', '98,1 dB', '6,02·n + 1,76 dB', C.mint, k3],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s2 — Lojik Seviyeler ve Gürültü Payı
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, t, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Lojik Seviyeler ve Gürültü Payı', 'Sıfır ve bir gerilim bantlarıdır; aradaki boşluk gürültü payıdır.');
  const k1 = ep(u, 0.02, 0.14), k2 = ep(u, 0.14, 0.3), k3 = ep(u, 0.34, 0.52);

  // Sol panel: gerilim-zaman grafiği + seviye bantları
  const P = { x: 60, y: 200, w: 900, h: 424 };
  panel(ctx, P.x, P.y, P.w, P.h);
  T(ctx, '3,3 V LVCMOS — GERİLİM BANDI VE GÜRÜLTÜLÜ SİNYAL', P.x + 22, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const vx0 = P.x + 92, vx1 = P.x + P.w - 40, vw = vx1 - vx0;
  const vTop = P.y + 62, vBot = P.y + P.h - 56, vh = vBot - vTop;
  const vToY = (v) => vBot - (clamp(v, 0, 3.6) / 3.6) * vh;
  // Bantlar
  const bands = [
    [2.4, 3.3, 'Lojik 1 · güvenli çıkış (≥ 2,4 V)', withAlpha(a, 0.14), withAlpha(a, 0.6)],
    [2.0, 2.4, 'Gürültü payı NM_H = 0,4 V', withAlpha(C.mint, 0.14), withAlpha(C.mint, 0.7)],
    [0.8, 2.0, 'Geçiş bölgesi (belirsiz)', withAlpha(C.red, 0.1), withAlpha(C.red, 0.6)],
    [0.4, 0.8, 'Gürültü payı NM_L = 0,4 V', withAlpha(C.mint, 0.14), withAlpha(C.mint, 0.7)],
    [0.0, 0.4, 'Lojik 0 · güvenli çıkış (≤ 0,4 V)', withAlpha(b, 0.14), withAlpha(b, 0.6)],
  ];
  bands.forEach(([lo, hi, label, fill, stroke]) => {
    const y1 = vToY(hi), y2 = vToY(lo);
    ctx.fillStyle = fill; ctx.fillRect(vx0, y1, vw, y2 - y1);
    D.line(ctx, vx0, y1, vx1, y1, { color: stroke, lw: 1.2, dash: [5, 5] });
  });
  // Eşik etiketleri (sağ içeri)
  const thMarks = [
    [2.0, 'V_IH = 2,0 V', C.mint], [0.8, 'V_IL = 0,8 V', C.mint], [2.4, 'V_OH = 2,4 V', a], [0.4, 'V_OL = 0,4 V', b],
  ];
  thMarks.forEach(([v, l, col], i) => {
    const yy = vToY(v);
    T(ctx, l, vx0 + 8, yy - 6, { size: 10.5, family: 'mono', weight: 600, color: col });
  });
  // Y ekseni
  for (let v = 0; v <= 3.3; v += 0.825) {
    const yy = vToY(v);
    T(ctx, `${K.fmt(v, 2)} V`, vx0 - 12, yy + 4, { size: 10.5, family: 'mono', color: C.faint, align: 'right' });
  }
  // Gürültülü sinyal: yavaş kare dalga + yüksek frekanslı deterministik parazit
  const cells = 100;
  const bitNow = (s) => (Math.floor(s * 6.4 + clock * 0.42) % 2 === 0 ? 1 : 0);
  const trace = (s) => {
    const base = bitNow(s) ? 3.08 : 0.22;
    const noise = Math.sin(clock * 11 + s * 73) * 0.13 + Math.sin(clock * 7.3 + s * 191) * 0.08 + Math.sin(clock * 3.1 + s * 31) * 0.07;
    return clamp(base + noise, 0.02, 3.28);
  };
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= cells; i++) {
    const s = i / cells, px = vx0 + s * vw, py = vToY(trace(s));
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = C.amber; ctx.lineWidth = 2.2; ctx.shadowColor = C.amber; ctx.shadowBlur = 10; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.restore();
  // Anlık okuma noktası
  const curS = mod(clock * 0.13, 1);
  const curV = trace(curS);
  const curX = vx0 + curS * vw, curY = vToY(curV);
  D.line(ctx, curX, vTop, curX, vBot, { color: 'rgba(255,255,255,0.35)', lw: 1.4, dash: [4, 5] });
  D.glowDot(ctx, curX, curY, 5, C.amber, 14, 1);
  const okHigh = curV >= 2.0, okLow = curV <= 0.8;
  const decided = okHigh ? 1 : okLow ? 0 : null;
  tag(ctx, vx1 - 12, P.y + 56, decided === null ? 'GEÇİŞ BÖLGESİ' : decided ? 'OKUNAN: 1' : 'OKUNAN: 0', {
    color: decided === null ? '#fff' : '#07101a', bg: decided === null ? C.red : decided ? a : b, size: 12, weight: 700, align: 'right', upper: true, ls: 0.6, alpha: 0.95,
  });
  T(ctx, 't →', vx1, P.y + P.h - 14, { size: 12, family: 'mono', color: C.faint, align: 'right' });

  // Sağ panel: transistör fotoğrafı + tablo
  const R = { x: 982, y: 200, w: 558, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'LOJİK AİLESİNİN KALBİ', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.3 });
  stagePhoto(E, 'img/history/transistor.webp', R.x + 22, R.y + 46, 232, 190, { badge: '1947 · BELL LABS', caption: 'İlk transistörün kopyası', alpha: k1, alignY: 0.42 });
  const info = [
    ['V_IH (min)', '2,0 V', a], ['V_IL (max)', '0,8 V', b],
    ['V_OH (min)', '2,4 V', a], ['V_OL (max)', '0,4 V', b],
    ['NM_H', '0,4 V', C.mint], ['NM_L', '0,4 V', C.mint],
  ];
  info.forEach(([l, v, col], i) => {
    const cx = R.x + 272 + (i % 2) * 136, cy = R.y + 54 + Math.floor(i / 2) * 54;
    panel(ctx, cx, cy, 128, 46, { fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(col, 0.22), r: 10 });
    T(ctx, l, cx + 11, cy + 18, { size: 10, family: 'mono', color: C.dim });
    T(ctx, v, cx + 11, cy + 36, { size: 15, family: 'mono', weight: 600, color: col });
  });
  // Canlı gerilim ölçer
  T(ctx, `anlık ${K.fmt(curV, 2)} V`, R.x + 24, R.y + 262, { size: 11.5, family: 'mono', weight: 600, color: C.amber });
  const barY = R.y + 274, barX = R.x + 24, barW = R.w - 48, barH = 26;
  panel(ctx, barX, barY, barW, barH, { fill: 'rgba(255,255,255,0.035)', stroke: 'rgba(255,255,255,0.1)', r: 8 });
  // bant sınırları bar üzerinde (0..3.3V)
  const bx = (v) => barX + (clamp(v, 0, 3.6) / 3.6) * barW;
  ctx.fillStyle = withAlpha(a, 0.4); ctx.fillRect(bx(2.4), barY + 2, bx(3.3) - bx(2.4), barH - 4);
  ctx.fillStyle = withAlpha(b, 0.4); ctx.fillRect(bx(0), barY + 2, bx(0.4) - bx(0), barH - 4);
  ctx.fillStyle = withAlpha(C.mint, 0.28); ctx.fillRect(bx(2.0), barY + 2, bx(2.4) - bx(2.0), barH - 4); ctx.fillRect(bx(0.4), barY + 2, bx(0.8) - bx(0.4), barH - 4);
  // iğne
  const nx = bx(curV);
  D.line(ctx, nx, barY - 6, nx, barY + barH + 6, { color: '#ffffff', lw: 2.4 });
  D.glowDot(ctx, nx, barY + barH / 2, 4, C.amber, 12, 1);
  // Alt küçük şema: gürültü marjı
  const my = R.y + 336;
  T(ctx, 'Gürültü payı = çıkış güvenli bandı − giriş karar eşiği', R.x + 24, my + 10, { size: 12, family: 'body', color: C.dim });
  K.meter(ctx, R.x + 24, my + 24, R.w - 48, 12, 0.4 / 0.8, { color: C.mint });
  T(ctx, '0,4 V / 0,8 V = %50 emniyet', R.x + 24, my + 58, { size: 11, family: 'mono', color: C.mint });

  // Alt kartlar
  const cards = [
    ['MANTIK AİLESİ', '3,3 V LVCMOS', 'V_IH 2,0 V · V_IL 0,8 V', a, k1],
    ['YÜKSEK GÜRÜLTÜ PAYI', 'NM_H = 0,40 V', 'V_OH 2,4 V − V_IH 2,0 V', C.mint, k2],
    ['DÜŞÜK GÜRÜLTÜ PAYI', 'NM_L = 0,40 V', 'V_IL 0,8 V − V_OL 0,4 V', b, k3],
  ];
  cards.forEach(([l, v, s, col, al], i) => statCard(ctx, 60 + i * 494, 638, 474, 104, { label: l, value: v, sub: s, color: col, alpha: 0.25 + 0.75 * al }));
}

// ---------------------------------------------------------------------------
// s3 — Neden FPGA?
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, t, u, clock, accent: a, accent2: b } = E;
  E.backdrop();
  E.header('Neden FPGA?', 'İşlemci, ASIC ve FPGA: esneklik, maliyet, hız ve tasarım süresi.');
  const k1 = ep(u, 0.02, 0.14), k2 = ep(u, 0.14, 0.3), k3 = ep(u, 0.34, 0.5), k4 = ep(u, 0.52, 0.68);

  // Sol: üç sütun karşılaştırma
  const cols = [
    { name: 'İŞLEMCİ', sub: 'CPU + yazılım', color: C.amber, bars: [0.92, 0.12, 0.34, 0.2], rows: ['Esneklik', 'Başlangıç maliyeti', 'Hız / verim', 'Tasarım süresi'], vals: ['Yüksek', 'Düşük', 'Sınırlı (sıralı)', 'Haftalar'] },
    { name: 'ASIC', sub: 'özel silikon', color: C.red, bars: [0.08, 0.95, 0.98, 0.95], rows: ['Esneklik', 'Başlangıç maliyeti', 'Hız / verim', 'Tasarım süresi'], vals: ['Yok', 'Çok yüksek', 'En yüksek', 'Aylar–yıllar'] },
    { name: 'FPGA', sub: 'yapılandırılabilir kumaş', color: a, bars: [0.9, 0.1, 0.78, 0.12], rows: ['Esneklik', 'Başlangıç maliyeti', 'Hız / verim', 'Tasarım süresi'], vals: ['Yüksek (bit akışı)', 'Düşük–orta', 'Yüksek (paralel)', 'Saatler–haftalar'] },
  ];
  const bx0 = 60, by0 = 200, bw = 316, gap = 16, bh = 424;
  cols.forEach((col, ci) => {
    const grow = ep(u, 0.04 + ci * 0.07, 0.26 + ci * 0.07);
    const x = bx0 + ci * (bw + gap);
    panel(ctx, x, by0, bw, bh, { fill: ci === 2 ? D.mix('#0a1122', a, 0.1) : 'rgba(9,15,29,0.72)', stroke: ci === 2 ? withAlpha(a, 0.5 + 0.2 * Math.sin(clock * 2)) : 'rgba(255,255,255,0.1)', r: 18 });
    T(ctx, col.name, x + 22, by0 + 40, { size: 25, family: 'display', weight: 600, color: col.color });
    T(ctx, col.sub, x + 22, by0 + 62, { size: 11.5, family: 'mono', color: C.dim });
    col.rows.forEach((rl, ri) => {
      const ry = by0 + 92 + ri * 68;
      T(ctx, rl, x + 22, ry + 12, { size: 11.5, family: 'mono', color: C.dim });
      T(ctx, col.vals[ri], x + bw - 22, ry + 12, { size: 10.8, family: 'mono', weight: 600, color: col.color, align: 'right' });
      K.meter(ctx, x + 22, ry + 22, bw - 44, 10, col.bars[ri] * grow, { color: col.color });
    });
    if (ci === 2) {
      const s = 1 + 0.04 * Math.sin(clock * 2.2);
      D.roundRect(ctx, x + bw - 116, by0 + 18, 96, 26, 8); ctx.fillStyle = withAlpha(a, 0.16); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.5); ctx.lineWidth = 1.2; ctx.stroke();
      T(ctx, 'BU DERS', x + bw - 68, by0 + 35, { size: 10.5, family: 'mono', weight: 700, color: a, align: 'center', ls: 1.2 });
    }
  });

  // Sağ panel: gerçek kart fotoğrafı + canlı kumaş
  const R = { x: 1056, y: 200, w: 484, h: 424 };
  panel(ctx, R.x, R.y, R.w, R.h);
  T(ctx, 'GERÇEK DONANIM — TANG NANO 9K', R.x + 22, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: b, ls: 1.1 });
  stagePhoto(E, 'img/history/tangnano.webp', R.x + 22, R.y + 46, 440, 178, { badge: 'GOWIN GW1NR-9', caption: 'Sipeed Tang Nano 9K · Wikimedia Commons · CC0', alpha: k2, alignY: 0.5 });
  // Mini kumaş ızgarası (canlı)
  const gx = R.x + 22, gy = R.y + 244, gw = 440, gh = 138;
  panel(ctx, gx, gy, gw, gh, { fill: 'rgba(5,10,20,0.8)', stroke: withAlpha(a, 0.22), r: 12 });
  const cols2 = 8, rows2 = 3;
  for (let r = 0; r < rows2; r++) for (let c = 0; c < cols2; c++) {
    const cw = (gw - 24) / cols2, chh = (gh - 24) / rows2;
    const tx = gx + 12 + c * cw + 3, ty = gy + 12 + r * chh + 3;
    const wv = 0.5 + 0.5 * Math.sin(clock * 2.2 + c * 0.8 + r * 1.7);
    D.roundRect(ctx, tx, ty, cw - 6, chh - 6, 4);
    ctx.fillStyle = D.mix('#0b1222', c % 3 === 0 ? b : a, 0.08 + 0.34 * wv); ctx.fill();
    ctx.strokeStyle = withAlpha(c % 3 === 0 ? b : a, 0.25 + 0.5 * wv); ctx.lineWidth = 1; ctx.stroke();
  }
  // akan darbe
  for (let i = 0; i < 3; i++) {
    const px = gx + 12 + mod(clock * 0.32 + i * 0.33, 1) * (gw - 24);
    D.glowDot(ctx, px, gy + 26 + i * 43, 4, i % 2 ? a : b, 14, 0.9);
  }

  // Alt yol haritası
  const ry = 660;
  panel(ctx, 60, 638, 1480, 104, { fill: 'rgba(9,15,29,0.72)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
  const stops = [['01–02', 'KAPILAR & BOOLEAN', a], ['03–04', 'ZAMAN & HAFIZA', C.amber], ['05–07', 'FPGA & VERILOG', b], ['08–11', 'PIPELINE & RV32I', C.mint], ['12', 'GERÇEK KART', C.pink]];
  D.line(ctx, 130, ry + 44, 1470, ry + 44, { color: 'rgba(255,255,255,0.12)', lw: 3 });
  const prog = mod(clock * 0.07, 1);
  stops.forEach(([no, l, col], i) => {
    const sx = lerp(140, 1460, i / (stops.length - 1));
    const on = prog >= i / stops.length - 0.02;
    D.circle(ctx, sx, ry + 44, 11, { fill: '#0a1220', stroke: withAlpha(col, on ? 0.95 : 0.42), lw: 2.4 });
    if (on) D.glowDot(ctx, sx, ry + 44, 4.5, col, 12, 1);
    T(ctx, no, sx, ry + 24, { size: 10, family: 'mono', weight: 600, color: withAlpha(col, on ? 0.95 : 0.55), align: 'center' });
    T(ctx, l, sx, ry + 78, { size: 11.5, family: 'mono', weight: 600, color: on ? '#f4f8ff' : C.dim, align: 'center' });
  });
  // hareketli nokta
  const dotX = lerp(140, 1460, prog);
  D.glowDot(ctx, dotX, ry + 44, 4.2, '#ffffff', 14, 0.9);
}

export function renderCh00(E) {
  const s = E.sc || E.sceneIndex || 0;
  if (s === 0) scene1(E); else if (s === 1) scene2(E); else scene3(E);
}
