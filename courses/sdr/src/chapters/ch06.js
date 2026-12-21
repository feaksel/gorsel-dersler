// Bölüm 06 — Dijital Modülasyon (5 sahne)
import * as D from '../engine/draw.js';
import * as DSP from '../engine/dsp.js';
import * as K from '../engine/sdr-kit.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, arrow, tag } = D;
const { COL } = K;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const HDR = (E, title, lead) => E.header(title, title.length > 30 ? null : lead);

// ---------- Sahne 1: Semboller, Bitler ve Takımyıldız ----------
function scene1(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Semboller, Bitler ve Takımyıldız', 'Bitleri grupla, karma düzlemde bir noktaya yaz: k = log₂M.');
  // 8 sembollük kayan bit penceresi
  const stepDur = 0.42;
  const symIdx = Math.floor(t / stepDur);
  const grpIdx = symIdx % 8;
  const blockIdx = Math.floor(symIdx / 8);
  const bits = [];
  for (let g = 0; g < 8; g++) {
    const v = Math.floor(DSP.rand(100 + blockIdx * 7.7 + g * 3.13) * 4) % 4;
    bits.push((v >> 1) & 1, v & 1);
  }
  const mapQpsk = (b0, b1) => [b0 ? 1 : -1, b1 ? 1 : -1]; // Gray: 00,01,11,10 çevresel
  // Sol panel: bit akışı
  const P = { x: 60, y: 186, w: 800, h: 540 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: a });
  K.panelHead(ctx, P.x + 24, P.y + 32, 'BİT AKIŞI → SEMBOL GRUPLARI', 'QPSK: her 2 bit bir sembol (Gray eşleme)', a);
  // bit kutuları 2 sıra
  const cell = 82, gapY = 12;
  const bx0 = P.x + 54, by0 = P.y + 96;
  for (let g = 0; g < 8; g++) {
    const gx = bx0 + g * 88 - 2, gy = by0 + 96;
    const on = g === grpIdx;
    roundRect(ctx, gx, gy, 84, 122, 14);
    ctx.fillStyle = on ? withAlpha(a, 0.12) : 'rgba(255,255,255,0.025)'; ctx.fill();
    ctx.strokeStyle = on ? withAlpha(a, 0.7) : 'rgba(255,255,255,0.08)'; ctx.lineWidth = on ? 1.8 : 1; ctx.stroke();
    if (on) { ctx.save(); ctx.shadowColor = a; ctx.shadowBlur = 16; ctx.stroke(); ctx.restore(); }
    const [bi, bq] = [bits[g * 2], bits[g * 2 + 1]];
    D.roundRect(ctx, gx + 15, gy + 14, 54, 42, 8); ctx.fillStyle = withAlpha(COL.cyan, bi ? 0.35 : 0.07); ctx.fill();
    D.roundRect(ctx, gx + 15, gy + 64, 54, 42, 8); ctx.fillStyle = withAlpha(COL.violet, bq ? 0.2 : 0); ctx.fill();
    ctx.strokeStyle = withAlpha(COL.violet, bq ? 0.55 : 0.16); ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(gx + 15, gy + 64, 54, 42, 8); ctx.stroke();
    text(ctx, String(bi), gx + 42, gy + 43, { size: 24, family: 'mono', weight: 700, color: bi ? '#f8fbff' : 'rgba(208,224,246,0.45)', align: 'center' });
    text(ctx, String(bq), gx + 42, gy + 93, { size: 24, family: 'mono', weight: 700, color: bq ? '#f8fbff' : 'rgba(208,224,246,0.45)', align: 'center' });
    text(ctx, 'I', gx + 8, gy + 40, { size: 9.6, family: 'mono', weight: 700, color: COL.cyan });
    text(ctx, 'Q', gx + 8, gy + 90, { size: 9.6, family: 'mono', weight: 700, color: b });
    text(ctx, `s${g + 1}`, gx + 42, gy + 142, { size: 10.5, family: 'mono', weight: 600, color: on ? a : 'rgba(208,224,246,0.45)', align: 'center' });
    if (on) {
      const [ii, qq] = mapQpsk(bi, bq);
      text(ctx, `(${ii > 0 ? '+' : '−'}1, ${qq > 0 ? '+' : '−'}1)`, gx + 42, gy + 162, { size: 11, family: 'mono', weight: 700, color: '#f4f8fd', align: 'center' });
    }
  }
  // aktif bit grubundan sağa akan ok
  const [ai, aq] = mapQpsk(bits[grpIdx * 2], bits[grpIdx * 2 + 1]);
  const gxAct = bx0 + grpIdx * 88 + 42;
  K.flowLine(ctx, gxAct, by0 + 220, P.x + P.w - 30, by0 + 220, { color: a, t, speed: 0.7, dots: 3, size: 3, dashed: false, alpha: 0.45 });
  // alt açıklama: M tablosu
  const tbl = [[4, 'QPSK', 2], [16, '16-QAM', 4], [64, '64-QAM', 6], [256, '256-QAM', 8]];
  const ty = P.y + 394;
  text(ctx, 'M nokta → sembol başına bit', P.x + 24, ty - 8, { size: 10.6, family: 'mono', weight: 700, color: 'rgba(208,224,246,0.5)', ls: 0.8 });
  tbl.forEach(([M, name, k], i) => {
    const x = P.x + 24 + i * 188, y = ty + 8;
    roundRect(ctx, x, y, 176, 66, 12); ctx.fillStyle = i === 0 ? withAlpha(a, 0.12) : 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = withAlpha(i === 0 ? a : 'rgba(255,255,255,0.1)', i === 0 ? 0.5 : 1); ctx.lineWidth = 1; ctx.stroke();
    text(ctx, name, x + 14, y + 26, { size: 13.5, family: 'display', weight: 600, color: '#f4f8fd' });
    text(ctx, `${M} nokta`, x + 14, y + 48, { size: 11, family: 'mono', color: 'rgba(208,224,246,0.55)' });
    text(ctx, `${k} bit`, x + 162, y + 42, { size: 20, family: 'display', weight: 600, color: i === 0 ? a : b, align: 'right' });
  });
  // formül
  text(ctx, 'k = log₂M   ·   R_b = k · R_s', P.x + 24, P.y + P.h - 22, { size: 15, family: 'mono', weight: 700, color: '#f4f8fd' });
  text(ctx, 'R_s = 1 MBaud, QPSK → R_b = 2 Mbit/s', P.x + P.w - 24, P.y + P.h - 22, { size: 11.8, family: 'mono', color: COL.amber, align: 'right' });

  // Sağ panel: IQ düzlemi
  const R = { x: 880, y: 186, w: 660, h: 540 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: b });
  K.panelHead(ctx, R.x + 22, R.y + 32, 'TAKIMYILDIZ — QPSK (Gray)', 'Komşu noktalar arasında tek bit farkı', b);
  const plane = K.iqPlane(ctx, R.x + 120, R.y + 84, 360, { span: 1.55, color: a });
  // karar sınırları
  line(ctx, plane.cx, plane.y + 12, plane.cx, plane.y + plane.size - 12, { color: 'rgba(255,255,255,0.12)', lw: 1.2, dash: [4, 5] });
  line(ctx, plane.x + 12, plane.cy, plane.x + plane.size - 12, plane.cy, { color: 'rgba(255,255,255,0.12)', lw: 1.2, dash: [4, 5] });
  const pts = [[-1, -1, '00'], [-1, 1, '01'], [1, 1, '11'], [1, -1, '10']];
  pts.forEach(([ii, qq, lbl], idx) => {
    const x = plane.mx(ii), y = plane.my(qq);
    // bulut (deterministik)
    for (let n = 0; n < 22; n++) {
      const seed = 300 + idx * 97 + n * 7.3 + Math.floor(t * 2) * 0.37;
      const rr = 0.1 + 0.025 * Math.sin(t * 1.2 + n);
      const sx = plane.mx(ii + DSP.gauss(seed) * rr), sy = plane.my(qq + DSP.gauss(seed + 41.7) * rr);
      circle(ctx, sx, sy, 2.3, { fill: withAlpha(a, 0.42) });
    }
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4); ctx.fillStyle = '#f8fbff'; ctx.fillRect(-5, -5, 10, 10); ctx.restore();
    text(ctx, lbl, x + (ii > 0 ? 18 : -18), y + (qq > 0 ? -14 : 24), { size: 12.5, family: 'mono', weight: 700, color: COL.amber, align: ii > 0 ? 'left' : 'right' });
  });
  // aktif sembol işaretçisi
  const axp = plane.mx(ai), ayp = plane.my(aq);
  const pulse = 1 + 0.12 * Math.sin(t * 8);
  circle(ctx, axp, ayp, 20 * pulse, { stroke: COL.amber, lw: 2.2 });
  line(ctx, plane.cx, plane.cy, axp, ayp, { color: withAlpha(COL.amber, 0.7), lw: 2 });
  D.glowDot(ctx, axp, ayp, 4.5, COL.amber, 14, 1);
  text(ctx, `aktif: (${ai > 0 ? '+' : '−'}1, ${aq > 0 ? '+' : '−'}1)`, R.x + 24, R.y + R.h - 76, { size: 12.4, family: 'mono', weight: 700, color: COL.amber });
  text(ctx, 'Bit → (I, Q): 00→(−1,−1) · 01→(−1,+1) · 11→(+1,+1) · 10→(+1,−1)', R.x + 24, R.y + R.h - 46, { size: 10.8, family: 'mono', color: 'rgba(208,224,246,0.62)' });
  text(ctx, 'Sembol hızı R_s = 1 MBaud · bit hızı R_b = 2 Mbit/s', R.x + 24, R.y + R.h - 18, { size: 11.8, family: 'mono', weight: 600, color: a });
}

