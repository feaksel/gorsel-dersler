// Bölüm 03 — Konvolüsyon ve Uzamsal Filtreler (5 sahne)
import * as D from '../engine/draw.js';
import { PAL, T, box, drawCv, thumb, procThumb, histDraw, matrixDraw, arrowTag, footerNote, badge, I } from './helpers.js';

const { TAU, clamp, lerp, withAlpha, mod } = D;

// ===========================================================================
// Sahne 1 — Komşuluk ve Kernel
// ===========================================================================
function s1(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Komşuluk ve Kernel', 'Bir piksel artık yalnız değil: 3×3 komşuluğu ağırlıklarla çarpılıp toplanır.');
  const sm = thumb('img/samples/delta.webp', 12);
  const KW = [[0, -1, 0], [-1, 5, -1], [0, -1, 0]];
  box(ctx, 70, 168, 760, 504, '3×3 PENCERE GÖRÜNTÜ ÜZERİNDE', { accent: a, sub: 'Lena Deltası · 12×12 gri örnek' });
  let wx = 1, wy = 1, patch = [], outV = 0;
  if (sm) {
    const n = 12, cell = 34, gap = 3, gx = 112, gy = 240;
    wx = Math.floor((0.5 + 0.5 * Math.sin(t * 0.33)) * (n - 3));
    wy = Math.floor((0.5 + 0.5 * Math.sin(t * 0.24 + 1.1)) * (n - 3));
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      const i = (r * n + c) * 4;
      const x = gx + c * (cell + gap), y = gy + r * (cell + gap);
      const inWin = c >= wx && c < wx + 3 && r >= wy && r < wy + 3;
      D.roundRect(ctx, x, y, cell, cell, 5);
      ctx.fillStyle = `rgb(${sm.rgba[i]},${sm.rgba[i + 1]},${sm.rgba[i + 2]})`; ctx.fill();
      if (inWin) { ctx.strokeStyle = D.withAlpha(c === wx + 1 && r === wy + 1 ? '#fff' : PAL.amber, c === wx + 1 && r === wy + 1 ? 1 : 0.45); ctx.lineWidth = c === wx + 1 && r === wy + 1 ? 2.4 : 1; ctx.stroke(); }
    }
    // pencere çerçevesi
    D.roundRect(ctx, gx + wx * (cell + gap) - 4, gy + wy * (cell + gap) - 4, 3 * cell + 2 * gap + 8, 3 * cell + 2 * gap + 8, 8);
    ctx.strokeStyle = PAL.amber; ctx.lineWidth = 2.2; ctx.shadowColor = PAL.amber; ctx.shadowBlur = 14; ctx.stroke(); ctx.shadowBlur = 0;
    let acc = 0;
    patch = [];
    for (let j = 0; j < 3; j++) {
      const row = [];
      for (let i = 0; i < 3; i++) {
        const v = Math.round(sm.gray[(wy + j) * n + (wx + i)]);
        row.push(v); acc += KW[j][i] * v;
      }
      patch.push(row);
    }
    outV = I.clamp255(acc);
    // sağda yama ve çekirdek matrisleri
    D.text(ctx, 'PENCERE (f)', 634, 236, { size: 10.5, family: 'mono', weight: 600, color: b });
    matrixDraw(ctx, patch, 634, 246, 42, { accent: b, accent2: b, gap: 4, fontSize: 13 });
    D.text(ctx, 'ÇEKİRDEK (w)', 634, 392, { size: 10.5, family: 'mono', weight: 600, color: a });
    matrixDraw(ctx, KW, 634, 402, 42, { accent: a, accent2: a, gap: 4, fontSize: 13 });
    D.text(ctx, `g = Σ w·f = ${acc}`, 634, 566, { size: 13, family: 'mono', weight: 600, color: '#f5f8fd' });
    D.text(ctx, `clip(0…255) → ${outV}`, 634, 592, { size: 12, family: 'mono', color: PAL.amber });
    D.text(ctx, `merkez (${wx + 1}, ${wy + 1})`, 634, 618, { size: 11, family: 'mono', color: 'rgba(204,220,242,0.55)' });
    // canlı hesaplanan hücrelere sırayla vurgu
    const k = Math.floor(mod(t * 2.4, 9));
    const kj = Math.floor(k / 3), ki = k % 3;
    const hx = gx + (wx + ki) * (cell + gap), hy = gy + (wy + kj) * (cell + gap);
    D.roundRect(ctx, hx, hy, cell, cell, 5); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.8; ctx.stroke();
    D.text(ctx, `w=${KW[kj][ki]} × f=${patch[kj]?.[ki] ?? 0}`, hx + cell / 2, hy - 8, { size: 9.6, family: 'mono', weight: 600, color: '#fff', align: 'center' });
  }
  // Sağ üst: canlı toplam
  box(ctx, 860, 168, 680, 214, 'KONVOLÜSYON: ÇARP – TOPLA – KAYDIR', { accent: b, sub: 'korelasyon / konvolüsyon' });
  D.text(ctx, 'g[m,n] = Σ_i Σ_j  w[i,j] · f[m+i, n+j]', 886, 238, { size: 18, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.text(ctx, `w = [0 −1 0; −1 5 −1; 0 −1 0]  →  Σw = 1`, 886, 274, { size: 13, family: 'mono', color: a });
  D.paragraph(ctx, 'Çekirdek görüntünün üzerinde bir pencere gibi kayar. Merkez ağırlığı 5, dört komşu −1: kenarları keskinleştiren klasik maske. Toplam 1 olduğu için düz bölgelerin parlaklığı korunur.', 886, 304, 620, { size: 13, weight: 500, color: PAL.muted, lh: 1.48, maxLines: 3 });
  // Sağ alt
  box(ctx, 860, 400, 680, 272, 'NEDEN ÖNEMLİ?', { accent: PAL.amber, sub: 'komşuluk = görüntü işleme' });
  const pts = [
    ['Noktasal işlem', 'piksel yalnız kendine bakar', b],
    ['Uzamsal filtre', 'komşuluk ağırlıklı toplamı', a],
    ['Frekans karşılığı', 'çekirdek ↔ H(u,v) çarpımı', PAL.violet],
  ];
  pts.forEach(([l, d, c], i) => {
    const yy = 442 + i * 66;
    D.circle(ctx, 894, yy, 7, { fill: withAlpha(c, 0.9) });
    D.text(ctx, l, 916, yy + 4, { size: 14, family: 'mono', weight: 600, color: c });
    D.text(ctx, d, 916, yy + 24, { size: 11.5, family: 'body', color: 'rgba(214,228,246,0.68)' });
    if (i < 2) { const s = mod(t * 0.4 + i * 0.5, 1); D.glowDot(ctx, 894, yy + 16 + s * 34, 2.6, c, 8, Math.sin(s * Math.PI)); }
  });
  D.text(ctx, 'Kenar çekirdeklerinde Σw = 0 olur; düz bölgeler sıfırlanır.', 886, 648, { size: 11, family: 'mono', color: 'rgba(204,220,242,0.52)' });
  footerNote(ctx, E, 'Korelasyon çekirdeği ters çevirmez; simetrik çekirdeklerde konvolüsyonla aynıdır. Bu sahnede canlı 3×3 hesap yapılır.');
}

// ===========================================================================
// Sahne 2 — Ortalama ve Gauss Bulanıklaştırma
// ===========================================================================
function s2(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Ortalama ve Gauss Bulanıklaştırma', 'Komşuların ortalaması gürültüyü azaltır; Gauss ağırlıkları geçişi doğal ve yönsüz yapar.');
  const rel = 'img/samples/delta.webp', size = 96;
  const kBox5 = new Array(25).fill(1 / 25);
  const kG5 = I.gaussKernel(5, 1.4);
  const cvOrig = procThumb('blur_orig', rel, size, (rgba) => rgba);
  const cvBox = procThumb('blur_box5', rel, size, (rgba, w, h) => I.convolveRGB(rgba, w, h, kBox5, 5, { padding: 'replicate' }));
  const cvGauss = procThumb('blur_g5', rel, size, (rgba, w, h) => I.convolveRGB(rgba, w, h, kG5, 5, { padding: 'replicate' }));
  const cards = [
    { cv: cvOrig, t: 'ÖZGÜN', s: 'keskin ayrıntı', c: b },
    { cv: cvBox, t: 'KUTU 5×5', s: 'eşit ağırlık 1/25', c: PAL.amber },
    { cv: cvGauss, t: 'GAUSS 5×5', s: 'σ = 1,4 · merkez ağır', c: a },
  ];
  cards.forEach((c, i) => {
    const x = 70 + i * 266;
    box(ctx, x, 168, 246, 356, c.t, { accent: c.c, sub: c.s });
    if (c.cv) drawCv(ctx, c.cv, x + 14, 212, 218, 218, { r: 10, fit: 'cover', smooth: i === 0 });
    const sweep = mod(t * 0.16 + i * 0.08, 1);
    const sy = 216 + sweep * 210;
    if (i > 0) D.line(ctx, x + 16, sy, x + 230, sy, { color: withAlpha(c.c, 0.35), lw: 1.2 });
    D.text(ctx, i === 0 ? 'referans' : i === 1 ? 'kenarda hafif yönlü iz' : 'yumuşak, yönsüz geçiş', x + 14, 490, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.55)' });
  });
  // Sağ: kernel ve sigma
  box(ctx, 876, 168, 664, 356, 'GAUSS ÇEKİRDEĞİ', { accent: a, sub: 'Gσ = exp(−(x²+y²)/2σ²)' });
  const g3 = [[1, 2, 1], [2, 4, 2], [1, 2, 1]];
  D.text(ctx, '3×3 (σ≈1) ÷ 16', 902, 232, { size: 10.5, family: 'mono', weight: 600, color: b });
  matrixDraw(ctx, g3, 902, 242, 34, { accent: b, accent2: b, gap: 4, fontSize: 12 });
  D.text(ctx, '5×5 (σ=1,4) ÷ Σ', 1036, 232, { size: 10.5, family: 'mono', weight: 600, color: a });
  matrixDraw(ctx, Array.from({ length: 5 }, (_, r) => Array.from({ length: 5 }, (_, c) => Math.round(kG5[r * 5 + c] * 1000))), 1036, 242, 32, { accent: a, accent2: a, gap: 3, fontSize: 8.2, fmt: (v) => String(v) });
  D.text(ctx, 'Σ = 1 (normalize)', 1036, 434, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.55)' });
  const sigma = 0.7 + T.pulse(t, 0.35) * 2.0;
  // Gauss eğrisi
  const px = 1250, py = 244, pw = 264, ph = 116;
  D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.2)', lw: 1.1 });
  D.plot(ctx, (x) => -Math.exp(-(x * x) / (2 * Math.pow(sigma / 2.2, 2))), { x: px, y: py + ph, w: pw, amp: ph, color: a, lw: 2.4, samples: 100 });
  D.text(ctx, `σ = ${sigma.toFixed(2)} px`, px + 4, py - 8, { size: 11.5, family: 'mono', weight: 600, color: PAL.amber });
  D.text(ctx, '1B Gauss profili', px + pw, py + ph + 20, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });
  D.paragraph(ctx, 'Gauss çekirdeği iki 1B çekirdeğin çarpımıdır; önce yatay sonra düşey uygulanır. Ayrıştırılabilirlik maliyeti K²’den 2K’ya indirir.', 902, 462, 606, { size: 12.8, weight: 500, color: PAL.muted, lh: 1.48, maxLines: 2 });
  // Alt: 1B kenar profili (basamak + hafif gürültü; kutu ve Gauss gerçekten uygulanır)
  box(ctx, 70, 544, 1470, 128, 'KENAR PROFİLİ: BULANIKLAŞTIRMA GEÇİŞİ YUMUŞATIR', { accent: b, sub: 'basamak kenar + gürültü' });
  {
    const M = 120, stepRaw = [];
    const rnd = I.mulberry32(21);
    for (let k = 0; k < M; k++) stepRaw.push(clamp((k - 52) * 0.14 + 1.6, 0, 1) + (rnd() - 0.5) * 0.035);
    const blur1 = (arr, wts) => arr.map((_, k) => {
      const half = (wts.length - 1) / 2; let s = 0;
      for (let j = 0; j < wts.length; j++) s += (arr[Math.min(M - 1, Math.max(0, k + j - half))] || 0) * wts[j];
      return s;
    });
    const boxB = blur1(stepRaw, new Array(9).fill(1 / 9));
    const gK = I.gaussKernel(9, 2.0);
    const gaussB = blur1(stepRaw, Array.from(gK));
    const px = 120, pw = 520, ph = 66, yc = 646;
    D.line(ctx, px, yc, px + pw, yc, { color: 'rgba(255,255,255,0.18)', lw: 1 });
    const drawP = (arr, col, lw) => {
      ctx.save(); ctx.beginPath();
      for (let k = 0; k < M; k++) { const xx = px + (k / (M - 1)) * pw, yy = yc - arr[k] * ph; if (k === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
      ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.restore();
    };
    drawP(stepRaw, withAlpha(b, 0.6), 1.4); drawP(boxB, withAlpha(PAL.amber, 0.9), 2.0); drawP(gaussB, a, 2.6);
    const mv = mod(t * 0.14, 1);
    D.line(ctx, px + mv * pw, yc - ph - 6, px + mv * pw, yc + 8, { color: 'rgba(255,255,255,0.35)', lw: 1, dash: [3, 4] });
    D.line(ctx, 126, 660, 146, 660, { color: b, lw: 2 }); D.text(ctx, 'giriş', 150, 664, { size: 10, family: 'mono', color: b });
    D.line(ctx, 196, 660, 216, 660, { color: PAL.amber, lw: 2 }); D.text(ctx, 'kutu 9', 220, 664, { size: 10, family: 'mono', color: PAL.amber });
    D.line(ctx, 280, 660, 300, 660, { color: a, lw: 2.6 }); D.text(ctx, 'Gauss 9 (σ=2)', 304, 664, { size: 10, family: 'mono', color: a });
    D.paragraph(ctx, 'Kutu filtresi eşit ağırlıkla geçişi rampalar; Gauss ise çan ağırlıklarıyla daha yumuşak S eğrisi verir. Gürültüdeki küçük dalgalanmalar Gauss’ta belirgin biçimde söner; ince dokular da bu yüzden kaybolur.', 690, 588, 820, { size: 12.8, weight: 500, color: PAL.muted, lh: 1.45, maxLines: 3 });
  }
  footerNote(ctx, E, 'Gerçek Lena Deltası görseli üzerinde 5×5 kutu ve Gauss konvolüsyonları hesaplandı (kopyala dolgusu).');
}

// ===========================================================================
// Sahne 3 — Keskinleştirme ve Laplastiyen
// ===========================================================================
function s3(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Keskinleştirme ve Laplastiyen', 'Bulanıklığı geri ekleyince kenarlar güçlenir; fazlası halka ve gürültü üretir.');
  const rel = 'img/samples/earth.webp', size = 96;
  const gk = I.gaussKernel(5, 1.3);
  const alpha = 1.25;
  const cvOrig = procThumb('sh_orig', rel, size, (rgba) => rgba);
  const cvBlur = procThumb('sh_blur', rel, size, (rgba, w, h) => I.convolveRGB(rgba, w, h, gk, 5, { padding: 'replicate' }));
  const cvSharp = procThumb('sh_sharp', rel, size, (rgba, w, h) => {
    const bg = I.convolveRGB(rgba, w, h, gk, 5, { padding: 'replicate' });
    const out = new Uint8ClampedArray(rgba.length);
    for (let i = 0; i < rgba.length; i += 4) for (let c = 0; c < 3; c++) out[i + c] = I.clamp255(Math.round(rgba[i + c] + alpha * (rgba[i + c] - bg[i + c])));
    for (let i = 3; i < out.length; i += 4) out[i] = 255;
    return out;
  });
  const cvLap = procThumb('sh_lap', rel, size, (rgba, w, h, gray) => {
    const lap = I.convolveChannel(gray, w, h, [0, 1, 0, 1, -4, 1, 0, 1, 0], 3, { padding: 'replicate', offset: 128 });
    const out = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) out[i] = I.clamp255(Math.abs(lap[i] - 128) * 1.6);
    return I.grayToRgb(out, w, h);
  });
  const cards = [
    { cv: cvOrig, t: 'ÖZGÜN', s: 'f', c: b },
    { cv: cvBlur, t: 'BULANIK', s: 'Gσ * f', c: PAL.violet },
    { cv: cvSharp, t: 'KESKİNLEŞTİRİLMİŞ', s: 'f + α(f − G*f)', c: a },
    { cv: cvLap, t: 'LAPLASTİYEN |∇²f|', s: 'ikinci türev', c: PAL.amber },
  ];
  cards.forEach((c, i) => {
    const x = 70 + i * 206;
    box(ctx, x, 168, 190, 372, c.t, { accent: c.c, sub: c.s });
    if (c.cv) drawCv(ctx, c.cv, x + 12, 216, 166, 166, { r: 10, fit: 'cover', smooth: i === 0 });
    const s = mod(t * 0.18 + i * 0.1, 1);
    D.line(ctx, x + 14, 220 + s * 158, x + 176, 220 + s * 158, { color: withAlpha(c.c, 0.35), lw: 1.2 });
    D.text(ctx, i === 0 ? 'referans' : i === 1 ? 'ayrıntı kaybı' : i === 2 ? 'kenarlar dikleşti' : 'düz bölge siyah', x + 12, 496, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.58)' });
  });
  // Sağ: profil ve çekirdek
  box(ctx, 920, 168, 620, 236, 'KENAR PROFİLİ: HALE (HALO) ETKİSİ', { accent: a, sub: 'α = 1,25 · Gauss σ = 1,3' });
  {
    const px = 960, py = 224, pw = 530, ph = 136;
    D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.2)', lw: 1.1 });
    const step = (u) => 0.5 + 0.5 * Math.tanh((u - 0.5) * 22);
    const blur = (u) => 0.5 + 0.5 * Math.tanh((u - 0.5) * 11);
    D.plot(ctx, (u) => -step(u), { x: px, y: py + ph, w: pw, amp: ph, color: b, lw: 1.8, samples: 140 });
    D.plot(ctx, (u) => -blur(u), { x: px, y: py + ph, w: pw, amp: ph, color: PAL.violet, lw: 1.8, samples: 140 });
    D.plot(ctx, (u) => -(step(u) + alpha * (step(u) - blur(u))), { x: px, y: py + ph, w: pw, amp: ph - 12, color: a, lw: 2.6, samples: 160, glow: 8 });
    D.text(ctx, 'özgün', px + 10, py + 18, { size: 11, family: 'mono', weight: 600, color: b });
    D.text(ctx, 'bulanık', px + 68, py + 18, { size: 11, family: 'mono', weight: 600, color: PAL.violet });
    D.text(ctx, 'keskin (halkalı)', px + 140, py + 18, { size: 11, family: 'mono', weight: 600, color: a });
    const mv = T.pulse(t, 0.4);
    D.line(ctx, px + mv * pw, py, px + mv * pw, py + ph, { color: 'rgba(255,255,255,0.3)', lw: 1, dash: [3, 4] });
  }
  box(ctx, 920, 420, 620, 252, 'UNSHARP MASKING', { accent: b, sub: 'f + α·(f − G*f)' });
  D.text(ctx, 'g = f + α·(f − Gσ * f)', 950, 478, { size: 18, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.text(ctx, 'Laplastiyen: g = f − α∇²f', 950, 512, { size: 15, family: 'mono', color: PAL.amber });
  D.paragraph(ctx, 'Bulanık kopyayı çıkarmak geriye yüksek frekanslı ayrıntıyı bırakır. Bunu ölçekleyip geri eklemek kenarları dikleştirir; aşırı α parlak-koyu halkalar ve gürültü patlaması yaratır.', 950, 548, 560, { size: 13, weight: 500, color: PAL.muted, lh: 1.48, maxLines: 3 });
  D.text(ctx, '∇²f = f(x+1,y)+f(x−1,y)+f(x,y+1)+f(x,y−1) − 4f(x,y)', 950, 650, { size: 11, family: 'mono', color: 'rgba(204,220,242,0.6)' });
  // Alt not
  footerNote(ctx, E, 'Gerçek Dünya görseli (Apollo 17) üzerinde Gauss bulanıklık, unsharp masking ve 4-komşuluk Laplastiyen hesaplandı.');
}

// ===========================================================================
// Sahne 4 — Medyan ve Kenar Koruma
// ===========================================================================
function s4(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Medyan ve Kenar Koruma', 'Ortalama uç değerleri çevreye yayar; medyan sıralamada uca düşeni görmezden gelir.');
  const rel = 'img/samples/delta.webp', size = 96;
  const noisyFn = (rgba, w, h) => {
    const out = new Uint8ClampedArray(rgba);
    const rnd = I.mulberry32(1234);
    for (let i = 0; i < w * h; i++) {
      const r = rnd();
      if (r < 0.045) { out[i * 4] = out[i * 4 + 1] = out[i * 4 + 2] = 255; }
      else if (r < 0.09) { out[i * 4] = out[i * 4 + 1] = out[i * 4 + 2] = 0; }
    }
    return out;
  };
  const cvNoise = procThumb('med_noise', rel, size, noisyFn);
  const cvAvg = procThumb('med_avg', rel, size, (rgba, w, h) => {
    const nIn = noisyFn(rgba, w, h);
    return I.convolveRGB(nIn, w, h, new Array(9).fill(1 / 9), 3, { padding: 'replicate' });
  });
  const cvMed3 = procThumb('med_med3', rel, size, (rgba, w, h) => {
    const nIn = noisyFn(rgba, w, h);
    const out = new Uint8ClampedArray(rgba.length);
    for (let ch = 0; ch < 3; ch++) {
      const plane = new Float32Array(w * h);
      for (let i = 0; i < w * h; i++) plane[i] = nIn[i * 4 + ch];
      const m = I.medianChannel(plane, w, h, 3);
      for (let i = 0; i < w * h; i++) out[i * 4 + ch] = m[i];
    }
    for (let i = 3; i < out.length; i += 4) out[i] = 255;
    return out;
  });
  const cvMed5 = procThumb('med_med5', rel, size, (rgba, w, h) => {
    const nIn = noisyFn(rgba, w, h);
    const out = new Uint8ClampedArray(rgba.length);
    for (let ch = 0; ch < 3; ch++) {
      const plane = new Float32Array(w * h);
      for (let i = 0; i < w * h; i++) plane[i] = nIn[i * 4 + ch];
      const m = I.medianChannel(plane, w, h, 5);
      for (let i = 0; i < w * h; i++) out[i * 4 + ch] = m[i];
    }
    for (let i = 3; i < out.length; i += 4) out[i] = 255;
    return out;
  });
  const cards = [
    { cv: cvNoise, t: 'GİRİŞ', s: '%9 tuz–biber', c: PAL.red },
    { cv: cvAvg, t: 'ORTALAMA 3×3', s: 'lekeler yayılır', c: PAL.amber },
    { cv: cvMed3, t: 'MEDYAN 3×3', s: 'lekeler silinir', c: a },
    { cv: cvMed5, t: 'MEDYAN 5×5', s: 'daha güçlü, ince detay azalır', c: b },
  ];
  cards.forEach((c, i) => {
    const x = 70 + i * 250;
    box(ctx, x, 168, 234, 376, c.t, { accent: c.c, sub: c.s });
    if (c.cv) drawCv(ctx, c.cv, x + 14, 214, 206, 206, { r: 10, fit: 'cover', smooth: false });
    D.text(ctx, i === 2 ? 'kenar korunur' : i === 1 ? 'bulanık + lekeli' : i === 3 ? 'köşeler yumuşar' : 'gürültü kaynağı', x + 14, 474, { size: 11, family: 'mono', weight: 600, color: c.c });
    D.text(ctx, i === 3 ? 'pencere 25 piksel' : i === 0 ? 'rastgele 0 / 255' : 'pencere 9 piksel', x + 14, 498, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.52)' });
    const sc = mod(t * 0.2 + i * 0.12, 1);
    D.line(ctx, x + 16, 218 + sc * 198, x + 218, 218 + sc * 198, { color: withAlpha(c.c, 0.32), lw: 1.1 });
  });
  // Sağ: mekanizma
  box(ctx, 1094, 168, 446, 376, 'MEDYAN NASIL ÇALIŞIR?', { accent: a, sub: 'sırala → ortancayı seç' });
  const sorted = [12, 40, 58, 77, 96, 112, 140, 178, 255];
  D.text(ctx, '3×3 pencere değerleri (tuz pikselli):', 1118, 230, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.68)' });
  matrixDraw(ctx, [[12, 96, 40], [77, 255, 58], [140, 112, 178]], 1118, 242, 42, { accent: PAL.red, accent2: b, gap: 4, fontSize: 12 });
  D.text(ctx, 'sıralı →', 1290, 318, { size: 12, family: 'mono', weight: 600, color: PAL.amber });
  const bx = 1118, by = 340;
  sorted.forEach((v, i) => {
    const x = bx + i * 45;
    const mid = i === 4;
    D.roundRect(ctx, x, by, 38, 42, 7);
    ctx.fillStyle = mid ? withAlpha(a, 0.85) : v === 255 ? withAlpha(PAL.red, 0.35) : 'rgba(255,255,255,0.05)'; ctx.fill();
    ctx.strokeStyle = mid ? '#fff' : 'rgba(255,255,255,0.12)'; ctx.lineWidth = mid ? 2 : 1; ctx.stroke();
    D.text(ctx, String(v), x + 19, by + 27, { size: 11.5, family: 'mono', weight: 600, color: mid ? '#140812' : '#eef4fc', align: 'center' });
  });
  D.text(ctx, 'ortanca = 96 (5. sıra)', 1118, 404, { size: 12, family: 'mono', weight: 600, color: a });
  D.paragraph(ctx, '255 uç değeri sıralamada sona düşer ve ortancayı etkilemez. Bu yüzden medyan tuz–biber gürültüsünü neredeyse tamamen siler. Ancak doğrusal değildir; ince çizgileri ve köşeleri aşındırabilir.', 1118, 434, 398, { size: 12.6, weight: 500, color: PAL.muted, lh: 1.48, maxLines: 4 });
  // Alt: karşılaştırma strip
  box(ctx, 70, 560, 1470, 112, null, { r: 16, fill: 'rgba(8,14,26,0.68)' });
  D.text(ctx, 'SEÇİM KILAVUZU', 92, 590, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.4 });
  const rows = [
    ['Gauss gürültüsü', 'Ortalama / Gauss', b],
    ['Tuz–biber (%0–10)', 'Medyan 3×3', a],
    ['%30 tuz–biber', 'Medyan 5×5 veya iki geçiş', PAL.amber],
    ['İnce çizgi/damar', 'Kenar koruyan (Gauss olmayan) filtre', PAL.violet],
  ];
  rows.forEach(([l, r, c], i) => {
    const x = 92 + i * 366;
    D.text(ctx, l, x, 622, { size: 11.5, family: 'mono', color: 'rgba(204,220,242,0.55)' });
    D.text(ctx, r, x, 648, { size: 13, family: 'mono', weight: 600, color: c });
  });
  footerNote(ctx, E, 'Girişe %9 oranında tuz–biber gürültüsü eklendi; 3×3 ortalama, 3×3 ve 5×5 medyan gerçekten hesaplandı.');
}

