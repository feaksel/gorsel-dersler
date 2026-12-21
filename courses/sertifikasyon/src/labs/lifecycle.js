// Lab 03 — DO-178C Yaşam Döngüsü Kapıları: seviye → hedefler, kapsama, kanıt kapıları
import * as D from '../engine/draw.js';
import {
  labHeader, setupCanvas, labBg, ctlSeg, readoutHtml, labTip, bindSeg, setRO, fmtNum,
} from './common.js';

const { clamp, lerp, withAlpha, TAU, mod } = D;
const ACC = '#d6c7a1', ACC2 = '#f6b64e', GOOD = '#6ee7a8', BAD = '#ff7a6b', BLUE = '#7fb8ff', VIO = '#b8a5ff';

const LEVELS = {
  A: { name: 'Seviye A', fail: 'Felaketten kaçınma', obj: 71, indep: 30, cov: 'Deyim + Karar + MC/DC', covShort: 'MC/DC', tql: 'TQL-1', color: BAD },
  B: { name: 'Seviye B', fail: 'Tehlikeli', obj: 69, indep: 18, cov: 'Deyim + Karar', covShort: 'Karar', tql: 'TQL-2', color: ACC2 },
  C: { name: 'Seviye C', fail: 'Büyük', obj: 62, indep: 5, cov: 'Deyim', covShort: 'Deyim', tql: 'TQL-3', color: BLUE },
  D: { name: 'Seviye D', fail: 'Küçük', obj: 26, indep: 2, cov: 'Yapısal kapsama yok', covShort: '—', tql: 'TQL-4', color: GOOD },
};

const EVIDENCE = [
  { id: 'psac', l: 'PSAC ve plan ailesi (SDP, SVP, SCMP, SQAP)', need: ['A', 'B', 'C', 'D'], gate: 0 },
  { id: 'trace', l: 'HLR → LLR → kod → test izlenebilirliği', need: ['A', 'B', 'C', 'D'], gate: 1 },
  { id: 'code', l: 'Kaynak kod + kodlama standardı uyumu', need: ['A', 'B', 'C', 'D'], gate: 1 },
  { id: 'normal', l: 'Gereksinim tabanlı normal testler', need: ['A', 'B', 'C', 'D'], gate: 1 },
  { id: 'robust', l: 'Sağlamlık (robustness) testleri', need: ['A', 'B', 'C'], gate: 2 },
  { id: 'stmt', l: 'Deyim kapsaması analizi', need: ['A', 'B', 'C'], gate: 2 },
  { id: 'dec', l: 'Karar kapsaması analizi', need: ['A', 'B'], gate: 2 },
  { id: 'mcdc', l: 'MC/DC kapsama analizi', need: ['A'], gate: 2 },
  { id: 'indep', l: 'Bağımsız doğrulama kayıtları', need: ['A', 'B', 'C'], gate: 2 },
  { id: 'cm', l: 'Konfigürasyon yönetimi + problem raporları', need: ['A', 'B', 'C', 'D'], gate: 3 },
  { id: 'qa', l: 'Kalite güvence denetimleri ve bulgu kapanışı', need: ['A', 'B', 'C', 'D'], gate: 3 },
  { id: 'sas', l: 'SAS + uygunluk/konformite özeti', need: ['A', 'B', 'C', 'D'], gate: 3 },
];

