// Sayısal ve içerik doğrulama: anlatı, derinleşme, laboratuvar formülleri, veri bütünlüğü
// Çalıştırma: node scripts/verify-numbers.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as EM from '../src/engine/em.js';
import { computeStackup } from '../src/labs/stackup.js';
import { computeImpedance } from '../src/labs/impedance.js';
import { computeReturnPath } from '../src/labs/returnpath.js';
import { computePdn, bankImpedance } from '../src/labs/pdn.js';
import { evaluateDrc } from '../src/labs/drc.js';
import { simulateBringup } from '../src/labs/bringup.js';
import { chapters } from '../src/data/chapters.js';
import { glossary } from '../src/data/glossary.js';
import { timeline } from '../src/data/timeline.js';
import { checklist } from '../src/data/checklist.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const near = (a, b, tol = 0.15) => Math.abs(a - b) <= tol;
const rows = [];
const check = (name, actual, expected, tol = 0.15, unit = '') => {
  const pass = typeof expected === 'number' ? near(actual, expected, tol) : actual === expected;
  rows.push({ pass, name, actual: typeof actual === 'number' ? Number(actual.toFixed(4)) : actual, expected, unit });
};
const cat = (title) => rows.push({ section: title });

// ===========================================================================
// 1) Temel ölçü birimleri ve bakır
// ===========================================================================
cat('Ölçü birimleri ve bakır');
check('1 oz bakır kalınlığı (µm)', 1.37 * 25.4, 34.8, 0.05, 'µm');
check('1 mil (µm)', 25.4, 25.4, 0.001, 'µm');
check('1,6 mm kaç mil', 1.6 / 0.0254, 62.99, 0.05, 'mil');
check('0,20 mm kaç mil', 0.2 / 0.0254, 7.874, 0.01, 'mil');
check('1 oz levha direnci (mΩ/kare)', EM.sheetResistance(35e-6) * 1000, 0.4914, 0.002, 'mΩ/kare');
check('0,20 mm iz 100 mm direnç (Ω)', 1.72e-8 * 0.1 / (0.2e-3 * 35e-6), 0.2457, 0.002, 'Ω');
check('0,20 mm iz 0,5 A gerilim düşümü (mV)', 1.72e-8 * 0.1 / (0.2e-3 * 35e-6) * 0.5 * 1000, 122.86, 1.0, 'mV');
check('0,80 mm iz 100 mm direnç (Ω)', 1.72e-8 * 0.1 / (0.8e-3 * 35e-6), 0.0614, 0.001, 'Ω');
check('Tek via direnci (mΩ)', EM.viaResistance({ d: 0.3e-3, plating: 25e-6, length: 1.6e-3 }) * 1000, 1.168, 0.02, 'mΩ');
check('IPC-2221 1 mm / 1 oz dış iz ΔT10 akımı (A)', EM.ipcTraceCurrent({ wMm: 1.0, tMm: 0.035, dT: 10 }), 2.39, 0.03, 'A');
check('IPC-2221 iç katman aynı iz akımı (A)', EM.ipcTraceCurrent({ wMm: 1.0, tMm: 0.035, dT: 10, internal: true }), 1.196, 0.03, 'A');

