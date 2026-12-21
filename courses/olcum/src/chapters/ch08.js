// Bölüm 08 — Frekans, Zaman ve Sayaçlar (3 sahne)
import * as D from '../engine/draw.js';
import * as H from '../engine/hud.js';

const { TAU, clamp, lerp, mod, withAlpha, text, circle, line, roundRect, panel, glowDot, arrow } = D;
const { amber: A, cyan: B, green: G, red: R, violet: V, white } = H.C;

function scene1(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Frekans Sayacı ve Kapı Süresi', 'Sayaç, kapı süresi boyunca kenar sayar; belirsizlik ±1 sayım → Δf/f = 1/(f·T). 10 MHz’de 1 s kapı ±0,1 ppm, 10 ms kapı ±10 ppm verir.');

  // Sol: büyük frekans sayacı
  panel(ctx, 90, 222, 830, 340, { r: 20, fill: 'rgba(9,15,27,0.9)', stroke: 'rgba(255,255,255,0.13)', lw: 1.4, shadow: true });
  text(ctx, 'FREKANS SAYACI · CH1', 116, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  text(ctx, '10 MHz referans girişi · 50 Ω', 896, 252, { size: 9.6, family: 'mono', color: 'rgba(206,226,246,0.55)', align: 'right' });
  // kapı ilerlemesi (canlı 1 s döngüsü)
  const gateProg = mod(t, 2.4) / 2.4;
  const count = 10000000 + Math.round(0.8 * Math.sin(t * 1.4)); // ±1 sayım örneği
  const disp = `${Math.floor(count / 1e6)},${String(Math.floor(count / 1e3) % 1000).padStart(3, '0')} ${String(count % 1000).padStart(3, '0')}`;
  text(ctx, disp, 138, 348, { size: 58, family: 'mono', weight: 700, color: A, shadow: { color: withAlpha(A, 0.35), blur: 22, y: 0 } });
  text(ctx, 'MHz', 610, 348, { size: 24, family: 'mono', weight: 600, color: withAlpha(A, 0.75) });
  text(ctx, 'BELİRSİZLİK ±1 SAYIM → ±0,1 ppm', 138, 388, { size: 10.4, family: 'mono', weight: 600, color: G });
  // giriş sinyali ve kapı şeridi
  const sc = { x: 116, y: 414, w: 778, h: 122 };
  panel(ctx, sc.x, sc.y, sc.w, sc.h, { r: 12, fill: 'rgba(4,11,21,0.9)', stroke: 'rgba(255,255,255,0.09)', lw: 1 });
  // sinyal kare dalga (hızlı)
  H.trace(ctx, { x: sc.x, y: sc.y, w: sc.w, h: sc.h }, (x) => (Math.sin(TAU * (x * 60 - t * 5.5)) >= 0 ? 0.42 : -0.42), { color: withAlpha(B, 0.8), lw: 1.5, amp: sc.h * 0.32 });
  // kapı penceresi
  const gw = sc.w * 0.55;
  const gx = sc.x + mod(t * 0.42, 1) * (sc.w - gw);
  ctx.save(); ctx.fillStyle = withAlpha(G, 0.1); ctx.fillRect(gx, sc.y, gw, sc.h);
  ctx.strokeStyle = withAlpha(G, 0.75); ctx.lineWidth = 1.6; ctx.strokeRect(gx, sc.y + 2, gw, sc.h - 4); ctx.restore();
  text(ctx, 'KAPI AÇIK · kenar sayılıyor', gx + gw / 2, sc.y + 16, { size: 9.6, family: 'mono', weight: 600, color: G, align: 'center' });
  text(ctx, 'giriş 10 MHz', sc.x + 10, sc.y + 16, { size: 9.4, family: 'mono', color: withAlpha(B, 0.75) });

  // Sağ: kapı süresi karşılaştırması
  H.resultBox(ctx, 950, 222, 560, 108, 'BAĞIL BELİRSİZLİK', 'Δf / f = 1 / (f · T)', { color: A, accent: B, sub: 'f = 10 MHz · ±1 sayım' });
  H.readout(ctx, 950, 344, 272, 104, 'KAPI 1 s', '±0,1 ppm', { color: G, sub: '1 / (10⁷ × 1) = 10⁻⁷', size: 24 });
  H.readout(ctx, 1238, 344, 272, 104, 'KAPI 10 ms', '±10 ppm', { color: R, sub: '1 / (10⁷ × 0,01) = 10⁻⁵', size: 24 });
  H.readout(ctx, 950, 462, 560, 100, 'ÇÖZÜNÜRLÜK İÇİN', 'Kapı süresini uzat', { color: B, sub: 'ölçüm süresi 10× artarsa hata 10× azalır · 10 ms → 1 s', size: 20 });

  // Alt sol: karşılıklı (reciprocal) sayıcı
  panel(ctx, 90, 580, 830, 100, { r: 16, fill: 'rgba(9,15,27,0.84)', stroke: 'rgba(255,255,255,0.1)', lw: 1.2 });
  text(ctx, 'KARŞILIKLI SAYICI · 100 MHz REFERANS', 114, 606, { size: 9.8, family: 'mono', weight: 700, color: A, ls: 0.8 });
  // sinyal periyodu boyunca referans saat sayımı
  const rx = 114, rw = 560, ry = 642;
  line(ctx, rx, ry, rx + rw, ry, { color: 'rgba(255,255,255,0.22)', lw: 1.4 });
  for (let i = 0; i < 24; i++) {
    const x = rx + (i / 24) * rw;
    const on = i < 10 + (Math.sin(t * 1.8) > 0 ? 1 : 0);
    line(ctx, x, ry - 12, x, ry, { color: withAlpha(on ? G : 'rgba(255,255,255,0.2)', 0.85), lw: on ? 2 : 1 });
  }
  text(ctx, 'referans kenarı: 10 ns', rx + rw + 10, ry + 4, { size: 9.4, family: 'mono', color: 'rgba(206,226,246,0.6)' });
  text(ctx, 'düşük frekansta da yüksek çözünürlük · TCXO / OCXO / GPSDO referans', 114, 672, { size: 10.4, family: 'body', color: 'rgba(214,230,248,0.66)' });

  // Sağ alt: hata bar grafiği
  panel(ctx, 950, 580, 560, 100, { r: 16, fill: 'rgba(9,15,27,0.84)', stroke: 'rgba(255,255,255,0.1)', lw: 1.2 });
  text(ctx, 'BAĞIL HATA (log ölçek)', 974, 604, { size: 9.6, family: 'mono', weight: 700, color: A, ls: 0.8 });
  [['1 s', 0.12, G, '0,1 ppm'], ['10 ms', 0.62, R, '10 ppm'], ['100 ms', 0.42, A, '1 ppm']].forEach((b, i) => {
    const y = 620 + i * 19;
    text(ctx, b[0], 974, y + 11, { size: 9.4, family: 'mono', color: 'rgba(214,230,248,0.68)' });
    roundRect(ctx, 1034, y + 3, 360, 9, 4.5); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    roundRect(ctx, 1034, y + 3, Math.max(6, 360 * b[1] * (0.96 + 0.04 * Math.sin(t * 2 + i))), 9, 4.5); ctx.fillStyle = withAlpha(b[2], 0.85); ctx.fill();
    text(ctx, b[3], 1490, y + 11, { size: 9.4, family: 'mono', weight: 600, color: b[2], align: 'right' });
  });
}

function scene2(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Saat Kararlılığı ve Allan Varyansı', 'Allan sapması, τ ortalama süresindeki frekans kararlılığını ölçer. Beyaz FM’de eğri τ⁻¹ᐟ² iner: 1 s’de 1·10⁻¹¹ olan OCXO, 100 s’de ≈ 1·10⁻¹² olur.');

  // Sol: Allan deviation eğrisi
  panel(ctx, 90, 222, 790, 450, { r: 18, fill: 'rgba(9,15,27,0.88)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'ALLAN SAPMASI σ_y(τ)', 114, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  const gx = 172, gy = 286, gw = 650, gh = 310;
  line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.22)', lw: 1.4 });
  line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.22)', lw: 1.4 });
  // log-log: x τ 0.1..10000 s, y 1e-14..1e-8
  const mapX = (tau) => gx + ((Math.log10(tau) + 1) / 5) * gw;
  const mapY = (sig) => gy + ((-8 - Math.log10(sig)) / 6) * gh; // 1e-8 üstte, 1e-14 altta
  for (let e = 0; e <= 5; e++) {
    const tau = 10 ** (-1 + e);
    const x = mapX(tau);
    line(ctx, x, gy, x, gy + gh, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    text(ctx, tau >= 1 ? `${tau} s` : `${tau}`, x, gy + gh + 20, { size: 9, family: 'mono', color: 'rgba(206,226,246,0.55)', align: 'center' });
  }
  for (let e = 8; e <= 14; e++) {
    const y = mapY(10 ** -e);
    line(ctx, gx, y, gx + gw, y, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    text(ctx, `1e−${e}`, gx - 8, y + 4, { size: 8.8, family: 'mono', color: 'rgba(206,226,246,0.5)', align: 'right' });
  }
  // OCXO: white FM τ^-0.5 from 1e-11 @1s, flicker floor at 3e-13
  const ocxo = (tau) => Math.max(3e-13, 1e-11 * Math.sqrt(1 / tau) * (1 + 0.06 * Math.sin(Math.log10(tau) * 4 + t * 0.7)));
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 100; i++) {
    const tau = 10 ** (-1 + (i / 100) * 5);
    const px = mapX(tau), py = mapY(ocxo(tau));
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = A; ctx.lineWidth = 2.8; ctx.shadowColor = A; ctx.shadowBlur = 14; ctx.stroke(); ctx.restore();
  // GPSDO / rubidyum referans (daha iyi)
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 100; i++) {
    const tau = 10 ** (-1 + (i / 100) * 5);
    const sig = Math.max(2e-14, 2e-12 * Math.sqrt(1 / Math.max(0.1, tau)) * (tau > 100 ? Math.sqrt(100 / tau) : 1) * 0.55);
    const px = mapX(tau), py = mapY(sig);
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = withAlpha(B, 0.7); ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.restore();
  text(ctx, 'OCXO', mapX(1) + 10, mapY(1e-11) - 12, { size: 11, family: 'mono', weight: 700, color: A });
  text(ctx, 'GPS disiplinli referans', mapX(100) + 10, mapY(1e-13) - 12, { size: 10.5, family: 'mono', weight: 600, color: B });
  // nokta işaretçileri
  glowDot(ctx, mapX(1), mapY(ocxo(1)), 4.5, G, 12, 1);
  text(ctx, '1 s → 1e−11', mapX(1) + 10, mapY(ocxo(1)) - 10, { size: 9.8, family: 'mono', weight: 600, color: G });
  const tau100 = 100;
  glowDot(ctx, mapX(tau100), mapY(ocxo(tau100)), 4.5, G, 12, 1);
  text(ctx, '100 s → ≈1e−12', mapX(tau100) + 10, mapY(ocxo(tau100)) - 10, { size: 9.8, family: 'mono', weight: 600, color: G });
  // canlı τ tarayıcı
  const su = 0.25 + 0.2 * Math.sin(t * 0.35);
  const tauS = 10 ** (-1 + su * 5);
  const sx = mapX(tauS), sy = mapY(ocxo(tauS));
  line(ctx, sx, gy, sx, gy + gh, { color: withAlpha(G, 0.4), lw: 1.2 });
  glowDot(ctx, sx, sy, 4, A, 12, 0.9);
  text(ctx, `pembe/testere eğim −1/2: beyaz FM`, gx + 12, gy + 18, { size: 9.8, family: 'mono', color: 'rgba(206,226,246,0.62)' });
  text(ctx, `uzun τ’da sıcaklık + yaşlanma: eğri düzleşir`, gx + 12, gy + gh - 12, { size: 9.8, family: 'mono', color: 'rgba(206,226,246,0.62)' });

  // Sağ üst: iki saat karşılaştırması
  panel(ctx, 910, 222, 600, 250, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'KARARLILIK · AYNI NOMİNAL FREKANS', 934, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 0.9 });
  const drift = 0.6 * Math.sin(t * 0.35);
  // iki saat faz farkı
  const cx = 1210, cy = 350;
  circle(ctx, cx, cy, 74, { stroke: 'rgba(255,255,255,0.08)', lw: 12 });
  ctx.save(); ctx.strokeStyle = G; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(cx, cy, 74, -Math.PI / 2 + t * 0.5, -Math.PI / 2 + t * 0.5 + Math.PI * 0.92); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.strokeStyle = withAlpha(A, 0.8); ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(cx, cy, 60, -Math.PI / 2 + t * 0.5 + 0.5 * drift, -Math.PI / 2 + t * 0.5 + Math.PI * 0.5 + 0.5 * drift); ctx.stroke(); ctx.restore();
  text(ctx, 'saat A', cx, cy - 8, { size: 11, family: 'mono', weight: 600, color: G, align: 'center' });
  text(ctx, 'saat B', cx, cy + 16, { size: 11, family: 'mono', weight: 600, color: A, align: 'center' });
  text(ctx, 'küçük faz kayması', cx, cy + 36, { size: 8.8, family: 'mono', color: 'rgba(206,226,246,0.55)', align: 'center' });
  H.readout(ctx, 934, 300, 240, 74, 'DOĞRULUK', 'ortalama sapma', { color: B, sub: 'nominalden uzaklık', size: 17 });
  H.readout(ctx, 934, 382, 240, 74, 'KARARLILIK', 'Allan sapması', { color: G, sub: 'zaman içindeki dalgalanma', size: 17 });

  // Sağ alt: iki kavram kartı
  H.readout(ctx, 910, 488, 292, 84, 'DOĞRULUK (ACCURACY)', 'kalibrasyon', { color: B, sub: 'ortalama frekans nominalde mi?', size: 19 });
  H.readout(ctx, 1218, 488, 292, 84, 'KARARLILIK (STABILITY)', 'Allan varyansı', { color: G, sub: 'frekans zamanla ne kadar oynuyor?', size: 18 });
  text(ctx, 'TCXO ≈ 1e−7 · OCXO ≈ 1e−11 · rubidyum ≈ 1e−12 · GPSDO uzun vadede uyduya kilitli', 910, 606, { size: 10.4, family: 'mono', weight: 500, color: 'rgba(214,232,248,0.66)' });
  // canlı saat tıkları
  for (let i = 0; i < 5; i++) {
    const s = mod(t * 0.4 + i / 5, 1);
    glowDot(ctx, 930 + s * 560, 654, 2.4, withAlpha(A, 0.7), 8, Math.sin(s * Math.PI) * 0.65);
  }
}

function scene3(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('PLL ve Frekans Sentezi', 'Faz kilitli döngü fazı referansa kilitler. Bölücü N = 2400 ise fout = 2400 × 10 MHz = 24 GHz; referans faz gürültüsü bant içinde 20·log N ≈ 67,6 dB kötüleşir.');

  // Üst: PLL blok diyagramı
  panel(ctx, 90, 222, 1010, 300, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'FAZ KİLİTLİ DÖNGÜ (PLL)', 114, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  const lock = 0.5 + 0.5 * Math.sin(t * 0.45); // kilitlenme salınımı
  H.block(ctx, 120, 300, 150, 84, 'REFERANS', '10,000 MHz', { color: A, active: 0.6, titleSize: 12.5 });
  H.block(ctx, 330, 300, 160, 84, 'FAZ DEDEKTÖRÜ', 'φ karşılaştır', { color: B, active: 0.5 + 0.4 * Math.sin(t * 3), titleSize: 11.5 });
  H.block(ctx, 550, 300, 160, 84, 'DÖNGÜ SÜZGECİ', 'alçak geçiren', { color: V, active: 0.5, titleSize: 11.5 });
  H.block(ctx, 770, 300, 160, 84, 'VCO', '24,000 GHz', { color: G, active: 0.6 + 0.3 * lock, titleSize: 13 });
  H.flow(ctx, 272, 342, 328, 342, t, { color: A, speed: 0.55, dots: 2, lw: 2 });
  H.flow(ctx, 492, 342, 548, 342, t, { color: B, speed: 0.55, dots: 2, lw: 2 });
  H.flow(ctx, 712, 342, 768, 342, t, { color: V, speed: 0.55, dots: 2, lw: 2 });
  // VCO çıkışı
  line(ctx, 930, 342, 1060, 342, { color: withAlpha(G, 0.6), lw: 2.4 });
  text(ctx, 'f_out = 24,000 GHz', 1040, 326, { size: 11, family: 'mono', weight: 700, color: G, align: 'right' });
  for (let i = 0; i < 4; i++) {
    const s = mod(t * 0.55 + i / 4, 1);
    glowDot(ctx, 934 + s * 118, 342, 3, G, 10, Math.sin(s * Math.PI) * 0.8);
  }
  // geri besleme: ÷N
  H.block(ctx, 540, 440, 180, 58, 'BÖLÜCÜ ÷ N', 'N = 2400', { color: A, active: 0.6, titleSize: 12 });
  ctx.save(); ctx.strokeStyle = withAlpha(A, 0.55); ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
  ctx.beginPath(); ctx.moveTo(850, 400); ctx.lineTo(850, 469); ctx.lineTo(722, 469); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.strokeStyle = withAlpha(A, 0.55); ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
  ctx.beginPath(); ctx.moveTo(538, 469); ctx.lineTo(410, 469); ctx.lineTo(410, 386); ctx.stroke(); ctx.restore();
  arrow(ctx, 412, 412, 410, 388, { color: A, lw: 1.8, head: 8 });
  for (let i = 0; i < 3; i++) {
    const s = mod(t * 0.32 + i / 3, 1);
    const px = s < 0.5 ? lerp(850, 850, 0) : 0;
    glowDot(ctx, lerp(850, 720, clamp(s * 2, 0, 1)), 469, 2.8, A, 8, 0.8);
    glowDot(ctx, lerp(538, 412, clamp(s * 2 - 1, 0, 1)), 469, 2.8, A, 8, 0.8);
  }
  // faz dedektörü sinyali
  text(ctx, 'f_pd = 10 MHz', 410, 414, { size: 9.4, family: 'mono', weight: 600, color: B, align: 'center' });
  // kilit göstergesi (blokların altındaki boş şeritte)
  circle(ctx, 640, 416, 5, { fill: lock > 0.35 ? G : R });
  text(ctx, lock > 0.35 ? 'KİLİTLİ' : 'KİLİTLENİYOR', 652, 420, { size: 9.4, family: 'mono', weight: 600, color: lock > 0.35 ? G : R });

  // Sağ: okumalar
  H.resultBox(ctx, 1120, 222, 390, 104, 'ÇIKIŞ FREKANSI', '24,000 GHz', { color: G, accent: A, sub: 'f_out = N · f_ref = 2400 × 10 MHz' });
  H.readout(ctx, 1120, 338, 188, 86, 'N', '2400', { color: A, sub: 'bölücü oranı', size: 22 });
  H.readout(ctx, 1322, 338, 188, 86, 'f_pd', '10 MHz', { color: B, sub: 'faz karşılaştırma', size: 20 });
  H.readout(ctx, 1120, 436, 390, 86, 'FAZ GÜRÜLTÜSÜ ÇARPANI', '20·log₁₀(2400) = 67,6 dB', { color: R, sub: 'referans gürültüsü bant içinde yükselir', size: 17 });
  H.readout(ctx, 1120, 536, 390, 88, 'DÖNGÜ BANT GENİŞLİĞİ', '100 kHz', { color: V, sub: 'içinde referans, dışında VCO gürültüsü', size: 21 });

  // Alt: faz gürültüsü profili
  const sc = H.screen(ctx, 90, 546, 1010, 138, { label: 'FAZ GÜRÜLTÜSÜ · BANT İÇİ / BANT DIŞI', sub: 'log ofset · 1 kHz – 10 MHz', color: V, cols: 10, rows: 4 });
  const pn = (x) => {
    const off = 10 ** (3 + x * 4); // Hz 1k..10M
    const inBand = -70 - 10 * Math.log10(1 + (off / 100e3) ** 2);
    const outBand = -120 - 20 * Math.log10(off / 100e3) * 0.4 - 10;
    return Math.max(-150, Math.min(-50, Math.max(inBand, outBand) + 2 * Math.sin(off * 0.0001 + t * 1.2))); // arbitrary offset map
  };
  H.trace(ctx, sc, (x) => {
    const off = 10 ** (3 + x * 4);
    const refPart = -60 - 10 * Math.log10(1 + (off / 100e3) ** 2);
    const vcoPart = -140 + 25 * Math.log10(1 + off / 100e3);
    const val = Math.max(refPart, vcoPart) + 0.8 * Math.sin(x * 24 + t * 1.6);
    return (val + 150) / 100 - 0.4;
  }, { color: V, lw: 2.6, amp: sc.h * 0.36, glow: 12 });
  const lockX = sc.x + 0.55 * sc.w;
  line(ctx, lockX, sc.y + 4, lockX, sc.y + sc.h - 4, { color: withAlpha(A, 0.7), lw: 1.4, dash: [4, 4] });
  text(ctx, 'döngü BW 100 kHz', lockX + 8, sc.y + 18, { size: 9.4, family: 'mono', weight: 600, color: A });
  text(ctx, 'bant içi: referans × N', sc.x + 12, sc.y + 18, { size: 9.4, family: 'mono', weight: 600, color: B });
  text(ctx, 'bant dışı: VCO', sc.x + sc.w - 12, sc.y + sc.h - 10, { size: 9.4, family: 'mono', weight: 600, color: V, align: 'right' });
}

export function renderCh08(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else scene3(E);
}
