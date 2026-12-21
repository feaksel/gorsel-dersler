// Bölüm 05 — Zamanlayıcılar: PWM, Capture, Encoder (5 sahne)
import * as D from '../engine/draw.js';
import * as X from '../engine/embed.js';

const { TAU, clamp, lerp, prog, appear, withAlpha, mod, text, tag, panel, line, circle, arrow, roundRect, paragraph } = D;
const ease = D.ease;
const { C, ep, pTitle, panelCard, rr, flowLine, flowDots, pulseRings, bitsRow, registerBox, chip, scope, digitalLane, stackWords, flowNode, statCard, progressBar, motor, encoderDisc, led } = X;

// ===========================================================================
// SAHNE 1 — Donanım Zamanlayıcı: Sayacın Anatomisi
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Donanım Zamanlayıcı: Sayacın Anatomisi', 'PSC, CNT, ARR ve CCR: 180 MHz → ÷9 → 1 MHz → 1000 say → 20 kHz PWM.', { leadWidth: 520 });

  // Üst: blok diyagram
  panelCard(ctx, 60, 165, 1480, 300, { accent: a });
  pTitle(ctx, 84, 197, 'TIM1 · GELİŞMİŞ ZAMANLAYICI (APB2 · 180 MHz)', a);
  const count = Math.floor(mod(t * 1000, 1000));
  flowNode(ctx, 170, 300, 170, 64, 'TIM1 CLK', '180 MHz', { color: b, active: true, t, size: 14 });
  flowNode(ctx, 410, 300, 160, 64, 'PSC', '÷ (8+1) = 9', { color: C.sky, active: false, t, size: 14 });
  flowNode(ctx, 660, 300, 190, 86, 'CNT', `${count} / 999`, { color: a, active: true, t, size: 17 });
  flowNode(ctx, 920, 300, 170, 64, 'ARR', '999 → UEV', { color: C.violet, active: Math.sin(t * 3) > 0.7, t, size: 14 });
  flowNode(ctx, 1170, 300, 170, 64, 'UIF / DIER', 'güncelleme', { color: C.green, active: false, t, size: 13 });
  flowNode(ctx, 1400, 300, 160, 64, 'PWM çıkış', 'CH1 · PA8', { color: C.amber, active: Math.sin(t * 3) > 0, t, size: 13 });
  // Bağlantılar
  [[256, 410, b], [490, 565, C.sky], [755, 835, a], [1005, 1085, C.violet], [1255, 1320, C.green], [1480, 1480, C.amber]].forEach(([x1, x2], i) => {
    if (x1 < x2) {
      arrow(ctx, x1, 300, x2 - 2, 300, { color: 'rgba(210,226,248,0.5)', lw: 2.2, head: 8 });
      flowDots(ctx, (s) => [lerp(x1, x2, s), 300], t, { count: 2, speed: 0.5, color: [b, C.sky, a, C.violet, C.green][i] || a, size: 3.4, offset: i * 0.17 });
    }
  });
  // Sayaç çubuğu
  const frac = (mod(t * 1000, 1000)) / 1000;
  progressBar(ctx, 565, 362, 190, 10, frac, { color: a, label: 'CNT → ARR', right: `${Math.round(frac * 100)}%` });
  // Clock ve çıkış dalgaları
  digitalLane(ctx, 100, 410, 260, 32, (s, tt) => (Math.sin(TAU * (s * 12 - tt * 2.4)) > 0 ? 1 : 0), { color: b, label: 'CLK', labelW: 42, t });
  digitalLane(ctx, 1240, 410, 270, 32, (s, tt) => (mod(s * 3 - tt * 0.5, 1) < 0.3 ? 1 : 0), { color: C.amber, label: 'CH1', labelW: 42, t });
  text(ctx, 'her ARR eşleşmesinde sayaç sıfırlanır, UIF yükselir ve gölge kayıtlar yüklenir', 584, 446, { size: 11.5, family: 'mono', color: 'rgba(206,222,246,0.62)' });

  // Orta: kayıtlar
  registerBox(ctx, 60, 485, 480, {
    name: 'TIM1_PSC', addr: '0x4001 0028', accent: C.sky, highlight: 'PSC', t,
    fields: [{ name: 'PSC[15:0]', bits: 16, color: C.sky, bitsText: '8' }, { name: 'reserved', bits: 16, color: 'rgba(150,170,198,0.55)' }],
    note: 'bölme = PSC + 1 = 9 → 20 MHz sayım saati',
  });
  registerBox(ctx, 560, 485, 480, {
    name: 'TIM1_ARR', addr: '0x4001 002C', accent: a, highlight: 'ARR', t,
    fields: [{ name: 'ARR[15:0]', bits: 16, color: a, bitsText: '999' }, { name: 'reserved', bits: 16, color: 'rgba(150,170,198,0.55)' }],
    note: 'periyot = ARR + 1 = 1000 sayım → 20 kHz',
  });
  registerBox(ctx, 1060, 485, 480, {
    name: 'TIM1_CCR1', addr: '0x4001 0034', accent: C.amber, highlight: 'CCR1', t,
    fields: [{ name: 'CCR1[15:0]', bits: 16, color: C.amber, bitsText: '300' }, { name: 'reserved', bits: 16, color: 'rgba(150,170,198,0.55)' }],
    note: 'duty = CCR / (ARR+1) = 300 / 1000 = %30',
  });

  // Alt: formül
  panelCard(ctx, 60, 620, 1480, 128, { accent: C.green });
  pTitle(ctx, 84, 650, 'FORMÜL', C.green);
  text(ctx, 'f_PWM = 180 MHz / ((8 + 1) × (999 + 1)) = 20 000 Hz', 84, 694, { size: 23, family: 'mono', weight: 700, color: '#f6f9fe' });
  text(ctx, 'çözünürlük: 1 / 1000 = %0,1', 1516, 694, { size: 14, family: 'mono', weight: 600, color: C.green, align: 'right' });
  text(ctx, 'zamanlayıcı saati APB bölücüsü > 1 iken PCLK’nin iki katıdır: APB2 90 MHz → TIM1 180 MHz', 84, 724, { size: 11.8, family: 'mono', color: 'rgba(206,222,246,0.62)' });
}

