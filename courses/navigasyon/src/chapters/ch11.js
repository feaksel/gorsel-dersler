// Bölüm 11 — Füzyon: INS/GNSS/Baro/Manyetik (4 sahne)
import * as D from '../engine/draw.js';
import { C, TAU, clamp, lerp, ep, withAlpha, mod, rand, fmt, fmtSigned, tag, panelTitle, ellipsePx, blockArrow, readoutBox, satIcon } from './kit.js';

// ---------- Sahne 1: Gevşek Bağlı Füzyon ----------
function scene1(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Gevşek Bağlı Füzyon: En Sağlam İkili', 'INS yüksek hızda kısa vadeli hareketi verir ve sürüklenir; GNSS mutlak konumu düşük hızda verir. Kalman ikisini birleştirir: kovaryans testere dişi gibi inip çıkar.');

  const L = { x: 44, y: 196, w: 780, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'KOVARYANS TESTERE DİŞİ: 100 Hz INS + 2 Hz GNSS', a);
  const gx = L.x + 62, gy = L.y + 70, gw = L.w - 100, gh = 250;
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  const Tspan = 12; // saniye
  const px = (tt) => gx + (tt / Tspan) * gw;
  const py = (v) => gy + gh - D.clamp(v, 0, 1.15) * gh;
  // sawtooth: GNSS her 0.5 s; tahmin arası büyüme, güncellemede düşüş
  const pts = [];
  const gnssBest = 0.13;
  for (let i = 0; i <= 1200; i++) {
    const tt = (i / 1200) * Tspan;
    const u2 = tt % 0.5;
    let v = gnssBest + 0.42 * Math.pow(u2 / 0.5, 1.5) + 0.02 * Math.sin(tt * 20);
    if (u2 < 0.012) v = gnssBest;
    pts.push([px(tt), py(v)]);
  }
  D.polygon(ctx, pts, { stroke: a, lw: 2.2, closed: false });
  // güncelleme çizgileri ve noktaları
  for (let tt = 0; tt <= Tspan; tt += 0.5) {
    const active = Math.abs(tt - mod(t * 0.5, Tspan)) < 0.12;
    D.line(ctx, px(tt), gy, px(tt), gy + gh, { color: withAlpha(b, active ? 0.55 : 0.16), lw: active ? 1.6 : 1, dash: [3, 5] });
    D.glowDot(ctx, px(tt), py(gnssBest), active ? 4.6 : 2.8, b, active ? 12 : 0, 1);
  }
  D.text(ctx, 'GNSS güncellemesi (2 Hz)', gx + 8, gy + 18, { size: 10.2, family: 'mono', weight: 600, color: b });
  D.text(ctx, 'kovaryans izi P (konum)', gx - 8, gy - 10, { size: 10, family: 'mono', color: C.DIM });
  [0, 2, 4, 6, 8, 10, 12].forEach((s) => D.text(ctx, `${s} s`, px(s), gy + gh + 18, { size: 9.4, family: 'mono', color: C.DIM, align: 'center' }));
  // IMU tik şeridi
  const ty = L.y + 366;
  D.text(ctx, 'IMU 100 Hz (tahmin adımları)', L.x + 24, ty - 16, { size: 9.4, family: 'mono', weight: 600, color: a });
  for (let i = 0; i < 96; i++) {
    const x = L.x + 26 + i * 7.6;
    const on = i % 5 === 0;
    const ph = mod(t * 3 + i * 0.1, 6);
    D.line(ctx, x, ty, x, ty + (on ? 14 : 7), { color: withAlpha(a, 0.25 + 0.5 * Math.max(0, 1 - Math.abs(ph - 3))) });
  }
  D.text(ctx, 'GNSS 2 Hz', L.x + 26, ty + 34, { size: 9.4, family: 'mono', weight: 600, color: b });
  for (let i = 0; i < 24; i++) {
    const x = L.x + 26 + i * 30.4;
    const ph = mod(t * 1.0, 24);
    D.circle(ctx, x, ty + 24, 3.2, { fill: withAlpha(b, 0.35 + 0.6 * Math.max(0, 1 - Math.abs(ph - i) / 2)) });
  }
  D.text(ctx, 'Gevşek bağlı: GNSS alıcısı kendi konum/hız çözümünü üretir → Kalman’a ölçüm olur.', L.x + 24, L.y + 466, { size: 10.8, family: 'mono', weight: 600, color: C.DIM });
  D.text(ctx, 'Her iki GNSS arasında INS, kovaryansın büyümesini yavaşlatır; GNSS geldiğinde testere dişi düşer.', L.x + 24, L.y + 488, { size: 10, family: 'mono', color: C.FAINT });

  // Sağ: iki sensörün karakteri + mimari
  const R = { x: 840, y: 196, w: 716, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'NEDEN TAMAMLAR? HIZ – DOĞRULUK – SÜRÜKLENME', b);
  // INS vs GNSS tablosu
  const rows = [
    ['', 'INS (atalet)', 'GNSS'],
    ['Güncelleme', '100–2000 Hz', '1–10 Hz'],
    ['Kısa vade', 'Çok düzgün, hızlı', 'Gürültülü, gecikmeli'],
    ['Uzun vade', 'Sürüklenir (bias)', 'Mutlak, hata birikmez'],
    ['Kesinti', 'Etkilenmez', 'Sinyal gerekir'],
    ['Güçlü yön', 'Yüksek frekanslı dinamik', 'Küresel referans'],
  ];
  const tx = R.x + 22, ty2 = R.y + 54, cw = [140, 260, 250];
  rows.forEach((row, ri) => {
    let xx = tx;
    row.forEach((cell, ci) => {
      D.text(ctx, cell, xx, ty2 + ri * 34, { size: ri === 0 ? 9.6 : 10.4, family: 'mono', weight: ri === 0 ? 600 : ci === 0 ? 600 : 500, color: ri === 0 ? [C.DIM, a, b][ci] : ci === 0 ? '#f4f8fd' : 'rgba(222,234,248,.78)' });
      xx += cw[ci];
    });
    if (ri < rows.length - 1) D.line(ctx, tx, ty2 + ri * 34 + 14, R.x + R.w - 24, ty2 + ri * 34 + 14, { color: 'rgba(255,255,255,.06)', lw: 1 });
  });
  // mimari şeması
  const fx = R.x + 24, fy = R.y + 286;
  D.panel(ctx, fx, fy, R.w - 48, 200, { fill: 'rgba(255,255,255,.025)', stroke: 'rgba(255,255,255,.07)', r: 13 });
  const nd = (x, y, w, h, t1, t2, col) => {
    D.panel(ctx, x, y, w, h, { fill: withAlpha(col, 0.08), stroke: withAlpha(col, 0.34), r: 10 });
    D.text(ctx, t1, x + w / 2, y + h / 2 - 2, { size: 10.6, family: 'mono', weight: 600, color: col, align: 'center' });
    D.text(ctx, t2, x + w / 2, y + h / 2 + 15, { size: 8.8, family: 'mono', color: C.DIM, align: 'center' });
  };
  nd(fx + 16, fy + 18, 140, 54, 'IMU', '100 Hz', a);
  nd(fx + 16, fy + 104, 140, 54, 'GNSS ALICI', '1–10 Hz çözüm', b);
  nd(fx + 236, fy + 60, 160, 58, 'KALMAN FİLTRESİ', 'durum: p, v, tutum, bias', C.AM);
  nd(fx + 478, fy + 60, 150, 58, 'ÇIKTI', 'yüksek hızlı konum', C.GR);
  blockArrow(ctx, fx + 158, fy + 45, fx + 234, fy + 80, { col: a, lw: 2.4, head: 9 });
  blockArrow(ctx, fx + 158, fy + 130, fx + 234, fy + 96, { col: b, lw: 2.4, head: 9 });
  blockArrow(ctx, fx + 398, fy + 89, fx + 476, fy + 89, { col: C.AM, lw: 2.4, head: 9 });
  // akan noktalar
  const f1 = mod(t * 0.6, 1), f2 = mod(t * 0.5 + 0.3, 1);
  D.glowDot(ctx, lerp(fx + 158, fx + 234, f1), lerp(fy + 45, fy + 80, f1), 3.4, a, 10, 0.9);
  D.glowDot(ctx, lerp(fx + 158, fx + 234, f2), lerp(fy + 130, fy + 96, f2), 3.4, b, 10, 0.9);
  D.text(ctx, 'Gevşek bağlı: modüler ve sağlam; ama 4’ten az uyduyla GNSS çözümü yoksa filtreye ölçüm gelmez.', fx + 16, fy + 184, { size: 9.8, family: 'mono', color: C.FAINT });
  D.text(ctx, 'Ayrıca GNSS çözümü gecikmeli ve filtrelenmiş olabilir; ham ölçüm bilgisi kaybolur.', R.x + 22, R.y + 498, { size: 9.8, family: 'mono', color: C.FAINT });
}

