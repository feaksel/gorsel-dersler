// Bölüm 06 — Kablolar, Konektörler, Yerleşim (4 sahne)
import * as D from '../engine/draw.js';
import * as H from './helpers.js';

const { clamp, lerp, withAlpha, mod, TAU, C } = H;

// ---------------------------------------------------------------------------
// Sahne 1 — Çift Burgu ve Dengeli Hat
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Çift Burgu ve Dengeli Hat', 'İki iletkeni düzenli burgulamak halkayı küçük ve zıt yönlü alt halkalara böler: düzgün dış manyetik alanın endüklediği gerilimler ardışık burgularda birbirini götürür.');

  // SOL: burgu diyagramı
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'ÇİFT BURGU — DIŞ ALANIN ETKİSİNİ GÖRÜN', accent);
  const x0 = L.x + 50, x1 = L.x + L.w - 50, cy = L.y + 200;
  // dış manyetik alan işaretleri (düzgün, içeri)
  H.fieldDots(ctx, x0, cy - 110, x1 - x0, 220, t, { cols: 10, rows: 4, col: accent2, alpha: 0.3, r: 4.2, speed: 1.8 });
  // iki iletken: sinüs zıt fazlı = burgu görünümü
  const tw = 11;
  D.plot(ctx, (s) => Math.sin(s * Math.PI * 2 * tw + t * 1.2), { x: x0, y: cy, w: x1 - x0, amp: -42, color: accent, lw: 3.4, samples: 360, glow: 8 });
  D.plot(ctx, (s) => -Math.sin(s * Math.PI * 2 * tw + t * 1.2), { x: x0, y: cy, w: x1 - x0, amp: -42, color: C.cyan, lw: 3.4, samples: 360, glow: 8 });
  // akan akım noktaları
  H.flow(ctx, (s) => [lerp(x0, x1, s), cy + Math.sin(s * Math.PI * 2 * tw + t * 1.2) * 42], t, { count: 7, speed: 0.25, size: 3.6, color: accent, fadeEnds: false });
  H.flow(ctx, (s) => [lerp(x1, x0, s), cy - Math.sin((1 - s) * Math.PI * 2 * tw + t * 1.2) * 42], t, { count: 7, speed: 0.25, size: 3.6, color: C.cyan, fadeEnds: false });
  // küçük halka vurgusu + yön okları
  for (let k = 0; k < 3; k++) {
    const hx = lerp(x0 + 60, x1 - 60, k / 2);
    const hy = cy + (k % 2 ? -1 : 1) * 10;
    D.circle(ctx, hx, hy, 12 + 2 * Math.sin(t * 2 + k), { stroke: withAlpha(C.green, 0.5), lw: 1.6, dash: [4, 4] });
  }
  D.text(ctx, 'ardışık halkalar zıt yönlü', (x0 + x1) / 2, cy + 92, { size: 12, family: 'mono', weight: 600, color: C.green, align: 'center' });
  // Sonuç: endüklenen gerilim toplamı ≈ 0
  H.card(ctx, L.x + 24, L.y + 322, L.w - 48, 100, { fill: withAlpha(C.green, 0.06), stroke: withAlpha(C.green, 0.25), r: 13 });
  D.text(ctx, 'Σ V_endüklenen ≈ 0', L.x + 44, L.y + 362, { size: 24, family: 'mono', weight: 600, color: C.green });
  D.paragraph(ctx, 'Dış alan her burguda aynı yönde akı değişimi yapar; iletkenlerin konumu her yarım burguda yer değiştirdiği için endüklenen gerilimler işaret değiştirir ve toplamda büyük ölçüde söner.', L.x + 44, L.y + 386, L.w - 88, { size: 12, weight: 500, color: C.soft, lh: 1.46, maxLines: 2 });
  // Burgu adımı notu
  H.card(ctx, L.x + 24, L.y + 438, L.w - 48, 128, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 13 });
  H.kicker(ctx, L.x + 44, L.y + 464, 'BURGU ADIMI VE EMPEDANS', accent2, { size: 10.5 });
  D.paragraph(ctx, 'Burgu sıklaştıkça halka küçülür ama iletkenler arası kapasite artar ve karakteristik empedans düşer. Bu yüzden kablo, haberleşme standardının istediği empedansa (ör. 100 Ω veya 120 Ω) göre üretilir. Konnektörlere kadar burgunun bozulmaması gerekir.', L.x + 44, L.y + 488, L.w - 88, { size: 11.8, weight: 500, color: C.soft, lh: 1.46, maxLines: 3 });

  // SAĞ: düz vs burgu karşılaştırması
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'DÜZ ÇİFT vs ÇİFT BURGU — AYNI DIŞ ALAN', accent2);
  // Düz çift
  H.card(ctx, R.x + 24, R.y + 56, R.w - 48, 176, { fill: withAlpha(C.red, 0.05), stroke: withAlpha(C.red, 0.22), r: 13 });
  D.text(ctx, 'Düz çift: tek büyük halka', R.x + 44, R.y + 86, { size: 14.5, family: 'display', weight: 600, color: C.red });
  const dx0 = R.x + 60, dx1 = R.x + R.w - 64;
  D.line(ctx, dx0, R.y + 112, dx1, R.y + 112, { color: withAlpha(accent, 0.65), lw: 3 });
  D.line(ctx, dx0, R.y + 182, dx1, R.y + 182, { color: withAlpha(C.cyan, 0.65), lw: 3 });
  ctx.save(); ctx.fillStyle = withAlpha(C.red, 0.07); ctx.fillRect(dx0, R.y + 112, dx1 - dx0, 70); ctx.restore();
  H.fieldDots(ctx, dx0 + 20, R.y + 124, dx1 - dx0 - 40, 46, t, { cols: 7, rows: 1, col: accent2, alpha: 0.45, r: 3.8 });
  // büyük endüklenen gerilim
  H.noiseWave(ctx, dx0 + 120, R.y + 200, 280, 14, t, { color: C.red, cycles: 4, noise: 0.2, lw: 2.2, glow: 6 });
  D.text(ctx, 'V = 2π·f·B·A  (A büyük)', dx1, R.y + 212, { size: 11, family: 'mono', weight: 600, color: C.red, align: 'right' });
  // Burgu
  H.card(ctx, R.x + 24, R.y + 246, R.w - 48, 176, { fill: withAlpha(C.green, 0.05), stroke: withAlpha(C.green, 0.22), r: 13 });
  D.text(ctx, 'Çift burgu: zıt yönlü küçük halkalar', R.x + 44, R.y + 276, { size: 14.5, family: 'display', weight: 600, color: C.green });
  const bx0 = R.x + 60, bx1 = R.x + R.w - 64, by = R.y + 356;
  D.plot(ctx, (s) => Math.sin(s * TAU * 8 + t * 1.4), { x: bx0, y: by, w: bx1 - bx0, amp: -30, color: accent, lw: 2.8, samples: 240 });
  D.plot(ctx, (s) => -Math.sin(s * TAU * 8 + t * 1.4), { x: bx0, y: by, w: bx1 - bx0, amp: -30, color: C.cyan, lw: 2.8, samples: 240 });
  D.plot(ctx, (s) => Math.sin(s * TAU * 6 + t * 3) * 0.2 * Math.sin(Math.PI * s), { x: bx0 + 60, y: R.y + 404, w: 260, amp: -7, color: C.green, lw: 2, samples: 100 });
  D.text(ctx, 'net ≈ 0', bx1, R.y + 408, { size: 11.5, family: 'mono', weight: 700, color: C.green, align: 'right' });
  // Alt: dengeli hat
  H.card(ctx, R.x + 24, R.y + 438, R.w - 48, 128, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 13 });
  H.kicker(ctx, R.x + 44, R.y + 464, 'DENGELİ HAT — ORTAK MODU REDDEDER', accent2, { size: 10.5 });
  const items = [
    ['Eşit empedans', 'İki iletkenin toprağa göre empedansı eşitse ortak mod gürültü diferansiyel hataya dönüşmez.'],
    ['Alıcı reddi', 'Diferansiyel alıcı (RS-485, CAN, Ethernet) ortak modu reddeder; direnç toleransı önemlidir.'],
    ['Kullanım', 'Endüstriyel alanlarda ses, sensör ve haberleşme hatları burgulu ve dengeli tasarlanır.'],
  ];
  items.forEach(([a1, b1], i) => {
    const y = R.y + 486 + i * 24;
    D.text(ctx, a1, R.x + 44, y, { size: 10.8, family: 'mono', weight: 700, color: C.green, maxWidth: 140 });
    D.text(ctx, b1, R.x + 186, y, { size: 10.6, family: 'body', weight: 500, color: C.soft, maxWidth: R.w - 236 });
  });
}

