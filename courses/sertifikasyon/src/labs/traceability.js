// Lab 02 — Gereksinim–İzlenebilirlik Matrisi: HLR → LLR → kod → test çizge hesabı ve kopuk halka tespiti
import * as D from '../engine/draw.js';
import { labHeader, setupCanvas, labBg, readoutHtml, labTip, setRO } from './common.js';

const { clamp, lerp, withAlpha, TAU, mod } = D;
const ACC = '#d6c7a1', ACC2 = '#f6b64e', GOOD = '#6ee7a8', BAD = '#ff7a6b', BLUE = '#7fb8ff', VIO = '#b8a5ff';

const ROWS = [
  { id: '1', h: 'Yunuslama açısı ±0,5° izlenir', l: 'PID + filtre katsayıları', c: 'pitch_ctrl.c', t: 'Adım yanıtı testi' },
  { id: '2', h: 'Geçersiz sensör verisi reddedilir', l: 'CRC + aralık denetimi', c: 'sensor_valid.c', t: 'Bozuk çerçeve testi' },
  { id: '3', h: 'Arızada 100 ms içinde güvenli çıkış', l: 'Watchdog + limit mantığı', c: 'safe_exit.c', t: 'Arıza enjeksiyonu testi' },
  { id: '4', h: 'Aktüatör komutu limiti aşmaz', l: 'Doyum sınırı ve kırpma', c: 'act_limit.c', t: 'Limit testi' },
  { id: '5', h: 'Açılışta BIT ve arıza kaydı', l: 'POST + durum kaydı', c: 'bit.c', t: 'BIT testi' },
];

