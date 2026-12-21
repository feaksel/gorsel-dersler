// Bölüm 01 — Piksel, Renk ve Uzay (4 sahne)
import * as D from '../engine/draw.js';
import { PAL, T, box, drawCv, thumb, procThumb, histDraw, matrixDraw, arrowTag, footerNote, badge, I } from './helpers.js';

const { TAU, clamp, lerp, withAlpha, mod } = D;

function hsvToRgb(h, s, v) {
  const c = v * s, hp = ((h % 360) + 360) % 360 / 60;
  const x = c * (1 - Math.abs((hp % 2) - 1));
  const m = v - c;
  let r = 0, g = 0, b = 0;
  if (hp < 1) [r, g, b] = [c, x, 0]; else if (hp < 2) [r, g, b] = [x, c, 0];
  else if (hp < 3) [r, g, b] = [0, c, x]; else if (hp < 4) [r, g, b] = [0, x, c];
  else if (hp < 5) [r, g, b] = [x, 0, c]; else [r, g, b] = [c, 0, x];
  return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
}
function rgbToHsv(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  let h = 0;
  if (d > 1e-9) {
    if (mx === r) h = 60 * (((g - b) / d) % 6);
    else if (mx === g) h = 60 * ((b - r) / d + 2);
    else h = 60 * ((r - g) / d + 4);
  }
  if (h < 0) h += 360;
  return [h, mx > 0 ? d / mx : 0, mx];
}

