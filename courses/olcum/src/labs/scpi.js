// Lab 06 — SCPI Komut Konsolu: sanal DMM / osiloskop / AWG, komut ağacı, kayıt ve otomatik test dizisi
import * as D from '../engine/draw.js';
import * as H from '../engine/hud.js';
import { labHeader, setupCanvas, labBg, ctlSeg, readoutHtml, labTip, bindSeg, setRO, fmtNum } from './common.js';

const { TAU, clamp, mod, withAlpha, rand } = D;
const { amber: A, cyan: B, green: G, red: R, violet: V } = H.C;

const DEVICES = {
  dmm: { name: 'DMM-6500', idn: 'ACME,DMM-6500,SN0421,1.2.3', color: A },
  scope: { name: 'SCOPE-1000', idn: 'ACME,SCOPE-1000,SN7781,2.0.1', color: B },
  awg: { name: 'AWG-25', idn: 'ACME,AWG-25,SN3310,1.4.0', color: V },
};

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="SCPI terminali ve sanal enstrüman paneli"></canvas></div>
    <div class="lab-controls">
      <div class="ctl wide">
        <div class="ctl-top"><label class="ctl-label" for="scpi-input">SCPI komutu</label><span class="ctl-val">TCPIP · 5025 · 10 ms</span></div>
        <div style="display:flex;gap:6px;margin-top:6px">
          <input id="scpi-input" type="text" autocomplete="off" spellcheck="false" placeholder="*IDN?" aria-label="SCPI komutu"
            style="flex:1;min-width:0;height:32px;border-radius:8px;border:1px solid rgba(255,255,255,0.14);background:rgba(255,255,255,0.05);color:#fff;padding:0 10px;font-family:var(--font-mono);font-size:12px;outline:none" />
          <button class="btn primary small" id="scpi-send" type="button">Gönder</button>
        </div>
      </div>
      <div class="ctl wide">
        <div class="ctl-top"><span class="ctl-label">Hızlı komutlar</span><span class="ctl-val">tek tık</span></div>
        <div class="seg" id="scpi-quick" role="group" aria-label="Hızlı SCPI komutları">
          <button type="button" data-cmd="*IDN?">*IDN?</button>
          <button type="button" data-cmd=":MEAS:VOLT:DC?">:MEAS:VOLT:DC?</button>
          <button type="button" data-cmd=":MEAS:CURR:DC?">:MEAS:CURR:DC?</button>
          <button type="button" data-cmd="*OPC?">*OPC?</button>
          <button type="button" data-cmd="SYST:ERR?">SYST:ERR?</button>
          <button type="button" data-cmd="*RST">*RST</button>
        </div>
      </div>
      ${ctlSeg('seg-dev', 'Sanal cihaz', [{ v: 'dmm', l: 'DMM' }, { v: 'scope', l: 'Osiloskop' }, { v: 'awg', l: 'AWG' }], 'dmm')}
      <div class="ctl">
        <div class="ctl-top"><span class="ctl-label">Test dizisi</span><span class="ctl-val">10 DUT · 350 ms</span></div>
        <div class="seg"><button type="button" id="scpi-run" style="flex:1">▶ Test dizisini çalıştır</button><button type="button" id="scpi-clear">Kaydı temizle</button></div>
      </div>
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-queries', l: 'Sorgu sayısı', big: true },
        { id: 'ro-last', l: 'Son komut' },
        { id: 'ro-resp', l: 'Son yanıt' },
        { id: 'ro-pass', l: 'Test dizisi' },
        { id: 'ro-err', l: 'Hata kuyruğu' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { dev: 'dmm', queries: 0, lastCmd: '—', lastResp: '—', pass: 0, fail: 0, testTotal: 0, err: 'No error', reading: 9.99812 };
  bindSeg(root, 'seg-dev', state, 'dev');

  const log = [
    { kind: 'sys', text: 'VISA bağlantısı kuruldu · TCPIP0::192.168.1.50::5025::SOCKET' },
    { kind: 'sys', text: 'ACME DMM-6500 hazır · SCPI 1999.0 uyumlu' },
  ];
  const MAXLOG = 17;
  const pushLog = (entry) => { log.push(entry); while (log.length > MAXLOG) log.shift(); };

  const handle = (raw) => {
    const cmd = raw.trim();
    if (!cmd) return;
    const up = cmd.toUpperCase().replace(/\s+/g, ' ');
    const dev = DEVICES[state.dev];
    let resp = '';
    let ok = true;
    if (up === '*IDN?') {
      resp = state.dev === 'dmm' ? dev.idn : dev.idn;
      state.queries++;
    } else if (up === '*RST') {
      resp = 'OK';
      state.err = 'No error';
    } else if (up === '*OPC?') {
      resp = '1';
      state.queries++;
    } else if (up === 'SYST:ERR?') {
      resp = state.err === 'No error' ? '+0,"No error"' : `-113,"Undefined header"`;
      state.queries++;
    } else if (up.startsWith(':MEAS:VOLT') || up.startsWith('MEAS:VOLT')) {
      const n = state.queries + 1;
      const v = 9.99812 + 0.00035 * Math.sin(n * 1.7) + 0.00012 * Math.cos(n * 2.9);
      state.reading = v;
      resp = `+${v.toFixed(5)}`;
      state.queries++;
    } else if (up.startsWith(':MEAS:CURR') || up.startsWith('MEAS:CURR')) {
      resp = `+${(0.48215 + 0.0004 * Math.sin(state.queries * 1.3)).toFixed(5)}`;
      state.queries++;
    } else if (up.startsWith('CONF:VOLT')) {
      resp = 'OK';
    } else {
      resp = 'HATA -113';
      state.err = 'Undefined header';
      ok = false;
    }
    state.lastCmd = cmd;
    state.lastResp = resp;
    if (ok && state.err === 'No error') state.err = 'No error';
    pushLog({ kind: 'cmd', cmd, resp, ok });
    updateRO();
  };

  const updateRO = () => {
    setRO(root, 'ro-queries', `${state.queries}`);
    setRO(root, 'ro-last', state.lastCmd);
    setRO(root, 'ro-resp', state.lastResp);
    setRO(root, 'ro-pass', `${state.pass} geçti · ${state.fail} kaldı / ${state.testTotal}`);
    setRO(root, 'ro-err', state.err === 'No error' ? '+0,"No error"' : state.err);
  };
  updateRO();

  const input = root.querySelector('#scpi-input');
  const send = () => { if (!input) return; handle(input.value); input.value = ''; input.focus(); };
  root.querySelector('#scpi-send').addEventListener('click', send);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); send(); } });
  root.querySelector('#scpi-quick').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-cmd]');
    if (btn) handle(btn.dataset.cmd);
  });
  root.querySelector('#scpi-clear').addEventListener('click', () => {
    log.length = 0;
    pushLog({ kind: 'sys', text: 'Kayıt temizlendi · cihaz bağlı' });
  });
  root.querySelector('#scpi-run').addEventListener('click', () => {
    pushLog({ kind: 'sys', text: 'TEST DİZİSİ BAŞLADI · 10 DUT · limit 5,000 ± 0,030 V' });
    let pass = 0, fail = 0;
    for (let i = 0; i < 10; i++) {
      const v = 5.0 + (rand(i * 3.7 + 1) - 0.5) * 0.07 + (i === 6 ? 0.028 : 0);
      const ok = Math.abs(v - 5.0) <= 0.03;
      if (ok) pass++; else fail++;
      pushLog({ kind: 'test', dut: i + 1, v, ok });
    }
    state.pass = pass; state.fail = fail; state.testTotal = 10;
    pushLog({ kind: 'sys', text: `TEST BİTTİ · ${pass} GEÇTİ · ${fail} KALDI · *OPC? = 1` });
    updateRO();
  });

  function draw(t) {
    prepare();
    labBg(ctx, '#ffd166', '#5ad7e8');
    const dev = DEVICES[state.dev];
    // Sol: sanal cihaz paneli
    D.panel(ctx, 24, 22, 376, 476, { r: 18, fill: 'rgba(8,14,26,0.9)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3, shadow: true });
    D.text(ctx, `${dev.name}`, 48, 56, { size: 16, family: 'display', weight: 600, color: '#f4f8fd' });
    H.chip(ctx, 376, 52, 'BAĞLI · 5025', { color: G, size: 9, align: 'right' });
    // cihaz ekranı
    const sc = H.screen(ctx, 44, 78, 336, 178, { label: state.dev === 'scope' ? 'OSİLOSKOP' : state.dev === 'awg' ? 'SİNYAL ÜRETECİ' : 'DMM · DCV', sub: state.dev === 'dmm' ? '10 V aralık' : 'uzaktan kontrol', color: dev.color, cols: 0, rows: 0, grid: false });
    if (state.dev === 'dmm') {
      const live = state.reading + 0.00002 * Math.sin(t * 2.1);
      D.text(ctx, live.toFixed(5), sc.x + sc.w / 2, sc.y + sc.h * 0.56, { size: 40, family: 'mono', weight: 700, color: A, align: 'center', shadow: { color: withAlpha(A, 0.3), blur: 16, y: 0 } });
      D.text(ctx, 'V DC', sc.x + sc.w - 10, sc.y + 24, { size: 11, family: 'mono', weight: 600, color: withAlpha(A, 0.7), align: 'right' });
    } else if (state.dev === 'scope') {
      for (let i = 0; i <= 80; i++) {
        const x = sc.x + (i / 80) * sc.w;
        const y = sc.y + sc.h / 2 - Math.sin((i / 80) * TAU * 3 - t * 2) * sc.h * 0.24;
        if (i === 0) ctx.beginPath(), ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = B; ctx.lineWidth = 2.4; ctx.shadowColor = B; ctx.shadowBlur = 12; ctx.stroke(); ctx.shadowBlur = 0;
    } else {
      for (let i = 0; i <= 80; i++) {
        const x = sc.x + (i / 80) * sc.w;
        const y = sc.y + sc.h / 2 - (Math.sin((i / 80) * TAU * 2 - t * 1.8) >= 0 ? 1 : -1) * sc.h * 0.2;
        if (i === 0) ctx.beginPath(), ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = V; ctx.lineWidth = 2.2; ctx.stroke();
      D.text(ctx, '25,000 MHz · 2,0 Vpp', sc.x + sc.w / 2, sc.y + sc.h - 10, { size: 9.4, family: 'mono', color: 'rgba(214,232,248,0.62)', align: 'center' });
    }
    // LED'ler ve durum
    const leds = [['PWR', G], ['REM', B], ['TRG', A], ['ERR', state.err === 'No error' ? 'rgba(255,255,255,0.18)' : R]];
    leds.forEach(([l, c], i) => {
      const x = 56 + i * 88, y = 292;
      D.circle(ctx, x, y, 5, { fill: c, alpha: 0.9 });
      D.text(ctx, l, x + 12, y + 4, { size: 9, family: 'mono', weight: 600, color: 'rgba(214,232,248,0.62)' });
    });
    // komut ağacı
    D.text(ctx, 'KOMUT AĞACI', 48, 334, { size: 9.6, family: 'mono', weight: 700, color: A, ls: 0.9 });
    const tree = ['MEASure', '  :VOLTage[:DC]?', '  :CURRent[:DC]?', 'SYSTem:ERRor?', '*IDN? · *RST · *OPC?'];
    tree.forEach((ln, i) => D.text(ctx, ln, 56 + (ln.startsWith(' ') ? 0 : 0), 358 + i * 23, { size: 10.2, family: 'mono', color: i === 1 ? G : 'rgba(214,232,248,0.66)' }));
    // alt durum
    D.text(ctx, `Sorgu: ${state.queries} · Test: ${state.pass}/${state.testTotal}`, 48, 478, { size: 9.6, family: 'mono', color: 'rgba(206,226,246,0.55)' });

    // Sağ: terminal
    D.panel(ctx, 420, 22, 836, 476, { r: 18, fill: 'rgba(5,10,18,0.94)', stroke: 'rgba(255,255,255,0.12)', lw: 1.3 });
    D.text(ctx, 'SCPI TERMİNALİ · TCPIP0::192.168.1.50::5025::SOCKET', 444, 52, { size: 10, family: 'mono', weight: 700, color: B, ls: 0.9 });
    D.line(ctx, 444, 64, 1232, 64, { color: 'rgba(255,255,255,0.08)', lw: 1 });
    const startY = 88;
    log.slice(-16).forEach((e, i) => {
      const y = startY + i * 24;
      if (e.kind === 'sys') {
        D.text(ctx, `── ${e.text}`, 444, y, { size: 10.4, family: 'mono', weight: 500, color: withAlpha(V, 0.82) });
      } else if (e.kind === 'cmd') {
        let x = 444;
        x += D.text(ctx, '> ', x, y, { size: 11.4, family: 'mono', weight: 700, color: G }) + 4;
        x += D.text(ctx, e.cmd, x, y, { size: 11.4, family: 'mono', weight: 600, color: A }) + 12;
        const tw = D.text(ctx, `→ ${e.resp}`, x, y, { size: 11.4, family: 'mono', weight: 600, color: e.ok ? G : R });
      } else if (e.kind === 'test') {
        const col = e.ok ? G : R;
        D.text(ctx, `  DUT #${String(e.dut).padStart(3, '0')}   ${e.v.toFixed(4)} V   ${e.ok ? 'GEÇTİ' : 'KALDI'}`, 444, y, { size: 10.8, family: 'mono', weight: 600, color: col });
      }
    });
    // prompt + imleç
    const py = startY + Math.min(16, log.length) * 24 + 2;
    if (py < 478) {
      D.text(ctx, '> ', 444, py, { size: 11.6, family: 'mono', weight: 700, color: G });
      if (mod(t * 2, 1) > 0.45) { ctx.fillStyle = A; ctx.fillRect(462, py - 12, 8, 14); }
    }
    // tarama parlaklığı
    const bl = mod(t * 0.25, 1) * 476;
    ctx.save(); ctx.fillStyle = withAlpha(B, 0.035); ctx.fillRect(420, 22 + bl, 836, 3); ctx.restore();
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
