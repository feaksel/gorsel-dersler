// Bölüm 00 — Ölçmenin Felsefesi (3 sahne)
import * as D from '../engine/draw.js';
import * as H from '../engine/hud.js';

const { TAU, clamp, lerp, mod, withAlpha, text, circle, line, roundRect, panel, glowDot, arrow } = D;
const { amber: A, cyan: B, green: G, red: R, violet: V, white, dim } = H.C;

function scene1(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Ölçmek Nedir?', 'Bir ölçüm; sensör, koşullama, örnekleme ve yorumdan geçen bir zincirdir. Sonuç sayı, birim ve belirsizlik ister.');

  const blocks = [
    { t: 'FİZİKSEL BÜYÜKLÜK', s: 'sıcaklık · gerilim', c: A },
    { t: 'DÖNÜŞTÜRÜCÜ', s: 'sensör / transdüser', c: B },
    { t: 'SİNYAL KOŞULLAMA', s: 'yükselt · süz · koru', c: V },
    { t: 'ÖRNEKLEME (ADC)', s: 'örnekle · kuantize et', c: G },
    { t: 'YORUM / SAYI', s: '10,000 V ± belirsizlik', c: A },
  ];
  const bw = 244, gap = 44, x0 = 90, by = 236, bh = 100;
  blocks.forEach((b, i) => {
    const x = x0 + i * (bw + gap);
    const active = 0.35 + 0.55 * Math.pow(Math.max(0, Math.sin(t * 1.6 - i * 0.7)), 2);
    H.block(ctx, x, by, bw, bh, b.t, b.s, { color: b.c, active, titleSize: 13.5 });
    if (i < blocks.length - 1) {
      H.flow(ctx, x + bw + 4, by + bh / 2, x + bw + gap - 4, by + bh / 2, t, { color: B, speed: 0.5, dots: 2, lw: 1.8 });
    }
  });

  // Alt sol: sinyalin örneklenmesi paneli
  const sc = H.screen(ctx, 90, 388, 750, 292, { label: 'ÖLÇÜM ZİNCİRİ', sub: 'analog → örneklenmiş → sayısal', color: B });
  const cy = sc.y + sc.h * 0.52;
  // analog iz
  H.trace(ctx, sc, (x) => Math.sin(TAU * (x * 2.2 - t * 0.22)) * 0.72 + 0.08 * Math.sin(TAU * (x * 17 - t * 1.7)), { color: B, lw: 2.4, amp: sc.h * 0.3 });
  // örnekleme noktaları (akan faz)
  for (let i = 0; i < 22; i++) {
    const x = (i + 0.5) / 22;
    const v = Math.sin(TAU * (x * 2.2 - t * 0.22)) * 0.72;
    const px = sc.x + x * sc.w, py = cy - v * sc.h * 0.3;
    const hot = Math.abs(((t * 0.55) % 1) - x) < 0.045;
    circle(ctx, px, py, hot ? 4.4 : 2.6, { fill: hot ? A : withAlpha(A, 0.72) });
    if (hot) line(ctx, px, py, px, sc.y + sc.h - 8, { color: withAlpha(A, 0.35), lw: 1, dash: [3, 4] });
  }
  text(ctx, 'analog gerilim', sc.x + 12, sc.y + 18, { size: 9.5, family: 'mono', color: withAlpha(B, 0.75) });
  text(ctx, 'örnekler', sc.x + 12, sc.y + sc.h - 10, { size: 9.5, family: 'mono', color: withAlpha(A, 0.75) });

  // Alt sağ: sayı + birim + belirsizlik
  const rx = 880;
  H.readout(ctx, rx, 388, 200, 88, 'SAYI'.replace('SAYI', 'ÖLÇÜLEN DEĞER'), '10,000', { color: A, sub: 'V', size: 25 });
  H.readout(ctx, rx + 212, 388, 138, 88, 'BİRİM', 'V', { color: B, sub: 'volt', size: 25 });
  H.readout(ctx, rx + 362, 388, 278, 88, 'BELİRSİZLİK (k=2)', '± 0,004 V', { color: G, sub: 'genişletilmiş', size: 22 });
  H.resultBox(ctx, rx, 492, 640, 96, 'DOĞRU BİÇİM', '10,000 V ± 0,004 V', { color: A, accent: B, sub: 'sayı · birim · belirsizlik birlikte yazılır' });
  const live = 10.0 + 0.0016 * Math.sin(t * 2.3) + 0.0007 * Math.sin(t * 5.1);
  H.readout(ctx, rx, 604, 640, 76, 'CANLI OKUMA · 6,5 HANE', `${live.toLocaleString('tr-TR', { minimumFractionDigits: 5, maximumFractionDigits: 5 })} V`, { color: B, sub: 'gürültü + niceleme ile hafifçe salınır', size: 22 });

  // alt dekoratif akış
  for (let i = 0; i < 5; i++) {
    const s = mod(t * 0.15 + i / 5, 1);
    glowDot(ctx, 100 + s * 700, 690 - 6 * Math.sin(s * Math.PI), 2.2, withAlpha(B, 0.7), 8, 0.5 * Math.sin(s * Math.PI));
  }
}

