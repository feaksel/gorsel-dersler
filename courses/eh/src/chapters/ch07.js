// Bölüm 07 — ECCM: Uzay ve Polarizasyon (4 sahne)
import * as D from '../engine/draw.js';
import { PAL, drawPpi, drawWave, drawBlock, pulseAlong, statCard, eqCard, panelTitle, photo } from './eh-helpers.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand } = D;

function scene1(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Yan Hüzme Bastırma (SLB) ve SLC', 'Ana hüzme dışındaki yan hüzmelerden sızan karıştırmayı yardımcı antenle yakala, karşılaştır ve bastır.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol: anten deseni & yardımcı kanal
  const Lx = 70, Ly = 184, Lw = 880, Lh = 356;
  D.panel(ctx, Lx, Ly, Lw, Lh, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'ANTEN DESENİ · ANA HÜZME + YAN HÜZMELER', Lx + 22, Ly + 27, { size: 10.6, family: 'mono', weight: 600, color: amber, ls: 0.92 });
  const ax = Lx + 80, ay = Ly + 238, aw = Lw - 140, ah = 176;
  D.line(ctx, ax - 40, ay, ax + aw + 20, ay, { color: 'rgba(255,255,255,0.12)', lw: 1.2 });
  D.line(ctx, ax + aw / 2, ay - ah - 14, ax + aw / 2, ay + 18, { color: 'rgba(255,255,255,0.1)', lw: 1.2 });
  // desen eğrisi (dB benzeri)
  const pattern = (deg) => {
    const main = Math.exp(-Math.pow(deg / 7, 2));
    const s1 = 0.34 * Math.exp(-Math.pow((Math.abs(deg) - 28) / 5, 2));
    const s2 = 0.2 * Math.exp(-Math.pow((Math.abs(deg) - 52) / 7, 2));
    const s3 = 0.12 * Math.exp(-Math.pow((Math.abs(deg) - 80) / 8, 2));
    return Math.max(0.02, main + s1 + s2 + s3);
  };
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 240; i++) {
    const deg = (i / 240 - 0.5) * 180;
    const r = pattern(deg);
    const xx = ax + ((deg + 90) / 180) * aw, yy = ay - r * ah;
    if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  ctx.strokeStyle = cyan; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.lineTo(ax + aw, ay); ctx.lineTo(ax, ay); ctx.closePath();
  ctx.fillStyle = withAlpha(cyan, 0.08); ctx.fill();
  ctx.restore();
  // açı etiketleri
  [-90, -45, 0, 45, 90].forEach((deg) => {
    const xx = ax + ((deg + 90) / 180) * aw;
    D.text(ctx, `${deg}°`, xx, ay + 20, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'center' });
  });
  D.text(ctx, 'kazanç (dB)', ax - 42, ay - ah - 10, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)' });
  // karıştırıcı yan hüzmede (açı -28°) hareketli
  const jamDeg = -28 + 6 * Math.sin(t * 0.6);
  const jx = ax + ((jamDeg + 90) / 180) * aw, jy = ay - pattern(jamDeg) * ah;
  const blink = 0.55 + 0.45 * Math.abs(Math.sin(t * 4));
  D.glowDot(ctx, jx, jy, 5, amber, 14, blink);
  D.text(ctx, 'KARIŞTIRICI', jx, jy - 18, { size: 9.4, family: 'mono', weight: 600, color: amber, align: 'center' });
  // hedef ana hüzmede
  D.glowDot(ctx, ax + aw / 2, ay - ah * 0.96, 4, green, 12, 0.95);
  D.text(ctx, 'HEDEF', ax + aw / 2, ay - ah * 0.96 - 14, { size: 9.4, family: 'mono', weight: 600, color: green, align: 'center' });
  // SLB mantığı kutuları
  const bl = [
    { t: 'ANA KANAL', s: 'Σ yüksek kazanç', c: cyan },
    { t: 'YARDIMCI KANAL', s: 'düşük kazanç', c: violet },
    { t: 'KARŞILAŞTIR', s: 'aux > main ?', c: amber },
    { t: 'BASTIR', s: 'darbe işleme alınmaz', c: green },
  ];
  bl.forEach((b, i) => {
    const x = Lx + 26 + i * 214, y = Ly + 54, w = 190, h = 62;
    D.roundRect(ctx, x, y, w, h, 11); ctx.fillStyle = withAlpha(b.c, 0.09); ctx.fill(); ctx.strokeStyle = withAlpha(b.c, 0.42); ctx.lineWidth = 1.5; ctx.stroke();
    D.text(ctx, b.t, x + w / 2, y + 26, { size: 10.2, family: 'mono', weight: 600, color: b.c, align: 'center' });
    D.text(ctx, b.s, x + w / 2, y + 44, { size: 8.8, family: 'mono', color: 'rgba(214,228,247,0.62)', align: 'center' });
    if (i < bl.length - 1) D.arrow(ctx, x + w + 3, y + h / 2, x + w + 20, y + h / 2, { color: 'rgba(220,232,247,0.4)', lw: 1.5, head: 5 });
  });

  // Sağ üst: foto
  photo(ctx, 'img/history/spy1-antenna.webp', 976, 184, 554, 220, { t, accent: cyan, badge: 'AN/SPY-1 · FAZ DİZİLİ ANTEN', credit: 'Wikimedia Commons · CC BY-SA 4.0', alpha: appear(u, 0.08, 0.1) });
  // Sağ alt: SLB vs SLC
  const Rx = 976, Ry = 420, Rw = 554, Rh = 286;
  D.panel(ctx, Rx, Ry, Rw, Rh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(amber, 0.26), r: 18, alpha: appear(u, 0.14, 0.1) });
  D.text(ctx, 'SLB vs SLC · NE ZAMAN?', Rx + 20, Ry + 27, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 0.9 });
  const rows = [
    ['SLB · bastırma', 'Yardımcı kanal ana kanaldan güçlüyse sinyal yan hüzmedendir; o darbe işleme alınmaz.', cyan],
    ['SLC · iptal', 'Yardımcı anten sinyalleri uyarlanabilir ağırlıklarla çıkarılır; karıştırma söndürülür.', violet],
    ['Sınır', 'Ana hüzmeden gelen karıştırmaya SLB/SLC yetmez; başka ECCM katmanları gerekir.', amber],
  ];
  rows.forEach(([k, v, c], i) => {
    const yy = Ry + 62 + i * 70;
    D.text(ctx, k, Rx + 20, yy, { size: 10.2, family: 'mono', weight: 600, color: c });
    D.paragraph(ctx, v, Rx + 20, yy + 19, Rw - 40, { size: 9.8, weight: 500, color: 'rgba(214,228,247,0.68)', lh: 1.32, maxLines: 2 });
  });
  // Alt kartlar
  const cards = [
    { l: 'ANA HÜZME', v: 'yüksek kazanç', s: 'Hedef yankısı buradadır', c: green },
    { l: 'YAN HÜZME', v: '−20 … −40 dB', s: 'Uzak karıştırıcı sızabilir', c: amber },
    { l: 'YARDIMCI ANTEN', v: 'düşük kazanç', s: 'Yan hüzme karşılaştırması için referans', c: violet },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.24 + i * 0.09, 0.1);
    statCard(ctx, 70 + i * 496, 562, 476, 164, { label: cd.l, value: cd.v, sub: cd.s, color: cd.c, alpha: a2, valueSize: 22 });
  });
  void red; void eqCard; void panelTitle;
}

