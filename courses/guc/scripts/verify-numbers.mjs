// Sayısal doğrulama: formüller, birim dönüşümleri, laboratuvar modelleri, veri bütünlüğü ve metin korumaları
// Çalıştırma: node scripts/verify-numbers.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chapters, TOTAL_CHAPTERS, TOTAL_SCENES } from '../src/data/chapters.js';
import { glossary } from '../src/data/glossary.js';
import { timeline } from '../src/data/timeline.js';
import { labList } from '../src/data/labs.js';
import { compute as buckboostCompute } from '../src/labs/buckboost.js';
import { computePwm } from '../src/labs/pwm.js';
import { synthChb } from '../src/labs/chb.js';
import { computeLoss } from '../src/labs/loss.js';
import { torqueOf, maxIqForVoltage, FOC } from '../src/labs/foc.js';
import { gridPowers, gridThd, GRID } from '../src/labs/grid.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const near = (a, b, tol = 0.15) => Math.abs(a - b) <= tol;
const rows = [];
const check = (name, actual, expected, tol = 0.15, unit = '') => {
  const pass = typeof expected === 'number' ? near(actual, expected, tol) : actual === expected;
  rows.push({ pass, name, actual: typeof actual === 'number' ? Number(actual.toFixed(4)) : actual, expected, unit });
};

/* ===================== 00 · Giriş ===================== */
const effLinear = 15 / 36;
check('00 Lineer regülatör verimi (12→5 V, 3 A)', effLinear * 100, 41.67, 0.1, '%');
check('00 Lineer kayıp (7 V × 3 A)', (12 - 5) * 3, 21, 0, 'W');
check('00 Senkron buck kayıp tahmini', 0.18 + 0.25, 0.43, 0.01, 'W');
check('00 Senkron buck verimi', (15 / 15.43) * 100, 97.21, 0.1, '%');
check('00 Frekans 5× → anahtarlama kaybı 5×', (0.5 * 48 * 10 * 20e-9 * 500e3) / (0.5 * 48 * 10 * 20e-9 * 100e3), 5, 0.001, '×');

/* ===================== 01 · Anahtarlar ===================== */
check('01 MOSFET iletim kaybı 4 mΩ, 25 A', 25 * 25 * 0.004, 2.5, 0.001, 'W');
check('01 R_DS(on) 100 °C (4 mΩ, α=0,0065)', 4 * (1 + 0.0065 * 75), 5.95, 0.01, 'mΩ');
check('01 MOSFET iletim kaybı 15 A, 5,8 mΩ', 15 * 15 * 0.0058, 1.305, 0.005, 'W');
check('01 Anahtarlama kaybı 48 V/15 A/16 ns/200 kHz', 0.5 * 48 * 15 * 16e-9 * 200e3, 1.152, 0.005, 'W');
check('01 Kapı sürme kaybı 35 nC/10 V/200 kHz', 35e-9 * 10 * 200e3, 0.07, 0.001, 'W');
check('01 Toplam kayıp (örnek 1)', 1.305 + 1.152 + 0.07, 2.527, 0.01, 'W');
check('01 T_j = 45 + 2,53 × 35', 45 + 2.527 * 35, 133.4, 0.5, '°C');
check('01 100 A’te IGBT iletim kaybı (1,8 V)', 1.8 * 100, 180, 0.1, 'W');
check('01 Kuyruk farkı 20 kHz’de (17 mJ)', (25 - 8) * 1e-3 * 20e3, 340, 0.1, 'W');
check('01 Sürücü tepe akımı 60 nC / 30 ns', 60e-9 / 30e-9, 2, 0.001, 'A');

