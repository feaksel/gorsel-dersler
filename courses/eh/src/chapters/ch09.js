// Bölüm 09 — Sinyal Tanıma ve Öğrenme (4 sahne)
import * as D from '../engine/draw.js';
import { PAL, drawPpi, drawSpectrum, drawPulseTrain, drawWave, drawBlock, pulseAlong, statCard, eqCard, panelTitle } from './eh-helpers.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand } = D;

function scene1(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Özellik Çıkarımı ve Deinterleaving', 'Ham darbe akışından özellik vektörü çıkar; PRI, RF ve yön tutarlılığıyla darbeler kaynaklarına ayrılır.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol: karışık akış → 3 iz
  const Lx = 70, Ly = 184, Lw = 900, Lh = 360;
  D.panel(ctx, Lx, Ly, Lw, Lh, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'DEINTERLEAVING · KARIŞIK AKIŞTAN KAYNAK İZLERİNE', Lx + 22, Ly + 27, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 0.9 });
  const ems = [
    { id: 'TRN-A', c: red, pri: 0.23, pw: 0.07, rf: 9.4, pwUs: 0.8, priUs: 420, aoa: 48, phase: 0.1 },
    { id: 'TRN-B', c: cyan, pri: 0.41, pw: 0.11, rf: 3.2, pwUs: 2.2, priUs: 1080, aoa: 315, phase: 0.4 },
    { id: 'TRN-C', c: violet, pri: 0.33, pw: 0.09, rf: 5.6, pwUs: 1.8, priUs: 760, aoa: 205, phase: 0.7 },
  ];
  const mx = Lx + 30, mw = Lw - 60;
  D.text(ctx, 'karışık darbe akışı', mx, Ly + 58, { size: 9, family: 'mono', color: 'rgba(204,220,242,0.52)' });
  D.line(ctx, mx, Ly + 124, mx + mw, Ly + 124, { color: 'rgba(255,255,255,0.1)', lw: 1 });
  ems.forEach((em, idx) => {
    const period = em.pri * mw, pwPx = Math.max(3, em.pw * mw), off = mod(t * 0.08 * mw + idx * 43, period);
    for (let px = mx - off; px < mx + mw + period; px += period) {
      const x1 = Math.max(mx, px), x2 = Math.min(mx + mw, px + pwPx);
      if (x2 > x1) {
        const h = 42 + idx * 7;
        const gg = ctx.createLinearGradient(0, Ly + 124 - h, 0, Ly + 124);
        gg.addColorStop(0, withAlpha(em.c, 0.86)); gg.addColorStop(1, withAlpha(em.c, 0.12));
        ctx.fillStyle = gg; ctx.fillRect(x1, Ly + 124 - h, x2 - x1, h);
        D.glowDot(ctx, x2, Ly + 124 - h, 1.8, em.c, 7, 0.8);
      }
    }
  });
  // ayrıştırma etiketi
  D.tag(ctx, Lx + Lw / 2, Ly + 146, 'PRI + RF + yön tutarlılığı → 3 kaynak', { color: '#1d1203', bg: amber, size: 9, align: 'center', weight: 700 });
  ems.forEach((em, i) => {
    const yy = Ly + 190 + i * 48;
    D.text(ctx, em.id, mx, yy, { size: 9.6, family: 'mono', weight: 600, color: em.c });
    D.text(ctx, `PRI ${em.priUs} µs`, mx + 54, yy, { size: 8.8, family: 'mono', color: 'rgba(214,228,247,0.54)' });
    const period = em.pri * (mw - 180), pwPx = Math.max(3, em.pw * (mw - 180)), off = mod(t * 0.08 * (mw - 180), period);
    D.line(ctx, mx + 160, yy, mx + mw, yy, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    for (let px = mx + 160 - off; px < mx + mw + period; px += period) {
      const x1 = Math.max(mx + 160, px), x2 = Math.min(mx + mw, px + pwPx);
      if (x2 > x1) { D.roundRect(ctx, x1, yy - 8, x2 - x1, 14, 3); ctx.fillStyle = withAlpha(em.c, 0.78); ctx.fill(); }
    }
  });
  D.text(ctx, 'Her darbenin TOA’sı, RF’si, PW’si, PRI’si ve AOA’sı özellik vektörünü oluşturur.', Lx + 22, Ly + Lh - 16, { size: 10.2, family: 'mono', color: 'rgba(214,228,247,0.68)' });

  // Sağ: özellik uzayı (RF vs PRI) kümeleri
  const Rx = 996, Ry = 184, Rw = 534, Rh = 360;
  D.panel(ctx, Rx, Ry, Rw, Rh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(cyan, 0.26), r: 18, alpha: al });
  D.text(ctx, 'ÖZELLİK UZAYI · RF vs PRI KÜMELERİ', Rx + 20, Ry + 27, { size: 10.2, family: 'mono', weight: 600, color: cyan, ls: 0.88 });
  const gx = Rx + 54, gy = Ry + 58, gw = Rw - 84, gh = 220;
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  D.text(ctx, 'RF (GHz) →', gx + gw, gy + gh + 18, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'right' });
  D.text(ctx, 'PRI (µs)', gx, gy - 8, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)' });
  const centers = [{ rf: 9.4, pri: 420, c: red, id: 'TRN-A' }, { rf: 3.2, pri: 1080, c: cyan, id: 'TRN-B' }, { rf: 5.6, pri: 760, c: violet, id: 'TRN-C' }];
  const fx = (rf) => gx + ((rf - 1) / 10) * gw;
  const fy = (pri) => gy + gh - ((pri - 100) / 1100) * gh;
  centers.forEach((c, ci) => {
    for (let k = 0; k < 7; k++) {
      const seed = ci * 17 + k;
      const rf = c.rf + (rand(seed) - 0.5) * 0.65 + 0.08 * Math.sin(t * 0.8 + k);
      const pri = c.pri + (rand(seed + 3) - 0.5) * 130 + 22 * Math.sin(t * 1.1 + k * 1.4);
      D.glowDot(ctx, fx(rf), fy(pri), 2.6, c.c, 7, 0.55 + 0.4 * Math.abs(Math.sin(t * 1.6 + k)));
    }
    D.circle(ctx, fx(c.rf), fy(c.pri), 26, { stroke: withAlpha(c.c, 0.22), lw: 1.2, dash: [4, 5] });
    D.text(ctx, c.id, fx(c.rf), fy(c.pri) - 34, { size: 8.8, family: 'mono', weight: 600, color: c.c, align: 'center' });
  });
  // alt: 5 özellik çipi
  const chips = ['TOA', 'RF', 'PW', 'PRI', 'AOA', 'GENLİK'];
  chips.forEach((ch, i) => {
    const x = Rx + 24 + (i % 3) * 166, y = Ry + 308 + Math.floor(i / 3) * 0;
    D.tag(ctx, x, y, ch, { color: cyan, bg: withAlpha(cyan, 0.08), border: withAlpha(cyan, 0.25), size: 8.6 });
  });
  // Alt kartlar
  const cards = [
    { l: 'ÖZELLİK ÇIKARIMI', v: 'PDW alanları', s: 'Her darbeden ölçülebilir vektör', c: cyan },
    { l: 'DEINTERLEAVING', v: 'kaynak gruplama', s: 'PRI, RF ve tarama deseni ipucu', c: amber },
    { l: 'BELİRSİZLİK', v: 'atlama / jitter', s: 'Birden çok hipotez birlikte izlenir', c: violet },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.24 + i * 0.09, 0.1);
    statCard(ctx, 70 + i * 496, 570, 476, 154, { label: cd.l, value: cd.v, sub: cd.s, color: cd.c, alpha: a2, valueSize: 21 });
  });
  void drawPpi; void drawSpectrum; void drawPulseTrain; void drawWave; void drawBlock; void pulseAlong; void eqCard; void panelTitle;
}

