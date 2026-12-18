// Bölüm 05 — Enformasyonun Fiziği (4 sahne)
import * as D from '../engine/draw.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const fmt = (n, d = 2) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
const CY = '#5ad7e8', GR = '#6ee7a8', RED = '#ff7a6b', CO = '#ff8a5c';

function qfunc(x) {
  const z = Math.abs(x) / Math.SQRT2, tt = 1 / (1 + 0.3275911 * z);
  const erfc = tt * (0.254829592 + tt * (-0.284496736 + tt * (1.421413741 + tt * (-1.453152027 + tt * 1.061405429)))) * Math.exp(-z * z);
  return x >= 0 ? 0.5 * erfc : 1 - 0.5 * erfc;
}

// ---------- Sahne 1: Entropi ----------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Entropi: Sürprizin Ölçüsü', 'Bilgi, belirsizliğin azalmasıdır. Entropi bir kaynağın ortalama sürprizidir: H(X) = −Σ p·log₂p.');
  // p animasyonu: 0.06 → 0.5 → 0.94 → 0.5 salınımı (adil parada biter)
  const pw = 0.5 - 0.44 * Math.sin(TAU * 0.75 * prog(u, 0.03, 0.9) + Math.PI / 2);
  const H = -(pw * Math.log2(pw) + (1 - pw) * Math.log2(1 - pw));
  // Sol: ikili entropi eğrisi
  const L = { x: 44, y: 214, w: 854, h: 340 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'İKİLİ ENTROPİ  H(p) = −p·log₂p − (1−p)·log₂(1−p)', L.x + 22, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.05 });
  const x0 = L.x + 64, x1 = L.x + L.w - 36, yb = L.y + L.h - 56, yt = L.y + 72, w = x1 - x0, h = yb - yt;
  const px = (pp) => x0 + pp * w, py = (hh) => yb - (hh / 1.0) * h;
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1;
  for (let i = 1; i <= 4; i++) { const yy = yb - (h * i) / 4; ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x1, yy); ctx.stroke(); }
  for (let i = 1; i < 10; i++) { const xx = x0 + (w * i) / 10; ctx.beginPath(); ctx.moveTo(xx, yt); ctx.lineTo(xx, yb); ctx.stroke(); }
  ctx.restore();
  D.line(ctx, x0, yb, x1 + 8, yb, { color: 'rgba(255,255,255,0.24)', lw: 1.4 });
  D.line(ctx, x0, yb, x0, yt - 8, { color: 'rgba(255,255,255,0.24)', lw: 1.4 });
  [['0', 0], ['0,25', 0.25], ['0,5', 0.5], ['0,75', 0.75], ['1', 1]].forEach(([l, pv]) => D.text(ctx, l, px(pv), yb + 18, { size: 10.3, family: 'mono', color: 'rgba(206,222,244,0.52)', align: 'center' }));
  ['0', '0,5', '1 bit'].forEach((l, i) => D.text(ctx, l, x0 - 12, py(i * 0.5), { size: 10.3, family: 'mono', color: 'rgba(206,222,244,0.52)', align: 'right', baseline: 'middle' }));
  D.text(ctx, 'p = P(tura)', x1, yb + 36, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right' });
  // eğri altı dolgu + eğri
  ctx.save(); ctx.beginPath(); ctx.moveTo(px(0), yb);
  for (let i = 0; i <= 160; i++) { const pp = Math.max(0.0001, Math.min(0.9999, i / 160)); const hh = -(pp * Math.log2(pp) + (1 - pp) * Math.log2(1 - pp)); ctx.lineTo(px(pp), py(hh)); }
  ctx.lineTo(px(1), yb); ctx.closePath();
  const hg = ctx.createLinearGradient(0, yt, 0, yb); hg.addColorStop(0, withAlpha(a, 0.3)); hg.addColorStop(1, withAlpha(a, 0.02)); ctx.fillStyle = hg; ctx.fill(); ctx.restore();
  D.plot(ctx, (uu) => { const pp = Math.max(0.0005, Math.min(0.9995, uu)); const hh = -(pp * Math.log2(pp) + (1 - pp) * Math.log2(1 - pp)); return hh; }, { x: x0, y: yb, w, amp: -h, color: a, lw: 3.4, samples: 200, glow: 14 });
  // tepe işareti (etiket üstte — hareketli tooltip ile çakışmaz)
  D.line(ctx, px(0.5), yt - 6, px(0.5), yb, { color: withAlpha(b, 0.35), lw: 1.3, dash: [4, 5] });
  D.circle(ctx, px(0.5), py(1), 6, { fill: b });
  D.text(ctx, 'adil para: 1 bit', px(0.5), yt - 14, { size: 12, family: 'mono', weight: 600, color: b, align: 'center' });
  // hareketli nokta + geniş tooltip (tepe yakınında noktanın altına iner)
  const mx = px(pw), my = py(H);
  D.line(ctx, mx, my, mx, yb, { color: withAlpha(b, 0.5), lw: 1.4, dash: [3, 4] });
  D.line(ctx, x0, my, mx, my, { color: withAlpha(b, 0.5), lw: 1.4, dash: [3, 4] });
  D.glowDot(ctx, mx, my, 8, '#fff', 22, 1);
  const tipW = 204, tipX = clamp(mx + 16, x0 + 8, x1 - tipW - 6), tipY = my < yt + 54 ? my + 16 : my - 50;
  D.panel(ctx, tipX, tipY, tipW, 42, { fill: 'rgba(8,13,24,0.94)', stroke: withAlpha(b, 0.4), r: 10 });
  D.text(ctx, `p = ${fmt(pw, 2)} → H = ${fmt(H, 3)} bit`, tipX + tipW / 2, tipY + 25, { size: 11.8, family: 'mono', weight: 600, color: '#f5f9fe', align: 'center' });
  D.text(ctx, 'Hileli para (p→0 veya 1): sonuç neredeyse belli → entropi sıfıra yaklaşır.', L.x + 22, L.y + L.h - 10, { size: 12, family: 'body', color: 'rgba(208,224,246,0.56)' });

  // Sağ: sürpriz eğrisi
  const R = { x: 922, y: 214, w: 630, h: 340 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'BİR OLAYIN SÜRPRİZİ  I = −log₂ p', R.x + 22, R.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const rx0 = R.x + 62, rx1 = R.x + R.w - 30, ryb = R.y + R.h - 56, ryt = R.y + 72, rw = rx1 - rx0, rh = ryb - ryt;
  const rpx = (pp) => rx0 + pp * rw, rpy = (ii) => ryb - clamp(ii / 5, 0, 1) * rh;
  D.line(ctx, rx0, ryb, rx1 + 8, ryb, { color: 'rgba(255,255,255,0.24)', lw: 1.4 });
  D.line(ctx, rx0, ryb, rx0, ryt - 8, { color: 'rgba(255,255,255,0.24)', lw: 1.4 });
  [['0', 0], ['0,25', 0.25], ['0,5', 0.5], ['0,75', 0.75], ['1', 1]].forEach(([l, pp]) => D.text(ctx, l, rpx(pp), ryb + 18, { size: 10.3, family: 'mono', color: 'rgba(206,222,244,0.52)', align: 'center' }));
  [0, 1, 2, 3, 4, 5].forEach((ii) => D.text(ctx, `${ii} bit`, rx0 - 12, rpy(ii), { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.52)', align: 'right', baseline: 'middle' }));
  D.plot(ctx, (uu) => -Math.log2(uu), { x: rx0, y: ryb, w: rw, amp: -rh / 5, from: 1 / 32, to: 1, color: b, lw: 3.2, samples: 240, glow: 12 });
  // standart sürpriz noktaları
  [[0.5, 1, '1/2 → 1 bit'], [0.25, 2, '1/4 → 2 bit'], [0.125, 3, '1/8 → 3 bit'], [0.0625, 4, '1/16 → 4 bit']].forEach(([pp, ii, l], idx) => {
    const x = rpx(pp), y = rpy(ii);
    D.circle(ctx, x, y, 5.5, { fill: '#0a1322', stroke: b, lw: 2.2 });
    D.text(ctx, l, x + 12, y + (idx === 0 ? -10 : 4), { size: 11.5, family: 'mono', weight: 600, color: 'rgba(232,241,253,0.82)' });
  });
  // hareketli noktalar: p ve (1−p) ikilisi (entropi ikisinin ağırlıklı ortalamasıdır)
  D.glowDot(ctx, rpx(pw), rpy(-Math.log2(pw)), 6.5, '#fff', 18, 1);
  D.glowDot(ctx, rpx(1 - pw), rpy(-Math.log2(1 - pw)), 5, a, 12, 0.9);
  D.text(ctx, 'az olası → çok sürpriz', rx1, R.y + 64, { size: 11.5, family: 'mono', color: 'rgba(212,227,246,0.56)', align: 'right' });
  D.text(ctx, 'Entropi = bu eğrinin p ve (1−p) üzerinden ağırlıklı ortalaması.', R.x + 22, R.y + R.h - 10, { size: 12, family: 'body', color: 'rgba(208,224,246,0.56)' });

  // Alt: eşit olasılıklı M sembol → log₂M bit + Claude Shannon (1948) tarihsel portre kartı
  const cards = [
    ['M = 2 eşit olasılık', '1 bit', '0 · 1', a],
    ['M = 4 eşit olasılık', '2 bit', '00 · 01 · 10 · 11', CY],
    ['M = 8 eşit olasılık', '3 bit', '000 · 001 · … · 111', b],
  ];
  cards.forEach(([k, v, bits, c], i) => {
    const x = 44 + i * 354, y = 576, w = 340, h = 164;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(8,13,24,0.7)', stroke: withAlpha(c, 0.24), r: 18 });
    D.text(ctx, k, x + 18, y + 28, { size: 10.4, family: 'mono', weight: 600, color: c, ls: 0.9 });
    D.text(ctx, v, x + 18, y + 74, { size: 36, family: 'display', weight: 600, color: '#f4f8fd', ls: -1 });
    D.text(ctx, bits, x + 18, y + 110, { size: 13.5, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.74)' });
    D.text(ctx, `H_max = log₂ M = ${i + 1} bit`, x + w - 18, y + 142, { size: 11, family: 'mono', weight: 600, color: c, align: 'right' });
  });
  // Claude Shannon (1948) arşivi
  const S = { x: 1106, y: 576, w: 450, h: 164 };
  D.panel(ctx, S.x, S.y, S.w, S.h, { fill: D.mix('#08101c', a, 0.08), stroke: withAlpha(a, 0.34), r: 18 });
  D.photoCard(ctx, 'img/history/shannon.webp', S.x + 12, S.y + 12, 122, 140, {
    r: 12, accent: a, stroke: withAlpha(a, 0.4), alignY: 0.18, t, kenBurns: 0.035, badge: '1948', shadow: false,
  });
  D.text(ctx, 'CLAUDE E. SHANNON', S.x + 148, S.y + 32, { size: 10.8, family: 'mono', weight: 700, color: a, ls: 1.0 });
  D.text(ctx, 'Enformasyonun Kurucusu', S.x + 148, S.y + 60, { size: 18.5, family: 'display', weight: 600, color: '#f5f9fe' });
  D.paragraph(ctx, '“A Mathematical Theory of Communication” (1948) makalesiyle bit, entropi ve kanal kapasitesi sınırlarını tanımladı.', S.x + 148, S.y + 88, S.w - 164, { size: 11.8, color: 'rgba(216,230,248,0.72)', lh: 1.44, maxLines: 3 });
}

// ---------- Sahne 2: Kaynak Kodlama (Huffman) ----------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Kaynak Kodlama: Daha Az Bitle Anlatmak', 'Sık sembollere kısa, seyrek olanlara uzun kodlar. Huffman ağacı entropiye yaklaşan optimal önek kodunu kurar.');
  const syms = [
    { ch: 'A', p: 0.40, code: '0', col: '#a78bfa' },
    { ch: 'B', p: 0.25, code: '10', col: '#5ad7e8' },
    { ch: 'C', p: 0.15, code: '110', col: '#6ee7a8' },
    { ch: 'D', p: 0.10, code: '1110', col: '#fbbf24' },
    { ch: 'E', p: 0.06, code: '11110', col: '#ff8a5c' },
    { ch: 'F', p: 0.04, code: '11111', col: '#ff6ac1' },
  ];
  const H = syms.reduce((s, x) => s + (x.p > 0 ? -x.p * Math.log2(x.p) : 0), 0);
  const Lavg = syms.reduce((s, x) => s + x.p * x.code.length, 0);
  // ağaç düğümleri
  const leafY = [262, 338, 414, 490, 576, 656];
  const leafX = 646;
  const internals = [
    { id: 'n1', x: 530, y: 0, p: 0.10, label: '0,10' },
    { id: 'n2', x: 440, y: 0, p: 0.20, label: '0,20' },
    { id: 'n3', x: 350, y: 0, p: 0.35, label: '0,35' },
    { id: 'n4', x: 260, y: 0, p: 0.60, label: '0,60' },
    { id: 'root', x: 140, y: 0, p: 1.0, label: '1,00' },
  ];
  const n1 = internals[0], n2 = internals[1], n3 = internals[2], n4 = internals[3], root = internals[4];
  // y koordinatları: ebeveyn çocuklarının ortasında
  n1.y = (leafY[4] + leafY[5]) / 2;
  n2.y = (leafY[3] + n1.y) / 2;
  n3.y = (leafY[2] + n2.y) / 2;
  n4.y = (leafY[1] + n3.y) / 2;
  root.y = (leafY[0] + n4.y) / 2;
  // Gerçek Huffman sırası: önce tüm yapraklar, sonra en küçük iki olasılık alttan üste birleşir (n1 → n2 → n3 → n4 → root)!
  const edges = [
    { a: n1, b: { x: leafX - 24, y: leafY[4] }, bit: '0', d: 0.10 },
    { a: n1, b: { x: leafX - 24, y: leafY[5] }, bit: '1', d: 0.10 },
    { a: n2, b: { x: leafX - 24, y: leafY[3] }, bit: '0', d: 0.20 },
    { a: n2, b: n1, bit: '1', d: 0.20 },
    { a: n3, b: { x: leafX - 24, y: leafY[2] }, bit: '0', d: 0.30 },
    { a: n3, b: n2, bit: '1', d: 0.30 },
    { a: n4, b: { x: leafX - 24, y: leafY[1] }, bit: '0', d: 0.40 },
    { a: n4, b: n3, bit: '1', d: 0.40 },
    { a: root, b: { x: leafX - 24, y: leafY[0] }, bit: '0', d: 0.50 },
    { a: root, b: n4, bit: '1', d: 0.50 },
  ];
  // Sol: ağaç paneli
  const P = { x: 44, y: 214, w: 900, h: 544 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'HUFFMAN AĞACI — EN DÜŞÜK İKİ OLASILIK BİRLEŞİR', P.x + 22, P.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.05 });
  // kenarlar (çocuklardan birleşen ebeveyne doğru büyür — kopuk dal yok!)
  edges.forEach((e) => {
    const k = ep(u, e.d, e.d + 0.12);
    if (k <= 0.01) return;
    const ex = lerp(e.b.x, e.a.x, k), ey = lerp(e.b.y, e.a.y, k);
    D.line(ctx, e.b.x, e.b.y, ex, ey, { color: 'rgba(226,238,252,0.5)', lw: 2.6 });
    if (k > 0.85) {
      const mx = lerp(e.a.x, e.b.x, 0.58), my = lerp(e.a.y, e.b.y, 0.58);
      D.circle(ctx, mx + (e.bit === '0' ? -10 : 10), my + (e.a.y > e.b.y ? -10 : 10), 11, { fill: '#0b1424', stroke: withAlpha(b, 0.6), lw: 1.5 });
      D.text(ctx, e.bit, mx + (e.bit === '0' ? -10 : 10), my + (e.a.y > e.b.y ? -10 : 10) + 1, { size: 11.5, family: 'mono', weight: 700, color: b, align: 'center', baseline: 'middle' });
    }
  });
  // iç düğümler (kendi kenarlarıyla eşzamanlı açılır)
  internals.forEach((n, i) => {
    const k = ep(u, 0.10 + i * 0.10, 0.20 + i * 0.10);
    if (k <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= k;
    D.circle(ctx, n.x, n.y, 25, { fill: '#0a1424', stroke: withAlpha(a, 0.8), lw: 2.4 });
    D.text(ctx, n.label, n.x, n.y + 1, { size: 11.5, family: 'mono', weight: 600, color: '#e9f0fb', align: 'center', baseline: 'middle' });
    ctx.restore();
  });
  // yapraklar + kod kutuları (ilk baştan görünür, kod kutusu kök tamamlandıkça belirginleşir)
  syms.forEach((s, i) => {
    const y = leafY[i], k = ep(u, 0.0 + i * 0.015, 0.10 + i * 0.015);
    if (k <= 0.02) return;
    ctx.save(); ctx.globalAlpha *= k;
    D.circle(ctx, leafX, y, 24, { fill: D.mix('#0a1424', s.col, 0.28), stroke: s.col, lw: 2.6 });
    D.text(ctx, s.ch, leafX, y + 2, { size: 21, family: 'display', weight: 600, color: '#f7f9fd', align: 'center', baseline: 'middle' });
    D.text(ctx, `p=${fmt(s.p, 2)}`, leafX + 34, y + 1, { size: 12, family: 'mono', weight: 600, color: 'rgba(228,239,253,0.82)', baseline: 'middle' });
    // kod kutusu
    const cx0 = leafX + 114;
    D.panel(ctx, cx0, y - 21, 92, 42, { fill: 'rgba(255,255,255,0.035)', stroke: withAlpha(s.col, 0.36), r: 10 });
    let bx = cx0 + 10;
    for (const ch of s.code) {
      D.text(ctx, ch, bx + 7, y + 1, { size: 15.5, family: 'mono', weight: 700, color: ch === '0' ? b : s.col, align: 'center', baseline: 'middle' });
      bx += 16.5;
    }
    D.text(ctx, `${s.code.length} bit`, cx0 + 92 + 8, y + 1, { size: 11.2, family: 'mono', weight: 600, color: s.col, baseline: 'middle' });
    ctx.restore();
  });
  // ağaç üzerinde akan bitler (kökten yapraklara kod çözme akışı)
  edges.forEach((e, idx) => {
    if (u < e.d + 0.1) return;
    const s = mod(t * 0.22 + idx * 0.17, 1);
    D.glowDot(ctx, lerp(e.a.x, e.b.x, s), lerp(e.a.y, e.b.y, s), 3.2, e.bit === '0' ? b : a, 10, 0.8);
  });
  D.text(ctx, 'Her sembol yaprakta biter; hiçbir kod diğerinin başlangıcı değildir (öneksiz kod).', P.x + 22, P.y + P.h - 16, { size: 12, family: 'body', color: 'rgba(208,224,246,0.56)' });

  // Sağ: kazanç paneli
  const R = { x: 966, y: 214, w: 586, h: 544 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'KAÇ BIT HARCIYORUZ?', R.x + 22, R.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.1 });
  D.text(ctx, 'Sembol başına ortalama bit', R.x + 22, R.y + 62, { size: 13, family: 'body', color: 'rgba(212,227,246,0.6)' });
  // 3 barlar
  const bars = [
    { l: 'Sabit uzunluk (naif 3 bit)', v: 3.0, c: 'rgba(255,255,255,0.3)' },
    { l: 'Huffman ortalaması', v: Lavg, c: a },
    { l: 'Entropi H(X) — alt sınır', v: H, c: GR },
  ];
  const bx0 = R.x + 24, bwMax = R.w - 48 - 150;
  bars.forEach((bar, i) => {
    const y = R.y + 100 + i * 58, wBar = (bar.v / 3.2) * bwMax, k = ep(u, 0.3 + i * 0.1, 0.5 + i * 0.1);
    D.text(ctx, bar.l, bx0, y - 6, { size: 11.8, family: 'mono', weight: 600, color: 'rgba(224,236,251,0.78)' });
    D.roundRect(ctx, bx0, y + 6, bwMax, 18, 6); ctx.fillStyle = 'rgba(255,255,255,0.055)'; ctx.fill();
    D.roundRect(ctx, bx0, y + 6, Math.max(4, wBar * k), 18, 6); ctx.fillStyle = bar.c; ctx.fill();
    D.text(ctx, `${fmt(bar.v, 2)} bit`, bx0 + bwMax + 12, y + 20, { size: 14, family: 'mono', weight: 600, color: bar.c });
  });
  // kazanç kutusu
  D.panel(ctx, R.x + 22, R.y + 286, R.w - 44, 72, { fill: 'rgba(110,231,168,0.07)', stroke: withAlpha(GR, 0.32), r: 14 });
  D.text(ctx, `Kazanç: %${fmt((1 - Lavg / 3) * 100, 1)} daha az bit  ·  entropiye yalnızca ${fmt(Lavg - H, 2)} bit uzak`, R.x + 38, R.y + 318, { size: 12.8, family: 'mono', weight: 600, color: '#c8f7dd', maxWidth: R.w - 76 });
  D.text(ctx, `H = ${fmt(H, 3)} bit  ·  L_ort = ${fmt(Lavg, 3)} bit  (H ≤ L_ort < H + 1)`, R.x + 42, R.y + 342, { size: 12, family: 'mono', color: 'rgba(208,228,245,0.62)' });
  // örnek kodlama
  D.text(ctx, 'ÖRNEK MESAJ:  A B A C A E', R.x + 24, R.y + 396, { size: 11, family: 'mono', weight: 600, color: a, ls: 0.8 });
  const msg = [0, 1, 0, 2, 0, 4];
  let encX = R.x + 24, encY = R.y + 418;
  msg.forEach((si) => {
    const s = syms[si];
    D.roundRect(ctx, encX, encY, 28, 28, 6); ctx.fillStyle = withAlpha(s.col, 0.24); ctx.fill(); ctx.strokeStyle = withAlpha(s.col, 0.55); ctx.lineWidth = 1.4; ctx.stroke();
    D.text(ctx, s.ch, encX + 14, encY + 15, { size: 14, family: 'mono', weight: 700, color: '#f4f8fd', align: 'center', baseline: 'middle' });
    D.text(ctx, s.code, encX + 14, encY + 46, { size: 11, family: 'mono', weight: 600, color: withAlpha(s.col, 0.9), align: 'center' });
    encX += 30 + s.code.length * 8 + 10;
  });
  D.paragraph(ctx, 'Sabit kodla 6×3 = 18 bit; Huffman ile 1+2+1+3+1+5 = 13 bit. Alıcı bitleri soldan sağa okuyup ağaçta yürür, yaprağa varınca sembolü çözer.', R.x + 24, R.y + 486, R.w - 48, { size: 12.5, weight: 500, color: 'rgba(210,226,246,0.64)', lh: 1.5, maxLines: 3 });
}

// ---------- Sahne 3: Shannon-Hartley ----------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Shannon-Hartley: Hızın Yasası', 'Gürültülü bir kanalın mutlak hız sınırı: C = B·log₂(1+SNR). Sınırın üstü pazarlık kabul etmez.');
  const snrDb = lerp(2, 42, ease.inOutCubic(prog(u, 0.08, 0.86)));
  const snrLin = Math.pow(10, snrDb / 10);
  const eta = Math.log2(1 + snrLin);
  const B_MHz = 100, C_Mbps = B_MHz * eta;
  const P = { x: 44, y: 214, w: 944, h: 544 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'ULAŞILABİLİR BÖLGE — η = log₂(1 + SNR) [bit/s/Hz]', P.x + 22, P.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.05 });
  const x0 = P.x + 76, x1 = P.x + P.w - 38, yb = P.y + P.h - 66, yt = P.y + 78, w = x1 - x0, h = yb - yt;
  const snrMin = -10, snrMax = 50, etaMax = 18;
  const px = (db) => x0 + ((db - snrMin) / (snrMax - snrMin)) * w;
  const py = (v) => yb - (clamp(v, 0, etaMax) / etaMax) * h;
  // bölgeler
  ctx.save();
  ctx.beginPath(); ctx.moveTo(px(snrMin), yt); ctx.lineTo(px(snrMax), yt); ctx.lineTo(px(snrMax), py(Math.log2(1 + Math.pow(10, snrMax / 10))));
  for (let db = snrMax; db >= snrMin; db -= 1) ctx.lineTo(px(db), py(Math.log2(1 + Math.pow(10, db / 10))));
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,122,107,0.055)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(px(snrMin), yb);
  for (let db = snrMin; db <= snrMax; db += 1) ctx.lineTo(px(db), py(Math.log2(1 + Math.pow(10, db / 10))));
  ctx.lineTo(px(snrMax), yb); ctx.closePath();
  const ug = ctx.createLinearGradient(0, yt, 0, yb); ug.addColorStop(0, 'rgba(167,139,250,0.26)'); ug.addColorStop(1, 'rgba(167,139,250,0.03)'); ctx.fillStyle = ug; ctx.fill();
  ctx.restore();
  // ızgara
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1;
  for (let db = -10; db <= 50; db += 10) { ctx.beginPath(); ctx.moveTo(px(db), yt); ctx.lineTo(px(db), yb); ctx.stroke(); }
  for (let v = 0; v <= 18; v += 3) { ctx.beginPath(); ctx.moveTo(x0, py(v)); ctx.lineTo(x1, py(v)); ctx.stroke(); }
  ctx.restore();
  D.line(ctx, x0, yt - 4, x0, yb, { color: 'rgba(255,255,255,0.24)', lw: 1.5 });
  D.line(ctx, x0, yb, x1 + 8, yb, { color: 'rgba(255,255,255,0.24)', lw: 1.5 });
  [-10, 0, 10, 20, 30, 40, 50].forEach((db) => { D.line(ctx, px(db), yb, px(db), yb + 6, { color: 'rgba(255,255,255,0.3)', lw: 1.3 }); D.text(ctx, `${db}`, px(db), yb + 22, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.56)', align: 'center' }); });
  [0, 6, 12, 18].forEach((v) => D.text(ctx, `${v}`, x0 - 12, py(v), { size: 11, family: 'mono', color: 'rgba(206,222,244,0.56)', align: 'right', baseline: 'middle' }));
  D.text(ctx, 'SNR (dB)', x1, yb + 42, { size: 11.5, family: 'mono', color: 'rgba(206,222,244,0.54)', align: 'right' });
  D.text(ctx, 'spektral verim η', x0 - 8, yt - 16, { size: 11.5, family: 'mono', color: 'rgba(206,222,244,0.54)' });
  // eğri
  D.plot(ctx, (uu) => Math.log2(1 + Math.pow(10, (snrMin + uu * (snrMax - snrMin)) / 10)) / etaMax, { x: x0, y: yb, w, amp: -h, color: b, lw: 3.6, samples: 320, glow: 14 });
  // bölge etiketleri (üst-sol açık kırmızı alanda — eğri ve tooltip ile asla çakışmaz)
  D.tag(ctx, px(-8), py(15.6), 'ULAŞILAMAZ BÖLGE — Shannon sınırının üstü', { color: '#ffc1ba', bg: 'rgba(30,10,12,0.88)', border: 'rgba(255,122,107,0.32)', size: 11.2, upper: false, ls: 0.2 });
  D.tag(ctx, px(34), py(5.2), 'ULAŞILABİLİR BÖLGE (teorik)', { color: '#d7ccff', bg: 'rgba(16,12,32,0.88)', border: withAlpha(a, 0.35), size: 11.2, upper: false, ls: 0.2 });
  // nokta + akıllı yönlenen tooltip
  const mx = px(snrDb), my = py(eta);
  D.line(ctx, mx, yb, mx, my, { color: 'rgba(255,255,255,0.3)', lw: 1.4, dash: [4, 5] });
  D.line(ctx, x0, my, mx, my, { color: 'rgba(255,255,255,0.3)', lw: 1.4, dash: [4, 5] });
  D.glowDot(ctx, mx, my, 8.5, '#fff', 24, 1);
  const tipW = 198, tipX = mx > x1 - 220 ? mx - tipW - 18 : mx + 18;
  const tipY = clamp(my - 48, yt + 10, yb - 54);
  D.panel(ctx, tipX, tipY, tipW, 42, { fill: 'rgba(8,13,24,0.94)', stroke: withAlpha(b, 0.42), r: 10 });
  D.text(ctx, `SNR ${fmt(snrDb, 1)} dB → η = ${fmt(eta, 2)}`, tipX + tipW / 2, tipY + 25, { size: 12, family: 'mono', weight: 600, color: '#f5f9fe', align: 'center' });
  D.text(ctx, 'Düşük SNR: η ≈ SNR / ln2 (doğrusal)  ·  Yüksek SNR: SNR 2× → +1 bit/s/Hz (logaritmik)', x0, P.y + P.h - 16, { size: 12.2, family: 'mono', color: 'rgba(210,226,246,0.6)' });

  // Sağ: canlı hesap
  const R = { x: 1008, y: 214, w: 544, h: 544 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'CANLI HESAP — B = 100 MHz', R.x + 22, R.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.1 });
  D.text(ctx, 'C = B · log₂(1 + SNR)', R.x + 22, R.y + 62, { size: 20, family: 'mono', weight: 600, color: '#f4f8fd' });
  // SNR kaydırıcı görseli
  const slX = R.x + 26, slW = R.w - 52, slY = R.y + 116;
  D.text(ctx, 'SNR', slX, slY - 14, { size: 11, family: 'mono', weight: 600, color: 'rgba(212,227,246,0.6)' });
  D.text(ctx, `${fmt(snrDb, 1)} dB`, slX + slW, slY - 14, { size: 12.5, family: 'mono', weight: 600, color: b, align: 'right' });
  D.roundRect(ctx, slX, slY, slW, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.fill();
  const frac = (snrDb - 2) / 40;
  D.roundRect(ctx, slX, slY, Math.max(8, slW * frac), 8, 4); ctx.fillStyle = b; ctx.fill();
  D.glowDot(ctx, slX + slW * frac, slY + 4, 7, '#fff', 12, 1);
  D.text(ctx, 'doğrusal SNR = ' + fmt(snrLin, snrLin > 1000 ? 0 : 1), slX, slY + 34, { size: 13, family: 'mono', color: 'rgba(214,229,248,0.7)' });
  D.text(ctx, `η = ${fmt(eta, 2)} bit/s/Hz`, slX + slW, slY + 34, { size: 14.5, family: 'mono', weight: 600, color: a, align: 'right' });
  // büyük kapasite
  D.line(ctx, R.x + 22, R.y + 186, R.x + R.w - 22, R.y + 186, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  D.text(ctx, 'KAPASİTE', R.x + 24, R.y + 214, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(206,224,244,0.5)', ls: 1.2 });
  D.text(ctx, `${fmt(C_Mbps, 1)} Mbit/s`, R.x + 24, R.y + 274, { size: 52, family: 'display', weight: 600, color: b, ls: -1.8 });
  D.text(ctx, `= 100 MHz × ${fmt(eta, 2)} bit/s/Hz`, R.x + 24, R.y + 304, { size: 14, family: 'mono', color: 'rgba(214,229,248,0.64)' });
  // η bar
  D.roundRect(ctx, R.x + 24, R.y + 328, R.w - 48, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  const eg = ctx.createLinearGradient(R.x + 24, 0, R.x + R.w - 24, 0); eg.addColorStop(0, a); eg.addColorStop(1, b);
  D.roundRect(ctx, R.x + 24, R.y + 328, Math.max(6, (eta / 18) * (R.w - 48)), 12, 6); ctx.fillStyle = eg; ctx.fill();
  D.text(ctx, '0', R.x + 24, R.y + 358, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.45)' });
  D.text(ctx, '18 bit/s/Hz', R.x + R.w - 24, R.y + 358, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.45)', align: 'right' });
  // iki kaldıraç kartı
  const lv = [['BANT GENİŞLİĞİ B', 'C’ye doğrudan çarpan:  B ×2 → C ×2', CY], ['GÜÇ / SNR', 'Yüksek SNR’da logaritmik: +3 dB ≈ +1 bit/s/Hz', RED]];
  lv.forEach(([k, s, c], i) => {
    const y = R.y + 384 + i * 72;
    D.panel(ctx, R.x + 22, y, R.w - 44, 62, { fill: withAlpha(c, 0.06), stroke: withAlpha(c, 0.24), r: 13 });
    D.text(ctx, k, R.x + 40, y + 24, { size: 11, family: 'mono', weight: 600, color: c, ls: 0.8 });
    D.text(ctx, s, R.x + 40, y + 46, { size: 13.5, family: 'body', weight: 500, color: 'rgba(220,233,250,0.8)' });
  });
}

// ---------- Sahne 4: Hata Düzeltme ----------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Hata Düzeltme: Gürültüye Karşı Zafer', 'Shannon sınırına ulaşmanın yolu koddan geçer: tekrar, Hamming, Turbo, LDPC ve Polar. Sınır bir tavan değil, hedeftir.');
  const RED = '#ff7a6b', GR = '#6ee7a8';
  // Üst: tekrar kodu + Hamming
  const P = { x: 44, y: 214, w: 1512, h: 250 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'TEKRAR KODU — 1 BİTİ 3 KEZ GÖNDER, ÇOĞUNLUK OYUYLA DÜZELT', P.x + 22, P.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.05 });
  const stageX = [90, 390, 690, 990];
  const labels = ['VERİ (1 bit)', 'KODLAYICI (3 bit)', 'KANAL: 1 bit bozuldu', 'ALICI: çoğunluk oyu'];
  stageX.forEach((x, i) => { D.text(ctx, labels[i], x, P.y + 58, { size: 10.8, family: 'mono', weight: 600, color: i === 2 ? RED : i === 3 ? GR : 'rgba(218,232,249,0.68)' }); });
  // veri hücresi
  D.roundRect(ctx, stageX[0], P.y + 78, 58, 58, 10); ctx.fillStyle = 'rgba(251,191,36,0.18)'; ctx.fill(); ctx.strokeStyle = b; ctx.lineWidth = 2.2; ctx.stroke();
  D.text(ctx, '1', stageX[0] + 29, P.y + 109, { size: 28, family: 'mono', weight: 700, color: '#f4f8fd', align: 'center', baseline: 'middle' });
  const arrow = (x1, x2, col = 'rgba(255,255,255,0.42)') => D.arrow(ctx, x1 + 8, P.y + 107, x2 - 8, P.y + 107, { color: col, lw: 2.2, head: 8 });
  arrow(stageX[0] + 66, stageX[1] - 8);
  // 3 bit coded
  for (let i = 0; i < 3; i++) {
    const x = stageX[1] + i * 54;
    D.roundRect(ctx, x, P.y + 78, 44, 58, 9); ctx.fillStyle = withAlpha(a, 0.18); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.65); ctx.lineWidth = 2; ctx.stroke();
    D.text(ctx, '1', x + 22, P.y + 109, { size: 24, family: 'mono', weight: 700, color: '#f4f8fd', align: 'center', baseline: 'middle' });
  }
  arrow(stageX[1] + 3 * 54 + 8, stageX[2] - 8);
  // kanal çıkışı: 1 0 1 (ortadaki bozuldu)
  const outBits = ['1', '0', '1'];
  outBits.forEach((bb, i) => {
    const x = stageX[2] + i * 54, bad = i === 1;
    const on = ep(u, 0.1 + i * 0.04, 0.22 + i * 0.04);
    if (on <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= on;
    if (bad) { ctx.shadowColor = RED; ctx.shadowBlur = 16; }
    D.roundRect(ctx, x, P.y + 78, 44, 58, 9); ctx.fillStyle = bad ? 'rgba(255,122,107,0.2)' : withAlpha(GR, 0.14); ctx.fill(); ctx.strokeStyle = bad ? RED : withAlpha(GR, 0.6); ctx.lineWidth = 2.2; ctx.stroke();
    D.text(ctx, bb, x + 22, P.y + 109, { size: 24, family: 'mono', weight: 700, color: bad ? '#ffd0cb' : '#dff8e9', align: 'center', baseline: 'middle' });
    ctx.restore();
  });
  // gürültü kıvılcımı + sürekli canlı sinyal/hata darbeleri
  const pulse = mod(t * 0.65, 1);
  D.glowDot(ctx, lerp(stageX[0] + 74, stageX[1] - 16, pulse), P.y + 107, 4, b, 12, 0.9);
  D.glowDot(ctx, lerp(stageX[1] + 170, stageX[2] - 16, mod(pulse + 0.33, 1)), P.y + 107, 4, a, 12, 0.9);
  D.glowDot(ctx, lerp(stageX[2] + 170, stageX[3] - 16, mod(pulse + 0.66, 1)), P.y + 107, 4, GR, 12, 0.9);
  // kanalda titreşen kırmızı gürültü darbesi (bozuk bitin altında — başlıkla çakışmaz)
  const zap = 0.45 + 0.55 * Math.sin(t * 5.2);
  D.glowDot(ctx, stageX[2] + 54 + 22, P.y + 144, 4 + zap * 1.8, RED, 14, 0.45 + 0.55 * zap);
  D.text(ctx, '⚡ gürültü', stageX[2] + 54 + 22, P.y + 162, { size: 9.8, family: 'mono', weight: 600, color: '#ffb5ad', align: 'center' });
  arrow(stageX[2] + 3 * 54 + 8, stageX[3] - 8);
  // alıcı çoğunluk oyu: 1,0,1 → tek kurtarılan bit 1 (2×1 > 1×0)
  const fixed = ep(u, 0.62, 0.78);
  D.roundRect(ctx, stageX[3], P.y + 78, 66, 58, 10); ctx.fillStyle = withAlpha(GR, 0.14 + 0.16 * fixed); ctx.fill(); ctx.strokeStyle = withAlpha(GR, 0.8); ctx.lineWidth = 2.4; ctx.stroke();
  D.text(ctx, '1', stageX[3] + 33, P.y + 109, { size: 28, family: 'mono', weight: 700, color: '#dff8e9', align: 'center', baseline: 'middle' });
  D.tag(ctx, stageX[3] + 84, P.y + 92, 'çoğunluk: 2×1, 1×0 → 1 kurtarıldı', { color: '#c9f7de', bg: 'rgba(110,231,168,0.1)', border: withAlpha(GR, 0.35), size: 11.2, upper: false, ls: 0.2, alpha: 0.35 + 0.65 * fixed });
  D.tag(ctx, stageX[3] + 84, P.y + 124, 'kod oranı R = k/n = 1/3', { color: 'rgba(222,236,252,0.8)', bg: 'rgba(255,255,255,0.045)', border: 'rgba(255,255,255,0.1)', size: 11, upper: false, ls: 0.2, alpha: 0.35 + 0.65 * fixed });
  D.text(ctx, 'Tekrar basit ama pahalıdır: 1 bit için 3 bit harcar. Hamming(7,4) ise 4 veri bitine 3 denetim biti ekleyerek tek hatayı düzeltir; Turbo/LDPC/Polar çok daha uzun bloklarla Shannon sınırına yaklaşır.', P.x + 22, P.y + P.h - 18, { size: 12.5, family: 'body', color: 'rgba(212,227,246,0.62)' });

  // Alt: BER eğrileri (gerçek logaritmik [1e-7..1e0] ekseni, pürüzsüz şelale eğrileri, doğru BPSK R=1/2 sınırı!)
  const C = { x: 44, y: 484, w: 1512, h: 280 };
  D.panel(ctx, C.x, C.y, C.w, C.h, { fill: 'rgba(5,10,20,0.56)', stroke: 'rgba(255,255,255,0.085)', r: 20 });
  D.text(ctx, 'BER — Eb/N₀ EĞRİLERİ (ŞEMATİK, R = 1/2 KODLAR)', C.x + 22, C.y + 28, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.05 });
  const gx0 = C.x + 76, gx1 = C.x + C.w - 250, gy0 = C.y + 48, gy1 = C.y + C.h - 76, gw = gx1 - gx0, gh = gy1 - gy0;
  const ebMin = -2, ebMax = 10, lMin = -7, lMax = 0;
  const bx = (db) => gx0 + ((db - ebMin) / (ebMax - ebMin)) * gw;
  const byRaw = (berv) => gy1 - ((Math.log10(Math.max(1e-12, berv)) - lMin) / (lMax - lMin)) * gh;
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1;
  for (let e = -7; e <= 0; e++) { const yy = gy1 - ((e - lMin) / (lMax - lMin)) * gh; ctx.beginPath(); ctx.moveTo(gx0, yy); ctx.lineTo(gx1, yy); ctx.stroke(); }
  for (let db = -2; db <= 10; db += 2) { ctx.beginPath(); ctx.moveTo(bx(db), gy0); ctx.lineTo(bx(db), gy1); ctx.stroke(); }
  ctx.restore();
  D.line(ctx, gx0, gy0 - 4, gx0, gy1, { color: 'rgba(255,255,255,0.24)', lw: 1.4 });
  D.line(ctx, gx0, gy1, gx1 + 6, gy1, { color: 'rgba(255,255,255,0.24)', lw: 1.4 });
  [-2, 0, 2, 4, 6, 8, 10].forEach((db) => D.text(ctx, `${db}`, bx(db), gy1 + 18, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' }));
  ['1e0', '1e-2', '1e-4', '1e-6'].forEach((l, i) => D.text(ctx, l, gx0 - 10, byRaw(Math.pow(10, -2 * i)), { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right', baseline: 'middle' }));
  D.text(ctx, 'Eb/N₀ (dB)', gx1 + 16, gy1 + 18, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.52)', align: 'left' });
  // Mutlak Shannon sınırı (−1,59 dB, R→0) ve BPSK R=1/2 sınırı (+0,19 dB)
  const shUltX = bx(-1.59), shHalfX = bx(0.19);
  D.line(ctx, shUltX, gy0, shUltX, gy1, { color: withAlpha(RED, 0.4), lw: 1.5, dash: [3, 5] });
  D.line(ctx, shHalfX, gy0, shHalfX, gy1, { color: withAlpha(RED, 0.78), lw: 2, dash: [6, 5] });
  D.tag(ctx, bx(3.35), gy1 - 18, '← Shannon (BPSK, R=1/2): +0,19 dB  ·  mutlak (R→0): −1,59 dB', { color: '#ffc1ba', bg: 'rgba(34,10,12,0.92)', border: withAlpha(RED, 0.35), size: 10.2, align: 'left', upper: false, ls: 0.15 });
  // pürüzsüz, monoton azalan şelale eğrileri (düşük Eb/N0'da ~0,25–0,40, eşikte dik şelale!)
  const hammingBer = (db) => {
    const p = qfunc(Math.sqrt(2 * (4 / 7) * Math.pow(10, db / 10)));
    return Math.min(0.5, 9 * p * p * Math.pow(1 - p, 5) + 15 * p * p * p);
  };
  const waterfall = (db, thresh, slope) => {
    const excess = Math.max(0, db - thresh);
    const pre = 0.08 * Math.max(0, db - ebMin);
    return 0.44 * qfunc(pre + Math.pow(excess, 1.15) * slope);
  };
  const curves = [
    { n: 'Kodlamasız BPSK', col: '#9aa8bd', fn: (db) => qfunc(Math.sqrt(2 * Math.pow(10, db / 10))), lw: 2.4 },
    { n: 'Hamming(7,4)', col: CY, fn: hammingBer, lw: 2.2 },
    { n: 'Turbo (R=1/2)', col: b, fn: (db) => waterfall(db, 1.35, 3.0), lw: 2.4 },
    { n: 'Polar (R=1/2)', col: GR, fn: (db) => waterfall(db, 1.10, 3.3), lw: 2.6 },
    { n: 'LDPC (R=1/2)', col: a, fn: (db) => waterfall(db, 0.80, 3.7), lw: 2.8 },
  ];
  ctx.save(); ctx.beginPath(); ctx.rect(gx0, gy0, gw, gh); ctx.clip();
  curves.forEach((c, idx) => {
    const k = ep(u, 0.12 + idx * 0.09, 0.45 + idx * 0.09);
    if (k <= 0.02) return;
    ctx.save(); ctx.strokeStyle = c.col; ctx.lineWidth = c.lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.shadowColor = c.col; ctx.shadowBlur = 8;
    ctx.beginPath();
    let started = false;
    for (let i = 0; i <= 240 * k; i++) {
      const db = ebMin + ((ebMax - ebMin) * i) / 240;
      const berv = c.fn(db);
      const xx = bx(db), yy = byRaw(berv);
      if (!started) { ctx.moveTo(xx, yy); started = true; } else ctx.lineTo(xx, yy);
      if (yy > gy1 + 4) break;
    }
    ctx.stroke(); ctx.restore();
  });
  ctx.restore();
  // lejant
  curves.forEach((c, i) => {
    const lx = gx1 + 34, ly = gy0 + 14 + i * 36;
    D.line(ctx, lx, ly, lx + 26, ly, { color: c.col, lw: 3 });
    D.text(ctx, c.n, lx + 36, ly + 1, { size: 13, family: 'mono', weight: 600, color: 'rgba(230,240,252,0.84)', baseline: 'middle' });
  });
  D.paragraph(ctx, 'Kod oranı R = k/n: her n bitin k’sı bilgi. Daha güçlü kod = sınıra daha yakın ama daha uzun blok, gecikme ve işlem gücü. Modern kodlar sınıra 1 dB’nin altında yaklaşır.', C.x + 22, C.y + C.h - 34, C.w - 44, { size: 12, weight: 500, color: 'rgba(210,226,246,0.6)', lh: 1.4, maxLines: 2 });
}

export function renderCh05(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
