// Bölüm 03 — Karıştırma Teknikleri (5 sahne)
import * as D from '../engine/draw.js';
import { PAL, drawPpi, drawSpectrum, drawPulseTrain, drawWave, photo, drawAircraft, drawTruck, pulseAlong, statCard, eqCard, drawBlock, panelTitle } from './eh-helpers.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand } = D;

function scene1(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Gürültü Karıştırma: Baraj ve Nokta', 'Aynı toplam güç, farklı spektral yoğunluk: dar bant mı yoğun, geniş bant mı her yere ulaşan?');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol: büyük spektrum
  const Sx = 70, Sy = 184, Sw = 906, Sh = 330;
  D.panel(ctx, Sx, Sy, Sw, Sh, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'RADAR BANDI · NOKTA vs BARAJ KARIŞTIRMA', Sx + 22, Sy + 27, { size: 10.6, family: 'mono', weight: 600, color: amber, ls: 1.0 });
  D.tag(ctx, Sx + Sw - 20, Sy + 24, 'Br = 1 MHz · Bj(baraj) = 100 MHz', { color: cyan, bg: 'rgba(8,14,26,0.86)', border: withAlpha(cyan, 0.3), size: 8.8, align: 'right' });
  const gx = Sx + 54, gy = Sy + 62, gw = Sw - 96, gh = 208;
  const base = gy + gh;
  D.line(ctx, gx, base, gx + gw, base, { color: 'rgba(255,255,255,0.18)', lw: 1.4 });
  D.text(ctx, 'frekans →', gx + gw, base + 17, { size: 9.2, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'right' });
  D.text(ctx, 'güç yoğunluğu', gx, gy - 8, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.46)' });
  // baraj gürültüsü (tüm bant)
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i <= 200; i++) {
    const uu = i / 200;
    const env = 0.26 + 0.05 * Math.sin(uu * 14 + t * 0.7);
    const jag = 0.1 * Math.abs(Math.sin(uu * 67 + t * 5.1)) + 0.07 * rand(i * 2.7 + Math.floor(t * 9) * 0.3);
    const yy = base - (env + jag) * gh;
    if (i === 0) ctx.moveTo(gx, yy); else ctx.lineTo(gx + uu * gw, yy);
  }
  ctx.lineTo(gx + gw, base); ctx.lineTo(gx, base); ctx.closePath();
  ctx.fillStyle = withAlpha(amber, 0.14); ctx.fill();
  ctx.strokeStyle = withAlpha(amber, 0.55); ctx.lineWidth = 1.4; ctx.stroke();
  ctx.restore();
  D.text(ctx, 'BARAJ GÜRÜLTÜSÜ · 100 MHz geniş', gx + gw - 8, gy + 20, { size: 9.6, family: 'mono', weight: 600, color: amber, align: 'right' });
  // nokta gürültüsü (dar bant, güçlü)
  const nf = 0.56;
  const nx = gx + nf * gw;
  ctx.save();
  const ng = ctx.createLinearGradient(0, base - gh * 0.86, 0, base);
  ng.addColorStop(0, withAlpha(red, 0.88)); ng.addColorStop(1, withAlpha(red, 0.1));
  ctx.fillStyle = ng;
  ctx.beginPath();
  ctx.moveTo(nx - 34, base);
  ctx.quadraticCurveTo(nx - 8, base - gh * 0.48, nx, base - gh * (0.8 + 0.06 * Math.sin(t * 3)) );
  ctx.quadraticCurveTo(nx + 8, base - gh * 0.48, nx + 34, base);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  D.glowDot(ctx, nx, base - gh * 0.82, 3.4, red, 12, 0.9);
  D.text(ctx, 'NOKTA GÜRÜLTÜSÜ · 1 MHz', nx, gy + 48, { size: 9.6, family: 'mono', weight: 600, color: red, align: 'center' });
  // radar sinyali
  const sigX = gx + 0.56 * gw;
  D.line(ctx, sigX - 26, base, sigX - 26, base - gh * 0.62, { color: withAlpha(cyan, 0.35), lw: 1.4, dash: [3, 3] });
  D.line(ctx, sigX + 26, base, sigX + 26, base - gh * 0.62, { color: withAlpha(cyan, 0.35), lw: 1.4, dash: [3, 3] });
  D.arrow(ctx, sigX + 40, base - gh * 0.64, sigX + 40, base - gh * 0.2, { color: cyan, lw: 1.8, head: 6, double: true });
  D.text(ctx, 'Br = 1 MHz', sigX + 50, base - gh * 0.56, { size: 9.4, family: 'mono', weight: 600, color: cyan });
  // bant genişliği kaybı görselleştirme
  D.tag(ctx, nx, base - gh * 0.88 - 28, 'nokta: J/S yüksek · Bj ≈ Br → 0 dB ceza', { color: '#ffd6dc', bg: 'rgba(52,12,18,0.92)', border: withAlpha(red, 0.35), size: 8.8, align: 'center' });
  D.tag(ctx, gx + 170, base - gh * 0.4, '100 MHz → 1 MHz alıcıya 1/100 güç = −20 dB', { color: '#1d1203', bg: amber, size: 8.8, align: 'center', weight: 700 });

  // Sağ: foto + not
  photo(ctx, 'img/history/ea18g-sunrise.webp', 1000, 184, 530, 232, { t, accent: red, badge: 'EA-18G GROWLER · ÖRNEK PLATFORM', credit: 'Wikimedia Commons · Public Domain', alpha: appear(u, 0.08, 0.1) });
  D.panel(ctx, 1000, 432, 530, 82, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(red, 0.26), r: 14, alpha: appear(u, 0.16, 0.1) });
  D.text(ctx, 'Temel ödünleşim: güç yoğunluğu ↔ kapsanan bant', 1020, 462, { size: 11.6, family: 'mono', weight: 600, color: red });
  D.text(ctx, 'Frekans bilinmeden baraj; biliniyorsa nokta daha verimli.', 1020, 488, { size: 10.4, family: 'mono', color: 'rgba(214,228,247,0.66)' });

  // Alt: 3 kart
  const cards = [
    { l: 'NOKTA (SPOT)', v: 'Br/Bj ≈ 1', s: 'Tüm güç radarın kanalında; radar atlarsa etkisiz', c: red },
    { l: 'BARAJ (BARRAGE)', v: '−20 dB / 100 MHz', s: 'Frekans bilinmese de her kanala bir pay düşer', c: amber },
    { l: 'SÜPÜRMELİ (SWEPT)', v: 'zaman paylaşımı', s: 'Dar bant tüm spektrumu periyodik dolaşır', c: cyan },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.22 + i * 0.09, 0.1);
    const x = 70 + i * 496, y = 546, w = 476, h = 176;
    statCard(ctx, x, y, w, h, { label: cd.l, value: cd.v, sub: cd.s, color: cd.c, alpha: a2, valueSize: 24 });
    // mini canlı baraj/nokta ikonu
    const ix = x + 26, iy = y + 46, iw = w - 52;
    D.line(ctx, ix, iy + 26, ix + iw, iy + 26, { color: 'rgba(255,255,255,0.1)', lw: 1 });
    if (i === 0) { D.roundRect(ctx, ix + iw * 0.46, iy - 2, 14, 28, 3); ctx.fillStyle = withAlpha(cd.c, 0.55 + 0.2 * Math.sin(t * 4)); ctx.fill(); }
    else if (i === 1) {
      for (let k = 0; k < 30; k++) { const hh = 5 + 9 * Math.abs(Math.sin(k * 1.9 + t * 3)); D.line(ctx, ix + k * (iw / 30), iy + 26, ix + k * (iw / 30), iy + 26 - hh, { color: withAlpha(amber, 0.45), lw: 2 }); }
    } else {
      const sx = ix + mod(t * 0.2, 1) * iw;
      D.roundRect(ctx, sx - 8, iy - 2, 16, 28, 3); ctx.fillStyle = withAlpha(cyan, 0.7); ctx.fill();
    }
    void green; void violet;
  });
}

