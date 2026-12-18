// Bölüm 07 — Kötü Ortam: Titreşim, Isı, Basınç, Sızma (4 sahne)
import * as D from '../engine/draw.js';
import * as K from '../engine/kit.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Titreşim ve Yorulma', 'Titreşim kabloyu sabitleme noktalarının çıkışında yorar, kenetlerde aşındırır, kontaklarda fretting korozyonuna yol açar. DO-160 Bölüm 8 bu profilleri tanımlar.');
  const on = ep(u, 0.02, 0.12);
  // SOL: titreşen demet
  D.panel(ctx, 78, 204, 720, 508, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'TİTREŞİM ALTINDA DEMET', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const y0 = 426, x0 = 118, x1 = 742;
  const amp = E.reduced ? 4 : 26 * (0.6 + 0.4 * Math.sin(t * 1.3));
  const defl = (x) => Math.sin(((x - x0) / (x1 - x0)) * Math.PI * 3) * amp * Math.sin(t * 10) * Math.exp(-0.4 * Math.abs(x - 330) / 100);
  // üç tel
  ['#f6b64e', '#5ad7e8', '#f472b6'].forEach((c, k) => {
    const pts = [];
    for (let i = 0; i <= 60; i++) { const x = lerp(x0, x1, i / 60); pts.push([x, y0 + (k - 1) * 14 + defl(x) * (0.8 + k * 0.1)]); }
    K.wire(ctx, pts, { color: c, w: 6, alpha: on, glow: 5 });
  });
  // hareket izleri
  if (!E.reduced) {
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 1.2; ctx.setLineDash([3, 6]);
    for (let k = 0; k < 3; k++) { ctx.beginPath(); for (let i = 0; i <= 40; i++) { const x = lerp(330, 640, i / 40); const yy = y0 + k * 14 + 52 * Math.sin(((x - x0) / (x1 - x0)) * Math.PI * 3) * 0.5; if (i === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy); } ctx.stroke(); }
    ctx.restore();
  }
  // kenetler
  [300, 610].forEach((cx, i) => {
    D.roundRect(ctx, cx - 14, y0 - 66, 28, 132, 8); ctx.fillStyle = '#33435e'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.8); ctx.lineWidth = 2; ctx.stroke();
    D.roundRect(ctx, cx - 7, y0 - 54, 14, 108, 5); ctx.fillStyle = 'rgba(90,215,232,0.18)'; ctx.fill();
    // gerilme bölgesi
    const gl = 0.4 + 0.4 * Math.sin(t * 5 + i * 2);
    D.circle(ctx, cx, y0, 56, { stroke: withAlpha('#fb7185', 0.3 + 0.35 * gl), lw: 2, dash: [5, 6] });
    D.tag(ctx, cx, y0 - 104, 'YORULMA BÖLGESİ', { color: '#fecdd3', bg: 'rgba(251,113,133,0.12)', border: 'rgba(251,113,133,0.42)', size: 9.6, align: 'center' });
  });
  // konnektör + fretting
  D.roundRect(ctx, 682, y0 - 56, 92, 112, 12); ctx.fillStyle = '#1b2639'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.8); ctx.lineWidth = 2.2; ctx.stroke();
  D.text(ctx, 'KONNEKTÖR', 728, y0 + 84, { size: 9.8, family: 'mono', weight: 600, color: 'rgba(208,224,246,0.6)', align: 'center' });
  // fretting callout kutusu
  const fx = 100, fy = 566, fw = 420, fh = 126;
  D.panel(ctx, fx, fy, fw, fh, { r: 16, fill: 'rgba(24,12,16,0.72)', stroke: 'rgba(251,113,133,0.32)' });
  D.text(ctx, 'FRETTİNG KOROZYONU', fx + 18, fy + 26, { size: 10.5, family: 'mono', weight: 700, color: '#fb7185', ls: 0.9 });
  // iki mini temas yüzeyi
  D.roundRect(ctx, fx + 22, fy + 46, 62, 24, 5); ctx.fillStyle = '#c99b42'; ctx.fill();
  D.roundRect(ctx, fx + 22, fy + 76, 62, 24, 5); ctx.fillStyle = '#99a8bf'; ctx.fill();
  D.arrow(ctx, fx + 56, fy + 34, fx + 56, fy + 120, { color: '#fb7185', lw: 2, head: 7, double: true });
  D.paragraph(ctx, 'Titreşimle temas yüzeyleri mikro hareket eder; oksit/aşınma birikir, temas direnci artar, kesintili açık devre oluşur.', fx + 104, fy + 56, fw - 122, { size: 11.6, color: 'rgba(255,218,224,0.82)', lh: 1.5, maxLines: 3 });
  D.text(ctx, 'ÇÖZÜM: altın kaplı kontak · kilitli kavrama (38999 III) · doğru temas basıncı', fx + 18, fy + 112, { size: 8.9, family: 'mono', weight: 600, color: '#fdba74' });
  // sağ alt: aşınma koruması
  D.panel(ctx, 544, 566, 254, 126, { r: 16, fill: 'rgba(8,14,26,0.8)', stroke: withAlpha(b, 0.3) });
  D.text(ctx, 'CHAFING', 560, 592, { size: 10.5, family: 'mono', weight: 700, color: b, ls: 0.9 });
  D.line(ctx, 560, 618, 782, 618, { color: '#33435e', lw: 12 });
  D.line(ctx, 560, 636, 782, 636, { color: '#5ad7e8', lw: 5, dash: [12, 6] });
  D.text(ctx, 'kablo–yapı / kenet sürtünmesi', 560, 666, { size: 10.5, color: 'rgba(208,226,246,0.68)' });
  D.text(ctx, 'yalıtım incelir → kaçak / kısa devre', 560, 684, { size: 9.8, color: 'rgba(255,196,202,0.7)' });

  // SAĞ: PSD grafiği
  D.panel(ctx, 818, 204, 704, 270, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'RASTGELE TİTREŞİM PROFİLİ (ŞEMATİK) · DO-160 BÖL. 8', 842, 236, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1 });
  const gx = 870, gy = 272, gw = 500, gh = 120;
  D.panel(ctx, gx, gy, gw, gh, { r: 10, fill: 'rgba(3,8,15,0.8)', stroke: 'rgba(255,255,255,0.06)' });
  for (let i = 1; i < 5; i++) D.line(ctx, gx + (gw * i) / 5, gy + 4, gx + (gw * i) / 5, gy + gh - 4, { color: 'rgba(255,255,255,0.05)', lw: 1 });
  const psd = (uu) => -clamp(0.10 + 0.36 * Math.sin(uu * Math.PI) + 0.10 * Math.sin(uu * 9) * uu, 0.02, 0.8);
  D.plot(ctx, psd, { x: gx + 6, y: gy + gh, w: gw - 12, amp: gh, color: b, lw: 2.6, samples: 180, glow: 8 });
  D.text(ctx, '10 Hz', gx, gy + gh + 18, { size: 9.5, family: 'mono', color: 'rgba(200,220,244,0.45)' });
  D.text(ctx, '500 Hz', gx + gw * 0.42, gy + gh + 18, { size: 9.5, family: 'mono', color: 'rgba(200,220,244,0.45)', align: 'center' });
  D.text(ctx, '2 kHz', gx + gw, gy + gh + 18, { size: 9.5, family: 'mono', color: 'rgba(200,220,244,0.45)', align: 'right' });
  D.text(ctx, 'PSD (g²/Hz)', gx + 8, gy + 22, { size: 9.5, family: 'mono', weight: 600, color: b });
  // kategori çipleri
  ['S · standart', 'R · robust', 'U / U2 · yüksek', 'H · kısa süreli yüksek', 'Z · özel'].forEach((c, i) => D.tag(ctx, 1388, 272 + i * 36, c, { color: 'rgba(226,238,252,0.82)', bg: 'rgba(255,255,255,0.045)', border: 'rgba(255,255,255,0.11)', size: 10 }));
  D.text(ctx, 'Kategori; uçak tipi + kurulum bölgesine göre seçilir.', 842, 456, { size: 11.2, color: 'rgba(208,224,246,0.62)' });

  // SAĞ ALT: çözümler
  const fixes = [
    ['KENET SIKLIĞI', 'Demet yapıya yeterince sık ve yumuşak tamponla bağlanır; serbest segment kısalır.', b],
    ['DOĞAL GÜZERGÂH + SERVİS PAYI', 'Sert dirsek yerine yumuşak kavis; montaj ve titreşim için pay bırakılır.', a],
    ['ZORLANMA GİDERME', 'Konnektör arkasında yük gövdeye aktarılır; kontaklar çekme/eğilmeden korunur.', '#6ee7a8'],
  ];
  fixes.forEach(([ti, su, c], i) => {
    const y = 490 + i * 76;
    const ap = ep(u, 0.22 + i * 0.1, 0.36 + i * 0.1);
    ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * ap;
    D.panel(ctx, 818, y, 704, 66, { r: 16, fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(c, 0.26) });
    D.circle(ctx, 848, y + 33, 13, { fill: withAlpha(c, 0.16), stroke: c, lw: 1.8 });
    D.text(ctx, '✓', 848, y + 38, { size: 12, weight: 800, color: c, align: 'center' });
    D.text(ctx, ti, 874, y + 27, { size: 13.2, family: 'display', weight: 600, color: '#f4f8fd', ls: 0.3 });
    D.text(ctx, su, 874, y + 47, { size: 11.2, color: 'rgba(212,227,247,0.64)' });
    ctx.restore();
  });
}