// ---------- Sahne 2: ASK, FSK ve GFSK ----------
function scene2(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'ASK, FSK ve GFSK', 'Genlik, ton ve yumuşatılmış ton: basitliğin ve spektrumun takası.');
  const symBits = [1, 0, 1, 1, 0, 1, 0, 0];
  const spb = 60; // sembol başına örnek
  const N = symBits.length * spb;
  const shift = (t * 22) % N;
  // IQ dizileri
  const ask = new Array(N), fsk = new Array(N), gfsk = new Array(N);
  // GFSK için Gauss yumuşatılmış frekans profili
  const freq = new Array(N);
  const sigma = 14;
  for (let k = 0; k < N; k++) {
    const bi = Math.floor(k / spb);
    freq[k] = symBits[bi] ? 1 : -1;
  }
  const kern = []; for (let d = -45; d <= 45; d++) kern.push(Math.exp(-(d * d) / (2 * sigma * sigma)));
  const ksum = kern.reduce((x, y) => x + y, 0);
  const smoothFreq = new Array(N);
  for (let k = 0; k < N; k++) {
    let s = 0;
    for (let d = -45; d <= 45; d++) { const idx = clamp(k + d, 0, N - 1); s += freq[Math.round(idx)] * kern[d + 45]; }
    smoothFreq[k] = s / ksum;
  }
  let phF = 0, phG = 0;
  for (let k = 0; k < N; k++) {
    const bi = Math.floor(k / spb), bit = symBits[bi];
    const fa = bit ? TAU * 9 * k / spb : 0;
    ask[k] = [bit ? 0.85 * Math.cos(TAU * 9 * k / spb) : 0, 0];
    phF += TAU * (bit ? 0.5 : -0.5) * 0.5; // ±0.25 çevrim/örnek
    fsk[k] = [Math.cos(phF), Math.sin(phF)];
    phG += TAU * smoothFreq[k] * 0.25;
    gfsk[k] = [Math.cos(phG), Math.sin(phG)];
  }
  const scopes = [
    { name: 'ASK / OOK — GENLİK ANAHTARLAMA', sub: 'bit 1: taşıyıcı var · bit 0: yok', col: COL.amber, arr: ask, fn: (k) => ask[k][0] * 0.9 },
    { name: 'FSK — FREKANS ANAHTARLAMA', sub: 'bit 0 ve 1 iki ayrı ton; zarf sabit', col: b, fn: (k) => fsk[k][0] * 0.85 },
    { name: 'GFSK — GAUSS ŞEKİLLENDİRMELİ FSK', sub: 'geçişler yumuşatılır, yan loblar bastırılır', col: a, fn: (k) => gfsk[k][0] * 0.85, freqLine: (k) => smoothFreq[k] * 0.28 },
  ];
  scopes.forEach((sc, i) => {
    const P = { x: 60, y: 186 + i * 180, w: 820, h: 166 };
    K.frame(ctx, P.x, P.y, P.w, P.h, { corners: sc.col });
    K.panelHead(ctx, P.x + 22, P.y + 28, sc.name, sc.sub, sc.col);
    const gx = P.x + 34, gy = P.y + 54, gw = P.w - 68, gh = 88;
    // bit sınırları
    for (let s2 = 0; s2 <= symBits.length; s2++) {
      const x = gx + (s2 / symBits.length) * gw;
      line(ctx, x, gy, x, gy + gh, { color: 'rgba(255,255,255,0.07)', lw: 1 });
      if (s2 < symBits.length) {
        const b = symBits[s2];
        text(ctx, String(b), x + gw / symBits.length / 2, gy - 2, { size: 11.5, family: 'mono', weight: 700, color: b ? sc.col : 'rgba(208,224,246,0.42)', align: 'center' });
      }
    }
    K.tracePlot(ctx, gx, gy, gw, gh, (uu) => { const k = ((Math.floor(uu * (N - 1)) + Math.floor(t * 22)) % N); return sc.fn(k); }, { color: sc.col, lw: 2.0, glow: 8, samples: 420, fillAlpha: 0.08 });
    if (sc.freqLine) {
      // yumuşatılmış frekans profili (altın çizgi)
      ctx.save(); ctx.beginPath();
      for (let q = 0; q <= 200; q++) { const uu = q / 200; const k = (Math.floor(uu * (N - 1)) + Math.floor(t * 22)) % N; const xx = gx + gw * uu, yy = gy + gh / 2 - sc.freqLine(k) * 0.9; if (q === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
      ctx.strokeStyle = COL.amber; ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.restore();
    }
  });

  // Sağ üst: FSK vs GFSK spektrumu (gerçek FFT)
  const R = { x: 900, y: 186, w: 640, h: 268 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: a });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'SPEKTRUM — FSK vs GFSK (GERÇEK FFT)', 'Gauss yumuşatma yan lobları düşürür', a);
  const NF = 256;
  const iqFsk = new Array(NF), iqGfsk = new Array(NF);
  let pf = 0, pg = 0;
  for (let k = 0; k < NF; k++) {
    const bi = Math.min(symBits.length - 1, Math.floor(k / 32));
    pf += TAU * (symBits[bi] ? 0.5 : -0.5) * 0.25;
    const idx = Math.floor(k / 32);
    pg += TAU * (symBits[idx] - 1) * 0.25;
    iqFsk[k] = [Math.cos(pf), Math.sin(pf)];
    iqGfsk[k] = [Math.cos(pg), Math.sin(pg)];
  }
  // daha gerçekçi GFSK: smooth frekans dizisi (N=256 için sembol başına 32)
  const fr2 = new Array(NF); for (let k = 0; k < NF; k++) fr2[k] = symBits[Math.floor(k / 32)] ? 1 : -1;
  const sm2 = new Array(NF); const sig2 = 8;
  for (let k = 0; k < NF; k++) { let s = 0, tot = 0; for (let d = -24; d <= 24; d++) { const w2 = Math.exp(-(d * d) / (2 * sig2 * sig2)); s += fr2[clamp(k + d, 0, NF - 1)] * w2; tot += w2; } sm2[k] = s / tot; }
  pg = 0; for (let k = 0; k < NF; k++) { pg += TAU * sm2[k] * 0.24; iqGfsk[k] = [Math.cos(pg), Math.sin(pg)]; }
  const spF = DSP.spectrumDb(iqFsk, { fftSize: NF, window: 'hann' });
  const spG = DSP.spectrumDb(iqGfsk, { fftSize: NF, window: 'hann' });
  const px = R.x + 50, py = R.y + 66, pw = R.w - 76, ph = 144;
  K.spectrumAxes(ctx, px, py, pw, ph, { minDb: -80, maxDb: 6, dbStep: 20, color: a, fLabels: ['−fs/2', '0', '+fs/2'], yLabel: 'dB' });
  K.spectrumPlot(ctx, px, py, pw, ph, spF, { minDb: -80, maxDb: 6, color: b, lw: 1.7, glow: 0, fill: false, alpha: 0.75 });
  K.spectrumPlot(ctx, px, py, pw, ph, spG, { minDb: -80, maxDb: 6, color: a, lw: 2.4, glow: 9, fillAlpha: 0.14 });
  line(ctx, px + pw - 156, py + 20, px + pw - 128, py + 20, { color: b, lw: 2.2 });
  text(ctx, 'FSK', px + pw - 122, py + 24, { size: 10.6, family: 'mono', weight: 600, color: b });
  line(ctx, px + pw - 156, py + 40, px + pw - 128, py + 40, { color: a, lw: 2.6 });
  text(ctx, 'GFSK', px + pw - 122, py + 44, { size: 10.6, family: 'mono', weight: 600, color: a });
  text(ctx, 'GFSK: Bluetooth 1 Msym/s, h = 0,28–0,35, BT = 0,5', R.x + 22, R.y + R.h - 14, { size: 10.8, family: 'mono', color: 'rgba(208,224,246,0.62)' });

  // Sağ alt: kartlar
  const cards = [
    ['h = 2Δf·T', 'FSK modülasyon indeksi; h = 0,5 → MSK (dik tonlar)', COL.amber],
    ['ZARF SABİT', 'FSK/GFSK’da verimli güç yükselteçleri kullanılabilir', COL.green],
    ['BASİTLİK vs SPEKTRUM', 'ASK ucuz ama gürültüye duyarlı; GFSK dar ve temiz', b],
  ];
  cards.forEach(([tt, ss, c], i) => {
    const x = 900, y = 470 + i * 88, w = 640, h = 76;
    roundRect(ctx, x, y, w, h, 14); ctx.fillStyle = 'rgba(8,14,27,0.74)'; ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.24); ctx.lineWidth = 1.1; ctx.stroke();
    D.roundRect(ctx, x + 16, y + 16, 3, 42, 1.5); ctx.fillStyle = c; ctx.fill();
    text(ctx, tt, x + 30, y + 32, { size: 14.5, family: 'mono', weight: 700, color: c, ls: 0.4 });
    D.paragraph(ctx, ss, x + 30, y + 54, w - 50, { size: 12, color: 'rgba(220,232,247,0.72)', lh: 1.4, maxLines: 2 });
  });
}

