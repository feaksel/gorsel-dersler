// Bölüm 12 — Modern RF: 5G, AESA, Uydu (4 sahne)
import * as D from '../engine/draw.js';
import {
  TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, tag, arrow, glowDot,
  flowDots, fmt, photoWithCredit, drawPolarPattern, block,
} from './rf-common.js';
import {
  arrayPatternDb, arrayHpbwDeg, dishGainDbi, fsplDb, noiseFloorDbm, propagationDelayMs, C0,
} from '../data/rf-math.js';

const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// ===========================================================================
// SAHNE 1 — Hüzme Şekillendirme ve Massive MIMO
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Hüzme Şekillendirme ve Massive MIMO', '64T64R baz istasyonu: 256 elemanlı dizi ≈ 24 dB dizi kazancı + 5 dBi yama ≈ 29 dBi. Kazanç mmWave yol kaybını dengeler.');
  // Sol: baz istasyonu paneli + kullanıcılar + hüzmeler
  const P = { x: 80, y: 212, w: 840, h: 520 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'MASSIVE MIMO  ·  ÇOK KULLANICILI HÜZME ŞEKİLLENDİRME', P.x + 24, P.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.6 });
  // panel (8×8)
  const px0 = P.x + 58, py0 = P.y + 150, pw = 150, ph = 300;
  roundRect(ctx, px0, py0, pw, ph, 14); ctx.fillStyle = 'rgba(12,22,40,0.92)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.65); ctx.lineWidth = 2.2; ctx.stroke();
  text(ctx, '64T64R', px0 + pw / 2, py0 - 20, { size: 13, family: 'mono', weight: 700, color: a, align: 'center' });
  text(ctx, '256 eleman', px0 + pw / 2, py0 - 40, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.6)', align: 'center' });
  for (let r = 0; r < 10; r++) for (let c = 0; c < 5; c++) {
    const ex = px0 + 16 + c * 25, ey = py0 + 16 + r * 27;
    const gl = 0.4 + 0.6 * Math.abs(Math.sin(t * 2.4 + r * 0.5 + c * 0.3));
    roundRect(ctx, ex, ey, 20, 22, 4); ctx.fillStyle = D.mix('#172b47', a, 0.2 + 0.25 * gl); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.28 + 0.25 * gl); ctx.lineWidth = 1; ctx.stroke();
  }
  // kullanıcılar (hareketli)
  const users = [
    { name: 'Kullanıcı A', baseY: 300, amp: 32, sp: 0.5, ph: 0.2, col: '#34d399', freq: '3,5 GHz' },
    { name: 'Kullanıcı B', baseY: 424, amp: 42, sp: 0.4, ph: 1.9, col: '#fbbf24', freq: '3,5 GHz' },
    { name: 'Kullanıcı C', baseY: 544, amp: 28, sp: 0.62, ph: 3.4, col: '#f472b6', freq: '28 GHz' },
  ];
  const ux = P.x + 600;
  // hüzme ışınları (kullanıcı başına)
  const beamTargets = [];
  users.forEach((us, i) => {
    const uy = us.baseY + Math.sin(t * us.sp + us.ph) * us.amp;
    beamTargets.push({ x: ux + Math.sin(t * us.sp + us.ph + 1) * 26, y: uy });
  });
  users.forEach((us, i) => {
    const tg = beamTargets[i];
    const sxp = px0 + pw, syp = py0 + ph / 2 + (i - 1) * 34;
    // hüzme konisi: panelden kullanıcıya doğru daralan ışın (dizi kazancı)
    const dx = tg.x - sxp, dy = tg.y - syp, len = Math.hypot(dx, dy), ang = Math.atan2(dy, dx);
    ctx.save(); ctx.translate(sxp, syp); ctx.rotate(ang);
    const bg = ctx.createLinearGradient(0, 0, len, 0);
    bg.addColorStop(0, withAlpha(us.col, 0.55)); bg.addColorStop(0.7, withAlpha(us.col, 0.18)); bg.addColorStop(1, withAlpha(us.col, 0.03));
    ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(len, -16); ctx.lineTo(len, 16); ctx.lineTo(0, 8); ctx.closePath(); ctx.fill();
    // yan loblar
    for (let k = 0; k < 2; k++) {
      ctx.strokeStyle = withAlpha(us.col, 0.12); ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(len * 0.2, -10); ctx.quadraticCurveTo(len * 0.55, -40 - k * 18, len * 0.85, -34 - k * 12); ctx.stroke();
    }
    ctx.restore();
    // veri paketleri
    if (i < 2) {
      flowDots(ctx, (s) => [lerp(sxp, tg.x, s), lerp(syp, tg.y, s)], t, { count: 3, speed: 0.32 + i * 0.05, size: 2.8, color: us.col, tail: 1, offset: i * 0.3 });
    }
    // kullanıcı ikonu
    circle(ctx, tg.x, tg.y - 12, 8, { fill: 'none', stroke: us.col, lw: 2.2 });
    line(ctx, tg.x, tg.y - 4, tg.x, tg.y + 16, { color: us.col, lw: 2.4 });
    line(ctx, tg.x - 10, tg.y + 4, tg.x + 10, tg.y + 4, { color: us.col, lw: 2 });
    tag(ctx, tg.x + 20, tg.y - 8, `${us.name} · ${us.freq}`, { color: '#07101a', bg: us.col, size: 9.8, weight: 700, upper: false, padX: 7, padY: 3.5 });
  });
  text(ctx, 'Aynı kaynak aynı anda birden çok kullanıcıya bağımsız hüzme yöneltir (MU-MIMO).', P.x + 24, P.y + P.h - 20, { size: 10.8, family: 'body', weight: 500, color: 'rgba(212,226,246,0.72)' });

  // Sağ üst: kazanç hesabı
  const R = { x: 940, y: 212, w: 580, h: 244 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, '256 ELEMANLI DİZİ KAZANCI', R.x + 24, R.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 0.7 });
  const rows = [
    ['Dizi faktörü 10log₁₀(256)', '+24,08 dB', '#34d399'],
    ['Yama eleman kazancı (tipik)', '+5,0 dBi', a],
    ['Toplam ideal kazanç', '≈ +29,1 dBi', '#fbbf24'],
    ['Tarama kaybı (60°)', 'cos60° ≈ −3 dB', '#fb7185'],
  ];
  rows.forEach(([k, v, col], i) => {
    const yy = R.y + 62 + i * 42;
    text(ctx, k, R.x + 24, yy, { size: 11.2, family: 'mono', color: 'rgba(206,222,244,0.62)' });
    text(ctx, v, R.x + R.w - 24, yy, { size: 14, family: 'mono', weight: 600, color: col, align: 'right' });
    line(ctx, R.x + 24, yy + 13, R.x + R.w - 24, yy + 13, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });
  text(ctx, '28 GHz’de 1 km FSPL ≈ 121,4 dB; dizi kazancı bu kaybı büyük ölçüde telafi eder.', R.x + 24, R.y + R.h - 16, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.58)' });

  // Sağ alt: hüzme şekillendirme türleri
  const B = { x: 940, y: 476, w: 580, h: 256 };
  panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'ANALOG → DİJİTAL → HİBRİT', B.x + 24, B.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.7 });
  const types = [
    ['ANALOG', 'Tek RF zinciri + faz kaydırıcılar; hüzme yönlenir, esneklik sınırlı.', '#94a3b8'],
    ['DİJİTAL', 'Her elemanda kendi ADC/DAC zinciri; tam esneklik, en yüksek maliyet ve güç.', b],
    ['HİBRİT', 'Alt dizilerle analog + dijital; maliyet ve esneklik dengelenir.', '#34d399'],
  ];
  types.forEach(([ti, sub, col], i) => {
    const yy = B.y + 54 + i * 66;
    panel(ctx, B.x + 24, yy, B.w - 48, 56, { fill: D.mix('#08101d', col, 0.05), stroke: withAlpha(col, 0.2), r: 11 });
    roundRect(ctx, B.x + 36, yy + 12, 4, 32, 2); ctx.fillStyle = col; ctx.fill();
    text(ctx, ti, B.x + 50, yy + 23, { size: 10.4, family: 'mono', weight: 700, color: col });
    text(ctx, sub, B.x + 50, yy + 42, { size: 10.4, family: 'body', weight: 500, color: 'rgba(214,228,247,0.76)', maxWidth: B.w - 100 });
  });
  void u; void arrayHpbwDeg;
}

