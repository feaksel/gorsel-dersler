// Bölüm 00 — Neden Sertifikasyon? (3 sahne)
import * as D from '../engine/draw.js';
import { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand, ep, bez, flow, arrowFlow, hudCard, nodeBox, photoPanel, checkDot, sweep, planeSilhouette } from './kit.js';

const A = '#d6c7a1', G = '#f6b64e', B = '#7fb8ff', GD = '#6ee7a8', BD = '#ff7a6b', V = '#b8a5ff';

function scopeMini(ctx, x, y, w, h, u, color = G) {
  const a = ep(u, 0.08, 0.18);
  D.panel(ctx, x, y, w, h, { fill: 'rgba(246,182,78,0.07)', stroke: withAlpha(color, 0.34), r: 14, alpha: a });
  D.roundRect(ctx, x, y + 10, 4, h - 20, 2); ctx.fillStyle = withAlpha(color, 0.9 * a); ctx.fill();
  D.text(ctx, 'KAPSAM UYARISI', x + 18, y + 28, { size: 10.4, family: 'mono', weight: 700, color: color, ls: 1, alpha: a });
  D.paragraph(ctx, 'İçerik eğitim ve farkındalık amaçlıdır; resmî sertifikasyon eğitimi veya onaylı prosedür yerine geçmez. Sürümler ve seviyeler güncel yayınlarla doğrulanmalıdır.', x + 18, y + 50, w - 34, { size: 12.2, color: 'rgba(232,238,248,0.8)', lh: 1.48, maxLines: 4, alpha: a });
}

