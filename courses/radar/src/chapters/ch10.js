// Bölüm 10 — Radar Tasarımı: Sıfırdan Sahaya (5 sahne)
import * as D from '../engine/draw.js';
import * as R from '../engine/radar.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand, text, paragraph, panel, line, circle, glowDot, tag, arrow, plot } = D;
const { ep, sx, fade, kpi, eqBox, chip, block, cellGrid, hBars } = R;

// ===========================================================================
// SAHNE 1 — Gereksinimden Tasarıma
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Gereksinimden Tasarıma', 'Her radar bir hedef listesiyle başlar: görev → kapsama → bant → dalga biçimi → bütçe → donanım → doğrulama.');
  panel(ctx, 80, 196, 1440, 330, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.2), r: 18 });
  chip(ctx, 102, 224, 'TASARIM AKIŞI — yedi kapı', a);
  const nodes = [
    { t: '1 · Görev & Tehdit', s: 'Hedefler, RKA, hız, irtifa, ortam', c: '#fbbf24' },
    { t: '2 · Kapsama & Zaman', s: 'Hacim mi ufuk mu? Güncelleme süresi', c: '#fb923c' },
    { t: '3 · Bant & Anten', s: 'λ, açıklık, hüzme, yağmur kaybı', c: '#f472b6' },
    { t: '4 · Dalga Biçimi', s: 'τ, B, PRF, CPI, sıkıştırma', c: '#a78bfa' },
    { t: '5 · Güç Bütçesi', s: 'Radar denklemi, SNR, R_max', c: b },
    { t: '6 · Donanım & Termal', s: 'T/R modülleri, soğutma, güç', c: '#38bdf8' },
    { t: '7 · Doğrulama', s: 'Lab, çevresel, saha, deniz kabul', c: '#6ee7a8' },
  ];
  const stage = Math.min(6, Math.floor(clamp((u - 0.04) / 0.8) * 7));
  const nw = 176, nh = 142, gap = 18, x0 = 102, y0 = 256;
  nodes.forEach((n, i) => {
    const row = Math.floor(i / 4), col = i % 4;
    const idx = row === 0 ? i : (3 - (i - 4)); // 2. satır sağdan sola
    const x = x0 + idx * (nw + gap), y = y0 + row * (nh + 22);
    const on = i <= stage, act = i === stage;
    block(ctx, x, y, nw, nh, n.t, n.s, n.c, { alpha: on ? 1 : 0.4, active: act ? 1 : on ? 0.25 : 0, titleSize: 13.5, subSize: 10 });
    if (i < 6) {
      const next = nodes[i + 1];
      const nrow = Math.floor((i + 1) / 4), ncol = (i + 1) % 4;
      const nidx = nrow === 0 ? i + 1 : (3 - ((i + 1) - 4));
      const nx = x0 + nidx * (nw + gap), ny = y0 + nrow * (nh + 22);
      if (row === 0 && i < 3) arrow(ctx, x + nw + 2, y + nh / 2, nx - 3, ny + nh / 2, { color: withAlpha(n.c, on ? 0.8 : 0.25), lw: 1.8, head: 8 });
      else if (i === 3) arrow(ctx, x + nw / 2, y + nh + 2, nx + nw / 2, ny - 3, { color: withAlpha(n.c, on ? 0.8 : 0.25), lw: 1.8, head: 8 });
      else if (row === 1) arrow(ctx, x - 2, y + nh / 2, nx + nw + 3, ny + nh / 2, { color: withAlpha(n.c, on ? 0.8 : 0.25), lw: 1.8, head: 8 });
    }
  });
  // hareketli nokta
  const seg = mod(t * 0.14, 1) * 6; const i0 = Math.floor(seg), f = seg - i0;
  const posOf = (i) => { const row = Math.floor(i / 4), col = i % 4; const idx = row === 0 ? col : (3 - col); return [x0 + idx * (nw + gap) + nw / 2, y0 + row * (nh + 22) + nh / 2]; };
  const p0 = posOf(Math.min(6, i0)), p1 = posOf(Math.min(6, i0 + 1));
  glowDot(ctx, lerp(p0[0], p1[0], f), lerp(p0[1], p1[1], f), 4.5, a, 14, 0.85);

  // Alt: üç farklı gereksinim profili
  const profiles = [
    { t: 'DENİZ UFUK ARAMASI', c: b, rows: [['Bant', 'X-bandı'], ['Dalga', 'yüksek PRF + MTD'], ['Anten', 'dönen/çok yüzlü AESA'], ['Hedef', 'sea-skimmer · küçük tekne']] },
    { t: 'UZUN MENZİL HACİM', c: '#38bdf8', rows: [['Bant', 'S veya L'], ['Dalga', 'düşük/orta PRF + LFM'], ['Anten', 'büyük AESA açıklığı'], ['Hedef', 'avcı uçağı · balistik']] },
    { t: 'ATIŞ KONTROL', c: '#f472b6', rows: [['Bant', 'X / Ku / Ka'], ['Dalga', 'yüksek PRF · monopulse'], ['Anten', 'çanak / AESA + EO'], ['Hedef', 'hassas 3B iz, manevralı']] },
  ];
  profiles.forEach((pf, i) => {
    const x = 80 + i * 488, y = 546, w = 464, h = 186;
    const al = ep(u, 0.1 + i * 0.14, 0.28 + i * 0.14);
    panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(pf.c, 0.28), r: 16, alpha: 0.35 + 0.65 * al });
    chip(ctx, x + 18, y + 30, pf.t, pf.c, { alpha: al });
    pf.rows.forEach((r, k) => {
      const yy = y + 68 + k * 28;
      text(ctx, r[0], x + 20, yy, { size: 11, family: 'mono', color: 'rgba(205,222,244,0.55)' });
      text(ctx, r[1], x + w - 20, yy, { size: 12.5, family: 'mono', weight: 600, color: '#f5f8fd', align: 'right' });
    });
  });
  text(ctx, 'Aynı teknoloji, farklı gereksinimler: “her işi yapan tek radar” yoktur; görev profili her parametreyi belirler.', 80, 750 - 8, { size: 11, family: 'body', color: 'rgba(205,222,244,0.55)' });
}