// ---------- Sahne 2: Sıkı Bağlı ve Derin Füzyon ----------
function scene2(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Sıkı Bağlı ve Derin Füzyon', 'Sıkı bağlı füzyon ham sözde mesafe ve Doppler ölçümlerini doğrudan filtreye sokar. 3 uydu ve sağlam bir INS ile bile konum çözümü sürer; derin bağlama takip döngüsüne iner.');

  const L = { x: 44, y: 196, w: 760, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'KENTSEL KANYON: 3 UYDU GÖRÜNÜR — GEVŞEK vs SIKI', a);
  // gökyüzü ve binalar
  const gy = L.y + 384;
  D.line(ctx, L.x + 22, gy, L.x + L.w - 22, gy, { color: 'rgba(255,255,255,.22)', lw: 1.8 });
  const blds = [[L.x + 60, 150, 86], [L.x + 190, 210, 70], [L.x + 560, 190, 72], [L.x + 668, 120, 62]];
  blds.forEach(([x, hgt, w], i) => {
    D.panel(ctx, x, gy - hgt, w, hgt, { fill: 'rgba(22,34,58,.86)', stroke: withAlpha(b, 0.28), r: 4 });
    for (let r = 0; r < Math.floor(hgt / 26); r++) for (let c = 0; c < 2; c++) D.circle(ctx, x + w * 0.32 + c * w * 0.36, gy - hgt + 16 + r * 26, 2.2, { fill: Math.sin(t * 1.2 + r + c + i) > 0 ? withAlpha(C.AM, 0.55) : 'rgba(255,255,255,.1)' });
  });
  // uydular: 5 toplam, 2 bina ardında
  const sats = [
    { x: L.x + 380, y: L.y + 84, vis: true, id: 'G05' }, { x: L.x + 486, y: L.y + 132, vis: true, id: 'G12' },
    { x: L.x + 280, y: L.y + 148, vis: true, id: 'G17' }, { x: L.x + 150, y: L.y + 110, vis: false, id: 'G21' },
    { x: L.x + 636, y: L.y + 100, vis: false, id: 'G24' },
  ];
  const rx = L.x + 390, ry = gy - 10;
  sats.forEach((s, i) => {
    satIcon(ctx, s.x, s.y, 12, s.vis ? C.CY : 'rgba(150,170,200,.5)', t + i, s.vis ? 1 : 0.6);
    D.text(ctx, s.id, s.x + 14, s.y - 10, { size: 8.8, family: 'mono', weight: 600, color: s.vis ? C.CY : 'rgba(170,188,214,.55)' });
    if (s.vis) {
      const pulse = 0.4 + 0.25 * Math.sin(t * 3 + i);
      D.line(ctx, s.x, s.y + 10, rx, ry, { color: withAlpha(C.CY, pulse), lw: 1.8, dash: [5, 5] });
      const st = mod(t * 0.5 + i * 0.2, 1);
      D.glowDot(ctx, lerp(s.x, rx, st), lerp(s.y + 10, ry, st), 3.4, C.CY, 10, 0.8);
    } else {
      D.line(ctx, s.x, s.y + 10, s.x + (s.x < rx ? 60 : -60), gy - 30, { color: 'rgba(170,188,214,.25)', lw: 1.2, dash: [3, 5] });
    }
  });
  D.glowDot(ctx, rx, ry, 5.4, '#fff', 14, 1);
  D.text(ctx, 'alıcı', rx + 12, ry + 18, { size: 9.6, family: 'mono', weight: 600, color: '#f6f9fd' });
  D.tag(ctx, L.x + 24, L.y + 72, 'GEVŞEK: 3 uydu → çözüm yok', { color: '#fecdd3', bg: 'rgba(251,113,133,.12)', border: 'rgba(251,113,133,.4)', size: 10.2, upper: false, padX: 10, padY: 5 });
  D.tag(ctx, L.x + 24, L.y + 104, 'SIKI: 3 uydu + INS → filtre devam', { color: '#b7f7d8', bg: 'rgba(52,211,153,.1)', border: 'rgba(52,211,153,.35)', size: 10.2, upper: false, padX: 10, padY: 5 });
  // alt: ham ölçüm modeli
  D.panel(ctx, L.x + 22, L.y + 412, L.w - 44, 74, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(a, 0.22), r: 12 });
  D.text(ctx, 'ρ_i = ‖p_uydu − p_INS‖ + c·δt + b_iyo + ε     ·     Doppler: ρ̇_i = u_i·(v_uydu − v_INS) + δṫ', L.x + 38, L.y + 440, { size: 11.4, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'Durum: konum(3), hız(3), tutum(3), ivme biası(3), jiro biası(3), saat sapması(1+) → 16–24 boyut.', L.x + 38, L.y + 466, { size: 10, family: 'mono', color: C.DIM });

  // Sağ: üç bağlama seviyesi
  const R = { x: 820, y: 196, w: 736, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'ÜÇ BAĞLAMA SEVİYESİ: GEVŞEK → SIKI → DERİN', b);
  const levels = [
    { t: 'GEVŞEK BAĞLI', s: 'GNSS konum/hız çözümü → Kalman', pro: 'Modüler, kolay, devreye alması basit', con: '≥4 uydu ister; GNSS filtresi gecikme/gürültü ekler', col: C.CY, min: 4 },
    { t: 'SIKI BAĞLI', s: 'Ham sözde mesafe + Doppler → Kalman', pro: '3 uyduyla sürer; uydu bazında ağırlık, kentsel kanyon', con: 'Zaman senkronu ve durum boyutu artar', col: a, min: 3 },
    { t: 'DERİN BAĞLI', s: 'INS bilgisi GNSS takip döngülerine geri beslenir', pro: 'Zayıf sinyal, karıştırma ve yüksek dinamikte dayanıklı', con: 'Alıcı iç yazılımına erişim gerekir; karmaşık', col: C.AM, min: 2 },
  ];
  levels.forEach((lv, i) => {
    const y = R.y + 50 + i * 126;
    const on = Math.floor(mod(t / 2.4, 3)) === i;
    D.panel(ctx, R.x + 22, y, R.w - 44, 112, { fill: on ? withAlpha(lv.col, 0.12) : 'rgba(255,255,255,.028)', stroke: on ? withAlpha(lv.col, 0.55) : 'rgba(255,255,255,.07)', r: 13, shadow: on });
    D.text(ctx, lv.t, R.x + 40, y + 28, { size: 13, family: 'display', weight: 600, color: lv.col });
    D.text(ctx, lv.s, R.x + 40, y + 52, { size: 10.6, family: 'mono', weight: 600, color: '#eef4fd' });
    D.text(ctx, `+ ${lv.pro}`, R.x + 40, y + 76, { size: 9.8, family: 'body', color: 'rgba(190,247,216,.78)' });
    D.text(ctx, `− ${lv.con}`, R.x + 40, y + 96, { size: 9.8, family: 'body', color: 'rgba(254,205,211,.72)' });
    // uydu sayısı göstergesi
    for (let k = 0; k < 5; k++) D.circle(ctx, R.x + R.w - 70 - k * 18, y + 26, 5, { fill: k < lv.min ? lv.col : 'rgba(255,255,255,.14)' });
    D.text(ctx, `≥${lv.min} uydu`, R.x + R.w - 40, y + 46, { size: 8.6, family: 'mono', color: C.FAINT, align: 'right' });
  });
  D.text(ctx, 'Sıkı bağlı filtrede saat sapması da durum vektörüne eklenir; 3 uydu + INS ile saat ve konum birlikte çözülür.', R.x + 22, R.y + 448, { size: 10.4, family: 'body', color: 'rgba(220,232,247,.72)' });
  D.text(ctx, 'Derin bağlama: taşıyıcı takip döngüsüne yardımcı hız beslenir → zayıf sinyalde kilit korunur.', R.x + 22, R.y + 474, { size: 10.4, family: 'body', color: 'rgba(220,232,247,.72)' });
  D.text(ctx, 'Modern İHA ve otonom araçların çoğu sıkı bağlı GNSS/INS + LiDAR/kamera kullanır.', R.x + 22, R.y + 496, { size: 10, family: 'mono', weight: 600, color: a });
}

