// Sayısal ve içerik doğrulaması: anlatı, derinleşme, laboratuvarlar ve veri bütünlüğü
// Çalıştırma: node scripts/verify-numbers.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chapters, TOTAL_CHAPTERS, TOTAL_SCENES } from '../src/data/chapters.js';
import { labList } from '../src/data/labs.js';
import { glossary } from '../src/data/glossary.js';
import { timeline } from '../src/data/timeline.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const near = (a, b, tol = 0.15) => Math.abs(a - b) <= tol;
const rows = [];
const check = (name, actual, expected, tol = 0.15, unit = '') => {
  const pass = typeof expected === 'number' ? near(Number(actual), expected, tol) : actual === expected;
  rows.push({ pass, name, actual: typeof actual === 'number' ? Number(actual.toFixed(4)) : actual, expected, unit });
};
const KB = 1.380649e-23, QE = 1.602176634e-19, T300 = 300, VT = KB * T300 / QE;

// --- Bölüm 00: yük, Ohm, güç, enerji -----------------------------------------
check('1 C içindeki elektron sayısı', (1 / QE) / 1e18, 6.2415, 0.002, '×10¹⁸');
check('12 V / 4 Ω akım', 12 / 4, 3.0, 1e-9, 'A');
check('12 V × 3 A güç', 12 * 3, 36, 1e-9, 'W');
check('100 µF × 16 V yük', 100e-6 * 16 * 1000, 1.6, 1e-9, 'mC');
check('½ × 100 µF × 16² enerji', 0.5 * 100e-6 * 256 * 1000, 12.8, 1e-9, 'mJ');
check('9 V × 0,5 Ah enerji', 9 * 0.5, 4.5, 1e-9, 'Wh');
check('4,5 Wh joule', 4.5 * 3600 / 1000, 16.2, 1e-9, 'kJ');
check('100 W / 230 V akım', 100 / 230, 0.43478, 0.0005, 'A');
check('100 W ampul direnci 230 V', 230 * 230 / 100, 529, 0.01, 'Ω');
check('100 W × 10 h enerji', 0.1 * 10, 1, 1e-9, 'kWh');

// --- Bölüm 01: ağ teoremleri -------------------------------------------------
check('6 Ω ∥ 3 Ω', 6 * 3 / 9, 2, 1e-9, 'Ω');
check('4 Ω + 6 Ω seri', 4 + 6, 10, 1e-9, 'Ω');
check('Seri 12 V / 10 Ω akım', 12 / 10, 1.2, 1e-9, 'A');
check('Yüklü gerilim bölücü (15 kΩ yük)', 12 * (5000 * 15000 / 20000) / (10000 + 5000 * 15000 / 20000), 3.2727, 0.005, 'V');
check('Thevenin Vth (12 V; 6 Ω; 3 Ω)', 12 * 3 / 9, 4, 1e-9, 'V');
check('Thevenin Rth', 6 * 3 / 9, 2, 1e-9, 'Ω');
check('Thevenin 6 Ω yükte IL', 4 / (2 + 6), 0.5, 1e-9, 'A');
check('Thevenin 6 Ω yükte PL', 3 * 0.5, 1.5, 1e-9, 'W');
check('Maksimum güç Pmax', 16 / (4 * 2), 2, 1e-9, 'W');
check('Süperpozisyon düğüm VA', 48 / 9, 5.3333, 0.002, 'V');
check('V1 katkısı', 12 * (3 * 4 / 7) / (6 + 3 * 4 / 7), 2.6667, 0.002, 'V');
check('V2 katkısı', 6 * (6 * 4 / 10) / (3 + 6 * 4 / 10), 2.6667, 0.002, 'V');
// Lab 01 varsayılanı (12 V, 6k, 6k, 2k, 4k)
const labVth = 12 * 6 / 12, labRth = 6 * 6 / 12 + 2, labIL = labVth / (labRth + 4) / 1000;
check('Lab01 Vth', labVth, 6, 1e-9, 'V');
check('Lab01 Rth', labRth, 5, 1e-9, 'kΩ');
check('Lab01 IL', labIL * 1000, 0.6667, 0.002, 'mA');
check('Lab01 PL', labIL * labIL * 4000 * 1000, 1.7778, 0.005, 'mW');
check('Lab01 Pmax (RL=Rth)', labVth * labVth / (4 * labRth * 1000) * 1000, 1.8, 1e-9, 'mW');

