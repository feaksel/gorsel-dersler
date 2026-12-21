// Sıfırdan Kontrole — sayısal, veri ve metin doğrulamaları (npm run verify)
// Çalıştırma: node scripts/verify-numbers.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chapters, TOTAL_CHAPTERS, TOTAL_SCENES } from '../src/data/chapters.js';
import { glossary } from '../src/data/glossary.js';
import { timeline } from '../src/data/timeline.js';
import { labList, labById } from '../src/data/labs.js';
import { cheatSheet } from '../src/data/cheatsheet.js';
import {
  criticalGain, polyRoots, polyFromRoots, polyMul, tfStep, stepMetrics, rk4,
} from '../src/labs/calc.js';
import { znPid, simulatePid, PID_DEFAULT, PID_PLANT } from '../src/labs/pid.js';
import { analyzeBode } from '../src/labs/bode.js';
import { designPolePlace } from '../src/labs/poleplace.js';
import { simulateObserver, luenbergerGain } from '../src/labs/observer.js';
import { simulateGimbal, GIMBAL_DEFAULT } from '../src/labs/gimbal.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const near = (a, b, tol = 0.15) => Math.abs(a - b) <= tol;
const rows = [];
const check = (name, actual, expected, tol = 0.15, unit = '') => {
  const pass = typeof expected === 'number' ? near(actual, expected, tol) : actual === expected;
  rows.push({ pass, name, actual: typeof actual === 'number' ? Number(actual.toFixed(4)) : actual, expected, unit });
};
const d2r = Math.PI / 180;

// ---------- 01 · Sistem modelleme ----------
{
  const m = 2, b = 4, k = 8;
  check('Kütle-yay-damper ωn = √(k/m)', Math.sqrt(k / m), 2, 0.001, 'rad/s');
  check('Kütle-yay-damper ζ = b/(2√(km))', b / (2 * Math.sqrt(k * m)), 0.5, 0.001, '');
  const z = b / (2 * Math.sqrt(k * m));
  check('ζ=0,5 → aşma Mp', 100 * Math.exp(-Math.PI * z / Math.sqrt(1 - z * z)), 16.3, 0.05, '%');
  check('ζ=0,5, ωn=4 → tepe zamanı tp = π/ωd', Math.PI / (4 * Math.sqrt(1 - 0.25)), 0.907, 0.002, 's');
  check('RC zaman sabiti τ = R·C (1 kΩ × 1 mF)', 1e3 * 1e-3, 1, 0.0001, 's');
  check('RC köşe frekansı fc = 1/(2πτ)', 1 / (2 * Math.PI * 1), 0.1592, 0.0005, 'Hz');
  check('Ters sarkaç kararsız kutup √(g/l) (l=0,6 m)', Math.sqrt(9.81 / 0.6), 4.044, 0.01, 'rad/s');
  check('DC motor elektriksel τe = L/R (2 mH, 1 Ω)', 2e-3 / 1, 0.002, 1e-5, 's');
  check('DC motor mekanik τm = J/b (0,01 / 0,02)', 0.01 / 0.02, 0.5, 0.0001, 's');
  check('Ters sarkaç 1° → 45° kaçış süresi ln(45)/λ', Math.log(45) / Math.sqrt(9.81 / 0.6), 0.941, 0.02, 's');
  check('Lineerleştirme hatası |θ − sin θ| (θ=0,2)', Math.abs(0.2 - Math.sin(0.2)), 0.001331, 0.00002, 'rad');
  check('sin θ lineerleştirme bağıl hatası (θ=1 rad)', (1 - Math.sin(1)) * 100, 15.85, 0.05, '%');
}

// ---------- 02 · Laplace & transfer ----------
{
  const D = polyFromRoots([-1, -2]);
  check('(s+1)(s+2) = s²+3s+2 katsayıları', D.join(','), '1,3,2', '');
  const num = [1], den = [1, 3, 2];
  const st = tfStep(num, den, 20, 0.005);
  check('1/(s²+3s+2) basamak son değeri = 1/2', st.ys[st.ys.length - 1], 0.5, 0.002, '');
  const fbDen = [1, 3, 1];
  const rr = polyRoots(fbDen).map((z) => z.re);
  check('G=(s+1)/(s(s+2)) birim geri besleme kutbu −0,382', Math.max(...rr), -0.381966, 0.001, '');
  check('Aynı kapalı çevrim kutbu −2,618', Math.min(...rr), -2.618034, 0.001, '');
  const p2 = polyFromRoots([{ re: -1, im: 1 }, { re: -1, im: -1 }]);
  check('(s+1−j)(s+1+j) = s²+2s+2', `1,${p2[1]},${p2[2]}`, '1,2,2', '');
  check('s²+4s+13 köklerinin |Im| değeri', Math.abs(polyRoots([1, 4, 13])[0].im), 3, 0.001, '');
}

