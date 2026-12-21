// Bölüm 08 — Segmentasyon (4 sahne)
import * as D from '../engine/draw.js';
import { PAL, T, box, drawCv, thumb, histDraw, matrixDraw, arrowTag, footerNote, badge, I } from './helpers.js';

const { TAU, clamp, lerp, withAlpha, mod } = D;
const c8 = new Map();

function grayCv(gray, w, h, key) {
  if (c8.has(key)) return c8.get(key);
  const rgba = I.grayToRgb(gray, w, h);
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  cv.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(rgba), w, h), 0, 0);
  c8.set(key, cv); return cv;
}
function rgbaCv(rgba, w, h, key) {
  if (c8.has(key)) return c8.get(key);
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  cv.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(rgba), w, h), 0, 0);
  c8.set(key, cv); return cv;
}
function maskCv(mask, w, h, key, col = [244, 114, 182], bg = [9, 14, 26]) {
  if (c8.has(key)) return c8.get(key);
  const out = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < w * h; i++) { const c = mask[i] ? col : bg; out[i * 4] = c[0]; out[i * 4 + 1] = c[1]; out[i * 4 + 2] = c[2]; out[i * 4 + 3] = 255; }
  return rgbaCv(out, w, h, key);
}
function hslColor(id) {
  const hue = (id * 137.508) % 360;
  const c = 0.6, l = 0.55;
  const k = (n) => (n + hue / 30) % 12;
  const a = c * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
  return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
}

