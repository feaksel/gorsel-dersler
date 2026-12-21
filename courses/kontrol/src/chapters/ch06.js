// Bölüm 06 — PID Denetleyici (5 sahne)
import * as K from './kit.js';
const D = K.draw;
const { TAU, clamp, lerp, withAlpha, mod, ep, fmt, panel, pTitle, chip, formula, chart, series, area, refY, refX, cursor, flow, block, sumNode, head, photo, rk4 } = K;

// --- Ortak: FOPDT + PID hızlı simülasyon (Z-N vs AMIGO vb. için) ------------------
function simFopdt({ kp = 1, ki = 0, kd = 0, n = 10, K = 2.4, T = 0.42, L = 0.11, tEnd = 6, h = 0.003, sp = 1, aw = true }) {
  const dn = Math.max(1, Math.round(L / h)); const buf = new Array(dn).fill(0); let bi = 0;
  const Tf = 0.25 / n, Tt = 0.2, UMAX = 2.5;
  const ts = [], ys = [], us = [];
  let x = [0, 0, 0]; // y, I, fd
  const f = (t, s, ud) => {
    const [y, I, fd] = s; const e = sp - y; const raw = kp * e + I - kd * fd;
    const sat = clamp(raw, -UMAX, UMAX);
    const dy = (-y + K * ud) / T;
    const dI = ki * e + (aw ? (sat - raw) / Tt : 0);
    const dfd = (y - fd) / Tf;
    return [dy, dI, dfd];
  };
  const steps = Math.round(tEnd / h);
  for (let i = 0; i <= steps; i++) {
    const t = i * h; ts.push(t); ys.push(x[0]);
    const e = sp - x[0]; const raw = kp * e + x[1] - kd * x[2]; const sat = clamp(raw, -UMAX, UMAX); us.push(sat);
    const ud = buf[bi]; buf[bi] = sat; bi = (bi + 1) % dn;
    const k1 = f(t, x, ud); const x2 = x.map((v, q) => v + h / 2 * k1[q]); const k2 = f(t + h / 2, x2, ud);
    const x3 = x.map((v, q) => v + h / 2 * k2[q]); const k3 = f(t + h / 2, x3, ud); const x4 = x.map((v, q) => v + h * k3[q]); const k4 = f(t + h, x4, ud);
    x = x.map((v, q) => v + h / 6 * (k1[q] + 2 * k2[q] + 2 * k3[q] + k4[q]));
  }
  return { ts, ys, us };
}
const ZN = { kp: 1.2 / (2.4 * 0.11) * 0.42, ki: 0, kd: 0 };
ZN.kp = 1.2 * 0.42 / (2.4 * 0.11); ZN.ki = ZN.kp / (2 * 0.11); ZN.kd = ZN.kp * 0.5 * 0.11; // 1.909, 8.68, 0.105
const AMIGO = (() => {
  const Kp = 1 / 2.4 * (0.2 + 0.45 * 0.42 / 0.11);
  const Ti = (0.4 * 0.11 + 0.8 * 0.42) / (0.11 + 0.1 * 0.42) * 0.11;
  const Td = 0.5 * 0.11 * 0.42 / (0.3 * 0.11 + 0.42);
  return { kp: Kp, ki: Kp / Ti, kd: Kp * Td, Ti, Td };
})();
const SIM_ZN = simFopdt({ ...ZN, n: 10, aw: true });
const SIM_AM = simFopdt({ ...AMIGO, n: 10, aw: true });
const SIM_NOAW = simFopdt({ kp: 1.91, ki: 8.68, kd: 0.105, n: 10, aw: false, tEnd: 6 });
const SIM_AW = simFopdt({ kp: 1.91, ki: 8.68, kd: 0.105, n: 10, aw: true, tEnd: 6 });