// ---------- Sahne 3: BPSK ve QPSK ----------
function scene3(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'BPSK ve QPSK', 'Aynı enerji, iki kat hız: QPSK aynı BER’i korurken bant verimini ikiye katlar.');
  const modeIdx = Math.floor(t / 4.4) % 2; // 0 BPSK, 1 QPSK
  const local = mod(t, 4.4);
  const ebno = 5 + 5.5 * (0.5 - 0.5 * Math.cos(t * 0.37)); // 5..10.5 dB
  const sigma = Math.sqrt(1 / (2 * Math.pow(10, ebno / 10))); // sembol başına ±1 için
  const M = modeIdx === 0 ? 2 : 4;
  const col = modeIdx === 0 ? a : b;
  // IQ düzlemi
  const P = { x: 60, y: 186, w: 660, h: 540 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: col });
  K.panelHead(ctx, P.x + 24, P.y + 32, modeIdx === 0 ? 'BPSK — 1 BİT / SEMBOL' : 'QPSK — 2 BİT / SEMBOL', `Eb/N₀ = ${K.fmt(ebno, 1)} dB  ·  σ = ${K.fmt(sigma, 3)}`, col);
  const plane = K.iqPlane(ctx, P.x + 150, P.y + 86, 360, { span: 1.65, color: col });
  line(ctx, plane.cx, plane.y + 12, plane.cx, plane.y + plane.size - 12, { color: withAlpha(COL.amber, 0.4), lw: 1.4, dash: [5, 5] });
  if (modeIdx === 1) line(ctx, plane.x + 12, plane.cy, plane.x + plane.size - 12, plane.cy, { color: withAlpha(COL.amber, 0.4), lw: 1.4, dash: [5, 5] });
  const ideals = modeIdx === 0 ? [[1, 0, '1'], [-1, 0, '0']] : [[0.707, 0.707, '11'], [-0.707, 0.707, '01'], [-0.707, -0.707, '00'], [0.707, -0.707, '10']];
  const frameSeed = Math.floor(t * 5);
  let errCount = 0, obsCount = 0;
  const samplesN = 240;
  for (let n = 0; n < samplesN; n++) {
    const ideal = ideals[Math.floor(DSP.rand(500 + frameSeed * 3.7 + n * 1.91) * ideals.length) % ideals.length];
    const ni = DSP.gauss(900 + frameSeed * 2.1 + n * 1.37) * sigma, nq = DSP.gauss(1300 + frameSeed * 2.1 + n * 1.37) * sigma;
    const ri = ideal[0] + ni, rq = ideal[1] + nq;
    let bad;
    if (modeIdx === 0) {
      bad = (ri >= 0 ? 1 : 0) !== (ideal[0] > 0 ? 1 : 0);
      obsCount += 1;
    } else {
      const di = ri >= 0 ? 1 : 0, dq = rq >= 0 ? 1 : 0;
      const ti = ideal[0] > 0 ? 1 : 0, tq = ideal[1] > 0 ? 1 : 0;
      bad = di !== ti || dq !== tq;
      obsCount += 2;
    }
    if (bad) errCount++;
    const sx = plane.mx(ri), sy = plane.my(rq);
    if (sx > plane.x + 4 && sx < plane.x + plane.size - 4 && sy > plane.y + 4 && sy < plane.y + plane.size - 4) circle(ctx, sx, sy, 2.6, { fill: bad ? COL.coral : withAlpha(col, 0.62) });
  }
  ideals.forEach(([ii, qq, lbl]) => {
    const x = plane.mx(ii), y = plane.my(qq);
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4); ctx.fillStyle = '#f8fbff'; ctx.fillRect(-5.5, -5.5, 11, 11); ctx.fillStyle = '#07101c'; ctx.fillRect(-2, -2, 4, 4); ctx.restore();
    text(ctx, lbl, x + (ii >= 0 ? 16 : -16), y - 12, { size: 12.5, family: 'mono', weight: 700, color: COL.amber, align: ii >= 0 ? 'left' : 'right' });
  });
  const evm = sigma * Math.SQRT2 * 100;
  // alt okumalar
  const ros = [['KADEME', modeIdx === 0 ? 'BPSK · 2 nokta' : 'QPSK · 4 nokta', col], ['EVM (RMS)', `%${K.fmt(evm, 1)}`, COL.amber], ['GÖZLENEN HATA', `${errCount} / ${obsCount}`, errCount ? COL.coral : COL.green], ['SPEKTRAL VERİM', modeIdx === 0 ? '1 bit/s/Hz' : '2 bit/s/Hz', b]];
  ros.forEach(([l, v, c], i) => K.readout(ctx, P.x + 24 + i * 156, P.y + 466, 146, 56, l, v, { color: c }));
  K.meter(ctx, P.x + 24, P.y + P.h - 12, P.w - 48, 3, local / 4.4, { color: col });

  // Sağ üst: I/Q zaman izleri (sembol geçişleri)
  const R = { x: 744, y: 186, w: 796, h: 250 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: a });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'I/Q ZAMAN İZİ — FAZ SIÇRAMALARI', null, a);
  const syms = modeIdx === 0 ? [1, -1, 1, 1, -1, -1, 1, -1] : [1, 1, -1, 0.707, 0.707, -0.707, -0.707, 0].map((v, i) => v);
  // QPSK için I ve Q dizileri
  const Ibits = modeIdx === 0 ? [1, 0, 1, 1, 0, 0, 1, 0] : [1, 1, 0, 0, 1, 1, 0, 0];
  const Qbits = modeIdx === 0 ? null : [1, 0, 1, 0, 0, 1, 0, 1];
  const gx = R.x + 34, gy = R.y + 58, gw = R.w - 68, gh = 140;
  const symAt = (uu, arr) => { const idx = Math.min(arr.length - 1, Math.floor(uu * arr.length)); return (arr[idx] ? 1 : -1) * 0.72; };
  K.tracePlot(ctx, gx, gy, gw, gh, (uu) => { const base = Math.floor(uu * 8 + t * 0.2) % 8; return (Ibits[base] ? 1 : -1) * 0.68; }, { color: COL.cyan, lw: 2.4, glow: 8, samples: 200, fillAlpha: 0.1 });
  if (Qbits) K.tracePlot(ctx, gx, gy + 22, gw, gh - 36, (uu) => { const base = Math.floor(uu * 8 + t * 0.2) % 8; return (Qbits[base] ? 1 : -1) * 0.45; }, { color: COL.violet, lw: 2.2, glow: 6, samples: 200, fill: false });
  text(ctx, 'I (mavi)', gx + 6, gy + 16, { size: 10.5, family: 'mono', weight: 700, color: COL.cyan });
  if (Qbits) text(ctx, 'Q (mor)', gx + 70, gy + 16, { size: 10.5, family: 'mono', weight: 700, color: COL.violet });
  text(ctx, modeIdx === 0 ? 'BPSK: sembol ±1, Q = 0' : 'QPSK: I ve Q bağımsız ±1 → 4 nokta, 2 bit', R.x + 22, R.y + R.h - 12, { size: 11.6, family: 'mono', weight: 600, color: 'rgba(220,232,247,0.76)' });

  // Sağ alt: BER eğrisi (teorik BPSK/QPSK aynı)
  const Q = { x: 744, y: 456, w: 796, h: 270 };
  K.frame(ctx, Q.x, Q.y, Q.w, Q.h, { corners: COL.green });
  K.panelHead(ctx, Q.x + 22, Q.y + 30, 'BER — Eb/N₀ (AWGN, BPSK = QPSK)', 'P_b = Q( √(2·Eb/N₀) )', COL.green);
  const gx2 = Q.x + 60, gy2 = Q.y + 66, gw2 = 430, gh2 = 154;
  const bx = (db) => gx2 + (db / 12) * gw2;
  const by = (ber) => gy2 + gh2 - ((clamp(Math.log10(Math.max(ber, 1e-7)), -7, 0) + 7) / 7) * gh2;
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1;
  for (let e = 0; e >= -7; e--) { const yy = by(Math.pow(10, e)); ctx.beginPath(); ctx.moveTo(gx2, yy); ctx.lineTo(gx2 + gw2, yy); ctx.stroke(); text(ctx, `1e${e}`, gx2 - 8, yy + 3.5, { size: 9.4, family: 'mono', color: 'rgba(208,224,246,0.45)', align: 'right' }); }
  for (let db = 0; db <= 12; db += 3) { const xx = bx(db); ctx.beginPath(); ctx.moveTo(xx, gy2); ctx.lineTo(xx, gy2 + gh2); ctx.stroke(); text(ctx, `${db}`, xx, gy2 + gh2 + 16, { size: 9.6, family: 'mono', color: 'rgba(208,224,246,0.45)', align: 'center' }); }
  ctx.restore();
  ctx.save(); ctx.beginPath();
  for (let db = 0; db <= 12; db += 0.1) { const xx = bx(db), yy = by(DSP.berBpsk(db)); if (db === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.strokeStyle = COL.green; ctx.lineWidth = 2.8; ctx.shadowColor = COL.green; ctx.shadowBlur = 10; ctx.stroke(); ctx.restore();
  // çalışma noktası
  const cxb = bx(clamp(ebno, 0, 12)), cyb = by(DSP.berBpsk(ebno));
  line(ctx, cxb, gy2, cxb, gy2 + gh2, { color: 'rgba(255,255,255,0.25)', lw: 1.2, dash: [4, 4] });
  line(ctx, gx2, cyb, cxb, cyb, { color: 'rgba(255,255,255,0.2)', lw: 1.2, dash: [4, 4] });
  D.glowDot(ctx, cxb, cyb, 5, '#fff', 12, 1);
  text(ctx, `şu an: Eb/N₀ ${K.fmt(ebno, 1)} dB → BER ≈ ${K.fmtSci(DSP.berBpsk(ebno), 2)}`, gx2, gy2 - 8, { size: 10.6, family: 'mono', weight: 700, color: COL.green });
  text(ctx, 'Eb/N₀ (dB)', gx2 + gw2, gy2 + gh2 + 32, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'right' });
  // sağ notlar
  text(ctx, 'BPSK', Q.x + 520, Q.y + 84, { size: 15, family: 'mono', weight: 700, color: a });
  text(ctx, '2 nokta · 1 bit/sembol', Q.x + 520, Q.y + 104, { size: 11.2, family: 'body', color: 'rgba(220,232,247,0.7)' });
  text(ctx, 'QPSK', Q.x + 520, Q.y + 138, { size: 15, family: 'mono', weight: 700, color: b });
  text(ctx, '4 nokta · 2 bit/sembol', Q.x + 520, Q.y + 158, { size: 11.2, family: 'body', color: 'rgba(220,232,247,0.7)' });
  text(ctx, 'Aynı Eb/N₀’da bit hata olasılığı aynıdır;', Q.x + 520, Q.y + 190, { size: 11.2, family: 'body', color: 'rgba(220,232,247,0.7)', maxWidth: 250 });
  text(ctx, 'QPSK aynı bantta iki kat bit taşır.', Q.x + 520, Q.y + 208, { size: 11.2, family: 'body', color: 'rgba(220,232,247,0.7)', maxWidth: 250 });
  text(ctx, 'QPSK’ta 90° faz belirsizliği: çerçeve çözer', Q.x + 520, Q.y + 236, { size: 10.4, family: 'mono', color: COL.amber, maxWidth: 250 });
}

