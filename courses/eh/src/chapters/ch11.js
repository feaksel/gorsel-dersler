// Bölüm 11 — Platformlar ve Sistemler (4 sahne)
import * as D from '../engine/draw.js';
import { PAL, drawPpi, drawWave, drawAircraft, drawShip, drawSatellite, drawTruck, drawBlock, pulseAlong, statCard, eqCard, panelTitle, photo } from './eh-helpers.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand } = D;

function scene1(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Havadan EH: Savaş Uçakları ve Destek Uçakları', 'Kendini koruyan savaş uçakları, paketi koruyan taarruz uçakları ve geniş alanı gören AEW&C uçakları.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  photo(ctx, 'img/history/e3-sentry.webp', 70, 184, 440, 240, { t, accent: cyan, badge: 'E-3 SENTRY · AEW&C ÖRNEĞİ', credit: 'Wikimedia Commons · Public Domain', alpha: al });
  photo(ctx, 'img/history/ea18g-sunrise.webp', 530, 184, 350, 240, { t, accent: red, badge: 'EA-18G · TAARRUZ ÖRNEĞİ', credit: 'Wikimedia Commons · Public Domain', alpha: appear(u, 0.08, 0.1) });
  // Sağ üst: katman özeti
  D.panel(ctx, 900, 184, 630, 240, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(amber, 0.26), r: 18, alpha: al });
  D.text(ctx, 'HAVA KATMANLARI · GÖREV MİMARİSİ', 920, 212, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 0.9 });
  const layers = [
    ['KENDİNİ KORUMA', 'Savaş uçağı: RWR + karıştırıcı + chaff/flare', red],
    ['ELEKTRONİK TAARRUZ', 'Destek uçağı: geniş bant alıcı + güçlü karıştırıcı', amber],
    ['AEW&C', 'Erken uyarı radarı + veri bağı + komuta kontrol', cyan],
  ];
  layers.forEach(([k, v, c], i) => {
    const yy = 250 + i * 52;
    D.roundRect(ctx, 916, yy - 18, 596, 42, 10); ctx.fillStyle = withAlpha(c, 0.07); ctx.fill();
    D.text(ctx, k, 930, yy + 2, { size: 9.8, family: 'mono', weight: 600, color: c });
    D.text(ctx, v, 1108, yy + 2, { size: 9.4, family: 'mono', color: 'rgba(214,228,247,0.68)', maxWidth: 392 });
  });

  // Alt: görev sahnesi (hava resmi)
  const Sx = 70, Sy = 448, Sw = 1460, Sh = 302;
  D.panel(ctx, Sx, Sy, Sw, Sh, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(cyan, 0.24), r: 18, alpha: appear(u, 0.15, 0.1) });
  D.text(ctx, 'GÖREV SAHNESİ · VERİ BAĞI VE KAPSAMA (ŞEMATİK)', Sx + 22, Sy + 27, { size: 10.2, family: 'mono', weight: 600, color: cyan, ls: 0.85 });
  // AEW&C üst orta
  const aewX = Sx + 720, aewY = Sy + 88;
  drawAircraft(ctx, aewX, aewY, 0.9, cyan, { alpha: 0.92, rot: 0, twin: true });
  for (let k = 0; k < 3; k++) { const ph = mod(t * 0.35 + k / 3, 1); D.circle(ctx, aewX, aewY, 26 + ph * 240, { stroke: withAlpha(cyan, (1 - ph) * 0.3), lw: 1.5 }); }
  D.text(ctx, 'AEW&C · hava resmi', aewX, aewY - 42, { size: 9.6, family: 'mono', weight: 600, color: cyan, align: 'center' });
  // paket uçaklar (sol alt)
  const pkgX = Sx + 330, pkgY = Sy + 204;
  drawAircraft(ctx, pkgX, pkgY, 0.72, '#eaf3ff', { alpha: 0.9, rot: 0 });
  drawAircraft(ctx, pkgX - 94, pkgY + 26, 0.56, '#eaf3ff', { alpha: 0.7, rot: 0 });
  D.text(ctx, 'PAKET', pkgX - 20, pkgY + 52, { size: 9.4, family: 'mono', weight: 600, color: '#eaf3ff', align: 'center' });
  // taarruz uçağı (paket üstünde)
  const eaX = Sx + 548, eaY = Sy + 154;
  drawAircraft(ctx, eaX, eaY, 0.72, amber, { alpha: 0.92, rot: 0 });
  D.circle(ctx, eaX, eaY + 22, 3.4, { fill: amber });
  for (let k = 0; k < 3; k++) { const ph = mod(t * 0.6 + k / 3, 1); D.circle(ctx, eaX, eaY + 22, 12 + ph * 80, { stroke: withAlpha(amber, (1 - ph) * 0.4), lw: 1.4 }); }
  D.text(ctx, 'TAARRUZ DESTEĞİ', eaX, eaY - 24, { size: 9.4, family: 'mono', weight: 600, color: amber, align: 'center' });
  // tehdit radarı (sağ alt)
  const thX = Sx + 1230, thY = Sy + 204;
  D.circle(ctx, thX, thY, 22, { fill: 'rgba(8,14,26,0.94)', stroke: red, lw: 2 });
  D.line(ctx, thX, thY, thX + Math.cos(t * 1.2) * 34, thY + Math.sin(t * 1.2) * 34, { color: withAlpha(red, 0.8), lw: 2 });
  D.text(ctx, 'TEHDİT RADARI', thX, thY + 42, { size: 9.4, family: 'mono', weight: 600, color: red, align: 'center' });
  for (let k = 0; k < 3; k++) { const ph = mod(t * 0.5 + k / 3, 1); D.circle(ctx, thX, thY, 24 + ph * 86, { stroke: withAlpha(red, (1 - ph) * 0.3), lw: 1.4 }); }
  // veri bağlantıları
  const links = [
    { a: [aewX, aewY], b: [pkgX, pkgY], c: cyan }, { a: [aewX, aewY], b: [eaX, eaY], c: cyan }, { a: [eaX, eaY], b: [thX, thY], c: amber },
  ];
  links.forEach((lk, i) => {
    D.line(ctx, lk.a[0], lk.a[1], lk.b[0], lk.b[1], { color: withAlpha(lk.c, 0.18), lw: 1.4, dash: [5, 6] });
    for (let k = 0; k < 3; k++) {
      const ph = mod(t * 0.35 + k / 3 + i * 0.15, 1);
      D.glowDot(ctx, lerp(lk.a[0], lk.b[0], ph), lerp(lk.a[1], lk.b[1], ph), 2.4, lk.c, 8, 0.75 * Math.min(1, ph * 8, (1 - ph) * 6));
    }
  });
  D.text(ctx, 'Hiçbir platform tek başına çalışmaz: veri bağlantıları ve ortak spektrum yönetimi görev mimarisini bağlar.', Sx + 22, Sy + Sh - 16, { size: 10.2, family: 'mono', color: 'rgba(214,228,247,0.68)' });
  void green; void violet;
}

