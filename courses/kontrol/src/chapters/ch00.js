// Bölüm 00 — Kontrol Nedir? Açık ve Kapalı Çevrim (3 sahne)
import * as K from './kit.js';
const D = K.draw;
const { TAU, clamp, lerp, withAlpha, mod, ep, fmt, panel, pTitle, chip, formula, chart, series, area, refY, refX, cursor, flow, block, sumNode, photo, head } = K;

function clockLoop(E) {
  head(E, 'Termostatın Gizli Mantığı', 'İki eşik, tek karar: ölç → karşılaştır → aç/kapat. Histerezis, gereksiz anahtarlamayı önler.');
  const c = E.ctx, a = E.accent, a2 = E.accent2;
  const warm = '#ffb86b', cool = '#7dd3fc';
  const P = 14;
  const temp = (t) => { const ph = mod(t, P); return ph < P / 2 ? 20.6 + 2.6 * (ph / (P / 2)) : 23.2 - 2.6 * ((ph - P / 2) / (P / 2)); };
  const heaterOn = (t) => { const ph = mod(t, P), T = temp(t); return (ph < P / 2 && T < 23.0) || (ph >= P / 2 && T <= 21.0); };

  // ===== SOL: sıcaklık grafiği =====
  const g = chart(E, {
    x: 80, y: 180, w: 880, h: 440, xMin: 0, xMax: 28, yMin: 19.6, yMax: 24.4,
    xTicks: 7, yTicks: 5, title: 'ODA SICAKLIĞI  T(t)  [°C]', xLabel: 'zaman (sn)', yLabel: '°C',
    fmtX: (v) => `${v}`, fmtY: (v) => fmt(v, 1),
  });
  // hedef bandı 21–23
  c.save(); c.fillStyle = withAlpha(a2, 0.08); c.fillRect(g.px0, g.my(23), g.pw, g.my(21) - g.my(23)); c.restore();
  refY(E, g, 23, withAlpha(warm, 0.85), 'ÜST EŞİK 23 °C — ısıtıcı KAPANIR', { right: true });
  refY(E, g, 21, withAlpha(cool, 0.85), 'ALT EŞİK 21 °C — ısıtıcı AÇILIR');
  refY(E, g, 22, 'rgba(255,255,255,0.4)', 'hedef 22 °C', { dash: [4, 8] });
  // ısıtıcı açık bölgeleri (alt şerit)
  for (let s = 0; s < 28; s += 0.25) {
    if (heaterOn(s + 0.13)) D.line(c, g.mx(s), g.py1 + 8, g.mx(s + 0.25), g.py1 + 8, { color: withAlpha(warm, 0.85), lw: 5, cap: 'butt' });
  }
  D.text(c, 'ısıtıcı: AÇIK', g.mx(0.4), g.py1 + 34, { size: 14, family: 'mono', weight: 600, color: warm });
  D.text(c, 'KAPALI', g.mx(9.6), g.py1 + 34, { size: 14, family: 'mono', weight: 600, color: 'rgba(210,224,244,0.5)' });
  // sıcaklık eğrisi
  const pts = []; for (let t = 0; t <= 28; t += 0.08) pts.push([t, temp(t)]);
  series(E, g, pts, a, { lw: 3.6, glow: 14 });
  // canlı imleç
  const tc = mod(E.clock * 1.3 + 2, 28);
  const T = temp(tc);
  cursor(E, g, tc, [{ fn: temp, color: a, clamp: [19.6, 24.4] }], { color: a2, label: `t = ${fmt(tc, 1)} sn · T = ${fmt(T, 2)} °C` });

  // ===== SAĞ ÜST: termostat göstergesi =====
  const px = 1000, py = 180, pw = 520, ph = 286;
  panel(E, px, py, pw, ph);
  pTitle(E, px + 24, py + 34, 'TERMOSTAT KARARI');
  // dikey termometre
  const tx = px + 84, ty = py + 70, th = 170;
  const tMap = (v) => ty + th - ((v - 20) / 4) * th;
  D.roundRect(c, tx - 14, ty - 8, 28, th + 16, 14); c.fillStyle = 'rgba(255,255,255,0.06)'; c.fill(); c.strokeStyle = 'rgba(255,255,255,0.16)'; c.lineWidth = 1.5; c.stroke();
  // dolgu
  const fillH = ((clamp(T, 20, 24) - 20) / 4) * th;
  const fg = c.createLinearGradient(0, ty + th, 0, ty); fg.addColorStop(0, cool); fg.addColorStop(1, warm);
  D.roundRect(c, tx - 9, ty + th - fillH, 18, fillH, 9); c.fillStyle = fg; c.fill();
  // eşik çizgileri
  [[23, warm, '23°'], [21, cool, '21°']].forEach(([v, col, lb]) => {
    D.line(c, tx - 26, tMap(v), tx + 92, tMap(v), { color: withAlpha(col, 0.7), lw: 1.8, dash: [5, 5] });
    D.text(c, lb, tx + 100, tMap(v) + 5, { size: 15, family: 'mono', weight: 600, color: col });
  });
  // anlık işaretçi
  const Ty = tMap(clamp(T, 20, 24));
  D.polygon(c, [[tx - 24, Ty], [tx - 36, Ty - 7], [tx - 36, Ty + 7]], { fill: '#fff' });
  D.glowDot(c, tx, Ty, 5.5, '#fff', 16, 1);
  // büyük sıcaklık
  D.text(c, fmt(T, 2), px + 236, py + 140, { size: 78, family: 'display', weight: 600, color: '#f6f9fe', ls: -2 });
  D.text(c, '°C  ölçülen sıcaklık', px + 238, py + 172, { size: 16, family: 'mono', color: 'rgba(214,228,246,0.62)' });
  // karar rozeti
  const on = heaterOn(tc);
  const stateCol = on ? warm : 'rgba(180,200,226,0.55)';
  D.panel(c, px + 236, py + 196, 258, 60, { fill: withAlpha(stateCol, on ? 0.16 : 0.06), stroke: withAlpha(stateCol, on ? 0.7 : 0.25), r: 14, lw: 2 });
  D.glowDot(c, px + 264, py + 226, on ? 8 + Math.sin(E.clock * 6) * 1.5 : 5, on ? warm : '#8aa0bd', on ? 20 : 0, 1);
  D.text(c, on ? 'ISITICI AÇIK' : 'ISITICI KAPALI', px + 286, py + 233, { size: 22, family: 'display', weight: 600, color: on ? '#ffe2bf' : 'rgba(220,232,246,0.72)' });
  // eşik açıklaması
  D.text(c, `hata = 22 − T = ${fmt(22 - T, 2)} °C  ·  bant = 2 °C (histerezis)`, px + 24, py + 274, { size: 13.5, family: 'mono', weight: 600, color: withAlpha(a2, 0.82) });

  // ===== SAĞ ALT: kapalı döngü şeması =====
  const qx = 1000, qy = 486, qw = 520, qh = 262;
  panel(E, qx, qy, qw, qh);
  pTitle(E, qx + 24, qy + 32, 'DÖNGÜNÜN DÖRT ADIMI', a2);
  const steps = [
    ['ÖLÇ', 'sensör: T'], ['KARŞILAŞTIR', 'hedef − T'], ['KARAR', 'histerezis'], ['EYLEM', 'ısıtıcı'],
  ];
  const bw = 196, gap = 22, sx0 = qx + 22, syb = qy + 56;
  // 2×2 dizilim + akış okları
  const pos = steps.map((_, i) => [sx0 + (i % 2) * (bw + gap), syb + Math.floor(i / 2) * 86]);
  const path = [[sx0 + bw, syb + 26], [sx0 + bw + gap, syb + 26], [sx0 + bw + gap, syb + 86 - 26], [sx0 + bw + gap + 22, syb + 86 - 26]];
  steps.forEach((s, i) => {
    const [bx, by] = pos[i];
    const active = i === (on ? 3 : 2);
    block(E, bx, by, bw, 52, s[0], { sub: s[1], color: active ? warm : (i === 0 ? a2 : a), active, size: 19, subSize: 12.5, glow: active ? 14 : 0 });
  });
  // akış yolu: 1→2→4→3→1
  const loopPts = [[sx0 + bw / 2, syb + 52], [sx0 + bw / 2, syb + 86 - 24], [sx0 + bw + gap / 2, syb + 86 - 24], [sx0 + bw + gap + bw / 2, syb + 86], [sx0 + bw + gap + bw / 2, syb + 86 + 30], [sx0 + bw + gap / 2, syb + 86 + 52], [sx0 + bw / 2, syb + 86 + 52], [sx0 + bw / 2, syb + 86 + 30]];
  // daha sade: yatay akış okları + döngü çizgisi
  D.arrow(c, sx0 + bw + 4, syb + 26, sx0 + bw + gap - 4, syb + 26, { color: a2, lw: 2.4, head: 10, progress: 1 });
  D.arrow(c, sx0 + bw + gap / 2, syb + 52, sx0 + bw + gap / 2, syb + 86 - 4, { color: a, lw: 2.4, head: 10 });
  D.arrow(c, sx0 + bw + gap + bw / 2, syb + 86 - 4, sx0 + bw + gap + bw / 2, syb + 52, { color: warm, lw: 2.4, head: 10 });
  D.arrow(c, sx0 + bw + gap + bw / 2, syb + 86 + 52, sx0 + bw + gap + bw / 2 + 22, syb + 86 + 52, { color: a2, lw: 2.4, head: 10 });
  // akan sinyal noktaları
  const ring = [[sx0 + bw, syb + 26], [sx0 + bw + gap + bw / 2, syb + 26], [sx0 + bw + gap + bw / 2, syb + 86 - 26], [sx0 + bw + gap, syb + 86 - 26], [sx0 + bw + gap, syb + 86 + 26], [sx0 + bw + gap / 2, syb + 86 + 26], [sx0 + bw + gap / 2, syb + 52], [sx0 + bw + gap / 2, syb - 14], [sx0 + bw / 2, syb - 14], [sx0 + bw / 2, syb + 22]];
  flow(E, ring, { color: a2, count: 4, speed: 0.14, size: 4.5, lw: 0, alpha: 0.9 });
  D.paragraph(c, 'Klasik geri besleme döngüsü: çıktı ölçülür, hedefle farkı alınır, bir karar kuralı devreye girer ve sistem girişi düzeltilir. Bu döngü sürekli kapanır.', qx + 24, qy + qh - 38, qw - 48, { size: 15, weight: 500, color: 'rgba(214,228,246,0.66)', lh: 1.45, maxLines: 2 });
}

