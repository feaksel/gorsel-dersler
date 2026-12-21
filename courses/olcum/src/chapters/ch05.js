// Bölüm 05 — Ağ Analizörü (VNA) (5 sahne)
import * as D from '../engine/draw.js';
import * as H from '../engine/hud.js';

const { TAU, clamp, lerp, mod, withAlpha, text, circle, line, roundRect, panel, glowDot, arrow } = D;
const { amber: A, cyan: B, green: G, red: R, violet: V, white } = H.C;

function scene1(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('S-Parametreleri: İki Kapılı Dünya', 'VNA gelen dalgayı gönderir, yansıyan ve iletilen dalgayı ölçer. |S11| = 0,20 → 13,98 dB geri dönüş kaybı; |S21| = 0,95 → yalnızca 0,45 dB kayıp.');

  // Sol: VNA fotoğrafı ve okumalar
  H.photo(ctx, 'img/history/vna-zva40.webp', 90, 222, 390, 224, {
    badge: 'VEKTÖR AĞ ANALİZÖRÜ', caption: 'Rohde & Schwarz ZVA40', credit: 'R&S · CC BY 3.0', t, accent: A,
  });
  H.readout(ctx, 90, 462, 390, 88, '|S11| · YANSIMA', '0,20  (−13,98 dB)', { color: A, sub: 'VSWR 1,50 · 75 Ω yük', size: 19 });
  H.readout(ctx, 90, 560, 390, 88, '|S21| · İLETİM', '0,95  (−0,45 dB)', { color: B, sub: '20·log₁₀(0,95) = −0,45 dB', size: 19 });
  H.chip(ctx, 90, 664, 'GERÇEK FOTOĞRAF · WIKIMEDIA COMMONS', { color: B, size: 9 });

  // Sağ: iki kapılı akış diyagramı
  panel(ctx, 510, 222, 1000, 300, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'İKİ KAPILI AĞ · GELEN VE ÇIKAN DALGALAR', 534, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  // VNA kaynak ve alıcı
  panel(ctx, 540, 300, 150, 170, { r: 12, fill: 'rgba(11,20,34,0.95)', stroke: withAlpha(B, 0.5), lw: 1.4 });
  text(ctx, 'VNA', 615, 332, { size: 17, family: 'display', weight: 600, color: white, align: 'center' });
  text(ctx, 'kaynak + alıcı', 615, 352, { size: 9.4, family: 'mono', color: 'rgba(206,226,246,0.58)', align: 'center' });
  circle(ctx, 615, 398, 22, { fill: withAlpha(A, 0.12), stroke: A, lw: 1.6 });
  text(ctx, 'P1', 615, 403, { size: 11, family: 'mono', weight: 700, color: A, align: 'center' });
  // hatlar
  const p1x = 700, dx = 860;
  line(ctx, p1x, 398, dx, 398, { color: 'rgba(220,236,252,0.45)', lw: 2.4 });
  // DUT kutusu
  panel(ctx, dx, 326, 250, 144, { r: 14, fill: 'rgba(12,22,38,0.95)', stroke: withAlpha(G, 0.55), lw: 1.6 });
  text(ctx, 'DUT', dx + 125, 386, { size: 22, family: 'display', weight: 600, color: white, align: 'center' });
  text(ctx, 'iki kapılı devre', dx + 125, 410, { size: 10, family: 'mono', color: 'rgba(206,226,246,0.6)', align: 'center' });
  text(ctx, 'S11 · S21 · S12 · S22', dx + 125, 440, { size: 10, family: 'mono', weight: 600, color: G, align: 'center' });
  // port 2 + 50 ohm yük
  line(ctx, dx + 250, 398, 1320, 398, { color: 'rgba(220,236,252,0.45)', lw: 2.4 });
  text(ctx, 'P2', dx + 278, 386, { size: 11, family: 'mono', weight: 700, color: B, align: 'center' });
  // yük direnci
  ctx.save(); ctx.strokeStyle = B; ctx.lineWidth = 2; ctx.beginPath();
  for (let i = 0; i < 5; i++) { ctx.lineTo(1320 + i * 9, 386 + (i % 2 ? -10 : 10)); }
  ctx.stroke(); ctx.restore();
  line(ctx, 1320, 398, 1364, 398, { color: 'rgba(220,236,252,0.45)', lw: 2 });
  line(ctx, 1364, 398, 1364, 430, { color: 'rgba(220,236,252,0.45)', lw: 2 });
  resistorMini(ctx, 1364, 430, 50, B);
  line(ctx, 1364, 480, 1364, 498, { color: 'rgba(220,236,252,0.45)', lw: 2 });
  text(ctx, '50 Ω', 1388, 462, { size: 10.5, family: 'mono', weight: 600, color: B });
  text(ctx, 'uyumlu yük (a2 = 0)', 1388, 478, { size: 9.2, family: 'mono', color: 'rgba(206,226,246,0.52)' });
  // dalga okları: a1 →, b1 ←, b2 →
  arrow(ctx, 720, 372, 848, 372, { color: A, lw: 2.4, head: 9 });
  text(ctx, 'a1', 782, 362, { size: 12, family: 'mono', weight: 700, color: A, align: 'center' });
  arrow(ctx, 848, 426, 720, 426, { color: B, lw: 2.4, head: 9 });
  text(ctx, 'b1', 782, 448, { size: 12, family: 'mono', weight: 700, color: B, align: 'center' });
  arrow(ctx, 1114, 372, 1260, 372, { color: G, lw: 2.4, head: 9 });
  text(ctx, 'b2', 1188, 362, { size: 12, family: 'mono', weight: 700, color: G, align: 'center' });
  // akan dalgalar
  for (let i = 0; i < 4; i++) {
    const s = mod(t * 0.45 + i / 4, 1);
    glowDot(ctx, 720 + s * 130, 372, 3, A, 10, Math.sin(s * Math.PI) * 0.8);
    glowDot(ctx, 1116 + s * 150, 372, 3, G, 10, Math.sin(s * Math.PI) * 0.8);
  }
  for (let i = 0; i < 3; i++) {
    const s = mod(t * 0.4 + i / 3, 1);
    glowDot(ctx, 840 - s * 120, 426, 2.8, B, 10, Math.sin(s * Math.PI) * 0.8);
  }

  // Sağ alt: tanımlar
  const defs = [
    { l: 'S11 · GİRİŞ YANSIMASI', v: 'b1 / a1', s: 'a2 = 0 (çıkış uyumlu yüklü)', c: A },
    { l: 'S21 · İLERİ İLETİM', v: 'b2 / a1', s: 'a2 = 0 · kazanç ya da kayıp', c: G },
    { l: 'KARŞILIKLILIK', v: 'S21 = S12', s: 'pasif, karşılıklı devrelerde', c: B },
  ];
  defs.forEach((d, i) => H.readout(ctx, 510 + i * 338, 536, 322, 100, d.l, d.v, { color: d.c, sub: d.s, size: 22 }));
  text(ctx, '|S11| = 0,20 → RL = −20·log₁₀(0,20) = 13,98 dB · VSWR = (1+0,20)/(1−0,20) = 1,50', 510, 666, { size: 10.6, family: 'mono', weight: 600, color: 'rgba(214,232,248,0.66)' });
}

function resistorMini(ctx, x, y, h, color) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x, y);
  for (let i = 0; i < 5; i++) ctx.lineTo(x + (i % 2 ? -9 : 9), y + 10 + i * 8);
  ctx.lineTo(x, y + 50); ctx.stroke(); ctx.restore();
}

