// Bölüm 07 — İleri PID ve Kazanç Zamanlama (4 sahne)
import * as K from './kit.js';
const D = K.draw;
const { TAU, clamp, lerp, withAlpha, mod, ep, fmt, panel, pTitle, chip, formula, chart, series, area, refY, refX, cursor, flow, block, sumNode, head, rk4 } = K;

const simRK = (f, x0, tEnd, h = 0.004) => rk4(f, x0, 0, tEnd, h, true);

// ---------------------------------------------------------------------------
// 1) İleri besleme: Gp=1/(s+1), bozucu kanalı 1/(0.3s+1), PI Kp=2, Ki=3
const FF = (() => {
  const run = (ff) => {
    // durum: y, I, w (bozucu filtresi)
    const out = simRK((t, s) => {
      const [y, I, w] = s;
      const d = t >= 2 ? 1 : 0;
      const wdot = (-w + d) / 0.3;
      const e = -y;
      const u = 2.0 * e + I - ff * w; // ideal ileri besleme: bozucu kanalı w’yi girişte iptal et
      return [-y + u + w, 3.0 * e, wdot];
    }, [0, 0, 0], 7, 0.004);
    return out.map((o) => [o.t, o.x[0]]);
  };
  return { no: run(0), mid: run(0.6), full: run(1) };
})();

