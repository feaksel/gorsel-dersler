// Bölüm 05 — Açısal Belirsizlik ve Çapraz Menzil (4 sahne)
import * as D from '../engine/draw.js';
import { C, TAU, clamp, lerp, ep, withAlpha, mod, drawEllipse, metricCard } from './helpers.js';

// SAHNE 1 — Derece, Miliderece ve Altın Miliradyan Kuralı
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Derece, Miliderece ve Altın mrad Kuralı', '1 mrad = 1 m / km — açısal şartnameleri saniyeler içinde metre cinsinden okumanın anahtarı.');

  // Üst: 1 km mesafede 1 mrad = 1 m üçgeni (canlı yay)
  D.panel(ctx, 80, 182, 1440, 320, { fill: C.card, stroke: withAlpha(a, 0.3), r: 22 });
  const ox = 170, oy = 344, xEnd = 1230;
  const spread = reduced ? 78 : 78 * (0.78 + 0.22 * Math.sin(t * 1.4));
  // Hüzme konisi
  ctx.save();
  ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(xEnd, oy - spread); ctx.lineTo(xEnd, oy + spread); ctx.closePath();
  const gr = ctx.createLinearGradient(ox, 0, xEnd, 0);
  gr.addColorStop(0, withAlpha(a, 0.34)); gr.addColorStop(1, withAlpha(a, 0.08));
  ctx.fillStyle = gr; ctx.fill();
  ctx.restore();
  D.line(ctx, ox, oy, xEnd, oy - spread, { color: a, lw: 2.2 });
  D.line(ctx, ox, oy, xEnd, oy + spread, { color: a, lw: 2.2 });
  D.line(ctx, ox, oy, xEnd + 20, oy, { color: 'rgba(255,255,255,0.2)', lw: 1.4, dash: [5, 5] });
  D.glowDot(ctx, ox, oy, 7, a, 18, 1);

  // Açı yayı
  ctx.save(); ctx.strokeStyle = b; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(ox, oy, 155, -Math.atan2(spread, xEnd - ox), 0); ctx.stroke();
  ctx.restore();
  D.text(ctx, 'σ_θ = 1 mrad', ox + 172, oy - 16, { size: 15, family: 'mono', weight: 700, color: b });

  // 1 km eksen etiketi ve dikey 1 m oku
  D.brace(ctx, ox, xEnd, oy + 96, { color: C.soft, depth: 8, label: 'Menzil R = 1 km (1 000 m)', labelDy: 24, labelSize: 13 });
  D.arrow(ctx, xEnd + 24, oy, xEnd + 24, oy - spread, { color: C.mint, lw: 3, head: 10, double: true });
  D.text(ctx, 'Δy = 1,0 m', xEnd + 44, oy - spread / 2 + 5, { size: 22, family: 'mono', weight: 700, color: C.mint });
  D.text(ctx, '(R · σ_θ)', xEnd + 44, oy - spread / 2 + 30, { size: 12.5, family: 'mono', color: C.dim });

  // Alt 4 dönüşüm kartı
  metricCard(ctx, 80, 532, 340, 206, '1 RADYAN', '57,30°', '180° / π · temel SI açı birimi', a, 1);
  metricCard(ctx, 446, 532, 340, 206, '1 DERECE (1°)', '17,45 mrad', '0,1° (100 mdeg) = 1,745 mrad', b, 1);
  metricCard(ctx, 812, 532, 340, 206, 'ALTIN PRATİK KURAL', '1 mrad = 1 m/km', '2 mrad @ 50 km = 100 m', C.mint, 1);
  metricCard(ctx, 1178, 532, 342, 206, 'BİRİM TUZAĞI', '1 mrad ≈ 57,3 mdeg', 'mdeg ile mrad karışırsa 57× hata!', C.rose, 1);
}