function scene2(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Swept ve Darbe Karıştırma', 'Zaman ekseninde paylaşılan güç: süpürmeli tarama ve düşük görev çevrimli güçlü darbeler.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol üst: frekans–zaman tarayıcı
  const Wx = 70, Wy = 184, Ww = 920, Wh = 336;
  D.panel(ctx, Wx, Wy, Ww, Wh, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'FREKANS–ZAMAN · SÜPÜRMELİ KARIŞTIRMA', Wx + 22, Wy + 27, { size: 10.6, family: 'mono', weight: 600, color: amber, ls: 1.0 });
  const gx = Wx + 54, gy = Wy + 58, gw = Ww - 86, gh = 224;
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  D.text(ctx, 'frekans →', gx + gw, gy + gh + 18, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'right' });
  D.text(ctx, 'zaman ↓', gx - 42, gy + 14, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.46)' });
  // ızgara
  for (let i = 1; i < 8; i++) D.line(ctx, gx + (gw * i) / 8, gy, gx + (gw * i) / 8, gy + gh, { color: 'rgba(255,255,255,0.04)', lw: 1 });
  // süpürmeli karıştırma izi (diyagonal bant)
  const sweepCols = amber;
  ctx.save(); ctx.beginPath(); ctx.rect(gx, gy, gw, gh); ctx.clip();
  const bandW = 62;
  for (let r = 0; r < 9; r++) {
    const phase = mod(t * 0.18 + r * 0.14, 1);
    const diag = ((r / 9 + t * 0.065) % 1);
    const cx = gx + diag * (gw + bandW) - bandW / 2;
    const cy = gy + ((r * 26 + t * 18) % (gh + 20)) - 10;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.28);
    const gg = ctx.createLinearGradient(-bandW / 2, 0, bandW / 2, 0);
    gg.addColorStop(0, withAlpha(sweepCols, 0)); gg.addColorStop(0.5, withAlpha(sweepCols, 0.5)); gg.addColorStop(1, withAlpha(sweepCols, 0));
    ctx.fillStyle = gg; ctx.fillRect(-bandW / 2, -6, bandW, 12); ctx.restore();
    void phase;
  }
  // radar sinyal darbeleri (dikey çizgiler)
  for (let k = 0; k < 7; k++) {
    const fx = gx + (0.12 + k * 0.125) * gw;
    const period = 34, off = mod(t * 24, period);
    for (let py = gy - off; py < gy + gh; py += period) {
      if (py > gy && py < gy + gh - 16) {
        D.glowDot(ctx, fx, py, 2.4, cyan, 8, 0.82);
        D.line(ctx, fx, py, fx, Math.min(gy + gh, py + 9), { color: withAlpha(cyan, 0.55), lw: 1.5 });
      }
    }
  }
  ctx.restore();
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  D.tag(ctx, gx + 140, gy + 22, 'dar bant gürültü tüm bandı dolaşır', { color: '#1d1203', bg: amber, size: 9, align: 'center', weight: 700 });
  D.tag(ctx, gx + gw - 90, gy + 86, 'radar darbeleri (sabit kanallar)', { color: '#06131a', bg: cyan, size: 8.8, align: 'center', weight: 700 });

  // Sağ üst: darbe karıştırma zaman izi + güç profili
  const Tx = 1016, Ty = 184, Tw = 514, Th = 336;
  D.panel(ctx, Tx, Ty, Tw, Th, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'DARBE KARIŞTIRMA · GÜÇ ZAMAN İZİ', Tx + 20, Ty + 27, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 0.95 });
  const pgx = Tx + 26, pgy = Ty + 66, pgw = Tw - 52, pgh = 112;
  D.line(ctx, pgx, pgy + pgh, pgx + pgw, pgy + pgh, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  D.text(ctx, 'tepe gücü yüksek', pgx, pgy + 12, { size: 8.8, family: 'mono', color: withAlpha(red, 0.8) });
  D.text(ctx, 'ortalama güç düşük', pgx + pgw, pgy + pgh - 8, { size: 8.8, family: 'mono', color: withAlpha(cyan, 0.75), align: 'right' });
  const duty = 0.14;
  const nPulse = 6;
  for (let i = 0; i < nPulse; i++) {
    const ph = mod(t * 0.22 + i / nPulse, 1);
    const x = pgx + ph * pgw;
    ctx.fillStyle = withAlpha(red, 0.8);
    ctx.fillRect(x - 2, pgy + pgh * (1 - 0.88), 7, pgh * 0.88);
    D.glowDot(ctx, x + 1, pgy + pgh * 0.12, 2, red, 8, 0.8);
  }
  D.line(ctx, pgx, pgy + pgh * (1 - 0.26), pgx + pgw, pgy + pgh * (1 - 0.26), { color: withAlpha(cyan, 0.7), lw: 1.6, dash: [5, 4] });
  D.text(ctx, `görev çevrimi %${Math.round(duty * 100)} → ortalama = tepe × 0,14`, pgx, pgy + pgh + 22, { size: 10, family: 'mono', color: 'rgba(214,228,247,0.68)' });
  // eşit ortalama güç karşılaştırma
  const by = Ty + 238;
  D.text(ctx, 'AYNI ORTALAMA GÜÇLE İKİ STRATEJİ', Tx + 20, by, { size: 9.4, family: 'mono', weight: 600, color: violet, ls: 0.8 });
  const bars = [
    { l: 'Sürekli (düşük tepe)', v: 0.26, c: cyan, s: '10 kW tepe · %100' },
    { l: 'Darbe (yüksek tepe)', v: 0.88, c: red, s: '71 kW tepe · %14' },
  ];
  bars.forEach((b, i) => {
    const yy = by + 18 + i * 26;
    D.text(ctx, b.l, Tx + 20, yy + 11, { size: 9.2, family: 'mono', color: 'rgba(214,228,247,0.68)' });
    D.roundRect(ctx, Tx + 180, yy + 2, 190, 13, 5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, Tx + 180, yy + 2, 190 * b.v, 13, 5); ctx.fillStyle = b.c; ctx.fill();
    D.text(ctx, b.s, Tx + Tw - 20, yy + 12, { size: 8.6, family: 'mono', color: b.c, align: 'right' });
  });

  // Alt: üç bilgi kartı
  const cards = [
    { l: 'GÖREV ÇEVRİMİ', v: 'D = τ / PRI', s: 'Ortalama güç = tepe gücü × D; darbe kısa olunca tepe yükselir', c: red },
    { l: 'EŞİK KORUMASI', v: 'PRI + genlik kapısı', s: 'Radar, hedef yankısını gürültü darbesinden ayırmaya çalışır', c: green },
    { l: 'ENERJİ KORUNUMU', v: 'geniş + güçlü = imkânsız', s: 'Sınırlı güç kaynağı bant, zaman ve menzil arasında paylaşılır', c: amber },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.2 + i * 0.09, 0.1);
    const x = 70 + i * 496, y = 552, w = 476, h = 170;
    statCard(ctx, x, y, w, h, { label: cd.l, value: cd.v, sub: cd.s, color: cd.c, alpha: a2, valueSize: 24 });
  });
  void drawPulseTrain; void drawSpectrum;
}

