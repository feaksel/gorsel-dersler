// Bölüm 00 — Görüntü Nedir? (3 sahne)
import * as D from '../engine/draw.js';
import { PAL, T, box, drawCv, thumb, procThumb, histDraw, matrixDraw, arrowTag, footerNote, badge, I } from './helpers.js';

const { TAU, clamp, lerp, withAlpha, mod } = D;

// ===========================================================================
// Sahne 1 — Pikselin Doğuşu
// ===========================================================================
function s1(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Pikselin Doğuşu', 'Bir fotoğraf bilgisayar için iki boyutlu bir sayı tablosudur: konum ve şiddet.');
  const earth = thumb('img/samples/earth.webp', 128);
  const small = thumb('img/samples/earth.webp', 16);

  // Sol: sürekli görüntü
  box(ctx, 70, 168, 470, 486, 'SÜREKLİ GÖRÜNTÜ  f(x, y)', { accent: a, sub: 'ışık şiddeti · gerçek fotoğraf' });
  if (earth) {
    drawCv(ctx, earth.canvas, 92, 212, 426, 404, { r: 14, fit: 'cover', label: 'Dünya — Apollo 17 (NASA, kamu malı)' });
    // örnekleme ızgarası
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 1;
    for (let i = 1; i < 12; i++) {
      const gx = 92 + (426 * i) / 12, gy = 212 + (404 * i) / 12;
      ctx.beginPath(); ctx.moveTo(gx, 212); ctx.lineTo(gx, 616); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(92, gy); ctx.lineTo(518, gy); ctx.stroke();
    }
    ctx.restore();
    // taranan örnekleme çizgileri
    const sx = 92 + mod(t * 0.085, 1) * 426;
    const sy = 212 + (0.5 + 0.32 * Math.sin(t * 0.33 + 0.8)) * 404;
    D.line(ctx, sx, 212, sx, 616, { color: b, lw: 1.8, alpha: 0.85 });
    D.line(ctx, 92, sy, 518, sy, { color: b, lw: 1.4, alpha: 0.65, dash: [4, 5] });
    D.glowDot(ctx, sx, sy, 4.2, a, 12, 1);
    D.tag(ctx, 104, 232, 'Δx, Δy örnekleme aralığı', { color: '#07101a', bg: b, size: 10.5, weight: 700, padX: 7, padY: 4, r: 6 });
  }
  arrowTag(ctx, 552, 410, 636, 410, 'örnekle\n+ kuantize', { color: b, lw: 2.4, size: 11, labelDy: -20 });

  // Orta: piksel ızgarası 16×16
  box(ctx, 650, 168, 476, 486, 'PİKSEL IZGARASI  I[m, n]', { accent: a, sub: '16×16 · 8 bit' });
  if (small) {
    const cell = 22.5, gap = 3.2, cols = 16, rows = 16;
    const total = cols * cell + (cols - 1) * gap;
    const gx = 650 + (476 - total) / 2, gy = 222;
    const mc = Math.floor(mod(t * 0.11, 1) * 16), mr = Math.floor((0.5 + 0.42 * Math.sin(t * 0.27)) * 15.99);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = (r * cols + c) * 4;
        const x = gx + c * (cell + gap), y = gy + r * (cell + gap);
        const sel = c === mc && r === mr;
        ctx.save();
        if (sel) { ctx.shadowColor = a; ctx.shadowBlur = 18; }
        D.roundRect(ctx, x, y, cell, cell, 3.6);
        ctx.fillStyle = `rgb(${small.rgba[i]},${small.rgba[i + 1]},${small.rgba[i + 2]})`;
        ctx.fill();
        ctx.restore();
        if (sel) {
          D.roundRect(ctx, x - 2, y - 2, cell + 4, cell + 4, 5);
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.2; ctx.stroke();
        }
      }
    }
    // seçili piksel okuması
    const val = Math.round(small.gray[mr * 16 + mc]);
    const bits = val.toString(2).padStart(8, '0');
    D.text(ctx, `I[${mr}, ${mc}] = ${String(val).padStart(3, ' ')} = ${bits}₂`, 672, 638, { size: 16, family: 'mono', weight: 600, color: '#f5f8fd' });
  }

  // Sağ: seçili piksel bitleri + formül
  box(ctx, 1152, 168, 378, 222, 'SEÇİLİ PİKSEL', { accent: a, sub: '8 bit = 256 basamak' });
  if (small) {
    const mc = Math.floor(mod(t * 0.11, 1) * 16), mr = Math.floor((0.5 + 0.42 * Math.sin(t * 0.27)) * 15.99);
    const val = Math.round(small.gray[mr * 16 + mc]);
    const bits = val.toString(2).padStart(8, '0');
    for (let i = 0; i < 8; i++) {
      const bx = 1176 + i * 42, by = 224;
      const on = bits[i] === '1';
      D.roundRect(ctx, bx, by, 34, 42, 8);
      ctx.fillStyle = on ? withAlpha(a, 0.82) : 'rgba(255,255,255,0.05)'; ctx.fill();
      ctx.strokeStyle = on ? withAlpha('#fff', 0.4) : 'rgba(255,255,255,0.12)'; ctx.lineWidth = 1.2; ctx.stroke();
      D.text(ctx, bits[i], bx + 17, by + 28, { size: 19, family: 'mono', weight: 700, color: on ? '#160812' : 'rgba(206,222,244,0.5)', align: 'center' });
    }
    D.text(ctx, `2⁷  2⁶  2⁵  2⁴  2³  2²  2¹  2⁰`, 1176, 288, { size: 9.8, family: 'mono', color: 'rgba(204,220,242,0.45)' });
    D.text(ctx, `Değer: ${val}  →  parlaklık %${Math.round((val / 255) * 100)}`, 1176, 326, { size: 14, family: 'mono', weight: 600, color: b });
    D.text(ctx, `0 = siyah · 255 = beyaz`, 1176, 356, { size: 11.5, family: 'mono', color: 'rgba(204,220,242,0.55)' });
  }
  box(ctx, 1152, 410, 378, 244, 'İKİ ADIM', { accent: b, sub: 'örnekleme + kuantizasyon' });
  D.text(ctx, 'I[m, n] = Q( f(mΔx, nΔy) )', 1176, 466, { size: 17.5, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.paragraph(ctx, 'Örnekleme: uzayı satır ve sütunlara böler. Kuantizasyon: her örneğin şiddetini sonlu basamağa yuvarlar. Piksel = konum + değer.', 1176, 502, 330, { size: 13, weight: 500, color: PAL.muted, lh: 1.5, maxLines: 4 });
  D.tag(ctx, 1176, 596, 'RGB 24 bit → 16,7 milyon renk', { color: a, bg: withAlpha(a, 0.1), border: withAlpha(a, 0.3), size: 11, upper: false, ls: 0.3 });
  D.tag(ctx, 1176, 630, '12 bit tıbbi → 4096 gri seviye', { color: b, bg: withAlpha(b, 0.1), border: withAlpha(b, 0.3), size: 11, upper: false, ls: 0.3 });

  footerNote(ctx, E, 'Görüntü işleme = bu sayı dizisi üzerinde yapılan işlemler. Gerçek fotoğraf: Dünya (Apollo 17, NASA — kamu malı).');
}

// ===========================================================================
// Sahne 2 — Göz, Işık ve Sensör
// ===========================================================================
function s2(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.header('Göz, Işık ve Sensör', 'İnsan gözü logaritmik ve uyum sağlayan bir algı sistemi; kamera ise fotonları yüke çeviren bir ızgara.');
  const cmos = thumb('img/history/cmos.webp', 96);

  // Sol üst: göz kesiti
  box(ctx, 70, 168, 430, 300, 'İNSAN GÖZÜ', { accent: a, sub: 'çubuk + koni hücreleri' });
  {
    const ex = 250, ey = 330;
    // gelen ışınlar
    for (let i = 0; i < 5; i++) {
      const ph = mod(t * 0.5 + i / 5, 1);
      const y0 = 226 + i * 26;
      D.plot(ctx, (uu) => Math.sin(uu * 26 - t * 6) * 3.5 * Math.sin(uu * Math.PI), { x: 92, y: y0 + 26, w: 112, amp: -1, color: withAlpha(b, 0.35 + 0.35 * Math.sin(ph * TAU)), lw: 1.6, samples: 60 });
      D.line(ctx, 92, y0 + 26, 188, ey, { color: withAlpha(b, 0.14), lw: 1 });
    }
    // göz küresi
    ctx.save();
    D.circle(ctx, ex, ey, 86, { fill: 'rgba(12,20,36,0.9)', stroke: withAlpha(a, 0.55), lw: 2.4 });
    // kornea
    ctx.beginPath(); ctx.arc(ex - 86, ey, 44, -0.9, 0.9); ctx.strokeStyle = withAlpha(b, 0.8); ctx.lineWidth = 3; ctx.stroke();
    // lens
    ctx.beginPath(); ctx.ellipse(ex - 38, ey, 13, 34, 0, 0, TAU); ctx.fillStyle = withAlpha(b, 0.18); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.65); ctx.lineWidth = 2; ctx.stroke();
    // retina
    ctx.beginPath(); ctx.arc(ex, ey, 68, -1.5, 1.5); ctx.strokeStyle = withAlpha(a, 0.75); ctx.lineWidth = 3; ctx.stroke();
    // çubuk/koni noktaları
    for (let i = -10; i <= 10; i++) {
      const ang = (i / 10) * 1.42;
      const on = Math.sin(t * 2.2 + i * 0.7) > -0.3;
      const rx = ex + 68 * Math.cos(ang), ry = ey + 68 * Math.sin(ang);
      D.circle(ctx, rx, ry, 2.7, { fill: on ? (i % 3 === 0 ? b : a) : 'rgba(255,255,255,0.15)' });
    }
    // optik sinir
    ctx.beginPath(); ctx.moveTo(ex + 68, ey + 18); ctx.quadraticCurveTo(ex + 96, ey + 30, ex + 118, ey + 44);
    ctx.strokeStyle = withAlpha(b, 0.55); ctx.lineWidth = 5; ctx.stroke();
    ctx.restore();
    D.text(ctx, 'kornea + lens', 102, 448, { size: 11, family: 'mono', color: withAlpha(b, 0.85) });
    D.text(ctx, 'retina: çubuk (parlaklık) + koni (renk)', 188, 432, { size: 11, family: 'mono', color: withAlpha(a, 0.9) });
    D.text(ctx, 'optik sinir', 368, 392, { size: 10.5, family: 'mono', color: withAlpha(b, 0.65) });
  }

  // Sol alt: gerçek CMOS sensör fotoğrafı
  box(ctx, 70, 484, 430, 184, 'SENSÖR: CMOS', { accent: b, sub: 'fotosel dizisi · gerçek fotoğraf' });
  if (cmos) {
    drawCv(ctx, cmos.canvas, 90, 518, 190, 132, { r: 10, fit: 'cover', label: '' });
    D.paragraph(ctx, 'Fotoseller ışığı elektronik yüke çevirir. Tek hücre renk görmez; üzerindeki filtre rengi seçer.', 294, 540, 190, { size: 11.8, weight: 500, color: PAL.muted, lh: 1.45, maxLines: 5 });
    D.text(ctx, 'Foto: Wikimedia Commons · CC BY-SA 4.0', 294, 650, { size: 8.8, family: 'mono', color: 'rgba(200,216,240,0.42)' });
  }

  // Orta: Bayer mozaiği ve demosaicing
  box(ctx, 524, 168, 470, 500, 'BAYER MOZAİĞİ → TAM RENK', { accent: a, sub: 'RGGB 2×2 · demosaicing' });
  {
    const bayer = [['R', '#ff5d6c'], ['G', '#5ce68a'], ['G', '#5ce68a'], ['B', '#5aa8ff']];
    for (let i = 0; i < 4; i++) {
      const bx = 566 + (i % 2) * 86, by = 220 + Math.floor(i / 2) * 86;
      D.roundRect(ctx, bx, by, 76, 76, 12);
      ctx.fillStyle = withAlpha(bayer[i][1], 0.24); ctx.fill();
      ctx.strokeStyle = withAlpha(bayer[i][1], 0.8); ctx.lineWidth = 1.8; ctx.stroke();
      D.text(ctx, bayer[i][0], bx + 38, by + 50, { size: 30, family: 'display', weight: 600, color: bayer[i][1], align: 'center' });
    }
    D.paragraph(ctx, 'Her 2×2 hücrede 1 kırmızı, 2 yeşil, 1 mavi filtre vardır. Yeşil iki kat örneklenir çünkü göz yeşile en duyarlıdır.', 756, 246, 214, { size: 12.4, weight: 500, color: PAL.muted, lh: 1.5, maxLines: 5 });
    // ham mozaik → tam renk
    const src = thumb('img/samples/earth.webp', 10);
    if (src) {
      const n = 10, cs = 22, gp = 4;
      const x0 = 568, y0 = 420;
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
        const x = x0 + c * (cs + gp), y = y0 + r * (cs + gp);
        const i = (r * n + c) * 4;
        const idx = (r % 2) * 2 + (c % 2);
        const col = bayer[idx][1];
        // ham mozaik: tek kanal kendi filtresiyle parlar
        D.roundRect(ctx, x, y, cs, cs, 4);
        ctx.fillStyle = withAlpha(col, 0.18 + 0.55 * (src.rgba[i] / 255)); ctx.fill();
      }
      // demosaic sonucu (gerçek RGB)
      const x2 = 816;
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
        const x = x2 + c * (cs + gp), y = y0 + r * (cs + gp);
        const i = (r * n + c) * 4;
        D.roundRect(ctx, x, y, cs, cs, 4);
        ctx.fillStyle = `rgb(${src.rgba[i]},${src.rgba[i + 1]},${src.rgba[i + 2]})`; ctx.fill();
      }
      // interpolasyon akış okları
      for (let k = 0; k < 6; k++) {
        const s = mod(t * 0.3 + k / 6, 1);
        const px = lerp(x0 + n * (cs + gp) - 6, x2 - 8, s);
        const py = y0 + 110 + Math.sin(k * 1.7) * 26;
        D.glowDot(ctx, px, py, 3, k % 2 ? a : b, 10, Math.sin(s * Math.PI));
      }
      D.text(ctx, 'HAM MOZAİK (tek kanal)', x0, y0 + n * (cs + gp) + 20, { size: 10.5, family: 'mono', weight: 600, color: b });
      D.text(ctx, 'DEMOSAICING → RGB', x2, y0 + n * (cs + gp) + 20, { size: 10.5, family: 'mono', weight: 600, color: a });
    }
  }

  // Sağ üst: log algı eğrisi
  box(ctx, 1024, 168, 506, 230, 'ALGILANAN PARLAKLIK (YAKLAŞIK LOG)', { accent: b, sub: 'Weber–Fechner' });
  {
    const px = 1064, py = 214, pw = 420, ph = 136;
    D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
    D.line(ctx, px, py, px, py + ph, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
    D.plot(ctx, (uu) => -Math.log(1 + uu * 24) / Math.log(25), { x: px, y: py + ph, w: pw, amp: ph, color: a, lw: 2.6, samples: 120, glow: 10 });
    D.plot(ctx, (uu) => -uu, { x: px, y: py + ph, w: pw, amp: ph, color: 'rgba(255,255,255,0.22)', lw: 1.5, dash: [5, 6], samples: 20 });
    const mv = T.pulse(t, 0.55) * 0.96;
    const mx = px + mv * pw, my = py + ph - (Math.log(1 + mv * 24) / Math.log(25)) * ph;
    D.glowDot(ctx, mx, my, 4.5, b, 12, 1);
    D.line(ctx, mx, my, mx, py + ph, { color: withAlpha(b, 0.4), lw: 1, dash: [3, 4] });
    D.text(ctx, 'ışık şiddeti I →', px + pw, py + ph + 24, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.52)', align: 'right' });
    D.text(ctx, 'algı', px - 8, py + 12, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.52)', align: 'right' });
    D.text(ctx, 'log(1 + kI)', px + 14, py + 22, { size: 11.5, family: 'mono', weight: 600, color: a });
    D.text(ctx, 'doğrusal', px + pw - 10, py + 26, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });
  }

  // Sağ alt: dinamik aralık barları
  box(ctx, 1024, 414, 506, 254, 'DİNAMİK ARALIK', { accent: a, sub: 'DR ≈ 6,02·B dB' });
  {
    const items = [
      { l: 'İnsan gözü (uyum)', v: 20, t: '≈ 20 durak', c: a },
      { l: '8 bit sensör', v: 8, t: '48,2 dB', c: b },
      { l: '12 bit sensör', v: 12, t: '72,2 dB', c: b },
      { l: '14 bit sensör', v: 14, t: '84,3 dB', c: b },
    ];
    const x0 = 1072, maxW = 350;
    items.forEach((it, i) => {
      const y = 466 + i * 46;
      D.text(ctx, it.l, x0, y, { size: 12, family: 'mono', weight: 600, color: '#eaf1fb' });
      D.roundRect(ctx, x0, y + 10, maxW, 14, 7); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
      const w = (it.v / 20) * maxW * (0.72 + 0.28 * D.ease.outCubic(clamp((t - i * 0.25) / 1.2, 0, 1)));
      const g = ctx.createLinearGradient(x0, 0, x0 + maxW, 0); g.addColorStop(0, withAlpha(it.c, 0.45)); g.addColorStop(1, it.c);
      D.roundRect(ctx, x0, y + 10, Math.max(8, w), 14, 7); ctx.fillStyle = g; ctx.fill();
      D.text(ctx, it.t, x0 + maxW, y, { size: 11.5, family: 'mono', weight: 600, color: it.c, align: 'right' });
    });
    D.text(ctx, 'Durak (stop) = 20·log₁₀(2) ≈ 6,02 dB ışık oranı', 1072, 646, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.52)' });
  }
  footerNote(ctx, E, 'Göz geniş uyum aralığında logaritmik çalışır; sensörün sınırı bit derinliğiyle belirlenir. Fotoğraflar: Wikimedia Commons (CMOS: CC BY-SA 4.0).');
}

