// Bölüm 06 — Manyetikler ve Termal (4 sahne)
import * as D from '../engine/draw.js';
import * as P from '../engine/power.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, text, tag, panel, roundRect, line, circle, glowDot, arrow, plot } = D;
const { scope, trace, refLine, cursorLine, flow, photo, block, coil, cap, mosfet, diode, transformer, meter, legend, sin, gateBi } = P;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

export function renderCh06(E) {
  E.backdrop();
  const s = E.sceneIndex;
  if (s === 0) scene1(E);
  else if (s === 1) scene2(E);
  else if (s === 2) scene3(E);
  else scene4(E);
}

// ---------------------------------------------------------------------------
// 06-1 Endüktör tasarımı
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Endüktör Tasarımı ve Doygunluk', 'Hava aralığı enerjiyi boşlukta saklar; tepe akı yoğunluğu ferrit sınırı 0,3 T altında kalmalı.');
  // SOL: gapped core kesiti
  panel(ctx, 70, 196, 750, 566, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'HAVA ARALIKLI FERRİT ÇEKİRDEK · KESİT', 92, 228, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  // çekirdek: iki E parçası; sol bacak, sağ bacak, orta bacak? Basit çerçeve iki C nüve
  const cur = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 0.7));
  const I = 5 + 17 * (0.5 + 0.5 * Math.sin(t * 0.7)); // 5..22 A
  const B = 0.00852 * I; // L*I/(N Ae) = 10e-6*I/(10*100e-6) = 0.01*I? -> 10e-6/(1e-3)=0.01 T/A → 20A = 0.2 T
  // çerçeve
  const cx = 140, cy = 292, cw = 380, ch = 330, legW = 74;
  roundRect(ctx, cx, cy, cw, ch, 20); ctx.fillStyle = 'rgba(148,163,184,0.12)'; ctx.fill(); ctx.strokeStyle = 'rgba(203,213,225,0.4)'; ctx.lineWidth = 2; ctx.stroke();
  roundRect(ctx, cx + legW, cy + 56, cw - 2 * legW, ch - 112, 12); ctx.fillStyle = 'rgba(5,9,16,0.9)'; ctx.fill();
  // hava aralığı (üst orta bacakta): çekirdeği ikiye bölmüş gibi göster: yatay boşluk üst kolda
  const gapY = cy + 28;
  ctx.fillStyle = '#05070d'; ctx.fillRect(cx + legW + 4, gapY - 6, cw - 2 * legW - 8, 12);
  text(ctx, 'hava aralığı l_g ≈ 1,26 mm', cx + cw / 2, gapY - 14, { size: 10.4, family: 'mono', weight: 700, color: '#fde68a', align: 'center' });
  // akı çizgileri (çekirdek içinde dolaşan kapalı eğri) — canlı parçacıklar
  const loop = (s) => {
    // çekirdek merkez hattı boyunca dikdörtgen çevre: dönüş
    const x0 = cx + legW / 2, x1 = cx + cw - legW / 2, y0 = cy + 28, y1 = cy + ch - 28;
    const per = 2 * ((x1 - x0) + (y1 - y0));
    let d = mod(s, 1) * per;
    const w = x1 - x0, h = y1 - y0;
    if (d < w) return [x0 + d, y0];
    d -= w; if (d < h) return [x1, y0 + d];
    d -= h; if (d < w) return [x1 - d, y1];
    d -= w; return [x0, y1 - d];
  };
  for (let k = 0; k < 14; k++) {
    const p = mod(k / 14 + t * (0.05 + 0.12 * cur), 1);
    const [fx, fy] = loop(p);
    const edge = Math.min(fx - cx, cx + cw - fx, fy - cy, cy + ch - fy);
    glowDot(ctx, fx, fy, 2.6 + 1.6 * cur, '#fde68a', 10, 0.4 + 0.45 * cur * (edge > 20 ? 1 : 0.5));
  }
  // sargı (sol bacak çevresinde sarım halkaları)
  for (let k = 0; k < 7; k++) {
    const yy = cy + 78 + k * 30;
    ctx.save(); ctx.strokeStyle = withAlpha(accent, 0.85); ctx.lineWidth = 3.4; ctx.shadowColor = accent; ctx.shadowBlur = 8;
    ctx.beginPath(); ctx.ellipse(cx - 8, yy, 22, 9, 0, 0, TAU); ctx.stroke(); ctx.restore();
  }
  text(ctx, 'N = 10 sarım', cx - 34, cy + 62, { size: 10.4, family: 'mono', weight: 700, color: accent, align: 'center' });
  // kesit etiketi
  text(ctx, 'A_e = 100 mm²', cx + cw / 2 + 34, cy + ch - 16, { size: 10.4, family: 'mono', weight: 600, color: 'rgba(204,222,244,0.65)', align: 'center' });
  // akım ve akı çubukları
  text(ctx, `I_L = ${I.toFixed(1)} A  →  B_pk = ${B.toFixed(2)} T`, cx + cw + 26, 320, { size: 14, family: 'mono', weight: 700, color: '#f4f8fd' });
  meter(ctx, cx + cw + 26, 350, 248, { frac: B / 0.4, label: 'B_pk (sınır ≈ 0,35–0,4 T)', value: `${B.toFixed(2)} T`, color: B > 0.3 ? '#fb7185' : accent, h: 10 });
  meter(ctx, cx + cw + 26, 404, 248, { frac: I / 25, label: 'Endüktör akımı', value: `${I.toFixed(1)} A`, color: accent2, h: 10 });
  meter(ctx, cx + cw + 26, 458, 248, { frac: (B / 0.3), label: 'Doygunluk marjı (B/0,3 T)', value: B > 0.3 ? '⚠ sınıra yakın' : '✓ güvenli', color: B > 0.3 ? '#fb7185' : '#86efac', h: 10 });
  text(ctx, 'E = ½·L·I² = ½ × 10 µH × 20² = 2,0 mJ', cx + cw + 26, 514, { size: 11.4, family: 'mono', weight: 600, color: '#fde68a' });
  text(ctx, 'Enerjinin çoğu hava aralığında depolanır; aralık', cx + cw + 26, 540, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.58)' });
  text(ctx, 'endüktansı akımdan bağımsız ve kararlı kılar.', cx + cw + 26, 558, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.58)' });
  // alt açıklama
  text(ctx, 'Sarım sayısı N, kesit A_e, aralık l_g: endüktans N² ile artar, akı yoğunluğu N ile azalır.', 92, 742, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.54)' });

  // SAĞ ÜST: B–I eğrisi
  panel(ctx, 850, 196, 680, 292, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'AKI YOĞUNLUĞU B(I) VE DOYGUNLUK DİZİ', 872, 226, { size: 10.8, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  const gx = 900, gy = 250, gw = 596, gh = 190;
  const mapX = (i) => gx + (i / 30) * gw;
  const mapY = (b) => gy + gh - (b / 0.5) * gh;
  roundRect(ctx, gx, gy, gw, gh, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); roundRect(ctx, gx, gy, gw, gh, 8); ctx.clip();
  for (let b = 0.1; b <= 0.5; b += 0.1) { D.line(ctx, gx, mapY(b), gx + gw, mapY(b), { color: 'rgba(160,205,220,0.08)', lw: 1 }); text(ctx, `${b.toFixed(1)} T`, gx - 8, mapY(b) + 3, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right' }); }
  for (let i = 5; i <= 30; i += 5) { D.line(ctx, mapX(i), gy, mapX(i), gy + gh, { color: 'rgba(160,205,220,0.08)', lw: 1 }); text(ctx, `${i} A`, mapX(i), gy + gh + 16, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'center' }); }
  // B_sat bölgesi
  ctx.fillStyle = withAlpha('#fb7185', 0.1); ctx.fillRect(gx, mapY(0.5), gw, mapY(0.34) - mapY(0.5));
  D.line(ctx, gx, mapY(0.34), gx + gw, mapY(0.34), { color: withAlpha('#fb7185', 0.6), lw: 1.4, dash: [5, 5] });
  text(ctx, 'B_sat (sıcakta ≈ 0,34 T)', gx + gw - 8, mapY(0.34) - 6, { size: 9.4, family: 'mono', weight: 700, color: '#fca5a5', align: 'right' });
  // doğrusal çizgi + doygunluk
  ctx.strokeStyle = accent; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = accent; ctx.shadowBlur = 10;
  ctx.beginPath();
  for (let k = 0; k <= 160; k++) {
    const ii = (k / 160) * 30;
    const lin = 0.01 * ii;
    const sat = 0.42 * Math.tanh(lin / 0.42);
    const X = mapX(ii), Y = mapY(sat);
    if (!k) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
  }
  ctx.stroke(); ctx.shadowBlur = 0;
  glowDot(ctx, mapX(I), mapY(B), 6, '#fde68a', 14, 1);
  text(ctx, 'B = L·I / (N·A_e) = 0,2 T @ 20 A', gx + 14, gy + 20, { size: 11, family: 'mono', weight: 600, color: '#f7fafd' });
  ctx.restore();
  text(ctx, 'I (A)', gx + gw, gy + gh + 34, { size: 9.6, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right' });
  text(ctx, 'Doygunluk sonrası endüktans çöker, akım kontrolsüz yükselir.', 872, 472, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.55)' });

  // SAĞ ALT: formül kartları
  const cards = [
    ['ENDÜKTANS', 'L ≈ μ₀·N²·A_e / l_g', 'Hava aralığı manyetik direnci belirler. N=10, Ae=100 mm², L=10 µH → l_g ≈ 1,26 mm.'],
    ['AKI YOĞUNLUĞU', 'B_pk = L·I_pk / (N·A_e)', '10 µH, 20 A, 10 sarım, 100 mm² → 0,20 T. Ferrit sıcakta ≈ 0,3–0,35 T sınırının altında kalmalı.'],
    ['KAYIPLAR', 'P_cu = I_rms²·DCR + P_core', 'DCR 8 mΩ, 14 A etkin → 1,57 W bakır kaybı. Çekirdek kaybı frekans ve B ile hızla artar.'],
  ];
  cards.forEach(([ttl, f, desc], i) => {
    const x = 850 + i * 230, y = 508, w = 214, h = 254;
    panel(ctx, x, y, w, h, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 16 });
    text(ctx, ttl, x + 16, y + 28, { size: 10, family: 'mono', weight: 700, color: [accent, accent2, '#f472b6'][i], ls: 0.9 });
    text(ctx, f, x + 16, y + 66, { size: 15.5, family: 'mono', weight: 600, color: '#f7fafd' });
    D.paragraph(ctx, desc, x + 16, y + 96, w - 32, { size: 11, weight: 500, color: 'rgba(214,227,245,0.68)', lh: 1.52, maxLines: 8 });
  });
}

// ---------------------------------------------------------------------------
// 06-2 Transformatör ve çekirdek kayıpları
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Transformatör ve Çekirdek Kayıpları', 'Faraday: v = N·dΦ/dt. Çekirdek kaybı Steinmetz ile frekans ve akı yoğunluğuyla hızla büyür.');
  // SOL ÜST: foto
  photo(ctx, 'img/history/transformer.webp', 70, 196, 430, 256, { badge: '750 kV · ARŞİV', caption: 'Güç transformatörü · Wikimedia Commons', accent, t, alignY: 0.38 });
  // SOL ALT: malzeme kartları
  const mats = [
    ['Ferrit (MnZn)', '20 kHz–1 MHz', 'Düşük kayıp, yüksek özdirenç; B_sat ≈ 0,3–0,4 T', accent],
    ['Nanokristal', '10–100 kHz', 'Yüksek geçirgenlik ve doygunluk; pahalı, kırılgan', accent2],
    ['Amorf / sac', '50 Hz–10 kHz', 'Yüksek B_sat (≈1,5 T), düşük frekansta verimli', '#f472b6'],
  ];
  mats.forEach(([n, f, d, c], i) => {
    const x = 70 + i * 148, y = 470, w = 134, h = 292;
    panel(ctx, x, y, w, h, { fill: 'rgba(9,15,27,0.72)', stroke: withAlpha(c, 0.22), r: 14 });
    text(ctx, n, x + 12, y + 26, { size: 11.4, family: 'display', weight: 600, color: c });
    text(ctx, f, x + 12, y + 46, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.58)' });
    // mini kayıp-frekans eğrisi
    D.plot(ctx, (uu) => 0.3 + 0.55 * Math.pow(uu, 1.6), { x: x + 16, y: y + 150, w: w - 32, amp: -84, color: c, lw: 2.2, samples: 60 });
    D.line(ctx, x + 16, y + 150, x + w - 16, y + 150, { color: 'rgba(255,255,255,0.18)', lw: 1 });
    D.paragraph(ctx, d, x + 10, y + 182, w - 20, { size: 9.8, weight: 500, color: 'rgba(214,227,245,0.66)', lh: 1.45, maxLines: 6 });
  });

  // ORTA: transformatör + Faraday
  panel(ctx, 540, 196, 500, 260, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'FARADAY YASASI · v = N·dΦ/dt', 562, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  transformer(ctx, 660, 330, { color: accent, color2: accent2, t, power: 0.85 });
  // gerilim → akı üçgeni mini grafik
  const fx = 790, fy = 256, fw = 224, fh = 82;
  roundRect(ctx, fx, fy, fw, fh, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); roundRect(ctx, fx, fy, fw, fh, 8); ctx.clip();
  // v kare (üst), Φ üçgen (alt)
  ctx.strokeStyle = accent; ctx.lineWidth = 2; ctx.beginPath();
  for (let i = 0; i <= 120; i++) { const uu = i / 120; const v = mod(uu * 3 + t * 0.2, 1) < 0.5 ? 0.7 : -0.7; const X = fx + uu * fw, Y = fy + fh * 0.28 - v * 14; if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke();
  ctx.strokeStyle = accent2; ctx.lineWidth = 2.2; ctx.beginPath();
  for (let i = 0; i <= 180; i++) { const uu = i / 180; const tri = mod(uu * 3 + t * 0.2, 1); const b = tri < 0.5 ? -1 + tri * 4 : 3 - tri * 4; const X = fx + uu * fw, Y = fy + fh * 0.72 - b * 16; if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.restore();
  text(ctx, 'v (kare) → Φ (üçgen)', 672, 394, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.58)' });
  text(ctx, 'B_pk = V / (4·N·A_e·f)', 790, 432, { size: 12, family: 'mono', weight: 600, color: '#f4f8fd' });

  // SAĞ: Steinmetz eğrileri
  panel(ctx, 1060, 196, 470, 260, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'STEINMETZ · P_v = k·f^α·B^β', 1082, 226, { size: 11, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  const gx = 1134, gy = 250, gw = 364, gh = 160;
  roundRect(ctx, gx, gy, gw, gh, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  const mapX = (b) => gx + (b / 0.4) * gw, mapY = (pv) => gy + gh - (Math.min(pv, 600) / 600) * gh;
  [100, 200, 400].forEach((pv, i) => { D.line(ctx, gx, mapY(pv), gx + gw, mapY(pv), { color: 'rgba(160,205,220,0.08)', lw: 1 }); text(ctx, `${pv} kW/m³`, gx - 8, mapY(pv) + 3, { size: 8.8, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right' }); });
  [0.1, 0.2, 0.3, 0.4].forEach((b) => text(ctx, `${b}`, mapX(b), gy + gh + 16, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'center' }));
  text(ctx, 'B_pk (T)', gx + gw, gy + gh + 32, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.46)', align: 'right' });
  // ferrit eğrileri: 100k, 300k (P_v = k f^1.5 B^2.5) kalibre: 100 kHz 0,2 T → 150 kW/m³
  const curves = [[100e3, accent, 1], [300e3, '#f472b6', 1.5]];
  curves.forEach(([f, c, lw]) => {
    ctx.save(); ctx.strokeStyle = c; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = c; ctx.shadowBlur = 8;
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) { const b = (i / 80) * 0.4; const pv = 150 * Math.pow(f / 100e3, 1.5) * Math.pow(b / 0.2, 2.5); const X = mapX(b), Y = mapY(pv); if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
    ctx.stroke(); ctx.restore();
  });
  D.line(ctx, gx + 12, gy + 16, gx + 36, gy + 16, { color: accent, lw: 2.6 }); text(ctx, '100 kHz', gx + 44, gy + 20, { size: 9.4, family: 'mono', weight: 700, color: accent });
  D.line(ctx, gx + 12, gy + 34, gx + 36, gy + 34, { color: '#f472b6', lw: 2.6 }); text(ctx, '300 kHz', gx + 44, gy + 38, { size: 9.4, family: 'mono', weight: 700, color: '#f472b6' });
  glowDot(ctx, mapX(0.2), mapY(150), 5.4, '#fde68a', 12, 0.6 + 0.4 * Math.sin(t * 2.5));
  text(ctx, '0,2 T · 100 kHz → 150 kW/m³ (referans)', 1082, 438, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.58)' });

  // ALT: çekirdek kaybı örneği + karşılaştırma
  panel(ctx, 540, 470, 990, 292, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'ÇEKİRDEK KAYBI ÖRNEĞİ · V_e = 6 cm³', 562, 500, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  // denklem zinciri
  const steps = [
    ['P_v', '150 kW/m³', '100 kHz, 0,2 T'],
    ['V_e', '6 cm³ = 6×10⁻⁶ m³', 'ETD/EE çekirdek'],
    ['P_core', '150.000 × 6×10⁻⁶ = 0,90 W', 'çekirdek kaybı'],
    ['P_cu', 'I_rms²·DCR = 14² × 0,008 = 1,57 W', 'bakır kaybı'],
    ['Toplam', '2,47 W → ısı olarak dışarı', 'soğutma tasarımına girer'],
  ];
  steps.forEach(([l, v, s], i) => {
    const x = 562 + (i % 3) * 324, y = 524 + Math.floor(i / 3) * 84;
    panel(ctx, x, y, 306, 72, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
    text(ctx, l, x + 14, y + 22, { size: 10, family: 'mono', weight: 700, color: accent2, ls: 0.9 });
    text(ctx, v, x + 14, y + 44, { size: 12.4, family: 'mono', weight: 600, color: '#f7fafd' });
    text(ctx, s, x + 14, y + 62, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.5)' });
  });
  panel(ctx, 1210, 608, 306, 76, { fill: 'rgba(251,113,133,0.08)', stroke: 'rgba(251,113,133,0.28)', r: 12 });
  text(ctx, 'DAHA KÜÇÜK B, DAHA İYİ', 1224, 630, { size: 10, family: 'mono', weight: 700, color: '#fca5a5' });
  text(ctx, 'B %20 ↓ → kayıp ×(0,8)^2,5 = 0,57', 1224, 652, { size: 11.4, family: 'mono', weight: 600, color: '#f7fafd' });
  text(ctx, '0,90 W → 0,57 W · sarım artar, bakır değişir', 1224, 672, { size: 8.8, family: 'mono', color: 'rgba(255,220,225,0.7)' });
  // sağ alt not
  text(ctx, 'Sıcaklıkla doygunluk akısı düşer; ferrit 100 °C’de oda sıcaklığına göre %15–20 daha az akı taşır.', 562, 744, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.55)' });
}

// ---------------------------------------------------------------------------
// 06-3 Deri ve yakınlık etkisi
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Deri ve Yakınlık Etkisi', '50 Hz’de δ ≈ 9,3 mm, 100 kHz’de 0,21 mm: akım yüzeye sıkışır, sarım kaybı artar.');
  // SOL: iletken kesiti + akım dağılımı
  panel(ctx, 70, 196, 760, 320, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'SİLİNDİRİK İLETKEN · AKIM YOĞUNLUĞU', 92, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  const cx = 250, cy = 356, R = 104;
  const deltaPx = 13 + 6 * Math.sin(t * 1.1);
  // dış halka (deri bölgesi) sıcak; iç soğuk
  const g = ctx.createRadialGradient(cx, cy, R * 0.35, cx, cy, R);
  g.addColorStop(0, 'rgba(96,165,250,0.12)'); g.addColorStop(0.86, 'rgba(96,165,250,0.16)'); g.addColorStop(0.9, withAlpha(accent, 0.72)); g.addColorStop(1, withAlpha(accent, 0.92));
  circle(ctx, cx, cy, R, { fill: '#0a1524', stroke: 'rgba(203,213,225,0.4)', lw: 1.8 });
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R - 1, 0, TAU); ctx.fill();
  // deri kalınlığı ölçüsü
  D.line(ctx, cx + R - deltaPx, cy, cx + R + 36, cy, { color: '#fde68a', lw: 1.4, dash: [3, 3] });
  D.line(ctx, cx + R, cy + 24, cx + R + 36, cy + 24, { color: '#fde68a', lw: 1.4, dash: [3, 3] });
  D.arrow(ctx, cx + R + 26, cy, cx + R + 26, cy + 24, { color: '#fde68a', lw: 1.8, head: 7 });
  text(ctx, 'δ', cx + R + 40, cy + 16, { size: 13, family: 'mono', weight: 700, color: '#fde68a' });
  // akım yönü (sayfadan içeri): noktalar halkada
  for (let k = 0; k < 20; k++) {
    const a = (k / 20) * TAU + t * 0.15;
    const rr = R - 6 - (k % 3) * 3;
    glowDot(ctx, cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 2.4 + (k % 2), '#fff7e0', 8, 0.55 + 0.35 * Math.sin(t * 3 + k));
  }
  text(ctx, 'akım kesitin tamamına değil, yüzeydeki δ kabuğuna akar', 92, 494, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.58)' });
  // sağ iç: formül
  text(ctx, 'δ = √(ρ / (π·f·μ))', 440, 324, { size: 24, family: 'display', weight: 600, color: '#f7fafd' });
  text(ctx, 'Cu: ρ = 1,72×10⁻⁸ Ω·m, μ ≈ μ₀', 440, 358, { size: 10.8, family: 'mono', color: 'rgba(204,222,244,0.6)' });
  text(ctx, '50 Hz → 9,3 mm', 440, 394, { size: 12, family: 'mono', weight: 600, color: '#86efac' });
  text(ctx, '100 kHz → 0,21 mm', 440, 418, { size: 12, family: 'mono', weight: 600, color: accent });
  text(ctx, '1 MHz → 0,066 mm', 440, 442, { size: 12, family: 'mono', weight: 600, color: '#f472b6' });
  text(ctx, 'Tel çapı 2δ’dan kalınsa iç kısım boşa gider.', 440, 474, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.58)' });

  // SOL ALT: δ(f) grafiği
  panel(ctx, 70, 532, 760, 230, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'DERİ KALINLIĞI δ(f) · BAKIR', 92, 562, { size: 11, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  const gx = 130, gy = 582, gw = 660, gh = 126;
  const mapX = (f) => gx + ((Math.log10(f) - 1) / 6) * gw;
  const mapY = (d) => gy + gh - (Math.min(12, Math.max(0, Math.log10(d) + 2)) / 3.2) * gh; // 0.01..16 mm log
  roundRect(ctx, gx, gy, gw, gh, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  [[50, '9,3 mm', accent2], [1e3, '2,1 mm', accent2], [1e4, '0,66 mm', accent], [1e5, '0,21 mm', accent], [1e6, '0,066 mm', '#f472b6']].forEach(([f, l, c]) => { D.line(ctx, mapX(f), gy, mapX(f), gy + gh, { color: 'rgba(160,205,220,0.08)', lw: 1 }); text(ctx, f >= 1e6 ? '1M' : f >= 1e3 ? `${f / 1e3}k` : `${f}`, mapX(f), gy + gh + 16, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'center' }); glowDot(ctx, mapX(f), mapY(parseFloat(l.replace(',', '.'))), 4.8, c, 10, 0.95); text(ctx, l, mapX(f) - 8, mapY(parseFloat(l.replace(',', '.'))) - 10, { size: 9.2, family: 'mono', weight: 600, color: c, align: 'right' }); });
  ctx.save(); ctx.strokeStyle = accent; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = accent; ctx.shadowBlur = 10;
  ctx.beginPath();
  for (let i = 0; i <= 160; i++) { const f = 10 ** (1 + (6 * i) / 160); const d = Math.sqrt(1.72e-8 / (Math.PI * f * 4 * Math.PI * 1e-7)) * 1000; const X = mapX(f), Y = mapY(d); if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.restore();
  text(ctx, 'f (Hz)', gx + gw, gy + gh + 34, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.46)', align: 'right' });

  // SAĞ: yakınlık etkisi + Litz
  panel(ctx, 850, 196, 680, 320, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'YAKINLIK ETKİSİ · ÇOK KATMANLI SARIM', 872, 226, { size: 11, family: 'mono', weight: 700, color: '#f472b6', ls: 1.1 });
  // 4 katman iletken; akım yoğunluğu komşu alanla kenarlara itilir
  for (let L = 0; L < 4; L++) {
    const y = 252 + L * 44;
    roundRect(ctx, 900, y, 360, 32, 8); ctx.fillStyle = 'rgba(148,163,184,0.1)'; ctx.fill(); ctx.strokeStyle = 'rgba(203,213,225,0.28)'; ctx.lineWidth = 1.3; ctx.stroke();
    // akım yoğunluğu: iç kenarlara doğru artan
    for (let k = 0; k < 22; k++) {
      const uu = k / 21;
      const crowd = Math.pow(Math.abs(uu - (L % 2 ? 0.15 : 0.85)) * 2, 2);
      const pulse = 0.6 + 0.4 * Math.sin(t * 3 + k * 0.5 + L);
      glowDot(ctx, 906 + uu * 348, y + 16, 2.4 + crowd * 2.4, '#ffd166', 8, 0.25 + 0.6 * crowd * pulse);
    }
    text(ctx, `L${L + 1}`, 886, y + 20, { size: 9.8, family: 'mono', weight: 700, color: 'rgba(204,222,244,0.55)' });
  }
  // alan yönü okları
  for (let L = 0; L < 3; L++) {
    const y = 252 + L * 44 + 38;
    D.arrow(ctx, 1010, y, 1150, y, { color: withAlpha('#c084fc', 0.45), lw: 1.8, head: 7, dash: [4, 4] });
  }
  text(ctx, 'komşu katmanların alanı akımı kenara iter; iç iletkenlerde kayıp katlanır', 900, 446, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.56)' });
  // iletken vs Litz
  panel(ctx, 872, 462, 638, 44, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 10 });
  [['Tek kalın tel (2 mm)', 0.92, '#fb7185'], ['Litz (0,1 mm teller)', 0.24, '#86efac']].forEach(([l, f, c], i) => {
    const y = 466 + i * 20;
    text(ctx, l, 886, y + 12, { size: 10, family: 'mono', weight: 600, color: 'rgba(226,236,248,0.8)' });
    roundRect(ctx, 1080, y + 2, 290, 9, 4.5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    roundRect(ctx, 1080, y + 2, 290 * f, 9, 4.5); ctx.fillStyle = c; ctx.fill();
    text(ctx, `AC direnç ≈ ${i === 0 ? '3–6×' : '1,1–1,4×'} R_dc`, 1386, y + 12, { size: 9.6, family: 'mono', weight: 600, color: c });
  });

  // SAĞ ALT: çözüm kartları
  const fixes = [
    ['LITZ TELİ', 'İzole ince tellerin örgüsü; her tel δ’dan ince ve konumları eşitlenir.', '#86efac'],
    ['FOLYO / YASSI İLETKEN', 'Yüksek frekansta katman sayısı azaltılır, akım geniş yüzeye yayılır.', accent2],
    ['SARIM DÜZENİ', 'Katmanları azaltıp yan yana yerleştirmek yakınlık kaybını düşürür.', accent],
  ];
  fixes.forEach(([ttl, desc, c], i) => {
    const x = 850 + i * 230, y = 548, w = 214, h = 214;
    panel(ctx, x, y, w, h, { fill: 'rgba(9,15,27,0.72)', stroke: withAlpha(c, 0.22), r: 16 });
    text(ctx, ttl, x + 16, y + 28, { size: 10.2, family: 'mono', weight: 700, color: c, ls: 0.9 });
    D.paragraph(ctx, desc, x + 16, y + 54, w - 32, { size: 11, weight: 500, color: 'rgba(214,227,245,0.68)', lh: 1.54, maxLines: 6 });
    // mini görsel: ince teller / folyo
    if (i === 0) { for (let k = 0; k < 9; k++) glowDot(ctx, x + 34 + (k % 3) * 22, y + 172 + Math.floor(k / 3) * 12, 4.2, withAlpha(accent, 0.75), 6, 0.9); }
    if (i === 1) { for (let k = 0; k < 3; k++) { roundRect(ctx, x + 22, y + 164 + k * 13, w - 44, 9, 4); ctx.fillStyle = withAlpha(accent2, 0.5); ctx.fill(); } }
    if (i === 2) { for (let k = 0; k < 5; k++) { ctx.strokeStyle = withAlpha(accent, 0.55); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.ellipse(x + 38 + k * 32, y + 184, 12, 8, 0, 0, TAU); ctx.stroke(); } }
  });
}

// ---------------------------------------------------------------------------
// 06-4 Termal yönetim
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Termal Yönetim ve Soğutma', 'T_j = T_a + P·R_θ: 20 W kayıp, 1,5 °C/W ve 45 °C ortamda bağlantı 75 °C olur.');
  // SOL ÜST: termal ağ
  panel(ctx, 70, 196, 860, 300, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'TERMAL DİRENÇ ZİNCİRİ · ISI AKIŞI', 92, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  const pNow = 20, nodes = [
    { x: 170, t: 45, p: 'Ortam T_a', r: null, c: '#94a3b8' },
    { x: 370, t: 75, p: 'Soğutucu', r: 'R_θsa = 1,5 °C/W', c: accent2 },
    { x: 600, t: 90, p: 'Gövde T_c', r: 'R_θcs = 0,3 °C/W', c: '#fde68a' },
    { x: 810, t: 102, p: 'Bağlantı T_j', r: 'R_θjc = 0,5 °C/W', c: accent },
  ];
  // beklenen: kayıp P=20W → ΔT=20×1.5=30 (soğutucu 75), ×0.3=6 (gövde 81?), hmm sıra: Tj = Ta + P(Rθjc + Rθcs + Rθsa) =45+20×2.3=91°C. Show Ta=45, heatsink=75, case=81, junction=91.
  nodes[1].t = 45 + 20 * 1.5; nodes[2].t = nodes[1].t + 20 * 0.3; nodes[3].t = nodes[2].t + 20 * 0.5;
  const y = 330;
  nodes.forEach((n, i) => {
    if (i > 0) {
      // direnç sembolü
      const x0 = nodes[i - 1].x + 46, x1 = n.x - 46, mx = (x0 + x1) / 2;
      line(ctx, x0, y, mx - 34, y, { color: 'rgba(190,208,230,0.45)', lw: 2.2 });
      line(ctx, mx + 34, y, x1, y, { color: 'rgba(190,208,230,0.45)', lw: 2.2 });
      ctx.save(); ctx.strokeStyle = accent2; ctx.lineWidth = 2.6; ctx.beginPath();
      for (let k = 0; k <= 6; k++) { const X = mx - 30 + k * 10, Y = y + (k % 2 ? -9 : 9); if (!k) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); } ctx.stroke(); ctx.restore();
      text(ctx, n.r, mx, y + 30, { size: 9.8, family: 'mono', weight: 600, color: withAlpha(accent2, 0.9), align: 'center' });
      // ısı noktaları sağdan sola akar
      flow(ctx, x1, y, x0, y, { color: '#fb7185', t, count: 3, speed: 0.7, size: 3 });
    }
    circle(ctx, n.x, y, 38, { fill: D.mix('#0a1220', n.c, 0.14), stroke: withAlpha(n.c, 0.6), lw: 2 });
    text(ctx, `${n.t.toFixed(0)}°`, n.x, y + 7, { size: 20, family: 'display', weight: 600, color: '#f7fafd', align: 'center' });
    text(ctx, n.p, n.x, y + 64, { size: 10.2, family: 'mono', weight: 600, color: withAlpha(n.c, 0.85), align: 'center' });
  });
  text(ctx, 'P = 20 W kayıp → T_j = 45 + 20 × (1,5 + 0,3 + 0,5) = 45 + 46 = 91 °C', 92, 442, { size: 12, family: 'mono', weight: 600, color: '#f4f8fd' });
  text(ctx, 'Sıcaklık, güç kaybıyla doğru ve toplam termal dirençle doğru orantılıdır.', 92, 466, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.56)' });

  // SOL ALT: darbe termal empedansı
  panel(ctx, 70, 512, 860, 250, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'GEÇİCİ ISINMA · DARBE YÜKLERİNDE T_j(t)', 92, 542, { size: 11, family: 'mono', weight: 700, color: '#fb7185', ls: 1.1 });
  const gx = 130, gy = 558, gw = 760, gh = 150;
  roundRect(ctx, gx, gy, gw, gh, 8); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); roundRect(ctx, gx, gy, gw, gh, 8); ctx.clip();
  // güç darbeleri (alt bant) + Tj yanıtı
  const pulses = (uu) => { const p = mod(uu * 3 + t * 0.12, 1); return p < 0.45 ? 1 : 0; };
  // Tj: RC low-pass benzeri, 45 → 91 (sürekli) ama darbe aralıklarında dalgalanır
  const Tj = (uu) => {
    // basit çözüm: periyodik darbe için tam yükselme/soğuma eğrisi
    const p = mod(uu * 3 + t * 0.12, 1);
    const hi = 91, lo = 58, tauUp = 0.22, tauDown = 0.16;
    if (p < 0.45) { return lo + (hi - lo) * (1 - Math.exp(-p / tauUp)) / (1 - Math.exp(-0.45 / tauUp)); }
    const start = hi, d = p - 0.45;
    return lo + (start - lo) * Math.exp(-d / tauDown) * (1 - (Math.exp(-d / tauDown) * 0)) + 0;
  };
  // normalize to plot: 45..100 °C
  const mapY = (tv) => gy + gh - ((tv - 45) / 60) * (gh - 30);
  D.line(ctx, gx, mapY(91), gx + gw, mapY(91), { color: 'rgba(251,113,133,0.45)', lw: 1.3, dash: [5, 5] });
  text(ctx, 'kararlı 91 °C', gx + gw - 8, mapY(91) - 6, { size: 9.4, family: 'mono', color: '#fca5a5', align: 'right' });
  ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.shadowColor = '#fb7185'; ctx.shadowBlur = 10;
  ctx.beginPath();
  for (let i = 0; i <= 320; i++) { const uu = i / 320; const X = gx + uu * gw, Y = mapY(Tj(uu)); if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.shadowBlur = 0;
  // güç darbeleri
  ctx.strokeStyle = withAlpha(accent, 0.6); ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.beginPath();
  for (let i = 0; i <= 320; i++) { const uu = i / 320; const X = gx + uu * gw, Y = gy + gh - 12 - pulses(uu) * 26; if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.setLineDash([]);
  glowDot(ctx, gx + gw, mapY(91), 5, '#fff', 12, 0.9);
  ctx.restore();
  text(ctx, 'P(t)', gx + 8, gy + gh - 44, { size: 9.6, family: 'mono', weight: 700, color: 'rgba(255,220,170,0.7)' });
  text(ctx, 'Güç darbeleri: T_j anında 91 °C’a fırlamaz; termal kütle (Z_th) gecikme getirir. Kısa darbelerde tepe sıcaklık daha düşük kalır.', 92, 748, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.56)' });

  // SAĞ: formüller + soğutma yöntemleri
  panel(ctx, 950, 196, 580, 566, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'TERMAL TASARIM DENKLEMLERİ', 972, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  text(ctx, 'T_j = T_a + P·(R_θjc + R_θcs + R_θsa)', 972, 268, { size: 19, family: 'display', weight: 600, color: '#f7fafd' });
  text(ctx, 'R_θsa ≤ (T_j,max − T_a)/P − R_θjc − R_θcs', 972, 304, { size: 15.5, family: 'mono', weight: 600, color: accent2 });
  // örnek kutu
  panel(ctx, 972, 326, 536, 84, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 12 });
  text(ctx, 'T_j,max = 150 °C, T_a = 40 °C, P = 18 W, R_θjc+cs = 0,8 °C/W', 988, 352, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.6)' });
  text(ctx, 'R_θsa ≤ (150 − 40)/18 − 0,8 = 5,31 °C/W', 988, 378, { size: 13.5, family: 'mono', weight: 600, color: '#f4f8fd' });
  text(ctx, 'Seçilen doğal konveksiyonlu soğutucu 2,0 °C/W → T_j = 90,4 °C ✓', 988, 398, { size: 10.4, family: 'mono', color: '#86efac' });
  // soğutma yöntemleri
  text(ctx, 'SOĞUTMA YÖNTEMLERİ · TİPİK R_θsa', 972, 446, { size: 10.4, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  const cool = [
    ['Doğal konveksiyon', 2.0, '0,5–4 °C/W', '#fde68a', 'Küçük güç, sessiz; hacim büyük'],
    ['Zorlanmış hava', 0.9, '0,1–1 °C/W', accent2, 'Fan + kanatçık; toz ve ses'],
    ['Sıvı soğutma', 0.35, '0,02–0,2 °C/W', '#60a5fa', 'EV, HVDC, yüksek güç yoğunluğu'],
    ['Buhar odası / IMS', 0.2, '0,05–0,3 °C/W', '#c084fc', 'Düz taban, homojen ısı yayılımı'],
  ];
  cool.forEach(([n, f, rg, c, note], i) => {
    const y = 472 + i * 54;
    text(ctx, n, 972, y, { size: 12.2, family: 'display', weight: 600, color: c });
    text(ctx, rg, 972, y + 18, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.55)' });
    roundRect(ctx, 1180, y - 6, 250, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    roundRect(ctx, 1180, y - 6, 250 * (1 - Math.min(1, f / 2.2)), 8, 4); ctx.fillStyle = c; ctx.fill();
    text(ctx, note, 1180, y + 18, { size: 9.2, family: 'mono', color: 'rgba(204,222,244,0.5)' });
  });
  text(ctx, 'Termal macun, kalın bakır alanlar, termal vias ve IMS levha ara yüzey direncini düşürür.', 972, 742, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.56)' });
}
