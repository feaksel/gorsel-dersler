// Bölüm 05 — Filtreler (5 sahne)
import * as D from '../engine/draw.js';
import * as H from './helpers.js';

const { clamp, lerp, withAlpha, mod, TAU, C } = H;

// ---------------------------------------------------------------------------
// Sahne 1 — Filtre Neyi Süzer?
// ---------------------------------------------------------------------------
function scene1(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Filtre Neyi Süzer?', 'Ekleme kaybı, filtrenin gürültüyü kaç kat azalttığını desibel cinsinden söyler: 20 dB = 10 kat. Filtre tam sınırda, yani kablonun kutuya girdiği yerde olmalıdır.');

  // SOL: filtre öncesi/sonrası spektrum
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'FİLTRE ÖNCESİ / SONRASI — 1 mV GÜRÜLTÜ', accent);
  const gx = L.x + 56, gy = L.y + 74, gw = L.w - 96, gh = 180;
  H.logAxis(ctx, gx, gy, gw, gh, 1e5, 1e9, { ticks: [{ f: 1e5, l: '0,1' }, { f: 1e6, l: '1' }, { f: 1e7, l: '10' }, { f: 1e8, l: '100' }, { f: 1e9, l: '1 GHz' }], yTicks: [{ v: 0, l: '0' }, { v: 50, l: '−40' }, { v: 100, l: '−80' }], yMax: 100, yMin: 0 });
  const peaks = [{ p: 0.22, a: 0.7, w: 0.018 }, { p: 0.46, a: 0.8, w: 0.014 }, { p: 0.68, a: 0.72, w: 0.016 }, { p: 0.86, a: 0.62, w: 0.02 }];
  H.spectrum(ctx, gx, gy, gw, gh, t, { accent, accent2: accent, peaks, floor: 0.28 });
  D.text(ctx, 'önce', gx + 6, gy + 18, { size: 11.5, family: 'mono', weight: 700, color: accent });
  // sonrası: 1 MHz üzeri bastırılmış
  const peaks2 = [{ p: 0.22, a: 0.5, w: 0.018 }, { p: 0.46, a: 0.16, w: 0.014 }, { p: 0.68, a: 0.06, w: 0.016 }, { p: 0.86, a: 0.03, w: 0.02 }];
  const gx2 = L.x + 56, gy2 = L.y + 300, gw2 = L.w - 96, gh2 = 140;
  D.panel(ctx, gx2, gy2, gw2, gh2, { fill: 'rgba(255,255,255,0.025)', stroke: 'rgba(255,255,255,0.07)', r: 10 });
  H.spectrum(ctx, gx2, gy2 + 10, gw2, gh2 - 20, t, { accent: C.green, accent2: accent2, peaks: peaks2, floor: 0.12, scan: true });
  D.text(ctx, 'sonra — 20 dB ekleme kaybı = 10 kat azalma', gx2 + 8, gy2 - 8, { size: 11.5, family: 'mono', weight: 700, color: C.green });
  D.text(ctx, '100 MHz', gx2 + gw2 - 6, gy2 + gh2 + 14, { size: 10, family: 'mono', color: C.dim, align: 'right' });

  // Formül + okuma
  H.card(ctx, L.x + 24, L.y + 476, L.w - 48, 90, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 13 });
  D.text(ctx, 'IL(dB) = 20 · log₁₀(V_filtresiz / V_filtreli)', L.x + 44, L.y + 514, { size: 19, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.text(ctx, '20 dB → 10×   ·   40 dB → 100×   ·   60 dB → 1000×', L.x + 44, L.y + 546, { size: 12.5, family: 'mono', color: accent2 });

  // SAĞ: doğru/yanlış yerleşim
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'FİLTRE NEREYE KONUR? — KUTU SINIRI', accent2);
  // DOĞRU
  const drawBox = (y, good) => {
    const bx = R.x + 36, bw = R.w - 72, bh = 148;
    H.card(ctx, bx, y, bw, bh, { fill: good ? withAlpha(C.green, 0.05) : withAlpha(C.red, 0.05), stroke: good ? withAlpha(C.green, 0.28) : withAlpha(C.red, 0.28), r: 14 });
    D.text(ctx, good ? 'DOĞRU — filtre kutu girişinde' : 'YANLIŞ — filtre içeride, kablo anten gibi', bx + 18, y + 26, { size: 13.5, family: 'mono', weight: 700, color: good ? C.green : C.red });
    const wy = y + 56, wh = 76;
    // dış ortam / kutu duvarı
    D.line(ctx, bx + 150, wy, bx + 150, wy + wh, { color: 'rgba(255,255,255,0.4)', lw: 5 });
    D.text(ctx, 'kablo', bx + 28, wy + 26, { size: 11, family: 'mono', color: C.dim });
    D.text(ctx, 'kutu içi', bx + 166, wy + 26, { size: 11, family: 'mono', color: C.dim });
    // kablo ve akış
    D.line(ctx, bx + 24, wy + 46, bx + 150, wy + 46, { color: withAlpha(accent, 0.6), lw: 3 });
    if (good) {
      // filtre tam duvarda
      D.roundRect(ctx, bx + 132, wy + 24, 36, 46, 6); ctx.fillStyle = withAlpha(C.green, 0.5); ctx.fill(); ctx.strokeStyle = C.green; ctx.lineWidth = 2; ctx.stroke();
      D.line(ctx, bx + 168, wy + 46, bx + 470, wy + 46, { color: withAlpha(C.green, 0.55), lw: 3 });
      H.flow(ctx, (s) => [lerp(bx + 24, bx + 132, s), wy + 46], t, { count: 5, speed: 0.3, size: 3.8, color: accent });
      H.flow(ctx, (s) => [lerp(bx + 170, bx + 470, s), wy + 46], t, { count: 2, speed: 0.22, size: 3, color: C.green, alpha: 0.8 });
      D.text(ctx, 'gürültü duvarda süzülür', bx + 300, wy + 68, { size: 10.5, family: 'mono', color: withAlpha(C.green, 0.85) });
    } else {
      D.roundRect(ctx, bx + 310, wy + 24, 36, 46, 6); ctx.fillStyle = withAlpha(C.red, 0.45); ctx.fill(); ctx.strokeStyle = C.red; ctx.lineWidth = 2; ctx.stroke();
      D.line(ctx, bx + 150, wy + 46, bx + 310, wy + 46, { color: withAlpha(accent, 0.6), lw: 3 });
      D.line(ctx, bx + 346, wy + 46, bx + 480, wy + 46, { color: withAlpha(C.red, 0.6), lw: 3 });
      // filtreden önce kablodan yayılan gürültü
      for (let k = 0; k < 4; k++) {
        const ph = mod(t * 0.5 + k / 4, 1);
        ctx.save(); ctx.globalAlpha = (1 - ph) * 0.7; ctx.strokeStyle = C.red; ctx.lineWidth = 2.2; ctx.shadowColor = C.red; ctx.shadowBlur = 8;
        ctx.beginPath(); ctx.arc(bx + 230, wy + 46, 12 + ph * 46, -0.9, 0.9); ctx.stroke();
        ctx.beginPath(); ctx.arc(bx + 230, wy + 46, 12 + ph * 46, Math.PI - 0.9, Math.PI + 0.9); ctx.stroke(); ctx.restore();
      }
      H.flow(ctx, (s) => [lerp(bx + 150, bx + 468, s), wy + 46], t, { count: 6, speed: 0.3, size: 3.6, color: accent, fadeEnds: false });
      D.text(ctx, 'filtre öncesi kablo ışır, filtreyi kuplajla atlar', bx + 260, wy + 68, { size: 10.5, family: 'mono', color: withAlpha(C.red, 0.9), align: 'center' });
    }
  };
  drawBox(R.y + 56, true);
  drawBox(R.y + 222, false);
  // Alt kurallar
  const rules = [
    ['Filtre girişi ≠ çıkışı', 'Giriş ve çıkış kablolarını ayır, paralel koşma.'],
    ['Gövde = şasi', 'Filtre metal gövdesi şasiye kısa, geniş bağlanır.'],
    ['Empedans bilin', 'Kaynak ve yük empedansına göre filtre karakteri seçilir.'],
  ];
  rules.forEach(([a1, b1], i) => {
    const y = R.y + 398 + i * 58;
    const a = H.ep(u, 0.3 + i * 0.06, 0.44 + i * 0.06);
    H.card(ctx, R.x + 24, y, R.w - 48, 48, { fill: 'rgba(255,255,255,0.03)', stroke: withAlpha(accent2, 0.18), r: 11, alpha: a });
    D.text(ctx, a1, R.x + 40, y + 21, { size: 12.8, family: 'body', weight: 700, color: accent2, alpha: a });
    D.text(ctx, b1, R.x + 40, y + 39, { size: 11, family: 'mono', color: withAlpha(C.soft, 0.9 * a), alpha: a });
  });
}