// SAHNE 2 — Çapraz Menzil Büyümesi: R · σ_θ
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Çapraz Menzil Büyümesi: σ_çapraz = R · σ_θ', 'Menzil hatası sabit kalırken çapraz belirsizlik uzaklıkla doğrusal büyür — uzun menzilde açısal hata kraldır!');

  D.panel(ctx, 80, 182, 1440, 390, { fill: C.card, stroke: withAlpha(a, 0.28), r: 22 });
  D.text(ctx, 'AYNI RADAR (σ_R = 15 m,  σ_θ = 2 mrad) — 10 km, 60 km VE 100 km’DE BÜYÜYEN ELİPSLER', 114, 220, { size: 12.5, family: 'mono', weight: 600, color: a });

  const ox = 150, oy = 396;
  // Açısal belirsizlik konisi
  ctx.save();
  ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(1460, oy - 155); ctx.lineTo(1460, oy + 155); ctx.closePath();
  ctx.fillStyle = withAlpha(a, 0.08); ctx.fill();
  ctx.restore();
  D.line(ctx, ox, oy, 1460, oy - 155, { color: withAlpha(a, 0.45), lw: 1.5, dash: [5, 5] });
  D.line(ctx, ox, oy, 1460, oy + 155, { color: withAlpha(a, 0.45), lw: 1.5, dash: [5, 5] });
  D.line(ctx, ox, oy, 1475, oy, { color: 'rgba(255,255,255,0.18)', lw: 1.2 });
  D.circle(ctx, ox, oy, 18, { fill: '#0b1628', stroke: b, lw: 2.4 });
  D.text(ctx, 'RADAR', ox, oy + 38, { size: 11, family: 'mono', weight: 700, color: b, align: 'center' });

  const stops = [
    { km: 10, x: 350, cross: 20, ry: 22, col: C.mint },
    { km: 60, x: 920, cross: 120, ry: 90, col: a },
    { km: 100, x: 1360, cross: 200, ry: 142, col: C.rose },
  ];
  stops.forEach((st, i) => {
    const al = ep(u, 0.08 + i * 0.16, 0.28 + i * 0.16);
    drawEllipse(ctx, st.x, oy, 14, st.ry, 0, { stroke: st.col, fill: withAlpha(st.col, 0.18), lw: 2.6, glow: 10, alpha: 0.3 + 0.7 * al });
    D.glowDot(ctx, st.x, oy, 4.5, C.white, 10, al);
    D.text(ctx, `${st.km} km`, st.x, oy + st.ry + 24, { size: 13, family: 'mono', weight: 700, color: st.col, align: 'center', alpha: al });
    D.text(ctx, `1σ = ${st.cross} m`, st.x, oy - st.ry - 14, { size: 13, family: 'mono', weight: 700, color: C.white, align: 'center', alpha: al });
  });

  // Canlı kayan hedef (10 → 100 km)
  const kmNow = reduced ? 60 : lerp(10, 100, 0.5 + 0.5 * Math.sin(t * 0.55));
  const xNow = lerp(350, 1360, (kmNow - 10) / 90);
  const ryNow = lerp(22, 142, (kmNow - 10) / 90);
  drawEllipse(ctx, xNow, oy, 14, ryNow, 0, { stroke: C.white, lw: 2, dash: [4, 4] });

  metricCard(ctx, 80, 598, 456, 146, '10 km MESAFEDE', '1σ = 20 m · 3σ = 60 m', 'Menzil (15 m) ile çapraz (20 m) yakın', C.mint, 1);
  metricCard(ctx, 572, 598, 456, 146, '60 km MESAFEDE', '1σ = 120 m · 3σ = 360 m', 'Çapraz / menzil oranı = 8 : 1!', a, 1);
  metricCard(ctx, 1064, 598, 456, 146, '100 km MESAFEDE', '1σ = 200 m · 3σ = 600 m', `Canlı R = ${kmNow.toFixed(0)} km → 1σ = ${(kmNow * 2).toFixed(0)} m`, C.rose, 1);
}