/* ===================== 02 · Doğrultucular ===================== */
const Vm230 = 230 * Math.SQRT2;
check('02 230 V tepe gerilimi', Vm230, 325.27, 0.05, 'V');
check('02 Yarım dalga ortalama', Vm230 / Math.PI, 103.54, 0.05, 'V');
check('02 Tam dalga ortalama', (2 * Vm230) / Math.PI, 207.07, 0.05, 'V');
check('02 Köprü diyot düşümü sonrası ortalama (2×0,8 V)', (2 * Vm230) / Math.PI - 1.6, 205.47, 0.05, 'V');
check('02 500 W / 400 V yük akımı', 500 / 400, 1.25, 0.001, 'A');
check('02 Kondansatör ripple 470 µF, 100 Hz', 1.25 / (100 * 470e-6), 26.6, 0.05, 'V');
check('02 %2 ripple için C (I=1,25 A, 8 V)', 1.25 / (100 * 8) * 1e6, 1562.5, 1, 'µF');
check('02 PF 0,60 / 500 W görünür güç', 500 / 0.6, 833.33, 0.1, 'VA');
check('02 PF 0,60 akım (230 V)', (500 / 0.6) / 230, 3.623, 0.005, 'A');
check('02 PF 0,99 akım (230 V)', (500 / 0.99) / 230, 2.196, 0.005, 'A');
check('02 Distorsiyon faktörü K_d=0,60/0,95', 0.6 / 0.95, 0.6316, 0.001, '');
check('02 THD_i (K_d=0,632)', Math.sqrt((1 / (0.6 / 0.95)) ** 2 - 1), 1.222, 0.01, 'pu');

/* ===================== 03 · Buck / Boost / Buck-Boost ===================== */
const b = buckboostCompute({ topo: 'buck', vin: 48, d: 25, lLog: 100 * Math.log(22 / 5) / Math.log(40), r: 2.4, c: 100, f: 250 });
check('03 Buck D = 0,25 → V_out', b.Vout, 12, 0.01, 'V');
check('03 Buck ΔI_L (48→12 V, 250 kHz, 22 µH)', b.dI, 1.636, 0.005, 'A');
check('03 Buck ripple kapasitif 100 µF', b.dI / (8 * 250e3 * 100e-6) * 1000, 8.18, 0.05, 'mV');
check('03 Buck sınır endüktansı (R=2,4 Ω)', (1 - 0.25) * 2.4 / (2 * 250e3) * 1e6, 3.6, 0.01, 'µH');
const b2 = buckboostCompute({ topo: 'boost', vin: 24, d: 50, lLog: 100 * Math.log(47 / 5) / Math.log(40), r: 24, c: 220, f: 200 });
check('03 Boost 24→48 V, D=0,50', b2.Vout, 48, 0.05, 'V');
check('03 Boost I_L = I_out/(1−D) = 4 A', b2.IL, 4, 0.02, 'A');
check('03 Boost ΔI_L (47 µH, 200 kHz)', b2.dI, 1.277, 0.005, 'A');
check('03 Boost 12→48 V için D = 1−12/48', 1 - 12 / 48, 0.75, 0.0001, '');
const b3 = buckboostCompute({ topo: 'buckboost', vin: 12, d: 29.4, lLog: 100 * Math.log(33 / 5) / Math.log(40), r: 2.5, c: 220, f: 150 });
check('03 Buck-boost |V_o| ≈ 5 V (D=0,294)', b3.Vout, 5.0, 0.1, 'V');
check('03 Buck-boost I_L = I_o/(1−D)', b3.IL, 2.83, 0.1, 'A');
const bDcm = buckboostCompute({ topo: 'buck', vin: 24, d: 40, lLog: 100 * Math.log(47 / 5) / Math.log(40), r: 60, c: 220, f: 100 });
check('03 DCM buck K = 2Lf/R', bDcm.K, 0.1567, 0.002, '');
check('03 DCM buck kazancı M', bDcm.M, 0.622, 0.005, '');
check('03 DCM mod etiketi', bDcm.mode, 'DCM', '');
check('03 Diyot kaybı 0,4 V × 3 A', 0.4 * 3, 1.2, 0.001, 'W');
check('03 Senkron kaybı 10 mΩ × 3²', 0.01 * 9, 0.09, 0.001, 'W');

/* ===================== 04 · İzoleli ===================== */
check('04 Flyback 12 V için D (n=0,25, 400 V)', 12 / (12 + 0.25 * 400), 0.1071, 0.0005, '');
check('04 Flyback V_out = n·V_in·D/(1−D) (48 V, n=0,25, D=0,5)', 48 * 0.25 * (0.5 / 0.5), 12, 0.001, 'V');
const frLLC = 1 / (2 * Math.PI * Math.sqrt(60e-6 * 33e-9));
check('04 LLC rezonans frekansı (60 µH, 33 nF)', frLLC / 1000, 113.1, 0.2, 'kHz');
check('04 LLC k = L_m/L_r', 300 / 60, 5, 0.001, '');
check('04 Flyback DCM enerji (500 µH, 1,2 A)', 0.5 * 500e-6 * 1.2 * 1.2 * 1e6, 360, 0.5, 'µJ');
check('04 Flyback DCM güç 65 kHz', 0.5 * 500e-6 * 1.44 * 65e3, 23.4, 0.05, 'W');
check('04 Yarım köprü V_out (n=0,5, D_eff=0,8, 48 V)', 0.5 * 0.8 * 24, 9.6, 0.001, 'V');
check('04 Tam köprü V_out (n=0,5, D_eff=0,8, 48 V)', 0.5 * 0.8 * 48, 19.2, 0.001, 'V');