const SCENARIOS = [
  { id: 'ok', l: 'Sağlıklı' },
  { id: 'hlr', l: 'Kopuk HLR' },
  { id: 'orphan', l: 'Yetim kod' },
  { id: 'fail', l: 'Başarısız test' },
];

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="İzlenebilirlik matrisi çizgesi"></canvas></div>
    <div class="lab-controls">
      <div class="ctl wide">
        <div class="ctl-top"><span class="ctl-label">Hazır senaryo</span><span class="ctl-val">bağlantıları aç / kapat</span></div>
        <div class="seg" id="trace-scn" role="group" aria-label="Hazır senaryo">
          ${SCENARIOS.map((s) => `<button type="button" data-v="${s.id}" class="${s.id === 'ok' ? 'active' : ''}">${s.l}</button>`).join('')}
        </div>
      </div>
    </div>
    <div class="trace-links" id="trace-links" aria-label="İzlenebilirlik bağlantıları"></div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-ga', l: 'Genel izlenebilirlik' }, { id: 'ro-hlr', l: 'HLR doğrulama kapsamı' }, { id: 'ro-code', l: 'Kod izlenebilirliği' },
        { id: 'ro-test', l: 'Test kapsamı' }, { id: 'ro-gaps', l: 'Açık bulgu' }, { id: 'ro-status', l: 'Kapı durumu' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = {
    hl: [true, true, true, true, true],
    lc: [true, true, true, true, true],
    ct: [true, true, true, true, true],
    pass: [true, true, true, true, true],
  };
  const setScenario = (id) => {
    state.hl = [true, true, true, true, true];
    state.lc = [true, true, true, true, true];
    state.ct = [true, true, true, true, true];
    state.pass = [true, true, true, true, true];
    if (id === 'hlr') state.hl[2] = false;
    if (id === 'orphan') state.lc[3] = false;
    if (id === 'fail') state.pass[2] = false;
  };

  function compute() {
    const gaps = [];
    let hFull = 0, cLinked = 0, tCovered = 0, intact = 0, total = 0;
    ROWS.forEach((r, i) => {
      const lcOn = state.lc[i];
      const hlOn = state.hl[i];
      const ctOn = state.ct[i];
      const passOn = state.pass[i];
      total += 3;
      intact += (hlOn ? 1 : 0) + (lcOn ? 1 : 0) + (ctOn ? 1 : 0);
      if (lcOn) cLinked++;
      if (ctOn && passOn) tCovered++;
      const full = hlOn && lcOn && ctOn && passOn;
      if (full) hFull++;
      if (!hlOn) gaps.push({ i, kind: 'hl', text: `H${r.id} → L${r.id} kopuk: gereksinim tasarıma bağlanmamış` });
      if (!lcOn) gaps.push({ i, kind: 'lc', text: `C${r.id} yetim kod: L${r.id} → C${r.id} bağlantısı yok` });
      if (!ctOn) gaps.push({ i, kind: 'ct', text: `T${r.id} yetim test: C${r.id} → T${r.id} bağlantısı yok` });
      if (!passOn) gaps.push({ i, kind: 'fail', text: `T${r.id} başarısız sonuç: problem raporu kapatılmamış` });
      if (hlOn && lcOn && ctOn && !passOn) gaps.push({ i, kind: 'req', text: `H${r.id} doğrulanmamış: T${r.id} başarısız` });
    });
    return {
      gaps, hFull, cLinked, tCovered, intact, total,
      pctOverall: total ? (intact / total) * 100 : 0,
      pctHlr: (hFull / ROWS.length) * 100,
      pctCode: (cLinked / ROWS.length) * 100,
      pctTest: (tCovered / ROWS.length) * 100,
      ok: gaps.length === 0,
    };
  }

  const linksBox = root.querySelector('#trace-links');
  function renderLinks() {
    const stage = (arr, key, a, b, title) => `<div class="trace-row"><span class="trace-row-label">${title}</span>${arr.map((on, i) => `<button type="button" class="trace-chip ${on ? 'on' : 'broken'}" data-key="${key}" data-i="${i}" aria-pressed="${on}" title="${a}${i + 1} → ${b}${i + 1} bağlantısını değiştir">${a}${i + 1}→${b}${i + 1}</button>`).join('')}</div>`;
    linksBox.innerHTML = stage(state.hl, 'hl', 'H', 'L', 'HLR → LLR') + stage(state.lc, 'lc', 'L', 'C', 'LLR → Kod') + stage(state.ct, 'ct', 'C', 'T', 'Kod → Test')
      + `<div class="trace-row"><span class="trace-row-label">Test sonucu</span>${state.pass.map((ok, i) => `<button type="button" class="trace-chip ${ok ? 'on' : 'broken'}" data-key="pass" data-i="${i}" aria-pressed="${ok}" title="T${i + 1} sonucunu değiştir">T${i + 1} ${ok ? '✓ geçti' : '✗ başarısız'}</button>`).join('')}</div>`;
  }
  linksBox.addEventListener('click', (e) => {
    const btn = e.target.closest('.trace-chip');
    if (!btn) return;
    const key = btn.dataset.key, i = Number(btn.dataset.i);
    state[key][i] = !state[key][i];
    renderLinks();
  });
  root.querySelector('#trace-scn').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-v]');
    if (!btn) return;
    root.querySelectorAll('#trace-scn button').forEach((b) => b.classList.toggle('active', b === btn));
    setScenario(btn.dataset.v);
    renderLinks();
  });
  renderLinks();

  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  function draw(t) {
    prepare();
    labBg(ctx, ACC, ACC2);
    const C = compute();
    ro('ro-ga', `${C.pctOverall.toFixed(1).replace('.', ',')}%`);
    ro('ro-hlr', `${C.pctHlr.toFixed(0)}% (${C.hFull}/5)`);
    ro('ro-code', `${C.pctCode.toFixed(0)}% (${C.cLinked}/5)`);
    ro('ro-test', `${C.pctTest.toFixed(0)}% (${C.tCovered}/5)`);
    ro('ro-gaps', `${C.gaps.length} bulgu`);
    ro('ro-status', C.ok ? '✓ Hazır' : '✗ Açık bulgu var');

    // ---------- Ana panel ----------
    const P = { x: 26, y: 20, w: 992, h: 480 };
    D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 17 });
    D.text(ctx, 'İZLENEBİLİRLİK MATRİSİ · HLR → LLR → KOD → TEST', P.x + 18, P.y + 26, { size: 11.2, family: 'mono', weight: 600, color: ACC2, ls: 1.2 });
    D.tag(ctx, P.x + P.w - 18, P.y + 25, C.ok ? 'TÜM HALKA SAĞLAM' : `${C.gaps.length} KOPUK HALKA`, {
      color: C.ok ? GOOD : BAD, bg: C.ok ? 'rgba(110,231,168,0.1)' : 'rgba(255,122,107,0.1)',
      border: C.ok ? 'rgba(110,231,168,0.32)' : 'rgba(255,122,107,0.36)', size: 10.5, align: 'right', weight: 700, upper: true, ls: 0.5,
    });

    const cols = [
      { key: 'H', title: 'HLR', sub: 'Yüksek seviye gereksinim', x: 64, w: 190, col: ACC2, field: 'h' },
      { key: 'L', title: 'LLR', sub: 'Düşük seviye gereksinim', x: 306, w: 190, col: BLUE, field: 'l' },
      { key: 'C', title: 'KOD', sub: 'Kaynak birimi', x: 548, w: 170, col: VIO, field: 'c' },
      { key: 'T', title: 'TEST', sub: 'Doğrulama testi', x: 770, w: 190, col: GOOD, field: 't' },
    ];
    const nodeH = 44, rowY0 = 78, rowStep = 76;
    const nodePos = (ci, ri) => {
      const c = cols[ci];
      return { x: c.x, y: rowY0 + ri * rowStep, w: c.w, h: nodeH, cx: c.x + c.w, cy: rowY0 + ri * rowStep + nodeH / 2 };
    };
    // bağlantılar
    const linkState = [state.hl, state.lc, state.ct];
    const gapBy = (kind, i) => C.gaps.some((g) => g.kind === kind && g.i === i);
    for (let ci = 0; ci < 3; ci++) {
      for (let ri = 0; ri < ROWS.length; ri++) {
        const a = nodePos(ci, ri), b = nodePos(ci + 1, ri);
        const on = linkState[ci][ri];
        const x1 = a.cx, y1 = a.cy, x2 = b.x, y2 = b.cy;
        const mx = (x1 + x2) / 2;
        ctx.save();
        ctx.strokeStyle = on ? withAlpha(GOOD, 0.5) : withAlpha(BAD, 0.72);
        ctx.lineWidth = on ? 2 : 2.2;
        if (!on) ctx.setLineDash([6, 5]);
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.bezierCurveTo(mx, y1, mx, y2, x2, y2); ctx.stroke();
        ctx.restore();
        const at = (s) => {
          const m = 1 - s;
          const p0x = x1, p1x = mx, p2x = mx, p3x = x2, p0y = y1, p1y = y1, p2y = y2, p3y = y2;
          return [m * m * m * p0x + 3 * m * m * s * p1x + 3 * m * s * s * p2x + s * s * s * p3x,
            m * m * m * p0y + 3 * m * m * s * p1y + 3 * m * s * s * p2y + s * s * s * p3y];
        };
        if (on) {
          for (let k = 0; k < 2; k++) {
            const s = mod(t * 0.36 + ri / 5 + ci * 0.13 + k * 0.5, 1);
            const [px, py] = at(s);
            D.glowDot(ctx, px, py, 2.8, ci === 1 ? GOOD : BLUE, 10, 0.8 * Math.min(1, s * 8, (1 - s) * 8));
          }
        } else {
          // kopukluk işareti
          const [gx, gy] = at(0.5);
          const pulse = 0.7 + 0.3 * Math.sin(t * 4 + ri);
          D.circle(ctx, gx, gy, 12, { fill: 'rgba(24,7,9,0.92)', stroke: withAlpha(BAD, 0.85 * pulse), lw: 2 });
          D.text(ctx, '✕', gx, gy + 1, { size: 13, family: 'body', weight: 700, color: BAD, align: 'center', baseline: 'middle' });
        }
      }
    }
    // sütun başlıkları
    cols.forEach((c) => {
      D.text(ctx, c.title, c.x, P.y + 54, { size: 11.5, family: 'mono', weight: 700, color: c.col, ls: 1.2 });
      D.text(ctx, c.sub, c.x + c.w, P.y + 54, { size: 9.4, family: 'mono', color: 'rgba(206,222,244,0.45)', align: 'right' });
    });

    // düğümler
    ROWS.forEach((r, ri) => {
      cols.forEach((c, ci) => {
        const p = nodePos(ci, ri);
        const val = r[c.field];
        const broken = (ci === 0 && gapBy('hl', ri)) || (ci === 1 && !state.hl[ri]) || (ci === 2 && gapBy('lc', ri)) || (ci === 3 && (gapBy('ct', ri) || gapBy('fail', ri)));
        const orphan = (ci === 2 && gapBy('lc', ri)) || (ci === 3 && gapBy('ct', ri));
        const border = broken ? BAD : c.col;
        const isTest = ci === 3;
        D.panel(ctx, p.x, p.y, p.w, p.h, {
          fill: broken ? withAlpha(BAD, 0.09) : withAlpha(c.col, 0.075),
          stroke: withAlpha(border, broken ? 0.75 : 0.32), r: 10, lw: broken ? 2 : 1.3,
        });
        D.text(ctx, `${c.key}${r.id}`, p.x + 10, p.y + 18, { size: 10.5, family: 'mono', weight: 700, color: broken ? BAD : c.col });
        if (isTest) {
          const ok = state.pass[ri] && state.ct[ri];
          D.tag(ctx, p.x + p.w - 8, p.y + 15, ok ? '✓ GEÇTİ' : '✗ AÇIK', {
            color: ok ? GOOD : BAD, bg: ok ? 'rgba(110,231,168,0.12)' : 'rgba(255,122,107,0.14)',
            border: ok ? 'rgba(110,231,168,0.3)' : 'rgba(255,122,107,0.4)', size: 9, align: 'right', weight: 700, padX: 6, padY: 3.5, r: 5,
          });
        } else if (orphan) {
          D.tag(ctx, p.x + p.w - 8, p.y + 15, ci === 2 ? 'YETİM KOD' : 'YETİM TEST', {
            color: BAD, bg: 'rgba(255,122,107,0.12)', border: 'rgba(255,122,107,0.35)', size: 8.6, align: 'right', weight: 700, padX: 6, padY: 3.5, r: 5,
          });
        }
        D.text(ctx, val, p.x + 10, p.y + 35, { size: 11.2, family: 'body', weight: 500, color: broken ? withAlpha('#ffd7d2', 0.85) : 'rgba(232,241,252,0.9)', maxWidth: p.w - 18 });
      });
    });

    // ---------- Sağ özet paneli ----------
    const R = { x: 1034, y: 20, w: 220, h: 480 };
    D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 17 });
    D.text(ctx, 'ÇİZGE ÖZETİ', R.x + 16, R.y + 26, { size: 11, family: 'mono', weight: 600, color: ACC2, ls: 1.2 });
    // halka gösterge
    const cx = R.x + R.w / 2, cy = R.y + 108, rr = 46;
    D.circle(ctx, cx, cy, rr, { stroke: 'rgba(255,255,255,0.09)', lw: 9 });
    ctx.save();
    ctx.strokeStyle = C.ok ? GOOD : C.gaps.length > 1 ? BAD : ACC2;
    ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx, cy, rr, -Math.PI / 2, -Math.PI / 2 + (C.intact / C.total) * TAU * 0.999); ctx.stroke();
    ctx.restore();
    D.text(ctx, `${Math.round(C.pctOverall)}%`, cx, cy - 4, { size: 21, family: 'display', weight: 600, color: '#f5f9fe', align: 'center', baseline: 'middle' });
    D.text(ctx, 'sağlam bağlantı', cx, cy + 19, { size: 8.2, family: 'mono', color: 'rgba(208,224,246,0.58)', align: 'center' });

    const rows = [
      ['HLR kapsamı', `${C.hFull}/5`],
      ['Kod izlenebilirliği', `${C.cLinked}/5`],
      ['Test kapsamı', `${C.tCovered}/5`],
      ['Açık bulgu', String(C.gaps.length)],
    ];
    rows.forEach(([k, v], i) => {
      const y = R.y + 184 + i * 28;
      D.text(ctx, k, R.x + 16, y, { size: 11, family: 'body', color: 'rgba(208,224,246,0.64)' });
      D.text(ctx, v, R.x + R.w - 16, y, { size: 12, family: 'mono', weight: 600, color: C.ok ? GOOD : '#f2f7fd', align: 'right' });
    });
    // bulgu listesi
    const iy = R.y + 316;
    D.line(ctx, R.x + 14, iy - 10, R.x + R.w - 14, iy - 10, { color: 'rgba(255,255,255,0.09)', lw: 1 });
    D.text(ctx, C.ok ? 'BULGULAR' : `BULGULAR (${C.gaps.length})`, R.x + 16, iy + 8, { size: 10, family: 'mono', weight: 700, color: C.ok ? GOOD : BAD, ls: 0.8 });
    if (C.ok) {
      D.paragraph(ctx, 'Tüm gereksinimler tasarıma, koda ve geçen testlere bağlı. Matris onay kapısına hazır.', R.x + 16, iy + 32, R.w - 32, { size: 11.2, color: 'rgba(214,232,248,0.72)', lh: 1.45, maxLines: 4 });
    } else {
      const shown = C.gaps.slice(0, 4);
      shown.forEach((g, k) => {
        const yy = iy + 26 + k * 34;
        D.circle(ctx, R.x + 21, yy + 2, 3, { fill: BAD });
        D.paragraph(ctx, g.text, R.x + 30, yy, R.w - 46, { size: 9.6, color: 'rgba(255,216,210,0.86)', lh: 1.34, maxLines: 2 });
      });
      if (C.gaps.length > shown.length) {
        D.text(ctx, `+ ${C.gaps.length - shown.length} bulgu daha — bağlantıları onarın`, R.x + 16, R.y + R.h - 16, { size: 9.4, family: 'mono', color: withAlpha(BAD, 0.8) });
      }
    }
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