// ===========================================================================
// Sahne 5 — Sınırlar, Dolgu ve Ayrılabilirlik
// ===========================================================================
function s5(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Sınırlar, Dolgu ve Ayrılabilirlik', 'Kenarda komşu yoktur: dolgu türü sonucu değiştirir; ayrıştırılabilirlik maliyeti düşürür.');
  // Sol üst: dolgu türleri
  box(ctx, 70, 168, 780, 330, 'ÇEKİRDEK KENARA TAŞINCA: DOLGU', { accent: a, sub: '3×3 pencere köşe pikselinde' });
  const modes = [
    { id: 'zero', l: 'SIFIR DOLGU', d: 'Dışarısı 0 (siyah) sayılır', c: PAL.red },
    { id: 'replicate', l: 'KOPYALAMA', d: 'Kenar pikseli kopyalanır', c: b },
    { id: 'reflect', l: 'YANSITMA', d: 'Sınır içeri doğru aynalanır', c: a },
    { id: 'wrap', l: 'SARMALAMA', d: 'Karşı kenardan döner (döngüsel)', c: PAL.amber },
  ];
  const mi = Math.floor(mod(t / 2.6, modes.length));
  const mode = modes[mi];
  const base = [12, 48, 62, 85, 118, 142, 171, 204];
  const pad = (r, c) => {
    const inside = r >= 0 && r < 8 && c >= 0 && c < 8;
    if (inside) return { v: base[(r * 3 + c * 5) % 8] + r * 4 + c * 2, pad: false };
    if (mode.id === 'zero') return { v: 0, pad: true };
    if (mode.id === 'replicate') return { v: base[((Math.min(7, Math.max(0, r)) * 3 + Math.min(7, Math.max(0, c)) * 5) % 8)] + Math.min(7, Math.max(0, r)) * 4 + Math.min(7, Math.max(0, c)) * 2, pad: true };
    if (mode.id === 'reflect') {
      let rr = r, cc = c;
      if (rr < 0) rr = -rr; if (rr > 7) rr = 14 - rr;
      if (cc < 0) cc = -cc; if (cc > 7) cc = 14 - cc;
      return { v: base[(rr * 3 + cc * 5) % 8] + rr * 4 + cc * 2, pad: true };
    }
    let rr = ((r % 8) + 8) % 8, cc = ((c % 8) + 8) % 8;
    return { v: base[(rr * 3 + cc * 5) % 8] + rr * 4 + cc * 2, pad: true };
  };
  {
    const cell = 30, gap = 2, ox = 130, oy = 230;
    for (let r = -2; r < 10; r++) for (let c = -2; c < 10; c++) {
      const { v, pad: isPad } = pad(r, c);
      const x = ox + (c + 2) * (cell + gap), y = oy + (r + 2) * (cell + gap);
      D.roundRect(ctx, x, y, cell, cell, 4);
      const L = I.clamp255(v);
      ctx.fillStyle = isPad ? `rgba(${L > 120 ? 244 : 124},${L > 120 ? 114 : 196},${L > 120 ? 182 : 255},${0.2 + 0.5 * (L / 255)})` : `rgb(${L},${L},${L})`;
      ctx.fill();
      ctx.strokeStyle = isPad ? D.withAlpha(mode.c, 0.55) : 'rgba(255,255,255,0.1)'; ctx.lineWidth = isPad ? 1.2 : 0.8; ctx.stroke();
    }
    // köşe 3×3 pencere çerçevesi
    const wxp = ox - 2 * (cell + gap) - 3, wyp = oy - 2 * (cell + gap) - 3;
    D.roundRect(ctx, wxp, wyp, 3 * (cell + gap) - gap + 6, 3 * (cell + gap) - gap + 6, 7);
    ctx.strokeStyle = PAL.amber; ctx.lineWidth = 2.2; ctx.shadowColor = PAL.amber; ctx.shadowBlur = 12; ctx.stroke(); ctx.shadowBlur = 0;
    D.text(ctx, 'pencere (0,0) köşesinde', ox + 2, 200, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.55)' });
    // Mod kartları
    modes.forEach((m, i) => {
      const x = 504, y = 214 + i * 62;
      const on = i === mi;
      D.roundRect(ctx, x, y, 320, 52, 10); ctx.fillStyle = on ? withAlpha(m.c, 0.13) : 'rgba(255,255,255,0.025)'; ctx.fill();
      ctx.strokeStyle = on ? D.withAlpha(m.c, 0.65) : 'rgba(255,255,255,0.08)'; ctx.lineWidth = on ? 1.8 : 1; ctx.stroke();
      D.circle(ctx, x + 22, y + 26, 6, { fill: on ? m.c : 'rgba(255,255,255,0.18)' });
      D.text(ctx, m.l, x + 40, y + 23, { size: 12.5, family: 'mono', weight: 600, color: on ? '#fff' : 'rgba(214,228,246,0.62)' });
      D.text(ctx, m.d, x + 40, y + 41, { size: 10.6, family: 'body', color: 'rgba(204,220,242,0.55)' });
      if (on) { const s = mod(t * 0.7, 1); D.glowDot(ctx, x + 22, y + 26, 3.5 + s * 4, m.c, 12, 1 - s); }
    });
  }
  // Sol alt: maliyet barları
  box(ctx, 70, 514, 780, 158, 'MALİYET: K² ÇARPMA vs 2K ÇARPMA', { accent: b, sub: 'ayrıştırılabilir çekirdek' });
  {
    const ks = [3, 5, 7, 9, 15];
    ks.forEach((K, i) => {
      const x = 104 + i * 146;
      const direct = K * K, sep = 2 * K;
      const maxH = 64;
      const h1 = (direct / 225) * maxH, h2 = (sep / 225) * maxH;
      const grow = 0.8 + 0.2 * Math.sin(t * 0.8 + i);
      D.roundRect(ctx, x, 612 - h1 * grow, 26, h1 * grow, 4); ctx.fillStyle = withAlpha(PAL.red, 0.72); ctx.fill();
      D.roundRect(ctx, x + 32, 612 - h2 * grow, 26, Math.max(3, h2 * grow), 4); ctx.fillStyle = withAlpha(b, 0.88); ctx.fill();
      D.text(ctx, `K=${K}`, x + 4, 634, { size: 11, family: 'mono', weight: 600, color: '#eaf1fb' });
      D.text(ctx, `${direct}/${sep}`, x + 38, 634, { size: 10, family: 'mono', color: PAL.amber });
    });
    D.text(ctx, 'kırmızı: doğrudan K²   mavi: ayrıştırılmış 2K', 444, 654, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.5)' });
  }
  // Sağ: normalizasyon ve ayrıştırılabilirlik
  box(ctx, 880, 168, 660, 504, 'TOPLAM KURALI VE AYRIŞTIRMA', { accent: a, sub: 'her çekirdeği kullanmadan önce kontrol et' });
  D.text(ctx, 'Σw = 1 → parlaklık korunur', 906, 232, { size: 11.5, family: 'mono', weight: 600, color: b });
  matrixDraw(ctx, [[1, 1, 1], [1, 1, 1], [1, 1, 1]], 906, 244, 40, { accent: PAL.amber, accent2: PAL.amber, gap: 4, fontSize: 12 });
  D.text(ctx, 'Σw = 9 → /9', 906, 382, { size: 11, family: 'mono', color: PAL.amber });
  D.text(ctx, 'Σw = 0 → kenar', 1082, 232, { size: 11.5, family: 'mono', weight: 600, color: a });
  matrixDraw(ctx, [[0, 1, 0], [1, -4, 1], [0, 1, 0]], 1082, 244, 40, { accent: a, accent2: a, gap: 4, fontSize: 12 });
  D.text(ctx, 'Σw = 0 → düz bölge 0', 1082, 382, { size: 11, family: 'mono', color: a });
  // Ayrıştırma görseli: 2B Gauss = yatay ⊗ düşey
  const gy = 424;
  D.text(ctx, 'Gauss 2B = [1 2 1]/4 (yatay)  ⊗  [1 2 1]/4 (düşey)', 906, gy, { size: 12, family: 'mono', weight: 600, color: b });
  // yatay & düşey vektörler ve 2B sonuç
  [1, 2, 1].forEach((v, i) => {
    const al = 0.25 + 0.55 * (v / 2);
    D.roundRect(ctx, 908 + i * 38, gy + 20, 32, 32, 6); ctx.fillStyle = withAlpha(b, al); ctx.fill();
    D.text(ctx, String(v), 924 + i * 38, gy + 42, { size: 13, family: 'mono', weight: 600, color: '#081018', align: 'center' });
    D.roundRect(ctx, 1044, gy + 20 + i * 38, 32, 32, 6); ctx.fillStyle = withAlpha(a, al); ctx.fill();
    D.text(ctx, String(v), 1060, gy + 42 + i * 38, { size: 13, family: 'mono', weight: 600, color: '#081018', align: 'center' });
  });
  D.text(ctx, '⊗', 1010, gy + 76, { size: 28, family: 'body', weight: 500, color: '#fff', align: 'center' });
  D.text(ctx, '=', 1092, gy + 76, { size: 28, family: 'body', weight: 500, color: '#fff', align: 'center' });
  matrixDraw(ctx, [[1, 2, 1], [2, 4, 2], [1, 2, 1]], 1126, gy + 18, 44, { accent: a, accent2: b, gap: 4, fontSize: 13 });
  D.text(ctx, '÷ 16', 1272, gy + 132, { size: 12, family: 'mono', color: PAL.amber });
  D.paragraph(ctx, 'İki 1B geçiş (satır + sütun) 2B konvolüsyonla birebir aynı sonucu verir. 15×15 çekirdekte 225 yerine 30 çarpma: 7,5 kat hız. Kenar piksellerinde dolgu modu sonucu doğrudan değiştirir.', 906, 610, 606, { size: 12.8, weight: 500, color: PAL.muted, lh: 1.48, maxLines: 3 });
  footerNote(ctx, E, 'Dolgu modları sırayla döner. Gerçek uygulamada sıfır dolgu koyu çerçeve; yansıtma en az yapay etkiyi üretir.');
}

export function renderCh03(E) {
  E.backdrop();
  if (E.sc === 0) s1(E);
  else if (E.sc === 1) s2(E);
  else if (E.sc === 2) s3(E);
  else if (E.sc === 3) s4(E);
  else s5(E);
}