// ---------------------------------------------------------------------------
// Sahne 2 — Ekranlı Kablo: 360° Sonlandırma (fotoğraflı)
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Ekranlı Kablo: 360° Sonlandırma', 'Ekran, içindeki iletkenleri elektrik alanından korur ama kendisi de ortak mod akım taşır. Onu 360° metal kelepçeyle şasiye bağlamak kazancı korur; damlama teli yüksek frekansta ekranı etkisiz bırakır.');

  // SOL: fotoğraflar + kablo yapısı
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'EKRANLI KABLO — GERÇEK KESİT VE SOYULMUŞ UÇ', accent);
  H.photo(ctx, 'img/history/shielded-cable.webp', L.x + 24, L.y + 54, 330, 220, { t, badge: 'EKRANLI CAT6 KESİTİ', caption: 'Folyo + örgü ekran, burgulu çiftler', credit: 'TubeTimeUS, CC BY-SA 4.0', alignY: 0.5 });
  H.photo(ctx, 'img/history/coax-usb.webp', L.x + 374, L.y + 54, 250, 220, { t: t + 5, badge: 'ÖRGÜ + FOLYO', caption: 'USB kablosu: örgü ekran ve iç iletkenler', credit: 'Anordal, CC BY-SA 4.0', alignY: 0.5 });
  // katman açıklaması
  D.text(ctx, 'Ekranın görevi', L.x + 644, L.y + 84, { size: 14.5, family: 'display', weight: 600, color: '#f5f8fd' });
  const notes = ['Elektrik alanını içeri sokmaz', 'İçeriden dışarı ışımayı keser', 'Kendisi ortak mod akım taşır', 'Bu akım şasiye 360° akmalıdır'];
  notes.forEach((n, i) => {
    D.circle(ctx, L.x + 648, L.y + 110 + i * 26, 2.8, { fill: withAlpha(accent2, 0.85) });
    D.text(ctx, n, L.x + 658, L.y + 115 + i * 26, { size: 10.4, family: 'body', weight: 500, color: C.soft, maxWidth: 106 });
  });
  // Alt: 360° iyi / pigtail kötü
  H.card(ctx, L.x + 24, L.y + 306, L.w - 48, 122, { fill: withAlpha(C.green, 0.06), stroke: withAlpha(C.green, 0.25), r: 14 });
  D.text(ctx, '360° metal kelepçe', L.x + 44, L.y + 338, { size: 16, family: 'display', weight: 600, color: C.green });
  const gy = L.y + 388;
  D.line(ctx, L.x + 44, gy, L.x + 230, gy, { color: 'rgba(255,255,255,0.4)', lw: 3 });
  D.roundRect(ctx, L.x + 150, gy - 16, 70, 32, 7); ctx.fillStyle = withAlpha(C.green, 0.45); ctx.fill(); ctx.strokeStyle = C.green; ctx.lineWidth = 2; ctx.stroke();
  D.roundRect(ctx, L.x + 220, gy - 34, 110, 68, 8); ctx.fillStyle = 'rgba(110,122,150,0.3)'; ctx.fill(); ctx.strokeStyle = withAlpha(accent, 0.6); ctx.lineWidth = 2; ctx.stroke();
  D.text(ctx, 'şasi', L.x + 275, gy + 5, { size: 11.5, family: 'mono', weight: 600, color: C.soft, align: 'center' });
  H.flow(ctx, (s) => [lerp(L.x + 44, L.x + 220, s), gy], t, { count: 5, speed: 0.32, size: 3.6, color: C.green, fadeEnds: false });
  D.paragraph(ctx, 'Geniş temas yüzeyi: ekranın tamamı arka kabuğa ve şasiye bağlanır. HF ortak mod akımı çok düşük endüktansla gövdeye akar.', L.x + 356, L.y + 344, L.w - 380, { size: 11.6, weight: 500, color: C.soft, lh: 1.45, maxLines: 2 });

  H.card(ctx, L.x + 24, L.y + 442, L.w - 48, 124, { fill: withAlpha(C.red, 0.06), stroke: withAlpha(C.red, 0.25), r: 14 });
  D.text(ctx, 'Damlama teli (pigtail)', L.x + 44, L.y + 474, { size: 16, family: 'display', weight: 600, color: C.red });
  const py2 = L.y + 524;
  D.line(ctx, L.x + 44, py2, L.x + 160, py2, { color: 'rgba(255,255,255,0.4)', lw: 3 });
  ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 2.2; ctx.beginPath();
  for (let i = 0; i <= 60; i++) { const s = i / 60; const xx = L.x + 160 + s * 96; const yy = py2 + Math.sin(s * TAU * 4) * 11; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.stroke(); ctx.restore();
  D.roundRect(ctx, L.x + 258, py2 - 28, 72, 58, 8); ctx.fillStyle = 'rgba(110,122,150,0.3)'; ctx.fill(); ctx.strokeStyle = withAlpha(accent, 0.5); ctx.lineWidth = 2; ctx.stroke();
  D.text(ctx, 'şasi', L.x + 294, py2 + 5, { size: 11.5, family: 'mono', weight: 600, color: C.soft, align: 'center' });
  for (let k = 0; k < 3; k++) { const ph = mod(t * 0.6 + k / 3, 1); ctx.save(); ctx.globalAlpha = (1 - ph) * 0.6; ctx.strokeStyle = C.red; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(L.x + 80, py2, 14 + ph * 40, -0.8, 0.8); ctx.stroke(); ctx.restore(); }
  D.paragraph(ctx, '100 mm ince tel ≈ 100 nH → 100 MHz’de 63 Ω. HF akım şasiye geçemez; ekranın dışı ışıma yapar. Aynı kablo doğru kelepçeyle 20–30 dB iyileşebilir.', L.x + 356, L.y + 480, L.w - 380, { size: 11.6, weight: 500, color: C.soft, lh: 1.45, maxLines: 3 });

  // SAĞ: sonlandırma seçenekleri ve frekans etkisi
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'TEK UÇ MU, İKİ UÇ MU? — FREKANSA GÖRE KARAR', accent2);
  // iki panel: LF ve HF
  const panels = [
    { t: 'LF: tek uçtan topraklama', c: C.cyan, d: 'Ses ve DC bölgesinde şasi potansiyel farkı ekran üzerinden döngü akımı yaratmasın diye ekran bir uçtan bağlanır.', y: R.y + 56 },
    { t: 'HF: iki uçtan + 360°', c: accent2, d: 'MHz bölgesinde ekranın her yerde şasiye referanslı kalması gerekir; iki uçtan ve ara noktalardan bağlanır.', y: R.y + 190 },
    { t: 'Hibrit: LF tek uç + HF kapasitör', c: accent, d: 'Uzaktaki uca parallel kondansatör eklenir: DC/50 Hz’de açık devre, yüksek frekansta kısa devre.', y: R.y + 324 },
  ];
  panels.forEach((p, i) => {
    const a = H.ep(u, 0.08 + i * 0.08, 0.22 + i * 0.08);
    H.card(ctx, R.x + 24, p.y, R.w - 48, 122, { fill: withAlpha(p.c, 0.05), stroke: withAlpha(p.c, 0.24), r: 14, alpha: a });
    D.text(ctx, p.t, R.x + 42, p.y + 30, { size: 15.5, family: 'display', weight: 600, color: p.c, alpha: a });
    D.paragraph(ctx, p.d, R.x + 42, p.y + 54, R.w - 84, { size: 11.8, weight: 500, color: withAlpha(C.soft, 0.92 * a), lh: 1.45, maxLines: 2 });
    // mini devre
    const sy = p.y + 102;
    D.line(ctx, R.x + 42, sy, R.x + 210, sy, { color: withAlpha(p.c, 0.7 * a), lw: 2.6 });
    D.roundRect(ctx, R.x + 104, sy - 8, 44, 16, 3); ctx.fillStyle = withAlpha(p.c, 0.3 * a); ctx.fill();
    D.line(ctx, R.x + 210, sy, R.x + 360, sy, { color: withAlpha(p.c, 0.5 * a), lw: 2.2, dash: [5, 4] });
    if (i === 0) { D.line(ctx, R.x + 42, sy, R.x + 42, sy + 10, { color: withAlpha(p.c, a), lw: 2 }); D.text(ctx, 'toprak', R.x + 42, sy - 14, { size: 9.5, family: 'mono', color: withAlpha(p.c, 0.85 * a), align: 'center' }); }
    if (i === 1) { D.line(ctx, R.x + 42, sy, R.x + 42, sy + 10, { color: withAlpha(p.c, a), lw: 2 }); D.line(ctx, R.x + 360, sy, R.x + 360, sy + 10, { color: withAlpha(p.c, a), lw: 2 }); D.text(ctx, 'toprak', R.x + 42, sy - 14, { size: 9.5, family: 'mono', color: withAlpha(p.c, 0.85 * a), align: 'center' }); D.text(ctx, 'toprak', R.x + 360, sy - 14, { size: 9.5, family: 'mono', color: withAlpha(p.c, 0.85 * a), align: 'center' }); }
    if (i === 2) { D.line(ctx, R.x + 42, sy, R.x + 42, sy + 10, { color: withAlpha(p.c, a), lw: 2 }); D.line(ctx, R.x + 330, sy, R.x + 330, sy + 14, { color: withAlpha(p.c, a), lw: 2 }); H.capacitor(ctx, R.x + 330, sy + 18, 'Y', p.c, { horizontal: false, plate: 22, gap: 4, alpha: a }); D.text(ctx, 'toprak', R.x + 42, sy - 14, { size: 9.5, family: 'mono', color: withAlpha(p.c, 0.85 * a), align: 'center' }); D.text(ctx, 'toprak', R.x + 330, sy + 48, { size: 9.5, family: 'mono', color: withAlpha(p.c, 0.85 * a), align: 'center' }); }
    H.flow(ctx, (s) => [lerp(R.x + 42, R.x + 360, s), sy], t + i * 0.25, { count: 4, speed: 0.28, size: 3, color: p.c, alpha: 0.75 * a, fadeEnds: false });
  });
  // Alt not
  H.card(ctx, R.x + 24, R.y + 462, R.w - 48, 104, { fill: withAlpha(C.amber, 0.06), stroke: withAlpha(C.amber, 0.22), r: 13 });
  H.kicker(ctx, R.x + 44, R.y + 488, 'ALTIN KURAL', C.yellow, { size: 10.5 });
  D.paragraph(ctx, 'Ekran sinyal dönüşü değildir! Dönüş akımı her zaman kendi iletkeninden veya toprak düzleminden geçer; ekran yalnızca elektrik alan bariyeri ve ortak mod akımın şasiye döndüğü yoldur.', R.x + 44, R.y + 512, R.w - 88, { size: 12, weight: 500, color: C.soft, lh: 1.46, maxLines: 3 });
}