function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Yükseklik ve Korona', 'Basınç düştükçe havanın yalıtımı zayıflar: korona başlar, ısı atma azalır. 50.000–60.000 ft, yüksek gerilimli konnektörlerin sınandığı bölgedir.');
  // SOL: irtifa merdiveni + korona
  D.panel(ctx, 78, 204, 690, 508, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'İRTİFA → BASINÇ → KORONA', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  const alts = [['0 ft', '101,3 kPa'], ['20.000 ft', '46,6 kPa'], ['50.000 ft', '11,6 kPa'], ['60.000 ft', '7,2 kPa'], ['70.000 ft', '4,4 kPa']];
  alts.forEach(([ft, kpa], i) => {
    const y = 292 + i * 74;
    const ap = ep(u, 0.04 + i * 0.07, 0.18 + i * 0.07);
    D.circle(ctx, 126, y, 9, { fill: i >= 2 ? withAlpha('#c084fc', 0.35) : withAlpha(b, 0.25), stroke: i >= 2 ? '#c084fc' : b, lw: 1.8, alpha: ap });
    D.line(ctx, 150, y, 420, y, { color: 'rgba(255,255,255,0.08)', lw: 1.2, alpha: ap });
    D.text(ctx, ft, 164, y + 5, { size: 13.5, family: 'mono', weight: 700, color: '#eef5ff', alpha: ap });
    D.text(ctx, kpa, 310, y + 5, { size: 11.5, family: 'mono', weight: 600, color: i >= 2 ? '#d8b4fe' : 'rgba(206,224,246,0.58)', alpha: ap });
  });
  D.line(ctx, 148, 276, 148, 658, { color: 'rgba(255,255,255,0.12)', lw: 2 });
  // korona görseli (sağ)
  const ccx = 566, ccy = 438;
  D.circle(ctx, ccx, ccy, 118, { fill: 'rgba(9,16,29,0.92)', stroke: withAlpha(a, 0.75), lw: 3 });
  D.circle(ctx, ccx, ccy, 92, { fill: '#070d18', stroke: 'rgba(255,255,255,0.12)', lw: 1.4 });
  // iletken + hava aralığı
  D.circle(ctx, ccx, ccy, 32, { fill: '#2a1b0e', stroke: '#e0a15e', lw: 2.4 });
  D.circle(ctx, ccx, ccy, 22, { fill: '#e0a15e' });
  // korona kıvılcımları
  const intensity = 0.25 + 0.75 * clamp((u - 0.2) / 0.45, 0, 1);
  if (!E.reduced) {
    for (let i = 0; i < 18; i++) {
      const ang = (i / 18) * TAU + t * 0.6;
      const flash = Math.max(0, Math.sin(t * 7 + i * 2.1)) * intensity;
      if (flash < 0.2) continue;
      const r0 = 34, r1 = 34 + 26 * flash + (i % 3) * 8;
      ctx.save(); ctx.globalAlpha = flash * 0.85; ctx.strokeStyle = '#d8b4fe'; ctx.lineWidth = 1.8; ctx.shadowColor = '#c084fc'; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.moveTo(ccx + Math.cos(ang) * r0, ccy + Math.sin(ang) * r0);
      ctx.lineTo(ccx + Math.cos(ang + 0.09) * (r0 + r1) / 2, ccy + Math.sin(ang + 0.09) * (r0 + r1) / 2);
      ctx.lineTo(ccx + Math.cos(ang) * r1, ccy + Math.sin(ang) * r1); ctx.stroke(); ctx.restore();
    }
  }
  D.tag(ctx, ccx, 280, 'KORONA / KISMİ BOŞALMA', { color: '#f3e8ff', bg: 'rgba(192,132,252,0.14)', border: 'rgba(192,132,252,0.45)', size: 10.2, align: 'center' });
  D.text(ctx, 'hava boşluğunda sessiz kıvılcımlar', ccx, 594, { size: 10.5, family: 'mono', color: 'rgba(224,206,248,0.7)', align: 'center' });
  D.text(ctx, 'zamanla yalıtımı ve metali aşındırır', ccx, 612, { size: 10.5, family: 'mono', color: 'rgba(224,206,248,0.5)', align: 'center' });
  D.tag(ctx, 102, 678, 'Düşük basınçta hava aralığı ve kaçak yolu daha büyük seçilir.', { color: 'rgba(226,238,252,0.8)', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', size: 10.8 });

  // SAĞ ÜST: Paschen eğrisi
  D.panel(ctx, 794, 204, 728, 280, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'PASCHEN EĞRİSİ (ŞEMATİK) · BOŞALMA GERİLİMİ', 818, 236, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1 });
  const gx = 858, gy = 264, gw = 560, gh = 152;
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.22)', lw: 1.4 });
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.22)', lw: 1.4 });
  D.text(ctx, 'p·d  (basınç × aralık) →', gx + gw, gy + gh + 22, { size: 10, family: 'mono', color: 'rgba(200,220,244,0.55)', align: 'right' });
  D.text(ctx, 'V_boşalma', gx + 8, gy + 16, { size: 10, family: 'mono', color: 'rgba(200,220,244,0.55)' });
  // U eğrisi
  D.plot(ctx, (uu) => -clamp(0.88 * Math.exp(-((uu - 0.22) * 3.2)) + 0.2 + (uu - 0.22) * 0.62, 0.05, 1), { x: gx + 8, y: gy + gh, w: gw - 16, amp: gh - 12, color: '#c084fc', lw: 3, samples: 140, glow: 8 });
  // çalışma noktası (irtifayla sola kayar)
  const px = lerp(gx + gw * 0.72, gx + gw * 0.22, clamp(u / 0.85, 0, 1));
  const py = gy + gh - (gh - 12) * clamp(0.88 * Math.exp(-(((px - gx - 8) / (gw - 16) - 0.22) * 3.2)) + 0.2 + (((px - gx - 8) / (gw - 16)) - 0.22) * 0.62, 0.05, 1);
  D.glowDot(ctx, px, py, 5.5, a, 18, 1);
  D.tag(ctx, Math.min(gx + gw - 6, px + 14), py - 26, 'çalışma noktası', { color: a, bg: 'rgba(8,13,24,0.92)', border: withAlpha(a, 0.34), size: 10, align: px > gx + gw * 0.6 ? 'right' : 'left' });
  D.text(ctx, 'Basınç düştükçe p·d azalır; korona başlama gerilimi düşer.', 818, 456, { size: 11.3, color: 'rgba(208,224,246,0.62)' });

  // SAĞ ALT: termal derating + önlemler
  D.panel(ctx, 794, 498, 728, 214, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'TERMAL DERATING · KONVEKSİYON AZALIR', 818, 528, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1 });
  const bars = [['Deniz seviyesi', 1.0, b], ['20.000 ft', 0.86, a], ['60.000 ft', 0.58, '#fb7185']];
  bars.forEach(([l, v, c], i) => {
    const x = 820 + i * 138, h = 96 * v;
    D.roundRect(ctx, x, 650 - h, 92, h, 8); ctx.fillStyle = withAlpha(c, 0.68); ctx.fill();
    D.text(ctx, `%${Math.round(v * 100)}`, x + 46, 650 - h - 8, { size: 12, family: 'mono', weight: 700, color: c, align: 'center' });
    D.text(ctx, l, x + 46, 672, { size: 9.8, family: 'mono', color: 'rgba(208,224,246,0.6)', align: 'center' });
  });
  D.text(ctx, 'İzin verilen akım (göreli)', 818, 696, { size: 9.8, color: 'rgba(206,224,246,0.48)' });
  // önlemler
  D.text(ctx, 'ÖNLEMLER', 1234, 528, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1 });
  ['Daha büyük hava aralığı / kaçak yolu', 'Yuvarlatılmış iletken uçları', 'Sızdırmaz / potlanmış konnektör', 'Kısmi boşalma (PD) testi'].forEach((s, i) => {
    const ap = ep(u, 0.3 + i * 0.07, 0.42 + i * 0.07);
    D.circle(ctx, 1240, 554 + i * 32, 3.4, { fill: a, alpha: ap });
    D.text(ctx, s, 1252, 558 + i * 32, { size: 11.8, color: 'rgba(226,238,252,0.84)', alpha: ap });
  });
}