// ===========================================================================
// Sahne 1 — Eşikleme ve Otsu
// ===========================================================================
function s1(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Eşikleme ve Otsu', 'Otsu, histogramdaki iki tepe arasındaki vadiyi sınıflar arası varyansı en büyükleyerek otomatik bulur.');
  const S = 96;
  const data = c8.get('ot_data') || (() => {
    const g = I.syntheticCells(S, S, { specks: 8, holes: 4, touching: true, seed: 5 });
    const hist = I.histogram(g, 256);
    const otsu = I.otsuFromHist(hist, S * S);
    const T = otsu.threshold;
    const mask = new Uint8Array(S * S);
    for (let i = 0; i < S * S; i++) mask[i] = g[i] > T ? 1 : 0;
    // varyans eğrisi
    const varCurve = new Float32Array(256);
    let total = S * S, sumAll = 0;
    for (let k = 0; k < 256; k++) sumAll += k * hist[k];
    let wB = 0, sumB = 0;
    for (let k = 0; k < 256; k++) {
      wB += hist[k]; sumB += k * hist[k];
      const wF = total - wB;
      if (wB > 0 && wF > 0) { const mB = sumB / wB, mF = (sumAll - sumB) / wF; varCurve[k] = (wB * wF * (mB - mF) ** 2) / (total * total); }
    }
    const res = { g, hist, otsu, T, mask, varCurve, cvG: grayCv(g, S, S, 'ot_g'), cvM: maskCv(mask, S, S, 'ot_m', [244, 114, 182]), cvO: null };
    // sınır overlay
    const ov = new Uint8ClampedArray(S * S * 4);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const i = y * S + x; const gv = Math.round(g[i] * 0.5);
      let r = gv, gg = gv, bb = gv;
      if (mask[i]) { r = 120 + gv * 0.4; gg = 60 + gv * 0.2; bb = 90 + gv * 0.3; }
      if (x > 0 && y > 0 && x < S - 1 && y < S - 1) {
        if (mask[i] !== mask[i - 1] || mask[i] !== mask[i + 1] || mask[i] !== mask[i - S] || mask[i] !== mask[i + S]) { r = 255; gg = 225; bb = 240; }
      }
      ov[i * 4] = r; ov[i * 4 + 1] = gg; ov[i * 4 + 2] = bb; ov[i * 4 + 3] = 255;
    }
    res.cvO = rgbaCv(ov, S, S, 'ot_o');
    c8.set('ot_data', res);
    return res;
  })();
  const cards = [
    { cv: data.cvG, t: 'GİRİŞ (GRİ)', s: 'hücre sentetiği 96×96', c: b },
    { cv: data.cvM, t: `İKİLİ MASKE (f > ${data.T})`, s: 'Otsu eşiği', c: a },
    { cv: data.cvO, t: 'SINIR ÖRTÜŞMESİ', s: 'beyaz = geçiş pikselleri', c: PAL.amber },
  ];
  cards.forEach((c, i) => {
    const x = 70 + i * 252;
    box(ctx, x, 168, 240, 326, c.t, { accent: c.c, sub: c.s });
    drawCv(ctx, c.cv, x + 14, 214, 212, 212, { r: 10, smooth: false });
    const sy = 218 + mod(t * 0.2 + i * 0.12, 1) * 204;
    D.line(ctx, x + 16, sy, x + 224, sy, { color: withAlpha(c.c, 0.3), lw: 1.1 });
    D.text(ctx, i === 0 ? 'iki modlu histogram' : i === 1 ? `ön plan %${((data.mask.reduce((s, v) => s + v, 0) / (S * S)) * 100).toFixed(1)}` : 'kenarlar keskin', x + 14, 460, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.58)' });
  });
  // Histogram
  box(ctx, 840, 168, 700, 236, 'HİSTOGRAM VE OTSU EŞİĞİ', { accent: a, sub: `T = ${data.T} · σ_B² = ${data.otsu.variance.toFixed(0)}` });
  {
    const px = 876, py = 222, pw = 630, ph = 128;
    D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.2)', lw: 1.1 });
    const h = data.hist; let hm = 1; for (const v of h) hm = Math.max(hm, v);
    for (let k = 0; k < 256; k++) {
      const bh = (h[k] / hm) * ph;
      ctx.fillStyle = k <= data.T ? withAlpha(a, 0.72) : withAlpha(b, 0.72);
      ctx.fillRect(px + (k / 255) * pw, py + ph - bh, (pw / 255) + 0.6, bh);
    }
    const tx = px + (data.T / 255) * pw;
    D.line(ctx, tx, py - 8, tx, py + ph, { color: PAL.amber, lw: 2, dash: [6, 4] });
    D.tag(ctx, tx + 8, py + 14, `T = ${data.T}`, { color: '#1a1203', bg: PAL.amber, size: 11, weight: 700, padX: 7, padY: 4, r: 6 });
    D.text(ctx, 'koyu sınıf (≤ T)', px + 8, py + 16, { size: 10.5, family: 'mono', weight: 600, color: a });
    D.text(ctx, 'parlak sınıf (> T)', px + pw - 8, py + 16, { size: 10.5, family: 'mono', weight: 600, color: b, align: 'right' });
    D.text(ctx, '0', px, py + ph + 22, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.5)' });
    D.text(ctx, '255', px + pw, py + ph + 22, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });
    D.text(ctx, 'gri seviye →', px + pw / 2, py + ph + 22, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'center' });
  }
  // Varyans eğrisi
  box(ctx, 70, 510, 760, 162, 'SINIFLAR ARASI VARYANS σ_B²(t)', { accent: b, sub: 'maksimum = Otsu eşiği' });
  {
    const px = 106, py = 550, pw = 690, ph = 90;
    D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.2)', lw: 1.1 });
    const vmax = Math.max(...data.varCurve, 1);
    D.plot(ctx, (uu) => -data.varCurve[Math.round(uu * 255)] / vmax, { x: px, y: py + ph, w: pw, amp: ph, color: a, lw: 2.6, samples: 200, glow: 6 });
    const tx = px + (data.T / 255) * pw, ty = py + ph - (data.varCurve[data.T] / vmax) * ph;
    D.line(ctx, tx, py, tx, py + ph, { color: withAlpha(PAL.amber, 0.6), lw: 1.4, dash: [4, 4] });
    D.glowDot(ctx, tx, ty, 5, PAL.amber, 12, 1);
    const mv = T.pulse(t, 0.4);
    const mxx = px + mv * pw, myy = py + ph - (data.varCurve[Math.round(mv * 255)] / vmax) * ph;
    D.circle(ctx, mxx, myy, 4.5, { stroke: '#fff', lw: 1.5 });
    D.text(ctx, `t = ${Math.round(mv * 255)} → σ_B² = ${data.varCurve[Math.round(mv * 255)].toFixed(0)}`, px + pw, py - 2, { size: 10.5, family: 'mono', weight: 600, color: '#fff', align: 'right' });
    D.text(ctx, 't (eşik) →', px + pw, py + ph + 22, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });
  }
  // Formül paneli
  box(ctx, 850, 424, 690, 248, 'OTSU ÖLÇÜTÜ', { accent: PAL.amber, sub: 'ω₀, ω₁ sınıf ağırlıkları' });
  D.text(ctx, 'σ_B²(t) = ω₀(t)·ω₁(t)·[μ₀(t) − μ₁(t)]²', 876, 488, { size: 17.5, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.text(ctx, 't* = argmax_t σ_B²(t)', 876, 524, { size: 15, family: 'mono', color: a });
  const vals = [
    ['Seçilen eşik T', `${data.T}`], ['ω₀ (koyu)', data.otsu.omega0.toFixed(3)],
    ['μ₀', data.otsu.mu0.toFixed(1)], ['μ₁', data.otsu.mu1.toFixed(1)],
  ];
  vals.forEach(([l, v], i) => {
    const x = 876 + (i % 2) * 316, y = 566 + Math.floor(i / 2) * 36;
    D.text(ctx, l, x, y, { size: 11, family: 'mono', color: 'rgba(204,220,242,0.55)' });
    D.text(ctx, v, x + 280, y, { size: 13, family: 'mono', weight: 600, color: i === 0 ? PAL.amber : '#f5f8fd', align: 'right' });
  });
  D.paragraph(ctx, 'Toplam varyans sabit olduğundan sınıflar arası varyansı büyütmek sınıf içi varyansı küçültmektir. Histogram iki belirgin tepe içerdiğinde son derece hızlı ve etkilidir; düzensiz aydınlatmada yerel eşikleme gerekir.', 876, 640, 640, { size: 11.8, weight: 500, color: PAL.muted, lh: 1.42, maxLines: 2 });
  footerNote(ctx, E, '96×96 sentetik hücre görüntüsünde tüm eşikler için Otsu varyansı hesaplandı; T ve ikili maske gerçek çıktıdır.');
}

// ===========================================================================
// Sahne 2 — Bölge Büyütme ve Bağlı Bileşenler
// ===========================================================================
function s2(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Bölge Büyütme ve Bağlı Bileşenler', 'Tohumdan başlayıp benzer komşuları katan tarama, aynı özellikteki pikselleri tek nesne olarak etiketler.');
  const S = 96;
  const data = c8.get('region_data') || (() => {
    const g = I.syntheticCells(S, S, { specks: 0, holes: 2, touching: false, seed: 11 });
    const mask = new Uint8Array(S * S);
    for (let i = 0; i < S * S; i++) mask[i] = g[i] > 128 ? 1 : 0;
    const { labels, count } = I.labelComponents(mask, S, S, true);
    // tohumlar: her bileşenin ağırlık merkezi
    const sums = Array.from({ length: count + 1 }, () => ({ x: 0, y: 0, n: 0 }));
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const l = labels[y * S + x]; if (l) { sums[l].x += x; sums[l].y += y; sums[l].n++; } }
    const seeds = sums.slice(1).map((s, i) => ({ id: i + 1, x: Math.round(s.x / s.n), y: Math.round(s.y / s.n), area: s.n }));
    // her pikselin kendi tohumuna uzaklığı
    const dist = new Float32Array(S * S);
    let maxD = 1;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const l = labels[y * S + x]; if (!l) continue;
      const sd = seeds[l - 1]; const d = Math.hypot(x - sd.x, y - sd.y);
      dist[y * S + x] = d; if (d > maxD) maxD = d;
    }
    const cvIn = maskCv(mask, S, S, 'rg_in', [214, 228, 246]);
    const out = new Uint8ClampedArray(S * S * 4);
    for (let i = 0; i < S * S; i++) {
      const c = mask[i] ? hslColor(labels[i] || 1) : [8, 12, 22];
      out[i * 4] = c[0]; out[i * 4 + 1] = c[1]; out[i * 4 + 2] = c[2]; out[i * 4 + 3] = 255;
    }
    const cvLab = rgbaCv(out, S, S, 'rg_lab');
    const res = { g, mask, labels, count, seeds, dist, maxD, cvIn, cvLab };
    c8.set('region_data', res);
    return res;
  })();
  box(ctx, 70, 168, 560, 504, 'TOHUMDAN BÜYÜME (BFS)', { accent: a, sub: `${data.count} bileşen · tohumlar merkezde` });
  {
    const ix = 148, iy = 218, sz = 340, sc = sz / S;
    D.roundRect(ctx, ix, iy, sz, sz, 12); ctx.fillStyle = 'rgba(5,9,18,0.92)'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.13)'; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.save(); D.roundRect(ctx, ix, iy, sz, sz, 12); ctx.clip();
    // büyüyen dalga: yarıçap (0..1.15) döngüsel
    const phase = mod(t * 0.16, 1);
    const R = phase * 1.12 * data.maxD;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const i = y * S + x; if (!data.mask[i]) continue;
      const l = data.labels[i];
      if (data.dist[i] <= R) {
        const c = hslColor(l);
        const front = data.dist[i] > R - 3.2;
        ctx.fillStyle = front ? `rgb(255,245,252)` : `rgb(${c[0]},${c[1]},${c[2]})`;
        ctx.fillRect(ix + x * sc, iy + y * sc, sc + 0.4, sc + 0.4);
      }
    }
    ctx.restore();
    data.seeds.forEach((sd, i) => {
      const px = ix + sd.x * sc, py = iy + sd.y * sc;
      D.glowDot(ctx, px, py, 4.5, '#fff', 12, 0.95);
      D.circle(ctx, px, py, 8 + 3 * Math.sin(t * 2.5 + i), { stroke: PAL.amber, lw: 1.6 });
      D.tag(ctx, px + 12, py - 10, `T${sd.id}`, { color: '#1a1203', bg: PAL.amber, size: 9.5, weight: 700, padX: 4, padY: 2.5, r: 4 });
    });
    D.text(ctx, `dalga yarıçapı ≈ ${R.toFixed(1)} px · kuyruk FIFO`, ix, iy + sz + 24, { size: 11.5, family: 'mono', weight: 600, color: PAL.amber });
    D.paragraph(ctx, 'Tohum kuyruğa atılır; kuyruktan çekilen pikselin benzer (ve etiketsiz) komşuları aynı etiketle kuyruğa eklenir. Bağlı bileşen etiketlemede benzerlik “ön plan olmak” tır.', ix, iy + sz + 50, 340, { size: 12.2, weight: 500, color: PAL.muted, lh: 1.45, maxLines: 3 });
  }
  // Orta: etiketler ve tablo
  box(ctx, 650, 168, 462, 504, 'BAĞLI BİLEŞEN ETİKETLERİ', { accent: b, sub: '8-komşuluk · her renk bir nesne' });
  drawCv(ctx, data.cvLab, 676, 214, 260, 260, { r: 12, smooth: false });
  data.seeds.forEach((sd, i) => {
    const px = 676 + (sd.x / S) * 260, py = 214 + (sd.y / S) * 260;
    const c = hslColor(sd.id);
    D.circle(ctx, px, py, 10, { fill: `rgba(${c[0]},${c[1]},${c[2]},0.35)`, stroke: '#fff', lw: 1.4 });
    D.text(ctx, `${sd.id}`, px, py + 4, { size: 11, family: 'mono', weight: 700, color: '#fff', align: 'center' });
  });
  // tablo
  D.text(ctx, 'ETİKET', 958, 228, { size: 9.5, family: 'mono', color: 'rgba(204,220,242,0.5)' });
  D.text(ctx, 'ALAN', 1020, 228, { size: 9.5, family: 'mono', color: 'rgba(204,220,242,0.5)' });
  D.text(ctx, 'MERKEZ', 1088, 228, { size: 9.5, family: 'mono', color: 'rgba(204,220,242,0.5)' });
  data.seeds.forEach((sd, i) => {
    const y = 254 + i * 30;
    const c = hslColor(sd.id);
    D.circle(ctx, 964, y - 4, 6, { fill: c });
    D.text(ctx, `#${sd.id}`, 978, y, { size: 11.5, family: 'mono', weight: 600, color: '#f5f8fd' });
    D.text(ctx, `${sd.area}`, 1020, y, { size: 11.5, family: 'mono', color: b });
    D.text(ctx, `(${sd.x}, ${sd.y})`, 1070, y, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.62)' });
  });
  D.line(ctx, 958, 502, 1096, 502, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  D.text(ctx, `toplam ${data.count} nesne`, 958, 528, { size: 11.5, family: 'mono', weight: 600, color: a });
  D.paragraph(ctx, '8-komşuluk çapraz bağlantıları da sayar; 4-komşuluk ince çapraz köprüleri koparabilir. Etiketleme sonrası her nesnenin alanı, çevresi, merkezi ve en-boy oranı ölçülebilir. Bölge bölütlemede benzerlik ölçütü |f(q) − μ_R| ≤ τ olabilir; tohum seçimi sonucu doğrudan etkiler.', 676, 512, 420, { size: 11.6, weight: 500, color: PAL.muted, lh: 1.44, maxLines: 4 });
  // Sağ: özet
  box(ctx, 1136, 168, 404, 504, 'ALGORİTMA', { accent: PAL.amber, sub: 'iki geçişli birleşim-bul' });
  const steps = ['1 · Tohumları kuyruğa ekle (etiket = yeni id)', '2 · Kuyruktan piksel çek; 4/8 komşuyu gez', '3 · Uygun ve etiketsiz komşuya aynı etiketi ver, kuyruğa ekle', '4 · Kuyruk boşalınca yeni tohumla tekrarla → O(MN)'];
  steps.forEach((st, i) => {
    const y = 228 + i * 62;
    D.roundRect(ctx, 1158, y - 22, 360, 50, 10); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.stroke();
    D.paragraph(ctx, st, 1172, y - 2, 334, { size: 11.4, weight: 500, color: 'rgba(222,234,248,0.8)', lh: 1.4, maxLines: 2 });
  });
  D.text(ctx, 'Etiket sayısı = bağlı bileşen sayısı', 1158, 488, { size: 12, family: 'mono', weight: 600, color: a });
  D.paragraph(ctx, 'Bölge büyütme, eşiklemenin tek piksel kararlarını komşuluk tutarlılığıyla yumuşatır; gürültülü görüntülerde tohum seçimi ve benzerlik eşiği kritik iki parametredir.', 1158, 526, 360, { size: 12.2, weight: 500, color: PAL.muted, lh: 1.48, maxLines: 4 });
  footerNote(ctx, E, '96×96 sentetik hücre maskesinde gerçek bağlı bileşen etiketleme ve tohum mesafesine göre dalga animasyonu hesaplandı.');
}

