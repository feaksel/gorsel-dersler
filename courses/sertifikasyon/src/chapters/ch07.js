// Bölüm 07 — DO-160G Çevre Koşulları (5 sahne)
import * as D from '../engine/draw.js';
import { TAU, clamp, lerp, ease, prog, withAlpha, mod, rand, ep, bez, flow, arrowFlow, hudCard, nodeBox, photoPanel, checkDot, sweep, bolt } from './kit.js';

const A = '#ffb65c', G = '#f6b64e', B = '#6fd6ff', GD = '#6ee7a8', BD = '#ff7a6b', V = '#b8a5ff';

// ===========================================================================
// SAHNE 1 — DO-160G Nedir, Ne Değil?
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('DO-160G Nedir, Ne Değil?', 'Çevresel koşullar ve test yöntemleri: standart neyi kanıtlar, neyi kanıtlamaz?');
  photoPanel(ctx, 'img/history/climatic-chamber.webp', 80, 186, 452, 282, t, {
    accent: b, badge: 'İKLİM LABORATUVARI', caption: 'F-35B buz bulutu testi, McKinley İklim Laboratuvarı · Wikimedia Commons · Public domain', alpha: ep(u, 0.02, 0.12), alignY: 0.45,
  });
  sweep(ctx, 80, 186, 452, 282, t, b, 0.1);

  // Sol alt: sürüm kartı
  D.panel(ctx, 80, 488, 452, 210, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.3), r: 16 });
  D.text(ctx, 'SÜRÜM VE TANIMA', 100, 514, { size: 10, family: 'mono', weight: 700, color: a, ls: 0.8 });
  D.text(ctx, 'DO-160G', 100, 556, { size: 38, family: 'display', weight: 700, color: '#f5f9fe' });
  D.text(ctx, '8 Aralık 2010 · ED-14G', 100, 582, { size: 12, family: 'mono', weight: 600, color: withAlpha(a, 0.9) });
  const sv = ['Change 1 · 2014 (ED-14G: Ocak 2015)', 'Kullanıcı rehberi: DO-357 eki', 'FAA tanıması: AC 21-16G', 'DO-160H çalışmaları sürüyor (yayımlanmadı)'];
  sv.forEach((s, i) => { D.circle(ctx, 106, 616 + i * 20, 2.6, { fill: withAlpha(a, 0.8) }); D.text(ctx, s, 118, 620 + i * 20, { size: 10.8, family: 'body', color: 'rgba(218,232,248,0.78)' }); });

  // Sağ: nedir / ne değildir
  const rx = 562, rw = 958, ry = 186, rh = 250;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.28), r: 18 });
  D.text(ctx, 'DO-160G NE YAPAR, NE YAPMAZ?', rx + 22, ry + 28, { size: 10.4, family: 'mono', weight: 700, color: b, ls: 0.8 });
  // NE YAPAR
  const doCol = { x: rx + 24, y: ry + 46, w: 440 };
  D.panel(ctx, doCol.x, doCol.y, doCol.w, 184, { fill: 'rgba(110,231,168,0.055)', stroke: withAlpha(GD, 0.3), r: 13 });
  D.text(ctx, '✓ NE YAPAR', doCol.x + 18, doCol.y + 28, { size: 12, family: 'mono', weight: 700, color: GD });
  const dos = ['Çevresel test koşullarını ve yöntemlerini tanımlar', 'Kategori altında performansı gösterir', 'Kalifikasyon formunda kanıt toplar', 'Cihazın kurulum bölgesine göre zarfı belirler'];
  dos.forEach((s, i) => { checkDot(ctx, doCol.x + 28, doCol.y + 56 + i * 32, 8, true, GD); D.text(ctx, s, doCol.x + 46, doCol.y + 60 + i * 32, { size: 12.2, family: 'body', color: 'rgba(222,244,236,0.86)', maxWidth: doCol.w - 62 }); });
  // NE YAPMAZ
  const noCol = { x: rx + rw - 464, y: ry + 46, w: 440 };
  D.panel(ctx, noCol.x, noCol.y, noCol.w, 184, { fill: 'rgba(255,122,107,0.05)', stroke: withAlpha(BD, 0.32), r: 13 });
  D.text(ctx, '✕ NE YAPMAZ', noCol.x + 18, noCol.y + 28, { size: 12, family: 'mono', weight: 700, color: BD });
  const nos = ['Güvenlik değerlendirmesi (ARP4761) değildir', 'Arıza oranı / MTBF tahmini vermez', 'Kategorileri standart seçmez: ekipman şartnamesi seçer', 'X işareti “test yapılmadı” demektir, düşük seviye değil'];
  nos.forEach((s, i) => { D.circle(ctx, noCol.x + 28, noCol.y + 56 + i * 32, 8, { fill: 'rgba(255,122,107,0.18)', stroke: BD, lw: 1.4 }); D.text(ctx, '✕', noCol.x + 28, noCol.y + 60 + i * 32, { size: 10, family: 'body', weight: 700, color: BD, align: 'center' }); D.text(ctx, s, noCol.x + 46, noCol.y + 60 + i * 32, { size: 12.2, family: 'body', color: 'rgba(255,224,218,0.84)', maxWidth: noCol.w - 62 }); });
  // orta ok
  const midX = rx + rw / 2;
  D.circle(ctx, midX, ry + 138, 28, { fill: 'rgba(8,13,24,0.94)', stroke: withAlpha(b, 0.5), lw: 1.8 });
  D.text(ctx, '?', midX, ry + 148, { size: 24, family: 'display', weight: 700, color: b, align: 'center' });

  // Alt: 26 bölüm şeridi
  const sy = 470;
  D.panel(ctx, rx, sy, rw, 228, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.26), r: 18 });
  D.text(ctx, '26 BÖLÜM · 4–26 ARASI TEST AİLELERİ', rx + 22, sy + 28, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.7 });
  const groups = [
    { k: '4 · SICAKLIK / İRTİFA', s: 'Sıcaklık · basınç · soğutma kaybı', b: '4', c: G },
    { k: '5–6 · DEĞİŞİM / NEM', s: 'Sıcaklık hızı · nem', b: '5 6', c: B },
    { k: '7–8 · MEKANİK', s: 'Şok · çarpışma · titreşim', b: '7 8', c: V },
    { k: '9–15 · ORTAM', s: 'Patlayıcı · su · sıvı · toz · tuz', b: '9–15', c: GD },
    { k: '16–21 · GÜÇ / EMC', s: 'Güç · spike · AF · RF', b: '16–21', c: '#7fb8ff' },
    { k: '22–26 · YILDIRIM / ATEŞ', s: 'Yıldırım · buz · ESD · yangın', b: '22–26', c: BD },
  ];
  groups.forEach((g, i) => {
    const x = rx + 24 + (i % 3) * 308, y = sy + 48 + Math.floor(i / 3) * 84;
    const on = Math.floor(prog(u, 0.08, 0.88) * 6 + 0.001) % 6 === i;
    D.panel(ctx, x, y, 292, 72, { fill: D.mix('rgba(255,255,255,0.025)', g.c, on ? 0.12 : 0.03), stroke: withAlpha(g.c, on ? 0.62 : 0.2), r: 11, lw: on ? 1.8 : 1 });
    D.tag(ctx, x + 12, y + 20, g.b, { color: on ? '#08101a' : g.c, bg: on ? g.c : withAlpha(g.c, 0.1), size: 9.4, weight: 700, padX: 6, padY: 3 });
    D.text(ctx, g.k, x + 12, y + 48, { size: 11.4, family: 'mono', weight: 700, color: on ? '#fff' : '#e8f3fc' });
    D.text(ctx, g.s, x + 12, y + 64, { size: 9.6, family: 'body', color: 'rgba(206,224,246,0.62)' });
    if (on) flow(ctx, [[x + 12, y + 68], [x + 280, y + 68]], t, { color: g.c, count: 3, speed: 0.4, size: 2.2, lw: 1.4, base: 0.14 });
  });
}

