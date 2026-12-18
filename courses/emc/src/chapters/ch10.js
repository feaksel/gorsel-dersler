// Bölüm 10 — Sinyal Bütünlüğü ve EMC Kesişimi (4 sahne)
import * as D from '../engine/draw.js';
import * as H from './helpers.js';

const { clamp, lerp, withAlpha, mod, TAU, C } = H;

// ---------------------------------------------------------------------------
// Sahne 1 — Yansıma ve Empedans Uyumsuzluğu
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Yansıma ve Empedans Uyumsuzluğu', 'Hızlı kenar iletim hattında ilerleyen bir dalgadır. Yük empedansı hattın Z₀’ına eşit değilse enerjinin bir kısmı yansır: Γ = (Z_L − Z₀)/(Z_L + Z₀). Yansıyan dalga çınlama olarak döner ve ışıma yapar.');

  // SOL: iletim hattı ve dalga
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'İLETİM HATTI — GELEN VE YANSIYAN DALGA', accent);
  const y0 = L.y + 150;
  // sürücü ve yük
  H.box(ctx, L.x + 30, y0 - 44, 120, 88, 'SÜRÜCÜ', 'Z_s = 20 Ω', accent2, { size: 13.5, subSize: 9 });
  H.box(ctx, L.x + L.w - 160, y0 - 44, 130, 88, 'YÜK', 'Z_L ≠ Z₀', accent, { size: 13.5, subSize: 9 });
  // hat
  D.line(ctx, L.x + 150, y0, L.x + L.w - 160, y0, { color: 'rgba(255,255,255,0.45)', lw: 4 });
  D.text(ctx, 'Z₀ = 50 Ω', (L.x + 150 + L.x + L.w - 160) / 2, y0 - 18, { size: 12, family: 'mono', weight: 600, color: C.soft, align: 'center' });
  // gelen dalga (soldan sağa) ve yansıyan (sağdan sola, daha küçük)
  H.flow(ctx, (s) => [lerp(L.x + 150, L.x + L.w - 160, s), y0], t, { count: 4, speed: 0.34, size: 5, color: accent2, fadeEnds: false });
  H.flow(ctx, (s) => [lerp(L.x + L.w - 160, L.x + 150, s), y0], t + 0.12, { count: 3, speed: 0.3, size: 3.6, color: accent, alpha: 0.85, fadeEnds: false });
  D.text(ctx, 'gelen', L.x + 210, y0 + 26, { size: 10.5, family: 'mono', color: accent2 });
  D.text(ctx, 'yansıyan (Γ < 0)', L.x + L.w - 210, y0 + 26, { size: 10.5, family: 'mono', color: accent, align: 'right' });
  // gerilim dalga biçimi: basamak + yansıma
  const gx = L.x + 50, gy = L.y + 224, gw = L.w - 100, gh = 150;
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  D.line(ctx, gx, gy + gh * 0.26, gx + gw, gy + gh * 0.26, { color: withAlpha(C.red, 0.35), lw: 1.2, dash: [5, 5] });
  D.text(ctx, 'hedef seviye 1,0', gx + gw, gy + gh * 0.26 - 7, { size: 10, family: 'mono', color: C.red, align: 'right' });
  // eğri: basamak 0.5 (Z_s=Z0 değil) + yansıma salınımı
  D.plot(ctx, (s) => {
    const step1 = 0.45 / (1 + Math.exp(-(s - 0.08) * 60));
    const refl = -0.18 / (1 + Math.exp(-(s - 0.3) * 60)) + 0.09 / (1 + Math.exp(-(s - 0.52) * 60)) - 0.045 / (1 + Math.exp(-(s - 0.7) * 60));
    const ring = 0.06 * Math.exp(-(s - 0.3) * 7) * Math.sin((s - 0.3) * 80) * (s > 0.3 ? 1 : 0);
    return -(step1 + refl + ring) * 1.25 + 0.2;
  }, { x: gx, y: gy + gh * 0.92, w: gw, amp: -gh * 0.7, color: accent2, lw: 2.6, samples: 220, glow: 8 });
  D.text(ctx, 'yansıma + çınlama', gx + gw * 0.42, gy + 22, { size: 11, family: 'mono', weight: 600, color: accent2 });
  D.text(ctx, 'zaman →', gx + gw, gy + gh + 18, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });

  // Alt: çözüm — seri sonlandırma + kritik uzunluk
  H.card(ctx, L.x + 24, L.y + 406, L.w - 48, 160, { fill: withAlpha(C.green, 0.05), stroke: withAlpha(C.green, 0.22), r: 14 });
  H.kicker(ctx, L.x + 44, L.y + 432, 'SERİ TERMİNASYON — EN BASİT ÇÖZÜM', C.green, { size: 10.5 });
  // devre
  const sy = L.y + 490;
  D.line(ctx, L.x + 60, sy, L.x + 170, sy, { color: 'rgba(255,255,255,0.45)', lw: 2.4 });
  H.resistor(ctx, L.x + 170, sy, 80, 'R_s = Z₀ − R_çıkış', C.green, { horizontal: true, w: 22 });
  D.line(ctx, L.x + 250, sy, L.x + 420, sy, { color: 'rgba(255,255,255,0.45)', lw: 2.4 });
  D.text(ctx, 'kaynak ucunda', L.x + 210, sy - 28, { size: 10, family: 'mono', color: C.green, align: 'center' });
  // formül
  D.text(ctx, 'Γ = (Z_L − Z₀) / (Z_L + Z₀)', L.x + 470, L.y + 478, { size: 17, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.text(ctx, 'l_kritik ≈ t_r / (2 · t_pd)', L.x + 470, L.y + 508, { size: 14, family: 'mono', color: accent2 });
  D.paragraph(ctx, 'Yansıyan dalga kaynakta sürücünün çıkış direnciyle soğurulur. Paralel sonlandırma da çalışır ama sürekli güç tüketir. Kenar kısaldıkça hat elektriksel olarak uzar.', L.x + 44, L.y + 534, L.w - 88, { size: 11.4, weight: 500, color: C.soft, lh: 1.44, maxLines: 2 });

  // SAĞ: yansıma katsayısı grafiği + bounce diyagramı
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'YANSIMA KATSAYISI Γ — YÜK EMPEDANSINA GÖRE', accent2);
  const px0 = R.x + 60, py0 = R.y + 70, pw = R.w - 100, ph = 200;
  // yatay eksen: Z_L/Z0 0.1..10 log; dikey Γ -1..+1
  const mapX = (r) => px0 + (Math.log10(r / 0.05) / Math.log10(20 / 0.05)) * pw;
  const mapY = (g) => py0 + ph / 2 - g * (ph / 2);
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
  [0.1, 0.5, 1, 2, 5, 10].forEach((r) => { ctx.beginPath(); ctx.moveTo(mapX(r), py0); ctx.lineTo(mapX(r), py0 + ph); ctx.stroke(); });
  [-1, -0.5, 0, 0.5, 1].forEach((g) => { ctx.beginPath(); ctx.moveTo(px0, mapY(g)); ctx.lineTo(px0 + pw, mapY(g)); ctx.stroke(); });
  ctx.restore();
  D.line(ctx, px0, mapY(0), px0 + pw, mapY(0), { color: 'rgba(255,255,255,0.25)', lw: 1.2 });
  D.line(ctx, px0, py0 - 6, px0, py0 + ph, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  D.line(ctx, px0, py0 + ph, px0 + pw + 8, py0 + ph, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  [[0.1, '0,1'], [0.5, '0,5'], [1, '1'], [2, '2'], [5, '5'], [10, '10']].forEach(([r, l]) => D.text(ctx, l, mapX(r), py0 + ph + 18, { size: 10.5, family: 'mono', color: C.dim, align: 'center' }));
  [-1, 0, 1].forEach((g) => D.text(ctx, g > 0 ? '+1' : g < 0 ? '−1' : '0', px0 - 10, mapY(g), { size: 10.5, family: 'mono', color: C.dim, align: 'right', baseline: 'middle' }));
  D.text(ctx, 'Z_L / Z₀', px0 + pw, py0 + ph + 18, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });
  D.text(ctx, 'Γ', px0 - 10, py0 - 14, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 100; i++) { const r = 0.05 * Math.pow(20 / 0.05, i / 100); const g = (r - 1) / (r + 1); const x = mapX(r), y = mapY(g); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
  ctx.strokeStyle = accent2; ctx.lineWidth = 3; ctx.shadowColor = accent2; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
  // işaretçiler
  [[1, 'eşleşme Γ=0', C.green, 0.5], [0.2, 'kısa devre benzeri Γ<0', accent, -0.667], [5, 'açık devre benzeri Γ>0', C.cyan, 0.667]].forEach(([r, l, c, g], i) => {
    const x = mapX(r), y = mapY(g);
    D.glowDot(ctx, x, y, 5.5 * (1 + 0.15 * Math.sin(t * 3 + i)), c, 12, 0.95);
    D.text(ctx, l, x + (i === 1 ? -8 : 8), y + (i === 1 ? -12 : 16), { size: 9.8, family: 'mono', weight: 600, color: c, align: i === 1 ? 'right' : 'left' });
  });
  // Bounce diyagramı (zaman-uzaklık)
  H.card(ctx, R.x + 24, R.y + 296, R.w - 48, 150, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08), r: 13'.replace('), r', ''), r: 13 });
  H.kicker(ctx, R.x + 44, R.y + 322, 'ZIGZAG (BOUNCE) DİYAGRAMI — YANSIMALARIN YOLCULUĞU', accent2, { size: 10.2 });
  const bx0 = R.x + 70, bx1 = R.x + R.w - 70, by0 = R.y + 342, by1 = R.y + 430;
  D.line(ctx, bx0, by0, bx0, by1, { color: withAlpha(accent2, 0.6), lw: 2 });
  D.line(ctx, bx1, by0, bx1, by1, { color: withAlpha(accent, 0.6), lw: 2 });
  D.text(ctx, 'kaynak', bx0, by1 + 14, { size: 9.5, family: 'mono', color: C.dim, align: 'center' });
  D.text(ctx, 'yük', bx1, by1 + 14, { size: 9.5, family: 'mono', color: C.dim, align: 'center' });
  // zigzag çizgisi
  const pts = [[bx0, by0], [bx1, by0 + 22], [bx0, by0 + 44], [bx1, by0 + 60], [bx0, by0 + 72], [bx1, by0 + 80]];
  ctx.save(); ctx.strokeStyle = accent2; ctx.lineWidth = 2; ctx.beginPath(); pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]))); ctx.stroke(); ctx.restore();
  H.flow(ctx, (s) => { const seg = Math.min(4, s * 5); const k = Math.floor(seg), f = seg - k; return [lerp(pts[k][0], pts[k + 1][0], f), lerp(pts[k][1], pts[k + 1][1], f)]; }, t, { count: 2, speed: 0.22, size: 3.6, color: accent, fadeEnds: false });
  D.text(ctx, 'her yansıma genliği Γ oranında küçülür', (bx0 + bx1) / 2, by0 + 100, { size: 10.4, family: 'mono', color: C.dim, align: 'center' });
  // Not
  H.strip(ctx, R.x + 24, R.y + 466, R.w - 48, 'İyi sinyal bütünlüğü = iyi EMC: yansımayan enerji ışımaz, çınlamayan kenar komşuyu uyandırmaz.', C.green, { size: 11.6, h: 44 });
  D.paragraph(ctx, 'Kaynak ucu seri sonlandırma, diferansiyel çiftlerde empedans kontrolü ve düzgün referans düzlemi hem göz diyagramını açar hem de yüksek frekanslı emisyonu düşürür.', R.x + 24, R.y + 536, R.w - 48, { size: 11.2, weight: 500, color: C.dim, lh: 1.46, maxLines: 2 });
}