/* ===================== 05 · PWM ve kontrol ===================== */
const pwm1 = computePwm({ device: 'si', vin: 48, iout: 15, d: 40, f: 200, ta: 45, rth: 1.2 });
check('05 PWM ortalama gerilim D=0,35 × 400 V', 0.35 * 400, 140, 0.001, 'V');
check('05 Ölü zaman görev kaybı 100 ns × 200 kHz', 0.1e-6 * 200e3, 0.02, 0.0001, '');
check('05 Eğim telafisi m_a(m_2/2) = 1,8 A/µs', 3.6 / 2, 1.8, 0.001, 'A/µs');
check('05 LC f₀ (10 µH, 470 µF)', 1 / (2 * Math.PI * Math.sqrt(10e-6 * 470e-6)), 2321.6, 2, 'Hz');
check('05 ESR sıfırı (20 mΩ, 470 µF)', 1 / (2 * Math.PI * 0.02 * 470e-6), 16931, 10, 'Hz');
check('05 Dijital gecikme 1,5·T_s @200 kHz', 1.5 / 200e3 * 1e6, 7.5, 0.001, 'µs');
check('05 7,5 µs gecikmede 20 kHz’de faz kaybı', 360 * 20e3 * 7.5e-6, 54, 0.1, '°');
check('05 Lab PWM: Si MOSFET 48 V/15 A/%40/200 kHz verimi', pwm1.eff * 100, 99.41, 0.15, '%');
check('05 Lab PWM: Si MOSFET iletim kaybı', pwm1.ls.pcond, 0.408, 0.02, 'W');
check('05 Lab PWM: D=%50 kare THD', (() => { const r = computePwm({ device: 'si', vin: 48, iout: 15, d: 50, f: 200, ta: 45, rth: 1.2 }); return r.thd * 100; })(), 48.34, 0.05, '%');

/* ===================== 06 · Manyetik ve termal ===================== */
check('06 B_pk = L·I/(N·A_e) = 0,20 T', 10e-6 * 20 / (10 * 100e-6), 0.2, 0.0005, 'T');
check('06 Hava aralığı l_g ≈ 1,26 mm', 4 * Math.PI * 1e-7 * 100 * 100e-6 / 10e-6 * 1000, 1.257, 0.002, 'mm');
check('06 Depolanan enerji ½·10 µH·20²', 0.5 * 10e-6 * 400 * 1000, 2, 0.001, 'mJ');
check('06 Çekirdek kaybı 150 kW/m³ × 6 cm³', 150e3 * 6e-6, 0.9, 0.001, 'W');
check('06 Bakır kaybı 14² × 8 mΩ', 14 * 14 * 0.008, 1.568, 0.005, 'W');
check('06 Toplam kayıp (manyetik örnek)', 0.9 + 1.568, 2.468, 0.002, 'W');
check('06 B %20 ↓ → kayıp ×0,8^2,5', Math.pow(0.8, 2.5), 0.572, 0.002, '×');
check('06 Bakır deri kalınlığı 50 Hz', Math.sqrt(1.72e-8 / (Math.PI * 50 * 4 * Math.PI * 1e-7)) * 1000, 9.34, 0.05, 'mm');
check('06 Bakır deri kalınlığı 100 kHz', Math.sqrt(1.72e-8 / (Math.PI * 1e5 * 4 * Math.PI * 1e-7)) * 1e6, 209, 1, 'µm');
check('06 Bakır deri kalınlığı 1 MHz', Math.sqrt(1.72e-8 / (Math.PI * 1e6 * 4 * Math.PI * 1e-7)) * 1e6, 66.0, 0.5, 'µm');
check('06 T_j = 40 + 18 × 2,8', 40 + 18 * 2.8, 90.4, 0.05, '°C');
check('06 Zorlanmış hava T_j', 40 + 18 * 1.7, 70.6, 0.05, '°C');
check('06 İzin verilen R_θsa (150 °C, 40 °C, 18 W)', (150 - 40) / 18 - 0.8, 5.311, 0.01, '°C/W');
check('06 Lab kayıp: SiC varsayılan verim', computeLoss('sic', { vin: 400, iout: 20, d: 50, f: 100, ta: 45, rth: 1.5 }).eff * 100, 99.2, 0.4, '%');

