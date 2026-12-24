// Bölüm 11 — Sistem Hata Bütçesi ve Kara Kutu Arayüz İsterleri (TİD) (4 sahne)
import * as D from '../engine/draw.js';
import { C, TAU, clamp, lerp, ep, withAlpha, mod, hBar, metricCard } from './helpers.js';

// SAHNE 1 — Üstten Alta RSS Bütçe Ağacı
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Üstten Alta RSS Hata Bütçesi Ağacı', 'Tepe 3σ hedefi önce 1σ’ya, sonra toplam varyansa (σ²) çevrilir ve alt sistemlere paylaştırılır.');

  // Tepe düğüm
  const topX = 520, topY = 184, topW = 560, topH = 116;
  D.panel(ctx, topX, topY, topW, topH, { fill: D.mix('#081224', a, 0.16), stroke: a, lw: 2.6, r: 20, shadow: true });
  D.text(ctx, 'TEPE SİSTEM HEDEFİ (TOP-DOWN)', 800, topY + 30, { size: 11.5, family: 'mono', weight: 700, color: a, align: 'center' });
  D.text(ctx, '3σ ≤ 300 m  ⇒  1σ = 100 m', 800, topY + 68, { size: 28, family: 'display', weight: 700, color: C.white, align: 'center' });
  D.text(ctx, 'TOPLAM VARYANS BÜTÇESİ:  σ² = 10 000 m² (%100)', 800, topY + 98, { size: 13, family: 'mono', weight: 600, color: b, align: 'center' });

  // 4 Alt sistem dalı
  const leaves = [
    { name: 'DIŞ RADAR İZİ', pct: 50, varM2: 5000, sig: 70.7, col: b },
    { name: 'INS SÜRÜKLENMESİ', pct: 25, varM2: 2500, sig: 50.0, col: C.violet },
    { name: 'VERİ YAŞI & MANEVRA', pct: 15, varM2: 1500, sig: 38.7, col: a },
    { name: 'MÜHENDİSLİK MARJI', pct: 10, varM2: 1000, sig: 31.6, col: C.mint },
  ];
  const pulse = reduced ? 0.5 : mod(t * 0.5, 1);
  leaves.forEach((lf, i) => {
    const lx = 86 + i * 366, ly = 414, lw = 336, lh = 224;
    const cx = lx + lw / 2;
    const al = ep(u, 0.08 + i * 0.12, 0.28 + i * 0.12);
    // Dal oku + akan paket
    D.curveArrow(ctx, [[800, topY + topH], [lerp(800, cx, 0.5), 356], [cx, ly - 4]], { color: withAlpha(lf.col, 0.7), lw: 2.6, head: 10, progress: al });
    D.glowDot(ctx, lerp(800, cx, pulse), lerp(topY + topH, ly - 6, pulse), 4.5, lf.col, 12, al);

    D.panel(ctx, lx, ly, lw, lh, { fill: C.card, stroke: withAlpha(lf.col, 0.45), r: 18, alpha: 0.3 + 0.7 * al });
    D.tag(ctx, cx, ly + 30, lf.name, { color: '#07101a', bg: lf.col, size: 11, weight: 700, align: 'center' });
    D.text(ctx, `%${lf.pct}`, cx, ly + 88, { size: 38, family: 'display', weight: 700, color: lf.col, align: 'center' });
    D.text(ctx, `Varyans: ${lf.varM2.toLocaleString('tr-TR')} m²`, cx, ly + 122, { size: 13, family: 'mono', color: C.soft, align: 'center' });
    D.line(ctx, lx + 26, ly + 144, lx + lw - 26, ly + 144, { color: 'rgba(255,255,255,0.1)', lw: 1 });
    D.text(ctx, `1σ ≤ ${lf.sig.toFixed(1)} m`, cx, ly + 186, { size: 24, family: 'mono', weight: 700, color: C.white, align: 'center' });
  });

  // Alt kontrol çubuğu
  D.panel(ctx, 86, 668, 1434, 74, { fill: 'rgba(5,10,20,0.88)', stroke: withAlpha(C.mint, 0.38), r: 16 });
  D.text(ctx, 'KONTROL:  √(70,71² + 50,0² + 38,73² + 31,62²) = √10 000 = 100,0 m (1σ)   ⇒   3σ = 300,0 m ✓', 803, 711, { size: 15.5, family: 'mono', weight: 700, color: C.mint, align: 'center' });
}