// ---------- Sahne 4: QAM ----------
function scene4(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'QAM: Daha Çok Nokta, Daha Az Mesafe', 'Her ek bit noktaları yaklaştırır: hız için SNR ödenir.');
  const Ms = [16, 64, 256];
  const idx = Math.floor(t / 4.6) % 3;
  const local = mod(t, 4.6);
  const M = Ms[idx], sq = Math.sqrt(M), k = Math.log2(M);
  const esn0 = 24 + 5 * Math.sin(t * 0.36); // 19..29 dB
  const sigma = Math.sqrt(1 / (2 * Math.pow(10, esn0 / 10))); // ortalama sembol enerjisi 1
  const colM = [COL.cyan, b, COL.amber][idx];
  const ser = DSP.serQam(M, esn0);
  const raw = 1 / Math.sqrt((M - 1) / 3); // seviye ölçeği
  const level = (i) => (2 * i - (sq - 1)) * raw * 0.7071; // ortalama güç 1 için? normalize: E[|s|²]=1

  const P = { x: 60, y: 186, w: 660, h: 540 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: colM });
  K.panelHead(ctx, P.x + 24, P.y + 32, `${M}-QAM — ${k} BİT / SEMBOL`, `Es/N₀ = ${K.fmt(esn0, 1)} dB  ·  SER (teorik) = ${K.fmtSci(ser, 2)}`, colM);
  const plane = K.iqPlane(ctx, P.x + 150, P.y + 86, 360, { span: 1.75, color: colM });
  // karar sınırları
  for (let i = 1; i < sq; i++) {
    const v = (2 * i - sq) * raw * 0.7071;
    line(ctx, plane.mx(v), plane.y + 12, plane.mx(v), plane.y + plane.size - 12, { color: 'rgba(255,255,255,0.075)', lw: 1, dash: [3, 5] });
    line(ctx, plane.x + 12, plane.my(v), plane.x + plane.size - 12, plane.my(v), { color: 'rgba(255,255,255,0.075)', lw: 1, dash: [3, 5] });
  }
  const samplesPer = M <= 16 ? 14 : M <= 64 ? 6 : 3;
  const fseed = Math.floor(t * 4);
  for (let bi = 0; bi < sq; bi++) for (let bq = 0; bq < sq; bq++) {
    const iv = level(bi), qv = level(bq);
    for (let n = 0; n < samplesPer; n++) {
      let seed = 1000 + bi * 137.13 + bq * 71.7 + n * 29.3 + fseed * 0.37; // bulut hafifçe canlı
      const ni = DSP.gauss(seed) * sigma, nq = DSP.gauss(seed + 53.9) * sigma;
      const rx = iv + ni, rq = qv + nq;
      const ei = clamp(Math.round((rx / (raw * 0.7071) + (sq - 1)) / 2), 0, sq - 1);
      const eq = clamp(Math.round((rq / (raw * 0.7071) + (sq - 1)) / 2), 0, sq - 1);
      const err = ei !== bi || eq !== bq;
      const sx = plane.mx(rx), sy = plane.my(rq);
      if (sx > plane.x + 4 && sx < plane.x + plane.size - 4 && sy > plane.y + 4 && sy < plane.y + plane.size - 4) {
        circle(ctx, sx, sy, M === 256 ? 1.7 : 2.2, { fill: err ? COL.coral : withAlpha(colM, 0.62) });
      }
    }
    const x = plane.mx(iv), y = plane.my(qv);
    ctx.fillStyle = '#f8fbff'; ctx.fillRect(x - (M === 256 ? 2.1 : 3), y - (M === 256 ? 2.1 : 3), M === 256 ? 4.2 : 6, M === 256 ? 4.2 : 6);
  }
  const ros = [['KADEME', `${M}-QAM`, colM], ['BİT / SEMBOL', `${k}`, COL.amber], ['SER (teorik)', K.fmtSci(ser, 2), ser > 0.01 ? COL.coral : COL.green], ['SPEKTRAL VERİM', `${k} bit/s/Hz`, b]];
  ros.forEach(([l, v, c], i) => K.readout(ctx, P.x + 24 + i * 156, P.y + 466, 146, 56, l, v, { color: c }));
  K.meter(ctx, P.x + 24, P.y + P.h - 12, P.w - 48, 3, local / 4.6, { color: colM });

  // Sağ üst: minimum mesafe ve verim
  const R = { x: 744, y: 186, w: 796, h: 236 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: a });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'EN YAKIN NOKTA UZAKLIĞI — ORTALAMA ENERJİ = 1', 'd_min = √( 6 / (M − 1) )', a);
  const ms = [[16, 0.6325, COL.cyan], [64, 0.3086, b], [256, 0.1534, COL.amber]];
  ms.forEach(([mm, dmin, c], i) => {
    const y = R.y + 76 + i * 46;
    const on = mm === M;
    text(ctx, `${mm}-QAM`, R.x + 24, y + 18, { size: 13, family: 'mono', weight: 700, color: on ? c : 'rgba(220,232,247,0.62)' });
    const bw = R.w - 230;
    roundRect(ctx, R.x + 110, y + 4, bw, 18, 9); ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fill();
    roundRect(ctx, R.x + 110, y + 4, Math.max(18, bw * (dmin / 0.6325)), 18, 9); ctx.fillStyle = withAlpha(c, on ? 0.9 : 0.4); ctx.fill();
    text(ctx, K.fmt(dmin, 3), R.x + R.w - 160, y + 19, { size: 12.6, family: 'mono', weight: 700, color: on ? c : 'rgba(220,232,247,0.62)' });
    text(ctx, `${Math.log2(mm)} bit`, R.x + R.w - 24, y + 19, { size: 12.2, family: 'mono', weight: 700, color: on ? '#fff' : 'rgba(220,232,247,0.55)', align: 'right' });
  });
  text(ctx, 'Aynı enerjide kademe arttıkça noktalar arası uzaklık yarıya yakın küçülür.', R.x + 22, R.y + R.h - 14, { size: 11.2, family: 'body', color: 'rgba(208,224,246,0.62)' });

  // Sağ alt: aynı Es/N0'da SER karşılaştırması (gerçek hesap)
  const Q = { x: 744, y: 442, w: 796, h: 284 };
  K.frame(ctx, Q.x, Q.y, Q.w, Q.h, { corners: COL.amber });
  K.panelHead(ctx, Q.x + 22, Q.y + 30, `AYNI Es/N₀ = ${K.fmt(esn0, 1)} dB İÇİN SER`, 'Yüksek kademe daha yüksek SNR ister', COL.amber);
  const L0 = Q.x + 70, L1 = Q.x + 470, Ly0 = Q.y + 70, Ly1 = Q.y + 210;
  const bx2 = (m, db) => L0 + ((m === 4 ? 0 : m === 16 ? 1 : m === 64 ? 2 : 3) / 3) * (L1 - L0);
  const by2 = (s) => Ly1 - ((clamp(Math.log10(Math.max(s, 1e-7)), -7, 0) + 7) / 7) * (Ly1 - Ly0);
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1;
  for (let e = 0; e >= -7; e -= 2) { const yy = by2(Math.pow(10, e)); ctx.beginPath(); ctx.moveTo(L0, yy); ctx.lineTo(L1, yy); ctx.stroke(); text(ctx, `1e${e}`, L0 - 8, yy + 3.5, { size: 9.4, family: 'mono', color: 'rgba(208,224,246,0.45)', align: 'right' }); }
  ctx.restore();
  const vals = [4, 16, 64, 256].map((m) => DSP.serQam(m, esn0));
  ctx.save(); ctx.beginPath();
  vals.forEach((v, i) => { const xx = L0 + (i / 3) * (L1 - L0), yy = by2(v); if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); });
  ctx.strokeStyle = COL.amber; ctx.lineWidth = 2.6; ctx.stroke(); ctx.restore();
  [4, 16, 64, 256].forEach((m, i) => {
    const xx = L0 + (i / 3) * (L1 - L0), yy = by2(vals[i]);
    circle(ctx, xx, yy, m === M ? 7 : 4.5, { fill: m === M ? colM : COL.amber, stroke: '#06101c', lw: 1.5 });
    text(ctx, m === 4 ? 'QPSK' : `${m}-QAM`, xx, Ly1 + 18, { size: 10.6, family: 'mono', weight: 700, color: m === M ? colM : 'rgba(208,224,246,0.6)', align: 'center' });
    text(ctx, K.fmtSci(vals[i], 1), xx, yy - 12, { size: 10, family: 'mono', weight: 700, color: m === M ? '#fff' : 'rgba(208,224,246,0.6)', align: 'center' });
  });
  text(ctx, 'AMC: kanal iyi → yüksek kademe; kötüleşince kademe düşer.', Q.x + 22, Q.y + Q.h - 14, { size: 11.4, family: 'body', color: 'rgba(220,232,247,0.7)' });
}

