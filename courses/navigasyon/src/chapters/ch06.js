// Bölüm 06 — GNSS Temelleri (5 sahne)
import * as D from '../engine/draw.js';
import { C, TAU, clamp, lerp, ep, withAlpha, mod, rand, fmt, fmtSigned, tag, panelTitle, blockArrow, readoutBox, globe, ellipsePx, satIcon } from './kit.js';
import { satPosFromAzEl, geometryMatrix, dopFromH } from '../labs/gnss-core.js';

const D2R = Math.PI / 180;

// ---------- Sahne 1: Uydu Takımyıldızları ----------
function scene1(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Uydu Takımyıldızları ve Yörüngeler', 'GPS uyduları 20 200 km yüksekte, 11 saat 58 dakikada bir tur atar. L bandında kod ve taşıyıcı yayınlayarak küresel konum ve zamanlama sağlarlar.');

  const L = { x: 44, y: 196, w: 760, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'YÖRÜNGE: 20 200 km · PERİYOT 11 sa 58 dk', a);
  const cx = L.x + 380, cy = L.y + 296;
  globe(ctx, cx, cy, 78, t, { spin: 0.25, tilt: -0.32, accent: a, accent2: b, marker: { lat: 39.9, lon: 32.9, color: '#fff', size: 3.4 } });
  // yörünge elipsi
  const orx = 300, ory = 128;
  ctx.save();
  ctx.strokeStyle = withAlpha(b, 0.35); ctx.lineWidth = 1.6; ctx.setLineDash([6, 6]);
  ctx.beginPath(); ctx.ellipse(cx, cy, orx, ory, -0.18, 0, TAU); ctx.stroke();
  ctx.strokeStyle = withAlpha(a, 0.16); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.ellipse(cx, cy, orx * 0.82, ory * 0.86, 0.5, 0, TAU); ctx.stroke();
  ctx.restore();
  // uydular
  const sats = [
    { ang: t * 0.32 + 0.2, rot: -0.18, rx: orx, ry: ory, col: C.CY, id: 'G01' },
    { ang: t * 0.32 + 2.2, rot: -0.18, rx: orx, ry: ory, col: a, id: 'G05' },
    { ang: t * 0.32 + 4.3, rot: -0.18, rx: orx, ry: ory, col: C.GR, id: 'G12' },
    { ang: t * 0.32 + 1.1, rot: 0.5, rx: orx * 0.82, ry: ory * 0.86, col: C.AM, id: 'G17' },
    { ang: t * 0.32 + 3.4, rot: 0.5, rx: orx * 0.82, ry: ory * 0.86, col: C.PK, id: 'G24' },
    { ang: t * 0.32 + 5.5, rot: 0.5, rx: orx * 0.82, ry: ory * 0.86, col: C.CY, id: 'G29' },
  ];
  sats.forEach((s, i) => {
    const ex = Math.cos(s.ang) * s.rx, ey = Math.sin(s.ang) * s.ry;
    const sx = cx + ex * Math.cos(s.rot) - ey * Math.sin(s.rot);
    const sy = cy + ex * Math.sin(s.rot) + ey * Math.cos(s.rot);
    // sinyal huzmesi (dünyaya)
    if (i < 3) {
      ctx.save(); ctx.strokeStyle = withAlpha(s.col, 0.24); ctx.lineWidth = 1.1; ctx.setLineDash([3, 6]); ctx.lineDashOffset = -t * 18;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(cx + 20 * Math.sin(i * 2), cy - 12 * Math.cos(i * 2)); ctx.stroke(); ctx.restore();
    }
    satIcon(ctx, sx, sy, 13, s.col, t + i, 1);
    D.text(ctx, s.id, sx + 16, sy - 12, { size: 8.8, family: 'mono', weight: 600, color: s.col });
  });
  // yükseklik ölçüsü
  D.line(ctx, cx - 96, cy + 96, cx - 96, cy - 70, { color: withAlpha('#dbe8ff', 0.3), lw: 1.2, dash: [4, 4] });
  D.text(ctx, 'yüzeyden ~20 200 km', cx - 150, cy - 26, { size: 9.8, family: 'mono', color: C.DIM });
  D.text(ctx, 'yalnızca 24 değil: yörünge düzlemleri 55° eğimli, 6 düzlem', L.x + 24, L.y + 468, { size: 10.4, family: 'mono', color: C.DIM });
  D.text(ctx, 'her uydu günde iki tur atar → geometri her gün aynı saatte tekrarlanır.', L.x + 24, L.y + 488, { size: 10.2, family: 'mono', color: C.FAINT });

  // Sağ panel
  const R = { x: 820, y: 196, w: 736, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'TAKIMYILDIZLARI VE L BANDI SİNYALLERİ', b);
  D.photoCard(ctx, 'img/history/navstar.webp', R.x + 24, R.y + 50, 300, 168, {
    r: 12, accent: b, stroke: withAlpha(b, 0.35), alignY: 0.45, t, kenBurns: 0.04, badge: 'GPS NAVSTAR IIF', caption: 'USAF · Public domain · Wikimedia Commons', tint: 0.1, shadow: false,
  });
  // frekans şeridi
  D.panel(ctx, R.x + 342, R.y + 50, R.w - 366, 168, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(b, 0.2), r: 13 });
  D.text(ctx, 'L BANDI TAŞIYICILARI', R.x + 358, R.y + 74, { size: 9.6, family: 'mono', weight: 600, color: b, ls: 0.6 });
  const bands = [['L1', 1575.42, C.CY, '19,03 cm'], ['L2', 1227.6, a, '24,42 cm'], ['L5', 1176.45, C.GR, '25,48 cm']];
  bands.forEach(([nm, mhz, col, lam], i) => {
    const y = R.y + 94 + i * 38;
    if (i === 1) { /* L2 eski */ }
    D.text(ctx, nm, R.x + 358, y + 16, { size: 12, family: 'mono', weight: 600, color: col });
    D.roundRect(ctx, R.x + 394, y + 3, 190, 14, 7); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
    D.roundRect(ctx, R.x + 394, y + 3, 190 * (mhz / 1650), 14, 7); ctx.fillStyle = col; ctx.fill();
    const wave = 1 - 0.4 * i;
    D.text(ctx, `${fmt(mhz, 2)} MHz`, R.x + 592, y + 15, { size: 9.8, family: 'mono', weight: 600, color: '#f4f8fd' });
    D.text(ctx, `λ = ${lam}`, R.x + 686, y + 15, { size: 9.2, family: 'mono', color: C.DIM });
  });
  // takımyıldız kartları
  const cons = [
    ['GPS', 'ABD · 31 uydu', 'L1 C/A, L2C, L5', C.CY],
    ['Galileo', 'AB · ~30 uydu', 'E1, E5a, E5b, E6', a],
    ['GLONASS', 'Rusya · ~24 uydu', 'L1/L2 FDMA+CDMA', C.AM],
    ['BeiDou', 'Çin · 45+ uydu', 'B1C, B2a, B3I', C.GR],
  ];
  cons.forEach(([nm, sub, sig, col], i) => {
    const x = R.x + 24 + (i % 2) * 350, y = R.y + 236 + Math.floor(i / 2) * 76;
    D.panel(ctx, x, y, 336, 64, { fill: withAlpha(col, 0.055), stroke: withAlpha(col, 0.24), r: 11 });
    D.circle(ctx, x + 24, y + 32, 9, { fill: withAlpha(col, 0.2), stroke: col, lw: 1.5 });
    D.text(ctx, nm, x + 44, y + 26, { size: 12.4, family: 'display', weight: 600, color: '#f4f8fd' });
    D.text(ctx, sub, x + 44, y + 44, { size: 9.6, family: 'mono', color: C.DIM });
    D.text(ctx, sig, x + 322, y + 36, { size: 9.4, family: 'mono', weight: 600, color: col, align: 'right' });
  });
  // alt bilgi
  D.panel(ctx, R.x + 24, R.y + 398, R.w - 48, 88, { fill: 'rgba(255,255,255,.025)', stroke: 'rgba(255,255,255,.07)', r: 12 });
  D.text(ctx, 'Uydu = yörünge + atom saati + sinyal', R.x + 40, R.y + 422, { size: 11.6, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'Yörünge: yerden 20 200 km, hız ~3,87 km/s, periyot 43 082 s (yarım yıldız günü).', R.x + 40, R.y + 446, { size: 10.2, family: 'mono', color: C.DIM });
  D.text(ctx, 'Sinyal: L bandı ~1,2–1,6 GHz; bina ve bulutları geçer, ama su ve yapraklarda zayıflar.', R.x + 40, R.y + 466, { size: 10.2, family: 'body', color: 'rgba(220,232,247,.68)' });
}