// SAHNE 2 — Duyarlılık Analizi ve Pareto Kaldıracı
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Duyarlılık Analizi ve Pareto Kaldıracı', 'Bir kalemi %10 iyileştirmenin toplam 3σ’ya katkısı doğrudan onun varyans payına (w_i) eşittir!');

  // Sol: Pareto çubuk grafiği (prototip bütçe aşımı: 110.8 m > 100 m)
  D.panel(ctx, 80, 182, 860, 560, { fill: C.card, stroke: withAlpha(a, 0.3), r: 22 });
  D.text(ctx, 'PROTOTİP AŞIMI: σ_top = 110,8 m (HEDEF 100 m) — VARYANS PAYI VE DUYARLILIK', 114, 222, { size: 12, family: 'mono', weight: 600, color: a });

  const items = [
    { name: '1. Dış Radar İzi (σ = 88 m)', w: 63.1, col: C.rose, gain: '−%6,3 / %10 iyileşme' },
    { name: '2. INS Sürüklenmesi (σ = 52 m)', w: 22.0, col: a, gain: '−%2,2 / %10 iyileşme' },
    { name: '3. Veri Yaşı / Manevra (σ = 40 m)', w: 13.0, col: b, gain: '−%1,3 / %10 iyileşme' },
    { name: '4. Kalibrasyon Artığı (σ = 15 m)', w: 1.8, col: C.dim, gain: '−%0,18 (BOŞA MASRAF!)' },
  ];
  const sweep = reduced ? 0 : Math.sin(t * 2.2) * 0.5 + 0.5;
  items.forEach((it, i) => {
    const ry = 276 + i * 108;
    hBar(ctx, 114, ry + 18, 790, 26, it.w / 100, it.col, it.name, `%${it.w.toFixed(1)} varyans · ${it.gain}`, 1);
  });
  D.tag(ctx, 510, 702, 'PARETO: İLK 2 KALEM TOPLAM VARYANSIN %85,1’İNİ BELİRLER!', { color: '#07101a', bg: a, size: 12, weight: 700, align: 'center', alpha: 0.8 + 0.2 * sweep });

  // Sağ: Esneklik formülü + Kurtarma sonucu
  metricCard(ctx, 970, 182, 550, 170, 'DUYARLILIK ESNEKLİĞİ', '∂(ln σ_top) / ∂(ln σ_i) = w_i', 'Baskın kalem 35× daha yüksek kaldıraç verir', a, 1);
  metricCard(ctx, 970, 376, 550, 170, 'YANLIŞ HAMLE: KALİBRASYON ÷ 2', '110,8 m → 110,0 m', 'Bütçe hâlâ 10 m aşımda!', C.rose, 1);
  metricCard(ctx, 970, 570, 550, 172, 'DOĞRU HAMLE: RADAR −%20 + τ KISALT', '110,8 m → 93,7 m ✓', '100 m hedefinin altına inip %12 marj bile kaldı!', C.mint, 1);
}

// SAHNE 3 — Kara Kutu Arayüz İsterleri (TİD)
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Kara Kutu Arayüz İsterleri (TİD)', 'Alıcının iç tasarımını ifşa etmeden, yalnızca arayüz sınırında ölçülebilir 1σ, veri yaşı ve hız isterleri yazılır.');

  // Sol kutu: Sensör Alt Sistemi
  D.panel(ctx, 80, 200, 340, 360, { fill: C.card, stroke: withAlpha(b, 0.45), r: 22 });
  D.tag(ctx, 250, 240, 'SAĞLAYICI ALT SİSTEM', { color: '#07101a', bg: b, size: 11, weight: 700, align: 'center' });
  D.text(ctx, 'Gözetleme / İz', 250, 310, { size: 24, family: 'display', weight: 700, color: C.white, align: 'center' });
  D.text(ctx, 'Sensörü', 250, 342, { size: 24, family: 'display', weight: 700, color: C.white, align: 'center' });
  D.paragraph(ctx, 'İç anten/filtre mimarisi kendi ekibinin sorumluluğundadır.', 112, 396, 276, { size: 14, color: C.soft, align: 'center' });

  // Orta: TİD / Arayüz Sınırı (parlayan sözleşme duvarı)
  D.panel(ctx, 476, 182, 648, 412, { fill: D.mix('#070f1d', a, 0.1), stroke: a, lw: 2.6, r: 22, shadow: true });
  D.tag(ctx, 800, 220, 'ARAYÜZ SINIRI — KARA KUTU TİD SÖZLEŞMESİ', { color: '#07101a', bg: a, size: 11.5, weight: 700, align: 'center' });

  const specs = [
    ['Konum Doğruluğu (1σ RMS)', '≤ 40 m (2B yatay, kararlı hâl)', C.mint],
    ['Hız Doğruluğu (1σ)', '≤ 2,5 m/s (düz uçuşta)', b],
    ['Tarama & Menzil Zarfı', '±45° FOR · 10–60 km menzil', a],
    ['Veri Yaşı (Latency τ)', '≤ 0,4 s (UTC zaman damgalı)', C.violet],
    ['Güncelleme Hızı (f_up)', '≥ 2,0 Hz kesintisiz akış', C.mint],
  ];
  specs.forEach(([k, v, col], i) => {
    const sy = 258 + i * 62;
    D.panel(ctx, 506, sy, 588, 50, { fill: 'rgba(5,10,20,0.85)', stroke: withAlpha(col, 0.35), r: 10 });
    D.text(ctx, k, 526, sy + 30, { size: 13.5, family: 'body', weight: 600, color: C.white });
    D.text(ctx, v, 1076, sy + 30, { size: 13, family: 'mono', weight: 700, color: col, align: 'right' });
  });

  // Veri akışı okları
  const p = reduced ? 0.5 : mod(t * 0.7, 1);
  D.arrow(ctx, 424, 380, 472, 380, { color: b, lw: 3, head: 10 });
  D.arrow(ctx, 1128, 380, 1176, 380, { color: C.mint, lw: 3, head: 10 });
  D.glowDot(ctx, lerp(424, 472, p), 380, 4.5, b, 12, 1);
  D.glowDot(ctx, lerp(1128, 1176, p), 380, 4.5, C.mint, 12, 1);

  // Sağ kutu: Kara Kutu Alıcı Platform
  D.panel(ctx, 1180, 200, 340, 360, { fill: '#05080f', stroke: 'rgba(255,255,255,0.28)', lw: 2.2, r: 22 });
  D.tag(ctx, 1350, 240, 'KARA KUTU ALICI', { color: C.white, bg: 'rgba(255,255,255,0.12)', size: 11, weight: 700, align: 'center' });
  D.text(ctx, 'İç Tasarım Gizli', 1350, 316, { size: 22, family: 'display', weight: 700, color: C.dim, align: 'center' });
  D.text(ctx, '(FOV · Filtre · Güdüm)', 1350, 348, { size: 13, family: 'mono', color: C.dim, align: 'center' });
  D.paragraph(ctx, 'İç parametrelerini paylaşmadan, yalnızca arayüzdeki girdi kalitesiyle kilit başarısını garanti eder.', 1212, 396, 276, { size: 14, color: C.soft, align: 'center' });

  // Alt özet
  D.panel(ctx, 80, 622, 1440, 118, { fill: C.card, stroke: withAlpha(C.mint, 0.35), r: 18 });
  D.text(ctx, 'KARA KUTU İLKESİ:', 114, 668, { size: 13, family: 'mono', weight: 700, color: C.mint });
  D.paragraph(ctx, 'Sağlayıcıya “alıcının FOV’u şu kadar derece” demek yerine, arayüzde “kararlı hâlde 1σ ≤ 40 m, τ ≤ 0,4 s” şartı verilir. Böylece iki ekip bağımsız ve güvenli geliştirme yapar.', 114, 702, 1370, { size: 15.5, color: C.white });
}

