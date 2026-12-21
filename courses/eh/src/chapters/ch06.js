// Bölüm 06 — ECCM: Frekans ve Zaman (5 sahne)
import * as D from '../engine/draw.js';
import { PAL, drawPpi, drawSpectrum, drawPulseTrain, drawWave, drawBlock, pulseAlong, statCard, eqCard, panelTitle, drawAircraft } from './eh-helpers.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand } = D;

function scene1(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Frekans Ajilitesi ve Atlama', 'Atlama hızı, kanalda kalma süresi ve karıştırıcının yakalama süresi arasındaki yarış.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol: frekans–zaman atlama deseni
  const Sx = 70, Sy = 184, Sw = 900, Sh = 360;
  D.panel(ctx, Sx, Sy, Sw, Sh, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'FREKANS ATLAMA DESENİ · HOP vs TAKİPÇİ', Sx + 22, Sy + 27, { size: 10.6, family: 'mono', weight: 600, color: amber, ls: 0.95 });
  const gx = Sx + 48, gy = Sy + 62, gw = Sw - 82, gh = 228;
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  D.text(ctx, 'frekans →', gx + gw, gy + gh + 18, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'right' });
  D.text(ctx, 'zaman ↓', gx - 40, gy + 12, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.46)' });
  for (let i = 1; i < 8; i++) D.line(ctx, gx + (gw * i) / 8, gy, gx + (gw * i) / 8, gy + gh, { color: 'rgba(255,255,255,0.04)', lw: 1 });
  const rows = 9, rowH = gh / rows;
  const hopRateVis = 0.7; // görsel satır/s
  const scroll = t * hopRateVis;
  const base = Math.floor(scroll);
  const frac = scroll - base;
  for (let r = 0; r < rows; r++) {
    const idx = base + r;
    const yy = gy + r * rowH + (1 - frac) * rowH - rowH;
    if (yy < gy - 2 || yy > gy + gh) continue;
    const ch = Math.floor(rand(idx * 3.71 + 1.3) * 10) / 10;
    const cx = gx + (0.06 + 0.86 * ch) * gw;
    const cellW = 30;
    D.glowDot(ctx, cx, yy + rowH * 0.5, 2.6, cyan, 8, 0.8);
    // hop sinyali
    D.roundRect(ctx, cx - cellW / 2, yy + rowH * 0.32, cellW, rowH * 0.34, 4);
    ctx.fillStyle = withAlpha(cyan, 0.55); ctx.fill();
    // follower jammer: aynı frekansa gecikmeli gelir
    const lagFrac = 0.38;
    if (r > 0) {
      const prevIdx = idx - 1;
      const chPrev = Math.floor(rand(prevIdx * 3.71 + 1.3) * 10) / 10;
      const px = gx + (0.06 + 0.86 * chPrev) * gw;
      const barX1 = Math.max(gx, px - cellW / 2 + cellW * lagFrac);
      const barX2 = Math.min(gx + gw, px + cellW / 2 + cellW * (1 - lagFrac));
      D.roundRect(ctx, barX1, yy + rowH * 0.56, Math.max(2, barX2 - barX1), rowH * 0.16, 2);
      ctx.fillStyle = withAlpha(amber, 0.75); ctx.fill();
    }
  }
  D.tag(ctx, gx + 120, gy + 26, 'mavi: radar hop · turuncu: takipçi gecikmesi', { color: '#06131a', bg: cyan, size: 9, align: 'center', weight: 700 });
  D.text(ctx, 'Takipçi her hop’u algılayıp yeni frekansa yerleşene kadar kanal süresi geçmiş olur.', Sx + 22, Sy + Sh - 18, { size: 10.2, family: 'mono', color: 'rgba(214,228,247,0.68)' });

  // Sağ: zaman bütçesi çubukları
  const Rx = 996, Ry = 184, Rw = 534, Rh = 360;
  D.panel(ctx, Rx, Ry, Rw, Rh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(amber, 0.26), r: 18, alpha: al });
  D.text(ctx, 'ZAMAN BÜTÇESİ · DWELL vs YAKALAMA', Rx + 20, Ry + 27, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 0.9 });
  // dwell bar
  const bx = Rx + 30, bw = Rw - 60;
  const acqFrac = 0.28 + 0.08 * Math.sin(t * 0.7);
  D.text(ctx, 'Kanalda kalma süresi (dwell)', bx, Ry + 62, { size: 9.8, family: 'mono', color: 'rgba(214,228,247,0.66)' });
  D.roundRect(ctx, bx, Ry + 74, bw, 24, 7); ctx.fillStyle = withAlpha(cyan, 0.16); ctx.fill();
  D.roundRect(ctx, bx, Ry + 74, bw * acqFrac, 24, 7); ctx.fillStyle = withAlpha(amber, 0.65); ctx.fill();
  D.roundRect(ctx, bx + bw * acqFrac, Ry + 74, bw * (1 - acqFrac), 24, 7); ctx.fillStyle = withAlpha(cyan, 0.55); ctx.fill();
  D.text(ctx, 'yakalama', bx + (bw * acqFrac) / 2, Ry + 90, { size: 8.8, family: 'mono', weight: 600, color: '#1d1203', align: 'center' });
  D.text(ctx, 'etkili karıştırma', bx + bw * acqFrac + (bw * (1 - acqFrac)) / 2, Ry + 90, { size: 8.8, family: 'mono', weight: 600, color: '#06131a', align: 'center' });
  D.text(ctx, `t_acq / dwell ≈ %${Math.round(acqFrac * 100)}`, bx, Ry + 120, { size: 10, family: 'mono', color: amber });
  // dalga: hızlı vs yavaş atlama
  D.text(ctx, 'Hızlı atlama', bx, Ry + 158, { size: 9.8, family: 'mono', weight: 600, color: green });
  for (let k = 0; k < 12; k++) {
    const xx = bx + k * (bw / 12);
    const hh = 10 + 26 * Math.abs(Math.sin((k + Math.floor(t * 5)) * 1.7));
    D.roundRect(ctx, xx + 2, Ry + 198 - hh, bw / 12 - 4, hh, 3); ctx.fillStyle = withAlpha(cyan, 0.55); ctx.fill();
  }
  D.text(ctx, 'Yavaş atlama', bx, Ry + 238, { size: 9.8, family: 'mono', weight: 600, color: red });
  for (let k = 0; k < 4; k++) {
    const xx = bx + k * (bw / 4);
    const hh = 14 + 22 * Math.abs(Math.sin((k + Math.floor(t * 0.7)) * 1.4));
    D.roundRect(ctx, xx + 3, Ry + 286 - hh, bw / 4 - 6, hh, 3); ctx.fillStyle = withAlpha(amber, 0.55); ctx.fill();
  }
  D.text(ctx, 'Hızlı atlama: takipçi yetişemez → ≤ −X dB etki; baraj ise gücünü geniş banda yayar.', Rx + 20, Ry + Rh - 18, { size: 9.4, family: 'mono', color: 'rgba(212,226,246,0.58)', maxWidth: Rw - 40 });
  // Alt: 3 kart
  const cards = [
    { l: 'FREKANS AJİLİTESİ', v: 'darbeden darbeye frekans', s: 'Radar her darbede farklı kanal seçer', c: cyan },
    { l: 'ATLAMA HIZI', v: 'dwell = 1 / hop', s: 'Saniyede binlerce atlama takipçiyi zorlar', c: amber },
    { l: 'BANT AVANTAJI', v: 'B_H / B_s', s: 'Baraj karıştırıcı gücünü binlerce kanala böler', c: green },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.24 + i * 0.1, 0.1);
    statCard(ctx, 70 + i * 496, 566, 476, 160, { label: cd.l, value: cd.v, sub: cd.s, color: cd.c, alpha: a2, valueSize: 22 });
  });
  void drawPpi; void eqCard;
}