// --- Bölüm 02: RC, RL, empedans ----------------------------------------------
check('RC τ (10 kΩ, 100 µF)', 10000 * 100e-6, 1.0, 1e-9, 's');
check('1τ gerilimi (%63,2)', 12 * (1 - Math.exp(-1)), 7.584, 0.005, 'V');
check('5τ gerilimi (%99,3)', 12 * (1 - Math.exp(-5)), 11.916, 0.005, 'V');
check('Deşarj 1τ (%36,8)', 12 * Math.exp(-1), 4.415, 0.005, 'V');
check('RC tepe akımı', 12 / 10000 * 1000, 1.2, 1e-9, 'mA');
check('½CV² enerji (100 µF, 12 V)', 0.5 * 100e-6 * 144 * 1000, 7.2, 1e-9, 'mJ');
check('Yarılanma süresi ln2·τ', Math.log(2), 0.6931, 0.0005, 's');
check('RL τ (100 mH, 10 Ω)', 0.1 / 10 * 1000, 10, 1e-9, 'ms');
check('RL 1τ akımı', 1.2 * (1 - Math.exp(-1)), 0.758, 0.002, 'A');
check('½LI² (10 mH, 2 A)', 0.5 * 0.01 * 4 * 1000, 20, 1e-9, 'mJ');
check('½LI² (100 mH, 1,2 A)', 0.5 * 0.1 * 1.44 * 1000, 72, 1e-9, 'mJ');
check('Xc 100 µF @ 50 Hz', 1 / (2 * Math.PI * 50 * 100e-6), 31.831, 0.01, 'Ω');
check('XL 10 mH @ 1 kHz', 2 * Math.PI * 1000 * 0.01, 62.832, 0.01, 'Ω');
check('RC fc (1 kΩ, 100 nF)', 1 / (2 * Math.PI * 1000 * 100e-9), 1591.55, 0.1, 'Hz');
check('RC fc (10 kΩ, 10 nF)', 1 / (2 * Math.PI * 10000 * 10e-9), 1591.55, 0.1, 'Hz');
check('RC 20 kHz zayıflama', 20 * Math.log10(1 / Math.sqrt(1 + Math.pow(20000 / 1591.55, 2))), -22.01, 0.1, 'dB');
check('Seri RLC f0 (10 µH, 100 nF)', 1 / (2 * Math.PI * Math.sqrt(10e-6 * 100e-9)), 159154.94, 5, 'Hz');
check('Seri RLC Q (R=10 Ω)', (1 / 10) * Math.sqrt(10e-6 / 100e-9), 1, 1e-9, '');
check('Seri RLC Q (R=1 Ω)', (1 / 1) * Math.sqrt(10e-6 / 100e-9), 10, 1e-9, '');
check('RLC bant genişliği Q=1', 159154.94 / 1, 159154.94, 5, 'Hz');
check('RLC bant genişliği Q=10', 159154.94 / 10, 15915.5, 2, 'Hz');

