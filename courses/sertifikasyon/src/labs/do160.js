// Lab 04 — DO-160G Test Profil Seçici: uçak tipi + kurulum bölgesi → eğitim amaçlı çevre profili
import * as D from '../engine/draw.js';
import {
  labHeader, setupCanvas, labBg, ctlSeg, ctlToggle, readoutHtml, labTip, bindSeg, bindToggle, setRO,
} from './common.js';

const { clamp, lerp, withAlpha, TAU, mod } = D;
const ACC = '#d6c7a1', ACC2 = '#f6b64e', GOOD = '#6ee7a8', BAD = '#ff7a6b', BLUE = '#7fb8ff', VIO = '#b8a5ff';

const AIRCRAFT = [
  { v: 'transport', l: 'Nakliye uçağı', ceiling: 43000, band: 'D', power: '115 VAC 400 Hz + 28 VDC', pressurized: true },
  { v: 'regional', l: 'Bölgesel uçak', ceiling: 25000, band: 'B', power: '28 VDC', pressurized: false },
  { v: 'heli', l: 'Helikopter', ceiling: 20000, band: 'B', power: '28 VDC', pressurized: false },
  { v: 'bizjet', l: 'İş jeti', ceiling: 45000, band: 'D', power: '115 VAC 400 Hz + 28 VDC', pressurized: true },
  { v: 'uav', l: 'İHA (MALE)', ceiling: 35000, band: 'C', power: '28 VDC', pressurized: false },
];

const ZONES = [
  { v: 'bay', l: 'Basınçlı bölme', name: 'Basınçlı aviyonik bölme', band: 'A', digit: '1', sec5: 'C · 2 °C/dk', vibFixed: 'S · standart (raf/bölme)', vibHeli: 'U/U2 · helikopter', lightningExtra: 0, emi: 'L', special: [6, 10, 11, 15, 16, 17, 18, 19, 20, 21, 22, 25], note: 'Kabin basıncı 15.000 ft eşdeğerinin altına düşmez; sıcaklık kontrolü vardır.' },
  { v: 'cockpit', l: 'Kokpit / kabin', name: 'Kokpit / kabin (kısmen kontrollü)', band: 'A', digit: '2', sec5: 'B · 5 °C/dk', vibFixed: 'S · standart (panel)', vibHeli: 'U/U2 · helikopter', lightningExtra: 0, emi: 'M', special: [6, 7, 8, 10, 11, 15, 16, 17, 18, 19, 20, 21, 22, 25], note: 'Basınçlandırılmıştır; sıcaklık kısmen kontrol edilir, güneş yükü ve kokpit ergonomisi etkilidir.' },
  { v: 'belly', l: 'Basınçsız gövde', name: 'Basınçsız gövde / alt bölge', band: null, digit: '2', sec5: 'B · 5 °C/dk', vibFixed: 'S · standart (gövde)', vibHeli: 'U/U2 · helikopter', lightningExtra: 1, emi: 'M', special: [6, 7, 8, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 25], note: 'Uçağın azami irtifasına göre B/C/D bandı seçilir; sıcaklık kontrolsüzdür.' },
  { v: 'engine', l: 'Motor bölmesi', name: 'Motor bölmesi / pylon', band: null, digit: '3', sec5: 'B · 5 °C/dk', vibFixed: 'R · sağlam + motor bölgesi', vibHeli: 'U/U2 · helikopter', lightningExtra: 1, emi: 'H', special: [6, 7, 8, 9, 11, 12, 16, 17, 18, 19, 20, 21, 22, 24, 26], note: 'Yüksek sıcaklık, güçlü titreşim ve yanıcı sıvı/patlayıcı atmosfer riski; rakam 3 motor bölmesini belirtir.' },
  { v: 'external', l: 'Dış gövde/kanat', name: 'Dış gövde / kanat üzeri', band: null, digit: '4', sec5: 'A · 10 °C/dk', vibFixed: 'S · standart (zarf)', vibHeli: 'U/U2 · helikopter', lightningExtra: 2, emi: 'H', special: [6, 7, 8, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26], note: 'Dış ortam sıcaklığı ve hızına doğrudan maruzdur; rakam 4 üretici beyanı sıcaklığı gösterir.' },
];