function scene2(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Darbe Çeşitleme ve Kodlama', 'Uzun darbeye kod bindir, sonra sıkıştır: menzil çözünürlüğü ve işleme kazancı birlikte gelir.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Üst sol: LFM chirp
  const Ax = 70, Ay = 184, Aw = 760, Ah = 270;
  D.panel(ctx, Ax, Ay, Aw, Ah, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'DOĞRUSAL FREKANS KİPLEME (LFM) · τ = 40 µs, B = 5 MHz', Ax + 22, Ay + 27, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 0.9 });
  const gx = Ax + 36, gy = Ay + 58, gw = Aw - 62, gh = 160;
  D.line(ctx, gx, gy + gh / 2, gx + gw, gy + gh / 2, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  // chirp dalga biçimi (frekans artan)
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 420; i++) {
    const uu = i / 420;
    const phase = TAU * (2 + 12 * uu) * uu * 3.2 - t * 2.2;
    const env = Math.min(1, uu * 18, (1 - uu) * 18);
    const yy = gy + gh / 2 + Math.sin(phase) * gh * 0.36 * env;
    if (i === 0) ctx.moveTo(gx + uu * gw, yy); else ctx.lineTo(gx + uu * gw, yy);
  }
  ctx.strokeStyle = cyan; ctx.lineWidth = 2; ctx.shadowColor = cyan; ctx.shadowBlur = 8; ctx.stroke(); ctx.restore();
  // frekans rampası
  D.line(ctx, gx, gy + gh - 6, gx + gw, gy + 8, { color: withAlpha(amber, 0.55), lw: 1.6, dash: [5, 4] });
  D.text(ctx, 'frekans f(t)', gx + gw - 4, gy + 22, { size: 8.8, family: 'mono', color: amber, align: 'right' });
  D.text(ctx, 'τ = 40 µs', gx, gy + gh + 18, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.5)' });
  D.text(ctx, 'sıkıştırma oranı B·τ = 5 MHz × 40 µs = 200 → 23 dB', Ax + 22, Ay + Ah - 16, { size: 10.4, family: 'mono', weight: 600, color: green });

  // Üst sağ: eşleşmiş süzgeç çıkışı
  const Bx = 854, By = 184, Bw = 676, Bh = 270;
  D.panel(ctx, Bx, By, Bw, Bh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(green, 0.26), r: 18, alpha: al });
  D.text(ctx, 'EŞLEŞMİŞ SÜZGEÇ ÇIKIŞI · SIKIŞTIRILMIŞ TEPE', Bx + 20, By + 27, { size: 10.4, family: 'mono', weight: 600, color: green, ls: 0.9 });
  const cx0 = Bx + 36, cy0 = By + 68, cw = Bw - 66, ch = 138;
  D.line(ctx, cx0, cy0 + ch, cx0 + cw, cy0 + ch, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 240; i++) {
    const uu = i / 240;
    const d = uu - 0.5;
    const main = Math.exp(-Math.pow(d / 0.035, 2));
    const side = 0.16 * Math.exp(-Math.abs(d) / 0.13) * Math.abs(Math.sin(d * 190 - t * 2));
    const v = D.clamp(main + side, 0, 1);
    const xx = cx0 + uu * cw, yy = cy0 + ch - v * ch * 0.9;
    if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  ctx.strokeStyle = green; ctx.lineWidth = 2.4; ctx.shadowColor = green; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
  D.glowDot(ctx, cx0 + cw * 0.5, cy0 + ch * 0.1, 3.6, green, 12, 0.95);
  D.text(ctx, 'dar tepe ≈ 1/B → menzil çözünürlüğü c/(2B)', cx0, By + Bh - 18, { size: 10.4, family: 'mono', color: 'rgba(214,228,247,0.68)' });
  D.tag(ctx, Bx + Bw - 20, By + 26, 'işleme kazancı ≈ 200×', { color: '#07130c', bg: green, size: 9, align: 'right', weight: 700 });

  // Alt sol: Barker kod dizisi
  const Cx = 70, Cy = 478, Cw = 760, Ch = 244;
  D.panel(ctx, Cx, Cy, Cw, Ch, { fill: 'rgba(8,14,26,0.76)', stroke: withAlpha(violet, 0.26), r: 16, alpha: appear(u, 0.18, 0.1) });
  D.text(ctx, 'FAZ KODLAMASI · BARKER(13) ÖRNEĞİ', Cx + 20, Cy + 26, { size: 10.2, family: 'mono', weight: 600, color: violet, ls: 0.85 });
  const bits = [1, 1, 1, 1, 1, -1, -1, 1, 1, -1, 1, -1, 1];
  const stepW = (Cw - 80) / 13;
  bits.forEach((b, i) => {
    const x = Cx + 40 + i * stepW, y = Cy + 78;
    const active = Math.floor(t * 2) % 13 === i;
    D.roundRect(ctx, x + 2, y - 26, stepW - 4, 48, 7); ctx.fillStyle = withAlpha(active ? '#ffffff' : violet, active ? 0.25 : 0.1); ctx.fill();
    ctx.strokeStyle = withAlpha(violet, active ? 0.9 : 0.45); ctx.lineWidth = 1.5; ctx.stroke();
    D.text(ctx, b > 0 ? '+1' : '−1', x + stepW / 2, y + 5, { size: 12, family: 'mono', weight: 600, color: active ? '#ffffff' : violet, align: 'center' });
    D.text(ctx, `${i + 1}`, x + stepW / 2, y - 38, { size: 8.4, family: 'mono', color: 'rgba(204,220,242,0.44)', align: 'center' });
  });
  D.text(ctx, 'Faz kodlu darbe, sıkıştırma sonrası 13 birimlik otokorelasyon tepeciği verir; kopya yanlış kodla zayıf kalır.', Cx + 20, Cy + Ch - 18, { size: 10.4, family: 'mono', color: 'rgba(214,228,247,0.68)', maxWidth: Cw - 40 });

  // Alt sağ: çeşitleme kartları
  const cards = [
    { l: 'DARBE GENİŞLİĞİ', v: 'τ çeşitleme', s: 'Karıştırıcı radar modunu takip edemez', c: amber },
    { l: 'PRF ÇEŞİTLEME', v: 'PRI değişir', s: 'Tekrarlayıcı zamanlamayı bilemez', c: cyan },
    { l: 'İŞLEME KAZANCI', v: '10·log₁₀(B·τ)', s: 'Örnekte ≈ 23 dB işleme kazancı', c: green },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.26 + i * 0.09, 0.1);
    const x = 854, y = 478 + i * 82, w = 676, h = 72;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.76)', stroke: withAlpha(cd.c, 0.28), r: 14, alpha: a2 });
    D.roundRect(ctx, x + 14, y + 16, 4, 40, 2); ctx.fillStyle = withAlpha(cd.c, a2); ctx.fill();
    D.text(ctx, cd.l, x + 30, y + 28, { size: 9.4, family: 'mono', weight: 600, color: cd.c, ls: 0.6, alpha: a2 });
    D.text(ctx, cd.v, x + 30, y + 52, { size: 16, family: 'display', weight: 600, color: '#f4f8fd', alpha: a2 });
    D.text(ctx, cd.s, x + w - 18, y + 44, { size: 9.8, family: 'mono', color: 'rgba(214,228,247,0.66)', align: 'right', alpha: a2 });
  });
  void drawSpectrum; void drawPulseTrain; void red;
}

