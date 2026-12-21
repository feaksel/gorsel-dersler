// Bölüm 05 — Pasif Karşı Tedbirler (4 sahne)
import * as D from '../engine/draw.js';
import { PAL, drawPpi, drawWave, drawAircraft, pulseAlong, statCard, eqCard, panelTitle, photo } from './eh-helpers.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand } = D;
const C = 299792458;

function scene1(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Chaff: Yarım Dalga Dipoller', 'Şerit uzunluğu λ/2 olduğunda rezonans: tek dipol ≈ 0,17 λ², milyonlarca şerit yüzlerce metrekare.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  photo(ctx, 'img/history/lancaster-window.webp', 70, 184, 520, 268, { t, accent: amber, badge: '1943 · LANCASTER “WINDOW” BIRAKIYOR', credit: 'Wikimedia Commons · Public Domain', alpha: al });
  D.panel(ctx, 70, 468, 520, 238, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(amber, 0.26), r: 16, alpha: appear(u, 0.12, 0.1) });
  D.text(ctx, 'NEDEN YARIM DALGA?', 92, 498, { size: 10.2, family: 'mono', weight: 600, color: amber, ls: 0.9 });
  D.paragraph(ctx, 'İnce metal şerit, gelen dalganın elektrik alanıyla rezonansa girdiğinde üzerinde güçlü bir akım dağılımı oluşur ve dalgayı her yöne yeniden yansıtır. Rastgele yönelen şeritlerin ortalama kesiti yaklaşık 0,17·λ²’dir; maksimum rezonans değeri 0,86·λ²’ye kadar çıkabilir.', 92, 524, 476, { size: 11.4, weight: 500, color: 'rgba(228,238,251,0.82)', lh: 1.5, maxLines: 6 });
  // örnek hesap satırı
  const f = 10, lam = C / (f * 1e9);
  D.panel(ctx, 92, 636, 476, 54, { fill: 'rgba(255,179,71,0.08)', stroke: withAlpha(amber, 0.28), r: 10 });
  D.text(ctx, `10 GHz: λ = ${(lam * 100).toFixed(2)} cm → L ≈ λ/2 = ${(lam * 50).toFixed(2)} cm`, 108, 658, { size: 10.6, family: 'mono', weight: 600, color: '#f5f9fe' });
  D.text(ctx, `Tek dipol σ₁ ≈ 0,17λ² = ${(0.17 * lam * lam * 1e4).toFixed(2)} cm²`, 108, 678, { size: 10.2, family: 'mono', color: 'rgba(214,228,247,0.68)' });

  // Sağ: rezonans & dipol animasyonu
  const Rx = 622, Ry = 184, Rw = 908, Rh = 522;
  D.panel(ctx, Rx, Ry, Rw, Rh, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'GELEN DALGA + REZONANS DİPOL BULUTU', Rx + 22, Ry + 27, { size: 10.6, family: 'mono', weight: 600, color: amber, ls: 0.95 });
  const cx = Rx + 420, cy = Ry + 246;
  // gelen dalga (soldan sağa)
  for (let k = 0; k < 4; k++) {
    const ph = mod(t * 0.35 + k / 4, 1);
    const x = Rx + 40 + ph * 330;
    ctx.save(); ctx.globalAlpha = al * (1 - ph) * 0.55;
    ctx.strokeStyle = cyan; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, cy - 150); ctx.quadraticCurveTo(x + 22, cy - 75, x, cy); ctx.quadraticCurveTo(x + 22, cy + 75, x, cy + 150); ctx.stroke();
    ctx.restore();
  }
  D.arrow(ctx, Rx + 40, cy, Rx + 170, cy, { color: cyan, lw: 2.2, head: 9 });
  D.text(ctx, 'gelen radar dalgası', Rx + 46, cy - 170, { size: 9.8, family: 'mono', weight: 600, color: cyan });
  D.text(ctx, `λ = ${(lam * 100).toFixed(2)} cm`, Rx + 60, cy + 34, { size: 10, family: 'mono', color: 'rgba(214,228,247,0.66)' });
  // dipol bulutu
  for (let i = 0; i < 46; i++) {
    const aa = rand(i * 2.3 + 1) * TAU + t * 0.16 * (i % 2 ? 1 : -0.6);
    const rr = 24 + rand(i * 4.7 + 2) * 164;
    const dx = cx + Math.cos(aa) * rr, dy = cy + Math.sin(aa) * rr * 0.78;
    const ang = rand(i * 6.1 + 3) * Math.PI + Math.sin(t * 0.8 + i) * 0.2;
    const len = 24 + 8 * Math.sin(t * 2.4 + i);
    const bright = 0.4 + 0.5 * Math.abs(Math.sin(t * 2.1 + i));
    D.line(ctx, dx - Math.cos(ang) * len / 2, dy - Math.sin(ang) * len / 2, dx + Math.cos(ang) * len / 2, dy + Math.sin(ang) * len / 2,
      { color: withAlpha(i % 4 === 0 ? '#ffffff' : amber, bright * 0.8 * al), lw: 2.2 });
  }
  D.circle(ctx, cx, cy, 186, { stroke: withAlpha(amber, 0.2), lw: 1.4, dash: [5, 6] });
  // sağ taraf: rezonans eğrisi (frekans yanıtı)
  const gx = Rx + 596, gy = Ry + 96, gw = 280, gh = 148;
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
  D.text(ctx, 'RCS(f) · rezonans eğrisi', gx, gy - 12, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.5)' });
  D.text(ctx, 'f →', gx + gw, gy + gh + 17, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'right' });
  const fRes = 0.48;
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 100; i++) {
    const uu = i / 100;
    const resp = 1 / (1 + ((uu - fRes) / 0.075) ** 2) + 0.1;
    const xx = gx + uu * gw, yy = gy + gh - D.clamp(resp, 0, 1.08) * gh * 0.9;
    if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  ctx.strokeStyle = amber; ctx.lineWidth = 2.4; ctx.stroke(); ctx.restore();
  const mk = fRes + 0.08 * Math.sin(t * 0.7);
  const respMk = 1 / (1 + ((mk - fRes) / 0.075) ** 2) + 0.1;
  D.glowDot(ctx, gx + mk * gw, gy + gh - D.clamp(respMk, 0, 1.08) * gh * 0.9, 4, red, 12, 0.95);
  D.line(ctx, gx + fRes * gw, gy + 12, gx + fRes * gw, gy + gh, { color: withAlpha(cyan, 0.4), lw: 1.2, dash: [3, 4] });
  D.text(ctx, 'λ/2 rezonansı', gx + fRes * gw, gy + gh + 17, { size: 8.6, family: 'mono', weight: 600, color: cyan, align: 'center' });
  // alt formül kartları
  const cards = [
    { l: 'DİPOL UZUNLUĞU', v: 'L ≈ λ/2 = c/(2f)', c: cyan },
    { l: 'ORTALAMA KESİT', v: 'σ₁ ≈ 0,17·λ²', c: amber },
    { l: '1 MİLYON ŞERİT', v: `10 GHz → ≈ ${(1e6 * 0.17 * lam * lam).toFixed(0)} m²`, c: red },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.22 + i * 0.09, 0.1);
    const x = 70 + i * 496, y = 720, w = 476, h = 62;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.74)', stroke: withAlpha(cd.c, 0.28), r: 12, alpha: a2 });
    D.text(ctx, cd.l, x + 18, y + 24, { size: 9, family: 'mono', weight: 600, color: cd.c, ls: 0.6, alpha: a2 });
    D.text(ctx, cd.v, x + w - 18, y + 38, { size: 15.5, family: 'display', weight: 600, color: '#f4f8fd', align: 'right', alpha: a2 });
  });
  void green; void violet; void pulseAlong;
}

