// Bölüm 01 — Sinyal Zinciri ve SDR Donanımı (4 sahne)
import * as D from '../engine/draw.js';
import * as DSP from '../engine/dsp.js';
import * as K from '../engine/sdr-kit.js';

const { TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, arrow, tag } = D;
const { COL } = K;
const ep = (u, a, b) => ease.outCubic(prog(u, a, b));
const HDR = (E, title, lead) => E.header(title, title.length > 30 ? null : lead);

// ---------- Sahne 1: RF Ön Uç ----------
function scene1(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'RF Ön Uç: Antenden Örneklemeye', 'Mikrovoltları ADC’nin sevdiği seviyeye taşımak.');
  const y = 246, h = 108;
  const stages = [
    { x: 60, w: 180, title: 'ANTEN', sub: 'gelen dalga → µV', c: COL.cyan, gain: '−95 dBm', nf: '—' },
    { x: 266, w: 190, title: 'BANT FİLTRESİ', sub: 'BPF · görüntüyü keser', c: COL.amber, gain: '−1.0 dB', nf: '1.0 dB' },
    { x: 482, w: 200, title: 'LNA', sub: 'düşük gürültülü yükselteç', c: COL.green, gain: '+20 dB', nf: '1.0 dB' },
    { x: 708, w: 170, title: 'ZAYIFLATICI', sub: 'sinyal güçlüyse: −10 dB', c: COL.amber, gain: '−10 dB', nf: '10 dB' },
    { x: 904, w: 190, title: 'ADC', sub: 'IQ örneklemeye hazır', c: b, gain: '0..−6 dBFS', nf: '—' },
  ];
  stages.forEach((st, i) => {
    K.block(ctx, st.x, y, st.w, h, { title: st.title, sub: st.sub, color: st.c, t, active: ep(u, 0.02 + i * 0.06, 0.16 + i * 0.06) });
    // kazanç / NF etiketleri
    text(ctx, st.gain, st.x + st.w / 2, y + h + 24, { size: 12.5, family: 'mono', weight: 700, color: st.c, align: 'center' });
    if (st.nf !== '—') text(ctx, `NF ${st.nf}`, st.x + st.w / 2, y + h + 42, { size: 10.8, family: 'mono', color: 'rgba(208,224,246,0.52)', align: 'center' });
    if (i < stages.length - 1) {
      const x1 = st.x + st.w, x2 = stages[i + 1].x;
      K.flowLine(ctx, x1, y + h / 2, x2, y + h / 2, { color: st.c, t, speed: 0.6, dots: 2, size: 3 });
    }
  });
  // sinyal büyüme görseli: aşamaların altında küçük dalga
  const waveY = 420;
  for (let i = 0; i < 5; i++) {
    const amp = [3, 2.6, 26, 8, 8][i];
    const cx = stages[i].x + stages[i].w / 2;
    const col = stages[i].c;
    ctx.save();
    ctx.strokeStyle = withAlpha(col, 0.75); ctx.lineWidth = 2;
    ctx.beginPath();
    for (let k = 0; k <= 60; k++) {
      const xx = cx - 70 + (140 * k) / 60;
      const yy = waveY + Math.sin(k * 0.42 - t * 3 + i * 0.6) * amp + Math.sin(k * 1.9 + t * 5.2) * (i === 0 ? 1.6 : 1.2);
      if (k === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
    }
    ctx.stroke(); ctx.restore();
  }
  text(ctx, 'SİNYAL + GÜRÜLTÜ — kademe kademe büyüyen dalga', 60, waveY + 52, { size: 10.5, family: 'mono', color: 'rgba(208,224,246,0.46)', ls: 0.8 });

  // Sol alt: filtre öncesi/sonrası spektrum (gerçek FFT)
  const up = (time, N) => {
    const iq = new Array(N);
    for (let k = 0; k < N; k++) {
      const ph = time * 1.4;
      // güçlü bloklayıcı (uzak) + zayıf istenen kanal + gürültü
      let re = 0.95 * Math.cos(TAU * (-0.31) * k + ph) + 0.16 * Math.cos(TAU * 0.08 * k + 0.5 * ph) + 0.12 * Math.cos(TAU * 0.11 * k);
      let im = 0.95 * Math.sin(TAU * (-0.31) * k + ph) + 0.16 * Math.sin(TAU * 0.08 * k + 0.5 * ph) + 0.12 * Math.sin(TAU * 0.11 * k);
      re += DSP.gauss(300 + Math.floor(time * 20) * 1.7 + k * 2.3) * 0.05;
      im += DSP.gauss(700 + Math.floor(time * 20) * 1.7 + k * 1.9) * 0.05;
      iq[k] = [re, im];
    }
    return iq;
  };
  const fil = (iq) => iq.map(([re, im], k) => {
    // 0.08 çevrim/örnek çevresinde kabaca bant geçiren: istenen iki tonu koru, uzak bloklayıcıyı bastır
    const ph = -TAU * (-0.31) * k;
    const blkRe = re * Math.cos(ph) - im * Math.sin(ph);
    const blkIm = re * Math.sin(ph) + im * Math.cos(ph);
    // bloklayıcı bileşeni zayıflat (basit projeksiyon)
    const att = 0.05;
    const rr = re - (blkRe * Math.cos(-ph) - blkIm * Math.sin(-ph)) * (1 - att);
    const ri = im - (blkRe * Math.sin(-ph) + blkIm * Math.cos(-ph)) * (1 - att);
    return [rr * 2.2, ri * 2.2];
  });
  const P1 = { x: 60, y: 500, w: 470, h: 218 };
  K.frame(ctx, P1.x, P1.y, P1.w, P1.h, { corners: a });
  K.panelHead(ctx, P1.x + 20, P1.y + 28, 'FİLTRE ÖNCESİ — ANTEN ÇIKIŞI', null, a);
  const N = 256, minDb = -72, maxDb = 8;
  const binsRaw = DSP.spectrumDb(up(t, N), { fftSize: N, window: 'hann' });
  K.spectrumAxes(ctx, P1.x + 52, P1.y + 46, P1.w - 74, 118, { minDb, maxDb, dbStep: 40, color: a, fLabels: ['−fs/2', '0', '+fs/2'], yLabel: '' });
  K.spectrumPlot(ctx, P1.x + 52, P1.y + 46, P1.w - 74, 118, binsRaw, { minDb, maxDb, color: a, lw: 2, glow: 8, fillAlpha: 0.18 });
  // istenen kanal bandı
  const bx = P1.x + 52 + ((0.095 + 0.5) / 1) * (P1.w - 74), bw = 0.09 * (P1.w - 74);
  roundRect(ctx, bx - bw / 2, P1.y + 48, bw, 114, 6);
  ctx.strokeStyle = withAlpha(COL.green, 0.8); ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
  text(ctx, 'istenen', bx, P1.y + 62, { size: 10, family: 'mono', weight: 700, color: COL.green, align: 'center' });
  text(ctx, 'güçlü bloklayıcı', P1.x + 52 + 0.19 * (P1.w - 74), P1.y + 94, { size: 10, family: 'mono', weight: 700, color: COL.coral, align: 'center' });
  text(ctx, 'Filtre, ADC’yi doyuracak güçlü komşuyu bastırır.', P1.x + 20, P1.y + P1.h - 14, { size: 11.4, fontFamily: 'body', color: 'rgba(208,224,246,0.6)' });

  // Orta alt: kazanç & gürültü figürü hesapları
  const P2 = { x: 548, y: 500, w: 470, h: 218 };
  K.frame(ctx, P2.x, P2.y, P2.w, P2.h, { corners: COL.green });
  K.panelHead(ctx, P2.x + 20, P2.y + 28, 'LNA SONRASI — KADEME BÜTÇESİ', null, COL.green);
  const rows = [
    ['BPF kaybı', '−1,0 dB', COL.amber],
    ['LNA kazancı', '+20,0 dB', COL.green],
    ['LNA gürültü figürü', '1,0 dB', COL.green],
    ['Zincir gürültü figürü', '≈ 2,0 dB', a],
    ['ADC giriş seviyesi', '−76 → −57 dBm', b],
  ];
  rows.forEach(([l, v, c], i) => {
    const yy = P2.y + 66 + i * 27;
    text(ctx, l, P2.x + 22, yy, { size: 11.8, family: 'body', weight: 500, color: 'rgba(208,224,246,0.66)' });
    text(ctx, v, P2.x + P2.w - 22, yy, { size: 12.2, family: 'mono', weight: 700, color: c, align: 'right' });
    if (i < rows.length - 1) line(ctx, P2.x + 22, yy + 9, P2.x + P2.w - 22, yy + 9, { color: 'rgba(255,255,255,0.05)', lw: 1 });
  });

  // Sağ: fotoğraf + kural kartı
  K.photoPanel(ctx, 'img/history/rtl-sdr.webp', 1038, 500, 236, 218, {
    accent: a, t, badge: 'ÖN UÇ', caption: 'RTL-SDR dongle', credit: 'Foto: Wikimedia Commons · CC BY-SA 4.0', alignY: 0.35,
  });
  const P3 = { x: 1292, y: 500, w: 248, h: 218 };
  K.frame(ctx, P3.x, P3.y, P3.w, P3.h, { corners: b });
  K.panelHead(ctx, P3.x + 18, P3.y + 28, 'ALTIN KURAL', null, b);
  D.paragraph(ctx, 'İlk kademe hem kazandırmalı hem de gürültüyü en az eklemeli. Kayıp LNA’dan önce gelirse zincirin gürültü figürünü doğrudan yükseltir.', P3.x + 18, P3.y + 66, P3.w - 36, { size: 13, color: 'rgba(220,232,247,0.78)', lh: 1.5, maxLines: 6 });
  text(ctx, 'NF_toplam = F1 + (F2−1)/G1 + …', P3.x + 18, P3.y + P3.h - 20, { size: 11.5, family: 'mono', weight: 600, color: a });
}