// ===========================================================================
// SAHNE 1 — Uçuşa Elverişlilik Nedir?
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b, W } = E;
  E.header('Uçuşa Elverişlilik Nedir?', 'Tasarım uygunluğu, üretim uygunluğu ve sürekli bakımın çarpımı: kanıt zinciri.');
  const s1 = ep(u, 0.03, 0.14), s2 = ep(u, 0.16, 0.28), s3 = ep(u, 0.3, 0.42);

  // Sol: gerçek fotoğraf + kapsam uyarısı
  photoPanel(ctx, 'img/history/wright-flyer.webp', 80, 186, 360, 238, t, {
    accent: b, badge: '1903 · İLK UÇUŞ', caption: 'Wright Flyer, 17 Aralık 1903 · Wikimedia Commons · Public domain', alpha: ep(u, 0.02, 0.1), alignY: 0.42,
  });
  // köşe tarama ışığı
  sweep(ctx, 80, 186, 360, 238, t, b, 0.1);
  scopeMini(ctx, 80, 446, 360, 150, u);

  // Sol alt: dönen rozet + hava aracı
  const rx = 260, ry = 676;
  ctx.save(); ctx.translate(rx, ry);
  ctx.rotate(t * 0.35);
  for (let i = 0; i < 24; i++) {
    const ang = (i / 24) * TAU;
    ctx.strokeStyle = withAlpha(b, i % 3 === 0 ? 0.5 : 0.22); ctx.lineWidth = i % 3 === 0 ? 2 : 1.2;
    ctx.beginPath(); ctx.moveTo(Math.cos(ang) * 40, Math.sin(ang) * 40); ctx.lineTo(Math.cos(ang) * (i % 3 === 0 ? 49 : 45), Math.sin(ang) * (i % 3 === 0 ? 49 : 45)); ctx.stroke();
  }
  ctx.restore();
  D.circle(ctx, rx, ry, 36, { fill: 'rgba(8,13,24,0.9)', stroke: withAlpha(b, 0.65), lw: 2 });
  D.text(ctx, '✓', rx, ry + 9, { size: 30, family: 'body', weight: 700, color: b, align: 'center' });
  D.text(ctx, 'UÇUŞA ELVERİŞLİ', rx + 66, ry - 4, { size: 13, family: 'mono', weight: 700, color: b, ls: 0.9 });
  D.text(ctx, 'tasarım × üretim × bakım', rx + 66, ry + 16, { size: 11.4, family: 'mono', color: 'rgba(210,224,244,0.62)' });

  // Sağ üst: üç sütun
  const pillars = [
    { k: 'TASARIM UYGUNLUĞU', v: 'Tip sertifikası (TC)', s: 'Modelin tasarımı kuralları karşılar', c: b, on: s1 },
    { k: 'ÜRETİM UYGUNLUĞU', v: 'Üretim sertifikası', s: 'Her birim onaylı tasarımla aynıdır', c: GD, on: s2 },
    { k: 'SÜREKLİ UYGUNLUK', v: 'Bakım + denetim + kayıt', s: 'Uçağın ömrü boyunca sürer', c: V, on: s3 },
  ];
  const px0 = 482, pw = 318, pg = 26, py = 186, ph = 142;
  pillars.forEach((p, i) => {
    const x = px0 + i * (pw + pg);
    const on = 0.35 + 0.65 * p.on;
    D.panel(ctx, x, py, pw, ph, { fill: D.mix('#08101c', p.c, 0.08 * p.on), stroke: withAlpha(p.c, 0.16 + 0.45 * p.on), r: 16, lw: 1.3 + p.on * 0.8, alpha: 0.45 + 0.55 * p.on });
    D.roundRect(ctx, x + 18, py + 18, 42, 5, 2.5); ctx.fillStyle = withAlpha(p.c, on); ctx.fill();
    D.text(ctx, `0${i + 1} · ${p.k}`, x + 18, py + 44, { size: 10.6, family: 'mono', weight: 700, color: p.c, ls: 0.8, alpha: on });
    D.text(ctx, p.v, x + 18, py + 80, { size: 21, family: 'display', weight: 600, color: '#f5f9fe', maxWidth: pw - 36, alpha: on });
    D.text(ctx, p.s, x + 18, py + 108, { size: 11.8, family: 'body', color: 'rgba(212,228,247,0.68)', maxWidth: pw - 36, alpha: on });
    // animasyonlu dolgu çizgisi
    const fw = (pw - 36) * (0.25 + 0.75 * p.on) * (0.96 + 0.04 * Math.sin(t * 2 + i));
    D.roundRect(ctx, x + 18, py + ph - 16, pw - 36, 4, 2); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, x + 18, py + ph - 16, fw, 4, 2); ctx.fillStyle = withAlpha(p.c, 0.85); ctx.fill();
    if (i < 2) {
      const ax = x + pw + 4, ay = py + ph / 2;
      arrowFlow(ctx, ax, ay, ax + pg - 8, ay, t, { color: a, lw: 1.8, count: 2, speed: 0.4, size: 2.6, head: 7 });
    }
  });

  // Orta: kanıt zinciri
  const chain = ['İDDİA', 'GEREKSİNİM', 'TASARIM', 'TEST', 'ONAY'];
  const cy = 410, cw = 176, cg = 36, cx0 = 482;
  const activeN = Math.min(4, Math.floor(prog(u, 0.1, 0.86) * 5));
  chain.forEach((c, i) => {
    const x = cx0 + i * (cw + cg);
    const on = i <= activeN;
    const col = i === 4 ? GD : i === 3 ? V : b;
    nodeBox(ctx, x, cy, cw, 66, c, { color: col, active: on ? 0.9 : 0.1, sub: i === 4 ? 'Yetkili otorite' : ['Ne iddia ediyoruz?', 'Ölçülebilir ifade', 'Mimari + kod', 'Doğrulama kanıtı'][i], alpha: on ? 1 : 0.5 });
    if (i < 4) {
      D.arrow(ctx, x + cw + 4, cy + 33, x + cw + cg - 6, cy + 33, { color: withAlpha(col, 0.7), lw: 2, head: 8, alpha: on ? 1 : 0.3 });
      flow(ctx, [[x + cw + 4, cy + 33], [x + cw + cg - 6, cy + 33]], t, { color: col, count: 2, speed: 0.4, size: 2.8, base: 0, alpha: on ? 1 : 0.25, offset: i * 0.2 });
    }
  });

  // Alt: denklem kartı
  const ey = 540, ew = 1014, eh = 142;
  D.panel(ctx, 482, ey, ew, eh, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(a, 0.24), r: 18 });
  D.text(ctx, 'UÇUŞA ELVERİŞLİLİK DENKLEMİ', 506, ey + 28, { size: 10.6, family: 'mono', weight: 700, color: a, ls: 1 });
  const eq = ['TASARIM', 'ÜRETİM', 'SÜREKLİ BAKIM'];
  const eqCols = [b, GD, V];
  eq.forEach((s, i) => {
    const x = 510 + i * 304;
    D.text(ctx, s, x, ey + 84, { size: 30, family: 'display', weight: 600, color: eqCols[i], shadow: { color: withAlpha(eqCols[i], 0.4), blur: 14, y: 0 } });
    if (i < 2) {
      const p = 0.7 + 0.3 * Math.sin(t * 2.6 + i);
      D.text(ctx, '×', x + 254, ey + 84, { size: 30, family: 'display', weight: 600, color: withAlpha('#fff', 0.5 + 0.4 * p), align: 'center' });
    }
  });
  D.text(ctx, 'Bileşenlerden biri sıfırsa sonuç sıfırdır; sertifikasyon üçünü birlikte kanıtlar.', 510, ey + 122, { size: 13.2, family: 'body', color: 'rgba(218,232,248,0.72)' });
  // akan denklem çizgisi
  flow(ctx, [[506, ey + eh - 1], [506 + (ew - 48) * ep(u, 0.25, 0.75), ey + eh - 1]], t, { color: b, count: 5, speed: 0.3, size: 3, lw: 2.2 });
}