function scene2(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Doğruluk mu, Kesinlik mi?', 'Doğruluk gerçek değere yakınlık, kesinlik ise tekrarlanabilirliktir. Sistematik sapma düzeltilebilir; rastgele hata istatistikle azalır.');

  // İki hedef tahtası
  const boards = [
    { cx: 260, cy: 392, title: 'CİHAZ A', sub: 'kesin ama sapmalı', bias: [34, -18], spread: 7, color: R },
    { cx: 600, cy: 392, title: 'CİHAZ B', sub: 'doğru ama gürültülü', bias: [0, 0], spread: 62, color: B },
  ];
  boards.forEach((bd, bi) => {
    const R0 = 126;
    circle(ctx, bd.cx, bd.cy, R0, { fill: 'rgba(8,14,25,0.84)', stroke: 'rgba(255,255,255,0.14)', lw: 1.4 });
    [1, 0.66, 0.33].forEach((k, i) => circle(ctx, bd.cx, bd.cy, R0 * k, { stroke: withAlpha(i === 2 ? A : '#ffffff', i === 2 ? 0.5 : 0.14), lw: i === 2 ? 1.6 : 1 }));
    circle(ctx, bd.cx, bd.cy, 4, { fill: A });
    // atış noktaları
    for (let i = 0; i < 26; i++) {
      const ph = t * 0.25 + i * 1.93 + bi;
      const jx = bd.spread * (Math.sin(ph * 1.1 + i) * 0.6 + (D.rand(i * 3.1 + bi * 7) - 0.5) * 0.6);
      const jy = bd.spread * (Math.cos(ph * 0.9 + i * 1.7) * 0.6 + (D.rand(i * 5.7 + bi * 2) - 0.5) * 0.6);
      const px = bd.cx + bd.bias[0] + jx, py = bd.cy + bd.bias[1] + jy;
      circle(ctx, px, py, 3.2, { fill: withAlpha(bd.color, 0.72) });
    }
    // ortalama işareti
    const mx = bd.cx + bd.bias[0], my = bd.cy + bd.bias[1];
    circle(ctx, mx, my, 9, { stroke: bd.color, lw: 2 });
    line(ctx, mx - 13, my, mx + 13, my, { color: bd.color, lw: 1.6 });
    line(ctx, mx, my - 13, mx, my + 13, { color: bd.color, lw: 1.6 });
    text(ctx, bd.title, bd.cx, bd.cy + R0 + 32, { size: 16, family: 'display', weight: 600, color: white, align: 'center' });
    text(ctx, bd.sub, bd.cx, bd.cy + R0 + 54, { size: 11, family: 'mono', weight: 500, color: withAlpha(bd.color, 0.85), align: 'center' });
  });
  H.chip(ctx, 124, 214, 'GERÇEK DEĞER = 10,000 V', { color: A });
  H.chip(ctx, 860, 214, '26 ÖLÇÜM · 10,000 V REFERANS', { color: B });

  // Sağ panel: sayı doğrusu ve dağılım
  const px = 860, py = 242, pw = 660, ph = 448;
  panel(ctx, px, py, pw, ph, { r: 16, fill: 'rgba(9,15,27,0.82)', stroke: 'rgba(255,255,255,0.11)', lw: 1.3 });
  text(ctx, 'OKUMALAR (V)', px + 18, py + 24, { size: 10, family: 'mono', weight: 700, color: A, ls: 1 });
  // eksen: 9.90 .. 10.12
  const mapX = (v) => px + 44 + ((v - 9.88) / 0.26) * (pw - 88);
  const trueX = mapX(10.0);
  line(ctx, px + 44, py + 250, px + pw - 44, py + 250, { color: 'rgba(255,255,255,0.22)', lw: 1.5 });
  [9.9, 9.95, 10.0, 10.05, 10.1].forEach((v) => {
    const gx = mapX(v);
    line(ctx, gx, py + 244, gx, py + 256, { color: 'rgba(255,255,255,0.35)', lw: 1.2 });
    text(ctx, v.toFixed(2), gx, py + 276, { size: 10, family: 'mono', color: 'rgba(206,226,246,0.58)', align: 'center' });
  });
  line(ctx, trueX, py + 62, trueX, py + 236, { color: withAlpha(G, 0.7), lw: 1.8, dash: [5, 5] });
  text(ctx, 'gerçek 10,000', trueX, py + 52, { size: 10, family: 'mono', weight: 600, color: G, align: 'center' });

  // Cihaz A noktaları (dar bant, 10.050 civarı) ve Cihaz B (geniş, 10.00 civarı)
  for (let i = 0; i < 12; i++) {
    const vA = 10.050 + 0.0035 * Math.sin(t * 1.8 + i * 1.3) + (D.rand(i * 2.1) - 0.5) * 0.004;
    const yA = py + 88 + (i % 4) * 26;
    circle(ctx, mapX(vA), yA, 4, { fill: withAlpha(R, 0.85) });
    const vB = 10.0 + 0.07 * Math.sin(t * 1.1 + i * 2.2) * (0.6 + 0.4 * Math.sin(i * 1.7));
    const yB = py + 130 + (i % 3) * 28 + 30;
    circle(ctx, mapX(vB), yB, 4, { fill: withAlpha(B, 0.82) });
  }
  line(ctx, mapX(10.050), py + 72, mapX(10.050), py + 236, { color: withAlpha(R, 0.6), lw: 1.5 });
  text(ctx, 'A ort. 10,050', mapX(10.050), py + 326, { size: 10.5, family: 'mono', weight: 600, color: R, align: 'center' });

  // Alt okuma kartları
  const cards = [
    { x: 860, l: 'CİHAZ A · HATA', v: '+0,050 V', s: '+%0,50 · sistematik sapma', c: R },
    { x: 1086, l: 'CİHAZ B · SAÇILIM', v: '≈ ±0,08 V', s: 'ortalama 10,000 V', c: B },
    { x: 1312, l: 'HATA TANIMI', v: 'ölçüm − gerçek', s: 'sistematik + rastgele', c: A },
  ];
  cards.forEach((c) => H.readout(ctx, c.x, 592, 208, 98, c.l, c.v, { color: c.c, sub: c.s, size: 17 }));

  // akış vurgusu
  const sweep = mod(t * 0.18, 1);
  glowDot(ctx, px + 44 + sweep * (pw - 88), py + 352, 2.6, withAlpha(A, 0.7), 10, Math.sin(sweep * Math.PI));
}

