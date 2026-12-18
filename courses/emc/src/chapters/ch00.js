// Bölüm 00 — Gürültünün Doğası (3 sahne)
import * as D from '../engine/draw.js';
import * as H from './helpers.js';

const { clamp, lerp, withAlpha, mod, TAU, C } = H;

// ---------------------------------------------------------------------------
// Sahne 1 — Gürültü Nedir?
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Gürültü Nedir?', 'EMC iki yönlü bir sözleşmedir: az gürültü yaymak (emisyon) ve gürültüye dayanmak (bağışıklık). EMI ise kaynak–yol–kurban üçlüsünde doğan bozulmadır.');

  H.floatingDots(ctx, t, accent2, { count: 14, y: 180, h: 520 });

  const nodes = [
    { x: 240, y: 392, w: 300, h: 170, k: 'KAYNAK', title: 'Gürültü üretici', sub: 'anahtarlama · motor · ESD', col: accent, icon: 'src' },
    { x: 800, y: 392, w: 300, h: 170, k: 'KUPLAJ YOLU', title: 'İletim / ışıma', sub: 'kablo · kapasite · alan', col: accent2, icon: 'path' },
    { x: 1360, y: 392, w: 300, h: 170, k: 'KURBAN', title: 'Duyarlı devre', sub: 'sensör · ADC · haberleşme', col: C.cyan, icon: 'victim' },
  ];
  const k1 = H.ep(u, 0.02, 0.14), k2 = H.ep(u, 0.12, 0.26), k3 = H.ep(u, 0.24, 0.4);

  // Bağlantı yolları
  const links = [
    { x1: 398, x2: 642, col: accent, k: k2, label: 'iletim + ışıma' },
    { x1: 958, x2: 1202, col: accent2, k: k3, label: 'bozulmuş sinyal' },
  ];
  links.forEach((L) => {
    const y = 392;
    ctx.save(); ctx.globalAlpha = L.k;
    D.line(ctx, L.x1, y, L.x2, y, { color: withAlpha(L.col, 0.25), lw: 2, dash: [5, 7] });
    D.plot(ctx, (s) => Math.sin(s * TAU * 5 - t * 5) * (0.25 + 0.55 * L.k) * Math.sin(Math.PI * s), {
      x: L.x1 + 10, y: y - 46, w: L.x2 - L.x1 - 20, amp: -24, color: L.col, lw: 2.4, samples: 100, glow: 8,
    });
    H.flow(ctx, (s) => [lerp(L.x1 + 8, L.x2 - 8, s), y], t, { count: 5, speed: 0.3, size: 4, color: L.col, alpha: L.k });
    D.text(ctx, L.label, (L.x1 + L.x2) / 2, y + 36, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(L.col, 0.85 * L.k), align: 'center' });
    ctx.restore();
  });

  // Düğüm kartları
  nodes.forEach((n, i) => {
    const a = [k1, k2, k3][i];
    const y = n.y - (1 - a) * 14;
    H.card(ctx, n.x - n.w / 2, y - n.h / 2, n.w, n.h, { fill: 'rgba(9,14,26,0.86)', stroke: withAlpha(n.col, 0.42), lw: 1.8, alpha: a });
    H.kicker(ctx, n.x - n.w / 2 + 20, y - n.h / 2 + 30, n.k, n.col, { alpha: a, size: 11.5 });
    D.text(ctx, n.title, n.x, y - 6, { size: 25, family: 'display', weight: 600, color: '#f5f8fd', align: 'center', alpha: a });
    D.text(ctx, n.sub, n.x, y + 22, { size: 12.5, family: 'mono', color: withAlpha(n.col, 0.85), align: 'center', alpha: a });
    // ikon (kartın sağ üst köşesinde, metinle çakışmaz)
    const ix = n.x + n.w / 2 - 44, iy = y - n.h / 2 + 42;
    if (n.icon === 'src') {
      H.emitter(ctx, ix, iy, 5.5, n.col, t, { alpha: a, reach: 26, rings: 3 });
    } else if (n.icon === 'path') {
      D.plot(ctx, (s) => Math.sin(s * TAU * 3 + t * 5) * 0.5, { x: ix - 34, y: iy, w: 26, amp: -9, color: withAlpha(n.col, 0.9 * a), lw: 1.8, samples: 30 });
      D.plot(ctx, (s) => Math.sin(s * TAU * 3 + t * 5) * 0.5 * Math.exp(-s * 1.8), { x: ix + 8, y: iy, w: 26, amp: -9, color: withAlpha(C.cyan, 0.9 * a), lw: 1.8, samples: 30 });
    } else {
      H.noiseWave(ctx, ix - 34, iy, 68, 9, t, { color: withAlpha(n.col, 0.9 * a), cycles: 2, noise: 0.45, lw: 1.8 });
    }
  });

  // Alt kavram kartları: EMI / EMC / EMS
  const concepts = [
    { l: 'EMI', t: 'Electromagnetic Interference', d: 'İstenmeyen enerjinin cihazı bozması — sonuç, arıza.', c: accent },
    { l: 'EMC', t: 'Electromagnetic Compatibility', d: 'Emisyon + bağışıklık dengesi — tasarım hedefi.', c: accent2 },
    { l: 'EMS', t: 'Electromagnetic Susceptibility', d: 'Bağışıklık / duyarlılık: cihazın gürültüye dayanma yeteneği.', c: C.green },
  ];
  const ka = H.ep(u, 0.42, 0.6);
  concepts.forEach((c, i) => {
    const x = 160 + i * 440, y = 610;
    H.card(ctx, x, y, 400, 134, { fill: 'rgba(8,13,24,0.82)', stroke: withAlpha(c.c, 0.26), alpha: ka, r: 16 });
    D.text(ctx, c.l, x + 22, y + 46, { size: 34, family: 'display', weight: 600, color: c.c, alpha: ka });
    D.text(ctx, c.t, x + 110, y + 32, { size: 11.5, family: 'mono', weight: 600, color: withAlpha('#f5f8fd', 0.8 * ka) });
    D.paragraph(ctx, c.d, x + 110, y + 56, 270, { size: 12.4, weight: 500, color: withAlpha(C.soft, 0.92 * ka), lh: 1.45, maxLines: 2 });
    // alt ilerleme çubuğu (sürekli hareket)
    D.roundRect(ctx, x + 22, y + 112, 356, 4, 2); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    D.roundRect(ctx, x + 22, y + 112, 356 * (0.3 + 0.7 * Math.abs(Math.sin(t * 0.7 + i * 1.3))), 4, 2); ctx.fillStyle = withAlpha(c.c, 0.75); ctx.fill();
  });

  H.strip(ctx, 70, 780, 1460, 'Üçlüden biri kesilirse girişim biter: kaynağı sustur, yolu kes veya kurbanı güçlendir.', accent2, { alpha: H.ep(u, 0.6, 0.75) });
}