function scene3(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Aldatma (Deception) Karıştırma', 'Radarı kör etmek yerine yanlış görmek: radarın kendi darbesinden hazırlanan gecikmeli kopyalar.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol: A-scope benzeri menzil ekranı
  const Ax = 70, Ay = 184, Aw = 930, Ah = 330;
  D.panel(ctx, Ax, Ay, Aw, Ah, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'RADAR EKRANI · GERÇEK YANKI + SAHTE KOPYALAR', Ax + 22, Ay + 27, { size: 10.6, family: 'mono', weight: 600, color: amber, ls: 0.95 });
  const gx = Ax + 46, gy = Ay + 56, gw = Aw - 80, gh = 190, base = gy + gh;
  D.line(ctx, gx, base, gx + gw, base, { color: 'rgba(255,255,255,0.16)', lw: 1.3 });
  for (let i = 0; i <= 8; i++) {
    const xx = gx + (i / 8) * gw;
    D.line(ctx, xx, gy, xx, base, { color: 'rgba(255,255,255,0.045)', lw: 1 });
    D.text(ctx, `${20 + i * 10}`, xx, base + 17, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.44)', align: 'center' });
  }
  D.text(ctx, 'menzil (km)', gx + gw, base + 33, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.44)', align: 'right' });
  // gürültü tabanı
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 180; i++) {
    const uu = i / 180;
    const yy = base - (4 + 5 * Math.abs(Math.sin(uu * 40 + t * 3.4)) + 6 * rand(i * 2.1 + Math.floor(t * 8) * 0.3));
    if (i === 0) ctx.moveTo(gx, yy); else ctx.lineTo(gx + uu * gw, yy);
  }
  ctx.strokeStyle = withAlpha(violet, 0.45); ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore();
  // gerçek yankı
  const drawEcho = (f, amp, col, w = 16, label = null, dashed = false) => {
    const x = gx + f * gw;
    const h = amp * gh;
    const gg = ctx.createLinearGradient(0, base - h, 0, base);
    gg.addColorStop(0, withAlpha(col, 0.92)); gg.addColorStop(1, withAlpha(col, 0.16));
    ctx.save();
    if (dashed) ctx.setLineDash([4, 4]);
    ctx.fillStyle = gg;
    ctx.beginPath();
    ctx.moveTo(x - w, base);
    ctx.quadraticCurveTo(x - 3, base - h * 0.55, x, base - h);
    ctx.quadraticCurveTo(x + 3, base - h * 0.55, x + w, base);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.restore();
    if (label) D.text(ctx, label, x, base - h - 10, { size: 9.2, family: 'mono', weight: 600, color: col, align: 'center' });
  };
  const trueF = 0.38, drift = mod(t * 0.06, 1);
  drawEcho(trueF, 0.48, green, 15, 'GERÇEK HEDEF');
  const fakeOffsets = [0.07 + 0.02 * Math.sin(t * 0.8), 0.15 + 0.04 * drift, 0.27 + 0.03 * Math.sin(t * 0.5 + 1)];
  fakeOffsets.forEach((off, i) => {
    drawEcho(trueF + off, 0.62 + 0.08 * i + 0.04 * Math.sin(t * 3 + i), i === 2 ? amber : red, 17, i === 2 ? 'SAHTE #3' : `SAHTE #${i + 1}`, i !== 0);
  });
  // range gate
  const gateF = trueF + fakeOffsets[1];
  const gxp = gx + gateF * gw;
  ctx.fillStyle = withAlpha(cyan, 0.09); ctx.fillRect(gxp - 26, gy, 52, gh);
  D.line(ctx, gxp - 26, gy, gxp - 26, base, { color: withAlpha(cyan, 0.55), lw: 1.3, dash: [4, 4] });
  D.line(ctx, gxp + 26, gy, gxp + 26, base, { color: withAlpha(cyan, 0.55), lw: 1.3, dash: [4, 4] });
  D.text(ctx, 'takip kapısı', gxp, gy + 16, { size: 9, family: 'mono', weight: 600, color: cyan, align: 'center' });
  // alt bilgi
  D.text(ctx, 'Sahte kopyaların genliği ve gecikmesi radarın kapısını yavaşça gerçek hedeften uzaklaştırır.', Ax + 22, Ay + Ah - 18, { size: 10.6, family: 'mono', color: 'rgba(214,228,247,0.68)' });

  // Sağ: 3 aldatma ekseni kartı
  const modes = [
    { t: 'MENZİL (RGPO)', d: 'Gecikmeyi kademeli artır', c: red, key: 'range' },
    { t: 'HIZ (VGPO)', d: 'Doppler kaymasını kaydır', c: violet, key: 'vel' },
    { t: 'AÇI (AGPO)', d: 'Faz/genlikle yön hatasını boz', c: amber, key: 'angle' },
  ];
  modes.forEach((m, i) => {
    const a2 = appear(u, 0.08 + i * 0.1, 0.1);
    const x = 1024, y = 184 + i * 112, w = 506, h = 102;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(m.c, 0.3), r: 15, alpha: a2 });
    D.text(ctx, m.t, x + 18, y + 28, { size: 10.6, family: 'mono', weight: 600, color: m.c, ls: 0.8, alpha: a2 });
    D.text(ctx, m.d, x + 18, y + 50, { size: 10.8, family: 'mono', color: 'rgba(214,228,247,0.66)', alpha: a2 });
    // mini animasyon
    if (m.key === 'range') {
      const bx = x + 230, by = y + 74, bw = 250;
      D.line(ctx, bx, by + 10, bx + bw, by + 10, { color: 'rgba(255,255,255,0.1)', lw: 1 });
      const p = mod(t * 0.45, 1);
      D.glowDot(ctx, bx, by + 10, 3.2, green, 8, 0.9);
      D.glowDot(ctx, bx + p * bw, by + 10, 3.2, m.c, 10, 0.9);
      D.arrow(ctx, bx, by + 10, bx + p * bw, by + 10, { color: withAlpha(m.c, 0.45), lw: 1.4, head: 5 });
    } else if (m.key === 'vel') {
      const bx = x + 230, by = y + 64, bw = 250;
      D.line(ctx, bx, by + 16, bx + bw, by + 16, { color: 'rgba(255,255,255,0.1)', lw: 1 });
      D.circle(ctx, bx + 80, by + 16, 5, { fill: green });
      const off = 76 + mod(t * 0.5, 1) * 100;
      D.circle(ctx, bx + off, by + 16, 5, { stroke: m.c, lw: 2 });
      D.text(ctx, 'f_d', bx + off, by, { size: 8.8, family: 'mono', weight: 600, color: m.c, align: 'center' });
    } else {
      const cx2 = x + 330, cy2 = y + 68;
      for (let k = 0; k < 3; k++) {
        const ph = mod(t * 0.5 + k / 3, 1);
        D.circle(ctx, cx2, cy2, 8 + ph * 42, { stroke: withAlpha(m.c, (1 - ph) * 0.55), lw: 1.5 });
      }
      D.line(ctx, cx2 + 34, cy2, cx2 + 74, cy2 - 8 + 10 * Math.sin(t * 1.8), { color: m.c, lw: 2 });
    }
  });
  // alt sağ kart: 3 aşama
  D.panel(ctx, 1024, 526, 506, 196, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(amber, 0.26), r: 16, alpha: appear(u, 0.3, 0.1) });
  D.text(ctx, 'ALDATMANIN ÜÇ ADIMI', 1044, 554, { size: 10.2, family: 'mono', weight: 600, color: amber, ls: 0.9 });
  ['1 · Yakala ve kilitle', '2 · Belleğe al, kopyala', '3 · Kademeli kaydır'].forEach((s, i) => {
    const yy = 584 + i * 38;
    const act = mod(t * 0.3, 1) > i / 3 - 0.05 && mod(t * 0.3, 1) < (i + 1) / 3 + 0.25;
    D.roundRect(ctx, 1044, yy - 18, 466, 28, 8); ctx.fillStyle = withAlpha(amber, act ? 0.16 : 0.04); ctx.fill();
    D.text(ctx, s, 1060, yy + 2, { size: 11.2, family: 'mono', weight: act ? 600 : 500, color: act ? '#ffe4c2' : 'rgba(214,228,247,0.62)' });
  });
  D.text(ctx, 'DRFM olmadan gecikmeli kopya bu kadar tutarlı olamaz.', 1044, 704, { size: 10, family: 'mono', color: 'rgba(212,226,246,0.55)' });

  // Alt şerit: karşılaştırma
  D.panel(ctx, 70, 530, 930, 192, { fill: 'rgba(8,14,26,0.74)', stroke: withAlpha(cyan, 0.22), r: 16, alpha: appear(u, 0.36, 0.1) });
  D.text(ctx, 'GÜRÜLTÜ KARIŞTIRMA vs ALDATMA', 92, 558, { size: 10.2, family: 'mono', weight: 600, color: cyan, ls: 0.9 });
  const cmp = [
    ['Amaç', 'Radarı kör etmek (maskèleme)', 'Radarı yanlış yönlendirmek'],
    ['Bant', 'Genellikle geniş bant gürültü', 'Radarın darbesine uyumlu dar bant kopya'],
    ['Radar görür mü?', 'Hedef yok, sadece gürültü', 'Sahte hedefler görür ve izler'],
    ['ECCM yanıtı', 'İşleme kazancı, dar bant, Doppler', 'Kodlu dalga, öncü kenar, PRF çeşitleme'],
  ];
  cmp.forEach(([k, a, b], i) => {
    const yy = 586 + i * 31;
    D.text(ctx, k, 92, yy, { size: 9.4, family: 'mono', color: 'rgba(204,220,242,0.5)' });
    D.text(ctx, a, 268, yy, { size: 10.2, family: 'mono', color: 'rgba(236,244,254,0.8)' });
    D.text(ctx, b, 632, yy, { size: 10.2, family: 'mono', color: 'rgba(236,244,254,0.8)' });
    if (i < 3) D.line(ctx, 92, yy + 11, 974, yy + 11, { color: 'rgba(255,255,255,0.055)', lw: 1 });
  });
  void drawPpi; void drawAircraft;
}