function scene2(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Chaff Bulutu: Doğuş, Süzülme, Dağılma', 'Bloom ile açılır, rüzgârla sürüklenir, yerçekimiyle alçalır; kesit zamanla değişir.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol: yandan bulut animasyonu
  const Gx = 70, Gy = 184, Gw = 930, Gh = 336;
  D.panel(ctx, Gx, Gy, Gw, Gh, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'BULUT YAŞAM DÖNGÜSÜ · BLOOM → SÜRÜKLENME → DAĞILMA', Gx + 22, Gy + 27, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 0.92 });
  const groundY = Gy + Gh - 46;
  D.line(ctx, Gx + 26, groundY, Gx + Gw - 26, groundY, { color: 'rgba(255,255,255,0.14)', lw: 1.4 });
  // uçak
  const planeX = Gx + 640 + Math.sin(t * 0.25) * 26;
  drawAircraft(ctx, planeX, Gy + 98, 0.86, '#eaf3ff', { alpha: 0.9, rot: 0 });
  D.text(ctx, 'uçak · ~200 m/s', planeX, Gy + 140, { size: 9.2, family: 'mono', weight: 600, color: '#eaf3ff', align: 'center' });
  // döngü: yeni bulut salınımı
  const cyc = mod(t / 14, 1);
  const age = cyc * 30; // s (hızlandırılmış)
  const releaseX = Gx + 420, releaseY = Gy + 120;
  const drift = age * 5.5 * 1.7; // px
  const fall = age * 2.2;
  const radius = 18 + age * 3.1;
  const cloudX = releaseX + drift;
  const cloudY = releaseY + fall;
  // bırakma izi
  D.line(ctx, Gx + 420, Gy + 140, cloudX, cloudY, { color: withAlpha(amber, 0.16), lw: 1.4, dash: [3, 6] });
  for (let i = 0; i < 54; i++) {
    const aa = rand(i * 2.7 + 1) * TAU + t * 0.35 * (i % 2 ? 1 : -1);
    const rr = radius * Math.sqrt(rand(i * 4.1 + 2));
    const px = cloudX + Math.cos(aa) * rr, py = cloudY + Math.sin(aa) * rr * 0.64;
    const tw = 0.25 + 0.5 * Math.abs(Math.sin(t * 1.3 + i));
    ctx.fillStyle = withAlpha(i % 5 === 0 ? '#ffffff' : amber, tw * 0.72 * al);
    ctx.beginPath(); ctx.arc(px, py, 1.3 + rand(i * 1.7) * 1.2, 0, TAU); ctx.fill();
  }
  D.circle(ctx, cloudX, cloudY, radius, { stroke: withAlpha(amber, 0.3), lw: 1.3, dash: [4, 5] });
  D.text(ctx, `bulut yaşı ≈ ${age.toFixed(0)} s`, cloudX, Math.max(Gy + 56, cloudY - radius * 0.64 - 12), { size: 9.4, family: 'mono', weight: 600, color: amber, align: 'center' });
  // rüzgar oku
  const windN = 12;
  D.arrow(ctx, Gx + 60, groundY - 22, Gx + 60 + windN * 6, groundY - 22, { color: violet, lw: 1.8, head: 6 });
  D.text(ctx, `rüzgâr ${windN} m/s`, Gx + 60, groundY - 32, { size: 9, family: 'mono', color: violet });
  // düşüş oku
  D.arrow(ctx, cloudX, cloudY + radius * 0.64 + 8, cloudX, cloudY + radius * 0.64 + 34, { color: cyan, lw: 1.6, head: 6 });
  D.text(ctx, '−1 m/s düşüş', cloudX + 8, cloudY + radius * 0.64 + 26, { size: 8.6, family: 'mono', color: cyan });
  D.text(ctx, 'Bulut rüzgârla sürüklenir; uçakla arasındaki hız farkı Doppler süzgecinin anahtarıdır.', Gx + 22, Gy + Gh - 16, { size: 10.2, family: 'mono', color: 'rgba(214,228,247,0.68)' });

  // Sağ üst: PPI iz
  const Px = 1024, Py = 184, Pw = 506, Ph = 236;
  D.panel(ctx, Px, Py, Pw, Ph, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(cyan, 0.24), r: 16, alpha: al });
  D.text(ctx, 'RADAR EKRANI · CHAFF + UÇAK', Px + 20, Py + 24, { size: 10, family: 'mono', weight: 600, color: cyan, ls: 0.9 });
  drawPpi(ctx, Px + 158, Py + 132, 86, t, {
    accent: red, accent2: amber, sweepSpeed: 0.9, rings: 3, labels: false,
    blips: [{ r: 0.66, azDeg: 28, color: '#eaf3ff', size: 4.4, ring: 8, label: 'uçak' }],
    chaff: { azDeg: 42, r: 0.58, spread: 0.55, count: 30, drift: 0.04, color: '#ffe3bd', alpha: 0.9 },
  });
  D.paragraph(ctx, 'Chaff birkaç saniyede açılır (bloom), genişler ve radar ekranında izi bulandırır. Ancak bulut neredeyse rüzgâr hızıyla gider; uçağın hızı çok daha yüksektir.', Px + 274, Py + 62, 216, { size: 10.4, weight: 500, color: 'rgba(228,238,251,0.8)', lh: 1.48, maxLines: 7 });

  // Sağ alt + alt: RCS zaman eğrisi
  const Cx = 70, Cy = 540, Cw = 1460, Ch = 194;
  D.panel(ctx, Cx, Cy, Cw, Ch, { fill: 'rgba(8,14,26,0.76)', stroke: withAlpha(amber, 0.24), r: 16, alpha: appear(u, 0.2, 0.1) });
  D.text(ctx, 'RADAR ÇÖZÜNÜRLÜK HÜCRESİNDEKİ ETKİN RCS · ZAMANLA DEĞİŞİM (öğretici model)', Cx + 20, Cy + 26, { size: 10.2, family: 'mono', weight: 600, color: amber, ls: 0.85 });
  const gx = Cx + 58, gy = Cy + 44, gw = Cw - 94, gh = 112;
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  const tMax = 60;
  for (let i = 0; i <= 6; i++) {
    const xx = gx + (i / 6) * gw;
    D.line(ctx, xx, gy, xx, gy + gh, { color: 'rgba(255,255,255,0.045)', lw: 1 });
    D.text(ctx, `${i * 10}s`, xx, gy + gh + 15, { size: 8.6, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'center' });
  }
  D.text(ctx, 'dBsm', gx - 8, gy + 4, { size: 8.6, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'right' });
  // model: N=2M, 10GHz, hücre hacmi Vres=2.15e6 m^3, r(t)=12+(1.8+0.06*wind)t
  const lam = C / 10e9;
  const sigmaTot = 2e6 * 0.17 * lam * lam;
  const Vres = 2.15e6;
  const rcsAt = (tt) => {
    const r = 12 + (1.8 + 0.06 * 8) * tt;
    const V = (4 / 3) * Math.PI * r ** 3;
    const cell = Math.min(1, Vres / V);
    return 10 * Math.log10(Math.max(sigmaTot * cell, 1e-6));
  };
  const yLo = 8, yHi = 28;
  const Y = (db) => gy + gh - ((D.clamp(db, yLo, yHi) - yLo) / (yHi - yLo)) * gh;
  [10, 15, 20, 25].forEach((db) => {
    D.line(ctx, gx, Y(db), gx + gw, Y(db), { color: 'rgba(255,255,255,0.045)', lw: 1 });
    D.text(ctx, `${db}`, gx - 8, Y(db), { size: 8.4, family: 'mono', color: 'rgba(204,220,242,0.44)', align: 'right', baseline: 'middle' });
  });
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 120; i++) {
    const tt = (i / 120) * tMax;
    const xx = gx + (tt / tMax) * gw, yy = Y(rcsAt(tt));
    if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  ctx.strokeStyle = amber; ctx.lineWidth = 2.6; ctx.shadowColor = amber; ctx.shadowBlur = 9; ctx.stroke(); ctx.restore();
  const nowT = (cyc * 30) % tMax;
  D.line(ctx, gx + (nowT / tMax) * gw, gy, gx + (nowT / tMax) * gw, gy + gh, { color: withAlpha(cyan, 0.55), lw: 1.3, dash: [4, 4] });
  D.glowDot(ctx, gx + (nowT / tMax) * gw, Y(rcsAt(nowT)), 4.2, red, 12, 0.95);
  D.text(ctx, `şu an: ${rcsAt(nowT).toFixed(1)} dBsm`, gx + (nowT / tMax) * gw + 12, Math.max(gy + 14, Y(rcsAt(nowT)) - 10), { size: 9.6, family: 'mono', weight: 600, color: red });
  // aşama etiketleri
  ['BLOOM', 'SÜRÜKLENME', 'DAĞILMA'].forEach((lb, i) => {
    const xx = gx + (0.1 + i * 0.36) * gw;
    D.tag(ctx, xx, gy + 14, lb, { color: 'rgba(214,228,247,0.8)', bg: 'rgba(8,14,26,0.86)', border: 'rgba(255,255,255,0.14)', size: 8.6, align: 'left' });
  });
  void eqCard; void statCard; void green;
}

