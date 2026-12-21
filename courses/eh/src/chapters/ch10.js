// Bölüm 10 — EH Simülasyonu (4 sahne)
import * as D from '../engine/draw.js';
import { PAL, drawPpi, drawPulseTrain, drawWave, drawBlock, pulseAlong, statCard, eqCard, panelTitle } from './eh-helpers.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand } = D;

function scene1(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Senaryodan Modele: EH Simülasyonu', 'Önce senaryo ve varlıklar, sonra yayılma, anten, karar kuralları ve ölçütler: kullanışlı bir soyutlama.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Üst: modelleme hattı
  const Fx = 70, Fy = 184, Fw = 1460, Fh = 200;
  D.panel(ctx, Fx, Fy, Fw, Fh, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'SİMÜLASYON HATTI · SENARYO → ÖLÇÜTLER', Fx + 22, Fy + 27, { size: 10.6, family: 'mono', weight: 600, color: amber, ls: 0.92 });
  const steps = [
    { t: 'SENARYO', s: 'varlıklar · coğrafya', c: cyan },
    { t: 'YAYILMA', s: 'kayıp · gürültü', c: amber },
    { t: 'ANTEN & DALGA', s: 'desen · bant · kod', c: violet },
    { t: 'KARAR KURALLARI', s: 'algıla · sınıflandır', c: green },
    { t: 'ÖLÇÜTLER', s: 'J/S · P_d · iz', c: red },
  ];
  const bw = 236, gap = 38, by = Fy + 68, bh = 96, startX = Fx + 42;
  steps.forEach((st, i) => {
    const x = startX + i * (bw + gap);
    D.roundRect(ctx, x, by, bw, bh, 13); ctx.fillStyle = withAlpha(st.c, 0.09); ctx.fill(); ctx.strokeStyle = withAlpha(st.c, 0.45); ctx.lineWidth = 1.6; ctx.stroke();
    D.text(ctx, st.t, x + bw / 2, by + 38, { size: 11.4, family: 'mono', weight: 600, color: st.c, align: 'center', maxWidth: bw - 12 });
    D.text(ctx, st.s, x + bw / 2, by + 60, { size: 9.2, family: 'mono', color: 'rgba(214,228,247,0.62)', align: 'center' });
    if (i < steps.length - 1) {
      D.arrow(ctx, x + bw + 4, by + bh / 2, x + bw + gap - 5, by + bh / 2, { color: 'rgba(220,232,247,0.4)', lw: 1.8, head: 6 });
      for (let k = 0; k < 2; k++) { const ph = mod(t * 0.5 + i * 0.17 + k / 2, 1); D.glowDot(ctx, x + bw + 4 + ph * (gap - 8), by + bh / 2, 2.2, st.c, 8, 0.75 * Math.min(1, ph * 8, (1 - ph) * 8)); }
    }
  });
  D.text(ctx, 'Modelin amacı gerçeğin kopyası değil, doğru soruyu sorabilen tutarlı bir soyutlamadır.', Fx + 22, Fy + Fh - 18, { size: 10.2, family: 'mono', color: 'rgba(214,228,247,0.68)' });

  // Sol alt: PPI canlı çalışma
  const Lx = 70, Ly = 414, Lw = 790, Lh = 292;
  D.panel(ctx, Lx, Ly, Lw, Lh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(cyan, 0.24), r: 18, alpha: appear(u, 0.15, 0.1) });
  D.text(ctx, 'SİMÜLASYON ÇIKTISI · RADAR EKRANI (ÖRNEK)', Lx + 22, Ly + 27, { size: 10.2, family: 'mono', weight: 600, color: cyan, ls: 0.85 });
  const blips = [
    { r: 0.42 + 0.04 * Math.sin(t * 0.4), azDeg: 35 + t * 1.6, color: green, size: 4.4, ring: 8, label: 'hedef' },
    { r: 0.64, azDeg: 80 + 6 * Math.sin(t * 0.3), color: amber, size: 3.6, label: 'sahte?' },
    { r: 0.76, azDeg: 58 + t * 0.9, color: green, size: 3, trail: 0, lit: 0.5 },
  ];
  drawPpi(ctx, Lx + 170, Ly + 156, 108, t, { accent: red, accent2: amber, sweepSpeed: 0.9, rings: 4, labels: false, blips, noise: 0.2 });
  // sağ: parametre ticker & koşu sayacı
  const px = Lx + 342;
  D.text(ctx, 'CANLI PARAMETRELER', px, Ly + 64, { size: 9.2, family: 'mono', weight: 600, color: amber, ls: 0.7 });
  const params = [
    ['Koşu', `#${String(Math.floor(mod(t * 1.2, 999)) + 1).padStart(3, '0')} / 1000`],
    ['J/S', `+${(18 + 6 * Math.sin(t * 0.8)).toFixed(1)} dB`],
    ['Tespit olasılığı', `%${(62 + 12 * Math.sin(t * 0.6 + 1)).toFixed(0)}`],
    ['İz kalitesi', `${(0.74 + 0.12 * Math.sin(t * 0.9)).toFixed(2)}`],
    ['Adım dt', '20 ms'],
  ];
  params.forEach(([k, v], i) => {
    const yy = Ly + 92 + i * 34;
    D.text(ctx, k, px, yy, { size: 9.6, family: 'mono', color: 'rgba(214,228,247,0.6)' });
    D.text(ctx, v, Lx + Lw - 24, yy, { size: 11.2, family: 'mono', weight: 600, color: i === 3 ? green : '#f2f7fe', align: 'right' });
    D.line(ctx, px, yy + 10, Lx + Lw - 24, yy + 10, { color: 'rgba(255,255,255,0.055)', lw: 1 });
  });
  D.text(ctx, 'Her varlık, yayılma ve karar kuralları ayrı katmanlarda modellenir; hatalar izlenebilir.', Lx + 22, Ly + Lh - 16, { size: 9.6, family: 'mono', color: 'rgba(214,228,247,0.62)', maxWidth: Lw - 44 });

  // Sağ alt: katman sorumlulukları
  const Rx = 886, Ry = 414, Rw = 644, Rh = 292;
  D.panel(ctx, Rx, Ry, Rw, Rh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(violet, 0.26), r: 18, alpha: appear(u, 0.2, 0.1) });
  D.text(ctx, 'MODEL KATMANLARI VE SORULAR', Rx + 20, Ry + 27, { size: 10.2, family: 'mono', weight: 600, color: violet, ls: 0.85 });
  const layers = [
    ['Fizik katmanı', 'Yayılma kaybı, gürültü, gölgeleme doğru mu?', cyan],
    ['Sinyal katmanı', 'Dalga biçimi, bant, darbe ve anten deseni tutarlı mı?', amber],
    ['Karar katmanı', 'Algılama eşiği, sınıflandırma ve öncelik kuralları açık mı?', green],
    ['Analiz katmanı', 'Belirsizlik, duyarlılık ve sınır durumları raporlanıyor mu?', red],
  ];
  layers.forEach(([k, v, c], i) => {
    const yy = Ry + 62 + i * 48;
    D.roundRect(ctx, Rx + 20, yy - 20, Rw - 40, 38, 9); ctx.fillStyle = withAlpha(c, 0.06); ctx.fill();
    D.text(ctx, k, Rx + 34, yy, { size: 10.2, family: 'mono', weight: 600, color: c });
    D.text(ctx, v, Rx + 172, yy, { size: 9.4, family: 'mono', color: 'rgba(214,228,247,0.68)', maxWidth: Rw - 204 });
  });
  // alt kart
  const cards = [
    { l: 'GİRDİ', v: 'senaryo parametreleri', s: 'Kim, nerede, hangi bant, ne kadar güç?', c: cyan },
    { l: 'MODEL', v: 'katmanlı soyutlama', s: 'Ayrıntı düzeyi hesaplama maliyetiyle dengelenir', c: amber },
    { l: 'ÇIKTI', v: 'ölçüt + belirsizlik', s: 'Tek sayı değil dağılım ve varsayım seti', c: green },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.3 + i * 0.09, 0.1);
    statCard(ctx, 70 + i * 496, 720, 476, 62, { label: cd.l, value: cd.v, sub: cd.s, color: cd.c, alpha: a2, valueSize: 17 });
  });
  void drawPulseTrain; void drawWave; void drawBlock; void pulseAlong; void eqCard; void panelTitle;
}