// SAHNE 3 — Polardan Kartezyene: Krep / Puro Elipsoidleri
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Polardan Kartezyene: Krep Elipsoidleri', 'Kutupsal kovaryans Jakobiyen ile Kartezyen uzaya taşındığında, uzakta görüş hattına dik yassı krep elipsleri oluşur.');

  D.panel(ctx, 80, 182, 860, 560, { fill: C.card, stroke: withAlpha(b, 0.28), r: 22 });
  D.text(ctx, 'TOP-DOWN RADAR GÖRÜNÜMÜ — KUTUPSAL (R, ψ) → KARTEZYEN (x, y)', 114, 222, { size: 12, family: 'mono', weight: 600, color: b });

  const ox = 220, oy = 650;
  // Menzil halkaları
  [180, 340, 500].forEach((r, i) => {
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1.2; ctx.setLineDash([4, 6]);
    ctx.beginPath(); ctx.arc(ox, oy, r, -Math.PI * 0.48, 0.04); ctx.stroke();
    ctx.restore();
    D.text(ctx, `${[20, 50, 80][i]} km`, ox + r - 12, oy + 22, { size: 11, family: 'mono', color: C.dim, align: 'center' });
  });
  D.line(ctx, ox, oy, ox + 560, oy, { color: 'rgba(255,255,255,0.2)', lw: 1.4 });
  D.line(ctx, ox, oy, ox, oy - 420, { color: 'rgba(255,255,255,0.2)', lw: 1.4 });
  D.text(ctx, 'DOĞU (+x)', ox + 550, oy + 22, { size: 11.5, family: 'mono', color: C.dim, align: 'right' });
  D.text(ctx, 'KUZEY (+y)', ox + 12, oy - 405, { size: 11.5, family: 'mono', color: C.dim });
  D.glowDot(ctx, ox, oy, 7, b, 16, 1);

  // Dönen hedef açısı ψ (20° ↔ 70°)
  const psi = reduced ? 0.785 : lerp(0.28, 1.28, 0.5 + 0.5 * Math.sin(t * 0.55));
  const Rpx = 450;
  const tx = ox + Rpx * Math.cos(psi), ty = oy - Rpx * Math.sin(psi);
  D.line(ctx, ox, oy, tx, ty, { color: withAlpha(b, 0.55), lw: 1.8, dash: [5, 5] });

  // Gerçek yassı krep elipsi (LOS boyunca 18 px, çapraz 110 px)
  drawEllipse(ctx, tx, ty, 18, 112, psi, { stroke: a, fill: withAlpha(a, 0.2), lw: 3, glow: 14 });
  // Yanlış izotropik daire karşılaştırması
  D.circle(ctx, tx, ty, 78, { stroke: withAlpha(C.rose, 0.55), lw: 1.8, dash: [5, 5] });
  D.glowDot(ctx, tx, ty, 5.5, C.white, 14, 1);

  // Sabit 20 km'de küçük yuvarlağa yakın elips
  const tx2 = ox + 180 * Math.cos(0.45), ty2 = oy - 180 * Math.sin(0.45);
  drawEllipse(ctx, tx2, ty2, 18, 32, 0.45, { stroke: C.mint, fill: withAlpha(C.mint, 0.16), lw: 2.2 });
  D.text(ctx, 'Kısa menzil ≈ yuvarlak', tx2 + 26, ty2 + 6, { size: 11.5, family: 'mono', color: C.mint });
  D.text(ctx, 'Uzak menzil = YASSI KREP', tx - 140, ty - 75, { size: 12.5, family: 'mono', weight: 700, color: a });

  // Sağ panel: Jakobiyen ve ρ_xy okuması
  const sR = 10, sC = 100;
  const c2 = Math.cos(psi) ** 2, s2 = Math.sin(psi) ** 2, sc = Math.sin(psi) * Math.cos(psi);
  const sxx = sR * sR * c2 + sC * sC * s2;
  const syy = sR * sR * s2 + sC * sC * c2;
  const sxy = (sR * sR - sC * sC) * sc;
  const rhoXY = sxy / Math.sqrt(sxx * syy);

  D.panel(ctx, 970, 182, 550, 560, { fill: C.card, stroke: withAlpha(a, 0.28), r: 22 });
  D.text(ctx, 'JAKOBİYEN DÖNÜŞÜMÜ:  P_xy = J · P_Rψ · Jᵀ', 1004, 222, { size: 12, family: 'mono', weight: 600, color: a });
  metricCard(ctx, 1004, 256, 482, 104, 'BAKIŞ AÇISI (ψ)', `${(psi * 180 / Math.PI).toFixed(1)}°`, 'σ_R = 10 m · R·σ_ψ = 100 m', b, 1);
  metricCard(ctx, 1004, 378, 482, 104, 'KARTEZYEN EKSEN SİGMALARI', `σ_x = ${Math.sqrt(sxx).toFixed(1)} m  ·  σ_y = ${Math.sqrt(syy).toFixed(1)} m`, 'İkisinin de 100 m’den küçük görünmesi aldatıcıdır!', C.white, 1);
  metricCard(ctx, 1004, 500, 482, 104, 'KÖŞEGEN DIŞI KORELASYON (ρ_xy)', `${rhoXY >= 0 ? '+' : ''}${rhoXY.toFixed(3)}`, '45°’de ρ = −0,980 olur — asla ihmal edilemez!', C.rose, 1);
  D.paragraph(ctx, 'Köşegen dışı korelasyonu silerseniz çapraz hatayı eksik, radyal hatayı ise katbekat şişkin hesaplarsınız.', 1004, 646, 482, { size: 14.5, color: C.soft });
}

