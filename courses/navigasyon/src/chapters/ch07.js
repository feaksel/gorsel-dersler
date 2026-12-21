// Bölüm 07 — Farklı GNSS ve RTK (4 sahne)
import * as D from '../engine/draw.js';
import { C, TAU, clamp, lerp, ep, ease, withAlpha, mod, rand, fmt, fmtSigned, tag, panelTitle, blockArrow, readoutBox, globe, satIcon } from './kit.js';

const D2R = Math.PI / 180;

// ---------- Sahne 1: Diferansiyel GNSS ----------
function scene1(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Diferansiyel GNSS: Ortak Hataları Çıkarmak', 'Referans istasyonu bilinen konumundan mesafe fazlalığını hesaplar, RTCM ile yayımlar. Gezici alıcı aynı düzeltmeyi çıkarınca ortak atmosfer ve saat hataları büyük ölçüde silinir.');

  const L = { x: 44, y: 196, w: 780, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'REFERANS İSTASYONU → RTCM → GEZİCİ', a);
  // zemin
  const gy = L.y + 402;
  D.line(ctx, L.x + 26, gy, L.x + L.w - 26, gy, { color: withAlpha('#dbe8ff', 0.2), lw: 2 });
  // uydu
  const sx = L.x + 390, sy = L.y + 86;
  satIcon(ctx, sx, sy, 15, C.CY, t, 1);
  D.text(ctx, 'GNSS uydusu', sx, sy - 34, { size: 10.4, family: 'mono', weight: 600, color: C.CY, align: 'center' });
  // baz istasyonu (anten direği)
  const bx = L.x + 164, rx = L.x + 604;
  D.line(ctx, bx, gy, bx, gy - 90, { color: withAlpha(a, 0.8), lw: 2.4 });
  D.polygon(ctx, [[bx - 32, gy], [bx, gy - 46], [bx + 32, gy]], { stroke: withAlpha(a, 0.75), lw: 2, fill: withAlpha(a, 0.1) });
  D.circle(ctx, bx, gy - 96, 9, { fill: withAlpha(a, 0.3), stroke: a, lw: 2 });
  D.text(ctx, 'REFERANS (baz)', bx, gy + 26, { size: 11, family: 'mono', weight: 600, color: a, align: 'center' });
  D.text(ctx, 'konumu mm bilinir', bx, gy + 44, { size: 9.4, family: 'mono', color: C.FAINT, align: 'center' });
  // gezici
  D.panel(ctx, rx - 42, gy - 54, 84, 54, { fill: 'rgba(10,18,32,.9)', stroke: withAlpha(b, 0.7), r: 9 });
  D.text(ctx, 'ROVER', rx, gy - 22, { size: 11.4, family: 'mono', weight: 600, color: b, align: 'center' });
  D.line(ctx, rx, gy - 54, rx, gy - 90, { color: withAlpha(b, 0.8), lw: 2 });
  D.circle(ctx, rx, gy - 96, 8, { fill: withAlpha(b, 0.3), stroke: b, lw: 2 });
  D.text(ctx, 'gezici alıcı', rx, gy + 26, { size: 11, family: 'mono', weight: 600, color: b, align: 'center' });
  // uydu ışınları
  const beam = (tx, ty, col, delay) => {
    ctx.save(); ctx.strokeStyle = withAlpha(col, 0.45); ctx.lineWidth = 1.8; ctx.setLineDash([6, 6]); ctx.lineDashOffset = -t * 22 - delay;
    ctx.beginPath(); ctx.moveTo(sx, sy + 12); ctx.lineTo(tx, ty - 96); ctx.stroke(); ctx.restore();
    const s = mod(t * 0.4 + delay * 0.01, 1);
    D.glowDot(ctx, lerp(sx, tx, s), lerp(sy + 12, ty - 96, s), 3.4, col, 10, 0.9);
  };
  beam(bx, gy, a, 0);
  beam(rx, gy, b, 120);
  // RTCM düzeltme bağlantısı (baz → gezici)
  D.line(ctx, bx + 16, gy - 108, rx - 16, gy - 108, { color: withAlpha(C.AM, 0.55), lw: 2.2, dash: [8, 6] });
  const cs = mod(t * 0.33, 1);
  D.glowDot(ctx, lerp(bx + 16, rx - 16, cs), gy - 108, 5, C.AM, 14, 1);
  D.tag(ctx, (bx + rx) / 2, gy - 132, 'RTCM düzeltmesi', { color: C.AM, bg: 'rgba(8,13,24,.9)', border: withAlpha(C.AM, 0.35), size: 10, align: 'center', upper: false, padX: 10, padY: 5 });
  // hata çubukları
  D.text(ctx, 'sözde mesafe hatası', L.x + 30, L.y + 170, { size: 9.6, family: 'mono', color: C.DIM });
  const errBars = [['ham kod', 3.4, C.RED], ['DGPS sonrası', 0.6, C.GR]];
  errBars.forEach(([lb, v, col], i) => {
    const y = L.y + 190 + i * 40;
    D.text(ctx, lb, L.x + 30, y + 12, { size: 9.8, family: 'mono', weight: 600, color: col });
    D.roundRect(ctx, L.x + 136, y, 180, 14, 7); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
    D.roundRect(ctx, L.x + 136, y, 180 * D.clamp(v / 4, 0.03, 1), 14, 7); ctx.fillStyle = col; ctx.fill();
    D.text(ctx, `${fmt(v, 1)} m`, L.x + 326, y + 12, { size: 10, family: 'mono', weight: 600, color: '#f4f8fd' });
  });
  // alt bilgi
  D.panel(ctx, L.x + 20, L.y + 436, L.w - 40, 54, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 11 });
  D.text(ctx, 'Düzeltme: Δρ = ρ_ölçülen − ρ_bilinen (bazda) → rover: ρ_düzeltilmiş = ρ_ham − Δρ', L.x + 34, L.y + 459, { size: 11, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'Kod tabanlı DGPS: ≈ 0,5–1 m (taşıyıcı düzeltmeli DGPS 0,3–0,5 m).', L.x + 34, L.y + 478, { size: 9.8, family: 'mono', color: C.FAINT });

  // Sağ: ortak hata ve baz uzunluğu
  const R = { x: 840, y: 196, w: 716, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'HATA KORELASYONU: BAZ UZUNLUĞU ARTTIKÇA', b);
  const gx = R.x + 70, gy2 = R.y + 70, gw = R.w - 106, gh = 200;
  D.line(ctx, gx, gy2, gx, gy2 + gh, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  D.line(ctx, gx, gy2 + gh, gx + gw, gy2 + gh, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  const px = (km) => gx + (km / 100) * gw;
  const py = (m) => gy2 + gh - (D.clamp(m, 0, 4) / 4) * gh;
  // bozulma eğrisi: hata ~ 0.5 + 0.025 km
  const degPts = [];
  for (let km = 0; km <= 100; km += 2) degPts.push([px(km), py(0.45 + 0.028 * km)]);
  D.polygon(ctx, degPts, { stroke: C.RED, lw: 2.6, closed: false });
  // düzeltilmiş? atmosferik ayrışma
  const basePts = [];
  for (let km = 0; km <= 100; km += 2) basePts.push([px(km), py(0.5 + 0.006 * km)]);
  D.polygon(ctx, basePts, { stroke: C.GR, lw: 2.6, closed: false, dash: [6, 5] });
  D.glowDot(ctx, px(30), py(0.45 + 0.028 * 30), 4.4, C.RED, 10, 1);
  [0, 20, 40, 60, 80, 100].forEach((km) => D.text(ctx, `${km} km`, px(km), gy2 + gh + 18, { size: 9.4, family: 'mono', color: C.DIM, align: 'center' }));
  [0, 1, 2, 3, 4].forEach((m) => D.text(ctx, `${m} m`, gx - 9, py(m) + 3, { size: 9.4, family: 'mono', color: C.DIM, align: 'right' }));
  D.text(ctx, 'kalan hata (kod)', gx + 6, gy2 + 16, { size: 10, family: 'mono', weight: 600, color: C.RED });
  D.text(ctx, 'yavaş ayrışma (taşıyıcı düzeltme)', gx + 310, gy2 + 34, { size: 10, family: 'mono', weight: 600, color: C.GR });
  // 3 adım
  const steps = [
    ['1 · BAZ', 'Konumu bilinen sabit alıcı uyduları dinler', C.CY],
    ['2 · DÜZELTME', 'Ölçülen − beklenen mesafe farkı RTCM’e yazılır', C.AM],
    ['3 · ROVER', 'Aynı uyduların ölçümünden düzeltme çıkarılır', C.GR],
  ];
  steps.forEach(([h, s, col], i) => {
    const y = R.y + 300 + i * 58;
    D.panel(ctx, R.x + 22, y, R.w - 44, 50, { fill: withAlpha(col, 0.055), stroke: withAlpha(col, 0.24), r: 11 });
    D.text(ctx, h, R.x + 38, y + 22, { size: 10.4, family: 'mono', weight: 600, color: col });
    D.text(ctx, s, R.x + 38, y + 40, { size: 9.8, family: 'body', color: 'rgba(220,232,247,.7)' });
  });
  D.text(ctx, 'Baz 10–30 km’yi geçince iyonosfer/troposfer farkı büyür; DGPS avantajı azalır → RTK veya ağ çözümü.', R.x + 22, R.y + 482, { size: 10, family: 'mono', color: C.FAINT });
}

// ---------- Sahne 2: RTK ----------
function scene2(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('RTK: Taşıyıcı Fazla Santimetreye İnmek', 'Taşıyıcı faz farkları ve tamsayı belirsizlik çözümü (LAMBDA) 1 cm + 1 ppm doğruluk verir. Float çözüm desimetre, fixed çözüm santimetredir.');

  const L = { x: 44, y: 196, w: 760, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'ÇİFT FARK VE TAMSAYI BELİRSİZLİK ARAMASI', a);
  // baz-rover diyagramı (üst şerit)
  const by = L.y + 88, bx = L.x + 110, rx = L.x + 628, baseY = by + 56;
  satIcon(ctx, L.x + 300, L.y + 64, 12, C.CY, t, 1);
  satIcon(ctx, L.x + 478, L.y + 54, 11, C.GR, t + 1, 1);
  D.line(ctx, bx, by + 4, bx, baseY, { color: withAlpha(a, 0.8), lw: 2.4 });
  D.circle(ctx, bx, by, 7, { fill: a });
  D.line(ctx, rx, by + 28, rx, baseY, { color: withAlpha(b, 0.8), lw: 2.4 });
  D.circle(ctx, rx, by + 24, 7, { fill: b });
  D.line(ctx, bx + 8, baseY, rx - 8, baseY, { color: withAlpha(C.AM, 0.6), lw: 2.2, dash: [7, 5] });
  D.text(ctx, 'baz çizgisi 10 km', (bx + rx) / 2, baseY - 9, { size: 9.8, family: 'mono', weight: 600, color: C.AM, align: 'center' });
  D.text(ctx, 'baz', bx, baseY + 20, { size: 10.2, family: 'mono', weight: 600, color: a, align: 'center' });
  D.text(ctx, 'rover', rx, baseY + 20, { size: 10.2, family: 'mono', weight: 600, color: b, align: 'center' });
  // taşıyıcı faz dalgaları
  const phaseLine = (x1, y1, x2, y2, col) => {
    const pts = [];
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), nx = -dy / len, ny = dx / len;
    for (let i = 0; i <= 70; i++) {
      const s2 = i / 70;
      const w = 5 * Math.sin(s2 * 30 - t * 5 + (col === a ? 0 : 1.4));
      pts.push([x1 + dx * s2 + nx * w, y1 + dy * s2 + ny * w]);
    }
    D.polygon(ctx, pts, { stroke: withAlpha(col, 0.72), lw: 1.5, closed: false });
  };
  phaseLine(L.x + 302, L.y + 76, bx, by - 4, a);
  phaseLine(L.x + 480, L.y + 66, rx, by + 20, b);

  // sol alt: LAMBDA ızgarası
  const PB = { x: L.x + 22, y: L.y + 176, w: 372, h: 310 };
  D.panel(ctx, PB.x, PB.y, PB.w, PB.h, { fill: 'rgba(255,255,255,.025)', stroke: 'rgba(255,255,255,.075)', r: 13 });
  D.text(ctx, 'LAMBDA: TAMSAYI IZGARASI (N₁, N₂)', PB.x + 16, PB.y + 24, { size: 9.6, family: 'mono', weight: 600, color: a, ls: 0.5 });
  const gcx = PB.x + 186, gcy = PB.y + 172, cell = 42;
  const search = mod(t * 0.16, 1);
  // arama daireleri
  for (let k = 3; k >= 0; k--) {
    const rad = 132 - k * 30 - search * 16;
    const on = k === 0;
    ctx.save(); ctx.strokeStyle = on ? withAlpha(C.AM, 0.85) : withAlpha(a, 0.2 + 0.06 * (3 - k)); ctx.lineWidth = on ? 2.4 : 1.2;
    ctx.setLineDash(on ? [] : [5, 5]);
    ctx.beginPath(); ctx.arc(gcx, gcy, Math.max(10, rad), 0, TAU); ctx.stroke(); ctx.restore();
  }
  // aday noktalar (eğik kafes)
  for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) {
    const cx = gcx + i * cell * 0.85 - j * cell * 0.24, cy = gcy + j * cell * 0.85 + i * cell * 0.24;
    if (cx < PB.x + 22 || cx > PB.x + PB.w - 18 || cy < PB.y + 44 || cy > PB.y + PB.h - 26) continue;
    const best = i === 1 && j === 1;
    if (best) { D.glowDot(ctx, cx, cy, 5.4, C.AM, 14, 1); D.text(ctx, 'FIXED', cx + 10, cy - 8, { size: 9.4, family: 'mono', weight: 600, color: C.AM }); }
    else D.circle(ctx, cx, cy, 2.4 + (Math.hypot(i - 1, j - 1) < 0.8 ? 1.2 : 0), { fill: withAlpha(b, 0.32 + 0.18 * Math.sin(t * 2 + i + j)) });
  }
  D.tag(ctx, PB.x + PB.w - 14, PB.y + 24, search < 0.5 ? 'FLOAT (dm)' : 'FIXED (cm)', { color: search < 0.5 ? b : C.AM, bg: 'rgba(8,13,24,.9)', border: withAlpha(search < 0.5 ? b : C.AM, 0.4), size: 9.4, align: 'right', upper: false, padX: 8, padY: 5 });

  // sağ alt: çift fark ve doğruluk
  const PR = { x: L.x + 410, y: L.y + 176, w: L.w - 432, h: 310 };
  D.panel(ctx, PR.x, PR.y, PR.w, PR.h, { fill: 'rgba(255,255,255,.025)', stroke: withAlpha(b, 0.2), r: 13 });
  D.text(ctx, 'ÇİFT FARK (DOUBLE DIFFERENCE)', PR.x + 16, PR.y + 24, { size: 9.4, family: 'mono', weight: 600, color: b, ls: 0.4 });
  D.text(ctx, 'Φ_AB^i = (φ_A^i − φ_B^i) − (φ_A^j − φ_B^j)', PR.x + 16, PR.y + 56, { size: 11.4, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'Uydu saati, alıcı saati ve çoğu atmosferik hata', PR.x + 16, PR.y + 86, { size: 9.8, family: 'body', color: 'rgba(220,232,247,.7)' });
  D.text(ctx, 'farkta silinir; geriye tamsayı N ve küçük artık kalır.', PR.x + 16, PR.y + 104, { size: 9.8, family: 'body', color: 'rgba(220,232,247,.7)' });
  D.text(ctx, 'σ_RTK ≈ 1 cm + 1 ppm · d', PR.x + 16, PR.y + 142, { size: 14.6, family: 'mono', weight: 600, color: C.AM });
  D.text(ctx, '10 km baz → 1 cm + 1 cm = 2 cm', PR.x + 16, PR.y + 172, { size: 10.2, family: 'mono', weight: 600, color: C.GR });
  D.text(ctx, '30 km baz → 1 cm + 3 cm = 4 cm', PR.x + 16, PR.y + 194, { size: 10.2, family: 'mono', weight: 600, color: C.GR });
  D.text(ctx, '20 km’de atmosferik ayrışma ve uydu geometrisi', PR.x + 16, PR.y + 226, { size: 9.6, family: 'body', color: 'rgba(220,232,247,.7)' });
  D.text(ctx, 'sabit çözüm süresini uzatır (saniyeler → dakikalar).', PR.x + 16, PR.y + 244, { size: 9.6, family: 'body', color: 'rgba(220,232,247,.7)' });
  D.text(ctx, 'Fix oranı: açık gökyüzünde %95+; ağaç altında düşer.', PR.x + 16, PR.y + 276, { size: 9.6, family: 'mono', color: C.DIM });

  // Sağ: doğruluk ve convergence + fotoğraf
  const R = { x: 820, y: 196, w: 736, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'BAZ UZUNLUĞUNA GÖRE DOĞRULUK (FIXED RTK)', a);
  const bx2 = R.x + 118, by2 = R.y + 66, bw2 = 360;
  const ranges = [[1, 1.1], [5, 1.5], [10, 2.0], [20, 3.0], [50, 6.0]];
  ranges.forEach(([km, cm], i) => {
    const y = by2 + i * 40;
    D.text(ctx, `${km} km`, R.x + 28, y + 14, { size: 11, family: 'mono', weight: 600, color: C.DIM });
    D.roundRect(ctx, bx2, y, bw2, 16, 8); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
    const frac = D.clamp(cm / 7, 0.03, 1);
    D.roundRect(ctx, bx2, y, bw2 * frac, 16, 8); ctx.fillStyle = i < 3 ? C.GR : i === 3 ? C.AM : C.RED; ctx.fill();
    D.text(ctx, `${fmt(cm, 1)} cm`, bx2 + bw2 + 18, y + 14, { size: 12, family: 'mono', weight: 600, color: '#f4f8fd' });
  });
  D.panel(ctx, R.x + 22, R.y + 280, 350, 112, { fill: withAlpha(b, 0.06), stroke: withAlpha(b, 0.24), r: 13 });
  D.text(ctx, 'FLOAT çözüm', R.x + 38, R.y + 306, { size: 10.4, family: 'mono', weight: 600, color: b });
  D.text(ctx, 'belirsizlik tamsayıya bağlanmadı', R.x + 38, R.y + 330, { size: 10, family: 'body', color: 'rgba(220,232,247,.72)' });
  D.text(ctx, 'doğruluk ≈ desimetre (0,2–1 m)', R.x + 38, R.y + 354, { size: 11.4, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'yakınsama: saniyeler', R.x + 38, R.y + 376, { size: 9.6, family: 'mono', color: C.FAINT });
  D.panel(ctx, R.x + 388, R.y + 280, 326, 112, { fill: withAlpha(C.AM, 0.06), stroke: withAlpha(C.AM, 0.26), r: 13 });
  D.text(ctx, 'FIXED çözüm', R.x + 404, R.y + 306, { size: 10.4, family: 'mono', weight: 600, color: C.AM });
  D.text(ctx, 'N tamsayıları doğru sabitlendi', R.x + 404, R.y + 330, { size: 10, family: 'body', color: 'rgba(220,232,247,.72)' });
  D.text(ctx, 'doğruluk ≈ 1 cm + 1 ppm·d', R.x + 404, R.y + 354, { size: 11.4, family: 'mono', weight: 600, color: '#eef4fd' });
  D.text(ctx, 'yakınsama: 5–60 s (baz/uyduya göre)', R.x + 404, R.y + 376, { size: 9.6, family: 'mono', color: C.FAINT });
  D.photoCard(ctx, 'img/history/rtk-receiver.webp', R.x + 24, R.y + 408, 168, 82, {
    r: 10, accent: b, stroke: withAlpha(b, 0.35), alignY: 0.45, t, kenBurns: 0.04, badge: 'TRIMBLE R980', tint: 0.1, shadow: false,
  });
  D.text(ctx, 'Trimble R980: çoklu takımyıldız + çift frekans', R.x + 206, R.y + 428, { size: 10, family: 'mono', color: C.DIM });
  D.text(ctx, 'RTK, L1/L2/L5 taşıyıcı fazını birlikte işler.', R.x + 206, R.y + 446, { size: 10, family: 'mono', color: C.DIM });
  D.text(ctx, 'Kaynak: Wikimedia Commons · CC0', R.x + 206, R.y + 466, { size: 9.2, family: 'mono', color: C.FAINT });
  D.text(ctx, 'Ağ RTK (CORS/VRS) tek bazın menzilini ülke ölçeğine yayar.', R.x + 206, R.y + 486, { size: 9.6, family: 'body', color: 'rgba(220,232,247,.62)' });
}

// ---------- Sahne 3: PPP, SBAS ----------
function scene3(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('PPP, SBAS ve Hassas Nokta Konumlama', 'PPP tek alıcıyla küresel cm doğruluğa 10–30 dakikada yakınsar. SBAS ise jeostasyoner uydularla metre altı doğruluk ve bütünlük yayımlar.');

  const L = { x: 44, y: 196, w: 760, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'PPP YAKINSAMA: DESİMETREDEN SANTİMETREYE', a);
  const gx = L.x + 66, gy = L.y + 70, gw = L.w - 110, gh = 270;
  D.line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,.22)', lw: 1.2 });
  const px = (min) => gx + (min / 30) * gw;
  const py = (cm) => gy + gh - (1 - Math.log10(Math.max(0.7, cm) / 0.7) / Math.log10(700)) * gh; // log eksen 0.7 cm..700 cm
  // yakınsama eğrisi: 60 cm → 2 cm
  const conv = (min) => 1.9 + 48 * Math.exp(-min / 4.6) * (1 + 0.08 * Math.sin(min * 1.7));
  const pts = [];
  for (let m = 0; m <= 30; m += 0.5) pts.push([px(m), py(conv(m))]);
  D.polygon(ctx, pts, { stroke: a, lw: 2.8, closed: false });
  const cur = mod(t * 0.1, 1) * 30;
  D.line(ctx, px(cur), gy, px(cur), gy + gh, { color: withAlpha(C.AM, 0.5), lw: 1.4, dash: [4, 4] });
  D.glowDot(ctx, px(cur), py(conv(cur)), 5, '#fff', 12, 1);
  D.tag(ctx, px(cur) + 14, py(conv(cur)) - 22, `${fmt(cur, 1)} dk → ${fmt(conv(cur), 1)} cm`, { color: '#f6f9fd', bg: 'rgba(8,13,24,.92)', border: withAlpha(a, 0.4), size: 9.8, upper: false, padX: 8, padY: 4 });
  [0, 5, 10, 15, 20, 25, 30].forEach((m) => D.text(ctx, `${m} dk`, px(m), gy + gh + 18, { size: 9.4, family: 'mono', color: C.DIM, align: 'center' }));
  [1, 10, 100].forEach((cm) => D.text(ctx, `${cm} cm`, gx - 10, py(cm) + 3, { size: 9.4, family: 'mono', color: C.DIM, align: 'right' }));
  D.text(ctx, 'konum hatası (log)', gx - 8, gy - 12, { size: 10, family: 'mono', color: C.DIM });
  // evreler
  D.tag(ctx, px(2), gy + 30, 'yakınsama: yörünge, saat, troposfer, belirsizlik', { color: b, bg: 'rgba(8,13,24,.86)', border: withAlpha(b, 0.3), size: 9.6, upper: false, padX: 9, padY: 5 });
  D.tag(ctx, px(16), gy + 58, 'kararlı cm çözümü', { color: C.GR, bg: 'rgba(8,13,24,.86)', border: withAlpha(C.GR, 0.32), size: 9.8, upper: false, padX: 9, padY: 5 });
  // alt: PPP bileşenleri
  const comps = [['Hassas yörünge (~2 cm)', C.CY], ['Hassas saat (~0,1 ns)', a], ['Çift frekans iyonosfer', C.GR], ['Troposfer modeli', C.AM]];
  comps.forEach(([lb, col], i) => {
    const x = L.x + 24 + i * 180, y = L.y + 410;
    D.panel(ctx, x, y, 168, 48, { fill: withAlpha(col, 0.055), stroke: withAlpha(col, 0.24), r: 10 });
    D.text(ctx, lb, x + 12, y + 29, { size: 9.6, family: 'mono', weight: 600, color: col });
  });
  D.text(ctx, 'IGS ürünleri: yörünge ve saat düzeltmeleri küresel yayımlanır; tek alıcı bunları indirmek zorundadır.', L.x + 24, L.y + 488, { size: 9.8, family: 'mono', color: C.FAINT });

  // Sağ: SBAS ve karşılaştırma
  const R = { x: 840, y: 196, w: 716, h: 508 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R.x + 22, R.y + 28, 'SBAS (EGNOS/WAAS) VE YÖNTEM KARŞILAŞTIRMASI', b);
  // SBAS görseli
  const sx = R.x + 150, sy = R.y + 152;
  globe(ctx, sx, sy, 72, t, { spin: 0.08, tilt: -0.35, accent: a, accent2: b });
  const gx2 = R.x + 286, gy2 = R.y + 76;
  satIcon(ctx, gx2, gy2 + 18, 12, C.AM, t, 1);
  D.text(ctx, 'GEO uydu (SBAS)', gx2, gy2 - 12, { size: 9.8, family: 'mono', weight: 600, color: C.AM, align: 'center' });
  for (let k = 0; k < 3; k++) {
    const ph = mod(t * 0.4 + k * 0.33, 1);
    ctx.save(); ctx.strokeStyle = withAlpha(C.AM, 0.5 * (1 - ph)); ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(gx2, gy2 + 18, 22 + ph * 90, Math.PI * 0.2, Math.PI * 0.8); ctx.stroke(); ctx.restore();
  }
  D.line(ctx, gx2, gy2 + 36, sx + 20, sy - 14, { color: withAlpha(C.AM, 0.45), lw: 1.5, dash: [5, 5] });
  D.text(ctx, 'bütünlük + düzeltme yayımı', gx2 + 70, gy2 + 98, { size: 9.6, family: 'mono', color: C.AM });
  D.text(ctx, 'EGNOS: Avrupa   ·   WAAS: K. Amerika   ·   GAGAN: Hindistan', R.x + 24, R.y + 250, { size: 9.8, family: 'mono', color: C.DIM });
  // Karşılaştırma tablosu
  const rows = [
    ['YÖNTEM', 'DOĞRULUK', 'ALTYAPI', 'YAKINSAMA'],
    ['DGPS (kod)', '0,5–1 m', 'yerel baz / ağ', 'anında'],
    ['RTK (fixed)', '1 cm + 1 ppm·d', 'baz veya ağ (RTCM)', '5–60 s'],
    ['PPP (klasik)', '2–5 cm', 'küresel IGS ürünleri', '10–30 dk'],
    ['PPP-RTK', '2–5 cm', 'bölgesel düzeltme', 'saniyeler'],
    ['SBAS', '1–3 m', 'GEO uydu (ücretsiz)', 'anında'],
  ];
  const tx = R.x + 22, ty = R.y + 280, cw = [128, 140, 190, 130];
  rows.forEach((row, ri) => {
    let xx = tx;
    row.forEach((cell, ci) => {
      D.text(ctx, cell, xx, ty + ri * 32, { size: ri === 0 ? 9.2 : 10.2, family: 'mono', weight: ri === 0 ? 600 : ci === 0 ? 600 : 500, color: ri === 0 ? C.DIM : ci === 0 ? '#f4f8fd' : ci === 1 ? C.GR : 'rgba(222,234,248,.78)' });
      xx += cw[ci];
    });
    if (ri < rows.length - 1) D.line(ctx, tx, ty + ri * 32 + 12, R.x + R.w - 24, ty + ri * 32 + 12, { color: 'rgba(255,255,255,.06)', lw: 1 });
  });
  D.panel(ctx, R.x + 22, R.y + 462, R.w - 44, 30, { fill: withAlpha(b, 0.06), stroke: withAlpha(b, 0.22), r: 9 });
  D.text(ctx, 'SBAS havacılıkta yaklaşma prosedürlerini (LPV) destekler; bütünlük riski garanti eder.', R.x + 36, R.y + 481, { size: 9.6, family: 'mono', color: '#eef4fd' });
}

// ---------- Sahne 4: Çoklu Takımyıldız, L5, Bütünlük ----------
function scene4(E) {
  const { ctx, t, u, accent: a, accent2: b } = E;
  E.header('Çoklu Takımyıldız, L5 ve Bütünlük', 'GPS, Galileo, GLONASS ve BeiDou birlikte 30–40+ uydu görünür kılar. L5 çoklu yolu azaltır; RAIM/ARAIM ve INS desteği karıştırma ile aldatmaya karşı güvenilirliği sağlar.');

  const L = { x: 44, y: 196, w: 620, h: 508 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, L.x + 22, L.y + 28, 'ÇOKLU TAKIMYILDIZ GÖKYÜZÜ (35 UYDU)', a);
  const cx = L.x + 310, cy = L.y + 264, R = 168;
  ctx.save();
  [0, 30, 60].forEach((el) => { ctx.strokeStyle = D.withAlpha(b, el === 0 ? 0.4 : 0.16); ctx.lineWidth = el === 0 ? 1.6 : 1.1; ctx.beginPath(); ctx.arc(cx, cy, R * (1 - el / 95), 0, TAU); ctx.stroke(); });
  ctx.strokeStyle = 'rgba(255,255,255,.09)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy); ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R); ctx.stroke();
  ctx.restore();
  ['K', 'D', 'G', 'B'].forEach((lb, i) => {
    const an = (i * Math.PI) / 2;
    D.text(ctx, lb, cx + Math.sin(an) * (R + 16), cy - Math.cos(an) * (R + 16), { size: 11, family: 'mono', weight: 600, color: i === 0 ? a : 'rgba(222,234,248,.6)', align: 'center' });
  });
  const fams = [
    { n: 'GPS', col: C.CY, count: 10, seed: 1 },
    { n: 'Galileo', col: a, count: 9, seed: 2 },
    { n: 'GLONASS', col: C.AM, count: 8, seed: 3 },
    { n: 'BeiDou', col: C.GR, count: 8, seed: 4 },
  ];
  fams.forEach((f, fi) => {
    for (let i = 0; i < f.count; i++) {
      const az = (rand(f.seed * 31 + i * 7.3) * 360 + 4 * Math.sin(t * 0.18 + i)) % 360;
      const el = 16 + rand(f.seed * 17 + i * 3.1) * 68 + 2 * Math.cos(t * 0.22 + i * 1.2);
      const r = R * (1 - el / 95);
      const sx = cx + Math.sin(az * D2R) * r, sy = cy - Math.cos(az * D2R) * r;
      D.circle(ctx, sx, sy, 4.2, { fill: f.col, alpha: 0.9 });
      if (i < 2) D.circle(ctx, sx, sy, 8, { stroke: withAlpha(f.col, 0.35 + 0.25 * Math.sin(t * 2.2 + i)), lw: 1.2 });
    }
  });
  D.circle(ctx, cx, cy, 8, { fill: 'rgba(192,132,252,.3)', stroke: a, lw: 1.8 });
  // efsane
  fams.forEach((f, i) => {
    const x = L.x + 24 + (i % 2) * 150, y = L.y + 446 + Math.floor(i / 2) * 24;
    D.circle(ctx, x, y - 4, 4.2, { fill: f.col });
    D.text(ctx, `${f.n} (${f.count})`, x + 12, y, { size: 10, family: 'mono', weight: 600, color: 'rgba(226,238,252,.8)' });
  });
  D.text(ctx, 'kentsel kanyon + açık gökyüzü', L.x + L.w - 24, L.y + 466, { size: 9.6, family: 'mono', color: C.FAINT, align: 'right' });
  D.text(ctx, '10+10 uydu görünür: iyi geometri olasılığı artar', L.x + L.w - 24, L.y + 486, { size: 9.6, family: 'mono', color: C.FAINT, align: 'right' });

  // Sağ: avantajlar, L5, bütünlük
  const R2 = { x: 680, y: 196, w: 876, h: 508 };
  D.panel(ctx, R2.x, R2.y, R2.w, R2.h, { fill: 'rgba(5,10,20,0.6)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  panelTitle(ctx, R2.x + 22, R2.y + 28, 'ÇOKLU TAKIMYILDIZ + L5 + BÜTÜNLÜK İZLEME', b);
  // DOP karşılaştırma
  D.panel(ctx, R2.x + 22, R2.y + 50, 408, 152, { fill: 'rgba(255,255,255,.03)', stroke: 'rgba(255,255,255,.075)', r: 13 });
  D.text(ctx, 'DOP İYİLEŞMESİ (TİPİK)', R2.x + 38, R2.y + 74, { size: 9.6, family: 'mono', weight: 600, color: b, ls: 0.5 });
  const dopRows = [['GPS tek başına', 1.9, C.CY], ['GPS + Galileo', 1.35, a], ['Dört takımyıldız', 1.05, C.GR]];
  dopRows.forEach(([lb, v, col], i) => {
    const y = R2.y + 92 + i * 34;
    D.text(ctx, lb, R2.x + 38, y + 14, { size: 10.4, family: 'mono', color: C.DIM });
    D.roundRect(ctx, R2.x + 176, y + 1, 190, 14, 7); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill();
    D.roundRect(ctx, R2.x + 176, y + 1, 190 * D.clamp(v / 2.2, 0.05, 1), 14, 7); ctx.fillStyle = col; ctx.fill();
    D.text(ctx, `HDOP ${fmt(v, 2)}`, R2.x + 376, y + 14, { size: 10.4, family: 'mono', weight: 600, color: col });
  });
  // L5 kartı
  D.panel(ctx, R2.x + 446, R2.y + 50, R2.w - 470, 152, { fill: withAlpha(C.GR, 0.05), stroke: withAlpha(C.GR, 0.22), r: 13 });
  D.text(ctx, 'L5 (1176,45 MHz) NEDEN ÖNEMLİ?', R2.x + 462, R2.y + 74, { size: 9.6, family: 'mono', weight: 600, color: C.GR, ls: 0.45 });
  const l5 = ['Daha yüksek güç (+6 dB) ve geniş bant → daha az çoklu yol', 'Çift frekans iyonosferi doğrudan yok eder', 'Galileo E5a ile uyumlu → ortak alıcı mimarisi', 'Kentsel kanyon ve ağaç altında çözüm sürekliliği'];
  l5.forEach((s, i) => {
    const y = R2.y + 98 + i * 23;
    D.circle(ctx, R2.x + 468, y - 4, 3, { fill: C.GR });
    D.text(ctx, s, R2.x + 480, y, { size: 9.8, family: 'mono', color: 'rgba(222,234,248,.78)' });
  });
  // Bütünlük: RAIM / ARAIM
  D.panel(ctx, R2.x + 22, R2.y + 216, R2.w - 44, 156, { fill: 'rgba(255,255,255,.025)', stroke: 'rgba(255,255,255,.07)', r: 13 });
  D.text(ctx, 'BÜTÜNLÜK: BOZUK UYDUYU VE SALDIRIYI YAKALAMAK', R2.x + 38, R2.y + 240, { size: 9.8, family: 'mono', weight: 600, color: a, ls: 0.5 });
  const mon = [['RAIM', 'Alıcı içi tutarlılık: fazla uyduyla artık izleme', C.CY], ['ARAIM', 'Çoklu takımyıldız + hata sınırı (protection level)', C.GR], ['FDE', 'Bozuk uyduyu dışla (fault detection & exclusion)', C.AM], ['Jamming / Spoofing', 'INS + çoklu frekans + açı anteni + şifreli sinyal', C.RED]];
  mon.forEach(([h, s, col], i) => {
    const x = R2.x + 34 + (i % 2) * 408, y = R2.y + 262 + Math.floor(i / 2) * 50;
    D.circle(ctx, x + 8, y + 12, 6, { fill: withAlpha(col, 0.25), stroke: col, lw: 1.4 });
    D.text(ctx, h, x + 24, y + 12, { size: 10.4, family: 'mono', weight: 600, color: col });
    D.text(ctx, s, x + 24, y + 30, { size: 9.4, family: 'mono', color: C.DIM });
  });
  // alt satır
  D.photoCard(ctx, 'img/history/gnss-antenna.webp', R2.x + 24, R2.y + 388, 256, 100, {
    r: 11, accent: b, stroke: withAlpha(b, 0.35), alignY: 0.45, t, kenBurns: 0.035, badge: 'GNSS ANTENİ', tint: 0.1, shadow: false,
  });
  D.text(ctx, 'Günümüz alıcıları tek çipte 4 takımyıldız,', R2.x + 302, R2.y + 412, { size: 10.4, family: 'body', color: 'rgba(220,232,247,.72)' });
  D.text(ctx, 'çift frekans ve bütünlük izleme çalıştırır.', R2.x + 302, R2.y + 432, { size: 10.4, family: 'body', color: 'rgba(220,232,247,.72)' });
  D.text(ctx, 'Yeni nesil: LEO PNT + kuantum sensörler.', R2.x + 302, R2.y + 458, { size: 10, family: 'mono', weight: 600, color: a });
  D.text(ctx, 'Kaynak: Wikimedia Commons · Karlbrix · CC BY-SA 4.0', R2.x + 24, R2.y + 496, { size: 9, family: 'mono', color: C.FAINT });
}

export function renderCh07(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
