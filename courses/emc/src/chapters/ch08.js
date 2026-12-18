// Bölüm 08 — Bağışıklık (Immunity) (4 sahne)
import * as D from '../engine/draw.js';
import * as H from './helpers.js';

const { clamp, lerp, withAlpha, mod, TAU, C } = H;

// ---------------------------------------------------------------------------
// Sahne 1 — Bağışıklık ve EMC Direktifi
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Bağışıklık ve EMC Direktifi', 'EMC iki yönlü bir sözleşmedir: cihaz hem az gürültü yaymalı (emisyon) hem de gürültüye dayanmalıdır (bağışıklık). IEC 61000-4 serisi bağışıklık testlerini ve performans kriterlerini tanımlar.');

  // SOL: denge görseli
  const L = { x: 70, y: 190, w: 560, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'EMC DENGESİ — EMİSYON + BAĞIŞIKLIK', accent);
  const cx = L.x + 280, cy = L.y + 180;
  // terazi kolu (hafif salınım)
  const tilt = Math.sin(t * 0.9) * 0.07;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(tilt);
  D.line(ctx, -170, 0, 170, 0, { color: withAlpha(accent2, 0.85), lw: 4 });
  D.circle(ctx, 0, 0, 10, { fill: withAlpha(accent2, 0.8) });
  // sol kefe: emisyon
  D.line(ctx, -170, 0, -170, 54, { color: 'rgba(255,255,255,0.4)', lw: 2 });
  D.line(ctx, -170, 0, -128, 54, { color: 'rgba(255,255,255,0.25)', lw: 1.6 });
  D.line(ctx, -170, 0, -212, 54, { color: 'rgba(255,255,255,0.25)', lw: 1.6 });
  D.polygon(ctx, [[-220, 54], [-120, 54], [-144, 84], [-196, 84]], { fill: withAlpha(accent, 0.32), stroke: accent, lw: 2 });
  // sağ kefe: bağışıklık
  D.line(ctx, 170, 0, 170, 54, { color: 'rgba(255,255,255,0.4)', lw: 2 });
  D.line(ctx, 170, 0, 128, 54, { color: 'rgba(255,255,255,0.25)', lw: 1.6 });
  D.line(ctx, 170, 0, 212, 54, { color: 'rgba(255,255,255,0.25)', lw: 1.6 });
  D.polygon(ctx, [[120, 54], [220, 54], [196, 84], [144, 84]], { fill: withAlpha(C.green, 0.28), stroke: C.green, lw: 2 });
  ctx.restore();
  // direk
  D.line(ctx, cx, cy, cx, cy + 150, { color: withAlpha(accent2, 0.75), lw: 4 });
  D.line(ctx, cx - 60, cy + 150, cx + 60, cy + 150, { color: withAlpha(accent2, 0.75), lw: 4 });
  D.text(ctx, 'EMİSYON', cx - 170, cy + 118, { size: 13, family: 'mono', weight: 700, color: accent, align: 'center' });
  D.text(ctx, 'Bağışıklık', cx + 170, cy + 118, { size: 13, family: 'mono', weight: 700, color: C.green, align: 'center' });
  D.text(ctx, '2014/30/EU', cx, L.y + 80, { size: 13, family: 'mono', weight: 700, color: accent2, align: 'center' });
  // performans kriterleri
  D.text(ctx, 'PERFORMANS KRİTERLERİ', L.x + 24, L.y + 384, { size: 11, family: 'mono', weight: 700, color: accent2, ls: 1.2 });
  const crit = [
    ['A', 'Normal çalışma sürer; bozulma yok.', C.green],
    ['B', 'Test sırasında geçici bozulma; test sonrası kendiliğinden düzelir.', accent2],
    ['C', 'Müdahale ile düzelir; kalıcı hasar yok.', accent],
  ];
  crit.forEach(([k, d, c], i) => {
    const y = L.y + 406 + i * 54;
    D.circle(ctx, L.x + 42, y + 14, 16, { fill: withAlpha(c, 0.16), stroke: withAlpha(c, 0.7), lw: 1.8 });
    D.text(ctx, k, L.x + 42, y + 20, { size: 14, family: 'mono', weight: 700, color: c, align: 'center' });
    D.paragraph(ctx, d, L.x + 72, y + 8, L.w - 100, { size: 11.8, weight: 500, color: C.soft, lh: 1.42, maxLines: 2 });
  });

  // SAĞ: IEC 61000-4 test ailesi
  const R = { x: 660, y: 190, w: 870, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'IEC 61000-4 AİLESİ — BAŞLICA BAĞIŞIKLIK TESTLERİ', accent2);
  const tests = [
    { code: '61000-4-2', t: 'ESD', d: 'Temas ±2/4/6/8 kV · hava 15 kV’a kadar · 150 pF / 330 Ω', c: accent, kind: 'spark' },
    { code: '61000-4-3', t: 'Işınan RF alan', d: '80 MHz – 1 GHz (6 GHz’e kadar) · tipik 10 V/m', c: accent2, kind: 'field' },
    { code: '61000-4-4', t: 'EFT / burst', d: '5/50 ns darbe treni · 2,5–100 kHz · ±0,5–4 kV', c: C.cyan, kind: 'burst' },
    { code: '61000-4-5', t: 'Surge', d: '1,2/50 µs gerilim · 8/20 µs akım · ±0,5–4 kV', c: C.orange, kind: 'surge' },
    { code: '61000-4-6', t: 'İletilen RF', d: '150 kHz – 80 MHz · tipik 3–10 V (CDN / clamp)', c: C.violet, kind: 'rf' },
  ];
  tests.forEach((ts, i) => {
    const y = R.y + 56 + i * 96;
    const a = H.ep(u, 0.06 + i * 0.07, 0.2 + i * 0.07);
    H.card(ctx, R.x + 24, y, R.w - 48, 84, { fill: withAlpha(ts.c, 0.05), stroke: withAlpha(ts.c, 0.24), r: 13, alpha: a });
    D.text(ctx, ts.code, R.x + 42, y + 26, { size: 11, family: 'mono', weight: 700, color: ts.c, alpha: a });
    D.text(ctx, ts.t, R.x + 42, y + 52, { size: 16, family: 'display', weight: 600, color: '#f5f8fd', alpha: a });
    D.text(ctx, ts.d, R.x + 42, y + 72, { size: 10.8, family: 'mono', color: withAlpha(C.soft, 0.9 * a), alpha: a, maxWidth: R.w - 270 });
    // mini animasyon (sağ)
    const mx = R.x + R.w - 150, my = y + 42;
    ctx.save(); ctx.globalAlpha = a;
    if (ts.kind === 'spark') {
      H.spark(ctx, mx, my, 16, t, accent, 0.9);
    } else if (ts.kind === 'field') {
      H.emitter(ctx, mx + 24, my, 5, accent2, t, { reach: 48, rings: 3 });
    } else if (ts.kind === 'burst') {
      for (let k = 0; k < 7; k++) {
        const ph = mod(t * 1.4 + k * 0.14, 1);
        D.line(ctx, mx - 58 + k * 17, my + 16, mx - 58 + k * 17, my - 16, { color: withAlpha(C.cyan, 0.85 * (1 - ph * 0.5)), lw: 2.6 });
      }
    } else if (ts.kind === 'surge') {
      D.plot(ctx, (s) => {
        const ph = mod(s * 1.2 - t * 0.22, 1.4);
        return ph < 0.06 ? ph / 0.06 : ph < 0.3 ? Math.exp(-(ph - 0.06) * 7) : 0;
      }, { x: mx - 64, y: my + 8, w: 128, amp: -27, color: C.orange, lw: 2.4, samples: 100 });
    } else {
      D.plot(ctx, (s) => Math.sin(s * TAU * 6 - t * 5) * Math.sin(Math.PI * s), { x: mx - 64, y: my, w: 128, amp: -18, color: C.violet, lw: 2.2, samples: 100 });
    }
    ctx.restore();
  });
  D.text(ctx, 'Diğer başlıklar: 61000-4-8 manyetik alan, -4-9 darbe manyetik alan, -4-11 gerilim çöküntüleri; sektörel standartlar (CISPR 35, ISO 11452, DO-160) bunları temel alır.', R.x + 24, R.y + 556, { size: 10.6, family: 'mono', color: C.dim, maxWidth: R.w - 48 });

  H.strip(ctx, 70, 790, 1460, 'Bağışıklık yazılım, mekanik ve elektroniğin ortak sorumluluğudur: koruma zinciri + sağlam yazılım davranışı birlikte gerekir.', accent2, { size: 12.5, h: 40, alpha: H.ep(u, 0.5, 0.64) });
}