function scene3(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Flare, Decoy ve Soğurucu Kaplamalar', 'Pasif önlemler çok bantlıdır: kızılötesi flare, radar decoy’ı ve radar soğurucu malzemeler.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  photo(ctx, 'img/history/f16-flares.webp', 70, 184, 470, 250, { t, accent: amber, badge: 'F-16 · FLARE SALIMI (1986)', credit: 'Wikimedia Commons · Public Domain', alpha: al });
  D.panel(ctx, 70, 450, 470, 256, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(red, 0.26), r: 16, alpha: appear(u, 0.12, 0.1) });
  D.text(ctx, 'KIZILÖTESİ ALDATMA (IRCM)', 92, 480, { size: 10.2, family: 'mono', weight: 600, color: red, ls: 0.9 });
  D.paragraph(ctx, 'Isı güdümlü bir füze motorun kızılötesi parlamasını arar. Atılan flare’ler yüksek sıcaklıkta yanan parçacıklar oluşturur; füze sensörü daha parlak kaynağa kilitlenebilir. Bu bir radar önlemi değil, IR spektrumundaki karşı tedbirdir.', 92, 506, 426, { size: 11.4, weight: 500, color: 'rgba(228,238,251,0.82)', lh: 1.5, maxLines: 6 });
  D.text(ctx, 'Spektrumun farklı bantları → farklı sensörler', 92, 684, { size: 10.4, family: 'mono', weight: 600, color: amber });

  // Sağ: üç sütun
  const cols = [
    { t: 'IR FLARE', s: 'kızılötesi yem', c: red, k: 0 },
    { t: 'RADAR DECOY', s: 'sahte yankı / çekilen yem', c: cyan, k: 1 },
    { t: 'RAM / SOĞURUCU', s: 'enerjiyi sönümleyen kaplama', c: green, k: 2 },
  ];
  cols.forEach((cd, i) => {
    const a2 = appear(u, 0.08 + i * 0.1, 0.1);
    const x = 574 + i * 324, y = 184, w = 304, h = 522;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(cd.c, 0.3), r: 18, alpha: a2 });
    D.text(ctx, cd.t, x + 18, y + 30, { size: 11, family: 'mono', weight: 600, color: cd.c, ls: 0.8, alpha: a2 });
    D.text(ctx, cd.s, x + 18, y + 50, { size: 9.8, family: 'mono', color: 'rgba(214,228,247,0.62)', alpha: a2 });
    // animasyon alanı
    const ax = x + 18, ay = y + 72, aw = w - 36, ah = 214;
    D.panel(ctx, ax, ay, aw, ah, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.06)', r: 12, alpha: a2 });
    if (cd.k === 0) {
      // füze + flare bulutu
      const px = ax + 58, py = ay + ah / 2;
      drawAircraft(ctx, px, py + 42, 0.44, '#eaf3ff', { alpha: 0.85, rot: 0.05 });
      for (let k = 0; k < 5; k++) {
        const ph = mod(t * 0.45 + k / 5, 1);
        const fx = px + 30 + ph * (aw - 90), fy = py - 12 + ph * 64 + Math.sin(ph * 8 + k) * 8;
        const rad = 6 + 12 * Math.sin(Math.PI * ph);
        const gg = ctx.createRadialGradient(fx, fy, 0, fx, fy, rad * 2.2);
        gg.addColorStop(0, withAlpha('#fff3c4', (1 - ph) * 0.95)); gg.addColorStop(0.45, withAlpha(red, (1 - ph) * 0.8)); gg.addColorStop(1, withAlpha(red, 0));
        ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(fx, fy, rad * 2.2, 0, TAU); ctx.fill();
        D.line(ctx, fx, fy, fx - 4, fy + 12, { color: withAlpha('#ffd6a0', (1 - ph) * 0.5), lw: 1.4 });
      }
      // gelen füze
      const mp = mod(t * 0.3, 1);
      D.glowDot(ctx, ax + aw - 30 - mp * 100, ay + ah - 42 - mp * 38, 3, amber, 10, 0.85 * Math.min(1, mp * 6, (1 - mp) * 5));
    } else if (cd.k === 1) {
      // uçak + decoy yayın
      drawAircraft(ctx, ax + 70, ay + 128, 0.6, '#eaf3ff', { alpha: 0.9, rot: -0.08 });
      const dx = ax + 206, dy = ay + 84;
      D.roundRect(ctx, dx - 16, dy - 10, 32, 20, 5); ctx.fillStyle = withAlpha(cyan, 0.2); ctx.fill(); ctx.strokeStyle = cyan; ctx.lineWidth = 1.8; ctx.stroke();
      for (let k = 0; k < 3; k++) { const ph = mod(t * 0.6 + k / 3, 1); D.circle(ctx, dx, dy, 12 + ph * 58, { stroke: withAlpha(cyan, (1 - ph) * 0.55), lw: 1.6 }); }
      D.line(ctx, ax + 106, ay + 128, dx - 18, dy + 4, { color: withAlpha(cyan, 0.3), lw: 1.2, dash: [3, 4] });
    } else {
      // soğurucu yüzey + gelen/soğrulan dalga
      const sx = ax + 46, sy = ay + 54, sw = aw - 92, sh = 110;
      D.roundRect(ctx, sx, sy, sw, sh, 8); ctx.fillStyle = withAlpha(green, 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(green, 0.5); ctx.lineWidth = 1.6; ctx.stroke();
      D.hatch(ctx, sx + 4, sy + 4, sw - 8, sh - 8, { color: withAlpha(green, 0.18), step: 12, lw: 1 });
      for (let k = 0; k < 4; k++) {
        const ph = mod(t * 0.4 + k / 4, 1);
        const x = ax + 12 + ph * 62;
        const y = sy + 22 + k * 22;
        D.arrow(ctx, x, y, x + 26, y, { color: withAlpha(cyan, (1 - ph) * 0.85), lw: 1.6, head: 5 });
        const absorbed = Math.floor(mod(t * 3 + k, 3));
        D.circle(ctx, sx + 20 + absorbed * 26, sy + sh - 16, 2.4, { fill: withAlpha(red, 0.35 + 0.4 * Math.sin(t * 5 + k)) });
      }
      D.text(ctx, 'gelen enerji → ısı', ax + 18, ay + ah - 14, { size: 8.8, family: 'mono', color: 'rgba(214,228,247,0.6)' });
    }
    // açıklama
    const desc = [
      'Flare, ısı arayıcı başlığı hedeften uzaklaştırmak için kullanılır; rüzgâr ve itki ile sürüklenir.',
      'Radar decoy’ı, gelen darbeyi yükseltip geri yansıtarak veya yayınlayarak gerçek uçaktan daha güçlü (bazen yanlış yönde) bir hedef yaratır.',
      'Radar soğurucu malzeme (RAM), gelen dalganın bir kısmını iç yansımalarla sönümler; şekillendirmeyle birlikte RCS’i düşürür.',
    ][i];
    D.paragraph(ctx, desc, x + 18, y + 314, w - 36, { size: 10.8, weight: 500, color: 'rgba(228,238,251,0.82)', lh: 1.5, maxLines: 5, alpha: a2 });
    D.tag(ctx, x + 18, y + h - 22, ['IRCM', 'DECOY', 'RAM'][i], { color: cd.c, bg: withAlpha(cd.c, 0.1), border: withAlpha(cd.c, 0.3), size: 8.8, alpha: a2 });
  });
  // alt şerit not
  D.panel(ctx, 574, 720, 952, 62, { fill: 'rgba(8,14,26,0.74)', stroke: withAlpha(amber, 0.24), r: 14, alpha: appear(u, 0.4, 0.1) });
  D.text(ctx, 'Her önlem belirli bir sensör ve bant içindir; hiçbiri tek başına bütün tehditlere karşı sihirli değildir.', 1050, 756, { size: 11, family: 'mono', color: 'rgba(232,241,253,0.8)', align: 'center', alpha: appear(u, 0.4, 0.1) });
  void violet; void drawWave;
}