function scene3(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('PRF Ajilitesi ve Kilitlenme Önleme', 'Sabit ritim öğrenilir; kademeleme ve jitter aldatıcı tekrarlayıcının tahminini bozar.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol: sabit PRI vs jitter
  const Sx = 70, Sy = 184, Sw = 930, Sh = 320;
  D.panel(ctx, Sx, Sy, Sw, Sh, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'DARBE TRENLERİ · SABİT PRI vs KADEMELİ / JİTTERLI', Sx + 22, Sy + 27, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 0.92 });
  const gx = Sx + 40, gw = Sw - 72;
  // sabit
  D.text(ctx, 'Sabit PRI · tahmin edilebilir', gx, Sy + 66, { size: 9.8, family: 'mono', weight: 600, color: red });
  const period = 78, pw = 16, off = mod(t * 30, period);
  for (let x = gx - off; x < gx + gw; x += period) {
    const x1 = Math.max(gx, x), x2 = Math.min(gx + gw, x + pw);
    if (x2 > x1) { D.roundRect(ctx, x1, Sy + 78, x2 - x1, 42, 4); ctx.fillStyle = withAlpha(red, 0.72); ctx.fill(); }
    // aldatıcı kopya aynı ritimle
    if (x + period + pw < gx + gw) { D.roundRect(ctx, Math.max(gx, x + period + 24), Sy + 102, 12, 20, 3); ctx.fillStyle = withAlpha(amber, 0.45); ctx.fill(); }
  }
  D.text(ctx, '↑ tekrarlayıcı bir sonraki darbeyi kolayca öngörür', gx + gw, Sy + 136, { size: 8.8, family: 'mono', color: 'rgba(214,228,247,0.52)', align: 'right' });
  // jitter
  D.text(ctx, 'PRF kademeleme + jitter · tahmin zor', gx, Sy + 176, { size: 9.8, family: 'mono', weight: 600, color: green });
  const jitP = [0, 58, 132, 190, 278, 342, 430, 498, 590, 660, 756, 824];
  const jitOff = mod(t * 26, 60);
  jitP.forEach((px, i) => {
    const x = gx + px - jitOff * 0.35;
    if (x > gx && x + pw < gx + gw) {
      D.roundRect(ctx, x, Sy + 190, pw, 42, 4); ctx.fillStyle = withAlpha(cyan, 0.68); ctx.fill();
      // yanlış tahmin çarpı işareti
      if (i > 0 && i % 2 === 0) {
        const tx = gx + px - jitOff * 0.35 + 30;
        D.line(ctx, tx - 5, Sy + 204, tx + 5, Sy + 216, { color: withAlpha(amber, 0.8), lw: 1.8 });
        D.line(ctx, tx + 5, Sy + 204, tx - 5, Sy + 216, { color: withAlpha(amber, 0.8), lw: 1.8 });
      }
    }
  });
  D.text(ctx, 'Kopya, radarın ritmini kaçırdığı için yanlış zamanda/yere düşer (×).', gx + gw, Sy + 252, { size: 8.8, family: 'mono', color: 'rgba(214,228,247,0.55)', align: 'right' });
  D.text(ctx, 'Ritim bozmak, aldatmaya karşı en ucuz korumalardan biridir.', gx, Sy + 296, { size: 10.4, family: 'mono', color: 'rgba(214,228,247,0.7)' });

  // Sağ: yaklaşım görseli
  const Rx = 1026, Ry = 184, Rw = 504, Rh = 320;
  D.panel(ctx, Rx, Ry, Rw, Rh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(amber, 0.26), r: 18, alpha: al });
  D.text(ctx, 'ALINAN KOPYA vs GERÇEK YANKI', Rx + 20, Ry + 27, { size: 10.2, family: 'mono', weight: 600, color: amber, ls: 0.9 });
  const ax = Rx + 30, ay = Ry + 70, aw = Rw - 60, ah = 160;
  D.line(ctx, ax, ay + ah, ax + aw, ay + ah, { color: 'rgba(255,255,255,0.14)', lw: 1.2 });
  const cyc = mod(t / 6, 1);
  const gpos = 0.2 + 0.6 * cyc;
  // gerçek hedef yankısı
  const trueX = ax + 0.42 * aw;
  const echoH = 88;
  D.roundRect(ctx, trueX - 18, ay + ah - echoH, 36, echoH, 7); ctx.fillStyle = withAlpha(green, 0.65 + 0.1 * Math.sin(t * 5)); ctx.fill();
  D.text(ctx, 'gerçek', trueX, ay + ah - echoH - 10, { size: 9.2, family: 'mono', weight: 600, color: green, align: 'center' });
  // yanlış kopya
  const fakeX = ax + gpos * aw;
  D.roundRect(ctx, fakeX - 13, ay + ah - 66, 26, 66, 6); ctx.fillStyle = withAlpha(amber, 0.6); ctx.fill();
  D.text(ctx, 'kopya', fakeX, ay + ah - 78, { size: 9.2, family: 'mono', weight: 600, color: amber, align: 'center' });
  D.text(ctx, 'jitter sayesinde kopya doğru menzile düşmez', ax, ay + ah + 24, { size: 9.6, family: 'mono', color: 'rgba(214,228,247,0.64)' });
  D.text(ctx, 'PRF = 1 / PRI', Rx + 30, Ry + Rh - 20, { size: 11.4, family: 'mono', weight: 600, color: cyan });

  // Alt: 3 kart
  const cards = [
    { l: 'KADEMELEME (STAGGER)', v: 'birkaç PRI sırayla', s: 'Kısa/uzun aralıklar menzil belirsizliğini dağıtır', c: amber },
    { l: 'JİTTER', v: 'rastgele küçük sapma', s: 'Tekrarlayıcının faz kilidi zorlaşır', c: green },
    { l: 'ÖNCÜ KENAR + PRF SINIRI', v: 'RGPO’ya karşı', s: 'Erken yankıya kilitlen, aşırı erken kopyayı at', c: cyan },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.22 + i * 0.1, 0.1);
    statCard(ctx, 70 + i * 496, 532, 476, 190, { label: cd.l, value: cd.v, sub: cd.s, color: cd.c, alpha: a2, valueSize: 21 });
  });
  void red;
}