function scene2(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Sınıflandırma: Kural Tabanlıdan Makine Öğrenmesine', 'Kural tabanlı sistem şeffaftır ama kırılgan; öğrenen model esnek olabilir ama veri kalitesine ve denetime bağımlıdır.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol: kural tabanlı akış
  const Lx = 70, Ly = 184, Lw = 660, Lh = 350;
  D.panel(ctx, Lx, Ly, Lw, Lh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(cyan, 0.24), r: 18, alpha: al });
  D.text(ctx, 'KURAL TABANLI SINIFLANDIRMA', Lx + 22, Ly + 27, { size: 10.4, family: 'mono', weight: 600, color: cyan, ls: 0.9 });
  const rules = [
    ['RF 8–11 GHz & PW < 1,5 µs', '→ Takip radarı sınıfı'],
    ['RF 2–4 GHz & PRI > 900 µs', '→ Uzak arama sınıfı'],
    ['RF 5–6,5 GHz & PW 1–3 µs', '→ Yüzey araması'],
    ['Aksi halde', '→ Bilinmeyen / insan incelemesi'],
  ];
  rules.forEach(([cond, res], i) => {
    const yy = Ly + 76 + i * 62;
    const act = Math.floor(mod(t * 0.25, 1) * 4) === i;
    D.roundRect(ctx, Lx + 22, yy - 24, Lw - 44, 48, 11); ctx.fillStyle = withAlpha(act ? cyan : '#ffffff', act ? 0.12 : 0.025); ctx.fill();
    ctx.strokeStyle = withAlpha(cyan, act ? 0.55 : 0.14); ctx.lineWidth = 1.3; ctx.stroke();
    D.text(ctx, 'EĞER', Lx + 36, yy, { size: 8.6, family: 'mono', weight: 600, color: cyan, ls: 0.5 });
    D.text(ctx, cond, Lx + 80, yy, { size: 11, family: 'mono', weight: 500, color: '#eaf3ff' });
    D.text(ctx, res, Lx + 80, yy + 15, { size: 9.2, family: 'mono', color: act ? cyan : 'rgba(214,228,247,0.56)' });
  });
  D.text(ctx, 'Şeffaf ve açıklanabilir; ancak ölçümler kayarsa kurallar kırılır.', Lx + 22, Ly + Lh - 18, { size: 10.2, family: 'mono', color: 'rgba(214,228,247,0.68)' });

  // Orta: ML karar sınırı
  const Mx = 756, My = 184, Mw = 420, Mh = 350;
  D.panel(ctx, Mx, My, Mw, Mh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(violet, 0.26), r: 18, alpha: al });
  D.text(ctx, 'ÖĞRENEN MODEL · KARAR SINIRI', Mx + 20, My + 27, { size: 10.2, family: 'mono', weight: 600, color: violet, ls: 0.85 });
  const gx = Mx + 38, gy = My + 58, gw = Mw - 64, gh = 220;
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  D.text(ctx, 'özellik 1 →', gx + gw, gy + gh + 18, { size: 8.6, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'right' });
  D.text(ctx, 'özellik 2', gx, gy - 8, { size: 8.6, family: 'mono', color: 'rgba(204,220,242,0.46)' });
  // iki sınıf noktaları (aynı 2D uzayda)
  const cls = [];
  for (let i = 0; i < 28; i++) { cls.push({ x: 0.24 + (rand(i * 2.1 + 1) - 0.5) * 0.34, y: 0.68 + (rand(i * 3.7 + 2) - 0.5) * 0.34, c: cyan }); }
  for (let i = 0; i < 28; i++) { cls.push({ x: 0.74 + (rand(i * 4.3 + 5) - 0.5) * 0.34, y: 0.28 + (rand(i * 6.1 + 3) - 0.5) * 0.34, c: amber }); }
  // karar sınırı (hafif dalgalanan)
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 60; i++) {
    const uu = i / 60;
    const xx = gx + uu * gw, yy = gy + gh - (0.5 + 0.3 * (uu - 0.5) + 0.05 * Math.sin(uu * 9 + t * 0.6)) * gh;
    if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
  }
  ctx.strokeStyle = withAlpha(violet, 0.9); ctx.lineWidth = 2.4; ctx.setLineDash([6, 4]); ctx.stroke(); ctx.restore();
  cls.forEach((p, i) => {
    const wobX = 0.018 * Math.sin(t * 1.1 + i * 0.8), wobY = 0.015 * Math.cos(t * 0.9 + i);
    const px = gx + (p.x + wobX) * gw, py = gy + gh - (p.y + wobY) * gh;
    // sınıflandırma: sınırın üstü mü altı mı?
    const boundaryY = 0.5 + 0.3 * (p.x - 0.5) + 0.05 * Math.sin(p.x * 9 + t * 0.6);
    const predCyan = p.y > boundaryY;
    const correct = (predCyan && p.c === cyan) || (!predCyan && p.c === amber);
    D.circle(ctx, px, py, correct ? 3.4 : 5.2, { fill: withAlpha(p.c, 0.78), stroke: correct ? null : red, lw: 1.8 });
  });
  D.text(ctx, 'yanlış sınıflandırma kırmızı halka ile işaretli', gx, gy + gh + 34, { size: 8.8, family: 'mono', color: red });

  // Sağ: ML ağı + doğruluk
  const Rx = 1200, Ry = 184, Rw = 330, Rh = 350;
  D.panel(ctx, Rx, Ry, Rw, Rh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(green, 0.26), r: 18, alpha: al });
  D.text(ctx, 'MODEL KATMANLARI', Rx + 20, Ry + 27, { size: 10.2, family: 'mono', weight: 600, color: green, ls: 0.85 });
  const layers = [3, 5, 5, 2];
  layers.forEach((n, li) => {
    const lx = Rx + 56 + li * 68;
    for (let k = 0; k < n; k++) {
      const ly = Ry + 74 + (k - (n - 1) / 2) * 28;
      const pulse = 0.3 + 0.6 * Math.abs(Math.sin(t * 2.2 - li * 0.8 + k));
      if (li < layers.length - 1) {
        const nn = layers[li + 1];
        for (let k2 = 0; k2 < nn; k2++) {
          const ny = Ry + 74 + (k2 - (nn - 1) / 2) * 28;
          D.line(ctx, lx, ly, lx + 68, ny, { color: withAlpha(violet, 0.08 + 0.05 * pulse), lw: 1 });
        }
      }
      D.circle(ctx, lx, ly, 7, { fill: withAlpha(li === layers.length - 1 ? green : violet, 0.18 + 0.2 * pulse), stroke: withAlpha(li === layers.length - 1 ? green : violet, 0.7), lw: 1.5 });
    }
  });
  // doğruluk barları
  const bars = [['Eğitim', 0.94, green], ['Test', 0.81, amber], ['Yeni ortam', 0.63, red]];
  bars.forEach(([l, v, c], i) => {
    const yy = Ry + 196 + i * 44;
    D.text(ctx, l, Rx + 20, yy, { size: 9, family: 'mono', color: 'rgba(214,228,247,0.64)' });
    D.roundRect(ctx, Rx + 106, yy - 9, 190, 10, 5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, Rx + 106, yy - 9, 190 * v * (0.96 + 0.04 * Math.sin(t * 1.3 + i)), 10, 5); ctx.fillStyle = c; ctx.fill();
    D.text(ctx, `%${Math.round(v * 100)}`, Rx + 310, yy, { size: 9.6, family: 'mono', weight: 600, color: c, align: 'right' });
  });
  D.text(ctx, 'Eğitimde yüksek, sahada daha düşük doğruluk: genelleme ve dağılım kayması.', Rx + 20, Ry + Rh - 18, { size: 9, family: 'mono', color: 'rgba(214,228,247,0.56)', maxWidth: Rw - 40 });

  // Alt: karşılaştırma kartları
  const cards = [
    { l: 'KURAL TABANLI', v: 'şeffaf · kırılgan', s: 'Açık mantık; kayma ve gürültüde hata', c: cyan, k: 0 },
    { l: 'MAKİNE ÖĞRENMESİ', v: 'esnek · veriye bağımlı', s: 'Örneklerden sınır öğrenir; OOD riski', c: violet, k: 1 },
    { l: 'GÜVEN & RET', v: 'emin değilse insan', s: 'Belirsizlik tahmini + insan denetimi', c: green, k: 2 },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.24 + i * 0.09, 0.1);
    statCard(ctx, 70 + i * 496, 560, 476, 164, { label: cd.l, value: cd.v, sub: cd.s, color: cd.c, alpha: a2, valueSize: 21 });
  });
  void drawPpi; void drawBlock; void pulseAlong; void eqCard;
}