// ---------------------------------------------------------------------------
// Sahne 2 — Ringing, Overshoot ve Zemin Sıçraması
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Ringing, Overshoot ve Zemin Sıçraması', 'Birden çok çıkış aynı anda anahtarladığında paket içi bağlantı endüktansı üzerinden hızlı di/dt akar: çipin iç toprağına göre şasi toprağında kısa süreli zemin sıçraması doğar. Aşırı hız her zaman daha iyi değildir.');

  // SOL: bozulmuş saat dalgası
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'AŞMA, ÇINLAMA VE ZEMİN SICRAMASI', accent);
  const gx = L.x + 54, gy = L.y + 106, gw = L.w - 100, gh = 220;
  // referans çizgileri
  [0.12, 0.5, 0.88].forEach((v) => D.line(ctx, gx, gy + gh * v, gx + gw, gy + gh * v, { color: 'rgba(255,255,255,0.07)', lw: 1 }));
  D.line(ctx, gx, gy + gh * 0.22, gx + gw, gy + gh * 0.22, { color: withAlpha(C.red, 0.35), lw: 1.2, dash: [5, 5] });
  D.text(ctx, 'V_IH eşiği', gx + gw, gy + gh * 0.22 - 7, { size: 10, family: 'mono', color: C.red, align: 'right' });
  // dalga: toggle + overshoot + ringing
  D.plot(ctx, (s) => {
    const ph = mod(s * 3 - t * 0.55, 1);
    let v = ph < 0.5 ? -0.7 : 0.7;
    // geçişlerde overshoot & ringing
    const e1 = Math.exp(-Math.abs(ph - 0) * 26), e2 = Math.exp(-Math.abs(ph - 0.5) * 26);
    const osc = Math.sin(ph * 190) * (e1 + e2) * 0.45;
    const over = (ph > 0.5 ? 0.22 : -0.22) * (e1 + e2) * (ph > 0.5 ? 1 : -1);
    return -(v + osc * 0.5) + 0.0;
  }, { x: gx, y: gy + gh / 2, w: gw, amp: -gh * 0.36, color: accent2, lw: 2.6, samples: 360, glow: 8 });
  D.text(ctx, 'aşma (overshoot) + çınlama (ringing)', gx + 6, gy + 16, { size: 11.5, family: 'mono', weight: 600, color: accent2 });
  // zemin sıçraması izi (altta, küçük)
  const zy = gy + gh + 40;
  D.line(ctx, gx, zy, gx + gw, zy, { color: 'rgba(255,255,255,0.1)', lw: 1.2 });
  D.plot(ctx, (s) => {
    const ph = mod(s * 3 - t * 0.55, 1);
    const spike = (Math.exp(-Math.pow((ph - 0.0) * 22, 2)) + Math.exp(-Math.pow((ph - 0.5) * 22, 2)) + Math.exp(-Math.pow((ph - 1.0) * 22, 2)));
    return -spike * 0.9;
  }, { x: gx, y: zy, w: gw, amp: -26, color: accent, lw: 2.2, samples: 260 });
  D.text(ctx, 'zemin sıçraması V = L·di/dt', gx + 6, zy + 26, { size: 10.8, family: 'mono', weight: 600, color: accent });

  // Alt: neden ve azaltma
  H.card(ctx, L.x + 24, L.y + 428, L.w - 48, 138, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  H.kicker(ctx, L.x + 44, L.y + 454, 'NEDEN OLUR, NASIL AZALTILIR?', accent2, { size: 10.5 });
  const cols2 = [
    ['Kaynak', 'Çok sayıda çıkışın aynı anda anahtarlanması (SSO), paket içi bağlantı endüktansı, yetersiz decoupling.'],
    ['Önlem', 'Çıkışları gruplayarak anahtarla, güç/toprak pini sayısını artır, düşük ESL kapasite, seri sonlandırma ile kenarı yavaşlat.'],
  ];
  cols2.forEach(([a1, b1], i) => {
    const x = L.x + 44 + i * 350;
    D.text(ctx, a1, x, L.y + 484, { size: 12, family: 'mono', weight: 700, color: i ? C.green : accent });
    D.paragraph(ctx, b1, x, L.y + 506, 320, { size: 11.2, weight: 500, color: C.soft, lh: 1.44, maxLines: 3 });
  });

  // SAĞ: paket içi endüktans ve zemin sıçraması şeması
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'ÇİP İÇİ TOPRAK — DIŞ TOPRAĞA GÖRE SIÇRAMA', accent2);
  // IC gövdesi
  const icx = R.x + 120, icy = R.y + 92, icw = 240, ich = 150;
  D.roundRect(ctx, icx, icy, icw, ich, 12); ctx.fillStyle = 'rgba(110,126,158,0.25)'; ctx.fill(); ctx.strokeStyle = withAlpha(accent2, 0.6); ctx.lineWidth = 2; ctx.stroke();
  D.text(ctx, 'IC (die)', icx + icw / 2, icy + 30, { size: 13, family: 'mono', weight: 600, color: C.soft, align: 'center' });
  // iç toprak barı
  D.line(ctx, icx + 30, icy + 110, icx + icw - 30, icy + 110, { color: C.green, lw: 4 });
  D.text(ctx, 'iç toprak', icx + icw / 2, icy + 132, { size: 10, family: 'mono', color: C.green, align: 'center' });
  // bağlantı telleri (4 paralel endüktans)
  const pins = [0, 1, 2, 3];
  pins.forEach((k) => {
    const px = icx + 60 + k * 44;
    H.capacitor(ctx, px, icy + ich + 22, '', accent2, { horizontal: false, plate: 18, gap: 3 });
    D.line(ctx, px, icy + 110, px, icy + ich + 14, { color: 'rgba(255,255,255,0.35)', lw: 2 });
    D.line(ctx, px, icy + ich + 30, px, icy + ich + 52, { color: 'rgba(255,255,255,0.35)', lw: 2 });
    // akan akım
    if (k < 3) H.flow(ctx, (s) => [px, lerp(icy + 110, icy + ich + 52, s)], t, { count: 2, speed: 0.6, size: 2.8, color: accent, fadeEnds: false });
  });
  D.text(ctx, 'L_paket (bağlantı telleri)', icx + icw / 2, icy + ich + 72, { size: 10.5, family: 'mono', color: C.red, align: 'center' });
  // dış toprak düzlemi
  const gpy = icy + ich + 110;
  D.line(ctx, R.x + 50, gpy, R.x + R.w - 50, gpy, { color: 'rgba(140,158,190,0.6)', lw: 5 });
  D.text(ctx, 'şasi toprak düzlemi', R.x + R.w - 54, gpy + 20, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });
  // sıçrama dalga biçimi
  const zx = R.x + 70, zw = R.w - 140, zgy = gpy + 50;
  D.line(ctx, zx, zgy + 30, zx + zw, zgy + 30, { color: 'rgba(255,255,255,0.1)', lw: 1.2 });
  for (let k = 0; k < 3; k++) {
    const cx = zx + ((k * 0.33 + mod(t * 0.12, 0.33)) % 1) * zw;
    D.plot(ctx, (s) => -Math.exp(-Math.pow((s - 0.5) * 7, 2)) * 0.9, { x: cx - 50, y: zgy + 30, w: 100, amp: -40, color: accent, lw: 2.4, samples: 50 });
  }
  D.text(ctx, 'V_ground(t) = L_paket · Σ di/dt', zx, zgy + 62, { size: 11.5, family: 'mono', weight: 600, color: accent });
  // Sağ taraf notlar
  const nx = R.x + 420;
  D.text(ctx, 'Neden önemli?', nx, R.y + 104, { size: 14.5, family: 'display', weight: 600, color: '#f5f8fd' });
  const notes = [
    'İç toprak, dış topraktan anlık olarak birkaç yüz mV – 1 V yukarıda kalır.',
    'Lojik eşik aşılırsa yanlış tetikleme ve veri hatası olur.',
    'Aynı akım döngüsü çevreye yüksek frekanslı gürültü de yayar.',
    'Azalt: daha çok güç/toprak pini, düşük ESL kapasite, yavaş kenar, seri R.',
  ];
  notes.forEach((n, i) => {
    D.circle(ctx, nx, R.y + 134 + i * 44, 3, { fill: withAlpha(accent2, 0.85) });
    D.text(ctx, n, nx + 12, R.y + 139 + i * 44, { size: 10.6, family: 'body', weight: 500, color: C.soft, maxWidth: R.x + R.w - nx - 30 });
  });
  // Alt uyarı
  H.card(ctx, R.x + 24, R.y + 440, R.w - 48, 126, { fill: withAlpha(C.green, 0.05), stroke: withAlpha(C.green, 0.22), r: 13 });
  H.kicker(ctx, R.x + 44, R.y + 466, 'KENAR HIZI = EMI BÜTÇESİ', C.green, { size: 10.5 });
  D.paragraph(ctx, 'Daha hızlı kenar daha geniş spektrum demektir. Zamanlama payı elveriyorsa seri direnç veya yumuşak sürücü ile kenarı yavaşlatmak, hem çınlamayı hem yüksek frekanslı emisyonu aynı anda azaltır.', R.x + 44, R.y + 490, R.w - 88, { size: 11.8, weight: 500, color: C.soft, lh: 1.46, maxLines: 3 });
}