// ===========================================================================
// SAHNE 2 — Sayısal Bütçe
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Sayısal Bütçe: Bir Radarı Kağıt Üzerinde Doğurmak', 'X-bandı örnek: 100 kW, 40 dBi, 5 m², 50 km, 10 MHz → 9 dB SNR ve 39,8 km menzil.');
  // Sol: girdiler
  panel(ctx, 80, 196, 412, 430, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.22), r: 18 });
  chip(ctx, 102, 224, 'TASARIM GİRDİLERİ', a);
  const inputs = [
    ['Frekans', '9,5 GHz', 'λ = 3,16 cm'],
    ['Tepe güç P_t', '100 kW', '80 dBm · 50 dBW'],
    ['Anten kazancı G', '40 dBi', 'iki yönlü: +80 dB'],
    ['Hedef RKA σ', '5 m²', '7,0 dBsm'],
    ['Menzil R', '50 km', 'R⁴ = 188 dB'],
    ['Bant B', '10 MHz', 'gürültü −104 dBm'],
    ['Gürültü figürü F', '3 dB', 'NF dahil −101 dBm'],
    ['Kayıp L', '8 dB', 'sistem + atmosfer'],
  ];
  inputs.forEach((r, i) => {
    const yy = 262 + i * 42;
    const al = ep(u, 0.03 + i * 0.06, 0.15 + i * 0.06);
    panel(ctx, 102, yy - 16, 368, 36, { fill: 'rgba(7,13,24,0.65)', stroke: withAlpha('#ffffff', 0.08), r: 9, alpha: 0.3 + 0.7 * al });
    text(ctx, r[0], 114, yy + 7, { size: 11.5, family: 'mono', color: 'rgba(205,222,244,0.62)' });
    text(ctx, r[1], 322, yy + 7, { size: 13, family: 'mono', weight: 700, color: a, align: 'right' });
    text(ctx, r[2], 458, yy + 7, { size: 9.2, family: 'mono', color: 'rgba(205,222,244,0.42)', align: 'right' });
  });

  // Orta: hesap adımları
  panel(ctx, 512, 196, 560, 430, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.22), r: 18 });
  chip(ctx, 534, 224, 'HESAP — RADAR DENKLEMİ', b);
  const steps = [
    ['1', 'Işıma + saçılma payı', 'P_t (80) + 2G (80) + λ² (−30) + σ (7)', '= +137 dBm'],
    ['2', 'Geometri + R⁴', '(4π)³ (33,0) + R⁴ (188,0)', '= −221,0 dB'],
    ['3', 'Yankı (kayıpsız)', '137,0 − 221,0', '= −84,0 dBm'],
    ['4', 'Kayıplar L = 8 dB', '−84,0 − 8,0', '= −92,0 dBm'],
    ['5', 'Gürültü N = kTB·F', '−174 + 70 + 3', '= −101,0 dBm'],
    ['6', 'SNR = P_r − N', '−92,0 − (−101,0)', '= +9,0 dB'],
  ];
  steps.forEach((st, i) => {
    const yy = 260 + i * 54;
    const al = ep(u, 0.08 + i * 0.1, 0.22 + i * 0.1);
    const hi = i === 5;
    panel(ctx, 534, yy, 516, 46, { fill: hi ? withAlpha(a, 0.12) : 'rgba(7,13,24,0.62)', stroke: withAlpha(hi ? a : '#ffffff', hi ? 0.4 : 0.08), r: 10, alpha: 0.35 + 0.65 * al });
    circle(ctx, 556, yy + 23, 11, { fill: withAlpha(hi ? a : b, 0.18), stroke: withAlpha(hi ? a : b, 0.55), lw: 1.2 });
    text(ctx, st[0], 556, yy + 27, { size: 11, family: 'mono', weight: 700, color: hi ? a : b, align: 'center' });
    text(ctx, st[1], 578, yy + 19, { size: 11.5, family: 'mono', weight: 600, color: '#f5f8fd' });
    text(ctx, st[2], 578, yy + 36, { size: 10, family: 'mono', color: 'rgba(205,222,244,0.55)' });
    text(ctx, st[3], 1038, yy + 28, { size: 13.5, family: 'mono', weight: 700, color: hi ? a : '#f5f8fd', align: 'right' });
  });

  // Sağ: sonuç
  panel(ctx, 1092, 196, 428, 430, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha('#f472b6', 0.22), r: 18 });
  chip(ctx, 1114, 224, 'SONUÇ & EŞİK', '#f472b6');
  text(ctx, 'SNR (50 km)', 1114, 290, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.55)' });
  text(ctx, '+9,0 dB', 1114, 330, { size: 38, family: 'display', weight: 700, color: a });
  text(ctx, 'eşik 13 dB → 4,0 dB eksik', 1114, 356, { size: 11.5, family: 'mono', color: '#f472b6' });
  // bar
  D.roundRect(ctx, 1114, 374, 384, 14, 6); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
  const mapW = (db) => clamp(db / 20, 0, 1) * 384;
  D.roundRect(ctx, 1114, 374, mapW(9), 14, 6); ctx.fillStyle = a; ctx.fill();
  line(ctx, 1114 + mapW(13), 366, 1114 + mapW(13), 396, { color: '#ffffff', lw: 2 });
  text(ctx, '13 dB', 1114 + mapW(13), 410, { size: 10, family: 'mono', color: 'rgba(205,222,244,0.6)', align: 'center' });
  // Rmax
  panel(ctx, 1114, 428, 384, 82, { fill: 'rgba(7,13,24,0.82)', stroke: withAlpha('#f472b6', 0.3), r: 12 });
  text(ctx, 'R_max = 50 · 10^(−4/40)', 1130, 456, { size: 12.5, family: 'mono', color: 'rgba(222,235,250,0.8)' });
  text(ctx, '≈ 39,8 km', 1130, 492, { size: 27, family: 'mono', weight: 700, color: '#f472b6' });
  // three fixes
  const fixes = [['Güç ×2,49', '249 kW'], ['Kazanç +2 dB', '42 dBi'], ['4 darbe entegre', '+6 dB → 15 dB']];
  fixes.forEach((f, i) => {
    const yy = 528 + i * 30;
    text(ctx, f[0], 1114, yy, { size: 11, family: 'mono', color: 'rgba(205,222,244,0.68)' });
    text(ctx, f[1], 1498, yy, { size: 11.5, family: 'mono', weight: 700, color: '#6ee7a8', align: 'right' });
  });

  // Alt: seçenekler
  const opts = [
    { l: 'SEÇENEK A · GÜÇ', v: '×2,49 → 249 kW', s: 'Tepe gücü artırmak: PA, güç kaynağı ve ısı yükü büyür.', c: '#fbbf24' },
    { l: 'SEÇENEK B · ANTEN', v: '+2 dB → 42 dBi', s: 'Açıklığı ~1,26 kat büyütmek (alanda ×1,58): ağırlık ve hacim.', c: b },
    { l: 'SEÇENEK C · İŞLEME', v: '4 darbe → +6 dB', s: 'Koherent entegrasyon: süre ve hedef hareketi sınırı.', c: '#6ee7a8' },
  ];
  opts.forEach((o, i) => { kpi(ctx, 80 + i * 488, 642, 464, 88, o.l, o.v, o.s, o.c, { valueSize: 20, alpha: ep(u, 0.1 + i * 0.12, 0.24 + i * 0.12) }); });
}

