// Bölüm 04 — Spektrum Analizörü (5 sahne)
import * as D from '../engine/draw.js';
import * as H from '../engine/hud.js';

const { TAU, clamp, lerp, mod, withAlpha, text, circle, line, roundRect, panel, glowDot, arrow } = D;
const { amber: A, cyan: B, green: G, red: R, violet: V, white } = H.C;

function freqLabels(ctx, r, labels, color = 'rgba(200,224,246,0.55)') {
  labels.forEach((l) => {
    const x = r.x + l.p * r.w;
    line(ctx, x, r.y + r.h - 5, x, r.y + r.h, { color, lw: 1 });
    text(ctx, l.l, x, r.y + r.h - 10, { size: 8.8, family: 'mono', color, align: 'center' });
  });
}

function scene1(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Frekans Alanına Bakmak', 'Spektrum analizörü genliği frekansa karşı çizer. Merkez 1,000 GHz, span 10 MHz ve RBW 10 kHz ile iki tonu, gürültü tabanını ve süpürmeyi izleriz.');

  // Sol: fotoğraf
  H.photo(ctx, 'img/history/hp8560e.webp', 90, 222, 390, 236, {
    badge: '30 Hz – 2,9 GHz', caption: 'HP 8560E spektrum analizörü', credit: 'T. Schanz · CC BY-SA 4.0', t, accent: A,
  });
  H.readout(ctx, 90, 472, 190, 78, 'MERKEZ FREKANS', '1,000 GHz', { color: A, size: 17 });
  H.readout(ctx, 292, 472, 188, 78, 'SPAN', '10,0 MHz', { color: B, size: 18 });
  H.readout(ctx, 90, 562, 190, 78, 'RBW', '10 kHz', { color: G, size: 19 });
  H.readout(ctx, 292, 562, 188, 78, 'REF SEVİYE', '0 dBm', { color: V, size: 19 });
  H.chip(ctx, 90, 662, 'GERÇEK ARŞİV FOTOĞRAFI · WIKIMEDIA COMMONS', { color: B, size: 9 });

  // Sağ: büyük spektrum ekranı
  const sc = H.screen(ctx, 510, 218, 1000, 392, { label: 'SPEKTRUM · 1,000 GHz MERKEZ', sub: 'SPAN 10 MHz · RBW 10 kHz · VBW 10 kHz · REF 0 dBm', color: B, cols: 10, rows: 8 });
  const sweep = mod(t * 0.22, 1);
  const spec = (u) => {
    const f = 0.992 + u * 0.016; // GHz
    const noise = -112 + 3.2 * Math.sin(u * 61 + t * 4.3) + 2.1 * Math.sin(u * 137 - t * 6.1) + 1.4 * Math.sin(u * 29 + t * 2.7);
    const p1 = 1 - 10 * Math.abs(f - 1.0) / 0.05;
    const tone1 = -Math.max(0, (f - 1.0) ** 2) / (0.00006 ** 2);
    const tone2 = -Math.max(0, (f - 1.0038) ** 2) / (0.000065 ** 2);
    let db = noise;
    db = Math.max(db, -110 + 109 * Math.exp(tone1));
    db = Math.max(db, -118 + 88 * Math.exp(tone2));
    // süpürme parlaması: süpürme çizgisinin solunda iz daha parlak
    return db;
  };
  H.spectrumTrace(ctx, sc, spec, { minDb: -130, maxDb: 10, color: A, lw: 2.2, glow: 12, gridY: 0 });
  // dikey ızgara
  for (let i = 1; i < 10; i++) { const gx = sc.x + (sc.w * i) / 10; line(ctx, gx, sc.y, gx, sc.y + sc.h, { color: 'rgba(255,255,255,0.05)', lw: 1 }); }
  freqLabels(ctx, sc, [{ p: 0, l: '995 MHz' }, { p: 0.5, l: '1,000 GHz' }, { p: 1, l: '1,005 GHz' }]);
  // süpürme çizgisi
  const sx = sc.x + sweep * sc.w;
  line(ctx, sx, sc.y + 6, sx, sc.y + sc.h - 6, { color: withAlpha(B, 0.65), lw: 1.6 });
  glowDot(ctx, sx, sc.y + sc.h - 16, 3.4, B, 10, 0.9);
  // marker 1
  const m1x = sc.x + sc.w * (0.5 + 0.0005 * Math.sin(t * 0.5));
  const m1y = sc.y + sc.h - ((0 - -130) / 140) * sc.h;
  glowDot(ctx, m1x, m1y, 4.6, G, 14, 1);
  line(ctx, m1x, m1y, m1x + 80, m1y - 42, { color: withAlpha(G, 0.6), lw: 1.2 });
  H.chip(ctx, m1x + 82, m1y - 42, 'M1  1,000 GHz  +0,0 dBm', { color: G, size: 9.6 });
  // ikinci ton marker
  const m2x = sc.x + sc.w * (0.5 + 0.0038 / 0.016); // normalized position of 1.0038? span half = 5 MHz = 0.005 GHz → p=0.5+0.0038/0.010*0.5? compute properly:
  const p2 = 0.5 + (0.0038 / 0.010) * 0.5;
  const m2xx = sc.x + sc.w * p2;
  const m2y = sc.y + sc.h - ((-30 - -130) / 140) * sc.h;
  glowDot(ctx, m2xx, m2y, 4, B, 12, 0.9);
  text(ctx, 'M2  −30 dBm', m2xx - 8, m2y - 14, { size: 9.4, family: 'mono', weight: 600, color: B, align: 'right' });
  // süpürme göstergesi alt bilgi
  text(ctx, `SWEEP ${H.num(sweep, 2)} / 1,00`, sc.x + 10, sc.y + sc.h - 30, { size: 9.4, family: 'mono', weight: 600, color: B });

  // Alt blok diyagramı
  const blocks = [
    { t: 'RF GİRİŞ', s: 'zayıflatıcı', c: A },
    { t: 'KARIŞTIRICI', s: 'yerel osilatör', c: B },
    { t: 'IF SÜZGEÇ', s: 'RBW', c: G },
    { t: 'DEDEKTÖR', s: 'log · örnekleme', c: V },
    { t: 'EKRAN', s: 'frekans ekseni', c: A },
  ];
  blocks.forEach((b, i) => {
    const x = 90 + i * 290, y = 632;
    const act = 0.3 + 0.6 * Math.pow(Math.max(0, Math.sin(t * 1.7 - i * 0.8)), 2);
    H.block(ctx, x, y, 262, 54, b.t, b.s, { color: b.c, active: act, titleSize: 12 });
    if (i < blocks.length - 1) H.flow(ctx, x + 264, y + 27, x + 288, y + 27, t, { color: b.c, speed: 0.6, dots: 2, lw: 1.5 });
  });
}