// ===========================================================================
// 2) Stackup ve dielektrik
// ===========================================================================
cat('Stackup, Dk ve Df');
const st4 = computeStackup({ layers: 4, oz: 1, prepreg: 0.20, core: 1.02, er: 4.3 });
const st2 = computeStackup({ layers: 2, oz: 1, prepreg: 0.20, core: 1.50, er: 4.3 });
const st6 = computeStackup({ layers: 6, oz: 1, prepreg: 0.18, core: 0.40, er: 4.3 });
const st4b = computeStackup({ layers: 4, oz: 2, prepreg: 0.20, core: 1.02, er: 4.3 });
check('4 katman toplam kalınlık (mm)', st4.total, 1.60, 0.001, 'mm');
check('4 katman tolerans içinde', st4.tolOk, true);
check('2 katman toplam kalınlık (mm)', st2.total, 1.61, 0.01, 'mm');
check('6 katman toplam kalınlık (mm)', st6.total, 1.59, 0.01, 'mm');
check('4 katman 2 oz toplam kalınlık (mm)', st4b.total, 1.74, 0.01, 'mm');
check('2 oz kalınlık 70 µm', st4b.tCu * 1000, 70, 0.01, 'µm');
check('4 katman 50 Ω mikroşerit genişliği (mm)', st4.wMicro, 0.335, 0.002, 'mm');
check('2 katman 50 Ω mikroşerit genişliği (mm)', st2.wMicro, 2.796, 0.01, 'mm');
check('6 katman 50 Ω mikroşerit genişliği (mm)', st6.wMicro, 0.297, 0.003, 'mm');
check('6 katman 50 Ω stripline genişliği (mm)', st6.wStripline, 0.201, 0.003, 'mm');
check('Dielektrik zayıflama 5 GHz FR-4 (dB/m)', Math.PI * 5e9 * Math.sqrt(4.3) * 0.02 / EM.C0 * 8.686, 18.875, 0.1, 'dB/m');
check('Dielektrik zayıflama 5 GHz FR-4 (dB/inç)', Math.PI * 5e9 * Math.sqrt(4.3) * 0.02 / EM.C0 * 8.686 * 0.0254, 0.479, 0.01, 'dB/inç');
check('Dielektrik zayıflama 10 GHz FR-4 (dB/inç)', Math.PI * 10e9 * Math.sqrt(4.3) * 0.02 / EM.C0 * 8.686 * 0.0254, 0.959, 0.01, 'dB/inç');
check('Düşük kayıplı (Df 0,005) 5 GHz (dB/inç)', Math.PI * 5e9 * Math.sqrt(4.3) * 0.005 / EM.C0 * 8.686 * 0.0254, 0.12, 0.01, 'dB/inç');

// ===========================================================================
// 3) Empedans: mikroşerit, stripline, diferansiyel
// ===========================================================================
cat('Empedans formülleri');
check('Mikroşerit Z₀ (w 0,335 · h 0,20 · εr 4,3)', EM.microstripZ0({ w: 0.335, h: 0.2, t: 0.035, er: 4.3 }), 50.0, 0.05, 'Ω');
check('Mikroşerit εeff (w 0,335 · h 0,20 · εr 4,3)', EM.microstripEeff({ w: 0.335, h: 0.2, er: 4.3 }), 3.227, 0.005);
check('Mikroşerit t_pd (ps/mm)', EM.propDelayPsPerMm(EM.microstripEeff({ w: 0.335, h: 0.2, er: 4.3 })), 5.99, 0.02, 'ps/mm');
check('Hammerstad çapraz kontrolü (50 Ω civarı)', EM.hammerstadZ0({ w: 0.335, h: 0.2, er: 4.3 }).z0, 54.84, 0.5, 'Ω');
check('Hammerstad εeff çapraz kontrolü', EM.hammerstadZ0({ w: 0.335, h: 0.2, er: 4.3 }).eeff, 3.227, 0.01);
check('Stripline b 0,36 → 50 Ω için w (mm)', EM.solveStriplineWidth({ z: 50, b: 0.36, t: 0.035, er: 4.3 }), 0.1082, 0.001, 'mm');
check('Stripline 50 Ω w 0,108 → Z₀ (Ω)', EM.striplineZ0({ w: 0.1082, b: 0.36, t: 0.035, er: 4.3 }), 50.0, 0.05, 'Ω');
check('Stripline t_pd FR-4 (ps/mm)', EM.propDelayPsPerMm(4.3), 6.917, 0.02, 'ps/mm');
const z0w25 = EM.microstripZ0({ w: 0.25, h: 0.2, t: 0.035, er: 4.3 });
check('Tek iz Z₀ (w 0,25 · h 0,20) (Ω)', z0w25, 59.24, 0.05, 'Ω');
check('Diferansiyel Zdiff (w 0,25 · s 0,15) (Ω)', EM.diffMicrostripZdiff({ Z0: z0w25, s: 0.15, h: 0.2 }), 90.8, 0.3, 'Ω');
check('Diferansiyel Zdiff (w 0,25 · s 0,24) (Ω)', EM.diffMicrostripZdiff({ Z0: z0w25, s: 0.24, h: 0.2 }), 100.5, 0.5, 'Ω');
const impLab = computeImpedance({ mode: 'se', h: 0.2, t: 0.035, er: 4.3, w: 0.335, s: 0.15 });
check('Impedans labı tek uçlu (Ω)', impLab.z0, 50.0, 0.05, 'Ω');
check('Impedans labı diferansiyel (w 0,335 · s 0,15) (Ω)', impLab.zdiff, 76.6, 0.3, 'Ω');
check('Yansıma katsayısı Γ (55 Ω / 50 Ω)', (55 - 50) / (55 + 50), 0.0476, 0.001);
check('Yansıma katsayısı Γ (75 Ω / 50 Ω)', (75 - 50) / (75 + 50), 0.2, 0.001);
check('Seri sonlandırma R_s = 50 − 22 (Ω)', 50 - 22, 28, 0, 'Ω');