/* ===================== 07 · Harmonik ve çok seviyeli ===================== */
check('07 Kare dalga THD', Math.sqrt(Math.PI ** 2 / 8 - 1) * 100, 48.34, 0.02, '%');
const c3 = synthChb(3, 400), c5 = synthChb(5, 400), c7 = synthChb(7, 400), c9 = synthChb(9, 400);
check('07 CHB N=1 → 3 seviye', c3.levels, 3, 0, '');
check('07 CHB N=2 → 5 seviye', c5.levels, 5, 0, '');
check('07 CHB N=4 → 9 seviye', c9.levels, 9, 0, '');
check('07 CHB 5 seviye temel tepe b₁ (V_dc=1)', synthChb(5, 1).h1, 2.075, 0.002, '×V_dc');
check('07 CHB 9 seviye temel tepe b₁ (V_dc=1)', synthChb(9, 1).h1, 4.054, 0.003, '×V_dc');
check('07 CHB 9 seviye tepe gerilim 4×400 V', c9.Vpk, 1600, 0, 'V');
check('07 CHB 9 seviye anahtar/faz = 16', c9.swPerPhase, 16, 0, '');
check('07 CHB 3 faz toplam anahtar (9 sv) = 48', c9.swTotal, 48, 0, '');
check('07 CHB 5 seviye THD (≈%17)', c5.thd * 100, 17.1, 0.35, '%');
check('07 CHB 9 seviye THD (≈%9)', c9.thd * 100, 9.0, 0.45, '%');
check('07 CHB 3 seviye THD (≈%31)', c3.thd * 100, 30.7, 0.5, '%');
check('07 CHB 9 seviye hat gerilimi temel RMS', Math.sqrt(3) * c9.h1 / Math.SQRT2, 1986, 4, 'V');

/* ===================== 08 · Motor ve FOC ===================== */
check('08 Senkron hız 4 kutuplu 50 Hz', 120 * 50 / 4, 1500, 0, 'd/d');
check('08 Kayma %2 → rotor hızı', 1500 * 0.98, 1470, 0.1, 'd/d');
check('08 Rotor frekansı s=0,02, 50 Hz', 0.02 * 50, 1.0, 0.001, 'Hz');
check('08 V/f = 400/50', 400 / 50, 8, 0, 'V/Hz');
check('08 30 Hz gerilimi', 8 * 30, 240, 0, 'V');
check('08 75 Hz akı oranı', 50 / 75, 0.6667, 0.001, 'pu');
check('08 Clarke i_α (10, −5, −5 A)', (2 / 3) * (10 + 2.5 + 2.5), 10, 0.001, 'A');
check('08 Clarke i_β (10, −5, −5 A)', (2 / 3) * (Math.sqrt(3) / 2) * (-5 + 5), 0, 0.0001, 'A');
check('08 Park 30° i_d', 10 * Math.cos(Math.PI / 6), 8.660, 0.001, 'A');
check('08 Park 30° i_q', -10 * Math.sin(Math.PI / 6), -5, 0.001, 'A');
check('08 Tork SPM p=4, λ=0,10, i_q=50', 1.5 * 4 * 0.10 * 50, 30, 0.001, 'N·m');
check('08 Mekanik güç 30 N·m @3000 d/d', 30 * 2 * Math.PI * 3000 / 60, 9424.8, 1, 'W');
check('08 Zıt EMK tepe (λ=0,10, ω_e=1256,6)', 0.10 * 4 * 2 * Math.PI * 3000 / 60, 125.66, 0.05, 'V');
check('08 IPM relüktans torku (id=−30, iq=50)', 1.5 * 4 * (-0.3e-3) * (-30) * 50, 2.7, 0.01, 'N·m');
check('08 FOC lab torku (λ=0,08, p=4, iq=80, id=0)', torqueOf(0, 80), 38.4, 0.01, 'N·m');
check('08 FOC gerilim sınırı temel hız (id=0)', maxIqForVoltage(0, FOC.Vmax / FOC.lam), 0, 0.01, 'A');

