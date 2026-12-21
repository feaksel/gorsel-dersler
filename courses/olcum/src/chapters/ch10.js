// Bölüm 10 — Kalibrasyon, İzlenebilirlik, Belirsizlik (4 sahne)
import * as D from '../engine/draw.js';
import * as H from '../engine/hud.js';

const { TAU, clamp, lerp, mod, withAlpha, text, circle, line, roundRect, panel, glowDot, arrow } = D;
const { amber: A, cyan: B, green: G, red: R, violet: V, white } = H.C;

function scene1(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('İzlenebilirlik Zinciri', 'Kalibrasyon bir karşılaştırmadır; izlenebilirlik sonucu SI birimlerine bağlayan belge zinciridir. ISO/IEC 17025:2017 laboratuvarın yeterliliğini ve belirsizlikle raporlamayı düzenler.');

  // Sol: metroloji laboratuvarı fotoğrafı
  H.photo(ctx, 'img/history/metrolab.webp', 90, 222, 390, 222, {
    badge: 'METROLAB · KALİBRASYON', caption: 'Sıcaklık ve nem kontrollü metroloji laboratuvarı', credit: 'C. Martínez Garza · CC0', t, accent: A, alignY: 0.3,
  });
  H.readout(ctx, 90, 460, 390, 88, 'ISO/IEC 17025:2017', 'Yeterlilik + tarafsızlık', { color: B, sub: 'akredite laboratuvar · belirsizlikle rapor', size: 17 });
  H.readout(ctx, 90, 560, 390, 88, 'KALİBRASYON ≠ AYAR', 'karşılaştırma ≠ düzeltme', { color: G, sub: 'sertifikada sonuç + U + düzeltme', size: 17 });
  H.chip(ctx, 90, 664, 'GERÇEK FOTOĞRAF · WIKIMEDIA COMMONS · CC0', { color: B, size: 8.8 });

  // Sağ: izlenebilirlik zinciri (dikey değil yatay + sertifika)
  panel(ctx, 500, 222, 1010, 320, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'KESİNTİSİZ İZLENEBİLİRLİK ZİNCİRİ', 524, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  const nodes = [
    { t: 'SI BİRİMLERİ', s: 'V · Ω · s · kg', c: A },
    { t: 'ULUSAL METROLOJİ', s: 'NMI referansı', c: B },
    { t: 'AKREDİTE LAB.', s: 'ISO/IEC 17025', c: V },
    { t: 'ÇALIŞMA STD.', s: 'kalibre edilmiş', c: G },
    { t: 'ÖLÇÜ ALETİ', s: 'DUT · sertifika', c: A },
  ];
  nodes.forEach((n, i) => {
    const x = 524 + i * 194, y = 288, w = 176, h = 92;
    const act = 0.3 + 0.65 * Math.pow(Math.max(0, Math.sin(t * 1.6 - i * 0.65)), 2);
    H.block(ctx, x, y, w, h, n.t, n.s, { color: n.c, active: act, titleSize: 11.8 });
    if (i < nodes.length - 1) H.flow(ctx, x + w + 2, y + h / 2, x + 192, y + h / 2, t, { color: n.c, speed: 0.5, dots: 2, lw: 1.8 });
  });
  // sertifika kartı
  panel(ctx, 524, 410, 962, 108, { r: 14, fill: 'rgba(12,20,34,0.92)', stroke: withAlpha(A, 0.3), lw: 1.2 });
  text(ctx, 'KALİBRASYON SERTİFİKASI', 546, 438, { size: 10.2, family: 'mono', weight: 700, color: A, ls: 0.9 });
  text(ctx, 'Cihaz: DMM-6500 · SN 0421', 546, 462, { size: 10.4, family: 'mono', color: 'rgba(214,232,248,0.72)' });
  text(ctx, 'Sonuç: 10,00012 V · Düzeltme: −0,00012 V', 546, 484, { size: 10.4, family: 'mono', color: 'rgba(214,232,248,0.72)' });
  text(ctx, 'U = 0,05 mV (k=2) · izlenebilirlik: NMI referansı', 546, 504, { size: 10.4, family: 'mono', weight: 600, color: G });
  // mühür (canlı parıltı)
  const sealPulse = 0.75 + 0.25 * Math.sin(t * 2.1);
  circle(ctx, 1420, 464, 30, { fill: withAlpha(G, 0.12), stroke: withAlpha(G, 0.7 * sealPulse), lw: 2 });
  circle(ctx, 1420, 464, 21, { stroke: withAlpha(G, 0.45), lw: 1.2, dash: [3, 3] });
  text(ctx, 'İZLENEBİLİR', 1420, 468, { size: 7.6, family: 'mono', weight: 700, color: G, align: 'center' });
  // akan veri noktaları
  for (let i = 0; i < 4; i++) {
    const s = mod(t * 0.15 + i / 4, 1);
    glowDot(ctx, 524 + s * 950, 532, 2.4, withAlpha(A, 0.65), 8, Math.sin(s * Math.PI) * 0.6);
  }

  // Alt: üç ilke kartı
  const cards = [
    { l: 'İZLENEBİLİRLİK', v: 'SI’ya kesintisiz', s: 'her halkanın belirsizliği belgelenir', c: A },
    { l: 'AKREDİTASYON', v: 'ISO/IEC 17025', s: 'bağımsız değerlendirme · kapsam eki', c: B },
    { l: 'KALİBRASYON', v: 'Karşılaştırma', s: 'cihazın ayarlanması ayrı işlemdir', c: G },
  ];
  cards.forEach((c, i) => H.readout(ctx, 500 + i * 338, 558, 322, 100, c.l, c.v, { color: c.c, sub: c.s, size: 20 }));
}

function scene2(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Belirsizlik Bütçesi: GUM', 'Dikdörtgen dağılımda u = a/√3, üçgen dağılımda a/√6. Katkılar duyarlılık katsayısıyla taşınıp karesel toplanır; U = k·u_c, k=2 ≈ %95 güven.');

  // Sol: bütçe katkıları (varsayılan örnek: 10 V ölçümü)
  const contribs = [
    { l: 'Kazanç hatası', a: 50, dist: 'dikdörtgen', u: 50 / Math.sqrt(3), c: A },
    { l: 'Doğrusallık', a: 20, dist: 'dikdörtgen', u: 20 / Math.sqrt(3), c: B },
    { l: 'Sıcaklık', a: 10, dist: 'dikdörtgen', u: 10 / Math.sqrt(3), c: V },
    { l: 'Çözünürlük', a: 0.5, dist: 'dikdörtgen', u: 0.5 / Math.sqrt(3), c: G },
    { l: 'Kalibrasyon ref.', a: 0.2, dist: 'normal (k=2)', u: 0.1, c: R },
  ];
  const uc = Math.sqrt(contribs.reduce((s, c) => s + c.u * c.u, 0));
  const U = 2 * uc;
  panel(ctx, 90, 222, 780, 436, { r: 18, fill: 'rgba(9,15,27,0.88)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'BELİRSİZLİK BÜTÇESİ · 10 V ÖLÇÜMÜ (mV)', 114, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 0.9 });
  const maxU = 32;
  contribs.forEach((c, i) => {
    const y = 292 + i * 58;
    text(ctx, c.l, 114, y + 4, { size: 12, family: 'body', weight: 600, color: 'rgba(224,236,250,0.82)' });
    text(ctx, c.dist, 114, y + 22, { size: 9.2, family: 'mono', color: 'rgba(206,226,246,0.48)' });
    const bx = 300, bw = 360;
    roundRect(ctx, bx, y - 8, bw, 16, 8); ctx.fillStyle = 'rgba(255,255,255,0.055)'; ctx.fill();
    const frac = Math.min(1, c.u / maxU) * (0.94 + 0.06 * Math.sin(t * 1.9 + i * 1.2));
    const g = ctx.createLinearGradient(bx, 0, bx + bw, 0); g.addColorStop(0, withAlpha(c.c, 0.5)); g.addColorStop(1, withAlpha(c.c, 0.95));
    roundRect(ctx, bx, y - 8, Math.max(5, bw * frac), 16, 8); ctx.fillStyle = g; ctx.fill();
    text(ctx, `${H.num(c.u, c.u < 1 ? 2 : 1)} mV`, 846, y + 4, { size: 12.5, family: 'mono', weight: 700, color: c.c, align: 'right' });
    text(ctx, `a = ${H.num(c.a, c.a < 1 ? 1 : 0)} mV`, 690, y + 22, { size: 8.8, family: 'mono', color: 'rgba(206,226,246,0.45)', align: 'right' });
  });
  // toplam çubukları
  text(ctx, 'Birleşik standart belirsizlik u_c', 114, 588, { size: 11, family: 'mono', weight: 600, color: 'rgba(224,236,250,0.78)' });
  roundRect(ctx, 390, 576, 340, 14, 7); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
  roundRect(ctx, 390, 576, 340 * (uc / maxU) * (0.97 + 0.03 * Math.sin(t * 2.2)), 14, 7); ctx.fillStyle = withAlpha(B, 0.85); ctx.fill();
  text(ctx, `${H.num(uc, 2)} mV`, 846, 588, { size: 12.5, family: 'mono', weight: 700, color: B, align: 'right' });
  text(ctx, 'Genişletilmiş belirsizlik U = k·u_c (k=2)', 114, 620, { size: 11, family: 'mono', weight: 600, color: 'rgba(224,236,250,0.78)' });
  roundRect(ctx, 390, 608, 340, 14, 7); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
  roundRect(ctx, 390, 608, 340 * Math.min(1, (U / (2 * maxU))) * (0.96 + 0.04 * Math.sin(t * 2.5 + 1)), 14, 7); ctx.fillStyle = withAlpha(A, 0.88); ctx.fill();
  text(ctx, `U = ${H.num(U, 2)} mV`, 846, 620, { size: 12.5, family: 'mono', weight: 700, color: A, align: 'right' });
  H.chip(ctx, 114, 642, 'Σu_c² = 833,3 + 133,3 + 33,3 + 0,08 + 0,01 = 1000,09 mV²', { color: G, size: 9.6 });

  // Sağ: GUM kuralları
  const rx = 900, rw = 610;
  H.resultBox(ctx, rx, 222, rw, 102, 'BİRLEŞİK BELİRSİZLİK', 'u_c = √(Σ (c_i · u_i)²)', { color: A, accent: B, sub: 'duyarlılık katsayısı c_i = ∂f/∂x_i' });
  const rules = [
    { t: 'A TİPİ', d: 'tekrarlı ölçümlerin istatistiği', f: 'u = s / √n', c: G },
    { t: 'B TİPİ · DİKDÖRTGEN', d: 'belirtim, çözünürlük, sınır', f: 'u = a / √3', c: A },
    { t: 'B TİPİ · ÜÇGEN', d: 'merkeze yakın dağılım', f: 'u = a / √6', c: B },
    { t: 'GENİŞLETİLMİŞ', d: 'kapsama katsayısı k ile', f: 'U = k · u_c', c: V },
  ];
  rules.forEach((r, i) => {
    const y = 338 + i * 78;
    panel(ctx, rx, y, rw, 68, { r: 12, fill: 'rgba(9,15,27,0.84)', stroke: withAlpha(r.c, 0.28), lw: 1.1 });
    text(ctx, r.t, rx + 16, y + 25, { size: 10.4, family: 'mono', weight: 700, color: r.c, ls: 0.7 });
    text(ctx, r.d, rx + 16, y + 46, { size: 10.6, family: 'body', color: 'rgba(214,230,248,0.66)' });
    text(ctx, r.f, rx + rw - 16, y + 40, { size: 14, family: 'mono', weight: 700, color: '#f4f8fd', align: 'right' });
  });

  // Alt kartlar
  const cards = [
    { l: 'BASKIN KATKI', v: 'Kazanç ±%0,5', s: '50 mV yarım genişlik → u 28,87 mV', c: A },
    { l: 'GENİŞLETİLMİŞ', v: 'U = 63,25 mV', s: 'k=2 · yaklaşık %95 kapsama', c: B },
    { l: 'SONUÇ', v: '10,00000 ± 0,06325 V', s: 'bütçedeki tüm katkılar dahil', c: G },
  ];
  cards.forEach((c, i) => H.readout(ctx, 90 + i * 480, 672, 460, 96, c.l, c.v, { color: c.c, sub: c.s, size: i === 2 ? 19 : 21 }));
}

function scene3(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Hata Bütçesi: Çözümlü Örnek', '10 V’ta 6,5 haneli DMM: %0,0035 okuma + %0,0005 aralık = 0,40 mV yarım genişlik. u = 0,231 mV; kalibrasyon 0,025 mV; u_c = 0,232 mV; U = 0,46 mV.');

  // Sol: adım adım hesap
  const steps = [
    { n: '01', t: 'Yarım genişlik a', f: '0,0035% × 10 V + 0,0005% × 10 V = 0,35 + 0,05 = 0,40 mV', v: 'a = 0,40 mV', c: A },
    { n: '02', t: 'Dikdörtgen → standart belirsizlik', f: 'u_DMM = a / √3 = 0,40 / 1,732 = 0,231 mV', v: 'u = 0,231 mV', c: B },
    { n: '03', t: 'Kalibrasyon sertifikası', f: 'U_cal = 0,05 mV (k=2) → u_cal = 0,05 / 2 = 0,025 mV', v: 'u = 0,025 mV', c: V },
    { n: '04', t: 'Birleşik belirsizlik', f: 'u_c = √(0,231² + 0,025²) = √0,05396 = 0,232 mV', v: 'u_c = 0,232 mV', c: G },
    { n: '05', t: 'Genişletilmiş belirsizlik', f: 'U = k · u_c = 2 × 0,232 = 0,4646 mV ≈ 0,46 mV', v: 'U = 0,46 mV', c: A },
  ];
  panel(ctx, 90, 222, 780, 436, { r: 18, fill: 'rgba(9,15,27,0.88)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'ADIM ADIM HESAP · 10 V DC', 114, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  const activeStep = Math.floor(mod(t * 0.3, 5));
  steps.forEach((st, i) => {
    const y = 278 + i * 74;
    const on = i === activeStep;
    panel(ctx, 112, y, 736, 64, { r: 11, fill: on ? withAlpha(st.c, 0.1) : 'rgba(255,255,255,0.03)', stroke: on ? withAlpha(st.c, 0.55) : 'rgba(255,255,255,0.07)', lw: on ? 1.4 : 1 });
    text(ctx, st.n, 128, y + 26, { size: 10, family: 'mono', weight: 700, color: st.c });
    text(ctx, st.t, 160, y + 24, { size: 11.6, family: 'body', weight: 600, color: '#f4f8fd' });
    text(ctx, st.f, 160, y + 46, { size: 10.2, family: 'mono', color: 'rgba(214,232,248,0.68)' });
    text(ctx, st.v, 834, y + 38, { size: 12.5, family: 'mono', weight: 700, color: st.c, align: 'right' });
  });

  // Sağ: DMM paneli + sonuç
  panel(ctx, 900, 222, 610, 196, { r: 18, fill: 'rgba(9,15,27,0.9)', stroke: 'rgba(255,255,255,0.13)', lw: 1.3, shadow: true });
  text(ctx, 'DMM · 6,5 HANE · 10 V ARALIĞI', 924, 252, { size: 10.2, family: 'mono', weight: 700, color: A, ls: 0.9 });
  const live = 10.0 + 0.00002 * Math.sin(t * 2.4) + 0.00001 * Math.sin(t * 5.7);
  text(ctx, live.toLocaleString('tr-TR', { minimumFractionDigits: 5, maximumFractionDigits: 5 }), 924, 326, { size: 48, family: 'mono', weight: 700, color: A, shadow: { color: withAlpha(A, 0.3), blur: 18, y: 0 } });
  text(ctx, 'V DC', 1478, 326, { size: 19, family: 'mono', weight: 600, color: withAlpha(A, 0.75), align: 'right' });
  text(ctx, '1 yıl doğruluk: ±(%0,0035 okuma + %0,0005 aralık)', 924, 364, { size: 10.6, family: 'mono', color: 'rgba(214,232,248,0.68)' });
  text(ctx, 'sıcaklık katsayısı + yaşlanma bütçeye eklenir', 924, 388, { size: 9.6, family: 'mono', color: 'rgba(206,226,246,0.5)' });

  H.resultBox(ctx, 900, 436, 610, 120, 'RAPORLANAN SONUÇ', '10,000 00 V ± 0,000 46 V', { color: G, accent: A, sub: 'U = 0,46 mV (k=2, ≈ %95)' });
  H.readout(ctx, 900, 574, 296, 84, 'BASKIN KATKI', 'DMM: 0,231 mV', { color: B, sub: 'u_DMM / u_c ≈ %99,5', size: 19 });
  H.readout(ctx, 1208, 574, 302, 84, 'İyileştirme yolu', 'daha iyi DMM / kalibrasyon', { color: V, sub: 'düşük belirsizlikli referans', size: 17 });
  // akan hesaplama noktaları
  for (let i = 0; i < 4; i++) {
    const s = mod(t * 0.25 + i / 4, 1);
    glowDot(ctx, 114 + s * 730, 678, 2.4, withAlpha(G, 0.65), 8, Math.sin(s * Math.PI) * 0.6);
  }
}

function scene4(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Kalibrasyon Aralığı ve Karar Kuralı', 'Tolerans ±1 mV, hata +0,6 mV, U 0,46 mV ise basit kabul “geçti” der; koruma bantlı kabulde 0,6 + 0,46 = 1,06 > 1,0 olduğundan uygunluk iddia edilemez. Drift 0,1 mV/ay ise 1 mV tolerans ~10 ayda dolar.');

  // Sol: drift ve aralık grafiği
  panel(ctx, 90, 222, 770, 440, { r: 18, fill: 'rgba(9,15,27,0.88)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'KALİBRASYON ARALIĞI · DRIFT', 114, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  const gx = 160, gy = 286, gw = 650, gh = 290;
  line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.22)', lw: 1.4 });
  line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.22)', lw: 1.4 });
  // y: -1.2..+1.2 mV, x: 0..14 ay
  const mapX = (m) => gx + (m / 14) * gw;
  const mapY = (mv) => gy + gh / 2 - (mv / 1.2) * (gh / 2);
  [-1, -0.5, 0, 0.5, 1].forEach((mv) => {
    const y = mapY(mv);
    line(ctx, gx, y, gx + gw, y, { color: 'rgba(255,255,255,0.055)', lw: 1 });
    text(ctx, `${mv > 0 ? '+' : ''}${H.num(mv, 1)}`, gx - 8, y + 4, { size: 8.8, family: 'mono', color: 'rgba(206,226,246,0.55)', align: 'right' });
  });
  for (let m = 0; m <= 14; m += 2) {
    const x = mapX(m);
    line(ctx, x, gy + gh, x, gy + gh + 5, { color: 'rgba(255,255,255,0.3)', lw: 1 });
    text(ctx, `${m}`, x, gy + gh + 20, { size: 8.8, family: 'mono', color: 'rgba(206,226,246,0.55)', align: 'center' });
  }
  text(ctx, 'ay', gx + gw, gy + gh + 38, { size: 9.4, family: 'mono', color: 'rgba(206,226,246,0.55)', align: 'right' });
  // tolerans bandı ±1 mV
  ctx.save(); ctx.fillStyle = withAlpha(G, 0.07); ctx.fillRect(gx, mapY(1), gw, mapY(-1) - mapY(1));
  ctx.strokeStyle = withAlpha(G, 0.65); ctx.lineWidth = 1.5; ctx.setLineDash([6, 5]);
  ctx.beginPath(); ctx.moveTo(gx, mapY(1)); ctx.lineTo(gx + gw, mapY(1)); ctx.moveTo(gx, mapY(-1)); ctx.lineTo(gx + gw, mapY(-1)); ctx.stroke(); ctx.restore();
  text(ctx, 'üst tolerans +1,0 mV', gx + 8, mapY(1) - 8, { size: 9.4, family: 'mono', weight: 600, color: G });
  // drift doğrusu (0.1 mV/ay)
  line(ctx, mapX(0), mapY(0), mapX(12), mapY(1.2), { color: A, lw: 2.8 });
  // 10 ay geçiş noktası
  glowDot(ctx, mapX(10), mapY(1.0), 5.5, R, 14, 1);
  text(ctx, '10 ay → 1,0 mV', mapX(10) + 10, mapY(1) - 12, { size: 10.2, family: 'mono', weight: 700, color: R });
  // önerilen aralık 8 ay (güvenlik payı)
  const recX = mapX(8);
  line(ctx, recX, gy, recX, gy + gh, { color: withAlpha(B, 0.65), lw: 1.6, dash: [4, 4] });
  text(ctx, 'önerilen aralık 8 ay', recX + 8, mapY(-1) + 18, { size: 9.6, family: 'mono', weight: 600, color: B });
  // canlı zaman işaretçisi
  const mm = mod(t * 0.35, 14);
  line(ctx, mapX(mm), gy, mapX(mm), gy + gh, { color: withAlpha(A, 0.35), lw: 1.2 });
  glowDot(ctx, mapX(mm), mapY(0.1 * mm), 4, A, 10, 0.9);
  text(ctx, 'drift ≈ 0,1 mV / ay · geçmiş veri + kullanım yoğunluğu aralığı belirler', 114, 642, { size: 10.2, fontFamily: 'mono', family: 'mono', color: 'rgba(214,232,248,0.62)' });

  // Sağ: karar kuralı
  H.resultBox(ctx, 890, 222, 620, 100, 'KARAR KURALI · TOLERANS ±1,0 mV', 'hata = +0,60 mV · U = 0,46 mV', { color: A, accent: B, sub: 'ILAC G8: kural raporda açıkça belirtilir' });
  // basit kabul
  panel(ctx, 890, 336, 620, 86, { r: 14, fill: 'rgba(9,15,27,0.84)', stroke: withAlpha(G, 0.32), lw: 1.2 });
  text(ctx, 'BASİT KABUL (belirsizlik ihmal)', 912, 362, { size: 10.2, family: 'mono', weight: 700, color: G, ls: 0.7 });
  text(ctx, '|0,60| ≤ 1,00 mV  →  GEÇTİ', 912, 396, { size: 17, family: 'mono', weight: 700, color: G });
  // koruma bantlı
  panel(ctx, 890, 434, 620, 110, { r: 14, fill: 'rgba(9,15,27,0.84)', stroke: withAlpha(R, 0.34), lw: 1.2 });
  text(ctx, 'KORUMA BANTLI KABUL (guard band)', 912, 460, { size: 10.2, family: 'mono', weight: 700, color: R, ls: 0.7 });
  text(ctx, 'kabul bölgesi: T − U = 1,00 − 0,46 = 0,54 mV', 912, 484, { size: 11, family: 'mono', color: 'rgba(214,232,248,0.74)' });
  text(ctx, '|0,60| > 0,54 mV  →  BELİRSİZ / UYGUNLUK İDDİA EDİLEMEZ', 912, 516, { size: 13, family: 'mono', weight: 700, color: R });
  // ölçek çubuğu: 0..1 mV ve bölgeler
  const bx = 912, bw = 576, by = 566;
  roundRect(ctx, bx, by, bw, 18, 9); ctx.fillStyle = withAlpha(G, 0.3); ctx.fill();
  roundRect(ctx, bx + bw * 0.54, by, bw * 0.46, 18, 9); ctx.fillStyle = withAlpha(A, 0.3); ctx.fill();
  line(ctx, bx + bw * 0.54, by - 8, bx + bw * 0.54, by + 26, { color: A, lw: 2 });
  line(ctx, bx + bw, by - 8, bx + bw, by + 26, { color: R, lw: 2 });
  glowDot(ctx, bx + bw * 0.6, by + 9, 5, R, 12, 1);
  text(ctx, 'kabul', bx + bw * 0.27, by + 34, { size: 9.4, family: 'mono', weight: 600, color: G, align: 'center' });
  text(ctx, 'belirsiz bölge', bx + bw * 0.77, by + 34, { size: 9.4, family: 'mono', weight: 600, color: A, align: 'center' });
  text(ctx, 'hata 0,60 mV', bx + bw * 0.6, by - 12, { size: 9.6, family: 'mono', weight: 700, color: R, align: 'center' });
  H.readout(ctx, 890, 618, 620, 60, 'RAPOR ÖNERİSİ', 'Karar kuralını ve U’yu yaz; gerekirse daha düşük U’lu cihaz kullan', { color: B, size: 12.5 });
}

export function renderCh10(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