const GATES = [
  { n: 'SOI#1', t: 'Planlama', sub: 'PSAC + planlar' },
  { n: 'SOI#2', t: 'Geliştirme', sub: 'Gereksinim · tasarım · kod' },
  { n: 'SOI#3', t: 'Doğrulama', sub: 'Test · kapsama · bağımsızlık' },
  { n: 'SOI#4', t: 'Nihai Uygunluk', sub: 'CM · QA · SAS' },
];

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="DO-178C yaşam döngüsü kapıları diyagramı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('s-level', 'Yazılım seviyesi', [{ v: 'A', l: 'A · Felaket' }, { v: 'B', l: 'B · Tehlikeli' }, { v: 'C', l: 'C · Büyük' }, { v: 'D', l: 'D · Küçük' }], 'B')}
    </div>
    <div class="lab-evidence" id="ev-grid" aria-label="Yaşam döngüsü kanıtları"></div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-obj', l: 'Toplam hedef' }, { id: 'ro-indep', l: 'Bağımsız hedef' }, { id: 'ro-cov', l: 'Yapısal kapsama' },
        { id: 'ro-req', l: 'Zorunlu kanıt' }, { id: 'ro-miss', l: 'Eksik zorunlu' }, { id: 'ro-tql', l: 'Kod üretici TQL' },
        { id: 'ro-gate', l: 'Açık kapı' }, { id: 'ro-status', l: 'SOI#4 durumu' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { level: 'B', checks: {} };
  const init = () => {
    const lvl = state.level;
    state.checks = {};
    EVIDENCE.forEach((e) => { state.checks[e.id] = e.need.includes(lvl) && ['psac', 'trace', 'code', 'normal', 'cm', 'qa'].includes(e.id); });
  };
  init();
  const evGrid = root.querySelector('#ev-grid');
  function renderEvidenceDom() {
    const lvl = state.level;
    evGrid.innerHTML = EVIDENCE.map((e) => {
      const req = e.need.includes(lvl);
      const on = !!state.checks[e.id];
      return `<button type="button" class="ev-item ${on ? 'on' : ''} ${req ? '' : 'optional'}" data-ev="${e.id}" role="checkbox" aria-checked="${on}" aria-label="${e.l}">
        <span class="ev-box">${on ? '✓' : ''}</span><span class="ev-txt">${e.l}</span>${req ? '<span class="ev-req">ZORUNLU</span>' : '<span class="ev-opt">OPSİYONEL</span>'}
      </button>`;
    }).join('');
  }
  evGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.ev-item');
    if (!btn) return;
    state.checks[btn.dataset.ev] = !state.checks[btn.dataset.ev];
    renderEvidenceDom();
  });
  renderEvidenceDom();
  bindSeg(root, 's-level', state, 'level', () => { init(); renderEvidenceDom(); });

  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  function compute() {
    const L = LEVELS[state.level];
    const required = EVIDENCE.filter((e) => e.need.includes(state.level));
    const done = required.filter((e) => state.checks[e.id]);
    const missing = required.filter((e) => !state.checks[e.id]);
    const gateReady = GATES.map((_, gi) => {
      const reqs = required.filter((e) => e.gate === gi);
      return reqs.length > 0 && reqs.every((e) => state.checks[e.id]);
    });
    const openGate = gateReady.findIndex((r) => !r);
    return { L, required, done, missing, gateReady, openGate, allReady: missing.length === 0 };
  }

  function draw(t) {
    prepare();
    labBg(ctx, ACC, ACC2);
    const C = compute();
    const { L } = C;

    ro('ro-obj', `${L.obj} hedef`);
    ro('ro-indep', `${L.indep} bağımsız`);
    ro('ro-cov', L.cov);
    ro('ro-req', `${C.done.length} / ${C.required.length}`);
    ro('ro-miss', `${C.missing.length} eksik`);
    ro('ro-tql', L.tql);
    ro('ro-gate', C.openGate < 0 ? 'Tümü açık' : `${GATES[C.openGate].n} bekliyor`);
    ro('ro-status', C.allReady ? '✓ Hazır' : `✗ ${C.missing.length} kanıt eksik`);

    // ---------- Sol panel ----------
    const P = { x: 26, y: 20, w: 784, h: 480 };
    D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 17 });
    D.text(ctx, 'DO-178C YAŞAM DÖNGÜSÜ VE SOI KAPILARI', P.x + 18, P.y + 28, { size: 11.5, family: 'mono', weight: 600, color: ACC2, ls: 1.3 });

    // V modeli
    const vx = 52, vy = 54, vw = 728, vh = 226;
    const left = ['Uçak/sistem gereksinimi', 'Yazılım HLR', 'LLR + mimari', 'Kod + entegrasyon'];
    const right = ['Uygunluk (SAS)', 'Sistem testi', 'Yazılım entegrasyon testi', 'Birim testi + inceleme'];
    const cLeft = 46, cRight = vx + vw - 180;
    const yStep = 50;
    ctx.save();
    ctx.strokeStyle = withAlpha(L.color, 0.35); ctx.lineWidth = 2; ctx.setLineDash([6, 7]);
    ctx.beginPath(); ctx.moveTo(cLeft + 140, vy + 12); ctx.lineTo(vx + vw / 2, vy + vh - 44); ctx.lineTo(cRight, vy + 12); ctx.stroke();
    ctx.restore();
    // akan noktalar (V boyunca aşağı-sonra yukarı)
    const vPath = (s) => {
      if (s < 0.5) {
        const k = s / 0.5;
        return [lerp(cLeft + 140, vx + vw / 2, k), lerp(vy + 12, vy + vh - 44, k)];
      }
      const k = (s - 0.5) / 0.5;
      return [lerp(vx + vw / 2, cRight, k), lerp(vy + vh - 44, vy + 12, k)];
    };
    for (let i = 0; i < 5; i++) {
      const s = mod(t * 0.085 + i / 5, 1);
      const [px, py] = vPath(s);
      D.glowDot(ctx, px, py, 3.4, i % 2 ? ACC2 : BLUE, 12, 0.85 * Math.min(1, s * 8, (1 - s) * 8));
    }
    for (let i = 0; i < 4; i++) {
      const y = vy + 10 + i * yStep;
      const isBottom = i === 3;
      D.panel(ctx, cLeft, y, 200, 36, { fill: i === 3 ? withAlpha(L.color, 0.12) : 'rgba(255,255,255,0.035)', stroke: i === 3 ? withAlpha(L.color, 0.45) : 'rgba(255,255,255,0.1)', r: 9 });
      D.text(ctx, left[i], cLeft + 12, y + 23, { size: 12.2, family: 'body', weight: isBottom ? 600 : 500, color: i === 3 ? '#fff' : 'rgba(226,236,249,0.8)' });
      D.panel(ctx, cRight, y, 200, 36, { fill: 'rgba(255,255,255,0.035)', stroke: 'rgba(255,255,255,0.1)', r: 9 });
      D.text(ctx, right[i], cRight + 12, y + 23, { size: 12.2, family: 'body', weight: 500, color: 'rgba(226,236,249,0.8)' });
    }
    // merkez level etiketi
    D.tag(ctx, vx + vw / 2, vy + vh - 44 + 8, `${L.name} · ${L.obj} hedef · ${L.indep} bağımsız`, {
      color: '#08101a', bg: L.color, size: 12.5, align: 'center', weight: 700, family: 'mono',
    });

    // 4 SOI kapısı
    const gy = 322, gh = 92, gx0 = 46, gw = 172, gg = 16;
    GATES.forEach((g, i) => {
      const x = gx0 + i * (gw + gg);
      const ready = C.gateReady[i];
      const isNext = C.openGate === i;
      const col = ready ? GOOD : isNext ? ACC2 : 'rgba(255,255,255,0.3)';
      const pulse = isNext ? 0.55 + 0.45 * Math.sin(t * 3.2) : 1;
      D.panel(ctx, x, gy, gw, gh, {
        fill: ready ? withAlpha(GOOD, 0.1) : isNext ? withAlpha(ACC2, 0.08 * pulse) : 'rgba(255,255,255,0.03)',
        stroke: withAlpha(col, ready || isNext ? 0.68 : 0.2), r: 13, lw: ready ? 2 : 1.4,
      });
      D.text(ctx, g.n, x + 14, gy + 24, { size: 10.5, family: 'mono', weight: 700, color: col, ls: 0.8 });
      D.circle(ctx, x + gw - 22, gy + 20, 9, { fill: ready ? GOOD : 'rgba(255,255,255,0.06)', stroke: withAlpha(col, 0.6) });
      if (ready) D.text(ctx, '✓', x + gw - 22, gy + 24, { size: 12, family: 'body', weight: 700, color: '#07120c', align: 'center' });
      D.text(ctx, g.t, x + 14, gy + 50, { size: 17, family: 'display', weight: 600, color: ready ? '#fff' : 'rgba(236,244,255,0.9)' });
      D.text(ctx, g.sub, x + 14, gy + 72, { size: 10.2, family: 'mono', color: 'rgba(206,222,244,0.58)' });
      if (i < 3) {
        D.arrow(ctx, x + gw + 2, gy + gh / 2, x + gw + gg - 3, gy + gh / 2, { color: withAlpha(ready ? GOOD : 'rgba(255,255,255,0.22)', 0.85), lw: 1.8, head: 7 });
      }
    });
    // eksik kanıt uyarısı
    const hintY = gy + gh + 24;
    if (C.allReady) {
      D.panel(ctx, 46, hintY, 728, 34, { fill: withAlpha(GOOD, 0.09), stroke: withAlpha(GOOD, 0.34), r: 9 });
      D.text(ctx, '✓ Tüm zorunlu kanıtlar tamam — SAS hazır, SOI#4 kapanabilir.', 60, hintY + 22, { size: 12.2, family: 'mono', weight: 600, color: GOOD });
    } else {
      const txt = `Eksik zorunlu kanıt: ${C.missing.slice(0, 2).map((m) => m.l.split(' ')[0]).join(', ')}${C.missing.length > 2 ? ` +${C.missing.length - 2}` : ''} — yukarıdaki listeden işaretleyin`;
      D.panel(ctx, 46, hintY, 728, 34, { fill: withAlpha(BAD, 0.07), stroke: withAlpha(BAD, 0.28), r: 9 });
      D.text(ctx, txt, 60, hintY + 22, { size: 11.2, family: 'mono', weight: 600, color: withAlpha(BAD, 0.95), maxWidth: 700 });
    }

    // ---------- Sağ panel ----------
    const R = { x: 830, y: 20, w: 424, h: 480 };
    D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 17 });
    D.text(ctx, 'SEVİYE TABLOSU', R.x + 20, R.y + 28, { size: 11.5, family: 'mono', weight: 600, color: ACC2, ls: 1.3 });
    D.text(ctx, L.name, R.x + 20, R.y + 62, { size: 28, family: 'display', weight: 600, color: '#f5f9fe' });
    D.text(ctx, `Arıza etkisi: ${L.fail}`, R.x + 20, R.y + 84, { size: 11.6, family: 'mono', color: 'rgba(208,224,246,0.6)' });

    // Hedef / bağımsız barları
    const bx = R.x + 24, bw = R.w - 48;
    const bars = [
      ['Toplam hedef', L.obj, 71, L.color],
      ['Bağımsız hedef', L.indep, 30, VIO],
    ];
    bars.forEach(([lab, val, max, col], i) => {
      const y = R.y + 112 + i * 62;
      D.text(ctx, lab, bx, y, { size: 11.5, family: 'body', color: 'rgba(214,228,247,0.72)' });
      D.text(ctx, String(val), bx + bw, y, { size: 20, family: 'display', weight: 600, color: col, align: 'right' });
      D.roundRect(ctx, bx, y + 12, bw, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
      const w = Math.max(4, (val / max) * bw * (0.85 + 0.15 * Math.sin(t * 1.7 + i)));
      D.roundRect(ctx, bx, y + 12, w, 12, 6); ctx.fillStyle = withAlpha(col, 0.9); ctx.fill();
    });

    // Kapsama zinciri
    const cy = R.y + 244;
    D.text(ctx, 'YAPISAL KAPSAMA ZİNCİRİ', bx, cy, { size: 10.5, family: 'mono', weight: 600, color: ACC2, ls: 1 });
    const covs = [['Deyim', 'A B C', L.covShort !== '—'], ['Karar', 'A B', L.covShort === 'MC/DC' || L.covShort === 'Karar'], ['MC/DC', 'A', L.covShort === 'MC/DC']];
    covs.forEach(([n, sc, on], i) => {
      const x = bx + i * 124;
      D.panel(ctx, x, cy + 14, 114, 54, { fill: on ? withAlpha(L.color, 0.11) : 'rgba(255,255,255,0.03)', stroke: on ? withAlpha(L.color, 0.5) : 'rgba(255,255,255,0.1)', r: 10 });
      D.text(ctx, n, x + 57, cy + 38, { size: 14, family: 'display', weight: 600, color: on ? '#fff' : 'rgba(214,228,247,0.45)', align: 'center' });
      D.text(ctx, sc, x + 57, cy + 56, { size: 9.5, family: 'mono', color: on ? withAlpha(L.color, 0.9) : 'rgba(214,228,247,0.35)', align: 'center' });
    });

    // Bağımsızlık / TQL
    const iy = R.y + 336;
    D.panel(ctx, bx, iy, bw, 50, { fill: 'rgba(255,255,255,0.03)', stroke: 'rgba(255,255,255,0.08)', r: 10 });
    D.text(ctx, 'Bağımsız doğrulama oranı', bx + 12, iy + 20, { size: 11, family: 'body', color: 'rgba(214,228,247,0.65)' });
    D.text(ctx, `${fmtNum((L.indep / L.obj) * 100, 1)}%`, bx + 12, iy + 40, { size: 15, family: 'mono', weight: 600, color: '#f4f8fd' });
    D.text(ctx, 'Kod üretici (Kriter 1)', bx + bw - 12, iy + 20, { size: 11, family: 'body', color: 'rgba(214,228,247,0.65)', align: 'right' });
    D.text(ctx, L.tql, bx + bw - 12, iy + 40, { size: 15, family: 'mono', weight: 600, color: ACC2, align: 'right' });

    // durum kutusu
    const sy = R.y + 400;
    D.panel(ctx, bx, sy, bw, 56, {
      fill: C.allReady ? 'rgba(110,231,168,0.08)' : 'rgba(246,182,78,0.07)',
      stroke: C.allReady ? 'rgba(110,231,168,0.34)' : 'rgba(246,182,78,0.28)', r: 10,
    });
    D.text(ctx, C.allReady ? '✓ SOI#4 HAZIR' : `${C.missing.length} ZORUNLU KANIT EKSİK`, bx + 14, sy + 22, { size: 11.2, family: 'mono', weight: 700, color: C.allReady ? GOOD : ACC2, ls: 0.6 });
    D.text(ctx, C.allReady ? 'SAS ve konfigürasyon indeksi kapanışa hazır.' : 'Eksikleri işaretleyince kapılar sırayla açılır.', bx + 14, sy + 42, { size: 11, family: 'body', color: 'rgba(218,232,248,0.7)' });
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