function scene4(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Karıştırıcı Geometrisi: Kendini Koruma, Refakat, Uzak Destek', 'Nerede durduğun, ne kadar güç harcadığından bazen daha önemlidir.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol foto
  photo(ctx, 'img/history/ea6b-prowlers.webp', 70, 184, 420, 282, { t, accent: amber, badge: 'EA-6B PROWLER · TARİHSEL ÖRNEK', credit: 'Wikimedia Commons · Public Domain', alpha: al });
  D.panel(ctx, 70, 482, 420, 240, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(amber, 0.26), r: 16, alpha: appear(u, 0.12, 0.1) });
  D.text(ctx, 'GEOMETRİ NEDEN ÖNEMLİ?', 92, 512, { size: 10.2, family: 'mono', weight: 600, color: amber, ls: 0.9 });
  D.paragraph(ctx, 'Kendini koruma J/S ∝ R², uzak destek ise sabit R_j ile J/S ∝ R_t⁴/R_j². Uzak karıştırıcı ana hüzme yerine yan hüzmelere girebilir; bu yüzden anten kazancı ve yan hüzme seviyesi hesabı değiştirir.', 92, 538, 376, { size: 11.4, weight: 500, color: 'rgba(228,238,251,0.8)', lh: 1.5, maxLines: 7 });
  D.text(ctx, 'Aynı güç, farklı geometri → onlarca dB fark.', 92, 704, { size: 10.2, family: 'mono', weight: 600, color: amber });

  // Sağ: harita benzeri geometri paneli
  const Mx = 518, My = 184, Mw = 1012, Mh = 336;
  D.panel(ctx, Mx, My, Mw, Mh, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'GÖREV COĞRAFYASI · ÜÇ KARIŞTIRICI ROLÜ (ŞEMATİK)', Mx + 22, My + 27, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 0.95 });
  const rx = Mx + 98, ry = My + 178;
  // menzil halkaları
  [70, 130, 200, 268].forEach((rr, i) => D.circle(ctx, rx, ry, rr, { stroke: withAlpha(cyan, 0.12 - i * 0.02), lw: 1.2, dash: [4, 6] }));
  D.circle(ctx, rx, ry, 230, { fill: withAlpha(red, 0.04) });
  D.text(ctx, 'radar tehdit alanı', rx, ry + 252, { size: 9, family: 'mono', color: withAlpha(red, 0.6), align: 'center' });
  // radar ikonu
  D.circle(ctx, rx, ry, 22, { fill: 'rgba(8,14,26,0.94)', stroke: cyan, lw: 2 });
  D.line(ctx, rx, ry, rx + Math.cos(t * 1.1) * 30, ry + Math.sin(t * 1.1) * 30, { color: withAlpha(cyan, 0.8), lw: 1.8 });
  D.text(ctx, 'TEHDİT RADARI', rx, ry + 38, { size: 9.2, family: 'mono', weight: 600, color: cyan, align: 'center' });
  // hedef paket (self-protect uçak)
  const px = Mx + 670, py = My + 148;
  drawAircraft(ctx, px, py, 0.8, '#eaf3ff', { alpha: 0.92, rot: Math.PI });
  D.text(ctx, 'KORUNAN PAKET', px, py - 28, { size: 9.4, family: 'mono', weight: 600, color: '#eaf3ff', align: 'center' });
  // self jammer uçağın üstünde
  D.glowDot(ctx, px, py + 22, 4, red, 10, 0.8 + 0.2 * Math.sin(t * 3));
  D.text(ctx, 'kendini koruma', px + 16, py + 30, { size: 8.8, family: 'mono', color: red });
  // escort jammer (paket yanı)
  const ex = Mx + 740, ey = My + 236;
  drawAircraft(ctx, ex, ey, 0.6, amber, { alpha: 0.9, rot: Math.PI - 0.1 });
  D.circle(ctx, ex, ey + 16, 3.4, { fill: amber });
  D.text(ctx, 'refakat', ex + 26, ey + 4, { size: 8.8, family: 'mono', weight: 600, color: amber });
  // standoff jammer (uzak sağ üst, menzil dışı)
  const sx = Mx + 870, sy = My + 92;
  drawAircraft(ctx, sx, sy, 0.66, violet, { alpha: 0.92, rot: Math.PI });
  D.circle(ctx, sx, sy + 18, 3.4, { fill: violet });
  D.text(ctx, 'uzak destek (stand-off)', sx, sy - 26, { size: 8.8, family: 'mono', weight: 600, color: violet, align: 'center' });
  // yollar & dalgalar
  D.line(ctx, rx + 22, ry - 8, px - 34, py + 4, { color: withAlpha(cyan, 0.22), lw: 1.4, dash: [5, 5] });
  // yankı paketleri
  for (let i = 0; i < 5; i++) {
    const s = mod(t * 0.22 + i / 5, 1);
    D.glowDot(ctx, lerp(rx + 24, px - 36, s), lerp(ry - 8, py + 4, s), 2.2, cyan, 8, 0.65 * Math.min(1, s * 8, (1 - s) * 6));
  }
  // karıştırma dalgaları: self (kısa), escort (orta), standoff (uzun)
  const jams = [
    { from: [px, py + 22], col: red, speed: 0.45, n: 5, label: 'J/S ∝ R²' },
    { from: [ex, ey + 16], col: amber, speed: 0.34, n: 4, label: 'refakat: R_t / R_j' },
    { from: [sx, sy + 18], col: violet, speed: 0.25, n: 5, label: 'J/S ∝ R_t⁴ / R_j²' },
  ];
  jams.forEach((j, idx) => {
    D.line(ctx, j.from[0], j.from[1], rx + 20, ry + 10, { color: withAlpha(j.col, 0.17), lw: 1.4, dash: [4, 6] });
    for (let k = 0; k < j.n; k++) {
      const s = mod(t * j.speed + k / j.n, 1);
      const off = Math.sin(s * 20 + t * 6 + idx) * (4 + idx * 2);
      D.glowDot(ctx, lerp(j.from[0], rx + 20, s), lerp(j.from[1], ry + 10, s) + off * Math.sin(s * Math.PI), 2.6, j.col, 10, 0.82 * Math.min(1, s * 8, (1 - s) * 5));
    }
  });
  // açıklama etiketleri
  D.tag(ctx, Mx + Mw - 20, My + 26, 'UZAK KARIŞTIRICI YAN HÜZMEDE', { color: '#f0e4ff', bg: 'rgba(32,18,52,0.92)', border: withAlpha(violet, 0.35), size: 8.6, align: 'right' });
  // alt kısım: anten deseni küçük inset (yan hüzme)
  const ix = Mx + 18, iy = My + Mh - 76;
  D.text(ctx, 'anten deseni: ana hüzme + yan hüzmeler', ix, iy - 4, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.5)' });
  ctx.save(); ctx.beginPath(); ctx.rect(ix, iy + 6, 250, 44); ctx.clip();
  ctx.beginPath();
  for (let i = 0; i <= 120; i++) {
    const uu = i / 120;
    const ang = (uu - 0.5) * Math.PI;
    const main = Math.exp(-Math.pow(ang / 0.12, 2));
    const side = 0.18 * Math.abs(Math.sin(ang * 9)) * Math.exp(-Math.abs(ang) * 0.8);
    const rr = 6 + (main + side) * 34;
    const px2 = ix + 125 + Math.sin(ang) * rr, py2 = iy + 44 - Math.cos(ang) * rr + 4;
    if (i === 0) ctx.moveTo(px2, py2); else ctx.lineTo(px2, py2);
  }
  ctx.strokeStyle = withAlpha(cyan, 0.8); ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();

  // Alt üç kart
  const cards = [
    { l: 'KENDİNİ KORUMA', v: 'R_t = R_j', s: 'J/S ∝ R² · yakma menzili √R_bt', c: red },
    { l: 'REFAKAT', v: 'paketle birlikte', s: 'R_j ≈ R_t + sabit ofset; geometri değişken', c: amber },
    { l: 'UZAK DESTEK', v: 'sabit R_j', s: 'J/S ∝ R_t⁴/R_j² · yan hüzme ve kazanç kritik', c: violet },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.25 + i * 0.1, 0.1);
    const x = 518 + i * 344, y = 544, w = 324, h = 178;
    statCard(ctx, x, y, w, h, { label: cd.l, value: cd.v, sub: cd.s, color: cd.c, alpha: a2, valueSize: 24 });
  });
  void drawTruck; void drawPpi;
}