function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Isıl Döngü, Nem, Tuz, Akışkan', 'Kablo ve konnektör her uçuşta genleşir, büzülür, nemlenir, tuzla ve kimyasalla karşılaşır. DO-160’ın 4–14. bölümleri bu etkenleri ayrı ayrı sınar.');
  const cards = [
    { t: 'ISIL DÖNGÜ', sec: 'DO-160 §4–5', c: '#fb923c', x: 78, y: 204, lines: ['Farklı CTE → krimp, lehim ve contalarda yorulma', 'Sıkı bağlanan kablo kontaklara kuvvet uygular', 'Çözüm: doğru malzeme, esneklik payı, gerilimsiz boy'] },
    { t: 'NEM & YOĞUŞMA', sec: 'DO-160 §6 · §10', c: '#38bdf8', x: 806, y: 204, lines: ['Soğuk uçuş sonrası sıcak-nemli inişte yoğuşma', 'Su + toz = kaçak yol; korozyon hızlanır', 'Çözüm: drip loop, sızdırmaz geçiş, kuru hava / inert gaz'] },
    { t: 'TUZLU HAVA', sec: 'DO-160 §14', c: '#facc15', x: 78, y: 482, lines: ['Kıyı ve deniz üstü operasyonlarda korozyon', 'Farklı metaller arasında galvanik etki', 'Çözüm: uygun finiş (Ni, kadmiyum, Zn-Ni), sızdırmazlık'] },
    { t: 'AKIŞKANLAR', sec: 'DO-160 §11', c: '#c084fc', x: 806, y: 482, lines: ['Yakıt, hidrolik (Skydrol), yağ, çözücü, buz çözücü', 'Kılıf/contada şişme, çatlak, sertleşme', 'Çözüm: malzeme uyumluluğu, sızdırmazlık, damlama koruması'] },
  ];
  cards.forEach((c, i) => {
    const w = 700, h = 258;
    const ap = ep(u, 0.03 + i * 0.1, 0.17 + i * 0.1);
    ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * ap;
    D.panel(ctx, c.x, c.y, w, h, { r: 20, fill: 'rgba(8,14,26,0.76)', stroke: withAlpha(c.c, 0.26) });
    D.text(ctx, c.t, c.x + 24, c.y + 40, { size: 22, family: 'display', weight: 600, color: '#f5f9fe' });
    D.tag(ctx, c.x + 24, c.y + 70, c.sec, { color: c.c, bg: withAlpha(c.c, 0.1), border: withAlpha(c.c, 0.3), size: 9.8, ls: 0.7 });
    c.lines.forEach((ln, k) => {
      D.circle(ctx, c.x + 30, c.y + 112 + k * 38, 3.6, { fill: c.c });
      D.text(ctx, ln, c.x + 44, c.y + 117 + k * 38, { size: 12.9, color: 'rgba(220,233,249,0.84)', maxWidth: w - 72 });
    });
    // sağ ikon alanı
    const ix = c.x + w - 118, iy = c.y + 134;
    D.circle(ctx, ix, iy, 74, { fill: withAlpha(c.c, 0.06), stroke: withAlpha(c.c, 0.2), lw: 1.4 });
    if (i === 0) {
      // termometre + döngü okları
      D.roundRect(ctx, ix - 8, iy - 42, 16, 68, 8); ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fill();
      D.roundRect(ctx, ix - 4, iy - 20 + 10 * Math.sin(t * 1.5), 8, 42, 4); ctx.fillStyle = c.c; ctx.fill();
      D.circle(ctx, ix, iy + 32, 14, { fill: c.c });
      ctx.save(); ctx.strokeStyle = c.c; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(ix, iy, 56, -0.7, 0.7); ctx.stroke(); ctx.beginPath(); ctx.arc(ix, iy, 56, Math.PI - 0.7, Math.PI + 0.7); ctx.stroke(); ctx.restore();
    } else if (i === 1) {
      // damlalar + drip loop
      K.wire(ctx, [[ix - 44, iy - 18], [ix + 4, iy - 18], [ix + 4, iy + 14], [ix + 30, iy + 28], [ix + 44, iy + 4]], { color: '#5ad7e8', w: 5 });
      for (let k = 0; k < 4; k++) { const ph = (t * 0.6 + k / 4) % 1; D.circle(ctx, ix - 34 + k * 20, iy - 42 + ph * 18, 4.6, { fill: withAlpha(c.c, 0.6 * (1 - ph * 0.5)) }); }
    } else if (i === 2) {
      // kristaller + metal yüzey
      D.roundRect(ctx, ix - 48, iy - 4, 96, 30, 8); ctx.fillStyle = '#28374f'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.stroke();
      for (let k = 0; k < 5; k++) { const x = ix - 34 + k * 17, y = iy - 10 - (k % 2) * 10; D.circle(ctx, x, y, 5, { fill: 'rgba(250,204,21,0.75)' }); }
      D.circle(ctx, ix - 18, iy + 13, 6, { fill: 'rgba(251,146,60,0.7)' }); D.circle(ctx, ix + 22, iy + 12, 4, { fill: 'rgba(251,146,60,0.7)' });
    } else {
      // sıvı damlaları + kalkan
      D.roundRect(ctx, ix - 34, iy - 22, 68, 44, 10); ctx.fillStyle = '#2a1a30'; ctx.fill(); ctx.strokeStyle = c.c; ctx.lineWidth = 2; ctx.stroke();
      for (let k = 0; k < 3; k++) { const ph = (t * 0.5 + k / 3) % 1; D.circle(ctx, ix - 18 + k * 18, iy - 44 + ph * 14, 6, { fill: withAlpha(c.c, 0.65 * (1 - ph * 0.4)) }); }
    }
    ctx.restore();
  });
}