// ---------------------------------------------------------------------------
// Sahne 2 — Frekans, Dalga Boyu, Ölçek
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Frekans, Dalga Boyu, Ölçek', 'Aynı gürültü, frekansa göre bambaşka davranır: 50 Hz’de kilometreler, 100 MHz’de metreler, 2,4 GHz’de santimetreler.');

  // Log cetvel: 10 Hz .. 10 GHz
  const fMin = 10, fMax = 1e10;
  const x0 = 110, x1 = 1490, yR = 392;
  const px = (f) => x0 + (Math.log10(f / fMin) / Math.log10(fMax / fMin)) * (x1 - x0);

  // Cetvel çizgisi
  D.line(ctx, x0, yR, x1, yR, { color: 'rgba(255,255,255,0.28)', lw: 2 });
  for (let d = 1; d <= 10; d++) {
    const fx = px(d * 1e0), fx2 = px(d * 1e1), fx3 = px(d * 1e2), fx4 = px(d * 1e3), fx5 = px(d * 1e4), fx6 = px(d * 1e5), fx7 = px(d * 1e6), fx8 = px(d * 1e7), fx9 = px(d * 1e8), fx10 = px(d * 1e9);
    [fx, fx2, fx3, fx4, fx5, fx6, fx7, fx8, fx9, fx10].forEach((fxv) => {
      D.line(ctx, fxv, yR - 7, fxv, yR + 7, { color: 'rgba(255,255,255,0.22)', lw: 1.2 });
    });
  }
  [[1e1, '10 Hz'], [1e2, '100 Hz'], [1e3, '1 kHz'], [1e4, '10 kHz'], [1e5, '100 kHz'], [1e6, '1 MHz'], [1e7, '10 MHz'], [1e8, '100 MHz'], [1e9, '1 GHz'], [1e10, '10 GHz']].forEach(([f, l]) => {
    D.line(ctx, px(f), yR - 10, px(f), yR + 10, { color: 'rgba(255,255,255,0.4)', lw: 1.5 });
    D.text(ctx, l, px(f), yR + 30, { size: 11.5, family: 'mono', weight: 500, color: 'rgba(214,228,246,0.62)', align: 'center' });
  });

  // Dalga boyu eğrisi (üstte): animasyonlu yürüyen sinüs dalgası, rengi frekansla değişiyor
  ctx.save();
  for (let i = 0; i <= 220; i++) {
    const s = i / 220;
    const fx = lerp(x0 + 10, x1 - 10, s);
    const yy = 250 + Math.sin(s * 46 - t * 4.2) * 26 * Math.sin(Math.PI * s);
    const col = H.mix(accent, accent2, s);
    D.circle(ctx, fx, yy, 2.4, { fill: withAlpha(col, 0.5 * Math.sin(Math.PI * s) + 0.1) });
  }
  ctx.restore();

  const marks = [
    { f: 50, l: '50 Hz', lam: '6.000 km', who: 'şebeke', col: accent, y: 560, note: 'Uzun kablolar, toprak döngüleri' },
    { f: 1e6, l: '1 MHz', lam: '300 m', who: 'anahtarlamalı güç', col: C.orange, y: 690, note: 'Kablolar antene dönüşmeye başlar' },
    { f: 1e8, l: '100 MHz', lam: '3 m', who: 'saat harmonikleri', col: accent2, y: 560, note: '1 m kablo güçlü anten' },
    { f: 2.4e9, l: '2,4 GHz', lam: '12,5 cm', who: 'Wi-Fi / RF', col: C.cyan, y: 690, note: 'PCB izi, boşluk, yuva rezonansı' },
    { f: 5e9, l: '5 GHz', lam: '6 cm', who: 'yüksek hız / RF', col: C.violet, y: 560, note: 'Dikiş ve açıklıklar belirleyici' },
  ];
  marks.forEach((m, i) => {
    const a = H.ep(u, 0.08 + i * 0.07, 0.2 + i * 0.07);
    const mx = px(m.f);
    D.line(ctx, mx, yR, mx, m.y, { color: withAlpha(m.col, 0.4 * a), lw: 1.4, dash: [4, 5] });
    D.glowDot(ctx, mx, yR, 6 + 1.5 * Math.sin(t * 2.5 + i), m.col, 16, a);
    // etiket kutusu
    const bw = 236, bh = 74;
    const bx = clamp(mx - bw / 2, 80, 1540 - bw);
    H.card(ctx, bx, m.y, bw, bh, { fill: 'rgba(9,14,26,0.88)', stroke: withAlpha(m.col, 0.38), alpha: a, r: 13 });
    D.text(ctx, m.l, bx + 14, m.y + 25, { size: 15.5, family: 'mono', weight: 700, color: m.col, alpha: a });
    D.text(ctx, `λ = ${m.lam}`, bx + bw - 14, m.y + 25, { size: 14.5, family: 'mono', weight: 600, color: '#f5f8fd', align: 'right', alpha: a });
    D.text(ctx, m.who, bx + 14, m.y + 45, { size: 11.5, family: 'body', weight: 600, color: withAlpha('#f5f8fd', 0.85 * a) });
    D.text(ctx, m.note, bx + 14, m.y + 61, { size: 9.8, family: 'mono', color: withAlpha(C.dim, 0.9 * a), maxWidth: bw - 26 });
  });

  // Yakın alan sınırı vurgusu
  const na = H.ep(u, 0.5, 0.65);
  H.card(ctx, 70, 786, 700, 48, { fill: 'rgba(9,14,26,0.82)', stroke: withAlpha(accent2, 0.25), alpha: na, r: 12 });
  D.text(ctx, 'Yakın alan sınırı ≈ λ/2π  ·  30 MHz’de λ = 10 m → sınır ≈ 1,59 m', 90, 816, { size: 13, family: 'mono', weight: 600, color: withAlpha('#eef4fd', 0.9 * na) });
  H.card(ctx, 790, 786, 740, 48, { fill: 'rgba(9,14,26,0.82)', stroke: withAlpha(accent, 0.25), alpha: na, r: 12 });
  D.text(ctx, 'λ = c / f   (c = 3×10⁸ m/s)   ·   λ[m] = 300 / f[MHz]', 810, 816, { size: 13, family: 'mono', weight: 600, color: withAlpha('#eef4fd', 0.9 * na) });
}

