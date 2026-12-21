// Bölüm 02 — Osiloskop (5 sahne)
import * as D from '../engine/draw.js';
import * as H from '../engine/hud.js';

const { TAU, clamp, lerp, mod, withAlpha, text, circle, line, roundRect, panel, glowDot, arrow } = D;
const { amber: A, cyan: B, green: G, red: R, violet: V, white } = H.C;

function gridLabels(ctx, r, cols, rows, xLab, yLab) {
  // bölme başına etiketler
  text(ctx, xLab, r.x + r.w - 6, r.y + r.h - 8, { size: 9.5, family: 'mono', weight: 600, color: 'rgba(206,228,248,0.6)', align: 'right' });
  text(ctx, yLab, r.x + 8, r.y + 15, { size: 9.5, family: 'mono', weight: 600, color: 'rgba(206,228,248,0.6)' });
}

function scene1(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Osiloskop Neye Bakar?', 'Dikey eksen gerilimi, yatay eksen zamanı gösterir. 2 V/div ve 1 ms/div ayarında 1 kHz’lik 4 Vpp sinüs tam iki dikey bölme kaplar.');

  // Sol: arşiv fotoğrafı + ayarlar
  H.photo(ctx, 'img/history/tek475a.webp', 90, 222, 440, 232, {
    badge: '1977 · ANALOG', caption: 'Tektronix 475A', credit: 'Pittigrilli · CC BY-SA 4.0', t, accent: A,
  });
  H.readout(ctx, 90, 468, 212, 80, 'DİKEY (CH1)', '2,00 V/div', { color: A, sub: '8 dikey bölme', size: 17 });
  H.readout(ctx, 314, 468, 216, 80, 'YATAY (ZAMAN)', '1,00 ms/div', { color: B, sub: '10 yatay bölme', size: 17 });
  H.readout(ctx, 90, 560, 440, 82, 'TRIGGER', '↑ 0,00 V · CH1', { color: G, sub: 'yükselen kenar · otomatik', size: 17 });
  H.chip(ctx, 90, 660, 'GERÇEK ARŞİV FOTOĞRAFI · WIKIMEDIA COMMONS', { color: B, size: 9 });

  // Sağ: osiloskop ekranı
  const sc = H.screen(ctx, 580, 218, 930, 420, { label: 'OSİLOSKOP · CH1', sub: 'ÖLÇÜM: 4,00 Vpp · 1,000 kHz · 1 çevrim/bölme', color: B, cols: 10, rows: 8 });
  // 10 bölme, 1 kHz → her bölme 1 çevrim: 10 çevrim
  H.trace(ctx, sc, (x) => Math.sin(TAU * (x * 10 - t * 0.55)) * 0.235, { color: A, lw: 2.8, amp: sc.h * 0.52, glow: 16 });
  gridLabels(ctx, sc, 10, 8, '1,00 ms/div', '2,00 V/div');
  // tepe göstergeleri (Vpp = 2 bölme)
  const cy = sc.y + sc.h / 2, ampPx = 0.235 * sc.h * 0.52;
  line(ctx, sc.x + 36, cy - ampPx, sc.x + 36, cy + ampPx, { color: withAlpha(B, 0.8), lw: 1.4 });
  arrow(ctx, sc.x + 28, cy - ampPx, sc.x + 44, cy - ampPx, { color: B, lw: 1.2, head: 6 });
  arrow(ctx, sc.x + 28, cy + ampPx, sc.x + 44, cy + ampPx, { color: B, lw: 1.2, head: 6 });
  H.chip(ctx, sc.x + 48, cy, `Vpp = 4,00 V`, { color: A, size: 10 });
  // tetik noktası
  const trX = sc.x + sc.w * 0.5;
  arrow(ctx, trX, sc.y + sc.h - 8, trX, cy + 4, { color: G, lw: 1.6, head: 8 });
  text(ctx, 'T', trX + 8, sc.y + sc.h - 14, { size: 10, family: 'mono', weight: 700, color: G });
  // canlı tarama
  const bx = sc.x + mod(t * 0.22, 1) * sc.w;
  const bg = ctx.createLinearGradient(bx - 60, 0, bx, 0);
  bg.addColorStop(0, withAlpha(B, 0)); bg.addColorStop(1, withAlpha(B, 0.08));
  ctx.fillStyle = bg; ctx.fillRect(bx - 60, sc.y, 60, sc.h);

  // Sağ alt: sinyal yolu blokları
  const blocks = [
    { t: 'ZAYIFLANDIRICI', s: '2 V/div', c: A },
    { t: 'YÜKSELTEÇ', s: 'bant sınırlı', c: B },
    { t: 'TRIGGER', s: 'kenar seçimi', c: G },
    { t: 'ADC', s: '8 bit · örnekle', c: V },
    { t: 'HAFIZA', s: 'kayıt uzunluğu', c: A },
    { t: 'EKRAN', s: 'zaman ekseni', c: B },
  ];
  blocks.forEach((b, i) => {
    const bx0 = 90 + i * 240, by0 = 588, bw = 214, bh = 68;
    const act = 0.3 + 0.6 * Math.pow(Math.max(0, Math.sin(t * 1.8 - i * 0.7)), 2);
    H.block(ctx, bx0, by0, bw, bh, b.t, b.s, { color: b.c, active: act, titleSize: 12.6 });
    if (i < blocks.length - 1) H.flow(ctx, bx0 + bw + 2, by0 + bh / 2, bx0 + 238, by0 + bh / 2, t, { color: b.c, speed: 0.55, dots: 2, lw: 1.6 });
  });
}