// ===========================================================================
// SAHNE 2 — Neden Kanıt Zinciri?
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Neden Kanıt Zinciri?', 'Sertifikasyon bir sınav değil, yaşam döngüsü boyunca biriken kanıt dosyasıdır.');
  const pillars = [
    { t: 'GEREKSİNİM &\nGÜVENLİK', s: 'ARP4754A · ARP4761A', d: 'Doğru hedef, doğru DAL', c: G, ik: 'target' },
    { t: 'TASARIM\nGÜVENCESİ', s: 'DO-178C · DO-254', d: 'Yazılım + donanım kanıtı', c: B, ik: 'shield' },
    { t: 'ÇEVRESEL\nKALİFİKASYON', s: 'DO-160G', d: 'Sıcaklık · titreşim · EMC', c: V, ik: 'wave' },
    { t: 'KURULUM &\nKABLAJ', s: 'EWIS · 14 CFR 25.1701', d: 'Ayrım, tanımlama, bakım', c: GD, ik: 'network' },
    { t: 'KONFİGÜRASYON\n& VERİ', s: 'CM · İzlenebilirlik', d: 'Hangi sürüm? Hangi kanıt?', c: '#ff9f7a', ik: 'layers' },
  ];
  const x0 = 80, cw = 264, gap = 20, top = 188, ch = 312;
  const active = Math.floor(prog(u, 0.06, 0.78) * 5);
  pillars.forEach((p, i) => {
    const x = x0 + i * (cw + gap);
    const on = i <= active;
    const pulse = i === active ? 0.65 + 0.35 * Math.sin(t * 3.2) : 0;
    D.panel(ctx, x, top, cw, ch, {
      fill: D.mix('#08101c', p.c, on ? 0.09 : 0.02),
      stroke: withAlpha(p.c, on ? 0.4 + 0.25 * pulse : 0.14), r: 18, lw: on ? 1.8 : 1.1, alpha: on ? 1 : 0.6,
    });
    D.text(ctx, `0${i + 1}`, x + 18, top + 34, { size: 12, family: 'mono', weight: 700, color: withAlpha(p.c, on ? 1 : 0.45), ls: 1 });
    // ikon grafiği
    const ix = x + cw - 50, iy = top + 42;
    D.circle(ctx, ix, iy, 23, { fill: withAlpha(p.c, on ? 0.14 : 0.04), stroke: withAlpha(p.c, on ? 0.6 : 0.2), lw: 1.5 });
    if (i === 0) { D.circle(ctx, ix, iy, 10, { stroke: withAlpha(p.c, 0.8), lw: 1.8 }); D.circle(ctx, ix, iy, 3, { fill: p.c }); }
    else if (i === 1) { D.roundRect(ctx, ix - 10, iy - 11, 20, 22, 5); ctx.strokeStyle = withAlpha(p.c, 0.85); ctx.lineWidth = 1.8; ctx.stroke(); D.text(ctx, '✓', ix, iy + 4, { size: 12, family: 'body', weight: 700, color: p.c, align: 'center' }); }
    else if (i === 2) { D.plot(ctx, (uu) => Math.sin(uu * TAU * 2 + t * 2), { x: ix - 13, y: iy, w: 26, amp: 8, color: p.c, lw: 1.8, samples: 30 }); }
    else if (i === 3) { for (let k = 0; k < 3; k++) { D.circle(ctx, ix - 9 + k * 9, iy + (k % 2 ? -5 : 5), 3.4, { fill: p.c }); } D.line(ctx, ix - 9, iy + 5, ix + 9, iy - 5, { color: withAlpha(p.c, 0.6), lw: 1.4 }); }
    else { D.roundRect(ctx, ix - 10, iy - 10, 20, 7, 2); ctx.strokeStyle = withAlpha(p.c, 0.85); ctx.lineWidth = 1.6; ctx.stroke(); D.roundRect(ctx, ix - 10, iy + 2, 20, 7, 2); ctx.stroke(); }
    // başlık (çok satırlı)
    p.t.split('\n').forEach((line, li) => {
      D.text(ctx, line, x + 18, top + 96 + li * 28, { size: 23, family: 'display', weight: 600, color: on ? '#f5f9fe' : 'rgba(234,242,252,0.55)', maxWidth: cw - 34 });
    });
    D.text(ctx, p.s, x + 18, top + 170, { size: 11.4, family: 'mono', weight: 600, color: withAlpha(p.c, on ? 0.9 : 0.5), maxWidth: cw - 30 });
    D.text(ctx, p.d, x + 18, top + 194, { size: 12.4, family: 'body', color: 'rgba(214,230,248,0.72)', maxWidth: cw - 30 });
    // kanıt sayacı
    const doneCount = Math.min(3, Math.max(0, Math.round(ep(u, 0.05 + i * 0.1, 0.2 + i * 0.1) * 3)));
    for (let k = 0; k < 3; k++) checkDot(ctx, x + 26 + k * 26, top + 236, 9, k < doneCount && on, p.c, on ? 1 : 0.4);
    D.text(ctx, 'KANIT', x + 106, top + 240, { size: 9.4, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.5)', ls: 0.8 });
    // yukarı akan veri (dikey boru)
    const pipe = [[x + cw / 2, top + ch - 10], [x + cw / 2, top + ch + 18]];
    flow(ctx, pipe, t, { color: p.c, count: on ? 3 : 1, speed: 0.4, size: 3, lw: 2, base: 0.25, alpha: on ? 1 : 0.3, offset: i * 0.13, reverse: true });
    // yukarı çıkan enerji
    if (on) {
      const s = mod(t * 0.35 + i * 0.2, 1);
      D.glowDot(ctx, x + cw / 2, top + ch - s * 36, 3.4, p.c, 12, Math.sin(Math.PI * s) * 0.85);
    }
  });

  // Merkez: yetkili otorite onayı barı
  const by = 540, bh = 96;
  D.panel(ctx, 80, by, 1400, bh, { fill: 'rgba(8,13,24,0.85)', stroke: withAlpha(b, 0.38), r: 18 });
  D.roundRect(ctx, 80, by + 14, 5, bh - 28, 2.5); ctx.fillStyle = b; ctx.fill();
  D.text(ctx, 'YETKİLİ OTORİTE İNCELEMESİ', 108, by + 32, { size: 10.8, family: 'mono', weight: 700, color: b, ls: 1 });
  D.text(ctx, 'Kanıt dosyası: planlar · gereksinimler · testler · analizler · uygunluk özeti', 108, by + 62, { size: 20, family: 'display', weight: 600, color: '#f5f9fe' });
  // sağda dönen onay mührü
  const sx = 1398, sy = by + bh / 2;
  ctx.save(); ctx.translate(sx, sy); ctx.rotate(t * 0.5);
  ctx.strokeStyle = withAlpha(b, 0.55); ctx.lineWidth = 2; ctx.setLineDash([5, 6]);
  ctx.beginPath(); ctx.arc(0, 0, 34, 0, TAU); ctx.stroke(); ctx.restore();
  D.circle(ctx, sx, sy, 26, { fill: withAlpha(b, 0.14), stroke: withAlpha(b, 0.8), lw: 2 });
  D.text(ctx, '✓', sx, sy + 7, { size: 22, family: 'body', weight: 700, color: b, align: 'center' });
  // akan parçacıklar
  flow(ctx, [[100, by + bh - 8], [1360, by + bh - 8]], t, { color: b, count: 7, speed: 0.22, size: 3, lw: 2, progress: 0.9 });

  // Alt: iddia → argüman → kanıt
  const ly = 672;
  const items = [
    ['İDDİA', '“Bu sistem güvenli.”', a],
    ['ARGÜMAN', '“Gereksinimler doğrulandı, testler geçti, kapsama tam.”', B],
    ['KANIT', '“İzlenebilir kayıtlar, sonuçlar ve konfigürasyon.”', GD],
  ];
  items.forEach(([k, v, c], i) => {
    const x = 80 + i * 476, w = 448;
    D.panel(ctx, x, ly, w, 82, { fill: D.mix('#08101c', c, 0.06), stroke: withAlpha(c, 0.28), r: 14 });
    D.text(ctx, k, x + 18, ly + 26, { size: 10.4, family: 'mono', weight: 700, color: c, ls: 1 });
    D.text(ctx, v, x + 18, ly + 56, { size: 16.5, family: 'display', weight: 500, color: '#eef4fc', maxWidth: w - 34 });
    if (i < 2) arrowFlow(ctx, x + w + 4, ly + 41, x + w + 24, ly + 41, t, { color: c, lw: 1.6, count: 1, speed: 0.5, size: 2.4, head: 6 });
  });
}

