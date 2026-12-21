// Bölüm 00 — Elektronik Harp Nedir? (3 sahne)
import * as D from '../engine/draw.js';
import { PAL, drawPpi, drawWave, photo, drawAircraft, drawSatellite, pulseAlong, statCard, eqCard, bez } from './eh-helpers.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand } = D;

function scene1(E) {
  const { ctx, t, u, accent, accent2 } = E;
  E.backdrop();
  E.header('Spektrumda Bir Mücadele', 'Görünmez altyapı: aynı elektromanyetik ortamı paylaşan iletişim, seyrüsefer ve radar.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const a1 = appear(u, 0.0, 0.08), a2 = appear(u, 0.12, 0.1), a3 = appear(u, 0.3, 0.12), a4 = appear(u, 0.48, 0.12);

  // Üstte "görünmez altyapı" düğümleri
  const nodes = [
    { l: 'UYDU SEYRÜSEFERİ', s: 'GNSS · zayıf sinyal', x: 190, y: 248, c: cyan, band: 0.26, icon: 'sat' },
    { l: 'HAVA RADARI', s: 'X bandı · darbe', x: 520, y: 222, c: amber, band: 0.56, icon: 'radar' },
    { l: 'UÇAK HABERLEŞMESİ', s: 'VHF / UHF', x: 860, y: 240, c: green, band: 0.36, icon: 'plane' },
    { l: 'HASTANE KABLOSUZU', s: 'ISM · 2,4 GHz', x: 1190, y: 232, c: violet, band: 0.47, icon: 'wave' },
    { l: 'MOBİL ŞEBEKE', s: 'L / S bandı', x: 1450, y: 252, c: red, band: 0.42, icon: 'wave' },
  ];
  nodes.forEach((n, i) => {
    const al = appear(u, 0.02 + i * 0.05, 0.09);
    const bob = Math.sin(t * 1.3 + i) * 3;
    const x = n.x, y = n.y + bob;
    D.panel(ctx, x - 102, y - 42, 204, 76, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(n.c, 0.34), r: 14, alpha: al });
    D.circle(ctx, x - 74, y - 16, 12, { fill: withAlpha(n.c, 0.16), stroke: withAlpha(n.c, 0.6), lw: 1.5, alpha: al });
    if (n.icon === 'sat') drawSatellite(ctx, x - 74, y - 16, 0.17, n.c, { alpha: al });
    else if (n.icon === 'plane') drawAircraft(ctx, x - 74, y - 16, 0.22, n.c, { alpha: al, rot: -0.1 });
    else if (n.icon === 'radar') D.circle(ctx, x - 74, y - 16, 6, { stroke: n.c, lw: 1.6, alpha: al });
    else drawWave(ctx, x - 88, y - 16, 28, 6, t, { color: n.c, cycles: 1.5, lw: 1.5, alpha: al });
    D.text(ctx, n.l, x - 54, y - 18, { size: 10.2, family: 'mono', weight: 600, color: n.c, alpha: al, maxWidth: 148 });
    D.text(ctx, n.s, x - 54, y + 2, { size: 9.6, family: 'mono', color: 'rgba(212,226,246,0.62)', alpha: al, maxWidth: 148 });
    // sinyal bağı (spektruma)
    const p0 = [x, y + 42], p1 = [x, 394], p2 = [70 + n.band * 1460, 440];
    ctx.save();
    ctx.strokeStyle = withAlpha(n.c, 0.16 + 0.12 * Math.sin(t * 2 + i));
    ctx.lineWidth = 1.4; ctx.setLineDash([3, 6]);
    ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();
    ctx.restore();
    pulseAlong(ctx, (s) => [lerp(p0[0], p2[0], s), lerp(p0[1], p2[1], s)], t, { count: 3, speed: 0.4, color: n.c, size: 2.4, alpha: al * 0.8, phase: i * 0.2 });
  });

  // Spektrum şeridi
  const sx = 70, sy = 430, sw = 1460, sh = 188;
  D.panel(ctx, sx, sy, sw, sh, { fill: 'rgba(6,11,21,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: a2 });
  const gx = sx + 32, gw = sw - 64, base = sy + sh - 46;
  const bands = [
    { f0: 0, f1: 0.16, l: 'HF', c: cyan }, { f0: 0.16, f1: 0.28, l: 'VHF', c: cyan }, { f0: 0.28, f1: 0.38, l: 'UHF', c: green },
    { f0: 0.38, f1: 0.47, l: 'L', c: amber }, { f0: 0.47, f1: 0.55, l: 'S', c: amber }, { f0: 0.55, f1: 0.62, l: 'C', c: amber },
    { f0: 0.62, f1: 0.72, l: 'X', c: red }, { f0: 0.72, f1: 0.8, l: 'Ku', c: red }, { f0: 0.8, f1: 0.87, l: 'K', c: violet }, { f0: 0.87, f1: 1, l: 'Ka / mm', c: violet },
  ];
  D.text(ctx, 'ELEKTROMANYETİK SPEKTRUM · ortak, paylaşılan, görünmez altyapı', sx + 22, sy + 25, { size: 11, family: 'mono', weight: 600, color: amber, ls: 1.2, alpha: a2 });
  D.tag(ctx, sx + sw - 20, sy + 22, 'EĞİTİM & FARKINDALIK', { color: '#08120c', bg: green, size: 9.4, align: 'right', weight: 700, alpha: a2 });
  bands.forEach((b, i) => {
    const x1 = gx + b.f0 * gw, x2 = gx + b.f1 * gw;
    ctx.fillStyle = withAlpha(b.c, 0.08 + 0.03 * Math.sin(t * 1.2 + i));
    ctx.fillRect(x1, sy + 48, x2 - x1, sh - 96);
    D.line(ctx, x1, sy + 48, x1, sy + sh - 48, { color: withAlpha(b.c, 0.18), lw: 1 });
    D.text(ctx, b.l, (x1 + x2) / 2, sy + 68, { size: 11, family: 'mono', weight: 600, color: withAlpha(b.c, 0.85), align: 'center' });
  });
  // spektrum sinyalleri (canlı)
  const peaks = [
    { f: 0.26, a: 0.55, c: cyan, w: 0.02 }, { f: 0.42, a: 0.7, c: green, w: 0.012 }, { f: 0.5, a: 0.62, c: amber, w: 0.015 },
    { f: 0.67, a: 0.86 + 0.1 * Math.sin(t * 3), c: red, w: 0.01 }, { f: 0.76, a: 0.64, c: amber, w: 0.014 }, { f: 0.93, a: 0.55, c: violet, w: 0.02 },
    { f: 0.04 + 0.02 * Math.sin(t * 0.7), a: 0.45, c: cyan, w: 0.03 },
  ];
  ctx.save();
  ctx.beginPath(); ctx.rect(gx, sy + 78, gw, sh - 126); ctx.clip();
  // gürültü tabanı
  ctx.beginPath();
  for (let i = 0; i <= 220; i++) {
    const uu = i / 220;
    const yy = base - (6 + 8 * Math.abs(Math.sin(uu * 46 + t * 2.4)) + 10 * rand(i * 1.7 + Math.floor(t * 8) * 0.2)) * a2;
    if (i === 0) ctx.moveTo(gx + uu * gw, yy); else ctx.lineTo(gx + uu * gw, yy);
  }
  ctx.strokeStyle = withAlpha(cyan, 0.32); ctx.lineWidth = 1.2; ctx.stroke();
  // karıştırma bandı (canlı)
  const jamF = 0.61 + 0.08 * Math.sin(t * 0.45);
  const jx1 = gx + (jamF - 0.07) * gw, jx2 = gx + (jamF + 0.07) * gw;
  ctx.fillStyle = withAlpha(amber, 0.13 + 0.04 * Math.sin(t * 6));
  ctx.fillRect(jx1, sy + 82, jx2 - jx1, sh - 136);
  peaks.forEach((pk, idx) => {
    const px = gx + pk.f * gw;
    const amp = pk.a * (0.82 + 0.18 * Math.abs(Math.sin(t * (2.4 + idx * 0.5) + idx)));
    const hgt = amp * 72;
    const g = ctx.createLinearGradient(0, base - hgt, 0, base);
    g.addColorStop(0, withAlpha(pk.c, 0.9)); g.addColorStop(1, withAlpha(pk.c, 0.05));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(px - 14, base);
    ctx.quadraticCurveTo(px - 3, base - hgt * 0.5, px, base - hgt);
    ctx.quadraticCurveTo(px + 3, base - hgt * 0.5, px + 14, base);
    ctx.closePath(); ctx.fill();
    D.glowDot(ctx, px, base - hgt, 2.4, pk.c, 10, 0.9 * a3);
  });
  // akan tarama çizgisi
  const scanX = gx + mod(t * 0.12, 1) * gw;
  D.line(ctx, scanX, sy + 76, scanX, base, { color: withAlpha('#ffffff', 0.22), lw: 1.2 });
  ctx.restore();
  // eksen etiketleri
  [['1 MHz', 0], ['100 MHz', 0.22], ['1 GHz', 0.42], ['10 GHz', 0.64], ['40 GHz', 0.82], ['100+ GHz', 1]].forEach(([lb, p]) => {
    D.text(ctx, lb, gx + p * gw, sy + sh - 20, { size: 9.2, family: 'mono', color: 'rgba(204,220,242,0.5)', align: p === 0 ? 'left' : p === 1 ? 'right' : 'center' });
  });

  // Alt bilgi kartları
  const cards = [
    ['TANIM', 'Elektronik harp, elektromanyetik enerjiyi algılamak, engellemek ve korumak için kullanma bilimidir.', red],
    ['KAPSAM', 'Bu ders yalnızca açık literatür, temel denklemler ve eğitim amaçlı modeller içerir.', amber],
    ['NEDEN ÖNEMLİ', 'Aynı spektrumu paylaşan sivil hizmetler, girişimden doğrudan etkilenir.', green],
  ];
  cards.forEach(([k, v, c], i) => {
    const al = appear(u, 0.34 + i * 0.06, 0.1) * a4;
    const cx0 = 70 + i * 496;
    D.panel(ctx, cx0, 648, 476, 96, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(c, 0.26), r: 15, alpha: al });
    D.roundRect(ctx, cx0 + 14, 662, 4, 68, 2); ctx.fillStyle = withAlpha(c, al); ctx.fill();
    D.text(ctx, k, cx0 + 30, 672, { size: 9.8, family: 'mono', weight: 600, color: c, ls: 1.0, alpha: al });
    D.paragraph(ctx, v, cx0 + 30, 694, 424, { size: 12.4, weight: 500, color: 'rgba(232,240,251,0.86)', lh: 1.45, alpha: al, maxLines: 2 });
  });
  void a1; void drawPpi;
}

function scene2(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.backdrop();
  E.header('ES · EA · EP Üçlüsü', 'Destek dinler ve tanır, taarruz baskılar ve aldatır, koruma kendi sistemini güçlendirir.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const cx = 800, cy = 432;
  // merkez halka
  ctx.save();
  ctx.translate(cx, cy); ctx.rotate(t * 0.12);
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.arc(0, 0, 112 + i * 12, i * 2.1, i * 2.1 + 1.5);
    ctx.strokeStyle = withAlpha(i === 0 ? red : i === 1 ? amber : green, 0.32); ctx.lineWidth = 2; ctx.stroke();
  }
  ctx.restore();
  D.circle(ctx, cx, cy, 88, { fill: 'rgba(8,14,26,0.86)', stroke: withAlpha('#ffffff', 0.16), lw: 1.6 });
  D.text(ctx, 'EMSO', cx, cy - 8, { size: 25, family: 'display', weight: 600, color: '#f6f9fe', align: 'center', ls: 0.5 });
  D.text(ctx, 'SPEKTRUM', cx, cy + 15, { size: 9.6, family: 'mono', weight: 600, color: amber, align: 'center', ls: 1.6 });
  D.text(ctx, 'MÜCADELESİ', cx, cy + 30, { size: 9.6, family: 'mono', weight: 600, color: amber, align: 'center', ls: 1.2 });

  // Üç kart
  const cards = [
    { key: 'ES', sub: 'ESM · Elektronik Destek', verb: 'DİNLE · TANI · YÖN BUL', col: cyan, x: 86, y: 214, w: 470, h: 250, k: 0 },
    { key: 'EA', sub: 'ECM · Elektronik Taarruz', verb: 'GÜRÜLTÜ · ALDATMA · BASKI', col: red, x: 1044, y: 214, w: 470, h: 250, k: 1 },
    { key: 'EP', sub: 'ECCM · Elektronik Koruma', verb: 'ATLAMA · HÜZME · KORUMA', col: green, x: 565, y: 572, w: 470, h: 162, k: 2 },
  ];
  const arrows = [
    { a: [556, 330], b: [1044, 330], c: amber, l: 'tehdit bilgisi', curve: -0.12 },
    { a: [1250, 464], b: [1035, 620], c: red, l: 'baskı / aldatma', curve: 0.12 },
    { a: [565, 620], b: [360, 464], c: green, l: 'korunmuş gözlem', curve: 0.12 },
  ];
  arrows.forEach((ar, i) => {
    D.arrow(ctx, ar.a[0], ar.a[1], ar.b[0], ar.b[1], { color: withAlpha(ar.c, 0.42), lw: 2, head: 9, curve: ar.curve, dash: [6, 6] });
    const mx = (ar.a[0] + ar.b[0]) / 2 - (ar.b[1] - ar.a[1]) * ar.curve;
    const my = (ar.a[1] + ar.b[1]) / 2 + (ar.b[0] - ar.a[0]) * ar.curve;
    D.tag(ctx, mx, my - 14, ar.l, { color: withAlpha(ar.c, 0.9), bg: 'rgba(6,11,21,0.86)', border: withAlpha(ar.c, 0.25), size: 8.8, align: 'center', alpha: appear(u, 0.3 + i * 0.08, 0.1) });
  });

  cards.forEach((c, i) => {
    const al = appear(u, 0.04 + i * 0.1, 0.1);
    D.panel(ctx, c.x, c.y, c.w, c.h, { fill: 'rgba(8,14,26,0.82)', stroke: withAlpha(c.col, 0.42), r: 20, alpha: al });
    D.roundRect(ctx, c.x + 18, c.y + 18, 56, 38, 10); ctx.fillStyle = withAlpha(c.col, 0.16); ctx.fill();
    D.text(ctx, c.key, c.x + 46, c.y + 44, { size: 20, family: 'display', weight: 600, color: c.col, align: 'center', alpha: al });
    D.text(ctx, c.sub, c.x + 86, c.y + 34, { size: 12.2, family: 'mono', weight: 600, color: '#eef5fe', alpha: al });
    D.text(ctx, c.verb, c.x + 86, c.y + 52, { size: 9.2, family: 'mono', color: withAlpha(c.col, 0.86), ls: 0.8, alpha: al });
    // kart içi mini animasyon
    if (c.k === 0) {
      // pasif dinleme: gelen dalgalar + dikey çubuk spektrumu + yön halkası
      const ox = c.x + 28, oy = c.y + 92;
      for (let wv = 0; wv < 3; wv++) {
        const ph = mod(t * 0.6 + wv / 3, 1);
        ctx.save(); ctx.globalAlpha = al * (1 - ph) * 0.6;
        ctx.strokeStyle = cyan; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(ox + 120, oy + 54, 26 + ph * 86, -0.9, 0.9); ctx.stroke(); ctx.restore();
      }
      D.circle(ctx, ox + 120, oy + 54, 32, { fill: 'rgba(8,14,26,0.9)', stroke: withAlpha(cyan, 0.65), lw: 2, alpha: al });
      D.line(ctx, ox + 120, oy + 54, ox + 120 + Math.cos(t * 0.9) * 26, oy + 54 + Math.sin(t * 0.9) * 26, { color: cyan, lw: 2, alpha: al });
      for (let b = 0; b < 14; b++) {
        const hh = 12 + 34 * Math.abs(Math.sin(b * 1.7 + t * (1.3 + (b % 3) * 0.4)));
        D.line(ctx, ox + 206 + b * 15, oy + 102, ox + 206 + b * 15, oy + 102 - hh, { color: withAlpha(b % 4 === 0 ? amber : cyan, 0.62), lw: 4, alpha: al });
      }
      D.text(ctx, 'pasif dinleme · yayın yapmaz', c.x + 30, c.y + c.h - 18, { size: 9.8, family: 'mono', color: 'rgba(212,226,246,0.55)', alpha: al });
    } else if (c.k === 1) {
      // aktif karıştırma: radar ekranı gürültüyle doluyor
      const ox = c.x + 26, oy = c.y + 88;
      D.circle(ctx, ox + 210, oy + 46, 50, { fill: 'rgba(8,14,26,0.9)', stroke: withAlpha(c.col, 0.55), lw: 1.8, alpha: al });
      for (let a = 0; a < 360; a += 45) {
        const rad = a * Math.PI / 180;
        D.line(ctx, ox + 210, oy + 46, ox + 210 + Math.cos(rad) * 46, oy + 46 + Math.sin(rad) * 46, { color: withAlpha(c.col, 0.1), lw: 1, alpha: al });
      }
      const sw = t * 1.1;
      D.line(ctx, ox + 210, oy + 46, ox + 210 + Math.cos(sw) * 46, oy + 46 + Math.sin(sw) * 46, { color: withAlpha(c.col, 0.8), lw: 1.8, alpha: al });
      for (let i = 0; i < 18; i++) {
        const rr = 8 + rand(i * 2.1) * 38, aa = rand(i * 4.3) * TAU + t * 0.2;
        D.circle(ctx, ox + 210 + Math.cos(aa) * rr, oy + 46 + Math.sin(aa) * rr, 2 + rand(i) * 1.6, { fill: withAlpha(amber, 0.55 + 0.3 * Math.sin(t * 7 + i)), alpha: al });
      }
      for (let wv = 0; wv < 4; wv++) {
        const ph = mod(t * 0.7 + wv / 4, 1);
        ctx.save(); ctx.globalAlpha = al * (1 - ph) * 0.6;
        ctx.strokeStyle = c.col; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(ox + 44, oy + 46, 14 + ph * 76, -0.7, 0.7); ctx.stroke(); ctx.restore();
      }
      D.text(ctx, 'aktif yayın · gürültü + kopya', c.x + 30, c.y + c.h - 18, { size: 9.8, family: 'mono', color: 'rgba(212,226,246,0.55)', alpha: al });
    } else {
      // koruma: kalkan içinde atlayan radar + hüzme
      const ox = c.x + 60, oy = c.y + 62;
      for (let i = 0; i < 3; i++) {
        const ph = mod(t * 0.5 + i / 3, 1);
        D.circle(ctx, ox + 160, oy + 44, 34 + ph * 56, { stroke: withAlpha(green, (1 - ph) * 0.45), lw: 1.6, alpha: al });
      }
      D.roundRect(ctx, ox + 122, oy + 18, 76, 52, 10); ctx.fillStyle = withAlpha(green, 0.14); ctx.fill(); ctx.strokeStyle = withAlpha(green, 0.7); ctx.lineWidth = 2; ctx.stroke();
      const hop = Math.floor(t * 3) % 7;
      for (let k = 0; k < 7; k++) {
        const hh = k === hop ? 30 : 10 + 12 * rand(k * 2.1);
        D.roundRect(ctx, ox + 132 + k * 8, oy + 60 - hh, 5, hh, 2);
        ctx.fillStyle = withAlpha(k === hop ? '#ffffff' : green, k === hop ? 0.95 : 0.45); ctx.fill();
      }
      D.text(ctx, 'frekans atlama · adaptif hüzme', c.x + 302, c.y + 108, { size: 9.8, family: 'mono', color: 'rgba(212,226,246,0.58)', alpha: al });
      D.text(ctx, 'kendi radarını güçlendir', c.x + 302, c.y + 126, { size: 9.8, family: 'mono', color: withAlpha(green, 0.78), alpha: al });
    }
  });

  // Alt şerit: kapsam notu
  D.panel(ctx, 360, 762, 880, 42, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(amber, 0.24), r: 12, alpha: appear(u, 0.55, 0.1) });
  D.text(ctx, 'Bu üçlü birlikte bir sistem disiplinidir: dinlemeden baskı kurulamaz, korumadan görev sürdürülemez.', 800, 788, { size: 11.6, family: 'mono', color: 'rgba(232,241,253,0.78)', align: 'center', alpha: appear(u, 0.55, 0.1) });
  void accent; void accent2; void violet; void drawPpi;
}

