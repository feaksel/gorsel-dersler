// Bölüm 04 — İzoleli Topolojiler (4 sahne)
import * as D from '../engine/draw.js';
import * as P from '../engine/power.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, text, tag, panel, roundRect, line, circle, glowDot, arrow, plot } = D;
const { scope, trace, refLine, cursorLine, flow, photo, block, coil, cap, mosfet, diode, transformer, meter, legend, sin, gateBi } = P;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

export function renderCh04(E) {
  E.backdrop();
  const s = E.sceneIndex;
  if (s === 0) scene1(E);
  else if (s === 1) scene2(E);
  else if (s === 2) scene3(E);
  else scene4(E);
}

// ---------------------------------------------------------------------------
// 04-1 Flyback
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Neden İzolasyon? Flyback Dönüştürücü', 'Güvenlik ve toprak ayırma: enerji çekirdekte birikir, anahtar kesilince ikincile boşalır.');
  const Dd = 0.4, ph = (t * 0.2) % 1, on = (mod(ph, 1) < Dd);
  // SOL: flyback şeması
  panel(ctx, 70, 196, 720, 368, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'FLYBACK · GALVANİK İZOLASYON SINIRI', 92, 226, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  // bariyer
  const bx = 428;
  ctx.save(); ctx.setLineDash([8, 7]); ctx.strokeStyle = withAlpha('#fde68a', 0.55); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx, 246); ctx.lineTo(bx, 532); ctx.stroke(); ctx.restore();
  text(ctx, 'İZOLE BARIYER', bx, 242, { size: 9.6, family: 'mono', weight: 700, color: '#fde68a', align: 'center', ls: 1 });
  text(ctx, 'BİRİNCİL (HOT · şebeke)', 92, 266, { size: 9.6, family: 'mono', weight: 700, color: '#fdba74' });
  text(ctx, 'İKİNCİL (SELV · dokunulabilir)', 462, 266, { size: 9.6, family: 'mono', weight: 700, color: '#93e4f0' });
  // birincil devre: 400V DC → transformatör primer → Q aşağı
  const yTop = 328, yBot = 500;
  line(ctx, 100, yTop, 330, yTop, { color: withAlpha(accent, 0.55), lw: 2.4 });
  text(ctx, '400 V DC', 100, yTop - 12, { size: 11, family: 'mono', weight: 700, color: accent });
  // primer sargı (transformer sol)
  transformer(ctx, bx - 34, 392, { color: accent, color2: accent2, t, power: on ? 0.9 : 0.5 });
  line(ctx, 330, yTop, 392, yTop, { color: withAlpha(accent, 0.55), lw: 2.4 });
  line(ctx, 330, yTop, 330, 350, { color: withAlpha(accent, 0.4), lw: 2.2 });
  line(ctx, 330, 350, 392, 350, { color: withAlpha(accent, 0.5), lw: 2.2 });
  // anahtar
  roundRect(ctx, 298, 430, 64, 52, 10); ctx.fillStyle = on ? withAlpha(accent, 0.34) : 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = withAlpha(accent, on ? 0.95 : 0.35); ctx.lineWidth = 1.9; ctx.stroke();
  text(ctx, 'Q', 330, 462, { size: 14, family: 'mono', weight: 700, color: on ? '#fff' : 'rgba(204,222,244,0.6)', align: 'center' });
  line(ctx, 330, 392, 330, 430, { color: 'rgba(190,208,230,0.4)', lw: 2.2 });
  line(ctx, 330, 482, 330, yBot, { color: 'rgba(190,208,230,0.4)', lw: 2.2 });
  line(ctx, 100, yBot, 330, yBot, { color: 'rgba(160,180,210,0.3)', lw: 2.2 });
  line(ctx, 100, yBot, 100, yTop, { color: 'rgba(160,180,210,0.2)', lw: 1.6 });
  // RCD kenetleme (primer üstüne paralel)
  ctx.save(); ctx.translate(250, 292); ctx.rotate(Math.PI / 2); diode(ctx, 0, 0, 8, { on: on ? 0.05 : 0.9, color: '#f472b6' }); ctx.restore();
  line(ctx, 250, yTop, 250, 284, { color: 'rgba(244,114,182,0.5)', lw: 1.6 });
  line(ctx, 250, 300, 250, 350, { color: 'rgba(244,114,182,0.5)', lw: 1.6 });
  text(ctx, 'RCD', 228, 300, { size: 8.8, family: 'mono', weight: 700, color: '#f472b6' });
  // sekonder: sargı → diyot → C → yük
  line(ctx, 470, 350, 520, 350, { color: withAlpha(accent2, 0.55), lw: 2.4 });
  ctx.save(); ctx.translate(544, 350); diode(ctx, 0, 0, 11, { on: on ? 0.05 : 1, color: accent2 }); ctx.restore();
  line(ctx, 566, 350, 660, 350, { color: withAlpha(accent2, 0.55), lw: 2.4 });
  line(ctx, 470, 392, 470, yBot, { color: 'rgba(160,180,210,0.3)', lw: 2.2 });
  line(ctx, 470, yBot, 690, yBot, { color: 'rgba(160,180,210,0.3)', lw: 2.2 });
  line(ctx, 660, 350, 660, yBot, { color: 'rgba(160,180,210,0.3)', lw: 2.2 });
  ctx.save(); ctx.translate(620, 386); cap(ctx, 0, 0, 52, { color: accent2, charge: on ? 0.65 : 0.8, label: 'C_out' }); ctx.restore();
  line(ctx, 620, 350, 620, 360, { color: withAlpha(accent2, 0.5), lw: 2 });
  roundRect(ctx, 690, 398, 46, 50, 8); ctx.strokeStyle = 'rgba(255,209,102,0.75)'; ctx.lineWidth = 2; ctx.stroke();
  text(ctx, 'YÜK', 713, 427, { size: 9.2, family: 'mono', weight: 700, color: '#ffd166', align: 'center' });
  line(ctx, 660, 350, 713, 350, { color: withAlpha('#ffd166', 0.6), lw: 2.2 });
  line(ctx, 713, 350, 713, 398, { color: 'rgba(160,180,210,0.3)', lw: 2 });
  text(ctx, '12 V', 742, 378, { size: 11.5, family: 'mono', weight: 700, color: '#fde68a' });
  // enerji akışı: on ise primerde depolama, off ise sekondere aktarım
  flow(ctx, 110, yTop, 310, yTop, { color: accent, t, count: 4, speed: 0.85, size: 3.4 });
  if (!on) flow(ctx, 480, 350, 690, 350, { color: accent2, t, count: 5, speed: 0.95, size: 3.4 });
  // çekirdek enerji göstergesi
  const core = on ? 0.4 + 0.6 * (mod(ph, 1) / Dd) : Math.max(0.1, 0.6 * (1 - (mod(ph, 1) - Dd) / (1 - Dd)));
  ctx.save(); ctx.globalAlpha = 0.25 + 0.55 * core; ctx.fillStyle = withAlpha('#ffd166', 0.6);
  circle(ctx, bx - 34, 392, 14 + 10 * core, { fill: withAlpha('#ffd166', 0.22), stroke: '#ffd166', lw: 1.6 }); ctx.restore();
  text(ctx, on ? 'Q iletimde: enerji çekirdekte birikir (sekonder diyot kapalı)' : 'Q kesimde: enerji ikincile akar, diyot iletimde', 92, 544, { size: 10.8, family: 'mono', weight: 600, color: on ? '#fde68a' : '#93e4f0' });

  // SAĞ: osiloskop V_DS ve I_sec
  const sc = scope(ctx, { x: 820, y: 196, w: 710, h: 368, cols: 10, rows: 8, t, reduced, title: 'FLYBACK · 400 V → 12 V / 3 A', sub: 'n = 0,25 · D ≈ 0,23', accent, accent2, chans: [{ label: 'I_SEC', color: accent2 }, { label: 'V_DS', color: accent }] });
  const p1 = (t * 0.2) % 1;
  trace(sc, (uu) => {
    const p = mod(uu * 1.6 + p1, 1);
    if (p < Dd) return -0.82;
    const q = (p - Dd) / (1 - Dd);
    return -0.82 + 0.74 * Math.sin(Math.PI * Math.min(1, q * 1.8)) * (q < 0.56 ? 1 : Math.max(0, 1 - (q - 0.56) / 0.1));
  }, { color: accent2, lw: 2.8, glow: 12, yOffset: 0.28, samples: 520 });
  trace(sc, (uu) => {
    const p = mod(uu * 1.6 + p1, 1);
    if (p < Dd) return 0.03;
    if (p < Dd + 0.06) return 0.03 + 0.86 * Math.sin(((p - Dd) / 0.06) * Math.PI);
    return 0.03 + 0.22 * Math.exp(-(p - Dd - 0.06) / 0.14) * Math.cos((p - Dd - 0.06) * 60);
  }, { color: accent, lw: 2.6, glow: 10, yOffset: 0.7, samples: 520 });
  refLine(sc, 0.7 + 0.98 * 0.86, 'V_DS: 2·V_in + sıçrama ≈ 900 V', withAlpha(accent, 0.72));
  refLine(sc, 0.28 - 0.82 * 0.86, 'I_sec = 0 (sekonder kapalı)', withAlpha(accent2, 0.6));
  text(ctx, 'D = V_o / (V_o + n·V_in) = 12 / (12 + 0,25×400) = 12/112 = 0,107 (CCM)', 842, 540, { size: 10.6, family: 'mono', color: 'rgba(204,222,244,0.6)' });
  const off = !on;
  D.tag(ctx, 1510, 222, off ? 'ENERJİ AKTARIMI' : 'ENERJİ DEPOLAMA', { color: '#07101a', bg: off ? accent2 : accent, size: 10, align: 'right', family: 'mono', weight: 700 });

  // ALT: üç kart
  const cards = [
    ['İZOLASYON NEDEN?', 'Güvenlik + toprak döngüsü', 'Çıkış şebekeden galvanik olarak ayrılır; kullanıcı dokunabilir (SELV) ve ortak mod gürültüsü kesilir. Geri besleme optokuplör veya izoleli hata yükselteciyle geçer.', accent],
    ['FLYBACK DENKLEMİ', 'V_o = n·V_in·D/(1−D)', 'n = N_s/N_p. Enerji iletimde L_m’de depolanır, kesimde yüke boşalır. Kaçak endüktans sıçramasını RCD veya aktif kenetleme söndürür. 150 W altı adaptörlerin favorisi.', '#fde68a'],
    ['ÇALIŞMA ALANI', '1 anahtar · 1 diyot', 'Az eleman, çok çıkışlı (çoklu sekonder) tasarıma uygun. Sınırlar: yüksek primer tepe akımı, çıkış dalgalanması, sınırlı güç ve EMI.', accent2],
  ];
  cards.forEach(([ttl, sub, desc, col], i) => {
    const x = 70 + i * 492, y = 580, w = 470, h = 182;
    panel(ctx, x, y, w, h, { fill: 'rgba(9,15,27,0.72)', stroke: withAlpha(col, 0.22), r: 16 });
    text(ctx, ttl, x + 20, y + 30, { size: 11, family: 'mono', weight: 700, color: col, ls: 1.1 });
    text(ctx, sub, x + 20, y + 60, { size: 18, family: 'display', weight: 600, color: '#f7fafd' });
    D.paragraph(ctx, desc, x + 20, y + 82, w - 40, { size: 11.5, weight: 500, color: 'rgba(214,227,245,0.68)', lh: 1.52, maxLines: 5 });
  });
}