// ===========================================================================
// SAHNE 2 — PWM: Ortalama Gerilimle Güç Kontrolü
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('PWM: Ortalama Gerilimle Güç Kontrolü', 'Duty = CCR / (ARR+1); 3,3 V’de %30 duty ≈ 0,99 V ortalama. Ölü zaman BDTR.DTG ile eklenir.', { leadWidth: 520 });

  // Sol: PWM osiloskop
  panelCard(ctx, 60, 165, 800, 340, { accent: a });
  pTitle(ctx, 84, 197, 'PWM ÇIKIŞI · 20 kHz · 3,3 V', a);
  const duty = 0.3 + 0.22 * Math.sin(t * 0.5);
  scope(ctx, 84, 212, 752, 212, [
    { fn: (s, tt) => (mod(s * 4 - tt * 0.15, 1) < duty ? 0.78 : -0.78), color: a, lw: 2.8, glow: 10 },
    { fn: () => 0.78 - (0.78 + 0.78) * duty, color: b, lw: 2, dash: [6, 5] },
  ], { accent: a, label: null, gridX: 10, gridY: 4, t });
  text(ctx, 'yüksek = 3,3 V', 100, 438, { size: 10.5, family: 'mono', color: withAlpha(a, 0.8) });
  text(ctx, 'ortalama (kesikli)', 100, 460, { size: 10.5, family: 'mono', color: withAlpha(b, 0.86) });
  const dutyPct = (duty * 100).toFixed(1).replace('.', ',');
  const vAvg = (duty * 3.3).toFixed(2).replace('.', ',');
  text(ctx, `duty %${dutyPct}`, 100, 492, { size: 15, family: 'mono', weight: 700, color: a });
  text(ctx, `V_ort = ${vAvg} V`, 836, 492, { size: 15, family: 'mono', weight: 700, color: b, align: 'right' });

  // Sağ: kayıtlar
  registerBox(ctx, 880, 165, 660, {
    name: 'TIM1_CCMR1', addr: '0x4001 0018', accent: C.violet, highlight: 'OC1M', t, fieldH: 42, titleH: 30,
    fields: [
      { name: 'CC1S', bits: 2, color: C.sky, bitsText: '00' },
      { name: 'OC1PE', bits: 1, color: C.green, bitsText: '1' },
      { name: 'OC1M', bits: 3, color: C.violet, bitsText: '110' },
      { name: 'OC1CE', bits: 1, color: C.violet },
      { name: 'res', bits: 3, color: 'rgba(150,170,198,0.5)' },
      { name: 'CC2S', bits: 2, color: 'rgba(180,200,228,0.7)' },
      { name: 'reserved', bits: 20, color: 'rgba(150,170,198,0.5)' },
    ],
    note: 'OC1M = 110 → PWM kipi 1 · OC1PE = 1 preload (güncellemede devreye girer)',
  });
  registerBox(ctx, 880, 292, 660, {
    name: 'TIM1_CCER', addr: '0x4001 0020', accent: C.green, highlight: 'CC1E', t, fieldH: 38, titleH: 28,
    fields: [
      { name: 'CC1E', bits: 1, color: C.green, bitsText: '1' },
      { name: 'CC1P', bits: 1, color: C.sky, bitsText: '0' },
      { name: 'res', bits: 30, color: 'rgba(150,170,198,0.5)' },
    ],
    note: 'CC1E = 1 çıkışı etkinleştirir · CC1P = 0 aktif yüksek kutup',
  });
  registerBox(ctx, 880, 408, 660, {
    name: 'TIM1_BDTR', addr: '0x4001 0044', accent: C.amber, highlight: 'DTG', t, fieldH: 38, titleH: 28,
    fields: [
      { name: 'DTG', bits: 8, color: C.amber, bitsText: '0x54' },
      { name: 'res', bits: 6, color: 'rgba(150,170,198,0.5)' },
      { name: 'MOE', bits: 1, color: C.green, bitsText: '1' },
      { name: 'reserved', bits: 17, color: 'rgba(150,170,198,0.5)' },
    ],
    note: 'ölü zaman: üst/alt anahtarın aynı anda iletime girmesini engeller (shoot-through)',
  });

  // Alt sol: motor & LED
  panelCard(ctx, 60, 525, 720, 222, { accent: C.green });
  pTitle(ctx, 84, 557, 'ORTALAMA GERİLİM → HIZ & PARLAKLIK', C.green);
  led(ctx, 160, 650, 36, clamp(duty * 1.2, 0, 1), C.amber, { label: 'LED · parlaklık ∝ duty', alpha: 1 });
  motor(ctx, 360, 646, 52, t * (3 + duty * 8), { color: a });
  text(ctx, `motor ≈ ${Math.round(duty * 3000)} RPM`, 360, 726, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(a, 0.9), align: 'center' });
  rs(ctx, 460, 600, 290, 110, duty, vAvg, a, b);

  // Alt sağ: tablo
  panelCard(ctx, 800, 525, 740, 222, { accent: b });
  pTitle(ctx, 824, 557, 'CCR → DUTY → ORTALAMA GERİLİM', b);
  const rows = [[0, 0], [150, 15], [300, 30], [450, 45], [600, 60], [999, 99.9]];
  const cur = Math.round(clamp(duty, 0, 1) * 1000);
  const bars = rows.map((r, i) => {
    const yy = 588 + i * 25;
    const active = Math.abs(r[0] - cur) < 90;
    text(ctx, `CCR ${String(r[0]).padStart(3, ' ')}`, 824, yy + 5, { size: 10.2, family: 'mono', weight: 600, color: active ? '#fff' : 'rgba(206,222,246,0.64)' });
    rr(ctx, 902, yy - 6, 420, 11, 5, 'rgba(255,255,255,0.065)');
    rr(ctx, 902, yy - 6, 420 * (r[1] / 100), 11, 5, withAlpha(active ? a : b, active ? 0.9 : 0.45));
    text(ctx, `%${String(r[1]).replace('.', ',').padEnd(4, ' ')}`, 1332, yy + 5, { size: 10.2, family: 'mono', weight: 600, color: 'rgba(214,228,248,0.75)' });
    text(ctx, `${(r[1] * 0.033).toFixed(2).replace('.', ',')} V`, 1516, yy + 5, { size: 10.2, family: 'mono', weight: 700, color: active ? b : withAlpha(b, 0.7), align: 'right' });
  });
  text(ctx, 'CCR > ARR → %100 doygunluk (999 yazmak %99,9 verir)', 824, 738, { size: 10.5, family: 'mono', color: 'rgba(206,222,246,0.55)' });
}

