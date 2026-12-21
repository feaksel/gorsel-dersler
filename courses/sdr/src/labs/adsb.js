// Lab 05 — ADS-B / NOAA APT Paket Çözücü (depodaki sentetik IQ kaydı üzerinde gerçek korelasyon, PPM, CRC, Sync A)
import * as D from '../engine/draw.js';
import * as DSP from '../engine/dsp.js';
import * as K from '../engine/sdr-kit.js';
import { labHeader, setupCanvas, labBg, ctlSlider, ctlSeg, ctlToggle, readoutHtml, labTip, bindRange, bindSeg, bindToggle, setRO, fmtNum, LW, LH } from './common.js';

const { TAU, clamp, withAlpha, roundRect } = D;
const { COL } = K;
const BASE = import.meta.env.BASE_URL || './';
const assetUrl = (p) => BASE.replace(/\/?$/, '/') + String(p).replace(/^\//, '');

const META_LABELS = {
  'adsb-id': ['8D4840D6202CC371C32CE0576098', 'Kimlik'],
  'adsb-pos-even': ['8D40621D58C382D690C8AC2863A7', 'Konum (çift)'],
  'adsb-pos-odd': ['8D40621D58C386435CC412692AD6', 'Konum (tek)'],
  'adsb-vel': ['8D485020994409940838175B284F', 'Hız'],
  'adsb-bad': ['8D485020994409940838175B284E', 'Bozuk CRC'],
};

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="ADS-B ve NOAA APT paket çözücü laboratuvarı"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('seg-sig', 'Sinyal kaynağı', [{ v: 'adsb', l: 'ADS-B · 1090 MHz' }, { v: 'apt', l: 'NOAA APT · 137 MHz' }], 'adsb')}
      <div id="wrap-frame">${ctlSeg('seg-frame', 'ADS-B çerçevesi (kayıttan)', [{ v: '0', l: 'Kimlik' }, { v: '1', l: 'Konum E' }, { v: '2', l: 'Konum O' }, { v: '3', l: 'Hız' }, { v: '4', l: 'Bozuk' }], '0')}</div>
      <div id="wrap-noise">${ctlSlider('r-noise', 'Ek gürültü (δ)', 0, 0.35, 0.01, 0.02, (v) => fmtNum(v, 2))}</div>
      <div id="wrap-thr" style="display:none">${ctlSlider('r-thr', 'Sync A korelasyon eşiği', 0.25, 0.85, 0.05, 0.5, (v) => fmtNum(v, 2))}</div>
    </div>
    <div class="lab-readouts">
      ${readoutHtml([{ id: 'ro-sig', l: 'Kayıt' }, { id: 'ro-frame', l: 'Çerçeve / Satır' }, { id: 'ro-type', l: 'Tür / Sync' }, { id: 'ro-crc', l: 'CRC / Tepe' }, { id: 'ro-extra', l: 'Çözülen alan' }, { id: 'ro-rate', l: 'Örnek hızı' }, { id: 'ro-note', l: 'Not' }])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { sig: 'adsb', frame: 0, noise: 0.02, thr: 0.5 };
  bindSeg(root, 'seg-sig', state, 'sig', () => {
    const adsb = state.sig === 'adsb';
    root.querySelector('#wrap-frame').style.display = adsb ? '' : 'none';
    root.querySelector('#wrap-noise').style.display = adsb ? '' : 'none';
    root.querySelector('#wrap-thr').style.display = adsb ? 'none' : '';
  });
  bindSeg(root, 'seg-frame', state, 'frame', () => {}, (v) => Number(v));
  bindRange(root, 'r-noise', state, 'noise', (v) => fmtNum(v, 2));
  bindRange(root, 'r-thr', state, 'thr', (v) => fmtNum(v, 2));

  const cache = {};
  const ro = (id, text) => { if (cache[id] !== text) { cache[id] = text; setRO(root, id, text); } };
  let capture = null, metaData = null, destroyed = false, errMsg = '';
  let aptRunCache = { key: '', data: null };
  let aptImgCache = { key: '', canvas: null };

  async function load() {
    try {
      const [mj, bin] = await Promise.all([fetch(assetUrl('data/sdr-capture.json')), fetch(assetUrl('data/sdr-capture.iq'))]);
      if (!mj.ok || !bin.ok) throw new Error(`kayıt yüklenemedi (${mj.status}/${bin.status})`);
      metaData = await mj.json();
      const buf = await bin.arrayBuffer();
      const dv = new DataView(buf);
      const n = Math.floor(buf.byteLength / 4);
      const iq = new Array(n);
      for (let k = 0; k < n; k++) iq[k] = [dv.getInt16(k * 4, true) / 32767, dv.getInt16(k * 4 + 2, true) / 32767];
      capture = { iq, segments: metaData.segments, byId: Object.fromEntries(metaData.segments.map((s) => [s.id, s])), totalSamples: n };
      root.dataset.ready = '1';
    } catch (err) {
      errMsg = String(err && err.message || err);
      console.error('Lab 05 kayıt hatası:', err);
    }
  }
  load();

  function getApt(t) {
    const key = `${state.thr}`;
    if (aptRunCache.key === key && aptRunCache.data) return aptRunCache.data;
    const seg = capture.byId['apt-2lines'];
    const sub = capture.iq.slice(seg.offset, seg.offset + seg.samples);
    const dec = DSP.decodeAptIQ(sub, { fs: 48000 });
    const sa = DSP.findAptSyncA48k(dec.envelope48k, 48000, state.thr);
    // en güçlü 2 tepe (her satır bir Sync A)
    const peaks = sa.peaks.slice().sort((p, q) => q.v - p.v).slice(0, 4).sort((p, q) => p.i - q.i);
    // 4160 px/sn zarf
    const env4160 = DSP.resampleLinear(dec.envelope48k, 48000, 4160);
    const sps = 48000 / 4160;
    const lines = [];
    for (const pk of peaks.slice(0, 2)) {
      const px0 = Math.round(pk.i / sps);
      // decodeAptIQ içindeki filtre gecikmesini telafi için ±3 px içinde en iyi başlangıcı dene
      let best = px0, bv = -1;
      for (let d = -4; d <= 4; d++) {
        const idx = px0 + d;
        if (idx < 0 || idx + 2080 > env4160.length) continue;
        const v = env4160[idx + 4 + 1] + env4160[idx + 8 + 1] - env4160[idx + 2] - env4160[idx + 14];
        if (v > bv) { bv = v; best = idx; }
      }
      if (best + 2080 <= env4160.length) lines.push(Array.from(env4160.slice(best, best + 2080)));
    }
    const data = { dec, peaks, lines, corr: sa.corr };
    aptRunCache = { key, data };
    return data;
  }

  function buildAptImage(lines) {
    const key = lines.map((l) => l[100].toFixed(3) + l[500].toFixed(3)).join('|');
    if (aptImgCache.key === key && aptImgCache.canvas) return aptImgCache.canvas;
    const cv = document.createElement('canvas'); cv.width = 1818; cv.height = Math.max(1, lines.length);
    const c2 = cv.getContext('2d');
    const img = c2.createImageData(1818, cv.height);
    lines.forEach((line, r) => {
      const sl = DSP.sliceAptLine(line);
      const norm = (arr) => {
        const sorted = arr.slice().sort((x, y) => x - y);
        const lo = sorted[Math.floor(arr.length * 0.06)], hi = sorted[Math.floor(arr.length * 0.96)];
        return arr.map((v) => clamp((v - lo) / Math.max(1e-6, hi - lo), 0, 1));
      };
      const A = norm(sl.aImg), B = norm(sl.bImg);
      for (let c = 0; c < 909; c++) {
        const gA = Math.round(255 * A[c]), gB = Math.round(255 * B[c]);
        let o = (r * 1818 + c) * 4;
        img.data[o] = gA; img.data[o + 1] = gA; img.data[o + 2] = gA; img.data[o + 3] = 255;
        o = (r * 1818 + 909 + c) * 4;
        img.data[o] = gB; img.data[o + 1] = gB; img.data[o + 2] = gB; img.data[o + 3] = 255;
      }
    });
    c2.putImageData(img, 0, 0);
    aptImgCache = { key, canvas: cv };
    return cv;
  }

  function drawEmpty() {
    prepare(); labBg(ctx, COL.cyan, COL.violet);
    D.text(ctx, errMsg ? `Kayıt yüklenemedi: ${errMsg}` : 'Sentetik IQ kaydı yükleniyor…', LW / 2, LH / 2, { size: 18, family: 'mono', color: errMsg ? COL.coral : 'rgba(220,232,247,0.7)', align: 'center' });
  }

  function drawAdsb(t) {
    const segs = ['adsb-id', 'adsb-pos-even', 'adsb-pos-odd', 'adsb-vel', 'adsb-bad'];
    const seg = capture.byId[segs[state.frame] || 'adsb-id'];
    const raw = capture.iq.slice(seg.offset, seg.offset + seg.samples);
    const tq = Math.floor(t * 12);
    const iq = raw.map(([re, im], k) => state.noise > 0 ? [re + DSP.gauss(100 + tq * 1.3 + k * 2.1) * state.noise, im + DSP.gauss(200 + tq * 1.3 + k * 1.7) * state.noise] : [re, im]);
    const peaks = DSP.findAdsbFrames(iq, 0.5);
    const start = peaks.length ? peaks[0].i : seg.frameOffset;
    const dec = DSP.decodeAdsbIQ(iq, start);
    const info = DSP.decodeModeS(dec.hex);

    // --- üst: darbe zarfı ---
    const P = { x: 18, y: 12, w: 1244, h: 172 };
    K.frame(ctx, P.x, P.y, P.w, P.h, { corners: COL.cyan });
    K.panelHead(ctx, P.x + 18, P.y + 26, 'ADS-B IQ DARBE ZARFI — KAYITTAN OKUNAN ÖRNEKLER', `${seg.label} · 4 MS/s · 640 örnek = 160 µs · preamble korelasyonu ile başlangıç: örnek ${start}`, COL.cyan);
    const gx = P.x + 46, gy = P.y + 58, gw = P.w - 72, gh = 82;
    const n = iq.length, bw = gw / n;
    for (let k = 0; k < n; k++) {
      const e = Math.hypot(iq[k][0], iq[k][1]);
      if (e < 0.03) continue;
      const inPre = k >= start && k < start + 32, inFrame = k >= start + 32 && k < start + 480;
      ctx.fillStyle = inPre ? withAlpha(COL.amber, 0.95) : inFrame ? withAlpha(COL.cyan, 0.82) : 'rgba(255,255,255,0.14)';
      ctx.fillRect(gx + k * bw, gy + gh - e * gh * 0.95, Math.max(1.2, bw * 0.92), e * gh * 0.95);
    }
    D.line(ctx, gx, gy + gh, gx + gw, gy + gh, { color: 'rgba(255,255,255,0.2)', lw: 1.2 });
    ctx.save(); ctx.fillStyle = withAlpha(COL.amber, 0.08); ctx.fillRect(gx + (start / n) * gw, gy, (32 / n) * gw, gh); ctx.restore();
    const scanX = gx + (start + 32 + ((t * 0.35) % 1) * 440) * bw;
    D.line(ctx, scanX, gy - 4, scanX, gy + gh + 4, { color: '#fff', lw: 1.8, alpha: 0.85 });
    D.text(ctx, `preamble (8 µs)`, gx + ((start + 16) / n) * gw, gy - 8, { size: 9.8, family: 'mono', weight: 700, color: COL.amber, align: 'center' });
    D.text(ctx, `0 µs`, gx, gy + gh + 16, { size: 9.4, family: 'mono', color: 'rgba(208,224,246,0.5)' });
    D.text(ctx, `60 µs`, gx + (240 / n) * gw, gy + gh + 16, { size: 9.4, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'center' });
    D.text(ctx, `120 µs (480 örnek)`, gx + (480 / n) * gw, gy + gh + 16, { size: 9.4, family: 'mono', color: 'rgba(208,224,246,0.5)', align: 'center' });
    D.text(ctx, `çerçeve başlangıcı: örnek ${start} (${start <= seg.frameOffset + 2 ? 'kayıt başlangıcı + 80 dolgu' : 'korelasyon'})`, gx + gw, gy + gh + 16, { size: 9.6, family: 'mono', weight: 700, color: start === seg.frameOffset ? COL.green : COL.amber, align: 'right' });

    // --- sol alt: çözülen alanlar ---
    const L = { x: 18, y: 198, w: 512, h: 310 };
    K.frame(ctx, L.x, L.y, L.w, L.h, { corners: info.crcOk ? COL.green : COL.coral });
    K.panelHead(ctx, L.x + 18, L.y + 26, 'ÇÖZÜLEN MESAJ — CRC-24 DOĞRULAMASI', null, info.crcOk ? COL.green : COL.coral);
    const fields = [
      ['DF / CA', `${info.df} / ${info.ca}`, 'Downlink Format 17 · genişletilmiş squitter'],
      ['ICAO ADRESİ', info.icao, '24 bit uçak adresi (hex)'],
    ];
    if (info.kind === 'identification') fields.push(['ÇAĞRI İŞARETİ', info.callsign, `TC=${info.tc} · kimlik kategorisi ${info.category}`]);
    else if (info.kind === 'position') fields.push(['İRTİFA', info.altitudeFt !== null ? `${info.altitudeFt.toLocaleString('tr-TR')} ft` : '—', `TC=${info.tc} · CPR ${info.cprOdd ? 'tek' : 'çift'} çerçeve`]);
    else if (info.kind === 'velocity') fields.push(['HIZ / ROTA', info.speedKt ? `${info.speedKt} kn · ${fmtNum(info.trackDeg, 1)}°` : '—', `dikey hız ${info.verticalRateFpm ?? '—'} ft/dk`]);
    else fields.push(['YÜK', info.kind || '—', `TC=${info.tc}`]);
    fields.push(['CRC-24 KALANI', info.crcOk ? '0x000000 ✓' : `0x${info.crc.toString(16).toUpperCase().padStart(6, '0')} ✗`, info.crcOk ? 'çerçeve sağlam' : 'tek bit hata → çerçeve atılır']);
    fields.forEach(([l, v, s], i) => {
      const y = L.y + 48 + i * 52;
      D.roundRect(ctx, L.x + 16, y, L.w - 32, 44, 10); ctx.fillStyle = info.crcOk ? (i === 4 ? withAlpha(COL.green, 0.1) : 'rgba(255,255,255,0.03)') : (i === 4 ? withAlpha(COL.coral, 0.12) : 'rgba(255,255,255,0.03)'); ctx.fill();
      D.text(ctx, l, L.x + 28, y + 17, { size: 9.2, family: 'mono', weight: 700, color: 'rgba(208,224,246,0.5)', ls: 0.6 });
      D.text(ctx, s, L.x + 28, y + 35, { size: 9.8, family: 'mono', color: 'rgba(208,224,246,0.62)' });
      D.text(ctx, v, L.x + L.w - 28, y + 20, { size: 15.5, family: 'mono', weight: 700, color: i === 4 ? (info.crcOk ? COL.green : COL.coral) : '#f4f8fd', align: 'right' });
    });

    // --- sağ alt: 112 bit matrisi ---
    const R = { x: 544, y: 198, w: 718, h: 310 };
    K.frame(ctx, R.x, R.y, R.w, R.h, { corners: COL.violet });
    K.panelHead(ctx, R.x + 18, R.y + 26, 'PPM’DEN ÇÖZÜLEN 112 BİT — ALAN HARİTASI', null, COL.violet);
    const cols = 14, rows = 8, cellW = 44, cellH = 22, gx2 = R.x + 34, gy2 = R.y + 62;
    const fieldColor = (i) => (i < 8 ? COL.amber : i < 32 ? COL.cyan : i < 88 ? COL.violet : COL.green);
    for (let i = 0; i < 112; i++) {
      const r = Math.floor(i / cols), c = i % cols;
      const x = gx2 + c * cellW, y = gy2 + r * cellH;
      const bit = dec.bits[i];
      D.roundRect(ctx, x + 1, y + 1, cellW - 3, cellH - 3, 4);
      ctx.fillStyle = bit ? withAlpha(fieldColor(i), 0.62) : 'rgba(255,255,255,0.045)'; ctx.fill();
      ctx.strokeStyle = withAlpha(fieldColor(i), bit ? 0.85 : 0.25); ctx.lineWidth = 1; ctx.stroke();
      D.text(ctx, String(bit), x + (cellW - 2) / 2, y + 15, { size: 10.2, family: 'mono', weight: 700, color: bit ? '#06101c' : 'rgba(208,224,246,0.45)', align: 'center' });
    }
    // lejant
    const leg = [['DF+CA 8', COL.amber, 0], ['ICAO 24', COL.cyan, 8], ['ME 56', COL.violet, 32], ['CRC 24', COL.green, 88]];
    leg.forEach(([l, c], i) => {
      const lx = R.x + 34 + i * 116, ly = gy2 + 8 * cellH + 18;
      D.roundRect(ctx, lx, ly - 8, 10, 10, 2); ctx.fillStyle = c; ctx.fill();
      D.text(ctx, l, lx + 16, ly + 2, { size: 9.6, family: 'mono', weight: 700, color: 'rgba(220,232,247,0.75)' });
    });
    D.text(ctx, `hex: ${dec.hex}`, R.x + 34, R.y + R.h - 42, { size: 11, family: 'mono', weight: 600, color: '#f4f8fd' });
    D.text(ctx, `glif sayısı/oranı: karşıtlık ${fmtNum(dec.contrast * 100, 0)}% · eşik başarısı ${peaks.length ? 'preamble bulundu' : 'preamble yok'}`, R.x + 34, R.y + R.h - 20, { size: 9.8, family: 'mono', color: 'rgba(208,224,246,0.58)' });

    ro('ro-sig', 'ADS-B · sentetik kayıt');
    ro('ro-frame', `${dec.hex.slice(0, 8)}… (${info.df === 17 ? 'DF17' : 'DF' + info.df})`);
    ro('ro-type', info.kind === 'identification' ? 'Tanımlama (TC ' + info.tc + ')' : info.kind === 'position' ? 'Konum (TC ' + info.tc + ')' : info.kind === 'velocity' ? 'Hız (TC 19)' : info.kind || '—');
    ro('ro-crc', info.crcOk ? '0x000000 ✓' : `0x${info.crc.toString(16).toUpperCase().padStart(6, '0')} ✗`);
    ro('ro-extra', info.callsign || (info.altitudeFt !== null && info.altitudeFt !== undefined ? `${info.altitudeFt} ft` : info.speedKt ? `${info.speedKt} kn · ${fmtNum(info.trackDeg, 1)}°` : '—'));
    ro('ro-rate', '4 MS/s · 480 örnek/çerçeve');
    ro('ro-note', info.crcOk ? 'CRC doğrulandı' : 'CRC hatası: bozuk çerçeve');
  }

  function drawApt(t) {
    const seg = capture.byId['apt-2lines'];
    const run = getApt(t);
    const peaks = run.peaks;
    const env = run.dec.envelope48k;
    // --- üst panel: 48 kHz AM zarf + korelasyon ---
    const P = { x: 18, y: 12, w: 1244, h: 208 };
    K.frame(ctx, P.x, P.y, P.w, P.h, { corners: COL.amber });
    K.panelHead(ctx, P.x + 18, P.y + 26, 'APT ALICI ZİNCİRİ — FM DEMOD → 2400 Hz AM ZARF → SYNC A KORELASYONU', `48 kHz karma IQ (1 sn, 2 satır) · eşik ${fmtNum(state.thr, 2)} · ${peaks.length} tepe`, COL.amber);
    const g1 = { x: P.x + 30, y: P.y + 54, w: 590, h: 94 };
    // zarf (48k) ilk 0.55 sn (2 satırdan ilki) downsample 500 nokta
    const span = 26000;
    ctx.save(); ctx.beginPath();
    for (let i = 0; i <= 500; i++) { const idx = Math.floor((i / 500) * span); const v = env[idx] || 0; const xx = g1.x + (i / 500) * g1.w, yy = g1.y + g1.h - clamp((v - 0.05) / 1.9, 0, 1) * (g1.h - 6); if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
    ctx.strokeStyle = COL.cyan; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
    D.text(ctx, 'AM zarf (48 kHz) — ilk 0,54 sn', g1.x, g1.y - 6, { size: 9.6, family: 'mono', color: 'rgba(208,224,246,0.55)' });
    // korelasyon (48 kHz, 26000 örnek içinde 520 noktaya indirgenmiş)
    const g2 = { x: P.x + 654, y: P.y + 54, w: P.w - 684, h: 94 };
    D.line(ctx, g2.x, g2.y + g2.h / 2, g2.x + g2.w, g2.y + g2.h / 2, { color: 'rgba(255,255,255,0.12)', lw: 1 });
    const corr = run.corr;
    ctx.save(); ctx.beginPath();
    for (let i = 0; i <= 520; i++) { const idx = Math.floor((i / 520) * (corr.length - 1)); const v = corr[idx] || 0; const xx = g2.x + (i / 520) * g2.w, yy = g2.y + g2.h / 2 - clamp(v, -0.5, 1) * (g2.h / 2 - 4); if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
    ctx.strokeStyle = COL.green; ctx.lineWidth = 2; ctx.shadowColor = COL.green; ctx.shadowBlur = 7; ctx.stroke(); ctx.restore();
    peaks.slice(0, 4).forEach((pk) => {
      const xx = g2.x + (pk.i / (corr.length - 1)) * g2.w, yy = g2.y + g2.h / 2 - clamp(pk.v, -0.5, 1) * (g2.h / 2 - 4);
      D.glowDot(ctx, xx, yy, 4.2, COL.amber, 10, 1);
      D.text(ctx, `tepe ${pk.v.toFixed(2)}`, Math.min(xx + 6, g2.x + g2.w - 52), yy - 8, { size: 9, family: 'mono', weight: 700, color: COL.amber });
    });
    D.text(ctx, 'normalize korelasyon (Sync A şablonu)', g2.x, g2.y - 6, { size: 9.6, family: 'mono', color: 'rgba(208,224,246,0.55)' });
    D.text(ctx, peaks.length ? `satır başları (48 kHz): ${peaks.slice(0, 2).map((p) => p.i).join(' , ')} örnek  →  ${peaks.slice(0, 2).map((p) => Math.round(p.i / (48000 / 4160))).join(' , ')} px` : 'Eşiği düşürün: tepe bulunamadı', P.x + 30, P.y + P.h - 30, { size: 10.6, family: 'mono', weight: 700, color: peaks.length ? COL.green : COL.coral });
    D.text(ctx, 'Sync A: 7 çevrim 1040 Hz (39 px) · satır 2080 px · 2 satır/sn', P.x + P.w - 30, P.y + P.h - 30, { size: 10.2, family: 'mono', color: 'rgba(208,224,246,0.6)', align: 'right' });

    // --- sol alt: çözülen görüntü ---
    const L = { x: 18, y: 234, w: 660, h: 274 };
    K.frame(ctx, L.x, L.y, L.w, L.h, { corners: COL.green });
    K.panelHead(ctx, L.x + 18, L.y + 26, 'ÇÖZÜLEN GÖRÜNTÜ — KANAL A | KANAL B (SENTETİK)', `${run.lines.length} satır × 2 kanal × 909 px`, COL.green);
    const ix = L.x + 22, iy = L.y + 58, iw = L.w - 44, ih = 150;
    roundRect(ctx, ix, iy, iw, ih, 10); ctx.fillStyle = '#04080f'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1; ctx.stroke();
    if (run.lines.length) {
      const cv = buildAptImage(run.lines);
      ctx.save(); ctx.imageSmoothingEnabled = true; ctx.drawImage(cv, 0, 0, cv.width, cv.height, ix + 4, iy + 4, iw - 8, ih - 8); ctx.restore();
      // ayırıcı
      D.line(ctx, ix + iw / 2, iy + 4, ix + iw / 2, iy + ih - 4, { color: 'rgba(255,255,255,0.3)', lw: 1 });
      const scanY = iy + 4 + ((t * 0.35) % 1) * (ih - 8);
      D.line(ctx, ix + 4, scanY, ix + iw - 4, scanY, { color: withAlpha(COL.amber, 0.8), lw: 1.6 });
    }
    D.text(ctx, 'SOL: Kanal A satırları', ix + 6, iy + ih + 20, { size: 9.8, family: 'mono', weight: 700, color: COL.cyan });
    D.text(ctx, 'SAĞ: Kanal B satırları', ix + iw / 2 + 8, iy + ih + 20, { size: 9.8, family: 'mono', weight: 700, color: COL.green });
    D.text(ctx, 'Bu kayıt ders için sentezlenmiştir (scripts/make-capture.mjs); gerçek yayından alıntı değildir.', L.x + 22, L.y + L.h - 14, { size: 9.8, family: 'body', color: 'rgba(208,224,246,0.55)' });

    // --- sağ alt: Sync detayları ---
    const R = { x: 692, y: 234, w: 570, h: 274 };
    K.frame(ctx, R.x, R.y, R.w, R.h, { corners: COL.cyan });
    K.panelHead(ctx, R.x + 18, R.y + 26, 'SATIR SENKRONU — SAYILAR', null, COL.cyan);
    const rows = [
      ['Örnek hızı', '48.000 S/s (karma)'],
      ['Piksel hızı', '4160 px/sn'],
      ['Satır uzunluğu', '2080 px = 0,5 sn'],
      ['Sync A', '1040 Hz · 7 çevrim · 39 px'],
      ['Sync B', '832 darbe/sn · 7 darbe · 39 px'],
      ['Kanal A / B', '909 px video + 45 px telemetri'],
      ['Korelasyon tepe', peaks.length ? peaks.slice(0, 2).map((p) => `${p.v.toFixed(2)} @ ${p.i}`).join(' · ') : 'yok'],
      ['Eşik', fmtNum(state.thr, 2)],
    ];
    rows.forEach(([l, v], i) => {
      const y = R.y + 54 + i * 25;
      D.text(ctx, l, R.x + 20, y, { size: 10.2, family: 'body', color: 'rgba(208,224,246,0.62)' });
      D.text(ctx, v, R.x + R.w - 20, y, { size: 10.2, family: 'mono', weight: 700, color: i >= 6 ? COL.amber : '#f4f8fd', align: 'right', maxWidth: 300 });
    });
    D.text(ctx, 'Yalnızca açık ve yasal yayınlar; APT kayıtları arşiv ve eğitim amaçlı incelenir.', R.x + 18, R.y + R.h - 14, { size: 9.6, family: 'body', color: 'rgba(94,230,168,0.8)' });

    ro('ro-sig', 'NOAA APT · sentetik kayıt');
    ro('ro-frame', `${run.lines.length} satır · 2080 px/satır`);
    ro('ro-type', peaks.length ? `Sync A · ${peaks.length} tepe` : 'Sync A bulunamadı');
    ro('ro-crc', peaks.length ? `${peaks[0].v.toFixed(2)} @ ${peaks[0].i}` : '—');
    ro('ro-extra', `${Math.round(peaks.length ? peaks[0].i / (48000 / 4160) : 0)} px satır başı`);
    ro('ro-rate', '48 kS/s IQ → 4160 px/sn');
    ro('ro-note', `eşik ${fmtNum(state.thr, 2)} · 2 satır çözüldü`);
  }

  function draw(t) {
    if (!capture) { drawEmpty(); return; }
    prepare(); labBg(ctx, COL.cyan, COL.violet);
    if (state.sig === 'adsb') drawAdsb(t); else drawApt(t);
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { if (destroyed) return; draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { destroyed = true; cancelAnimationFrame(raf); } };
}