// ---------- Sahne 2: Trilaterasyon ----------
function scene2(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Trilaterasyon: Kürelerin Kesişimi', 'Üç mesafe üç küre yüzeyi iki noktada keser. Alıcının saati ortak bir sapma taşıdığı için dördüncü uydu saat sapmasını da çözer.');

  const L = { x: 44, y: 196, w: 780, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'DÖRT KÜRE: x, y, z VE SAAT SAPMASI δt', a);
  const cx = L.x + 390, cy = L.y + 236;
  // Her uydu için mesafe küresi, alıcı noktasından geçen kesit çemberi olarak çizilir (klip panel içi).
  ctx.save();
  ctx.beginPath(); ctx.rect(L.x + 14, L.y + 48, L.w - 28, 332); ctx.clip();
  const satsDef = [
    { dx: -212, dy: -104, col: C.CY, id: 'S1' }, { dx: 192, dy: -118, col: a, id: 'S2' },
    { dx: -56, dy: 142, col: C.GR, id: 'S3' }, { dx: 242, dy: 96, col: C.AM, id: 'S4' },
  ];
  satsDef.forEach((sp, i) => {
    const sx = cx + sp.dx, sy = cy + sp.dy;
    const r = Math.hypot(sp.dx, sp.dy) * (1 + 0.008 * Math.sin(t * 1.5 + i * 1.3));
    ellipsePx(ctx, sx, sy, r, r, 0, { stroke: withAlpha(sp.col, 0.36), fill: withAlpha(sp.col, 0.025), lw: 1.5 });
    ctx.save(); ctx.strokeStyle = withAlpha(sp.col, 0.16); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.ellipse(sx, sy, r, r * 0.32, 0, 0, TAU); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(sx, sy, r * 0.32, r, 0, 0, TAU); ctx.stroke(); ctx.restore();
    D.line(ctx, sx, sy, cx, cy, { color: withAlpha(sp.col, 0.42), lw: 1.3, dash: [5, 6] });
    satIcon(ctx, sx, sy, 11, sp.col, t + i, 1);
    D.text(ctx, sp.id, sx + 16, sy - 12, { size: 10.2, family: 'mono', weight: 600, color: sp.col });
  });
  // alıcı (tüm kesit çemberlerinin ortak noktası)
  D.glowDot(ctx, cx, cy, 6.2, '#ffffff', 18, 1);
  D.circle(ctx, cx, cy, 16, { stroke: withAlpha('#ffffff', 0.45), lw: 1.6 });
  D.tag(ctx, cx + 16, cy + 34, 'alıcı (x, y, z)', { color: '#f6f9fd', bg: 'rgba(7,12,22,.92)', border: withAlpha('#fff', 0.3), size: 9.8, upper: false, padX: 8, padY: 4 });
  // ikinci (fiziksel olmayan) kesişim noktası
  D.circle(ctx, cx - 136, cy + 58, 5, { stroke: withAlpha(C.RED, 0.6), lw: 1.4, dash: [3, 3] });
  D.text(ctx, 'ikinci kesişim (elenir)', cx - 240, cy + 88, { size: 9.2, family: 'mono', color: withAlpha(C.RED, 0.78) });
  ctx.restore();
  // denklem
  D.panel(ctx, L.x + 20, L.y + 388, L.w - 40, 100, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(b, 0.22), r: 12 });
  D.text(ctx, 'ρ(i) = √((x(i)−x)² + (y(i)−y)² + (z(i)−z)²) + c·δt', L.x + 36, L.y + 420, { size: 14.4, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, '4 uydu → 4 denklem, 4 bilinmeyen: x, y, z, δt. Uydu saati atom saatidir; alıcı saati ortak sapmayı δt’de toplar.', L.x + 36, L.y + 448, { size: 10.6, family: 'body', color: 'rgba(220,232,247,.72)' });
  D.text(ctx, 'θ = yükseklik: ufkun altındaki çözüm elenir; yinelemeli en küçük kareler / Kalman kullanılır.', L.x + 36, L.y + 470, { size: 10, family: 'mono', color: C.FAINT });

  // Sağ: 2D kesişim + saat sapması
  const R = { x: 840, y: 196, w: 716, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, '2B KESİŞİM VE SAAT SAPMASI (c·δt)', b);
  // 2B çemberler
  const mx = R.x + 200, my = R.y + 148;
  const c1 = [mx - 76, my - 32], c2 = [mx + 84, my - 18], c3 = [mx + 4, my + 54];
  const rr1 = 82, rr2 = 86, rr3 = 54;
  [[c1, rr1, C.CY], [c2, rr2, a], [c3, rr3, C.GR]].forEach(([cc, rr, col], i) => {
    D.circle(ctx, cc[0], cc[1], rr, { stroke: withAlpha(col, 0.45), lw: 1.6 });
    D.circle(ctx, cc[0], cc[1], 6, { fill: col });
    satIcon(ctx, cc[0], cc[1] - 22, 9, col, t + i, 0.95);
  });
  // kesişim noktası (yaklaşık)
  const tx = mx, ty = my;
  D.glowDot(ctx, tx, ty, 5.6, '#fff', 14, 1);
  D.text(ctx, 'çözüm', tx + 12, ty - 10, { size: 10, family: 'mono', weight: 600, color: '#f6f9fd' });
  D.circle(ctx, tx - 144, ty - 74, 4.6, { stroke: withAlpha(C.RED, 0.6), lw: 1.4, dash: [3, 3] });
  // saat sapması paneli
  D.panel(ctx, R.x + 370, R.y + 52, R.w - 392, 190, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(C.AM, 0.22), r: 12 });
  D.text(ctx, '1 ms SAAT HATASI = 299,8 km', R.x + 386, R.y + 78, { size: 11, family: 'mono', weight: 600, color: C.AM });
  D.text(ctx, '1 µs = 299,8 m   ·   1 ns = 29,98 cm', R.x + 386, R.y + 102, { size: 10.4, family: 'mono', color: C.DIM });
  // bar karşılaştırma
  const bars = [['10 ms', 10, C.RED], ['1 ms', 1, C.AM], ['1 µs', 0.001, C.GR], ['1 ns', 0.000001, C.CY]];
  bars.forEach(([lb, ms, col], i) => {
    const y = R.y + 122 + i * 26;
    const fraction = D.clamp(Math.log10(ms / 1e-6 + 1) / Math.log10(10 / 1e-6 + 1), 0, 1);
    D.text(ctx, lb, R.x + 386, y + 10, { size: 9.8, family: 'mono', weight: 600, color: col });
    D.roundRect(ctx, R.x + 436, y + 1, 172, 10, 5); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
    D.roundRect(ctx, R.x + 436, y + 1, Math.max(4, 172 * fraction), 10, 5); ctx.fillStyle = col; ctx.fill();
    const km = ms * 299.792458;
    const txt = km >= 1 ? `${fmt(km, km >= 100 ? 0 : 1)} km` : `${fmt(ms * 299792.458, 1)} m`;
    D.text(ctx, txt, R.x + 656, y + 10, { size: 8.8, family: 'mono', color: C.DIM, align: 'right' });
  });
  // alt: 4 bilinmeyen kartları
  const unk = [['x', 'konum (doğu)', a], ['y', 'konum (kuzey)', C.CY], ['z', 'yükseklik/derinlik', C.GR], ['c·δt', 'saat sapması', C.AM]];
  unk.forEach(([k, lb, col], i) => {
    const x = R.x + 22 + i * 166, y = R.y + 268, w = 152, h = 78;
    D.panel(ctx, x, y, w, h, { fill: withAlpha(col, 0.07), stroke: withAlpha(col, 0.28), r: 12 });
    D.text(ctx, k, x + w / 2, y + 32, { size: 18, family: 'mono', weight: 600, color: col, align: 'center' });
    D.text(ctx, lb, x + w / 2, y + 56, { size: 9.4, family: 'mono', color: C.DIM, align: 'center' });
  });
  // alt açıklama
  D.panel(ctx, R.x + 22, R.y + 366, R.w - 44, 120, { fill: 'rgba(255,255,255,.025)', stroke: 'rgba(255,255,255,.07)', r: 12 });
  D.text(ctx, 'PSEUDORANGE: MESAFE + SAAT', R.x + 38, R.y + 390, { size: 9.6, family: 'mono', weight: 600, color: b, ls: 0.6 });
  D.text(ctx, 'Alıcı saati uydu saatinden δt kadar kaymıştır; bütün mesafelere aynı c·δt eklenir.', R.x + 38, R.y + 416, { size: 10.6, family: 'body', color: 'rgba(220,232,247,.72)' });
  D.text(ctx, 'Dördüncü ölçüm bu ortak ofseti diğer üçünden ayırır; artık resimde çıkan yükseklik ve', R.x + 38, R.y + 440, { size: 10.6, family: 'body', color: 'rgba(220,232,247,.72)' });
  D.text(ctx, 'saat sapması birlikte bilinir hâle gelir. 4’ten fazla uydu → en küçük kareler düzeltmesi.', R.x + 38, R.y + 462, { size: 10.6, family: 'body', color: 'rgba(220,232,247,.72)' });
}