// ===========================================================================
// SAHNE 2 — Sıcaklık, Yükseklik, Nem
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Sıcaklık, Yükseklik, Nem', 'Bölüm 4 kategorileri: harf basınçlandırma/irtifa, rakam sıcaklık kontrolü. Basınç, irtifayla düşer.');
  // Sol: standart atmosfer basıncı grafiği
  const lx = 80, ly = 186, lw = 700, lh = 512;
  D.panel(ctx, lx, ly, lw, lh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.3), r: 18 });
  D.text(ctx, 'STANDART ATMOSFER · BASINÇ – İRTİFA (0–70.000 ft)', lx + 20, ly + 28, { size: 10.2, family: 'mono', weight: 700, color: a, ls: 0.6 });
  const gx0 = lx + 58, gx1 = lx + lw - 34, gy0 = ly + 64, gy1 = ly + 382;
  const alts = [0, 10000, 20000, 30000, 40000, 50000, 60000, 70000];
  // eksenler
  D.line(ctx, gx0, gy1, gx1, gy1, { color: 'rgba(255,255,255,0.2)', lw: 1.4 });
  D.line(ctx, gx0, gy0, gx0, gy1, { color: 'rgba(255,255,255,0.2)', lw: 1.4 });
  const ft2m = 0.3048;
  const isa = (ft) => {
    const m = ft * ft2m;
    return m <= 11000 ? 101325 * Math.pow(1 - 2.25577e-5 * m, 5.25588) : 22632.1 * Math.exp(-(m - 11000) / 6341.62);
  };
  // ızgara
  alts.forEach((ft) => {
    const x = lerp(gx0, gx1, ft / 70000);
    D.line(ctx, x, gy0, x, gy1, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    D.text(ctx, `${Math.round(ft / 1000)}k`, x, gy1 + 20, { size: 9, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'center' });
  });
  [0, 25, 50, 75, 100].forEach((p) => {
    const y = lerp(gy1, gy0, p / 100);
    D.line(ctx, gx0, y, gx1, y, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    D.text(ctx, `${p} kPa`, gx0 - 10, y + 3, { size: 8.6, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right' });
  });
  D.text(ctx, 'irtifa (bin ft)', (gx0 + gx1) / 2, gy1 + 40, { size: 9, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'center' });
  // eğri
  const pts = []; for (let i = 0; i <= 80; i++) { const ft = (i / 80) * 70000; pts.push([lerp(gx0, gx1, ft / 70000), lerp(gy1, gy0, clamp(isa(ft) / 101325, 0, 1))]); }
  D.polygon(ctx, pts.map((p) => [p[0], p[1]]), { stroke: null });
  ctx.save(); ctx.beginPath(); ctx.moveTo(pts[0][0], gy1); pts.forEach((p) => ctx.lineTo(p[0], p[1])); ctx.lineTo(pts[pts.length - 1][0], gy1); ctx.closePath();
  const fillG = ctx.createLinearGradient(0, gy0, 0, gy1); fillG.addColorStop(0, withAlpha(b, 0.28)); fillG.addColorStop(1, withAlpha(b, 0.02));
  ctx.fillStyle = fillG; ctx.fill(); ctx.restore();
  ctx.save(); ctx.strokeStyle = b; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = b; ctx.shadowBlur = 12;
  ctx.beginPath(); pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]))); ctx.stroke(); ctx.restore();
  // hedef basınç noktaları
  const marks = [[15000, 57.2, 'A'], [25000, 37.6, 'B'], [35000, 23.8, 'C'], [50000, 11.6, 'D'], [55000, 9.1, 'F'], [70000, 4.4, 'E']];
  marks.forEach(([ft, kpa, cat], i) => {
    const x = lerp(gx0, gx1, ft / 70000), y = lerp(gy1, gy0, clamp(kpa / 101.325, 0, 1));
    const pulse = 0.6 + 0.4 * Math.sin(t * 2.6 + i);
    D.circle(ctx, x, y, 8 + 2 * pulse, { fill: 'rgba(8,13,24,0.9)', stroke: a, lw: 2 });
    if (ft === 70000) {
      D.text(ctx, cat, x - 10, y - 12, { size: 12, family: 'display', weight: 700, color: a, align: 'right' });
      D.text(ctx, `${kpa} kPa`, x - 6, y + 42, { size: 8.8, family: 'mono', weight: 600, color: 'rgba(226,240,252,0.86)', align: 'right' });
    } else {
      D.text(ctx, cat, x, y - 16, { size: 12, family: 'display', weight: 700, color: a, align: 'center' });
      D.text(ctx, `${kpa} kPa`, x, y + 22, { size: 8.8, family: 'mono', weight: 600, color: 'rgba(226,240,252,0.86)', align: 'center' });
    }
  });
  // uçak simgesi eğri üzerinde
  const p = mod(t * 0.07, 1);
  const ftNow = p * 70000;
  const px = lerp(gx0, gx1, p), py = lerp(gy1, gy0, clamp(isa(ftNow) / 101325, 0, 1));
  D.glowDot(ctx, px, py, 5, G, 16, 0.95);
  if (ftNow < 68000) D.text(ctx, `${Math.round(ftNow / 1000)}k ft`, px + 12, py - 10, { size: 9.4, family: 'mono', weight: 600, color: G });
  D.text(ctx, 'A–B–C–D–F–E: basınçlandırma / azami irtifa grupları', lx + 20, ly + lh - 22, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.56)' });

  // Sağ: kategori yapısı + bölüm 5/6
  const rx = 806, rw = 714, ry = 186, rh = 512;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.3), r: 18 });
  D.text(ctx, 'BÖLÜM 4 KATEGORİSİ NASIL KURULUR?', rx + 20, ry + 28, { size: 10.4, family: 'mono', weight: 700, color: b, ls: 0.7 });
  // A1 örneği
  const chipX = rx + 26, chipY = ry + 50;
  D.panel(ctx, chipX, chipY, 200, 104, { fill: withAlpha(b, 0.09), stroke: withAlpha(b, 0.5), r: 14, lw: 2 });
  D.text(ctx, 'A1', chipX + 100, chipY + 58, { size: 44, family: 'display', weight: 700, color: '#f5f9fe', align: 'center' });
  D.text(ctx, 'basınçlı · kontrollü', chipX + 100, chipY + 84, { size: 9.8, family: 'mono', color: withAlpha(b, 0.86), align: 'center' });
  // harf açıklaması
  const letters = [['A', 'Basınçlı · ≥15.000 ft eşdeğeri', b], ['B', 'Basınçsız · ≤25.000 ft', '#9fc6ff'], ['C', 'Basınçsız · ≤35.000 ft', a], ['D', 'Basınçsız · ≤50.000 ft', V], ['F', 'Basınçsız · ≤55.000 ft', '#9ed36a'], ['E', 'Basınçsız · ≤70.000 ft', BD]];
  letters.forEach(([k, s, c], i) => {
    const x = rx + 246 + (i % 2) * 236, y = ry + 50 + Math.floor(i / 2) * 36;
    D.tag(ctx, x, y, k, { color: '#08101a', bg: c, size: 11, weight: 700, padX: 7, padY: 3.5 });
    D.text(ctx, s, x + 30, y + 5, { size: 10.4, family: 'mono', color: 'rgba(218,232,248,0.8)' });
  });
  // rakam açıklaması
  D.panel(ctx, rx + 26, ry + 170, rw - 52, 112, { fill: 'rgba(255,255,255,0.028)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
  D.text(ctx, 'RAKAM = SICAKLIK KONTROLÜ', rx + 44, ry + 194, { size: 9.8, family: 'mono', weight: 700, color: a, ls: 0.6 });
  const digits = [
    ['1', 'Kontrollü sıcaklık', 'ör. A1 · kokpit / bölme'],
    ['2', 'Kontrolsüz / kısmen', 'ör. A2 · kabin · B2 · gövde'],
    ['3', 'Motor bölmesi', 'ör. C3 · D3 · pylon'],
    ['4', 'Üretici beyanı', 'özel sıcaklık gereksinimi'],
  ];
  digits.forEach(([k, s, sub], i) => {
    const x = rx + 44 + i * 160;
    D.tag(ctx, x, ry + 216, k, { color: a, bg: withAlpha(a, 0.1), border: withAlpha(a, 0.3), size: 11, weight: 700, padX: 8, padY: 4 });
    D.text(ctx, s, x, ry + 242, { size: 9.4, family: 'mono', weight: 600, color: 'rgba(222,236,250,0.82)' });
    D.text(ctx, sub, x, ry + 262, { size: 8.6, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  });
  // Bölüm 5 & 6
  const b5 = [
    { t: 'BÖLÜM 5 · SICAKLIK DEĞİŞİMİ', s: 'A: dış ortam ~10 °C/dk · B: kısmen ~5 · C: kontrollü ~2', c: G },
    { t: 'BÖLÜM 6 · NEM', s: 'A standart · B şiddetli · C dış ortam', c: V },
  ];
  b5.forEach((c, i) => {
    const y = ry + 300 + i * 92;
    D.panel(ctx, rx + 26, y, rw - 52, 78, { fill: D.mix('rgba(255,255,255,0.025)', c.c, 0.06), stroke: withAlpha(c.c, 0.26), r: 12 });
    D.text(ctx, c.t, rx + 44, y + 28, { size: 11.2, family: 'mono', weight: 700, color: c.c });
    D.text(ctx, c.s, rx + 44, y + 54, { size: 12.2, family: 'body', color: 'rgba(222,236,250,0.8)' });
  });
  // sıcaklık çevrimi mini animasyon
  const thY = ry + 490;
  D.text(ctx, 'Örnek: −55 °C ↔ +70 °C (ΔT = 125 °C) · 5 °C/dk → 25 dk', rx + 26, thY, { size: 10.4, family: 'mono', weight: 600, color: 'rgba(214,230,248,0.7)' });
  const cyc = mod(t * 0.12, 1);
  const tempT = cyc < 0.5 ? lerp(0, 1, cyc * 2) : lerp(1, 0, (cyc - 0.5) * 2);
  D.roundRect(ctx, rx + 26, thY + 12, rw - 52, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
  const gg = ctx.createLinearGradient(rx + 26, 0, rx + rw - 26, 0); gg.addColorStop(0, '#6fd6ff'); gg.addColorStop(0.5, GD); gg.addColorStop(1, BD);
  D.roundRect(ctx, rx + 26, thY + 12, (rw - 52) * tempT, 8, 4); ctx.fillStyle = gg; ctx.fill();
}

// ===========================================================================
// SAHNE 3 — Titreşim, Şok ve Mekanik
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Titreşim, Şok ve Mekanik', 'Bölüm 7 çalışma şoku ve çarpışma güvenliği; Bölüm 8 titreşim kategorileri uçak tipi + bölgeyle seçilir.');
  photoPanel(ctx, 'img/history/vibration-shaker.webp', 80, 186, 440, 268, t, {
    accent: b, badge: 'TİTREŞİM TESTİ', caption: '8 tonluk soğutma sistemi titreşim testi · ESA · Wikimedia Commons · CC BY-SA 3.0 IGO', alpha: ep(u, 0.02, 0.12), alignY: 0.45,
  });
  sweep(ctx, 80, 186, 440, 268, t, b, 0.1);
  // Sol alt: Bölüm 7 şok
  D.panel(ctx, 80, 474, 440, 224, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.28), r: 16 });
  D.text(ctx, 'BÖLÜM 7 · ŞOK VE ÇARPIŞMA GÜVENLİĞİ', 100, 502, { size: 10, family: 'mono', weight: 700, color: a, ls: 0.7 });
  D.text(ctx, 'Çalışma şoku (A) ve çarpışma güvenliği (B)', 100, 532, { size: 13, family: 'body', color: 'rgba(222,236,250,0.82)' });
  // şok darbeleri grafiği
  const sx0 = 104, sy0 = 640, sw = 392;
  D.line(ctx, sx0, sy0, sx0 + sw, sy0, { color: 'rgba(255,255,255,0.14)', lw: 1.2 });
  const pulseFn = (u2) => { const x = u2 * 3; const fr = x - Math.floor(x); return -Math.exp(-fr * 5) * Math.sin(fr * 18) * 0.8; };
  D.plot(ctx, pulseFn, { x: sx0, y: sy0, w: sw, amp: -34, color: G, lw: 2.4, samples: 200, glow: 8 });
  const swp = mod(t * 0.35, 1);
  D.glowDot(ctx, sx0 + swp * sw, sy0, 3.4, G, 12, 0.85 * Math.sin(Math.PI * swp));
  D.text(ctx, 'operasyonel şok', sx0, sy0 + 26, { size: 9.4, family: 'mono', color: 'rgba(214,230,248,0.55)' });
  D.text(ctx, 'çarpışma güvenliği: hayatta kalma zarfı', sx0 + sw, sy0 + 26, { size: 9.4, family: 'mono', color: 'rgba(214,230,248,0.55)', align: 'right' });

  // Sağ üst: titreşim kategorileri
  const rx = 550, rw = 970, ry = 186, rh = 274;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(b, 0.3), r: 18 });
  D.text(ctx, 'BÖLÜM 8 · TİTREŞİM KATEGORİSİ = UÇAK TİPİ + KATEGORİ + BÖLGE', rx + 20, ry + 28, { size: 10.2, family: 'mono', weight: 700, color: b, ls: 0.6 });
  const cats = [
    { k: 'S', t: 'Standart titreşim', s: 'Sabit kanatlı uçakların normal çalışması · bölge eğrisi', c: G },
    { k: 'R', t: 'Sağlam titreşim', s: 'Yüksek seviye dayanıklılık · yapı + işlev (R / U / U2)', c: V },
    { k: 'H / Z', t: 'Yüksek seviyeli kısa süreli', s: 'Fan kanadı kaybı gibi kısa süreli olaylar', c: BD },
  ];
  cats.forEach((c, i) => {
    const y = ry + 48 + i * 70;
    const on = Math.floor(prog(u, 0.06, 0.85) * 3 + 0.001) % 3 === i;
    D.panel(ctx, rx + 22, y, 440, 60, { fill: D.mix('rgba(255,255,255,0.025)', c.c, on ? 0.12 : 0.03), stroke: withAlpha(c.c, on ? 0.6 : 0.16), r: 11, lw: on ? 1.8 : 1 });
    D.tag(ctx, rx + 34, y + 30, c.k, { color: '#08101a', bg: c.c, size: 12, weight: 700 });
    D.text(ctx, c.t, rx + 104, y + 26, { size: 13.4, family: 'display', weight: 600, color: '#f4f9fe' });
    D.text(ctx, c.s, rx + 104, y + 46, { size: 9.8, family: 'mono', color: 'rgba(210,226,246,0.66)', maxWidth: 342 });
    if (on) flow(ctx, [[rx + 34, y + 52], [rx + 448, y + 52]], t, { color: c.c, count: 3, speed: 0.4, size: 2.3, lw: 1.4, base: 0.14 });
  });
  // sağ: titreşim grafiği (rastgele + sinüs)
  const gx = rx + 502, gy = ry + 62, gw = 432, gh = 162;
  D.panel(ctx, gx, gy, gw, gh, { fill: 'rgba(255,255,255,0.026)', stroke: 'rgba(255,255,255,0.08)', r: 11 });
  const baseY = gy + gh - 24, topY = gy + 18;
  D.line(ctx, gx + 14, baseY, gx + gw - 14, baseY, { color: 'rgba(255,255,255,0.14)', lw: 1.2 });
  const pts = []; for (let i = 0; i <= 90; i++) { const uu = i / 90; const env = 0.35 + 0.65 * Math.exp(-Math.pow((uu - 0.45) / 0.28, 2)); const v = (Math.sin(uu * 60 + t * 4) * 0.55 + Math.sin(uu * 137 - t * 4) * 0.3 + Math.sin(uu * 220 + t * 2) * 0.15) * env; pts.push([lerp(gx + 14, gx + gw - 14, uu), baseY - (Math.abs(v) * (baseY - topY)) * 1.9]); }
  D.polygon(ctx, pts, { stroke: null });
  ctx.save(); ctx.strokeStyle = withAlpha(b, 0.8); ctx.lineWidth = 1.6; ctx.beginPath(); pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]))); ctx.stroke(); ctx.restore();
  D.text(ctx, 'rastgele titreşim zarfı', gx + 14, gy + 18, { size: 9, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  D.text(ctx, 're: zarf / bölge eğrisi', gx + gw - 14, gy + 18, { size: 9, family: 'mono', color: withAlpha(b, 0.75), align: 'right' });
  // rezonans taraması
  const swpY = lerp(topY + 8, baseY - 8, 0.5 + 0.5 * Math.sin(t * 0.9));
  D.line(ctx, gx + 14, swpY, gx + gw - 14, swpY, { color: withAlpha(a, 0.22), lw: 1.2, dash: [4, 5] });

  // Alt: profil özeti şeridi
  const by = 478, bh = 220;
  D.panel(ctx, rx, by, rw, bh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.26), r: 18 });
  D.text(ctx, 'TİTREŞİM PROFİLİNİ OKUMAK', rx + 20, by + 28, { size: 10.2, family: 'mono', weight: 700, color: a, ls: 0.7 });
  const prof = [
    ['Uçak tipi', 'Sabit kanat / helikopter / turbofan', B],
    ['Bölge', 'Panel · raf · gövde · kanat · motor', G],
    ['Kategori', 'S · R · U/U2 · H/Z', V],
    ['Test süresi', 'Rezonans taraması + dayanıklılık', GD],
  ];
  prof.forEach(([k, v, c], i) => {
    const x = rx + 24 + (i % 2) * 464, y = by + 46 + Math.floor(i / 2) * 74;
    D.panel(ctx, x, y, 444, 62, { fill: 'rgba(255,255,255,0.028)', stroke: withAlpha(c, 0.22), r: 11 });
    D.circle(ctx, x + 24, y + 31, 6, { fill: withAlpha(c, 0.85) });
    D.text(ctx, k, x + 42, y + 26, { size: 12.6, family: 'display', weight: 600, color: '#f2f8fd' });
    D.text(ctx, v, x + 42, y + 46, { size: 10.4, family: 'mono', color: 'rgba(210,226,246,0.64)' });
    flow(ctx, [[x + 24, y + 48], [x + 424, y + 48]], t, { color: c, count: 2, speed: 0.35, size: 2.2, lw: 1.4, base: 0.12, offset: i * 0.25 });
  });
  D.paragraph(ctx, 'Kategori tek başına bir harf değildir: uçak tipi, bölge ve kategori birlikte eğriyi belirler. Montaj düzeneği ve izolasyon da test sonucunu etkiler.', rx + 24, by + 198, rw - 48, { size: 11, color: 'rgba(214,230,248,0.66)', lh: 1.4, maxLines: 2 });
}