function scene4(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('LPI: Düşük Yakalanma Olasılıklı Radar', 'Yüksek tepe gücü yerine geniş banda yayılmış düşük güçlü sürekli dalga: dinleyicinin gürültü tabanına saklanmak.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol: spektrum yoğunluğu karşılaştırması
  const Sx = 70, Sy = 184, Sw = 930, Sh = 336;
  D.panel(ctx, Sx, Sy, Sw, Sh, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'SPEKTRAL GÜÇ YOĞUNLUĞU · DARBE RADAR vs LPI', Sx + 22, Sy + 27, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 0.92 });
  const gx = Sx + 54, gy = Sy + 72, gw = Sw - 90, gh = 196, base = gy + gh;
  D.line(ctx, gx, base, gx + gw, base, { color: 'rgba(255,255,255,0.16)', lw: 1.3 });
  D.line(ctx, gx, gy, gx, base, { color: 'rgba(255,255,255,0.16)', lw: 1.3 });
  // gürültü tabanı / ESM algılama eşiği
  D.line(ctx, gx, base - 62, gx + gw, base - 62, { color: withAlpha(green, 0.55), lw: 1.4, dash: [6, 5] });
  D.text(ctx, 'ESM gürültü tabanı / algılama eşiği', gx + 8, base - 70, { size: 8.8, family: 'mono', weight: 600, color: green });
  // darbe radar tepe
  const pulseF = 0.28 + 0.04 * Math.sin(t * 0.7);
  const px = gx + pulseF * gw;
  const pg = ctx.createLinearGradient(0, gy + 18, 0, base);
  pg.addColorStop(0, withAlpha(red, 0.92)); pg.addColorStop(1, withAlpha(red, 0.08));
  ctx.fillStyle = pg;
  ctx.beginPath(); ctx.moveTo(px - 34, base); ctx.quadraticCurveTo(px - 5, gy + 80, px, gy + 18); ctx.quadraticCurveTo(px + 5, gy + 80, px + 34, base); ctx.closePath(); ctx.fill();
  D.text(ctx, 'DARBE RADARI · yüksek tepe', px, gy + 10, { size: 9.2, family: 'mono', weight: 600, color: red, align: 'center' });
  if (Math.floor(t * 3) % 1 === 0) D.glowDot(ctx, px, gy + 18, 3, red, 10, 0.9);
  // LPI geniş bant düşük
  const lpiY = base - 44 + 6 * Math.sin(t * 2.2);
  ctx.save();
  const lpiG = ctx.createLinearGradient(0, lpiY - 16, 0, base);
  lpiG.addColorStop(0, withAlpha(cyan, 0.5)); lpiG.addColorStop(1, withAlpha(cyan, 0.05));
  ctx.fillStyle = lpiG;
  ctx.beginPath(); ctx.moveTo(gx + 16, base);
  for (let i = 0; i <= 180; i++) {
    const uu = i / 180;
    const yy = base - 18 - 20 * uu - 8 * Math.abs(Math.sin(uu * 38 + t * 2.5 + Math.sin(uu * 9 + t) * 2));
    ctx.lineTo(gx + 16 + uu * (gw - 32), yy);
  }
  ctx.lineTo(gx + gw - 16, base); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = withAlpha(cyan, 0.7); ctx.lineWidth = 1.4; ctx.stroke();
  ctx.restore();
  D.text(ctx, 'LPI · geniş bant, düşük tepe', gx + gw * 0.66, base - 76, { size: 9.2, family: 'mono', weight: 600, color: cyan, align: 'center' });
  D.text(ctx, 'frekans →', gx + gw, base + 18, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'right' });
  D.text(ctx, 'güç / Hz', gx, gy - 10, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.46)' });
  D.text(ctx, 'LPI enerjiyi binlerce kata yayar: ESM’nin tek başına duyması zorlaşır, ama uzun dinleme ve uyumlu işleme avantajı kısaltır.', Sx + 22, Sy + Sh - 18, { size: 10.2, family: 'mono', color: 'rgba(214,228,247,0.68)' });

  // Sağ: menzil avantajı çubukları
  const Rx = 1026, Ry = 184, Rw = 504, Rh = 336;
  D.panel(ctx, Rx, Ry, Rw, Rh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(cyan, 0.26), r: 18, alpha: al });
  D.text(ctx, 'TESPİT MESAFESİ · İDEAL KARŞILAŞTIRMA', Rx + 20, Ry + 27, { size: 10.2, family: 'mono', weight: 600, color: cyan, ls: 0.88 });
  const bars = [
    { l: 'Radar (kendi tespiti)', v: 46, s: '≈ 46 km', c: cyan },
    { l: 'ESM (pasif dinleme)', v: 169, s: '≈ 169 km', c: green },
  ];
  const bx = Rx + 30, bw = Rw - 60;
  bars.forEach((b, i) => {
    const yy = Ry + 76 + i * 74;
    D.text(ctx, b.l, bx, yy, { size: 9.8, family: 'mono', color: 'rgba(214,228,247,0.68)' });
    D.roundRect(ctx, bx, yy + 12, bw, 22, 7); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, bx, yy + 12, Math.max(6, (bw * b.v) / 180) * (0.92 + 0.08 * Math.sin(t * 1.5 + i)), 22, 7); ctx.fillStyle = withAlpha(b.c, 0.78); ctx.fill();
    D.text(ctx, b.s, bx + bw, yy + 28, { size: 10.4, family: 'mono', weight: 600, color: b.c, align: 'right' });
  });
  D.text(ctx, 'Tek yönlü dinleme ≈ 3,7× menzil avantajı', bx, Ry + 228, { size: 11.4, family: 'mono', weight: 600, color: amber });
  D.paragraph(ctx, 'LPI bu avantajı daraltmak için gücü geniş banda yayar, düşük tepe gücü ve yüksek görev çevrimi kullanır; buna karşılık uzun gözlem ve uyumlu alıcı gerekir.', bx, Ry + 252, bw, { size: 10.2, weight: 500, color: 'rgba(228,238,251,0.78)', lh: 1.45, maxLines: 3 });

  // Alt: 3 kart
  const cards = [
    { l: 'DÜŞÜK TEPE GÜCÜ', v: 'gürültüye gömül', s: 'Enerji geniş zamanda ve bantta birikir', c: cyan },
    { l: 'GENİŞ BANT', v: 'FMCW / kodlu', s: 'Frekans modülasyonlu sürekli dalga + sıkıştırma', c: violet },
    { l: 'İŞLEME KAZANCI', v: 'B·T', s: 'Radar kendi yayınını işleyerek kazandırır', c: green },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.24 + i * 0.09, 0.1);
    statCard(ctx, 70 + i * 496, 550, 476, 166, { label: cd.l, value: cd.v, sub: cd.s, color: cd.c, alpha: a2, valueSize: 22 });
  });
  void drawWave; void drawBlock;
}