// ===========================================================================
// SAHNE 3 — Sertifikasyonun Haritası
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Sertifikasyonun Haritası', 'Gereksinimden tip sertifikasına: sekiz duraklı onay yolculuğu.');
  // Sağ üst fotoğraf
  photoPanel(ctx, 'img/history/assembly-line.webp', 1196, 164, 324, 178, t, {
    accent: b, badge: 'ÜRETİM HATTI', caption: 'Airbus A350 montaj hattı, Toulouse · Wikimedia Commons · CC BY-SA 4.0', alpha: ep(u, 0.04, 0.14), alignY: 0.5,
  });
  sweep(ctx, 1196, 164, 324, 178, t, b, 0.1);

  // Rota: 8 düğüm kıvrımlı yol
  const stops = [
    { l: 'ARP4754A', s: 'Sistem + gereksinim', c: a },
    { l: 'ARP4761A', s: 'Güvenlik · FHA/FTA', c: G },
    { l: 'DAL', s: 'FDAL / IDAL · A–E', c: '#ff9f7a' },
    { l: 'DO-178C', s: 'Yazılım · 71/69/62/26', c: B },
    { l: 'DO-254', s: 'FPGA · ASIC · CBA', c: GD },
    { l: 'DO-160G', s: 'Çevre · Böl. 4–26', c: V },
    { l: 'EWIS', s: '14 CFR 25.1701', c: '#9ed36a' },
    { l: 'TSO / ETSO', s: 'Cihaz performansı', c: '#6fd6ff' },
  ];
  const pos = [
    [200, 270], [470, 220], [740, 290], [1000, 230],
    [1000, 500], [740, 555], [470, 495], [200, 545],
  ];
  // yol polyline
  const path = [];
  for (let i = 0; i < pos.length; i++) {
    if (i === 0) { path.push(pos[0]); continue; }
    const [x0, y0] = pos[i - 1], [x1, y1] = pos[i];
    for (let k = 1; k <= 10; k++) path.push([lerp(x0, x1, k / 10), lerp(y0, y1, k / 10)]);
  }
  flow(ctx, path, t, { color: b, count: 7, speed: 0.1, size: 3.4, lw: 2.4, base: 0.26, dash: null, tail: 3 });
  const passed = prog(u, 0.08, 0.8) * 8;
  stops.forEach((s, i) => {
    const [x, y] = pos[i];
    const on = passed >= i + 0.2;
    const isCur = Math.floor(passed) === i;
    const pulse = isCur ? 0.6 + 0.4 * Math.sin(t * 3.5) : 0;
    D.circle(ctx, x, y, 42, { fill: 'rgba(8,13,24,0.94)', stroke: withAlpha(s.c, on ? 0.75 : 0.3), lw: on ? 2.4 : 1.4 });
    if (isCur) D.circle(ctx, x, y, 48 + 4 * pulse, { stroke: withAlpha(s.c, 0.35 * pulse), lw: 1.6 });
    D.text(ctx, `0${i + 1}`, x, y - 8, { size: 10, family: 'mono', weight: 700, color: withAlpha(s.c, on ? 0.9 : 0.45), align: 'center' });
    D.text(ctx, s.l, x, y + 10, { size: 16.4, family: 'display', weight: 700, color: on ? '#f6f9fd' : 'rgba(228,238,252,0.6)', align: 'center' });
    D.text(ctx, s.s, x, y + 62, { size: 11.4, family: 'mono', color: on ? 'rgba(214,230,248,0.72)' : 'rgba(206,222,244,0.42)', align: 'center' });
    if (on) {
      // geçildi işareti
      D.circle(ctx, x + 30, y - 30, 9, { fill: withAlpha(GD, 0.9) });
      D.text(ctx, '✓', x + 30, y - 26, { size: 10, family: 'body', weight: 700, color: '#06110b', align: 'center' });
    }
  });

  // ardından gelen final düğümü (sağ alt)
  const fx = 1310, fy = 520;
  const finOn = passed >= 7.6;
  const fp = finOn ? 0.72 + 0.28 * Math.sin(t * 2.6) : 0;
  D.curveArrow(ctx, [[1004, 500], [1140, 560], [1240, 520]], { color: withAlpha(GD, finOn ? 0.8 : 0.25), lw: 2.4, head: 9 });
  D.panel(ctx, 1236, 440, 286, 158, { fill: withAlpha(GD, finOn ? 0.1 : 0.035), stroke: withAlpha(GD, finOn ? 0.6 + 0.2 * fp : 0.22), r: 18, lw: 1.8 });
  D.text(ctx, 'SON DURAK', 1254, 468, { size: 10, family: 'mono', weight: 700, color: GD, ls: 1 });
  D.text(ctx, 'Tip sertifikası / STC', 1254, 500, { size: 22, family: 'display', weight: 600, color: '#f5f9fe' });
  D.text(ctx, 'Cihaz için TSO / ETSO', 1254, 524, { size: 13, family: 'body', color: 'rgba(214,230,248,0.72)' });
  D.text(ctx, 'Uçak için C of A', 1254, 546, { size: 13, family: 'body', color: 'rgba(214,230,248,0.72)' });
  D.text(ctx, 'Konfigürasyon + izlenebilirlik', 1254, 574, { size: 10.6, family: 'mono', weight: 600, color: withAlpha(GD, 0.9) });

  // Orta alt: CM ve izlenebilirlik şeridi
  const my = 640, mh = 112;
  D.panel(ctx, 80, my, 1400, mh, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(a, 0.24), r: 18 });
  D.text(ctx, 'TÜM YOL BOYUNCA: KONFİGÜRASYON YÖNETİMİ + İZLENEBİLİRLİK MATRİSİ', 104, my + 30, { size: 10.8, family: 'mono', weight: 700, color: a, ls: 1 });
  const nodes = ['GEREKSİNİM', 'TASARIM', 'KOD / DONANIM', 'TEST', 'SONUÇ', 'ONAY'];
  nodes.forEach((n, i) => {
    const x = 104 + i * 228;
    D.panel(ctx, x, my + 46, 194, 44, { fill: withAlpha(b, 0.06), stroke: withAlpha(b, 0.28), r: 10 });
    D.text(ctx, n, x + 97, my + 73, { size: 12.4, family: 'mono', weight: 600, color: '#eef5fd', align: 'center' });
    if (i < nodes.length - 1) {
      arrowFlow(ctx, x + 198, my + 68, x + 224, my + 68, t, { color: b, lw: 1.6, count: 1, speed: 0.45, size: 2.4, head: 6 });
    }
  });
}

export function renderCh00(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else scene3(E);
}