function scene3(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Hata, Kalibrasyon ve İzlenebilirlik', 'Kalibrasyon bir karşılaştırmadır; izlenebilirlik ise sonucu SI birimlerine bağlayan kesintisiz belge zinciridir.');

  // Sol: tarihsel fotoğraf
  H.photo(ctx, 'img/history/galvanometer.webp', 90, 232, 330, 250, {
    badge: 'ARŞİV · 19. yy', caption: 'Hareketli bobinli galvanometre', credit: 'Wellcome · CC BY 4.0', t, accent: A,
  });
  H.readout(ctx, 90, 498, 330, 100, 'REFERANS', '10,000 00 V', { color: A, sub: 'izlenebilir kalibrasyon standardı', size: 22 });
  H.chip(ctx, 90, 616, 'FOTO: WIKIMEDIA COMMONS · CC BY 4.0', { color: B, size: 9.2 });

  // Sağ: dikey izlenebilirlik zinciri
  const chain = [
    { t: 'SI TEMEL BİRİMLERİ', s: 'volt · ohm · saniye', c: A },
    { t: 'ULUSAL METROLOJİ ENSTİTÜSÜ', s: 'ulusal referanslar', c: B },
    { t: 'AKREDİTE KALİBRASYON LAB.', s: 'ISO/IEC 17025 · sertifika + U', c: V },
    { t: 'ÇALIŞMA STANDARDI', s: 'masa üstü referans', c: G },
    { t: 'ÖLÇÜ ALETİ (DUT)', s: 'okuma + düzeltme', c: A },
  ];
  const cx0 = 466, cw = 360, ch = 58;
  chain.forEach((n, i) => {
    const y = 202 + i * 78;
    const act = 0.3 + 0.65 * Math.pow(Math.max(0, Math.sin(t * 1.5 - i * 0.62)), 2);
    H.block(ctx, cx0, y, cw, ch, n.t, n.s, { color: n.c, active: act, titleSize: 12.4 });
    if (i < chain.length - 1) H.flow(ctx, cx0 + cw / 2, y + ch + 2, cx0 + cw / 2, y + ch + 19, t, { color: n.c, speed: 0.5, dots: 1, lw: 1.5 });
  });

  // Sağ alt: karşılaştırma ve düzeltme
  const rx = 880, ry = 202, rw = 640, rh = 306;
  panel(ctx, rx, ry, rw, rh, { r: 16, fill: 'rgba(9,15,27,0.84)', stroke: 'rgba(255,255,255,0.11)', lw: 1.3 });
  text(ctx, 'KARŞILAŞTIRMA · DÜZELTME', rx + 18, ry + 24, { size: 10, family: 'mono', weight: 700, color: A, ls: 1 });
  const rows = [
    { l: 'Referans gerilim', v: 10.000, c: G },
    { l: 'Ham okuma', v: 10.120 + 0.012 * Math.sin(t * 1.3), c: R },
    { l: 'Düzeltme', v: -0.120, c: B },
    { l: 'Düzeltilmiş sonuç', v: 10.000, c: A },
  ];
  rows.forEach((r, i) => {
    const yy = ry + 58 + i * 56;
    text(ctx, r.l, rx + 22, yy, { size: 12.5, family: 'body', weight: 600, color: 'rgba(224,236,250,0.8)' });
    const barX = rx + 210, barW = 300;
    roundRect(ctx, barX, yy - 12, barW, 16, 8); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    const frac = clamp((r.v - 9.86) / 0.28, 0, 1);
    const g = ctx.createLinearGradient(barX, 0, barX + barW, 0);
    g.addColorStop(0, withAlpha(r.c, 0.55)); g.addColorStop(1, withAlpha(r.c, 0.95));
    roundRect(ctx, barX, yy - 12, Math.max(8, barW * frac), 16, 8); ctx.fillStyle = g; ctx.fill();
    text(ctx, `${r.v >= 0 ? '' : '−'}${Math.abs(r.v).toLocaleString('tr-TR', { minimumFractionDigits: 3, maximumFractionDigits: 3 })} V`, rx + rw - 20, yy + 1, { size: 15, family: 'mono', weight: 700, color: r.c, align: 'right' });
    if (i === 1) {
      const hx = barX + barW * frac;
      circle(ctx, hx, yy - 4, 5, { fill: A, alpha: 0.9 });
    }
  });
  // düzeltme oku
  D.arrow(ctx, rx + 272, ry + 174, rx + 402, ry + 174, { color: withAlpha(B, 0.7), lw: 1.8, head: 8, curve: -0.25 });

  H.resultBox(ctx, 880, 526, 310, 88, 'HAM HATA', '+120 mV  (+%1,20)', { color: R, accent: B, sub: '10,120 V − 10,000 V' });
  H.resultBox(ctx, 1210, 526, 310, 88, 'DÜZELTİLMİŞ', '10,000 V ± 0,004 V', { color: A, accent: G, sub: 'düzeltme + belirsizlik birlikte' });

  // alt akan noktalar
  for (let i = 0; i < 4; i++) {
    const s = mod(t * 0.2 + i / 4, 1);
    glowDot(ctx, 470 + s * 630, 654, 2.4, withAlpha(A, 0.6), 10, Math.sin(s * Math.PI) * 0.7);
  }
}

export function renderCh00(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else scene3(E);
}