// ===========================================================================
// Sahne 1 — Sayıların Tuvali
// ===========================================================================
function s1(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Sayıların Tuvali', 'Bit derinliği ve çözünürlük, bellekteki bayt sayısını ve görüntünün sadakatini belirler.');
  const grey = thumb('img/samples/earth.webp', 96);
  const bit = (v) => (v >= 128 ? 255 : 0);
  const q = (v, levels) => Math.round(Math.round(v / 255 * (levels - 1)) / (levels - 1) * 255);
  const c1 = procThumb('q1', 'img/samples/earth.webp', 96, (rgba, w, h, gray) => I.grayToRgb(gray.map(bit), w, h));
  const c4 = procThumb('q4', 'img/samples/earth.webp', 96, (rgba, w, h, gray) => I.grayToRgb(gray.map((v) => q(v, 16)), w, h));
  const c8 = procThumb('q8', 'img/samples/earth.webp', 96, (rgba, w, h, gray) => I.grayToRgb(gray, w, h));
  const panels = [
    { cv: c1, title: '1 bit', sub: '2 seviye · siyah/beyaz', detail: 'Eşikleme: 128' },
    { cv: c4, title: '4 bit', sub: '16 gri seviye', detail: 'Adım = 17' },
    { cv: c8, title: '8 bit', sub: '256 gri seviye', detail: 'Adım = 1' },
  ];
  panels.forEach((p, i) => {
    const x = 70 + i * 274;
    box(ctx, x, 168, 254, 346, p.title.toLocaleUpperCase('tr-TR'), { accent: i === 2 ? a : b, sub: p.sub });
    if (p.cv) drawCv(ctx, p.cv, x + 16, 214, 222, 222, { r: 10, fit: 'cover', smooth: false });
    D.text(ctx, p.detail, x + 16, 470, { size: 11.5, family: 'mono', weight: 600, color: i === 2 ? a : b });
    D.text(ctx, i === 0 ? 'Bantlaşma en belirgin' : i === 1 ? 'Bantlaşma azalır' : 'Yumuşak geçişler', x + 16, 492, { size: 11, family: 'mono', color: 'rgba(204,220,242,0.52)' });
  });

  // Sağ: bellek hesabı
  box(ctx, 918, 168, 612, 272, 'BELLEK HESABI  (HAM VERİ)', { accent: a, sub: 'Bayt = M·N·C·B/8' });
  const bars = [
    { l: '12 MP · RGB 24 bit', v: 36, t: '36 MB', c: a },
    { l: '12 MP · 12 bit Bayer ham', v: 18, t: '18 MB', c: b },
    { l: '12 MP · gri 8 bit', v: 12, t: '12 MB', c: b },
    { l: '4K · RGB 24 bit', v: 24.9, t: '24,9 MB', c: b },
  ];
  bars.forEach((it, i) => {
    const y = 226 + i * 50;
    D.text(ctx, it.l, 942, y, { size: 12.5, family: 'mono', weight: 600, color: '#eaf1fb' });
    D.roundRect(ctx, 942, y + 10, 430, 14, 7); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    const grow = D.ease.outCubic(clamp((t - i * 0.3) / 1.4, 0, 1)) * (0.94 + 0.06 * Math.sin(t * 1.5 + i));
    const w = (it.v / 36) * 430 * grow;
    const g = ctx.createLinearGradient(942, 0, 1372, 0); g.addColorStop(0, withAlpha(it.c, 0.4)); g.addColorStop(1, it.c);
    D.roundRect(ctx, 942, y + 10, Math.max(8, w), 14, 7); ctx.fillStyle = g; ctx.fill();
    D.text(ctx, it.t, 1506, y, { size: 13, family: 'mono', weight: 600, color: it.c, align: 'right' });
  });
  D.text(ctx, 'Örnek: 4000×3000×3×8/8 = 36.000.000 bayt', 942, 420, { size: 11.5, family: 'mono', color: 'rgba(204,220,242,0.58)' });

  // Sağ alt: kuantizasyon merdiveni
  box(ctx, 918, 456, 612, 210, 'KUANTİZASYON BASAMAKLARI', { accent: b, sub: 'giriş 0–255 → çıkış' });
  {
    const px = 950, py = 500, pw = 540, ph = 126;
    D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.18)', lw: 1.2 });
    D.line(ctx, px, py, px, py + ph, { color: 'rgba(255,255,255,0.18)', lw: 1.2 });
    const step = (levels, col, lw) => {
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath();
      for (let i = 0; i <= 255; i++) {
        const v = q(i, levels) / 255;
        const x = px + (i / 255) * pw, y = py + ph - v * ph;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke(); ctx.restore();
    };
    step(2, withAlpha(b, 0.55), 1.6);
    step(16, withAlpha(a, 0.8), 1.8);
    step(256, '#f5f8fd', 2.2);
    const mv = (Math.sin(t * 0.7) * 0.5 + 0.5) * 255;
    const mx = px + (mv / 255) * pw;
    D.line(ctx, mx, py, mx, py + ph, { color: withAlpha(PAL.amber, 0.55), lw: 1.2, dash: [3, 4] });
    D.glowDot(ctx, mx, py + ph - (q(mv, 16) / 255) * ph, 4, a, 10, 1);
    D.text(ctx, '1 bit', px + 12, py + 26, { size: 11, family: 'mono', weight: 600, color: b });
    D.text(ctx, '4 bit', px + 12, py + 46, { size: 11, family: 'mono', weight: 600, color: a });
    D.text(ctx, '8 bit (ideal)', px + 12, py + 66, { size: 11, family: 'mono', weight: 600, color: '#f5f8fd' });
    D.text(ctx, 'giriş değeri →', px + pw, py + ph + 20, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });
  }

  // Alt sol: çözünürlük ve ayrıntı
  box(ctx, 70, 532, 806, 176, 'ÇÖZÜNÜRLÜK: AYRINTI SINIRI', { accent: b, sub: 'örnekleme aralığı Δx küçüldükçe ayrıntı artar' });
  {
    // iki mini ızgara: 8×8'e indirgenmiş ve 24×24 detay
    const small = thumb('img/samples/earth.webp', 8);
    const grid8 = (x, y, cols, cell) => {
      if (!small) return;
      for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
        const i = (r * 8 + c) * 4;
        D.roundRect(ctx, x + c * cell, y + r * cell, cell - 2, cell - 2, 2.5);
        ctx.fillStyle = `rgb(${small.rgba[i]},${small.rgba[i + 1]},${small.rgba[i + 2]})`; ctx.fill();
      }
    };
    grid8(100, 590, 8, 14);
    D.text(ctx, '8×8 = 64 piksel', 100, 690, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.6)' });
    const n2 = 20, cell2 = 5.4;
    for (let r = 0; r < 64; r++) for (let c = 0; c < n2; c++) {
      const gc = Math.floor((c / n2) * 8), gr = Math.floor((r / 64) * 8);
      const i = (gr * 8 + gc) * 4;
      ctx.fillStyle = `rgb(${small.rgba[i]},${small.rgba[i + 1]},${small.rgba[i + 2]})`;
      ctx.fillRect(230 + c * cell2 * 2.3, 590 + r * cell2, cell2 * 2.3 - 0.6, cell2 - 0.6);
    }
    D.text(ctx, '256×256 = 65.536 piksel (interpolasyonlu gösterim)', 230, 690, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.6)' });
    D.paragraph(ctx, 'Aynı sahne daha az pikselle kaydedilince ince dokular ve sınırlar birbirine karışır. Nyquist sınırı: f_max = 1/(2p).', 500, 600, 350, { size: 13, weight: 500, color: PAL.muted, lh: 1.5, maxLines: 4 });
    const scanX = 230 + mod(t * 0.16, 1) * 270;
    D.line(ctx, scanX, 584, scanX, 700, { color: withAlpha(PAL.amber, 0.5), lw: 1.4, dash: [4, 4] });
  }
  footerNote(ctx, E, 'Bir görüntünün bellekteki boyutu = piksel sayısı × kanal sayısı × bit derinliği / 8. 1 bayt = 8 bit.');
}

