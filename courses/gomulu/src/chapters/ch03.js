// Bölüm 03 — Saat Ağacı ve Güç (4 sahne)
import * as D from '../engine/draw.js';
import * as X from '../engine/embed.js';

const { TAU, clamp, lerp, prog, appear, withAlpha, mod, text, tag, panel, line, circle, arrow, roundRect, paragraph } = D;
const ease = D.ease;
const { C, ep, pTitle, panelCard, rr, flowLine, flowDots, pulseRings, bitsRow, registerBox, chip, scope, digitalLane, stackWords, flowNode, statCard, miniPlot, battery } = X;

function gear(ctx, cx, cy, r, angle, color, teeth = 10) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.fillStyle = withAlpha(color, 0.16);
  ctx.strokeStyle = withAlpha(color, 0.75);
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i / (teeth * 2)) * TAU;
    const rr2 = i % 2 ? r * 0.84 : r;
    ctx.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2);
  }
  ctx.closePath(); ctx.fill(); ctx.stroke();
  circle(ctx, 0, 0, r * 0.32, { fill: 'rgba(8,14,26,0.9)', stroke: withAlpha(color, 0.6), lw: 1.6 });
  ctx.restore();
}

// ===========================================================================
// SAHNE 1 — Kalp Atışı: HSE, HSI ve PLL
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Kalp Atışı: HSE, HSI ve PLL', '8 MHz HSE → /M=4 → 2 MHz → ×N=180 → 360 MHz → /P=2 → SYSCLK 180 MHz.', { leadWidth: 520 });

  // Sol: kaynaklar
  panelCard(ctx, 60, 165, 360, 356, { accent: b });
  pTitle(ctx, 84, 197, 'OSİLATÖRLER', b);
  const srcs = [
    ['HSI', '16 MHz', 'iç RC · hızlı hazır, sıcaklıkla kayar', a],
    ['HSE', '8 MHz', 'harici kristal · kararlı PLL referansı', b],
    ['LSI', '≈ 32 kHz', 'IWDG · düşük güç', C.violet],
    ['LSE', '32,768 kHz', 'RTC · yedek alan', C.green],
  ];
  srcs.forEach((s, i) => {
    const yy = 222 + i * 72;
    const on = i === 1 || i === 0;
    rr(ctx, 84, yy, 312, 58, 11, i === 1 ? withAlpha(b, 0.16) : 'rgba(255,255,255,0.032)', withAlpha(s[3], i === 1 ? 0.7 : 0.25), i === 1 ? 1.6 : 1.1);
    text(ctx, s[0], 100, yy + 24, { size: 14, family: 'mono', weight: 700, color: s[3] });
    text(ctx, s[1], 380, yy + 24, { size: 14, family: 'mono', weight: 700, color: '#f5f8fd', align: 'right' });
    text(ctx, s[2], 100, yy + 44, { size: 10.5, family: 'mono', color: 'rgba(206,222,246,0.62)' });
    if (i === 1) text(ctx, 'PLLSRC = 1', 380, yy + 44, { size: 10, family: 'mono', weight: 700, color: b, align: 'right' });
  });

  // Orta: PLL zinciri
  panelCard(ctx, 440, 165, 760, 356, { accent: a });
  pTitle(ctx, 464, 197, 'PLL · FAZ KİLİTLİ DÖNGÜ', a);
  const stages = [
    ['HSE', '8 MHz', b],
    ['÷ M', '4 → 2 MHz', C.sky],
    ['× N', '180 → 360 MHz', a],
    ['÷ P', '2 → 180 MHz', C.green],
  ];
  const act = Math.floor(mod(t * 0.9, stages.length));
  stages.forEach((s, i) => {
    const x = 466 + i * 180;
    flowNode(ctx, x + 78, 286, 156, 68, s[0], s[1], { color: s[2], active: i === act, t, size: 15 });
    if (i < stages.length - 1) {
      arrow(ctx, x + 158, 286, x + 180, 286, { color: withAlpha(s[2], 0.75), lw: 2.2, head: 8 });
      flowDots(ctx, (s2) => [lerp(x + 158, x + 180, s2), 286], t, { count: 1, speed: 0.6, color: s[2], size: 3.4, offset: i * 0.15 });
    }
  });
  // VCO vurgusu
  rr(ctx, 640, 240, 206, 92, 14, withAlpha(a, 0.08), withAlpha(a, 0.3), 1.2);
  text(ctx, 'VCO girişi 1–2 MHz', 656, 372, { size: 10.5, family: 'mono', color: 'rgba(206,222,246,0.62)' });
  text(ctx, 'VCO çıkışı 100–432 MHz', 1020, 372, { size: 10.5, family: 'mono', color: 'rgba(206,222,246,0.62)', align: 'right' });
  // Frekans dalgası
  miniPlot(ctx, 466, 386, 706, 104, (s, tt) => Math.sin(TAU * (s * (4 + act * 2) - tt * 1.2)) * (0.55 + 0.08 * act), { color: a, lw: 2.2, glow: 8, grid: 5, t });
  text(ctx, 'SYSCLK = 180 MHz', 1000, 452, { size: 12, family: 'mono', weight: 700, color: C.green, align: 'right' });

  // Sağ: sonuç
  panelCard(ctx, 1220, 165, 320, 356, { accent: C.green });
  pTitle(ctx, 1244, 197, 'HESAP', C.green);
  const calc = [
    ['HSE', '8 MHz', b],
    ['HSE / M', '8 / 4 = 2 MHz', C.sky],
    ['VCO', '2 × 180 = 360 MHz', a],
    ['SYSCLK', '360 / 2 = 180 MHz', C.green],
  ];
  calc.forEach((c, i) => {
    const yy = 226 + i * 58;
    text(ctx, c[0], 1244, yy, { size: 11, family: 'mono', weight: 600, color: 'rgba(200,218,242,0.58)' });
    text(ctx, c[1], 1524, yy + 21, { size: 15, family: 'mono', weight: 700, color: c[2], align: 'right' });
    if (i < 3) line(ctx, 1244, yy + 34, 1524, yy + 34, { color: 'rgba(255,255,255,0.07)', lw: 1 });
  });
  rr(ctx, 1244, 462, 272, 40, 10, withAlpha(C.green, 0.12), withAlpha(C.green, 0.4), 1.2);
  text(ctx, 'PLLRDY = 1 · SWS = 10', 1380, 487, { size: 11.5, family: 'mono', weight: 700, color: C.green, align: 'center' });

  // Alt: PLLCFGR register
  registerBox(ctx, 60, 540, 1100, {
    name: 'RCC_PLLCFGR', addr: '0x4002 3804', accent: a, highlight: ['PLLM', 'PLLN', 'PLLSRC', 'PLLP'][Math.floor(mod(t * 0.8, 4))], t,
    fields: [
      { name: 'PLLM', bits: 6, color: b, bitsText: '4' },
      { name: 'PLLN', bits: 9, color: a, bitsText: '180' },
      { name: 'PLLP', bits: 2, color: C.green, bitsText: '00 = ÷2' },
      { name: 'res', bits: 3, color: 'rgba(150,170,198,0.6)' },
      { name: 'PLLSRC', bits: 1, color: C.sky, bitsText: 'HSE' },
      { name: 'res', bits: 3, color: 'rgba(150,170,198,0.6)' },
      { name: 'PLLQ', bits: 4, color: C.violet, bitsText: '8' },
      { name: 'res', bits: 4, color: 'rgba(150,170,198,0.6)' },
    ],
    note: 'PLLM[5:0] · PLLN[14:6] · PLLP[17:16] · PLLSRC(22) · PLLQ[27:24]',
  });
  // Sağ alt notlar
  panelCard(ctx, 1180, 540, 360, 150, { accent: C.violet });
  pTitle(ctx, 1200, 568, 'GÜVENLİ GEÇİŞ SIRASI', C.violet);
  const seq = ['PLLON = 1 → PLLRDY bekle', 'Flash 5 WS (2,7–3,6 V)', 'SW = 10 → SWS = 10 doğrula'];
  seq.forEach((s, k) => {
    const on = Math.floor(mod(t * 0.8, 3)) === k;
    circle(ctx, 1212, 594 + k * 28, 4, { fill: withAlpha(on ? C.violet : C.faint, on ? 0.95 : 0.6) });
    text(ctx, s, 1226, 599 + k * 28, { size: 11.2, family: 'mono', weight: on ? 700 : 500, color: on ? '#fff' : 'rgba(214,228,248,0.7)' });
  });
}