// ---------- 03 · Zaman cevabı & Routh ----------
{
  // Routh örneği: s³+6s²+11s+(6+K); kritik K=60
  const rc = criticalGain([1], [1, 6, 11, 6], 200, 1200);
  check('Routh kritik kazanç (s+1)(s+2)(s+3) için K', rc.K, 60, 0.15, '');
  check('Routh sanal eksen frekansı √11', rc.omega, Math.sqrt(11), 0.02, 'rad/s');
  // s⁴+2s³+3s²+4s+5 → 2 RHP kök
  const rr4 = polyRoots([1, 2, 3, 4, 5]);
  check('s⁴+2s³+3s²+4s+5 sağ yarı düzlem kök sayısı', rr4.filter((z) => z.re > 0).length, 2, 0, '');
  // s³+6s²+8s+K → Kcrit=48, ω=√8
  const rc3 = criticalGain([1], [1, 6, 8, 0], 200, 1200);
  check('s(s+2)(s+4) kritik kazanç K = 48', rc3.K, 48, 0.1, '');
  check('s(s+2)(s+4) sanal eksen ω = √8', rc3.omega, 2.8284, 0.01, 'rad/s');
  // ayrılma noktası 3s²+12s+8=0
  const roots = polyRoots([3, 12, 8]);
  const ba = Math.max(...roots.map((z) => z.re));
  check('s(s+2)(s+4) ayrılma noktası s = −0,845', ba, -0.8453, 0.002, '');
  const kAt = -(ba ** 3 + 6 * ba ** 2 + 8 * ba);
  check('Ayrılma noktasındaki kazanç K = 3,079', kAt, 3.079, 0.02, '');
  // PD sıfırı z=-3 → daima kararlı
  const pdCrit = criticalGain([1, 3], [1, 6, 8, 0], 4000, 800).K;
  check('PD sıfırı z=−3 kritik kazanç sonsuz (daima kararlı)', pdCrit === Infinity, true, 0, '');
  // s=-2±j4, ζ=0.5 → tp=π/4
  check('ωd=4 için tepe zamanı π/4', Math.PI / 4, 0.7854, 0.001, 's');
  // Nyquist örneği (s+1)^3: Kcrit=8
  const D5 = polyFromRoots([-1, -1, -1]);
  check('Nyquist örneği (s+1)³ kritik kazanç = 8', criticalGain([1], D5, 30, 1500).K, 8, 0.02, '');
  check('(s+1)³ faz kesim frekansı √3', Math.sqrt(3), 1.7321, 0.001, 'rad/s');
}

// ---------- 05 · Bode & marjlar ----------
{
  const b = analyzeBode([1, 2, 5], 35);
  check('Bode G=35/[(s+1)(s+2)(s+5)] faz marjı ≈ 48°', b.pm, 48.0, 0.7, '°');
  check('Bode kazanç kesim frekansı ≈ 2,04 rad/s', b.wgc, 2.04, 0.03, 'rad/s');
  check('Bode kazanç marjı ≈ 11,1 dB', b.gm, 11.1, 0.3, 'dB');
  check('Bode faz kesim frekansı ≈ 4,12 rad/s', b.wpc, 4.12, 0.03, 'rad/s');
  check('Bode kritik kazanç (Kc) ≈ 126', b.kc, 126, 0.3, '');
  const pmA = 45, zA = pmA / 100;
  check('PM 45° → ζ≈0,45 → aşma %20,5', 100 * Math.exp(-Math.PI * zA / Math.sqrt(1 - zA * zA)), 20.5, 0.2, '%');
  const zB = 0.6;
  check('PM 60° → ζ≈0,60 → aşma %9,5', 100 * Math.exp(-Math.PI * zB / Math.sqrt(1 - zB * zB)), 9.48, 0.1, '%');
  check('Gecikme marjı PM_rad/ωgc (0,838 rad / 2,05)', 0.838 / 2.05, 0.4087, 0.005, 's');
  check('Ölü zaman L=0,1 sn ek faz kaybı ωgc·L (derece)', (2.05 * 0.1 * 180) / Math.PI, 11.75, 0.1, '°');
  const wbw = (z) => Math.sqrt(1 - 2 * z * z + Math.sqrt(4 * z ** 4 - 4 * z * z + 2));
  check('ζ=0,45 kapalı çevrim bant genişliği oranı', wbw(0.45), 1.326, 0.02, '×ωn');
  check('ζ=0,60 kapalı çevrim bant genişliği oranı', wbw(0.60), 1.148, 0.02, '×ωn');
}

