// Bölüm 01 — Spektrum ve Sinyal İstihbaratı (4 sahne)
import * as D from '../engine/draw.js';
import { PAL, drawPpi, drawPulseTrain, drawSpectrum, drawWave, photo, drawAircraft, pulseAlong, statCard, eqCard, bez } from './eh-helpers.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand } = D;

function scene1(E) {
  const { ctx, t, u, accent2 } = E;
  E.backdrop();
  E.header('Elektromanyetik Spektrum Haritası', 'HF\'den milimetre dalgaya: bantlar, yayılma koşulları ve elektronik harpte kullanım alanları.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff', gold = '#ffd166';
  const al = appear(u, 0.0, 0.08);
  const bands = [
    { l: 'HF', f: '3–30 MHz', w: 1.15, c: cyan, use: 'İyonosfer · uzak haberleşme', note: 'Kıtalar arası yansıma' },
    { l: 'VHF', f: '30–300 MHz', w: 1.0, c: green, use: 'Havacılık · yayın', note: 'Ufuk çizgisi' },
    { l: 'UHF', f: '0,3–1 GHz', w: 0.95, c: green, use: 'Telsiz · GNSS · ESM', note: 'Ufuk + kısa menzil' },
    { l: 'L', f: '1–2 GHz', w: 0.72, c: amber, use: 'Uzun menzil radar · GNSS', note: 'Geniş kapsama' },
    { l: 'S', f: '2–4 GHz', w: 0.82, c: amber, use: 'Hava trafik radarı', note: 'Yağmura duyarlı' },
    { l: 'C', f: '4–8 GHz', w: 0.86, c: red, use: 'Hava durumu · orta menzil', note: 'Hüzme daralıyor' },
    { l: 'X', f: '8–12 GHz', w: 1.12, c: red, use: 'İzleme · ateş kontrol', note: 'Dar hüzme · yüksek çözünürlük' },
    { l: 'Ku', f: '12–18 GHz', w: 0.78, c: violet, use: 'Uydu bağlantısı · SAR', note: 'Yağmur zayıflatır' },
    { l: 'K / Ka', f: '18–40 GHz', w: 0.86, c: violet, use: 'Yakın menzil · yüksek çözünürlük', note: 'Güçlü atmosfer soğurması' },
    { l: 'V / W', f: '40–110 GHz', w: 0.82, c: '#ff9db0', use: 'Araştırma · mm dalga', note: 'Çok dar hüzme' },
  ];
  // Ana spektrum paneli
  const px = 70, py = 184, pw = 1460, ph = 286;
  D.panel(ctx, px, py, pw, ph, { fill: 'rgba(6,11,21,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'IEEE RADAR BANTLARI · logaritmik frekans ekseni', px + 22, py + 26, { size: 10.8, family: 'mono', weight: 600, color: amber, ls: 1.1, alpha: al });
  D.text(ctx, 'her bantta farklı bir ödünleşim: menzil ↔ çözünürlük ↔ atmosfer', px + pw - 22, py + 26, { size: 10.2, family: 'mono', color: 'rgba(212,226,246,0.58)', align: 'right', alpha: al });
  const gx = px + 28, gw = pw - 56, totalW = bands.reduce((a, b) => a + b.w, 0);
  let bx = gx;
  bands.forEach((b, i) => {
    const bw = (b.w / totalW) * gw;
    const x1 = bx, x2 = bx + bw;
    ctx.fillStyle = withAlpha(b.c, 0.09 + 0.03 * Math.sin(t * 1.1 + i));
    ctx.fillRect(x1, py + 46, bw, 132);
    D.line(ctx, x1, py + 46, x1, py + 178, { color: withAlpha(b.c, 0.22), lw: 1 });
    D.text(ctx, b.l, (x1 + x2) / 2, py + 70, { size: 15, family: 'display', weight: 600, color: b.c, align: 'center' });
    D.text(ctx, b.f, (x1 + x2) / 2, py + 88, { size: 8.8, family: 'mono', color: withAlpha(b.c, 0.78), align: 'center', maxWidth: bw - 4 });
    D.text(ctx, b.use, (x1 + x2) / 2, py + 158, { size: 8.6, family: 'mono', color: 'rgba(214,228,247,0.66)', align: 'center', maxWidth: bw - 8 });
    // canlı sinyal izi (üst kısımda)
    const waves = 2 + (i % 3);
    ctx.save();
    ctx.beginPath(); ctx.rect(x1 + 2, py + 92, bw - 4, 54); ctx.clip();
    for (let k = 0; k < 2; k++) {
      ctx.beginPath();
      for (let s = 0; s <= 40; s++) {
        const uu = s / 40;
        const pxp = x1 + uu * bw;
        const pyp = py + 122 + Math.sin(TAU * waves * uu - t * (2 + (i % 3)) + i) * (10 + (i % 4) * 2) * (k ? 0.5 : 1);
        if (s === 0) ctx.moveTo(pxp, pyp); else ctx.lineTo(pxp, pyp);
      }
      ctx.strokeStyle = withAlpha(b.c, k ? 0.25 : 0.65); ctx.lineWidth = k ? 1.2 : 1.8; ctx.stroke();
    }
    ctx.restore();
    bx = x2;
  });
  // aktif tarama imleci
  const scanX = gx + mod(t * 0.11, 1) * gw;
  D.line(ctx, scanX, py + 42, scanX, py + 180, { color: 'rgba(255,255,255,0.35)', lw: 1.4 });
  D.glowDot(ctx, scanX, py + 46, 2.8, '#ffffff', 10, 0.8);
  // alt eksen
  D.line(ctx, gx, py + 180, gx + gw, py + 180, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
  ['1 MHz', '100 MHz', '1 GHz', '10 GHz', '40 GHz', '100 GHz'].forEach((lb, i) => {
    const xx = gx + (i / 5) * gw;
    D.line(ctx, xx, py + 180, xx, py + 186, { color: 'rgba(255,255,255,0.3)', lw: 1 });
    D.text(ctx, lb, xx, py + 202, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.5)', align: i === 0 ? 'left' : i === 5 ? 'right' : 'center' });
  });

  // Alt üç yayılma kartı
  const cards = [
    { t: 'HF · İYONOSFER YANSIMASI', c: cyan, d: 'Alçak frekanslı dalga üst atmosferdeki iyonosfer katmanından yansıyarak ufkun ötesine, kıtalararası mesafelere ulaşabilir.' },
    { t: 'VHF / UHF · UFUK ÇİZGİSİ', c: green, d: 'Daha yüksek frekanslar iyonosferden geçer; yayılma büyük ölçüde görüş hattı ve ufuk çizgisiyle sınırlıdır.' },
    { t: 'MİKRODALGA · DAR HÜZME', c: red, d: 'X ve üstü bantlarda anten küçülür, hüzme daralır ve çözünürlük artar; bedeli yağmur ve atmosfer soğurmasıdır.' },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.25 + i * 0.12, 0.1);
    const cx0 = 70 + i * 496, cy0 = 556, cw = 476, ch = 190;
    D.panel(ctx, cx0, cy0, cw, ch, { fill: 'rgba(8,14,26,0.76)', stroke: withAlpha(cd.c, 0.3), r: 16, alpha: a2 });
    D.text(ctx, cd.t, cx0 + 20, cy0 + 26, { size: 10.2, family: 'mono', weight: 600, color: cd.c, ls: 0.9, alpha: a2 });
    // mini animasyon alanı
    const ax = cx0 + 20, ay = cy0 + 46, aw = 140, ah = 66;
    if (i === 0) {
      D.line(ctx, ax, ay + 52, ax + aw, ay + 52, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
      for (let k = 0; k < 3; k++) {
        const ph = mod(t * 0.4 + k / 3, 1);
        ctx.save(); ctx.strokeStyle = withAlpha(cyan, (1 - ph) * 0.8); ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let s = 0; s <= 30; s++) {
          const uu = s / 30, xx = ax + uu * aw;
          const yy = ay + 52 - Math.sin(uu * Math.PI) * (34 + k * 6) * (0.5 + 0.5 * ph) - uu * 4;
          if (s === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
        }
        ctx.stroke(); ctx.restore();
      }
      D.line(ctx, ax, ay + 14, ax + aw, ay + 14, { color: withAlpha(cyan, 0.35), lw: 1, dash: [4, 4] });
      D.text(ctx, 'iyonosfer', ax + aw - 4, ay + 10, { size: 8.2, family: 'mono', color: withAlpha(cyan, 0.7), align: 'right' });
    } else if (i === 1) {
      D.line(ctx, ax, ay + 56, ax + aw, ay + 56, { color: 'rgba(255,255,255,0.14)', lw: 1.2 });
      ctx.save(); ctx.beginPath(); ctx.rect(ax, ay, aw, 58); ctx.clip();
      D.circle(ctx, ax + 28, ay + 58, 60, { fill: 'rgba(8,14,26,0.9)', stroke: withAlpha(green, 0.45), lw: 1.6 });
      for (let k = 0; k < 3; k++) {
        const ph = mod(t * 0.6 + k / 3, 1);
        D.circle(ctx, ax + 28, ay + 58, 10 + ph * 80, { stroke: withAlpha(green, (1 - ph) * 0.55), lw: 1.5 });
      }
      ctx.restore();
      D.text(ctx, 'ufuk', ax + aw - 4, ay + 42, { size: 8.2, family: 'mono', color: withAlpha(green, 0.7), align: 'right' });
    } else {
      // yağmur + dar hüzme
      for (let k = 0; k < 14; k++) {
        const xx = ax + 64 + rand(k * 2.3) * 74, yy = ay + ((rand(k * 4.1) * 60 + t * 28) % 60);
        D.line(ctx, xx, yy, xx - 3, yy + 7, { color: withAlpha(cyan, 0.35), lw: 1.1 });
      }
      const bs = mod(t * 0.7, 1);
      ctx.save(); ctx.strokeStyle = withAlpha(red, 0.65); ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(ax + 8, ay + 54); ctx.lineTo(ax + 8 + 50 + bs * 20, ay + 54 - 10); ctx.stroke();
      D.circle(ctx, ax + 8 + 50 + bs * 20, ay + 54 - 10, 2.6, { fill: red });
      ctx.restore();
      D.line(ctx, ax + 6, ay + 56, ax + 58, ay + 56, { color: withAlpha(red, 0.5), lw: 1.6 });
      D.text(ctx, 'dar hüzme', ax + 4, ay + 12, { size: 8.2, family: 'mono', color: withAlpha(red, 0.78) });
    }
    D.paragraph(ctx, cd.d, cx0 + 174, cy0 + 56, cw - 194, { size: 11.4, weight: 500, color: 'rgba(226,237,251,0.82)', lh: 1.46, alpha: a2, maxLines: 5 });
  });
  void accent2; void gold;
}

function scene2(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('ELINT, ESM, COMINT ve SIGINT', 'Pasif dinlemenin ağacı ve tek yönlü yolun menzil avantajı: iki yönlü R⁻⁴\'e karşı tek yönlü R⁻².');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0.0, 0.08);

  // Sol: SIGINT ağacı
  D.panel(ctx, 70, 184, 690, 260, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'SİNYAL İSTİHBARATI (SIGINT) AİLESİ', 92, 212, { size: 10.6, family: 'mono', weight: 600, color: amber, ls: 1.05, alpha: al });
  // kök kutu
  D.roundRect(ctx, 92, 232, 176, 52, 12); ctx.fillStyle = withAlpha(amber, 0.14); ctx.fill(); ctx.strokeStyle = withAlpha(amber, 0.55); ctx.lineWidth = 1.8; ctx.stroke();
  D.text(ctx, 'SIGINT', 180, 256, { size: 17, family: 'display', weight: 600, color: amber, align: 'center', alpha: al });
  D.text(ctx, 'sinyal istihbaratı', 180, 274, { size: 8.8, family: 'mono', color: 'rgba(214,228,247,0.62)', align: 'center', alpha: al });
  const branches = [
    { l: 'COMINT', s: 'İletişim yayınları', c: cyan, x: 332, y: 232 },
    { l: 'ELINT', s: 'Radar / elektronik yayıcılar', c: red, x: 332, y: 328 },
  ];
  branches.forEach((b, i) => {
    D.arrow(ctx, 268, 258, b.x - 6, b.y + 26, { color: withAlpha(b.c, 0.55), lw: 1.8, head: 7, curve: 0.08 });
    D.roundRect(ctx, b.x, b.y, 172, 52, 12); ctx.fillStyle = withAlpha(b.c, 0.12); ctx.fill(); ctx.strokeStyle = withAlpha(b.c, 0.5); ctx.lineWidth = 1.6; ctx.stroke();
    D.text(ctx, b.l, b.x + 16, b.y + 24, { size: 14, family: 'mono', weight: 600, color: b.c, alpha: al });
    D.text(ctx, b.s, b.x + 16, b.y + 41, { size: 8.8, family: 'mono', color: 'rgba(214,228,247,0.62)', maxWidth: 146, alpha: al });
  });
  // ESM alt dalı
  const esm = [
    { l: 'ELINT', s: 'Teknik parametre kaydı · tehdit kütüphanesi', c: violet },
    { l: 'ESM', s: 'Taktik destek · yön + sınıf + uyarı', c: green },
  ];
  esm.forEach((b, i) => {
    const bx = 544, by = 228 + i * 88;
    D.arrow(ctx, 504, 354, bx - 4, by + 32, { color: withAlpha(b.c, 0.5), lw: 1.8, head: 7 });
    D.roundRect(ctx, bx, by, 196, 64, 12); ctx.fillStyle = withAlpha(b.c, 0.11); ctx.fill(); ctx.strokeStyle = withAlpha(b.c, 0.45); ctx.lineWidth = 1.5; ctx.stroke();
    D.text(ctx, b.l, bx + 14, by + 26, { size: 14, family: 'mono', weight: 600, color: b.c });
    D.text(ctx, b.s, bx + 14, by + 44, { size: 8.6, family: 'mono', color: 'rgba(214,228,247,0.62)', maxWidth: 168 });
  });
  D.tag(ctx, 544, 408, 'PASİF · YAYIN YAPMAZ', { color: cyan, bg: 'rgba(8,14,26,0.85)', border: withAlpha(cyan, 0.35), size: 8.8 });

  // Sağ üst: foto + gerçek zamanlı spektrum analizörü
  photo(ctx, 'img/history/spectrum-analyzer.webp', 786, 184, 410, 250, { t, accent: cyan, badge: 'SPEKTRUM ANALİZÖRÜ', credit: 'Wikimedia Commons · CC BY-SA 4.0', alpha: appear(u, 0.08, 0.1) });
  // sağ kart: ESM avantajı
  D.panel(ctx, 1216, 184, 314, 250, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(green, 0.3), r: 18, alpha: appear(u, 0.12, 0.1) });
  D.text(ctx, 'TEK YÖNLÜ AVANTAJ', 1236, 212, { size: 10.2, family: 'mono', weight: 600, color: green, ls: 1.0 });
  D.text(ctx, 'Radar yankısı', 1236, 246, { size: 10, family: 'mono', color: 'rgba(212,226,246,0.62)' });
  D.text(ctx, 'P_r ∝ 1/R⁴', 1236, 268, { size: 18, family: 'mono', weight: 600, color: cyan });
  D.text(ctx, 'ESM dinlemesi', 1236, 302, { size: 10, family: 'mono', color: 'rgba(212,226,246,0.62)' });
  D.text(ctx, 'P_r ∝ 1/R²', 1236, 324, { size: 18, family: 'mono', weight: 600, color: green });
  D.line(ctx, 1236, 342, 1510, 342, { color: 'rgba(255,255,255,0.09)', lw: 1 });
  D.text(ctx, 'Örnek: 46 km radar menziline karşı', 1236, 364, { size: 9.8, family: 'mono', color: 'rgba(212,226,246,0.64)' });
  D.text(ctx, '≈ 169 km ideal ESM menzili (≈ 3,7×)', 1236, 386, { size: 10.8, family: 'mono', weight: 600, color: amber });
  D.text(ctx, '* ufuk, tarama kaybı ve gürültüyle sınırlanır', 1236, 410, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)' });

  // Alt: tek yönlü vs iki yönlü geometri + canlı güç eğrisi
  const ax = 70, ay = 470, aw = 1460, ah = 260;
  D.panel(ctx, ax, ay, aw, ah, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: appear(u, 0.2, 0.1) });
  D.text(ctx, 'NEDEN DAHA UZAKTAN DUYAR? · GİDİŞ-DÖNÜŞ (R⁻⁴) vs TEK YÖN (R⁻²)', ax + 22, ay + 26, { size: 10.6, family: 'mono', weight: 600, color: amber, ls: 1.0 });
  // sol sahne
  const rx = ax + 96, ry = ay + 162;
  D.circle(ctx, rx, ry, 26, { fill: 'rgba(8,14,26,0.9)', stroke: withAlpha(cyan, 0.65), lw: 2 });
  D.text(ctx, 'RADAR', rx, ry + 44, { size: 9.2, family: 'mono', weight: 600, color: cyan, align: 'center' });
  const tx = ax + 360, ty = ay + 146;
  drawAircraft(ctx, tx, ty, 0.62, '#eaf3ff', { alpha: 0.9, rot: 0 });
  D.text(ctx, 'HEDEF', tx, ty + 38, { size: 9.2, family: 'mono', weight: 600, color: '#eaf3ff', align: 'center' });
  // giden/dönen yankı
  D.line(ctx, rx + 26, ry, tx - 32, ty, { color: withAlpha(cyan, 0.24), lw: 1.4, dash: [4, 5] });
  for (let i = 0; i < 5; i++) {
    const s = mod(t * 0.32 + i / 5, 1);
    D.glowDot(ctx, lerp(rx + 28, tx - 34, s), lerp(ry, ty, s), 2.5, cyan, 10, 0.8 * Math.min(1, s * 7, (1 - s) * 7));
    if (s > 0.5) D.glowDot(ctx, lerp(tx - 34, rx + 28, (s - 0.5) * 2), lerp(ty, ry, (s - 0.5) * 2), 2.1, withAlpha(cyan, 0.6), 8, 0.6 * Math.min(1, (s - 0.5) * 3, (1 - s) * 5));
  }
  D.text(ctx, 'gidiş-dönüş: 2 yol', ax + 214, ay + 118, { size: 9.4, family: 'mono', color: withAlpha(cyan, 0.8), align: 'center' });
  // ESM alıcı uzakta
  const ex = ax + 520, ey = ay + 78;
  D.roundRect(ctx, ex - 38, ey - 24, 76, 48, 10); ctx.fillStyle = withAlpha(green, 0.12); ctx.fill(); ctx.strokeStyle = withAlpha(green, 0.55); ctx.lineWidth = 1.8; ctx.stroke();
  D.text(ctx, 'ESM', ex, ey + 4, { size: 13, family: 'mono', weight: 600, color: green, align: 'center' });
  D.text(ctx, 'PASİF ALICI', ex, ey + 42, { size: 9, family: 'mono', weight: 600, color: green, align: 'center' });
  D.line(ctx, tx + 34, ty - 14, ex - 40, ey + 4, { color: withAlpha(green, 0.28), lw: 1.4, dash: [4, 5] });
  for (let i = 0; i < 4; i++) {
    const s = mod(t * 0.26 + i / 4, 1);
    D.glowDot(ctx, lerp(tx + 34, ex - 40, s), lerp(ty - 14, ey + 4, s), 2.5, green, 10, 0.75 * Math.min(1, s * 7, (1 - s) * 7));
  }
  D.text(ctx, 'tek yön: 1 yol', ax + 416, ay + 94, { size: 9.4, family: 'mono', color: withAlpha(green, 0.85), align: 'center' });
  // sağ: menzil karşılaştırma & grafik
  const gx = ax + 676, gy = ay + 58, gw = aw - 706, gh = 150;
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
  D.text(ctx, 'alınan güç (log ölçek)', gx, gy - 10, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)' });
  D.text(ctx, 'menzil →', gx + gw, gy + gh + 18, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'right' });
  // eğriler: radar R^-4, ESM R^-2
  const N = 90;
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i <= N; i++) {
    const uu = i / N, r = 0.08 + uu * 0.92;
    const yy = gy + gh * 0.15 + gh * 0.8 * (1 - Math.min(1, 0.12 / r));
    if (i === 0) ctx.moveTo(gx + uu * gw, yy); else ctx.lineTo(gx + uu * gw, yy);
  }
  ctx.strokeStyle = withAlpha(green, 0.85); ctx.lineWidth = 2.4; ctx.stroke();
  ctx.beginPath();
  for (let i = 0; i <= N; i++) {
    const uu = i / N, r = 0.08 + uu * 0.92;
    const yy = gy + gh * 0.12 + gh * 0.85 * (1 - Math.min(1, (0.12 / r) ** 2));
    if (i === 0) ctx.moveTo(gx + uu * gw, yy); else ctx.lineTo(gx + uu * gw, yy);
  }
  ctx.strokeStyle = withAlpha(cyan, 0.85); ctx.lineWidth = 2.4; ctx.stroke();
  ctx.restore();
  // canlı noktalar
  const sPos = 0.35 + 0.12 * Math.sin(t * 0.8);
  D.glowDot(ctx, gx + sPos * gw, gy + gh * 0.15 + gh * 0.8 * (1 - Math.min(1, 0.12 / (0.08 + sPos * 0.92))), 4, green, 12, 1);
  D.glowDot(ctx, gx + sPos * gw, gy + gh * 0.12 + gh * 0.85 * (1 - Math.min(1, (0.12 / (0.08 + sPos * 0.92)) ** 2)), 4, cyan, 12, 1);
  D.tag(ctx, gx + 10, gy + 22, 'ESM: −20 dB/dekad', { color: '#07130c', bg: green, size: 8.6, weight: 700 });
  D.tag(ctx, gx + 10, gy + 46, 'RADAR: −40 dB/dekad', { color: '#06131a', bg: cyan, size: 8.6, weight: 700 });
  D.text(ctx, 'Eğim farkı: iki yönlü yolda sinyal her 10 kat menzilde 40 dB, tek yönlü yolda 20 dB zayıflar.', ax + 676, ay + 232, { size: 10.2, family: 'mono', color: 'rgba(214,228,247,0.7)' });
  void red; void violet;
}