// ===========================================================================
// SAHNE 2 — Prescaler'lar ve Zaman Tabanı
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header("Prescaler'lar ve Zaman Tabanı", 'AHB /1, APB1 /4, APB2 /2; APB bölücüsü > 1 ise zamanlayıcı saati PCLK’nin iki katıdır.', { leadWidth: 540 });

  // Üst panel: dağıtım ağacı
  panelCard(ctx, 60, 165, 1480, 300, { accent: a });
  pTitle(ctx, 84, 197, 'SAAT DAĞITIM AĞACI · 180 MHz SİSTEM', a);
  // Ana düğüm
  flowNode(ctx, 200, 290, 190, 64, 'SYSCLK', '180 MHz · PLL', { color: a, active: true, t, size: 15 });
  // AHB
  flowLine(ctx, 296, 290, 380, 290, a, t, { alpha: 0.6, lw: 2.2 });
  gear(ctx, 420, 290, 34, t * 0.7, a, 10);
  text(ctx, 'HPRE /1', 420, 342, { size: 10.5, family: 'mono', weight: 600, color: a, align: 'center' });
  flowNode(ctx, 590, 290, 200, 64, 'HCLK', '180 MHz · AHB', { color: a, active: false, t, size: 15 });
  flowLine(ctx, 690, 290, 770, 290, a, t, { alpha: 0.5, lw: 2 });
  flowDots(ctx, (s) => [lerp(690, 1010, s), 290], t, { count: 4, speed: 0.35, color: a, size: 3.4 });
  text(ctx, 'CPU · SRAM · DMA · GPIO', 860, 264, { size: 10.5, family: 'mono', color: 'rgba(206,222,246,0.6)', align: 'center' });

  // APB2 hattı (üst dal)
  line(ctx, 590, 258, 590, 236, { color: withAlpha(C.amber, 0.5), lw: 2 });
  line(ctx, 590, 236, 860, 236, { color: withAlpha(C.amber, 0.5), lw: 2 });
  gear(ctx, 900, 236, 28, -t * 0.8, C.amber, 9);
  text(ctx, 'PPRE2 /2', 900, 282, { size: 10, family: 'mono', weight: 600, color: C.amber, align: 'center' });
  flowNode(ctx, 1100, 236, 180, 46, 'PCLK2 90 MHz', 'APB2', { color: C.amber, active: Math.sin(t * 2.4) > 0.2, t, size: 12 });
  flowNode(ctx, 1370, 236, 220, 46, 'TIM1/8–11 · 180 MHz', '×2 zamanlayıcı', { color: C.amber, active: false, t, size: 11.5 });
  flowLine(ctx, 1192, 236, 1258, 236, C.amber, t, { alpha: 0.6, lw: 2 });
  flowDots(ctx, (s) => [lerp(1192, 1258, s), 236], t, { count: 2, speed: 0.5, color: C.amber, size: 3 });

  // APB1 hattı (alt dal)
  line(ctx, 590, 322, 590, 352, { color: withAlpha(C.pink, 0.5), lw: 2 });
  line(ctx, 590, 352, 860, 352, { color: withAlpha(C.pink, 0.5), lw: 2 });
  gear(ctx, 900, 352, 24, -t * 0.6, C.pink, 8);
  text(ctx, 'PPRE1 /4', 900, 394, { size: 10, family: 'mono', weight: 600, color: C.pink, align: 'center' });
  flowNode(ctx, 1100, 352, 180, 46, 'PCLK1 45 MHz', 'APB1', { color: C.pink, active: false, t, size: 12 });
  flowNode(ctx, 1370, 352, 220, 46, 'TIM2–7 · 90 MHz', '×2 zamanlayıcı', { color: C.pink, active: Math.sin(t * 2.4 + 1.4) > 0.2, t, size: 11.5 });
  flowLine(ctx, 1192, 352, 1258, 352, C.pink, t, { alpha: 0.6, lw: 2 });
  flowDots(ctx, (s) => [lerp(1192, 1258, s), 352], t, { count: 2, speed: 0.5, color: C.pink, size: 3 });
  flowLine(ctx, 380, 290, 380, 236, a, t, { alpha: 0.35, lw: 1.5 });
  flowLine(ctx, 380, 290, 380, 352, a, t, { alpha: 0.35, lw: 1.5 });

  // Alt sol: SysTick
  panelCard(ctx, 60, 485, 740, 270, { accent: C.green });
  pTitle(ctx, 84, 517, 'SYSTICK · 1 ms ZAMAN TABANI', C.green);
  text(ctx, 'RELOAD = 180 000 000 / 1000 − 1 = 179 999', 84, 552, { size: 14, family: 'mono', weight: 700, color: '#f5f8fd' });
  digitalLane(ctx, 84, 570, 690, 44, (s, tt) => (mod(s * 6 - tt * 0.6, 1) > 0.5 ? 1 : 0), { color: C.green, label: 'TICK', labelW: 56, t });
  text(ctx, '1 ms', 112, 654, { size: 11, family: 'mono', weight: 600, color: C.green });
  text(ctx, '1 kHz kesme → FreeRTOS tik', 774, 654, { size: 11, family: 'mono', color: 'rgba(206,222,246,0.62)', align: 'right' });
  const regs = [
    ['SysTick_LOAD', '179 999', '0xE000E014', C.green],
    ['SysTick_VAL', '↓ 0', '0xE000E018', a],
    ['SysTick_CTRL', '0x7 · ENABLE|TICKINT|CLKSOURCE', '0xE000E010', b],
  ];
  regs.forEach((r, i) => {
    const xx = 84 + i * 236;
    rr(ctx, xx, 674, 220, 58, 10, 'rgba(255,255,255,0.035)', withAlpha(r[3], 0.25), 1.1);
    text(ctx, r[0], xx + 12, 696, { size: 11, family: 'mono', weight: 700, color: r[3] });
    text(ctx, r[2], xx + 208, 696, { size: 9.2, family: 'mono', color: 'rgba(198,216,240,0.5)', align: 'right' });
    text(ctx, r[1], xx + 12, 718, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(226,238,252,0.86)' });
  });

  // Alt sağ: frekans barları
  panelCard(ctx, 820, 485, 720, 270, { accent: b });
  pTitle(ctx, 844, 517, 'TÜRETİLEN FREKANSLAR', b);
  const bars = [
    ['SYSCLK', 180, a],
    ['HCLK', 180, a],
    ['TIM1/8', 180, C.amber],
    ['PCLK2', 90, C.amber],
    ['TIM2–7', 90, C.pink],
    ['PCLK1', 45, C.pink],
    ['ADCCLK /4', 22.5, C.green],
  ];
  bars.forEach((r, i) => {
    const yy = 546 + i * 27;
    const g = ep(u, 0.04 + i * 0.03, 0.14 + i * 0.03);
    text(ctx, r[0], 844, yy + 5, { size: 10.8, family: 'mono', weight: 600, color: 'rgba(220,234,250,0.8)' });
    rr(ctx, 946, yy - 6, 430, 12, 6, 'rgba(255,255,255,0.07)');
    rr(ctx, 946, yy - 6, 430 * (r[1] / 180) * (0.35 + 0.65 * g), 12, 6, withAlpha(r[2], 0.85));
    text(ctx, `${r[1]} MHz`, 1516, yy + 5, { size: 10.8, family: 'mono', weight: 700, color: r[2], align: 'right' });
  });
  text(ctx, 'Kural: APB bölücüsü > 1 ise timer saati = 2 × PCLK', 844, 742, { size: 11, family: 'mono', weight: 600, color: withAlpha(b, 0.86) });
}

