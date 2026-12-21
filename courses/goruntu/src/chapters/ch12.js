// Bölüm 12 — Uygulama: Tıptan Uyduya (4 sahne)
import * as D from '../engine/draw.js';
import { PAL, T, box, drawCv, thumb, footerNote, badge, I } from './helpers.js';

const { TAU, clamp, lerp, withAlpha, mod } = D;
const c12 = new Map();
function cvFromRgba(rgba, w, h) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  cv.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(rgba), w, h), 0, 0);
  return cv;
}

// ===========================================================================
// Sahne 1 — Tıbbi Görüntüleme
// ===========================================================================
function s1(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Tıbbi Görüntüleme', 'Röntgenden MRI’a: farklı fizik, aynı ihtiyaç — gürültüyü azaltmak, yapıyı keskinleştirmek ve ölçmek.');
  // Sol: BT sinogram → kesit
  box(ctx, 70, 168, 590, 504, 'BİLGİSAYARLI TOMOGRAFİ: SİNOGRAM → KESİT', { accent: a, sub: 'ters Radon dönüşümü · filtreli geri izdüşüm' });
  {
    const cx = 360, cy = 344, R = 112;
    // dönen kaynak-dedektör
    const th = t * 0.6;
    const sx = cx + Math.cos(th) * (R + 84), sy = cy + Math.sin(th) * (R + 84);
    const dx = cx - Math.cos(th) * (R + 84), dy = cy - Math.sin(th) * (R + 84);
    // kesit nesnesi (baş benzeri elips)
    ctx.save();
    ctx.beginPath(); ctx.ellipse(cx, cy, R * 0.82, R, 0, 0, TAU);
    ctx.fillStyle = 'rgba(124,196,255,0.13)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.55); ctx.lineWidth = 1.6; ctx.stroke();
    // iç yapılar
    ctx.beginPath(); ctx.ellipse(cx - 24, cy - 8, 32, 42, 0, 0, TAU); ctx.fillStyle = 'rgba(244,114,182,0.16)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.45); ctx.lineWidth = 1.2; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(cx + 30, cy + 18, 28, 36, 0, 0, TAU); ctx.strokeStyle = withAlpha(a, 0.45); ctx.lineWidth = 1.2; ctx.stroke();
    D.circle(ctx, cx + 2, cy + 4, 11, { fill: 'rgba(255,255,255,0.28)', stroke: 'rgba(255,255,255,0.6)', lw: 1.2 });
    ctx.restore();
    // kaynak ve dedektör
    D.line(ctx, sx, sy, dx, dy, { color: withAlpha(PAL.amber, 0.32), lw: 1.2, dash: [4, 5] });
    for (let k = 0; k < 5; k++) D.line(ctx, sx, sy, cx + Math.cos(th) * (R + 84) * (1 - k * 0.1), cy + Math.sin(th) * (R + 84) * (1 - k * 0.1), { color: withAlpha(PAL.amber, 0.08), lw: 1 });
    D.glowDot(ctx, sx, sy, 5, PAL.amber, 12, 1);
    D.roundRect(ctx, dx - 8, dy - 30, 16, 60, 4); ctx.fillStyle = withAlpha(b, 0.35); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.8); ctx.lineWidth = 1.2; ctx.stroke();
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(th + Math.PI / 2); ctx.restore();
    D.text(ctx, 'X-ışını tüpü', sx + 14, sy - 10, { size: 10, family: 'mono', color: PAL.amber });
    D.text(ctx, 'dedektör dizisi', dx - 14, dy + 36, { size: 10, family: 'mono', color: b, align: 'right' });
    D.text(ctx, 'dönen gantry: 0–180° projeksiyonlar', 96, 214, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.58)' });
    // sinogram şeridi (üstte)
    const sy0 = 268, sw = 200, sh = 60;
    D.roundRect(ctx, 592, 250, sw, sh, 8); ctx.fillStyle = 'rgba(5,9,18,0.88)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 1; ctx.stroke();
    for (let i = 0; i < 40; i++) for (let j = 0; j < 10; j++) {
      const ph = i * 0.28 - t * 1.2;
      const v = Math.exp(-Math.pow((j - 5 - Math.sin(ph) * 2.4) / 1.8, 2)) * 0.7 + Math.exp(-Math.pow((j - 5 - Math.sin(ph + 1.8) * 1.4) / 1.2, 2)) * 0.3;
      ctx.fillStyle = withAlpha(i % 2 ? a : b, 0.08 + 0.72 * v);
      ctx.fillRect(596 + i * 4.8, 254 + j * 5.2, 4.2, 4.6);
    }
    D.text(ctx, 'sinogram (θ, ρ)', 592, 330, { size: 10, family: 'mono', weight: 600, color: b });
    // formül
    D.text(ctx, 'p(ρ,θ) = ∫ f(x,y) ds  →  f(x,y) = BP{filtre*p}', 96, 644, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.58)' });
  }
  // Orta: Hounsfield ölçeği
  box(ctx, 680, 168, 400, 504, 'HOUNSFIELD ÖLÇEĞİ (HU)', { accent: PAL.amber, sub: 'HU = 1000·(µ − µ_su)/µ_su' });
  {
    const bx = 736, by = 224, bh = 330, bw = 34;
    for (let i = 0; i < 60; i++) {
      const v = i / 59;
      const r = Math.round(lerp(10, 240, v)), g = Math.round(lerp(16, 232, v)), bl = Math.round(lerp(30, 225, v));
      ctx.fillStyle = `rgb(${r},${g},${bl})`;
      ctx.fillRect(bx, by + bh - (i + 1) * (bh / 60), bw, bh / 60 + 1);
    }
    D.roundRect(ctx, bx, by, bw, bh, 6); ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 1.2; ctx.stroke();
    const tissues = [
      { l: 'Hava', hu: -1000, mu: 0.0, y: 0.02 },
      { l: 'Yağ', hu: -80, mu: 0.184, y: 0.30 },
      { l: 'Su', hu: 0, mu: 0.200, y: 0.35 },
      { l: 'Kas', hu: 45, mu: 0.209, y: 0.40 },
      { l: 'Kemik', hu: 1000, mu: 0.400, y: 0.72 },
      { l: 'Metal', hu: 2000, mu: 0.600, y: 0.9 },
    ];
    const active = Math.floor(mod(t * 0.5, tissues.length));
    tissues.forEach((tk, i) => {
      const yy = by + bh - tk.y * bh;
      const on = i === active;
      D.line(ctx, bx + bw, yy, bx + bw + 18, yy, { color: on ? PAL.amber : 'rgba(255,255,255,0.35)', lw: on ? 2.2 : 1.2 });
      D.text(ctx, `${tk.l}  ${tk.hu > 0 ? '+' : ''}${tk.hu} HU`, bx + bw + 26, yy + 4, { size: on ? 12.5 : 11, family: 'mono', weight: on ? 600 : 500, color: on ? PAL.amber : 'rgba(214,228,246,0.68)' });
      if (on) {
        D.circle(ctx, bx + bw + 8, yy, 4 + 2 * Math.sin(t * 4), { stroke: PAL.amber, lw: 1.8 });
        const hu = 1000 * (tk.mu - 0.200) / 0.200;
        D.text(ctx, `µ=${tk.mu.toFixed(3)} cm⁻¹ → ${hu.toFixed(0)} HU`, 716, 584, { size: 10.5, family: 'mono', weight: 600, color: PAL.amber });
      }
    });
    D.text(ctx, 'su = 0 · hava = −1000', 712, 608, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.55)' });
    D.paragraph(ctx, 'Pencere genişliği/seviyesi bu ölçeğin bir dilimini 8 bit ekrana sığdırır: beyin penceresi (W80/L40), kemik penceresi (W2000/L400).', 712, 630, 352, { size: 10.8, weight: 500, color: PAL.muted, lh: 1.4, maxLines: 2 });
  }
  // Sağ: gerçek tıbbi fotoğraflar
  box(ctx, 1100, 168, 440, 504, 'GERÇEK GÖRÜNTÜLEME FOTOĞRAFLARI', { accent: b, sub: 'MRI ve ultrason · Wikimedia Commons' });
  D.photoCard(ctx, 'img/history/mri.webp', 1126, 214, 388, 170, { r: 12, accent: b, t, badge: 'MRI', credit: 'Jan Ainali · CC BY 3.0', alignY: 0.45, tint: 0.08 });
  D.photoCard(ctx, 'img/history/ultrasound.webp', 1126, 398, 388, 150, { r: 12, accent: a, t: t + 1, badge: 'ULTRASON', credit: 'J. Caballero / US Navy · Public domain', alignY: 0.4, tint: 0.08 });
  D.paragraph(ctx, 'MRI’da ham veri k-uzayındadır; 2B ters Fourier ile görüntüye dönüşür. Ultrason ise ses yankılarının gecikme-genliğini gerçek zamanlı görüntüler. İkisinde de gürültü azaltma, süper çözünürlük ve bölütleme zincirin parçasıdır.', 1126, 578, 388, { size: 11.6, weight: 500, color: PAL.muted, lh: 1.44, maxLines: 4 });
  footerNote(ctx, E, 'BT geometrisi ve Hounsfield ölçeği gerçek µ değerleriyle hesaplanır; MRI ve ultrason fotoğrafları lisanslı gerçek arşiv görselleridir.');
}