function scene3(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('RWR: Kokpitteki Kulak', 'Pasif antenler, yön halkası ve darbe tanımlayıcı kelimelerle saniyeler içinde tehdit farkındalığı.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  // Sol foto + notlar
  photo(ctx, 'img/history/spo15-rwr.webp', 72, 186, 430, 306, { t, accent: amber, badge: 'SPO-15 İKAZ GÖSTERGESİ', credit: 'Wikimedia Commons · CC0', alpha: appear(u, 0.02, 0.1) });
  D.panel(ctx, 72, 512, 430, 214, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(amber, 0.28), r: 16, alpha: appear(u, 0.1, 0.1) });
  D.text(ctx, 'RWR NE ÖLÇER?', 92, 540, { size: 10.2, family: 'mono', weight: 600, color: amber, ls: 1.0 });
  const metrics = [
    ['YÖN (AOA)', 'Hangi sektörden geliyor?', cyan],
    ['FREKANS + PW', 'Darbe imzası ne?', red],
    ['PRI / TARAMA', 'Arama mı, takip mi?', violet],
  ];
  metrics.forEach(([k, v, c], i) => {
    const yy = 570 + i * 48;
    D.circle(ctx, 100, yy + 2, 5, { fill: withAlpha(c, 0.25), stroke: c, lw: 1.6 });
    D.text(ctx, k, 116, yy, { size: 10.4, family: 'mono', weight: 600, color: c });
    D.text(ctx, v, 116, yy + 17, { size: 9.8, family: 'mono', color: 'rgba(214,228,247,0.64)' });
  });

  // Orta: RWR kadranı
  const cx = 790, cy = 428, R = 206;
  // çevre antenleri
  const sekt = ['ÖN', 'SAĞ', 'ARKA', 'SOL'];
  sekt.forEach((s, i) => {
    const a = (i * Math.PI) / 2;
    const ax = cx + Math.cos(a - Math.PI / 2) * (R + 48), ay = cy + Math.sin(a - Math.PI / 2) * (R + 48);
    D.roundRect(ctx, ax - 26, ay - 13, 52, 26, 8); ctx.fillStyle = withAlpha(cyan, 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(cyan, 0.42); ctx.lineWidth = 1.4; ctx.stroke();
    D.text(ctx, s, ax, ay + 3.5, { size: 9.2, family: 'mono', weight: 600, color: cyan, align: 'center' });
  });
  // PPI benzeri ama RWR sembolleri
  D.circle(ctx, cx, cy, R, { fill: 'rgba(6,11,21,0.82)', stroke: withAlpha(amber, 0.34), lw: 1.8 });
  [0.4, 0.72].forEach((k) => D.circle(ctx, cx, cy, R * k, { stroke: 'rgba(255,255,255,0.07)', lw: 1, dash: [4, 6] }));
  for (let a = 0; a < 360; a += 10) {
    const rad = (a * Math.PI) / 180 - Math.PI / 2;
    const r1 = R * 0.94, r2 = R * (a % 30 === 0 ? 1 : 0.97);
    D.line(ctx, cx + Math.cos(rad) * r1, cy + Math.sin(rad) * r1, cx + Math.cos(rad) * r2, cy + Math.sin(rad) * r2, { color: withAlpha(amber, a % 30 === 0 ? 0.55 : 0.25), lw: a % 30 === 0 ? 1.5 : 1 });
  }
  ['000', '090', '180', '270'].forEach((lb, i) => {
    const a = (i * 90 * Math.PI) / 180 - Math.PI / 2;
    D.text(ctx, lb, cx + Math.cos(a) * (R + 22), cy + Math.sin(a) * (R + 22), { size: 10.4, family: 'mono', weight: 600, color: withAlpha(amber, 0.68), align: 'center', baseline: 'middle' });
  });
  // tarama halkası (RWR dönen ön-uyarı)
  const rot = mod(t * 0.5, 1) * TAU;
  ctx.save();
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, rot - 1.6, rot); ctx.closePath();
  ctx.fillStyle = withAlpha(cyan, 0.06); ctx.fill(); ctx.restore();
  D.line(ctx, cx, cy, cx + Math.cos(rot) * R, cy + Math.sin(rot) * R, { color: withAlpha(cyan, 0.45), lw: 1.5 });
  // sentetik eğitim yayıcıları
  const ems = [
    { id: 'TRN-A', az: 48, r: 0.72, c: red, mode: 'track' },
    { id: 'TRN-B', az: 315, r: 0.54, c: cyan, mode: 'search' },
    { id: 'TRN-C', az: 205, r: 0.62, c: violet, mode: 'search' },
  ];
  ems.forEach((em, i) => {
    const rad = (em.az * Math.PI) / 180 - Math.PI / 2;
    const ex = cx + Math.cos(rad) * R * em.r, ey = cy + Math.sin(rad) * R * em.r;
    const blink = 0.45 + 0.55 * Math.abs(Math.sin(t * (em.mode === 'track' ? 4.6 : 1.4) + i));
    D.line(ctx, cx + Math.cos(rad) * 22, cy + Math.sin(rad) * 22, ex, ey, { color: withAlpha(em.c, 0.45), lw: 1.4 });
    if (em.mode === 'track') D.polygon(ctx, [[ex, ey - 10], [ex + 10, ey + 8], [ex - 10, ey + 8]], { fill: withAlpha(em.c, 0.25 + 0.25 * blink), stroke: em.c, lw: 2 });
    else D.circle(ctx, ex, ey, 8, { fill: withAlpha(em.c, 0.18 + 0.15 * blink), stroke: em.c, lw: 1.8 });
    D.glowDot(ctx, ex, ey, 2.6, em.c, 12, blink);
    D.text(ctx, em.id, ex + 12, ey - 10, { size: 9.4, family: 'mono', weight: 600, color: em.c });
  });
  // merkez uçak
  D.circle(ctx, cx, cy, 24, { fill: 'rgba(9,15,27,0.95)', stroke: withAlpha(cyan, 0.55), lw: 1.6 });
  D.polygon(ctx, [[cx, cy - 16], [cx + 12, cy + 12], [cx, cy + 5], [cx - 12, cy + 12]], { fill: withAlpha(cyan, 0.25), stroke: cyan, lw: 1.8 });
  D.tag(ctx, cx, 182, 'KURGUSAL EĞİTİM YAYICILARI · GERÇEK KÜTÜPHANE DEĞİL', { color: amber, bg: 'rgba(8,14,26,0.9)', border: withAlpha(amber, 0.3), size: 9, align: 'center' });
  // alt açıklama
  D.panel(ctx, 526, 712, 528, 42, { fill: 'rgba(8,14,26,0.76)', stroke: withAlpha(red, 0.24), r: 12 });
  D.text(ctx, 'Uyarı halkası + sesli ton → pilot farkındalığı; ama yanlış sınıflandırma da mümkün.', 790, 738, { size: 10.2, family: 'mono', color: 'rgba(232,241,253,0.78)', align: 'center' });

  // Sağ: canlı PDW akışı
  D.panel(ctx, 1090, 186, 440, 540, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18 });
  D.text(ctx, 'CANLI PDW AKIŞI', 1110, 214, { size: 10.2, family: 'mono', weight: 600, color: amber, ls: 1.0 });
  D.text(ctx, 'TOA · RF · PW · PRI · AOA · GENLİK', 1110, 234, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.48)' });
  const rowH = 33;
  const scroll = t * 22;
  ctx.save();
  ctx.beginPath(); ctx.rect(1104, 248, 414, 390); ctx.clip();
  for (let r = -1; r < 14; r++) {
    const idx = Math.floor(scroll / rowH) + r;
    const yy = 264 + r * rowH - (scroll % rowH);
    if (yy < 230 || yy > 650) continue;
    const em = ems[((idx % ems.length) + ems.length) % ems.length];
    const seed = idx * 3.17 + 1.1;
    const rf = (em.id === 'TRN-A' ? 9.4 : em.id === 'TRN-B' ? 3.2 : 5.6) + (rand(seed) - 0.5) * 0.08;
    const pw = (em.id === 'TRN-A' ? 0.8 : em.id === 'TRN-B' ? 2.2 : 1.8) + (rand(seed + 1) - 0.5) * 0.12;
    const pri = (em.id === 'TRN-A' ? 420 : em.id === 'TRN-B' ? 1080 : 760) + (rand(seed + 2) - 0.5) * 14;
    const pwr = -38 - rand(seed + 3) * 18;
    ctx.fillStyle = r % 2 ? 'rgba(255,255,255,0.022)' : 'transparent';
    ctx.fillRect(1108, yy - 21, 404, 28);
    D.text(ctx, em.id, 1114, yy, { size: 9.2, family: 'mono', weight: 600, color: em.c });
    D.text(ctx, `${rf.toFixed(2)} GHz`, 1174, yy, { size: 9.2, family: 'mono', color: '#eaf3ff' });
    D.text(ctx, `${pw.toFixed(1)} µs`, 1244, yy, { size: 9.2, family: 'mono', color: 'rgba(214,228,247,0.75)' });
    D.text(ctx, `${pri.toFixed(0)} µs`, 1308, yy, { size: 9.2, family: 'mono', color: 'rgba(214,228,247,0.75)' });
    D.text(ctx, `${String(em.az).padStart(3, '0')}°`, 1372, yy, { size: 9.2, family: 'mono', color: cyan });
    D.text(ctx, `${pwr.toFixed(0)} dBm`, 1432, yy, { size: 9.2, family: 'mono', color: amber });
  }
  ctx.restore();
  D.panel(ctx, 1110, 652, 400, 54, { fill: 'rgba(255,93,115,0.09)', stroke: withAlpha(red, 0.3), r: 10 });
  D.text(ctx, '⚠  TRN-A · TAKİP MODU', 1130, 676, { size: 10.4, family: 'mono', weight: 600, color: red });
  D.text(ctx, 'sesli uyarı + yön halkasında üçgen işaret', 1130, 694, { size: 9, family: 'mono', color: 'rgba(214,228,247,0.66)' });
  void green;
}

