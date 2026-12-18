// Lab 06 — ESD/Surge Koruma Zinciri
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, readoutHtml, labTip, bindRange, bindSeg, setRO, fmtNum } from './common.js';

const ACC = '#fbbf24', ACC2 = '#34d399', CYAN = '#38bdf8', RED = '#ff6b6b';
const R_DYN = 0.5; // TVS dinamik direnci (Ω)
const V_IC_LIMIT = 30; // hedef kalan gerilim (V)

const SRC = {
  esd: { l: 'ESD (150 pF / 330 Ω)', IpkPerV: 3.75e-3, tr: 1e-9, Csrc: 150e-12, defaultKv: 8, note: 'IEC 61000-4-2 HBM modeli; 3,75 A/kV tepe akım.' },
  eft: { l: 'EFT (5/50 ns)', IpkPerV: 1 / 50, tr: 5e-9, Csrc: 0, defaultKv: 2, note: 'IEC 61000-4-4 hızlı darbe treni; 50 Ω kaynak.' },
  surge: { l: 'Surge (1,2/50 µs)', IpkPerV: 1 / 2, tr: 1.2e-6, Csrc: 0, defaultKv: 2, note: 'IEC 61000-4-5 kombinasyon dalgası; 2 Ω kaynak, 8/20 µs akım.' },
};

