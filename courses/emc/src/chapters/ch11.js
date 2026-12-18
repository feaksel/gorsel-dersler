// Bölüm 11 — Ön Uyumluluk Laboratuvarı (4 sahne)
import * as D from '../engine/draw.js';
import * as H from './helpers.js';

const { clamp, lerp, withAlpha, mod, TAU, C } = H;

// ---------------------------------------------------------------------------
// Sahne 1 — Masa Başı Laboratuvar (fotoğraflı)
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Masa Başı Laboratuvar', 'Akredite laboratuvara gitmeden önce kendi masanızda anlamlı ölçüm yapabilirsiniz: spektrum analizörü, LISN, yakın alan probları, akım pensi ve ön yükselteç. Amaç mutlak belge değil, erken ve tekrarlanabilir geri bildirimdir.');

  // SOL: fotoğraf + ekipman kartları
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'ÖN UYUMLULUK DÜZENEĞİ — MASA BAŞI', accent);
  H.photo(ctx, 'img/history/spectrum-analyzer.webp', L.x + 24, L.y + 54, L.w - 48, 236, { t, badge: 'SPEKTRUM ANALİZÖRÜ', caption: '868,8 MHz sinyalin spektrum analizöründe görünümü', credit: 'Giacomo Alessandroni, CC BY-SA 4.0', alignY: 0.45 });
  const eq = [
    { t: 'LISN', d: 'İletim bandı (150 kHz–30 MHz): standart 50 Ω yük ve şebeke izolasyonu', c: accent2 },
    { t: 'Yakın alan probu', d: 'Kart üzerindeki sıcak döngüyü (H) veya hızlı düğümü (E) bulmak için', c: C.cyan },
    { t: 'Akım pensi', d: 'Kablo üzerindeki ortak mod akımını devreye dokunmadan ölçer', c: C.green },
    { t: 'Ön yükselteç', d: 'Gürültü tabanını düşürür; sıkışma olmadan doğru ayarlanmalı', c: accent },
  ];
  eq.forEach((it, i) => {
    const x = L.x + 24 + (i % 2) * 360, y = L.y + 322 + Math.floor(i / 2) * 124;
    const a = H.ep(u, 0.1 + i * 0.06, 0.24 + i * 0.06);
    H.card(ctx, x, y, 344, 108, { fill: withAlpha(it.c, 0.05), stroke: withAlpha(it.c, 0.22), r: 13, alpha: a });
    D.text(ctx, it.t, x + 16, y + 28, { size: 14.5, family: 'display', weight: 600, color: it.c, alpha: a });
    D.text(ctx, it.d, x + 16, y + 50, { size: 10.4, family: 'mono', color: withAlpha(C.soft, 0.9 * a), maxWidth: 312, alpha: a });
    D.roundRect(ctx, x + 16, y + 86, 110, 3, 1.5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    D.roundRect(ctx, x + 16, y + 86, 110 * (0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.2 + i * 1.5), 2)), 3, 1.5); ctx.fillStyle = withAlpha(it.c, 0.8 * a); ctx.fill();
  });

  // SAĞ: analizör ekranı ve ayarlar
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'ANALİZÖR EKRANI — DOĞRU AYAR, DOĞRU YORUM', accent2);
  // ekran
  D.roundRect(ctx, R.x + 24, R.y + 54, R.w - 48, 250, 14); ctx.fillStyle = 'rgba(4,8,16,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha(accent2, 0.35); ctx.lineWidth = 1.8; ctx.stroke();
  const gx = R.x + 42, gy = R.y + 70, gw = R.w - 84, gh = 200;
  H.logAxis(ctx, gx, gy, gw, gh, 1.5e5, 3e7, { ticks: [{ f: 1.5e5, l: '0,15' }, { f: 1e6, l: '1' }, { f: 1e7, l: '10' }, { f: 3e7, l: '30 MHz', align: 'right' }], yTicks: [{ v: 0, l: '0' }, { v: 30, l: '30' }, { v: 60, l: '60' }, { v: 80, l: '80' }], yMax: 80, yMin: 0 });
  D.text(ctx, 'dBµV', gx - 10, gy - 12, { size: 10, family: 'mono', color: C.dim, align: 'right' });
  const peaks = [{ p: 0.2, a: 0.58, w: 0.015 }, { p: 0.36, a: 0.72, w: 0.012 }, { p: 0.52, a: 0.64, w: 0.014 }, { p: 0.7, a: 0.56, w: 0.012 }, { p: 0.86, a: 0.6, w: 0.016 }];
  H.spectrum(ctx, gx, gy, gw, gh, t, { accent: C.cyan, accent2: accent2, peaks, floor: 0.2, scan: true });
  // limit eğrisi
  ctx.save(); ctx.strokeStyle = withAlpha(C.red, 0.8); ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
  ctx.beginPath();
  for (let i = 0; i <= 60; i++) { const u2 = i / 60; const f = 1.5e5 * Math.pow(200, u2); const lim = f < 5e5 ? 66 - 10 * Math.log10(f / 1.5e5) / Math.log10(10 / 3) : f < 5e6 ? 56 : 60; const yy = gy + gh - (lim / 80) * gh; if (i === 0) ctx.moveTo(gx, yy); else ctx.lineTo(gx + u2 * gw, yy); }
  ctx.stroke(); ctx.restore();
  D.text(ctx, 'limit (CISPR 32 B)', gx + gw - 6, gy + gh - (60 / 80) * gh - 8, { size: 10, family: 'mono', weight: 600, color: C.red, align: 'right' });
  // ayar satırı (ekran altı)
  const settings = [['Start 150 kHz', 'Stop 30 MHz'], ['RBW 9 kHz', 'VBW 3×RBW'], ['Ref 80 dBµV', 'Att 10 dB'], ['Preamp OFF', 'Max Hold']];
  settings.forEach(([a1, b1], i) => {
    const x = R.x + 34 + (i % 2) * 306, y = R.y + 322 + Math.floor(i / 2) * 42;
    H.card(ctx, x, y, 290, 34, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 8 });
    D.text(ctx, a1, x + 12, y + 22, { size: 10.6, family: 'mono', weight: 600, color: accent2 });
    D.text(ctx, b1, x + 278, y + 22, { size: 10.6, family: 'mono', color: C.soft, align: 'right' });
  });
  // Alt uyarı
  H.card(ctx, R.x + 24, R.y + 416, R.w - 48, 148, { fill: withAlpha(accent, 0.05), stroke: withAlpha(accent, 0.22), r: 14 });
  H.kicker(ctx, R.x + 44, R.y + 444, 'ÖLÇÜMÜN ÜÇ ALTIN KURALI', accent, { size: 10.5 });
  const rules = [
    ['1', 'Önce ortamı ölç', 'Cihaz kapalıyken spektrumu kaydet; kendi ofisinizin gürültüsünü bilmeden yorum yapma.'],
    ['2', 'Aynı düzeneği koru', 'Kablo yolu, toprak ve cihaz yönü sabit kalsın; her değişikliği not et.'],
    ['3', 'Mutlak değil, göreli karşılaştır', 'Ön uyumluluk bir teşhis aracıdır; kazancı desibel cinsinden ölç, belge iddia etme.'],
  ];
  rules.forEach(([n, a1, b1], i) => {
    const y = R.y + 468 + i * 32;
    D.text(ctx, n, R.x + 44, y + 4, { size: 11, family: 'mono', weight: 700, color: accent });
    D.text(ctx, a1, R.x + 62, y + 4, { size: 11.6, family: 'body', weight: 700, color: '#f3f7fc', maxWidth: 164 });
    D.text(ctx, b1, R.x + 232, y + 4, { size: 10.4, family: 'body', weight: 500, color: C.soft, maxWidth: R.w - 280 });
    if (i < 2) D.line(ctx, R.x + 44, y + 16, R.x + R.w - 44, y + 16, { color: 'rgba(255,255,255,0.06)', lw: 1 });
  });
}

