// Bölüm 11 — Derin Öğrenme Çağı (4 sahne)
import * as D from '../engine/draw.js';
import { PAL, T, box, drawCv, thumb, footerNote, badge, I, matrixDraw } from './helpers.js';

const { TAU, clamp, lerp, withAlpha, mod } = D;
const c11 = new Map();

function boxCv(GT, PR, W, H) {
  // GT, PR: [{x0,y0,x1,y1}] sentetik tespit görselleştirmesi
  return null;
}
function sceneMask(S = 96) {
  if (c11.has('scene96')) return c11.get('scene96');
  const rgba = new Uint8ClampedArray(S * S * 4);
  const truth = new Uint8Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    let c = [30, 40, 58];
    const inR = x > 14 && x < 46 && y > 16 && y < 48;
    const inC = (x - 70) ** 2 + (y - 28) ** 2 < 16 * 16;
    const inT = y > 58 && y < 88 && Math.abs(x - 46) < (y - 58) * 0.7;
    if (inR) { c = [230, 152, 92]; truth[y * S + x] = 1; }
    if (inC) { c = [110, 180, 240]; truth[y * S + x] = 2; }
    if (inT) { c = [120, 220, 170]; truth[y * S + x] = 3; }
    const i = (y * S + x) * 4;
    rgba[i] = c[0]; rgba[i + 1] = c[1]; rgba[i + 2] = c[2]; rgba[i + 3] = 255;
  }
  const cv = document.createElement('canvas'); cv.width = S; cv.height = S;
  cv.getContext('2d').putImageData(new ImageData(rgba, S, S), 0, 0);
  // gerçek bağlı bileşen kutuları (4-komşuluk, her renk ayrı)
  const comps = [];
  for (let lab = 1; lab <= 3; lab++) {
    const m = new Uint8Array(S * S);
    for (let i = 0; i < S * S; i++) m[i] = truth[i] === lab ? 1 : 0;
    const cc = I.labelComponents(m, S, S, true);
    // en büyük bileşenin kutusu
    const boxes = {};
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const l = cc.labels[y * S + x]; if (!l) continue; const b = boxes[l] || (boxes[l] = { x0: x, y0: y, x1: x, y1: y, n: 0 }); b.x0 = Math.min(b.x0, x); b.y0 = Math.min(b.y0, y); b.x1 = Math.max(b.x1, x); b.y1 = Math.max(b.y1, y); b.n++; }
    const best = Object.values(boxes).sort((a, b) => b.n - a.n)[0];
    if (best) comps.push(best);
  }
  const res = { cv, S, comps, truth };
  c11.set('scene96', res);
  return res;
}
function iou(a, b) {
  const ix0 = Math.max(a.x0, b.x0), iy0 = Math.max(a.y0, b.y0), ix1 = Math.min(a.x1, b.x1), iy1 = Math.min(a.y1, b.y1);
  const iw = Math.max(0, ix1 - ix0), ih = Math.max(0, iy1 - iy0);
  const inter = iw * ih;
  const ua = (a.x1 - a.x0) * (a.y1 - a.y0) + (b.x1 - b.x0) * (b.y1 - b.y0) - inter;
  return inter / Math.max(1, ua);
}