// ===========================================================================
// Sahne 2 — RGB Küpünden HSV'ye
// ===========================================================================
function s2(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('RGB Küpünden HSV’ye', 'Ekranlar ışığı R, G, B olarak toplar; biz ise rengi ton, doygunluk ve parlaklık olarak algılarız.');
  // Sol: dönen RGB küp
  box(ctx, 70, 168, 520, 522, 'RGB RENK KÜPÜ', { accent: a, sub: 'dönen 3B gösterim' });
  {
    const cx = 330, cy = 432, size = 170;
    const ry = t * 0.38, rx = 0.48 + Math.sin(t * 0.31) * 0.12;
    const proj = (x, y, z) => {
      // x=R, y=G, z=B
      const X = (x - 0.5) * 2, Y = (y - 0.5) * 2, Z = (z - 0.5) * 2;
      const X1 = X * Math.cos(ry) + Z * Math.sin(ry);
      const Z1 = -X * Math.sin(ry) + Z * Math.cos(ry);
      const Y2 = Y * Math.cos(rx) - Z1 * Math.sin(rx);
      const Z2 = Y * Math.sin(rx) + Z1 * Math.cos(rx);
      const persp = 1 / (1 - Z2 * 0.16);
      return { x: cx + X1 * size * persp, y: cy - Y2 * size * persp, z: Z2, s: persp };
    };
    const corners = [];
    for (let i = 0; i < 8; i++) {
      const x = (i >> 2) & 1, y = (i >> 1) & 1, z = i & 1;
      corners.push({ x, y, z, ...proj(x, y, z), col: `rgb(${x * 255},${y * 255},${z * 255})` });
    }
    const edges = [];
    for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) {
      const d = Math.abs(((i >> 2) & 1) - ((j >> 2) & 1)) + Math.abs(((i >> 1) & 1) - ((j >> 1) & 1)) + Math.abs((i & 1) - (j & 1));
      if (d === 1) edges.push([i, j]);
    }
    edges.sort((e1, e2) => ((corners[e1[0]].z + corners[e1[1]].z) - (corners[e2[0]].z + corners[e2[1]].z)));
    const order = corners.map((c, i) => i).sort((i, j) => corners[i].z - corners[j].z);
    const drawn = new Set();
    const drawEdges = (upTo) => {
      for (let k = 0; k < upTo; k++) {
        const [i, j] = edges[k];
        D.line(ctx, corners[i].x, corners[i].y, corners[j].x, corners[j].y, { color: 'rgba(255,255,255,0.26)', lw: 1.6 });
      }
    };
    // arka kenarlar (derinliğe göre önce)
    drawEdges(edges.length);
    // köşe noktaları
    const names = ['K', 'B', 'G', 'C', 'R', 'M', 'Y', 'W'];
    order.forEach((idx) => {
      const c = corners[idx];
      const r = 10 * c.s;
      D.circle(ctx, c.x, c.y, r, { fill: c.col, stroke: 'rgba(255,255,255,0.85)', lw: 1.4 });
      if (idx === 0 || idx === 7) D.text(ctx, names[idx], c.x + (idx === 0 ? -18 : 16), c.y + 4, { size: 11, family: 'mono', weight: 600, color: 'rgba(236,242,251,0.75)', align: idx === 0 ? 'right' : 'left' });
    });
    // eksen etiketleri
    const o = proj(0, 0, 0);
    D.text(ctx, 'siyah (0,0,0)', o.x - 14, o.y - 18, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.55)', align: 'right' });
    const wpt = proj(1, 1, 1);
    D.text(ctx, 'beyaz (255,255,255)', wpt.x + 14, wpt.y + 4, { size: 10.5, family: 'mono', color: 'rgba(236,242,251,0.8)' });
    D.line(ctx, o.x, o.y, proj(1, 0, 0).x, proj(1, 0, 0).y, { color: withAlpha('#ff5d6c', 0.5), lw: 1, dash: [4, 4] });
    // küp içinde canlı nokta (mevcut HSV rengi)
    const hCur = mod(t * 28, 360);
    const rgbCur = hsvToRgb(hCur, 0.72, 0.9);
    const pp = proj(rgbCur[0] / 255, rgbCur[1] / 255, rgbCur[2] / 255);
    D.glowDot(ctx, pp.x, pp.y, 5, '#fff', 14, 1);
    D.text(ctx, 'gri ekseni: R=G=B', 330, 672, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.48)', align: 'center' });
  }

  // Orta: canlı renk örneği
  box(ctx, 614, 168, 386, 522, 'CANLI RENK', { accent: b, sub: 'HSV → RGB' });
  {
    const h = mod(t * 28 + 300, 360), s = 0.72, v = 0.9;
    const rgb = hsvToRgb(h, s, v);
    D.roundRect(ctx, 644, 212, 326, 170, 18);
    ctx.save(); ctx.shadowColor = `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`; ctx.shadowBlur = 34; ctx.fillStyle = `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`; ctx.fill(); ctx.restore();
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1.5; ctx.stroke();
    // HSV barları
    const rows = [
      { l: 'H (ton)', val: h, max: 360, txt: `${Math.round(h)}°`, c: null, hue: true },
      { l: 'S (doygunluk)', val: s, max: 1, txt: `${Math.round(s * 100)}%`, c: PAL.pink },
      { l: 'V (değer)', val: v, max: 1, txt: `${Math.round(v * 100)}%`, c: PAL.blue },
    ];
    rows.forEach((r, i) => {
      const y = 418 + i * 46;
      D.text(ctx, r.l, 648, y, { size: 11.5, family: 'mono', weight: 600, color: 'rgba(224,235,249,0.8)' });
      D.text(ctx, r.txt, 968, y, { size: 12, family: 'mono', weight: 600, color: a, align: 'right' });
      if (r.hue) {
        for (let k = 0; k < 60; k++) {
          const [rr, gg, bb] = hsvToRgb(k * 6, 0.85, 0.95);
          ctx.fillStyle = `rgb(${rr},${gg},${bb})`;
          ctx.fillRect(648 + (k / 60) * 320, y + 10, 320 / 60 + 0.5, 10);
        }
      } else {
        D.roundRect(ctx, 648, y + 10, 320, 10, 5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
        D.roundRect(ctx, 648, y + 10, 320 * (r.val / r.max), 10, 5); ctx.fillStyle = r.c; ctx.fill();
      }
      const knobX = 648 + (r.val / r.max) * 320;
      D.circle(ctx, knobX, y + 15, 6, { fill: '#fff', stroke: 'rgba(0,0,0,0.35)', lw: 1.5 });
    });
    // RGB değerleri
    D.text(ctx, `RGB (${rgb[0]}, ${rgb[1]}, ${rgb[2]})`, 648, 594, { size: 17, family: 'mono', weight: 600, color: '#f5f8fd' });
    D.text(ctx, `HSV (${Math.round(h)}°, ${Math.round(s * 100)}%, ${Math.round(v * 100)}%)`, 648, 622, { size: 13, family: 'mono', color: b });
    D.text(ctx, 'S = Δ/V,  V = max(R,G,B),  Δ = max − min', 648, 652, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.52)' });
  }

  // Sağ: ton–doygunluk diski ve formül
  box(ctx, 1024, 168, 506, 522, 'TON–DOYGUNLUK DİSKİ', { accent: a, sub: 'V = 0,90 düzleminde' });
  {
    const cx = 1277, cy = 370, R = 150;
    // renk diski: her yarım açı için dilim
    const seg = 120;
    for (let i = 0; i < seg; i++) {
      const h0 = (i / seg) * 360, h1 = ((i + 1) / seg) * 360;
      const a0 = ((h0 - 90) * Math.PI) / 180, a1 = ((h1 - 90) * Math.PI) / 180;
      const [rr, gg, bb] = hsvToRgb((h0 + h1) / 2, 0.86, 0.92);
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, a0, a1 + 0.012); ctx.closePath();
      ctx.fillStyle = `rgb(${rr},${gg},${bb})`; ctx.globalAlpha = 0.82; ctx.fill(); ctx.globalAlpha = 1;
    }
    // merkeze doğru beyaz gradyan
    const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
    rg.addColorStop(0, 'rgba(255,255,255,0.92)'); rg.addColorStop(0.45, 'rgba(255,255,255,0.35)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fillStyle = rg; ctx.fill(); ctx.restore();
    D.circle(ctx, cx, cy, R, { stroke: 'rgba(255,255,255,0.35)', lw: 1.6 });
    const hCur = mod(t * 28 + 300, 360), sCur = 0.72;
    const ang = ((hCur - 90) * Math.PI) / 180;
    const px = cx + Math.cos(ang) * R * sCur, py = cy + Math.sin(ang) * R * sCur;
    D.line(ctx, cx, cy, px, py, { color: 'rgba(255,255,255,0.6)', lw: 1.4, dash: [4, 4] });
    D.glowDot(ctx, px, py, 6, '#fff', 14, 1);
    D.circle(ctx, px, py, 10 + 2 * Math.sin(t * 4), { stroke: '#fff', lw: 1.5 });
    D.tag(ctx, px + 14, py - 12, `${Math.round(hCur)}° · S %${Math.round(sCur * 100)}`, { color: '#081018', bg: '#fff', size: 10.5, weight: 700, padX: 6, padY: 4, r: 6 });
    D.text(ctx, 'ton (H) açıdır · doygunluk merkeze uzaklıktır', cx, 560, { size: 11, family: 'mono', color: 'rgba(204,220,242,0.58)', align: 'center' });
    D.text(ctx, 'merkez: S = 0 (gri)   çember: S = 1 (saf ton)', cx, 584, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.45)', align: 'center' });
    D.paragraph(ctx, 'RGB’de ışık değişince üç kanal birlikte kayar. HSV’de ton ayrı bir eksen olduğundan “kırmızı nesneyi seç” gibi işler kolaylaşır.', 1050, 620, 452, { size: 13, weight: 500, color: PAL.muted, lh: 1.5, maxLines: 3 });
  }
  footerNote(ctx, E, 'Dönüşüm tersinirdir (Δ=0 hariç). HSV algısal olarak tam düzgün değildir; CIELAB bu amaçla tasarlanmıştır.');
}