// ---------------------------------------------------------------------------
// Sahne 3 — Döngü Alanı ve Yerleşim
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Döngü Alanı ve Yerleşim', 'Kablajda altın kural: akımın döndüğü yolu bil ve halkayı küçült. Gürültülü ve duyarlı kabloları ayır, zorunlu kesişmeleri 90° yap, kabloyu şasi yüzeyine yakın ve yarıklardan uzak yürüt.');

  // SOL: şasi üzerinde kablaj top-view
  const L = { x: 70, y: 190, w: 880, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'ŞASİ ÜZERİNDE KABLO YERLEŞİMİ — KUŞ BAKIŞI', accent);
  // şasi plakası
  D.roundRect(ctx, L.x + 30, L.y + 56, L.w - 60, 370, 16); ctx.fillStyle = 'rgba(110,125,155,0.12)'; ctx.fill(); ctx.strokeStyle = withAlpha(accent2, 0.3); ctx.lineWidth = 1.8; ctx.stroke();
  // üzerinde bir yarık (kaçınılacak)
  D.roundRect(ctx, L.x + 480, L.y + 70, 16, 130, 6); ctx.fillStyle = 'rgba(4,8,16,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha(C.red, 0.6); ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
  D.text(ctx, 'şasi yarığı — kabloyu üzerinden geçirme', L.x + 494, L.y + 86, { size: 10, family: 'mono', color: withAlpha(C.red, 0.85), align: 'center' });
  // gürültülü güç kablosu (üstte, kalın)
  const pPath = (s) => [L.x + 50 + s * (L.w - 100), L.y + 118];
  D.line(ctx, L.x + 50, L.y + 118, L.x + L.w - 50, L.y + 118, { color: withAlpha(accent, 0.7), lw: 5 });
  H.flow(ctx, pPath, t, { count: 8, speed: 0.28, size: 4.2, color: accent, fadeEnds: false });
  D.tag(ctx, L.x + 120, L.y + 118, 'GÜÇ / MOTOR (gürültülü)', accent, { size: 10.5 });
  // güç kablosundan yayılan alan (mesafeyle azalır)
  for (let k = 0; k < 3; k++) {
    const ph = mod(t * 0.5 + k / 3, 1);
    ctx.save(); ctx.globalAlpha = (1 - ph) * 0.4; ctx.strokeStyle = accent; ctx.lineWidth = 1.8; ctx.setLineDash([4, 6]);
    ctx.beginPath(); ctx.arc(L.x + 200, L.y + 118, 20 + k * 26, 0.2, Math.PI - 0.2); ctx.stroke(); ctx.restore();
  }
  // duyarlı sinyal kablosu (altta, mesafeli), dik kesişen sensör hattı
  const sY = L.y + 330;
  D.line(ctx, L.x + 50, sY, L.x + L.w - 50, sY, { color: withAlpha(C.cyan, 0.75), lw: 3.4 });
  H.flow(ctx, (s) => [lerp(L.x + 50, L.x + L.w - 50, s), sY], t, { count: 6, speed: 0.24, size: 3.6, color: C.cyan, fadeEnds: false });
  D.tag(ctx, L.x + 124, sY, 'SENSÖR / SİNYAL (duyarlı)', C.cyan, { size: 10.5 });
  // dik kesişen hat
  const cX = L.x + 300;
  D.line(ctx, cX, L.y + 108, cX, L.y + 410, { color: withAlpha(C.green, 0.7), lw: 3.2 });
  H.flow(ctx, (s) => [cX, lerp(L.y + 144, L.y + 410, s)], t, { count: 5, speed: 0.3, size: 3.4, color: C.green, fadeEnds: false });
  D.circle(ctx, cX, L.y + 118, 16, { stroke: withAlpha(C.green, 0.85), lw: 2.4, fill: withAlpha(C.green, 0.12) });
  D.text(ctx, '90°', cX, L.y + 122, { size: 10.5, family: 'mono', weight: 700, color: C.green, align: 'center' });
  // mesafe ölçüsü
  const dX = L.x + 640;
  D.line(ctx, dX, L.y + 118, dX, sY, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  D.line(ctx, dX - 6, L.y + 118, dX + 6, L.y + 118, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  D.line(ctx, dX - 6, sY, dX + 6, sY, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  D.tag(ctx, dX + 10, (L.y + 118 + sY) / 2, 'mesafe ↑ = kuplaj ↓', { color: '#f5f8fd', bg: 'rgba(8,13,24,0.92)', border: 'rgba(255,255,255,0.16)', size: 10.5 });
  // Alt: iki katman karşılaştırması
  const rules = [
    { t: '01 · Dönüşü yanında götür', d: 'Sinyal ve dönüşü aynı demette, yan yana; geniş halka bırakma.', c: C.green },
    { t: '02 · Ayır ve dik kesiştir', d: 'Güç/motor kabloları ayrı demet; kesişim 90°, paralel koşu yok.', c: accent2 },
    { t: '03 · Şasiye yakın yürüt', d: 'Kabloyu havada asılı bırakma; iletken yüzeye yakın ve yarıklardan uzak tut.', c: C.cyan },
  ];
  rules.forEach((r, i) => {
    const y = L.y + 446 + i * 44;
    const a = H.ep(u, 0.2 + i * 0.06, 0.34 + i * 0.06);
    D.text(ctx, r.t, L.x + 34, y + 14, { size: 12.4, family: 'mono', weight: 700, color: r.c, alpha: a });
    D.text(ctx, r.d, L.x + 232, y + 14, { size: 11.8, family: 'body', weight: 500, color: withAlpha(C.soft, 0.92 * a), maxWidth: L.w - 260, alpha: a });
  });

  // SAĞ: mesafe – kuplaj grafiği
  const R = { x: 980, y: 190, w: 550, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 22, R.y + 32, 'MESAFENİN ETKİSİ — 1/r AZALIM', accent2);
  const gx = R.x + 54, gy = R.y + 70, gw = R.w - 92, gh = 210;
  const px = (d) => gx + (Math.log10(d / 10) / Math.log10(1000 / 10)) * gw;
  const py = (v) => gy + gh - (clamp(v, 0, 40) / 40) * gh;
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
  [10, 30, 100, 300, 1000].forEach((d) => { ctx.beginPath(); ctx.moveTo(px(d), gy); ctx.lineTo(px(d), gy + gh); ctx.stroke(); });
  [0, 10, 20, 30, 40].forEach((v) => { ctx.beginPath(); ctx.moveTo(gx, py(v)); ctx.lineTo(gx + gw, py(v)); ctx.stroke(); });
  ctx.restore();
  D.line(ctx, gx, gy - 6, gx, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  D.line(ctx, gx, gy + gh, gx + gw + 8, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  [[10, '10 mm'], [100, '100 mm'], [1000, '1 m']].forEach(([d, l], i) => D.text(ctx, l, px(d), gy + gh + 20, { size: 10.5, family: 'mono', color: C.dim, align: i === 0 ? 'left' : i === 2 ? 'right' : 'center' }));
  [0, 20, 40].forEach((v) => D.text(ctx, `${v}`, gx - 10, py(v), { size: 10.5, family: 'mono', color: C.dim, align: 'right', baseline: 'middle' }));
  D.text(ctx, 'bağıl kuplaj (dB)', gx - 8, gy - 14, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });
  // eğri: -20log10(d/10)
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 80; i++) { const d = 10 * Math.pow(100, i / 80); const v = 40 - 20 * Math.log10(d / 10); const xx = px(d), yy = py(v); if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = accent2; ctx.lineWidth = 3; ctx.shadowColor = accent2; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
  // imleç (mesafe değişir)
  const md = 10 * Math.pow(100, 0.5 + 0.45 * Math.sin(t * 0.6));
  const mv = 40 - 20 * Math.log10(md / 10);
  D.line(ctx, px(md), gy, px(md), gy + gh, { color: 'rgba(255,255,255,0.2)', lw: 1.2, dash: [4, 5] });
  D.glowDot(ctx, px(md), py(mv), 6, '#fff', 14, 1);
  H.chip(ctx, R.x + 30, R.y + 310, `d = ${Math.round(md)} mm → −${Math.round(40 - mv)} dB`, accent2, { size: 11 });
  // manyetik alan 1/r notu + döngü alanı
  H.card(ctx, R.x + 22, R.y + 352, R.w - 44, 100, { fill: withAlpha(C.green, 0.05), stroke: withAlpha(C.green, 0.22), r: 13 });
  D.text(ctx, 'Halka alanı A = d · L', R.x + 40, R.y + 382, { size: 14.5, family: 'display', weight: 600, color: C.green });
  D.paragraph(ctx, 'Ayrım 100 mm’den 10 mm’ye inince A 10 kat küçülür, endüklenen gürültü 20 dB azalır. Aynı gerekçeyle sinyal-dönüş ayrımı da dar tutulur.', R.x + 40, R.y + 404, R.w - 80, { size: 11.4, weight: 500, color: C.soft, lh: 1.44, maxLines: 2 });
  // döngü alanı lab bağlantısı
  H.strip(ctx, R.x + 22, R.y + 468, R.w - 44, 'Deneyin: “Döngü Alanı & Kablo Yerleşimi” labı', C.cyan, { size: 11.5, h: 40 });
  D.paragraph(ctx, 'Farklı kablo türleri (motor, güç, sensör, RF) ayrı demetlerde ve farklı güzergâhlarda taşınır. Konektörlerde gürültülü ve duyarlı pimler yan yana getirilmez.', R.x + 22, R.y + 534, R.w - 44, { size: 11.2, weight: 500, color: C.dim, lh: 1.46, maxLines: 2 });
}

// ---------------------------------------------------------------------------
// Sahne 4 — Konektörler ve Ayırma
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Konektörler ve Ayırma', 'Konektör kabloların gövdeye girdiği sınırdır. Metal arka kabuk 360° bağlanır, pimlerin arasına toprak yerleştirilir, gürültülü ve duyarlı gruplar ayrı tutulur; ESD koruması tam bu sınırda durur.');

  // SOL: pim yerleşimi
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'PİM YERLEŞİMİ — İYİ vs KÖTÜ', accent);
  // İYİ konnektör
  const goodPins = [
    { l: 'GND', c: C.green }, { l: 'HS+', c: accent2 }, { l: 'HS−', c: accent2 }, { l: 'GND', c: C.green },
    { l: 'GND', c: C.green }, { l: 'SES', c: C.cyan }, { l: 'PWR', c: accent }, { l: 'GND', c: C.green },
  ];
  H.card(ctx, L.x + 24, L.y + 56, L.w - 48, 148, { fill: withAlpha(C.green, 0.05), stroke: withAlpha(C.green, 0.25), r: 14 });
  D.text(ctx, 'İYİ — toprak pimleri kalkan görevi görür', L.x + 44, L.y + 86, { size: 14.5, family: 'display', weight: 600, color: C.green });
  goodPins.forEach((p, i) => {
    const x = L.x + 50 + i * 84, y = L.y + 122;
    D.roundRect(ctx, x, y, 66, 46, 9); ctx.fillStyle = withAlpha(p.c, 0.16); ctx.fill(); ctx.strokeStyle = withAlpha(p.c, 0.6); ctx.lineWidth = 1.8; ctx.stroke();
    D.text(ctx, p.l, x + 33, y + 29, { size: 11.5, family: 'mono', weight: 700, color: p.c, align: 'center' });
    if (i < goodPins.length - 1) D.line(ctx, x + 66, y + 23, x + 84, y + 23, { color: 'rgba(255,255,255,0.18)', lw: 1.4 });
  });
  // dönüş yolu vurgusu
  H.flow(ctx, (s) => { const pts = [[L.x + 83, L.y + 174], [L.x + 83, L.y + 190], [L.x + 251, L.y + 190], [L.x + 251, L.y + 174]]; return pts[Math.min(3, Math.floor(s * 4))]; }, t, { count: 2, speed: 0.3, size: 2.8, color: C.green });
  D.text(ctx, 'HS çiftinin etrafında toprak dönüşü', L.x + 167, L.y + 114, { size: 9.8, family: 'mono', color: withAlpha(C.green, 0.8), align: 'center' });

  // KÖTÜ konnektör
  const badPins = ['HS+', 'HS−', 'PWR', 'SES', 'PWR', 'HS+', 'GND', 'GND'];
  H.card(ctx, L.x + 24, L.y + 218, L.w - 48, 148, { fill: withAlpha(C.red, 0.05), stroke: withAlpha(C.red, 0.25), r: 14 });
  D.text(ctx, 'KÖTÜ — gürültülü pimler duyarlı çiftin yanında', L.x + 44, L.y + 248, { size: 14.5, family: 'display', weight: 600, color: C.red });
  badPins.forEach((p, i) => {
    const x = L.x + 50 + i * 84, y = L.y + 284;
    const isG = p === 'GND', isN = p === 'PWR';
    const col = isG ? C.green : isN ? accent : C.cyan;
    D.roundRect(ctx, x, y, 66, 46, 9); ctx.fillStyle = withAlpha(col, 0.13); ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.5); ctx.lineWidth = 1.8; ctx.stroke();
    D.text(ctx, p, x + 33, y + 29, { size: 11.5, family: 'mono', weight: 700, color: col, align: 'center' });
  });
  for (let k = 0; k < 3; k++) { const ph = mod(t * 0.7 + k / 3, 1); ctx.save(); ctx.globalAlpha = (1 - ph) * 0.7; ctx.strokeStyle = C.red; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(L.x + 230, L.y + 330, 8 + ph * 24, 0, TAU); ctx.stroke(); ctx.restore(); }
  D.text(ctx, 'PWR → HS kuplajı', L.x + 230, L.y + 360, { size: 10, family: 'mono', weight: 600, color: C.red, align: 'center' });

  // Arka kabuk 360°
  H.card(ctx, L.x + 24, L.y + 384, L.w - 48, 180, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  H.kicker(ctx, L.x + 44, L.y + 412, 'METAL ARKA KABUK — 360° ŞASİ BAĞLANTISI', accent2, { size: 10.5 });
  // konnektör kesiti
  const cxm = L.x + 140, cym = L.y + 500;
  D.roundRect(ctx, cxm - 80, cym - 40, 110, 80, 10); ctx.fillStyle = 'rgba(120,134,164,0.35)'; ctx.fill(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 2.2; ctx.stroke();
  for (let k = 0; k < 4; k++) D.circle(ctx, cxm - 54 + k * 20, cym, 5, { fill: withAlpha(C.cyan, 0.6) });
  D.roundRect(ctx, cxm + 34, cym - 46, 26, 92, 6); ctx.fillStyle = withAlpha(C.green, 0.45); ctx.fill(); ctx.strokeStyle = C.green; ctx.lineWidth = 2; ctx.stroke();
  D.roundRect(ctx, cxm + 60, cym - 62, 96, 124, 8); ctx.fillStyle = 'rgba(110,122,150,0.28)'; ctx.fill(); ctx.strokeStyle = withAlpha(accent, 0.5); ctx.lineWidth = 2; ctx.stroke();
  D.text(ctx, 'şasi', cxm + 108, cym + 5, { size: 12, family: 'mono', weight: 600, color: C.soft, align: 'center' });
  D.text(ctx, 'konnektör', cxm - 25, cym + 60, { size: 10.5, family: 'mono', color: C.cyan, align: 'center' });
  D.text(ctx, '360° kelepçe', cxm + 47, cym + 68, { size: 10.5, family: 'mono', color: C.green, align: 'center' });
  H.flow(ctx, (s) => [lerp(cxm - 70, cxm + 110, s), cym - 30], t, { count: 4, speed: 0.3, size: 3.2, color: C.green, fadeEnds: false });
  H.flow(ctx, (s) => [lerp(cxm - 70, cxm + 110, s), cym + 30], t + 0.3, { count: 4, speed: 0.3, size: 3.2, color: C.green, fadeEnds: false });
  D.paragraph(ctx, 'Metal arka kabuk, ekranı ve şasiyi tek parça haline getirir. Plastik konnektörlerde ekran sürekliliği ayrıca tasarlanmalı; ESD diyotları konnektörün hemen arkasına, kısa toprak dönüşüyle konmalıdır.', L.x + 356, L.y + 438, L.w - 380, { size: 11.8, weight: 500, color: C.soft, lh: 1.48, maxLines: 4 });

  // SAĞ: kablo grupları ve demet ayrımı
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'DEMET AYRIMI — GÜRÜLTÜLÜ / DUYARLI', accent2);
  // demet kesiti (büyük daire içinde 4 grup)
  const cx = R.x + 190, cy = R.y + 230, rad = 150;
  D.circle(ctx, cx, cy, rad, { fill: 'rgba(9,14,26,0.7)', stroke: 'rgba(255,255,255,0.14)', lw: 2 });
  const groups = [
    { x: -66, y: -62, l: 'MOTOR', c: accent, r: 46 },
    { x: 68, y: -58, l: 'GÜÇ', c: accent2, r: 42 },
    { x: -58, y: 66, l: 'SİNYAL', c: C.cyan, r: 40 },
    { x: 72, y: 66, l: 'RF', c: C.violet, r: 34 },
  ];
  groups.forEach((g, i) => {
    const gx = cx + g.x, gy = cy + g.y;
    D.circle(ctx, gx, gy, g.r, { fill: withAlpha(g.c, 0.1), stroke: withAlpha(g.c, 0.55), lw: 2 });
    D.text(ctx, g.l, gx, gy + 4, { size: 11.5, family: 'mono', weight: 700, color: g.c, align: 'center' });
    // grup içindeki küçük iletkenler (hareketli)
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * TAU + t * (i % 2 ? 0.3 : -0.25);
      D.circle(ctx, gx + Math.cos(a) * g.r * 0.62, gy + Math.sin(a) * g.r * 0.62, 2.6, { fill: withAlpha(g.c, 0.7) });
    }
  });
  D.text(ctx, 'kablo demeti kesiti — ayrı gruplar, ayrı güzergâh', cx, cy + rad + 24, { size: 10.8, family: 'mono', color: C.dim, align: 'center' });
  // sağ taraf: kurallar listesi
  D.text(ctx, 'Konektör ve demet kuralları', R.x + 372, R.y + 76, { size: 14.5, family: 'display', weight: 600, color: '#f5f8fd' });
  const rules = [
    ['Metal arka kabuk', '360° şasiye bağlanır'],
    ['Pim düzeni', 'HS çiftleri toprak pimleriyle çevrilir'],
    ['Gruplama', 'Motor, güç, sinyal, RF ayrı demet'],
    ['Kesişim', 'Zorunlu geçişler 90° çapraz'],
    ['ESD koruması', 'TVS konektörün hemen arkasında'],
    ['Filtre', 'Filtreli konnektör veya panel filtresi'],
  ];
  rules.forEach(([a1, b1], i) => {
    const y = R.y + 108 + i * 42;
    const a = H.ep(u, 0.12 + i * 0.05, 0.26 + i * 0.05);
    D.polygon(ctx, [[R.x + 372, y - 4], [R.x + 380, y], [R.x + 372, y + 4]], { fill: withAlpha(C.green, 0.85 * a) });
    D.text(ctx, a1, R.x + 390, y + 4, { size: 12.2, family: 'body', weight: 700, color: withAlpha('#f3f7fc', a), alpha: a });
    D.text(ctx, b1, R.x + 390, y + 21, { size: 10.4, family: 'mono', color: withAlpha(C.dim, a), alpha: a });
  });
  // Alt kutu: ESD koruması
  H.card(ctx, R.x + 24, R.y + 428, R.w - 48, 136, { fill: withAlpha(C.amber, 0.06), stroke: withAlpha(C.amber, 0.24), r: 13 });
  H.kicker(ctx, R.x + 44, R.y + 454, 'ESD KORUMASI SINIRDA DURUR', C.yellow, { size: 10.5 });
  D.paragraph(ctx, 'Konektör, dış dünyadan gelen ESD ve surge darbelerinin cihaza girdiği ilk noktadır. TVS diyodu ve seri eleman konektöre mümkün olduğunca yakın; toprak dönüşü kısa ve geniş olmalıdır. Uzun ince bir toprak izi, koruma elemanının kazancını büyük ölçüde siler.', R.x + 44, R.y + 478, R.w - 88, { size: 12, weight: 500, color: C.soft, lh: 1.48, maxLines: 4 });
}

export function renderCh06(E) {
  E.backdrop();
  [scene1, scene2, scene3, scene4][Math.min(3, E.sc)](E);
}