// ---------- Sahne 5: OFDM ----------
function scene5(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'OFDM: Çok Taşıyıcıyla Geniş Bant', 'Alt taşıyıcılar birbirine dik: IFFT üretir, FFT ayırır, döngüsel önek korur.');
  // Sol üst: alt taşıyıcı dikliği (6 taşıyıcı, sinc)
  const P = { x: 60, y: 186, w: 760, h: 256 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: a });
  K.panelHead(ctx, P.x + 22, P.y + 30, 'ALT TAŞIYICILAR — DİKLİK (Δf = 1/T)', 'Yan loblar komşu taşıyıcıların tam sıfırlarına düşer', a);
  const gx = P.x + 40, gy = P.y + 60, gw = P.w - 70, gh = 130;
  const nSub = 6, center = P.x + P.w / 2 + 20;
  const fmin = -3.3, fmax = 3.3;
  const fx = (f) => gx + ((f - fmin) / (fmax - fmin)) * gw;
  line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  const cols = [COL.cyan, b, COL.amber, COL.green, COL.pink, a];
  for (let sc = 0; sc < nSub; sc++) {
    const fc = sc - (nSub - 1) / 2;
    const col = cols[sc];
    const ph = t * (0.6 + sc * 0.17) + sc;
    const amp = 0.75 + 0.2 * Math.sin(ph);
    ctx.save(); ctx.beginPath();
    let first = true;
    for (let i = 0; i <= 260; i++) {
      const f = fmin + (i / 260) * (fmax - fmin);
      const x = f - fc;
      const sinc = Math.abs(x) < 1e-6 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x);
      const y = sinc * amp * Math.cos(ph * 0.35 + Math.PI * 0 + 0);
      const xx = fx(f), yy = gy + gh - Math.abs(y) * gh * 0.92;
      if (first) { ctx.moveTo(xx, yy); first = false; } else ctx.lineTo(xx, yy);
    }
    ctx.strokeStyle = withAlpha(col, 0.88); ctx.lineWidth = 2.1; ctx.shadowColor = col; ctx.shadowBlur = 8; ctx.stroke(); ctx.restore();
    // taşıyıcı merkezi
    const zeroY = gy + gh;
    D.glowDot(ctx, fx(fc), zeroY, 4, col, 10, 1);
    // diğer taşıyıcıların merkezlerinde sıfır olduğunu göster
    for (let oc = 0; oc < nSub; oc++) if (oc !== sc) {
      const ox = fx(oc - (nSub - 1) / 2);
      if (Math.abs(ox - fx(fc)) < 1) continue;
    }
    // kendi sıfırlarında küçük oyuk
    const zx = fx(fc + 1) < fx(fmax) ? fx(fc + 1) : null;
  }
  // diklik noktaları (her taşıyıcı merkezinde diğerleri sıfır)
  for (let sc = 0; sc < nSub; sc++) {
    const fc = sc - (nSub - 1) / 2;
    circle(ctx, fx(fc), gy + gh - 1, 5.5, { fill: '#06101c', stroke: cols[sc], lw: 1.6 });
    circle(ctx, fx(fc), gy + gh - 1, 2, { fill: cols[sc] });
  }
  text(ctx, 'Δf = 1/T', gx + gw, gy + gh + 22, { size: 12, family: 'mono', weight: 700, color: COL.amber, align: 'right' });
  text(ctx, 'örnek: LTE 15 kHz · T_u ≈ 66,7 µs', gx, gy + gh + 22, { size: 11, family: 'mono', color: 'rgba(208,224,246,0.58)' });
  text(ctx, 'her nokta bir QPSK sembolü: fazı dönerek canlı kalır', gx, P.y + P.h - 14, { size: 10.8, family: 'mono', color: 'rgba(208,224,246,0.55)' });

  // Sol alt: OFDM sembolü (IFFT + CP) — gerçek IFFT
  const T = { x: 60, y: 456, w: 760, h: 270 };
  K.frame(ctx, T.x, T.y, T.w, T.h, { corners: b });
  K.panelHead(ctx, T.x + 22, T.y + 30, 'OFDM SEMBOLÜ — DÖNGÜSEL ÖNEK (CP)', 'Kanalın gecikmeli kopyaları CP içinde soğurulur', b);
  const Nfft = 64, cpLen = 10, active = [3, 6, 7, 12, 18, 22, 28, 31]; // 8 aktif alt taşıyıcı (negatif+pozitif)
  const re = new Float64Array(Nfft), im = new Float64Array(Nfft);
  for (let k = 0; k < active.length; k++) {
    const bin = active[k];
    const q = Math.floor(t * 1.4 + k * 0.7) % 4;
    // IFFT: x[n] += sym * e^{+j2π bin n / N} / sqrt(active)
    const phase0 = TAU * bin * 0.0;
    for (let n = 0; n < Nfft; n++) {
      const ang = TAU * bin * n / Nfft + phase0;
      const sr = [1, -1, -1, 1][q], si = [1, 1, -1, -1][q];
      re[n] += (sr * Math.cos(ang) - si * Math.sin(ang)) / Math.sqrt(active.length);
      im[n] += (sr * Math.sin(ang) + si * Math.cos(ang)) / Math.sqrt(active.length);
    }
  }
  // CP: son cpLen örneği başa ekle
  const symbol = [];
  for (let n = Nfft - cpLen; n < Nfft; n++) symbol.push(re[n]);
  for (let n = 0; n < Nfft; n++) symbol.push(re[n]);
  let peak = 0, p2 = 0;
  for (const v of symbol) { peak = Math.max(peak, Math.abs(v)); p2 += v * v; }
  const rms = Math.sqrt(p2 / symbol.length);
  const papr = 20 * Math.log10(peak / rms);
  const gx2 = T.x + 34, gy2 = T.y + 64, gw2 = T.w - 68, gh2 = 128;
  // CP bölgesi vurgusu (ilk cpLen / (Nfft+cpLen))
  ctx.save(); ctx.fillStyle = withAlpha(COL.amber, 0.1); ctx.fillRect(gx2, gy2, gw2 * (cpLen / (Nfft + cpLen)), gh2); ctx.restore();
  K.tracePlot(ctx, gx2, gy2, gw2, gh2, (uu) => { const i = Math.min(symbol.length - 1, Math.floor(uu * symbol.length)); return clamp(symbol[i] / Math.max(peak, 0.01), -1, 1) * 0.82; }, { color: b, lw: 2.2, glow: 8, samples: 320, fillAlpha: 0.12 });
  text(ctx, 'CP (kopya)', gx2 + 8, gy2 + 16, { size: 10.4, family: 'mono', weight: 700, color: COL.amber });
  line(ctx, gx2 + gw2 * (cpLen / (Nfft + cpLen)), gy2, gx2 + gw2 * (cpLen / (Nfft + cpLen)), gy2 + gh2, { color: COL.amber, lw: 1.6, dash: [4, 4] });
  text(ctx, 'faydalı sembol T_u', gx2 + gw2 * (cpLen / (Nfft + cpLen)) + 10, gy2 + 16, { size: 10.4, family: 'mono', weight: 700, color: b });
  const ros = [['FFT BOYU N', '64', a], ['CP UZUNLUĞU', '10 örnek', COL.amber], ['PAPR', `${K.fmt(papr, 1)} dB`, COL.coral], ['AKTİF TAŞIYICI', '8 / 64', b]];
  ros.forEach(([l, v, c], i) => K.readout(ctx, T.x + 22 + i * 180, T.y + T.h - 72, 170, 56, l, v, { color: c }));

  // Sağ üst: alıcıda FFT — aktif alt taşıyıcılar
  const R = { x: 844, y: 186, w: 696, h: 256 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: a });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'ALICIDA FFT — ALT TAŞIYICILAR AYRILIR', 'Verici IFFT, alıcı FFT: tek çift ile çok taşıyıcı', a);
  const gx3 = R.x + 44, gy3 = R.y + 66, gw3 = R.w - 70, gh3 = 130;
  // 64 binlik bar grafiği (aktif binler)
  const bins = new Float64Array(Nfft);
  // FFT of complex symbol (tam Nfft) → aktif binlerde tepe
  const rr = new Float64Array(Nfft), ii = new Float64Array(Nfft);
  for (let n = 0; n < Nfft; n++) { rr[n] = re[n]; ii[n] = im[n]; }
  DSP.fft(rr, ii);
  for (let k = 0; k < Nfft; k++) bins[k] = Math.hypot(rr[k], ii[k]) / Nfft;
  const maxB = Math.max(...bins);
  for (let k = 0; k < Nfft; k++) {
    const xx = gx3 + (k / Nfft) * gw3, bw = gw3 / Nfft - 2;
    const isAct = active.includes(k);
    const hh = (bins[k] / maxB) * gh3;
    if (isAct) {
      roundRect(ctx, xx + 1, gy3 + gh3 - hh, bw, hh, 3);
      ctx.fillStyle = withAlpha(cols[k % cols.length], 0.85); ctx.fill();
      D.glowDot(ctx, xx + bw / 2 + 1, gy3 + gh3 - hh - 4, 2.6, cols[k % cols.length], 8, 0.9);
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(xx + 1, gy3 + gh3 - 4, bw, 4);
    }
  }
  line(ctx, gx3, gy3 + gh3, gx3 + gw3, gy3 + gh3, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  text(ctx, '0', gx3, gy3 + gh3 + 18, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.5)' });
  text(ctx, 'N/2', gx3 + gw3 / 2, gy3 + gh3 + 18, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'center' });
  text(ctx, 'N−1', gx3 + gw3, gy3 + gh3 + 18, { size: 10, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'right' });
  text(ctx, '8 aktif kutu belirgin; diğerleri sıfır (gürültü tabanı).', R.x + 22, R.y + R.h - 14, { size: 11, family: 'body', color: 'rgba(208,224,246,0.62)' });

  // Sağ alt: OFDM artı/eksi ve standartlar
  const Q = { x: 844, y: 456, w: 696, h: 270 };
  K.frame(ctx, Q.x, Q.y, Q.w, Q.h, { corners: COL.amber });
  K.panelHead(ctx, Q.x + 22, Q.y + 30, 'OFDM — GÜÇLÜ VE ZAYIF YÖNLER', null, COL.amber);
  const pros = ['Uzun sembol → basit tek-taplı ekolayzır', 'Dik alt taşıyıcılar → verimli FFT', 'CP → çok yollu gecikmeye dayanıklılık'];
  const cons = ['Yüksek PAPR → güç yükselteci doğrusallığı', 'Frekans ofsetine duyarlı (ICI)', 'Alt taşıyıcı senkronu ve kanal kestirimi gerekir'];
  text(ctx, '+', Q.x + 24, Q.y + 72, { size: 18, family: 'mono', weight: 700, color: COL.green });
  pros.forEach((s2, i) => text(ctx, s2, Q.x + 46, Q.y + 70 + i * 24, { size: 12, family: 'body', color: 'rgba(220,232,247,0.78)' }));
  text(ctx, '−', Q.x + 24, Q.y + 154, { size: 18, family: 'mono', weight: 700, color: COL.coral });
  cons.forEach((s2, i) => text(ctx, s2, Q.x + 46, Q.y + 152 + i * 24, { size: 12, family: 'body', color: 'rgba(220,232,247,0.68)' }));
  text(ctx, 'Wi-Fi (OFDM/OFDMA) · LTE 15 kHz · 5G 15·2^µ kHz · DAB · DVB-T', Q.x + 22, Q.y + Q.h - 14, { size: 10.8, family: 'mono', color: COL.amber });
}

export function renderCh06(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else if (E.sc === 3) scene4(E);
  else scene5(E);
}