// ===========================================================================
// SAHNE 3 — Güç Modları: Sleep, Stop, Standby
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Güç Modları: Sleep, Stop, Standby', 'WFI ile uykuya gir; PWR_CR.LPMS derinliği seçer. Derin uyku = düşük tüketim, uzun uyanma.', { leadWidth: 540 });

  // Sol üst: merdiven
  panelCard(ctx, 60, 165, 940, 380, { accent: a });
  pTitle(ctx, 84, 197, 'UYKU DERİNLİĞİ VE GÖRELİ TÜKETİM (TEMSİLİ ÖLÇEK)', a);
  const modes = [
    ['Run', '180 MHz · tüm birimler açık', 1.0, '—', a],
    ['Sleep', 'CPU saati durur · çevre birimleri açık', 0.28, 'µs altı', b],
    ['Stop', 'PLL/HSI/HSE kapanır · SRAM korunur', 0.045, 'birkaç µs', C.green],
    ['Standby', '1,2 V alanı kapanır · yedek alan yaşar', 0.004, 'reset gibi', C.violet],
  ];
  const cur = Math.floor(mod(t * 0.42, modes.length));
  const baseY = 474;
  modes.forEach((m, i) => {
    const x = 96 + i * 224;
    const w = 190;
    const h = 48 + m[2] * 210;
    const on = i === cur;
    rr(ctx, x, baseY - h, w, h, 12, withAlpha(m[4], on ? 0.34 : 0.13), withAlpha(m[4], on ? 0.9 : 0.36), on ? 2 : 1.2);
    if (on) { ctx.save(); ctx.shadowColor = m[4]; ctx.shadowBlur = 20; ctx.strokeStyle = withAlpha('#fff', 0.3); ctx.lineWidth = 1.2; rr(ctx, x, baseY - h, w, h, 12, null, withAlpha('#fff', 0.35), 1.2); ctx.restore(); }
    text(ctx, m[0], x + w / 2, baseY - h + 28, { size: 18, family: 'display', weight: 700, color: on ? '#fff' : m[4], align: 'center' });
    text(ctx, `%${(m[2] * 100).toFixed(m[2] < 0.01 ? 1 : 0)}`, x + w / 2, baseY - h + 54, { size: 12, family: 'mono', weight: 700, color: withAlpha(m[4], 0.9), align: 'center' });
    text(ctx, m[1], x + w / 2, baseY + 22, { size: 10.2, family: 'mono', color: on ? '#fff' : 'rgba(206,222,246,0.58)', align: 'center', maxWidth: 204 });
    text(ctx, `uyanma: ${m[3]}`, x + w / 2, baseY + 40, { size: 10, family: 'mono', weight: 600, color: withAlpha(m[4], 0.82), align: 'center' });
    if (on) pulseRings(ctx, x + w / 2, baseY - h + 20, 10, t, m[4], { count: 2, grow: 26, alpha: 0.4, lw: 1.4 });
  });
  line(ctx, 96, baseY + 1, 922, baseY + 1, { color: 'rgba(255,255,255,0.16)', lw: 1.4 });
  text(ctx, 'göreli akım', 96, baseY - 252, { size: 10, family: 'mono', color: 'rgba(198,216,240,0.46)' });

  // Sağ üst: uyanma kaynakları
  panelCard(ctx, 1020, 165, 520, 380, { accent: b });
  pTitle(ctx, 1044, 197, 'UYANMA KAYNAKLARI', b);
  const wake = [
    ['Sleep', 'herhangi bir etkin kesme', 'SysTick, TIM, UART RXNE', a],
    ['Stop', 'EXTI hattı · RTC alarmı · LPTIM', 'PWR_CR.ULP / FWU bitleri', C.green],
    ['Standby', 'WKUP pini · RTC · IWDG · NRST', 'uyanınca reset + SBF bayrağı', C.violet],
  ];
  wake.forEach((w, i) => {
    const yy = 220 + i * 100;
    const on = [1, 2, 3].includes(cur) && i === cur - 1;
    rr(ctx, 1044, yy, 472, 84, 12, on ? withAlpha(w[3], 0.15) : 'rgba(255,255,255,0.03)', withAlpha(w[3], on ? 0.65 : 0.2), on ? 1.6 : 1.1);
    text(ctx, w[0], 1060, yy + 28, { size: 13, family: 'mono', weight: 700, color: w[3] });
    text(ctx, w[1], 1060, yy + 50, { size: 11.5, family: 'body', color: 'rgba(224,236,250,0.82)' });
    text(ctx, w[2], 1060, yy + 69, { size: 10.2, family: 'mono', color: 'rgba(200,218,242,0.56)' });
    if (on) circle(ctx, 1496, yy + 24, 5 + Math.sin(t * 4) * 1.5, { fill: withAlpha(w[3], 0.85) });
  });

  // Alt sol: PWR_CR
  registerBox(ctx, 60, 565, 940, {
    name: 'PWR_CR', addr: '0x4000 7000', accent: C.green, highlight: 'LPMS', t,
    fields: [
      { name: 'LPDS', bits: 1, color: C.sky },
      { name: 'PDDS', bits: 1, color: C.violet },
      { name: 'CWUF', bits: 1, color: 'rgba(170,190,216,0.7)' },
      { name: 'CSBF', bits: 1, color: 'rgba(170,190,216,0.7)' },
      { name: 'res', bits: 3, color: 'rgba(150,170,198,0.55)' },
      { name: 'DBP', bits: 1, color: C.amber },
      { name: 'FPDS', bits: 1, color: C.sky },
      { name: 'res', bits: 8, color: 'rgba(150,170,198,0.55)' },
      { name: 'LPMS', bits: 3, color: C.green, bitsText: ['000', '001', '010', '011'][Math.min(3, cur)] },
      { name: 'res', bits: 12, color: 'rgba(150,170,198,0.5)' },
    ],
    note: 'LPMS[2:0]: 000 Run · 001 Sleep · 010 Stop · 011 Standby · DBP(8) yedek alan yazma erişimi',
  });

  // Alt sağ: WFI ve uyanma osiloskobu
  panelCard(ctx, 1020, 565, 520, 190, { accent: C.sky });
  pTitle(ctx, 1044, 595, 'WFI → UYKU → KESME', C.sky);
  digitalLane(ctx, 1044, 610, 472, 36, (s, tt) => (mod(s * 1.2 - tt * 0.12, 1) > 0.72 ? 1 : 0), { color: C.sky, label: 'CPU CLK', labelW: 78, t });
  digitalLane(ctx, 1044, 656, 472, 36, (s, tt) => (mod(s * 2.4 - tt * 0.24, 1) > 0.5 ? 1 : 0), { color: C.amber, label: 'IRQ', labelW: 78, t });
  text(ctx, 'uyanma kesmesi saat kapılarını açar', 1044, 722, { size: 11, family: 'mono', color: 'rgba(206,222,246,0.62)' });
  text(ctx, 'SCB_SCR.SLEEPDEEP = 1 (Stop/Standby)', 1516, 722, { size: 10.5, family: 'mono', weight: 600, color: withAlpha(C.sky, 0.86), align: 'right' });
}