function scene2(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Monte Carlo ve Belirsizlik', 'Aynı senaryoyu binlerce farklı rastgele çekilişle koştur: ortalama, standart sapma ve güven aralığı görünür olur.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol: histogram canlı doluyor
  const Lx = 70, Ly = 184, Lw = 900, Lh = 366;
  D.panel(ctx, Lx, Ly, Lw, Lh, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'MONTE CARLO · TESPİT MENZİLİ DAĞILIMI (ÖRNEK)', Lx + 22, Ly + 27, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 0.9 });
  const gx = Lx + 58, gy = Ly + 62, gw = Lw - 96, gh = 218, base = gy + gh;
  D.line(ctx, gx, base, gx + gw, base, { color: 'rgba(255,255,255,0.16)', lw: 1.3 });
  D.line(ctx, gx, gy, gx, base, { color: 'rgba(255,255,255,0.16)', lw: 1.3 });
  const xMin = 20, xMax = 60; // km
  const bins = 28;
  const hist = new Array(bins).fill(0);
  // canlı örneklem: zamanla dolan histogram (tekrarlanabilir)
  const trialN = Math.floor(200 + 800 * clamp(mod(t * 0.18, 1.0), 0, 1));
  for (let i = 0; i < trialN; i++) {
    const g1 = rand(i * 1.37 + 1.1), g2 = rand(i * 2.91 + 2.3), g3 = rand(i * 4.13 + 3.7);
    const val = clamp(40 + (g1 + g2 + g3 - 1.5) * 8.2, xMin + 0.5, xMax - 0.5);
    const bi = Math.min(bins - 1, Math.floor(((val - xMin) / (xMax - xMin)) * bins));
    hist[bi]++;
  }
  const maxH = Math.max(...hist, 1);
  for (let i = 0; i < bins; i++) {
    const bw = gw / bins;
    const hh = (hist[i] / maxH) * gh * 0.88;
    const x = gx + i * bw;
    const c = i > bins * 0.65 ? amber : cyan;
    const gg = ctx.createLinearGradient(0, base - hh, 0, base);
    gg.addColorStop(0, withAlpha(c, 0.86)); gg.addColorStop(1, withAlpha(c, 0.14));
    ctx.fillStyle = gg;
    ctx.fillRect(x + 1, base - hh, bw - 2, hh);
  }
  for (let k = 0; k <= 4; k++) {
    const val = xMin + (k / 4) * (xMax - xMin), xx = gx + (k / 4) * gw;
    D.line(ctx, xx, gy, xx, base, { color: 'rgba(255,255,255,0.045)', lw: 1 });
    D.text(ctx, `${val}`, xx, base + 16, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'center' });
  }
  D.text(ctx, 'tespit menzili (km) →', gx + gw, base + 32, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'right' });
  D.text(ctx, 'örnek sayısı', gx, gy - 10, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)' });
  // ortalama & %10 çizgisi
  const meanKm = 40, p10 = 32.6;
  const mx = gx + ((meanKm - xMin) / (xMax - xMin)) * gw;
  const px10 = gx + ((p10 - xMin) / (xMax - xMin)) * gw;
  D.line(ctx, mx, gy - 4, mx, base, { color: withAlpha(green, 0.7), lw: 1.6, dash: [5, 4] });
  D.text(ctx, 'ortalama ≈ 40 km', mx + 8, gy + 14, { size: 9, family: 'mono', weight: 600, color: green });
  D.line(ctx, px10, gy - 4, px10, base, { color: withAlpha(red, 0.65), lw: 1.4, dash: [3, 4] });
  D.text(ctx, '%10 dilim ≈ 33 km', px10 - 6, base - 34, { size: 8.8, family: 'mono', weight: 600, color: red, align: 'right' });
  D.text(ctx, `koşu sayısı: ${trialN} · her koşu farklı rastgele tohum`, Lx + 22, Ly + Lh - 16, { size: 10, family: 'mono', color: 'rgba(214,228,247,0.66)' });

  // Sağ: yakınsama & güven aralığı
  const Rx = 996, Ry = 184, Rw = 534, Rh = 366;
  D.panel(ctx, Rx, Ry, Rw, Rh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(amber, 0.26), r: 18, alpha: al });
  D.text(ctx, 'YAKINSAMA · ORTALAMA ± GAÜVEN ARALIĞI', Rx + 20, Ry + 27, { size: 10, family: 'mono', weight: 600, color: amber, ls: 0.82 });
  const cx0 = Rx + 46, cy0 = Ry + 58, cw = Rw - 76, ch = 174;
  D.line(ctx, cx0, cy0 + ch, cx0 + cw, cy0 + ch, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  D.line(ctx, cx0, cy0, cx0, cy0 + ch, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  D.text(ctx, 'koşu sayısı →', cx0 + cw, cy0 + ch + 17, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'right' });
  D.text(ctx, 'ortalama menzil', cx0, cy0 - 8, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)' });
  const Y = (km) => cy0 + ch - ((km - 28) / (52 - 28)) * ch;
  // running mean converging with 1/sqrt(n) band
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 80; i++) {
    const uu = i / 80, n = 5 + uu * 900;
    const m = 40 + 2.2 * Math.sin(uu * 9 + 1) / Math.sqrt(n / 10);
    const xx = cx0 + uu * cw, yy = Y(m);
    if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  ctx.strokeStyle = green; ctx.lineWidth = 2.4; ctx.stroke(); ctx.restore();
  // confidence band
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 80; i++) { const uu = i / 80, n = 5 + uu * 900; const hw = 8 / Math.sqrt(n / 10); const xx = cx0 + uu * cw; const yy = Y(40 + hw); if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  for (let i = 80; i >= 0; i--) { const uu = i / 80, n = 5 + uu * 900; const hw = 8 / Math.sqrt(n / 10); const xx = cx0 + uu * cw; const yy = Y(40 - hw); ctx.lineTo(xx, yy); }
  ctx.closePath(); ctx.fillStyle = withAlpha(amber, 0.16); ctx.fill(); ctx.restore();
  D.line(ctx, cx0, Y(40), cx0 + cw, Y(40), { color: withAlpha(amber, 0.5), lw: 1.2, dash: [4, 4] });
  D.text(ctx, '± %95 güven bandı', cx0 + 8, Y(49), { size: 8.8, family: 'mono', color: amber });
  D.text(ctx, 'n = 1000', Rx + Rw - 24, Ry + Rh - 18, { size: 10, family: 'mono', weight: 600, color: cyan, align: 'right' });

  // Alt kartlar
  const cards = [
    { l: 'NEDEN TEK KOŞU YETMEZ?', v: 'rastgelelik', s: 'Gürültü, manevra, gecikme sonucu oynatır', c: cyan },
    { l: 'YÜZDELİK DİLİM', v: '%10 / %50 / %90', s: 'Ortalamanın yanında dağılımın kuyruğunu gör', c: amber },
    { l: 'GÜVEN ARALIĞI', v: '≈ 1/√n', s: 'Dört kat deneme, yarı genişlik; maliyet artar', c: green },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.24 + i * 0.09, 0.1);
    statCard(ctx, 70 + i * 496, 572, 476, 152, { label: cd.l, value: cd.v, sub: cd.s, color: cd.c, alpha: a2, valueSize: 21 });
  });
  void violet; void drawPpi;
}

