// Bölüm 03 — Topraklama ve Bonding (5 sahne)
import * as D from '../engine/draw.js';
import * as H from './helpers.js';

const { clamp, lerp, withAlpha, mod, TAU, C } = H;

// ---------------------------------------------------------------------------
// Sahne 1 — Toprak Ne Demek?
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Toprak Ne Demek?', 'Toprak sihirli bir sıfır volt noktası değildir: koruma toprağı, sinyal referansı ve şasi ayrı işler yapar; her iletkenin frekansla artan bir empedansı vardır.');

  // Sol: üç toprak türü
  const kinds = [
    { t: 'Koruma toprağı (PE)', d: 'Güvenlik: kaçak akımı ve arıza akımını güvenli yola taşır; şebeke tesisatının parçasıdır.', c: C.green, sym: 'PE' },
    { t: 'Sinyal referansı', d: 'Devrelerin gerilimini ölçtüğü 0 V referansı; dönüş akımları buradan akar.', c: accent2, sym: '0 V' },
    { t: 'Şasi / gövde toprağı', d: 'Mekanik yapı ve ekranlama yüzeyi; yüksek frekansta dönüş akımı için geniş yol.', c: accent, sym: 'CH' },
  ];
  kinds.forEach((k, i) => {
    const x = 70, y = 196 + i * 142, w = 640, h = 124;
    const a = H.ep(u, 0.03 + i * 0.07, 0.16 + i * 0.07);
    H.card(ctx, x, y, w, h, { stroke: withAlpha(k.c, 0.28), alpha: a });
    D.circle(ctx, x + 62, y + h / 2, 34, { stroke: withAlpha(k.c, 0.7), lw: 2.4, fill: withAlpha(k.c, 0.08), alpha: a });
    D.text(ctx, k.sym, x + 62, y + h / 2 + 6, { size: 16, family: 'mono', weight: 700, color: k.c, align: 'center', alpha: a });
    D.text(ctx, k.t, x + 118, y + 42, { size: 18, family: 'display', weight: 600, color: '#f5f8fd', alpha: a });
    D.paragraph(ctx, k.d, x + 118, y + 68, w - 144, { size: 12.2, weight: 500, color: withAlpha(C.soft, 0.92 * a), lh: 1.46, maxLines: 2 });
    // hareketli akım
    H.flow(ctx, (s) => [lerp(x + 16, x + 100, s), y + h - 14], t + i * 0.3, { count: 2, speed: 0.4, size: 2.8, color: k.c, alpha: 0.8 * a });
  });

  // Sağ: empedans – frekans grafiği
  const R = { x: 750, y: 196, w: 780, h: 404 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'BİR İLETKENİN EMPEDANSI — Z = R + j·2πf·L', accent);
  const gx = R.x + 70, gy = R.y + 76, gw = R.w - 116, gh = 250;
  const fMin = 1e1, fMax = 1e8, zMax = 100; // Ω log
  const px = (f) => gx + (Math.log10(f / fMin) / Math.log10(fMax / fMin)) * gw;
  const py = (z) => gy + gh - (clamp((Math.log10(Math.max(z, 1e-3)) + 3) / 5, 0, 1)) * gh;
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
  [1e1, 1e2, 1e3, 1e4, 1e5, 1e6, 1e7, 1e8].forEach((f) => { ctx.beginPath(); ctx.moveTo(px(f), gy); ctx.lineTo(px(f), gy + gh); ctx.stroke(); });
  [0.01, 0.1, 1, 10, 100].forEach((z) => { ctx.beginPath(); ctx.moveTo(gx, py(z)); ctx.lineTo(gx + gw, py(z)); ctx.stroke(); });
  ctx.restore();
  D.line(ctx, gx, gy - 6, gx, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  D.line(ctx, gx, gy + gh, gx + gw + 8, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  [[1e1, '10 Hz'], [1e2, '100 Hz'], [1e3, '1 kHz'], [1e4, '10 kHz'], [1e5, '100 kHz'], [1e6, '1 MHz'], [1e7, '10 MHz'], [1e8, '100 MHz']].forEach(([f, l]) => D.text(ctx, l, px(f), gy + gh + 20, { size: 10.8, family: 'mono', color: C.dim, align: 'center' }));
  [[0.01, '0,01'], [0.1, '0,1'], [1, '1 Ω'], [10, '10'], [100, '100 Ω']].forEach(([z, l]) => D.text(ctx, l, gx - 10, py(z), { size: 10.8, family: 'mono', color: C.dim, align: 'right', baseline: 'middle' }));
  // 3 eğri: 1 m ince tel (1 µH? 1 nH/mm → 1 m = 1 µH), 100 mm tel (100 nH), geniş örgü (20 nH)
  const curves = [
    { l: '1 m ince tel (≈1 µH)', L: 1e-6, R0: 0.05, c: accent },
    { l: '100 mm tel (≈100 nH)', L: 100e-9, R0: 0.01, c: accent2 },
    { l: 'geniş örgü şerit (≈20 nH)', L: 20e-9, R0: 0.005, c: C.green },
  ];
  curves.forEach((cv, i) => {
    const a = H.ep(u, 0.15 + i * 0.08, 0.3 + i * 0.08);
    ctx.save(); ctx.beginPath();
    for (let j = 0; j <= 120; j++) {
      const f = fMin * Math.pow(fMax / fMin, j / 120);
      const z = Math.hypot(cv.R0, TAU * f * cv.L);
      const xx = px(f), yy = py(z);
      if (j === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
    }
    ctx.strokeStyle = withAlpha(cv.c, 0.95 * a); ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = cv.c; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
  });
  // Çalışma noktası işaretçisi (100 MHz)
  const mf = 1e8;
  D.line(ctx, px(mf), gy, px(mf), gy + gh, { color: 'rgba(255,255,255,0.16)', lw: 1.2, dash: [4, 5] });
  D.glowDot(ctx, px(mf), py(Math.hypot(0.01, TAU * 1e8 * 100e-9)), 6, '#fff', 16, 1);
  H.chip(ctx, px(mf) - 150, py(Math.hypot(0.01, TAU * 1e8 * 100e-9)) - 44, '100 mm tel @ 100 MHz ≈ 63 Ω', accent2, { size: 10.8 });
  // Lejant
  curves.forEach((cv, i) => {
    const lx = R.x + 28 + i * 248, ly2 = R.y + 378;
    D.line(ctx, lx, ly2, lx + 22, ly2, { color: cv.c, lw: 3 });
    D.text(ctx, cv.l, lx + 30, ly2 + 4, { size: 11.2, family: 'mono', color: C.soft });
  });

  // Alt şeritler
  const bottom = [
    { t: '50 Hz’de 1 m tel: |Z| ≈ 0,3 mΩ — neredeyse kısa devre', c: C.green },
    { t: '100 MHz’de aynı tel: |Z| ≈ 628 Ω — artık bir empedans!', c: accent },
  ];
  bottom.forEach((b, i) => {
    const a = H.ep(u, 0.45, 0.6);
    H.card(ctx, 70 + i * 740, 620, 720, 54, { fill: withAlpha(b.c, 0.06), stroke: withAlpha(b.c, 0.24), alpha: a, r: 12 });
    D.text(ctx, b.t, 70 + i * 740 + 22, 653, { size: 14, family: 'mono', weight: 600, color: withAlpha(b.c, 0.95 * a) });
  });
  H.strip(ctx, 70, 692, 1460, 'Toprağı bir nokta değil, tasarlanmış bir dönüş yolu olarak düşünün: hangi frekansta, hangi akım, hangi yoldan dönüyor?', accent2, { size: 13.5, h: 44, alpha: H.ep(u, 0.55, 0.7) });
  D.paragraph(ctx, 'Sahada toprak direnci ölçülürken frekans seçimi kritiktir: 50 Hz’de düşük görünen bir bağlantı, megahertzde onlarca ohm empedans gösterebilir.', 92, 780, 1400, { size: 12.2, weight: 500, color: C.dim, lh: 1.5, maxLines: 2, alpha: H.ep(u, 0.62, 0.76) });
}

// ---------------------------------------------------------------------------
// Sahne 2 — Yıldız, Çok Nokta, Hibrit
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Yıldız, Çok Nokta, Hibrit', 'Düşük frekansta tek noktalı yıldız topraklama ortak empedans kuplajını önler; yüksek frekansta şasiye çok noktalı bağlantı düşük endüktans verir; hibrit ikisini birleştirir.');

  const cols = [
    { t: 'Tek noktalı yıldız', sub: 'DC – ~30 kHz', c: C.green, kind: 'star', pros: ['Dönüş akımları paylaşılmaz', 'Ses uğultusu ve ortak empedans kuplajı düşük', 'Uzun teller HF’de yüksek empedans'] },
    { t: 'Çok noktalı (şasi)', sub: '~100 kHz – GHz', c: accent2, kind: 'multi', pros: ['Kısa, geniş, düşük endüktanslı yollar', 'RF ve anahtarlama akımları için ideal', 'Düşük frekansta toprak döngüsü riski'] },
    { t: 'Hibrit', sub: 'Geniş bant', c: accent, kind: 'hybrid', pros: ['LF için yıldız referans', 'HF için şasiye çok noktalı bağlantı', 'Pratik sistemlerin çoğunda tercih edilir'] },
  ];
  cols.forEach((c, i) => {
    const x = 70 + i * 493, y = 195, w = 470, h = 470;
    const a = H.ep(u, 0.04 + i * 0.09, 0.18 + i * 0.09);
    H.card(ctx, x, y, w, h, { stroke: withAlpha(c.c, 0.3), alpha: a });
    H.kicker(ctx, x + 22, y + 30, c.sub, c.c, { alpha: a });
    D.text(ctx, c.t, x + 22, y + 64, { size: 23, family: 'display', weight: 600, color: '#f5f8fd', alpha: a });
    // diyagram alanı
    const dx = x + 22, dy = y + 86, dw = w - 44, dh = 200;
    D.panel(ctx, dx, dy, dw, dh, { fill: 'rgba(255,255,255,0.025)', stroke: 'rgba(255,255,255,0.07)', r: 13, alpha: a });
    const cxm = dx + dw / 2, cym = dy + dh / 2;
    if (c.kind === 'star') {
      // üç blok üstte, tek referans noktası altta
      const blocks = [[dx + 78, dy + 42], [cxm, dy + 34], [dx + dw - 78, dy + 42]];
      const ref = [cxm, dy + dh - 34];
      blocks.forEach(([bx, by], k) => {
        H.box(ctx, bx - 46, by - 22, 92, 44, `DEVRE ${k + 1}`, null, c.c, { size: 11, alpha: a, r: 9 });
        D.line(ctx, bx, by + 22, ref[0], ref[1], { color: withAlpha(c.c, 0.45 * a), lw: 2 });
        H.flow(ctx, (s) => [lerp(bx, ref[0], s), lerp(by + 22, ref[1], s)], t + k * 0.25, { count: 2, speed: 0.32, size: 3.2, color: c.c, alpha: a });
      });
      D.glowDot(ctx, ref[0], ref[1], 6 + Math.sin(t * 2.4), c.c, 14, a);
      D.text(ctx, 'tek referans noktası', ref[0], ref[1] + 22, { size: 10.5, family: 'mono', color: withAlpha(c.c, 0.85 * a), align: 'center' });
    } else if (c.kind === 'multi') {
      // şasi düzlemi + bloklar doğrudan bağlı
      D.roundRect(ctx, dx + 26, dy + dh - 54, dw - 52, 28, 6); ctx.fillStyle = withAlpha(c.c, 0.16 * a); ctx.fill(); ctx.strokeStyle = withAlpha(c.c, 0.5 * a); ctx.lineWidth = 1.6; ctx.stroke();
      D.text(ctx, 'şasi düzlemi', cxm, dy + dh - 14, { size: 10.5, family: 'mono', color: withAlpha(c.c, 0.8 * a), align: 'center' });
      for (let k = 0; k < 3; k++) {
        const bx = dx + 72 + k * ((dw - 144) / 2);
        H.box(ctx, bx - 44, dy + 34, 88, 44, `DEVRE ${k + 1}`, null, c.c, { size: 11, alpha: a, r: 9 });
        D.line(ctx, bx, dy + 78, bx, dy + dh - 54, { color: withAlpha(c.c, 0.55 * a), lw: 3 });
        H.flow(ctx, (s) => [bx, lerp(dy + 78, dy + dh - 54, s)], t + k * 0.3, { count: 2, speed: 0.42, size: 3.2, color: c.c, alpha: a });
      }
      // yatay akım dalgaları düzlemde
      H.flow(ctx, (s) => [lerp(dx + 40, dx + dw - 40, s), dy + dh - 40], t, { count: 4, speed: 0.3, size: 2.6, color: accent2, alpha: 0.8 * a });
    } else {
      // hibrit: yıldız referans + şasiye kondansatör/şerit bağlantı
      const blocks = [[dx + 78, dy + 40], [cxm, dy + 34], [dx + dw - 78, dy + 40]];
      const ref = [cxm, dy + dh - 68];
      D.roundRect(ctx, dx + 26, dy + dh - 36, dw - 52, 20, 5); ctx.fillStyle = withAlpha(c.c, 0.16 * a); ctx.fill(); ctx.strokeStyle = withAlpha(c.c, 0.45 * a); ctx.stroke();
      blocks.forEach(([bx, by], k) => {
        H.box(ctx, bx - 44, by - 22, 88, 42, `DEVRE ${k + 1}`, null, c.c, { size: 11, alpha: a, r: 9 });
        D.line(ctx, bx, by + 20, ref[0], ref[1], { color: withAlpha(C.green, 0.45 * a), lw: 1.8 });
        H.flow(ctx, (s) => [lerp(bx, ref[0], s), lerp(by + 20, ref[1], s)], t + k * 0.22, { count: 1, speed: 0.35, size: 3, color: C.green, alpha: a });
      });
      D.glowDot(ctx, ref[0], ref[1], 5.5, C.green, 12, a);
      D.line(ctx, ref[0], ref[1], ref[0], dy + dh - 36, { color: withAlpha(C.green, 0.6 * a), lw: 2.4 });
      H.capacitor(ctx, ref[0] + 16, ref[1] + 20, '', accent2, { horizontal: true, plate: 22, gap: 5, alpha: a });
      D.text(ctx, 'yıldız (LF) + şasi bağı (HF)', cxm, dy + dh - 48, { size: 10.2, family: 'mono', color: withAlpha(c.c, 0.8 * a), align: 'center' });
    }
    // artılar
    c.pros.forEach((p, k) => {
      D.circle(ctx, x + 28, y + 322 + k * 40, 3.2, { fill: withAlpha(c.c, 0.85 * a) });
      D.text(ctx, p, x + 40, y + 327 + k * 40, { size: 12.4, family: 'body', weight: 500, color: withAlpha(C.soft, 0.92 * a), maxWidth: w - 64, alpha: a });
    });
    // mini frekans bandı
    const fbY = y + h - 28;
    D.roundRect(ctx, x + 22, fbY - 4, w - 44, 5, 2.5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    const active = (0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.1 + i * 1.9), 2)) * (w - 44);
    D.roundRect(ctx, x + 22, fbY - 4, active, 5, 2.5); ctx.fillStyle = withAlpha(c.c, 0.8 * a); ctx.fill();
  });

  // Geçiş frekansı şeridi
  const ba = H.ep(u, 0.45, 0.6);
  H.card(ctx, 70, 690, 1460, 126, { fill: 'rgba(9,14,26,0.82)', stroke: 'rgba(255,255,255,0.09)', alpha: ba, r: 16 });
  D.text(ctx, 'FREKANSLA TOPRAKLAMA STRATEJİSİ', 94, 722, { size: 12, family: 'mono', weight: 700, color: accent2, alpha: ba });
  const axisY = 766, ax0 = 110, ax1 = 1490;
  D.line(ctx, ax0, axisY, ax1, axisY, { color: 'rgba(255,255,255,0.22)', lw: 2, alpha: ba });
  [[0, 'DC'], [0.25, '1 kHz'], [0.5, '100 kHz'], [0.75, '10 MHz'], [1, '1 GHz']].forEach(([s, l]) => {
    D.line(ctx, lerp(ax0, ax1, s), axisY - 6, lerp(ax0, ax1, s), axisY + 6, { color: 'rgba(255,255,255,0.35)', lw: 1.4, alpha: ba });
    D.text(ctx, l, lerp(ax0, ax1, s), axisY + 26, { size: 11, family: 'mono', color: C.dim, align: s === 1 ? 'right' : s === 0 ? 'left' : 'center', alpha: ba });
  });
  D.roundRect(ctx, ax0, axisY - 9, (ax1 - ax0) * 0.36, 18, 9); ctx.fillStyle = withAlpha(C.green, 0.3 * ba); ctx.fill();
  D.roundRect(ctx, ax0 + (ax1 - ax0) * 0.3, axisY - 9, (ax1 - ax0) * 0.7, 18, 9); ctx.fillStyle = withAlpha(accent2, 0.22 * ba); ctx.fill();
  D.text(ctx, 'tek noktalı yıldız', ax0 + 150, axisY - 16, { size: 11.5, family: 'mono', weight: 700, color: C.green, alpha: ba });
  D.text(ctx, 'çok noktalı / şasi bağlantısı', ax1 - 20, axisY - 16, { size: 11.5, family: 'mono', weight: 700, color: accent2, align: 'right', alpha: ba });
  D.text(ctx, 'geçiş bölgesi: hibrit (yıldız + yüksek frekansta kondansatör/şerit köprü)', 160 + (ax1 - ax0) * 0.3, axisY + 44, { size: 11, family: 'mono', color: accent, alpha: ba });
}