function scene2(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Adaptif Hüzme Şekillendirme ve Nokta Bastırma', 'Faz dizisi elemanlarını sayısal ağırlıklarla sürerek karıştırıcı yönünde desene çukur (null) yerleştir.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol: dizi + desen
  const Lx = 70, Ly = 184, Lw = 900, Lh = 420;
  D.panel(ctx, Lx, Ly, Lw, Lh, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'FAZ DİZİSİ · ELEMAN AĞIRLIKLARI → DESEN → NULL', Lx + 22, Ly + 27, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 0.92 });
  // dizi elemanları (üst)
  const arrX = Lx + 90, arrY = Ly + 88, arrW = Lw - 180;
  const N = 12;
  const jamDir = -32 + 4 * Math.sin(t * 0.6); // derece
  for (let i = 0; i < N; i++) {
    const ex = arrX + (i / (N - 1)) * arrW;
    const weight = 0.5 + 0.5 * Math.sin(i * 1.35 + t * 2.2);
    D.line(ctx, ex, arrY, ex, arrY + 22, { color: withAlpha(cyan, 0.45), lw: 2 });
    D.glowDot(ctx, ex, arrY - 8, 3.2, cyan, 8, 0.4 + 0.5 * weight);
    D.line(ctx, ex, arrY - 8, ex, arrY - 34 - weight * 20, { color: withAlpha(amber, 0.4 + 0.4 * weight), lw: 2.4 });
    D.circle(ctx, ex, arrY - 34 - weight * 20, 2.4, { fill: amber });
  }
  D.text(ctx, 'dizi elemanları · ağırlık vektörü w (canlı)', arrX, Ly + 148, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.52)' });
  // desen grafiği
  const gx = Lx + 60, gy = Ly + 196, gw = Lw - 110, gh = 186, baseY = gy + gh;
  D.line(ctx, gx, baseY, gx + gw, baseY, { color: 'rgba(255,255,255,0.12)', lw: 1.2 });
  D.line(ctx, gx + gw / 2, gy - 6, gx + gw / 2, baseY + 12, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  const degX = (deg) => gx + ((deg + 90) / 180) * gw;
  const nullDeg = jamDir;
  const pat = (deg) => {
    const main = Math.exp(-Math.pow((deg - 8) / 9, 2));
    const s1 = 0.28 * Math.exp(-Math.pow((deg + 34) / 8, 2));
    const s2 = 0.22 * Math.exp(-Math.pow((deg - 52) / 9, 2));
    const side = 0.09 + 0.06 * Math.abs(Math.sin(deg * 0.14 + 0.4)) * (1 - main);
    const nullDip = 1 - 0.96 * Math.exp(-Math.pow((deg - nullDeg) / 5.2, 2));
    return clamp((main + s1 * 0.45 + s2 + side) * nullDip, 0.01, 1);
  };
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 260; i++) {
    const deg = (i / 260) * 180 - 90;
    const xx = degX(deg), yy = baseY - pat(deg) * gh * 0.88;
    if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  ctx.strokeStyle = cyan; ctx.lineWidth = 2.6; ctx.shadowColor = cyan; ctx.shadowBlur = 10; ctx.stroke();
  ctx.lineTo(degX(90), baseY); ctx.lineTo(degX(-90), baseY); ctx.closePath(); ctx.fillStyle = withAlpha(cyan, 0.07); ctx.fill();
  ctx.restore();
  // hedef ve jammer işaretçileri
  const hx = degX(8), jx = degX(nullDeg);
  D.glowDot(ctx, hx, baseY - pat(8) * gh * 0.88, 4.2, green, 12, 0.95);
  D.text(ctx, 'HEDEF', hx, baseY - pat(8) * gh * 0.88 - 14, { size: 9.4, family: 'mono', weight: 600, color: green, align: 'center' });
  D.line(ctx, jx, gy - 10, jx, baseY, { color: withAlpha(amber, 0.4), lw: 1.4, dash: [4, 4] });
  D.glowDot(ctx, jx, baseY - pat(nullDeg) * gh * 0.88, 4.4, amber, 12, 0.95);
  D.text(ctx, 'KARIŞTIRICI · NULL', jx, baseY - pat(nullDeg) * gh * 0.88 - 16, { size: 9.4, family: 'mono', weight: 600, color: amber, align: 'center' });
  [-90, -45, 0, 45, 90].forEach((deg) => D.text(ctx, `${deg}°`, degX(deg), baseY + 18, { size: 8.6, family: 'mono', color: 'rgba(204,220,242,0.45)', align: 'center' }));
  // jammer ikonu (sol üst)
  D.roundRect(ctx, Lx + Lw - 210, Ly + 44, 182, 52, 10); ctx.fillStyle = withAlpha(amber, 0.1); ctx.fill(); ctx.strokeStyle = withAlpha(amber, 0.4); ctx.lineWidth = 1.4; ctx.stroke();
  D.text(ctx, `jammer yönü ${jamDir.toFixed(0)}°`, Lx + Lw - 119, Ly + 66, { size: 9.8, family: 'mono', weight: 600, color: amber, align: 'center' });
  D.text(ctx, 'null derinliği hedefe göre −30 dB (örnek)', Lx + Lw - 119, Ly + 84, { size: 8.6, family: 'mono', color: 'rgba(214,228,247,0.6)', align: 'center' });

  // Sağ: foto + açıklama
  photo(ctx, 'img/history/uttam-aesa.webp', 1000, 184, 530, 240, { t, accent: red, badge: 'AESA DİZİSİ · TEŞHİR ÖRNEĞİ', credit: 'Wikimedia Commons · CC BY-SA 2.0', alpha: appear(u, 0.08, 0.1) });
  const Rx = 1000, Ry = 438, Rw = 530, Rh = 166;
  D.panel(ctx, Rx, Ry, Rw, Rh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(red, 0.26), r: 16, alpha: appear(u, 0.15, 0.1) });
  D.text(ctx, 'AESA’NIN ECCM GÜCÜ', Rx + 20, Ry + 27, { size: 10.2, family: 'mono', weight: 600, color: red, ls: 0.9 });
  D.paragraph(ctx, 'Her elemanda ayrı faz/genlik kontrolü deseni elektrikle değiştirir; birden fazla yönde aynı anda null oluşturulabilir. Sınır: kestirim gecikmesi, kalibrasyon hatası ve çok hızlı hareket eden karıştırıcılar.', Rx + 20, Ry + 54, Rw - 40, { size: 10.2, weight: 500, color: 'rgba(214,228,247,0.72)', lh: 1.36, maxLines: 4 });
  // kalibrasyon hatası mini
  const gx2 = Rx + 20, gy2 = Ry + 132, gw2 = Rw - 40;
  D.roundRect(ctx, gx2, gy2, gw2, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  const depth = 0.78 + 0.16 * Math.sin(t * 0.8);
  D.roundRect(ctx, gx2, gy2, gw2 * depth, 8, 4); ctx.fillStyle = withAlpha(green, 0.8); ctx.fill();
  D.text(ctx, `null derinliği: %${Math.round(depth * 100)} (kalibrasyonla sınırlı)`, gx2, gy2 + 24, { size: 9, family: 'mono', color: green });

  // Alt: kartlar
  const cards = [
    { l: 'DİJİTAL HÜZME', v: 'eleman başına ADC/DAC', s: 'Birden çok hüzme ve null aynı anda', c: cyan },
    { l: 'SAMPLE MATRIX', v: 'ağırlık kestirimi', s: 'Karıştırma kovaryansından w hesaplanır', c: violet },
    { l: 'SINIR', v: 'gecikme + kalibrasyon', s: 'Hızlı hareket eden kaynaklarda çukur kayar', c: amber },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.25 + i * 0.09, 0.1);
    statCard(ctx, 70 + i * 496, 628, 476, 112, { label: cd.l, value: cd.v, sub: cd.s, color: cd.c, alpha: a2, valueSize: 20 });
  });
  void drawPpi; void drawWave; void drawBlock; void pulseAlong; void eqCard;
}

