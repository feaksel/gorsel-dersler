// Bölüm 01 — Yarı İletken Anahtarlar (5 sahne)
import * as D from '../engine/draw.js';
import * as P from '../engine/power.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, text, tag, panel, roundRect, line, circle, glowDot, arrow, plot } = D;
const { scope, trace, refLine, cursorLine, flow, photo, block, coil, cap, mosfet, diode, meter, legend, sin, gateBi, triWave } = P;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

export function renderCh01(E) {
  E.backdrop();
  const s = E.sceneIndex;
  if (s === 0) scene1(E);
  else if (s === 1) scene2(E);
  else if (s === 2) scene3(E);
  else if (s === 3) scene4(E);
  else scene5(E);
}

// ---------------------------------------------------------------------------
// 01-1 İdeal Anahtar ve Diyot
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('İdeal Anahtar ve Diyot', 'İdeal anahtar ya sıfır gerilim ya sıfır akım: geçiş anında ikisi birden varsa ısı doğar.');
  // scope: V_sw, i_sw, geçiş kaybı gölgesi
  const sc = scope(ctx, { x: 70, y: 196, w: 900, h: 350, cols: 10, rows: 6, t, reduced, title: 'ANAHTAR GERİLİMİ VE AKIMI', sub: 'sert anahtarlama · 100 kHz', accent, accent2, chans: [{ label: 'V_SW', color: accent }, { label: 'I_SW', color: accent2 }] });
  const duty = 0.46, ph = (t * 0.16) % 1;
  const vFn = (uu) => { const p = mod(uu * 2 + ph, 1); const tr = 0.018; if (p < duty) return 0.05; if (p < duty + tr) return lerp(0.05, 0.9, (p - duty) / tr); if (p < 1 - tr) return 0.9; if (p < 1) return lerp(0.9, 0.05, (p - (1 - tr)) / tr); return 0.05; };
  const iFn = (uu) => { const p = mod(uu * 2 + ph, 1); return p < duty ? 0.82 : p < 0.92 ? lerp(0.82, 0.18, (p - duty) / 0.1) : 0.18 + 0.25 * (p - 0.92) / 0.08 * 0.3; };
  // geçiş kaybı bantları
  for (let k = 0; k < 2; k++) {
    const c = ((k / 2 - ph) % 1 + 1) % 1;
    const x = sc.sx + c * sc.sw;
    const bw = sc.sw * 0.035;
    const g = ctx.createLinearGradient(x, 0, x + bw, 0);
    g.addColorStop(0, withAlpha('#fb7185', 0)); g.addColorStop(0.5, withAlpha('#fb7185', 0.22)); g.addColorStop(1, withAlpha('#fb7185', 0));
    ctx.fillStyle = g; ctx.fillRect(x - bw / 2, sc.sy, bw, sc.sh);
  }
  trace(sc, vFn, { color: accent, lw: 2.8, glow: 12, yOffset: 0.52 });
  trace(sc, iFn, { color: accent2, lw: 2.8, glow: 12, yOffset: -0.78 });
  refLine(sc, 0.52 + 0.05, 'V_SW ≈ 0 (iletim)', withAlpha(accent, 0.55));
  refLine(sc, -0.78 + 0.18, 'I_SW ≈ 0 (kesim)', withAlpha(accent2, 0.55));
  cursorLine(sc, 0.5, 'geçiş: V·I ≠ 0');
  D.text(ctx, 'Gerçek anahtar: V_DS düşerken I_D yükselir → her geçişte ısı darbesi', 104, 520, { size: 11, family: 'mono', color: 'rgba(204,222,244,0.6)' });

  // diyot ve ters toparlanma
  panel(ctx, 1000, 196, 530, 350, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'DİYOT: TEK YÖNLÜ KAPI', 1024, 230, { size: 12.5, family: 'mono', weight: 700, color: accent, ls: 1.3 });
  // diyot sembolü
  const on = mod(t * 0.7, 1) < 0.55;
  diode(ctx, 1090, 292, 26, { on: on ? 1 : 0.2, color: accent2 });
  line(ctx, 1004, 292, 1064, 292, { color: withAlpha(accent, 0.6), lw: 2.4 });
  line(ctx, 1116, 292, 1205, 292, { color: withAlpha(accent, 0.6), lw: 2.4 });
  text(ctx, 'anot', 1010, 276, { size: 9.6, family: 'mono', color: 'rgba(204,222,244,0.5)' });
  text(ctx, 'katot', 1180, 276, { size: 9.6, family: 'mono', color: 'rgba(204,222,244,0.5)' });
  text(ctx, on ? 'İLERİ: V_F ≈ 0,7 V' : 'TERS: bloke (PIV)', 1470, 296, { size: 12, family: 'mono', weight: 700, color: on ? '#86efac' : '#fca5a5', align: 'right' });
  // ters toparlanma grafiği
  const gx = 1024, gy = 340, gw = 482, gh = 150;
  roundRect(ctx, gx, gy, gw, gh, 10); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); roundRect(ctx, gx, gy, gw, gh, 10); ctx.clip();
  line(ctx, gx, gy + gh * 0.42, gx + gw, gy + gh * 0.42, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
  text(ctx, 'i_D', gx + 8, gy + 20, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.5)' });
  text(ctx, 'Q_rr', gx + gw * 0.56, gy + gh - 14, { size: 10, family: 'mono', weight: 700, color: '#fca5a5', align: 'center' });
  D.polygon(ctx, [[gx + gw * 0.42, gy + gh * 0.42], [gx + gw * 0.44, gy + gh * 0.42], [gx + gw * 0.5, gy + gh * 0.8], [gx + gw * 0.58, gy + gh * 0.42]], { fill: withAlpha('#fb7185', 0.22) });
  ctx.strokeStyle = accent2; ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 0; i <= 200; i++) {
    const uu = i / 200;
    let v;
    if (uu < 0.36) v = 0.62;
    else if (uu < 0.42) v = lerp(0.62, -0.78, (uu - 0.36) / 0.06);
    else if (uu < 0.56) v = -0.78 * Math.cos(((uu - 0.42) / 0.14) * Math.PI / 2);
    else v = 0;
    const X = gx + uu * gw, Y = gy + gh * 0.42 - v * gh * 0.36;
    if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
  }
  ctx.stroke();
  const qp = D.mod(t * 0.35, 1);
  if (qp < 0.56) glowDot(ctx, gx + qp * gw, gy + gh * 0.42 - (qp < 0.36 ? 0.62 : qp < 0.42 ? lerp(0.62, -0.78, (qp - 0.36) / 0.06) : -0.78 * Math.max(0, Math.cos(((qp - 0.42) / 0.14) * Math.PI / 2))) * gh * 0.36, 4.4, '#fff', 12, 0.9);
  ctx.restore();
  text(ctx, 'İletim → ters blokaj: azınlık taşıyıcıları boşalırken kısa ters akım (Q_rr)', 1024, 522, { size: 10.5, family: 'mono', color: 'rgba(204,222,244,0.58)' });

  // alt sol: üç kart
  const cards = [
    ['İDEAL ANAHTAR', 'v·i = 0', 'Açıkta i=0, kapalıda v=0; kayıp sıfır.', accent],
    ['İLETİM KAYBI', 'P = I²·R  veya  V_F·I', 'MOSFET’te direnç, diyotta sabit gerilim düşümü.', accent2],
    ['GEÇİŞ KAYBI', 'P_sw ∝ V·I·(t_r+t_f)·f', 'Hızlı kenar, küçük kapasite, düşük sıcaklık farkı ister.', '#fb7185'],
  ];
  cards.forEach(([ttl, f, d, col], i) => {
    const x = 70 + i * 306, y = 566, w = 286, h = 190;
    panel(ctx, x, y, w, h, { fill: 'rgba(9,15,27,0.7)', stroke: withAlpha(col, 0.2), r: 16 });
    text(ctx, ttl, x + 18, y + 30, { size: 11, family: 'mono', weight: 700, color: col, ls: 1.1 });
    text(ctx, f, x + 18, y + 68, { size: 17, family: 'display', weight: 600, color: '#f7fafd' });
    D.paragraph(ctx, d, x + 18, y + 96, w - 36, { size: 11.8, weight: 500, color: 'rgba(212,226,244,0.66)', lh: 1.5, maxLines: 4 });
  });
  // arşiv fotoğrafı
  photo(ctx, 'img/history/first-transistor.webp', 1000, 566, 250, 190, { badge: '1947 · ARŞİV', caption: 'İlk transistör (kopya)', accent, t, alignY: 0.45 });
  panel(ctx, 1270, 566, 260, 190, { fill: 'rgba(9,15,27,0.7)', stroke: 'rgba(255,255,255,0.08)', r: 16 });
  text(ctx, 'Bell Labs · 1947', 1290, 600, { size: 12.5, family: 'mono', weight: 700, color: accent, ls: 1 });
  D.paragraph(ctx, 'Bardeen, Brattain ve Shockley’in nokta temaslı transistörü, vakum tüpünün yerini alan ilk yarı iletken anahtar oldu.', 1290, 628, 220, { size: 11.6, weight: 500, color: 'rgba(214,227,245,0.68)', lh: 1.52, maxLines: 6 });
  text(ctx, 'Wikimedia Commons · PD', 1290, 738, { size: 9, family: 'mono', color: 'rgba(200,218,240,0.42)' });
}