function rs(ctx, x, y, w, h, duty, vAvg, a, b) {
  rr(ctx, x, y, w, h, 12, 'rgba(255,255,255,0.03)', withAlpha(b, 0.24), 1.1);
  text(ctx, 'V_ort = D × V_DD', x + 14, y + 26, { size: 11.5, family: 'mono', weight: 700, color: b });
  text(ctx, `${(duty * 100).toFixed(0)}% × 3,3 V = ${vAvg} V`, x + 14, y + 56, { size: 14, family: 'mono', weight: 700, color: '#f5f8fd' });
  text(ctx, 'anahtarlama frekansı mekanik ataletten yüksek', x + 14, y + 86, { size: 10.2, family: 'mono', color: 'rgba(206,222,246,0.58)' });
}

// ===========================================================================
// SAHNE 3 — Input Capture: Darbe Genişliği ve Frekans Ölçümü
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Input Capture: Darbe Genişliği ve Frekans Ölçümü', 'Kenar geldiğinde CNT, CCR’ye kopyalanır: 20 ms periyot, 1,5 ms darbe → %7,5 duty.', { leadWidth: 540 });

  // Sol: sinyal ve yakalama
  panelCard(ctx, 60, 165, 900, 340, { accent: a });
  pTitle(ctx, 84, 197, 'SERVO PWM GİRİŞİ · 50 Hz', a);
  // 2.5 periyotluk dalga
  const period = 0.4; // ekranın 0.4'ü bir periyot
  digitalLane(ctx, 96, 240, 832, 70, (s, tt) => {
    const ph = mod(s / period - tt * 0.085, 1);
    return ph < 0.075 ? 1 : 0;
  }, { color: C.green, label: 'TI1', labelW: 44, t, lw: 2.8 });
  // hareketli yakalama vurgusu
  const bandX = 96 + 44 + mod(t * 0.14, 1) * (832 - 44);
  const bd = ctx.createLinearGradient(bandX - 30, 0, bandX + 30, 0);
  bd.addColorStop(0, withAlpha(a, 0)); bd.addColorStop(0.5, withAlpha(a, 0.16)); bd.addColorStop(1, withAlpha(a, 0));
  ctx.fillStyle = bd; ctx.fillRect(bandX - 30, 226, 60, 110);
  line(ctx, bandX, 226, bandX, 336, { color: withAlpha(a, 0.8), lw: 1.6, dash: [4, 4] });
  pulseRings(ctx, bandX, 282, 5, t, C.green, { count: 2, grow: 22, alpha: 0.35, lw: 1.4 });
  // Kenar işaretçileri
  [0.02, 0.42, 0.82].forEach((sx, i) => {
    const xx = 96 + 44 + (832 - 44) * sx;
    line(ctx, xx, 226, xx, 330, { color: withAlpha(a, 0.7), lw: 1.5, dash: [4, 5] });
    text(ctx, i === 0 ? 'CCR2 = 1.5 ms' : 'CCR1 = 20 ms', xx + 6, 352 - i * 18, { size: 10.8, family: 'mono', weight: 700, color: i === 0 ? b : a });
  });
  const xx0 = 96 + 44 + (832 - 44) * 0.02, xx1 = 96 + 44 + (832 - 44) * 0.42;
  line(ctx, xx0, 320, xx1, 320, { color: C.amber, lw: 2 });
  line(ctx, xx0, 314, xx0, 326, { color: C.amber, lw: 2 });
  line(ctx, xx1, 314, xx1, 326, { color: C.amber, lw: 2 });
  text(ctx, 'periyot T = 20,00 ms', (xx0 + xx1) / 2, 340, { size: 11.5, family: 'mono', weight: 700, color: C.amber, align: 'center' });
  // Açıklama
  text(ctx, 'Yükselen kenar: CNT → CCR1 ve sayaç sıfırlanır', 96, 392, { size: 11.5, family: 'mono', weight: 600, color: a });
  text(ctx, 'Düşen kenar: CNT → CCR2 (darbe genişliği)', 96, 418, { size: 11.5, family: 'mono', weight: 600, color: b });
  text(ctx, 'Çözünürlük: 1 / 180 MHz = 5,56 ns', 96, 452, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(C.green, 0.9) });
  text(ctx, 'Girdi süzgeci IC1F kısa parazitleri eler', 96, 478, { size: 11, family: 'mono', color: 'rgba(206,222,246,0.58)' });

  // Sağ: servo & register
  panelCard(ctx, 980, 165, 560, 340, { accent: b });
  pTitle(ctx, 1004, 197, 'SERVO AÇISI VE ÖLÇÜM', b);
  // servo çizimi
  const pulseW = 1.5 + 0.5 * Math.sin(t * 0.7); // 1.0–2.0 ms
  const ang = lerp(-0.9, 0.9, (pulseW - 1.0) / 1.0);
  ctx.save(); ctx.translate(1130, 330);
  circle(ctx, 0, 0, 64, { fill: 'rgba(10,17,30,0.9)', stroke: withAlpha(b, 0.5), lw: 2 });
  circle(ctx, 0, 0, 46, { stroke: withAlpha(b, 0.18), lw: 1.2 });
  ctx.save(); ctx.rotate(ang);
  rr(ctx, -9, -86, 18, 86, 7, withAlpha(a, 0.75), withAlpha('#fff', 0.35), 1.2);
  circle(ctx, 0, 0, 13, { fill: '#0d1628', stroke: withAlpha(b, 0.8), lw: 2 });
  ctx.restore();
  ctx.restore();
  text(ctx, `${(pulseW).toFixed(2).replace('.', ',')} ms darbe`, 1130, 424, { size: 12.5, family: 'mono', weight: 700, color: b, align: 'center' });
  const read = [
    ['periyot', '20,00 ms'],
    ['yüksek', `${pulseW.toFixed(2).replace('.', ',')} ms`],
    ['duty', `%${(pulseW / 20 * 100).toFixed(2).replace('.', ',')}`],
    ['frekans', '50 Hz'],
  ];
  read.forEach((r, i) => {
    const yy = 236 + i * 46;
    rr(ctx, 1220, yy, 296, 38, 9, 'rgba(255,255,255,0.032)', withAlpha([a, b, C.green, C.violet][i], 0.24), 1);
    text(ctx, r[0], 1234, yy + 24, { size: 11, family: 'mono', weight: 600, color: 'rgba(206,222,246,0.62)' });
    text(ctx, r[1], 1502, yy + 24, { size: 13, family: 'mono', weight: 700, color: [a, b, C.green, C.violet][i], align: 'right' });
  });
  text(ctx, 'PWM input kipi: tek pin hem periyot hem duty', 1004, 480, { size: 10.8, family: 'mono', color: 'rgba(206,222,246,0.58)' });

  // Alt: kayıtlar & akış
  registerBox(ctx, 60, 525, 720, {
    name: 'TIM2_CCMR1', addr: '0x4000 0018', accent: C.violet, highlight: 'CC1S', t, fieldH: 42, titleH: 30,
    fields: [
      { name: 'CC1S', bits: 2, color: a, bitsText: '01 = TI1' },
      { name: 'IC1PSC', bits: 2, color: C.violet },
      { name: 'IC1F', bits: 4, color: C.green, bitsText: '0011' },
      { name: 'res', bits: 24, color: 'rgba(150,170,198,0.5)' },
    ],
    note: 'CC1S = 01: kanal 1 girişi TI1’e bağlanır · IC1F giriş süzgeci',
  });
  registerBox(ctx, 820, 525, 720, {
    name: 'TIM2_CCER', addr: '0x4000 0020', accent: b, highlight: 'CC1P', t, fieldH: 42, titleH: 30,
    fields: [
      { name: 'CC1E', bits: 1, color: C.green, bitsText: '1' },
      { name: 'CC1P', bits: 1, color: b, bitsText: '0' },
      { name: 'CC1NP', bits: 1, color: C.violet },
      { name: 'res', bits: 29, color: 'rgba(150,170,198,0.5)' },
    ],
    note: 'CC1P = 0: yükselen kenar yakalanır · CC1P = 1 düşen kenar (PWM inputta ikinci kanal)',
  });
  text(ctx, 'PWM input modu: CH1 yükselen → CCR1 periyot, CH2 düşen → CCR2 darbe', 60, 710, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(C.violet, 0.86) });
  text(ctx, 'ölçüm donanımda tamamlanır; CPU yükü sıfır', 1540, 710, { size: 11.5, family: 'mono', color: 'rgba(206,222,246,0.6)', align: 'right' });
}