// ===========================================================================
// Sahne 3 — Watershed ve Mesafe Dönüşümü
// ===========================================================================
function s3(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Watershed ve Mesafe Dönüşümü', 'Uzaklık haritasındaki yerel tepeler işaretçi olur; su yalnızca oradan yükselince değen hücreler ayrılır.');
  const S = 128;
  const data = c8.get('ws_data') || (() => {
    // değen diskler + ayrık disk
    const mask = new Uint8Array(S * S);
    const disk = (cx, cy, r, val = 1) => { for (let y = Math.max(0, Math.floor(cy - r)); y <= Math.min(S - 1, Math.ceil(cy + r)); y++) for (let x = Math.max(0, Math.floor(cx - r)); x <= Math.min(S - 1, Math.ceil(cx + r)); x++) if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) mask[y * S + x] = val; };
    disk(40, 42, 22, 1); disk(66, 50, 20, 1); // değen ikili
    disk(36, 92, 18, 1); disk(90, 96, 22, 1); disk(98, 40, 15, 1);
    const gray = new Float32Array(S * S);
    for (let i = 0; i < S * S; i++) gray[i] = mask[i] ? 200 : 24;
    const dist = I.distanceTransform(mask, S, S);
    const markersOn = I.localMaximaInMask(dist, mask, S, S, 9, 2.4).map((m, i) => ({ x: m.x, y: m.y, id: i + 1, v: m.v }));
    const wsOn = I.watershed(gray, mask, S, S, markersOn);
    const markersOff = I.localMaximaInMask(dist, mask, S, S, 2, 1.0).map((m, i) => ({ x: m.x, y: m.y, id: i + 1, v: m.v }));
    const wsOff = I.watershed(gray, mask, S, S, markersOff);
    let maxD = 1; for (let i = 0; i < S * S; i++) if (mask[i] && dist[i] > maxD) maxD = dist[i];
    // görüntüler
    const distOut = new Uint8ClampedArray(S * S * 4);
    for (let i = 0; i < S * S; i++) {
      if (!mask[i]) { distOut[i * 4] = 8; distOut[i * 4 + 1] = 12; distOut[i * 4 + 2] = 22; }
      else { const v = Math.pow(clamp(dist[i] / maxD, 0, 1), 0.72); distOut[i * 4] = Math.round(24 + 224 * v); distOut[i * 4 + 1] = Math.round(34 + 120 * v); distOut[i * 4 + 2] = Math.round(64 + 140 * (1 - v)); }
      distOut[i * 4 + 3] = 255;
    }
    const labelImg = (ws) => {
      const out = new Uint8ClampedArray(S * S * 4);
      for (let i = 0; i < S * S; i++) {
        if (!mask[i]) { out[i * 4] = 8; out[i * 4 + 1] = 12; out[i * 4 + 2] = 21; }
        else if (ws.boundary[i]) { out[i * 4] = 255; out[i * 4 + 1] = 240; out[i * 4 + 2] = 250; }
        else if (ws.labels[i]) { const c = hslColor(ws.labels[i]); out[i * 4] = c[0]; out[i * 4 + 1] = c[1]; out[i * 4 + 2] = c[2]; }
        else { out[i * 4] = 28; out[i * 4 + 1] = 34; out[i * 4 + 2] = 50; }
        out[i * 4 + 3] = 255;
      }
      return out;
    };
    const res = {
      mask, dist, maxD, markersOn, wsOn, wsOff, markersOff,
      cvDist: rgbaCv(distOut, S, S, 'ws_dist'), cvOn: rgbaCv(labelImg(wsOn), S, S, 'ws_on'), cvOff: rgbaCv(labelImg(wsOff), S, S, 'ws_off'),
    };
    c8.set('ws_data', res);
    return res;
  })();
  const iy = 214, sz = 320, sc = sz / S;
  box(ctx, 70, 168, 470, 504, 'UZAKLIK DÖNÜŞÜMÜ + TAŞIRMA', { accent: a, sub: `maks mesafe ${data.maxD.toFixed(1)} px` });
  drawCv(ctx, data.cvDist, 96, iy, sz, sz, { r: 12, smooth: false });
  // taşan su seviyesi (eş-yükseklik)
  const level = mod(t * 0.12, 1) * data.maxD;
  ctx.save();
  for (let y = 1; y < S - 1; y++) for (let x = 1; x < S - 1; x++) {
    const p = y * S + x;
    if (!data.mask[p]) continue;
    const inside = data.dist[p] >= level;
    const nIn = data.dist[p - 1] >= level || data.dist[p + 1] >= level || data.dist[p - S] >= level || data.dist[p + S] >= level;
    if (inside !== (data.dist[p - 1] >= level) || inside !== (data.dist[p - S] >= level)) {
      ctx.fillStyle = 'rgba(255,255,255,0.8)';
      ctx.fillRect(96 + x * sc, iy + y * sc, sc + 0.5, sc + 0.5);
    }
    void nIn;
  }
  ctx.restore();
  data.markersOn.forEach((m, i) => {
    const px = 96 + m.x * sc, py = iy + m.y * sc;
    D.glowDot(ctx, px, py, 4.5, PAL.amber, 12, 1);
    D.circle(ctx, px, py, 9 + 3 * Math.sin(t * 2.6 + i), { stroke: '#fff', lw: 1.5 });
  });
  D.tag(ctx, 112, 232, `su seviyesi D = ${level.toFixed(1)}`, { color: '#081018', bg: '#fff', size: 10, weight: 700, padX: 6, padY: 3, r: 5 });
  D.text(ctx, `${data.markersOn.length} işaretçi · yerel uzaklık maksimumları`, 96, 558, { size: 11.5, family: 'mono', weight: 600, color: PAL.amber });
  D.text(ctx, 'su tabandan yükselir, setler sınır olur', 96, 582, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.55)' });

  box(ctx, 556, 168, 470, 504, 'İŞARETÇİ TABANLI WATERSHED', { accent: b, sub: `${data.wsOn.regionCount} bölge · değen hücreler ayrıldı` });
  drawCv(ctx, data.cvOn, 582, iy, sz, sz, { r: 12, smooth: false });
  data.markersOn.forEach((m, i) => {
    const px = 582 + m.x * sc, py = iy + m.y * sc;
    D.circle(ctx, px, py, 5, { fill: PAL.amber, stroke: '#fff', lw: 1.2 });
    D.text(ctx, `${i + 1}`, px + 9, py - 8, { size: 10, family: 'mono', weight: 700, color: '#fff' });
  });
  const pul = mod(t * 0.5, 1);
  D.glowDot(ctx, 582 + (64 / S) * sz, iy + (48 / S) * sz, 4 + pul * 5, '#fff', 14, 1 - pul);
  D.text(ctx, 'beyaz çizgiler = havza sınırları', 582, 558, { size: 11.5, family: 'mono', weight: 600, color: b });
  D.text(ctx, `${data.markersOn.length} işaretçi → ${data.wsOn.regionCount} bölge`, 582, 582, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.55)' });

  box(ctx, 1042, 168, 498, 504, 'İŞARETÇİSİZ: AŞIRI BÖLÜTLEME', { accent: PAL.red, sub: `${data.wsOff.regionCount} bölge · ${data.markersOff.length} işaretçi` });
  drawCv(ctx, data.cvOff, 1068, 214, 170, 170, { r: 10, smooth: false });
  D.circle(ctx, 1254, 222, 6, { fill: PAL.red });
  D.text(ctx, 'işaretçisiz', 1266, 227, { size: 11, family: 'mono', weight: 600, color: PAL.red });
  D.text(ctx, `${data.wsOff.regionCount} parça (aşırı)`, 1254, 246, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.62)' });
  D.text(ctx, 'gerçek nesne: 5', 1254, 264, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.62)' });
  D.paragraph(ctx, 'Gradyan yüksekliği üzerinde işaretçisiz taşırma, gürültünün her küçük çukuruna ayrı havza açar. Uzaklık dönüşümünün yerel maksimumlarını tohum seçmek taşmayı yalnızca gerçek nesnelerden başlatır; min. işaretçi aralığı fazla büyütülürse komşu hücreler birleşir.', 1068, 404, 444, { size: 12.4, weight: 500, color: PAL.muted, lh: 1.46, maxLines: 5 });
  D.text(ctx, 'M_k = localmax(D_A) → Watershed(‖∇f‖, M)', 1068, 532, { size: 12, family: 'mono', weight: 600, color: b });
  D.text(ctx, 'Watershed: Beucher & Meyer, 1979', 1068, 560, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.45)' });
  // küçük formül paneli
  D.roundRect(ctx, 1068, 584, 444, 58, 10); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill();
  D.paragraph(ctx, 'İşaretçi sayısı = taşan havza sayısı. Sınır pikselleri iki farklı etiketli komşunun karşılaştığı yerdir.', 1084, 606, 412, { size: 11.4, weight: 500, color: 'rgba(214,228,246,0.68)', lh: 1.38, maxLines: 2 });
  footerNote(ctx, E, '128×128 değen disk maskesinde şamfer uzaklık dönüşümü, işaretçili ve işaretçisiz watershed hesaplandı.');
}

