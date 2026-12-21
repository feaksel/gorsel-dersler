// Laboratuvar modülleri için ortak HTML + canvas yardımcıları (1280×520 dünya)
import { icon } from '../ui/icons.js';
import { withAlpha, rand, TAU, clamp } from '../engine/draw.js';

export const LW = 1280;
export const LH = 520;
export const LS = 1.5;

export function labHeader(meta) {
  return `
    <div class="lab-head">
      <div class="lab-head-main">
        <span class="lab-tag">${meta.tag} · ${meta.no}</span>
        <h2>${meta.title}</h2>
        <p>${meta.blurb}</p>
      </div>
      <button class="btn ghost small lab-reset" type="button" title="Laboratuvarı varsayılan değerlere döndür">${icon('rotate', 13)} Sıfırla</button>
    </div>`;
}

export function setupCanvas(root) {
  const canvas = root.querySelector('#lab-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = LW * LS;
  canvas.height = LH * LS;
  canvas.style.aspectRatio = `${LW} / ${LH}`;
  function prepare() {
    ctx.setTransform(LS, 0, 0, LS, 0, 0);
    ctx.clearRect(0, 0, LW, LH);
  }
  return { canvas, ctx, prepare };
}

export function labBg(ctx, accent = '#c084fc', accent2 = '#5ad7e8') {
  const g = ctx.createLinearGradient(0, 0, LW * 0.6, LH);
  g.addColorStop(0, '#081120'); g.addColorStop(0.55, '#060b15'); g.addColorStop(1, '#040810');
  ctx.fillStyle = g; ctx.fillRect(0, 0, LW, LH);
  let rg = ctx.createRadialGradient(LW * 0.08, 0, 0, LW * 0.08, 0, 430);
  rg.addColorStop(0, withAlpha(accent, 0.12)); rg.addColorStop(1, withAlpha(accent, 0));
  ctx.fillStyle = rg; ctx.fillRect(0, 0, LW, LH);
  rg = ctx.createRadialGradient(LW * 0.92, LH * 0.1, 0, LW * 0.92, LH * 0.1, 480);
  rg.addColorStop(0, withAlpha(accent2, 0.1)); rg.addColorStop(1, withAlpha(accent2, 0));
  ctx.fillStyle = rg; ctx.fillRect(0, 0, LW, LH);
  ctx.save();
  ctx.fillStyle = 'rgba(215,232,255,0.055)';
  for (let y = 18; y < LH; y += 32) for (let x = 18; x < LW; x += 32) { ctx.beginPath(); ctx.arc(x, y, 1.05, 0, TAU); ctx.fill(); }
  ctx.restore();
}

export function ctlSlider(id, label, min, max, step, value, fmt, opts = {}) {
  return `<div class="ctl ${opts.wide ? 'wide' : ''}">
    <div class="ctl-top"><label class="ctl-label" for="${id}">${label}</label><span class="ctl-val" data-val="${id}">${fmt(value)}</span></div>
    <input type="range" id="${id}" data-ctl="range" min="${min}" max="${max}" step="${step}" value="${value}" />
  </div>`;
}
export function ctlSeg(id, label, options, value, opts = {}) {
  return `<div class="ctl ${opts.wide ? 'wide' : ''}">
    <div class="ctl-top"><span class="ctl-label">${label}</span><span class="ctl-val" data-val="${id}"></span></div>
    <div class="seg" id="${id}" role="group" aria-label="${label}">${options.map((o) => `<button type="button" data-v="${o.v}" class="${String(o.v) === String(value) ? 'active' : ''} ${o.danger ? 'danger' : ''}">${o.l}</button>`).join('')}</div>
  </div>`;
}
export function ctlToggle(id, label, on, sub = '') {
  return `<div class="ctl"><div class="toggle-row"><div><div class="ctl-label">${label}</div>${sub ? `<div style="font-size:11px;color:rgba(204,220,242,.48);margin-top:2px">${sub}</div>` : ''}</div><button type="button" class="switch ${on ? 'on' : ''}" id="${id}" role="switch" aria-checked="${on ? 'true' : 'false'}" aria-label="${label}"></button></div></div>`;
}
export function readoutHtml(items) {
  return items.map((it) => `<div class="readout ${it.big ? 'big' : ''}"><span>${it.l}</span><strong data-ro="${it.id}">—</strong></div>`).join('');
}
export function labTip(meta) {
  return `<div class="lab-tip"><strong>Nasıl deneyeyim?</strong> ${meta.prompt}</div>`;
}

export function bindRange(root, id, state, key, fmt, cb = () => {}) {
  const input = root.querySelector(`#${id}`);
  if (!input) return;
  const val = root.querySelector(`[data-val="${id}"]`);
  const apply = () => {
    const n = Number(input.value);
    state[key] = n;
    if (val) val.textContent = fmt(n);
    const pct = ((n - Number(input.min)) / Math.max(1e-9, Number(input.max) - Number(input.min))) * 100;
    input.style.setProperty('--fill', `${clamp(pct, 0, 100)}%`);
  };
  input.addEventListener('input', () => { apply(); cb(); });
  apply();
}
export function bindSeg(root, id, state, key, cb = () => {}, parse = (v) => v) {
  const wrap = root.querySelector(`#${id}`);
  if (!wrap) return;
  wrap.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-v]');
    if (!btn || btn.classList.contains('active')) return;
    wrap.querySelectorAll('button[data-v]').forEach((b) => b.classList.toggle('active', b === btn));
    state[key] = parse(btn.dataset.v);
    cb();
  });
}
export function bindToggle(root, id, state, key, cb = () => {}) {
  const btn = root.querySelector(`#${id}`);
  if (!btn) return;
  btn.addEventListener('click', () => {
    state[key] = !state[key];
    btn.classList.toggle('on', state[key]);
    btn.setAttribute('aria-checked', state[key] ? 'true' : 'false');
    cb();
  });
}
export function setRO(root, id, text) {
  const el = root.querySelector(`[data-ro="${id}"]`);
  if (el) el.textContent = text;
}
export function setVal(root, id, text) {
  const el = root.querySelector(`[data-val="${id}"]`);
  if (el) el.textContent = text;
}

// Format yardımcıları
export const fmtNum = (n, d = 1) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
export const fmtSigned = (n, d = 1) => `${n > 0 ? '+' : ''}${fmtNum(n, d)}`;
export const clamp01 = (v) => clamp(v, 0, 1);


/** Kovaryans elipsi çizer (yarıçaplar a, b; saat yönü açısı angle rad). */
export function strokeEllipse(ctx, cx, cy, a, b, angle = 0, opts = {}) {
  const { stroke = 'rgba(255,255,255,.4)', fill = null, lw = 1.6, dash = null, alpha = 1 } = opts;
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.beginPath();
  ctx.ellipse(cx, cy, Math.max(0.01, a), Math.max(0.01, b), angle, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash); ctx.stroke(); }
  ctx.restore();
}

/** Deterministik Gauss örneklemi (Box-Muller, tohumlu). */
export function makeGauss(seed = 1234567) {
  let s = seed >>> 0;
  const u = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return (s + 0.5) / 4294967296;
  };
  let spare = null;
  return (mean = 0, sigma = 1) => {
    if (spare !== null) { const z = spare; spare = null; return mean + sigma * z; }
    const u1 = u(), u2 = u();
    const r = Math.sqrt(-2 * Math.log(u1));
    const th = 2 * Math.PI * u2;
    spare = r * Math.sin(th);
    return mean + sigma * r * Math.cos(th);
  };
}