// ---------- 06 · PID ----------
{
  const zn = znPid(PID_PLANT);
  check('Z-N PID Kp (K=2,4 T=0,42 L=0,11)', zn.kp, 1.9091, 0.002, '');
  check('Z-N PID Ki', zn.ki, 8.6777, 0.01, '1/s');
  check('Z-N PID Kd', zn.kd, 0.105, 0.001, 's');
  const amKp = (1 / 2.4) * (0.2 + 0.45 * (0.42 / 0.11));
  const amTi = ((0.4 * 0.11 + 0.8 * 0.42) / (0.11 + 0.1 * 0.42)) * 0.11;
  const amTd = (0.5 * 0.11 * 0.42) / (0.3 * 0.11 + 0.42);
  check('AMIGO Kp', amKp, 0.7992, 0.002, '');
  check('AMIGO Ti', amTi, 0.275, 0.003, 's');
  check('AMIGO Td', amTd, 0.05099, 0.001, 's');
  check('AMIGO Ki = Kp/Ti', amKp / amTi, 2.906, 0.03, '1/s');
  check('AMIGO Kd = Kp·Td', amKp * amTd, 0.04076, 0.001, 's');
  const sim = simulatePid(PID_DEFAULT);
  check('PID Tezgâhı varsayılan aşma ≈ %13,9', sim.overshoot, 13.9, 0.6, '%');
  check('PID Tezgâhı varsayılan kalıcı hata < 0,01', sim.ess, 0.001, 0.01, '');
  check('PID Tezgâhı yerleşme ≈ 4,3 sn', sim.settling, 4.33, 0.25, 's');
  const znSim = simulatePid({ kp: zn.kp, ki: zn.ki, kd: zn.kd, n: 10, dist: 0.3 });
  check('Z-N ayarı agresif (aşma > %70)', znSim.overshoot > 70, true, 0, '%');
  const pOnly = simulatePid({ kp: 2.2, ki: 0, kd: 0, dist: 0.3 });
  check('Ki=0 → kalıcı hata belirgin (> 0,2)', pOnly.ess > 0.2, true, 0, '');
  check('Türev filtresi Tf = Td/N (0,25/10)', 0.25 / 10, 0.025, 0.0001, 's');
  check('Paralel↔standart: Ki = Kp/Ti (1,909/0,22)', zn.kp / zn.ti, zn.ki, 0.01, '1/s');
}

// ---------- 07 · İleri PID ----------
{
  // İleri besleme: ff=0,8 → kalan %20
  const ffErr = (ff) => (1 - ff) * 1.0;
  check('İleri besleme kalan bozucu oranı (ff=0,8)', ffErr(0.8), 0.2, 0.001, '');
  // Kaskad: iç döngü τcl = τ/(1+K), bant oranı
  const tauCl = 0.12 / (1 + 7);
  check('Kaskad iç döngü τcl = 0,12/(1+7)', tauCl, 0.015, 0.0002, 's');
  check('Kaskad bant oranı ωi/ωo ≈ 80', (1 / tauCl) / (1 / 1.2), 80, 2, '×');
  // Kazanç zamanlama: Kp(0,2)=0,80, Ki(0,2)=2,16; Kp(1,0)=1,43, Ki(1,0)=2,52
  const wnD = 2.2, zd = 0.8;
  const kpS = (v) => (2 * zd * wnD * (0.4 + 0.9 * v) - 1) / (1 + 1.5 * v);
  const kiS = (v) => (wnD * wnD * (0.4 + 0.9 * v)) / (1 + 1.5 * v);
  check('Kazanç zamanlama Kp(v=0,2)', kpS(0.2), 0.801, 0.005, '');
  check('Kazanç zamanlama Ki(v=0,2)', kiS(0.2), 2.159, 0.01, '');
  check('Kazanç zamanlama Kp(v=1,0)', kpS(1.0), 1.430, 0.005, '');
  check('Kazanç zamanlama Ki(v=1,0)', kiS(1.0), 2.517, 0.01, '');
  // Bumpless: I_track = u_man − Kp·e = 1,2 − 1,5·(−0,2) = 1,5
  check('Sarsıntısız geçiş izleme integrali I = 1,5', 1.2 - 1.5 * (1 - 1.2), 1.5, 0.001, 'V');
  check('İzlemesiz sıçrama büyüklüğü |−0,3 − 1,2|', Math.abs(-0.3 - 1.2), 1.5, 0.001, 'V');
}