// ---------------------------------------------------------------------------
// Sahne 3 — Crosstalk: Komşu Hatlar Konuşur
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Crosstalk: Komşu Hatlar Konuşur', 'Yan yana koşan iki iz arasında kapasitif ve endüktif kuplaj vardır. Karışma paralel koşu uzunluğu ve kenar hızıyla artar, mesafeyle azalır: 3W kuralı yaklaşık %70 azalma sağlar.');

  // SOL: PCB üzerinde 3 aralık
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, '1W · 3W · 10W — AYNI UZUNLUK, FARKLI ARALIK', accent);
  const spacings = [
    { l: '1W — çok yakın', w: 1, c: C.red, y: L.y + 76, amp: 0.9 },
    { l: '3W — önerilen', w: 3, c: accent2, y: L.y + 226, amp: 0.32 },
    { l: '10W — kritik hatlar', w: 10, c: C.green, y: L.y + 376, amp: 0.08 },
  ];
  spacings.forEach((sp, i) => {
    const bx = L.x + 30, by = sp.y, bw = L.w - 60, bh = 130;
    const a = H.ep(u, 0.05 + i * 0.09, 0.2 + i * 0.09);
    H.card(ctx, bx, by, bw, bh, { fill: withAlpha(sp.c, 0.045), stroke: withAlpha(sp.c, 0.22), r: 13, alpha: a });
    D.text(ctx, sp.l, bx + 18, by + 26, { size: 12.5, family: 'mono', weight: 700, color: sp.c, alpha: a });
    const tw = 12, gap = tw * sp.w, cy = by + 68;
    // saldırgan iz (üst) ve kurban iz (alt)
    const xA = bx + 36, len = 330;
    D.roundRect(ctx, xA, cy - gap / 2 - tw / 2, len, tw, 3); ctx.fillStyle = withAlpha(accent, 0.7 * a); ctx.fill();
    D.roundRect(ctx, xA, cy + gap / 2 - tw / 2, len, tw, 3); ctx.fillStyle = withAlpha(C.cyan, 0.7 * a); ctx.fill();
    H.flow(ctx, (s) => [lerp(xA, xA + len, s), cy - gap / 2], t, { count: 5, speed: 0.32, size: 3.2, color: accent, alpha: a, fadeEnds: false });
    // kurban izde endüklenen gürültü (amplitüde göre)
    D.plot(ctx, (s) => Math.sin(s * TAU * 5 - t * 4) * sp.amp * Math.min(1, sp.amp * 2), { x: xA + 10, y: cy + gap / 2 + 22, w: len - 20, amp: -9, color: withAlpha(sp.c, 0.9 * a), lw: 1.9, samples: 90 });
    // kuplaj okları (mesafeye göre azalan)
    for (let k = 0; k < 5; k++) {
      const fx = xA + 50 + k * 62;
      if (gap < 120) D.line(ctx, fx, cy - gap / 2 + 8, fx, cy + gap / 2 - 8, { color: withAlpha(sp.c, 0.5 * a), lw: 1.4, dash: [3, 4] });
    }
    // sağda açıklama
    D.text(ctx, i === 0 ? 'güçlü karışma' : i === 1 ? '≈ %70 azalma' : 'kritik hatlarda tercih', bx + len + 58, cy - 6, { size: 12.5, family: 'mono', weight: 700, color: sp.c, alpha: a });
    D.text(ctx, ['yanlış tetikleme, jitter', 'çoğu yerleşimde yeterli', 'saat, analog, RF hatları'][i], bx + len + 58, cy + 16, { size: 10.2, family: 'mono', color: withAlpha(C.dim, a), alpha: a });
  });
  // alt formül
  H.card(ctx, L.x + 24, L.y + 520, L.w - 48, 46, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 10 });
  D.text(ctx, 'Karışma ∝ (paralel uzunluk) × (kenar hızı) × (kapasitif + endüktif kuplaj) / mesafe', L.x + 40, L.y + 548, { size: 11.4, family: 'mono', color: C.soft, maxWidth: L.w - 80 });

  // SAĞ: karışma – mesafe grafiği + yakın/uzak uç
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'KARIŞMA MESAFEYLE NASIL DÜŞER?', accent2);
  const gx = R.x + 62, gy = R.y + 76, gw = R.w - 104, gh = 200;
  const px = (m) => gx + (Math.log10(m) / 2) * gw; // 1W..100W log
  const py = (db) => gy + gh - (clamp(db + 40, 0, 40) / 40) * gh; // 0 dB (1W) .. -40
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
  [1, 3, 10, 30, 100].forEach((m) => { ctx.beginPath(); ctx.moveTo(px(m), gy); ctx.lineTo(px(m), gy + gh); ctx.stroke(); });
  [-40, -30, -20, -10, 0].forEach((d) => { ctx.beginPath(); ctx.moveTo(gx, py(d)); ctx.lineTo(gx + gw, py(d)); ctx.stroke(); });
  ctx.restore();
  D.line(ctx, gx, gy - 6, gx, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  D.line(ctx, gx, gy + gh, gx + gw + 8, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  [[1, '1W'], [3, '3W'], [10, '10W'], [30, '30W'], [100, '100W']].forEach(([m, l], i) => D.text(ctx, l, px(m), gy + gh + 20, { size: 10.5, family: 'mono', color: C.dim, align: i === 0 ? 'left' : i === 4 ? 'right' : 'center' }));
  [-40, -30, -20, -10, 0].forEach((d) => D.text(ctx, `${d}`, gx - 10, py(d), { size: 10.5, family: 'mono', color: C.dim, align: 'right', baseline: 'middle' }));
  D.text(ctx, 'bağıl karışma (dB)', gx - 10, gy - 14, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });
  // eğri: -20log10(m)
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 80; i++) { const m = Math.pow(100, i / 80); const db = -20 * Math.log10(m); const xx = px(m), yy = py(db); if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = accent2; ctx.lineWidth = 3; ctx.shadowColor = accent2; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
  // 1W, 3W, 10W noktaları
  [[1, 0, C.red, '1W: 0 dB'], [3, -20 * Math.log10(3), accent2, `3W: ${(-20 * Math.log10(3)).toFixed(1)} dB`], [10, -20, C.green, '10W: −20 dB']].forEach(([m, db, c, l], i) => {
    const x = px(m), y = py(db);
    D.glowDot(ctx, x, y, 5.5 * (1 + 0.15 * Math.sin(t * 3 + i)), c, 12, 0.95);
    D.text(ctx, l, x + (i === 2 ? 8 : 8), y + (i === 2 ? 16 : 16), { size: 10.2, family: 'mono', weight: 600, color: c, align: i === 2 ? 'right' : 'left' });
  });
  // yakın/uzak uç dalga biçimleri
  H.card(ctx, R.x + 24, R.y + 322, R.w - 48, 124, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 13 });
  H.kicker(ctx, R.x + 44, R.y + 348, 'YAKIN UÇ / UZAK UÇ — FARKLI POLARİTE', accent2, { size: 10.2 });
  D.text(ctx, 'yakın uç', R.x + 44, R.y + 380, { size: 10.5, family: 'mono', color: accent2 });
  H.noiseWave(ctx, R.x + 110, R.y + 380, 150, 12, t, { color: accent2, cycles: 3, noise: 0.05, lw: 2 });
  D.text(ctx, 'uzak uç', R.x + 300, R.y + 380, { size: 10.5, family: 'mono', color: C.cyan });
  H.noiseWave(ctx, R.x + 368, R.y + 380, 150, 12, t + 2, { color: C.cyan, cycles: 3, noise: 0.05, lw: 2 });
  D.text(ctx, 'Endüktif baskın: zıt polarite · kapasitif baskın: aynı polarite', R.x + 44, R.y + 426, { size: 10.4, family: 'mono', color: C.dim });
  // alt çözümler
  H.card(ctx, R.x + 24, R.y + 462, R.w - 48, 104, { fill: withAlpha(C.green, 0.05), stroke: withAlpha(C.green, 0.22), r: 13 });
  H.kicker(ctx, R.x + 44, R.y + 488, 'AZALTMA ARAÇLARI', C.green, { size: 10.5 });
  D.paragraph(ctx, '3W–10W aralık, toprak düzlemine yakın şerit hatlar, katmanlar arası toprak düzlemi, koruma izi + vias, diferansiyel çiftlerde simetri ve eş uzunluk, saldırgan saat izini duyarlı analog izlerden uzak tutmak.', R.x + 44, R.y + 510, R.w - 88, { size: 11.6, weight: 500, color: C.soft, lh: 1.45, maxLines: 3 });
}

