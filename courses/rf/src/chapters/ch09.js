// Bölüm 09 — Gürültü, Alıcı ve Verici (4 sahne)
import * as D from '../engine/draw.js';
import {
  TAU, clamp, lerp, ease, prog, withAlpha, mod, text, line, circle, roundRect, panel, tag, arrow, glowDot,
  flowDots, fmt, block, hudCorners,
} from './rf-common.js';
import {
  NOISE_DENSITY_DBM_HZ, noiseFloorDbm, noiseFigureToFactor, noiseFactorToDb, teFromNf, cascadeNoise, sfdrDb,
  sensitivityDbm, fromDb, rand,
} from '../data/rf-math.js';

const ep = (u, a, b) => ease.outCubic(prog(u, a, b));

// ===========================================================================
// SAHNE 1 — Termal Gürültü ve Gürültü Sayısı
// ===========================================================================
function scene1(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Termal Gürültü ve Gürültü Sayısı', '290 K’de termal gürültü −174 dBm/Hz. 20 MHz bant, NF 3 dB → N = −98,0 dBm; eşdeğer sıcaklık 288,6 K.');
  const nf = 0.6 + 5.2 * (0.5 - 0.5 * Math.cos(t * 0.22)); // 0.6..5.8 dB
  const F = noiseFigureToFactor(nf);
  const te = teFromNf(nf);
  const B = 20e6;
  const nFloor = noiseFloorDbm(B, nf);
  // Sol: osiloskop + gürültü
  const P = { x: 80, y: 212, w: 780, h: 348 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'GÜRÜLTÜLÜ SİNYAL  ·  GÜRÜLTÜ SAYISI NF DEĞİŞİRKEN', P.x + 24, P.y + 32, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.7 });
  const gx0 = P.x + 40, gx1 = P.x + P.w - 40, gy = P.y + 150;
  line(ctx, gx0, gy, gx1, gy, { color: 'rgba(255,255,255,0.09)', lw: 1 });
  // arka plan termal noktalar
  for (let i = 0; i < 26; i++) {
    const px = gx0 + rand(i * 3.1) * (gx1 - gx0);
    const py = P.y + 70 + rand(i * 7.7 + 2) * 190 + Math.sin(t * (2 + rand(i) * 3) + i) * 8;
    circle(ctx, px, py, 1.6, { fill: '#fb7185', alpha: 0.25 + 0.2 * Math.abs(Math.sin(t + i)) });
  }
  // sinyal + gürültü
  const noiseAmp = 8 + 26 * (nf / 6);
  ctx.beginPath();
  for (let i = 0; i <= 260; i++) {
    const uu = i / 260, px = lerp(gx0, gx1, uu);
    const sig = Math.sin(TAU * 3.2 * uu - t * 2.4);
    const nz = rand(i * 1.77 + Math.floor(t * 24) * 0.37) - 0.5;
    const py = gy + 48 * sig + noiseAmp * nz * 2.2;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = a; ctx.lineWidth = 2; ctx.globalAlpha = 0.85; ctx.stroke(); ctx.globalAlpha = 1;
  // temiz referans
  ctx.beginPath();
  for (let i = 0; i <= 120; i++) { const uu = i / 120, px = lerp(gx0, gx1, uu); const py = gy + 48 * Math.sin(TAU * 3.2 * uu - t * 2.4); if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
  ctx.strokeStyle = withAlpha('#34d399', 0.2); ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
  text(ctx, 'temiz sinyal', gx0, P.y + 70, { size: 9.8, family: 'mono', color: 'rgba(110,231,168,0.72)' });
  text(ctx, 'sinyal + termal gürültü', gx0 + 114, P.y + 70, { size: 9.8, family: 'mono', color: withAlpha(a, 0.82) });
  // bant genişliği kutusu
  const bars = [
    ['Termal yoğunluk (290 K)', '−173,98 dBm/Hz', '#94a3b8'],
    ['Bant genişliği B', '20 MHz  (+73,01 dB)', '#7cc4ff'],
    ['Gürültü sayısı NF', `${fmt(nf, 2)} dB`, '#fbbf24'],
    ['Toplam gürültü tabanı N', `${fmt(nFloor, 2)} dBm`, '#fb7185'],
  ];
  bars.forEach(([k, v, col], i) => {
    const yy = P.y + P.h - 96 + i * 24;
    // 2 sütun düzenine sığdırmak yerine kompakt satır
    text(ctx, k, P.x + 28 + (i % 2) * 380, yy, { size: 9.8, family: 'mono', color: 'rgba(206,222,244,0.58)' });
    text(ctx, v, P.x + 300 + (i % 2) * 380, yy, { size: 11, family: 'mono', weight: 600, color: col, align: 'right' });
  });
  void bars;

  // Sağ: formüller ve sayısal örnek
  const R = { x: 880, y: 212, w: 640, h: 348 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'GÜRÜLTÜ SAYISI VE EŞDEĞER SICAKLIK', R.x + 24, R.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 0.7 });
  text(ctx, 'F = SNR_giriş / SNR_çıkış', R.x + 24, R.y + 68, { size: 17, family: 'mono', weight: 600, color: '#f6f9fe' });
  text(ctx, 'NF = 10 log₁₀ F   ·   T_e = (F − 1) · T₀', R.x + 24, R.y + 98, { size: 13.5, family: 'mono', color: 'rgba(214,228,247,0.82)' });
  text(ctx, 'N = k T B  →  −174 + 10log₁₀(B) + NF  (dBm)', R.x + 24, R.y + 128, { size: 13.5, family: 'mono', color: '#fbbf24' });
  const live = [
    ['NF', `${fmt(nf, 2)} dB`, '#fbbf24'],
    ['F (doğrusal)', fmt(F, 3), a],
    ['T_e', `${fmt(te, 1)} K`, b],
    ['N (20 MHz)', `${fmt(nFloor, 2)} dBm`, '#fb7185'],
  ];
  live.forEach(([k, v, col], i) => {
    const bx = R.x + 24 + i * 148, by = R.y + 158;
    panel(ctx, bx, by, 136, 86, { fill: D.mix('#08101d', col, 0.055), stroke: withAlpha(col, 0.24), r: 12 });
    text(ctx, k, bx + 12, by + 24, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.58)' });
    text(ctx, v, bx + 12, by + 58, { size: 16.5, family: 'mono', weight: 600, color: col });
  });
  text(ctx, 'Örnek: NF 3 dB → F = 1,995 → T_e = 288,6 K; 20 MHz’de N = −98,0 dBm', R.x + 24, R.y + R.h - 22, { size: 11.2, family: 'mono', color: 'rgba(214,228,247,0.76)' });

  // Alt: üç kart
  const cards = [
    ['kTB GÜRÜLTÜSÜ', '290 K’de kT = 4,00×10⁻²¹ W/Hz = −174 dBm/Hz. Her 10× bant +10 dB gürültü ekler.', '#94a3b8'],
    ['GÜRÜLTÜ SAYISI', 'Girişteki SNR’nin çıkışta kaça düştüğünü söyler. İdeal yükselteç NF = 0 dB, F = 1.', '#fbbf24'],
    ['TOPLAMSAL GÜRÜLTÜ', 'Bağımsız gürültü kaynaklarının güçleri toplanır (gerilimleri değil); SNR = P_s / P_n.', a],
  ];
  cards.forEach(([ti, sub, col], i) => {
    const x = 80 + i * 488, y = 580, w = 470, h = 140;
    panel(ctx, x, y, w, h, { fill: D.mix('#08101d', col, 0.055), stroke: withAlpha(col, 0.22), r: 16 });
    roundRect(ctx, x + 18, y + 18, 4, 26, 2); ctx.fillStyle = col; ctx.fill();
    text(ctx, ti, x + 32, y + 35, { size: 10.4, family: 'mono', weight: 700, color: col, ls: 0.5 });
    D.paragraph(ctx, sub, x + 22, y + 66, w - 44, { size: 11.8, weight: 500, color: 'rgba(214,228,247,0.76)', lh: 1.48, maxLines: 4 });
  });
  void u; void NOISE_DENSITY_DBM_HZ; void noiseFactorToDb; void fromDb;
}