function scene3(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Veri Kalitesi, Kaydırma ve Belirsizlik', 'Gürültülü spektrumda ölçümler kayar, etiketler eksik olabilir; karışıklık matrisi ve güven kalibrasyonu şarttır.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol: dağılım kayması (feature drift)
  const Lx = 70, Ly = 184, Lw = 860, Lh = 340;
  D.panel(ctx, Lx, Ly, Lw, Lh, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'ÖZELLİK KAYMASI · EĞİTİM DAĞILIMI vs SAHA', Lx + 22, Ly + 27, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 0.9 });
  const gx = Lx + 46, gy = Ly + 70, gw = Lw - 80, gh = 178, base = gy + gh;
  D.line(ctx, gx, base, gx + gw, base, { color: 'rgba(255,255,255,0.15)', lw: 1.2 });
  D.text(ctx, 'ölçülen özellik (ör. RF kayması) →', gx + gw, base + 18, { size: 8.8, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'right' });
  // iki çan eğrisi: eğitim (sabit) ve saha (kayar)
  const meanTrain = 0.4, meanField = 0.4 + 0.16 * (0.5 + 0.5 * Math.sin(t * 0.35));
  const gauss = (u, mu) => Math.exp(-Math.pow((u - mu) / 0.11, 2));
  const drawCurve = (mu, col, dash, fill) => {
    ctx.save(); ctx.beginPath();
    for (let i = 0; i <= 160; i++) { const uu = i / 160; const xx = gx + uu * gw, yy = base - gauss(uu, mu) * gh * 0.86; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
    if (fill) { ctx.lineTo(gx + gw, base); ctx.lineTo(gx, base); ctx.closePath(); ctx.fillStyle = withAlpha(col, 0.1); ctx.fill(); }
    ctx.strokeStyle = col; ctx.lineWidth = 2.4; if (dash) ctx.setLineDash([6, 4]); ctx.stroke(); ctx.restore();
  };
  drawCurve(meanTrain, cyan, false, true);
  drawCurve(meanField, amber, true, true);
  D.text(ctx, 'eğitim dağılımı', gx + meanTrain * gw, base - gh * 0.9, { size: 9.4, family: 'mono', weight: 600, color: cyan, align: 'center' });
  D.text(ctx, 'saha dağılımı (kaymış)', gx + meanField * gw, base - gh * 0.72, { size: 9.4, family: 'mono', weight: 600, color: amber, align: 'center' });
  // ret bölgesi
  const retX1 = gx + (meanTrain - 0.2) * gw, retX2 = gx + (meanTrain + 0.2) * gw;
  ctx.fillStyle = withAlpha(red, 0.07); ctx.fillRect(retX1, gy, retX2 - retX1, gh);
  D.text(ctx, 'eğitim kapsama aralığı', (retX1 + retX2) / 2, gy + 14, { size: 8.6, family: 'mono', color: withAlpha(red, 0.8), align: 'center' });
  D.text(ctx, 'Kayma büyüdükçe modelin gördüğü örnekler eğitim kapsamasının dışına çıkar; güven düşmelidir.', Lx + 22, Ly + Lh - 18, { size: 10.2, family: 'mono', color: 'rgba(214,228,247,0.68)' });

  // Sağ: karışıklık matrisi
  const Rx = 956, Ry = 184, Rw = 574, Rh = 340;
  D.panel(ctx, Rx, Ry, Rw, Rh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(violet, 0.26), r: 18, alpha: al });
  D.text(ctx, 'KARIŞIKLIK MATRİSİ · 3 SINIF (ÖRNEK)', Rx + 20, Ry + 27, { size: 10.2, family: 'mono', weight: 600, color: violet, ls: 0.9 });
  const labels = ['A', 'B', 'C'];
  const mat = [
    [86, 9, 5],
    [7, 74, 19],
    [4, 12, 84],
  ];
  const mx = Rx + 108, my = Ry + 62, cell = 62;
  labels.forEach((l, i) => {
    D.text(ctx, `Tahmin ${l}`, mx + i * cell + cell / 2, my - 12, { size: 8.8, family: 'mono', weight: 600, color: 'rgba(204,220,242,0.56)', align: 'center' });
    D.text(ctx, `Gerçek ${l}`, mx - 22, my + i * cell + cell / 2 + 4, { size: 8.8, family: 'mono', weight: 600, color: 'rgba(204,220,242,0.56)', align: 'right' });
    for (let j = 0; j < 3; j++) {
      const v = mat[i][j];
      const diag = i === j;
      const pulse = 0.86 + 0.14 * Math.sin(t * 1.2 + i + j);
      D.roundRect(ctx, mx + j * cell + 4, my + i * cell + 4, cell - 8, cell - 8, 9);
      ctx.fillStyle = withAlpha(diag ? green : v > 12 ? red : amber, (v / 100) * 0.75 * pulse + 0.05); ctx.fill();
      ctx.strokeStyle = withAlpha(diag ? green : amber, 0.24); ctx.lineWidth = 1; ctx.stroke();
      D.text(ctx, `${v}%`, mx + j * cell + cell / 2, my + i * cell + cell / 2 + 5, { size: 13, family: 'mono', weight: 600, color: '#f4f8fd', align: 'center' });
    }
  });
  // sağ taraf: kalibrasyon / güven
  const cx = Rx + 336;
  D.text(ctx, 'GÜVEN KALİBRASYONU', cx, Ry + 74, { size: 9, family: 'mono', weight: 600, color: amber, ls: 0.5 });
  D.line(ctx, cx, Ry + 142, cx + 190, Ry + 142, { color: 'rgba(255,255,255,0.14)', lw: 1 });
  D.line(ctx, cx + 190, Ry + 88, cx + 190, Ry + 142, { color: 'rgba(255,255,255,0.14)', lw: 1 });
  // ideal çapraz + ölçülen eğri
  ctx.save(); ctx.beginPath(); ctx.moveTo(cx, Ry + 142); ctx.lineTo(cx + 190, Ry + 88); ctx.strokeStyle = withAlpha(green, 0.55); ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 40; i++) { const uu = i / 40; const v = uu * uu * 0.92 + 0.02 * Math.sin(t * 2 + uu * 8); const xx = cx + uu * 190, yy = Ry + 142 - v * 54; if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = amber; ctx.lineWidth = 2.2; ctx.stroke(); ctx.restore();
  D.text(ctx, 'aşırı güven', cx + 80, Ry + 118, { size: 8.6, family: 'mono', weight: 600, color: amber });
  D.text(ctx, 'güven →', cx + 190, Ry + 162, { size: 8.6, family: 'mono', color: 'rgba(204,220,242,0.46)', align: 'right' });
  D.text(ctx, 'Modelin “%90 eminim” dediği örneklerde gerçek doğruluk daha düşükse', cx, Ry + 190, { size: 8.8, family: 'mono', color: 'rgba(214,228,247,0.6)', maxWidth: 214 });
  D.text(ctx, 'kalibrasyon gerekir; aksi halde insan yanlış güvenle karar verir.', cx, Ry + 212, { size: 8.8, family: 'mono', color: 'rgba(214,228,247,0.6)', maxWidth: 214 });
  D.text(ctx, 'Sınıf dengesizliğinde yüksek doğruluk yanıltıcı olabilir; sınıf başına metriklere bak.', Rx + 20, Ry + Rh - 18, { size: 9.8, family: 'mono', color: 'rgba(214,228,247,0.66)', maxWidth: Rw - 40 });

  // Alt: 3 kart
  const cards = [
    { l: 'VERİ KALİTESİ', v: 'etiket + kalibrasyon', s: 'Sıcaklık, nem ve anten açısı özellikleri kaydırır', c: cyan },
    { l: 'SINIF DENGESİZLİĞİ', v: 'doğruluk ≠ yeterlilik', s: 'Küçük sınıfın hatası büyük sonuç doğurur', c: amber },
    { l: 'BELİRSİZLİK', v: 'emin değilse söyle', s: 'Ret mekanizması yanlış teşhisten iyidir', c: green },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.24 + i * 0.09, 0.1);
    statCard(ctx, 70 + i * 496, 550, 476, 174, { label: cd.l, value: cd.v, sub: cd.s, color: cd.c, alpha: a2, valueSize: 21 });
  });
  void drawPpi;
}

