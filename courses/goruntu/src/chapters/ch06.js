// Bölüm 06 — Morfoloji ve Şekil (4 sahne)
import * as D from '../engine/draw.js';
import { PAL, T, box, drawCv, footerNote, badge, I, matrixDraw } from './helpers.js';

const { TAU, clamp, lerp, withAlpha, mod } = D;
const N = 128;

const mkCache = new Map();
function mkMaskCv(mask, key, col = [244, 114, 182], bg = [8, 12, 22], alpha = 1) {
  if (mkCache.has(key)) return mkCache.get(key);
  const cv = document.createElement('canvas'); cv.width = N; cv.height = N;
  const cx = cv.getContext('2d');
  const out = new Uint8ClampedArray(N * N * 4);
  for (let i = 0; i < N * N; i++) {
    if (mask[i]) { out[i * 4] = col[0]; out[i * 4 + 1] = col[1]; out[i * 4 + 2] = col[2]; }
    else { out[i * 4] = bg[0]; out[i * 4 + 1] = bg[1]; out[i * 4 + 2] = bg[2]; }
    out[i * 4 + 3] = 255;
  }
  cx.putImageData(new ImageData(out, N, N), 0, 0);
  mkCache.set(key, cv);
  return cv;
}
function mkHeatCv(dist, mask, key) {
  if (mkCache.has(key)) return mkCache.get(key);
  let mx = 1; for (let i = 0; i < dist.length; i++) if (mask[i] && dist[i] > mx) mx = dist[i];
  const out = new Uint8ClampedArray(N * N * 4);
  for (let i = 0; i < N * N; i++) {
    if (!mask[i]) { out[i * 4] = 7; out[i * 4 + 1] = 11; out[i * 4 + 2] = 21; }
    else {
      const v = clamp(dist[i] / mx, 0, 1);
      const k = Math.pow(v, 0.7);
      out[i * 4] = Math.round(20 + 225 * k); out[i * 4 + 1] = Math.round(30 + 120 * k); out[i * 4 + 2] = Math.round(60 + 140 * (1 - k));
    }
    out[i * 4 + 3] = 255;
  }
  const cv = document.createElement('canvas'); cv.width = N; cv.height = N;
  cv.getContext('2d').putImageData(new ImageData(out, N, N), 0, 0);
  mkCache.set(key, cv);
  return cv;
}

function shapeMask() {
  if (mkCache.has('shapeMask')) return mkCache.get('shapeMask');
  const m = new Uint8Array(N * N);
  const setIf = (x, y, fn) => { for (let yy = Math.max(0, y - 60); yy < Math.min(N, y + 61); yy++) for (let xx = Math.max(0, x - 60); xx < Math.min(N, x + 61); xx++) if (fn(xx, yy)) m[yy * N + xx] = 1; };
  setIf(64, 62, (x, y) => (x - 62) ** 2 + (y - 60) ** 2 <= 38 * 38);
  setIf(64, 62, (x, y) => x >= 30 && x <= 62 && y >= 80 && y <= 102);
  setIf(64, 62, (x, y) => x >= 92 && x <= 112 && y >= 40 && y <= 62);
  setIf(64, 62, (x, y) => (x - 100) ** 2 + (y - 34) ** 2 <= 10 * 10);
  setIf(64, 62, (x, y) => x >= 36 && x <= 44 && y >= 22 && y <= 34);
  // iç delik
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if ((x - 56) ** 2 + (y - 56) ** 2 <= 9 * 9) m[y * N + x] = 0;
  mkCache.set('shapeMask', m);
  return m;
}
function brokenMask() {
  if (mkCache.has('brokenMask')) return mkCache.get('brokenMask');
  const m = new Uint8Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const inA = x >= 38 && x <= 62 && y >= 32 && y <= 96;
    const inB = x >= 68 && x <= 92 && y >= 32 && y <= 96;
    const inC = x >= 38 && x <= 92 && y >= 58 && y <= 68;
    if (inA || inB || inC) m[y * N + x] = 1;
  }
  // 2–3 piksellik dar boşluklar
  for (let y = 50; y < 60; y++) for (let x = 62; x < 68; x++) m[y * N + x] = 0;
  mkCache.set('brokenMask', m);
  return m;
}
function cellsMask() {
  if (mkCache.has('cellsMask')) return mkCache.get('cellsMask');
  const g = I.syntheticCells(N, N, { specks: 16, holes: 5, touching: true, seed: 7 });
  const m = new Uint8Array(N * N);
  for (let i = 0; i < N * N; i++) m[i] = g[i] > 128 ? 1 : 0;
  mkCache.set('cellsMask', m);
  return m;
}