// ===========================================================================
// SAHNE 2 — Kaskad Gürültü (Friis) ve LNA
// ===========================================================================
function scene2(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Kaskad Gürültü (Friis) ve LNA', 'LNA 15 dB / NF 1,2 dB → karıştırıcı NF 7 dB → IF NF 4 dB: toplam NF 1,62 dB. Öne konan 3 dB kablo NF’yi 4,62 dB’ye çıkarır.');
  const stages = [{ name: 'LNA', gDb: 15, nfDb: 1.2, col: '#34d399' }, { name: 'Karıştırıcı', gDb: 8, nfDb: 7, col: '#fbbf24' }, { name: 'IF yükselteç', gDb: 20, nfDb: 4, col: b }];
  const casc = cascadeNoise(stages);
  const cascCable = cascadeNoise([{ gDb: -3, nfDb: 3 }, ...stages]);
  const added = casc.F - 1;
  const pct = [ (noiseFigureToFactor(stages[0].nfDb) - 1) / added * 100, casc.contribs[1] / added * 100, casc.contribs[2] / added * 100 ];
  // Sol: zincir
  const P = { x: 80, y: 212, w: 860, h: 388 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'ALICI ZİNCİRİ  ·  GÜRÜLTÜ KATKILARI', P.x + 24, P.y + 32, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.8 });
  // anten
  const ax = P.x + 42, sy = P.y + 150;
  line(ctx, ax, sy - 26, ax, sy + 18, { color: 'rgba(226,238,254,0.5)', lw: 3 });
  for (let i = 0; i < 3; i++) { const rp = mod(t * 0.7 + i / 3, 1); circle(ctx, ax, sy - 26, 14 + rp * 36, { stroke: withAlpha(a, (1 - rp) * 0.45), lw: 1.8 }); }
  text(ctx, 'ANTEN', ax, sy + 44, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.6)', align: 'center' });
  // bloklar
  const bw = 186, gap = 36, bx0 = P.x + 96;
  stages.forEach((st, i) => {
    const bx = bx0 + i * (bw + gap), by = P.y + 86, bh = 116;
    const active = mod(t * 0.25 - i * 0.12, 1) < 0.32;
    panel(ctx, bx, by, bw, bh, { fill: active ? D.mix('#0b1424', st.col, 0.15) : 'rgba(9,15,27,0.8)', stroke: withAlpha(st.col, active ? 0.75 : 0.3), r: 14, lw: active ? 2 : 1.3, shadow: active });
    text(ctx, st.name, bx + 16, by + 30, { size: 15.5, family: 'display', weight: 600, color: '#f7fafe' });
    text(ctx, `G = +${fmt(st.gDb, 0)} dB`, bx + 16, by + 58, { size: 11.5, family: 'mono', weight: 600, color: st.col });
    text(ctx, `NF = ${fmt(st.nfDb, 1)} dB`, bx + 16, by + 80, { size: 11.5, family: 'mono', weight: 600, color: st.col });
    // gürültü katkı çubuğu
    const barW = bw - 32;
    roundRect(ctx, bx + 16, by + 96, barW, 6, 3); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    roundRect(ctx, bx + 16, by + 96, Math.max(3, barW * pct[i] / 100), 6, 3); ctx.fillStyle = withAlpha(st.col, 0.85); ctx.fill();
    if (i < 2) arrow(ctx, bx + bw + 3, by + bh / 2, bx + bw + gap - 4, by + bh / 2, { color: 'rgba(220,235,255,0.45)', lw: 1.8, head: 7 });
    // alt katkı etiketi
    text(ctx, `gürültüye katkı %${fmt(pct[i], 1)}`, bx + bw / 2, by + bh + 24, { size: 10, family: 'mono', weight: 600, color: withAlpha(st.col, 0.85), align: 'center' });
  });
  // akış noktaları: sinyal + gürültü
  flowDots(ctx, (s) => [lerp(bx0 - 26, bx0 + 3 * bw + 2 * gap, s), sy + 4], t, { count: 6, speed: 0.28, size: 3.4, color: a, tail: 2 });
  // gürültü bulutu
  for (let i = 0; i < 16; i++) {
    const s = mod(t * 0.12 + i / 16, 1);
    const px = lerp(bx0 - 10, bx0 + 3 * bw + 2 * gap, s);
    const py = sy - 36 + rand(i * 4.3 + Math.floor(t * 10)) * 72;
    circle(ctx, px, py, 1.8 + 1.5 * s, { fill: '#fb7185', alpha: 0.25 + 0.4 * s });
  }
  // karşılaştırma: öne kablo
  const cx0 = P.x + 24, cy0 = P.y + 300;
  panel(ctx, cx0, cy0, P.w - 48, 78, { fill: withAlpha('#fb7185', 0.06), stroke: withAlpha('#fb7185', 0.28), r: 13 });
  text(ctx, 'ÖNE 3 dB KABLO KOYULURSA', cx0 + 16, cy0 + 22, { size: 10, family: 'mono', weight: 700, color: '#fb7185', ls: 0.5 });
  const nf1 = casc.nfDb, nf2 = cascCable.nfDb;
  text(ctx, `LNA önce: NF ${fmt(nf1, 2)} dB`, cx0 + 16, cy0 + 44, { size: 12.5, family: 'mono', weight: 600, color: '#34d399' });
  text(ctx, `kablo + LNA: NF ${fmt(nf2, 2)} dB  (+${fmt(nf2 - nf1, 2)} dB)`, cx0 + 320, cy0 + 44, { size: 12.5, family: 'mono', weight: 600, color: '#fb7185' });
  text(ctx, 'kayıp LNA’nın kazancını yer → sonraki katlar gürültüyü yükseltir', cx0 + 16, cy0 + 66, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.58)' });
  // not: yukarıdaki metin panelin altına taşmasın diye P.y+372 yerine küçük yaz
  // Sağ: formüller ve sonuç
  const R = { x: 960, y: 212, w: 560, h: 388 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'FRİİS KASKAD GÜRÜLTÜ FORMÜLÜ', R.x + 24, R.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 0.7 });
  text(ctx, 'F = F₁ + (F₂−1)/G₁ + (F₃−1)/(G₁G₂) + …', R.x + 24, R.y + 68, { size: 15.5, family: 'mono', weight: 600, color: '#f6f9fe' });
  const lines = [
    `F₁ = ${fmt(noiseFigureToFactor(1.2), 3)}   G₁ = ${fmt(fromDb(15), 2)}`,
    `F₂ = ${fmt(noiseFigureToFactor(7), 2)}   G₂ = ${fmt(fromDb(8), 3)}`,
    `F₃ = ${fmt(noiseFigureToFactor(4), 3)}`,
    `F = ${fmt(casc.F, 4)}  →  NF = ${fmt(casc.nfDb, 2)} dB`,
    `Toplam kazanç = +${fmt(casc.totalGainDb, 0)} dB`,
  ];
  lines.forEach((l, i) => text(ctx, l, R.x + 24, R.y + 104 + i * 26, { size: 12.2, family: 'mono', weight: i === 3 ? 600 : 500, color: i === 3 ? '#34d399' : 'rgba(214,228,247,0.8)' }));
  // sonuç kartları
  const res = [['Toplam NF', `${fmt(casc.nfDb, 2)} dB`, '#34d399'], ['Kablo ile', `${fmt(cascCable.nfDb, 2)} dB`, '#fb7185']];
  res.forEach(([k, v, col], i) => {
    const bx = R.x + 24 + i * 262, by = R.y + 250;
    panel(ctx, bx, by, 250, 72, { fill: D.mix('#08101d', col, 0.06), stroke: withAlpha(col, 0.28), r: 13 });
    text(ctx, k, bx + 14, by + 24, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.58)' });
    text(ctx, v, bx + 14, by + 54, { size: 21, family: 'mono', weight: 600, color: col });
  });
  text(ctx, 'LNA mümkün olduğunca antene yakın; öncesinde kablo/filtre kaybı minimum.', R.x + 24, R.y + R.h - 22, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.62)' });

  // Alt: katkı yığın çubuğu
  const B = { x: 80, y: 620, w: 1440, h: 100 };
  panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(7,13,24,0.68)', stroke: withAlpha(a, 0.15), r: 18 });
  text(ctx, 'TOPLAM GÜRÜLTÜYE KATKI (F − 1 = 0,453)', B.x + 24, B.y + 28, { size: 10.4, family: 'mono', weight: 700, color: a, ls: 0.6 });
  let sx = B.x + 24; const totalW = B.w - 48;
  const inBar = [];
  stages.forEach((st, i) => {
    const w = totalW * pct[i] / 100;
    roundRect(ctx, sx, B.y + 42, Math.max(4, w), 28, 8); ctx.fillStyle = withAlpha(st.col, 0.78); ctx.fill();
    inBar.push(w);
    if (w >= 90) {
      const lab = w < 160 ? `${st.name.split(' ')[0]} %${fmt(pct[i], 1)}` : `${st.name} %${fmt(pct[i], 1)}`;
      text(ctx, lab, sx + (w < 160 ? 10 : 12), B.y + 60, { size: w < 160 ? 10.2 : 11, family: 'mono', weight: 700, color: '#06101c' });
    }
    sx += w;
  });
  // Sığmayan ince dilimler (ör. IF %1,7) başlık satırının sağında açıklanır.
  stages.forEach((st, i) => {
    if (inBar[i] < 90) {
      text(ctx, `${st.name} %${fmt(pct[i], 1)}`, B.x + B.w - 24, B.y + 28, { size: 10.4, family: 'mono', weight: 700, color: st.col, align: 'right' });
    }
  });
  text(ctx, 'İlk katın gürültüsü baskın; sonraki katlar önceki kazançlarla bölünür.', B.x + 24, B.y + B.h - 12, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.58)' });
  void u; void hudCorners; void noiseFactorToDb;
}