// ---------------------------------------------------------------------------
// Sahne 2 — Spektrum Okumak: Dar Bant mı, Geniş Bant mı?
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Spektrum Okumak: Dar Bant mı, Geniş Bant mı?', 'Keskin ve düzenli çizgiler dar bantlı kaynağa (saat harmonikleri), yuvarlak şişkinlikler geniş bantlı gürültüye (çınlama, ESD, kıvılcım) işaret eder. Tepe, kuazi-tepe ve ortalama dedektörler farklı sorulara cevap verir.');

  // SOL: dar bant vs geniş bant
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'SPEKTRUM OKUMA — İKİ İMZA', accent);
  // Dar bant grafiği
  const gx = L.x + 54, gy = L.y + 66, gw = L.w - 96, gh = 170;
  H.logAxis(ctx, gx, gy, gw, gh, 1e7, 1e9, { ticks: [{ f: 1e7, l: '10' }, { f: 5e7, l: '50' }, { f: 1e8, l: '100' }, { f: 5e8, l: '500' }, { f: 1e9, l: '1 GHz', align: 'right' }], yTicks: [{ v: 0, l: '0' }, { v: 50, l: '−50' }, { v: 100, l: '−100' }], yMax: 100, yMin: 0, yFmt: (v) => (v === 0 ? '0' : `−${v}`) });
  D.text(ctx, 'DAR BANT — saat harmonikleri (25 MHz katları)', gx + 6, gy - 12, { size: 11.5, family: 'mono', weight: 700, color: accent2 });
  const peaksNB = [];
  for (let h = 2; h <= 36; h++) { const f = 25e6 * h; if (f > 1e9) break; peaksNB.push({ p: Math.log10(f / 1e7) / 2, a: (h % 2 === 0 ? 0.76 : 0.22) * Math.exp(-(h - 4) * 0.07), w: 0.005 }); }
  H.spectrum(ctx, gx, gy + 8, gw, gh - 8, t, { accent: accent2, accent2: accent2, peaks: peaksNB, floor: 0.1 });
  // Geniş bant grafiği
  const gy2 = L.y + 292;
  H.logAxis(ctx, gx, gy2, gw, gh, 1e7, 1e9, { ticks: [{ f: 1e7, l: '10' }, { f: 1e8, l: '100' }, { f: 1e9, l: '1 GHz', align: 'right' }], yTicks: [{ v: 0, l: '0' }, { v: 50, l: '−50' }, { v: 100, l: '−100' }], yMax: 100, yMin: 0, yFmt: (v) => (v === 0 ? '0' : `−${v}`) });
  D.text(ctx, 'GENİŞ BANT — çınlama / kıvılcım / ESD (yuvarlak şişkinlik)', gx + 6, gy2 - 12, { size: 11.5, family: 'mono', weight: 700, color: accent });
  const bb = (s) => 0.18 + 0.52 * Math.exp(-Math.pow((s - 0.42) / 0.19, 2)) * (0.9 + 0.1 * Math.sin(t * 2.2)) + 0.22 * Math.exp(-Math.pow((s - 0.74) / 0.1, 2)) + 0.05 * Math.sin(s * 60 + t * 5);
  ctx.save(); ctx.beginPath(); ctx.moveTo(gx, gy2 + gh);
  for (let i = 0; i <= 160; i++) { const s = i / 160; ctx.lineTo(gx + s * gw, gy2 + gh - clamp(bb(s), 0, 1) * gh); }
  ctx.lineTo(gx + gw, gy2 + gh); ctx.closePath();
  const bg = ctx.createLinearGradient(0, gy2, 0, gy2 + gh); bg.addColorStop(0, withAlpha(accent, 0.25)); bg.addColorStop(1, withAlpha(accent, 0.02)); ctx.fillStyle = bg; ctx.fill();
  ctx.beginPath(); for (let i = 0; i <= 160; i++) { const s = i / 160; const yy = gy2 + gh - clamp(bb(s), 0, 1) * gh; if (i === 0) ctx.moveTo(gx, yy); else ctx.lineTo(gx + s * gw, yy); }
  ctx.strokeStyle = accent; ctx.lineWidth = 2.6; ctx.shadowColor = accent; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
  // tarama çizgisi
  const scx = gx + mod(t * 0.1, 1) * gw;
  D.line(ctx, scx, gy2, scx, gy2 + gh, { color: 'rgba(255,255,255,0.25)', lw: 1.2 });
  // Alt karşılaştırma
  const cmp = [
    ['Dar bant', 'Kaynak: saat, osilatör, anahtarlama temeli', 'Tepe: keskin · QP ≈ tepe', accent2],
    ['Geniş bant', 'Kaynak: çınlama, kıvılcım, ESD, fırça', 'Tepe yüksek · QP ve AV daha düşük', accent],
  ];
  cmp.forEach(([a1, b1, c1, col], i) => {
    const x = L.x + 24 + i * 360, y = L.y + 496, w = 344, h = 70;
    H.card(ctx, x, y, w, h, { fill: withAlpha(col, 0.05), stroke: withAlpha(col, 0.22), r: 12 });
    D.text(ctx, a1, x + 14, y + 24, { size: 13, family: 'display', weight: 600, color: col });
    D.text(ctx, b1, x + 14, y + 42, { size: 9.6, family: 'mono', color: C.soft, maxWidth: w - 28 });
    D.text(ctx, c1, x + 14, y + 58, { size: 9.6, family: 'mono', color: C.dim, maxWidth: w - 28 });
  });

  // SAĞ: dedektörler
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'DEDEKTÖRLER — AYNI DARBE, FARKLI OKUMA', accent2);
  // darbe treni
  const px0 = R.x + 40, pw = R.w - 80, py0 = R.y + 72, ph = 110;
  D.line(ctx, px0, py0 + ph, px0 + pw, py0 + ph, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  // darbeler (tekrarlayan, dar)
  for (let k = 0; k < 9; k++) {
    const x = px0 + 20 + mod(k * 62 + t * 18, pw - 40);
    D.line(ctx, x, py0 + ph, x, py0 + 18, { color: withAlpha(accent, 0.85), lw: 3 });
    D.circle(ctx, x, py0 + 18, 3.5, { fill: accent });
  }
  D.text(ctx, 'darbeler (ör. 100 Hz tekrar, darbe genişliği çok kısa)', px0, py0 - 8, { size: 11, family: 'mono', weight: 600, color: C.soft });
  // dedektör barları
  const dets = [
    { l: 'Tepe (Peak)', v: 1.0, c: accent, d: 'En yüksek anlık değer; hızlı tarama, darbeleri olduğundan yüksek gösterir.' },
    { l: 'Kuazi-tepe (QP)', v: 0.68, c: accent2, d: 'Darbe tekrarını ve genişliğini ağırlıklandırır; insan kulağı / girişim etkisine yakın.' },
    { l: 'Ortalama (AV)', v: 0.34, c: C.green, d: 'Enerjinin zaman ortalaması; dar bant sinyallerde QP’ye yakın, darbelerde çok düşük.' },
  ];
  dets.forEach((dt, i) => {
    const y = R.y + 222 + i * 94;
    const a = H.ep(u, 0.1 + i * 0.08, 0.26 + i * 0.08);
    D.text(ctx, dt.l, R.x + 34, y + 6, { size: 13.5, family: 'display', weight: 600, color: dt.c, alpha: a });
    const bx = R.x + 190, bw = 200;
    D.roundRect(ctx, bx, y - 10, bw, 14, 6); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, bx, y - 10, bw * dt.v * (0.92 + 0.08 * Math.sin(t * 2 + i * 1.5)), 14, 6); ctx.fillStyle = withAlpha(dt.c, 0.85 * a); ctx.fill();
    D.text(ctx, `%${Math.round(dt.v * 100)}`, R.x + R.w - 34, y + 2, { size: 13, family: 'mono', weight: 700, color: dt.c, align: 'right', alpha: a });
    D.paragraph(ctx, dt.d, R.x + 34, y + 26, R.w - 68, { size: 11.2, weight: 500, color: withAlpha(C.soft, 0.92 * a), lh: 1.42, maxLines: 2 });
  });
  // alt not
  H.card(ctx, R.x + 24, R.y + 510, R.w - 48, 56, { fill: withAlpha(C.cyan, 0.05), stroke: withAlpha(C.cyan, 0.22), r: 12 });
  D.paragraph(ctx, 'Tepe ile QP arasındaki fark ne kadar büyükse gürültü o kadar darbe benzeridir. Dar bant sürekli sinyalde üçü birbirine yakındır. Limit karşılaştırmasında hangi dedektörün kullanıldığı mutlaka kontrol edilmelidir.', R.x + 40, R.y + 530, R.w - 80, { size: 11, weight: 500, color: C.soft, lh: 1.44, maxLines: 2 });
}

