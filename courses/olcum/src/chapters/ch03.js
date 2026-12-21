// Bölüm 03 — Probe'lar ve Bağlantı (4 sahne)
import * as D from '../engine/draw.js';
import * as H from '../engine/hud.js';

const { TAU, clamp, lerp, mod, withAlpha, text, circle, line, roundRect, panel, glowDot, arrow } = D;
const { amber: A, cyan: B, green: G, red: R, violet: V, white } = H.C;

function scene1(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('1x / 10x ve Probe Yüklemesi', '10x prob 9 MΩ + 1 MΩ bölücüyle sinyali onda bire indirir; girişi 10 MΩ ∥ 12 pF olur. 1x prob ise 1 MΩ ∥ 100 pF ile yüksek frekansta devreyi bozar.');

  // Sol: fotoğraf
  H.photo(ctx, 'img/history/probe.webp', 90, 222, 380, 196, {
    badge: '10x PASİF PROB', caption: '60 MHz osiloskop probu', credit: 'Severino666 · PD', t, accent: A,
  });
  H.chip(ctx, 90, 440, 'GERÇEK FOTOĞRAF · WIKIMEDIA COMMONS', { color: B, size: 9 });
  // Sol alt: 10x şematik
  panel(ctx, 90, 476, 380, 172, { r: 14, fill: 'rgba(9,15,27,0.84)', stroke: 'rgba(255,255,255,0.1)', lw: 1.1 });
  text(ctx, '10x BÖLÜCÜ', 108, 500, { size: 10, family: 'mono', weight: 700, color: A, ls: 0.9 });
  // 9 MΩ + 1 MΩ
  line(ctx, 112, 548, 162, 548, { color: 'rgba(220,236,252,0.5)', lw: 2 });
  roundRect(ctx, 162, 534, 92, 28, 8); ctx.fillStyle = withAlpha(A, 0.14); ctx.fill(); ctx.strokeStyle = withAlpha(A, 0.6); ctx.lineWidth = 1.2; ctx.stroke();
  text(ctx, '9 MΩ', 208, 553, { size: 11, family: 'mono', weight: 700, color: A, align: 'center' });
  line(ctx, 254, 548, 306, 548, { color: 'rgba(220,236,252,0.5)', lw: 2 });
  roundRect(ctx, 306, 534, 84, 28, 8); ctx.fillStyle = withAlpha(B, 0.14); ctx.fill(); ctx.strokeStyle = withAlpha(B, 0.6); ctx.lineWidth = 1.2; ctx.stroke();
  text(ctx, '1 MΩ', 348, 553, { size: 11, family: 'mono', weight: 700, color: B, align: 'center' });
  text(ctx, 'V_osc = V_giriş / 10', 280, 590, { size: 10.5, family: 'mono', weight: 600, color: G, align: 'center' });
  text(ctx, 'C_trim ile köşeler düzeltilir', 280, 612, { size: 9.6, family: 'mono', color: 'rgba(206,226,246,0.55)', align: 'center' });
  // canlı sinyal noktaları
  for (let i = 0; i < 3; i++) {
    const s = mod(t * 0.35 + i / 3, 1);
    glowDot(ctx, 114 + s * 330, 548, 2.4, B, 8, Math.sin(s * Math.PI) * 0.7);
  }

  // Sağ: üç telafi durumu ekranı
  const sc = H.screen(ctx, 498, 218, 1012, 286, { label: 'KARE DALGA TELAFİSİ', sub: 'trimmer kondansatör ayarı', color: B, cols: 10, rows: 8 });
  const lanes = [
    { l: 'AŞIRI TELAFİ · sivri köşe', y: 0.23, fn: (x) => Math.tanh(Math.sin(TAU * (x * 4 - t * 0.18)) * 4.5) * 0.55 + 0.16 * Math.exp(-Math.abs(Math.sin(TAU * (x * 4 - t * 0.18))) * 8) * Math.sign(Math.sin(TAU * (x * 4 - t * 0.18))), c: R },
    { l: 'DOĞRU TELAFİ · düz tepe', y: 0.5, fn: (x) => Math.tanh(Math.sin(TAU * (x * 4 - t * 0.18)) * 9) * 0.55, c: G },
    { l: 'EKSİK TELAFİ · yuvarlak köşe', y: 0.77, fn: (x) => Math.tanh(Math.sin(TAU * (x * 4 - t * 0.18)) * 1.9) * 0.55, c: A },
  ];
  lanes.forEach((ln, i) => {
    const r = { x: sc.x + sc.w * 0.24, y: sc.y + sc.h * (ln.y - 0.14), w: sc.w * 0.72, h: sc.h * 0.28 };
    H.trace(ctx, { x: sc.x, y: r.y, w: sc.w, h: r.h }, (x) => (x < 0.22 ? 0 : ln.fn((x - 0.22) / 0.78)), { color: ln.c, lw: 2.3, amp: r.h * 0.3, glow: 8 });
    text(ctx, ln.l, sc.x + 12, r.y + r.h * 0.55, { size: 10, family: 'mono', weight: 600, color: ln.c });
  });
  // telafi göstergesi
  circle(ctx, sc.x + sc.w * 0.12, sc.y + sc.h * 0.52, 8, { fill: withAlpha(A, 0.2), stroke: A, lw: 1.6 });
  line(ctx, sc.x + sc.w * 0.12, sc.y + sc.h * 0.52, sc.x + sc.w * 0.12 + Math.cos(t * 0.8) * 12, sc.y + sc.h * 0.52 + Math.sin(t * 0.8) * 12, { color: A, lw: 2 });

  // Alt: karşılaştırma kartları
  const cards = [
    { l: '10x PROB · 100 MHz', v: '10 MΩ ∥ 12 pF', s: 'Xc = 133 Ω · devreyi az yükler', c: A },
    { l: '1x PROB · 100 MHz', v: '1 MΩ ∥ 100 pF', s: 'Xc = 15,9 Ω · ağır yükleme', c: R },
    { l: 'TELAFİ (C_trim)', v: 'Kare dalga testi', s: 'aşırı / doğru / eksik telafi', c: G },
    { l: 'ÖLÇÜM ORANI', v: '10:1', s: 'okuma ×10 · 10x seçili olmalı', c: B },
  ];
  cards.forEach((c, i) => H.readout(ctx, 90 + i * 358, 530, 340, 108, c.l, c.v, { color: c.c, sub: c.s, size: i === 0 || i === 1 ? 18 : 20 }));
  text(ctx, 'Xc = 1 / (2π f C)  →  100 MHz’te 12 pF: 132,6 Ω · 100 pF: 15,9 Ω', 90, 672, { size: 10.5, family: 'mono', weight: 600, color: 'rgba(214,230,248,0.64)' });
}

