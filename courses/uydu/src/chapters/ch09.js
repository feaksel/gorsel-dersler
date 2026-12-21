// Bölüm 09 — Yörünge ve Geçiş Tahmini (4 sahne)
import * as D from '../engine/draw.js';
import * as O from '../engine/orbit.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// Dairesel yörünge yer izi (alt km, eğim i, RAAN Ω, faz u0)
function groundPoint(tSec, altKm, incDeg, raanDeg, u0) {
  const r = O.RE + altKm;
  const n = Math.sqrt(O.MU / (r * r * r));
  const u = u0 + n * tSec;
  const inc = incDeg * O.DEG, raan = raanDeg * O.DEG;
  const sinLat = Math.sin(inc) * Math.sin(u);
  const lat = Math.asin(clamp(sinLat, -1, 1));
  let lonECI = Math.atan2(Math.cos(inc) * Math.sin(u), Math.cos(u));
  const lon = lonECI + raan - O.OMEGA_E * tSec;
  // normalize
  const lonD = ((lon * 180 / Math.PI + 180) % 360 + 360) % 360 - 180;
  return { lat: lat * 180 / Math.PI, lon: lonD };
}

// --- s1 TLE / SGP4 -----------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('TLE ve SGP4: Yörüngeyi İndirmek', 'İki satırlık eleman kümesi SGP4 ile ileriye taşınır; yer izi ve gündüz/gece sınırı canlı çizilir.');
  const L = { x: 70, y: 186, w: 820, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.84)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'YER İZİ · 550 km · i = 53° · Ω = 30° (DAİRESEL MODEL)', L.x + 24, L.y + 30, { size: 10.4, family: 'mono', weight: 600, color: b, ls: 1.0 });
  const mapX = L.x + 26, mapY = L.y + 54, mapW = L.w - 52, mapH = 340;
  // Gündüz/gece sınırı canlı hareket eder (subsolar boylam)
  const subLon = -40 + mod(t * 4, 360) - 180;
  O.drawWorldMap(ctx, mapX, mapY, mapW, mapH, { subsolarLon: ((subLon + 180) % 360 + 360) % 360 - 180, declDeg: 12, accent: b });
  // Yer izi (2 tur)
  const period = O.orbitPeriod(O.RE + 550);
  const t0 = t * 40;
  const trackPts = [];
  for (let i = 0; i <= 260; i++) {
    const tau = lerp(-period * 0.9, period * 1.1, i / 260);
    const gp = groundPoint(t0 + tau, 550, 53, 30, 0.4);
    trackPts.push(O.mapXY(gp.lat, gp.lon, mapX, mapY, mapW, mapH));
  }
  // Kesintisiz parçalar çiz (antimeridyen atlamasını bastır)
  ctx.save();
  ctx.beginPath(); ctx.rect(mapX, mapY, mapW, mapH); ctx.clip();
  ctx.strokeStyle = withAlpha(a, 0.85); ctx.lineWidth = 2.4; ctx.lineJoin = 'round';
  let prev = null;
  for (const pt of trackPts) {
    if (!prev || Math.abs(pt[0] - prev[0]) > mapW * 0.5) ctx.moveTo(pt[0], pt[1]); else ctx.lineTo(pt[0], pt[1]);
    prev = pt;
  }
  ctx.stroke();
  // Geçmiş iz (daha soluk)
  prev = null; ctx.strokeStyle = withAlpha(a, 0.25); ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let i = 0; i <= 130; i++) {
    const tau = lerp(-period * 2.1, -period * 0.9, i / 130);
    const gp = groundPoint(t0 + tau, 550, 53, 30, 0.4);
    const pt = O.mapXY(gp.lat, gp.lon, mapX, mapY, mapW, mapH);
    if (!prev || Math.abs(pt[0] - prev[0]) > mapW * 0.5) ctx.moveTo(pt[0], pt[1]); else ctx.lineTo(pt[0], pt[1]);
    prev = pt;
  }
  ctx.stroke();
  // Uydu alt noktası
  const gpNow = groundPoint(t0, 550, 53, 30, 0.4);
  const [sx, sy] = O.mapXY(gpNow.lat, gpNow.lon, mapX, mapY, mapW, mapH);
  D.circle(ctx, sx, sy, 14 + 3 * Math.sin(t * 4), { stroke: withAlpha(b, 0.45), lw: 1.4 });
  D.glowDot(ctx, sx, sy, 5.2, b, 16, 1);
  D.tag(ctx, sx, sy - 28, 'UYDU', { color: '#06131c', bg: b, size: 9.8, weight: 700, upper: true, align: 'center' });
  // İstanbul istasyonu ve görünürlük dairesi
  const [ix, iy] = O.mapXY(41.0, 29.0, mapX, mapY, mapW, mapH);
  const visR = ((O.passGeometry(550, 0).psi * 180 / Math.PI) / 360) * mapW;
  D.circle(ctx, ix, iy, visR, { stroke: withAlpha('#f6b64e', 0.35), lw: 1.2, dash: [3, 5], fill: 'rgba(246,182,78,0.05)' });
  D.circle(ctx, ix, iy, 5, { fill: '#f6b64e', stroke: '#07101a', lw: 1.3 });
  D.text(ctx, 'İstanbul', ix + 9, iy - 7, { size: 10.2, family: 'mono', weight: 600, color: '#f6b64e' });
  D.text(ctx, 'kapsama yarıçapı ≈ 2 557 km (el 0°)', mapX + 10, mapY + mapH - 12, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.62)' });
  D.text(ctx, 'gündüz / gece sınırı canlı', mapX + mapW - 10, mapY + mapH - 12, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.58)', align: 'right' });
  ctx.restore();

  // TLE metin paneli
  D.panel(ctx, L.x + 24, L.y + 414, L.w - 48, 108, { fill: 'rgba(4,8,16,0.62)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
  D.text(ctx, 'ÖRNEK TLE · KAMUYA AÇIK ELEMAN KÜMESİ (BİÇİM)', L.x + 40, L.y + 438, { size: 9.4, family: 'mono', weight: 600, color: b, ls: 0.8 });
  const l1 = '1 25544U 98067A   24001.50000000  .00016717  00000-0  10270-3 0  9005';
  const l2 = '2 25544  51.6400 208.9163 0006317  69.9862  25.2906 15.49508651  1234';
  D.text(ctx, l1, L.x + 40, L.y + 466, { size: 10.4, family: 'mono', color: 'rgba(226,238,252,0.8)' });
  D.text(ctx, l2, L.x + 40, L.y + 490, { size: 10.4, family: 'mono', color: 'rgba(226,238,252,0.8)' });
  D.text(ctx, 'ortalama hareket n = 15,495 devir/gün → T = 1 440 / 15,495 = 92,93 dk', L.x + 40, L.y + 512, { size: 9.8, family: 'mono', color: withAlpha(b, 0.76) });

  // Sağ panel: canlı değerler
  const P = { x: 920, y: 178, w: 620, h: 562 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 22 });
  D.text(ctx, 'SGP4 YAYILIMI · CANLI ALT NOKTA', P.x + 26, P.y + 34, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const rows = [
    ['Enlem (alt nokta)', `${gpNow.lat >= 0 ? 'K' : 'G'} ${Math.abs(gpNow.lat).toFixed(2)}°`],
    ['Boylam (alt nokta)', `${gpNow.lon >= 0 ? 'D' : 'B'} ${Math.abs(gpNow.lon).toFixed(2)}°`],
    ['İrtifa', '550 km (dairesel model)'],
    ['Eğim i', '53,0° · LEO'],
    ['Periyot T', '95,6 dk'],
    ['Yer izi enlem aralığı', '±53,0°'],
  ];
  rows.forEach((r, i) => {
    const yy = P.y + 58 + i * 50;
    D.panel(ctx, P.x + 24, yy, P.w - 48, 42, { fill: 'rgba(255,255,255,0.028)', stroke: 'rgba(255,255,255,0.06)', r: 10 });
    D.text(ctx, r[0], P.x + 40, yy + 26, { size: 11.6, family: 'mono', color: 'rgba(212,226,246,0.66)' });
    D.text(ctx, r[1], P.x + P.w - 40, yy + 26, { size: 12.8, family: 'mono', weight: 600, color: '#f4f8fd', align: 'right' });
  });
  // SGP4 akış diyagramı
  D.panel(ctx, P.x + 24, P.y + 372, P.w - 48, 162, { fill: 'rgba(108,140,255,0.07)', stroke: withAlpha(a, 0.26), r: 14 });
  D.text(ctx, 'TLE → SGP4 → ECI → ECEF → AZ/EL', P.x + 42, P.y + 402, { size: 13.5, family: 'mono', weight: 600, color: '#f4f8fd' });
  const flow = [
    ['TLE elemanları', 'ortalama hareket, i, Ω, e, ω, M'],
    ['SGP4 yayılımı', 'J2 basıklık + sürükleme terimleri'],
    ['Yer sabit çerçeve', 'Greenwich dönüşü + kutup hareketi'],
    ['İstasyon geometrisi', 'azimut, elevasyon, eğik menzil'],
  ];
  flow.forEach((f, i) => {
    const yy = P.y + 432 + i * 25;
    D.circle(ctx, P.x + 48, yy - 4, 3.4, { fill: i === 0 ? b : a, alpha: 0.6 + 0.4 * Math.sin(t * 2 + i) });
    D.text(ctx, f[0], P.x + 60, yy, { size: 10.8, family: 'mono', weight: 600, color: 'rgba(232,242,254,0.86)' });
    D.text(ctx, f[1], P.x + P.w - 42, yy, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  });
  D.text(ctx, 'TLE eskiyince hata büyür: güneş etkinliği yüksekse birkaç günde onlarca km', P.x + 26, P.y + 552, { size: 10, family: 'mono', color: 'rgba(255,180,150,0.72)' });
}

// --- s2 Geçiş geometrisi -----------------------------------------------------
function passWindow(alt, elMax, maskDeg = 0) {
  let tA = -2200, tB = 2200;
  for (let i = 0; i < 900; i++) { const tau = -2200 + i * 5; if (O.passState(tau, alt, elMax).el >= maskDeg) { tA = tau; break; } }
  for (let i = 899; i >= 0; i--) { const tau = -2200 + i * 5; if (O.passState(tau, alt, elMax).el >= maskDeg) { tB = tau; break; } }
  return { tA, tB };
}

function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Geçiş Geometrisi: AOS, TCA, LOS', 'Ufuk çizgisi görünürlüğü belirler; TCA’da elevasyon en yüksek, eğik menzil en kısadır.');
  const alt = 550, elMax = 62, mask = 10;
  const { tA, tB } = passWindow(alt, elMax, mask);
  // Sol: yandan geometri
  const L = { x: 70, y: 186, w: 760, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.82)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'YANDAN GEÇİŞ GEOMETRİSİ · 550 km · el_max = 62°', L.x + 24, L.y + 30, { size: 10.4, family: 'mono', weight: 600, color: b, ls: 1.0 });
  const stx = L.x + 420, sty = L.y + 422;
  // Dünya yüzeyi
  ctx.save();
  ctx.beginPath(); ctx.ellipse(stx, sty + 330, 520, 340, 0, Math.PI, TAU); ctx.closePath();
  const eg = ctx.createLinearGradient(0, sty - 10, 0, sty + 80);
  eg.addColorStop(0, 'rgba(36,84,130,0.85)'); eg.addColorStop(1, 'rgba(8,20,36,0.9)');
  ctx.fillStyle = eg; ctx.fill();
  ctx.strokeStyle = withAlpha(b, 0.5); ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
  D.text(ctx, 'Dünya', stx, sty + 54, { size: 11, family: 'mono', color: withAlpha(b, 0.7), align: 'center' });
  // İstasyon
  D.line(ctx, stx, sty, stx, sty - 46, { color: 'rgba(230,240,255,0.6)', lw: 2.4 });
  O.drawDish(ctx, stx, sty - 30, 0.78, { color: '#f6b64e', color2: b, rot: -0.6 });
  D.text(ctx, 'yer istasyonu', stx, sty + 20, { size: 10.4, family: 'mono', weight: 600, color: '#f6b64e', align: 'center' });
  // Geçiş noktalarını ekrana yerleştir: yatay = sz, düşey = dx (yukarı)
  const maxSz = Math.max(...[0, 1, 2, 3, 4].map((k) => Math.abs(O.passState(tA + (tB - tA) * k / 4, alt, elMax).sz)));
  const scaleX = 250 / Math.max(1, maxSz), scaleY = 0.42;
  const proj = (tau) => { const st = O.passState(tau, alt, elMax); return [stx + st.sz * scaleX, sty - 30 - Math.max(0, st.x, 0) * 0 + 0, st, stx + st.sz * scaleX, sty - 30 - (st.sy * 0.0) - (st.rho * Math.sin(st.el * Math.PI / 180)) * scaleY - 12]; };
  // daha güvenilir: yerel yükseklik = dx (km), yatay = sz (km)
  const proj2 = (tau) => {
    const st = O.passState(tau, alt, elMax);
    const sx0 = L.x + 420, sy0 = L.y + 422;
    const x = sx0 + st.sz * scaleX;
    const y = sy0 - 30 - Math.max(0, st.rho * Math.sin(st.el * Math.PI / 180)) * 0.54;
    return { x, y, st };
  };
  // Yörünge yayı (görünür kısım)
  const arc = [];
  for (let i = 0; i <= 80; i++) { const tau = lerp(tA, tB, i / 80); arc.push([proj2(tau).x, proj2(tau).y]); }
  D.polygon(ctx, arc, { fill: null, closed: false, stroke: withAlpha(a, 0.32), lw: 1.6, dash: [4, 6] });
  // Görünürlük konisi (10° maske)
  const sA = proj2(tA), sB = proj2(tB), sT = proj2(0);
  D.line(ctx, stx, sty - 30, sA.x, sA.y, { color: withAlpha(b, 0.32), lw: 1.3, dash: [4, 5] });
  D.line(ctx, stx, sty - 30, sB.x, sB.y, { color: withAlpha(b, 0.32), lw: 1.3, dash: [4, 5] });
  D.polygon(ctx, [[stx, sty - 30], [sA.x, sA.y], [sB.x, sB.y]], { fill: 'rgba(90,215,232,0.05)', stroke: null });
  // AOS / TCA / LOS
  [[sA, 'AOS', b], [sT, 'TCA', '#6ee7a8'], [sB, 'LOS', b]].forEach(([pt, l, col]) => {
    D.circle(ctx, pt.x, pt.y, 5.5, { fill: col, stroke: '#07101a', lw: 1.5 });
    D.text(ctx, l, pt.x + (l === 'LOS' ? -12 : 12), pt.y + (l === 'TCA' ? -16 : 4), { size: 10.8, family: 'mono', weight: 700, color: col, align: l === 'LOS' ? 'right' : 'left' });
  });
  // Canlı uydu
  const tauNow = lerp(tA, tB, mod(t / 9, 1));
  const pNow = proj2(tauNow);
  O.drawSat(ctx, pNow.x, pNow.y, 0.6, { color: '#fff', color2: b, rot: 0.4, t });
  D.line(ctx, stx, sty - 30, pNow.x, pNow.y, { color: withAlpha('#f6b64e', 0.75), lw: 2 });
  D.glowDot(ctx, pNow.x, pNow.y, 4, '#f6b64e', 10, 0.8);
  D.text(ctx, `ρ = ${pNow.st.rho.toFixed(0)} km`, (stx + pNow.x) / 2 + 10, (sty - 30 + pNow.y) / 2 - 8, { size: 10.2, family: 'mono', weight: 600, color: '#f6b64e' });
  D.text(ctx, `el = ${pNow.st.el.toFixed(1)}°`, stx + 24, sty - 76, { size: 10.4, family: 'mono', weight: 600, color: b });
  D.text(ctx, `maske: ${mask}° · geçiş süresi ≈ ${((tB - tA) / 60).toFixed(1)} dk`, L.x + 24, L.y + 512, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.62)' });

  // Sağ panel: elevasyon grafiği
  const P = { x: 856, y: 178, w: 684, h: 562 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 22 });
  D.text(ctx, 'ELEVASYON – ZAMAN PROFİLİ', P.x + 26, P.y + 34, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const gx = P.x + 68, gy = P.y + 68, gw = P.w - 104, gh = 214;
  D.panel(ctx, gx - 40, gy - 14, gw + 56, gh + 56, { fill: 'rgba(4,8,16,0.5)', stroke: 'rgba(255,255,255,0.06)', r: 14 });
  [0, 20, 40, 60, 80].forEach((el) => {
    const yy = gy + gh - (el / 80) * gh;
    D.line(ctx, gx, yy, gx + gw, yy, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    D.text(ctx, `${el}°`, gx - 8, yy, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.46)', align: 'right', baseline: 'middle' });
  });
  // maske çizgisi
  const my = gy + gh - (mask / 80) * gh;
  D.line(ctx, gx, my, gx + gw, my, { color: 'rgba(255,155,106,0.55)', lw: 1.2, dash: [5, 5] });
  D.text(ctx, `maske ${mask}°`, gx + gw, my - 7, { size: 9.2, family: 'mono', color: '#ffb18c', align: 'right' });
  const xOf = (tau) => gx + ((tau - tA) / (tB - tA)) * gw;
  const pts = [];
  for (let i = 0; i <= 100; i++) { const tau = lerp(tA, tB, i / 100); const st = O.passState(tau, alt, elMax); pts.push([xOf(tau), gy + gh - (Math.max(mask, st.el) / 80) * gh]); }
  D.polygon(ctx, pts, { fill: 'rgba(90,215,232,0.08)', stroke: b, lw: 2.8, closed: false });
  // TCA
  D.line(ctx, xOf(0), gy, xOf(0), gy + gh, { color: withAlpha('#6ee7a8', 0.5), lw: 1.3, dash: [4, 5] });
  D.text(ctx, `TCA · ${sT.st.el.toFixed(1)}° · ρ ${sT.st.rho.toFixed(0)} km`, xOf(0), gy + 14, { size: 10.2, family: 'mono', weight: 600, color: '#6ee7a8', align: 'center' });
  D.text(ctx, `AOS ${(tA / 60).toFixed(1)} dk`, gx, gy + gh + 20, { size: 9.8, family: 'mono', color: b });
  D.text(ctx, `LOS ${(tB / 60).toFixed(1)} dk`, gx + gw, gy + gh + 20, { size: 9.8, family: 'mono', color: b, align: 'right' });
  const nx = xOf(tauNow), ny = gy + gh - (Math.max(mask, pNow.st.el) / 80) * gh;
  D.glowDot(ctx, nx, ny, 4.6, a, 12, 1);
  // Sayısal kartlar
  const stats = [
    ['Azami elevasyon', `${sT.st.el.toFixed(1)}°`],
    ['En kısa menzil ρ_min', `${sT.st.rho.toFixed(0)} km`],
    ['Geçiş süresi', `${((tB - tA) / 60).toFixed(1)} dk`],
    ['Ufuk merkez açısı ψ', `${(O.passGeometry(alt, 0).psi * 180 / Math.PI).toFixed(1)}°`],
    ['AOS azimutu', `${sA.st.az.toFixed(0)}°`],
    ['LOS azimutu', `${sB.st.az.toFixed(0)}°`],
  ];
  stats.forEach((st, i) => {
    const xx = P.x + 26 + (i % 3) * 218, yy = P.y + 378 + Math.floor(i / 3) * 64;
    D.panel(ctx, xx, yy, 202, 52, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.07)', r: 10 });
    D.text(ctx, st[0], xx + 12, yy + 18, { size: 9, family: 'mono', color: 'rgba(202,220,244,0.55)', ls: 0.3 });
    D.text(ctx, st[1], xx + 12, yy + 41, { size: 16.5, family: 'display', weight: 600, color: '#f5f9fe' });
  });
  D.text(ctx, 'Geometri: ρ = √(r² − R⊕²cos²θ) − R⊕sinθ ;  ψ = arccos((R⊕/r)cosθ) − θ', P.x + 26, P.y + 514, { size: 10.6, family: 'mono', color: b });
  D.text(ctx, 'Yükselen elevasyon maskesi geçişi kısaltır ama atmosferik gürültüyü azaltır.', P.x + 26, P.y + 538, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.55)' });
}

// --- s3 Doppler --------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Doppler Eğrisi: Yaklaşan ve Uzaklaşan Uydu', 'f_D = −(v_r/c)·f_c: yaklaşırken frekans artar, TCA’da sıfırlanır, uzaklaşırken düşer.');
  const alt = 550, elMax = 45, mask = 5;
  const { tA, tB } = passWindow(alt, elMax, mask);
  // Sol: geometri + radyal hız
  const L = { x: 70, y: 186, w: 700, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.82)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'RADYAL HIZ VE DALGA BOYU SIKIŞMASI', L.x + 24, L.y + 30, { size: 10.4, family: 'mono', weight: 600, color: b, ls: 1.0 });
  const stx = L.x + 360, sty = L.y + 414;
  ctx.save();
  ctx.beginPath(); ctx.ellipse(stx, sty + 300, 430, 310, 0, Math.PI, TAU); ctx.closePath();
  ctx.fillStyle = 'rgba(20,52,86,0.75)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.45); ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
  O.drawDish(ctx, stx, sty - 20, 1.05, { color: '#f6b64e', color2: b, rot: -0.7 });
  D.text(ctx, 'yer istasyonu', stx, sty + 34, { size: 10.2, family: 'mono', weight: 600, color: '#f6b64e', align: 'center' });
  const maxSz = Math.max(...[0, 1, 2, 3, 4].map((k) => Math.abs(O.passState(tA + (tB - tA) * k / 4, alt, elMax).sz)));
  const scaleX = 230 / Math.max(1, maxSz);
  const proj = (tau) => {
    const st = O.passState(tau, alt, elMax);
    return { x: stx + st.sz * scaleX, y: sty - 20 - Math.max(0, st.rho * Math.sin(st.el * Math.PI / 180)) * 0.58, st };
  };
  const arc = [];
  for (let i = 0; i <= 80; i++) { const p = proj(lerp(tA, tB, i / 80)); arc.push([p.x, p.y]); }
  D.polygon(ctx, arc, { fill: null, closed: false, stroke: withAlpha(a, 0.3), lw: 1.6, dash: [4, 6] });
  const tauNow = lerp(tA, tB, mod(t / 10, 1));
  const pNow = proj(tauNow);
  // LOS vektörü ve radyal hız oku
  const dirX = pNow.x - stx, dirY = pNow.y - (sty - 20);
  const dLen = Math.hypot(dirX, dirY) || 1;
  D.line(ctx, stx, sty - 20, pNow.x, pNow.y, { color: withAlpha('#f6b64e', 0.65), lw: 2 });
  // radyal hız işareti: vr > 0 uzaklaşıyor (ok yerden uyduya), vr < 0 yaklaşıyor (ok uyduya doğru ters)
  const vr = pNow.st.vr;
  const arrowLen = clamp(Math.abs(vr) * 18, 12, 66);
  const sgn = vr >= 0 ? 1 : -1; // merkezden uyduya doğru pozitif
  if (Math.abs(vr) > 0.3) {
    D.arrow(ctx, pNow.x - (dirX / dLen) * 16 * sgn, pNow.y - (dirY / dLen) * 16 * sgn, pNow.x + (dirX / dLen) * arrowLen * sgn * 0.9, pNow.y + (dirY / dLen) * arrowLen * sgn * 0.9, { color: vr >= 0 ? '#ff9b6a' : b, lw: 2.6, head: 8 });
  }
  D.tag(ctx, pNow.x, pNow.y - 32, `v_r ${vr >= 0 ? '+' : ''}${vr.toFixed(2)} km/s`, { color: '#eef5ff', bg: 'rgba(8,13,24,0.92)', border: withAlpha(vr >= 0 ? '#ff9b6a' : b, 0.45), size: 10.4, upper: false, align: 'center' });
  O.drawSat(ctx, pNow.x, pNow.y, 0.58, { color: '#fff', color2: b, rot: 0.3, t });
  // Dalga cepheleri (yaklaşırken sıkışır, uzaklaşırken gerilir)
  const stWave = pNow.st;
  const comp = clamp(-stWave.vr / 7.5, -1, 1);
  for (let k = 0; k < 5; k++) {
    const d = 22 + k * (16 + comp * 6);
    D.circle(ctx, pNow.x, pNow.y, d, { stroke: withAlpha(comp < 0 ? b : '#ff9b6a', 0.3 * (1 - k / 7)), lw: 1.4 });
  }
  D.text(ctx, 'halkalar sıkışıyorsa yaklaşıyor, açılıyorsa uzaklaşıyor', L.x + 24, L.y + 510, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.62)' });

  // Sağ: iki Doppler eğrisi (437 MHz ve 12 GHz)
  const P = { x: 796, y: 178, w: 744, h: 562 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 22 });
  D.text(ctx, 'DOPPLER KAYMASI f_D(t) · 550 km · el_max 45°', P.x + 26, P.y + 34, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const gx = P.x + 78, gw = P.w - 118;
  const xOf = (tau) => gx + ((tau - tA) / (tB - tA)) * gw;
  const makeChart = (yTop, title, fcHz, col) => {
    const gh = 140;
    D.panel(ctx, gx - 50, yTop - 26, gw + 76, gh + 64, { fill: 'rgba(4,8,16,0.5)', stroke: 'rgba(255,255,255,0.06)', r: 14 });
    D.text(ctx, title, gx, yTop - 6, { size: 9.8, family: 'mono', weight: 600, color: col, ls: 0.6 });
    // max kayma
    let maxD = 1;
    for (let i = 0; i <= 100; i++) { const st = O.passState(lerp(tA, tB, i / 100), alt, elMax); maxD = Math.max(maxD, Math.abs(-st.vr / O.C_LIGHT * fcHz)); }
    const yMid = yTop + gh / 2;
    D.line(ctx, gx, yMid, gx + gw, yMid, { color: 'rgba(255,255,255,0.14)', lw: 1 });
    D.text(ctx, '0', gx - 8, yMid, { size: 9, family: 'mono', color: 'rgba(206,222,244,0.45)', align: 'right', baseline: 'middle' });
    const pts = [];
    for (let i = 0; i <= 100; i++) { const tau = lerp(tA, tB, i / 100); const st = O.passState(tau, alt, elMax); const fd = -st.vr / O.C_LIGHT * fcHz; pts.push([xOf(tau), yMid - (fd / maxD) * (gh / 2 - 8)]); }
    D.polygon(ctx, pts, { fill: null, closed: false, stroke: col, lw: 2.8 });
    // eksen etiketleri
    D.text(ctx, `+${maxD >= 1000 ? (maxD / 1000).toFixed(1) + ' kHz' : maxD.toFixed(1) + ' Hz'}`.replace('.', ','), gx - 8, yTop + 10, { size: 9, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right' });
    D.text(ctx, `−${maxD >= 1000 ? (maxD / 1000).toFixed(1) + ' kHz' : maxD.toFixed(1) + ' Hz'}`.replace('.', ','), gx - 8, yTop + gh - 4, { size: 9, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right' });
    D.text(ctx, `AOS ${(tA / 60).toFixed(1)} dk`, gx, yTop + gh + 18, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.46)' });
    D.text(ctx, 'TCA', xOf(0), yTop + gh + 18, { size: 9.2, family: 'mono', color: 'rgba(110,231,168,0.8)', align: 'center' });
    D.text(ctx, `LOS ${(tB / 60).toFixed(1)} dk`, gx + gw, yTop + gh + 18, { size: 9.2, family: 'mono', color: 'rgba(206,222,244,0.46)', align: 'right' });
    const fdNow = -stNowVr / O.C_LIGHT * fcHz;
    const nx = xOf(tauNow), ny = yMid - (fdNow / maxD) * (gh / 2 - 8);
    D.line(ctx, xOf(0), yTop, xOf(0), yTop + gh, { color: 'rgba(110,231,168,0.3)', lw: 1, dash: [3, 4] });
    D.glowDot(ctx, nx, ny, 4.4, '#fff', 10, 1);
    return { maxD, fdNow };
  };
  const stNowVr = pNow.st.vr;
  const c1 = makeChart(P.y + 82, 'UHF 437 MHz · maks ≈ ±11,5 kHz', 437e6, b);
  const c2 = makeChart(P.y + 286, 'Ku 12 GHz · maks ≈ ±315 kHz', 12e9, '#f6b64e');
  // Sayısal okumalar
  const stats = [
    ['Anlık radyal hız', `${pNow.st.vr >= 0 ? '+' : ''}${pNow.st.vr.toFixed(2)} km/s`],
    ['f_D @437 MHz', `${c1.fdNow >= 0 ? '+' : ''}${(c1.fdNow / 1000).toFixed(2)} kHz`],
    ['f_D @12 GHz', `${c2.fdNow >= 0 ? '+' : ''}${(c2.fdNow / 1000).toFixed(0)} kHz`],
    ['Tepe kayma @437', `±${(c1.maxD / 1000).toFixed(1)} kHz`],
  ];
  stats.forEach((st, i) => {
    const xx = P.x + 26 + i * 176, yy = P.y + 472;
    D.panel(ctx, xx, yy, 164, 58, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.07)', r: 10 });
    D.text(ctx, st[0], xx + 10, yy + 18, { size: 8.8, family: 'mono', color: 'rgba(202,220,244,0.55)' });
    D.text(ctx, st[1], xx + 10, yy + 42, { size: 16, family: 'display', weight: 600, color: '#f5f9fe' });
  });
  D.text(ctx, 'f_D = −(v_r / c) · f_c   ·   alıcı TLE eğrisini önceden uygular (Doppler ön-düzeltmesi)', P.x + 26, P.y + 552, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.6)' });
}

// --- s4 Erişim penceresi -----------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Erişim Penceresi ve İndirme Planı', 'Her geçiş sınırlı bir penceredir: veri = bağlantı hızı × süre; öncelik sırası ve enerji planlanır.');
  // Sol: geçiş çizelgesi
  const L = { x: 70, y: 186, w: 820, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.82)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'GÖREV ÇİZELGESİ · 0–60 dk (ÖRNEK)', L.x + 24, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const gx = L.x + 178, gw = L.w - 210, gy = L.y + 72, rowH = 66;
  [0, 10, 20, 30, 40, 50, 60].forEach((m) => {
    const xx = gx + (m / 60) * gw;
    D.line(ctx, xx, gy - 14, xx, gy + 6 * rowH, { color: 'rgba(255,255,255,0.055)', lw: 1 });
    D.text(ctx, `${m} dk`, xx, gy - 22, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.46)', align: 'center' });
  });
  const rows = [
    { l: 'UYDU A', s: 'İstanbul', bars: [[3, 11, '#5ad7e8']] },
    { l: 'UYDU A', s: 'Svalbard', bars: [[16, 21, '#6ee7a8'], [31, 36, '#5ad7e8']] },
    { l: 'UYDU A', s: 'Goldstone', bars: [[43, 51, '#f6b64e']] },
    { l: 'UYDU B', s: 'İstanbul', bars: [[8, 13, '#ff9b6a'], [24, 30, '#ff9b6a']] },
    { l: 'UYDU B', s: 'Svalbard', bars: [[37, 42, '#5ad7e8']] },
    { l: 'TELEMETRİ', s: 'öncelik', bars: [[3, 5, '#6ee7a8'], [8, 10, '#6ee7a8'], [16, 18, '#6ee7a8'], [24, 26, '#6ee7a8'], [31, 33, '#6ee7a8'], [37, 39, '#6ee7a8'], [43, 45, '#6ee7a8']] },
  ];
  rows.forEach((r, i) => {
    const y = gy + i * rowH;
    D.text(ctx, r.l, L.x + 24, y + 26, { size: 12.6, family: 'mono', weight: 700, color: i === 5 ? '#6ee7a8' : 'rgba(234,244,253,0.9)' });
    D.text(ctx, r.s, L.x + 24, y + 46, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.55)' });
    D.line(ctx, gx, y + 54, gx + gw, y + 54, { color: 'rgba(255,255,255,0.045)', lw: 1 });
    r.bars.forEach(([a0, a1, col]) => {
      const x = gx + (a0 / 60) * gw, w = ((a1 - a0) / 60) * gw;
      D.roundRect(ctx, x + 2, y + 10, w - 4, 32, 7);
      ctx.fillStyle = withAlpha(col, 0.22 + 0.08 * Math.sin(t * 2 + i)); ctx.fill();
      ctx.strokeStyle = withAlpha(col, 0.6); ctx.lineWidth = 1.3; ctx.stroke();
      D.text(ctx, `${a1 - a0} dk`, x + w / 2, y + 31, { size: 9.8, family: 'mono', weight: 600, color: col, align: 'center' });
    });
  });
  // Playhead
  const nowMin = mod(t * 2.2, 60);
  const px = gx + (nowMin / 60) * gw;
  D.line(ctx, px, gy - 12, px, gy + 6 * rowH, { color: 'rgba(255,255,255,0.6)', lw: 1.5 });
  D.glowDot(ctx, px, gy - 12, 4, '#fff', 10, 0.9);
  D.tag(ctx, px, gy - 44, `T+${nowMin.toFixed(0)} dk`, { color: '#07101a', bg: '#fff', size: 9.8, weight: 700, upper: false, align: 'center' });
  D.text(ctx, 'çakışmalar öncelik sırasına göre çözülür: telemetri/komut > yük verisi', L.x + 24, L.y + 516, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.62)' });

  // Sağ panel: veri bütçesi
  const P = { x: 916, y: 178, w: 624, h: 562 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.84)', stroke: 'rgba(255,255,255,0.1)', r: 22 });
  D.text(ctx, 'İNDİRME BÜTÇESİ · ÖRNEK GEÇİŞ', P.x + 26, P.y + 34, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const cards = [
    ['SÜRE', '8 dk = 480 s', 'AOS → LOS'],
    ['ORTALAMA HIZ', '50 Mbit/s', 'QPSK 3/4 · uyarlanabilir'],
    ['VERİ', '2,4 GB', '24 Gbit = 3,0 GB (bayt)'],
    ['ENERJİ', '≈ 2,67 Wh', 'verici 20 W × 480 s'],
  ];
  cards.forEach((c, i) => {
    const xx = P.x + 24 + (i % 2) * 294, yy = P.y + 58 + Math.floor(i / 2) * 92;
    D.panel(ctx, xx, yy, 282, 80, { fill: 'rgba(255,255,255,0.028)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
    D.text(ctx, c[0], xx + 16, yy + 22, { size: 9.2, family: 'mono', weight: 600, color: b, ls: 0.6 });
    D.text(ctx, c[1], xx + 16, yy + 50, { size: 21, family: 'display', weight: 600, color: '#f5f9fe', ls: -0.3 });
    D.text(ctx, c[2], xx + 16, yy + 68, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  });
  // Veri = hız × süre görsel hesap
  D.panel(ctx, P.x + 24, P.y + 258, P.w - 48, 126, { fill: 'rgba(108,140,255,0.07)', stroke: withAlpha(a, 0.26), r: 14 });
  D.text(ctx, 'VERİ = HIZ × SÜRE', P.x + 42, P.y + 288, { size: 10, family: 'mono', weight: 600, color: a, ls: 0.8 });
  D.text(ctx, '50 Mbit/s × 480 s = 24 000 Mbit = 3,0 GB', P.x + 42, P.y + 322, { size: 17, family: 'display', weight: 600, color: '#f7f9fd' });
  D.text(ctx, '1 bayt = 8 bit olduğunu unutmayın: 24 Gbit / 8 = 3,0 GB', P.x + 42, P.y + 350, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.65)' });
  // Öncelik çubukları
  D.text(ctx, 'PENCERE VERİSİNİN DAĞILIMI', P.x + 26, P.y + 416, { size: 9.8, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.58)', ls: 0.7 });
  const pri = [
    { l: 'Telemetri + olaylar', v: 5, c: '#6ee7a8' },
    { l: 'Komut onayları', v: 2, c: '#5ad7e8' },
    { l: 'Yük verisi (görüntü/bilim)', v: 83, c: '#f6b64e' },
    { l: 'Boşluk / yeniden gönderim', v: 10, c: '#a78bfa' },
  ];
  pri.forEach((p, i) => {
    const yy = P.y + 438 + i * 28;
    D.text(ctx, p.l, P.x + 26, yy + 10, { size: 11, family: 'mono', color: 'rgba(226,238,252,0.8)' });
    D.roundRect(ctx, P.x + 254, yy, 250, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, P.x + 254, yy, 250 * (p.v / 100) * (0.96 + 0.04 * Math.sin(t * 2 + i)), 12, 6); ctx.fillStyle = withAlpha(p.c, 0.82); ctx.fill();
    D.text(ctx, `%${p.v}`, P.x + P.w - 26, yy + 11, { size: 11, family: 'mono', weight: 600, color: p.c, align: 'right' });
  });
  D.text(ctx, 'Takımyıldızlarda planlayıcı; geçişleri, batarya ve termal sınırları birlikte çözer.', P.x + 26, P.y + 552, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.56)' });
}

export function renderCh09(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
