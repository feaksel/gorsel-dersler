// Bölüm 02 — Fırlatma ve Yerleştirme (4 sahne)
import * as D from '../engine/draw.js';
import * as O from '../engine/orbit.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// --- s1 Roket denklemi -------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Roket Denklemi: Tsiolkovski', 'Δv = Isp·g₀·ln(m₀/m_son): hız kazancı yakıt oranının logaritmasıyla artar.');
  // Sol panel: iki kademeli roket kesiti
  const L = { x: 70, y: 186, w: 720, h: 544 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(6,11,22,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'İKİ KADEMELİ ROKET · YAKIT AKIŞI', L.x + 24, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const cycle = mod(t / 9, 1);
  const stage1 = clamp(1 - cycle / 0.54, 0, 1);
  const stage2 = cycle < 0.54 ? 1 : clamp(1 - (cycle - 0.54) / 0.46, 0, 1);
  const burning = stage1 > 0.001 || stage2 > 0.001;
  // Roket gövdesi
  const rx = 290;
  // Burun / yük
  D.polygon(ctx, [[rx - 34, 250], [rx - 50, 320], [rx + 50, 320], [rx + 34, 250], [rx, 222]], { fill: 'rgba(24,40,68,0.9)', stroke: withAlpha(b, 0.75), lw: 2 });
  D.text(ctx, 'YÜK', rx, 284, { size: 12, family: 'mono', weight: 700, color: b, align: 'center' });
  // 2. kademe
  D.roundRect(ctx, rx - 58, 326, 116, 130, 12); ctx.fillStyle = 'rgba(12,22,40,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha(a, 0.7); ctx.lineWidth = 2; ctx.stroke();
  const h2 = 108 * stage2;
  D.roundRect(ctx, rx - 46, 434 - h2, 92, Math.max(2, h2), 7); ctx.fillStyle = withAlpha('#5ad7e8', 0.32); ctx.fill();
  D.text(ctx, '2. KADEME', rx, 350, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.8)', align: 'center' });
  D.text(ctx, `Isp 450 s · %${Math.round(stage2 * 100)}`, rx, 370, { size: 10, family: 'mono', color: b, align: 'center' });
  // Ayırıcı halka
  D.line(ctx, rx - 58, 460, rx + 58, 460, { color: '#f6b64e', lw: 3 });
  // 1. kademe
  D.roundRect(ctx, rx - 68, 466, 136, 176, 14); ctx.fillStyle = 'rgba(12,22,40,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha('#ff9b6a', 0.7); ctx.lineWidth = 2; ctx.stroke();
  const h1 = 150 * stage1;
  D.roundRect(ctx, rx - 54, 626 - h1, 108, Math.max(2, h1), 7); ctx.fillStyle = withAlpha('#ff9b6a', 0.34); ctx.fill();
  D.text(ctx, '1. KADEME', rx, 494, { size: 11, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.85)', align: 'center' });
  D.text(ctx, `Isp 300 s · %${Math.round(stage1 * 100)}`, rx, 514, { size: 10, family: 'mono', color: '#ffb18c', align: 'center' });
  // Motor nozulu + egzoz
  D.polygon(ctx, [[rx - 28, 642], [rx + 28, 642], [rx + 44, 676], [rx - 44, 676]], { fill: 'rgba(40,52,74,0.9)', stroke: 'rgba(220,232,250,0.45)', lw: 1.5 });
  if (burning) {
    for (let i = 0; i < 34; i++) {
      const ph = mod(t * 2.2 + i / 34, 1);
      const px = rx + (rand(i * 2.1) - 0.5) * 70 * (0.4 + ph);
      const py = 678 + ph * 96;
      D.circle(ctx, px, py, 3.4 * (1 - ph) + 1, { fill: i % 2 ? '#ffb454' : '#ff6b4a', alpha: (1 - ph) * 0.72 });
    }
    D.glowDot(ctx, rx, 684, 9 + 3 * Math.sin(t * 18), '#ffb454', 22, 0.85);
  }
  // Yörüngeye çıkış yolu (sağ yarı)
  const px0 = L.x + 400;
  D.text(ctx, 'YAKIT → HIZ', px0 + 20, L.y + 58, { size: 10.5, family: 'mono', weight: 600, color: b, ls: 1.1 });
  // Δv birikim çubuğu
  const dv1 = 300 * O.G0 * Math.log(1 / Math.max(0.28, 0.28 + 0.72 * (1 - stage1 + 0.72) / 0.72 * 0.0 + (stage1 > 0 ? 0 : 1) * 0)) / 1000;
  // Basit canlı çubuklar
  const bars = [
    { l: '1. kademe yakıtı', v: stage1, c: '#ff9b6a' },
    { l: '2. kademe yakıtı', v: stage2, c: b },
  ];
  bars.forEach((bar, i) => {
    const yy = L.y + 92 + i * 64;
    D.text(ctx, bar.l, px0 + 20, yy, { size: 12, family: 'mono', weight: 600, color: 'rgba(230,240,252,0.85)' });
    D.roundRect(ctx, px0 + 20, yy + 14, 250, 18, 9); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    D.roundRect(ctx, px0 + 20, yy + 14, Math.max(3, 250 * bar.v), 18, 9); ctx.fillStyle = withAlpha(bar.c, 0.82); ctx.fill();
    D.text(ctx, `%${Math.round(bar.v * 100)}`, px0 + 270, yy + 12, { size: 11.5, family: 'mono', weight: 600, color: bar.c, align: 'right' });
  });
  // Kalan kütle göstergesi
  const mNow = 0.28 + 0.72 * (0.35 * stage1 + 0.35 * stage2 + 0.3 * (stage1 > 0 || stage2 > 0 ? 1 : 0)) / 1;
  const mFrac = clamp(0.22 + 0.78 * (stage1 * 0.45 + stage2 * 0.33 + (stage1 === 0 && stage2 === 0 ? 0 : 0.22)), 0.05, 1);
  D.panel(ctx, px0 + 12, L.y + 250, 288, 150, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.07)', r: 14 });
  D.text(ctx, 'ANLIK KÜTLE ORANI', px0 + 28, L.y + 278, { size: 10, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.55)', ls: 0.8 });
  D.text(ctx, `m / m₀ = ${mFrac.toFixed(2)}`, px0 + 28, L.y + 314, { size: 29, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.5 });
  D.text(ctx, `m₀ / m = ${(1 / mFrac).toFixed(2)}  →  ln = ${Math.log(1 / mFrac).toFixed(2)}`, px0 + 28, L.y + 344, { size: 12, family: 'mono', color: b });
  D.roundRect(ctx, px0 + 28, L.y + 362, 256, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  D.roundRect(ctx, px0 + 28, L.y + 362, 256 * mFrac, 8, 4); ctx.fillStyle = a; ctx.fill();
  // Açıklama
  D.text(ctx, 'Yakıt yandıkça kütle azalır; aynı motor her saniye biraz daha hızlı ivmelendirir.', L.x + 24, L.y + 512, { size: 12.4, family: 'body', color: 'rgba(216,230,247,0.72)', maxWidth: L.w - 48 });
  D.text(ctx, 'İdeal denklem: yerçekimi ve hava direnci kayıpları hariç.', L.x + 24, L.y + 534, { size: 11.2, family: 'mono', color: 'rgba(206,222,244,0.5)' });

  // Sağ: formül kartı
  const P = { x: 818, y: 180, w: 712, h: 166 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.82)', stroke: withAlpha(a, 0.3), r: 20 });
  D.text(ctx, 'TSİOLKOVSKİ ROKET DENKLEMİ', P.x + 24, P.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.3 });
  D.text(ctx, 'Δv  =  Isp · g₀ · ln ( m₀ / m_son )', P.x + 24, P.y + 80, { size: 34, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.5 });
  D.text(ctx, 'Isp = 350 s  →  v_e = Isp·g₀ = 3 432 m/s  ·  m₀/m_son = 10  →  Δv = 7,90 km/s', P.x + 24, P.y + 124, { size: 12.5, family: 'mono', color: b });

  // Kütle oranı karşılaştırma çubukları
  const B = { x: 818, y: 364, w: 330, h: 366 };
  D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(6,11,22,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.text(ctx, 'KÜTLE ORANI → Δv (km/s)', B.x + 20, B.y + 30, { size: 10.2, family: 'mono', weight: 600, color: b, ls: 1 });
  const ratios = [
    { r: 3, l: 'm₀/m = 3', c: '#f6b64e' },
    { r: 6, l: 'm₀/m = 6', c: '#8fb4ff' },
    { r: 10, l: 'm₀/m = 10', c: '#5ad7e8' },
    { r: 15, l: 'm₀/m = 15', c: '#c4b5fd' },
  ];
  ratios.forEach((r, i) => {
    const dv = 350 * O.G0 * Math.log(r.r) / 1000;
    const yy = B.y + 74 + i * 66;
    D.text(ctx, r.l, B.x + 20, yy, { size: 11.2, family: 'mono', weight: 600, color: r.c });
    D.text(ctx, `${dv.toFixed(2)} km/s`, B.x + B.w - 18, yy, { size: 11.2, family: 'mono', weight: 600, color: '#f3f8fd', align: 'right' });
    D.roundRect(ctx, B.x + 20, yy + 12, B.w - 40, 14, 7); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    D.roundRect(ctx, B.x + 20, yy + 12, (B.w - 40) * (dv / 10) * (0.97 + 0.03 * Math.sin(t * 2 + i)), 14, 7); ctx.fillStyle = withAlpha(r.c, 0.82); ctx.fill();
  });
  // LEO ihtiyacı çizgisi
  const needY = B.y + 74 - 8 + 0;
  D.line(ctx, B.x + 20, B.y + 332, B.x + B.w - 20, B.y + 332, { color: 'rgba(255,155,106,0.4)', lw: 1, dash: [4, 4] });
  D.text(ctx, 'LEO için ~7,8 km/s + ~1,7 km/s kayıp', B.x + 20, B.y + 350, { size: 10.2, family: 'mono', color: 'rgba(255,171,134,0.8)' });

  // Fotoğraf kartı (Apollo 11 / Saturn V)
  const ph = { x: 1164, y: 364, w: 366, h: 366 };
  D.panel(ctx, ph.x, ph.y, ph.w, ph.h, { fill: 'rgba(6,11,22,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.photoCard(ctx, 'img/history/apollo-launch.webp', ph.x + 12, ph.y + 12, ph.w - 24, 262, {
    r: 12, accent: a, stroke: withAlpha('#f6b64e', 0.35), alignY: 0.42, t, kenBurns: 0.05,
    badge: '16 TEMMUZ 1969', caption: 'Apollo 11 · Saturn V kalkışı', shadow: false,
  });
  D.text(ctx, 'Saturn V · 110 m · 7,6 milyon lb itki', ph.x + 16, ph.y + 300, { size: 12.2, family: 'display', weight: 600, color: '#f4f8fd' });
  D.text(ctx, 'Foto: NASA · Public domain, Wikimedia Commons', ph.x + 16, ph.y + 322, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  D.text(ctx, 'Kademeli roket: boş tankları geride bırakmak kütle oranını büyütür.', ph.x + 16, ph.y + 344, { size: 10.6, family: 'body', color: 'rgba(214,228,246,0.62)', maxWidth: ph.w - 32 });
}

// --- s2 Fırlatma penceresi ---------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Fırlatma Penceresi ve Dünya’nın Dönüşü', 'Doğuya fırlatmak Dünya’nın dönüş hızını bedava ekler; düzlem değiştirmek pahalıdır.');
  const cx = 430, cy = 474, R = 176;
  const spin = t * 0.045 + 0.4;
  O.drawEarth(ctx, cx, cy, R, { spin, tilt: -0.22, sunAngle: -0.5 + 0.15 * Math.sin(t * 0.1), accent: a, accent2: b });
  // Hedef yörünge düzlemi (eğim 51,6°)
  ctx.save();
  ctx.translate(cx, cy); ctx.rotate(-0.42);
  ctx.strokeStyle = withAlpha(a, 0.62); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(0, 0, R * 1.42, R * 0.52, 0, 0, TAU); ctx.stroke();
  ctx.setLineDash([4, 6]);
  ctx.strokeStyle = withAlpha(a, 0.3);
  ctx.beginPath(); ctx.ellipse(0, 0, R * 1.42, R * 0.52, 0, 0, TAU); ctx.stroke();
  ctx.restore();
  D.text(ctx, 'hedef yörünge düzlemi (i = 51,6°)', cx + 240, cy - 182, { size: 11.2, family: 'mono', color: withAlpha(a, 0.86), weight: 600 });
  // Ekvator
  D.text(ctx, 'ekvator', cx + R + 12, cy + 6, { size: 10.8, family: 'mono', color: withAlpha(b, 0.75) });
  // Fırlatma sahası (Cape Canaveral 28,5°K, 80,6°B)
  const p = O.globeProject(28.5, -80.6, spin, -0.22);
  let sx, sy, visible = p.z > 0.1;
  if (!visible) { // sahayı her zaman görünür kılmak için sabit öne al
    sx = cx - R * 0.34; sy = cy - R * 0.36;
  } else { sx = cx + p.x * R; sy = cy - p.y * R; }
  D.circle(ctx, sx, sy, 6 + 2 * Math.sin(t * 3), { fill: '#f6b64e', stroke: '#fff', lw: 1.3 });
  D.text(ctx, 'Cape Canaveral · 28,5°K', sx + 14, sy - 8, { size: 10.8, family: 'mono', weight: 600, color: '#f6b64e' });
  // Doğuya dönüş hızı vektörü
  const rot = mod(t * 0.045, 0.9);
  D.arrow(ctx, sx, sy, sx + 64, sy - 18, { color: '#f6b64e', lw: 2.5, head: 8 });
  D.text(ctx, '409 m/s doğuya', sx + 72, sy - 22, { size: 10.4, family: 'mono', color: '#f6b64e' });
  // Fırlatma yayı
  const lp = 0.5 + 0.5 * Math.sin(t * 0.45 - 0.8);
  ctx.save();
  ctx.strokeStyle = withAlpha(b, 0.5); ctx.lineWidth = 2; ctx.setLineDash([5, 5]);
  ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(cx + R * 0.95, cy - R * 1.15, cx + R * 1.42 * Math.cos(0.42), cy - R * 1.42 * Math.sin(0.42)); ctx.stroke();
  ctx.restore();
  const qx = lerp(sx, cx + R * 1.42 * Math.cos(0.42), lp), qy = lerp(sy, cy - R * 1.42 * Math.sin(0.42), lp) - Math.sin(lp * Math.PI) * 48;
  D.circle(ctx, qx, qy, 4.5, { fill: '#fff', stroke: b, lw: 2 });
  D.text(ctx, 'fırlatma', qx + 10, qy - 8, { size: 10.2, family: 'mono', color: 'rgba(238,246,255,0.8)' });

  // Sağ panel: dönüş hızı ve pencere
  const P = { x: 850, y: 178, w: 680, h: 562 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.82)', stroke: 'rgba(255,255,255,0.1)', r: 22, shadow: true });
  D.text(ctx, 'DÜNYA’NIN DÖNÜŞ HIZI (DOĞUYA)', P.x + 26, P.y + 34, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  D.text(ctx, 'v = Ω⊕ · R⊕ · cos φ  =  465,1 · cos φ  m/s', P.x + 26, P.y + 68, { size: 17.5, family: 'mono', weight: 600, color: '#f4f8fd' });
  const lats = [
    { l: '0° · Ekvator (Kourou 5,2°)', v: 465.1, c: '#6ee7a8' },
    { l: '28,5° · Cape Canaveral', v: 409.0, c: '#f6b64e' },
    { l: '45,9° · Baikonur', v: 323.9, c: '#8fb4ff' },
    { l: '60° · kuzey enlemleri', v: 232.6, c: '#c4b5fd' },
  ];
  lats.forEach((lt, i) => {
    const y = P.y + 104 + i * 50;
    D.text(ctx, lt.l, P.x + 28, y, { size: 12.2, family: 'mono', weight: 600, color: 'rgba(232,242,254,0.86)' });
    D.text(ctx, `${lt.v.toFixed(0)} m/s`, P.x + P.w - 28, y, { size: 12.2, family: 'mono', weight: 600, color: lt.c, align: 'right' });
    D.roundRect(ctx, P.x + 28, y + 12, P.w - 56, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    D.roundRect(ctx, P.x + 28, y + 12, (P.w - 56) * (lt.v / 480) * (0.97 + 0.03 * Math.sin(t * 2 + i)), 12, 6); ctx.fillStyle = withAlpha(lt.c, 0.82); ctx.fill();
  });
  // Yörünge düzlemi cezası
  D.panel(ctx, P.x + 24, P.y + 318, P.w - 48, 108, { fill: 'rgba(255,155,106,0.07)', stroke: 'rgba(255,155,106,0.25)', r: 14 });
  D.text(ctx, 'DÜZLEM DEĞİŞTİRME CEZASI', P.x + 42, P.y + 346, { size: 10.2, family: 'mono', weight: 600, color: '#ffb18c', ls: 1 });
  D.text(ctx, 'Δv ≈ 2 · v · sin(Δi / 2)', P.x + 42, P.y + 380, { size: 21, family: 'display', weight: 600, color: '#f7f9fd' });
  D.text(ctx, '5° için ≈ 0,67 km/s  ·  fırlatma zamanı ve azimutu düzlemi en baştan eşler', P.x + 42, P.y + 406, { size: 11, family: 'mono', color: 'rgba(255,210,190,0.9)' });
  // Geri sayım penceresi
  const win = mod(t, 12);
  const remain = Math.max(0, 12 - win);
  const mm = String(Math.floor(remain / 60)).padStart(2, '0'), ss = String(Math.floor(remain % 60)).padStart(2, '0');
  D.panel(ctx, P.x + 24, P.y + 442, P.w - 48, 94, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.07)', r: 14 });
  D.text(ctx, 'FIRLATMA PENCERESİ', P.x + 42, P.y + 468, { size: 10, family: 'mono', weight: 600, color: b, ls: 1.1 });
  D.text(ctx, `T − 00:${mm}:${ss}`, P.x + 42, P.y + 510, { size: 34, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.5 });
  D.text(ctx, win > 10.6 ? 'PENCERE AÇILDI · hedef düzlem hizasında' : 'hedefin yükselen düğüm geçişi bekleniyor', P.x + P.w - 42, P.y + 504, { size: 11.4, family: 'mono', weight: 600, color: win > 10.6 ? '#6ee7a8' : 'rgba(214,228,246,0.65)', align: 'right' });
  D.roundRect(ctx, P.x + 42, P.y + 522, P.w - 84, 6, 3); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  D.roundRect(ctx, P.x + 42, P.y + 522, (P.w - 84) * (win / 12), 6, 3); ctx.fillStyle = win > 10.6 ? '#6ee7a8' : b; ctx.fill();
}

// --- s3 Fairing / Max-Q -----------------------------------------------------
function ascentModel(tau) {
  // tau 0..540 s; basit ama fiziksel fırlatma profili:
  // Max-Q ~75 s'de ~11 km, v ~0,58 km/s, q ~55 kPa; fairing ~110 km'de ~T+235 s.
  const tauC = clamp(tau, 0, 540);
  const h = tauC <= 300 ? 180 * Math.pow(tauC / 300, 2) : 180 + 28 * (1 - Math.exp(-(tauC - 300) / 110)); // km
  const v = 7.7 * Math.pow(tauC / 540, 1.31); // km/s
  const rho = 1.225 * Math.exp(-h / 8.5);
  const q = 0.5 * rho * Math.pow(v * 1000, 2) / 1000; // kPa
  return { h, v, q, rho: rho * 1000 };
}

function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Fairing, Max-Q ve Titreşim', 'Atmosferin en sert tokadı Max-Q; fairing yaklaşık 100 km’de ayrılır.');
  // Sol: uçuş profili ve q(t)
  const x0 = 96, y0 = 240, w = 760, h = 420;
  D.panel(ctx, x0 - 28, y0 - 30, w + 60, h + 96, { fill: 'rgba(6,11,22,0.76)', stroke: 'rgba(255,255,255,0.08)', r: 18 });
  D.text(ctx, 'FIRLATMA PROFİLİ · İRTİFA VE DİNAMİK BASINÇ', x0 - 4, y0 - 8, { size: 10.8, family: 'mono', weight: 600, color: b, ls: 1.1 });
  const xOf = (tau) => x0 + (tau / 540) * w;
  const yH = (hkm) => y0 + h - (hkm / 210) * h; // irtifa (km)
  const yQ = (qkpa) => y0 + h - clamp(qkpa / 60, 0, 1) * h; // q (kPa)
  // Izgara
  [0, 40, 80, 120, 160, 200].forEach((hkm) => {
    const yy = yH(hkm);
    D.line(ctx, x0, yy, x0 + w, yy, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    D.text(ctx, `${hkm} km`, x0 - 10, yy, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right', baseline: 'middle' });
  });
  [0, 90, 180, 270, 360, 450, 540].forEach((tau) => {
    const xx = xOf(tau);
    D.line(ctx, xx, y0, xx, y0 + h, { color: 'rgba(255,255,255,0.04)', lw: 1 });
    D.text(ctx, `${tau}`, xx, y0 + h + 22, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'center' });
  });
  D.text(ctx, 'görev süresi (s)', x0 + w, y0 + h + 44, { size: 10.5, family: 'mono', color: 'rgba(206,222,244,0.52)', align: 'right' });
  // İrtifa eğrisi
  const ptsH = [], ptsQ = [];
  for (let i = 0; i <= 160; i++) {
    const tau = (i / 160) * 540;
    const m = ascentModel(tau);
    ptsH.push([xOf(tau), yH(m.h)]);
    ptsQ.push([xOf(tau), yQ(m.q)]);
  }
  D.polygon(ctx, ptsH, { fill: null, closed: false, stroke: withAlpha(a, 0.85), lw: 2.6 });
  D.polygon(ctx, ptsQ, { fill: null, closed: false, stroke: '#ff9b6a', lw: 2.8 });
  D.text(ctx, 'irtifa h(t)', xOf(470), yH(ascentModel(470).h) - 14, { size: 11.2, family: 'mono', weight: 600, color: a });
  D.text(ctx, 'dinamik basınç q(t)', xOf(130), yQ(ascentModel(130).q) - 18, { size: 11.2, family: 'mono', weight: 600, color: '#ff9b6a' });
  // Kritik an işaretleri
  const findMaxQ = () => { let best = 0, bt = 0; for (let i = 0; i <= 540; i += 1) { const q = ascentModel(i).q; if (q > best) { best = q; bt = i; } } return { bt, best }; };
  const mq = findMaxQ();
  const mqx = xOf(mq.bt), mqy = yQ(mq.best);
  D.circle(ctx, mqx, mqy, 6.5 + 2 * Math.sin(t * 3.4), { fill: '#ff9b6a', stroke: '#fff', lw: 1.4 });
  D.tag(ctx, mqx + 22, mqy - 26, `MAX-Q · ${mq.bt} s · ${mq.best.toFixed(1)} kPa`, { color: '#1a0c08', bg: '#ffb18c', size: 10.6, weight: 700, upper: false });
  // Fairing ayrılma işareti (~110 km)
  let fairT = 0; for (let i = 0; i < 540; i++) { if (ascentModel(i).h >= 110) { fairT = i; break; } }
  const fx0 = xOf(fairT), fy0 = yH(110);
  D.line(ctx, fx0, fy0, fx0, y0 + h, { color: withAlpha(b, 0.32), lw: 1.2, dash: [4, 5] });
  D.circle(ctx, fx0, fy0, 5, { fill: b });
  D.tag(ctx, fx0 + 12, fy0 + 28, `FAIRING AYRILMA · ~110 km · T+${fairT} s`, { color: '#06131c', bg: b, size: 10.4, weight: 700, upper: false });
  // Canlı roket işaretçisi (döngü 540 s)
  const tauNow = mod(t * 31, 540);
  const mNow = ascentModel(tauNow);
  const px = xOf(tauNow), pyH = yH(mNow.h), pyQ = yQ(mNow.q);
  D.line(ctx, px, y0, px, y0 + h, { color: 'rgba(255,255,255,0.12)', lw: 1 });
  D.glowDot(ctx, px, pyH, 5, a, 14, 1);
  D.glowDot(ctx, px, pyQ, 5, '#ff9b6a', 14, 1);
  // Sağ üst: roket + fairing + akustik
  const R = { x: 908, y: 178, w: 622, h: 290 };
  D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(6,11,22,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.text(ctx, 'BURUN KAPLAMASI VE AKUSTİK ORTAM', R.x + 22, R.y + 28, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.1 });
  const rcx = R.x + 130, rcy = R.y + 160;
  // roket gövdesi
  D.roundRect(ctx, rcx - 26, rcy - 40, 52, 150, 10); ctx.fillStyle = 'rgba(16,28,50,0.92)'; ctx.fill(); ctx.strokeStyle = withAlpha(b, 0.7); ctx.lineWidth = 2; ctx.stroke();
  // fairing kapakları (açılma animasyonu)
  const sep = mod(t / 5, 1);
  const open = sep < 0.55 ? 0 : ease.outCubic((sep - 0.55) / 0.4);
  ctx.save();
  ctx.translate(rcx, rcy - 70); ctx.rotate(-open * 0.5); ctx.translate(-open * 26, 0);
  D.polygon(ctx, [[-34, 0], [-38, 60], [0, 60], [0, 0], [-14, -34]], { fill: withAlpha('#8fb4ff', 0.28), stroke: withAlpha('#b9ccff', 0.85), lw: 2 });
  ctx.restore();
  ctx.save();
  ctx.translate(rcx, rcy - 70); ctx.rotate(open * 0.5); ctx.translate(open * 26, 0);
  D.polygon(ctx, [[34, 0], [38, 60], [0, 60], [0, 0], [14, -34]], { fill: withAlpha('#8fb4ff', 0.28), stroke: withAlpha('#b9ccff', 0.85), lw: 2 });
  ctx.restore();
  D.text(ctx, open > 0.08 ? 'fairing ayrıldı' : 'fairing kapalı', rcx, rcy + 134, { size: 10.4, family: 'mono', color: open > 0.08 ? b : 'rgba(214,228,246,0.6)', align: 'center' });
  // akustik dalgalar
  for (let i = 0; i < 4; i++) {
    const ph = mod(t * 0.7 + i / 4, 1);
    const rad = 48 + ph * 72;
    D.circle(ctx, rcx, rcy + 40, rad, { stroke: withAlpha('#f6b64e', (1 - ph) * 0.34), lw: 1.6 });
  }
  // Titreşim izi
  const vx0 = R.x + 240, vw = R.w - 266;
  D.panel(ctx, vx0, R.y + 52, vw, 92, { fill: 'rgba(4,8,16,0.6)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
  D.text(ctx, 'AKUSTİK / TİTREŞİM İZİ (g)', vx0 + 12, R.y + 72, { size: 9.4, family: 'mono', weight: 600, color: '#f6b64e', ls: 0.8 });
  D.plot(ctx, (uu) => (Math.sin(uu * 70 + t * 22) * 0.5 + Math.sin(uu * 31 - t * 15) * 0.35 + Math.sin(uu * 130 + t * 9) * 0.15) * (0.35 + 0.65 * Math.min(1, mNow.q / 30)), {
    x: vx0 + 12, y: R.y + 104, w: vw - 24, amp: 24, color: '#ffb18c', lw: 1.6, samples: 180,
  });
  const stats = [
    ['İRTİFA', `${mNow.h.toFixed(0)} km`],
    ['HIZ', `${mNow.v.toFixed(2)} km/s`],
    ['DİNAMİK BASINÇ', `${mNow.q.toFixed(1)} kPa`],
    ['HAVA YOĞUNLUĞU', `${mNow.rho.toFixed(3)} g/m³`],
  ];
  stats.forEach((s, i) => {
    const xx = vx0 + (i % 2) * (vw / 2), yy = R.y + 178 + Math.floor(i / 2) * 46;
    D.text(ctx, s[0], xx, yy, { size: 9.2, family: 'mono', color: 'rgba(202,220,244,0.5)', ls: 0.7 });
    D.text(ctx, s[1], xx, yy + 21, { size: 16, family: 'display', weight: 600, color: '#f5f9fe' });
  });
  // Sağ alt: formül
  const F = { x: 908, y: 486, w: 622, h: 244 };
  D.panel(ctx, F.x, F.y, F.w, F.h, { fill: 'rgba(7,12,24,0.82)', stroke: withAlpha(a, 0.28), r: 18 });
  D.text(ctx, 'NEDEN MAX-Q?', F.x + 24, F.y + 30, { size: 10.5, family: 'mono', weight: 600, color: a, ls: 1.2 });
  D.text(ctx, 'q = ½ · ρ(h) · v²', F.x + 24, F.y + 78, { size: 31, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.4 });
  D.paragraph(ctx, 'Roket hızlandıkça q artar; yükseldikçe hava yoğunluğu düşer. İkisinin çarpımı ~10–15 km yükseklikte tepe yapar. Motorlar bu anda geçici olarak kısılır; yapı ve uydu akustik yüke karşı test edilmiştir.', F.x + 24, F.y + 112, F.w - 48, { size: 12.8, weight: 500, color: 'rgba(216,230,247,0.78)', lh: 1.55, maxLines: 4 });
  D.text(ctx, 'Fairing: iki parçalı kapak · hava akımı, ısı ve akustik koruma · ~110 km’de ayrılır', F.x + 24, F.y + 218, { size: 10.4, family: 'mono', color: b, maxWidth: F.w - 48 });
}

// --- s4 Ayrılma ve ilk bip ---------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Ayrılma, Açılma ve İlk Bip', 'Üst kademeden ayrılan uydu panellerini açar, güvenli moda geçer ve ilk telemetrisini gönderir.');
  const L = { x: 70, y: 186, w: 850, h: 544 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(6,11,22,0.76)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'AYRILMA → AÇILMA → İLK TEMAS', L.x + 24, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const cyc = mod(t / 14, 1);
  // Üst kademe (solda)
  const sx = 180, sy = 430;
  D.roundRect(ctx, sx - 62, sy - 120, 124, 250, 16); ctx.fillStyle = 'rgba(14,24,44,0.92)'; ctx.fill(); ctx.strokeStyle = 'rgba(220,232,250,0.4)'; ctx.lineWidth = 2; ctx.stroke();
  D.roundRect(ctx, sx - 44, sy + 40, 88, 74, 10); ctx.fillStyle = 'rgba(120,140,180,0.18)'; ctx.fill();
  D.text(ctx, 'ÜST KADEME', sx, sy - 90, { size: 11, family: 'mono', weight: 600, color: 'rgba(224,236,252,0.78)', align: 'center' });
  D.text(ctx, 'MECO · yörüngeye yakın', sx, sy + 82, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'center' });
  // Ayrılma: uydu sağa doğru yumuşak hızlanır, döner, paneller açılır
  const sepP = clamp((cyc - 0.04) / 0.25, 0, 1);
  const travel = ease.outCubic(sepP);
  const ux = lerp(sx + 70, 560, travel);
  const uy = lerp(sy, sy - 10, travel);
  const spin = travel * 1.4 * Math.sin(t * 0.4) + (1 - travel) * 0;
  const deploy = clamp((cyc - 0.3) / 0.22, 0, 1);
  // Panel açılma açısı (gövdeye katlı → açık)
  const openA = ease.outCubic(deploy) * Math.PI / 2;
  ctx.save();
  ctx.translate(ux, uy);
  ctx.rotate(0.12 * Math.sin(t * 0.6) + (1 - travel) * 0.25);
  // Gövde
  D.roundRect(ctx, -32, -26, 64, 52, 8); ctx.fillStyle = '#12203a'; ctx.fill(); ctx.strokeStyle = b; ctx.lineWidth = 2; ctx.stroke();
  // Güneş panelleri (açılır)
  for (const dir of [-1, 1]) {
    ctx.save();
    ctx.translate(dir * 32, 0);
    ctx.rotate(dir * -(Math.PI / 2 - openA) * 0.92);
    ctx.fillStyle = withAlpha(a, 0.28); ctx.strokeStyle = withAlpha(a, 0.85); ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect(dir > 0 ? 0 : -78, -20, 78, 40, 4); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = withAlpha(b, 0.4); ctx.lineWidth = 1;
    for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(dir * k * 19.5, -19); ctx.lineTo(dir * k * 19.5, 19); ctx.stroke(); }
    ctx.restore();
  }
  // Anten
  const antExt = clamp((cyc - 0.46) / 0.12, 0, 1);
  D.line(ctx, 0, 26, 0, 26 + 34 * antExt, { color: '#f6b64e', lw: 2.4 });
  if (antExt > 0.5) D.circle(ctx, 0, 64, 4, { fill: '#f6b64e' });
  ctx.restore();
  // Ayrılma itkisi (kısa gaz bulutu)
  if (cyc < 0.2) {
    for (let i = 0; i < 10; i++) D.circle(ctx, sx + 66 + rand(i) * 26 + cyc * 120, sy + (rand(i * 3) - 0.5) * 34, 3.4, { fill: '#9fb4ff', alpha: 0.34 * (1 - cyc / 0.2) });
  }
  // Yer istasyonu (sağ alt)
  const gx = 760, gy = 560;
  O.drawDish(ctx, gx, gy, 1.45, { color: b, color2: a, rot: -0.85 });
  D.text(ctx, 'YER İSTASYONU', gx, gy + 58, { size: 10.8, family: 'mono', weight: 600, color: 'rgba(214,230,248,0.72)', align: 'center' });
  // Sinyal yayları / telemetri bitleri (uydu yeterince uzaklaşınca)
  const sig = clamp((cyc - 0.55) / 0.12, 0, 1);
  if (sig > 0.01) {
    const ax = ux, ay = uy - 6, bx = gx - 12, by = gy - 44;
    ctx.save();
    ctx.strokeStyle = withAlpha(b, 0.35 * sig); ctx.lineWidth = 1.6; ctx.setLineDash([4, 6]);
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
    ctx.restore();
    for (let k = 0; k < 6; k++) {
      const s = mod(t * 0.55 + k / 6, 1);
      D.circle(ctx, lerp(ax, bx, s), lerp(ay, by, s) - Math.sin(s * Math.PI) * 26, 2.8, { fill: k % 2 ? '#6ee7a8' : b, alpha: Math.min(1, s * 8, (1 - s) * 8) * sig });
    }
    for (let i = 0; i < 4; i++) {
      const ph = mod(t * 0.8 + i / 4, 1);
      D.circle(ctx, gx - 4, gy - 44, 14 + ph * 70, { stroke: withAlpha(b, (1 - ph) * 0.45 * sig), lw: 1.6 });
    }
  }
  // Aşama etiketleri
  const steps = [
    { n: '01', l: 'Ayrılma', s: 'yay / gaz itkisi · birkaç m/s', at: 0.04 },
    { n: '02', l: 'Güvenli mod', s: 'batarya + temel sistemler', at: 0.2 },
    { n: '03', l: 'Panel açıldı', s: 'güneşe yönelim', at: 0.32 },
    { n: '04', l: 'Taşıyıcı kilitli', s: 'frekans ve Doppler araması', at: 0.55 },
    { n: '05', l: 'İlk telemetri', s: 'voltaj, akım, sıcaklık', at: 0.68 },
  ];

  // Sağ panel
  const P = { x: 950, y: 178, w: 580, h: 560 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.82)', stroke: 'rgba(255,255,255,0.1)', r: 20, shadow: true });
  D.text(ctx, 'GÖREV ZAMAN ÇİZELGESİ', P.x + 24, P.y + 32, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  steps.forEach((st, i) => {
    const done = cyc >= st.at;
    const y = P.y + 56 + i * 76;
    D.panel(ctx, P.x + 18, y, P.w - 36, 64, { fill: done ? 'rgba(110,231,168,0.06)' : 'rgba(255,255,255,0.025)', stroke: done ? 'rgba(110,231,168,0.28)' : 'rgba(255,255,255,0.06)', r: 12 });
    D.circle(ctx, P.x + 46, y + 32, 15, { fill: done ? 'rgba(110,231,168,0.2)' : 'rgba(255,255,255,0.06)', stroke: done ? '#6ee7a8' : 'rgba(255,255,255,0.18)', lw: 1.5 });
    if (done) { D.line(ctx, P.x + 39, y + 32, P.x + 44, y + 37, { color: '#6ee7a8', lw: 2.4 }); D.line(ctx, P.x + 44, y + 37, P.x + 54, y + 26, { color: '#6ee7a8', lw: 2.4 }); }
    else D.text(ctx, st.n, P.x + 46, y + 37, { size: 10, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.5)', align: 'center' });
    D.text(ctx, st.l, P.x + 74, y + 27, { size: 15, family: 'display', weight: 600, color: done ? '#f6f9fd' : 'rgba(232,242,254,0.62)' });
    D.text(ctx, st.s, P.x + 74, y + 47, { size: 11, family: 'mono', color: 'rgba(206,222,244,0.55)' });
    if (i === steps.length - 1 && done) D.tag(ctx, P.x + P.w - 34, y + 32, '✓ CANLI', { color: '#062014', bg: '#6ee7a8', size: 10, weight: 700, align: 'right', upper: true });
  });
  // Alt durum çubuğu
  const lockOn = cyc >= 0.55;
  D.panel(ctx, P.x + 18, P.y + 452, P.w - 36, 86, { fill: lockOn ? 'rgba(90,215,232,0.08)' : 'rgba(255,255,255,0.03)', stroke: lockOn ? withAlpha(b, 0.35) : 'rgba(255,255,255,0.07)', r: 14 });
  D.text(ctx, lockOn ? 'TAŞIYICI KİLİTLİ · TELEMETRİ AKIYOR' : 'SİNYAL ARANIYOR…', P.x + 38, P.y + 482, { size: 11, family: 'mono', weight: 600, color: lockOn ? b : 'rgba(206,222,244,0.55)', ls: 1 });
  D.text(ctx, lockOn ? '9 600 baud · BPSK · −112 dBm' : 'frekans taraması + Doppler ön-düzeltmesi', P.x + 38, P.y + 512, { size: 13.5, fontFamily: 'mono', family: 'mono', color: '#f3f8fd' });
  for (let i = 0; i < 18; i++) {
    const hgt = lockOn ? 8 + 22 * Math.abs(Math.sin(t * 3 + i * 0.7)) : 4 + 5 * Math.abs(Math.sin(t * 1.5 + i));
    D.roundRect(ctx, P.x + P.w - 210 + i * 9.5, P.y + 520 - hgt, 5.5, hgt, 2); ctx.fillStyle = lockOn ? withAlpha(b, 0.8) : 'rgba(206,222,244,0.25)'; ctx.fill();
  }
  // Aşama ilerleme çubuğu (sol alt)
  D.roundRect(ctx, L.x + 24, L.y + L.h - 26, L.w - 48, 5, 2.5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  D.roundRect(ctx, L.x + 24, L.y + L.h - 26, (L.w - 48) * cyc, 5, 2.5); ctx.fillStyle = b; ctx.fill();
  D.text(ctx, 'Zaman ekseni (döngü)', L.x + L.w - 24, L.y + L.h - 40, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.48)', align: 'right' });
}

export function renderCh02(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