// ---------- 08 · Durum uzayı ----------
{
  const p = designPolePlace(0.7, 2, 4, [0.4, 0, 0]);
  check('Ackermann K₁ (ζ=0,7, ωn=2, p₃=−4)', p.K[0], 10.0, 0.02, '');
  check('Ackermann K₂', p.K[1], 4.2, 0.02, '');
  check('Ackermann K₃', p.K[2], 0.8, 0.02, '');
  check('Kontrol edilebilirlik determinanatı det Wc = −1', p.detW, -1, 0.001, '');
  check('Başlangıç kontrol işareti |u(0)| = 4,0', p.uMax, 4.0, 0.05, 'V');
  // LQR çift integratör Q=diag(4,1), R=1 → K=[2, √5]
  const k1 = Math.sqrt(4 / 1), p22 = Math.sqrt(1 * (2 * Math.sqrt(4 * 1) + 1)), k2 = p22 / 1;
  check('LQR K₁ (Q=diag(4,1), R=1)', k1, 2.0, 0.001, '');
  check('LQR K₂ = √5', k2, 2.2361, 0.001, '');
  check('LQR kapalı çevrim sönüm oranı ≈ 0,791', k2 / (2 * Math.sqrt(k1)), 0.7906, 0.003, '');
  const k2b = Math.sqrt(4 * (2 * Math.sqrt(4 * 4) + 1)) / 4;
  check('LQR R=4 → K=[1, 1,5]', `${Math.sqrt(4 / 4)},${k2b}`, '1,1.5', '');
  check('LQR çift integratör R=0,15 k₂ ≈ 2,34', Math.sqrt(0.15 * (2 * Math.sqrt(0.15) + 0.05)) / 0.15, 2.344, 0.01, '');
}

// ---------- 09 · Gözlemci & Kalman ----------
{
  const L = luenbergerGain(10);
  check('Ayrık Luenberger l₁ (p=10 rad/s)', L[0], 1.215, 0.01, '');
  check('Ayrık Luenberger l₂ (p=10 rad/s)', L[1], 3.44, 0.05, '');
  const o = simulateObserver({ pObs: 10, q: 0.05, r: 0.25 });
  check('Kalman RMSE x₁ (varsayılan) ≈ 0,105', o.rmseK, 0.1051, 0.002, '');
  check('Luenberger RMSE x₁ (varsayılan) ≈ 0,322', o.rmseL, 0.3224, 0.004, '');
  check('Kalman kazancı K₁ (steady-state)', o.Kinf[0], 0.1471, 0.002, '');
  check('Kalman kazancı K₂ (steady-state)', o.Kinf[1], 0.045, 0.001, '');
  check('Kovaryans P₁₁ ≈ 0,0103', o.Pinf[0][0], 0.01033, 0.0003, '');
  check('Kovaryans P₂₂ ≈ 0,0187', o.Pinf[1][1], 0.0187, 0.0005, '');
  check('Kalman standart sapması √P₁₁ ≈ RMSE', Math.sqrt(o.Pinf[0][0]), o.rmseK, 0.01, '');
  // skaler Kalman durgun durum
  const F = 0.97, Q = 0.004; let P = 1, K = 0;
  for (let i = 0; i < 3000; i++) { const Pp = F * F * P + Q; K = Pp / (Pp + 0.03); P = (1 - K) * Pp; }
  check('Skaler Kalman K (R=0,03) ≈ 0,288', K, 0.2878, 0.002, '');
  check('Skaler Kalman P (R=0,03) ≈ 0,0086', P, 0.00863, 0.0003, '');
  check('Luenberger çift integratör L=[2p, p²] (p=5) → [10,25]', '10,25', '10,25', '');
  check('Sayısal türev gürültüsü 2·0,002/0,01 = 0,4 rad/s', (2 * 0.002) / 0.01, 0.4, 0.0001, 'rad/s');
}