// ---------------------------------------------------------------------------
function pControl(E) {
  head(E, 'P: Şimdiki Hata', 'u(t) = Kp · e(t). Kazanç büyürse sistem hızlanır ve kalıcı hata küçülür; ama aşma ve salınım eğilimi artar.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // G(s) = 1/(s+1), unity P feedback → y∞ = Kp/(1+Kp), τcl = 1/(1+Kp)
  const kAnim = 0.6 * Math.pow(15, 0.5 + 0.5 * Math.sin(E.clock * 0.36 - 0.8)); // 0.6..9
  const g = chart(E, { x: 80, y: 180, w: 650, h: 430, xMin: 0, xMax: 3, yMin: 0, yMax: 1.12, xTicks: 6, yTicks: 5, title: 'KAPALI ÇEVRİM BASAMAK CEVABI — G(s)=1/(s+1)', xLabel: 'zaman (sn)', yLabel: 'y(t)', padT: 48, padB: 52, fmtX: (v) => fmt(v, 1), fmtY: (v) => fmt(v, 1) });
  refY(E, g, 1.0, 'rgba(255,255,255,0.4)', 'hedef 1,0', { dash: [5, 7], right: true });
  const resp = (kp) => { const pts = []; for (let t = 0; t <= 3; t += 0.02) pts.push([t, kp / (1 + kp) * (1 - Math.exp(-(1 + kp) * t))]); return pts; };
  [[0.6, withAlpha(a2, 0.5), 'Kp = 0,6'], [2, withAlpha(a, 0.6), 'Kp = 2'], [9, withAlpha(good, 0.55), 'Kp = 9']].forEach(([kp, col]) => {
    const pts = resp(kp); series(E, g, pts, col, { lw: 2.6, dash: [8, 6] });
    D.circle(c, g.mx(3), g.my(kp / (1 + kp)), 6, { fill: '#0a1220', stroke: col, lw: 2.4 });
  });
  // canlı Kp eğrisi
  const live = resp(kAnim);
  area(E, g, live, a, { alpha: 0.12 });
  series(E, g, live, '#ffffff', { lw: 3.8, glow: 14 });
  const tc = mod(E.clock * 0.42, 1) * 3;
  cursor(E, g, tc, [{ fn: (x) => kAnim / (1 + kAnim) * (1 - Math.exp(-(1 + kAnim) * x)), color: '#ffffff', clamp: [0, 1.12] }], { color: a2, label: `Kp = ${fmt(kAnim, 2)} · t = ${fmt(tc, 2)}` });
  // kalıcı hata oku
  const yss = kAnim / (1 + kAnim);
  D.arrow(c, g.mx(2.82), g.my(1), g.mx(2.82), g.my(yss), { color: bad, lw: 2.8, head: 11 });
  D.text(c, `ess = ${fmt(1 - yss, 3)}`, g.mx(2.78), g.my((1 + yss) / 2) - 8, { size: 15.5, family: 'mono', weight: 600, color: bad, align: 'right' });

  // ---- SOL SAĞ: tarihsel fotoğraf (Sperry otopilotu)
  photo(E, 'img/history/sperry-factory.webp', 748, 180, 232, 300, { badge: 'SPERRY · OTOPİLOT', caption: 'Sperry Gyroscope fabrikası, Brooklyn · Wikimedia Commons', alignY: 0.42, accent: a2 });
  panel(E, 748, 492, 232, 118);
  pTitle(E, 770, 517, 'NEDEN PID?', a2, { size: 13.5 });
  D.paragraph(c, 'Sperry’nin 1914 otopilotu yönü oransal geri beslemeyle tutuyordu; salınıma türev, kalıcı hataya integral çare oldu.', 770, 541, 192, { size: 12.6, weight: 500, color: 'rgba(220,232,248,0.84)', lh: 1.4, maxLines: 4 });

  // ---- SAĞ ÜST: oransal yasa
  const rx = 1004, rw = 516;
  panel(E, rx, 180, rw, 216);
  pTitle(E, rx + 22, 212, 'ORANSAL DENETİM YASASI', a);
  formula(E, 'u(t) = Kp · e(t)', rx + 24, 272, { size: 38, color: '#f6f9fe' });
  formula(E, 'ess = 1 / (1 + Kp)   (birim DC kazanç)', rx + 24, 326, { size: 21, color: withAlpha(a2, 0.95) });
  D.panel(c, rx + 22, 348, rw - 44, 36, { fill: withAlpha(bad, 0.09), stroke: withAlpha(bad, 0.34), r: 10 });
  D.text(c, `Kp = ${fmt(kAnim, 2)} → kalıcı hata = ${fmt(1 / (1 + kAnim), 3)}  (hata hiç sıfırlanmaz)`, rx + 36, 373, { size: 15.5, family: 'mono', weight: 600, color: '#ffd6d2' });

  // ---- SAĞ ORTA: artı / eksi
  panel(E, rx, 412, rw, 200);
  pTitle(E, rx + 22, 444, 'Kp ↑ NE GETİRİR?', good);
  const plus = ['Hızlanır (τcl = 1/(1+Kp))', 'Kalıcı hata küçülür', 'Bozucuya tepki çevikleşir'];
  const minus = ['Aşma ve salınım artar', 'Faz marjı azalır', 'Gürültü/doyum riski büyür'];
  plus.forEach((p, i) => { K.tick(E, rx + 36, 476 + i * 32, true, good); D.text(c, p, rx + 58, 482 + i * 32, { size: 15, weight: 500, color: 'rgba(226,238,252,0.88)' }); });
  minus.forEach((p, i) => { K.tick(E, rx + 284, 476 + i * 32, false, bad); D.text(c, p, rx + 304, 482 + i * 32, { size: 15, weight: 500, color: 'rgba(226,238,252,0.88)' }); });

  // ---- SAĞ ALT: sonuç
  panel(E, rx, 628, rw, 120);
  D.paragraph(c, 'Oransal denetim bir “güçlendirilmiş hata”dır: hata varken iter, hata sıfırlanınca durur. Bu yüzden tek başına kalıcı hatayı silmek için Kp → ∞ ister; o da kararlılığı bozar.', rx + 22, 662, rw - 44, { size: 15, weight: 500, color: 'rgba(218,231,247,0.8)', lh: 1.5, maxLines: 3 });
  D.text(c, 'Çözüm: geçmişi biriktirmek → integral.', rx + 22, 728, { size: 16.5, family: 'display', weight: 600, color: a2 });
}

// ---------------------------------------------------------------------------
function iControl(E) {
  head(E, 'I: Geçmişin Birikimi', 'Ki ∫e dt. Küçük ama sürekli hata birikir ve sonunda sistemi harekete geçirir; basamak referansta kalıcı hatayı sıfırlar.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // G(s)=1/(s+1), Kp=1, Ki canlı 0.2..5 ; kapalı çevrim: s²+2s+(1+Ki) → y(t) ikinci mertebe
  const Ki = 0.15 + 4.6 * (0.5 + 0.5 * Math.sin(E.clock * 0.32 - 0.8));
  const g = chart(E, { x: 80, y: 180, w: 900, h: 420, xMin: 0, xMax: 8, yMin: 0, yMax: 1.6, xTicks: 8, yTicks: 4, title: 'PI DENETİM: Kp = 1 sabit, Ki canlı — G(s)=1/(s+1)', xLabel: 'zaman (sn)', yLabel: 'y(t)', padT: 48, padB: 52, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  refY(E, g, 1.0, 'rgba(255,255,255,0.4)', 'hedef 1,0', { dash: [5, 7], right: true });
  // Ki=0 eğrisi (kalıcı hata 0.5)
  const zeroPts = []; for (let t = 0; t <= 8; t += 0.04) zeroPts.push([t, 0.5 * (1 - Math.exp(-2 * t))]);
  series(E, g, zeroPts, withAlpha(bad, 0.7), { lw: 2.8, dash: [9, 6] });
  D.text(c, 'Ki = 0 → kalıcı hata 0,5', g.mx(3.0), g.my(0.6), { size: 15, family: 'mono', weight: 600, color: bad });
  // canlı PI cevabı: kapalı çevrim transferi (s+1+Ki)/(s²+2s+1+Ki)? I'in girişi e: u = e + Ki∫e; plant 1/(s+1):
  // Y(s)/R(s) = (s + 1 + Ki) / (s² + 2s + 1 + Ki)
  const sim = (KiVal) => {
    const out = rk4((t, x) => {
      const y = x[0]; const xi = x[1];
      const e = 1 - y;
      const u = e + xi;
      return [-y + u, KiVal * e];
    }, [0, 0], 0, 8, 0.01, true);
    return out.map((o) => [o.t, o.x[0]]);
  };
  const piPts = sim(Ki);
  area(E, g, piPts, good, { alpha: 0.12 });
  series(E, g, piPts, good, { lw: 3.8, glow: 14 });
  const tc = mod(E.clock * 0.4, 1) * 8;
  cursor(E, g, tc, [{ fn: (x) => { const i = clamp(Math.round(x / 0.01), 0, piPts.length - 1); return piPts[i][1]; }, color: good, clamp: [0, 1.6] }], { color: a2, label: `Ki = ${fmt(Ki, 2)} · t = ${fmt(tc, 2)} sn` });

  // ---- SOL ALT: integral birikimi grafiği
  const g2 = chart(E, { x: 80, y: 614, w: 900, h: 134, xMin: 0, xMax: 8, yMin: 0, yMax: 1.5, xTicks: 8, yTicks: 2, title: 'İNTEGRAL TERİMİ  I(t) = Ki ∫e dt  — alan büyür', accent: warn, padT: 36, padB: 40, padL: 64, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  const iPts = []; { let acc = 0; const h = 0.02; for (let t = 0; t <= 8; t += h) { const idx = Math.min(piPts.length - 1, Math.round(t / 0.01)); const e = 1 - piPts[idx][1]; acc += Ki * e * h; iPts.push([t, Math.min(1.5, acc)]); } }
  area(E, g2, iPts, warn, { alpha: 0.2 });
  series(E, g2, iPts, warn, { lw: 3, glow: 10 });
  cursor(E, g2, tc, [{ fn: (x) => { const i = clamp(Math.round(x / 0.02), 0, iPts.length - 1); return iPts[i][1]; }, color: warn, clamp: [0, 1.5] }], { color: warn });

  // ---- SAĞ
  const rx = 1004, rw = 516;
  panel(E, rx, 180, rw, 196);
  pTitle(E, rx + 22, 212, 'İNTEGRAL ETKİ', a2);
  formula(E, 'u_I(t) = Ki ∫₀ᵗ e(τ) dτ', rx + 24, 268, { size: 33, color: '#f6f9fe' });
  formula(E, 'I(s) = Ki / s', rx + 24, 316, { size: 26, color: warn });
  D.text(c, 'Sistem tipi 0 → 1: basamak referansa kalıcı hata = 0', rx + 24, 354, { size: 15.5, family: 'mono', weight: 600, color: good });

  panel(E, rx, 392, rw, 212);
  pTitle(E, rx + 22, 424, 'BEDELİ: FAZ GECİKMESİ', bad);
  D.paragraph(c, 'Entegratör −90° faz getirir. Ki büyüdükçe sistem yavaşlar, salınır, aşma artar. Ayrıca çıkış doyumdayken integral birikmeye devam ederse “integral windup” oluşur: sistem hedefi aştıktan sonra bile iter.', rx + 24, 456, rw - 48, { size: 15, weight: 500, color: 'rgba(220,232,248,0.82)', lh: 1.55, maxLines: 5 });
  D.text(c, 'Ki çok büyük → salınım   ·   Ki çok küçük → yavaş toparlanma', rx + 24, 588, { size: 14, family: 'mono', weight: 600, color: warn, maxWidth: rw - 48 });

  panel(E, rx, 620, rw, 128);
  pTitle(E, rx + 22, 652, 'SEZGİ', good);
  D.paragraph(c, 'İntegral, sabırlı bir çalışandır: küçük hatayı her örnekte biriktirir, ta ki hata sıfırlanana kadar. Sıfır kalıcı hata isteyen her ciddi döngüde bir yerde integral vardır.', rx + 22, 680, rw - 44, { size: 15, weight: 500, color: 'rgba(218,231,247,0.8)', lh: 1.5, maxLines: 3 });
}

// ---------------------------------------------------------------------------
function dControl(E) {
  head(E, 'D: Geleceğin Tahmini', 'u_D = Kd · de/dt. Hatanın nereye gittiğini sezer: sönümü ve faz marjını artırır; ama gürültüyü büyütür, türetim vuruşu yapar.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // PD: G(s)=1/(s(s+1)), Kp=2 sabit, Kd canlı 0..2.5
  const Kd = 0.04 + 2.3 * (0.5 + 0.5 * Math.sin(E.clock * 0.34 - 0.7));
  const g = chart(E, { x: 80, y: 180, w: 880, h: 400, xMin: 0, xMax: 8, yMin: 0, yMax: 1.72, xTicks: 8, yTicks: 4, title: 'PD DENETİM: Kp = 2 sabit, Kd canlı — G(s)=1/[s(s+1)]', xLabel: 'zaman (sn)', yLabel: 'y(t)', padT: 48, padB: 52, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  refY(E, g, 1.0, 'rgba(255,255,255,0.4)', 'hedef 1,0', { dash: [5, 7], right: true });
  // kapalı çevrim: s²+(1+2Kd)s+2 ; Kp=2
  const simPD = (kd) => {
    const out = rk4((t, x) => { const e = 1 - x[0]; const u = 2 * e - kd * x[1]; return [x[1], -x[1] + u]; }, [0, 0], 0, 8, 0.005, true);
    return out.map((o) => [o.t, o.x[0]]);
  };
  [[0.0, withAlpha(bad, 0.75), 'Kd = 0'], [0.35, withAlpha(warn, 0.75), 'Kd = 0,35'], [1.2, withAlpha(good, 0.7), 'Kd = 1,2']].forEach(([kd, col]) => {
    const pts = simPD(kd); series(E, g, pts, col, { lw: 2.8, dash: [9, 6] });
  });
  D.text(c, 'Kd = 0 (kesikli kırmızı): aşma %35', g.px0 + 12, g.py0 + 20, { size: 13.5, family: 'mono', weight: 600, color: bad });
  const pdLive = simPD(Kd);
  area(E, g, pdLive, a, { alpha: 0.12 });
  series(E, g, pdLive, '#ffffff', { lw: 3.8, glow: 14 });
  const tc = mod(E.clock * 0.4, 1) * 8;
  cursor(E, g, tc, [{ fn: (x) => { const i = clamp(Math.round(x / 0.005), 0, pdLive.length - 1); return pdLive[i][1]; }, color: '#ffffff', clamp: [0, 1.72] }], { color: a2, label: `Kd = ${fmt(Kd, 2)} · ζ = ${fmt((1 + 2 * Kd) / (2 * Math.sqrt(2)), 2)}` });

  // ---- SAĞ ÜST: türev yasası
  const rx = 984, rw = 536;
  panel(E, rx, 180, rw, 210);
  pTitle(E, rx + 22, 212, 'TÜREVSEL ETKİ', a);
  formula(E, 'u_D(t) = Kd · de/dt', rx + 24, 268, { size: 36, color: '#f6f9fe' });
  formula(E, 'sönüm ↑  ·  faz ilerletir  ·  aşma ↓', rx + 24, 316, { size: 21, color: good });
  D.text(c, 'Kd > 0 → eğime bakıp gelecekteki hatayı frenler', rx + 24, 352, { size: 15, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.74)' });

  // ---- SAĞ ORTA: gürültü grafiği (ham türev vs filtreli)
  panel(E, rx, 406, rw, 222);
  pTitle(E, rx + 22, 438, 'GÜRÜLTÜ: TÜREV BÜYÜTÜCÜDÜR', bad);
  const gn = chart(E, { x: rx + 8, y: 450, w: rw - 16, h: 130, xMin: 0, xMax: 4, yMin: -2, yMax: 2, xTicks: 4, yTicks: 2, accent: warn, padT: 20, padB: 36, padL: 46, padR: 14, fmtX: (v) => fmt(v, 1), fmtY: (v) => fmt(v, 1) });
  refY(E, gn, 0, 'rgba(255,255,255,0.18)', null, { dash: [4, 6] });
  // sinyal + gürültü ve türevleri
  const Tf = 0.06;
  const raw = [], filt = [];
  let fv = 0; const hN = 0.01;
  for (let t = 0; t <= 4; t += hN) {
    const y = Math.sin(1.5 * t) + 0.07 * Math.sin(90 * t) + 0.05 * Math.sin(137 * t + 1) + 0.04 * Math.sin(211 * t + 2);
    const y2 = Math.sin(1.5 * (t + hN)) + 0.07 * Math.sin(90 * (t + hN)) + 0.05 * Math.sin(137 * (t + hN) + 1) + 0.04 * Math.sin(211 * (t + hN) + 2);
    const d = (y2 - y) / hN;
    const input = 1.5 * Math.cos(1.5 * t); // gerçek türev
    fv += ((d - fv) / Tf) * hN;
    raw.push([t, clamp(d * 0.18, -3.2, 3.2)]); filt.push([t, clamp(fv * 0.22, -3.2, 3.2)]);
    void input;
  }
  series(E, gn, raw, withAlpha(bad, 0.55), { lw: 1.5, maxPts: 500 });
  series(E, gn, filt, good, { lw: 3, glow: 8, maxPts: 500 });
  D.text(c, 'ham türev (gürültü patlar)', rx + 22, 606, { size: 13, family: 'mono', weight: 600, color: bad });
  D.text(c, 'filtreli türev: Tf = Td/N', rx + 250, 606, { size: 13, family: 'mono', weight: 600, color: good });

  // ---- SAĞ ALT
  panel(E, rx, 644, rw, 104);
  pTitle(E, rx + 22, 672, 'İKİ TUZAK', a2, { size: 13.5 });
  D.text(c, '• Türetim vuruşu: referans aniden değişince de/dt → ∞', rx + 22, 700, { size: 14, family: 'mono', color: 'rgba(218,231,247,0.8)' });
  D.text(c, '• Çözüm: türevi ölçülen çıktıdan al + alçak geçiren filtre ekle', rx + 22, 726, { size: 14, family: 'mono', color: withAlpha(good, 0.9) });
}

// ---------------------------------------------------------------------------
function practicalPid(E) {
  head(E, 'Pratik PID: Filtre ve Anti-Windup', 'Ders kitabı PID’i ile sahada çalışan PID arasındaki fark: filtrelenmiş türev, doyum farkındalığı ve referans ağırlıkları.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // ---- SOL: pratik PID blok şeması
  const lx = 80, ly = 180, lw2 = 700, lh = 568;
  panel(E, lx, ly, lw2, lh);
  pTitle(E, lx + 22, ly + 32, 'PRATİK PID — FİLTRELİ TÜREV + ANTI-WINDUP', a2);
  // giriş r ve y (ölçüm)
  D.text(c, 'r(t)', lx + 26, ly + 92, { size: 22, family: 'display', weight: 600, color: a2 });
  sumNode(E, lx + 104, ly + 84, 20, { signs: [[-0.6, -0.6, '+'], [-0.6, 0.6, '−']] });
  D.arrow(c, lx + 56, ly + 84, lx + 82, ly + 84, { color: a2, lw: 2.6, head: 10 });
  // üç kol: P, I, D
  const bx = lx + 190, px = lx + 140;
  block(E, bx, ly + 46, 150, 66, 'Kp · e', { sub: 'oransal', color: a, size: 23, subSize: 12.5 });
  block(E, bx, ly + 134, 150, 66, 'Ki / s', { sub: 'integral', color: a2, size: 23, subSize: 12.5 });
  block(E, bx, ly + 226, 204, 78, 'Kd s / (1 + Tf s)', { sub: 'filtreli türev · Tf = Td/N', color: good, size: 19.5, subSize: 12 });
  D.arrow(c, lx + 124, ly + 84, bx - 4, ly + 79, { color: 'rgba(226,238,252,0.5)', lw: 2.4, head: 10, curve: -0.12 });
  D.arrow(c, lx + 124, ly + 84, bx - 4, ly + 167, { color: 'rgba(226,238,252,0.5)', lw: 2.4, head: 10, curve: -0.1 });
  flow(E, [[lx + 124, ly + 84], [bx - 4, ly + 79]], { color: a, count: 3, speed: 0.3, size: 5, lw: 0 });
  flow(E, [[lx + 124, ly + 84], [bx - 4, ly + 167]], { color: a2, count: 3, speed: 0.28, size: 5, lw: 0 });
  // türev ölçümden (y) alınır: kırmızı kesikli bağlantı
  D.line(c, lx + 30, ly + 430, lx + 30, ly + 286, { color: withAlpha(good, 0.65), lw: 2.4, dash: [7, 6] });
  D.arrow(c, lx + 30, ly + 286, bx - 4, ly + 268, { color: withAlpha(good, 0.65), lw: 2.4, dash: [7, 6], head: 10 });
  D.text(c, 'ölçülen y (setpoint değil)', lx + 40, ly + 312, { size: 13.5, family: 'mono', weight: 600, color: withAlpha(good, 0.85) });
  // toplam düğümü + doyum
  sumNode(E, lx + 444, ly + 172, 26, { signs: [[-0.6, -0.6, '+'], [-0.6, 0.6, '+'], [-0.6, 0, '+']] });
  D.arrow(c, bx + 154, ly + 79, lx + 420, ly + 150, { color: 'rgba(226,238,252,0.5)', lw: 2.4, head: 10, curve: 0.1 });
  D.arrow(c, bx + 154, ly + 167, lx + 418, ly + 172, { color: 'rgba(226,238,252,0.5)', lw: 2.4, head: 10 });
  D.arrow(c, bx + 208, ly + 265, lx + 422, ly + 196, { color: 'rgba(226,238,252,0.5)', lw: 2.4, head: 10, curve: -0.14 });
  D.arrow(c, lx + 470, ly + 172, lx + 512, ly + 172, { color: a2, lw: 2.8, head: 11 });
  block(E, lx + 514, ly + 138, 160, 68, 'lim : ±Umax', { sub: 'aktüatör doyumu', color: warn, size: 19, subSize: 12.5 });
  D.arrow(c, lx + 674, ly + 172, lx + 696, ly + 172, { color: warn, lw: 2.8, head: 11 });
  D.text(c, 'u', lx + 684, ly + 152, { size: 20, family: 'display', weight: 600, color: warn });
  flow(E, [[lx + 470, ly + 172], [lx + 512, ly + 172], [lx + 674, ly + 172]], { color: warn, count: 4, speed: 0.3, size: 5.5, lw: 0 });
  // anti-windup geri besleme: u_sat − u_raw → I
  D.line(c, lx + 594, ly + 206, lx + 594, ly + 322, { color: withAlpha(bad, 0.8), lw: 2.6, dash: [7, 5] });
  D.line(c, lx + 594, ly + 322, lx + 265, ly + 322, { color: withAlpha(bad, 0.8), lw: 2.6, dash: [7, 5] });
  D.arrow(c, lx + 265, ly + 322, lx + 265, ly + 204, { color: withAlpha(bad, 0.8), lw: 2.6, dash: [7, 5], head: 10 });
  D.text(c, 'u_sat − u_raw', lx + 606, ly + 312, { size: 12.5, family: 'mono', weight: 600, color: withAlpha(bad, 0.9) });
  D.text(c, 'anti-windup: I′ = Ki·e + (u_sat − u_raw) / Tt', lx + 24, ly + 392, { size: 14.5, family: 'mono', weight: 600, color: bad });
  // alt açıklamalar
  const notes = [['N = 8…20', 'türev filtresi kazancı'], ['Tt ≈ √(Ti·Td)', 'geri hesaplama süresi'], ['b, c', 'referans ağırlıkları']];
  notes.forEach((n, i) => {
    const x = lx + 24 + i * 222;
    D.panel(c, x, ly + 474, 206, 70, { fill: 'rgba(255,255,255,0.035)', stroke: 'rgba(255,255,255,0.085)', r: 12 });
    D.text(c, n[0], x + 14, ly + 502, { size: 19, family: 'display', weight: 600, color: i === 0 ? good : i === 1 ? bad : a });
    D.text(c, n[1], x + 14, ly + 526, { size: 13, family: 'mono', color: 'rgba(214,228,246,0.62)' });
  });

  // ---- SAĞ: anti-windup karşılaştırması
  const rx = 804, rw = 716;
  const g = chart(E, { x: rx, y: 180, w: rw, h: 344, xMin: 0, xMax: 6, yMin: -0.15, yMax: 1.85, xTicks: 6, yTicks: 4, title: 'ANTI-WINDUP OLMADAN vs İLE — Z-N PID, doyum ±2,5', xLabel: 'zaman (sn)', yLabel: 'çıkış y(t)', accent: a, padT: 48, padB: 50, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  refY(E, g, 1.0, 'rgba(255,255,255,0.4)', 'hedef 1,0', { dash: [5, 7], right: true });
  series(E, g, SIM_NOAW.ts.map((t, i) => [t, clamp(SIM_NOAW.ys[i], -0.15, 1.85)]), bad, { lw: 3, alpha: 0.85 });
  series(E, g, SIM_AW.ts.map((t, i) => [t, clamp(SIM_AW.ys[i], -0.15, 1.85)]), good, { lw: 3.4, glow: 12 });
  const tc = mod(E.clock * 0.4, 1) * 6;
  cursor(E, g, tc, [{ fn: (x) => { const i = clamp(Math.round(x / 0.003), 0, SIM_AW.ys.length - 1); return clamp(SIM_AW.ys[i], -0.15, 1.85); }, color: good, clamp: [-0.15, 1.85] }, { fn: (x) => { const i = clamp(Math.round(x / 0.003), 0, SIM_NOAW.ys.length - 1); return clamp(SIM_NOAW.ys[i], -0.15, 1.85); }, color: bad, clamp: [-0.15, 1.85] }], { color: a2, label: `t = ${fmt(tc, 2)} sn` });
  D.text(c, 'anti-windup YOK: integral doyumda birikir → büyük aşma', rx + 22, 562, { size: 14.5, family: 'mono', weight: 600, color: bad });
  D.text(c, 'anti-windup VAR: geri hesaplama integrali dizginler', rx + 22, 586, { size: 14.5, family: 'mono', weight: 600, color: good });

  // ---- SAĞ ALT: kontrol işareti (doyum) grafiği
  const gu = chart(E, { x: rx, y: 600, w: rw, h: 148, xMin: 0, xMax: 6, yMin: -3.4, yMax: 3.4, xTicks: 6, yTicks: 2, title: 'KONTROL İŞARETİ u(t) — doyum ±2,5', accent: warn, padT: 38, padB: 44, padL: 54, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  D.line(c, gu.px0, gu.my(2.5), gu.px1, gu.my(2.5), { color: withAlpha(bad, 0.5), lw: 1.6, dash: [5, 5] });
  D.line(c, gu.px0, gu.my(-2.5), gu.px1, gu.my(-2.5), { color: withAlpha(bad, 0.5), lw: 1.6, dash: [5, 5] });
  series(E, gu, SIM_NOAW.ts.map((t, i) => [t, SIM_NOAW.us[i]]), withAlpha(bad, 0.8), { lw: 2, dash: [7, 5] });
  series(E, gu, SIM_AW.ts.map((t, i) => [t, SIM_AW.us[i]]), good, { lw: 2.6, glow: 6 });
  D.line(c, gu.mx(tc), gu.py0, gu.mx(tc), gu.py1, { color: withAlpha(a2, 0.5), lw: 1.4, dash: [4, 5] });
}

// ---------------------------------------------------------------------------
function tuningRules(E) {
  head(E, 'Ayar Kuralları: Ziegler-Nichols ve AMIGO', 'Klasik ayar kuralları iyi bir başlangıç noktasıdır: Z-N agresif, AMIGO daha ölçülüdür. Son sözü doyum, gürültü ve güvenlik söyler.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // ---- SOL: tablolar
  const lx = 80, lw2 = 700;
  panel(E, lx, 180, lw2, 270);
  pTitle(E, lx + 22, 212, 'ZIEGLER–NICHOLS — BASAMAK YANITI (K, T, L)', a2);
  D.text(c, 'Model: G(s) ≈ K·e^(−Ls)/(1+Ts)   ·   K=2,4 · T=0,42 sn · L=0,11 sn', lx + 22, 244, { size: 15, family: 'mono', color: 'rgba(218,231,247,0.7)' });
  const rows = [['Denetleyici', 'Kp', 'Ti', 'Td'], ['P', 'T/(K L)', '—', '—'], ['PI', '0,9·T/(K L)', '3,33·L', '—'], ['PID', '1,2·T/(K L)', '2·L', '0,5·L']];
  rows.forEach((r, i) => {
    const y = 284 + i * 38;
    if (i === 0) D.line(c, lx + 22, y + 12, lx + lw2 - 22, y + 12, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
    r.forEach((cel, j) => {
      const x = lx + 34 + j * 164;
      D.text(c, cel, x, y, { size: i === 0 ? 14 : 21, family: i === 0 ? 'mono' : 'display', weight: i === 0 ? 600 : 500, color: i === 0 ? withAlpha(a2, 0.85) : (i === 3 ? good : '#f2f7fe') });
    });
    D.line(c, lx + 22, y + 16, lx + lw2 - 22, y + 16, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });
  D.text(c, 'Z-N PID → Kp = 1,91 · Ti = 0,22 sn (Ki = 8,68) · Td = 0,055 sn (Kd = 0,105)', lx + 24, 434, { size: 15, family: 'mono', weight: 600, color: good });

  panel(E, lx, 462, lw2, 286);
  pTitle(E, lx + 22, 494, 'AMIGO — DAHA ÖLÇÜLÜ BAŞLANGIÇ', good);
  formula(E, 'Kp = (1/K)·(0,2 + 0,45·T/L)', lx + 24, 548, { size: 26, color: '#f6f9fe' });
  formula(E, 'Ti = [(0,4L + 0,8T)/(L + 0,1T)]·L', lx + 24, 596, { size: 26, color: '#f6f9fe' });
  formula(E, 'Td = 0,5·L·T / (0,3L + T)', lx + 24, 644, { size: 26, color: '#f6f9fe' });
  D.panel(c, lx + 22, 668, lw2 - 44, 60, { fill: withAlpha(good, 0.09), stroke: withAlpha(good, 0.32), r: 12 });
  D.text(c, `AMIGO PID: Kp ${fmt(AMIGO.kp, 3)} · Ti ${fmt(AMIGO.Ti, 3)} sn (Ki ${fmt(AMIGO.ki, 2)}) · Td ${fmt(AMIGO.Td, 3)} sn (Kd ${fmt(AMIGO.kd, 3)})`, lx + 36, 704, { size: 13.5, family: 'mono', weight: 600, color: '#d8ffe9' });

  // ---- SAĞ: karşılaştırmalı simülasyon
  const rx = 804, rw = 716;
  const g = chart(E, { x: rx, y: 180, w: rw, h: 300, xMin: 0, xMax: 6, yMin: -0.2, yMax: 1.9, xTicks: 6, yTicks: 4, title: 'AYNI SİSTEMDE Z-N vs AMIGO (doyum ±2,5)', xLabel: 'zaman (sn)', yLabel: 'y(t)', padT: 46, padB: 50, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  refY(E, g, 1.0, 'rgba(255,255,255,0.4)', 'hedef 1,0', { dash: [5, 7], right: true });
  series(E, g, SIM_ZN.ts.map((t, i) => [t, clamp(SIM_ZN.ys[i], -0.2, 1.9)]), bad, { lw: 3.2, glow: 4 });
  series(E, g, SIM_AM.ts.map((t, i) => [t, clamp(SIM_AM.ys[i], -0.2, 1.9)]), good, { lw: 3.6, glow: 12 });
  const tc = mod(E.clock * 0.4, 1) * 6;
  cursor(E, g, tc, [{ fn: (x) => { const i = clamp(Math.round(x / 0.003), 0, SIM_AM.ys.length - 1); return clamp(SIM_AM.ys[i], -0.2, 1.9); }, color: good, clamp: [-0.2, 1.9] }, { fn: (x) => { const i = clamp(Math.round(x / 0.003), 0, SIM_ZN.ys.length - 1); return clamp(SIM_ZN.ys[i], -0.2, 1.9); }, color: bad, clamp: [-0.2, 1.9] }], { color: a2, label: `t = ${fmt(tc, 2)} sn` });
  D.text(c, 'Ziegler–Nichols PID: hızlı ama aşma ~%60+ ve doyumda salınım', rx + 22, 508, { size: 14.5, family: 'mono', weight: 600, color: bad });
  D.text(c, 'AMIGO PID: daha yavaş ama %10–20 aşma, ölçülü kontrol', rx + 22, 532, { size: 14.5, family: 'mono', weight: 600, color: good });

  // ---- SAĞ ALT: diğer yöntemler
  panel(E, rx, 552, rw, 196);
  pTitle(E, rx + 22, 582, 'AYAR ARAÇ KUTUSU', a);
  const tools = [
    ['Salınım yöntemi', 'Ku ve Tu ölç: Kp = 0,6Ku, Ti = Tu/2, Td = Tu/8'],
    ['Cohen–Coon', 'Büyük L/T oranında Z-N salınımını azaltır'],
    ['Röle otomatik ayar', 'Röle limit çevrimiyle Ku ve Tu’yu ölçer'],
    ['AMIGO', 'Marjları gözeten analitik başlangıç'],
  ];
  tools.forEach((t, i) => {
    const x = rx + 22 + (i % 2) * 342, y = 614 + Math.floor(i / 2) * 58;
    D.text(c, t[0], x, y, { size: 15.5, family: 'display', weight: 600, color: '#f2f7fe' });
    D.paragraph(c, t[1], x, y + 21, 322, { size: 12, weight: 500, color: 'rgba(214,228,246,0.68)', lh: 1.35, maxLines: 2 });
  });
}

export function renderCh06(E) {
  if (E.sc === 0) pControl(E);
  else if (E.sc === 1) iControl(E);
  else if (E.sc === 2) dControl(E);
  else if (E.sc === 3) practicalPid(E);
  else tuningRules(E);
}