function scene2(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Bant Genişliği ve Yükselme Süresi', 'Bant genişliği −3 dB noktasıdır; zaman alanında tr ≈ 0,35/BW olur. 100 MHz osiloskop en az 3,5 ns’lik kenar üretebilir.');

  // Sol: ideal kare dalga vs bant sınırlı ölçüm
  const sc = H.screen(ctx, 90, 222, 720, 330, { label: 'KARE DALGA · BW SINIRI', sub: 'ölçülen kenar yuvarlaklaşır', color: B, cols: 10, rows: 8 });
  const bw = 60 + 50 * (0.5 + 0.5 * Math.sin(t * 0.35));
  // ideal (keskin) kare
  H.trace(ctx, sc, (x) => (Math.sin(TAU * (x * 3 - t * 0.22)) >= 0 ? 1 : -1) * 0.62, { color: withAlpha(B, 0.48), lw: 1.6, amp: sc.h * 0.36, dash: [5, 6], glow: 0 });
  // bant sınırlı: yumuşatılmış kare (tr değeri BW ile değişir)
  H.trace(ctx, sc, (x) => Math.tanh(Math.sin(TAU * (x * 3 - t * 0.22)) * (3 + bw * 0.25)) * 0.62, { color: A, lw: 2.8, amp: sc.h * 0.36, glow: 14 });
  text(ctx, 'ideal kare (referans)', sc.x + 12, sc.y + 18, { size: 9.6, family: 'mono', weight: 600, color: withAlpha(B, 0.75) });
  text(ctx, 'bant sınırlı ölçüm', sc.x + 12, sc.y + 35, { size: 9.6, family: 'mono', weight: 600, color: A });
  // canlı BW göstergesi
  H.readout(ctx, 112, 566, 200, 82, 'OSİLOSKOP BW', `${Math.round(bw * 5)} MHz`, { color: A, sub: `tr ≈ ${H.num(0.35 / (bw * 5) * 1000, 2)} ns`, size: 20 });
  H.readout(ctx, 324, 566, 200, 82, 'SİNYAL KENARI', '1,0 ns', { color: B, sub: 'BW = 0,35/1 ns = 350 MHz', size: 20 });
  H.readout(ctx, 536, 566, 274, 82, 'ÖLÇÜM HATASI', `%${Math.round(Math.min(60, (0.35 / (bw * 5)) * 1e5 / 1000 * 0.5 + 3))}`, { color: G, sub: 'kendi tr’si sinyalinkine eklenir', size: 20 });

  // Sağ: frekans yanıtı (Bode) ve formül
  panel(ctx, 840, 222, 670, 330, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'GENLİK YANITI · −3 dB NOKTA', 864, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  const gx = 900, gy = 284, gw = 560, gh = 196;
  // eksenler
  line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.22)', lw: 1.3 });
  line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.22)', lw: 1.3 });
  for (let i = 1; i <= 4; i++) { const yy = gy + gh - (gh * i) / 4; line(ctx, gx, yy, gx + gw, yy, { color: 'rgba(255,255,255,0.05)', lw: 1 }); text(ctx, `${i * -10}`, gx - 8, yy + 4, { size: 9, family: 'mono', color: 'rgba(200,222,244,0.45)', align: 'right' }); }
  // yatay log frekans ekseni 1 MHz..1 GHz
  [1, 10, 100, 1000].forEach((f, i) => text(ctx, f >= 1000 ? '1 GHz' : `${f} MHz`, gx + (i / 3) * gw, gy + gh + 18, { size: 9.2, family: 'mono', color: 'rgba(200,222,244,0.5)', align: 'center' }));
  // tek kutuplu yanıt: |H| dB = -10log10(1+(f/fc)^2)
  const fc = 100;
  const resp = (u) => {
    const f = 10 ** (u * 3);
    return -10 * Math.log10(1 + (f / fc) ** 2);
  };
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 120; i++) {
    const u = i / 120; const v = resp(u);
    const px = gx + u * gw, py = gy + gh - ((clamp(v, -40, 0) + 40) / 40) * gh;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = B; ctx.lineWidth = 2.8; ctx.shadowColor = B; ctx.shadowBlur = 12; ctx.stroke(); ctx.restore();
  // -3 dB çizgisi
  const y3 = gy + gh - (37 / 40) * gh;
  line(ctx, gx, y3, gx + gw, y3, { color: withAlpha(A, 0.55), lw: 1.4, dash: [5, 5] });
  text(ctx, '−3 dB', gx + 6, y3 - 8, { size: 9.4, family: 'mono', weight: 600, color: A });
  const xfc = gx + (2 / 3) * gw; // 100 MHz = 10^2 → u=2/3
  glowDot(ctx, xfc, y3, 5, A, 14, 1);
  text(ctx, '100 MHz', xfc, y3 - 16, { size: 10, family: 'mono', weight: 600, color: A, align: 'center' });
  // canlı tarama noktası
  const su = mod(t * 0.12, 1);
  const sf = 10 ** (su * 3);
  const sv = -10 * Math.log10(1 + (sf / fc) ** 2);
  glowDot(ctx, gx + su * gw, gy + gh - ((clamp(sv, -40, 0) + 40) / 40) * gh, 3.4, G, 10, 0.85);

  // Sağ alt: formül kartı
  H.resultBox(ctx, 840, 566, 670, 82, 'GAUSS YANITI · YÜKSELME SÜRESİ', 'tr ≈ 0,35 / BW', { color: A, accent: B, sub: 'BW = 100 MHz → tr = 3,50 ns · 1 ns kenar → ≥ 350 MHz' });
  // alt örnek şerit
  text(ctx, '100 MHz → 3,50 ns', 90, 678, { size: 11, family: 'mono', weight: 600, color: A });
  text(ctx, '350 MHz → 1,00 ns', 330, 678, { size: 11, family: 'mono', weight: 600, color: B });
  text(ctx, '1,05 GHz → 0,33 ns (1 ns kenarı %5 hatayla ölçer)', 580, 678, { size: 11, family: 'mono', weight: 600, color: G });
}