// ---------------------------------------------------------------------------
// 04-2 Forward, push-pull, köprüler
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Forward, Push-Pull ve Köprü Topolojileri', 'Akı dengesi ve sıfırlama: forward n·D·V_in, yarım köprü n·D_eff·V_in/2, tam köprü n·D_eff·V_in.');
  // SOL ÜST: foto + topoloji karşılaştırma
  photo(ctx, 'img/history/transformer.webp', 70, 196, 310, 232, { badge: '750 kV · ARŞİV', caption: 'Güç transformatörü · Wikimedia Commons', accent, t, alignY: 0.4 });
  const cols = [['Forward', '1 anahtar', 'n·D·V_in', 'sıfırlama sargısı / aktif kenetleme', '50–500 W', accent],
    ['Push-pull', '2 anahtar', 'n·D·V_in', 'ortası uçlu primer; akı kayması riski', '100 W–1 kW', '#fde68a'],
    ['Yarım köprü', '2 anahtar', 'n·D_eff·V_in/2', 'bölücü C; iletimde ±V_in/2', '100 W–1 kW', accent2],
    ['Tam köprü', '4 anahtar', 'n·D_eff·V_in', 'en yüksek güç, en düşük akım stresi', 'kW–MW', '#f472b6']];
  cols.forEach(([n, sw, f, note, pwr, col], i) => {
    const x = 398 + (i % 2) * 292, y = 196 + Math.floor(i / 2) * 120, w = 278, h = 110;
    panel(ctx, x, y, w, h, { fill: 'rgba(9,15,27,0.72)', stroke: withAlpha(col, 0.22), r: 14 });
    text(ctx, n, x + 16, y + 28, { size: 16, family: 'display', weight: 600, color: col });
    tag(ctx, x + w - 14, y + 22, sw, { color: col, bg: withAlpha(col, 0.1), border: withAlpha(col, 0.3), size: 9.4, align: 'right', family: 'mono', weight: 700 });
    text(ctx, f, x + 16, y + 54, { size: 13, family: 'mono', weight: 600, color: '#f4f8fd' });
    text(ctx, note, x + 16, y + 74, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.55)' });
    text(ctx, pwr, x + 16, y + 96, { size: 10.2, family: 'mono', weight: 600, color: withAlpha(col, 0.85) });
  });

  // SOL ALT: akı dengesi / sıfırlama dalgası
  panel(ctx, 70, 448, 900, 314, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'ÇEKİRDEK AKISI · DENGELİ VE KAYAN', 92, 478, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  const gx = 110, gy = 498, gw = 820, gh = 206;
  roundRect(ctx, gx, gy, gw, gh, 10); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); roundRect(ctx, gx, gy, gw, gh, 10); ctx.clip();
  const mid = gy + gh / 2;
  D.line(ctx, gx, mid, gx + gw, mid, { color: 'rgba(255,255,255,0.2)', lw: 1.3 });
  D.line(ctx, gx, gy + 22, gx + gw, gy + 22, { color: withAlpha('#fb7185', 0.55), lw: 1.4, dash: [6, 5] });
  text(ctx, '+B_sat', gx + 8, gy + 18, { size: 9.4, family: 'mono', color: '#fca5a5' });
  text(ctx, '−B_sat', gx + 8, gy + gh - 8, { size: 9.4, family: 'mono', color: '#fca5a5' });
  // dengeli üçgen
  ctx.strokeStyle = accent; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.shadowColor = accent; ctx.shadowBlur = 10;
  ctx.beginPath();
  for (let i = 0; i <= 240; i++) {
    const uu = i / 240; const p = mod(uu * 2 + t * 0.12, 1);
    const b = (p < 0.4 ? p / 0.4 : 1 - (p - 0.4) / 0.6); // 0..1
    const X = gx + uu * gw, Y = gy + gh - 34 - b * 118;
    if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
  }
  ctx.stroke(); ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0;
  // kayan (dengesiz) dalga: ortalama her periyotta yükseliyor, sınıra yaklaşıyor
  ctx.strokeStyle = '#f472b6'; ctx.lineWidth = 2.4; ctx.setLineDash([6, 4]); ctx.beginPath();
  for (let i = 0; i <= 240; i++) {
    const uu = i / 240; const p = mod(uu * 2 + t * 0.08, 1);
    const drift = Math.min(0.86, uu * 0.78);
    const b = (p < 0.42 ? p / 0.42 : 1 - (p - 0.42) / 0.58);
    const X = gx + uu * gw, Y = gy + gh - 34 - (b * 0.72 + drift) * 118 * 0.92;
    if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
  }
  ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
  text(ctx, 'Dengeli sürme: + ve − volt-saniyeler eşit → akı simetrik kalır', gx + 12, gy + gh + 22, { size: 10.4, family: 'mono', color: withAlpha(accent, 0.85) });
  text(ctx, 'Dengesiz (ör. push-pull): akı tek yöne kayar → doygunluk', gx + gw - 12, gy + gh + 22, { size: 10.4, family: 'mono', color: '#f9a8d4', align: 'right' });

  // SAĞ: denklemler + örnek + uyarı
  panel(ctx, 990, 196, 540, 566, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'İZOLELİ KÖPRÜ DENKLEMLERİ', 1014, 228, { size: 11.5, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  text(ctx, 'V_out = n · D · V_in', 1014, 272, { size: 22, family: 'display', weight: 600, color: '#f7fafd' });
  text(ctx, 'forward', 1400, 270, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right' });
  text(ctx, 'V_out = n · D_eff · V_in/2', 1014, 312, { size: 22, family: 'display', weight: 600, color: accent2 });
  text(ctx, 'yarım köprü', 1400, 310, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right' });
  text(ctx, 'V_out = n · D_eff · V_in', 1014, 352, { size: 22, family: 'display', weight: 600, color: '#f472b6' });
  text(ctx, 'tam köprü', 1400, 350, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right' });
  // örnek hesap
  panel(ctx, 1014, 374, 492, 122, { fill: 'rgba(255,255,255,0.035)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  text(ctx, 'ÖRNEK · 48 V GİRİŞ, n = 0,5, D_eff = 0,8', 1032, 400, { size: 9.8, family: 'mono', weight: 700, color: '#fde68a', ls: 0.8 });
  text(ctx, 'Yarım köprü: 0,5 × 0,8 × 24 = 9,6 V', 1032, 428, { size: 12, family: 'mono', weight: 600, color: '#f4f8fd' });
  text(ctx, 'Tam köprü: 0,5 × 0,8 × 48 = 19,2 V', 1032, 452, { size: 12, family: 'mono', weight: 600, color: '#f4f8fd' });
  text(ctx, '12 V için tam köprüde D_eff = 0,5 yeterlidir.', 1032, 476, { size: 11, family: 'mono', color: 'rgba(204,222,244,0.62)' });
  // sıfırlama kuralı
  text(ctx, 'FORWARD SIFIRLAMA', 1014, 526, { size: 10.2, family: 'mono', weight: 700, color: accent, ls: 1.1 });
  text(ctx, 'V_in·D = V_reset·(1−D)', 1014, 556, { size: 17, family: 'display', weight: 600, color: '#f7fafd' });
  D.paragraph(ctx, 'N_r = N_p ise V_reset = V_in ve D_max = 0,5 olur. Aktif kenetleme daha büyük görev oranına izin verir; sıfırlama yoksa çekirdek her periyotta biraz daha doyar.', 1014, 578, 492, { size: 11.2, weight: 500, color: 'rgba(214,227,245,0.68)', lh: 1.5, maxLines: 4 });
  // uyarı kutusu
  panel(ctx, 1014, 664, 492, 76, { fill: 'rgba(251,113,133,0.08)', stroke: 'rgba(251,113,133,0.28)', r: 12 });
  text(ctx, '⚠ AKI KAYMASI (FLUX WALKING)', 1032, 690, { size: 10.4, family: 'mono', weight: 700, color: '#fda4af', ls: 0.8 });
  D.paragraph(ctx, 'Push-pull’de iki kolun volt-saniyeleri farklıysa ortalama akı sıfır olmaz; çekirdek doyar ve anahtarlar aşırı akımla arızalanır. Simetrik sürme + akım modu kontrolü şarttır.', 1032, 708, 456, { size: 10.6, weight: 500, color: 'rgba(255,220,225,0.8)', lh: 1.42, maxLines: 3 });
}

// ---------------------------------------------------------------------------
// 04-3 LLC rezonans
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('LLC Rezonans Dönüştürücü', 'L_r–C_r–L_m tankı: frekansı değiştirerek kazanç; ZVS birincilde, ZCS ikincilde.');
  // SOL ÜST: LLC şematik
  panel(ctx, 70, 196, 720, 214, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'YARIM KÖPRÜ + LLC TANKI', 92, 224, { size: 11, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  const y = 306, ph = mod(t * 0.18, 1), q1 = ph < 0.5;
  // yarım köprü
  roundRect(ctx, 120, 274, 52, 26, 6); ctx.fillStyle = q1 ? withAlpha(accent, 0.36) : 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = withAlpha(accent, q1 ? 0.95 : 0.35); ctx.lineWidth = 1.7; ctx.stroke();
  text(ctx, 'Q1', 146, 292, { size: 10.5, family: 'mono', weight: 700, color: q1 ? '#fff' : 'rgba(204,222,244,0.6)', align: 'center' });
  roundRect(ctx, 120, 332, 52, 26, 6); ctx.fillStyle = !q1 ? withAlpha(accent2, 0.36) : 'rgba(255,255,255,0.04)'; ctx.fill(); ctx.strokeStyle = withAlpha(accent2, !q1 ? 0.95 : 0.35); ctx.lineWidth = 1.7; ctx.stroke();
  text(ctx, 'Q2', 146, 350, { size: 10.5, family: 'mono', weight: 700, color: !q1 ? '#fff' : 'rgba(204,222,244,0.6)', align: 'center' });
  line(ctx, 146, y, 146, 332, { color: 'rgba(190,208,230,0.45)', lw: 2 });
  line(ctx, 146, y, 210, y, { color: withAlpha('#ffd166', 0.65), lw: 2.4 });
  coil(ctx, 252, y, 78, { color: '#ffd166', t, amp: 12, turns: 4, lw: 2.6, label: 'L_r' });
  line(ctx, 294, y, 342, y, { color: withAlpha('#ffd166', 0.65), lw: 2.4 });
  // Cr
  ctx.save(); ctx.translate(366, y); ctx.rotate(Math.PI / 2); cap(ctx, 0, 0, 46, { color: '#ffd166', charge: 0.7 }); ctx.restore();
  text(ctx, 'C_r', 366, y + 42, { size: 10.5, family: 'mono', weight: 700, color: '#ffd166', align: 'center' });
  line(ctx, 392, y, 470, y, { color: withAlpha(accent2, 0.55), lw: 2.4 });
  transformer(ctx, 508, y, { color: accent2, color2: '#f472b6', t, power: 0.8 });
  text(ctx, 'L_m', 508, y - 56, { size: 10, family: 'mono', weight: 700, color: accent2, align: 'center' });
  // sekonder doğrultucu + yük
  line(ctx, 560, y, 610, y, { color: withAlpha('#f472b6', 0.55), lw: 2.2 });
  ctx.save(); ctx.translate(626, y); diode(ctx, 0, 0, 9, { on: 1, color: '#f472b6' }); ctx.restore();
  line(ctx, 642, y, 706, y, { color: withAlpha('#f472b6', 0.55), lw: 2.2 });
  line(ctx, 560, y, 560, y + 56, { color: 'rgba(160,180,210,0.3)', lw: 2 });
  line(ctx, 560, y + 56, 706, y + 56, { color: 'rgba(160,180,210,0.3)', lw: 2 });
  line(ctx, 706, y, 706, y + 56, { color: 'rgba(160,180,210,0.3)', lw: 2 });
  text(ctx, '12 V', 740, y + 6, { size: 11.5, family: 'mono', weight: 700, color: '#f9a8d4' });
  flow(ctx, 300, y, 470, y, { color: '#ffd166', t, count: 4, speed: 0.9, size: 3.2 });
  text(ctx, 'f_sw = 60–140 kHz', 370, 364, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(204,222,244,0.6)', align: 'center' });

  // SOL ALT: LLC osiloskobu
  const sc = scope(ctx, { x: 70, y: 428, w: 720, h: 334, cols: 10, rows: 8, t, reduced, title: 'LLC TANKI · YUMUŞAK ANAHTARLAMA', sub: 'ZVS ölü zamanda gerçekleşir', accent: '#ffd166', accent2: '#5ad7e8', chans: [{ label: 'I_TANK', color: '#ffd166' }, { label: 'V_HB', color: '#5ad7e8' }] });
  const pq = (t * 0.16) % 1;
  trace(sc, (uu) => Math.sin(TAU * (uu * 1.5 - pq)) * 0.72, { color: '#ffd166', lw: 2.8, glow: 12, yOffset: -0.52 });
  trace(sc, (uu) => (mod(uu * 3 + pq, 1) < 0.47 ? 0.56 : mod(uu * 3 + pq, 1) > 0.53 ? -0.56 : 0), { color: '#5ad7e8', lw: 2.6, glow: 10, yOffset: 0.62, samples: 640 });
  // ZVS bölgeleri
  for (let k = 0; k < 3; k++) { const x = sc.sx + D.mod(k / 3 - pq, 1) * sc.sw; ctx.fillStyle = withAlpha('#4ade80', 0.16); ctx.fillRect(x, sc.sy, sc.sw * 0.045, sc.sh); }
  D.tag(ctx, sc.sx + 96, sc.sy + 16, 'ölü zaman → ZVS', { color: '#052e1a', bg: '#86efac', size: 9.6, align: 'center', padX: 7, padY: 3, r: 5, family: 'mono', weight: 700 });
  text(ctx, 'Tank akımı, ölü zamanda anahtar kapasitelerini boşaltır → V_DS sıfırken açılış', 92, 742, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.58)' });

  // SAĞ: kazanç eğrisi + çalışma noktası
  panel(ctx, 820, 196, 710, 566, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'LLC KAZANÇ EĞRİSİ · f_sw / f_r', 844, 228, { size: 11.5, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  text(ctx, 'f_r = 1/(2π√(L_r·C_r)) = 113,1 kHz · k = L_m/L_r = 5', 844, 250, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.58)' });
  const gx = 880, gy = 284, gw = 600, gh = 244;
  const mapX = (fn) => gx + ((fn - 0.6) / 0.9) * gw;
  const mapY = (M) => gy + gh - ((M - 0.6) / 1.2) * gh;
  roundRect(ctx, gx, gy, gw, gh, 10); ctx.fillStyle = '#050c12'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); roundRect(ctx, gx, gy, gw, gh, 10); ctx.clip();
  for (let fn = 0.6; fn <= 1.51; fn += 0.1) D.line(ctx, mapX(fn), gy, mapX(fn), gy + gh, { color: 'rgba(160,205,220,0.07)', lw: 1 });
  for (let M = 0.6; M <= 1.81; M += 0.2) D.line(ctx, gx, mapY(M), gx + gw, mapY(M), { color: 'rgba(160,205,220,0.07)', lw: 1 });
  D.line(ctx, gx, mapY(1), gx + gw, mapY(1), { color: 'rgba(255,255,255,0.25)', lw: 1.3, dash: [4, 5] });
  D.line(ctx, mapX(1), gy, mapX(1), gy + gh, { color: withAlpha(accent, 0.55), lw: 1.6, dash: [5, 5] });
  text(ctx, 'f_r', mapX(1), gy + gh + 18, { size: 10.4, family: 'mono', weight: 700, color: accent, align: 'center' });
  text(ctx, 'kazanç M', gx - 8, gy + 8, { size: 9.8, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right' });
  text(ctx, '1,0', gx - 8, mapY(1) + 3, { size: 9.6, family: 'mono', color: 'rgba(204,222,244,0.5)', align: 'right' });
  // kazanç eğrisi (Q=0.4, k=5 için yaklaşık FHA eğrisi)
  const gain = (fn, Q = 0.45, k = 5) => {
    const Ln = k, f2 = fn * fn;
    const denom = Math.sqrt(((1 - 1 / f2) * Ln * fn / (fn * fn - 1) + 1) ** 2 + 0); // yaklaşık değil, aşağıda normalize FHA
    // Basit normalize FHA: M = 1 / |1 + (1/fn² - 1)/(k) ... | yerine fiziksel biçim:
    const re = 1 + (1 / (k * (1 + k)) ) * (1 - 1 / f2) ; // yerine kullanılan standart form:
    const f = fn;
    const a = 1 - 1 / (f * f);
    const bb = a * (1 / k) + f * (f - 1 / f) * 0 + 0;
    // Standart LLC FHA (Ln = k, Q): M = 1 / sqrt( (1 + (1/k)*(1 - 1/f²))² + (Q*(f - 1/f))² )
    const term1 = 1 + (1 / k) * (1 - 1 / f2);
    const term2 = Q * (f - 1 / f);
    return 1 / Math.sqrt(term1 * term1 + term2 * term2);
  };
  ctx.save(); ctx.strokeStyle = accent; ctx.lineWidth = 3.2; ctx.lineJoin = 'round'; ctx.shadowColor = accent; ctx.shadowBlur = 12;
  ctx.beginPath();
  for (let i = 0; i <= 220; i++) {
    const fn = 0.6 + (0.9 * i) / 220; const M = gain(fn);
    const X = mapX(fn), Y = mapY(Math.min(1.8, M));
    if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
  }
  ctx.stroke(); ctx.restore();
  // ikinci eğri (hafif yük Q=0.25)
  ctx.save(); ctx.strokeStyle = withAlpha(accent2, 0.55); ctx.lineWidth = 1.8; ctx.setLineDash([5, 5]);
  ctx.beginPath();
  for (let i = 0; i <= 220; i++) { const fn = 0.6 + (0.9 * i) / 220; const M = gain(fn, 0.25); const X = mapX(fn), Y = mapY(Math.min(1.8, M)); if (!i) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
  ctx.stroke(); ctx.restore();
  // bölgeler
  text(ctx, 'BOOST (ZVS)', gx + gw * 0.14, gy + 28, { size: 10.2, family: 'mono', weight: 700, color: '#86efac' });
  text(ctx, 'BUCK (ZVS)', gx + gw * 0.66, gy + 28, { size: 10.2, family: 'mono', weight: 700, color: '#93c5fd' });
  // çalışma noktası: f_sw 95..140 kHz arasında salınıyor (kullanıcı hissi için)
  const fnNow = 0.84 + 0.36 * (0.5 + 0.5 * Math.sin(t * 0.55));
  const Mnow = gain(fnNow);
  const px = mapX(fnNow), py = mapY(Math.min(1.8, Mnow));
  D.line(ctx, px, py, px, gy + gh, { color: 'rgba(255,255,255,0.25)', lw: 1.2, dash: [4, 4] });
  D.glowDot(ctx, px, py, 6.2, '#ffffff', 18, 1);
  const fsw = fnNow * 113.1;
  tag(ctx, px > gx + gw * 0.7 ? px - 14 : px + 14, Math.max(gy + 18, py - 22), `f_sw = ${fsw.toFixed(0)} kHz · M = ${Mnow.toFixed(2)}`, { color: '#07101a', bg: '#fde68a', size: 10, align: px > gx + gw * 0.7 ? 'right' : 'left', family: 'mono', weight: 700 });
  ctx.restore();
  // alt kartlar
  const cards = [
    ['ZVS (birincil)', 'Anahtarlar sıfır gerilimde açılır', accent],
    ['ZCS (ikincil)', 'Diyotlar sıfır akımda kapanır', accent2],
    ['Frekans modülasyonu', 'f ↑ → kazanç ↓; f ↓ → kazanç ↑', '#f472b6'],
  ];
  cards.forEach(([ttl, desc, col], i) => {
    const y = 558 + i * 58;
    panel(ctx, 844, y, 662, 50, { fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(col, 0.2), r: 12 });
    text(ctx, ttl, 862, y + 21, { size: 12, family: 'display', weight: 600, color: col });
    text(ctx, desc, 862, y + 40, { size: 10.4, family: 'mono', color: 'rgba(214,227,245,0.68)' });
    if (i === 0) text(ctx, '60 µH / 33 nF → 113,1 kHz', 1488, y + 30, { size: 10.2, family: 'mono', weight: 600, color: withAlpha(col, 0.85), align: 'right' });
  });
  text(ctx, 'Uygulama: sunucu PSU, TV, EV OBC · 100 W – 20 kW · verim %93–98', 844, 746, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.52)' });
}

// ---------------------------------------------------------------------------
// 04-4 Yalıtım, güvenlik, yalıtımlı sürücü
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent, accent2, reduced } = E;
  E.header('Yalıtım, Güvenlik ve Yalıtımlı Sürücü', 'Creepage, clearance ve takviye yalıtım: güvenlik marjı verimden önce gelir.');
  // SOL: yalıtım kesiti
  panel(ctx, 70, 196, 780, 566, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'YALITIM BARYERİ · KESİT', 94, 228, { size: 11.5, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  // bölgeler
  roundRect(ctx, 100, 252, 270, 420, 16); ctx.fillStyle = withAlpha('#fb923c', 0.07); ctx.fill(); ctx.strokeStyle = withAlpha('#fb923c', 0.35); ctx.lineWidth = 1.5; ctx.stroke();
  roundRect(ctx, 550, 252, 276, 420, 16); ctx.fillStyle = withAlpha(accent2, 0.07); ctx.fill(); ctx.strokeStyle = withAlpha(accent2, 0.35); ctx.lineWidth = 1.5; ctx.stroke();
  text(ctx, 'BİRİNCİL · TEHLİKELİ GERİLİM', 118, 282, { size: 10.5, family: 'mono', weight: 700, color: '#fdba74', ls: 0.9 });
  text(ctx, 'İKİNCİL · SELV (dokunulabilir)', 568, 282, { size: 10.5, family: 'mono', weight: 700, color: '#93e4f0', ls: 0.9 });
  // transformatör sargıları + bant
  transformer(ctx, 470, 420, { color: accent, color2: accent2, t, power: 0.75 });
  // yalıtım bandı
  ctx.save();
  for (let i = 0; i < 3; i++) line(ctx, 448 + i * 5, 366, 448 + i * 5, 474, { color: withAlpha('#fde68a', 0.55), lw: 2.4 });
  ctx.restore();
  text(ctx, 'takviye yalıtım', 470, 504, { size: 10, family: 'mono', weight: 700, color: '#fde68a', align: 'center' });
  // creepage ölçüsü (yüzey boyunca)
  D.arrow(ctx, 372, 344, 444, 344, { color: '#fde68a', lw: 2, head: 8, double: true });
  text(ctx, 'creepage', 408, 332, { size: 10, family: 'mono', weight: 700, color: '#fde68a', align: 'center' });
  text(ctx, 'sızıntı yolu', 408, 362, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.55)', align: 'center' });
  // clearance ölçüsü (hava aralığı)
  D.arrow(ctx, 372, 566, 444, 566, { color: '#f472b6', lw: 2, head: 8, double: true });
  text(ctx, 'clearance', 408, 554, { size: 10, family: 'mono', weight: 700, color: '#f472b6', align: 'center' });
  text(ctx, 'hava aralığı', 408, 584, { size: 9, family: 'mono', color: 'rgba(204,222,244,0.55)', align: 'center' });
  // Y kondansatörü köprüsü (üstte)
  const yx = 470, yy = 314;
  line(ctx, 380, yy, yx - 18, yy, { color: withAlpha('#a78bfa', 0.6), lw: 2 });
  line(ctx, yx - 12, yy - 12, yx - 12, yy + 12, { color: '#a78bfa', lw: 3 });
  line(ctx, yx + 12, yy - 12, yx + 12, yy + 12, { color: '#a78bfa', lw: 3 });
  line(ctx, yx + 18, yy, 548, yy, { color: withAlpha('#a78bfa', 0.6), lw: 2 });
  text(ctx, 'Y kondansatörü', yx, yy - 20, { size: 9.6, family: 'mono', weight: 700, color: '#c4b5fd', align: 'center' });
  // optokuplör / izole sürücü (altta)
  roundRect(ctx, 400, 616, 140, 38, 9); ctx.fillStyle = 'rgba(167,139,250,0.14)'; ctx.fill(); ctx.strokeStyle = 'rgba(167,139,250,0.55)'; ctx.lineWidth = 1.5; ctx.stroke();
  text(ctx, 'İZOLE SÜRÜCÜ', 470, 640, { size: 10, family: 'mono', weight: 700, color: '#c4b5fd', align: 'center' });
  // ortak mod akımı döngüsü
  ctx.save(); ctx.strokeStyle = withAlpha('#a78bfa', 0.5); ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
  ctx.beginPath(); ctx.moveTo(200, 616); ctx.quadraticCurveTo(300, 690, 400, 636); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(540, 636); ctx.quadraticCurveTo(640, 676, 740, 600); ctx.stroke(); ctx.restore();
  flow(ctx, 210, 618, 396, 636, { color: '#c4b5fd', t, count: 3, speed: 0.5, curve: 0.1, size: 3.2 });
  text(ctx, 'ortak mod akımı (C_iw + Y) → şasiye', 164, 706, { size: 10, family: 'mono', color: 'rgba(204,222,244,0.58)' });
  text(ctx, 'Transformatörün birincil-ikincil kapasitesi C_iw, hızlı dv/dt’yi ortak mod akımına çevirir.', 94, 742, { size: 10.4, family: 'mono', color: 'rgba(204,222,244,0.56)' });

  // SAĞ: standartlar + sürücü
  panel(ctx, 870, 196, 660, 270, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'STANDARTLAR VE YALITIM SINIFLARI', 892, 228, { size: 11.5, family: 'mono', weight: 700, color: accent, ls: 1.2 });
  const stds = [
    ['IEC 60664-1', 'Yalıtım koordinasyonu: çalışma gerilimi, kirlilik derecesi, malzeme grubu → creepage/clearance.'],
    ['IEC 62368-1', 'Ses/video, bilgi ve iletişim ekipmanları güvenliği: enerji kaynağı sınıfları, erişilebilir bölüm sınırları.'],
    ['Takviye yalıtım', 'İki bağımsız temel yalıtım düzeyi; şebekeden dokunulabilir çıkışa güvenli bariyer.'],
  ];
  stds.forEach(([ttl, desc], i) => {
    const y = 252 + i * 66;
    roundRect(ctx, 892, y, 4, 50, 2); ctx.fillStyle = withAlpha(accent, 0.75); ctx.fill();
    text(ctx, ttl, 908, y + 16, { size: 12.5, family: 'display', weight: 600, color: '#f7fafd' });
    D.paragraph(ctx, desc, 908, y + 34, 598, { size: 11, weight: 500, color: 'rgba(214,227,245,0.68)', lh: 1.42, maxLines: 2 });
  });

  panel(ctx, 870, 482, 660, 280, { fill: 'rgba(9,15,27,0.72)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
  text(ctx, 'YALITIMLI KAPISÜRÜCÜSÜ · SİNYAL YOLU', 892, 512, { size: 11.5, family: 'mono', weight: 700, color: accent2, ls: 1.2 });
  // blok diagram: kontrol → izolasyon → sürücü → MOSFET (izole güç)
  const y2 = 566;
  block(ctx, 890, y2, 130, 62, { label: 'KONTROL', sub: 'PWM · 3,3 V', color: '#86efac', on: 1, r: 12, labelSize: 12.5 });
  block(ctx, 1072, y2, 124, 62, { label: 'İZOLATÖR', sub: 'optik / kapasitif', color: '#c4b5fd', on: 1, r: 12, labelSize: 12.5 });
  block(ctx, 1250, y2, 124, 62, { label: 'SÜRÜCÜ', sub: '2 A tepe', color: accent, on: 1, r: 12, labelSize: 12.5 });
  block(ctx, 1420, y2, 90, 62, { label: 'MOSFET', sub: 'yük tarafı', color: accent2, on: 1, r: 12, labelSize: 11.5 });
  arrow(ctx, 1022, y2 + 31, 1068, y2 + 31, { color: '#86efac', lw: 2.2, head: 9 });
  arrow(ctx, 1198, y2 + 31, 1246, y2 + 31, { color: '#c4b5fd', lw: 2.2, head: 9 });
  arrow(ctx, 1376, y2 + 31, 1416, y2 + 31, { color: accent, lw: 2.2, head: 9 });
  flow(ctx, 1026, y2 + 31, 1066, y2 + 31, { color: '#c4b5fd', t, count: 3, speed: 0.9, size: 3 });
  flow(ctx, 1378, y2 + 31, 1414, y2 + 31, { color: '#ffe2b8', t, count: 3, speed: 1.0, size: 3 });
  // izolasyon bariyeri (dikey) kontrol ile sürücü arasında
  ctx.save(); ctx.setLineDash([7, 6]); ctx.strokeStyle = withAlpha('#fde68a', 0.55); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(1226, 540); ctx.lineTo(1226, 640); ctx.stroke(); ctx.restore();
  text(ctx, 'galvanik bariyer', 1226, 654, { size: 9.4, family: 'mono', weight: 700, color: '#fde68a', align: 'center' });
  text(ctx, 'İzoleli DC/DC veya bootstrap besleme, sürücünün yüzen tarafını besler.', 892, 690, { size: 10.8, family: 'mono', color: 'rgba(204,222,244,0.62)' });
  text(ctx, 'Yüksek dv/dt → yalıtım kapasitesi üzerinden CM akımı → Y kapasitörü ve şasi dönüşü.', 892, 716, { size: 10.2, family: 'mono', color: 'rgba(204,222,244,0.52)' });
  text(ctx, 'Güvenlik, verim ve maliyetten önce gelir.', 892, 742, { size: 11, family: 'mono', weight: 600, color: withAlpha(accent2, 0.9) });
}