// ---------------------------------------------------------------------------
// Sahne 2 — Common-Mode ve Diferansiyel Filtreler
// ---------------------------------------------------------------------------
function scene2(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Common-Mode ve Diferansiyel Filtreler', 'Ortak mod şok bobini iki sargıyı aynı çekirdeğe sarar: diferansiyel akılar birbirini götürür, ortak mod akılar toplanır. X kapasitesi hatlar arasında, Y kapasitesi hatlardan toprağa çalışır.');

  // SOL: CM şok bobini
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'ORTAK MOD ŞOK BOBİNİ — AKILAR TOPLANIR / SÖNER', accent);
  const cy = L.y + 196, cx = L.x + L.w / 2;
  // toroid
  D.circle(ctx, cx, cy, 92, { stroke: 'rgba(160,178,210,0.5)', lw: 20 });
  D.circle(ctx, cx, cy, 92, { stroke: withAlpha(accent2, 0.35), lw: 1.4 });
  // iki sargı (sol ve sağ yarım yaylar)
  ctx.save(); ctx.strokeStyle = accent; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(cx, cy, 92, Math.PI * 0.72 + k * 0.1, Math.PI * 0.78 + k * 0.1); ctx.stroke(); }
  ctx.strokeStyle = C.cyan;
  for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(cx, cy, 92, -Math.PI * 0.28 + k * 0.1, -Math.PI * 0.22 + k * 0.1); ctx.stroke(); }
  ctx.restore();
  D.text(ctx, 'N', cx, cy - 6, { size: 20, family: 'display', weight: 600, color: '#f5f8fd', align: 'center' });
  D.text(ctx, 'aynı çekirdek', cx, cy + 16, { size: 10.5, family: 'mono', color: C.dim, align: 'center' });
  // Mod seçimi (görsel otomatik döngü: CM → DM → CM)
  const cmPhase = Math.cos(t * 0.5) > 0;
  // iki iletken: üstten geçer, çekirdekten sarılır, çıkar
  const wy1 = cy - 44, wy2 = cy + 44;
  const xIn = L.x + 70, xOut = L.x + L.w - 70;
  D.line(ctx, xIn, wy1, cx - 100, wy1, { color: withAlpha(accent, 0.6), lw: 2.8 });
  D.line(ctx, cx + 100, wy1, xOut, wy1, { color: withAlpha(accent, 0.6), lw: 2.8 });
  D.line(ctx, xIn, wy2, cx - 100, wy2, { color: withAlpha(C.cyan, 0.6), lw: 2.8 });
  D.line(ctx, cx + 100, wy2, xOut, wy2, { color: withAlpha(C.cyan, 0.6), lw: 2.8 });
  if (cmPhase) {
    // CM: ikisi de sağa
    H.flow(ctx, (s) => [lerp(xIn, xOut, s), wy1], t, { count: 6, speed: 0.3, size: 4, color: accent, fadeEnds: false });
    H.flow(ctx, (s) => [lerp(xIn, xOut, s), wy2], t, { count: 6, speed: 0.3, size: 4, color: C.cyan, fadeEnds: false });
  } else {
    H.flow(ctx, (s) => [lerp(xIn, xOut, s), wy1], t, { count: 6, speed: 0.3, size: 4, color: accent, fadeEnds: false });
    H.flow(ctx, (s) => [lerp(xOut, xIn, s), wy2], t, { count: 6, speed: 0.3, size: 4, color: C.cyan, fadeEnds: false });
  }
  // çekirdek akı okları
  const fluxOn = cmPhase ? 1 : 0.15;
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * TAU + t * 0.6 * (cmPhase ? 1 : 0.25);
    D.glowDot(ctx, cx + Math.cos(a) * 92, cy + Math.sin(a) * 92, 3.4, cmPhase ? accent2 : C.dim, 10, 0.35 + 0.6 * fluxOn);
  }
  H.chip(ctx, cx - 160, L.y + 70, cmPhase ? 'MOD: ORTAK (CM)' : 'MOD: DİFERANSİYEL (DM)', cmPhase ? accent : C.cyan, { size: 12 });
  D.text(ctx, cmPhase ? 'Akılar toplanır → yüksek empedans → gürültü bastırılır' : 'Akılar söner → düşük empedans → sinyal geçer', cx + 160, L.y + 76, { size: 11.6, family: 'mono', weight: 600, color: cmPhase ? C.green : C.cyan, align: 'right' });
  D.text(ctx, 'L_cm = 1 mH', cx - 130, cy + 128, { size: 13, family: 'mono', weight: 700, color: accent });
  D.text(ctx, 'L_kaçak ≈ 10 µH (%1)', cx + 130, cy + 128, { size: 13, family: 'mono', weight: 700, color: C.cyan, align: 'right' });
  // alt: sınırlama notları
  H.card(ctx, L.x + 24, L.y + 388, L.w - 48, 176, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  H.kicker(ctx, L.x + 44, L.y + 416, 'SEÇİM VE SINIRLAR', accent2);
  const notes = [
    ['Anma akımı', 'Sargı telinin taşıyabileceği sürekli akım; doyum akımının altında kalınmalı.'],
    ['Kaçak endüktans', 'DM’ye küçük bir katkı sağlar; yalnız başına DM filtresi değildir.'],
    ['Gerilim ve güvenlik', 'Şebeke filtrelerinde yalıtım, kaçak akım ve sertifikasyon zorunludur.'],
  ];
  notes.forEach(([a1, b1], i) => {
    const y = L.y + 444 + i * 38;
    D.text(ctx, a1, L.x + 44, y, { size: 12, family: 'mono', weight: 700, color: accent2, maxWidth: 190 });
    D.text(ctx, b1, L.x + 246, y, { size: 11.4, family: 'body', weight: 500, color: C.soft, maxWidth: L.w - 290 });
  });

  // SAĞ: X ve Y kapasiteleri
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'X VE Y KAPASİTELERİ — HAT ARASI / HAT–TOPRAK', accent2);
  const lx0 = R.x + 70, lx1 = R.x + R.w - 70;
  // üç iletken: L, N, PE
  const ys = [R.y + 100, R.y + 190, R.y + 322];
  const labels = ['L (faz)', 'N (nötr)', 'PE (koruma toprağı)'];
  const cols = [accent, accent, C.green];
  ys.forEach((y, i) => {
    D.line(ctx, lx0, y, lx1, y, { color: withAlpha(cols[i], 0.6), lw: 3 });
    D.text(ctx, labels[i], lx0, y - 14, { size: 11.5, family: 'mono', weight: 600, color: cols[i] });
    H.flow(ctx, (s) => [lerp(lx0, lx1, s), y], t + i * 0.2, { count: 4, speed: 0.26, size: 3.4, color: cols[i], alpha: i === 2 ? 0.5 : 0.85 });
  });
  // X kapasitesi (L-N arası)
  const xX = R.x + 220;
  D.line(ctx, xX, ys[0], xX, ys[1] - 10, { color: C.cyan, lw: 2.4 });
  D.line(ctx, xX - 24, ys[1] - 10, xX + 24, ys[1] - 10, { color: C.cyan, lw: 3.4 });
  D.line(ctx, xX - 24, ys[1] + 2, xX + 24, ys[1] + 2, { color: C.cyan, lw: 3.4 });
  D.line(ctx, xX, ys[1] + 2, xX, ys[1], { color: C.cyan, lw: 2.4 });
  D.tag(ctx, xX, ys[0] + 38, 'X kapasitesi', C.cyan, { size: 11.5, align: 'center' });
  D.text(ctx, 'DM gürültüyü L–N arasında süzer', xX, ys[1] + 32, { size: 10.5, family: 'mono', color: C.dim, align: 'center' });
  // Y kapasiteleri (L-PE, N-PE)
  const yY = R.x + 440;
  D.line(ctx, yY, ys[0], yY, ys[2] - 10, { color: C.green, lw: 2.4 });
  D.line(ctx, yY - 22, ys[2] - 10, yY + 22, ys[2] - 10, { color: C.green, lw: 3.4 });
  D.line(ctx, yY - 22, ys[2] + 2, yY + 22, ys[2] + 2, { color: C.green, lw: 3.4 });
  D.line(ctx, yY, ys[2] + 2, yY, ys[2], { color: C.green, lw: 2.4 });
  D.circle(ctx, yY, ys[1], 4, { fill: C.green });
  D.tag(ctx, yY + 80, ys[0] + 82, 'Y kapasitesi', C.green, { size: 11.5, align: 'center' });
  // kaçak akım oku
  H.flow(ctx, (s) => [lerp(yY, yY, s), lerp(ys[0] + 12, ys[2] - 14, s)], t, { count: 2, speed: 0.4, size: 3, color: C.green, fadeEnds: false });
  D.text(ctx, '50 Hz kaçak akımı PE’ye akar — sınırlıdır', yY + 92, ys[2] - 6, { size: 10.5, family: 'mono', color: withAlpha(C.green, 0.85), align: 'center' });
  // Bilgi kartları
  H.card(ctx, R.x + 24, R.y + 386, R.w - 48, 110, { fill: withAlpha(C.cyan, 0.05), stroke: withAlpha(C.cyan, 0.22), r: 13 });
  D.text(ctx, 'X kapasitesi (hat–hat)', R.x + 44, R.y + 416, { size: 14.5, family: 'display', weight: 600, color: C.cyan });
  D.paragraph(ctx, 'Diferansiyel mod gürültüyü süzer; şebeke gerilimine dayanıklı X sınıfı (X1/X2) seçilir; arıza halinde güvenli boşalma direnci gerekir.', R.x + 44, R.y + 440, R.w - 88, { size: 11.6, weight: 500, color: C.soft, lh: 1.46, maxLines: 2 });
  H.card(ctx, R.x + 24, R.y + 508, R.w - 48, 66, { fill: withAlpha(C.green, 0.06), stroke: withAlpha(C.green, 0.25), r: 13 });
  D.text(ctx, 'Y kapasitesi (hat–toprak)', R.x + 44, R.y + 534, { size: 13.5, family: 'display', weight: 600, color: C.green });
  D.text(ctx, 'Ortak modu süzer; kaçak akım sınırı (µA–mA) ve Y sınıfı güvenlik şartı vardır.', R.x + 236, R.y + 534, { size: 10.8, family: 'mono', color: C.soft, maxWidth: R.w - 280 });
  D.text(ctx, 'Tipik değerler: X 0,1–1 µF · Y 1–4,7 nF', R.x + 236, R.y + 554, { size: 10.4, family: 'mono', color: C.dim, maxWidth: R.w - 280 });
}