function scene4(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Darbe Tanımlayıcı Kelime (PDW) ve Kütüphane', 'Karışık darbe akışını kaynaklarına ayırmak ve kurgusal eğitim kütüphanesiyle eşleştirmek.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0.0, 0.08);
  // Üst panel: karışık akış → ayrıştırılmış 3 iz
  D.panel(ctx, 70, 184, 1460, 262, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'DEINTERLEAVING · KARIŞIK DARBE AKIŞI KAYNAKLARINA AYRILIYOR', 92, 212, { size: 10.6, family: 'mono', weight: 600, color: amber, ls: 1.02 });
  const ems = [
    { id: 'TRN-A', c: red, pri: 0.22, pw: 0.07, rf: 9.4, pwUs: 0.8, priUs: 420, aoa: 48 },
    { id: 'TRN-B', c: cyan, pri: 0.43, pw: 0.12, rf: 3.2, pwUs: 2.2, priUs: 1080, aoa: 315 },
    { id: 'TRN-C', c: violet, pri: 0.34, pw: 0.09, rf: 5.6, pwUs: 1.8, priUs: 760, aoa: 205 },
  ];
  // karışık akış
  const mx = 92, mw = 1416;
  D.text(ctx, 'ham akış (karışık)', mx, 244, { size: 9.2, family: 'mono', color: 'rgba(204,220,242,0.52)' });
  D.line(ctx, mx, 312, mx + mw, 312, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  const scroll = t * 0.12;
  ems.forEach((em, idx) => {
    const period = em.pri * mw;
    const pwPx = Math.max(3, em.pw * mw);
    const off = mod(t * 0.09 * mw + idx * 37, period);
    for (let px = mx - off; px < mx + mw + period; px += period) {
      const x1 = Math.max(mx, px), x2 = Math.min(mx + mw, px + pwPx);
      if (x2 > x1) {
        const hgt = 46 + idx * 6;
        const g = ctx.createLinearGradient(0, 312 - hgt, 0, 312);
        g.addColorStop(0, withAlpha(em.c, 0.86)); g.addColorStop(1, withAlpha(em.c, 0.14));
        ctx.fillStyle = g; ctx.fillRect(x1, 312 - hgt, x2 - x1, hgt);
        D.glowDot(ctx, x2, 312 - hgt, 2, em.c, 8, 0.8);
      }
    }
  });
  // ayrıştırma oku
  const sortX = 760;
  D.line(ctx, sortX, 330, sortX, 368, { color: withAlpha(amber, 0.5), lw: 1.6, dash: [4, 4] });
  D.tag(ctx, sortX, 348, 'PRI + RF tutarlılığı → 3 iz', { color: '#1d1203', bg: amber, size: 9.2, align: 'center', weight: 700 });
  // ayrıştırılmış izler
  ems.forEach((em, i) => {
    const yy = 384 + i * 22;
    D.text(ctx, `${em.id}`, mx, yy + 4, { size: 9.6, family: 'mono', weight: 600, color: em.c });
    D.text(ctx, `${em.rf.toFixed(1)} GHz · PRI ${em.priUs} µs`, mx + 48, yy + 4, { size: 8.8, family: 'mono', color: 'rgba(214,228,247,0.55)' });
    const period = em.pri * (mw - 190);
    const pwPx = Math.max(3, em.pw * (mw - 190));
    const off = mod(t * 0.09 * (mw - 190), period);
    for (let px = mx + 180 - off; px < mx + mw + period; px += period) {
      const x1 = Math.max(mx + 180, px), x2 = Math.min(mx + mw, px + pwPx);
      if (x2 > x1) {
        ctx.fillStyle = withAlpha(em.c, 0.8);
        ctx.fillRect(x1, yy - 7, x2 - x1, 13);
        D.glowDot(ctx, x2, yy, 1.8, em.c, 7, 0.8);
      }
    }
  });

  // Alt sol: PDW kayıt kartı
  D.panel(ctx, 70, 470, 700, 260, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(cyan, 0.26), r: 18, alpha: appear(u, 0.16, 0.1) });
  D.text(ctx, 'DARBE TANIMLAYICI KELİME · ÖRNEK KAYIT (TRN-A)', 92, 498, { size: 10.2, family: 'mono', weight: 600, color: cyan, ls: 0.95 });
  const fields = [
    ['TOA', '14,826 ms', amber], ['RF', '9,40 GHz', red], ['PW', '0,80 µs', cyan],
    ['PRI', '420 µs', violet], ['AOA', '048°', green], ['GENLİK', '−44 dBm', amber],
  ];
  fields.forEach(([k, v, c], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const fx = 96 + col * 220, fy = 540 + row * 82;
    D.roundRect(ctx, fx, fy, 204, 64, 12); ctx.fillStyle = withAlpha(c, 0.08); ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.28); ctx.lineWidth = 1.2; ctx.stroke();
    D.text(ctx, k, fx + 14, fy + 21, { size: 9, family: 'mono', weight: 600, color: c, ls: 0.8 });
    D.text(ctx, v, fx + 14, fy + 47, { size: 17, family: 'display', weight: 600, color: '#f4f8fd' });
  });
  D.text(ctx, 'Her yeni darbe bu altı alanla kaydedilir; saniyede binlerce satır oluşabilir.', 96, 712, { size: 10.4, family: 'mono', color: 'rgba(214,228,247,0.68)' });

  // Alt sağ: kütüphane eşleştirme
  D.panel(ctx, 800, 470, 730, 260, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(amber, 0.28), r: 18, alpha: appear(u, 0.2, 0.1) });
  D.text(ctx, 'EĞİTİM KÜTÜPHANESİ EŞLEŞTİRME', 822, 498, { size: 10.2, family: 'mono', weight: 600, color: amber, ls: 0.95 });
  const lib = [
    { id: 'TRN-A', mode: 'Takip radarı', rf: '9,40 GHz', pw: '0,80 µs', pri: '420 µs', c: red, match: 0.96 },
    { id: 'TRN-B', mode: 'Uzak arama', rf: '3,20 GHz', pw: '2,20 µs', pri: '1080 µs', c: cyan, match: 0.93 },
    { id: 'TRN-C', mode: 'Yüzey araması', rf: '5,60 GHz', pw: '1,80 µs', pri: '760 µs', c: violet, match: 0.91 },
  ];
  lib.forEach((l, i) => {
    const yy = 530 + i * 54;
    D.roundRect(ctx, 822, yy, 686, 44, 10); ctx.fillStyle = 'rgba(255,255,255,0.028)'; ctx.fill();
    D.text(ctx, l.id, 838, yy + 26, { size: 11, family: 'mono', weight: 600, color: l.c });
    D.text(ctx, l.mode, 902, yy + 26, { size: 10.2, family: 'mono', color: '#eaf3ff' });
    D.text(ctx, `${l.rf} · ${l.pw} · ${l.pri}`, 1034, yy + 19, { size: 9, family: 'mono', color: 'rgba(214,228,247,0.62)' });
    // eşleşme çubuğu
    D.roundRect(ctx, 1034, yy + 26, 300, 6, 3); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    const wBar = 300 * (l.match * (0.97 + 0.03 * Math.sin(t * 2 + i)));
    D.roundRect(ctx, 1034, yy + 26, wBar, 6, 3); ctx.fillStyle = l.c; ctx.fill();
    D.text(ctx, `%${fmt(l.match * 100, 0)}`, 1462, yy + 26, { size: 10, family: 'mono', weight: 600, color: l.c, align: 'right' });
  });
  D.text(ctx, 'UYARI: Bu kütüphane tamamen kurgusaldır. Gerçek tehdit kütüphaneleri sınıflandırılmıştır ve derste yer almaz.', 822, 708, { size: 9.2, family: 'mono', color: withAlpha(amber, 0.82) });
  D.text(ctx, 'PDW/sn ≈ 4 200', 96, 236, { size: 9, family: 'mono', color: withAlpha(green, 0.8), align: 'left' });
  void scroll; function fmt(v, d) { return Number(v).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d }); }
}

export function renderCh01(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