// ---------- Sahne 2: Karıştırıcı ve LO ----------
function scene2(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Karıştırıcı ve Yerel Osilatör', 'Çarpma, frekansı toplar ve çıkarır; filtre ya da karma işlem seçer.');
  // Üst: RF giriş spektrum paneli (gerçek FFT: 3 karma ton)
  // Örnek: fs = 10 MHz, LO = +1 MHz kabul; karma giriş göreli: görüntü −1 MHz (f=-0.1), istenen +1 MHz (f=+0.1), komşu +2.4 MHz (f=+0.24)
  const N = 256, fs = 10e6, fImg = -0.1, fDes = 0.1, fAdj = 0.24;
  const makeIn = (time) => {
    const iq = new Array(N);
    for (let k = 0; k < N; k++) {
      let re = 0.75 * Math.cos(TAU * fImg * k + 0.4) + 1.0 * Math.cos(TAU * fDes * k + time * 0.5) + 0.5 * Math.cos(TAU * fAdj * k + 1.1);
      let im = 0.75 * Math.sin(TAU * fImg * k + 0.4) + 1.0 * Math.sin(TAU * fDes * k + time * 0.5) + 0.5 * Math.sin(TAU * fAdj * k + 1.1);
      re += DSP.gauss(11 + Math.floor(time * 18) * 1.1 + k * 1.7) * 0.025;
      im += DSP.gauss(41 + Math.floor(time * 18) * 1.1 + k * 2.3) * 0.025;
      iq[k] = [re, im];
    }
    return iq;
  };
  const P = { x: 60, y: 182, w: 550, h: 250 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: a });
  K.panelHead(ctx, P.x + 22, P.y + 30, 'RF GİRİŞİ — f_LO = 0 referansında', 'Karma taban bant: negatif ve pozitif ayrı yönler', a);
  const iqIn = makeIn(t);
  const binsIn = DSP.spectrumDb(iqIn, { fftSize: N, window: 'hann' });
  K.spectrumAxes(ctx, P.x + 50, P.y + 62, P.w - 76, 138, { minDb: -70, maxDb: 6, dbStep: 40, color: a, fLabels: ['−5 MHz', '0 (LO)', '+5 MHz'], yLabel: 'dB' });
  K.spectrumPlot(ctx, P.x + 50, P.y + 62, P.w - 76, 138, binsIn, { minDb: -70, maxDb: 6, color: a, lw: 2.2, glow: 10, fillAlpha: 0.16 });
  // ton etiketleri
  const sx0 = P.x + 50, sw0 = P.w - 76;
  const fx = (f) => sx0 + (f + 0.5) * sw0;
  tag(ctx, fx(fImg), P.y + 92, 'görüntü −1 MHz', { color: COL.coral, bg: 'rgba(255,122,107,0.14)', border: withAlpha(COL.coral, 0.5), size: 10.2, align: 'center' });
  tag(ctx, fx(fDes), P.y + 78, 'istenen +1 MHz', { color: COL.cyan, bg: 'rgba(76,201,240,0.14)', border: withAlpha(COL.cyan, 0.5), size: 10.2, align: 'center' });
  tag(ctx, fx(fAdj), P.y + 92, 'komşu', { color: 'rgba(220,232,247,0.8)', bg: 'rgba(255,255,255,0.08)', border: 'rgba(255,255,255,0.2)', size: 10.2, align: 'center' });

  // Orta: LO + karıştırıcı düğümü
  const M = { x: 620, y: 356, w: 200, h: 200 };
  // dönen fazör halkası
  ctx.save();
  const cx = M.x + M.w / 2, cy = M.y + M.h / 2;
  circle(ctx, cx, cy, 58, { fill: 'rgba(8,14,27,0.9)', stroke: withAlpha(b, 0.5), lw: 2 });
  circle(ctx, cx, cy, 42, { stroke: 'rgba(255,255,255,0.1)', lw: 1 });
  line(ctx, cx - 52, cy, cx + 52, cy, { color: 'rgba(255,255,255,0.14)', lw: 1 });
  line(ctx, cx, cy - 52, cx, cy + 52, { color: 'rgba(255,255,255,0.14)', lw: 1 });
  const ang = TAU * 0.22 * t;
  const tipX = cx + 42 * Math.cos(ang), tipY = cy - 42 * Math.sin(ang);
  line(ctx, cx, cy, tipX, tipY, { color: b, lw: 3 });
  D.glowDot(ctx, tipX, tipY, 5, '#fff', 12, 1);
  text(ctx, 'LO', cx, cy + 78, { size: 12.5, family: 'mono', weight: 700, color: b, align: 'center', ls: 1.2 });
  text(ctx, 'e^(−j2πf_LO t)', cx, cy - 74, { size: 12, family: 'mono', weight: 600, color: b, align: 'center' });
  ctx.restore();
  // girişten karıştırıcıya
  K.flowLine(ctx, P.x + P.w, P.y + 138, cx - 64, cy - 10, { color: a, t, speed: 0.55, dots: 3, size: 3.2, curve: 0.15 });
  text(ctx, '×', cx - 76, cy - 16, { size: 28, family: 'display', weight: 600, color: a, align: 'center' });

  // Üst sağ: karma çıkış spektrumu (gerçek karıştırma)
  const QA = { x: 850, y: 182, w: 690, h: 250 };
  K.frame(ctx, QA.x, QA.y, QA.w, QA.h, { corners: b });
  K.panelHead(ctx, QA.x + 22, QA.y + 30, 'KARMA KARIŞTIRMA ÇIKIŞI', 'İstenen 0’a kayar; görüntü −2 MHz’e, komşu +1.4 MHz’e gider', b);
  // e^{-j2π fDes n} ile karıştır
  const mixedC = DSP.mixFrequency(iqIn, fDes);
  const binsC = DSP.spectrumDb(mixedC, { fftSize: N, window: 'hann' });
  K.spectrumAxes(ctx, QA.x + 50, QA.y + 62, QA.w - 76, 138, { minDb: -70, maxDb: 6, dbStep: 40, color: b, fLabels: ['−5 MHz', '0', '+5 MHz'], yLabel: 'dB' });
  K.spectrumPlot(ctx, QA.x + 50, QA.y + 62, QA.w - 76, 138, binsC, { minDb: -70, maxDb: 6, color: b, lw: 2.2, glow: 10, fillAlpha: 0.16 });
  const fx2 = (f) => QA.x + 50 + (f + 0.5) * (QA.w - 76);
  tag(ctx, fx2(-0.2), QA.y + 86, 'görüntü −2 MHz', { color: COL.coral, bg: 'rgba(255,122,107,0.14)', border: withAlpha(COL.coral, 0.5), size: 10.2, align: 'center' });
  tag(ctx, fx2(0), QA.y + 78, 'istenen 0 (taban bant)', { color: COL.cyan, bg: 'rgba(76,201,240,0.14)', border: withAlpha(COL.cyan, 0.5), size: 10.2, align: 'center' });
  tag(ctx, fx2(0.14), QA.y + 104, 'komşu', { color: 'rgba(220,232,247,0.8)', bg: 'rgba(255,255,255,0.08)', border: 'rgba(255,255,255,0.2)', size: 10.2, align: 'center' });
  K.flowLine(ctx, M.x + M.w + 6, cy - 10, QA.x, QA.y + 138, { color: b, t, speed: 0.6, dots: 3, size: 3.2 });

  // Alt: gerçek karıştırma (yalnızca gerçek) karşılaştırması
  const R = { x: 60, y: 470, w: 690, h: 246 };
  K.frame(ctx, R.x, R.y, R.w, R.h, { corners: COL.amber });
  K.panelHead(ctx, R.x + 22, R.y + 30, 'GERÇEK KARIŞTIRMA — AYNA İKİZİ', 'Re{ } alınınca +1 ve −1 MHz aynı +1 MHz’e katlanır', COL.amber);
  // gerçek sinyal: 2cos(2πfDes n) + 2cos(2πfImg n) → cos(fDes) ile çarp
  const realIn = new Array(N);
  for (let k = 0; k < N; k++) realIn[k] = [iqIn[k][0], 0];
  // gerçek sinyal iqi: x(t) = Re{ z(t) } → spektrum simetrik olur
  const realMix = new Array(N);
  for (let k = 0; k < N; k++) {
    const v = realIn[k][0] * Math.cos(TAU * fDes * k);
    realMix[k] = [v, 0];
  }
  const binsR = DSP.spectrumDb(realMix, { fftSize: N, window: 'hann', scale: 2 });
  K.spectrumAxes(ctx, R.x + 46, R.y + 64, R.w - 72, 132, { minDb: -70, maxDb: 6, dbStep: 40, color: COL.amber, fLabels: ['−fs/2', '0', '+fs/2'], yLabel: 'dB' });
  K.spectrumPlot(ctx, R.x + 46, R.y + 64, R.w - 72, 132, binsR, { minDb: -70, maxDb: 6, color: COL.amber, lw: 2, glow: 8, fillAlpha: 0.14 });
  text(ctx, 'Görüntü ve istenen aynı IF’e biner: önce görüntü filtresi, ya da karma (I/Q) karıştırma şart.', R.x + 22, R.y + R.h - 16, { size: 12, family: 'body', color: 'rgba(220,232,247,0.75)' });

  // Alt sağ: kavram kartları
  const cards = [
    ['SIFIR-IF (homodin)', 'LO = istenen frekans; sinyal doğrudan tabana iner. DC lekesi ve IQ dengesizliğine dikkat.', a],
    ['SÜPERHETERODİN', 'LO sabit bir ara frekansa kaydırır; kanal seçimi IF filtresinde yapılır.', b],
    ['KARMA KARIŞTIRMA', 'e^(−j2πf₀t) ile çarpma spektrumu aynasız kaydırır: negatif frekanslar da ayrı birer kanaldır.', COL.green],
  ];
  cards.forEach(([tt, ss, c], i) => {
    const x = 780 + (i % 2) * 384, yy = 470 + Math.floor(i / 2) * 128, w = i === 2 ? 764 : 368, hh = i === 2 ? 112 : 118;
    roundRect(ctx, x, yy, w, hh, 16);
    ctx.fillStyle = 'rgba(8,14,27,0.72)'; ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.26); ctx.lineWidth = 1.2; ctx.stroke();
    D.roundRect(ctx, x + 16, yy + 18, 3, 22, 1.5); ctx.fillStyle = c; ctx.fill();
    text(ctx, tt, x + 28, yy + 34, { size: 14.5, family: 'mono', weight: 700, color: c, ls: 0.6 });
    D.paragraph(ctx, ss, x + 16, yy + 60, w - 32, { size: 12, color: 'rgba(212,226,245,0.72)', lh: 1.45, maxLines: 3 });
  });
}