// ===========================================================================
// Sahne 4 — K-Means ve Süperpikseller
// ===========================================================================
function s4(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('K-Means ve Süperpikseller', 'Renk uzayında kümeleme: pikselleri k merkeze ata, ortalamayla güncelle. Süperpikseller aynı fikri konumla birleştirir.');
  const rel = 'img/samples/delta.webp', S = 96;
  const data = c8.get('kmeans_data') || (() => {
    const src = thumb(rel, S);
    if (!src) return null;
    const w = S, h = S, px = [];
    for (let y = 0; y < h; y += 1) for (let x = 0; x < w; x += 1) { const i = (y * w + x) * 4; px.push([src.rgba[i], src.rgba[i + 1], src.rgba[i + 2], x, y]); }
    const k = 5;
    // deterministik başlangıç merkezleri
    let centers = [[40, 60, 90], [90, 140, 200], [150, 120, 80], [200, 190, 150], [70, 140, 110]];
    const history = [];
    const assignAll = (cs) => px.map((p) => {
      let best = 0, bd = 1e12;
      for (let c = 0; c < cs.length; c++) { const d = (p[0] - cs[c][0]) ** 2 + (p[1] - cs[c][1]) ** 2 + (p[2] - cs[c][2]) ** 2; if (d < bd) { bd = d; best = c; } }
      return best;
    });
    let asg = assignAll(centers);
    history.push({ centers: centers.map((c) => c.slice()), asg: Uint8Array.from(asg) });
    for (let it = 0; it < 7; it++) {
      const sum = Array.from({ length: k }, () => [0, 0, 0, 0]);
      asg.forEach((c, i) => { const p = px[i]; sum[c][0] += p[0]; sum[c][1] += p[1]; sum[c][2] += p[2]; sum[c][3]++; });
      centers = sum.map((s, i) => s[3] ? [s[0] / s[3], s[1] / s[3], s[2] / s[3]] : centers[i]);
      asg = assignAll(centers);
      history.push({ centers: centers.map((c) => c.slice()), asg: Uint8Array.from(asg) });
    }
    const cvs = history.map((st2, iter) => {
      const out = new Uint8ClampedArray(w * h * 4);
      for (let i = 0; i < w * h; i++) { const c = st2.centers[st2.asg[i]]; out[i * 4] = c[0]; out[i * 4 + 1] = c[1]; out[i * 4 + 2] = c[2]; out[i * 4 + 3] = 255; }
      return rgbaCv(out, w, h, `km_iter_${iter}`);
    });
    // SLIC benzeri süperpikseller: 12×12 ızgara tohumları (sabit mekânsal çapa + renk merkezi)
    const G = 12, sW = w / G, sH = h / G;
    const seedsPos = [];
    const sxs = [];
    for (let gy = 0; gy < G; gy++) for (let gx = 0; gx < G; gx++) {
      const cx = Math.round((gx + 0.5) * sW), cy = Math.round((gy + 0.5) * sH);
      const i = (Math.min(h - 1, cy) * w + Math.min(w - 1, cx)) * 4;
      seedsPos.push([cx, cy]);
      sxs.push([src.rgba[i], src.rgba[i + 1], src.rgba[i + 2], cx, cy]);
    }
    let lab = new Uint16Array(w * h);
    const colC = sxs.map((c) => [c[0], c[1], c[2]]);
    for (let it = 0; it < 4; it++) {
      const sum = Array.from({ length: G * G }, () => [0, 0, 0, 0]);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        const gx = Math.min(G - 1, Math.floor(x / sW)), gy = Math.min(G - 1, Math.floor(y / sH));
        let best = gy * G + gx, bd = 1e15;
        for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) {
          const ty = gy + oy, tx = gx + ox;
          if (ty < 0 || tx < 0 || ty >= G || tx >= G) continue;
          const s = ty * G + tx;
          const dx = x - seedsPos[s][0], dy = y - seedsPos[s][1];
          const dc = 0.025, ds = 5.0;
          const d = dc * ((src.rgba[i] - colC[s][0]) ** 2 + (src.rgba[i + 1] - colC[s][1]) ** 2 + (src.rgba[i + 2] - colC[s][2]) ** 2) + ds * (dx * dx + dy * dy);
          if (d < bd) { bd = d; best = s; }
        }
        lab[y * w + x] = best;
        const sm = sum[best]; sm[0] += src.rgba[i]; sm[1] += src.rgba[i + 1]; sm[2] += src.rgba[i + 2]; sm[3]++;
      }
      for (let s = 0; s < G * G; s++) { const sm = sum[s]; if (sm[3]) colC[s] = [sm[0] / sm[3], sm[1] / sm[3], sm[2] / sm[3]]; }
    }
    const spOut = new Uint8ClampedArray(w * h * 4);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x; const i4 = i * 4;
      const l = lab[i];
      const bd = (x > 0 && lab[i - 1] !== l) || (y > 0 && lab[i - w] !== l);
      if (bd) { spOut[i4] = 251; spOut[i4 + 1] = 191; spOut[i4 + 2] = 36; }
      else { spOut[i4] = src.rgba[i4] * 0.72; spOut[i4 + 1] = src.rgba[i4 + 1] * 0.72; spOut[i4 + 2] = src.rgba[i4 + 2] * 0.72; }
      spOut[i4 + 3] = 255;
    }
    const res = { src, history, cvs, cvSP: rgbaCv(spOut, w, h, 'slic'), G, px, w, h };
    c8.set('kmeans_data', res);
    return res;
  })();
  if (data) {
    const iterF = mod(t * 0.28, 1) * (data.history.length - 1);
    const iter = Math.floor(iterF);
    box(ctx, 70, 168, 410, 504, 'K-MEANS RENK KÜMELEME (K=5)', { accent: a, sub: `iterasyon ${iter} / ${data.history.length - 1}` });
    drawCv(ctx, data.cvs[iter], 104, 220, 340, 340, { r: 12, smooth: false });
    D.text(ctx, 'k=5 renk kümesi · RGB Öklid', 104, 588, { size: 11.5, family: 'mono', weight: 600, color: a });
    D.paragraph(ctx, 'Her iterasyon: pikselleri en yakın merkeze ata → merkezleri kümenin ortalaması yap. Amaç fonksiyonu J her adımda azalır ve yerel minimumda durur.', 104, 614, 350, { size: 11.8, weight: 500, color: PAL.muted, lh: 1.44, maxLines: 3 });

    // Orta: 2D saçılım (R–G düzlemi)
    box(ctx, 500, 168, 450, 504, 'KÜME MERKEZLERİ (R–G DÜZLEMİ)', { accent: b, sub: 'pikseller renk uzayında noktalar' });
    {
      const px0 = 544, py0 = 230, pw = 360, ph = 300;
      D.line(ctx, px0, py0 + ph, px0 + pw, py0 + ph, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
      D.line(ctx, px0, py0, px0, py0 + ph, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
      D.text(ctx, 'R →', px0 + pw, py0 + ph + 24, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.52)', align: 'right' });
      D.text(ctx, 'G', px0 - 10, py0 + 12, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.52)', align: 'right' });
      const cur = data.history[iter], prev = data.history[Math.max(0, iter - 1)];
      // örneklenmiş pikseller (her 7. piksel)
      for (let i = 0; i < data.px.length; i += 7) {
        const p = data.px[i];
        const x = px0 + (p[0] / 255) * pw, y = py0 + ph - (p[1] / 255) * ph;
        const c = cur.centers[cur.asg[i]];
        ctx.fillStyle = `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2] || 120)},0.55)`;
        ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
      }
      cur.centers.forEach((c, i) => {
        const x = px0 + (c[0] / 255) * pw, y = py0 + ph - (c[1] / 255) * ph;
        const px2 = px0 + (prev.centers[i][0] / 255) * pw, py2 = py0 + ph - (prev.centers[i][1] / 255) * ph;
        D.line(ctx, px2, py2, x, y, { color: 'rgba(255,255,255,0.35)', lw: 1.2, dash: [3, 4] });
        D.circle(ctx, x, y, 10, { fill: `rgb(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])})`, stroke: '#fff', lw: 2.2 });
        D.glowDot(ctx, x, y, 3, '#fff', 8, 0.9);
      });
      D.text(ctx, `J = ${(() => { let j = 0; for (let i = 0; i < data.px.length; i++) { const p = data.px[i], c = cur.centers[cur.asg[i]]; j += (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2 + (p[2] - c[2]) ** 2; } return Math.round(j / data.px.length); })()} (ort. kare hata)`, 544, 572, { size: 11.5, family: 'mono', weight: 600, color: PAL.amber });
      D.paragraph(ctx, 'Artı işaretli büyük daireler küme merkezleridir; kesikli çizgi önceki iterasyondan hareketi gösterir. K arttıkça J azalır ama kümeler anlamını yitirebilir.', 544, 598, 380, { size: 11.8, weight: 500, color: PAL.muted, lh: 1.44, maxLines: 3 });
    }

    // Sağ: SLIC süperpikseller
    box(ctx, 970, 168, 570, 504, 'SLIC SÜPERPİKSEL', { accent: PAL.amber, sub: `${data.G}×${data.G} = ${data.G * data.G} yama · 4 iterasyon` });
    drawCv(ctx, data.cvSP, 1004, 220, 320, 320, { r: 12, smooth: false });
    D.text(ctx, 'sarı çizgiler: yama sınırları', 1004, 566, { size: 11.5, family: 'mono', weight: 600, color: PAL.amber });
    D.paragraph(ctx, 'SLIC, [R,G,B, x·λ, y·λ] beş boyutlu özellikte k-means çalıştırır: renk benzerliği + mekânsal yakınlık. Ortaya çıkan kompakt yamalar nesne tespiti ve modern segmentasyon modelleri için birim olur. Geleneksel k-means yalnız renge baktığı için aynı rengin kopuk parçaları aynı kümeye düşer.', 1004, 592, 500, { size: 12, weight: 500, color: PAL.muted, lh: 1.44, maxLines: 4 });
    // sağ üstteki boşluğa denklem
    D.roundRect(ctx, 1340, 250, 180, 220, 14); ctx.fillStyle = 'rgba(8,14,26,0.78)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1; ctx.stroke();
    D.text(ctx, 'J = Σ_k Σ_{x∈C_k} ‖x − μ_k‖²', 1352, 286, { size: 11.5, family: 'mono', weight: 600, color: '#f5f8fd' });
    D.text(ctx, 'μ_k = ort(C_k)', 1352, 316, { size: 11.5, family: 'mono', color: b });
    D.line(ctx, 1352, 332, 1508, 332, { color: 'rgba(255,255,255,0.1)', lw: 1 });
    D.text(ctx, 'Dice = 2TP/(2TP+FP+FN)', 1352, 358, { size: 10.5, family: 'mono', color: a });
    D.text(ctx, 'IoU = TP/(TP+FP+FN)', 1352, 382, { size: 10.5, family: 'mono', color: a });
    D.text(ctx, 'Dice = 2·IoU/(1+IoU)', 1352, 408, { size: 10.2, family: 'mono', color: 'rgba(204,220,242,0.58)' });
    D.text(ctx, 'Ölçütler', 1352, 446, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.65)' });
    D.glowDot(ctx, 1360 + mod(t * 0.5, 1) * 130, 456, 2.6, PAL.amber, 8, 0.9);
  }
  footerNote(ctx, E, '96×96 gerçek Landsat görselinde 5 kümeli k-means iterasyonları ve 12×12 tohumlu SLIC benzeri süperpikseller hesaplandı.');
}

export function renderCh08(E) {
  E.backdrop();
  if (E.sc === 0) s1(E);
  else if (E.sc === 1) s2(E);
  else if (E.sc === 2) s3(E);
  else s4(E);
}
