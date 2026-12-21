// Lab 02 — BER & AWGN Kanalı: gerçek bit benzetimi + teori eğrileri + Shannon sınırı
import * as D from '../engine/draw.js';
import { berChart, bitRow, bitCell, clamp, withAlpha, roundRect, text, TAU, pulse } from '../engine/code-vis.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';
import { simulateAll, simulateScheme, bpskBer, hamming74HardTheory, shannonLimitDb, makeRng } from './cores/ber.js';
import { convEncode, viterbiDecode } from './cores/conv.js';

const COL = { unc: '#5ad7e8', ham: '#fbbf24', hard: '#fb7185', soft: '#6ee7b7', limit: '#a78bfa' };

function makeTheory(scheme, xMax) {
  const pts = [];
  for (let x = 0; x <= xMax + 1e-9; x += 0.25) {
    let y;
    if (scheme === 'uncoded') y = bpskBer(x);
    else if (scheme === 'hamming74') y = hamming74HardTheory(x);
    if (y > 0 && y >= 1e-12) pts.push([x, y]);
  }
  return pts;
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="BER ve AWGN kanalı laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-emax', 'En yüksek Eb/N₀', 6, 12, 1, 10, (v) => `${v} dB`)}
      ${ctlSlider('r-bits', 'Benzetim bütçesi (bilgi biti / nokta)', 10, 60, 10, 20, (v) => `${v} bin`)}
      ${ctlSeg('seg-rate', 'Shannon sınırı için oran R', [{ v: '0.5', l: 'R = 1/2' }, { v: '0.6667', l: 'R = 2/3' }, { v: '0.75', l: 'R = 3/4' }], '0.5')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-limit', l: 'Shannon sınırı (bu R)', big: true },
        { id: 'ro-unc', l: 'Kodlanmamış BPSK @ 10⁻⁵' },
        { id: 'ro-soft', l: 'Yumuşak Viterbi: en düşük BER' },
        { id: 'ro-gain', l: 'Yumuşak Viterbi kazancı (son nokta)' },
        { id: 'ro-bits', l: 'İşlenen toplam bit' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { eMax: 10, bitsK: 20, rate: 0.5 };
  let sim = { points: [], done: 0, total: 0, ready: false, token: 0, frame: null };
  let timer = null;

  function runSim() {
    const token = ++sim.token;
    clearTimeout(timer);
    const xMax = state.eMax, bits = state.bitsK * 1000;
    const pts = [];
    for (let x = 0; x <= xMax; x++) pts.push({ x, done: false });
    sim = { points: pts, done: 0, total: pts.length, ready: false, token, frame: null };
    root.dataset.berReady = '0';
    setRO(root, 'ro-bits', `0 / ${pts.length} nokta`);
    const step = () => {
      if (token !== sim.token) return;
      const i = sim.done;
      if (i >= pts.length) {
        sim.ready = true;
        root.dataset.berReady = '1';
        updateReadouts();
        return;
      }
      const x = pts[i].x;
      pts[i] = { x, done: true, ...simulateAll(x, bits, 1000 + Math.round(x * 37)) };
      sim.done++;
      if (i === pts.length - 1) {
        // canlı tek çerçeve: son noktada yumuşak Viterbi
        const rng = makeRng(4242);
        const msg = rng.bits(28);
        const { coded } = convEncode(msg, 3, 0o7, 0o5, { terminate: true });
        const sigma = Math.sqrt(1 / (Math.pow(10, x / 10)));
        const rx = coded.map((b) => (b ? -1 : 1) + sigma * rng.gauss());
        const dec = viterbiDecode(rx, 3, 0o7, 0o5, { terminated: true, hard: false });
        sim.frame = { dB: x, trueBits: msg, decBits: dec.bits.slice(0, 28), corked: rx.filter((_, k) => k % 2 === 0).map((v) => (v < 0 ? 1 : 0)) };
      }
      updateReadouts();
      timer = setTimeout(step, 16);
    };
    timer = setTimeout(step, 30);
  }

  function curveOf(points, key) {
    const arr = points.filter((p) => p.done && p[key] && p[key].errors > 0).map((p) => [p.x, p[key].ber]);
    return arr;
  }
  function floorPts(points, key) {
    return points.filter((p) => p.done && p[key] && p[key].errors === 0).map((p) => [p.x, 1 / p[key].bits]);
  }

  function updateReadouts() {
    const r = state.rate;
    setRO(root, 'ro-limit', `${fmtNum(shannonLimitDb(r), 2)} dB`);
    setRO(root, 'ro-unc', '9,59 dB');
    const done = sim.points.filter((p) => p.done);
    const softPts = curveOf(sim.points, 'convSoft');
    const lowest = softPts.length ? softPts[softPts.length - 1] : null;
    setRO(root, 'ro-soft', lowest ? `${lowest[1].toExponential(1).replace('.', ',')} @ ${lowest[0]} dB` : '—');
    const lastX = done.length ? done[done.length - 1].x : 0;
    const last = done[done.length - 1];
    if (last && last.uncoded && last.convSoft && last.convSoft.errors > 0) {
      // aynı Eb/N0'da kaba kazanç (uncoded vs soft aynı BER değil; yön gösterici: 10^-5 referansına göre)
      const target = 1e-5;
      // soft eğrisinden 10^-5'e doğrusal interpolasyon (log BER)
      let softAt = null;
      for (let i = 1; i < softPts.length; i++) {
        const [x0, y0] = softPts[i - 1], [x1, y1] = softPts[i];
        const l0 = Math.log10(y0), l1 = Math.log10(y1), lt = Math.log10(target);
        if ((l0 - lt) * (l1 - lt) <= 0 && l0 !== l1) { softAt = x0 + (x1 - x0) * (l0 - lt) / (l0 - l1); break; }
      }
      setRO(root, 'ro-gain', softAt != null ? `≈ ${fmtNum(9.59 - softAt, 1)} dB @ 10⁻⁵` : `son nokta ${lastX} dB: ${last.convSoft.ber < 1e-4 ? last.convSoft.ber.toExponential(1).replace('.', ',') : fmtNum(last.convSoft.ber * 100, 2) + '%'}`);
    } else setRO(root, 'ro-gain', done.length === sim.total ? 'eğri tamamlandı' : 'hesaplanıyor…');
    setRO(root, 'ro-bits', `${done.length} / ${sim.total} nokta · ${fmtNum(done.length * state.bitsK * 4, 0)} bin bit`);
  }

  bindRange(root, 'r-emax', state, 'eMax', (v) => `${v} dB`, runSim);
  bindRange(root, 'r-bits', state, 'bitsK', (v) => `${v} bin`, runSim);
  bindSeg(root, 'seg-rate', state, 'rate', updateReadouts, Number);

  function draw(t) {
    prepare();
    labBg(ctx, '#5ad7e8', '#6ee7b7');
    const acc = '#6ee7b7', cy = '#5ad7e8', am = '#fbbf24', ro = '#fb7185';
    const xMax = state.eMax, xMin = 0;
    // ================= SOL: BER GRAFİĞİ =================
    const pts = sim.points;
    const readyFrac = sim.done / Math.max(1, sim.total);
    const limit = shannonLimitDb(state.rate);
    const scanX = xMin + ((t * 1.4) % 1) * (xMax - xMin);
    // eğri verileri
    const cUnc = curveOf(pts, 'uncoded');
    const cHam = curveOf(pts, 'hamming74');
    const cHard = curveOf(pts, 'convHard');
    const cSoft = curveOf(pts, 'convSoft');
    const curves = [];
    if (cUnc.length > 1) curves.push({ pts: cUnc, color: COL.unc, lw: 2.6, glow: 8 });
    if (cHam.length > 1) curves.push({ pts: cHam, color: COL.ham, lw: 2.4 });
    if (cHard.length > 1) curves.push({ pts: cHard, color: COL.hard, lw: 2.4 });
    if (cSoft.length > 1) curves.push({ pts: cSoft, color: COL.soft, lw: 3.2, glow: 14 });
    // teori eğrileri (kesikli)
    curves.push({ pts: makeTheory('uncoded', xMax), color: COL.unc, lw: 1.4, dash: [4, 6], alpha: 0.55, points: false });
    curves.push({ pts: makeTheory('hamming74', xMax), color: COL.ham, lw: 1.4, dash: [4, 6], alpha: 0.55, points: false });
    // bant dışı kalan sıfır hata noktaları (taban işareti)
    const markers = [];
    floorPts(pts, 'convSoft').forEach((p) => markers.push({ x: p[0], ber: p[1], color: COL.soft, r: 3.4, alpha: 0.8, label: null }));
    // Shannon dikey çizgisi
    if (limit >= xMin && limit <= xMax) markers.push({ x: limit, ber: 1, vline: true, color: COL.limit, alpha: 0.75, r: 0.01, label: `Shannon R=${state.rate === 0.5 ? '1/2' : state.rate === 0.75 ? '3/4' : '2/3'}: ${fmtNum(limit, 2)} dB`, dx: 8, dy: 19, align: 'left' });
    // tarama işaretçisi (sürekli hareket)
    const activeDone = pts.filter((p) => p.done);
    if (activeDone.length) {
      const cur = activeDone[Math.floor((t * 0.45) % activeDone.length)];
      const curUnc = bpskBer(cur.x);
      if (curUnc >= 1e-10) markers.push({ x: cur.x, ber: curUnc, color: '#fff', r: 4.6, alpha: 0.9 });
    }
    const ch = berChart(ctx, 20, 18, 848, 484, {
      xMin, xMax, yTop: 0, yBot: -7, curves, markers, gridX: 1, gridY: 1,
      accent: acc, accent2: cy, pad: { l: 62, r: 20, t: 86, b: 46 },
      zones: [{ x0: Math.max(xMin, limit), x1: xMax, color: COL.limit, label: 'KAPASİTE ALTINDA — HATASIZ İLETİŞİM MÜMKÜN' }],
    });
    // grafik başlığı
    text(ctx, 'BER — GERÇEK BİT BENZETİMİ + TEORİ', 44, 43, { size: 11.5, family: 'mono', weight: 600, color: cy, ls: 1.3 });
    text(ctx, sim.ready ? `${pts.length} nokta · ${state.bitsK} bin bilgi biti/nokta · kesikli: teori` : `benzetim sürüyor… ${sim.done}/${sim.total} nokta`, 846, 43, { size: 10.6, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'right' });
    // efsane (üst şerit)
    const leg = [
      ['Kodlanmamış BPSK', COL.unc], ['Hamming(7,4) sert', COL.ham], ['Evrişimli sert', COL.hard], ['Evrişimli yumuşak', COL.soft],
    ];
    leg.forEach(([l, c], i) => {
      const lx = 44 + i * 198, ly = 67;
      D.line(ctx, lx, ly - 4, lx + 20, ly - 4, { color: c, lw: 3 });
      text(ctx, l, lx + 26, ly, { size: 10.4, family: 'mono', weight: 500, color: 'rgba(222,234,248,0.8)' });
    });

    // ================= SAĞ PANEL =================
    const R = { x: 888, y: 18, w: 370, h: 484 };
    D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.64)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    text(ctx, 'CANLI TEK ÇERÇEVE', R.x + 20, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: acc, ls: 1.3 });
    if (sim.frame) {
      const f = sim.frame;
      text(ctx, `yumuşak Viterbi @ ${f.dB} dB`, R.x + R.w - 20, R.y + 28, { size: 11, family: 'mono', color: 'rgba(214,228,246,0.6)', align: 'right' });
      text(ctx, 'Gönderilen 28 bilgi biti', R.x + 20, R.y + 60, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.52)' });
      const c1 = bitRow(ctx, R.x + 20, R.y + 70, f.trueBits, { cell: 10.4, gap: 2.6, color: cy, size: 7.4, r: 2.6, glow: 0 });
      text(ctx, 'Çözülen 28 bit (kırmızı = hata)', R.x + 20, R.y + 104, { size: 10.2, family: 'mono', color: 'rgba(214,228,246,0.52)' });
      const errs = new Set(); f.decBits.forEach((b, i) => { if (b !== f.trueBits[i]) errs.add(i); });
      bitRow(ctx, R.x + 20, R.y + 114, f.decBits, { cell: 10.4, gap: 2.6, color: acc, error: errs, size: 7.4, r: 2.6 });
      text(ctx, errs.size ? `${errs.size} bit hatalı` : '0 bit hatalı — çerçeve kusursuz', R.x + 20, R.y + 146, { size: 11, family: 'mono', weight: 600, color: errs.size ? ro : acc });
    } else {
      D.paragraph(ctx, 'Gerçek bitler kodlanıp BPSK ile AWGN kanalından geçiriliyor; benzetim ilerledikçe canlı çerçeve burada belirir.', R.x + 20, R.y + 64, R.w - 40, { size: 12, color: 'rgba(214,228,246,0.66)', lh: 1.5 });
    }
    // Formüller
    D.line(ctx, R.x + 20, R.y + 166, R.x + R.w - 20, R.y + 166, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    text(ctx, 'NEDEN EĞRİ DÜŞER?', R.x + 20, R.y + 190, { size: 10.5, family: 'mono', weight: 600, color: am, ls: 1.2 });
    text(ctx, 'AWGN kanalda BPSK: Pb = Q(√(2·Eb/N₀))', R.x + 20, R.y + 216, { size: 12, family: 'mono', weight: 600, color: '#f3f8ff' });
    text(ctx, 'Kodlu sistemde her kod biti enerjisi R·Eb;', R.x + 20, R.y + 240, { size: 11.2, family: 'body', color: 'rgba(214,228,246,0.7)' });
    text(ctx, 'Eb/N₀ bilgi biti başına tanımlanır → adil karşılaştırma.', R.x + 20, R.y + 258, { size: 11.2, family: 'body', color: 'rgba(214,228,246,0.7)' });
    // küçük limit kartları
    const cards = [
      { k: 'Shannon sınırı (R)', v: `${fmtNum(limit, 2)} dB`, c: COL.limit },
      { k: 'Kodlanmamış @ 10⁻⁵', v: '9,59 dB', c: COL.unc },
      { k: 'BPSK kısıtlı sınır (R=1/2)', v: '≈ 0,19 dB', c: COL.soft },
    ];
    cards.forEach((cd, i) => {
      const y = R.y + 286 + i * 44;
      D.roundRect(ctx, R.x + 20, y, R.w - 40, 36, 10);
      ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill();
      ctx.strokeStyle = withAlpha(cd.c, 0.22); ctx.lineWidth = 1; ctx.stroke();
      text(ctx, cd.k, R.x + 32, y + 22, { size: 11, family: 'body', weight: 500, color: 'rgba(214,228,246,0.7)' });
      text(ctx, cd.v, R.x + R.w - 32, y + 23, { size: 13, family: 'mono', weight: 700, color: cd.c, align: 'right' });
    });
    const pul = pulse(t, 2.4);
    D.circle(ctx, R.x + 26, R.y + 440, 4.5 + pul * 1.6, { fill: withAlpha(acc, 0.55 + 0.35 * pul) });
    D.paragraph(ctx, 'Yumuşak Viterbi güvenilirlik bilgisini korelate eder; sert karar ise bit başına karar atar. Fark tipik olarak ~2 dB kod kazancıdır.', R.x + 24, R.y + 454, R.w - 46, { size: 11, family: 'body', weight: 500, color: 'rgba(214,228,246,0.66)', lh: 1.45, maxLines: 3 });
  }

  runSim();
  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw(Math.max(0, (now - t0) / 1000)); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); clearTimeout(timer); sim.token++; } };
}
