// Bölüm 12 — Hukuk, Etik ve Gelecek (4 sahne)
import * as D from '../engine/draw.js';
import { PAL, drawPpi, drawWave, drawSatellite, drawBlock, pulseAlong, statCard, eqCard, panelTitle } from './eh-helpers.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand } = D;

function scene1(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Hukuki Çerçeve: Hava, Deniz, Uzay ve Spektrum', 'Spektrum fiziksel olduğu kadar hukuki bir alandır: çatışma hukuku, radyo düzenlemeleri, ulusal mevzuat ve uzay ilkeleri.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Merkez: hukuk katmanları (iç içe halkalar)
  const cx = 500, cy = 460;
  const layers = [
    { r: 214, c: violet, l: 'DIŞ UZAY', s: 'Dış Uzay Antlaşması · 1967', a: 0.18 },
    { r: 168, c: amber, l: 'RADYO SPEKTRUMU', s: 'ITU Radyo Düzenlemeleri', a: 0.22 },
    { r: 122, c: cyan, l: 'ÇATIŞMA HUKUKU', s: 'Ayırt etme · orantılılık · önlem', a: 0.26 },
    { r: 76, c: green, l: 'ULUSAL', s: 'Yasaklar ve yaptırımlar', a: 0.3 },
  ];
  ctx.save(); ctx.translate(cx, cy);
  layers.forEach((ly, i) => {
    const pulse = 0.5 + 0.5 * Math.sin(t * 0.8 - i * 0.7);
    ctx.beginPath(); ctx.arc(0, 0, ly.r, 0, TAU);
    ctx.fillStyle = withAlpha(ly.c, 0.035 + 0.03 * pulse); ctx.fill();
    ctx.strokeStyle = withAlpha(ly.c, 0.35 + 0.2 * pulse); ctx.lineWidth = 1.8; ctx.stroke();
    // dönen nokta
    const a = t * (0.18 + i * 0.05) + i * 1.7;
    D.glowDot(ctx, Math.cos(a) * ly.r, Math.sin(a) * ly.r, 3.4, ly.c, 10, 0.9);
  });
  ctx.restore();
  D.circle(ctx, cx, cy, 40, { fill: 'rgba(8,14,26,0.94)', stroke: 'rgba(255,255,255,0.3)', lw: 1.8 });
  D.text(ctx, 'HUKUK', cx, cy + 2, { size: 12, family: 'display', weight: 600, color: '#f4f8fd', align: 'center', ls: 0.8 });
  D.text(ctx, 'ÇERÇEVESİ', cx, cy + 17, { size: 8.6, family: 'mono', weight: 600, color: amber, align: 'center', ls: 1.0 });
  // etiketler
  D.tag(ctx, cx - 196, cy - 188, 'DIŞ UZAY', { color: violet, bg: 'rgba(8,14,26,0.9)', border: withAlpha(violet, 0.35), size: 8.8 });
  D.tag(ctx, cx + 40, cy - 158, 'ITU · RADYO SPEKTRUMU', { color: amber, bg: 'rgba(8,14,26,0.9)', border: withAlpha(amber, 0.35), size: 8.8 });
  D.tag(ctx, cx - 108, cy - 110, 'ÇATIŞMA HUKUKU', { color: cyan, bg: 'rgba(8,14,26,0.9)', border: withAlpha(cyan, 0.35), size: 8.8 });
  D.tag(ctx, cx - 52, cy + 54, 'ULUSAL MEVZUAT', { color: green, bg: 'rgba(8,14,26,0.9)', border: withAlpha(green, 0.35), size: 8.6 });

  // Sağ: 4 ilke kartı
  const items = [
    { t: 'ÇATIŞMA HUKUKU İLKELERİ', d: 'Ayırt etme (sivilleri koruma), orantılılık (sivil zarar askeri avantajla orantılı olmalı) ve saldırı öncesi önlemler elektronik harp eylemlerini de kapsar.', c: cyan },
    { t: 'RADYO SPEKTRUMU · ITU', d: 'Radyo Düzenlemeleri zararlı girişimi yasaklar; havacılık, denizcilik ve acil hizmetlere koruma sağlar. Barış zamanında GPS karıştırmak birçok ülkede suçtur.', c: amber },
    { t: 'UZAY VE HAVA SAHASI', d: 'Dış Uzay Antlaşması askeri kullanımı sınırlayan ilkeler içerir; Chicago Sözleşmesi sivil havacılık güvenliğini korur.', c: violet },
    { t: 'KAPSAM NOTU', d: 'Bu ders hukuki tavsiye değildir; kavramsal bir çerçeve ve farkındalık sunar. Uluslararası metinlerin yorumu bağlama göre değişir.', c: green },
  ];
  items.forEach((it, i) => {
    const a2 = appear(u, 0.06 + i * 0.09, 0.1);
    const x = 800, y = 184 + i * 118, w = 730, h = 104;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(it.c, 0.3), r: 15, alpha: a2 });
    D.roundRect(ctx, x + 14, y + 16, 4, h - 32, 2); ctx.fillStyle = withAlpha(it.c, a2); ctx.fill();
    D.text(ctx, it.t, x + 30, y + 28, { size: 10.2, family: 'mono', weight: 600, color: it.c, ls: 0.7, alpha: a2 });
    D.paragraph(ctx, it.d, x + 30, y + 52, w - 52, { size: 10.4, weight: 500, color: 'rgba(228,238,251,0.8)', lh: 1.45, maxLines: 3, alpha: a2 });
  });

  // Alt şerit: sivil koruma vurgusu
  D.panel(ctx, 70, 716, 1460, 58, { fill: 'rgba(255,179,71,0.07)', stroke: withAlpha(amber, 0.26), r: 13, alpha: appear(u, 0.45, 0.1) });
  D.text(ctx, 'Temel ilke: spektrum paylaşılan bir kaynaktır — sivil havacılık, denizcilik, acil iletişim ve GNSS hizmetleri korunmalıdır.', 800, 750, { size: 10.8, family: 'mono', color: 'rgba(236,244,254,0.84)', align: 'center', alpha: appear(u, 0.45, 0.1) });

  // Alt sol: ulusal yasak örneği
  D.panel(ctx, 70, 184, 380, 190, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(red, 0.26), r: 16, alpha: al });
  D.text(ctx, 'BARIŞ ZAMANI GİRİŞİM', 92, 214, { size: 10, family: 'mono', weight: 600, color: red, ls: 0.8 });
  D.paragraph(ctx, 'İzinsiz yayın yapmak yalnızca spektrumu kirletmez; uçak seyrüseferini bozan bir karıştırıcı ağır cezai sorumluluk doğurabilir.', 92, 240, 336, { size: 11, weight: 500, color: 'rgba(228,238,251,0.8)', lh: 1.48, maxLines: 4 });
  D.text(ctx, 'Zararlı girişim = yasak', 92, 352, { size: 10.4, family: 'mono', weight: 600, color: red });
  void red;
}

