// Bölüm 10 — Ayrık Zaman Kontrolü (4 sahne)
import * as K from './kit.js';
const D = K.draw;
const { TAU, clamp, lerp, withAlpha, mod, ep, fmt, panel, pTitle, chip, formula, chart, series, area, refY, refX, cursor, flow, block, sumNode, head } = K;
const warm = '#ffb86b';

// ---------------------------------------------------------------------------
function zMap(E) {
  head(E, 'Örnekleme ve z-Dönüşümü', 'z = e^(sT). Sol yarı düzlem birim çemberin içine katlanır; sanal eksen çemberin kendisi olur. Ayrık kararlılık: |z| < 1.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  const T = 0.2;
  // canlı kutup: sabit sönüm ζ=0.3, ωn(t) 1.4..5.5 → s = -ζwn ± j wn√(1-ζ²)
  const zeta = 0.3;
  const wn = 2.2 + 1.7 * Math.sin(E.clock * 0.35 - 0.6); // 0.5..3.9
  const sRe = -zeta * wn, sIm = wn * Math.sqrt(1 - zeta * zeta);
  // ---- SOL: s-düzlemi
  const sp = K.complexPlane(E, { x: 80, y: 180, w: 690, h: 350, reMin: -4.5, reMax: 1.5, imMin: -4.5, imMax: 4.5, title: 's-DÜZLEMİ — sürekli zaman', accent: a, accent2: a2, reTicks: [-4, -3, -2, -1, 1], imTicks: [-4, -2, 2, 4], padT: 42, padB: 44, regionLabel: false });
  // ζ = 0.3 ışını
  const rayX = sp.mx(-zeta * 4.2), rayY = sp.my(4.2 * Math.sqrt(1 - zeta * zeta));
  D.line(c, sp.px0, sp.py1, rayX, rayY, { color: 'rgba(255,255,255,0.14)', lw: 1.6, dash: [4, 6] });
  [sIm, -sIm].forEach((im) => {
    const X = sp.mx(sRe), Y = sp.my(im);
    K.pole(E, X, Y, { color: warn, size: 10, glow: 16 });
    D.circle(c, X, Y, 19 + 3 * Math.sin(E.clock * 2.6), { stroke: withAlpha(warn, 0.5), lw: 2 });
  });
  D.text(c, `s = ${fmt(sRe, 2)} ± j${fmt(sIm, 2)}`, sp.x + 20, sp.y + sp.h - 14, { size: 15, family: 'mono', weight: 600, color: warn });

  // ---- SAĞ: z-düzlemi
  const zp = K.complexPlane(E, { x: 800, y: 180, w: 720, h: 350, reMin: -1.5, reMax: 1.5, imMin: -1.2, imMax: 1.2, title: 'z-DÜZLEMİ — ayrık zaman  (T = 0,2 sn)', accent: a2, accent2: a, reTicks: [-1, -0.5, 0.5, 1], imTicks: [-1, -0.5, 0.5, 1], circle: true, padT: 42, padB: 44, padL: 78, regionLabel: false });
  // eşlenmiş kutuplar: z = e^{sT}
  const mag = Math.exp(sRe * T), ang = sIm * T;
  [ang, -ang].forEach((ph) => {
    const zx = zp.mx(mag * Math.cos(ph)), zy = zp.my(mag * Math.sin(ph));
    // yarıçap çizgisi
    D.line(c, zp.mx(0), zp.my(0), zx, zy, { color: withAlpha(good, 0.4), lw: 1.8 });
    D.glowDot(c, zx, zy, 9, good, 20, 1);
    D.circle(c, zx, zy, 16 + 3 * Math.sin(E.clock * 2.6), { stroke: withAlpha(good, 0.55), lw: 2 });
  });
  // birim çember üzerinde açı yayı
  const zx = zp.mx(mag * Math.cos(ang)), zy = zp.my(mag * Math.sin(ang));
  c.save(); c.strokeStyle = withAlpha(warn, 0.85); c.lineWidth = 2.6;
  const Rc = Math.abs(zp.mx(1) - zp.mx(0));
  c.beginPath(); c.arc(zp.mx(0), zp.my(0), Rc * 0.94, 0, -ang, true); c.stroke(); c.restore();
  D.text(c, `ωd·T = ${fmt(ang, 2)} rad`, zp.mx(0) + 22, zp.my(0) - Rc * 0.94 * Math.sin(ang / 2) - 6, { size: 14, family: 'mono', weight: 600, color: warn });
  D.text(c, `|z| = e^(σT) = ${fmt(mag, 3)} < 1  → kararlı`, zp.x + 20, zp.y + zp.h - 14, { size: 15, family: 'mono', weight: 600, color: good });
  D.glowDot(c, zp.mx(0), zp.my(0), 4, '#fff', 10, 0.9);

  // ---- ALT: formül ve eşleme kartları
  panel(E, 80, 546, 680, 202);
  pTitle(E, 102, 578, 'EŞLEME  z = e^(sT)', a);
  formula(E, 'z = e^(sT)   ⇔   s = (1/T) ln z', 104, 636, { size: 34, color: '#f6f9fe' });
  D.text(c, 's = σ + jω  →  |z| = e^(σT),  ∠z = ωT', 104, 682, { size: 21, family: 'mono', weight: 600, color: a2 });
  D.text(c, 'Sol yarı düzlem → birim çemberin içi  ·  sanal eksen → birim çember', 104, 718, { size: 15, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.78)' });

  panel(E, 780, 546, 740, 202);
  pTitle(E, 802, 578, 'KATLAMA (ALIASING) — T BÜYÜKSE', bad);
  D.paragraph(c, 'e^(jωT) periyodiktir: ω ve ω + 2π/T aynı z noktasına düşer. Yüksek frekanslar düşük frekanslı hayaletlere katlanır. Bu yüzden örneklemeden önce analog anti-aliasing filtresi ve yeterince küçük T gerekir.', 802, 610, 696, { size: 15, weight: 500, color: 'rgba(218,231,247,0.8)', lh: 1.5, maxLines: 3 });
  D.text(c, 'Kural: f_s ≥ 10–30 × kapalı çevrim bant genişliği', 802, 718, { size: 16.5, family: 'mono', weight: 600, color: warn });
}

// ---------------------------------------------------------------------------
function zoh(E) {
  head(E, 'ZOH ve Ayrık Sistem Modeli', 'Sıfır mertebe tutucu, ayrık komutu bir sonraki örneklemeye kadar sabit tutar. Sürekli tesis tam olarak A_d = e^(AT), B_d = ∫e^(Aτ)dτ·B ile ayrıklaşır.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b';
  // ---- SOL: sürekli sinyal vs ZOH
  const T = 0.5;
  const g = chart(E, { x: 80, y: 180, w: 860, h: 330, xMin: 0, xMax: 4, yMin: -0.25, yMax: 1.3, xTicks: 8, yTicks: 4, title: 'SÜREKLİ KOMUT vs ZOH ÇIKIŞI (T = 0,5 sn)', xLabel: 'zaman (sn)', yLabel: 'u', padT: 48, padB: 50, fmtX: (v) => fmt(v, 1), fmtY: (v) => fmt(v, 1) });
  const uf = (t) => 0.5 + 0.45 * Math.sin(2 * Math.PI * 0.6 * t) + 0.15 * Math.sin(2 * Math.PI * 1.1 * t + 0.5);
  const cont = []; for (let t = 0; t <= 4; t += 0.01) cont.push([t, uf(t)]);
  const stairs = []; for (let k = 0; k < 8; k++) { const v = uf(k * T); stairs.push([k * T, v]); stairs.push([(k + 1) * T, v]); }
  series(E, g, cont, 'rgba(236,244,254,0.65)', { lw: 2.4, dash: [6, 5] });
  series(E, g, stairs, a, { lw: 3.8, glow: 12 });
  // örnekleme anları + tepelerde seviyeler
  for (let k = 0; k <= 8; k++) {
    const X = g.mx(k * T), v = k < 8 ? uf(k * T) : null;
    D.line(c, X, g.py1, X, g.py0 + 6, { color: withAlpha(a2, 0.35), lw: 1.5, dash: [4, 5] });
    if (v !== null) { D.circle(c, X, g.my(v), 7, { fill: '#0a1220', stroke: a2, lw: 2.6 }); D.text(c, fmt(v, 2), X, g.my(v) - 16, { size: 13.5, family: 'mono', weight: 600, color: a2, align: 'center' }); }
  }
  D.text(c, '— kesikli: sürekli u(t)', 552, 209, { size: 13, family: 'mono', weight: 600, color: 'rgba(230,240,252,0.8)' });
  D.text(c, '— düz: ZOH çıkışı', 754, 209, { size: 13, family: 'mono', weight: 600, color: a });
  // ortalama yarım örnek gecikme işareti
  D.arrow(c, g.mx(2 * T), g.py1 - 30, g.mx(2 * T + T / 2), g.py1 - 30, { color: warn, lw: 2.4, head: 10 });
  D.text(c, 'ortalama T/2 gecikme', g.mx(2 * T) + 8, g.py1 - 40, { size: 14, family: 'mono', weight: 600, color: warn });
  const tc = mod(E.clock * 0.4, 1) * 4;
  cursor(E, g, tc, [{ fn: uf, color: '#fff' }, { fn: (x) => uf(Math.floor(x / T) * T), color: a }], { color: a2, label: `t=${fmt(tc, 2)} sn` });

  // ---- SAĞ ÜST: denklemler
  const rx = 964, rw = 556;
  panel(E, rx, 180, rw, 250);
  pTitle(E, rx + 22, 212, 'TAM AYRIKLAŞTIRMA', a2);
  formula(E, 'x[k+1] = A_d x[k] + B_d u[k]', rx + 24, 270, { size: 29, color: '#f6f9fe' });
  formula(E, 'A_d = e^(A T)', rx + 24, 322, { size: 30, color: good });
  formula(E, 'B_d = (∫₀ᵀ e^(Aτ) dτ)·B', rx + 250, 322, { size: 22, color: warn });
  D.text(c, 'örnek: çift integratör A=[[0,1],[0,0]] →', rx + 24, 368, { size: 14.5, family: 'mono', color: 'rgba(218,231,247,0.7)' });
  D.text(c, 'A_d = [[1, T],[0, 1]],  B_d = [T²/2, T]ᵀ', rx + 24, 400, { size: 21, family: 'display', weight: 600, color: '#f2f7fe' });

  // ---- SAĞ ORTA: blok diyagramı
  panel(E, rx, 444, rw, 160);
  pTitle(E, rx + 22, 476, 'ÖRNEKLEMELİ DENETİM DÖNGÜSÜ', a);
  block(E, rx + 22, 510, 116, 56, 'D(z)', { sub: 'sayısal PID', color: a, size: 22, subSize: 11 });
  block(E, rx + 180, 510, 92, 56, 'ZOH', { sub: 'tutucu', color: warm, size: 20, subSize: 11 });
  block(E, rx + 314, 510, 118, 56, 'Tesis', { sub: 'G(s)', color: good, size: 21, subSize: 11 });
  D.arrow(c, rx + 140, 538, rx + 176, 538, { color: a2, lw: 2.4, head: 10 });
  D.arrow(c, rx + 274, 538, rx + 310, 538, { color: a2, lw: 2.4, head: 10 });
  D.arrow(c, rx + 434, 538, rx + 480, 538, { color: a2, lw: 2.4, head: 10 });
  D.text(c, 'y(t)', rx + 486, 545, { size: 17, family: 'display', weight: 600, color: good });
  flow(E, [[rx + 140, 538], [rx + 176, 538], [rx + 274, 538], [rx + 310, 538], [rx + 434, 538], [rx + 480, 538]], { color: a2, count: 4, speed: 0.3, size: 5, lw: 0 });
  // örnekleyici + geri besleme: y(t) → T ile örnekle → D(z)
  D.circle(c, rx + 452, 538, 4.5, { fill: good });
  D.line(c, rx + 452, 538, rx + 452, 588, { color: withAlpha(good, 0.75), lw: 2.2 });
  D.line(c, rx + 452, 588, rx + 80, 588, { color: withAlpha(good, 0.75), lw: 2.2 });
  D.arrow(c, rx + 80, 588, rx + 80, 570, { color: withAlpha(good, 0.75), lw: 2.2, head: 10 });
  D.text(c, 'T ile örnekle', rx + 286, 580, { size: 12.5, family: 'mono', weight: 600, color: withAlpha(good, 0.85) });

  // ---- ALT: sezgi kartları
  panel(E, 80, 528, 860, 220);
  pTitle(E, 102, 560, 'ÖRNEKLEME HIZI SEÇİMİ', good);
  const cols = [['T çok büyük', 'Faz kaybı ↑, kararlılık payı ↓, katlama riski', '#ff7a8a'], ['T çok küçük', 'Hesap yükü ↑, niceleme ve ölçüm gürültüsü kontrol işaretine dolar', warn], ['T dengeli', 'f_s ≈ 10–30 × bant genişliği; T_d için T ≤ T_d/5', good]];
  cols.forEach((cd, i) => {
    const x = 104 + i * 276;
    D.panel(c, x, 586, 262, 138, { fill: withAlpha(cd[2], 0.07), stroke: withAlpha(cd[2], 0.28), r: 13 });
    D.text(c, cd[0], x + 16, 622, { size: 21, family: 'display', weight: 600, color: cd[2] });
    D.paragraph(c, cd[1], x + 16, 648, 230, { size: 13.4, weight: 500, color: 'rgba(218,231,247,0.8)', lh: 1.44, maxLines: 3 });
  });
}

// ---------------------------------------------------------------------------
function digitalPid(E) {
  head(E, 'Dijital PID: Fark Denklemi', 'İntegral toplam olur, türev sonlu fark: konum formu birikimi taşır, hız formu yalnızca artışı hesaplar. Tustin s ↔ z eşlemesi sürekli tasarımı ayrığa taşır.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // ---- SOL: örneklenmiş hata ve toplam (stem plot)
  const T = 0.2;
  const g = chart(E, { x: 80, y: 180, w: 880, h: 340, xMin: 0, xMax: 4, yMin: -0.2, yMax: 1.15, xTicks: 8, yTicks: 4, title: 'ÖRNEKLENMİŞ HATA e[k] ve integral toplamı Σe (T = 0,2 sn)', xLabel: 'zaman (sn)', yLabel: 'e[k]', padT: 48, padB: 50, fmtX: (v) => fmt(v, 1), fmtY: (v) => fmt(v, 1) });
  const ef = (t) => Math.exp(-1.5 * t) + 0.25 * Math.exp(-0.8 * t) * Math.sin(4 * t);
  const cont = []; for (let t = 0; t <= 4; t += 0.01) cont.push([t, ef(t)]);
  series(E, g, cont, 'rgba(230,240,252,0.45)', { lw: 2.2, dash: [6, 5] });
  const Kp = 1.5, Ki = 2.0;
  let sum = 0; const stems = [];
  for (let k = 0; k <= 20; k++) {
    const t = k * T, v = ef(t); sum += v;
    stems.push({ k, t, v, sum });
    D.line(c, g.mx(t), g.my(0), g.mx(t), g.my(v), { color: withAlpha(a, 0.75), lw: 2.6 });
    D.circle(c, g.mx(t), g.my(v), 5.5, { fill: k === Math.floor(mod(E.clock * 0.8, 1) * 20.999) ? '#fff' : a, stroke: '#0a1220', lw: 1.4 });
  }
  const kc = Math.min(20, Math.floor(mod(E.clock * 0.8, 1) * 20.999));
  D.line(c, g.mx(kc * T), g.py0, g.mx(kc * T), g.py1, { color: 'rgba(255,255,255,0.4)', lw: 1.8, dash: [5, 5] });
  D.panel(c, g.px0 + 12, g.py0 + 10, 320, 36, { fill: 'rgba(8,13,24,0.9)', stroke: withAlpha(a, 0.4), r: 9 });
  D.text(c, `k=${kc} · e[k]=${fmt(stems[kc].v, 3)} · u_P=${fmt(Kp * stems[kc].v, 2)} · u_I=${fmt(Ki * T * stems[kc].sum, 2)}`, g.px0 + 24, g.py0 + 34, { size: 14, family: 'mono', weight: 600, color: '#f2f7fe' });

  // ---- SOL ALT: konum vs hız formu tablosu
  panel(E, 80, 538, 880, 210);
  pTitle(E, 102, 568, 'İKİ GERÇEKLEŞTİRME BİÇİMİ', a2);
  const cx0 = [104, 214, 600];
  const rows = [
    ['', 'Konum (position) formu', 'Hız (velocity) formu'],
    ['Denklem', 'u[k] = Kp e[k] + Ki T Σe[j] + (Kd/T)Δe[k]', 'Δu[k] = Kp Δe[k] + Ki T e[k] + (Kd/T)Δ²e[k]'],
    ['Güçlü yanı', 'Mutlak çıkış; entegratör yok, yalın', 'Sıçramaya dirençli; mod geçişi kolay'],
    ['Zayıf yanı', 'İntegral toplamı taşabilir; sıçrama yapar', 'İkinci fark gürültüye duyarlı; biriktirme gerekir'],
  ];
  const rowY = [602, 640, 676, 712];
  rows.forEach((r, i) => {
    const y = rowY[i];
    if (i === 0) D.line(c, 102, y + 10, 938, y + 10, { color: 'rgba(255,255,255,0.14)', lw: 1.2 });
    else D.line(c, 102, y + 10, 938, y + 10, { color: 'rgba(255,255,255,0.055)', lw: 1 });
    r.forEach((cel, j) => {
      if (i === 0 && j === 0) return;
      const x = cx0[j];
      const isEq = i === 1 && j > 0;
      const isLbl = j === 0;
      D.text(c, cel, x, y, {
        size: i === 0 ? 13.5 : isEq ? 12.6 : isLbl ? 13.5 : 13,
        family: isEq ? 'mono' : 'body',
        weight: i === 0 || isLbl ? 600 : 500,
        color: i === 0 ? [a2, good, warn][j] : isLbl ? withAlpha(a2, 0.85) : 'rgba(230,240,252,0.88)',
        maxWidth: j === 1 ? 372 : j === 2 ? 336 : 96,
      });
    });
  });

  // ---- SAĞ: formüller
  const rx = 984, rw = 536;
  panel(E, rx, 180, rw, 236);
  pTitle(E, rx + 22, 212, 'DİJİTAL PID — KONUM FORMU', a);
  formula(E, 'u[k] = Kp e[k] + Ki T Σⱼ₌₀ᵏ e[j]', rx + 24, 268, { size: 25, color: '#f6f9fe' });
  formula(E, '+ (Kd / T)·(e[k] − e[k−1])', rx + 24, 312, { size: 28, color: good });
  D.text(c, 'İntegral → toplam · türev → geri fark', rx + 24, 352, { size: 15, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.75)' });
  D.text(c, 'Pratikte türev terimi filtrelenir: Tf = Td/N', rx + 24, 386, { size: 14, family: 'mono', weight: 600, color: withAlpha(warn, 0.85) });

  panel(E, rx, 430, rw, 170);
  pTitle(E, rx + 22, 462, 'TUSTIN (BİLİNEAR) DÖNÜŞÜMÜ', a2);
  formula(E, 's ≈ (2/T) · (z − 1)/(z + 1)', rx + 24, 518, { size: 31, color: '#f6f9fe' });
  D.paragraph(c, 'C(s) bu eşlemeyle C(z)’ye çevrilir; sol yarı düzlem birim çembere, sanal eksen çembere gider. Yüksek frekansta hafif çarpıtma olur, temel bant korunur.', rx + 24, 544, rw - 48, { size: 13.5, weight: 500, color: 'rgba(218,231,247,0.8)', lh: 1.44, maxLines: 3 });

  // ---- SAĞ ALT: örnek sayısal değerler
  panel(E, rx, 614, rw, 134);
  pTitle(E, rx + 22, 644, 'SAYISAL ÖRNEK — Kp=1,5 · Ki=2 · Kd=0,2 · T=0,2', warn);
  D.text(c, `u[5] = 1,5·e[5] + 0,4·Σe + 1,0·(e[5]−e[4])`, rx + 24, 684, { size: 19, family: 'display', weight: 500, color: '#f2f7fe' });
  D.text(c, 'Ki·T = 0,4  ·  Kd/T = 1,0  →  T küçüldükçe gürültü büyür', rx + 24, 718, { size: 13.5, family: 'mono', color: 'rgba(218,231,247,0.72)' });
}

// ---------------------------------------------------------------------------
function delaySample(E) {
  head(E, 'Gecikme ve Örnekleme Seçimi', 'ZOH ortalama T/2 gecikme, hesap ve haberleşme daha fazlasını ekler. ω frekansında gecikme ω·T/2 faz kaybettirir; faz marjı doğrudan erir.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // G(s) = 2.5/(s+1)^3, PM(0) ≈ 52.4°; gecikme τd = T/2 + sabit 0.02
  const K0 = 2.5;
  const pmOf = (Td) => {
    // faz marjını grid ile bul: |G(jw)|=1 → wgc; PM = 180 + phase - wgc*Td*180/pi
    let wgc = 0, ph = 0;
    for (let i = 0; i < 4000; i++) {
      const w = Math.pow(10, -2 + (i / 4000) * 3.2);
      const m = K0 / Math.pow(1 + w * w, 1.5);
      if (m < 1) { wgc = w; ph = -3 * Math.atan(w) * 180 / Math.PI; break; }
    }
    return { pm: 180 + ph - (wgc * Td * 180) / Math.PI, wgc, ph0: 180 + ph };
  };
  const pm0 = pmOf(0);
  const Tc = 0.02 + 0.34 * (0.5 + 0.5 * Math.sin(E.clock * 0.34 - 0.9)); // 0.02..0.36
  const Td = Tc / 2;
  const cur = pmOf(Td);
  // ---- SOL: PM(T) grafiği
  const g = chart(E, { x: 80, y: 180, w: 860, h: 480, xMin: 0, xMax: 0.7, yMin: 0, yMax: 60, xTicks: 7, yTicks: 4, title: 'FAZ MARJI — örnekleme periyodu T büyürken (T_d = T/2 + 0,02)', xLabel: 'örnekleme periyodu T (sn)', yLabel: 'faz marjı (°)', padT: 48, padB: 52, fmtX: (v) => fmt(v, 1), fmtY: (v) => fmt(v, 0) });
  c.save(); c.fillStyle = withAlpha(good, 0.07); c.fillRect(g.px0, g.my(60), g.pw, g.my(45) - g.my(60)); c.restore();
  D.text(c, 'hedef: PM ≥ 45°', g.px0 + 12, g.my(56), { size: 14, family: 'mono', weight: 600, color: good });
  D.line(c, g.px0, g.my(45), g.px1, g.my(45), { color: withAlpha(good, 0.6), lw: 1.8, dash: [6, 6] });
  D.line(c, g.px0, g.my(0), g.px1, g.my(0), { color: withAlpha(bad, 0.7), lw: 1.8, dash: [6, 6] });
  const pts = []; for (let T = 0; T <= 0.7; T += 0.005) { const pm = pmOf(T / 2 + 0.02).pm; pts.push([T, pm]); }
  const cut = pts.filter((p) => p[1] <= 0);
  series(E, g, pts.filter((p) => p[1] >= 0), a, { lw: 3.6, glow: 12 });
  if (cut.length) series(E, g, cut, bad, { lw: 3.2, dash: [8, 6] });
  const tc = Tc;
  cursor(E, g, tc, [{ fn: (x) => pmOf(x / 2 + 0.02).pm, color: a, clamp: [0, 60] }], { color: a2, label: `T = ${fmt(Tc, 2)} sn → PM = ${fmt(cur.pm, 1)}°` });
  // kararlılık sınırı (PM=0) T değeri
  const T0 = pts.find((p) => p[1] <= 0);
  if (T0) { refX(E, g, T0[0], withAlpha(bad, 0.6), `kararsızlık T ≈ ${fmt(T0[0], 2)} sn`, { dash: [5, 6] }); }
  D.text(c, 'G(s) = 2,5/(s+1)³ · T = 0 → PM₀ = ' + fmt(pm0.pm, 1) + '°  (ωgc = ' + fmt(pm0.wgc, 2) + ' rad/s)', 104, 696, { size: 15, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.78)' });

  // ---- SAĞ ÜST: faz kaybı
  const rx = 964, rw = 556;
  panel(E, rx, 180, rw, 212);
  pTitle(E, rx + 22, 212, 'GECİKME = FAZ KAYBI', a);
  formula(E, 'Δφ = −ω · T_d  (radyan)', rx + 24, 268, { size: 33, color: '#f6f9fe' });
  formula(E, '= −ω · T_d · 180/π  (derece)', rx + 24, 312, { size: 23, color: a2 });
  D.text(c, `ωgc = ${fmt(cur.wgc, 2)} rad/s · T_d = T/2 + 0,02 = ${fmt(Td, 3)} sn`, rx + 24, 352, { size: 15, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.78)' });
  D.text(c, `Δφ = −${fmt((cur.wgc * Td * 180) / Math.PI, 1)}°  →  PM = ${fmt(cur.pm, 1)}°`, rx + 24, 378, { size: 20, family: 'display', weight: 600, color: cur.pm > 45 ? good : cur.pm > 20 ? warn : bad });

  // ---- SAĞ ORTA: gecikme bütçesi
  panel(E, rx, 406, rw, 232);
  pTitle(E, rx + 22, 438, 'GECİKME BÜTÇESİ — T seçimi', a2);
  const items = [['ZOH tutma', 'T / 2 (ortalama)'], ['Hesaplama', '1–2 örnek'], ['Sensör filtresi', 'filtre zaman sabiti'], ['Haberleşme', 'çevrim gecikmesi / 2']];
  items.forEach((it, i) => {
    const y = 476 + i * 34;
    D.circle(c, rx + 36, y - 6, 5, { fill: i === 0 ? warn : a2 });
    D.text(c, it[0], rx + 52, y, { size: 16, family: 'display', weight: 600, color: '#f2f7fe' });
    D.text(c, it[1], rx + rw - 24, y, { size: 15, family: 'mono', weight: 600, color: i === 0 ? warn : withAlpha(a2, 0.85), align: 'right' });
  });
  D.text(c, 'Toplam gecikme, faz marjı bütçesinden pay alır.', rx + 24, 618, { size: 14, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.7)' });

  // ---- SAĞ ALT: sezgi
  panel(E, rx, 652, rw, 96);
  D.paragraph(c, 'Kural: T ≈ kapalı çevrim bant genişliğinin 1/10–1/30’u. Daha küçük T faz payını korur ama gürültü ve hesap yükü getirir. Gecikme ölçülebiliyorsa ileri besleme / Smith kestiricisi devreye girer.', rx + 22, 680, rw - 44, { size: 14, weight: 500, color: 'rgba(218,231,247,0.8)', lh: 1.46, maxLines: 3 });
}

export function renderCh10(E) {
  if (E.sc === 0) zMap(E);
  else if (E.sc === 1) zoh(E);
  else if (E.sc === 2) digitalPid(E);
  else delaySample(E);
}