// ---------------------------------------------------------------------------
// Sahne 3 — Teşhis: Kaynak, Yol, Kurban
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Teşhis: Kaynak, Yol, Kurban', 'Teşhis bir sıralama işidir: önce frekans, sonra yol, sonra kaynak. 100 MHz’deki bir tepe 25 MHz’lik bir saatin dördüncü harmoniği olabilir; kabloyu ayırmak, ferrit takmak veya akım pensiyle bakmak gürültünün nereden çıktığını gösterir.');

  // SOL: teşhis akışı
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'TEŞHİS AKIŞI — ADIM ADIM DARALT', accent);
  const steps = [
    { n: '1', t: 'Frekansı oku', d: '100 MHz tepesi → 25 MHz saatin 4. harmoniği mi, 50 MHz’in 2. katı mı?', c: accent2 },
    { n: '2', t: 'Kabloyu sına', d: 'Kabloyu yarı yoldan ayır / ferrit kelepçe tak. Tepe düşerse gürültü kablodan (CM) çıkıyor.', c: C.cyan },
    { n: '3', t: 'Akımı ölç', d: 'Akım pensiyle ortak mod akımına bak. Birkaç µA–onlarca µA düzenli mod kaynağı gösterir.', c: C.green },
    { n: '4', t: 'Kartı tara', d: 'Yakın alan probuyla en güçlü alanı bul: saat izi, güç halkası veya konnektör.', c: accent },
    { n: '5', t: 'Düzelt ve doğrula', d: 'Kaynağı yavaşlat / halkayı küçült / filtre ekle. Aynı ayarlarla tekrar ölç, kazancı dB yaz.', c: C.violet },
  ];
  steps.forEach((s, i) => {
    const y = L.y + 62 + i * 98;
    const a = H.ep(u, 0.04 + i * 0.08, 0.18 + i * 0.08);
    H.card(ctx, L.x + 44, y, L.w - 88, 82, { fill: withAlpha(s.c, 0.05), stroke: withAlpha(s.c, 0.22), r: 13, alpha: a });
    D.circle(ctx, L.x + 82, y + 41, 19, { fill: withAlpha(s.c, 0.16), stroke: withAlpha(s.c, 0.7), lw: 2, alpha: a });
    D.text(ctx, s.n, L.x + 82, y + 47, { size: 15, family: 'mono', weight: 700, color: s.c, align: 'center', alpha: a });
    D.text(ctx, s.t, L.x + 116, y + 32, { size: 15.5, family: 'display', weight: 600, color: '#f5f8fd', alpha: a });
    D.text(ctx, s.d, L.x + 116, y + 54, { size: 10.8, family: 'body', weight: 500, color: withAlpha(C.soft, 0.9 * a), maxWidth: L.w - 190, alpha: a });
    if (i < steps.length - 1) D.line(ctx, L.x + 82, y + 62, L.x + 82, y + 96, { color: withAlpha(s.c, 0.35), lw: 2 });
    // akan vurgu
    if (i === Math.floor(mod(t * 0.45, 5))) {
      D.circle(ctx, L.x + 82, y + 41, 26 + 3 * Math.sin(t * 4), { stroke: withAlpha(s.c, 0.4), lw: 1.6, dash: [4, 4] });
    }
  });
  D.text(ctx, 'Sıra önemli: kaynağı bulmadan filtre eklemek, gürültüyü başka yoldan kaçırmaya benzer.', L.x + 44, L.y + 566, { size: 11.2, family: 'mono', color: C.dim, maxWidth: L.w - 88 });

  // SAĞ: örnek kart + yakın alan taraması
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'ÖRNEK: 100 MHz TEPESİ — KAYNAK TARAMASI', accent2);
  // kart görünümü + prob
  const bx = R.x + 30, by = R.y + 60, bw = R.w - 60, bh = 250;
  D.roundRect(ctx, bx, by, bw, bh, 14); ctx.fillStyle = 'rgba(14,22,38,0.85)'; ctx.fill(); ctx.strokeStyle = withAlpha(accent2, 0.3); ctx.lineWidth = 1.8; ctx.stroke();
  // kart üzerindeki bloklar
  H.box(ctx, bx + 34, by + 42, 96, 62, 'OSC', '25 MHz', accent2, { size: 13, subSize: 9 });
  D.line(ctx, bx + 130, by + 74, bx + 250, by + 74, { color: withAlpha(accent, 0.8), lw: 3 });
  H.flow(ctx, (s) => [lerp(bx + 130, bx + 250, s), by + 74], t, { count: 4, speed: 0.32, size: 3.4, color: accent, fadeEnds: false });
  H.box(ctx, bx + 250, by + 42, 100, 62, 'MCU', 'yük', C.cyan, { size: 13, subSize: 9 });
  H.box(ctx, bx + 420, by + 42, 120, 62, 'KONNEKTÖR', 'kablo', C.green, { size: 12, subSize: 9 });
  D.line(ctx, bx + 350, by + 74, bx + 420, by + 74, { color: withAlpha(C.green, 0.6), lw: 2.6 });
  // güç halkası (kırmızı sıcak)
  D.line(ctx, bx + 50, by + 180, bx + 550, by + 180, { color: 'rgba(140,158,190,0.5)', lw: 4 });
  D.roundRect(ctx, bx + 270, by + 148, 110, 52, 8); ctx.fillStyle = withAlpha(C.red, 0.16); ctx.fill(); ctx.strokeStyle = withAlpha(C.red, 0.7); ctx.lineWidth = 1.8; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.setLineDash([]);
  D.text(ctx, 'şüpheli halka', bx + 325, by + 178, { size: 10, family: 'mono', weight: 600, color: C.red, align: 'center' });
  // yakın alan probu taraması (hareketli)
  const sx = bx + 90 + mod(t * 0.16, 1) * 440, sy = by + 96 + Math.sin(t * 1.3) * 36;
  D.line(ctx, sx, sy, sx + 48, sy - 48, { color: C.amber, lw: 2.4 });
  D.circle(ctx, sx, sy, 12, { stroke: accent2, lw: 2.4, fill: withAlpha(accent2, 0.2) });
  D.glowDot(ctx, sx, sy, 3, '#fff', 12, 0.9);
  // sıcaklık halkası
  for (let k = 0; k < 3; k++) { const ph = mod(t * 0.7 + k / 3, 1); ctx.save(); ctx.globalAlpha = (1 - ph) * 0.5; ctx.strokeStyle = accent2; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(sx, sy, 14 + ph * 26, 0, TAU); ctx.stroke(); ctx.restore(); }
  D.text(ctx, 'yakın alan probu (H) — sıcak noktayı ara', bx + 20, by + bh - 14, { size: 10, family: 'mono', color: C.dim });

  // Sonuç kartları
  const res = [
    ['Bulgu', '100 MHz tepesi, 25 MHz osilatörün 4. harmoniği; en güçlü alan OSC çıkışı ve konnektör kablosunda.', accent2],
    ['Düzeltme', 'OSC çıkışına seri R (33 Ω), karta saat guard vias, konnektöre 360° ekran + ferrit klips.', C.green],
    ['Kazanç', 'Ölçüm: 100 MHz tepesi 12 dB düştü; kablodaki CM akımı yarıdan fazla azaldı.', C.cyan],
  ];
  res.forEach(([a1, b1, c], i) => {
    const y = R.y + 328 + i * 78;
    const a = H.ep(u, 0.3 + i * 0.07, 0.44 + i * 0.07);
    H.card(ctx, R.x + 24, y, R.w - 48, 68, { fill: withAlpha(c, 0.05), stroke: withAlpha(c, 0.22), r: 12, alpha: a });
    D.text(ctx, a1, R.x + 40, y + 24, { size: 11.5, family: 'mono', weight: 700, color: c, alpha: a });
    D.text(ctx, b1, R.x + 40, y + 42, { size: 9.9, family: 'body', weight: 500, color: withAlpha(C.soft, 0.9 * a), maxWidth: R.w - 80, alpha: a });
    D.text(ctx, b1.length > 95 ? '' : '', R.x + 40, y + 56, { size: 9.9, family: 'body', color: C.soft });
  });
  D.text(ctx, 'Not: Bu örnek öğretici bir kurgudur; gerçek ölçümde her düzeltme aynı ayarlarla ayrı ayrı doğrulanır.', R.x + 24, R.y + 572, { size: 9.8, family: 'mono', color: C.dim });
}