function scene3(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Örnekleme ve Aliasing', 'Nyquist: fs > 2·fmax. 10 MHz sinüs 12 MS/s ile örneklenirse ekranda 2 MHz’lik sahte bir dalga görünür; hafıza ise fs × süre kadardır.');

  // Sol: osiloskop ekranı
  const sc = H.screen(ctx, 90, 222, 790, 340, { label: 'OSİLOSKOP · 12 MS/s', sub: '10 MHz giriş → 2 MHz alias', color: B, cols: 12, rows: 8 });
  // gerçek 10 MHz sinyal (1 µs pencerede 10 çevrim) — düşük alfa
  H.trace(ctx, sc, (x) => Math.sin(TAU * (x * 10 - t * 0.5)) * 0.55, { color: withAlpha(B, 0.38), lw: 1.6, amp: sc.h * 0.34, dash: [4, 4], glow: 0 });
  // örneklenen noktalar (12 örnek / µs → 2 MHz görünür: 2 çevrim)
  const alias = (x) => Math.sin(TAU * (x * 2 - t * 0.1 + 0.5 * (t * 0.5 - Math.floor(t * 0.5)))) * 0.55;
  H.trace(ctx, sc, alias, { color: A, lw: 2.8, amp: sc.h * 0.34, glow: 14 });
  for (let i = 0; i < 48; i++) {
    const x = (i + 0.5) / 48;
    const v = alias(x);
    const px = sc.x + x * sc.w, py = sc.y + sc.h / 2 - v * sc.h * 0.34;
    const pulse = Math.abs(mod(t * 0.6, 1) - x) < 0.03;
    circle(ctx, px, py, pulse ? 4.4 : 2.9, { fill: pulse ? B : A });
  }
  text(ctx, 'gerçek giriş: 10 MHz', sc.x + 12, sc.y + 18, { size: 10, family: 'mono', weight: 600, color: withAlpha(B, 0.8) });
  text(ctx, 'görünen alias: 2 MHz', sc.x + 12, sc.y + 36, { size: 10, family: 'mono', weight: 600, color: A });

  // Sağ üst: frekans ekseni / katlama diyagramı
  panel(ctx, 910, 222, 600, 174, { r: 16, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.11)', lw: 1.3 });
  text(ctx, 'NYQUIST KATLAMASI', 932, 248, { size: 10.2, family: 'mono', weight: 700, color: A, ls: 1 });
  const ax0 = 950, ax1 = 1470, yAx = 330;
  line(ctx, ax0, yAx, ax1, yAx, { color: 'rgba(255,255,255,0.24)', lw: 1.5 });
  const fmap = (f) => ax0 + (f / 24) * (ax1 - ax0);
  // fs/2 = 6 MHz çizgisi
  line(ctx, fmap(6), yAx - 42, fmap(6), yAx + 22, { color: withAlpha(R, 0.8), lw: 1.6, dash: [5, 4] });
  text(ctx, 'fs/2 = 6 MHz', fmap(6), yAx - 48, { size: 10, family: 'mono', weight: 600, color: R, align: 'center' });
  // gerçek 10 MHz ve katlanmış 2 MHz
  const pulse10 = 0.5 + 0.5 * Math.sin(t * 3);
  circle(ctx, fmap(10), yAx, 6 + pulse10 * 2, { fill: withAlpha(B, 0.85) });
  text(ctx, '10 MHz', fmap(10), yAx + 34, { size: 10.4, family: 'mono', weight: 600, color: B, align: 'center' });
  line(ctx, fmap(10), yAx - 8, fmap(10), yAx - 36, { color: withAlpha(B, 0.5), lw: 1.4 });
  // katlama yayı
  ctx.save(); ctx.strokeStyle = withAlpha(A, 0.7); ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
  ctx.beginPath(); ctx.moveTo(fmap(10), yAx - 38); ctx.quadraticCurveTo((fmap(10) + fmap(2)) / 2, yAx - 76, fmap(2), yAx - 12); ctx.stroke(); ctx.restore();
  glowDot(ctx, fmap(2), yAx, 6 + (1 - pulse10) * 2, A, 14, 1);
  text(ctx, 'alias 2 MHz', fmap(2), yAx + 34, { size: 10.4, family: 'mono', weight: 600, color: A, align: 'center' });
  text(ctx, '|fs − f| = |12 − 10| = 2 MHz', 1230, 384 - 14 + 4, { size: 10, family: 'mono', color: 'rgba(220,235,250,0.7)' });

  // Sağ alt: okumalar / hafıza
  H.readout(ctx, 910, 412, 190, 76, 'ÖRNEKLEME HIZI', '12 MS/s', { color: B, sub: 'Nyquist 20 MS/s gerekir', size: 18 });
  H.readout(ctx, 1112, 412, 190, 76, 'ALIAS FREKANSI', '2,00 MHz', { color: A, sub: '|12 − 10|', size: 18 });
  H.readout(ctx, 1314, 412, 196, 76, 'ÖRNEK / ÇEVRİM', '1,2', { color: R, sub: 'güvenli: 5–10× hedefle', size: 18 });
  // Hafıza paneli
  panel(ctx, 910, 504, 600, 146, { r: 16, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.11)', lw: 1.3 });
  text(ctx, 'HAFIZA DERİNLİĞİ = ÖRNEKLEME HIZI × YAKALAMA SÜRESİ', 932, 530, { size: 9.8, family: 'mono', weight: 700, color: A, ls: 0.8 });
  H.readout(ctx, 932, 542, 260, 86, '1 GSa/s × 1 ms', '1 Mpts', { color: B, sub: '1 ns/nokta · 10 ms = 10 Mpts', size: 22 });
  H.readout(ctx, 1208, 542, 280, 86, 'ALIAS = ÖRNEKLEME HATASI', 'fs > 2·fmax', { color: G, sub: 'girişte anti-alias süzgeci şart', size: 18 });

  // Alt: küçük örnekleme noktaları animasyonu
  for (let i = 0; i < 10; i++) {
    const s = mod(t * 0.18 + i / 10, 1);
    glowDot(ctx, 120 + s * 700, 615, 2.8, withAlpha(A, 0.8), 8, Math.sin(s * Math.PI) * 0.65);
  }
  text(ctx, '12 örnek / µs → 2 çevrim / µs → 2 MHz alias', 100, 655, { size: 11, family: 'mono', weight: 600, color: 'rgba(220,235,250,0.72)' });
}

function scene4(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Trigger: Dalgayı Sabitlemek', 'Trigger, seçilen seviyeyi seçilen kenarda geçen olayı referans alır. 3,3 V kare dalga 1,65 V’ta yükselen kenarda tetiklendiğinde görüntü sabitlenir.');

  // Sol: tetiklenmiş kararlı ekran
  const sc = H.screen(ctx, 90, 222, 860, 390, { label: 'TRIGGER AÇIK · KARARLI', sub: 'CH1 ↑ 1,65 V · Normal kip', color: G, cols: 10, rows: 8 });
  const sq = (x) => {
    const ph = mod(x * 4 + 0.15 + 0.008 * Math.sin(t * 1.3), 1);
    return ph < 0.5 ? -0.55 : 0.55;
  };
  H.trace(ctx, sc, sq, { color: A, lw: 3, amp: sc.h * 0.36, glow: 14 });
  // 0 V ve 1.65 V seviyeleri
  const y0 = sc.y + sc.h / 2 + 0.55 * sc.h * 0.36;
  const y165 = sc.y + sc.h / 2 - 0.0 * sc.h * 0.36;
  line(ctx, sc.x, y165, sc.x + sc.w, y165, { color: withAlpha(G, 0.65), lw: 1.4, dash: [6, 5] });
  text(ctx, 'TRIG 1,65 V', sc.x + 10, y165 - 8, { size: 9.8, family: 'mono', weight: 600, color: G });
  text(ctx, '0 V', sc.x + 10, y0 + 14, { size: 9.4, family: 'mono', color: 'rgba(206,226,246,0.55)' });
  // tetik noktası T
  const trigX = sc.x + sc.w * (0.25 + 0.02 * Math.sin(t * 0.9));
  arrow(ctx, trigX, sc.y + sc.h - 6, trigX, y165 + 6, { color: G, lw: 1.8, head: 9 });
  circle(ctx, trigX, y165, 5, { fill: G });
  text(ctx, 'T', trigX + 8, sc.y + sc.h - 12, { size: 11, family: 'mono', weight: 700, color: G });
  // canlı tarama
  const bx = sc.x + mod(t * 0.25, 1) * sc.w;
  ctx.save(); ctx.fillStyle = withAlpha(G, 0.07); ctx.fillRect(bx, sc.y, 2.5, sc.h); ctx.restore();

  // Sağ üst: trigger kapalı (kayan) ekran
  const sc2 = H.screen(ctx, 990, 222, 520, 208, { label: 'TRIGGER KAPALI · KAYAN', sub: 'faz rastgele sürüklenir', color: R, cols: 8, rows: 6 });
  H.trace(ctx, sc2, (x) => {
    const ph = mod(x * 3.2 - t * 0.38, 1);
    return ph < 0.5 ? -0.55 : 0.55;
  }, { color: R, lw: 2.4, amp: sc2.h * 0.34, glow: 10 });
  // sağ alt: trigger ayarları
  H.readout(ctx, 990, 446, 250, 78, 'SEVİYE', '1,65 V', { color: G, sub: 'sinyalin orta noktası', size: 20 });
  H.readout(ctx, 1252, 446, 258, 78, 'KENAR', '↑ Yükselen', { color: B, sub: 'CH1 kaynağı', size: 19 });
  H.readout(ctx, 990, 536, 250, 78, 'KİP', 'Normal', { color: A, sub: 'tetik yoksa ekran donar', size: 20 });
  H.readout(ctx, 1252, 536, 258, 78, 'HOLDOFF', '500 ns', { color: V, sub: 'yanlış tetiklemeyi önler', size: 20 });

  // Alt açıklama kartları
  const modes = [
    { l: 'AUTO', d: 'sinyal yokken de tazeler', c: B },
    { l: 'NORMAL', d: 'tetik gelince çizer', c: G },
    { l: 'SINGLE', d: 'tek olayı yakalar', c: A },
  ];
  modes.forEach((m, i) => {
    const x = 90 + i * 318;
    panel(ctx, x, 626, 302, 42, { r: 10, fill: 'rgba(9,15,27,0.78)', stroke: withAlpha(m.c, 0.28), lw: 1 });
    text(ctx, m.l, x + 12, 652, { size: 10.5, family: 'mono', weight: 700, color: m.c });
    text(ctx, m.d, x + 76, 652, { size: 10, family: 'body', color: 'rgba(214,230,248,0.65)' });
  });
}

function scene5(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Dikey Çözünürlük, Hafıza ve Ölçüm', '8 bit = 256 seviye. 8 bölme × 2 V/div = 16 V tam ölçekte LSB 62,5 mV olur; ENOB = (SINAD − 1,76)/6,02.');

  // Sol: ADC basamakları
  const sc = H.screen(ctx, 90, 222, 720, 330, { label: 'ADC · 8 BİT · 256 SEVİYE', sub: 'tam ölçek 16 V → LSB 62,5 mV', color: B, cols: 10, rows: 8 });
  // merdiven: rampa üzerinde kuantize seviyeler
  const levels = 16;
  const ramp = (x) => (x - 0.5) * 1.4;
  ctx.save();
  ctx.strokeStyle = withAlpha(B, 0.35); ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]);
  ctx.beginPath();
  for (let i = 0; i <= 120; i++) { const u = i / 120; const px = sc.x + u * sc.w, py = sc.y + sc.h / 2 - clamp(ramp(u), -1, 1) * sc.h * 0.36; if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
  ctx.stroke(); ctx.restore();
  // kuantize basamaklar
  ctx.save(); ctx.beginPath();
  let prevQ = null;
  for (let i = 0; i <= 160; i++) {
    const u = i / 160;
    const v = clamp(Math.round(ramp(u) * 15) / 15, -1, 1);
    const px = sc.x + u * sc.w, py = sc.y + sc.h / 2 - v * sc.h * 0.36;
    if (i === 0) { ctx.moveTo(px, py); prevQ = py; } else {
      ctx.lineTo(px, prevQ); ctx.lineTo(px, py); prevQ = py;
    }
  }
  ctx.strokeStyle = A; ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.shadowColor = A; ctx.shadowBlur = 12; ctx.stroke(); ctx.restore();
  // canlı örnekleme noktası
  const su = mod(t * 0.1, 1);
  const sv = clamp(Math.round(ramp(su) * 15) / 15, -1, 1);
  glowDot(ctx, sc.x + su * sc.w, sc.y + sc.h / 2 - sv * sc.h * 0.36, 4.6, G, 14, 1);
  text(ctx, 'analog giriş', sc.x + 12, sc.y + 18, { size: 9.6, family: 'mono', color: withAlpha(B, 0.75) });
  text(ctx, 'kuantize çıkış (256 seviye)', sc.x + 12, sc.y + 35, { size: 9.6, family: 'mono', color: A });
  text(ctx, '16 V / 256 = 62,5 mV / LSB', sc.x + sc.w - 12, sc.y + sc.h - 12, { size: 10, family: 'mono', weight: 600, color: G, align: 'right' });

  // Sağ üst: hafıza & zoom
  const sm = H.screen(ctx, 840, 222, 670, 206, { label: 'DERİN HAFIZA · YAKINLAŞTIRMA', sub: '10 Mpts · 1 GSa/s · 10 ms', color: V, cols: 10, rows: 6 });
  H.trace(ctx, sm, (x) => Math.sin(TAU * (x * 6 - t * 0.4)) * 0.5 + 0.16 * Math.sin(TAU * (x * 19 + t * 1.1)), { color: V, lw: 2, amp: sm.h * 0.3, glow: 8 });
  // zoom penceresi
  const zx = sm.x + (0.3 + 0.18 * Math.sin(t * 0.3)) * sm.w;
  const zw = sm.w * 0.22;
  ctx.save(); ctx.strokeStyle = A; ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]);
  ctx.strokeRect(zx, sm.y + 6, zw, sm.h - 12); ctx.restore();
  text(ctx, 'zoom ×10', zx + zw + 8, sm.y + 22, { size: 9.6, family: 'mono', weight: 600, color: A });

  // Sağ alt: ENOB ve ölçümler
  H.resultBox(ctx, 840, 444, 670, 104, 'ETKİN BİT SAYISI (ENOB)', 'ENOB = (SINAD − 1,76) / 6,02', { color: A, accent: B, sub: 'SINAD 44 dB → 7,02 bit · ideal 8 bit SQNR = 49,92 dB' });
  const cards = [
    { l: 'Vpp (otomatik)', v: '4,01 V', c: A },
    { l: 'Vrms (sinüs)', v: '1,414 V', c: B },
    { l: 'LSB', v: '62,5 mV', c: G },
    { l: 'KAYIT', v: '1 Mpts', c: V },
  ];
  cards.forEach((c, i) => H.readout(ctx, 90 + i * 358, 576, 340, 84, c.l, c.v, { color: c.c, sub: i === 3 ? '1 GSa/s × 1 ms' : i === 2 ? '16 V / 256' : i === 1 ? '4 Vpp / (2√2)' : '4 Vpp ± 1 LSB', size: 21 }));
  // canlı ölçüm göstergesi
  text(ctx, 'otomatik ölçüm: örneklerden istatistik çıkarır', 90, 682, { size: 10, family: 'mono', color: 'rgba(206,226,246,0.5)' });
  for (let i = 0; i < 4; i++) {
    const s = mod(t * 0.3 + i / 4, 1);
    glowDot(ctx, 520 + s * 260, 678, 2.2, withAlpha(B, 0.7), 8, Math.sin(s * Math.PI) * 0.7);
  }
}

export function renderCh02(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