// ---------------------------------------------------------------------------
// Sahne 3 — Toprak Döngüsü
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Toprak Döngüsü (Ground Loop)', 'İki cihaz farklı noktalardan toprağa bağlanınca sinyal kablosu ve toprak yolu bir halka çizer. Değişen manyetik alan bu halkada V = −dΦ/dt gerilimi endükler: uğultu doğar.');

  const L = { x: 70, y: 190, w: 900, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'TOPRAK DÖNGÜSÜ — İKİ NOKTALI TOPRAKLAMA', accent);
  const yA = L.y + 220, yB = L.y + 410;
  // cihazlar
  H.box(ctx, 130, yA - 52, 170, 104, 'KAYNAK', 'ses / sensör', accent, { size: 17 });
  H.box(ctx, 720, yA - 52, 170, 104, 'ALICI', 'yükselteç', C.cyan, { size: 17 });
  // sinyal kablosu (üst yol)
  D.line(ctx, 300, yA, 720, yA, { color: withAlpha(C.cyan, 0.7), lw: 3.2 });
  // toprak yolu (alt yol)
  D.line(ctx, 215, yA + 52, 215, yB, { color: withAlpha(C.green, 0.6), lw: 2.6 });
  D.line(ctx, 805, yA + 52, 805, yB, { color: withAlpha(C.green, 0.6), lw: 2.6 });
  D.line(ctx, 215, yB, 805, yB, { color: withAlpha(C.green, 0.6), lw: 2.6, dash: [8, 5] });
  // topraklama sembolleri
  [[215, yB], [805, yB]].forEach(([gx2, gy2]) => {
    D.line(ctx, gx2, gy2, gx2, gy2 + 22, { color: withAlpha(C.green, 0.7), lw: 2.4 });
    D.line(ctx, gx2 - 20, gy2 + 22, gx2 + 20, gy2 + 22, { color: withAlpha(C.green, 0.7), lw: 2.4 });
    D.line(ctx, gx2 - 12, gy2 + 30, gx2 + 12, gy2 + 30, { color: withAlpha(C.green, 0.55), lw: 2.2 });
    D.line(ctx, gx2 - 5, gy2 + 38, gx2 + 5, gy2 + 38, { color: withAlpha(C.green, 0.4), lw: 2 });
  });
  D.text(ctx, 'iki ayrı toprak noktası', 510, yB + 34, { size: 11.5, family: 'mono', color: withAlpha(C.green, 0.8), align: 'center' });
  // halka dolgusu
  ctx.save();
  ctx.beginPath(); ctx.moveTo(300, yA); ctx.lineTo(720, yA); ctx.lineTo(805, yA + 52); ctx.lineTo(805, yB); ctx.lineTo(215, yB); ctx.lineTo(215, yA + 52); ctx.lineTo(300, yA); ctx.closePath();
  ctx.fillStyle = withAlpha(accent, 0.07 + 0.05 * Math.sin(t * 2)); ctx.fill();
  ctx.restore();
  // manyetik alan işaretleri (içeri giren) + hareketli akı çizgileri
  H.fieldDots(ctx, 330, yA + 70, 420, yB - yA - 120, t, { cols: 6, rows: 3, col: accent2, alpha: 0.65, r: 5.4 });
  D.text(ctx, 'Φ(t): 50 Hz şebeke akımları', 540, yA + 58, { size: 12, family: 'mono', weight: 600, color: accent2, align: 'center' });
  // döngü akımı akan noktalar: gidiş sinyal, dönüş toprak
  H.flow(ctx, (s) => [lerp(300, 720, s), yA], t, { count: 5, speed: 0.25, size: 3.8, color: C.cyan, fadeEnds: false });
  H.flow(ctx, (s) => {
    const seg = s * 3;
    if (seg < 1) return [lerp(805, 805, seg), lerp(yA + 52, yB, seg)];
    if (seg < 2) return [lerp(805, 215, seg - 1), yB];
    return [215, lerp(yB, yA + 52, seg - 2)];
  }, t, { count: 7, speed: 0.24, size: 4, color: C.green, fadeEnds: false });
  // endüklenen gerilim vurgusu
  D.tag(ctx, 540, yA, 'sinyal kablosu', C.cyan, { size: 11, align: 'center' });
  D.tag(ctx, 540, yB, 'toprak dönüşü (ortak empedans)', C.green, { size: 11, align: 'center' });
  D.text(ctx, 'V = −dΦ/dt', 540, yA + 116 + 14, { size: 22, family: 'mono', weight: 600, color: '#f5f8fd', align: 'center' });
  D.paragraph(ctx, 'Halka ne kadar büyükse endüklenen gerilim o kadar büyür. Örnek: 50 Hz, 1 µT manyetik alan ve 0,2 m² halka → 2π·50·1·10⁻⁶·0,2 ≈ 63 µV tepe gerilim; hassas bir mikrofon ya da sensör girişi için bu duyulur bir uğultudur.', L.x + 24, L.y + 492, L.w - 48, { size: 12.8, weight: 500, color: C.soft, lh: 1.52, maxLines: 3 });

  // SAĞ: sinyal vs uğultu
  const R = { x: 1000, y: 190, w: 530, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'SİNYALE BİNEN 50 Hz UĞULTU', accent);
  // temiz sinyal
  H.noiseWave(ctx, R.x + 28, R.y + 100, R.w - 56, 34, t, { color: C.cyan, cycles: 2.5, noise: 0, lw: 2.6, glow: 6 });
  D.text(ctx, 'temiz sinyal (ör. 1 kHz)', R.x + 28, R.y + 60, { size: 12, family: 'mono', weight: 600, color: C.cyan });
  // uğultulu sinyal: yavaş 50 Hz zarfı + sinyal
  D.plot(ctx, (s) => Math.sin(s * TAU * 5 - t * 4) * 0.55 + Math.sin(s * TAU * 0.7 + t * 2.4) * 0.5, { x: R.x + 28, y: R.y + 220, w: R.w - 56, amp: -36, color: accent, lw: 2.4, samples: 200, glow: 8 });
  D.text(ctx, 'toprak döngüsü varken: sinyal + 50 Hz uğultu', R.x + 28, R.y + 172, { size: 12, family: 'mono', weight: 600, color: accent });
  // büyüteç: bozulan sinyal
  H.card(ctx, R.x + 24, R.y + 282, R.w - 48, 112, { fill: withAlpha(accent, 0.06), stroke: withAlpha(accent, 0.25), r: 12 });
  H.stat(ctx, R.x + 44, R.y + 330, '63 µV', '0,2 m² halkada 50 Hz / 1 µT', accent, { size: 30 });
  H.stat(ctx, R.x + 270, R.y + 330, '35 dB', '1 mV sinyalin altında (SNR kaybı)', accent2, { size: 30 });
  D.text(ctx, 'halka alanı ½ → gürültü ½ (−6 dB)', R.x + 44, R.y + 376, { size: 11.4, family: 'mono', color: C.dim });
  // çözümler
  H.kicker(ctx, R.x + 24, R.y + 424, 'NASIL KESİLİR?', C.green, { size: 11 });
  const fixes = ['Yıldız topraklama (tek referans noktası)', 'Sinyali diferansiyel taşıma', 'İzolasyon (optokuplör / trafo)', 'Ortak mod şok bobini', 'Halka alanını küçültme / doğru yerleşim'];
  fixes.forEach((f, i) => {
    const y = R.y + 454 + i * 26;
    const a = H.ep(u, 0.3 + i * 0.05, 0.45 + i * 0.05);
    D.polygon(ctx, [[R.x + 28, y - 4], [R.x + 36, y], [R.x + 28, y + 4]], { fill: withAlpha(C.green, 0.85 * a) });
    D.text(ctx, f, R.x + 46, y + 5, { size: 12.4, family: 'body', weight: 500, color: withAlpha(C.soft, 0.95 * a), alpha: a });
  });
}