// ===========================================================================
// SAHNE 4 — Encoder Modu: Çeyrek Faz Çözümleme
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Encoder Modu: Çeyrek Faz Çözümleme', 'A/B fazı yönü belirler; SMS = 011 ile her iki kenar sayılır: 500 CPR → 2000 sayı/tur.', { leadWidth: 520 });

  // Sol: enkoder diski
  panelCard(ctx, 60, 165, 520, 350, { accent: a });
  pTitle(ctx, 84, 197, 'ARTIMLI ENKODER · A / B', a);
  const angle = t * 2.2;
  encoderDisc(ctx, 320, 348, 112, angle, { color: b, slots: 16, t });
  // dönüş yönü oku
  ctx.save();
  ctx.strokeStyle = withAlpha(a, 0.7); ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(320, 348, 148, -2.4 + Math.sin(t * 0.4) * 0.2, -1.35 + Math.sin(t * 0.4) * 0.2); ctx.stroke();
  ctx.restore();
  text(ctx, 'A önde → ileri say', 320, 490, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(a, 0.86), align: 'center' });

  // Sağ: dalgalar & sayaç
  panelCard(ctx, 600, 165, 940, 350, { accent: b });
  pTitle(ctx, 624, 197, 'ÇEYREK FAZ KARE DALGALAR (90° FAZ FARKI)', b);
  const scroll = t * 0.55;
  digitalLane(ctx, 640, 228, 620, 46, (s, tt) => (mod(s * 5 - tt * 0.55, 1) < 0.5 ? 1 : 0), { color: a, label: 'A', labelW: 24, t, lw: 2.6 });
  digitalLane(ctx, 640, 290, 620, 46, (s, tt) => (mod(s * 5 - tt * 0.55 + 0.25, 1) < 0.5 ? 1 : 0), { color: C.green, label: 'B', labelW: 24, t, lw: 2.6 });
  digitalLane(ctx, 640, 352, 620, 46, (s, tt) => { const p = mod(s * 5 - tt * 0.55, 1); const a1 = p < 0.5; const b1 = mod(p + 0.25, 1) < 0.5; return a1 !== b1 ? 1 : 0; }, { color: C.violet, label: 'CNT', labelW: 34, t, lw: 2 });
  text(ctx, 'SMS = 011: A ve B’nin yükselen + düşen kenarları (4×)', 640, 430, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(C.violet, 0.86) });
  // Sayaç kutusu
  const revs = angle / TAU;
  const cnt = Math.floor(mod(revs * 2000, 2000));
  rr(ctx, 1290, 222, 226, 100, 14, 'rgba(6,11,21,0.88)', withAlpha(a, 0.45), 1.4);
  text(ctx, 'TIM2_CNT', 1304, 250, { size: 11, family: 'mono', weight: 700, color: a });
  text(ctx, String(cnt).padStart(4, '0'), 1304, 298, { size: 40, family: 'display', weight: 600, color: '#f8faff' });
  text(ctx, '0..1999 / tur', 1502, 250, { size: 9.8, family: 'mono', color: 'rgba(206,222,246,0.55)', align: 'right' });
  // registerBox SMCR
  registerBox(ctx, 1290, 344, 226, {
    name: 'TIM2_SMCR', addr: '0x4000 0008', accent: C.green, highlight: 'SMS', t, fieldH: 38, titleH: 30,
    fields: [
      { name: 'ECE', bits: 1, color: C.green, bitsText: '1' },
      { name: 'SMS', bits: 3, color: b, bitsText: '011' },
      { name: 'reserved', bits: 28, color: 'rgba(150,170,198,0.5)' },
    ],
  });

  // Alt: formüller & hız
  panelCard(ctx, 60, 535, 720, 215, { accent: C.green });
  pTitle(ctx, 84, 567, 'ÇÖZÜNÜRLÜK VE HIZ', C.green);
  text(ctx, '500 CPR × 4 = 2000 sayı/tur', 84, 610, { size: 21, family: 'mono', weight: 700, color: '#f6f9fe' });
  text(ctx, 'Δcount = 20 sayı / 10 ms → 2000 sayı/s → 1 tur/s = 60 RPM', 84, 648, { size: 13, family: 'mono', weight: 600, color: b });
  text(ctx, 'n (RPM) = Δcount / (4 × CPR × Δt) × 60', 84, 682, { size: 12.5, family: 'mono', weight: 600, color: 'rgba(220,234,250,0.82)' });
  text(ctx, '16 bit sayaç 65535’te sarılır; fark için (int16_t)(yeni − eski) kullan.', 84, 714, { size: 11, family: 'mono', color: 'rgba(206,222,246,0.58)' });

  panelCard(ctx, 800, 535, 740, 215, { accent: b });
  pTitle(ctx, 824, 567, 'CANLI HIZ & KONUM', b);
  const rpm = 60 + 28 * Math.sin(t * 0.8);
  text(ctx, `${rpm.toFixed(0)} RPM`, 824, 626, { size: 42, family: 'display', weight: 600, color: '#f8faff', ls: -1 });
  progressBar(ctx, 1050, 598, 456, 12, (rpm - 20) / 90, { color: b, label: 'hız', right: `${((rpm - 20) / 90 * 100).toFixed(0)}%` });
  progressBar(ctx, 1050, 648, 456, 12, mod(revs, 1), { color: a, label: 'konum (tur içi)', right: `${(mod(revs, 1) * 360).toFixed(0)}°` });
  text(ctx, 'yön: + ileri (A önde)', 1050, 698, { size: 11.5, family: 'mono', weight: 600, color: C.green });
  text(ctx, 'kesme yükü yok · donanım sayar', 1524, 698, { size: 11, family: 'mono', color: 'rgba(206,222,246,0.58)', align: 'right' });
}