function feedForward(E) {
  head(E, 'İleri Besleme: Bozucuyu Önceden Gör', 'Geri besleme hatayı görünce düzeltir, yani geç kalır. Bozucu ölçülebiliyorsa modelden ters çevrilip hatayı büyümeden iptal eder.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // ---- ÜST: blok diyagramı
  panel(E, 80, 180, 1440, 250);
  pTitle(E, 104, 212, 'İLERİ BESLEME + GERİ BESLEME — koordineli iki yol', a);
  // referans → toplam → C(s) → toplam → Gp → y
  const sy = 328;
  D.text(c, 'r = 0', 102, sy + 7, { size: 21, family: 'display', weight: 600, color: a2 });
  sumNode(E, 230, sy, 20, { signs: [[-0.6, -0.6, '+'], [-0.6, 0.6, '−']] });
  D.arrow(c, 152, sy, 206, sy, { color: a2, lw: 2.6, head: 10 });
  block(E, 274, sy - 36, 136, 72, 'C(s)', { sub: 'PID geri besleme', color: a, size: 27, subSize: 12 });
  D.arrow(c, 252, sy, 270, sy, { color: 'rgba(226,238,252,0.5)', lw: 2.6, head: 10 });
  sumNode(E, 512, sy, 22, { signs: [[-0.6, -0.6, '+'], [-0.6, 0.6, '+']] });
  D.arrow(c, 414, sy, 486, sy, { color: a, lw: 2.6, head: 10 });
  block(E, 580, sy - 38, 150, 76, 'Gp(s)', { sub: '1/(s+1)', color: good, size: 27, subSize: 13 });
  D.arrow(c, 536, sy, 576, sy, { color: 'rgba(226,238,252,0.5)', lw: 2.6, head: 10 });
  D.arrow(c, 734, sy, 806, sy, { color: good, lw: 2.8, head: 12 });
  D.text(c, 'y', 818, sy + 8, { size: 24, family: 'display', weight: 600, color: good });
  // geri besleme (ölçüm −y → toplam)
  D.circle(c, 806, sy, 4, { fill: a2 });
  D.line(c, 806, sy, 806, sy + 62, { color: withAlpha(a2, 0.8), lw: 2.6 });
  D.line(c, 806, sy + 62, 230, sy + 62, { color: withAlpha(a2, 0.8), lw: 2.6 });
  D.arrow(c, 230, sy + 62, 230, sy + 24, { color: withAlpha(a2, 0.8), lw: 2.6, head: 10 });
  D.text(c, 'ölçüm: −y', 610, sy + 54, { size: 14.5, family: 'mono', weight: 600, color: withAlpha(a2, 0.85) });
  flow(E, [[152, sy], [206, sy]], { color: a2, count: 3, speed: 0.3, size: 5, lw: 0 });
  flow(E, [[252, sy], [270, sy]], { color: a2, count: 2, speed: 0.3, size: 5, lw: 0 });
  flow(E, [[414, sy], [486, sy]], { color: a, count: 4, speed: 0.28, size: 5, lw: 0 });
  flow(E, [[536, sy], [576, sy]], { color: a2, count: 2, speed: 0.3, size: 5, lw: 0 });
  flow(E, [[734, sy], [806, sy]], { color: a2, count: 4, speed: 0.28, size: 5, lw: 0 });
  // bozucu d ölçülür → Gd → Gff (ters model) → toplam 2
  const dy = 264;
  D.text(c, 'd(t) ölçülür', 102, dy + 6, { size: 18, family: 'display', weight: 600, color: warn });
  D.arrow(c, 194, dy, 214, dy, { color: warn, lw: 2.6, head: 10 });
  block(E, 218, dy - 24, 112, 48, 'Gd(s)', { color: warn, size: 19, sub: 'bozucu kanalı', subSize: 10.5 });
  D.arrow(c, 334, dy, 362, dy, { color: warn, lw: 2.6, head: 10 });
  block(E, 366, dy - 24, 194, 48, 'Gff = −Gd/Gp', { color: good, size: 18.5, sub: 'model tersi', subSize: 10.5, active: true, glow: 12 });
  D.arrow(c, 512, dy + 25, 512, sy - 26, { color: good, lw: 2.6, head: 10 });
  flow(E, [[194, dy], [214, dy]], { color: warn, count: 2, speed: 0.34, size: 5, lw: 0 });
  flow(E, [[334, dy], [362, dy]], { color: warn, count: 2, speed: 0.34, size: 5, lw: 0 });
  flow(E, [[512, dy + 25], [512, sy - 26]], { color: good, count: 2, speed: 0.5, size: 5, lw: 0 });
  D.text(c, 'şart: bozucu ölçülebilmeli + iyi model', 1500, 408, { size: 14.5, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.7)', align: 'right' });

  // ---- ALT SOL: cevap grafiği
  const g = chart(E, { x: 80, y: 452, w: 980, h: 296, xMin: 0, xMax: 7, yMin: -0.55, yMax: 0.14, xTicks: 7, yTicks: 4, title: 'BOZUCU BASAMAĞI (t = 2 sn) — çıkış sapması y(t)', xLabel: 'zaman (sn)', yLabel: 'y(t)', padT: 74, padB: 48, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 2) });
  refY(E, g, 0, 'rgba(255,255,255,0.3)', null, { dash: [4, 6] });
  series(E, g, FF.no, bad, { lw: 3.2, glow: 4 });
  series(E, g, FF.mid, warn, { lw: 2.8, dash: [9, 6] });
  series(E, g, FF.full, good, { lw: 3.8, glow: 12 });
  refX(E, g, 2, withAlpha(warn, 0.5), 'bozucu gelir', { dash: [5, 6] });
  const tc = mod(E.clock * 0.36, 1.08) * 7;
  const at = (arr) => { const i = clamp(Math.round(tc / 0.004), 0, arr.length - 1); return arr[i][1]; };
  cursor(E, g, tc, [{ y: at(FF.no), color: bad }, { y: at(FF.full), color: good }], { color: a2, label: `t=${fmt(tc, 2)} · FF=0: ${fmt(at(FF.no), 3)} · FF=1: ${fmt(at(FF.full), 3)}` });
  D.text(c, 'FF yok: geri besleme toparlar', 104, 504, { size: 13.5, family: 'mono', weight: 600, color: bad });
  D.text(c, 'FF tam: neredeyse sıfır sapma', 420, 504, { size: 13.5, family: 'mono', weight: 600, color: good });
  D.text(c, 'FF = 0,6 (kısmi)', 800, 504, { size: 13.5, family: 'mono', weight: 600, color: warn });

  // ---- ALT SAĞ: kartlar
  const rx = 1080, rw = 440;
  panel(E, rx, 452, rw, 140);
  pTitle(E, rx + 20, 482, 'İDEAL İLERİ BESLEME', a2);
  formula(E, 'Gff(s) = −Gd(s) / Gp(s)', rx + 22, 528, { size: 27, color: '#f6f9fe' });
  D.text(c, 'bozucu etkisi cebirsel olarak iptal', rx + 22, 566, { size: 14.5, family: 'mono', color: 'rgba(218,231,247,0.7)' });
  panel(E, rx, 604, rw, 144);
  pTitle(E, rx + 20, 634, 'NEDEN HER ZAMAN MÜMKÜN DEĞİL?', warn);
  D.paragraph(c, 'Ters model kararsız veya gerçekleştirilemez olabilir; gecikme ve model hatası kusursuz iptali bozar. İleri besleme geri beslemenin yerini almaz, yükünü hafifletir.', rx + 20, 660, rw - 40, { size: 14, weight: 500, color: 'rgba(218,231,247,0.78)', lh: 1.48, maxLines: 4 });
}

// ---------------------------------------------------------------------------
// 2) Kaskad kontrol simülasyonu
const CASC = (() => {
  const TEND = 7, H = 0.004, DT = 2.2;
  // Kaskad: iç döngü v (τi=0.12), dış döngü T (τo=1.2); iç P Kpi=7, dış PI Kpo=2.4, Kio=1.1
  const cas = simRK((t, s) => {
    const [T, v, I, vref] = s;
    const d = t >= DT ? -0.9 : 0; // iç bozucu (akış hattı)
    const eT = 1 - T;
    const vrRaw = 2.4 * eT + I;
    const vr = clamp(vrRaw, -3, 3);
    const uIn = 7 * (vr - v);
    const u = clamp(uIn, -12, 12);
    const dI = 1.1 * eT + (t >= DT ? 0.0 : 0) + (vrRaw > vr || vrRaw < -3 ? 0 : 0);
    return [(-T + 1.35 * v) / 1.2, (-v + u + d) / 0.12, (vrRaw === vr ? 1.1 * eT : (vr > 3 ? Math.min(0, 1.1 * eT) : Math.max(0, 1.1 * eT))), 0];
  }, [0, 0, 0, 0], TEND, H);
  // Tek döngü: aynı tesis, PI doğrudan u: T' = (-T + 1.35 v)/1.2, v' = (-v + u + d)/0.12 ; u = Kp e + I
  const single = simRK((t, s) => {
    const [T, v, I] = s;
    const d = t >= DT ? -0.9 : 0;
    const eT = 1 - T;
    const uRaw = 2.0 * eT + I;
    const u = clamp(uRaw, -12, 12);
    const dI = 0.7 * eT + (uRaw !== u ? (u - uRaw) * 2 : 0);
    return [(-T + 1.35 * v) / 1.2, (-v + u + d) / 0.12, dI];
  }, [0, 0, 0], TEND, H);
  // uzun süreli (8 sn) simülasyonu 7 sn'ye kırp
  return { cas: cas.filter((o) => o.t <= TEND).map((o) => [o.t, o.x[0]]), single: single.filter((o) => o.t <= TEND).map((o) => [o.t, o.x[0]]), casV: cas.map((o) => [o.t, o.x[1]]), DT, TEND };
})();

function cascade(E) {
  head(E, 'Kaskad Kontrol: Hızlı İç, Yavaş Dış Döngü', 'İç döngü hızlı değişkeni (akış/akım/hız) 3–10 kat hızlı denetler; dış döngü yavaş değişkene (sıcaklık/konum) hedef üretir.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // ---- SOL: kaskad şema
  const lx = 80, ly = 180, lw = 700, lh = 568;
  panel(E, lx, ly, lw, lh);
  pTitle(E, lx + 22, ly + 32, 'KASKAD MİMARİ — dış çevrim iç çevrime hedef verir', a);
  // ---- dış toplam + Dış PI
  const yO = 278;
  D.text(c, 'r = 1', lx + 24, yO + 7, { size: 21, family: 'display', weight: 600, color: a2 });
  sumNode(E, lx + 126, yO, 20, { signs: [[-0.7, 0, '+'], [0, 0.75, '−']] });
  D.arrow(c, lx + 74, yO, lx + 102, yO, { color: a2, lw: 2.6, head: 10 });
  block(E, lx + 182, yO - 34, 146, 68, 'Dış PI', { sub: 'T denetleyici', color: a, size: 22, subSize: 12 });
  D.arrow(c, lx + 148, yO, lx + 178, yO, { color: a, lw: 2.6, head: 10 });
  // v_ref → iç toplam → İç P → Vana + akış (iç tesis)
  D.text(c, 'v_ref', lx + 342, yO - 12, { size: 13.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.72)' });
  sumNode(E, lx + 398, yO, 19, { signs: [[-0.7, 0, '+'], [0, -0.75, '−']] });
  D.arrow(c, lx + 330, yO, lx + 375, yO, { color: a, lw: 2.6, head: 10 });
  block(E, lx + 452, yO - 34, 104, 68, 'İç P', { sub: 'Kpi = 7', color: good, size: 21, subSize: 12 });
  D.arrow(c, lx + 420, yO, lx + 448, yO, { color: good, lw: 2.6, head: 10 });
  block(E, lx + 462, 344, 198, 68, 'Vana + akış', { sub: 'τi = 0,12 sn (hızlı)', color: good, size: 20, subSize: 12 });
  D.arrow(c, lx + 504, yO + 36, lx + 504, 340, { color: good, lw: 2.6, head: 11 });
  // iç tesis çıkışı → dış tesis (sıcaklık)
  block(E, lx + 174, 448, 250, 76, 'Isı değiştirici / T', { sub: 'τo = 1,2 sn (yavaş)', color: a, size: 21, subSize: 12.5, active: true, glow: 12 });
  D.line(c, lx + 660, 378, lx + 674, 378, { color: withAlpha(good, 0.8), lw: 2.6 });
  D.circle(c, lx + 674, 378, 4.5, { fill: good });
  D.line(c, lx + 674, 378, lx + 674, 486, { color: withAlpha(good, 0.8), lw: 2.6 });
  D.arrow(c, lx + 674, 486, lx + 428, 486, { color: withAlpha(good, 0.8), lw: 2.6, head: 11 });
  D.text(c, 'v (ölçülen akış)', lx + 492, 472, { size: 13, family: 'mono', weight: 600, color: good });
  // iç geri besleme: v → iç toplam (üstten −)
  D.line(c, lx + 674, 378, lx + 674, 228, { color: withAlpha(good, 0.7), lw: 2.6 });
  D.line(c, lx + 674, 228, lx + 398, 228, { color: withAlpha(good, 0.7), lw: 2.6 });
  D.arrow(c, lx + 398, 228, lx + 398, yO - 23, { color: withAlpha(good, 0.7), lw: 2.6, head: 10 });
  // dış geri besleme: T → dış toplam (alttan −)
  D.line(c, lx + 174, 486, lx + 126, 486, { color: withAlpha(a2, 0.8), lw: 2.6 });
  D.line(c, lx + 126, 486, lx + 126, yO + 44, { color: withAlpha(a2, 0.8), lw: 2.6 });
  D.arrow(c, lx + 126, yO + 44, lx + 126, yO + 22, { color: withAlpha(a2, 0.8), lw: 2.6, head: 10 });
  D.text(c, 'T ölçümü', lx + 24, 472, { size: 13, family: 'mono', weight: 600, color: withAlpha(a2, 0.9) });
  // iç bozucu
  const dPulse = 0.5 + 0.5 * Math.sin(E.clock * 2.2);
  D.text(c, 'iç bozucu (basınç, yük)', lx + 172, 391, { size: 13.5, family: 'mono', weight: 600, color: withAlpha(warn, 0.72 + 0.28 * dPulse) });
  D.arrow(c, lx + 390, 386, lx + 458, 386, { color: withAlpha(warn, 0.55 + 0.45 * dPulse), lw: 3, head: 11 });
  flow(E, [[lx + 74, yO], [lx + 102, yO]], { color: a2, count: 2, speed: 0.3, size: 5, lw: 0 });
  flow(E, [[lx + 148, yO], [lx + 178, yO]], { color: a, count: 2, speed: 0.3, size: 5, lw: 0 });
  flow(E, [[lx + 330, yO], [lx + 375, yO]], { color: a, count: 2, speed: 0.3, size: 5, lw: 0 });
  flow(E, [[lx + 420, yO], [lx + 448, yO]], { color: good, count: 2, speed: 0.3, size: 5, lw: 0 });
  flow(E, [[lx + 504, yO + 36], [lx + 504, 340]], { color: good, count: 2, speed: 0.4, size: 5, lw: 0 });
  flow(E, [[lx + 674, 378], [lx + 674, 486], [lx + 428, 486]], { color: good, count: 4, speed: 0.24, size: 5, lw: 0 });
  flow(E, [[lx + 674, 378], [lx + 674, 228], [lx + 398, 228], [lx + 398, yO - 23]], { color: good, count: 5, speed: 0.26, size: 5, lw: 0 });
  // not
  D.panel(c, lx + 22, ly + 414, lw - 44, 132, { fill: withAlpha(good, 0.06), stroke: withAlpha(good, 0.26), r: 14 });
  D.text(c, 'KURAL: iç döngü bant genişliği ≥ 3–10 × dış döngü', lx + 40, ly + 448, { size: 17, family: 'display', weight: 600, color: good });
  D.paragraph(c, 'İç döngü hızlıysa dışarıdan bakıldığında neredeyse anlık çalışır. Vana doğrusalsızlığı, basınç dalgalanması ve akış bozucuları sıcaklığa hiç ulaşmadan içeride bastırılır.', lx + 40, ly + 476, lw - 84, { size: 14.2, weight: 500, color: 'rgba(218,231,247,0.78)', lh: 1.45, maxLines: 3 });

  // ---- SAĞ: karşılaştırma grafiği
  const rx = 804, rw = 716;
  const g = chart(E, { x: rx, y: 180, w: rw, h: 344, xMin: 0, xMax: CASC.TEND, yMin: 0.2, yMax: 1.35, xTicks: 7, yTicks: 4, title: 'İÇ BOZUCU BASAMAĞINA TEPKİ — kaskad vs tek döngü', xLabel: 'zaman (sn)', yLabel: 'sıcaklık T', accent: good, padT: 48, padB: 50, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 2) });
  refY(E, g, 1.0, 'rgba(255,255,255,0.4)', 'hedef 1,0', { dash: [5, 7], right: true });
  series(E, g, CASC.single, bad, { lw: 3.2, glow: 4 });
  series(E, g, CASC.cas, good, { lw: 3.8, glow: 12 });
  refX(E, g, CASC.DT, withAlpha(warn, 0.55), 'iç bozucu', { dash: [5, 6] });
  const tc = mod(E.clock * 0.36, 1.08) * CASC.TEND;
  const atC = (arr) => { const i = clamp(Math.round(tc / 0.004), 0, arr.length - 1); return arr[i][1]; };
  cursor(E, g, tc, [{ y: atC(CASC.single), color: bad, clamp: [0.2, 1.35] }, { y: atC(CASC.cas), color: good, clamp: [0.2, 1.35] }], { color: a2, label: `t=${fmt(tc, 2)} · tek: ${fmt(atC(CASC.single), 3)} · kaskad: ${fmt(atC(CASC.cas), 3)}` });
  D.text(c, 'Kaskad: sapma küçük ve kısa', rx + 22, 562, { size: 14.5, family: 'mono', weight: 600, color: good });
  D.text(c, 'Tek döngü: bozucu dış değişkene ulaşır, toparlanma yavaş', rx + 22, 586, { size: 14.5, family: 'mono', weight: 600, color: bad });

  // ---- SAĞ ALT: kartlar
  panel(E, rx, 600, rw, 148);
  pTitle(E, rx + 22, 630, 'NE ZAMAN KASKAD?', a2);
  const cards = [['İki ölçüm var', 'iç: hızlı & doğrudan (akış, akım, hız)'], ['İç bozucu baskın', 'yük, basınç, besleme dalgalanması'], ['İç dinamik doğrusal değil', 'vana kazancı değişiyor → iç döngü lineerleştirir']];
  cards.forEach((cd, i) => {
    const x = rx + 22 + i * 230;
    D.text(c, cd[0], x, 668, { size: 16.5, family: 'display', weight: 600, color: i === 0 ? good : i === 1 ? a2 : a });
    D.paragraph(c, cd[1], x, 690, 210, { size: 12.5, weight: 500, color: 'rgba(214,228,246,0.72)', lh: 1.4, maxLines: 3 });
  });
}

// ---------------------------------------------------------------------------
// 5) Kazanç zamanlama
function gainScheduling(E) {
  head(E, 'Kazanç Zamanlama: Değişen Sistemler', 'Sistem çalışma noktasına göre değişiyorsa tek PID her yerde iyi olamaz: çalışma değişkenini ölçüp katsayıları tablodan değiştir.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // çalışma değişkeni v: 0.2..1.0; K(v)=1+1.5v, T(v)=0.4+0.9v
  const vCur = 0.6 + 0.36 * Math.sin(E.clock * 0.32 - 1.1);
  const Kv = (v) => 1 + 1.5 * v, Tv = (v) => 0.4 + 0.9 * v;
  const wnD = 2.2, zd = 0.8;
  const kpSched = (v) => (2 * zd * wnD * Tv(v) - 1) / Kv(v);
  const kiSched = (v) => (wnD * wnD * Tv(v)) / Kv(v);
  const v0 = 0.5; const kpFix = kpSched(v0), kiFix = kiSched(v0);
  // kapalı çevrim adım cevabı simülasyonu (PI + first-order plant)
  const simStep = (v, kp, ki, tEnd = 5) => {
    const Kp = Kv(v), T = Tv(v);
    const out = rk4((t, x) => { const [y, I] = x; const e = 1 - y; const u = kp * e + I; return [(-y + Kp * u) / T, ki * e]; }, [0, 0], 0, tEnd, 0.004, true);
    return out.map((o) => [o.t, o.x[0]]);
  };
  const ptsSched = simStep(vCur, kpSched(vCur), kiSched(vCur));
  const ptsFix = simStep(vCur, kpFix, kiFix);
  // ---- SOL ÜST: çalışma noktası eğrileri
  const g1 = chart(E, { x: 80, y: 180, w: 620, h: 282, xMin: 0.2, xMax: 1, yMin: 0, yMax: 2.6, xTicks: 4, yTicks: 4, title: 'TESİS PARAMETRELERİ — çalışma değişkeni v', xLabel: 'v (hız / yük / irtifa)', yLabel: 'K, T', padT: 72, padB: 48, padL: 62, fmtX: (v) => fmt(v, 1), fmtY: (v) => fmt(v, 1) });
  const kPts = [], tPts = []; for (let v = 0.2; v <= 1.001; v += 0.02) { kPts.push([v, Kv(v)]); tPts.push([v, Tv(v)]); }
  series(E, g1, kPts, a, { lw: 3.4, glow: 10 }); series(E, g1, tPts, a2, { lw: 3.4, glow: 10 });
  refX(E, g1, vCur, withAlpha(warn, 0.7), `v = ${fmt(vCur, 2)}`, { dash: [5, 6] });
  D.glowDot(c, g1.mx(vCur), g1.my(Kv(vCur)), 6, a, 14, 1); D.glowDot(c, g1.mx(vCur), g1.my(Tv(vCur)), 6, a2, 14, 1);
  D.text(c, '— K(v) = 1 + 1,5v', 102, 244, { size: 13.5, family: 'mono', weight: 600, color: a });
  D.text(c, '— T(v) = 0,4 + 0,9v', 330, 244, { size: 13.5, family: 'mono', weight: 600, color: a2 });

  // ---- SOL ALT: kazanç tablosu
  panel(E, 80, 464, 620, 284);
  pTitle(E, 102, 496, 'KAZANÇ TABLOSU — Kp = (2ζωnT−1)/K · Ki = ωn²T/K', warn);
  const heads = ['v', 'K(v)', 'T(v)', 'Kp', 'Ki'];
  const colX = [112, 200, 292, 404, 540];
  heads.forEach((h, i) => D.text(c, h, colX[i], 532, { size: 13.5, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.6)' }));
  [0.2, 0.4, 0.6, 0.8, 1.0].forEach((v, i) => {
    const y = 562 + i * 32; const active = Math.abs(v - vCur) < 0.11;
    if (active) { D.roundRect(c, 96, y - 24, 588, 32, 9); c.fillStyle = withAlpha(warn, 0.13); c.fill(); c.strokeStyle = withAlpha(warn, 0.4); c.lineWidth = 1.4; c.stroke(); }
    const vals = [fmt(v, 1), fmt(Kv(v), 2), fmt(Tv(v), 2), fmt(kpSched(v), 2), fmt(kiSched(v), 2)];
    vals.forEach((val, j) => D.text(c, val, colX[j], y, { size: 19, family: 'display', weight: active ? 600 : 500, color: active ? '#fff' : (j === 0 ? withAlpha(warn, 0.85) : '#e8f0fb') }));
  });
  D.text(c, `Sabit ayar (v = 0,5): Kp = ${fmt(kpFix, 2)} · Ki = ${fmt(kiFix, 2)}`, 102, 720, { size: 13, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.7)' });
  D.text(c, '→ düşük v’de agresif, yüksek v’de tembel kalır', 102, 738, { size: 13, family: 'mono', weight: 600, color: withAlpha(warn, 0.8) });

  // ---- SAĞ: zaman cevabı karşılaştırması
  const rx = 724, rw = 796;
  const g2 = chart(E, { x: rx, y: 180, w: rw, h: 344, xMin: 0, xMax: 5, yMin: 0, yMax: 1.65, xTicks: 5, yTicks: 4, title: 'BASAMAK CEVABI — zamanlanmış vs sabit PI', xLabel: 'zaman (sn)', yLabel: 'y(t)', accent: good, padT: 48, padB: 50, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  refY(E, g2, 1.0, 'rgba(255,255,255,0.4)', 'hedef 1,0', { dash: [5, 7], right: true });
  series(E, g2, ptsFix, bad, { lw: 3.2, glow: 4 });
  series(E, g2, ptsSched, good, { lw: 3.8, glow: 12 });
  const tc = mod(E.clock * 0.36, 1.08) * 5;
  const atS = (arr) => { const i = clamp(Math.round(tc / 0.004), 0, arr.length - 1); return clamp(arr[i][1], -0.1, 1.65); };
  cursor(E, g2, tc, [{ y: atS(ptsFix), color: bad, clamp: [0, 1.65] }, { y: atS(ptsSched), color: good, clamp: [0, 1.65] }], { color: a2, label: `v=${fmt(vCur, 2)} · t=${fmt(tc, 2)}` });
  D.text(c, '— sabit PI', rx + rw - 326, 209, { size: 13.5, family: 'mono', weight: 600, color: bad });
  D.text(c, '— zamanlanmış PI', rx + rw - 214, 209, { size: 13.5, family: 'mono', weight: 600, color: good });

  // ---- SAĞ ALT: anlık katsayılar + nasıl
  panel(E, rx, 540, rw, 208);
  pTitle(E, rx + 22, 570, 'ANLIK KAZANÇLAR', a);
  const car = [['Kp', fmt(kpSched(vCur), 2), a], ['Ki', fmt(kiSched(vCur), 2), a2], ['K(v)', fmt(Kv(vCur), 2), good], ['T(v)', fmt(Tv(vCur), 2) + ' sn', warn]];
  car.forEach((cd, i) => {
    const x = rx + 22 + i * 184;
    D.panel(c, x, 590, 172, 68, { fill: withAlpha(cd[2], 0.07), stroke: withAlpha(cd[2], 0.28), r: 12 });
    D.text(c, cd[0], x + 14, 614, { size: 13, family: 'mono', weight: 600, color: withAlpha(cd[2], 0.85) });
    D.text(c, cd[1], x + 14, 646, { size: 25, family: 'display', weight: 600, color: '#f6f9fe' });
  });
  D.paragraph(c, 'Uygulama: ölçülen çalışma değişkeni v bir tabloya/interpolasyona girer, Kp ve Ki anlık güncellenir. Geçişler yumuşatılmalı ve integral durumu taşınmalıdır; yoksa katsayı sıçraması kontrol işaretini zıplatır. (LPV: doğrusal parametre değişen sistemler.)', rx + 22, 682, rw - 44, { size: 14, weight: 500, color: 'rgba(218,231,247,0.78)', lh: 1.46, maxLines: 3 });
}

// ---------------------------------------------------------------------------
// 4) Bumpless transfer simülasyonu
const BUMP = (() => {
  const TEND = 6, H = 0.004, TSHIFT = 2.5, R = 1, UMAN = 1.2;
  const run = (track) => {
    const dt = simRK((t, s) => {
      const [y, I, u] = s;
      const e = R - y;
      let uNew, dI;
      if (t < TSHIFT) { uNew = UMAN; dI = track ? (UMAN - (1.5 * e + I)) / 0.15 : 0; }
      else { const raw = 1.5 * e + I; uNew = clamp(raw, -5, 6); dI = 2.0 * e + (raw !== uNew ? (uNew - raw) / 0.15 : 0); }
      return [-y + u, dI, (uNew - u) / 0.02];
    }, [0, track ? UMAN - 1.5 * (R) : 0, UMAN], TEND, H);
    return { y: dt.map((o) => [o.t, o.x[0]]), u: dt.map((o) => [o.t, o.x[2]]) };
  };
  return { ok: run(true), bad: run(false), TSHIFT, TEND };
})();

function bumpless(E) {
  head(E, 'Sarsıntısız Geçiş: Bumpless Transfer', 'Manuelden otomatiğe geçerken kontrol işareti sıçramamalıdır. İntegral, manuel çıkışı izleyerek otomatik moda hazırlanır.');
  const c = E.ctx, a = E.accent, a2 = E.accent2, good = '#6ee7a8', warn = '#ffb86b', bad = '#ff7a8a';
  // ---- SOL: geçiş zaman diyagramı
  const lx = 80, ly = 180, lw = 560, lh = 568;
  panel(E, lx, ly, lw, lh);
  pTitle(E, lx + 22, ly + 32, 'MOD GEÇİŞİ — t = 2,5 sn', a2);
  // manuel / otomatik bantları
  D.panel(c, lx + 24, ly + 52, 250, 46, { fill: withAlpha(warn, 0.12), stroke: withAlpha(warn, 0.4), r: 11 });
  D.text(c, 'MANUEL — operatör u = 1,2 V', lx + 40, ly + 81, { size: 15.5, family: 'mono', weight: 600, color: warn });
  D.panel(c, lx + 286, ly + 52, 250, 46, { fill: withAlpha(good, 0.12), stroke: withAlpha(good, 0.4), r: 11 });
  D.text(c, 'OTOMATİK — PI devrede', lx + 302, ly + 81, { size: 15.5, family: 'mono', weight: 600, color: good });
  // zaman çizgisi
  const tx0 = lx + 40, tx1 = lx + lw - 30, ty = ly + 150;
  D.line(c, tx0, ty, tx1, ty, { color: 'rgba(255,255,255,0.3)', lw: 2.4 });
  const tSw = lerp(tx0, tx1, 0.42);
  D.line(c, tSw, ty - 26, tSw, ty + 34, { color: '#fff', lw: 2.4, dash: [7, 6] });
  D.text(c, 'MOD DEĞİŞİMİ', tSw, ty - 38, { size: 15, family: 'mono', weight: 600, color: '#fff', align: 'center' });
  D.circle(c, tSw, ty, 8, { fill: '#fff', stroke: a, lw: 3 });
  D.text(c, 't = 0', tx0, ty + 30, { size: 13, family: 'mono', weight: 600, color: 'rgba(214,228,246,0.6)' });
  D.text(c, 't = 2,5 sn', tSw + 12, ty + 30, { size: 13, family: 'mono', weight: 600, color: warn });
  // izleme döngüsü (blok şeması)
  const bx = lx + 34, by = ly + 216;
  block(E, bx, by, 150, 62, 'u_manuel', { color: warn, size: 19 });
  block(E, bx + 210, by, 170, 62, 'İntegral izleme', { sub: 'I ← u_man − Kp·e', color: good, size: 18, subSize: 11.5 });
  D.arrow(c, bx + 152, by + 31, bx + 206, by + 31, { color: good, lw: 2.6, head: 10 });
  D.arrow(c, bx + 382, by + 31, bx + 440, by + 31, { color: a, lw: 2.6, head: 10 });
  D.text(c, 'u', bx + 446, by + 39, { size: 22, family: 'display', weight: 600, color: a });
  flow(E, [[bx + 152, by + 31], [bx + 206, by + 31]], { color: good, count: 3, speed: 0.3, size: 5, lw: 0 });
  flow(E, [[bx + 382, by + 31], [bx + 440, by + 31]], { color: a, count: 2, speed: 0.3, size: 5, lw: 0 });
  D.text(c, 'Manueldeyken integral, çıkışı sürekli “kovalar”.', bx, by + 104, { size: 15, family: 'mono', weight: 600, color: 'rgba(218,231,247,0.82)' });
  D.paragraph(c, 'Böylece otomatiğe geçildiğinde I terimi doğru değerdedir ve u = Kp·e + I kesintisiz devam eder. Referans rampayla verilir, setpoint ağırlığı kullanılır; motor/vana şok yaşamaz.', bx, by + 134, lw - 68, { size: 14.2, weight: 500, color: 'rgba(218,231,247,0.78)', lh: 1.46, maxLines: 3 });
  D.panel(c, lx + 24, ly + 466, lw - 48, 76, { fill: withAlpha(bad, 0.08), stroke: withAlpha(bad, 0.3), r: 11 });
  D.paragraph(c, 'İzleme yoksa: u aniden sıçrar → motor zıplar, vana çarpar, ürün bozulur.', lx + 40, ly + 498, lw - 84, { size: 14.2, family: 'mono', weight: 600, color: '#ffd6d2', lh: 1.4, maxLines: 2 });

  // ---- SAĞ: iki grafik (u ve y)
  const rx = 664, rw = 856;
  const gu = chart(E, { x: rx, y: 180, w: rw, h: 282, xMin: 0, xMax: 6, yMin: 0, yMax: 2.4, xTicks: 6, yTicks: 4, title: 'KONTROL İŞARETİ u(t) — izleme yok (kırmızı) vs izleme var (yeşil)', xLabel: 'zaman (sn)', yLabel: 'u (V)', accent: a, padT: 74, padB: 44, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 1) });
  refX(E, gu, BUMP.TSHIFT, 'rgba(255,255,255,0.45)', 'manuel → otomatik', { dash: [5, 6] });
  series(E, gu, BUMP.bad.u, bad, { lw: 3, glow: 4 });
  series(E, gu, BUMP.ok.u, good, { lw: 3.8, glow: 12 });
  const tc = mod(E.clock * 0.36, 1.08) * BUMP.TEND;
  const atU = (arr) => { const i = clamp(Math.round(tc / 0.004), 0, arr.length - 1); return arr[i][1]; };
  cursor(E, gu, tc, [{ y: atU(BUMP.bad.u), color: bad, clamp: [0, 2.4] }, { y: atU(BUMP.ok.u), color: good, clamp: [0,2.4] }], { color: a2, label: `t=${fmt(tc, 2)} · sıçramasız: ${fmt(atU(BUMP.ok.u), 2)} V` });
  D.text(c, 'izleme yok → −0,3 V’a sıçrama (1,5 V!)', rx + 22, 248, { size: 13.5, family: 'mono', weight: 600, color: bad });
  D.text(c, 'izleme var → 1,2 V’dan yumuşak devam', rx + 390, 248, { size: 13.5, family: 'mono', weight: 600, color: good });

  const gy = chart(E, { x: rx, y: 478, w: rw, h: 270, xMin: 0, xMax: 6, yMin: 0.5, yMax: 1.35, xTicks: 6, yTicks: 4, title: 'ÇIKIŞ y(t) — sıçrama olmayınca tesis sarsılmaz', accent: good, padT: 46, padB: 48, fmtX: (v) => fmt(v, 0), fmtY: (v) => fmt(v, 2) });
  refY(E, gy, 1.0, 'rgba(255,255,255,0.4)', 'hedef 1,0', { dash: [5, 7], right: true });
  refX(E, gy, BUMP.TSHIFT, 'rgba(255,255,255,0.45)', null, { dash: [5, 6] });
  series(E, gy, BUMP.bad.y, bad, { lw: 3, glow: 4 });
  series(E, gy, BUMP.ok.y, good, { lw: 3.8, glow: 12 });
  const atY = (arr) => { const i = clamp(Math.round(tc / 0.004), 0, arr.length - 1); return arr[i][1]; };
  cursor(E, gy, tc, [{ y: atY(BUMP.bad.y), color: bad, clamp: [0.5, 1.35] }, { y: atY(BUMP.ok.y), color: good, clamp: [0.5, 1.35] }], { color: a2, label: `y=${fmt(atY(BUMP.ok.y), 3)} V` });
}

export function renderCh07(E) {
  if (E.sc === 0) feedForward(E);
  else if (E.sc === 1) cascade(E);
  else if (E.sc === 2) gainScheduling(E);
  else bumpless(E);
}