// ===========================================================================
// SAHNE 3 — Dalga Biçimi Seçmek
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Dalga Biçimi Seçmek: Darbe mi, Chirp mi?', 'Dalga biçimi bir karakter seçimidir: menzil, hız, çözünürlük ve sessizlik arasında denge.');
  const modes = [
    { n: 'BASİT DARBE', c: '#fbbf24', wf: 'pulse', pro: ['Basit, belirsizsiz menzil', 'Düşük PRF ile uzun menzil'], con: 'Düşük enerji, zayıf Doppler', use: 'Uzun menzil arama / yüzey radarı' },
    { n: 'LFM CHIRP', c: b, wf: 'chirp', pro: ['Yüksek enerji + yüksek çözünürlük', 'Her modern radarın temeli'], con: 'İşleme yükü, yan lob yönetimi', use: 'Arama, takip, SAR — hemen her yerde' },
    { n: 'ORTA PRF + MTD', c: '#6ee7a8', wf: 'mtd', pro: ['Menzil ve hız dengesi', 'Çoklu hedef, çok fonksiyonlu'], con: 'Kısmi belirsizlik, çözümleme gerekir', use: 'Gemi AESA · arama + takip' },
    { n: 'YÜKSEK PRF (PULSE DOPPLER)', c: '#f472b6', wf: 'pd', pro: ['Alçak hızlı hedef, clutter bastırma', 'Belirsizsiz hız'], con: 'Menzil belirsizliği, tutulma', use: 'Hava-hava radarı, sea-skimmer, füze' },
    { n: 'FMCW', c: '#a78bfa', wf: 'fmcw', pro: ['Düşük tepe gücü, LPI, yüksek çözünürlük'], con: 'Kısa/orta menzil, izolasyon sınırı', use: 'ALPER 100-N · navigasyon/yüzey' },
  ];
  const cw = 270, ch = 360, gap = 15, x0 = 80, y0 = 200;
  const cur = Math.floor(clamp((u - 0.03) / 0.82) * modes.length);
  modes.forEach((m, i) => {
    const x = x0 + i * (cw + gap), y = y0;
    const isCur = i === cur;
    const al = u > 0.02 + i * 0.12 ? 1 : 0.45;
    panel(ctx, x, y, cw, ch, { fill: isCur ? withAlpha(m.c, 0.1) : 'rgba(8,14,26,0.72)', stroke: withAlpha(m.c, isCur ? 0.85 : 0.24), r: 16, alpha: al, lw: isCur ? 2 : 1.3 });
    chip(ctx, x + 16, y + 28, m.n, m.c, { size: 9.8, alpha: al });
    // dalga biçimi mini
    const wx = x + 18, wy = y + 96, ww = cw - 36;
    if (m.wf === 'pulse') { for (let k = 0; k < 3; k++) { D.roundRect(ctx, wx + 10 + k * 70, wy - 16, 22, 26, 4); ctx.fillStyle = withAlpha(m.c, 0.8); ctx.fill(); if (k < 2) { ctx.save(); ctx.fillStyle = withAlpha('#f87171', 0.16); ctx.fillRect(wx + 10 + k * 70, wy - 10, 62, 20); ctx.restore(); } } }
    else if (m.wf === 'chirp') { ctx.save(); ctx.beginPath(); for (let k = 0; k <= 200; k++) { const uu = k / 200; const ph = TAU * (1.2 * uu + 13 * uu * uu) - t * 2; const xx = wx + uu * ww, yy = wy - Math.sin(ph) * 17 * (0.35 + 0.65 * Math.sin(Math.PI * uu)); if (k === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); } ctx.strokeStyle = m.c; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
    else if (m.wf === 'mtd') { for (let k = 0; k < 14; k++) { const h = 10 + 16 * D.rand(k * 3.7 + Math.floor(t * 1.2) * 0.02); D.roundRect(ctx, wx + 6 + k * 16, wy + 12 - h, 9, h, 3); ctx.fillStyle = withAlpha(m.c, 0.35 + 0.4 * D.rand(k * 2.1)); ctx.fill(); } }
    else if (m.wf === 'pd') { for (let k = 0; k < 18; k++) { const xx = wx + 8 + k * 12.5; line(ctx, xx, wy - 18, xx, wy + 16, { color: withAlpha(m.c, k % 5 === 0 ? 0.5 : 0.85), lw: k % 5 === 0 ? 2.2 : 1.6 }); } }
    else { ctx.save(); ctx.beginPath(); for (let k = 0; k <= 160; k++) { const uu = k / 160; const yy = wy - Math.sin(TAU * (3 + 4 * Math.sin(uu * 6 + t)) * uu) * 13; const xx = wx + uu * ww; if (k === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); } ctx.strokeStyle = m.c; ctx.lineWidth = 1.8; ctx.stroke(); ctx.restore(); }
    line(ctx, wx, wy + 34, wx + ww, wy + 34, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    text(ctx, 'güçlü yönleri', x + 16, y + 158, { size: 9.5, family: 'mono', color: withAlpha(m.c, 0.9), ls: 0.6 });
    m.pro.forEach((p, k) => { circle(ctx, x + 22, y + 178 + k * 31, 2.3, { fill: m.c }); paragraph(ctx, p, x + 31, y + 174 + k * 31, cw - 46, { size: 10.8, family: 'body', color: 'rgba(222,235,250,0.8)', lh: 1.3, maxLines: 2 }); });
    paragraph(ctx, 'Bedel: ' + m.con, x + 16, y + 240, cw - 32, { size: 10.3, family: 'body', color: 'rgba(248,160,140,0.82)', lh: 1.35, maxLines: 2 });
    text(ctx, 'KULLANIM', x + 16, y + 292, { size: 9.2, family: 'mono', color: 'rgba(205,222,244,0.48)' });
    paragraph(ctx, m.use, x + 16, y + 310, cw - 32, { size: 10.8, family: 'mono', color: withAlpha(m.c, 0.9), lh: 1.35, maxLines: 3 });
  });
  // Alt karar şeridi
  panel(ctx, 80, 580, 1440, 152, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.22), r: 16 });
  chip(ctx, 102, 610, 'KARAR KILAVUZU — göreve göre dalga biçimi', b);
  const helper = [
    ['Uzun menzil, geniş arama', 'Düşük PRF + LFM chirp'],
    ['Alçak, hızlı hedef (sea-skimmer)', 'Yüksek PRF pulse Doppler + MTD'],
    ['Çok fonksiyonlu arama + hassas takip', 'Orta PRF + MTD + zaman paylaşımı'],
    ['Sessiz yüzey gözetleme', 'FMCW / frekans atlamalı LPI'],
  ];
  helper.forEach((h, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 102 + col * 700, y = 640 + row * 36;
    circle(ctx, x + 4, y - 4, 3, { fill: b });
    text(ctx, h[0], x + 16, y, { size: 12.5, family: 'body', color: 'rgba(222,235,250,0.78)' });
    text(ctx, '→', x + 396, y, { size: 13, family: 'mono', color: 'rgba(205,222,244,0.4)' });
    text(ctx, h[1], x + 420, y, { size: 12.5, family: 'mono', weight: 600, color: a });
  });
  text(ctx, 'İyi dalga biçimi en karmaşık olan değil, göreve en uygun olandır.', 102, 718, { size: 11.5, family: 'body', color: 'rgba(205,222,244,0.58)' });
}