// ---------------------------------------------------------------------------
// Sahne 4 — Prob Etkisi ve Ölçüm Yalanları (fotoğraflı)
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Prob Etkisi ve Ölçüm Yalanları', 'Ölçüm probu devreye bağlandığı anda devrenin parçası olur. 10 cm toprak teli ≈100 nH endüktans ekler ve 10 pF prob kapasitesiyle ≈160 MHz’de rezonans yapar; gördüğünüz çınlamanın bir kısmı devrenin değil probun eseridir.');

  // SOL: prob ve uzun toprak teli
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'OSİLOSKOP PROBU — TOPRAK TELİ BİR HALKADIR', accent);
  // osiloskop
  H.box(ctx, L.x + 30, L.y + 84, 160, 130, 'OSİLOSKOP', '1 MΩ ∥ 10 pF', accent2, { size: 14, subSize: 10 });
  // prob gövdesi
  const px0 = L.x + 250, py0 = L.y + 150;
  D.line(ctx, L.x + 190, py0, px0, py0, { color: 'rgba(255,255,255,0.5)', lw: 3 });
  D.roundRect(ctx, px0, py0 - 22, 150, 44, 12); ctx.fillStyle = 'rgba(110,126,158,0.45)'; ctx.fill(); ctx.strokeStyle = withAlpha(accent2, 0.6); ctx.lineWidth = 2; ctx.stroke();
  D.text(ctx, 'prob', px0 + 75, py0 + 5, { size: 13, family: 'mono', weight: 600, color: C.soft, align: 'center' });
  // prob ucu → devre noktası
  D.line(ctx, px0 + 150, py0, px0 + 230, py0, { color: accent, lw: 2.8 });
  D.glowDot(ctx, px0 + 234, py0, 6, accent, 14, 0.9);
  D.text(ctx, 'test noktası', px0 + 238, py0 - 18, { size: 11, family: 'mono', weight: 600, color: accent });
  // uzun toprak teli (kıvrımlı) test noktasına geri döner → halka
  const gy2 = L.y + 268;
  ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 2.6; ctx.beginPath();
  for (let i = 0; i <= 80; i++) { const s = i / 80; const xx = px0 + 60 + s * 174; const yy = py0 + 22 + Math.sin(s * TAU * 6) * 10 + s * (gy2 - py0 - 22); if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.stroke(); ctx.restore();
  D.line(ctx, px0 + 234, py0, px0 + 234, gy2, { color: C.red, lw: 2.6 });
  D.text(ctx, 'uzun toprak teli (10 cm ≈ 100 nH)', L.x + L.w / 2 + 60, gy2 + 20, { size: 11.5, family: 'mono', weight: 600, color: C.red, align: 'center' });
  // halka vurgusu
  D.circle(ctx, px0 + 150, (py0 + gy2) / 2 + 6, 62, { stroke: withAlpha(C.red, 0.5), lw: 1.8, dash: [5, 5] });
  D.text(ctx, 'prob halkası', px0 + 150, (py0 + gy2) / 2 + 6, { size: 10.5, family: 'mono', weight: 600, color: C.red, align: 'center' });
  // formül
  H.card(ctx, L.x + 24, L.y + 312, L.w - 48, 86, { fill: withAlpha(accent2, 0.05), stroke: withAlpha(accent2, 0.22), r: 12 });
  D.text(ctx, 'f_rezonans = 1 / (2π·√(L·C)) = 1 / (2π·√(100 nH · 10 pF)) ≈ 159 MHz', L.x + 42, L.y + 362, { size: 14, family: 'mono', weight: 600, color: '#f5f8fd' });
  // Alt: doğru vs yanlış ölçüm
  const ways = [
    { t: 'Uzun toprak teli (yanlış)', d: 'Halka endüktansı devreye eklenir; hızlı kenarlarda sahte çınlama ve aşma görülür.', c: C.red, y: L.y + 416 },
    { t: 'Yaylı toprak ucu / koaksiyel adaptör (doğru)', d: 'Halka alanı milimetreler mertebesine iner; probun eklediği endüktans ve rezonans yükselir.', c: C.green, y: L.y + 490 },
  ];
  ways.forEach((w2, i) => {
    const a = H.ep(u, 0.15 + i * 0.08, 0.3 + i * 0.08);
    H.card(ctx, L.x + 24, w2.y, L.w - 48, 62, { fill: withAlpha(w2.c, 0.05), stroke: withAlpha(w2.c, 0.24), r: 12, alpha: a });
    D.text(ctx, w2.t, L.x + 42, w2.y + 24, { size: 13, family: 'display', weight: 600, color: w2.c, alpha: a });
    D.text(ctx, w2.d, L.x + 42, w2.y + 44, { size: 10.6, family: 'mono', color: withAlpha(C.soft, 0.9 * a), maxWidth: L.w - 84, alpha: a });
  });

  // SAĞ: fotoğraf + prob türleri + doğru/yanlış dalga
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'PROB SEÇİMİ VE ÖLÇÜM DİSİPLİNİ', accent2);
  H.photo(ctx, 'img/history/oscilloscope.webp', R.x + 24, R.y + 54, 620, 156, { t, badge: 'OSİLOSKOP', caption: 'Tektronix 475A — analog bant genişliği ve prob yüklemesi', credit: 'Pittigrilli, CC BY-SA 4.0', alignY: 0.45 });
  // iyi/kötü dalga
  H.card(ctx, R.x + 24, R.y + 266, R.w - 48, 148, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 13 });
  H.kicker(ctx, R.x + 44, R.y + 292, 'AYNI SİNYAL, İKİ PROB', accent2, { size: 10.2 });
  const wx = R.x + 48, ww = 280;
  D.text(ctx, 'uzun tel (bozuk görünür)', wx, R.y + 322, { size: 10.5, family: 'mono', color: C.red });
  D.plot(ctx, (s) => { const ph = mod(s * 2 - t * 0.4, 1); const e = Math.exp(-Math.abs(ph) * 22); return -(ph < 0.5 ? -0.6 : 0.6) - Math.sin(ph * 240) * e * 0.45; }, { x: wx, y: R.y + 364, w: ww, amp: -28, color: C.red, lw: 2.4, samples: 220 });
  const wx2 = R.x + 360;
  D.text(ctx, 'yaylı toprak (temiz)', wx2, R.y + 322, { size: 10.5, family: 'mono', color: C.green });
  D.plot(ctx, (s) => { const ph = mod(s * 2 - t * 0.4, 1); return -(ph < 0.5 ? -0.7 : 0.7); }, { x: wx2, y: R.y + 364, w: ww, amp: -28, color: C.green, lw: 2.4, samples: 220, glow: 8 });
  // prob türleri
  const probes = [
    ['Diferansiyel prob', 'Yüksek ortak mod geriliminde güvenli, dengeli ölçüm'],
    ['Akım pensi', 'Devreye seri girmeden akımı ve CM akımını ölçer'],
    ['Yakın alan probu', 'E ve H alanını tarar; kart üzerindeki kaynağı bulur'],
    ['Aktif prob', 'Düşük kapasite, yüksek bant genişliği; yükleme azalır'],
  ];
  probes.forEach(([a1, b1], i) => {
    const x = R.x + 24 + (i % 2) * 316, y = R.y + 430 + Math.floor(i / 2) * 66;
    const a = H.ep(u, 0.18 + i * 0.06, 0.32 + i * 0.06);
    H.card(ctx, x, y, 304, 56, { fill: withAlpha(C.cyan, 0.05), stroke: withAlpha(C.cyan, 0.2), r: 11, alpha: a });
    D.text(ctx, a1, x + 14, y + 22, { size: 12, family: 'body', weight: 700, color: C.cyan, alpha: a });
    D.text(ctx, b1, x + 14, y + 42, { size: 9.9, family: 'mono', color: withAlpha(C.soft, 0.9 * a), maxWidth: 276, alpha: a });
  });
}

export function renderCh10(E) {
  E.backdrop();
  [scene1, scene2, scene3, scene4][Math.min(3, E.sc)](E);
}