function scene2(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Denizde EH: Gemiler ve Kıyı', 'Yüzen sensör düğümü: direkte ESM, faz dizili radar, chaff/decoy lançerleri ve yayın yönetimi.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  photo(ctx, 'img/history/arleigh-burke.webp', 70, 184, 520, 286, { t, accent: cyan, badge: 'USS ARLEIGH BURKE (DDG 51)', credit: 'Wikimedia Commons · Public Domain', alpha: al });
  D.panel(ctx, 70, 486, 520, 264, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(cyan, 0.26), r: 16, alpha: appear(u, 0.12, 0.1) });
  D.text(ctx, 'GEMİDE ELEKTRONİK HARP DÜĞÜMLERİ', 92, 516, { size: 10.2, family: 'mono', weight: 600, color: cyan, ls: 0.85 });
  const roles = [
    ['ESM antenleri', 'Direklerde pasif dinleme; yayın haritası ve yön bulma', cyan],
    ['Faz dizili radar', 'Hava ve yüzey taraması; birden çok hüzme', amber],
    ['Chaff / decoy lançeri', 'Gelen füzeye karşı pasif yem ve sahte hedef', red],
    ['Yayın yönetimi', 'Gereksiz yayını kıs, spektrumu paylaş', green],
  ];
  roles.forEach(([k, v, c], i) => {
    const yy = 552 + i * 47;
    D.circle(ctx, 104, yy - 3, 4.5, { fill: withAlpha(c, 0.3), stroke: c, lw: 1.5 });
    D.text(ctx, k, 118, yy, { size: 10.2, family: 'mono', weight: 600, color: c });
    D.text(ctx, v, 118, yy + 16, { size: 9.4, family: 'mono', color: 'rgba(214,228,247,0.66)', maxWidth: 446 });
  });

  // Sağ: gemi şeması
  const Sx = 620, Sy = 184, Sw = 910, Sh = 392;
  D.panel(ctx, Sx, Sy, Sw, Sh, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'GEMİ ŞEMASI · SENSÖR, YAYIN VE KARŞI TEDBİR', Sx + 22, Sy + 27, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 0.9 });
  // deniz yüzeyi
  const seaY = Sy + 274;
  for (let k = 0; k < 5; k++) {
    ctx.beginPath();
    for (let x = Sx + 30; x <= Sx + Sw - 30; x += 18) {
      const yy = seaY + 26 + k * 14 + Math.sin(x * 0.03 + t * 1.4 + k) * 3;
      if (x === Sx + 30) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.strokeStyle = withAlpha(cyan, 0.12 + k * 0.03); ctx.lineWidth = 1.3; ctx.stroke();
  }
  const shipX = Sx + 450, shipY = seaY;
  drawShip(ctx, shipX, shipY, 2.25, '#dfeaff', { alpha: 0.92 });
  // kapsama halkaları
  for (let k = 0; k < 3; k++) { const ph = mod(t * 0.3 + k / 3, 1); D.circle(ctx, shipX - 20, shipY - 118, 40 + ph * 240, { stroke: withAlpha(cyan, (1 - ph) * 0.28), lw: 1.5 }); }
  // etiketler
  const labels = [
    { l: 'Faz dizili radar', x: shipX - 48, y: shipY - 118, c: amber },
    { l: 'ESM direği', x: shipX - 14, y: shipY - 140, c: cyan },
    { l: 'Chaff / decoy', x: shipX + 80, y: shipY - 18, c: red },
  ];
  labels.forEach((lb, i) => {
    D.line(ctx, lb.x, lb.y, lb.x + (i === 2 ? 54 : -26), lb.y - 38, { color: withAlpha(lb.c, 0.55), lw: 1.3 });
    D.tag(ctx, lb.x + (i === 2 ? 48 : -28), lb.y - 44, lb.l, { color: lb.c, bg: 'rgba(8,14,26,0.88)', border: withAlpha(lb.c, 0.3), size: 8.6, align: 'center' });
  });
  // deniz karıştırma / yüzey yankısı
  for (let k = 0; k < 5; k++) {
    const ph = mod(t * 0.4 + k / 5, 1);
    D.circle(ctx, shipX + 50, seaY + 12, 16 + ph * 96, { stroke: withAlpha(amber, (1 - ph) * 0.2), lw: 1.3 });
  }
  D.text(ctx, 'Denizde çok yollu yansıma ve yüzey yankıları, karadan daha karmaşık bir elektromanyetik manzara yaratır.', Sx + 22, Sy + Sh - 16, { size: 10, family: 'mono', color: 'rgba(214,228,247,0.68)' });

  // Alt: 3 kart
  const cards = [
    { l: 'GEMİ RADARI', v: 'faz dizili · çok hüzme', s: 'Ufuk ve yüzey taraması birlikte', c: amber },
    { l: 'PASİF SAVUNMA', v: 'chaff + decoy', s: 'Gelen füzelere karşı çok katmanlı', c: red },
    { l: 'KARMAŞIK ORTAM', v: 'çok yollu + yankı', s: 'Yanlış alarm ve iz kopması riski', c: violet },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.24 + i * 0.09, 0.1);
    statCard(ctx, 620 + i * 304, 600, 286, 150, { label: cd.l, value: cd.v, sub: cd.s, color: cd.c, alpha: a2, valueSize: 19 });
  });
  void green; void drawPpi; void drawWave;
}