function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Yıldırım, HIRF ve EMP', 'Yıldırımın gövde akımı, HIRF alanları ve EMP; kablajda tehlikeli gerilimler endükler. Savunma; 360° ekran, düşük empedanslı bağlantı ve doğru güzergâhın bütünüdür.');
  // SOL: uçak + yıldırım akışı
  D.panel(ctx, 78, 204, 778, 508, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'GÖVDE AKIMI VE İÇ HARNESS', 102, 236, { size: 11, family: 'mono', weight: 600, color: b, ls: 1.2 });
  K.aircraftTop(ctx, 468, 478, 182, { color: b, fill: withAlpha(b, 0.035), alpha: 0.75, lw: 2, rot: -0.05 });
  // yıldırım oku (burun)
  ctx.save();
  const fl = 0.6 + 0.4 * Math.sin(t * 8);
  ctx.strokeStyle = '#fde047'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.shadowColor = '#fde047'; ctx.shadowBlur = 16; ctx.globalAlpha = 0.7 + 0.3 * fl;
  ctx.beginPath(); ctx.moveTo(250, 276); ctx.lineTo(310, 318); ctx.lineTo(282, 334); ctx.lineTo(348, 360); ctx.lineTo(322, 380); ctx.lineTo(382, 392); ctx.stroke(); ctx.restore();
  D.tag(ctx, 228, 256, 'YILDIRIM', { color: '#fef9c3', bg: 'rgba(250,204,21,0.14)', border: 'rgba(250,204,21,0.45)', size: 10.5, align: 'left' });
  // gövde akım yolu (dış yüzey)
  const skinPts = [[382, 392], [420, 360], [500, 440], [640, 560], [690, 610]];
  K.wire(ctx, skinPts, { color: 'rgba(250,204,21,0.55)', w: 5, glow: 10 });
  K.pulseDot(ctx, skinPts, mod(t * 0.5, 1), '#fde047', { r: 5, glow: 16 });
  D.text(ctx, 'akım gövde kabuğunda akar', 676, 640, { size: 10.2, family: 'mono', weight: 600, color: '#fde68a', align: 'center' });
  // iç harness (merkezde) iki uçtan 360° bağlı
  const hPts = [[418, 470], [480, 470], [520, 466], [540, 470]];
  K.wire(ctx, [[418, 470], [520, 470]], { color: '#5ad7e8', w: 6, glow: 8 });
  D.circle(ctx, 414, 470, 12, { fill: '#0a1322', stroke: '#6ee7a8', lw: 2.4 });
  D.circle(ctx, 528, 470, 12, { fill: '#0a1322', stroke: '#6ee7a8', lw: 2.4 });
  D.text(ctx, '360°', 414, 498, { size: 9.5, family: 'mono', weight: 700, color: '#6ee7a8', align: 'center' });
  D.text(ctx, '360°', 528, 498, { size: 9.5, family: 'mono', weight: 700, color: '#6ee7a8', align: 'center' });
  // HIRF dalgaları (sağdan)
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.6 + i / 5) % 1;
    D.circle(ctx, 748, 388, 12 + ph * 72, { stroke: withAlpha('#c084fc', (1 - ph) * 0.55), lw: 2 });
  }
  D.tag(ctx, 736, 316, 'HIRF', { color: '#f3e8ff', bg: 'rgba(192,132,252,0.14)', border: 'rgba(192,132,252,0.45)', size: 10.5, align: 'right' });
  D.tag(ctx, 102, 654, 'Düşük empedanslı bağlantı', { color: '#d1fae5', bg: 'rgba(110,231,168,0.1)', border: 'rgba(110,231,168,0.3)', size: 10.5 });
  D.tag(ctx, 102, 686, 'MIL-STD-464C: faying yüzey ≤ 2,5 mΩ · ekran→gövde ≤ 15 mΩ', { color: 'rgba(208,246,229,0.82)', bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.1)', size: 10.2 });

  // SAĞ ÜST: tehdit türleri
  D.panel(ctx, 880, 204, 642, 270, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'TEHDİT TÜRLERİ · FREKANS / ENERJİ', 904, 236, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1 });
  const gx = 938, gy = 270, gw = 520, gh = 130;
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.22)', lw: 1.3 });
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.22)', lw: 1.3 });
  // bloklar
  const blocks = [
    { x: gx + 18, w: 114, h: 94, c: '#fde047', l: 'YILDIRIM', s: 'yavaş, çok yüksek akım', v: 0.9 },
    { x: gx + 188, w: 172, h: 66, c: '#c084fc', l: 'HIRF', s: 'RF alanları · 1–40 GHz', v: 0.64 },
    { x: gx + 398, w: 108, h: 104, c: '#fb7185', l: 'EMP', s: 'çok geniş bantlı darbe', v: 1.0 },
  ];
  blocks.forEach((bl, i) => {
    const ap = ep(u, 0.16 + i * 0.1, 0.3 + i * 0.1);
    const h = bl.h * (0.6 + 0.4 * ap);
    D.roundRect(ctx, bl.x, gy + gh - h, bl.w, h, 10); ctx.fillStyle = withAlpha(bl.c, 0.16 + 0.14 * ap); ctx.fill(); ctx.strokeStyle = withAlpha(bl.c, 0.65); ctx.lineWidth = 1.8; ctx.stroke();
    D.text(ctx, bl.l, bl.x + bl.w / 2, gy + gh - h + 26, { size: 13, family: 'mono', weight: 700, color: bl.c, align: 'center', alpha: ap });
    D.text(ctx, bl.s, bl.x + bl.w / 2, gy + gh - h + 46, { size: 9.2, family: 'mono', color: 'rgba(222,236,252,0.72)', align: 'center', alpha: ap });
  });
  D.text(ctx, 'DC →', gx, gy + gh + 18, { size: 9.5, family: 'mono', color: 'rgba(200,220,244,0.5)' });
  D.text(ctx, 'frekans →', gx + gw, gy + gh + 18, { size: 9.5, family: 'mono', color: 'rgba(200,220,244,0.5)', align: 'right' });
  D.text(ctx, 'Testler: DO-160G §20/§22 · MIL-STD-461G · MIL-STD-464C', 904, 456, { size: 10.8, family: 'mono', color: 'rgba(208,224,246,0.6)' });

  // SAĞ ALT: savunma katmanları
  D.panel(ctx, 880, 488, 642, 224, { r: 22, fill: 'rgba(8,14,26,0.72)', stroke: 'rgba(255,255,255,0.08)' });
  D.text(ctx, 'SAVUNMA KATMANLARI', 904, 518, { size: 10.5, family: 'mono', weight: 600, color: b, ls: 1 });
  const defs = [
    ['360° EKRAN', 'Pigtail yok; ekran her iki uçta arka kapağa çevresel bağlanır.', '#6ee7a8'],
    ['DÜŞÜK EMPEDANSLI BOND', '2,5 mΩ faying yüzey; ekran-gövde ≤ 15 mΩ; 4 telli Kelvin ölçüm.', b],
    ['YÖNLENDİRME + FİLTRE', 'Hassas hatlar alanlardan uzak; gerekiyorsa filtre, TVS, ferrit.', a],
  ];
  defs.forEach(([ti, su, c], i) => {
    const y = 540 + i * 54;
    const ap = ep(u, 0.3 + i * 0.09, 0.44 + i * 0.09);
    ctx.save(); ctx.globalAlpha = ap;
    D.circle(ctx, 918, y + 2, 5, { fill: c });
    D.text(ctx, ti, 934, y + 6, { size: 12, family: 'mono', weight: 700, color: c, ls: 0.5 });
    D.text(ctx, su, 1114, y + 6, { size: 11.2, color: 'rgba(216,230,248,0.76)' });
    ctx.restore();
  });
}

export function renderCh07(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