// SAHNE 4 — Hüzme Genişliği, Monopulse ve SNR (Gerçek Fotoğraf: Goldstone Anten)
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b, reduced } = E;
  E.header('Hüzme Genişliği, Monopulse ve SNR', 'Toplam (Σ) ve fark (Δ) kanalları hüzmenin onda birinden ince açısal doğruluk verir — ancak kalibrasyon tabanı alt sınırı çizer.');

  D.photoCard(ctx, 'img/history/dsn.webp', 80, 182, 330, 560, {
    accent: a, t, alignY: 0.48, badge: 'DAR HÜZME · θ_3dB ∝ λ/D', caption: 'Goldstone parabolik anten · NASA PD',
  });

  // Sağ-üst: Monopulse Σ ve Δ lobları + hedef açı okuması
  D.panel(ctx, 438, 182, 1082, 344, { fill: C.card, stroke: withAlpha(b, 0.3), r: 22 });
  D.text(ctx, 'MONOPULSE AÇI ÖLÇÜMÜ:  σ_θ = θ_3dB / (k_m · √(2·SNR))', 470, 220, { size: 12.5, family: 'mono', weight: 600, color: b });

  const gx = 500, gy = 252, gw = 950, gh = 226;
  const midX = gx + gw / 2, baseY = gy + gh * 0.72;
  D.line(ctx, gx, baseY, gx + gw, baseY, { color: 'rgba(255,255,255,0.2)', lw: 1.4 });
  D.line(ctx, midX, gy + 10, midX, gy + gh, { color: 'rgba(255,255,255,0.22)', lw: 1.4, dash: [4, 5] });

  // Toplam (Σ) kanalı (sinc benzeri çan)
  D.plot(ctx, (uu) => {
    const z = (uu - 0.5) * 6;
    return -Math.exp(-0.65 * z * z);
  }, { x: gx, y: baseY, w: gw, amp: 150, color: b, lw: 3, glow: 12 });

  // Fark (Δ) kanalı (tek fonksiyon: merkezde sıfır, keskin eğim k_m)
  D.plot(ctx, (uu) => {
    const z = (uu - 0.5) * 6;
    return -1.45 * z * Math.exp(-0.75 * z * z);
  }, { x: gx, y: baseY, w: gw, amp: 135, color: a, lw: 2.8, glow: 10 });

  // Canlı hedef açısal sapması
  const off = reduced ? 0.12 : Math.sin(t * 1.3) * 0.16;
  const tx = gx + (0.5 + off) * gw;
  D.line(ctx, tx, gy + 16, tx, gy + gh, { color: C.mint, lw: 2, dash: [3, 4] });
  const z = off * 6;
  const dVal = -1.45 * z * Math.exp(-0.75 * z * z);
  D.glowDot(ctx, tx, baseY + dVal * 135, 6, C.mint, 16, 1);
  D.tag(ctx, tx, gy + 24, `Δ/Σ → θ̂ = ${(off * 4).toFixed(2)}°`, { color: '#07101a', bg: C.mint, size: 11.5, weight: 700, align: 'center' });
  D.text(ctx, 'Σ (Toplam Kanal)', midX + 82, gy + 54, { size: 12.5, family: 'mono', weight: 700, color: b });
  D.text(ctx, 'Δ (Fark Kanalı — eğim k_m)', midX + 168, baseY - 76, { size: 12.5, family: 'mono', weight: 700, color: a });

  // Sağ-alt 3 kart
  metricCard(ctx, 438, 550, 344, 192, 'HÜZME GENİŞLİĞİ', 'θ_3dB = 2,0°', 'Daha büyük anten D → daha dar hüzme', b, 1);
  metricCard(ctx, 806, 550, 344, 192, '16 dB SNR MONOPULSE', 'σ_θ ≈ 2,45 mrad', 'θ_3dB / (1,6·√80) ≈ 0,14° (< θ/14)', C.mint, 1);
  metricCard(ctx, 1174, 550, 346, 192, 'KALİBRASYON TABANI', 'σ_taban = 0,8 mrad', 'Radom kırılması & montaj artığı alt sınır', a, 1);
}

export function renderCh05(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