function scene3(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Karada EH: Seyyar ve Sabit Sistemler', 'Tepedeki radar, seyyar ESM aracı ve ağ bağlantılı düğümler: dağıtık dayanıklılık ve zaman senkronizasyonu.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  // Harita paneli
  const Mx = 70, My = 184, Mw = 1460, Mh = 330;
  D.panel(ctx, Mx, My, Mw, Mh, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'KARA AĞI · SABİT RADAR, SEYYAR ESM VE KARŞI ÖNLEM DÜĞÜMLERİ (ŞEMATİK)', Mx + 22, My + 27, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 0.88 });
  // tepeler
  ctx.save(); ctx.beginPath(); ctx.moveTo(Mx + 20, My + Mh - 34);
  for (let i = 0; i <= 100; i++) {
    const uu = i / 100;
    const base = My + Mh - 56 - 38 * Math.sin(uu * Math.PI);
    const ridge = 26 * Math.sin(uu * 13 + 0.5) + 14 * Math.sin(uu * 31 + 1.2);
    ctx.lineTo(Mx + 20 + uu * (Mw - 40), base - Math.max(0, ridge));
  }
  ctx.lineTo(Mx + Mw - 20, My + Mh - 34); ctx.closePath();
  ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore();
  // düğümler
  const nodes = [
    { x: Mx + 250, y: My + 156, l: 'TEPE RADARI (SABİT)', c: cyan, k: 'radar' },
    { x: Mx + 610, y: My + 210, l: 'SEYYAR ESM ARACI', c: green, k: 'esm' },
    { x: Mx + 980, y: My + 180, l: 'KARŞI ÖNLEM ARACI', c: amber, k: 'jam' },
    { x: Mx + 1270, y: My + 138, l: 'KOMUTA DÜĞÜMÜ', c: violet, k: 'cmd' },
  ];
  nodes.forEach((n, i) => {
    D.circle(ctx, n.x, n.y - 30, 58 + 10 * Math.sin(t * 1.2 + i), { stroke: withAlpha(n.c, 0.12), lw: 1.4 });
    if (n.k === 'radar') {
      D.circle(ctx, n.x, n.y - 34, 20, { fill: 'rgba(8,14,26,0.94)', stroke: n.c, lw: 2 });
      D.line(ctx, n.x, n.y - 34, n.x + Math.cos(t * 1.1 + i) * 58, n.y - 34 + Math.sin(t * 1.1 + i) * 58, { color: withAlpha(n.c, 0.7), lw: 2 });
      for (let k = 0; k < 2; k++) { const ph = mod(t * 0.5 + k / 2, 1); D.circle(ctx, n.x, n.y - 34, 24 + ph * 100, { stroke: withAlpha(n.c, (1 - ph) * 0.28), lw: 1.4 }); }
    } else if (n.k === 'esm' || n.k === 'jam') {
      drawTruck(ctx, n.x, n.y, 1.0, n.c, { alpha: 0.92 });
    } else {
      D.roundRect(ctx, n.x - 30, n.y - 58, 60, 42, 8); ctx.fillStyle = withAlpha(n.c, 0.14); ctx.fill(); ctx.strokeStyle = n.c; ctx.lineWidth = 2; ctx.stroke();
      D.line(ctx, n.x, n.y - 58, n.x, n.y - 78, { color: n.c, lw: 2 }); D.circle(ctx, n.x, n.y - 80, 3.4, { fill: n.c });
    }
    D.text(ctx, n.l, n.x, n.y + 26, { size: 9.4, family: 'mono', weight: 600, color: n.c, align: 'center' });
  });
  // ağ bağlantıları
  for (let i = 0; i < nodes.length - 1; i++) {
    const a = nodes[i], b = nodes[i + 1];
    D.line(ctx, a.x, a.y - 34, b.x, b.y - 34, { color: withAlpha(violet, 0.2), lw: 1.4, dash: [5, 5] });
    for (let k = 0; k < 2; k++) { const ph = mod(t * 0.42 + i * 0.2 + k / 2, 1); D.glowDot(ctx, lerp(a.x, b.x, ph), lerp(a.y - 34, b.y - 34, ph), 2.4, violet, 8, 0.75 * Math.min(1, ph * 7, (1 - ph) * 6)); }
  }
  D.text(ctx, 'Seyyar düğümler hızla konuşlanır; ağ bağlantısı ve zaman senkronizasyonu ortak resmi ayakta tutar.', Mx + 22, My + Mh - 14, { size: 10, family: 'mono', color: 'rgba(214,228,247,0.68)' });

  // Alt: 4 kart
  const cards = [
    { l: 'TEPE RADARI', v: 'ufuk çizgisini genişletir', s: 'Yükseklik menzil kapsamasını artırır', c: cyan },
    { l: 'SEYYAR ESM', v: 'sessiz dinleme', s: 'Yayın haritası ve yön bulma', c: green },
    { l: 'KARŞI ÖNLEM', v: 'güç + ısı sınırı', s: 'Büyük anten ve soğutma aracı sınırlar', c: amber },
    { l: 'AĞ DAYANIKLILIĞI', v: 'dağıtık düğümler', s: 'Bir düğüm düşse de resim ayakta kalır', c: violet },
  ];
  cards.forEach((cd, i) => {
    const a2 = appear(u, 0.22 + i * 0.08, 0.1);
    statCard(ctx, 70 + i * 370, 544, 350, 168, { label: cd.l, value: cd.v, sub: cd.s, color: cd.c, alpha: a2, valueSize: 19 });
  });
  // alt not
  D.panel(ctx, 70, 726, 1460, 48, { fill: 'rgba(8,14,26,0.74)', stroke: withAlpha(amber, 0.24), r: 12, alpha: appear(u, 0.45, 0.1) });
  D.text(ctx, 'Açık kaynaklı örnekler yalnızca genel sistem kategorilerini anlatır; gerçek konum, frekans ve parametre tarifi içermez.', 800, 755, { size: 10.2, family: 'mono', color: 'rgba(232,241,253,0.78)', align: 'center', alpha: appear(u, 0.45, 0.1) });
  void red; void drawPpi; void drawBlock;
}

