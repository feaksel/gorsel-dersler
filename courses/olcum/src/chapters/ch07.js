// Bölüm 07 — Dijital Sinyaller ve Sinyal Bütünlüğü (5 sahne)
import * as D from '../engine/draw.js';
import * as H from '../engine/hud.js';

const { TAU, clamp, lerp, mod, withAlpha, text, circle, line, roundRect, panel, glowDot, arrow, rand } = D;
const { amber: A, cyan: B, green: G, red: R, violet: V, white } = H.C;

function erfcJs(x) {
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const poly = (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t;
  const erfcPos = poly * Math.exp(-ax * ax);
  return x >= 0 ? erfcPos : 2 - erfcPos;
}

function scene1(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Dijital Sinyalin Anatomisi', '1 Gbit/s akışta her bit 1 ns’lik birim aralığı (UI) kaplar. Kenar süresi, eşikler, aşma ve zil sesi bu aralıkta kaybolmamalıdır.');

  // Sol: lojik analizör fotoğrafı + okumalar
  H.photo(ctx, 'img/history/logic-analyzer.webp', 90, 222, 390, 190, {
    badge: 'ÇOK KANALLI ZAMANLAMA', caption: 'HP 1653B lojik analizör', credit: 'DGtal · CC BY-SA 4.0', t, accent: A,
  });
  H.readout(ctx, 90, 428, 190, 78, 'BİT HIZI', '1,00 Gbit/s', { color: A, size: 18 });
  H.readout(ctx, 292, 428, 188, 78, 'BİRİM ARALIĞI', '1,000 ns', { color: B, size: 18 });
  H.readout(ctx, 90, 516, 190, 78, 'YÜKSELME %10–90', '200 ps', { color: G, size: 18 });
  H.readout(ctx, 292, 516, 188, 78, 'AŞMA', '%12', { color: R, size: 20 });
  H.chip(ctx, 90, 616, 'FOTO: WIKIMEDIA COMMONS · CC BY-SA 4.0', { color: B, size: 8.8 });
  text(ctx, 'Lojik analizör biti söyler; kenar şeklini osiloskop gösterir.', 90, 648, { size: 10.5, family: 'body', color: 'rgba(214,230,248,0.62)' });

  // Sağ: canlı PRBS dalga formu
  const sc = H.screen(ctx, 510, 218, 1000, 344, { label: 'DİJİTAL DALGA FORMU · PRBS', sub: '1 GSa/s · 20 GS/s interpolasyon · 200 ps kenar', color: B, cols: 10, rows: 8 });
  const seq = [1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 0, 1];
  const ui = 1; // ekranda 10 UI
  const bitAt = (x) => {
    const idx = Math.floor(x * 10 + t * 2.2);
    return seq[((idx % seq.length) + seq.length) % seq.length];
  };
  const sig = (x) => {
    const tt = (x * 10 + t * 2.2);
    const i = Math.floor(tt), f = tt - i;
    const a = seq[((i % seq.length) + seq.length) % seq.length];
    const b = seq[(((i + 1) % seq.length) + seq.length) % seq.length];
    const tr = 0.2; // 200 ps / 1 ns
    let v;
    if (f < tr) { const s = f / tr; const sm = s * s * (3 - 2 * s); v = lerp(a, b, sm); }
    else v = b;
    // overshoot ringing on rising edge
    const ring = f > tr && f < tr + 0.45 && a === 0 && b === 1 ? Math.sin((f - tr) / 0.45 * Math.PI * 2) * 0.12 * Math.exp(-(f - tr) * 9) : 0;
    return v * 0.62 + ring * 0.62;
  };
  // izgara seviyeleri: 0 V ve 3,3 V (normalize ±0.62)
  const cy = sc.y + sc.h / 2;
  const amp = sc.h * 0.34;
  const yLow = cy + 0.62 * amp, yHigh = cy - 0.62 * amp;
  line(ctx, sc.x, yHigh, sc.x + sc.w, yHigh, { color: withAlpha(G, 0.35), lw: 1.2, dash: [5, 5] });
  line(ctx, sc.x, yLow, sc.x + sc.w, yLow, { color: withAlpha(B, 0.35), lw: 1.2, dash: [5, 5] });
  text(ctx, 'VIH', sc.x + 8, yHigh - 8, { size: 9.4, family: 'mono', weight: 600, color: G });
  text(ctx, 'VIL', sc.x + 8, yLow + 16, { size: 9.4, family: 'mono', weight: 600, color: B });
  H.trace(ctx, sc, sig, { color: A, lw: 2.8, amp, glow: 14, samples: 520 });
  // UI ölçü çizgisi
  const ux1 = sc.x + sc.w * 0.1, ux2 = sc.x + sc.w * 0.2;
  line(ctx, ux1, sc.y + 20, ux2, sc.y + 20, { color: B, lw: 2 });
  line(ctx, ux1, sc.y + 14, ux1, sc.y + 26, { color: B, lw: 1.4 });
  line(ctx, ux2, sc.y + 14, ux2, sc.y + 26, { color: B, lw: 1.4 });
  text(ctx, '1 UI = 1,000 ns', (ux1 + ux2) / 2, sc.y + 40, { size: 9.8, family: 'mono', weight: 600, color: B, align: 'center' });
  // canlı tarama
  const bx = sc.x + mod(t * 0.22, 1) * sc.w;
  ctx.save(); ctx.fillStyle = withAlpha(B, 0.06); ctx.fillRect(bx, sc.y, 3, sc.h); ctx.restore();

  // Alt kartlar
  const cards = [
    { l: 'MANTIKSAL EŞİKLER', v: 'VIH 2,0 V · VIL 0,8 V', s: '3,3 V LVTTL örneği · gürültü payı', c: G },
    { l: 'KENAR SÜRESİ', v: '200 ps = 0,2 UI', s: 'tr %10–90 · bant genişliği ≈ 1,75 GHz', c: B },
    { l: 'AŞMA + ZİL SESİ', v: '%12', s: 'sürücü / hat uyumsuzluğu izi', c: R },
    { l: 'ÖLÇÜM ARACI', v: 'PRBS + uzun kayıt', s: 'tekrarlayan desen ya da 10⁶ bit', c: A },
  ];
  cards.forEach((c, i) => H.readout(ctx, 90 + i * 358, 582, 340, 98, c.l, c.v, { color: c.c, sub: c.s, size: i === 1 ? 20 : 18 }));
}

function scene2(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Göz Diyagramı ve Maske', 'Bit periyoduna göre üst üste bindirilen izler gözü oluşturur. 1 ns UI’da 850 ps göz genişliği ve 600 mV yükseklik karar devresine güvenli pay bırakır.');

  // Sol: göz diyagramı
  const sc = H.screen(ctx, 90, 222, 840, 370, { label: 'GÖZ DİYAGRAMI · 1 Gbit/s', sub: '20 GS/s · 256 UI biriktirildi', color: B, cols: 10, rows: 8 });
  const cy = sc.y + sc.h / 2;
  const amp = sc.h * 0.34;
  const noise = 0.045 + 0.015 * Math.sin(t * 1.1);
  const jit = 0.012 + 0.006 * Math.sin(t * 0.8 + 1);
  // izler: 2 UI penceresi, geçişler 0.25 ve 0.75'te
  const smooth = (x) => x * x * (3 - 2 * x);
  const patterns = [];
  for (let i = 0; i < 26; i++) patterns.push([Math.floor(rand(i * 3.3 + 1) * 2), Math.floor(rand(i * 5.1 + 2) * 2), Math.floor(rand(i * 7.7 + 3) * 2)]);
  ctx.save(); roundRect(ctx, sc.x, sc.y, sc.w, sc.h, 7); ctx.clip();
  patterns.forEach((p, i) => {
    const col = i % 3 === 0 ? withAlpha(B, 0.55) : withAlpha(A, 0.42);
    const phShif = (rand(i * 2.9 + 4) - 0.5) * 2 * jit;
    const vOff = (rand(i * 4.3 + 5) - 0.5) * 2 * noise;
    ctx.beginPath();
    for (let k = 0; k <= 80; k++) {
      const x = k / 80;
      const tt = x + phShif;
      let v;
      if (tt < 0.25) v = p[0];
      else if (tt < 0.5) v = lerp(p[0], p[1], smooth(clamp((tt - 0.25) / 0.11, 0, 1)));
      else if (tt < 0.75) v = lerp(p[1], p[2], smooth(clamp((tt - 0.5) / 0.11, 0, 1)));
      else v = p[2];
      v = (v ? 0.5 : -0.5) + vOff + 0.01 * Math.sin(k * 0.9 + t * 3 + i);
      const px = sc.x + x * sc.w;
      const py = cy - v * 2 * amp * 0.82;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = col; ctx.lineWidth = 1.25; ctx.stroke();
  });
  ctx.restore();
  // maske (altıgen)
  const mcx = sc.x + sc.w * 0.5, mcy = cy;
  const mw = sc.w * 0.055, mh = sc.h * 0.17;
  const maskPts = [[mcx - mw, mcy], [mcx - mw * 0.45, mcy - mh], [mcx + mw * 0.45, mcy - mh], [mcx + mw, mcy], [mcx + mw * 0.45, mcy + mh], [mcx - mw * 0.45, mcy + mh]];
  D.polygon(ctx, maskPts, { fill: withAlpha(R, 0.12), stroke: withAlpha(R, 0.75), lw: 1.6 });
  text(ctx, 'MASKE', mcx, mcy + 4, { size: 10.5, family: 'mono', weight: 700, color: R, align: 'center' });
  // göz ölçüleri
  line(ctx, sc.x + sc.w * 0.28, cy - amp * 0.72, sc.x + sc.w * 0.28, cy + amp * 0.72, { color: withAlpha(G, 0.6), lw: 1.4 });
  arrow(ctx, sc.x + sc.w * 0.28 - 4, cy - amp * 0.72, sc.x + sc.w * 0.28 - 4, cy + amp * 0.72, { color: G, lw: 1.4, head: 6, double: true });
  text(ctx, '600 mV', sc.x + sc.w * 0.28 - 12, cy, { size: 10, family: 'mono', weight: 600, color: G, align: 'right' });
  line(ctx, mcx - mw - 34, cy - mh - 8, mcx + mw + 34, cy - mh - 8, { color: withAlpha(B, 0.65), lw: 1.4 });
  text(ctx, '850 ps göz genişliği', mcx, cy - mh - 18, { size: 10, family: 'mono', weight: 600, color: B, align: 'center' });
  // canlı örnekleme noktası
  const sampleX = mcx + 10 * Math.sin(t * 0.6);
  glowDot(ctx, sampleX, cy, 4, G, 14, 0.9);
  line(ctx, sampleX, cy - 16, sampleX, cy + 16, { color: withAlpha(G, 0.8), lw: 1.4 });

  // Sağ: okumalar
  H.readout(ctx, 960, 222, 260, 96, 'GÖZ GENİŞLİĞİ', '850 ps', { color: B, sub: '0,85 UI · yatay açıklık', size: 24 });
  H.readout(ctx, 1234, 222, 276, 96, 'GÖZ YÜKSEKLİĞİ', '600 mV', { color: A, sub: 'gürültü payı', size: 24 });
  H.readout(ctx, 960, 334, 260, 96, 'KALİTE FAKTÖRÜ Q', '10,0', { color: G, sub: 'Q = (μ1−μ0)/(σ1+σ0) = 800/80', size: 24 });
  H.readout(ctx, 1234, 334, 276, 96, 'MASKE', 'temiz', { color: G, sub: 'ihlal yok · 0 hata', size: 24 });
  H.resultBox(ctx, 960, 446, 550, 96, 'GÖZ KAPANMASI', 'noise ↑ veya jitter ↑', { color: R, accent: A, sub: 'dikey: gürültü · yatay: zamanlama belirsizliği' });
  text(ctx, 'Maske testi, gözün yasak bölgeye girip girmediğini otomatik denetler.', 960, 572, { size: 11, family: 'body', color: 'rgba(214,230,248,0.68)' });
  // alt canlı tarayıcı
  for (let i = 0; i < 4; i++) {
    const s = mod(t * 0.22 + i / 4, 1);
    glowDot(ctx, 100 + s * 780, 626, 2.6, withAlpha(B, 0.7), 8, Math.sin(s * Math.PI) * 0.65);
  }
}

function scene3(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Jitter: Zamanlama Gürültüsü', '20 ps rms rastgele jitter, 1000 ps UI’da 1e-12 hata oranı için ~±7σ, yani toplam 280 ps zamanlama payı ister. Bathtub eğrisi kalan açıklığı gösterir.');

  // Sol üst: TIE histogramı
  panel(ctx, 90, 222, 700, 250, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'TIE HİSTOGRAMI · ±60 ps', 114, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  const hx = 132, hy = 276, hw = 616, hh = 152;
  line(ctx, hx, hy + hh, hx + hw, hy + hh, { color: 'rgba(255,255,255,0.22)', lw: 1.4 });
  const bars = 31;
  for (let i = 0; i < bars; i++) {
    const z = (i - (bars - 1) / 2) / 4.2; // sigma units
    const p = Math.exp(-0.5 * z * z) * (0.94 + 0.06 * Math.sin(t * 2.5 + i * 1.7));
    const bh = Math.max(2, p * hh * 0.92);
    const bw = hw / bars - 2.4;
    const bx = hx + (i / bars) * hw;
    const col = Math.abs(z) < 1 ? G : Math.abs(z) < 2 ? A : withAlpha(B, 0.72);
    ctx.fillStyle = withAlpha(col, 0.82);
    roundRect(ctx, bx, hy + hh - bh, bw, bh, 2.2); ctx.fill();
  }
  [-60, -40, -20, 0, 20, 40, 60].forEach((ps, i) => {
    const x = hx + ((ps + 65) / 130) * hw;
    line(ctx, x, hy + hh, x, hy + hh + 5, { color: 'rgba(255,255,255,0.3)', lw: 1 });
    text(ctx, `${ps}`, x, hy + hh + 20, { size: 9, family: 'mono', color: 'rgba(206,226,246,0.55)', align: 'center' });
  });
  line(ctx, hx + hw / 2, hy + 8, hx + hw / 2, hy + hh, { color: withAlpha(A, 0.55), lw: 1.4, dash: [5, 4] });
  text(ctx, 'σ = 20 ps', hx + hw / 2 + 12, hy + 24, { size: 10.5, family: 'mono', weight: 700, color: A });

  // Sol alt: kenar geçişleri (jitter'lı)
  const sc = H.screen(ctx, 90, 492, 700, 184, { label: 'KENAR GEÇİŞLERİ · TIE', sub: 'referansa göre sapma', color: B, cols: 10, rows: 4 });
  ctx.save(); roundRect(ctx, sc.x, sc.y, sc.w, sc.h, 7); ctx.clip();
  for (let i = 0; i < 26; i++) {
    const off = (rand(i * 3.1 + 2) - 0.5) * 2 * 0.07 + 0.02 * Math.sin(t * 1.6 + i);
    const px = sc.x + sc.w * (0.5 + off);
    line(ctx, px, sc.y + 8, px, sc.y + sc.h - 8, { color: i % 3 === 0 ? withAlpha(A, 0.32) : withAlpha(B, 0.24), lw: 1.2 });
  }
  ctx.restore();
  line(ctx, sc.x + sc.w * 0.5, sc.y, sc.x + sc.w * 0.5, sc.y + sc.h, { color: withAlpha(G, 0.8), lw: 1.8 });
  text(ctx, 'ideal kenar', sc.x + sc.w * 0.5 + 8, sc.y + 16, { size: 9.4, family: 'mono', weight: 600, color: G });

  // Sağ: bathtub eğrisi
  panel(ctx, 820, 222, 690, 454, { r: 18, fill: 'rgba(9,15,27,0.88)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'BATHTUB EĞRİSİ · BER(φ)', 844, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  const gx = 880, gy = 286, gw = 590, gh = 250;
  line(ctx, gx, gy, gx, gy + gh, { color: 'rgba(255,255,255,0.22)', lw: 1.4 });
  line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.22)', lw: 1.4 });
  // y ekseni log BER 1e-15 .. 1
  [0, 3, 6, 9, 12, 15].forEach((e, i) => {
    const y = gy + (e / 15) * gh;
    line(ctx, gx, y, gx + gw, y, { color: 'rgba(255,255,255,0.05)', lw: 1 });
    text(ctx, `1e−${e}`, gx - 8, y + 4, { size: 8.8, family: 'mono', color: 'rgba(206,226,246,0.5)', align: 'right' });
  });
  // bathtub: göz açıklığından Gauss RJ ile türetilir; merkezde BER minimum, kenarlarda 0,5
  const UI_S3 = 1000, EYEW_S3 = 850, RJ_S3 = 20;
  const ber = (u) => {
    const margin = EYEW_S3 / 2 - Math.abs(u) * UI_S3;
    if (margin <= 0) return 0.5;
    const arg = margin / (Math.SQRT2 * RJ_S3);
    return clamp(0.5 * erfcJs(arg), 1e-15, 0.5);
  };
  ctx.save(); ctx.beginPath();
  for (let i = 0; i <= 160; i++) {
    const u = -0.5 + i / 160;
    const b = ber(u);
    const e = -Math.log10(b); // 0..15
    const px = gx + (i / 160) * gw;
    const py = gy + (e / 15) * gh;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = B; ctx.lineWidth = 2.8; ctx.shadowColor = B; ctx.shadowBlur = 12; ctx.stroke(); ctx.restore();
  // 1e-12 çizgisi ve pencere
  const y12 = gy + (12 / 15) * gh;
  line(ctx, gx, y12, gx + gw, y12, { color: withAlpha(A, 0.65), lw: 1.5, dash: [5, 4] });
  text(ctx, 'BER 1e−12', gx + gw - 8, y12 - 8, { size: 10, family: 'mono', weight: 700, color: A, align: 'right' });
  // BER 1e-12 açıklığı: eyeW − 2·Q·RJ (Q≈7,03)
  const u12 = Math.max(0, (EYEW_S3 / 2 - 7.03 * RJ_S3) / UI_S3);
  const xL = gx + (0.5 - u12) * gw, xR = gx + (0.5 + u12) * gw;
  const open12 = Math.max(0, EYEW_S3 - 2 * 7.03 * RJ_S3);
  arrow(ctx, xL, y12 + 22, xR, y12 + 22, { color: G, lw: 1.8, head: 8, double: true });
  line(ctx, xL, y12 - 6, xL, y12 + 28, { color: withAlpha(G, 0.7), lw: 1.2 });
  line(ctx, xR, y12 - 6, xR, y12 + 28, { color: withAlpha(G, 0.7), lw: 1.2 });
  text(ctx, `BER 1e−12 açıklığı ≈ ${Math.round(open12)} ps`, (xL + xR) / 2, y12 + 42, { size: 10, family: 'mono', weight: 600, color: G, align: 'center' });
  // canlı örnekleme fazı
  const phase = mod(t * 0.14, 1);
  const px = gx + phase * gw;
  const e = -Math.log10(ber(phase - 0.5));
  const py = gy + (e / 15) * gh;
  line(ctx, px, gy, px, gy + gh, { color: withAlpha(G, 0.4), lw: 1.2 });
  glowDot(ctx, px, py, 4.6, A, 12, 1);
  text(ctx, 'örnekleme fazı', gx + gw / 2, gy + gh + 28, { size: 9.6, family: 'mono', color: 'rgba(206,226,246,0.55)', align: 'center' });

  H.readout(ctx, 844, 588, 200, 76, 'RJ (rms)', '20 ps', { color: B, sub: 'Gauss · σ = 20 ps', size: 20 });
  H.readout(ctx, 1056, 588, 216, 76, 'TJ @ 1e−12', '280 ps', { color: G, sub: '±7σ = ±140 ps', size: 20 });
  H.readout(ctx, 1284, 588, 202, 76, 'UI', '1000 ps', { color: A, sub: '1 Gbit/s', size: 20 });
}

function scene4(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Kenar Hızı, Bant Genişliği ve Prob Etkisi', '100 ps kenar → 3,5 GHz sinyal bant genişliği; %5 hata için ~10,5 GHz osiloskop. 10 pF prob 50 Ω ile 500 ps zaman sabiti ve 1,1 ns yükselme süresi ekler.');

  // Sol: üç kenar karşılaştırması
  const sc = H.screen(ctx, 90, 222, 830, 336, { label: 'YÜKSELME SÜRESİ KARŞILAŞTIRMASI', sub: 'aynı darbe, farklı ölçüm yolu', color: B, cols: 10, rows: 8 });
  const pulse = (x, tr) => {
    // 20%..80% penceresinde 2 darbe; tr: UI fraction
    const per = 0.5;
    const f = mod(x + 0.08, per) / per; // 0..1
    const edgeW = tr / per;
    const s = clamp((f - 0.15) / edgeW, 0, 1);
    const s2 = clamp((f - 0.55) / edgeW, 0, 1);
    const sm = (v) => v * v * (3 - 2 * v);
    return (sm(s) - sm(s2)) * 1.1 - 0.55;
  };
  H.trace(ctx, sc, (x) => pulse(x, 0.035), { color: withAlpha(G, 0.9), lw: 2.6, amp: sc.h * 0.38, glow: 8 });
  H.trace(ctx, sc, (x) => pulse(x, 0.07), { color: withAlpha(A, 0.9), lw: 2.4, amp: sc.h * 0.38, glow: 8 });
  H.trace(ctx, sc, (x) => pulse(x, 0.42), { color: withAlpha(R, 0.92), lw: 2.6, amp: sc.h * 0.38, glow: 10 });
  text(ctx, 'gerçek kenar · 100 ps', sc.x + 12, sc.y + 18, { size: 9.8, family: 'mono', weight: 600, color: G });
  text(ctx, '3× hızlı osiloskop · ~33 ps (toplam ~105 ps)', sc.x + 12, sc.y + 36, { size: 9.8, family: 'mono', weight: 600, color: A });
  text(ctx, '10 pF prob yüklemesi · tr ≈ 1,1 ns', sc.x + 12, sc.y + 54, { size: 9.8, family: 'mono', weight: 600, color: R });
  // canlı tarama
  const bx = sc.x + mod(t * 0.2, 1) * sc.w;
  ctx.save(); ctx.fillStyle = withAlpha(B, 0.06); ctx.fillRect(bx, sc.y, 3, sc.h); ctx.restore();

  // Sağ: formüller ve barlar
  panel(ctx, 950, 222, 560, 336, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'BANT GENİŞLİĞİ VE YÜKLEME', 974, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  text(ctx, 'BW = 0,35 / tr', 974, 292, { size: 20, family: 'mono', weight: 700, color: '#f4f8fd' });
  text(ctx, 'tr_ölçülen ≈ 2,2 · R · C', 974, 328, { size: 16, family: 'mono', weight: 600, color: B });
  const rows = [
    { l: 'Sinyal 100 ps', v: '3,50 GHz', c: G, frac: 0.33 },
    { l: 'Osiloskop 33 ps', v: '10,5 GHz', c: A, frac: 0.92 },
    { l: 'Prob RC 10 pF × 50 Ω', v: 'τ 500 ps → 1,1 ns', c: R, frac: 1 },
  ];
  rows.forEach((r, i) => {
    const y = 366 + i * 56;
    text(ctx, r.l, 974, y, { size: 11, family: 'mono', weight: 600, color: 'rgba(220,234,248,0.78)' });
    text(ctx, r.v, 1486, y, { size: 11.5, family: 'mono', weight: 700, color: r.c, align: 'right' });
    roundRect(ctx, 974, y + 8, 512, 9, 4.5); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
    roundRect(ctx, 974, y + 8, 512 * r.frac * (0.96 + 0.04 * Math.sin(t * 2 + i)), 9, 4.5); ctx.fillStyle = withAlpha(r.c, 0.85); ctx.fill();
  });

  // Alt kartlar
  const cards = [
    { l: 'SİNYAL BW', v: '3,5 GHz', s: '0,35 / 100 ps = 3,5 GHz', c: G },
    { l: 'DOĞRU OSİLOSKOP', v: '≥ 10,5 GHz', s: 'tr_scope ≈ tr_sinyal / 3 → toplam 105,4 ps (%5,4 hata)', c: A },
    { l: 'PROB RC', v: 'τ = 500 ps', s: '50 Ω × 10 pF · tr ≈ 2,2τ = 1,1 ns', c: R },
    { l: 'SONUÇ', v: 'Prob + skop birlikte', s: 'toplam tr = √(tr_skop² + tr_prob²)', c: B },
  ];
  cards.forEach((c, i) => H.readout(ctx, 90 + i * 358, 582, 340, 100, c.l, c.v, { color: c.c, sub: c.s, size: i === 1 ? 19 : 20 }));
}

function scene5(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Crosstalk, Yansıma ve Sonlandırma', 'Yan yana hatlarda %7,6 kuplaj 3,3 V basamağından 250 mV sivri tepe üretir. 10 Ω sürücüye 40 Ω seri direnç eklemek toplamı 50 Ω yapar ve yansımayı sıfırlar.');

  // Sol: saldırgan + kurban izleri
  const sc = H.screen(ctx, 90, 222, 820, 340, { label: 'CROSSTALK · SALDIRGAN VE KURBAN', sub: 'NEXT %7,6 · 3,3 V basamak', color: B, cols: 10, rows: 8 });
  const seq = [1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0];
  const pat = (x) => {
    const tt = x * 7 + t * 1.6;
    const i = Math.floor(tt), f = tt - i;
    const a = seq[((i % seq.length) + seq.length) % seq.length];
    const b = seq[(((i + 1) % seq.length) + seq.length) % seq.length];
    const s = clamp(f / 0.08, 0, 1); const sm = s * s * (3 - 2 * s);
    return lerp(a, b, sm);
  };
  // saldırgan (üst yarı) 0..1 → 0.45..0.9
  H.trace(ctx, sc, (x) => (pat(x) * 2 - 1) * 0.78 - 0.36, { color: A, lw: 2.6, amp: sc.h * 0.36, glow: 10 });
  // kurban: kendi yavaş sinyali + saldırgan kenarlarında 250 mV'luk sivri tepeler
  H.trace(ctx, sc, (x) => {
    const e = 0.010;
    const dv = pat(x + e) - pat(x - e);
    const spike = dv > 0.15 ? 0.26 : dv < -0.15 ? -0.22 : 0;
    return 0.62 + 0.12 * Math.sin(TAU * (x * 1.2 - t * 0.18)) + spike;
  }, { color: B, lw: 2.4, amp: sc.h * 0.36, glow: 8, samples: 520 });
  text(ctx, 'saldırgan hat · 3,3 V', sc.x + 12, sc.y + 20, { size: 10, family: 'mono', weight: 600, color: A });
  text(ctx, 'kurban hat · 250 mV NEXT tepesi', sc.x + 12, sc.y + sc.h - 14, { size: 10, family: 'mono', weight: 600, color: B });
  // canlı tarama
  const bx = sc.x + mod(t * 0.22, 1) * sc.w;
  line(ctx, bx, sc.y, bx, sc.y + sc.h, { color: withAlpha(B, 0.35), lw: 1.2 });

  // Sağ: seri sonlandırma devresi
  panel(ctx, 940, 222, 570, 216, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'SERİ SONLANDIRMA', 964, 252, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  const ly = 340;
  circle(ctx, 1000, ly, 26, { fill: 'rgba(11,19,33,0.95)', stroke: withAlpha(G, 0.6), lw: 2 });
  text(ctx, '10 Ω', 1000, ly + 5, { size: 10, family: 'mono', weight: 700, color: G, align: 'center' });
  line(ctx, 1026, ly, 1072, ly, { color: 'rgba(220,236,252,0.5)', lw: 2 });
  roundRect(ctx, 1072, ly - 14, 110, 28, 7); ctx.fillStyle = withAlpha(A, 0.14); ctx.fill(); ctx.strokeStyle = A; ctx.lineWidth = 1.5; ctx.stroke();
  text(ctx, 'Rs = 40 Ω', 1127, ly + 5, { size: 11, family: 'mono', weight: 700, color: A, align: 'center' });
  line(ctx, 1182, ly, 1440, ly, { color: withAlpha(B, 0.55), lw: 5 });
  text(ctx, 'Z0 = 50 Ω hat', 1310, ly - 18, { size: 10.5, family: 'mono', weight: 600, color: B, align: 'center' });
  for (let i = 0; i < 5; i++) {
    const s = mod(t * 0.45 + i / 5, 1);
    glowDot(ctx, 1190 + s * 240, ly, 3, A, 10, Math.sin(s * Math.PI) * 0.8);
  }
  text(ctx, '10 Ω + 40 Ω = 50 Ω → Γ = 0', 964, 400, { size: 13, family: 'mono', weight: 700, color: G });

  // Alt okumalar
  const cards = [
    { l: 'NEXT KUPALJI', v: '250 mV', s: '3,3 V × 0,076 ≈ 250 mV', c: B },
    { l: 'SERİ DİRENÇ', v: 'Rs = 40 Ω', s: 'Z0 − R_out = 50 − 10 = 40 Ω', c: A },
    { l: 'YANSIMA', v: 'Γ = 0', s: 'kaynak ucu uyumlu sonlandırıldı', c: G },
    { l: 'PROB ETKİSİ', v: '10 pF + toprak', s: 'zil sesinin bir kısmını prob üretir', c: V },
  ];
  cards.forEach((c, i) => H.readout(ctx, 90 + i * 358, 584, 340, 98, c.l, c.v, { color: c.c, sub: c.s, size: 21 }));
}

export function renderCh07(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
