// Bölüm 02 — Bir Yankının Güç Bütçesi (4 sahne)
import * as D from '../engine/draw.js';
import * as R from '../engine/radar.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand, text, paragraph, panel, line, circle, glowDot, tag, arrow, plot } = D;
const { ep, sx, fade, kpi, eqBox, chip, hBars, jetTop } = R;

// ===========================================================================
// SAHNE 1 — Yankı Neden Bu Kadar Zayıf?
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Yankı Neden Bu Kadar Zayıf?', 'Güç gidişte 1/R², dönüşte bir kez daha 1/R² kaybeder; paydada R⁴ kalır.');
  const steps = [
    { t: '1 · IŞIMA', f: 'S_t = P_t·G / (4πR²)', c: a },
    { t: '2 · HEDEF YAKALAR', f: 'P_s = S_t · σ', c: '#6ee7a8' },
    { t: '3 · YENİDEN SAÇILMA', f: 'S_r = P_s / (4πR²)', c: '#f472b6' },
    { t: '4 · ALICI TOPLAR', f: 'P_r = S_r · Aₑ', c: b },
  ];
  const xs = [80, 444, 808, 1172], y = 196, w = 340, h = 330;
  steps.forEach((st, i) => {
    const x = xs[i], cx = x + w / 2;
    const al = ep(u, 0.03 + i * 0.14, 0.15 + i * 0.14);
    panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.74)', stroke: withAlpha(st.c, 0.3), r: 18, alpha: 0.35 + 0.65 * al });
    chip(ctx, x + 18, y + 30, st.t, st.c, { alpha: al });
    // illustrasyon alanı
    const mx = cx, my = y + 152;
    if (i === 0) {
      // anten + genişleyen küre
      circle(ctx, x + 62, my, 8, { fill: st.c });
      for (let k = 0; k < 4; k++) { const ph = mod(t * 0.3 + k / 4, 1); ctx.beginPath(); ctx.arc(x + 62, my, 18 + ph * 150, -0.7, 0.7); ctx.strokeStyle = withAlpha(st.c, (1 - ph) * 0.5); ctx.lineWidth = 2; ctx.stroke(); }
      line(ctx, x + 62, my - 78, x + 230, my - 78, { color: withAlpha('#ffffff', 0.22), lw: 1.2, dash: [4, 5] });
      text(ctx, 'küre alanı = 4πR²', x + 148, my - 90, { size: 10.5, family: 'mono', color: 'rgba(222,235,250,0.65)', align: 'center' });
    } else if (i === 1) {
      jetTop(ctx, mx, my, 0.9, st.c, { angle: -0.25 });
      circle(ctx, mx, my, 52, { stroke: withAlpha(st.c, 0.45), lw: 1.6, dash: [5, 5] });
      text(ctx, 'σ', mx, my - 64, { size: 20, family: 'mono', weight: 700, color: st.c, align: 'center' });
      // gelen dalga okları
      for (let k = 0; k < 3; k++) arrow(ctx, x + 28, my - 44 + k * 44, x + 86, my - 18 + k * 18, { color: withAlpha(st.c, 0.45), lw: 1.8, head: 8 });
    } else if (i === 2) {
      circle(ctx, mx, my, 9, { fill: st.c });
      for (let k = 0; k < 5; k++) { const an = (k / 5) * TAU; circle(ctx, mx + Math.cos(an) * 44, my + Math.sin(an) * 44, 3, { fill: withAlpha(st.c, 0.7) }); }
      for (let k = 0; k < 4; k++) { const ph = mod(t * 0.3 + k / 4, 1); circle(ctx, mx, my, 14 + ph * 82, { stroke: withAlpha(st.c, (1 - ph) * 0.4), lw: 1.8 }); }
      text(ctx, 'her yöne eşit saçılma', cx, my + 98, { size: 10.5, family: 'mono', color: 'rgba(222,235,250,0.6)', align: 'center' });
    } else {
      // çanak + küçük toplama konisi
      ctx.save(); ctx.translate(x + 152, my);
      ctx.beginPath(); ctx.moveTo(-10, -62); ctx.quadraticCurveTo(28, 0, -10, 62); ctx.strokeStyle = st.c; ctx.lineWidth = 3; ctx.stroke();
      text(ctx, 'Aₑ', 38, 6, { size: 17, family: 'mono', weight: 700, color: st.c });
      ctx.restore();
      for (let k = 0; k < 4; k++) { const ph = mod(t * 0.35 + k / 4, 1); line(ctx, x + 24, my - 70 + ph * 20 + k * 16, x + 142, my - 12 + k * 8, { color: withAlpha(st.c, 0.42 - k * 0.07), lw: 1.6 }); }
      text(ctx, 'küçük etkin açıklık', cx, my + 98, { size: 10.5, family: 'mono', color: 'rgba(222,235,250,0.6)', align: 'center' });
    }
    // formül kutusu
    D.roundRect(ctx, x + 18, y + h - 58, w - 36, 40, 10); ctx.fillStyle = 'rgba(7,13,24,0.85)'; ctx.fill(); ctx.strokeStyle = withAlpha(st.c, 0.28); ctx.lineWidth = 1.2; ctx.stroke();
    text(ctx, st.f, cx, y + h - 31, { size: 15.5, family: 'mono', weight: 600, color: '#f5f8fd', align: 'center' });
    // bağlantı oku
    if (i < 3) arrow(ctx, x + w + 2, y + 152, xs[i + 1] - 4, y + 152, { color: withAlpha(st.c, 0.6), lw: 2, head: 9 });
  });
  // hareketli sinyal noktası
  const dotS = mod(t * 0.09, 1);
  if (dotS < 0.97) { const dx = lerp(xs[0] + 60, xs[3] + 250, dotS); const dy = y + 152 + Math.sin(dotS * Math.PI * 4) * 24; glowDot(ctx, dx, dy, 4, a, 14, 0.85); }

  // Alt: büyük denklem
  eqBox(ctx, 80, 548, 1440, 112, 'SONUÇ — MONOSTATİK RADAR DENKLEMİ', 'P_r =  P_t · G² · λ² · σ  /  ( (4π)³ · R⁴ · L )', null, a, { formulaSize: 30, alpha: ep(u, 0.3, 0.5) });
  const terms = [
    ['P_t', 'tepe güç (W)', a], ['G²', 'iki yönlü kazanç', b], ['λ²', 'dalga boyu karesi', '#a78bfa'], ['σ', 'hedef RKA’sı', '#6ee7a8'],
    ['(4π)³', 'iki küresel yayılma', '#94a3b8'], ['R⁴', 'gidiş-dönüş menzil', '#f472b6'], ['L', 'sistem kaybı', '#f87171'],
  ];
  let tx = 80;
  terms.forEach((tm, i) => {
    const col = tm[2];
    const wTag = D.measureTag(ctx, `${tm[0]} = ${tm[1]}`, { size: 11, family: 'mono', padX: 10 }) + 6;
    if (tx + wTag > 1520) return;
    tag(ctx, tx, 700, `${tm[0]} = ${tm[1]}`, { color: col, bg: withAlpha(col, 0.1), border: withAlpha(col, 0.28), size: 11, family: 'mono', padX: 10, padY: 6, alpha: ep(u, 0.45 + i * 0.04, 0.55 + i * 0.04) });
    tx += Math.min(wTag, 210);
  });
  text(ctx, 'Dikkat: alıcı anten kazancı G, etkin açıklık Aₑ = Gλ²/(4π) üzerinden denkleme girer.', 80, 730, { size: 11.5, family: 'body', color: 'rgba(205,222,244,0.55)' });
}

