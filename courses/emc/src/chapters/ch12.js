// Bölüm 12 — Saha Vakaları ve Tasarım Kuralları (4 sahne)
import * as D from '../engine/draw.js';
import * as H from './helpers.js';

const { clamp, lerp, withAlpha, mod, TAU, C } = H;

// ---------------------------------------------------------------------------
// Sahne 1 — Vaka 1: Anahtarlamalı Güç Kaynağı
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Vaka 1: Anahtarlamalı Güç Kaynağı', 'Temsili vaka: bir SMPS, 30–230 MHz arasında sınıf B ışıma limitini aşıyor. Tepeler anahtarlama harmoniklerinde ve kabloda ortak mod akımı var. Kaynak, transformatörün sargıları arasındaki parazitik kapasiteyle şasiye sıçrayan dv/dt gerilimi.');

  // SOL: SMPS blok şeması ve gürültü yolu
  const L = { x: 70, y: 190, w: 820, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'SMPS — ORTAK MOD GÜRÜLTÜ YOLU VE DÜZELTMELER', accent);
  const cy = L.y + 150;
  // giriş filtresi
  H.box(ctx, L.x + 24, cy - 44, 124, 88, 'EMI FİLTRE', 'CM şok + X/Y', C.green, { size: 13, subSize: 9 });
  D.line(ctx, L.x + 148, cy, L.x + 210, cy, { color: C.soft, lw: 2.4 });
  H.box(ctx, L.x + 210, cy - 36, 84, 72, 'DOĞRULT', 'AC→DC', accent2, { size: 12, subSize: 9 });
  D.line(ctx, L.x + 294, cy, L.x + 350, cy, { color: C.soft, lw: 2.4 });
  // anahtarlama düğümü + MOSFET + snubber
  H.box(ctx, L.x + 350, cy - 36, 108, 72, 'MOSFET', 'dv/dt', accent, { size: 13, subSize: 9 });
  // snubber
  D.line(ctx, L.x + 404, cy - 36, L.x + 404, cy - 74, { color: C.green, lw: 2 });
  D.roundRect(ctx, L.x + 372, cy - 98, 64, 24, 6); ctx.fillStyle = withAlpha(C.green, 0.16); ctx.fill(); ctx.strokeStyle = C.green; ctx.lineWidth = 1.8; ctx.stroke();
  D.text(ctx, 'snubber', L.x + 404, cy - 82, { size: 9.5, family: 'mono', weight: 700, color: C.green, align: 'center' });
  // transformatör
  D.line(ctx, L.x + 458, cy, L.x + 510, cy, { color: C.soft, lw: 2.4 });
  H.box(ctx, L.x + 510, cy - 48, 112, 96, 'TRAFO', 'ekran sargısı', accent2, { size: 14, subSize: 9 });
  D.line(ctx, L.x + 622, cy, L.x + 674, cy, { color: C.soft, lw: 2.4 });
  H.box(ctx, L.x + 674, cy - 36, 110, 72, 'ÇIKIŞ', 'DC yük', C.cyan, { size: 12, subSize: 9 });
  // parazitik kapasite trafo üzerinden şasiye
  D.line(ctx, L.x + 566, cy + 48, L.x + 566, cy + 106, { color: withAlpha(accent, 0.7), lw: 2, dash: [4, 4] });
  H.capacitor(ctx, L.x + 566, cy + 118, 'C_parazitik', accent, { horizontal: false, plate: 30, gap: 5 });
  D.line(ctx, L.x + 566, cy + 126, L.x + 566, cy + 178, { color: withAlpha(accent, 0.7), lw: 2 });
  // şasi
  const gY = cy + 178;
  D.line(ctx, L.x + 60, gY, L.x + L.w - 60, gY, { color: 'rgba(160,178,210,0.65)', lw: 5 });
  D.text(ctx, 'şasi / PE', L.x + L.w - 66, gY + 20, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });
  // giriş kablosu CM akımı (şasi üzerinden geri döner)
  D.line(ctx, L.x + 24, cy, L.x - 12, cy, { color: withAlpha(accent, 0.6), lw: 2.6 });
  H.flow(ctx, (s) => [L.x + 566, lerp(cy + 58, gY, s)], t, { count: 3, speed: 0.34, size: 3.4, color: accent, fadeEnds: false });
  H.flow(ctx, (s) => [lerp(L.x + 566, L.x + 86, s), gY], t, { count: 6, speed: 0.28, size: 3.6, color: accent, fadeEnds: false });
  D.text(ctx, 'şasi üzerinden geri dönen ortak mod akım', L.x + 320, gY + 34, { size: 11.2, family: 'mono', weight: 600, color: accent, align: 'center' });
  // yayılan alan (giriş kablosu)
  for (let k = 0; k < 3; k++) { const ph = mod(t * 0.55 + k / 3, 1); ctx.save(); ctx.globalAlpha = (1 - ph) * 0.55; ctx.strokeStyle = accent; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(L.x + 20, cy, 14 + ph * 40, 0.3, Math.PI - 0.3); ctx.stroke(); ctx.restore(); }
  D.text(ctx, 'kablo ışır', L.x + 6, cy - 62, { size: 10.5, family: 'mono', weight: 600, color: accent });

  // Alt: düzeltme adımları
  H.card(ctx, L.x + 24, L.y + 392, L.w - 48, 170, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  H.kicker(ctx, L.x + 44, L.y + 420, 'DÜZELTME SIRASI — HER ADIM ÖLÇÜLÜR', accent2, { size: 10.5 });
  const steps = [
    ['1', 'Snubber', 'Anahtarlama kenarını yumuşat, çınlamayı azalt'],
    ['2', 'Ekran sargısı', 'Trafonun içindeki ekranı şasiye bağla; kapasitif sıçramayı durdur'],
    ['3', 'CM şok + Y kapasite', 'Girişte ortak mod empedansı ve şasiye dönüş yolu ekle'],
    ['4', 'Yerleşim', 'Anahtarlama halkasını küçült, ekranı 360° sonlandır'],
  ];
  steps.forEach(([n, t1, d1], i) => {
    const x = L.x + 42 + i * 186;
    const a = H.ep(u, 0.15 + i * 0.08, 0.3 + i * 0.08);
    D.circle(ctx, x + 12, L.y + 454, 12, { fill: withAlpha(accent2, 0.16), stroke: withAlpha(accent2, 0.7), lw: 1.6, alpha: a });
    D.text(ctx, n, x + 12, L.y + 458, { size: 10.5, family: 'mono', weight: 700, color: accent2, align: 'center', alpha: a });
    D.text(ctx, t1, x, L.y + 488, { size: 12.6, family: 'body', weight: 700, color: '#f3f7fc', alpha: a, maxWidth: 176 });
    D.text(ctx, d1, x, L.y + 506, { size: 9.8, family: 'body', weight: 500, color: withAlpha(C.soft, 0.9 * a), maxWidth: 176, alpha: a });
    D.roundRect(ctx, x, L.y + 536, 150, 3, 1.5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    D.roundRect(ctx, x, L.y + 536, 150 * (0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.2 + i * 1.5), 2)), 3, 1.5); ctx.fillStyle = withAlpha(accent2, 0.8 * a); ctx.fill();
  });

  // SAĞ: önce/sonra spektrum
  const R = { x: 920, y: 190, w: 610, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, '30–230 MHz — ÖNCE / SONRA (TEMSİLİ)', accent2);
  const gx = R.x + 50, gy = R.y + 76, gw = R.w - 90, gh = 210;
  H.logAxis(ctx, gx, gy, gw, gh, 3e7, 1e9, { ticks: [{ f: 3e7, l: '30' }, { f: 1e8, l: '100' }, { f: 2.3e8, l: '230' }, { f: 1e9, l: '1 GHz', align: 'right' }], yTicks: [{ v: 0, l: '0' }, { v: 30, l: '30' }, { v: 60, l: '60' }], yMax: 60, yMin: 0 });
  D.text(ctx, 'MHz · dBµV/m', gx + gw, gy + gh + 22, { size: 10.2, family: 'mono', color: C.dim, align: 'right' });
  // limit 40 dB 30-230 MHz, 47 üstü
  ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 2.2; ctx.setLineDash([6, 5]);
  ctx.beginPath(); ctx.moveTo(gx, gy + gh - (40 / 60) * gh); ctx.lineTo(gx + gw * (Math.log10(230 / 30) / Math.log10(1000 / 30)), gy + gh - (40 / 60) * gh); ctx.lineTo(gx + gw * (Math.log10(230 / 30) / Math.log10(1000 / 30)), gy + gh - (47 / 60) * gh); ctx.lineTo(gx + gw, gy + gh - (47 / 60) * gh); ctx.stroke(); ctx.restore();
  D.text(ctx, 'limit', gx + gw - 4, gy + gh - (47 / 60) * gh - 8, { size: 10.5, family: 'mono', weight: 700, color: C.red, align: 'right' });
  // Önce: harmonikler limitin üstünde (kırmızı)
  const harm = [4, 8, 12, 16, 24, 32].map((h) => ({ f: 25e6 * h, a: 0.82 - h * 0.012 }));
  harm.forEach((hm, i) => {
    const x = gx + (Math.log10(hm.f / 3e7) / Math.log10(1e9 / 3e7)) * gw;
    const v = clamp(hm.a + 0.18 * Math.sin(t * 2.2 + i * 1.3), 0.3, 0.97);
    const y = gy + gh - v * gh;
    D.glowDot(ctx, x, y, 4.6, i < 3 ? C.red : accent2, 10, 0.95);
    D.line(ctx, x, gy + gh, x, y, { color: withAlpha(i < 3 ? C.red : accent2, 0.35), lw: 1.4 });
  });
  // Sonra: yeşil altında
  harm.forEach((hm, i) => {
    const x = gx + (Math.log10(hm.f / 3e7) / Math.log10(1e9 / 3e7)) * gw;
    const v = clamp(hm.a * 0.48 + 0.03 * Math.sin(t * 2 + i), 0.1, 0.9);
    D.glowDot(ctx, x, gy + gh - v * gh, 4.2, C.green, 10, 0.9);
  });
  D.line(ctx, gx, gy + 16, gx + 22, gy + 16, { color: C.red, lw: 3 }); D.text(ctx, 'önce: sınır üstü', gx + 30, gy + 20, { size: 10.5, family: 'mono', color: C.soft });
  D.line(ctx, gx + 170, gy + 16, gx + 192, gy + 16, { color: C.green, lw: 3 }); D.text(ctx, 'sonra: marj içinde', gx + 200, gy + 20, { size: 10.5, family: 'mono', color: C.soft });
  // Kartlar
  H.card(ctx, R.x + 24, R.y + 336, R.w - 48, 104, { fill: withAlpha(accent2, 0.05), stroke: withAlpha(accent2, 0.22), r: 13 });
  D.text(ctx, 'Kazanç: 30–230 MHz tepeleri', R.x + 40, R.y + 366, { size: 11.5, family: 'mono', color: C.dim });
  D.text(ctx, '~8–14 dB azalma', R.x + 40, R.y + 398, { size: 26, family: 'display', weight: 600, color: C.green });
  D.text(ctx, 'birkaç adımın toplamı', R.x + R.w - 40, R.y + 398, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });
  H.card(ctx, R.x + 24, R.y + 454, R.w - 48, 112, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 13 });
  H.kicker(ctx, R.x + 40, R.y + 480, 'DERS', accent, { size: 10.5 });
  D.paragraph(ctx, 'Ölçüm olmadan filtre eklemek tahmin oyunudur. Akım pensi ve spektrum, sorunun kaynak mı yol mu olduğunu gösterdi; her düzeltme aynı düzenekle ayrı ayrı ölçüldü. (Bu vaka öğretici bir kurgudur.)', R.x + 40, R.y + 502, R.w - 80, { size: 10.8, weight: 500, color: C.soft, lh: 1.44, maxLines: 3 });
}