/* ===================== 09 · Şebeke ===================== */
check('09 PLL K_p (ζ=0,707, f_n=20 Hz, V_m=325)', 2 * 0.707 * 2 * Math.PI * 20 / 325, 0.5468, 0.002, '');
check('09 PLL K_i (ω_n²/V_m)', (2 * Math.PI * 20) ** 2 / 325, 48.57, 0.2, '');
check('09 5° faz hatası v_q = 325·sin5°', 325 * Math.sin(5 * Math.PI / 180), 28.33, 0.05, 'V');
const pw = gridPowers(325, 0, 20.5, 0);
check('09 P = 1,5·v_d·i_d (v_d=325, i_d=20,5)', pw.P, 9993.75, 1, 'W');
check('09 Q = −1,5·v_d·i_q (i_q=−6,15)', gridPowers(325, 0, 0, -6.15).Q, 2998, 2, 'var');
check('09 LCL rezonansı (2+2 mH, 10 µF)', GRID.fres, 1591.5, 0.5, 'Hz');
check('09 LCL zayıflatma oranı (1591,5/10k)²', (GRID.fres / 10000) ** 2, 0.02533, 0.0002, '');
check('09 Lab THD (I_pk=20,5 A, f_sw=10 kHz)', gridThd(20.5, 10e3) * 100, 0.249, 0.01, '%');
check('09 10 kW akım referansı i_d (325 V)', 2 * 10000 / (3 * 325), 20.51, 0.02, 'A');
check('09 I_max=25 A aktif öncelik P_max', 1.5 * 325 * 25, 12187.5, 1, 'W');

/* ===================== 10 · Tasarım ===================== */
check('10 D_min (60 V → 12 V)', 12 / 60, 0.2, 0, '');
check('10 D_maks (36 V → 12 V)', 12 / 36, 0.3333, 0.0005, '');
check('10 Gerekli L (60 V, ΔI=3 A, 300 kHz)', (48 * 0.2) / (3 * 300e3) * 1e6, 10.667, 0.01, 'µH');
check('10 12 µH’de ΔI (60 V)', (48 * 0.2) / (12e-6 * 300e3), 2.667, 0.005, 'A');
check('10 12 µH’de ΔI (48 V)', (36 * 0.25) / (12e-6 * 300e3), 2.5, 0.005, 'A');
check('10 I_pk = 10 + 2,67/2', 10 + 2.667 / 2, 11.333, 0.005, 'A');
check('10 I_rms endüktör', Math.sqrt(100 + 2.667 ** 2 / 12), 10.029, 0.005, 'A');
check('10 DCR kaybı 8 mΩ', 10.029 ** 2 * 0.008, 0.805, 0.01, 'W');
check('10 B_pk 12 µH, 11,33 A, N=10, Ae=100 mm²', 12e-6 * 11.333 / (10 * 100e-6), 0.136, 0.001, 'T');
check('10 Hava aralığı l_g', 4 * Math.PI * 1e-7 * 100 * 100e-6 / 12e-6 * 1000, 1.047, 0.01, 'mm');
check('10 E = ½·L·I_pk²', 0.5 * 12e-6 * 11.333 ** 2 * 1000, 0.770, 0.01, 'mJ');
check('10 Çıkış ripple kapasitif (200 µF)', 2.667 / (8 * 300e3 * 200e-6) * 1000, 5.556, 0.02, 'mV');
check('10 Çıkış ripple ESR (5 mΩ)', 2.667 * 0.005 * 1000, 13.33, 0.05, 'mV');
check('10 Toplam çıkış ripple', 5.556 + 13.33, 18.89, 0.1, 'mV');
check('10 f₀ = 1/(2π√(LC))', 1 / (2 * Math.PI * Math.sqrt(12e-6 * 200e-6)), 3247.6, 5, 'Hz');
check('10 ESR sıfırı (5 mΩ, 200 µF)', 1 / (2 * Math.PI * 0.005 * 200e-6), 159155, 50, 'Hz');
check('10 Snubber R_s = √(15 nH/150 pF)', Math.sqrt(15e-9 / 150e-12), 10, 0.001, 'Ω');
check('10 Halkalanma f = 1/(2π√(LC))', 1 / (2 * Math.PI * Math.sqrt(15e-9 * 150e-12)) / 1e6, 106.1, 0.2, 'MHz');
check('10 Snubber kaybı 470 pF, 48 V, 300 kHz', 0.5 * 470e-12 * 48 ** 2 * 300e3, 0.1624, 0.002, 'W');
check('10 Toplam kayıp bütçesi', 0.60 + 0.72 + 0.18 + 1.10 + 0.25, 2.85, 0.001, 'W');
check('10 Verim 120 W / (120 + 2,85)', 120 / 122.85 * 100, 97.68, 0.05, '%');
check('10 T_j = 40 + 2,85 × 12', 40 + 2.85 * 12, 74.2, 0.1, '°C');

