// Bölüm 10 — Radar Görüntüleri ve SAR (5 sahne)
import * as D from '../engine/draw.js';
import { PAL, T, box, drawCv, thumb, procThumb, footerNote, badge, I, matrixDraw, arrowTag } from './helpers.js';

const { TAU, clamp, lerp, withAlpha, mod } = D;
const C = 299792458;
const c10 = new Map();

function cvFromRgba(rgba, w, h) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  cv.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(rgba), w, h), 0, 0);
  return cv;
}
const heat = (v) => {
  v = clamp(v, 0, 1);
  if (v < 0.35) { const k = v / 0.35; return [Math.round(6 + 28 * k), Math.round(12 + 90 * k), Math.round(34 + 166 * k)]; }
  if (v < 0.72) { const k = (v - 0.35) / 0.37; return [Math.round(34 + 204 * k), Math.round(102 + 22 * k), Math.round(200 + 10 * k)]; }
  const k = (v - 0.72) / 0.28; return [Math.round(238 + 17 * k), Math.round(124 + 118 * k), Math.round(210 + 40 * k)];
};
function heatCvFrom(vals, w, h) {
  const out = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < w * h; i++) { const [r, g, b] = heat(vals[i]); out[i * 4] = r; out[i * 4 + 1] = g; out[i * 4 + 2] = b; out[i * 4 + 3] = 255; }
  return cvFromRgba(out, w, h);
}