// ===========================================================================
// SAHNE 4 — AESA Boyutlandırma
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('AESA Boyutlandırma: Hüzme, Güç, Isı', 'S-bandı 1 m × 1 m dizi: 400 modül, 5,1° hüzme, 4 kW tepe, ~743 W atık ısı ve zarif bozulma.');
  // Sol: dizi
  panel(ctx, 80, 196, 600, 430, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.22), r: 18 });
  chip(ctx, 102, 224, 'DİZİ YÜZEYİ — 20 × 20 = 400 eleman', a);
  const gx = 180, gy = 270, cols = 20, rows = 20, cs = 13, gp = 2;
  const scan = Math.sin(t * 0.7) * 0.5;
  cellGrid(ctx, gx, gy, cols, rows, cs, gp, (i, j) => {
    const ph = 0.4 + 0.5 * Math.max(0, Math.sin((i * Math.cos(scan) + j * Math.sin(scan)) * 0.4 - t * 3));
    return { color: withAlpha(a, 0.25 + ph * 0.65), glow: ph > 0.82 ? 5 : 0 };
  });
  // ölçü okları
  line(ctx, gx, gy - 16, gx + cols * (cs + gp) - gp, gy - 16, { color: withAlpha('#ffffff', 0.4), lw: 1.4 });
  text(ctx, '1,0 m', gx + cols * (cs + gp) / 2, gy - 22, { size: 11, family: 'mono', color: 'rgba(222,235,250,0.7)', align: 'center' });
  line(ctx, gx - 16, gy, gx - 16, gy + rows * (cs + gp) - gp, { color: withAlpha('#ffffff', 0.4), lw: 1.4 });
  text(ctx, '1,0 m', gx - 22, gy + rows * (cs + gp) / 2, { size: 11, family: 'mono', color: 'rgba(222,235,250,0.7)', align: 'right', baseline: 'middle' });
  // hüzme yönü oku
  const cxm = gx + cols * (cs + gp) / 2, cym = gy + rows * (cs + gp) / 2;
  glowDot(ctx, cxm, cym, 4, b, 10, 1);
  arrow(ctx, cxm, cym, cxm + Math.cos(scan) * 150, cym + Math.sin(scan) * 150, { color: b, lw: 2.2, head: 9, dash: [5, 4] });
  tag(ctx, cxm + Math.cos(scan) * 170 + 8, cym + Math.sin(scan) * 170, `tarama ${(scan * 180 / Math.PI).toFixed(0)}°`, { color: '#08131a', bg: b, size: 10, family: 'mono', weight: 700, align: 'center' });
  text(ctx, 'd = λ/2 = 5 cm · eleman başına 10 W tepe RF', gx, 578, { size: 11, family: 'mono', color: 'rgba(205,222,244,0.62)' });
  text(ctx, 'Hüzme iki eksende ~5,1° · tarama açısı büyüdükçe kazanç cosθ₀ düşer', gx, 600, { size: 11, family: 'body', color: 'rgba(205,222,244,0.56)' });

  // Sağ üst: temel bağıntılar
  panel(ctx, 704, 196, 816, 244, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.22), r: 18 });
  chip(ctx, 726, 224, 'BOYUTLANDIRMA BAĞINTILARI — S-bandı, f = 3 GHz, λ = 10 cm', b);
  const eqs = [
    ['Eleman sayısı', 'N ≈ 4·Lx·Ly / λ²', '= 4·1·1 / 0,01 = 400'],
    ['Hüzme genişliği', 'θ ≈ 0,886·λ / L', '= 0,0886 rad ≈ 5,1°'],
    ['Toplam tepe güç', 'P_t = N · P_modül', '= 400 × 10 W = 4,0 kW'],
    ['Ortalama RF (D = %10)', 'P_ort = P_t · D', '= 400 W'],
    ['DC giriş (η = %35)', 'P_DC = P_ort / η', '= 1,14 kW'],
    ['Atık ısı', 'Q ≈ P_DC − P_ort', '≈ 743 W'],
  ];
  eqs.forEach((e, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 726 + col * 384, y = 258 + row * 58;
    const al = ep(u, 0.06 + i * 0.09, 0.2 + i * 0.09);
    panel(ctx, x, y, 368, 48, { fill: 'rgba(7,13,24,0.66)', stroke: withAlpha(b, 0.18), r: 10, alpha: 0.35 + 0.65 * al });
    text(ctx, e[0], x + 12, y + 19, { size: 10, family: 'mono', color: 'rgba(205,222,244,0.56)' });
    text(ctx, e[1], x + 12, y + 38, { size: 11, family: 'mono', color: 'rgba(222,235,250,0.82)' });
    text(ctx, e[2], x + 358, y + 28, { size: 12, family: 'mono', weight: 700, color: b, align: 'right' });
  });

  // Sağ alt: ısı ve güvenilirlik
  const cards = [
    { l: 'ZARİF BOZULMA', v: '%5 arıza → −0,22 dB', s: '10·log₁₀(1−N_f/N); menzil kaybı ≈ %1,3', c: '#6ee7a8' },
    { l: 'TARAMA KAYBI', v: '60° → −3 dB', s: 'etkin açıklık cosθ₀ kadar iz düşer', c: '#fbbf24' },
    { l: 'ISIL BÜTÇE', v: '≈ 743 W atık ısı', s: 'sıvı soğutma / soğuk plaka gerekir', c: '#f87171' },
  ];
  cards.forEach((cd, i) => {
    const x = 704 + i * 276, y = 456, w = 264, h = 170;
    panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(cd.c, 0.26), r: 15, alpha: ep(u, 0.1 + i * 0.12, 0.24 + i * 0.12) });
    chip(ctx, x + 14, y + 28, cd.l, cd.c, { size: 9.8 });
    paragraph(ctx, cd.v, x + 14, y + 68, w - 28, { size: 19, family: 'display', weight: 700, color: '#f5f8fd', lh: 1.2, maxLines: 2 });
    paragraph(ctx, cd.s, x + 14, y + 108, w - 28, { size: 11, family: 'body', color: 'rgba(205,222,244,0.62)', lh: 1.38, maxLines: 3 });
  });

  // Alt şerit: kaldıraçlar
  panel(ctx, 80, 642, 1440, 90, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha('#fbbf24', 0.22), r: 16 });
  const levers = [['Açıklık ↑', 'hüzme daralır, kazanç ↑', 'ağırlık, hacim, maliyet'], ['Modül gücü ↑', 'menzil R^(1/4) ile artar', 'ısı ve DC güç'], ['Görev döngüsü ↑', 'ortalama güç ve enerji artar', 'soğutma kapasitesi'], ['Sayısal/DBF', 'çoklu hüzme, esneklik', 'ADC, veri, işlemci gücü']];
  levers.forEach((lv, i) => {
    const x = 104 + i * 352;
    text(ctx, lv[0], x, 672, { size: 13, family: 'mono', weight: 700, color: '#fbbf24' });
    text(ctx, lv[1], x, 694, { size: 11, family: 'body', color: 'rgba(222,235,250,0.78)' });
    text(ctx, 'bedel: ' + lv[2], x, 716, { size: 10.5, family: 'mono', color: 'rgba(248,150,140,0.78)' });
  });
}