function scene2(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Toprak Yayı ve Gizli İndüktans', '10 cm’lik toprak yayı ≈ 100 nH endüktanstır; 12 pF prob kapasitesiyle 145 MHz’te rezonansa girer. Yaylı toprak ucu 10 nH’ye indirip rezonansı 459 MHz’e taşır.');

  // Sol: prob ve toprak yayı illüstrasyonu
  panel(ctx, 90, 222, 660, 344, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'TOPRAK DÖNGÜSÜ', 114, 250, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  // PCB
  const px = 130, py = 300, pw = 270, ph = 190;
  roundRect(ctx, px, py, pw, ph, 10); ctx.fillStyle = 'rgba(14,44,42,0.9)'; ctx.fill(); ctx.strokeStyle = 'rgba(110,231,168,0.35)'; ctx.lineWidth = 1.4; ctx.stroke();
  // yollar
  line(ctx, px + 30, py + 70, px + 240, py + 70, { color: withAlpha(A, 0.7), lw: 3 });
  line(ctx, px + 30, py + 130, px + 240, py + 130, { color: 'rgba(255,255,255,0.28)', lw: 2 });
  circle(ctx, px + 180, py + 70, 5, { fill: A });
  circle(ctx, px + 180, py + 130, 5, { fill: 'rgba(255,255,255,0.55)' });
  text(ctx, 'sinyal', px + 30, py + 58, { size: 9, family: 'mono', color: A });
  text(ctx, 'toprak', px + 30, py + 152, { size: 9, family: 'mono', color: 'rgba(214,230,248,0.6)' });
  // uzun toprak yayı (döngü) ve yaylı toprak
  ctx.save();
  ctx.strokeStyle = R; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(px + 180, py + 130); ctx.bezierCurveTo(px + 260, py + 230, px + 430, py + 260, px + 300, py + 180); ctx.bezierCurveTo(px + 230, py + 140, px + 250, py + 90, px + 180, py + 70); ctx.stroke();
  ctx.restore();
  // prob gövdesi
  line(ctx, px + 180, py + 70, 560, 330, { color: B, lw: 4 });
  circle(ctx, px + 180, py + 70, 6, { fill: B });
  // yaylı toprak (kısa)
  line(ctx, px + 186, py + 72, px + 206, py + 122, { color: G, lw: 3 });
  line(ctx, px + 206, py + 122, px + 180, py + 130, { color: G, lw: 2.4 });
  text(ctx, 'kısa yay', px + 218, py + 112, { size: 9.4, family: 'mono', weight: 600, color: G });
  text(ctx, 'uzun yay (100 nH)', px + 292, py + 250, { size: 9.8, family: 'mono', weight: 600, color: R });
  // canlı akım döngüsü
  for (let i = 0; i < 4; i++) {
    const s = mod(t * 0.3 + i / 4, 1);
    const bx = px + 180 + Math.sin(s * Math.PI) * 140, by = py + 130 + Math.sin(s * Math.PI) * 108;
    glowDot(ctx, bx, by, 2.8, R, 8, Math.sin(s * Math.PI) * 0.65);
  }
  text(ctx, 'V = L · di/dt  →  100 nH × 1 A/ns = 100 V', 114, 540, { size: 11, family: 'mono', weight: 600, color: R });

  // Sağ: osiloskop ekranı
  const sc = H.screen(ctx, 790, 222, 720, 310, { label: 'OSİLOSKOP · ADIM YANITI', sub: 'uzun yay vs yaylı toprak', color: B, cols: 10, rows: 8 });
  // temiz (yaylı)
  H.trace(ctx, sc, (x) => {
    const tt = x * 10;
    const step = tt > 1.4 ? 0.42 : -0.42;
    return step;
  }, { color: G, lw: 2.4, amp: sc.h * 0.34, glow: 8 });
  // zil sesi (uzun yay) — sönümlü 145 MHz
  H.trace(ctx, sc, (x) => {
    const tt = x * 10;
    const base = tt > 1.4 ? 0.42 : -0.42;
    const dt = Math.max(0, tt - 1.4);
    const ring = tt > 1.4 ? Math.exp(-dt * 3.4) * Math.sin(TAU * dt * 3.1 + t * 0.8) * 0.55 : 0;
    return base + ring;
  }, { color: A, lw: 2.6, amp: sc.h * 0.34, glow: 12 });
  text(ctx, 'uzun toprak yayı · 145 MHz zil sesi', sc.x + 12, sc.y + 18, { size: 10, family: 'mono', weight: 600, color: A });
  text(ctx, 'yaylı toprak · temiz basamak', sc.x + 12, sc.y + 36, { size: 10, family: 'mono', weight: 600, color: G });
  // canlı tarama
  const bx = sc.x + mod(t * 0.24, 1) * sc.w;
  ctx.save(); ctx.fillStyle = withAlpha(B, 0.06); ctx.fillRect(bx, sc.y, 3, sc.h); ctx.restore();

  // Alt kartlar
  const cards = [
    { l: 'UZUN YAY (10 cm)', v: '100 nH → 145 MHz', s: 'f0 = 1/(2π√(L·C)), C=12 pF', c: R },
    { l: 'YAYLI TOPRAK', v: '10 nH → 459 MHz', s: 'rezonans ölçüm bandının dışına çıkar', c: G },
    { l: 'ENDÜKTİF SIÇRAMA', v: '100 V / (A/ns)', s: 'V = L·di/dt · prob toprağında gerilim', c: A },
    { l: 'DOĞRU BAĞLANTI', v: 'Kısa + geniş', s: 'döngü alanını en aza indir', c: B },
  ];
  cards.forEach((c, i) => H.readout(ctx, 90 + i * 358, 582, 340, 100, c.l, c.v, { color: c.c, sub: c.s, size: i === 0 || i === 1 ? 17 : 19 }));
}

function scene3(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Aktif, Diferansiyel ve Akım Probeları', 'Aktif probun giriş kapasitesi 1 pF’dir; diferansiyel prob ortak modu 60 dB bastırır; akım probu 1 V/A çevirisiyle teli kesmeden ölçer.');

  const panels = [
    {
      x: 90, title: 'AKTİF PROB', color: G,
      draw: () => {
        // tip yükselteci
        text(ctx, '1 pF', 310, 356, { size: 12, family: 'mono', weight: 700, color: G, align: 'center' });
        circle(ctx, 180, 410, 20, { fill: withAlpha(G, 0.14), stroke: G, lw: 2 });
        line(ctx, 180, 410, 280, 410, { color: 'rgba(220,236,252,0.5)', lw: 2 });
        ctx.save(); ctx.beginPath(); ctx.moveTo(280, 380); ctx.lineTo(280, 440); ctx.lineTo(350, 410); ctx.closePath(); ctx.fillStyle = 'rgba(10,24,30,0.95)'; ctx.fill(); ctx.strokeStyle = G; ctx.lineWidth = 2.2; ctx.stroke(); ctx.restore();
        text(ctx, 'AMP', 300, 416, { size: 10, family: 'mono', weight: 700, color: G, align: 'center' });
        line(ctx, 350, 410, 440, 410, { color: 'rgba(220,236,252,0.5)', lw: 2 });
        for (let i = 0; i < 4; i++) {
          const s = mod(t * 0.35 + i / 4, 1);
          glowDot(ctx, 190 + s * 240, 410, 2.8, G, 8, Math.sin(s * Math.PI) * 0.7);
        }
        text(ctx, '100 MHz’te Xc = 1,59 kΩ', 260, 486, { size: 11.5, family: 'mono', weight: 600, color: G, align: 'center' });
      },
    },
    {
      x: 570, title: 'DİFERANSİYEL PROB', color: V,
      draw: () => {
        // iki giriş + ortak mod
        circle(ctx, 660, 360, 12, { fill: withAlpha(B, 0.2), stroke: B, lw: 2 });
        circle(ctx, 660, 432, 12, { fill: withAlpha(A, 0.2), stroke: A, lw: 2 });
        line(ctx, 672, 360, 780, 396, { color: 'rgba(220,236,252,0.45)', lw: 2 });
        line(ctx, 672, 432, 780, 396, { color: 'rgba(220,236,252,0.45)', lw: 2 });
        ctx.save(); ctx.beginPath(); ctx.moveTo(780, 366); ctx.lineTo(780, 426); ctx.lineTo(856, 396); ctx.closePath(); ctx.fillStyle = 'rgba(16,14,30,0.95)'; ctx.fill(); ctx.strokeStyle = V; ctx.lineWidth = 2.2; ctx.stroke(); ctx.restore();
        text(ctx, '−', 641, 365, { size: 12, family: 'mono', weight: 700, color: B, align: 'center' });
        text(ctx, '+', 641, 437, { size: 12, family: 'mono', weight: 700, color: A, align: 'center' });
        line(ctx, 856, 396, 930, 396, { color: 'rgba(220,236,252,0.5)', lw: 2 });
        for (let i = 0; i < 4; i++) {
          const s = mod(t * 0.3 + i / 4, 1);
          glowDot(ctx, 682 + s * 190, 396, 2.8, V, 8, Math.sin(s * Math.PI) * 0.7);
        }
        text(ctx, '10 V ortak mod → 10 mV hata', 730, 486, { size: 11.5, family: 'mono', weight: 600, color: V, align: 'center' });
      },
    },
    {
      x: 1050, title: 'AKIM PROBU', color: B,
      draw: () => {
        // tel + pens
        line(ctx, 1110, 392, 1450, 392, { color: withAlpha(A, 0.75), lw: 4 });
        ctx.save(); ctx.strokeStyle = B; ctx.lineWidth = 5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(1280, 392, 52, -0.9, 0.9); ctx.stroke(); ctx.restore();
        line(ctx, 1280, 340, 1280, 300, { color: B, lw: 4 });
        text(ctx, 'I = 2,00 A', 1280, 286, { size: 12, family: 'mono', weight: 700, color: A, align: 'center' });
        text(ctx, 'V = 2,00 V', 1280, 486, { size: 12, family: 'mono', weight: 700, color: B, align: 'center' });
        for (let i = 0; i < 4; i++) {
          const s = mod(t * 0.4 + i / 4, 1);
          glowDot(ctx, 1120 + s * 320, 392, 3, A, 8, Math.sin(s * Math.PI) * 0.7);
        }
      },
    },
  ];
  panels.forEach((p) => {
    panel(ctx, p.x, 222, 460, 344, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: withAlpha(p.color, 0.3), lw: 1.4 });
    text(ctx, p.title, p.x + 20, 252, { size: 11, family: 'mono', weight: 700, color: p.color, ls: 1 });
    p.draw();
  });
  const cards = [
    { l: 'AKTİF PROB', v: '1 pF · 1,59 kΩ', s: '100 MHz’te devreye neredeyse dokunmaz', c: G },
    { l: 'CMRR 60 dB', v: '1000 : 1', s: '20·log₁₀(1000) = 60 dB', c: V },
    { l: 'AKIM PROBU', v: '1 V / A', s: '2 A → 2 V · teli kesmeye gerek yok', c: B },
    { l: 'İZOLASYON', v: 'CAT III 600 V', s: 'yüzen devrede toprak referansına dikkat', c: A },
  ];
  cards.forEach((c, i) => H.readout(ctx, 90 + i * 358, 584, 340, 98, c.l, c.v, { color: c.c, sub: c.s, size: 19 }));
}