// --- Bölüm 03: diyot ve doğrultucu --------------------------------------------
check('Termal gerilim VT (300 K)', VT * 1000, 25.852, 0.005, 'mV');
check('Shockley: Is=1 pA, 1 mA → V', VT * Math.log(1e-3 / 1e-12 + 1), 0.5357, 0.002, 'V');
check('12 Vrms tepe', 12 * Math.SQRT2, 16.9706, 0.001, 'V');
check('Yarım dalga ideal ortalama', 12 * Math.SQRT2 / Math.PI, 5.4019, 0.002, 'V');
check('Yarım dalga 0,7 V düşüşle ortalama', (12 * Math.SQRT2 - 0.7) / Math.PI, 5.1791, 0.002, 'V');
check('Köprü tepe çıkışı', 12 * Math.SQRT2 - 1.4, 15.5706, 0.001, 'V');
const vpOutB = 12 * Math.SQRT2 - 1.4, Cb = 1000e-6, RLb = 1000, frb = 100;
const vdcB = vpOutB / (1 + 1 / (2 * RLb * frb * Cb));
check('Lab03 köprü Vdc (1000 µF, 1 kΩ, 100 Hz)', vdcB, 15.4931, 0.005, 'V');
check('Lab03 köprü Vr', vdcB / (RLb * frb * Cb), 0.15493, 0.001, 'V');
check('Lab03 köprü IL', vdcB / RLb * 1000, 15.493, 0.005, 'mA');
check('Lab03 köprü diyot ort. akımı', vdcB / RLb / 2 * 1000, 7.7466, 0.003, 'mA');
const vpOutH = 12 * Math.SQRT2 - 0.7, frh = 50;
const vdcH = vpOutH / (1 + 1 / (2 * RLb * frh * Cb));
check('Lab03 yarım dalga Vdc', vdcH, 16.1095, 0.005, 'V');
check('Lab03 yarım dalga Vr', vdcH / (RLb * frh * Cb), 0.3222, 0.002, 'V');
check('Zener I_Rs (12 V, 220 Ω, 5,1 V)', (12 - 5.1) / 220 * 1000, 31.3636, 0.01, 'mA');
check('Zener Iz (RL=1 kΩ)', (12 - 5.1) / 220 * 1000 - 5.1, 26.2636, 0.01, 'mA');
check('Zener Pz', 5.1 * ((12 - 5.1) / 220 - 0.0051) * 1000, 133.95, 0.2, 'mW');
check('LED seri direnç (5 V, 2 V, 15 mA)', (5 - 2) / 0.015, 200, 1e-9, 'Ω');
check('LED direnç gücü', 3 * 0.015 * 1000, 45, 1e-9, 'mW');

// --- Bölüm 04/05: BJT ve MOSFET ------------------------------------------------
const R1 = 47000, R2 = 10000;
const bjt = (Vcc, beta, ReK, RcK, T) => {
  const vbe = 0.7 - 0.002 * (T - 25), bt = beta * (1 + 0.006 * (T - 25));
  const vbb = Vcc * R2 / (R1 + R2), rb = R1 * R2 / (R1 + R2);
  let ib = (vbb - vbe) / (rb + (bt + 1) * ReK * 1000);
  let ic = bt * ib, ie = (bt + 1) * ib, vce = Vcc - ic * RcK * 1000 - ie * ReK * 1000;
  let region = 'aktif';
  if (ib <= 0 || vbb <= vbe) { region = 'kesim'; ib = 0; ic = 0; ie = 0; vce = Vcc; }
  else if (vce < 0.2) { region = 'doyum'; vce = 0.2; ic = (Vcc - 0.2) / ((RcK + ReK) * 1000); ie = ic; ib = ic / bt; }
  return { region, vbe, bt, vbb, rb, ib, ic, ie, vce };
};
const q25 = bjt(12, 150, 1, 2.2, 25);
check('BJT Vbb', q25.vbb, 2.1053, 0.001, 'V');
check('BJT Rb', q25.rb / 1000, 8.2456, 0.001, 'kΩ');
check('BJT Ib (25 °C)', q25.ib * 1e6, 8.8245, 0.005, 'µA');
check('BJT Ic (25 °C)', q25.ic * 1e3, 1.3237, 0.002, 'mA');
check('BJT Ie (25 °C)', q25.ie * 1e3, 1.3325, 0.002, 'mA');
check('BJT Vce (25 °C)', q25.vce, 7.7554, 0.005, 'V');
check('BJT gm (VT=25,85 mV)', q25.ic / 0.025852 * 1000, 51.20, 0.05, 'mS');
check('BJT re′', 0.025852 / q25.ie, 19.401, 0.05, 'Ω');
check('BJT baypaslı kazanç', -2200 / (0.025852 / q25.ie), -113.4, 0.3, '');
check('BJT Re’li kazanç', -2200 / (1000 + 0.025852 / q25.ie), -2.158, 0.01, '');
check('BJT α', 150 / 151, 0.99338, 0.0001, '');
const q100 = bjt(12, 150, 1, 2.2, 100);
check('BJT β(100 °C)', q100.bt, 217.5, 1e-6, '');
check('BJT Vbe(100 °C)', q100.vbe, 0.55, 1e-6, 'V');
check('BJT Ic(100 °C)', q100.ic * 1e3, 1.4918, 0.002, 'mA');
check('BJT Vce(100 °C)', q100.vce, 7.2192, 0.005, 'V');
check('BJT Re=0 → doyum', bjt(12, 150, 0, 2.2, 25).region, 'doyum');
check('BJT Re=0 doyum Ic', bjt(12, 150, 0, 2.2, 25).ic * 1e3, 5.3636, 0.002, 'mA');
check('MOSFET Vov (2,5 V, Vth 1,5)', 2.5 - 1.5, 1.0, 1e-9, 'V');
check('MOSFET doyum Id', 0.5 * 2e-3 * 1 * 1 * 1000, 1.0, 1e-9, 'mA');
check('MOSFET Vds (Rd 2,2 kΩ, 12 V)', 12 - 1e-3 * 2200, 9.8, 1e-9, 'V');
check('MOSFET gm', 2e-3 * 1 * 1000, 2.0, 1e-9, 'mS');
check('MOSFET ortak kaynak kazancı', -2e-3 * 2200, -4.4, 1e-9, '');
const mosRs = (() => { const k = 2e-3, vov = 2, Rs = 1000; let lo = 0, hi = 0.5 * k * vov * vov; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2, ve = vov - m * Rs, f = (ve > 0 ? 0.5 * k * ve * ve : 0) - m; if (f > 0) lo = m; else hi = m; } return (lo + hi) / 2; })();
check('MOSFET Rs=1 kΩ, Vgs=3,5 V → Id', mosRs * 1000, 1.0, 0.002, 'mA');
check('CMOS dinamik güç', 0.2 * 10e-12 * 3.3 * 3.3 * 100e6 * 1000, 2.178, 1e-6, 'mW');
check('NMOS anahtar iletim kaybı (50 mΩ, 1 A)', 1 * 1 * 0.05 * 1000, 50, 1e-9, 'mW');
check('NMOS anahtar gerilim düşüşü', 1 * 0.05 * 1000, 50, 1e-9, 'mV');
check('Vth sıcaklık kayması (100 °C)', 1.5 - 0.003 * 75, 1.275, 1e-9, 'V');
check('MOSFET 100 °C Id (Vgs 2,5 V)', 0.5 * 2e-3 * Math.pow(2.5 - 1.275, 2) * 1000, 1.5006, 0.002, 'mA');

