// Lab 04 — Takımyıldız & Sembol Senkronu (QPSK/16-QAM, AWGN, CFO, faz ofseti, Costas döngüsü)
import * as D from '../engine/draw.js';
import * as DSP from '../engine/dsp.js';
import * as K from '../engine/sdr-kit.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, ctlToggle, readoutHtml, labTip, bindRange, bindSeg, bindToggle, setRO, fmtNum } from './common.js';

const { TAU, clamp, withAlpha, mod } = D;
const { COL } = K;

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="Takımyıldız ve Costas döngüsü laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-mod', 'Modülasyon', [{ v: '4', l: 'QPSK' }, { v: '16', l: '16-QAM' }], '4')}
      ${ctlSlider('r-snr', 'Es/N₀ (sembol SNR)', 6, 30, 0.5, 18, (v) => `${fmtNum(v, 1)} dB`)}
      ${ctlSlider('r-cfo', 'Taşıyıcı ofseti (CFO)', -6, 6, 0.25, 2, (v) => `${v > 0 ? '+' : ''}${fmtNum(v, 2)} kHz`)}
      ${ctlSlider('r-phase', 'Başlangıç fazı φ₀', -180, 180, 5, 40, (v) => `${fmtNum(v, 0)}°`)}
      ${ctlToggle('t-costas', 'Costas döngüsü açık', true, 'karar yönlü faz dedektörü')}
      ${ctlToggle('t-bounds', 'Karar sınırları', true, 'QPSK / 16-QAM bölgeleri')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([{ id: 'ro-mod', l: 'Modülasyon' }, { id: 'ro-snr', l: 'Es/N₀' }, { id: 'ro-cfo', l: 'CFO' }, { id: 'ro-phase', l: 'Başlangıç fazı' }, { id: 'ro-evm', l: 'EVM (RMS)' }, { id: 'ro-ser', l: 'SER (teorik)' }, { id: 'ro-obs', l: 'Gözlenen sembol hatası' }, { id: 'ro-lock', l: 'Kilit durumu' }])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { mod: 4, snr: 18, cfo: 2, phase: 40, costas: true, bounds: true };
  bindSeg(root, 'seg-mod', state, 'mod', () => {}, (v) => Number(v));
  bindRange(root, 'r-snr', state, 'snr', (v) => `${fmtNum(v, 1)} dB`);
  bindRange(root, 'r-cfo', state, 'cfo', (v) => `${v > 0 ? '+' : ''}${fmtNum(v, 2)} kHz`);
  bindRange(root, 'r-phase', state, 'phase', (v) => `${fmtNum(v, 0)}°`);
  bindToggle(root, 't-costas', state, 'costas');
  bindToggle(root, 't-bounds', state, 'bounds');
  const cache = {};
  const ro = (id, text) => { if (cache[id] !== text) { cache[id] = text; setRO(root, id, text); } };

  function simulate(t) {
    const M = state.mod, sq = Math.sqrt(M);
    const scale = M === 4 ? 1 / Math.SQRT2 : 1 / Math.sqrt(10);
    const levels = M === 4 ? [-1, 1] : [-3, -1, 1, 3];
    const sigma = Math.sqrt(1 / (2 * Math.pow(10, state.snr / 10)));
    const cfoRad = (state.cfo * 1000 / 1e6) * TAU; // rad / sembol (1 MBaud)
    const phi0 = (state.phase * Math.PI) / 180;
    const Kp = 0.16, Ki = 0.010;
    let phase = 0, freq = 0;
    const N = 520;
    const frameSeed = Math.floor(t * 4) * 0.37;
    const before = [], after = [], errTrace = [], peTrace = [];
    let errObs = 0, errTotal = 0, evmAcc = 0, evmCnt = 0;
    const nearest = (v) => { const raw = v / scale; let best = levels[0]; for (const l of levels) if (Math.abs(raw - l) < Math.abs(raw - best)) best = l; return best; };
    for (let n = 0; n < N; n++) {
      const siL = levels[Math.floor(DSP.rand(100 + n * 1.37) * levels.length) % levels.length];
      const sqL = levels[Math.floor(DSP.rand(200 + n * 2.11) * levels.length) % levels.length];
      const si = siL * scale, sj = sqL * scale;
      const ang = cfoRad * n + phi0;
      const c = Math.cos(ang), s = Math.sin(ang);
      const seed = 1000 + n * 1.9 + frameSeed;
      const yi = si * c - sj * s + DSP.gauss(seed) * sigma;
      const yq = si * s + sj * c + DSP.gauss(seed + 41.3) * sigma;
      if (n >= 120 && n < 220) before.push({ i: yi, q: yq });
      const cp = Math.cos(-phase), sp = Math.sin(-phase);
      const ri = yi * cp - yq * sp, rq = yi * sp + yq * cp;
      const li = nearest(ri), lq = nearest(rq);
      let err = 0;
      if (state.costas) {
        if (M === 4) err = (Math.sign(ri) * rq - Math.sign(rq) * ri) / 2;
        else err = (li * rq - lq * ri) / (li * li + lq * lq + 1e-6);
        freq += Ki * err; phase += freq + Kp * err;
      }
      const cp2 = Math.cos(-phase), sp2 = Math.sin(-phase);
      const ri2 = yi * cp2 - yq * sp2, rq2 = yi * sp2 + yq * cp2;
      if (n >= 300) {
        after.push({ i: ri2, q: rq2 });
        const di = nearest(ri2), dq = nearest(rq2);
        const bad = di !== siL || dq !== sqL;
        if (bad) errObs++;
        errTotal++;
        const ei = ri2 - si, eq = rq2 - sj;
        evmAcc += ei * ei + eq * eq; evmCnt++;
      }
      // faz hatası (derece, ±45° mod)
      const pe = phase - (cfoRad * n + phi0);
      const wrapped = (((pe % (Math.PI / 2)) + Math.PI * 3 / 4) % (Math.PI / 2)) - Math.PI / 4;
      peTrace.push((wrapped * 180) / Math.PI);
      if (n > 0 && n < 380) errTrace.push(err);
    }
    const evm = 100 * Math.sqrt(evmAcc / Math.max(1, evmCnt));
    let peRms = 0, cnt = 0; for (let n = 380; n < N; n++) { peRms += peTrace[n] ** 2; cnt++; }
    peRms = Math.sqrt(peRms / Math.max(1, cnt));
    const locked = state.costas && peRms < (M === 4 ? 8 : 12);
    return { before, after, errTrace, peTrace, errObs, errTotal, evm, peRms, locked, ser: DSP.serQam(M, state.snr) };
  }

  function draw(t) {
    prepare();
    labBg(ctx, COL.cyan, COL.violet);
    const sim = simulate(t);
    const M = state.mod;
    const span = M === 4 ? 1.55 : 1.75;
    const colM = sim.locked ? COL.green : state.costas ? COL.amber : COL.coral;

    // --- Sol büyük takımyıldız ---
    const L = { x: 18, y: 12, w: 494, h: 494 };
    K.frame(ctx, L.x, L.y, L.w, L.h, { corners: colM });
    K.panelHead(ctx, L.x + 20, L.y + 28, 'ALINAN TAKIMYILDIZ — COSTAS SONRASI', `${M === 4 ? 'QPSK' : '16-QAM'} · Es/N₀ ${fmtNum(state.snr, 1)} dB · φ₀ ${fmtNum(state.phase, 0)}°`, colM);
    const plane = K.iqPlane(ctx, L.x + 122, L.y + 70, 350, { span, color: colM });
    // karar sınırları
    if (state.bounds) {
      if (M === 4) {
        D.line(ctx, plane.cx, plane.y + 12, plane.cx, plane.y + plane.size - 12, { color: 'rgba(255,255,255,0.16)', lw: 1.2, dash: [4, 5] });
        D.line(ctx, plane.x + 12, plane.cy, plane.x + plane.size - 12, plane.cy, { color: 'rgba(255,255,255,0.16)', lw: 1.2, dash: [4, 5] });
      } else {
        // 16-QAM: ±2*scale sınırları (scale=1/√10 → ±0.632)
        const b = 2 / Math.sqrt(10);
        D.line(ctx, plane.mx(0), plane.y + 12, plane.mx(0), plane.y + plane.size - 12, { color: 'rgba(255,255,255,0.14)', lw: 1.1, dash: [3, 5] });
        D.line(ctx, plane.x + 12, plane.my(0), plane.x + plane.size - 12, plane.my(0), { color: 'rgba(255,255,255,0.14)', lw: 1.1, dash: [3, 5] });
        for (const s of [-1, 1]) {
          D.line(ctx, plane.mx(s * b), plane.y + 12, plane.mx(s * b), plane.y + plane.size - 12, { color: 'rgba(255,255,255,0.1)', lw: 1, dash: [3, 5] });
          D.line(ctx, plane.x + 12, plane.my(s * b), plane.x + plane.size - 12, plane.my(s * b), { color: 'rgba(255,255,255,0.1)', lw: 1, dash: [3, 5] });
        }
      }
    }
    // ideal noktalar
    const scale = M === 4 ? 1 / Math.SQRT2 : 1 / Math.sqrt(10);
    const levels = M === 4 ? [-1, 1] : [-3, -1, 1, 3];
    levels.forEach((lv) => levels.forEach((lq) => {
      const x = plane.mx(lv * scale), y = plane.my(lq * scale);
      ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4); ctx.fillStyle = '#f8fbff'; ctx.fillRect(-4.5, -4.5, 9, 9); ctx.restore();
    }));
    // bulut
    sim.after.forEach((p) => {
      const sx = plane.mx(p.i), sy = plane.my(p.q);
      if (sx < plane.x + 4 || sx > plane.x + plane.size - 4 || sy < plane.y + 4 || sy > plane.y + plane.size - 4) return;
      D.circle(ctx, sx, sy, 2.4, { fill: withAlpha(colM, 0.6) });
    });
    // tarama çemberi (canlılık)
    const sr = 44 + 260 * mod(t * 0.22, 1);
    D.circle(ctx, plane.cx, plane.cy, sr, { stroke: withAlpha(COL.cyan, 0.1 * (1 - sr / 300)), lw: 1.4 });
    D.text(ctx, sim.locked ? '✓ faz ve frekans kilitli — noktalar sınırların içinde' : state.costas ? (state.snr < 10 && M === 16 ? 'gürültü bulutu sınırları aşıyor' : 'döngü kilitleniyor…') : 'Costas kapalı: CFO nedeniyle bulut dönüyor', L.x + 20, L.y + L.h - 16, { size: 11.4, family: 'mono', weight: 700, color: colM });

    // --- Orta üst: faz hatası ---
    const T1 = { x: 524, y: 12, w: 384, h: 242 };
    K.frame(ctx, T1.x, T1.y, T1.w, T1.h, { corners: COL.amber });
    K.panelHead(ctx, T1.x + 18, T1.y + 26, 'FAZ HATASI — YAKINSAMA (derece)', 'π/2 belirsizliğine sarılmış hata', COL.amber);
    const g1 = { x: T1.x + 46, y: T1.y + 56, w: T1.w - 66, h: 124 };
    D.line(ctx, g1.x, g1.y + g1.h / 2, g1.x + g1.w, g1.y + g1.h / 2, { color: 'rgba(255,255,255,0.14)', lw: 1 });
    ctx.save(); ctx.beginPath();
    sim.peTrace.forEach((pe, n) => { const xx = g1.x + (n / (sim.peTrace.length - 1)) * g1.w, yy = g1.y + g1.h / 2 - clamp(pe / 45, -1, 1) * (g1.h / 2 - 4); if (n === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); });
    ctx.strokeStyle = state.costas ? COL.amber : COL.coral; ctx.lineWidth = 2.1; ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 7; ctx.stroke(); ctx.restore();
    // kilit bölgesi
    const lockX = g1.x + (300 / 519) * g1.w;
    D.line(ctx, lockX, g1.y, lockX, g1.y + g1.h, { color: withAlpha(COL.green, 0.45), lw: 1.2, dash: [4, 4] });
    D.text(ctx, 'karar penceresi', lockX + 6, g1.y + 12, { size: 9.4, family: 'mono', weight: 700, color: COL.green });
    D.text(ctx, '+45°', g1.x - 6, g1.y + 6, { size: 9.2, family: 'mono', color: 'rgba(208,224,246,0.45)', align: 'right' });
    D.text(ctx, '−45°', g1.x - 6, g1.y + g1.h, { size: 9.2, family: 'mono', color: 'rgba(208,224,246,0.45)', align: 'right' });
    D.text(ctx, '0', g1.x, g1.y + g1.h + 16, { size: 9.2, family: 'mono', color: 'rgba(208,224,246,0.45)' });
    D.text(ctx, '520 sembol', g1.x + g1.w, g1.y + g1.h + 16, { size: 9.2, family: 'mono', color: 'rgba(208,224,246,0.45)', align: 'right' });
    D.text(ctx, `kalıntı RMS: ${fmtNum(sim.peRms, 1)}°  ·  Kp 0,16 · Ki 0,010`, T1.x + 18, T1.y + T1.h - 12, { size: 10.2, family: 'mono', color: 'rgba(208,224,246,0.62)' });

    // --- Orta alt: ham (Costas öncesi) ---
    const T2 = { x: 524, y: 268, w: 384, h: 238 };
    K.frame(ctx, T2.x, T2.y, T2.w, T2.h, { corners: COL.violet });
    K.panelHead(ctx, T2.x + 18, T2.y + 26, 'HAM GİRİŞ — COSTAS ÖNCESİ', `CFO ${state.cfo > 0 ? '+' : ''}${fmtNum(state.cfo, 2)} kHz → dönüş`, COL.violet);
    const pl2 = K.iqPlane(ctx, T2.x + 112, T2.y + 58, 164, { span: 1.55, color: COL.violet });
    sim.before.forEach((p) => { const sx = pl2.mx(p.i), sy = pl2.my(p.q); if (sx > pl2.x + 3 && sx < pl2.x + pl2.size - 3 && sy > pl2.y + 3 && sy < pl2.y + pl2.size - 3) D.circle(ctx, sx, sy, 2.1, { fill: withAlpha(COL.violet, 0.62) }); });
    levels.forEach((lv) => levels.forEach((lq) => { if (M === 4 || (lv === levels[0] || lv === levels[levels.length - 1])) D.circle(ctx, pl2.mx(lv * scale), pl2.my(lq * scale), 2.4, { fill: 'rgba(255,255,255,0.45)' }); }));
    D.paragraph(ctx, state.costas ? 'Döngü açılmadan önce bulut CFO ile döner; Costas devreye girince sabitlenir.' : 'Costas kapalı: CFO ve faz ofseti düzeltilmiyor, bulut sürekli dönüyor.', T2.x + 18, T2.y + 114, T2.w - 252, { size: 10.6, color: 'rgba(220,232,247,0.72)', lh: 1.42, maxLines: 6 });

    // --- Sağ: durum kartları ---
    const R = { x: 920, y: 12, w: 342, h: 494 };
    K.frame(ctx, R.x, R.y, R.w, R.h, { corners: COL.green });
    K.panelHead(ctx, R.x + 20, R.y + 28, 'DÖNGÜ DURUMU', null, COL.green);
    // kilit göstergesi
    const cx = R.x + 171, cy = R.y + 138, rr = 74;
    K.ring(ctx, cx, cy, rr, sim.locked ? 1 : clamp(1 - sim.peRms / 45, 0, 1), { color: colM, lw: 11 });
    D.text(ctx, sim.locked ? 'KİLİTLİ' : 'KİLİT YOK', cx, cy - 4, { size: 20, family: 'display', weight: 600, color: colM, align: 'center' });
    D.text(ctx, `faz RMS ${fmtNum(sim.peRms, 1)}°`, cx, cy + 20, { size: 10.8, family: 'mono', color: 'rgba(220,232,247,0.7)', align: 'center' });
    // metrik satırları
    const rows = [
      ['EVM (RMS)', `%${fmtNum(sim.evm, 2)}`, sim.evm > 12 ? COL.coral : sim.evm > 7 ? COL.amber : COL.green],
      ['SER (teorik)', sim.ser < 0.001 ? '1,0×10⁻³ altı' : fmtNum(sim.ser, 4), sim.ser > 0.01 ? COL.coral : COL.green],
      ['Gözlenen hata', `${sim.errObs} / ${sim.errTotal}`, sim.errObs ? COL.amber : COL.green],
      ['CFO', `${state.cfo > 0 ? '+' : ''}${fmtNum(state.cfo, 2)} kHz`, COL.violet],
      ['Kalıntı CFO', state.costas ? '< 0,1 kHz' : `${fmtNum(state.cfo, 2)} kHz`, state.costas ? COL.green : COL.coral],
    ];
    rows.forEach(([l, v, c], i) => {
      const y = R.y + 236 + i * 46;
      D.roundRect(ctx, R.x + 18, y, R.w - 36, 36, 9); ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fill(); ctx.strokeStyle = withAlpha(c, 0.18); ctx.lineWidth = 1; ctx.stroke();
      D.text(ctx, l, R.x + 30, y + 23, { size: 10.8, family: 'body', color: 'rgba(208,224,246,0.62)' });
      D.text(ctx, v, R.x + R.w - 30, y + 23, { size: 11.6, family: 'mono', weight: 700, color: c, align: 'right' });
    });

    // --- HTML okumalar ---
    ro('ro-mod', M === 4 ? 'QPSK' : '16-QAM');
    ro('ro-snr', `${fmtNum(state.snr, 1)} dB`);
    ro('ro-cfo', `${state.cfo > 0 ? '+' : ''}${fmtNum(state.cfo, 2)} kHz`);
    ro('ro-phase', `${fmtNum(state.phase, 0)}°`);
    ro('ro-evm', `%${fmtNum(sim.evm, 2)}`);
    ro('ro-ser', sim.ser < 1e-3 ? '< 10⁻³' : fmtNum(sim.ser, 4));
    ro('ro-obs', `${sim.errObs} / ${sim.errTotal}`);
    ro('ro-lock', state.costas ? (sim.locked ? 'KİLİTLİ' : 'kilitsiz') : 'KAPALI');
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