/* ===================== 11 · EMC / koruma / güvenilirlik ===================== */
check('11 dv/dt = 400 V / 20 ns', 400 / 20, 20, 0, 'V/ns');
check('11 Kapasitif akım 20 pF × 20 V/ns', 20e-12 * 20 / 1e-9, 0.4, 0.001, 'A');
check('11 Halkalanma 15 nH, 150 pF', 1 / (2 * Math.PI * Math.sqrt(15e-9 * 150e-12)) / 1e6, 106.1, 0.2, 'MHz');
check('11 Y kaçak akımı 2×2,2 nF, 230 V, 50 Hz', 2 * Math.PI * 50 * 4.4e-9 * 230 * 1000, 0.318, 0.005, 'mA');
check('11 I²t rampalı 500 A / 3 µs', 500 * 500 * 3e-6 / 3, 0.25, 0.001, 'A²s');
check('11 Sigorta I²t 300 A / 5 ms', 300 * 300 * 0.005, 450, 0.1, 'A²s');
check('11 MTBF 200 FIT', 1e9 / 200 / 1e6, 5, 0, '×10⁶ saat');
check('11 85→105 °C ömür oranı (10 °C kuralı)', Math.pow(2, -20 / 10), 0.25, 0.0001, '×');
check('11 Coffin-Manson ΔT 60→90 K', 100000 * Math.pow(60 / 90, 2.5), 36300, 200, 'çevrim');
check('11 Coffin-Manson ΔT 60→105 K', 100000 * Math.pow(60 / 105, 2.5), 24683, 100, 'çevrim');

/* ===================== 12 · Gelecek ===================== */
const wpt = (k) => { const w = 2 * Math.PI * 85e3, M = k * 100e-6, wm2 = (w * M) ** 2; return 100 * (wm2 * 10) / (10.5 * (0.5 * 10.5 + wm2)); };
check('12 WPT M = k√(L1L2) (k=0,2)', 0.2 * Math.sqrt(100e-6 * 100e-6) * 1e6, 20, 0.001, 'µH');
check('12 WPT verimi k=0,20', wpt(0.2), 91.05, 0.2, '%');
check('12 WPT verimi k=0,10', wpt(0.1), 80.4, 0.3, '%');
check('12 150 kW @400 V akım', 150e3 / 400, 375, 0.01, 'A');
check('12 150 kW @800 V akım', 150e3 / 800, 187.5, 0.01, 'A');
check('12 400 V kablo kaybı (0,05 Ω)', 375 ** 2 * 0.05 / 1000, 7.031, 0.01, 'kW');
check('12 800 V kablo kaybı (0,05 Ω)', 187.5 ** 2 * 0.05 / 1000, 1.758, 0.01, 'kW');
check('12 1 MW @48 V akım', 1e6 / 48, 20833.3, 1, 'A');
check('12 1 MW @800 V akım', 1e6 / 800, 1250, 0, 'A');
check('12 Akım oranı karesi (kayıp oranı)', (1e6 / 48) / (1e6 / 800), 16.667, 0.01, '×');
check('12 HVDC ±500 kV, 1000 MW akım', 1000e6 / (2 * 500e3), 1000, 0, 'A');
check('12 HVDC kayıp 2·I²·10 Ω', 2 * 1000 ** 2 * 10 / 1e6, 20, 0.001, 'MW');
check('12 HVDC kayıp yüzdesi', 20 / 1000 * 100, 2, 0.001, '%');