// --- Bölüm 06/07/08 -----------------------------------------------------------
check('gm (Ic=1 mA)', 1e-3 / 0.025852 * 1000, 38.68, 0.02, 'mS');
check('rπ (β=100, Ic=1 mA)', 100 / (1e-3 / 0.025852) / 1000, 2.5852, 0.002, 'kΩ');
check('ro (VA=100 V, 1 mA)', 100 / 1e-3 / 1000, 100, 1e-9, 'kΩ');
check('CE kazancı (−gm·2,58 kΩ)', -(1e-3 / 0.025852) * 2580, -99.8, 0.1, '');
check('CS gm (k=2 mA/V², Id=1 mA)', 2 * Math.sqrt(2e-3 * 1e-3) * 1000, 2.8284, 0.001, 'mS');
check('CS kazancı (−gm·10 kΩ)', -2 * Math.sqrt(2e-3 * 1e-3) * 10000, -28.284, 0.01, '');
check('40 dB gerilim oranı', 20 * Math.log10(100), 40, 1e-9, 'dB');
check('GBW 100 MHz, Av 100 → BW', 1e8 / 100 / 1000, 1000, 1e-6, 'kHz');
check('Alt kesim 1 µF, 10 kΩ', 1 / (2 * Math.PI * 1e-6 * 10000), 15.915, 0.01, 'Hz');
check('İki kat 100×100 = 80 dB', 20 * Math.log10(10000), 80, 1e-9, 'dB');
check('Sınıf B teorik verim π/4', Math.PI / 4 * 100, 78.54, 0.01, '%');
check('Geri besleme Af (A=100k, β=0,01)', 100000 / (1 + 100000 * 0.01), 99.9001, 0.001, '');
check('Döngü kazancı Aβ', 100000 * 0.01, 1000, 1e-9, '');
check('Kapalı çevrim BW (10 Hz × 1001)', 10 * 1001 / 1000, 10.01, 0.002, 'kHz');
check('Wien f0 (10 kΩ, 10 nF)', 1 / (2 * Math.PI * 10000 * 10e-9), 1591.55, 0.1, 'Hz');
check('Eviren kazanç (−22k/2,2k)', -22000 / 2200, -10, 1e-9, '');
check('Eviren 0,5 V çıkış', -10 * 0.5, -5, 1e-9, 'V');
check('Evirmeyen kazanç (1+18k/2k)', 1 + 18000 / 2000, 10, 1e-9, '');
check('Toplayıcı çıkış (2V/10k + 1V/20k)', -10000 * (2 / 10000 + 1 / 20000), -2.5, 1e-9, 'V');
check('İntegral RC (10 kΩ, 10 nF)', 10000 * 10e-9 * 1e6, 100, 1e-9, 'µs');
check('İntegral eğimi (1 V, RC=100 µs)', 1 / (100e-6) / 1000, 10, 1e-9, 'V/ms');
check('Türev kazancı 1 kHz, RC=100 µs', 2 * Math.PI * 1000 * 100e-6, 0.6283, 0.001, '');
check('Schmitt üst eşiği (Vsat 10 V, 1k/9k)', 10 * 1000 / 10000, 1, 1e-9, 'V');
check('Histerezis genişliği', 2, 2, 1e-9, 'V');
check('CMRR 90 dB oran', Math.pow(10, 90 / 20), 31622.8, 1, '');
check('Butterworth K = 3 − √2', 3 - Math.SQRT2, 1.5858, 0.0001, '');
check('Chebyshev K (Q=0,8637)', 3 - 1 / 0.8637, 1.8422, 0.0001, '');
check('Bessel K (Q=0,5774)', 3 - 1 / 0.5774, 1.2680, 0.0005, '');
check('Chebyshev tepe (+dB rel DC)', 20 * Math.log10(0.8637 / Math.sqrt(1 - 1 / (4 * 0.8637 * 0.8637))), 0.5, 0.005, 'dB');
const qb = 1 / Math.SQRT2, ratio = (u) => 1 / Math.sqrt(Math.pow(1 - u * u, 2) + Math.pow(u / qb, 2));
check('Butterworth −3 dB noktası u=1', ratio(1), Math.SQRT1_2, 0.0002, '');
check('Butterworth fc kazancı K·Q', (3 - Math.SQRT2) * Math.SQRT1_2, 1.1213, 0.0005, '');
// Chebyshev -3 dB frekansı (0,5 dB, Q=0,8637): u3 = 1,17588
check('Chebyshev f3 / f0 = 1,1759', 1.17588 * 1591.55, 1871.48, 0.5, 'Hz');