// ===========================================================================
// Sahne 2 — Uydu ve Yer Gözlemi
// ===========================================================================
function s2(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Uydu ve Yer Gözlemi', 'Landsat 1972’den beri Dünya’yı ölçüyor; iki tarihli görüntünün farkı değişimi, spektral indeksler ise örtüyü gösterir.');
  // Sol: gerçek Landsat görseli
  box(ctx, 70, 168, 530, 504, 'LANDSAT: LENA NEHRİ DELTASI (GERÇEK)', { accent: b, sub: 'Landsat mozaiği · 2000 · kamu malı' });
  const land = thumb('img/history/landsat-lena.webp', 128);
  if (land) {
    drawCv(ctx, land.canvas, 134, 214, 400, 400, { r: 14, fit: 'cover', smooth: true });
    D.tag(ctx, 150, 232, 'GERÇEK UYDU GÖRÜNTÜSÜ', { color: '#081018', bg: '#fff', size: 9.5, weight: 700, padX: 6, padY: 3, r: 5 });
    // tarama çizgisi
    const sy = 220 + mod(t * 0.16, 1) * 390;
    D.line(ctx, 140, sy, 528, sy, { color: withAlpha(PAL.amber, 0.5), lw: 1.4, dash: [6, 5] });
    D.glowDot(ctx, 534, 214 + mod(t * 0.16, 1) * 400, 3.4, PAL.amber, 9, 1);
    D.text(ctx, 'Foto/veri: NASA Landsat · Public domain, Wikimedia Commons', 134, 640, { size: 9.5, family: 'mono', color: 'rgba(204,220,242,0.45)' });
    D.paragraph(ctx, 'Çok spektral bantlar birleştirilerek renkli görüntü üretilir; yeşil tonlar bitki örtüsünü, mavi–koyu tonlar suyu, açık tonlar kıyı ve sedimenti gösterir.', 134, 658, 430, { size: 10.8, weight: 500, color: PAL.muted, lh: 1.38, maxLines: 2 });
  }
  // Orta: değişim tespiti (temsili)
  box(ctx, 620, 168, 460, 504, 'DEĞİŞİM TESPİTİ (TEMSİLİ)', { accent: a, sub: 'iki tarih + fark haritası' });
  const chg = c12.get('uydudegisim') || (() => {
    const src = thumb('img/history/landsat-lena.webp', 96);
    if (!src) return null;
    const w = 96, h = 96;
    const t1 = src.rgba;
    const t2 = new Uint8ClampedArray(t1);
    const mask = new Uint8Array(w * h);
    // sentetik değişim: sağ alt bölgede yeni yapılaşma (parlak dikdörtgenler) + kıyıda su genişlemesi
    const paint = (x0, y0, x1, y1, col) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const i = (y * w + x) * 4; t2[i] = col[0]; t2[i + 1] = col[1]; t2[i + 2] = col[2]; mask[y * w + x] = 1; } };
    paint(58, 56, 76, 68, [224, 214, 204]); paint(64, 66, 80, 78, [208, 198, 190]); paint(70, 50, 84, 58, [232, 224, 214]);
    const diff = new Uint8ClampedArray(w * h * 4);
    for (let i = 0; i < w * h; i++) {
      const d = (Math.abs(t2[i * 4] - t1[i * 4]) + Math.abs(t2[i * 4 + 1] - t1[i * 4 + 1]) + Math.abs(t2[i * 4 + 2] - t1[i * 4 + 2])) / 3;
      const v = clamp((d - 8) / 60, 0, 1);
      diff[i * 4] = Math.round(12 + 243 * v); diff[i * 4 + 1] = Math.round(18 + 100 * v); diff[i * 4 + 2] = Math.round(30 + 150 * (1 - v));
      diff[i * 4 + 3] = 255;
    }
    const res = { cv1: src.canvas, cv2: cvFromRgba(t2, w, h), cvD: cvFromRgba(diff, w, h), mask, changedPct: (mask.reduce((s, v) => s + v, 0) / (w * h)) * 100 };
    c12.set('uydudegisim', res);
    return res;
  })();
  if (chg) {
    const imgs = [{ cv: chg.cv1, t: 'TARİH 1 (2000)' }, { cv: chg.cv2, t: 'TARİH 2 (temsili)' }, { cv: chg.cvD, t: 'FARK HARİTASI' }];
    imgs.forEach((im, i) => {
      const x = 644 + (i % 2) * 210, y = 214 + Math.floor(i / 2) * 212;
      drawCv(ctx, im.cv, x, y, 194, 186, { r: 10, smooth: true });
      D.text(ctx, im.t, x, y + 206, { size: 10, family: 'mono', weight: 600, color: i === 2 ? a : 'rgba(214,228,246,0.7)' });
    });
    // değişim yüzdesi + açıklama
    D.roundRect(ctx, 854, 420, 194, 122, 10); ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill();
    D.text(ctx, `değişen piksel`, 870, 448, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.55)' });
    D.text(ctx, `%${chg.changedPct.toFixed(1)}`, 870, 490, { size: 30, family: 'display', weight: 600, color: a });
    D.text(ctx, 'eşik + maskeleme', 870, 518, { size: 10, family: 'mono', color: PAL.amber });
    D.paragraph(ctx, 'Gerçek görüntüye sentetik yapı değişimi eklendi (temsili). Gerçekte iki tarih önce geometrik/radyometrik normalize edilir, bulut maskesi uygulanır, sonra fark veya öğrenilmiş model kullanılır.', 644, 640, 414, { size: 11.4, weight: 500, color: PAL.muted, lh: 1.4, maxLines: 3 });
  }
  // Sağ: yörünge ve tekrar
  box(ctx, 1110, 168, 430, 504, 'YÖRÜNGE VE YENİDEN ZİYARET', { accent: PAL.amber, sub: 'aynı yer, farklı zaman' });
  {
    // yay üzerinde uydu
    const cx = 1325, cy = 560, R = 210;
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI * 1.08, Math.PI * 1.92); ctx.strokeStyle = 'rgba(124,196,255,0.35)'; ctx.lineWidth = 1.6; ctx.setLineDash([5, 5]); ctx.stroke(); ctx.restore();
    // dünya yayı
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy + 60, R - 30, Math.PI * 1.2, Math.PI * 1.8); ctx.strokeStyle = withAlpha(b, 0.5); ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
    // üst yay parametresi
    const th = Math.PI + 0.25 + mod(t * 0.08, 1) * (Math.PI - 0.5);
    const px = cx + Math.cos(th) * R, py = cy + Math.sin(th) * R;
    D.line(ctx, px, py, 1325, 478, { color: withAlpha(PAL.amber, 0.4), lw: 1.2, dash: [3, 4] });
    D.glowDot(ctx, px, py, 5.5, PAL.amber, 14, 1);
    D.roundRect(ctx, px - 12, py - 8, 24, 16, 4); ctx.fillStyle = 'rgba(10,16,30,0.95)'; ctx.fill(); ctx.strokeStyle = PAL.amber; ctx.lineWidth = 1.4; ctx.stroke();
    D.circle(ctx, 1325, 478, 7 + 3 * Math.sin(t * 2.4), { stroke: withAlpha(PAL.amber, 0.7), lw: 1.4 });
    D.text(ctx, 'hedef bölge', 1325, 502, { size: 9.8, family: 'mono', color: 'rgba(204,220,242,0.55)', align: 'center' });
    // tekrar barları
    const rows = [
      ['Landsat 8/9', '16 gün', 1],
      ['Sentinel-2 (2 uydu)', '5 gün', 0.32],
      ['Sentinel-1 SAR (2 uydu)', '6 gün', 0.38],
      ['GEO sabit yörünge', 'sürekli', 0.05],
    ];
    rows.forEach(([l, v, p], i) => {
      const y = 540 + i * 30;
      D.text(ctx, l, 1140, y, { size: 10.5, family: 'mono', weight: 600, color: '#eaf1fb' });
      D.roundRect(ctx, 1362, y - 9, 126 * p + 12, 10, 5); ctx.fillStyle = withAlpha(i === 2 ? a : b, 0.75); ctx.fill();
      D.text(ctx, v, 1516, y, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.6)', align: 'right' });
    });
    D.paragraph(ctx, 'Optik uydular buluttan etkilenir; SAR her havada görüntü alır. İkisini birleştirmek (füzyon) hem yansıtma hem yapı bilgisi verir.', 1140, 652, 370, { size: 10.8, weight: 500, color: PAL.muted, lh: 1.38, maxLines: 2 });
  }
  footerNote(ctx, E, 'Lena Deltası gerçek Landsat görselidir (kamu malı); değişim haritası bu gerçek görüntüye sentetik değişim eklenerek hesaplanmıştır (temsili).');
}