// ===========================================================================
// SAHNE 2 — AESA ve Elektronik Tarama
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('AESA ve Elektronik Tarama', 'Her elemanda T/R modülü: hüzme mikrosaniyeler içinde tararlanır, çoklu hüzme ve adaptif sıfırlar oluşur; bedeli maliyet ve ısıdır.');
  const steer = 42 * Math.sin(t * 0.4);
  const jammer = -34 + 12 * Math.sin(t * 0.3);
  const pat = (deg) => {
    const main = arrayPatternDb(16, 0.5, deg, steer);
    // jammer yönünde adaptif sıfır (derin çentik)
    const nullDepth = -22 * Math.exp(-Math.pow((((deg - jammer + 540) % 360) - 180) / 6, 2));
    return Math.min(0, main + nullDepth);
  };
  // Sol üst: AESA paneli
  const P = { x: 80, y: 212, w: 860, h: 268 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'AESA PANELİ  ·  12×8 T/R MODÜLÜ  ·  ELEKTRONİK TARAMA', P.x + 24, P.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.6 });
  text(ctx, `ana hüzme ${steer >= 0 ? '+' : '−'}${fmt(Math.abs(steer), 0)}°  ·  jammer ${jammer >= 0 ? '+' : '−'}${fmt(Math.abs(jammer), 0)}°`, P.x + P.w - 24, P.y + 30, { size: 11.2, family: 'mono', weight: 600, color: '#fbbf24', align: 'right' });
  const gx0 = P.x + 76, gy0 = P.y + 56, cell = 15, gap = 3.4;
  const sr = Math.sin((steer * Math.PI) / 180);
  for (let c = 0; c < 12; c++) for (let r = 0; r < 8; r++) {
    const ex = gx0 + c * (cell + gap), ey = gy0 + r * (cell + gap);
    const ph = (c - 5.5) * sr * 0.55;
    const gl = 0.45 + 0.55 * Math.sin(t * 3 + ph * 5 + r * 0.25) ** 2;
    roundRect(ctx, ex, ey, cell, cell, 3.5); ctx.fillStyle = D.mix('#13233b', a, 0.15 + 0.4 * gl); ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.25 + 0.3 * gl); ctx.lineWidth = 1; ctx.stroke();
  }
  // hüzme ve jammer oku
  const pRx = gx0 + 12 * (cell + gap) + 30, pRy = gy0 + 4 * (cell + gap);
  const beamLen = 250;
  ctx.save(); ctx.translate(pRx, pRy); ctx.rotate((steer * Math.PI) / 180);
  const bg = ctx.createLinearGradient(0, 0, beamLen, 0);
  bg.addColorStop(0, withAlpha('#fbbf24', 0.55)); bg.addColorStop(1, withAlpha('#fbbf24', 0));
  ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(0, -7); ctx.lineTo(beamLen, -22); ctx.lineTo(beamLen, 22); ctx.lineTo(0, 7); ctx.closePath(); ctx.fill();
  ctx.restore();
  // jammer ikonu ve sıfır işareti
  const jx = P.x + P.w - 44, jy = pRy + Math.sin((jammer * Math.PI) / 180) * 160;
  glowDot(ctx, jx, jy, 5, '#fb7185', 10, 1);
  text(ctx, 'jammer', jx, jy + 20, { size: 9.4, family: 'mono', weight: 600, color: '#fb7185', align: 'center' });
  text(ctx, 'adaptif sıfır', P.x + 578, P.y + 208, { size: 10.4, family: 'mono', weight: 600, color: '#fb7185' });
  text(ctx, 'T/R modülü: PA + LNA + faz kaydırıcı + zayıflatıcı + koruma', P.x + 24, P.y + P.h - 18, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.6)' });

  // Sol alt: polar desen
  const S = { x: 80, y: 498, w: 860, h: 234 };
  panel(ctx, S.x, S.y, S.w, S.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'DİZİ DESENİ  ·  ANA HÜZME + ADAPTİF SIFIR', S.x + 24, S.y + 28, { size: 10.4, family: 'mono', weight: 600, color: b, ls: 0.6 });
  drawPolarPattern(ctx, S.x + 212, S.y + 118, 84, pat, { color: a, color2: b, range: 40, rings: [0, -10, -20], stepDeg: 1, lw: 2.2, labelEvery: 45, ringLabels: false });
  const rows2 = [
    ['Ana hüzme', `${steer >= 0 ? '+' : '−'}${fmt(Math.abs(steer), 1)}°`],
    ['Sıfır yönü', `${jammer >= 0 ? '+' : '−'}${fmt(Math.abs(jammer), 1)}°`],
    ['Taranma süresi', 'mikrosaniye mertebesi'],
    ['Hüzme sayısı', 'çoklu (eşzamanlı)'],
  ];
  rows2.forEach(([k, v], i) => {
    const yy = S.y + 58 + i * 42;
    text(ctx, k, S.x + 400, yy, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.6)' });
    text(ctx, v, S.x + S.w - 24, yy, { size: 13, family: 'mono', weight: 600, color: i === 1 ? '#fb7185' : i === 0 ? '#fbbf24' : '#f5f9fe', align: 'right' });
  });

  // Sağ: foto + özellikler
  photoWithCredit(ctx, 'img/history/radar-antenna.webp', 960, 212, 560, 226, 'US Army · Public domain', {
    accent: a, t, alignY: 0.45, kenBurns: 0.045, badge: 'RADAR ANTENİ', caption: 'AESA panelleri düzlemsel T/R modül dizileridir',
  });
  const R = { x: 960, y: 456, w: 560, h: 276 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'NEDEN AESA?  ·  NELER KAZANDIRIR?', R.x + 24, R.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 0.7 });
  const feats = [
    ['Hızlı tarama', 'Mekanik dönüş yok; hüzme mikrosaniyelerde yön değiştirir.', a],
    ['Çoklu hüzme', 'Aynı anda arama, takip ve iletişim; zaman paylaşımlı görevler.', '#34d399'],
    ['Adaptif sıfır & LPI', 'Girişim yönüne sıfır; düşük olasılıklı kesişme dalga biçimleri.', '#fbbf24'],
    ['GaN güç & ısı', 'Yüksek güç yoğunluğu; bedeli maliyet, güç dağıtımı ve soğutma.', '#fb7185'],
  ];
  feats.forEach(([k, v, col], i) => {
    const yy = R.y + 58 + i * 52;
    roundRect(ctx, R.x + 24, yy + 2, 4, 36, 2); ctx.fillStyle = col; ctx.fill();
    text(ctx, k, R.x + 38, yy + 13, { size: 10.8, family: 'body', weight: 700, color: '#f4f8fd' });
    text(ctx, v, R.x + 38, yy + 31, { size: 10.4, family: 'body', weight: 500, color: 'rgba(212,226,246,0.72)', maxWidth: R.w - 64 });
  });
  void u;
}