// ---------- Sahne 3: Barometre, Manyetometre ve ZUPT ----------
function scene3(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Barometre, Manyetometre ve ZUPT', 'Barometre düşeyde kısa vadeli metre altı bilgi verir, manyetometre baş açısını sınırlar. ZUPT ise yaya ayağı yere bastığında hızın sıfır olduğunu filtreye öğretir.');

  const L = { x: 44, y: 196, w: 760, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'BAROMETRE: KISA VADEDE İYİ, UZUN VADEDE KAYAR', a);
  const gx = L.x + 70, gy = L.y + 70, gw = L.w - 110, gh = 220;
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  const Tspan = 60;
  const px = (min) => gx + (min / Tspan) * gw;
  const hTrue = (min) => 120 + 45 * Math.sin((min / 60) * TAU * 1.2) + 14 * Math.sin((min / 60) * TAU * 5.5);
  const hBaro = (min) => hTrue(min) + 3.5 * Math.sin(min * 2.7) + 1.5 * Math.sin(min * 9.1) + 0.22 * min; // hava basıncıyla sürüklenme
  const hFused = (min) => hTrue(min) + 1.4 * Math.sin(min * 2.7) + 0.035 * min;
  const py = (h) => gy + gh - ((h - 40) / 200) * gh;
  const lineOf = (fn, col, lw, dash = null) => {
    const pts = [];
    for (let m = 0; m <= Tspan; m += 1) pts.push([px(m), py(fn(m))]);
    D.polygon(ctx, pts, { stroke: col, lw, closed: false, dash });
  };
  lineOf(hBaro, C.AM, 1.8, [5, 4]);
  lineOf(hTrue, '#f4f8fd', 2.2);
  lineOf(hFused, a, 2.8);
  // GNSS irtifa düzeltmeleri
  for (let m = 0; m <= 60; m += 20) {
    D.line(ctx, px(m), gy, px(m), gy + gh, { color: withAlpha(b, 0.25), lw: 1.1, dash: [3, 5] });
    D.circle(ctx, px(m), py(hTrue(m)), 4, { fill: b });
  }
  const curM = mod(t * 0.8, 60);
  D.glowDot(ctx, px(curM), py(hFused(curM)), 4.8, a, 12, 1);
  D.line(ctx, px(curM), gy, px(curM), gy + gh, { color: 'rgba(255,255,255,.16)', lw: 1.1 });
  D.text(ctx, 'yükseklik (m)', gx - 8, gy - 10, { size: 10, family: 'mono', color: C.DIM });
  [0, 15, 30, 45, 60].forEach((m) => D.text(ctx, `${m} dk`, px(m), gy + gh + 18, { size: 9.4, family: 'mono', color: C.DIM, align: 'center' }));
  D.line(ctx, L.x + 26, L.y + 336, L.x + 46, L.y + 336, { color: '#f4f8fd', lw: 2.2 }); D.text(ctx, 'gerçek', L.x + 54, L.y + 340, { size: 10, family: 'mono', color: C.DIM });
  D.line(ctx, L.x + 112, L.y + 336, L.x + 132, L.y + 336, { color: C.AM, lw: 1.8, dash: [4, 3] }); D.text(ctx, 'barometre (gürültü + hava kayması)', L.x + 140, L.y + 340, { size: 10, family: 'mono', color: C.DIM });
  D.line(ctx, L.x + 360, L.y + 336, L.x + 380, L.y + 336, { color: a, lw: 2.6 }); D.text(ctx, 'füzyon (GNSS ile sınırlı)', L.x + 388, L.y + 340, { size: 10, family: 'mono', color: C.DIM });
  // formül ve sayı
  D.panel(ctx, L.x + 22, L.y + 356, L.w - 44, 130, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(b, 0.22), r: 12 });
  D.text(ctx, 'BAROMETRİK İRTİFA (ISA):  h ≈ 44330 · [1 − (p/p₀)^(1/5,255)]', L.x + 38, L.y + 384, { size: 13.4, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'Deniz seviyesinde 1 hPa ≈ 8,3 m (ölçek yüksekliği ~8,4 km).', L.x + 38, L.y + 412, { size: 10.8, family: 'mono', color: C.DIM });
  D.text(ctx, '1013,25 hPa → 1003,25 hPa (10 hPa düşüş) ≈ 83 m yükselme.', L.x + 38, L.y + 436, { size: 10.8, family: 'mono', weight: 600, color: b });
  D.text(ctx, 'Hava cephesi saatte 1–3 hPa değiştirebilir → saatler içinde 10–30 m sürüklenme.', L.x + 38, L.y + 462, { size: 10, family: 'body', color: 'rgba(220,232,247,.68)' });

  // Sağ: ZUPT + manyetometre
  const R = { x: 820, y: 196, w: 736, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'ZUPT: YAYA AYAK BASIŞINDA HIZ = 0 SANAL ÖLÇÜMÜ', b);
  // yürüyüş döngüsü
  const gy2 = R.y + 190;
  D.line(ctx, R.x + 26, gy2, R.x + R.w - 26, gy2, { color: 'rgba(255,255,255,.22)', lw: 1.8 });
  const phase = mod(t * 0.55, 1);
  for (let k = 0; k < 8; k++) {
    const x = R.x + 48 + k * 88;
    const stance = (k % 2 === 0);
    const active = Math.abs(phase * 8 - k) < 0.5;
    // ayak izi
    D.circle(ctx, x, gy2, 8, { fill: stance ? withAlpha(C.GR, active ? 0.5 : 0.22) : 'rgba(255,255,255,.06)', stroke: stance ? C.GR : 'rgba(160,178,204,.4)', lw: 1.5 });
    if (stance) D.text(ctx, 'ZUPT', x, gy2 + 26, { size: 8.2, family: 'mono', weight: 600, color: C.GR, align: 'center' });
    else D.text(ctx, 'salınım', x, gy2 + 26, { size: 8.2, family: 'mono', color: C.FAINT, align: 'center' });
  }
  // hız hatası testere dişi (adımlar arasında büyür, ZUPT'ta sıfır)
  const gx2 = R.x + 54, gy3 = R.y + 250, gw2 = R.w - 90, gh3 = 120;
  D.line(ctx, gx2, gy3, gx2, gy3 + gh3, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  D.line(ctx, gx2, gy3 + gh3, gx2 + gw2, gy3 + gh3, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  const vErr = [];
  for (let i = 0; i <= 200; i++) {
    const x = gx2 + (i / 200) * gw2;
    const cyc = (i % 25) / 25;
    const v = (cyc < 0.5) ? cyc * 1.8 : 0.9 * (1 - (cyc - 0.5) * 1.9);
    vErr.push([x, gy3 + gh3 - D.clamp(v, 0, 1) * gh3 * 0.88]);
  }
  D.polygon(ctx, vErr, { stroke: C.AM, lw: 2.2, closed: false });
  D.text(ctx, 'hız hatası: adımda büyür, ZUPT’ta sıfıra çekilir', gx2 - 8, gy3 - 10, { size: 9.8, family: 'mono', color: C.AM });
  D.text(ctx, 'zaman →', gx2 + gw2, gy3 + gh3 + 18, { size: 9.2, family: 'mono', color: C.FAINT, align: 'right' });
  // üç kart
  const cards = [
    ['BAROMETRE', 'Düşey konum; kısa vade metre altı', C.CY],
    ['MANYETOMETRE', 'Baş açısı; kalibrasyon şart', a],
    ['ZUPT', 'Duruşta v = 0 sanal ölçümü', C.GR],
  ];
  cards.forEach(([h, s, col], i) => {
    const x = R.x + 22 + i * 232, y = R.y + 398;
    D.panel(ctx, x, y, 222, 78, { fill: withAlpha(col, 0.055), stroke: withAlpha(col, 0.24), r: 12 });
    D.text(ctx, h, x + 16, y + 26, { size: 10.4, family: 'mono', weight: 600, color: col, ls: 0.5 });
    D.text(ctx, s, x + 16, y + 52, { size: 10, family: 'body', color: 'rgba(220,232,247,.72)' });
  });
  D.text(ctx, 'Yaya ölü hesabı: adım algılama + yön entegrasyonu + ZUPT → GNSS’siz kapalı alanda onlarca metre konum.', R.x + 22, R.y + 494, { size: 9.8, family: 'mono', color: C.FAINT });
}

// ---------- Sahne 4: Faktör Grafikleri ----------
function scene4(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Faktör Grafikleri ve Modern Haritalama', 'Faktör grafiği tüm zaman adımlarını düğüm, ölçümleri kenar yapar. IMU ön entegrasyonu, GNSS ve döngü kapama kısıtları birlikte en iyilenir; sürüklenme geriye dönük düzeltilir.');

  const L = { x: 44, y: 196, w: 780, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'FAKTÖR GRAFIĞI: DÜĞÜMLER (POZ) + KENARLAR (FAKTÖRLER)', a);
  // düğümler bir halka yay üzerinde
  const nodes = [];
  const N = 8;
  for (let i = 0; i < N; i++) {
    const ang = -Math.PI * 1.08 + (i / (N - 1)) * Math.PI * 1.3;
    nodes.push([L.x + 360 + Math.cos(ang) * 250, L.y + 268 + Math.sin(ang) * 150]);
  }
  // IMU kenarları (ardışık)
  for (let i = 0; i < N - 1; i++) {
    const [x1, y1] = nodes[i], [x2, y2] = nodes[i + 1];
    D.line(ctx, x1, y1, x2, y2, { color: withAlpha(a, 0.6), lw: 2.4 });
    const s = mod(t * 0.4 + i * 0.12, 1);
    D.glowDot(ctx, lerp(x1, x2, s), lerp(y1, y2, s), 3.4, a, 10, 0.8);
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    D.tag(ctx, mx, my - 14, 'IMU', { color: a, bg: 'rgba(8,13,24,.88)', border: withAlpha(a, 0.32), size: 8.2, align: 'center', upper: false, padX: 5, padY: 3, r: 5 });
  }
  // GNSS faktörleri
  const gnssNodes = [1, 4, 6];
  gnssNodes.forEach((i, idx) => {
    const [x, y] = nodes[i];
    const gyS = y - 74;
    satIcon(ctx, x, gyS, 10, b, t + idx, 1);
    D.line(ctx, x, gyS + 12, x, y - 18, { color: withAlpha(b, 0.65), lw: 1.8, dash: [4, 4] });
  });
  // döngü kapama (son → ilk)
  const [lx, ly] = nodes[N - 1], [fx, fy] = nodes[0];
  ctx.save(); ctx.strokeStyle = withAlpha(C.AM, 0.8); ctx.lineWidth = 2.4; ctx.setLineDash([7, 5]); ctx.lineDashOffset = -t * 20;
  ctx.beginPath(); ctx.moveTo(lx, ly); ctx.quadraticCurveTo(L.x + 390, L.y + 470, fx, fy); ctx.stroke(); ctx.restore();
  D.tag(ctx, L.x + 390, L.y + 458, 'döngü kapama (loop closure)', { color: C.AM, bg: 'rgba(8,13,24,.9)', border: withAlpha(C.AM, 0.35), size: 9.6, align: 'center', upper: false, padX: 9, padY: 5 });
  // düğümler
  nodes.forEach(([x, y], i) => {
    const on = Math.floor(mod(t * 0.4, N)) === i;
    D.circle(ctx, x, y, on ? 15 : 12, { fill: on ? withAlpha(a, 0.35) : 'rgba(10,18,32,.95)', stroke: on ? '#fff' : a, lw: 2 });
    D.text(ctx, `x${i}`, x, y + 4, { size: 9.4, family: 'mono', weight: 600, color: '#f6f9fd', align: 'center' });
  });
  // sağ alt: düzeltme öncesi/sonrası
  const px0 = L.x + 500, py0 = L.y + 74;
  D.panel(ctx, px0, py0, 256, 140, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 12 });
  D.text(ctx, 'DÖNGÜ KAPAMA ETKİSİ', px0 + 14, py0 + 24, { size: 9.4, family: 'mono', weight: 600, color: C.AM, ls: 0.5 });
  // önce (kaymış) / sonra (kapanmış)
  const dr = [], fx2 = [];
  for (let i = 0; i <= 40; i++) { const u2 = i / 40; dr.push([px0 + 20 + u2 * 200, py0 + 96 - u2 * 40 + 18 * u2 * u2]); fx2.push([px0 + 20 + u2 * 200, py0 + 96 - u2 * 40]); }
  D.polygon(ctx, dr, { stroke: withAlpha(C.RED, 0.8), lw: 1.8, closed: false, dash: [4, 4] });
  D.polygon(ctx, fx2, { stroke: a, lw: 2.4, closed: false });
  D.text(ctx, 'kapama öncesi sürüklenme', px0 + 14, py0 + 128, { size: 8.2, family: 'mono', color: C.RED });
  D.text(ctx, 'sonrası', px0 + 180, py0 + 128, { size: 8.2, family: 'mono', color: a });
  D.text(ctx, 'Grafik en iyileme (Gauss-Newton / LM) tüm düğümleri birlikte düzeltir.', L.x + 24, L.y + 490, { size: 10, family: 'mono', color: C.FAINT });

  // Sağ: VIO/LIO ve filtre vs smoother
  const R = { x: 840, y: 196, w: 716, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: withAlpha(C.GR, 0.26), r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'VIO / LIO HATTI VE FİLTRE–DÜZLEŞTİRİCİ FARKI', b);
  // pipeline
  const pipe = [['KAMERA / LİDAR', 'görüntü, nokta bulutu', C.CY], ['ÖZELLİK TAKİBİ', 'eşleşme, derinlik', b], ['IMU ÖN ENTEGRASYONU', 'Δt arası göreli hareket', a], ['FAKTÖR GRAFIĞI', 'MAP en iyileme', C.AM], ['HARİTA + POZ', 'döngü kapamalı', C.GR]];
  pipe.forEach(([t1, t2, col], i) => {
    const x = R.x + 22 + i * 136, y = R.y + 54;
    const on = Math.floor(mod(t / 1.1, 5)) === i;
    D.panel(ctx, x, y, 126, 74, { fill: on ? withAlpha(col, 0.14) : 'rgba(255,255,255,.03)', stroke: on ? withAlpha(col, 0.58) : 'rgba(255,255,255,.07)', r: 10 });
    D.text(ctx, t1, x + 63, y + 28, { size: 7.8, family: 'mono', weight: 600, color: col, align: 'center' });
    D.text(ctx, t2, x + 63, y + 50, { size: 7.6, family: 'mono', color: C.DIM, align: 'center' });
    if (i < 4) D.arrow(ctx, x + 128, y + 37, x + 134, y + 37, { color: 'rgba(255,255,255,.3)', lw: 1.4, head: 5 });
  });
  // karşılaştırma
  const rows = [
    ['', 'Kalman filtresi', 'Faktör grafiği'],
    ['Yön', 'İleri (özyinelemeli)', 'Toplu / kayan pencere'],
    ['Geçmiş düzeltme', 'Sınırlı', 'Döngü kapamayla tam'],
    ['Hesap', 'Her adımda sabit', 'Grafik büyür, seyrek çözüm'],
    ['Kullanım', 'Gerçek zamanlı kontrol', 'Harita, SLAM, çevrimdışı'],
  ];
  const tx = R.x + 22, ty = R.y + 156, cw = [150, 250, 260];
  rows.forEach((row, ri) => {
    let xx = tx;
    row.forEach((cell, ci) => {
      D.text(ctx, cell, xx, ty + ri * 38, { size: ri === 0 ? 9.4 : 10.2, family: 'mono', weight: ri === 0 ? 600 : ci === 0 ? 600 : 500, color: ri === 0 ? [C.DIM, C.CY, C.AM][ci] : ci === 0 ? '#f4f8fd' : 'rgba(222,234,248,.78)' });
      xx += cw[ci];
    });
    if (ri < rows.length - 1) D.line(ctx, tx, ty + ri * 38 + 14, R.x + R.w - 24, ty + ri * 38 + 14, { color: 'rgba(255,255,255,.06)', lw: 1 });
  });
  // alt not
  D.panel(ctx, R.x + 22, R.y + 372, R.w - 44, 112, { fill: withAlpha(b, 0.05), stroke: withAlpha(b, 0.22), r: 12 });
  D.text(ctx, 'IMU ÖN ENTEGRASYONU NEDEN ÖNEMLİ?', R.x + 38, R.y + 396, { size: 9.6, family: 'mono', weight: 600, color: b, ls: 0.5 });
  D.text(ctx, 'İki anahtar kare arasındaki yüzlerce IMU ölçümü tek bir göreli hareket faktörüne indirgenir.', R.x + 38, R.y + 424, { size: 10.4, family: 'body', color: 'rgba(220,232,247,.74)' });
  D.text(ctx, 'Grafikte düğüm başına yalnızca birkaç kenar kalır → gerçek zamanlı optimize edilebilir.', R.x + 38, R.y + 446, { size: 10.4, family: 'body', color: 'rgba(220,232,247,.74)' });
  D.text(ctx, 'Modern İHA, otonom araç ve haritalama sistemleri bu yüzden filtre + grafik düzleştirici kullanır.', R.x + 38, R.y + 468, { size: 9.8, family: 'mono', color: C.FAINT });
}

export function renderCh11(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