// ---------- Sahne 3: ADC ----------
function scene3(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'ADC: Analogu Sayıya Çevirmek', 'Bit derinliği dinamik aralığı, örnek hızı genişliği belirler.');
  // Sol: merdiven görseli, bit sayısı 3 → 8 → 12 arasında döner
  const P = { x: 60, y: 186, w: 760, h: 500 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: a });
  K.panelHead(ctx, P.x + 24, P.y + 32, 'KUANTİZASYON — ANALOG GİRİŞ → SAYISAL BASAMAK', null, a);
  const cyc = mod(t / 6, 1);
  const bitRaw = cyc < 0.34 ? lerp(3, 5, cyc / 0.34) : cyc < 0.67 ? lerp(6, 8, (cyc - 0.34) / 0.33) : lerp(9, 12, (cyc - 0.67) / 0.33);
  const bits = Math.max(3, Math.round(bitRaw));
  const levels = Math.pow(2, bits);
  const gx = P.x + 60, gy = P.y + 92, gw = P.w - 110, gh = 250;
  // ızgara
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 1;
  for (let i = 1; i < 8; i++) { const xx = gx + (gw * i) / 8; ctx.beginPath(); ctx.moveTo(xx, gy); ctx.lineTo(xx, gy + gh); ctx.stroke(); }
  for (let i = 1; i < 4; i++) { const yy = gy + (gh * i) / 4; ctx.beginPath(); ctx.moveTo(gx, yy); ctx.lineTo(gx + gw, yy); ctx.stroke(); }
  ctx.restore();
  line(ctx, gx, gy + gh / 2, gx + gw, gy + gh / 2, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
  // analog sinüs
  const sig = (uu) => Math.sin(TAU * 1.25 * uu + t * 0.5) * 0.82 + 0.14 * Math.sin(TAU * 3.1 * uu);
  // kuantize merdiven
  const quant = (v) => Math.round(((v + 1) / 2) * (levels - 1)) / (levels - 1) * 2 - 1;
  ctx.save();
  ctx.beginPath();
  const steps = 180;
  for (let i = 0; i <= steps; i++) {
    const uu = i / steps; const xx = gx + gw * uu; const q = quant(sig(uu));
    const yy = gy + gh / 2 - q * (gh / 2 - 18);
    if (i === 0) ctx.moveTo(xx, yy); else {
      const prev = quant(sig((i - 0.5) / steps));
      ctx.lineTo(xx - gw / steps / 2, gy + gh / 2 - prev * (gh / 2 - 18));
      ctx.lineTo(xx - gw / steps / 2, yy); ctx.lineTo(xx, yy);
    }
  }
  ctx.strokeStyle = a; ctx.lineWidth = 2.4; ctx.shadowColor = a; ctx.shadowBlur = 10; ctx.stroke();
  ctx.restore();
  // analog overlay
  K.tracePlot(ctx, gx, gy, gw, gh, (uu) => sig(uu) * 0.86, { color: 'rgba(255,255,255,0.28)', lw: 1.6, fill: false, axes: false, zeroLine: false, samples: 220 });
  text(ctx, 'analog giriş', gx + 6, gy + 18, { size: 10.5, family: 'mono', color: 'rgba(208,224,246,0.55)' });
  text(ctx, `kuantize çıkış — ${levels} basamak`, gx + gw - 6, gy + 18, { size: 10.5, family: 'mono', weight: 700, color: a, align: 'right' });
  // alt okumalar
  const snrIdeal = 6.02 * bits + 1.76;
  const ro = [
    ['BİT DERİNLİĞİ', `${bits} bit`, a],
    ['BASAMAK SAYISI', `${levels}`, b],
    ['İDEAL SQNR', `${K.fmt(snrIdeal, 1)} dB`, COL.green],
    ['LSB ARALIĞI', `1 / ${levels}`, COL.amber],
  ];
  ro.forEach(([l, v, c], i) => K.readout(ctx, P.x + 24 + i * 180, P.y + 372, 168, 62, l, v, { color: c }));
  // dinamik aralık çubuğu
  K.meter(ctx, P.x + 24, P.y + 460, P.w - 48, 6, clamp((bits - 2) / 12, 0, 1), { color: a });
  text(ctx, 'SNR ≈ 6,02·N + 1,76 dB — her ek bit ≈ 6 dB dinamik aralık', P.x + 24, P.y + 486, { size: 12, family: 'mono', weight: 600, color: 'rgba(220,232,247,0.75)' });

  // Sağ: donanım tablosu + fotoğraf
  const T = { x: 850, y: 186, w: 690, h: 368 };
  K.frame(ctx, T.x, T.y, T.w, T.h, { corners: b });
  K.panelHead(ctx, T.x + 22, T.y + 30, 'SDR KARTLARI — TİPİK DEĞERLER', null, b);
  const rows = [
    ['RTL-SDR (R820T2)', '8 bit', '2,4 MS/s', '24–1766 MHz', 'RX'],
    ['HackRF One', '8 bit', '20 MS/s', '1 MHz–6 GHz', 'RX/TX'],
    ['USRP B210', '12 bit', '61,44 MS/s', '70 MHz–6 GHz', '2×2 RX/TX'],
    ['ADALM-PLUTO', '12 bit', '61,44 MS/s', '325–3800 MHz', 'RX/TX'],
  ];
  const cols = [22, 246, 338, 458, 598];
  ['KART', 'ADC', 'ÖRNEK/S', 'FREKANS', 'KİP'].forEach((hd, i) => text(ctx, hd, T.x + cols[i], T.y + 70, { size: 9.8, family: 'mono', weight: 700, color: 'rgba(208,224,246,0.48)', ls: 0.9 }));
  rows.forEach((r, ri) => {
    const yy = T.y + 96 + ri * 58;
    const on = Math.floor(t * 0.5) % rows.length === ri;
    roundRect(ctx, T.x + 14, yy - 20, T.w - 28, 46, 10);
    ctx.fillStyle = on ? withAlpha(b, 0.13) : 'rgba(255,255,255,0.025)'; ctx.fill();
    if (on) { ctx.strokeStyle = withAlpha(b, 0.45); ctx.lineWidth = 1.2; ctx.stroke(); }
    r.forEach((v, ci) => text(ctx, v, T.x + cols[ci], yy + 6, { size: ci === 0 ? 13.6 : 12.4, family: ci === 0 ? 'display' : 'mono', weight: ci === 0 ? 600 : 500, color: ci === 0 ? '#f4f8fd' : ci === 1 ? (r[1].startsWith('12') ? COL.green : COL.amber) : 'rgba(220,232,247,0.76)' }));
  });
  text(ctx, 'Örnek değerler üretici veri sayfalarından; gerçek hız USB/host ve sürüme bağlıdır.', T.x + 22, T.y + T.h - 14, { size: 10.5, family: 'mono', color: 'rgba(208,224,246,0.48)' });

  // Alt sağ: fotoğraf + bit derinliği karşılaştırma
  K.photoPanel(ctx, 'img/history/limesdr.webp', 850, 572, 300, 170, {
    accent: a, t, badge: 'GENİŞ BANT SDR', caption: 'LimeSDR', credit: 'Foto: Adam Greig · CC BY-SA 2.0', alignY: 0.35,
  });
  const N2 = { x: 1166, y: 572, w: 374, h: 170 };
  K.frame(ctx, N2.x, N2.y, N2.w, N2.h, { corners: COL.amber });
  K.panelHead(ctx, N2.x + 18, N2.y + 28, '8 BİT vs 12 BİT', null, COL.amber);
  text(ctx, '8 bit', N2.x + 18, N2.y + 64, { size: 12, family: 'mono', weight: 700, color: COL.amber });
  K.meter(ctx, N2.x + 18, N2.y + 74, N2.w - 36, 9, 0.44, { color: COL.amber });
  text(ctx, '~50 dB SQNR · zayıf sinyaller basamaklar arasında kaybolabilir', N2.x + 18, N2.y + 102, { size: 10.8, fontFamily: 'body', color: 'rgba(208,224,246,0.6)' });
  text(ctx, '12 bit', N2.x + 18, N2.y + 126, { size: 12, family: 'mono', weight: 700, color: COL.green });
  K.meter(ctx, N2.x + 18, N2.y + 136, N2.w - 36, 9, 0.74, { color: COL.green });
  text(ctx, '~74 dB SQNR · 16 kat daha küçük sinyalleri görür', N2.x + 18, N2.y + 162, { size: 10.8, family: 'body', color: 'rgba(208,224,246,0.6)' });
}