// ===========================================================================
// Sahne 3 — Gama ve İnsan Gözü
// ===========================================================================
function s3(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Gama ve İnsan Gözü', 'Kodlanmış piksel değeri ile doğrusal ışık aynı şey değildir: γ ≈ 2,2 köprüsü.');
  box(ctx, 70, 168, 700, 500, 'sRGB AKTARIM EĞRİSİ', { accent: a, sub: 'kodlanmış değer ↔ doğrusal ışık' });
  {
    const px = 124, py = 226, pw = 590, ph = 360;
    // ızgara
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
    for (let i = 1; i <= 4; i++) { const gx = px + (pw * i) / 4, gy = py + (ph * i) / 4; ctx.beginPath(); ctx.moveTo(gx, py); ctx.lineTo(gx, py + ph); ctx.stroke(); ctx.beginPath(); ctx.moveTo(px, gy); ctx.lineTo(px + pw, gy); ctx.stroke(); }
    ctx.restore();
    D.line(ctx, px, py + ph, px + pw, py + ph, { color: 'rgba(255,255,255,0.26)', lw: 1.4 });
    D.line(ctx, px, py, px, py + ph, { color: 'rgba(255,255,255,0.26)', lw: 1.4 });
    // eğriler: x doğrusal ışık L, y kodlanmış C
    D.plot(ctx, (L) => -(L), { x: px, y: py + ph, w: pw, amp: ph, color: 'rgba(255,255,255,0.28)', lw: 1.6, dash: [5, 6], samples: 20 });
    D.plot(ctx, (L) => -Math.pow(L, 1 / 2.2), { x: px, y: py + ph, w: pw, amp: ph, color: b, lw: 2.4, samples: 140 });
    D.plot(ctx, (L) => -(L <= 0.0031308 ? 12.92 * L : 1.055 * Math.pow(L, 1 / 2.4) - 0.055), { x: px, y: py + ph, w: pw, amp: ph, color: a, lw: 3, samples: 160, glow: 12 });
    const Lm = T.pulse(t, 0.5) * 0.96;
    const Cm = Lm <= 0.0031308 ? 12.92 * Lm : 1.055 * Math.pow(Lm, 1 / 2.4) - 0.055;
    const mx = px + Lm * pw, my = py + ph - Cm * ph;
    D.line(ctx, mx, my, mx, py + ph, { color: withAlpha(PAL.amber, 0.5), lw: 1.2, dash: [3, 4] });
    D.line(ctx, px, my, mx, my, { color: withAlpha(PAL.amber, 0.35), lw: 1.2, dash: [3, 4] });
    D.glowDot(ctx, mx, my, 5, '#fff', 14, 1);
    D.text(ctx, `L = ${Lm.toFixed(2)} → C = ${Cm.toFixed(3)} (8 bit: ${Math.round(Cm * 255)})`, px + 18, py + 28, { size: 14, family: 'mono', weight: 600, color: PAL.amber });
    D.text(ctx, 'doğrusal ışık L →', px + pw, py + ph + 30, { size: 11.5, family: 'mono', color: 'rgba(204,220,242,0.55)', align: 'right' });
    D.text(ctx, 'kodlanmış C', px - 12, py + 12, { size: 11.5, family: 'mono', color: 'rgba(204,220,242,0.55)', align: 'right' });
    // efsane
    const lx = px + 18, ly = py + 66;
    D.line(ctx, lx, ly, lx + 26, ly, { color: 'rgba(255,255,255,0.4)', lw: 1.6, dash: [5, 5] }); D.text(ctx, 'doğrusal (γ=1)', lx + 34, ly + 4, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.65)' });
    D.line(ctx, lx, ly + 22, lx + 26, ly + 22, { color: b, lw: 2.4 }); D.text(ctx, 'C = L^(1/2,2)', lx + 34, ly + 26, { size: 11, family: 'mono', color: b });
    D.line(ctx, lx, ly + 44, lx + 26, ly + 44, { color: a, lw: 2.8 }); D.text(ctx, 'sRGB (parça-doğrusal)', lx + 34, ly + 48, { size: 11, family: 'mono', color: a });
  }
  // Sağ: gerçek görsel üzerinde gama
  const imDark = procThumb('gam22', 'img/samples/earth.webp', 96, (rgba, w, h) => I.transformRGBA(rgba, w, h, { gamma: 2.2 }));
  const imOrig = procThumb('gam1', 'img/samples/earth.webp', 96, (rgba, w, h) => I.transformRGBA(rgba, w, h, { gamma: 1 }));
  const imBright = procThumb('gam045', 'img/samples/earth.webp', 96, (rgba, w, h) => I.transformRGBA(rgba, w, h, { gamma: 0.45 }));
  const cards = [
    { cv: imOrig, t: 'ÖZGÜN (sRGB)', s: 'kodlanmış haliyle', c: b },
    { cv: imBright, t: 'γ = 0,45', s: 'koyu tonlar açılır', c: a },
    { cv: imDark, t: 'γ = 2,2', s: 'görüntü koyulaşır', c: PAL.violet },
  ];
  cards.forEach((c, i) => {
    const x = 796 + i * 246;
    box(ctx, x, 168, 232, 320, null, { r: 16 });
    if (c.cv) drawCv(ctx, c.cv, x + 14, 184, 204, 204, { r: 10, fit: 'cover' });
    D.text(ctx, c.t, x + 14, 424, { size: 11.5, family: 'mono', weight: 600, color: c.c });
    D.text(ctx, c.s, x + 14, 446, { size: 10.5, family: 'mono', color: 'rgba(204,220,242,0.55)' });
    D.text(ctx, `s = 255·(r/255)^γ`, x + 14, 470, { size: 10.2, family: 'mono', color: 'rgba(204,220,242,0.42)' });
  });
  // Sağ alt: kodlanmış ortalama vs doğrusal ortalama
  box(ctx, 764, 504, 766, 164, 'NEDEN ÖNEMLİ?', { accent: PAL.amber, sub: 'ortalama doğrusal ışıkta alınır' });
  {
    const encAvg = 0.4, linOfEncAvg = Math.pow(encAvg, 2.2);
    const linAvg = (Math.pow(0.2, 2.2) + Math.pow(0.6, 2.2)) / 2;
    const bx = 792, by = 552, bw = 330;
    D.text(ctx, 'Kodlanmış ortalama: (0,2 + 0,6)/2 = 0,40', bx, by + 4, { size: 12, family: 'mono', color: 'rgba(224,235,249,0.8)' });
    D.roundRect(ctx, bx, by + 14, bw, 14, 7); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, bx, by + 14, bw * linOfEncAvg / 0.4, 14, 7); ctx.fillStyle = PAL.red; ctx.fill();
    D.text(ctx, `→ doğrusal ${linOfEncAvg.toFixed(3)} (koyu taraf fazla ağırlıklı)`, bx + bw + 14, by + 26, { size: 11.5, family: 'mono', color: PAL.red });
    D.text(ctx, 'Doğrusal ortalama: (0,2²·² + 0,6²·²)/2 = 0,177', bx, by + 66, { size: 12, family: 'mono', color: 'rgba(224,235,249,0.8)' });
    D.roundRect(ctx, bx, by + 76, bw, 14, 7); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, bx, by + 76, bw * linAvg / 0.4, 14, 7); ctx.fillStyle = b; ctx.fill();
    D.text(ctx, `→ kodlanmış ${Math.pow(linAvg, 1 / 2.2).toFixed(3)} (fiziksel olarak doğru)`, bx + bw + 14, by + 88, { size: 11.5, family: 'mono', color: b });
    const sweep = bx + mod(t * 0.25, 1) * bw;
    D.line(ctx, sweep, by + 10, sweep, by + 94, { color: withAlpha(PAL.amber, 0.45), lw: 1.2, dash: [4, 4] });
  }
  footerNote(ctx, E, 'Bulanıklaştırma, ortalama ve ışık toplama işlemleri doğrusal ışıkta yapılmalıdır; aksi halde koyu tonlar şişer.');
}