// ---------------------------------------------------------------------------
// Sahne 4 — Bonding: Düşük Empedanslı Bağlantı (fotoğraflı)
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Bonding: Düşük Empedanslı Bağlantı', 'Bonding metal kütleler arasında kalıcı, düşük empedanslı bir bağdır. RF’de belirleyici olan direnç değil endüktanstır: kısa, geniş ve 360° temaslı bağlantılar kazanır.');

  // SOL: tel vs örgü şerit karşılaştırması
  const L = { x: 70, y: 190, w: 660, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'ENDÜKTANS — BAĞLANTI GEOMETRİSİ BELİRLER', accent);
  const gx = L.x + 64, gy = L.y + 78, gw = L.w - 104, gh = 230;
  const fMin = 1e5, fMax = 1e9;
  const { px, py } = H.logAxis(ctx, gx, gy, gw, gh, fMin, fMax, { ticks: [{ f: 1e5, l: '0,1' }, { f: 1e6, l: '1' }, { f: 1e7, l: '10' }, { f: 1e8, l: '100' }, { f: 1e9, l: '1 GHz' }], yTicks: [{ v: 0, l: '0,01' }, { v: 25, l: '0,1' }, { v: 50, l: '1' }, { v: 75, l: '10' }, { v: 100, l: '100 Ω' }], yMax: 100, yMin: 0 });
  D.text(ctx, '|Z| (log Ω)', gx - 6, gy - 12, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });
  const zToY = (z) => (clamp((Math.log10(Math.max(z, 1e-3)) + 2) / 4, 0, 1)) * 100;
  const curves = [
    { l: '100 mm ince tel (100 nH)', Lh: 100e-9, c: accent },
    { l: '30 mm örgü şerit (≈10 nH)', Lh: 10e-9, c: C.green },
    { l: '360° kelepçe (≈2 nH)', Lh: 2e-9, c: C.cyan },
  ];
  curves.forEach((cv, i) => {
    const a = H.ep(u, 0.08 + i * 0.08, 0.22 + i * 0.08);
    ctx.save(); ctx.beginPath();
    for (let j = 0; j <= 100; j++) { const f = fMin * Math.pow(fMax / fMin, j / 100); const z = TAU * f * cv.Lh; const xx = px(f), yy = py(zToY(z)); if (j === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
    ctx.strokeStyle = withAlpha(cv.c, a); ctx.lineWidth = 3; ctx.shadowColor = cv.c; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
  });
  // 100 MHz işaretçi
  D.line(ctx, px(1e8), gy, px(1e8), gy + gh, { color: 'rgba(255,255,255,0.18)', lw: 1.2, dash: [4, 5] });
  const zt = TAU * 1e8 * 100e-9;
  D.glowDot(ctx, px(1e8), py(zToY(zt)), 6, '#fff', 16, 1);
  H.chip(ctx, px(1e8) - 196, py(zToY(zt)) - 38, '100 mm tel @ 100 MHz ≈ 63 Ω', accent, { size: 10.8 });
  curves.forEach((cv, i) => {
    const lx = L.x + 26 + i * 206, ly2 = L.y + 344;
    D.line(ctx, lx, ly2, lx + 20, ly2, { color: cv.c, lw: 3 });
    D.text(ctx, cv.l, lx + 26, ly2 + 4, { size: 10.2, family: 'mono', color: C.soft });
  });
  // Kural kutuları
  const rules = [
    ['Geniş + kısa', 'Şerit veya örgü; uzun ince tel değil'],
    ['Temiz metal teması', 'Boyayı kazı, oksidi temizle, cıvataları sık'],
    ['Korozyon koruması', 'Uygun pul, kaplama ve koruyucu gres'],
  ];
  rules.forEach(([a1, a2], i) => {
    const y = L.y + 384 + i * 62;
    const aa = H.ep(u, 0.28 + i * 0.06, 0.42 + i * 0.06);
    H.card(ctx, L.x + 24, y, L.w - 48, 52, { fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(C.green, 0.2), r: 11, alpha: aa });
    D.text(ctx, a1, L.x + 40, y + 23, { size: 13, family: 'body', weight: 700, color: C.green, alpha: aa });
    D.text(ctx, a2, L.x + 40, y + 42, { size: 11.2, family: 'mono', color: withAlpha(C.soft, 0.9 * aa), alpha: aa });
  });

  // SAĞ: fotoğraf + 360° vs pigtail
  const R = { x: 760, y: 190, w: 770, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, '360° SONLANDIRMA vs DAMLAMA TELİ', accent2);
  H.photo(ctx, 'img/history/avionics.webp', R.x + 24, R.y + 54, 360, 180, { t, badge: 'AVİYONİK BAKIM', caption: 'Gerçek aviyonik tezgâhı: bağlantı disiplini', credit: 'Foto: Fil22plm, CC BY-SA 4.0', alignY: 0.45 });
  // Karşılaştırma diyagramları
  const bx = R.x + 410, by = R.y + 56;
  // İYİ: 360°
  H.card(ctx, bx, by, 334, 84, { fill: withAlpha(C.green, 0.07), stroke: withAlpha(C.green, 0.3), r: 12 });
  D.roundRect(ctx, bx + 16, by + 38, 76, 34, 6); ctx.fillStyle = 'rgba(160,178,210,0.4)'; ctx.fill();
  D.roundRect(ctx, bx + 92, by + 28, 26, 44, 5); ctx.fillStyle = withAlpha(C.green, 0.55); ctx.fill();
  D.line(ctx, bx + 118, by + 50, bx + 156, by + 50, { color: withAlpha(C.green, 0.8), lw: 4 });
  D.line(ctx, bx + 118, by + 36, bx + 156, by + 36, { color: withAlpha(C.green, 0.6), lw: 2 });
  D.line(ctx, bx + 118, by + 64, bx + 156, by + 64, { color: withAlpha(C.green, 0.6), lw: 2 });
  D.text(ctx, '360° kelepçe', bx + 170, by + 34, { size: 13.5, family: 'display', weight: 600, color: C.green });
  D.text(ctx, 'ekran tüm çevresiyle şasiye bağlı', bx + 170, by + 54, { size: 10.5, family: 'mono', color: C.soft });
  D.text(ctx, 'HF’de düşük empedans', bx + 170, by + 70, { size: 10.2, family: 'mono', color: withAlpha(C.green, 0.85) });
  // KÖTÜ: pigtail
  H.card(ctx, bx, by + 96, 334, 84, { fill: withAlpha(C.red, 0.07), stroke: withAlpha(C.red, 0.3), r: 12 });
  D.roundRect(ctx, bx + 16, by + 134, 76, 34, 6); ctx.fillStyle = 'rgba(160,178,210,0.4)'; ctx.fill();
  ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 2; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(bx + 100 + k * 8, by + 150, 4, Math.PI, 0); ctx.stroke(); } ctx.restore();
  D.line(ctx, bx + 132, by + 150, bx + 168, by + 150, { color: withAlpha(C.red, 0.85), lw: 1.8 });
  D.text(ctx, 'damlama teli (pigtail)', bx + 180, by + 132, { size: 13.5, family: 'display', weight: 600, color: C.red });
  D.text(ctx, '100 mm tel ≈ 100 nH → 100 MHz’de 63 Ω', bx + 180, by + 152, { size: 10.2, family: 'mono', color: C.soft });
  D.text(ctx, 'ekran çalışmaz, gürültü sızar', bx + 180, by + 168, { size: 10.2, family: 'mono', color: withAlpha(C.red, 0.9) });

  // Alt: ekran sonlandırma kuralı (iki uç / tek uç)
  H.card(ctx, R.x + 24, R.y + 388, R.w - 48, 176, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  H.kicker(ctx, R.x + 44, R.y + 416, 'EKRAN HANGİ UÇTAN TOPRAKLANIR?', accent2);
  const rows = [
    ['LF (ses, 50 Hz–20 kHz)', 'Tek uçtan topraklama', 'Şasi potansiyel farkından doğan döngü akımını önler.'],
    ['HF (RF, MHz+)', 'İki uçtan + 360° bağlantı', 'Ekran her yerde şasiye referanslı kalır; yüksek frekansta en iyi ekranlama.'],
    ['Karma / geniş bant', 'Hibrit: LF tek uç, HF kondansatörle ikinci uç', 'Aynı ekranda frekansa göre iki yol birleştirilir.'],
  ];
  rows.forEach(([a1, a2, a3], i) => {
    const y = R.y + 444 + i * 38;
    D.text(ctx, a1, R.x + 44, y, { size: 11.2, family: 'mono', weight: 700, color: accent2, maxWidth: 190 });
    D.text(ctx, a2, R.x + 238, y, { size: 11.2, family: 'body', weight: 650, color: '#f3f7fc', maxWidth: 210 });
    D.text(ctx, a3, R.x + 452, y, { size: 10.4, family: 'body', weight: 500, color: C.dim, maxWidth: 292 });
  });
}

// ---------------------------------------------------------------------------
// Sahne 5 — Döngü Alanı: Sessiz Anteni Küçültmek
// ---------------------------------------------------------------------------
function scene5(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Döngü Alanı: Sessiz Anteni Küçültmek', 'Gidiş ve dönüş akımı arasındaki mesafe farkında olmadan bir halka anten çizer. Halka alanı yarıya inerse ışıma 6 dB azalır; dönüş yolunu bilmek sorunun yarısını çözer.');

  // SOL: büyük vs küçük halka
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'AYNI AKIM, FARKLI HALKALAR', accent);
  const drawLoop = (cx, cy, sep, label, col, vals) => {
    const w = 230, h = sep;
    // gidiş üst, dönüş alt
    D.roundRect(ctx, cx - w / 2, cy - h / 2, w, h, 8); ctx.fillStyle = withAlpha(col, 0.07 + 0.05 * Math.sin(t * 1.8)); ctx.fill();
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 3.4; ctx.shadowColor = col; ctx.shadowBlur = 10; ctx.strokeRect(cx - w / 2, cy - h / 2, w, h); ctx.restore();
    // akan akım
    const path = (s) => {
      const seg = s * 4;
      if (seg < 1) return [lerp(cx - w / 2, cx + w / 2, seg), cy - h / 2];
      if (seg < 2) return [cx + w / 2, lerp(cy - h / 2, cy + h / 2, seg - 1)];
      if (seg < 3) return [lerp(cx + w / 2, cx - w / 2, seg - 2), cy + h / 2];
      return [cx - w / 2, lerp(cy + h / 2, cy - h / 2, seg - 3)];
    };
    H.flow(ctx, path, t, { count: 7, speed: 0.3, size: 3.8, color: col, fadeEnds: false });
    // alan işaretleri
    if (h > 34) H.fieldDots(ctx, cx - w / 2 + 18, cy - h / 2 + 12, w - 36, h - 24, t, { cols: 5, rows: Math.max(1, Math.floor(h / 40)), col: accent2, alpha: 0.55, r: 4.2 });
    D.text(ctx, label, cx, cy + h / 2 + 28, { size: 13.5, family: 'mono', weight: 700, color: col, align: 'center' });
    vals.forEach((v, i) => D.text(ctx, v, cx, cy + h / 2 + 50 + i * 20, { size: 11.4, family: 'mono', color: C.soft, align: 'center' }));
  };
  drawLoop(L.x + 190, L.y + 170, 128, 'GENİŞ HALKA (100 mm)', accent, ['A = 25 cm² (0,5 m)', 'ışıma referansı: 0 dB', 'V_ind = 2πfBA']);
  drawLoop(L.x + 566, L.y + 170, 26, 'KÜÇÜK HALKA (20 mm)', C.green, ['A = 5 cm² → −14 dB', 'alan ÷5 → ışıma −14 dB', 'aynı akım, aynı frekans']);
  // yarıçap oku
  D.text(ctx, 'alan yarıya → −6 dB', L.x + L.w / 2, L.y + 372, { size: 14, family: 'mono', weight: 700, color: accent2, align: 'center' });
  H.flow(ctx, (s) => [lerp(L.x + 312, L.x + 446, s), L.y + 372], t, { count: 3, speed: 0.2, size: 3.4, color: accent2 });
  // not
  H.card(ctx, L.x + 24, L.y + 396, L.w - 48, 170, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  H.kicker(ctx, L.x + 44, L.y + 422, 'FORMÜL VE ÖRNEK', accent2);
  D.text(ctx, 'V = 2π · f · B · A        E_ışıma ∝ f² · I · A', L.x + 44, L.y + 456, { size: 17, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.paragraph(ctx, 'Örnek: f = 100 kHz, B = 10 µT, A = 25 cm² → V = 2π·10⁵·10⁻⁵·2,5×10⁻³ ≈ 15,7 mV. Aynı düzen 5 cm²’ye indirilirse 3,1 mV kalır. Baskı devrede de iz ile düzlem arasındaki mesafe halkayı belirler.', L.x + 44, L.y + 488, L.w - 88, { size: 12.3, weight: 500, color: C.soft, lh: 1.5, maxLines: 3 });

  // SAĞ: azaltma yolları + lab bağlantısı
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'DÖNGÜ ALANINI KÜÇÜLTME ARAÇLARI', C.green);
  const tools = [
    { t: 'Dönüşü sinyalin yanından götür', d: 'Gidiş ve dönüş iletkenleri yan yana; aradaki mesafe ne kadar küçükse halka o kadar küçük.', c: C.green },
    { t: 'Çift burgu kullan', d: 'Burgu, halkayı küçük ve zıt yönlü alt halkalara böler: tipik olarak etkin alan ≈ ×0,1.', c: C.cyan },
    { t: 'Düzlem üzerinden atla', d: 'PCB’de iz, hemen altındaki toprak düzleminden döner; düzlem yarığı halkayı büyütür.', c: accent2 },
    { t: 'Gürültülü kablodan uzaklaş', d: 'Manyetik alan mesafeyle azalır; zorunlu kesişmeleri 90° yap.', c: accent },
  ];
  tools.forEach((tl, i) => {
    const y = R.y + 58 + i * 104;
    const a = H.ep(u, 0.08 + i * 0.08, 0.22 + i * 0.08);
    H.card(ctx, R.x + 24, y, R.w - 48, 90, { fill: withAlpha(tl.c, 0.05), stroke: withAlpha(tl.c, 0.22), r: 13, alpha: a });
    D.text(ctx, tl.t, R.x + 42, y + 32, { size: 16.5, family: 'display', weight: 600, color: tl.c, alpha: a });
    D.paragraph(ctx, tl.d, R.x + 42, y + 54, R.w - 88, { size: 12, weight: 500, color: withAlpha(C.soft, 0.92 * a), lh: 1.44, maxLines: 2 });
    // hareketli vurgu
    D.roundRect(ctx, R.x + 42, y + 76, 120, 3, 1.5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    D.roundRect(ctx, R.x + 42, y + 76, 120 * (0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.2 + i * 1.4), 2)), 3, 1.5); ctx.fillStyle = withAlpha(tl.c, 0.8 * a); ctx.fill();
  });
  H.strip(ctx, R.x + 24, R.y + 486, R.w - 48, 'Deneysel doğrulama: “Döngü Alanı & Kablo Yerleşimi” laboratuvarı (L)', C.cyan, { size: 12.2, h: 44 });
  D.paragraph(ctx, 'Laboratuvarda iletken ayrımını 100 mm’den 10 mm’ye indirip endüklenen gürültünün 20 dB azaldığını görebilirsiniz.', R.x + 24, R.y + 552, R.w - 48, { size: 11.2, weight: 500, color: C.dim, lh: 1.5, maxLines: 2 });
}

export function renderCh03(E) {
  E.backdrop();
  [scene1, scene2, scene3, scene4, scene5][Math.min(4, E.sc)](E);
}