// ---------------------------------------------------------------------------
// Sahne 2 — Vaka 2: Motor Sürücüsü ve Uzun Kablo (fotoğraflı)
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Vaka 2: Motor Sürücüsü ve Uzun Kablo', 'İnverterin hızlı anahtarlaması uzun motor kablosunda yüksek frekanslı ortak mod akım sürer; sensör kablolarına gürültü biner. Çözüm: ekranı iki uçta 360° sonlandırmak, çıkışa CM şok / dv/dt filtresi eklemek ve kabloları ayırmak.');

  // SOL: sistem şeması
  const L = { x: 70, y: 190, w: 820, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'İNVERTER → UZUN KABLO → MOTOR — CM AKIM YOLU', accent);
  const cy = L.y + 170;
  H.box(ctx, L.x + 30, cy - 48, 128, 96, 'İNVERTER', 'dv/dt · PWM', accent, { size: 14, subSize: 9.5 });
  // CM şok + dv/dt filtre çıkışta
  D.line(ctx, L.x + 158, cy, L.x + 208, cy, { color: C.soft, lw: 2.6 });
  H.inductor(ctx, L.x + 208, cy - 2, 68, 'CM şok', accent2, { labelDy: -20 });
  D.line(ctx, L.x + 276, cy, L.x + 316, cy, { color: C.soft, lw: 2.6 });
  // uzun motor kablosu (ekranlı)
  D.line(ctx, L.x + 316, cy, L.x + 640, cy, { color: C.cyan, lw: 5 });
  D.line(ctx, L.x + 316, cy, L.x + 640, cy, { color: 'rgba(255,255,255,0.35)', lw: 1.6, dash: [8, 6] });
  H.flow(ctx, (s) => [lerp(L.x + 316, L.x + 640, s), cy], t, { count: 6, speed: 0.3, size: 3.6, color: C.cyan, fadeEnds: false });
  D.text(ctx, 'ekranlı motor kablosu (uzun)', L.x + 478, cy - 22, { size: 11.2, family: 'mono', weight: 600, color: C.cyan, align: 'center' });
  // 360° kelepçeler
  [[L.x + 322, '360°'], [L.x + 634, '360°']].forEach(([kx, l]) => {
    D.roundRect(ctx, kx - 8, cy - 16, 18, 32, 4); ctx.fillStyle = withAlpha(C.green, 0.5); ctx.fill(); ctx.strokeStyle = C.green; ctx.lineWidth = 1.8; ctx.stroke();
    D.text(ctx, l, kx + 2, cy + 34, { size: 9.4, family: 'mono', weight: 700, color: C.green, align: 'center' });
  });
  H.box(ctx, L.x + 640, cy - 48, 140, 96, 'MOTOR', 'M', accent2, { size: 15, subSize: 9.5 });
  // şasi
  const gY = cy + 140;
  D.line(ctx, L.x + 60, gY, L.x + L.w - 60, gY, { color: 'rgba(160,178,210,0.65)', lw: 5 });
  D.text(ctx, 'şasi / toprak', L.x + L.w - 66, gY + 20, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });
  // CM akım dönüşü: motor ucundan ekran üzerinden şasiye
  H.flow(ctx, (s) => [lerp(L.x + 640, L.x + 316, s), cy + 8], t + 0.2, { count: 5, speed: 0.26, size: 3.2, color: accent, alpha: 0.8, fadeEnds: false });
  D.line(ctx, L.x + 322, cy + 12, L.x + 322, gY, { color: withAlpha(C.green, 0.55), lw: 2.2 });
  D.line(ctx, L.x + 634, cy + 12, L.x + 634, gY, { color: withAlpha(C.green, 0.55), lw: 2.2 });
  H.flow(ctx, (s) => [lerp(L.x + 634, L.x + 322, s), gY], t, { count: 6, speed: 0.3, size: 3.4, color: C.green, fadeEnds: false });
  D.text(ctx, 'ekran, CM akımını şasiye geri taşır', L.x + 478, gY + 34, { size: 11, family: 'mono', weight: 600, color: C.green, align: 'center' });
  // Sensör kablosu (ayrı, dik kesişen)
  D.line(ctx, L.x + 100, L.y + 420, L.x + 730, L.y + 420, { color: withAlpha(C.violet, 0.7), lw: 2.8 });
  H.flow(ctx, (s) => [lerp(L.x + 100, L.x + 730, s), L.y + 420], t, { count: 4, speed: 0.24, size: 3, color: C.violet, fadeEnds: false });
  D.tag(ctx, L.x + 180, L.y + 420, 'SENSÖR KABLOSU (ayrı güzergâh)', C.violet, { size: 10.2 });
  // fotoğraf + ferrit klips
  H.photo(ctx, 'img/history/ferrite-clamp.webp', L.x + 24, L.y + 426, 250, 140, { t, badge: 'FERRİT KLİPS', caption: 'Kablo demetine takılan ferrit', credit: 'Karl-Martin Skontorp, CC BY 2.0', alignY: 0.45 });
  // notlar
  H.card(ctx, L.x + 296, L.y + 366, L.w - 320, 200, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  H.kicker(ctx, L.x + 314, L.y + 392, 'VARDİYA NOTLARI — MOTOR SÜRÜCÜSÜ', accent2, { size: 10.5 });
  const notes = [
    ['Ekran sonlandırma', 'Her iki uçta 360° metal kelepçe; damlama teli yok'],
    ['Çıkış filtresi', 'CM şok + gerekiyorsa dv/dt filtresi (motor yalıtımına da iyi gelir)'],
    ['Kablo ayrımı', 'Motor kablosu ile sensör kablosu ayrı demet; kesişim 90°'],
    ['Sensör tarafı', 'Diferansiyel giriş, ortak mod şok, kısa ekran sonlandırma'],
  ];
  notes.forEach(([a1, b1], i) => {
    const y = L.y + 420 + i * 34;
    D.circle(ctx, L.x + 322, y - 4, 2.8, { fill: withAlpha(accent2, 0.85) });
    D.text(ctx, a1, L.x + 334, y, { size: 11, family: 'mono', weight: 700, color: accent2, maxWidth: 132 });
    D.text(ctx, b1, L.x + 470, y, { size: 10.2, family: 'body', weight: 500, color: C.soft, maxWidth: L.w - 504 });
  });

  // SAĞ: önce/sonra dalga biçimleri
  const R = { x: 920, y: 190, w: 610, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'CM AKIMI — ÖNCE / SONRA (TEMSİLİ)', accent2);
  // önce
  H.card(ctx, R.x + 24, R.y + 54, R.w - 48, 150, { fill: withAlpha(C.red, 0.05), stroke: withAlpha(C.red, 0.24), r: 13 });
  D.text(ctx, 'ÖNCE — ekransız / yanlış sonlandırma', R.x + 40, R.y + 84, { size: 13, family: 'body', weight: 700, color: C.red });
  D.line(ctx, R.x + 50, R.y + 140, R.x + R.w - 50, R.y + 140, { color: 'rgba(255,255,255,0.12)', lw: 1.2 });
  H.noiseWave(ctx, R.x + 56, R.y + 140, R.w - 112, 34, t, { color: C.red, cycles: 5, noise: 0.35, lw: 2.4, glow: 6 });
  D.text(ctx, 'yüksek CM akımı → sensörlerde gürültü', R.x + 44, R.y + 190, { size: 10.4, family: 'mono', color: C.red });
  // sonra
  H.card(ctx, R.x + 24, R.y + 218, R.w - 48, 150, { fill: withAlpha(C.green, 0.05), stroke: withAlpha(C.green, 0.24), r: 13 });
  D.text(ctx, 'SONRA — 360° ekran + CM şok + ayrım', R.x + 40, R.y + 248, { size: 13, family: 'body', weight: 700, color: C.green });
  D.line(ctx, R.x + 50, R.y + 304, R.x + R.w - 50, R.y + 304, { color: 'rgba(255,255,255,0.12)', lw: 1.2 });
  H.noiseWave(ctx, R.x + 56, R.y + 304, R.w - 112, 34, t, { color: C.green, cycles: 5, noise: 0.04, lw: 2.4, glow: 6 });
  D.text(ctx, 'CM akımı büyük ölçüde bastırıldı', R.x + 44, R.y + 354, { size: 10.4, family: 'mono', color: C.green });
  // barlar
  H.card(ctx, R.x + 24, R.y + 382, R.w - 48, 180, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  H.kicker(ctx, R.x + 40, R.y + 408, 'KAZANÇ — DESİBEL CİNSİNDEN', accent2, { size: 10.5 });
  const bars = [
    { l: 'Ekran 360° (iki uç)', v: 0.72, c: C.green, t: '15–25 dB' },
    { l: 'CM şok bobini', v: 0.5, c: accent2, t: '10–20 dB' },
    { l: 'Kablo ayrımı + dik kesişim', v: 0.38, c: C.cyan, t: '6–15 dB' },
  ];
  bars.forEach((b, i) => {
    const y = R.y + 440 + i * 40;
    D.text(ctx, b.l, R.x + 40, y, { size: 11.2, family: 'mono', color: C.soft, maxWidth: 196 });
    const bx = R.x + 248, bw = 190;
    D.roundRect(ctx, bx, y - 10, bw, 11, 5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, bx, y - 10, bw * b.v * (0.9 + 0.1 * Math.sin(t * 2 + i * 1.4)), 11, 5); ctx.fillStyle = withAlpha(b.c, 0.85); ctx.fill();
    D.text(ctx, b.t, R.x + R.w - 40, y, { size: 10.6, family: 'mono', weight: 600, color: b.c, align: 'right' });
  });
  D.text(ctx, 'Bu vaka öğretici bir kurgudur; kazanç aralıkları uygulamaya göre değişir.', R.x + 24, R.y + 580, { size: 9.6, family: 'mono', color: C.dim });
}

// ---------------------------------------------------------------------------
// Sahne 3 — Vaka 3: ESD ve Yıldırım Saha Arızası (fotoğraflı)
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Vaka 3: ESD ve Yıldırım Saha Arızası', 'TVS diyodu şemada olabilir ama PCB’de konektörden uzak ve ince bir izle şasiye gidiyorsa darbe akımı korunan entegreye sızar. Koruma konektörün hemen yanında, kısa ve geniş toprak dönüşüyle kurulur.');

  // SOL: fotoğraf + Bölüm 22 bağlantısı
  const L = { x: 70, y: 190, w: 600, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'YILDIRIM VE ESD — AYNI AİLE, FARKLI ENERJİ', accent);
  H.photo(ctx, 'img/history/lightning.webp', L.x + 24, L.y + 54, L.w - 48, 250, { t, badge: 'YILDIRIM', caption: 'Yıldırım: doğrudan etki ve kablolara endüklenen geçiciler', credit: 'Jules Verne Times Two, CC BY-SA 4.0', alignY: 0.45 });
  const notes = [
    ['Havacılıkta', 'DO-160G Bölüm 22: pin enjeksiyonu ve kablo demeti tek darbe / çoklu darbe / çoklu patlama testleri'],
    ['Sivil / endüstriyel', 'IEC 61000-4-2 ESD (150 pF / 330 Ω) ve IEC 61000-4-5 surge (1,2/50 µs – 8/20 µs)'],
    ['Ortak ders', 'Koruma elemanı konektöre yakın; toprak dönüşü kısa ve geniş; kaba–orta–hassas koordinasyon'],
  ];
  notes.forEach(([a1, b1], i) => {
    const y = L.y + 336 + i * 78;
    const a = H.ep(u, 0.1 + i * 0.07, 0.24 + i * 0.07);
    H.card(ctx, L.x + 24, y, L.w - 48, 66, { fill: withAlpha(i === 0 ? accent2 : i === 1 ? C.cyan : C.green, 0.05), stroke: withAlpha(i === 0 ? accent2 : i === 1 ? C.cyan : C.green, 0.22), r: 12, alpha: a });
    D.text(ctx, a1, L.x + 40, y + 24, { size: 12, family: 'mono', weight: 700, color: i === 0 ? accent2 : i === 1 ? C.cyan : C.green, alpha: a });
    D.text(ctx, b1, L.x + 40, y + 44, { size: 10.2, family: 'body', weight: 500, color: withAlpha(C.soft, 0.9 * a), maxWidth: L.w - 80, alpha: a });
  });

  // SAĞ: yanlış vs doğru TVS yerleşimi
  const R = { x: 700, y: 190, w: 830, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'TVS YERLEŞİMİ — YANLIŞ vs DOĞRU', accent2);
  const drawCase = (y, good) => {
    const bx = R.x + 26, bw = R.w - 52, bh = 230;
    H.card(ctx, bx, y, bw, bh, { fill: good ? withAlpha(C.green, 0.05) : withAlpha(C.red, 0.05), stroke: good ? withAlpha(C.green, 0.25) : withAlpha(C.red, 0.25), r: 14 });
    D.text(ctx, good ? 'DOĞRU — TVS konektörün hemen arkasında' : 'YANLIŞ — TVS uzakta, ince uzun toprak izi', bx + 18, y + 28, { size: 13.5, family: 'mono', weight: 700, color: good ? C.green : C.red });
    const ky = y + 108;
    // konektör
    H.box(ctx, bx + 22, ky - 34, 86, 68, 'KONNEKTÖR', 'giriş', C.cyan, { size: 10.5, subSize: 8.5 });
    // IC
    H.box(ctx, bx + bw - 128, ky - 34, 96, 68, 'IC', 'korumalı', accent2, { size: 12, subSize: 8.5 });
    if (good) {
      const tx = bx + 150;
      H.box(ctx, tx, ky - 34, 76, 68, 'TVS', '12 V', C.green, { size: 12, subSize: 8.5 });
      D.line(ctx, bx + 108, ky, tx, ky, { color: withAlpha(C.cyan, 0.7), lw: 2.6 });
      D.line(ctx, tx + 38, ky, bx + 254, ky, { color: withAlpha(C.cyan, 0.7), lw: 2.6 });
      H.resistor(ctx, bx + 254, ky, 54, 'R_s', C.green, { horizontal: true, w: 18 });
      D.line(ctx, bx + 308, ky, bx + bw - 128, ky, { color: withAlpha(C.cyan, 0.7), lw: 2.6 });
      // kısa geniş toprak
      D.line(ctx, tx + 38, ky + 34, tx + 38, ky + 76, { color: C.green, lw: 6 });
      D.glowDot(ctx, tx + 38, ky + 76, 6, C.green, 12, 0.9);
      D.text(ctx, 'kısa + geniş toprak', tx + 40, ky + 96, { size: 10, family: 'mono', weight: 600, color: C.green, align: 'center' });
      // darbe kırpılır
      H.flow(ctx, (s) => [lerp(bx + 108, tx + 38, s), ky], t, { count: 4, speed: 0.4, size: 3.6, color: C.green, fadeEnds: false });
      D.text(ctx, 'darbe TVS’te kırpılır, IC’ye kalan gerilim düşük', bx + 150, y + bh - 18, { size: 10.2, family: 'mono', color: C.green, maxWidth: bw - 40 });
    } else {
      const tx = bx + bw - 260;
      H.box(ctx, tx, ky - 34, 76, 68, 'TVS', '12 V', C.red, { size: 12, subSize: 8.5 });
      D.line(ctx, bx + 108, ky, tx + 38, ky, { color: withAlpha(C.red, 0.7), lw: 2.4 });
      D.line(ctx, tx + 38, ky, tx + 38, ky + 30, { color: withAlpha(C.red, 0.7), lw: 1.8 });
      D.line(ctx, bx + 330, ky, bx + bw - 128, ky, { color: withAlpha(C.red, 0.7), lw: 2.4 });
      // uzun ince toprak izi (kıvrımlı)
      ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 1.8; ctx.beginPath();
      for (let i = 0; i <= 80; i++) { const s = i / 80; const xx = tx + 38 + s * 190; const yy = ky + 70 + Math.sin(s * TAU * 6) * 9; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
      ctx.stroke(); ctx.restore();
      D.line(ctx, tx + 38, ky + 30, tx + 38, ky + 70, { color: C.red, lw: 1.8 });
      // darbe akımı IC'ye
      for (let k = 0; k < 3; k++) { const ph = mod(t * 0.7 + k / 3, 1); ctx.save(); ctx.globalAlpha = (1 - ph) * 0.8; ctx.strokeStyle = C.red; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(bx + bw - 160, ky, 10 + ph * 34, 0, TAU); ctx.stroke(); ctx.restore(); }
      H.flow(ctx, (s) => [lerp(bx + 330, bx + bw - 128, s), ky], t, { count: 4, speed: 0.35, size: 3.6, color: C.red, fadeEnds: false });
      D.text(ctx, 'uzun ince toprak izi endüktans ekler; aşma gerilimi IC’yi bozar', bx + 150, y + bh - 18, { size: 10.2, family: 'mono', color: C.red, maxWidth: bw - 40 });
    }
  };
  drawCase(R.y + 54, false);
  drawCase(R.y + 304, true);
}

// ---------------------------------------------------------------------------
// Sahne 4 — Yirmi Kural ve Kontrol Listesi
// ---------------------------------------------------------------------------
const RULES = [
  ['EMC’yi mimari aşamasında planla', 'Planlama'],
  ['Her akımın dönüş yolunu bil', 'Planlama'],
  ['Döngü alanını küçült', 'Topraklama'],
  ['Referans düzlemini kesintisiz tut', 'Topraklama'],
  ['Şasiyi geniş, kısa şeritle bağla', 'Topraklama'],
  ['LF yıldız, HF çok nokta', 'Topraklama'],
  ['Katman yığınını dönüş yoluna göre seç', 'PCB'],
  ['Hızlı izleri kısa ve düzlem üstünde yürüt', 'PCB'],
  ['3W kuralını uygula', 'PCB'],
  ['Decoupling halkasını küçük tut', 'PCB'],
  ['Saat ve kristali koru', 'PCB'],
  ['Çift burgu ve dengeli hat kullan', 'Kablaj'],
  ['Kabloları ayır, dik kesiştir', 'Kablaj'],
  ['Ekranı 360° sonlandır', 'Ekranlama'],
  ['Kutunun bütünlüğünü koru', 'Ekranlama'],
  ['Filtreyi kutu girişine koy', 'Filtreleme'],
  ['Gürültünün moduna göre filtre seç', 'Filtreleme'],
  ['Ferriti hedef frekansa göre seç', 'Filtreleme'],
  ['ESD/surge korumasını konektöre yakın kur', 'Bağışıklık'],
  ['6 dB marjla ön uyumluluk ölç', 'Doğrulama'],
];
const GCOL = { 'Planlama': '#38bdf8', 'Topraklama': '#6ee7a8', 'PCB': '#ffb347', 'Kablaj': '#c084fc', 'Ekranlama': '#ff6b6b', 'Filtreleme': '#fb923c', 'Bağışıklık': '#facc15', 'Doğrulama': '#f472b6' };

function scene4(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Yirmi Kural ve Kontrol Listesi', 'Tüm yolculuğun özeti: yirmi kural, iki kontrol listesi. Kuralları duvara asmak yetmez; her tasarım gözden geçirmesinde işaretleyin ve ölçümle doğrulayın.');

  const gx = 70, gy = 196, gw = 1460, gh = 470;
  H.card(ctx, gx, gy, gw, gh);
  const hi = Math.floor(mod(t * 0.55, 20));
  const cw = (gw - 48 - 3 * 10) / 4, ch = 78;
  RULES.forEach(([title, grp], i) => {
    const col = i % 4, row = Math.floor(i / 4);
    const x = gx + 24 + col * (cw + 10), y = gy + 26 + row * (ch + 8);
    const c = GCOL[grp] || accent2;
    const a = H.ep(u, 0.02 + i * 0.02, 0.12 + i * 0.02);
    H.card(ctx, x, y, cw, ch, { fill: withAlpha(c, i === hi ? 0.18 : 0.045), stroke: withAlpha(c, i === hi ? 0.8 : 0.2), r: 11, alpha: a, lw: i === hi ? 1.8 : 1.2 });
    D.text(ctx, String(i + 1).padStart(2, '0'), x + 12, y + 24, { size: 12.5, family: 'mono', weight: 700, color: c, alpha: a });
    D.text(ctx, grp.toLocaleUpperCase('tr-TR'), x + cw - 10, y + 22, { size: 8.2, family: 'mono', weight: 600, color: withAlpha(c, 0.85 * a), align: 'right', alpha: a });
    D.text(ctx, title, x + 12, y + 48, { size: 11.8, family: 'body', weight: 600, color: withAlpha('#f5f8fd', a), maxWidth: cw - 22, alpha: a });
    D.roundRect(ctx, x + 12, y + 62, cw - 24, 3, 1.5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, x + 12, y + 62, (cw - 24) * (i === hi ? 1 : 0.2 + 0.25 * Math.abs(Math.sin(t * 1.4 + i))), 3, 1.5); ctx.fillStyle = withAlpha(c, 0.8 * a); ctx.fill();
  });

  // Alt: iki kontrol listesi + kapanış
  const cards = [
    { t: 'Topraklama & Bonding Kontrol Listesi', d: 'Dönüş yolları, yıldız/çok nokta, 360° bağlantı, temiz temas, döngü kontrolü', c: C.green, tab: 'Kurallar' },
    { t: 'Ekranlama & Filtreleme Kontrol Listesi', d: 'Dikiş, conta, havalandırma, panel filtresi, X/Y kapasite, ferrit, kablaj.', c: accent, tab: 'Kurallar' },
    { t: 'Kapanış: EMC bir yolculuktur', d: 'Ölç, düzelt, doğrula; her prototipte 6 dB marj hedefle.', c: C.cyan, tab: 'Ansiklopedi → Kurallar' },
  ];
  cards.forEach((c2, i) => {
    const x = 70 + i * 493, y = 686, w = 470, h = 114;
    const a = H.ep(u, 0.3 + i * 0.08, 0.44 + i * 0.08);
    H.card(ctx, x, y, w, h, { fill: withAlpha(c2.c, 0.06), stroke: withAlpha(c2.c, 0.25), r: 15, alpha: a });
    H.kicker(ctx, x + 20, y + 28, c2.tab.toLocaleUpperCase('tr-TR'), c2.c, { alpha: a, size: 9.6 });
    D.text(ctx, c2.t, x + 20, y + 54, { size: 15.5, family: 'display', weight: 600, color: '#f5f8fd', alpha: a, maxWidth: w - 40 });
    D.text(ctx, c2.d, x + 20, y + 76, { size: 10.4, family: 'body', weight: 500, color: withAlpha(C.soft, 0.9 * a), maxWidth: w - 40, alpha: a });
    D.roundRect(ctx, x + 20, y + 94, w - 40, 3, 1.5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, x + 20, y + 94, (w - 40) * (0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.1 + i * 1.7), 2)), 3, 1.5); ctx.fillStyle = withAlpha(c2.c, 0.8 * a); ctx.fill();
  });
  D.text(ctx, 'Sıfırdan EMC’ye — Gürültüden Uyuma · 13 bölüm, 55 sahne, 6 laboratuvar', 800, 836, { size: 11.5, family: 'mono', weight: 600, color: C.dim, align: 'center' });
}

export function renderCh12(E) {
  E.backdrop();
  [scene1, scene2, scene3, scene4][Math.min(3, E.sc)](E);
}