// ===========================================================================
// Sahne 3 — Endüstriyel Görü ve Kalite Kontrol
// ===========================================================================
function s3(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Endüstriyel Görü ve Kalite Kontrol', 'Satır tarayıcı kamera hareketli şeridi saniyede on binlerce satır okur; kusur, arıza olmadan yakalanır.');
  const stripData = c12.get('strip') || (() => {
    const W = 512, H = 104;
    const g = new Float32Array(W * H);
    const rnd = I.mulberry32(77);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      g[y * W + x] = 148 + 18 * Math.sin(x * 0.03 + y * 0.02) + 8 * Math.sin(y * 0.14) + (rnd() - 0.5) * 16;
    }
    // kusurlar: çizikler ve lekeler
    const defects = [];
    const scratch = (x0, y0, x1, y1, wdt, dark = 58) => {
      const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5);
      let minx = 999, maxx = 0, miny = 999, maxy = 0;
      for (let k = 0; k <= n; k++) {
        const x = lerp(x0, x1, k / n), y = lerp(y0, y1, k / n);
        for (let dy = -wdt; dy <= wdt; dy++) for (let dx = -wdt; dx <= wdt; dx++) {
          const xx = Math.round(x + dx), yy = Math.round(y + dy);
          if (xx >= 0 && yy >= 0 && xx < W && yy < H && dx * dx + dy * dy <= wdt * wdt) {
            g[yy * W + xx] = Math.min(g[yy * W + xx], dark + (rnd() - 0.5) * 14);
            minx = Math.min(minx, xx); maxx = Math.max(maxx, xx); miny = Math.min(miny, yy); maxy = Math.max(maxy, yy);
          }
        }
      }
      defects.push({ x0: minx, y0: miny, x1: maxx, y1: maxy, kind: 'çizik' });
    };
    scratch(84, 34, 148, 42, 1.2);
    scratch(238, 58, 246, 88, 1.2);
    scratch(392, 28, 452, 46, 1.4);
    // leke
    for (let y = 60; y < 74; y++) for (let x = 176; x < 190; x++) if ((x - 183) ** 2 + (y - 67) ** 2 < 36) { g[y * W + x] = 64; defects.push({ x0: 176, y0: 60, x1: 190, y1: 74, kind: 'leke' }); }
    // arka plan aydınlatma gradyanı
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) g[y * W + x] += 14 * Math.sin(x * 0.012);
    // hızlı gri görüntü
    const rgba = new Uint8ClampedArray(W * H * 4);
    for (let i = 0; i < W * H; i++) { const v = I.clamp255(Math.round(g[i])); rgba[i * 4] = v; rgba[i * 4 + 1] = v; rgba[i * 4 + 2] = v; rgba[i * 4 + 3] = 255; }
    // kutuları tekilleştir
    const boxes = [];
    defects.forEach((d) => { if (!boxes.some((e) => Math.abs(e.x0 - d.x0) < 8 && Math.abs(e.y0 - d.y0) < 8 && e.kind === d.kind)) boxes.push(d); });
    const res = { cv: cvFromRgba(rgba, W, H), W, H, boxes, count: boxes.length };
    c12.set('strip', res);
    return res;
  })();
  box(ctx, 70, 168, 1040, 504, 'SATIR TARAYICI KAMERA: HAREKETLİ ŞERİT ÜZERİNDE KUSUR TESPİTİ', { accent: a, sub: '512×104 şerit örneği · gerçek zamanlı tarama simülasyonu' });
  {
    const sx = 104, sy = 270, sw = 972, sh = 198;
    // kamera
    const scanX = sx + mod(t * 0.16, 1) * sw;
    D.roundRect(ctx, scanX - 34, 214, 68, 34, 7); ctx.fillStyle = 'rgba(10,16,28,0.95)'; ctx.fill();
    ctx.strokeStyle = withAlpha(a, 0.8); ctx.lineWidth = 1.6; ctx.stroke();
    D.circle(ctx, scanX, 238, 7, { fill: 'rgba(5,9,16,0.9)', stroke: a, lw: 1.6 });
    D.line(ctx, scanX, 248, scanX, sy, { color: withAlpha(PAL.red, 0.55), lw: 1.2, dash: [3, 3] });
    D.tag(ctx, scanX + 40, 232, 'satır tarayıcı · 60 kHz', { color: '#081018', bg: a, size: 9.3, weight: 700, padX: 5, padY: 3, r: 5 });
    // şerit arka planı
    D.roundRect(ctx, sx, sy, sw, sh, 10); ctx.fillStyle = 'rgba(6,10,18,0.92)'; ctx.fill();
    ctx.save(); D.roundRect(ctx, sx, sy, sw, sh, 10); ctx.clip();
    ctx.imageSmoothingEnabled = true; ctx.drawImage(stripData.cv, sx, sy, sw, sh);
    // taranan kısım vurgusu
    ctx.fillStyle = 'rgba(5,9,18,0.5)'; ctx.fillRect(scanX, sy, sx + sw - scanX, sh);
    D.line(ctx, scanX, sy, scanX, sy + sh, { color: withAlpha(PAL.red, 0.85), lw: 2.4 });
    // tespit edilen kusur kutuları (taranan bölümde)
    const scx = sw / stripData.W, scy = sh / stripData.H;
    stripData.boxes.forEach((d, i) => {
      const cx = sx + ((d.x0 + d.x1) / 2) * scx;
      if (cx > scanX) return;
      const x = sx + d.x0 * scx - 4, y = sy + d.y0 * scy - 4, w = (d.x1 - d.x0) * scx + 8, h = (d.y1 - d.y0) * scy + 8;
      D.roundRect(ctx, x, y, w, h, 4); ctx.strokeStyle = PAL.red; ctx.lineWidth = 2; ctx.shadowColor = PAL.red; ctx.shadowBlur = 8; ctx.stroke(); ctx.shadowBlur = 0;
      D.tag(ctx, x, y - 12, `${d.kind} #${i + 1}`, { color: '#fff', bg: withAlpha(PAL.red, 0.92), size: 9, weight: 700, padX: 4, padY: 2.4, r: 4 });
    });
    ctx.restore();
    D.roundRect(ctx, sx, sy, sw, sh, 10); ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1.2; ctx.stroke();
    // alt bilgi
    D.text(ctx, `taranan: ${Math.round(((scanX - sx) / sw) * 100)}% · bulunan kusur: ${stripData.boxes.filter((d) => sx + ((d.x0 + d.x1) / 2) * scx <= scanX).length} / ${stripData.count}`, 104, 492, { size: 12, family: 'mono', weight: 600, color: PAL.amber });
    D.paragraph(ctx, 'Yüksek geçiren / arka plan çıkarma → eşikleme → bağlı bileşen → alan & uzunluk filtresi. Gerçek hatta satırlar enkoderle senkronize okunur; piksel boyutu eşitlenmezse kusur geometrisi bozulur.', 104, 520, 950, { size: 11.8, weight: 500, color: PAL.muted, lh: 1.42, maxLines: 2 });
    // 3 metrik kartı
    const cards = [
      { l: 'PIKSEL BOYUTU', v: '19,5 × 20 µm', d: '80 mm / 4096 px · 1,2 m/s @ 60 kHz', c: b },
      { l: 'VERİ HIZI', v: '245,8 MB/s', d: '60.000 satır/s × 4096 bayt (8 bit gri)', c: a },
      { l: 'ALT PIKSEL', v: '≈ 2 µm', d: '0,1 px enterpolasyon · lens kalibreli', c: PAL.amber },
    ];
    cards.forEach((c, i) => {
      const x = 104 + i * 328;
      D.roundRect(ctx, x, 576, 312, 76, 10); ctx.fillStyle = withAlpha(c.c, 0.07); ctx.fill();
      ctx.strokeStyle = withAlpha(c.c, 0.28); ctx.lineWidth = 1; ctx.stroke();
      D.text(ctx, c.l, x + 14, 598, { size: 9.6, family: 'mono', weight: 600, color: c.c, ls: 1.1 });
      D.text(ctx, c.v, x + 14, 622, { size: 17, family: 'mono', weight: 600, color: '#f5f8fd' });
      D.text(ctx, c.d, x + 14, 642, { size: 9.2, family: 'mono', color: 'rgba(204,220,242,0.55)' });
    });
  }
  // Sağ: gerçek CMOS fotoğrafı + notlar
  box(ctx, 1130, 168, 410, 504, 'SENSÖR VE ÖLÇÜM ZİNCİRİ', { accent: b, sub: 'endüstriyel görüntüleme' });
  D.photoCard(ctx, 'img/history/cmos.webp', 1156, 214, 358, 188, { r: 12, accent: b, t, badge: 'CMOS', credit: 'Wikimedia Commons · CC BY-SA 4.0', alignY: 0.45, tint: 0.08 });
  D.paragraph(ctx, 'Satır kameralarında CMOS sensörün satır hızı ve pozlama süresi ışık miktarıyla dengelenir. Kısa pozlama hareketi dondurur ama gürültüyü artırır; uzun pozlama parlaklık sağlar ama bulanıklık yaratır.', 1156, 420, 358, { size: 11.6, weight: 500, color: PAL.muted, lh: 1.44, maxLines: 4 });
  D.line(ctx, 1156, 494, 1514, 494, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  const chain = ['Aydınlatma (LED çubuk)', 'Optik + filtre', 'CMOS satır sensörü', 'FPGA akış işleme', 'Kusur kararı / PLC'];
  chain.forEach((c, i) => {
    const y = 518 + i * 28;
    D.circle(ctx, 1168, y - 4, 4, { fill: i === 3 ? PAL.amber : i === 4 ? a : b });
    D.text(ctx, c, 1182, y, { size: 10.8, family: 'mono', color: 'rgba(222,234,248,0.78)' });
    if (i < 4) D.line(ctx, 1168, y, 1168, y + 28, { color: 'rgba(255,255,255,0.14)', lw: 1 });
    const s = mod(t * 0.45 + i * 0.2, 1);
    D.glowDot(ctx, 1156 + s * 358, y - 4, 2.2, i === 4 ? a : b, 7, Math.sin(s * Math.PI) * 0.8);
  });
  footerNote(ctx, E, 'Kusur tespiti 512×104 sentetik metal şerit üzerinde eşik + bileşen analiziyle yapılır; satır hızı ve veri hızı gerçek formüllerle hesaplanır.');
}