// ---------- Sahne 3: Kod, Taşıyıcı ve Konum Çözümü ----------
function scene3(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Kod, Taşıyıcı ve Konum Çözümü', 'C/A kodu 1,023 Mcps ile ~293 m’lik çiplerle sağlam ama gürültülü mesafe verir. Taşıyıcı faz 19 cm dalga boyuyla milimetre hassasiyeti sunar; tamsayı belirsizliği çözülmelidir.');

  const L = { x: 44, y: 196, w: 780, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'KOD KORELASYONU: C/A KODU (1,023 Mchip/s)', a);
  // iki kod dalgası: alınan ve kopya (kaydırılan)
  const bx = L.x + 46, bw = 690, by = L.y + 96;
  const prn = (i) => (((i * 73 + 19) % 29) < 14 ? 1 : -1);
  // hizalama: lag = azalan, tekrar artan; korelasyon tepe noktası
  const align = mod(t * 0.22, 1);
  const lag = Math.round(14 * Math.sin(align * Math.PI) ** 2 * Math.sin(t * 1.4)); // küçük değişen gecikme
  const drawCode = (y, offset, col, label) => {
    D.text(ctx, label, L.x + 24, y - 16, { size: 10.4, family: 'mono', weight: 600, color: col });
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.lineJoin = 'miter';
    ctx.beginPath();
    const cells = 56;
    for (let i = 0; i <= cells; i++) {
      const xx = bx + (i / cells) * bw;
      const v = prn(i + offset + 100);
      const yy = y - v * 16;
      if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
      ctx.lineTo(xx + bw / cells, yy);
    }
    ctx.stroke(); ctx.restore();
  };
  drawCode(by, 0, withAlpha(b, 0.9), 'uydu kodunun alıcıya gelen kopyası');
  drawCode(by + 86, lag, withAlpha(a, 0.9), `alıcının yerel kopyası (kaydırma = ${fmt(lag * 0.25, 1)} çip)`);
  // korelasyon göstergesi
  const cx0 = L.x + 46, cy0 = L.y + 268;
  D.text(ctx, 'korelasyon', cx0, cy0 - 8, { size: 9.8, family: 'mono', color: C.DIM });
  D.line(ctx, cx0, cy0 + 98, cx0 + bw, cy0 + 98, { color: 'rgba(255,255,255,.2)', lw: 1.2 });
  const corr = (lagChip) => Math.exp(-(lagChip * lagChip) / 2.2) + 0.04 * Math.sin(lagChip * 2.2 + t * 4) * Math.exp(-Math.abs(lagChip) / 3);
  const lagF = lag * 0.25 * 2;
  const peakX = cx0 + bw / 2 + lagF * 26;
  // korelasyon eğrisi (sabit zarf + hareketli tepe)
  const cpts = [];
  for (let i = 0; i <= 120; i++) {
    const x = cx0 + (i / 120) * bw;
    const d = (x - peakX) / 26;
    cpts.push([x, cy0 + 96 - 86 * Math.max(0, Math.exp(-d * d / 2))]);
  }
  D.polygon(ctx, cpts.map(([x, y]) => [x, cy0 + 96 - (cy0 + 96 - y) * 0.9]), { stroke: withAlpha(C.AM, 0.45), lw: 1.2, closed: false });
  D.polygon(ctx, cpts, { stroke: C.AM, lw: 2.8, closed: false });
  D.glowDot(ctx, peakX, cy0 + 10, 4.6, C.AM, 12, 1);
  D.line(ctx, cx0 + bw / 2, cy0 + 10, cx0 + bw / 2, cy0 + 100, { color: 'rgba(255,255,255,.2)', lw: 1.2, dash: [4, 5] });
  D.text(ctx, '0 gecikme', cx0 + bw / 2, cy0 + 114, { size: 9.2, family: 'mono', color: C.FAINT, align: 'center' });
  D.text(ctx, 'kod gecikmesi → τ × c = sözde mesafe', cx0, cy0 + 114, { size: 9.6, family: 'mono', color: C.DIM });
  // alt bilgi
  D.panel(ctx, L.x + 20, L.y + 414, L.w - 40, 76, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 12 });
  D.text(ctx, 'C/A: 1023 çip = 1 ms tekrar · çip süresi 977,5 ns → 293,05 m', L.x + 36, L.y + 440, { size: 11.2, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'P(Y): 10,23 Mcps → 29,3 m çip (askerî, şifreli)  ·  korelasyon tepe genişliği ≈ 1 çip → kod gürültüsü ~0,5–3 m', L.x + 36, L.y + 462, { size: 10, family: 'mono', color: C.DIM });
  D.text(ctx, 'Kod mesafesi belirsizlik taşımaz (tamsayı çip sayısı bellidir), ama metre düzeyinde gürültülüdür.', L.x + 36, L.y + 480, { size: 9.6, family: 'body', color: 'rgba(220,232,247,.62)' });

  // Sağ üst: taşıyıcı faz
  const R1 = { x: 840, y: 196, w: 716, h: 246 };
  D.panel(ctx, R1.x, R1.y, R1.w, R1.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R1.x + 22, R1.y + 28, 'TAŞIYICI FAZ: λ = 19,03 cm + TAMSAYI BELİRSİZLİĞİ N', b);
  const wx = R1.x + 36, wy = R1.y + 98, ww = R1.w - 72;
  for (let k = 0; k < 5; k++) {
    const xx = wx + k * 36;
    D.line(ctx, xx, R1.y + 62, xx, R1.y + 134, { color: 'rgba(255,255,255,.12)', lw: 1 });
  }
  // sinüs dalgası (hareketli)
  const carPts = [];
  for (let i = 0; i <= 180; i++) carPts.push([wx + (i / 180) * ww, wy + 28 * Math.sin((i / 180) * 9 * TAU - t * 2.6)]);
  D.polygon(ctx, carPts, { stroke: b, lw: 2.4, closed: false });
  // N belirsizlik parantezleri
  for (let k = 0; k < 4; k++) {
    const x0 = wx + (k + 0.5) * (ww / 4.5), x1 = x0 + ww / 4.5;
    D.brace(ctx, x0, x1, R1.y + 142, { color: withAlpha(a, 0.6), depth: 6, label: k === 1 ? 'N tam dalga (bilinmiyor)' : null, labelColor: a, labelSize: 9.4, labelDy: -4 });
  }
  D.text(ctx, `L1: f = 1575,42 MHz  →  λ = c/f = ${fmt(299792458 / 1575.42e6 * 100, 2)} cm  ·  faz ölçümü ~mm hassasiyet`, wx, R1.y + 196, { size: 10.4, family: 'mono', color: C.DIM });
  D.text(ctx, 'Gözlenen faz = kesirli faz (mm) + N (tamsayı dalga) + saat/atmosfer hataları', wx, R1.y + 218, { size: 10.4, family: 'body', color: 'rgba(220,232,247,.7)' });

  // Sağ alt: en küçük kareler
  const R2 = { x: 840, y: 462, w: 716, h: 242 };
  D.panel(ctx, R2.x, R2.y, R2.w, R2.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R2.x + 22, R2.y + 28, 'EN KÜÇÜK KARELER: H MATRİSİ VE ÇÖZÜM', a);
  D.text(ctx, 'Δx = (HᵀH)⁻¹ Hᵀ Δρ', R2.x + 24, R2.y + 66, { size: 16, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'Δx = [Δx, Δy, Δz, cΔt]ᵀ   ·   H satırı: [−u_x, −u_y, −u_z, 1]', R2.x + 24, R2.y + 92, { size: 10.4, family: 'mono', color: C.DIM });
  // mini H matrisi
  const hx = R2.x + 24, hy = R2.y + 112, cw = 68, chh = 26;
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const v = j === 3 ? 1 : -Math.sin((i + 1) * 1.3 + j * 2.1) * 0.7;
    D.panel(ctx, hx + j * (cw + 3), hy + i * (chh + 3), cw, chh, { fill: withAlpha(i % 2 ? a : b, 0.07), stroke: 'rgba(255,255,255,.1)', r: 5 });
    D.text(ctx, fmtSigned(v, 2), hx + j * (cw + 3) + cw / 2, hy + i * (chh + 3) + 17, { size: 9.8, family: 'mono', weight: 600, color: '#eef4fd', align: 'center' });
  }
  D.text(ctx, 'u_i: alıcıdan uyduya birim vektör', hx, hy + 126, { size: 9.2, family: 'mono', color: C.FAINT });
  // sağ çözüm kutusu
  D.panel(ctx, R2.x + 330, R2.y + 54, R2.w - 354, 160, { fill: 'rgba(255,255,255,.03)', stroke: withAlpha(b, 0.2), r: 12 });
  D.text(ctx, 'DÖRT ADIM', R2.x + 346, R2.y + 78, { size: 9.6, family: 'mono', weight: 600, color: b, ls: 0.6 });
  const steps = ['Uydu konum/saati (yörünge + efemeris)', 'Sözde mesafeler ρ_i (kod veya taşıyıcı)', 'Doğrusallaştır → H ve Δρ', 'Δx = (HᵀH)⁻¹HᵀΔρ, 2–4 turda yakınsa'];
  steps.forEach((s, i) => {
    const on = Math.floor(mod(t / 1.3, 4)) === i;
    D.circle(ctx, R2.x + 352, R2.y + 100 + i * 27, 3.6, { fill: on ? a : 'rgba(255,255,255,.18)' });
    D.text(ctx, s, R2.x + 364, R2.y + 104 + i * 27, { size: 10, family: 'mono', weight: on ? 600 : 500, color: on ? '#f4f8fd' : 'rgba(214,228,246,.58)' });
  });
  D.text(ctx, 'Alıcı saniyede onlarca kez çözer; taşıyıcı faz ile RTK/PPP’de milimetre–cm sınıfına inilir.', R2.x + 22, R2.y + 222, { size: 10.2, family: 'body', color: 'rgba(220,232,247,.66)' });
}