// ---------------------------------------------------------------------------
// Sahne 3 — Gürültü Bütçesi ve Desibel
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Gürültü Bütçesi ve Desibel', 'EMC bir eşik değil bütçedir: kaynak seviyesi + kuplaj kaybı + emniyet payı = limit. Desibel, çarpmayı toplamaya çevirir.');

  // ---- SOL: bütçe şelalesi ----
  const L = { x: 70, y: 190, w: 720, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'GÜRÜLTÜ BÜTÇESİ — dBµV MERDİVENİ', accent);
  const rows = [
    { l: 'Kaynak emisyonu', v: 64, col: accent, d: '+64 dBµV' },
    { l: 'Kuplaj kaybı (yol)', v: -22, col: C.cyan, d: '−22 dB' },
    { l: 'Filtre + ekran', v: -18, col: accent2, d: '−18 dB' },
  ];
  let cum = 0;
  const bx = L.x + 240, bw = 330, y0 = L.y + 86;
  const lim = 46; // limit dBµV
  const maxV = 80;
  const sx = (v) => bx + (v / maxV) * bw;
  rows.forEach((r, i) => {
    const a = H.ep(u, 0.06 + i * 0.1, 0.2 + i * 0.1);
    const y = y0 + i * 78;
    D.text(ctx, r.l, L.x + 24, y + 24, { size: 14.5, family: 'body', weight: 600, color: '#f3f7fc', alpha: a });
    D.text(ctx, r.d, L.x + 24, y + 44, { size: 11.5, family: 'mono', weight: 600, color: r.col, alpha: a });
    // ölçek çizgisi
    D.line(ctx, bx, y, bx + bw + 30, y, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    const from = cum, to = cum + r.v;
    const x1 = sx(Math.max(0, from)), x2 = sx(Math.max(0, to));
    ctx.save(); ctx.globalAlpha = a;
    if (r.v >= 0) {
      D.roundRect(ctx, x1, y + 8, Math.max(4, x2 - x1), 26, 6); ctx.fillStyle = withAlpha(r.col, 0.85); ctx.fill();
    } else {
      D.roundRect(ctx, x2, y + 8, Math.max(4, x1 - x2), 26, 6); ctx.fillStyle = withAlpha(r.col, 0.6); ctx.fill();
      D.polygon(ctx, [[x2 + 2, y + 21], [x2 + 12, y + 13], [x2 + 12, y + 29]], { fill: r.col });
    }
    D.text(ctx, `${Math.round(Math.abs(to))} dBµV`, bx + bw + 34, y + 27, { size: 12.5, family: 'mono', weight: 600, color: r.col, alpha: a });
    ctx.restore();
    cum = to;
  });
  // Limit ve sonuç
  const limX = sx(lim);
  D.line(ctx, limX, y0 - 9, limX, y0 + 248, { color: C.red, lw: 2, dash: [7, 6] });
  D.text(ctx, `LİMİT ${lim} dBµV`, limX, y0 - 16, { size: 11.5, family: 'mono', weight: 700, color: C.red, align: 'center' });
  // 6 dB emniyet bandı
  const marX = sx(lim - 6);
  ctx.save(); ctx.fillStyle = withAlpha(C.green, 0.09); ctx.fillRect(marX, y0 - 6, limX - marX, 250); ctx.restore();
  const ka = H.ep(u, 0.5, 0.64);
  D.text(ctx, '6 dB emniyet payı', (marX + limX) / 2, y0 + 262, { size: 10.8, family: 'mono', weight: 600, color: withAlpha(C.green, 0.9 * ka), align: 'center' });
  // Sonuç satırı
  const finalV = 64 - 22 - 18;
  H.card(ctx, L.x + 24, L.y + 398, L.w - 48, 164, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 14, alpha: ka });
  H.kicker(ctx, L.x + 46, L.y + 428, 'ÖLÇÜLEN SONUÇ', accent2, { alpha: ka });
  H.stat(ctx, L.x + 46, L.y + 486, `${finalV} dBµV`, 'filtre sonrası seviye', finalV < lim - 6 ? C.green : finalV < lim ? accent2 : C.red, { size: 42, alpha: ka });
  H.stat(ctx, L.x + 330, L.y + 486, `${lim - finalV} dB`, 'limitin altında marj', finalV <= lim - 6 ? C.green : C.red, { size: 42, alpha: ka });
  D.text(ctx, 'Hedef: en az 6 dB pay', L.x + 590, L.y + 486, { size: 12.5, family: 'mono', weight: 600, color: withAlpha(C.green, ka), align: 'right' });
  // hareketli imleç
  const mv = mod(t * 0.12, 1) * 80;
  D.line(ctx, sx(mv), y0 - 4, sx(mv), y0 + 246, { color: 'rgba(255,255,255,0.12)', lw: 1.2 });

  // ---- SAĞ: spektrum + desibel ----
  const R = { x: 820, y: 190, w: 710, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'SPEKTRUMDA LİMİT VE EMNİYET PAYI', accent2);
  const gx = R.x + 54, gy = R.y + 62, gw = R.w - 96, gh = 250;
  H.logAxis(ctx, gx, gy, gw, gh, 1e5, 1e9, {
    ticks: [{ f: 1e5, l: '0,1' }, { f: 1e6, l: '1' }, { f: 1e7, l: '10' }, { f: 1e8, l: '100' }, { f: 1e9, l: '1 GHz' }],
    yTicks: [{ v: 0, l: '0' }, { v: 25, l: '25' }, { v: 50, l: '50' }, { v: 75, l: '75' }], yMax: 80, yMin: 0,
  });
  D.text(ctx, 'MHz', gx + gw, gy + gh + 22, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });
  // limit eğrisi: CISPR 32 sınıf B iletim benzeri
  const limitFn = (s) => {
    const f = 1e5 * Math.pow(1e4, s);
    let limV;
    if (f < 5e5) limV = 66 - (10 / Math.log10(10 / 3)) * Math.log10(f / 1.5e5);
    else if (f < 5e6) limV = 56;
    else limV = 60;
    return clamp(limV / 80, 0.02, 0.98);
  };
  ctx.save(); ctx.strokeStyle = D.withAlpha(C.red, 0.9); ctx.lineWidth = 2;
  ctx.beginPath(); for (let i = 0; i <= 80; i++) { const s = i / 80; const yy = gy + gh - limitFn(s) * gh; if (i === 0) ctx.moveTo(gx, yy); else ctx.lineTo(gx + s * gw, yy); } ctx.stroke();
  ctx.setLineDash([4, 5]); ctx.strokeStyle = D.withAlpha(C.green, 0.6);
  ctx.beginPath(); for (let i = 0; i <= 80; i++) { const s = i / 80; const yy = gy + gh - Math.max(0, limitFn(s) - 6 / 80) * gh; if (i === 0) ctx.moveTo(gx, yy); else ctx.lineTo(gx + s * gw, yy); } ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
  D.text(ctx, 'limit', gx + gw - 4, gy + gh - limitFn(0.98) * gh - 10, { size: 11, family: 'mono', weight: 600, color: C.red, align: 'right' });
  // ölçüm izi: limitin 8-14 dB altında, zamanla hafifçe dalgalanan tepeler
  const peakList = [
    { p: 0.17, a: 0.58, w: 0.014 }, { p: 0.3, a: 0.52, w: 0.02 }, { p: 0.44, a: 0.64, w: 0.016 },
    { p: 0.58, a: 0.5, w: 0.02 }, { p: 0.7, a: 0.56, w: 0.015 }, { p: 0.84, a: 0.62, w: 0.018 },
  ];
  H.spectrum(ctx, gx, gy, gw, gh, t, { accent, accent2, peaks: peakList, floor: 0.2, alpha: H.ep(u, 0.1, 0.25) });
  D.text(ctx, 'ölçülen iz (QP)', gx + 6, gy + 16, { size: 11, family: 'mono', weight: 600, color: accent2 });

  // Desibel kutusu
  const dbY = R.y + 360;
  H.card(ctx, R.x + 24, dbY, R.w - 48, 196, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  H.kicker(ctx, R.x + 46, dbY + 30, 'DESİBEL — ORANLARIN ORTAK DİLİ', accent2);
  const dbs = [
    { t: 'Güçte +10 dB', m: '×10 güç', c: accent },
    { t: 'Gerilimde +20 dB', m: '×10 gerilim', c: accent2 },
    { t: 'dBµV', m: '20·log₁₀(V / 1 µV)', c: C.cyan },
  ];
  dbs.forEach((d, i) => {
    const x = R.x + 46 + i * 208;
    D.text(ctx, d.t, x, dbY + 76, { size: 12.5, family: 'body', weight: 650, color: '#f3f7fc' });
    D.text(ctx, d.m, x, dbY + 104, { size: 14, family: 'mono', weight: 600, color: d.c });
    // animasyonlu oran çubuğu
    D.roundRect(ctx, x, dbY + 124, 176, 6, 3); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    D.roundRect(ctx, x, dbY + 124, 176 * (0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.2 + i * 1.9), 2)), 6, 3); ctx.fillStyle = d.c; ctx.fill();
  });
  D.paragraph(ctx, 'Desibel bir birim değil, orandır. Güçte 10 dB on kat, gerilimde 20 dB on kat demektir; bu yüzden kazanç ve kayıpları toplayarak bütçe yapabiliriz.', R.x + 46, dbY + 162, R.w - 92, { size: 13, weight: 500, color: C.soft, lh: 1.5, maxLines: 2 });
}

export function renderCh00(E) {
  E.backdrop();
  [scene1, scene2, scene3][Math.min(2, E.sc)](E);
}