// ===========================================================================
// Sahne 4 — Gelecek: Temel Modeller ve Sorumlu Yapay Zekâ
// ===========================================================================
function s4(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Gelecek: Temel Modeller ve Sorumlu Yapay Zekâ', 'Yolculuk boyunca öğrendiğiniz her araç, bugünün temel modellerini anlamak ve sorgulamak için sağlam bir zemin.');
  // Sol: 13 bölüm halkası
  box(ctx, 70, 168, 760, 504, '13 BÖLÜMÜN HARİTASI', { accent: a, sub: 'pikselden SAR’a — tek zincir' });
  {
    const cx = 450, cy = 432, R = 175;
    const names = ['Görüntü', 'Piksel', 'Histogram', 'Konvolüsyon', 'Fourier', 'Restorasyon', 'Morfoloji', 'Kenar', 'Segmentasyon', 'Renk', 'SAR', 'Derin Öğr.', 'Uygulama'];
    const act = Math.floor(mod(t * 0.5, 13));
    // merkez prizma
    ctx.save(); ctx.translate(cx, cy);
    ctx.rotate(0.785 + Math.sin(t * 0.4) * 0.1);
    D.roundRect(ctx, -38, -38, 76, 76, 14); ctx.fillStyle = withAlpha(a, 0.16); ctx.fill();
    ctx.strokeStyle = a; ctx.lineWidth = 2.4; ctx.shadowColor = a; ctx.shadowBlur = 20; ctx.stroke(); ctx.shadowBlur = 0;
    ctx.restore();
    D.circle(ctx, cx, cy, 12 + 3 * Math.sin(t * 2), { fill: '#fff' });
    D.glowDot(ctx, cx, cy, 6, a, 18, 0.9);
    names.forEach((nm, i) => {
      const ang = -Math.PI / 2 + (i / 13) * TAU;
      const x = cx + Math.cos(ang) * R, y = cy + Math.sin(ang) * R * 0.86;
      const on = i === act;
      const col = i % 2 ? b : a;
      D.line(ctx, cx, cy, x, y, { color: withAlpha(on ? PAL.amber : col, on ? 0.7 : 0.14), lw: on ? 2 : 1 });
      D.circle(ctx, x, y, on ? 15 : 11, { fill: on ? withAlpha(PAL.amber, 0.25) : 'rgba(9,15,27,0.9)', stroke: withAlpha(on ? PAL.amber : col, on ? 0.95 : 0.45), lw: on ? 2.2 : 1.3 });
      D.text(ctx, String(i).padStart(2, '0'), x, y + 4, { size: 10.5, family: 'mono', weight: 700, color: on ? '#fff' : col, align: 'center' });
      const lx = cx + Math.cos(ang) * (R + 42), ly = cy + Math.sin(ang) * (R + 42) * 0.86;
      D.text(ctx, nm, lx, ly + 4, { size: on ? 12 : 10.4, family: 'mono', weight: on ? 700 : 500, color: on ? PAL.amber : 'rgba(214,228,246,0.68)', align: Math.cos(ang) > 0.2 ? 'left' : Math.cos(ang) < -0.2 ? 'right' : 'center' });
      if (on) {
        const s = mod(t * 0.6, 1);
        D.glowDot(ctx, lerp(cx, x, s), lerp(cy, y, s), 3.4, PAL.amber, 10, Math.sin(s * Math.PI));
      }
    });
    D.text(ctx, 'piksel → anlam → karar', cx, 656, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.62)', align: 'center' });
  }
  // Orta: temel modeller
  box(ctx, 850, 168, 680, 236, 'TEMEL MODELLER: TEK ÇATI, ÇOK GÖREV', { accent: b, sub: 'büyük ölçekli ön eğitim + istem / aktarım' });
  const pillars = [
    { t: 'ÇOK KİPLİ', s: 'görüntü + metin + sensör', d: 'CLIP, GPT-4V, LLaVA', c: b },
    { t: 'GENEL BÖLÜTLEME', s: 'nokta/kutu/metin istemi', d: 'SAM, SAM 2', c: a },
    { t: 'ÜRETİCİ / RESTORASYON', s: 'gürültüden temizleme', d: 'difüzyon, flow matching', c: PAL.violet },
    { t: 'FİZİK-BİLİNÇLİ', s: 'SAR, tıbbi, radyometri', d: 'DRS, operatör öğrenme', c: PAL.amber },
  ];
  pillars.forEach((p, i) => {
    const x = 876 + (i % 2) * 320, y = 216 + Math.floor(i / 2) * 86;
    D.roundRect(ctx, x, y, 308, 76, 12); ctx.fillStyle = withAlpha(p.c, 0.07); ctx.fill();
    ctx.strokeStyle = withAlpha(p.c, 0.28); ctx.lineWidth = 1; ctx.stroke();
    D.text(ctx, p.t, x + 14, y + 24, { size: 11.5, family: 'mono', weight: 600, color: p.c });
    D.text(ctx, p.s, x + 14, y + 46, { size: 11, family: 'body', color: 'rgba(222,234,248,0.78)' });
    D.text(ctx, p.d, x + 14, y + 64, { size: 9.8, family: 'mono', color: 'rgba(204,220,242,0.5)' });
    const s = mod(t * 0.4 + i * 0.25, 1);
    D.glowDot(ctx, x + 14 + s * 280, y + 8, 2.2, p.c, 7, Math.sin(s * Math.PI));
  });
  // Sağ alt: sorumlu mühendislik
  box(ctx, 850, 420, 680, 252, 'SORUMLU MÜHENDİSLİK: 5 SORU', { accent: PAL.amber, sub: 'model ne kadar emin ve kimin için doğru?' });
  const qs = [
    ['Veri', 'Hangi dağılımdan, kimin verisi? Dış test var mı?'],
    ['Belirsizlik', 'Model emin olmadığını söylüyor mu? Kalibre mi?'],
    ['Açıklanabilirlik', 'Hangi pikseller kararı tetikledi? (Grad-CAM, dikkat)'],
    ['Önyargı & adalet', 'Alt gruplarda performans eşit mi?'],
    ['İzlenebilirlik', 'Sürüm, ağırlık, eşik, test kaydı tutuluyor mu?'],
  ];
  qs.forEach(([l, d], i) => {
    const y = 466 + i * 36;
    D.circle(ctx, 878, y - 4, 10, { fill: withAlpha(PAL.amber, 0.18), stroke: PAL.amber, lw: 1.2 });
    D.text(ctx, String(i + 1), 878, y, { size: 10.5, family: 'mono', weight: 700, color: PAL.amber, align: 'center' });
    D.text(ctx, l, 898, y, { size: 12, family: 'mono', weight: 600, color: '#f5f8fd' });
    D.text(ctx, d, 1040, y, { size: 10.8, family: 'body', color: 'rgba(214,228,246,0.7)', maxWidth: 470 });
  });
  // Kapanış şeridi (halka etiketleriyle çakışmayan tam genişlikte alt bant)
  D.panel(ctx, 70, 684, 1470, 86, { fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.1)', r: 16 });
  D.text(ctx, '“Piksel sayıdır; anlamı işleyen matematiktir.”', 96, 718, { size: 15, family: 'display', weight: 600, color: '#f5f8fd' });
  D.paragraph(ctx, 'Bu derste öğrendiğiniz histogram, konvolüsyon, Fourier, restorasyon, morfoloji, kenar, segmentasyon ve SAR araçları, temel modelleri anlamak ve eleştirmek için hâlâ en sağlam pusulanızdır.', 96, 746, 1400, { size: 12.2, weight: 500, color: PAL.muted, lh: 1.4, maxLines: 2 });
  D.line(ctx, 100, 656, 800, 656, { color: 'rgba(255,255,255,0.12)', lw: 1.4 });
  const p = mod(t * 0.1, 1);
  D.glowDot(ctx, 100 + p * 700, 656, 4, a, 12, 1);
  footerNote(ctx, E, 'Sıfırdan Görüntüye — Pikselden SAR’a · 13 bölüm, 54 sahne, 6 laboratuvar.');
}

export function renderCh12(E) {
  E.backdrop();
  if (E.sc === 0) s1(E);
  else if (E.sc === 1) s2(E);
  else if (E.sc === 2) s3(E);
  else s4(E);
}