// SAHNE 4 — Şartnamede Düşülen Dört Ölümcül Tuzak
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Şartnamede Düşülen 4 Ölümcül Tuzak', 'Belirsiz yazılan bir madde sahada kabul krizine dönüşür; her isterin 4 kontrol kapısından geçmesi gerekir.');

  const traps = [
    { no: '01', bad: '“Hata asla 50 m’yi geçmeyecek”', good: '“1σ ≤ 50 m (veya %99,73 ≤ 150 m)”', why: 'Gauss kuyruğu sonsuza uzanır; mutlak maksimum test edilemez.' },
    { no: '02', bad: '“Konum doğruluğu 30 m (1σ)”', good: '“Kararlı hâlde (t > 5 s), ±45° FOR’da”', why: 'Geçici evre ve AESA kenar tarama koşulu unutulursa kriz çıkar.' },
    { no: '03', bad: '“Hedef hatası ≤ 40 m”', good: '“2B yatay (NED) veya 1B çapraz (LOS)”', why: 'Eksen takımı yazılmazsa 1B ile 3B arasında büyük yorum farkı doğar.' },
    { no: '04', bad: '“Mümkün olduğunca hassas”', good: '“RTK referansla N ≥ 50 bağımsız test”', why: 'Doğrulama yöntemi ve referans belirsizse ister geçersizdir.' },
  ];

  const hi = reduced ? -1 : Math.floor(mod(t * 0.45, 4));
  traps.forEach((tr, i) => {
    const ry = 186 + i * 140;
    const isH = i === hi;
    D.panel(ctx, 80, ry, 1440, 124, {
      fill: isH ? D.mix('#081222', a, 0.1) : C.card,
      stroke: isH ? withAlpha(a, 0.7) : 'rgba(255,255,255,0.1)', r: 18,
    });
    D.tag(ctx, 114, ry + 34, `TUZAK ${tr.no}`, { color: '#07101a', bg: C.rose, size: 11, weight: 700 });
    D.text(ctx, `✗  ${tr.bad}`, 216, ry + 38, { size: 16.5, family: 'display', weight: 600, color: C.rose, maxWidth: 440 });
    D.arrow(ctx, 672, ry + 34, 722, ry + 34, { color: C.mint, lw: 2.6, head: 9 });
    D.text(ctx, `✓  ${tr.good}`, 742, ry + 38, { size: 16.5, family: 'display', weight: 700, color: C.mint, maxWidth: 740 });
    D.text(ctx, tr.why, 216, ry + 84, { size: 14, family: 'body', color: C.soft });
  });
}

export function renderCh11(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