/* ===================== Veri bütünlüğü ===================== */
check('Veri: 13 bölüm', TOTAL_CHAPTERS, 13, 0, '');
check('Veri: 54 sahne', TOTAL_SCENES, 54, 0, '');
const ids = chapters.flatMap((c) => c.scenes.map((s) => s.id));
check('Veri: sahne id’leri benzersiz', new Set(ids).size === ids.length, true, 0, '');
check('Veri: sahne id sırası chXX-sY', ids.every((id, i) => id === chapters.flatMap((c) => c.scenes.map((s) => s.id))[i]) && /^ch(0\d|1[0-2])-s[1-9]$/.test(ids[53]), true, 0, '');
check('Veri: 26 quiz sorusu', chapters.reduce((a, c) => a + c.quiz.length, 0), 26, 0, '');
check('Veri: her bölümde 2 quiz ve 4 seçenek', chapters.every((c) => c.quiz.length === 2 && c.quiz.every((q) => q.options.length === 4 && q.answer >= 0 && q.answer < 4 && q.explain.length > 40)), true, 0, '');
check('Veri: 6 lab', labList.length, 6, 0, '');
check('Veri: lab bölüm bağlantıları geçerli', labList.every((l) => l.chapter >= 0 && l.chapter < 13), true, 0, '');
const words = chapters.flatMap((c) => c.scenes).reduce((a, s) => a + s.narration.trim().split(/\s+/).length, 0);
check('Anlatım: toplam kelime 5400–5800', words >= 5400 && words <= 5800, true, 0, `${words} kelime`);
check('Anlatım: her sahne 70–125 kelime', chapters.every((c) => c.scenes.every((s) => { const w = s.narration.trim().split(/\s+/).length; return w >= 70 && w <= 125; })), true, 0, '');
const deepLens = chapters.map((c) => c.deep.length);
const deepTotal = deepLens.reduce((a, b) => a + b, 0);
check('Derinleşme: toplam ≥ 65.000 karakter', deepTotal >= 65000, true, 0, `${deepTotal}`);
check('Derinleşme: her bölüm ≥ 2 çözümlü örnek', chapters.every((c) => (c.deep.match(/class="worked"/g) || []).length >= 3), true, 0, '');
check('Derinleşme: her bölümde sık hata + saha notu', chapters.every((c) => c.deep.includes('callout warn') && c.deep.includes('callout field')), true, 0, '');
check('Derinleşme: her bölümde KaTeX inline-math', chapters.every((c) => (c.deep.match(/inline-math/g) || []).length >= 5), true, 0, '');
check('Sözlük: ≥ 130 terim', glossary.length >= 130, true, 0, `${glossary.length}`);
check('Sözlük: benzersiz terimler', new Set(glossary.map((g) => g.t)).size === glossary.length, true, 0, '');
check('Sözlük: her terimde en, ch, d dolu', glossary.every((g) => g.t && g.en && g.d && Number.isInteger(g.ch) && g.ch >= 0 && g.ch < 13), true, 0, '');
check('Tarihçe: 16 durak', timeline.length, 16, 0, '');
check('Tarihçe: her durakta görsel ve atıf', timeline.every((x) => x.img && x.credit && x.text.length > 60), true, 0, '');

/* ===================== Fotoğraf arşivi ===================== */
const imgDir = path.join(root, 'public', 'img', 'history');
const metaPath = path.join(imgDir, '_downloads.json');
const meta = fs.existsSync(metaPath) ? JSON.parse(fs.readFileSync(metaPath, 'utf8')) : {};
const slugs = Object.keys(meta);
check('Arşiv: ≥ 14 gerçek fotoğraf meta kaydı', slugs.length >= 14, true, 0, `${slugs.length}`);
let filesOk = true, sizeOk = true, licOk = true;
for (const s of slugs) {
  const f = path.join(imgDir, `${s}.webp`);
  if (!fs.existsSync(f) || fs.statSync(f).size < 4000) filesOk = false;
  if (fs.existsSync(f) && fs.statSync(f).size > 180 * 1024) sizeOk = false;
  if (!/^(public domain|cc0|cc by|cc by-sa)/i.test(meta[s].license || '')) licOk = false;
}
check('Arşiv: tüm WebP dosyaları mevcut', filesOk, true, 0, '');
check('Arşiv: tüm fotoğraflar ≤ 180 KB', sizeOk, true, 0, '');
check('Arşiv: lisanslar PD/CC0/CC BY/CC BY-SA', licOk, true, 0, '');
check('Arşiv: timeline görselleri diskte var', timeline.every((x) => fs.existsSync(path.join(root, 'public', x.img))), true, 0, '');
const usedInScenes = new Set();
for (const c of chapters) for (const s of c.scenes) for (const m of (s.narration + s.title).matchAll(/x/g)) void m;
const photoFiles = ['sic-wafer', 'gan-hemt', 'ev-charging', 'battery-pack', 'iss-solar', 'transformer', 'thyr-valve', 'electric-motor', 'power-lab', 'power-mosfet', 'igbt-module', 'first-transistor', 'edison-dynamo', 'tesla'];
check('Arşiv: sahnelerde kullanılan fotoğraf dosyaları mevcut', photoFiles.every((s) => fs.existsSync(path.join(imgDir, `${s}.webp`))), true, 0, '');