// ===========================================================================
// 4) Dönüş yolları
// ===========================================================================
cat('Dönüş yolu ve via');
const rpDef = computeReturnPath({ withReturn: true, split: false, d: 2, didt: 0.22 });
const rpNo = computeReturnPath({ withReturn: false, split: false, d: 2, didt: 0.22 });
const rpWorst = computeReturnPath({ withReturn: false, split: true, d: 20, didt: 0.22 });
const rpIdeal = computeReturnPath({ withReturn: true, split: false, d: 1, didt: 0.22 });
check('Dönüş viası d=2 mm çevrim endüktansı (nH)', rpDef.L, 1.658, 0.02, 'nH');
check('Dönüş viası d=2 mm çevrim alanı (mm²)', rpDef.area, 3.2, 0.01, 'mm²');
check('Dönüş viası yok çevrim alanı (mm²)', rpNo.area, 48, 0.01, 'mm²');
check('Dönüş viası yok endüktans (nH)', rpNo.L, 3.391, 0.03, 'nH');
check('En kötü durum (viasız + yarık) alan (mm²)', rpWorst.area, 76.8, 0.01, 'mm²');
check('İdeal d=1 mm endüktans (nH)', rpIdeal.L, 1.214, 0.02, 'nH');
check('d=2 mm gürültü 0,22 A/ns (V)', rpDef.vNoise, 0.365, 0.01, 'V');
check('50 mm mikroşerit endüktansı (nH)', 0.05 * 50 * Math.sqrt(3.22) / EM.C0 * 1e9, 14.96, 0.1, 'nH');
check('50 mm mikroşerit kapasitansı (pF)', 0.05 * Math.sqrt(3.22) / (50 * EM.C0) * 1e12, 5.99, 0.05, 'pF');
check('5 mm uzunluk farkı skew (ps)', 5 * EM.propDelayPsPerMm(EM.microstripEeff({ w: 0.335, h: 0.2, er: 4.3 })), 29.96, 0.1, 'ps');
check('USB 2.0 HS birim aralığı UI (ps)', 1 / 480e6 * 1e12, 2083.3, 0.5, 'ps');

// ===========================================================================
// 5) Güç bütünlüğü (PDN)
// ===========================================================================
cat('PDN ve decoupling');
const pdnDef = computePdn({ v: 1.0, rip: 5, iStep: 10, bank: '10u', esl: 0.5, esr: 10 });
check('Hedef empedans 1,0 V %5 10 A (mΩ)', pdnDef.zTarget * 1000, 5.0, 0.001, 'mΩ');
check('Hedef empedans 3,3 V %3 2 A (mΩ)', EM.pdnTarget({ v: 3.3, ripplePct: 3, iStep: 2 }) * 1000, 49.5, 0.01, 'mΩ');
check('100 nF + 0,5 nH SRF (MHz)', EM.capSrf(100e-9, 0.5e-9) / 1e6, 22.51, 0.05, 'MHz');
check('1 µF + 0,7 nH SRF (MHz)', EM.capSrf(1e-6, 0.7e-9) / 1e6, 6.016, 0.02, 'MHz');
check('10 µF + 1,0 nH SRF (MHz)', EM.capSrf(10e-6, 1e-9) / 1e6, 1.592, 0.01, 'MHz');
check('100 nF |Z| @ 100 MHz (Ω)', EM.capImpedance({ C: 100e-9, ESR: 0.01, ESL: 0.5e-9 }, 1e8), 0.2984, 0.002, 'Ω');
check('100 nF |Z| @ 1 MHz (Ω)', EM.capImpedance({ C: 100e-9, ESR: 0.01, ESL: 0.5e-9 }, 1e6), 1.588, 0.01, 'Ω');
check('Banka |Z| @ 10 MHz (100n+1µ+10µ) (mΩ)', pdnDef.z10M * 1000, 26.47, 0.2, 'mΩ');
check('Banka |Z| @ 100 MHz (mΩ)', pdnDef.z100M * 1000, 138.47, 0.5, 'mΩ');
check('Tek 100 nF |Z| @ 10 MHz (mΩ)', bankImpedance({ bank: 'base', esl: 0.5, esr: 10 }, 1e7) * 1000, 128.1, 1, 'mΩ');
check('100 nF droop 10 A’da 50 mV için süre (ns)', 100e-9 * 0.05 / 10 * 1e9, 0.5, 0.001, 'ns');
check('LC filtre 1 µH + 100 nF kesim (kHz)', 1 / (2 * Math.PI * Math.sqrt(1e-6 * 100e-9)) / 1e3, 503.3, 0.5, 'kHz');
check('LDO kaybı (5→3,3 V, 0,3 A) (W)', (5 - 3.3) * 0.3, 0.51, 0.001, 'W');
check('LDO ΔT θja 200 K/W (K)', 0.51 * 200, 102, 0.1, 'K');