function scene3(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Monopulse ve Açı Aldatmayı Savuşturmak', 'Toplam ve fark desenlerini tek darbede karşılaştıran monopulse, açı ölçümünü hızlı ve aldatmaya dirençli kılar.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol: sum & diff desenleri
  const Lx = 70, Ly = 184, Lw = 900, Lh = 352;
  D.panel(ctx, Lx, Ly, Lw, Lh, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'TOPLAM (Σ) VE FARK (Δ) DESENLERİ', Lx + 22, Ly + 27, { size: 10.6, family: 'mono', weight: 600, color: amber, ls: 0.92 });
  const gx = Lx + 60, gy = Ly + 74, gw = Lw - 110, gh = 190, midY = gy + gh / 2;
  D.line(ctx, gx, midY, gx + gw, midY, { color: 'rgba(255,255,255,0.12)', lw: 1.2 });
  D.line(ctx, gx + gw / 2, gy - 8, gx + gw / 2, gy + gh + 8, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  const degX = (deg) => gx + ((deg + 30) / 60) * gw;
  const sumPat = (deg) => Math.exp(-Math.pow(deg / 11, 2));
  const diffPat = (deg) => Math.tanh(deg / 3) * Math.exp(-Math.pow(deg / 13, 2));
  // Σ
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 180; i++) { const deg = -30 + (i / 180) * 60; const xx = degX(deg), yy = midY - sumPat(deg) * gh * 0.42; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = cyan; ctx.lineWidth = 2.5; ctx.shadowColor = cyan; ctx.shadowBlur = 8; ctx.stroke(); ctx.restore();
  // Δ
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 180; i++) { const deg = -30 + (i / 180) * 60; const xx = degX(deg), yy = midY - diffPat(deg) * gh * 0.42; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = amber; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
  D.text(ctx, 'Σ toplam', degX(-26), midY - gh * 0.38, { size: 9.6, family: 'mono', weight: 600, color: cyan });
  D.text(ctx, 'Δ fark', degX(-26), midY + gh * 0.44, { size: 9.6, family: 'mono', weight: 600, color: amber });
  // hedef hareketli
  const tgtDeg = 4.5 + 3.2 * Math.sin(t * 0.8);
  const tx = degX(tgtDeg), ty = midY - sumPat(tgtDeg) * gh * 0.42;
  D.line(ctx, tx, gy - 4, tx, gy + gh + 4, { color: withAlpha(green, 0.45), lw: 1.4, dash: [4, 4] });
  D.glowDot(ctx, tx, ty, 4.4, green, 12, 0.95);
  D.text(ctx, 'hedef', tx + 10, gy + 8, { size: 9.2, family: 'mono', weight: 600, color: green });
  // karıştırıcı farklı yönden
  const jamDeg = 16 + 4 * Math.sin(t * 0.5);
  D.glowDot(ctx, degX(jamDeg), midY - diffPat(jamDeg) * gh * 0.42, 4, red, 10, 0.7 + 0.3 * Math.sin(t * 4));
  D.text(ctx, 'karıştırıcı', degX(jamDeg) + 10, midY + 42, { size: 9.2, family: 'mono', weight: 600, color: red });
  D.text(ctx, 'Monopulse açı hatası = Δ / Σ; sıfır geçişi hedefin merkezini verir.', Lx + 22, Ly + Lh - 16, { size: 10.4, family: 'mono', color: 'rgba(214,228,247,0.68)' });

  // Sağ: açı hatası eğrisi
  const Rx = 996, Ry = 184, Rw = 534, Rh = 352;
  D.panel(ctx, Rx, Ry, Rw, Rh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(amber, 0.26), r: 18, alpha: al });
  D.text(ctx, 'AÇI HATASI EĞRİSİ · TEK DARBE ÖLÇÜM', Rx + 20, Ry + 27, { size: 10.2, family: 'mono', weight: 600, color: amber, ls: 0.9 });
  const cx0 = Rx + 40, cy0 = Ry + 58, cw = Rw - 74, chh = 196, my = cy0 + chh / 2;
  D.line(ctx, cx0, my, cx0 + cw, my, { color: 'rgba(255,255,255,0.12)', lw: 1.2 });
  D.line(ctx, cx0 + cw / 2, cy0, cx0 + cw / 2, cy0 + chh, { color: 'rgba(255,255,255,0.12)', lw: 1.2 });
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 100; i++) { const dd = (i / 100) * 2 - 1; const v = Math.tanh(dd * 4.5) * (0.6 + 0.35 * Math.abs(dd)); const xx = cx0 + (i / 100) * cw, yy = my - clamp(v, -1, 1) * chh * 0.42; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = cyan; ctx.lineWidth = 2.6; ctx.stroke(); ctx.restore();
  // çalışma noktası
  const xN = tgtDeg / 30;
  const yyN = my - clamp(Math.tanh(xN * 9) * (0.6 + 0.35 * Math.abs(xN)), -1, 1) * chh * 0.42;
  D.glowDot(ctx, cx0 + cw / 2 + xN * cw * 0.5, yyN, 4.2, green, 12, 0.95);
  D.text(ctx, 'açı hatası (θ) →', cx0 + cw, my + chh / 2 + 18, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'right' });
  D.text(ctx, 'Δ/Σ', cx0, cy0 - 8, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.46)' });
  D.text(ctx, 'Tek darbede ölçüm: tarama gecikmesi ve çoklu darbe aldatmasına karşı avantaj.', Rx + 20, Ry + Rh - 18, { size: 9.8, family: 'mono', color: 'rgba(214,228,247,0.68)', maxWidth: Rw - 40 });

  // Alt: kartlar
  const cards = [
    { l: 'TOPLAM KANAL Σ', v: 'menzil + genlik', s: 'Hedef yankısının toplam işareti', c: cyan },
    { l: 'FARK KANALI Δ', v: 'yön hatası işareti', s: 'Merkezden sapmanın büyüklüğü ve yönü', c: amber },
    { l: 'ALDATMAYA DİRENÇ', v: 'tek darbe tutarlılığı', s: 'Çoklu darbe, polarizasyon ve geçmiş kontrolü', c: green },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.24 + i * 0.09, 0.1);
    statCard(ctx, 70 + i * 496, 558, 476, 172, { label: cd.l, value: cd.v, sub: cd.s, color: cd.c, alpha: a2, valueSize: 21 });
  });
  void violet;
}