// ===========================================================================
// Sahne 1 — RAR'dan SAR'a
// ===========================================================================
function s1(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('RAR’dan SAR’a', 'Gerçek açıklıklı radarın çözünürlüğü anten boyutuyla sınırlıdır; uydu hareketi yapay dev bir anten yaratır.');
  const lam = 0.235, R = 800e3, Dant = 4;
  const rar = (R * lam) / Dant;
  const sar = Dant / 2;
  box(ctx, 70, 168, 800, 504, 'GERÇEK AÇIKLIK vs SENTETİK AÇIKLIK', { accent: a, sub: 'L-bandı λ=23,5 cm · R=800 km · D=4 m' });
  {
    const groundY = 560;
    // yer
    const gg = ctx.createLinearGradient(0, groundY, 0, 630);
    gg.addColorStop(0, 'rgba(124,196,255,0.22)'); gg.addColorStop(1, 'rgba(8,14,26,0.1)');
    ctx.fillStyle = gg; ctx.fillRect(96, groundY, 748, 64);
    D.line(ctx, 96, groundY, 844, groundY, { color: withAlpha(b, 0.5), lw: 1.6 });
    // hedef
    const tx = 560, ty = groundY;
    D.glowDot(ctx, tx, ty, 5, PAL.amber, 14, 1);
    D.tag(ctx, tx + 12, ty + 16, 'HEDEF', { color: '#1a1203', bg: PAL.amber, size: 9.5, weight: 700, padX: 5, padY: 3, r: 5 });
    // uydu hareketi (tek geçiş: sol → sağ)
    const satX = 140 + mod(t * 0.055, 1) * 600;
    const satY = 226;
    // yörünge
    D.line(ctx, 110, satY, 820, satY, { color: 'rgba(255,255,255,0.16)', lw: 1.2, dash: [6, 6] });
    D.text(ctx, 'uçuş yönü (azimut) →', 824, satY - 12, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.55)', align: 'right' });
    // anten ve geniş ışın konisi (RAR)
    const beamHalf = 0.34;
    ctx.save();
    ctx.beginPath(); ctx.moveTo(satX, satY + 14);
    ctx.lineTo(satX - 120, groundY); ctx.lineTo(satX + 120, groundY); ctx.closePath();
    ctx.fillStyle = withAlpha(b, 0.09); ctx.fill();
    ctx.strokeStyle = withAlpha(b, 0.4); ctx.lineWidth = 1.2; ctx.stroke();
    ctx.restore();
    // uydu gövdesi
    D.roundRect(ctx, satX - 24, satY - 14, 48, 24, 6); ctx.fillStyle = 'rgba(10,16,30,0.95)'; ctx.fill();
    ctx.strokeStyle = withAlpha(a, 0.8); ctx.lineWidth = 1.8; ctx.stroke();
    D.line(ctx, satX - 44, satY - 2, satX + 44, satY - 2, { color: withAlpha(b, 0.8), lw: 3 });
    D.line(ctx, satX, satY + 10, satX, satY + 22, { color: a, lw: 3 });
    // sentetik açıklık göstergesi (geçmiş konumlar)
    const passed = Math.max(0, satX - 180);
    if (passed > 0) {
      D.line(ctx, passed, satY + 32, satX, satY + 32, { color: PAL.amber, lw: 2.6 });
      for (let x = passed; x < satX; x += 34) D.circle(ctx, x, satY + 32, 3, { fill: PAL.amber });
      D.text(ctx, `sentetik açıklık L = ${((satX - passed) / 600 * 12).toFixed(1)} km`, satX, satY + 52, { size: 10.5, family: 'mono', weight: 600, color: PAL.amber, align: 'center' });
    }
    // darbe yayları (gönder-al)
    for (let k = 0; k < 3; k++) {
      const s = mod(t * 0.5 + k / 3, 1);
      const rr = s * (groundY - satY - 20);
      ctx.save(); ctx.strokeStyle = withAlpha(k % 2 ? a : b, (1 - s) * 0.6); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(satX, satY + 20, Math.max(4, rr), Math.PI * 0.2, Math.PI * 0.8); ctx.stroke(); ctx.restore();
    }
    // açıklık karşılaştırma
    D.roundRect(ctx, 100, 592, 730, 58, 12); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill();
    D.text(ctx, `RAR azimut: Rλ/D = ${(rar / 1000).toFixed(0)} km`, 118, 616, { size: 13, family: 'mono', weight: 600, color: PAL.red });
    D.text(ctx, `SAR azimut: D/2 = ${sar.toFixed(1)} m`, 118, 640, { size: 13, family: 'mono', weight: 600, color: a });
    D.text(ctx, `≈ ${Math.round(rar / sar).toLocaleString('tr-TR')}× ince`, 810, 632, { size: 13, family: 'mono', weight: 600, color: PAL.amber, align: 'right' });
  }
  // Sağ: Seasat fotoğrafı + açıklama
  box(ctx, 900, 168, 640, 504, 'SEASAT: İLK SİVİL SAR', { accent: b, sub: '1978 · L-bandı · ~25 m' });
  D.photoCard(ctx, 'img/history/seasat.webp', 920, 214, 170, 230, { r: 10, accent: b, t, credit: 'NASA/JPL · Public domain', caption: 'Seasat (1978)', alignY: 0.4 });
  D.paragraph(ctx, 'Seasat, okyanus yüzeyini bulutlardan ve geceden bağımsız izledi. Uydu hareket ederken aynı hedeften gelen yankıları uzun bir sentetik açıklık boyunca faz uyumlu birleştirmek, küçük antenle metre altı azimut çözünürlüğü sağlar: dalga boyu / sentetik açıklık oranı = D/2.', 1112, 240, 400, { size: 13, weight: 500, color: PAL.muted, lh: 1.5, maxLines: 6 });
  D.text(ctx, 'δa ≈ λR / (2 L_syn) = D / 2', 1112, 388, { size: 16, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.text(ctx, 'L_syn ≈ λR / D  →  λR / (2·λR/D) = D/2', 1112, 416, { size: 11.5, family: 'mono', color: a });
  D.text(ctx, 'Anten küçüldükçe ışın genişler, sentetik açıklık büyür → daha ince azimut!', 1112, 442, { size: 11.2, family: 'mono', color: 'rgba(214,228,246,0.68)' });
  // adım kartları
  const acts = ['Genişbantlı darbe → menzil çözünürlüğü', 'Hareketli platform → sentetik açıklık', 'Faz uyumlu eşleşen filtre → odaklama'];
  acts.forEach((ac, i) => {
    const y = 536 + i * 38;
    D.roundRect(ctx, 920, y - 18, 598, 32, 8); ctx.fillStyle = 'rgba(255,255,255,0.032)'; ctx.fill();
    D.circle(ctx, 940, y - 2, 5, { fill: i === 1 ? a : b });
    D.text(ctx, ac, 956, y + 3, { size: 11.5, family: 'mono', color: 'rgba(222,234,248,0.82)' });
    const s = mod(t * 0.35 + i * 0.33, 1);
    D.glowDot(ctx, 920 + s * 598, y - 20, 2.4, i === 1 ? a : b, 7, Math.sin(s * Math.PI));
  });
  footerNote(ctx, E, 'RAR ve SAR karşılaştırması L-bandı Seasat benzeri parametrelerle hesaplandı; gerçek fotoğraf Seasat (NASA/JPL, PD).');
}

// ===========================================================================
// Sahne 2 — SAR Geometrisi: Menzil ve Azimut
// ===========================================================================
function s2(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('SAR Geometrisi: Menzil ve Azimut', 'Yandan bakan radar iki eksen kurar: uçuş boyunca azimut, bakış doğrultusunda menzil.');
  const B = 100e6, Dant = 4, thI = 30 * Math.PI / 180;
  const dr = C / (2 * B), dg = dr / Math.sin(thI), da = Dant / 2;
  box(ctx, 70, 168, 900, 504, 'YANDAN BAKIŞ GEOMETRİSİ', { accent: a, sub: 'θ_i = 30° · B = 100 MHz · D = 4 m' });
  {
    const gy = 590, sx0 = 520;
    const satX = sx0 + Math.sin(t * 0.5) * 120, satY = 226;
    // yer
    const gg = ctx.createLinearGradient(0, gy, 0, 640);
    gg.addColorStop(0, 'rgba(124,196,255,0.22)'); gg.addColorStop(1, 'rgba(8,14,26,0.06)');
    ctx.fillStyle = gg; ctx.fillRect(96, gy, 848, 46);
    D.line(ctx, 96, gy, 944, gy, { color: withAlpha(b, 0.5), lw: 1.6 });
    // nadir
    D.line(ctx, satX, satY + 20, satX, gy, { color: 'rgba(255,255,255,0.2)', lw: 1.2, dash: [5, 6] });
    D.text(ctx, 'nadir', satX + 6, gy - 10, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.5)' });
    // yer hedefi (30° bakış açısı: yatay uzaklık = yükseklik · tan θ)
    const tgX = satX + (gy - satY - 18) * Math.tan(thI), tgY = gy;
    // eğik menzil çizgisi
    D.line(ctx, satX, satY + 18, tgX, tgY, { color: PAL.amber, lw: 2.2 });
    D.text(ctx, 'eğik menzil R', (satX + tgX) / 2 - 18, (satY + tgY) / 2 - 8, { size: 11, family: 'mono', weight: 600, color: PAL.amber, align: 'right' });
    // yer menzili
    D.line(ctx, satX, gy + 18, tgX, gy + 18, { color: b, lw: 2.4 });
    D.text(ctx, 'yer menzili x = R·sinθ', satX + (tgX - satX) / 2, gy + 38, { size: 10.5, family: 'mono', weight: 600, color: b, align: 'center' });
    // açı yayı (düşey nadir ile eğik menzil arasında θ_i = 30°)
    ctx.save(); ctx.strokeStyle = withAlpha(a, 0.85); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(satX, satY + 18, 86, Math.PI / 2 - thI, Math.PI / 2); ctx.stroke(); ctx.restore();
    D.text(ctx, 'θ_i = 30°', satX + 30, satY + 122, { size: 12.5, family: 'mono', weight: 600, color: a });
    // dalga cepheleri
    for (let k = 0; k < 3; k++) {
      const s = mod(t * 0.42 + k / 3, 1);
      const rr = s * Math.hypot(tgX - satX, tgY - satY);
      ctx.save(); ctx.strokeStyle = withAlpha(k % 2 ? a : b, (1 - s) * 0.5); ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(satX, satY + 18, rr, Math.atan2(tgY - satY, tgX - satX) - 0.24, Math.atan2(tgY - satY, tgX - satX) + 0.24); ctx.stroke(); ctx.restore();
    }
    // uydu
    D.roundRect(ctx, satX - 22, satY - 12, 44, 22, 6); ctx.fillStyle = 'rgba(10,16,30,0.95)'; ctx.fill();
    ctx.strokeStyle = withAlpha(a, 0.8); ctx.lineWidth = 1.8; ctx.stroke();
    D.line(ctx, satX - 40, satY - 1, satX + 40, satY - 1, { color: b, lw: 2.4 });
    // azimut oku
    D.arrow(ctx, 140, 238, 300, 238, { color: b, lw: 2.2, head: 9 });
    D.text(ctx, 'azimut (uçuş yönü)', 146, 224, { size: 10.5, family: 'mono', weight: 600, color: b });
    // hedef noktası + çözünürlük hücreleri
    D.glowDot(ctx, tgX, tgY, 5, PAL.amber, 12, 1);
    // menzil hücresi (yer üzerinde kısa çizgi) ve azimut hücresi
    D.roundRect(ctx, tgX - 3, tgY - 3, 6, 6, 1); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.4; ctx.stroke();
    D.line(ctx, 730, gy - 42, 810, gy - 42, { color: a, lw: 4 });
    D.text(ctx, 'yer menzil hücresi = 3,0 m', 770, gy - 52, { size: 10, family: 'mono', color: a, align: 'center' });
    D.line(ctx, 700, gy - 20, 718, gy - 20, { color: b, lw: 5 });
    D.text(ctx, 'azimut hücresi = 2,0 m', 640, gy - 26, { size: 10, family: 'mono', color: b, align: 'right' });
    // sağ yan açıklama
    D.paragraph(ctx, 'Dikine (nadir) bakışta sağ-sol ayırt edilemez ve yer menzili çözünürlüğü kaybolur (sinθ → 0). Bu yüzden SAR yandan bakar; çok yatık açıda ise gölgeleme ve yer çözünürlüğü bozulması artar.', 680, 214, 272, { size: 11.8, weight: 500, color: PAL.muted, lh: 1.44, maxLines: 6 });
  }
  // Sağ üst: çözünürlük denklemleri
  box(ctx, 990, 168, 550, 252, 'ÇÖZÜNÜRLÜK DENKLEMLERİ', { accent: b, sub: 'B=100 MHz · θ=30° · D=4 m' });
  const rows = [
    { l: 'Eğik menzil δr = c/(2B)', v: `${dr.toFixed(2)} m`, c: a },
    { l: 'Yer menzili δrg = c/(2B·sinθ)', v: `${dg.toFixed(2)} m`, c: PAL.amber },
    { l: 'Azimut δa ≈ D/2', v: `${da.toFixed(1)} m`, c: b },
  ];
  rows.forEach((r, i) => {
    const y = 228 + i * 44;
    D.text(ctx, r.l, 1016, y, { size: 12.5, family: 'mono', weight: 600, color: '#f5f8fd' });
    D.text(ctx, r.v, 1512, y, { size: 15, family: 'mono', weight: 600, color: r.c, align: 'right' });
    const s = mod(t * 0.35 + i * 0.25, 1);
    D.glowDot(ctx, 1016 + s * 492, y + 12, 2.4, r.c, 7, Math.sin(s * Math.PI));
  });
  D.text(ctx, 'Bant genişliği ↑ → menzil çözünürlüğü iyileşir', 1016, 380, { size: 11.5, family: 'mono', color: 'rgba(204,220,242,0.6)' });
  D.text(ctx, 'Anten uzunluğu ↑ → azimut çözünürlüğü kötüleşir (D/2)', 1016, 402, { size: 11.5, family: 'mono', color: 'rgba(204,220,242,0.6)' });
  // Sağ alt: chirp
  box(ctx, 990, 436, 550, 236, 'CHIRP (LFM) DARBESİ', { accent: a, sub: 'frekans zamanla doğrusal artar: K = B/Tp' });
  {
    const px = 1022, py = 482, pw = 486, ph = 78;
    D.line(ctx, px, py + ph / 2, px + pw, py + ph / 2, { color: 'rgba(255,255,255,0.12)', lw: 1 });
    D.plot(ctx, (uu) => {
      const tt = uu * 1;
      const ph0 = TAU * (0.5 * tt + 3.5 * tt * tt);
      const env = Math.min(1, tt * 14, (1 - tt) * 14);
      return Math.sin(ph0 - t * 5) * env;
    }, { x: px, y: py + ph / 2, w: pw, amp: ph * 0.46, color: a, lw: 1.8, samples: 260 });
    D.text(ctx, 'genlik', px, py - 4, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.5)' });
    D.text(ctx, 'T_p', px + pw, py + ph + 16, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });
    // anlık frekans rampası
    const fy = 586;
    D.line(ctx, px, fy + 52, px + pw, fy + 52, { color: 'rgba(255,255,255,0.14)', lw: 1.1 });
    D.line(ctx, px, fy + 18, px + pw, fy + 4, { color: b, lw: 2.4 });
    D.text(ctx, 'f(t) = f₀ + Kt', px + 12, fy + 28, { size: 11, family: 'mono', weight: 600, color: b });
    D.text(ctx, 'uzun darbe = çok enerji', 1022, 656, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.55)' });
    D.text(ctx, 'sıkıştırma → kısa darbe çözünürlüğü', 1512, 656, { size: 10.5, family: 'mono', color: PAL.amber, align: 'right' });
  }
  footerNote(ctx, E, 'Çözünürlük sayıları gerçek sabitlerle (c=299.792.458 m/s) hesaplanır; chirp eşleşen filtreyle sıkıştırıldığında genişliği ≈ 1/B olur.');
}

// ===========================================================================
// Sahne 3 — Ham Veriden Eşleşen Filtreye
// ===========================================================================
function s3(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Ham Veriden Eşleşen Filtreye', 'Ham SAR verisi bir görüntü değildir: menzilde chirp, azimutta Doppler faz tarihçesi içeren karmaşık bir matristir.');
  const data = c10.get('sar_flow') || (() => {
    const n = 128;
    const raw = I.sarGenerateRaw({ n, B: 60, D: 8 });
    const foc = I.sarFocus(raw);
    const rawMag = new Float32Array(n * n), focDb = new Float32Array(n * n);
    let mx = 1e-9, pmx = 1e-9;
    for (let i = 0; i < n * n; i++) { const m = Math.hypot(raw.re[i], raw.im[i]); rawMag[i] = m; if (m > mx) mx = m; if (foc.mag[i] > pmx) pmx = foc.mag[i]; }
    for (let i = 0; i < n * n; i++) {
      rawMag[i] = Math.pow(rawMag[i] / mx, 0.6);
      focDb[i] = clamp((20 * Math.log10(Math.max(1e-5, foc.mag[i] / pmx)) + 40) / 40, 0, 1);
    }
    const res = { cvRaw: heatCvFrom(rawMag, n, n), cvFoc: heatCvFrom(focDb, n, n), raw, foc };
    c10.set('sar_flow', res);
    return res;
  })();
  box(ctx, 70, 168, 420, 504, 'HAM VERİ |s(r,a)|', { accent: PAL.amber, sub: '128×128 · 3 hedef · karmaşık' });
  drawCv(ctx, data.cvRaw, 96, 216, 300, 300, { r: 12, smooth: false });
  D.text(ctx, 'menzil ↑ chirp · azimut → faz tarihçesi', 96, 544, { size: 11, family: 'mono', color: 'rgba(204,220,242,0.58)' });
  D.paragraph(ctx, 'Genlik görüntüsü hedef şekli vermez; enerji tüm matrise yayılmıştır. Karmaşık faz bilgisi olmadan odaklama yapılamaz.', 96, 576, 350, { size: 12.2, weight: 500, color: PAL.muted, lh: 1.46, maxLines: 3 });
  arrowTag(ctx, 497, 366, 560, 366, null, { color: a, lw: 2.4 });
  D.text(ctx, '2B eşleşen', 528, 337, { size: 9, family: 'mono', weight: 600, color: a, align: 'center' });
  D.text(ctx, 'filtre', 528, 349, { size: 9, family: 'mono', weight: 600, color: a, align: 'center' });
  box(ctx, 566, 168, 420, 504, 'ODAKLANMIŞ |s| (dB)', { accent: a, sub: 'sıkıştırılmış nokta hedefler' });
  drawCv(ctx, data.cvFoc, 592, 216, 300, 300, { r: 12, smooth: true });
  {
    const sc = 300 / 128;
    data.raw.params.targets.forEach((tg, i) => {
      const px = 592 + tg.a * sc, py = 216 + tg.r * sc;
      D.circle(ctx, px, py, 10 + 2.5 * Math.sin(t * 3 + i * 1.2), { stroke: i === 0 ? PAL.amber : '#fff', lw: i === 0 ? 2 : 1.3 });
      if (i === 0) D.tag(ctx, px + 14, py - 12, 'HEDEF 1', { color: '#081018', bg: PAL.amber, size: 9, weight: 700, padX: 5, padY: 2.6, r: 5 });
    });
  }
  D.text(ctx, 'enerji nokta hedeflerde toplandı', 592, 544, { size: 11.5, family: 'mono', weight: 600, color: a });
  D.text(ctx, 'yan loblar sinc desenidir (ideal −13,2 dB)', 592, 568, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.55)' });
  // Sağ: eşleşen filtre
  box(ctx, 1010, 168, 530, 252, 'MENZİL YÖNÜ: CHIRP SIKIŞTIRMA', { accent: b, sub: 'eşleşen filtre = zaman terslenmiş eşlenik' });
  D.text(ctx, 'h(t) = s*(−t)', 1036, 230, { size: 17, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.text(ctx, 'y(t) = s(t) * h(t) ≈ sinc(πB(t − 2R/c))', 1036, 262, { size: 13.5, family: 'mono', color: a });
  {
    const px = 1040, py = 318, pw = 460, ph = 64;
    D.line(ctx, px, py + ph / 2, px + pw, py + ph / 2, { color: 'rgba(255,255,255,0.14)', lw: 1 });
    // sıkıştırılmış sinc
    D.plot(ctx, (uu) => {
      const dx = (uu - 0.5) * 24;
      return -(dx === 0 ? 1 : Math.sin(dx) / dx) * Math.exp(-Math.pow(dx * 0.08, 2));
    }, { x: px, y: py + ph / 2, w: pw, amp: ph * 0.44, color: a, lw: 2.4, samples: 200, glow: 8 });
    D.tag(ctx, px + pw - 12, py + 8, 'sıkıştırılmış darbe ≈ 1/B', { color: '#081018', bg: a, size: 9.5, weight: 700, padX: 6, padY: 3, r: 5, align: 'right' });
    const s = mod(t * 0.4, 1);
    D.glowDot(ctx, px + s * pw, py + ph / 2 - 26, 3, '#fff', 8, Math.sin(s * Math.PI));
  }
  D.text(ctx, 'T_p·B sıkıştırma oranı; darbe 1/B genişliğine iner', 1036, 404, { size: 11, family: 'mono', color: 'rgba(204,220,242,0.58)' });
  // Sağ alt: 2B FFT akışı
  box(ctx, 1010, 436, 530, 236, 'İKİ BOYUTLU EŞLEŞEN FİLTRE (FFT)', { accent: a, sub: 'menzil + azimut sıkıştırma' });
  const steps = [
    { t: 'Ham s(r,a)', c: PAL.amber }, { t: '2B FFT', c: b }, { t: '× conj(H_ref)', c: a }, { t: '2B IFFT', c: PAL.green },
  ];
  steps.forEach((st, i) => {
    const x = 1036 + i * 124;
    D.roundRect(ctx, x, 500, 108, 54, 10); ctx.fillStyle = withAlpha(st.c, 0.1); ctx.fill();
    ctx.strokeStyle = withAlpha(st.c, 0.45); ctx.lineWidth = 1.4; ctx.stroke();
    D.text(ctx, st.t, x + 54, 532, { size: 11.5, family: 'mono', weight: 600, color: st.c, align: 'center' });
    if (i < 3) { const s = mod(t * 0.5 + i * 0.25, 1); D.glowDot(ctx, x + 110 + s * 12, 527, 2.8, st.c, 8, Math.sin(s * Math.PI)); }
  });
  D.paragraph(ctx, 'Menzilde chirp’in eşlenik spektrumuyla çarpma darbeyi sıkıştırır; azimutta hedefin kuadratik Doppler fazı eşleşen referansla sıfırlanır. Menzil hücresi göçü (RCM) düzeltilmeden hedefler bulanık kalır.', 1036, 580, 476, { size: 12.2, weight: 500, color: PAL.muted, lh: 1.46, maxLines: 4 });
  footerNote(ctx, E, '128×128 ham veri 3 nokta hedef için kuadratik fazlarla üretildi ve FFT tabanlı 2B eşleşen filtreyle odaklandı.');
}

// ===========================================================================
// Sahne 4 — Odaklama ve Çözünürlük
// ===========================================================================
function s4(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Odaklama ve Çözünürlük', 'Odaklanmış nokta hedef sonsuz küçük bir nokta değil, dikdörtgen spektrumun ters Fourier’i olan sinc’tir.');
  const B = 60e6, Dant = 8, thI = 30 * Math.PI / 180;
  const data = c10.get('sar_focus128') || (() => {
    const raw = I.sarGenerateRaw({ n: 128, B: 60, D: 8 });
    const foc = I.sarFocus(raw);
    const N = 128;
    const img = new Float32Array(N * N);
    for (let i = 0; i < N * N; i++) img[i] = clamp((20 * Math.log10(Math.max(1e-6, foc.mag[i])) + 42) / 42, 0, 1);
    const tg = raw.params.targets[0];
    const y0 = Math.round(tg.r), x0 = Math.round(tg.a);
    let best = { v: -1, x: x0, y: y0 };
    for (let y = y0 - 4; y <= y0 + 4; y++) for (let x = x0 - 4; x <= x0 + 4; x++) { const v = foc.mag[y * N + x]; if (v > best.v) best = { v, x, y }; }
    const rangeProf = [], azProf = [];
    for (let dy = -40; dy <= 40; dy++) { const yy = ((best.y + dy) % N + N) % N; rangeProf.push(foc.mag[yy * N + best.x]); }
    for (let dx = -40; dx <= 40; dx++) { const xx = ((best.x + dx) % N + N) % N; azProf.push(foc.mag[best.y * N + xx]); }
    const res = { cv: heatCvFrom(img, N, N), N, raw, foc, best, rangeProf, azProf, pslrR: I.measurePSLR(rangeProf), pslrA: I.measurePSLR(azProf) };
    c10.set('sar_focus128', res);
    return res;
  })();
  box(ctx, 70, 168, 470, 504, 'ODAKLANMIŞ NOKTA HEDEFLER', { accent: a, sub: '128×128 · B=60 MHz · D=8 m' });
  drawCv(ctx, data.cv, 100, 216, 340, 340, { r: 12, smooth: true });
  {
    const sc = 340 / 128;
    data.raw.params.targets.forEach((tg, i) => {
      const px = 100 + tg.a * sc, py = 216 + tg.r * sc;
      D.circle(ctx, px, py, 13 + 3 * Math.sin(t * 2.8 + i), { stroke: i === 0 ? PAL.amber : '#fff', lw: i === 0 ? 2.2 : 1.3 });
      if (i === 0) D.tag(ctx, px + 16, py - 14, 'HEDEF 1', { color: '#081018', bg: PAL.amber, size: 9.5, weight: 700, padX: 6, padY: 3, r: 5 });
    });
    const mx = 100 + data.best.x * sc, my = 216 + data.best.y * sc;
    D.glowDot(ctx, mx, my, 3.4, '#fff', 10, 1);
    D.line(ctx, 100, my, 440, my, { color: withAlpha(PAL.amber, 0.32), lw: 1, dash: [4, 4] });
    D.line(ctx, mx, 216, mx, 556, { color: withAlpha(PAL.amber, 0.32), lw: 1, dash: [4, 4] });
  }
  D.text(ctx, 'PSLR (menzil): ' + data.pslrR.pslrDb.toFixed(1) + ' dB · FWHM ' + data.pslrR.fwhmBins + ' bin', 100, 588, { size: 11.5, family: 'mono', weight: 600, color: a });
  D.paragraph(ctx, 'Üç hedef de nokta gibi odaklanır; çevrelerindeki çapraz desen sinc yan loblarıdır. Gerçek SAR görüntülerinde bu desen hedefin radar kesit alanı ve sistem transfer fonksiyonuyla şekillenir.', 100, 614, 400, { size: 11.8, weight: 500, color: PAL.muted, lh: 1.44, maxLines: 3 });

  box(ctx, 570, 168, 490, 504, 'KESİTLER: SİNC ANA LOB VE YAN LOB', { accent: b, sub: 'ana hedef üzerinden ±40 bin' });
  const drawCut = (prof, y0, h, title, color, meas) => {
    const px = 600, py = y0 + 34, pw = 430, ph = h;
    D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.2)', lw: 1.1 });
    D.line(ctx, px, py, px, py + ph, { color: 'rgba(255,255,255,0.2)', lw: 1.1 });
    D.plot(ctx, (uu) => -prof[Math.min(prof.length - 1, Math.round(uu * (prof.length - 1)))], { x: px, y: py + ph, w: pw, amp: ph, color, lw: 2.4, samples: 180, glow: 8 });
    const yRef = py + ph - ph * Math.pow(10, -13.26 / 20);
    D.line(ctx, px, yRef, px + pw, yRef, { color: withAlpha(PAL.amber, 0.6), lw: 1.2, dash: [4, 4] });
    D.text(ctx, '−13,2 dB', px + pw - 4, yRef - 6, { size: 9.5, family: 'mono', color: PAL.amber, align: 'right' });
    D.text(ctx, title, px + 8, py + 16, { size: 11, family: 'mono', weight: 600, color });
    D.text(ctx, `PSLR ${meas.pslrDb.toFixed(1)} dB · FWHM ${meas.fwhmBins} bin`, px + pw - 4, py + 16, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.62)', align: 'right' });
    const s = mod(t * 0.3, 1);
    D.line(ctx, px + s * pw, py, px + s * pw, py + ph, { color: 'rgba(255,255,255,0.2)', lw: 1, dash: [3, 4] });
  };
  drawCut(data.rangeProf, 222, 148, 'MENZİL KESİTİ (y)', a, data.pslrR);
  drawCut(data.azProf, 448, 148, 'AZİMUT KESİTİ (x)', b, data.pslrA);

  box(ctx, 1090, 168, 450, 504, 'ÇÖZÜNÜRLÜK VE PSLR', { accent: PAL.amber, sub: 'idealler ve ölçüm' });
  const dr = C / (2 * B), dg = dr / Math.sin(thI), da = Dant / 2;
  const lines = [
    ['δr = c/(2B)', `${dr.toFixed(2)} m`], ['δrg = δr/sinθ', `${dg.toFixed(2)} m`], ['δa ≈ D/2', `${da.toFixed(1)} m`],
  ];
  lines.forEach(([l, v], i) => {
    const y = 232 + i * 40;
    D.text(ctx, l, 1116, y, { size: 13, family: 'mono', weight: 600, color: '#f5f8fd' });
    D.text(ctx, v, 1514, y, { size: 15, family: 'mono', weight: 600, color: a, align: 'right' });
  });
  D.line(ctx, 1116, 344, 1514, 344, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  D.text(ctx, 'PSLR (ideal sinc)', 1116, 378, { size: 12.5, family: 'mono', color: '#f5f8fd' });
  D.text(ctx, '−13,26 dB', 1514, 378, { size: 14, family: 'mono', weight: 600, color: PAL.amber, align: 'right' });
  D.text(ctx, 'PSLR (ölçülen menzil)', 1116, 410, { size: 12.5, family: 'mono', color: '#f5f8fd' });
  D.text(ctx, `${data.pslrR.pslrDb.toFixed(2)} dB`, 1514, 410, { size: 14, family: 'mono', weight: 600, color: a, align: 'right' });
  D.text(ctx, 'PSLR (ölçülen azimut)', 1116, 442, { size: 12.5, family: 'mono', color: '#f5f8fd' });
  D.text(ctx, `${data.pslrA.pslrDb.toFixed(2)} dB`, 1514, 442, { size: 14, family: 'mono', weight: 600, color: b, align: 'right' });
  D.paragraph(ctx, 'Dikdörtgen spektrumun ters Fourier dönüşümü sinc’tir; ilk yan lob tepeye göre 20·log10(0,2172) ≈ −13,26 dB’dir. Sonlu zaman–bant çarpımı, pencereleme ve kalibrasyon hataları ölçülen PSLR’ı değiştirir. Hamming penceresi yan lobu −42,8 dB’ye indirir ama ana lobu genişletir.', 1116, 480, 398, { size: 12.2, weight: 500, color: PAL.muted, lh: 1.46, maxLines: 5 });
  D.text(ctx, 'Pencereleme: yan lob ↓, çözünürlük ↓', 1116, 640, { size: 11, family: 'mono', color: PAL.amber });
  footerNote(ctx, E, '128×128 ham veri eşleşen filtreyle odaklandı; PSLR ve FWHM değerleri ana hedefin gerçek kesitinden ölçüldü.');
}

// ===========================================================================
// Sahne 5 — Speckle, Çoklu Bakış ve InSAR
// ===========================================================================
function s5(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Speckle, Çoklu Bakış ve InSAR', 'Benek çarpımsal bir istatistiktir; çoklu bakış azaltır. Faz ise iki görüntü arasında milimetrik yer değiştirmeyi taşır.');
  const data = c10.get('sar_speckle') || (() => {
    const looks = [1, 4, 16];
    const imgs = looks.map((L) => I.synthSpeckle({ w: 96, h: 96, looks: L, seed: 11 }));
    const rawCvs = imgs.map((im) => {
      const out = new Uint8ClampedArray(96 * 96 * 4);
      for (let i = 0; i < 96 * 96; i++) { const v = Math.pow(Math.min(1, im.img[i] / 4.5), 0.7); const [r, g, bl] = heat(v); out[i * 4] = r; out[i * 4 + 1] = g; out[i * 4 + 2] = bl; out[i * 4 + 3] = 255; }
      return cvFromRgba(out, 96, 96);
    });
    const stats = looks.map((L, idx) => {
      const im = imgs[idx];
      const ein = I.enlOfRegion(im.img, 96, 4, 4, 28, 56);
      const lee = I.speckleFilter(im.img, 96, 96, { filter: 'lee', looks: L, win: 5 });
      const boxc = I.speckleFilter(im.img, 96, 96, { filter: 'boxcar', looks: L, win: 5 });
      const eLee = I.enlOfRegion(lee, 96, 4, 4, 28, 56);
      const eBox = I.enlOfRegion(boxc, 96, 4, 4, 28, 56);
      return { L, enlIn: ein.enl, cvIn: ein.cv, enlLee: eLee.enl, cvLee: eLee.cv, enlBox: eBox.enl };
    });
    const res = { looks, rawCvs, stats };
    c10.set('sar_speckle', res);
    return res;
  })();
  box(ctx, 70, 168, 710, 504, 'BENEK VE ÇOKLU BAKIŞ (SENTETİK SAR YOĞUNLUĞU)', { accent: a, sub: 'sol yarı homojen 1,0 · sağ yarı 2,6 · parlak nokta' });
  const panelX = [96, 328, 560];
  data.looks.forEach((L, i) => {
    const sc = 204 / 96;
    D.roundRect(ctx, panelX[i], 216, 204, 204, 10); ctx.fillStyle = 'rgba(6,10,18,0.9)'; ctx.fill();
    ctx.save(); D.roundRect(ctx, panelX[i], 216, 204, 204, 10); ctx.clip();
    ctx.imageSmoothingEnabled = true; ctx.drawImage(data.rawCvs[i], panelX[i], 216, 204, 204); ctx.restore();
    D.roundRect(ctx, panelX[i], 216, 204, 204, 10); ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1; ctx.stroke();
    D.line(ctx, panelX[i] + 102, 216, panelX[i] + 102, 420, { color: withAlpha(PAL.amber, 0.4), lw: 1.2, dash: [4, 4] });
    D.text(ctx, `L = ${L} bakış`, panelX[i], 448, { size: 12.5, family: 'mono', weight: 600, color: i === 2 ? a : '#f5f8fd' });
    D.text(ctx, `ENL ≈ ${data.stats[i].enlIn.toFixed(1)}`, panelX[i], 472, { size: 16, family: 'display', weight: 600, color: PAL.amber });
    D.text(ctx, `σ/μ ≈ %${(data.stats[i].cvIn * 100).toFixed(0)} (teorik %${(100 / Math.sqrt(L)).toFixed(0)})`, panelX[i], 494, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.56)' });
    const pp = mod(t * 0.3 + i * 0.2, 1);
    D.glowDot(ctx, panelX[i] + pp * 204, 216 + 204 * 0.5 + Math.sin(pp * TAU) * 30, 2.8, '#fff', 8, Math.sin(pp * Math.PI));
  });
  // alt: Lee filtresi sonucu metin karşılaştırması
  D.roundRect(ctx, 96, 542, 672, 104, 12); ctx.fillStyle = 'rgba(255,255,255,0.032)'; ctx.fill();
  D.text(ctx, 'FİLTRE ETKİSİ (Lee / Kutu)', 114, 570, { size: 10.5, family: 'mono', weight: 600, color: b, ls: 1.2 });
  data.stats.forEach((st, i) => {
    const x = 114 + i * 224;
    D.text(ctx, `L=${st.L}`, x, 600, { size: 11, family: 'mono', weight: 600, color: '#f5f8fd' });
    D.text(ctx, `Lee ENL ${st.enlLee.toFixed(1)} · Kutu ${st.enlBox.toFixed(1)}`, x, 622, { size: 10.4, family: 'mono', color: 'rgba(214,228,246,0.68)' });
  });

  // Sağ üst: ENL eğrisi
  box(ctx, 810, 168, 730, 250, 'ENL VE VARYASYON KATSAYISI', { accent: b, sub: 'teorik: ENL = L, σ/μ = 1/√L' });
  {
    const px = 850, py = 224, pw = 650, ph = 140;
    D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.2)', lw: 1.1 });
    D.line(ctx, px, py, px, py + ph, { color: 'rgba(255,255,255,0.2)', lw: 1.1 });
    // ENL barları: L=1,4,16 (ölçülen giriş)
    data.stats.forEach((st, i) => {
      const x = px + 90 + i * 190;
      const hIn = (st.enlIn / 18) * ph, hLee = (st.enlLee / 18) * ph;
      D.roundRect(ctx, x, py + ph - hIn, 42, hIn, 5); ctx.fillStyle = withAlpha(PAL.amber, 0.78); ctx.fill();
      D.roundRect(ctx, x + 50, py + ph - hLee, 42, Math.max(3, hLee), 5); ctx.fillStyle = withAlpha(a, 0.85); ctx.fill();
      D.text(ctx, `L=${st.L}`, x + 46, py + ph + 20, { size: 10.5, family: 'mono', weight: 600, color: '#eaf1fb', align: 'center' });
      D.text(ctx, `ENL ${st.enlIn.toFixed(1)}`, x + 21, py + ph - hIn - 6, { size: 9.5, family: 'mono', weight: 600, color: PAL.amber, align: 'center' });
      D.text(ctx, `Lee ${st.enlLee.toFixed(1)}`, x + 71, py + ph - hLee - 6, { size: 9.5, family: 'mono', weight: 600, color: a, align: 'center' });
    });
    D.text(ctx, 'turuncu: ham benek · pembe: Lee filtresi sonrası homojen bölge', px + 8, py + 16, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.6)' });
    D.text(ctx, 'ENL', px - 8, py + 12, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });
  }
  // Sağ alt: InSAR
  box(ctx, 810, 436, 730, 236, 'InSAR: FAZ = YER DEĞİŞTİRMESİ', { accent: PAL.green, sub: 'Δφ = 4π·Δr / λ · C-bandı λ = 5,55 cm' });
  {
    const cx = 900, cy = 548, R = 70;
    // girişim saçakları: dönen faz halkaları
    const cv = document.createElement('canvas'); cv.width = 140; cv.height = 140;
    const cc = cv.getContext('2d'); const img = cc.createImageData(140, 140);
    for (let y = 0; y < 140; y++) for (let x = 0; x < 140; x++) {
      const rr = Math.hypot(x - 70, y - 70);
      const phs = rr * 0.22 - t * 1.4 + Math.atan2(y - 70, x - 70) * 0.2;
      const v = 0.5 + 0.5 * Math.cos(phs);
      const [r, g, bl] = heat(v);
      const i4 = (y * 140 + x) * 4;
      img.data[i4] = r; img.data[i4 + 1] = g; img.data[i4 + 2] = bl; img.data[i4 + 3] = 255;
    }
    cc.putImageData(img, 0, 0);
    ctx.save(); D.roundRect(ctx, 830, 474, 148, 148, 12); ctx.clip(); ctx.drawImage(cv, 830, 474, 148, 148); ctx.restore();
    D.roundRect(ctx, 830, 474, 148, 148, 12); ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 1; ctx.stroke();
    D.text(ctx, 'girişimogram (sarılmış faz)', 904, 640, { size: 9.8, family: 'mono', color: 'rgba(204,220,242,0.55)', align: 'center' });
    // okuma
    const dphi = mod(t * 0.5, 1) * TAU; // 0..2π
    const dr = (5.55 / (4 * Math.PI)) * dphi; // cm
    D.text(ctx, `Δφ = ${dphi.toFixed(2)} rad`, 1004, 494, { size: 13, family: 'mono', weight: 600, color: '#f5f8fd' });
    D.text(ctx, `Δr = λΔφ/4π = ${dr.toFixed(2)} cm`, 1004, 524, { size: 13, family: 'mono', weight: 600, color: PAL.green });
    D.text(ctx, 'bir saç (2π) = λ/2 = 2,77 cm', 1004, 554, { size: 11.5, family: 'mono', color: PAL.amber });
    D.text(ctx, 'menzil yönünde yer değiştirme;', 1004, 584, { size: 10.8, family: 'mono', color: 'rgba(204,220,242,0.55)' });
    D.text(ctx, 'deprem, heyelan, çökme izleme', 1004, 604, { size: 10.8, family: 'mono', color: 'rgba(204,220,242,0.55)' });
    D.paragraph(ctx, 'Benek: her çözünürlük hücresindeki çok sayıda saçıcının rastgele faz toplamı (çarpımsal, üstel yoğunluk). Çoklu bakış L örneği ortalar: σ/μ = 1/√L olur, ENL = L. Lee filtresi homojen bölgede ortalamaya, kenarda piksele ağırlık verir.', 1284, 480, 240, { size: 11.2, weight: 500, color: PAL.muted, lh: 1.42, maxLines: 6 });
  }
  footerNote(ctx, E, 'Benek istatistikleri 96×96 sentetik çoklu bakışlı yoğunluk görüntüsünde ölçüldü; InSAR faz–yer değiştirme bağıntısı C-bandı için hesaplanır.');
}

export function renderCh10(E) {
  E.backdrop();
  if (E.sc === 0) s1(E);
  else if (E.sc === 1) s2(E);
  else if (E.sc === 2) s3(E);
  else if (E.sc === 3) s4(E);
  else s5(E);
}