// ---------------------------------------------------------------------------
// Sahne 2 — ESD: 15 kV, 150 pF, 30 A (fotoğraflı)
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('ESD: 15 kV, 150 pF, 30 A', 'İnsan vücudu küçük bir kapasitördür: IEC 61000-4-2 modeli 150 pF ve 330 Ω’dur. 8 kV’luk temas deşarjı 4,8 mJ enerji ve 30 A’ya yakın tepe akımı üretir; yükselme süresi 1 ns’den kısadır.');

  // SOL: ESD modeli + dalga
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'IEC 61000-4-2 HBM MODELİ — 8 kV TEMAS', accent);
  // devre şeması
  const sy = L.y + 112;
  D.line(ctx, L.x + 50, sy, L.x + 180, sy, { color: 'rgba(255,255,255,0.45)', lw: 2.4 });
  H.capacitor(ctx, L.x + 210, sy, '150 pF', accent2, { horizontal: true, plate: 40, gap: 7 });
  D.line(ctx, L.x + 222, sy, L.x + 290, sy, { color: 'rgba(255,255,255,0.45)', lw: 2.4 });
  H.resistor(ctx, L.x + 290, sy, 80, '330 Ω', accent, { horizontal: true, w: 24 });
  D.line(ctx, L.x + 370, sy, L.x + 470, sy, { color: 'rgba(255,255,255,0.45)', lw: 2.4 });
  // deşarj ucu
  D.polygon(ctx, [[L.x + 470, sy - 10], [L.x + 510, sy], [L.x + 470, sy + 10]], { fill: accent2 });
  D.text(ctx, 'deşarj ucu', L.x + 492, sy - 24, { size: 11, family: 'mono', weight: 600, color: accent2, align: 'center' });
  D.text(ctx, 'V0 = 8 kV', L.x + 50, sy - 18, { size: 11.5, family: 'mono', weight: 600, color: C.soft });
  // gerilim etiketi
  D.text(ctx, 'C', L.x + 210, sy - 42, { size: 11, family: 'mono', color: accent2, align: 'center' });
  // kıvılcım
  for (let k = 0; k < 3; k++) {
    const ph = mod(t * 0.8 + k / 3, 1);
    ctx.save(); ctx.globalAlpha = (1 - ph) * 0.7; ctx.strokeStyle = accent; ctx.lineWidth = 2; ctx.shadowColor = accent; ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.arc(L.x + 510, sy, 8 + ph * 40, -0.9, 0.9); ctx.stroke(); ctx.restore();
  }
  H.spark(ctx, L.x + 520, sy, 22, t, accent, 0.9);

  // Akım dalga biçimi
  D.text(ctx, 'DEŞARJ AKIMI — 1 ns’den kısa cephe, ≈30 A tepe', L.x + 24, L.y + 186, { size: 11.5, family: 'mono', weight: 700, color: accent2 });
  const gx = L.x + 60, gy = L.y + 212, gw = L.w - 100, gh = 150;
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.2)', lw: 1.4 });
  for (let i = 1; i < 8; i++) D.line(ctx, gx + (gw * i) / 8, gy, gx + (gw * i) / 8, gy + gh, { color: 'rgba(255,255,255,0.04)', lw: 1 });
  D.plot(ctx, (s) => {
    const tt = s * 120; // ns
    const rise = 1 - Math.exp(-tt / 0.18);
    return rise * (0.35 * Math.exp(-tt / 1.2) + 0.65 * Math.exp(-tt / 30)) * 0.95;
  }, { x: gx, y: gy + gh - 10, w: gw, amp: -gh * 0.86, color: accent, lw: 2.8, samples: 160, glow: 10 });
  // tepe işaretçisi
  D.line(ctx, gx + gw * (1.6 / 120), gy, gx + gw * (1.6 / 120), gy + gh, { color: withAlpha(accent2, 0.5), lw: 1.2, dash: [4, 4] });
  D.text(ctx, '≈30 A', gx + gw * (1.6 / 120) + 8, gy + 18, { size: 12, family: 'mono', weight: 700, color: accent });
  D.text(ctx, '0', gx, gy + gh + 18, { size: 10.5, family: 'mono', color: C.dim });
  D.text(ctx, '30 ns', gx + gw * (30 / 120), gy + gh + 18, { size: 10.5, family: 'mono', color: C.dim, align: 'center' });
  D.text(ctx, '60 ns', gx + gw * (60 / 120), gy + gh + 18, { size: 10.5, family: 'mono', color: C.dim, align: 'center' });
  D.text(ctx, 'zaman (ns)', gx + gw, gy + gh + 18, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });

  // Sayısal gerçekler
  const facts = [
    ['4,8 mJ', 'enerji: ½·C·V² (8 kV, 150 pF)', accent],
    ['30 A', '8 kV temas tepe akımı', accent2],
    ['1 ns', 'yükselme süresi (0,7–1 ns)', C.cyan],
    ['15 kV', 'hava deşarjı üst seviyesi', C.green],
  ];
  facts.forEach(([v, l, c], i) => {
    const x = L.x + 24 + (i % 2) * 356, y = L.y + 406 + Math.floor(i / 2) * 78;
    const a = H.ep(u, 0.15 + i * 0.06, 0.3 + i * 0.06);
    H.card(ctx, x, y, 336, 66, { fill: withAlpha(c, 0.06), stroke: withAlpha(c, 0.24), r: 12, alpha: a });
    D.text(ctx, v, x + 18, y + 34, { size: 23, family: 'display', weight: 600, color: c, alpha: a });
    D.text(ctx, l, x + 18, y + 53, { size: 10.2, family: 'mono', color: withAlpha(C.dim, a), alpha: a });
  });

  // SAĞ: fotoğraf + seviyeler + koruma zinciri
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'ESD TESTİ VE KORUMA ZİNCİRİ', accent2);
  H.photo(ctx, 'img/history/esd-simulator.webp', R.x + 24, R.y + 54, 320, 190, { t, badge: 'ESD TESTİ', caption: 'ESD tabancası ve test edilen cihaz', credit: 'Eeroalk, CC BY-SA 3.0', alignY: 0.45 });
  // seviyeler
  D.text(ctx, 'IEC 61000-4-2 seviyeleri', R.x + 366, R.y + 80, { size: 13.5, family: 'body', weight: 700, color: '#f3f7fc' });
  const lv = [['1', '2 kV', '2 kV'], ['2', '4 kV', '4 kV'], ['3', '6 kV', '8 kV'], ['4', '8 kV', '15 kV']];
  lv.forEach(([l, c1, c2], i) => {
    const y = R.y + 108 + i * 34;
    D.text(ctx, `Seviye ${l}`, R.x + 366, y, { size: 10.8, family: 'mono', weight: 700, color: C.dim });
    D.text(ctx, `temas ${c1}`, R.x + 458, y, { size: 11, family: 'mono', color: accent2 });
    D.text(ctx, `hava ${c2}`, R.x + 572, y, { size: 11, family: 'mono', color: accent });
    D.roundRect(ctx, R.x + 366, y + 8, 260, 3, 1.5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    D.roundRect(ctx, R.x + 366, y + 8, 260 * (0.25 + 0.18 * i) * (0.85 + 0.15 * Math.sin(t * 1.6 + i)), 3, 1.5); ctx.fillStyle = withAlpha(i === 3 ? accent : accent2, 0.8); ctx.fill();
  });
  // Koruma zinciri
  H.card(ctx, R.x + 24, R.y + 266, R.w - 48, 188, { fill: withAlpha(accent, 0.05), stroke: withAlpha(accent, 0.22), r: 14 });
  H.kicker(ctx, R.x + 44, R.y + 292, 'KORUMA ZİNCİRİ — KONEKTÖRDEN ENTEGREYE', accent, { size: 10.5 });
  const chain = [
    ['Konektör', 'darbe girişi', accent],
    ['TVS', 'hızlı kırpma', accent2],
    ['R_s + ferrit', 'akım sınırı / yavaşlatma', C.cyan],
    ['Küçük C', 'kenar süzgeci', C.green],
    ['IC', 'korunan yük', C.soft],
  ];
  chain.forEach(([a1, b1, c], i) => {
    const x = R.x + 40 + i * 119;
    H.box(ctx, x, R.y + 312, 104, 64, a1, b1, c, { size: 12, subSize: 8.8 });
    if (i < chain.length - 1) {
      D.arrow(ctx, x + 104, R.y + 344, x + 118, R.y + 344, { color: withAlpha(C.soft, 0.6), lw: 1.8, head: 6 });
    }
  });
  D.paragraph(ctx, 'TVS diyodu konektörün hemen arkasında olmalı; toprak dönüşü kısa ve geniş tutulur. Seri direnç akımı sınırlar, ferrit kenarı yavaşlatır, küçük kapasite IC girişindeki artıkları süzer. Uzun toprak izi tüm zinciri etkisiz bırakır.', R.x + 44, R.y + 400, R.w - 88, { size: 11.6, weight: 500, color: C.soft, lh: 1.46, maxLines: 3 });
  // alt not
  H.strip(ctx, R.x + 24, R.y + 470, R.w - 48, 'Deneyin: “ESD/Surge Koruma Zinciri” laboratuvarı ile kalan gerilimi hesaplayın (L).', C.cyan, { size: 11.5, h: 44 });
  D.text(ctx, 'ESD’de polarite (+/−) ve uygulama noktaları da test planında ayrı ayrı denenir.', R.x + 24, R.y + 544, { size: 10.8, family: 'mono', color: C.dim });
}