function scene4(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Polarizasyon Çeşitlemesi', 'Elektrik alanın dik düzlemde çizdiği eğri: doğrusal, dairesel ve eliptik polarizasyonla üçüncü serbestlik derecesi.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol: 3D dalga & polarizasyon elipsi
  const Lx = 70, Ly = 184, Lw = 900, Lh = 400;
  D.panel(ctx, Lx, Ly, Lw, Lh, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'YAYILAN DALGA · ELEKTRİK ALAN VE POLARİZASYON', Lx + 22, Ly + 27, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 0.9 });
  // yayılma ekseni (yatay)
  const axisY = Ly + 208, ax0 = Lx + 80, ax1 = Lx + 520;
  D.line(ctx, ax0, axisY, ax1, axisY, { color: 'rgba(255,255,255,0.16)', lw: 1.4 });
  D.arrow(ctx, ax0, axisY, ax1 + 20, axisY, { color: 'rgba(255,255,255,0.3)', lw: 1.6, head: 7 });
  D.text(ctx, 'yayılma yönü z →', ax1, axisY + 24, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.5)', align: 'right' });
  // 3D elektrik alan eğrisi (animasyon: polarizasyon dönüşümlü)
  const polMix = 0.5 + 0.5 * Math.sin(t * 0.35); // 0 linear → 1 circular
  const eyAmp = 70 * (1 - 0.25 * polMix);
  const ezAmp = 70 * polMix + 8;
  const phase = t * 2.4;
  ctx.save();
  for (let i = 0; i <= 150; i++) {
    const uu = i / 150;
    const z = lerp(ax0 + 10, ax1 - 10, uu);
    const ph = uu * TAU * 2.4 - phase;
    const ey = -Math.sin(ph) * eyAmp * 0.9;
    const ez = Math.sin(ph + Math.PI / 2 * polMix) * ezAmp * 0.75;
    if (i === 0) ctx.moveTo(z + ez * 0.35, axisY + ey);
    else ctx.lineTo(z + ez * 0.35, axisY + ey);
  }
  ctx.strokeStyle = cyan; ctx.lineWidth = 2.2; ctx.shadowColor = cyan; ctx.shadowBlur = 8; ctx.stroke(); ctx.restore();
  // alan vektörleri
  for (let i = 0; i < 16; i++) {
    const uu = i / 16;
    const z = lerp(ax0 + 10, ax1 - 10, uu);
    const ph = uu * TAU * 2.4 - phase;
    const ey = -Math.sin(ph) * eyAmp * 0.9, ez = Math.sin(ph + Math.PI / 2 * polMix) * ezAmp * 0.75;
    D.line(ctx, z + ez * 0.35, axisY + ey, z, axisY, { color: withAlpha(cyan, 0.2 + 0.25 * Math.abs(Math.sin(ph))), lw: 1.4 });
    D.glowDot(ctx, z + ez * 0.35, axisY + ey, 2.2, i % 3 ? cyan : amber, 8, 0.7);
  }
  // sağda polarizasyon elipsi (ön görünüm)
  const ecx = Lx + 710, ecy = Ly + 208, eR = 104;
  D.line(ctx, ecx - eR - 20, ecy, ecx + eR + 20, ecy, { color: 'rgba(255,255,255,0.14)', lw: 1.2 });
  D.line(ctx, ecx, ecy - eR - 20, ecx, ecy + eR + 20, { color: 'rgba(255,255,255,0.14)', lw: 1.2 });
  D.text(ctx, 'E_y', ecx + eR + 22, ecy + 4, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.5)' });
  D.text(ctx, 'E_x', ecx + 4, ecy - eR - 22, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.5)' });
  ctx.save();
  ctx.beginPath(); ctx.ellipse(ecx, ecy, ezAmp * 0.95, eyAmp * 0.95, 0, 0, TAU);
  ctx.strokeStyle = withAlpha(amber, 0.65); ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.stroke();
  ctx.restore();
  const tipX = ecx + Math.cos(phase) * ezAmp * 0.95 * (polMix > 0.5 ? 1 : 0.85);
  const tipY = ecy - Math.sin(phase + Math.PI / 2 * polMix) * eyAmp * 0.95;
  D.line(ctx, ecx, ecy, tipX, tipY, { color: cyan, lw: 2.4 });
  D.glowDot(ctx, tipX, tipY, 5, cyan, 14, 0.95);
  D.circle(ctx, ecx, ecy, 4, { fill: '#eaf3ff' });
  D.text(ctx, polMix < 0.25 ? 'DOĞRUSAL' : polMix > 0.75 ? 'DAİRESEL' : 'ELİPTİK', ecx, ecy + eR + 42, { size: 12, family: 'mono', weight: 600, color: amber, align: 'center', ls: 1.2 });
  D.text(ctx, 'Elektrik alan vektörünün yayılma yönüne dik düzlemde izlediği eğri', Lx + 22, Ly + Lh - 16, { size: 10.4, family: 'mono', color: 'rgba(214,228,247,0.68)' });

  // Sağ: 3 polarizasyon kartı
  const modes = [
    { t: 'DOĞRUSAL (YATAY / DÜŞEY)', d: 'Radar antenlerinde yaygın; polarizasyon çeşitlemesi darbeden darbeye H ↔ V geçiş yapabilir.', c: cyan },
    { t: 'DAİRESEL', d: 'Yağmur ve iyonosfer kaynaklı dönmelere karşı daha toleranslı; çapraz polarizasyon kaybı olabilir.', c: green },
    { t: 'CHaff & POLARİZASYON', d: 'Rastgele yönelimli dipoller polarizasyona duyarlıdır; uygun polarizasyon kombinasyonu chaff yankısını azaltabilir.', c: amber },
  ];
  modes.forEach((m, i) => {
    const a2 = appear(u, 0.08 + i * 0.09, 0.1);
    const x = 1000, y = 184 + i * 138, w = 530, h = 124;
    D.panel(ctx, x, y, w, h, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(m.c, 0.3), r: 15, alpha: a2 });
    D.text(ctx, m.t, x + 18, y + 28, { size: 10.4, family: 'mono', weight: 600, color: m.c, ls: 0.7, alpha: a2 });
    D.paragraph(ctx, m.d, x + 18, y + 54, w - 36, { size: 10.6, weight: 500, color: 'rgba(228,238,251,0.8)', lh: 1.45, maxLines: 4, alpha: a2 });
  });
  // Alt: polarizasyon kazancı/çapraz kayıp
  const cards = [
    { l: 'POLARİZASYON ÇEŞİTLEME', v: 'H ↔ V darbeler', s: 'Chaff ve karıştırıcı yanıtı değişir', c: cyan },
    { l: 'ÇAPRAZ POLARİZASYON', v: 'XPI / izolasyon', s: 'Anten saflığı ve malzeme dönmesi belirler', c: violet },
    { l: 'ÜÇÜNCÜ SERBESTLİK', v: 'frekans · zaman · uzay', s: 'Polarizasyon ölçüm kalitesini artırır', c: green },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.28 + i * 0.09, 0.1);
    statCard(ctx, 70 + i * 496, 606, 476, 134, { label: cd.l, value: cd.v, sub: cd.s, color: cd.c, alpha: a2, valueSize: 21 });
  });
  void red; void eqCard; void panelTitle;
}

export function renderCh07(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