// ===========================================================================
// SAHNE 4 — RTC ve Yedek Alan: Uyuyan Saat
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('RTC ve Yedek Alan: Uyuyan Saat', '32 768 Hz LSE → 15 bit bölücü → 1 Hz; VBAT yedek alanı ana güç kesilse de saati yaşatır.', { leadWidth: 540 });

  // Sol: kristal ve bölücü
  panelCard(ctx, 60, 165, 470, 580, { accent: b });
  pTitle(ctx, 84, 197, 'LSE 32,768 kHz → 1 Hz', b);
  scope(ctx, 84, 214, 422, 150, [
    { fn: (s, tt) => Math.sin(TAU * (s * 26 - tt * 3.6)) * 0.62, color: b, lw: 2.2, glow: 8 },
  ], { accent: b, centerLine: true, gridX: 8, gridY: 4, t });
  text(ctx, '2^15 = 32 768', 84, 394, { size: 26, family: 'display', weight: 600, color: '#f5f8fd' });
  text(ctx, '15 bitlik ripple bölücü', 84, 418, { size: 11.5, family: 'mono', color: 'rgba(206,222,246,0.62)' });
  // Bölücü zinciri
  const taps = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
  taps.forEach((tap, i) => {
    const xx = 94 + i * 26;
    const pulse = mod(t * 2.4 - i * 0.11, 1);
    rr(ctx, xx, 438, 20, 30, 5, withAlpha(b, 0.16 + (pulse > 0.6 ? 0.3 : 0)), withAlpha(b, 0.4), 1);
    if (i % 2 === 0) text(ctx, `Q${i}`, xx + 10, 482, { size: 8, family: 'mono', color: 'rgba(198,216,240,0.45)', align: 'center' });
  });
  flowDots(ctx, (s) => [94 + s * 380, 452], t, { count: 5, speed: 0.45, color: b, size: 3.2 });
  digitalLane(ctx, 84, 508, 422, 40, (s, tt) => (mod(s * 2 - tt * 0.45, 1) > 0.5 ? 1 : 0), { color: C.green, label: '1 Hz', labelW: 52, t });
  registerBox(ctx, 84, 572, 422, {
    name: 'RTC_PRER', addr: '0x4000 2804', accent: C.green, highlight: 'PREDIV_S', t, fieldH: 38, titleH: 30,
    fields: [
      { name: 'PREDIV_S', bits: 16, color: C.green, bitsText: '255 → ÷256' },
      { name: 'PREDIV_A', bits: 16, color: b, bitsText: '127 → ÷128' },
    ],
    note: '128 × 256 = 32 768 → tam 1 Hz',
  });

  // Orta: takvim
  panelCard(ctx, 550, 165, 480, 580, { accent: a });
  pTitle(ctx, 574, 197, 'RTC_TR & RTC_DR · CANLI TAKVİM', a);
  rr(ctx, 574, 220, 432, 208, 16, 'rgba(6,11,21,0.85)', withAlpha(a, 0.3), 1.3);
  const secs = Math.floor(mod(t, 60));
  const mins = 32 + Math.floor(t / 60);
  const timeStr = `14:${String(mins % 60).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  text(ctx, timeStr, 790, 312, { size: 66, family: 'display', weight: 600, color: '#f8faff', align: 'center', ls: -1.5 });
  text(ctx, '18 ARALIK 2026 · CUMA', 790, 358, { size: 13, family: 'mono', weight: 600, color: withAlpha(a, 0.88), align: 'center', ls: 1.6 });
  text(ctx, 'BCD: TR = 0x143200', 790, 394, { size: 11, family: 'mono', color: 'rgba(206,222,246,0.58)', align: 'center' });
  // Alarm
  const alarm = Math.sin(t * 1.8) > 0.65;
  rr(ctx, 574, 448, 432, 58, 12, alarm ? withAlpha(C.amber, 0.2) : 'rgba(255,255,255,0.03)', withAlpha(C.amber, alarm ? 0.75 : 0.24), 1.3);
  text(ctx, 'ALARM A · 14:33:00', 592, 472, { size: 12.5, family: 'mono', weight: 700, color: C.amber });
  text(ctx, alarm ? 'ALRAF = 1 → uyanma kesmesi!' : 'eşleşme bekleniyor…', 592, 492, { size: 11, family: 'mono', color: alarm ? '#fff' : 'rgba(206,222,246,0.6)' });
  // Register değerleri
  const rows = [
    ['RTC_TR', '0x14 32 00', 'saat · dakika · saniye (BCD)', a],
    ['RTC_DR', '0x26 12 18 4', 'yıl · ay · gün · hafta günü', b],
    ['RTC_CR', 'ALRAE = 1 · WUTIE', 'alarm ve uyanma kesmesi', C.green],
  ];
  rows.forEach((r, i) => {
    const yy = 530 + i * 62;
    const active = Math.floor(mod(t * 0.8, 3)) === i;
    rr(ctx, 574, yy, 432, 50, 10, active ? withAlpha(r[3], 0.14) : 'rgba(255,255,255,0.03)', withAlpha(r[3], active ? 0.55 : 0.16), 1.2);
    text(ctx, r[0], 590, yy + 21, { size: 12, family: 'mono', weight: 700, color: r[3] });
    text(ctx, r[1], 990, yy + 21, { size: 12, family: 'mono', weight: 700, color: '#f5f8fd', align: 'right' });
    text(ctx, r[2], 590, yy + 39, { size: 10.2, family: 'mono', color: 'rgba(202,220,244,0.58)' });
  });

  // Sağ: VBAT ve yedek alan
  panelCard(ctx, 1050, 165, 490, 580, { accent: C.violet });
  pTitle(ctx, 1074, 197, 'VBAT · YEDEK ALAN', C.violet);
  const cut = mod(t / 9, 1) > 0.52;
  // Güç kaynakları
  flowNode(ctx, 1150, 250, 132, 50, 'VDD 3.3 V', cut ? 'kesildi' : 'ana güç', { color: cut ? 'rgba(170,190,216,0.6)' : a, active: !cut, t, size: 11.5 });
  flowNode(ctx, 1440, 250, 132, 50, 'VBAT 3.0 V', 'düğme pil', { color: C.violet, active: cut, t, size: 11.5 });
  // Anahtar
  rr(ctx, 1310, 232, 70, 36, 9, 'rgba(10,17,30,0.9)', withAlpha(C.violet, 0.5), 1.3);
  text(ctx, cut ? 'VBAT' : 'VDD', 1345, 255, { size: 10.5, family: 'mono', weight: 700, color: C.violet, align: 'center' });
  flowLine(ctx, 1216, 250, 1310, 250, cut ? 'rgba(170,190,216,0.4)' : a, t, { alpha: 0.6, lw: 2 });
  flowLine(ctx, 1380, 250, 1374, 320, C.violet, t, { alpha: 0.6, lw: 2 });
  flowDots(ctx, (s) => [lerp(1380, 1275, s), lerp(250, 340, s)], t, { count: 3, speed: 0.4, color: C.violet, size: 3.2 });
  // Yedek alan kutusu
  rr(ctx, 1094, 320, 400, 214, 16, cut ? withAlpha(C.violet, 0.14) : 'rgba(255,255,255,0.03)', withAlpha(C.violet, cut ? 0.75 : 0.3), 1.5);
  pTitle(ctx, 1114, 350, 'YEDEK ALAN · VBAT', C.violet);
  const backup = [
    ['RTC_TR / RTC_DR', 'saat çalışmaya devam eder'],
    ['RTC_PRER', '32 768 → 1 Hz bölücü'],
    ['RTC_BKPxR', 'yedek kayıtlar · boot bayrağı'],
    ['4 KB yedek SRAM', 'sayaç ve kalibrasyon'],
  ];
  backup.forEach((bk, i) => {
    const yy = 374 + i * 36;
    const on = cut && Math.sin(t * 3 + i) > 0;
    circle(ctx, 1118, yy - 4, 4, { fill: withAlpha(C.violet, on ? 0.95 : 0.45) });
    text(ctx, bk[0], 1132, yy, { size: 11.5, family: 'mono', weight: 700, color: C.violet });
    text(ctx, bk[1], 1478, yy, { size: 10.5, family: 'mono', color: 'rgba(214,228,248,0.68)', align: 'right' });
  });
  // Durum
  rr(ctx, 1094, 556, 400, 76, 12, cut ? withAlpha(C.violet, 0.16) : withAlpha(C.green, 0.1), withAlpha(cut ? C.violet : C.green, 0.45), 1.3);
  text(ctx, cut ? 'ANA GÜÇ KESİLDİ · VBAT DEVREYE GİRDİ' : 'ANA GÜÇ VAR · YEDEK PİL ŞARJ/BEKLEMEDE', 1114, 584, { size: 11, family: 'mono', weight: 700, color: cut ? C.violet : C.green });
  text(ctx, cut ? 'RTC, alarmı ve takvimi korur; çekirdek Stop/Standby’de uyur.' : 'VDD kesildiğinde yedek alan kesintisiz devam eder.', 1114, 608, { size: 11, family: 'body', color: 'rgba(220,232,248,0.76)' });
  // Alarm uyanma
  if (alarm) pulseRings(ctx, 1345, 280, 12, t, C.amber, { count: 3, grow: 46, alpha: 0.5, lw: 1.8 });
  text(ctx, 'RTC alarmı → EXTI → uyanma', 1094, 672, { size: 11.5, family: 'mono', weight: 600, color: withAlpha(C.amber, 0.86) });
  text(ctx, 'Yedek alan yalnızca VBAT veya VDD ile beslenir', 1094, 700, { size: 11, family: 'mono', color: 'rgba(206,222,246,0.55)' });
}

export function renderCh03(E) {
  E.backdrop();
  const fns = [scene1, scene2, scene3, scene4];
  (fns[E.sceneIndex] || fns[0])(E);
}
