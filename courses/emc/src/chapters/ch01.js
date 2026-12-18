// Bölüm 01 — EMI Kaynakları ve Kuplaj Yolları (5 sahne)
import * as D from '../engine/draw.js';
import * as H from './helpers.js';

const { clamp, lerp, withAlpha, mod, TAU, C } = H;

// ---------------------------------------------------------------------------
// Sahne 1 — İletim mi, Işıma mı?
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('İletim mi, Işıma mı?', 'Gürültü kurbana iki yoldan ulaşır: iletkenler boyunca iletim (150 kHz–30 MHz) ve havada dalga olarak ışıma (30 MHz üzeri).');

  // Cihaz ve kurban
  H.card(ctx, 110, 360, 250, 230, { fill: 'rgba(9,14,26,0.88)', stroke: withAlpha(accent, 0.45), lw: 1.8 });
  H.kicker(ctx, 132, 390, 'GÜRÜLTÜ KAYNAĞI', accent);
  D.text(ctx, 'Anahtarlamalı', 132, 432, { size: 22, family: 'display', weight: 600, color: '#f5f8fd' });
  D.text(ctx, 'güç kaynağı', 132, 458, { size: 22, family: 'display', weight: 600, color: '#f5f8fd' });
  D.text(ctx, 'dv/dt · di/dt', 132, 490, { size: 13, family: 'mono', weight: 600, color: accent2 });
  // içindeki anahtarlama dalgası
  D.plot(ctx, (s) => Math.sin(s * TAU * 3 + t * 5) > 0 ? 0.8 : -0.8, { x: 132, y: 538, w: 200, amp: 20, color: accent, lw: 2, samples: 120, glow: 6 });

  H.card(ctx, 1240, 360, 250, 230, { fill: 'rgba(9,14,26,0.88)', stroke: withAlpha(C.cyan, 0.45), lw: 1.8 });
  H.kicker(ctx, 1262, 390, 'KURBAN', C.cyan);
  D.text(ctx, 'Hassas sensör', 1262, 432, { size: 22, family: 'display', weight: 600, color: '#f5f8fd' });
  D.text(ctx, 've ADC girişi', 1262, 458, { size: 22, family: 'display', weight: 600, color: '#f5f8fd' });
  D.text(ctx, 'temiz sinyal ister', 1262, 490, { size: 12.5, family: 'mono', color: withAlpha(C.cyan, 0.85) });
  H.noiseWave(ctx, 1262, 538, 206, 20, t, { color: C.cyan, cycles: 2.2, noise: 0.06, lw: 2, glow: 6 });

  // ---- ÜST YOL: İLETİM ----
  const yA = 292;
  const ka = H.ep(u, 0.04, 0.18);
  D.text(ctx, 'İLETİM — kablolar ve iletkenler boyunca', 500, 218, { size: 15, family: 'mono', weight: 700, color: accent2, alpha: ka });
  D.text(ctx, '150 kHz – 30 MHz', 1170, 218, { size: 13, family: 'mono', weight: 600, color: withAlpha(accent2, 0.85 * ka), align: 'right' });
  // kablo demeti (iki iletken)
  const cablePath = (s) => [lerp(365, 1235, s), yA + Math.sin(s * Math.PI * 2) * 8];
  ctx.save(); ctx.globalAlpha = ka;
  D.line(ctx, 365, yA - 7, 1235, yA - 7, { color: withAlpha(accent, 0.55), lw: 3 });
  D.line(ctx, 365, yA + 7, 1235, yA + 7, { color: withAlpha(accent2, 0.55), lw: 3 });
  H.flow(ctx, (s) => [lerp(365, 1235, s), yA - 7], t, { count: 8, speed: 0.28, size: 4, color: accent });
  H.flow(ctx, (s) => [lerp(1235, 365, s), yA + 7], t, { count: 8, speed: 0.28, size: 4, color: accent2 });
  // iletim dalga etiketi
  D.plot(ctx, (s) => Math.sin(s * TAU * 9 - t * 7) * 0.5 * Math.exp(-Math.pow((s - 0.5) * 2.6, 2)), { x: 600, y: yA - 46, w: 400, amp: -16, color: withAlpha(accent2, 0.75), lw: 1.8, samples: 140 });
  ctx.restore();

  // ---- ALT YOL: IŞIMA ----
  const yB = 650;
  const kb = H.ep(u, 0.16, 0.32);
  // anten gibi kablo
  D.line(ctx, 365, 560, 365, yB, { color: withAlpha(accent, 0.6 * kb), lw: 3 });
  D.line(ctx, 1235, 560, 1235, yB, { color: withAlpha(C.cyan, 0.6 * kb), lw: 3 });
  // yayılan dalgalar
  for (let k = 0; k < 5; k++) {
    const ph = mod(t * 0.42 + k / 5, 1);
    const r = 30 + ph * 240;
    ctx.save(); ctx.globalAlpha = (1 - ph) * 0.55 * kb;
    ctx.strokeStyle = accent2; ctx.lineWidth = 2.4; ctx.shadowColor = accent2; ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.arc(365, yB, r, -0.62, 0.62); ctx.stroke();
    ctx.beginPath(); ctx.arc(1235, yB, r, Math.PI - 0.62, Math.PI + 0.62); ctx.stroke();
    ctx.restore();
  }
  // aradaki elektromanyetik dalga
  ctx.save(); ctx.globalAlpha = kb;
  for (let layer = 0; layer < 2; layer++) {
    D.plot(ctx, (s) => Math.sin(s * TAU * 7 - t * 5 + layer * 1.2) * Math.sin(Math.PI * s), {
      x: 500, y: yB - layer * 26, w: 600, amp: -24, color: layer ? withAlpha(C.cyan, 0.6) : accent2, lw: layer ? 1.8 : 2.6, samples: 160, glow: layer ? 0 : 10,
    });
  }
  H.flow(ctx, (s) => [lerp(430, 1170, s), yB - 42 + Math.sin(s * TAU * 7 - t * 5) * 16], t, { count: 6, speed: 0.2, size: 4, color: accent2, alpha: 0.8 });
  ctx.restore();
  D.text(ctx, 'IŞIMA — elektromanyetik dalga havada', 500, 762, { size: 15, family: 'mono', weight: 700, color: accent2, alpha: kb });
  D.text(ctx, '30 MHz üzeri baskın', 1170, 762, { size: 13, family: 'mono', weight: 600, color: withAlpha(accent2, 0.85 * kb), align: 'right' });
  D.text(ctx, '1 m kablo ≈ λ/3 @ 100 MHz → verimli anten', 800, yB + 52, { size: 12, family: 'mono', color: withAlpha(C.amber, 0.85 * kb), align: 'center' });

  // Frekans bandı özeti (alt)
  const kb2 = H.ep(u, 0.45, 0.6);
  H.card(ctx, 70, 796, 1460, 58, { fill: 'rgba(9,14,26,0.86)', stroke: 'rgba(255,255,255,0.1)', alpha: kb2, r: 14 });
  D.text(ctx, 'ÖLÇÜM BANTLARI', 94, 831, { size: 12, family: 'mono', weight: 700, color: C.amber, alpha: kb2 });
  const bands = [
    { x: 280, w: 280, l: 'İLETİM  150 kHz – 30 MHz', c: accent2 },
    { x: 580, w: 440, l: 'IŞIMA  30 MHz – 1 GHz', c: accent },
    { x: 1040, w: 440, l: 'IŞIMA  1 – 6 GHz (+ harmonikler)', c: C.violet },
  ];
  bands.forEach((b, i) => {
    D.roundRect(ctx, b.x, 818, b.w, 22, 8); ctx.fillStyle = withAlpha(b.c, 0.16 * kb2); ctx.fill();
    D.roundRect(ctx, b.x, 818, b.w * (0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.1 + i * 1.7), 2)), 22, 8); ctx.fillStyle = withAlpha(b.c, 0.28 * kb2); ctx.fill();
    D.text(ctx, b.l, b.x + b.w / 2, 834, { size: 11, family: 'mono', weight: 600, color: withAlpha('#f2f7fd', 0.9 * kb2), align: 'center', baseline: 'middle' });
  });
}