// ===========================================================================
// SAHNE 2 — R⁴ Laneti ve Menzil Ölçeği
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('R⁴ Laneti ve Menzil Ölçeği', 'Menzili iki katına çıkarmak 16 kat güç ister; anten açıklığı ya da bant seçimi başka kapılar açar.');
  // Sol: güç bedeli çubukları
  panel(ctx, 80, 196, 660, 410, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.2), r: 18 });
  chip(ctx, 102, 224, 'AŞILMASI GEREKEN GÜÇ (P_t, diğerleri sabit)', a);
  const items = [
    { label: '1,0× menzil', value: 1, text: '1×', c: b },
    { label: '1,5× menzil', value: Math.pow(1.5, 4), text: '5,1×', c: '#6ee7a8' },
    { label: '2,0× menzil', value: 16, text: '16×', c: '#fbbf24' },
    { label: '2,5× menzil', value: Math.pow(2.5, 4), text: '39×', c: '#fb923c' },
    { label: '3,0× menzil', value: 81, text: '81×', c: '#f87171' },
  ];
  hBars(ctx, 102, 280, 616, items, { rowH: 58, max: 81, barH: 20, labelW: 0.34, color: a, alpha: ep(u, 0.05, 0.35) });
  text(ctx, 'P_t ∝ R⁴ : menzil doğrusal artarken güç dördüncü kuvvetle patlar.', 102, 590, { size: 12, family: 'mono', color: 'rgba(222,235,250,0.68)' });

  // Sağ: SNR–menzil eğrisi (50 km'de 9 dB referans)
  panel(ctx, 762, 196, 758, 410, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.2), r: 18 });
  chip(ctx, 784, 224, 'SNR – MENZİL (log eksen; 50 km’de 9 dB)', b);
  const gx = 838, gy = 268, gw = 646, gh = 268;
  const snrAt = (km) => 9.04 - 40 * Math.log10(km / 50);
  const mapX = (km) => gx + (Math.log10(km / 10) / Math.log10(300 / 10)) * gw;
  const mapY = (db) => gy + gh - clamp((db + 30) / 60, 0, 1) * gh;
  [-30, -20, -10, 0, 10, 20, 30].forEach((db) => { const yy = mapY(db); line(ctx, gx, yy, gx + gw, yy, { color: 'rgba(255,255,255,0.055)', lw: 1 }); text(ctx, `${db} dB`, gx - 10, yy + 4, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.5)', align: 'right' }); });
  [10, 25, 50, 100, 200, 300].forEach((km) => { const xx = mapX(km); line(ctx, xx, gy, xx, gy + gh, { color: 'rgba(255,255,255,0.05)', lw: 1 }); text(ctx, `${km} km`, xx, gy + gh + 20, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.5)', align: 'center' }); });
  // eğri (progressif çizim)
  const prog1 = ep(u, 0.12, 0.55);
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 180 * prog1; i++) {
    const km = 10 * Math.pow(300 / 10, i / 180);
    const xx = mapX(km), yy = mapY(snrAt(km));
    if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  ctx.strokeStyle = b; ctx.lineWidth = 3.2; ctx.lineJoin = 'round'; ctx.shadowColor = b; ctx.shadowBlur = 14; ctx.stroke(); ctx.restore();
  // 25/50/100 km işaretleri: her 2× menzil -12 dB
  [[25, 1], [50, 0], [100, -1]].forEach(([km, k]) => {
    const xx = mapX(km), yy = mapY(snrAt(km));
    const al = ep(u, 0.3 + (1 - k) * 0.12, 0.42 + (1 - k) * 0.12);
    if (al <= 0.05) return;
    circle(ctx, xx, yy, 7, { fill: '#07101c', stroke: withAlpha(b, 0.9), lw: 2, alpha: al });
    glowDot(ctx, xx, yy, 3.5, b, 10, al);
    tag(ctx, xx, yy - 26, `${km} km · ${k === 0 ? '+9,0' : k > 0 ? '+21,1' : '−3,0'} dB`, { color: '#08131a', bg: k === 0 ? '#fbbf24' : b, size: 11, align: 'center', family: 'mono', weight: 700, alpha: al });
  });
  // 2× menzil = 12 dB kayıp oku
  line(ctx, mapX(25), mapY(9.04), mapX(50), mapY(9.04), { color: withAlpha('#f472b6', 0.6), lw: 1.5, dash: [4, 4] });
  arrow(ctx, mapX(50), mapY(21.1), mapX(50), mapY(9.04), { color: '#f472b6', lw: 2, head: 9 });
  tag(ctx, mapX(50) + 86, mapY(15), '2× menzil = −12 dB', { color: '#f472b6', bg: 'rgba(7,13,24,0.86)', border: withAlpha('#f472b6', 0.3), size: 11, family: 'mono', align: 'center' });

  // Alt KPI kartları
  const cards = [
    { l: 'GÜÇ', v: '×16', s: '2× menzil için tepe gücü', c: '#fbbf24' },
    { l: 'ANTEN ÇAPI', v: '×2 → menzil ×2', s: 'Aynı bantta G² ∝ D⁴; kazanç ×16', c: b },
    { l: 'FREKANS', v: 'düşük f → az yağmur kaybı', s: 'Aynı açıklıkta kazanç düşer; büyük açıklık şart', c: '#6ee7a8' },
    { l: 'ENTEGRASYON', v: 'N darbe → +10log N', s: 'koherent entegrasyon: SNR ∝ N', c: '#a78bfa' },
  ];
  cards.forEach((cd, i) => {
    const x = 80 + i * 366, y = 632, w = 342, h = 92;
    kpi(ctx, x, y, w, h, cd.l, cd.v, cd.s, cd.c, { valueSize: 23, alpha: ep(u, 0.14 + i * 0.12, 0.26 + i * 0.12) });
  });
}

// ===========================================================================
// SAHNE 3 — RKA: Hedefin İmzası
// ===========================================================================
function rcsDbSm(degFromNose) {
  const th = (degFromNose * Math.PI) / 180;
  const a = Math.abs(Math.sin(th));
  return -10 + 22 * Math.pow(a, 2.6) + 1.5 * Math.cos(2 * th) * (1 - a);
}

function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('RKA: Hedefin İmzası', 'Radar kesit alanı geometrik alan değil, bakış açısına ve biçime bağlı bir yansıtma ölçüsüdür.');
  // Sol: bakış açısına göre RKA deseni
  panel(ctx, 80, 196, 700, 420, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.2), r: 18 });
  chip(ctx, 102, 224, 'BAKIŞ AÇISINA GÖRE RKA (dBsm)', a);
  const cx = 430, cy = 420, Rmax = 160;
  // polar ızgara: -20..+15 dBsm
  for (let k = 1; k <= 3; k++) circle(ctx, cx, cy, (Rmax * k) / 3, { stroke: 'rgba(255,255,255,0.08)', lw: 1 });
  for (let an = 0; an < 360; an += 30) { const r = (an * Math.PI) / 180; line(ctx, cx, cy, cx + Math.cos(r) * Rmax, cy + Math.sin(r) * Rmax, { color: 'rgba(255,255,255,0.05)', lw: 1 }); }
  // desen: uçak burnu sağa baksın (0° = sağ)
  const dbMin = -20, dbMax = 16;
  const radOf = (db) => clamp((db - dbMin) / (dbMax - dbMin), 0.04, 1) * Rmax;
  const pts = [];
  for (let i = 0; i <= 360; i++) {
    const deg = i - 180; // -180..180, burna göre
    const db = rcsDbSm(deg);
    const rr = radOf(db) * (0.3 + 0.7 * ep(u, 0.05, 0.5));
    const an = (deg * Math.PI) / 180;
    pts.push([cx + Math.cos(an) * rr, cy + Math.sin(an) * rr]);
  }
  ctx.save(); ctx.beginPath(); ctx.moveTo(cx, cy); pts.forEach((p) => ctx.lineTo(p[0], p[1])); ctx.closePath();
  const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, Rmax); g.addColorStop(0, withAlpha(a, 0.26)); g.addColorStop(1, withAlpha(a, 0.05)); ctx.fillStyle = g; ctx.fill();
  ctx.beginPath(); pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]))); ctx.strokeStyle = a; ctx.lineWidth = 2.4; ctx.shadowColor = a; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
  // uçak
  jetTop(ctx, cx, cy, 1.35, '#f5f8fd', { angle: 0, alpha: 0.95 });
  // tarama yönü: -80..+80 salınım (burna göre sağ/sol)
  const sweepDeg = 80 * Math.sin(t * 0.7);
  const an = (sweepDeg * Math.PI) / 180;
  const rrEnd = radOf(rcsDbSm(sweepDeg)) + 12;
  line(ctx, cx, cy, cx + Math.cos(an) * Rmax, cy + Math.sin(an) * Rmax, { color: withAlpha(b, 0.4), lw: 1.5, dash: [5, 5] });
  glowDot(ctx, cx + Math.cos(an) * Rmax, cy + Math.sin(an) * Rmax, 5, b, 14, 1);
  // açıklama ve anlık okuma
  const curDb = rcsDbSm(sweepDeg), curM2 = Math.pow(10, curDb / 10);
  text(ctx, 'bakış açısı', cx, 252, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.5)', align: 'center' });
  const sideDb = rcsDbSm(90), noseDb = rcsDbSm(0);
  tag(ctx, 102, 260, `burun: ${noseDb.toFixed(1)} dBsm`, { color: b, bg: 'rgba(7,13,24,0.85)', border: withAlpha(b, 0.3), size: 11, family: 'mono' });
  tag(ctx, 102, 296, `yan: ${sideDb.toFixed(1)} dBsm`, { color: '#f87171', bg: 'rgba(7,13,24,0.85)', border: withAlpha('#f87171', 0.3), size: 11, family: 'mono' });
  panel(ctx, 122, 560, 618, 62, { fill: 'rgba(7,13,24,0.82)', stroke: withAlpha(b, 0.25), r: 12 });
  text(ctx, `anlık: ${curDb > 0 ? '+' : ''}${curDb.toFixed(1)} dBsm  ≈ ${curM2 < 1 ? curM2.toFixed(2) : curM2.toFixed(1)} m²`, 148, 598, { size: 18, family: 'mono', weight: 600, color: b });
  text(ctx, `açı: ${sweepDeg.toFixed(0)}°`, 710, 598, { size: 13, family: 'mono', color: 'rgba(205,222,244,0.6)', align: 'right' });
  text(ctx, `Aynı uçak (örnek model): burundan ~${(10 ** (noseDb / 10)).toFixed(2)} m², yandan ~${(10 ** (sideDb / 10)).toFixed(1)} m²; gerçekte 10–100 kat değişebilir.`, 148, 616, { size: 10.5, family: 'body', color: 'rgba(205,222,244,0.55)' });

  // Sağ: RKA büyüklük skalası
  panel(ctx, 804, 196, 716, 420, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.2), r: 18 });
  chip(ctx, 826, 224, 'TİPİK RKA ÖLÇEĞİ (logaritmik, m²)', b);
  const rows = [
    { l: 'Kuş', db: -30, s: '0,001 m²', c: '#94a3b8' },
    { l: 'Taktik İHA', db: -13, s: '0,05 m²', c: '#6ee7a8' },
    { l: 'Seyir füzesi', db: -7, s: '0,2 m²', c: '#fbbf24' },
    { l: 'Modern avcı uçağı', db: 3, s: '2 m² (yöne göre)', c: '#fb923c' },
    { l: 'Küçük tekne', db: 8, s: '≈ 6 m²', c: '#38bdf8' },
    { l: 'Fırkateyn', db: 38, s: '≈ 6 000 m²', c: '#ef4444' },
  ];
  const bx = 954, bw = 530, dbMin2 = -35, dbMax2 = 45, vx = (db) => bx + ((db - dbMin2) / (dbMax2 - dbMin2)) * bw;
  rows.forEach((r, i) => {
    const yy = 284 + i * 48;
    const al = ep(u, 0.06 + i * 0.09, 0.16 + i * 0.09);
    text(ctx, r.l, 826, yy + 4, { size: 12.5, family: 'mono', color: 'rgba(224,236,250,0.86)', alpha: al });
    D.roundRect(ctx, bx, yy - 9, bw, 16, 6); ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fill();
    const g2 = ctx.createLinearGradient(bx, 0, bx + bw, 0); g2.addColorStop(0, withAlpha(r.c, 0.35)); g2.addColorStop(1, r.c);
    D.roundRect(ctx, bx, yy - 9, Math.max(8, (vx(r.db) - bx) * al), 16, 6); ctx.fillStyle = g2; ctx.fill();
    glowDot(ctx, vx(r.db), yy - 1, 4, r.c, 10, al);
    text(ctx, r.s, 1500, yy + 4, { size: 11, family: 'mono', color: r.c, align: 'right', alpha: al });
  });
  text(ctx, 'dBsm = 10·log₁₀(σ / 1 m²).  0 dBsm = 1 m²;  +20 dBsm = 100 m²;  −20 dBsm = 0,01 m².', 826, 590, { size: 11, family: 'mono', color: 'rgba(205,222,244,0.6)' });

  // Alt: tanım + köşe reflektör
  panel(ctx, 80, 634, 1440, 88, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha('#6ee7a8', 0.24), r: 16 });
  text(ctx, 'σ = 4π · lim  R² · |E_s|² / |E_i|²', 104, 676, { size: 21, family: 'mono', weight: 600, color: '#f5f8fd' });
  text(ctx, 'Tanım: dönen güç yoğunluğunun gelen yoğunluğa oranının 4π ile ölçeklenmesi. Gerçek geometrik alan değildir.', 104, 704, { size: 11, family: 'body', color: 'rgba(216,229,246,0.64)' });
  text(ctx, 'Köşe reflektör (a = 0,5 m, λ = 3 cm): σ_max ≈ 4π a⁴ / (3λ²) ≈ 291 m²', 1498, 676, { size: 13, family: 'mono', weight: 600, color: '#6ee7a8', align: 'right' });
  text(ctx, 'Gizlenme: biçimlendirme + RAM + frekans seçici yüzeylerle RKA’yı düşürme.', 1498, 704, { size: 11, family: 'body', color: 'rgba(216,229,246,0.6)', align: 'right' });
}