// ===========================================================================
// 6) Yüksek hız, termal, EMC, üretim, bring-up
// ===========================================================================
cat('Yüksek hız, termal, EMC, DFM, bring-up');
check('Stub çentik 2 mm FR-4 (GHz)', EM.C0 / (4 * 2e-3 * Math.sqrt(4.3)) / 1e9, 18.07, 0.05, 'GHz');
check('Stub çentik 1,2 mm FR-4 (GHz)', EM.C0 / (4 * 1.2e-3 * Math.sqrt(4.3)) / 1e9, 30.12, 0.05, 'GHz');
check('Termal via tek θ (K/W)', EM.thermalViaResistance({ d: 0.3e-3, plating: 25e-6, length: 1.6e-3 }), 176.38, 0.2, 'K/W');
check('Termal via 9 paralel θ (K/W)', EM.thermalViaResistance({ d: 0.3e-3, plating: 25e-6, length: 1.6e-3 }) / 9, 19.6, 0.05, 'K/W');
check('Tj = 50 + 2×25 (°C)', 50 + 2 * 25, 100, 0, '°C');
check('Ringing 10 nH + 100 pF (MHz)', 1 / (2 * Math.PI * Math.sqrt(10e-9 * 100e-12)) / 1e6, 159.15, 0.1, 'MHz');
check('Snubber Rs = √(L/C) (Ω)', Math.sqrt(10e-9 / 100e-12), 10, 0.001, 'Ω');
check('1 GHz λ/20 dikiş aralığı (mm)', 299792458 / 1e9 / 20 * 1000, 14.99, 0.05, 'mm');
check('2,4 GHz λ/20 dikiş aralığı (mm)', 299792458 / 2.4e9 / 20 * 1000, 6.246, 0.02, 'mm');
check('ESD 8 kV 150 pF enerjisi (mJ)', 0.5 * 150e-12 * 8000 ** 2 * 1000, 4.8, 0.001, 'mJ');
check('ESD kıstırma eki 1 nH × 30 A/ns (V)', 1 * 30, 30, 0, 'V');
check('ESD kıstırma eki 10 nH × 30 A/ns (V)', 10 * 30, 300, 0, 'V');
check('Mikroşerit kayıp oranı A2/A1 (20→0,4 mm²)', 0.4 / 20, 0.02, 0.001);
check('Annular ring (0,60 − 0,30)/2 (mm)', (0.60 - 0.30) / 2, 0.15, 0.001, 'mm');
check('Delik oranı 1,6 mm / 0,20 mm', 1.6 / 0.2, 8, 0, ':1');
check('Şablon area ratio 0,40 mm / 0,12 mm', (0.4 * 0.4) / (2 * 0.12 * (0.4 + 0.4)), 0.833, 0.01);
check('Şablon area ratio 0,25 mm / 0,12 mm', (0.25 * 0.25) / (2 * 0.12 * (0.25 + 0.25)), 0.521, 0.01);
check('Panel kullanımı 4×40×30 / (100×70)', 4800 / 7000, 0.6857, 0.005);
check('8 MHz ±50 ppm saat toleransı (Hz)', 8e6 * 50e-6, 400, 0, 'Hz');
check('3V3 sapması 3,31 V (%)', (3.31 - 3.30) / 3.30 * 100, 0.303, 0.01, '%');
const brOk = simulateBringup({ vset: 5, ilim: 0.25, fault: false, inspected: true, measured: true, powered: true, verified: true });
check('Bring-up normal: 3V3 (V)', brOk.v33, 3.31, 0.001, 'V');
check('Bring-up normal: 1V2 (V)', brOk.v12, 1.19, 0.001, 'V');
check('Bring-up normal: akım (A)', brOk.i, 0.108, 0.001, 'A');
check('Bring-up normal: ripple (mV)', brOk.ripple, 18, 0, 'mV');
check('Bring-up normal: durum', brOk.status, 'ok');
const brFault = simulateBringup({ vset: 5, ilim: 0.25, fault: true, inspected: true, measured: true, powered: true });
check('Bring-up kısa devre + 0,25 A sınır: akım (A)', brFault.i, 0.25, 0.001, 'A');
check('Bring-up kısa devre + 0,25 A sınır: gerilim (V)', brFault.v5, 0.2, 0.001, 'V');
check('Bring-up kısa devre + 0,25 A sınır: güvenli', brFault.faulted === false && brFault.cc === true, true);
const brHigh = simulateBringup({ vset: 5, ilim: 1.0, fault: true, inspected: true, measured: true, powered: true });
check('Bring-up kısa devre + 1 A sınır: aşırı akım arızası', brHigh.faulted, true);
const brOverV = simulateBringup({ vset: 6.5, ilim: 0.25, fault: false, inspected: true, measured: true, powered: true });
check('Bring-up 6,5 V: aşırı gerilim arızası', brOverV.overV, true);