// ===========================================================================
// SAHNE 4 — EMC, Güç ve Yıldırım
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('EMC, Güç ve Yıldırım', 'Bölüm 16–25: güç kalitesi, RF duyarlılık/yayım, yıldırım endüktif seviyeleri, ESD ve yangın.');
  // Üst 4 kart
  const cards = [
    { k: '16 · GÜÇ GİRİŞİ', t: 'A (AC) · B (DC alternatör) · Z', s: '115 VAC 400 Hz · 28 VDC', c: B, g: 'pwr' },
    { k: '17 · GERİLİM DARBESİ', t: 'Geçici aşırı gerilim', s: 'Güç hattı darbeleri', c: a, g: 'spike' },
    { k: '18–19 · İLETKEN / ENDÜKLENEN', t: 'AF duyarlılık', s: 'Ses frekansı · sinyal kabloları', c: V, g: 'af' },
    { k: '20–21 · RF DUYARLILIK / YAYIM', t: 'L · M · H sınıfları', s: 'Alan şiddeti · anten yakınlığı', c: GD, g: 'rf' },
  ];
  const cw = 344, cg = 22, cy = 186, ch = 148;
  const active = Math.floor(prog(u, 0.04, 0.8) * 4 + 0.001) % 4;
  cards.forEach((c, i) => {
    const x = 80 + i * (cw + cg);
    const on = i === active;
    D.panel(ctx, x, cy, cw, ch, { fill: D.mix('#08101c', c.c, on ? 0.12 : 0.03), stroke: withAlpha(c.c, on ? 0.64 : 0.16), r: 14, lw: on ? 1.9 : 1 });
    D.text(ctx, c.k, x + 16, cy + 26, { size: 9.8, family: 'mono', weight: 700, color: c.c, ls: 0.5 });
    D.text(ctx, c.t, x + 16, cy + 58, { size: 17, family: 'display', weight: 600, color: '#f5f9fe', maxWidth: cw - 32 });
    D.text(ctx, c.s, x + 16, cy + 82, { size: 10.8, family: 'mono', color: 'rgba(210,226,246,0.66)' });
    // mini görsel
    const gx = x + 16, gy = cy + 98, gw = cw - 32;
    if (c.g === 'pwr') {
      D.plot(ctx, (uu) => Math.sin(uu * TAU * 3 - t * 3), { x: gx, y: gy + 20, w: gw, amp: 16, color: c.c, lw: 1.8, samples: 60 });
    } else if (c.g === 'spike') {
      D.plot(ctx, (uu) => Math.sin(uu * TAU * 2 - t * 2) * 0.25 + Math.exp(-Math.pow((uu - 0.5) * 14, 2)) * Math.sin(uu * 50 + t * 4), { x: gx, y: gy + 20, w: gw, amp: 18, color: c.c, lw: 1.8, samples: 100 });
    } else if (c.g === 'af') {
      D.plot(ctx, (uu) => Math.sin(uu * TAU * 6 - t * 4) * 0.6 + Math.sin(uu * TAU * 11 + t * 3) * 0.4 * Math.sin(uu * Math.PI), { x: gx, y: gy + 20, w: gw, amp: 16, color: c.c, lw: 1.8, samples: 80 });
    } else {
      D.plot(ctx, (uu) => Math.sin(uu * TAU * 2 + t * 2) * Math.exp(-Math.pow((uu - 0.5) * 3, 2)), { x: gx, y: gy + 20, w: gw, amp: 18, color: c.c, lw: 1.8, samples: 70 });
    }
    if (on) flow(ctx, [[gx, cy + ch - 8], [gx + gw, cy + ch - 8]], t, { color: c.c, count: 3, speed: 0.4, size: 2.3, lw: 1.4, base: 0.1 });
  });

  // Alt sol: Bölüm 22 pin enjeksiyonu tablosu
  const tx = 80, ty = 356, tw = 860, th = 342;
  D.panel(ctx, tx, ty, tw, th, { fill: 'rgba(8,13,24,0.86)', stroke: withAlpha(b, 0.32), r: 18 });
  D.text(ctx, 'BÖLÜM 22 · PİN ENJEKSİYONU SEVİYELERİ (AÇIK DEVRE V / KISA DEVRE A)', tx + 22, ty + 28, { size: 10.2, family: 'mono', weight: 700, color: b, ls: 0.6 });
  const colsX = [tx + 28, tx + 150, tx + 316, tx + 482, tx + 648];
  ['SEVİYE', 'DALGA 3', 'DALGA 4', 'DALGA 5A', 'DALGA 5B'].forEach((h, i) => D.text(ctx, h, colsX[i], ty + 60, { size: 9.4, family: 'mono', weight: 700, color: 'rgba(206,222,244,0.58)' }));
  D.line(ctx, tx + 22, ty + 72, tx + tw - 22, ty + 72, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  const table = [
    ['1', '100 / 4', '50 / 10', '50 / 50', '50 / 50'],
    ['2', '250 / 10', '125 / 25', '125 / 125', '125 / 125'],
    ['3', '600 / 24', '300 / 60', '300 / 300', '300 / 300'],
    ['4', '1500 / 60', '750 / 150', '750 / 750', '750 / 750'],
    ['5', '3200 / 128', '1600 / 320', '1600 / 1600', '1600 / 1600'],
  ];
  const actL = Math.floor(prog(u, 0.06, 0.84) * 5 + 0.001) % 5;
  table.forEach((r, ri) => {
    const y = ty + 88 + ri * 46;
    const on = ri === actL;
    D.panel(ctx, tx + 18, y - 14, tw - 36, 38, { fill: withAlpha([BD, '#ff9f7a', a, '#9fc6ff', V][ri], on ? 0.12 : 0.025), stroke: withAlpha([BD, '#ff9f7a', a, '#9fc6ff', V][ri], on ? 0.56 : 0.1), r: 9, lw: on ? 1.7 : 1 });
    r.forEach((cell, ci) => {
      D.text(ctx, ci === 0 ? `Seviye ${cell}` : cell, colsX[ci] + (ci === 0 ? 0 : 0), y + 11, { size: ci === 0 ? 12.4 : 13.4, family: ci === 0 ? 'display' : 'mono', weight: ci === 0 ? 600 : 600, color: on ? '#f6fbff' : 'rgba(218,234,250,0.76)' });
    });
    if (on) flow(ctx, [[tx + 28, y + 20], [tx + tw - 28, y + 20]], t, { color: a, count: 4, speed: 0.42, size: 2.2, lw: 1.3, base: 0.12 });
  });
  D.text(ctx, 'Kablo demeti testleri: tek darbe · çoklu darbe · çoklu patlama (fonksiyonel bozulma).', tx + 22, ty + th - 14, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.56)' });

  // Alt sağ: yıldırım + diğer bölümler
  const rx = 966, rw = 554, ry = 356, rh = 342;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.86)', stroke: withAlpha(a, 0.3), r: 18 });
  D.text(ctx, 'YILDIRIM · ESD · BUZ · YANGIN', rx + 20, ry + 28, { size: 10, family: 'mono', weight: 700, color: a, ls: 0.6 });
  // bulut ve uçak çizimi (basit) + kıvılcımlar
  const bx = rx + 92, by2 = ry + 76;
  ctx.save(); ctx.fillStyle = 'rgba(127,184,255,0.12)'; ctx.strokeStyle = withAlpha(B, 0.5); ctx.lineWidth = 1.8;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(bx + i * 34, by2 + (i % 2) * 8, 42, 24, 0, 0, TAU); ctx.stroke(); }
  ctx.restore();
  const cp = mod(t * 0.9, 1);
  bolt(ctx, bx + 60, by2 + 24, rx + 290, ry + 186, t, withAlpha(a, 0.85), cp < 0.7 ? 0.9 : 0.35, 3, 14);
  // hedef cihaz
  D.panel(ctx, rx + 294, ry + 172, 190, 68, { fill: 'rgba(8,13,24,0.92)', stroke: withAlpha(a, 0.5), r: 10 });
  D.text(ctx, 'AVİYONİK', rx + 389, ry + 200, { size: 14, family: 'mono', weight: 700, color: '#f4f9fe', align: 'center' });
  D.text(ctx, 'pin enjeksiyonu', rx + 389, ry + 222, { size: 9.4, family: 'mono', color: withAlpha(a, 0.8), align: 'center' });
  const flash = 0.5 + 0.5 * Math.sin(t * 6);
  D.glowDot(ctx, rx + 290, ry + 186, 4.4, a, 16, 0.6 + 0.4 * flash);
  // diğer bölüm çipleri
  const extras = [['9 · Patlayıcı', B], ['23 · Doğrudan yıldırım', BD], ['24 · Buzlanma', '#9fc6ff'], ['25 · ESD', V], ['26 · Yangın', '#ff9f7a'], ['15 · Manyetik', GD]];
  extras.forEach(([k, c], i) => {
    const x = rx + 24 + (i % 2) * 264, y = ry + 258 + Math.floor(i / 2) * 26;
    D.circle(ctx, x + 6, y, 4, { fill: withAlpha(c, 0.86) });
    D.text(ctx, k, x + 18, y + 4, { size: 10.2, family: 'mono', weight: 600, color: 'rgba(220,234,250,0.82)' });
  });
}