// ---------------------------------------------------------------------------
// Sahne 2 — Anahtarlama: Gürültünün Motoru
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Anahtarlama: Gürültünün Motoru', 'Hızlı gerilim değişimi (dv/dt) elektrik alan, hızlı akım değişimi (di/dt) manyetik alan üretir; dikdörtgen dalga yüzlerce harmonik taşır.');

  // SOL: anahtarlama dalgası + halka
  const L = { x: 70, y: 190, w: 760, h: 570 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'ANAHTARLAMA DALGASI — ZAMAN ALANI', accent);
  const gx = L.x + 48, gy = L.y + 96, gw = L.w - 96, gh = 168;
  D.line(ctx, gx, gy + gh / 2, gx + gw, gy + gh / 2, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  for (let i = 1; i < 8; i++) D.line(ctx, gx + (gw * i) / 8, gy, gx + (gw * i) / 8, gy + gh, { color: 'rgba(255,255,255,0.04)', lw: 1 });
  H.switchWave(ctx, gx, gy + gh / 2, gw, gh * 0.42, t, { color: accent, cycles: 3, ringing: 0.28, lw: 2.8, glow: 8, noise: 0.03 });
  // dv/dt teğet vurgusu
  const edgeX = gx + gw * (mod(-t * 0.7, 3) / 3);
  D.line(ctx, edgeX, gy + gh * 0.14, edgeX, gy + gh * 0.86, { color: withAlpha(accent2, 0.45), lw: 1.4, dash: [4, 5] });
  H.chip(ctx, L.x + 24, L.y + 84, 'dv/dt ↑', accent2, { size: 11.5 });
  H.chip(ctx, L.x + 136, L.y + 84, 'ringing', C.cyan, { size: 11.5 });
  // zaman ekseni etiketleri
  D.text(ctx, 't →', gx + gw, gy + gh + 22, { size: 11, family: 'mono', color: C.dim, align: 'right' });
  D.text(ctx, 'V', gx - 14, gy + 14, { size: 11, family: 'mono', color: C.dim, align: 'right' });

  // Anahtarlama döngüsü şeması (alt sol)
  H.kicker(ctx, L.x + 24, L.y + 324, 'AKIM HALKASI — di/dt VE PARAZİTİK ENDÜKTANS', accent2);
  const y0 = L.y + 424;
  H.box(ctx, L.x + 30, y0 - 34, 100, 68, 'V_IN', 'DC', accent2, { size: 16 });
  // üst hat: anahtar (MOSFET)
  D.line(ctx, L.x + 130, y0 - 26, L.x + 250, y0 - 26, { color: 'rgba(255,255,255,0.45)', lw: 2.4 });
  H.box(ctx, L.x + 250, y0 - 52, 96, 52, 'MOSFET', 'anahtar', accent, { size: 13 });
  D.line(ctx, L.x + 346, y0 - 26, L.x + 500, y0 - 26, { color: 'rgba(255,255,255,0.45)', lw: 2.4 });
  // bobin (yük)
  H.inductor(ctx, L.x + 392, y0 - 27, 76, 'L', accent2, { labelDy: -22 });
  // diyot / kapasite
  D.line(ctx, L.x + 500, y0 - 26, L.x + 500, y0 + 46, { color: 'rgba(255,255,255,0.45)', lw: 2.4 });
  H.capacitor(ctx, L.x + 500, y0 + 8, 'C_OUT', C.green, { horizontal: false, plate: 34 });
  D.line(ctx, L.x + 500, y0 + 24, L.x + 500, y0 + 46, { color: 'rgba(255,255,255,0.45)', lw: 2.4 });
  D.line(ctx, L.x + 500, y0 + 46, L.x + 30, y0 + 46, { color: 'rgba(255,255,255,0.45)', lw: 2.4 });
  D.line(ctx, L.x + 30, y0 + 46, L.x + 30, y0 + 34, { color: 'rgba(255,255,255,0.45)', lw: 2.4 });
  // parazitik endüktans işareti
  D.tag(ctx, L.x + 420, y0 - 66, 'L_loop (parazitik)', { color: C.cyan, bg: 'rgba(8,13,24,0.9)', border: withAlpha(C.cyan, 0.35), size: 10.5 });
  // akan akım (halka): döngü yolu
  const loopPath = (s) => {
    const seg = s * 4;
    if (seg < 1) return [lerp(L.x + 130, L.x + 500, seg), y0 - 26];
    if (seg < 2) return [L.x + 500, lerp(y0 - 26, y0 + 46, seg - 1)];
    if (seg < 3) return [lerp(L.x + 500, L.x + 30, seg - 2), y0 + 46];
    return [L.x + 30, lerp(y0 + 46, y0 - 26, seg - 3)];
  };
  H.flow(ctx, loopPath, t, { count: 8, speed: 0.3, size: 4.2, color: accent, fadeEnds: false });
  D.tag(ctx, L.x + 270, y0 - 24, 'i(t)', { color: accent, bg: 'rgba(8,13,24,0.9)', border: withAlpha(accent, 0.35), size: 10.5, align: 'center' });
  D.text(ctx, 'Küçük halka + hızlı kenar = güçlü manyetik alan ve ışıma', L.x + 250, y0 + 86, { size: 12, family: 'mono', color: C.dim, align: 'center' });

  // SAĞ: harmonik zarfı
  const R = { x: 860, y: 190, w: 670, h: 570 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'HARMONİK ZARFI — FREKANS ALANI', accent2);
  const gx2 = R.x + 52, gy2 = R.y + 92, gw2 = R.w - 92, gh2 = 230;
  H.logAxis(ctx, gx2, gy2, gw2, gh2, 1e5, 1e10, {
    ticks: [{ f: 1e5, l: '0,1' }, { f: 1e6, l: '1' }, { f: 1e7, l: '10' }, { f: 1e8, l: '100' }, { f: 1e9, l: '1 GHz' }, { f: 1e10, l: '10 GHz' }],
    yTicks: [{ v: 0, l: '0' }, { v: 30, l: '−30' }, { v: 60, l: '−60' }, { v: 90, l: '−90' }], yMax: 100, yMin: 0, yFmt: (v) => (v === 0 ? '0' : `−${v}`),
  });
  D.text(ctx, 'f (log)', gx2 + gw2, gy2 + gh2 + 22, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });
  // Zarf: anahtar frekansı 100 kHz, köşe 1/(π·tr): f1=10MHz (yavaş), f2=100MHz (hızlı) — iki eğri
  const env = (s, f1, f2, slope) => {
    const f = 1e5 * Math.pow(1e5, s);
    let db;
    if (f < f1) db = 10;
    else if (f < f2) db = 10 - 20 * Math.log10(f / f1);
    else db = 10 - 20 * Math.log10(f2 / f1) - slope * Math.log10(f / f2);
    return clamp((10 - db) / 100, 0.02, 0.98);
  };
  // yavaş kenar
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 100; i++) { const s = i / 100; const y = gy2 + gh2 - env(s, 1e7, 1e8, 40) * gh2; if (i === 0) ctx.moveTo(gx2, y); else ctx.lineTo(gx2 + s * gw2, y); }
  ctx.strokeStyle = withAlpha(C.cyan, 0.75); ctx.lineWidth = 2.2; ctx.setLineDash([7, 5]); ctx.stroke(); ctx.restore();
  // hızlı kenar (dolu + parlak)
  ctx.save(); ctx.beginPath(); ctx.moveTo(gx2, gy2 + gh2);
  for (let i = 0; i <= 100; i++) { const s = i / 100; const y = gy2 + gh2 - env(s, 3e7, 3e8, 40) * gh2; ctx.lineTo(gx2 + s * gw2, y); }
  ctx.lineTo(gx2 + gw2, gy2 + gh2); ctx.closePath();
  const fg = ctx.createLinearGradient(0, gy2, 0, gy2 + gh2); fg.addColorStop(0, withAlpha(accent, 0.28)); fg.addColorStop(1, withAlpha(accent2, 0.02)); ctx.fillStyle = fg; ctx.fill();
  ctx.beginPath();
  for (let i = 0; i <= 100; i++) { const s = i / 100; const y = gy2 + gh2 - env(s, 3e7, 3e8, 40) * gh2; if (i === 0) ctx.moveTo(gx2, y); else ctx.lineTo(gx2 + s * gw2, y); }
  ctx.strokeStyle = accent; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = accent; ctx.shadowBlur = 12; ctx.stroke(); ctx.restore();
  // harmonik çizgileri (animasyonlu titrek)
  const fx0 = 1e5;
  for (let k = 2; k <= 26; k++) {
    const f = fx0 * k * 3;
    if (f > 1e10) break;
    const s = Math.log10(f / 1e5) / 5;
    const y = gy2 + gh2 - env(s, 3e7, 3e8, 40) * gh2;
    const h = 10 + 26 * Math.abs(Math.sin(t * 2.2 + k * 1.3)) * env(s, 3e7, 3e8, 40);
    D.line(ctx, gx2 + s * gw2, gy2 + gh2, gx2 + s * gw2, gy2 + gh2 - h, { color: withAlpha(accent2, 0.45), lw: 1.6 });
  }
  // köşe frekansı işareti
  const kf = Math.log10(3e8 / 1e5) / 5;
  D.line(ctx, gx2 + kf * gw2, gy2, gx2 + kf * gw2, gy2 + gh2, { color: withAlpha(accent2, 0.5), lw: 1.4, dash: [4, 5] });
  D.text(ctx, 'köşe f ≈ 1/(π·t_r)', gx2 + kf * gw2 + 8, gy2 + 18, { size: 11, family: 'mono', weight: 600, color: accent2 });
  // lejant
  D.line(ctx, R.x + 26, R.y + 374, R.x + 52, R.y + 374, { color: accent, lw: 3 });
  D.text(ctx, 'hızlı kenar (GaN / SiC)', R.x + 60, R.y + 378, { size: 11.5, family: 'mono', color: 'rgba(230,240,252,0.85)' });
  D.line(ctx, R.x + 270, R.y + 374, R.x + 296, R.y + 374, { color: C.cyan, lw: 2.2, dash: [6, 4] });
  D.text(ctx, 'yavaş kenar', R.x + 304, R.y + 378, { size: 11.5, family: 'mono', color: 'rgba(230,240,252,0.85)' });

  // Alt kartlar
  H.card(ctx, R.x + 24, R.y + 404, R.w - 48, 142, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  H.kicker(ctx, R.x + 44, R.y + 432, 'ANAHTARLAMA SPEKTRUMU', accent2);
  const facts = [
    ['Temel frekans', 'f_sw'],
    ['Köşe frekansı', '1 / (π · t_r)'],
    ['Yüksek frekans eğimi', '−40 dB/dekad'],
  ];
  facts.forEach(([a, b], i) => {
    const xx = R.x + 44 + i * 200;
    D.text(ctx, a, xx, R.y + 468, { size: 11.5, family: 'body', weight: 600, color: C.soft });
    D.text(ctx, b, xx, R.y + 496, { size: 17, family: 'mono', weight: 600, color: i === 1 ? accent2 : '#f5f8fd' });
    D.roundRect(ctx, xx, R.y + 512, 170, 5, 2.5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    D.roundRect(ctx, xx, R.y + 512, 170 * (0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.3 + i * 2)), 2), 5, 2.5); ctx.fillStyle = [accent, accent2, C.cyan][i]; ctx.fill();
  });
  D.text(ctx, 'Kenar iki kat hızlanırsa köşe frekansı iki katına çıkar; yüksek frekanslara daha çok enerji taşınır.', R.x + 44, R.y + 536, { size: 11.2, family: 'mono', color: C.dim, maxWidth: R.w - 88 });

  H.strip(ctx, 70, 784, 1460, 'Gürültüyü kaynağında azaltmanın ilk yolu: kenarı gereğinden hızlı yapmamak ve akım halkasını küçültmek.', accent2, { alpha: H.ep(u, 0.45, 0.62) });
}