function openClosed(E) {
  head(E, 'İki Döngü: Açık ve Kapalı', 'Açık çevrim komutu körü körüne uygular; kapalı çevrim çıktıyı ölçüp hatayı kapatır.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', bad = '#ff7a8a', warm = '#ffb86b';

  // ===== ÜST: açık çevrim =====
  const topY = 178;
  panel(E, 80, topY, 1440, 206, { fill: 'rgba(9,14,26,0.72)' });
  pTitle(E, 104, topY + 32, 'AÇIK ÇEVRİM — ölçüm yok, geri besleme yok', withAlpha(warm, 0.95));
  chip(E, 1374, topY + 22, 'KÖR KOMUT', warm, { size: 13 });
  // bloklar: süre ayarı → zamanlayıcı → ısıtıcı → ekmek ; bozucu: şebeke gerilimi
  const by = topY + 70, bh = 74;
  block(E, 130, by, 170, bh, 'Süre ayarı', { sub: 'u(t) = 3 dakika', color: a, size: 21 });
  block(E, 380, by, 170, bh, 'Zamanlayıcı', { sub: 'aç-kapa rölesi', color: a, size: 21 });
  block(E, 630, by, 170, bh, 'Isıtıcı', { sub: 'P = 1,2 kW', color: warm, size: 21 });
  block(E, 900, by, 200, bh, 'Ekmek', { sub: 'çıktı y(t) = kızarma', color: good, size: 21 });
  D.arrow(c, 300, by + bh / 2, 376, by + bh / 2, { color: a, lw: 3, head: 12 });
  D.arrow(c, 550, by + bh / 2, 626, by + bh / 2, { color: a, lw: 3, head: 12 });
  D.arrow(c, 800, by + bh / 2, 896, by + bh / 2, { color: warm, lw: 3, head: 12 });
  flow(E, [[300, by + bh / 2], [380, by + bh / 2], [380, by + bh / 2], [550, by + bh / 2], [550, by + bh / 2], [630, by + bh / 2], [800, by + bh / 2], [900, by + bh / 2]], { color: a2, count: 4, speed: 0.2, size: 5, lw: 0 });
  // bozucu: düşük gerilim
  const dpulse = 0.5 + 0.5 * Math.sin(E.clock * 2.2);
  D.arrow(c, 715, topY + 192, 715, by + bh + 4, { color: withAlpha(bad, 0.6 + 0.4 * dpulse), lw: 3, head: 11 });
  D.text(c, 'BOZUCU: şebeke gerilimi düşüyor', 728, topY + 188, { size: 14, family: 'mono', weight: 600, color: withAlpha(bad, 0.62 + 0.38 * dpulse) });
  // sonuç: yanmış ekmek ikonu (çizim)
  const bx = 1160, byy = by + 2;
  D.panel(c, bx, byy - 4, 336, 82, { fill: 'rgba(255,122,107,0.08)', stroke: withAlpha(bad, 0.4), r: 14 });
  // ekmek dilimi
  c.save(); c.translate(bx + 46, byy + 36);
  D.roundRect(c, -24, -22, 48, 44, 10); c.fillStyle = '#4a2c18'; c.fill(); c.strokeStyle = '#1f120a'; c.lineWidth = 3; c.stroke();
  D.roundRect(c, -17, -15, 34, 30, 7); c.fillStyle = '#24140b'; c.fill();
  for (let i = 0; i < 4; i++) D.line(c, -12 + i * 8, -10, -8 + i * 8, 12, { color: withAlpha('#ff9a6b', 0.45), lw: 1.4 });
  c.restore();
  D.text(c, 'Sonuç: ekmek yandı — sistem bunu bilmiyor.', bx + 86, byy + 26, { size: 16, weight: 600, color: '#ffd9d2', maxWidth: 236 });
  D.text(c, 'Planlanan süre doldu, çıktı hedeften saptı.', bx + 86, byy + 52, { size: 13.5, family: 'mono', color: 'rgba(255,200,192,0.7)', maxWidth: 236 });

  // ===== ALT: kapalı çevrim =====
  const botY = 404;
  panel(E, 80, botY, 1440, 342, { fill: 'rgba(9,14,26,0.72)' });
  pTitle(E, 104, botY + 32, 'KAPALI ÇEVRİM — çıktı ölçülür, hataya göre düzeltilir', good);
  chip(E, 1360, botY + 22, 'GERİ BESLEME', good, { size: 13 });
  const cy = botY + 96, chh = 84;
  block(E, 130, cy, 150, chh, 'Hedef', { sub: 'r(t) = 22 °C', color: a2, size: 23 });
  sumNode(E, 346, cy + chh / 2, 24, { signs: [[-0.65, -0.6, '+'], [-0.65, 0.6, '−']] });
  block(E, 430, cy, 190, chh, 'Denetleyici', { sub: 'histerezis / PID', color: a, size: 22 });
  block(E, 690, cy, 180, chh, 'Isıtıcı', { sub: 'giriş u(t)', color: warm, size: 22 });
  block(E, 940, cy, 210, chh, 'Oda / sistem', { sub: 'çıktı y(t) = T', color: good, size: 22 });
  D.arrow(c, 280, cy + chh / 2, 320, cy + chh / 2, { color: a2, lw: 3, head: 12 });
  D.arrow(c, 370, cy + chh / 2, 426, cy + chh / 2, { color: a, lw: 3, head: 12 });
  D.arrow(c, 620, cy + chh / 2, 686, cy + chh / 2, { color: a, lw: 3, head: 12 });
  D.arrow(c, 870, cy + chh / 2, 936, cy + chh / 2, { color: warm, lw: 3, head: 12 });
  // ileri akan sinyal
  flow(E, [[280, cy + chh / 2], [320, cy + chh / 2], [370, cy + chh / 2], [430, cy + chh / 2], [620, cy + chh / 2], [690, cy + chh / 2], [870, cy + chh / 2], [940, cy + chh / 2]], { color: a2, count: 5, speed: 0.24, size: 5.5, lw: 0 });
  // geri besleme yolu
  const fb = [[1150, cy + chh / 2], [1360, cy + chh / 2], [1360, cy + chh + 74], [346, cy + chh + 74], [346, cy + chh / 2 + 26]];
  D.arrow(c, 1150, cy + chh / 2, 1358, cy + chh / 2, { color: good, lw: 3, head: 12, progress: 1 });
  D.line(c, 1360, cy + chh / 2, 1360, cy + chh + 74, { color: good, lw: 3 });
  D.arrow(c, 1360, cy + chh + 74, 350, cy + chh + 74, { color: good, lw: 3, head: 12 });
  D.arrow(c, 346, cy + chh + 74, 346, cy + chh / 2 + 28, { color: good, lw: 3, head: 12 });
  flow(E, fb, { color: good, count: 6, speed: 0.16, size: 5.5, lw: 0 });
  // ölçüm etiketi (sensör kutusu geri besleme yolu üstünde)
  block(E, 770, cy + chh + 46, 190, 52, 'Sensör', { sub: 'T ölçümü', color: good, size: 19, subSize: 13 });
  // bozucu ok
  const d2 = 0.5 + 0.5 * Math.sin(E.clock * 2.0 + 1);
  D.arrow(c, 1045, cy - 54, 1045, cy - 4, { color: withAlpha(warm, 0.65 + 0.35 * d2), lw: 3, head: 12 });
  D.text(c, 'bozucu (rüzgâr, açık pencere, yük)', 1060, cy - 24, { size: 14.5, family: 'mono', weight: 600, color: withAlpha(warm, 0.7 + 0.3 * d2) });
  // hata birikimi çubuğu
  const err = 1.4 * Math.sin(E.clock * 1.6);
  D.text(c, 'hata  e(t) = r − y', 112, botY + 300, { size: 16, family: 'mono', weight: 600, color: a2 });
  D.roundRect(c, 330, botY + 286, 380, 16, 8); c.fillStyle = 'rgba(255,255,255,0.08)'; c.fill();
  D.circle(c, 520, botY + 294, 7, { fill: '#fff', stroke: a2, lw: 2 });
  const ex = 330 + 190 + err * 92;
  D.glowDot(c, ex, botY + 294, 7, err > 0 ? good : bad, 14, 1);
  D.text(c, err > 0 ? 'çıktı düşük → ısıt' : 'çıktı yüksek → kes', 1130, botY + 300, { size: 15, family: 'mono', weight: 600, color: err > 0 ? good : bad, align: 'right' });
}

function governor(E) {
  head(E, 'Geri Beslemenin Bedeli ve Gücü', 'Watt’ın santrifüj governoru: yük değişse de hızı ölçüp buharı kısmak. Bedeli: sensör, model ve kararlılık payı.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warm = '#ffb86b', bad = '#ff7a8a';
  // ===== SOL: gerçek fotoğraf (Watt governor) =====
  photo(E, 'img/history/watt-governor.webp', 80, 180, 440, 430, { badge: '1788 · WATT GOVERNOR', caption: 'Boulton & Watt santrifüj governor · Science Museum, Londra', alignY: 0.32 });
  D.text(c, 'Foto: Dr. Mirko Junge · CC BY 3.0 · Wikimedia Commons', 80, 640, { size: 12, family: 'mono', color: 'rgba(204,220,242,0.5)' });
  // alıntı paneli
  panel(E, 80, 654, 440, 94);
  D.text(c, '“Geri besleme, bozucuyu önceden bilmeden', 102, 690, { size: 18, family: 'display', italic: true, color: '#eef4fc' });
  D.text(c, 'sonucunu düzeltmenin yoludur.”', 422, 718, { size: 18, family: 'display', italic: true, color: '#eef4fc', align: 'right' });

  // ===== ORTA: governor mekanizması (canlı) =====
  const gx = 560, gy = 180, gw = 440, gh = 382;
  panel(E, gx, gy, gw, gh);
  pTitle(E, gx + 22, gy + 32, 'SANTRİFÜJ GOVERNOR — CANLI', a2);
  const cx = gx + gw / 2, top = gy + 78, len = 138;
  // hız komutu (yük bozucusu ile salınır, geri besleme düzelttirir)
  const load = 0.25 + 0.22 * Math.sin(E.clock * 0.7);
  const w = 1.0 + 0.18 * Math.sin(E.clock * 1.6 + 0.4) - load * 0.15;
  const ang = 0.42 + 0.38 * clamp((w - 0.75) / 0.5, 0, 1);
  // mil
  D.line(c, cx, top - 16, cx, gy + gh - 34, { color: 'rgba(230,240,252,0.75)', lw: 5 });
  D.roundRect(c, cx - 26, gy + gh - 40, 52, 16, 6); c.fillStyle = 'rgba(230,240,252,0.24)'; c.fill();
  // dönen kollar + bilyeler
  c.save(); c.translate(cx, top);
  const px = Math.sin(ang) * len, py = Math.cos(ang) * len;
  const spin = Math.sin(E.clock * 7) * 8;
  D.line(c, 0, 0, -px + spin, py, { color: a, lw: 5 });
  D.line(c, 0, 0, px + spin, py, { color: a, lw: 5 });
  D.line(c, -px + spin, py, px + spin, py, { color: 'rgba(230,240,252,0.4)', lw: 3, dash: [6, 6] });
  [-1, 1].forEach((s) => {
    const bx = s * px + spin, by = py;
    const g = c.createRadialGradient(bx - 6, by - 8, 2, bx, by, 24); g.addColorStop(0, '#fff3da'); g.addColorStop(0.5, warm); g.addColorStop(1, '#8a5a1e');
    D.circle(c, bx, by, 22, { fill: g, stroke: '#ffe6be', lw: 2 });
    // dönüş halkaları
    const ring = 26 + 12 * (0.5 + 0.5 * Math.sin(E.clock * 5 + s));
    D.circle(c, bx, by, ring, { stroke: withAlpha(warm, 0.22), lw: 1.6 });
  });
  c.restore();
  // kayar manşon (sleeve) + buhar vanası bağlantısı
  const sleeveY = top + py * 0.72;
  D.roundRect(c, cx - 22, sleeveY - 10, 44, 20, 8); c.fillStyle = withAlpha(a2, 0.4); c.fill(); c.strokeStyle = a2; c.lineWidth = 2; c.stroke();
  // buhar vanası
  const valveOpen = 0.25 + 0.65 * clamp((sleeveY - top) / 120, 0, 1);
  block(E, gx + 28, gy + gh - 116, 128, 62, 'Buhar vanası', { sub: `açıklık ${Math.round(valveOpen * 100)}%`, color: warm, size: 17, subSize: 12.5, active: false });
  D.arrow(c, cx - 26, sleeveY, gx + 144, gy + gh - 86, { color: a2, lw: 2.6, head: 10, curve: 0.12 });
  // devir göstergesi
  D.text(c, `${fmt(w * 100, 1)}`, gx + gw - 30, gy + 96, { size: 40, family: 'display', weight: 600, color: '#f5f8ff', align: 'right' });
  D.text(c, 'devir (bağıl)', gx + gw - 30, gy + 118, { size: 13, family: 'mono', color: 'rgba(210,224,244,0.55)', align: 'right' });
  D.text(c, `yük: ${fmt(load * 100, 0)}%`, gx + gw - 30, gy + 142, { size: 13, family: 'mono', color: withAlpha(warm, 0.8), align: 'right' });

  // alt: hız zaman grafiği
  const g2 = chart(E, { x: gx, y: gy + gh + 12, w: gw, h: 174, xMin: 0, xMax: 10, yMin: 0.6, yMax: 1.15, xTicks: 5, yTicks: 3, title: 'DEVİR TEPKİSİ', xLabel: 'sn', yLabel: 'w', padT: 42, padB: 48, fmtX: (v) => fmt(v, 0) });
  const wp = []; for (let t = 0; t <= 10; t += 0.1) { const ld = 0.25 + 0.22 * Math.sin(t * 0.7); wp.push([t, 1.0 + 0.18 * Math.sin(t * 1.6 + 0.4) - ld * 0.15 + 0.05 - 0.05]); }
  refY(E, g2, 1.0, 'rgba(255,255,255,0.4)', 'hedef', { dash: [4, 6] });
  series(E, g2, wp, a2, { lw: 3, glow: 8 });
  const tc2 = mod(E.clock * 0.9, 10);
  cursor(E, g2, tc2, [{ fn: (x) => { const ld = 0.25 + 0.22 * Math.sin(x * 0.7); return 1.0 + 0.18 * Math.sin(x * 1.6 + 0.4) - ld * 0.15; }, color: a2 }], { color: a });

  // ===== SAĞ: güç / bedel kartları =====
  const rx = 1020, rw = 500;
  panel(E, rx, 180, rw, 420);
  pTitle(E, rx + 24, 212, 'GERİ BESLEMENİN BİLANÇOSU');
  const pros = [
    ['Bozucuyu bastırır', 'Yük, sürtünme, gerilim düşümü ölçülmeden düzeltilir.'],
    ['Model hatasına dayanır', 'Kaba model + geri besleme çoğu zaman iş görür.'],
    ['Doğrusallaştırır', 'Yüksek kazanç, doğrusal olmayan sistemleri daha doğrusal yapar.'],
  ];
  const cons = [
    ['Sensör ve gürültü', 'Ölçüm yoksa geri besleme yok; gürültü kontrol işaretine bulaşır.'],
    ['Kararsızlık riski', 'Gecikme ve fazla kazanç salınımı tetikler.'],
    ['Maliyet ve karmaşıklık', 'Sensör, filtre, hesaplama ve dikkatli tasarım gerekir.'],
  ];
  D.text(c, 'KAZANÇ', rx + 26, 250, { size: 15, family: 'mono', weight: 600, color: good, ls: 1.4 });
  pros.forEach((p, i) => {
    const y = 278 + i * 46;
    K.tick(E, rx + 38, y, true, good);
    D.text(c, p[0], rx + 62, y + 1, { size: 17, family: 'display', weight: 600, color: '#f2f7fe' });
    D.text(c, p[1], rx + 62, y + 20, { size: 12.5, weight: 500, color: 'rgba(214,228,246,0.66)', maxWidth: rw - 92 });
  });
  D.line(c, rx + 24, 420, rx + rw - 24, 420, { color: 'rgba(255,255,255,0.09)', lw: 1 });
  D.text(c, 'BEDEL', rx + 26, 446, { size: 15, family: 'mono', weight: 600, color: bad, ls: 1.4 });
  cons.forEach((p, i) => {
    const y = 474 + i * 42;
    K.tick(E, rx + 38, y, false, bad);
    D.text(c, p[0], rx + 62, y + 1, { size: 16.5, family: 'display', weight: 600, color: '#f2f7fe' });
    D.text(c, p[1], rx + 62 + D.measureText(c, p[0], { size: 16.5, family: 'display', weight: 600 }) + 10, y + 2, { size: 12.5, weight: 500, color: 'rgba(214,228,246,0.66)' });
  });

  // ===== SAĞ ALT: bugünün örnekleri =====
  panel(E, rx, 616, rw, 132);
  pTitle(E, rx + 24, 646, 'BUGÜN AYNI FİKİR', a);
  const ex = [['Otopilot', 'tut → ölç → düzelt'], ['Gimbal', 'bakışı sabitle'], ['Füze güdümü', 'görüş hattı']];
  ex.forEach((e, i) => {
    const x = rx + 24 + i * 156;
    D.panel(c, x, 664, 146, 68, { fill: 'rgba(255,255,255,0.035)', stroke: 'rgba(255,255,255,0.09)', r: 12 });
    D.text(c, e[0], x + 12, 690, { size: 17, family: 'display', weight: 600, color: '#f2f7fe' });
    D.text(c, e[1], x + 12, 712, { size: 11.5, family: 'mono', color: withAlpha(a2, 0.75) });
  });
}

export function renderCh00(E) {
  if (E.sc === 0) clockLoop(E);
  else if (E.sc === 1) openClosed(E);
  else governor(E);
}