// ===========================================================================
// SAHNE 4 — Gürültü, Kayıp ve SNR
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Gürültü, Kayıp ve SNR', 'Yankı gürültüyle yarışır: kTB·F tabanı, kayıplar ve eşik bir araya gelince menzil kısalır.');
  // Sol: dB bütçesi
  panel(ctx, 80, 196, 820, 424, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(a, 0.2), r: 18 });
  chip(ctx, 102, 224, 'ÖRNEK BÜTÇE — X-BANDI, 10 MHz, 50 km', a);
  const rows = [
    ['P_t', '100 kW tepe', 80, '#fbbf24'],
    ['+ 2G', '40 dBi anten (iki yön)', 80, b],
    ['λ²', '9,5 GHz → 3,16 cm', -30.02, '#a78bfa'],
    ['σ', '5 m² hedef', 6.99, '#6ee7a8'],
    ['(4π)³', 'Küresel yayılma', -32.98, '#94a3b8'],
    ['R⁴', '50 km gidiş-dönüş', -187.96, '#f472b6'],
    ['L', 'Sistem kaybı 8 dB', -8, '#f87171'],
  ];
  let acc = 0; const bx0 = 300, cxZero = 640, scale = 2.05;
  rows.forEach((r, i) => {
    const yy = 266 + i * 32;
    const al = ep(u, 0.03 + i * 0.08, 0.13 + i * 0.08);
    acc += r[2];
    text(ctx, r[0], 102, yy + 5, { size: 12.5, family: 'mono', weight: 700, color: r[3], alpha: al });
    text(ctx, r[1], 154, yy + 5, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.58)', alpha: al });
    line(ctx, cxZero, yy - 8, cxZero, yy + 8, { color: 'rgba(255,255,255,0.18)', lw: 1 });
    const wpx = Math.abs(r[2]) * scale * al;
    if (r[2] >= 0) { D.roundRect(ctx, cxZero, yy - 7, Math.max(2, wpx), 14, 5); ctx.fillStyle = withAlpha(r[3], 0.82); ctx.fill(); }
    else { D.roundRect(ctx, cxZero - Math.max(2, wpx), yy - 7, Math.max(2, wpx), 14, 5); ctx.fillStyle = withAlpha(r[3], 0.55); ctx.fill(); }
    text(ctx, `${r[2] >= 0 ? '+' : '−'}${Math.abs(r[2]).toFixed(2)} dB`, 808, yy + 5, { size: 11.5, family: 'mono', weight: 600, color: r[3], align: 'right', alpha: al });
    text(ctx, `${acc.toFixed(1)}`, 878, yy + 5, { size: 11, family: 'mono', color: 'rgba(205,222,244,0.52)', align: 'right', alpha: al });
  });
  line(ctx, 102, 506, 878, 506, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  text(ctx, 'Alınan yankı (kayıplı)', 102, 536, { size: 13, family: 'mono', color: 'rgba(224,236,250,0.8)' });
  text(ctx, '−92,0 dBm', 878, 536, { size: 18, family: 'mono', weight: 700, color: '#f5f8fd', align: 'right' });
  text(ctx, 'Gürültü: kTB + NF = −101,0 dBm', 102, 568, { size: 13, family: 'mono', color: 'rgba(224,236,250,0.8)' });
  text(ctx, `SNR = +9,0 dB`, 878, 568, { size: 18, family: 'mono', weight: 700, color: '#fbbf24', align: 'right' });
  text(ctx, 'Kayıplar yankıya −8 dB ekler; gürültü figürü 3 dB gürültü tabanını yükseltir. İkisi de SNR’den düşer.', 102, 600, { size: 11.5, family: 'body', color: 'rgba(205,222,244,0.55)' });

  // Sağ: SNR göstergesi ve menzil sonucu
  panel(ctx, 924, 196, 596, 424, { fill: 'rgba(8,14,26,0.72)', stroke: withAlpha(b, 0.2), r: 18 });
  chip(ctx, 946, 224, 'EŞİKLE KIYAS', b);
  // yatay dB cetveli 0..25 dB
  const gx = 966, gw = 512, gy = 316;
  D.roundRect(ctx, gx, gy - 12, gw, 24, 10); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
  const mapDb = (db) => gx + clamp(db / 25, 0, 1) * gw;
  const gGrad = ctx.createLinearGradient(gx, 0, gx + gw, 0); gGrad.addColorStop(0, '#f87171'); gGrad.addColorStop(0.42, '#fbbf24'); gGrad.addColorStop(0.52, '#6ee7a8'); gGrad.addColorStop(1, '#6ee7a8');
  D.roundRect(ctx, gx, gy - 12, mapDb(9.04) - gx, 24, 10); ctx.fillStyle = gGrad; ctx.fill();
  // eşik
  const thX = mapDb(13);
  line(ctx, thX, gy - 34, thX, gy + 34, { color: '#ffffff', lw: 2.2 });
  tag(ctx, thX, gy - 48, 'eşik 13 dB', { color: '#08131a', bg: '#ffffff', size: 11, align: 'center', family: 'mono', weight: 700 });
  glowDot(ctx, mapDb(9.04), gy, 6, '#fbbf24', 14, 1);
  tag(ctx, mapDb(9.04), gy + 40, 'SNR 9,0 dB', { color: '#fbbf24', bg: 'rgba(7,13,24,0.9)', border: withAlpha('#fbbf24', 0.35), size: 11.5, align: 'center', family: 'mono', weight: 700 });
  for (let d = 0; d <= 25; d += 5) text(ctx, `${d}`, mapDb(d), gy + 66, { size: 10, family: 'mono', color: 'rgba(205,222,244,0.48)', align: 'center' });
  // 4 dB eksik
  line(ctx, mapDb(9.04), gy - 20, mapDb(9.04), gy - 20, { color: '#fff', lw: 1 });
  line(ctx, mapDb(9.04), gy - 26, thX, gy - 26, { color: '#f87171', lw: 1.6, dash: [4, 4] });
  text(ctx, '4,0 dB eksik', (mapDb(9.04) + thX) / 2, gy - 34, { size: 11, family: 'mono', color: '#f87171', align: 'center', weight: 600 });
  // Menzil sonucu
  panel(ctx, 948, 434, 546, 164, { fill: 'rgba(7,13,24,0.82)', stroke: withAlpha('#f472b6', 0.3), r: 14 });
  text(ctx, 'MENZİL SONUCU', 968, 460, { size: 10.5, family: 'mono', weight: 600, color: '#f472b6', ls: 1.0 });
  text(ctx, 'R_max = R · 10^((SNR − eşik)/40)', 968, 494, { size: 15.5, family: 'mono', weight: 600, color: '#f5f8fd' });
  text(ctx, '= 50 · 10^(−4/40) ≈ 39,8 km', 968, 524, { size: 15.5, family: 'mono', color: '#f472b6' });
  // çubukla 50 vs 40
  const barX = 968, barW = 330;
  text(ctx, 'istenen 50 km', barX, 556, { size: 10.5, family: 'mono', color: 'rgba(205,222,244,0.55)' });
  D.roundRect(ctx, barX, 562, barW, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  text(ctx, `ulaşılan ${(39.8).toFixed(1).replace('.', ',')} km`, barX, 592, { size: 10.5, family: 'mono', color: '#f472b6' });
  D.roundRect(ctx, barX, 598, barW * (39.8 / 50), 8, 4); ctx.fillStyle = '#f472b6'; ctx.fill();
  text(ctx, '10^(−4/40) = 0,794', 1490, 588, { size: 11.5, family: 'mono', color: 'rgba(205,222,244,0.6)', align: 'right' });

  // Alt formül şeridi
  eqBox(ctx, 80, 638, 1440, 86, 'ÜÇ TEMEL BAĞINTI', 'N = −174 dBm + 10log₁₀B + F      SNR = P_r − N      R_max ∝ 10^(SNR/40)', null, '#6ee7a8', { formulaSize: 19, alpha: ep(u, 0.3, 0.55) });
}

export function renderCh02(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