function scene5(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('ECCM Cephaneliği: Taktik Düzeyde Karşılık', 'Katmanlı koruma: frekans, zaman, uzay ve spektrum disiplini birlikte çalışır; hiçbiri tek başına yeterli değildir.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Merkez kalkan
  const cx = 800, cy = 452;
  ctx.save(); ctx.translate(cx, cy);
  const rot = t * 0.16;
  for (let ring = 0; ring < 3; ring++) {
    ctx.save(); ctx.rotate(ring % 2 ? -rot : rot);
    ctx.beginPath(); ctx.arc(0, 0, 196 + ring * 34, 0, TAU);
    ctx.strokeStyle = withAlpha([cyan, amber, green][ring], 0.25 + 0.1 * Math.sin(t + ring));
    ctx.lineWidth = 2; ctx.setLineDash([18, 14]); ctx.stroke(); ctx.restore();
  }
  ctx.restore();
  // merkez radar
  D.circle(ctx, cx, cy, 95, { fill: 'rgba(8,14,26,0.9)', stroke: withAlpha(green, 0.55), lw: 2 });
  drawPpi(ctx, cx, cy, 74, t, { accent: red, accent2: green, rings: 3, labels: false, sweepSpeed: 1.1, blips: [{ r: 0.56, azDeg: 35 + t * 6, color: '#eaf3ff', size: 3.4 }] });
  D.text(ctx, 'KORUNAN', cx, cy + 128, { size: 10.4, family: 'mono', weight: 600, color: green, align: 'center', ls: 1.2 });
  D.text(ctx, 'RADAR / BAĞLANTI', cx, cy + 146, { size: 10.4, family: 'mono', weight: 600, color: green, align: 'center', ls: 1.2 });

  // Çevresel 6 yetenek kutusu
  const nodes = [
    { l: 'FREKANS ATLAMA', s: 'B_H / B_s kazancı', c: cyan, a: 210 },
    { l: 'PRF ÇEŞİTLEME', s: 'kademe + jitter', c: amber, a: 270 },
    { l: 'DARBE SIKIŞTIRMA', s: 'B·τ işleme kazancı', c: violet, a: 330 },
    { l: 'YAN HÜZME BASTIRMA', s: 'SLB / SLC', c: green, a: 30 },
    { l: 'ADAPTİF HÜZME', s: 'karıştırıcı yönünde null', c: red, a: 90 },
    { l: 'YAYIN DİSİPLİNİ', s: 'EMCON · savaş ihtiyat modu', c: amber, a: 150 },
  ];
  nodes.forEach((nd, i) => {
    const rad = (nd.a * Math.PI) / 180;
    const nx = cx + Math.cos(rad) * 392, ny = cy + Math.sin(rad) * 232;
    const x = nx - 152, y = ny - 40, w = 304, h = 80;
    const a2 = appear(u, 0.05 + i * 0.08, 0.1);
    D.panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.82)', stroke: withAlpha(nd.c, 0.35), r: 14, alpha: a2 });
    D.text(ctx, nd.l, x + 16, y + 30, { size: 10.2, family: 'mono', weight: 600, color: nd.c, ls: 0.7, alpha: a2 });
    D.text(ctx, nd.s, x + 16, y + 52, { size: 10, family: 'mono', color: 'rgba(214,228,247,0.64)', alpha: a2 });
    // bağlantı hattı + akan nokta
    const tx = cx + Math.cos(rad) * 104, ty = cy + Math.sin(rad) * 104;
    const bx = nx - Math.cos(rad) * 156, by = ny - Math.sin(rad) * 42;
    D.line(ctx, bx, by, tx, ty, { color: withAlpha(nd.c, 0.18), lw: 1.4, dash: [4, 5] });
    const ph = mod(t * 0.45 + i / 6, 1);
    D.glowDot(ctx, lerp(bx, tx, ph), lerp(by, ty, ph), 2.4, nd.c, 8, 0.75 * Math.min(1, ph * 7, (1 - ph) * 5));
    D.circle(ctx, nx + Math.cos(rad) * 0, ny, 3.5, { fill: withAlpha(nd.c, 0.8) });
  });
  // Alt bilgi / uyarı
  D.panel(ctx, 390, 724, 820, 50, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(amber, 0.24), r: 12, alpha: appear(u, 0.5, 0.1) });
  D.text(ctx, 'Home-on-jam kavramsal bir risk yaratır; ECCM mühendisliği taktik disiplinle birleşmeden tamamlanmaz.', 800, 755, { size: 10.6, family: 'mono', color: 'rgba(232,241,253,0.8)', align: 'center', alpha: appear(u, 0.5, 0.1) });
  void drawAircraft;
}

export function renderCh06(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