function scene4(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Otonom EH ve İnsan Denetimi', 'Bilişsel döngü hızlıdır; ama açıklanabilirlik, test ve insan gözetimi olmadan hız riski büyütür.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Sol: hızlı döngü / insan kapısı
  const Lx = 70, Ly = 184, Lw = 500, Lh = 330;
  D.panel(ctx, Lx, Ly, Lw, Lh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(cyan, 0.24), r: 16, alpha: al });
  D.text(ctx, 'HIZLI DÖNGÜ · İNSAN KAPISI', Lx + 20, Ly + 26, { size: 10.2, family: 'mono', weight: 600, color: cyan, ls: 0.85 });
  const rows = [
    ['Algıla / ölç', 'otonom', green],
    ['Sınıflandır', 'model + güven', amber],
    ['Önceliklendir', 'politika', amber],
    ['Yetkili aksiyon', 'insan onayı', red],
  ];
  rows.forEach(([k, v, c], i) => {
    const yy = Ly + 66 + i * 54;
    D.roundRect(ctx, Lx + 20, yy - 22, Lw - 40, 42, 9); ctx.fillStyle = withAlpha(c, 0.07); ctx.fill();
    D.text(ctx, k, Lx + 34, yy + 4, { size: 10.6, family: 'mono', weight: 500, color: '#eaf3ff' });
    D.text(ctx, v, Lx + Lw - 34, yy + 4, { size: 9.8, family: 'mono', weight: 600, color: c, align: 'right' });
  });
  D.text(ctx, 'Hız ile hesap verebilirlik arasındaki denge tasarımın parçasıdır.', Lx + 20, Ly + Lh - 16, { size: 9.4, family: 'mono', color: 'rgba(214,228,247,0.64)', maxWidth: Lw - 40 });

  // Merkez: bilişsel döngü
  const cx = 800, cy = 378, R = 150;
  ctx.save(); ctx.translate(cx, cy);
  ctx.beginPath(); ctx.arc(0, 0, R + 38, 0, TAU); ctx.strokeStyle = withAlpha(amber, 0.22); ctx.lineWidth = 2; ctx.setLineDash([10, 10]); ctx.stroke();
  ctx.rotate(t * 0.14);
  ctx.beginPath(); ctx.arc(0, 0, R + 24, 0, TAU); ctx.strokeStyle = withAlpha(cyan, 0.15); ctx.lineWidth = 1.4; ctx.setLineDash([3, 9]); ctx.stroke();
  ctx.restore();
  const stages = [
    { l: 'GÖZLE', s: 'sensör + özellik', c: cyan, a: -90 },
    { l: 'YORUMLA', s: 'bağlam + belirsizlik', c: amber, a: 0 },
    { l: 'KARAR VER', s: 'politika + yetki', c: red, a: 90 },
    { l: 'UYGULA', s: 'geri bildirim', c: green, a: 180 },
  ];
  stages.forEach((st, i) => {
    const rad = (st.a * Math.PI) / 180;
    const nx = cx + Math.cos(rad) * R, ny = cy + Math.sin(rad) * R;
    D.circle(ctx, nx, ny, 46, { fill: 'rgba(8,14,26,0.94)', stroke: withAlpha(st.c, 0.55), lw: 2 });
    D.text(ctx, st.l, nx, ny - 5, { size: 10.8, family: 'mono', weight: 600, color: st.c, align: 'center', maxWidth: 86 });
    D.text(ctx, st.s, nx, ny + 12, { size: 7.8, family: 'mono', color: 'rgba(214,228,247,0.62)', align: 'center', maxWidth: 84 });
  });
  ctx.save(); ctx.translate(cx, cy);
  for (let k = 0; k < 4; k++) {
    const a0 = (k * 90 - 68) * Math.PI / 180, a1 = (k * 90 + 68) * Math.PI / 180;
    ctx.beginPath(); ctx.arc(0, 0, R, a0, a1); ctx.strokeStyle = withAlpha([cyan, amber, red, green][k], 0.28); ctx.lineWidth = 2; ctx.stroke();
  }
  const dotA = mod(t * 0.35, 1) * TAU - Math.PI / 2;
  D.glowDot(ctx, Math.cos(dotA) * R, Math.sin(dotA) * R, 4.2, '#ffffff', 12, 0.95);
  ctx.restore();
  D.circle(ctx, cx, cy, 68, { fill: 'rgba(8,14,26,0.94)', stroke: withAlpha(amber, 0.55), lw: 2 });
  D.text(ctx, 'İNSAN', cx, cy - 10, { size: 16, family: 'display', weight: 600, color: amber, align: 'center' });
  D.text(ctx, 'DENETİMİ', cx, cy + 9, { size: 16, family: 'display', weight: 600, color: amber, align: 'center' });
  D.text(ctx, 'onay · ret · devralma', cx, cy + 30, { size: 8.2, family: 'mono', color: 'rgba(214,228,247,0.62)', align: 'center' });

  // Sağ: ilkeler
  const Rx = 1040, Ry = 184, Rw = 490, Rh = 330;
  D.panel(ctx, Rx, Ry, Rw, Rh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(red, 0.26), r: 16, alpha: al });
  D.text(ctx, 'TASARIM İLKELERİ · NEDEN İNSAN DENETİMİ?', Rx + 20, Ry + 26, { size: 10.2, family: 'mono', weight: 600, color: red, ls: 0.82 });
  const principles = [
    ['Yanlış sınıflandırma', 'Dost yayın karıştırılmamalı; belirsizlikte ret.', red],
    ['Açıklanabilirlik', 'Kararın gerekçesi izlenebilmelidir.', amber],
    ['Test & doğrulama', 'Senaryo setleri ve sınır durumları sınanmalı.', cyan],
    ['Güvenli geri çekilme', 'Manuel devralma ve güvenli mod hazır olmalı.', green],
    ['Hesap verebilirlik', 'Sorumluluk zinciri net tanımlanmalıdır.', violet],
  ];
  principles.forEach(([k, v, c], i) => {
    const yy = Ry + 58 + i * 52;
    D.circle(ctx, Rx + 30, yy - 3, 4.4, { fill: withAlpha(c, 0.3), stroke: c, lw: 1.4 });
    D.text(ctx, k, Rx + 44, yy - 4, { size: 10.2, family: 'mono', weight: 600, color: c });
    D.text(ctx, v, Rx + 44, yy + 13, { size: 9.4, family: 'mono', color: 'rgba(214,228,247,0.66)', maxWidth: Rw - 64 });
  });

  // Alt kartlar
  const cards = [
    { l: 'OTONOMİ DÜZEYİ', v: 'görevle tanımlı', s: 'Hangi kararlar sistemde, hangileri insanda?', c: cyan },
    { l: 'AÇIKLANABİLİRLİK', v: 'karar gerekçesi', s: 'Kara kutu karar operatöre güven vermez', c: amber },
    { l: 'HESAP VEREBİLİRLİK', v: 'zincir net', s: 'Sorumluluk modele değil, sürece bağlanır', c: green },
    { l: 'KAPSAM', v: 'eğitim + farkındalık', s: 'Bu ders operasyonel sistem tarifi vermez', c: red },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.24 + i * 0.08, 0.1);
    statCard(ctx, 70 + i * 370, 600, 350, 112, { label: cd.l, value: cd.v, sub: cd.s, color: cd.c, alpha: a2, valueSize: 18 });
  });
  D.panel(ctx, 70, 726, 1460, 54, { fill: 'rgba(8,14,26,0.74)', stroke: withAlpha(amber, 0.24), r: 13, alpha: appear(u, 0.42, 0.1) });
  D.text(ctx, 'Otonom bir sistemin yapabileceklerini ve yapamayacaklarını tasarımda yazmak, sonradan hata ayıklamaktan güvenlidir.', 800, 758, { size: 10.8, family: 'mono', color: 'rgba(232,241,253,0.8)', align: 'center', alpha: appear(u, 0.42, 0.1) });
  void drawPpi; void drawWave; void drawBlock;
}

export function renderCh09(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
