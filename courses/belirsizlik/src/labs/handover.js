// Lab 05 — Devir-Teslim (Handover) & 3σ Kilitlenme Simülatörü (ch09)
import * as D from '../engine/draw.js';
import {
  LW, LH, labHeader, setupCanvas, labBg, ctlSlider, ctlToggle, readoutHtml, labTip,
  bindRange, bindToggle, setRO, fmtNum, fmtSigned,
} from './common.js';
import { drawEllipse } from '../chapters/helpers.js';

const { withAlpha, clamp } = D;

export function render(root, meta) {
  const state = {
    rGoKm: 9.0,
    radarSig: 75,
    insRate: 0.9,
    flightSec: 60,
    tau: 0.6,
    fovHalfDeg: 2.5,
    commonCancel: false,
  };

  root.innerHTML = `
    ${labHeader(meta)}
    <div class="lab-stage"><canvas id="lab-canvas"></canvas></div>
    <div class="lab-controls">
      ${ctlSlider('h-rgo', 'Kalan Menzil (R_kalan)', 2.5, 18.0, 0.5, state.rGoKm, (v) => `${fmtNum(v, 1)} km`)}
      ${ctlSlider('h-rad', 'Dış Radar İz Hatası (1σ)', 15, 150, 5, state.radarSig, (v) => `${fmtNum(v, 0)} m`)}
      ${ctlSlider('h-ins', 'INS Sürüklenme Oranı', 0.2, 2.5, 0.1, state.insRate, (v) => `${fmtNum(v, 1)} m/s`)}
      ${ctlSlider('h-t', 'Orta Safha Uçuş Süresi', 10, 140, 5, state.flightSec, (v) => `${fmtNum(v, 0)} s`)}
      ${ctlSlider('h-tau', 'Veri Bağı Gecikmesi (τ)', 0.1, 2.5, 0.1, state.tau, (v) => `${fmtNum(v, 1)} s`)}
      ${ctlSlider('h-fov', 'Arayıcı Yarı Görüş Açısı (FOV/2)', 1.0, 5.0, 0.1, state.fovHalfDeg, (v) => `±${fmtNum(v, 1)}°`)}
      ${ctlToggle('h-cancel', 'Öz-Platform Takibi / Ortak Hata İptali', state.commonCancel, 'Aynı sensörle izleme: ρ = +0,75 ortak mod iptali')}
    </div>
    <div class="lab-readouts">
      ${readoutHtml([
        { id: 'ro-rel', l: 'Göreli Çapraz 1σ (Metre)' },
        { id: 'ro-s3deg', l: 'Odak Düzlemi 3σ Yarıçapı', big: true },
        { id: 'ro-margin', l: 'Kilitlenme Marjı (FOV/2 − 3σ)' },
        { id: 'ro-plock', l: 'Analitik Kilitlenme Olasılığı P_lock', big: true },
      ])}
    </div>
    ${labTip(meta)}
  `;

  const { ctx, prepare } = setupCanvas(root);

  function draw() {
    prepare();
    labBg(ctx, '#f472b6', '#38bdf8');

    const { rGoKm, radarSig, insRate, flightSec, tau, fovHalfDeg, commonCancel } = state;
    const sigIns = insRate * flightSec;
    const sigLat = Math.hypot(6 * tau, 0.5 * 14.7 * tau * tau); // 6 m/s hız + 1.5g manevra payı
    const sigAttDeg = 0.18; // Sabit platform tutum + montaj hizalama (1σ)

    // Ortak hata iptali (radar + öz-platform aynı sensörle izlendiğinde ortak radar payı ve INS sürüklenmesi ciddi oranda iptal olur)
    const rhoCommon = commonCancel ? 0.75 : 0.0;
    const effRadarVar = radarSig * radarSig * (1 - 0.55 * rhoCommon);
    const effInsVar = commonCancel ? (sigIns * 0.45) ** 2 : sigIns * sigIns;
    const sigCrossM = Math.sqrt(effRadarVar + effInsVar + sigLat * sigLat);

    // Odak düzlemine izdüşüm (derece)
    const sigPosDeg = (sigCrossM / (rGoKm * 1000)) * (180 / Math.PI);
    const sigAzDeg = Math.hypot(sigPosDeg, sigAttDeg);
    const sigElDeg = Math.hypot(sigPosDeg * 0.82, sigAttDeg);
    const s3Az = 3 * sigAzDeg;
    const margin = fovHalfDeg - s3Az;

    // 2B analitik kilitlenme olasılığı (efektif ortalama σ_eq üzerinden kapalı Rayleigh)
    const sigEq = Math.sqrt(0.5 * (sigAzDeg * sigAzDeg + sigElDeg * sigElDeg));
    const pLock = (1 - Math.exp(-(fovHalfDeg * fovHalfDeg) / (2 * sigEq * sigEq))) * 100;

    // Sol: Odak Düzlemi (Yanca ° × Yükseliş °) — FOV çemberi vs 1σ/2σ/3σ elipsi
    D.panel(ctx, 28, 24, 620, 472, { fill: 'rgba(6,11,22,0.86)', stroke: 'rgba(244,114,182,0.34)', r: 16 });
    D.text(ctx, 'ARAYICI ODAK DÜZLEMİ (YANCA ° × YÜKSELİŞ °)', 52, 54, { size: 12, family: 'mono', weight: 700, color: '#f472b6' });

    const cx = 338, cy = 272;
    const maxDeg = Math.max(4.5, fovHalfDeg * 1.35, s3Az * 1.15);
    const pxDeg = 188 / maxDeg;

    // Derece halkaları
    [1, 2, 3, 4].forEach((d) => {
      if (d * pxDeg < 192) {
        D.circle(ctx, cx, cy, d * pxDeg, { stroke: 'rgba(255,255,255,0.09)', lw: 1 });
        D.text(ctx, `${d}°`, cx + d * pxDeg + 4, cy - 4, { size: 10, family: 'mono', color: 'rgba(205,222,244,0.45)' });
      }
    });
    D.line(ctx, cx - 195, cy, cx + 195, cy, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });
    D.line(ctx, cx, cy - 195, cx, cy + 195, { color: 'rgba(255,255,255,0.16)', lw: 1.2 });

    // FOV çemberi
    D.circle(ctx, cx, cy, fovHalfDeg * pxDeg, { fill: 'rgba(56,189,248,0.08)', stroke: '#38bdf8', lw: 2.8, dash: [7, 5] });
    D.text(ctx, `FOV ±${fmtNum(fovHalfDeg, 1)}°`, cx, cy - fovHalfDeg * pxDeg - 10, { size: 11.5, family: 'mono', weight: 700, color: '#38bdf8', align: 'center' });

    // 3σ, 2σ, 1σ odak düzlemi elipsleri
    const ok = margin >= 0;
    const eCol = ok ? '#34d399' : '#fb7185';
    drawEllipse(ctx, cx, cy, s3Az * pxDeg, 3 * sigElDeg * pxDeg, 0.14, { stroke: eCol, fill: withAlpha(eCol, 0.18), lw: 3, glow: 14 });
    drawEllipse(ctx, cx, cy, 2 * sigAzDeg * pxDeg, 2 * sigElDeg * pxDeg, 0.14, { stroke: '#f59e0b', lw: 1.8, dash: [4, 4] });
    drawEllipse(ctx, cx, cy, sigAzDeg * pxDeg, sigElDeg * pxDeg, 0.14, { stroke: '#ffffff', lw: 1.6 });
    D.glowDot(ctx, cx, cy, 4.5, '#ffffff', 12, 1);

    D.tag(ctx, 52, 466, ok ? `KİLİT MARJI POZİTİF (+${fmtNum(margin, 2)}°) · 3σ FOV İÇİNDE ✓` : `FOV TAŞMASI (${fmtNum(margin, 2)}°) · 3σ KONİ DIŞINA ÇIKIYOR!`, {
      color: '#07101a', bg: eCol, size: 11.5, weight: 700,
    });

    // Sağ: Bütçe kırılımı ve R_kalan boyunca P_lock eğrisi
    D.panel(ctx, 672, 24, 580, 472, { fill: 'rgba(6,11,22,0.86)', stroke: 'rgba(56,189,248,0.3)', r: 16 });
    D.text(ctx, commonCancel ? 'ORTAK HATA İPTALİ AÇIK (ρ = +0,75)' : 'BAĞIMSIZ RADAR + INS BÜTÇESİ (ρ = 0)', 696, 54, { size: 12, family: 'mono', weight: 700, color: commonCancel ? '#34d399' : '#f59e0b' });

    // Bileşen çubukları
    const rows = [
      ['Etkin Radar Payı', Math.sqrt(effRadarVar), '#38bdf8'],
      ['Etkin INS Sürüklenmesi', Math.sqrt(effInsVar), '#a78bfa'],
      ['Veri Yaşı + Manevra', sigLat, '#f59e0b'],
    ];
    const maxM = Math.max(120, sigCrossM * 1.1);
    rows.forEach(([lbl, m, col], i) => {
      const y = 90 + i * 52;
      D.text(ctx, lbl, 696, y, { size: 12, family: 'mono', color: '#e2ecfb' });
      D.text(ctx, `${fmtNum(m, 1)} m`, 1228, y, { size: 12, family: 'mono', weight: 700, color: col, align: 'right' });
      D.roundRect(ctx, 696, y + 8, 532, 14, 6); ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.fill();
      D.roundRect(ctx, 696, y + 8, Math.max(6, 532 * clamp(m / maxM, 0, 1)), 14, 6); ctx.fillStyle = col; ctx.fill();
    });

    // Alt grafik: R_kalan (2.5 → 18 km) boyunca P_lock eğrisi
    D.text(ctx, 'R_kalan (km) MESAFESİNE GÖRE KİLİTLENME OLASILIĞI P_lock (%)', 696, 270, { size: 11.2, family: 'mono', weight: 700, color: '#38bdf8' });
    const gx = 744, gy = 292, gw = 474, gh = 152;
    D.axes(ctx, gx, gy, gw, gh, {
      xLabel: '', yLabel: '', gridX: 4, gridY: 3,
      xTicks: [{ p: 0, l: '2,5 km' }, { p: 0.33, l: '7,7 km' }, { p: 0.67, l: '12,8 km' }, { p: 1, l: '18 km' }],
      yTicks: [{ p: 0.5, l: '%50' }, { p: 1, l: '%100' }],
    });
    const xs = [], ys = [];
    for (let i = 0; i <= 60; i++) {
      const rk = 2.5 + (i / 60) * 15.5;
      const spd = (sigCrossM / (rk * 1000)) * (180 / Math.PI);
      const sa = Math.hypot(spd, sigAttDeg), se = Math.hypot(spd * 0.82, sigAttDeg);
      const seq = Math.sqrt(0.5 * (sa * sa + se * se));
      xs.push(rk);
      ys.push((1 - Math.exp(-(fovHalfDeg * fovHalfDeg) / (2 * seq * seq))) * 100);
    }
    const lc = D.lineChart(ctx, gx, gy, gw, gh, xs, ys, { xMin: 2.5, xMax: 18, yMin: 0, yMax: 102, color: eCol, lw: 3, glow: 10 });
    D.glowDot(ctx, lc.px(rGoKm), lc.py(pLock), 6.5, '#ffffff', 16, 1);

    setRO(root, 'ro-rel', `${fmtNum(sigCrossM, 1)} m`);
    setRO(root, 'ro-s3deg', `${fmtNum(s3Az, 2)}°`);
    setRO(root, 'ro-margin', `${fmtSigned(margin, 2)}°`);
    setRO(root, 'ro-plock', `%${fmtNum(pLock, 2)}`);
  }

  bindRange(root, 'h-rgo', state, 'rGoKm', (v) => `${fmtNum(v, 1)} km`, draw);
  bindRange(root, 'h-rad', state, 'radarSig', (v) => `${fmtNum(v, 0)} m`, draw);
  bindRange(root, 'h-ins', state, 'insRate', (v) => `${fmtNum(v, 1)} m/s`, draw);
  bindRange(root, 'h-t', state, 'flightSec', (v) => `${fmtNum(v, 0)} s`, draw);
  bindRange(root, 'h-tau', state, 'tau', (v) => `${fmtNum(v, 1)} s`, draw);
  bindRange(root, 'h-fov', state, 'fovHalfDeg', (v) => `±${fmtNum(v, 1)}°`, draw);
  bindToggle(root, 'h-cancel', state, 'commonCancel', draw);

  draw();
  return { destroy() {} };
}