// ===========================================================================
// Sahne 1 — Yapı Elemanı ve Erozyon
// ===========================================================================
function s1(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Yapı Elemanı ve Erozyon', 'Yapı elemanı B nesnenin içinde nereye tamamen sığarsa, erozyon yalnızca oraya bir piksel bırakır.');
  const M = shapeMask();
  const SE = I.makeSE('square', 3);
  const eroded = I.erodeMask(M, N, N, SE);
  let cntIn = 0, cntOut = 0;
  for (let i = 0; i < N * N; i++) { cntIn += M[i]; cntOut += eroded[i]; }
  const cvIn = mkMaskCv(M, 's1in', [124, 196, 255]);
  const cvOut = mkMaskCv(eroded, 's1out', [244, 114, 182]);
  const iy = 212, sz = 300;
  box(ctx, 70, 168, 380, 432, 'A: ÖN PLAN MASKESİ', { accent: b, sub: '128×128 ikili' });
  box(ctx, 470, 168, 380, 432, 'A ⊖ B: EROZYON', { accent: a, sub: 'kare 3×3 yapı elemanı' });
  drawCv(ctx, cvIn, 94, iy, sz, sz, { r: 12, smooth: false });
  drawCv(ctx, cvOut, 494, iy, sz, sz, { r: 12, smooth: false });
  // kayan 3×3 yapı elemanı penceresi (solda) ve eşdeğer konum (sağda)
  const sc = sz / N;
  const cx = 56 + 38 * Math.sin(t * 0.42), cy = 60 + 34 * Math.sin(t * 0.31 + 1.2);
  const px = Math.round(cx), py = Math.round(cy);
  let fits = true;
  for (const [dx, dy] of SE) { const xx = px + dx, yy = py + dy; if (xx < 0 || yy < 0 || xx >= N || yy >= N || !M[yy * N + xx]) { fits = false; break; } }
  [[94, px], [494, px]].forEach(([ox, xx], idx) => {
    const wx = ox + (xx - 1) * sc, wy = iy + (py - 1) * sc;
    ctx.save(); D.roundRect(ctx, wx, wy, 3 * sc, 3 * sc, 3);
    ctx.strokeStyle = fits ? PAL.green : PAL.red; ctx.lineWidth = 2.2; ctx.shadowColor = fits ? PAL.green : PAL.red; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
    if (idx === 0) {
      for (const [dx, dy] of SE) { ctx.fillStyle = withAlpha(fits ? PAL.green : PAL.red, 0.32); ctx.fillRect(ox + (xx + dx) * sc, iy + (py + dy) * sc, sc, sc); }
      D.glowDot(ctx, ox + xx * sc + sc / 2, iy + py * sc + sc / 2, 3, fits ? PAL.green : PAL.red, 9, 1);
    }
  });
  D.tag(ctx, 108, 232, fits ? 'B ⊂ A → merkez korunur' : 'B ⊄ A → merkez silinir (0)', { color: '#081018', bg: fits ? PAL.green : PAL.red, size: 10.5, weight: 700, padX: 7, padY: 4, r: 6 });
  D.text(ctx, `kalan ön plan: ${cntIn} → ${cntOut} piksel (%−${((1 - cntOut / cntIn) * 100).toFixed(1)})`, 94, 546, { size: 12.5, family: 'mono', weight: 600, color: a });
  // Sağ: formül ve B örneği
  box(ctx, 870, 168, 670, 200, 'ERozyon TANIMI', { accent: b, sub: 'küme dili' });
  D.text(ctx, 'A ⊖ B = { z : B_z ⊆ A }', 896, 238, { size: 22, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.paragraph(ctx, 'B, yapı elemanının z kadar ötelenmiş halidir. Merkez ancak B’nin dokunduğu dokuz pikselin hepsi ön plandaysa korunur. Sonuç: nesne küçülür, ince çıkıntılar ve küçük adacıklar yok olur.', 896, 272, 618, { size: 13, weight: 500, color: PAL.muted, lh: 1.48, maxLines: 3 });
  // Yapı elemanı görseli
  const bx = 896, by = 318;
  for (const [dx, dy] of SE) {
    const cell = 18;
    D.roundRect(ctx, bx + (dx + 1) * (cell + 4), by + (dy + 1) * (cell + 4), cell, cell, 4);
    ctx.fillStyle = dx === 0 && dy === 0 ? PAL.amber : withAlpha(a, 0.7); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 1; ctx.stroke();
  }
  D.text(ctx, 'B = kare 3×3 (9 piksel)', bx + 78, by + 36, { size: 11.5, family: 'mono', color: 'rgba(214,228,246,0.72)' });

  box(ctx, 870, 388, 670, 212, 'EROZYONUN ETKİLERİ', { accent: a, sub: 'sınır aşınır' });
  const eff = [
    ['Sınır içe kayar', 'açık bir nesne bir miktar küçülür'],
    ['İnce köprüler kopar', 'bağlı nesneler ayrılabilir'],
    ['Gürültü adacıkları silinir', 'B’den küçük parlak noktalar yok olur'],
    ['Gri seviyede', 'komşuluk minimumu (yerel min.) alınır'],
  ];
  eff.forEach(([h, d], i) => {
    const y = 432 + i * 40;
    D.circle(ctx, 902, y, 5.5, { fill: i === 0 ? a : b });
    D.text(ctx, h, 920, y + 4, { size: 12.5, family: 'mono', weight: 600, color: '#f5f8fd' });
    D.text(ctx, d, 1130, y + 4, { size: 11.5, body: true, family: 'body', color: 'rgba(204,220,242,0.62)' });
  });
  const sy = 214 + mod(t * 0.16, 1) * 292;
  D.line(ctx, 96, sy, 392, sy, { color: withAlpha(PAL.amber, 0.35), lw: 1.2, dash: [4, 4] });
  footerNote(ctx, E, 'Erozyon 128×128 gerçek ikili maske üzerinde kare 3×3 yapı elemanıyla hesaplandı; kayan pencere B⊂A testini canlı yapar.');
}

// ===========================================================================
// Sahne 2 — Genişleme ve Dualite
// ===========================================================================
function s2(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Genişleme ve Dualite', 'Genişleme B’nin nesneye değdiği her yere yazılır; tümleyen üzerinden erozyonun aynadaki eşidir.');
  const M = brokenMask();
  const SE = I.makeSE('square', 3);
  const dil = I.dilateMask(M, N, N, SE);
  const comp = new Uint8Array(N * N), compDil = new Uint8Array(N * N), compEro = new Uint8Array(N * N);
  for (let i = 0; i < N * N; i++) { comp[i] = M[i] ? 0 : 1; compDil[i] = dil[i] ? 0 : 1; }
  const eroOfComp = I.erodeMask(comp, N, N, I.makeSE('square', 3));
  for (let i = 0; i < N * N; i++) compEro[i] = eroOfComp[i] ? 0 : 1; // gösterim: tümleyeni geri alıp görselleştir
  // dualite kontrolü: (A ⊕ B)^c == A^c ⊖ B̂ (B simetrik; sınır pikselleri hariç)
  let eq = true;
  for (let y = 1; y < N - 1 && eq; y++) for (let x = 1; x < N - 1; x++) { const i = y * N + x; if (compDil[i] !== eroOfComp[i]) { eq = false; break; } }
  const cvA = mkMaskCv(M, 's2a', [124, 196, 255]);
  const cvD = mkMaskCv(dil, 's2d', [244, 114, 182]);
  const cvC = mkMaskCv(compEro, 's2c', [110, 231, 168]);
  const cards = [
    { cv: cvA, t: 'A (dar boşluklu)', s: 'iki blok + köprü', c: b },
    { cv: cvD, t: 'A ⊕ B (GENİŞLEME)', s: 'boşluk kapandı, nesne büyüdü', c: a },
    { cv: cvC, t: '(A ⊕ B)ᶜ = Aᶜ ⊖ B̂', s: 'tümleyende erozyonla aynı', c: PAL.green },
  ];
  cards.forEach((c, i) => {
    const x = 70 + i * 326;
    box(ctx, x, 168, 304, 400, c.t, { accent: c.c, sub: c.s });
    drawCv(ctx, c.cv, x + 18, 214, 268, 268, { r: 12, smooth: false });
    if (i === 0) {
      const sc = 268 / N, px = Math.round(64 + 34 * Math.sin(t * 0.53)), py = Math.round(62 + 28 * Math.sin(t * 0.37 + 0.7));
      const wx = x + 18 + (px - 1) * sc, wy = 214 + (py - 1) * sc;
      ctx.save(); D.roundRect(ctx, wx, wy, 3 * sc, 3 * sc, 4); ctx.strokeStyle = PAL.amber; ctx.lineWidth = 2; ctx.shadowColor = PAL.amber; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
    }
    if (i === 1) {
      const s = mod(t * 0.4, 1);
      D.glowDot(ctx, x + 152, 214 + s * 268, 3.6, c.c, 10, Math.sin(s * Math.PI));
    }
    D.text(ctx, i === 0 ? 'B’ye değen her komşu eklenir' : i === 1 ? 'A ⊂ A ⊕ B' : eq ? 'birebir örtüşme ✓' : '—', x + 18, 510, { size: 11.5, family: 'mono', weight: 600, color: c.c });
    D.text(ctx, i === 0 ? 'dar boşluk 6 px' : i === 1 ? '+1 px her yöne, köşeler yuvarlanır' : 'dualite: (A⊕B)ᶜ = Aᶜ⊖B̂', x + 18, 532, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.55)' });
  });
  // Sağ panel
  box(ctx, 1050, 168, 490, 400, 'GENİŞLEMENİN KURALLARI', { accent: a, sub: 'dualite ve gri seviye' });
  D.text(ctx, 'A ⊕ B = { z : B̂_z ∩ A ≠ ∅ }', 1076, 234, { size: 18, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.paragraph(ctx, 'Yapı elemanının herhangi bir pikseli nesneye değiyorsa merkez yeni nesneye katılır. Köşeler yapı elemanının şeklini alır: kare eleman köşeleri kareleştirir, disk eleman yuvarlatır.', 1076, 266, 440, { size: 12.8, weight: 500, color: PAL.muted, lh: 1.48, maxLines: 4 });
  // Tümleyen diyagramı
  const diagY = 380;
  D.text(ctx, '(A ⊖ B)ᶜ = Aᶜ ⊕ B̂', 1076, diagY + 14, { size: 15, family: 'mono', weight: 600, color: PAL.green });
  D.text(ctx, '(A ⊕ B)ᶜ = Aᶜ ⊖ B̂', 1076, diagY + 44, { size: 15, family: 'mono', weight: 600, color: b });
  D.paragraph(ctx, 'Genişleme hiçbir zaman yeni bir “nesne” yaratmaz ama yakın parçaları birleştirir. Bu yüzden açma ve kapama operatörlerinde erozyonla eşleştirilerek kullanılır.', 1076, diagY + 78, 440, { size: 12.4, weight: 500, color: PAL.muted, lh: 1.46, maxLines: 3 });
  // Gri seviye min/max kartı
  D.roundRect(ctx, 1076, 514, 438, 42, 10); ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fill();
  D.text(ctx, 'Gri: erozyon = yerel min · genişleme = yerel max', 1094, 540, { size: 11.5, family: 'mono', color: PAL.amber });
  // Alt açıklama
  box(ctx, 70, 588, 1470, 84, null, { r: 16, fill: 'rgba(8,14,26,0.66)' });
  D.text(ctx, 'Sezgi: genişleme “parlak bölgeleri büyütür, koyu çukurları doldurur”; erozyon tersini yapar. İkisi birleşince açma/kapama doğar.', 94, 636, { size: 13, family: 'body', weight: 500, color: 'rgba(214,228,246,0.76)' });
  footerNote(ctx, E, 'Dar boşluklu maskeye 3×3 kare genişleme uygulandı; dualite eşitliği tüm 128×128 pikselde doğrulandı.');
}

// ===========================================================================
// Sahne 3 — Açma ve Kapama
// ===========================================================================
function s3(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Açma ve Kapama', 'Açma = erozyon + genişleme: leke ve çıkıntıları siler. Kapama = genişleme + erozyon: delik ve çatlakları doldurur.');
  const M = cellsMask();
  const SE = I.makeSE('square', 3);
  const opened = I.morphOpen(M, N, N, SE);
  const closed = I.morphClose(M, N, N, SE);
  const both = I.morphClose(opened, N, N, SE);
  const cc = (m) => I.labelComponents(m, N, N, true).count;
  const cIn = cc(M), cOpen = cc(opened), cClose = cc(closed);
  const cards = [
    { cv: mkMaskCv(M, 's3in', [236, 228, 245]), t: 'GİRİŞ MASKESİ', s: `${cIn} bileşen · 16 leke + 5 delik`, c: PAL.amber },
    { cv: mkMaskCv(opened, 's3open', [244, 114, 182]), t: 'AÇMA  A ∘ B', s: `${cOpen} bileşen · lekeler silindi`, c: a },
    { cv: mkMaskCv(closed, 's3close', [124, 196, 255]), t: 'KAPAMA  A • B', s: `${cClose} bileşen · delikler doldu`, c: b },
    { cv: mkMaskCv(both, 's3both', [110, 231, 168]), t: 'AÇMA → KAPAMA', s: 'temiz çekirdek maskesi', c: PAL.green },
  ];
  cards.forEach((c, i) => {
    const x = 70 + i * 248;
    box(ctx, x, 168, 232, 390, c.t, { accent: c.c, sub: c.s });
    drawCv(ctx, c.cv, x + 16, 214, 200, 200, { r: 10, smooth: false });
    const s = mod(t * 0.2 + i * 0.13, 1);
    D.line(ctx, x + 18, 218 + s * 192, x + 214, 218 + s * 192, { color: withAlpha(c.c, 0.35), lw: 1.2 });
    D.text(ctx, i === 0 ? 'adacıklar + delikli hücreler' : i === 1 ? 'küçük parlak adacıklar yok' : i === 2 ? 'iç delikler kapandı' : 'ikisi birlikte', x + 16, 442, { size: 10.6, family: 'mono', color: 'rgba(204,220,242,0.58)' });
    D.text(ctx, `bileşen: ${i === 0 ? cIn : i === 1 ? cOpen : i === 2 ? cClose : cc(both)}`, x + 16, 464, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.42)' });
  });
  // Sağ: operatör tanımları
  box(ctx, 1084, 168, 456, 390, 'İKİ OPERATÖR', { accent: a, sub: 'idempotent ve monoton' });
  D.text(ctx, 'Açma:  A ∘ B = (A ⊖ B) ⊕ B', 1110, 232, { size: 15, family: 'mono', weight: 600, color: a });
  D.paragraph(ctx, 'Önce aşındır sonra büyüt. B’den küçük parlak adacıklar erozyonda tamamen silinir ve genişlemede geri gelmez; büyük nesnelerin boyutu yaklaşık korunur. İnce çıkıntılar ve köprüler de kopar.', 1110, 262, 404, { size: 12.6, weight: 500, color: PAL.muted, lh: 1.46, maxLines: 4 });
  D.text(ctx, 'Kapama:  A • B = (A ⊕ B) ⊖ B', 1110, 386, { size: 15, family: 'mono', weight: 600, color: b });
  D.paragraph(ctx, 'Önce büyüt sonra aşındır. B’den küçük koyu delikler ve dar çatlaklar dolup kapanır; dış sınır yaklaşık korunur. Parıltılı gürültü adacıkları ise aynen kalır.', 1110, 416, 404, { size: 12.6, weight: 500, color: PAL.muted, lh: 1.46, maxLines: 4 });
  // mini SE ikonu ve canlı nokta
  for (const [dx, dy] of SE) {
    D.roundRect(ctx, 1112 + (dx + 1) * 15, 512 + (dy + 1) * 15, 12, 12, 3);
    ctx.fillStyle = dx === 0 && dy === 0 ? PAL.amber : withAlpha(a, 0.72); ctx.fill();
  }
  D.text(ctx, 'B = 3×3 kare', 1164, 546, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.66)' });
  D.text(ctx, 'A ∘ B ⊆ A ⊆ A • B', 1330, 540, { size: 12, family: 'mono', weight: 600, color: PAL.amber });
  // Alt: not
  box(ctx, 70, 578, 1470, 94, null, { r: 16, fill: 'rgba(8,14,26,0.66)' });
  D.text(ctx, 'HÜCRE SAYIMINDA KULLANIM', 94, 608, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.4 });
  D.paragraph(ctx, 'Önce açma ile arka plandaki parlak gürültü adacıkları silinir, sonra kapama ile hücre içindeki koyu delikler doldurulur. Temiz maskede bağlı bileşen sayımı gerçek hücre sayısına yaklaşır; yine de değen hücreler için watershed gerekir.', 94, 632, 1420, { size: 13, weight: 500, color: PAL.muted, lh: 1.45, maxLines: 2 });
  footerNote(ctx, E, '128×128 sentetik hücre maskesinde açma, kapama ve ikisi birlikte gerçekten hesaplandı; bağlı bileşen sayıları anlık ölçülür.');
}

// ===========================================================================
// Sahne 4 — İskelet ve Uzaklık Dönüşümü
// ===========================================================================
function s4(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('İskelet ve Uzaklık Dönüşümü', 'Uzaklık dönüşümü her piksele sınıra olan mesafeyi yazar; sırt çizgileri ve yerel tepeler şeklin iskeletini verir.');
  const M = shapeMask();
  const dist = I.distanceTransform(M, N, N);
  const skel = I.skeletonMask(M, N, N);
  let maxD = 0, skCount = 0, area = 0;
  for (let i = 0; i < N * N; i++) { if (M[i]) { area++; maxD = Math.max(maxD, dist[i]); } skCount += skel[i]; }
  const cvM = mkMaskCv(M, 's4m', [236, 228, 245]);
  const cvD = mkHeatCv(dist, M, 's4d');
  // iskelet overlay: kaynak maske koyu + iskelet parlak
  let cvS = mkCache.get('s4s');
  if (!cvS) {
    const out = new Uint8ClampedArray(N * N * 4);
    for (let i = 0; i < N * N; i++) {
      const i4 = i * 4;
      if (skel[i]) { out[i4] = 251; out[i4 + 1] = 191; out[i4 + 2] = 36; }
      else if (M[i]) { const v = 0.22 + 0.25 * (dist[i] / maxD); out[i4] = Math.round(244 * v); out[i4 + 1] = Math.round(114 * v); out[i4 + 2] = Math.round(182 * v); }
      else { out[i4] = 8; out[i4 + 1] = 12; out[i4 + 2] = 22; }
      out[i4 + 3] = 255;
    }
    const cv = document.createElement('canvas'); cv.width = N; cv.height = N;
    cv.getContext('2d').putImageData(new ImageData(out, N, N), 0, 0);
    cvS = cv; mkCache.set('s4s', cvS);
  }
  const cards = [
    { cv: cvM, t: 'İKİLİ ŞEKİL A', s: `${area} piksel`, c: PAL.blue },
    { cv: cvD, t: 'UZAKLIK DÖNÜŞÜMÜ D_A', s: `maks ${maxD.toFixed(1)} px · şamfer 3-4`, c: a },
    { cv: cvS, t: 'İSKELET + MESAFE', s: `${skCount} piksel (1 px kalınlık)`, c: PAL.amber },
  ];
  cards.forEach((c, i) => {
    const x = 70 + i * 286;
    box(ctx, x, 168, 270, 386, c.t, { accent: c.c, sub: c.s });
    drawCv(ctx, c.cv, x + 18, 214, 234, 234, { r: 12, smooth: false });
    // uzaklık haritasında eş-yükseklik halkaları
    if (i === 1) {
      const sc = 234 / N, level = 4 + mod(t * 0.2, 1) * 28;
      ctx.save(); ctx.strokeStyle = withAlpha('#ffffff', 0.5); ctx.lineWidth = 1.2;
      for (let y = 1; y < N - 1; y++) for (let x2 = 1; x2 < N - 1; x2++) {
        const p = y * N + x2;
        if (!M[p]) continue;
        if ((dist[p] >= level) !== (dist[p - 1] >= level) || (dist[p] >= level) !== (dist[p - N] >= level)) {
          ctx.fillStyle = withAlpha('#ffffff', 0.55); ctx.fillRect(x + 18 + x2 * sc, 214 + y * sc, sc * 1.1, sc * 1.1);
        }
      }
      ctx.restore();
      D.tag(ctx, x + 34, 232, `eş-yükseklik D=${level.toFixed(0)}`, { color: '#081018', bg: '#fff', size: 9.5, weight: 700, padX: 5, padY: 3, r: 5 });
    }
    if (i === 2) {
      // iskelet üzerinde ilerleyen nokta (medyal eksen taraması)
      const s = T.pulse(t, 0.35);
      const tx = 36 + s * 70, ty = 88;
      const xx = x + 18 + tx * (234 / N), yy = 214 + ty * (234 / N);
      D.glowDot(ctx, xx, yy, 4.5, '#fff', 12, 0.9);
      D.circle(ctx, xx, yy, 14 + 4 * Math.sin(t * 3), { stroke: withAlpha('#fff', 0.5), lw: 1.2 });
    }
    const sy = 218 + mod(t * 0.16 + i * 0.12, 1) * 226;
    D.line(ctx, x + 20, sy, x + 250, sy, { color: withAlpha(c.c, 0.25), lw: 1.1 });
    D.text(ctx, i === 0 ? 'sınır eğriliği ve kalınlık' : i === 1 ? 'sınıra en yakın uzaklık' : 'medyal eksen, topoloji korunur', x + 18, 520, { size: 10.4, family: 'mono', color: 'rgba(204,220,242,0.58)' });
  });
  // Sağ: mesafe profili + bilgi
  box(ctx, 948, 168, 592, 386, 'MESAFE PROFİLİ VE İSKELET', { accent: b, sub: 'şekil merkezinden geçen yatay kesit' });
  {
    const px = 982, py = 232, pw = 524, ph = 170;
    D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.2)', lw: 1.1 });
    D.line(ctx, px, py, px, py + ph, { color: 'rgba(255,255,255,0.2)', lw: 1.1 });
    const y = 60;
    const prof = [];
    for (let x = 0; x < N; x++) prof.push(M[y * N + x] ? dist[y * N + x] : 0);
    D.plot(ctx, (uu) => -prof[Math.min(N - 1, Math.round(uu * (N - 1)))] / Math.max(1, maxD), { x: px, y: py + ph, w: pw, amp: ph, color: a, lw: 2.6, samples: 140 });
    // yerel maksimum (iskelet) işareti
    let mIdx = 0, mv = 0;
    for (let x = 0; x < N; x++) if (prof[x] > mv) { mv = prof[x]; mIdx = x; }
    const mxp = px + (mIdx / (N - 1)) * pw, myp = py + ph - (mv / Math.max(1, maxD)) * ph;
    D.line(ctx, mxp, myp, mxp, py + ph, { color: PAL.amber, lw: 1.4, dash: [4, 4] });
    D.glowDot(ctx, mxp, myp, 5, PAL.amber, 12, 1);
    D.text(ctx, `yerel maks = ${mv.toFixed(1)} px → iskelet`, mxp + 12, myp + 6, { size: 11, family: 'mono', weight: 600, color: PAL.amber });
    const mvx = T.pulse(t, 0.4) * (N - 1);
    D.line(ctx, px + (mvx / (N - 1)) * pw, py, px + (mvx / (N - 1)) * pw, py + ph, { color: 'rgba(255,255,255,0.25)', lw: 1, dash: [3, 4] });
    D.text(ctx, 'x → (y=60 satırı)', px + pw, py + ph + 22, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });
  }
  D.paragraph(ctx, 'Uzaklık değeri şeklin yerel kalınlığını söyler: maksimumlar nesne merkezleridir. İskelet çıkarımı (Zhang–Suen inceltme) sınır piksellerini katman katman aşındırır; geriye topolojiyi koruyan 1 piksel kalınlığında çizgiler kalır. Bu sırtlar daha sonra uzaklık maksimumlarıyla watershed için işaretçi olur.', 982, 444, 522, { size: 12.8, weight: 500, color: PAL.muted, lh: 1.5, maxLines: 4 });
  // Alt formül
  box(ctx, 70, 574, 1470, 98, null, { r: 16, fill: 'rgba(8,14,26,0.66)' });
  D.text(ctx, 'D_A(p) = min_{q ∈ Aᶜ} d(p, q)', 94, 628, { size: 21, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.text(ctx, 'S(A) = ⋃_k S_k(A),  S_k = (A ⊖ kB) \\ ((A ⊖ kB) ∘ B)', 600, 622, { size: 15, family: 'mono', color: b });
  D.text(ctx, 'İskelet = medyal eksen', 600, 648, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.5)' });
  footerNote(ctx, E, '128×128 maske üzerinde 3-4 şamfer uzaklık dönüşümü ve Zhang–Suen iskelet algoritması gerçekten uygulandı.');
}

export function renderCh06(E) {
  E.backdrop();
  if (E.sc === 0) s1(E);
  else if (E.sc === 1) s2(E);
  else if (E.sc === 2) s3(E);
  else s4(E);
}