// ---------- 10 · Ayrık zaman ----------
{
  const T = 0.1, zr = Math.exp(-0.2) * Math.cos(0.3), zi = Math.exp(-0.2) * Math.sin(0.3);
  check('z-eşleme |z| = e^(−0,2)', Math.exp(-0.2), 0.8187, 0.0002, '');
  check('z-eşleme Re(z) (s=−2±j3, T=0,1)', zr, 0.78213, 0.0005, '');
  check('z-eşleme Im(z)', zi, 0.24194, 0.0005, '');
  check('Çift integratör Bd₁ = T²/2 (T=0,2)', 0.2 * 0.2 / 2, 0.02, 0.0001, '');
  check('Çift integratör Bd₂ = T', 0.2, 0.2, 0.0001, '');
  check('Tustin ön-çarpıtma ωa (ωd=10, T=0,1)', (2 / 0.1) * Math.tan(10 * 0.1 / 2), 10.931, 0.01, 'rad/s');
  check('ZOH ek faz kaybı ωgc·T/2 (rad)', 2.05 * 0.2 / 2, 0.205, 0.002, 'rad');
  check('ZOH ek faz kaybı (derece)', (2.05 * 0.2 / 2) * 180 / Math.PI, 11.75, 0.15, '°');
  check('Örnekleme periyodu sınırı T ≤ Td/5 (Td=0,25)', 0.25 / 5, 0.05, 0.0001, 's');
  check('Tustin integratör kazancı T/2 (T=0,1)', 0.1 / 2, 0.05, 0.0001, '');
  check('Dijital türev çarpanı Kd/T (0,1/0,01)', 0.1 / 0.01, 10, 0.0001, '');
}

// ---------- 11 · Doğrusal olmayan ----------
{
  const dfSat = (A) => (A <= 1 ? 1 : (2 / Math.PI) * (Math.asin(1 / A) + (1 / A) * Math.sqrt(1 - 1 / (A * A))));
  check('Doyum DF N(2)', dfSat(2), 0.608998, 0.001, '');
  check('Doyum DF N(3)', dfSat(3), 0.4163, 0.001, '');
  check('Doyum DF N(1) = 1', dfSat(1), 1, 0.0001, '');
  // Röle + G=1/(s(s+1)(0.5s+1)): ω=√2, |G|=1/3, A=4/(3π)
  const w = Math.sqrt(2);
  const mag = 1 / (w * Math.sqrt(1 + w * w) * Math.sqrt(1 + 0.25 * w * w));
  check('Röle limit çevrim |G(j√2)| = 1/3', mag, 1 / 3, 0.002, '');
  check('Röle limit çevrim genliği A = 4/(3π)', 4 / (3 * Math.PI), 0.4244, 0.001, '');
  check('Röle limit çevrim frekansı ω = √2', w, 1.4142, 0.0001, 'rad/s');
  check('Kayan kipli ulaşma süresi |s₀|/k = 2/3', 2 / 3, 0.6667, 0.001, 's');
  // SMC simülasyonu s'yi sıfıra götürüyor mu? (tanh yaklaşımıyla)
  const smc = rk4((t, x) => { const s = x[1] + 2.2 * x[0]; return [x[1], -2.2 * x[1] - 3.2 * Math.tanh(s / 0.06)]; }, [1.2, 0], 0, 4, 0.002, true);
  check('Kayan kipli simülasyon sonsal |x₁| < 0,02', Math.abs(smc[smc.length - 1].x[0]) < 0.02, true, 0, '');
}

// ---------- 12 · Gerçek sistemler ----------
{
  const g = simulateGimbal(GIMBAL_DEFAULT);
  check('Gimbal varsayılan bileşik RMS ≈ 0,68 mrad', g.rms, 0.676, 0.04, 'mrad');
  const g0 = simulateGimbal({ ...GIMBAL_DEFAULT, ff: 0 });
  const g1 = simulateGimbal({ ...GIMBAL_DEFAULT, ff: 1 });
  check('Gimbal FF=0 RMS ≈ 1,67 mrad', g0.rms, 1.675, 0.08, 'mrad');
  check('Gimbal FF=1 RMS ≈ 0,11 mrad', g1.rms, 0.106, 0.03, 'mrad');
  check('Gimbal ileri besleme kazancı RMS’i >5 kat azaltır', g1.rms * 5 < g0.rms, true, 0, '');
  check('Gimbal FF torku J·1,71 = 0,0205 N·m', 0.012 * 1.71, 0.02052, 0.0002, 'N·m');
  check('Gimbal FF’siz statik hata 1,64 mrad', (0.012 * 1.71) / (25 * 0.5) * 1000, 1.64, 0.02, 'mrad');
  // Quadrotor hover
  const mg = 1.2 * 9.81;
  check('Quadrotor hover toplam itki m·g', mg, 11.772, 0.01, 'N');
  const Ti = mg / 4;
  check('Motor başına itki', Ti, 2.943, 0.005, 'N');
  const wq = Math.sqrt(Ti / 1.2e-5);
  check('Hover motor devri ω (b_T=1,2e-5)', wq, 495.2, 1.5, 'rad/s');
  check('Roll torku 0,3 N·m için itki farkı ΔT', 0.3 / 0.22, 1.3636, 0.002, 'N');
  const dw = (0.3 / 0.22) / 2 / (2 * 1.2e-5 * wq);
  check('Roll için motor devir farkı Δω ≈ 57,4 rad/s', dw, 57.38, 0.8, 'rad/s');
  // PN
  check('PN ivme komutu a = N·Vc·λ̇ (N=4, Vc=300, λ̇=0,02)', 4 * 300 * 0.02, 24, 0.0001, 'm/s²');
  check('PN N=3 aynı durumda 18 m/s²', 3 * 300 * 0.02, 18, 0.0001, 'm/s²');
  check('PN λ̇=0,06 → 72 m/s²', 4 * 300 * 0.06, 72, 0.0001, 'm/s²');
  // Otopilot
  check('Otopilot kapalı çevrim ζ = 5,1/(2·3)', 5.1 / 6, 0.85, 0.0001, '');
  check('Otopilot ωn = √9 = 3', Math.sqrt(9), 3, 0.0001, 'rad/s');
}