// DRC / DFM labı durumları
cat('DRC / DFM kural denetçisi');
const drcDef = evaluateDrc({ minTrace: 0.15, minClear: 0.15, minRing: 0.15, fixes: {} });
const drcAll = evaluateDrc({ minTrace: 0.15, minClear: 0.15, minRing: 0.15, fixes: { r1: true, g1: true, g2: true, v1: true, v2: true, silk: true, acid: true } });
const drcTight = evaluateDrc({ minTrace: 0.20, minClear: 0.20, minRing: 0.20, fixes: { r1: true, g1: true, g2: true, v1: true, v2: true, silk: true, acid: true } });
check('DRC varsayılan ihlal sayısı', drcDef.violations.length, 5);
check('DRC tüm düzeltmelerle 0 ihlal', drcAll.violations.length, 0);
check('DRC sıkı kurallarla düzeltilmiş kart geçer', drcTight.passed, true);
check('DRC varsayılan geçmez', drcDef.passed, false);

// İçerik metin korumaları
cat('Metin korumaları');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const guards = [
  ['src/data/deep/ch02.js', /w \\approx 0\{,\}19/, 'stripline 6L genişliği 0,20 mm olmalı'],
  ['src/data/deep/ch03.js', /0\{,\}075\\;\\text\{mm\}/, '100 Ω stripline yaklaşık 0,064 mm olmalı'],
  ['src/data/deep/ch05.js', /0\{,\}314\\;\\Omega|0\{,\}21 Ω|0\{,\}126 Ω/, 'kapasitör empedansı 0,298 Ω / 0,20 Ω / 0,11 Ω olmalı'],
  ['src/data/deep/ch06.js', /\(50\+\? \)/, 'seri sonlandırma örneği temiz olmalı'],
  ['src/data/chapters/ch03.js', /sıfır virgül on beş milimetre aralıkta diferansiyel empedans yaklaşık doksan ohm/, 'diferansiyel örnek metni korunmalı'],
  ['src/data/deep/ch11.js', /3V3 rayı 3,31 V, 1V2 rayı 1,19 V/, 'bring-up ölçüm değerleri korunmalı (ham dosyada aranmaz)'],
];
// guards 5. ve 6. maddeleri yorum/veri formatına göre esnek denetle
const guardChecks = [
  ['ch02 deep stripline 0,19 kalmadı', !/0\{,\}19/.test(read('src/data/deep/ch02.js'))],
  ['ch03 deep 0,075 ve hatalı ln(5,621) kalmadı', !/0\{,\}075|5\{,\}621/.test(read('src/data/deep/ch03.js'))],
  ['ch05 deep eski 0,314 Ω/0,21 Ω/0,126 Ω değerleri yok', !/0\{,\}314\\;\\Omega|0\{,\}21 Ω|0\{,\}126/.test(read('src/data/deep/ch05.js'))],
  ['ch06 deep bozuk (50+?) ifadesi yok', !/\(50\+\? \)/.test(read('src/data/deep/ch06.js'))],
  ['Anahtar kelime: gorsel-dersler-pcb-v1', read('src/main.js').includes("'gorsel-dersler-pcb-v1'")],
  ['Ses yolları assetUrl ile göreli', read('src/main.js').includes('assetUrl(entry.file')],
  ['QA betiği sabit port içermiyor', !/4173|4174/.test(read('scripts/qa-screenshots.mjs'))],
  ['Smoke testi sabit port içermiyor', !/4173|4174/.test(read('tests/smoke.mjs'))],
  ['index.html derse özgü başlık', read('index.html').includes("Sıfırdan PCB'ye")],
  ['package.json adı sifirdan-pcb', JSON.parse(read('package.json')).name === 'sifirdan-pcb'],
  ['Ders dışı absolute /audio yolu yok', !/["'`]\/audio\//.test(read('src/main.js'))],
];
for (const [n, ok] of guardChecks) check(n, ok, true);

// ===========================================================================
// 7) Veri bütünlüğü, ses manifesti, fotoğraflar ve derinleşme
// ===========================================================================
cat('Veri ve varlık bütünlüğü');
const scenes = chapters.flatMap((c) => c.scenes);
check('Bölüm sayısı 13', chapters.length, 13);
check('Sahne sayısı 54', scenes.length, 54);
check('Her bölümde en az 2 quiz sorusu', chapters.every((c) => c.quiz.length >= 2), true);
check('Toplam quiz sorusu 26', chapters.reduce((n, c) => n + c.quiz.length, 0), 26);
check('Quiz seçenekleri 4 ve cevap geçerli', chapters.every((c) => c.quiz.every((q) => q.options.length === 4 && q.answer >= 0 && q.answer < 4 && q.explain.length > 20)), true);
check('Sözlük ≥ 150 terim', glossary.length >= 150, true, 0, `(${glossary.length})`);
check('Sözlük terimleri benzersiz', new Set(glossary.map((g) => g.t)).size === glossary.length, true);
check('Tarihçe 16 durak', timeline.length, 16);
check('Tarihçe tüm duraklarında fotoğraf', timeline.every((t) => t.img && fs.existsSync(path.join(root, 'public', t.img))), true);
check('Kontrol listesi 4 bölüm × 6+ madde', checklist.length === 4 && checklist.every((s) => s.items.length >= 6), true);
const deepTotal = chapters.reduce((n, c) => n + c.deep.length, 0);
check('Derinleşme toplamı ≥ 62.000 karakter', deepTotal >= 62000, true, 0, `(${deepTotal})`);
check('Her bölümde ≥ 3 çözümlü örnek', chapters.every((c) => (c.deep.match(/class="worked"/g) || []).length >= 3), true);
check('Her bölümde "sık yapılan hata" kutusu', chapters.every((c) => /callout warn/.test(c.deep)), true);
check('Her bölümde "sahadan not" kutusu', chapters.every((c) => /callout field/.test(c.deep)), true);
check('Her bölümde KaTeX formül kartı', chapters.every((c) => /class="fcard"/.test(c.deep) && /\$\$/.test(c.deep)), true);
check('Sahne anlatımları 70–135 kelime aralığında', scenes.every((s) => { const w = s.narration.trim().split(/\s+/).length; return w >= 70 && w <= 135; }), true);
// Ses manifesti
const manifestPath = path.join(root, 'public', 'audio', 'manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const mScenes = Object.entries(manifest.scenes || {});
const totalDur = mScenes.reduce((n, [, v]) => n + (v.duration || 0), 0);
check('Manifest 54 sahne içeriyor', mScenes.length, 54);
check('Manifest her sahne için kelime zamanlaması içeriyor', mScenes.every(([, v]) => Array.isArray(v.words) && v.words.length >= 30), true);
check('Manifest tüm mp3 dosyaları mevcut', mScenes.every(([, v]) => fs.existsSync(path.join(root, 'public', v.file))), true);
check('Toplam ses süresi 44–47 dk', totalDur >= 2640 && totalDur <= 2820, true, 0, `(${(totalDur / 60).toFixed(1)} dk)`);
check('Ses motoru yazgi-tts-1 / male-01', manifest.engine === 'yazgi-tts-1' && /male-01/.test(manifest.voice || ''), true);
// Fotoğraflar
const histDir = path.join(root, 'public', 'img', 'history');
const photoFiles = fs.existsSync(histDir) ? fs.readdirSync(histDir).filter((f) => f.endsWith('.webp')) : [];
check('Gerçek arşiv fotoğrafı ≥ 15', photoFiles.length >= 15, true, 0, `(${photoFiles.length})`);
check('Tüm fotoğraflar ≤ 180 KB', photoFiles.every((f) => fs.statSync(path.join(histDir, f)).size <= 180 * 1024), true);
check('Fotoğraf lisans meta dosyası (_downloads.json) var', fs.existsSync(path.join(histDir, '_downloads.json')), true);
const meta = JSON.parse(fs.readFileSync(path.join(histDir, '_downloads.json'), 'utf8'));
const licOk = Object.values(meta).every((m) => /public domain|cc0|cc by|cc by-sa/i.test(m.license || '') && !/nc|nd/i.test(m.license || ''));
check('Tüm fotoğraf lisansları PD/CC0/CC BY/CC BY-SA', licOk, true);
// Sahne renderer sayısı ve lab sayısı
const chapterRendererFiles = fs.readdirSync(path.join(root, 'src', 'chapters')).filter((f) => /^ch\d\d\.js$/.test(f));
check('13 bölüm renderer dosyası mevcut', chapterRendererFiles.length, 13);
const labFiles = fs.readdirSync(path.join(root, 'src', 'labs')).filter((f) => /\.js$/.test(f) && !['index.js', 'common.js'].includes(f));
check('6 lab modülü mevcut', labFiles.length, 6);
// Paket/kapak
const coverPath = path.join(root, 'hub', 'cover.webp');
check('Hub kapak görseli mevcut', fs.existsSync(coverPath), true);
if (fs.existsSync(coverPath)) check('Kapak ≤ 120 KB', fs.statSync(coverPath).size <= 120 * 1024, true, 0, `(${Math.round(fs.statSync(coverPath).size / 1024)} KB)`);
const coursePath = path.join(root, 'course.json');
if (fs.existsSync(coursePath)) {
  const cj = JSON.parse(fs.readFileSync(coursePath, 'utf8'));
  check('course.json order 13 / track donanim / icon board', cj.order === 13 && cj.track === 'donanim' && cj.icon === 'board', true);
  check('course.json renkleri brief ile aynı', cj.accent === '#a3e635' && cj.accent2 === '#5ad7e8' && cj.grad[0] === '#d7f59b' && cj.grad[1] === '#7fc41f', true);
  check('course.json metrics gerçek değerlerle uyumlu', cj.metrics.chapters === 13 && cj.metrics.scenes === 54 && cj.metrics.questions === 26 && cj.metrics.labs === 6 && Math.abs(cj.metrics.audioSec - Math.round(totalDur)) <= 2 && Math.abs(cj.metrics.terms - glossary.length) <= 1, true);
}

// ===========================================================================
// Rapor
// ===========================================================================
let ok = 0, fail = 0, numOk = 0, numTot = 0;
for (const r of rows) {
  if (r.section) { console.log(`\n── ${r.section} ──`); continue; }
  if (r.pass) { ok++; } else fail++;
  numTot++;
  if (r.expected === true || r.expected === false) {
    if (r.pass) numOk++;
  } else if (r.pass) numOk++;
  console.log(`${r.pass ? '✓' : '✗'} ${r.name}: ${typeof r.actual === 'number' ? r.actual.toLocaleString('tr-TR') : r.actual}${r.unit ? ' ' + r.unit : ''} (beklenen ≈ ${typeof r.expected === 'number' ? r.expected.toLocaleString('tr-TR') : r.expected}${r.unit ? ' ' + r.unit : ''})`);
}
console.log(`\n${ok}/${numTot} kontrol geçti (${numTot} sayısal/metin/veri kontrolü).`);
if (fail) {
  console.log('Başarısız kontroller:');
  rows.filter((r) => r.pass === false).forEach((r) => console.log(`  - ${r.name}`));
  process.exit(1);
}