// ===========================================================================
// SAHNE 5 — Kategori Seçimi ve Kanıt
// ===========================================================================
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Kategori Seçimi ve Kanıt', 'Doğru soru: “hangi testi geçti?” değil, “bu ekipman uçağın neresinde ve hangi görevde?”');
  // Sol: uçak bölgeleri (kesit) + profil seçimi
  const lx = 80, ly = 186, lw = 560, lh = 512;
  D.panel(ctx, lx, ly, lw, lh, { fill: 'rgba(8,13,24,0.84)', stroke: withAlpha(a, 0.3), r: 18 });
  D.text(ctx, 'BÖLGE → KATEGORİ PROFİLİ', lx + 20, ly + 28, { size: 10.2, family: 'mono', weight: 700, color: a, ls: 0.7 });
  // gövde kesiti
  const bodyX = lx + 44, bodyY = ly + 62, bodyW = lw - 88, bodyH = 230;
  ctx.save();
  ctx.beginPath(); ctx.roundRect(bodyX, bodyY, bodyW, bodyH, 80); ctx.fillStyle = 'rgba(16,26,44,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.5); ctx.lineWidth = 2.2; ctx.stroke();
  ctx.restore();
  // kabin bölmeleri
  D.line(ctx, bodyX + 168, bodyY, bodyX + 168, bodyY + bodyH, { color: withAlpha(a, 0.3), lw: 1.8 });
  D.roundRect(ctx, bodyX + 10, bodyY, 152, bodyH, 70); ctx.fillStyle = 'rgba(255,255,255,0.02)'; ctx.fill();
  D.text(ctx, 'KOKPİT', bodyX + 86, bodyY + bodyH / 2 + 4, { size: 12, family: 'mono', weight: 700, color: 'rgba(226,240,252,0.8)', align: 'center' });
  // basınçlı aviyonik bölme (highlight)
  const bayX = bodyX + 190, bayY = bodyY + 36, bayW = 180, bayH = 90;
  D.roundRect(ctx, bayX, bayY, bayW, bayH, 14); ctx.fillStyle = withAlpha(b, 0.12 + 0.05 * Math.sin(t * 2.4)); ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.7); ctx.lineWidth = 1.8; ctx.stroke();
  D.text(ctx, 'BASINÇLI AVİYONİK BÖLME', bayX + bayW / 2, bayY + bayH / 2 - 4, { size: 10, family: 'mono', weight: 700, color: b, align: 'center' });
  D.text(ctx, 'A1 · 15.000 ft eşdeğeri', bayX + bayW / 2, bayY + bayH / 2 + 16, { size: 9.6, family: 'mono', color: 'rgba(226,244,252,0.78)', align: 'center' });
  // alt bölge
  const bellyY = bodyY + bodyH - 66;
  D.roundRect(ctx, bodyX + 190, bellyY, 256, 46, 12); ctx.fillStyle = withAlpha(V, 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(V, 0.5); ctx.lineWidth = 1.5; ctx.stroke();
  D.text(ctx, 'BASINÇSIZ GÖVDE · D2', bodyX + 318, bellyY + 28, { size: 10, family: 'mono', weight: 700, color: V, align: 'center' });
  // motor
  D.roundRect(ctx, bodyX + 414, bodyY + 80, 78, 70, 14); ctx.fillStyle = withAlpha(BD, 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(BD, 0.55); ctx.lineWidth = 1.6; ctx.stroke();
  D.text(ctx, 'MOTOR', bodyX + 453, bodyY + 111, { size: 10.4, family: 'mono', weight: 700, color: BD, align: 'center' });
  D.text(ctx, 'D3', bodyX + 453, bodyY + 130, { size: 10.4, family: 'mono', weight: 700, color: BD, align: 'center' });
  // akan bölge seçim oku
  const pulses = [[bayX + bayW / 2, bayY + bayH], [bodyX + 318, bellyY], [bodyX + 453, bodyY + 150]];
  pulses.forEach(([px, py], i) => {
    const p = mod(t * 0.5 + i * 0.3, 1);
    D.circle(ctx, px, py, 5 + p * 18, { stroke: withAlpha([b, V, BD][i], (1 - p) * 0.5), lw: 1.8 });
  });
  // kategori satırı
  const catY = ly + 312;
  D.text(ctx, 'UÇAK TİPİNE GÖRE BASINÇSIZ BANT', lx + 44, catY + 4, { size: 10, family: 'mono', weight: 700, color: a, ls: 0.6 });
  const bands = [['A', 'Basınçlı'], ['B', '≤25k'], ['C', '≤35k'], ['D', '≤50k'], ['F', '≤55k'], ['E', '≤70k']];
  bands.forEach(([k, s], i) => {
    const x = lx + 44 + i * 82, on = i === 3;
    D.panel(ctx, x, catY + 18, 74, 58, { fill: on ? withAlpha(b, 0.16) : 'rgba(255,255,255,0.03)', stroke: withAlpha(on ? b : 'rgba(255,255,255,0.4)', on ? 0.65 : 0.16), r: 10, lw: on ? 1.8 : 1 });
    D.text(ctx, k, x + 37, catY + 44, { size: 19, family: 'display', weight: 700, color: on ? b : 'rgba(224,238,252,0.78)', align: 'center' });
    D.text(ctx, s, x + 37, catY + 64, { size: 8.6, family: 'mono', color: 'rgba(206,222,244,0.56)', align: 'center' });
  });
  D.paragraph(ctx, 'Seçim uçak tipi, azami irtifa, basınçlandırma, sıcaklık kontrolü, motor yakınlığı ve maruziyete göre yapılır.', lx + 44, catY + 108, lw - 88, { size: 11.4, color: 'rgba(214,230,248,0.72)', lh: 1.45, maxLines: 2 });
  D.paragraph(ctx, 'Seçilen profil uçak/ekipman şartnamesiyle kesinleşir; bu görsel eğitim amaçlı ön değerlendirmedir.', lx + 44, catY + 154, lw - 88, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.5)', lh: 1.4, maxLines: 2 });

  // Sağ: Çevresel kalifikasyon formu
  const rx = 666, rw = 854, ry = 186, rh = 330;
  D.panel(ctx, rx, ry, rw, rh, { fill: 'rgba(8,13,24,0.86)', stroke: withAlpha(b, 0.32), r: 18 });
  D.text(ctx, 'ÇEVRESEL KALİFİKASYON FORMU · ÖRNEK', rx + 22, ry + 28, { size: 10.2, family: 'mono', weight: 700, color: b, ls: 0.6 });
  const cols = [['BÖLÜM', 76], ['KATEGORİ', 132], ['DURUM', 220], ['NOT', 0]];
  let cxp = rx + 24;
  cols.forEach(([h, w]) => { D.text(ctx, h, cxp, ry + 60, { size: 9, family: 'mono', weight: 700, color: 'rgba(206,222,244,0.55)' }); cxp += w || 1; });
  D.line(ctx, rx + 20, ry + 72, rx + rw - 20, ry + 72, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  const form = [
    ['4', 'A1', 'Geçti ✓', 'basınçlı bölme · 15.000 ft eşdeğeri', GD],
    ['5', 'C', 'Geçti ✓', 'kontrollü sıcaklık · 2 °C/dk', GD],
    ['8', 'S', 'Geçti ✓', 'standart titreşim · raf/bölme', GD],
    ['16', 'B (28 VDC)', 'Geçti ✓', 'güç girişi', GD],
    ['22', '3 · Set A', 'Geçti ✓', 'pin enjeksiyonu · WF3 600/24', GD],
    ['24', 'X', 'Test yapılmadı', 'buzlanma maruziyeti yok → gerekçe', a],
  ];
  const act = Math.floor(prog(u, 0.05, 0.86) * form.length + 0.001) % form.length;
  form.forEach((r, i) => {
    const y = ry + 88 + i * 37;
    const on = i === act;
    if (on) { D.roundRect(ctx, rx + 14, y - 14, rw - 28, 30, 8); ctx.fillStyle = withAlpha(r[4], 0.09); ctx.fill(); ctx.strokeStyle = withAlpha(r[4], 0.36); ctx.lineWidth = 1.1; ctx.stroke(); }
    let x = rx + 24;
    D.text(ctx, r[0], x, y + 6, { size: 12.6, family: 'mono', weight: 700, color: r[4] }); x += 76;
    D.text(ctx, r[1], x, y + 6, { size: 12, family: 'mono', weight: 600, color: '#f2f8fd' }); x += 132;
    D.text(ctx, r[2], x, y + 6, { size: 12, family: 'body', weight: 600, color: r[4] }); x += 220;
    D.text(ctx, r[3], x, y + 6, { size: 10.8, family: 'mono', color: 'rgba(210,226,246,0.66)', maxWidth: rx + rw - x - 16 });
  });
  D.text(ctx, 'X = test yapılmadı; düşük seviyede geçildiği anlamına gelmez.', rx + 24, ry + rh - 16, { size: 10.4, family: 'mono', weight: 600, color: withAlpha(a, 0.86) });

  // Sağ alt: test raporu ve CCA bağlantısı
  const by = 536, bh = 162;
  D.panel(ctx, rx, by, rw, bh, { fill: 'rgba(8,13,24,0.86)', stroke: withAlpha(a, 0.28), r: 18 });
  D.text(ctx, 'TEST RAPORUNDA ARANANLAR → ORTAK NEDEN KANITI', rx + 22, by + 28, { size: 10, family: 'mono', weight: 700, color: a, ls: 0.6 });
  const rep = ['Kategori + gerekçe', 'Uygulanan test tipleri', 'Oda ve kalibrasyon', 'Ölçülen sıcaklık/basınç', 'Fonksiyonel performans'];
  rep.forEach((s, i) => {
    const x = rx + 24 + i * 162;
    const on = i <= Math.floor(mod(t * 0.8, 6));
    checkDot(ctx, x + 8, by + 62, 8, on, GD);
    D.text(ctx, s, x + 2, by + 88, { size: 10, family: 'mono', weight: 600, color: 'rgba(220,236,250,0.8)', maxWidth: 150 });
  });
  D.panel(ctx, rx + 24, by + 104, rw - 48, 42, { fill: withAlpha(b, 0.06), stroke: withAlpha(b, 0.22), r: 10 });
  D.text(ctx, 'İki yedek kanal aynı çevresel zarf içinde kalmalı — kalifikasyon bunu destekleyen kanıttır.', rx + 38, by + 130, { size: 11, family: 'mono', weight: 600, color: 'rgba(214,238,252,0.86)' });
  flow(ctx, [[rx + 38, by + 142], [rx + rw - 38, by + 142]], t, { color: b, count: 5, speed: 0.32, size: 2.3, lw: 1.4, base: 0.16 });
  // kalifikasyon benzerliği notu
  D.text(ctx, 'Benzerlik yoluyla kalifikasyon: değişikliğin her etkiye tesir etmediği gösterilmelidir.', rx + 22, by + bh - 2, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.5)' });
}

export function renderCh07(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