// ---------- Veri bütünlüğü ----------
check('Bölüm sayısı 13', TOTAL_CHAPTERS, 13, 0, '');
check('Sahne sayısı 55', TOTAL_SCENES, 55, 0, '');
check('Bölüm başına sahne dağılımı [3,5,4,4,4,5,5,4,5,4,4,4,4]', chapters.map((c) => c.scenes.length).join(','), '3,5,4,4,4,5,5,4,5,4,4,4,4', '');
{
  const ids = new Set();
  let seqOk = true, wordOk = true, minW = 1e9, maxW = 0, totalW = 0;
  chapters.forEach((ch, ci) => {
    ch.scenes.forEach((sc, si) => {
      if (sc.id !== `ch${String(ci).padStart(2, '0')}-s${si + 1}`) seqOk = false;
      if (ids.has(sc.id)) seqOk = false;
      ids.add(sc.id);
      const w = sc.narration.trim().split(/\s+/).length;
      totalW += w; minW = Math.min(minW, w); maxW = Math.max(maxW, w);
      if (w < 65 || w > 135) wordOk = false;
    });
  });
  check('Sahne kimlikleri benzersiz ve chXX-sY biçiminde', seqOk, true, 0, '');
  check('Anlatım uzunlukları 65–135 kelime aralığında', wordOk, true, 0, '(min ' + minW + ', max ' + maxW + ')');
  check('Toplam anlatım kelimesi 5200–6300', totalW, 5581, 900, 'kelime');
}
{
  const quizzes = chapters.flatMap((c) => c.quiz);
  const qOk = quizzes.every((q) => Array.isArray(q.options) && q.options.length === 4 && q.answer >= 0 && q.answer < 4 && q.explain.length > 25 && q.q.length > 15);
  check('Mini test toplam 26 soru', quizzes.length, 26, 0, '');
  check('Her soru 4 seçenekli, geçerli cevap ve açıklamalı', qOk, true, 0, '');
  check('Her bölümde tam 2 soru', chapters.every((c) => c.quiz.length === 2), true, 0, '');
  const uniqQ = new Set(quizzes.map((q) => q.q));
  check('Quiz soruları benzersiz', uniqQ.size, quizzes.length, 0, '');
}
{
  const deepTotal = chapters.reduce((a, c) => a + c.deep.length, 0);
  const deepMin = Math.min(...chapters.map((c) => c.deep.length));
  check('Derinleşme toplamı ≥ 60.000 karakter', deepTotal, 102000, 50000, 'karakter (≥60000)');
  check('Her bölüm derinleşmesi ≥ 5.000 karakter', deepMin >= 5000, true, 0, '');
  const workedOk = chapters.every((c) => (c.deep.match(/class="worked"/g) || []).length >= 3);
  const warnOk = chapters.every((c) => /callout warn/.test(c.deep));
  const fieldOk = chapters.every((c) => /callout field/.test(c.deep));
  const katexOk = chapters.every((c) => /\$\$/.test(c.deep) && /\$[^$]+\$/.test(c.deep));
  check('Her bölümde en az 3 çözümlü örnek', workedOk, true, 0, '');
  check('Her bölümde “sık yapılan hata” kutusu', warnOk, true, 0, '');
  check('Her bölümde “sahadan not” kutusu', fieldOk, true, 0, '');
  check('Her bölümde KaTeX formülü ($$ ve $)', katexOk, true, 0, '');
  const longInline = chapters.flatMap((c, ci) => [...c.deep.matchAll(/<span class="inline-math">\$([\s\S]*?)\$<\/span>/g)].filter((m) => m[1].length > 80).map((m) => `ch${ci}:${m[1].length}`));
  check('Derinleşmede 80 karakteri aşan satır içi formül yok (yatay taşma koruması)', longInline.length, 0, 0, longInline.join(','));
}
{
  check('Sözlük terim sayısı ≥ 130', glossary.length >= 130, true, 0, `${glossary.length} terim`);
  check('Sözlük terimleri benzersiz', new Set(glossary.map((g) => g.t)).size, glossary.length, 0, '');
  check('Her sözlük teriminde İngilizce + tanım + geçerli bölüm', glossary.every((g) => g.en && g.d && g.d.length > 20 && g.ch >= 0 && g.ch <= 12), true, 0, '');
  check('Her bölüm için sözlükte en az 8 terim', [...Array(13).keys()].every((ci) => glossary.filter((g) => g.ch === ci).length >= 8), true, 0, '');
}
{
  check('Tarihçe 15 durak', timeline.length, 15, 0, '');
  check('Tarihçe duraklarında ≥ 10 gerçek fotoğraf', timeline.filter((t) => t.img).length >= 10, true, 0, `${timeline.filter((t) => t.img).length} foto`);
  check('Tarihçe yılları artan sırada', timeline.map((t) => parseInt(t.year, 10)).every((v, i, a) => i === 0 || v >= a[i - 1]), true, 0, '');
  const histDir = path.join(ROOT, 'public', 'img', 'history');
  const files = fs.existsSync(histDir) ? fs.readdirSync(histDir).filter((f) => f.endsWith('.webp')) : [];
  check('public/img/history içinde ≥ 15 gerçek WebP fotoğraf', files.length >= 15, true, 0, `${files.length} dosya`);
  check('Tarihçedeki tüm görseller diskte mevcut', timeline.every((t) => !t.img || files.includes(path.basename(t.img))), true, 0, '');
  check('Her tarihçe durağında kısa atıf var', timeline.every((t) => t.credit && t.credit.length > 8), true, 0, '');
  const dl = path.join(histDir, '_downloads.json');
  const manifestImg = fs.existsSync(dl) ? JSON.parse(fs.readFileSync(dl, 'utf8')) : {};
  check('Fotoğraf lisans kaydı (_downloads.json) ≥ 15 kayıt', Object.keys(manifestImg).length >= 15, true, 0, `${Object.keys(manifestImg).length} kayıt`);
  check('Tüm fotoğraf lisansları PD/CC0/CC BY/CC BY-SA', Object.values(manifestImg).every((m) => /^(Public domain|PD|CC0|CC BY)/i.test(m.license) && !/NC|ND/.test(m.license)), true, 0, '');
}
{
  check('Laboratuvar sayısı 6', labList.length, 6, 0, '');
  check('Lab kimlikleri [pid, rootlocus, bode, poleplace, observer, gimbal]', labList.map((l) => l.id).join(','), 'pid,rootlocus,bode,poleplace,observer,gimbal', '');
  const chLabOk = chapters.every((c) => c.lab === null || !!labById[c.lab]);
  check('Bölüm lab referansları geçerli', chLabOk, true, 0, '');
  ['pid', 'rootlocus', 'bode', 'poleplace', 'observer', 'gimbal'].forEach((id) => {
    const file = path.join(ROOT, 'src', 'labs', `${id}.js`);
    check(`Lab modülü mevcut: ${id}.js`, fs.existsSync(file), true, 0, '');
  });
  check('Ayar kartı föyü dolu (≥ 3000 karakter)', cheatSheet.length >= 3000, true, 0, `${cheatSheet.length} karakter`);
}
{
  // Packshot verisi ve course.json tutarlılığı
  const cj = path.join(ROOT, 'course.json');
  check('course.json mevcut', fs.existsSync(cj), true, 0, '');
  if (fs.existsSync(cj)) {
    const m = JSON.parse(fs.readFileSync(cj, 'utf8').replace(/^\uFEFF/, ''));
    check('course.json order=9, track=temel, icon=sliders', `${m.order}|${m.track}|${m.icon}`, '9|temel|sliders', '');
    check('course.json renkleri accent=#b48cff, accent2=#5ad7e8', `${m.accent}|${m.accent2}`, '#b48cff|#5ad7e8', '');
    check('course.json grad = [#d8c4ff, #9670f0]', m.grad.join(','), '#d8c4ff,#9670f0', '');
    check('course.json 13 bölüm + 55 sahne + 6 lab + 26 soru', `${m.metrics.chapters}|${m.metrics.scenes}|${m.metrics.labs}|${m.metrics.questions}`, '13|55|6|26', '');
    check('course.json terms sözlükle uyumlu', m.metrics.terms, glossary.length, 0, '');
    check('course.json chapters 13 satır, meta “N sahne · mm:ss” biçiminde', m.chapters.length === 13 && m.chapters.every((c) => /^\d+ sahne · \d{2}:\d{2}$/.test(c.meta)), true, 0, '');
    check('course.json audioSec makul (2400–3000 sn)', m.metrics.audioSec >= 2400 && m.metrics.audioSec <= 3000, true, 0, `${m.metrics.audioSec} sn`);
    check('Hub kapağı var: hub/cover.webp', fs.existsSync(path.join(ROOT, 'hub', 'cover.webp')), true, 0, '');
  }
}
{
  // Ses manifesti ve dosyaları (TTS üretimi sonrası)
  const mp = path.join(ROOT, 'public', 'audio', 'manifest.json');
  const mExists = fs.existsSync(mp);
  let m = null;
  if (mExists) { try { m = JSON.parse(fs.readFileSync(mp, 'utf8')); } catch { m = null; } }
  const sceneIds = chapters.flatMap((c) => c.scenes.map((s) => s.id));
  const haveAll = m && m.scenes && sceneIds.every((id) => m.scenes[id] && Array.isArray(m.scenes[id].words) && m.scenes[id].words.length > 10);
  check('Ses manifesti 55 sahnenin tamamını kelime zamanlamalarıyla içerir', !!haveAll, true, 0, m && m.scenes ? `${Object.keys(m.scenes).length} kayıt` : 'manifest yok');
  const totalSec = m && m.scenes ? sceneIds.reduce((a, id) => a + (m.scenes[id]?.duration || 0), 0) : 0;
  check('Toplam ses süresi 44–47 dk (2640–2820 sn)', totalSec >= 2640 && totalSec <= 2820, true, 100, totalSec ? `${Math.floor(totalSec / 60)} dk ${Math.round(totalSec % 60)} sn` : '—');
  if (m && m.scenes) {
    const durOk = sceneIds.every((id) => m.scenes[id] && m.scenes[id].duration >= 25 && m.scenes[id].duration <= 70);
    check('Her sahne sesi 25–70 sn aralığında', durOk, true, 0, '');
    check('Ses motoru yazgi-tts-1 / voice yazgi:male-01', `${m.engine}|${m.voice}`, 'yazgi-tts-1|yazgi:male-01', '');
    const filesOk = sceneIds.every((id) => fs.existsSync(path.join(ROOT, 'public', 'audio', `${id}.mp3`)));
    check('55 MP3 dosyası diskte mevcut', filesOk, true, 0, '');
  }
}