// ---------- Sahne 4: DOP ve Uydu Geometrisi ----------
function scene4(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('DOP ve Uydu Geometrisi', 'Aynı mesafe gürültüsü, uyduların gökteki dizilimine göre çok farklı konum hatası üretir. Q = (HᵀH)⁻¹ matrisi HDOP, VDOP ve PDOP’u verir.');

  const good = [[15, 62], [100, 52], [190, 58], [275, 48], [340, 66]];
  const bad = [[42, 58], [58, 55], [72, 66], [50, 48], [64, 52]];
  const mix = 0.5 - 0.5 * Math.cos(t * 0.42); // 0 → iyi, 1 → kötü
  const geom = good.map(([az, el], i) => [az + (bad[i][0] - az) * mix, el + (bad[i][1] - el) * mix]);
  const satsPos = geom.map(([az, el]) => satPosFromAzEl(az, el));
  const H = geometryMatrix(satsPos, [0, 0, 0]);
  const dop = dopFromH(H, 5);
  const isBad = mix > 0.5;

  const L = { x: 44, y: 196, w: 600, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'GÖKYÜZÜ GEOMETRİSİ: YAYILMIŞ vs KÜMELENMİŞ', a);
  const cx = L.x + 300, cy = L.y + 264, R = 152;
  ctx.save();
  [0, 30, 60].forEach((el, i) => { ctx.strokeStyle = D.withAlpha(b, el === 0 ? 0.4 : 0.18); ctx.lineWidth = el === 0 ? 1.6 : 1.1; ctx.beginPath(); ctx.arc(cx, cy, R * (1 - el / 95), 0, TAU); ctx.stroke(); });
  ctx.strokeStyle = 'rgba(255,255,255,.1)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy); ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R); ctx.stroke();
  ctx.restore();
  ['K', 'D', 'G', 'B'].forEach((lb, i) => {
    const an = (i * Math.PI) / 2;
    D.text(ctx, lb, cx + Math.sin(an) * (R + 16), cy - Math.cos(an) * (R + 16), { size: 11, family: 'mono', weight: 600, color: i === 0 ? a : 'rgba(222,234,248,.6)', align: 'center' });
  });
  geom.forEach(([az, el], i) => {
    const r = R * (1 - el / 95);
    const sx = cx + Math.sin(az * D2R) * r, sy = cy - Math.cos(az * D2R) * r;
    const col = isBad ? C.RED : (i % 2 ? a : b);
    D.line(ctx, cx, cy, sx, sy, { color: withAlpha(col, 0.24), lw: 1.2, dash: [3, 5] });
    D.glowDot(ctx, sx, sy, 5, col, 12, 1);
    D.text(ctx, `S${i + 1}`, sx + 10, sy - 8, { size: 9.4, family: 'mono', weight: 600, color: col });
  });
  D.circle(ctx, cx, cy, 8, { fill: 'rgba(192,132,252,.3)', stroke: a, lw: 1.8 });
  D.text(ctx, isBad ? 'kümelenmiş uydular → zayıf geometri' : 'yayılmış uydular → güçlü geometri', cx, L.y + 446, { size: 12.4, family: 'mono', weight: 600, color: isBad ? C.RED : C.GR, align: 'center' });
  D.text(ctx, `UERE σ = 5 m sabit · yatay 1σ = σ·HDOP = ${fmt(5 * dop.hdop, 2)} m`, L.x + 22, L.y + 474, { size: 10.4, family: 'mono', color: C.DIM });

  // Sağ: DOP barları + kovaryans elipsi
  const R2 = { x: 660, y: 196, w: 896, h: 508 };
  D.panel(ctx, R2.x, R2.y, R2.w, R2.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R2.x + 22, R2.y + 28, 'DOP DEĞERLERİ VE KOVARYANS ELİPSİ (CANLI HESAP)', b);
  const rows = [['HDOP', dop.hdop, C.CY], ['VDOP', dop.vdop, C.AM], ['PDOP', dop.pdop, a], ['TDOP', dop.tdop, C.GR], ['GDOP', dop.gdop, C.PK]];
  rows.forEach(([lb, val, col], i) => {
    const y = R2.y + 66 + i * 54;
    D.text(ctx, lb, R2.x + 28, y + 18, { size: 12.4, family: 'mono', weight: 600, color: col });
    D.roundRect(ctx, R2.x + 98, y + 4, 340, 16, 8); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
    const frac = D.clamp(Math.log10(val + 0.2) / Math.log10(60), 0.02, 1);
    D.roundRect(ctx, R2.x + 98, y + 4, 340 * frac, 16, 8); ctx.fillStyle = col; ctx.fill();
    D.text(ctx, fmt(val, 2), R2.x + 456, y + 18, { size: 14, family: 'mono', weight: 600, color: isBad ? C.RED : '#f4f8fd' });
    D.text(ctx, `σ_h ${fmt(5 * val, 1)} m`, R2.x + 536, y + 17, { size: 9.4, family: 'mono', color: C.FAINT });
  });
  // kovaryans elipsi görseli
  D.panel(ctx, R2.x + 28, R2.y + 344, 400, 140, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 13 });
  D.text(ctx, 'YATAY 1σ KOVARYANS ELİPSİ (σ × Q)', R2.x + 44, R2.y + 368, { size: 9.6, family: 'mono', weight: 600, color: b, ls: 0.5 });
  const ecx = R2.x + 228, ecy = R2.y + 420;
  const Qh = [[dop.Q[0][0], dop.Q[0][1]], [dop.Q[1][0], dop.Q[1][1]]];
  const tr = Qh[0][0] + Qh[1][1], det = Qh[0][0] * Qh[1][1] - Qh[0][1] * Qh[1][0];
  const disc = Math.sqrt(Math.max(0, tr * tr / 4 - det));
  const l1 = tr / 2 + disc, l2 = tr / 2 - disc, ang = 0.5 * Math.atan2(2 * Qh[0][1], Qh[0][0] - Qh[1][1]);
  const scale = 5 / Math.max(l1, 0.01); // 5 m sabit UERE
  const major = Math.sqrt(l1) * 5, minor = Math.sqrt(l2) * 5;
  const fit = 54 / Math.max(0.01, major);
  ellipsePx(ctx, ecx, ecy, major * fit, Math.max(3, minor * fit), -ang, { stroke: a, fill: withAlpha(a, 0.14), lw: 2 });
  ellipsePx(ctx, ecx, ecy, major * fit * 2, Math.max(6, minor * fit * 2), -ang, { stroke: withAlpha(a, 0.32), lw: 1.2, dash: [4, 4] });
  D.line(ctx, ecx - 70, ecy, ecx + 70, ecy, { color: 'rgba(255,255,255,.16)', lw: 1 });
  D.line(ctx, ecx, ecy - 54, ecx, ecy + 54, { color: 'rgba(255,255,255,.16)', lw: 1 });
  D.glowDot(ctx, ecx, ecy, 4, '#fff', 10, 1);
  D.text(ctx, `1σ: ${fmt(major, 1)} × ${fmt(minor, 1)} m`, R2.x + 316, R2.y + 382, { size: 10, family: 'mono', weight: 600, color: a });
  D.text(ctx, `2σ: ${fmt(major * 2, 1)} × ${fmt(minor * 2, 1)} m  (kesik)`, R2.x + 316, R2.y + 402, { size: 9.2, family: 'mono', color: C.DIM });
  D.text(ctx, 'HDOP = √(Q_EE + Q_NN)', R2.x + 316, R2.y + 426, { size: 9.4, family: 'mono', color: C.CY });
  D.text(ctx, 'VDOP = √Q_UU  ·  PDOP² = HDOP²+VDOP²', R2.x + 316, R2.y + 444, { size: 9.2, family: 'mono', color: C.AM });
  // sağ alt açıklama
  D.panel(ctx, R2.x + 444, R2.y + 344, R2.w - 472, 140, { fill: withAlpha(isBad ? C.RED : C.GR, 0.05), stroke: withAlpha(isBad ? C.RED : C.GR, 0.24), r: 13 });
  D.text(ctx, isBad ? '⚠ KÖTÜ GEOMETRİ' : '✓ İYİ GEOMETRİ', R2.x + 460, R2.y + 370, { size: 11, family: 'mono', weight: 600, color: isBad ? C.RED : C.GR, ls: 0.7 });
  D.text(ctx, isBad ? 'Uydular birbirine çok yakın; yönler neredeyse aynı.' : 'Uydular gökyüzüne geniş açıyla yayıldı.', R2.x + 460, R2.y + 396, { size: 10.4, family: 'body', color: 'rgba(222,234,248,.76)' });
  D.text(ctx, isBad ? 'Küçük mesafe hatası büyük konum hatasına büyür.' : 'H matrisi iyi koşullanır; HDOP 1–2 aralığında kalır.', R2.x + 460, R2.y + 418, { size: 10.4, family: 'body', color: 'rgba(222,234,248,.76)' });
  D.text(ctx, 'DOP yalnızca uydu sayısına değil, geometriye bağlıdır.', R2.x + 460, R2.y + 444, { size: 9.8, family: 'mono', color: C.DIM });
  D.text(ctx, `Q = (HᵀH)⁻¹  ·  iz(Q) = ${fmt(dop.Q[0][0] + dop.Q[1][1] + dop.Q[2][2] + dop.Q[3][3], 2)}`, R2.x + 460, R2.y + 466, { size: 9.8, family: 'mono', weight: 600, color: b });
}