// --- Bölüm 09/10/11/12: filtre, gürültü, güç, PCB -----------------------------
const dens1k = Math.sqrt(4 * KB * T300 * 1000) * 1e9;
check('Termal gürültü yoğunluğu 1 kΩ', dens1k, 4.0704, 0.002, 'nV/√Hz');
check('Termal gürültü yoğunluğu 100 Ω', Math.sqrt(4 * KB * T300 * 100) * 1e9, 1.2872, 0.001, 'nV/√Hz');
check('Termal gürültü yoğunluğu 10 kΩ', Math.sqrt(4 * KB * T300 * 10000) * 1e9, 12.8716, 0.002, 'nV/√Hz');
const vn20k = Math.sqrt(4 * KB * T300 * 1000 * 20000) * 1e6;
check('Termal gürültü 20 kHz bantta', vn20k, 0.5756, 0.002, 'µV rms');
check('SNR 1 V / 0,576 µV', 20 * Math.log10(1 / (vn20k * 1e-6)), 124.80, 0.03, 'dB');
check('16 ortalamada SNR kazancı', 10 * Math.log10(16), 12.041, 0.002, 'dB');
check('100 ortalamada SNR kazancı', 10 * Math.log10(100), 20, 1e-9, 'dB');
check('THD: %3 ve %1', Math.sqrt(0.03 ** 2 + 0.01 ** 2) * 100, 3.1623, 0.002, '%');
check('ENOB (SINAD 60 dB)', (60 - 1.76) / 6.02, 9.6744, 0.002, 'bit');
check('16 bit ideal SINAD', 6.02 * 16 + 1.76, 98.08, 0.01, 'dB');
check('Trafo sarım oranı 230/12', 230 / 12, 19.1667, 0.001, '');
check('İdeal primer akımı (2 A sekonder)', 2 / (230 / 12) * 1000, 104.35, 0.05, 'mA');
const vpOutP = 12 * Math.SQRT2 - 1.4, RLp = 100, Cp = 2200e-6, frp = 100;
const vdcP = vpOutP / (1 + 1 / (2 * RLp * frp * Cp));
check('PSU Vdc (2200 µF, 100 Ω)', vdcP, 15.2240, 0.005, 'V');
check('PSU dalgalanma Vr', vdcP / (RLp * frp * Cp), 0.6920, 0.002, 'V');
check('7805 kayıp gücü (9→5 V, 0,5 A)', (9 - 5) * 0.5, 2.0, 1e-9, 'W');
check('7805 verimi', 5 / 9 * 100, 55.556, 0.01, '%');
check('7805 Tj (25 °C, 50 °C/W, 2 W)', 25 + 2 * 50, 125, 1e-9, '°C');
check('LDO verimi (5,2→5 V)', 5 / 5.2 * 100, 96.154, 0.01, '%');
check('Buck D (5/12)', 5 / 12, 0.41667, 0.0001, '');
check('Buck ΔIL (22 µH, 500 kHz)', (12 - 5) * (5 / 12) / (22e-6 * 500e3), 0.26515, 0.0005, 'A');
check('Buck ΔVout (47 µF)', (12 - 5) * (5 / 12) / (22e-6 * 500e3) / (8 * 500e3 * 47e-6) * 1000, 1.4104, 0.005, 'mV');
check('Boost D (5 V → 12 V)', 1 - 5 / 12, 0.58333, 0.0001, '');
check('100 nF @ 10 MHz empedans', 1 / (2 * Math.PI * 10e6 * 100e-9), 0.15915, 0.0005, 'Ω');
check('10 µF @ 100 kHz empedans', 1 / (2 * Math.PI * 1e5 * 10e-6), 0.15915, 0.0005, 'Ω');
check('10 mm iz reaktansı @ 10 MHz', 2 * Math.PI * 1e7 * 10e-9, 0.6283, 0.0005, 'Ω');
check('100 MHz osiloskop en kısa kenar', 0.35 / 100e6 * 1e9, 3.5, 1e-9, 'ns');
check('Toprak döngüsü hum (1 A, 0,1 Ω)', 1 * 0.1 * 1000, 100, 1e-9, 'mV');
check('Kelvin shunt gerilimi (10 mΩ, 1 A)', 1 * 0.01 * 1000, 10, 1e-9, 'mV');

