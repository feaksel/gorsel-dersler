// Bölüm 06 — Güç ve Enerji Ölçümü (4 sahne)
import * as D from '../engine/draw.js';
import * as H from '../engine/hud.js';

const { TAU, clamp, lerp, mod, withAlpha, text, circle, line, roundRect, panel, glowDot, arrow } = D;
const { amber: A, cyan: B, green: G, red: R, violet: V, white } = H.C;

function scene1(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Güç Sensörleri: Termal ve Diyot', 'RF gücü sensörün içinde absorbe edilerek ölçülür. Termal sensör gerçek etkin güce geniş aralıkta duyarlıdır; diyot dedektör küçük sinyallerde hassastır.');

  // İki sensör paneli
  const drawSensor = (x, title, sub, color, kind) => {
    panel(ctx, x, 222, 360, 318, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: withAlpha(color, 0.32), lw: 1.4 });
    text(ctx, title, x + 20, 252, { size: 11, family: 'mono', weight: 700, color, ls: 1 });
    text(ctx, sub, x + 20, 274, { size: 10.2, family: 'mono', color: 'rgba(212,230,248,0.62)' });
    const cx = x + 180, cy = 386;
    // giriş dalgası (sensöre doğru sönümlenen halkalar)
    for (let i = 0; i < 3; i++) {
      const s = mod(t * 0.5 + i / 3, 1);
      circle(ctx, cx, cy, 44 + s * 62, { stroke: withAlpha(kind === 'thermal' ? A : B, 0.34 * (1 - s)), lw: 1.6 });
    }
    if (kind === 'thermal') {
      // termokupul: iki farklı metal + ısı
      circle(ctx, cx, cy, 50, { fill: 'rgba(30,20,10,0.75)', stroke: withAlpha(A, 0.65), lw: 2 });
      ctx.save(); ctx.strokeStyle = A; ctx.lineWidth = 2.4; ctx.beginPath();
      for (let i = 0; i <= 50; i++) { const a = (i / 50) * TAU * 2; const rr = 14 + i * 0.5; ctx.lineTo(cx + Math.cos(a) * rr * 0.62, cy + Math.sin(a) * rr * 0.62); }
      ctx.stroke(); ctx.restore();
      const heat = 0.5 + 0.5 * Math.sin(t * 2.1);
      glowDot(ctx, cx, cy, 6 + heat * 3, R, 22, 0.75);
      text(ctx, 'termokupul', cx, cy + 78, { size: 10.4, family: 'mono', weight: 600, color: A, align: 'center' });
      text(ctx, 'gerçek etkin güç', x + 20, 512, { size: 13, family: 'display', weight: 600, color: '#f4f8fd' });
      text(ctx, 'geniş dinamik aralık · yavaş yanıt', x + 20, 532, { size: 9.6, family: 'mono', color: 'rgba(206,226,246,0.55)' });
    } else {
      // diyot eğrisi
      ctx.save(); ctx.strokeStyle = B; ctx.lineWidth = 2.6; ctx.beginPath();
      ctx.moveTo(cx - 62, cy + 30); ctx.lineTo(cx - 22, cy + 30); ctx.lineTo(cx - 22, cy - 30); ctx.lineTo(cx + 22, cy - 30); ctx.lineTo(cx + 22, cy + 30); ctx.lineTo(cx + 62, cy + 30); ctx.stroke(); ctx.restore();
      line(ctx, cx - 22, cy - 30, cx - 22, cy - 52, { color: withAlpha(B, 0.5), lw: 1.4 });
      line(ctx, cx + 22, cy - 30, cx + 22, cy - 52, { color: withAlpha(B, 0.5), lw: 1.4 });
      line(ctx, cx - 22, cy - 52, cx + 22, cy - 52, { color: B, lw: 2 });
      const pulse = 0.5 + 0.5 * Math.sin(t * 2.6);
      glowDot(ctx, cx, cy - 52, 3.5 + pulse * 1.5, B, 16, 0.8);
      text(ctx, 'diyot dedektör', cx, cy + 78, { size: 10.4, family: 'mono', weight: 600, color: B, align: 'center' });
      text(ctx, 'küçük sinyalde hassas', x + 20, 512, { size: 13, family: 'display', weight: 600, color: '#f4f8fd' });
      text(ctx, 'sınırlı doğrusal aralık · hızlı', x + 20, 532, { size: 9.6, family: 'mono', color: 'rgba(206,226,246,0.55)' });
    }
  };
  drawSensor(90, 'TERMAL SENSÖR', 'ısı → gerilim', A, 'thermal');
  drawSensor(470, 'DİYOT DEDEKTÖR', 'doğrultma → gerilim', B, 'diode');

  // Sağ: güç ölçer ve dBm ↔ W
  panel(ctx, 860, 222, 650, 440, { r: 18, fill: 'rgba(9,15,27,0.88)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'GÜÇ ÖLÇER · dBm ↔ WAT', 884, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  // canlı güç göstergesi: 23 dBm civarında gezinir
  const dbm = 23 + 0.7 * Math.sin(t * 0.9) + 0.25 * Math.sin(t * 2.7);
  const w = H.wFromDbm(dbm);
  H.readout(ctx, 884, 270, 300, 110, 'ÖLÇÜLEN GÜÇ', `${H.num(dbm, 2)} dBm`, { color: A, sub: `${H.num(w * 1000, 1)} mW`, size: 30 });
  H.readout(ctx, 1198, 270, 288, 110, 'DOĞRUSAL KARŞILIĞI', H.fmtW(w), { color: B, sub: 'P(mW) = 10^(dBm/10)', size: 28 });
  // dBm ölçeği bar
  const bx = 904, bw = 560, by = 430;
  line(ctx, bx, by, bx + bw, by, { color: 'rgba(255,255,255,0.22)', lw: 1.5 });
  [-20, -10, 0, 10, 20, 30].forEach((d) => {
    const x = bx + ((d + 20) / 50) * bw;
    line(ctx, x, by - 6, x, by + 6, { color: 'rgba(255,255,255,0.32)', lw: 1.2 });
    text(ctx, `${d}`, x, by + 22, { size: 9.4, family: 'mono', color: 'rgba(206,226,246,0.55)', align: 'center' });
  });
  const mx = bx + ((clamp(dbm, -20, 30) + 20) / 50) * bw;
  line(ctx, mx, by - 28, mx, by + 8, { color: A, lw: 2.4 });
  glowDot(ctx, mx, by, 8, A, 18, 1);
  text(ctx, `${H.num(dbm, 2)} dBm`, mx, by - 40, { size: 11, family: 'mono', weight: 700, color: A, align: 'center' });
  // dönüşüm tablosu
  const rows = [
    { d: '0 dBm', w: '1 mW', c: G },
    { d: '+30 dBm', w: '1 W', c: A },
    { d: '+23 dBm', w: '≈ 200 mW', c: B },
    { d: '−10 dBm', w: '100 µW', c: V },
  ];
  rows.forEach((r, i) => {
    const x = 884 + i * 150, y = 486;
    panel(ctx, x, y, 140, 72, { r: 11, fill: 'rgba(255,255,255,0.035)', stroke: 'rgba(255,255,255,0.08)', lw: 1 });
    text(ctx, r.d, x + 12, y + 24, { size: 10.4, family: 'mono', weight: 600, color: 'rgba(214,230,248,0.68)' });
    text(ctx, r.w, x + 12, y + 52, { size: 17, family: 'mono', weight: 700, color: r.c });
  });
  text(ctx, 'Sensörün kalibrasyon faktörü ve video bant genişliği hesaba katılmalıdır.', 884, 598, { size: 11, family: 'body', color: 'rgba(214,230,248,0.66)' });
  text(ctx, 'Sıfırlama (zero) ölçüm öncesi yapılır; sıcaklık sürüklenmesi izlenir.', 884, 620, { size: 11, family: 'body', color: 'rgba(214,230,248,0.66)' });

  // alt akan enerji noktaları
  for (let i = 0; i < 4; i++) {
    const s = mod(t * 0.2 + i / 4, 1);
    glowDot(ctx, 100 + s * 400, 578, 2.6, withAlpha(A, 0.65), 8, Math.sin(s * Math.PI) * 0.7);
  }
}

function scene2(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Wattmetre, Faz ve Güç Faktörü', '230 V, 5 A ve PF 0,8 için S = 1150 VA, P = 920 W, Q = 690 var olur. Wattmetre gerilim ile akımın çarpımının zaman ortalamasını, yani gerçek gücü ölçer.');

  // Sol: fotoğraf (dikey) + okuma
  H.photo(ctx, 'img/history/power-meter.webp', 90, 222, 210, 286, {
    badge: 'GÜÇ ANALİZÖRÜ', caption: 'Metrix wattmetre', credit: 'Christiankral · CC BY 4.0', t, accent: A, alignY: 0.28,
  });
  H.readout(ctx, 90, 520, 210, 92, 'GERÇEK GÜÇ', '920 W', { color: A, sub: 'P = V·I·cos φ', size: 24 });
  H.chip(ctx, 90, 626, 'FOTO: WIKIMEDIA · CC BY 4.0', { color: B, size: 8.8 });

  // Orta: gerilim ve akım dalgaları (faz farkı 36.87°)
  const sc = H.screen(ctx, 330, 222, 640, 310, { label: 'GERİLİM VE AKIM · FAZ FARKI', sub: 'φ = 36,9° · PF = cos φ = 0,8', color: B, cols: 10, rows: 8 });
  const ph = (36.87 * Math.PI) / 180;
  H.trace(ctx, sc, (x) => Math.sin(TAU * (x * 2.5 - t * 0.28)) * 0.72, { color: A, lw: 2.8, amp: sc.h * 0.36, glow: 12 });
  H.trace(ctx, sc, (x) => Math.sin(TAU * (x * 2.5 - t * 0.28) - ph) * 0.6, { color: B, lw: 2.6, amp: sc.h * 0.36, glow: 10 });
  text(ctx, 'V(t) · 230 V rms', sc.x + 12, sc.y + 18, { size: 10, family: 'mono', weight: 600, color: A });
  text(ctx, 'I(t) · 5 A rms · φ = 36,9° geride', sc.x + 12, sc.y + 36, { size: 10, family: 'mono', weight: 600, color: B });
  // faz farkı yayı
  const ax = sc.x + sc.w * 0.25;
  const yMid = sc.y + sc.h / 2;
  ctx.save(); ctx.strokeStyle = G; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(ax, yMid, 26, -Math.PI / 2, -Math.PI / 2 + ph, false); ctx.stroke(); ctx.restore();
  text(ctx, 'φ', ax + 16, yMid - 26, { size: 12, family: 'mono', weight: 700, color: G });
  // güç dalgası (p = v·i) küçük alt iz
  text(ctx, 'P = ortalama(v·i) = 920 W', sc.x + sc.w - 12, sc.y + sc.h - 10, { size: 10.2, family: 'mono', weight: 600, color: G, align: 'right' });

  // Sağ: güç üçgeni
  panel(ctx, 990, 222, 520, 310, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'GÜÇ ÜÇGENİ', 1014, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  const ox = 1040, oy = 470;
  const px = 1040 + 380, py = 470;
  const qx = 1040 + 380 * 0.8, qy = 470 - 380 * 0.6;
  // üçgen kenarları
  const pulse = 0.94 + 0.06 * Math.sin(t * 1.5);
  line(ctx, ox, oy, px, oy, { color: A, lw: 4 });
  line(ctx, px, oy, qx, qy, { color: B, lw: 4 });
  line(ctx, ox, oy, qx, qy, { color: G, lw: 4 * pulse });
  // dik açı işareti
  line(ctx, px - 14, oy, px - 14, oy - 14, { color: 'rgba(255,255,255,0.3)', lw: 1.2 });
  line(ctx, px - 14, oy - 14, px, oy - 14, { color: 'rgba(255,255,255,0.3)', lw: 1.2 });
  text(ctx, 'P = 920 W', 1226, 496, { size: 13, family: 'mono', weight: 700, color: A, align: 'center' });
  text(ctx, 'Q = 690 var', px + 14, 440, { size: 13, family: 'mono', weight: 700, color: B });
  text(ctx, 'S = 1150 VA', (ox + qx) / 2 - 36, (oy + qy) / 2 - 16, { size: 13, family: 'mono', weight: 700, color: G, align: 'center' });
  text(ctx, 'φ = 36,9°', ox + 84, oy - 14, { size: 11, family: 'mono', weight: 600, color: G });
  // canlı akan güç noktası
  const s = mod(t * 0.3, 1);
  glowDot(ctx, lerp(ox, qx, s), lerp(oy, qy, s), 4, G, 12, Math.sin(s * Math.PI) * 0.9);

  // Alt okumalar
  const cards = [
    { l: 'GÖRÜNEN GÜÇ S', v: '1150 VA', s: 'S = V·I = 230 × 5', c: A },
    { l: 'GERÇEK GÜÇ P', v: '920 W', s: 'P = S·cos φ = 1150 × 0,8', c: G },
    { l: 'REAKTİF GÜÇ Q', v: '690 var', s: 'Q = S·sin φ = 1150 × 0,6', c: B },
    { l: 'GÜÇ FAKTÖRÜ', v: '0,80', s: 'PF = P / S = 920 / 1150', c: V },
  ];
  cards.forEach((c, i) => H.readout(ctx, 90 + i * 358, 560, 340, 96, c.l, c.v, { color: c.c, sub: c.s, size: 21 }));
  text(ctx, 'Harmonikli akımda gerçek etkin değer (True-RMS) ve doğru bant genişliği şarttır.', 90, 676, { size: 10.6, family: 'mono', color: 'rgba(214,232,248,0.6)' });
}

function scene3(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Akım Probu, Şönt ve İzolasyon', '0,01 Ω şöntten 10 A geçince 100 mV düşer ve 1 W harcanır. 100 mV/A pensli prob 10 A’de 1 V verir; şebeke ölçümünde CAT III ve izolasyon hayat kurtarır.');

  // Sol: şönt devresi
  panel(ctx, 90, 222, 720, 330, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'ŞÖNT DİRENCİ · DÖRT TELLİ KELVİN', 114, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  const ly = 390;
  line(ctx, 140, ly, 690, ly, { color: 'rgba(220,236,252,0.55)', lw: 3 });
  // şönt
  roundRect(ctx, 330, ly - 10, 150, 20, 6); ctx.fillStyle = withAlpha(A, 0.25); ctx.fill(); ctx.strokeStyle = A; ctx.lineWidth = 1.8; ctx.stroke();
  text(ctx, 'R = 0,01 Ω', 405, ly - 22, { size: 11.5, family: 'mono', weight: 700, color: A, align: 'center' });
  // akım yönü + noktalar
  arrow(ctx, 200, ly - 48, 320, ly - 48, { color: G, lw: 2.4, head: 10 });
  text(ctx, 'I = 10,0 A', 260, ly - 62, { size: 12, family: 'mono', weight: 700, color: G, align: 'center' });
  for (let i = 0; i < 8; i++) {
    const s = mod(t * 0.35 + i / 8, 1);
    glowDot(ctx, 150 + s * 530, ly, 3, G, 10, Math.sin(s * Math.PI) * 0.85);
  }
  // Kelvin gerilim uçları
  line(ctx, 345, ly + 10, 345, ly + 80, { color: B, lw: 2 });
  line(ctx, 465, ly + 10, 465, ly + 80, { color: B, lw: 2 });
  line(ctx, 345, ly + 80, 465, ly + 80, { color: B, lw: 2 });
  circle(ctx, 405, ly + 80, 5, { fill: B });
  H.chip(ctx, 405, ly + 112, 'V = I·R = 10 A × 0,01 Ω = 100 mV', { color: B, size: 10 });
  // sıcaklık/güç
  const heat = 0.5 + 0.5 * Math.sin(t * 2.2);
  glowDot(ctx, 405, ly, 3 + heat * 1.8, R, 14, 0.55);
  text(ctx, 'P = I²R = 100 × 0,01 = 1,00 W', 114, 520, { size: 11, family: 'mono', weight: 600, color: R });
  text(ctx, 'Kelvin bağlantısı, akım taşıyan tellerin gerilim düşümünü ölçümden ayırır.', 114, 542, { size: 10.2, family: 'body', color: 'rgba(214,230,248,0.64)' });

  // Sağ üst: pensli prob
  panel(ctx, 840, 222, 670, 228, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: withAlpha(B, 0.3), lw: 1.3 });
  text(ctx, 'PENSLİ AKIM PROBU · 100 mV / A', 864, 252, { size: 10.5, family: 'mono', weight: 700, color: B, ls: 1 });
  line(ctx, 884, 356, 1240, 356, { color: withAlpha(A, 0.75), lw: 5 });
  // pens
  ctx.save(); ctx.strokeStyle = B; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(1050, 356, 48, -0.95, 0.95); ctx.stroke(); ctx.restore();
  line(ctx, 1010, 310, 1010, 280, { color: B, lw: 5 });
  text(ctx, 'I = 10 A', 962, 276, { size: 11.5, family: 'mono', weight: 600, color: A });
  // akan akım
  for (let i = 0; i < 5; i++) {
    const s = mod(t * 0.4 + i / 5, 1);
    glowDot(ctx, 890 + s * 340, 356, 3.2, A, 10, Math.sin(s * Math.PI) * 0.8);
  }
  H.readout(ctx, 1270, 292, 216, 78, 'PROB ÇIKIŞI', '1,000 V', { color: B, sub: '10 A × 0,1 V/A', size: 21 });
  H.readout(ctx, 1270, 382, 216, 54, 'TRANSFER ORANI', '100 mV/A', { color: A, size: 17 });
  text(ctx, 'Teli kesmeden, izole ölçüm', 884, 424, { size: 10.4, family: 'body', color: 'rgba(214,230,248,0.65)' });

  // Sağ alt: izolasyon
  panel(ctx, 840, 468, 670, 86, { r: 16, fill: 'rgba(9,15,27,0.86)', stroke: withAlpha(R, 0.3), lw: 1.3 });
  text(ctx, 'GALVANİK İZOLASYON · CAT III 600 V', 864, 496, { size: 10.2, family: 'mono', weight: 700, color: R, ls: 0.9 });
  // bariyer
  line(ctx, 1140, 482, 1140, 540, { color: A, lw: 3, dash: [6, 5] });
  text(ctx, 'yüzen devre', 1000, 524, { size: 11, family: 'mono', weight: 600, color: A, align: 'center' });
  text(ctx, 'toprak referanslı osiloskop', 1340, 524, { size: 11, family: 'mono', weight: 600, color: B, align: 'center' });
  const zz = 0.5 + 0.5 * Math.sin(t * 3.1);
  glowDot(ctx, 1140, 512, 4 + zz * 2, R, 16, 0.8);

  // Alt kartlar
  const cards = [
    { l: 'ŞÖNT 0,01 Ω', v: '100 mV / 10 A', s: 'güç kaybı 1 W · Kelvin okuma', c: A },
    { l: 'AKIM PROBU', v: '1 V / 10 A', s: '100 mV/A · manyetik kuplaj', c: B },
    { l: 'İZOLASYON', v: 'CAT III 600 V', s: 'yüzen devrede toprak kısa devre riski', c: R },
    { l: 'GERÇEK ETKİN DEĞER', v: 'True-RMS', s: 'harmonikli akımda doğru güç', c: G },
  ];
  cards.forEach((c, i) => H.readout(ctx, 90 + i * 358, 582, 340, 98, c.l, c.v, { color: c.c, sub: c.s, size: i === 0 || i === 1 ? 19 : 20 }));
}

function scene4(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Enerji, Verim ve Bekleme Gücü', 'Enerji gücün zaman integralidir. 120 W girişten 108 W çıkış %90 verim ve 12 W kayıp demektir. 0,5 W bekleme gücü yılda 4,38 kWh tüketir.');

  // Sol: güç akışı
  panel(ctx, 90, 222, 780, 248, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'GÜÇ AKIŞI · VERİM', 114, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  H.block(ctx, 120, 296, 200, 82, 'GİRİŞ', 'Pin = 120,0 W', { color: A, active: 0.6, titleSize: 13 });
  H.block(ctx, 380, 296, 200, 82, 'DÖNÜŞTÜRÜCÜ', 'η = %90', { color: G, active: 0.6, titleSize: 12.5 });
  H.block(ctx, 640, 296, 200, 82, 'ÇIKIŞ', 'Pout = 108,0 W', { color: B, active: 0.6, titleSize: 13 });
  // akış okları
  H.flow(ctx, 324, 337, 376, 337, t, { color: A, speed: 0.5, dots: 3, lw: 2.4 });
  H.flow(ctx, 584, 337, 636, 337, t, { color: G, speed: 0.5, dots: 3, lw: 2.4 });
  // kayıp ısı oku
  arrow(ctx, 480, 382, 480, 446, { color: R, lw: 2.4, head: 10, dash: [5, 4] });
  text(ctx, 'kayıp = 12,0 W ısı', 496, 426, { size: 11.5, family: 'mono', weight: 700, color: R });
  for (let i = 0; i < 4; i++) {
    const s = mod(t * 0.35 + i / 4, 1);
    glowDot(ctx, 480 + 16 * Math.sin(s * 6 + i), 386 + s * 58, 2.6, R, 8, (1 - s) * 0.8);
  }
  text(ctx, 'η = Pout / Pin = 108 / 120 = 0,90', 120, 446, { size: 12, family: 'mono', weight: 600, color: G });

  // Sağ: verim halkası
  panel(ctx, 900, 222, 610, 248, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'VERİM', 924, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  const cx = 1050, cy = 346, rad = 78;
  circle(ctx, cx, cy, rad, { stroke: 'rgba(255,255,255,0.08)', lw: 16 });
  ctx.save(); ctx.strokeStyle = G; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.shadowColor = G; ctx.shadowBlur = 16;
  ctx.beginPath(); ctx.arc(cx, cy, rad, -Math.PI / 2, -Math.PI / 2 + TAU * 0.9); ctx.stroke(); ctx.restore();
  text(ctx, '%90', cx, cy + 10, { size: 28, family: 'mono', weight: 700, color: G, align: 'center' });
  text(ctx, '108 / 120', cx, cy + 34, { size: 10, family: 'mono', color: 'rgba(206,226,246,0.58)', align: 'center' });
  H.readout(ctx, 1180, 284, 300, 76, 'KAYIP GÜÇ', '12,0 W', { color: R, sub: '120 − 108 = 12 W · ısı', size: 21 });
  H.readout(ctx, 1180, 370, 300, 76, 'VERİM', '%90,0', { color: G, sub: 'Pout / Pin × 100', size: 21 });

  // Alt sol: enerji integrali ekranı
  const sc = H.screen(ctx, 90, 490, 780, 194, { label: 'ENERJİ = ∫ P dt', sub: '1 kWh = 3,6 MJ', color: B, cols: 10, rows: 4 });
  H.trace(ctx, sc, (x) => 0.25 + 0.42 * Math.sin(x * 2.4 + t * 0.2) * Math.sin(x * 2.4 + t * 0.2), { color: withAlpha(B, 0.75), lw: 2, amp: sc.h * 0.36, glow: 8, fill: true });
  // canlı enerji sayacı
  const kwh = 4.38 * mod(t * 0.05, 1);
  H.readout(ctx, 110, 606, 300, 62, 'ENERJİ SAYACI', `${H.num(kwh, 3)} kWh`, { color: A, size: 19 });
  text(ctx, 'alan = enerji', sc.x + sc.w - 12, sc.y + 20, { size: 9.8, family: 'mono', weight: 600, color: withAlpha(B, 0.8), align: 'right' });

  // Alt sağ: bekleme hesabı
  panel(ctx, 900, 490, 610, 194, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: withAlpha(A, 0.3), lw: 1.3 });
  text(ctx, 'BEKLEME GÜCÜ · YILLIK TÜKETİM', 924, 518, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  text(ctx, '0,5 W × 8760 saat = 4,38 kWh / yıl', 924, 558, { size: 17, family: 'mono', weight: 700, color: '#f4f8fd' });
  text(ctx, '1 kWh = 1000 W × 3600 s = 3,6 MJ', 924, 590, { size: 11.5, family: 'mono', weight: 600, color: B });
  text(ctx, 'Bekleme ve yüksüz kayıplar enerji verimliliği ölçümünün parçasıdır.', 924, 622, { size: 11, family: 'body', color: 'rgba(214,230,248,0.66)' });
  // canlı yıllık tüketim barı
  const p = 0.55 + 0.45 * Math.sin(t * 1.1);
  roundRect(ctx, 924, 646, 560, 10, 5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
  roundRect(ctx, 924, 646, 560 * (0.35 + 0.55 * p), 10, 5); ctx.fillStyle = withAlpha(A, 0.85); ctx.fill();
  // akan enerji noktaları
  for (let i = 0; i < 3; i++) {
    const s = mod(t * 0.22 + i / 3, 1);
    glowDot(ctx, 110 + s * 720, 674, 2.4, withAlpha(B, 0.7), 8, Math.sin(s * Math.PI) * 0.6);
  }
}

export function renderCh06(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