function scene5(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Karıştırmanın Sınırları: Güç, Enerji, Termal', 'Bir karıştırıcı aynı anda hem çok geniş hem çok güçlü olamaz; enerji ve ısı bütçesi sınırı çizer.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol üst: güç/ısı akış diyagramı
  const Fx = 70, Fy = 184, Fw = 900, Fh = 286;
  D.panel(ctx, Fx, Fy, Fw, Fh, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'GÜÇ, BANT VE ISI BÜTÇESİ', Fx + 22, Fy + 27, { size: 10.6, family: 'mono', weight: 600, color: amber, ls: 1.0 });
  const blocks = [
    { t: 'GÜÇ KAYNAĞI', s: 'uçak / araç', c: cyan },
    { t: 'RF YÜKSELTEÇ', s: 'verim %20–40', c: amber },
    { t: 'ANTEN', s: 'kazanç + bant', c: red },
    { t: 'ATIK ISI', s: 'soğutma sınırı', c: violet },
  ];
  const bw = 190, bh = 86, y0 = Fy + 74;
  blocks.forEach((b, i) => {
    const x = Fx + 28 + i * 218;
    if (i === 3) {
      D.arrow(ctx, x - 20, y0 + bh / 2, x - 20, y0 + bh + 50, { color: withAlpha(violet, 0.5), lw: 1.8, head: 7 });
      D.roundRect(ctx, x + 4, y0 + bh + 26, 164, 46, 11); ctx.fillStyle = withAlpha(violet, 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(violet, 0.45); ctx.lineWidth = 1.4; ctx.stroke();
      D.text(ctx, b.t, x + 86, y0 + bh + 46, { size: 11, family: 'mono', weight: 600, color: b.c, align: 'center' });
      D.text(ctx, b.s, x + 86, y0 + bh + 62, { size: 9, family: 'mono', color: 'rgba(214,228,247,0.62)', align: 'center' });
    } else {
      D.roundRect(ctx, x, y0, bw, bh, 13); ctx.fillStyle = withAlpha(b.c, 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(b.c, 0.45); ctx.lineWidth = 1.5; ctx.stroke();
      D.text(ctx, b.t, x + bw / 2, y0 + 36, { size: 11.4, family: 'mono', weight: 600, color: b.c, align: 'center' });
      D.text(ctx, b.s, x + bw / 2, y0 + 56, { size: 9.2, family: 'mono', color: 'rgba(214,228,247,0.62)', align: 'center' });
      if (i < 2) D.arrow(ctx, x + bw + 4, y0 + bh / 2, x + bw + 22, y0 + bh / 2, { color: 'rgba(220,232,247,0.4)', lw: 1.8, head: 6 });
      // akan enerji
      const ph = mod(t * 0.4 + i * 0.22, 1);
      D.glowDot(ctx, x + ph * bw, y0 - 14, 2.4, b.c, 8, 0.8 * Math.min(1, ph * 8, (1 - ph) * 8));
    }
  });
  // ısı göstergesi (sağ alt bloka bitişik)
  const heat = 0.62 + 0.1 * Math.sin(t * 0.9);
  D.text(ctx, 'Isı yükü', Fx + 648, y0 + bh + 90, { size: 9.2, family: 'mono', color: 'rgba(204,220,242,0.55)' });
  D.roundRect(ctx, Fx + 690, y0 + bh + 78, 150, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  D.roundRect(ctx, Fx + 690, y0 + bh + 78, 150 * heat, 12, 6); ctx.fillStyle = heat > 0.68 ? red : amber; ctx.fill();
  D.text(ctx, `%${Math.round(heat * 100)} termal sınır`, Fx + 690, y0 + bh + 108, { size: 8.8, family: 'mono', color: heat > 0.68 ? red : amber });
  D.text(ctx, 'Isı dışarı atılamazsa yükselteç kısılır veya kapanır.', Fx + 28, Fy + Fh - 18, { size: 10.4, family: 'mono', color: 'rgba(214,228,247,0.68)' });

  // Sağ üst: bant–güç yoğunluğu eğrisi
  const Cx = 996, Cy = 184, Cw = 534, Ch = 286;
  D.panel(ctx, Cx, Cy, Cw, Ch, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'SABİT TOPLAM GÜÇ: BANT ↔ YOĞUNLUK', Cx + 20, Cy + 27, { size: 10.2, family: 'mono', weight: 600, color: amber, ls: 0.92 });
  const gx = Cx + 52, gy = Cy + 58, gw = Cw - 82, gh = 164;
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
  D.text(ctx, 'bant genişliği →', gx + gw, gy + gh + 18, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'right' });
  D.text(ctx, 'güç yoğunluğu', gx, gy - 8, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)' });
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 90; i++) {
    const uu = 0.08 + (i / 90) * 0.86;
    const yy = gy + gh * 0.12 + (1 - 1 / (1 + uu * 14)) * gh * 0.78;
    if (i === 0) ctx.moveTo(gx + uu * gw, yy); else ctx.lineTo(gx + uu * gw, yy);
  }
  ctx.strokeStyle = amber; ctx.lineWidth = 2.6; ctx.stroke(); ctx.restore();
  const markU = 0.34 + 0.08 * Math.sin(t * 0.7);
  const markY = gy + gh * 0.12 + (1 - 1 / (1 + markU * 14)) * gh * 0.78;
  D.line(ctx, gx + markU * gw, gy, gx + markU * gw, gy + gh, { color: withAlpha(cyan, 0.45), lw: 1.1, dash: [3, 4] });
  D.glowDot(ctx, gx + markU * gw, markY, 4.4, red, 12, 0.95);
  D.text(ctx, '2× bant → −3 dB yoğunluk', gx + 12, gy + 28, { size: 9.4, family: 'mono', weight: 600, color: amber });
  D.text(ctx, 'sabit toplam güç', Cx + Cw - 20, Cy + Ch - 16, { size: 9.2, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });

  // Alt kartlar: 3 ölçekleme
  const cards = [
    { l: 'GÜÇ ×2', v: '+3 dB J/S', s: 'Menzil avantajı yalnızca hafif büyür', c: amber },
    { l: 'BANT ×2', v: '−3 dB yoğunluk', s: 'Aynı güç iki kat spektruma yayılır', c: cyan },
    { l: 'MENZİL ETKİSİ', v: 'R_bt ∝ Pj^(−1/2)', s: '4× güç yakma menzilini yarıya indirir', c: green },
    { l: 'SİSTEM MALİYETİ', v: 'ısı + boyut + güç', s: 'Uçakta alan, ağırlık ve soğutma sınırlıdır', c: violet },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.22 + i * 0.09, 0.1);
    const x = 70 + i * 370, y = 498, w = 350, h = 154;
    statCard(ctx, x, y, w, h, { label: cd.l, value: cd.v, sub: cd.s, color: cd.c, alpha: a2, valueSize: 21 });
  });
  // Alt şerit: katmanlı savunma + hukuk notu
  D.panel(ctx, 70, 676, 1460, 70, { fill: 'rgba(8,14,26,0.74)', stroke: withAlpha(amber, 0.24), r: 14, alpha: appear(u, 0.5, 0.1) });
  D.text(ctx, 'Karıştırma tek katmandır:', 92, 704, { size: 10.6, family: 'mono', weight: 600, color: amber, alpha: appear(u, 0.5, 0.1) });
  D.text(ctx, 'pasif önlemler  ·  manevra  ·  düşük gözlenebilirlik  ·  görev planlaması  ·  spektrum disiplini', 312, 704, { size: 11.4, family: 'mono', color: 'rgba(232,241,253,0.84)', alpha: appear(u, 0.5, 0.1) });
  D.text(ctx, 'Radyo spektrumu paylaşılan bir kaynaktır; izinsiz yayın hukuki sorumluluk doğurur.', 92, 728, { size: 9.8, family: 'mono', color: 'rgba(212,226,246,0.55)', alpha: appear(u, 0.5, 0.1) });
  void drawWave; void pulseAlong; void eqCard; void drawBlock; void panelTitle; void red;
}

export function renderCh03(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