const WAVEFORMS = {
  1: { 3: '100 V / 4 A', 4: '50 V / 10 A', '5A': '50 V / 50 A' },
  2: { 3: '250 V / 10 A', 4: '125 V / 25 A', '5A': '125 V / 125 A' },
  3: { 3: '600 V / 24 A', 4: '300 V / 60 A', '5A': '300 V / 300 A' },
  4: { 3: '1500 V / 60 A', 4: '750 V / 150 A', '5A': '750 V / 750 A' },
  5: { 3: '3200 V / 128 A', 4: '1600 V / 320 A', '5A': '1600 V / 1600 A' },
};

const ALL_SECTIONS = [
  [4, 'Sıcaklık/İrtifa'], [5, 'Sıc. değişimi'], [6, 'Nem'], [7, 'Şok/Çarpışma'], [8, 'Titreşim'], [9, 'Patlayıcı atm.'],
  [10, 'Su'], [11, 'Sıvılar'], [12, 'Kum/toz'], [13, 'Mantar'], [14, 'Tuzlu sis'], [15, 'Manyetik'], [16, 'Güç girişi'],
  [17, 'Gerilim darbesi'], [18, 'İletken AF'], [19, 'Endüklenen sinyal'], [20, 'RF duyarlılık'], [21, 'RF yayım'], [22, 'Yıldırım (end.)'],
  [23, 'Yıldırım (doğrudan)'], [24, 'Buzlanma'], [25, 'ESD'], [26, 'Yangın'],
];