function scene4(E) {
  const { ctx, t, u } = E;
  E.backdrop();
  E.header('Uzaydan EH: Uydular ve GNSS', 'Geniş görüş alanı ve zayıf sinyal: uydu istihbaratı, seyrüsefer bütünlüğü ve sivil dayanıklılık.');
  const red = '#ff5d73', amber = '#ffb347', cyan = '#7ee0ff', green = '#6ee7a8', violet = '#c4a1ff';
  const al = appear(u, 0, 0.08);
  photo(ctx, 'img/history/dmsp-satellite.webp', 70, 184, 480, 260, { t, accent: cyan, badge: 'DMSP UYDUSU · ARŞİV', credit: 'Wikimedia Commons · Public Domain', alpha: al });
  D.panel(ctx, 70, 460, 480, 290, { fill: 'rgba(8,14,26,0.78)', stroke: withAlpha(amber, 0.26), r: 16, alpha: appear(u, 0.12, 0.1) });
  D.text(ctx, 'NEDEN ZAYIF VE HASSAS?', 92, 490, { size: 10.2, family: 'mono', weight: 600, color: amber, ls: 0.85 });
  D.paragraph(ctx, 'GNSS uyduları uzak yörüngeden sınırlı güçle yayın yapar; sinyal yeryüzüne çok zayıf ulaşır. Bu yüzden görece düşük güçlü yerel girişim bile alıcıyı kilitleyebilir. Havacılık, denizcilik, elektrik şebekeleri ve finans zaman damgaları bu sinyale güvenir; yedek konumlandırma ve bütünlük denetimi bu yüzden kritiktir.', 92, 516, 436, { size: 11.4, weight: 500, color: 'rgba(228,238,251,0.82)', lh: 1.5, maxLines: 7 });
  D.text(ctx, 'Sivil dayanıklılık = çoklu kaynak + denetim + yedek PNT', 92, 724, { size: 10, family: 'mono', weight: 600, color: green });

  // Sağ: yörünge & GNSS sinyalleri
  const Rx = 584, Ry = 184, Rw = 946, Rh = 566;
  D.panel(ctx, Rx, Ry, Rw, Rh, { fill: 'rgba(8,14,26,0.78)', stroke: 'rgba(255,255,255,0.1)', r: 18, alpha: al });
  D.text(ctx, 'YÖRÜNGE · UYDU GÖRÜŞ ALANI VE GİRİŞİM (ŞEMATİK)', Rx + 22, Ry + 27, { size: 10.4, family: 'mono', weight: 600, color: amber, ls: 0.9 });
  // Dünya
  const ex = Rx + 460, ey = Ry + 442, er = 132;
  const glow = ctx.createRadialGradient(ex, ey - 40, er * 0.2, ex, ey, er);
  glow.addColorStop(0, withAlpha(cyan, 0.16)); glow.addColorStop(1, 'rgba(5,9,17,0.9)');
  D.circle(ctx, ex, ey, er, { fill: 'rgba(7,13,24,0.9)', stroke: withAlpha(cyan, 0.55), lw: 2 });
  ctx.save(); ctx.beginPath(); ctx.arc(ex, ey, er, 0, TAU); ctx.clip();
  ctx.fillStyle = withAlpha(cyan, 0.05);
  ctx.beginPath(); ctx.ellipse(ex - 30, ey - 42, 70, 34, -0.4, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(ex + 52, ey - 8, 46, 24, 0.3, 0, TAU); ctx.fill();
  ctx.restore();
  D.text(ctx, 'DÜNYA', ex, ey + 28, { size: 9.2, family: 'mono', weight: 600, color: withAlpha(cyan, 0.7), align: 'center' });
  // yörünge
  ctx.save(); ctx.beginPath(); ctx.ellipse(ex, ey, 370, 190, -0.32, Math.PI * 1.02, Math.PI * 1.96); ctx.strokeStyle = withAlpha(violet, 0.28); ctx.lineWidth = 1.6; ctx.setLineDash([6, 6]); ctx.stroke(); ctx.restore();
  // uydu hareketi
  const ang = mod(t * 0.13, 1) * Math.PI * 0.94 + Math.PI * 1.02;
  const rot = -0.32;
  const ex0 = 370 * Math.cos(ang), ey0 = 190 * Math.sin(ang);
  const sx = ex + ex0 * Math.cos(rot) - ey0 * Math.sin(rot);
  const sy = ey + ex0 * Math.sin(rot) + ey0 * Math.cos(rot);
  drawSatellite(ctx, sx, sy, 0.9, violet, { alpha: 0.95, rot: 0.2 });
  D.text(ctx, 'GNSS / ELINT uydusu', sx, sy - 30, { size: 9.2, family: 'mono', weight: 600, color: violet, align: 'center' });
  // sinyal demeti dünyaya
  for (let k = 0; k < 5; k++) {
    const ph = mod(t * 0.4 + k / 5, 1);
    D.glowDot(ctx, lerp(sx, ex + 24, ph), lerp(sy, ey - 84, ph), 2.5, cyan, 9, 0.7 * Math.min(1, ph * 8, (1 - ph) * 5));
  }
  D.line(ctx, sx, sy, ex + 24, ey - 84, { color: withAlpha(cyan, 0.16), lw: 1.4, dash: [4, 6] });
  // yer girişim kaynağı
  const jx = ex - 190, jy = ey - 32;
  D.circle(ctx, jx, jy, 12, { fill: withAlpha(red, 0.22), stroke: red, lw: 2 });
  D.text(ctx, 'yerel girişim', jx, jy + 28, { size: 9, family: 'mono', weight: 600, color: red, align: 'center' });
  for (let k = 0; k < 3; k++) { const ph = mod(t * 0.6 + k / 3, 1); D.circle(ctx, jx, jy, 14 + ph * 86, { stroke: withAlpha(red, (1 - ph) * 0.34), lw: 1.5 }); }
  // uydu türleri kartları (iç sağ)
  const types = [
    ['HABERLEŞME RÖLESİ', 'geniş kapsama, uzak bağlantı', cyan],
    ['SEYRÜSEFER (GNSS)', 'zayıf sinyal, zaman + konum', green],
    ['PASİF DİNLEME (ELINT)', 'geniş görüş alanı, yörünge geometrisi', violet],
  ];
  types.forEach(([k, v, c], i) => {
    const yy = Ry + 66 + i * 64;
    D.roundRect(ctx, Rx + 20, yy - 20, 300, 48, 10); ctx.fillStyle = withAlpha(c, 0.07); ctx.fill();
    D.text(ctx, k, Rx + 34, yy, { size: 9.2, family: 'mono', weight: 600, color: c });
    D.text(ctx, v, Rx + 34, yy + 16, { size: 8.6, family: 'mono', color: 'rgba(214,228,247,0.64)', maxWidth: 272 });
  });
  D.text(ctx, 'Uzay da uluslararası koordinasyon ve spektrum paylaşımı gerektirir.', Rx + 22, Ry + Rh - 16, { size: 10, family: 'mono', color: 'rgba(214,228,247,0.68)' });
  void amber;
}

export function renderCh11(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