// ===========================================================================
// SAHNE 3 — Uydu Haberleşmesi
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Uydu Haberleşmesi', 'GEO 35 786 km → RTT 239 ms, FSPL(12 GHz) 205,1 dB. LEO 550 km → RTT 3,7 ms, FSPL 168,8 dB. Yörünge seçimi bütçeyi belirler.');
  // Sol: Telstar foto
  photoWithCredit(ctx, 'img/history/telstar.webp', 80, 212, 420, 320, 'Science Museum Group · CC BY 4.0', {
    accent: a, t, alignY: 0.45, kenBurns: 0.05, badge: 'TELSTAR 1 · 1962', caption: 'İlk aktif transatlantik iletişim uydusu',
  });
  // Sol alt: yörünge karşılaştırma kartları
  const L = { x: 80, y: 548, w: 420, h: 184 };
  panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 18 });
  text(ctx, 'YÖRÜNGE KARŞILAŞTIRMASI', L.x + 20, L.y + 28, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 0.6 });
  const orbits = [
    ['GEO', '35 786 km', 'RTT 238,7 ms', 'FSPL 205,1 dB', '#fbbf24'],
    ['LEO', '550 km', 'RTT 3,67 ms', 'FSPL 168,8 dB', '#34d399'],
  ];
  orbits.forEach(([n, alt, rtt, fs, col], i) => {
    const yy = L.y + 52 + i * 62;
    panel(ctx, L.x + 18, yy, L.w - 36, 54, { fill: D.mix('#08101d', col, 0.06), stroke: withAlpha(col, 0.24), r: 11 });
    text(ctx, n, L.x + 30, yy + 22, { size: 13, family: 'mono', weight: 700, color: col });
    text(ctx, alt, L.x + 78, yy + 22, { size: 11.2, family: 'mono', weight: 600, color: '#f4f8fd' });
    text(ctx, `${rtt} · ${fs}`, L.x + 30, yy + 42, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.68)' });
  });

  // Sağ üst: yörünge görseli
  const O = { x: 520, y: 212, w: 500, h: 320 };
  panel(ctx, O.x, O.y, O.w, O.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'YÖRÜNGELER VE YAYILMA GECİKMESİ', O.x + 20, O.y + 28, { size: 10.2, family: 'mono', weight: 600, color: b, ls: 0.5 });
  // Dünya
  const ex = O.x + 110, ey = O.y + 196, er = 62;
  const eg = ctx.createRadialGradient(ex - 20, ey - 20, 6, ex, ey, er);
  eg.addColorStop(0, '#2b6ca8'); eg.addColorStop(1, '#0d2a48');
  circle(ctx, ex, ey, er, { fill: eg, stroke: withAlpha(a, 0.45), lw: 1.6 });
  for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.ellipse(ex, ey, er * (0.45 + k * 0.25), er, 0, 0, TAU); ctx.strokeStyle = 'rgba(190,220,255,0.16)'; ctx.lineWidth = 1; ctx.stroke(); }
  // GEO yörünge (uzak) ve LEO
  ctx.beginPath(); ctx.ellipse(ex, ey, 360, 170, -0.18, -1.05, 0.95); ctx.strokeStyle = withAlpha('#fbbf24', 0.5); ctx.lineWidth = 1.6; ctx.setLineDash([5, 5]); ctx.stroke(); ctx.setLineDash([]);
  ctx.beginPath(); ctx.ellipse(ex, ey, 128, 74, -0.18, -1.15, 1.0); ctx.strokeStyle = withAlpha('#34d399', 0.6); ctx.lineWidth = 1.6; ctx.stroke();
  // GEO uydu (yavaş)
  const gAng = 0.35 + t * 0.06;
  const gx = ex + Math.cos(Math.PI + gAng * 0.9) * 330 * 0.82 + 60, gy = ey - 170 + Math.sin(gAng + 0.5) * 24;
  // daha basit: GEO uydu sabit üst sağda hafif salınımlı
  const gsx = O.x + 388 + Math.sin(t * 0.4) * 8, gsy = O.y + 82 + Math.cos(t * 0.4) * 5;
  roundRect(ctx, gsx - 14, gsy - 9, 28, 18, 5); ctx.fillStyle = withAlpha('#fbbf24', 0.2); ctx.fill(); ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 1.8; ctx.stroke();
  line(ctx, gsx - 26, gsy, gsx - 14, gsy, { color: '#fbbf24', lw: 1.8 }); line(ctx, gsx + 14, gsy, gsx + 26, gsy, { color: '#fbbf24', lw: 1.8 });
  text(ctx, 'GEO', gsx, gsy - 18, { size: 10, family: 'mono', weight: 700, color: '#fbbf24', align: 'center' });
  // LEO uydu (hızlı)
  const lAng = t * 0.9;
  const lsx = ex + Math.cos(lAng) * 122, lsy = ey - 36 + Math.sin(lAng) * 50 - 10;
  circle(ctx, lsx, lsy, 5, { fill: '#34d399' });
  text(ctx, 'LEO', lsx, lsy - 14, { size: 9.4, family: 'mono', weight: 700, color: '#34d399', align: 'center' });
  // yer istasyonu
  const stx = ex + 42, sty = ey + 44;
  line(ctx, stx, sty + 16, stx, sty - 14, { color: '#fff', lw: 2.4 });
  ctx.beginPath(); ctx.arc(stx, sty - 14, 11, Math.PI * 0.1, Math.PI * 0.9, true); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.2; ctx.stroke();
  text(ctx, 'yer istasyonu', stx + 20, sty + 30, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.66)' });
  // bağlantı çizgileri + paketler
  line(ctx, stx, sty - 22, gsx - 6, gsy + 10, { color: withAlpha('#fbbf24', 0.4), lw: 1.4, dash: [4, 4] });
  line(ctx, stx, sty - 22, lsx, lsy + 4, { color: withAlpha('#34d399', 0.5), lw: 1.4 });
  flowDots(ctx, (s) => [lerp(stx, gsx - 6, s), lerp(sty - 22, gsy + 10, s)], t, { count: 2, speed: 0.25, size: 2.6, color: '#fbbf24', tail: 1 });
  flowDots(ctx, (s) => [lerp(stx, lsx, s), lerp(sty - 22, lsy + 4, s)], t, { count: 2, speed: 0.6, size: 2.6, color: '#34d399', tail: 1, offset: 0.4 });
  text(ctx, 'ölçekli değil · LEO hızlı el değiştirir', O.x + 20, O.y + O.h - 14, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.52)' });

  // Sağ alt: link bütçesi örneği
  const R = { x: 1040, y: 212, w: 480, h: 520 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'ÖRNEK İNDİRME LİNKİ  ·  12 GHz · GEO', R.x + 22, R.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.6 });
  const rows = [
    ['Uydu EIRP', '55 dBW = +85 dBm', '#fbbf24'],
    ['Yer çanağı kazancı (1,2 m)', '41,7 dBi', b],
    ['FSPL (35 786 km)', '−205,1 dB', '#fb7185'],
    ['Alınan güç P_rx', '≈ −78,4 dBm', a],
    ['Gürültü N (27 MHz, NF 1 dB)', '−98,7 dBm', '#94a3b8'],
    ['SNR', '≈ 20,3 dB', '#34d399'],
  ];
  rows.forEach(([k, v, col], i) => {
    const yy = R.y + 68 + i * 48;
    text(ctx, k, R.x + 22, yy, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.62)' });
    text(ctx, v, R.x + R.w - 22, yy, { size: 14.2, family: 'mono', weight: 600, color: col, align: 'right' });
    line(ctx, R.x + 22, yy + 14, R.x + R.w - 22, yy + 14, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });
  // hesapla doğrula: 85 + 41.7 - 205.1 = -78.4; N = -174 + 10log10(27e6)+1 = -174+74.31+1=-98.69; SNR=20.3
  text(ctx, 'Yukarı yön (uplink) ayrı bütçelenir; yer istasyonu EIRP’si ve uydu G/T’si belirleyicidir.', R.x + 22, R.y + R.h - 54, { size: 10.4, family: 'body', weight: 500, color: 'rgba(212,226,246,0.7)', maxWidth: R.w - 44 });
  const dop = 7.6e3 / C0 * 12e9; // ≈ 304 kHz
  text(ctx, `LEO Doppler (12 GHz, 7,6 km/s): ±${fmt(dop / 1e3, 0)} kHz`, R.x + 22, R.y + R.h - 26, { size: 10.4, family: 'mono', weight: 600, color: withAlpha('#fbbf24', 0.85) });
  void u; void dishGainDbi; void fsplDb; void noiseFloorDbm; void propagationDelayMs;
}