// ---------------------------------------------------------------------------
// Sahne 4 — Ölçüm Güvenilirliği ve 6 dB Kuralı (fotoğraflı)
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Ölçüm Güvenilirliği ve 6 dB Kuralı', 'Ön uyumluluk ölçümünün değeri tekrarlanabilirliğine bağlıdır. Kablaj, toprak, yön ve ortam gürültüsü sonucu birkaç desibel oynatır; bu yüzden limitin altında 6 dB emniyet payı hedeflenir. Ön uyumluluk sertifikasyon değildir.');

  // SOL: 6 dB marj göstergesi
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'LİMİT, ÖLÇÜM VE 6 dB EMNİYET PAYI', accent);
  // Büyük ölçek: dBµV 40..70
  const gx = L.x + 60, gy = L.y + 120, gw = L.w - 120;
  const mapX = (db) => gx + (clamp(db, 40, 72) - 40) / 32 * gw;
  const lim = 56;
  // bantlar
  ctx.save();
  ctx.fillStyle = withAlpha(C.red, 0.12); ctx.fillRect(mapX(lim), gy - 26, mapX(72) - mapX(lim), 76);
  ctx.fillStyle = withAlpha(accent2, 0.12); ctx.fillRect(mapX(lim - 6), gy - 26, mapX(lim) - mapX(lim - 6), 76);
  ctx.fillStyle = withAlpha(C.green, 0.12); ctx.fillRect(gx, gy - 26, mapX(lim - 6) - gx, 76);
  ctx.restore();
  D.line(ctx, gx, gy + 50, gx + gw, gy + 50, { color: 'rgba(255,255,255,0.3)', lw: 2 });
  for (let db = 40; db <= 72; db += 4) {
    D.line(ctx, mapX(db), gy + 44, mapX(db), gy + 54, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
    D.text(ctx, `${db}`, mapX(db), gy + 72, { size: 10.5, family: 'mono', color: C.dim, align: 'center' });
  }
  // limit ve 6 dB çizgileri
  D.line(ctx, mapX(lim), gy - 46, mapX(lim), gy + 50, { color: C.red, lw: 2.6 });
  D.text(ctx, 'LİMİT 56 dBµV', mapX(lim), gy - 54, { size: 11.5, family: 'mono', weight: 700, color: C.red, align: 'center' });
  D.line(ctx, mapX(lim - 6), gy - 36, mapX(lim - 6), gy + 50, { color: accent2, lw: 2, dash: [6, 5] });
  D.text(ctx, 'hedef marj 50 dBµV', mapX(lim - 6), gy - 54, { size: 11.2, family: 'mono', weight: 700, color: accent2, align: 'center' });
  // Ölçülen nokta (52 dBµV örneği) + üretim saçılımı
  const meas = 52;
  D.glowDot(ctx, mapX(meas), gy + 12, 7 * (1 + 0.12 * Math.sin(t * 3)), '#fff', 18, 1);
  D.text(ctx, 'ölçüm 52 dBµV', mapX(meas), gy + 2, { size: 11, family: 'mono', weight: 700, color: '#fff', align: 'center' });
  // saçılım oku
  D.line(ctx, mapX(meas - 3), gy + 30, mapX(meas + 3), gy + 30, { color: C.cyan, lw: 2.4 });
  D.polygon(ctx, [[mapX(meas - 3), gy + 30], [mapX(meas - 3) + 8, gy + 25], [mapX(meas - 3) + 8, gy + 35]], { fill: C.cyan });
  D.polygon(ctx, [[mapX(meas + 3), gy + 30], [mapX(meas + 3) - 8, gy + 25], [mapX(meas + 3) - 8, gy + 35]], { fill: C.cyan });
  D.text(ctx, '±3 dB saçılım', mapX(meas + 3) + 12, gy + 34, { size: 10.2, family: 'mono', color: C.cyan });
  // bölge etiketleri
  D.text(ctx, 'GÜVENLİ', gx + 40, gy + 16, { size: 11, family: 'mono', weight: 700, color: C.green });
  D.text(ctx, 'RİSKLİ', mapX(lim - 3), gy - 16, { size: 11, family: 'mono', weight: 700, color: accent2, align: 'center' });
  D.text(ctx, 'LİMİT ÜSTÜ', mapX(64), gy + 16, { size: 11, family: 'mono', weight: 700, color: C.red, align: 'center' });

  // Tekrarlanabilirlik faktörleri
  H.card(ctx, L.x + 24, L.y + 262, L.w - 48, 180, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  H.kicker(ctx, L.x + 44, L.y + 290, 'SONUCU KAYDIRAN FAKTÖRLER — SABİTLE!', accent2, { size: 10.5 });
  const fac = [
    ['Kablo düzeni', 'Uzunluk, yükseklik, demet şekli ve toprak bağlantısı aynı kalmalı'],
    ['Cihaz yönü', 'En yüksek emisyon belirli bir yönde çıkar; her testte 360° taranmalı'],
    ['Ortam gürültüsü', 'Limitin en az 6 dB altında olmalı; yoksa yorum imkânsız'],
    ['Ayarlar', 'RBW, dedektör, zarf ve ön yükselteç kaydedilmeli; ekran görüntüsü alınmalı'],
  ];
  fac.forEach(([a1, b1], i) => {
    const y = L.y + 318 + i * 30;
    D.circle(ctx, L.x + 50, y - 4, 2.8, { fill: withAlpha(accent2, 0.85) });
    D.text(ctx, a1, L.x + 62, y, { size: 11.4, family: 'mono', weight: 700, color: accent2, maxWidth: 146 });
    D.text(ctx, b1, L.x + 214, y, { size: 11.2, family: 'body', weight: 500, color: C.soft, maxWidth: L.w - 260 });
  });
  // Ön uyumluluk ≠ sertifikasyon
  H.card(ctx, L.x + 24, L.y + 460, L.w - 48, 106, { fill: withAlpha(accent, 0.06), stroke: withAlpha(accent, 0.26), r: 14 });
  D.text(ctx, 'ÖN UYUMLULUK ≠ SERTİFİKASYON', L.x + 44, L.y + 492, { size: 15.5, family: 'display', weight: 600, color: accent });
  D.paragraph(ctx, 'Masa başı ölçüm, sorunları erken görmek ve düzeltmeyi doğrulamak içindir. Resmî uygunluk için akredite laboratuvar, geçerli standart sürümü ve tam test planı gerekir. Yine de erken yapılan iyi bir ön ölçüm, pahalı sürprizlerin çoğunu önler.', L.x + 44, L.y + 514, L.w - 88, { size: 11.8, weight: 500, color: C.soft, lh: 1.46, maxLines: 3 });

  // SAĞ: fotoğraf + kontrol listesi
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'GTEM / TEM HÜCRE — KOMPAKT ÖN TEST', accent2);
  H.photo(ctx, 'img/history/tem-cell.webp', R.x + 24, R.y + 54, 620, 220, { t, badge: 'TEM HÜCRESİ', caption: 'Crawford TEM hücresi — kompakt ışıma/bağışıklık ön testi', credit: 'Antennamax, Public domain', alignY: 0.5 });
  H.card(ctx, R.x + 24, R.y + 310, R.w - 48, 256, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  H.kicker(ctx, R.x + 44, R.y + 338, 'LABORATUVARA GİTMEDEN ÖNCE KONTROL LİSTESİ', accent2, { size: 10.5 });
  const checks = [
    'Ölçüm düzeneğinin fotoğrafı ve kablo şeması kaydedildi mi?',
    'Ortam gürültüsü (cihaz kapalı) limitin en az 6 dB altında mı?',
    'Cihaz tüm çalışma modlarında (en kötü senaryo) tarandı mı?',
    'İletim ve ışıma için ayrı ayrı en yüksek tepeler belirlendi mi?',
    'Her düzeltme öncesi/sonrası aynı ayarlarla ölçüldü mü?',
    'Marj 6 dB’nin altındaysa hangi frekansta ve hangi modda olduğu yazıldı mı?',
    'Test edilen prototip sürümü ve tarih etiketlendi mi?',
  ];
  checks.forEach((c, i) => {
    const y = R.y + 366 + i * 27;
    const a = H.ep(u, 0.2 + i * 0.04, 0.34 + i * 0.04);
    D.roundRect(ctx, R.x + 46, y - 9, 13, 13, 3.5); ctx.strokeStyle = withAlpha(C.green, 0.7 * a); ctx.lineWidth = 1.5; ctx.stroke();
    D.text(ctx, c, R.x + 68, y + 2, { size: 10.8, family: 'body', weight: 500, color: withAlpha(C.soft, 0.95 * a), maxWidth: R.w - 104, alpha: a });
  });
}

export function renderCh11(E) {
  E.backdrop();
  [scene1, scene2, scene3, scene4][Math.min(3, E.sc)](E);
}