function scene2(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Yansıma ve Smith Diyagramı', 'Γ = (ZL − 50)/(ZL + 50). 75 Ω → Γ = 0,20, VSWR 1,50, RL 13,98 dB. 100 + j50 Ω → Γ = 0,4 + j0,2, |Γ| = 0,447, VSWR 2,62, RL 6,99 dB.');

  // Sol: Smith diyagramı
  const cx = 390, cy = 440, SR = 190;
  H.smith(ctx, cx, cy, SR, { color: B });
  // 75 Ω noktası: Γ = 0.2 → sağda
  const g75 = [0.2, 0];
  const g75p = H.smithPoint(ctx, cx, cy, SR, g75, { color: A, r: 6 });
  // VSWR 1.5 dairesi (merkezli)
  circle(ctx, cx, cy, SR * 0.2, { stroke: withAlpha(A, 0.55), lw: 1.4, dash: [4, 4] });
  // 100+j50 noktası: Γ = 0.4 + j0.2
  const gz = H.gammaOf([100, 50]);
  const gzp = H.smithPoint(ctx, cx, cy, SR, gz, { color: G, r: 6 });
  text(ctx, '75 Ω · Γ = 0,20', g75p[0] + 12, g75p[1] + 28, { size: 10.5, family: 'mono', weight: 700, color: A });
  text(ctx, '100 + j50 Ω · Γ = 0,4 + j0,2', gzp[0] + 14, gzp[1] - 14, { size: 10.5, family: 'mono', weight: 700, color: G });
  // eşleme yayı (75Ω'dan merkeze) — canlı akan nokta
  ctx.save(); ctx.strokeStyle = withAlpha(B, 0.6); ctx.lineWidth = 1.8; ctx.setLineDash([5, 4]);
  ctx.beginPath(); ctx.moveTo(g75p[0], g75p[1]); ctx.quadraticCurveTo(cx + 40, cy - 70, cx, cy); ctx.stroke(); ctx.restore();
  circle(ctx, cx, cy, 5, { fill: B });
  const s = mod(t * 0.35, 1);
  const mx = (1 - s) * (1 - s) * g75p[0] + 2 * (1 - s) * s * (cx + 40) + s * s * cx;
  const my = (1 - s) * (1 - s) * g75p[1] + 2 * (1 - s) * s * (cy - 70) + s * s * cy;
  glowDot(ctx, mx, my, 3.6, B, 12, 0.9);
  // 100+j50 için sabit R=2 çemberi (Z=100+j50 → r=2, x=1)
  text(ctx, 'merkez: 50 Ω (uyum)', cx, cy + 22, { size: 9.4, family: 'mono', color: 'rgba(206,226,246,0.55)', align: 'center' });

  // Sağ: hesaplar
  const rx = 760, rw = 750;
  panel(ctx, rx, 222, rw, 150, { r: 16, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.11)', lw: 1.2 });
  text(ctx, 'YANSIMA KATSAYISI', rx + 20, 250, { size: 10, family: 'mono', weight: 700, color: A, ls: 1 });
  text(ctx, 'Γ = (ZL − Z0) / (ZL + Z0)     VSWR = (1 + |Γ|) / (1 − |Γ|)     RL = −20·log₁₀|Γ|', rx + 20, 288, { size: 14.5, family: 'mono', weight: 600, color: '#f4f8fd' });
  text(ctx, 'Γ karmaşık bir sayıdır: genliği yansımanın büyüklüğünü, açısı fazını verir.', rx + 20, 322, { size: 12, family: 'body', color: 'rgba(220,234,248,0.72)' });
  text(ctx, 'Z0 = 50 Ω referans empedansı', rx + 20, 346, { size: 10.5, family: 'mono', color: 'rgba(206,226,246,0.55)' });

  const cards = [
    { l: '75 Ω YÜK', v: 'Γ = 0,20', s: '|Γ| 0,20 · VSWR 1,50 · RL 13,98 dB', c: A },
    { l: '100 + j50 Ω YÜK', v: 'Γ = 0,4 + j0,2', s: '|Γ| 0,447 · ∠26,6° · VSWR 2,62', c: G },
    { l: 'GERİ DÖNÜŞ KAYBI', v: '6,99 dB', s: '−20·log₁₀(0,4472) ≈ 6,99 dB', c: B },
    { l: 'YÜKSEK VSWR', v: '2,62 : 1', s: 'uyumsuzluk arttıkça yansıma büyür', c: R },
  ];
  cards.forEach((c, i) => H.readout(ctx, rx + (i % 2) * 382, 392 + Math.floor(i / 2) * 104, 366, 92, c.l, c.v, { color: c.c, sub: c.s, size: 20 }));
  // alt canlı çubuk: |Γ| karşılaştırması
  panel(ctx, 760, 602, 750, 82, { r: 14, fill: 'rgba(9,15,27,0.82)', stroke: 'rgba(255,255,255,0.1)', lw: 1 });
  text(ctx, 'YANSIMA BÜYÜKLÜĞÜ |Γ|', 780, 626, { size: 9.6, family: 'mono', weight: 700, color: A, ls: 0.8 });
  [{ l: '75 Ω', v: 0.2, c: A }, { l: '100+j50 Ω', v: 0.4472, c: G }, { l: 'açık devre', v: 1, c: R }].forEach((b, i) => {
    const y = 636 + i * 16;
    text(ctx, b.l, 780, y + 9, { size: 9.4, family: 'mono', color: 'rgba(214,230,248,0.7)' });
    roundRect(ctx, 872, y + 1, 480, 9, 4.5); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    roundRect(ctx, 872, y + 1, Math.max(5, b.v * 480 * (0.97 + 0.03 * Math.sin(t * 2 + i))), 9, 4.5); ctx.fillStyle = withAlpha(b.c, 0.88); ctx.fill();
    text(ctx, H.num(b.v, 3), 1460, y + 9, { size: 9.4, family: 'mono', weight: 600, color: b.c, align: 'right' });
  });
  // 75Ω VSWR çemberi etiketi
  const ang = t * 0.5;
  glowDot(ctx, cx + Math.cos(ang) * SR * 0.2, cy + Math.sin(ang) * SR * 0.2, 2.8, A, 10, 0.8);
}

function scene3(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('SOLT Kalibrasyonu', 'Açık, kısa, yük ve iletim standartlarıyla 1 kapılı 3, 2 kapılı 12 hata terimi çözülür. 75 Ω yükün |S11|’i kalibrasyon öncesi 0,36 görünürken sonrası 0,20’ye oturur.');

  // Sol: fotoğraf + hata modeli
  H.photo(ctx, 'img/history/vna-cal.webp', 90, 222, 390, 224, {
    badge: 'NIST · VNA KALİBRASYONU', caption: 'Vektör ağ analizörü doğrulama tezgâhı', credit: 'NIST · Public domain', t, accent: A,
  });
  H.readout(ctx, 90, 462, 390, 80, '1 KAPILI MODEL', '3 hata terimi', { color: B, sub: 'yönlülük · kaynak uyumu · izleme', size: 19 });
  H.readout(ctx, 90, 552, 390, 80, '2 KAPILI MODEL', '12 hata terimi', { color: G, sub: 'yansıma + iletim + izolasyon', size: 19 });
  H.chip(ctx, 90, 656, 'GERÇEK FOTOĞRAF · WIKIMEDIA COMMONS', { color: B, size: 9 });

  // Sağ: SOLT adımları + önce/sonra Smith
  panel(ctx, 510, 222, 1000, 476, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'SOLT SİHİRBAZI', 534, 250, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  const steps = [
    { l: 'OPEN', s: 'Γ = 1 ∠0°', c: A },
    { l: 'SHORT', s: 'Γ = 1 ∠180°', c: B },
    { l: 'LOAD', s: 'Γ = 0 · 50 Ω', c: G },
    { l: 'THRU', s: 'S21 = 1 (0 dB)', c: V },
  ];
  const activeStep = Math.floor(mod(t * 0.35, 4));
  steps.forEach((st, i) => {
    const x = 534 + i * 240, y = 266, w = 224, h = 62;
    const on = i === activeStep;
    roundRect(ctx, x, y, w, h, 11); ctx.fillStyle = on ? withAlpha(st.c, 0.16) : 'rgba(255,255,255,0.035)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(st.c, 0.7) : 'rgba(255,255,255,0.1)'; ctx.lineWidth = on ? 1.6 : 1; ctx.stroke();
    text(ctx, `${i + 1}  ${st.l}`, x + 12, y + 24, { size: 12.5, family: 'mono', weight: 700, color: on ? st.c : 'rgba(228,240,252,0.85)' });
    text(ctx, st.s, x + 12, y + 44, { size: 10, family: 'mono', color: 'rgba(206,226,246,0.58)' });
    if (i < steps.length - 1) text(ctx, '→', x + w + 6, y + 36, { size: 14, color: 'rgba(206,226,246,0.4)' });
  });

  // Önce / sonra Smith diyagramları
  const cy = 482, SR = 104;
  const cxB = 700, cxA = 1060;
  text(ctx, 'KALİBRASYON ÖNCESİ', cxB, 348, { size: 10.4, family: 'mono', weight: 700, color: R, align: 'center', ls: 0.8 });
  H.smith(ctx, cxB, cy, SR, { color: withAlpha(R, 0.55), labels: false });
  H.smithPoint(ctx, cxB, cy, SR, [0.36, 0.1 + 0.04 * Math.sin(t * 1.4)], { color: R, label: '|S11| 0,36', r: 5.5 });
  // bozuk eğri izleri
  ctx.save(); ctx.strokeStyle = withAlpha(R, 0.45); ctx.lineWidth = 1.5; ctx.beginPath();
  for (let i = 0; i <= 60; i++) { const a = (i / 60) * TAU; const rr = SR * (0.42 + 0.14 * Math.sin(a * 2 + t * 0.8)); const px = cxB + Math.cos(a) * rr, py = cy + Math.sin(a) * rr; if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
  ctx.stroke(); ctx.restore();
  H.chip(ctx, cxB - 74, 606, 'VSWR 2,13', { color: R, size: 9.6 });

  arrow(ctx, cxB + SR + 24, cy, cxA - SR - 24, cy, { color: A, lw: 2.4, head: 12 });
  text(ctx, 'hata düzeltme', (cxB + cxA) / 2, cy - 14, { size: 9.6, family: 'mono', weight: 600, color: A, align: 'center' });

  text(ctx, 'KALİBRASYON SONRASI', cxA, 348, { size: 10.4, family: 'mono', weight: 700, color: G, align: 'center', ls: 0.8 });
  H.smith(ctx, cxA, cy, SR, { color: withAlpha(G, 0.55), labels: false });
  H.smithPoint(ctx, cxA, cy, SR, [0.2, 0], { color: G, label: '|S11| 0,20', r: 5.5 });
  circle(ctx, cxA, cy, SR * 0.2, { stroke: withAlpha(G, 0.4), lw: 1.2, dash: [4, 4] });
  H.chip(ctx, cxA - 74, 606, 'VSWR 1,50', { color: G, size: 9.6 });

  // Sağ okuma sütunu
  H.readout(ctx, 1212, 376, 276, 74, '|S11| ÖNCE → SONRA', '0,36 → 0,20', { color: A, sub: '75 Ω yük · kalibre edilmiş', size: 18 });
  H.readout(ctx, 1212, 460, 276, 74, 'RL ÖNCE → SONRA', '8,9 → 13,98 dB', { color: B, sub: '−20·log₁₀|S11|', size: 18 });
  H.readout(ctx, 1212, 544, 276, 74, 'VSWR ÖNCE → SONRA', '2,13 → 1,50', { color: G, sub: 'gerçek değer 1,50', size: 18 });
  text(ctx, 'Standartların kalitesi ölçümün tavanını belirler.', 1212, 650, { size: 10.5, family: 'body', color: 'rgba(214,230,248,0.65)' });
  text(ctx, 'Referans düzlemi konnektör ucundadır.', 1212, 670, { size: 10.5, family: 'body', color: 'rgba(214,230,248,0.65)' });
}

function scene4(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Port Uzatma ve Referans Düzlemi', 'vf = 0,66 olan 1 m koaksiyelde tek yön 5,05 ns, yansımada 10,1 ns gecikme olur. 1 GHz’de S11 fazı 3636° döner; port uzatma referans düzlemini DUT’a taşır.');

  // Sol üst: kablo ve dalga
  panel(ctx, 90, 222, 720, 252, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'PORT UZATMA · REFERANS DÜZLEMİ', 114, 250, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  // VNA kutusu
  panel(ctx, 116, 300, 130, 112, { r: 12, fill: 'rgba(11,20,34,0.95)', stroke: withAlpha(B, 0.5), lw: 1.3 });
  text(ctx, 'VNA', 181, 344, { size: 16, family: 'display', weight: 600, color: white, align: 'center' });
  text(ctx, 'P1', 181, 372, { size: 11, family: 'mono', weight: 700, color: A, align: 'center' });
  // koaksiyel kablo (çift çizgi)
  const ly = 356;
  line(ctx, 246, ly, 646, ly, { color: 'rgba(220,236,252,0.55)', lw: 2.4 });
  line(ctx, 246, ly + 14, 646, ly + 14, { color: withAlpha(B, 0.35), lw: 7 });
  // uzunluk ölçüsü
  line(ctx, 250, ly + 44, 642, ly + 44, { color: 'rgba(255,255,255,0.25)', lw: 1.2 });
  line(ctx, 250, ly + 38, 250, ly + 50, { color: 'rgba(255,255,255,0.3)', lw: 1.2 });
  line(ctx, 642, ly + 38, 642, ly + 50, { color: 'rgba(255,255,255,0.3)', lw: 1.2 });
  text(ctx, '1,00 m koaksiyel · vf = 0,66', 446, ly + 66, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(214,232,248,0.72)', align: 'center' });
  // DUT
  panel(ctx, 646, 318, 130, 92, { r: 12, fill: 'rgba(12,22,38,0.95)', stroke: withAlpha(G, 0.55), lw: 1.4 });
  text(ctx, 'DUT', 711, 358, { size: 16, family: 'display', weight: 600, color: white, align: 'center' });
  text(ctx, '75 Ω', 711, 382, { size: 10.5, family: 'mono', weight: 600, color: G, align: 'center' });
  // referans düzlemleri
  line(ctx, 246, 290, 246, 438, { color: withAlpha(B, 0.6), lw: 1.6, dash: [5, 4] });
  text(ctx, 'VNA düzlemi', 246, 282, { size: 9.4, family: 'mono', weight: 600, color: B, align: 'center' });
  line(ctx, 646, 290, 646, 438, { color: withAlpha(G, 0.6), lw: 1.6, dash: [5, 4] });
  text(ctx, 'DUT düzlemi (uzatılmış)', 620, 282, { size: 9.4, family: 'mono', weight: 600, color: G, align: 'center' });
  // giden/dönen dalga noktaları
  for (let i = 0; i < 4; i++) {
    const s = mod(t * 0.4 + i / 4, 1);
    glowDot(ctx, 250 + s * 390, ly, 3, A, 10, Math.sin(Math.PI * clamp(s * 2)) * 0.85);
    if (s > 0.5) glowDot(ctx, 640 - (s - 0.5) * 2 * 390, ly + 8, 2.6, B, 8, Math.sin(Math.PI * (s - 0.5) * 2) * 0.8);
  }

  // Sağ üst: okumalar
  H.readout(ctx, 840, 222, 214, 86, 'YAYILMA HIZI', '1,98·10⁸ m/s', { color: B, sub: 'vf = 0,66 × c', size: 17 });
  H.readout(ctx, 1066, 222, 214, 86, 'TEK YÖN GECİKME', '5,05 ns', { color: A, sub: 'τ = l / v', size: 20 });
  H.readout(ctx, 1292, 222, 218, 86, 'GİDİŞ-DÖNÜŞ', '10,10 ns', { color: G, sub: '2τ · yansımada', size: 20 });
  H.readout(ctx, 840, 320, 318, 80, '1 GHz’DE TOPLAM FAZ', '−3636,4°', { color: V, sub: '−360° · f · 2τ = 10,10 çevrim', size: 20 });
  H.readout(ctx, 1170, 320, 340, 80, 'EKRANDAKİ FAZ (mod 360°)', '−36,4°', { color: A, sub: '−3636,4° + 3600° = −36,4°', size: 20 });
  H.readout(ctx, 840, 412, 670, 62, 'PORT UZATMA AYARI', '10,10 ns gecikme · referans düzlemi DUT’a taşındı', { color: G, size: 15 });

  // Alt: faz-frekans grafiği (testere dişi)
  const sc = H.screen(ctx, 90, 490, 1420, 184, { label: 'S11 FAZI · PORT UZATMA ÖNCESİ / SONRASI', sub: 'faz 360°’de sarılır (wrap)', color: B, cols: 10, rows: 4 });
  // önce: testere dişi (0..2 GHz, 10.1 ns → periyot 99 MHz)
  H.trace(ctx, sc, (x) => {
    const f = x * 2; // GHz
    const cycles = f * 10.101 * 2; // 2τ in ns × f GHz = cycles
    const frac = mod(cycles, 1);
    return -(frac * 2 - 1) * 0.78;
  }, { color: withAlpha(R, 0.75), lw: 1.8, amp: sc.h * 0.38, glow: 4 });
  // sonra: düzeltilmiş düz çizgi (−36.4° → normalized)
  H.trace(ctx, sc, (x) => -0.25 * (x * 2 - 1) * 0 + (-36.4 / 180) * (0.9 - 0.2 * x), { color: G, lw: 2.6, amp: sc.h * 0.38, glow: 10 });
  text(ctx, 'önce: 99 MHz’de bir tam 360° dönüş', sc.x + 12, sc.y + 18, { size: 9.8, family: 'mono', weight: 600, color: R });
  text(ctx, 'sonra: referans düzleminde düzeltilmiş faz', sc.x + 12, sc.y + 36, { size: 9.8, family: 'mono', weight: 600, color: G });
  [0, 0.5, 1, 1.5, 2].forEach((f) => {
    const px = sc.x + (f / 2) * sc.w;
    line(ctx, px, sc.y + sc.h - 5, px, sc.y + sc.h, { color: 'rgba(255,255,255,0.3)', lw: 1 });
    text(ctx, `${f.toFixed(1)} GHz`, px, sc.y + sc.h - 12, { size: 8.8, family: 'mono', color: 'rgba(206,226,246,0.55)', align: 'center' });
  });
  // 1 GHz işaretçisi
  const px1 = sc.x + 0.5 * sc.w;
  line(ctx, px1, sc.y + 6, px1, sc.y + sc.h - 6, { color: withAlpha(A, 0.7), lw: 1.4, dash: [4, 4] });
  glowDot(ctx, px1, sc.y + sc.h * 0.5, 4, A, 12, 1);
  text(ctx, '1,0 GHz', px1 + 8, sc.y + 26, { size: 9.4, family: 'mono', weight: 600, color: A });
}

function scene5(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Zaman Alanı ve De-embed', 'S11’in ters Fourier dönüşümü TDR verir: 1 m kabloda yansıma 10,1 ns’de gelir, işaretçi 1,00 m gösterir. Zaman kapısı ve de-embed fixture etkisini ayıklar.');

  // Sol: TDR ekranı
  const sc = H.screen(ctx, 90, 222, 860, 320, { label: 'TDR · ZAMAN ALANI (IFFT)', sub: 'yatay 1 ns/div · 0–20 ns', color: B, cols: 10, rows: 8 });
  // TDR izi: başlangıç yükselişi, konnektör, kablo, DUT yansıması
  const tdr = (x) => {
    const tt = x * 12; // ns
    let v = 0.08;
    v += 0.12 * Math.exp(-((tt - 1.5) ** 2) / 0.08);
    if (tt > 1.5) v += 0.05;
    if (tt > 10.1) v += 0.18 * (1 - Math.exp(-(tt - 10.1) * 3));
    v += 0.14 * Math.exp(-((tt - 10.1) ** 2) / 0.06);
    v += 0.07 * Math.sin(tt * 4.1) * Math.exp(-Math.abs(tt - 8) * 0.25) * 0.4;
    return clamp(v - 0.25, -0.9, 0.9);
  };
  // kapı (gate) bölgesi
  const gateX = sc.x + (8.9 / 12) * sc.w, gateW = (2.4 / 12) * sc.w;
  ctx.save(); ctx.fillStyle = withAlpha(G, 0.09); ctx.fillRect(gateX, sc.y, gateW, sc.h);
  ctx.strokeStyle = withAlpha(G, 0.5); ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]); ctx.strokeRect(gateX, sc.y, gateW, sc.h); ctx.restore();
  text(ctx, 'zaman kapısı', gateX + gateW / 2, sc.y + 18, { size: 9.6, family: 'mono', weight: 600, color: G, align: 'center' });
  H.trace(ctx, sc, tdr, { color: A, lw: 2.8, amp: sc.h * 0.62, glow: 12 });
  // işaretçi (akan)
  const mpos = 0.84;
  const mx = sc.x + mpos * sc.w;
  line(ctx, mx, sc.y + 6, mx, sc.y + sc.h - 6, { color: withAlpha(B, 0.7), lw: 1.4 });
  const my = sc.y + sc.h / 2 - tdr(mpos) * sc.h * 0.62;
  glowDot(ctx, mx, my, 5, B, 14, 1);
  H.chip(ctx, mx - 190, my - 60, 'M1  10,10 ns → 1,00 m', { color: B, size: 10 });
  [0, 4, 8, 12, 16, 20].forEach((ns, i) => {
    const px = sc.x + (ns / 20) * sc.w;
    line(ctx, px, sc.y + sc.h - 5, px, sc.y + sc.h, { color: 'rgba(255,255,255,0.3)', lw: 1 });
    text(ctx, `${ns} ns`, px, sc.y + sc.h - 10, { size: 8.6, family: 'mono', color: 'rgba(206,226,246,0.55)', align: 'center' });
  });
  // dalga yansıması animasyonu
  const pulseS = mod(t * 0.22, 1);
  glowDot(ctx, sc.x + pulseS * sc.w, sc.y + sc.h - 24, 3, withAlpha(B, 0.8), 10, Math.sin(pulseS * Math.PI) * 0.8);

  // Sağ: kablo ve de-embed
  panel(ctx, 980, 222, 530, 200, { r: 16, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.11)', lw: 1.2 });
  text(ctx, 'KABLO → DUT', 1004, 250, { size: 10.2, family: 'mono', weight: 700, color: A, ls: 1 });
  line(ctx, 1010, 330, 1350, 330, { color: withAlpha(B, 0.5), lw: 10 });
  line(ctx, 1010, 330, 1350, 330, { color: withAlpha(A, 0.8), lw: 2.4 });
  panel(ctx, 1350, 302, 130, 60, { r: 10, fill: 'rgba(12,22,38,0.95)', stroke: withAlpha(G, 0.5), lw: 1.2 });
  text(ctx, 'DUT', 1415, 338, { size: 13, family: 'display', weight: 600, color: white, align: 'center' });
  text(ctx, '1,00 m · vf 0,66', 1180, 368, { size: 10.4, family: 'mono', weight: 600, color: 'rgba(214,232,248,0.72)', align: 'center' });
  text(ctx, 'gidiş-dönüş 10,1 ns', 1180, 390, { size: 10.4, family: 'mono', weight: 600, color: A, align: 'center' });
  // de-embed fixture katmanı
  panel(ctx, 1004, 286, 80, 88, { r: 8, fill: withAlpha(V, 0.13), stroke: withAlpha(V, 0.55), lw: 1.2, dash: [5, 4] });
  text(ctx, 'FIXTURE', 1044, 334, { size: 8.6, family: 'mono', weight: 600, color: V, align: 'center' });
  arrow(ctx, 1088, 330, 1240, 330, { color: G, lw: 1.6, head: 8, dash: [5, 4] });
  for (let i = 0; i < 3; i++) {
    const s = mod(t * 0.35 + i / 3, 1);
    glowDot(ctx, 1100 + s * 240, 330, 2.8, G, 8, Math.sin(s * Math.PI) * 0.75);
  }
  H.readout(ctx, 980, 440, 254, 80, 'MESAFE', '1,00 m', { color: A, sub: 'd = v·t/2 = 1,98·10⁸ × 10,1 ns / 2', size: 22 });
  H.readout(ctx, 1246, 440, 264, 80, 'DE-EMBED', '2,0 ns fixture', { color: V, sub: 'S parametreleriyle matematiksel ayıklama', size: 18 });

  // Alt kartlar
  const cards = [
    { l: 'TDR YÖNTEMİ', v: 'IFFT(S11)', s: 'frekans alanı → zaman alanı', c: B },
    { l: 'ZAMAN KAPISI', v: 'Konnektörü ayır', s: 'yalnız DUT yansımasını bırakır', c: G },
    { l: 'HIZ FAKTÖRÜ 0,66', v: '1,98·10⁸ m/s', s: 'yansıma süresi kablo boyunu verir', c: A },
    { l: 'DE-EMBED', v: 'Fixture’ı soy', s: 'çipin gerçek S parametreleri', c: V },
  ];
  cards.forEach((c, i) => H.readout(ctx, 90 + i * 358, 576, 340, 100, c.l, c.v, { color: c.c, sub: c.s, size: 20 }));
}

export function renderCh05(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