export function render(root, meta) {
  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas" aria-label="DO-160G test profili seçici"></canvas></div>
    <div class="lab-controls">
      ${ctlSeg('s-ac', 'Uçak tipi', AIRCRAFT.map((a) => ({ v: a.v, l: a.l })), 'transport')}
      ${ctlSeg('s-zone', 'Kurulum bölgesi', ZONES.map((z) => ({ v: z.v, l: z.l })), 'bay')}
      ${ctlToggle('t-comp', 'Kompozit gövde', false, 'Yıldırım maruziyetini +1 seviye artırır (en çok 5)')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-cat', l: 'Bölüm 4 kategorisi' }, { id: 'ro-t5', l: 'Bölüm 5 sıcaklık değişimi' }, { id: 'ro-vib', l: 'Bölüm 8 titreşim' },
        { id: 'ro-pwr', l: 'Bölüm 16 güç' }, { id: 'ro-light', l: 'Bölüm 22 yıldırım' }, { id: 'ro-emi', l: 'Bölüm 21 RF yayım' },
        { id: 'ro-count', l: 'Uygulanabilir bölüm' }, { id: 'ro-alt', l: 'Azami irtifa' },
      ])}
    </div>
    ${labTip(meta)}`;

  const { ctx, prepare } = setupCanvas(root);
  const state = { ac: 'transport', zone: 'bay', comp: false };
  const getAc = () => AIRCRAFT.find((a) => a.v === state.ac);
  const getZone = () => ZONES.find((z) => z.v === state.zone);
  bindSeg(root, 's-ac', state, 'ac');
  bindSeg(root, 's-zone', state, 'zone');
  bindToggle(root, 't-comp', state, 'comp');

  function profile() {
    const A = getAc(), Z = getZone();
    const band = Z.band || A.band;
    const category = band + Z.digit;
    const vibration = state.ac === 'heli' ? Z.vibHeli : Z.vibFixed;
    const lightning = clamp(3 + Z.lightningExtra + (state.comp ? 1 : 0), 3, 5);
    const sections = [4, 5, ...Z.special.filter((s) => s !== 4 && s !== 5 && s !== 8), 8, 21];
    const uniq = [...new Set(sections)].sort((a, b) => a - b);
    const alt = Z.v === 'bay' || Z.v === 'cockpit' ? '15.000 ft (kabin eşdeğeri)' : `${A.ceiling.toLocaleString('tr-TR')} ft`;
    return { A, Z, band, category, vibration, lightning, sections: uniq, alt, wf: WAVEFORMS[lightning] };
  }

  const roCache = {};
  const ro = (id, text) => { if (roCache[id] !== text) { roCache[id] = text; setRO(root, id, text); } };

  function draw(t) {
    prepare();
    labBg(ctx, ACC, ACC2);
    const Q = profile();
    ro('ro-cat', Q.category);
    ro('ro-t5', Q.Z.sec5);
    ro('ro-vib', Q.vibration);
    ro('ro-pwr', Q.A.power);
    ro('ro-light', `Seviye ${Q.lightning} (pin enj.)`);
    ro('ro-emi', `Sınıf ${Q.Z.emi}`);
    ro('ro-count', `${Q.sections.length} bölüm`);
    ro('ro-alt', Q.alt);

    // ---------- Sol panel: uçak kesiti ve bölge vurgusu ----------
    const P = { x: 26, y: 20, w: 742, h: 480 };
    D.panel(ctx, P.x, P.y, P.w, P.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 17 });
    D.text(ctx, 'KURULUM BÖLGESİ VE ÇEVRESEL ZORLAMALAR', P.x + 18, P.y + 28, { size: 11.3, family: 'mono', weight: 600, color: ACC2, ls: 1.25 });
    D.tag(ctx, P.x + P.w - 18, P.y + 26, 'EĞİTİM AMAÇLI ÖN DEĞERLENDİRME', { color: 'rgba(226,235,248,0.72)', bg: 'rgba(255,255,255,0.05)', border: 'rgba(255,255,255,0.12)', size: 10, align: 'right', upper: true, ls: 0.45 });

    // Uçak gövdesi (yan görünüm)
    const ax = 128, ay = 252, aw = 520, ah = 128;
    // dış ışık/arkalar
    const halo = ctx.createRadialGradient(ax + aw / 2, ay + ah / 2, 10, ax + aw / 2, ay + ah / 2, 300);
    halo.addColorStop(0, withAlpha(ACC2, 0.09)); halo.addColorStop(1, withAlpha(ACC2, 0));
    ctx.fillStyle = halo; ctx.fillRect(40, 80, 712, 340);

    // gövde silueti
    ctx.save();
    ctx.fillStyle = 'rgba(16,26,44,0.92)';
    ctx.strokeStyle = withAlpha(ACC, 0.55);
    ctx.lineWidth = 2.2;
    // gövde yolu
    ctx.beginPath();
    ctx.moveTo(ax + 46, ay + 28);
    ctx.bezierCurveTo(ax + 120, ay - 12, ax + 360, ay - 14, ax + 476, ay + 6); // üst
    ctx.bezierCurveTo(ax + 536, ay + 18, ax + 552, ay + 48, ax + 536, ay + 68);
    ctx.bezierCurveTo(ax + 420, ay + 98, ax + 180, ay + 102, ax + 72, ay + 78);
    ctx.bezierCurveTo(ax + 38, ay + 66, ax + 26, ay + 40, ax + 46, ay + 28);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // kanat ve kuyruk
    ctx.beginPath();
    ctx.moveTo(ax + 190, ay + 86); ctx.lineTo(ax + 320, ay + 86); ctx.lineTo(ax + 250, ay + 138); ctx.lineTo(ax + 190, ay + 118); ctx.closePath();
    ctx.fillStyle = 'rgba(18,30,50,0.95)'; ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(ax + 452, ay + 22); ctx.lineTo(ax + 496, ay - 34); ctx.lineTo(ax + 520, ay - 34); ctx.lineTo(ax + 512, ay + 26); ctx.closePath();
    ctx.fillStyle = 'rgba(18,30,50,0.95)'; ctx.fill(); ctx.stroke();
    // motor
    ctx.roundRect(ax + 330, ay + 108, 92, 34, 14); ctx.fillStyle = 'rgba(20,32,52,0.96)'; ctx.fill(); ctx.stroke();
    ctx.restore();

    // Bölge vurguları (tıklanabilir değil, seçime göre parlar)
    const zonesDraw = {
      cockpit: { x: ax + 468, y: ay + 16, w: 74, h: 58, label: 'KOKPİT' },
      bay: { x: ax + 250, y: ay + 18, w: 170, h: 54, label: 'AVİYONİK BÖLME' },
      belly: { x: ax + 200, y: ay + 74, w: 230, h: 34, label: 'BASINÇSIZ GÖVDE' },
      engine: { x: ax + 330, y: ay + 106, w: 94, h: 38, label: 'MOTOR / PYLON' },
      external: { x: ax + 186, y: ay + 92, w: 140, h: 52, label: 'DIŞ / KANAT' },
    };
    Object.entries(zonesDraw).forEach(([key, r]) => {
      const sel = key === state.zone;
      const pulse = sel ? 0.65 + 0.35 * Math.sin(t * 2.6) : 0.25;
      ctx.save();
      ctx.fillStyle = sel ? withAlpha(ACC2, 0.22 + 0.12 * pulse) : 'rgba(255,255,255,0.04)';
      ctx.strokeStyle = sel ? withAlpha(ACC2, 0.95) : 'rgba(255,255,255,0.16)';
      ctx.lineWidth = sel ? 2.4 : 1.2;
      D.roundRect(ctx, r.x, r.y, r.w, r.h, 10); ctx.fill(); ctx.stroke();
      ctx.restore();
      if (sel) {
        D.tag(ctx, r.x + r.w / 2, r.y - 16, r.label, { color: '#08101a', bg: ACC2, size: 10.2, align: 'center', weight: 700, upper: true, ls: 0.5 });
      }
    });

    // Çevresel zorlama görselleri: sıcaklık eğrisi, titreşim dalgası, yıldırım
    // termometre / sıcaklık dalgası (sol üst)
    D.text(ctx, 'SICAKLIK PROFİLİ', 54, 110, { size: 9.6, family: 'mono', weight: 600, color: withAlpha(BLUE, 0.85), ls: 0.9 });
    const tempFn = (u) => 0.5 + 0.38 * Math.sin(TAU * 1.1 * u - t * 0.55) + 0.08 * Math.sin(TAU * 4.3 * u + t * 1.2);
    D.plot(ctx, tempFn, { x: 54, y: 150, w: 180, amp: 30, color: BLUE, lw: 2.2, samples: 120, glow: 8 });
    D.line(ctx, 54, 150, 234, 150, { color: 'rgba(255,255,255,0.1)', lw: 1 });
    D.text(ctx, Q.category, 234, 190, { size: 12, family: 'mono', weight: 700, color: BLUE, align: 'right' });

    // titreşim dalgası (sol alt)
    D.text(ctx, 'TİTREŞİM (RMS)', 54, 416, { size: 9.6, family: 'mono', weight: 600, color: withAlpha(VIO, 0.88), ls: 0.9 });
    const vibAmp = state.zone === 'engine' ? 26 : state.ac === 'heli' ? 22 : 12;
    const vibFn = (u, tt) => Math.sin(TAU * 13 * u + t * 9) * (0.35 + 0.65 * Math.abs(Math.sin(TAU * 1.7 * u + t * 0.7))) * 0.9;
    D.plot(ctx, vibFn, { x: 54, y: 452, w: 180, amp: vibAmp, color: VIO, lw: 1.9, samples: 160, glow: 6 });
    D.line(ctx, 54, 452, 234, 452, { color: 'rgba(255,255,255,0.1)', lw: 1 });

    // sağ üst: yıldırım (bölge dış/kompozit ise daha parlak)
    const lx = 660, ly = 92;
    const lvl = Q.lightning;
    for (let k = 0; k < 3; k++) {
      const ph = mod(t * 0.55 + k * 0.33, 1);
      const a = (1 - ph) * (0.25 + 0.17 * (lvl - 2));
      ctx.save();
      ctx.strokeStyle = withAlpha(ACC2, a); ctx.lineWidth = 2.2; ctx.lineJoin = 'round';
      ctx.beginPath();
      let x = lx + 10 + k * 12, y = ly + 18;
      ctx.moveTo(x, y);
      for (let s = 1; s <= 5; s++) {
        x += (s % 2 ? -1 : 1) * (8 + 4 * Math.sin(k + s)) + 5;
        y += 15;
        ctx.lineTo(x, y);
      }
      ctx.stroke(); ctx.restore();
    }
    const g = ctx.createLinearGradient(0, 90, 0, 190);
    g.addColorStop(0, withAlpha(ACC2, 0.0)); g.addColorStop(1, withAlpha(ACC2, 0.14));
    D.circle(ctx, lx + 22, ly + 42, 46 + 3 * Math.sin(t * 2), { fill: withAlpha(ACC2, 0.05 + 0.035 * (lvl - 3)), stroke: withAlpha(ACC2, 0.25) });
    D.text(ctx, `SEVİYE ${lvl}`, lx + 22, ly + 44, { size: 16, family: 'display', weight: 700, color: ACC2, align: 'center' });
    D.text(ctx, 'yıldırım', lx + 22, ly + 62, { size: 9, family: 'mono', color: 'rgba(214,228,247,0.58)', align: 'center' });

    // alt bilgi şeridi (uçak altında)
    const infoY = 414;
    D.panel(ctx, 250, infoY, 500, 68, { fill: 'rgba(255,255,255,0.028)', stroke: 'rgba(255,255,255,0.075)', r: 12 });
    D.text(ctx, 'BÖLGE NOTU', 264, infoY + 18, { size: 9.4, family: 'mono', weight: 600, color: ACC2, ls: 0.8 });
    D.paragraph(ctx, Q.Z.note, 264, infoY + 34, 470, { size: 11.4, color: 'rgba(220,232,248,0.78)', lh: 1.38, maxLines: 2 });

    // ---------- Sağ panel: profil kartı ----------
    const R = { x: 788, y: 20, w: 466, h: 480 };
    D.panel(ctx, R.x, R.y, R.w, R.h, { fill: 'rgba(5,10,20,0.62)', stroke: 'rgba(255,255,255,0.09)', r: 17 });
    D.text(ctx, 'ÖNERİLEN TEST PROFİLİ', R.x + 20, R.y + 28, { size: 11.3, family: 'mono', weight: 600, color: ACC2, ls: 1.2 });
    // kategori rozeti
    D.panel(ctx, R.x + 20, R.y + 46, 140, 96, { fill: withAlpha(ACC2, 0.1), stroke: withAlpha(ACC2, 0.45), r: 14 });
    D.text(ctx, 'BÖLÜM 4', R.x + 30, R.y + 68, { size: 9.6, family: 'mono', weight: 600, color: withAlpha(ACC2, 0.85), ls: 1 });
    D.text(ctx, Q.category, R.x + 30, R.y + 116, { size: 46, family: 'display', weight: 700, color: '#fff' });
    D.text(ctx, 'sıcaklık + irtifa', R.x + 30, R.y + 134, { size: 9.6, family: 'mono', color: 'rgba(208,224,246,0.56)' });

    // sağ bilgi listesi
    const rows = [
      ['Uçak', `${Q.A.l} · ${Q.A.ceiling.toLocaleString('tr-TR')} ft`],
      ['Bölge', Q.Z.name],
      ['Bölüm 5', Q.Z.sec5],
      ['Bölüm 8', Q.vibration],
      ['Bölüm 16', Q.A.power],
      ['Bölüm 21', `Yayım sınıfı ${Q.Z.emi}`],
    ];
    rows.forEach(([k, v], i) => {
      const y = R.y + 168 + i * 27;
      D.text(ctx, k, R.x + 22, y, { size: 10.6, family: 'mono', color: 'rgba(206,222,244,0.56)' });
      D.text(ctx, v, R.x + R.w - 22, y, { size: 11.2, family: 'body', weight: 600, color: '#eef5fd', align: 'right', maxWidth: 300 });
    });

    // yıldırım kutusu (iki satır)
    const ly2 = R.y + 336;
    D.panel(ctx, R.x + 20, ly2, R.w - 40, 70, { fill: withAlpha(ACC2, 0.07), stroke: withAlpha(ACC2, 0.3), r: 11 });
    D.text(ctx, `BÖLÜM 22 · PİN ENJEKSİYONU SEVİYE ${Q.lightning}`, R.x + 32, ly2 + 20, { size: 9.6, family: 'mono', weight: 700, color: ACC2, ls: 0.5 });
    D.text(ctx, `Dalga 3: ${Q.wf[3]}   ·   Dalga 4: ${Q.wf[4]}`, R.x + 32, ly2 + 40, { size: 10.6, family: 'mono', weight: 600, color: '#f0f6fd' });
    D.text(ctx, `Dalga 5A: ${Q.wf['5A']}   ·   5B benzer`, R.x + 32, ly2 + 56, { size: 10.6, family: 'mono', weight: 600, color: 'rgba(240,246,253,0.84)' });

    // bölüm çipleri
    D.text(ctx, `UYGULANABİLİR BÖLÜMLER (${Q.sections.length})`, R.x + 20, R.y + 432, { size: 9.4, family: 'mono', weight: 600, color: 'rgba(208,224,246,0.58)', ls: 0.8 });
    Q.sections.slice(0, 12).forEach((s, i) => {
      const cxp = R.x + 22 + (i % 12) * 35;
      D.tag(ctx, cxp, R.y + 450, String(s), { color: '#08101a', bg: withAlpha(Q.sections.includes(s) ? ACC2 : 'rgba(255,255,255,0.1)', 0.95), size: 9.4, padX: 5.5, padY: 3.2, r: 5, weight: 700 });
    });
    if (Q.sections.length > 12) {
      D.text(ctx, `+${Q.sections.length - 12} bölüm (4–26 arası) · kesin kapsam ekipman şartnamesinde belirlenir`, R.x + 20, R.y + 470, { size: 8.4, family: 'mono', color: 'rgba(206,222,244,0.46)' });
    }
  }

  let raf = 0; const t0 = performance.now();
  const loop = (now) => { draw((now - t0) / 1000); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { destroy() { cancelAnimationFrame(raf); } };
}