function scene2(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Etik, Sorumluluk ve Farkındalık', 'Aynı anten ve alıcı hem eğitim hem saldırı için kullanılabilir; sorumluluk kullanım bağlamında başlar.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);

  // Sol sütun: kapsam uyarısı + 4 ilke kartı
  const Wx = 70, Wy = 184, Ww = 400, Wh = 150;
  D.panel(ctx, Wx, Wy, Ww, Wh, { fill: 'rgba(255,93,115,0.08)', stroke: withAlpha(red, 0.4), r: 16, alpha: al });
  D.text(ctx, 'KAPSAM UYARISI', Wx + 18, Wy + 27, { size: 10.4, family: 'mono', weight: 600, color: red, ls: 0.95 });
  D.paragraph(ctx, 'Bu ders yalnızca açık literatür, eğitim ve farkındalık içindir. Operasyonel parametre, gerçek tehdit kütüphanesi veya uygulama tarifi yoktur; lablar kurgusal modellerle çalışır.', Wx + 18, Wy + 52, Ww - 36, { size: 10.4, weight: 500, color: 'rgba(236,244,254,0.84)', lh: 1.42, maxLines: 4, alpha: al });
  const cards = [
    { l: 'ÇİFT KULLANIM', v: 'bağlam belirler', s: 'Aynı teknoloji eğitim, savunma veya saldırıda kullanılabilir', c: cyan },
    { l: 'SİVİL ZARAR', v: 'doğrudan yansır', s: 'Yanlış hedeflenmiş girişim hastane ve acil servisi kesebilir', c: red },
    { l: 'SORUMLU PAYLAŞIM', v: 'sınır + şeffaflık', s: 'Eğitim içeriği operasyonel tarife dönüşmemeli', c: amber },
    { l: 'AÇIK KAYNAK', v: 'öğren + doğrula', s: 'Kaynaklı bilgi, güvenli deney ve etik sorumluluk birlikte', c: green },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.12 + i * 0.08, 0.1);
    const y = 350 + i * 92;
    D.panel(ctx, 70, y, 400, 82, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(cd.c, 0.28), r: 13, alpha: a2 });
    D.roundRect(ctx, 82, y + 13, 4, 56, 2); ctx.fillStyle = withAlpha(cd.c, a2); ctx.fill();
    D.text(ctx, cd.l, 98, y + 22, { size: 8.8, family: 'mono', weight: 600, color: cd.c, ls: 0.6, alpha: a2 });
    D.text(ctx, cd.v, 98, y + 44, { size: 15.5, family: 'display', weight: 600, color: '#f4f8fd', alpha: a2 });
    D.text(ctx, cd.s, 98, y + 66, { size: 9.2, family: 'mono', color: 'rgba(214,228,247,0.64)', alpha: a2, maxWidth: 356 });
  });

  // Sağ: paydaş halkası
  const Px = 490, Py = 184, Pw = 1040, Ph = 532;
  D.panel(ctx, Px, Py, Pw, Ph, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'SPEKTRUMUN ORTAK PAYDAŞLARI · GİRİŞİM HERKESİ ETKİLER', Px + 22, Py + 27, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 0.9 });
  const cx = Px + Pw / 2, cy = Py + 276;
  ctx.save(); ctx.translate(cx, cy);
  for (let k = 0; k < 3; k++) {
    const ph = mod(t * 0.28 + k / 3, 1);
    ctx.beginPath(); ctx.arc(0, 0, 42 + ph * 128, 0, TAU);
    ctx.strokeStyle = withAlpha(k % 2 ? amber : cyan, (1 - ph) * 0.24); ctx.lineWidth = 1.8; ctx.stroke();
  }
  ctx.restore();
  D.circle(ctx, cx, cy, 68, { fill: 'rgba(8,14,26,0.94)', stroke: withAlpha(amber, 0.58), lw: 2 });
  D.text(ctx, 'SPEKTRUM', cx, cy - 6, { size: 17, family: 'display', weight: 600, color: amber, align: 'center' });
  D.text(ctx, 'ORTAK KAYNAK', cx, cy + 14, { size: 8.8, family: 'mono', weight: 600, color: 'rgba(236,244,254,0.72)', align: 'center', ls: 0.7 });
  const stakeholders = [
    { l: 'HAVACILIK', s: 'seyrüsefer + GNSS', a: -90, c: cyan },
    { l: 'DENİZCİLİK', s: 'AIS · seyir', a: -30, c: green },
    { l: 'HASTANE', s: 'kablosuz izleme', a: 30, c: violet },
    { l: 'ACİL SERVİS', s: 'telsiz + zaman', a: 90, c: red },
    { l: 'SAVUNMA', s: 'sınırlı yetki', a: 150, c: amber },
    { l: 'BİLİM / RADYO', s: 'rastgele dinleme', a: 210, c: '#ff9db0' },
  ];
  stakeholders.forEach((st, i) => {
    const rad = (st.a * Math.PI) / 180;
    const x = cx + Math.cos(rad) * 372, y = cy + Math.sin(rad) * 186;
    const w = 208, h = 68;
    const boxX = x - w / 2, boxY = y - h / 2;
    const a2 = appear(u, 0.05 + i * 0.07, 0.1);
    D.line(ctx, cx + Math.cos(rad) * 72, cy + Math.sin(rad) * 72, x - Math.cos(rad) * 88, y - Math.sin(rad) * 42, { color: withAlpha(st.c, 0.17), lw: 1.3, dash: [4, 5] });
    D.glowDot(ctx, cx + Math.cos(rad) * 74, cy + Math.sin(rad) * 74, 3, st.c, 8, 0.8);
    const ph = mod(t * 0.4 + i / 6, 1);
    D.glowDot(ctx, lerp(cx + Math.cos(rad) * 76, x - Math.cos(rad) * 88, ph), lerp(cy + Math.sin(rad) * 74, y - Math.sin(rad) * 42, ph), 2.2, st.c, 8, 0.65 * Math.min(1, ph * 7, (1 - ph) * 5));
    D.panel(ctx, boxX, boxY, w, h, { fill: 'rgba(8,14,26,0.86)', stroke: withAlpha(st.c, 0.36), r: 13, alpha: a2 });
    D.text(ctx, st.l, boxX + 16, boxY + 28, { size: 10.4, family: 'mono', weight: 600, color: st.c, ls: 0.6, alpha: a2 });
    D.text(ctx, st.s, boxX + 16, boxY + 48, { size: 9.4, family: 'mono', color: 'rgba(214,228,247,0.66)', alpha: a2 });
  });
  D.text(ctx, 'Tek bir girişim aynı anda birden çok sivil hizmeti etkileyebilir; spektrum paylaşımı sorumluluk gerektirir.', Px + Pw / 2, Py + Ph - 16, { size: 9.8, family: 'mono', color: 'rgba(214,228,247,0.66)', align: 'center' });
  void drawPpi; void drawWave; void drawSatellite;
}