// ===========================================================================
// SAHNE 4 — RF'in Geleceği: 6G, RIS ve Sentez
// ===========================================================================
const STATIONS = [
  { n: 'Γ', t: 'Yansıma', c: '#7cc4ff' }, { n: 'VSWR', t: 'Duran dalga', c: '#38bdf8' }, { n: 'Z', t: 'Smith chart', c: '#a78bfa' },
  { n: 'UYUM', t: 'Empedans', c: '#34d399' }, { n: 'S', t: 'S-parametreleri', c: '#22d3ee' }, { n: 'ANTEN', t: 'Dizi & hüzme', c: '#fb7185' },
  { n: 'LINK', t: 'Friis & bütçe', c: '#fbbf24' }, { n: 'GÜRÜLTÜ', t: 'NF & IP3', c: '#f472b6' }, { n: 'ÖLÇÜM', t: 'VNA & saha', c: '#c084fc' },
];
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header("RF'in Geleceği: 6G, RIS ve Sentez", '6G: sub-THz, RIS, fotonik ve algılama-iletişim birleşimi. Değişmeyen temel: ölç, hesapla, marj bırak.');
  // Sol: ders haritası, ışık geçen 9 istasyon
  const P = { x: 80, y: 212, w: 880, h: 520 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'RF YOLCULUĞU  ·  DOKUZ DURAK, TEK ZİNCİR', P.x + 24, P.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.7 });
  // 3x3 ızgara
  const gx0 = P.x + 36, gy0 = P.y + 64, cw = 258, ch = 136, gap = 15;
  STATIONS.forEach((st, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const bx = gx0 + col * (cw + gap), by = gy0 + row * (ch + gap);
    const ph = mod(t * 0.18 - i * 0.055, 1);
    const active = ph < 0.22;
    const passed = ph > 0.22 && i < mod(t * 0.18, 9) + 1;
    panel(ctx, bx, by, cw, ch, { fill: active ? D.mix('#0b1424', st.c, 0.17) : 'rgba(255,255,255,0.03)', stroke: withAlpha(st.c, active ? 0.85 : passed ? 0.4 : 0.16), r: 14, lw: active ? 2 : 1.3, shadow: active });
    circle(ctx, bx + 38, by + 44, 22, { fill: withAlpha(st.c, active ? 0.26 : 0.12), stroke: withAlpha(st.c, active ? 0.9 : 0.45), lw: 1.8 });
    text(ctx, st.n, bx + 38, by + 45, { size: st.n.length > 3 ? 10 : 13, family: 'mono', weight: 700, color: active ? '#fff' : st.c, align: 'center' });
    text(ctx, st.t, bx + 72, by + 40, { size: 14.5, family: 'display', weight: 600, color: '#f5f9fe' });
    text(ctx, `0${i + 1}`, bx + 72, by + 62, { size: 9.6, family: 'mono', color: withAlpha(st.c, 0.75) });
    // mini ilerleme çizgisi
    const bw = cw - 32;
    roundRect(ctx, bx + 16, by + ch - 24, bw, 5, 3); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    roundRect(ctx, bx + 16, by + ch - 24, bw * clamp((mod(t * 0.18 - i * 0.055, 1)) / 0.3, 0, 1), 5, 3); ctx.fillStyle = withAlpha(st.c, 0.85); ctx.fill();
    // bağlantı okları (satır içi)
    if (col < 2) arrow(ctx, bx + cw + 2, by + ch / 2, bx + cw + gap - 2, by + ch / 2, { color: 'rgba(220,235,255,0.32)', lw: 1.4, head: 6 });
  });
  // sıralar arası bağlantı çizgileri (satır sonundan sonraki satır başına)
  const rowY = (r) => gy0 + r * (ch + gap) + ch;
  text(ctx, 'Γ’dan başlayıp ölçümle kapanan zincir: her durak bir sonrakinin zeminini kurar.', P.x + 24, P.y + P.h - 18, { size: 10.8, family: 'body', weight: 500, color: 'rgba(212,226,246,0.72)' });

  // Sağ üst: 6G ufku
  const R = { x: 980, y: 212, w: 540, h: 250 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, '2026 → 2030: 6G ARAŞTIRMALARI', R.x + 24, R.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 0.7 });
  const hz = [
    ['Sub-THz & fotonik', '100 GHz üzeri bantlar, UTC-PD / fotodiyot kaynaklar, yonga üstü antenler.', '#fbbf24'],
    ['RIS & akıllı ortam', 'Engelli yolları yansıtmayla aşan, fazı ayarlanabilir yüzeyler; enerji verimliliği.', '#34d399'],
    ['AI-native & ISAC', 'Algılama + iletişim + yapay zekâ ile hava arayüzü; hüzme yönetimi ve tahmin.', b],
  ];
  hz.forEach(([k, v, col], i) => {
    const yy = R.y + 58 + i * 60;
    roundRect(ctx, R.x + 24, yy + 2, 4, 42, 2); ctx.fillStyle = col; ctx.fill();
    text(ctx, k, R.x + 38, yy + 15, { size: 11.4, family: 'body', weight: 700, color: '#f4f8fd' });
    D.paragraph(ctx, v, R.x + 38, yy + 34, R.w - 64, { size: 10.4, weight: 500, color: 'rgba(212,226,246,0.72)', lh: 1.4, maxLines: 2 });
  });

  // Sağ alt: RIS yansıtma görseli
  const Q = { x: 980, y: 482, w: 540, h: 250 };
  panel(ctx, Q.x, Q.y, Q.w, Q.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'RİS İLE GÖRÜŞ HATTI OLMAYAN BAĞLANTI', Q.x + 24, Q.y + 30, { size: 10.4, family: 'mono', weight: 600, color: a, ls: 0.6 });
  const ty = Q.y + 104, tx = Q.x + 52, cxR = Q.x + 300, rx = Q.x + 470;
  // bina engeli
  roundRect(ctx, Q.x + 344, ty - 66, 44, 132, 6); ctx.fillStyle = 'rgba(20,30,50,0.95)'; ctx.fill(); ctx.strokeStyle = 'rgba(180,200,230,0.3)'; ctx.lineWidth = 1.4; ctx.stroke();
  for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) { ctx.fillStyle = withAlpha('#fbbf24', 0.1 + 0.08 * Math.sin(t * 2 + r + c)); ctx.fillRect(Q.x + 352 + c * 16, ty - 55 + r * 18, 10, 9); }
  // RIS paneli
  line(ctx, cxR, ty - 78, cxR, ty + 78, { color: '#fbbf24', lw: 7 });
  for (let k = 0; k < 8; k++) {
    const yy = ty - 66 + k * 19;
    const ph = 0.5 + 0.5 * Math.sin(t * 2.6 + k * 0.7);
    roundRect(ctx, cxR - 10, yy - 6, 20, 12, 3); ctx.fillStyle = D.mix('#16263e', '#fbbf24', 0.25 + 0.5 * ph); ctx.fill();
  }
  circle(ctx, tx, ty, 8, { fill: a }); text(ctx, 'Tx', tx, ty - 20, { size: 10, family: 'mono', weight: 700, color: a, align: 'center' });
  circle(ctx, rx, ty, 8, { fill: 'none', stroke: b, lw: 2.2 }); line(ctx, rx, ty - 8, rx, ty + 14, { color: b, lw: 2 }); line(ctx, rx - 8, ty + 2, rx + 8, ty + 2, { color: b, lw: 2 });
  text(ctx, 'kullanıcı', rx, ty + 30, { size: 9.4, family: 'mono', weight: 600, color: b, align: 'center' });
  // yollar
  line(ctx, tx + 8, ty, cxR - 6, ty - 24, { color: withAlpha(a, 0.7), lw: 2.2 });
  line(ctx, cxR + 6, ty - 24, rx - 10, ty - 8, { color: withAlpha('#fbbf24', 0.75), lw: 2.2 });
  flowDots(ctx, (s) => [lerp(tx + 8, cxR - 6, s), lerp(ty, ty - 24, s)], t, { count: 3, speed: 0.45, size: 3, color: a, tail: 1 });
  flowDots(ctx, (s) => [lerp(cxR + 6, rx - 10, s), lerp(ty - 24, ty - 8, s)], t, { count: 3, speed: 0.45, size: 3, color: '#fbbf24', tail: 1 });
  // yansımayan gölge bölge
  circle(ctx, Q.x + 264, ty + 48, 3, { fill: '#fb7185' });
  text(ctx, 'doğrudan yol engelli', Q.x + 154, ty + 68, { size: 9.6, family: 'mono', color: 'rgba(251,113,133,0.8)' });
  // phase bar
  const phx = Q.x + 24, phy = Q.y + Q.h - 26;
  for (let k = 0; k < 20; k++) {
    const hh = 6 + 16 * (0.5 + 0.5 * Math.sin(t * 2.2 + k * 0.5));
    line(ctx, phx + k * 12, phy, phx + k * 12, phy - hh, { color: withAlpha('#fbbf24', 0.5 + 0.3 * Math.sin(t * 2.2 + k * 0.5)), lw: 5, cap: 'round' });
  }
  text(ctx, 'RIS faz profili', phx + 254, phy - 8, { size: 10, family: 'mono', weight: 600, color: withAlpha('#fbbf24', 0.85) });
  text(ctx, 'Ölç → hesapla → doğrula → marj bırak.', Q.x + Q.w - 22, phy - 8, { size: 10.6, family: 'mono', weight: 600, color: '#f6f9fe', align: 'right' });
  void u; void ep;
}

export function renderCh12(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