function scene3(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Kampanya Düzeyi Analiz', 'Tek angajmanlardan görev ve kampanyaya: sortiler, spektrum paylaşımı, kayıp ve yeniden konuşlanma birlikte modellenir.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol: kampanya zaman çizelgesi (Gantt)
  const Lx = 70, Ly = 184, Lw = 920, Lh = 330;
  D.panel(ctx, Lx, Ly, Lw, Lh, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'KAMPANYA ZAMAN ÇİZELGESİ · SENTETİK ÖĞRETİM VERİSİ', Lx + 22, Ly + 27, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 0.9 });
  const gx = Lx + 170, gy = Ly + 64, gw = Lw - 204, gh = 210;
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  for (let i = 0; i <= 8; i++) {
    const xx = gx + (i / 8) * gw;
    D.line(ctx, xx, gy, xx, gy + gh, { color: 'rgba(255,255,255,0.045)', lw: 1 });
    D.text(ctx, `G${i}`, xx, gy + gh + 16, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'center' });
  }
  const rows = [
    { l: 'Paket A · taarruz', bars: [[0.05, 0.22, cyan], [0.38, 0.18, cyan], [0.7, 0.18, cyan]] },
    { l: 'Destek EH uçağı', bars: [[0.08, 0.42, amber], [0.56, 0.36, amber]] },
    { l: 'Spektrum yönetimi', bars: [[0, 0.92, violet]] },
    { l: 'Lojistik / ikmal', bars: [[0.16, 0.2, green], [0.52, 0.24, green], [0.82, 0.14, green]] },
    { l: 'Tehdit yeniden konuşlanma', bars: [[0.3, 0.16, red], [0.64, 0.18, red]] },
  ];
  rows.forEach((rw, i) => {
    const yy = gy + 14 + i * 38;
    D.text(ctx, rw.l, Lx + 20, yy + 14, { size: 9.2, family: 'mono', color: 'rgba(214,228,247,0.72)', maxWidth: 144 });
    D.roundRect(ctx, gx, yy, gw, 22, 6); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill();
    rw.bars.forEach(([x0, w, c], bi) => {
      const pulse = 0.78 + 0.18 * Math.sin(t * 1.4 + i + bi);
      D.roundRect(ctx, gx + x0 * gw, yy + 3, w * gw, 16, 5); ctx.fillStyle = withAlpha(c, 0.62 * pulse); ctx.fill();
    });
  });
  // zaman imleci
  const nowX = gx + mod(t * 0.07, 1) * gw;
  D.line(ctx, nowX, gy - 4, nowX, gy + gh, { color: withAlpha('#ffffff', 0.35), lw: 1.3 });
  D.glowDot(ctx, nowX, gy + 4, 2.8, '#ffffff', 8, 0.8);
  D.text(ctx, 'Sentetik öğretim senaryosu; gerçek planlama verisi değildir.', Lx + 22, Ly + Lh - 16, { size: 9.8, family: 'mono', color: 'rgba(214,228,247,0.62)' });

  // Sağ üst: kümülatif etki eğrisi
  const Rx = 1016, Ry = 184, Rw = 514, Rh = 330;
  D.panel(ctx, Rx, Ry, Rw, Rh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(green, 0.26), r: 18, alpha: al });
  D.text(ctx, 'GÖREV ETKİNLİĞİ ve KAYIP (SENTETİK)', Rx + 20, Ry + 27, { size: 10, family: 'mono', weight: 600, color: green, ls: 0.85 });
  const cx0 = Rx + 48, cy0 = Ry + 62, cw = Rw - 78, ch = 178;
  D.line(ctx, cx0, cy0 + ch, cx0 + cw, cy0 + ch, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  D.line(ctx, cx0, cy0, cx0, cy0 + ch, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  D.text(ctx, 'gün →', cx0 + cw, cy0 + ch + 17, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'right' });
  const Y = (v) => cy0 + ch - v * ch * 0.88;
  // iki senaryo: spektrum paylaşımlı (yeşil) vs plansız (amber)
  const curves = [
    { col: green, fn: (uu) => 1 - Math.exp(-uu * 2.4), l: 'koordineli spektrum' },
    { col: amber, fn: (uu) => 1 - Math.exp(-uu * 1.35), l: 'koordinesiz' },
  ];
  curves.forEach((cv, i) => {
    ctx.save(); ctx.beginPath();
    for (let k = 0; k <= 70; k++) { const uu = k / 70; const xx = cx0 + uu * cw, yy = Y(cv.fn(uu) * (0.94 + 0.04 * Math.sin(t * 0.7 + i))); if (k === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
    ctx.strokeStyle = cv.col; ctx.lineWidth = 2.4; ctx.stroke(); ctx.restore();
    const lit = mod(t * 0.2 + i * 0.5, 1);
    D.glowDot(ctx, cx0 + lit * cw, Y(cv.fn(lit)), 3.4, cv.col, 10, 0.85);
  });
  D.text(ctx, '● koordineli spektrum', cx0 + 6, cy0 + 14, { size: 8.8, family: 'mono', weight: 600, color: green });
  D.text(ctx, '● koordinesiz', cx0 + 6, cy0 + 30, { size: 8.8, family: 'mono', weight: 600, color: amber });
  D.text(ctx, 'Spektrum paylaşımı ve yedeklilik, kampanya dayanıklılığını belirler.', Rx + 20, Ry + Rh - 16, { size: 9.4, family: 'mono', color: 'rgba(214,228,247,0.64)', maxWidth: Rw - 40 });

  // Alt: MOE kartları
  const cards = [
    { l: 'GÖREV BAŞARISI', v: 'hedefe ulaşma', s: 'Sorti ve zaman çizelgesi üzerinden ölçülür', c: cyan },
    { l: 'HAYATTA KALMA', v: 'kayıp oranı', s: 'Tehdit yoğunluğu ve ECCM etkisiyle değişir', c: green },
    { l: 'SPEKTRUM ERİŞİMİ', v: 'kullanılabilirlik', s: 'Frekans planı, girişim ve koordinasyon', c: violet },
    { l: 'MALİYET / YAN ETKİ', v: 'birlikte değerlendir', s: 'Tek göstergeye indirgenmemelidir', c: amber },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.24 + i * 0.09, 0.1);
    const x = 70 + (i % 2) * 742, y = 538 + Math.floor(i / 2) * 136;
    statCard(ctx, x, y, 718, 122, { label: cd.l, value: cd.v, sub: cd.s, color: cd.c, alpha: a2, valueSize: 21 });
  });
  void red;
}