function scene3(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Otonomi ve Bilişsel EH', 'Daha hızlı karar döngüsü, daha fazla açıklanabilirlik ve hesap verebilirlik ihtiyacı doğurur.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Merkez: bilişsel döngü (3 hızlı katman + insan kapısı)
  const cx = 800, cy = 432;
  // hız vs sorumluluk ekseni
  D.panel(ctx, 70, 184, 560, 470, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'BİLİŞSEL DÖNGÜ · HIZ ve DENETİM', 92, 212, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 0.9 });
  // döngü çizimi (kamera perspektifi yerine yatay akış + geri besleme)
  const steps = [
    { t: 'GÖZLE', s: 'geniş bant sensör', c: cyan },
    { t: 'ÖĞREN', s: 'model + bellek', c: violet },
    { t: 'KARAR VER', s: 'politika + yetki', c: amber },
    { t: 'UYGULA', s: 'yayın / sessizlik', c: green },
  ];
  steps.forEach((st, i) => {
    const x = 92 + i * 130, y = 288;
    const pulse = 0.5 + 0.5 * Math.sin(t * 2 - i * 1.2);
    D.roundRect(ctx, x, y, 112, 84, 13); ctx.fillStyle = withAlpha(st.c, 0.08 + 0.08 * pulse); ctx.fill(); ctx.strokeStyle = withAlpha(st.c, 0.45 + 0.2 * pulse); ctx.lineWidth = 1.6; ctx.stroke();
    D.text(ctx, st.t, x + 56, y + 34, { size: 11, family: 'mono', weight: 600, color: st.c, align: 'center' });
    D.text(ctx, st.s, x + 56, y + 54, { size: 8.4, family: 'mono', color: 'rgba(214,228,247,0.64)', align: 'center', maxWidth: 100 });
    if (i < 3) D.arrow(ctx, x + 114, y + 42, x + 128, y + 42, { color: 'rgba(220,232,247,0.4)', lw: 1.6, head: 5 });
  });
  // geri besleme oku
  D.arrow(ctx, 640, 396, 148, 396, { color: withAlpha(cyan, 0.4), lw: 1.8, head: 7, curve: 0.16, dash: [6, 5] });
  D.text(ctx, 'geri bildirim ve öğrenme', 394, 448, { size: 9.2, family: 'mono', weight: 600, color: cyan, align: 'center' });
  // insan kapısı
  D.roundRect(ctx, 260, 486, 280, 112, 15); ctx.fillStyle = withAlpha(amber, 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(amber, 0.5); ctx.lineWidth = 1.8; ctx.stroke();
  D.text(ctx, 'İNSAN DENETİM KAPISI', 400, 516, { size: 10.6, family: 'mono', weight: 600, color: amber, align: 'center', ls: 0.8 });
  D.text(ctx, 'onay · ret · manuel devralma', 400, 544, { size: 10.2, family: 'mono', color: 'rgba(232,241,253,0.82)', align: 'center' });
  const gateGlow = 0.5 + 0.5 * Math.sin(t * 2.4);
  D.glowDot(ctx, 400, 578, 3.4 + gateGlow * 1.6, amber, 12, 0.7 + 0.3 * gateGlow);
  D.text(ctx, 'Yetkili aksiyon bu kapıdan geçmeden uygulanmaz.', 92, 632, { size: 9.8, family: 'mono', color: 'rgba(214,228,247,0.62)', maxWidth: 500 });

  // Orta: radar/karar görseli (dikey grafik)
  D.panel(ctx, 660, 184, 420, 470, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(violet, 0.26), r: 18, alpha: al });
  D.text(ctx, 'KARAR HIZI vs AÇIKLANABİLİRLİK', 680, 212, { size: 10, family: 'mono', weight: 600, color: violet, ls: 0.82 });
  const gx = 700, gy = 246, gw = 350, gh = 190;
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.14)', lw: 1.2 });
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.14)', lw: 1.2 });
  D.text(ctx, 'otonomi düzeyi →', gx + gw, gy + gh + 18, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'right' });
  const Y0 = gy + gh;
  const Y = (v) => Y0 - v * gh * 0.86;
  // hız artar, açıklanabilirlik düşer (temsili eğriler)
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 60; i++) { const uu = i / 60; const xx = gx + uu * gw, yy = Y(0.12 + 0.78 * (1 - Math.exp(-uu * 3))); if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = cyan; ctx.lineWidth = 2.4; ctx.stroke(); ctx.restore();
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 60; i++) { const uu = i / 60; const xx = gx + uu * gw, yy = Y(0.86 - 0.52 * uu); if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = amber; ctx.lineWidth = 2.4; ctx.setLineDash([6, 4]); ctx.stroke(); ctx.restore();
  // insan denetimi bandı
  ctx.fillStyle = withAlpha(green, 0.07); ctx.fillRect(gx + gw * 0.34, gy, gw * 0.34, gh);
  D.text(ctx, 'denetimli otonomi bandı', gx + gw * 0.51, gy + 16, { size: 8.8, family: 'mono', weight: 600, color: green, align: 'center' });
  D.glowDot(ctx, gx + gw * (0.34 + 0.12 * (0.5 + 0.5 * Math.sin(t * 0.7))), Y(0.55), 4, green, 10, 0.9);
  D.text(ctx, 'karar hızı', gx + 8, Y(0.78) - 8, { size: 8.8, family: 'mono', weight: 600, color: cyan });
  D.text(ctx, 'açıklanabilirlik', gx + 8, Y(0.86) + 14, { size: 8.8, family: 'mono', weight: 600, color: amber });
  D.text(ctx, 'Hedef: hızı artırırken kararın gerekçesini ve insan devralmasını korumak.', 680, 620, { size: 9.8, family: 'mono', color: 'rgba(214,228,247,0.66)', maxWidth: 380 });

  // Sağ: ilkeler
  D.panel(ctx, 1104, 184, 426, 470, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(red, 0.26), r: 18, alpha: al });
  D.text(ctx, 'TASARIM İLKELERİ', 1124, 212, { size: 10.2, family: 'mono', weight: 600, color: red, ls: 0.85 });
  const principles = [
    ['Açıklanabilirlik', 'Kararın girdileri ve gerekçesi kaydedilir.'],
    ['Belirsizlikte ret', 'Model emin değilse “bilinmiyor” der.'],
    ['Yetki sınırı', 'Hangi aksiyonun otonom olduğu yazılıdır.'],
    ['Güvenli geri çekilme', 'Tek tuşla manuel devralma mümkündür.'],
    ['Test & doğrulama', 'Dağılım dışı senaryolar önceden sınanır.'],
  ];
  principles.forEach(([k, v], i) => {
    const yy = 250 + i * 74;
    D.circle(ctx, 1138, yy - 4, 5, { fill: withAlpha([cyan, violet, amber, green, red][i], 0.3), stroke: [cyan, violet, amber, green, red][i], lw: 1.5 });
    D.text(ctx, k, 1156, yy, { size: 10.4, family: 'mono', weight: 600, color: [cyan, violet, amber, green, red][i] });
    D.text(ctx, v, 1156, yy + 19, { size: 9.6, family: 'mono', color: 'rgba(214,228,247,0.66)', maxWidth: 350 });
  });

  // Alt şerit: sonuç
  D.panel(ctx, 660, 674, 870, 60, { fill: 'rgba(8,14,26,0.74)', stroke: withAlpha(amber, 0.24), r: 13, alpha: appear(u, 0.4, 0.1) });
  D.text(ctx, 'Otonom sistemin yapabileceklerini ve yapamayacaklarını tasarımda yazmak, sonradan hata ayıklamaktan güvenlidir.', 1095, 710, { size: 10.6, family: 'mono', color: 'rgba(232,241,253,0.82)', align: 'center', alpha: appear(u, 0.4, 0.1) });
  void violet; void drawBlock; void pulseAlong; void eqCard;
}