// ===========================================================================
// Sahne 3 — Kısa Bir Görüntü Tarihi
// ===========================================================================
function s3(E) {
  const { ctx, t, accent: a, accent2: b } = E;
  E.header('Kısa Bir Görüntü Tarihi', 'İki yüzyılda ışığı sabitlemekten pikselleri öğrenmeye: dört dönüm noktası ve bugün.');
  const cards = [
    { year: '1826', title: 'İlk kalıcı fotoğraf', img: 'img/history/niepce.webp', credit: 'Niépce · Public domain', desc: 'Le Gras’taki pencereden görünüm saatler süren pozlamayla kalay levhada sabitlendi.' },
    { year: '1957', title: 'İlk dijital görüntü', img: 'img/history/kirsch.webp', credit: 'Kirsch / NIST · Public domain', desc: 'Russell Kirsch, SEAC tarayıcısıyla oğlunun fotoğrafını 176×176 sayıya çevirdi.' },
    { year: '1972', title: 'Landsat 1', img: 'img/history/landsat-la.webp', credit: 'NASA/JPL · Public domain', desc: 'Çok spektral yer gözlemi başladı; Los Angeles ilk karelerden biri.' },
    { year: '1977', title: 'İlk insan MRI', img: 'img/history/mri.webp', credit: 'MRI cihazı · Jan Ainali, CC BY 3.0', desc: 'k-uzayı ve ters Fourier ile yumuşak doku görüntüleme çağı açıldı.' },
    { year: '1990+', title: 'Uzay teleskopları & SAR', img: 'img/history/hubble-udf.webp', credit: 'NASA/ESA · Public domain', desc: 'Hubble Ultra Derin Alan ve Magellan radarı evreni ve Venüs’ü sayılara çevirdi.' },
  ];
  const CW = 272, CH = 188, GAP = 24, X0 = 76, Y = 236;
  const active = Math.floor(mod(t / 3.4, cards.length));
  cards.forEach((c, i) => {
    const x = X0 + i * (CW + GAP);
    const on = i === active;
    const sc = on ? 1 + 0.025 * Math.sin(t * 2.2) : 1;
    ctx.save();
    ctx.translate(x + CW / 2, Y + CH / 2); ctx.scale(sc, sc); ctx.translate(-(x + CW / 2), -(Y + CH / 2));
    if (on) {
      D.roundRect(ctx, x - 6, Y - 6, CW + 12, 300, 20);
      ctx.strokeStyle = withAlpha(a, 0.75); ctx.lineWidth = 2; ctx.shadowColor = a; ctx.shadowBlur = 22; ctx.stroke();
      ctx.shadowBlur = 0;
    }
    D.photoCard(ctx, c.img, x, Y, CW, CH, {
      r: 14, accent: i % 2 ? b : a, t: t + i, badge: c.year, credit: c.credit, tint: on ? 0.12 : 0.06,
      stroke: on ? withAlpha(i % 2 ? b : a, 0.75) : 'rgba(255,255,255,0.16)',
    });
    D.text(ctx, c.title, x + 2, Y + CH + 36, { size: 20, family: 'display', weight: 600, color: on ? '#ffffff' : 'rgba(236,242,251,0.82)', maxWidth: CW });
    D.paragraph(ctx, c.desc, x + 2, Y + CH + 62, CW, { size: 12.4, weight: 500, color: on ? 'rgba(218,230,246,0.82)' : 'rgba(204,220,244,0.52)', lh: 1.42, maxLines: 3 });
    ctx.restore();
  });

  // Zaman rayı
  const railY = 668, rx0 = 90, rx1 = 1510;
  D.line(ctx, rx0, railY, rx1, railY, { color: 'rgba(255,255,255,0.16)', lw: 2 });
  const prog = mod(t / 3.4, cards.length) / (cards.length - 1);
  const g = ctx.createLinearGradient(rx0, 0, rx1, 0);
  g.addColorStop(0, withAlpha(b, 0.5)); g.addColorStop(1, a);
  ctx.save(); ctx.strokeStyle = g; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(rx0, railY); ctx.lineTo(lerp(rx0, rx1, clamp(prog, 0, 1)), railY); ctx.stroke(); ctx.restore();
  cards.forEach((c, i) => {
    const x = lerp(rx0 + 20, rx1 - 20, i / (cards.length - 1));
    const on = i === active;
    D.circle(ctx, x, railY, on ? 8 : 5, { fill: on ? a : 'rgba(255,255,255,0.25)' });
    if (on) D.glowDot(ctx, x, railY, 5, a, 16, 1);
    D.text(ctx, c.year, x, railY + 30, { size: 12, family: 'mono', weight: 600, color: on ? a : 'rgba(204,220,244,0.55)', align: 'center' });
  });
  const px = lerp(rx0 + 20, rx1 - 20, clamp(prog, 0, 1));
  D.glowDot(ctx, px, railY, 4, '#fff', 10, 0.9);

  // Alt bilgi kartları
  box(ctx, 76, 730, 696, 96, null, { fill: 'rgba(8,14,26,0.66)', r: 16 });
  D.text(ctx, 'ORTAK FİKİR', 96, 762, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.4 });
  D.paragraph(ctx, 'Fotoğraftan uyduya, tıptan radara: her yeni görüntüleme yöntemi ışığı ya da dalgayı örnekleyip sayılara çevirir; fark yalnızca fizikte ve işleme yöntemindedir.', 96, 786, 650, { size: 13.4, weight: 500, color: PAL.muted, lh: 1.45, maxLines: 2 });
  box(ctx, 792, 730, 738, 96, null, { fill: 'rgba(8,14,26,0.66)', r: 16 });
  D.text(ctx, 'BU DERSTE', 812, 762, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.4 });
  D.paragraph(ctx, '13 bölüm: pikselden histograma, konvolüsyondan 2B Fourier’ye, restorasyondan morfoloji ve segmentasyona, SAR odaklamasından derin öğrenmeye.', 812, 786, 690, { size: 13.4, weight: 500, color: PAL.muted, lh: 1.45, maxLines: 2 });
  footerNote(ctx, E, 'Fotoğraflar: Wikimedia Commons — Niépce (PD), Kirsch/NIST (PD), Landsat (NASA/JPL, PD), MRI (CC BY 3.0), Hubble (NASA/ESA, PD).');
}

export function renderCh00(E) {
  E.backdrop();
  if (E.sc === 0) s1(E);
  else if (E.sc === 1) s2(E);
  else s3(E);
}