// --- Veri bütünlüğü ve metin korumaları --------------------------------------
check('Bölüm sayısı', TOTAL_CHAPTERS, 13, 0);
check('Sahne sayısı', TOTAL_SCENES, 54, 0);
check('Quiz toplam soru', chapters.reduce((s, c) => s + c.quiz.length, 0), 26, 0);
check('Her bölümde 2 quiz', chapters.every((c) => c.quiz.length === 2) ? 'evet' : 'hayır', 'evet');
check('Laboratuvar sayısı', labList.length, 6, 0);
check('Sözlük terim sayısı (≥140)', glossary.length >= 140 ? 'evet' : 'hayır', 'evet');
check('Tarihçe durak sayısı', timeline.length, 16, 0);
check('Tarihçe fotoğraflı durak (≥10)', timeline.filter((x) => x.img).length >= 10 ? 'evet' : 'hayır', 'evet');
check('Tarihçe fotoğraflı durak sayısı', timeline.filter((x) => x.img).length, 14, 0);
const deepChars = chapters.reduce((s, c) => s + (c.deep || '').length, 0);
check('Derinleşme toplam karakter (≥65000)', deepChars >= 65000 ? 'evet' : 'hayır', 'evet');
check('Tüm bölümlerde deep var', chapters.every((c) => (c.deep || '').length > 4000) ? 'evet' : 'hayır', 'evet');
check('Tüm bölümlerde KaTeX var', chapters.every((c) => /\$/.test(c.deep || '')) ? 'evet' : 'hayır', 'evet');
const manifestPath = path.join(root, 'public/audio/manifest.json');
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : { scenes: {} };
const sceneIds = chapters.flatMap((c) => c.scenes.map((s) => s.id));
check('Manifest sahne sayısı', Object.keys(manifest.scenes || {}).length, 54, 0);
check('Manifest tüm sahneleri kapsıyor', sceneIds.every((id) => manifest.scenes[id] && manifest.scenes[id].duration > 8) ? 'evet' : 'hayır', 'evet');
const totalDur = Object.values(manifest.scenes || {}).reduce((s, x) => s + (x.duration || 0), 0);
check('Toplam ses süresi 40–55 dk', totalDur >= 2400 && totalDur <= 3300 ? 'evet' : 'hayır', 'evet');
check('Tüm sahnelerde kelime zamanlaması var', sceneIds.every((id) => (manifest.scenes[id]?.words?.length || 0) > 20) ? 'evet' : 'hayır', 'evet');
const imgDir = path.join(root, 'public/img/history');
const imgs = fs.existsSync(imgDir) ? fs.readdirSync(imgDir).filter((f) => f.endsWith('.webp')) : [];
check('Arşiv fotoğrafı sayısı (≥16)', imgs.length >= 16 ? 'evet' : 'hayır', 'evet');
check('Tüm fotoğraflar ≤180 KB', imgs.every((f) => fs.statSync(path.join(imgDir, f)).size <= 180 * 1024) ? 'evet' : 'hayır', 'evet');
const mp3s = fs.existsSync(path.join(root, 'public/audio')) ? fs.readdirSync(path.join(root, 'public/audio')).filter((f) => f.endsWith('.mp3')) : [];
check('Ses dosyası sayısı', mp3s.length, 54, 0);
check('Manifest ses dosyaları mevcut', sceneIds.every((id) => mp3s.includes(`${id}.mp3`)) ? 'evet' : 'hayır', 'evet');
// Metin ve içerik korumaları
const guards = [
  ['src/data/chapters/ch00.js', /Georg Simon Ohm, yüz yirmi yedi/, '1827 yılı doğru yazılmalı'],
  ['src/data/chapters/ch03.js', /yüz hertzе/, 'Cyrillic harf kalmamalı'],
  ['src/data/chapters/ch05.js', /text\(ctx, 'P_din/, 'artık başlık kodu kalmamalı'],
  ['src/data/chapters/ch06.js', /X\.fmtEn/, 'tanımsız fmtEn kalmamalı'],
  ['src/data/chapters/ch05.js', /P_din = α/, 'artık başlık kodu kalmamalı'],
  ['src/data/chapters/ch10.js', /pyr\(sy, sh, 6\)/, 'hatalı grafik ölçeği kalmamalı'],
  ['src/data/deep/ch01.js', /mush iletkenlik/, 'yazım hatası kalmamalı'],
  ['src/data/deep/ch05.js', /10\$<\/span>/, 'bozuk KaTeX kalmamalı'],
  ['src/data/deep/ch07.js', /KAZANCİ/, 'başlık düzeltmesi korunmalı'],
  ['src/data/deep/ch09.js', /\\text\{değil/, 'KaTeX düzeltmesi korunmalı'],
  ['src/data/glossary.js', /V²\/R'dir/, 'kesme işareti sözdizimi korunmalı'],
  ['src/data/chapters/ch11.js', /0,346 V/, 'dalgalanma 0,692 V olmalı'],
  ['src/data/deep/ch11.js', /0,346/, 'PSU dalgalanma değeri 0,692 V olmalı'],
  ['docs/QA-RAPORU.md', /Rötüş/, 'QA raporu rötüş kaydı içermeli', true],
];
let gOk = 0;
const guardResults = [];
for (const [file, re, msg, mustInclude = false] of guards) {
  const fp = path.join(root, file);
  if (!fs.existsSync(fp)) { guardResults.push(`✗ metin koruması: ${msg} (dosya yok)`); continue; }
  const hit = re.test(fs.readFileSync(fp, 'utf8'));
  const pass = mustInclude ? hit : !hit;
  if (pass) { gOk++; guardResults.push(`✓ metin koruması: ${msg}`); } else guardResults.push(`✗ metin koruması: ${msg}`);
}

let ok = 0;
for (const r of rows) {
  if (r.pass) ok++;
  console.log(`${r.pass ? '✓' : '✗'} ${r.name}: ${r.actual}${r.unit ? ' ' + r.unit : ''} (beklenen ≈ ${r.expected}${r.unit ? ' ' + r.unit : ''})`);
}
console.log(`\n${ok}/${rows.length} sayısal kontrol geçti.`);
guardResults.forEach((l) => console.log(l));
console.log(`${gOk}/${guards.length} metin koruması geçti.`);
if (ok !== rows.length || gOk !== guards.length) process.exit(1);