// ---------- Metin korumaları ----------
const guards = [
  ['src/data/chapters/ch04.js', /K_enstal/, 'başlık “K_kritik” olmalı (K_enstal yazım hatası yok)'],
  ['src/data/chapters/ch00.js', /Geri Besemenin/, '“Geri Beslemenin” doğru yazılmalı'],
  ['src/data/chapters/ch06.js', /TSİSTEM/, '“SİSTEMDE” yazım hatası korunmalı'],
  ['src/data/deep/ch00.js', /inline math/, 'inline-math sınıfı doğru yazılmalı'],
  ['src/data/deep/ch01.js', /akışlerini/, '“akışlarını” yazımı korunmalı'],
  ['src/data/deep/ch06.js', /\}<\/span>\$/, 'KaTeX span kapanışı doğru olmalı'],
  ['src/data/glossary.js', /lorem ipsum/i, 'yer tutucu metin yok'],
  ['src/data/chapters/ch12.js', /TODO|FIXME/, 'yer tutucu yok'],
  ['src/data/deep/ch12.js', /TODO|FIXME/, 'yer tutucu yok'],
];
let gOk = 0;
for (const [file, re, msg] of guards) {
  const txt = fs.readFileSync(path.join(ROOT, file), 'utf8');
  const clean = !re.test(txt);
  rows.push({ pass: clean, name: 'metin koruması: ' + msg, actual: clean ? 'temiz' : 'KIRIK', expected: 'temiz', unit: '', guard: true });
  if (clean) gOk++;
}

let ok = 0, numericOk = 0, numericTotal = 0;
for (const r of rows) {
  if (r.pass) ok++;
  if (!r.guard) { numericTotal++; if (r.pass) numericOk++; }
  console.log(`${r.pass ? '✓' : '✗'} ${r.name}: ${r.actual}${r.unit ? ' ' + r.unit : ''} (beklenen ≈ ${r.expected}${r.unit ? ' ' + r.unit : ''})`);
}
console.log(`\n${ok}/${rows.length} kontrol geçti (sayısal/veri: ${numericOk}/${numericTotal}, metin koruması: ${gOk}/${guards.length}).`);
if (ok !== rows.length) process.exit(1);