function scene4(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('RCS Yönetimi ve Gizlilik (Stealth)', 'Görünmezlik değil, tespit menzilini kısaltmak: kesiti küçültmek radar menzilini dördüncü kökle daraltır.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol: şekillendirme & saçılma
  const Lx = 70, Ly = 184, Lw = 880, Lh = 400;
  D.panel(ctx, Lx, Ly, Lw, Lh, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'ŞEKİLLENDİRME · GELEN ENERJİYİ SAPTIRMAK', Lx + 22, Ly + 27, { size: 10.6, family: 'mono', weight: 600, color: amber, ls: 0.95 });
  const cx = Lx + 400, cy = Ly + 214;
  // açılı gövde (uçak silüeti dönmüş)
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.18 + 0.1 * Math.sin(t * 0.5));
  ctx.beginPath();
  ctx.moveTo(-160, 10); ctx.lineTo(-70, -22); ctx.lineTo(10, -26); ctx.lineTo(88, -6); ctx.lineTo(174, 14); ctx.lineTo(86, 16); ctx.lineTo(18, 28); ctx.lineTo(-56, 26); ctx.lineTo(-134, 38); ctx.closePath();
  ctx.fillStyle = 'rgba(210,224,245,0.14)'; ctx.fill(); ctx.strokeStyle = '#eaf3ff'; ctx.lineWidth = 2.4; ctx.stroke();
  D.line(ctx, -90, -2, -56, 8, { color: withAlpha('#eaf3ff', 0.35), lw: 1.2 });
  D.line(ctx, 20, -16, 60, -2, { color: withAlpha('#eaf3ff', 0.35), lw: 1.2 });
  // yansıma okları (yanlara saptırılmış)
  for (let k = 0; k < 4; k++) {
    const ph = mod(t * 0.5 + k / 4, 1);
    const ox = cx - 120 + ph * 220 * (k % 2 ? 1 : -0.7);
    D.arrow(ctx, cx - 160 + k * 40, cy - 110 + k * 6, cx - 110 + k * 42, cy - 42 + k * 8, { color: withAlpha(cyan, (1 - ph * 0.5) * 0.6), lw: 1.6, head: 6, dash: [4, 4] });
  }
  ctx.restore();
  // gelen dalgalar (soldan)
  for (let k = 0; k < 4; k++) {
    const ph = mod(t * 0.35 + k / 4, 1);
    const xx = Lx + 50 + ph * 190;
    ctx.save(); ctx.globalAlpha = al * (1 - ph) * 0.5; ctx.strokeStyle = cyan; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(xx, cy - 96); ctx.quadraticCurveTo(xx + 18, cy - 48, xx, cy); ctx.quadraticCurveTo(xx + 18, cy + 48, xx, cy + 96); ctx.stroke(); ctx.restore();
  }
  D.text(ctx, 'radar dalgası', Lx + 54, cy - 108, { size: 9.6, family: 'mono', weight: 600, color: cyan });
  // saptırılmış yansımalar (yukarı/aşağı)
  for (let k = 0; k < 6; k++) {
    const ph = mod(t * 0.45 + k / 6, 1);
    const dir = k % 2 ? 1 : -1;
    const sx = cx - 40 + (k * 37) % 160, sy = cy + dir * (30 + ph * 96);
    D.glowDot(ctx, sx + dir * 24 * ph, sy, 2.6, amber, 10, (1 - ph) * 0.8);
  }
  D.text(ctx, 'dik yansımalar başka yönlere saptırılır', cx + 10, cy + 142, { size: 10, family: 'mono', color: 'rgba(214,228,247,0.68)', align: 'center' });
  // alt: 4 yöntem çipi
  const methods = [
    ['ŞEKİLLENDİRME', 'dik açıları kaldır, enerjiyi saptır', cyan],
    ['RAM', 'soğurucu katman enerjiyi sönümler', green],
    ['PASİF İPTAL', 'yüzey yakını yansımaları girişimle bastır', amber],
    ['YAYIN DİSİPLİNİ', 'gereksiz yayın yapma, kendini ele verme', violet],
  ];
  methods.forEach(([k, v, c], i) => {
    const x = Lx + 22 + (i % 2) * 428, y = Ly + Lh - 96 + Math.floor(i / 2) * 42;
    D.roundRect(ctx, x, y, 408, 34, 9); ctx.fillStyle = withAlpha(c, 0.07); ctx.fill();
    D.text(ctx, k, x + 12, y + 22, { size: 9.6, family: 'mono', weight: 600, color: c });
    D.text(ctx, v, x + 126, y + 22, { size: 9.4, family: 'mono', color: 'rgba(214,228,247,0.66)', maxWidth: 272 });
  });

  // Sağ: menzil ölçeği & RCS azaltma
  const Rx = 976, Ry = 184, Rw = 554, Rh = 400;
  D.panel(ctx, Rx, Ry, Rw, Rh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(red, 0.26), r: 18, alpha: al });
  D.text(ctx, 'RCS AZALTMA → MENZİL KAZANCI', Rx + 20, Ry + 27, { size: 10.4, family: 'mono', weight: 600, color: red, ls: 0.92 });
  D.text(ctx, 'R_max ∝ σ^(1/4)', Rx + 20, Ry + 62, { size: 18, family: 'mono', weight: 600, color: '#f2f7fe' });
  const rows = [
    { d: '0 dB', s: 'referans', r: '1,00×', c: cyan },
    { d: '−10 dB', s: 'σ ÷10', r: '0,56×', c: amber },
    { d: '−20 dB', s: 'σ ÷100', r: '0,32×', c: red },
    { d: '−30 dB', s: 'σ ÷1000', r: '0,18×', c: violet },
  ];
  rows.forEach((rw, i) => {
    const yy = Ry + 106 + i * 46;
    const lit = Math.floor(mod(t * 0.18, 1) * 4) === i;
    D.roundRect(ctx, Rx + 20, yy - 20, Rw - 40, 36, 9); ctx.fillStyle = withAlpha(rw.c, lit ? 0.16 : 0.05); ctx.fill();
    D.text(ctx, rw.d, Rx + 34, yy + 2, { size: 12, family: 'mono', weight: 600, color: rw.c });
    D.text(ctx, rw.s, Rx + 130, yy + 2, { size: 10.4, family: 'mono', color: 'rgba(214,228,247,0.66)' });
    D.text(ctx, rw.r, Rx + Rw - 34, yy + 2, { size: 13, family: 'mono', weight: 600, color: '#f4f8fd', align: 'right' });
    D.roundRect(ctx, Rx + 250, yy - 4, 120 * (1 / (i + 1) ** 0.9), 7, 3.5); ctx.fillStyle = rw.c; ctx.fill();
  });
  // canlı radar menzil halkası
  const pcx = Rx + 118, pcy = Ry + 330, pr = 46;
  D.circle(ctx, pcx, pcy, pr, { stroke: withAlpha(cyan, 0.35), lw: 1.4 });
  const ph = mod(t * 0.25, 1) * pr;
  D.circle(ctx, pcx, pcy, 12 + ph, { stroke: withAlpha(amber, 0.5 * (1 - ph / pr)), lw: 1.6 });
  D.circle(ctx, pcx, pcy, 4, { fill: cyan });
  D.text(ctx, 'radar menzili kısalır', pcx, pcy + pr + 18, { size: 9, family: 'mono', color: 'rgba(214,228,247,0.6)', align: 'center' });
  D.paragraph(ctx, 'Kesiti 16 kat küçültmek menzili yarıya indirir. Düşük gözlenebilirlik pahalıdır, bakım ister ve her açıdan aynı değildir; karıştırmayla birleştiğinde yakma menzilini daha da içeri iter.', Rx + 226, Ry + 282, Rw - 250, { size: 10.6, weight: 500, color: 'rgba(228,238,251,0.8)', lh: 1.48, maxLines: 5 });

  // Alt şerit: örnek hesap
  D.panel(ctx, 70, 604, 1460, 136, { fill: 'rgba(8,14,26,0.74)', stroke: withAlpha(amber, 0.24), r: 16, alpha: appear(u, 0.3, 0.1) });
  D.text(ctx, 'ÇÖZÜMLÜ ÖRNEK · RCS 16 KAT KÜÇÜLÜRSE', 92, 634, { size: 10.2, family: 'mono', weight: 600, color: amber, ls: 0.85 });
  D.text(ctx, 'R_yeni / R_eski = (σ_yeni / σ_eski)^(1/4) = (1/16)^(1/4) = 0,5', 92, 668, { size: 16, family: 'mono', weight: 600, color: '#f2f7fe' });
  D.text(ctx, 'Radar menzili yarıya iner · −12 dB RCS azalması · aynı tespit olasılığı için radarın iki kat yaklaşması gerekir', 92, 700, { size: 11, family: 'mono', color: 'rgba(214,228,247,0.68)' });
  D.tag(ctx, 1490, 660, 'LO + EA birlikte', { color: '#07130c', bg: green, size: 9.6, align: 'right', weight: 700 });
  void drawPpi; void statCard;
}

export function renderCh05(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