// ===========================================================================
// SAHNE 5 — Watchdog: Sistemin Bekçisi
// ===========================================================================
function scene5(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Watchdog: Sistemin Bekçisi', 'IWDG kendi LSI’siyle sayar; 0xAAAA ile beslenmezse reset. t = (RLR+1) × prescaler / f_LSI.', { leadWidth: 540 });

  // Üst: IWDG zinciri & geri sayım
  panelCard(ctx, 60, 165, 1480, 310, { accent: a });
  pTitle(ctx, 84, 197, 'BAĞIMSIZ WATCHDOG · 5 SANİYE ZAMAN AŞIMI', a);
  // Döngü: 9 saniyelik senaryo
  const cyc = mod(t, 9);
  const kicked = cyc < 4.2;
  const kickTimes = [0.6, 1.4, 2.2, 3.0, 3.8];
  // son kick'ten bu yana geçen süre
  let sinceKick = cyc;
  if (kicked) { for (const k of kickTimes) if (cyc >= k) sinceKick = cyc - k; }
  else sinceKick = cyc - 3.8;
  const remain = clamp(5 - sinceKick, 0, 5);
  const reset = cyc > 8.8;
  flowNode(ctx, 180, 290, 190, 64, 'LSI', '≈ 32 kHz', { color: b, active: true, t, size: 14 });
  flowNode(ctx, 440, 290, 180, 64, 'IWDG_PR', '÷ 64', { color: C.sky, active: false, t, size: 14 });
  flowNode(ctx, 720, 290, 220, 74, 'RLR = 2499', '12-bit aşağı sayıcı', { color: a, active: true, t, size: 14 });
  flowNode(ctx, 1010, 290, 180, 64, 'Zaman aşımı', '5,00 s', { color: C.violet, active: false, t, size: 13 });
  flowNode(ctx, 1290, 290, 230, 64, reset ? 'RESET!' : 'Besle: 0xAAAA', reset ? 'NRST darbesi' : 'IWDG_KR', { color: reset ? C.red : C.green, active: kicked || reset, t, size: 13 });
  [[276, 350, b], [531, 610, C.sky], [831, 920, a], [1101, 1174, C.violet]].forEach(([x1, x2, c], i) => {
    arrow(ctx, x1, 290, x2, 290, { color: 'rgba(210,226,248,0.5)', lw: 2.2, head: 8 });
    flowDots(ctx, (s) => [lerp(x1, x2, s), 290], t, { count: 2, speed: 0.5, color: c, size: 3.2, offset: i * 0.2 });
  });
  // Geri sayım barı
  const bw = 900;
  rr(ctx, 100, 366, bw, 24, 12, 'rgba(255,255,255,0.07)');
  const frac = remain / 5;
  const barCol = frac < 0.25 ? C.red : frac < 0.5 ? C.amber : C.green;
  rr(ctx, 100, 366, Math.max(4, bw * frac), 24, 12, withAlpha(barCol, 0.88));
  text(ctx, `kalan: ${remain.toFixed(2)} s`, 116, 383, { size: 12.5, family: 'mono', weight: 700, color: '#08101c' });
  text(ctx, reset ? 'watchdog reset · program baştan başlar' : kicked ? 'yazılım düzenli besliyor (0xAAAA)' : 'yazılım kilitlendi — besleme yok!', 1040, 384, { size: 12.5, family: 'mono', weight: 700, color: reset ? C.red : kicked ? C.green : C.amber });
  // Kick darbeleri
  const kickX = 100 + (mod(t, 9) % 4.2 > 0 ? 0 : 0); // sadece görsel zaman çizgisi
  const marks = kickTimes;
  marks.forEach((k, i) => {
    const xx = 100 + (k / 5) * bw;
    const fresh = kicked && Math.abs(cyc - k) < 0.28;
    line(ctx, xx, 356, xx, 404, { color: fresh ? C.green : withAlpha(C.green, 0.35), lw: fresh ? 3 : 1.4 });
    circle(ctx, xx, 356, fresh ? 5 : 3, { fill: fresh ? C.green : withAlpha(C.green, 0.45) });
    text(ctx, '0xAAAA', xx, 420, { size: 9.2, family: 'mono', weight: 600, color: fresh ? C.green : 'rgba(198,216,240,0.4)', align: 'center' });
  });
  if (!kicked) {
    const tx = 100 + Math.min(1, (cyc - 3.8) / 5) * bw;
    line(ctx, tx, 354, tx, 406, { color: C.red, lw: 2, dash: [4, 4] });
    text(ctx, 'besleme durdu', tx, 446, { size: 11, family: 'mono', weight: 700, color: C.red, align: 'center' });
  }
  if (reset) pulseRings(ctx, 1290, 290, 60, t, C.red, { count: 3, grow: 60, alpha: 0.5, lw: 2 });

  // Alt sol: kayıtlar
  registerBox(ctx, 60, 495, 480, {
    name: 'IWDG_KR', addr: '0x4000 3000', accent: C.green, highlight: 'KEY', t, fieldH: 40, titleH: 30,
    fields: [{ name: 'KEY[15:0]', bits: 16, color: C.green, bitsText: '0xAAAA' }, { name: 'reserved', bits: 16, color: 'rgba(150,170,198,0.5)' }],
    note: '0xCCCC başlat · 0xAAAA besle · 0x5555 yazma izni',
  });
  registerBox(ctx, 560, 495, 480, {
    name: 'IWDG_PR', addr: '0x4000 3004', accent: C.sky, highlight: 'PR', t, fieldH: 40, titleH: 30,
    fields: [{ name: 'PR[2:0]', bits: 3, color: C.sky, bitsText: '100 = ÷64' }, { name: 'reserved', bits: 29, color: 'rgba(150,170,198,0.5)' }],
    note: '000 ÷4 · 001 ÷8 · 010 ÷16 · 011 ÷32 · 100 ÷64 … 110 ÷256',
  });
  registerBox(ctx, 1060, 495, 480, {
    name: 'IWDG_RLR', addr: '0x4000 3008', accent: a, highlight: 'RL', t, fieldH: 40, titleH: 30,
    fields: [{ name: 'RL[11:0]', bits: 12, color: a, bitsText: '2499' }, { name: 'reserved', bits: 20, color: 'rgba(150,170,198,0.5)' }],
    note: 'yeniden yükleme değeri 12 bit (0–4095)',
  });

  // Alt: formül & WWDG
  panelCard(ctx, 60, 630, 900, 118, { accent: C.amber });
  text(ctx, 't_IWDG = (RLR + 1) × prescaler / f_LSI = 2500 × 64 / 32 000 = 5,00 s', 84, 680, { size: 18, family: 'mono', weight: 700, color: '#f6f9fe' });
  text(ctx, 'LSI nominal 32 kHz; tolerans geniştir — en kısa LSI’ye göre pay bırak.', 84, 712, { size: 11.5, family: 'mono', color: 'rgba(206,222,246,0.62)' });
  panelCard(ctx, 980, 630, 560, 118, { accent: C.violet });
  pTitle(ctx, 1004, 660, 'PENCERE WATCHDOG · WWDG', C.violet);
  text(ctx, 'Erken besleme de hatadır: başıboş hızlı döngü yakalanır.', 1004, 690, { size: 11.5, family: 'body', color: 'rgba(220,234,250,0.78)' });
  text(ctx, 'Her iki watchdog’u ana döngü / en düşük öncelikli görev beslemeli.', 1004, 716, { size: 11, family: 'mono', color: 'rgba(206,222,246,0.58)' });
}

export function renderCh05(E) {
  E.backdrop();
  const fns = [scene1, scene2, scene3, scene4, scene5];
  (fns[E.sceneIndex] || fns[0])(E);
}