// ===========================================================================
// Sahne 4 — Uzamsal ve Frekans Dünyası
// ===========================================================================
function s4(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Uzamsal ve Frekans Dünyası', 'Aynı görüntüye iki gözlükle bakın: piksellerin komşuluğu ve iki boyutlu dalgaların toplamı.');
  const src = thumb('img/samples/delta.webp', 96);
  const blurCv = procThumb('lp_delta', 'img/samples/delta.webp', 96, (rgba, w, h, gray) => {
    const sm = I.convolveChannel(gray, w, h, I.gaussKernel(7, 1.7), 7, { padding: 'replicate' });
    return I.grayToRgb(sm, w, h);
  });
  const highCv = procThumb('hp_delta', 'img/samples/delta.webp', 96, (rgba, w, h, gray) => {
    const sm = I.convolveChannel(gray, w, h, I.gaussKernel(7, 1.7), 7, { padding: 'replicate' });
    const out = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) out[i] = I.clamp255(128 + (gray[i] - sm[i]) * 3.2);
    return I.grayToRgb(out, w, h);
  });
  const panels = [
    { cv: src?.canvas, title: 'UZAMSAL ALAN', sub: 'pikseller · kenarlar · dokular', c: a },
    { cv: blurCv, title: 'ALÇAK FREKANS', sub: 'yavaş değişen biçim + ışık', c: b },
    { cv: highCv, title: 'YÜKSEK FREKANS', sub: 'ince ayrıntı + gürültü', c: PAL.amber },
  ];
  panels.forEach((p, i) => {
    const x = 70 + i * 288;
    box(ctx, x, 168, 268, 356, p.title, { accent: p.c, sub: p.sub });
    if (p.cv) drawCv(ctx, p.cv, x + 14, 212, 240, 240, { r: 10, fit: 'cover', smooth: i === 0 });
    D.text(ctx, i === 0 ? 'Görüntü = düşük + yüksek frekanslar' : i === 1 ? 'Fourier: merkeze yakın bileşenler' : 'Fourier: merkezden uzak bileşenler', x + 14, 490, { size: 10.5, family: 'mono', color: i === 0 ? 'rgba(214,228,246,0.7)' : p.c });
    if (i > 0) {
      for (let k = 0; k < 3; k++) {
        const s = mod(t * 0.35 + k / 3, 1);
        D.glowDot(ctx, x - 10 + s * 18, 360 + Math.sin(k * 2 + t) * 12, 3, p.c, 10, Math.sin(s * Math.PI));
      }
    }
  });

  // Sağ: 2B sinüzoid galerisi
  box(ctx, 952, 168, 578, 356, 'İKİ BOYUTLU SİNÜZOİDLER', { accent: a, sub: 'cos(2π(fx·x + fy·y) − wt)' });
  const patterns = [
    { fx: 1, fy: 0, l: 'fx = 1, fy = 0 (düşey şerit)' },
    { fx: 0, fy: 2, l: 'fx = 0, fy = 2 (yatay şerit)' },
    { fx: 2, fy: 1, l: 'fx = 2, fy = 1 (eğik)' },
    { fx: 3, fy: 3, l: 'fx = 3, fy = 3 (ince dama)' },
  ];
  patterns.forEach((p, idx) => {
    const px = 972 + (idx % 2) * 282, py = 214 + Math.floor(idx / 2) * 146;
    const pw = 250, ph = 104;
    const cv = idx === 3 ? 'rgba(6,10,18,0.9)' : 'rgba(6,10,18,0.9)';
    D.roundRect(ctx, px, py, pw, ph, 10); ctx.fillStyle = cv; ctx.fill();
    ctx.save(); D.roundRect(ctx, px, py, pw, ph, 10); ctx.clip();
    const cell = 5;
    for (let y = 0; y < ph; y += cell) {
      for (let x = 0; x < pw; x += cell) {
        const u = x / pw, v = y / ph;
        const val = Math.cos(TAU * (p.fx * u + p.fy * v) - t * 1.6 + idx);
        const c = val > 0 ? D.mix('#1a2440', idx % 2 ? a : b, val) : D.mix('#0b1020', '#3b4a6b', -val * 0.5);
        ctx.fillStyle = c; ctx.fillRect(px + x, py + y, cell, cell);
      }
    }
    ctx.restore();
    D.roundRect(ctx, px, py, pw, ph, 10); ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 1; ctx.stroke();
    D.text(ctx, p.l, px + pw / 2, py + ph + 20, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(220,232,248,0.76)', align: 'center' });
  });

  // Sol alt: 1B harmonik sentez
  box(ctx, 70, 540, 840, 160, 'HER GÖRÜNTÜ SİNÜZOİDLERİN TOPLAMIDIR', { accent: b, sub: 'Fourier dönüşümü katsayıları bulur' });
  {
    const px = 100, py = 596, pw = 760, ph = 72, yc = py + ph / 2;
    D.line(ctx, px, yc, px + pw, yc, { color: 'rgba(255,255,255,0.12)', lw: 1 });
    const comps = [{ k: 1, amp: 0.5, c: withAlpha(b, 0.45) }, { k: 3, amp: 0.28, c: withAlpha(a, 0.45) }, { k: 5, amp: 0.16, c: withAlpha(PAL.amber, 0.45) }];
    comps.forEach((c, i) => D.plot(ctx, (u) => Math.sin(TAU * (c.k * u) - t * (1.2 + i * 0.5)) * c.amp, { x: px, y: yc, w: pw, amp: ph, color: c.c, lw: 1.6, samples: 200 }));
    D.plot(ctx, (u) => comps.reduce((s, c, i) => s + Math.sin(TAU * (c.k * u) - t * (1.2 + i * 0.5)) * c.amp, 0), { x: px, y: yc, w: pw, amp: ph, color: '#f5f8fd', lw: 2.6, glow: 12, samples: 260 });
    D.text(ctx, '≈ ∑ A_k·sin(2π f_k x − φ_k)', 100, 682, { size: 11.5, family: 'mono', color: 'rgba(214,228,246,0.7)' });
    D.text(ctx, 'alçak f → biçim · yüksek f → kenar, doku, gürültü', 880, 682, { size: 11, family: 'mono', color: 'rgba(204,220,242,0.55)', align: 'right' });
  }

  // Sağ alt: özet
  box(ctx, 952, 540, 578, 160, null, { fill: 'rgba(8,14,26,0.72)', r: 18 });
  D.text(ctx, 'İKİ GÖZLÜK, TEK GERÇEK', 972, 574, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.4 });
  D.paragraph(ctx, 'Uzamsal alanda konvolüsyon = frekans alanında çarpma. Sonraki bölümlerde bu ikiliği hem filtrelerde hem de sıkıştırmada kullanacağız.', 972, 600, 538, { size: 13.5, weight: 500, color: PAL.muted, lh: 1.5, maxLines: 3 });
  D.text(ctx, 'FFT maliyeti: DFT O(N⁴) → FFT O(N² log N)', 972, 676, { size: 11, family: 'mono', color: b });
  footerNote(ctx, E, 'Gerçek Lena Deltası (Landsat, kamu malı) görüntüsü Gauss bulanıklaştırma ve yüksek geçiren fark ile işlendi.');
}

export function renderCh01(E) {
  E.backdrop();
  if (E.sc === 0) s1(E);
  else if (E.sc === 1) s2(E);
  else if (E.sc === 2) s3(E);
  else s4(E);
}