function scene4(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Doğrulama, Geçerlik ve Sınırlar', 'Modelin matematiği doğru mu, gerçek soruyu temsil ediyor mu, hangi parametre sonucu en çok oynatıyor?');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol: Tornado duyarlılık grafiği
  const Lx = 70, Ly = 184, Lw = 860, Lh = 420;
  D.panel(ctx, Lx, Ly, Lw, Lh, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'DUYARLILIK ANALİZİ · TORNADO GRAFİĞİ (ÖRNEK)', Lx + 22, Ly + 27, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 0.9 });
  const cx = Lx + 330, gy = Ly + 66, maxW = 240;
  D.line(ctx, cx, gy - 6, cx, gy + 280, { color: 'rgba(255,255,255,0.18)', lw: 1.4 });
  D.text(ctx, 'düşük', cx - maxW, gy - 14, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'center' });
  D.text(ctx, 'yüksek', cx + maxW, gy - 14, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'center' });
  D.text(ctx, 'J/S çıktısı üzerindeki etki', cx, gy + 306, { size: 9.2, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'center' });
  const params = [
    { l: 'Karıştırıcı gücü P_j', lo: 0.72, hi: 0.9, c: red },
    { l: 'Hedef RCS σ', lo: 0.58, hi: 0.78, c: amber },
    { l: 'Menzil R_t', lo: 0.5, hi: 0.66, c: cyan },
    { l: 'Karıştırıcı kazancı G_j', lo: 0.3, hi: 0.46, c: violet },
    { l: 'Bant oranı B_r/B_j', lo: 0.28, hi: 0.4, c: green },
    { l: 'Anten kaybı L', lo: 0.1, hi: 0.16, c: '#ff9db0' },
  ];
  params.forEach((p, i) => {
    const yy = gy + 14 + i * 46;
    const swing = (p.hi - p.lo) * (0.86 + 0.14 * Math.sin(t * 1.7 + i * 0.9));
    D.text(ctx, p.l, Lx + 20, yy + 14, { size: 10, family: 'mono', weight: 500, color: '#eaf3ff', maxWidth: 280 });
    D.roundRect(ctx, cx - p.lo * maxW * swing / (p.hi - p.lo + 0.001), yy, 2 * maxW * swing * 0.5 + 30, 22, 6);
    ctx.fillStyle = withAlpha(p.c, 0.15); ctx.fill();
    // merkezden sola/sağa çubuklar
    const span = maxW * swing * 0.82;
    D.roundRect(ctx, cx - span * 0.55, yy + 3, span * 0.55, 16, 4); ctx.fillStyle = withAlpha(p.c, 0.72); ctx.fill();
    D.roundRect(ctx, cx + 1, yy + 3, span * 0.55, 16, 4); ctx.fillStyle = withAlpha(p.c, 0.42); ctx.fill();
    D.text(ctx, `−${(p.lo * 10).toFixed(1)}`, cx - span * 0.55 - 8, yy + 16, { size: 8.6, family: 'mono', color: p.c, align: 'right' });
    D.text(ctx, `+${(p.hi * 10).toFixed(1)}`, cx + span * 0.55 + 8, yy + 16, { size: 8.6, family: 'mono', color: p.c });
  });
  D.text(ctx, 'Çubuk uzunluğu: parametre belirsizliğinin çıktıyı ne kadar oynattığı. En uzun çubuk en kritik parametredir.', Lx + 22, Ly + Lh - 16, { size: 10, family: 'mono', color: 'rgba(214,228,247,0.68)' });

  // Sağ: doğrulama / geçerlik
  const Rx = 956, Ry = 184, Rw = 574, Rh = 420;
  D.panel(ctx, Rx, Ry, Rw, Rh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(green, 0.26), r: 18, alpha: al });
  D.text(ctx, 'V & V · İKİ AYRI SORU', Rx + 20, Ry + 27, { size: 10.4, family: 'mono', weight: 600, color: green, ls: 0.9 });
  const blocks = [
    { t: 'DOĞRULAMA (VERIFICATION)', s: 'Modeli doğru mu kurduk?', d: 'Birim testleri, korunum kontrolleri, birim dönüşümleri, sınır durumları.', c: cyan },
    { t: 'GEÇERLİK (VALIDATION)', s: 'Doğru modeli mi kurduk?', d: 'Gerçek soruyu makul doğrulukla temsil ediyor mu? Açık veriyle karşılaştırma.', c: green },
  ];
  blocks.forEach((b, i) => {
    const a2 = appear(u, 0.1 + i * 0.1, 0.1);
    const yy = Ry + 58 + i * 128;
    D.roundRect(ctx, Rx + 20, yy, Rw - 40, 112, 13); ctx.fillStyle = withAlpha(b.c, 0.08); ctx.fill(); ctx.strokeStyle = withAlpha(b.c, 0.4); ctx.lineWidth = 1.5; ctx.stroke();
    D.text(ctx, b.t, Rx + 36, yy + 26, { size: 10.2, family: 'mono', weight: 600, color: b.c, ls: 0.4, alpha: a2 });
    D.text(ctx, b.s, Rx + 36, yy + 52, { size: 13, family: 'display', weight: 600, color: '#f2f7fe', alpha: a2 });
    D.text(ctx, b.d, Rx + 36, yy + 76, { size: 9.6, family: 'mono', color: 'rgba(214,228,247,0.68)', maxWidth: Rw - 72, alpha: a2 });
    // onay işareti (canlı)
    const check = mod(t * 0.5 + i * 0.5, 1) > 0.15;
    D.circle(ctx, Rx + Rw - 48, yy + 28, 10, { stroke: withAlpha(check ? green : amber, 0.7), lw: 1.8 });
    if (check) D.line(ctx, Rx + Rw - 53, yy + 28, Rx + Rw - 49, yy + 32, { color: green, lw: 2 }), D.line(ctx, Rx + Rw - 49, yy + 32, Rx + Rw - 42, yy + 23, { color: green, lw: 2 });
  });
  // kontrol listesi
  const checks = ['Formül → kod eşleşmesi', 'Birim ve ölçek kontrolü', 'Sıfır / sonsuz / sınır girdileri', 'Monte Carlo tohum tekrarlanabilirliği', 'Geçersizlik aralığının yazılması'];
  checks.forEach((ck, i) => {
    const yy = Ry + 322 + i * 18;
    D.text(ctx, '✓', Rx + 26, yy, { size: 10, family: 'mono', weight: 600, color: green });
    D.text(ctx, ck, Rx + 46, yy, { size: 9.4, family: 'mono', color: 'rgba(214,228,247,0.68)' });
  });

  // Alt kartlar
  const cards = [
    { l: 'DOĞRULAMA', v: 'matematik doğru mu?', s: 'Kod ve formülün uygulaması test edilir', c: cyan },
    { l: 'GEÇERLİK', v: 'model gerçeği temsil ediyor mu?', s: 'Açık kaynak gözlemlerle karşılaştırılır', c: green },
    { l: 'SINIRLAR', v: 'geçersiz olduğu yer yazılır', s: 'Belirsizlik ve varsayımlar açıkça raporlanır', c: amber },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.3 + i * 0.09, 0.1);
    statCard(ctx, 70 + i * 496, 636, 476, 124, { label: cd.l, value: cd.v, sub: cd.s, color: cd.c, alpha: a2, valueSize: 18 });
  });
  void red; void drawPpi; void eqCard; void panelTitle;
}

export function renderCh10(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