// ---------------------------------------------------------------------------
// Sahne 3 — Kapasitif Kuplaj: Elektrik Alanı
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Kapasitif Kuplaj: Elektrik Alanı', 'Yan yana iki iletken arasında kapasite vardır: C = ε·A/d. Gürültülü düğüm gerilim değiştirdikçe komşu devreye i = 2πf·C·V akıtır.');

  // Üst diyagram
  const P = { x: 70, y: 185, w: 1460, h: 330 };
  H.card(ctx, P.x, P.y, P.w, P.h);
  H.kicker(ctx, P.x + 24, P.y + 30, 'ELEKTRİK ALAN KUPLAJI — YAKIN ALAN', accent);
  const yA = P.y + 118, yB = P.y + 246;
  // gürültülü iletken A
  D.line(ctx, 220, yA, 1250, yA, { color: withAlpha(accent, 0.75), lw: 4 });
  D.text(ctx, 'Gürültülü düğüm (yüksek dv/dt)', 220, yA - 18, { size: 12.5, family: 'mono', weight: 600, color: accent });
  H.noiseWave(ctx, 330, yA - 54, 260, 16, t, { color: withAlpha(accent, 0.9), cycles: 3, noise: 0.02, lw: 2 });
  H.emitter(ctx, 200, yA, 7, accent, t, { reach: 36, rings: 3 });
  // kurban iletken B
  D.line(ctx, 420, yB, 1250, yB, { color: withAlpha(C.cyan, 0.75), lw: 3.4 });
  D.text(ctx, 'Kurban hat (yüksek empedans)', 420, yB + 30, { size: 12.5, family: 'mono', weight: 600, color: C.cyan });
  H.noiseWave(ctx, 600, yB + 18, 240, 12, t, { color: withAlpha(C.cyan, 0.85), cycles: 3, noise: 0.28, lw: 2 });
  // alan çizgileri (A → B), salınan
  for (let k = 0; k < 11; k++) {
    const fx = 380 + k * 74;
    const pulse = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(t * 3 + k * 0.7), 2);
    ctx.save(); ctx.globalAlpha = 0.25 + 0.6 * pulse; ctx.strokeStyle = accent2; ctx.lineWidth = 1.8;
    ctx.setLineDash([5, 6]); ctx.lineDashOffset = -t * 34;
    ctx.beginPath(); ctx.moveTo(fx, yA + 6); ctx.quadraticCurveTo(fx + 14, (yA + yB) / 2, fx, yB - 6); ctx.stroke();
    ctx.restore();
    // ok ucu
    D.polygon(ctx, [[fx, yB - 4], [fx - 5, yB - 16], [fx + 5, yB - 16]], { fill: withAlpha(accent2, 0.45 + 0.5 * pulse) });
  }
  // kapasite sembolü ve plaka vurgusu
  H.capacitor(ctx, 860, (yA + yB) / 2 + 18, '', accent2, { horizontal: true, plate: 44, gap: 10 });
  H.chip(ctx, 940, (yA + yB) / 2 + 18, 'C = ε₀·ε_r·A / d', accent2, { size: 12.5 });
  D.tag(ctx, 1120, yA + 4, 'dv/dt', accent, { size: 11.5 });
  // hareketli yük noktaları
  H.flow(ctx, (s) => [lerp(420, 1250, s), yB], t, { count: 5, speed: 0.22, size: 3.6, color: C.cyan, alpha: 0.85 });
  // A üzerindeki gerilim işaretleri
  for (let k = 0; k < 6; k++) {
    const px = 420 + k * 140;
    const ph = Math.sin(t * 3 + k * 1.2);
    D.text(ctx, ph > 0 ? '+' : '−', px, yA - 8, { size: 17, family: 'mono', weight: 700, color: withAlpha(accent, 0.85), align: 'center' });
  }

  // SOL ALT: formül ve örnek
  const L = { x: 70, y: 540, w: 700, h: 300 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'FORMÜL VE ÖRNEK', accent2);
  D.text(ctx, 'i_kuplaj = 2π · f · C · V', L.x + 24, L.y + 78, { size: 24, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.text(ctx, 'C = ε₀ · ε_r · A / d', L.x + 24, L.y + 112, { size: 17, family: 'mono', weight: 500, color: accent2 });
  const lines = [
    'A = 10 cm², d = 1 mm, ε_r = 4  →  C ≈ 35 pF',
    'f = 30 MHz, V = 24 V  →  i ≈ 160 mA (teorik üst sınır)',
    'f iki katına çıkarsa kuplaj akımı da iki katına çıkar.',
  ];
  lines.forEach((l, i) => {
    D.circle(ctx, L.x + 30, L.y + 152 + i * 28, 3, { fill: withAlpha(accent2, 0.8) });
    D.text(ctx, l, L.x + 42, L.y + 157 + i * 28, { size: 12.8, family: 'mono', color: C.soft });
  });
  D.paragraph(ctx, 'Kuplaj gerilim kaynağı gibi değil, akım kaynağı gibi davranır: kurban devrenin empedansı yüksekse gürültü gerilimi büyür. Bu yüzden yüksek empedanslı sensör ve ADC girişleri en kırılgan noktalardır.', L.x + 24, L.y + 240, L.w - 48, { size: 12.4, weight: 500, color: C.dim, lh: 1.48, maxLines: 2 });

  // SAĞ ALT: kuplaj akımı – frekans grafiği
  const R = { x: 800, y: 540, w: 730, h: 300 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'KUPLE EDİLEN AKIM — +20 dB / DEKAD', accent);
  const gx = R.x + 60, gy = R.y + 62, gw = 380, gh = 180;
  H.logAxis(ctx, gx, gy, gw, gh, 1e5, 1e8, { ticks: [{ f: 1e5, l: '0,1' }, { f: 1e6, l: '1' }, { f: 1e7, l: '10' }, { f: 1e8, l: '100 MHz' }], yTicks: [{ v: 0, l: '1' }, { v: 50, l: '10' }, { v: 100, l: '100' }], yMax: 100, yMin: 0 });
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 60; i++) { const s = i / 60; const y = gy + gh - clamp((s * 100) / 100, 0, 1) * gh; if (i === 0) ctx.moveTo(gx, y); else ctx.lineTo(gx + s * gw, y); }
  ctx.strokeStyle = accent2; ctx.lineWidth = 3; ctx.shadowColor = accent2; ctx.shadowBlur = 12; ctx.stroke(); ctx.restore();
  const mu = mod(t * 0.1, 1);
  D.glowDot(ctx, gx + mu * gw, gy + gh - mu * gh, 6, '#fff', 18, 1);
  D.text(ctx, 'i (mA)', gx + 4, gy - 8, { size: 10.5, family: 'mono', color: C.dim });
  // Azaltma yolları
  const fixes = [['Mesafe ↑', 'C ↓'], ['Ekran', 'E alanı kes'], ['dv/dt ↓', 'kaynak yumuşak'], ['Alan ↓', 'A küçült']];
  fixes.forEach(([a, b], i) => {
    const fx = R.x + 468, fy = R.y + 66 + i * 46;
    H.card(ctx, fx, fy, 238, 38, { fill: 'rgba(255,255,255,0.035)', stroke: withAlpha(C.green, 0.22), r: 10 });
    D.text(ctx, a, fx + 12, fy + 24, { size: 12.2, family: 'mono', weight: 700, color: C.green });
    D.text(ctx, b, fx + 226, fy + 24, { size: 11.2, family: 'mono', color: C.dim, align: 'right' });
    // ilerleme vurgusu
    D.roundRect(ctx, fx + 12, fy + 30, 214, 3, 1.5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, fx + 12, fy + 30, 214 * (0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.1 + i * 1.5), 2)), 3, 1.5); ctx.fillStyle = withAlpha(C.green, 0.75); ctx.fill();
  });
}