function scene4(E) {
  const { ctx, t } = E;
  E.backdrop();
  E.header('Bağlantı Sanatı: Prob Etkisi', '50 MHz’te 10 pF kapasite 318 Ω reaktans demektir. Uzun toprak döngüsü anten gibi gürültü toplar; kısa toprak, doğru telafi ve doğru zayıflama şarttır.');

  // Sol: PCB üzerinde uzun döngü vs kısa yay
  panel(ctx, 90, 222, 660, 344, { r: 18, fill: 'rgba(9,15,27,0.86)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
  text(ctx, 'BAĞLANTI DÜZENİ', 114, 250, { size: 10.5, family: 'mono', weight: 700, color: A, ls: 1 });
  const px = 120, py = 286, pw = 370, ph = 220;
  roundRect(ctx, px, py, pw, ph, 12); ctx.fillStyle = 'rgba(13,40,38,0.9)'; ctx.fill(); ctx.strokeStyle = 'rgba(110,231,168,0.32)'; ctx.lineWidth = 1.4; ctx.stroke();
  // yollar
  for (let i = 0; i < 3; i++) line(ctx, px + 24, py + 60 + i * 52, px + pw - 24, py + 60 + i * 52, { color: i === 0 ? withAlpha(A, 0.75) : 'rgba(255,255,255,0.18)', lw: i === 0 ? 3 : 2 });
  // prob ucu (sağdan)
  const tip = [px + pw - 70, py + 60];
  line(ctx, tip[0], tip[1], px + pw + 130, py - 8, { color: B, lw: 3.4 });
  circle(ctx, tip[0], tip[1], 5.5, { fill: B });
  // uzun toprak döngüsü (kırmızı eğri)
  ctx.save(); ctx.strokeStyle = R; ctx.lineWidth = 2.4; ctx.setLineDash([]);
  ctx.beginPath(); ctx.moveTo(tip[0], tip[1]); ctx.bezierCurveTo(tip[0] - 110, tip[1] + 210, tip[0] - 280, tip[1] + 190, tip[0] - 220, tip[1] + 112); ctx.stroke(); ctx.restore();
  // kısa yay
  line(ctx, tip[0], tip[1], tip[0] - 16, tip[1] + 34, { color: G, lw: 3 });
  text(ctx, 'uzun döngü = anten', px + 40, py + 198, { size: 9.8, family: 'mono', weight: 600, color: R });
  text(ctx, 'kısa yay', tip[0] + 12, tip[1] + 54, { size: 9.8, family: 'mono', weight: 600, color: G });
  // döngü alanı vurgusu
  const pulse = 0.4 + 0.6 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.6), 2);
  ctx.save(); ctx.fillStyle = withAlpha(R, 0.08 * pulse);
  ctx.beginPath(); ctx.ellipse(tip[0] - 120, tip[1] + 120, 130, 70, -0.25, 0, TAU); ctx.fill(); ctx.restore();
  // sağ mini okumalar
  H.readout(ctx, 560, 280, 170, 72, '10 pF @ 50 MHz', '318 Ω', { color: R, sub: 'Xc = 1/(2πfC)', size: 20 });
  H.readout(ctx, 560, 362, 170, 72, '1 pF @ 50 MHz', '3,18 kΩ', { color: G, sub: '10× daha az yükleme', size: 20 });
  H.readout(ctx, 560, 444, 170, 72, 'DÖNGÜ ALANI', 'küçült', { color: A, sub: 'manyetik kuplaj ↓', size: 20 });

  // Sağ: gürültülü vs temiz iz
  const sc = H.screen(ctx, 790, 222, 720, 300, { label: 'PROB ETKİSİ · AYNI SİNYAL', sub: 'uzun toprak vs kısa yay', color: B, cols: 10, rows: 8 });
  // gürültülü iz
  H.trace(ctx, sc, (x) => Math.sin(TAU * (x * 3 - t * 0.3)) * 0.42 + 0.2 * Math.sin(TAU * (x * 21 + t * 2.3)) * Math.sin(x * 11 + t) + 0.08 * Math.sin(TAU * x * 37 - t * 4), { color: R, lw: 2, amp: sc.h * 0.38, glow: 6, alpha: 0.85 });
  // temiz iz
  H.trace(ctx, sc, (x) => Math.sin(TAU * (x * 3 - t * 0.3)) * 0.5, { color: G, lw: 2.8, amp: sc.h * 0.38, glow: 12 });
  text(ctx, 'uzun toprak: gürültü + halka', sc.x + 12, sc.y + 18, { size: 10, family: 'mono', weight: 600, color: R });
  text(ctx, 'kısa toprak: temiz', sc.x + 12, sc.y + 36, { size: 10, family: 'mono', weight: 600, color: G });

  // Alt: kontrol listesi kartları
  const items = [
    { t: '01 · PROBU 10x KONUMUNDA TUT', c: A },
    { t: '02 · TELAFİYİ KARE DALGAYLA KONTROL ET', c: B },
    { t: '03 · KISA TOPRAK YAYI / YAYLI UÇ KULLAN', c: G },
    { t: '04 · BANT GENİŞLİĞİ VE YÜKLEMEYİ HESAPLA', c: V },
  ];
  items.forEach((it, i) => {
    const x = 790 + (i % 2) * 366, y = 536 + Math.floor(i / 2) * 62;
    panel(ctx, x, y, 354, 52, { r: 11, fill: 'rgba(9,15,27,0.82)', stroke: withAlpha(it.c, 0.28), lw: 1.1 });
    circle(ctx, x + 22, y + 26, 5, { fill: it.c });
    text(ctx, it.t, x + 38, y + 31, { size: 10.2, family: 'mono', weight: 600, color: 'rgba(228,240,252,0.86)' });
  });
  text(ctx, 'en iyi osiloskop bile kötü bir probla yanlış gösterir', 90, 612, { size: 12, family: 'display', weight: 600, color: 'rgba(232,242,252,0.68)' });
}

export function renderCh03(E) {
  if (E.sc === 0) scene1(E);
  else if (E.sc === 1) scene2(E);
  else if (E.sc === 2) scene3(E);
  else scene4(E);
}
