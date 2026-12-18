// Bölüm 02 — İletkenler ve Yalıtım (4 sahne)
import * as D from '../engine/draw.js';
import * as K from '../engine/kit.js';

const { TAU, clamp, lerp, ease, prog, withAlpha } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const num = (n, d = 1) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });

function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Bakır ve Kaplamaları', 'Bakır mükemmel iletkendir; ama yüzeyi oksitlenir, yumuşar ve yorulur. Kalay, gümüş ve nikel kaplama; sıcaklık, temas ve aşınma dengesini kurar.');
  const on = ep(u, 0.02, 0.14);
  // SOL: iletken demeti
  D.panel(ctx, 78, 204, 520, 508, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)', alpha: 0.4 + 0.6 * on });
  D.text(ctx, 'ÇOK TELLİ İLETKEN', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const ccx = 338, ccy = 430;
  D.circle(ctx, ccx, ccy, 156, { fill: '#2a1a0e', stroke: '#c98a4b', lw: 3, alpha: on });
  const cores = [[0, 0, 56]];
  for (let ring = 0; ring < 2; ring++) {
    const n = ring === 0 ? 6 : 12;
    const rr = ring === 0 ? 72 : 124;
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * TAU + ring * 0.35;
      cores.push([Math.cos(ang) * rr, Math.sin(ang) * rr, ring === 0 ? 31 : 24]);
    }
  }
  cores.forEach(([dx, dy, r], i) => {
    const x = ccx + dx, y = ccy + dy;
    const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.35, 2, x, y, r);
    g.addColorStop(0, '#ffe6bf'); g.addColorStop(0.5, '#e2a25f'); g.addColorStop(1, '#8e5324');
    D.circle(ctx, x, y, r, { fill: g, stroke: 'rgba(255,220,176,0.65)', lw: 1.6, alpha: on });
    D.line(ctx, x - r * 0.5, y + r * 0.12, x + r * 0.5, y - r * 0.12, { color: 'rgba(98,52,18,0.45)', lw: 2, alpha: on });
  });
  D.tag(ctx, 104, 632, 'Çok telli yapı: esneklik + titreşim dayanımı', { color: '#ffe4c4', bg: 'rgba(224,161,94,0.1)', border: 'rgba(224,161,94,0.3)', size: 10.8, alpha: on });
  D.tag(ctx, 104, 666, 'Yüksek mukavemetli bakır alaşımı (HSCA): ince kesitlerde yorulmaya direnç', { color: 'rgba(226,238,252,0.78)', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', size: 10.2, alpha: on });

  // SAĞ: kaplama kartları
  const plates = [
    { tr: 'KALAY (Sn)', temp: '150 °C', c: '#fbbf24', use: 'Ekonomik · iyi lehimlenebilirlik', note: 'Yüksek sıcaklıkta oksidasyon; ince tellerde yorulma sınırı', w: 0.58 },
    { tr: 'GÜMÜŞ (Ag)', temp: '200 °C', c: '#e2e8f0', use: 'En düşük temas direnci · yüksek iletkenlik', note: 'Kükürtlü ortamda kararma; tarnishing kontrolü', w: 0.77 },
    { tr: 'NİKEL (Ni)', temp: '260 °C', c: '#93c5fd', use: 'Yüksek sıcaklık · aşınma ve oksidasyon direnci', note: 'Daha yüksek özdirenç; lehimleme daha zor', w: 1.0 },
  ];
  plates.forEach((p, i) => {
    const x = 626, y = 204 + i * 172, w = 896, h = 154;
    const act = ep(u, 0.12 + i * 0.16, 0.26 + i * 0.16);
    ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * act;
    D.panel(ctx, x, y, w, h, { r: 20, fill: 'rgba(8,14,26,0.76)', stroke: withAlpha(p.c, 0.14 + 0.38 * act), lw: 1.4 + act * 0.6 });
    // kaplama halkası örneği
    D.circle(ctx, x + 72, y + h / 2, 36, { fill: '#1b2434', stroke: withAlpha(p.c, 0.75), lw: 8 });
    D.circle(ctx, x + 72, y + h / 2, 20, { fill: 'rgba(224,161,94,0.75)' });
    D.text(ctx, p.tr, x + 132, y + 54, { size: 24, family: 'display', weight: 600, color: '#f6f9fe' });
    D.tag(ctx, x + 132, y + 88, p.temp, { color: '#07101b', bg: p.c, size: 12, weight: 700, ls: 0.4 });
    D.text(ctx, p.use, x + 132, y + 118, { size: 13, color: 'rgba(222,234,249,0.82)' });
    D.text(ctx, p.note, x + 132, y + 138, { size: 11.5, color: 'rgba(206,222,244,0.52)' });
    // sıcaklık barı
    const bx = x + 530, bw = 338, by = y + 78;
    D.roundRect(ctx, bx, by, bw, 10, 5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    const gg = ctx.createLinearGradient(bx, 0, bx + bw, 0); gg.addColorStop(0, '#38bdf8'); gg.addColorStop(0.5, '#fbbf24'); gg.addColorStop(1, '#fb7185');
    D.roundRect(ctx, bx, by, bw * p.w * (0.35 + 0.65 * act), 10, 5); ctx.fillStyle = gg; ctx.fill();
    D.text(ctx, '0 °C', bx, by + 28, { size: 9.5, family: 'mono', color: 'rgba(200,218,242,0.45)' });
    D.text(ctx, '300 °C', bx + bw, by + 28, { size: 9.5, family: 'mono', color: 'rgba(200,218,242,0.45)', align: 'right' });
    D.text(ctx, `sıcaklık sınıfı  ${p.temp}`, bx + bw, by - 22, { size: 11, family: 'mono', weight: 600, color: p.c, align: 'right' });
    ctx.restore();
  });
  // alt not
  D.tag(ctx, 800, 724, 'Kaplama; kontak yüzeyi, krimp prosesi ve ortamla uyumlu seçilmelidir.', { color: 'rgba(226,238,252,0.8)', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', size: 11, align: 'center', alpha: ep(u, 0.55, 0.7) });
}

function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('AWG, Kesit ve Akım', 'Numara küçüldükçe kesit büyür: her 3 numara ≈ 2× kesit, her 10 numara ≈ 10× kesit. Doğru kesit; ısı ve gerilim düşümü sınırlarının kesişimidir.');
  // SOL: ölçekli kesitler
  D.panel(ctx, 78, 204, 708, 508, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'İLETKEN KESİTLERİ (ORANTILI)', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const wires = [
    ['28', 0.32, '#94a3b8', '0.213 Ω/m'], ['24', 0.511, '#a8b6ca', '0.084 Ω/m'], ['20', 0.812, '#e0a15e', '0.033 Ω/m'],
    ['16', 1.29, '#e0a15e', '0.013 Ω/m'], ['12', 2.05, '#fbbf24', '0.0052 Ω/m'], ['8', 3.26, '#fb7185', '0.0021 Ω/m'],
  ];
  const baseX = 148, baseY = 660;
  wires.forEach(([awg, d, c, res], i) => {
    const r = d * 25.5;
    const x = 148 + i * 106;
    const ap = ep(u, 0.04 + i * 0.05, 0.18 + i * 0.05);
    ctx.save(); ctx.globalAlpha = ap;
    // insulation ring
    D.circle(ctx, x, baseY - r - 14, r + 8, { fill: 'rgba(20,32,52,0.9)', stroke: withAlpha(c, 0.55), lw: 1.8 });
    const g = ctx.createRadialGradient(x - r * 0.3, baseY - r * 0.6, 2, x, baseY - r, r);
    g.addColorStop(0, '#ffe2bb'); g.addColorStop(0.6, c); g.addColorStop(1, '#6b4a22');
    D.circle(ctx, x, baseY - r - 14, r, { fill: g });
    D.text(ctx, `AWG ${awg}`, x, baseY + 22, { size: 13.5, family: 'mono', weight: 700, color: '#f0f6ff', align: 'center' });
    D.text(ctx, res, x, baseY + 42, { size: 10, family: 'mono', color: 'rgba(204,224,246,0.55)', align: 'center' });
    ctx.restore();
  });
  D.text(ctx, 'Sıcaklıkla direnç artar:  R(T) = R₂₀ · [1 + 0,00393 · (T − 20 °C)]', 102, 706, { size: 12, family: 'mono', weight: 500, color: 'rgba(218,232,249,0.74)' });

  // SAĞ: AWG kuralları ve derating zinciri
  D.panel(ctx, 812, 204, 710, 508, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'AWG ÖLÇEĞİ VE TASARIM AKIMI', 836, 236, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.2 });
  D.text(ctx, 'd = 0,127 × 92^((36 − AWG)/39)  mm', 836, 286, { size: 20, family: 'display', weight: 600, color: '#f5f9fe' });
  // kural kartları
  const rules = [
    ['+3 AWG', 'kesit ≈ 2×', 'direnç ≈ ½', b], ['+10 AWG', 'kesit ≈ 10×', 'direnç ≈ 1/10', '#c084fc'],
    ['+6 AWG', 'çap ≈ 2×', 'ağırlık ≈ 4×', a],
  ];
  rules.forEach(([k, l1, l2, c], i) => {
    const x = 836 + i * 222;
    D.panel(ctx, x, 316, 206, 92, { r: 14, fill: 'rgba(255,255,255,0.032)', stroke: withAlpha(c, 0.26) });
    D.text(ctx, k, x + 14, 346, { size: 15, family: 'mono', weight: 700, color: c });
    D.text(ctx, l1, x + 14, 370, { size: 12, color: 'rgba(224,236,250,0.82)' });
    D.text(ctx, l2, x + 14, 390, { size: 12, color: 'rgba(210,226,246,0.56)' });
  });
  // derating zinciri
  D.text(ctx, 'SERBEST HAVA AKIMINDAN TASARIM AKIMINA', 836, 448, { size: 10.5, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const factors = [
    ['SERBEST HAVA', 'I_base (AWG, ΔT)', b],
    ['× ORTAM SICAKLIĞI', '150 / 200 / 260 °C', '#93c5fd'],
    ['× DEMET', 'tel sayısı + yük oranı', '#c084fc'],
    ['× İRTİFA', 'hava yoğunluğu ↓', a],
    ['× GÜVENLİK', 'marj + sigorta uyumu', '#6ee7a8'],
  ];
  factors.forEach(([ti, su, c], i) => {
    const ap = ep(u, 0.16 + i * 0.09, 0.28 + i * 0.09);
    if (i > 0) {
      const px = 836 + i * 132 - 12;
      D.arrow(ctx, px - 14, 506, px + 4, 506, { color: withAlpha(c, 0.7), lw: 2, head: 7, alpha: ap });
    }
    ctx.save(); ctx.globalAlpha = ap;
    D.panel(ctx, 836 + i * 132, 472, 122, 68, { r: 12, fill: 'rgba(255,255,255,0.035)', stroke: withAlpha(c, 0.32) });
    D.text(ctx, ti, 836 + i * 132 + 10, 496, { size: 9.2, family: 'mono', weight: 700, color: c, ls: 0.4 });
    D.text(ctx, su, 836 + i * 132 + 10, 516, { size: 9.3, family: 'mono', weight: 500, color: 'rgba(212,227,247,0.68)' });
    ctx.restore();
  });
  // sonuç
  D.panel(ctx, 836, 566, 662, 120, { r: 16, fill: 'rgba(246,182,78,0.06)', stroke: 'rgba(246,182,78,0.28)' });
  D.text(ctx, 'I_tasarım  ≤  I_base · k_sıcaklık · k_demet · k_irtifa · k_güvenlik', 856, 604, { size: 15.4, family: 'mono', weight: 600, color: '#fff3dc' });
  D.text(ctx, 'Örnek gösterge: 32 telli tam yüklü demette toplam derating 0,28 mertebesine düşebilir;', 860, 634, { size: 12, color: 'rgba(240,230,212,0.76)' });
  D.text(ctx, '60.000 ft’de ısı atma belirgin biçimde azalır. Kesin değerler SAE AS50881 / AIR6540’tadır.', 860, 654, { size: 12, color: 'rgba(240,230,212,0.56)' });
}

function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Yalıtım Aileleri', 'PVC’den PTFE’ye, ETFE’den poliimide: yalıtım yalnızca elektriği değil; ısıyı, alevi, aşınmayı ve kimyasalı da durdurur.');
  // sıcaklık ekseni
  const axisY = 694, ax0 = 110, ax1 = 1490;
  const xOf = (temp) => lerp(ax0, ax1, clamp(temp / 300, 0, 1));
  D.line(ctx, ax0, axisY, ax1, axisY, { color: 'rgba(255,255,255,0.25)', lw: 1.6 });
  for (let temp = 0; temp <= 300; temp += 50) {
    const x = xOf(temp);
    D.line(ctx, x, axisY - 6, x, axisY + 6, { color: 'rgba(255,255,255,0.28)', lw: 1.4 });
    D.text(ctx, `${temp} °C`, x, axisY + 24, { size: 10.5, family: 'mono', color: 'rgba(206,224,246,0.55)', align: 'center' });
  }
  const fams = [
    { name: 'PVC', en: 'Polivinil klorür', lo: 0, hi: 105, c: '#94a3b8', pros: 'Ucuz, esnek, kolay işlenir', cons: 'Alev/duman, sıcaklık sınırı; uçuş kablajında yaygın değil' },
    { name: 'ETFE / XL-ETFE', en: 'Etilen-tetrafloroetilen', lo: 150, hi: 200, c: '#34d399', pros: 'Hafif, ince cidar, aşınmaya dirençli', cons: '260 °C sınıfına çıkmaz; kimyasal direnci PTFE’den az' },
    { name: 'PTFE', en: 'Politetrafloroetilen', lo: 200, hi: 260, c: '#5ad7e8', pros: 'Kimyasal direnç, düşük kayıp, geniş sıcaklık', cons: 'Soğuk akma (cold flow), ağırlık, işleme özeni' },
    { name: 'POLİİMİD', en: 'Kapton film', lo: 200, hi: 240, c: '#f472b6', pros: 'Çok ince, hafif, yüksek sıcaklık', cons: 'Nem + hasarla arc tracking riski; kırılganlık', warn: true },
    { name: 'PTFE / POLİİMİD', en: 'TKT kompozit', lo: 200, hi: 260, c: '#c084fc', pros: 'Hafiflik + dış PTFE koruması', cons: 'Maliyet; doğru sıyırma ve üretici onayı' },
  ];
  const cw = 266, gap = 14, xStart = 112;
  fams.forEach((f, i) => {
    const x = xStart + i * (cw + gap), y = 204, h = 416;
    const ap = ep(u, 0.03 + i * 0.11, 0.16 + i * 0.11);
    ctx.save(); ctx.globalAlpha = 0.32 + 0.68 * ap;
    D.panel(ctx, x, y, cw, h, { r: 20, fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(f.c, 0.12 + 0.4 * ap), lw: 1.5 });
    // kablo halka ikonu
    K.concentric(ctx, x + cw / 2, y + 82, [
      { r: 42, fill: withAlpha(f.c, 0.16), stroke: f.c, lw: 3 },
      { r: 27, fill: '#0b1424', stroke: withAlpha(f.c, 0.5), lw: 2 },
      { r: 12, fill: '#e0a15e', stroke: '#ffe2bb', lw: 1.4 },
    ], { alpha: 0.5 + 0.5 * ap });
    if (f.warn) {
      D.circle(ctx, x + cw - 30, y + 30, 12, { fill: 'rgba(251,113,133,0.2)', stroke: '#fb7185', lw: 1.6 });
      D.text(ctx, '!', x + cw - 30, y + 36, { size: 15, weight: 800, color: '#fb7185', align: 'center' });
    }
    D.text(ctx, f.name, x + cw / 2, y + 154, { size: 19, family: 'display', weight: 600, color: '#f6f9fe', align: 'center' });
    D.text(ctx, f.en, x + cw / 2, y + 176, { size: 10.8, family: 'mono', color: 'rgba(206,224,246,0.5)', align: 'center' });
    // sıcaklık barı
    const t0 = xOf(f.lo), t1 = xOf(f.hi);
    D.line(ctx, x + 20, y + 198, x + cw - 20, y + 198, { color: 'rgba(255,255,255,0.08)', lw: 5 });
    D.line(ctx, Math.max(x + 20, t0), y + 198, Math.min(x + cw - 20, t1), y + 198, { color: f.c, lw: 5 });
    D.text(ctx, `${f.lo}–${f.hi} °C`, x + cw / 2, y + 222, { size: 11.5, family: 'mono', weight: 700, color: f.c, align: 'center' });
    D.text(ctx, '+ ' + f.pros, x + 18, y + 264, { size: 12.4, weight: 600, color: '#b9f4d9', maxWidth: cw - 36 });
    D.paragraph(ctx, f.cons, x + 18, y + 292, cw - 36, { size: 12, color: 'rgba(255,196,202,0.82)', lh: 1.5, maxLines: 3 });
    ctx.restore();
  });
  // alt AS22759 örnekleri
  const chips = ['M22759/11 · PTFE · Ag · 200 °C', 'M22759/12 · PTFE · Ni · 260 °C', 'M22759/16 · ETFE · Sn · 150 °C', 'M22759/32 · XL-ETFE · 150 °C', 'M22759/33 · XL-ETFE · HSCA · 200 °C', 'M22759/86 · PTFE/Poliimid · 200 °C'];
  D.text(ctx, 'AS22759 AİLESİNDEN ÖRNEKLER', 110, 644, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  let cx = 110, cy = 658;
  chips.forEach((c, i) => {
    const ap = ep(u, 0.5 + i * 0.05, 0.62 + i * 0.05);
    const w = D.measureTag(ctx, c, { size: 10.2, padX: 10 }) + 4;
    if (cx + w > 1500) { cx = 110; cy += 30; }
    D.tag(ctx, cx, cy, c, { color: '#e6f0fd', bg: 'rgba(255,255,255,0.045)', border: 'rgba(255,255,255,0.12)', size: 10.2, padX: 10, padY: 5, alpha: ap });
    cx += w + 8;
  });
}

function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Alev, Duman, Toksisite, Gaz Çıkışı', 'Malzeme seçimi yalnızca elektriksel değildir: alev, duman, toksik gaz ve vakumda gaz çıkışı da kablonun görevi kadar kritiktir.');
  const onL = ep(u, 0.02, 0.14), onR = ep(u, 0.16, 0.3);

  // SOL: alev / duman / toksisite testi
  D.panel(ctx, 78, 204, 704, 508, { r: 22, fill: 'rgba(24,14,10,0.55)', stroke: 'rgba(251,146,60,0.24)', alpha: 0.45 + 0.55 * onL });
  D.text(ctx, 'YANICILIK · DUMAN · TOKSİSİTE', 102, 236, { size: 11, family: 'mono', weight: 600, color: '#fb923c', ls: 1.2 });
  D.text(ctx, 'FAR 25.853 / kabin içi malzeme testleri', 758, 236, { size: 10.5, family: 'mono', color: 'rgba(255,220,196,0.5)', align: 'right' });
  // yakma odası
  D.panel(ctx, 124, 286, 260, 226, { r: 14, fill: 'rgba(8,10,16,0.9)', stroke: 'rgba(255,255,255,0.1)' });
  D.text(ctx, 'ALEV YAYILIMI', 144, 314, { size: 10, family: 'mono', weight: 600, color: '#fb923c', ls: 1 });
  // kablo örneği yatay
  K.cableSeg(ctx, 170, 452, 330, 452, { color: '#1e2c44', core: '#e0a15e', w: 16, strands: 5, alpha: onL });
  // alev
  const fl = 0.85 + 0.15 * Math.sin(t * 9);
  ctx.save(); ctx.globalAlpha = onL;
  const fg = ctx.createLinearGradient(0, 470, 0, 350);
  fg.addColorStop(0, 'rgba(251,146,60,0.95)'); fg.addColorStop(0.55, 'rgba(250,204,21,0.85)'); fg.addColorStop(1, 'rgba(250,204,21,0)');
  ctx.fillStyle = fg; ctx.beginPath(); ctx.moveTo(222, 448); ctx.bezierCurveTo(196, 420, 256, 396, 232, 356 * 1 + (1 - fl) * 12); ctx.bezierCurveTo(272, 392, 304, 408, 290, 448); ctx.closePath(); ctx.fill();
  ctx.restore();
  D.text(ctx, 'kablo', 250, 492, { size: 10.5, family: 'mono', color: 'rgba(224,236,250,0.6)', align: 'center' });
  // duman
  ctx.save(); ctx.globalAlpha = onL * 0.75;
  for (let i = 0; i < 7; i++) {
    const ph = (t * 0.22 + i / 7) % 1;
    D.circle(ctx, 284 + Math.sin(i * 2 + t) * 12 + ph * 26, 356 - ph * 46, 12 + ph * 18, { fill: withAlpha('#cbd5e1', (1 - ph) * 0.16) });
  }
  ctx.restore();
  // sağ taraf: 3 test kartı
  const tests = [
    ['ALEV YAYILIMI', 'alev yayılma hızı / sönme', 0.68, '#fb923c'],
    ['DUMAN YOĞUNLUĞU', 'optik geçirgenlik (Dmax)', 0.48, '#94a3b8'],
    ['TOKSİK GAZ', 'CO, HCl, HCN, HF vb.', 0.36, '#f472b6'],
  ];
  tests.forEach(([ti, su, val, c], i) => {
    const x = 424, y = 292 + i * 92, w = 326, h = 76;
    const ap = ep(u, 0.08 + i * 0.08, 0.2 + i * 0.08);
    ctx.save(); ctx.globalAlpha = ap;
    D.panel(ctx, x, y, w, h, { r: 14, fill: 'rgba(8,14,24,0.8)', stroke: withAlpha(c, 0.3) });
    D.text(ctx, ti, x + 16, y + 26, { size: 11, family: 'mono', weight: 700, color: c, ls: 0.7 });
    D.text(ctx, su, x + 16, y + 46, { size: 11.5, color: 'rgba(218,232,248,0.68)' });
    D.roundRect(ctx, x + 16, y + 56, w - 32, 6, 3); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    D.roundRect(ctx, x + 16, y + 56, (w - 32) * val, 6, 3); ctx.fillStyle = withAlpha(c, 0.85); ctx.fill();
    ctx.restore();
  });
  D.tag(ctx, 104, 648, 'Kabin içi kablo, kılıf, boru, bağ ve etiketler birlikte değerlendirilir.', { color: '#ffe7d4', bg: 'rgba(251,146,60,0.1)', border: 'rgba(251,146,60,0.3)', size: 11, alpha: onL });

  // SAĞ: vakum outgassing
  D.panel(ctx, 812, 204, 710, 508, { r: 22, fill: 'rgba(8,16,32,0.62)', stroke: 'rgba(90,215,232,0.24)', alpha: 0.45 + 0.55 * onR });
  D.text(ctx, 'VAKUM OUTGASSING · ASTM E595', 836, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  D.text(ctx, '125 °C · <7×10⁻³ Pa · 24 saat', 1498, 236, { size: 10.5, family: 'mono', color: 'rgba(200,238,248,0.6)', align: 'right' });
  // vakum odası
  const chX = 846, chY = 270, chW = 310, chH = 178;
  D.panel(ctx, chX, chY, chW, chH, { r: 16, fill: 'rgba(4,11,22,0.9)', stroke: withAlpha(b, 0.42), lw: 1.6 });
  D.text(ctx, 'VAKUM ODASI', chX + 16, chY + 24, { size: 9.8, family: 'mono', weight: 600, color: b, ls: 1.1 });
  // numune
  D.roundRect(ctx, chX + 34, chY + 88, 64, 46, 8); ctx.fillStyle = '#1c2d49'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.7); ctx.lineWidth = 1.6; ctx.stroke();
  D.text(ctx, 'N', chX + 66, chY + 116, { size: 16, family: 'display', weight: 600, color: '#bfeaf4', align: 'center' });
  D.text(ctx, '125 °C', chX + 66, chY + 154, { size: 10.5, family: 'mono', weight: 700, color: '#fb923c', align: 'center' });
  // toplayıcı
  D.roundRect(ctx, chX + 210, chY + 54, 16, 100, 6); ctx.fillStyle = '#3b82f6'; ctx.fill();
  D.text(ctx, '25 °C', chX + 218, chY + 170, { size: 10.5, family: 'mono', weight: 700, color: b, align: 'center' });
  D.text(ctx, 'toplayıcı', chX + 218, chY + 44, { size: 9.8, family: 'mono', color: 'rgba(200,238,248,0.62)', align: 'center' });
  // uçucu moleküller
  for (let i = 0; i < 14; i++) {
    const ph = (t * 0.22 + i / 14) % 1;
    const sx = chX + 104 + (i % 4) * 4, sy = chY + 106 + ((i * 7) % 26) - 13;
    const ex = chX + 208, ey = chY + 104 + ((i * 11) % 76) - 38;
    const px = lerp(sx + (i % 3) * 8, ex, ph), py = lerp(sy, ey, ph) + Math.sin(i + t * 2) * 6;
    D.circle(ctx, px, py, 2.2 + (i % 3) * 0.9, { fill: withAlpha(i % 3 ? '#7dd3fc' : '#fbbf24', 0.45 + 0.45 * Math.sin(ph * Math.PI)), alpha: onR });
  }
  // metrikler
  const mX = 1184, mW = 312;
  D.panel(ctx, mX, 270, mW, 84, { r: 14, fill: 'rgba(255,255,255,0.035)', stroke: 'rgba(255,255,255,0.09)' });
  D.text(ctx, 'TML · Toplam Kütle Kaybı', mX + 16, 296, { size: 11, family: 'mono', weight: 600, color: '#e8f4ff' });
  D.text(ctx, '≤ %1,0', mX + mW - 16, 298, { size: 21, family: 'display', weight: 600, color: '#6ee7a8', align: 'right' });
  D.roundRect(ctx, mX + 16, 322, mW - 32, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  D.roundRect(ctx, mX + 16, 322, (mW - 32) * 0.36, 8, 4); ctx.fillStyle = '#6ee7a8'; ctx.fill();
  D.panel(ctx, mX, 366, mW, 84, { r: 14, fill: 'rgba(255,255,255,0.035)', stroke: 'rgba(255,255,255,0.09)' });
  D.text(ctx, 'CVCM · Yoğuşabilen Uçucu', mX + 16, 392, { size: 11, family: 'mono', weight: 600, color: '#e8f4ff' });
  D.text(ctx, '≤ %0,10', mX + mW - 16, 394, { size: 21, family: 'display', weight: 600, color: '#6ee7a8', align: 'right' });
  D.roundRect(ctx, mX + 16, 418, mW - 32, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  D.roundRect(ctx, mX + 16, 418, (mW - 32) * 0.22, 8, 4); ctx.fillStyle = '#5ad7e8'; ctx.fill();
  // formüller
  D.text(ctx, 'TML = (m_i − m_f) / m_i × 100', 846, 496, { size: 14.5, family: 'mono', weight: 600, color: '#f3f8ff' });
  D.text(ctx, 'CVCM = (m_c − m_ci) / m_i × 100', 846, 524, { size: 14.5, family: 'mono', weight: 600, color: '#f3f8ff' });
  D.text(ctx, 'NASA-STD-6016C: TML değerlendirmesinde WVR düşülür; kritik optik yüzeylerde daha sıkı sınırlar uygulanır.', 846, 558, { size: 11.5, color: 'rgba(204,232,246,0.68)', maxWidth: 648 });
  D.tag(ctx, 846, 606, 'ECSS-Q-ST-70-02 · RML < %1,0  ·  CVCM < %0,10', { color: '#d6f4fb', bg: 'rgba(90,215,232,0.09)', border: 'rgba(90,215,232,0.3)', size: 11 });
  D.tag(ctx, 846, 642, 'Kirli bir yüzey: optik mercek, sensör ve güneş paneli', { color: 'rgba(214,240,250,0.75)', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', size: 10.5 });
  D.tag(ctx, 846, 678, 'Saf kalay kaplama → tin whisker riski; yüksek güvenilirlikte kaçınılır', { color: '#ffe4c4', bg: 'rgba(251,146,60,0.09)', border: 'rgba(251,146,60,0.28)', size: 10.5 });
  D.tag(ctx, 800, 732, 'Elektriksel performans tek başına yeterli değildir: malzeme, görev ortamında birlikte değerlendirilir.', { color: 'rgba(224,238,252,0.78)', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', size: 10.8, align: 'center', alpha: ep(u, 0.6, 0.75) });
}

export function renderCh02(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