// ===========================================================================
// SAHNE 5 — Test, Kalibrasyon ve Sahaya İniş
// ===========================================================================
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Test, Kalibrasyon ve Sahaya İniş', 'Radar laboratuvarda doğar, sahada olgunlaşır: yakın alandan deniz kabul testlerine kadar her aşama kanıt ister.');
  panel(ctx, 80, 196, 1440, 280, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.22), r: 18 });
  chip(ctx, 102, 224, 'DOĞRULAMA ZİNCİRİ — beş aşama + sürekli kalibrasyon', a);
  const stages = [
    { t: '1 · LABORATUVAR', s: 'Yakın alan anten deseni (NF-FF), T/R genlik-faz karakterizasyonu', c: b },
    { t: '2 · ÇEVRESEL', s: 'Titreşim, tuzlu sis, sıcaklık/nem, EMC/EMI, yüksek irtifa', c: '#a78bfa' },
    { t: '3 · PERFORMANS', s: 'Menzil, açı doğruluğu, yan lob, P_d/P_fa, iz sürekliliği', c: '#f472b6' },
    { t: '4 · ENTEGRASYON', s: 'Gemi/araç üstü, CMS iz alışverişi, silah atış kontrol testleri', c: '#fbbf24' },
    { t: '5 · SAHA KABUL (SAT)', s: 'Deniz durumları, sea-skimmer taklidi, karıştırma, manevra', c: '#6ee7a8' },
  ];
  const sw = 256, gap = 24, sx0 = 102, sy0 = 258, sh = 128;
  const cur = Math.min(4, Math.floor(clamp((u - 0.04) / 0.84) * 5));
  stages.forEach((st, i) => {
    const x = sx0 + i * (sw + gap);
    const on = i <= cur, act = i === cur;
    block(ctx, x, sy0, sw, sh, st.t, st.s, st.c, { alpha: on ? 1 : 0.4, active: act ? 1 : on ? 0.25 : 0, titleSize: 13, subSize: 9.8 });
    if (i < 4) arrow(ctx, x + sw + 2, sy0 + sh / 2, x + sw + gap - 3, sy0 + sh / 2, { color: withAlpha(st.c, on ? 0.8 : 0.25), lw: 1.8, head: 8 });
    if (on) { for (let k = 0; k < 2; k++) { const ph = mod(t * 0.7 + k / 2, 1); circle(ctx, x + 24 + ph * 28, sy0 + sh - 14, 3 + ph * 7, { stroke: withAlpha(st.c, (1 - ph) * 0.35), lw: 1.3 }); } }
  });
  // kalibrasyon geri besleme oku
  const fbY = 444;
  line(ctx, sx0 + 4 * (sw + gap) + sw / 2, sy0 + sh + 4, sx0 + 4 * (sw + gap) + sw / 2, fbY, { color: withAlpha(a, 0.45), lw: 1.8, dash: [5, 5] });
  line(ctx, sx0 + 4 * (sw + gap) + sw / 2, fbY, sx0 + sw / 2, fbY, { color: withAlpha(a, 0.45), lw: 1.8, dash: [5, 5] });
  arrow(ctx, sx0 + sw / 2, fbY, sx0 + sw / 2, sy0 + sh + 5, { color: withAlpha(a, 0.6), lw: 1.8, head: 8 });
  tag(ctx, sx0 + 2.5 * (sw + gap) + sw / 2, fbY, 'sürekli kalibrasyon & BIT: sıcaklıkla değişen faz/genlik tabloları canlı tutulur', { color: a, bg: 'rgba(7,13,24,0.88)', border: withAlpha(a, 0.3), size: 10.5, family: 'mono', align: 'center' });

  // Alt sol: güvenilirlik
  panel(ctx, 80, 500, 720, 230, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.22), r: 18 });
  chip(ctx, 102, 528, 'GÜVENİLİRLİK & KULLANILABİLİRLİK', b);
  eqBox(ctx, 102, 550, 676, 80, '', 'A = MTBF / (MTBF + MTTR)      MTBCF: kritik arıza aralığı', null, b, { formulaSize: 18 });
  const rel = [['3000 sa', 'MTBCF (ALP 300-G, üretici)'], ['%99,9', 'kullanılabilirlik'], ['30 dk', 'MTTR (ALP 300-G)']];
  rel.forEach((r, i) => { const x = 102 + i * 228; panel(ctx, x, 644, 216, 70, { fill: 'rgba(7,13,24,0.7)', stroke: withAlpha(b, 0.22), r: 11 }); text(ctx, r[0], x + 14, 676, { size: 22, family: 'mono', weight: 700, color: b }); text(ctx, r[1], x + 14, 698, { size: 9.4, family: 'mono', color: 'rgba(205,222,244,0.55)' }); });

  // Alt sağ: saha dersleri
  const lessons = [
    { l: 'KALİBRASYON', v: 'tablo sürümü kritik', s: 'Yanlış güncellenmiş faz/genlik dosyası, arızalı modülden daha sık performans düşürür.', c: '#fbbf24' },
    { l: 'EMC & ORTAM', v: 'tuz, ısı, titreşim', s: 'Gemi üst yapısında anten kuplajı, kendi yayınları ve gövde gölgelemesi test edilir.', c: '#f472b6' },
    { l: 'SAHA PERFORMANSI', v: 'tekrarlanabilirlik', s: 'Mükemmel broşür değil, farklı deniz durumlarında tekrarlanabilir iz sürekliliği kazanır.', c: '#6ee7a8' },
  ];
  lessons.forEach((ls, i) => {
    const x = 824 + i * 236, y = 500, w = 224, h = 230;
    panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(ls.c, 0.26), r: 15, alpha: ep(u, 0.1 + i * 0.12, 0.24 + i * 0.12) });
    chip(ctx, x + 14, y + 28, ls.l, ls.c, { size: 9.8 });
    paragraph(ctx, ls.v, x + 14, y + 72, w - 28, { size: 18, family: 'display', weight: 600, color: '#f5f8fd', lh: 1.25, maxLines: 2 });
    paragraph(ctx, ls.s, x + 14, y + 112, w - 28, { size: 11.5, family: 'body', color: 'rgba(218,231,247,0.76)', lh: 1.45, maxLines: 6 });
  });
}

export function renderCh10(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