function scene4(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Gelecek ve Kapanış: Spektrumu Korumak', 'Gelecek daha geniş bant, daha çevik sensör ve daha fazla paylaşım demek; koruma teknik, hukuki ve etik katmanların işi.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol üst: gelecek trendleri
  const trends = [
    { t: 'GENİŞ BANT & SAYISAL RF', s: 'Yazılım tanımlı radyolar, hızlı ADC/DAC ve esnek dalga biçimleri', c: cyan },
    { t: 'BİLİŞSEL VE İŞBİRLİKÇİ', s: 'Çoklu sensör, ortak spektrum resmi ve insan denetimli öğrenme', c: violet },
    { t: 'DAYANIKLI PNT', s: 'Çoklu GNSS, yerel zaman kaynakları, bütünlük denetimi ve yedekler', c: green },
    { t: 'SPEKTRUM PAYLAŞIMI', s: 'Dinamik erişim, girişim yönetimi ve sivil-askeri koordinasyon', c: amber },
  ];
  trends.forEach((tr, i) => {
    const a2 = appear(u, 0.05 + i * 0.09, 0.1);
    const x = 70 + (i % 2) * 370, y = 184 + Math.floor(i / 2) * 168, w = 350, h = 148;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(tr.c, 0.3), r: 16, alpha: a2 });
    D.text(ctx, tr.t, x + 18, y + 30, { size: 10.2, family: 'mono', weight: 600, color: tr.c, ls: 0.65, alpha: a2, maxWidth: w - 36 });
    D.text(ctx, tr.s, x + 18, y + 58, { size: 10.4, family: 'mono', color: 'rgba(228,238,251,0.8)', maxWidth: w - 36, alpha: a2 });
    // mini animasyon
    if (i === 0) { for (let k = 0; k < 8; k++) { const hh = 8 + 22 * Math.abs(Math.sin(k * 1.7 + t * 2)); D.roundRect(ctx, x + 20 + k * 38, y + h - 22 - hh, 22, hh, 4); ctx.fillStyle = withAlpha(cyan, 0.5); ctx.fill(); } }
    else if (i === 1) { for (let k = 0; k < 3; k++) { const ph = mod(t * 0.5 + k / 3, 1); D.circle(ctx, x + w - 70, y + h - 48, 8 + ph * 38, { stroke: withAlpha(violet, (1 - ph) * 0.5), lw: 1.4 }); } D.glowDot(ctx, x + w - 70, y + h - 48, 3, violet, 8, 0.9); }
    else if (i === 2) { for (let k = 0; k < 4; k++) D.circle(ctx, x + 36 + k * 46, y + h - 34, 8, { fill: withAlpha(green, 0.22), stroke: withAlpha(green, 0.65), lw: 1.4 }); const ph = mod(t * 0.6, 1); D.line(ctx, x + 36, y + h - 34, x + 36 + ph * 138, y + h - 34, { color: withAlpha(green, 0.5), lw: 1.4 }); }
    else { for (let k = 0; k < 5; k++) { const ph = mod(t * 0.4 + k / 5, 1); D.circle(ctx, x + 40 + ph * (w - 80), y + h - 34, 5 + 2 * Math.sin(t * 2 + k), { fill: withAlpha(amber, 0.22), stroke: withAlpha(amber, 0.6), lw: 1.3 }); } }
  });

  // Sağ: ders haritası hatırlatması (orbital çipler)
  const Rx = 840, Ry = 184, Rw = 690, Rh = 460;
  D.panel(ctx, Rx, Ry, Rw, Rh, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'YOLCULUĞUN HARİTASI · 13 BÖLÜM', Rx + 22, Ry + 27, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 0.9 });
  const cx = Rx + Rw / 2, cy = Ry + 246;
  // merkezde spektrum halkası
  for (let k = 0; k < 3; k++) {
    ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, 220 + k * 26, 92 + k * 12, -0.25, 0, TAU);
    ctx.strokeStyle = withAlpha([cyan, amber, violet][k], 0.18); ctx.lineWidth = 1.4; ctx.setLineDash([6, 8]); ctx.stroke(); ctx.restore();
  }
  D.circle(ctx, cx, cy, 68, { fill: 'rgba(8,14,26,0.94)', stroke: withAlpha(amber, 0.55), lw: 2 });
  D.text(ctx, 'SPEKTRUM', cx, cy - 8, { size: 17, family: 'display', weight: 600, color: amber, align: 'center' });
  D.text(ctx, 'EĞİTİM & FARKINDALIK', cx, cy + 14, { size: 8.4, family: 'mono', weight: 600, color: 'rgba(236,244,254,0.72)', align: 'center', ls: 0.6 });
  // 13 bölüm çipi yörüngede
  const topics = ['00 EH nedir?', '01 ESM/ELINT', '02 Radar denklemi', '03 Karıştırma', '04 DRFM', '05 Chaff/flare', '06 Frekans/zaman', '07 Uzay/polarizasyon', '08 TDOA/FDOA', '09 Tanıma', '10 Simülasyon', '11 Platformlar', '12 Hukuk/etik'];
  const colors = [cyan, amber, red, violet, green];
  topics.forEach((tp, i) => {
    const a = (i / topics.length) * TAU + t * 0.06;
    const radX = 236, radY = 102;
    const x = cx + Math.cos(a) * radX, y = cy + Math.sin(a) * radY * 0.92;
    const col = colors[i % colors.length];
    D.line(ctx, cx + Math.cos(a) * 70, cy + Math.sin(a) * 30, x, y, { color: withAlpha(col, 0.12), lw: 1.2 });
    D.roundRect(ctx, x - 62, y - 14, 124, 28, 8); ctx.fillStyle = 'rgba(8,14,26,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha(col, 0.4); ctx.lineWidth = 1.2; ctx.stroke();
    D.text(ctx, tp, x, y + 4, { size: 8.4, family: 'mono', weight: 600, color: col, align: 'center' });
    const ph = mod(t * 0.25 + i / 13, 1);
    D.glowDot(ctx, cx + Math.cos(a) * 70 + (x - cx - Math.cos(a) * 70) * ph, cy + Math.sin(a) * 30 + (y - cy - Math.sin(a) * 30) * ph, 2, col, 7, 0.6);
  });

  // Alt: kapanış mesajı
  D.panel(ctx, 70, 664, 1460, 70, { fill: 'rgba(255,179,71,0.07)', stroke: withAlpha(amber, 0.28), r: 14, alpha: appear(u, 0.4, 0.1) });
  D.text(ctx, 'Spektrum paylaşılan bir kaynaktır. Onu korumak için teknik bilgi, hukuki çerçeve ve etik sorumluluk birlikte gerekir.', 800, 695, { size: 12.4, family: 'display', weight: 600, color: '#f6f9fe', align: 'center', alpha: appear(u, 0.4, 0.1) });
  D.text(ctx, 'Bu ders yalnızca eğitim ve farkındalık içindir · laboratuvarlarda denklemleri kurcalayın, sınırları unutmayın.', 800, 718, { size: 9.8, family: 'mono', color: 'rgba(214,228,247,0.66)', align: 'center', alpha: appear(u, 0.4, 0.1) });
  void red; void drawPpi; void drawWave; void drawSatellite;
}

export function renderCh12(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