// ---------- Sahne 4: Örnek Akışı ve Veri Yolu ----------
function scene4(E) {
  const { ctx, t, accent: a, accent2: b, u } = E;
  HDR(E, 'Örnek Akışı ve Veri Yolu', 'IQ örneklerini kaybetmeden bilgisayara yetiştirmek.');
  // Üst: veri yolu görseli
  const P = { x: 60, y: 186, w: 1480, h: 206 };
  K.frame(ctx, P.x, P.y, P.w, P.h, { corners: a });
  K.panelHead(ctx, P.x + 24, P.y + 30, 'USB / GIGABIT ETHERNET ÖRNEK AKIŞI', null, a);
  K.block(ctx, P.x + 26, P.y + 62, 180, 86, { title: 'SDR KARTI', sub: 'ADC → IQ örnek', color: COL.amber, t });
  K.block(ctx, P.x + 1180, P.y + 62, 270, 86, { title: 'BİLGİSAYAR', sub: 'DDC · FFT · demod', color: b, t });
  // boru hattı
  const pipeX = P.x + 226, pipeW = 934, pipeY = P.y + 86, pipeH = 38;
  roundRect(ctx, pipeX, pipeY, pipeW, pipeH, 19);
  ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fill();
  ctx.strokeStyle = withAlpha(a, 0.3); ctx.lineWidth = 1.3; ctx.stroke();
  // paketler (8 bit çiftleri / 16 bit çiftleri)
  const nPk = 26;
  for (let i = 0; i < nPk; i++) {
    const s = mod(t * 0.26 + i / nPk, 1);
    const px = pipeX + 14 + s * (pipeW - 28);
    const fade = Math.min(1, s * 10, (1 - s) * 10);
    const col = i % 3 === 0 ? b : a;
    roundRect(ctx, px - 12, pipeY + 9, 24, 20, 5);
    ctx.fillStyle = withAlpha(col, 0.65 * fade); ctx.fill();
    text(ctx, 'IQ', px, pipeY + 23.5, { size: 9.2, family: 'mono', weight: 700, color: '#04101c', align: 'center', alpha: fade });
  }
  text(ctx, 'örnekler kaybolmadan akar →  ', pipeX + 12, pipeY - 10, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(208,224,246,0.55)' });
  text(ctx, '  → arabellek + zaman damgası', pipeX + pipeW - 12, pipeY + pipeH + 22, { size: 10.5, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'right' });
  // akış hızı etiketi
  text(ctx, '2,4 MS/s × 16 bit = 38,4 Mbit/s', P.x + P.w - 24, P.y + 32, { size: 12, family: 'mono', weight: 700, color: COL.green, align: 'right' });

  // Sol alt: format hesaplayıcı
  const F = { x: 60, y: 412, w: 760, h: 322 };
  K.frame(ctx, F.x, F.y, F.w, F.h, { corners: b });
  K.panelHead(ctx, F.x + 24, F.y + 30, 'FORMAT SEÇİMİ — ÖRNEK BAŞINA BAYT', 'Aynı bant, farklı dosya boyu ve veri yolu yükü', b);
  const formats = [
    { name: 'uint8 karma', b: 2, col: COL.green },
    { name: 'int16 karma', b: 4, col: COL.cyan },
    { name: 'complex float32', b: 8, col: COL.violet },
  ];
  const rates = [2.4e6, 20e6];
  // sütun başlıkları
  text(ctx, 'FORMAT', F.x + 24, F.y + 86, { size: 9.8, family: 'mono', weight: 700, color: 'rgba(208,224,246,0.48)', ls: 0.8 });
  text(ctx, '2,4 MS/s', F.x + 360, F.y + 86, { size: 9.8, family: 'mono', weight: 700, color: 'rgba(208,224,246,0.48)', align: 'right' });
  text(ctx, '20 MS/s', F.x + 480, F.y + 86, { size: 9.8, family: 'mono', weight: 700, color: 'rgba(208,224,246,0.48)', align: 'right' });
  text(ctx, '10 sn kayıt (2,4 MS/s)', F.x + 736, F.y + 86, { size: 9.8, family: 'mono', weight: 700, color: 'rgba(208,224,246,0.48)', align: 'right' });
  formats.forEach((fm, i) => {
    const yy = F.y + 106 + i * 56;
    roundRect(ctx, F.x + 18, yy, F.w - 36, 46, 11);
    ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill();
    D.roundRect(ctx, F.x + 26, yy + 12, 3, 22, 1.5); ctx.fillStyle = fm.col; ctx.fill();
    text(ctx, fm.name, F.x + 40, yy + 29, { size: 14, family: 'mono', weight: 700, color: '#f4f8fd' });
    text(ctx, `${fm.b} B/örnek`, F.x + 280, yy + 29, { size: 11.2, family: 'mono', color: 'rgba(208,224,246,0.52)', align: 'right' });
    const r24 = 2.4e6 * fm.b * 8 / 1e6, r20 = 20e6 * fm.b * 8 / 1e6;
    text(ctx, `${K.fmt(r24, 1)} Mbit/s`, F.x + 360, yy + 29, { size: 12.6, family: 'mono', weight: 700, color: r24 > 320 ? COL.coral : COL.green, align: 'right' });
    text(ctx, `${K.fmt(r20, 0)} Mbit/s`, F.x + 480, yy + 29, { size: 12.6, family: 'mono', weight: 700, color: r20 > 320 ? COL.coral : COL.green, align: 'right' });
    const mb10 = 2.4e6 * fm.b * 10 / 1e6;
    text(ctx, `${K.fmt(mb10, 0)} MB`, F.x + 736, yy + 29, { size: 12.6, family: 'mono', weight: 700, color: b, align: 'right' });
  });
  // USB 2 bütçe çizgisi
  const barY = F.y + 286;
  text(ctx, 'USB 2.0 pratik bütçesi ≈ 320 Mbit/s (teorik 480)', F.x + 24, barY - 8, { size: 10.5, family: 'mono', color: 'rgba(208,224,246,0.55)' });
  const maxR = 20e6 * 8 * 8 / 1e6; // 1280 Mbit/s cf32 20MS/s
  K.meter(ctx, F.x + 24, barY + 2, F.w - 48, 8, 320 / maxR, { color: COL.amber });
  text(ctx, '↑ yeşil: sığar · kırmızı: bütçe aşılır → USB 3 / Gigabit Ethernet', F.x + F.w - 24, barY + 28, { size: 10.5, family: 'mono', color: 'rgba(208,224,246,0.52)', align: 'right' });

  // Sağ alt: fotoğraf + kütüphane kartları
  K.photoPanel(ctx, 'img/history/hackrf.webp', 850, 412, 330, 190, {
    accent: a, t, badge: 'AÇIK DONANIM', caption: 'HackRF One', credit: 'Foto: wdwd · CC BY-SA 4.0', alignY: 0.4,
  });
  const L = { x: 1198, y: 412, w: 342, h: 190 };
  K.frame(ctx, L.x, L.y, L.w, L.h, { corners: COL.green });
  K.panelHead(ctx, L.x + 18, L.y + 28, 'ORTAK ARAYÜZLER', null, COL.green);
  const libs = [['librtlsdr', 'RTL-SDR'], ['libhackrf', 'HackRF'], ['UHD', 'USRP / Ettus'], ['SoapySDR', 'ortak sarmalayıcı']];
  libs.forEach(([l, s], i) => {
    const yy = L.y + 62 + i * 30;
    text(ctx, l, L.x + 18, yy, { size: 12.5, family: 'mono', weight: 700, color: a });
    text(ctx, s, L.x + L.w - 18, yy, { size: 11.2, family: 'mono', color: 'rgba(208,224,246,0.55)', align: 'right' });
  });
  K.frame(ctx, 850, 616, 690, 118, { corners: b });
  K.panelHead(ctx, 872, 642, 'NEDEN HAM IQ KAYDI?', null, b);
  D.paragraph(ctx, 'Kayıt, bir radyo bandının zaman içindeki en eksiksiz fotoğrafıdır. Örnek hızı ve merkez frekansıyla birlikte saklanan dosya, aynı algoritmaları birebir aynı veri üzerinde tekrar sınamayı sağlar.', 872, 668, 646, { size: 12.4, color: 'rgba(220,232,247,0.74)', lh: 1.48, maxLines: 3 });
}

export function renderCh01(E) {
  E.backdrop();
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