// ---------------------------------------------------------------------------
// Sahne 3 — Ferrit Boncuk: Kayıplı İndüktör
// ---------------------------------------------------------------------------
function scene3(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Ferrit Boncuk: Kayıplı İndüktör', 'Ferrit boncuk yüksek frekansta kayıplı hale gelir: Z = R + jX. Hedef frekansta dirençli bileşen baskındır ve yüksek frekanslı akımı ısıya çevirir. Seçim, hedef frekans ve akıma göre yapılır.');

  // SOL: boncuk + kablo demeti
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'BONCUK NASIL ÇALIŞIR? — KAYIPLI EMPEDANS', accent);
  const cy = L.y + 196;
  // kablo demeti
  D.line(ctx, 120, cy - 14, 770, cy - 14, { color: withAlpha(accent, 0.6), lw: 3 });
  D.line(ctx, 120, cy + 14, 770, cy + 14, { color: withAlpha(accent, 0.6), lw: 3 });
  // ferrit boncuk gövdesi
  D.roundRect(ctx, 390, cy - 46, 140, 92, 26); ctx.fillStyle = 'rgba(70,82,108,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha(accent2, 0.8); ctx.lineWidth = 2.4; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.rect(390, cy - 46, 140, 92); ctx.clip();
  ctx.strokeStyle = withAlpha('#ffffff', 0.1); ctx.lineWidth = 1;
  for (let d = -60; d < 160; d += 12) { ctx.beginPath(); ctx.moveTo(390 + d, cy - 46); ctx.lineTo(390 + d + 70, cy + 46); ctx.stroke(); }
  ctx.restore();
  D.text(ctx, 'ferrit boncuk', 460, cy + 74, { size: 13, family: 'mono', weight: 600, color: accent2, align: 'center' });
  // içinden geçen akım noktaları: boncukta yavaşlar/kaybolur
  for (let k = 0; k < 8; k++) {
    const s = mod(k / 8 + t * 0.24, 1);
    const x = 120 + s * 650;
    const inside = x > 390 && x < 530;
    const y = cy + (k % 2 ? 14 : -14);
    if (inside) {
      // ısı dalgası
      const heat = 0.4 + 0.6 * Math.abs(Math.sin(t * 6 + k));
      D.glowDot(ctx, x, y, 3.4, C.red, 12, heat);
      for (let h = 0; h < 3; h++) {
        const hx = 410 + h * 48;
        D.plot(ctx, (sv) => Math.sin(sv * TAU * 2 + t * 5 + h) * 0.5, { x: hx, y: cy - 62 - 6 * Math.abs(Math.sin(t * 3 + h)), w: 28, amp: -7, color: withAlpha(C.red, 0.55 + 0.3 * Math.sin(t * 4 + h)), lw: 1.6, samples: 30 });
      }
    } else D.glowDot(ctx, x, y, 3.6, accent, 12, 0.85);
  }
  D.text(ctx, 'ortak mod akım', 180, cy - 88, { size: 11.5, family: 'mono', weight: 600, color: accent });
  D.text(ctx, 'ısı', 460, cy - 86, { size: 11.5, family: 'mono', weight: 600, color: C.red, align: 'center' });
  D.text(ctx, 'kalan gürültü azalır', 690, cy - 88, { size: 11.5, family: 'mono', weight: 600, color: C.green, align: 'right' });
  // 3 seçim kartı
  const crits = [
    { t: '1 · Hedef frekans', d: 'Empedans eğrisinin tepe noktası gürültü frekansına yakın olmalı. 100 MHz için 600 Ω’luk boncuk 30 MHz’de daha zayıftır.', c: accent2 },
    { t: '2 · Akım ve doyum', d: 'DC akım arttıkça çekirdek doyuma yaklaşır, R düşer. Anma akımı ve sıcaklık artışı kontrol edilir.', c: accent },
    { t: '3 · Kayıp, kısa devre değil', d: 'Boncuk bir ekran ya da “sihirli” filtre değildir; yalnızca seri hattaki yüksek frekanslı akıma empedans ekler.', c: C.cyan },
  ];
  crits.forEach((c, i) => {
    const y = L.y + 300 + i * 88;
    const a = H.ep(u, 0.12 + i * 0.08, 0.26 + i * 0.08);
    H.card(ctx, L.x + 24, y, L.w - 48, 78, { fill: withAlpha(c.c, 0.05), stroke: withAlpha(c.c, 0.22), r: 13, alpha: a });
    D.text(ctx, c.t, L.x + 42, y + 26, { size: 13.8, family: 'display', weight: 600, color: c.c, alpha: a });
    D.paragraph(ctx, c.d, L.x + 42, y + 46, L.w - 84, { size: 11.4, weight: 500, color: withAlpha(C.soft, 0.92 * a), lh: 1.42, maxLines: 2 });
  });

  // SAĞ: empedans eğrisi
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'Z = R + jX — 600 Ω @ 100 MHz BONCUK MODELİ', accent2);
  const gx = R.x + 64, gy = R.y + 78, gw = R.w - 108, gh = 300;
  const fMin = 1e6, fMax = 1e10, zMax = 1200;
  const px = (f) => gx + (Math.log10(f / fMin) / Math.log10(fMax / fMin)) * gw;
  const py = (z) => gy + gh - (clamp(z, 0, zMax) / zMax) * gh;
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
  [1e6, 1e7, 1e8, 1e9, 1e10].forEach((f) => { ctx.beginPath(); ctx.moveTo(px(f), gy); ctx.lineTo(px(f), gy + gh); ctx.stroke(); });
  [0, 300, 600, 900, 1200].forEach((z) => { ctx.beginPath(); ctx.moveTo(gx, py(z)); ctx.lineTo(gx + gw, py(z)); ctx.stroke(); });
  ctx.restore();
  D.line(ctx, gx, gy - 6, gx, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  D.line(ctx, gx, gy + gh, gx + gw + 8, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  [[1e6, '1 MHz'], [1e7, '10 MHz'], [1e8, '100 MHz'], [1e9, '1 GHz'], [1e10, '10 GHz']].forEach(([f, l], i) => D.text(ctx, l, px(f), gy + gh + 20, { size: 10.5, family: 'mono', color: C.dim, align: i === 0 ? 'left' : i === 4 ? 'right' : 'center' }));
  [0, 300, 600, 900, 1200].forEach((z) => D.text(ctx, `${z}`, gx - 10, py(z), { size: 10.5, family: 'mono', color: C.dim, align: 'right', baseline: 'middle' }));
  D.text(ctx, 'Ω', gx - 10, gy - 14, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });
  const bead = (f) => { const u2 = f / 100e6; const R2 = 2 * 600 * u2 / (1 + u2 * u2); const X2 = 0.45 * 600 * (1 - u2) / (1 + u2 * u2); return { R: R2, X: X2, Z: Math.hypot(R2, X2) }; };
  const drawB = (sel, col, lw, dash, a = 1) => {
    ctx.save(); ctx.beginPath();
    for (let j = 0; j <= 140; j++) { const f = fMin * Math.pow(fMax / fMin, j / 140); const z = sel(bead(f)); const xx = px(f), yy = py(z); if (j === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
    ctx.strokeStyle = withAlpha(col, a); ctx.lineWidth = lw; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash); else { ctx.shadowColor = col; ctx.shadowBlur = 12; } ctx.stroke(); ctx.restore();
  };
  const ka = H.ep(u, 0.1, 0.26);
  drawB((b) => b.Z, accent2, 3.2, null, ka);
  drawB((b) => b.R, C.green, 2.2, [6, 5], ka);
  drawB((b) => b.X, C.cyan, 2.2, [3, 5], ka);
  // 100 MHz ve 30 MHz işaretçiler
  const m1 = bead(100e6), m2 = bead(30e6);
  [[100e6, m1.Z, '100 MHz'], [30e6, m2.Z, '30 MHz']].forEach(([ff, zz, l], i) => {
    D.line(ctx, px(ff), py(zz), px(ff), gy + gh, { color: 'rgba(255,255,255,0.16)', lw: 1.2, dash: [4, 5] });
    D.glowDot(ctx, px(ff), py(zz), 5.5 * (1 + 0.15 * Math.sin(t * 3 + i)), '#fff', 14, 1);
    H.chip(ctx, px(ff) - (i === 0 ? 158 : 6), py(zz) - 34, `${l}: ${Math.round(zz)} Ω`, accent2, { size: 10.4, align: i === 0 ? 'left' : 'right' });
  });
  // lejant + formül
  [{ l: '|Z|', c: accent2, d: false }, { l: 'R (kayıp)', c: C.green, d: true }, { l: 'X', c: C.cyan, d: true }].forEach((it, i) => {
    const lx = R.x + 28 + i * 150, ly2 = R.y + 400;
    D.line(ctx, lx, ly2, lx + 20, ly2, { color: it.c, lw: 2.6, dash: it.d ? [5, 4] : null });
    D.text(ctx, it.l, lx + 28, ly2 + 4, { size: 11.4, family: 'mono', color: C.soft });
  });
  H.card(ctx, R.x + 24, R.y + 428, R.w - 48, 132, { fill: withAlpha(accent2, 0.05), stroke: withAlpha(accent2, 0.2), r: 13 });
  D.text(ctx, 'Seri empedansın ekleme kaybı (50 Ω sistem):', R.x + 44, R.y + 460, { size: 12, family: 'mono', color: C.soft });
  D.text(ctx, 'IL = 20·log₁₀(1 + |Z| / 50)', R.x + 44, R.y + 494, { size: 21, family: 'mono', weight: 600, color: '#f5f8fd' });
  D.text(ctx, '100 MHz’de 600 Ω → 20·log₁₀(1 + 12) ≈ 22,3 dB (yalın boncuk, kayıpsız eşleşme varsayımıyla)', R.x + 44, R.y + 526, { size: 11, family: 'mono', color: C.dim, maxWidth: R.w - 88 });
  D.text(ctx, 'Gerçekte hat empedansı, boncuk konumu ve rezonanslarla sonuç değişir; ön uyumlulukta ölçülerek doğrulanır.', R.x + 44, R.y + 546, { size: 10.4, family: 'mono', color: C.dim, maxWidth: R.w - 88 });
}

// ---------------------------------------------------------------------------
// Sahne 4 — LC, Pi ve Merdiven Filtreler
// ---------------------------------------------------------------------------
function scene4(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('LC, Pi ve Merdiven Filtreler', 'Pasif alçak geçiren filtrenin kesim dikliği mertebeyle artar: 1. mertebe −20, 2. mertebe −40, 3. mertebe −60 dB/dekad. Ama rezonans ve parazitikler bu ideal eğriyi sınırlar.');

  // SOL: topolojiler
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'ÜÇ TOPOLOJİ — MERTEBE VE EĞİM', accent);
  const topos = [
    { t: '1. mertebe — RC / RL', slope: '−20 dB/dekad', c: C.cyan, kind: 1 },
    { t: '2. mertebe — LC', slope: '−40 dB/dekad', c: accent2, kind: 2 },
    { t: '3. mertebe — Pi (C–L–C)', slope: '−60 dB/dekad', c: accent, kind: 3 },
  ];
  topos.forEach((tp, i) => {
    const y = L.y + 58 + i * 150;
    const a = H.ep(u, 0.06 + i * 0.08, 0.2 + i * 0.08);
    H.card(ctx, L.x + 24, y, L.w - 48, 130, { fill: withAlpha(tp.c, 0.05), stroke: withAlpha(tp.c, 0.22), r: 14, alpha: a });
    D.text(ctx, tp.t, L.x + 42, y + 30, { size: 15.5, family: 'display', weight: 600, color: tp.c, alpha: a });
    D.text(ctx, tp.slope, L.x + L.w - 42, y + 30, { size: 13, family: 'mono', weight: 700, color: tp.c, align: 'right', alpha: a });
    const sy = y + 82, sx0 = L.x + 52, sx1 = L.x + L.w - 52;
    D.line(ctx, sx0, sy, sx1, sy, { color: withAlpha('#ffffff', 0.35 * a), lw: 2.4 });
    if (tp.kind === 1) {
      // R seri (kutu) + C şönt
      H.resistor(ctx, L.x + 250, sy, 86, 'R', tp.c, { alpha: a });
      D.circle(ctx, L.x + 420, sy, 3.6, { fill: withAlpha(tp.c, a) });
      D.line(ctx, L.x + 420, sy, L.x + 420, sy + 22, { color: withAlpha(tp.c, a), lw: 2.4 });
      H.capacitor(ctx, L.x + 420, sy + 30, 'C', tp.c, { alpha: a, plate: 30 });
      D.line(ctx, L.x + 420, sy + 38, L.x + 420, sy + 48, { color: withAlpha(tp.c, a), lw: 2.2 });
      D.line(ctx, L.x + 404, sy + 48, L.x + 436, sy + 48, { color: withAlpha('#ffffff', 0.3 * a), lw: 2 });
    } else if (tp.kind === 2) {
      H.inductor(ctx, L.x + 220, sy, 110, 'L', tp.c, { alpha: a, labelDy: 24 });
      D.circle(ctx, L.x + 430, sy, 3.6, { fill: withAlpha(tp.c, a) });
      D.line(ctx, L.x + 430, sy, L.x + 430, sy + 22, { color: withAlpha(tp.c, a), lw: 2.4 });
      H.capacitor(ctx, L.x + 430, sy + 30, 'C', tp.c, { alpha: a, plate: 30 });
      D.line(ctx, L.x + 430, sy + 38, L.x + 430, sy + 48, { color: withAlpha(tp.c, a), lw: 2.2 });
      D.line(ctx, L.x + 414, sy + 48, L.x + 446, sy + 48, { color: withAlpha('#ffffff', 0.3 * a), lw: 2 });
    } else {
      // C1 şönt, L seri, C2 şönt
      [[L.x + 250, 'C1'], [L.x + 500, 'C2']].forEach(([cx2, lab]) => {
        D.circle(ctx, cx2, sy, 3.6, { fill: withAlpha(tp.c, a) });
        D.line(ctx, cx2, sy, cx2, sy + 22, { color: withAlpha(tp.c, a), lw: 2.4 });
        H.capacitor(ctx, cx2, sy + 30, lab, tp.c, { alpha: a, plate: 28 });
        D.line(ctx, cx2, sy + 38, cx2, sy + 48, { color: withAlpha(tp.c, a), lw: 2.2 });
        D.line(ctx, cx2 - 14, sy + 48, cx2 + 14, sy + 48, { color: withAlpha('#ffffff', 0.3 * a), lw: 2 });
      });
      H.inductor(ctx, L.x + 330, sy, 90, 'L', tp.c, { alpha: a, labelDy: 24 });
    }
    H.flow(ctx, (s) => [lerp(sx0, sx1, s), sy], t + i * 0.3, { count: 5, speed: 0.3, size: 3.2, color: tp.c, alpha: 0.75 * a, fadeEnds: false });
  });

  // SAĞ: Bode eğrileri
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'GENLİK YANITI — fc = 100 kHz, FARKLI Q', accent2);
  const gx = R.x + 62, gy = R.y + 76, gw = R.w - 106, gh = 280;
  const fMin = 1e4, fMax = 1e9, dbMax = 90;
  const px = (f) => gx + (Math.log10(f / fMin) / Math.log10(fMax / fMin)) * gw;
  const py = (db) => gy + gh - (clamp(-db, 0, dbMax) / dbMax) * gh;
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
  [1e4, 1e5, 1e6, 1e7, 1e8, 1e9].forEach((f) => { ctx.beginPath(); ctx.moveTo(px(f), gy); ctx.lineTo(px(f), gy + gh); ctx.stroke(); });
  [0, 20, 40, 60, 80].forEach((d) => { ctx.beginPath(); ctx.moveTo(gx, py(-d)); ctx.lineTo(gx + gw, py(-d)); ctx.stroke(); });
  ctx.restore();
  D.line(ctx, gx, gy - 6, gx, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  D.line(ctx, gx, gy + gh, gx + gw + 8, gy + gh, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
  [[1e4, '10 kHz'], [1e5, '100 kHz'], [1e6, '1 MHz'], [1e7, '10 MHz'], [1e8, '100 MHz'], [1e9, '1 GHz']].forEach(([f, l], i) => D.text(ctx, l, px(f), gy + gh + 20, { size: 10.3, family: 'mono', color: C.dim, align: i === 0 ? 'left' : i === 5 ? 'right' : 'center' }));
  [0, 20, 40, 60, 80].forEach((d) => D.text(ctx, `−${d}`, gx - 10, py(-d), { size: 10.5, family: 'mono', color: C.dim, align: 'right', baseline: 'middle' }));
  D.text(ctx, 'dB', gx - 10, gy - 14, { size: 10.5, family: 'mono', color: C.dim, align: 'right' });
  // fc çizgisi
  D.line(ctx, px(1e5), gy, px(1e5), gy + gh, { color: withAlpha(C.green, 0.4), lw: 1.3, dash: [4, 5] });
  D.text(ctx, 'fc', px(1e5)+6, gy + 16, { size: 10.5, family: 'mono', color: C.green });
  const fc = 1e5;
  // 1. mertebe: −20log10(sqrt(1+(f/fc)^2))
  const m1 = (f) => -10 * Math.log10(1 + Math.pow(f / fc, 2));
  // 2. mertebe: -10log10((1-r^2)^2 + (r/Q)^2)
  const m2 = (f, Q) => -10 * Math.log10(Math.pow(1 - Math.pow(f / fc, 2), 2) + Math.pow((f / fc) / Q, 2));
  // 3. mertebe Pi: 60 dB/dec yaklaşık, biraz altında: -10log10(1+(f/fc)^6)
  const m3 = (f) => -10 * Math.log10(1 + Math.pow(f / fc, 6));
  const curves = [
    { fn: (f) => m1(f), c: C.cyan, l: '1. mertebe −20 dB/dek', dash: [6, 5], a: 0.9 },
    { fn: (f) => m2(f, 0.7), c: C.red, l: 'LC (Q=0,7) — sönümlü', dash: [3, 5], a: 0.8 },
    { fn: (f) => m2(f, 4), c: accent2, l: 'LC (Q=4) — rezonans tepe', dash: null, a: 1 },
    { fn: (f) => m3(f), c: accent, l: 'Pi — 3. mertebe −60 dB/dek', dash: null, a: 1 },
  ];
  curves.forEach((cv, i) => {
    const a = H.ep(u, 0.1 + i * 0.06, 0.26 + i * 0.06) * cv.a;
    ctx.save(); ctx.beginPath();
    for (let j = 0; j <= 150; j++) { const f = fMin * Math.pow(fMax / fMin, j / 150); const yy = py(cv.fn(f)); const xx = px(f); if (j === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
    ctx.strokeStyle = withAlpha(cv.c, a); ctx.lineWidth = cv.dash ? 2 : 3; ctx.lineJoin = 'round'; if (cv.dash) ctx.setLineDash(cv.dash); else { ctx.shadowColor = cv.c; ctx.shadowBlur = 10; } ctx.stroke(); ctx.restore();
  });
  // Rezonans tepesi işaretçisi (Q=4 → 12 dB tepe)
  D.glowDot(ctx, px(fc), py(m2(fc, 4)), 5.5 * (1 + 0.15 * Math.sin(t * 3)), '#fff', 14, 1);
  H.chip(ctx, px(fc) + 14, py(m2(fc, 4)) - 26, 'Q=4 → +12 dB tepe!', accent2, { size: 10.4 });
  // lejant
  curves.forEach((cv, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const lx = R.x + 28 + col * 316, ly2 = R.y + 394 + row * 24;
    D.line(ctx, lx, ly2, lx + 22, ly2, { color: cv.c, lw: 2.6, dash: cv.dash });
    D.text(ctx, cv.l, lx + 30, ly2 + 4, { size: 10.8, family: 'mono', color: C.soft });
  });
  // Uyarı kutusu
  H.card(ctx, R.x + 24, R.y + 448, R.w - 48, 112, { fill: withAlpha(C.red, 0.05), stroke: withAlpha(C.red, 0.22), r: 13 });
  H.kicker(ctx, R.x + 44, R.y + 474, 'REZONANS VE PARAZİTİK TUZAKLARI', C.red, { size: 10.5 });
  D.paragraph(ctx, 'Kaynak/yük empedansıyla birleşen LC devresi, köşe frekansında gürültüyü yükseltebilir: sönümleme direnci veya kayıplı ferrit gerekir. Kapasitörün ESL’i ve direncinin parazitik endüktansı, yüksek frekansta filtreyi kendi kendine kısa devre ettirir. Bu yüzden gerçek filtrede küçük paket, kısa bacak ve düşük endüktanslı dönüş şarttır.', R.x + 44, R.y + 498, R.w - 88, { size: 11.6, weight: 500, color: C.soft, lh: 1.46, maxLines: 4 });
}

// ---------------------------------------------------------------------------
// Sahne 5 — Panel Filtresi ve Feedthrough
// ---------------------------------------------------------------------------
function scene5(E) {
  const { ctx, u, t, accent, accent2 } = E;
  E.header('Panel Filtresi ve Feedthrough', 'Kutuya giren her kablo bir kapıdır. Feedthrough kapasite, filtreli konnektör ve panel filtresi gürültüyü tam olarak sınırda, yani metal gövdeyi deldiği noktada durdurur.');

  // SOL: panel kesiti — doğru yerleşim
  const L = { x: 70, y: 190, w: 760, h: 590 };
  H.card(ctx, L.x, L.y, L.w, L.h);
  H.kicker(ctx, L.x + 24, L.y + 32, 'KUTU DUVARI KESİTİ — FİLTRE SINIRDA', accent);
  const wallX = L.x + 330, wallH = 300, wallY = L.y + 150;
  // metal duvar
  ctx.save(); const wg = ctx.createLinearGradient(wallX, 0, wallX + 36, 0); wg.addColorStop(0, 'rgba(130,145,175,0.7)'); wg.addColorStop(1, 'rgba(60,72,100,0.8)');
  ctx.fillStyle = wg; ctx.fillRect(wallX, wallY, 36, wallH); ctx.strokeStyle = withAlpha(accent, 0.6); ctx.lineWidth = 2; ctx.strokeRect(wallX, wallY, 36, wallH); ctx.restore();
  D.text(ctx, 'şasi / gövde duvarı', wallX + 18, wallY + wallH + 22, { size: 11, family: 'mono', weight: 600, color: C.soft, align: 'center' });
  D.text(ctx, 'DIŞARI (kablo)', L.x + 28, wallY + 16, { size: 11, family: 'mono', weight: 700, color: accent, ls: 0.5 });
  D.text(ctx, 'İÇERİ (devre)', wallX + 66, wallY + 16, { size: 11, family: 'mono', weight: 700, color: C.green, ls: 0.5 });

  // Feedthrough kapasite (üst yol)
  const fy = wallY + 74;
  D.line(ctx, L.x + 34, fy, wallX - 26, fy, { color: withAlpha(accent, 0.65), lw: 3 });
  H.flow(ctx, (s) => [lerp(L.x + 34, wallX - 26, s), fy], t, { count: 5, speed: 0.32, size: 3.8, color: accent });
  // feedthrough gövdesi
  D.roundRect(ctx, wallX - 28, fy - 26, 92, 52, 8); ctx.fillStyle = withAlpha(accent2, 0.2); ctx.fill(); ctx.strokeStyle = accent2; ctx.lineWidth = 2.4; ctx.stroke();
  D.line(ctx, wallX + 4, fy - 8, wallX + 4, fy + 8, { color: accent2, lw: 3 });
  D.line(ctx, wallX + 18, fy - 8, wallX + 18, fy + 8, { color: accent2, lw: 3 });
  D.text(ctx, 'feedthrough C', wallX + 18, fy - 36, { size: 11, family: 'mono', weight: 700, color: accent2, align: 'center' });
  D.line(ctx, wallX + 64, fy, wallX + 380, fy, { color: withAlpha(C.green, 0.6), lw: 3 });
  // drenaj oku (gövdeye)
  H.flow(ctx, (s) => [lerp(wallX + 20, wallX + 20, s), lerp(fy + 12, wallY + wallH - 6, s)], t, { count: 3, speed: 0.5, size: 3.2, color: C.green, fadeEnds: false });
  D.text(ctx, 'gürültü doğrudan şasiye drene olur', wallX + 70, fy + 26, { size: 10.8, family: 'mono', color: C.green });
  // akış: içeriye az gürültü
  H.flow(ctx, (s) => [lerp(wallX + 66, wallX + 380, s), fy], t, { count: 2, speed: 0.22, size: 3, color: C.green, alpha: 0.65 });

  // Filtreli konnektör (alt yol)
  const cy2 = wallY + 200;
  D.line(ctx, L.x + 34, cy2, wallX + 10, cy2, { color: withAlpha(accent, 0.65), lw: 3 });
  D.roundRect(ctx, wallX - 16, cy2 - 34, 70, 68, 8); ctx.fillStyle = 'rgba(120,132,160,0.4)'; ctx.fill(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 2.4; ctx.stroke();
  for (let k = 0; k < 4; k++) D.circle(ctx, wallX + 6 + (k % 2) * 26, cy2 - 12 + Math.floor(k / 2) * 24, 6, { fill: withAlpha(C.cyan, 0.5), stroke: withAlpha(C.cyan, 0.8), lw: 1.2 });
  D.text(ctx, 'filtreli konnektör', wallX + 19, cy2 + 54, { size: 11, family: 'mono', weight: 700, color: C.cyan, align: 'center' });
  D.line(ctx, wallX + 54, cy2, wallX + 380, cy2, { color: withAlpha(C.green, 0.6), lw: 3 });
  H.flow(ctx, (s) => [lerp(L.x + 34, wallX - 16, s), cy2], t, { count: 4, speed: 0.3, size: 3.6, color: accent });
  H.flow(ctx, (s) => [lerp(wallX + 54, wallX + 380, s), cy2], t + 0.4, { count: 2, speed: 0.22, size: 3, color: C.green, alpha: 0.6 });
  // kötü: filtre içeride
  H.card(ctx, L.x + 24, L.y + 456, L.w - 48, 106, { fill: withAlpha(C.red, 0.05), stroke: withAlpha(C.red, 0.22), r: 13 });
  D.text(ctx, 'YANLIŞ: filtre içeride, giriş–çıkış kabloları paralel', L.x + 44, L.y + 486, { size: 13.5, family: 'body', weight: 700, color: C.red });
  // paralel kablo kuplajı görseli
  D.line(ctx, L.x + 44, L.y + 512, L.x + 300, L.y + 512, { color: withAlpha(accent, 0.6), lw: 3 });
  D.line(ctx, L.x + 44, L.y + 532, L.x + 300, L.y + 532, { color: withAlpha(C.green, 0.6), lw: 3 });
  for (let k = 0; k < 3; k++) {
    const ph = mod(t * 0.6 + k / 3, 1);
    ctx.save(); ctx.globalAlpha = (1 - ph) * 0.75; ctx.strokeStyle = C.red; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(L.x + 140 + k * 50, L.y + 522, 6 + ph * 22, 0, TAU); ctx.stroke(); ctx.restore();
  }
  D.text(ctx, 'giriş kablosundaki gürültü çıkış kablosuna atlar; filtre devre dışı kalır', L.x + 330, L.y + 526, { size: 11, family: 'mono', color: C.soft, maxWidth: L.w - 370 });

  // SAĞ: seçenek kartları ve kurallar
  const R = { x: 860, y: 190, w: 670, h: 590 };
  H.card(ctx, R.x, R.y, R.w, R.h);
  H.kicker(ctx, R.x + 24, R.y + 32, 'FİLTRE TİPLERİ VE YERLEŞİM KURALLARI', accent2);
  const types = [
    { t: 'Feedthrough kapasite', d: 'İletkeni çevreleyen metal gövde; sinyal hattını çok düşük endüktansla şasiye bağlar. Tek hat için idealdir.', c: accent2 },
    { t: 'Filtreli konnektör', d: 'Çok pimli konnektörde her pim için ayrı LC / kapasite; konektör gövdesi şasiye doğrudan oturur.', c: C.cyan },
    { t: 'Panel filtresi', d: 'Şebeke veya güç hattı için kutu duvarına vidalanan LC/Pi filtre; gövde şasiyle geniş temas eder.', c: accent },
  ];
  types.forEach((tp, i) => {
    const y = R.y + 56 + i * 112;
    const a = H.ep(u, 0.08 + i * 0.08, 0.22 + i * 0.08);
    H.card(ctx, R.x + 24, y, R.w - 48, 98, { fill: withAlpha(tp.c, 0.05), stroke: withAlpha(tp.c, 0.22), r: 13, alpha: a });
    D.text(ctx, tp.t, R.x + 42, y + 30, { size: 15.5, family: 'display', weight: 600, color: tp.c, alpha: a });
    D.paragraph(ctx, tp.d, R.x + 42, y + 52, R.w - 88, { size: 12, weight: 500, color: withAlpha(C.soft, 0.92 * a), lh: 1.44, maxLines: 2 });
    D.roundRect(ctx, R.x + 42, y + 84, 140, 3, 1.5); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    D.roundRect(ctx, R.x + 42, y + 84, 140 * (0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.2 + i * 1.6), 2)), 3, 1.5); ctx.fillStyle = withAlpha(tp.c, 0.8 * a); ctx.fill();
  });
  // Kontrol listesi mini
  H.card(ctx, R.x + 24, R.y + 400, R.w - 48, 162, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 14 });
  H.kicker(ctx, R.x + 44, R.y + 428, 'PANEL FİLTRESİ — YERLEŞİM KONTROLÜ', accent, { size: 10.5 });
  const checks = [
    'Filtre metal gövdesi şasiye kısa vidalarla, boyasız temasla bağlandı mı?',
    'Giriş kablosu ile çıkış kablosu birbirinden uzak ve ayrı demetlerde mi?',
    'Toprak bağlantısı uzun tel yerine kısa, geniş şerit veya doğrudan temas mı?',
    'Y kapasiteleri kaçak akım ve gerilim dayanımı açısından güvenli mi?',
  ];
  checks.forEach((c, i) => {
    const y = R.y + 452 + i * 26;
    D.roundRect(ctx, R.x + 44, y - 10, 13, 13, 3.5); ctx.strokeStyle = withAlpha(C.green, 0.7); ctx.lineWidth = 1.5; ctx.stroke();
    D.text(ctx, c, R.x + 66, y + 1, { size: 11, family: 'body', weight: 500, color: C.soft, maxWidth: R.w - 100 });
  });
}

export function renderCh05(E) {
  E.backdrop();
  [scene1, scene2, scene3, scene4, scene5][Math.min(4, E.sc)](E);
}