// ===========================================================================
// SAHNE 3 — Doğrusalsızlık: P1dB, IP3 ve Dinamik Aralık
// ===========================================================================
function scene3(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Doğrusalsızlık: P1dB, IP3 ve Dinamik Aralık', 'G = 20 dB, IIP3 = +10 dBm, gürültü tabanı −100 dBm → OIP3 = +30 dBm, SFDR = 73,3 dB.');
  const G = 20, iip3 = 10, oip3 = iip3 + G, nfloor = -100;
  const sfdr = sfdrDb(iip3, nfloor);
  // Pin taraması
  const pin = lerp(-38, 6, 0.5 - 0.5 * Math.cos(t * 0.26));
  // yumuşak sıkışma modeli: Pout = Pin+G - 0.5*(sqrt(...)) basit: Pout = OIP3_sat? Use smooth compression: Pout = Pin+G - max(0, (Pin - Pin1db + 1)? )...
  // model: lineer kazanç 20 dB; 1 dB sıkışma Pin=-10 dBm'de (Pout=9 dBm); üstte yavaş yavaş satürasyon
  const comp = Math.log10(1 + Math.pow(10, (pin - (-10)) / 10)) * 10; // pin=-10 → 3.01 dB? not 1 dB
  // daha temiz model: Pout = Pout_lin - 10*log10(1 + 10^((Pin - P1dB_in)/6))? Pin=-10: 10log10(2)=3.01 → gain drop 3. Use /10: 10log10(1+10^((Pin+10)/10)) → at pin=-10: 3.01 still. Choose P1dB at -15 such that drop=1? Let's define explicit smooth curve: drop = k*log10(1 + 10^((pin - P_comp)/5)) ... simpler:
  // Pout = Pin + G - c * softplus((Pin - P1in)/w), with c=1? gain compression slope 1: high Pin Pout slope 0. Set drop = 6*log10(1+10^((pin+18)/12)). At pin=-10: 6*log10(1+10^(8/12))=6*log10(1+4.64)=6*0.752=4.5 too high.
  // Use tanh compression: Pout = (Pin+G) - 10*log10(1 + (Pin/(P1in))^2)? Not physical enough.
  // Standard smooth: Pout = Pout_lin - d, d = 0.5*(Pout_lin - Psat + sqrt((Pout_lin-Psat)^2 + small))? Let's use Pout_sat = 14 dBm and knee: Pout = -10log10(10^(-(pin+G)/10) + 10^(-Psat/10))? At small Pin: = pin+G. At large Pin → Psat. P1dB where Pout_lin - Pout = 1 dB → find roughly Pin: let Pout_lin=x, Pout=-10log10(10^(-x/10)+10^(-Psat/10)); with Psat=14: x - Pout = 10log10(1+10^((x-Psat)/10)). Set =1 → 10^((x-14)/10)=10^0.1−1=0.2589 → x−14=10log10(0.2589)=−5.87 → x=8.13 → Pin = x−20=−11.87 dBm. Good! Use Psat=14 dBm. P1dB in ≈−11.87 dBm. Compute exact by search once in function? For display we can compute P1dB manually: x_p1 = Psat + 10*log10(10^0.1-1) = 14 − 5.869 = 8.131; Pin_p1 = x_p1 − G = −11.869 dBm. Great. Pout curve: pout = -10*log10(10^(-(pin+G)/10) + 10^(-Psat/10)). At pin=6: Pout≈13.23 (compressed 12.8 dB). Good.
  const Psat = 14;
  const p1Out = Psat + 10 * Math.log10(Math.pow(10, 0.1) - 1);
  const p1In = p1Out - G;
  const pout = -10 * Math.log10(Math.pow(10, -(pin + G) / 10) + Math.pow(10, -Psat / 10));
  // IMD3 seviyesi: P_IMD3,out = 3*Pin - 2*OIP3 (teorik kesişim) → clamp min -110
  const imd3Out = Math.max(-110, 3 * pin - 2 * oip3);
  const imd3In = imd3Out - G;

  // Sol: transfer eğrisi
  const P = { x: 80, y: 212, w: 840, h: 398 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'GİRİŞ–ÇIKIŞ GÜÇ EĞRİSİ  ·  P1dB VE IP3', P.x + 24, P.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.7 });
  const gx0 = P.x + 78, gx1 = P.x + P.w - 36, gy0 = P.y + 62, gy1 = P.y + P.h - 52;
  const xMin = -40, xMax = 20, yMin = -30, yMax = 40;
  const px = (v) => gx0 + ((v - xMin) / (xMax - xMin)) * (gx1 - gx0);
  const py = (v) => gy1 - ((clamp(v, yMin, yMax) - yMin) / (yMax - yMin)) * (gy1 - gy0);
  for (let v = -40; v <= 20; v += 10) {
    line(ctx, px(v), gy0, px(v), gy1, { color: 'rgba(255,255,255,0.055)', lw: 1 });
    text(ctx, v, px(v), gy1 + 18, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' });
  }
  for (let v = -20; v <= 40; v += 10) {
    line(ctx, gx0, py(v), gx1, py(v), { color: 'rgba(255,255,255,0.055)', lw: 1 });
    text(ctx, v, gx0 - 10, py(v) + 4, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  }
  text(ctx, 'P_in (dBm)', gx1, gy1 + 34, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });
  text(ctx, 'P_out (dBm)', gx0 - 46, gy0 - 12, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.55)' });
  // doğrusal referans
  ctx.beginPath(); ctx.moveTo(px(-40), py(-20)); ctx.lineTo(px(20), py(40)); ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 1.6; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.setLineDash([]);
  // sıkışan eğri
  ctx.beginPath();
  for (let i = 0; i <= 180; i++) {
    const pv = lerp(xMin, xMax, i / 180);
    const po = -10 * Math.log10(Math.pow(10, -(pv + G) / 10) + Math.pow(10, -Psat / 10));
    const qx = px(pv), qy = py(po);
    if (i === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
  }
  ctx.strokeStyle = a; ctx.lineWidth = 3; ctx.shadowColor = a; ctx.shadowBlur = 10; ctx.stroke(); ctx.shadowBlur = 0;
  // IMD3 doğrusu (çıkışa indirgenmiş)
  ctx.beginPath();
  for (let i = 0; i <= 120; i++) {
    const pv = lerp(-20, xMax, i / 120);
    const im = 3 * pv - 2 * oip3;
    const qx = px(pv), qy = py(im);
    if (i === 0) ctx.moveTo(qx, qy); else ctx.lineTo(qx, qy);
  }
  ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 2.2; ctx.setLineDash([7, 5]); ctx.stroke(); ctx.setLineDash([]);
  // IP3 noktası
  glowDot(ctx, px(iip3), py(oip3), 5.5, '#fbbf24', 12, 1);
  tag(ctx, px(iip3) - 16, py(oip3) - 26, `IP3 (${iip3}, ${oip3}) dBm`, { color: '#1b1303', bg: '#fbbf24', size: 10, weight: 700, upper: false, padX: 7, padY: 3.5 });
  // P1dB noktası
  glowDot(ctx, px(p1In), py(p1Out), 5, '#34d399', 12, 1);
  tag(ctx, px(p1In) - 40, py(p1Out) + 28, `P1dB giriş ${fmt(p1In, 1)} dBm`, { color: '#062014', bg: '#34d399', size: 9.8, weight: 700, upper: false, padX: 7, padY: 3.5 });
  // çalışma noktası
  glowDot(ctx, px(pin), py(pout), 6, '#fff', 14, 1);
  line(ctx, px(pin), py(pout), px(pin), gy0, { color: 'rgba(255,255,255,0.2)', lw: 1, dash: [3, 4] });
  text(ctx, `P_in ${fmt(pin, 1)} → P_out ${fmt(pout, 1)} dBm (kazanç ${fmt(pout - pin, 1)} dB)`, gx0, P.y + P.h - 16, { size: 10.6, family: 'mono', weight: 600, color: '#f6f9fe' });

  // Sağ üst: iki tonlu spektrum
  const M = { x: 940, y: 212, w: 580, h: 248 };
  panel(ctx, M.x, M.y, M.w, M.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'İKİ TONLU TEST  ·  f₁, f₂ VE IMD3', M.x + 24, M.y + 30, { size: 10.6, family: 'mono', weight: 600, color: b, ls: 0.7 });
  const sx0 = M.x + 44, sx1 = M.x + M.w - 30, sbase = M.y + 186;
  line(ctx, sx0, sbase, sx1, sbase, { color: 'rgba(255,255,255,0.18)', lw: 1.4 });
  const sxp = (f) => sx0 + f * (sx1 - sx0);
  // tonlar (f1=0.36, f2=0.44) → IMD 2f1-f2=0.28, 2f2-f1=0.52
  const toneDb = -6; // dBc
  const imdRel = Math.max(-80, 3 * pin - 2 * oip3 - G - (pin + G - (pin))) ; // basit görsel: hesapla absolute
  const imdAbs = Math.max(-100, imd3Out);
  const maxRef = 0;
  const yOfDb = (db) => sbase - clamp((db + 60) / 60, 0, 1) * 108;
  const drawPeak = (f, db, col, w, label) => {
    const x = sxp(f), top = yOfDb(db);
    ctx.beginPath(); ctx.moveTo(x - w, sbase); ctx.lineTo(x, top); ctx.lineTo(x + w, sbase); ctx.closePath();
    const gr = ctx.createLinearGradient(0, top, 0, sbase); gr.addColorStop(0, withAlpha(col, 0.9)); gr.addColorStop(1, withAlpha(col, 0.1));
    ctx.fillStyle = gr; ctx.fill();
    line(ctx, x, top, x, sbase, { color: col, lw: 1.6 });
    if (label) text(ctx, label, x, top - 8, { size: 9.4, family: 'mono', weight: 600, color: col, align: 'center' });
  };
  const h = 6;
  const carrierOut = pin + G;
  drawPeak(0.34, Math.min(-6, carrierOut), a, 9, 'f₁');
  drawPeak(0.44, Math.min(-6, carrierOut), a, 9, 'f₂');
  drawPeak(0.24, imdAbs, '#fb7185', 8, '2f₁−f₂');
  drawPeak(0.54, imdAbs, '#fb7185', 8, '2f₂−f₁');
  // gürültü tabanı
  line(ctx, sx0, yOfDb(nfloor), sx1, yOfDb(nfloor), { color: 'rgba(251,113,133,0.4)', lw: 1.2, dash: [4, 4] });
  text(ctx, `gürültü tabanı ${nfloor} dBm`, sx1, yOfDb(nfloor) - 8, { size: 9.4, family: 'mono', color: 'rgba(251,113,133,0.8)', align: 'right' });
  text(ctx, `IMD3 ${fmt(imdAbs, 1)} dBm · her +1 dB girişte +3 dB`, M.x + 24, M.y + M.h - 18, { size: 10.4, family: 'mono', color: 'rgba(214,228,247,0.74)' });
  void h; void toneDb; void imdRel; void maxRef;

  // Sağ alt: SFDR
  const R = { x: 940, y: 478, w: 580, h: 132 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'SFDR = (2/3) · (IIP3 − N_taban)', R.x + 24, R.y + 30, { size: 11, family: 'mono', weight: 600, color: a });
  text(ctx, `= (2/3) · (${iip3} − (${nfloor})) = ${fmt(sfdr, 2)} dB`, R.x + 24, R.y + 64, { size: 17, family: 'mono', weight: 600, color: '#fbbf24' });
  text(ctx, `OIP3 = IIP3 + G = ${fmt(oip3, 0)} dBm  ·  SFDR ≈ ${fmt(sfdr, 1)} dB`, R.x + 24, R.y + 96, { size: 12.5, family: 'mono', color: 'rgba(214,228,247,0.82)' });
  text(ctx, 'P1dB: kazanç 1 dB düşer · IP3: sanal kesişim', R.x + 24, R.y + 118, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.58)' });

  // Alt şerit
  const B = { x: 80, y: 632, w: 1440, h: 88 };
  panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(7,13,24,0.68)', stroke: withAlpha(b, 0.15), r: 18 });
  const items = [['P1dB', 'Kazanç 1 dB sıkıştığı nokta; büyük sinyal sınırı'], ['IP3 / IMD3', 'Üçüncü mertebeden bozulma; +1 dB giriş → +3 dB bozulma'], ['SFDR', 'Bozulma gürültü tabanına inene kadar kullanılabilir aralık']];
  items.forEach(([k, v], i) => {
    const bx = B.x + 24 + i * 476;
    text(ctx, k, bx, B.y + 32, { size: 10.6, family: 'mono', weight: 700, color: i === 2 ? '#fbbf24' : a, ls: 0.5 });
    text(ctx, v, bx, B.y + 60, { size: 11.2, family: 'mono', color: 'rgba(214,228,247,0.72)', maxWidth: 440 });
    if (i < 2) line(ctx, bx + 452, B.y + 20, bx + 452, B.y + B.h - 20, { color: 'rgba(255,255,255,0.08)', lw: 1 });
  });
  void u;
}

// ===========================================================================
// SAHNE 4 — Alıcı-Verici Mimarisi ve Verimlilik
// ===========================================================================
function scene4(E) {
  const { ctx, u, t, accent: a, accent2: b } = E;
  E.header('Alıcı-Verici Mimarisi ve Verimlilik', 'Süperheterodin ayna frekansını bastırır; doğrudan çevrim az bileşenle çalışır. Duyarlılık: −174 + 10logB + NF + SNR_min = −106 dBm.');
  // Sol üst: süperheterodin
  const P = { x: 80, y: 212, w: 840, h: 230 };
  panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(a, 0.18), r: 20 });
  text(ctx, 'SÜPERHETERODİN ALICI  ·  RF → IF → TABAN', P.x + 24, P.y + 30, { size: 10.6, family: 'mono', weight: 600, color: a, ls: 0.7 });
  const sBlocks = [
    ['RF FİLTRE', '2,4 GHz', a], ['LNA', 'NF 1,2 dB', '#34d399'], ['KARIŞTIRICI', 'LO = 2,2 GHz', '#fbbf24'],
    ['IF FİLTRE', '200 MHz', b], ['IF + ADC', 'DSP', '#f472b6'],
  ];
  const bw2 = 138, gap2 = 16, sx0 = P.x + 24;
  sBlocks.forEach(([ti, sub, col], i) => {
    const bx = sx0 + i * (bw2 + gap2), by = P.y + 74, bh = 78;
    const act = mod(t * 0.24 - i * 0.1, 1) < 0.3;
    block(ctx, bx, by, bw2, bh, ti, sub, { color: col, active: act ? 1 : 0.4, titleSize: 14, subSize: 9.2, r: 12 });
    if (i < sBlocks.length - 1) arrow(ctx, bx + bw2 + 1, by + bh / 2, bx + bw2 + gap2 - 2, by + bh / 2, { color: 'rgba(220,235,255,0.45)', lw: 1.6, head: 6 });
  });
  // LO osilatör
  roundRect(ctx, sx0 + 2 * (bw2 + gap2) + 16, P.y + 166, 106, 38, 9); ctx.fillStyle = 'rgba(10,18,32,0.9)'; ctx.fill(); ctx.strokeStyle = withAlpha('#fbbf24', 0.55); ctx.lineWidth = 1.4; ctx.stroke();
  text(ctx, 'LO 2,2 GHz', sx0 + 2 * (bw2 + gap2) + 69, P.y + 190, { size: 10, family: 'mono', weight: 700, color: '#fbbf24', align: 'center' });
  line(ctx, sx0 + 2 * (bw2 + gap2) + 69, P.y + 166, sx0 + 2 * (bw2 + gap2) + 69, P.y + 152, { color: withAlpha('#fbbf24', 0.55), lw: 1.6, dash: [3, 3] });
  // akış noktaları
  flowDots(ctx, (s) => [lerp(sx0 + 6, sx0 + 5 * bw2 + 4 * gap2 - 6, s), P.y + 104], t, { count: 5, speed: 0.26, size: 3, color: a, tail: 2 });
  // ayna frekansı görseli
  const specX0 = P.x + 24, specW = P.w - 48, specY = P.y + P.h - 26;
  text(ctx, 'ayna: f_IMG = 2f_LO − f_RF = 2,0 GHz → RF filtre bastırır', specX0, specY, { size: 10.2, family: 'mono', color: withAlpha('#fbbf24', 0.82) });
  // sağ üst: duyarlılık
  const R = { x: 940, y: 212, w: 580, h: 230 };
  panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(7,13,24,0.74)', stroke: withAlpha(b, 0.18), r: 20 });
  text(ctx, 'DUYARLILIK  ·  B = 200 kHz · NF = 5 dB · SNR_min = 10 dB', R.x + 24, R.y + 30, { size: 10.2, family: 'mono', weight: 600, color: b, ls: 0.5 });
  text(ctx, 'P_sens = −174 + 10log B + NF + SNR_min', R.x + 24, R.y + 66, { size: 14, family: 'mono', weight: 600, color: '#f6f9fe' });
  const sens = sensitivityDbm({ bandHz: 200e3, nfDb: 5, snrMinDb: 10 });
  text(ctx, `= −174 + 53,01 + 5 + 10 = ${fmt(sens, 2)} dBm`, R.x + 24, R.y + 100, { size: 17, family: 'mono', weight: 600, color: '#fbbf24' });
  const steps2 = [['gürültü tabanı', '−121,0 dBm'], ['+ NF 5 dB', '−116,0 dBm'], ['+ SNR 10 dB', '−106,0 dBm']];
  steps2.forEach(([k, v], i) => {
    const bx = R.x + 24 + i * 180, by = R.y + 128;
    panel(ctx, bx, by, 168, 64, { fill: 'rgba(255,255,255,0.035)', stroke: 'rgba(255,255,255,0.08)', r: 11 });
    text(ctx, k, bx + 12, by + 22, { size: 9.6, family: 'mono', color: 'rgba(206,222,244,0.58)' });
    text(ctx, v, bx + 12, by + 48, { size: 13, family: 'mono', weight: 600, color: i === 2 ? a : '#f4f8fd' });
  });

  // Sol alt: doğrudan çevrim
  const D = { x: 80, y: 462, w: 840, h: 148 };
  panel(ctx, D.x, D.y, D.w, D.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha(b, 0.16), r: 20 });
  text(ctx, 'DOĞRUDAN ÇEVRİM (SIFIR-IF) ALICI', D.x + 24, D.y + 30, { size: 10.4, family: 'mono', weight: 600, color: b, ls: 0.7 });
  const dB = [['LNA', 'NF 1,5 dB', '#34d399'], ['I/Q KARIŞTIRICI', 'LO = f_RF', '#fbbf24'], ['LPA / LPF', 'kanal seçimi', a], ['ADC + DSP', 'dijital', '#f472b6']];
  dB.forEach(([ti, sub, col], i) => {
    const bx = D.x + 24 + i * 200, by = D.y + 52, w = 182, h = 72;
    const act = mod(t * 0.24 - i * 0.1, 1) < 0.3;
    block(ctx, bx, by, w, h, ti, sub, { color: col, active: act ? 1 : 0.4, titleSize: 13, subSize: 9, r: 11 });
  });
  text(ctx, 'Sorunlar: LO sızıntısı (self-mixing), I/Q dengesizliği, 1/f gürültüsü, DC ofset.', D.x + 24, D.y + D.h - 14, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.58)' });

  // Sağ alt: PA sınıfları
  const Q = { x: 940, y: 462, w: 580, h: 148 };
  panel(ctx, Q.x, Q.y, Q.w, Q.h, { fill: 'rgba(7,13,24,0.72)', stroke: withAlpha('#fbbf24', 0.16), r: 20 });
  text(ctx, 'GÜÇ YÜKSELTEÇ SINIFLARI  ·  VERİM ↔ DOĞRUSALLIK', Q.x + 24, Q.y + 30, { size: 10, family: 'mono', weight: 600, color: '#fbbf24', ls: 0.4 });
  const cls = [['A', 50, '#fb7185'], ['AB', 68, '#fbbf24'], ['B', 78.5, '#34d399'], ['C', 85, '#7cc4ff'], ['D/E/F', 92, b]];
  const bx0 = Q.x + 34, bwid = Q.w - 68;
  cls.forEach(([l, v, col], i) => {
    const yy = Q.y + 52 + i * 18;
    text(ctx, l, bx0, yy + 4, { size: 9.8, family: 'mono', weight: 600, color: col });
    roundRect(ctx, bx0 + 46, yy - 4, bwid - 120, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
    roundRect(ctx, bx0 + 46, yy - 4, (bwid - 120) * v / 100, 8, 4); ctx.fillStyle = withAlpha(col, 0.82); ctx.fill();
    text(ctx, `%${fmt(v, 1)}`, bx0 + bwid, yy + 4, { size: 9.8, family: 'mono', weight: 600, color: col, align: 'right' });
  });
  text(ctx, 'Dijital ön bozulma (DPD) doğrusallığı geri kazandırır', Q.x + 24, Q.y + Q.h - 8, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.55)' });

  // Alt şerit
  const B = { x: 80, y: 630, w: 1440, h: 90 };
  panel(ctx, B.x, B.y, B.w, B.h, { fill: 'rgba(7,13,24,0.68)', stroke: withAlpha(a, 0.15), r: 18 });
  const items2 = [
    ['SÜPERHETERODİN', 'RF → IF: filtre ve kazanç tek frekansta; ayna frekansı bastırılır.'],
    ['DOĞRUDAN ÇEVRİM', 'RF → taban: az bileşen, entegrasyona uygun; LO sızıntısı ve IQ dengesizliği.'],
    ['GÜÇ YÜKSELTECİ', 'Verim, doğrusallık, ısı ve bant genişliği arasında denge; DPD ve GaN öne çıkar.'],
  ];
  items2.forEach(([k, v], i) => {
    const bx = B.x + 24 + i * 476;
    text(ctx, k, bx, B.y + 32, { size: 10.2, family: 'mono', weight: 700, color: i === 2 ? '#fbbf24' : a, ls: 0.4 });
    text(ctx, v, bx, B.y + 60, { size: 10.6, family: 'body', weight: 500, color: 'rgba(214,228,247,0.74)', maxWidth: 440 });
  });
  void u;
}

export function renderCh09(E) {
  E.backdrop();
  if (E.sceneIndex === 0) scene1(E);
  else if (E.sceneIndex === 1) scene2(E);
  else if (E.sceneIndex === 2) scene3(E);
  else scene4(E);
}