export function pulseEval(st) {
  const s = SRC[st.type];
  const V0 = st.v0Kv * 1000;
  const Ipk = s.IpkPerV * V0; // kaynak tepe akımı (kısa devre)
  const Rsrc = V0 / Ipk;
  const Ieff = V0 / (Rsrc + st.rs);
  let Esrc;
  if (st.type === 'esd') Esrc = 0.5 * s.Csrc * V0 * V0;
  else if (st.type === 'eft') Esrc = 0.5 * V0 * Ipk * 50e-9;
  else Esrc = 0.5 * V0 * Ipk * 20e-6;
  const Etvs = Esrc * (Rsrc / (Rsrc + st.rs));
  const Vclamp = st.vtvs + R_DYN * Ieff;
  const dIdt = Ieff / s.tr;
  const Vover = st.lNh * 1e-9 * dIdt;
  const kf = 1 / (1 + (st.rs * st.cnF * 1e-9) / s.tr);
  const Vic = Vclamp + Vover * kf;
  return { V0, Ipk, Rsrc, Ieff, Esrc, Etvs, Vclamp, Vover, kf, Vic };
}

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="ESD ve surge koruma zinciri laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('r-v0', 'Darbe gerilimi', 1, 12, 0.5, 8, (v) => `${fmtNum(v, 1)} kV`)}
      ${ctlSlider('r-rs', 'Seri direnç R_s', 0, 100, 1, 10, (v) => `${v} Ω`)}
      ${ctlSlider('r-l', 'TVS bağlantı / seri endüktans L', 0, 200, 5, 50, (v) => `${v} nH`)}
      ${ctlSlider('r-c', 'Şönt kapasite C', 0.1, 100, 0.1, 1, (v) => `${fmtNum(v, 1)} nF`)}
      ${ctlSlider('r-vt', 'TVS kırpma gerilimi V_TVS', 5, 48, 1, 12, (v) => `${v} V`)}
      ${ctlSeg('s-type', 'Darbe türü', [{ v: 'esd', l: 'ESD' }, { v: 'eft', l: 'EFT' }, { v: 'surge', l: 'Surge' }], 'esd')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-vic', l: 'IC üzerinde kalan gerilim', big: true },
        { id: 'ro-status', l: 'Koruma durumu', big: true },
        { id: 'ro-ipk', l: 'Kaynak tepe akımı' },
        { id: 'ro-ieff', l: 'Seri dirençle akım' },
        { id: 'ro-esrc', l: 'Kaynak darbe enerjisi' },
        { id: 'ro-overshoot', l: 'Endüktif aşma (L·di/dt)' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { v0Kv: 8, rs: 10, lNh: 50, cnF: 1, vtvs: 12, type: 'esd' };
  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  const setRange = (id, value) => {
    const input = root.querySelector(`#${id}`);
    if (!input) return;
    input.value = String(value);
    const n = Number(input.value);
    const min = Number(input.min), max = Number(input.max);
    input.style.setProperty('--fill', `${((n - min) / Math.max(1e-9, max - min)) * 100}%`);
    const lbl = root.querySelector(`[data-val="${id}"]`);
    if (lbl) lbl.textContent = id === 'r-v0' ? `${fmtNum(n, 1)} kV` : String(n);
  };
  bindRange(root, 'r-v0', state, 'v0Kv', (v) => `${fmtNum(v, 1)} kV`);
  bindRange(root, 'r-rs', state, 'rs', (v) => `${v} Ω`);
  bindRange(root, 'r-l', state, 'lNh', (v) => `${v} nH`);
  bindRange(root, 'r-c', state, 'cnF', (v) => `${fmtNum(v, 1)} nF`);
  bindRange(root, 'r-vt', state, 'vtvs', (v) => `${v} V`);
  bindSeg(root, 's-type', state, 'type', () => {
    state.v0Kv = SRC[state.type].defaultKv;
    setRange('r-v0', state.v0Kv);
  }, (v) => v, (v) => (SRC[v] || {}).l || '');

  const fmtEnergy = (j) => (j >= 1 ? `${fmtNum(j, 2)} J` : j >= 1e-3 ? `${fmtNum(j * 1e3, 2)} mJ` : `${fmtNum(j * 1e6, 1)} µJ`);

  function draw(t) {
    prepare();
    labBg(ctx, ACC, ACC2);
    const ev = pulseEval(state);
    const s = SRC[state.type];
    const status = ev.Vic <= V_IC_LIMIT ? 'green' : ev.Vic <= V_IC_LIMIT * 2 ? 'amber' : 'red';
    const statusTxt = status === 'green' ? 'YÜK KORUNUYOR' : status === 'amber' ? 'SINIRDA' : 'RİSKLİ';
    const statusCol = status === 'green' ? ACC2 : status === 'amber' ? ACC : RED;

    ro('ro-vic', `${fmtNum(ev.Vic, 1)} V`);
    ro('ro-status', statusTxt);
    ro('ro-ipk', `${fmtNum(ev.Ipk, ev.Ipk >= 100 ? 0 : 1)} A`);
    ro('ro-ieff', `${fmtNum(ev.Ieff, ev.Ieff >= 100 ? 0 : 2)} A`);
    ro('ro-esrc', fmtEnergy(ev.Esrc));
    ro('ro-overshoot', `${fmtNum(ev.Vover, 0)} V → ${fmtNum(ev.Vover * ev.kf, 1)} V`);

    // ================= SOL: KORUMA ZİNCİRİ ŞEMASI =================
    const L = { x: 24, y: 18, w: 656, h: 484 };
    D.panel(ctx, L.x, L.y, L.w, L.h, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'KORUMA ZİNCİRİ — KONEKTÖRDEN ENTEGREYE', L.x + 22, L.y + 27, { size: 11, family: 'mono', weight: 600, color: ACC, ls: 1.4 });
    D.text(ctx, s.note, L.x + L.w - 22, L.y + 27, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'right' });

    const y0 = L.y + 162;
    const xIn = L.x + 56, xRs = L.x + 176, xL = L.x + 268, xNode = L.x + 384, xIc = L.x + 512;
    // Konektör + darbe kaynağı
    D.panel(ctx, xIn - 34, y0 - 56, 78, 112, { fill: 'rgba(255,255,255,0.035)', stroke: 'rgba(255,255,255,0.14)', r: 12 });
    D.text(ctx, 'KONEKTÖR', xIn + 5, y0 - 30, { size: 9.2, family: 'mono', weight: 600, color: ACC, align: 'center', ls: 0.4 });
    D.text(ctx, `${fmtNum(state.v0Kv, 1)} kV`, xIn + 5, y0 + 2, { size: 17, family: 'display', weight: 600, color: '#f5f8fd', align: 'center' });
    D.text(ctx, `${fmtNum(ev.Ipk, ev.Ipk >= 100 ? 0 : 1)} A tepe`, xIn + 5, y0 + 24, { size: 9.6, family: 'mono', color: 'rgba(210,225,244,0.6)', align: 'center' });
    // Kıvılcım animasyonu
    for (let k = 0; k < 5; k++) {
      const ph = D.mod(t * 1.2 + k * 0.2, 1);
      const ang = k * 1.26 + t * 0.4;
      const len = 16 + ph * 20;
      D.line(ctx, xIn + 30, y0 - 8, xIn + 30 + Math.cos(ang) * len, y0 - 8 + Math.sin(ang) * len, { color: D.withAlpha(ACC, 0.8 * (1 - ph)), lw: 1.6 });
    }
    D.glowDot(ctx, xIn + 30, y0 - 8, 3.2, ACC, 14, 0.6 + 0.4 * Math.sin(t * 9));

    // Ana hat
    D.line(ctx, xIn + 44, y0, xNode, y0, { color: 'rgba(255,255,255,0.55)', lw: 2.6 });
    D.line(ctx, xNode, y0, xIc - 40, y0, { color: 'rgba(255,255,255,0.55)', lw: 2.6 });
    // Seri direnç
    D.roundRect(ctx, xRs - 30, y0 - 13, 60, 26, 5); ctx.fillStyle = 'rgba(10,15,28,0.95)'; ctx.fill(); ctx.strokeStyle = ACC; ctx.lineWidth = 2; ctx.stroke();
    D.text(ctx, `${state.rs} Ω`, xRs, y0 + 4, { size: 11.5, family: 'mono', weight: 600, color: ACC, align: 'center' });
    D.text(ctx, 'R_s', xRs, y0 - 24, { size: 10, family: 'mono', color: 'rgba(210,225,244,0.6)', align: 'center' });
    // Seri endüktans
    ctx.save(); ctx.strokeStyle = CYAN; ctx.lineWidth = 2.4;
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(xL - 26 + i * 15, y0 - 1, 7.5, Math.PI, 0); ctx.stroke(); }
    ctx.restore();
    D.text(ctx, `${state.lNh} nH`, xL - 2, y0 - 24, { size: 10.4, family: 'mono', weight: 600, color: CYAN, align: 'center' });
    D.text(ctx, 'L (ferrit + bağlantı)', xL - 2, y0 + 26, { size: 9.2, family: 'mono', color: 'rgba(210,225,244,0.5)', align: 'center' });

    // TVS dalı (şönt)
    D.line(ctx, xNode, y0, xNode, y0 + 76, { color: 'rgba(255,255,255,0.45)', lw: 2.4 });
    D.polygon(ctx, [[xNode - 15, y0 + 76], [xNode + 15, y0 + 76], [xNode, y0 + 102]], { fill: 'rgba(251,191,36,0.22)', stroke: ACC, lw: 2 });
    D.line(ctx, xNode - 15, y0 + 102, xNode + 15, y0 + 102, { color: ACC, lw: 2.4 });
    D.line(ctx, xNode, y0 + 102, xNode, y0 + 118, { color: 'rgba(255,255,255,0.45)', lw: 2.4 });
    D.line(ctx, xNode - 14, y0 + 118, xNode + 14, y0 + 118, { color: 'rgba(255,255,255,0.35)', lw: 2 });
    D.line(ctx, xNode - 8, y0 + 123, xNode + 8, y0 + 123, { color: 'rgba(255,255,255,0.25)', lw: 2 });
    D.line(ctx, xNode - 3, y0 + 128, xNode + 3, y0 + 128, { color: 'rgba(255,255,255,0.18)', lw: 2 });
    D.text(ctx, `TVS ${state.vtvs} V`, xNode + 34, y0 + 90, { size: 10.5, family: 'mono', weight: 600, color: ACC });
    D.text(ctx, `kırpma ≈ ${fmtNum(ev.Vclamp, 1)} V`, xNode + 34, y0 + 106, { size: 9.6, family: 'mono', color: 'rgba(226,236,250,0.62)' });

    // Şönt kapasite (IC girişinde)
    const xCap = xNode + 82;
    D.circle(ctx, xCap, y0, 4, { fill: '#fff' });
    D.line(ctx, xCap, y0, xCap, y0 + 66, { color: 'rgba(255,255,255,0.4)', lw: 2.2 });
    D.line(ctx, xCap - 15, y0 + 66, xCap + 15, y0 + 66, { color: ACC2, lw: 3 });
    D.line(ctx, xCap - 15, y0 + 74, xCap + 15, y0 + 74, { color: ACC2, lw: 3 });
    D.line(ctx, xCap, y0 + 74, xCap, y0 + 90, { color: 'rgba(255,255,255,0.4)', lw: 2.2 });
    D.line(ctx, xCap - 12, y0 + 90, xCap + 12, y0 + 90, { color: 'rgba(255,255,255,0.3)', lw: 2 });
    D.text(ctx, `C ${fmtNum(state.cnF, 1)} nF`, xCap + 16, y0 + 48, { size: 10.2, family: 'mono', weight: 600, color: ACC2 });

    // Korunan IC
    D.panel(ctx, xIc - 40, y0 - 44, 118, 88, { fill: 'rgba(255,255,255,0.035)', stroke: D.withAlpha(statusCol, 0.6), r: 12 });
    for (let k = 0; k < 4; k++) D.line(ctx, xIc - 40, y0 - 28 + k * 18, xIc - 52, y0 - 28 + k * 18, { color: 'rgba(255,255,255,0.4)', lw: 2 });
    D.text(ctx, 'KORUNAN', xIc + 19, y0 - 16, { size: 9.2, family: 'mono', weight: 600, color: 'rgba(210,225,244,0.6)', align: 'center', ls: 0.6 });
    D.text(ctx, 'IC', xIc + 19, y0 + 4, { size: 19, family: 'display', weight: 600, color: '#f5f8fd', align: 'center' });
    D.text(ctx, `${fmtNum(ev.Vic, 1)} V`, xIc + 19, y0 + 24, { size: 12.5, family: 'mono', weight: 700, color: statusCol, align: 'center' });

    // Yol boyunca hareket eden darbe paketi (TVS'te kırpılır)
    for (let k = 0; k < 3; k++) {
      const ph = D.mod(t * 0.75 + k / 3, 1);
      const x = xIn + 44 + ph * (xNode - xIn - 44);
      D.glowDot(ctx, x, y0, 4.2, ACC, 14, Math.min(1, ph * 8, (1 - ph) * 8));
    }
    // TVS'ten toprağa akan akım
    for (let k = 0; k < 4; k++) {
      const ph = D.mod(t * 1.1 + k / 4, 1);
      D.glowDot(ctx, xNode, y0 + 76 + ph * 46, 2.8, ACC2, 10, (1 - ph) * 0.85 + 0.15);
    }
    D.text(ctx, 'şasiye dren', xNode + 12, y0 + 158, { size: 9.6, family: 'mono', color: D.withAlpha(ACC2, 0.7) });

    // Alt bilgi şeridi
    D.panel(ctx, L.x + 22, L.y + 350, L.w - 44, 114, { fill: D.withAlpha(statusCol, 0.07), stroke: D.withAlpha(statusCol, 0.28), r: 12 });
    D.text(ctx, status === 'green' ? 'Koruma zinciri yeterli: kalan gerilim hedefin altında.' : status === 'amber' ? 'Sınırda: marj dar, düzenlemeyi iyileştirin.' : 'Riskli: TVS’yi konektöre yaklaştırın, L’yi küçültün veya seri direnç/kapasiteyi artırın.', L.x + 38, L.y + 376, { size: 12.8, family: 'body', weight: 700, color: statusCol, maxWidth: L.w - 76 });
    const items = [
      ['V_clamp', `${fmtNum(ev.Vclamp, 1)} V`],
      ['L·di/dt aşması', `${fmtNum(ev.Vover, 0)} V`],
      ['RC süzgeç katsayısı', `×${fmtNum(ev.kf, 3)}`],
      ['Hedef V_IC', `≤ ${V_IC_LIMIT} V`],
    ];
    items.forEach(([a, b], i) => {
      const bx = L.x + 38 + (i % 2) * 292, by = L.y + 404 + Math.floor(i / 2) * 26;
      D.text(ctx, a, bx, by, { size: 10.4, family: 'mono', color: 'rgba(206,222,244,0.55)' });
      D.text(ctx, b, bx + 258, by, { size: 10.8, family: 'mono', weight: 600, color: '#f5f8fd', align: 'right' });
    });

    // ================= SAĞ: DALGA BİÇİMİ + ENERJİ BÜTÇESİ =================
    const R = { x: 700, y: 18, w: 556, h: 484 };
    D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.66)', stroke: 'rgba(255,255,255,0.09)', r: 18 });
    D.text(ctx, 'GERİLİM DALGA BİÇİMİ — KIRPILMAMIŞ / KIRPILMIŞ', R.x + 22, R.y + 27, { size: 10.6, family: 'mono', weight: 600, color: ACC2, ls: 1.0 });

    const gx0 = R.x + 54, gx1 = R.x + R.w - 26, gy0 = R.y + 54, gy1 = R.y + 280;
    const gw = gx1 - gx0, gh = gy1 - gy0;
    // log zaman ekseni: 0.1 ns .. 1 ms (9 dekad) normalize; gösterim için darbe cephesini vurgula
    const tmin = 1e-10, tmax = 1e-3;
    const mapT = (tt) => gx0 + (Math.log10(tt / tmin) / Math.log10(tmax / tmin)) * gw;
    const vTop = Math.max(ev.V0, ev.Vic * 1.5, 50);
    // Log ölçek yükseklik: 1 V .. vTop
    const vBot = 1;
    const mapV = (vv) => gy1 - (D.clamp(Math.log10(Math.max(vBot, vv) / vBot) / Math.log10(vTop / vBot), 0, 1)) * gh;
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 1;
    for (const dec of [-9, -7, -5, -3, -1]) { const x = mapT(Math.pow(10, dec + 0.1)); ctx.beginPath(); ctx.moveTo(x, gy0); ctx.lineTo(x, gy1); ctx.stroke(); }
    ctx.restore();
    D.line(ctx, gx0, gy0 - 4, gx0, gy1, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
    D.line(ctx, gx0, gy1, gx1 + 6, gy1, { color: 'rgba(255,255,255,0.3)', lw: 1.4 });
    [[1e-9, '1 ns'], [1e-6, '1 µs'], [1e-3, '1 ms']].forEach(([tt, l]) => D.text(ctx, l, mapT(tt), gy1 + 18, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.55)', align: 'center' }));
    D.text(ctx, 'gerilim (log)', gx0, gy0 - 12, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.5)' });
    D.text(ctx, 'zaman (log)', gx1, gy1 + 34, { size: 10, family: 'mono', color: 'rgba(206,222,244,0.5)', align: 'right' });

    // IC dayanım sınırı ve TVS kırpma çizgisi
    D.line(ctx, gx0, mapV(V_IC_LIMIT), gx1, mapV(V_IC_LIMIT), { color: D.withAlpha(ACC2, 0.5), lw: 1.3, dash: [5, 5] });
    D.text(ctx, `IC hedefi ${V_IC_LIMIT} V`, gx1, mapV(V_IC_LIMIT) - 7, { size: 10, family: 'mono', color: D.withAlpha(ACC2, 0.85), align: 'right' });
    D.line(ctx, gx0, mapV(state.vtvs), gx1, mapV(state.vtvs), { color: D.withAlpha(ACC, 0.4), lw: 1.2, dash: [3, 5] });
    D.text(ctx, `V_TVS ${state.vtvs} V`, gx0 + 6, mapV(state.vtvs) - 7, { size: 10, family: 'mono', color: D.withAlpha(ACC, 0.8) });

    // Kırpılmamış darbe eğrisi (kırmızı): V0'dan üstel düşüş, t_r cepheli
    const tr = s.tr;
    const waveSrc = (tt) => {
      if (tt < tmin) return vBot;
      if (tt <= tr) return Math.max(vBot, ev.V0 * (tt / tr));
      return Math.max(vBot, ev.V0 * Math.exp(-(tt - tr) / (tr * 60)));
    };
    const N = 140;
    D.plot(ctx, (uu) => {
      const tt = tmin * Math.pow(tmax / tmin, uu);
      return (Math.log10(waveSrc(tt) / vBot) / Math.log10(vTop / vBot)) * 2 - 1;
    }, { x: gx0, y: (gy0 + gy1) / 2, w: gw, amp: -gh / 2, color: D.withAlpha(RED, 0.75), lw: 2, dash: [6, 4], samples: N, from: 0, to: 1 });
    // Kırpılmış (IC'de kalan) eğri
    const waveIc = (tt) => {
      if (tt < tmin) return vBot;
      if (tt <= tr) return Math.max(vBot, Math.min(ev.Vic, ev.Vic * (tt / tr)));
      const over = (ev.Vic - ev.Vclamp) * Math.exp(-(tt - tr) / (5 * tr));
      return Math.max(vBot, ev.Vclamp + Math.max(0, over));
    };
    D.plot(ctx, (uu) => {
      const tt = tmin * Math.pow(tmax / tmin, uu);
      return (Math.log10(waveIc(tt) / vBot) / Math.log10(vTop / vBot)) * 2 - 1;
    }, { x: gx0, y: (gy0 + gy1) / 2, w: gw, amp: -gh / 2, color: statusCol, lw: 2.8, glow: 10, samples: N, from: 0, to: 1 });
    // Çalışma noktası (hareketli tarama)
    const scanU = D.mod(t * 0.12, 1);
    const scanT = tmin * Math.pow(tmax / tmin, scanU);
    D.line(ctx, gx0 + scanU * gw, gy0, gx0 + scanU * gw, gy1, { color: 'rgba(255,255,255,0.12)', lw: 1, dash: [2, 5] });

    // Enerji bütçesi çubukları
    D.line(ctx, R.x + 22, R.y + 318, R.x + R.w - 22, R.y + 318, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    D.text(ctx, 'ENERJİ PAYLAŞIMI (KAYNAK → TVS / SERİ DİRENÇ)', R.x + 22, R.y + 342, { size: 10.2, family: 'mono', weight: 600, color: ACC2, ls: 0.9 });
    const eMax = Math.max(ev.Esrc, 1e-12);
    const eRows = [
      { l: 'Kaynak darbesi', v: ev.Esrc, c: ACC },
      { l: 'TVS’nin soğurması', v: ev.Etvs, c: ACC2 },
      { l: 'Seri direnç payı', v: ev.Esrc - ev.Etvs, c: CYAN },
    ];
    eRows.forEach((r, i) => {
      const y = R.y + 366 + i * 30;
      D.text(ctx, r.l, R.x + 24, y, { size: 10.8, family: 'mono', color: 'rgba(224,234,248,0.78)' });
      const bx = R.x + 168, bw = 232;
      D.roundRect(ctx, bx, y - 9, bw, 10, 5); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
      const w = Math.max(3, bw * Math.min(1, r.v / eMax));
      ctx.save(); ctx.shadowColor = r.c; ctx.shadowBlur = 8; D.roundRect(ctx, bx, y - 9, w, 10, 5); ctx.fillStyle = r.c; ctx.fill(); ctx.restore();
      D.text(ctx, fmtEnergy(r.v), R.x + R.w - 24, y, { size: 10.6, family: 'mono', weight: 600, color: r.c, align: 'right' });
    });
    // Uyarı / sonuç
    const warnY = R.y + 464;
    D.panel(ctx, R.x + 22, warnY - 18, R.w - 44, 36, { fill: D.withAlpha(statusCol, 0.09), stroke: D.withAlpha(statusCol, 0.3), r: 9 });
    D.text(ctx, `Kalan gerilim ${fmtNum(ev.Vic, 1)} V · TVS enerjisi ${fmtEnergy(ev.Etvs)}`, R.x + 36, warnY + 4, { size: 11.4, family: 'mono', weight: 600, color: statusCol });
    if (state.type === 'surge' && ev.Etvs > 0.5) D.text(ctx, 'Yüksek enerji: GDT/varistör ön katmanı gerekir', R.x + R.w - 36, warnY + 4, { size: 9.8, family: 'mono', weight: 600, color: ACC, align: 'right' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