// ---------------------------------------------------------------------------
// Sahne 4 — Endüktif Kuplaj: Manyetik Alan
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Endüktif Kuplaj: Manyetik Alan', 'Değişen akım çevresinde manyetik alan doğurur; yakındaki halkada V = −M·di/dt endüklenir. Yüksek akım, hızlı anahtarlama ve büyük halka alanı riski büyütür.');

  const P = { x: 70, y: 185, w: 1460, h: 350 };
  H.card(ctx, P.x, P.y, P.w, P.h);
  H.kicker(ctx, P.x + 24, P.y + 30, 'MANYETİK ALAN KUPLAJI — KAYNAK HALKASI → KURBAN HALKASI', accent2);

  // Kaynak halkası (sol)
  const sx = 170, sy = 330, sw = 260, sh = 120;
  D.roundRect(ctx, sx, sy, sw, sh, 18); ctx.fillStyle = withAlpha(accent, 0.06); ctx.fill();
  ctx.save(); ctx.strokeStyle = accent; ctx.lineWidth = 4; ctx.shadowColor = accent; ctx.shadowBlur = 14; ctx.strokeRect(sx, sy, sw, sh); ctx.restore();
  H.box(ctx, sx + 16, sy + 36, 86, 48, 'SÜRÜCÜ', 'inverter', accent, { size: 12, subSize: 9 });
  H.box(ctx, sx + sw - 102, sy + 36, 86, 48, 'MOTOR', 'yük', accent2, { size: 12, subSize: 9 });
  D.line(ctx, sx + 102, sy + 60, sx + sw - 102, sy + 60, { color: 'rgba(255,255,255,0.4)', lw: 2.4 });
  const loopP = (s) => {
    const seg = s * 4;
    if (seg < 1) return [lerp(sx, sx + sw, seg), sy];
    if (seg < 2) return [sx + sw, lerp(sy, sy + sh, seg - 1)];
    if (seg < 3) return [lerp(sx + sw, sx, seg - 2), sy + sh];
    return [sx, lerp(sy + sh, sy, seg - 3)];
  };
  H.flow(ctx, loopP, t, { count: 10, speed: 0.32, size: 4.4, color: accent, fadeEnds: false });
  D.tag(ctx, sx + sw / 2, sy - 16, 'di/dt büyük · yüksek akım', accent, { size: 11.5, align: 'center' });

  // Manyetik alan çizgileri (animasyonlu genişleyen elipsler)
  for (let k = 0; k < 4; k++) {
    const ph = mod(t * 0.45 + k / 4, 1);
    ctx.save(); ctx.globalAlpha = (1 - ph) * 0.5;
    ctx.strokeStyle = accent2; ctx.lineWidth = 1.8; ctx.setLineDash([5, 6]); ctx.lineDashOffset = -t * 20;
    ctx.beginPath(); ctx.ellipse(sx + sw / 2, sy + sh / 2, sw * (0.55 + ph * 0.75), sh * (0.65 + ph * 1.4), 0, 0, TAU); ctx.stroke(); ctx.restore();
  }
  H.fieldDots(ctx, sx + 40, sy + sh + 54, sw - 80, 44, t, { cols: 5, rows: 1, col: accent2, alpha: 0.55, r: 4.2 });

  // Kurban halkası (sağ)
  const vx = 960, vy = 292, vw = 390, vh = 170;
  D.roundRect(ctx, vx, vy, vw, vh, 18); ctx.fillStyle = withAlpha(C.cyan, 0.05); ctx.fill();
  ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 3.4; ctx.strokeRect(vx, vy, vw, vh); ctx.restore();
  H.box(ctx, vx + 18, vy + 58, 96, 54, 'SENSÖR', 'yüksek Z', C.cyan, { size: 12, subSize: 9 });
  H.box(ctx, vx + vw - 116, vy + 58, 96, 54, 'ADC', 'giriş', C.cyan, { size: 12, subSize: 9 });
  D.line(ctx, vx + 114, vy + 85, vx + vw - 116, vy + 85, { color: 'rgba(255,255,255,0.4)', lw: 2.2 });
  // endüklenen gürültü (kurban hattında)
  H.noiseWave(ctx, vx + 124, vy + 60, vw - 250, 13, t, { color: C.cyan, cycles: 5, noise: 0.35, lw: 2, glow: 6 });
  D.text(ctx, 'Kurban halkası: sinyal + endüklenen gürültü', vx + vw / 2, vy + vh + 26, { size: 12.5, family: 'mono', weight: 600, color: C.cyan, align: 'center' });
  D.tag(ctx, vx + vw / 2, vy - 16, 'V = −M · di/dt', C.cyan, { size: 13, align: 'center' });

  // Alan çizgileri kaynaktan kurbana akan oklar
  for (let k = 0; k < 4; k++) {
    const yy = 300 + k * 42;
    ctx.save(); ctx.globalAlpha = 0.35; ctx.strokeStyle = withAlpha(accent2, 0.55); ctx.lineWidth = 1.6; ctx.setLineDash([4, 6]);
    ctx.beginPath(); ctx.moveTo(sx + sw + 12, 390); ctx.bezierCurveTo(640, yy, 800, yy, vx - 14, 378); ctx.stroke(); ctx.restore();
  }
  H.flow(ctx, (s) => {
    const mt = 1 - s;
    const p0 = [sx + sw + 12, 390], p1 = [640, 330], p2 = [800, 330], p3 = [vx - 14, 378];
    return [mt ** 3 * p0[0] + 3 * mt * mt * s * p1[0] + 3 * mt * s * s * p2[0] + s ** 3 * p3[0], mt ** 3 * p0[1] + 3 * mt * mt * s * p1[1] + 3 * mt * s * s * p2[1] + s ** 3 * p3[1]];
  }, t, { count: 5, speed: 0.18, size: 3.8, color: accent2, alpha: 0.85 });

  // Alt sol: formül + örnek
  const L = { x: 70, y: 560, w: 700, h: 280 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'FORMÜL VE ÖRNEK', accent2);
  D.text(ctx, 'V = −M · di/dt', L.x + 24, L.y + 82, { size: 30, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.paragraph(ctx, 'Karşılıklı endüktans M; iki halka arasındaki geometriye ve mesafeye bağlıdır. Manyetik alan metalleri kolayca geçtiği için ince metal ekran düşük frekansta işe yaramaz.', L.x + 24, L.y + 118, L.w - 48, { size: 12.8, weight: 500, color: C.soft, lh: 1.5, maxLines: 2 });
  const rows = [
    ['Kaynak akımı', '10 A tepe, 100 kHz, 50 ns kenar → di/dt = 2×10⁸ A/s'],
    ['M = 10 nH', 'V_endüklenen = 10 nH × 2×10⁸ A/s = 2 V'],
    ['Çare', 'mesafe ↑, halka alanı ↓, burgu, dik yönlendirme'],
  ];
  rows.forEach(([a, b], i) => {
    D.text(ctx, a, L.x + 24, L.y + 188 + i * 28, { size: 12.2, family: 'mono', weight: 700, color: i === 2 ? C.green : accent2 });
    D.text(ctx, b, L.x + 168, L.y + 188 + i * 28, { size: 12.2, family: 'mono', color: C.soft, maxWidth: L.w - 192 });
  });

  // Alt sağ: M'ye göre endüklenen gerilim (bar chart animasyonlu)
  const R = { x: 800, y: 560, w: 730, h: 280 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'ENDÜKLENEN GERİLİM — M VE di/dt İLE DOĞRU ORANTILI', accent);
  const bars = [
    { l: '1 nH', v: 0.2, c: C.green }, { l: '10 nH', v: 2.0, c: accent2 }, { l: '100 nH', v: 20, c: accent }, { l: '1 µH', v: 200, c: C.red },
  ];
  const bx0 = R.x + 76, bw = 430, bhh = 132, by0 = R.y + 66, baseY = by0 + bhh;
  D.line(ctx, bx0, baseY, bx0 + bw + 20, baseY, { color: 'rgba(255,255,255,0.2)', lw: 1.4 });
  bars.forEach((b, i) => {
    const x = bx0 + 16 + i * 108;
    const h = (Math.log10(b.v * 5 + 10) / Math.log10(1000)) * bhh * (0.9 + 0.1 * Math.sin(t * 2 + i * 1.4));
    ctx.save(); ctx.shadowColor = b.c; ctx.shadowBlur = 12;
    D.roundRect(ctx, x, baseY - h, 54, h, 7); ctx.fillStyle = withAlpha(b.c, 0.82); ctx.fill(); ctx.restore();
    D.text(ctx, b.v >= 1 ? `${b.v} V` : `${b.v * 1000} mV`, x + 27, baseY - h - 9, { size: 11.5, family: 'mono', weight: 600, color: b.c, align: 'center' });
    D.text(ctx, b.l, x + 27, baseY + 20, { size: 11.5, family: 'mono', color: C.soft, align: 'center' });
    D.roundRect(ctx, x + 10, baseY + 28, 34, 3, 1.5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  });
  D.text(ctx, 'di/dt = 2×10⁸ A/s için V = M·di/dt', bx0 + bw + 20, baseY + 20, { size: 10.2, family: 'mono', color: C.dim, align: 'right' });
  H.chip(ctx, R.x + 548, R.y + 96, 'M ↓ = mesafe ↑', C.green, { size: 11 });
  H.chip(ctx, R.x + 548, R.y + 140, 'halka alanı ↓', C.green, { size: 11 });
  H.chip(ctx, R.x + 548, R.y + 184, 'burgu + dik geçiş', C.green, { size: 11 });
}

// ---------------------------------------------------------------------------
// Sahne 5 — Ortak Mod ve Diferansiyel Mod
// ---------------------------------------------------------------------------
function scene5(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Ortak Mod ve Diferansiyel Mod', 'Diferansiyel akım gidiş-dönüş iletkenlerinde zıt yönde akar ve alanları söner; ortak mod akım tüm iletkenlerde aynı yöndedir ve kabloyu antene çevirir.');

  // SOL: DM
  const L = { x: 70, y: 190, w: 700, h: 560 };
  H.card(ctx, L.x, L.y, L.w, L.h, { stroke: withAlpha(C.cyan, 0.25) });
  H.kicker(ctx, L.x + 24, L.y + 32, 'DİFERANSİYEL MOD (DM)', C.cyan);
  D.text(ctx, 'gidiş + dönüş aynı halkada', L.x + 24, L.y + 58, { size: 13, family: 'mono', color: C.dim });
  const dx0 = L.x + 130, dx1 = L.x + L.w - 70, dyA = L.y + 170, dyB = L.y + 236;
  H.box(ctx, L.x + 30, L.y + 150, 88, 106, 'KAYNAK', 'DM', C.cyan, { size: 13, subSize: 9.5 });
  H.box(ctx, dx1 + 2, L.y + 150, 82, 106, 'YÜK', '50 Ω', C.cyan, { size: 13, subSize: 9.5 });
  D.line(ctx, dx0, dyA, dx1, dyA, { color: withAlpha(C.cyan, 0.7), lw: 3.4 });
  D.line(ctx, dx0, dyB, dx1, dyB, { color: withAlpha(accent2, 0.7), lw: 3.4 });
  // alan halkaları (küçük, birbirini söndüren)
  for (let k = 0; k < 5; k++) {
    const cx = dx0 + 90 + k * 92;
    const ph = mod(t * 0.5 + k / 5, 1);
    ctx.save(); ctx.globalAlpha = 0.2 + 0.3 * (1 - ph);
    ctx.strokeStyle = withAlpha(C.cyan, 0.7); ctx.lineWidth = 1.6;
    for (const sgn of [-1, 1]) {
      ctx.beginPath(); ctx.ellipse(cx, (dyA + dyB) / 2, 14 + ph * 10, 12 + ph * 8, 0, 0, TAU); ctx.stroke();
      break;
    }
    ctx.restore();
    ctx.save(); ctx.globalAlpha = 0.15 + 0.3 * (1 - ph); ctx.strokeStyle = withAlpha(accent2, 0.7); ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(cx, (dyA + dyB) / 2, 10 + ph * 8, 9 + ph * 6, 0, 0, TAU); ctx.stroke(); ctx.restore();
  }
  H.flow(ctx, (s) => [lerp(dx0, dx1, s), dyA], t, { count: 7, speed: 0.26, size: 4.2, color: C.cyan });
  H.flow(ctx, (s) => [lerp(dx1, dx0, s), dyB], t, { count: 7, speed: 0.26, size: 4.2, color: accent2 });
  D.text(ctx, 'i_A = +i', dx0 + 40, dyA - 16, { size: 12, family: 'mono', weight: 600, color: C.cyan });
  D.text(ctx, 'i_B = −i', dx0 + 40, dyB + 26, { size: 12, family: 'mono', weight: 600, color: accent2 });
  // net alan göstergesi
  H.card(ctx, L.x + 24, L.y + 310, L.w - 48, 100, { fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(C.cyan, 0.2), r: 13 });
  D.text(ctx, 'Net manyetik alan', L.x + 44, L.y + 342, { size: 12.5, family: 'body', weight: 600, color: C.soft });
  D.text(ctx, '≈ sıfır (alanlar zıt yönlü)', L.x + 44, L.y + 372, { size: 16, family: 'display', weight: 600, color: C.green });
  D.text(ctx, 'küçük halka · düşük ışıma', L.x + L.w - 44, L.y + 372, { size: 12, family: 'mono', color: C.dim, align: 'right' });
  D.paragraph(ctx, 'Diferansiyel mod, sinyalin kendi doğal modudur. Yüksek hızlı hatlar, Ethernet, CAN ve RS-485 bu modda çalışır; burgu ve yakın dönüş yolu ışımayı düşük tutar.', L.x + 24, L.y + 444, L.w - 48, { size: 12.6, weight: 500, color: C.soft, lh: 1.5, maxLines: 3 });
  H.chip(ctx, L.x + 24, L.y + 520, 'küçük halka', C.cyan, { size: 11.5 });

  // SAĞ: CM
  const R = { x: 830, y: 190, w: 700, h: 560 };
  H.card(ctx, R.x, R.y, R.w, R.h, { stroke: withAlpha(accent, 0.28) });
  H.kicker(ctx, R.x + 24, R.y + 32, 'ORTAK MOD (CM)', accent);
  D.text(ctx, 'tüm iletkenler aynı yönde, dönüş toprak/şasi', R.x + 24, R.y + 58, { size: 13, family: 'mono', color: C.dim });
  const cx0 = R.x + 120, cx1 = R.x + R.w - 80, cyA = R.y + 170, cyB = R.y + 222, cyG = R.y + 300;
  H.box(ctx, R.x + 28, R.y + 150, 86, 106, 'KAYNAK', 'CM', accent, { size: 13, subSize: 9.5 });
  H.box(ctx, cx1 + 2, R.y + 150, 74, 106, 'YÜK', 'şasi', accent, { size: 13, subSize: 9.5 });
  D.line(ctx, cx0, cyA, cx1, cyA, { color: withAlpha(accent, 0.7), lw: 3.4 });
  D.line(ctx, cx0, cyB, cx1, cyB, { color: withAlpha(accent, 0.7), lw: 3.4 });
  D.line(ctx, cx0, cyG, cx1, cyG, { color: 'rgba(255,255,255,0.3)', lw: 2.2, dash: [6, 5] });
  D.text(ctx, 'şasi / toprak dönüşü', cx1, cyG + 24, { size: 11, family: 'mono', color: C.dim, align: 'right' });
  H.flow(ctx, (s) => [lerp(cx0, cx1, s), cyA], t, { count: 7, speed: 0.28, size: 4.2, color: accent });
  H.flow(ctx, (s) => [lerp(cx0, cx1, s), cyB], t, { count: 7, speed: 0.28, size: 4.2, color: accent });
  H.flow(ctx, (s) => [lerp(cx1, cx0, s), cyG], t, { count: 5, speed: 0.2, size: 3.6, color: accent2, alpha: 0.75 });
  D.text(ctx, 'i_A = +i_cm', cx0 + 16, cyA - 16, { size: 12, family: 'mono', weight: 600, color: accent });
  D.text(ctx, 'i_B = +i_cm', cx0 + 16, cyB - 12, { size: 12, family: 'mono', weight: 600, color: accent });
  // anten yayları
  for (let k = 0; k < 4; k++) {
    const ph = mod(t * 0.5 + k / 4, 1);
    const rr = 26 + ph * 92;
    ctx.save(); ctx.globalAlpha = (1 - ph) * 0.6; ctx.strokeStyle = accent; ctx.lineWidth = 2.4; ctx.shadowColor = accent; ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.arc((cx0 + cx1) / 2, cyB + 10, rr, -0.7, 0.7); ctx.stroke();
    ctx.beginPath(); ctx.arc((cx0 + cx1) / 2, cyB + 10, rr, Math.PI - 0.7, Math.PI + 0.7); ctx.stroke();
    ctx.restore();
  }
  // net alan göstergesi
  H.card(ctx, R.x + 24, R.y + 350, R.w - 48, 86, { fill: withAlpha(accent, 0.06), stroke: withAlpha(accent, 0.28), r: 13 });
  D.text(ctx, 'Net manyetik alan', R.x + 44, R.y + 380, { size: 12.5, family: 'body', weight: 600, color: C.soft });
  D.text(ctx, 'kuvvetli (alanlar toplanır)', R.x + 44, R.y + 410, { size: 16, family: 'display', weight: 600, color: accent });
  D.text(ctx, 'kablo = monopol anten', R.x + R.w - 44, R.y + 410, { size: 12, family: 'mono', color: C.dim, align: 'right' });
  D.paragraph(ctx, 'Ortak mod, çoğu zaman istenmeyen dönüşümlerle (simetri bozulması, ekran sonlandırma hatası, yüksek dv/dt) doğar. Aynı akım genliğinde diferansiyel moda göre tipik olarak sekiz kat daha fazla ışır.', R.x + 24, R.y + 464, R.w - 48, { size: 12.6, weight: 500, color: C.soft, lh: 1.5, maxLines: 3 });
  H.chip(ctx, R.x + 24, R.y + 520, 'birkaç µA limit aşabilir', accent, { size: 11.5 });

  H.strip(ctx, 70, 784, 1460, 'Teşhisin ilk sorusu: gürültü hangi modda? Filtre, ferrit ve ekran sonlandırma bu cevaba göre seçilir.', accent2, { alpha: H.ep(u, 0.45, 0.62) });
}

export function renderCh01(E) {
  E.backdrop();
  [scene1, scene2, scene3, scene4, scene5][Math.min(4, E.sc)](E);
}
