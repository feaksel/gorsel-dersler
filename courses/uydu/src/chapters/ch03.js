// Bölüm 03 — Uzay Ortamı (4 sahne)
import * as D from '../engine/draw.js';
import * as O from '../engine/orbit.js';

const { TAU, clamp, lerp, ease, prog, appear, withAlpha, mod, rand } = D;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// --- s1 Vakum ve ışıma -------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Vakum ve Işımayla Isı Dengesi', 'Uzayda ısı iletimi ve taşıma yoktur; güneşte +120 °C, gölgede −150 °C arasında ışıma dengelenir.');
  // Güneş (solda)
  const sunX = 112, sunY = 300;
  const sg = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, 84);
  sg.addColorStop(0, 'rgba(255,236,180,1)'); sg.addColorStop(0.35, 'rgba(255,190,90,0.7)'); sg.addColorStop(1, 'rgba(255,150,60,0)');
  ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(sunX, sunY, 84, 0, TAU); ctx.fill();
  D.circle(ctx, sunX, sunY, 26, { fill: '#ffd98a' });
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * TAU + t * 0.25;
    D.line(ctx, sunX + Math.cos(ang) * 34, sunY + Math.sin(ang) * 34, sunX + Math.cos(ang) * (46 + 6 * Math.sin(t * 2 + i)), sunY + Math.sin(ang) * (46 + 6 * Math.sin(t * 2 + i)), { color: 'rgba(255,214,140,0.55)', lw: 2.2 });
  }
  D.text(ctx, 'S₀ = 1 361 W/m²', 74, 176, { size: 12, family: 'mono', weight: 600, color: '#ffd98a' });
  // Güneş ışınları (foton dalgaları)
  for (let k = 0; k < 5; k++) {
    const yy = 250 + k * 30;
    const ph = mod(t * 0.5 + k * 0.2, 1);
    D.arrow(ctx, 166, yy, 320 + ph * 26, yy, { color: withAlpha('#ffd166', 0.42), lw: 1.4, head: 7, dash: [4, 5] });
  }
  // Uydu kutusu
  const bx = 390, by = 300, bw = 300, bh = 220;
  D.panel(ctx, bx, by, bw, bh, { fill: 'rgba(12,22,40,0.92)', stroke: 'rgba(226,238,253,0.5)', r: 14, shadow: true });
  // Güneşe bakan yüzey (sol) sıcak, gölge yüzey (sağ) soğuk
  const hot = ctx.createLinearGradient(bx, 0, bx + 80, 0);
  hot.addColorStop(0, 'rgba(255,140,80,0.72)'); hot.addColorStop(1, 'rgba(255,140,80,0)');
  ctx.fillStyle = hot; ctx.fillRect(bx + 2, by + 2, 90, bh - 4);
  const cold = ctx.createLinearGradient(bx + bw - 80, 0, bx + bw, 0);
  cold.addColorStop(0, 'rgba(90,160,255,0)'); cold.addColorStop(1, 'rgba(90,160,255,0.62)');
  ctx.fillStyle = cold; ctx.fillRect(bx + bw - 82, by + 2, 80, bh - 4);
  D.text(ctx, 'α · güneş soğurma', bx + 22, by + 34, { size: 10.8, family: 'mono', weight: 600, color: '#ffb18c' });
  D.text(ctx, 'ε · kızılötesi ışıma', bx + bw - 20, by + 34, { size: 10.8, family: 'mono', weight: 600, color: '#9fc6ff', align: 'right' });
  // Cihaz içi
  D.roundRect(ctx, bx + 96, by + 78, 108, 72, 8); ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.lineWidth = 1.2; ctx.stroke();
  D.text(ctx, 'ELEKTRONİK', bx + 150, by + 112, { size: 10, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.8)', align: 'center' });
  D.text(ctx, 'P_iç', bx + 150, by + 132, { size: 10, family: 'mono', color: '#f6b64e', align: 'center' });
  // Işıma dalgaları (dışarı doğru)
  for (let k = 0; k < 4; k++) {
    const ph = mod(t * 0.6 + k * 0.25, 1);
    const r = 16 + ph * 44;
    D.plot(ctx, (uu) => Math.sin(uu * TAU * 2.5 - t * 5) * 5, { x: bx + bw + 10, y: by + 48 + k * 42, w: r * 0.9, amp: 1.1, color: '#ff9b6a', lw: 1.8, alpha: 0.8 * (1 - ph) + 0.1, samples: 60 });
    D.plot(ctx, (uu) => Math.sin(uu * TAU * 2.5 - t * 5) * 5, { x: bx + 34, y: by + bh + 12 + k * 4, w: r * 0.9, amp: 1.1, color: '#8fb4ff', lw: 1.8, alpha: 0.7 * (1 - ph) + 0.1, samples: 60 });
  }
  D.text(ctx, 'ışıma ile ısı atılır →', bx + bw + 24, by + 4, { size: 11, family: 'mono', color: 'rgba(255,177,140,0.85)' });
  // Sıcaklık göstergeleri
  const tHot = 121 + 5 * Math.sin(t * 0.9);
  const tCold = -148 - 4 * Math.sin(t * 0.8);
  const tx = 390, ty = 560;
  D.panel(ctx, tx, ty, 144, 130, { fill: 'rgba(255,120,70,0.08)', stroke: 'rgba(255,150,100,0.3)', r: 14 });
  D.text(ctx, 'GÜNEŞLİ YÜZ', tx + 16, ty + 26, { size: 9.6, family: 'mono', weight: 600, color: '#ffb18c', ls: 0.8 });
  D.text(ctx, `+${tHot.toFixed(0)} °C`, tx + 16, ty + 68, { size: 30, family: 'display', weight: 600, color: '#ffd0b8', ls: -0.5 });
  D.text(ctx, 'T ≈ 394 K', tx + 16, ty + 100, { size: 11, family: 'mono', color: 'rgba(255,220,204,0.72)' });
  const cx2 = 548, cy2 = 560;
  D.panel(ctx, cx2, cy2, 144, 130, { fill: 'rgba(90,160,255,0.08)', stroke: 'rgba(120,180,255,0.3)', r: 14 });
  D.text(ctx, 'GÖLGE YÜZ', cx2 + 16, cy2 + 26, { size: 9.6, family: 'mono', weight: 600, color: '#9fc6ff', ls: 0.8 });
  D.text(ctx, `${tCold.toFixed(0)} °C`, cx2 + 16, cy2 + 68, { size: 30, family: 'display', weight: 600, color: '#c8e1ff', ls: -0.5 });
  D.text(ctx, 'T ≈ 125 K', cx2 + 16, cy2 + 100, { size: 11, family: 'mono', color: 'rgba(204,224,255,0.72)' });

  // Sağ panel: Stefan-Boltzmann ve kaplama seçimi
  const P = { x: 860, y: 178, w: 670, h: 562 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.82)', stroke: 'rgba(255,255,255,0.1)', r: 22, shadow: true });
  D.text(ctx, 'IŞIMA DENGESİ', P.x + 26, P.y + 34, { size: 11, family: 'mono', weight: 600, color: a, ls: 1.3 });
  D.text(ctx, 'P = ε · σ · A · T⁴', P.x + 26, P.y + 84, { size: 36, family: 'display', weight: 600, color: '#f7f9fd', ls: -0.5 });
  D.text(ctx, 'α·S₀ = ε·σ·T⁴  →  T = ( α S₀ / ε σ )^¼', P.x + 26, P.y + 128, { size: 19, family: 'mono', weight: 600, color: b });
  D.line(ctx, P.x + 26, P.y + 152, P.x + P.w - 26, P.y + 152, { color: 'rgba(255,255,255,0.09)', lw: 1 });
  D.text(ctx, 'KAPLAMA ORANI α/ε → DENGE SICAKLIĞI (tek yüz ışıyan plaka)', P.x + 26, P.y + 180, { size: 9.8, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.6)', ls: 0.7 });
  const coats = [
    { l: 'Beyaz boya · α/ε = 0,3', T: 292, c: '#9fc6ff' },
    { l: 'Gri yüzey · α/ε = 1,0', T: 394, c: '#5ad7e8' },
    { l: 'Koyu yüzey · α/ε = 3,0', T: 518, c: '#ff9b6a' },
  ];
  coats.forEach((c, i) => {
    const yy = P.y + 210 + i * 52;
    D.text(ctx, c.l, P.x + 28, yy, { size: 12.2, family: 'mono', weight: 600, color: 'rgba(232,242,254,0.86)' });
    D.text(ctx, `${c.T} K · ${c.T - 273} °C`, P.x + P.w - 28, yy, { size: 12.2, family: 'mono', weight: 600, color: c.c, align: 'right' });
    D.roundRect(ctx, P.x + 28, yy + 12, P.w - 56, 13, 6); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    D.roundRect(ctx, P.x + 28, yy + 12, (P.w - 56) * (c.T / 600) * (0.98 + 0.02 * Math.sin(t * 2 + i)), 13, 6); ctx.fillStyle = withAlpha(c.c, 0.8); ctx.fill();
  });
  // Termal döngü grafiği
  const gx = P.x + 28, gy = P.y + 410, gw = P.w - 56, gh = 96;
  D.panel(ctx, gx, gy, gw, gh, { fill: 'rgba(4,8,16,0.55)', stroke: 'rgba(255,255,255,0.07)', r: 12 });
  D.text(ctx, 'YÖRÜNGE SICAKLIK DÖNGÜSÜ (güneşli ↔ gölge)', gx + 12, gy + 20, { size: 9.4, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.58)', ls: 0.7 });
  const phase = mod(t * 0.15, 1);
  D.plot(ctx, (uu) => Math.sin(uu * TAU * 2 - t * 0.9) * 0.65 + Math.sin(uu * TAU * 4 - t * 1.8) * 0.12, { x: gx + 16, y: gy + 58, w: gw - 32, amp: 26, color: '#ffb18c', lw: 2.2, samples: 160, glow: 8 });
  D.line(ctx, gx + 16 + (gw - 32) * phase, gy + 30, gx + 16 + (gw - 32) * phase, gy + gh - 12, { color: 'rgba(255,255,255,0.35)', lw: 1 });
  D.glowDot(ctx, gx + 16 + (gw - 32) * phase, gy + 58 + 26 * (Math.sin(phase * TAU * 2 - t * 0.9) * 0.65 + Math.sin(phase * TAU * 4 - t * 1.8) * 0.12), 4, '#fff', 10, 1);
  D.text(ctx, 'İletim ve konveksiyon yok · yalnızca ışıma + ısıtıcı/radyatör', P.x + 28, P.y + 540, { size: 11.4, family: 'mono', color: 'rgba(216,230,247,0.65)' });
}

// --- s2 Radyasyon kuşakları -------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Radyasyon Kuşakları ve Tek Olaylar', 'Van Allen kuşakları yüklü parçacıkları yakalar; tek parçacık bellekte bir biti çevirebilir.');
  const cx = 450, cy = 476, R = 94;
  // Manyetik alan çizgileri
  ctx.save();
  for (let k = -3; k <= 3; k++) {
    if (k === 0) continue;
    const spread = k * 0.36;
    ctx.beginPath();
    for (let i = 0; i <= 50; i++) {
      const th = lerp(-0.5, Math.PI + 0.5, i / 50);
      const rr = R * (1.18 + Math.abs(k) * 0.72) * Math.pow(Math.abs(Math.sin(th)), 0.75) + R * 0.12;
      const x = cx + Math.cos(th) * rr * (1 + spread * 0.35);
      const y = cy - Math.sin(th) * rr * 1.12;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = withAlpha('#8fb4ff', 0.18 + 0.08 * (3 - Math.abs(k)));
    ctx.lineWidth = 1.2; ctx.setLineDash([3, 6]); ctx.stroke();
  }
  ctx.restore();
  // Radyasyon kuşakları (halka bölgeler)
  const belt = (rIn, rOut, col, alpha) => {
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, rOut, 0, TAU); ctx.arc(cx, cy, rIn, 0, TAU, true);
    ctx.fillStyle = withAlpha(col, alpha); ctx.fill('evenodd');
    ctx.restore();
  };
  belt(R * 1.14, R * 1.5, '#ff9b6a', 0.2);
  belt(R * 2.05, R * 2.9, '#a78bfa', 0.16);
  O.drawEarth(ctx, cx, cy, R, { spin: t * 0.07, tilt: -0.22, sunAngle: -0.55 + 0.15 * Math.sin(t * 0.1), accent: a, accent2: b });
  // Tuzağa yakalanmış parçacıklar (alan çizgileri üzerinde spiral)
  for (let i = 0; i < 42; i++) {
    const beltSel = i % 3 === 0 ? 1 : 0;
    const rr = beltSel ? R * (2.12 + rand(i * 1.7) * 0.7) : R * (1.2 + rand(i * 2.3) * 0.26);
    const th = mod(t * (0.16 + rand(i * 4.1) * 0.22) + rand(i * 5.3) * TAU, TAU);
    const x = cx + Math.cos(th) * rr, y = cy - Math.sin(th) * rr * 0.92;
    D.circle(ctx, x, y, 1.8 + rand(i * 2.9) * 1.4, { fill: beltSel ? '#c4b5fd' : '#ffb18c', alpha: 0.6 + 0.35 * Math.sin(t * 3 + i) });
  }
  // LEO uydusu (gerçek ölçek)
  const orbR = R * ((O.RE + 400) / O.RE);
  D.circle(ctx, cx, cy, orbR, { stroke: withAlpha('#f6b64e', 0.6), lw: 1.5 });
  const ang = t * 0.7 + 2.0;
  const sx = cx + Math.cos(ang) * orbR, sy = cy + Math.sin(ang) * orbR;
  O.drawSat(ctx, sx, sy, 0.46, { color: '#f6b64e', color2: b, rot: ang + 1.2, t });
  D.tag(ctx, sx, sy + 30, 'LEO 400 km', { color: '#1a0c08', bg: '#f6b64e', size: 9.8, weight: 700, upper: false });
  // Kuşak etiketleri
  D.line(ctx, cx + 120, cy - 98, cx + 200, cy - 166, { color: withAlpha('#ffb18c', 0.65), lw: 1.2 });
  D.text(ctx, 'İÇ KUŞAK · ~1 000–6 000 km', cx + 206, cy - 170, { size: 10.8, family: 'mono', weight: 600, color: '#ffb18c' });
  D.line(ctx, cx + 240, cy + 120, cx + 300, cy + 152, { color: withAlpha('#c4b5fd', 0.7), lw: 1.2 });
  D.text(ctx, 'DIŞ KUŞAK · ~13 000–25 000 km', cx + 250, cy + 170, { size: 10.8, family: 'mono', weight: 600, color: '#c4b5fd' });
  D.text(ctx, 'Güney Atlantik Anomalisi: iç kuşak LEO irtifasına sarkar', 84, 700, { size: 10.8, family: 'mono', color: 'rgba(255,196,170,0.72)' });

  // Sağ panel
  const P = { x: 900, y: 178, w: 630, h: 300 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.82)', stroke: 'rgba(255,255,255,0.1)', r: 20, shadow: true });
  D.text(ctx, 'RADYASYONUN ELEKTRONİĞE ETKİSİ', P.x + 24, P.y + 32, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  const seuCount = 3 + Math.floor(mod(t * 0.5, 40));
  const dose = 12.4 + mod(t * 0.15, 18);
  const cards = [
    ['TOPLAM DOZ (TID)', `${dose.toFixed(1)} krad`, 'güneş hücresi kararır · eşik kayar', '#f6b64e', dose / 40],
    ['TEK OLAY BOZULMASI (SEU)', `${seuCount} bit`, 'ECC + periyodik bellek taraması', '#5ad7e8', (seuCount % 20) / 20],
    ['LATCH-UP', 'İzleniyor', 'aşırı akım → güç kesme + watchdog', '#ff9b6a', 0.25 + 0.08 * Math.sin(t * 2)],
  ];
  cards.forEach((c, i) => {
    const yy = P.y + 58 + i * 74;
    D.panel(ctx, P.x + 18, yy, P.w - 36, 62, { fill: 'rgba(255,255,255,0.028)', stroke: withAlpha(c[3], 0.22), r: 12 });
    D.text(ctx, c[0], P.x + 36, yy + 23, { size: 10.6, family: 'mono', weight: 600, color: c[3], ls: 0.6 });
    D.text(ctx, c[1], P.x + P.w - 36, yy + 26, { size: 18, family: 'display', weight: 600, color: '#f7f9fd', align: 'right' });
    D.text(ctx, c[2], P.x + 36, yy + 46, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.6)' });
    D.roundRect(ctx, P.x + P.w - 164, yy + 44, 128, 5, 2.5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    D.roundRect(ctx, P.x + P.w - 164, yy + 44, 128 * clamp(c[4], 0.04, 1), 5, 2.5); ctx.fillStyle = c[3]; ctx.fill();
  });
  // Önlem çipleri
  D.text(ctx, 'KORUMA: ECC bellek · watchdog · radyasyona dayanıklı bileşen · zırh', P.x + 24, P.y + 292, { size: 10.6, family: 'mono', color: withAlpha(b, 0.8) });

  // ISS fotoğrafı
  const ph = { x: 900, y: 494, w: 630, h: 246 };
  D.panel(ctx, ph.x, ph.y, ph.w, ph.h, { fill: 'rgba(6,11,22,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  D.photoCard(ctx, 'img/history/iss.webp', ph.x + 12, ph.y + 12, 340, 222, {
    r: 12, accent: b, stroke: withAlpha(b, 0.35), alignY: 0.42, t, kenBurns: 0.05, badge: '400 km', caption: 'ISS · 400 km irtifa', shadow: false,
  });
  D.text(ctx, 'Uluslararası Uzay İstasyonu', ph.x + 370, ph.y + 46, { size: 18, family: 'display', weight: 600, color: '#f6f9fd', ls: -0.3 });
  D.paragraph(ctx, '400 km irtifada iç kuşağın alt kenarını sıyırır; Güney Atlantik Anomalisi geçişlerinde doz hızı belirgin artar. Radyasyon dozu, görev ömrünü belirleyen sessiz saattir.', ph.x + 370, ph.y + 78, 236, { size: 12, weight: 500, color: 'rgba(216,230,247,0.76)', lh: 1.5, maxLines: 5 });
  D.text(ctx, 'Foto: NASA / STS-132 · Public domain, Wikimedia Commons', ph.x + 370, ph.y + 208, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.52)', maxWidth: 240 });
}

// --- s3 Atomik oksijen ve enkaz ---------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Atomik Oksijen ve Yörünge Çöpü', 'LEO’da seyrek oksijen 8 km/s ile aşındırır; roket kademeleri ve parçalar yörüngeyi paylaşır.');
  // Sol: atomik oksijen erozyonu
  const L = { x: 70, y: 186, w: 720, h: 546 };
  D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(6,11,22,0.78)', stroke: 'rgba(255,255,255,0.09)', r: 20 });
  D.text(ctx, 'ATOMİK OKSİJEN EROZYONU · LEO 200–800 km', L.x + 24, L.y + 30, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.1 });
  // Malzeme katmanı
  const mx = 330, my = 286, mw = 330, mh = 250;
  D.roundRect(ctx, mx, my, mw, mh, 12); ctx.fillStyle = 'rgba(30,48,74,0.9)'; ctx.fill(); ctx.strokeStyle = 'rgba(190,215,250,0.4)'; ctx.lineWidth = 1.6; ctx.stroke();
  // Aşınan yüzey (erişen çentikler)
  ctx.save();
  ctx.beginPath(); ctx.moveTo(mx, my + 20);
  for (let i = 0; i <= 22; i++) {
    const yy = my + 20 + (i / 22) * (mh - 40);
    const notch = (0.5 + 0.5 * Math.sin(i * 1.7 + t * 0.8)) * (6 + 14 * mod(t * 0.14, 1));
    ctx.lineTo(mx + notch, yy);
  }
  ctx.lineTo(mx, my + mh - 20); ctx.closePath(); ctx.fillStyle = 'rgba(255,155,106,0.34)'; ctx.fill();
  ctx.restore();
  D.text(ctx, 'KAPTON / POLİMER YÜZEY', mx + mw / 2 + 20, my + 34, { size: 11, family: 'mono', weight: 600, color: 'rgba(226,238,253,0.85)', align: 'center' });
  D.text(ctx, 'aşınma cephesi', mx - 12, my + 12, { size: 10.4, family: 'mono', color: '#ffb18c', align: 'right' });
  // Gelen O atomları (soldan sağa hızlı)
  for (let i = 0; i < 36; i++) {
    const ph = mod(t * (0.9 + rand(i * 2.1) * 0.4) + rand(i * 4.7), 1);
    const yy = my + 20 + rand(i * 3.3 + 1) * (mh - 40);
    const xx = lerp(L.x + 30, mx - 6, ph);
    D.circle(ctx, xx, yy, 2.2 + rand(i * 1.3), { fill: i % 3 === 0 ? '#ffb18c' : b, alpha: 0.85 * Math.min(1, ph * 6, (1 - ph) * 8) });
    if (i % 4 === 0) D.line(ctx, xx - 12, yy, xx - 2, yy, { color: withAlpha(b, 0.35 * (1 - ph)), lw: 1.2 });
  }
  // Sıçrayan parçacıklar
  for (let i = 0; i < 14; i++) {
    const ph = mod(t * 0.8 + i / 14, 1);
    D.circle(ctx, mx + 6 + ph * 40, my + 40 + rand(i * 2.7) * (mh - 80) - ph * 22, 2.2 * (1 - ph), { fill: '#ffd166', alpha: (1 - ph) * 0.7 });
  }
  // Hız oku
  D.arrow(ctx, L.x + 28, L.y + 418, L.x + 190, L.y + 418, { color: '#ff9b6a', lw: 3, head: 10 });
  D.text(ctx, 'uydu hızı ≈ 7,5–8 km/s', L.x + 28, L.y + 400, { size: 11.2, family: 'mono', weight: 600, color: '#ffb18c' });
  D.text(ctx, 'O + yüzey → uçucu oksitler · kütle kaybı', L.x + 28, L.y + 446, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.62)' });
  // Alt bilgi kartları
  const notes = [
    ['ATOMİK OKSİYEN', 'Güneş UV’si O₂’yi böler; 8 km/s çarpma enerjisi polimer bağlarını koparır.'],
    ['SÜRÜKLEME', 'Seyrek atmosfer uyduyu yavaşça alçaltır; yükseklik ve güneş etkinliği ömür belirler.'],
    ['ENKAZ HIZI', 'LEO’da tipik çarpışma hızı ~10–15 km/s; 1 cm parça ciddi hasar verebilir.'],
  ];
  notes.forEach((n, i) => {
    const x = L.x + 22 + i * 230, y = L.y + 474;
    D.panel(ctx, x, y, 216, 56, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.07)', r: 10 });
    D.text(ctx, n[0], x + 12, y + 19, { size: 9.4, family: 'mono', weight: 600, color: b, ls: 0.7 });
    D.paragraph(ctx, n[1], x + 12, y + 35, 192, { size: 9.6, weight: 500, color: 'rgba(212,226,246,0.68)', lh: 1.3, maxLines: 2 });
  });

  // Sağ: Dünya ve enkaz halkaları
  const cx = 1170, cy = 438, R = 42;
  const scale = R / O.RE;
  const rLEO = (O.RE + 700) * scale; // ~46,6
  const rMEO = (O.RE + 20200) * scale; // ~175
  const rGEO = (O.RE + 35786) * scale; // ~278
  D.circle(ctx, cx, cy, rLEO, { stroke: withAlpha('#ff9b6a', 0.35), lw: 1.2 });
  D.circle(ctx, cx, cy, rMEO, { stroke: withAlpha('#c4b5fd', 0.3), lw: 1.2, dash: [4, 6] });
  D.circle(ctx, cx, cy, rGEO, { stroke: withAlpha('#6ee7a8', 0.34), lw: 1.2 });
  O.drawEarth(ctx, cx, cy, R, { spin: t * 0.08, tilt: -0.22, sunAngle: -0.5 + 0.16 * Math.sin(t * 0.1), accent: a, accent2: b, grid: false });
  // Enkaz noktaları
  for (let i = 0; i < 160; i++) {
    const zone = i % 10; // çoğu LEO'da
    let rr, sp;
    if (zone < 6) { rr = rLEO * (0.95 + rand(i * 2.3) * 0.16); sp = 0.55 + rand(i * 3.1) * 0.3; }
    else if (zone < 8) { rr = rMEO * (0.96 + rand(i * 2.7) * 0.08); sp = 0.12 + rand(i * 3.9) * 0.08; }
    else { rr = rGEO * (0.99 + rand(i * 2.1) * 0.02); sp = 0.04 + rand(i * 3.3) * 0.03; }
    const th = t * sp * 0.45 + rand(i * 6.1) * TAU;
    const x = cx + Math.cos(th) * rr, y = cy + Math.sin(th) * rr;
    D.circle(ctx, x, y, 0.9 + rand(i * 1.7) * 1.2, { fill: zone < 6 ? '#ffb18c' : zone < 8 ? '#c4b5fd' : '#6ee7a8', alpha: 0.5 + 0.4 * rand(i * 4.2) });
  }
  // Ara sıra çarpışma parlaması (LEO)
  const flash = mod(t * 0.35, 1);
  if (flash < 0.22) {
    const a0 = 2.2 + Math.floor(t * 0.35) * 1.7;
    const fx = cx + Math.cos(a0) * rLEO, fy = cy + Math.sin(a0) * rLEO;
    D.glowDot(ctx, fx, fy, 5, '#ffd166', 18, 1 - flash / 0.22);
    D.circle(ctx, fx, fy, 8 + flash * 90, { stroke: withAlpha('#ffd166', (0.22 - flash) * 2.2), lw: 1.6 });
  }
  // Etiketler
  D.line(ctx, cx + rLEO * 0.8, cy - rLEO * 0.7, 1400, 300, { color: withAlpha('#ffb18c', 0.6), lw: 1.1 });
  D.text(ctx, 'LEO · yoğun enkaz', 1412, 300, { size: 10.6, family: 'mono', weight: 600, color: '#ffb18c' });
  D.line(ctx, cx - rMEO * 0.7, cy + rMEO * 0.7, 920, 694, { color: withAlpha('#c4b5fd', 0.6), lw: 1.1 });
  D.text(ctx, 'MEO · seyrek', 884, 712, { size: 10.4, family: 'mono', color: '#c4b5fd' });
  D.line(ctx, cx + rGEO * 0.7, cy + rGEO * 0.72, 1470, 690, { color: withAlpha('#6ee7a8', 0.6), lw: 1.1 });
  D.text(ctx, 'GEO · sabit halka', 1356, 712, { size: 10.4, family: 'mono', color: '#6ee7a8' });
  D.text(ctx, 'özgün şematik yoğunluk · gerçek ölçek Dünya ve yörüngeler', 920, 700, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.48)' });
}

// --- s4 Tutulma --------------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Tutulma: Güneşsiz Kalan Yörünge', 'LEO’da her turun yaklaşık %35–38’i gölgede geçer; batarya ve termal denge buna göre boyutlanır.');
  const cx = 430, cy = 486, R = 142;
  // Güneş ışınları (sağdan sola)
  for (let k = 0; k < 7; k++) {
    const yy = 240 + k * 62;
    const ph = mod(t * 0.25 + k * 0.13, 1);
    D.line(ctx, 1560 - ph * 40, yy, cx + R + 18, yy, { color: 'rgba(255,214,140,0.2)', lw: 1.6, dash: [8, 10] });
  }
  D.circle(ctx, 1510, 240, 26, { fill: '#ffd98a', alpha: 0.88 });
  D.text(ctx, 'güneş ışığı →', 1500, 292, { size: 10.6, family: 'mono', color: '#ffd98a', align: 'right' });
  // Gölge konisi (solda)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - R * 0.98, cy - R * 0.2);
  ctx.lineTo(60, cy - R * 1.2);
  ctx.lineTo(60, cy + R * 1.2);
  ctx.lineTo(cx - R * 0.98, cy + R * 0.2);
  ctx.closePath();
  const sg = ctx.createLinearGradient(cx - R, 0, 60, 0);
  sg.addColorStop(0, 'rgba(2,4,10,0.72)'); sg.addColorStop(1, 'rgba(2,4,10,0.1)');
  ctx.fillStyle = sg; ctx.fill();
  ctx.restore();
  D.text(ctx, 'Dünya gölgesi', 96, cy - R * 1.05, { size: 11, family: 'mono', weight: 600, color: 'rgba(196,181,253,0.8)' });
  O.drawEarth(ctx, cx, cy, R, { spin: t * 0.05, tilt: -0.22, sunAngle: 0.15, accent: a, accent2: b });
  // Yörünge (gerçek ölçek 550 km)
  const orbR = R * ((O.RE + 550) / O.RE);
  D.circle(ctx, cx, cy, orbR, { stroke: withAlpha(b, 0.42), lw: 1.6 });
  // Gölgedeki yay vurgusu: x < cx ve |y-cy| < R
  const angIn = Math.acos((cx - cx) / orbR); // gölge giriş açıları x = cx - ? yatay konum cx - R? gölge silindiri |x-cx| < R & x side left: x < cx - sqrt? Dünya yarıçapı R, gölge sol yarıda x<cx where |y-cy| < R
  // Gölge yayı: x < cx, |y-cy| <= R → sin(ang) aralığı: y-cy = orbR sin ang, |...| <= R → |sin ang| <= R/orbR = 0.9205
  const aLim = Math.asin(clamp(R / orbR, -1, 1));
  ctx.save();
  ctx.strokeStyle = 'rgba(196,181,253,0.65)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(cx, cy, orbR, Math.PI - aLim, Math.PI + aLim); ctx.stroke();
  ctx.restore();
  // Uydu canlı
  const ang = mod(-t * 0.62 + 0.9, TAU);
  const sx = cx + Math.cos(ang) * orbR, sy = cy + Math.sin(ang) * orbR;
  const inShadow = sx < cx && Math.abs(sy - cy) < R;
  O.drawSat(ctx, sx, sy, 0.55, { color: inShadow ? '#8fb4ff' : a, color2: b, rot: ang + Math.PI / 2, t });
  // Batarya ve sıcaklık göstergeleri
  const bat = inShadow ? clamp(1 - mod(u * 1.2 + 0.2, 1) * 0.2, 0, 1) : 0.92;
  const temp = inShadow ? -18 : 26;
  const B = { x: 70, y: 640, w: 500, h: 92 };
  D.panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(6,11,22,0.8)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
  D.text(ctx, inShadow ? 'GÖLGEDE · BATARYA DEŞARJ' : 'GÜNEŞLİ · BATARYA ŞARJ', B.x + 18, B.y + 26, { size: 10.2, family: 'mono', weight: 600, color: inShadow ? '#c4b5fd' : '#6ee7a8', ls: 0.8 });
  D.text(ctx, `batarya %${Math.round(bat * 100)}`, B.x + 18, B.y + 60, { size: 19, family: 'display', weight: 600, color: '#f5f9fe' });
  D.roundRect(ctx, B.x + 176, B.y + 46, 180, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  D.roundRect(ctx, B.x + 176, B.y + 46, 180 * bat, 12, 6); ctx.fillStyle = inShadow ? '#c4b5fd' : '#6ee7a8'; ctx.fill();
  D.text(ctx, `T ≈ ${temp} °C`, B.x + B.w - 18, B.y + 60, { size: 19, family: 'display', weight: 600, color: inShadow ? '#c4b5fd' : '#ffd0a8', align: 'right' });

  // Sağ panel
  const P = { x: 880, y: 178, w: 650, h: 556 };
  D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,12,24,0.82)', stroke: 'rgba(255,255,255,0.1)', r: 22, shadow: true });
  D.text(ctx, 'TUTULMA ORANI VE BETA AÇISI', P.x + 26, P.y + 34, { size: 10.8, family: 'mono', weight: 600, color: a, ls: 1.2 });
  D.text(ctx, 'f_e = (1/π) · arccos( √(r²−R⊕²) / (r cos β) )', P.x + 26, P.y + 76, { size: 18, family: 'mono', weight: 600, color: '#f4f8fd' });
  // 550 km sayıları
  const T = O.orbitPeriod(O.RE + 550);
  const fe = O.eclipseFraction(O.RE + 550, 0);
  const stats = [
    ['Yörünge periyodu T', `${(T / 60).toFixed(1)} dk`],
    ['Tutulma oranı (β=0)', `%${(fe * 100).toFixed(1)}`],
    ['Gölge süresi', `${(T * fe / 60).toFixed(1)} dk`],
    ['Güneşli süre', `${(T * (1 - fe) / 60).toFixed(1)} dk`],
  ];
  stats.forEach((s, i) => {
    const xx = P.x + 28 + (i % 2) * 300, yy = P.y + 128 + Math.floor(i / 2) * 62;
    D.panel(ctx, xx, yy, 282, 50, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.07)', r: 10 });
    D.text(ctx, s[0], xx + 14, yy + 18, { size: 10.2, family: 'mono', color: 'rgba(202,220,244,0.55)' });
    D.text(ctx, s[1], xx + 268, yy + 36, { size: 19, family: 'display', weight: 600, color: '#f5f9fe', align: 'right' });
  });
  // f_e vs beta grafiği
  const gx = P.x + 34, gy = P.y + 274, gw = P.w - 68, gh = 196;
  D.panel(ctx, gx - 14, gy - 26, gw + 28, gh + 62, { fill: 'rgba(4,8,16,0.52)', stroke: 'rgba(255,255,255,0.07)', r: 14 });
  D.text(ctx, 'TUTULMA ORANI — BETA AÇISI β (550 km)', gx, gy - 6, { size: 9.8, family: 'mono', weight: 600, color: 'rgba(206,222,244,0.6)', ls: 0.7 });
  const xOfB = (bdeg) => gx + (bdeg / 90) * gw;
  const yOfF = (f) => gy + 24 + gh - 16 - f * (gh - 34);
  [0, 0.1, 0.2, 0.3, 0.4].forEach((f) => {
    const yy = yOfF(f);
    D.line(ctx, gx, yy, gx + gw, yy, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    D.text(ctx, `%${Math.round(f * 100)}`, gx - 8, yy, { size: 9.5, family: 'mono', color: 'rgba(206,222,244,0.48)', align: 'right', baseline: 'middle' });
  });
  const pts = [];
  for (let b = 0; b <= 90; b += 2) { const val = O.eclipseFraction(O.RE + 550, b); pts.push([xOfB(b), yOfF(val)]); }
  D.polygon(ctx, pts, { fill: null, closed: false, stroke: b, lw: 2.8 });
  const betaNow = 34 + 34 * Math.sin(t * 0.35);
  const feNow = O.eclipseFraction(O.RE + 550, betaNow);
  const bx = xOfB(betaNow), by = yOfF(feNow);
  D.line(ctx, bx, gy + 14, bx, gy + gh - 2, { color: withAlpha(a, 0.4), lw: 1.2, dash: [3, 5] });
  D.glowDot(ctx, bx, by, 5, a, 14, 1);
  D.tag(ctx, bx + 12, by - 18, `β = ${betaNow.toFixed(0)}° · f_e = %${(feNow * 100).toFixed(1)}`, { color: '#eef5ff', bg: 'rgba(8,13,24,0.92)', border: withAlpha(a, 0.34), size: 10, upper: false });
  [0, 30, 60, 90].forEach((bdeg) => D.text(ctx, `${bdeg}°`, xOfB(bdeg), gy + gh + 28, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'center' }));
  D.text(ctx, 'β > ~67° → uydu hiç gölgeye girmez (beta sabiti)', gx + gw, gy + gh + 48, { size: 10.4, family: 'mono', color: 'rgba(110,231,168,0.8)', align: 'right' });
}

export function renderCh03(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