function scene3(E) {
  const { ctx, t, u, accent, accent2 } = E;
  E.backdrop();
  E.header('Bir Asırlık Sinyal Savaşı', 'Chain Home direklerinden bilişsel elektronik harbe: her sensör yeni bir karşı önlem doğurdu.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  // Sol: fotoğraflar
  const al1 = appear(u, 0.02, 0.1);
  photo(ctx, 'img/history/chain-home-mast.webp', 72, 188, 384, 330, { t, accent: amber, badge: '1935 · CHAIN HOME', credit: 'Wikimedia Commons · CC BY-SA 2.0', alpha: al1 });
  photo(ctx, 'img/history/watson-watt.webp', 424, 376, 148, 142, { t, accent: amber, badge: null, credit: null, alpha: appear(u, 0.12, 0.1), border: withAlpha(amber, 0.4) });
  D.tag(ctx, 498, 540, 'R. Watson-Watt', { color: '#10141d', bg: amber, size: 8.6, align: 'center', weight: 700, alpha: appear(u, 0.15, 0.1) });
  D.text(ctx, '1935 · Daventry deneyi ve Chain Home zinciri', 72, 552, { size: 10.2, family: 'mono', color: 'rgba(214,228,247,0.65)', alpha: al1 });
  // Alt sol: kapsam notu
  D.panel(ctx, 72, 584, 500, 150, { fill: 'rgba(8,14,26,0.74)', stroke: withAlpha(amber, 0.26), r: 16, alpha: appear(u, 0.2, 0.1) });
  D.text(ctx, 'NEDEN AÇIK KAYNAK?', 92, 612, { size: 10, family: 'mono', weight: 600, color: amber, ls: 1.0 });
  D.paragraph(ctx, 'Bu ders yalnızca açık literatür, eğitim ve farkındalık içindir. Operasyonel parametre, gerçek tehdit kütüphanesi veya uygulama tarifi yoktur; kurgusal eğitim örnekleri kullanılır.', 92, 636, 460, { size: 12.4, weight: 500, color: 'rgba(230,239,251,0.82)', lh: 1.5, maxLines: 4 });

  // Sağ: dönem kartları + canlı zaman çizgisi
  const eras = [
    { y: '1935', t: 'Chain Home', s: 'İlk radar ağı, uçakları uzaktan gördü', c: amber, icon: 'radar' },
    { y: '1943', t: 'Window (chaff)', s: 'Metal şeritler radar ekranını kör etti', c: cyan, icon: 'chaff' },
    { y: '1965–80', t: 'RWR & DRFM', s: 'Kokpitte pasif uyarı, sayısal kopya', c: violet, icon: 'rwr' },
    { y: '1990–2010', t: 'AESA & ECCM', s: 'Faz dizili anten, adaptif hüzme, atlama', c: red, icon: 'aesa' },
    { y: '2020+', t: 'Bilişsel EH', s: 'Yazılım tanımlı radyo, insan denetimli öğrenme', c: green, icon: 'ai' },
  ];
  const x0 = 640, w = 860;
  eras.forEach((e, i) => {
    const al = appear(u, 0.08 + i * 0.11, 0.1);
    const y = 190 + i * 104;
    const active = clamp(1 - Math.abs(u * 1.15 - (0.12 + i * 0.19)) * 4, 0, 1);
    D.panel(ctx, x0, y, w, 88, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(e.c, 0.22 + 0.34 * active), r: 15, alpha: al });
    D.roundRect(ctx, x0 + 14, y + 16, 4, 56, 2); ctx.fillStyle = withAlpha(e.c, al); ctx.fill();
    D.text(ctx, e.y, x0 + 34, y + 38, { size: 21, family: 'display', weight: 600, color: e.c, alpha: al });
    D.text(ctx, e.t, x0 + 158, y + 34, { size: 16, family: 'display', weight: 600, color: '#f4f8fd', alpha: al });
    D.text(ctx, e.s, x0 + 158, y + 58, { size: 11.2, family: 'mono', color: 'rgba(214,228,247,0.64)', alpha: al, maxWidth: w - 330 });
    // mini animasyon
    const ix = x0 + w - 116, iy = y + 44;
    if (e.icon === 'radar') {
      for (let k = 0; k < 3; k++) { const ph = mod(t * 0.6 + k / 3, 1); D.circle(ctx, ix, iy, 8 + ph * 26, { stroke: withAlpha(e.c, (1 - ph) * 0.55), lw: 1.6, alpha: al }); }
      D.circle(ctx, ix, iy, 5, { fill: e.c, alpha: al });
    } else if (e.icon === 'chaff') {
      for (let k = 0; k < 16; k++) {
        const aa = rand(k * 1.7) * TAU + t * 0.25 * (k % 2 ? 1 : -1);
        const rr = 6 + rand(k * 3.1) * 22;
        D.circle(ctx, ix + Math.cos(aa) * rr, iy + Math.sin(aa) * rr * 0.7, 1.8, { fill: withAlpha(cyan, 0.55), alpha: al });
      }
    } else if (e.icon === 'rwr') {
      D.circle(ctx, ix, iy, 26, { stroke: withAlpha(e.c, 0.4), lw: 1.4, alpha: al });
      D.line(ctx, ix, iy, ix + Math.cos(t) * 22, iy + Math.sin(t) * 22, { color: D.withAlpha(e.c, 0.8), lw: 1.8, alpha: al });
    } else if (e.icon === 'aesa') {
      for (let k = 0; k < 4; k++) {
        const ph = mod(t * 0.5 + k / 4, 1);
        D.circle(ctx, ix - 22, iy, 4 + ph * 38, { stroke: withAlpha(e.c, (1 - ph) * 0.45), lw: 1.6, alpha: al });
      }
      D.circle(ctx, ix - 22, iy, 4, { fill: e.c, alpha: al });
    } else {
      D.circle(ctx, ix, iy, 22, { stroke: withAlpha(e.c, 0.55), lw: 1.6, alpha: al });
      for (let k = 0; k < 3; k++) {
        const a = t * 0.9 + k * 2.1;
        D.circle(ctx, ix + Math.cos(a) * 8, iy + Math.sin(a) * 8, 3, { fill: e.c, alpha: al });
      }
    }
  });
  // dikey zaman çizgisi + hareketli darbe
  D.line(ctx, x0 - 24, 196, x0 - 24, 678, { color: withAlpha(amber, 0.25), lw: 2 });
  const ty = 196 + mod(t * 0.09, 1) * 482;
  D.glowDot(ctx, x0 - 24, ty, 3.6, amber, 12, 0.9);
  // Ölçek
  [0, 1, 2, 3, 4].forEach((i) => D.circle(ctx, x0 - 24, 190 + i * 104 + 44, 4, { fill: withAlpha(amber, 0.7) }));
  D.text(ctx, '1935', x0 - 40, 748, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.48)', align: 'right' });
  D.text(ctx, '2026', x0 - 40, 748, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.48)', align: 'right' });
  void accent; void accent2; void green;
}

export function renderCh00(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else scene3(E);
}