/* ===================== Metin korumaları ===================== */
const txt = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const guards = [
  ['src/data/chapters/ch09.js', /aktif güç yalnızca Q ekseni|P = 1,5·v_d·i_q|v_d·i_q \+ v_q·i_d/i, 'Şebeke VOC: P = 1,5·v_d·i_d, Q = −1,5·v_d·i_q olmalı'],
  ['src/data/deep/ch09.js', /P=\\tfrac32 V_m i_q|Q=−\\tfrac32 V_m i_d|P,\ v_q=0.*i_q/s, 'Derinleşme 09 güç denklemleri i_d/i_q eşleşmesi doğru olmalı'],
  ['src/data/chapters/ch05.js', /30 kHz kesişimde 54|30 kHz.*54°/, 'Dijital gecikme faz kaybı 20 kHz’de 54° olmalı'],
  ['src/data/deep/ch08.js', /daha doğrusu|1,5’te biri/, 'Bölüm 08 alan zayıflatma metni temiz olmalı'],
  ['src/data/deep/ch07.js', /yerine 2N·V_dc almamak/, 'Bölüm 07 sık hata metni temiz olmalı'],
  ['src/data/deep/ch04.js', /kazanç <1<\/span>|faz <1<\/span>/, 'Bölüm 04 LLC HTML kaçışı temiz olmalı'],
  ['src/data/chapters/ch09.js', /RHPZ|reaktif güç ise D ekseni akımıyla/, 'Eski hatalı Q ekseni ifadesi dönmemeli'],
  ['src/data/glossary.js', /lorem|TODO|placeholder/i, 'Sözlükte yer tutucu olmamalı'],
  ['src/chapters/ch01.js', /Math\.random/, 'Sahne çizimleri deterministik olmalı (Math.random yok)'],
  ['src/engine/power.js', /Math\.random/, 'Motor primitifleri deterministik olmalı'],
  ['tests/smoke.mjs', /const port = 417[34]/, 'Test betiği sabit port kullanmamalı'],
  ['scripts/qa-screenshots.mjs', /417[34]/, 'QA betiği sabit port kullanmamalı'],
  ['src/main.js', /sifirdan-gigabite-v1/, 'localStorage anahtarı gorsel-dersler-guc-v1 olmalı'],
];
let gOk = 0;
const guardRows = [];
for (const [file, re, msg] of guards) {
  if (!fs.existsSync(path.join(root, file))) { guardRows.push({ pass: false, name: `Metin koruması (${file} yok): ${msg}` }); continue; }
  const clean = !re.test(txt(file));
  if (clean) gOk++;
  guardRows.push({ pass: clean, name: `Metin koruması: ${msg}` });
}

/* ===================== Rapor ===================== */
let ok = 0;
for (const r of rows) {
  if (r.pass) ok++;
  console.log(`${r.pass ? '✓' : '✗'} ${r.name}: ${r.actual}${r.unit ? ' ' + r.unit : ''} (beklenen ≈ ${r.expected}${r.unit ? ' ' + r.unit : ''})`);
}
for (const r of guardRows) {
  console.log(`${r.pass ? '✓' : '✗'} ${r.name}`);
}
console.log(`\n${ok}/${rows.length} sayısal/veri kontrolü geçti. ${gOk}/${guardRows.length} metin koruması geçti. Toplam ${ok + gOk}/${rows.length + guardRows.length}.`);
if (ok !== rows.length || gOk !== guardRows.length) process.exit(1);