// ---------------------------------------------------------------------------
// Sahne 3 — EFT ve Surge: Hızlı ve Güçlü
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('EFT ve Surge: Hızlı ve Güçlü', 'EFT, röle ve motor anahtarlamasından doğan 5/50 ns’lik darbe trenidir. Surge ise şebeke ve yıldırım kaynaklı, 1,2/50 µs gerilim ve 8/20 µs akım dalga biçimli çok daha enerjik bir darbedir.');

  // SOL: EFT
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'EFT — IEC 61000-4-4 ELEKTRİKSEL HIZLI GEÇİCİ / BURST', C.cyan);
  // burst zarfı (üst)
  const ex = L.x + 50, ew = L.w - 100;
  D.text(ctx, 'darbe treni (burst) — 15 ms süre, 300 ms tekrar', L.x + 50, L.y + 68, { size: 11, family: 'mono', color: C.dim });
  for (let b = 0; b < 3; b++) {
    const bx = ex + b * 220 + ((t * 30) % 40);
    D.roundRect(ctx, bx, L.y + 82, 110, 30, 5); ctx.fillStyle = withAlpha(C.cyan, 0.24); ctx.fill();
    for (let k = 0; k < 9; k++) D.line(ctx, bx + 8 + k * 11, L.y + 86, bx + 8 + k * 11, L.y + 108, { color: withAlpha(C.cyan, 0.8), lw: 1.8 });
  }
  D.text(ctx, '5/50 ns darbe · 2,5–100 kHz tekrar · ±0,5–4 kV', L.x + 50, L.y + 138, { size: 12.5, family: 'mono', weight: 600, color: C.cyan });
  // tek darbe yakın plan
  const gx = L.x + 56, gy = L.y + 172, gw = L.w - 112, gh = 150;
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.2)', lw: 1.4 });
  D.plot(ctx, (s) => {
    const tt = s * 150; // ns
    return (1 - Math.exp(-tt / 4)) * Math.exp(-tt / 45) * 0.95;
  }, { x: gx, y: gy + gh - 8, w: gw, amp: -gh * 0.86, color: C.cyan, lw: 2.8, samples: 160, glow: 10 });
  D.line(ctx, gx + gw * (50 / 150), gy, gx + gw * (50 / 150), gy + gh, { color: 'rgba(255,255,255,0.2)', lw: 1.2, dash: [4, 4] });
  D.text(ctx, '5 ns cephe', gx + gw * (5 / 150) + 6, gy + 18, { size: 11, family: 'mono', weight: 600, color: C.cyan });
  D.text(ctx, '50 ns yarı genlik', gx + gw * (50 / 150) - 6, gy + gh - 8, { size: 11, family: 'mono', weight: 600, color: C.cyan, align: 'right' });
  D.text(ctx, 'zaman (ns)', gx + gw, gy + gh + 18, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });
  // EFT kartları
  const eftCards = [
    ['Kaynak', 'Röle, kontaktör, motor fırçası — endüktif yük anahtarlama'],
    ['Bağlaşma', 'Güç hatlarına doğrudan; sinyal kablolarına kapasitif kuplaj kelepçesi'],
    ['Etki', 'Yüksek frekanslı kenarlar mantık girişlerini tetikler; reset, veri bozulması'],
  ];
  eftCards.forEach(([a1, b1], i) => {
    const y = L.y + 366 + i * 54;
    D.text(ctx, a1, L.x + 44, y, { size: 11.5, family: 'mono', weight: 700, color: C.cyan, maxWidth: 110 });
    D.text(ctx, b1, L.x + 170, y, { size: 11.8, family: 'body', weight: 500, color: C.soft, maxWidth: L.w - 220 });
    D.line(ctx, L.x + 44, y + 16, L.x + L.w - 44, y + 16, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });
  H.strip(ctx, L.x + 24, L.y + 526, L.w - 48, 'Çare: girişte ortak mod filtre, ferrit, TVS ve sağlam yazılım (watchdog, yeniden deneme).', C.cyan, { size: 11.6, h: 38 });

  // SAĞ: Surge
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'SURGE — IEC 61000-4-5 KOMBİNASYON DALGASI', accent);
  const sx = R.x + 52, sw = R.w - 100;
  // Gerilim dalgası 1.2/50
  D.text(ctx, 'açık devre gerilimi: 1,2/50 µs', R.x + 52, R.y + 68, { size: 11.5, family: 'mono', weight: 600, color: accent });
  const gy1 = R.y + 90, gh1 = 110;
  D.line(ctx, sx, gy1 + gh1, sx + sw, gy1 + gh1, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  D.plot(ctx, (s) => { const tt = s * 100; return (1 - Math.exp(-tt / 1.2)) * Math.exp(-tt / 50) * 0.95; }, { x: sx, y: gy1 + gh1 - 6, w: sw, amp: -gh1 * 0.86, color: accent, lw: 2.8, samples: 160, glow: 8 });
  // Akım dalgası 8/20
  D.text(ctx, 'kısa devre akımı: 8/20 µs', R.x + 52, R.y + 240, { size: 11.5, family: 'mono', weight: 600, color: accent2 });
  const gy2 = R.y + 262, gh2 = 110;
  D.line(ctx, sx, gy2 + gh2, sx + sw, gy2 + gh2, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  D.plot(ctx, (s) => { const tt = s * 60; return (1 - Math.exp(-tt / 1.8)) * Math.exp(-tt / 20) * 0.95; }, { x: sx, y: gy2 + gh2 - 6, w: sw, amp: -gh2 * 0.86, color: accent2, lw: 2.8, samples: 160, glow: 8 });
  // yakın plan çift eğri
  D.text(ctx, 'Kaynak: 2 Ω kombinasyon üreteci · seviyeler ±0,5/1/2/4 kV', R.x + 52, R.y + 410, { size: 11, family: 'mono', color: C.dim });
  // Enerji karşılaştırması (log bar)
  H.card(ctx, R.x + 24, R.y + 424, R.w - 48, 142, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  H.kicker(ctx, R.x + 44, R.y + 450, 'ENERJİ ÖLÇEĞİ — EFT « ESD « SURGE', accent2, { size: 10.5 });
  const bars = [
    { l: 'EFT (2 kV, 50 Ω)', v: 2e-3, c: C.cyan, t: '≈ mJ' },
    { l: 'ESD (8 kV, 150 pF)', v: 4.8e-3, c: accent, t: '4,8 mJ' },
    { l: 'Surge (2 kV, 2 Ω)', v: 20, c: C.orange, t: '≈ 20 J (kaynak)' },
  ];
  bars.forEach((b, i) => {
    const y = R.y + 476 + i * 28;
    D.text(ctx, b.l, R.x + 44, y, { size: 10.2, family: 'mono', color: C.soft, maxWidth: 168 });
    const bx = R.x + 222, bw = 270;
    D.roundRect(ctx, bx, y - 9, bw, 10, 5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    const f = (Math.log10(b.v / 1e-4) / Math.log10(1e2 / 1e-4));
    D.roundRect(ctx, bx, y - 9, Math.max(4, bw * clamp(f, 0, 1)), 10, 5); ctx.fillStyle = withAlpha(b.c, 0.85); ctx.fill();
    D.text(ctx, b.t, R.x + R.w - 44, y, { size: 10.2, family: 'mono', weight: 600, color: b.c, align: 'right' });
  });
  D.text(ctx, 'Koordinasyon: GDT (kaba) → seri empedans → varistör → TVS (hassas)', R.x + 24, R.y + 580, { size: 10.4, family: 'mono', color: accent, maxWidth: R.w - 48 });
}

// ---------------------------------------------------------------------------
// Sahne 4 — RF Bağışıklığı ve Demodülasyon
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('RF Bağışıklığı ve Demodülasyon', 'Yüksek frekanslı alanlar yarı iletken eklemlerde doğrultulur: 100 MHz’lik bir taşıyıcı, amplifikatör girişinde duyulabilir bir ses tonuna veya DC kaymaya dönüşebilir. Buna demodülasyon (audio rectification) denir.');

  // SOL: demodülasyon zinciri
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'DEMODÜLASYON — RF’DEN YANLIŞ SİNYALE', accent);
  // RF alanı (soldan anten/kabloya)
  const cy = L.y + 154;
  for (let k = 0; k < 4; k++) {
    const ph = mod(t * 0.5 + k / 4, 1);
    const x = 130 - ph * 40;
    ctx.save(); ctx.globalAlpha = (1 - ph) * 0.7; ctx.strokeStyle = accent2; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(L.x + 70, cy, 20 + k * 22, -0.6, 0.6); ctx.stroke(); ctx.restore();
  }
  D.text(ctx, '100 MHz RF alanı', L.x + 40, cy - 84, { size: 11.5, family: 'mono', weight: 700, color: accent2 });
  // anten/kablo
  D.line(ctx, L.x + 130, cy, L.x + 130, cy + 80, { color: C.soft, lw: 3 });
  D.text(ctx, 'kablo = anten', L.x + 138, cy + 36, { size: 10.5, family: 'mono', color: C.dim });
  // filtre + opamp kutusu
  H.box(ctx, L.x + 230, cy - 36, 130, 72, 'OP-AMP', 'giriş katı', accent, { size: 14, subSize: 9.5 });
  D.line(ctx, L.x + 130, cy + 80, L.x + 130, cy, { color: C.soft, lw: 2.4 });
  D.line(ctx, L.x + 130, cy, L.x + 230, cy, { color: C.soft, lw: 2.4 });
  H.flow(ctx, (s) => [lerp(L.x + 80, L.x + 230, s), cy], t, { count: 5, speed: 0.34, size: 3.4, color: accent2, fadeEnds: false });
  // girişte yüksek frekans dalgası
  D.plot(ctx, (s) => Math.sin(s * TAU * 9 - t * 8) * Math.sin(Math.PI * s), { x: L.x + 150, y: cy - 26, w: 72, amp: -8, color: accent2, lw: 1.8, samples: 80 });
  // çıkış: DC kayma + alçak frekans bozulma
  const ox = L.x + 360;
  D.line(ctx, ox, cy, ox + 150, cy, { color: C.soft, lw: 2.4 });
  H.flow(ctx, (s) => [lerp(ox, ox + 150, s), cy], t, { count: 4, speed: 0.34, size: 3.2, color: accent, fadeEnds: false });
  // bozulmuş sinyal grafiği (sağ)
  D.plot(ctx, (s) => Math.sin(s * TAU * 2 - t * 2.6) * 0.6 + 0.34 + 0.12 * Math.sin(s * TAU * 2.4 + t * 1.5), { x: ox + 12, y: cy + 14, w: 150, amp: -42, color: accent, lw: 2.4, samples: 140, glow: 8 });
  D.text(ctx, 'DC kayma + demodüle gürültü', ox + 86, cy + 78, { size: 10.5, family: 'mono', weight: 600, color: accent, align: 'center' });
  // ADC
  H.box(ctx, L.x + 560, cy - 36, 150, 72, 'ADC', 'yanlış okuma', C.red, { size: 14, subSize: 9.5 });
  D.line(ctx, L.x + 512, cy + 14, L.x + 560, cy + 14, { color: C.soft, lw: 2.4 });
  D.arrow(ctx, L.x + 520, cy - 40, L.x + 560, cy - 40, { color: withAlpha(C.soft, 0.5), lw: 1.8, head: 7 });
  D.text(ctx, 'RF girişe sızar', L.x + 340, cy - 62, { size: 10.5, family: 'mono', color: C.dim });
  // Diyot eğrisi (doğrultma) — alt
  H.card(ctx, L.x + 24, L.y + 276, L.w - 48, 134, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 13 });
  H.kicker(ctx, L.x + 44, L.y + 302, 'YARI İLETKEN EKLEM = DOĞRULTUCU', accent, { size: 10.5 });
  const dx = L.x + 56, dy = L.y + 324, dw = 230, dh = 66;
  D.line(ctx, dx, dy + dh / 2, dx + dw, dy + dh / 2, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  D.line(ctx, dx + dw / 2, dy, dx + dw / 2, dy + dh, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  D.plot(ctx, (s) => Math.tanh((s - 0.5) * 8) * 0.8, { x: dx, y: dy + dh / 2, w: dw, amp: -dh / 2, color: C.cyan, lw: 2.4, samples: 100 });
  D.text(ctx, 'V-I eğrisi doğrusal değil', dx + dw / 2, dy + dh + 14, { size: 10, family: 'mono', color: C.dim, align: 'center' });
  D.paragraph(ctx, 'RF taşıyıcı, eğrinin kıvrımında kendini doğrultur: taşıyıcının zarfı düşük frekanslı bir gerilime dönüşür. Bu yüzden 100 MHz’lik bir alan, hoparlörde 1 kHz vızıltı ya da sensörde sahte DC kayma olarak görünebilir. Çare: girişte RF filtresi, dengeli hat, ekranlama ve iyi decoupling.', L.x + 310, L.y + 324, L.w - 350, { size: 11.4, weight: 500, color: C.soft, lh: 1.45, maxLines: 4 });

  // Alt: test seviyeleri
  const cards = [
    ['IEC 61000-4-3', 'Işınan RF alan', '80 MHz – 1 GHz (2–6 GHz’e kadar) · tipik 10 V/m', accent2],
    ['IEC 61000-4-6', 'İletilen RF', '150 kHz – 80 MHz · CDN / kelepçe · tipik 3–10 V', C.violet],
    ['ISO 11452 / BCI', 'Otomotiv RF', 'Toplu kablo enjeksiyonu ve alan testleri', C.cyan],
  ];
  cards.forEach(([a1, b1, c1, col], i) => {
    const x = L.x + 24 + i * 240, y = L.y + 428, w = 232, h = 136;
    const a = H.ep(u, 0.16 + i * 0.07, 0.3 + i * 0.07);
    H.card(ctx, x, y, w, h, { fill: withAlpha(col, 0.05), stroke: withAlpha(col, 0.24), r: 13, alpha: a });
    D.text(ctx, a1, x + 16, y + 28, { size: 10.5, family: 'mono', weight: 700, color: col, alpha: a });
    D.text(ctx, b1, x + 16, y + 52, { size: 14.5, family: 'display', weight: 600, color: '#f5f8fd', alpha: a });
    D.paragraph(ctx, c1, x + 16, y + 76, w - 32, { size: 10.2, weight: 500, color: withAlpha(C.soft, 0.9 * a), lh: 1.42, maxLines: 3 });
  });

  // SAĞ: fotoğraf + çareler
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'OSİLOSKOP VE RF BAĞIŞIKLIĞI ÖLÇÜMÜ', accent2);
  H.photo(ctx, 'img/history/oscilloscope.webp', R.x + 24, R.y + 54, 620, 200, { t, badge: 'OSİLOSKOP', caption: 'Hızlı kenar ve bozulmaları görmek için ölçüm disiplini', credit: 'Pittigrilli, CC BY-SA 4.0', alignY: 0.45 });
  H.card(ctx, R.x + 24, R.y + 292, R.w - 48, 270, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  H.kicker(ctx, R.x + 44, R.y + 320, 'RF BAĞIŞIKLIĞINI ARTIRMA YOLLARI', accent2, { size: 10.5 });
  const fixes = [
    ['Girişte ortak mod filtre', 'Y kabuk akımını ve kablodan girişi keser'],
    ['Yeterli ekranlama + 360° sonlandırma', 'Alanın içeri sızmasını engeller'],
    ['Dengeli alıcı girişler', 'Ortak mod RF’yi reddeder; direnç toleransı eşleşmeli'],
    ['Her IC’de yerel decoupling', 'Besleme hattındaki RF’yi yere drene eder'],
    ['Yazılımda filtre + makul sınırlar', 'ADC okumalarını ortala, aralık dışı değerleri reddet'],
  ];
  fixes.forEach(([a1, b1], i) => {
    const y = R.y + 348 + i * 40;
    const a = H.ep(u, 0.2 + i * 0.05, 0.34 + i * 0.05);
    D.polygon(ctx, [[R.x + 44, y - 4], [R.x + 52, y], [R.x + 44, y + 4]], { fill: withAlpha(C.green, 0.85 * a) });
    D.text(ctx, a1, R.x + 62, y + 4, { size: 12.2, family: 'body', weight: 700, color: withAlpha('#f3f7fc', a), alpha: a });
    D.text(ctx, b1, R.x + 62, y + 21, { size: 10.4, family: 'mono', color: withAlpha(C.dim, a), alpha: a, maxWidth: R.w - 110 });
  });
}

export function renderCh08(E) {
  E.backdrop();
  [scene1, scene2, scene3, scene4][Math.min(3, E.sc)](E);
}