// ===========================================================================
// Sahne 1 — Evrişimli Sinir Ağları
// ===========================================================================
function s1(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Evrişimli Sinir Ağları', 'Filtreleri biz tasarlamayız: ağ, çekirdek ağırlıklarını veriden öğrenir; ilk katmanlar kenar, derin katmanlar nesne temsil eder.');
  const src = thumb('img/samples/earth.webp', 48);
  box(ctx, 70, 168, 1040, 504, 'CNN İLERİ BESLEME HATTI', { accent: a, sub: 'girdi → evrişim + ReLU → havuzlama → tam bağlantılı → softmax' });
  // katman blokları
  const L = [
    { x: 100, y: 250, w: 150, h: 210, t: 'GİRDİ', s: 'RGB 64×64×3', c: b },
    { x: 300, y: 260, w: 150, h: 190, t: 'CONV 3×3', s: '16 filtre + ReLU', c: a },
    { x: 500, y: 282, w: 130, h: 146, t: 'POOL 2×2', s: '16×32×32', c: PAL.violet },
    { x: 680, y: 292, w: 130, h: 126, t: 'CONV 3×3', s: '32 filtre + ReLU', c: a },
    { x: 860, y: 310, w: 90, h: 90, t: 'FLATTEN', s: '32·8·8 = 2048', c: PAL.amber },
    { x: 980, y: 320, w: 100, h: 70, t: 'FC + SOFTMAX', s: 'sınıf olasılıkları', c: PAL.green },
  ];
  L.forEach((ly, i) => {
    D.roundRect(ctx, ly.x, ly.y, ly.w, ly.h, 14); ctx.fillStyle = withAlpha(ly.c, 0.08); ctx.fill();
    ctx.strokeStyle = withAlpha(ly.c, 0.45); ctx.lineWidth = 1.6; ctx.stroke();
    D.text(ctx, ly.t, ly.x + 12, ly.y + 24, { size: 11.5, family: 'mono', weight: 600, color: ly.c });
    D.text(ctx, ly.s, ly.x + 12, ly.y + 44, { size: 9.6, family: 'mono', color: 'rgba(204,220,242,0.58)' });
    if (i < L.length - 1) {
      const nx = L[i + 1].x;
      const s = mod(t * 0.55 + i * 0.18, 1);
      D.line(ctx, ly.x + ly.w + 4, ly.y + ly.h / 2, nx - 4, nx > 0 ? (L[i + 1].y + L[i + 1].h / 2) : 0, { color: 'rgba(255,255,255,0.16)', lw: 1.4 });
      D.glowDot(ctx, lerp(ly.x + ly.w, nx, s), lerp(ly.y + ly.h / 2, L[i + 1].y + L[i + 1].h / 2, s), 3.4, i % 2 ? b : a, 9, Math.sin(s * Math.PI));
    }
  });
  // girdi görseli
  if (src) drawCv(ctx, src.canvas, 112, 306, 126, 126, { r: 8, smooth: false });
  // özellik haritası yığınları (temsili, canlı)
  for (let layer = 0; layer < 2; layer++) {
    const lx = layer === 0 ? 316 : 696, lyBase = layer === 0 ? 320 : 354;
    const n = 5, sz = layer === 0 ? 26 : 22;
    const off = layer === 0 ? 16 : 13;
    for (let m = 0; m < n; m++) {
      const x = lx + m * off * 0.45, y = lyBase - m * off * 0.5;
      ctx.fillStyle = `rgba(8,13,24,0.9)`; ctx.fillRect(x, y, sz * 2.1, sz * 2.1);
      ctx.strokeStyle = withAlpha(a, 0.45 - m * 0.05); ctx.lineWidth = 1; ctx.strokeRect(x, y, sz * 2.1, sz * 2.1);
      for (let yy = 0; yy < 5; yy++) for (let xx = 0; xx < 5; xx++) {
        const v = 0.5 + 0.5 * Math.sin(t * 1.6 + xx * 1.1 + yy * 0.7 + m + layer);
        ctx.fillStyle = withAlpha(m % 2 ? b : a, 0.12 + 0.475 * v);
        ctx.fillRect(x + 3 + xx * (sz * 2.1 - 6) / 5, y + 3 + yy * (sz * 2.1 - 6) / 5, (sz * 2.1 - 8) / 5, (sz * 2.1 - 8) / 5);
      }
    }
    D.text(ctx, layer === 0 ? 'özellik haritaları (temsili)' : 'derin özellikler', lx + 4, layer === 0 ? 520 : 500, { size: 9.8, family: 'mono', color: 'rgba(204,220,242,0.52)' });
  }
  // havuzlama görseli
  D.roundRect(ctx, 510, 400, 110, 30, 6); ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fill();
  D.text(ctx, '2×2 → max', 565, 420, { size: 10.5, family: 'mono', weight: 600, color: PAL.violet, align: 'center' });
  // sınıf çıktıları
  const classes = [{ l: 'okyanus', p: 0.62 }, { l: 'bulut', p: 0.24 }, { l: 'kara', p: 0.11 }, { l: 'diğer', p: 0.03 }];
  classes.forEach((c, i) => {
    const y = 414 + i * 22;
    D.text(ctx, c.l, 986, y + 4, { size: 9.6, family: 'mono', color: 'rgba(214,228,246,0.72)' });
    D.roundRect(ctx, 1030, y - 5, 38 * c.p / 0.62, 8, 4); ctx.fillStyle = withAlpha(PAL.green, 0.85); ctx.fill();
  });
  // alt adımlar
  const steps = [
    ['1', 'Evrişim: öğrenilebilir 3×3 çekirdekler kayar → özellik haritası'],
    ['2', 'ReLU: negatifleri sıfırlar → doğrusal olmama'],
    ['3', 'Havuzlama: 2×2 max → çözünürlük ↓, kaymaya dayanıklılık ↑'],
    ['4', 'Geri yayılım: hata geriye taşınır, tüm çekirdekler güncellenir'],
  ];
  steps.forEach(([n, txt], i) => {
    const x = 100 + i * 244;
    D.circle(ctx, x + 10, 610, 10, { fill: withAlpha(i % 2 ? b : a, 0.85) });
    D.text(ctx, n, x + 10, 614, { size: 11, family: 'mono', weight: 700, color: '#081018', align: 'center' });
    D.paragraph(ctx, txt, x + 26, 606, 200, { size: 10.5, weight: 500, color: 'rgba(214,228,246,0.72)', lh: 1.38, maxLines: 2 });
  });

  // Sağ panel: parametreler
  box(ctx, 1130, 168, 410, 504, 'PARAMETRE VE ALICI ALAN', { accent: b, sub: 'ağırlık paylaşımı' });
  D.text(ctx, 'Çıktı boyutu = ⌊(H + 2P − K)/S⌋ + 1', 1156, 232, { size: 13, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.text(ctx, 'Parametre = (K²·Cin + 1)·Cout', 1156, 258, { size: 13, family: 'mono', color: a });
  matrixDraw(ctx, [[3, 3, 3, 3], [3, 3, 3, 3], [3, 3, 3, 3]], 1156, 282, 36, { accent: PAL.amber, accent2: b, gap: 4, fontSize: 11 });
  D.text(ctx, '64×64×3 giriş → 3×3 conv, 16 filtre:', 1152, 422, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.68)' });
  D.text(ctx, '(9·3 + 1)·16 = 448 parametre', 1152, 446, { size: 13, family: 'mono', weight: 600, color: PAL.green });
  D.text(ctx, 'Aynı çıktı için tam bağlantılı katman:', 1152, 480, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.68)' });
  D.text(ctx, '(64·64·3 + 1)·16 = 196.624', 1152, 504, { size: 12.5, family: 'mono', weight: 600, color: PAL.red });
  D.text(ctx, '→ 439× daha az parametre', 1152, 528, { size: 12, family: 'mono', weight: 600, color: PAL.amber });
  D.line(ctx, 1152, 546, 1516, 546, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  D.paragraph(ctx, 'Alıcı alan: bir derin nöronun görüntüde etkilendiği bölge. Katman eklendikçe büyür; 3×3 evrişim yığınları az parametreyle geniş bağlam görür. Ağırlık paylaşımı sayesinde parametre sayısı görüntü boyutundan bağımsızdır.', 1152, 566, 360, { size: 12, weight: 500, color: PAL.muted, lh: 1.45, maxLines: 5 });
  D.glowDot(ctx, 1152 + mod(t * 0.5, 1) * 350, 636, 3, a, 8, Math.sin(mod(t * 0.5, 1) * TAU));
  footerNote(ctx, E, 'Katman boyutları ve parametre sayıları gerçek formüllerle hesaplanır; görsel 3×3 ReLU CNN akışını şematik ve canlı gösterir.');
}

// ===========================================================================
// Sahne 2 — Sınıflandırma: AlexNet'ten ResNet'e
// ===========================================================================
function s2(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Sınıflandırma: AlexNet’ten ResNet’e', 'ImageNet yarışması derin öğrenmeyi tetikledi: 2012 AlexNet %15,3; 2015 ResNet %3,57 top-5 hata.');
  const pts = [
    { y: 2010, e: 28.2, l: 'NEC-UIUC', c: 'rgba(204,220,242,0.5)' },
    { y: 2011, e: 25.8, l: 'XRCE', c: 'rgba(204,220,242,0.5)' },
    { y: 2012, e: 15.3, l: 'AlexNet', c: a, big: true },
    { y: 2013, e: 11.7, l: 'Clarifai', c: PAL.violet },
    { y: 2014, e: 6.7, l: 'GoogLeNet / VGG', c: PAL.amber },
    { y: 2015, e: 3.57, l: 'ResNet-152', c: PAL.green, big: true },
  ];
  box(ctx, 70, 168, 730, 504, 'IMAGENET ILSVRC · TOP-5 HATA (%)', { accent: a, sub: '2010 → 2015 · insan düzeyi ≈ %5' });
  {
    const px = 118, py = 238, pw = 650, ph = 330;
    D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
    D.line(ctx, px, py, px, py + ph, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
    // y ekseni
    [0, 10, 20, 30].forEach((v) => {
      const yy = py + ph - (v / 30) * ph;
      D.line(ctx, px, yy, px + pw, yy, { color: 'rgba(255,255,255,0.06)', lw: 1 });
      D.text(ctx, String(v), px - 10, yy + 4, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });
    });
    // insan düzeyi
    const hy = py + ph - (5 / 30) * ph;
    D.line(ctx, px, hy, px + pw, hy, { color: withAlpha(PAL.amber, 0.65), lw: 1.4, dash: [6, 5] });
    D.text(ctx, 'insan ~%5', px + 8, hy - 8, { size: 10.5, family: 'mono', weight: 600, color: PAL.amber });
    // eğri (çizim animasyonu — 4 sn'de tamamlanır, kısa süre tam kalır)
    const prog = clamp(mod(t / 4.2, 1.35), 0, 1);
    const xs = pts.map((p) => px + ((p.y - 2010) / 5) * pw), ys = pts.map((p) => py + ph - (p.e / 30) * ph);
    const nDraw = Math.max(2, Math.ceil(prog * (pts.length - 1) + 1));
    ctx.save(); ctx.beginPath(); ctx.moveTo(xs[0], ys[0]);
    for (let i = 1; i < nDraw; i++) {
      const cx1 = (xs[i - 1] + xs[i]) / 2, cy1 = ys[i - 1], cx2 = (xs[i - 1] + xs[i]) / 2, cy2 = ys[i];
      ctx.bezierCurveTo(cx1, cy1, cx2, cy2, xs[i], ys[i]);
    }
    ctx.strokeStyle = a; ctx.lineWidth = 2.8; ctx.shadowColor = a; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
    pts.forEach((p, i) => {
      const x = xs[i], y = ys[i];
      const active = i < nDraw;
      D.circle(ctx, x, y, p.big ? 9 : 6, { fill: active ? p.c : 'rgba(255,255,255,0.12)', stroke: '#fff', lw: p.big ? 2 : 1.2 });
      if (p.big && active) D.glowDot(ctx, x, y, 4, p.c, 12, 1);
      D.text(ctx, p.y, x, py + ph + 24, { size: 10.5, family: 'mono', weight: 600, color: active ? '#eaf1fb' : 'rgba(204,220,242,0.35)', align: 'center' });
      if (active) {
        if (i === 0 || i === 1) {
          D.text(ctx, p.l, x + 12, y + 22, { size: 10, family: 'mono', weight: 500, color: p.c });
          D.text(ctx, `%${p.e}`, x + 12, y + 38, { size: 10.5, family: 'mono', weight: 600, color: '#f5f8fd' });
        } else if (i === 2) {
          D.text(ctx, p.l, x + 12, y + 22, { size: 12, family: 'mono', weight: 600, color: p.c });
          D.text(ctx, `%${p.e}`, x + 12, y + 38, { size: 13, family: 'mono', weight: 600, color: '#f5f8fd' });
        } else if (i === 5) {
          D.text(ctx, p.l, x - 8, y + 28, { size: 12, family: 'mono', weight: 600, color: p.c, align: 'right' });
          D.text(ctx, `%${p.e}`, x - 8, y - 16, { size: 13, family: 'mono', weight: 600, color: '#f5f8fd', align: 'right' });
        } else {
          D.text(ctx, `%${p.e}`, x, y - 16, { size: 10.5, family: 'mono', weight: 600, color: '#f5f8fd', align: 'center' });
        }
      }
    });
    D.text(ctx, '2013 Clarifai %11,7  ·  2014 GoogLeNet/VGG %6,7', px + 10, py + ph - 14, { size: 10, family: 'mono', color: 'rgba(214,228,246,0.62)' });
    const sx = px + prog * pw;
    D.line(ctx, sx, py, sx, py + ph, { color: 'rgba(255,255,255,0.25)', lw: 1, dash: [3, 4] });
  }
  // Sağ üst: mimari atlaması
  box(ctx, 820, 168, 720, 242, 'MİMARİ ATLAMASI', { accent: b, sub: 'artık bağlantı = kimlik kısayolu' });
  const arch = [
    { t: 'AlexNet 2012', s: '8 katman · 60M parametre · ReLU, dropout, GPU', c: a },
    { t: 'VGG-19 2014', s: '3×3 çekirdekleriyle derinlik · 19 katman', c: PAL.violet },
    { t: 'ResNet-152 2015', s: '152 katman · artık bloklar · toplu normalleştirme', c: PAL.green },
  ];
  arch.forEach((ar, i) => {
    const y = 214 + i * 58;
    D.roundRect(ctx, 846, y - 20, 468, 48, 10); ctx.fillStyle = withAlpha(ar.c, 0.06); ctx.fill();
    ctx.strokeStyle = withAlpha(ar.c, 0.25); ctx.lineWidth = 1; ctx.stroke();
    D.circle(ctx, 866, y + 4, 6, { fill: ar.c });
    D.text(ctx, ar.t, 882, y, { size: 12.2, family: 'mono', weight: 600, color: ar.c });
    D.text(ctx, ar.s, 882, y + 18, { size: 9.6, family: 'mono', color: 'rgba(204,220,242,0.6)', maxWidth: 420 });
    if (i < 2) { const s = mod(t * 0.45 + i * 0.3, 1); D.glowDot(ctx, 860 + s * 440, y + 30, 2.4, ar.c, 7, Math.sin(s * Math.PI)); }
  });
  // artık blok mini diyagramı
  {
    const x = 1334, y = 214, w = 176, h = 168;
    D.roundRect(ctx, x, y, w, h, 10); ctx.fillStyle = 'rgba(6,11,20,0.7)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1; ctx.stroke();
    D.circle(ctx, x + 24, y + 44, 8, { fill: b }); D.text(ctx, 'x', x + 24, y + 48, { size: 11, family: 'mono', weight: 700, color: '#081018', align: 'center' });
    D.line(ctx, x + 32, y + 44, x + 58, y + 44, { color: 'rgba(255,255,255,0.5)', lw: 1.6 });
    D.line(ctx, x + 58, y + 44, x + 58, y + 84, { color: 'rgba(255,255,255,0.5)', lw: 1.6, dash: [4, 4] });
    D.line(ctx, x + 58, y + 44, x + 84, y + 44, { color: 'rgba(255,255,255,0.5)', lw: 1.6 });
    D.roundRect(ctx, x + 84, y + 24, 50, 40, 7); ctx.fillStyle = withAlpha(a, 0.18); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.7); ctx.lineWidth = 1.4; ctx.stroke();
    D.text(ctx, 'F(x)', x + 109, y + 49, { size: 11, family: 'mono', weight: 600, color: a, align: 'center' });
    D.line(ctx, x + 134, y + 44, x + 144, y + 44, { color: 'rgba(255,255,255,0.5)', lw: 1.6 });
    D.line(ctx, x + 144, y + 44, x + 144, y + 106, { color: 'rgba(255,255,255,0.5)', lw: 1.6 });
    D.line(ctx, x + 58, y + 84, x + 144, y + 84, { color: PAL.green, lw: 1.6 });
    D.circle(ctx, x + 101, y + 84, 12, { fill: '#0b1322', stroke: PAL.green, lw: 1.8 });
    D.text(ctx, '+', x + 101, y + 89, { size: 16, family: 'mono', weight: 700, color: PAL.green, align: 'center' });
    D.line(ctx, x + 113, y + 84, x + 144, y + 84, { color: PAL.green, lw: 1.6 });
    D.line(ctx, x + 144, y + 84, x + 144, y + 106, { color: PAL.green, lw: 1.6 });
    D.circle(ctx, x + 144, y + 118, 8, { fill: PAL.green });
    D.text(ctx, 'y = x + F(x)', x + 80, y + 146, { size: 11, family: 'mono', weight: 600, color: PAL.green, align: 'center' });
    const s = mod(t * 0.5, 1);
    D.glowDot(ctx, x + 32 + s * 54, y + 44, 2.6, '#fff', 8, 0.9);
    D.glowDot(ctx, x + 58, y + 44 + s * 40, 2.6, '#fff', 8, 0.9);
    D.glowDot(ctx, x + 144, y + 44 + s * 62, 2.6, PAL.green, 8, 0.9);
  }
  // Sağ alt: gerçek portreler
  box(ctx, 820, 424, 720, 248, 'DERİN ÖĞRENMENİN ÖNCÜLERİ (GERÇEK FOTOĞRAFLAR)', { accent: PAL.amber, sub: 'Wikimedia Commons lisanslarıyla' });
  const people = [
    { img: 'img/history/lecun.webp', n: 'Yann LeCun', s: 'CNN · LeNet · Turing 2018', credit: 'J. Barande, CC BY-SA 2.0', y: '1959' },
    { img: 'img/history/hinton.webp', n: 'Geoffrey Hinton', s: 'geri yayılım · AlexNet · Nobel 2024', credit: 'A. Petron, CC BY-SA 4.0', y: '1947' },
    { img: 'img/history/feifei.webp', n: 'Fei-Fei Li', s: 'ImageNet · insan merkezli YZ', credit: 'ITU Pictures, CC BY 2.0', y: '1976' },
  ];
  people.forEach((p, i) => {
    const x = 848 + i * 226;
    D.photoCard(ctx, p.img, x, 470, 104, 120, { r: 10, accent: i === 1 ? a : b, t: t + i, badge: p.y, alignY: 0.35, tint: 0.08 });
    D.text(ctx, p.n, x + 114, 496, { size: 11.2, family: 'mono', weight: 600, color: '#f5f8fd', maxWidth: 96 });
    D.paragraph(ctx, p.s, x + 114, 514, 96, { size: 8.8, weight: 500, color: 'rgba(214,228,246,0.68)', lh: 1.36, maxLines: 5 });
    D.paragraph(ctx, p.credit, x + 114, 586, 96, { size: 7.8, weight: 500, family: 'mono', color: 'rgba(204,220,242,0.45)', lh: 1.32, maxLines: 2 });
    D.glowDot(ctx, x + 8 + mod(t * 0.4 + i * 0.3, 1) * 88, 600, 2.2, i === 1 ? a : b, 7, 0.85);
  });
  footerNote(ctx, E, 'ImageNet top-5 hata değerleri ILSVRC raporlarındandır; portreler gerçek Wikimedia fotoğraflarıdır.');
}

// ===========================================================================
// Sahne 3 — Tespit ve Bölütleme
// ===========================================================================
function s3(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Tespit ve Bölütleme', 'Sınıflandırma “ne?” diye sorar; tespit “nerede?” kutusunu, bölütleme ise her pikselin maskesini verir.');
  const sc = sceneMask(96);
  box(ctx, 70, 168, 590, 504, 'TESPİT: SINIRLAYICI KUTU + SINIF + GÜVEN', { accent: a, sub: 'gerçek bağlı bileşenlerden kutular' });
  drawCv(ctx, sc.cv, 96, 216, 336, 336, { r: 12, smooth: false });
  {
    const s = 336 / 96;
    const classes = ['dikdörtgen', 'daire', 'üçgen'];
    const preds = sc.comps.map((c, i) => ({ x0: c.x0 + 2, y0: c.y0 + 1, x1: c.x1 - 1, y1: c.y1 - 2 }));
    const cols = [PAL.amber, b, PAL.green];
    sc.comps.forEach((c, i) => {
      const x = 96 + c.x0 * s, y = 216 + c.y0 * s, w = (c.x1 - c.x0) * s, h = (c.y1 - c.y0) * s;
      D.roundRect(ctx, x, y, w, h, 3); ctx.strokeStyle = cols[i]; ctx.lineWidth = 2; ctx.stroke();
      const p = preds[i];
      D.roundRect(ctx, 96 + p.x0 * s, 216 + p.y0 * s, (p.x1 - p.x0) * s, (p.y1 - p.y0) * s, 3);
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.4; ctx.setLineDash([4, 3]); ctx.stroke(); ctx.setLineDash([]);
      const iouV = iou(c, p);
      D.tag(ctx, x, y - 12, `${classes[i]} · IoU ${iouV.toFixed(2)}`, { color: '#081018', bg: cols[i], size: 9.4, weight: 700, padX: 5, padY: 2.6, r: 4 });
    });
    D.text(ctx, `gerçek kutu: renkli · tahmin: kesikli beyaz`, 96, 576, { size: 11, family: 'mono', color: 'rgba(204,220,242,0.6)' });
    D.text(ctx, 'IoU = kesişim / birleşim', 96, 602, { size: 13, family: 'mono', weight: 600, color: a });
    D.paragraph(ctx, 'Tespit her nesne için kutu ve sınıf üretir. Değerlendirmede IoU eşiği (ör. 0,5) altındaki tahmin yanlış sayılır; tekrarlı kutular NMS ile elenir.', 96, 628, 480, { size: 11.8, weight: 500, color: PAL.muted, lh: 1.42, maxLines: 3 });
  }
  // Orta: NMS
  box(ctx, 686, 168, 404, 504, 'NMS: ÖRTÜŞEN KUTULARI ELE', { accent: PAL.amber, sub: 'eşik IoU > 0,5' });
  {
    const bx = 716, by = 228, bw = 340, bh = 190;
    D.roundRect(ctx, bx, by, bw, bh, 10); ctx.fillStyle = 'rgba(5,10,18,0.8)'; ctx.fill();
    // 5 aday kutu aynı nesne çevresinde
    const cands = [
      { x: 60, y: 46, w: 150, h: 105, s: 0.92, c: PAL.green },
      { x: 78, y: 52, w: 148, h: 104, s: 0.85, c: PAL.amber },
      { x: 94, y: 58, w: 150, h: 102, s: 0.78, c: PAL.amber },
      { x: 42, y: 40, w: 140, h: 98, s: 0.64, c: PAL.red },
      { x: 230, y: 70, w: 80, h: 70, s: 0.55, c: b },
    ];
    const cycle = mod(t / 5.5, 1) * 5; // adım adım NMS
    const suppressed = new Set();
    for (let i = 0; i < cands.length; i++) {
      for (let j = 0; j < i; j++) {
        if (!suppressed.has(j)) {
          const A = { x0: cands[i].x, y0: cands[i].y, x1: cands[i].x + cands[i].w, y1: cands[i].y + cands[i].h };
          const Bc = { x0: cands[j].x, y0: cands[j].y, x1: cands[j].x + cands[j].w, y1: cands[j].y + cands[j].h };
          if (iou(A, Bc) > 0.5) { suppressed.add(i); break; }
        }
      }
    }
    cands.forEach((c, i) => {
      const gone = suppressed.has(i);
      const appear = clamp(cycle - i * 0.4, 0, 1);
      if (appear <= 0) return;
      const alpha = gone ? Math.max(0, 0.22 - Math.max(0, cycle - 3.2) * 0.4) : 1;
      D.roundRect(ctx, bx + c.x, by + c.y, c.w, c.h, 4);
      ctx.strokeStyle = D.withAlpha(gone ? PAL.red : c.c, alpha * (gone ? 0.75 : 1)); ctx.lineWidth = 2; ctx.setLineDash(gone ? [5, 4] : []); ctx.stroke(); ctx.setLineDash([]);
      D.tag(ctx, bx + c.x, by + c.y - 12, `${c.s.toFixed(2)}${gone ? ' ✕' : ''}`, { color: '#081018', bg: gone ? PAL.red : c.c, size: 9, weight: 700, padX: 4, padY: 2.4, r: 4, alpha });
    });
    D.text(ctx, `kalan: ${cands.length - suppressed.size} / ${cands.length}`, 716, 446, { size: 12.5, family: 'mono', weight: 600, color: PAL.green });
    D.paragraph(ctx, 'Güven puanına göre sırala → en yükseği tut → onunla IoU > 0,5 olanları sil → tekrarla. NMS yalnız örtüşmeye bakar; farklı sınıflar için sınıf bazlı uygulanır.', 716, 474, 344, { size: 11.8, weight: 500, color: PAL.muted, lh: 1.44, maxLines: 4 });
    // eşik göstergesi
    D.text(ctx, 'eşik 0,5', 716, 556, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.55)' });
    D.roundRect(ctx, 786, 548, 250, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    D.roundRect(ctx, 786, 548, 125, 8, 4); ctx.fillStyle = withAlpha(PAL.amber, 0.8); ctx.fill();
    D.glowDot(ctx, 786 + 125, 552, 4, '#fff', 8, 1);
  }
  // Sağ: U-Net
  box(ctx, 1110, 168, 430, 504, 'BÖLÜTLEME: U-NET MİMARİSİ', { accent: b, sub: 'daraltan + genişleten yol · atlama bağlantıları' });
  {
    const cx = 1325, top = 236;
    const enc = [{ x: 1150, y: 236, w: 70, h: 50 }, { x: 1184, y: 302, w: 54, h: 44 }, { x: 1214, y: 360, w: 40, h: 38 }];
    const dec = [{ x: 1256, y: 360, w: 40, h: 38 }, { x: 1288, y: 302, w: 54, h: 44 }, { x: 1332, y: 236, w: 70, h: 50 }];
    const bottom = { x: 1236, y: 416, w: 56, h: 40 };
    enc.forEach((r, i) => { D.roundRect(ctx, r.x, r.y, r.w, r.h, 7); ctx.fillStyle = withAlpha(b, 0.12 + i * 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.6); ctx.lineWidth = 1.4; ctx.stroke(); });
    D.roundRect(ctx, bottom.x, bottom.y, bottom.w, bottom.h, 7); ctx.fillStyle = withAlpha(a, 0.22); ctx.fill(); ctx.strokeStyle = a; ctx.lineWidth = 1.6; ctx.stroke();
    dec.forEach((r, i) => { D.roundRect(ctx, r.x, r.y, r.w, r.h, 7); ctx.fillStyle = withAlpha(PAL.green, 0.12 + i * 0.06); ctx.fill(); ctx.strokeStyle = withAlpha(PAL.green, 0.65); ctx.lineWidth = 1.4; ctx.stroke(); });
    // atlama bağlantıları
    for (let i = 0; i < 3; i++) {
      const y = 252 + i * 52;
      D.line(ctx, enc[i].x + enc[i].w / 2, enc[i].y + 10 + i * 8, dec[2 - i].x + dec[2 - i].w / 2, dec[2 - i].y + 10 + (2 - i) * 8, { color: withAlpha(PAL.amber, 0.45), lw: 1.4, dash: [4, 4] });
      const s = mod(t * 0.5 + i * 0.3, 1);
      D.glowDot(ctx, lerp(enc[i].x + enc[i].w / 2, dec[2 - i].x + dec[2 - i].w / 2, s), lerp(enc[i].y, dec[2 - i].y, s) + 12, 2.8, PAL.amber, 8, Math.sin(s * Math.PI));
    }
    D.text(ctx, 'daraltan (encoder)', 1152, 224, { size: 9.8, family: 'mono', weight: 600, color: b });
    D.text(ctx, 'genişleten (decoder)', 1368, 224, { size: 9.8, family: 'mono', weight: 600, color: PAL.green, align: 'right' });
    D.text(ctx, 'atlama (skip)', 1325, 480, { size: 10, family: 'mono', color: 'rgba(204,220,242,0.55)', align: 'center' });
    // giriş / çıkış maskeleri
    D.text(ctx, 'giriş', 1130, 492, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.5)' });
    D.text(ctx, 'maske', 1430, 492, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.5)' });
    // Dice / IoU
    D.text(ctx, 'Dice = 2TP / (2TP + FP + FN)', 1134, 540, { size: 12, family: 'mono', weight: 600, color: a });
    D.text(ctx, 'IoU  = TP / (TP + FP + FN)', 1134, 562, { size: 12, family: 'mono', color: b });
    D.text(ctx, 'Dice = 2·IoU / (1 + IoU)', 1134, 584, { size: 11, family: 'mono', color: 'rgba(204,220,242,0.58)' });
    D.paragraph(ctx, 'U-Net daraltma sırasında kaybolan uzamsal ayrıntıyı atlama bağlantılarıyla decoder’a taşır; az etiketli tıbbi görüntülerde bile piksel düzeyinde isabetli maske üretir. Mask R-CNN ise tespit + maske birleştirir.', 1134, 606, 382, { size: 11.2, weight: 500, color: PAL.muted, lh: 1.4, maxLines: 3 });
  }
  footerNote(ctx, E, 'Kutular ve IoU değerleri sentetik sahnedeki gerçek bağlı bileşenlerden hesaplandı; NMS adımları canlı gösterilir.');
}

// ===========================================================================
// Sahne 4 — Veri, Önyargı ve Temel Modeller
// ===========================================================================
function s4(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Veri, Önyargı ve Temel Modeller', 'Model verinin aynasıdır: bölme, denge, ölçüt ve belirsizlik doğru kurulmazsa yüksek skor yanılsamadır.');
  // Sol: veri bölme
  box(ctx, 70, 168, 540, 504, 'VERİ BÖLME VE SIZINTI', { accent: b, sub: 'eğitim %80 · doğrulama %10 · test %10' });
  {
    const px = 100, py = 236, pw = 480, bh = 40;
    const parts = [{ l: 'EĞİTİM', p: 0.8, c: b }, { l: 'DOĞRULAMA', p: 0.1, c: PAL.amber }, { l: 'TEST', p: 0.1, c: a }];
    let x0 = px;
    parts.forEach((p) => { const w = pw * p.p; D.roundRect(ctx, x0, py, w - 3, bh, 6); ctx.fillStyle = withAlpha(p.c, 0.75); ctx.fill(); D.text(ctx, p.l, x0 + w / 2, py + 25, { size: 9.6, family: 'mono', weight: 700, color: '#081018', align: 'center' }); x0 += w; });
    // paketler
    for (let k = 0; k < 8; k++) {
      const s = mod(t * 0.25 + k / 8, 1);
      D.glowDot(ctx, px + s * pw, py + bh + 16, 3, k % 3 === 0 ? a : k % 3 === 1 ? PAL.amber : b, 8, Math.sin(s * Math.PI));
    }
    // yanlış vs doğru bölme
    D.text(ctx, 'YANLIŞ: rastgele piksel/kare bölme', 100, 338, { size: 12, family: 'mono', weight: 600, color: PAL.red });
    for (let i = 0; i < 12; i++) {
      const x = 100 + i * 39;
      const dup = i % 4 === 0 || i % 7 === 3;
      D.roundRect(ctx, x, 352, 28, 28, 6); ctx.fillStyle = dup ? withAlpha(PAL.red, 0.55) : withAlpha(b, 0.4); ctx.fill();
      D.text(ctx, dup ? 'H' : 'N', x + 14, 371, { size: 10.5, family: 'mono', weight: 600, color: '#fff', align: 'center' });
    }
    D.text(ctx, 'aynı hasta/bölge hem eğitim hem testte!', 100, 402, { size: 10.8, family: 'mono', color: 'rgba(251,113,133,0.85)' });
    D.text(ctx, 'DOĞRU: hasta/bölge bazlı gruplu bölme', 100, 448, { size: 12, family: 'mono', weight: 600, color: PAL.green });
    for (let g = 0; g < 4; g++) {
      const gx = 100 + g * 118;
      const col = g < 2 ? b : g === 2 ? PAL.amber : a;
      D.roundRect(ctx, gx, 462, 104, 44, 8); ctx.fillStyle = withAlpha(col, 0.32); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.6); ctx.lineWidth = 1; ctx.stroke();
      D.text(ctx, `Hasta grubu ${g + 1}`, gx + 52, 489, { size: 10, family: 'mono', weight: 600, color: '#f5f8fd', align: 'center' });
    }
    D.paragraph(ctx, 'Aynı kişinin farklı kesitleri veya artırılmış kopyaları eğitim ve test kümelerine dağılırsa model ezberler; skor şişer. Bölme daima bağımsız birim (hasta, uçuş, bölge, zaman) düzeyinde yapılmalı; normalizasyon istatistikleri yalnız eğitimden hesaplanmalıdır.', 100, 532, 480, { size: 12, weight: 500, color: PAL.muted, lh: 1.46, maxLines: 4 });
  }
  // Orta: dengesizlik ve metrikler
  box(ctx, 630, 168, 470, 504, 'DENGESİZLİK VE METRİKLER', { accent: PAL.amber, sub: '1000 pozitif · 9000 negatif örnek' });
  const tp = 80, fp = 20, fn = 20, tn = 9880;
  const prec = tp / (tp + fp), rec = tp / (tp + fn), f1 = (2 * prec * rec) / (prec + rec), acc = (tp + tn) / (tp + fp + fn + tn);
  // karışıklık matrisi
  const mx = 684, my = 240, cw = 124, ch = 68;
  const cells = [
    ['TP', tp, PAL.green, 0, 0], ['FN', fn, PAL.red, 1, 0], ['FP', fp, PAL.red, 0, 1], ['TN', tn, b, 1, 1],
  ];
  cells.forEach(([lab, v, c, cx, cy]) => {
    const x = mx + cx * (cw + 8), y = my + cy * (ch + 8);
    D.roundRect(ctx, x, y, cw, ch, 10); ctx.fillStyle = withAlpha(c, 0.14); ctx.fill();
    ctx.strokeStyle = withAlpha(c, 0.45); ctx.lineWidth = 1.2; ctx.stroke();
    D.text(ctx, lab, x + 12, y + 24, { size: 10.5, family: 'mono', weight: 600, color: c });
    D.text(ctx, String(v), x + cw - 12, y + 46, { size: 20, family: 'display', weight: 600, color: '#f5f8fd', align: 'right' });
  });
  D.text(ctx, 'tahmin →', 708, 226, { size: 9.8, family: 'mono', color: 'rgba(204,220,242,0.5)' });
  D.text(ctx, 'gerçek', 660, 286, { size: 9.8, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });
  // metrik barları
  const metrics = [
    { l: 'Precision', v: prec, d: `${(prec * 100).toFixed(0)}%`, c: b },
    { l: 'Recall', v: rec, d: `${(rec * 100).toFixed(0)}%`, c: PAL.amber },
    { l: 'F1', v: f1, d: f1.toFixed(2), c: a },
    { l: 'Accuracy', v: acc, d: `%${(acc * 100).toFixed(1)}`, c: PAL.green },
  ];
  metrics.forEach((m, i) => {
    const y = 412 + i * 40;
    D.text(ctx, m.l, 664, y, { size: 11.5, family: 'mono', weight: 600, color: m.c });
    D.roundRect(ctx, 764, y - 9, 230, 10, 5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, 764, y - 9, 230 * m.v * (0.96 + 0.04 * Math.sin(t * 1.5 + i)), 10, 5); ctx.fillStyle = withAlpha(m.c, 0.86); ctx.fill();
    D.text(ctx, m.d, 1078, y, { size: 11.5, family: 'mono', weight: 600, color: m.c, align: 'right' });
  });
  D.paragraph(ctx, 'Tüm pozitifleri kaçıran bir model bile %98,8 doğruluk verir! Bu yüzden dengesiz veride sınıf başına recall, PR eğrisi ve F1 raporlanır; eşik işletme maliyetine göre seçilir.', 664, 576, 404, { size: 11.8, weight: 500, color: PAL.muted, lh: 1.42, maxLines: 3 });

  // Sağ: temel modeller + gerçek portreler
  box(ctx, 1124, 168, 416, 504, 'TEMEL MODELLER VE SORUMLULUK', { accent: a, sub: 'ViT · CLIP · SAM · difüzyon' });
  const models = [
    { t: 'ViT 2020', s: '16×16 yama + öz-dikkat', c: b },
    { t: 'CLIP 2021', s: 'görüntü–metin kontrastif', c: PAL.violet },
    { t: 'SAM 2023', s: 'istemle genel bölütleme', c: a },
    { t: 'Difüzyon 2020+', s: 'gürültüden üretme / restorasyon', c: PAL.amber },
  ];
  models.forEach((m, i) => {
    const y = 216 + i * 42;
    D.circle(ctx, 1150, y - 4, 5, { fill: m.c });
    D.text(ctx, m.t, 1164, y, { size: 11.8, family: 'mono', weight: 600, color: m.c });
    D.text(ctx, m.s, 1268, y, { size: 10.4, family: 'mono', color: 'rgba(204,220,242,0.62)' });
  });
  // yama ızgaralı gerçek görsel
  const src = thumb('img/samples/delta.webp', 64);
  if (src) {
    drawCv(ctx, src.canvas, 1154, 388, 130, 130, { r: 8, smooth: false });
    const sc = 130 / 64;
    const act = Math.floor(mod(t * 1.8, 16));
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      const k = i * 4 + j;
      ctx.strokeStyle = k === act ? PAL.amber : 'rgba(255,255,255,0.22)'; ctx.lineWidth = k === act ? 2 : 1;
      ctx.strokeRect(1154 + j * 16 * sc, 388 + i * 16 * sc, 16 * sc, 16 * sc);
      if (k === act) { ctx.fillStyle = withAlpha(PAL.amber, 0.2); ctx.fillRect(1154 + j * 16 * sc, 388 + i * 16 * sc, 16 * sc, 16 * sc); }
    }
    D.text(ctx, '16×16 yama', 1154, 540, { size: 9.8, family: 'mono', color: PAL.amber });
  }
  D.text(ctx, 'Veri → önyargı → karar', 1300, 412, { size: 11.5, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.paragraph(ctx, 'Model yalnızca gördüğü dağılımda iyidir. Çeşitlilik, dış test, belirsizlik (ensemble, kalibrasyon) ve insan denetimi sorumlu mühendisliğin şartıdır. Görüntü işleme bilgisi, temel modelleri sorgulamak için hâlâ gereklidir.', 1300, 436, 220, { size: 11.2, weight: 500, color: PAL.muted, lh: 1.44, maxLines: 7 });
  // fotoğraf şeridi
  D.photoCard(ctx, 'img/history/hinton.webp', 1154, 562, 112, 88, { r: 8, accent: a, t, credit: 'Hinton · CC BY-SA 4.0', alignY: 0.3, tint: 0.06 });
  D.photoCard(ctx, 'img/history/lecun.webp', 1276, 562, 112, 88, { r: 8, accent: b, t: t + 1, credit: 'LeCun · CC BY-SA 2.0', alignY: 0.3, tint: 0.06 });
  footerNote(ctx, E, 'Karışıklık matrisi ve oranlar ders örneğidir; portreler Wikimedia Commons’tan lisanslarıyla alınmıştır.');
}

export function renderCh11(E) {
  E.backdrop();
  if (E.sc === 0) s1(E);
  else if (E.sc === 1) s2(E);
  else if (E.sc === 2) s3(E);
  else s4(E);
}