// ---------- Sahne 5: Hata Kaynakları ve Çoklu Yol ----------
function scene5(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Hata Kaynakları ve Çoklu Yol', 'İyonosfer, troposfer, efemeris, alıcı gürültüsü ve çoklu yol: UERE birkaç metreden onlarca metreye çıkabilir. Çift frekans ve iyi geometri bunları büyük ölçüde terbiye eder.');

  const L = { x: 44, y: 196, w: 760, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'HATA BÜTÇESİ — METRE CİNSİNDEN ARALIKLAR', a);
  const rows = [
    ['İyonosfer (tek frekans)', 1, 30, C.AM, '∝ 1/f² · gündüz & düşük açı'],
    ['Troposfer (kuru+ıslak)', 2.3, 25, C.CY, 'zenit ~2,3 m → ufukta 20+ m'],
    ['Uydu saati + efemeris', 0.5, 2, C.GR, 'yayımlanan düzeltmelerle'],
    ['Çoklu yol (multipath)', 1, 10, C.RED, 'bina/su yansıması, kod'],
    ['Alıcı gürültüsü', 0.3, 1.5, a, 'kod takip gürültüsü'],
  ];
  const bx = L.x + 250, bw = 330, by = L.y + 66;
  rows.forEach(([lb, lo, hi, col, sub], i) => {
    const y = by + i * 62;
    D.text(ctx, lb, L.x + 24, y + 14, { size: 11.6, family: 'mono', weight: 600, color: col });
    D.text(ctx, sub, L.x + 24, y + 32, { size: 9.2, family: 'mono', color: C.FAINT });
    // log ölçek 0.1..40 m
    const pos = (v) => (Math.log10(v / 0.1) / Math.log10(400)) * bw;
    D.roundRect(ctx, bx, y + 2, bw, 16, 8); ctx.fillStyle = 'rgba(255,255,255,.07)'; ctx.fill();
    const x0 = pos(lo), x1 = pos(hi);
    D.roundRect(ctx, bx + x0, y + 2, Math.max(6, x1 - x0), 16, 8); ctx.fillStyle = withAlpha(col, 0.7); ctx.fill();
    D.text(ctx, `${fmt(lo, 1)}–${fmt(hi, 0)} m`, bx + bw + 14, y + 15, { size: 11, family: 'mono', weight: 600, color: '#f4f8fd' });
  });
  D.text(ctx, 'Toplam UERE (açık gökyüzü, tek frekans): ≈ 4–10 m (1σ); çift frekans + düzeltme ile dm–m altı', L.x + 24, L.y + 414, { size: 10.6, family: 'mono', weight: 600, color: b });
  D.panel(ctx, L.x + 20, L.y + 428, L.w - 40, 64, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 12 });
  D.text(ctx, 'Standalone GPS yatay doğruluk ≈ 3–5 m (95% ~6–10 m); çoklu takımyıldız + L5 ile 1–3 m.', L.x + 36, L.y + 452, { size: 10.6, family: 'mono', color: C.DIM });
  D.text(ctx, 'Hata bütçesi konuma DOP ile yansır: σ_h ≈ UERE × HDOP.', L.x + 36, L.y + 474, { size: 10.2, family: 'mono', color: C.FAINT });

  // Sağ üst: çoklu yol görseli
  const R1 = { x: 820, y: 196, w: 736, h: 266 };
  D.panel(ctx, R1.x, R1.y, R1.w, R1.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R1.x + 22, R1.y + 28, 'ÇOKLU YOL: KENTSEL KANYONDA YANSIMALAR', a);
  // binalar
  const groundY = R1.y + 216;
  D.line(ctx, R1.x + 22, groundY, R1.x + R1.w - 22, groundY, { color: 'rgba(255,255,255,.25)', lw: 1.8 });
  const buildings = [[R1.x + 60, 120, 64], [R1.x + 170, 170, 54], [R1.x + 420, 150, 70], [R1.x + 540, 100, 56]];
  buildings.forEach(([x, hgt, w]) => {
    D.panel(ctx, x, groundY - hgt, w, hgt, { fill: 'rgba(22,34,58,.85)', stroke: withAlpha(b, 0.3), r: 4 });
    for (let r = 0; r < Math.floor(hgt / 24); r++) for (let c = 0; c < 2; c++) D.circle(ctx, x + w * 0.32 + c * w * 0.36, groundY - hgt + 16 + r * 24, 2.2, { fill: Math.sin(t * 1.4 + r + c + x) > 0 ? withAlpha(C.AM, 0.6) : 'rgba(255,255,255,.12)' });
  });
  // uydu ve ışınlar
  satIcon(ctx, R1.x + 300, R1.y + 64, 12, C.CY, t, 1);
  const rx = R1.x + 392, ry = groundY - 10;
  // doğrudan ışın
  D.line(ctx, R1.x + 300, R1.y + 76, rx, ry, { color: C.GR, lw: 2.4 });
  const sd = mod(t * 0.5, 1);
  D.glowDot(ctx, lerp(R1.x + 300, rx, sd), lerp(R1.y + 76, ry, sd), 3.8, C.GR, 10, 1);
  // yansıyan ışın (bina yüzeyi → alıcı)
  const wx = R1.x + 490, wy = groundY - 46;
  D.line(ctx, R1.x + 300, R1.y + 76, wx, wy, { color: C.RED, lw: 1.9, dash: [6, 5] });
  D.line(ctx, wx, wy, rx, ry, { color: C.RED, lw: 1.9, dash: [6, 5] });
  const sr = mod(t * 0.45 + 0.3, 1);
  D.glowDot(ctx, sr < 0.5 ? lerp(R1.x + 300, wx, sr * 2) : lerp(wx, rx, (sr - 0.5) * 2), sr < 0.5 ? lerp(R1.y + 76, wy, sr * 2) : lerp(wy, ry, (sr - 0.5) * 2), 3.6, C.RED, 10, 1);
  D.glowDot(ctx, rx, ry, 5.2, '#fff', 12, 1);
  D.text(ctx, 'alıcı', rx + 10, ry + 18, { size: 9.6, family: 'mono', weight: 600, color: '#f6f9fd' });
  D.text(ctx, 'doğrudan yol', R1.x + 318, R1.y + 110, { size: 9.8, family: 'mono', weight: 600, color: C.GR });
  D.text(ctx, 'yansıyan yol (+gecikme)', R1.x + 486, R1.y + 86, { size: 9.8, family: 'mono', weight: 600, color: C.RED });
  D.text(ctx, 'Yansıyan sinyal daha uzun yoldan gelir → sözde mesafe şişer, konum sıçrar.', R1.x + 22, R1.y + 246, { size: 10.4, family: 'body', color: 'rgba(220,232,247,.7)' });

  // Sağ alt: iyonosfer çift frekans + fotoğraf
  const R2 = { x: 820, y: 482, w: 736, h: 222 };
  D.panel(ctx, R2.x, R2.y, R2.w, R2.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R2.x + 22, R2.y + 28, 'ÇİFT FREKANS İYONOSFERDEN ARINDIRMA + L5', b);
  // grafik: gecikme ∝ 1/f²
  const gx = R2.x + 40, gy = R2.y + 62, gw = 360, gh = 120;
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  const fMin = 1100, fMax = 1650;
  const fxp = (f) => gx + ((f - fMin) / (fMax - fMin)) * gw;
  const fyp = (d) => gy + gh - D.clamp(d / 34, 0, 1) * gh;
  const ipts = [];
  for (let i = 0; i <= 60; i++) { const f = fMin + (i / 60) * (fMax - fMin); const d = 12 * Math.pow(1575.42 / f, 2); ipts.push([fxp(f), fyp(d)]); }
  D.polygon(ctx, ipts, { stroke: C.AM, lw: 2.6, closed: false });
  [[1575.42, 'L1', C.CY], [1176.45, 'L5', C.GR], [1227.6, 'L2', a]].forEach(([f, lb, col]) => {
    const d = 12 * Math.pow(1575.42 / f, 2);
    D.line(ctx, fxp(f), gy + gh, fxp(f), fyp(d), { color: withAlpha(col, 0.35), lw: 1.1, dash: [3, 4] });
    D.glowDot(ctx, fxp(f), fyp(d), 4.2, col, 10, 1);
    D.text(ctx, lb, fxp(f), gy + gh + 16, { size: 9.8, family: 'mono', weight: 600, color: col, align: 'center' });
  });
  D.text(ctx, 'iyonosfer gecikmesi ∝ 1/f²', gx + 4, gy + 16, { size: 9.8, family: 'mono', weight: 600, color: C.AM });
  D.text(ctx, 'ρ_IF = (f₁²ρ₁ − f₂²ρ₂)/(f₁² − f₂²)', R2.x + 412, R2.y + 76, { size: 11.6, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'L1 + L5 kombinasyonu iyonosferin %99’unu siler;', R2.x + 412, R2.y + 102, { size: 10.2, family: 'body', color: 'rgba(220,232,247,.7)' });
  D.text(ctx, 'L5 daha güçlü ve geniş bantlıdır, çoklu yolu azaltır.', R2.x + 412, R2.y + 122, { size: 10.2, family: 'body', color: 'rgba(220,232,247,.7)' });
  D.text(ctx, 'Ama alıcı gürültüsü ve çoklu yol yine de metre', R2.x + 412, R2.y + 150, { size: 10.2, family: 'body', color: 'rgba(220,232,247,.7)' });
  D.text(ctx, 'düzeyinde kalabilir; bu yüzden RTK/INS füzyonu gerekir.', R2.x + 412, R2.y + 170, { size: 10.2, family: 'body', color: 'rgba(220,232,247,.7)' });
  D.text(ctx, 'Alıcı: GNSS + çoklu takımyıldız (ör. el alıcısı)', R2.x + 412, R2.y + 200, { size: 9.4, family: 'mono', color: C.FAINT });
}

export function renderCh06(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