// ---------------------------------------------------------------------------
// 01-2 MOSFET
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('MOSFET: Kanaldan Akıma', 'Kapı gerilimi kanalı açar; R_DS(on) sıcaklıkla artar, kapı yükü hızı belirler.');
  // SOL: cross-section
  panel(ctx, 70, 196, 570, 562, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'N-KANAL GÜÇ MOSFET’İ · KESİT', 94, 228, { size: 11.5, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  const vg = 0.5 + 0.5 * Math.sin(t * 1.6); // 0..1 kapı sürme
  const open = vg > 0.55;
  const cx0 = 140, cy0 = 280, cw = 430, chh = 330;
  roundRect(ctx, cx0, cy0, cw, chh, 14); ctx.fillStyle = '#0a1322'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1.4; ctx.stroke();
  // drenaj (üst) bölgesi
  roundRect(ctx, cx0 + 40, cy0 + 18, cw - 80, 74, 8); ctx.fillStyle = withAlpha('#60a5fa', 0.16); ctx.fill(); ctx.strokeStyle = withAlpha('#60a5fa', 0.45); ctx.lineWidth = 1.3; ctx.stroke();
  text(ctx, 'D (Drain) — n+', cx0 + cw / 2, cy0 + 54, { size: 12, family: 'mono', weight: 700, color: '#93c5fd', align: 'center' });
  roundRect(ctx, cx0 + 70, cy0 + 92, cw - 140, 86, 6); ctx.fillStyle = withAlpha('#60a5fa', 0.08); ctx.fill();
  text(ctx, 'n⁻ sürüklenme bölgesi (drift)', cx0 + cw / 2, cy0 + 140, { size: 11.5, family: 'mono', color: 'rgba(190,214,244,0.75)', align: 'center' });
  // kanal + gövde
  roundRect(ctx, cx0 + 40, cy0 + 178, cw - 80, 26, 6); ctx.fillStyle = open ? withAlpha(accent, 0.45) : 'rgba(255,255,255,0.06)'; ctx.fill();
  ctx.save();
  if (open) { ctx.shadowColor = accent; ctx.shadowBlur = 18; }
  ctx.strokeStyle = withAlpha(accent, open ? 0.95 : 0.35); ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(cx0 + 48, cy0 + 191); ctx.lineTo(cx0 + cw - 48, cy0 + 191); ctx.stroke();
  ctx.restore();
  text(ctx, open ? 'KANAL AÇIK — elektron akışı' : 'KANAL KAPALI — blokaj', cx0 + cw / 2, cy0 + 170, { size: 11.2, family: 'mono', weight: 700, color: open ? '#86efac' : '#fca5a5', align: 'center' });
  // elektron akışı
  if (open) {
    for (let i = 0; i < 9; i++) {
      const p = mod(t * 0.8 + i / 9, 1);
      const ex = cx0 + 70 + p * (cw - 140);
      glowDot(ctx, ex, cy0 + 191 + (i % 2 ? -4 : 4), 3.4, '#7dd3fc', 10, 0.85 * Math.sin(Math.PI * p));
    }
    for (let i = 0; i < 6; i++) {
      const p = mod(t * 0.55 + i / 6, 1);
      glowDot(ctx, cx0 + cw / 2 + (i - 2.5) * 26, cy0 + 60 + p * 140, 3.2, '#bfdbfe', 9, 0.7 * Math.sin(Math.PI * p));
    }
  }
  // kaynak (alt)
  roundRect(ctx, cx0 + 40, cy0 + 222, cw - 80, 74, 8); ctx.fillStyle = withAlpha(accent2, 0.14); ctx.fill(); ctx.strokeStyle = withAlpha(accent2, 0.45); ctx.lineWidth = 1.3; ctx.stroke();
  text(ctx, 'S (Source) — n+', cx0 + cw / 2, cy0 + 256, { size: 12, family: 'mono', weight: 700, color: '#93e4f0', align: 'center' });
  text(ctx, 'gövde diyodu: S → D', cx0 + cw / 2, cy0 + 282, { size: 10, family: 'mono', color: 'rgba(190,214,244,0.55)', align: 'center' });
  // kapı oksit + kapı elektrodu (sol)
  roundRect(ctx, cx0 - 4, cy0 + 156, 18, 74, 4); ctx.fillStyle = withAlpha('#fbbf24', 0.22); ctx.fill(); ctx.strokeStyle = withAlpha('#fbbf24', 0.6); ctx.lineWidth = 1.2; ctx.stroke();
  roundRect(ctx, cx0 - 36, cy0 + 148, 26, 90, 6); ctx.fillStyle = withAlpha(accent, open ? 0.45 : 0.16); ctx.fill(); ctx.strokeStyle = withAlpha(accent, 0.85); ctx.lineWidth = 1.8; ctx.stroke();
  text(ctx, 'G', cx0 - 23, cy0 + 268, { size: 12, family: 'mono', weight: 700, color: accent, align: 'center' });
  text(ctx, `V_GS = ${(vg * 12).toFixed(1)} V`, cx0 - 46, cy0 + 140, { size: 11, family: 'mono', weight: 600, color: accent });
  text(ctx, 'SiO₂', cx0 + 14, cy0 + 148, { size: 9, family: 'mono', color: 'rgba(251,191,36,0.75)' });
  // sağ altta küçük notlar
  text(ctx, 'Eşik V_GS(th) ≈ 2–4 V · sürme 10–15 V', 100, 712, { size: 11, family: 'mono', color: 'rgba(204,222,244,0.6)' });
  text(ctx, 'C_iss = C_gs + C_gd · C_oss = C_ds + C_gd · Q_g toplam kapı yükü', 100, 736, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.46)' });

  // ORTA: kapı şarjı / Miller platosu osiloskobu
  const sc = scope(ctx, { x: 660, y: 196, w: 520, h: 300, cols: 8, rows: 6, t, reduced, title: 'KAPI ŞARJI · MILLER PLATOSU', accent, accent2, chans: [{ label: 'V_GS', color: accent }, { label: 'V_DS', color: accent2 }] });
  const ph = mod(t * 0.28, 1);
  const vgsF = (uu) => { const p = mod(uu + ph, 1); if (p < 0.12) return lerp(-0.55, 0.05, p / 0.12); if (p < 0.3) return 0.05 + 0.02 * Math.sin(p * 30); if (p < 0.62) return lerp(0.05, 0.78, (p - 0.3) / 0.32); if (p < 0.82) return 0.78; return lerp(0.78, -0.55, (p - 0.82) / 0.18); };
  const vdsF = (uu) => { const p = mod(uu + ph, 1); if (p < 0.12) return 0.72; if (p < 0.3) return 0.72; if (p < 0.62) return lerp(0.72, 0.06, (p - 0.3) / 0.32); if (p < 0.82) return 0.06; return lerp(0.06, 0.72, (p - 0.82) / 0.18); };
  trace(sc, vgsF, { color: accent, lw: 2.8, glow: 12, yOffset: 0.5 });
  trace(sc, vdsF, { color: accent2, lw: 2.8, glow: 12, yOffset: -0.78 });
  // Miller aralığı vurgusu
  const mx = sc.sx + mod(0.42 - ph, 1) * sc.sw;
  D.line(ctx, sc.sx + mod(0.42 - ph, 1) * sc.sw, sc.sy, sc.sx + mod(0.62 - ph, 1) * sc.sw, sc.sy, { color: 'transparent' });
  refLine(sc, 0.5 + 0.08, 'Miller platosu: V_DS düşer, V_GS sabit', withAlpha(accent, 0.65));
  cursorLine(sc, D.mod(0.48 - ph, 1), 'C_gd şarjı');
  text(ctx, 'Q_g = Q_gs + Q_gd + Q_gs2 · i_g ≈ Q_g / t_sw', 682, 470, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.56)' });

  // ORTA ALT: R_DS(on) sıcaklık grafiği
  panel(ctx, 660, 512, 520, 246, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'R_DS(on) SICAKLIKLA ARTAR', 682, 542, { size: 11, family: 'mono', weight: 700, color: accent2, ls: 1.2 });
  const gx = 704, gy = 564, gw = 440, gh = 140;
  const r25 = 4, r100 = 4 * (1 + 0.0065 * 75), r150 = 4 * (1 + 0.0065 * 125);
  D.plot(ctx, (uu) => 1 - (4 * (1 + 0.0065 * (uu * 150))) / r150, { x: gx, y: gy + gh, w: gw, amp: -gh, color: accent2, lw: 3, samples: 120, glow: 12, from: 0, to: 1 });
  D.line(ctx, gx, gy + gh, gx + gw + 6, gy + gh, { color: 'rgba(255,255,255,0.25)', lw: 1.3 });
  D.line(ctx, gx, gy, gx, gy + gh + 4, { color: 'rgba(255,255,255,0.25)', lw: 1.3 });
  [25, 75, 125, 150].forEach((T) => { const X = gx + (T / 150) * gw; D.line(ctx, X, gy + gh, X, gy + gh + 5, { color: 'rgba(255,255,255,0.35)', lw: 1.2 }); text(ctx, `${T}°`, X, gy + gh + 19, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.55)', align: 'center' }); });
  [4, 5, 6, 7].forEach((R) => { const Y = gy + gh - (R / 8) * gh; D.line(ctx, gx, Y, gx + gw, Y, { color: 'rgba(160,205,220,0.08)', lw: 1 }); text(ctx, `${R} mΩ`, gx - 8, Y + 3.5, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right' }); });
  // çalışma noktası
  const TjNow = 25 + 85 * (0.5 + 0.5 * Math.sin(t * 0.9));
  const rNow = 4 * (1 + 0.0065 * (TjNow - 25));
  const hx = gx + (TjNow / 150) * gw, hy = gy + gh - (rNow / 8) * gh;
  glowDot(ctx, hx, hy, 5.6, '#fff', 14, 1);
  text(ctx, `T_j ≈ ${TjNow.toFixed(0)} °C → R ≈ ${rNow.toFixed(2)} mΩ`, hx > gx + gw * 0.55 ? hx - 12 : hx + 12, hy - 14, { size: 11, family: 'mono', weight: 700, color: accent, align: hx > gx + gw * 0.55 ? 'right' : 'left' });
  text(ctx, `25 °C: 4,00 mΩ · 100 °C: ${r100.toFixed(2)} mΩ · 150 °C: ${r150.toFixed(2)} mΩ   (α ≈ 0,0065/°C)`, 682, 742, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.56)' });

  // SAĞ: foto + kartlar
  photo(ctx, 'img/history/power-mosfet.webp', 1200, 196, 330, 250, { badge: 'GÜÇ MOSFET’İ', caption: 'TO-220 kılıf · Wikimedia Commons', accent, t, alignY: 0.5 });
  panel(ctx, 1200, 462, 330, 296, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'KANAL AÇIKKEN', 1222, 494, { size: 10.5, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  text(ctx, 'P = I² · R_DS(on)', 1222, 532, { size: 25, family: 'display', weight: 600, color: '#f7fafd' });
  D.paragraph(ctx, '5 mΩ dirençten 20 A geçerse iletim kaybı 2 W olur. 100 °C’de direnç 5,8 mΩ’a çıkar; kayıp 2,3 W’a yükselir.', 1222, 560, 290, { size: 12.2, weight: 500, color: 'rgba(214,227,245,0.7)', lh: 1.56, maxLines: 4 });
  D.line(ctx, 1222, 648, 1508, 648, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  [['Giriş kapasitesi', 'C_iss = C_gs + C_gd'], ['Çıkış kapasitesi', 'C_oss = C_ds + C_gd'], ['Geri besleme', 'C_rss = C_gd (Miller)']].forEach(([l, v], i) => {
    text(ctx, l, 1222, 674 + i * 26, { size: 11, family: 'body', weight: 500, color: 'rgba(204,222,244,0.58)' });
    text(ctx, v, 1508, 674 + i * 26, { size: 10.2, family: 'mono', weight: 600, color: accent2, align: 'right' });
  });
}

// ---------------------------------------------------------------------------
// 01-3 IGBT ve Tristör
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('IGBT ve Tristör', 'Yüksek gerilim ve akım: bipolar iletim kazancı, kuyruk akımı ve tristörün kilidi.');
  // SOL: foto + kıyaslama
  photo(ctx, 'img/history/igbt-module.webp', 70, 196, 450, 300, { badge: 'IGBT MODÜLÜ', caption: 'Açılmış güç modülü · Wikimedia Commons', accent, t, alignY: 0.45 });
  panel(ctx, 70, 512, 450, 246, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'ÜÇ ANAHTAR AİLESİ', 92, 542, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  const rows = [
    ['MOSFET', 'gerilim', 'hızlı, R_DS(on)', accent, 0.34, 0.85],
    ['IGBT', 'gerilim', 'V_CE(sat), kuyruk', '#fb923c', 0.62, 0.48],
    ['Tristör', 'kapı darbesi', 'kilitli, hat komütasyonu', '#a78bfa', 0.95, 0.16],
  ];
  rows.forEach(([n, s, d, c, v1, v2], i) => {
    const y = 572 + i * 56;
    text(ctx, n, 92, y + 14, { size: 13.5, family: 'display', weight: 600, color: '#f7fafd' });
    text(ctx, s, 190, y + 13, { size: 9.8, family: 'mono', color: withAlpha(c, 0.85) });
    text(ctx, d, 92, y + 32, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.55)' });
    // iki mini bar: gerilim sınıfı & hız
    roundRect(ctx, 318, y + 6, 88, 6, 3); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    roundRect(ctx, 318, y + 6, 88 * v1, 6, 3); ctx.fillStyle = c; ctx.fill();
    roundRect(ctx, 318, y + 26, 88, 6, 3); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    roundRect(ctx, 318, y + 26, 88 * v2, 6, 3); ctx.fillStyle = withAlpha(accent2, 0.9); ctx.fill();
    text(ctx, 'V', 414, y + 12, { size: 8.4, family: 'mono', color: 'rgba(204,222,244,0.45)' });
    text(ctx, 'f', 414, y + 32, { size: 8.4, family: 'mono', color: 'rgba(204,222,244,0.45)' });
  });

  // SAĞ ÜST: IGBT kapanma kuyruğu osiloskobu
  const sc = scope(ctx, { x: 550, y: 196, w: 640, h: 330, cols: 10, rows: 6, t, reduced, title: 'IGBT KAPANMASI · KUYRUK AKIMI', sub: '20 kHz', accent: '#fb923c', accent2: '#93c5fd', chans: [{ label: 'V_CE', color: '#fb923c' }, { label: 'I_C', color: '#93c5fd' }] });
  const ph = mod(t * 0.24, 1);
  const vceF = (uu) => { const p = mod(uu + ph, 1); if (p < 0.46) return 0.08; if (p < 0.54) return lerp(0.08, 0.86, (p - 0.46) / 0.08); return 0.86; };
  const icF = (uu) => { const p = mod(uu + ph, 1); if (p < 0.38) return 0.72; if (p < 0.46) return lerp(0.72, 0.55, (p - 0.38) / 0.08); if (p < 0.62) return 0.55 * Math.exp(-(p - 0.46) / 0.045); return 0.02; };
  trace(sc, vceF, { color: '#fb923c', lw: 2.8, glow: 12, yOffset: 0.55 });
  trace(sc, icF, { color: '#93c5fd', lw: 2.8, glow: 12, yOffset: -0.82 });
  // kuyruk bölgesi gölgesi
  const t0u = D.mod(0.46 - ph, 1);
  ctx.save();
  ctx.fillStyle = withAlpha('#fb7185', 0.16);
  const x0 = sc.sx + t0u * sc.sw, x1 = Math.min(sc.sx + sc.sw, x0 + sc.sw * 0.16);
  if (x1 > x0) ctx.fillRect(x0, sc.sy, x1 - x0, sc.sh);
  ctx.restore();
  refLine(sc, -0.82 + 0.55, 'kuyruk akımı (tail) → kapanma kaybı', withAlpha('#fca5a5', 0.75));
  text(ctx, 'Kuyruk, bipolar taşıyıcıların boşalmasıdır; frekansı ve kapanma kaybını sınırlar.', 574, 492, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.58)' });

  // SAĞ ALT: iki kart: IGBT iletim & tristör kilitlenme
  panel(ctx, 550, 542, 312, 216, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(251,146,60,0.22)', r: 18 });
  text(ctx, 'IGBT · İLETİM', 572, 572, { size: 11, family: 'mono', weight: 700, color: '#fb923c', ls: 1.1 });
  text(ctx, 'V_CE(sat) ≈ 1,7–2,5 V', 572, 610, { size: 19, family: 'display', weight: 600, color: '#f7fafd' });
  D.paragraph(ctx, 'Bipolar taşıyıcı yoğunluğu 400 V–3,3 kV sınıfında yüzlerce amperi taşır. Sıcaklıkla V_CE(sat) hafif artar; iletim kaybı V_CE(sat)·I_ort’tur.', 572, 636, 268, { size: 11.8, weight: 500, color: 'rgba(214,227,245,0.68)', lh: 1.54, maxLines: 5 });
  panel(ctx, 878, 542, 312, 216, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(167,139,250,0.24)', r: 18 });
  text(ctx, 'TİRİSTÖR (SCR) · KİLİT', 900, 572, { size: 11, family: 'mono', weight: 700, color: '#a78bfa', ls: 1.1 });
  // tristör latched animasyonu
  const latched = mod(t * 0.45, 1) > 0.28 && mod(t * 0.45, 1) < 0.86;
  diode(ctx, 950, 632, 20, { on: latched ? 1 : 0.15, color: '#a78bfa' });
  line(ctx, 900, 632, 924, 632, { color: withAlpha('#a78bfa', 0.6), lw: 2.2 });
  line(ctx, 964, 632, 1040, 632, { color: withAlpha('#a78bfa', 0.6), lw: 2.2 });
  text(ctx, latched ? 'KİLİTLİ: kapı düşse de iletimde' : 'KAPALI: kapı darbesi bekliyor', 1120, 636, { size: 10, family: 'mono', weight: 700, color: latched ? '#c4b5fd' : 'rgba(204,222,244,0.5)', align: 'right' });
  D.paragraph(ctx, 'Kapı darbesiyle açılır, akım doğal olarak sıfıra inene kadar açık kalır. HVDC vanaları ve büyük endüksiyon fırınları tristörle çalışır.', 900, 668, 268, { size: 11.8, weight: 500, color: 'rgba(214,227,245,0.68)', lh: 1.54, maxLines: 4 });
  // sağ alt okuma kartı
  panel(ctx, 1204, 542, 326, 216, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'UYGULAMA HARİTASI', 1226, 572, { size: 11, family: 'mono', weight: 700, color: accent2, ls: 1.1 });
  [['MOSFET', '< 100–200 V · 10–500 kHz', accent], ['IGBT', '400 V–3,3 kV · 2–20 kHz', '#fb923c'], ['Tristör', '1–10 kV · 50/60 Hz hat', '#a78bfa']].forEach(([l, v, c], i) => {
    const y = 612 + i * 46;
    circle(ctx, 1232, y - 4, 4.6, { fill: c });
    text(ctx, l, 1246, y, { size: 12.5, family: 'body', weight: 600, color: '#f4f8fd' });
    text(ctx, v, 1508, y, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.6)', align: 'right' });
  });
  text(ctx, 'SiC/GaN, IGBT’nin kuyruk ve doyma sınırını yüksek frekansta zorluyor.', 1226, 740, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.5)' });
}

// ---------------------------------------------------------------------------
// 01-4 SiC ve GaN
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('SiC ve GaN: Geniş Bant Aralığı', '10 kat kritik alan: daha ince sürüklenme bölgesi, daha düşük direnç, daha yüksek frekans.');
  const mats = [
    { n: 'Si', eg: 1.12, ec: 0.3, col: '#94a3b8', app: 'MOSFET · IGBT', f: '20–100 kHz', volt: '≤ 650 V (SJ)' },
    { n: 'SiC', eg: 3.26, ec: 2.5, col: accent, app: 'SiC MOSFET', f: '100–500 kHz', volt: '650–1700 V' },
    { n: 'GaN', eg: 3.4, ec: 3.2, col: accent2, app: 'GaN HEMT', f: '1–3 MHz', volt: '≤ 650 V' },
  ];
  const grow = ep(u, 0.04, 0.24);
  // SOL ÜST: bant aralığı + kritik alan
  panel(ctx, 70, 196, 680, 336, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'MALZEME ÖZELLİKLERİ', 92, 226, { size: 11.5, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  text(ctx, 'Bant aralığı E_g (eV)', 92, 264, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.56)' });
  text(ctx, 'Kritik alan E_c (MV/cm)', 430, 264, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.56)' });
  mats.forEach((m, i) => {
    const y = 290 + i * 74;
    text(ctx, m.n, 92, y + 24, { size: 22, family: 'display', weight: 600, color: m.col });
    roundRect(ctx, 156, y + 4, 220, 22, 6); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    roundRect(ctx, 156, y + 4, 220 * (m.eg / 3.6) * grow, 22, 6); ctx.fillStyle = m.col; ctx.fill();
    text(ctx, `${m.eg.toFixed(2)} eV`, 388, y + 21, { size: 12, family: 'mono', weight: 600, color: m.col });
    roundRect(ctx, 494, y + 4, 220, 22, 6); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    roundRect(ctx, 494, y + 4, 220 * (m.ec / 3.4) * grow, 22, 6); ctx.fillStyle = withAlpha(m.col, 0.85); ctx.fill();
    text(ctx, `${m.ec.toFixed(1)}`, 726, y + 21, { size: 12, family: 'mono', weight: 600, color: m.col });
  });
  text(ctx, 'E_g: Si 1,12 · 4H-SiC 3,26 · GaN 3,4 eV  —  geniş bant aralığı yüksek sıcaklık ve gerilim dayanımı demektir.', 92, 512, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.55)' });

  // SOL ALT: uygulama kartları
  const cards = [
    ['SiC MOSFET', '650–1700 V · 100–500 kHz', 'EV çekiş inverteri (800 V), DC hızlı şarj, PV ve şebeke dönüştürücüsü, demiryolu.', accent, 0],
    ['GaN HEMT', '≤ 650 V · 1–3 MHz', 'Veri merkezi PSU, USB-PD adaptör, LiDAR sürücüsü, yüksek yoğunluklu DC-DC.', accent2, 1],
    ['Zorluklar', 'sürücü · EMI · maliyet', 'Dar kapı gerilimi penceresi, hızlı kenarların doğurduğu ortak mod akımı, kamuflaj ve güvenilirlik verisi.', '#f472b6', 2],
  ];
  cards.forEach(([ttl, sub, desc, col, i], idx) => {
    const x = 70 + idx * 232, y = 548, w = 216, h = 210;
    const al = ep(u, 0.3 + idx * 0.07, 0.5 + idx * 0.07);
    ctx.save(); ctx.globalAlpha *= al;
    panel(ctx, x, y, w, h, { fill: 'rgba(9,15,27,0.72)', stroke: withAlpha(col, 0.22), r: 16 });
    text(ctx, ttl, x + 16, y + 30, { size: 15.5, family: 'display', weight: 600, color: col });
    text(ctx, sub, x + 16, y + 52, { size: 9.8, family: 'mono', color: 'rgba(218,230,246,0.66)' });
    D.paragraph(ctx, desc, x + 16, y + 80, w - 32, { size: 11.4, weight: 500, color: 'rgba(212,226,244,0.66)', lh: 1.55, maxLines: 6 });
    ctx.restore();
  });

  // SAĞ: sürüklenme bölgesi karşılaştırması + frekans şeridi
  panel(ctx, 780, 196, 750, 562, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'SÜRÜKLENME BÖLGESİ · AYNI 1200 V İÇİN', 804, 228, { size: 11.5, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  // Si kalın katman
  const bx = 830, by = 262, bw = 330;
  text(ctx, 'Si', 806, 300, { size: 22, family: 'display', weight: 600, color: '#94a3b8' });
  roundRect(ctx, bx, 276, bw, 118, 12); ctx.fillStyle = withAlpha('#94a3b8', 0.13); ctx.fill(); ctx.strokeStyle = withAlpha('#94a3b8', 0.45); ctx.lineWidth = 1.6; ctx.stroke();
  text(ctx, 'kalın sürüklenme bölgesi → yüksek R_on', bx + bw / 2, 340, { size: 11.5, family: 'mono', weight: 600, color: '#cbd5e1', align: 'center' });
  // elektron akışı yavaş
  for (let i = 0; i < 4; i++) { const p = mod(t * 0.25 + i / 4, 1); glowDot(ctx, bx + 30 + p * (bw - 60), 318 + (i % 2) * 38, 3.2, '#cbd5e1', 8, 0.4 * Math.sin(Math.PI * p)); }
  text(ctx, 'E_c = 0,3 MV/cm · 20–100 kHz', bx + bw, 272 - 8, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.55)', align: 'right' });
  // SiC ince katman
  text(ctx, 'SiC', 798, 452, { size: 22, family: 'display', weight: 600, color: accent });
  const sx = 866, sw = 330, sh = 42, sy = 428;
  roundRect(ctx, sx, sy, sw, sh, 10); ctx.fillStyle = withAlpha(accent, 0.2); ctx.fill(); ctx.strokeStyle = withAlpha(accent, 0.75); ctx.lineWidth = 1.8; ctx.stroke();
  text(ctx, '≈ 10× ince → düşük R_on, küçük C_oss', sx + sw / 2, sy + 26, { size: 11.2, family: 'mono', weight: 600, color: '#ffe2b8', align: 'center' });
  for (let i = 0; i < 5; i++) { const p = mod(t * 0.8 + i / 5, 1); glowDot(ctx, sx + 20 + p * (sw - 40), sy + 14 + (i % 2) * 14, 3.4, '#ffd166', 10, 0.85 * Math.sin(Math.PI * p)); }
  // kıyas oku
  arrow(ctx, 1180, 300, 1180, 448, { color: withAlpha(accent2, 0.7), lw: 2, head: 9, curve: -0.08 });
  text(ctx, '10×', 1196, 372, { size: 15, family: 'display', weight: 600, color: accent2 });
  text(ctx, 'ince', 1196, 392, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.6)' });
  // sağ taraf: frekans / uygulama ölçeği
  const rx = 1250;
  text(ctx, 'ANAHTARLAMA FREKANSI', rx, 268, { size: 10.2, family: 'mono', weight: 700, color: accent2, ls: 1 });
  const fl = [['Si', '20–100 kHz', '#94a3b8', 0.30], ['SiC', '100–500 kHz', accent, 0.62], ['GaN', '1–3 MHz', accent2, 0.97]];
  fl.forEach(([n, v, c, f], i) => {
    const y = 300 + i * 44;
    text(ctx, n, rx, y + 12, { size: 12.5, family: 'display', weight: 600, color: c });
    roundRect(ctx, rx + 48, y + 2, 204, 9, 4.5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    roundRect(ctx, rx + 48, y + 2, 204 * f * ep(u, 0.2 + i * 0.06, 0.45 + i * 0.06), 9, 4.5); ctx.fillStyle = c; ctx.fill();
    text(ctx, v, rx + 252, y + 12, { size: 9.4, family: 'mono', color: 'rgba(204,222,244,0.58)' });
  });
  // alt: kıyas çubukları: R_on,sp ve kayıp
  D.line(ctx, 804, 508, 1508, 508, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  text(ctx, 'SİSTEME ETKİSİ', 804, 540, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  const effects = [
    ['Kayıp', 'SiC/GaN ile %30–50 daha az anahtarlama kaybı', 0.72, accent],
    ['Hacim', 'Yüksek f → daha küçük L ve C, daha yüksek güç yoğunluğu', 0.58, accent2],
    ['Sıcaklık', 'Daha geniş bant aralığı, yüksek T_j ve zorlu termal tasarım', 0.46, '#f472b6'],
  ];
  effects.forEach(([l, d, f, c], i) => {
    const y = 574 + i * 54;
    text(ctx, l, 804, y + 8, { size: 12.5, family: 'display', weight: 600, color: '#f7fafd' });
    text(ctx, d, 890, y + 8, { size: 10.8, family: 'mono', color: 'rgba(204,222,244,0.62)' });
    roundRect(ctx, 804, y + 20, 704, 6, 3); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    roundRect(ctx, 804, y + 20, 704 * f, 6, 3); ctx.fillStyle = c; ctx.fill();
  });
  text(ctx, 'Malzeme kazancı; kapı sürücüsü, paketleme ve yerleşimle birlikte sisteme yansır.', 804, 742, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.52)' });
}

// ---------------------------------------------------------------------------
// 01-5 Sürme, Ölü Zaman ve Koruma
// ---------------------------------------------------------------------------
function scene5(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Sürme, Ölü Zaman ve Koruma', 'Üst-alt anahtar arası ölü zaman, kapı akımı ve mikrosaniyede devreye giren koruma.');
  // BÜYÜK ZAMANLAMA OSİLOSKOBU
  const sc = scope(ctx, { x: 70, y: 192, w: 1460, h: 344, cols: 16, rows: 8, t, reduced, title: 'YARIM KÖPRÜ ZAMANLAMASI', sub: 'ölü zaman · shoot-through · desatrasyon', accent, accent2, chans: [{ label: 'V_GS,H', color: accent }, { label: 'V_GS,L', color: accent2 }, { label: 'V_PHASE', color: '#fde68a' }, { label: 'I_L', color: '#f472b6' }] });
  const ph = mod(t * 0.14, 1), dt = 0.035, d = 0.44;
  const gateH = (uu) => { const p = mod(uu * 2 + ph, 1); return p < d ? 1 : 0; };
  const gateL = (uu) => { const p = mod(uu * 2 + ph, 1); return p >= d + dt && p < 1 - dt ? 1 : 0; };
  // darbe izleri, dikey ofsetlerle (kanal başına)
  trace(sc, (uu) => (gateH(uu) ? 0.6 : -0.15) + 1.15, { color: accent, lw: 2.6, glow: 10 });
  trace(sc, (uu) => (gateL(uu) ? 0.6 : -0.15) + 0.35, { color: accent2, lw: 2.6, glow: 10 });
  trace(sc, (uu) => (gateH(uu) ? 0.55 : gateL(uu) ? -0.55 : 0.22) - 0.45, { color: '#fde68a', lw: 2.8, glow: 10, samples: 640, from: 0, to: 1 });
  trace(sc, (uu) => { const p = mod(uu * 2 + ph, 1); return 0.16 * Math.sin(TAU * uu * 1.5) + (p > 0.02 && p < 0.96 ? 0.22 : 0); }, { color: '#f472b6', lw: 2.4, glow: 8, alpha: 0.75 });
  // ölü zaman bantları
  for (let k = 0; k < 2; k++) {
    const c = D.mod(k / 2 - ph, 1);
    const x = sc.sx + c * sc.sw;
    const w1 = sc.sw * dt;
    ctx.save(); ctx.fillStyle = withAlpha('#4ade80', 0.16); ctx.fillRect(x, sc.sy, w1, sc.sh); ctx.restore();
    if (k === 0) {
      D.tag(ctx, x + w1 / 2, sc.sy + 16, 'ölü zaman', { color: '#052e1a', bg: '#86efac', size: 9.8, align: 'center', padX: 6, padY: 3, r: 5, family: 'mono', weight: 700 });
    }
  }
  // kanal etiketleri
  refLine(sc, 0.48 + 0.6, '', 'rgba(255,255,255,0.08)');
  text(ctx, 'İkisi aynı anda iletimde olsaydı → DC bara kısa devre (shoot-through)!', 96, 520, { size: 10.8, family: 'mono', weight: 600, color: '#fcd34d' });
  text(ctx, 'Ölü zaman kısa: risk · uzun: gövde diyodu iletim kaybı', 1510, 520, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.6)', align: 'right' });

  // ALT SOL: kapı sürücüsü
  panel(ctx, 70, 552, 700, 210, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'KAPI SÜRÜCÜSÜ · AKIM DARBESİ', 92, 582, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  block(ctx, 96, 604, 150, 70, { label: 'SÜRÜCÜ', sub: 'izole / bootstrap', color: accent, on: 1, r: 12, labelSize: 14 });
  block(ctx, 330, 604, 130, 70, { label: 'MOSFET', sub: 'Q_g = 60 nC', color: accent2, on: 1, r: 12, labelSize: 14 });
  arrow(ctx, 248, 639, 326, 639, { color: accent, lw: 2.6, head: 10 });
  flow(ctx, 252, 639, 324, 639, { color: '#ffe2b8', t, count: 5, speed: 1.1, size: 3.6 });
  text(ctx, 'i_g(tepe)', 290, 618, { size: 10, family: 'mono', weight: 700, color: accent, align: 'center' });
  // kapı akımı darbesi plot
  plot(ctx, (uu) => 0.65 * Math.exp(-((uu - 0.18) ** 2) * 120) * Math.cos(uu * 30), { x: 500, y: 646, w: 240, amp: -42, color: accent, lw: 2.6, samples: 100, glow: 10 });
  text(ctx, 'i_g = Q_g / t_sw ≈ 2 A (30 ns)', 500, 682, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.55)' });
  text(ctx, 'Kapı direnci: yavaş = az EMI, çok kayıp · hızlı = az kayıp, çok halkalanma', 96, 712, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.58)' });
  text(ctx, 'P_gate = Q_g · V_GS · f_sw = 60 nC × 12 V × 200 kHz = 0,144 W', 96, 738, { size: 10.8, family: 'mono', weight: 600, color: withAlpha(accent, 0.9) });

  // ALT SAĞ: DESAT koruması
  panel(ctx, 790, 552, 740, 210, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'DESATRASYON KORUMASI · KISA DEVRE', 812, 582, { size: 11, family: 'mono', weight: 700, color: '#fb7185', ls: 1.2 });
  const gx = 812, gy = 600, gw = 480, gh = 132;
  roundRect(ctx, gx, gy, gw, gh, 10); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); roundRect(ctx, gx, gy, gw, gh, 10); ctx.clip();
  const fault = mod(t * 0.42, 1);
  // V_CE yükselişi ve V_GS kapanışı
  const vceY = (uu) => { if (uu < 0.25) return 0.2; const k = clamp((uu - 0.25) / 0.1, 0, 1); return 0.2 + 0.62 * k; };
  const vgsY = (uu) => uu < 0.5 ? 0.78 : Math.max(0.05, 0.78 - ((uu - 0.5) / 0.12) * 0.73);
  D.line(ctx, gx, gy + gh * 0.25, gx + gw, gy + gh * 0.25, { color: withAlpha(accent2, 0.35), lw: 1.2, dash: [5, 5] });
  text(ctx, 'V_DESAT eşiği', gx + gw - 6, gy + gh * 0.25 - 6, { size: 9, family: 'mono', color: withAlpha(accent2, 0.7), align: 'right' });
  ctx.strokeStyle = '#fb923c'; ctx.lineWidth = 2.6; ctx.beginPath();
  for (let i = 0; i <= 220; i++) { const uu = i / 220; const X = gx + uu * gw, Y = gy + gh - vceY(uu) * (gh - 16); if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke();
  ctx.strokeStyle = accent; ctx.lineWidth = 2.6; ctx.beginPath();
  for (let i = 0; i <= 220; i++) { const uu = i / 220; const X = gx + uu * gw, Y = gy + gh - vgsY(uu) * (gh - 16); if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke();
  // fault anı
  const fx = gx + 0.25 * gw;
  if (fault > 0.25) { ctx.fillStyle = withAlpha('#fb7185', 0.14); ctx.fillRect(fx, gy, gx + gw - fx, gh); }
  ctx.restore();
  text(ctx, 'V_CE', gx + 8, gy + 16, { size: 10, family: 'mono', weight: 700, color: '#fb923c' });
  text(ctx, 'V_GS', gx + 48, gy + 16, { size: 10, family: 'mono', weight: 700, color: accent });
  text(ctx, 'Kısa devre: I_C hızla yükselir, V_CE doymadan çıkar', 1312, 626, { size: 11.2, family: 'body', weight: 600, color: '#f4f8fd' });
  D.paragraph(ctx, 'Sürücü, 1–3 µs içinde V_CE’yi izleyip hatayı algılar ve kapıyı yumuşakça (soft turn-off) kapatır. Ayrıca UVLO, Miller kenetleme ve aşırı sıcaklık korumaları bulunur.', 1312, 648, 200, { size: 11.2, weight: 500, color: 'rgba(214,227,245,0.68)', lh: 1.52, maxLines: 6 });
}