function scene2(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('RBW, VBW ve Tarama Süresi', 'İki tonu ayırmak RBW’ye bağlıdır. Tarama süresi ≈ 2,5 · span / RBW²; RBW on kat küçülünce süre 100 kat uzar: 0,25 s → 25 s.');

  // Sol: iki ton çözünürlüğü
  const sc = H.screen(ctx, 90, 222, 840, 330, { label: 'İKİ TON · Δf = 25 kHz', sub: 'RBW değişirken çözünürlük', color: B, cols: 10, rows: 8 });
  const rbw = 4 + 44 * Math.pow(0.5 + 0.5 * Math.sin(t * 0.38 - 0.6), 1.6); // 4 .. 48 kHz
  const spec = (u) => {
    const f = (u - 0.5) * 100; // kHz offset
    const w = rbw * 0.425;
    const g = (df) => Math.exp(-((f - df) ** 2) / (2 * w * w));
    const noise = -108 + 2.4 * Math.sin(u * 90 + t * 5) + 1.6 * Math.sin(u * 160 - t * 3.2);
    const tone = -8 + 10 * Math.log10(Math.max(1e-9, g(-12.5) + g(12.5)));
    return Math.max(noise, tone);
  };
  H.spectrumTrace(ctx, sc, spec, { minDb: -120, maxDb: 10, color: A, lw: 2.3, glow: 12, gridY: 0 });
  freqLabels(ctx, sc, [{ p: 0, l: '−50 kHz' }, { p: 0.5, l: '1,000 GHz' }, { p: 1, l: '+50 kHz' }]);
  // iki ton işaretleri
  [-12.5, 12.5].forEach((df) => {
    const px = sc.x + sc.w * (0.5 + df / 100);
    line(ctx, px, sc.y + 28, px, sc.y + sc.h - 28, { color: withAlpha(B, 0.45), lw: 1.2, dash: [4, 4] });
  });
  [{ x: -12.5, l: 'f1 −8 dBm', c: G }, { x: 12.5, l: 'f2 −8 dBm', c: B }].forEach((m) => {
    const px = sc.x + sc.w * (0.5 + m.x / 100);
    const py = sc.y + sc.h - ((-8 - -120) / 130) * sc.h;
    glowDot(ctx, px, py, 3.8, m.c, 10, 0.9);
    text(ctx, m.l, px + (m.x < 0 ? -8 : 8), py - 10, { size: 9.4, family: 'mono', weight: 700, color: m.c, align: m.x < 0 ? 'right' : 'left' });
  });
  text(ctx, `RBW = ${H.num(rbw, 0)} kHz · ${rbw < 15 ? 'iki ton ayrık' : rbw < 28 ? 'kısmen ayrık' : 'tek tepeye birleşti'}`, sc.x + 12, sc.y + 20, { size: 10.5, family: 'mono', weight: 600, color: rbw < 28 ? G : R });
  // RBW süzgeç şekli küçük gösterim
  const fw = 40 + rbw * 2.8;
  line(ctx, sc.x + sc.w - 180, sc.y + sc.h - 38, sc.x + sc.w - 20, sc.y + sc.h - 38, { color: 'rgba(255,255,255,0.25)', lw: 1.4 });
  ctx.save(); ctx.beginPath(); ctx.moveTo(sc.x + sc.w - 180, sc.y + sc.h - 38);
  ctx.lineTo(sc.x + sc.w - 100 - fw / 2, sc.y + sc.h - 38); ctx.lineTo(sc.x + sc.w - 100 - fw / 4, sc.y + sc.h - 62); ctx.lineTo(sc.x + sc.w - 100 + fw / 4, sc.y + sc.h - 62); ctx.lineTo(sc.x + sc.w - 100 + fw / 2, sc.y + sc.h - 38); ctx.lineTo(sc.x + sc.w - 20, sc.y + sc.h - 38); ctx.strokeStyle = B; ctx.lineWidth = 1.7; ctx.stroke(); ctx.restore();
  text(ctx, 'IF süzgeç eğrisi', sc.x + sc.w - 100, sc.y + sc.h - 74, { size: 8.8, family: 'mono', color: withAlpha(B, 0.7), align: 'center' });

  // Sağ: tarama süresi hesabı
  panel(ctx, 960, 222, 550, 330, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'TARAMA SÜRESİ', 984, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  text(ctx, 'ST ≈ 2,5 · span / RBW²', 984, 292, { size: 20, family: 'mono', weight: 700, color: '#f4f8fd' });
  H.readout(ctx, 984, 312, 240, 84, 'SPAN 10 MHz · RBW 10 kHz', '0,25 s', { color: G, sub: '10×10⁶ / (10⁴)² × 2,5', size: 22 });
  H.readout(ctx, 1238, 312, 248, 84, 'SPAN 10 MHz · RBW 1 kHz', '25 s', { color: R, sub: 'RBW 10× küçük → süre 100×', size: 22 });
  // süpürme ilerleme çubuğu (canlı)
  text(ctx, 'süpürme ilerlemesi', 984, 430, { size: 9.8, family: 'mono', color: 'rgba(206,226,246,0.55)' });
  roundRect(ctx, 984, 440, 502, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
  const sw = mod(t * 0.35, 1);
  const g = ctx.createLinearGradient(984, 0, 1486, 0); g.addColorStop(0, withAlpha(B, 0.6)); g.addColorStop(1, A);
  roundRect(ctx, 984, 440, sw * 502, 12, 6); ctx.fillStyle = g; ctx.fill();
  glowDot(ctx, 984 + sw * 502, 446, 4, A, 12, 1);
  text(ctx, 'Hızlı ölçüm için spanı daraltın ya da RBW’yi büyütün.', 984, 484, { size: 11, family: 'body', weight: 500, color: 'rgba(220,234,248,0.68)' });
  text(ctx, 'VBW: video süzgeci, gürültüyü yumuşatır;', 984, 508, { size: 11, family: 'body', weight: 500, color: 'rgba(220,234,248,0.68)' });
  text(ctx, 'frekans çözünürlüğünü değiştirmez.', 984, 528, { size: 11, family: 'body', weight: 500, color: 'rgba(220,234,248,0.68)' });

  // Alt üç kart
  const cards = [
    { l: 'ÇÖZÜNÜRLÜK KURALI', v: 'RBW ≲ Δf', s: '25 kHz ayrım için ≈ 10 kHz RBW', c: G },
    { l: 'VBW', v: 'Gürültüyü yumuşatır', s: 'RBW’den bağımsız video süzgeci', c: B },
    { l: 'RBW ÷ 10', v: 'Süre × 100', s: '0,25 s → 25 s · gürültü −10 dB', c: A },
  ];
  cards.forEach((c, i) => H.readout(ctx, 90 + i * 480, 576, 460, 96, c.l, c.v, { color: c.c, sub: c.s, size: 19 }));
}

function scene3(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('DANL ve Gürültü Tabanı', 'DANL ≈ −174 dBm/Hz + NF + 10·log(RBW). NF 10 dB ve RBW 10 kHz için taban −124 dBm’dir; 1 kHz RBW’de −134 dBm’ye iner, 10 dB zayıflatma tabanı 10 dB yükseltir.');

  // Sol: ekran — RBW ve zayıflama canlı değişir
  const sc = H.screen(ctx, 90, 222, 850, 340, { label: 'GÜRÜLTÜ TABANI · CANLI', sub: 'NF = 10 dB · REF −70 dBm', color: B, cols: 10, rows: 8 });
  // canlı RBW ve att cyc
  const cyc = 0.5 + 0.5 * Math.sin(t * 0.3);
  const rbwKHz = 10 ** (Math.log10(1) + cyc * Math.log10(10)); // 1 .. 10 kHz
  const att = 10 * Math.floor(mod(t * 0.12, 3));
  const floor = -174 + 10 + 10 * Math.log10(rbwKHz * 1000) + att;
  const spec = (u) => {
    const noise = floor + 2.6 * Math.sin(u * 80 + t * 4.2) + 1.8 * Math.sin(u * 171 - t * 5.8) + 1.4 * Math.sin(u * 41 + t * 2.4);
    const tone = -30 - 42 * ((u - 0.62) / 0.024) ** 2;
    return Math.max(noise, tone);
  };
  H.spectrumTrace(ctx, sc, spec, { minDb: -140, maxDb: -20, color: B, lw: 2.2, glow: 10, gridY: 0 });
  // ortalama taban çizgisi
  const py = sc.y + sc.h - ((floor - -140) / 120) * sc.h;
  line(ctx, sc.x + 4, py, sc.x + sc.w - 4, py, { color: withAlpha(A, 0.6), lw: 1.4, dash: [6, 5] });
  text(ctx, `DANL = ${H.dbm(floor, 1)}`, sc.x + 10, py - 8, { size: 10.5, family: 'mono', weight: 700, color: A });
  // ton
  const tx = sc.x + sc.w * 0.62;
  glowDot(ctx, tx, sc.y + sc.h - 24, 4, G, 12, 0.9);
  text(ctx, 'M1  −30 dBm sinyal', tx + 10, sc.y + sc.h - 34, { size: 9.6, family: 'mono', weight: 600, color: G });
  text(ctx, `RBW ${H.num(rbwKHz, 1)} kHz · zayıflatma ${att} dB`, sc.x + 12, sc.y + 20, { size: 10.5, family: 'mono', weight: 600, color: B });

  // Sağ: formül ve hesaplar
  panel(ctx, 970, 222, 540, 256, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'DANL = −174 + NF + 10·log₁₀(RBW)', 994, 262, { size: 17, family: 'mono', weight: 700, color: '#f4f8fd' });
  text(ctx, 'NF 10 dB · 290 K termal taban −174 dBm/Hz', 994, 292, { size: 11, family: 'body', color: 'rgba(220,234,248,0.7)' });
  H.readout(ctx, 994, 312, 240, 92, 'RBW 10 kHz', '−124 dBm', { color: A, sub: '−174 + 10 + 40', size: 22 });
  H.readout(ctx, 1242, 312, 244, 92, 'RBW 1 kHz', '−134 dBm', { color: G, sub: '−174 + 10 + 30', size: 22 });
  // yatay ölçek: RBW 1..100 kHz
  const bx = 994, bw = 492, by = 452;
  line(ctx, bx, by, bx + bw, by, { color: 'rgba(255,255,255,0.22)', lw: 1.4 });
  [1, 10, 100].forEach((f, i) => { const x = bx + (i / 2) * bw; line(ctx, x, by - 5, x, by + 5, { color: 'rgba(255,255,255,0.3)', lw: 1 }); text(ctx, `${f} kHz`, x, by + 20, { size: 9.2, family: 'mono', color: 'rgba(206,226,246,0.55)', align: 'center' }); });
  const rbx = bx + cyc * bw;
  glowDot(ctx, rbx, by, 4.5, A, 12, 1);

  // Alt kartlar
  const cards = [
    { l: 'ZAYIFLATMA ↑ 10 dB', v: 'Taban ↑ 10 dB', s: 'giriş zayıflatması görüntülenen gürültüyü yükseltir', c: R },
    { l: 'RBW ↓ 10×', v: 'Taban ↓ 10 dB', s: 'süre 100× uzar (bir önceki sahne)', c: G },
    { l: 'ÖN YÜKSELTEÇ', v: 'NF’yi düşürür', s: 'küçük sinyali ortaya çıkarır; büyük sinyalde bozulma', c: B },
    { l: 'DİNAMİK ARALIK', v: 'Taşıyıcı − taban', s: 'ön yükselteç + zayıflatma dengesi', c: V },
  ];
  cards.forEach((c, i) => H.readout(ctx, 90 + i * 358, 588, 340, 98, c.l, c.v, { color: c.c, sub: c.s, size: i === 0 || i === 1 ? 19 : 18 }));
}

function scene4(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Ortalama ve Gürültüyü Evcilleştirmek', 'İz ortalaması gürültünün dalgalanmasını √N kadar azaltır: 100 tarama 10 kat daha pürüzsüz iz verir. Ancak ortalamanın kendisi (taban seviyesi) değişmez.');

  // Sol: tek tarama vs ortalamalı
  const sc = H.screen(ctx, 90, 222, 850, 340, { label: 'İZ ORTALAMASI · CANLI', sub: 'gürültü std ∝ 1/√N', color: B, cols: 10, rows: 8 });
  const cyc = 0.5 + 0.5 * Math.sin(t * 0.32);
  const N = Math.max(1, Math.round(10 ** (cyc * 2))); // 1 .. 100
  const floor = -110;
  const baseNoise = (u) => 3.2 * Math.sin(u * 77 + t * 5.1) + 2.4 * Math.sin(u * 149 - t * 7.3) + 1.5 * Math.sin(u * 31 + t * 2.9);
  const single = (u) => floor + baseNoise(u) + 92 * Math.max(0, 1 - Math.abs(u - 0.35) * 10);
  const avgd = (u) => floor + baseNoise(u) / Math.sqrt(N) + 92 * Math.max(0, 1 - Math.abs(u - 0.35) * 10);
  H.spectrumTrace(ctx, sc, single, { minDb: -125, maxDb: 0, color: withAlpha(B, 0.32), lw: 1.5, glow: 0, fill: false, alpha: N < 15 ? 0.9 : 0.45 });
  H.spectrumTrace(ctx, sc, avgd, { minDb: -125, maxDb: 0, color: A, lw: 2.6, glow: 12, gridY: 0 });
  text(ctx, `N = ${N} tarama · ortalamalı iz`, sc.x + 12, sc.y + 20, { size: 10.5, family: 'mono', weight: 600, color: A });
  text(ctx, 'açık mavi: tek tarama', sc.x + 12, sc.y + 38, { size: 9.6, family: 'mono', color: withAlpha(B, 0.75) });
  // ortalama seviye çizgisi (değişmez)
  const py = sc.y + sc.h - ((floor - -125) / 125) * sc.h;
  line(ctx, sc.x + 4, py, sc.x + sc.w - 4, py, { color: withAlpha(G, 0.65), lw: 1.4, dash: [6, 5] });
  text(ctx, 'ortalama taban −110 dBm (değişmez)', sc.x + 12, py - 8, { size: 9.6, family: 'mono', weight: 600, color: G });

  // Sağ üst: azalma göstergesi
  panel(ctx, 970, 222, 540, 210, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'DALGALANMA AZALMASI', 994, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  text(ctx, '√N', 994, 300, { size: 30, family: 'mono', weight: 700, color: '#f4f8fd' });
  text(ctx, `N = ${N} → std ${H.num(1 / Math.sqrt(N), 2)}×`, 1080, 298, { size: 16, family: 'mono', weight: 600, color: B });
  // bar
  roundRect(ctx, 994, 322, 492, 14, 7); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
  roundRect(ctx, 994, 322, Math.max(6, (1 / Math.sqrt(N)) * 492), 14, 7); ctx.fillStyle = withAlpha(A, 0.85); ctx.fill();
  text(ctx, '100 tarama → std 10× küçülür (−20 dB dalgalanma)', 994, 366, { size: 11.5, family: 'body', weight: 500, color: 'rgba(220,234,248,0.72)' });
  H.readout(ctx, 994, 380, 240, 40, 'ORTALAMA SEVİYE', 'değişmez', { color: G, size: 15 });
  H.readout(ctx, 1244, 380, 242, 40, 'DALGALANMA', `${H.num(1 / Math.sqrt(N), 2)}×`, { color: A, size: 15 });

  // Alt: dedektör türleri
  const dets = [
    { t: 'SAMPLE', d: 'anlık örnek', c: B, v: 'hızlı · gürültüde tırtıklı' },
    { t: 'PEAK', d: 'en büyük tepe', c: A, v: 'kısa sıçramayı yakalar' },
    { t: 'RMS', d: 'güç karekök ortalama', c: G, v: 'gürültü gücü için doğru' },
  ];
  dets.forEach((d, i) => {
    const x = 90 + i * 368, y = 584;
    panel(ctx, x, y, 350, 96, { r: 14, fill: 'rgba(9,15,27,0.84)', stroke: withAlpha(d.c, 0.3), lw: 1.2 });
    text(ctx, d.t, x + 16, y + 28, { size: 12.5, family: 'mono', weight: 700, color: d.c, ls: 0.8 });
    text(ctx, d.d, x + 16, y + 50, { size: 12, family: 'display', weight: 600, color: '#f4f8fd' });
    text(ctx, d.v, x + 16, y + 72, { size: 10.2, family: 'body', color: 'rgba(214,230,248,0.62)' });
  });
  panel(ctx, 1194, 584, 316, 96, { r: 14, fill: 'rgba(9,15,27,0.84)', stroke: withAlpha(V, 0.3), lw: 1.2 });
  text(ctx, 'ORTALAMA SÜRESİ', 1210, 612, { size: 12.5, family: 'mono', weight: 700, color: V, ls: 0.8 });
  text(ctx, 'Hızlı değişen sinyalde kısa tut', 1210, 638, { size: 12, family: 'display', weight: 600, color: '#f4f8fd' });
  text(ctx, 'yavaş süpürmede uzun ortalama', 1210, 660, { size: 10.2, family: 'body', color: 'rgba(214,230,248,0.62)' });
  // canlı ortalama sayacı
  for (let i = 0; i < 6; i++) {
    const s = mod(t * 0.4 + i / 6, 1);
    glowDot(ctx, 100 + s * 780, 678, 2.4, withAlpha(B, 0.7), 8, Math.sin(s * Math.PI) * 0.65);
  }
}

function scene5(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Harmonikler ve Faz Gürültüsü', '1 GHz taşıyıcının 2. harmoniği −40 dBc, 3. harmoniği −50 dBc ise THD ≈ %1,05 ve SFDR 40 dB olur. 10 kHz ofsette −100 dBc/Hz faz gürültüsü osilatörün eteğidir.');

  // Sol: geniş bant harmonik spektrumu
  const sc = H.screen(ctx, 90, 222, 860, 340, { label: 'HARMONİKLER · 0–3,2 GHz', sub: 'taşıyıcı 1,000 GHz · 0 dBm', color: B, cols: 10, rows: 8 });
  const spec = (u) => {
    const f = u * 3.2;
    const peak = (c, h, w) => h - Math.max(0, (f - c) ** 2) / (w * w);
    const noise = -112 + 2.2 * Math.sin(u * 90 + t * 4.4) + 1.6 * Math.sin(u * 170 - t * 6.1);
    return Math.max(noise, peak(1.0, 0, 0.014), peak(2.0, -40, 0.015), peak(3.0, -50, 0.016));
  };
  H.spectrumTrace(ctx, sc, spec, { minDb: -130, maxDb: 10, color: A, lw: 2.2, glow: 12, gridY: 0 });
  [1, 2, 3].forEach((f) => {
    const px = sc.x + (f / 3.2) * sc.w;
    line(ctx, px, sc.y + 18, px, sc.y + sc.h - 24, { color: 'rgba(255,255,255,0.09)', lw: 1 });
    text(ctx, `${f} GHz`, px, sc.y + sc.h - 10, { size: 8.8, family: 'mono', color: 'rgba(206,226,246,0.55)', align: 'center' });
  });
  // marker etiketleri
  const mark = (f, db, label, col) => {
    const px = sc.x + (f / 3.2) * sc.w, py = sc.y + sc.h - ((db + 130) / 140) * sc.h;
    glowDot(ctx, px, py, 4.2, col, 12, 1);
    text(ctx, label, px + 8, py - 8, { size: 9.6, family: 'mono', weight: 700, color: col });
  };
  mark(1.0, 0, 'taşıyıcı 0 dBm', G);
  mark(2.0, -40, '2f −40 dBc', B);
  mark(3.0, -50, '3f −50 dBc', V);

  // Sağ üst: faz gürültüsü eteği (küçük spektrum)
  const ph = H.screen(ctx, 980, 222, 530, 200, { label: 'FAZ GÜRÜLTÜSÜ · TAŞIYICI ETEĞİ', sub: '10 kHz ofset · −100 dBc/Hz', color: V, cols: 6, rows: 6 });
  const pn = (u) => {
    const off = 10 ** (-1 + u * 4); // kHz: 0.1 .. 1000
    const dbc = Math.max(-132, -60 - 20 * Math.log10(Math.max(0.1, off) / 0.1));
    return Math.max(-132, dbc + 1.4 * Math.sin(u * 23 + t * 2.2) + 0.8 * Math.sin(u * 51 - t * 3.1));
  };
  H.spectrumTrace(ctx, ph, (u) => pn(u), { minDb: -135, maxDb: -45, color: V, lw: 2.2, glow: 10, fill: true, gridY: 0, gridLabels: false });
  // canlı ofset işaretçisi
  const offU = 0.5 + 0.25 * Math.sin(t * 0.4);
  const offF = 10 ** (-1 + offU * 4);
  const mx = ph.x + offU * ph.w;
  line(ctx, mx, ph.y + 6, mx, ph.y + ph.h - 6, { color: withAlpha(A, 0.6), lw: 1.3, dash: [4, 4] });
  text(ctx, `${H.num(offF, offF < 10 ? 1 : 0)} kHz`, mx + 6, ph.y + 20, { size: 9, family: 'mono', weight: 600, color: A });

  // Sağ alt: sonuçlar
  H.readout(ctx, 980, 436, 256, 72, 'THD (2f + 3f)', '%1,05', { color: A, sub: '√(0,01² + 0,00316²) ≈ 0,0105', size: 20 });
  H.readout(ctx, 1248, 436, 262, 72, 'SFDR', '40 dB', { color: G, sub: 'en büyük spur −40 dBc', size: 20 });
  H.readout(ctx, 980, 518, 256, 72, 'FAZ GÜRÜLTÜSÜ', '−100 dBc/Hz', { color: V, sub: '@ 10 kHz ofset', size: 19 });
  H.readout(ctx, 1248, 518, 262, 72, 'KALİTE', 'temiz osilatör', { color: B, sub: 'komşu kanal sızması ↓', size: 18 });

  // Alt: harmonik katkıları çubukları (canlı)
  const bars = [
    { l: 'Taşıyıcı', db: 0, c: G },
    { l: '2. harmonik', db: -40, c: B },
    { l: '3. harmonik', db: -50, c: V },
    { l: 'Gürültü tabanı', db: -112, c: A },
  ];
  bars.forEach((b, i) => {
    const x = 90 + i * 358, y = 580;
    panel(ctx, x, y, 340, 72, { r: 12, fill: 'rgba(9,15,27,0.82)', stroke: withAlpha(b.c, 0.25), lw: 1 });
    text(ctx, b.l, x + 14, y + 24, { size: 10.2, family: 'mono', weight: 600, color: 'rgba(220,234,248,0.7)' });
    text(ctx, `${b.db === 0 ? '0' : '−' + Math.abs(b.db)} dBc`, x + 14, y + 52, { size: 19, family: 'mono', weight: 700, color: b.c });
    const w = ((b.db + 120) / 120) * 140;
    roundRect(ctx, x + 170, y + 34, 150, 10, 5); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    roundRect(ctx, x + 170, y + 34, Math.max(4, w * (0.94 + 0.06 * Math.sin(t * 1.7 + i))), 10, 5); ctx.fillStyle = withAlpha(b.c, 0.85); ctx.fill();
  });
  // akan tarayıcı
  for (let i = 0; i < 4; i++) {
    const s = mod(t * 0.16 + i / 4, 1);
    glowDot(ctx, 110 + s * 1400, 676, 2.4, withAlpha(A, 0.6), 8, Math.sin(s * Math.PI) * 0.6);
  }
}

export function renderCh04(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
